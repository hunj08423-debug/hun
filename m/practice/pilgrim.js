'use strict';
// The position of an illustration in the sheet is fixed, even if the activity list changes.
const Pilgrim=(()=>{
 const landscape='pilgrim-cover.webp',sheet='pilgrim-seals.webp';
 const chapters=['대림절과 성탄절','사순절과 부활절','교회와 이웃','함께 다녀온 곳'];
 const memories={
  'm-wreath':'초를 하나씩 켜며 함께 성탄을 기다렸어요.',
  'm-christingle':'오렌지 위에 작은 촛불을 밝혔어요.',
  'm-dawn':'성탄 새벽, 이웃에게 노래로 인사했어요.',
  'm-livenativity':'양과 구유를 보며 첫 성탄을 떠올렸어요.',
  'm-lentbox':'조금씩 아낀 것을 모아 이웃과 나눴어요.',
  'm-alleluia':'묻어 두었던 할렐루야를 다시 꺼냈어요.',
  'm-eggs':'달걀을 톡 부딪치며 부활을 축하했어요.',
  'm-sunrise':'함께 아침 해를 보며 부활을 기뻐했어요.',
  'm-tongues':'같은 말씀을 여러 언어로 읽어 봤어요.',
  'm-birthday':'우리 반이 함께 교회의 생일을 축하했어요.',
  'm-martin':'망토를 나눈 마르티노의 이야기를 만났어요.',
  'm-thanks':'한 해 동안 거둔 것을 함께 기뻐했어요.',
  'p-ganghwa':'기와지붕을 얹은 한옥 성당에 다녀왔어요.',
  'p-yanghwajin':'한국에 온 선교사들이 잠든 언덕을 걸었어요.',
  'p-cheongna':'사과나무 이야기가 깃든 청라언덕을 걸었어요.',
  'p-kwon':'권정생 선생님이 살던 마을을 찾아갔어요.'
 };
 const ids=Object.keys(memories);
 const entry=id=>S.stamps.find(s=>s.id===id);
 const has=s=>local.stamps.includes(s.id);
 const count=()=>S.stamps.filter(has).length;
 const chapter=s=>{const i=ids.indexOf(s.id);return i<0?chapters.length:Math.floor(i/4)};
 const groups=()=>[...chapters,'다른 발걸음'].map((name,i)=>({name,list:S.stamps.filter(s=>chapter(s)===i)})).filter(g=>g.list.length);
 const ordinal=s=>local.stamps.filter(id=>entry(id)).reverse().indexOf(s.id)+1;
 const stamped=s=>local.stampDates?.[s.id]||'';
 const date=s=>stamped(s).replaceAll('-','. ');
 const heading=s=>ordinal(s)===1?'첫 도장':ordinal(s)+'번째 도장';
 const total=()=>S.stamps.length;
 function art(s){
  const n=ids.indexOf(s.id);
  return n<0?icon('stamp',42):`<span class="pp-cut" aria-hidden="true"><img alt="" src="${sheet}" style="left:-${(n%4)*100}%;top:-${Math.floor(n/4)*100}%"></span>`;
 }
 function status(){
  const n=count(),visits=S.stamps.filter(s=>s.type==='place'&&has(s)).length;
  const line=n===total()?'우리 반 순례 완주':n?'활동 '+(n-visits)+'개 · 탐방 '+visits+'곳':'첫 도장을 찍어 보세요';
  return `<div class="pp-stats"><strong>${line}</strong><span id="tally"><b>${n}</b> / ${total()}</span></div>
  <div class="pp-route" aria-hidden="true">${S.stamps.map((_,i)=>'<i'+(i<n?' class="lit"':'')+'></i>').join('')}</div>`;
 }
 function tile(s){
  const done=has(s),note=done?date(s)||heading(s):'';
  return `<div class="pp-tile">
   <button type="button" data-stamp="${esc(s.id)}" aria-pressed="${done}" aria-haspopup="dialog" aria-label="${esc(s.name)} · ${done?esc(note)+' 기념 카드 보기':'도장 찍기'}">
    <span class="pp-seal">${art(s)}<span class="pp-sign">${icon(done?'check':'plus',16)}</span></span>
   </button>
   <a href="#${s.type==='make'?'event':'place'}/${esc(s.target)}">${esc(s.name)}${icon('down',15)}</a>
   ${note?`<small>${esc(note)}</small>`:''}
  </div>`;
 }
 function subtotal(group){
  const n=group.list.filter(has).length;
  return n===group.list.length?`<b class="pp-achieved">${icon('check',16)}완성</b>`:`<span>${n} / ${group.list.length}</span>`;
 }
 function hint(){
  return count()===total()?'모든 도장을 모았어요. 수첩을 그림으로 저장해 보세요.':'마친 활동이나 다녀온 곳의 그림을 눌러 보세요.';
 }
 function view(){
  return `<article class="container narrow passport">
   <div class="pp-nav"><a href="#notes" class="note-home">${icon('down',18)}내 노트</a>
    <button data-album-save>${icon('save',18)}수첩 저장</button></div>
   <div class="pp-cover">
    <div class="pp-scene"><img alt="" src="${landscape}">
     <h1><span>우리 반</span> 순례 수첩</h1>
    </div>
    <div class="pp-meter" aria-live="polite" aria-atomic="true">${status()}</div>
   </div>
   <p class="pp-hint">${hint()}</p>
   ${groups().map(g=>`<section class="pp-part">
    <header><h2>${esc(g.name)}</h2><div>${subtotal(g)}</div></header>
    <div class="stamps">${g.list.map(tile).join('')}</div>
   </section>`).join('')}
   <div class="pp-bottom"><p>도장은 이 브라우저에만 남아요.<br>찍은 도장을 누르면 기념 카드를 저장하거나 도장을 취소할 수 있어요.</p>
    <button class="btn line" data-print>수첩 인쇄하기</button></div>
  </article>`;
 }
 function update(s,done){
  if(done){
   local.stamps.unshift(s.id);
   (local.stampDates??={})[s.id]=dateKey();
  }else{
   local.stamps=local.stamps.filter(id=>id!==s.id);
   if(local.stampDates)delete local.stampDates[s.id];
  }
  const ok=persist();
  const button=document.querySelector('[data-stamp="'+s.id+'"]');
  if(button?.closest('.pp-tile')){
   const box=button.closest('.pp-part'),g=groups().find(group=>group.list.includes(s));
   button.closest('.pp-tile').outerHTML=tile(s);
   box.querySelector('header div').innerHTML=subtotal(g);
   $('.pp-meter').innerHTML=status();
   $('.pp-hint').textContent=hint();
  }else if(button)button.outerHTML=stampButton(s.id);
  document.querySelector('[data-stamp="'+s.id+'"]')?.focus({preventScroll:true});
  return ok;
 }
 function press(button){
  const s=entry(button.dataset.stamp);
  if(!s)return;
  const fresh=!has(s);
  if(!fresh&&!button.closest('.passport')){
   toast(update(s,false)?'도장을 취소했어요.':'저장 공간이 부족해 변경을 저장하지 못했어요.');return;
  }
  const ok=!fresh||update(s,true);
  card(s,fresh,ok);
 }
 function card(s,fresh,ok){
  const part=groups().find(g=>g.list.includes(s));
  const full=total()===count(),achieved=part.list.every(has);
  const award=full?'우리 반 순례 완주':achieved?part.name+' 완성':'우리 반의 '+heading(s);
  const dlg=document.createElement('dialog');
  dlg.className='pp-dialog'+(fresh?' pp-fresh':'');
  dlg.setAttribute('aria-labelledby','pp-award');dlg.setAttribute('aria-describedby','pp-name');
  dlg.innerHTML=`<div class="pp-paper">
   <button class="icon-btn pp-x" aria-label="닫기" autofocus>${icon('close',24)}</button>
   <div class="pp-card-top">우리 반 순례 수첩</div>
   <h2 id="pp-award">${esc(award)}</h2>
   <div class="pp-medal">${art(s)}<i></i><i></i><i></i><i></i></div>
   <h3 id="pp-name">${esc(s.name)}</h3>
   <p>${esc(memories[s.id])}</p>
   <div class="pp-when">${esc(achieved?heading(s):part.name)}${date(s)?' <span>'+esc(date(s))+'</span>':''}</div>
   <div class="pp-error" role="status">${ok?'':'이 기기에 저장하지 못했어요. 카드를 따로 저장해 주세요.'}</div>
   <button class="btn pp-keep">${icon('save',20)}기념 카드 저장</button>
   <button class="pp-undo">도장 취소</button>
  </div>`;
  document.body.append(dlg);
  const close=()=>dlg.close();
  dlg.querySelector('.pp-x').onclick=close;
  dlg.onclick=e=>{if(e.target===dlg)close()};
  dlg.querySelector('.pp-undo').onclick=()=>{
   close();
   toast(update(s,false)?'도장을 취소했어요.':'저장 공간이 부족해 변경을 저장하지 못했어요.');
  };
  dlg.querySelector('.pp-keep').onclick=e=>save(e.currentTarget,s);
  window.addEventListener('popstate',close,{once:true});
  dlg.addEventListener('close',()=>{window.removeEventListener('popstate',close);dlg.remove()},{once:true});
  dlg.showModal();
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('[data-album-save]');
  if(button)save(button);
 });

 // A self-contained keepsake. Only the two same-origin illustrations are drawn.
 async function image(src){
  const img=new Image();img.src=src;await img.decode();return img;
 }
 async function keepsake(s){
  const [crest,scene]=await Promise.all([image(sheet),image(landscape),document.fonts.ready]);
  const parts=groups(),w=1200,h=s?1590:685+parts.length*422;
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const c=canvas.getContext('2d'),green='#163f32',gold='#9a5d20',ivory='#fff9e9';
  function rect(x,y,width,height,color){c.fillStyle=color;c.fillRect(x,y,width,height)}
  function label(text,x,y,px,width,color=green,serif=false,align='center'){
   c.fillStyle=color;c.textAlign=align;
   do{c.font='700 '+px+'px '+(serif?'MaruBuri,serif':'"Note Sans KR",sans-serif');px--}while(c.measureText(text).width>width&&px>20);
   c.fillText(text,x,y,width);
  }
  function badge(item,x,y,size){
   const i=ids.indexOf(item.id),a=crest.naturalWidth/4;
   if(i<0)return;
   c.save();c.beginPath();c.arc(x,y,size*.482,0,2*Math.PI);c.clip();
   c.globalAlpha=has(item)?1:.17;
   c.drawImage(crest,a*(i%4),a*Math.floor(i/4),a,a,x-size/2,y-size/2,size,size);
   c.restore();
  }
  rect(0,0,w,h,ivory);
  if(s){
   c.drawImage(scene,0,h-480,w,480);
   const wash=c.createLinearGradient(0,h-480,0,h-332);
   wash.addColorStop(0,ivory);wash.addColorStop(1,'#fff9e900');
   rect(0,h-480,w,148,wash);
   label('우리 반 순례 수첩',600,132,41,1000,gold,true);
   rect(494,168,212,3,'#cfac69');
   const done=ordinal(s)===total();
   label(done?'우리 반 순례 완주':heading(s),600,286,86,990,green,true);
   badge(s,600,582,494);
   label(s.name,600,933,64,1040,green,true);
   label(memories[s.id]||'',600,1023,43,1030);
   label([chapters[chapter(s)],date(s)].filter(Boolean).join('   ·   '),600,1104,35,980,gold);
  }else{
   c.drawImage(scene,0,0,w,480);
   label('우리 반',110,155,49,400,green,true,'left');
   label('순례 수첩',102,270,102,508,green,true,'left');
   rect(0,480,w,85,green);
   label(count()===total()?'우리 반 순례 완주':'우리 반이 모은 도장',78,537,35,700,ivory,false,'left');
   label(count()+' / '+total(),1120,537,40,300,'#ffda85',false,'right');
   parts.forEach((g,i)=>{
    const y=645+i*422;
    label(g.name,75,y,41,800,green,true,'left');
    label(g.list.every(has)?'완성':g.list.filter(has).length+' / '+g.list.length,1120,y,33,150,gold,false,'right');
    rect(75,y+24,1050,2,'#d5c897');
    g.list.forEach((a,j)=>{
     const x=205+263*j;
     badge(a,x,y+134,182);
     const words=a.name.split(' '),lines=[''];
     c.font='700 28px "Note Sans KR",sans-serif';
     for(const word of words){
      const line=(lines.at(-1)+' '+word).trim();
      if(c.measureText(line).width>243&&lines.length===1)lines.push(word);else lines[lines.length-1]=line;
     }
     lines.forEach((t,k)=>label(t,x,y+261+36*k,28,245));
     if(has(a))label(date(a)||heading(a),x,y+337,25,240,gold);
    });
   });
  }
  for(const [margin,thick,color] of [[9,18,green],[29,3,'#bd923e'],[36,2,'#bd923e']]){
   c.strokeStyle=color;c.lineWidth=thick;c.strokeRect(margin,margin,w-margin*2,h-margin*2);
  }
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('PNG')),'image/png'));
 }
 async function save(button,s){
  if(button.disabled)return;
  button.disabled=true;
  const feedback=button.closest('.pp-dialog')?.querySelector('.pp-error');
  try{
   const file=await keepsake(s);
   const url=URL.createObjectURL(file),a=document.createElement('a');
   a.download='우리 반 순례 수첩'+(s?' - '+s.name:'')+'.png';a.href=url;
   document.body.append(a);a.click();a.remove();
   setTimeout(()=>URL.revokeObjectURL(url),60000);
  }catch{
   const msg='그림을 불러오지 못했어요. 연결을 확인하고 다시 시도해 주세요.';
   if(feedback)feedback.textContent=msg;else toast(msg);
  }finally{button.disabled=false}
 }
 return {view,count,press};
})();
