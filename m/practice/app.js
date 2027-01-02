'use strict';
const byPath=()=>/\/feel(?:\.html)?\/?$/.test(location.pathname)?'seasons':'today';
function route(){return (location.hash.slice(1)||byPath()).split('/')}
const sheet=$('#sheet'),viewer=$('#viewer');
let msgTimer, lastTab='';
// Keep media playback and focus changes synchronous. Only the four dock tabs
// use a browser snapshot. The mobile page still works without motion support.
const NoteMotion=(()=>{
 const enabled=matchMedia('(max-width: 839px) and (prefers-reduced-motion: no-preference)');
 const html=document.documentElement;
 let transition,observer;
 const seenImages=new Set();
 function stop(){
   transition?.skipTransition();
   transition=null;
   delete html.dataset.dockMove;
 }
 function tab(hash,reset){
   const from=tabs.findIndex(([id])=>id===lastTab);
   const to=tabs.findIndex(([id])=>hash==='#'+id);
   if(!enabled.matches||!document.startViewTransition||from<0||to<0||from===to)return go(hash,reset);
   stop();
   html.dataset.dockMove=to>from?'next':'previous';
   const tx=transition=document.startViewTransition(()=>{
     if(transition===tx)go(hash,reset);
   });
   // Skipping on the next tap rejects ready even when the navigation succeeded.
   tx.ready.catch(()=>{});
   const finish=()=>{
     if(transition===tx){transition=null;delete html.dataset.dockMove}
   };
   tx.finished.then(finish,finish);
 }
 function enter(page,back=false){
   observer?.disconnect();
   if(!enabled.matches||!Element.prototype.animate)return;
   const main=$('#main');
   const appear=(el,y,duration,opacity)=>el?.animate([
     {opacity,translate:'0 '+y+'px'},{opacity:1,translate:'0 0'}
   ],{duration,easing:'cubic-bezier(.2,.72,.25,1)'});
   if(!transition&&page!=='first-word'){
     // Animate the actual panel, never an ancestor of fixed video controls.
     for(const el of main.children)appear(el,back?-6:9,back?185:235,.55);
   }
   if(page!=='today'||!('IntersectionObserver' in window))return;
   // Start just outside the screen. Nothing is hidden while waiting for scroll.
   observer=new IntersectionObserver((entries,io)=>{
     for(const entry of entries){
       if(!entry.isIntersecting)continue;
       io.unobserve(entry.target);
       if(enabled.matches&&entry.target.isConnected&&entry.boundingClientRect.top>innerHeight*.86)
         appear(entry.target,10,300,.62);
     }
   },{rootMargin:'0px 0px 36px'});
   main.querySelectorAll('.container > section').forEach(el=>observer.observe(el));
 }
 // Large, uncached illustrations used to appear abruptly after the text.
 document.addEventListener('load',({target:img})=>{
   if(!enabled.matches||!(img instanceof HTMLImageElement)||!img.animate||
      !img.matches('.home .mural,.sv-picture img,.jr-hero img,.pr-photo img,.fl-art img,.fl-photo'))return;
   if(seenImages.has(img.currentSrc)||!img.isConnected)return;
   seenImages.add(img.currentSrc);
   img.animate([{opacity:.35},{opacity:1}],{duration:285,easing:'ease-out'});
 },true);
 enabled.addEventListener?.('change',()=>{if(!enabled.matches){stop();observer?.disconnect()}});
 window.addEventListener('pagehide',stop);
 return {tab,enter,stop};
})();
function toast(s){
 let m=$('#message'); m.textContent=s;m.classList.add('on');clearTimeout(msgTimer);msgTimer=setTimeout(()=>m.classList.remove('on'),2000)
}
function render(back=false){
 Film.unmount();
 Mentor.unmount();Steps.unmount();Journey.unmount();
 Talk.unmount();
 const [t,id]=route();
 const moved=$('#main').dataset.screen!==t;
 $('#main').dataset.screen=t;
 const tab=({seasons:'seasons',notes:'notes',browse:'browse',art:'browse',place:'browse',walk:'browse',event:'browse',stamps:'notes',course:'seasons'})[t]||'today';
 const prior=history.state?.source;
 const active=['art','event','place'].includes(t)&&prior?prior:tab;
 topbar(active);lastTab=active;
 document.body.classList.toggle('comparing',t==='compare'&&!!scene(id));
 document.body.classList.toggle('listening-mode',t==='talk'&&!!scene(id));
 document.body.classList.toggle('pairing',t==='pair'&&(!!scene(id)||id==='course'));
 document.body.classList.toggle('film-mode',t==='film'&&Film.has(id));
 document.body.classList.toggle('mentor-open',t==='training'||(t==='mentor'&&Mentor.has(id))||(t==='steps'&&!!Steps.find(id)));
 document.body.classList.toggle('first-word-mode',t==='first-word');
 if(t==='first-word'){
   NoteMotion.enter(t);
   document.title='나의 첫마디 · 그림과 질문 노트';
   FirstWord.mount($('#main'));
   return;
 }
 if(t!=='film'||id!=='pet'||!history.state?.fromFirstWord)FirstWord.clear();
 const content=t==='guide'?MobileGuide.view(id):t==='training'?Journey.view():t==='steps'?Steps.view(id):t==='mentor'?Mentor.view(id):t==='films'?Film.library(id):t==='film'?Film.view(id):t==='talk'?Talk.view(id):t==='pair'?Pair.view(id):t==='compare'?Reactions.explore(id):t==='seasons'?seasonal(id):t==='browse'?browse(id):t==='walk'?Walks.view(id):t==='notes'?notes(id):t==='art'?artwork(id):t==='place'||t==='event'?visitDetail(t,id):t==='stamps'?stamps():t==='course'?coursePage(id):t==='today'?home():'';
 $('#main').innerHTML=content||`<div class="container">${empty('compass','이 항목을 찾을 수 없어요.','목록에서 다시 골라 보세요.','둘러보기','#browse')}</div>`;
 if(t==='stamps')Pilgrim.mount();
 if(t==='guide')MobileGuide.mount(id);
 if(t==='today')Film.bindShelf();
 if(t==='training')Journey.mount();
 if(t==='mentor')Mentor.mount(id);
 if(t==='steps'){
   Steps.mount(id,route()[2]);
   const more=document.querySelector('[data-show-stories]');
   if(more)more.addEventListener('click',()=>{
     const expanded=more.getAttribute('aria-expanded')!=='true';
     document.getElementById('st-kids').classList.toggle('st-expanded',expanded);
     more.setAttribute('aria-expanded',String(expanded));
     more.textContent=expanded?'접기':'모두 보기';
   });
 }
 if(t==='films')Film.bindLibrary();
 if(t==='film'&&Film.has(id))Film.mount(id);
 if(t==='talk'&&scene(id))Talk.mount(id);
 guideArt();
 if(moved)NoteMotion.enter(t,back);
 const title=t==='talk'&&scene(id)?scene(id).name+'의 질문':$('#main h1')?.innerText||'';
 document.title=(t==='today'?'질문과 대화':t==='seasons'?'절기와 그림':title)+' · 그림과 질문 노트';
 const chosen=$('.filters [aria-pressed=true]');if(chosen)chosen.parentElement.scrollLeft=chosen.offsetLeft-chosen.parentElement.offsetLeft-12;
}
// Refresh only the recommendation so a practice in progress stays intact.
document.addEventListener('visibilitychange',()=>{if(!document.hidden)Mentor.refresh()});
window.addEventListener('pageshow',()=>Mentor.refresh());
(function schedulePick(){
 const delay=86400000-((Date.now()+32400000)%86400000);
 setTimeout(()=>{Mentor.refresh();Journey.refresh();schedulePick()},delay+100);
})();
function stateNow(){return {...history.state, y:scrollY,strip:$('.strip')?.scrollLeft||0,search:JSON.parse(JSON.stringify(searchState))}}
function go(hash,reset=false){
 const before=stateNow();if(reset){searchState.text='';searchState.filters={}}
 if(hash===location.hash){render();scrollTo(0,0);return}
 try{
  history.replaceState(before,'');
  history.pushState({inner:true,source:lastTab,inLibrary:route()[0]==='films',
    fromFirstWord:route()[0]==='first-word'&&hash==='#film/pet/read'},'',hash);
  render();scrollTo(0,0);$('#main').focus({preventScroll:true})
 }catch(e){location.hash=hash}
}
if('scrollRestoration'in history)history.scrollRestoration='manual';
window.addEventListener('popstate',e=>{
 NoteMotion.stop();
 if(viewer.open)viewer.close();if(sheet.open)sheet.close();
 if(openSceneLink())return
 if(e.state?.practiceId){practice(e.state.practiceId,e.state.firstMode==='day',e.state.firstMode,e.state.initialMind);return}
 if(e.state?.search)Object.assign(searchState,e.state.search);
 render(true);if($('.strip'))$('.strip').scrollLeft=e.state?.strip||0;
 scrollTo(0,e.state?.y||0);
})
const menuItems={
 menu:[
  ['book','오늘의 질문','questions'],
  ['play','영상으로 대화 연습','#films'],
  ['chat','다른 대화 연습','training'],
  ['art','그림과 활동 자료','resources']
 ],
 questions:[
  ['sun','오늘의 질문 시작','todayStart'],
  ['refresh','서아의 첫 질문 다시 보기','first'],
  ['book','다른 질문 고르기','stories']
 ],
 training:[
  ['heart','하루 한 편, 실전 대화','#mentor'],
  ['leaf','2주 연습과 다음 이야기','#training'],
  ['leaf','단계별 연습','#steps'],
  ['pen','내 말로 대화하기','#talk/pet'],
  ['chat','둘이 연습하기','#pair/pet'],
  ['leaf','처음 듣는 질문으로 점검하기','#pair/pet/fresh'],
  ['compare','같은 질문, 다른 마음','#compare/pet'],
  ['book','상황별 대화 연습','#browse/q']
 ],
 resources:[
  ['art','절기별 그림 감상','#browse/art'],
  ['calendar','한 해 행사 계획표','#notes/plan'],
  ['stamp','우리 반 순례 수첩','#stamps'],
  ['pin','함께 가 볼 곳','#browse/place'],
  ['book','자료 길잡이',orig+'library.html#all']
 ]
};
const menuTitles={menu:'메뉴',questions:'오늘의 질문',training:'다른 대화 연습',resources:'그림과 활동 자료'};
function sheetRows(kind){
 return `<nav class="simple-menu" aria-label="${menuTitles[kind]}">${menuItems[kind].map(([ic,label,to])=>{
   const link=to.startsWith('#')||to.startsWith('https://'),tag=link?'a':'button';
   const attr=link?`href="${esc(to)}"${to.startsWith('https://')?' target="_blank" rel="noopener noreferrer"':''}`:to==='todayStart'?`data-day-open="${todayQ()}"`:to==='first'?'data-first':`data-sheet="${to}"`;
   return `<${tag} ${attr}><span class="menu-art">${icon(ic,22)}</span><b>${label}</b>${icon('down',20)}</${tag}>`
 }).join('')}</nav>`
}
function bindStoryPages(){
 const all=[...sheet.querySelectorAll('.story-index button')];
 const compact=innerHeight<620||(local.size===2&&(innerWidth<=360||innerHeight<740));
 const size=compact?2:3,total=Math.ceil(all.length/size);
 const [prev,next]=sheet.querySelectorAll('[data-turn]'),out=sheet.querySelector('output');
 let page=0;
 function show(n){
   page=Math.min(total-1,Math.max(0,n));
   all.forEach((b,i)=>b.hidden=Math.floor(i/size)!==page);
   prev.setAttribute('aria-disabled',String(!page));next.setAttribute('aria-disabled',String(page===total-1));
   out.textContent=(page+1)+' / '+total;
   sheet.querySelector('.story-index').scrollTop=0;
   sheet.scrollTop=0
 }
 prev.onclick=()=>show(page-1);next.onclick=()=>show(page+1);show(0)
}
let sheetTrail=[];
function openSheet(kind,back=false){
 const active=route()[1]||seasonNow().key;
 const wasOpen=sheet.open;
 if(!wasOpen||kind==='menu')sheetTrail=[];
 else if(!back)sheetTrail.push(sheet.dataset.view);
 sheet.dataset.view=kind;
 const head=label=>`<header>${sheetTrail.length?`<button class="icon-btn" data-sheet-back aria-label="이전 메뉴">${icon('down',23)}</button>`:''}<b tabindex="-1">${label}</b><button class="icon-btn" data-dismiss aria-label="닫기">${icon('close')}</button></header>`;
 let html='';
 if(Object.hasOwn(menuItems,kind)){
   html=head(menuTitles[kind])+sheetRows(kind);
   if(kind==='menu'){
    html+=`<div class="size-pick"><span>글자 크기</span><div role="group" aria-label="글자 크기">${['기본','크게','더 크게'].map((label,i)=>`<button data-size="${i}" aria-pressed="${local.size===i}">${label}</button>`).join('')}</div></div>
     <div class="sheet-links"><a href="../../index.html" data-desktop>PC 화면으로 보기</a><button data-sheet="info">이용 안내와 출처</button>${external(orig+(route()[0]==='seasons'?'feel.html#en':'index.html?lang=en'),'English')}</div>`;
   }
 }else if(kind==='stories'){
   html=head('질문 고르기')+DayStory.shelf()+`<div class="story-pages"><button data-turn="-1">${icon('down',19)}이전</button><output aria-live="polite"></output><button data-turn="1">다음${icon('down',19)}</button></div>`;

 }else if(kind==='info'){
  html=head('이용 안내와 출처')+`<div class="info"><p>그림과 질문 노트는 교회학교에서 아이의 질문에 귀 기울이고, 함께 나눌 이야기를 준비하는 데 쓰는 참고 자료입니다. 감수 전 자료이므로 교회에서 쓰기 전 목회자와 함께 살펴보세요.</p>
  <h3>함께 나누실 때</h3>
  <p>이 노트는 함께 나누려고 만들었어요. 교회나 모임에서 우리 아이들에게 맞게 질문을 다듬어 보세요. 고친 자료를 나눌 때는 출처와 바꾼 부분도 함께 적어 주세요.</p>
  <p>다른 분이 고쳐 쓴 자료에 원작자의 이름이 있어도, 원작자가 그 내용에 동의하거나 그 단체를 지지한다는 뜻은 아니에요.</p>
  <p>공식 홈페이지 · <a href="https://note.christculture.net/" target="_blank" rel="noopener noreferrer">note.christculture.net</a></p>
  <h3>영상 대화 연습</h3><p>20편의 가상 사례에 AI로 만든 그림과 현장음을 사용했어요. 영상 속 대화는 자막으로 읽을 수 있어요. 두 한국어 분류기가 가상 예문 총 8,429개를 학습했습니다. 각 장면에서 해당 모델과 표현 규칙이 입력에서 한 부분을 짚고 미리 쓴 안내를 보여 줘요. 실제 말뜻과 다를 수 있어요. 영상 연습의 답변은 전송하거나 저장하지 않아요. 외부 자료는 참고용이며 출연자가 이 연습을 감수하거나 추천한 것은 아니에요.</p>
  <h3>하루 한 편, 실전 대화</h3><p>7가지 주제에 담은 28편의 가상 장면 중 한국 시간으로 자정마다 한 편을 돌아가며 소개해요. 23초 영상 뒤에 교사의 첫마디와 다음 행동을 연습해요. 직접 적은 문장의 일부 표현을 규칙으로 짚어 보고, 고른 예시에 따라 미리 쓴 대화가 이어져요. 아이의 신앙이나 태도를 평가하지 않아요. 직접 쓴 답은 저장하지 않습니다.</p>
  <h3>단계별 연습</h3><p>교사의 대답에 따라 실제 아이가 어떻게 느낄지는 알 수 없어요. 단계별 연습의 다음 말은 미리 쓴 가상 상황이에요. 답변 원문을 저장하지 않아요. 2주 과정은 진도와 복습 날짜, 스스로 고른 난이도를 남겨요. 다음 이야기에는 전개 번호와 날짜를, 둘이서 비교할 때는 장면 번호와 날짜, 관찰한 두 항목을 이 브라우저에 남겨요. 연습 기록 관리에서 지울 수 있어요.</p>
  <h3>탐방 기록</h3><p>‘기록 저장’을 누른 경우에만 장소와 날짜, 한 줄 메모를 이 기기 브라우저에 저장합니다. 함께 쓰는 기기에서는 다른 사람이 볼 수 있어요. ‘내 노트 → 탐방 기록’에서 수정하거나 지울 수 있습니다.</p>
  <h3>개인정보와 연습 기록</h3><p>기본 연습은 기기 안에서 미리 쓴 대사를 골라요. 말뜻을 잘못 짚을 수 있어요. 서아의 첫 대화에서 외부 AI 사용에 동의하면 그 장면과 주고받은 글을 보내 답변과 돌아보기를 받아요. 대화 중에 AI를 끌 수 있어요. 음성은 녹음하지 않고, 연습을 닫으면 적은 답은 이 화면에서 사라져요. 실제 사연이나 개인정보는 적지 마세요.</p>
  <p>책갈피, 완료한 질문 번호와 오늘의 질문을 마지막으로 마친 날짜, 계획표, 도장, 첫 장면 표시 설정과 글자 크기는 이 브라우저에 저장합니다. 이전 화면의 기록은 따로 유지하며, 외부 링크에서는 해당 서비스의 정책이 적용됩니다.</p>
  <p>순례 수첩의 반 이름, 날짜, 사진과 글은 이 브라우저 안에만 남습니다. 도장을 취소해도 사진과 글은 보관되므로 다시 찍고 ‘추억 수정’에서 지울 수 있어요. 브라우저 데이터를 지우거나 기기를 바꾸기 전에 추억책 PDF를 내려받으세요.</p>
  <h3>글과 그림</h3><p>지훈의 ${external(orig+'index.html','그림과 질문 노트')} 중 질문과 대화, ${external(orig+'feel.html','절기와 그림')}의 글과 장면을 모바일용으로 재구성했습니다. 원문과 각색한 글은 ${external(Q.credits.licenseUrl,Q.credits.license)}로 이용할 수 있습니다. 연결한 자료와 사진의 권리는 각각의 권리자에게 있습니다.</p>
  <p>첫 화면과 이야기 속 사물 삽화는 모바일판을 위해 AI로 제작했습니다. 오늘의 질문에서는 고른 대답에 따라 미리 쓴 이야기가 이어집니다. 실제 아이의 기록은 아닙니다. 아이의 표정은 기존 장면을 바탕으로 AI로 재구성한 예시입니다. 해설 자료에서만 원하는 경우 그림을 펼칠 수 있습니다. 실제 아이의 감정이나 대화 실력을 판정하지 않습니다. ${Q.credits.images} 명화의 작품 정보는 그림을 열어 확인하세요. 장면과 활동 사진은 예시이며 실제 교회 행사 기록이 아닙니다.</p>
  <p>글꼴은 <a href="fonts/MaruBuri-OFL.txt">마루 부리</a>와 <a href="fonts/NoteSansKR-OFL.txt">Pretendard 기반 Note Sans KR</a>을 사용했습니다.</p></div>`
 }else if(kind==='season'){
  html=head('절기 바꾸기')+`<div class="season-select">${seasonChoices(active)}</div><p class="note-copy">교회마다 절기의 날짜와 색이 다를 수 있어요. 우리 교회에서 쓰는 절기를 먼저 살펴보세요.</p>`;
 }else if(kind==='clearSteps'){
  html=head('훈련 기록을 지울까요?')+`<p>이 브라우저에 남은 단계별 진도, 2주 과정과 복습 일정, 다음 이야기, 둘이서 비교한 기록을 함께 지워요.</p><div class="actions"><button class="btn line" data-dismiss>취소</button><button class="btn" data-wipe-steps>기록 지우기</button></div>`;
 }else if(kind==='clear'){
  html=head('지난 연습을 지울까요?')+`<p>연습 완료 기록과 2주 과정, 복습 일정, 다음 이야기, 둘이서 비교한 기록이 지워져요. 책갈피와 계획표는 그대로 유지됩니다.</p><div class="actions"><button class="btn line" data-dismiss>취소</button><button class="btn" data-clear>기록 지우기</button></div>`
 }
 sheet.innerHTML=html;sheet.setAttribute('aria-label',sheet.querySelector('b').textContent);
 if(kind==='stories')bindStoryPages();
 if(!sheet.open)sheet.showModal();
 sheet.scrollTop=0;
 sheet.querySelector('header b').focus({preventScroll:true});
}
function zoom(src,alt){
 // The original place guide also serves photos for the mobile place cards.
 const media='https://christculture-note-media.skippingtruffle.chatgpt.site/';
 const asset=src.startsWith(media)?src.slice(media.length):src;
 const placePhoto=src.startsWith('https://christculture.net/_read/n/img/')&&S.places.some(p=>p.gallery?.[0]?.src===src);
 if(!placePhoto&&!/^assets\/[\w-][\w.-]*\.(?:webp|jpe?g|png|gif|avif)$/i.test(asset))return;
 viewer.innerHTML=`<div class="zoom-tools"><button class="icon-btn" aria-label="축소" data-scale="-1">${icon('minus')}</button><button class="icon-btn" aria-label="확대" data-scale="1">${icon('plus')}</button><button class="icon-btn" aria-label="그림 닫기" data-dismiss>${icon('close')}</button></div><div class="zoom-scroll"><img src="${esc(src)}" alt="${esc(alt||'확대한 그림')}"></div>`;
 const image=viewer.querySelector('.zoom-scroll img');
 image.onerror=()=>{
   if(!viewer.open||!image.isConnected)return;
   viewer.close();
   toast('그림을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.');
 };
 viewer.setAttribute('aria-label','크게 보기');viewer.dataset.level=1;viewer.showModal();
 bindPictureZoom(image);
}
function bindPictureZoom(image){
 const pane=image.parentElement, fingers=new Map();
 const events=new AbortController(), opts={signal:events.signal};
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
 let box,fitW=0,fitH=0,level=1,x=0,y=0,base,frame=0,step=null;

 // All coordinates are relative to the centre of the viewer. Only the fitted
 // picture can be moved, not the letterboxing around a landscape or portrait.
 function setView(scale,dx,dy){
   level=clamp(scale,1,5);
   const mx=Math.max(0,(fitW*level-box.width)/2),my=Math.max(0,(fitH*level-box.height)/2);
   x=clamp(dx,-mx,mx);
   y=clamp(dy,-my,my);
 }
 function paint(time){
   frame=0;
   if(!viewer.open||!pane.isConnected)return;
   if(step){
     const t=clamp((time-step.start)/170,0,1);
     const z=step.from+(step.to-step.from)*(1-(1-t)**3);
     setView(z,step.x*z/step.from,step.y*z/step.from);
     if(t===1)step=null;
     else draw();
   }
   image.style.transform='translate3d('+x+'px,'+y+'px,0) scale('+level+')';
   viewer.dataset.level=String(+level.toFixed(4));
 }
 function draw(){if(!frame)frame=requestAnimationFrame(paint)}
 function position(){
   const [a,b]=fingers.values();
   if(!a)return null;
   return {
     cx:(a.x+(b||a).x)/2-box.left-box.width/2,
     cy:(a.y+(b||a).y)/2-box.top-box.height/2,
     distance:b?Math.hypot(a.x-b.x,a.y-b.y):0
   };
 }
 function rebase(){
   base=fingers.size?{...position(),level,x,y}:null;
 }
 function measure(){
   if(!viewer.open||!pane.isConnected)return;
   const rect=pane.getBoundingClientRect();
   if(!rect.width||!rect.height||!image.naturalWidth||!image.naturalHeight)return;
   if(box&&box.width===rect.width&&box.height===rect.height&&box.left===rect.left&&box.top===rect.top)return;
   box=rect;
   const ratio=Math.min(box.width/image.naturalWidth,box.height/image.naturalHeight);
   const w=image.naturalWidth*ratio,h=image.naturalHeight*ratio;
   step=null;
   const dx=fitW?x*w/fitW:0,dy=fitH?y*h/fitH:0;
   fitW=w;fitH=h;
   setView(level,dx,dy);
   rebase();draw();
 }
 function move(e){
   if(!fingers.has(e.pointerId))return;
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   const pt=position();
   if(fingers.size>1&&base.distance<1){rebase();return}
   const z=base.distance?clamp(base.level*pt.distance/base.distance,1,5):base.level;
   // Keep the point originally under the two fingers under their moving midpoint.
   const ratio=z/base.level;
   setView(z,pt.cx+(base.x-base.cx)*ratio,pt.cy+(base.y-base.cy)*ratio);
   if(fingers.size===1)rebase();
   draw();
 }
 pane.addEventListener('pointerdown',e=>{
   if(e.button!==0||!fitW)return;
   if(!fingers.size)measure();
   step=null;
   pane.setPointerCapture(e.pointerId);
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   rebase();
 },opts);
 pane.addEventListener('pointermove',move,opts);
 for(const type of ['pointerup','pointercancel','lostpointercapture']){
   pane.addEventListener(type,e=>{
     if(fingers.delete(e.pointerId))rebase();
   },opts);
 }
 viewer.querySelector('.zoom-tools').addEventListener('click',e=>{
   const button=e.target.closest('[data-scale]');
   if(!button||fingers.size||!fitW)return;
   const to=clamp((step?.to??level)+Number(button.dataset.scale),1,5);
   if(reduced.matches){step=null;setView(to,x*to/level,y*to/level)}
   else step={from:level,to,x,y,start:performance.now()};
   draw();
 },opts);
 function pan(dx,dy){
   if(fingers.size||level===1)return;
   step=null;setView(level,x-dx,y-dy);draw();
 }
 pane.addEventListener('wheel',e=>{
   if(e.ctrlKey||e.metaKey||level===1)return;
   e.preventDefault();pan(e.deltaX,e.deltaY);
 },{...opts,passive:false});
 viewer.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey||e.defaultPrevented||level===1)return;
   const delta={ArrowLeft:[-48,0],ArrowRight:[48,0],ArrowUp:[0,-48],ArrowDown:[0,48]}[e.key];
   if(delta){e.preventDefault();pan(...delta)}
 },opts);
 image.addEventListener('load',measure,opts);
 const observer=new ResizeObserver(measure);
 observer.observe(pane);
 measure();
 viewer.addEventListener('close',()=>{
   observer.disconnect();events.abort();fingers.clear();cancelAnimationFrame(frame);
 },{once:true});
}
function toggle(list,key){let i=list.indexOf(key);if(i<0)list.unshift(key);else list.splice(i,1);return i<0}
function syncSaved(){
 for(const b of document.querySelectorAll('[data-save]')){
  let has=local.saved.includes(b.dataset.save);b.setAttribute('aria-pressed',has);b.setAttribute('aria-label',has?'저장 취소':'내 노트에 저장')
 }
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b){if(e.target===sheet){const r=sheet.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)sheet.close()}return}
 const d=b.dataset,href=b.getAttribute('href');
 NoteMotion.stop();
 if('desktop' in d){try{localStorage.setItem('qp-prefer-pc','1')}catch{}return}
 if(href?.startsWith('#')&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
  e.preventDefault();if(sheet.open)sheet.close();
  const inBrowse=b.closest('.selector')||b.closest('#results .heading');
  if(b.closest('#dock'))return NoteMotion.tab(href,href.startsWith('#browse'));
  const startFilm=b.classList.contains('fl-card');
  go(href,href.startsWith('#browse')&&!inBrowse);
  if(b.classList.contains('mt-launch'))$('#mentor .fl-toggle')?.click();
  if(startFilm)$('#film .fl-toggle')?.click();
  return
 }
 if('back' in d){if(history.state?.inner)history.back();else if(route()[0]==='guide'){
    const next=route()[1]?'#guide':'#today';
    history.replaceState({},'',next);go(next);
   }else if(route()[0]==='walk')go('#browse/walk',true);else go(route()[0]==='art'?'#browse/art':route()[0]==='stamps'?'#notes':'#seasons');return}
 if('search' in d){go('#browse/all',true);$('#query').focus();return}
 if('first' in d){if(sheet.open)sheet.close();startSeoa(true);return}
 if(DayStory.supported(d.dayOpen)){
  if(sheet.open)sheet.close();
  practice(d.dayOpen,true,'day');return
 }
 if(d.practice){practice(d.practice,b.hasAttribute('data-timed'),'',d.seed);return}
 if('sheetBack' in d){openSheet(sheetTrail.pop()||'menu',true);return}
 if(d.sheet){openSheet(d.sheet);return}
 if('dismiss'in d){b.closest('dialog').close();return}
 if('size'in d){local.size=Number(d.size);persist();applySize();sheet.querySelectorAll('[data-size]').forEach(el=>el.setAttribute('aria-pressed',el===b));return}
 if('wipeSteps'in d){delete local.steps;delete local.currentStep;delete local.training;delete local.after;delete local.pairCheck;persist();sheet.close();render();return}
 if('clear'in d){delete local.steps;delete local.currentStep;delete local.training;delete local.after;delete local.pairCheck;local.done=[];delete local.lastStory;persist();sheet.close();render();return}
 if(d.zoom){zoom(d.zoom,b.querySelector('img')?.alt);return}
 if(d.save){const added=toggle(local.saved,d.save);syncSaved();const ok=persist();
  if(route()[0]==='notes')render();
  if(!b.closest('dialog'))toast(!ok?'이 브라우저에서만 임시로 표시해요.':added?'내 노트에 저장했어요.':'저장을 취소했어요.');return
 }
 if(d.plan){
  const has=toggle(local.plans,d.plan);if(!has)delete local.dates[d.plan];
  const ok=persist();if(route()[0]==='notes')render();else b.outerHTML=planButton(d.plan);
  toast(!ok?'저장 공간이 부족해요.':has?'내 노트의 계획표에 담았어요.':'계획표에서 뺐어요.');return
 }
 if(d.stamp){Pilgrim.press(b);return}
 if('filter'in d){const t=route()[1];searchState.filters[t]=d.filter;document.querySelectorAll('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',el===b));$('#results').innerHTML=results(t);return}
 if('print'in d)window.print();
});
document.addEventListener('input',e=>{if(e.target.id==='query'){searchState.text=e.target.value;$('#results').innerHTML=results(route()[1])}});
document.addEventListener('change',e=>{const key=e.target.dataset.eventDate;if(key){if(e.target.value)local.dates[key]=e.target.value;else delete local.dates[key];persist();render()}});
let dayShown=dateKey();
function changeDay(){
 if(document.hidden||document.querySelector('dialog[open]')||dayShown===dateKey())return;
 dayShown=dateKey();
 if(['today','seasons'].includes(route()[0]))render();
}
document.addEventListener('visibilitychange',changeDay);
window.addEventListener('pageshow',changeDay);
window.addEventListener('focus',changeDay);
setInterval(changeDay,30000);

// A direct opening link works even after the first visit. Internal navigation
// never interrupts a task with the welcome scene.
function openSceneLink(){
  const intro=location.hash==='#first-scene';
  const match=location.hash.match(/^#practice\/([a-z]+)$/);
  const daily=location.hash.match(/^#daily(?:\/([a-z]+))?$/);
  const storyId=daily&&(daily[1]||todayQ());
  if(!intro && !(match && find('q',match[1]))&&!DayStory.supported(storyId))return false;
  try {history.replaceState(null,'','#today')} catch {}
  if(intro){startSeoa();return true}
  render();
  if(storyId)practice(storyId,true,'day');
  else practice(match[1],true);
  return true;
}
window.addEventListener('hashchange',()=>{
  if(!SeoaFirst.playing&&!document.querySelector('dialog.practice[open]'))openSceneLink();
});
if(!openSceneLink()){
  if(history.state?.practiceId)history.replaceState(null,'');
  if(location.hash==='#after-seoa'){
    try{history.replaceState(null,'','#today')}catch{}
    afterSeoa();
  }else if(!location.hash && byPath()==='today' && local.opening!=='seen'){
    startSeoa(local.opening==='always');
  }else render();
}
document.documentElement.classList.remove('intro-boot');
