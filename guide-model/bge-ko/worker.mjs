// The publisher's exact FP32 files. No rank request can start a model download.
// 2026-12-23 지훈님 요청(17:01 'BGE는 필요한 기능 … 문제는 이제 시간이예요') — 질문마다 2.29GB를 다시 읽고 한 갈래로 셈하던 것을 바꿨다.
//  · 모델은 대화하는 동안 메모리에 두고, 질문과 후보의 점수는 질문마다 새로 매긴다(대화 맥락에 맞춘 재정렬은 그대로).
//  · 24개 층을 여러 갈래가 나눠 맡고 후보들이 이어서 지나간다. 지훈님 PC(20갈래)의 앞에 띄운 탭에서 40개에 84초 걸리던 것이 11초가 됐고, 점수의 순서는 같다.
import {lane,lanes,share} from '../simd/pool.mjs?v=30a';
import meta from './manifest.mjs';
import {files,step,weights,words,cacheName,key,reader} from './store.mjs?v=30a';
const total=Object.values(files).flat().reduce((s,[n])=>s+n,0);
const sha=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),x=>x.toString(16).padStart(2,'0')).join('');
async function install(){
 const cache=await caches.open(cacheName);
 let loaded=0;
 for(const [name,parts] of Object.entries(files)){
  for(const [n,[size,hash]] of parts.entries()){
   const url=key(name,n),saved=await cache.match(url).then(r=>r?.arrayBuffer());
   if(saved?.byteLength!==size||await sha(saved)!==hash){
    if(saved)await cache.delete(url);
    const start=n*step;
    const r=await fetch(meta.url+name,{headers:{Range:'bytes='+start+'-'+(start+size-1)},credentials:'omit',referrerPolicy:'no-referrer'});
    if(r.status!==206)throw Error('range');
    const a=await r.arrayBuffer();
    if(a.byteLength!==size||await sha(a)!==hash)throw Error('checksum');
    await cache.put(url,new Response(a));
   }
   loaded+=size;postMessage({progress:loaded/total});
  }
 }
}
// XLM-R Unigram. Viterbi decoding on normalized, metaspace-delimited words.
function tokenizer(file){
 const {model}=JSON.parse(new TextDecoder().decode(file));
 const vocab=new Map(model.vocab.map(([s,score],id)=>[s,[id,score]]));
 const max=model.vocab.reduce((m,[s])=>Math.max(m,s.length),0);
 const unknown=model.vocab.reduce((m,[,x])=>Math.min(x,m),0)-10;
 const memo=new Map();
 function split(w){
  if(memo.has(w))return memo.get(w);
  const s='▁'+w,dp=Array(s.length+1);
  dp[0]={val:0};
  for(let a=0;a<s.length;a++){
   if(!dp[a])continue;
   const one=s.codePointAt(a)>65535?2:1;
   for(let b=a+one;b<=Math.min(a+max,s.length);b++){
    const hit=vocab.get(s.slice(a,b));
    if(!hit&&b!==a+one)continue;
    const [id,score]=hit||[model.unk_id,unknown],val=dp[a].val+score;
    if(!dp[b]||val>dp[b].val)dp[b]={id,val,a};
   }
  }
  const ids=[];
  for(let b=s.length;b;b=dp[b].a)if(dp[b].id!==3||ids.at(-1)!==3)ids.push(dp[b].id);
  ids.reverse();memo.set(w,ids);return ids;
 }
 return text=>text.normalize('NFKC').trim().split(/[\s▁]+/u).filter(Boolean).flatMap(split);
}
const D=1024,row=D*4;
let ready;
async function open(){
 const store=await reader(),count=lanes([12,8,6,4,3,2,1]);
 const parts=share(24,count).map(()=>lane(new URL('./part.mjs?v=30a',import.meta.url)));
 try{
  const vocab=new Uint8Array(files[words].reduce((a,[n])=>a+n,0));
  const read=async(name,n)=>{const a=new Float32Array(n);await store.read('roberta.embeddings.'+name,new Uint8Array(a.buffer));return a};
  const [encode,position,kind,gamma,beta]=await Promise.all([
   store.bytes(words,0,vocab).then(tokenizer),
   read('position_embeddings.weight',514*D),read('token_type_embeddings.weight',D),read('LayerNorm.weight',D),read('LayerNorm.bias',D),
   ...share(24,count).map(([from,to],n)=>parts[n].call('load',{from,to,last:n===count-1,cacheName}))
  ]);
  return {store,parts,encode,position,kind,gamma,beta,table:new Map()};
 }catch(e){parts.forEach(p=>p.close());throw e}
}
// Read only the embedding rows used by this conversation.
async function lookup({store,table},ids){
 const list=[...new Set(ids)].filter(id=>!table.has(id));
 const next=async()=>{
  while(list.length){
   const id=list.pop(),a=new Float32Array(D);
   await store.read('roberta.embeddings.word_embeddings.weight',new Uint8Array(a.buffer),id*row);
   table.set(id,a);
  }
 };
 await Promise.all(Array.from({length:32},next));
}
function embed({table,position,kind,gamma,beta},ids){
 const x=new Float32Array(D*ids.length);
 for(let j=0;j<ids.length;j++){
  const v=table.get(ids[j]),out=x.subarray(j*D,(j+1)*D);
  let sum=0,sq=0;
  for(let k=0;k<D;k++){
   out[k]=Math.fround(v[k]+kind[k])+position[(j+2)*D+k];
   sum+=out[k];sq+=out[k]*out[k];
  }
  const mean=sum/D,scale=1/Math.sqrt(sq/D-mean*mean+1e-5);
  for(let k=0;k<D;k++)out[k]=(out[k]-mean)*scale*gamma[k]+beta[k];
 }
 return x;
}
const stopped=new Set();
async function rank(id,query,documents){
 const m=await (ready??=open());
 const q=m.encode(query);
 const rows=documents.map((d,idx)=>({idx,ids:[0,...q,2,2,...m.encode(d),2]})).sort((a,b)=>b.ids.length-a.ids.length);
 if(rows.length<1||rows.length>50||rows[0].ids.length>512)throw Error('length');
 await lookup(m,rows.flatMap(r=>r.ids));
 const scores=Array(rows.length);
 let next=0,done=0;
 // 갈래보다 조금 많은 후보만 미리 보내, 멈추기를 누르면 곧 쉬게 한다.
 await Promise.all(Array.from({length:m.parts.length+2},async()=>{
  while(next<rows.length&&!stopped.has(id)){
   const {idx,ids}=rows[next++];
   let x=embed(m,ids);
   for(const part of m.parts)x=await part.call('run',{data:x,n:ids.length},[x.buffer]);
   scores[idx]=x;
   postMessage({id,done:++done,of:rows.length});
  }
 }));
 if(stopped.delete(id))throw Error('cancelled');
 return scores;
}
let queue=Promise.resolve();
self.onmessage=({data})=>{
 if(data.op==='cancel'){stopped.add(data.id);return}
 queue=queue.then(async()=>{
  try{
   if(data.op==='install'){await install();postMessage({installed:true})}
   else if(data.op==='clear'){await caches.delete(cacheName);postMessage({removed:true})}
   else if(data.op==='warm'){await (ready??=open());postMessage({id:data.id,warm:true})}
   else if(data.op==='rank'){if(!stopped.delete(data.id))postMessage({id:data.id,scores:await rank(data.id,data.q,data.docs)})}
  }catch(e){postMessage({id:data.id,error:String(e.message||e.name).slice(0,150)})}
 });
};
