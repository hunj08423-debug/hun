'use strict';
// One overlay for the currently active screen. Nothing here persists teacher text.
const SparrowCoach=(()=>{
 const art=`<span class="fly" hidden aria-hidden="true"><svg viewBox="0 0 84 74" width="66" height="60">
 <defs><linearGradient id="breast" x2=".3" y2="1"><stop stop-color="#fcf0cd"/><stop offset="1" stop-color="#d7ac7e"/></linearGradient>
 <linearGradient id="plume" x1="1" y1=".8" x2=".35" y2=".1"><stop stop-color="#a86534"/><stop offset=".5" stop-color="#754225"/><stop offset="1" stop-color="#482d21"/></linearGradient></defs>
 <g class="face">
 <path class="rear" fill="#91603a" d="M33 36Q37 12 54 5L53 21 56 13Q58 26 49 36Z"/>
 <path d="M33 43L4 44 9 48 3 51 11 54 32 50Z" fill="#633c25"/>
 <path fill="url(#breast)" stroke="#89562f" stroke-width=".9" d="M18 44Q27 29 49 28Q61 14 71 31C77 42 60 54 42 53Q28 53 18 44Z"/>
 <path fill="#884525" d="M20 44Q36 28 50 29C57 16 71 20 73 31L58 30Q48 38 42 36Z"/>
 <path d="M50 31Q61 24 72 30L64 34 51 40Z" fill="#fff5de"/>
 <path d="M49 32L65 30 55 36Z" fill="#492d21"/>
 <g class="wing"><path fill="url(#plume)" stroke="#593722" stroke-width=".8" d="M44 40C48 27 29 21 19 9Q10 2 12 9L19 18Q5 7 7 14L17 25Q5 17 9 24L21 35Q12 32 20 39C28 44 38 45 44 40"/>
 <path d="M41 36Q27 29 18 17M39 39Q24 34 16 25M41 33Q28 25 22 16" fill="none" stroke="#dfad73" stroke-width="1.5" stroke-linecap="round"/>
 <path d="M28 21Q27 32 21 32M34 26Q34 40 25 38" fill="none" stroke="#f4e0c2" stroke-width="2"/></g>
 <path d="M69 31L82 34 70 36Z" fill="#39271c"/><circle fill="#241914" cx="64" cy="30" r="3.3"/><circle cx="65" cy="29" r="1" fill="#fff"/>
 <path d="M53 42L59 38 61 43Q56 46 53 42M65 37L70 36 67 41Z" fill="#40261c"/>
 <path d="M44 53l-3 3-5 .5M49 52l-1 3-5 1" fill="none" stroke="#916340" stroke-width="1.5" stroke-linecap="round"/>
 </g></svg></span>`;
 const svg=d=>`<svg width="21" height="21" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
 const x=svg('M5 5l14 14M5 19L19 5'),right=svg('M9 5l7 7-7 7'),left=svg('M15 5l-7 7 7 7');
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
 const html=s=>String(s??'').replace(/[&<>"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[c]));
 const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const errors={credentials:'AI 키 설정을 확인해 주세요. 지금은 화면 안내를 계속 볼 수 있어요.',no_credit:'AI 사용 한도를 확인해 주세요. 아래에서 기기 도움말을 볼 수 있어요.',
  disabled:'AI 연결이 꺼졌어요. 화면 안내를 이용해 주세요.',rate_limited:'요청이 잠시 몰렸어요. 조금 뒤에 다시 보내 주세요.',blocked:'개인정보와 실제 사연을 빼고 가상 장면에 대한 말만 적어 주세요.',
  timeout:'답이 늦어 요청을 멈췄어요. 다시 보내거나 기기 도움말을 열어 보세요.',limited:'문장을 조금 줄여서 다시 보내 주세요.',
  invalid:'답변을 확인하기 어려워 표시하지 않았어요. 질문을 조금 바꿔 보세요.',unavailable:'AI에 연결되지 않았어요. 잠시 후 다시 보내거나 기기 도움말을 열어 보세요.'};
 // This edition offers on-device help only, including when loaded on another origin.
 const onlineEnabled=false;
 const isField=el=>el?.matches('textarea,input:not([type="checkbox"]),select');
 function mount({surface=null,css='',picture='https://christculture-note-media.skippingtruffle.chatgpt.site/assets/sparrow.webp',openingOnly=false}={}){
   const host=document.createElement('div');host.className='sp-coach';host.hidden=true;
   const root=host.attachShadow({mode:'open'}),img=`<img src="${html(picture)}" alt="" draggable="false">`;
   const style=css?`<style>${css}</style>`:'<link rel="stylesheet" href="sparrow.css?v=18">';
   const perch=document.createElement('span');
   perch.className='sp-perch';
   const seat=perch.attachShadow({mode:'open'});
   seat.innerHTML=style+`<button type="button" class="launch" aria-label="참새 코치 도움말" title="참새 코치" aria-expanded="false">${img}<span aria-hidden="true">?</span></button>`;
   root.innerHTML=style+`    <div class="over" aria-hidden="true" hidden></div>${art}
    <section id="sp-help" class="bubble" role="region" aria-label="참새 코치 안내" hidden></section>
    <dialog aria-labelledby="sp-title"></dialog>`;
   const get=sel=>root.querySelector(sel);
   const launch=seat.querySelector('.launch'),panel=get('.bubble'),fly=get('.fly'),ring=get('.over'),chat=get('dialog');
   const sunday=document.createElement('button');
   sunday.type='button';sunday.className='sunday-coach';
   sunday.setAttribute('aria-label','참새 코치 · 다음 주일 준비 안내');
   sunday.setAttribute('aria-expanded','false');
   sunday.innerHTML=img+'참새 코치';
   let opener=launch;
   const evt=new AbortController(),opt={signal:evt.signal};
   const doc=surface?.getRootNode()||document;
   const visual=window.visualViewport;
   let zone,parts=[],last='',list=[],index=-1,flight,pending,seq=0,raf,frame,stopWatching=false,activeCtx=null,log=[],selected,askAgain=false;

   const mem=SparrowMemory,pii=SparrowPrivacy;
   const manage=document.createElement('dialog');
   manage.className='memory';manage.setAttribute('aria-labelledby','sp-memory-title');
   root.append(manage);
   const memoryLink=`<button type="button" class="memory-link" data-do="memory">${svg('M6 3h12v18l-6-4-6 4z')}기억한 조건</button>`;
   const fields='textarea:is(#my-word,#st-line,#mt-line,#fl-own,#fl-next,#pr-writing,#day-writing,.talk-compose textarea)';
   const submitters='[data-j=advance],[data-j=spoken],[data-move=solo],[data-move=solo-aloud],[data-move=pressure-submit],[data-move=pressure-aloud],[data-move=reply-submit],[data-move=reply-aloud],[data-move=handle],[data-move=choices],[data-move=say],[data-move=aloud],[data-move=spoken],[data-fl=oral],[data-step-act=oral],[data-fl=coach],[data-fl=look],[data-move=inspect],[data-move=revise],[data-move=compare],[data-step-act=submit],[data-say=send],[data-pr=compare],[data-pr=check-own],.fw-form [type=submit]';
   const answerField=()=>[...zone.querySelectorAll(fields)].find(f=>f.getClientRects().length&&!f.closest('[hidden],.day-picks'));
   let timer,privateField,privacyBox,anchor,privateFlight,privacyFrame,focusAfter,ime=false;
   const compact=()=>!privateField||!privateField.isConnected||!privateField.getClientRects().length;
   function dismiss(){
     clearTimeout(timer);cancelAnimationFrame(privacyFrame);privateFlight?.cancel();privateFlight=null;
     anchor?.remove();anchor=null;privacyBox?.remove();privacyBox=null;privateField=null;
     if(launch.hidden&&!active()&&!chat.open)requestAnimationFrame(mountLauncher);
   }
   function focusRange(field,m){
     if(!field?.isConnected)return;
     field.focus({preventScroll:true});
     if(m)field.setSelectionRange(m.start,m.end);
   }
   // A temporary, unpainted mirror follows the real font, wrapping and textarea scroll.
   // It is discarded synchronously. Only pixel coordinates leave this function.
   function locate(field,m,ensure=false){
     const r=field.getBoundingClientRect(),css=getComputedStyle(field);
     const ghost=document.createElement('div');ghost.setAttribute('aria-hidden','true');
     ghost.style.cssText='position:fixed;left:0;top:0;visibility:hidden;white-space:pre-wrap;overflow-wrap:break-word;pointer-events:none;height:auto;border:0;box-sizing:border-box';
     for(const k of ['font','lineHeight','wordSpacing','letterSpacing','wordBreak','overflowWrap','padding','direction','textIndent','tabSize','textAlign','fontKerning'])ghost.style[k]=css[k];
     ghost.style.width=field.clientWidth+'px';ghost.textContent=field.value;root.append(ghost);
     let rect;
     try{
       const range=document.createRange();range.setStart(ghost.firstChild,m.start);range.setEnd(ghost.firstChild,m.end);
       rect=range.getClientRects()[0];
     }finally{ghost.remove()}
     if(!rect||!rect.height)return r;
     if(ensure&&(rect.top<field.scrollTop||rect.bottom>field.scrollTop+field.clientHeight))field.scrollTop=Math.max(0,rect.top-field.clientHeight*.37);
     const l=r.left+field.clientLeft+rect.left-field.scrollLeft,t=r.top+field.clientTop+rect.top-field.scrollTop;
     if(t<r.top-3||t>r.bottom-4)return r;
     return {top:t,bottom:Math.min(r.bottom,t+rect.height),left:l,right:Math.min(r.right,l+Math.max(10,rect.width)),height:rect.height};
   }
   function layoutPrivacy(first=false){
     if(!privacyBox)return;
     if(compact()){dismiss();return}
     const m=pii.find(privateField.value);if(!m){dismiss();return}
     const r=locate(privateField,m,first),b=chat.open?frameRect():limits();
     if(!first&&(r.bottom<b.top-10||r.top>b.bottom+10)){dismiss();return}
     const mid=(r.left+r.right)/2;
     anchor.hidden=false;put(anchor,r.left-2,r.top-2);
     anchor.style.width=Math.max(7,r.right-r.left+4)+'px';anchor.style.height=Math.max(7,r.bottom-r.top+4)+'px';
     privacyBox.style.width=Math.min(363,b.right-b.left)+'px';
     const above=r.top-b.top,below=b.bottom-r.bottom;
     // Keep the hint on its chosen side while scrolling the page.
     const wasAbove=privacyBox.classList.contains('above');
     const top=first||(wasAbove?above:below)<130?above>below:wasAbove;
     privacyBox.style.maxHeight=Math.max(110,Math.max(above,below)-18)+'px';
     const l=clamp(mid-privacyBox.offsetWidth/2,b.left,b.right-privacyBox.offsetWidth);
     put(privacyBox,l,clamp(top?r.top-privacyBox.offsetHeight-13:r.bottom+13,b.top,b.bottom-privacyBox.offsetHeight));
     privacyBox.classList.toggle('above',top);
     privacyBox.style.setProperty('--arrow',clamp(mid-l-7,21,privacyBox.offsetWidth-30)+'px');
   }
   function checkField(field,manual=false){
     clearTimeout(timer);
     if(!field?.isConnected||(!manual&&ime)||field.readOnly||field.disabled||!field.getClientRects().length||manage.open)return false;
     const m=pii.find(field.value);
     if(!m){if(field===privateField)dismiss();return false}
     if(privateField===field&&privacyBox){layoutPrivacy(true);return true}
     const first=!mem.warned();if(!first&&!manual)return false;
     if(!chat.open&&active())close(false);
     dismiss();
     privateField=field;
     const container=chat.open?chat:root;
     const from=(chat.open?chat.querySelector('header img'):launch.querySelector('img')).getBoundingClientRect();
     const r=field.getBoundingClientRect(),b=chat.open?frameRect():limits();
     if(r.top<b.top||r.bottom>b.bottom)field.scrollIntoView({behavior:'instant',block:'center',inline:'nearest'});
     anchor=document.createElement('div');anchor.className='marked';anchor.setAttribute('aria-hidden','true');
     privacyBox=document.createElement('section');privacyBox.className='bubble private';privacyBox.setAttribute('aria-label','개인정보 확인');privacyBox.setAttribute('role','region');
     privacyBox.innerHTML=`<span class="pointer"></span><div class="inner"><div class="intro">${first?img:''}<div role="alert">
       ${first?'<p class="caption">참새 코치 · 처음 한 번만 알려드려요</p>':''}
       <h2>${first?'혹시 여기에 실명/연락처를 쓰시지 않았나요?':'표시된 부분을 고쳐 주세요.'}</h2></div>
       <button class="x" aria-label="개인정보 안내 닫기" data-do="hide-warning">${x}</button></div>
       ${first?'<p class="info">‘가리기’를 누르면 이름은 ‘친구’로, 연락처는 ‘○○’로 바뀌어요. ‘기억한 조건’에는 모임 별칭과 코칭 방식만 따로 저장할 수 있어요.</p>':''}
       <div class="controls"><button class="sub" data-do="edit">직접 고치기</button><button class="primary forward" data-do="mask">가리기</button></div>
       ${first?memoryLink:''}</div>`;
     container.append(anchor,privacyBox);privacyBox.style.visibility='hidden';launch.hidden=true;
     layoutPrivacy(true);if(!privacyBox)return false;
     const box=privacyBox;
     const land=()=>{
       if(privacyBox!==box)return;
       box.querySelector('.fly')?.remove();box.style.visibility='visible';box.classList.add('show');
       if(first)mem.notice();
       if(manual)box.querySelector('[data-do="edit"]').focus({preventScroll:true});
     };
     if(!first||reduced()||typeof fly.animate!=='function'||!from.width){land();return true}
     const wing=fly.cloneNode(true);wing.hidden=false;wing.style.visibility='visible';box.append(wing);
     const to=box.querySelector('.intro img').getBoundingClientRect(),dest=anchor.getBoundingClientRect();
     const x0=from.left+from.width/2-33,y0=from.top+from.height/2-30;
     put(wing,x0,y0);
     if(to.left<x0)wing.querySelector('.face').setAttribute('transform','translate(84 0) scale(-1 1)');
     const dx=dest.left+dest.width/2-x0-33,dy=dest.top-y0-47;
     privateFlight=wing.animate([{transform:'translate(0,0)'},{transform:`translate(${dx*.5}px,${dy*.5-44}px) rotate(-10deg)`,offset:.31},{transform:`translate(${dx}px,${dy}px)`,offset:.64},{transform:`translate(${to.left-x0-8}px,${to.top-y0-6}px)`}],{duration:660,easing:'ease-in-out'});
     privateFlight.onfinish=land;
     return true;
   }
   function afterWarning(action){
     const field=privateField;dismiss();
     if(!field||!field.isConnected)return;
     if(action==='mask'){
       const value=pii.mask(field.value);
       field.value=value;
       field.dispatchEvent(new Event('input',{bubbles:true,composed:true}));
       focusRange(field);field.setSelectionRange(value.length,value.length);
     }else if(action==='edit')focusRange(field,pii.find(field.value));
     relocate();
   }
   function prepare(e){
     const f=e.composedPath()[0];
     if(!f?.matches?.('textarea')||!(f.matches(fields)&&zone?.contains(f)&&!f.closest('.day-picks')||chat.contains(f)))return;
     if(e.type==='compositionstart'){ime=true;clearTimeout(timer);return}
     if(e.type==='compositionend')ime=false;
     if(privacyBox){dismiss();relocate()}clearTimeout(timer);
     if(ime||e.isComposing||mem.warned())return;
     timer=setTimeout(()=>{if((doc.activeElement===f||root.activeElement===f)&&(!active()||chat.contains(f)))checkField(f)},620);
   }
   for(const type of ['input','compositionstart','compositionend'])doc.addEventListener(type,prepare,{...opt,capture:true});
   doc.addEventListener('click',e=>{
     const btn=e.composedPath()[0]?.closest?.(submitters);
     if(!btn||!zone?.contains(btn))return;
     if(checkField(answerField(),true)){e.preventDefault();e.stopImmediatePropagation()}
   },{...opt,capture:true});
   doc.addEventListener('submit',e=>{
     const f=e.target.querySelector?.(fields);
     if(f&&zone?.contains(f)&&checkField(f,true)){e.preventDefault();e.stopImmediatePropagation()}
   },{...opt,capture:true});
   const shift=()=>{if(!privacyBox)return;cancelAnimationFrame(privacyFrame);privacyFrame=requestAnimationFrame(()=>layoutPrivacy())};
   chat.addEventListener('scroll',shift,{...opt,passive:true,capture:true});
   function memory(){
     if(pending||manage.open)return;
     focusAfter=privateField||root.activeElement;
     dismiss();
     const p=mem.read();
     manage.innerHTML=`<header>${img}<div><p class="caption">이 브라우저에서만</p><h2 id="sp-memory-title" tabindex="-1">기억한 조건</h2></div><button class="x" aria-label="기억한 조건 닫기" data-do="return-memory">${x}</button></header>
      <div class="thread">
       <label class="alias" for="sp-alias">모임 별칭</label>
       <input id="sp-alias" type="text" value="${html(p.nickname||'')}" autocomplete="off" maxlength="16" placeholder="예시 · 푸른 나무" spellcheck="false">
       <p class="subtle">이 브라우저에서만 보여요. AI에는 보내지 않아요. 실제 이름이나 연락처는 쓰지 마세요.</p>
       <fieldset><legend>코칭을 받을 때</legend>
       ${Object.entries(mem.choices).map(([id,label])=>`<label><input type="checkbox" value="${id}" ${p[id]?'checked':''}>${label}</label>`).join('')}
       </fieldset><p class="subtle">이 기기에서만 안내해요. 답변과 별칭을 외부 AI에 보내지 않아요.</p>
       <p class="notice-state">${mem.warned()?'개인정보 안내를 이미 보셨어요.':'실명이나 연락처가 의심되면 처음 한 번만 알려드려요.'}</p>
       ${mem.warned()?'<button data-do="repeat-notice" class="sub">다음 입력 때 다시 알려 주기</button>':''}
       <p role="status" class="memory-status"></p>
      </div><div class="compose"><div class="foot"><button data-do="forget">조건 지우기</button><button class="primary" data-do="remember">저장하기</button></div></div>`;
     manage.showModal();placeMemory();manage.querySelector('h2').focus({preventScroll:true});
   }
   function placeMemory(){
     if(!manage.open)return;
     const b=frameRect(),w=Math.min(432,b.right-b.left+20);
     manage.style.width=w+'px';manage.style.maxHeight=Math.max(170,b.bottom-b.top-8)+'px';
     put(manage,(b.left+b.right-w)/2,(b.top+b.bottom-manage.offsetHeight)/2);
   }
   function leaveMemory(){
     if(!manage.open)return;
     manage.close();manage.replaceChildren();
     if(focusAfter?.isConnected)focusAfter.focus({preventScroll:true});
     focusAfter=null;relocate();
   }
   function saveMemory(clear){
     const find=s=>manage.querySelector(s);
     const nick=find('#sp-alias').value.trim();
     if(!clear&&!mem.valid(nick)){
       find('.memory-status').textContent='실명과 연락처를 빼고 가상의 별칭을 한글 2~16자로 적어 주세요.';
       find('#sp-alias').focus();placeMemory();return;
     }
     const d=clear?{}:{nickname:nick};
     if(!clear)for(const el of manage.querySelectorAll('input:checked'))d[el.value]=true;
     const kept=mem.write(d);
     if(clear){
       find('#sp-alias').value='';manage.querySelectorAll('input:checked').forEach(el=>el.checked=false);
       log=[];askAgain=false;
       chat.querySelector('[role=log]')?.replaceChildren();
     }
     if(chat.open){
       if(clear){
          const previous=chat.querySelector('textarea')?.value;
          openChat();
          if(previous&&chat.querySelector('textarea'))chat.querySelector('textarea').value=previous;
       }
       const p=chat.querySelector('.send-goal');
       if(p)p.textContent=context().goal;
       const ck=chat.querySelector('.compose input');if(ck)ck.checked=false;
       askAgain=false;
     }
     const label=get('.group-name');if(label)label.textContent=d.nickname?' · '+d.nickname:'';
     find('.memory-status').textContent=!kept?'브라우저 저장소를 사용할 수 없어 이 화면에서만 적용돼요.':clear?'별칭과 조건을 지웠어요.':'이 브라우저에 저장했어요.';
     placeMemory();find('.memory-status').scrollIntoView({block:'nearest'});
   }
   manage.addEventListener('cancel',e=>{e.preventDefault();e.stopPropagation();leaveMemory()});


   const active=()=>index>=0;
   const frameRect=()=>({
     top:(visual?.offsetTop||0)+9,
     bottom:(visual?.offsetTop||0)+(visual?.height||innerHeight)-8,
     left:(visual?.offsetLeft||0)+10,right:(visual?.offsetLeft||0)+(visual?.width||innerWidth)-10
   });
   function limits(){
     const b=frameRect(),dock=document.querySelector('#dock');
     if(!surface&&zone?.id==='main'&&dock?.getClientRects().length)b.bottom=Math.min(b.bottom,dock.getBoundingClientRect().top-7);
     if(zone?.id==='main'){
       const bar=perch.closest('header');
       if(bar&&!bar.contains(selected?.el||null)){
         const r=bar.getBoundingClientRect();
         if(r.height&&r.bottom<b.bottom-190)b.top=Math.max(b.top,r.bottom+5);
       }
     }
     if(zone?.matches('dialog.practice,#sheet')){
       const r=zone.getBoundingClientRect(),header=zone.querySelector('.pr-head,header')?.getBoundingClientRect();
       b.left=Math.max(b.left,r.left+9);b.right=Math.min(b.right,r.right-9);
       if(header?.height&&header.bottom<b.bottom-190)b.top=Math.max(b.top,header.bottom+5);
       b.bottom=Math.min(b.bottom,r.bottom-7);
     }
     if(surface||zone?.id==='main'){
       const body=surface||zone.querySelector('.fw,.fl,.mt-session,.pair,.listening,.st-list,.container,.hero.home')||zone;
       const r=body.getBoundingClientRect();
       if(r.width>=310){
         b.left=Math.max(b.left,r.left+11);b.right=Math.min(b.right,r.right-11);
       }
     }
     return b;
   }
   function put(el,l,t){el.style.left=Math.round(l)+'px';el.style.top=Math.round(t)+'px'}
   // The idle coach is a real toolbar item. Never measure or chase empty parts of a scrolling page.
   function mountLauncher(){
     if(stopWatching||!zone?.isConnected||host.hidden){perch.remove();return}
     let bar,before=null;
     if(zone.matches('.fs'))bar=zone;
     else if(zone.id==='sheet'){
       bar=zone.querySelector('header');
       before=bar?.querySelector('[data-dismiss]');
     }else if(zone.id==='viewer'){
       bar=zone.querySelector('.zoom-tools');
       before=bar?.firstElementChild;
     }else if(zone.matches('dialog.practice')){
       bar=zone.querySelector('.first-header')||zone.querySelector('.pr-head');
       before=bar?.querySelector(':scope > :is(.brand,#pr-name)')?.nextElementSibling;
     }else{
       bar=zone.querySelector('.mt-head,.fl-bar,.compare-bar,.pair-bar,.talk-bar,.fw-photo');
       if(bar)before=bar.querySelector(':scope > h1')?.nextElementSibling;
       else if(!surface){
         bar=document.querySelector('#top .tools');
         before=bar?.firstElementChild;
       }
     }
     if(!bar){perch.remove();return}
     if(perch.parentNode!==bar)bar.insertBefore(perch,before||null);
     if(zone.id==='main'){
       const heading=zone.querySelector('.sunday-prep .heading');
       if(heading&&sunday.parentNode!==heading)heading.append(sunday);
     }
     launch.hidden=!!(active()||chat.open||privacyBox||manage.open);
   }
   function getInfo(){
     const stage=zone.querySelector('[data-at],#film,.fw,.pair,.sv')||zone;
     const attrs=[stage.dataset.at,stage.dataset.step,stage.dataset.page,stage.dataset.part,stage.dataset.slot,stage.dataset.turn,zone.dataset.view];
     return parts.join('/')+'|'+attrs.join('|');
   }
   function resetFocus(){
     const el=selected?.el;close(false);
     if(el?.isConnected&&isField(el))el.focus({preventScroll:true});
     else if(el?.isConnected&&el.matches('a,button,summary'))el.focus({preventScroll:true});
     else launch.focus({preventScroll:true});
   }
   function close(restore=false){
     dismiss();if(manage.open)leaveMemory();seq++;pending?.abort();pending=null;
     if(chat.open)chat.close();
     chat.replaceChildren();activeCtx=null;log=[];askAgain=false;
     const from=opener;
     from.setAttribute('aria-expanded','false');opener=launch;
     flight?.cancel();flight=null;
     panel.hidden=true;ring.hidden=true;fly.hidden=true;panel.replaceChildren();
     index=-1;list=[];selected=null;
     mountLauncher();
     if(restore&&from.isConnected)from.focus({preventScroll:true});
   }
   function refresh(){
     if(stopWatching)return;
     const next=surface||document.querySelector('body > .fs:not(.bye)')||(!openingOnly&&([...document.querySelectorAll('body > dialog[open]')].at(-1)||document.getElementById('main')));
     if(!next||!next.isConnected||next.inert){
       if(active())close();host.hidden=true;perch.remove();
       if(openingOnly&&!next){destroy()}return;
     }
     if(privateField&&(compact()||zone!==next))dismiss();
     const changed=zone!==next;
     if(changed&&manage.open)leaveMemory();
     zone=next;
     parts=surface?['first-word']:openingOnly?['first-scene']:(typeof route==='function'?route():['today']);
     const info=getInfo();
     if(info!==last&&manage.open)leaveMemory();
     if(active()&&(changed||info!==last||!selected?.el?.isConnected||!selected.el.getClientRects().length))close();
     last=info;
     const parent=surface?doc:zone.id==='main'?document.body:zone;
     if(host.parentNode!==parent)parent.append(host);
     host.hidden=!!zone.querySelector('.fw-stop')||!!(zone.matches('.fs')&&!zone.querySelector('.fs-s1:not(.fs-gone) .fs-b:not(:disabled)'))||!zone.querySelector(':scope > :not(.sp-coach,.sp-perch)')||!loaded;
     mountLauncher();
   }
   function watch(){cancelAnimationFrame(raf);raf=requestAnimationFrame(refresh)}
   function destroy(){stopWatching=true;observer.disconnect();evt.abort();cancelAnimationFrame(raf);cancelAnimationFrame(frame);close();host.remove()}
   function pause(){
     for(const v of zone.querySelectorAll('video'))if(!v.paused)v.pause();
     if(zone.matches('.practice:not(.pr-paused)'))zone.querySelector('[data-pr="pause"]')?.click();
   }
   function start(from=launch){
     if(active())close();
     pause();if(checkField(answerField(),true))return;
     // The sticky coach also starts here when the teacher is already at the preparation links.
     const prep=zone.querySelector('.sunday-prep');
     let scope=zone;
     if(prep){
       const r=prep.getBoundingClientRect(),b=limits();
       if(from===sunday||(r.top<b.bottom&&r.bottom>b.top&&
          (r.top<b.top+(b.bottom-b.top)*.6||r.bottom<=b.bottom)))scope=prep;
     }
     opener=from;
     list=SparrowMap.get(scope,parts);
     if(!list.length){
       const first=zone.querySelector('h1,h2,summary,button,a,p');
       if(!first)return;
       list=[{el:first,title:'지금 보고 있는 화면',text:'제목 아래의 안내를 먼저 읽어 보세요. 처음 화면으로 가려면 ‘질문과 대화’를 누르세요.'}];
     }
     const draft=answerField();
     const pos=draft?.value.trim()?list.findIndex(s=>s.el===draft):-1;
     select(Math.max(pos,0));
   }
   function context(){
     const d=SparrowContext.get(zone,parts,selected?.el);
     return {...d,goal:[d.goal,mem.style(),'화면 안내',selected?.title,selected?.text].filter(Boolean).join(' ').slice(0,590)};
   }
   function select(i){
     if(!list[i]?.el.isConnected){close();return}
     const old=(active()?get('.intro img'):opener.querySelector('img'))?.getBoundingClientRect()||opener.getBoundingClientRect();
     flight?.cancel();const turn=++seq;
     index=i;selected=list[i];const d=context();
     if(activeCtx&&(activeCtx.key!==d.key||activeCtx.answer!==d.answer))log=[];
     activeCtx=d;
     const {el,title,text,hint}=selected;
     launch.hidden=true;opener.setAttribute('aria-expanded','true');
     const step=list.length>1?' · '+(i+1)+' / '+list.length:'';
     const hasAI=onlineEnabled&&SparrowAI.available();
     panel.className='bubble';
     panel.innerHTML=`<span class="pointer"></span><div class="inner">
      <div class="intro">${img}<div><p class="caption">참새 코치${step}<span class="group-name">${html(mem.read().nickname?' · '+mem.read().nickname:'')}</span></p><h2 tabindex="-1">${html(title)}</h2></div>
      <button class="x" aria-label="안내 닫기" data-do="close">${x}</button></div>
      <p class="info">${html(text)}</p>
      ${hint?`<details class="tip"><summary>힌트 한 줄</summary><p>${html(hint)}</p></details>`:''}
      <div class="controls">
      ${i?`<button class="prev" data-do="prev" aria-label="이전 안내">${left}</button>`:''}
      <button class="ask sub" data-do="ask">${hasAI?(d.answer?'내 말 코칭받기':'AI에 질문하기'):(d.answer?'내 말 살펴보기':selected.more?'예시 보기':'더 알아보기')}</button>
      ${i+1<list.length?`<button class="primary forward" data-do="next">다음 안내 ${right}</button>`:`<button class="primary forward" data-do="done">${selected.more?'안내 마치기':'직접 해 볼게요'}</button>`}
      </div>${selected.more?'':memoryLink}</div>`;
     panel.hidden=false;panel.style.visibility='hidden';
     get('.tip')?.addEventListener('toggle',()=>arrange(true));
     const b=limits(),r=el.getBoundingClientRect();
     if(r.top<b.top+6||r.bottom>b.bottom-9||Math.max(r.top-b.top,b.bottom-r.bottom)<235){
       el.scrollIntoView({behavior:'instant',block:r.top-b.top>b.bottom-r.bottom?'end':'center',inline:'nearest'});
       const moved=el.getBoundingClientRect();
       if(moved.bottom>b.bottom-3||moved.top<b.top+3){
         const scroller=el.closest('.pr-page,.talk-scroll,.fw-surface,#sheet,.fs-s1')||document.scrollingElement;
         scroller.scrollBy({top:moved.bottom>b.bottom-3?Math.min(moved.bottom-b.bottom+24,moved.top-b.top-12):moved.top-b.top-14,behavior:'instant'});
       }
     }
     arrange(true);
     if(turn!==seq||!active())return;
     const point=get('.intro img').getBoundingClientRect();
     const land=()=>{
       if(turn!==seq||!active())return;
       fly.hidden=true;flight=null;panel.style.visibility='visible';panel.classList.add('show');
       get('.intro h2').focus({preventScroll:true});
     };
     if(reduced()||typeof fly.animate!=='function'){land();return}
     const dx=point.left-old.left,dy=point.top-old.top,dir=dx<0?-1:1;
     const dist=Math.hypot(dx,dy);
     if(dist<26){land();return}
     const cx=old.left+old.width/2-33,cy=old.top+old.height/2-30;
     const lift=Math.min(86,dist*.34,Math.max(0,(cy+point.top)/2-6));
     get('.face').setAttribute('transform',dir<0?'translate(84 0) scale(-1 1)':'');
     put(fly,cx,cy);fly.hidden=false;
     const frames=Array.from({length:23},(_,j)=>{
       const t=j/22,arch=4*t*(1-t);
       const px=dx*t+arch*(Math.abs(dx)<45?Math.min(42,innerWidth-cx-70):0);
       const py=dy*t-arch*lift,angle=dir*clamp((dy-(4-8*t)*lift)*.063,-23,23);
       return {transform:`translate(${px}px,${py}px) rotate(${angle}deg) scale(${.82+.18*arch})`,opacity:Math.min(1,(1-t)*12)}
     });
     flight=fly.animate(frames,{duration:clamp(290+dist*.65,365,670),easing:'cubic-bezier(.22,.64,.32,1)'});
     flight.onfinish=land;
   }
   function arrange(first){
     if(!active()||!selected.el.isConnected||chat.open)return;
     const b=limits(),r=selected.el.getBoundingClientRect();
     const leftEdge=Math.max(r.left,b.left-3),rt=Math.min(r.right,b.right+3);
     if(!first&&(r.bottom<b.top||r.top>b.bottom||!r.width)){close();return}
     const start=Math.max(b.top,r.top),end=Math.min(b.bottom,r.bottom);
     ring.hidden=false;put(ring,leftEdge-2,start-2);ring.style.width=Math.max(6,rt-leftEdge+4)+'px';ring.style.height=Math.max(4,end-start+4)+'px';
     const above=start-b.top,below=b.bottom-end;
     panel.style.width=Math.min(386,b.right-b.left)+'px';
     if(first)panel.style.maxHeight='none';
     const natural=panel.offsetHeight;
     const top=first?below<natural+17&&above>below:panel.classList.contains('above');
     panel.classList.toggle('above',top);
     const full=b.bottom-b.top;
     if(!first&&panel.classList.contains('show')&&(top?above:below)<Math.min(natural+14,136)){close();return}
     const avail=Math.max(135,Math.min(full-6,(top?above:below)-19));
     if(first&&avail<natural&&full>natural+Math.min(100,r.height)+42){
       const box=selected.el.closest('.pr-page,.talk-scroll,.fw-surface,#sheet,.fs-s1')||document.scrollingElement;
       const delta=top?-(natural-avail+3):natural-avail+3;
       box.scrollBy({top:delta,behavior:'instant'});
       if(Math.abs(selected.el.getBoundingClientRect().top-r.top)>2)return arrange(false);
     }
     panel.style.maxHeight=avail+'px';
     const px=clamp((leftEdge+rt-panel.offsetWidth)/2,b.left,b.right-panel.offsetWidth);
     put(panel,px,clamp(top?start-panel.offsetHeight-15:end+15,b.top,b.bottom-panel.offsetHeight));
     panel.style.setProperty('--arrow',clamp(leftEdge+42-px,22,panel.offsetWidth-34)+'px');
   }

   // The offline path gives a small observation or a guided re-read, never a made-up AI turn.
   function localNote(d){
     const a=d.answer.trim(),hint=selected?.more||selected?.hint||selected?.text||'마지막에 들은 말에 먼저 답해 보세요.';
     if(!a)return hint;
     const invalid=SparrowAI.check(a);
     if(invalid)return invalid;
     if(d.key.startsWith('training/'))return '내가 실제로 할 법한 말인지 한 번 읽어 보세요. 대화를 마친 뒤 함께 돌아볼게요.';
     if(d.key.startsWith('film/')){
       const id=parts[1];
       if(/\/(write|result)\//.test(d.key)){
         if(d.manual)return '직접 고른 뜻을 기준으로 볼게요. 그 뜻이 가장 잘 드러나는 표현을 한 군데 찾아보세요.';
         const cue=Film.checkLine?.(id,a);
         if(!cue||(/\/result\//.test(d.key)&&d.quote!==cue.quote))
           return '어떤 뜻인지 한 가지로 짚기 어려워요. 마지막 질문에 답한 부분을 직접 찾아보세요. 결과 화면에서 내 뜻을 고를 수 있어요.';
         return '“'+cue.quote+'” 부분을 다시 읽어 보세요. '+cue.observation+' '+cue.nudge;
       }
       if(/\/(challenge|reflection)$/.test(d.key))return Film.context(id)?.challenge?.[1]||hint;
       return hint;
     }
     if(d.key.startsWith('steps/')){
       const [,id,stage,turn]=d.key.split('/');
       if(stage==='direction')return '내가 한 말과 가장 가까운 쪽을 골라 보세요. 예상 밖의 반응을 만나 봐도 좋아요.';
       const step=typeof Steps!=='undefined'&&Steps.context?.();
       if(step?.key===id&&step.stay&&(stage==='boundary'||turn==='2'))return step.stay.cue;
       if(stage==='boundary')return '내가 방금 한 말 중 한 군데를 다시 읽어 보세요. 거두고 싶은 부분이 있나요?';
       if(stage==='new'||stage==='look')return hint;
       if(turn==='2'){
         const ask=a.match(/한 번만|잠깐만|들어 봐|왜 그래|대답해 줘/);
         if(ask)return '“'+ask[0]+'” 앞뒤를 함께 읽어 보세요. 상대가 여기서 대화를 마칠 수 있나요?';
         if(/[?？]/.test(a))return '물음표가 있는 문장을 읽어 보세요. 이대로 마쳐도 될까요, 한 번 더 대답이 필요할까요?';
         return d.stepCue||'마지막 말을 들은 뒤 상대가 바로 대화를 마칠 수 있을까요?';
       }
       if(/-3$/.test(id)){
         // Point to literal wording, including quotations and retractions. Never
         // classify a volunteer's intent or infer a child's reaction from it.
         const coach=typeof STEP_STORIES!=='undefined'&&STEP_STORIES[id]?.coach;
         if(turn==='0'&&coach){
           for(const [terms,observation] of coach.phrases||[]){
             const match=terms.find(term=>a.includes(term));
             if(match)return '“'+match+'” 앞뒤를 함께 읽어 보세요. '+observation;
           }
           const phrase=coach.focus.find(term=>a.includes(term));
           if(phrase)return '“'+phrase+'” 앞뒤를 함께 읽어 보세요. '+coach.first;
         }
         const focus={
           'table-3':[/친구한테|같이 가서|먼저|물어|부탁|짝을/,'다은이가 이번에도 직접 부탁해야 하나요? 선생님이 맡은 일을 찾아보세요.'],
           'forgive-3':[/용서|화해|사진|불러|얘기할게|말할게/,'이미 한 일과 앞으로 할 일을 나눠 읽어 보세요. 하린이가 제일 먼저 물은 건 어느 쪽인가요?'],
           'noise-3':[/참아|조금만|한 곡|믿음|예배 태도|끝나면|기도하면/,'지금 소리를 피하려면 어디로 갈 수 있을까요? 선생님 말에서 그 부분을 찾아보세요.'],
           'evidence-3':[/마음|힘들|믿음이|의심|기분/,'채원이가 물어본 건 선생님이 어떤 이유로 믿는지예요. 내 이유가 담긴 부분은 어디인가요?'],
           'care-3':[/천국|지옥|구원|못 가|헛되/,'내가 믿는 내용과 그 사람에 대해 직접 아는 사실을 어떻게 나누어 말했나요?'],
           'trust-3':[/기도|걱정|좋은 뜻|도와주|비밀/,'내가 한 일이 먼저 들리나요, 그럴 만한 이유가 먼저 들리나요?'],
           'science-3':[/확인|증명|자료|강사님/,'직접 확인한 것과 전해 들은 말을 구별할 수 있나요?'],
           'choice-3':[/예배|나오|한 번만|찬양팀|다시 와/,'아이에게 보낼 문자에서 부탁받은 용건만 남긴다면 어떻게 될까요?'],
           'loss-3':[/잊어|새 강아지|울지 마|괜찮아질/,'아이의 마지막 말에 바로 답한 부분은 어디인가요?']
         }[id];
         const word=turn==='0'&&focus&&a.match(focus[0]);
         if(word)return '“'+word[0]+'” 앞뒤를 함께 읽어 보세요. '+focus[1];
         return d.stepCue||hint;
       }
       if(stage==='review'||stage==='edit')return d.stepCue||hint;
     }
     if(d.key.startsWith('mentor/origins/pressure'))return '수아도 듣고 있어요. 확인됐다고 말한 사람과 그 말을 바로잡을 사람이 누구인지 동료에게 분명히 밝혔나요?';
     if(d.key.startsWith('mentor/trust/reply'))return '현우에게 믿어 달라고 부탁하기 전에, 내가 누구에게 무엇을 말했는지와 아직 모르는 일을 구별했나요?';
     if(/^mentor\/[^/]+\/pressure/.test(d.key))return '동료에게 한 내 말을 다시 읽어 보세요. 아이의 개인적인 이야기를 옮기지 않고도 내가 할 일을 말할 수 있을까요?';
     if(/^mentor\/stop\/(second|solo|answer|rehearse|reflection)/.test(d.key))return '상대가 말을 더 잇지 않아도 여기에서 마칠 수 있을까요? 질문을 덧붙이지 않고 물러나도 돼요.';
     if(/^mentor\/[^/]+\/(second|solo|answer|rehearse|reflection)(\/|$)/.test(d.key))return '앞서 한 말을 설명하는 데 그치지 않고 방금 새로 들은 말에 답했는지 살펴보세요.';
     if(d.key.startsWith('mentor/')&&typeof Mentor!=='undefined'&&Mentor.has(parts[1])){
       if(/\/(write|inspect|first|choices)(\/|$)/.test(d.key)){
         const t=Mentor.inspect(parts[1],a);
         if(t?.quote)return '“'+t.quote+'” 부분을 다시 읽어 보세요. '+t.cue;
       }
       return hint;
     }
     const simple=a.replace(/\s+/g,'');
     const focus=(re,desc)=>{const m=a.match(re);return m?'“'+m[0]+'”'+desc:''};
     const care=focus(/미안(?:해|하다|해요)?|내가 잘못[^,.!?]{0,8}/,'라고 말했네요. 어떤 말이나 행동을 거두고 싶은지도 짧게 말해 볼까요?');
     const pressure=focus(/무조건|믿어야(?:지|만)?|꼭 나와|참아야|울지 마|그만 울어|용서해야|계속 다녀야|기도나 해|별거 아냐|잊어버려/,'가 아이에게 어떤 요구로 들릴까요? 그 부분을 덜어 내고 아이가 한 말에 먼저 답해 보세요.');
     if(pressure&&!/(?:믿어야|용서해야|다녀야|참아야|꼭나와).{0,10}(?:아니|않|없어|미안|거둘)/.test(simple))return pressure;
     if(d.key.startsWith('steps/care-1/')&&d.key.endsWith('/0')&&/같이|함께|해도돼|드려도돼|괜찮아/.test(simple)&&!/안돼|말아야|안되지/.test(simple)){
       return '하람이가 함께 기도하고 싶은 마음과 할머니의 뜻이 내 말에 어떻게 담겼나요?';
     }
     if(d.key.includes('/pet')&&/딸깍|소리/.test(d.scene)&&/왜|생각나니|마음이|떠올라|어때/.test(simple)&&!/해도돼|괜찮아/.test(simple))return '콩이 생각이 나는지 궁금하셨군요. 먼저 소리를 내도 좋다고 짧게 답해 보면 어떨까요?';
     if(d.key.includes('/pet')&&/딸깍|소리/.test(d.scene)&&/해도돼|괜찮아|같이듣|같이들|함께들|함께듣/.test(simple))return '허락하는 말 뒤에 잠시 기다려 보세요. 서아가 소리를 내며 아무 말도 하지 않아도 괜찮아요.';
     if(care)return care;
     if((a.match(/[?？]/g)||[]).length>=2)return '질문이 두 개 이상 보여요. 아이가 먼저 꺼낸 이야기에 가장 가까운 질문 하나만 남겨 보세요.';
     if(a.length>80)return '이 말에서 맨 처음 아이가 들을 한 문장만 남긴다면 어디까지일까요? 나머지는 다음 대화까지 기다려 보세요.';
     return focus(/보고 싶[^,.!?]{0,5}|그리웠[^,.!?]{0,4}|속상했[^,.!?]{0,5}|마음이 아[^,.!?]{0,5}/,'라고 아이의 마음을 짚었네요. 아이가 다르게 느끼면 편하게 고쳐 말할 여지도 있을까요?')||
       focus(/잘 모르겠어|나도 몰라|확인해 볼게|찾아볼게/,' 뒤에 언제, 무엇을 함께 확인할 수 있을지 덧붙여 보세요. 지금은 곁에 머무는 게 더 필요할 수도 있어요.')||
       '이 말이 아이의 마지막 질문에 닿는지 살펴보세요. '+hint;
   }
   function positionChat(){
     if(!chat.open)return;
     const b=frameRect(),w=Math.min(462,b.right-b.left+20),height=b.bottom-b.top+17;
     const h=Math.min(720,Math.max(166,height-(w>=455?34:18)));
     chat.style.width=w+'px';chat.style.maxHeight=h+'px';
     put(chat,b.left-10+(b.right-b.left+20-w)/2,b.bottom+8-chat.offsetHeight-(w>=455?15:0));
   }
   function openChat(){
     if(!chat.open&&checkField(answerField(),true))return;
     const c=context();
     if(!activeCtx||c.key!==activeCtx.key||c.answer!==activeCtx.answer){log=[];askAgain=false}
     activeCtx=c;const a=c.answer,online=onlineEnabled&&SparrowAI.available();
     const invalid=a&&SparrowAI.check(a),localText=invalid?selected.text:localNote(c);
     const send=online&&!invalid;
     const title=send?'참새 코치에게 질문하기':'참새 코치와 살펴보기';
     const alt=mem.read().short&&localText!==selected.text?localText.split(/(?<=[.?!])\s+/).slice(0,2).join(' '):localText===selected.text?'다음 안내를 누르면 다른 칸으로 이동해요. 안내를 닫고 직접 눌러 보셔도 좋아요.':localText;
     const intro=`<header>${img}<div><p class="caption">${send?'AI 코칭':'기기 안에서만 안내해요'}</p>
       <h2 tabindex="-1" id="sp-title">${title}</h2></div><button class="x" data-do="back" aria-label="질문 닫기">${x}</button></header>`;
     const preview=a?`<div class="preview"><b>${invalid?'입력 확인':'함께 볼 내 대답'}</b>${html(invalid||a)}</div>`:'';
     const extra=`<details><summary>어떤 내용을 보낼까요?</summary><p>${html(c.scene)}</p><p class="send-goal">${html(c.goal)}</p>
        <p>지금 보이는 연습 문장과 질문, 같은 장면에서 최근에 주고받은 질문과 답변 세 쌍까지 함께 보내요. 검색어와 노트는 제외합니다. 대화창을 닫으면 이 기기에 질문 기록을 남기지 않아요.</p></details>`;
     const prefs=mem.read();
     const stepNow=parts[0]==='steps'&&Steps.context?.();
     const stepData=parts[0]==='steps'&&(stepNow?.key===parts[1]?stepNow:Steps.find(parts[1]));
     const turn=+c.key.split('/').at(-1);
     const film=parts[0]==='film'&&Film.context(parts[1])?.story;
     let example='',why='';
     if(stepData&&/\/(first|second|third|edit|review)\/[012]$/.test(c.key)){
       // A live third-stage turn keeps the next response hidden. The volunteer
       // can compare examples on the current review card or after choosing to edit.
       const live=/-3$/.test(stepData.key)&&!c.key.includes('/review/')&&!c.key.includes('/edit/');
       if(!live)example=turn===2?stepData.end:turn===1?stepData.second:stepData.example;
       why=turn===0?stepData.hint:c.stepCue||stepData.check?.[turn];
     }else if(film&&/\/(write|result)\//.test(c.key)){
       example=film.practice||({pet:'응. 나도 여기서 같이 들을게.',hypo:'아, 선생님이 변명부터 했네. 미안해. 네가 대신 설명할 일은 아니야.'})[parts[1]];
       why=parts[1]==='pet'?'서아가 지금 물은 건 목줄을 계속 딸깍여도 되느냐는 거예요. “응” 하고 대답하면 서아가 더 말할지, 그냥 소리를 낼지 고를 수 있어요.':film.prompt||film.tryOne;
     }else if(film&&/\/reflection$/.test(c.key)){
       const challenge=Film.context(parts[1])?.challenge;
       example=challenge?.[2];why=challenge?.[1];
     }else if(parts[0]==='first-word'&&c.key==='first-word/pet/reflect/0'){
       example='서아야, 콩이가 많이 보고 싶겠다. 선생님도 잘 모르겠어. 옆에 있어도 될까?';
       why='천국에 대해 모르는 건 솔직하게 말해도 괜찮아요. 서아가 콩이 이야기를 할지, 그냥 곁에 있어 달라고 할지 고를 수 있게 해 주세요.';
     }
     const extraHelp=why&&why!==localText&&why!==alt?why:'';
     const chunk=(label,value,on)=>value?`<details ${on?'open':''}><summary>${label}</summary><p>${html(value)}</p></details>`:'';
     const actionOnly=stepData&&turn===2&&((stepData.key==='choice-3'&&stepData.brief)||(stepData.key==='loss-3'&&stepData.action?.includes('듣기')));
     const connect=invalid?'':chunk(actionOnly?'왜 이렇게 할까요?':'왜 이렇게 말할까요?',extraHelp,prefs.easy&&!prefs.short)
       +chunk(actionOnly?'행동 예시 보기':'한마디 예시 보기',actionOnly?example:example?'“'+example+'”':'',prefs.example&&!stepData);
     const question=a?'제가 쓴 대답에서 한 구절을 짚고, 아이에게 어떻게 들릴지 알려 주세요.':'이 화면에서 무엇부터 하면 좋을까요?';
     const chips=log.length?['조금 더 쉽게 설명해 주세요.','다른 표현도 알려 주세요.']:[question,a?'아이에게 부담이 되는 말이 있나요?':'짧은 예를 들어 주세요.'];
     const qButtons=chips.map((q,n)=>`<button type="button" data-do="suggest" data-suggest="${html(q)}">${html(n||log.length?q:(a?'내 대답 피드백':'어떻게 시작하죠?'))}</button>`).join('');
     const pairs=log.map(t=>`<div class="me">${html(t.q)}</div><div class="them"><b>참새 코치 · AI</b>${html(t.a)}</div>`).join('');
     chat.innerHTML=intro+`<div class="thread" tabindex="0">
       ${preview}
       ${send?`${!a?`<p>${html(selected.title)}에 관해 무엇이 궁금하세요?</p>`:''}${extra}
        <div role="log" aria-live="polite">${pairs}</div>
        <div class="chips">${qButtons}</div>`:`<div class="guide"><b>${a?'다시 읽어 볼 부분':html(selected.title)}</b>${html(invalid?selected.text:alt)}</div>
        ${!invalid&&!a&&selected.hint?`<p>${html(selected.text)}</p>`:''}${online?'':connect}`}${memoryLink}
       </div>
       <div class="compose">
       ${send?`<p class="error" role="alert" hidden></p>
       <textarea rows="2" maxlength="250" aria-label="참새에게 물어볼 말" placeholder="${log.length?'이해가 안 되는 부분을 다시 물어보세요.':'궁금한 점을 적어 주세요.'}" autocomplete="off" spellcheck="false">${!log.length&&a?html(question):''}</textarea>
       <label><input type="checkbox" ${askAgain?'checked':''}><span>이 장면과 대답, 질문 내역을 외부 AI에 보내는 데 동의해요. 실제 사연과 개인정보는 빼 주세요.${window.__SPARROW_LOCAL__?' API 사용료가 발생할 수 있어요.':''}</span></label>
       <div class="foot"><button type="button" data-do="back">돌아가기</button><button type="button" data-do="send" class="primary">${log.length?'다시 질문하기':a?'AI 코칭 받기':'AI에게 묻기'}</button></div>
       <button data-do="cancel" class="stop" hidden>답변을 기다리는 중 · 멈추기</button>
       <details class="backup"><summary>기기 도움말 보기</summary><p>${html(localText)}</p></details>`:`<div class="foot"><button data-do="back">안내로</button>${selected.more?'<button class="primary" data-do="visit">이 항목 열기 ↗</button>':'<button class="primary" data-do="done">연습으로 돌아가기</button>'}</div>`}
       </div>`;
     if(!chat.open)chat.showModal();
     positionChat();
     const thread=get('.thread');
     if(log.length)thread.scrollTop=thread.scrollHeight;
     if(!manage.open)get('#sp-title').focus({preventScroll:true});
     get('.compose input')?.addEventListener('change',()=>{get('.error').hidden=true;positionChat()});
     get('dialog textarea')?.addEventListener('input',e=>{get('.error').hidden=true;get('[data-do="send"]').textContent=log.length?'다시 질문하기':'AI에게 묻기'});
     chat.querySelectorAll('details').forEach(el=>el.addEventListener('toggle',()=>{positionChat();if(el.open&&chat.open)el.scrollIntoView({block:'nearest'})}));
   }
   function back(){
     dismiss();
     pending?.abort();pending=null;
     if(chat.open)chat.close();
     log=[];askAgain=false;chat.replaceChildren();arrange(false);
     get('.ask')?.focus({preventScroll:true});
   }
   async function sendQuestion(){
     if(!onlineEnabled||pending||!chat.open)return;
     const field=get('dialog textarea'),ok=get('.compose input'),warning=get('.error');
     const warn=msg=>{warning.hidden=false;warning.textContent=msg;positionChat();warning.scrollIntoView({block:'nearest'})};
     const question=field.value.trim(),now=context();
     if(now.key!==activeCtx.key||now.answer!==activeCtx.answer){openChat();return}
     if(checkField(field,true))return;
     const problem=SparrowAI.check(question);
     if(problem){warn(problem);field.focus();return}
     if(!ok.checked){warn('보낼 내용을 확인하고 동의 칸에 표시해 주세요.');ok.focus();return}
     const ctl=pending=new AbortController();
     warning.hidden=true;
     const busy=state=>{
       get('.foot').hidden=state;get('.stop').hidden=!state;
       field.readOnly=state;ok.disabled=state;chat.querySelector('.memory-link').disabled=state;
       chat.querySelectorAll('.chips button').forEach(el=>el.disabled=state);
       positionChat();
     };
     busy(true);get('.stop').focus({preventScroll:true});
     try{
       const answer=await SparrowAI.ask({...now,question,history:log.slice(-3),signal:ctl.signal});
       if(pending!==ctl||ctl.signal.aborted||!chat.open)return;
       log=[...log,{q:question,a:answer}].slice(-3);askAgain=true;
       openChat();
       const last=chat.querySelector('.them:last-child');
       if(last){last.tabIndex=-1;last.focus({preventScroll:true});last.scrollIntoView({block:'nearest'})}
     }catch(e){
       if(pending!==ctl||!chat.open)return;
       busy(false);
       warn(ctl.signal.aborted?'요청을 멈췄어요.':errors[e?.message]||errors.unavailable);
     }finally{if(pending===ctl)pending=null}
   }
   root.addEventListener('click',e=>{
     e.stopPropagation();
     const button=e.target.closest('button');
     if(!button){if(e.target===chat){const r=chat.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)back()}return}
     switch(button.dataset.do){
       case 'memory':memory();break;
       case 'return-memory':leaveMemory();break;
       case 'remember':saveMemory(false);break;
       case 'forget':saveMemory(true);break;
       case 'repeat-notice':
         mem.reset();button.hidden=true;manage.querySelector('.notice-state').textContent='다음에 의심되는 표현을 입력하면 한 번 더 안내할게요.';placeMemory();break;
       case 'edit':case 'mask':case 'hide-warning':afterWarning(button.dataset.do);break;
       case 'prev':select(index-1);break;
       case 'next':select(index+1);break;
       case 'close':close(true);break;
       case 'done':resetFocus();break;
      case 'visit':{
        const link=selected?.el;
        if(link?.isConnected&&link.matches('.sunday-prep .link-list a')){resetFocus();link.click()}
        break
      }
       case 'ask':openChat();break;
       case 'send':sendQuestion();break;
       case 'cancel':pending?.abort();break;
       case 'back':back();break;
       case 'suggest':{
         const field=get('dialog textarea');field.value=button.dataset.suggest;
         field.dispatchEvent(new Event('input'));field.focus();break
       }
     }
   });
   chat.addEventListener('cancel',e=>{e.preventDefault();e.stopPropagation();back()});
   window.addEventListener('keydown',e=>{
     if(e.key==='Escape'&&(manage.open||privacyBox)){e.preventDefault();e.stopImmediatePropagation();if(manage.open)leaveMemory();else afterWarning('edit');return}
     if(e.key==='Escape'&&active()){e.preventDefault();e.stopImmediatePropagation();if(chat.open)back();else close(true)}
   },{...opt,capture:true});
   window.addEventListener('pointerdown',e=>{
     if(privacyBox&&!e.composedPath().includes(privacyBox)&&!e.composedPath().includes(privateField)){
       if(!e.composedPath()[0]?.closest?.(submitters+', [data-do=send]'))afterWarning('hide-warning');
     }
     if(active()&&!chat.open&&!e.composedPath().includes(host))close();
   },{...opt,capture:true});
   window.addEventListener('focusin',e=>{
     if(active()&&!chat.open&&!e.composedPath().includes(host)&&isField(e.target))close()
   },{...opt,capture:true});
   const relocate=e=>{
     if(!active()&&!manage.open&&!privacyBox&&!chat.open)return;
     // Scrolling within the help card never moves its target.
     if(e?.type==='scroll'&&e.composedPath().includes(host))return;
     cancelAnimationFrame(frame);
     frame=requestAnimationFrame(()=>{if(manage.open)placeMemory();else if(privacyBox){if(chat.open)positionChat();layoutPrivacy()}else if(chat.open)positionChat();else if(active())arrange(false)});
   };
   // Ignore playback counters and running progress updates that do not move a target.
   const observer=new MutationObserver(records=>{
     if(records.every(m=>m.type==='childList'&&m.target.nodeType===1&&m.target.matches('.fl-time,.mt-time,.fl-current,.pr-seconds,.pr-timer,[data-clock]')))return;
     watch()
   });
   observer.observe(surface||document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-at','data-page','data-step','open','data-part','inert','class','data-view']});
   let loaded=!!css;
   if(!loaded)get('link').addEventListener('load',()=>{loaded=true;watch()},{once:true});
   launch.addEventListener('click',e=>{e.stopPropagation();start()},opt);
   sunday.addEventListener('click',e=>{e.stopPropagation();start(sunday)},opt);
   window.addEventListener('resize',relocate,opt);
   window.addEventListener('scroll',relocate,{...opt,capture:true,passive:true});
   surface?.addEventListener('scroll',relocate,{...opt,capture:true,passive:true});
   visual?.addEventListener('resize',relocate,opt);
   visual?.addEventListener('scroll',relocate,opt);
   window.addEventListener('pagehide',()=>{close();host.hidden=true},opt);
   window.addEventListener('pageshow',watch,opt);
   window.addEventListener('popstate',()=>{close();watch()},{...opt,capture:true});
   window.addEventListener('hashchange',()=>{close();watch()},opt);
   window.addEventListener('storage',e=>{if(e.key===mem.key||e.key===null||e.key==='qp-ai-off'&&e.newValue==='1')close()},opt);
   refresh();
   return {destroy};
 }
 return {mount};
})();
if(document.currentScript?.hasAttribute('data-sparrow'))SparrowCoach.mount();
