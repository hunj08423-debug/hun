// 대화와 자료는 따로 스크롤한다. 앱의 독서 메모와 판정표를 그대로 사용한다.
window.createMobileDesk=function(components){
'use strict';
const {$,el,button,mark,show,review,edit,focusChat,log,draft,dialog,records}=components;
const ref=$('reference'),notes=$('readNotes'),verdict=$('readVerdict'),main=log.parentElement;
let enabled=false,work=null,refBook=null,origin=null,firstNote='';
// 가로에서는 기존 좌우 배치를 쓴다. 세로에서만 제목을 잡고 세 단계로 옮긴다.
const stacked=matchMedia('(max-width:639.98px)'),footer=draft.closest('footer');
const head=ref.querySelector('.referenceTop'),grip=el('button','referenceGrip');
grip.type='button';
grip.setAttribute('aria-controls','refOptions readNotes readVerdict');
head.prepend(grip);
const options=$('refOptions'),enlarge=$('enlarge');
let step=1,drag=null,skipClick=false;
function sizes(){
 const bar=head.offsetHeight,space=Math.max(bar+2,innerHeight-footer.offsetHeight);
 const split=Math.max(bar+1,Math.min(space-1,Math.max(Math.min(255,space*.83),space*.70)));
 return {stops:[bar,split,space],extra:innerHeight-space};
}
// 질문과 안내는 함께 보기에서 그대로 둔다. 끝까지 올릴 때만 메모가 그 위를 덮는다.
function position(h,{stops,extra}){
 // 손잡이 위치는 입력창 위의 남은 높이로 정한다. 맨 위에 가까워지며 아래쪽도 함께 늘린다.
 const over=Math.max(0,extra*(h-stops[1])/(stops[2]-stops[1]));
 ref.style.setProperty('--reference-h',(h+over)+'px');
 ref.style.setProperty('--over-input',over+'px');
}
function sizeDock(next,animate=false){
 step=next;
 const large=step===2,vertical=stacked.matches&&!ref.hidden,small=vertical&&step===0;
 ref.classList.toggle('snapping',animate&&vertical);
 ref.classList.remove('moving');
 if(vertical){
  const geometry=sizes();
  position(geometry.stops[step],geometry);
 }
 ref.classList.toggle('peek',small);
 ref.classList.toggle('large',large);
 const cover=vertical&&large;
 if(cover&&!ref.contains(document.activeElement))grip.focus({preventScroll:true});
 main.inert=footer.inert=cover;
 options.inert=notes.inert=verdict.inert=small;
 const b=enlarge;
 b.setAttribute('aria-expanded',String(large));
 b.title=large?(vertical?'대화와 함께 보기':'자료 작게 보기'):'자료 크게 보기';
 b.setAttribute('aria-label',b.title);
 b.querySelector('path').setAttribute('d',vertical?(large?'m6 9 6 6 6-6':'m6 15 6-6 6 6'):
  large?'M4 10h6V4m4 0v6h6M4 14h6v6m4 0v-6h6':'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6');
 grip.title=(step===1?'제목만 남기기':'대화와 함께 보기')+' · 위아래로 끌어 크기 조절';
 grip.setAttribute('aria-label',$('referenceTitle').textContent+' · '+grip.title);
 grip.setAttribute('aria-expanded',String(!small));
}
function stopDrag(){
 const id=drag?.id;drag=null;
 if(id!=null&&grip.hasPointerCapture(id))grip.releasePointerCapture(id);
}
grip.onpointerdown=e=>{
 if(!stacked.matches||!e.isPrimary||e.button!==0||drag)return;
 skipClick=false;
 const geometry=sizes(),h=geometry.stops[2]-ref.getBoundingClientRect().top;
 drag={id:e.pointerId,start:e.clientY,h,time:e.timeStamp,...geometry};
 grip.setPointerCapture(e.pointerId);
};
grip.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.id)return;
 const dy=drag.start-e.clientY;
 if(!skipClick&&Math.abs(dy)<5)return;
 skipClick=true;
 ref.classList.remove('snapping');
 ref.classList.add('moving');
 position(Math.max(drag.stops[0],Math.min(drag.stops[2],drag.h+dy)),drag);
};
function release(e){
 if(!drag||e.pointerId!==drag.id)return;
 const {start,h,time,stops}=drag;stopDrag();
 if(!skipClick)return;
 let next=step;
 if(e.type==='pointerup'){
  const dy=start-e.clientY,d=Math.abs(dy);
  next=stops.reduce((i,v,j)=>Math.abs(v-h-dy)<Math.abs(stops[i]-h-dy)?j:i,step);
  // 짧게 쓸어도 이웃 단계로 옮기고, 단순한 탭이나 떨림은 무시한다.
  if(next===step&&d>26&&(d>66||d/Math.max(1,e.timeStamp-time)>.32))
   next=Math.max(0,Math.min(2,step+Math.sign(dy)));
 }
 sizeDock(next,true);
}
for(const key of ['pointerup','pointercancel','lostpointercapture'])grip.addEventListener(key,release);
grip.onclick=e=>{
 if(!skipClick||!e.detail)sizeDock(step===1?0:1,true);
 skipClick=false;
};
grip.onkeydown=e=>{
 const keys={ArrowUp:Math.min(2,step+1),ArrowDown:Math.max(0,step-1),Home:0,End:2};
 if(Object.hasOwn(keys,e.key)){e.preventDefault();sizeDock(keys[e.key],true)}
};
function refit(){
 if(ref.hidden)return;
 stopDrag();
 sizeDock(stacked.matches?step:Math.max(1,step));
}
new ResizeObserver(refit).observe(footer);
window.addEventListener('resize',refit);
function close(restore=false){
 stopDrag();ref.hidden=true;sizeDock(1);window.onGuideReference?.(false);
 if(restore&&origin?.isConnected)origin.focus({preventScroll:true});
}
function reset(){
 close();refBook=null;notes.replaceChildren();verdict.replaceChildren();origin=null;
}
function refPage(criteria){
 notes.hidden=criteria;verdict.hidden=!criteria;
 $('showNotes').setAttribute('aria-pressed',String(!criteria));
 $('showVerdict').setAttribute('aria-pressed',String(criteria));
}
function open(rec,id='',criteria=false){
 if(!enabled||!rec)return;
 const changed=refBook!==rec;
 const opening=ref.hidden;
 if(opening)origin=document.activeElement;
 if(document.activeElement===draft)draft.blur();
 if(dialog.open)dialog.close();
 ref.hidden=false;
 $('compactTools').setAttribute('aria-expanded','false');
 $('meaning').open=false;
 if(changed){
  refBook=rec;
  $('referenceTitle').textContent=rec.name;
  show(rec,[],'',notes);review(rec,verdict);
  notes.scrollTop=verdict.scrollTop=0;
 }
 $('discuss').hidden=rec.work===work;
 refPage(criteria);
 sizeDock(opening||step===0?1:step);
 const first=id||(changed&&work===rec.work&&firstNote);
 const target=Array.from(notes.querySelectorAll('details.memo')).find(x=>x.dataset.note===first);
 if(!criteria&&target){
   target.open=true;
   notes.scrollTop+=target.getBoundingClientRect().top-notes.getBoundingClientRect().top-4;
 }else if(changed&&!criteria)notes.querySelector('.memo')?.setAttribute('open','');
 window.onGuideReference?.(true);
}
function toggle(){
 if(!ref.hidden)return close();
 const rec=records.get(work)||refBook;
 open(rec,'',rec===refBook&&notes.hidden);
}
enlarge.onclick=()=>sizeDock(step===2?1:2,true);
$('hideSource').onclick=()=>close(true);
$('showNotes').onclick=()=>refPage(false);
$('showVerdict').onclick=()=>refPage(true);
$('discuss').onclick=()=>focusChat(refBook.work);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!dialog.open&&!ref.hidden&&!e.isComposing&&!$('meaning').open&&!$('info').open){
   e.stopImmediatePropagation();close(true);
 }
},true);
function makeRoom(){
 if(ref.hidden)return;
 if(stacked.matches)sizeDock(0);
 else sizeDock(1);
}
draft.addEventListener('focus',makeRoom);
window.addEventListener('resize',()=>{if(document.activeElement===draft)makeRoom()});
$('chat').addEventListener('submit',makeRoom);
function addLink(meta,rec,group){
 const id=group.find(item=>item.noteId)?.noteId;
 const quick=button('자료 보기',()=>open(rec,id),'quickRef');
 quick.setAttribute('aria-label',rec.name+' 자료 보기');
 meta.querySelector('h3').after(quick);
}
function select(key,history){
 if(work===key)return;
 work=key;
 const last=history.findLast(t=>t.cards?.some(d=>d.work===key));
 firstNote=last?.cards.find(d=>d.work===key&&d.noteId)?.noteId;
 if(refBook&&refBook.work!==work)reset();
 else if(refBook){$('discuss').hidden=true;sizeDock(stacked.matches?0:1)}
}
function addNotice(){
 const rec=records.get(work);
 const section=el('section','scopeNotice');
 section.setAttribute('role','status');
 const last=rec?.name.trim().slice(-1)||'';
 const next=/[가-힣]/.test(last)?((last.charCodeAt(0)-44032)%28?'을':'를')+' 중심으로':'에 관해';
 const p=el('p','',rec?'이제부터 『'+rec.name+'』'+next+' 대화해요.':'이제 전체 자료에서 찾아요.');
 p.prepend(mark(rec?'bookmark':'search'));section.append(p);
 if(rec){
  const bar=el('div','nextChoices');
  bar.append(button('자료 보기',()=>open(rec)),button('이 자료의 핵심은 뭔가요?',()=>edit('이 자료의 핵심을 쉽게 설명해 주세요.')));
  section.append(bar);
 }
 log.append(section);
}
function startSelection(){
 if(log.querySelector('.question,.turn'))return false;
 log.replaceChildren();
 $('hello').hidden=enabled&&!!work;
 if(enabled&&work)addNotice();
 return true;
}
function transitionLine(previous){
 if(!enabled||previous===work)return;
 if(!startSelection())addNotice();
 draft.blur();
 requestAnimationFrame(()=>{if(enabled)main.scrollTop=main.scrollHeight});
}
function setEnabled(on){
 if(on===enabled)return;
 enabled=on;
 if(!enabled)close();
 document.documentElement.classList.toggle('mobile-guide',on);
 startSelection();
}
return {get enabled(){return enabled},setEnabled,addLink,open,select,toggle,transitionLine,reset,
 setBusy(busy){$('discuss').disabled=busy}};
};
