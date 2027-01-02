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
 const entry=id=>Trail.entry(id)||S.stamps.find(s=>s.id===id);
 const panes=()=>[...S.stamps.filter(x=>x.type==='make'),...Trail.slots()];
 const has=s=>local.stamps.includes(s.id);
 const count=()=>panes().filter(has).length;
 const chapter=s=>{if(s.type==='place')return 3;const i=ids.indexOf(s.id);return i<0?chapters.length:Math.floor(i/4)};
 const groups=()=>[...chapters,'다른 발걸음'].map((name,i)=>({name,list:panes().filter(s=>chapter(s)===i)})).filter(g=>g.list.length);
 const ordinal=s=>[...new Set(local.stamps)].filter(id=>entry(id)).reverse().indexOf(s.id)+1;
 const stamped=s=>local.stampDates?.[s.id]||'';
 const date=s=>stamped(s).replaceAll('-','. ');
 const heading=s=>ordinal(s)===1?'첫 도장':ordinal(s)+'번째 도장';
 const total=()=>S.stamps.length;
 function art(s){
  const n=ids.indexOf(s.id);
  return n<0?Trail.art(s):`<span class="pp-cut" aria-hidden="true"><img alt="" src="${sheet}" style="left:-${(n%4)*100}%;top:-${Math.floor(n/4)*100}%"></span>`;
 }
 function status(){
  const n=count(),visits=panes().filter(s=>s.type==='place'&&has(s)).length;
  const line=n===total()?'우리 반 순례 완주':n?'활동 '+(n-visits)+'개 · 탐방 '+visits+'곳':'첫 도장을 찍어 보세요';
  return `<div class="pp-stats"><strong>${line}</strong><span id="tally"><b>${n}</b> / ${total()}</span></div>
  <div class="pp-route" aria-hidden="true">${S.stamps.map((_,i)=>'<i'+(i<n?' class="lit"':'')+'></i>').join('')}</div>`;
 }
 function tile(s){
  const done=has(s),note=done?date(s)||heading(s):'';
  if(s.slot)return '<div class="pp-tile"><button type="button" data-trail aria-haspopup="dialog" aria-label="'+s.name+' 장소 고르기"><span class="pp-seal">'+art(s)+'<span class="pp-sign">'+icon('plus',16)+'</span></span></button><button data-trail>'+s.name+'</button></div>';
  return `<div class="pp-tile">
   <button type="button" data-stamp="${esc(s.id)}" aria-pressed="${done}" aria-haspopup="dialog" aria-label="${esc(s.name)} · ${done?esc(note)+' 기념 카드 보기':(s.type==='place'?'탐방 확인':'담당자 확인')}">
    <span class="pp-seal">${art(s)}<span class="pp-sign">${icon(done?'check':'plus',16)}</span></span>
   </button>
   ${s.type==='place'?'<button data-stamp="'+s.id+'">'+esc(s.name)+'</button>':'<a href="#event/'+esc(s.target)+'">'+esc(s.name)+icon('down',15)+'</a>'}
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
 const order=()=>{const visible=panes().map(s=>s.id);return [...new Set(local.stamps)].map(id=>visible.indexOf(id)).filter(i=>i>=0).reverse()};
 const title=()=>local.pilgrimClass||'우리 반';
 const recorded=new Set();
 let selected='';
 function goal(){
  const n=count(),stars=Math.floor(n/4);
  return n===total()?'모든 별이 빛나요':n===0?'도장 4개를 모으면 첫 별이 켜져요':stars===0?'도장 '+(4-n)+'개 더 모으면 첫 별이 켜져요':'다음 별까지 도장 '+(4-n%4)+'개';
 }
 function progress(){
  return `<div class="pw-head"><h1>우리 반 순례 수첩</h1><span id="tally"><b>${count()}</b> / ${total()}</span></div>
  <div class="pw-ranks" aria-label="별 ${Math.floor(count()/4)}개">${Array.from({length:4},(_,i)=>`<span class="${count()>=4*i+4?'won':''}">${[0,1,2,3].map(j=>'<i class="'+(i*4+j<count()?'lit':'')+'"></i>').join('')}${icon('star',17)}</span>`).join('')}</div>`;
 }
 function highlight(){
  const s=entry(selected);
  if(count()===total())return `<div class="pw-win"><button class="btn line" data-rose>${icon('star',20)}장미창 보기</button><button class="btn" data-reel>${icon('play',18)}엔딩 보기</button></div>`;
  if(!s||has(s))return '';
  if(s.custom&&!s.slot)return '<b>'+esc(s.name)+'</b><button data-stamp="'+s.id+'" class="btn">보물찾기</button>';
  if(s.slot)return '<strong>'+s.name+'</strong><button data-trail class="btn">지역 고르기</button>';
  const visit=s.type==='place';
  return `<a href="#${visit?'place':'event'}/${esc(s.target)}"><small>${visit?'탐방':'활동'} 안내 ${icon('down',16)}</small><b>${esc(s.name)}</b></a>
   <button type="button" data-stamp="${esc(s.id)}" class="btn" aria-label="${esc(s.name)} 확인하기">${icon('stamp',19)}${visit?'탐방 확인':'담당자 확인'}</button>`;
 }
 function view(){
  const list=history.state?.stampList===true;
  selected=history.state?.stampPick;
  if(!panes().includes(entry(selected))||has(entry(selected)))selected=panes().find(x=>!has(x))?.id||'';
  return `<article class="container narrow passport${list?' is-list':''}">
   <div class="pp-nav"><a href="#notes" class="note-home">${icon('down',18)}내 노트</a>
    <button data-pw-switch>${list?icon('star',18)+'장미창':icon('menu',18)+'목록'}</button>
    <button data-album-save>${icon('save',18)}수첩 저장</button></div>
   <div class="pp-cover">
    <div class="pp-scene"><img alt="" src="${landscape}">
     <h1><span>우리 반</span> 순례 수첩</h1>
    </div>
    <div class="pp-meter">${status().replace('id="tally"','class="pp-tally"')}</div>
   </div>
   <div class="pw-game">
    <div class="pw-sky">
     <div class="pw-progress" aria-live="polite">${progress()}</div>
     <div class="pw-wheel"><canvas width="960" height="960" aria-hidden="true"></canvas>
      ${panes().map((s,i)=>`<button style="${PilgrimWindow.position(i)}" class="pw-pane" data-pane="${s.id}" type="button">
        ${art(s)}<span class="pw-dot">${icon('check',13)}</span></button>`).join('')}
      <span class="pw-center" aria-hidden="true"></span>
     </div>
     <div class="pw-goal">${goal()}</div>
    </div>
    <div class="pw-task" aria-live="polite">${highlight()}</div>
   </div>
   ${Trail.launch()}
   <button type="button" class="pr-ticket" hidden data-reel>
    <span class="pr-ticket-art">${icon('play',20)}</span>
    <span><b></b><small>이 기기의 사진과 글을 함께 봐요</small></span>${icon('down',19)}
   </button>
   <p class="pp-hint">${list?hint():'그림을 골라 도장을 찍고, 빛나는 도장을 눌러 추억을 남겨 보세요.'}</p>
   <div class="pp-list">${groups().map(g=>`<section class="pp-part">
    <header><h2>${esc(g.name)}</h2><div>${subtotal(g)}</div></header>
    <div class="stamps">${g.list.map(tile).join('')}</div>
   </section>`).join('')}</div>
   <div class="pp-bottom"><p>사진과 글은 이 브라우저에만 남아요.<br>수첩 저장에서 사진이 담긴 추억책을 내려받으세요.</p>
    <button class="btn line" data-print>수첩 인쇄하기</button></div>
  </article>`;
 }
 function remember(){
  try{history.replaceState({...history.state,stampList:$('.passport').classList.contains('is-list'),stampPick:selected},'')}catch{}
 }
 function mark(root){
  for(const b of root.querySelectorAll('[data-pane]')){
   const s=entry(b.dataset.pane),done=has(s),attached=done&&recorded.has(s.id);
   b.classList.toggle('lit',done);b.classList.toggle('picked',s.id===selected&&!done);
   b.setAttribute('aria-pressed',String(s.id===selected&&!done));
   b.setAttribute('aria-label',s.name+(done?(attached?' · 추억 보기':' · 도장 보기'):' · 선택'));
   b.querySelector('.pw-dot').innerHTML=icon(attached?'camera':'check',13);
  }
 }
 function refresh(root){
  mark(root);
  root.querySelector('.pw-task').innerHTML=highlight();
  root.querySelector('.pw-progress').innerHTML=progress();
  root.querySelector('.pw-goal').textContent=goal();
  root.querySelector('.pr-ticket').hidden=!count()||(!root.classList.contains('is-list')&&count()===total());
  root.querySelector('.pr-ticket b').textContent=count()===total()?'우리 반 엔딩 보기':'지금까지의 추억 보기';
  root.querySelector('.pp-hint').textContent=root.classList.contains('is-list')?hint():count()===total()?'빛나는 도장을 누르면 그날의 추억이 열려요.':count()?'빛나는 도장을 눌러 사진과 한 줄을 남겨 보세요.':'마친 활동이나 다녀온 곳을 고른 뒤 확인해 주세요.';
  PilgrimWindow.paintBoard(root.querySelector('canvas'),count());
 }
 function mount(){
  const root=$('.passport');
  refresh(root);
  PilgrimBook.keys().then(keys=>{
   if(!root.isConnected)return;
   recorded.clear();keys.forEach(k=>recorded.add(k));mark(root)
  }).catch(()=>{});
  root.querySelector('[data-pw-switch]').onclick=e=>{
   const list=root.classList.toggle('is-list');
   e.currentTarget.innerHTML=list?icon('star',18)+'장미창':icon('menu',18)+'목록';
   remember();refresh(root);
  };
  root.querySelector('.pw-wheel').onclick=e=>{
   const b=e.target.closest('[data-pane]');if(!b)return;
   const s=entry(b.dataset.pane);
   if(s.slot){Trail.open();return}
   if(s.type==='place'&&!has(s)){press(root.querySelector('.pp-tile [data-stamp="'+s.id+'"]'));return}
   if(has(s)){card(s,false,true);return}
   selected=s.id;remember();mark(root);
   const task=$('.pw-task');task.innerHTML=highlight();
   const edge=innerHeight-$('#dock').getBoundingClientRect().height;
   if(task.getBoundingClientRect().bottom>edge)task.scrollIntoView({block:'end',behavior:'instant'});
  };
 }
 function win(last){
  PilgrimWindow.play(panes(),order(),s=>card(s,false,true),last);
 }
 // Carry a spark from the chosen pane to its segment, or into a new star.
 function spark(root,pane){
  if(root.classList.contains('is-list')||!pane.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const sky=root.querySelector('.pw-sky'),origin=sky.getBoundingClientRect(),from=pane.getBoundingClientRect();
  const n=count(),star=n%4===0;
  const end=root.querySelectorAll('.pw-ranks i')[n-1].getBoundingClientRect();
  const wheel=root.querySelector('.pw-wheel').getBoundingClientRect();
  const a=(n/4-1)*Math.PI/2;
  const dx=(star?wheel.x+wheel.width*(.5+Math.sin(a)*178/960):end.x+end.width/2)-from.x-from.width/2;
  const dy=(star?wheel.y+wheel.width*(.5-Math.cos(a)*178/960):end.y)-from.y-from.height/2;
  for(let i=0;i<7;i++){
   const el=document.createElement('i');el.className='pw-spark';
   el.style.left=from.x-origin.x+from.width/2+'px';el.style.top=from.y-origin.y+from.height/2+'px';
   sky.append(el);
   const frames=Array.from({length:17},(_,j)=>{
    const f=j/16,arc=Math.sin(f*Math.PI),size=(i===0?1:.48-i*.048)*(star?1.35:1);
    return {transform:'translate('+(dx*f+(dx>0?-36:36)*arc)+'px,'+(dy*f-27*arc)+'px) scale('+size*(.5+arc)+')',opacity:Math.min(1,arc*5)};
   });
   el.animate(frames,{duration:star?580:350,delay:65+i*13,easing:'ease-in-out'}).onfinish=()=>el.remove();
  }
 }
 function refreshChanged(s,done){
  let root=$('.passport');
  if(!root)return;
  if(s.type==='place'){
   remember();root.outerHTML=view();mount();root=$('.passport');
   StampAtlas.sync(s.id,done);
   const pane=root.querySelector('[data-pane="'+s.id+'"]');
   if(!done||!pane||root.classList.contains('is-list')){root.querySelector('[data-trail]').focus({preventScroll:true});return}
  }
  const b=root.querySelector('.pp-tile [data-stamp="'+s.id+'"]');
  const box=b.closest('.pp-part'),g=groups().find(group=>group.list.includes(s));
  b.closest('.pp-tile').outerHTML=tile(s);
  box.querySelector('header div').innerHTML=subtotal(g);
  $('.pp-meter').innerHTML=status().replace('id="tally"','class="pp-tally"');
  selected=done?panes().find(x=>!has(x))?.id||'':s.id;
  remember();refresh(root);
  const pane=root.querySelector('[data-pane="'+s.id+'"]');
  (root.classList.contains('is-list')?root.querySelector('.pp-tile [data-stamp="'+s.id+'"]'):pane).focus({preventScroll:true});
  if(done){
   spark(root,pane);
   pane.classList.add('new-light');
   setTimeout(()=>pane.classList.remove('new-light'),1000);
   if(count()%4===0){
    root.querySelector('.pw-center').classList.add('burst');
    setTimeout(()=>root.querySelector('.pw-center').classList.remove('burst'),1300);
   }
  }
 }

 function update(s,done,proof){
  if(done){
   local.stamps.unshift(s.id);
   (local.stampDates??={})[s.id]=proof.day;
   (local.stampChecks??={})[s.id]=proof.method;
   if(s.type==='place')Trail.record(s,proof);
  }else{
   local.stamps=local.stamps.filter(id=>id!==s.id);
   if(local.stampDates)delete local.stampDates[s.id];
   if(local.stampChecks)delete local.stampChecks[s.id];
  }
  const ok=persist();
  if($('.passport'))refreshChanged(s,done);
  else {
   const selector='[data-stamp="'+s.id+'"]',b=document.querySelector(selector);
   if(b){b.outerHTML=stampButton(s.id);document.querySelector(selector)?.focus({preventScroll:true})}
  }
  return ok;
 }
 async function press(button){
  const s=entry(button.dataset.stamp);
  if(!s||s.slot)return;
  const fresh=!has(s);
  const proof=fresh?await VisitProof.ask(s):null;
  if(proof?.plan){
   button.closest('.nt-map')?.close();
   if($('.passport')){remember();$('.passport').outerHTML=view();mount();$('.nt-launch')?.focus({preventScroll:true})}
   StampAtlas.sync(s.id,false);
   toast(proof.plan);
   return;
  }
  if(fresh&&(!proof||!button.isConnected||has(s)))return;
  const before=count();
  const oldAtlas=fresh&&s.type==='place'?StampGold.state():null;
  button.closest('.nt-map')?.close();
  const ok=!fresh||update(s,true,proof);
  function reveal(){
   if(fresh&&before<total()&&count()===total()&&ok){win(s);return}
   card(s,fresh,ok);
   if(oldAtlas&&ok){
    const now=StampGold.state();
    if(!oldAtlas.full&&now.full)StampGold.show(true);
    else if(!oldAtlas.won&&now.won)StampGold.show();
   }
  }
  const board=$('.passport:not(.is-list)');
  if(fresh&&board&&count()>before&&matchMedia('(prefers-reduced-motion:no-preference)').matches){
   board.inert=true;
   setTimeout(()=>{board.inert=false;if(board.isConnected){board.querySelector('[data-pane="'+s.id+'"]')?.focus({preventScroll:true});reveal()}},count()%4===0?910:540);
  }else reveal();
 }
 function card(s,fresh,ok){
  const group=groups().find(g=>g.list.includes(s)),part=group||{name:'전국 순례 지도'};
  const full=total()===count(),achieved=!!group&&part.list.every(has);
  const award=!group?'우리 반의 '+(Trail.historyItems().findIndex(x=>x.id===s.id)+1)+'번째 탐방':full?'우리 반 순례 완주':achieved?part.name+' 완성':'우리 반의 '+heading(s);
  const dlg=document.createElement('dialog');
  dlg.className='pp-dialog'+(fresh?' pp-fresh':'');
  dlg.setAttribute('aria-labelledby','pp-award');dlg.setAttribute('aria-describedby','pp-name');
  dlg.innerHTML=`<div class="pp-paper">
   <button class="icon-btn pp-x" aria-label="닫기" autofocus>${icon('close',24)}</button>
   <div class="pp-card-top">${fresh&&group&&count()%4===0?'★ '+['첫','두 번째','세 번째','네 번째'][count()/4-1]+' 별이 켜졌어요':'우리 반 순례 수첩'}</div>
   <h2 id="pp-award">${esc(award)}</h2>
   <div class="pp-medal">${art(s)}<i></i><i></i><i></i><i></i></div>
   <h3 id="pp-name">${esc(s.name)}</h3>
   <p>${esc(s.type==='place'?(Trail.memory(s)||memories[s.id]||'우리 반이 함께 다녀왔어요.'):memories[s.id])}</p>
   <div class="pp-when">${VisitProof.label(s)}${esc(achieved?heading(s):part.name)}<span>${esc(date(s))}</span></div>
   <div class="pp-recall" data-private hidden><div class="pp-photos"></div><p class="pp-note"></p></div>
   <button type="button" class="pp-add" disabled>사진과 한 줄 남기기</button>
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
   toast(update(s,false)?(recorded.has(s.id)?'도장만 취소했어요. 다시 찍으면 사진과 글이 열려요.':'도장을 취소했어요.'):'저장 공간이 부족해 변경을 저장하지 못했어요.');
  };
  dlg.querySelector('.pp-keep').onclick=e=>save(e.currentTarget,s);
  window.addEventListener('popstate',close,{once:true});
  dlg.addEventListener('close',()=>{window.removeEventListener('popstate',close);dlg.remove()},{once:true});
  dlg.showModal();
  PilgrimBook.bind(dlg,s,(item,attached)=>{
   if(attached)recorded.add(item.id);else recorded.delete(item.id);
   if($('.passport'))mark($('.passport'));
  });
 }
 function exportDialog(){
  const d=document.createElement('dialog');
  d.className='pp-export';d.setAttribute('aria-label','수첩 저장');
  d.innerHTML=`<button class="icon-btn pp-x" aria-label="닫기" autofocus>${icon('close',22)}</button>
   <h2>수첩 저장</h2>
   <button class="pe-book">${icon('book',25)}<span><b>추억책 PDF</b>도장과 그날의 사진, 한 줄 기록</span>${icon('save',21)}</button>
   <button class="pe-sheet">${icon('stamp',25)}<span><b>도장 모음 PNG</b>모은 도장만 한 장의 그림으로</span>${icon('save',21)}</button>
   <p>추억책에는 도장을 찍은 항목만 담겨요. 다른 사람과 나누기 전에 사진과 글을 확인해 주세요.</p>
   <p class="pp-error" role="status"></p>`;
  document.body.append(d);
  const q=t=>d.querySelector(t),feedback=q('.pp-error'),close=()=>d.close();
  q('.pp-x').onclick=close;
  d.onclick=e=>{if(e.target===d)close()};
  window.addEventListener('popstate',close,{once:true});
  d.onclose=()=>{window.removeEventListener('popstate',close);d.remove()};
  q('.pe-sheet').onclick=e=>save(e.currentTarget);
  q('.pe-book').onclick=async()=>{
   q('.pe-book').disabled=q('.pe-sheet').disabled=true;
   try{
    const pages=[];
    if(count()===total())pages.push(()=>PilgrimWindow.complete(panes(),order(),title));
    pages.push(()=>keepsake());
    for(const s of [...new Set(local.stamps)].reverse().map(entry).filter(Boolean))pages.push(()=>keepsake(s));
    const pdf=await PilgrimBook.pdf(pages,msg=>{if(!d.open)throw Error('closed');feedback.textContent=msg});
    if(!d.open)return;
    PilgrimBook.download(pdf,title()+' 순례 추억책.pdf');
    feedback.textContent='추억책 '+pages.length+'쪽을 만들었어요.';
   }catch{feedback.textContent='추억책을 만들지 못했어요. 연결 상태와 기기 저장 공간을 확인해 주세요.'}
   finally{q('.pe-book').disabled=q('.pe-sheet').disabled=false}
  };
  d.showModal();
 }
 document.addEventListener('click',e=>{
  if(e.target.closest('[data-album-save]'))exportDialog();
  if(e.target.closest('[data-reel]')&&count())PilgrimReel.open([...panes(),...Trail.historyItems().slice(4)],count()===total()?()=>win():null);
  if(e.target.closest('[data-rose]')&&count()===total())win();
 });

 async function image(src){
  const img=new Image();img.src=src;await img.decode();return img;
 }
 async function keepsake(s){
  const record=s?await PilgrimBook.fetchPage(s.id):null;
  const day=s?(record?.day?.replaceAll('-','. ')||date(s)):'';
  const parts=groups(),more=Trail.historyItems().slice(4);
  for(let i=0;i<more.length;i+=4)parts.push({name:'더 다녀온 곳',list:more.slice(i,i+4)});
  const [crest,scene]=await Promise.all([image(sheet),image(landscape),document.fonts.ready,
   Trail.prepare(s?[s]:parts.flatMap(g=>g.list))]);
  const w=1200,h=s?1590:685+parts.length*422;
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
   if(i<0){
    if(!item.slot){c.save();c.globalAlpha=has(item)?1:.17;Trail.draw(c,item,x,y,size);c.restore()}
    return;
   }
   c.save();c.beginPath();c.arc(x,y,size*.482,0,2*Math.PI);c.clip();
   c.globalAlpha=has(item)?1:.17;
   c.drawImage(crest,a*(i%4),a*Math.floor(i/4),a,a,x-size/2,y-size/2,size,size);
   c.restore();
  }
  rect(0,0,w,h,ivory);
  function caption(mid){
   c.font='700 39px "Note Sans KR",sans-serif';
   const lines=PilgrimBook.lines(c,record?.text||(s.type==='place'?(Trail.memory(s)||memories[s.id]||'우리 반이 함께 다녀왔어요.'):memories[s.id])||'',1000);
   lines.forEach((t,i)=>label(t,600,mid+(i-(lines.length-1)/2)*52,39,1010));
  }
  if(s&&record?.photos?.length){
   label(title()+' 순례 수첩',600,108,40,1000,gold,true);
   badge(s,166,224,164);
   label(s.name,681,215,55,817,green,true);
   label([heading(s),day].filter(Boolean).join('   ·   '),681,279,35,822,gold);
   await PilgrimBook.illustrate(c,record.photos,342,1240);
   caption(1398);
  }else if(s){
   c.drawImage(scene,0,h-360,w,480);
   const wash=c.createLinearGradient(0,h-360,0,h-212);
   wash.addColorStop(0,ivory);wash.addColorStop(1,'#fff9e900');
   rect(0,h-360,w,148,wash);
   label(title()+' 순례 수첩',600,132,41,1000,gold,true);
   rect(494,168,212,3,'#cfac69');
   const done=count()===total()&&order().at(-1)===panes().indexOf(s);
   label(done?'우리 반 순례 완주':heading(s),600,286,86,990,green,true);
   badge(s,600,582,494);
   label(s.name,600,933,64,1040,green,true);
   caption(1072);
   label([chapters[chapter(s)],day].filter(Boolean).join('   ·   '),600,1214,35,980,gold);
  }else{
   c.drawImage(scene,0,0,w,480);
   label(title(),110,155,49,400,green,true,'left');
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
  return canvas;
 }
 async function save(button,s){
  if(button.disabled)return;
  button.disabled=true;
  const feedback=button.closest('dialog')?.querySelector('.pp-error');
  try{
   const canvas=await keepsake(s);
   PilgrimBook.download(await PilgrimBook.encode(canvas,'image/png'),title()+' 순례 수첩'+(s?' - '+s.name:'')+'.png');
   canvas.width=0;
   if(feedback)feedback.textContent='';
  }catch{
   const msg='카드를 만들지 못했어요. 연결과 저장 공간을 확인해 주세요.';
   if(feedback)feedback.textContent=msg;else toast(msg);
  }finally{button.disabled=false}
 }
 return {view,count,press,mount,art};
})();
