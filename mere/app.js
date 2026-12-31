(() => {
'use strict';
const $=id=>document.getElementById(id),g=window.GUIDE_CHAT,r=window.MERE_READER;
const log=$('thread'),draft=$('draft'),dialog=$('library'),shelf=$('pages');
let h=[],active,guard=null;
const panel=window.frameElement?.id==='askGuideFrame';
if(panel)document.body.classList.add('in-guide');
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
function mark(icon){
 const paths={
  shield:'M12 2Q7 5 3 5v6q0 7 9 11 9-4 9-11V5q-4 0-9-3zM8 12l3 3 5-6',
  alert:'M10.3 4a2 2 0 0 1 3.4 0l8 14a2 2 0 0 1-1.7 3H4a2 2 0 0 1-1.7-3zM12 9v5m0 3v.1',
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
  bookmark:'M6 3h12v18l-6-4-6 4Z'
 };
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 path.setAttribute('d',paths[icon]);svg.append(path);return svg;
}
function disclosure(cls,title,icon='',badge=null){
 const group=el('details','fold '+cls),row=el('summary');
 if(icon)row.append(mark(icon));
 row.append(el('span','foldTitle',title));
 if(badge)row.append(badge);
 group.append(row);return group;
}
// 문장 안의 가운데점은 성구나 책 이름에도 쓰이므로 줄 앞의 목록 표시만 인식한다.
function readingText(parent,text){
 let list;
 for(const line of text.split(/\r?\n/)){
  if(!line.trim())continue;
  if(/^\s*·\s+/.test(line)){
   if(!list){list=el('ul','points');parent.append(list)}
   const item=el('li'),point=line.replace(/^\s*·\s+/,''),split=point.search(/ [—→] /);
   // 출처 대조 문구는 주장 바로 아래에 둔다. 괄호 안의 출처 표시는 그대로 둔다.
   if(split>0&&!/\([^)]*$/.test(point.slice(0,split))){
    item.append(point.slice(0,split),el('span','comparisonText',point.slice(split)));
   }else item.textContent=point;
   list.append(item);
  }else{
   list=null;
   const parts=line.length>140?line.split(/(?<=[가-힣][.!?])(?=\s)/):[line];
   let paragraph='';
   for(const part of parts){
    if(paragraph.length>=65){parent.append(el('p','',paragraph));paragraph=''}
    paragraph+=part;
   }
   if(paragraph)parent.append(el('p','',paragraph));
  }
 }
}
function readingPart(title,text,cls=''){
 const part=el('div','readingPart '+cls);
 part.append(el('strong','partTitle',title));readingText(part,text);
 return part;
}
function error(msg=''){$('error').textContent=msg;$('error').hidden=!msg}
if(!g?.ready||!r||!window.GUIDE_LIBRARY?.records.has(window.GUIDE_LIBRARY.mere)||!window.ASK_THREAD||!window.LAB_FIND||typeof maskPII!=='function'||typeof riskOf!=='function'||($('chatMemory')&&!window.GUIDE_THREAD?.separateName)){
 error('독서 자료를 모두 불러오지 못했어요. 새로고침해 주세요.');return
}
// Reading the remaining allowance must never advance the submission or cooldown counters.
function limit(peek=false){
 const date=new Date(),d=[date.getFullYear(),date.getMonth()+1,date.getDate()].join('-'),now=Date.now(),key='qp-ask-guard';
 let m=guard;try{m=JSON.parse(localStorage.getItem(key))||guard}catch{}
 const max=60;
 if(peek)return {max,left:max-Math.min(max,Math.max(0,m?.d===d?Math.floor(Number(m.n)||0):0))};
 if(Number(m?.u)>now)return '잠시 쉬고 있어요. '+Math.ceil((m.u-now)/1000)+'초 뒤에 다시 시도해 주세요.';
 if(m?.d!==d)m={d,t:[],n:0,s:0,u:0,w:''};
 if(m.n>=max)return '오늘 이 브라우저의 사이트 이용 한도에 도달했어요.';
 m.t=(Array.isArray(m.t)?m.t:[]).filter(t=>t<=now&&now-t<600000);
 const wait=m.t.length>=20||m.t.filter(t=>now-t<60000).length>=6;
 if(wait){m.s=(Number(m.s)||0)+1;m.u=now+[30,120,600][Math.min(m.s-1,2)]*1000;m.t=[]}
 else{m.n=(Number(m.n)||0)+1;m.t.push(now)}
 guard=m;try{localStorage.setItem(key,JSON.stringify(m))}catch{}
 return wait?'이용이 잦아 잠시 쉬고 있어요. '+Math.ceil((m.u-now)/1000)+'초 뒤 다시 시도해 주세요.':'';
}
function sizeDraft(){
 draft.style.height='auto';
 draft.style.height=draft.scrollHeight+'px';
}
// A quota change can swap the send button while the user is still composing.
let lastDraftWidth;
new ResizeObserver(()=>{
 const width=draft.offsetWidth;
 if(width&&width!==lastDraftWidth)sizeDraft();
 lastDraftWidth=width;
}).observe(draft);
function sync(){
 allowance?.update(!!active);
 sizeDraft();
 // 지금 열어 둔 자료와 마지막 답변의 제목이 같을 때만 중복을 피한다.
 const last=log.lastElementChild?.querySelector('.book[data-work]');
 for(const heading of log.querySelectorAll('.book[data-work]')){
  heading.hidden=heading===last&&heading.dataset.work===work;
 }
 $('send').disabled=!!active||!draft.value.trim();
 $('send').hidden=$('counter').hidden=!!active;
 $('stop').hidden=$('busy').hidden=!active;
 $('counter').textContent=draft.value.length+' / 420';draft.readOnly=!!active;
 $('disabled').hidden=!g.off();$('disable').hidden=g.off();
 pcDesk?.setBusy(!!active);
 mobileDesk?.setBusy(!!active);
 for(const k of ['scope','choose'])$(k).disabled=!!active;
 $('chat').classList.toggle('pending',!!active);
 if(recovery&&window.createGuideNotebook){
  $('chatSaves').hidden=!!active;
  $('saveChat').hidden=!rows.length;
 }
 $('counter').classList.toggle('counting',draft.value.length>320);
 if($('meaningToggle'))$('meaningToggle').disabled=!!active;

}
let starting=false;
async function begin(task,usage){
 if(active)return false;
 if(g.off()){sync();error('사이트 AI를 켜면 보낼 수 있어요.');return false}
 if(usage?.blocked()){sync();return false}
 // The shared browser allowance is counted once per submission, never per AI call.
 let msg;
 starting=true;
 try{msg=navigator.locks?await navigator.locks.request('qp-ask-guard',()=>limit()):limit()}
 catch{error('질문 전송을 준비하지 못했어요. 다시 보내 주세요.');return false}
 finally{starting=false}
 if(msg){sync();if(!usage?.blocked())error(msg);return false}
 task.ctrl=new AbortController();active=task;error();$('info').open=false;$('busy').textContent='연결하고 있어요';sync();return true;
}
function cancel(restore=true){
 const task=active;if(!task)return;
 active=null;checkpoint();task.ctrl.abort();task.wait?.remove();task.bubble?.remove();window.guideWaitState?.('idle');
 if(restore&&task.q)draft.value=task.q;
 $('hello').hidden=!!log.children.length;sync();
}
function report(task,e){
 if(active!==task)return;
 cancel();window.guideWaitState?.('error');
 error(e instanceof TypeError||e instanceof ReferenceError?'화면을 준비하지 못했어요. 다시 시도해 주세요.':e.message||'답하지 못했어요. 다시 보내 주세요.');
}
// Keep the indicator with its question. A late callback from an aborted run
// cannot update a replacement search, its announcement or the next draft.
let restart=null;
function waitHint(i){
 if(!i||i.safety!=='normal'||i.minorSelf||i.required||i.solo)return;
 if(i.child&&i.medium&&i.medium!=='any'&&i.goal!=='companion')return;
 if(i.adultFirst||i.who==='helper'){
  if(i.personal||i.goal==='companion')return ['대화를 여는 질문 예시','“내가 먼저 들어 줬으면 하는 얘기가 있어?”'];
  return ['대화를 여는 질문 예시','“어느 부분이 가장 궁금했어? 같이 살펴볼까?”'];
 }
 if(i.child)return ['함께 읽거나 본 뒤에','“어떤 장면이 제일 기억에 남았어?”'];
 if(i.goal==='study'||i.goal==='text')return ['읽으면서 생각해 볼 질문','“누구의 입장에서 보면 이 장면이 다르게 보일까?”'];
}
function hintBox(hint){
 const box=el('div','wait-hint');
 box.append(el('span','',hint[0]),el('p','',hint[1]));
 return box;
}
function showWait(task){
 const box=task.wait=el('section','guide-wait'),top=el('div','wait-head');
 const stage=el('strong','','질문을 읽고 있어요'),lights=el('span','wait-steps');
 stage.setAttribute('role','status');lights.setAttribute('aria-hidden','true');
 for(let k=0;k<4;k++)lights.append(el('i',k===0?'current':''));
 const status=el('div');status.append(stage,lights);top.append(status);
 if(panel&&window.foldGuide)top.append(button('접어 두기',()=>window.foldGuide(),'wait-fold'));
 const scope=el('div','wait-scope'),extra=el('div');
 box.append(top,scope,extra);
 if(panel&&window.foldGuide){
  const foot=el('div','wait-foot','이 탭을 열어 두시면 다른 메뉴를 둘러보는 동안에도 계속 찾아볼게요. ');
  foot.append(link('절기와 그림 새 탭에서 보기','feel.html'));
  box.append(foot);
 }
 if(recovery){
  const label=el('label','recovery-option'),input=el('input');
  input.type='checkbox';input.checked=!!until;input.onchange=toggleRecovery;
  input.setAttribute('aria-describedby','recoveryHelp');
  label.append(input,'이 탭에서 30분간 질문과 답변 이어받기');
  box.append(label);
 }
 log.append(box);
 pcDesk?.waitFor?.(box);
 window.guideWaitState?.('pending');
 let phase=0;
 return (message,i,step)=>{
  if(active!==task||task.ctrl.signal.aborted)return;
  phase=Math.max(phase,step??(i?1:0));
  stage.textContent=pcDesk?.waitMessage?.(message,i)??message;
  Array.from(lights.children).forEach((light,n)=>light.className=n<phase?'done':n===phase?'current':'');
  if(!i||task.work)return;
  const who=i.dual?'아이와 함께 볼 자료와 어른이 먼저 볼 자료':i.minorSelf?'내가 볼 자료':
   i.child?(i.age?i.age+' · ':'')+(i.solo?'혼자 볼 자료':'아이와 함께 볼 자료'):
   i.adultFirst?'어른이 먼저 살펴볼 자료':i.who==='helper'?'대화를 준비할 때 참고할 자료':'';
  if(who){
   scope.replaceChildren(el('span','','이렇게 찾고 있어요'),el('strong','',who));
   if(!i.minorSelf&&!task.audience?.ids&&(i.child||i.adultFirst)){
    const mode=i.child?'adult':'child',label=mode==='adult'?'어른이 먼저 볼 자료':'아이와 함께 볼 자료';
    const edit=el('div','wait-edit');
    edit.hidden=true;
    const toggle=button('바꾸기',()=>{
     edit.hidden=!edit.hidden;toggle.setAttribute('aria-expanded',String(!edit.hidden));
    },'wait-change');
    toggle.setAttribute('aria-expanded','false');
    edit.append(el('p','','‘'+label+'’로 바꿔 처음부터 다시 찾을까요?'),button('이 조건으로 다시 찾기',()=>{
     if(active!==task)return;
     cancel();
     restart={label,readerMode:mode};
     $('chat').requestSubmit();
     restart=null;
    },'wait-apply'),button('그대로 둘게요',()=>{toggle.click();toggle.focus()}));
    scope.append(toggle,edit);
   }
  }
  task.hint=waitHint(i);
  if(task.hint)extra.replaceChildren(hintBox(task.hint));
 };
}

function edit(s){if(active)return;draft.value=s;sync();draft.focus();draft.setSelectionRange(s.length,s.length)}
function short(d){return [d.at||d.clock,d.title].filter(Boolean).join(' · ')}
const {records,mere,stamp,status}=window.GUIDE_LIBRARY;
const start=document.body.dataset.start==='C'?mere:null;
let work=start,all=false;

// Leave unsent edits in memory. Only submitted questions can become a pending draft.
const recovery=$('recoverChat')&&window.GUIDE_RECOVERY;
const rows=[];
let until=0,interrupted='';
function updateRecovery(value){
 until=value?.until||0;
 if(active&&active.until!==until){
  active.until=until;
  active.hold?.();
 }
 for(const input of document.querySelectorAll('.recovery-option input'))input.checked=!!until;
 $('recoverySummary').textContent=until?'30분 복구 켜짐':'대화 복구 설정';
}
function forget(){
 if(!recovery)return;
 const removed=recovery.erase();
 updateRecovery(null);
 if(!removed)error('이 탭의 저장 공간을 확인할 수 없어요. 공용 기기라면 탭을 닫아 주세요.');
}
function checkpoint(renew=false){
 if(!recovery||!until)return;
 if(until<=Date.now()){forget();return}
 if(renew)until=Date.now()+recovery.ttl;
 if(!recovery.save({rows,work,all,until,pending:active?.q||interrupted,ticket:active?.ticket||undefined})){
  updateRecovery(null);
  error('이 탭에 대화를 저장할 수 없어 복구를 껐어요. 새로고침하지 말고 이 창을 열어 두세요.');
  return;
 }
 recovery.watch(updateRecovery);
}
function toggleRecovery(e){
 if(!e.target.checked){forget();return}
 until=Date.now()+recovery.ttl;
 checkpoint();
}
function loadRows(data,fromShelf=false){
 const saved=recovery.unpack(data);
 // Render completely before replacing an open conversation.
 const previous=[...log.childNodes];
 const next=[];
 try{
  for(const row of saved){
   log.append(el('div','question',row.label));
   const box=render(row.turn);
   if(row.fresh&&!row.turn.help)next.length=0;
   if(row.turn.contextBreak&&window.GUIDE_THREAD)next.splice(0,next.length,{memory:row.turn.memory,cards:[],calls:0,q:''});
   else if(!row.turn.help)next.push(row.turn);
   if(row.hint)box.querySelector('.response')?.append(hintBox(row.hint));
  }
 }catch(e){log.replaceChildren(...previous);throw e}
 previous.forEach(node=>node.remove());
 rows.length=0;rows.push(...saved);
 window.GUIDE_THREAD?.clear();
 h=next.slice(-4);
 all=!!data.all;
 interrupted=typeof data.pending==='string'?data.pending.slice(0,420):'';
 draft.value=interrupted;
 $('hello').hidden=!!(rows.length||interrupted);
 if(fromShelf){
  mobileDesk?.reset();select(null);
  $('info').open=$('meaning').open=false;
 }
 select(data.work);sync();
 if(rows.length||interrupted){
  const message=fromShelf?'보관함에서 지난 답변을 열었어요. 여기서 이어서 질문하셔도 좋아요.':
   interrupted&&jobs?.valid(data.ticket)&&!g.off()?'이 탭에서 진행하던 질문을 불러왔어요.':
   interrupted?'이전 검색이 중단됐어요. 입력창의 질문을 확인한 뒤 보내기를 눌러 주세요.':'이 탭에서 나눈 대화를 불러왔어요.';
  const note=el('p','restored',message);
  if(fromShelf)log.prepend(note);else log.append(note);
  requestAnimationFrame(()=>requestAnimationFrame(()=>note.scrollIntoView({block:fromShelf?'start':'end'})));
 }
}
function restore(){
 if(!recovery)return;
 if(window.createGuideNotebook){
  const book=window.createGuideNotebook({el,button,dialog,shelf,openDialog,
   snapshot:()=>recovery.snapshot(rows,work,all),
   busy:()=>!!active,occupied:()=>!!(rows.length||draft.value),
   replace:data=>{loadRows(data,true);checkpoint()}
  });
  $('saveChat').onclick=book.save;
  $('savedChats').onclick=$('viewSaved').onclick=book.list;
 }
 $('recoverChat').onchange=toggleRecovery;
 const check=()=>recovery.watch(updateRecovery);
 window.addEventListener('pageshow',check);
 document.addEventListener('visibilitychange',check);
 const data=recovery.read();
 if(!data)return;
 try{
  loadRows(data);check();
  if(interrupted&&jobs?.valid(data.ticket)&&!g.off()){
   // A restored task keeps the same ticket, audience, history and quota entry.
   sendQuestion(data.ticket);
  }
 }catch{
  window.GUIDE_THREAD?.clear();
  h=[];all=false;rows.length=0;log.replaceChildren();draft.value=interrupted='';
  $('hello').hidden=false;forget();select(start);sync();
  error('저장한 대화를 불러오지 못했어요. 새 대화를 시작해 주세요.');
 }
}

// 새 창으로 연 경우에만 독립 목록을 사용한다. 내장 화면에서 허가가 빠진 표지는 다시 불러오지 않는다.
const standaloneBooks=new Set(['book-dever-lives','book-fischer-ot','book-keller','book-lewis-grief','book-lewis-pain','book-keller2','book-lewis-mere','book-yancey','book-bonhoeffer','book-dunn-nt','book-barclay-gift','book-dunn-jr','book-lexham-gospels','book-barton-history','book-pelikan-bible','book-drama','book-gordon-bible','book-noll-turning']);
function thumbnail(rec,preview=false){
 const box=el('span',rec.kind==='책'?'cover':'cover video');
 box.setAttribute('aria-hidden','true');
 const lookup=window.frameElement?.libraryCoverFor;
 const book=rec.kind==='책'&&(lookup?lookup(rec.id):
  standaloneBooks.has(rec.id)?{src:'https://christculture.net/_read/n/img/library/'+rec.id+'.jpg'}:null);
 if(book||preview&&!rec.site&&rec.kind!=='책'&&/^[\w-]{11}$/.test(rec.work)){
  const img=el('img');img.alt='';img.decoding='async';img.referrerPolicy=book?'origin':'no-referrer';if(book)img.crossOrigin='anonymous';
  img.onerror=()=>img.remove();
  if(book){
   if(book.credit)box.dataset.credit=book.credit;
   img.style.objectFit='contain';
   img.style.backgroundColor='#fff';
  }else img.crossOrigin='anonymous';
  img.src=book?book.src:'https://i.ytimg.com/vi/'+rec.work+'/mqdefault.jpg';
  box.append(img);
 }
 return box;
}
function standards(){
 const byStandard=new Map();
 for(const rec of records.values())if(!rec.site&&!byStandard.has(rec.std))byStandard.set(rec.std,rec.rows);
 shelf.replaceChildren(el('p','','이 대화에서는 자료실 판정표에서 기준을 통과하고, 소개할 대목과 출처를 연결한 자료를 다뤄요. 자료마다 어떤 근거로 판단했는지 ‘선정 근거’에서 확인할 수 있어요.'));
 for(const [name,rows] of byStandard){
  const section=el('section','standard');
  section.append(el('h3','',name),el('p','',rows.map(row=>row[1]).join(' · ')));
  shelf.append(section);
 }
 shelf.append(el('p','sub','자료 선정과 AI의 해석은 별개예요. 개별 항목에는 부분 확인이나 미확인도 표시해요. 강의 묶음은 일부 회차만 검토한 경우가 있어요.'),link('자료실에서 판정표 보기','library.html'));
 openDialog('자료 선정 기준');
}
function openDialog(title){
 dialog.classList.toggle('searching',!!shelf.querySelector('input[type=search]'));
 $('libraryTitle').textContent=title;
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
}
function show(rec,ids=[],focus='',pane){
 if(!pane&&mobileDesk?.enabled)return mobileDesk.open(rec,focus||ids[0]);
 if(!pane&&pcDesk?.openFor(rec,'notes',focus||ids[0]))return;
 const content=pane||shelf;
 content.replaceChildren(el('p','',rec.scope));
 const rows=ids.length?rec.notes.filter(d=>ids.includes(d.id)):rec.notes;
 let target;
 for(const d of rows){
  const section=disclosure('memo',short(d));
  section.dataset.note=d.id;
  const c=d.context;
  if(c){
   section.append(el('p','sub',c.source+(d.clock?' · '+d.clock+'부터':'')),el('p','',c.body));
   if(c.play)section.append(link('여기부터 재생',c.play));
   if(c.use)section.append(readingPart('이런 관점으로 읽어 볼 수 있어요',c.use));
   if(c.editorial)section.append(readingPart('편집자의 제안',c.editorial));
   // 한국어 영상에서 들은 말 아래에서는, 영어판을 두고 적은 한계 글의 약호(E)를 ‘영어판’으로 읽어 준다.
   if(c.limit)section.append(readingPart('해석과 한계',c.english?window.GUIDE_CHAT.plainNote(d,c.limit,'영어판'):c.limit));
   if(c.risk)section.append(readingPart('주의할 점',c.risk,'risk'));
  }else{
   section.append(el('p','',d.body));
   if(d.reading)section.append(el('p','sub','길잡이의 해석과 참고 사항 · '+d.reading));
  }
  // 2026-12-28 지훈님 요청(10:53 '네, 하세요') — 한국어 영상에서 들은 말을 먼저 보이고, 영어판과 문헌을 읽은 예전 메모는 아래에 접어 둔다(korean.js).
  const older=c?.english&&disclosure('matched','영어판 해설과 문헌');
  if(older){
   older.append(el('p','sub','영어판 대본과 문헌을 읽고 적은 메모예요. 한국어 영상에서는 말하지 않거나 다르게 말할 수 있어요.'),el('p','',c.english),el('p','sub',c.from));
   section.append(older);
  }
  for(const [name,url] of d.links)(older||section).append(link(name,url));
  if(d.id===focus||ids.length===1){section.open=true;target=section}
  content.append(section);
 }
 if(pane)return;
 if(ids.length)shelf.append(button('전체 메모 보기',()=>show(rec),'link'));
 openDialog(rec.name+' · 근거 메모');
 if(target)dialog.scrollTop=Math.max(0,target.offsetTop-76);
}
function reviewLink(rec){
 const b=button('',()=>review(rec),'reviewLink');
 b.setAttribute('aria-haspopup','dialog');
 b.append(mark('shield'),el('span','','선정 근거 보기'),el('span','stamp',stamp(rec)),el('span','right'));
 return b;
}
function review(rec,pane){
 if(!pane&&mobileDesk?.enabled)return mobileDesk.open(rec,'',true);
 if(!pane&&pcDesk?.openFor(rec,'criteria'))return;
 const body=el('div','reviewBody');
 if(rec.site){
  body.append(el('h3','',rec.name),readingPart('자료 성격',rec.view),readingPart('대상',rec.forWhom),readingPart('확인한 범위',rec.scope));
  if(rec.warning)body.append(readingPart('살펴볼 점',rec.warning,'risk'));
  body.append(link('자료실에서 확인',rec.reviewURL));
  if(pane)pane.replaceChildren(body);else{shelf.replaceChildren(body);openDialog('자료와 확인 범위')}
  return;
 }
 const intro=el('div','reviewIntro');
 const stampLine=el('div','stamp',stamp(rec));stampLine.prepend(mark('shield'));
 intro.append(stampLine,el('h3','',rec.title),el('span','edition',rec.std+' · '+rec.date));
 const guide=disclosure('method','어떤 기준으로 선정했나요?');
 guide.append(el('p','',rec.lead),el('p','sub','자료 기준표 1판 초안으로 살펴봤어요. 이 판정은 자료 자체에 대한 기록이에요. AI의 추천과 해석은 별도로 확인해 주세요.'));
 body.append(intro,guide);
 if(rec.level==='강의 묶음')body.append(el('p','warn',rec.scope));
 const groups={
  '입문서 기준':{'①':'필수 항목','⑤':'추가 확인'},
  '영상관 기준':{'①':'필수 항목','④':'추가 확인'},
  '학술 명저 기준':{E1:'필수 항목',E3:'이 중 한 가지 이상 충족해야 해요'}
 }[rec.std];
 for(const [no,name,m,s] of rec.rows){
  if(groups?.[no])body.append(el('h4','groupTitle',groups[no]));
  const row=disclosure('criterion',no+' '+name,'',el('span','verdict state-'+m,status[m]));
  const content=el('div','criterionText');
  readingText(content,s);
  if(no==='③')for(const [a,b] of rec.checks.slice(1))content.append(readingPart(a,b,'fact'));
  row.append(content);
  body.append(row);
 }
 if(rec.limits.length)body.append(readingPart('판정 범위',rec.limits.join('\n')));
 if(rec.warning)body.append(readingPart('살펴볼 점',rec.warning,'risk'));
 body.append(link('자료실에서 판정표와 출처 보기',rec.reviewURL));
 if(pane){pane.replaceChildren(body);return}
 shelf.replaceChildren(body);openDialog('자료 선정 근거');
}
// 제목과 저자는 기기 안에서만 찾는다. PC에서는 입력 전에도 대상에 맞는 예시를 보여 준다.
function choose(){
 if(active)return;
 const input=el('input'),list=el('div','pickList');
 input.type='search';input.placeholder='제목이나 저자 이름';input.setAttribute('aria-label',input.placeholder);
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[^가-힣ㄱ-ㅎa-z0-9]/g,'');
 list.setAttribute('aria-live','polite');
 function row(rec){
  const b=button('',()=>focusChat(rec.work),'pick');
  const info=el('span');
  info.append(el('strong','',rec.name),el('small','',[rec.kind,rec.author,rec.level==='강의 묶음'?'일부 회차 확인':''].filter(Boolean).join(' · ')));
  b.append(thumbnail(rec),info,el('span','right'));
  return b;
 }
 function fill(){
  list.replaceChildren();
  const query=norm(input.value),words=input.value.trim().split(/\s+/).map(norm).filter(Boolean);
  if(!query){
   if(pcDesk?.enabled){
    const filter=window.guideAudience?.();
    for(const key of ['book-bonhoeffer','book-lewis-mere','book-lewis-grief']){
     const rec=records.get(key);
     if(rec&&(!filter||filter.ids.has(rec.id)))list.append(row(rec));
    }
   }
   return;
  }
  const score=r=>norm(r.name)===query?0:norm(r.name).startsWith(query)?1:norm(r.name).includes(query)?2:3;
  const audience=panel?window.guideAudience?.():null;
  const matches=Array.from(records.values()).filter(r=>(!audience||audience.ids.has(r.id))&&words.every(w=>norm(r.name+r.author+(r.aliases||[]).join(' ')).includes(w)));
  matches.sort((a,b)=>score(a)-score(b));
  for(const rec of matches.slice(0,3))list.append(row(rec));
  if(matches.length>3)list.append(el('p','sub','검색 결과가 더 있어요. 제목이나 저자 이름을 조금 더 적어 주세요.'));
  if(!matches.length)list.append(el('p','sub',audience?'선택하신 대상에 맞는 결과가 없어요. ‘모든 대상’으로 넓혀 보세요.':'맞는 자료가 없어요. 제목을 모르시면 대화에서 주제로 물어보세요.'));
 }
 input.oninput=()=>{fill();list.scrollTop=0};
 if(pcDesk?.enabled)fill();
 shelf.replaceChildren(input,list);openDialog(pcDesk?.enabled?'제목이나 저자로 찾기':'제목으로 바로 열기');input.focus();
}
const prompts=['위로할 때 어떤 말부터 해야 할까요?','아이와 함께 볼 짧은 영상이 있나요?','다른 사람의 말을 잘 듣는 법을 다룬 책이 있을까요?','욥과 친구들의 대화를 짚어 주는 영상이 궁금해요.','『순전한 기독교』에서 교만을 다루는 대목을 찾아주세요.'];
const examples=rec=>!rec?prompts:rec.deep?['왜 이 책을 썼을까요? 네 부분이 어떻게 이어지는지도 궁금해요.','옳고 그름을 안다는 게 하나님이 계신다는 근거가 되나요?','용서하려면 그 사람을 다시 믿어야 할까요?']:['이 자료의 핵심을 쉽게 설명해 주세요.','어떤 근거로 이 자료를 선정했나요?'];
function select(key){
 const rec=records.get(key);
 work=rec?.work||null;
 mobileDesk?.select(work,h);
 pcDesk?.select(work,h);
 $('target').hidden=$('shelf').hidden=!rec;
 $('scope').hidden=!!rec;
 $('meaning').hidden=!!rec||g.off()||!g.cloud&&!(g.engine?.supported&&window.GUIDE_SEMANTIC);
 if(rec){
  $('cover').replaceChildren(thumbnail(rec));
  $('title').textContent=rec.name;$('author').textContent=rec.author;
  $('initialReview').onclick=()=>review(rec);
 }
 $('hello').querySelector('h1').textContent=rec?'어떤 점이 궁금하세요?':'어떤 자료를 찾으세요?';
 $('hello').querySelector('.lead').textContent=rec?(rec.deep?'C. S. 루이스 · 홍성사 · 4부 33장':rec.scope):'선정 기준을 통과한 책과 영상, 웹 자료에서 찾아드려요.';
 $('examples').replaceChildren(...examples(rec).slice(0,2).map(s=>button(s,()=>edit(s))));
 // 2026-12-19 지훈님 요청. 내장 대화의 좁은 입력창에서도 안내 문구가 한 줄에 들어가도록 한다.
 draft.placeholder=panel?(rec?'이 '+rec.kind+'에 대해 물어보세요':'궁금한 점을 적어 주세요'):rec?'이 '+rec.kind+'에 대해 이어서 물어보세요':matchMedia('(max-width:360px)').matches?'궁금한 점을 적어 주세요':'궁금한 점이나 고민을 적어 주세요';
 if(!active)error();
}
function card(group,number){
 const d=group[0];
 const rec=records.get(d.work),box=el('section','card');
 const top=el('div','cardTop'),meta=el('div');
 meta.append(el('h3','',d.workName),el('div','kicker',[number?number+'번':'',d.kind,d.author,d.readerLabel||(d.adultFirst?'어른이 먼저':null),group.length>1?group.length+'개 대목':d.relation==='applied'?'간접 연결':''].filter(Boolean).join(' · ')));
 const image=el('span',d.kind==='책'?'jacket':'still');
 image.append(thumbnail(rec,true));
 mobileDesk?.addLink(meta,rec,group);
 top.append(image,meta);box.append(top);
 if(d.catalogue)box.append(el('p','sub','자료 정보 · '+d.catalogue));
 if(d.exceptions)box.append(el('p','warn',d.exceptions));
 group.forEach((item,index)=>passage(box,rec,item,index,group.length));
 const items=[...new Set(group.flatMap(item=>(item.bound||'').split(' · ').filter(Boolean)))];
 if(items.length){
  const caution=disclosure('caution','피할 것','alert',el('span','quantity',items.length+'가지'));
  const list=el('ul','points');
  for(const item of items)list.append(el('li','',item));
  caution.append(list);
  caution.open=true;
  box.append(caution);
 }
 box.append(reviewLink(rec));
 pcDesk?.register(box,rec.work);
 return box;
}
function passage(box,rec,d,index,count){
 if(count>1 || d.role==='extra')box.append(el('div','passageTitle',[d.role==='extra'?'함께 참고할 대목':'',count>1?'대목 '+(index+1):'',d.relation==='applied'?'간접 연결':''].filter(Boolean).join(' · ')));
 if(d.application)box.append(readingPart(d.relation==='applied'?'이렇게 연결해 봤어요':'이 자료를 권하는 이유',d.application,'application'));
 if(d.label){
  const heading=el('strong','location',d.label);
  heading.prepend(mark('bookmark'));box.append(heading);
 }
 const said=el('div','said');readingText(said,d.why);box.append(said);
 const b=el('div','refs');
 const watch=link(d.whole?d.shownSource:d.kind==='책'?'책 정보':'여기부터 재생',d.url);
 if(!d.site&&d.kind!=='책')watch.className='play';
 if(rec.destinations){
  if(!index)for(const [name,url] of rec.destinations)b.append(link(name,url));
 }else if(!index||d.kind!=='책')b.append(watch);
 if((!d.whole||d.heading)&&d.noteId)b.append(button('대목 확인',()=>show(rec,[d.noteId])));
 if(index===count-1)b.append(button('이 자료로 대화',()=>focusChat(d.work),'go'));
 box.append(b);
 if(d.provenance||!d.whole)box.append(el('p','sub','확인한 출처 · '+(d.provenance||d.shownSource)));
 if(d.whole&&!d.site&&d.kind!=='책')box.append(el('p','sub','이 질문에 맞는 재생 위치를 특정하지 못해 전체 영상을 연결했어요.'));
 if(d.matched||d.interpretation){
  const checked=disclosure('matched','추천 근거와 해석','search');
  if(d.matched)checked.append(readingPart(d.matchedFrom+'에서 확인한 표현',d.matched,'sourceText'));
  if(d.interpretation)checked.append(readingPart('길잡이의 해석',d.interpretation));
  checked.append(el('p','sub',(d.relation==='applied'?'원래 대목은 다른 맥락을 다뤄요. ':'')+'질문과 연결한 설명은 AI의 해석이에요.'));
  if(d.context?.limit)checked.append(readingPart('해석과 한계',d.context.limit));
  box.append(checked);
 }
}
function focusChat(key){
 if(active)return;
 if(dialog.open)dialog.close();
 all=!key;

 const prior=work;
 select(key);
 sync();checkpoint();
 pcDesk?.transitionLine(prior);
 mobileDesk?.transitionLine(prior);
 if(!panel||(!mobileDesk?.enabled&&!matchMedia("(pointer:coarse)").matches))draft.focus({preventScroll:true});
}
function compareTable(){
 const table=$('comparison').content.firstElementChild.cloneNode(true);
 const bar=el('div','prompts');
 for(const s of examples(records.get(work)))bar.append(button(s,()=>{dialog.close();edit(s)}));
 table.append(button('자료 선정 기준 보기',standards,'link'),el('h3','','질문 예시'),bar);
 return table;
}
function render(turn,localNotice=''){
 const box=el('div','turn'),article=el('article','response'),head=el('div','book');
 box.append(article);article.append(head);
 if(turn.help){head.textContent='길잡이 사용법';article.append(compareTable())}
 else if(turn.safety){
  head.textContent='먼저 함께 확인해요';article.append(el('p','',turn.say));
  // 2026-12-28 지훈님 요청(09:29 '번호도 넣어서') — 멈춘 안내에 누르면 바로 이어지는 번호를 함께 둔다.
  // 1388은 휴대전화로 걸 때 지역번호가 있어야 해서(성평등가족부 누리집) ask-heart.js의 단추처럼 문자로 잇는다.
  const calls=el('p','calls');
  for(const [name,url] of [['아동학대 신고 112','tel:112'],['자살예방상담전화 109','tel:109'],['청소년상담 1388 문자','sms:1388']]){const a=el('a','',name);a.href=url;calls.append(a)}
  article.append(calls);
 }
 else if(turn.mode==='B'){
  head.remove();
  if(turn.say)article.append(el('p','',turn.say));
  if(turn.cards.length){
   const collection=el('div','collection');
   const groups=g.groupCards(turn.cards);
   if(groups.length>1)article.append(el('div','count','함께 살펴볼 자료 '+groups.length+'개'));
   groups.forEach((group,i)=>collection.append(card(group,groups.length>1?i+1:0)));
   article.append(collection);
  }
   if(turn.browse){
    const {tag,conditions}=turn.browse;
    if(conditions)article.append(el('p','sub','확인한 조건 · '+conditions));
    if(tag){
     const p=el('p','sub','목록에는 조건과 다른 자료도 있어요. ');
     p.append(link('‘'+tag+'’ 목록 보기','/library.html?tag='+encodeURIComponent(tag)+'#all'));
     article.append(p);
    }
   }
   if(turn.note)article.append(el('p','sub',turn.note));
   if(turn.semantic!==undefined)article.append(el('p','sub',turn.semantic==='passages'?'작품과 대목을 뜻으로도 찾았어요.':turn.semantic==='works'?'작품을 뜻으로도 찾았어요.':'이번에는 기본 검색을 사용했어요.'));
   if(turn.reranker==='bge')article.append(el('p','sub','이 기기에서 BGE 원본으로 후보 순서를 다시 정했어요.'));
   if(turn.reranker==='fallback')article.append(el('p','sub','BGE 비교를 완료하지 못해 기존 후보 순서로 검토했어요.'));
 }else{
  const rec=records.get(turn.work),r=window.MERE_READER.reader(turn.work);
  head.textContent=rec.name;head.dataset.work=rec.work;
  if(turn.notesOnly)article.append(el('p','warn','AI 설명을 근거와 연결하지 못했어요. 확인할 수 있는 메모를 그대로 보여드릴게요.'));
  for(const part of turn.parts){
   const p=el('p','',part.t);
   for(const id of part.r){
    const b=button('['+(turn.refs.indexOf(id)+1)+']',()=>show(rec,turn.refs,id),'cite');
    b.title=short(r.byId.get(id));b.setAttribute('aria-label','근거 보기 · '+b.title);p.append(b);
   }
   article.append(p);
  }
  if(turn.refs.length){
   const basis=el('div','basis');
   for(const id of turn.refs){
    const b=button('',()=>show(rec,turn.refs,id),'note');
    b.append(el('span','noteTitle',short(r.byId.get(id))),el('span','more','대목 확인'),el('span','right'));
    basis.append(b);
   }
   article.append(basis);
  }else if(turn.decision!=='목록 정보 확인')article.append(el('p','sub','이 답변에 연결된 자료 대목은 없어요.'));
  const extra=disclosure('extra',rec.name+' · 출처와 선정 근거'),nav=el('div','refs');
  extra.append(el('p','sub',rec.scope));
  if(turn.carried.length)extra.append(el('p','sub','앞서 본 메모 · '+turn.carried.map(id=>short(r.byId.get(id))).join(', ')));
  nav.append(button('관련 자료 찾기',()=>focusChat(null),'go'));
  if(rec.destinations)for(const [name,url] of rec.destinations)nav.append(link(name,url));
  else nav.append(link(rec.kind==='책'?'책 정보':'전체 영상',rec.url));
  extra.append(reviewLink(rec),nav);article.append(extra);
 }
 if(localNotice)article.prepend(el('p','',localNotice));
 // 2026-12-28 지훈님 요청(08:30) — '엘리야는 왜 죽고 싶다고 했나요?'를 이제 멈추지 않고 답하는 대신, 묻는 분을 위해 상담 번호를 함께 보여 준다. warn은 휴대폰에서 장을 나눠도 늘 보이는 자리다.
 const care=!turn.help&&!turn.safety&&g.careLine?.(turn.q);
 if(care)article.append(el('p','warn',care));
 log.append(box);
 // 2026-12-19 지훈님 요청. 검토된 답변을 그대로 두고 모바일에서만 같은 요소를 나누어 보여 준다.
 if(panel)window.mobileReading?.add(box,turn);
 return box;
}
function asksHelp(q){
 const t=q.replace(/\s/g,'');
 return /(?:B(?:와|랑|하고|\/|,)?C|C와B|두방식|두모드|자료찾기와깊이이야기|깊이이야기하기와자료찾기|[BC](?:방식|모드)|길잡이(?:는|를|의)?(?:어떻게|사용법|기능)|이기능|^사용법|답변방식)/i.test(t)&&
 /차이|비교|다르|달라|어떻게|무엇|뭐|뭔|기능|설명|사용법|알려|궁금|구분/.test(t);
}
const jobs=window.GUIDE_JOBS;
$('chat').onsubmit=e=>{e.preventDefault();sendQuestion()};
async function sendQuestion(resume){
 if(active||starting)return;
 const thread=window.GUIDE_THREAD,localInput=thread?.mask(draft.value);
 const masked=g.safe(localInput?.q??draft.value);
 let input=masked.slice(0,420);
 if(!/[a-z0-9가-힣ㄱ-ㅎㅏ-ㅣ]/i.test(input)){error('질문을 글로 적어 주세요.');return}
 const fresh=(thread||window.ASK_THREAD).fresh(input),prev=fresh?[]:h;
 const local=g.localProtection(input,prev)||(thread&&g.localProtection(draft.value,prev));
 if(!local&&!resume&&pcDesk?.enabled&&pcDesk.reviewQuestion){
  const reviewed=pcDesk.reviewQuestion(localInput,masked);
  if(reviewed===null)return;
  input=reviewed.slice(0,420);
 }
 if(!local&&localInput?.uncertain){
  error('모임 이름을 정확히 가리기 어려워 전송하지 않았어요. ‘기억한 조건’에 별칭을 등록하고, 질문에서는 이름을 빼 주세요.');
  return;
 }
 const q=localInput?.uncertain?'[개인정보 가림]':input;
 // A reminder is display-only. It must not displace the last recommendation
 // in context, become a pending draft, consume quota or enter either save.
 if(thread&&!local&&!prev.at(-1)?.safety&&(localInput.registerOnly||!thread.separateName(q))){
  if(localInput.registerOnly)thread.commit(localInput,fresh);
  const notice=localInput.registerOnly?'이 화면에서만 모임을 ‘'+thread.local()+'’로 기억할게요.':thread.notice(q,thread.prior(prev));
  log.append(el('div','question',q.includes('[이름]')?'모임 이름'+(/요일/.test(q)?'과 요일':'')+'을 알려 주세요.':q));
  const box=render({mode:'B',cards:[]},notice);
  draft.value='';interrupted='';$('hello').hidden=true;
  error();sync();checkpoint(true);box.scrollIntoView({block:'nearest'});
  return;
 }
 const help=!local&&asksHelp(q);
 const audience=resume?resume.audience:restart||(panel?window.guideAudience?.():null);
 const task={q,work:fresh?null:work,all,audience,bubble:el('div','question',audience?audience.label+' · '+q:q),until,resuming:!!resume};
 if(!local&&!help&&!resume&&!await begin(task,allowance))return;
 if(local||help||resume){task.ctrl=new AbortController();active=task;error()}
 if(!help&&!local&&jobs)task.ticket=resume||jobs.create(task);
 task.confirm=()=>{if(active===task)checkpoint()};
 task.noWorker=()=>{
  if(active!==task)return;
  task.ticket=null;checkpoint();
  if(until)error('이 기기에서는 질문만 복구할 수 있어요. 답변이 올 때까지 이 화면을 열어 두세요.');
 };
 $('meaning').open=false;$('hello').hidden=true;draft.value='';log.append(task.bubble);sync();
 interrupted='';checkpoint(!resume);
 const progress=local||help?null:showWait(task);
 if(pcDesk?.enabled||mobileDesk?.enabled)log.parentElement.scrollTop=log.parentElement.scrollHeight;
 else window.scrollTo(0,document.documentElement.scrollHeight);
 try{
  const foreground=()=>r.converse(q,prev,task.ctrl.signal,progress,task);
  const a=help?{help:true}:local?{...local,calls:0}:
   task.ticket?await jobs.run(task,prev,progress,foreground):await foreground();
  if(active!==task)return;
  const first=a.cards?.[0];
  const turn={q,mode:a.talkWork?'C':'B',work:a.talkWork||(first&&a.cards.every(d=>d.work===first.work)?first.work:undefined),...a};
  if(first&&turn.work)turn.refs=a.cards.map(d=>d.whole&&!d.heading?'about':d.noteId).filter(id=>records.get(first.work).notes.some(n=>n.id===id));
  task.wait?.remove();
  let notice='';
  if(thread&&!help&&!turn.safety){
   thread.commit(localInput,fresh);
   notice=thread.notice(q,turn.memory);
  }
  const box=render(turn,notice);
  const row={turn,label:task.bubble.textContent,fresh};
  if(recovery)rows.push(row);
  if(task.hint&&!turn.cards?.length&&!turn.safety&&!turn.talkWork&&turn.intent?.safety==='normal'&&
    ['연결 근거 보류','적합성 확인 보류','맞는 자료 보류','추천 보류'].includes(turn.decision))
   box.querySelector('.response')?.append(hintBox(row.hint=task.hint));
  window.guideWaitState?.('ready');
  if(!help)h=[...prev,turn].slice(-4);
  active=null;
  if(!help&&!turn.safety){
   all=false;

   if(turn.talkWork||first||turn.semantic!==undefined||fresh)select(turn.talkWork||null);
  }
  sync();checkpoint(true);task.release?.();
  const header=document.querySelector('header');
  const inset=getComputedStyle(header).position==='sticky'?header.offsetHeight:0;
  const anchor=task.bubble.offsetHeight<innerHeight*.24?task.bubble:box;
  (pcDesk?.enabled||mobileDesk?.enabled?log.parentElement:window).scrollBy(0,anchor.getBoundingClientRect().top-inset-16);
  if(visiblePanel()&&!mobileDesk?.enabled&&!matchMedia('(pointer:coarse)').matches)draft.focus({preventScroll:true});
 }catch(err){task.release?.();report(task,err)}
}
// A manual change starts a new context window, so removed facts cannot leak back
// through the last four questions. The visible transcript is left intact.
function memoryDialog(){
 const last=rows.slice().reverse().find(r=>!r.turn.help)?.turn,m=last?.memory||{},thread=window.GUIDE_THREAD;
 shelf.replaceChildren(el('p','sub','조건을 지우면 최근 문답도 다음 질문에 쓰지 않아요. 화면의 대화와 보관함 사본은 그대로 남아요.'));
 const editor=el('div','alias-editor'),field=el('input'),label=el('label','','모임 별칭');
 label.htmlFor=field.id='localAlias';
 field.autocomplete='off';field.spellcheck=false;field.maxLength=32;
 field.placeholder='예시 · 푸른 나무';
 field.setAttribute('aria-describedby','aliasHelp');
 const help=el('p','sub','이 화면에서만 기억해요. AI에 보내거나 대화에 저장하지 않아요. 실명과 연락처는 입력하지 마세요.');
 help.id='aliasHelp';
 const apply=button(thread.local()?'별칭 바꾸기':'별칭 등록',()=>{
  if(active)return;
  const name=thread.alias(field.value);
  if(!name){field.setCustomValidity('한글이나 영문을 포함한 별칭을 2~32자로 적어 주세요. 연락처는 빼 주세요.');field.reportValidity();return}
  thread.commit({name});memoryDialog();
  $('localAlias').focus();
 },'link');
 field.oninput=()=>field.setCustomValidity('');
 field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();apply.click()}};
 const controls=el('div','memory-row');
 controls.append(field,apply);editor.append(label,controls,help);shelf.append(editor);
 const entries=[];
 const item=(label,value,remove)=>{
  if(value)entries.push([label+' · '+value,remove]);
 };
 const view=thread.summary(m);
 item('모임 이름 (이 화면에서만)',thread.local(),thread.forgetName);
 item('요일',m.day,()=>delete m.day);
 item('처음 목적',m.purpose,()=>delete m.purpose);
 item('독자',m.reader,()=>delete m.reader);
 item('자료 종류',({book:'책',video:'영상'})[m.medium],()=>delete m.medium);
 item('영상 조건',view.영상조건,()=>delete m.video);
 (m.authors||[]).forEach((a,k)=>item('제외한 저자',view.추천제외저자[k],()=>{m.authors=m.authors.filter(x=>x!==a)}));
 (m.works||[]).forEach(id=>item('제외한 작품',records.get(id)?.name,()=>{m.works=m.works.filter(x=>x!==id)}));
 item('처음과 최근 자료',[...new Set([view.처음자료,...(view.앞서본자료||[])])].filter(Boolean).join(', '),()=>{delete m.first;delete m.recent});
 if(!entries.length)shelf.append(el('p','','기억해 둔 조건이 아직 없어요.'));
 for(const [label,remove] of entries){
  const line=el('div','memory-row'),del=button('지우기',()=>{
   if(active)return;
   remove();
   if(last&&!last.safety){
    last.memory=m;last.contextBreak=true;
    h=[{memory:m,cards:[],calls:0,q:''}];
   }
   window.GUIDE_RERANK?.reset?.();
   checkpoint(true);dialog.close();
  },'link');
  del.setAttribute('aria-label',label+' 지우기');
  line.append(el('p','',label),del);shelf.append(line);
 }
 openDialog('기억한 조건');
}
if($('chatMemory')&&window.GUIDE_THREAD)$('chatMemory').onclick=memoryDialog;
const install=$('guideInstall');
if(install&&!panel&&!matchMedia('(display-mode: standalone)').matches&&!navigator.standalone){
 let prompt;
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e});
 window.addEventListener('appinstalled',()=>{install.hidden=true;prompt=null});
 install.hidden=false;
 install.onclick=async()=>{
  if(prompt){const next=prompt;prompt=null;await next.prompt();return}
  shelf.replaceChildren(
   el('p','guide-install-copy','아이폰이나 아이패드는 Safari에서 공유 버튼을 누르고 ‘홈 화면에 추가’를 선택해 주세요.'),
   el('p','guide-install-copy','안드로이드는 Chrome 메뉴에서 ‘홈 화면에 추가’ 또는 ‘앱 설치’를 선택해 주세요.'),
   el('p','sub','설치 후에는 홈 화면의 자료 길잡이에서 새로 시작해요. 현재 대화가 자동으로 옮겨지지는 않아요. 자료를 검색할 때는 인터넷 연결이 필요해요.')
  );
  openDialog('홈 화면에 추가');
 };
 if(location.hash==='#install')install.click();
}
dialog.addEventListener('close',()=>{if(!dialog.open&&$('localAlias'))shelf.replaceChildren()});
$('clear').onclick=()=>{
 window.GUIDE_THREAD?.clear();
 rows.length=0;interrupted='';forget();
 cancel(false);window.guideWaitState?.('idle');if(dialog.open)dialog.close();h=[];all=false;select(start);
 log.replaceChildren();$('hello').hidden=false;$('info').open=$('meaning').open=false;error();
 mobileDesk?.reset();
 if(mobileDesk?.enabled){draft.value='';sync();draft.blur()}else edit('');
 (pcDesk?.enabled||mobileDesk?.enabled?log.parentElement:window).scrollTo(0,0);
};
$('stop').onclick=()=>cancel();
$('help').onclick=()=>{shelf.replaceChildren(compareTable());openDialog('길잡이 이용 방법')};
$('choose').onclick=()=>focusChat(null);
$('scope').onclick=choose;
$('standards').onclick=standards;
$('shelf').onclick=()=>show(records.get(work));$('close').onclick=()=>dialog.close();
document.addEventListener('pointerdown',e=>{if(!$('meaning').contains(e.target))$('meaning').open=false});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('meaning').open&&!dialog.open){$('meaning').open=false;e.stopImmediatePropagation()}
});
function switchAI(off){
 if(off)cancel();
 try{localStorage.setItem('qp-ai-off',off?'1':'0')}catch{error('AI 사용 설정을 저장할 수 없어요.');return}
 error();$('info').open=false;sync();
}
$('enable').onclick=()=>switchAI(false);$('disable').onclick=()=>switchAI(true);
window.addEventListener('storage',e=>{if(e.key==='qp-ai-off'||e.key===null){if(g.off())cancel();sync()}});
draft.addEventListener('input',()=>{
 if(interrupted){interrupted='';checkpoint()}
 sync();
});
draft.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&e.keyCode!==229&&(!matchMedia('(pointer:coarse)').matches||e.ctrlKey||e.metaKey)){e.preventDefault();if(!active)$('chat').requestSubmit()}});
// 2026-12-23 지훈님 요청(18:42 'BEG를 깔고, KURE를 설치하는 과정 자체를 힘들어하거나, 불편해 하시는 분들이 있을 겁니다') — 뜻으로 찾기는 설치하지 않아도 켜져 있다.
// 2026-12-23 지훈님 요청(19:48 'KURE와 BEG를 굳이 쓰는 메리트가 없어지지 않나요') — 받아서 쓰는 KURE와 BGE의 단추는 감추고, 이미 받아 둔 분에게만 지우는 단추를 보인다. 주소에 ?pc=1을 붙이면 예전 단추가 나온다.
if($('meaning')&&g.engine&&(g.cloud||window.GUIDE_SEMANTIC)){
 const e=g.engine,box=$('meaning'),toggle=$('meaningToggle'),state=$('meaningState'),ours=$('meaningOwn'),light=g.shared();
 function refresh(){
  const pending=e.status==='loading',own=e.status==='ready',on=own||!!g.cloud?.enabled(),kept=['on','partial'].includes(e.preference);
  box.hidden=!!work||g.off()||!on&&!e.supported;box.classList.toggle('on',on&&!pending);box.classList.toggle('loading',pending);
  state.textContent=own?'KURE-v2로 켜짐':pending?'KURE 준비 중 '+e.progress+'%':on?'켜짐':e.status==='fallback'?'준비 실패 · 기본 검색 중':'꺼짐';
  toggle.textContent=light?'KURE 파일 삭제 · 389MB':pending?'준비 중단':own?'KURE 끄기':e.status==='fallback'?'KURE 다시 준비':kept?'KURE 켜기':'KURE 받기';
  toggle.hidden=light&&!kept;
  ours.hidden=light?!kept&&!window.GUIDE_RERANK?.installed?.():!e.supported;
  $('meaningHelp').textContent=light?'예전에 받아 둔 KURE와 BGE는 이제 쓰지 않아요. 삭제하면 저장 공간이 늘어나요.':'PC에서는 모델을 받아 직접 계산할 수도 있어요. KURE-v2(약 389MB)로 찾은 결과는 설치하지 않을 때와 비슷하고, BGE(약 2.29GB)는 찾은 자료의 순서를 한 번 더 다듬어요.';
  if(own)box.open=false;
 }
 window.GUIDE_RERANK?.paint?.();
 toggle.onclick=async()=>{
  if(active)return;
  if(light){await e.remove();refresh();return}
  if(e.status==='ready'||e.status==='loading'){e.disable();box.open=false;return}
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
const pcDesk=panel?window.createGuideDesk?.({$,el,link,button,mark,thumbnail,show,review,choose,log,records}):null;
if(pcDesk)window.pcDesk=pcDesk;
const mobileDesk=panel?window.createMobileDesk?.({$,el,button,mark,show,review,edit,focusChat,log,draft,dialog,records}):null;
if(mobileDesk)window.mobileDesk=mobileDesk;
const allowance=window.createGuideAllowance?.({$,el,button,draft,choose,openDialog,shelf,panel,visiblePanel,
 read:()=>limit(true),off:g.off});
if(panel)window.guideAllowance=allowance;
select(start);sync();restore();
})();
