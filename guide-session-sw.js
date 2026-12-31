// Dedicated to the guide. No fetch handler, page cache or server-side transcript.
// Each request has isolated search state. The catalogue comes from the open guide.
'use strict';
// 2026-12-23 지훈님 요청(18:10 '실제로 써볼께요') — 새 판을 올리면, 열려 있던 길잡이 탭을 모두 닫지 않아도 다음 질문부터 새 판이 맡는다.
self.addEventListener('install',()=>self.skipWaiting());
self.window=self;
importScripts('qp-guard.js','qp-care.js','ask-thread.js','guide-lab/cloud.js','guide-lab/finder.js','guide-lab/thread.js',
 'guide-lab/librarian.js','guide-lab/guide.js','mere/reader.js','mere/continuity.js');
const tasks=new Map(),ttl=30*60*1000,encoder=new TextEncoder();
const endpoint='https://ap-ai.hunji08423.workers.dev';
const fromHex=value=>Uint8Array.from(value.match(/../g),s=>parseInt(s,16));
async function digest(text){
 const bytes=await crypto.subtle.digest('SHA-256',encoder.encode(text));
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('');
}
// Only the opting-in tab holds the random key. Store no prompts, keys or catalogue
// snapshots in IndexedDB. Expired ciphertext is rejected and swept on next access.
function database(action){
 return new Promise((resolve,reject)=>{
  const req=indexedDB.open('qp-guide-inflight',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('jobs').createIndex('until','until');
  req.onerror=req.onblocked=()=>reject(Error('storage'));
  req.onsuccess=()=>{
   const db=req.result,tx=db.transaction('jobs','readwrite'),store=tx.objectStore('jobs');
   const expired=store.index('until').openCursor(IDBKeyRange.upperBound(Date.now()));
   expired.onsuccess=()=>{const row=expired.result;if(row){row.delete();row.continue()}};
   const result=action(store);
   tx.oncomplete=()=>resolve(result?.result);
   tx.onabort=()=>reject(Error('storage'));
   db.close();
  };
 });
}
async function save(job){
 const until=job.until;
 if(!until||until<=Date.now()||job.ctrl.signal.aborted)return;
 const iv=crypto.getRandomValues(new Uint8Array(12));
 const bytes=encoder.encode(JSON.stringify(job.state));
 const data=await crypto.subtle.encrypt({name:'AES-GCM',iv},job.key,bytes);
 if(job.until!==until||job.ctrl.signal.aborted)return;
 await database(store=>store.put({until,data,iv},job.id));
 if(!job.saved&&job.until&&!job.ctrl.signal.aborted){
  job.saved=true;
  send(job,{type:'stored'});
 }
}
async function load(job){
 const row=await database(store=>store.get(job.id));
 if(!row)return null;
 if(row.until<=Date.now())throw Error('expired');
 const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:row.iv},job.key,row.data);
 return JSON.parse(new TextDecoder().decode(bytes));
}
function send(job,value){
 try{job.port?.postMessage(value)}catch{} // The page may already have been discarded.
}
function checkpoint(job){
 job.writes=job.writes.then(()=>save(job)).catch(()=>{
  job.until=0;
  send(job,{type:'storage'});
 });
 return job.writes;
}
async function remove(job){
 job.until=0;
 await job.writes;
 if(job.id)await database(store=>store.delete(job.id)).catch(()=>{});
}
function attach(job,port){
 job.port?.close();
 job.port=port;
 port.onmessage=({data})=>{
  if(data.type==='ranked')job.waiting.get(data.seq)?.resolve(data.value);
  if(data.type==='hold'){
   job.until=Math.min(Number(data.until)||0,Date.now()+ttl);
   if(job.until)checkpoint(job);
   else remove(job);
  }
 };
 send(job,{type:'attached'});
 if(job.saved)send(job,{type:'stored'});
 if(job.last)send(job,job.last);
 for(const {request} of job.waiting.values())send(job,request);
 if(job.final)send(job,job.final);
}
// CPU-heavy KURE and BGE keep using the existing device workers. When the
// page is reclaimed, a new connection can service the same unfinished rank.
// 2026-12-23 지훈님 요청(17:01 '문제는 이제 시간이예요') — BGE가 비교하는 동안 KURE도 찾을 수 있어, 기다리는 계산을 번호별로 따로 둔다.
function rank(job,kind,args){
 return once(job,kind,args,()=>{
  const {signal}=job.ctrl,seq=++job.seq,request={type:'rank',kind,args,seq};
  return new Promise((resolve,reject)=>{
   const abort=()=>reject(signal.reason);
   signal.addEventListener('abort',abort,{once:true});
   job.waiting.set(seq,{request,resolve:value=>{signal.removeEventListener('abort',abort);resolve(value)}});
   send(job,request);
  }).finally(()=>job.waiting.delete(seq));
 });
}
// 이어받은 검색이 같은 후보로 계속되도록, 한 번 정한 순서는 다시 계산하지 않는다.
async function once(job,kind,args,work){
 job.ctrl.signal.throwIfAborted();
 const key=await digest(JSON.stringify([kind,args]));
 if(Object.hasOwn(job.state.ranks,key))return job.state.ranks[key];
 const value=await work();
 job.state.ranks[key]=value;
 await checkpoint(job);
 return value;
}
// 2026-12-23 지훈님 요청(18:42 '휴대폰에서도 비교적 빠른 답변이 가능하게끔') — 설치 없이 뜻으로 찾는 일은 화면을 거치지 않고 여기서 한다. 휴대폰 화면이 잠시 꺼져도 이어진다.
function meaning(job,rows){
 const cloud=createGuideCloud({endpoint,rows}),{signal}=job.ctrl;
 return {...cloud,rankAll:texts=>once(job,'cloud',[texts],()=>cloud.rankAll(texts,signal)),
  compare:(text,ids)=>once(job,'near',[text,ids],()=>cloud.compare(text,ids,signal))};
}
async function post(job,url,options){
 if(url!==endpoint||options.method!=='POST')throw Error('endpoint');
 // Old checkpoints have no relay turn. Keep their original request/cache keys.
 if(job.legacy){
  const body=JSON.parse(options.body);delete body.guide;
  options={...options,body:JSON.stringify(body)};
 }
 const key=await digest(options.body);
 const previous=job.state.responses[key];
 if(previous)return Response.json(previous);
 if(job.posts.has(key))return (await job.posts.get(key)).clone();
 const pending=sendOnce(job,key,url,options);
 job.posts.set(key,pending);
 try{return (await pending).clone()}finally{job.posts.delete(key)}
}
async function sendOnce(job,key,url,options){
 job.ctrl.signal.throwIfAborted();
 // 이어받을 때는 답을 받지 못했던 요청부터 그대로 다시 보내는지 확인한다.
 if(job.unanswered?.size&&!job.unanswered.delete(key))throw Error('changed');
 job.state.inflight=[...new Set([...job.state.inflight||[],key])];
 await checkpoint(job);
 job.sent=true;
 const response=await fetch(url,options);
 job.issued++;
 if(!response.ok)return response;
 const data=await response.json();
 if(data.guideCalls)job.confirmed=Math.max(job.confirmed,data.guideCalls);
 job.state.responses[key]=data;
 job.state.inflight=job.state.inflight.filter(k=>k!==key);
 await checkpoint(job);
 return Response.json(data);
}
function runtime(job,data){
 const {catalog,records,ticket}=data;
 const scope={GUIDE_CATALOG:catalog,GUIDE_LIBRARY:{records},ASK_THREAD:self.ASK_THREAD,QP_CARE:self.QP_CARE,
  QP_SITE:{aiEndpoint:endpoint},guideQuestion:job.question,guideFetch:(url,opts)=>post(job,url,opts),
  ASK_HYBRID:{createForIds:()=>({status:ticket.kure?'ready':'idle',rank:text=>rank(job,'kure',[text]),rankAll:texts=>rank(job,'kure-all',[texts])})},
  GUIDE_CLOUD:rows=>meaning(job,rows),
  GUIDE_RERANK:{enabled:()=>ticket.bge,rank:(text,docs)=>rank(job,'bge',[text,docs])}};
 createGuideFinder(scope);
 createGuideThread(scope);
 createGuideLibrarian(scope);
 createGuideSearch(scope);
 createGuideReader(scope);
 return scope.MERE_READER;
}
async function run(job,data){
 const {ticket,q,history,resume}=data;
 const {signal}=job.ctrl;
 try{
  job.key=await crypto.subtle.importKey('raw',fromHex(ticket.token),'AES-GCM',false,['encrypt','decrypt']);
  job.id=await digest(ticket.token);
  // Neither the recovery key nor the IndexedDB lookup key leaves this worker.
  job.question=await digest('guide-turn-v1/'+ticket.token);
  job.posts=new Map();
  const fingerprint=await digest(JSON.stringify([q,ticket.work,ticket.all,ticket.audience,ticket.kure,ticket.bge]));
  // A first visit can end before the worker finishes installing. Only an
  // unacknowledged submission may start if no saved job exists.
  if(resume)job.state=await load(job);
  if(job.state){
   if(job.state.fingerprint!==fingerprint)throw Error('changed');
   job.saved=true;
   send(job,{type:'stored'});
   // 2026-12-23 지훈님 요청(16:36) — 문장 대조는 카드별로 한꺼번에 보내므로, 답을 기다리던 요청이 여럿일 수 있다.
   job.unanswered=new Set([].concat(job.state.inflight||[]));
   job.state.inflight=[];
  }else{
   if(resume&&ticket.queued!==true)throw Error('missing');
   job.state={fingerprint,responses:{},ranks:{},meter:1};
   await checkpoint(job);
  }
  signal.throwIfAborted();
  if(!job.state.result&&!job.state.error){
   job.legacy=!job.state.meter;
   const saved=Object.values(job.state.responses);
   job.issued=saved.length;
   job.confirmed=Math.max(0,...saved.map(r=>r.guideCalls||0));
   const reader=runtime(job,data);
   const progress=(text,intent,step)=>send(job,job.last={type:'progress',text,intent,step});
   const audience=ticket.audience?.ids?{...ticket.audience,ids:new Set(ticket.audience.ids)}:ticket.audience;
   const answer=await reader.converse(q,history,signal,progress,{work:ticket.work,all:ticket.all,audience});
   answer.calls=job.confirmed||job.issued;
   signal.throwIfAborted();
   const result=GUIDE_RECOVERY.snapshot([{turn:{q,...answer},label:q}],null,false);
   job.state={fingerprint,result};
   await checkpoint(job);
  }
  job.final=job.state.result?{type:'result',result:job.state.result}:{type:'error',message:job.state.error};
 }catch(e){
  if(signal.aborted){await closeTurn(job);return}
  const message=/[가-힣]/.test(e.message)?e.message:'진행하던 검색을 이어오지 못했어요. 질문을 확인한 뒤 다시 보내 주세요.';
  if(job.state?.fingerprint){
   job.state={fingerprint:job.state.fingerprint,error:message};
   await checkpoint(job);
  }
  job.final={type:'error',message};
 }
 send(job,job.final);
 await closeTurn(job);
}
async function closeTurn(job){
 if(job.confirmed||job.sent&&(job.ctrl.signal.aborted||job.state?.error)&&!job.legacy)await fetch(endpoint+'?guideEnd',{method:'POST',credentials:'omit',redirect:'error',cache:'no-store',
  headers:{'Content-Type':'application/json'},body:JSON.stringify({id:job.question}),signal:AbortSignal.timeout(4000)}).catch(()=>{});
}
self.addEventListener('message',event=>{
 const {data,source}=event,token=data?.ticket?.token;
 if(!source?.url||new URL(source.url).origin!==location.origin||new URL(source.url).pathname!=='/guide-lab.html'||!/^[a-f0-9]{64}$/.test(token))return;
 const existing=tasks.get(token);
 if(data.type==='discard'){
  if(existing){
   existing.ctrl.abort();clearTimeout(existing.timer);tasks.delete(token);
   event.waitUntil(remove(existing));
  }else if(data.until)event.waitUntil(digest(token).then(id=>database(store=>store.delete(id))).catch(()=>{}));
  return;
 }
 const port=event.ports[0];
 if(!port||data.type!=='connect')return;
 if(existing){attach(existing,port);event.waitUntil(existing.done);return}
 if(data.probe){port.postMessage({type:'missing'});return}
 if(data.resume&&!(data.until>Date.now())){port.postMessage({type:'error'});return}
 const job={ctrl:new AbortController(),writes:Promise.resolve(),seq:0,waiting:new Map(),until:Math.min(Number(data.until)||0,Date.now()+ttl)};
 tasks.set(token,job);
 job.timer=setTimeout(()=>{job.ctrl.abort();tasks.delete(token);remove(job)},ttl);
 attach(job,port);
 job.done=run(job,data);
 event.waitUntil(job.done);
});
