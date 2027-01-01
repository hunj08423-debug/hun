'use strict';
const Steps=(()=>{
 const topics={care:'조심스러운 질문에 답하기',science:'사실과 해석 구분하기',choice:'붙잡고 싶을 때'};
 const levels=['예시와 함께','혼자 답하기','실전과 수습'];
 const entries=Object.keys(topics).flatMap(key=>STEP_BOOK[key]).concat(Object.values(STEP_STORIES).flatMap(s=>s.base?[s.base]:[]));
 const topicTitle=d=>topics[topic(d.key)]?topics[topic(d.key)]+' · '+level(d.key)+'단계':d.name+'의 이야기';
 const find=id=>entries.find(d=>d.key===id);
 const topic=id=>id.split('-')[0],level=id=>Number(id.slice(-1));
 // Vary presentation by scene. Keep the original indexes for callbacks and saved follow-ups.
 const presentation={
   home:['201','012'], grade:['102','120'], public:['120','021'],
   stop:['210','102'], accent:['012','210'], politics:['021','102'],
   friend:['120','201'], loss:['102','012'], favor:['201','021'],
   duty:['012','201'], dues:['210','201'], proof:['021','012'],
   giving:['120','210'], visitor:['201','120'], move:['021','201']
 };
 function choices(items,picture,column,render){
   const order=presentation[picture]?.[column];
   return order?Array.from(order,n=>render(items[+n],+n)).join(''):items.map(render).join('')
 }
 const historyOf=id=>local.steps?.[id]||{};
 const due=d=>{const h=historyOf(d.key);return h.due&&!h.reviewed&&h.due<=dateKey()};
 const link=(d,t,cl='mt-all')=>`<a class="${cl}" href="#steps/${d.key}">${t}${icon('down',18)}</a>`;
 const fresh=d=>`<a class="step-due" href="#steps/${d.key}/new">${icon('refresh',20)}<span>새 질문으로 복습하기<small>${topicTitle(d)}</small></span>${icon('down',17)}</a>`;
 function suggest(){
  const review=entries.find(due);
  if(review)return fresh(review);
  const active=local.currentStep&&find(local.currentStep);
  return `<a class="step-join" href="${active?'#steps/'+active.key:'#steps'}">${icon('leaf',20)}<span>${active?'단계별 연습 이어가기':'쉬운 대화부터 단계별로 연습하기'}</span>${icon('down',17)}</a>`
 }
 function index(){
  const pending=entries.filter(due),current=find(local.currentStep);
  const recent=Object.fromEntries(Object.entries(STEP_STORIES).filter(([,s])=>s.coach).reverse().map(([k,s])=>[k,s.coach.label]));
  const scenes={...recent,'table-3':'빈자리','forgive-3':'반 사진','noise-3':'큰 소리','evidence-3':'부활','loss-3':'콩이','trust-3':'비밀','care-3':'천국','science-3':'강연','choice-3':'기타'};
  const currentTopic=current&&topics[topic(current.key)]?topic(current.key):'care';
  return `<div class="container mt-library st-list">
    <div class="fl-list-head"><h1>단계별 연습</h1><a aria-label="닫기" class="icon-btn" href="#today">${icon('close')}</a></div>
    <p>처음엔 예시를 보고 내 말로 바꿔요. 익숙해지면 예상 밖의 말에도 혼자 답해 보세요.</p>
    <nav class="st-stories" aria-label="아이별 실전 연습">
      <div class="st-shelf-title"><h2>아이의 뒷이야기 <small>${Object.keys(scenes).length}편</small></h2><button type="button" aria-expanded="false" aria-controls="st-kids" data-show-stories>모두 보기</button></div>
      <p>아이를 골라 대화한 뒤, 그날 못다 한 말을 읽어 보세요.</p>
      <div id="st-kids" tabindex="0" role="group" aria-label="아이별 연습">${Object.keys(scenes).map(id=>{
        const d=find(id);
        return `<a href="#steps/${id}"><img src="${d.picture==='pet'?'https://christculture-note-media.skippingtruffle.chatgpt.site/assets/films/pet4.webp':'https://christculture-note-media.skippingtruffle.chatgpt.site/assets/field/'+d.picture+'.webp'}" alt=""><span>${d.name}</span><small>${scenes[id]}</small></a>`
      }).join('')}</div>
    </nav>
    ${pending.length?fresh(pending[0]):''}
    ${Object.keys(topics).map(key=>{
      const group=STEP_BOOK[key],count=group.filter(d=>historyOf(d.key).due).length;
      return `<details class="st-topic" ${key===currentTopic?'open':''}>
       <summary><img src="https://christculture-note-media.skippingtruffle.chatgpt.site/assets/field/${group[2].picture}.webp" alt=""><span>${topics[key]}<small>${count?count+' / 3 완료':'세 단계 · 한 번에 한 장면'}</small></span>${icon('down',19)}</summary>
       ${group.map((d,n)=>`<div class="st-row">${link(d,`<b>${n+1}</b><span>${levels[n]}<small>${d.name}${historyOf(d.key).due?' · 연습함':''}${historyOf(d.key).reviewed?' · 복습함':''}</small></span>`,'st-entry')}${due(d)?fresh(d):''}</div>`).join('')}</details>`
    }).join('')}
    ${typeof Journey!=='undefined'?Journey.hub():''}
    <p class="mt-fine">연습 진도와 날짜, 이어질 이야기 번호는 이 브라우저에 남아요. 다음 날엔 다른 질문으로 같은 원칙을 연습할 수 있어요.</p>
    ${local.steps||local.training||local.after||local.pairCheck?`<button type="button" data-sheet="clearSteps" class="mt-link">훈련 기록 지우기</button>`:''}
    <a class="mt-all" href="#mentor">실전 영상 주제별로 보기</a></div>`
 }
 function view(id){
  if(!find(id))return index();
  return `<article id="mentor" class="mt-session st-session"><header class="mt-head">
  <button type="button" class="icon-btn" data-step-act="back" aria-label="이전 화면">${icon('down',21)}</button>
  <h1>${STEP_STORIES[id]?.base?topicTitle(find(id)):level(id)+'단계 · '+levels[level(id)-1]}</h1>
  <a class="icon-btn" aria-label="단계별 연습 목록" href="#steps">${icon('close')}</a></header>
  <div class="mt-meter" aria-hidden="true"><span></span></div><div class="mt-body" tabindex="-1"></div></article>`
 }
 let clear=()=>{},activeStep=null;
 const unmount=()=>{clear();clear=()=>{}};
 function mount(id,mode){
  const base=find(id);if(!base)return;
  let d=base,branch=-1,quiet=false;
  activeStep=d;
  if(mode==='new'&&!due(d)&&!historyOf(id).reviewed)mode='';
  const root=$('#mentor'),pane=root.querySelector('.mt-body'),scope=new AbortController(),opts={signal:scope.signal};
  const n=level(id),key=topic(id),storyData=STEP_STORIES[id],film=!!storyData&&mode!=='new';
  const by=sel=>pane.querySelector(sel);
  let lines=['','','',''],at=0,stage='',repair=false,selected=[],saveOK=true;
  const btn=(act,t,cl='btn')=>`<button type="button" data-step-act="${act}" class="${cl}">${t}</button>`;
  const quote=(s,who=d.name)=>`<p class="mt-speaker">${esc(who)}</p><h2>“${esc(s)}”</h2>`;
  const note=(title,text)=>`<div class="mt-note"><strong>${title}</strong><p>${esc(text)}</p></div>`;
  const answer=(i,title,editing=false)=>`<label class="mt-label" for="st-line">${title}</label><textarea id="st-line" rows="2" maxlength="180" autocomplete="off" spellcheck="false" placeholder="내가 쓸 말투로 한두 문장만 적어 보세요.">${esc(lines[i])}</textarea>
    <p class="mt-error" role="alert"></p>
    ${btn('submit',editing?'고친 말 확인하기':i===0?(film?'내 첫마디 돌아보기':'다음 말 듣기'):i===1&&n===3?'대화 이어가기':'내 대답 돌아보기')}
    ${btn('oral','말로 해 봤어요','mt-link')}
    <p class="mt-fine">미리 쓴 가상 대화예요. 답변은 녹음하거나 저장하지 않아요. 실제 이름과 사연은 빼 주세요.</p>`;
  function paint(k,p,body){
    stage=k;root.dataset.at='steps-'+k;root.dataset.turn=String(at);
    root.querySelector('.mt-meter span').style.width=p+'%';
    pane.innerHTML=`<div class="mt-fade"><div class="mt-pad">${body}</div></div>`;
    pane.focus({preventScroll:true});window.scrollTo(0,0)
  }
  function footnote(){
    const ref=storyData?.footnote;
    if(!ref)return '';
    return `<details class="st-footnote"><summary>${icon('book',20)}${esc(ref.title)}${icon('down',17)}</summary>
      <p>${esc(ref.summary)}</p><p class="st-source">${esc(ref.source)}</p>
      <p class="st-word"><strong>사본이란?</strong> ${esc(ref.intro)}</p></details>`
  }
  function first(){
    if(film){activeStep=d=base;branch=-1}
    at=0;
    paint('first',16,`<p class="mt-stage mt-return">${esc(d.setup)}</p>
      ${quote(d.ask)}${footnote()}
      ${n===1?`<div class="mt-coach"><h3>${icon('leaf',18)}먼저 한 가지</h3><p>${esc(d.hint)}</p><p>“${esc(d.example)}”</p></div>`:''}
      ${answer(0,n===1?'같은 뜻을 내 말로 바꿔 볼까요?':'첫마디를 어떻게 건네시겠어요?')}
      ${n===2?`<details><summary>막힐 때만 힌트 보기</summary><p>${esc(d.hint)}</p></details>`:''}`);
  }
  function direction(){
    activeStep=d=base;at=0;
    paint('direction',27,`${lines[0]?note('내 첫마디',lines[0]):''}
      <h2>방금 한 말은 어디에 가까웠나요?</h2>
      <p class="mt-stage">하나를 고르면 ${d.name}의 다음 말이 이어져요. 같은 말에도 다른 반응이 돌아올 수 있어요.</p>
      <div class="mt-choices">${choices(storyData.turns,d.picture,0,(item,i)=>btn('path-'+i,esc(item.choice),'mt-choice'))}</div>
      ${btn('path-other','다른 말로 답했어요','mt-link')}`)
  }
  function turn(i){
    branch=i;
    const t=storyData.turns[i];
    repair=quiet=false;
    lines[1]=lines[2]='';selected=[];
    activeStep=d={...base,brief:!!t.brief,push:t.push||'',second:t.second||'',stop:t.stop,end:t.end,detail:t.detail,action:t.action,silent:t.silent,stay:t.stay,
      check:[storyData.examples.first[0],t.check||t.lastCheck,t.lastCheck]};
    if(d.brief)boundary();else second()
  }
  function references(){
    if(!storyData?.sources)return '';
    return `<details class="st-references"><summary>${esc(storyData.sourceLabel||'대화에 나온 성경 본문 보기')}</summary>
     ${storyData.guidance?`<p>${esc(storyData.guidance)}</p>`:''}
     ${storyData.sources.map(([name,href])=>`<a target="_blank" rel="noopener noreferrer" href="${esc(href)}">${esc(name)} <span>새 창</span></a>`).join('')}</details>`
  }
  function excerpt(){
    const ref=storyData?.reference;
    if(!ref||branch!==0)return '';
    return `<aside class="st-excerpt"><h3>${esc(ref.title)} <small>내용 요약</small></h3>
      ${ref.rows.map(([label,copy])=>`<p><strong>${esc(label)}</strong>${esc(copy)}</p>`).join('')}</aside>`
  }
  function sceneMessage(){
    const msg=storyData?.turns[branch]?.message;
    if(!msg)return '';
    if(msg.incoming)return `<figure class="st-message st-incoming">
      <figcaption>${icon('chat',17)}${esc(msg.recipient)}</figcaption>
      <div><p>${esc(msg.text)}</p><span><b>${esc(msg.status)}</b> ${esc(msg.time)}</span></div>
    </figure>`;
    return `<figure class="st-message">
      <figcaption>${icon('chat',17)}${esc(msg.recipient)}</figcaption>
      <div><span><b aria-hidden="true">${esc(msg.count)}</b><span class="mt-hidden">${esc(msg.unread)} · </span>${esc(msg.time)}</span><p>${esc(msg.text)}</p></div>
    </figure>`
  }
  function second(){
    at=1;
    paint('second',43,`${lines[0]?note('내 첫마디',lines[0]):''}
     ${sceneMessage()}${quote(d.push,d.name+'의 다음 말')}
     ${film?`<p class="mt-stage">${esc(d.detail)}</p>`:''}
     ${n===1?'<p class="mt-stage">방금 새로 알게 된 일에 답해 보세요.</p>':''}
     ${excerpt()}
     ${answer(1,'방금 들은 말에 답해 볼까요?')}
     <details><summary>처음 질문 다시 읽기</summary><p>${esc(d.ask)}</p></details>`)
  }
  const repairCue={table:'다은이가 늦게 왔다고 짐작했다면 그 말부터 거두세요. 친구들에게 따로 부탁하기 전에는 다은이 뜻부터 들어 보세요.',forgive:'사진을 거절하면 반에서 빠져야 하는 것처럼 들렸나요? 내가 먼저 정해 버린 일 하나를 짧게 거두어 보세요.',noise:'아픈데도 기다리라고 했다면 그 말을 거두고, 지금 갈 수 있는 곳을 알려 주세요.',evidence:'내가 채원이의 기분을 짐작했다면 그 부분만 짧게 거둬 보세요. 공책을 덮은 아이에게 더 듣고 가라고 하지 않아도 돼요.',care:'잘못한 말이 있다면 그 말만 짧게 거두세요. 윤재에게 해명을 듣고 가라고 할 필요는 없어요.',science:'수아에게 자료를 보여 달라거나 친구들에게 설명해 달라고 했다면 그 부탁부터 거둬 보세요.',choice:'도윤이에게 어른을 설득할 일을 맡겼다면 그 부탁을 거둬 보세요.',trust:'내가 누구에게 무엇을 말했는지 짚고 사과해 보세요. 용서해 달라는 부탁은 잠시 내려놓으세요.',loss:'서아가 그만하고 싶다고 하면 사과도 짧게 해 보세요. 아무 말 없이 함께 있어도 돼요.'};
  const quietBtn=()=>d.action?btn('quiet',esc(d.action),'mt-choice st-full'):'';
  function boundary(){
    at=2;
    const previous=lines[d.brief?0:1];
    paint('boundary',58,`${previous?note('내가 방금 한 말',previous):''}${quote(d.stop)}
     ${d.brief?`<p class="mt-stage">${esc(d.detail)}</p>`:''}
     <h3>${esc(d.stay?.title||'이제 어떻게 하시겠어요?')}</h3>
     ${quietBtn()}${btn('close',esc(d.stay?.say||'짧게 한마디만 할게요'),'mt-choice st-full')}${btn('repair','아까 한 말을 바로잡을게요','mt-choice st-full')}`)
  }
  function third(){
    at=2;
    paint('third',64,`${quote(d.stop)}
     ${repair?`<p class="mt-stage">${esc(storyData?.coach?.repair||repairCue[key])}</p>`:''}
     ${answer(2,repair?'내가 한 말부터 고쳐 볼까요?':esc(d.stay?.prompt||'마지막 한마디만 건넨다면요?'))}
     ${quietBtn()}`)
  }
  const turns=()=>d.brief?[0,2]:n===3?[0,1,2]:[0,1];
  function example(i){
    if(!film)return STEP_PRACTICE[id][i];
    const rows=storyData.examples;
    return i===0?rows.first:(i===1?rows.push:rows.stop)[branch]
  }
  const mark=(i,value,title)=>`<button type="button" data-criterion="${i}" data-mark="${value}" aria-pressed="${selected[i]===value}">${title}</button>`;
  const compare=([one,two,why],open=false)=>`
      <details class="st-compare" ${open?'open':''}>
        <summary>두 예시로 이해하기</summary>
        <div class="st-sample"><b>이렇게 해 볼 수 있어요</b><p>${esc(one)}</p></div>
        <div class="st-sample st-other"><b>이 경우는 어떨까요?</b><p>${esc(two)}</p></div>
        <div class="st-reason"><p><strong>참새 코치</strong>${esc(why)}</p></div>
      </details>`;
  const recallMessage=i=>i===1&&storyData?.turns[branch]?.message?.incoming?sceneMessage():'';
  function review(i=0){
    at=i;
    const order=turns(),pos=order.indexOf(i),last=pos===order.length-1;
    const [question,one,two,why]=example(i);
    const title=['첫마디','두 번째 대답','마지막 대답'][i];
    const next=last?(film?btn('ending',d.name+'의 뒷이야기 열기'):btn('complete','연습 마치기')):btn('review-next','다음 대답 보기');
    paint('review',70+Math.floor(18*pos/(order.length-1)),`<section class="st-check" data-turn="${i}">
      <p class="mt-speaker">내 대화 돌아보기 · ${pos+1} / ${order.length}</p>
      ${recallMessage(i)}<blockquote class="st-prompt"><b>${d.name}</b>“${esc([d.ask,d.push,d.stop][i])}”</blockquote>
      ${i===2&&quiet?note('내가 한 행동',d.silent):lines[i]?note('내 '+title,lines[i]):`<p class="mt-fine">말로 한 ${title}${i===0?'를':'을'} 떠올려 보세요.</p>`}
      <div class="st-question">
        <h2 id="st-q">${esc(question)}</h2>
        <div role="group" aria-labelledby="st-q" class="st-marks">${mark(i,'yes','했어요')}${mark(i,'unsure','잘 모르겠어요')}</div>
      </div>
      ${compare([one,two,why],selected[i]==='unsure')}
      ${btn('revise',i===2&&quiet?'다른 방법으로 해 보기':'이 대답만 고쳐 보기','mt-link')}
      <p class="mt-fine st-hint">예시와 말이 달라도 괜찮아요. 표시하지 않고 넘어가도 돼요.</p>
      ${next}
    </section>`)
  }
  function edit(i){
    at=i;
    paint('edit',82,`${recallMessage(i)}${quote([d.ask,d.push,d.stop][i])}${i===1?excerpt():i===0?footnote():''}
     <div class="mt-coach"><h3>이번에 확인할 한 가지</h3><p>${esc(example(i)[0])}</p></div>
     ${answer(i,'이번에는 어떻게 말할까요?',true)}
     ${i===2?quietBtn():''}
     ${btn('back','고치지 않고 돌아가기','mt-link')}`)
  }
  const hasMeeting=()=>film&&(!!storyData.meeting||['trust','origins'].includes(d.picture));
  const adultScene=()=>storyData.meeting||MENTOR_CASES[d.picture];
  function nextLine(turn){
    const scene=turn.unanswered;
    if(!scene)return '';
    return `<aside class="st-rehearse st-wait">
      <h3>${esc(scene.title)}</h3><p>${esc(scene.prompt)}</p>
      <details><summary>한마디 예시 보기</summary><p>“${esc(scene.line)}”</p></details>
    </aside>`
  }
  function story(){
    const t=storyData.turns[branch];
    if(!hasMeeting()){
      Journey.schedule(d.picture,storyData.follow?AFTER_SCENES[d.picture].indexOf(storyData.follow):branch);
      save()
    }
    paint('ending',91,`<div class="fl-letter st-letter">
      <p class="mt-speaker">${d.name}의 뒷이야기</p><h2>“${esc(t.after)}”</h2>
      <p class="mt-fine">연습을 위해 쓴 가상의 이야기예요.</p></div>
      <p class="mt-stage">${esc(t.debrief)}</p>
      ${nextLine(t)}${references()}
      ${hasMeeting()?btn('meeting',storyData.meeting?.title||(key==='trust'?'교사 모임에서 답하기':'부장 선생님의 말 듣기')):btn('complete','연습 마치기')}
      ${btn('another','같은 첫마디로 다른 전개 연습하기','mt-link')}`)
  }
  function meeting(){
    const c=adultScene();
    paint('meeting',94,`<p class="mt-speaker">${esc(c.when||'그날 저녁')}</p>
     ${c.speaker?quote(c.line,c.speaker):''}
     ${key==='science'?quote('괜히 강사님이랑 우리 사이만 불편해져요. 이번만 그냥 넘어가면 안 될까요?','부장 선생님')+'<p class="mt-stage">오후에 미국 지질조사국 자료를 직접 읽고, 아침에 전한 숫자가 틀렸다는 걸 확인했어요.</p>':''}
     <p class="mt-stage">${esc(c.later)}</p>
     <h3>어떻게 하시겠어요?</h3><div class="mt-choices">${choices(c.actions,d.picture,1,(item,i)=>btn('meeting-'+i,esc(item[0]),'mt-choice'))}</div>`)
  }
  function resolveMeeting(ix){
    const [label,feedback]=adultScene().actions[ix];
    const practice=adultScene().rehearse?.[ix];
    Journey.schedule(d.picture,ix);save();
    paint('decision',97,`${note('내가 고른 대처',label)}
     <div class="mt-coach"><h3>${practice?'내가 고른 말 돌아보기':'다음에 만났을 때'}</h3><p>${esc(feedback)}</p></div>
     ${practice?`<div class="st-rehearse"><h3>한 문장만 더 연습해 볼까요?</h3><p>${esc(practice[0])}</p><details><summary>한마디 예시 보기</summary><p>“${esc(practice[1])}”</p></details></div>`:''}
     ${btn('complete','연습 마치기')}${btn('meeting',storyData.meeting?'다른 대처 살펴보기':'교사 모임 다시 해 보기','mt-link')}`)
  }
  function save(review=false){
    const due=new Date(Date.now()+32400000+86400000).toISOString().slice(0,10);
    local.steps||={};
    if(review)local.steps[id]={...historyOf(id),reviewed:true};
    else if(!historyOf(id).due)local.steps[id]={due};
    const todo=(STEP_BOOK[key]||[]).find(x=>!historyOf(x.key).due)||entries.find(x=>!historyOf(x.key).due);
    local.currentStep=todo?.key||'';
    saveOK=persist()
  }
  const task={table:'다음 식사 전에 입구에 한 번 서 보세요. 혼자 온 아이도 누구에게 묻지 않고 자기 자리를 찾을 수 있나요?',forgive:'다음 주에 하린이를 따로 만날 시간을 잡아 보세요. 그 뒤에 더 불편해진 일은 없는지 누가 먼저 물어볼까요?',noise:'다음 모임 전에 음향 담당자와 자리를 돌며 소리를 확인하고, 누구든 바로 쉴 수 있는 곳을 알려 주세요.',evidence:'다음에 “선생님은 왜 믿으세요?”라는 말을 들으면 들려주고 싶은 내 이유를 한 문장으로 정리해 보세요.',loss:'슬픈 이야기를 듣다가 말문이 막히면, 아이와 잠깐 같은 소리를 들어 보세요.',trust:'다음에 현우를 만나면 누구에게 무슨 부탁을 했는지, 내가 직접 한 일만 알려 주세요.',care:'다음 주엔 먼저 인사를 건네 보세요. 지난 이야기를 다시 꺼낼지는 아이가 정하게 두세요.',science:'확인하지 못한 말을 전했다면, 누구에게 언제 어떻게 정정할지 정해 두세요.',choice:'다음에 빈자리가 생겼을 때 부탁을 거절한 아이가 다시 불려가지는 않는지 살펴보세요.'};
  function finish(reviewed=false){
    save(reviewed);
    const next=find(local.currentStep),h=historyOf(id);
    const journeyId=storyData&&d.picture;
    paint('done',100,`<p class="mt-speaker">${reviewed?'새 질문으로 복습했어요':levels[n-1]+' · 연습을 마쳤어요'}</p>
     <h2>${id==='choice-3'?'물건을 돌려줄 때는 아이와 미리 정한 방법을 지켜 주세요.':esc(storyData?.coach?.task||task[key])}</h2>
     ${!saveOK?'<p class="mt-stage">이 브라우저에는 진도를 남기지 못했어요.</p>':h.reviewed?'':due(d)?fresh(d):`<p class="mt-stage">${md(h.due)}부터 다른 질문으로 같은 원칙을 연습할 수 있어요.</p>`}
     <div class="mt-coach"><h3>둘이서 한 번 더</h3><p>동료 한 분은 아이 역할을 맡고, 마지막에 예상 밖의 말을 하나 해 보세요. 대화가 끝나면 동료가 들은 선생님의 문장 하나와 그때 든 느낌을 들려주세요.</p></div>
     ${journeyId&&typeof Journey!=='undefined'?Journey.invite(journeyId):''}
     ${film?btn('another','같은 첫마디로 다른 전개 연습하기','mt-link'):''}
     ${next?link(next,`${topicTitle(next)}`,'btn'):''}
     <a href="#steps" class="mt-all">단계별 연습으로</a><a href="#today" class="mt-link">오늘은 여기까지</a>`)
  }
  function transfer(){
    at=3;
    paint('new',30,`<p class="mt-stage mt-return">${esc(d.transferSetup||'지난번과 다른 아이가 묻습니다. 전에 연습한 말을 보지 않고 답해 보세요.')}</p>
    ${quote(d.transfer,'다른 날, 다른 질문')}${answer(3,'이번에는 어떻게 답할까요?')}`)
  }
  function look(){
    paint('look',82,`${quote(d.transfer,'다른 날, 다른 질문')}${lines[3]?note('내 대답',lines[3]):''}
    <div class="mt-coach"><h3>다시 확인할 점</h3><p>${esc(d.transferCue)}</p></div>
    ${storyData?.reviewExample?compare(storyData.reviewExample):''}
    ${storyData?.reviewSource?`<a class="mt-all" target="_blank" rel="noopener noreferrer" href="${esc(storyData.reviewSource[1])}">${icon('book',18)}${esc(storyData.reviewSource[0])} <small>새 창</small></a>`:''}
    ${btn('redo','내 말로 다시 해 보기')+btn('reviewed','복습 마치기','mt-link')}`)
  }
  function submit(oral){
   const field=by('textarea');if(!field)return;
   const value=oral?'':field.value.trim(),msg=value?TalkCheck(value):oral?'':'먼저 한마디를 적어 주세요.';
   if(msg){by('.mt-error').textContent=msg;field.focus();return}
   if(stage!=='edit' && at<2 && (lines[at]!==value||oral)){
     for(let j=at+1;j<3;j++){lines[j]='';selected[j]=false}
   }
   if(lines[at]!==value||oral)selected[at]=false;
   if(at===2)quiet=false;
   lines[at]=value;
   if(stage==='edit')return review(at);
   if(at===0)return film?direction():second();
   if(at===1&&n===3)return boundary();
   if(at===3)return look();
   review()
  }
  function back(){
    if(stage==='movie')return go('#steps');
    if(stage==='first'&&film)return openFilm();
    if(stage==='review'&&at>0)return review(turns()[turns().indexOf(at)-1]);
    const prev={direction:first,second:film?direction:first,boundary:d.brief?direction:second,third:boundary,review:n===3?(quiet?boundary:third):second,
      ending:()=>review(2),edit:()=>review(at),meeting:story,decision:meeting,look:transfer};
    if(prev[stage])prev[stage]();else go('#steps')
  }
  root.addEventListener('click',e=>{
    const markBtn=e.target.closest('[data-mark][data-criterion]');
    if(stage==='review'&&markBtn){
      const choice=markBtn.dataset.mark;
      selected[at]=selected[at]===choice?'':choice;
      for(const b of pane.querySelectorAll('[data-mark]'))b.setAttribute('aria-pressed',String(selected[at]===b.dataset.mark));
      const el=by('.st-compare');
      el.open=selected[at]==='unsure';
      if(el.open)markBtn.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
      return
    }
    const a=e.target.closest('[data-step-act]')?.dataset.stepAct;if(!a)return;
    if(a==='back')return back();
    if(film&&stage==='direction'&&/^path-([012]|other)$/.test(a))return turn(a==='path-other'?Math.floor(Math.random()*storyData.turns.length):+a.slice(-1));
    if(film&&a==='quiet'){lines[2]='';quiet=true;selected[2]='';return review(stage==='edit'?2:0)}
    if(a==='review-next')return review(turns()[turns().indexOf(at)+1]);
    if(a==='ending')return story();
    if(a==='meeting')return meeting();
    if(stage==='meeting'&&/^meeting-[0-9]$/.test(a)&&adultScene().actions[+a.slice(-1)])return resolveMeeting(+a.slice(-1));
    if(film&&a==='another')return turn((branch+1)%storyData.turns.length);
    if(a==='oral'||a==='submit')return submit(a==='oral');
    if(a==='repair'||a==='close'){repair=a==='repair';return third()}
    if(a==='revise')return edit(at);
    if(a==='complete')return finish();
    if(a==='redo')return transfer();
    if(a==='reviewed')return finish(true)
  },opts);
  function openFilm(){
    stage='movie';activeStep=d=base;
    Mentor.mount(d.picture,{data:{...d,line:d.ask,topic:d.picture==='exit'?'두 달 전, 도윤이가 떠난 날':d.topic},onAnswer:()=>{Mentor.unmount();first()},onExit:()=>go('#steps')})
  }
  clear=()=>{scope.abort();lines.fill('');activeStep=null;pane.textContent=''};
  window.addEventListener('pagehide',()=>{lines.fill('');selected=[];if(stage!=='movie'){if(mode==='new')transfer();else first()}},opts);
  if(mode==='new')transfer();else if(film)openFilm();else first()
 }
 return {mount,unmount,view,find,suggest,context:()=>activeStep}
})();
