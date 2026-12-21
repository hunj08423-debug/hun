import {storybook,animateStudy,studyArt} from './pc-films.js?v=1';

// 이 모듈과 그림, 스타일은 PC 도우미를 열 때만 불러온다.
export const stylesReady=new Promise((resolve,reject)=>{
 const sheet=document.createElement('link');
 sheet.rel='stylesheet';
 sheet.onload=resolve;
 sheet.onerror=reject;
 sheet.href=new URL('./pc-wait.css?v=1',import.meta.url).href;
 document.head.append(sheet);
});

// 한 묶음에서 각 편이 한 번씩 나오고, 묶음의 경계에서도 같은 배경이 이어지지 않는다.
export function makePicker(series){
 let left=[],previous;
 return ()=>{
  if(!left.length)left=series.map((_,id)=>id);
  const counts=new Map();
  let required;
  for(const id of left){
   const group=series[id].group;
   const count=(counts.get(group)||0)+1;
   counts.set(group,count);
   if(count>left.length/2)required=group;
  }
  // 절반 넘게 남은 배경을 먼저 써야 마지막까지 서로 다른 배경을 고를 수 있다.
  const pool=left.filter(id=>series[id].group!==previous&&(required===undefined||series[id].group===required));
  const chosen=pool[Math.floor(Math.random()*pool.length)];
  left.splice(left.indexOf(chosen),1);
  previous=series[chosen].group;
  return chosen;
 };
}

export function createWaitFilms({el,button}){
 const {series,render}=storybook(),pick=makePicker(series);
 const choices=new WeakMap();
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');

 function mount(box){
  const head=box.querySelector('.wait-head'),foot=box.querySelector('.wait-foot');
  if(!head||!foot)return;
  const stage=head.querySelector('strong'),lights=head.querySelector('.wait-steps');
  const link=foot.querySelector('a'),restore=box.querySelector('.recovery-option');
  const original=Array.from(foot.childNodes);
  if(!choices.has(box))choices.set(box,{id:pick(),paused:reduce.matches,elapsed:null});
  const state=choices.get(box),film=series[state.id];
  if(state.elapsed===null)state.elapsed=state.paused?film.poster:0;

  const scene=button('',()=>{state.paused=!state.paused;sync()},'ow-scene');
  let draw;
  if(film.paint){
   const canvas=el('canvas');
   canvas.width=1200;canvas.height=500;
   canvas.setAttribute('aria-hidden','true');
   scene.append(canvas);
   const ctx=canvas.getContext('2d',{alpha:false});
   draw=t=>render(ctx,state.id,t);
  }else{
   scene.innerHTML=studyArt;
   draw=animateStudy(scene.firstElementChild);
  }
  draw(state.elapsed);
  const badge=el('span','ow-pause');
  badge.setAttribute('aria-hidden','true');
  scene.append(badge);

  const notice=el('div','ow-leave'),note=el('div','ow-note'),actions=el('div','ow-actions');
  notice.append(el('span','ow-default','탭을 닫거나 이 페이지를 벗어나면 검색이 멈추고 저장하지 않은 대화가 사라져요.'),
   el('span','ow-restore','탭을 닫거나 이 페이지를 벗어나면 검색이 멈춰요. 복구한 질문은 다시 보내 주세요.'));
  note.append(el('strong','','도우미를 접어도 검색은 계속돼요. 답변이 오면 알려드려요.'),notice);

  let tick=0,last=0,visible=false,disposed=false;
  function loop(now){
   if(disposed||!scene.isConnected)return;
   if(!last)last=now;
   if(now-last>=1000/30-1){
    state.elapsed=(state.elapsed+Math.min(.25,(now-last)/1000))%30;
    last=now;
    try{draw(state.elapsed)}catch{dispose();return}
   }
   tick=requestAnimationFrame(loop);
  }
  function sync(){
   cancelAnimationFrame(tick);
   last=0;
   if(disposed)return;
   const label=state.paused?'재생':'일시 정지';
   scene.title=label;
   scene.setAttribute('aria-label',film.name+' · '+label);
   scene.classList.toggle('ow-paused',state.paused);
   if(visible&&!document.hidden&&!state.paused)tick=requestAnimationFrame(loop);
  }
  function preference(){state.paused=reduce.matches;sync()}
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  head.after(scene);
  box.classList.add('ow-wait');
  foot.replaceChildren(note);
  if(restore)actions.append(restore);
  if(link)actions.append(link);
  box.append(actions);
  observer.observe(scene);
  document.addEventListener('visibilitychange',sync);
  reduce.addEventListener('change',preference);
  sync();

  // 한 번만 위치를 맞춘다. 진행 문구가 바뀌어도 사용자가 읽던 곳을 따라가지 않는다.
  requestAnimationFrame(()=>{
   if(disposed||!box.isConnected)return;
   const pane=box.parentElement.parentElement;
   const offset=box.getBoundingClientRect().top-pane.getBoundingClientRect().top;
   if(offset>=pane.clientHeight||offset+box.offsetHeight<=0)return;
   const bottom=offset+box.offsetHeight-pane.clientHeight;
   if(offset<8)pane.scrollTop+=offset-8;
   else if(bottom>0)pane.scrollTop+=Math.min(offset-8,bottom+8);
  });
  let raw;
  function message(text,intent){
   if(disposed)return text;
   if(intent&&(intent.minorSelf||intent.safety&&intent.safety!=='normal')){
    state.paused=true;sync();
   }
   raw=text;
   const match=/^BGE로 후보를 비교하고 있어요\s*·\s*(\d+\/\d+)$/.exec(text);
   lights.dataset.detail=match?'BGE · '+match[1]:'';
   return match?'질문에 맞는 자료를 비교하고 있어요':text;
  }
  stage.textContent=message(stage.textContent);
  function dispose(){
   if(disposed)return;
   disposed=true;
   cancelAnimationFrame(tick);
   observer.disconnect();
   document.removeEventListener('visibilitychange',sync);
   reduce.removeEventListener('change',preference);
   if(!box.isConnected)return;
   scene.remove();actions.remove();
   box.classList.remove('ow-wait');
   delete lights.dataset.detail;
   stage.textContent=raw;
   foot.replaceChildren(...original);
   if(restore)box.append(restore);
  }
  return {dispose,message};
 }
 return {mount};
}
