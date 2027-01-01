'use strict';
// One day's short story. All continuations are human-readable authored lines.
// Nothing about which replies were chosen is put in history or persistent storage.
const DayStory=(()=>{
 const props=['hypo','pet','suffer','creation','war','inerrancy','loaves','jesa','tongues','catholic','interfaith','letter'];
 const objects=['노란 주스 팩','빨간 목줄','파란 우산','그림 공책','갈색 성경','파란 연필','반으로 나눈 빵','나무 액자','하늘색 명찰','은행잎 두 장','가방 두 개','쪽지'];
 const headlines={
  hypo:['선생님, 저 교회','계속 다녀야 돼요?'],
  creation:['과학이랑 성경,','둘 중 하나는 틀린 거예요?'],
  war:['그게 사랑의','하나님이 맞아요?'],
  inerrancy:['하나라도 틀리면','다 거짓말인 거예요?'],
  loaves:['빵 다섯 개로 오천 명을요?', '선생님은 진짜 믿어요?'],
  pet:['선생님, 우리 콩이도','천국에 갔어요?'],
  suffer:['하나님이 막을 수','있는 거 아니에요?'],
  jesa:['할아버지 제사 지내는데,','절해도 돼요?'],
  tongues:['저만 못 받았어요.','저는 성령을 못 받은 거예요?'],
  catholic:['그럼 우리 엄마는','구원 못 받아요?'],
  interfaith:['제일 친한 친구가 무슬림이에요.','그 친구는 지옥 가요?']
 };
 const supported=id=>Q.daily.includes(id)&&!!DAILY_STORIES[id]&&!!scene(id);
 function picture(id){
   const i=props.indexOf(id),x=[0,33.33,66.67,100][i%4],y=Math.floor(i/4)*50;
   return `<span class="story-prop" aria-hidden="true" style="--x:${x}%;--y:${y}%"></span>`;
 }
 function cover(id){
   const d=scene(id),[a,b]=headlines[id];
   const complete=local.lastStory===dateKey();
   return `<div class="cover story-cover">
    <div class="eyeline">${icon('sun',20)}오늘의 질문<i></i><span>${whenDay()}</span></div>
    <h1 class="story-title" data-story-title="${id}"><span>“${a}</span> <span>${b}”</span></h1>
    <p class="story-who">${esc(d.who)}</p>
    <div class="actions"><button class="btn light" data-day-open="${id}">${icon(complete?'refresh':'play',17)}<span data-day-cta>${complete?'다시 대화하기':'3초 대화 시작'}</span></button><button class="choose replay" data-first>${icon('refresh',17)}서아의 첫 질문</button></div>
    </div>`;
 }
 function shelf(){
   const start=Q.daily.indexOf(todayQ());
   return `<div class="story-index">${[...Q.daily.slice(start),...Q.daily.slice(0,start)].map((id,i)=>{
    const d=scene(id);
    return `<button data-day-open="${id}">${picture(id)}<span><small>${i?'':'오늘의 질문　'}${esc(d.name)} · ${esc(objects[props.indexOf(id)])}</small><b>${esc(d.caption)}</b></span></button>`;
   }).join('')}</div>`;
 }
 function session({d,root,paint,btn,head,writing,drafts,opts,timed,mentorButton=()=>''}){
   const id=d.id,story=DAILY_STORIES[id],started=dateKey(),isToday=todayQ()===id;
   const next=scene(Q.daily[(Q.daily.indexOf(id)+1)%Q.daily.length]);
   const name=esc(d.name);
   let first,second,initialSecond,priorFirst,writingOpen=false;
   const progress=n=>{root.querySelector('.pr-progress i').style.width=n+'%'};
   const step=(stage,title,body,pct)=>{
     paint('day-'+stage,title,`<div class="day-screen">${body}</div>`);
     progress(pct);
   };
   const echo=say=>`<div class="day-echo"><b>내가 건넨 말</b><p>${esc(say)}</p></div>`;
   const speech=(line,who=name)=>`<div class="day-speech"><div class="pr-person">${who}</div><h2 tabindex="-1">“${esc(line)}”</h2></div>`;
   function choices(list,key,earlier){
     return `<div class="pr-options">${list.map((item,i)=>btn(key+i,esc(item.say)+(earlier===item?'<small>먼저 했던 말</small>':''),'pr-option')).join('')}</div>`;
   }
   function start(){
     first=second=initialSecond=null;
     step('start',isToday?'오늘의 질문':'이야기 대화',`
      <div class="day-prompt">
        <div class="day-setting">${picture(id)}<div><b>${esc(d.who)}</b><p>${esc(story.setting)}</p></div></div>
        <h2 tabindex="-1">${esc(d.question)}</h2>
      </div>
      <div class="day-picks">
       <h3>${priorFirst?'이번엔 어떻게 시작해 볼까요?':'어떤 첫마디를 건넬까요?'}</h3>
       ${choices(story.branches,'first-',priorFirst)}
       <div class="day-tools">${btn('repeat','다시 3초','pr-link','refresh')}<button class="pr-link" data-pr="scratch" aria-expanded="${writingOpen}">${icon('pen',16)}내 말 적어 두기</button></div>
       ${mentorButton()}
       <div class="pr-draft" ${writingOpen?'':'hidden'}>${writing()}<p>메모한 뒤 위에서 가까운 대답을 골라 주세요.</p></div>
      </div>`,30);
   }
   function follow(i){
     first=story.branches[i];if(!first)return;
     second=initialSecond=null;drafts[1]='';
     step('follow',name+'의 다음 말',`
       ${echo(first.say)}
       ${speech(first.kid)}
       <div class="day-picks"><h3>이제 뭐라고 하시겠어요?</h3>
        ${choices(first.second,'second-')}
        ${(Film.groupId(id)===i)?btn('film-answer','직접 쓰고 AI 코칭 받기','btn day-speak','pen'):''}
        <div class="day-tools">${btn('restart','첫마디 바꾸기','pr-link','refresh')}</div>
       </div>`,58);
   }
   function last(i){
     second=first.second[i];if(!second)return;
     initialSecond=second;
     step('last','이야기 한 장면',`
       ${echo(second.say)}
       ${speech(second.kid)}
       <div class="letter-area">
        <p>어떤 말이 귀에 남았나요?</p>
        <button data-pr="letter" class="day-letter">
          ${picture('letter')}
          <span><strong>${name}의 뒷이야기 열기</strong><small>처음 질문을 꺼내기까지</small></span>
        </button>
        ${btn('redo-second','방금 한 말 바꾸기','pr-link','refresh')}
       </div>`,80);
   }
   function sample(){
     const previous=second===initialSecond;
     const alternative=first.second.find(x=>x!==second);
     return `<div class="day-sample">
       <div class="day-cue">${previous?'내가 건넨 두 번째 말':'다르게 건넨 두 번째 말'}</div>
       <p>${esc(second.say)}</p>
       <div class="day-cue">${name}</div><blockquote>“${esc(second.kid)}”</blockquote>
       <div class="day-note">${esc(second.note)}</div>
       <button data-pr="rehearse" class="btn day-speak">${icon('chat',18)}내 말로 한 번 더</button>
       <button data-pr="alternate" class="day-rewind">
       <span>${icon('refresh',16)}${previous?'이렇게 말했다면?':'처음 대답으로 돌아가기'}</span>${esc(alternative.say)}</button>
     </div>`;
   }
   function read(){
     step('read',name+'의 뒷이야기',`
       <div class="day-paper">
        ${picture(id)}
        <div class="day-cue">질문을 꺼내기 전, ${name}의 마음</div>
        <h2 tabindex="-1">“${esc(story.thought)}”</h2>
        <small>이 장면을 위해 쓴 가상의 속마음이에요.</small>
       </div>
       <div class="day-insight">
         <div class="day-parallel" aria-live="polite" aria-atomic="true">${sample()}</div>
         <div class="day-try">${head('leaf','이번 주에 해 볼 한 가지')}<p>${esc(story.task)}</p></div>
         <details class="pr-fold"><summary>처음 나눈 말 다시 보기</summary>
           <div class="pr-review-row"><p>${esc(d.question)}</p><p><b>나</b>　${esc(first.say)}</p>
           <p><b>${name}</b>　${esc(first.kid)}</p>
           ${drafts[0]?.trim()?`<p class="pr-written"><b>내 메모</b>　${esc(drafts[0])}</p>`:''}</div>
         </details>
         <details class="pr-fold"><summary>함께 읽을 말씀과 자료</summary>
          <p>${esc(d.core)}<small>${esc(d.refs)}</small></p><p>${esc(d.why)}</p>
          ${d.resource?.title?`<p>${d.resource.url?.startsWith('https://')?external(d.resource.url,d.resource.title):esc(d.resource.title)}<small>${esc(d.resource.by)}</small></p>`:''}
         </details>
         ${mentorButton()}
         ${isToday?`<div class="day-next">${picture(next.id)}<div><small>내일의 질문 · ${esc(next.name)}</small><b>${esc(next.caption)}</b></div></div>`:''}
         <div class="pr-actions">${btn('restart','첫마디 바꾸기','btn line')}${btn('close','마치기')}</div>
       </div>`,100);
     if(isToday&&started===dateKey()){
       local.lastStory=started;
       const marker=document.querySelector('[data-day-cta]');
       if(marker)marker.textContent='다시 대화하기';
     }
     window.markDone(id);
   }
   function switchAnswer(){
     const place=root.querySelector('.day-parallel');
     const pos=place.getBoundingClientRect().top;
     second=first.second.find(x=>x!==second);
     place.innerHTML=sample();
     const pane=root.querySelector('.pr-page'),bar=root.querySelector('.pr-head').getBoundingClientRect().bottom;
     pane.scrollTop+=place.getBoundingClientRect().top-Math.max(bar+12,pos);
     place.querySelector('.day-rewind').focus({preventScroll:true});
   }
   function reset(){priorFirst=first;writingOpen=false;start()}
   // Rehearse the same moment once more without showing model answers.
   function rehearse(){
     step('try','내 말로 한 번 더',`
       <div class="day-cue">대답하기 직전으로 돌아왔어요.</div>
       ${speech(first.kid)}
       <div class="day-try">${head('chat','이번에는 한 문장만')}<p>${esc(first.cue)}</p></div>
       <p class="day-invite">평소 말투로 대답해 보세요. 녹음하지 않아요.</p>
       <div class="pr-draft">
        <label for="day-writing">한마디 적어 두기 · 선택</label>
        <textarea id="day-writing" rows="2" maxlength="260" autocomplete="off" spellcheck="false" placeholder="말로만 해도 괜찮아요.">${esc(drafts[1]||'')}</textarea>
        <p>개인정보는 적지 마세요. 닫으면 사라져요.</p>
       </div>
       <div class="pr-actions">${btn('return','이야기로','btn line')}${btn('check-own','말해 봤어요')}</div>`,100);
   }
   function selfCheck(){
     const own=(drafts[1]||'').trim();
     step('compare','한마디 돌아보기',`
       ${speech(first.kid)}
       <div class="day-parallel">
        ${echo(second.say)}
        ${own?`<div class="day-echo"><b>내가 바꿔 본 말</b><p>${esc(own)}</p></div>`:''}
       </div>
       <div class="day-try">${head('leaf','직접 짚어 보세요')}
        <p>화면에서 고른 말과 방금 한 말에서 무엇이 달라졌나요? ${name}의 말 중 내가 받아 준 표현을 하나 찾아보세요.</p>
       </div>
       <p class="day-invite">동료와 함께라면 두 문장을 들려주고, 어느 대목이 어떻게 다르게 들렸는지 물어보세요.</p>
       <div class="pr-actions">${btn('rehearse','한 번 더','btn line','refresh')}${btn('return','이야기로')}</div>`,100);
   }

   function act(key){
     const stage=root.dataset.step;
     if(key==='rehearse')return rehearse();
     if(key==='check-own')return selfCheck();
     if(key==='return')return read();
     if(key==='repeat')return timed(true);
     if(key==='scratch'){
       const block=root.querySelector('.pr-draft');writingOpen=!writingOpen;
       block.hidden=!writingOpen;
       root.querySelector('[data-pr="scratch"]').setAttribute('aria-expanded',writingOpen);
       if(writingOpen)block.querySelector('textarea').focus();
     }
     if(key.startsWith('first-')&&stage==='day-start')return follow(Number(key.slice(6)));
     if(key.startsWith('second-')&&stage==='day-follow')return last(Number(key.slice(7)));
     if(key==='letter'&&stage==='day-last')return read();
     if(key==='alternate'&&stage==='day-read')return switchAnswer();
     if(key==='redo-second'&&stage==='day-last')return follow(story.branches.indexOf(first));
     if(key==='restart')return reset();
   }
   return {start,act};
 }
 return {supported,session,cover,shelf,picture};
})();
