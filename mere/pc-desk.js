// 대화 내용과 메모는 앱이 렌더링한다. PC에서는 같은 요소의 배치만 바꾼다.
window.createGuideDesk=function(components){
'use strict';
const {$,el,link,button,mark,thumbnail,show,review,log,records}=components;
let enabled=false,work=null;
// 한 질문의 대기 카드가 살아 있는 동안에만 같은 영화를 유지한다.
let films,loadingFilms,waiting,player;
function syncFilm(){
 if(!enabled||!waiting){
  player?.dispose();
  player=null;
  if(!enabled)return;
 }
 if(!loadingFilms){
  loadingFilms=import('./pc-wait.js?v=1').then(async module=>{
   await module.stylesReady;
   films=module.createWaitFilms({el,button});
   syncFilm();
  }).catch(()=>{loadingFilms=null});
 }
 if(films&&!player&&waiting?.isConnected){
  try{player=films.mount(waiting)}catch{/* 그림을 못 그려도 원래 검색 화면은 유지한다. */}
 }
}
function waitFor(box){
 if(waiting===box)return;
 player?.dispose();
 player=null;
 waiting=box;
 if(enabled)syncFilm();
}
const cards=new WeakMap();
const wide=matchMedia('(min-width: 960px)');
const desk=el('aside','desk'), deskPages=el('div','deskPages'),deskTabs=el('nav','deskTabs');
desk.id='readingDesk';desk.hidden=true;desk.setAttribute('aria-label','함께 보는 자료');
deskPages.tabIndex=0;
const paneClose=button('×',()=>{parked=true;layoutDesk();$('shelf').focus({preventScroll:true})},'paneClose');
paneClose.setAttribute('aria-label','자료 패널 접기');paneClose.title='자료 패널 접기';
const paneLabel=el('div','paneLabel','함께 보는 자료');
paneLabel.prepend(mark('bookmark'));paneLabel.append(paneClose);
const profile=el('div','deskProfile');
const notesTab=button('독서 메모',()=>openDesk('notes')),criteriaTab=button('선정 근거',()=>openDesk('criteria'));
deskTabs.setAttribute('aria-label','자료 내용');deskTabs.append(notesTab,criteriaTab);
desk.append(paneLabel,profile,deskTabs,deskPages);
let parked=false,deskWork,deskMode='notes',preferredNotes=[];
const changeBook=button('← 전체 자료로 돌아가기',()=>$('choose').click(),'otherBook');changeBook.hidden=true;
function layoutDesk(){
 if(!enabled)return;
 const on=!!(wide.matches&&work&&!parked);
 desk.hidden=!on;
 document.body.classList.toggle('withDesk',on);
 const b=$('shelf');
 b.lastChild.textContent=wide.matches?(on?'메모로 이동':'자료 펼치기'):'근거 메모';
 if(wide.matches){b.removeAttribute('aria-haspopup');b.setAttribute('aria-controls',desk.id);b.setAttribute('aria-expanded',String(on))}
 else {b.setAttribute('aria-haspopup','dialog');b.removeAttribute('aria-expanded');b.removeAttribute('aria-controls')}
 if(on&&deskWork!==work)openDesk('notes');
}
function openDesk(mode,id){
 const rec=records.get(work);
 if(!enabled||!rec||!wide.matches)return;
 const changed=deskWork!==work||deskMode!==mode;
 parked=false;deskWork=work;deskMode=mode;layoutDesk();
 const memos=mode==='notes';
 notesTab.setAttribute('aria-pressed',String(memos));criteriaTab.setAttribute('aria-pressed',String(!memos));
 if(changed||!deskPages.childElementCount){
  const title=el('div','deskHeading');
  title.append(el('h2','',rec.name),el('p','',[rec.kind,rec.author].filter(Boolean).join(' · ')));
  if(rec.url)title.append(link(rec.kind==='책'?'책 정보':'자료 열기',rec.url));
  const thumb=thumbnail(rec,true);
  if(thumb.dataset.credit){
   const coverLink=link('',rec.reviewURL);
   coverLink.title='책 소개에서 표지 보기';
   coverLink.setAttribute('aria-label',rec.name+' 표지와 책 소개 보기');
   coverLink.style.flex='none';
   coverLink.replaceChildren(thumb);
   const credit=el('p','',thumb.dataset.credit);
   title.append(credit);
   thumb.querySelector('img').addEventListener('error',()=>{
    credit.remove();
    coverLink.replaceWith(thumb);
   },{once:true});
   profile.replaceChildren(coverLink,title);
  }else profile.replaceChildren(thumb,title);
  if(!memos)review(rec,deskPages);
  else{
   show(rec,[],'',deskPages);
   const sections=Array.from(deskPages.querySelectorAll('details.memo'));
   const indexed=new Map();
   rec.notes.forEach((note,i)=>{
    const section=sections[i];if(!section)return;
    section.dataset.note=note.id;indexed.set(note.id,section);
   });
   const picks=preferredNotes.filter(key=>indexed.has(key));
   const list=el('div','memoList'),rest=el('div','memoList');
   for(const key of picks)list.append(indexed.get(key));
   for(const [key,item] of indexed)if(!picks.includes(key))rest.append(item);
   const lead=deskPages.querySelector(':scope>p');
   deskPages.replaceChildren();
   if(picks.length){
    deskPages.append(el('h3','memoHeading','추천한 대목'),list);
    list.firstChild.open=true;
   }else if(lead)deskPages.append(lead);
   if(rest.children.length)deskPages.append(el('h3','memoHeading',picks.length?'다른 메모':'전체 메모'),rest);
  }
  deskPages.scrollTop=0;
 }
 if(id&&memos){
   const target=[...deskPages.querySelectorAll('details.memo')].find(d=>d.dataset.note===id);
   if(target){
    target.open=true;
    deskPages.scrollTop+=target.getBoundingClientRect().top-deskPages.getBoundingClientRect().top-12;
    target.querySelector('summary').focus({preventScroll:true});
   }
 }else if(!desk.contains(document.activeElement)){
   deskPages.focus({preventScroll:true});
 }
}
function transitionLine(before){
 if(!enabled||before===work||$('hello').hidden===false||!log.children.length)return;
 const rec=records.get(work);
 if(log.lastElementChild?.classList.contains('changeLine'))log.lastElementChild.remove();
 const last=rec?.name.trim().slice(-1)||'';
 const next=/[가-힣]/.test(last)?((last.charCodeAt(0)-44032)%28?'을':'를')+' 중심으로':'에 관해';
 const line=el('div','changeLine'),copy=el('span','',rec?'이제부터 『'+rec.name+'』'+next+' 대화해요.':'다시 전체 자료에서 찾아볼게요.');
 copy.prepend(mark(rec?'bookmark':'search'));line.append(copy);log.append(line);
 requestAnimationFrame(()=>{if(log.lastElementChild===line)log.parentElement.scrollTo(0,log.parentElement.scrollHeight)});
}

// 같은 창을 모바일 폭으로 줄일 때 원래 요소와 열린 상세 정보를 그대로 돌려준다.
function arrange(box,on){
 const state=cards.get(box);
 if(!state||!!state.restore===on)return;
 if(!on){
  state.restore();state.restore=null;
  return;
 }
 const original=Array.from(box.children),top=box.querySelector('.cardTop'),go=box.querySelector('.refs>.go');
 const actions=go?.parentNode;
 state.restore=()=>{
   if(go){actions.append(go);go.textContent='이 자료로 대화';go.disabled=false}
   box.replaceChildren(...original);
 };
 if(go)top.append(go);
 const body=el('div','pageList');
 let excerpt;
 for(const item of original){
   if(item===top||item.matches('.caution,.reviewLink'))continue;
   if(!excerpt||item.classList.contains('passageTitle')){
     excerpt=el('section','excerpt');body.append(excerpt);
   }
   excerpt.append(item);
 }
 // 카드마다 대목 수는 다를 수 있다. 제목과 본문 다음에 적용 설명을 놓는다.
 for(const part of body.children){
   const application=part.querySelector(':scope>.application');
   const refs=part.querySelector(':scope>.refs');
   if(application&&refs)refs.before(application);
 }
 top.after(body);
 updateAction(box,state);
}
function updateAction(box,state){
 if(!state)return;
 const go=box.querySelector('.cardTop .go');
 if(!go)return;
 const selected=state.key===work;
 go.textContent=selected?'대화 중':'이 자료로 대화';
 go.disabled=selected;
}
function select(key,history){
 if(key===work)return;
 work=key;
 parked=false;deskWork=undefined;deskPages.replaceChildren();profile.replaceChildren();
 const matches=history.findLast(t=>t.cards?.some(d=>d.work===key))?.cards||[];
 preferredNotes=[...new Set(matches.filter(d=>d.work===key).map(d=>d.noteId))];
 if(!enabled)return;
 changeBook.hidden=!work;
 layoutDesk();
 for(const box of log.querySelectorAll('.collection>.card'))updateAction(box,cards.get(box));
}
function setEnabled(on){
 if(enabled===on)return;
 enabled=on;
 $('pcDeskStyle').media=on?'all':'not all';
 syncFilm();
 changeBook.hidden=!on||!work;
 for(const box of log.querySelectorAll('.collection>.card'))arrange(box,on);
 for(const line of log.querySelectorAll('.changeLine'))line.hidden=!on;
 if(on){
   document.body.append(desk);
   $('shelf').after(changeBook);
   layoutDesk();
 }
 else{
   desk.hidden=true;desk.remove();changeBook.remove();
   document.body.classList.remove('withDesk','welcomeInput','lowWindow','highWindow');
   const b=$('shelf');
   b.lastChild.textContent='근거 메모';
   b.setAttribute('aria-haspopup','dialog');
   b.removeAttribute('aria-controls');b.removeAttribute('aria-expanded');
 }
}
wide.addEventListener('change',layoutDesk);
return {
 get enabled(){return enabled},
 setEnabled,select,transitionLine,
 waitFor,
 waitMessage(message,intent){return player?.message(message,intent)??message},
 setBusy(busy){changeBook.disabled=busy;if(!busy)waitFor(null)},
 register(box,key){cards.set(box,{key});if(enabled)arrange(box,true)},
 openFor(rec,mode,id){
   if(!enabled||!wide.matches||work!==rec.work)return false;
   openDesk(mode,id);return true;
 }
};
};
