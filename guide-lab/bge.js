(() => {
'use strict';
const $=id=>document.getElementById(id);
const panel=$('bgePanel'),open=$('bgeOpen'),toggle=$('bgeToggle'),remove=$('bgeDelete'),meter=$('bgeMeter'),info=$('bgeStatus');
if(!panel||!open)return;
const pref='guide.bge.fp32.2aca5884';
let mode='',busy='',stop;
try{mode=localStorage.getItem(pref)||''}catch{}
const set=v=>{mode=v;try{if(v)localStorage.setItem(pref,v);else localStorage.removeItem(pref)}catch{}};
const enabled=()=>mode==='on'&&!busy;
const ready=()=>self.isSecureContext&&self.Worker&&self.caches&&self.WebAssembly&&crypto.subtle;
function paint(message){
 const downloading=busy==='install',ranking=busy==='rank';
 open.textContent='BGE 원본 · '+(downloading?'설치 중':mode==='on'?'사용 중':mode==='off'?'꺼짐':mode==='part'?'설치 계속':'선택 설치 2.29GB');
 meter.hidden=!downloading;
 remove.hidden=!!busy||!mode;
 toggle.disabled=ranking||busy==='clear';
 toggle.textContent=downloading?'설치 중단':mode==='on'?'끄기':mode==='off'?'다시 켜기':mode==='part'?'설치 이어 하기':'원본 설치';
 info.textContent=message||(mode==='on'?'원본으로 후보를 비교해요.':mode==='off'?'저장한 원본을 보관하고 있어요.':mode==='part'?'다시 시작하면 저장한 부분부터 확인해요.':'선택 사항이에요.');
}
function job(op,payload={},signal,progress){
 return new Promise((resolve,reject)=>{
  const worker=new Worker(new URL('guide-model/bge-ko/worker.mjs?v=24b',document.baseURI),{type:'module'});
  let timer;
  const done=(value,err)=>{
   clearTimeout(timer);signal?.removeEventListener('abort',cancel);
   worker.terminate();stop=null;
   if(err)reject(Error(err));else resolve(value);
  };
  const cancel=()=>done(null,'cancelled');
  const watch=()=>{clearTimeout(timer);timer=setTimeout(()=>done(null,'timeout'),op==='rank'?600000:120000)};
  stop=cancel;
  if(signal?.aborted)return cancel();
  signal?.addEventListener('abort',cancel,{once:true});
  worker.onerror=()=>done(null,'worker');
  worker.onmessageerror=()=>done(null,'response');
  worker.onmessage=({data:d})=>{
   if(d.error)return done(null,d.error);
   if(d.installed||d.removed||d.scores)return done(d.scores||true);
   if(d.progress){
    watch();meter.value=100*d.progress;
    const pct=Math.floor(meter.value)+'%';
    open.textContent='BGE 원본 설치 중 · '+pct;info.textContent='파일을 확인하고 저장하고 있어요. '+pct;
   }
   if(d.layer&&d.layer%4===0)progress?.('BGE로 후보를 비교하고 있어요 · '+d.layer+'/24',undefined,2);
  };
  watch();worker.postMessage({op,...payload});
 });
}
// Cache only exact input pairs in this tab. Never persist questions in the model cache.
const pairs=new Map();
async function manage(op){
 if(busy)return;
 pairs.clear();
 if(!ready()){paint('이 환경에서는 원본을 저장하거나 실행할 수 없어요.');return}
 busy=op;meter.value=0;
 paint(op==='install'?'설치하는 동안 페이지를 열어 두세요.':'저장 파일을 삭제하고 있어요.');
 let message;
 try{
  if(op==='install'){
   const space=await navigator.storage?.estimate?.().catch(()=>null);
   if(!mode&&space?.quota&&space.quota-space.usage<2288170103)throw Error('quota');
   set('part');
  }
  await job(op);
  set(op==='install'?'on':'');
  message=mode?'설치했어요. 다음 자료 검색부터 원본을 사용해요.':'이 브라우저에서 BGE 파일을 삭제했어요.';
 }catch(e){
  message=op==='clear'?'삭제하지 못했어요. 다시 시도해 주세요.':e.message==='cancelled'?'설치를 멈췄어요. 나중에 이어서 받을 수 있어요.':/quota/i.test(e.message)?'브라우저에 원본을 저장할 공간이 부족해요.':'설치를 마치지 못했어요. 연결과 저장 공간을 확인하고 다시 시도해 주세요.';
 }finally{busy='';paint(message)}
}
open.onclick=()=>{$('meaning').open=false;panel.showModal()};
$('bgeClose').onclick=()=>panel.close();
toggle.onclick=()=>{
 if(busy==='install'){stop?.();return}
 if(busy)return;
 pairs.clear();
 if(mode==='on'||mode==='off'){set(mode==='on'?'off':'on');paint();return}
 manage('install');
};
remove.onclick=()=>manage('clear');
window.GUIDE_RERANK={enabled,reset:()=>pairs.clear(),async rank(q,docs,signal,progress){
 if(!enabled())return null;
 busy='rank';paint('기기에서 후보를 비교하고 있어요.');
 let message;
 try{
  signal?.throwIfAborted();
  const key=text=>JSON.stringify([q,text]);
  const missing=[...new Set(docs.filter(text=>!pairs.has(key(text))))];
  const values=missing.length?await job('rank',{q,docs:missing},signal,progress):[];
  signal?.throwIfAborted();
  if(values?.length!==missing.length||!values.every(Number.isFinite))return null;
  missing.forEach((text,n)=>pairs.set(key(text),values[n]));
  const scores=docs.map(text=>pairs.get(key(text)));
  while(pairs.size>150)pairs.delete(pairs.keys().next().value);
  return scores;
 }
 catch(e){
  if(!signal?.aborted){
   set(e.message==='missing'?'part':'off');
   message=mode==='part'?'저장 파일이 부족해요. 다시 설치해 주세요.':'이번 기기에서 비교하지 못해 BGE를 껐어요. 다시 켤 수 있어요.';
  }
  return null;
 }finally{busy='';paint(message)}
}};
paint();
if(new URLSearchParams(location.search).get('bge')==='1')window.addEventListener('load',()=>{if(!panel.open)panel.showModal()},{once:true});
})();
