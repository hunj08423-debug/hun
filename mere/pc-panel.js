// PC 첫 화면. 창을 줄일 때 원래 탐색 화면과 같은 대화 iframe을 그대로 쓴다.
window.createGuidePanel=function(box,reader,isReading,refresh,full){
'use strict';
const $=id=>document.getElementById(id);
const style=$('pcPanelStyle'),query=style.media,desktop=matchMedia(query);
const media={get matches(){return desktop.matches&&!full.matches}};
function setStyle(){style.media=full.matches?'not all':query}
setStyle();
const current=$('askCurrent'),nav=$('askNav'),homeLog=$('askLog');
const stage=document.createElement('div');
stage.id='pcStage';
homeLog.before(stage);
stage.append(reader,homeLog);
const samplePrompts=[
 ['아이 말을 끝까지 듣고 싶어요','아이 이야기를 끝까지 들어 주는 법을 배우고 싶어요. 교사가 먼저 읽을 책과 대목을 추천해 주세요.','M12 4a8 8 0 0 0-8 8v5a2 2 0 0 0 2 2h2v-7H4m8-8a8 8 0 0 1 8 8v5a2 2 0 0 1-2 2h-2v-7h4'],
 ['슬퍼하는 친구를 어떻게 위로할까요?','슬퍼하는 친구를 만날 때 먼저 읽어 볼 책을 추천해 주세요.','M12 21 3.7 12.5c-5-6.3 2.5-12.3 8.3-6.3 5.8-6 13.3 0 8.3 6.3Z'],
 ['자꾸 남과 비교하게 돼요','남과 나를 비교하는 마음을 돌아볼 수 있는 책이 있을까요?','M12 3v17m-5 1h10M3 7l18-2M6 7l-4 8h8L6 7m12-1-4 8h8l-4-8'],
 ['공동체에 실망했을 때는요?','공동체에 실망했을 때 읽어 볼 대목을 찾아주세요.','M3 10 12 3l9 7M5 9v11h14V9M10 20v-6h4v6']
];

const original=new WeakMap();
function arrange(hi,on){
 if(!hi || hi.classList.contains('pcStart')===on)return;
 if(!on){
   hi.replaceChildren(...original.get(hi));
   hi.classList.remove('pcStart');original.delete(hi);
   return;
 }
 const examples=hi.querySelector('.ask-more'),label=hi.querySelector('.ask-lb'),welcome=hi.querySelector('p');
 if(!examples||!label||!welcome)return;
 original.set(hi,[...hi.childNodes]);
 const prompts=examples.cloneNode(false),heading=label.cloneNode(false),title=welcome.cloneNode(false);
 examples.replaceWith(prompts);label.replaceWith(heading);welcome.replaceWith(title);
 hi.classList.add('pcStart');
 title.innerHTML='<strong role="heading" aria-level="2">어떤 자료를 찾으세요?</strong><span>궁금한 점을 적어 주시면 검토한 책과 영상에서 찾아드려요.</span>';
 heading.textContent='이렇게 물어보세요';
 samplePrompts.forEach(([caption,question,path])=>{
   const b=document.createElement('button');b.type='button';b.dataset.ask=question;
   b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+path+'"/></svg><span>'+caption+'</span>';
   prompts.append(b);
 });

}
const alignMenu=()=>{
 if(!media.matches || !box.classList.contains('focus-work'))return;
 const r=current.getBoundingClientRect(),p=box.getBoundingClientRect();
 nav.style.setProperty('--menu-x',Math.max(8,Math.min(r.left-p.left-6,p.width-260))+'px');
 nav.style.setProperty('--menu-y',box.querySelector('.ask-top').offsetHeight+'px');
};

// --guide-input은 footer 높이만 담는다. 첫 화면에서 그 위의 보관함 줄과 여백도 포함한다.
let homeControls=null;
function measureControls(){
 if(homeControls)reader.style.setProperty('--pc-controls',homeControls.offsetHeight+'px');
}
const controlsObserver=new ResizeObserver(measureControls);
function layout(){
 const start=homeLog.querySelector(':scope>.hi'),active=media.matches&&isReading();
 arrange(start,active);
 const body=$('askGuideFrame')?.contentDocument?.body;
 const main=!!(active&&body&&box.classList.contains('reader-home')&&!box.classList.contains('min')&&
   homeLog.childElementCount===1&&start?.classList.contains('pcStart')&&box.clientWidth>=740);
 const height=box.clientHeight;
 box.classList.toggle('pcWide',main);
 box.classList.toggle('pcLow',main&&height<855);
 if(body){
   body.classList.toggle('welcomeInput',main);
   body.classList.toggle('highWindow',main&&height>=975);
   body.classList.toggle('lowWindow',main&&height<855);
 }
 if(main)box.style.setProperty('--pc-h',height/100+'px');
 const controls=active&&box.classList.contains('reader-home')?body?.querySelector('main'):null;
 if(controls!==homeControls){
   controlsObserver.disconnect();
   homeControls=controls;
   if(controls){
     measureControls();
     controlsObserver.observe(controls);
   }
   else reader.style.removeProperty('--pc-controls');
 }
}
for(const rule of [desktop,full])rule.addEventListener('change',()=>{setStyle();refresh();layout();alignMenu()});
new ResizeObserver(alignMenu).observe(box.querySelector('.ask-top'));
let inWideLayout=false;
new ResizeObserver(()=>{
 const wide=media.matches&&box.clientWidth>=740;
 if(wide!==inWideLayout){inWideLayout=wide;refresh()}
 layout();
}).observe(box);
return {get enabled(){return media.matches},layout,alignMenu};
};
