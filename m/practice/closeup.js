'use strict';
// Coordinates refer to the original, uncropped image. The artwork is also
// available separately in the full-size viewer.
function guidedPanel(a,src,index){
  const info=ART_DETAILS[index?'isenheim-rise':a.id];
  const [x,y,k,question]=info;
  const move=`translate(${(50-x)*k}%,${(50-y)*k}%) scale(${k})`;
  return `<figure class="detail-focus" style="--detail:${move}">
    <button class="look-frame" data-zoom="${esc(src)}" aria-label="${index?'부활 장면':'그림'} 크게 보기">
      <span class="look-mask"><img src="${esc(src)}" alt="${esc(index?'부활 장면':a.alt||a.title)}" decoding="async"></span>
      <span class="look-expand">${icon('expand',19)}</span>
    </button>
    <figcaption>
      <p>${esc(question)}</p>
      <button type="button" class="look-change" aria-pressed="false">${icon('search',17)}가까이 보기</button>
    </figcaption>
  </figure>`;
}
let clearGuides=()=>{};
function guideArt(){
  clearGuides();
  const frames=[...document.querySelectorAll('.detail-focus')];
  if(!frames.length)return;
  const ctrl=new AbortController(), opts={signal:ctrl.signal};
  const jobs=[];
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  for(const node of frames){
    const image=node.querySelector('img'),button=node.querySelector('.look-change');
    let waiting,armed=false,seen=false;
    const end=()=>{clearTimeout(waiting);observer?.disconnect();armed=true};
    const setDetail=detail=>{
      end();
      node.classList.toggle('is-close',detail);
      button.setAttribute('aria-pressed',String(detail));
      button.innerHTML=detail?icon('refresh',17)+'전체 보기':icon('search',17)+'가까이 보기';
    };
    function schedule(){
      clearTimeout(waiting);
      if(seen && !armed && image.complete && image.naturalWidth && !document.hidden && !reduce.matches && !document.querySelector('dialog[open]')){
        waiting=setTimeout(()=>setDetail(true),2600);
      }
    }
    const observer=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(([entry])=>{
      seen=entry.intersectionRatio>=.65;
      schedule();
    },{threshold:[.65]});
    observer?.observe(image);
    image.addEventListener('load',schedule,opts);
    document.addEventListener('visibilitychange',schedule,opts);
    document.addEventListener('close',schedule,{...opts,capture:true});
    reduce.addEventListener?.('change',schedule,opts);
    button.addEventListener('click',()=>setDetail(!node.classList.contains('is-close')),opts);
    node.querySelector('.look-frame').addEventListener('click',end,opts);
    jobs.push(end);
  }
  clearGuides=()=>{jobs.forEach(fn=>fn());ctrl.abort();clearGuides=()=>{}};
}

