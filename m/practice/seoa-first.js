'use strict';
// A bridge to the existing mobile scenes. The original QPFirst player alone
// handles sound, permission, text-only playback, cancellation and timing.
const SeoaFirst=(()=>{
 let playing=false;
 function open({again=false,always=false,preference=()=>{},finish,cancel}){
   if(playing)return;
   if(!window.QPFirst?.open){finish();return}
   playing=true;
   const targets=Array.from(document.querySelectorAll('#main,#top,#dock')).filter(node=>!node.inert);
   targets.forEach(node=>node.inert=true);
   const restore=()=>targets.forEach(node=>node.inert=false);
   const scope=new AbortController();
   let scene,navigating=false;
   const stop=event=>{
     navigating=event.type==='popstate'||!event.persisted;
     scene?.querySelector('.fs-skip')?.click();
   };
   window.QPFirst.open({again,done(result){
     scope.abort();
     restore();
     playing=false;
     if(navigating)return;
     if(result.skipped)return cancel();
     return finish();
   }});
   scene=document.querySelector('body > .fs:not(.bye)');
   if(!scene){restore();playing=false;return cancel()}
   scene.classList.add('mobile-first');
   const repeat=scene.querySelector('.fs-each input');
   if(repeat){
     repeat.checked=always;
     repeat.addEventListener('change',()=>preference(repeat.checked),{signal:scope.signal});
   }
   const start=scene.querySelector('.fs-b.k');
   if(start&&!scene.querySelector('.fs-rights'))start.textContent='첫 장면 시작';
   window.addEventListener('popstate',stop,{capture:true,signal:scope.signal});
   window.addEventListener('pagehide',stop,{once:true,signal:scope.signal});
 }
 return {open,get playing(){return playing}};
})();

function afterSeoa(){
  // The review links select an existing destination without adding a chooser
  // to the learner's screen. All other sessions keep their usual routes.
  const next=new URLSearchParams(location.search).get('next');
  if(next==='story') {
    return practice('pet',false,'day-after-opening');
  }
  if(next==='film')return go('#film/pet');
  if(next==='talk')return go('#talk/pet');
  FirstWord.clear();
  go('#first-word');
}
function startSeoa(again=false){
  const photo=new Image();
  photo.src=scene('pet').photo;
  const remember=()=>{
    if(local.opening!=='always')local.opening='seen';
    persist();
  };
  SeoaFirst.open({
    again,always:local.opening==='always',
    preference:checked=>{local.opening=checked?'always':'seen';persist()},
    cancel(){
      remember();
      // A shared opening link can arrive while a previous exercise is still mounted.
      if(!document.querySelector('#dock a')||(!again&&location.hash==='#today')){
        render();window.scrollTo(0,0);
      }
    },
    finish(){remember();afterSeoa()}
  });
}
