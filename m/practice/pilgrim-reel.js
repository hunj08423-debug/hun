'use strict';
// Silent, local playback. Only the current photograph and the outgoing frame
// have object URLs. The reel never fetches a remote photo or transmits a note.
const PilgrimReel=(()=>{
 const pretty=d=>String(d||'').replace(/^(\d{4})-0?(\d+)-0?(\d+)$/,'$1년 $2월 $3일');
 const stamp=i=>`<span class="pp-cut" aria-hidden="true"><img alt="" src="pilgrim-seals.webp" style="left:-${100*(i%4)}%;top:-${100*Math.floor(i/4)}%"></span>`;
 const ornament='<span class="pr-orn" aria-hidden="true">✦</span>';
 const view=(html,kind)=>{
  const el=document.createElement('section');el.className='pr-scene pr-'+kind;el.innerHTML=html;return el;
 };
 async function open(items,finish){
  if(document.querySelector('.pr-film[open]'))return;
  const seq=[...new Set(local.stamps)].reverse().map(id=>items.findIndex(s=>s.id===id)).filter(i=>i>=0);
  if(!seq.length)return;
  const title=local.pilgrimClass||'우리 반',reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const dlg=document.createElement('dialog');
  dlg.className='pr-film';dlg.setAttribute('aria-label','우리 반 순례 추억 상영');
  dlg.innerHTML=`<div class="pr-screen" data-private>
    <div class="pr-stars" aria-hidden="true">${Array.from({length:38},(_,i)=>'<i style="left:'+((i*23+8)%99)+'%;top:'+((i*i*7+17*i+5)%100)+'%;animation-delay:-'+(i%13)*.38+'s"></i>').join('')}</div>
    <header><button class="pr-close" autofocus aria-label="상영 닫기">${icon('close',23)}</button>
     <span>순례 수첩</span><button class="pr-jump" disabled>크레딧 ${icon('down',16)}</button></header>
    <div class="pr-stage"><p role="status">추억을 모으고 있어요</p></div>
    <div class="pr-panel">
     <div class="pr-track" aria-hidden="true"><i></i></div>
     <div class="pr-tools">
      <button class="pr-left" aria-label="이전 장면" disabled>${icon('down',22)}</button>
      <button class="pr-toggle" aria-label="일시 정지" disabled>${icon('pause',24)}</button>
      <button class="pr-right" aria-label="다음 장면" disabled>${icon('down',22)}</button>
      <span class="pr-count"></span>
     </div>
    </div>
   </div>`;
  const q=t=>dlg.querySelector(t),stage=q('.pr-stage'),track=q('.pr-track i'),toggle=q('.pr-toggle'),prev=q('.pr-left'),next=q('.pr-right'),jump=q('.pr-jump');
  const slides=[],rows=[],urls=new Set();
  let index=-1,version=0,elapsed=0,running=!reduce,loading=true,frame=0,previous=0,duration=0,current=null,credit=-1,count=0;
  function release(el){
   if(!el)return;
   if(el.photo){URL.revokeObjectURL(el.photo);urls.delete(el.photo)}
   el.remove();
  }
  const close=()=>dlg.close();
  function hidden(){if(document.hidden&&running)play(false)}
  q('.pr-close').onclick=close;
  window.addEventListener('popstate',close,{once:true});
  document.addEventListener('visibilitychange',hidden);
  dlg.onclose=()=>{
   version++;cancelAnimationFrame(frame);
   window.removeEventListener('popstate',close);
   document.removeEventListener('visibilitychange',hidden);
   urls.forEach(u=>URL.revokeObjectURL(u));urls.clear();dlg.remove();
  };
  document.body.append(dlg);dlg.showModal();
  let unavailable=false;
  for(const i of seq){
   const s=items[i];let page;
   if(!unavailable)try{page=await PilgrimBook.fetchPage(s.id)}catch{unavailable=true}
   if(!dlg.open)return;
   const row={s,i,n:rows.length+1,day:pretty(page?.day||local.stampDates?.[s.id]),text:page?.text||'',photos:page?.photos?.length||0};
   rows.push(row);count+=row.photos;
  }
  const full=rows.length===items.length;
  const visits=rows.filter(r=>r.s.type==='place').length;
  const summary='활동 '+(rows.length-visits)+'개 · 탐방 '+visits+'곳';
  slides.push({kind:'intro',ms:3350});
  for(const r of rows){
   if(r.photos)for(let k=0;k<r.photos;k++)slides.push({kind:'memory',r,k,ms:5200+Math.min(5600,r.text.length*85)});
   else if(r.text||r.n===1||r.n===rows.length||r.n%4===0)slides.push({kind:'medal',r,ms:3600+Math.min(6100,r.text.length*95)});
  }
  credit=slides.length;
  slides.push({kind:'credits'},{kind:'final',ms:3350});
  function compose(slide){
   const {kind,r,k}=slide;
   if(kind==='intro'||kind==='final'){
    const intro=kind==='intro';
    const visual=intro?'<div class="pr-hill"><img alt="" src="pilgrim-cover.webp"></div>':
     '<div class="pr-night" aria-hidden="true"><canvas width="1200" height="936"></canvas>'+
     rows.map((row,j)=>{
      const t=(j+.5)/rows.length;
      return '<i style="left:'+(9+71*t)+'%;top:'+(58-30*Math.sin(t*Math.PI)+8*Math.sin(t*6.28))+'%;animation-delay:'+(j*.094)+'s">✦</i>';
     }).join('')+'</div>';
    const titleScene=view(`${visual}
     <div class="pr-title">${ornament}
      <p>${esc(title)} · ${intro?'순례의 기록':full?'순례 완주':'순례 수첩'}</p>
      <h2>${intro?'함께 걸어온 길':full?'열여섯 개의 빛':rows.length+'개의 도장'}</h2>
      <small>${intro?summary+(count?' · 사진 '+count+'장':''):esc(title)+'의 '+(full?'장미창이 완성됐어요':'다음 이야기를 기다리며')}</small>
      ${unavailable&&intro?'<small>이 기기의 사진을 읽을 수 없어 도장만 보여 드려요.</small>':''}
     </div>`,kind);
    if(!intro)PilgrimWindow.night(titleScene.querySelector('canvas'));
    return titleScene;
   }
   if(kind==='credits'){
    return view(`<div class="pr-viewport"><div class="pr-strip">
      ${ornament}<h2>${esc(title)}의 발자취</h2>
      ${rows.map(t=>`<div class="pr-line"><div>${stamp(t.i)}</div><div>
      <small>${t.n}번째 도장${t.day?' · '+esc(t.day):''}</small>
      <b>${esc(t.s.name)}</b></div></div>`).join('')}
      ${ornament}<h3>함께한 사람들</h3><p>${esc(title)} 친구들과 선생님들</p>
     </div></div>`,kind);
   }
   const withPhoto=kind==='memory';
   const heading=[r.day,r.photos>1?(k+1)+' / '+r.photos:''].filter(Boolean).join(' · ');
   return view(`<div class="pr-shot">
    ${withPhoto?'<img class="pr-photo" alt="직접 남긴 사진">':'<div class="pr-coin">'+stamp(r.i)+'</div>'}
    </div><div class="pr-caption">
     <p>${esc(heading)||r.n+'번째 도장'}</p>
     <h2>${esc(r.s.name)}</h2>
     ${r.text?'<blockquote>'+esc(r.text)+'</blockquote>':''}
     ${ornament}
    </div>`,kind);
  }
  function controls(){
   const end=index===slides.length-1;
   prev.disabled=index<=0;next.disabled=toggle.disabled=false;
   jump.disabled=false;
   jump.textContent=index<credit?'크레딧 보기':finish?'장미창 보기':'상영 마치기';
   next.setAttribute('aria-label',end?(finish?'장미창 보기':'상영 마치기'):'다음 장면');
   q('.pr-count').textContent=(index+1)+' / '+slides.length;
   toggle.setAttribute('aria-label',end&&!running&&!finish?'처음부터 다시 보기':running?'일시 정지':'재생');
   toggle.innerHTML=icon(end&&!running&&!finish?'refresh':running?'pause':'play',24);
   dlg.classList.toggle('pr-paused',!running);
  }
  function paint(){
   const v=Math.min(1,elapsed/duration);
   track.style.transform='scaleX('+((index+v)/slides.length)+')';
   if(index===credit&&!reduce){
    const strip=current.querySelector('.pr-strip'),vp=current.querySelector('.pr-viewport');
    strip.style.transform='translateY('+(-v*Math.max(0,strip.offsetHeight-vp.clientHeight))+'px)';
   }
  }
  function endFilm(){
   if(!dlg.open)return;
   close();if(finish)finish();
  }
  function tick(now){
   if(!running||!dlg.open||loading)return;
   elapsed+=previous?Math.min(150,now-previous):0;previous=now;
   paint();
   if(elapsed>=duration){
    if(index<slides.length-1)show(index+1);
    else if(finish)endFilm();else play(false);
   }else frame=requestAnimationFrame(tick);
  }
  function play(value){
   cancelAnimationFrame(frame);previous=0;running=value;
   if(index<0)return;
   controls();
   if(value&&!loading)frame=requestAnimationFrame(tick);
  }
  async function show(i){
   if(i<0||!dlg.open)return;
   if(i>=slides.length){endFilm();return}
   const n=++version,slide=slides[i];
   cancelAnimationFrame(frame);loading=true;
   const el=compose(slide);
   if(slide.kind==='memory'){
    try{
     const page=await PilgrimBook.fetchPage(slide.r.s.id);
     if(n!==version||!dlg.open)return;
     const pic=el.querySelector('.pr-photo');
     el.photo=URL.createObjectURL(page.photos[slide.k]);urls.add(el.photo);
     pic.src=el.photo;await pic.decode();
     const wash=new Image();wash.alt='';wash.className='pr-wash';wash.src=el.photo;el.prepend(wash);
    }catch{
     el.querySelector('.pr-shot').innerHTML='<div class="pr-coin">'+stamp(slide.r.i)+'</div><small>사진을 열지 못했어요.</small>';
    }
   }
   if(n!==version||!dlg.open){release(el);return}
   const old=current;current=el;index=i;previous=elapsed=0;loading=false;
   stage.querySelector('[role=status]')?.remove();
   if(old){old.setAttribute('aria-hidden','true');old.classList.add('pr-out');if(reduce)release(old);else setTimeout(()=>release(old),720)}
   stage.append(el);
   duration=slide.ms||Math.max(8000,el.querySelector('.pr-strip').offsetHeight*25);
   if(reduce&&i===credit)running=false;
   if(document.hidden)running=false;
   paint();play(running);
  }
  toggle.onclick=()=>{if(index===slides.length-1&&!running&&!finish){running=true;show(0)}else play(!running)};
  prev.onclick=()=>show(index-1);next.onclick=()=>show(index+1);
  jump.onclick=()=>index<credit?show(credit):endFilm();
  dlg.onkeydown=e=>{
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();show(index+(e.key==='ArrowRight'?1:-1))}
  };
  let start;
  stage.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  stage.addEventListener('touchend',e=>{
   if(!start||e.touches.length)return;
   const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
   if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)show(index+(dx<0?1:-1));
   start=null;
  });
  await show(0);
 }
 return {open};
})();
