// Desktop pilgrimage book. Leave the original buttons, storage and print template in charge.
(()=>{
 'use strict';
 if(!document.getElementById('stamps')||typeof STAMPS==='undefined')return;
 const lang=(ko,en)=>EN?en:ko;
 const atlas='m/practice/pilgrim-seals.webp';
 const keys=['m-wreath','m-christingle','m-dawn','m-livenativity','m-lentbox','m-alleluia','m-eggs','m-sunrise','m-tongues','m-birthday','m-martin','m-thanks','p-ganghwa','p-yanghwajin','p-cheongna','p-kwon'];
 const ids=new Map(keys.map((id,i)=>[id,i]));
 const book=document.querySelector('#book .book');
 const desc=book.querySelector('.book-desc'),reward=document.createElement('div');
 reward.className='book-desc fp-award';
 reward.hidden=true;
 reward.innerHTML=`<div><button type="button" data-fp-rose>✧ ${lang('장미창 보기','Rose window')}</button>
 <button type="button" data-fp-credits><svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 1.5 14 8 3 14.5Z"/></svg>${lang('엔딩 보기','Play credits')}</button></div>
 <small></small>`;
 desc.after(reward);
 const target=id=>(id.startsWith('m-')?'make:':'place:')+id.slice(2);
 const photos=id=>(OWN.get(target(id))||[]).filter(x=>typeof x.url==='string'&&x.url.startsWith('blob:'));
 const list=()=>Object.keys(stamps).filter(id=>stamps[id]&&ids.has(id));
 let previous=new Set(list()),busy=false;
 const dates=store.get('feel-stamp-days',{})||{};
 function day(){
  const d=new Date();
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 }
 function caption(){
  if(reward.hidden)return;
  const n=list().reduce((sum,id)=>sum+photos(id).length,0);
  reward.querySelector('small').textContent=n?
   lang('엔딩에 이 기기의 우리 교회 사진 '+n+'장이 나와요.',n+' church photo(s) from this browser in the credits.'):
   lang('열여섯 개의 도장을 모두 모았어요.','All 16 stamps collected.');
 }
 function sync(){
  const seq=list(),full=seq.length===keys.length,celebrate=full&&previous.size<keys.length;
  const added=seq.filter(id=>!previous.has(id));
  added.forEach(id=>{dates[id]=day()});
  for(const id of Object.keys(dates))if(!stamps[id])delete dates[id];
  if(added.length||seq.length!==previous.size)store.set('feel-stamp-days',dates);
  const changed=added[0]||[...previous].find(id=>!stamps[id]);
  previous=new Set(seq);
  for(const b of book.querySelectorAll('#stamps [aria-pressed="true"]')){
   const id=b.dataset.stamp,i=ids.get(id),seal=b.querySelector('.rg');
   if(i===undefined||seal.querySelector('.fp-mark'))continue;
   const img=new Image();img.alt='';img.className='fp-mark';img.draggable=false;
   img.style.left=-100*(i%4)+'%';img.style.top=-100*Math.floor(i/4)+'%';
   img.onerror=()=>{img.remove();seal.classList.remove('fp-ink')};
   img.src=atlas;
   seal.classList.add('fp-ink');if(added.includes(id))seal.classList.add('fp-fresh');
   seal.append(img);
  }
  reward.hidden=!full;desc.hidden=full;caption();
  if(changed&&!document.querySelector('dialog[open]'))book.querySelector('[data-stamp="'+changed+'"]')?.focus({preventScroll:true});
  if(celebrate)open(false);
 }
 async function open(film){
  if(busy||list().length!==keys.length||document.querySelector('dialog.fp-stage[open]'))return;
  busy=true;
  try{
   const {display}=await import('./feel-curtain.js?v=1');
   const seq=list();
   if(seq.length!==keys.length)return;
   const items=keys.map(id=>({id,name:STAMPS.find(s=>s.id===id).name,date:dates[id]||'',photos:photos(id)}));
   display({items,order:seq.map(id=>ids.get(id)),lang,film,atlas,store,esc});
  }catch{
   toast(lang('기념 화면을 열지 못했어요. 인터넷 연결을 확인한 뒤 다시 눌러 주세요.','Could not load the celebration. Check your connection and try again.'));
  }finally{busy=false}
 }
 reward.querySelector('[data-fp-rose]').onclick=()=>open(false);
 reward.querySelector('[data-fp-credits]').onclick=()=>open(true);
 new MutationObserver(caption).observe(document.getElementById('ownAll'),{childList:true});
 window.FeelPilgrim={sync};sync();
})();
