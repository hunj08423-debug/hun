// 자료실의 화면 크기로 전환한다. 좁은 PC 도우미는 PC 서재 그대로 사용한다.
window.createMobilePanel=function(box,full,inside,esc){
'use strict';
const $=id=>document.getElementById(id),current=$('askCurrent'),bar=box.querySelector('.ask-top');
const search=$('mobileSearch'),source=$('mobileSource'),brand=$('askSiteName'),title=brand.textContent;
const setReady=(node,ready)=>{
 for(const b of node.querySelectorAll('.mobilePrompts button'))if(b.disabled===ready)b.disabled=!ready;
};
function mode(){
 document.documentElement.classList.toggle('guide-phone',full.matches);
 brand.textContent=full.matches?'자료 길잡이':title;
}
mode();full.addEventListener('change',mode);
function alignMenu(){
 if(!full.matches)return;
 const left=current.getBoundingClientRect().left-box.getBoundingClientRect().left;
 box.style.setProperty('--bar-end',bar.offsetHeight+'px');
 box.style.setProperty('--book-start',Math.max(6,Math.min(left,box.clientWidth-268))+'px');
}
new ResizeObserver(alignMenu).observe(bar);
function layout(ready,selected,talk){
 search.hidden=!full.matches||!ready||selected||talk;
 source.hidden=!full.matches||!selected;
 setReady(box,ready);
}
function referenceState(open){
 source.setAttribute('aria-expanded',String(open));
 source.setAttribute('aria-label',open?'자료 닫기':'자료 보기');
}
search.onclick=()=>inside('scope')?.click();
source.onclick=()=>$('askGuideFrame')?.contentWindow.mobileDesk?.toggle();
const cases=[
 ['아이의 말을 끝까지 듣고 싶어요','아이 이야기를 끝까지 들어 주는 법을 배우고 싶어요. 교사가 먼저 읽을 책과 대목을 추천해 주세요.','M5 11a7 7 0 0 1 14 0c0 3-1.5 4-4 6-2 1.5-1.7 5-5 5-2 0-3-1.5-3-3M9 11a3 3 0 1 1 4 2.8L12 16'],
 ['슬픔에 잠긴 친구를 어떻게 위로할까요?','슬픔에 잠긴 친구를 위로하기 전에 제가 먼저 읽어 볼 책이 있을까요?','M20 5c-2.5-2.4-6-1-8 1.5C10 4 6.5 2.6 4 5c-3.8 3.9-1 8.1 8 15 9-6.9 11.8-11.1 8-15Z'],
 ['루이스는 교만을 어떻게 설명하나요?','『순전한 기독교』에서 루이스가 교만을 다루는 대목을 찾아주세요.','M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1Zm0 0v14'],
 ['공동체에 실망했을 때 읽을 책이 있나요?','공동체에 실망했을 때 함께 읽을 책이 있나요?','M11 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0ZM2 20a6 6 0 0 1 12 0M15 6a3 3 0 0 1 0 6m2 3a5 5 0 0 1 5 5']
];
function addQuestions(greeting,season,candle){
 const questions=document.createElement('section');questions.className='firstQuestions';
 const svg=p=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>';
 questions.innerHTML='<h3>이렇게 물어보세요</h3><div class="mobilePrompts">'+cases.map(([label,q,path])=>
  '<button type="button" data-ask="'+esc(q)+'"><i>'+svg(path)+'</i><span>'+esc(label)+'</span>'+svg('M7 17 17 7M7 7h10v10')+'</button>').join('')+'</div>';
 if(season){
  const card=document.createElement('button');card.type='button';card.className='mobileSeason';
  card.innerHTML='<span class="flame">'+candle+'</span><span><small>이번 절기</small><b>'+esc(season)+' 자료 둘러보기</b></span>'+svg('m9 6 6 6-6 6');
  card.onclick=()=>{const week=greeting.querySelector('.ask-week');week.classList.toggle('unfolded');card.setAttribute('aria-expanded',String(week.classList.contains('unfolded')));if(week.classList.contains('unfolded'))week.scrollIntoView({block:'nearest'})};
  card.setAttribute('aria-expanded','false');questions.append(card);
 }
 greeting.firstElementChild.after(questions);
 setReady(questions,!!inside("chat")?.onsubmit);
}

return {addQuestions,layout,alignMenu,referenceState};
};
