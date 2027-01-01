// The mobile entry uses short labels. Guidance and recommendations come from
// the same source as library.html, without rendering the desktop catalogue.
const MobileGuide=(()=>{
 'use strict';
 const everyday=[
  ['lesson','공과·성경 공부를 준비할 때'],
  ['doubt','아이의 신앙이 흔들릴 때'],
  ['atheist','믿지 않는 가족이나 친구와 대화할 때'],
  ['wary','교회 이야기를 꺼려 할 때'],
  ['church','교회마다 가르침이 다를 때'],
  ['study','신학을 더 공부하고 싶을 때']
 ];
 const support=[['care','아이가 상처나 위험을 털어놓을 때'],['cult','이단이 의심될 때']];
 const label=id=>[...everyday,...support].find(([k])=>k===id)?.[1];
 let catalog,pending;
 function load(){
  if(catalog)return Promise.resolve(catalog);
  if(!pending)pending=new Promise((resolve,reject)=>{
   const worker=new Worker('guide-data.js?v=1');
   const timer=setTimeout(()=>stop(),12000);
   function stop(rows){
    clearTimeout(timer);worker.terminate();
    if(!rows){reject();return}
    catalog=new Map(rows.map(r=>[r.id,r]));resolve(catalog);
   }
   worker.onmessage=e=>stop(e.data);
   worker.onerror=e=>{e.preventDefault();stop()};
  }).finally(()=>{pending=null});
  return pending;
 }
 const arrow=()=>icon('down',18);
 const helper=()=>`<a class="mg-helper" href="../../guide-lab.html"><img alt="" width="34" height="34" src="../../mere/lantern.svg">자료 도우미에게 묻기${arrow()}</a>`;
 const scenes=[
  ['lesson','공과·성경 공부','성경을 펼쳐 놓고 종이 방주와 무지개 만들기를 준비하는 선생님'],
  ['doubt','아이의 신앙 고민','작은 십자가를 쥐고 선생님을 바라보는 아이'],
  ['atheist','믿지 않는 가족·친구','집에서 차를 마시며 이야기를 나누는 엄마와 딸'],
  ['wary','교회가 불편한 사람','교회 앞에서 초대장을 정중히 사양하는 청년'],
  ['church','교회마다 다른 가르침','서로 다른 모습의 두 교회가 나란히 선 마을'],
  ['study','더 깊은 신학 공부','도서관에서 책을 펼쳐 공부하는 청년'],
  ['care','아이의 상처와 안전','곰 인형을 안은 아이의 말에 귀 기울이는 선생님'],
  ['cult','이단이 의심될 때','낯선 초대장을 받아 살펴보는 청년']
 ];
 const photo=(id,lazy=false)=>`<img class="mg-photo" src="guide-${id}.webp" alt="" width="960" height="556" ${lazy?'loading="lazy"':'fetchpriority="high"'}>`;
 function slide(i){
  const [id]=scenes[i];
  return `<a href="#guide/${id}" class="mg-cover" aria-label="${esc(label(id))} 자료 보기">
    ${photo(id)}
    <span class="mg-shade"></span>
    <span class="mg-caption"><strong>${esc(label(id))}</strong>
     <span>자료 보기 ${arrow()}</span></span>
   </a>
   <span class="mg-byline" aria-hidden="true">AI 상상도</span>
   <span class="mg-index" aria-hidden="true">${i+1} / ${scenes.length}</span>`;
 }
 function announcement(i){
  const [id,,description]=scenes[i];
  return (i+1)+' / '+scenes.length+'. '+label(id)+'. AI 상상도. '+description;
 }
 function overview(){
  const selected=history.state?.guidePhoto;
  const i=Math.max(0,scenes.findIndex(([key])=>key===selected));
  const rows=items=>items.map(([id,short])=>`<a href="#guide/${id}" aria-label="${esc(label(id))}">
   <span class="mg-crop">${photo(id,true)}</span><b>${esc(short)}</b></a>`).join('');
  return `<div class="container narrow mg mg-overview">
   <div class="mg-top"><h1>상황별 자료 길잡이</h1><button type="button" data-back>닫기</button></div>
   <section class="mg-stage" aria-label="사진으로 상황 고르기" aria-roledescription="슬라이드" data-at="${i}">
    <div class="mg-frame" id="mg-frame">${slide(i)}</div>
    <span class="mg-sr" role="status" aria-atomic="true">${esc(announcement(i))}</span>
    <button type="button" class="mg-prev" aria-label="이전 상황" aria-controls="mg-frame">${arrow()}</button>
    <button type="button" class="mg-next" aria-label="다음 상황" aria-controls="mg-frame">${arrow()}</button>
   </section>
   <nav aria-label="사진으로 상황 바로 선택" class="mg-menu">
    <h2>상황별로 찾기</h2>
    <div class="mg-grid">${rows(scenes.slice(0,6))}</div>
    <h2>보호와 상담</h2><div class="mg-grid">${rows(scenes.slice(6))}</div>
   </nav>
   ${helper()}
   <a class="mg-original" href="../../library.html#all">전체 자료실 보기</a>
  </div>`;
 }
 function bindStage(){
  const stage=$('.mg-stage'),frame=$('#mg-frame');
  if(!stage||!frame)return;
  let gesture,preventTap=false;
  function turn(direction){
   const i=(Number(stage.dataset.at)+direction+scenes.length)%scenes.length;
   stage.dataset.at=i;
   const [id]=scenes[i],cover=frame.querySelector('a'),img=cover.querySelector('img');
   // Keep the original touch target mounted until the browser ends the gesture.
   cover.href='#guide/'+id;
   cover.setAttribute('aria-label',label(id)+' 자료 보기');
   cover.querySelector('strong').textContent=label(id);
   img.src='guide-'+id+'.webp';
   frame.querySelector('.mg-index').textContent=(i+1)+' / '+scenes.length;
   stage.querySelector('.mg-sr').textContent=announcement(i);
   if(matchMedia('(prefers-reduced-motion:no-preference)').matches)
    img.animate?.([{opacity:.5},{opacity:1}],{duration:260,easing:'ease-out'});
   try{history.replaceState({...history.state,guidePhoto:scenes[i][0]},'')}catch{}
  }
  for(const [selector,step] of [['.mg-prev',-1],['.mg-next',1]]){
   const button=stage.querySelector(selector);
   let tap,handled=-Infinity;
   button.addEventListener('pointerdown',e=>{
    tap=e.pointerType==='touch'&&e.isPrimary?e.pointerId:null;
    handled=-Infinity;
   });
   button.addEventListener('pointercancel',()=>{tap=null});
   button.addEventListener('pointerup',e=>{
    if(tap!==e.pointerId)return;
    tap=null;handled=performance.now();
    const r=button.getBoundingClientRect();
    if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)turn(step);
   });
   // After a horizontal flick Chrome may omit the next touch click. Handle
   // the release once, retaining native mouse, keyboard and AT activation.
   button.addEventListener('click',e=>{
    if(e.detail&&performance.now()-handled<700)return;
    turn(step);
   });
  }
  stage.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();turn(e.key==='ArrowLeft'?-1:1);
   }
  });
  frame.addEventListener('pointerdown',e=>{
   preventTap=false;
   gesture=e.isPrimary&&e.button===0?{id:e.pointerId,x:e.clientX,y:e.clientY}:null;
  });
  frame.addEventListener('dragstart',e=>e.preventDefault());
  frame.addEventListener('pointercancel',()=>{gesture=null});
  frame.addEventListener('pointerup',e=>{
   if(!gesture||gesture.id!==e.pointerId)return;
   const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
   gesture=null;
   if(Math.abs(dx)>36&&Math.abs(dx)>Math.abs(dy)*1.4){
    preventTap=true;turn(dx>0?-1:1);
   }
  });
  frame.addEventListener('click',e=>{
   if(preventTap&&e.detail){e.preventDefault();e.stopPropagation()}
   preventTap=false;
  },true);
 }
 function resource(item){
  const url=/^https:\/\//i.test(item.url)?item.url:'';
  return `<details class="mg-item" name="mg-reading">
   <summary><span><small>${esc(item.kind)}</small>${esc(item.title)}</span>${arrow()}</summary>
   <div><p class="mg-by">${esc([item.by,item.ages].filter(Boolean).join(' · '))}</p>
    ${item.note?`<p>${esc(item.note)}</p>`:''}
    ${item.care?`<p class="mg-caution">${esc(item.care)}</p>`:''}
    <div class="mg-links">
     ${url?external(url,'원자료 열기 ↗'):''}
     <a href="../../library.html?res=${encodeURIComponent(item.id)}">자료실에서 자세히 보기</a>
    </div>
   </div></details>`;
 }
 function content(s){
  const caution=s.protect.length?`<section class="mg-safety"><h2>보호가 먼저예요</h2>${s.protect.map(t=>`<p>${esc(t).replace(/\b(112|109|1388)\b/g,n=>`<a href="tel:${n}">${n}</a>`)}</p>`).join('')}</section>`:'';
  const extra=s.resources.slice(3);
  return `${caution}<section class="mg-first"><h2>오늘 해 볼 일 하나</h2><p>${esc(s.first)}</p></section>
   <section class="mg-picks"><h2>관련 자료 <span>${s.resources.length}</span></h2>
    ${s.resources.slice(0,3).map(resource).join('')}
    ${extra.length?`<details class="mg-more"><summary>나머지 ${extra.length}개 보기 ${arrow()}</summary>${extra.map(resource).join('')}</details>`:''}
   </section>
   <details class="mg-advice"><summary>이렇게 써 보세요${arrow()}</summary><ul>${s.advice.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></details>
   ${helper()}
   <a class="mg-original" href="../../library.html?sit=${encodeURIComponent(s.id)}">기존 안내와 공유용 글 보기</a>`;
 }
 function fallback(id){
  return `<p>자료를 불러오지 못했어요.</p><a class="btn line" href="../../library.html?sit=${encodeURIComponent(id)}">기존 상황별 안내 열기</a>`;
 }
 function view(id){
  if(!label(id))return overview();
  const current=catalog?.get(id);
  return `<article class="container narrow mg">
   <div class="mg-top mg-return"><button data-back>${arrow()} 상황 목록</button></div>
   <div class="mg-scene">${photo(id)}<span class="mg-shade"></span><span class="mg-byline">AI 상상도</span><h1>${esc(label(id))}</h1></div>
   <div id="mg-detail" data-topic="${id}">${current?content(current):'<p role="status">관련 자료를 찾고 있어요.</p>'}</div>
  </article>`;
 }
 function mount(id){
  if(!label(id))return bindStage();
  if(catalog?.has(id))return;
  const panel=$('#mg-detail');
  load().then(items=>{
   const s=items.get(id);
   if(panel?.isConnected)panel.innerHTML=s?content(s):fallback(id);
  }).catch(()=>{if(panel?.isConnected)panel.innerHTML=fallback(id)});
 }
 return {view,mount};
})();
