'use strict';
// The saved state contains dates, scene indexes and a self-rating. Answers live only in mount().
const Journey=(()=>{
 const stories={
  ...Object.fromEntries(Object.entries(STEP_STORIES).filter(([,s])=>s.coach).reverse().map(([key,{base,coach}])=>
    [base.picture,[base.name,coach.short,'#steps/'+key]])),
  table:['다은','“혼자 먹을 거면 여기까지 왜 왔겠어요?”','#steps/table-3'],
  forgive:['하린','“왜 맨날 저만 용서해야 돼요?”','#steps/forgive-3'],
  pet:['서아','“콩이도 천국에 갔어요?”','#steps/loss-3'],
  trust:['현우','“선생님한테만 얘기했잖아요.”','#steps/trust-3'],
  letter:['윤재','“그분들은 천국에 못 가요?”','#steps/care-3'],
  origins:['수아','“아까 뭘 확인하셨다는 거예요?”','#steps/science-3'],
  noise:['태윤','“귀가 아파서 나왔는데 그게 왜 믿음 문제예요?”','#steps/noise-3'],
  evidence:['채원','“부활했다는 걸 어떻게 아냐고요.”','#steps/evidence-3'],
  exit:['도윤','“두고 온 기타만 찾고 싶은데요.”','#steps/choice-3']
 };
 const days=[0,1,3,7,14];
 const titles=['친구들 옆에 앉고 싶은 다빈','다음 주를 묻지 말라는 성준','열쇠를 내려놓는 도윤','다시 데려오라는 부장 선생님','기타를 찾으러 온 도윤'];
 const art=['duty','table','exit','trust','exit'];
 const pair='#pair/course/check';
 const photo=id=>id==='pet'?'https://christculture-note-media.skippingtruffle.chatgpt.site/assets/films/pet4.webp':'https://christculture-note-media.skippingtruffle.chatgpt.site/assets/field/'+id+'.webp';
 const next=()=>icon('down',19);
 const date=(from,n)=>new Date(Date.parse(from+'T00:00:00Z')+86400000*n).toISOString().slice(0,10);
 const due=r=>!!r?.due&&r.due<=dateKey();
 const session=()=>local.training;
 const record=id=>Object.hasOwn(stories,id)&&AFTER_SCENES[id][local.after?.[id]?.branch]?local.after[id]:null;
 const save=()=>persist()?'':'<p role="alert" class="jr-fine">이 브라우저에 저장하지 못했어요. 창을 닫으면 기록이 사라질 수 있어요.</p>';
 const heading=(i,extra)=>extra?'한 번 더 · '+COURSE_CARDS[i].extra.name:titles[i];
 const badge=i=>i?days[i]+'일 뒤':'첫날';
 function schedule(id,branch){
   if(!Object.hasOwn(stories,id)||!Number.isInteger(branch)||!AFTER_SCENES[id][branch])return;
   const r=record(id);
   local.after??={};
   local.after[id]={branch,due:r?.due&&r.branch===branch?r.due:date(dateKey(),7)};
   if(!persist())toast('이 브라우저에 다음 날짜를 저장하지 못했어요.');
 }
 const entry=(href,pic,label,copy)=>`<a class="jr-entry" href="${href}"><img src="${photo(pic)}" alt=""><span><small>${label}</small><strong>${esc(copy)}</strong></span>${next()}</a>`;
 function invite(id){
  const [name,,start]=stories[id],r=record(id);
  return r?entry('#training/after/'+id,id,due(r)?'오늘 만날 이야기':r.due?md(r.due)+' 예정 · 미리 해 보기':'다시 연습하기',name+'의 이야기 · 일주일 뒤'):
   entry(start,id,'다음 만남으로 이어지는 실전',name+'의 이야기 처음부터');
 }
 const hub=()=>entry('#training','exit','복습 일정 · 2주 과정',session()||local.after||local.pairCheck?'실전 대화 이어가기':'실전 대화 연습하기');
 function today(){
   const list=[];
   for(const id of Object.keys(stories)){
     const r=record(id);
     if(due(r))list.push({when:r.due,html:entry('#training/after/'+id,id,'일주일 뒤 · '+stories[id][0]+'의 다음 말','“'+AFTER_SCENES[id][r.branch].line+'”')});
   }
   const tr=session(),p=local.pairCheck;
   if(due(tr))list.push({when:tr.due,html:entry('#training/course',art[tr.index],'오늘의 복습 · 2주 과정',heading(tr.index,tr.extra))});
   if(due(p))list.push({when:p.due,html:entry(pair,'table','함께 점검할 날이에요','2주 전과 어떻게 달라졌을까요?')});
   return list.sort((a,b)=>a.when.localeCompare(b.when))[0]?.html||hub()
 }
 const home=()=>'<div id="jr-home">'+today()+'</div>';
 function refresh(){const el=document.getElementById('jr-home');if(el&&document.visibilityState==='visible')el.innerHTML=today()}
 document.addEventListener('visibilitychange',refresh);
 window.addEventListener('pageshow',refresh);
 const btn=(act,label,cl='btn')=>`<button type="button" class="${cl}" data-j="${act}">${label}</button>`;
 const a=(href,label,cl='jr-link')=>`<a class="${cl}" href="${href}">${label}</a>`;
 function cover(){
   const tr=session(),all=tr?.finished,waiting=tr&&!all&&!due(tr);
   const i=all?0:tr?.index||0;
   const txt=all?'다섯 장면을 마쳤어요':!tr?'붙잡고 싶을 때':tr.extra?['소은의 공과 책','유빈의 빈자리','승현의 마지막 연습','독창을 거절한 은채','해원의 사진'][i]:titles[i];
   const list=Object.keys(stories).sort((x,y)=>Number(due(record(y)))-Number(due(record(x))));
   const p=local.pairCheck;
   return `<div class="jr-hero"><img src="${photo(art[i])}" alt="">
      <div><p>${icon('leaf',18)} 2주 연습 · ${tr&&!all?(tr.extra?'보충 연습':(i+1)+' / 5'):'다섯 번의 만남'}</p>
      <h2>${txt}</h2>
      <p>${!tr?'봉사를 쉬겠다는 아이에게 뭐라고 하시겠어요?':all?'처음 듣는 질문에서도 달라진 점을 찾아보세요.':waiting?md(tr.due)+'에 이어 가요. 미리 해 봐도 기록은 그대로예요.':'오늘은 이 장면에서 두 마디만 연습해요.'}</p>
      ${a('#training/course',(all?'과정 돌아보기':waiting?'미리 연습하기':tr?'오늘의 연습 이어가기':'첫 장면 시작하기')+next(),'jr-start')}</div></div>
    <div class="jr-pad">
      <details class="jr-curriculum"><summary>2주 일정과 미리 보기 ${icon('down',19)}</summary>
      <p>미리 해 본 연습은 진도에 남지 않아요. 둘이서 변화를 살펴보려면 첫 연습 전에 아래에서 첫 대화를 나눠 보세요. 어렵게 느껴지면 다음 날에 다른 짧은 장면을 한 번 더 만나요.</p>
      ${days.map((n,k)=>a('#training/try/'+k,'<b>'+badge(k)+'</b><span>'+titles[k]+'</span>'+next(),'jr-lesson')).join('')}
      </details>
      <a href="${pair}" class="jr-pair">${icon('chat',24)}<span><b>둘이서 변화 살펴보기</b><small>${p?.after?'두 기록 비교하기':p?.due?due(p)?'새 질문으로 확인할 시간이에요':md(p.due)+'에 두 번째 대화':'시작 전과 2주 뒤 · 휴대폰 한 대'}</small></span>${next()}</a>
      <div class="jr-title"><h2>일주일 뒤, 다시 만나면</h2></div>
      <p class="jr-explain">먼저 한 장면을 골라 보세요. 오늘 어떻게 대처했는지에 따라 다음 이야기가 달라져요.</p>
      <div class="jr-list">${list.map(id=>{
       const [name,quote,entryPoint]=stories[id],r=record(id);
       const start=r&&(id==='pet'||id==='exit')&&AFTER_SCENES[id][r.branch]!==STEP_STORIES[id==='pet'?'loss-3':'choice-3'].follow?(id==='pet'?'#first-word':'#mentor/exit'):entryPoint;
       return `<div>${entry(r?'#training/after/'+id:start,id,!r?name:due(r)?name+' · 오늘의 후속 대화':r.due?name+' · '+md(r.due)+' 예정 · 미리 보기':name+' · 후속 대화 다시 보기',r&&(!r.due||due(r))?'“'+AFTER_SCENES[id][r.branch].line+'”':quote)}
       ${r?a(start,'첫 장면 다시 연습하기','jr-inline'):id==='pet'?a('#film/pet/answer','빨간 목줄 장면으로','jr-inline'):''}</div>`
      }).join('')}</div>
      <div class="jr-links">${a('#steps','단계별 연습')+a('#today','오늘의 질문')}</div>
      <details class="jr-curriculum"><summary>연습 기록 관리 ${icon('down',19)}</summary><p>이 브라우저에 진도, 복습 날짜, 고른 난이도와 이야기 전개 번호, 두 분이 표시한 항목만 남겨요. 첫 장면을 다시 연습해 다른 행동을 고르면 그날부터 일주일 뒤에 새 이야기가 이어져요. 작성한 문장은 저장하지 않아요.</p>
      <button class="jr-link" data-sheet="clearSteps">훈련 기록 지우기</button></details>
    </div>`
 }
 // The next target is anchored to the first day. Delayed sessions never require two drills on one day.
 function advance(tr,rating,today){
   const start=tr?.start||today,i=tr?.index||0;
   const tomorrow=date(today,1);
   if(rating===2&&!tr?.extra)return {start,index:i,extra:true,due:tomorrow,rating};
   if(i===days.length-1)return {start,index:i,finished:true,rating};
   const target=date(start,days[i+1]);
   return {start,index:i+1,due:target>tomorrow?target:tomorrow,rating};
 }
 const view=()=>`<article id="journey" class="mt-session"><header class="mt-head"><button type="button" class="icon-btn" data-j="back" aria-label="뒤로">${icon('down',23)}</button><h1>실전 대화 연습</h1>${a('#today',icon('close',24)+'<span class="mt-hidden">오늘의 질문으로 닫기</span>','icon-btn')}</header><div class="mt-meter"><span></span></div><div class="mt-body" tabindex="-1"></div></article>`;
 let clean;
 function unmount(){clean?.();clean=null}
 function mount(){
   const [,mode,key]=route(),root=$('#journey'),pane=root.querySelector('.mt-body'),meter=root.querySelector('.mt-meter span');
   const scope=new AbortController(),opts={signal:scope.signal};
   let lines=['',''],phase='',at=0;
   const tr=session(),after=mode==='after'?record(key):null;
   const preview=mode==='try'||(after?!due(after):!!(tr&&!tr.finished&&!due(tr)));
   const i=mode==='try'?Number(key):tr?.index||0;
   const extra=mode!=='try'&&!!tr?.extra;
   const card=after?AFTER_SCENES[key][after.branch]:extra?COURSE_CARDS[i]?.extra:COURSE_CARDS[i];
   const name=after?stories[key][0]:card?.name;
   const image=after?key:art[i];
   function paint(stage,html,progress=0){
     phase=stage;root.dataset.at=stage;
     meter.style.width=progress+'%';
     pane.innerHTML=html;
     pane.focus({preventScroll:true});window.scrollTo(0,0)
   }
   const note=(head,copy)=>`<div class="jr-coach"><b>${head}</b><p>${esc(copy)}</p></div>`;
   const little=(link,text)=>a(link,text,'jr-link');
   function done(text,description,more=''){
     lines.fill('');
     paint('done',`<div class="jr-pad jr-done"><img src="https://christculture-note-media.skippingtruffle.chatgpt.site/assets/sparrow.webp" width="84" height="84" alt="참새 코치">
       <h2>${esc(text)}</h2><p>${description}</p>${more}
       ${a('#training','연습 목록으로','btn')}${little('#today','오늘의 질문')}</div>`,100)
   }
   function prompt(k){
     at=k;
     const help=!after&&i===0&&!extra;
     const hint=!after&&k&&!extra&&tr?.rating===1&&mode!=='try';
     const ask=k?after?card.again:'“'+card.push+'”':'“'+card.line+'”';
     const sub=after?'일주일 뒤':extra?'한 번 더':badge(i);
     paint(k?'second':'first',`${k?'':'<img class="jr-wide" src="'+photo(image)+'" alt="">'}
       <div class="jr-pad">
       ${preview?'<p class="jr-preview">'+(!after&&mode==='try'?'미리 보기':(after||tr).due?'미리 연습하기':'다시 연습하기')+' · 기록은 바뀌지 않아요</p>':''}
       ${k?`<details class="jr-recall"><summary>앞선 대화</summary><p>“${esc(card.line)}”</p><b>${esc(lines[0]||'직접 말해 봤어요.')}</b></details>`:`<p class="jr-setting">${esc(after?card.setup:card.setting)}</p>`}
       <p class="mt-speaker">${sub} · ${esc(k&&after?'이어지는 말':name)} · ${k+1}/2</p>
       <h2>${esc(ask)}</h2>
       ${!k&&help?note('처음엔 예시와 함께','“'+card.example+'”'):''}
       ${hint?'<details class="jr-recall"><summary>막히면 한 가지 힌트</summary><p>'+esc(card.secondCue)+'</p></details>':''}
       <label class="mt-label" for="mt-line">${k?'이번엔 어떻게 답하시겠어요?':help?'내 말투로 바꿔 볼까요?':'내 첫마디'}</label>
       <textarea id="mt-line" maxlength="200" rows="2" autocomplete="off" spellcheck="false" placeholder="실명이나 연락처는 빼 주세요.">${esc(lines[k])}</textarea>
       <p class="mt-error" role="alert"></p>${btn('advance',k?'내 말 살펴보기':'다음 말 듣기')}
       ${btn('spoken','입력 없이 말해 봤어요','jr-link')}
       ${k?btn('pause','말을 더 하지 않고 기다렸어요','jr-link'):''}
       <p class="jr-fine">가상 장면이에요. 답변은 저장하거나 녹음하지 않아요.</p></div>`,k?56:21)
   }
   function review(){
     paint('review',`<div class="jr-pad"><p class="mt-speaker">참새 코치 · 두 마디 돌아보기</p>
       <h2>내가 한 말에서 짚어 볼까요?</h2>
       ${lines.map((line,j)=>`<section class="jr-review">
         <p>${esc(j?after?card.again:'“'+card.push+'”':'“'+card.line+'”')}</p>
         <strong>${line?esc(line):'직접 한 말을 떠올려 보세요.'}</strong>
         ${note(j?'두 번째 말':'첫마디',j?card.againCue||card.secondCue:card.cue)}
         <details><summary>다른 말 한 가지</summary><p>“${esc(j?card.againExample||card.secondExample:card.example)}”</p></details>
         ${btn('edit'+j,'다시 답해 보기','jr-edit')}</section>`).join('')}
       ${preview?btn('complete','연습 마치기'):after?btn('complete','오늘의 대화 마치기'):`<div class="jr-rating">
         <img alt="" src="https://christculture-note-media.skippingtruffle.chatgpt.site/assets/sparrow.webp" width="56" height="56"><h2>오늘은 어떠셨어요?</h2>
         <p>하나를 고르면 다음 일정이 정해져요.</p>
         ${['자연스럽게 대답했어요','조금 고민했지만 할 수 있었어요','막상 답하려니 어려웠어요'].map((text,r)=>{
           const t=advance(tr,r,dateKey());
           return btn('rate'+r,'<b>'+text+'</b><small>'+(t.finished?'2주 연습 마치기':md(t.due)+' · '+(t.extra?'다른 상황으로 한 번 더':r?'다음 장면 · 힌트 선택 가능':'다음 장면 · 도움 없이'))+'</small>','jr-rate')
         }).join('')}</div>`}</div>`,82)
   }
   function back(){
     if(phase==='review')return prompt(1);
     if(phase==='second')return prompt(0);
     go(phase==='index'?'#today':'#training')
   }
   function endCourse(warning=''){
     done('다섯 장면을 마쳤어요.','처음 만나는 질문으로 두 분이 연습해 보세요. 대답한 내용을 점수로 매기지 않고 직접 관찰한 행동을 확인해요.',
       warning+a(pair,'둘이서 확인하기','jr-link')+btn('restart','2주 과정 처음부터 다시 하기','jr-link'))
   }
   root.addEventListener('click',e=>{
     const k=e.target.closest('[data-j]')?.dataset.j;
     if(!k)return;
     if(k==='back')return back();
     if(k==='restart'&&phase==='done'&&session()?.finished){
       delete local.training;persist();return go('#training/course')
     }
     if(phase==='first'||phase==='second'){
       if(!['advance','spoken','pause'].includes(k))return;
       const field=pane.querySelector('textarea'),v=field.value.trim();
       const msg=k==='advance'?(v?TalkCheck(v):'먼저 한마디를 적어 주세요.'):'';
       if(msg){pane.querySelector('.mt-error').textContent=msg;field.focus();return}
       const line=k==='advance'?v:k==='pause'?'말없이 기다렸어요.':'';
       if(!at&&line!==lines[0])lines[1]='';
       lines[at]=line;
       return at?review():prompt(1)
     }
     if(phase!=='review')return;
     if(k==='edit0'||k==='edit1')return prompt(+k.at(-1));
     if(preview&&k==='complete')return done('연습을 마쳤어요.','기존 진도나 예정일은 그대로예요.');
     if(after&&k==='complete'){
       local.after[key]={branch:after.branch,done:dateKey()};
       return done('오늘의 대화를 마쳤어요.','지난주에 한 말과 오늘 한 행동이 이어졌는지 떠올려 보세요.'+save(),little(stories[key][2],name+'의 첫 장면 다시 보기'))
     }
     if(!after&&!preview&&/^rate[012]$/.test(k)){
       const t=local.training=advance(tr,+k.at(-1),dateKey());
       const warning=save();
       if(t.finished)return endCourse(warning);
       return done(md(t.due)+'에 다시 만나요.',(t.extra?'비슷한 상황을 다른 사람과 짧게 연습해요.':'다음엔 ‘'+heading(t.index,false)+'’ 장면으로 이어져요.')+warning)
     }
   },opts);
   clean=()=>{scope.abort();lines.fill('');pane.replaceChildren()};
   window.addEventListener('pagehide',()=>{lines.fill('');if(phase==='review'||phase==='second'||phase==='first')prompt(0)},opts);
   if(mode==='after'&&!after)return paint('missing','<div class="jr-pad"><h2>첫 장면부터 만나 볼까요?</h2>'+(Object.hasOwn(stories,key)?invite(key):a('#training','연습 목록으로'))+'</div>');
   if(mode==='course'&&tr?.finished)return endCourse();
   if(after||mode==='course'||(mode==='try'&&/^[0-4]$/.test(key)))return prompt(0);
   paint('index',cover())
 }
 return {view,mount,unmount,hub,home,invite,schedule,refresh}
})();
