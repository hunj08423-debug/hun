(() => {
"use strict";
const one=(s,p=document)=>p.querySelector(s), all=(s,p=document)=>[...p.querySelectorAll(s)];
const key='jinggeomdari-2027-01-newyear-read';
let stamps=new Set();
const fromFile=location.protocol==='file:';
function passStamps(){
 if(!fromFile)return;
 // 파일로 직접 열면 페이지별로 저장 영역이 다를 수 있어 현재 읽은 이야기 번호만 함께 전달한다.
 for(const a of all('a[href]')){
  const u=new URL(a.href,location.href);
  if(u.protocol!=='file:'||u.pathname===location.pathname||!u.pathname.endsWith('.html'))continue;
  u.searchParams.set('read',[...stamps].sort().join(''));a.href=u.href;
 }
}
function sync(){
 try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved)) stamps=new Set(saved.filter(i=>[1,2,3,4,5,6,7].includes(i)))}catch{}
 const read=new URLSearchParams(location.search).get('read');
 if(fromFile&&read!==null&&/^[1-7]{0,7}$/.test(read))stamps=new Set([...read].map(Number));
 drawStamps();
}
function drawStamps(){
 passStamps();
 all('[data-count]').forEach(el=>el.textContent='도장 수첩　'+stamps.size+' / 7');
 all('[data-stamped]').forEach(el=>el.hidden=!stamps.has(+el.dataset.stamped));
 all('[data-stamp]').forEach(el=>{
  let ok=stamps.has(+el.dataset.stamp); el.setAttribute('aria-pressed',String(ok));
  one('span',el).textContent=ok?'도장 찍었어요':'도장 찍기';
  el.title=ok?'내 도장 지우기':'이야기를 읽은 도장 찍기';
 });
}
sync();window.addEventListener('pageshow',sync);
window.addEventListener('storage',ev=>{if(ev.key===key)sync()});
one('.print')?.addEventListener('click',()=>window.print());
const book=one('.reading'); if(!book)return;
const stem=one('.bar h1').textContent, slides=all('.spread'),steps=all('.steps a'),modal=one('#viewer'),zoomed=one('img',modal),
 back=one('#prev'),forward=one('#next'),time=one('.time'),clock=one('.clock');
