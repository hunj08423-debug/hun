// The mobile entry uses short labels. Guidance and recommendations come from
// the same source as library.html, without rendering the desktop catalogue.
const MobileGuide=(()=>{
 'use strict';
 const everyday=[
  ['lesson','공과·성경 공부를 준비할 때'],
  ['doubt','아이의 신앙이 흔들릴 때'],
  ['atheist','믿지 않는 친구·가족과 대화할 때'],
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
 function overview(){
  const rows=items=>items.map(([k,name])=>`<a href="#guide/${k}">${esc(name)}${arrow()}</a>`).join('');
  return `<div class="container narrow mg">
   <div class="mg-top"><h1>상황별 자료 길잡이</h1><button type="button" data-back>닫기</button></div>
   <nav aria-label="상황 선택" class="mg-menu">${rows(everyday)}
    <h2>보호와 상담</h2>${rows(support)}</nav>
   ${helper()}
   <a class="mg-original" href="../../library.html#all">전체 자료실 보기</a>
  </div>`;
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
   <h1>${esc(label(id))}</h1>
   <div id="mg-detail" data-topic="${id}">${current?content(current):'<p role="status">관련 자료를 찾고 있어요.</p>'}</div>
  </article>`;
 }
 function mount(id){
  if(!label(id)||catalog?.has(id))return;
  const panel=$('#mg-detail');
  load().then(items=>{
   const s=items.get(id);
   if(panel?.isConnected)panel.innerHTML=s?content(s):fallback(id);
  }).catch(()=>{if(panel?.isConnected)panel.innerHTML=fallback(id)});
 }
 return {view,mount};
})();
