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
// PC 도우미에서만 사용한다. 연습은 질문을 보내거나 대화 기록을 만들지 않는다.
function createFirstSteps({$,el,button}){
 const dialog=$('library'),pages=$('pages'),draft=$('draft'),chat=$('chat');
 const icon=(path)=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
 const arrow=icon('M4 12h15m-6-6 6 6-6 6');
 const shield=icon('M12 2Q7 5 3 5v6q0 7 9 11 9-4 9-11V5q-4 0-9-3zM8 12l3 3 5-6');
 const artwork=()=>`<div class="ft-art" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" class="ow-picture" viewBox="0 0 240 164" aria-hidden="true" focusable="false">
 <defs>
  <radialGradient id="ow-halo"><stop stop-color="#ffda79" stop-opacity=".95"/><stop offset="1" stop-color="#ffd886" stop-opacity="0"/></radialGradient>
  <linearGradient id="ow-coat" x2=".3" y2="1"><stop stop-color="#b7773d"/><stop offset="1" stop-color="#854a2b"/></linearGradient>
  <linearGradient id="ow-page" x1="0" y1="1" x2=".3" y2="0"><stop stop-color="#f0d6a4"/><stop offset="1" stop-color="#fff9e7"/></linearGradient>
  <g id="ow-eye">
   <ellipse cy="1" rx="23" ry="22.5" fill="#fffdf1"/>
   <g class="ow-lid">
    <g class="ow-pupil"><ellipse rx="10.6" ry="12.7" fill="#35251f"/><ellipse cy="6" rx="7.3" ry="4.8" fill="#875231"/>
     <circle cx="-3.2" cy="-4.4" r="4" fill="#fff"/><circle cx="4.4" cy="2.6" r="1.9" fill="#fff8d8"/>
    </g>
   </g>
   <circle r="23.5" fill="none" stroke="#1b5048" stroke-width="4.4"/>
   <path d="M-18 -9Q-14 -17 -6 -19" stroke="#b4dac8" stroke-width="2.4" stroke-linecap="round"/>
  </g>
  <path id="ow-spark" d="M0-10Q1-1 7 0Q1 1 0 10Q-1 1-7 0Q-1-1 0-10Z" fill="#e4a12d"/>
 </defs>
 <path d="M29 138A91 91 0 11199 138Z" fill="#fff5dc"/>
 <ellipse cx="121" cy="144" rx="113" ry="6" fill="#e9dcc2"/>
 <path d="M4 143H236" stroke="#b78150" stroke-width="2.4" stroke-linecap="round"/>
 <g stroke-linejoin="round">
  <g stroke="#985635" stroke-width="2">
   <rect x="173" y="127" width="58" height="15" fill="#ba6242" rx="4"/>
   <path d="M182 130H228V139H182Q178 135 182 130" fill="#ffedbc" stroke="none"/>
   <path d="M186 134H226" stroke="#dda875" stroke-width="1.2"/>
   <rect x="177" y="113" width="57" height="13" rx="4" fill="#de9a33"/>
   <path d="M184 114V125M188 114V125M226 114V125" stroke="#ffdb8e"/>
  </g>
  <g transform="rotate(-9 205 105)">
   <rect x="176" y="95" width="51" height="16" fill="#267367" stroke="#174d42" stroke-width="2" rx="4"/>
   <path d="M183 98H225V108H183Q179 103 183 98" fill="#fff4d3"/>
   <path d="M205 101H212V117L208.5 114L205 117" fill="#bd4d36"/>
  </g>
  <g fill="#245f54" transform="translate(30 92)">
   <circle class="ow-light" cx="2" cy="16" r="42" fill="url(#ow-halo)"/>
   <path d="M-8 1V-6A9 9 0 0110-6V1" stroke="#204e44" stroke-width="4" fill="none"/>
   <rect x="-13" y="4" width="28" height="39" rx="5" fill="#fff8c8" stroke="#164d47" stroke-width="4"/>
   <path d="M-17 6L-10-4H12L19 6Z" stroke="#164d47" stroke-width="2"/>
   <rect x="-17" y="40" width="36" height="9" rx="3" stroke="#164d47" stroke-width="2"/>
   <g class="ow-flame"><path d="M1 8C19 29 7 36 1 36S-16 29 1 8" fill="#e58c1b"/><path d="M1 22C9 32 5 35 1 35S-7 32 1 22" fill="#fff3b2"/></g>
  </g>
  <g class="ow-reader">
   <path d="M63 136Q61 69 121 72Q174 71 177 137" fill="url(#ow-coat)" stroke="#693a27" stroke-width="2.5"/>
   <path d="M74 95Q116 119 162 94L170 135H71Z" fill="#33776e"/>
   <g class="ow-head">
    <path d="M64 38Q60 26 62 10Q76 11 87 20Q119 4 150 20Q161 12 177 10Q179 25 174 39C197 81 167 110 119 109C71 110 43 79 64 38Z" fill="url(#ow-coat)" stroke="#683f2b" stroke-width="3"/>
    <path d="M66 17L79 23L69 32ZM172 17L159 23L169 32Z" fill="#e9a269"/>
    <path d="M104 20l6 6 3-8m25 2-5 6-5-8m-12-3 4 6 4-6" stroke="#d79658" stroke-width="2.5"/>
    <path d="M119 46C105 17 64 28 62 61C60 92 99 104 119 105C141 104 179 92 176 61C175 30 134 17 119 46Z" fill="#ffebbd"/>
    <path d="M62 51L71 55M176 51L167 55M113 59Q119 54 125 59" fill="none" stroke="#1b5048" stroke-width="4"/>
    <use href="#ow-eye" x="90" y="60"/><use href="#ow-eye" x="148" y="60"/>
    <path d="M110 76Q119 67 128 76L119 86Z" fill="#f4ad34" stroke="#a96024" stroke-width="1.7"/>
    <path d="M113 76Q119 73 125 76" fill="none" stroke="#ffe093" stroke-width="2.3"/>
    <g fill="#ee9d76"><ellipse cx="81" cy="85" rx="8" ry="3.5"/><ellipse cx="157" cy="85" rx="8" ry="3.5"/></g>
   </g>
   <path d="M117 109Q99 95 101 115Q103 123 118 114Q139 124 138 112Q140 97 120 109Z" fill="#bc6540" stroke="#863c28" stroke-width="2"/>
   <circle cx="119" cy="111" r="5" fill="#eba842"/>
  </g>
  <g>
   <path d="M63 112L118 125L176 112L172 143L123 150Q119 154 115 150L64 143Z" fill="#246f61" stroke="#164f45" stroke-width="2.8"/>
   <path d="M68 110Q98 106 119 123Q139 106 170 110L168 139Q135 138 119 148Q100 138 70 139Z" fill="#efd39c" stroke="#bc8952" stroke-width="2"/>
   <path d="M70 104Q95 102 119 121Q140 101 168 104L166 134Q136 132 119 145Q102 132 72 134Z" fill="url(#ow-page)" stroke="#bb885a" stroke-width="1.9"/>
   <path d="M119 121V145" stroke="#c9975a" stroke-width="1.7"/>
   <path d="M82 114Q95 113 109 122M84 120Q96 121 107 127M130 121Q143 113 157 113M131 127Q144 120 154 120" stroke="#d6b475" stroke-width="2.3" fill="none" stroke-linecap="round"/>
   <path class="ow-leaf" d="M119 121Q140 101 168 104L166 134Q136 132 119 145Z" fill="#fff8d9" stroke="#bb885a" stroke-width="1.8"/>
   <path class="ow-tab" d="M142 119L151 117V154L146 149L142 155Z" fill="#ca5238" stroke="#a94830" stroke-width="1"/>
  </g>
  <g fill="#a76637" stroke="#693c27" stroke-width="2.3">
   <path d="M65 95Q50 108 58 132Q60 139 67 134Q72 138 77 131Q84 136 87 128Q88 115 65 95Z"/>
   <g class="ow-wing"><path d="M171 94Q190 110 179 131Q176 138 171 134Q165 139 161 132Q151 135 152 125Q154 113 171 94Z"/>
    <path d="M162 119l-2 7m9-5-1 6" stroke="#d49459" stroke-width="3" stroke-linecap="round"/></g>
   <path d="M67 119l2 6m5-7 3 6" stroke="#d49459" stroke-width="3" stroke-linecap="round"/>
  </g>
 </g>
 <g class="ow-notes"><circle cx="183" cy="49" r="2.4" fill="#bf854c"/><circle cx="191" cy="44" r="3.2" fill="#bf854c"/>
  <path d="M198 34C181 32 184 11 199 12C204 0 221 3 224 13C241 11 242 34 227 35Z" fill="#fffefa" stroke="#bc874b" stroke-width="2.2"/>
  <g fill="#25695e"><circle cx="201" cy="24" r="2.5"/><circle cx="211" cy="24" r="2.5"/><circle cx="221" cy="24" r="2.5"/></g>
 </g>
 <g class="ow-stars"><use href="#ow-spark" x="34" y="50"/><use href="#ow-spark" transform="translate(48 36) scale(.54)"/><use href="#ow-spark" transform="translate(201 74) scale(.75)"/></g>
</svg></div>`;
 const cases=[
  ['친구','친구가 요즘 많이 속상해해요.','어떻게 위로하면 좋을지 알려 주는 책이 있을까요?'],
  ['손주','초등학생 손주와 함께 보려고 해요.','서로 돕는 이야기를 담은 짧은 영상을 찾아 주세요.'],
  ['우리 모임','우리 모임에서 용서에 대해 이야기하려고 해요.','함께 읽을 책과 이야기 나눌 질문을 추천해 주세요.']
 ];
 const start=button('',()=>openTour(),'ft-start');
 start.setAttribute('aria-haspopup','dialog');
 start.innerHTML=icon('M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 9a3 3 0 1 1 5 2c-1 1-2 1-2 3m0 3h.01')+'사용법 보기';
 const art=el('div');art.innerHTML=artwork();
 const owl=art.firstElementChild;
 const tour=el('section','ft-tour');
 const nav=el('div','ft-nav'),page=el('div','ft-page');
 nav.setAttribute('role','group');nav.setAttribute('aria-label','보고 싶은 설명');
 const steps=['질문 연습','자료 찾기','기억과 저장'];
 let step=0,choice=0;
 const jumps=steps.map((title,i)=>{
   const b=button('',()=>display(i,true));
   b.innerHTML='<span>'+(i+1)+'</span>'+title;
   nav.append(b);return b;
 });
 const bottom=el('div','ft-bottom');
 const prev=button('이전',()=>display(step-1,true),'ft-back');
 const next=button('',()=>step===2?backToDraft():display(step+1,true),'ft-next');
 bottom.append(prev,next);
 tour.append(nav,page,bottom);
 function backToDraft(){
   dialog.close();
   draft.focus();
 }
 function examples(){
   const picker=el('div','ft-picker'),example=el('div','ft-sample');
   picker.setAttribute('role','group');picker.setAttribute('aria-label','예시 고르기');
   example.setAttribute('aria-live','polite');example.setAttribute('aria-atomic','true');
   const options=cases.map(([who],i)=>{
     const b=button(who,()=>{choice=i;paint()});
     picker.append(b);return b;
   });
   function paint(){
     options.forEach((b,i)=>b.setAttribute('aria-pressed',i===choice?'true':'false'));
     const [who,story,ask]=cases[choice];
     const p=el('p');
     const [before,after]=story.split(who);
     p.append(before,el('strong','',who),after,' ',ask);
     example.replaceChildren(p);
   }
   paint();
   const action=button('이 예시를 질문칸에 넣기',()=>{
     if(draft.value||draft.readOnly){backToDraft();return}
     draft.value=cases[choice].slice(1).join(' ');
     draft.dispatchEvent(new Event('input',{bubbles:true}));
     backToDraft();
     draft.setSelectionRange(draft.value.length,draft.value.length);
   },'ft-try');
   const note=el('p','ft-note');
   if(draft.value||draft.readOnly){
     action.textContent=draft.value?'쓰던 질문으로 돌아가기':'대화로 돌아가기';
     action.onclick=backToDraft;
     note.textContent=draft.value?'쓰고 있던 글은 그대로 두었어요.':'검색을 마친 뒤에 예시를 넣을 수 있어요.';
   }else note.textContent='‘보내기’를 누르기 전까지 고칠 수 있어요.';
   page.append(el('p','ft-label','누구와 볼 자료가 필요하세요?'),picker,example,action,note);
 }
 const topics=[
  ['이름 대신 ‘친구’라고 해 보세요','찾고 싶은 책이나 영상을 평소 말하듯 물어보세요.'],
  ['제목이 기억나지 않아도 돼요','먼저 질문칸에 궁금한 일을 적어 보세요.'],
  ['어떤 내용이 남을까요?','여럿이 쓰는 컴퓨터에서는 저장과 복구를 꺼 두세요.']
 ];
 const cards=[
  [],
  [
   ['제목 검색','제목이나 저자로 찾고, 고른 책에 대해 물어보세요.','M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6'],
   ['뜻으로 찾기','켜면 ‘마음이 힘들어요’로 ‘위로’에 관한 책도 찾아요.','M3 11h4l3 8L18 5h3'],
   ['절기 · 상황 · 주제 · 모든 대상','위쪽에서 주제나 함께 볼 사람을 골라도 돼요.','M3 4h18M3 12h18M3 20h18M7 1v6M16 9v6M9 17v6'],
   ['추천을 받으면','AI도 틀릴 수 있어요. 책이나 영상에서 확인해 보세요.','M12 5Q7 2 2 4v15q5-2 10 1 5-3 10-1V4Q17 2 12 5v15']
  ],[
   ['기억한 조건','다음 질문에 쓸 조건을 확인하거나 지울 수 있어요.','M6 3h12v18l-6-4-6 4Z'],
   ['모임 별칭 · 선택','이 화면에서만 쓸 별명이에요. 새로고침하면 사라져요.','M3 12V3h9l10 10-9 9L3 12Zm5-5h.1'],
   ['이 대화 저장 · 대화 보관함','저장한 대화는 이 기기의 같은 브라우저에서 다시 봐요.','M3 3h18v5H3zM5 8v13h14V8m-9 5h4'],
   ['대화 복구 설정','켜면 마지막 문답 후 30분 동안 같은 탭에서 이어 봐요.','M3 12a9 9 0 1 0 3-6L3 9m0-5v5h5m4-2v6l3 2']
  ]
 ];
 function display(i,move){
   step=i;
   jumps.forEach((b,n)=>b.setAttribute('aria-pressed',n===i?'true':'false'));
   const lead=el('div','ft-lead'),title=el('h3','',topics[i][0]);
   title.tabIndex=-1;
   const copy=el('div');copy.append(title,el('p','',topics[i][1]));
   lead.append(owl,copy);
   page.replaceChildren(lead);
   if(i===0){
     const caution=el('p','ft-safe');
     caution.innerHTML=shield+'<span>질문과 최근 대화, 기억한 조건을 AI에 보내요. <b>실명, 전화번호, 주소, 학교나 교회 이름</b>은 쓰지 마세요.</span>';
     page.append(caution);examples();
   }else{
     for(const [name,text,path] of cards[i]){
       const row=el('div','ft-row'),h=el('h4','',name);
       h.insertAdjacentHTML('afterbegin',icon(path));
       row.append(h,el('p','',text));page.append(row);
     }
   }
   prev.hidden=i===0;
   next.innerHTML=(i===2?'질문하러 가기':'다음 · '+steps[i+1])+arrow;
   dialog.scrollTop=0;
   if(move)title.focus({preventScroll:true});
 }
 function openTour(){
   if(dialog.open)return;
   dialog.classList.remove('searching');
   $('libraryTitle').textContent='자료 길잡이 사용법';
   pages.replaceChildren(tour);
   display(0,false);
   dialog.showModal();
   dialog.scrollTop=0;
 }
 // 가림 규칙을 다시 만들지 않고, 기존 규칙을 적용한 앞뒤 문장(최대 420자)을 비교한다.
 // 가림 표시는 한 단위로 취급한다. 직함 앞에서 빠진 한글이나 [이름]만 되살릴 수 있다.
 function compareQuestion(source,masked){
   const before=source.normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2060\ufeff\s]+/g,' ').trim();
   if(before===masked)return [];
   const tokens=s=>s.match(/\[(?:이름|전화번호|이메일|학교|반|주소|교회|모임명|번호|링크)\]|./gu)||[];
   const a=tokens(before),b=tokens(masked);
   const length=Array.from({length:a.length+1},()=>new Uint16Array(b.length+1));
   for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--){
     length[i][j]=a[i]===b[j]?1+length[i+1][j+1]:Math.max(length[i+1][j],length[i][j+1]);
   }
   const parts=[];
   let i=0,j=0;
   while(i<a.length||j<b.length){
     const x=i,y=j;
     if(a[i]===b[j]){
       while(i<a.length&&a[i]===b[j]){i++;j++}
       parts.push({text:b.slice(y,j).join('')});continue;
     }
     while((i<a.length||j<b.length)&&a[i]!==b[j]){
       if(j===b.length||i<a.length&&length[i+1][j]>length[i][j+1])i++;
       else j++;
     }
     const old=a.slice(x,i).join(''),text=b.slice(y,j).join('');
     const declared=/(?:제|내|본인|아이|학생|친구)(?:의)?\s*이름[은이]\s*$/.test(a.slice(Math.max(0,x-12),x).join(''));
     const name=!declared&&/^[가-힣]{1,3} ?$/.test(old)&&(/^\s?\[이름\]$/.test(text)||!text);
     parts.push({text,name,display:name?old:text,changed:true,contact:/\[(전화번호|이메일)\]/.test(text)});
   }
   return parts;
 }
 const seenKey='guide-pc-privacy-intro-v1';
 let introduced=false,approval=null;
 function checkPrivacy(localInput,masked){
   if(!localInput)return masked;
   const source=localInput.q;
   if(approval&&approval.source===source&&approval.masked===masked)return approval.value;
   const parts=compareQuestion(source,masked);
   const contact=parts.some(p=>p.contact);
   const names=parts.some(p=>p.name);
   const group=!!localInput.name||localInput.uncertain;
   if(!group&&!parts.length)return masked;
   try{if(localStorage.getItem(seenKey)==='1')introduced=true}catch{}
   const first=!introduced;
   if(!names&&!contact&&(!first||!group&&!parts.some(p=>/\[(?:학교|반|주소|교회|이름)\]/.test(p.text))))return masked;
   if(dialog.open)return null;
   const card=el('section','ft-review'),lead=el('div','ft-lead'),copy=el('div');
   const unsure=localInput.uncertain;
   const question=unsure?'모임 이름을 적으셨나요?':names?'표시한 말이 사람 이름인가요?':contact?'연락처를 적으셨나요?':'개인 정보를 적으셨나요?';
   const title=el('h3','',question);
   title.tabIndex=-1;
   const hint=unsure?'모임 이름을 지우고 다시 적어 주세요.':contact?'전화번호와 이메일은 가려서 보내요.':names?'이름이 아닌 말은 그대로 보낼 수 있어요.':'이름 대신 ‘친구’나 ‘우리 모임’이라고 써도 돼요.';
   copy.append(title,el('p','','아직 보내지 않았어요. '+hint));
   lead.append(owl,copy);card.append(lead);
   if(!unsure){
     const sample=el('p'),preview=el('div','ft-preview');
     if(!parts.length)sample.append(masked);
     for(const p of parts){
       if(p.changed&&p.display)sample.append(el('mark','',p.display));
       else sample.append(p.text);
     }
     preview.append(el('strong','',names?'이 부분을 확인해 주세요':'이렇게 가려요'),sample);card.append(preview);
   }
   if(first){
     const note=el('div','ft-memory'),label=el('strong','','이름 대신 ‘친구’라고 해도 돼요');
     note.append(label,el('p','','‘중학생과 볼 영상’ 같은 조건은 다음 질문에도 이어져요. ‘기억한 조건’에서 지우거나 모임에 별명을 붙일 수 있어요.'));
     const open=button('기억한 조건 보기',()=>{
       $('chatMemory').click();
       $('close').focus({preventScroll:true});
     },'ft-link');
     open.insertAdjacentHTML('beforeend',arrow);note.append(open);card.append(note);
   }
   // 확인한 질문의 동기식 재제출에만 유효하다. 작성 중이던 글, 예외 단어, 선택은 저장하지 않는다.
   function submit(value){
     if(!dialog.open||!card.isConnected||draft.readOnly)return;
     dialog.close();
     approval={source,masked,value};
     try{chat.requestSubmit()}finally{approval=null}
   }
   const actions=el('div','ft-bottom');
   actions.append(button('직접 고치기',backToDraft,'ft-back'));
   if(!unsure&&!localInput.registerOnly){
     actions.append(button('가리고 보내기',()=>submit(masked),'ft-next'));
     if(names){
       const kept=parts.map(p=>p.name?p.display:p.text).join('');
       const label=contact?'이름이 아니에요 · 연락처는 가리고 보내기':'이름이 아니에요 · 그대로 보내기';
       card.append(button(label,()=>submit(kept),'ft-keep'));
     }
   }
   card.append(actions);
   dialog.classList.remove('searching');
   $('libraryTitle').textContent='잠시만요';
   pages.replaceChildren(card);
   dialog.showModal();
   dialog.scrollTop=0;
   title.focus({preventScroll:true});
   if(first){
     introduced=true;
     try{localStorage.setItem(seenKey,'1')}catch{}
   }
   return null;
 }
 function onClose(){
   if(dialog.open)return;
   tour.remove();
   pages.querySelector('.ft-review')?.remove();
 }
 // 모임 별칭을 입력하기 전, 입력란의 뜻과 안전한 예를 먼저 읽을 수 있게 한다.
 let restoreMemory;
 function explainMemory(){
   const editor=pages.querySelector('.alias-editor'),field=$('localAlias');
   if(!editor||!field){restoreMemory=null;return}
   if(editor.querySelector('.ft-alias'))return;
   const oldNote=pages.firstElementChild;
   const intro=el('div','ft-memory');
   intro.innerHTML='<strong>다음 질문에도 이어서 써요</strong><p>“중학생이 볼 영상을 찾아 주세요”라고 했다면, 다음엔 “더 짧은 것도 있나요?”라고만 물어봐도 돼요.</p>';
   editor.before(intro);
   const label=editor.querySelector('label');
   const optional=el('span','ft-optional','선택');
   label.append(optional);
   const tip=el('p','ft-alias','이 화면에서만 쓸 별명이에요. 아래에서 하나 고르거나 비워 두세요.');
   tip.append(el('strong','','사람 이름, 실제 모임 이름, 연락처는 쓰지 마세요.'));
   tip.id='ftAliasTip';
   const list=el('div','ft-picker');list.setAttribute('role','group');list.setAttribute('aria-label','별칭 예시');
   for(const alias of ['푸른 나무','작은 별','들꽃']){
     const pick=button(alias,()=>{
       field.value=alias;field.dispatchEvent(new Event('input',{bubbles:true}));field.focus();
     });
     list.append(pick);
   }
   label.after(tip,list);
   field.setAttribute('aria-describedby','ftAliasTip aliasHelp');
   const help=$('aliasHelp'),originalHelp=help.textContent;
   help.textContent='등록한 별칭은 AI에 보내거나 대화에 저장하지 않아요. 새로고침하면 사라져요.';
   if(oldNote?.matches('p.sub')){
     oldNote.classList.add('ft-delete-note');
     oldNote.hidden=!pages.querySelector(':scope > .memory-row');
     pages.append(oldNote);
   }
   restoreMemory=()=>{
     intro.remove();optional.remove();tip.remove();list.remove();
     field.setAttribute('aria-describedby','aliasHelp');
     help.textContent=originalHelp;
     if(oldNote?.classList.contains('ft-delete-note')){
       oldNote.classList.remove('ft-delete-note');oldNote.hidden=false;
       editor.before(oldNote);
     }
   };
 }
 const watch=new MutationObserver(explainMemory);
 function setActive(on){
   if(on){
     $('chatSaves').prepend(start);
     dialog.addEventListener('close',onClose);
     watch.observe(pages,{childList:true});
     explainMemory();
   }else{
     watch.disconnect();
     restoreMemory?.();restoreMemory=null;
     if(dialog.open&&(tour.isConnected||pages.querySelector('.ft-review')))dialog.close();
     dialog.removeEventListener('close',onClose);
     onClose();start.remove();
   }
 }
 return {setActive,checkPrivacy};
}
let firstSteps;
function setEnabled(on){
 if(enabled===on)return;
 enabled=on;
 $('pcDeskStyle').media=on?'all':'not all';
 if(on&&!firstSteps)firstSteps=createFirstSteps(components);
 firstSteps?.setActive(on);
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
 reviewQuestion(localInput,masked){return enabled?firstSteps.checkPrivacy(localInput,masked):masked},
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