let page=1,timer=null,left=60,end=0;
function timerText(){
 time.style.setProperty('--s',((60-left)*6)+'deg');
 time.textContent=left===60?'1분':left?left+'초':'끝';
 clock.textContent=timer!==null?'잠깐 멈추기':left===0?'한 번 더 보기':left===60?'1분 재기':'이어서 보기';
}
function stop(){if(timer!==null)clearInterval(timer);timer=null;timerText()}
function tick(){
 left=Math.max(0,Math.ceil((end-Date.now())/1000));
 if(!left){stop();one('.timer .sr').textContent='1분이 지났어요. 먼저 본 것을 나누세요.'}
 else timerText();
}
clock.addEventListener('click',()=>{
 if(timer!==null){stop();return}
 if(!left)left=60;end=Date.now()+left*1000;
 one('.timer .sr').textContent='관찰을 시작했어요.';timer=setInterval(tick,200);timerText();
});
function show(){
 if(modal.open)modal.close();
 const m=location.hash.match(/^#([1-8])$/);page=m?Number(m[1]):1;
 left=60;stop();one('.timer .sr').textContent='';
 slides.forEach((s,k)=>{s.hidden=k!==page-1;steps[k].classList.toggle('seen',k<page-1);if(k===page-1)steps[k].setAttribute('aria-current','step');else steps[k].removeAttribute('aria-current')});
 one('.pos').textContent=page+' / 8';
 back.href=page===1?'index.html#stories':'#'+(page-1);back.textContent=page===1?'목차':'← 이전';
 forward.href=page===8?forward.dataset.next:'#'+(page+1);
 forward.textContent=page===8?(book.dataset.index==='7'?'목차로　→':'다음 이야기　→'):page===1?'펼치기　→':'다음　→';
 passStamps();
 document.title=stem+' · '+page+'/8 · 징검다리 1월호';
 if(m)one('h2',slides[page-1]).focus({preventScroll:true});
 window.scrollTo(0,0);
}
window.addEventListener('hashchange',show);show();
const hint=one('.s3 .hint'), replay=one('.again'), narrow=window.matchMedia('(max-width:800px)');
function placeClue(){
 const anchor=narrow.matches?one('.s3 .art'):one('.clues');
 if(narrow.matches)anchor.append(hint,replay);
 else anchor.after(hint,replay);
}
placeClue();narrow.addEventListener?.('change',placeClue);
const clueButtons=all('[data-no]'),texts=all('.s3 template');
clueButtons.forEach(b=>b.addEventListener('click',()=>{
 clueButtons.forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.no===b.dataset.no)));

 one('.hint').textContent=texts[+b.dataset.no-1].content.textContent;
 if(b.classList.contains('spot'))one('.clue[data-no="'+b.dataset.no+'"]').focus({preventScroll:true});
 all('.spot').forEach(o=>o.hidden=true);
 replay.hidden=false;
 if(narrow.matches){
  const r=hint.getBoundingClientRect();
  if(r.top<0||r.bottom>one('.pager').getBoundingClientRect().top)hint.scrollIntoView({block:'center'});
 }
}));
one('.again').addEventListener('click',()=>{
 all('.spot').forEach(o=>o.hidden=false);
 clueButtons.forEach(o=>o.setAttribute('aria-pressed','false'));
 one('.hint').textContent='그림의 번호나 단어를 눌러 보세요.';
 one('.again').hidden=true;
 one('.spot').focus({preventScroll:true});
});
const toggle=all('[data-show]');
toggle.forEach(b=>b.addEventListener('click',()=>{
 const idx=Number(b.dataset.show);
 all('.s7 figure').forEach((el,n)=>el.hidden=n!==idx);
 toggle.forEach((other,n)=>other.setAttribute('aria-pressed',String(n===idx)));
 if(one('.s7 .art').getBoundingClientRect().top<0)one('.s7').scrollIntoView({block:'start'});
}));
one('[data-stamp]').addEventListener('click',ev=>{
 let id=Number(ev.currentTarget.dataset.stamp);if(stamps.has(id))stamps.delete(id);else stamps.add(id);
 if(fromFile){try{const u=new URL(location.href);u.searchParams.set('read',[...stamps].sort().join(''));history.replaceState(null,'',u)}catch{}}
 drawStamps();try{localStorage.setItem(key,JSON.stringify([...stamps]))}catch{one('[data-count]').textContent+=' · 이 화면에서만 유지돼요.'}
});
all('.zoom').forEach(b=>b.addEventListener('click',()=>{
 const p=one('img',b);zoomed.src=p.src;zoomed.alt=p.alt;zoomed.classList.remove('big');
 if(modal.showModal){modal.showModal();modal.scrollTo(0,0)}else window.open(p.src,'_blank','noopener');
}));
zoomed.addEventListener('click',()=>zoomed.classList.toggle('big'));
modal.addEventListener('click',ev=>{if(ev.target===modal)modal.close()});
function move(delta){
 let number=page+delta;
 if(number>=1&&number<=8)location.hash=String(number);
}
window.addEventListener('keydown',ev=>{
 if(modal.open||ev.metaKey||ev.altKey||ev.ctrlKey||ev.shiftKey||ev.defaultPrevented)return;
 if(ev.key==='ArrowLeft'||ev.key==='ArrowRight'){ev.preventDefault();move(ev.key==='ArrowRight'?1:-1)}
});
let touch=null;
book.addEventListener('touchstart',e=>{touch=!modal.open&&e.touches.length===1?e.touches[0]:null},{passive:true});
book.addEventListener('touchcancel',()=>touch=null,{passive:true});
book.addEventListener('touchend',ev=>{
 if(!touch||ev.touches.length||modal.open)return;
 const dx=touch.clientX-ev.changedTouches[0].clientX,dy=touch.clientY-ev.changedTouches[0].clientY;touch=null;
 if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*2)move(dx>0?1:-1);
},{passive:true});
})();
