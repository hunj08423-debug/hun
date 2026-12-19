// 대화와 자료는 따로 스크롤한다. 앱의 독서 메모와 판정표를 그대로 사용한다.
window.createMobileDesk=function(components){
'use strict';
const {$,el,button,mark,show,review,edit,focusChat,log,draft,dialog,records}=components;
const ref=$('reference'),notes=$('readNotes'),verdict=$('readVerdict'),main=log.parentElement;
let enabled=false,work=null,refBook=null,origin=null,firstNote='';
function sizeDock(large){
 ref.classList.toggle('large',large);
 const b=$('enlarge');
 b.setAttribute('aria-expanded',String(large));
 b.title=large?'자료 작게 보기':'자료 크게 보기';
 b.setAttribute('aria-label',b.title);
 b.querySelector('path').setAttribute('d',large?'M4 10h6V4m4 0v6h6M4 14h6v6m4 0v-6h6':'M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6');
}
function close(restore=false){
 ref.hidden=true;sizeDock(false);window.onGuideReference?.(false);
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
 if(ref.hidden)origin=document.activeElement;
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
$('enlarge').onclick=()=>sizeDock(!ref.classList.contains('large'));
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
 sizeDock(false);
 if(innerHeight<320&&innerWidth<640)close();
}
draft.addEventListener('focus',makeRoom);
window.addEventListener('resize',()=>{if(document.activeElement===draft)makeRoom()});
$('chat').addEventListener('submit',()=>{if(!ref.hidden)sizeDock(false)});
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
 else if(refBook){$('discuss').hidden=true;sizeDock(false)}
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
