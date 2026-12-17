(() => {
'use strict';
const $=id=>document.getElementById(id),g=window.GUIDE_CHAT,r=window.MERE_READER;
const log=$('thread'),draft=$('draft'),dialog=$('library'),shelf=$('pages');
const names={A:'A · 기존 추천',B:'B · 심층 자료로 추천'};
let h=[],active,guard=null;
function el(type,cls='',text=''){
 const a=document.createElement(type);if(cls)a.className=cls;a.textContent=text;return a;
}
function link(txt,url){
 const a=el('a','',txt+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function button(txt,on,cls=''){
 const b=el('button',cls,txt);b.type='button';b.onclick=on;return b;
}
function error(msg=''){$('error').textContent=msg;$('error').hidden=!msg}
if(!g?.ready||!r||!window.ASK_THREAD||!window.LAB_FIND||typeof maskPII!=='function'||typeof riskOf!=='function'){
 error('독서 자료를 모두 불러오지 못했어요. 새로고침해 주세요.');return
}
function limit(){
 const date=new Date(),d=[date.getFullYear(),date.getMonth()+1,date.getDate()].join('-'),now=Date.now(),key='qp-ask-guard';
 let m=guard;try{m=JSON.parse(localStorage.getItem(key))||guard}catch{}
 if(Number(m?.u)>now)return '잠시 쉬고 있어요. '+Math.ceil((m.u-now)/1000)+'초 뒤에 다시 시도해 주세요.';
 if(m?.d!==d)m={d,t:[],n:0,s:0,u:0,w:''};
 if(m.n>=60)return '오늘 이 브라우저의 사이트 이용 한도에 도달했어요.';
 m.t=(Array.isArray(m.t)?m.t:[]).filter(t=>t<=now&&now-t<600000);
 const wait=m.t.length>=20||m.t.filter(t=>now-t<60000).length>=6;
 if(wait){m.s=(Number(m.s)||0)+1;m.u=now+[30,120,600][Math.min(m.s-1,2)]*1000;m.t=[]}
 else{m.n=(Number(m.n)||0)+1;m.t.push(now)}
 guard=m;try{localStorage.setItem(key,JSON.stringify(m))}catch{}
 return wait?'이용이 잦아 잠시 쉬고 있어요. '+Math.ceil((m.u-now)/1000)+'초 뒤 다시 시도해 주세요.':'';
}
function sync(){
 $('send').disabled=!!active||!draft.value.trim();
 $('send').hidden=$('counter').hidden=!!active;
 $('stop').hidden=$('busy').hidden=!active;
 $('counter').textContent=draft.value.length+' / 420';draft.readOnly=!!active;
 $('disabled').hidden=!g.off();$('disable').hidden=g.off();
 for(const b of document.querySelectorAll('.variants button'))b.disabled=!!active;
}
function begin(task){
 if(active)return false;
 if(g.off()){sync();error('사이트 AI를 켜면 보낼 수 있어요.');return false}
 const msg=limit();if(msg){error(msg);return false}
 task.ctrl=new AbortController();active=task;error();$('info').open=false;$('busy').textContent='연결하고 있어요';sync();return true;
}
function cancel(restore=true){
 const task=active;if(!task)return;
 active=null;task.ctrl.abort();task.bubble?.remove();
 if(restore&&task.q)draft.value=task.q;
 $('hello').hidden=!!log.children.length;sync();
}
function report(task,e){
 if(active!==task)return;
 cancel();
 error(e instanceof TypeError||e instanceof ReferenceError?'화면을 준비하지 못했어요. 다시 시도해 주세요.':e.message||'답하지 못했어요. 다시 보내 주세요.');
}
function progress(text){$('busy').textContent=text}
function edit(s){if(active)return;draft.value=s;sync();draft.focus();draft.setSelectionRange(s.length,s.length)}
function short(d){return [d.at,d.title].filter(Boolean).join(' · ')}
function show(ids=[],focus=''){
 shelf.replaceChildren();
 $('libraryTitle').textContent=ids.length?'답변에 쓰인 근거':'독서 메모';
 shelf.append(el('p','','공개된 출판사 자료와 머리말, 해설, 발췌를 바탕으로 만든 요약입니다. 각 항목의 링크에서 맥락을 확인하세요. 장별 제목은 내용을 찾기 쉽게 풀어 썼습니다.'));
 const rows=ids.length?ids.map(id=>r.byId.get(id)):window.MERE.notes;
 let current='',target;
 for(const d of rows){
  const chapter=d.at?d.id.split('.')[0]+'부':'배경과 독서 안내';
  if(!ids.length&&chapter!==current){current=chapter;shelf.append(el('h3','',chapter))}
  const section=el('details');
  section.append(el('summary','',short(d)),el('p','',d.body));
  if(d.reading)section.append(el('p','sub','함께 생각할 점 · '+d.reading));
  for(const k of d.sources)section.append(link(...window.MERE.sources[k]));
  if(d.id===focus||ids.length===1){section.open=true;target=section}
  shelf.append(section);
 }
 if(ids.length)shelf.append(button('전체 메모 보기',()=>show(),'link'));
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
 if(target)dialog.scrollTop=Math.max(0,target.offsetTop-76);
}
function emitCompare(container,which,a){
 const details=el('details','compare');details.open=true;
 details.append(el('summary','',names[which]),el('p','',a.say));
 for(const d of a.cards){
  details.append(el('h3','',[d.workName,d.label].filter(Boolean).join(' · ')),el('p','',d.why));
  if(/^https:\/\//.test(d.url))details.append(link(d.kind==='책'?'도서 정보':'영상 보기',d.url))
 }
 const note=which==='A'?'기존 자료와 추천 절차':a.extra?'추천 단계에서 자율형이 열어 본 독서 메모를 추가했어요.':'추천 단계 전에 답이 끝나 추가 메모를 사용하지 않았어요.';
 details.append(el('p','sub',note+' · AI '+a.calls+'회'));
 container.append(details);return details;
}
async function compare(container,b,which,turn,prev){
 const task={};if(!begin(task))return;
 try{
  const a=await r.compare(which,turn,prev,task.ctrl.signal,progress);
  if(active!==task)return;
  const details=emitCompare(container,which,a);
  b.textContent=which+' 답변 보기';b.onclick=()=>{details.open=true;details.scrollIntoView({block:'start'})};
  active=null;sync();details.scrollIntoView({block:'start'});
 }catch(e){report(task,e)}
}
function render(turn,prev){
 const box=el('div','turn'),article=el('article','response');
 const head=el('div','book');head.append(el('span','','C'),turn.safety?'안전 안내':'하이쿠 · 자율형');article.append(head);
 for(const v of turn.parts){
  const p=el('p','',v.t);
  for(const id of v.r){
   const b=button(String(turn.refs.indexOf(id)+1),()=>show(turn.refs,id),'cite');
   b.title=short(r.byId.get(id));b.setAttribute('aria-label','근거 보기 · '+b.title);p.append(b);
  }
  article.append(p);
 }
 box.append(article);
 if(turn.safety){
  article.append(el('div','foot',turn.calls?'자료 추천을 잠시 멈췄어요.':'이번 입력은 이 기기에서만 확인했어요.'));
 }else{
  const basis=el('details','basis');
  basis.append(el('summary','',turn.refs.length?'근거 '+turn.refs.length+'곳과 열람 기록':'열람 기록과 설명 범위'));
  const refs=el('div','refs');
  turn.refs.forEach((id,i)=>refs.append(button((i+1)+'. '+short(r.byId.get(id)),()=>show(turn.refs,id))));
  basis.append(refs,el('p','sub','기본 메모 · 집필 목적, 출간 배경, 전체 구성'));
  if(turn.carried.length)basis.append(el('p','sub','앞선 답변에서 이어 읽기 · '+turn.carried.map(id=>short(r.byId.get(id))).join(', ')));
  for(const [j,ids] of turn.reading.entries())basis.append(el('p','sub','추가 열람 '+(j+1)+' · '+ids.map(id=>{const d=r.byId.get(id); return d.at||d.title}).join(', ')));
  basis.append(el('p','sub','하이쿠 '+turn.calls+'회 호출 · 근거 표시는 모델이 선택한 독서 메모입니다. 실제 원문과 다를 수 있어요.'));
  article.append(basis);
  const bar=el('div','variants');bar.append(el('span','','같은 질문으로 비교'));
  for(const k of ['A','B']){
   const b=button(names[k],()=>compare(box,b,k,turn,prev));bar.append(b);
  }
  box.append(bar);
  const info=el('details');info.append(el('summary','','비교 방법'),el('p','sub','A는 기존 시험판과 같은 분류와 자료 추천을 사용합니다. B는 같은 절차의 추천 단계에 C가 열어 본 메모를 더합니다. 책 이름이 없는 질문에는 A와 B에 이 책을 지정합니다. 비교는 각각 한 번만 요청하고 다음 대화에는 C의 답변만 이어집니다.'));
  box.append(info)
 }
 log.append(box);return box;
}
$('chat').onsubmit=async e=>{
 e.preventDefault();if(active)return;
 const q=g.safe(draft.value).slice(0,420);
 if(!/[a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ]/i.test(q)){error('질문을 글로 적어 주세요.');return}
 const prev=window.ASK_THREAD.fresh(q)?[]:h;
 const local=g.localProtection(q,prev);
 const task={q,bubble:el('div','question',q)};
 if(!local&&!begin(task))return;
 if(local){task.ctrl=new AbortController();active=task;error()}
 $('hello').hidden=true;draft.value='';log.append(task.bubble);sync();
 window.scrollTo(0,document.documentElement.scrollHeight);
 try{
  const a=await r.discuss(q,prev,task.ctrl.signal,progress);
  if(active!==task)return;
  const turn={q,...a};
  const box=render(turn,prev);
  h=[...prev,turn].slice(-4);active=null;sync();
  box.scrollIntoView({block:'start'});
  if(!matchMedia('(pointer:coarse)').matches)draft.focus({preventScroll:true});
 }catch(err){report(task,err)}
};
$('clear').onclick=()=>{cancel(false);h=[];log.replaceChildren();$('hello').hidden=false;$('info').open=false;error();edit('');window.scrollTo(0,0)};
$('stop').onclick=()=>cancel();
$('shelf').onclick=()=>show();$('close').onclick=()=>dialog.close();
for(const b of document.querySelectorAll('.prompts button'))b.onclick=()=>edit(b.querySelector('span').textContent);
function switchAI(off){
 if(off)cancel();
 try{localStorage.setItem('qp-ai-off',off?'1':'0')}catch{error('AI 사용 설정을 저장할 수 없어요.');return}
 error();$('info').open=false;sync();
}
$('enable').onclick=()=>switchAI(false);$('disable').onclick=()=>switchAI(true);
window.addEventListener('storage',e=>{if(e.key==='qp-ai-off'||e.key===null){if(g.off())cancel();sync()}});
draft.addEventListener('input',sync);
draft.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229&&(!matchMedia('(pointer:coarse)').matches||e.ctrlKey||e.metaKey)){e.preventDefault();if(!active)$('chat').requestSubmit()}});
sync();
})();
