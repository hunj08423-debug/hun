// Curated walks point to the same places, photos and credits as the regional atlas.
const Walks=(()=>{
 'use strict';
 const jeong=DayWalk.walk;
 const suggested=[
  {id:jeong.id,name:jeong.name,area:'서울 중구',mode:'도보 1시간 반',stops:jeong.stops},
  {
   id:'daegu',name:'청라언덕과 근대골목',area:'대구 중구',mode:'도보',cover:'gyesan',
   theme:'붉은 벽돌을 따라 걸으며 집과 성당, 옛 예배당의 창문을 비교해 보세요.',
   stops:[
    ['cheongna','언덕 위 선교사 주택에서 벽돌과 기와가 만나는 자리를 찾아보세요.'],
    ['gyesan','길 건너 계산성당에는 탑이 두 개예요. 꽃처럼 둥근 창도 보이나요?'],
    ['daegujeil','종탑의 창을 아래부터 세어 보세요. 층마다 모양이 어떻게 달라지나요?']
   ],
   prep:'청라언덕은 바깥에서 둘러보고, 계산성당은 미사 시간을 피해 주세요. 마지막은 남성로 23에 있는 옛 제일교회예요.',
   ask:'우리 동네에 예배당을 짓는다면 어떤 모양의 창을 내고 싶나요?'
  },
  {
   id:'ganghwa',name:'강화의 종과 한옥 성당',area:'인천 강화',mode:'차량 이동',cover:'onsuri',
   theme:'마룻바닥 밑에 숨겨 둔 종에서 출발해, 한옥 성당 두 곳의 지붕과 종탑을 살펴봐요.',
   stops:[
    ['ganghwamuseum','교회 마룻바닥 아래에 숨겼던 종을 찾아보세요. 왜 이 종을 지키고 싶었을까요?'],
    ['ganghwa','기와지붕을 따라 눈길을 옮겨 보세요. 어디에서 십자가를 찾았나요?'],
    ['onsuri','종탑에서 아래로 길게 줄이 내려와요. 줄은 당기지 말고 어떤 소리가 날지 상상해 보세요.']
   ],
   prep:'세 곳 사이는 차로 이동해요. 기념관 단체 해설이나 온수리성당 내부 관람을 원한다면 미리 문의해 주세요. 마지막은 성공회 온수리성당이에요.',
   ask:'우리 동네에 종소리를 보낸다면 누구에게 어떤 소식을 전하고 싶나요?'
  },
  {
   id:'jeonju',name:'전동성당에서 치명자산까지',area:'전북 전주',mode:'차량과 산길',cover:'jeondong',
   theme:'한옥마을 입구에서 출발해 신앙을 지킨 사람들을 기억하는 길을 걸어요.',
   stops:[
    ['jeondong','성당 앞에서 둥근 지붕을 세어 보세요. 이 자리에 성당을 세워 누구를 기억하려 했을까요?'],
    ['chimyeong','차로 성지 입구까지 이동해요. 산길을 오르며 전주 시내가 보이면 우리가 출발한 곳을 찾아보세요.']
   ],
   prep:'성당은 미사 시간을 피하고 단체 순례는 성지에 미리 문의하세요. 산길에 맞는 신발과 물을 챙기고, 아이들 체력에 맞춰 돌아올 지점을 정해 두세요.',
   ask:'누군가를 오래 기억하고 싶을 때, 여러분은 무엇을 남기고 싶나요?'
  }
 ];
 const key='cc.phone.walks.v1';
 const place=id=>find('place',id);
 function mine(){
  try{
   const saved=JSON.parse(localStorage.getItem(key)||'[]');
   return saved.filter(r=>r&&typeof r.id==='string'&&/^my-[a-z0-9-]+$/.test(r.id)&&typeof r.name==='string'&&r.name.trim()&&
    Array.isArray(r.stops)&&r.stops.length>=2&&r.stops.every(id=>typeof id==='string'&&place(id)))
    .map(r=>({id:r.id,name:r.name,own:true,stops:r.stops.map(id=>[id]),area:'내 코스'}));
  }catch{return []}
 }
 function save(records){
  const data=records.map(r=>({id:r.id,name:r.name,stops:r.stops.map(([id])=>id)}));
  localStorage.setItem(key,JSON.stringify(data));
 }
 function matches(r,words){
  const stops=r===suggested[0]?r.stops.map(s=>s.map+' '+s.n):r.stops.map(([id])=>{
   const p=place(id);return [p.name,p.area,p.region,p.addr].join(' ');
  });
  const text=[r.area,r.name,r.mode,r.own?'내 코스':'추천 코스 하루길 탐방 산책',...stops].join(' ').toLowerCase().replace(/\s/g,'');
  return words.every(w=>text.includes(w));
 }
 function picture(p){
  // Keep photos with limited permission and AI depictions on their own place pages.
  if(!p.img||p.id==='martyrs'||p.gallery?.[0]?.ai)return `<span class="trail-placeholder">${icon('pin',28)}</span>`;
  return `<img src="${esc(p.img)}" class="${p.contain||p.gallery?.[0]?.contain?'whole':''}" loading="lazy" alt="">`;
 }
 function tile(r){
  const photo=r.id===jeong.id?`<img class="whole" src="${esc(jeong.thumb)}" loading="lazy" alt="">`:picture(place(r.cover||r.stops[0][0]));
  const sub=r.own?place(r.stops[0][0]).area+' 출발':r.mode;
  return `<a href="#walk/${r.id}" class="walk-tile">
   <span class="trail-photo">${photo}</span>
   <span class="trail-label"><small>${esc(r.area)}</small><strong>${esc(r.name)}</strong>
   <span>${esc(sub)} · ${r.stops.length}곳</span></span>${icon('down',18)}</a>`;
 }
 function collection(words,all=false){
  const picks=suggested.filter(r=>matches(r,words));
  const custom=mine().filter(r=>matches(r,words));
  const shown=all?picks.slice(0,2):picks;
  const list=items=>`<div class="walk-list">${items.map(tile).join('')}</div>`;
  if(all&&!picks.length&&!custom.length)return '';
  if(all)return `<section>${hx('코스 <em>'+(picks.length+custom.length)+'</em>','코스 보기','#browse/walk')}${list([...shown,...custom].slice(0,2))}</section>`;
  if(!picks.length&&!custom.length)return empty('search','찾는 코스가 없어요.','지역이나 들를 곳 이름으로 찾아보세요.','전체 보기','#browse/walk');
  return `<div class="trail-library">
   <div class="trail-heading"><h2>${words.length?'검색 결과':'추천 코스'} <span>${words.length?picks.length+custom.length:picks.length}</span></h2>
    <button type="button" data-new-walk>${icon('plus',18)}내 코스 만들기</button></div>
   ${list(shown)}
   ${custom.length?`<section class="trail-personal"><h2>내 코스 <span>${custom.length}</span></h2>${list(custom)}</section>`:''}
  </div>`;
 }
 function directions(p){
  return p.addr?'https://map.naver.com/p/search/'+encodeURIComponent(p.addr):
   'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.area+' '+p.name);
 }
 function step([id,prompt],i){
  const p=place(id);
  return `<li>
   <span class="trail-number" aria-hidden="true">${i+1}</span>
   <div><a class="trail-site" href="#place/${id}">
    <span class="trail-photo">${picture(p)}</span>
    <span><b>${esc(p.name)}</b><small>${esc(p.addr||p.area)}</small></span>${icon('down',18)}
   </a>
   ${prompt?`<p>${esc(prompt)}</p>`:''}
   <div class="walk-links">${icon('pin',17)}${external(directions(p),p.addr?'네이버 지도':'구글 지도')}
    <a href="#place/${id}">장소 안내</a></div></div>
  </li>`;
 }
 function sources(stops){
  return stops.map(([id])=>{
   const p=place(id),f=p.gallery?.[0];
   return `<h3>${p.info?external(p.info,p.name+' ↗'):esc(p.name)}</h3>
    ${f?.credit&&!f.ai&&id!=='martyrs'?`<p>사진 · ${f.source?external(f.source,f.credit):esc(f.credit)} ${f.license?external(f.license,'이용 조건'):''}</p>`:''}`;
  }).join('');
 }
 function lookup(id){return suggested.find(r=>r.id===id)||mine().find(r=>r.id===id)}
 function view(id){
  if(id===jeong.id)return DayWalk.view(id);
  const r=lookup(id);
  if(!r)return `<div class="container">${empty('pin','이 코스를 찾을 수 없어요.','직접 만든 코스는 저장한 브라우저에서 볼 수 있어요.','추천 코스 보기','#browse/walk')}</div>`;
  return `<article class="container narrow day-walk trail-page">
   ${detailHeader(r.own?'내 코스':'추천 코스')}
   <header><h1>${esc(r.name)}</h1>
    <div class="trail-meta"><span>${r.own?'이 기기에 저장됨':esc(r.area+' · '+r.mode)} · ${r.stops.length}곳</span>
    ${r.own?`<button type="button" data-edit-walk="${r.id}">코스 수정</button>`:''}</div>
   </header>
   <div class="walk-body">
    <section aria-label="탐방 순서">
     ${r.theme?`<p class="trail-theme">${esc(r.theme)}</p>`:''}
     <ol class="trail-stops">${r.stops.map(step).join('')}</ol>
    </section>
    <section class="walk-plan">
     ${r.ask?`<p class="walk-best"><b>돌아오는 길에</b><br>${esc(r.ask)}</p>`:''}
     ${DayWalk.notes('출발 전 확인',`<p>${esc(r.prep||'이동 방법과 소요 시간을 확인하고 함께 만날 곳을 정해 주세요.')}</p>
       <p>방문 전에 각 장소의 운영 시간과 예약 여부를 확인해 주세요.</p>
       ${r.stops.map(([id])=>`<p><a href="#place/${id}">${esc(place(id).name)} 안내 ›</a></p>`).join('')}`)}
     ${DayWalk.notes('자료와 사진 출처',sources(r.stops))}
     <button type="button" class="btn walk-copy" data-copy-route="${id}">단톡방에 보낼 글 복사</button>
     <textarea hidden readonly aria-label="복사할 탐방 안내문" rows="7"></textarea>
    </section>
   </div></article>`;
 }
 function copy(btn,r){
  const lines=['['+r.name+']','날짜와 시간　　월　　일　　시',''];
  if(!r.own)lines.push(r.area+' · '+r.mode,'');
  r.stops.forEach(([id],i)=>{
   const p=place(id);lines.push((i+1)+'. '+p.name,p.addr||p.area);
  });
  if(!r.own)lines.push('',r.prep,'',new URL('#walk/'+r.id,location.href).href);
  return DayWalk.copyText(btn,lines.join('\n'));
 }
 // The editor never submits a name or stop list to a server.
 function edit(record){
  const ids=record?record.stops.map(([id])=>id):[];
  const dialog=document.createElement('dialog');
  dialog.className='walk-editor';
  dialog.setAttribute('aria-labelledby','walk-editor-title');
  const start=place(ids.at(-1))?.r||'seoul';
  const options=S.regions.map(r=>`<option value="${esc(r.id)}" ${r.id===start?'selected':''}>${esc(r.name)}</option>`).join('');
  dialog.innerHTML=`<div class="trail-heading"><h2 id="walk-editor-title">${record?'내 코스 수정':'내 코스 만들기'}</h2>
   <button type="button" aria-label="닫기" class="icon-btn" data-close-editor autofocus>${icon('close')}</button></div>
   <label for="trail-name">코스 이름</label>
   <input id="trail-name" maxlength="40" placeholder="예) 우리 반 서울 나들이" value="${esc(record?.name)}" autocomplete="off">
   <label for="trail-area">들를 곳 <small>두 곳 이상 골라 주세요.</small></label>
   <select id="trail-area" aria-label="지역 선택">${options}</select>
   <div class="trail-picker"><select id="trail-picker" aria-label="장소 선택"></select>
    <button class="btn line" type="button" data-add-site disabled>추가</button></div>
   <ol aria-label="들를 순서"></ol>
   <p class="trail-status" role="status"></p>
   <p>이 브라우저에만 저장돼요.</p>
   <button type="button" class="btn" data-save-walk>코스 저장</button>
   ${record?'<button type="button" data-delete-walk>코스 삭제</button>':''}`;
  const one=sel=>dialog.querySelector(sel);
  const area=one('#trail-area'),picker=one('#trail-picker'),name=one('input'),status=one('.trail-status'),add=one('[data-add-site]');
  function showRegion(){
   const sites=S.places.filter(p=>p.r===area.value);
   picker.innerHTML='<option value="">장소 선택</option>'+sites.map(p=>
    `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('');
   draw();
  }
  function draw(){
   picker.value='';add.disabled=true;
   for(const op of picker.options)op.disabled=ids.includes(op.value);
   one('ol').innerHTML=ids.map((id,i)=>{
    const n=esc(place(id).name);
    return `<li><span>${i+1}. ${n}</span>
     <button type="button" class="icon-btn" data-move="${i}" aria-label="${n} 위로" ${i?'':'disabled'}>위로</button>
     <button type="button" class="icon-btn" data-remove="${i}" aria-label="${n} 빼기">빼기</button></li>`;
   }).join('');
  }
  function commit(remove){
   if(!remove&&!name.value.trim()){status.textContent='코스 이름을 적어 주세요.';name.focus();return}
   if(!remove&&ids.length<2){status.textContent='들를 곳을 두 곳 이상 추가해 주세요.';picker.focus();return}
   const id=record?.id||'my-'+(crypto.randomUUID?.()||Date.now().toString(36));
   const items=mine().filter(r=>r.id!==id);
   if(!remove)items.unshift({id,name:name.value.trim(),stops:ids.map(s=>[s])});
   try{save(items)}catch{status.textContent='저장하지 못했어요. 브라우저의 저장 공간과 권한을 확인해 주세요.';return}
   dialog.close();
   if(remove){
    if(history.state?.inner)history.back();
    else {history.replaceState({},'','#browse/walk');go('#browse/walk',true)}
   }else if(record){render();scrollTo(0,0)}
   else go('#walk/'+id);
   toast(remove?'코스를 삭제했어요.':'이 브라우저에 코스를 저장했어요.');
  }
  area.addEventListener('change',showRegion);
  picker.addEventListener('change',()=>{add.disabled=!picker.value});
  dialog.addEventListener('click',e=>{
   const btn=e.target.closest('button');if(!btn)return;
   const d=btn.dataset;
   status.textContent='';
   if('closeEditor' in d)return dialog.close();
   if('saveWalk' in d)return commit(false);
   if('deleteWalk' in d){
    if(confirm('저장한 이 코스를 삭제할까요?'))commit(true);
    return;
   }
   if('addSite' in d&&picker.value&&!ids.includes(picker.value)){
    ids.push(picker.value);draw();picker.focus();
   }else if('remove' in d){
    ids.splice(Number(d.remove),1);draw();(one('[data-remove]')||picker).focus();
   }else if('move' in d&&Number(d.move)>0){
    const i=Number(d.move);
    [ids[i-1],ids[i]]=[ids[i],ids[i-1]];draw();
    one('[data-move="'+Math.max(1,i-1)+'"]').focus();
   }else return;
   status.textContent=ids.length+'곳을 골랐어요.';
  });
  showRegion();
  const close=()=>dialog.close();
  window.addEventListener('popstate',close);
  dialog.addEventListener('close',()=>{window.removeEventListener('popstate',close);dialog.remove()},{once:true});
  document.body.append(dialog);
  dialog.showModal();
 }
 document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-new-walk],[data-edit-walk],[data-copy-route]');
  if(!btn)return;
  if(btn.hasAttribute('data-new-walk'))return edit();
  const r=lookup(btn.dataset.editWalk||btn.dataset.copyRoute);
  if(!r)return toast('코스를 다시 열어 주세요.');
  if(btn.dataset.editWalk&&r.own)return edit(r);
  if(btn.dataset.copyRoute)return copy(btn,r);
 });
 return {collection,view};
})();
