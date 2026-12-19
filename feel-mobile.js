/* 절기와 그림 도우미 · 행사 노트
 * 준비물 체크만 행사별로 브라우저에 저장한다. 원문 항목과 동일한 답만 노트로 보여 주며
 * 검색, 일반 대화, 경고와 보호 안내는 기존 도우미의 대화창을 사용한다.
 */
'use strict';
window.createFeelMobile = function({box,context,topics,inp,logEl,lim,FULL,en,L,run,close,fit,isBusy}) {
  if(!Element.prototype.attachShadow || !window.HTMLDialogElement) return null;
  const form=box.querySelector('#qaF'), row=box.querySelector('#qaSubject');
  const select=row.querySelector('select'),sheet=document.querySelector('#sheet');
  const host=document.createElement('div');
  host.className='fm-host';
  host.hidden=true;
  box.append(host);
  const root=host.attachShadow({mode:'open'});
  const $=s=>root.querySelector(s);
  const icon=(id,style='icon')=>'<svg class="'+style+'" aria-hidden="true"><use href="#'+id+'"/></svg>';
  const node=(type,cls,text)=>{
    const el=document.createElement(type);
    if(cls)el.className=cls;
    if(text!=null)el.textContent=text;
    return el;
  };
  const unsaved=new Map(),answered=new Set(), anchors=[];
  let needIds=[],koNeeds;
  let ready=false,active=false,pc=false,chat=false,preferChat=false,half=false,large=false;
  let current=null,event=null,stamp='',historyKey='',showAll=true,pictures=[],viewIndex=0;
  const full=()=>FULL.matches || !!document.querySelector('meta[name="qp-mobile"]');
  const dark=matchMedia('(prefers-color-scheme: dark)');
  function theme(){
    const value=document.documentElement.dataset.theme;
    host.classList.toggle('fm-dark',value==='dark'||(value!=='light'&&dark.matches));
  }
  // 지면과 그림은 이 창 안에만 둔다. 입력창 등 원래의 요소는 슬롯으로 연결한다.
  function mount(){
    root.innerHTML=`<svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs>
<symbol id="lamp" viewBox="0 0 36 40">
 <g stroke-linecap="round" stroke-linejoin="round">
 <path d="M15 10C5 -1 30 -1 21 10M11 13h14m-13 3 2 14h8l2-14" fill="none" stroke="#F2CB82" stroke-width="1.55"/>
 <path d="M10 14 15 8h6l5 6zM12 30h12l2 4H10z" fill="#ECC16F" stroke="#F9DDA1"/>
 <path d="M13 16h10l-1 12h-8z" fill="#FFF0BF"/><path d="M18 18q6 9 0 9t0-9" fill="#E39C42"/>
 <path fill="#FFEABD" d="M5 15q.5 4.7 4.5 5-4 .5-4.5 5-.5-4.5-4.5-5 4-.3 4.5-5M30 3q.4 4.4 4 5-3.6.5-4 5-.4-4.5-4-5 3.6-.6 4-5m0 20q.5 3 3.6 3.5-3 .3-3.6 3.5-.5-3.2-3.4-3.5Q29.5 26 30 23"/>
 </g>
</symbol>
<symbol id="sprig" viewBox="0 0 88 58">
 <path d="M6 52Q29 23 80 13M26 35 29 4M39 29 79 43" fill="none" stroke="#775229" stroke-width="2"/>
 <g fill="#2D6551"><path d="M22 39Q1 37 2 16q22 7 20 23m5-13Q19 12 31 1q10 13-4 25M37 30Q36 8 56 6q0 16-19 24m15-9Q64 2 86 13q-16 13-34 8M29 37Q50 29 55 53 39 58 29 37"/>
 <path fill="#679575" d="M25 41Q13 25 18 9q15 11 7 32m24-14q25-13 37 2-19 9-37-2M33 37q-3-17 12-25-2 17-12 25M4 54q14-16 32-7Q19 65 4 54m47-20q19-2 24 15-16 3-24-15"/></g>
 <g fill="#B44438" stroke="#fff7db" stroke-width=".9"><circle cx="38" cy="32" r="7"/><circle cx="50" cy="30" r="6"/><circle cx="45" cy="40" r="6.5"/></g>
 <g fill="#ffb485"><circle cx="36" cy="30" r="1.5"/><circle cx="48" cy="28" r="1.4"/><circle cx="43" cy="38" r="1.6"/></g>
</symbol>
<symbol id="music" viewBox="0 0 76 52">
 <g fill="#C8953A"><path d="M24 33V13l21-4v20c0 7-11 8-11 3 0-3 4-5 9-5V15l-17 4v13c0 7-12 8-12 3q1-5 10-5z" transform="rotate(-10 31 27)"/>
 <path d="M57 6q.3 8 7 8-6.7 1-7 8-.3-7-7-8 6.5 0 7-8m-47 8q0 5 5 5-5 .3-5 5-.2-4.7-5-5 4.8 0 5-5m42 17q0 6 6 6-6 .4-6 6-.3-5.6-6-6 5.7 0 6-6"/><circle cx="65" cy="28" r="1.7"/></g>
</symbol>
<symbol id="score" viewBox="0 0 46 36">
 <g transform="rotate(-10 22 18)" stroke-linecap="round" stroke-linejoin="round">
 <path d="M8 5q8-3 15 1 7-3 15 0v24q-8-3-15 0-6-3-15 0Z" stroke="#876241" stroke-width="1.3" fill="#F5DFB5"/>
 <path d="M9 4q7-3 14 1 7-3 14 0v22q-7-3-14 0-6-3-14 0Z" stroke="#876241" fill="#FEF2DB"/>
 <path d="M23 5v22M12 9l8 .5M12 12h8M12 15h8M12 21h8M12 24h8M26 9h8M26 12h8M26 15h8M26 21h8M26 24h8" stroke="#BE9E75" stroke-width=".9"/>
 <path d="M16 17v-6l4-1v6m11 1v-6l3 1" stroke="#26655A" stroke-width="1.6" fill="none"/>
 <g fill="#26655A"><ellipse cx="15" cy="17" rx="2.1" ry="1.6"/><ellipse cx="19" cy="16" rx="2.1" ry="1.6"/><ellipse cx="30" cy="17" rx="2.4" ry="1.7"/></g>
 </g>
</symbol>
<symbol id="flame" viewBox="0 0 46 36">
 <g transform="translate(4 -2)" stroke="#835121" stroke-linejoin="round" stroke-width="1.4"><path fill="none" d="M16 11q-4-10 3-9 6 0 3 9"/>
 <path fill="#B6742B" d="M10 14 16 8h6l6 6zM13 29h12l3 4H10z"/>
 <path fill="#FFD473" d="M11.5 14h15l-2 15h-11z"/><path fill="#FFF6BC" stroke="none" d="M19 16q7 11 0 12-6-1 0-12"/>
 <path fill="none" d="M15 14l1 15m7-15-1 15M15 8h8"/></g>
 <path fill="#D5A240" d="M7 11q0 5 4 6-4 0-4 5-1-5-5-5 4-1 5-6M38 2q0 5 5 6-5 1-5 6-1-5-5-6 4-1 5-6"/>
</symbol>
<symbol id="mail" viewBox="0 0 46 36">
 <g transform="rotate(10 23 18)" stroke-width="1.25" stroke-linejoin="round">
 <path d="M6 12 22 2l17 10v20H6z" stroke="#874737" fill="#C86C52"/>
 <path d="M10 6h25v22H10z" stroke="#A88557" fill="#FFF1CC"/>
 <path d="M20 16q2-8 10-8-2 7-10 8m0 0q-6-1-6-6 6 2 6 6" fill="#46755A"/>
 <path d="M6 12 22 23l17-11v20H6zM6 32l14-11m19 11L25 21" fill="#DD866E" stroke="#9F4B3D"/>
 <circle cx="22" cy="21" r="3.2" fill="#F3C56A" stroke="#90542A"/>
 </g>
</symbol>
<symbol id="timeIcon" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></symbol>
<symbol id="shield" viewBox="0 0 24 24"><path d="M12 2c2 2 5 3 9 4 0 9-3 13-9 16C6 19 3 15 3 6q6-1 9-4Z"/><path d="m8 12 3 3 5-6"/></symbol>
<symbol id="check" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></symbol>
<symbol id="chat" viewBox="0 0 24 24"><path d="M7 18H5q-2 0-2-2V6q0-2 2-2h14q2 0 2 2v10q0 2-2 2h-7l-5 4zM7 9h10M7 13h6"/></symbol>
<symbol id="book" viewBox="0 0 24 24"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></symbol>
<symbol id="x" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
<symbol id="arrow" viewBox="0 0 24 24"><path d="M12 20V4M5 11l7-7 7 7"/></symbol>
<symbol id="next" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
<symbol id="lock" viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 1 1 8 0v3m-4 4v3"/></symbol>
<symbol id="paper" viewBox="0 0 46 36">
 <g stroke-width="1.3" stroke-linejoin="round">
  <path d="M8 8 30 4l5 23-22 4z" fill="#94b9a1" stroke="#43725e"/>
  <path d="M14 4l22 4-4 24-22-4z" fill="#ffeeca" stroke="#997048"/>
  <path d="M18 11l12 2m-13 3 11 2m-12 3 7 1" fill="none" stroke="#b78f5f"/>
  <path d="M24 26l2-6L38 7l4 4-12 13z" fill="#e3a14c" stroke="#906136"/>
  <path d="M24 26l2-6 4 4z" fill="#fdf3d6" stroke="#906136"/>
 </g>
</symbol>
<symbol id="print" viewBox="0 0 46 36">
 <g transform="rotate(-8 23 18)" stroke-linejoin="round">
  <rect x="5" y="5" width="35" height="26" rx="1" stroke="#947954" fill="#fff7dd"/>
  <rect x="8" y="8" width="29" height="18" rx="1" fill="#b7d7d2"/>
  <circle cx="28" cy="13" r="3" fill="#fff1a7"/>
  <path d="M8 23l10-10 8 8 5-5 6 5v5H8" fill="#60917b"/>
  <path d="M8 26v-4l6-4 9 6 11-5 3 4v3" fill="#356252"/>
 </g>
</symbol>
<symbol id="leaf" viewBox="0 0 46 36">
 <path d="M22 28C9 27 6 19 7 8c9 1 18 7 15 20" fill="#82a374" stroke="#4d7956" stroke-width="1.4"/>
 <path d="M21 24Q21 5 39 3q2 18-18 21Z" fill="#4d9277" stroke="#346950" stroke-width="1.4"/>
 <path d="M22 33q-1-10 12-23M21 27l-9-12" fill="none" stroke="#355d43" stroke-width="1.7"/>
 <path d="M23 28Q29 19 41 24q-8 11-18 4Z" fill="#88a464" stroke="#557a51"/>
</symbol>
<symbol id="bread" viewBox="0 0 46 36">
 <g stroke-width="1.45" stroke-linecap="round">
  <path d="M5 24C-1 8 33-3 40 14c8 15-30 25-35 10Z" stroke="#855126" fill="#d99040"/>
  <path d="M6 20C6 10 31 1 38 14c-2 7-28 16-32 6Z" fill="#f3bf70"/>
  <path d="M11 13q7 0 7 7m0-11q6 1 7 7m0-10q6 1 7 7" stroke="#a46127" fill="none"/>
 </g>
</symbol>
<symbol id="apple" viewBox="0 0 46 36">
 <path d="M22 11C4 2 6 32 19 32q4-2 8 0C39 30 41 3 22 11Z" fill="#da7356" stroke="#a44c31" stroke-width="1.3"/>
 <path d="M22 13q0-8-5-10" fill="none" stroke="#865329" stroke-width="2"/>
 <path d="M23 9Q24 1 35 2 32 9 23 9Z" fill="#4d8864"/>
 <path d="M13 19q0-5 4-5" stroke-width="2" stroke-linecap="round" fill="none" stroke="#ffd493"/>
</symbol>
<symbol id="orange" viewBox="0 0 46 36">
 <circle cx="23" cy="20" r="13" fill="#f3a63b" stroke="#b46523" stroke-width="1.4"/>
 <path d="M23 10Q24 0 36 3 32 11 23 10Z" fill="#4b8655"/>
 <path d="M14 18q0-3 4-5" stroke-width="2" stroke-linecap="round" stroke="#ffe7a5"/>
</symbol>
<symbol id="roll" viewBox="0 0 46 36">
 <path d="M3 24q9-4 21-2l16-1-6 10-15-3q-7-2-16 1Z" fill="#efb975" stroke="#9e6233" stroke-width="1.2"/>
 <g stroke="#99572f" stroke-width="1.2">
  <circle cx="27" cy="16" r="13" fill="#df8a49"/><circle cx="22" cy="16" r="13" fill="#f3bf79"/>
  <circle cx="22" cy="16" r="7.5" fill="#fff1d7"/>
  <path d="M27 11a7 7 0 0 0 0 10q6-5 0-10" fill="#b1753d"/>
 </g>
</symbol>
<symbol id="case" viewBox="0 0 46 36">
 <path d="M9 12h28l4 18H5Z" fill="#9ec0ad" stroke="#456858" stroke-width="1.5"/>
 <path d="M7 12h32v6H7Z" fill="#6f9b85" stroke="#365c4e" stroke-width="1.5"/>
 <path d="M16 12V9a7 6 0 1 1 14 0v3" fill="none" stroke="#765630" stroke-width="2"/>
 <path d="M20 16h6v6h-6Z" fill="#e6be6f" stroke="#855930"/>
</symbol>
<symbol id="cup" viewBox="0 0 46 36">
 <path d="M29 14C47 6 43 26 29 25" fill="none" stroke="#996543" stroke-width="3"/>
 <path d="M8 12h24q0 18-12 18T8 12Z" fill="#9fc8bd" stroke="#457767" stroke-width="1.4"/>
 <ellipse cx="20" cy="12" rx="12" ry="3" fill="#955c31" stroke="#4d7861"/>
 <path d="M8 31h24" stroke="#6a7756" stroke-width="2" stroke-linecap="round"/>
 <path d="M17 8q-3-4 0-7m7 7q-3-4 0-7" fill="none" stroke="#b39568" stroke-width="1.5"/>
</symbol>

</defs></svg>

<div id="device">
 <div id="app" lang="${en?'en':'ko'}">
  <header>
   ${icon('lamp','brand')}<h1>${L('절기와 그림 도우미','Seasons & Art helper')}</h1>
   <button type="button" id="mode"></button>
   <button type="button" id="more" aria-label="${L('보기 설정과 새 대화','Options and new chat')}" aria-haspopup="dialog"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor"><circle cx="4" cy="12" r="1.25"/><circle cx="12" cy="12" r="1.25"/><circle cx="20" cy="12" r="1.25"/></svg></button>
   <button type="button" id="exit" aria-label="${L('도우미 닫기','Close helper')}">${icon('x')}</button>
  </header>
  <main id="reader" tabindex="0" aria-label="${L('행사 준비 노트','Activity notes')}">
   <article id="sheet">
    <div id="first">
     <section id="photo">
      <button type="button" id="cover" aria-haspopup="dialog">
       <img alt="" id="thumb"><span id="ai" hidden>${L('AI 그림','AI art')}</span><span id="count"></span>
       ${icon('sprig','holly')}
      </button>
      <div class="scene"><span id="origin"></span><h2><span id="name"></span>${icon('music','music')}</h2>
       <p id="caption"></p></div>
     </section>
     <div id="prep">
      <div class="prephead">
       <div id="need"><h3>${L('준비물','Materials')}</h3><span id="progress" aria-live="polite"></span></div>
       <div id="time">${icon('timeIcon')}<span>${L('활동 시간','Activity time')}</span><strong></strong></div>
      </div>
      <ul id="items"></ul>
      <p id="saveWarning" role="status" hidden>${L('이 브라우저에 저장할 수 없어 지금 열린 페이지에서만 체크가 유지돼요.','This browser could not save your checklist. Changes last only while this page is open.')}</p>
     </div>
    </div>
    <div id="second">
     <section id="steps"><h3>${L('진행 순서','Steps')}</h3><ol></ol></section>
     <div id="care"></div>
    </div>
   </article>
  </main>
  <section id="thread" hidden><slot name="chat"></slot></section>
  <slot name="limit"></slot>
  <footer>
   <nav aria-label="${L('이 행사에 대해 묻기','Ask about this activity')}"></nav>
   <slot name="form"></slot>
   <p id="privacy">${icon('lock')}<span>${L('직접 넣은 사진과 설명은 이 기기에만 남아요. 아이 이름은 적지 마세요.','Your own photos and captions stay here. Please omit children’s names.')}</span></p>
  </footer>
 </div>
</div>
<dialog id="options" aria-labelledby="opTitle">
 <div class="row"><h2 id="opTitle"></h2><button class="close" aria-label="${L('닫기','Close')}">${icon('x')}</button></div>
 <select id="materials" aria-label="${L('함께 보는 자료','Current material')}"></select>
 <button class="line" id="font"></button>
 <button class="line" id="begin">${L('처음부터 묻기','Ask one at a time')}</button>
 <button class="line" id="all">${L('답변 모두 보기','Show all answers')}</button>
 <button class="line" id="advice">${L('조심할 점 보기','Things to check')}</button>
 <button class="line" id="new">${L('새 대화','New chat')}</button>
 <button class="line" id="detach">${L('전체 자료로','All materials')}</button>
 <button class="line" id="half">${L('창 줄여서 자료 보기','View material in split view')}</button>
 <p id="saveInfo">${L('준비물 체크는 이 브라우저에 저장돼요. 새 대화를 시작해도 남아 있어요.','Your checklist stays in this browser, even when you start a new chat.')}</p>
 <p>${L('고르는 일만 AI가 하고, 안내는 이 방에 적힌 그대로예요.','AI only does the picking. The details come from this room.')}</p>
</dialog>
<dialog id="gallery" aria-labelledby="photoTitle">
 <div class="row"><h2 id="photoTitle"></h2><button class="close" aria-label="${L('사진 닫기','Close photo')}">${icon('x')}</button></div>
 <div class="viewer"><img id="full" alt=""><button id="prev" aria-label="${L('이전 사진','Previous photo')}">${icon('next')}</button><button id="nextPic" aria-label="${L('다음 사진','Next photo')}">${icon('next')}</button></div>
 <p id="desc" aria-live="polite"></p><div class="source"></div>
 <button id="usePic">${L('이 사진으로 보기','Use this photo')}</button>
</dialog>
`;
    const style=document.createElement('link');
    style.rel='stylesheet';
    style.href='feel-mobile.css?v=20261219.mobile1';
    style.onload=()=>{ready=true;sync()};
    style.onerror=()=>{half=true};
    root.append(style);
    theme();dark.addEventListener('change',theme);
    new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
    bind();
  }
  function slot(el,name){
    const marker=document.createComment('행사 노트 '+name);
    el.before(marker);
    anchors.push([el,marker]);
    el.slot=name;host.append(el);
  }
  function enter(){
    if(active)return;
    const focus=document.activeElement===inp;
    pc=box.classList.contains('pc-guide');
    box.classList.remove('pc-guide','min');
    box.classList.add('fm-event');
    active=true;host.hidden=false;
    slot(logEl,'chat');slot(lim,'limit');slot(form,'form');
    if(focus)inp.focus({preventScroll:true});
    fit();
  }
  function leave(){
    if(!active)return;
    active=false;
    root.querySelectorAll('dialog[open]').forEach(d=>d.close());
    const focus=document.activeElement===inp;
    for(const [el,marker] of anchors.splice(0)){
      el.removeAttribute('slot');marker.replaceWith(el);
    }
    logEl.querySelector('.fm-intro')?.remove();
    box.classList.remove('fm-event');
    if(pc)box.classList.add('pc-guide');
    host.hidden=true;
    if(focus)inp.focus({preventScroll:true});
    fit();
  }
  function mode(value){
    if(!active)return;
    chat=value;
    $('#thread').hidden=!chat;
    $('#reader').hidden=chat;
    $('#mode').innerHTML=chat?icon('book')+L('노트 보기','Notes'):icon('chat')+L('대화 보기','Chat');
    if(chat){
      if(!logEl.querySelector('.qa-b.me,.fm-intro'))logEl.append(node('p','fm-intro',L('보고 계신 자료에서 무엇이 궁금하세요?','What would you like to know about this item?')));
      const last=[...logEl.querySelectorAll('.qa-b.me')].pop();
      if(last)logEl.scrollTop=Math.max(0,last.offsetTop-10);
    }
  }
  function showChat(){if(active&&!chat)mode(true)}
  function updateSize(){
    $('#app').classList.toggle('big',large);
    host.classList.toggle('fm-large',large);
    $('#font').textContent=large?L('글자 기본 크기로 보기','Standard text'):L('글자 크게 보기','Larger text');
  }
  // 순번을 저장하면 준비물이 추가되거나 순서가 바뀔 때 다른 항목에 체크가 붙는다.
  // 양쪽 목록의 길이가 같을 때는 한국어 원문의 항목 이름을 한영 공통 키로 쓴다.
  function materialIds(m){
    if(en && !koNeeds)koNeeds=new Map(window.FEEL_DATA(null).MAKE.map(x=>[x.id,x.need]));
    const original=en?koNeeds.get(m.id):m.need;
    const names=original?.length===m.need.length?original:m.need.map(t=>'en:'+t);
    const seen=new Map();
    return names.map(t=>{
      const name=t.trim().normalize('NFC'),n=seen.get(name)||0;
      seen.set(name,n+1);
      return n?name+'\n'+n:name;
    });
  }
  const storageKey=()=> 'feel-materials:v1:'+event.id;
  function readChecks(){
    const key=storageKey();
    if(unsaved.has(key))return unsaved.get(key);
    try{
      const saved=JSON.parse(localStorage.getItem(key));
      return new Set(Array.isArray(saved)?saved.filter(id=>needIds.includes(id)):[]);
    }catch{return new Set()}
  }
  function updateCheck(id,checked){
    const key=storageKey(),set=readChecks();
    if(checked)set.add(id);else set.delete(id);
    try{
      if(set.size)localStorage.setItem(key,JSON.stringify([...set]));
      else localStorage.removeItem(key);
      unsaved.delete(key);
    }catch{unsaved.set(key,set)}
    restoreChecks(set);
  }
  function restoreChecks(set=readChecks()){
    $('#items').querySelectorAll('input').forEach((el,i)=>{el.checked=set.has(needIds[i])});
    $('#saveWarning').hidden=!unsaved.has(storageKey());
    $('#saveInfo').hidden=unsaved.has(storageKey());
    const n=set.size,total=event.need.length;
    $('#progress').textContent=n+' / '+total;
    $('#progress').setAttribute('aria-label',en?n+' of '+total+' ready':total+'개 중 '+n+'개 준비');
  }
  // 장식은 준비물의 표시만 돕는다. 특정 물건에 대응하지 않으면 공통 준비함을 쓴다.
  function art(text){
    if(/악보|노래|sheet music|song|carol/i.test(text))return 'score';
    if(/등불|랜턴|LED|lantern|손전등|flashlight/i.test(text))return 'flame';
    if(/사진|그림|photo|picture|painting/i.test(text))return 'print';
    if(/쪽지|카드|편지|종이봉투|^봉투|card|letter|envelope/i.test(text))return 'mail';
    if(/솔방울|잎|가지|새싹|화분|leaf|leaves|seed|pinecone|twig|pot\b/i.test(text))return 'leaf';
    if(/오렌지|orange/i.test(text))return 'orange';
    if(/테이프|스티커|리본|tape|ribbon|sticker/i.test(text))return 'roll';
    if(/종이|연필|달력|한지|도화지|지도|펜|책|성경|paper|pencil|calendar|book|Bible|map\b|pen\b/i.test(text))return 'paper';
    if(/빵(?!칼)|반죽|bread|dough|loaf/i.test(text))return 'bread';
    if(/과일|fruit/i.test(text))return 'apple';
    if(/차와|식혜|주스|보리차|tea\b|juice/i.test(text))return 'cup';
    return 'case';
  }
  function lists(){
    needIds=materialIds(event);
    const items=event.need.map((t,i)=>{
      const li=node('li'),label=node('label','check'),input=node('input'),holder=node('span','box');
      input.type='checkbox';input.autocomplete='off';
      input.onchange=()=>updateCheck(needIds[i],input.checked);
      holder.innerHTML=icon('check');
      label.append(input,holder,node('span','item',t));
      const id=art(t);
      if(id)label.insertAdjacentHTML('beforeend',icon(id,'art'));
      li.append(label);return li;
    });
    $('#items').replaceChildren(...items);restoreChecks();
    $('#steps ol').replaceChildren(...event.steps.map((text,i)=>{
      const li=node('li'),number=node('span','dot',i+1);
      number.setAttribute('aria-hidden','true');
      li.append(number,node('p','step',text));return li;
    }));
    $('#time strong').textContent=current.facts.time||'';
    // 앞뒤가 모두 해설인 경우와 해설·안전이 함께 있는 경우를 PC판과 같이 구별한다.
    const care=$('#care');care.replaceChildren();
    if(!current.facts.care)return;
    const reference={
      worldbread:/^(이 식탁은 성찬|성찬에 누가)/,lovefeast:/^성찬과 헷갈리지/,
      emmaus:/^이 빵은 성찬/,lammas:/^성찬이 아니라/,posadas:/^(여기서 만든 대사는|현지 노랫말과)/,
      szopka:/^아이들이 그린 그림은/,timkat:/^(타보트와 축복|사진을 보며 의미)/
    };
    const parts=[[],[]];
    for(const s of current.facts.care.split(/(?<=[.!?])\s+/)) parts[reference[event.id]?.test(s)?1:0].push(s);
    parts.forEach((lines,i)=>{
      if(!lines.length)return;
      const text=lines.join(' ');
      const aside=node('aside','notice'+(i?' ref':'')+(text.length>30?' long':''));
      aside.setAttribute('role','note');
      aside.innerHTML=icon(i?'book':'shield');
      const div=node('div');
      div.append(node('h4','',i?L('해설 참고','About the activity'):L('안전 안내','Things to check')),node('p','',text));
      aside.append(div);care.append(aside);
    });
  }
  function refreshNote(){
    const has=k=>showAll||answered.has(k);
    $('#caption').textContent=has('photo')&&current.hasPhoto?context.answer(current,'','photo')[0][1]:
      showAll?event.title:L('보고 계신 자료에서 무엇이 궁금하세요?','What would you like to know about this item?');
    $('#time').hidden=!has('time')||!current.facts.time;
    $('#need').hidden=$('#items').hidden=!has('need')||!current.facts.need;
    $('#prep').hidden=$('#time').hidden&&$('#need').hidden;
    $('#steps').hidden=!has('steps')||!current.facts.steps;
  }
  function scrollTo(k){
    if(!active||chat)return;
    const reader=$('#reader'),start=$('#'+k);
    if(!start||start.hidden)return;
    const end=k==='need'?$('#items'):k==='steps'&&$('#care').childElementCount?$('#care'):start;
    const top=start.getBoundingClientRect().top-reader.getBoundingClientRect().top;
    const bottom=end.getBoundingClientRect().bottom-reader.getBoundingClientRect().top;
    if(k==='photo')reader.scrollTop=0;
    else if(top<0||bottom>reader.clientHeight-5||k==='steps'||k==='care')reader.scrollTop+=top-8;
    root.querySelectorAll('.jump').forEach(x=>x.classList.remove('jump'));
    const focus=k==='need'?$('#items'):start;
    void focus.offsetWidth;focus.classList.add('jump');
    for(const b of root.querySelectorAll('nav button')){
      if(b.dataset.key===k)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');
    }
  }
  function answer(rows,c,topic){
    if(!active||!c||current.stamp!==c.stamp||!rows.length)return;
    const keys=[];
    for(const [label,text] of rows){
      const k=['photo','need','time','steps','care'].find(k=>{
        if(k!=='photo'&&!c.facts[k])return false;
        if(k==='photo'&&!c.hasPhoto)return false;
        const [title,body]=context.answer(c,'',k)[0]||[];
        return title===label&&body===text;
      });
      if(!k)return; // 비용, 상세 안내, 혼합 응답 등은 대화에 모두 남긴다.
      keys.push(k);
    }
    keys.forEach(k=>answered.add(k));refreshNote();
    if(preferChat)return;
    mode(false);scrollTo(topic||keys[0]);
  }
  function photo(){
    const c=current;
    const find=src=>[...(event.gallery||[]),...(event.real||[])].find(p=>src===p.src||src===FD.thumb(p.src));
    const selected=!c.own&&c.thumbnail&&find(c.thumbnail);
    $('#cover').hidden=!selected;pictures=[];
    if(!selected){
      $('#thumb').removeAttribute('src');return;
    }
    let track=sheet.open&&sheet.dataset.subject===c.key?sheet.querySelector('#shBody .reel .track'):null;
    if(!sheet.open)track=[...document.querySelectorAll('#page .scene')].find(s=>(s.dataset.open||s.querySelector('[data-open]')?.dataset.open)===c.key)?.querySelector('.reel .track');
    const frames=track?[...track.children]:[];
    frames.forEach((figure,i)=>{
      if(figure.classList.contains('own'))return;
      const img=figure.querySelector('img');
      const p=img&&find(img.getAttribute('src')||img.dataset.lazy);
      if(p)pictures.push({p,i,track});
    });
    viewIndex=pictures.findIndex(x=>x.p===selected);
    if(viewIndex<0){pictures=[{p:selected}];viewIndex=0}
    const img=$('#thumb');img.src=FD.thumb(selected.src);
    img.classList.toggle('fit',selected.pos==='fit'||/제3유형/.test(selected.credit?.[3]||''));
    img.style.objectPosition=/^(fit|tall)$/.test(selected.pos)?'center':selected.pos||'center';
    img.onerror=()=>{if(img.getAttribute('src')!==selected.src)img.src=selected.src;else $('#cover').hidden=true};
    $('#cover').setAttribute('aria-label',c.label+' · '+L('크게 보기','Enlarge'));
    $('#ai').hidden=selected.credit?.[0]!=='ai';
    $('#count').textContent=(viewIndex+1)+' / '+pictures.length;
    $('#count').hidden=pictures.length<2;
    $('#cover').dataset.index=viewIndex;
  }
  function preview(i){
    viewIndex=(i+pictures.length)%pictures.length;
    const {p}=pictures[viewIndex];
    $('#full').src=p.src;
    $('#photoTitle').textContent=event.name+' · '+(viewIndex+1)+' / '+pictures.length;
    $('#desc').textContent=p.cap||'';
    $('#prev').hidden=$('#nextPic').hidden=pictures.length<2;
    $('.source').innerHTML=galleryCredit([p],event.documented?false:'');
  }
  function sync(){
    const c=context.current();
    if(box.hidden||!full()||c?.kind!=='make'||half){leave();return}
    const m=FD.MAKE.find(x=>x.id===c.id);
    if(!m){leave();return}
    if(!root.childElementCount)mount();
    if(!ready)return;
    const changed=current?.key!==c.key;
    const key=c.stamp+'|'+(c.thumbnail||'');
    const opening=!active;
    if(!opening&&!changed&&key===stamp)return;
    if($('#gallery').open)$('#gallery').close();
    current=c;event=m;stamp=key;
    enter();
    if(changed){
      if(historyKey&&historyKey!==c.key&&logEl.querySelector('.qa-b.me'))logEl.append(node('p','fm-scope',en?'Now viewing '+m.name+'.':m.name+' 자료로 전환했어요.'));
      historyKey=c.key;showAll=true;answered.clear();preferChat=false;
      $('#name').textContent=m.name;
      $('.scene h2').classList.toggle('long',m.name.length>8);
      $('#origin').textContent=m.origin||m.branch||'';
      $('.music').toggleAttribute('hidden',!/노래|찬양|새벽송|노랫|carol|singing/i.test(m.name+' '+m.title));
      $('.holly').toggleAttribute('hidden',!m.seasons?.some(k=>['advent','christmas'].includes(k)));
      lists();
    }else if(opening)restoreChecks();
    photo();refreshNote();updateSize();
    $('nav').replaceChildren(...context.chips(c).map(([k,label])=>{
      const b=node('button','',label);b.type='button';b.dataset.key=k;
      b.onclick=()=>run(label,k);
      return b;
    }));
    if(changed||opening){
      mode(isBusy()||(!changed&&chat));
      if(changed)$('#reader').scrollTop=0;
    }
  }
  function reset(){
    showAll=true;answered.clear();preferChat=false;historyKey='';current=null;half=false;sync();
  }
  function bind(){
    const options=$('#options'),gallery=$('#gallery');
    window.addEventListener('storage',e=>{
      if(active && (e.key===null||e.key===storageKey()))restoreChecks();
    });
    window.addEventListener('pageshow',()=>{if(active)restoreChecks()});
    inp.addEventListener('focus',()=>$('#app').classList.add('typing'));
    inp.addEventListener('blur',()=>$('#app').classList.remove('typing'));
    $('#mode').onclick=()=>{preferChat=!chat;mode(preferChat)};
    $('#exit').onclick=()=>close();
    $('#more').onclick=()=>{
      $('#opTitle').textContent=current.name;
      const menu=$('#materials');
      menu.replaceChildren(...[...select.options].map(o=>new Option(o.textContent,o.value)));
      menu.value=select.value;menu.hidden=menu.length<2;
      $('#advice').hidden=!current.facts.care;
      options.showModal();
    };
    $('#materials').onchange=e=>{
      options.close();select.value=e.target.value;
      select.dispatchEvent(new Event('change',{bubbles:true}));sync();
    };
    $('#font').onclick=()=>{large=!large;updateSize();options.close()};
    const display=all=>{
      options.close();showAll=all;answered.clear();preferChat=false;
      mode(false);refreshNote();$('#reader').scrollTop=0;
    };
    $('#begin').onclick=()=>display(false);
    $('#all').onclick=()=>display(true);
    $('#advice').onclick=()=>{options.close();preferChat=false;mode(false);scrollTo('care')};
    $('#new').onclick=()=>{options.close();box.querySelector('#qaNew').click()};
    $('#detach').onclick=()=>{options.close();leave();row.querySelector('button').click()};
    $('#half').onclick=()=>{options.close();half=true;leave();box.classList.remove('max');fit()};
    $('#cover').onclick=()=>{preview(Number($('#cover').dataset.index));gallery.showModal()};
    $('#prev').onclick=()=>preview(viewIndex-1);
    $('#nextPic').onclick=()=>preview(viewIndex+1);
    gallery.onkeydown=e=>{
      if(e.key==='ArrowRight')preview(viewIndex+1);
      if(e.key==='ArrowLeft')preview(viewIndex-1);
    };
    let start;
    $('.viewer').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
    $('.viewer').addEventListener('touchend',e=>{
      if(!start)return;
      const end=e.changedTouches[0],x=end.clientX-start.clientX,y=end.clientY-start.clientY;start=null;
      if(Math.abs(x)>45&&Math.abs(x)>Math.abs(y)*1.4)preview(viewIndex+(x<0?1:-1));
    },{passive:true});
    $('#usePic').onclick=()=>{
      gallery.close();
      const {track,i}=pictures[viewIndex];
      if(track?.isConnected){
        track.scrollTo({left:i*track.clientWidth,behavior:'instant'});
        syncReel(track);context.refresh();sync();
      }
      if(active){answered.add('photo');refreshNote();scrollTo('photo')}
    };
    for(const d of [options,gallery]){
      d.querySelector('.close').onclick=()=>d.close();
      d.addEventListener('keydown',e=>{if(e.key==='Escape')e.stopPropagation()});
      d.addEventListener('click',e=>{
        if(e.target!==d)return;
        const b=d.getBoundingClientRect();
        if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close();
      });
    }
  }
  const observe=new MutationObserver(()=>sync());
  observe.observe(topics,{attributes:true,attributeFilter:['data-item']});
  observe.observe(row.querySelector('img'),{attributes:true,attributeFilter:['src']});
  observe.observe(sheet,{attributes:true,attributeFilter:['data-subject']});
  box.querySelector('#qaMax').addEventListener('click',()=>{
    if(half&&full()){half=false;sync()}
  });
  new MutationObserver(()=>{if(box.hidden)half=false}).observe(box,{attributes:true,attributeFilter:['hidden']});
  box.addEventListener('click',e=>{
    const b=e.target.closest('[data-open]');
    if(!b||!full())return;
    queueMicrotask(()=>{half=false;context.reset();sync()});
  });
  return {sync,leave,reset,showChat,answer};
};
