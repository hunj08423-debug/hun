(() => {
'use strict';
const $=id=>document.getElementById(id);
const panel=$('bgePanel'),open=$('bgeOpen'),toggle=$('bgeToggle'),remove=$('bgeDelete'),meter=$('bgeMeter'),info=$('bgeStatus');
if(!panel||!open)return;
const pref='guide.bge.fp32.2aca5884';
let mode='',busy='',stop;
try{mode=localStorage.getItem(pref)||''}catch{}
const set=v=>{mode=v;try{if(v)localStorage.setItem(pref,v);else localStorage.removeItem(pref)}catch{}};
// 2026-12-23 지훈님 요청(17:32 '휴대폰에서 질문한번 날렸는데 4~5분씩 렉 걸린 것 마냥 …' · 19:48 'KURE와 BEG를 굳이 쓰는 메리트가 없어지지 않나요') — 받아 둔 원본이 있어도 쓰지 않고, 뜻이 가까운 차례로 가볍게 정렬한다(guide.js의 shared).
const idle=()=>!!window.GUIDE_CHAT?.shared?.();
const enabled=()=>mode==='on'&&!busy&&!idle();
const ready=()=>self.isSecureContext&&self.Worker&&self.caches&&self.WebAssembly&&crypto.subtle;
function paint(message){
 const downloading=busy==='install',ranking=busy==='rank',unused=idle();
 open.textContent='BGE 원본 · '+(downloading?'설치 중':mode==='on'?'사용 중':mode==='off'?'꺼짐':mode==='part'?'설치 계속':'선택 설치 2.29GB');
 meter.hidden=!downloading;
 remove.hidden=!!busy||!mode;
 toggle.disabled=ranking||busy==='clear';
 toggle.textContent=downloading?'설치 중단':mode==='on'?'끄기':mode==='off'?'다시 켜기':mode==='part'?'설치 이어 하기':'원본 설치';
 toggle.hidden=unused&&!downloading;
 if(unused&&mode&&!downloading)open.textContent='BGE 파일 삭제 · 2.29GB';
 info.textContent=message||(unused&&mode?'이제 쓰지 않는 파일이에요. 삭제하면 저장 공간이 늘어나요.':mode==='on'?'원본으로 후보를 비교해요.':mode==='off'?'저장한 원본을 보관하고 있어요.':mode==='part'?'다시 시작하면 저장한 부분부터 확인해요.':'선택 사항이에요.');
}
const address=()=>new URL('guide-model/bge-ko/worker.mjs?v=30a',document.baseURI);
// 설치와 삭제는 끝나면 닫는 작업자가 맡는다. 설치를 멈추면 작업자째 닫는다.
function job(op){
 return new Promise((resolve,reject)=>{
  const worker=new Worker(address(),{type:'module'});
  let timer;
  const done=err=>{
   clearTimeout(timer);worker.terminate();stop=null;
   if(err)reject(Error(err));else resolve(true);
  };
  const watch=()=>{clearTimeout(timer);timer=setTimeout(()=>done('timeout'),120000)};
  stop=()=>done('cancelled');
  worker.onerror=()=>done('worker');
  worker.onmessageerror=()=>done('response');
  worker.onmessage=({data:d})=>{
   if(d.error)return done(d.error);
   if(d.installed||d.removed)return done();
   if(d.progress){
    watch();meter.value=100*d.progress;
    const pct=Math.floor(meter.value)+'%';
    open.textContent='BGE 원본 설치 중 · '+pct;info.textContent='파일을 확인하고 저장하고 있어요. '+pct;
   }
  };
  watch();worker.postMessage({op});
 });
}
// 2026-12-23 지훈님 요청(17:01 'BGE는 필요한 기능 … 문제는 이제 시간이예요') — 질문마다 작업자를 새로 띄워 2.29GB를 다시 읽던 것을 바꿨다.
// 대화하는 동안 모델을 메모리에 두고, 2분 동안 쓰지 않으면 KURE처럼 내려놓는다. 다시 올리는 1~2초는 하이쿠가 질문을 읽는 동안 지나간다.
// 점수는 질문마다 그때의 대화 맥락으로 새로 매긴다.
let engine=null,rest,seq=0;
const calls=new Map();
function close(why='closed'){
 clearTimeout(rest);
 engine?.terminate();engine=null;
 for(const call of calls.values())call.end(why);
}
function ask(op,payload={},signal,progress){
 if(!engine){
  engine=new Worker(address(),{type:'module'});
  engine.onerror=()=>close('worker');
  engine.onmessageerror=()=>close('response');
  engine.onmessage=({data:d})=>calls.get(d.id)?.on(d);
 }
 clearTimeout(rest);
 return new Promise((resolve,reject)=>{
  const id=++seq;
  let timer;
  const watch=()=>{clearTimeout(timer);timer=setTimeout(()=>close('timeout'),120000)};
  const cancel=()=>{engine?.postMessage({op:'cancel',id});end('cancelled')};
  function end(err,value){
   if(!calls.delete(id))return;
   clearTimeout(timer);signal?.removeEventListener('abort',cancel);
   if(!calls.size&&engine)rest=setTimeout(close,120000);
   if(err)reject(Error(err));else resolve(value);
  }
  calls.set(id,{end,on(d){
   if(d.error)end(d.error);
   else if(d.scores||d.warm)end(null,d.scores||true);
   else{watch();if(d.done%4===0)progress?.('BGE로 후보를 비교하고 있어요 · '+d.done+'/'+d.of,undefined,2)}
  }});
  signal?.addEventListener('abort',cancel,{once:true});
  watch();engine.postMessage({op,id,...payload});
 });
}
function broke(e){
 close();
 set(e.message==='missing'?'part':'off');
 paint(mode==='part'?'저장 파일이 부족해요. 다시 설치해 주세요.':'이번 기기에서 비교하지 못해 BGE를 껐어요. 다시 켤 수 있어요.');
}
// Cache only exact input pairs in this tab. Never persist questions in the model cache.
const pairs=new Map();
async function manage(op){
 if(busy)return;
 pairs.clear();close();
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
 pairs.clear();close();
 if(mode==='on'||mode==='off'){set(mode==='on'?'off':'on');paint();return}
 manage('install');
};
remove.onclick=()=>manage('clear');
window.GUIDE_RERANK={enabled,installed:()=>!!mode,paint:()=>paint(),reset:()=>pairs.clear(),
warm(){if(enabled()&&!engine)ask('warm').catch(e=>{if(e.message!=='closed'&&mode==='on')broke(e)})},
async rank(q,docs,signal,progress){
 if(!enabled())return null;
 busy='rank';paint('기기에서 후보를 비교하고 있어요.');
 let failed;
 try{
  signal?.throwIfAborted();
  const key=text=>JSON.stringify([q,text]);
  const missing=[...new Set(docs.filter(text=>!pairs.has(key(text))))];
  const values=missing.length?await ask('rank',{q,docs:missing},signal,progress):[];
  signal?.throwIfAborted();
  if(values?.length!==missing.length||!values.every(Number.isFinite))return null;
  missing.forEach((text,n)=>pairs.set(key(text),values[n]));
  const scores=docs.map(text=>pairs.get(key(text)));
  while(pairs.size>150)pairs.delete(pairs.keys().next().value);
  return scores;
 }
 catch(e){if(!signal?.aborted)failed=e;return null}
 finally{busy='';if(failed&&failed.message!=='closed')broke(failed);else paint()}
}};
paint();
if(new URLSearchParams(location.search).get('bge')==='1')window.addEventListener('load',()=>{if(!panel.open)panel.showModal()},{once:true});
})();
