(() => {
'use strict';
const $=id=>document.getElementById(id),g=window.GUIDE_CHAT,r=window.MERE_READER;
const log=$('thread'),draft=$('draft'),dialog=$('library'),shelf=$('pages');
let h=[],active,guard=null;
const panel=window.frameElement?.id==='askGuideFrame';
if(panel){
 document.body.classList.add('in-guide');
 document.querySelector('#introB .lead').textContent='선정 기준을 통과한 책과 영상에서 질문에 맞는 대목을 찾아드려요.';
 document.querySelector('#hello .help').textContent='대화 중에도 위에서 방식을 바꿀 수 있어요.';
}
const visiblePanel=()=>!panel||!!window.frameElement?.getClientRects().length;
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
if(!g?.ready||!r||!window.GUIDE_LIBRARY?.records.has(window.GUIDE_LIBRARY.mere)||!window.ASK_THREAD||!window.LAB_FIND||typeof maskPII!=='function'||typeof riskOf!=='function'){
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
 if($('meaningToggle'))$('meaningToggle').disabled=!!active;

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
const {records,mere,stamp,status}=window.GUIDE_LIBRARY;
let mode=document.body.dataset.start,work=mere;
function openDialog(title){
 $('libraryTitle').textContent=title;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function show(rec,ids=[],focus=''){
 shelf.replaceChildren(el('p','',rec.scope));
 const rows=ids.length?rec.notes.filter(d=>ids.includes(d.id)):rec.notes;
 let target;
 for(const d of rows){
  const section=el('details');
  section.append(el('summary','',short(d)),el('p','',d.body));
  if(d.reading)section.append(el('p','sub','길잡이의 해석과 참고 사항 · '+d.reading));
  for(const [name,url] of d.links)section.append(link(name,url));
  if(d.id===focus||ids.length===1){section.open=true;target=section}
  shelf.append(section);
 }
 if(ids.length)shelf.append(button('전체 메모 보기',()=>show(rec),'link'));
 openDialog(rec.name+' · 근거 메모');
 if(target)dialog.scrollTop=Math.max(0,target.offsetTop-76);
}
function review(rec){
 const block=el('details','review');
 block.append(el('summary','',stamp(rec)+'　선정 근거 보기'));
 const body=el('div','reviewBody');
 body.append(el('strong','',rec.title+' · '+rec.std+' · '+rec.date),
  el('p','',rec.lead),el('p','sub','자료 기준표 1판 초안으로 살펴봤어요. 이 판정은 자료에 대한 기록이에요. AI의 추천과 해석은 아래 근거와 맞춰 보세요.'));
 if(rec.level==='강의 묶음')body.append(el('p','warn',rec.scope));
 for(const [no,name,m,s] of rec.rows){
  const row=el('details','criterion');
  row.append(el('summary',m==='y'?'':'warn',no+' '+name+' · '+status[m]),el('p','',s));
  if(no==='③')for(const [a,b] of rec.checks.slice(1))row.append(el('strong','',a),el('p','',b));
  if(no==='③'||no==='E1')row.open=true;
  body.append(row);
 }
 for(const s of rec.limits)body.append(el('p','sub',s));
 if(rec.warning)body.append(el('p','warn','살펴볼 점 · '+rec.warning));
 body.append(link('자료실에서 판정표와 출처 보기',rec.reviewURL));
 block.append(body);return block;
}
function choose(){
 const input=el('input'),list=el('div','pickList');
 input.type='search';input.placeholder='자료 제목이나 저자 찾기';input.setAttribute('aria-label',input.placeholder);
 function fill(){
  list.replaceChildren();
  const norm=s=>s.replace(/\s/g,'').toLowerCase();
  for(const rec of records.values()){
   if(!norm(rec.name+rec.author).includes(norm(input.value)))continue;
   const b=button(rec.name,()=>{dialog.close();select('C',rec.work);draft.focus({preventScroll:true})});
   b.append(el('small','',[rec.kind,rec.author,rec.deep?'장별 메모':rec.level==='강의 묶음'?'강의 묶음 판정':''].filter(Boolean).join(' · ')));
   list.append(b);
  }
  if(!list.children.length)list.append(el('p','','일치하는 자료가 없어요.'));
 }
 input.oninput=fill;fill();shelf.replaceChildren(input,list);openDialog('함께 볼 자료 선택');input.focus();
}
function select(m,key=work){
 mode=m;work=key;
 const rec=records.get(key),c=m==='C';
 if($('meaning'))$('meaning').hidden=c||g.off()||!g.engine?.supported||!window.GUIDE_SEMANTIC;
 $('modeB').setAttribute('aria-pressed',String(!c));$('modeC').setAttribute('aria-pressed',String(c));
 $('introB').hidden=c;$('introC').hidden=!c;
 $('target').hidden=!c;$('choose').textContent=rec.name+' ▾';$('choose').title='함께 볼 자료 바꾸기';
 $('feature').hidden=!rec.deep;$('other').hidden=rec.deep;
 $('otherTitle').textContent=rec.name;$('otherAuthor').textContent=rec.kind+' · '+rec.author;
 $('otherScope').textContent=rec.scope;
 $('scope').textContent=rec.deep?'장별 메모 · 공개 자료 요약':rec.scope;
 $('scope').hidden=!c;
 $('initialReview').replaceChildren(review(rec));
 draft.placeholder=c?'이 자료에서 궁금한 점을 물어보세요':'찾고 싶은 책이나 영상을 알려 주세요';
 if(!active)error();
}
function card(d){
 const rec=records.get(d.work),box=el('section','card');
 box.append(el('div','kicker',d.kind+' · '+d.author),el('h3','',d.workName));
 if(d.label)box.append(el('strong','location',d.label));
 box.append(el('p','',d.why));
 if(d.matched){
  const checked=el('details','matched');
  checked.append(el('summary','','질문과 맞춰 본 근거'),el('p','sub',d.matchedFrom+'에서 확인한 표현 · '+d.matched),
   el('p','sub','하이쿠가 앞선 추천 이유를 보지 않고 질문과 자료 기록을 다시 대조했어요. 위 표현은 길잡이 기록에서 가져왔어요.'));
  box.append(checked);
 }
 const b=el('div','refs');
 b.append(link(d.whole?d.shownSource:d.kind==='책'?'책 정보':'이 대목부터 보기',d.url));
 if((!d.whole||d.heading)&&d.noteId)b.append(button('대목 확인',()=>show(rec,[d.noteId])));
 b.append(button('C로 이어서 이야기하기',()=>focusChat('C',d.work),'go'));
 box.append(b);
 if(!d.whole)box.append(el('p','sub','대목 근거 · '+d.shownSource));
 else if(d.kind!=='책')box.append(el('p','sub','이 질문에 맞는 재생 위치를 특정하지 못해 전체 영상을 연결했어요.'));
 if(d.bound)box.append(el('p','sub','권하지 않는 쓰임 · '+d.bound));
 box.append(review(rec));return box;
}
function focusChat(m,key){
 select(m,key);
 draft.focus({preventScroll:true});
}
function compareTable(){
 const table=$('comparison').content.firstElementChild.cloneNode(true);
 const bar=el('div','refs');
 for(const m of ['B','C'])bar.append(button(m+' · '+$('mode'+m).lastChild.textContent,()=>{
  if(dialog.open)dialog.close();focusChat(m);
 }));
 table.append(bar);
 return table;
}
function render(turn){
 const box=el('div','turn'),article=el('article','response'),head=el('div','book');
 box.append(article);article.append(head);
 if(turn.help){head.textContent='길잡이 사용법';article.append(compareTable())}
 else if(turn.safety){head.textContent='먼저 함께 확인해요';article.append(el('p','',turn.say))}
 else if(turn.mode==='B'){
  head.textContent='B · 자료 찾기';
  if(turn.say)article.append(el('p','',turn.say));
  for(const d of turn.cards)article.append(card(d));
   if(turn.semantic!==undefined)article.append(el('p','sub',turn.semantic==='passages'?'작품과 대목을 뜻으로도 찾았어요.':turn.semantic==='works'?'작품을 뜻으로도 찾았어요.':'이번에는 기본 검색을 사용했어요.'));
 }else{
  const rec=records.get(turn.work),r=window.MERE_READER.reader(turn.work);
  head.textContent='C · '+rec.name;
  if(turn.notesOnly)article.append(el('p','warn','AI 설명을 근거와 연결하지 못했어요. 확인할 수 있는 메모를 그대로 보여드릴게요.'));
  for(const part of turn.parts){
   const p=el('p','',part.t);
   for(const id of part.r){
    const b=button(String(turn.refs.indexOf(id)+1),()=>show(rec,turn.refs,id),'cite');
    b.title=short(r.byId.get(id));b.setAttribute('aria-label','근거 보기 · '+b.title);p.append(b);
   }
   article.append(p);
  }
  if(turn.refs.length){
   const basis=el('details','basis'),refs=el('div','refs');
   basis.append(el('summary','','설명에 쓰인 근거 '+turn.refs.length+'곳'));
   turn.refs.forEach((id,i)=>refs.append(button((i+1)+'. '+short(r.byId.get(id)),()=>show(rec,turn.refs,id))));
   basis.append(refs,el('p','sub',rec.scope));
   if(turn.carried.length)basis.append(el('p','sub','앞서 본 메모 · '+turn.carried.map(id=>short(r.byId.get(id))).join(', ')));
   article.append(basis);
  }else article.append(el('p','sub','이 답변에 연결된 자료 대목은 없어요.'));
  article.append(review(rec));
  const nav=el('div','refs');
  nav.append(button('B로 관련 자료 찾기',()=>focusChat('B',rec.work),'go'),link(rec.kind==='책'?'책 정보':'전체 영상',rec.url));
  article.append(nav);
 }
 if(!turn.safety&&!turn.help&&!turn.notesOnly)article.append(el('div','foot','AI가 작성한 '+(turn.mode==='C'&&turn.refs.length?'설명이에요. 숫자를 눌러 근거를 확인해 보세요.':'안내예요. 선정 기록과 함께 살펴보세요.')));
 log.append(box);return box;
}
function asksHelp(q){
 const t=q.replace(/\s/g,'');
 return /(?:B(?:와|랑|하고|\/|,)?C|C와B|두방식|두모드|자료찾기와깊이이야기|깊이이야기하기와자료찾기|[BC](?:방식|모드)|길잡이(?:는|를|의)?(?:어떻게|사용법|기능)|이기능|^사용법|답변방식)/i.test(t)&&
 /차이|비교|다르|달라|어떻게|무엇|뭐|뭔|기능|설명|사용법|알려|궁금|구분/.test(t);
}
$('chat').onsubmit=async e=>{
 e.preventDefault();if(active)return;
 const q=g.safe(draft.value).slice(0,420);
 if(!/[a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ]/i.test(q)){error('질문을 글로 적어 주세요.');return}
 const prev=window.ASK_THREAD.fresh(q)?[]:h;
 const local=g.localProtection(q,prev);
 const help=!local&&asksHelp(q);
 const task={q,work,mode,bubble:el('div','question',q)};
 if(!local&&!help&&!begin(task))return;
 if(local||help){task.ctrl=new AbortController();active=task;error()}
 $('hello').hidden=true;draft.value='';log.append(task.bubble);sync();
 window.scrollTo(0,document.documentElement.scrollHeight);
 try{
  const a=help?{help:true}:local?{...local,calls:0}:
   task.mode==='B'?await g.respond(q,prev,task.ctrl.signal,progress):
   await r.reader(task.work).discuss(q,prev,task.ctrl.signal,progress);
  if(active!==task)return;
  const first=a.cards?.[0];
  const key=first?.work||(task.mode==='C'?task.work:undefined);
  const turn={q,mode:first?'B':task.mode,work:key,...a};
   if(first)turn.refs=a.cards.filter(d=>d.work===first.work).map(d=>d.whole&&!d.heading?'about':d.noteId).filter(id=>records.get(first.work).notes.some(n=>n.id===id));
  const box=render(turn);
  if(!help)h=[...prev,turn].slice(-4);
  active=null;
  if(first&&mode==='B'&&task.work===work)select('B',first.work);
  sync();
  box.scrollIntoView({block:'start'});
  if(!matchMedia('(pointer:coarse)').matches)draft.focus({preventScroll:true});
 }catch(err){report(task,err)}
};
$('clear').onclick=()=>{cancel(false);h=[];select(mode,mode==='C'?work:mere);log.replaceChildren();$('hello').hidden=false;$('info').open=false;error();edit('');window.scrollTo(0,0)};
$('stop').onclick=()=>cancel();
const scope=el('div','tiny');scope.id='scope';$('target').after(scope);
$('help').onclick=()=>{shelf.replaceChildren(compareTable());openDialog('두 방식 비교')};
$('modeB').onclick=()=>select('B');
$('modeC').onclick=()=>select('C');
$('choose').onclick=choose;
$('shelf').onclick=()=>show(records.get(work));$('close').onclick=()=>dialog.close();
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
if($('meaning')&&g.engine&&window.GUIDE_SEMANTIC){
 const e=g.engine,box=$('meaning'),toggle=$('meaningToggle'),state=$('meaningState');
 function refresh(){
  const pending=e.status==='loading',on=e.status==='ready';
  box.hidden=mode==='C'||g.off()||!e.supported;
  state.textContent=on?'작품과 대목 켜짐':pending?'준비 중 '+e.progress+'%':e.status==='fallback'?'준비 실패 · 기본 검색 중':'꺼짐';
  toggle.textContent=pending?'준비 중단':on?'끄기':e.status==='fallback'?'다시 준비':'켜기';
  if(on)box.open=false;
 }
 toggle.onclick=async()=>{
  if(active)return;
  if(e.status==='ready'||e.status==='loading'){e.disable();return}
  await e.download();refresh();
 };
 e.subscribe(refresh);
 window.addEventListener('storage',ev=>{
  if(ev.key===e.preferenceKey||ev.key===null){e.sync(ev.newValue);if(visiblePanel())g.warm();refresh()}
  if(ev.key==='qp-ai-off'){if(g.off())e.pause();else if(visiblePanel())g.warm();refresh()}
 });
 $('enable').addEventListener('click',()=>{g.warm();refresh()});
 $('disable').addEventListener('click',()=>{e.pause();refresh()});
 refresh();g.warm();
}
select(mode);sync();
})();
