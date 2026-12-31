// One unguessable ticket per question. The ticket is included in tab recovery
// only when the user enables it. Do not put it in URLs or manual saves.
(()=>{
'use strict';
const sw=navigator.serviceWorker;
if(!sw||!window.isSecureContext||!window.crypto?.subtle||!window.indexedDB)return;
const scope=new URL('guide-lab.html',document.baseURI).href;
const registration=sw.register('guide-session-sw.js?v=quota1',{scope,updateViaCache:'none'}).then(async reg=>{
 if(!reg.active)await sw.ready;
 return reg;
}).catch(()=>null);
function create({work,all,audience}){
 const token=Array.from(crypto.getRandomValues(new Uint8Array(32)),b=>b.toString(16).padStart(2,'0')).join('');
 const engine=window.GUIDE_CHAT.engine;
 const kure=engine?.preference==='on'&&engine.status!=='fallback'&&!window.GUIDE_CHAT.shared();
 // 2026-12-23 지훈님 요청(17:01 'BGE는 필요한 기능 … 문제는 이제 시간이예요') — 하이쿠가 질문을 읽는 동안 BGE를 미리 메모리에 올린다.
 window.GUIDE_RERANK?.warm?.();
 return {token,queued:true,work,all,audience:audience?.ids?{...audience,ids:[...audience.ids]}:audience,
  kure:!!kure,bge:!!window.GUIDE_RERANK?.enabled()};
}
const valid=ticket=>/^[a-f0-9]{64}$/.test(ticket?.token);
const fallback='이 브라우저에서는 검색을 계속할 수 없었어요. 질문을 확인한 뒤 다시 보내 주세요.';
async function run(task,history,progress,fallbackRun){
 const {q,ticket,resuming}=task,signal=task.ctrl.signal;
 const reg=await Promise.race([registration,new Promise(resolve=>setTimeout(resolve,task.until?10000:2500))]);
 signal.throwIfAborted();
 if(!reg?.active){
  if(resuming)throw Error(fallback);
  task.ticket=null;
  task.noWorker();
  return fallbackRun();
 }
 const ranks=new Map();
 async function device({seq,kind,args}){
  const engine=window.GUIDE_CHAT.engine;
  if(kind==='kure'||kind==='kure-all'){
   if(engine?.status!=='ready')await engine?.warm();
   return (kind==='kure'?engine?.rank(args[0],signal):engine?.rankAll(args[0],signal))??null;
  }
  return window.GUIDE_RERANK?.rank(args[0],args[1],signal,progress)??null;
 }
 return new Promise((resolve,reject)=>{
  let port,timer,done=false,started=false,reattaching=false;
  const discard=()=>reg.active?.postMessage({type:'discard',ticket,until:task.until});
  task.release=discard;
  task.hold=()=>port?.postMessage({type:'hold',until:task.until});
  function finish(error,result){
   if(done)return;
   done=true;clearTimeout(timer);port?.close();
   signal.removeEventListener('abort',abort);
   window.removeEventListener('pagehide',leave);
   window.removeEventListener('pageshow',wake);
   document.removeEventListener('visibilitychange',visible);
   if(error){discard();reject(error)}else resolve(result);
  }
  function abort(){finish(signal.reason||Error(fallback))}
  function leave(e){if(!task.until&&!e.persisted)discard()}
  function wake(e){if(e.persisted)connect(true)}
  function visible(){if(!document.hidden&&started)connect(true)}
  function watch(){
   clearTimeout(timer);
   timer=setTimeout(()=>{if(!document.hidden)connect(true);else watch()},16000);
  }
  function connect(probe=false){
   if(done)return;
   if(!reg.active||signal.aborted||window.GUIDE_CHAT.off()){finish(Error(fallback));return}
   const channel=new MessageChannel();
   port?.close();port=channel.port1;
   port.onmessage=async({data})=>{
    if(done)return;
    watch();
    switch(data.type){
     case 'attached':started=true;break;
     case 'stored':
      if(ticket.queued){delete ticket.queued;task.confirm?.()}
      break;
     case 'progress':progress(data.text,data.intent,data.step);break;
     case 'storage':task.noWorker();break;
     case 'missing':
      if(!task.until||reattaching){finish(Error(fallback));return}
      reattaching=true;
      connect();break;
     case 'error':finish(Error(data.message||fallback));break;
     case 'result':
      try{finish(null,window.GUIDE_RECOVERY.unpack(data.result)[0].turn)}
      catch{finish(Error(fallback))}
      break;
     case 'rank':{
      const key=JSON.stringify([data.kind,data.args]);
      if(!ranks.has(key))ranks.set(key,device(data).catch(()=>null));
      const value=await ranks.get(key);
      if(!done)port.postMessage({type:'ranked',seq:data.seq,value});
      break;
     }
    }
   };
   const message={type:'connect',ticket,until:task.until,probe};
   if(!probe)Object.assign(message,{q,history,resume:resuming||reattaching,
    catalog:window.GUIDE_CATALOG,records:window.GUIDE_LIBRARY.records});
   try{reg.active.postMessage(message,[channel.port2]);watch()}
   catch{finish(Error(fallback))}
  }
  signal.addEventListener('abort',abort,{once:true});
  window.addEventListener('pagehide',leave);
  window.addEventListener('pageshow',wake);
  document.addEventListener('visibilitychange',visible);
  connect();
 });
}
window.GUIDE_JOBS={create,valid,run};
})();
