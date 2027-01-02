'use strict';
const Trail=(()=>{
 const valid=id=>typeof id==='string'&&/^[a-z0-9][a-z0-9_-]{0,74}$/i.test(id);
 const regions=S.regions.filter(r=>r.id!=='abroad'&&valid(r.id));
 const clean=t=>typeof t==='string'?t.trim():'';
 const places=new Map();
 const old=S.stamps.filter(x=>x.type==='place');
 const active=s=>local.stamps.includes(s.id);
 const planned=()=>[...new Set(local.pilgrimPlan||[])].map(id=>places.get(id)).filter(s=>s&&!active(s)&&!s.archive).slice(0,Math.max(0,4-historyItems().length));
 const historyItems=()=>[...new Set(local.stamps)].reverse().map(id=>places.get(id)).filter(Boolean);
 const official=()=>Array.from(places.values()).filter(s=>!s.custom&&!s.archive);
 const missions=p=>{
  const a=p.treasures||Treasures[p.id];
  if(Array.isArray(a)&&a.length===3&&new Set(a).size===3&&a.every(t=>clean(t)))return a;
  return [clean(p.clue)||'이곳의 이름이 적힌 표식을 찾아보세요. 어떤 모양인가요?',
    '걸어온 길에서 친구에게 보여 주고 싶은 풍경을 하나 골라 보세요.',
    clean(p.ask)||'오늘 새로 발견한 것을 한 가지씩 이야기해 보세요.'];
 };
 function register(p,custom=false,archive=false){
  const key='p-'+p.id;
  if(!valid(p.id)||!clean(p.name)||places.has(key)||p.abroad||p.r==='abroad'||(!archive&&!regions.some(r=>r.id===p.r)))return;
  const item=old.find(x=>x.id===key)||{id:key,type:'place',target:p.id,name:p.name,title:p.name,about:p.line||''};
  Object.assign(item,{title:p.name,area:p.area||regions.find(r=>r.id===p.r)?.name||'',region:p.r,custom,archive,choices:missions(p)});
  places.set(key,item);return item;
 }
 for(const p of S.places)register(p);
 for(const p of local.nearby||[])register(p,true);
 for(const p of Object.values(local.pilgrimHistory||{}))if(local.stamps.includes('p-'+p.id))register(p,false,true);
 for(const s of old)if(!places.has(s.id)&&active(s))register({id:s.target,name:s.name},false,true);
 const empty=Array.from({length:4},(_,i)=>({type:'place',id:'slot-'+i,name:['첫 번째','두 번째','세 번째','네 번째'][i]+' 탐방',slot:i+1}));
 function slots(){
  const list=historyItems().concat(planned());
  return empty.map((x,i)=>list[i]||x);
 }
 function plan(s){
  const list=planned(),remove=list.includes(s);
  if(!remove&&list.length+historyItems().length>=4)return '';
  const prev=local.pilgrimPlan;
  local.pilgrimPlan=(remove?list.filter(x=>x!==s):[...list,s]).map(x=>x.id);
  if(!persist()){local.pilgrimPlan=prev;return '저장 공간이 부족해 탐방지를 변경하지 못했어요.'}
  return remove?'탐방지에서 뺐어요. 다른 곳을 골라 보세요.':'우리 반 탐방지에 담았어요.';
 }
 const entry=id=>places.get(id)||empty.find(x=>x.id===id);
 const record=(s,proof)=>{
  local.pilgrimPlan=planned().map(x=>x.id);
  (local.pilgrimHistory??={})[s.id]={id:s.target,name:s.title,r:s.region,area:s.area,mission:proof.mission};
 };
 const memory=s=>local.pilgrimHistory?.[s.id]?.mission||'';
 const cache=new Map();
 // Place IDs, independent of display order. Each row of a sheet holds four seals.
 const sheets=[
  ['trail-seals-1.webp','jeongdong stnicholas myeongdong history anglican seosomun jeoldusan soongsil bskorea underwood salvation saemunan'],
  ['trail-seals-2.webp','songam ganghwamuseum onsuri naeri namgung pungsuwon hwajinpo yongsomak'],
  ['trail-seals-3.webp','icheon choiyongshin jeamri martyrs pearlbuck mirinae gyesan daegujeil'],
  ['trail-seals-4.webp','gongseri solmoe haemi yugwansun gongju tapdong baeron waegwan'],
  ['trail-seals-5.webp','geumsan jeondong chimyeong dudong nabawi guam ojeong bugang'],
  ['trail-seals-6.webp','yangnim sorokdo aeyang gongsaeng suncheon munjunkyung haman munsan'],
  ['trail-seals-7.webp','isidore bangju yongsu busanmuseum eonyang'],
 ];
 const artwork=new Map(),sources=new Map();
 function registerSheet(src,list,start=0,rows=Math.ceil(list.length/4)){
  list.forEach((id,i)=>artwork.set('p-'+id,{src,col:(i+start)%4,row:Math.floor((i+start)/4),rows}));
 }
 registerSheet('pilgrim-seals.webp',['ganghwa','yanghwajin','cheongna','kwon'],12,4);
 for(const [src,ids] of sheets)registerSheet(src,ids.split(' '));
 // Canvas output must wait for its exact seals, including visits beyond the first four.
 function prepare(items){
  const urls=new Set(items.map(s=>artwork.get(s.id)?.src).filter(Boolean));
  return Promise.all(Array.from(urls,src=>{
   if(!sources.has(src)){
    const img=new Image();img.src=src;
    const ready=img.decode().catch(()=>{sources.delete(src)});
    sources.set(src,{img,ready});
   }
   return sources.get(src).ready;
  }));
 }
 function draw(c,s,x,y,size){
  const t=artwork.get(s.id),img=sources.get(t?.src)?.img;
  if(img?.complete&&img.naturalWidth){
   const unit=img.naturalWidth/4;
   c.save();c.beginPath();c.arc(x,y,size*.498,0,Math.PI*2);c.clip();
   c.drawImage(img,t.col*unit,t.row*unit,unit,unit,x-size/2,y-size/2,size,size);
   c.restore();return;
  }
  fallback(c,s,x,y,size);
 }
 function fallback(c,s,x,y,size){
  const seed=[...s.id].reduce((v,t)=>(31*v+t.charCodeAt(0))>>>0,0);
  const paper='#fff1c9',gold='#f5c468',dark=s.slot?'#214644':['#09483b','#1a4660','#893932','#503866','#1b5964','#6f472d'][seed%6];
  c.save();c.translate(x,y);c.scale(size/200,size/200);
  const circle=(x,y,r,col,fill=false,w=2)=>{c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.lineWidth=w;c.fillStyle=c.strokeStyle=col;fill?c.fill():c.stroke()};
  const path=(d,color,fill=false,w=3)=>{c.fillStyle=c.strokeStyle=color;c.lineWidth=w;c.lineJoin='round';c.lineCap='round';const a=new Path2D(d);fill?c.fill(a):c.stroke(a)};
  const text=(str,y,n)=>{c.textAlign='center';c.font='bold '+n+'px MaruBuri,serif';c.fillStyle=paper;c.fillText(str,0,y,106)};
  circle(0,0,99,dark,true);circle(0,0,96,gold,false,4);circle(0,0,84,paper,false,1.6);
  for(let i=0;i<48;i++){c.rotate(Math.PI/24);circle(0,90,i%3?1.2:2.7,gold,true)}
  if(s.slot){
   for(let i=0;i<8;i++){c.rotate(Math.PI/4);path('M-9 -42 L0 -76 L9 -42Z',i%2?paper:gold,true)}
   text(String(s.slot),23,70);
  }else{
   const museum=/박물|기념|역사|전시|성경/.test(s.name);
   const boat=/방주|용수|항구|소록도/.test(s.name);
   circle(0,-22,34,'#ec9e44',true);
   if(boat){
    path('M-51 1 Q-17 8 53 -6 L29 16 L-30 16 Z',paper,true);
    path('M-6 -6 L-6 -54 L33 -13Z',dark,true);path('M-6 -6 L-6 -54 L33 -13Z',gold);
    path('M-51 22Q-40 30 -26 22T0 22T26 22T51 22',gold);
   }else if(museum){
    path('M-52 -15L0 -46L52 -15Z M-52 15H52V22H-52Z M-43 -10H43V-5H-43Z',paper,true);
    for(let k=-2;k<=2;k++){c.fillStyle=gold;c.fillRect(k*18-4,-3,8,16)}
    circle(0,-26,6,dark,true);
   }else{
    path('M-40 19V-15L-10 -34V-47L6 -47V-31L40 -11V19Z',paper,true);
    path('M-47 -13L-10 -37M5 -34L47 -11M-18 -44L-2 -62L14 -44Z',dark,false,6);
    path('M-18 -44L-2 -62L14 -44ZM-2 -62V-76M-9 -70H5',gold);
    path('M-11 19V2Q0 -17 11 2V19Z M-30 -3h8V9H-30Z M22 -3h8V9h-8Z',dark,true);
    circle(0,-20,6,dark,true);path('M-54 21H54',gold);
   }
   for(const j of [-1,1]){c.save();c.scale(j,1);path('M52 -42l3 9 7 3-7 3-3 9-3-9-7-3 7-3Z',paper,true);c.restore()}
   text(s.name.replace(/^(대한성공회 |제주 |한국정교회 )/,'').replaceAll(' ','').slice(0,4),54,26);
   path('M-21 65H21',gold,false,1.5);
  }
  c.restore();
 }
 function art(s){
  const t=artwork.get(s.id);
  if(!t)return fallbackArt(s);
  return '<span class="pp-cut" aria-hidden="true"><img alt="" data-nt-seal="'+s.id+'" src="'+t.src+'" style="width:400%;height:'+t.rows*100+'%;left:-'+t.col*100+'%;top:-'+t.row*100+'%"></span>';
 }
 document.addEventListener('error',e=>{
  const id=e.target?.dataset?.ntSeal,s=places.get(id);
  if(s&&e.target.closest('.pp-cut'))e.target.closest('.pp-cut').outerHTML=fallbackArt(s);
 },true);
 function fallbackArt(s){
  if(!cache.has(s.id)){
   const can=document.createElement('canvas');can.width=can.height=240;fallback(can.getContext('2d'),s,120,120,240);
   cache.set(s.id,can.toDataURL());
  }
  return '<span class="pp-cut" aria-hidden="true" style="background:center/contain no-repeat url('+cache.get(s.id)+')"></span>';
 }
 function launch(){
  const n=historyItems().length;
  return '<button class="nt-launch" type="button" data-trail>'+icon('compass',27)+'<span><b>전국 순례 지도</b><small>'+(n>=4?'다녀온 곳을 계속 모아 보세요':'원하는 네 곳을 다녀오세요')+'</small></span><strong>탐방 '+n+'곳</strong>'+icon('down',18)+'</button>';
 }
 function open(){
  if($('.nt-map'))return;
  const dlg=document.createElement('dialog');
  dlg.className='nt-map';dlg.setAttribute('aria-label','전국 순례 지도');
  document.body.append(dlg);dlg.showModal();
  const q=t=>dlg.querySelector(t),close=()=>dlg.close();
  window.addEventListener('popstate',close,{once:true});
  dlg.onclose=()=>{window.removeEventListener('popstate',close);dlg.remove()};
  const shell=(title,content,back=true)=>{
   dlg.innerHTML='<header>'+(back?'<button data-home aria-label="지도로 돌아가기">'+icon('down',22)+'</button>':'')+'<h2 tabindex="-1">'+esc(title)+'</h2><button data-x aria-label="닫기">'+icon('close',23)+'</button></header>'+content;
   dlg.scrollTop=0;q('h2').focus({preventScroll:true});q('[data-x]').onclick=close;
   if(back)q('[data-home]').onclick=map;
  };
  const members=r=>[...places.values()].filter(s=>!s.archive&&s.region===r);
  const row=s=>'<button type="button" class="nt-where" data-stamp="'+s.id+'"><span class="nt-mini">'+art(s)+'</span><span><small>'+esc(s.area)+(s.custom?' · 우리 동네':'')+(planned().includes(s)?' · 탐방 예정':'')+'</small><b>'+esc(s.title)+'</b></span>'+(active(s)?'<strong>'+icon('check',16)+' 도장</strong>':icon('down',18))+'</button>';
  function qrInfo(){
   shell('기관 QR 인증','<div class="nt-preview"><span>'+icon('stamp',46)+'</span><h3>아직 준비 중이에요</h3><p>참여 기관에 비치된 QR을 휴대폰 카메라로 찍으면 그곳의 기념 도장이 수첩에 담길 예정이에요.</p><p>지금은 지역을 고른 뒤 보물찾기를 하나 해 보고, 담당자에게 확인받으세요.</p><button class="btn" data-map>지역 고르기</button></div>');
   q('[data-map]').onclick=map;
  }
  function map(){
   const n=historyItems().length;
   const visited=r=>members(r.id).some(active);
   const paths=regions.map(r=>PlaceGuide.land[r.id]?'<path class="'+(visited(r)?'lit':'')+'" d="'+PlaceGuide.land[r.id]+'"/>':'').join('');
   const pins=regions.map(r=>{
    const xy=PlaceGuide.pins[r.id];if(!xy)return '';
    const a=members(r.id),n=a.filter(active).length;
    const label=r.id==='daejeon'?'대전<span>세종</span>':r.id==='jeonnam'?'전남<span>광주</span>':esc(r.name);
    return '<button data-area="'+r.id+'" aria-label="'+esc(r.name)+' '+a.length+'곳 중 '+n+'곳 탐방" style="left:'+xy[0]+'%;top:'+xy[1]+'%" class="'+(n?'lit':'')+'">'+label+(n?'<i>✓</i>':'')+'</button>';
   }).join('');
   shell('전국 순례 지도','<div class="nt-summary"><button data-log>내 발자취 <b>'+n+'곳</b>'+icon('down',15)+'</button><button type="button" data-qr-info><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 2h7v7H2zM15 2h7v7h-7zM2 15h7v7H2zM13 13h4v4h-4zM21 13v4M13 21h4M20 20h2v2h-2z"/></svg>기관 QR 인증</button></div>'+
    '<div class="nt-geo" aria-label="지역 선택"><svg aria-hidden="true" viewBox="22 0 410 520">'+paths+'<path d="M366 168l6-5 8 2 2 7-6 6-8-2zM390 180l2-3 3 2-1 3-4-1zm8 3 2-2 2 2-2 2z"/></svg>'+pins+'</div>'+
    '<div class="nt-bottom"><label>지역 선택<select aria-label="지역 선택"><option value="">전국 '+official().length+'곳</option>'+regions.map(r=>'<option value="'+r.id+'">'+esc(r.name)+' · '+members(r.id).length+'곳</option>').join('')+'</select></label><p>'+(n>=4?'탐방 네 곳을 채웠어요. 다음 도장도 발자취에 남아요.':'지역을 고르면 보물을 찾을 곳이 나와요. 우리 동네 장소도 넣을 수 있어요.')+'</p></div>',false);
   for(const b of dlg.querySelectorAll('[data-area]'))b.onclick=()=>area(b.dataset.area);
   q('select').onchange=e=>area(e.target.value);
   q('[data-log]').onclick=log;
   q('[data-qr-info]').onclick=qrInfo;
  }
  function log(){
   const a=historyItems().reverse();
   shell('우리 반 발자취','<div class="nt-list">'+(a.length?a.map(row).join(''):'<p>첫 도장을 모으면 여기에 남아요.</p><button class="btn" data-map>지역 고르기</button>')+'</div>');
   if(q('[data-map]'))q('[data-map]').onclick=map;
  }
  function area(r){
   const region=regions.find(x=>x.id===r);if(!region)return;
   const a=members(r);
   shell(region.name+' · '+a.length+'곳','<div class="nt-list"><p>장소를 고르면 보물찾기 미션이 열려요.</p>'+a.map(row).join('')+
    '<details><summary>우리 동네 장소 추가</summary><form><label>장소 이름<input required maxlength="36" placeholder="예를 들어 우리 마을 예배당"></label><label>찾아볼 것 한 가지 <small>선택</small><input maxlength="64" placeholder="종탑에서 둥근 창을 찾아보세요."></label><p>이 기기에만 남아요. 사진 없이 담당자가 확인해요.</p><span role="alert"></span><button class="btn">이곳 추가하기</button></form></details></div>');
   q('form').onsubmit=e=>{
    e.preventDefault();
    const [name,clue]=[...q('form').querySelectorAll('input')].map(i=>i.value.trim());
    const warn=q('[role=alert]');
    if(!name)return warn.textContent='장소 이름을 입력해 주세요.';
    const compact=t=>t.normalize('NFC').replace(/\s/g,'');
    if(a.some(x=>[x.name,x.title].some(t=>compact(t)===compact(name))))return warn.textContent='이 지역에 이미 있는 장소예요.';
    const nonce=crypto.randomUUID?.()||[...crypto.getRandomValues(new Uint8Array(16))].map(x=>x.toString(16).padStart(2,'0')).join('');
    const p={id:'nearby-'+nonce,r,name,clue};
    (local.nearby??=[]).push(p);
    if(!persist()){local.nearby.pop();warn.textContent='기기 저장 공간을 확인해 주세요.';return}
    const item=register(p,true);area(r);q('[data-stamp="'+item.id+'"]').focus();
   };
  }
  map();
 }
 document.addEventListener('click',e=>{if(e.target.closest('[data-trail]'))open()});
 return {entry,historyItems,record,slots,launch,open,art,draw,prepare,memory,official,planned,plan};
})();
