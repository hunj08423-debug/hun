'use strict';
const Mentor=(()=>{
 const cases=MENTOR_CASES;
 const has=id=>Object.prototype.hasOwnProperty.call(cases,id);
 const pairs={tongues:'tongues',hypo:'trust',creation:'origins',inerrancy:'critique',pet:'loss',suffer:'silence',loaves:'proof',prayer:'home',jesa:'home',war:'evidence',hell:'loss',women:'favor',interfaith:'visitor',catholic:'split',identity:'public',cult:'trust',depress:'stop',parent:'exit',fade:'tongues',canaan:'duty'};
 const related=id=>Object.hasOwn(pairs,id)?pairs[id]:'';
 const themes=MENTOR_THEMES;
 const cats=['search','peers','teacher','life','faith','church','difference'];
 const groupOf=id=>cats.find(key=>themes[key].slice(1).includes(id))||'search';
 // Interleave all seven themes. Date arithmetic is in Seoul, including at New Year.
 const cycle=[1,2,3,4].flatMap(i=>cats.map(key=>themes[key][i]));
 const DAY=86400000, epoch=Date.UTC(2026,11,30,15);
 const today=(stamp=Date.now())=>cycle[((Math.floor((stamp-epoch)/DAY)%cycle.length)+cycle.length)%cycle.length];
 const next=id=>{const ids=themes[groupOf(id)].slice(1);return ids[(ids.indexOf(id)+1)%ids.length]};
 const poster=id=>'https://christculture-note-media.skippingtruffle.chatgpt.site/assets/field/'+id+'.webp';
 const art=id=>`<img src="${poster(id)}" alt="" class="mt-art">`;
 const launch=(id=today())=>`<a href="#mentor/${id}" class="mt-launch" data-daily-scene="${id}">
   <div class="fl-art"><img src="${poster(id)}" alt="" width="544" height="680"><span class="fl-time" aria-hidden="true">${icon('play',14)}0:23</span></div>
   <div><h3>“${esc(cases[id].short)}”</h3><p>${esc(cases[id].name)} · ${esc(cases[id].topic)} ${icon('down',18)}</p><span class="mt-hidden">23초 영상 열기</span></div>
  </a>`;
 const daily=()=>`<section class="mt-home">${hx('하루 한 편, 실전 대화','주제별로 보기','#mentor')}${launch()}${Steps.suggest()}</section>`;
 function refresh(){
  const el=document.querySelector('[data-daily-scene]');
  if(el&&el.dataset.dailyScene!==today())el.outerHTML=launch()
 }
 const pause=id=>`<details class="mt-pause"><summary>${icon('pause',17)}잠깐, 내 마음부터 살피기</summary><p>“${esc(MENTOR_PAUSES[id][0])}”</p><p>혹시 이런 마음이 드나요? ${esc(MENTOR_PAUSES[id][1])}</p></details>`;

 const btn=(key,label,style='btn')=>`<button class="${style}" data-move="${key}">${label}</button>`;
 const note=(title,html)=>`<div class="mt-note"><strong>${title}</strong><p>${html}</p></div>`;
 const titleLine=(name,text)=>`<p class="mt-speaker">${esc(name)}</p><h2 tabindex="-1">“${esc(text)}”</h2>`;
 const list=cat=>{
   const active=cats.includes(cat);
   const items=active?themes[cat].slice(1):cats;
   return `<div class="container mt-library">
      <div class="fl-list-head"><h1>${active?themes[cat][0]:'실전 대화'}</h1><a class="icon-btn" aria-label="오늘의 질문으로" href="#today">${icon('close')}</a></div>
      ${active?`<a href="#mentor" class="mt-root">${icon('down',17)}모든 주제</a>`:`<p>하루 한 편씩, 아이에게 건넬 말을 연습해 보세요.</p>
      ${launch()}${Steps.suggest()}<h2 class="mt-subhead">주제별로 보기</h2>`}
      <nav class="mt-scenes ${active?'':'mt-groups'}" aria-label="${active?themes[cat][0]:'실전 주제'}">
       ${items.map(key=>{
          const id=active?key:themes[key][1],d=cases[id];
          return `<a href="#mentor/${key}"><img src="${poster(id)}" loading="lazy" alt="" width="72" height="81"><div>
          ${active?`<small>${d.name} · ${d.topic}</small><strong>“${esc(d.short)}”</strong>`:`<strong>${themes[key][0]}</strong><span>${['과학 강연, 성경 비판 글, 기도','따돌림, 수련회비, 사진 공개','비밀, 편애, 지키지 못한 약속','성적, 친구 초대, 헌금, 이별','믿음 고백, 상실, 대화 거절','교회 분열, 이탈, 가족, 봉사','발음, 소음, 정치, 연락처'][cats.indexOf(key)]}</span>`}</div>${icon('down',18)}</a>`
       }).join('')}
      </nav>
      <p class="mt-fine">교사를 위한 가상 대화예요. 아이가 교회에 돌아오거나 선생님 말에 동의하는지를 평가하지 않아요.</p>
      <a href="#films/topics" class="mt-all">${icon('play',17)}기존 질문 20편과 참새 코칭</a></div>`
 };
 function view(id){
  if(!has(id))return list(id);
  return `<article id="mentor" class="mt-session">
   <header class="mt-head">${btn('back',icon('down',21)+'<span class="mt-hidden">이전 화면</span>','icon-btn')}<h1>실전 대화</h1><a href="#today" aria-label="연습 닫기" class="icon-btn">${icon('close')}</a></header>
   <div class="mt-meter" aria-hidden="true"><span></span></div>
   <div class="mt-body" tabindex="-1"></div>
  </article>`
 }
 // Point out only text actually typed by the learner. A pattern is never
 // used to select a child's response; the learner chooses a scripted case.
 const checks={
  tongues:[
   [/믿는\s*척.{0,10}(?:필요\s*없|안\s*해도)|안\s*믿어도\s*(?:돼|괜찮)|(?:간증|발표).{0,15}(?:빼|안\s*해도|넘겨|건너뛰)/u,'말하지 않을 선택을 담은 표현으로 읽혀요. 다음 순서에서 어떻게 지킬지 생각해 보세요.'],
   [/(?:무슨\s*일|상처|누가\s*뭐|누가\s*너|힘든\s*일|왜\s*안\s*믿)/u,'이유를 묻고 있나요? 은서가 다른 사정을 설명하지 않아도 지금 한 말을 받아 줄 수 있을까요?'],
   [/(?:그래도|그렇지만|믿어야|기도해\s*봐|하나님은?\s*계[셔신시])/u,'선생님의 생각을 말하기 전에 은서가 믿는 척하지 않아도 되는지 먼저 들려줄 수 있을까요?']
  ],
  trust:[
   [/(?:아무한테도|누구에게도|절대로|무슨\s*일이\s*있어도|비밀.{0,6}지킬)/u,'앞으로 언제나 지킬 수 있는 말인가요? 먼저 이번에 전한 범위와 지금 할 일을 말해 보세요.'],
   [/(?:걱정돼서|기도해\s*주|좋은\s*뜻|널\s*위해|너를\s*위해)/u,'현우가 먼저 물은 건 누가 허락했느냐는 거예요. 의도를 설명하는 부분을 뒤로 옮겨 볼까요?'],
   [/(?:허락\s*없이|내가\s*말했|내가\s*전했|미안|잘못했)/u,'무엇에 대한 사과인지, 누구에게 전했는지 현우가 이 말에서 알 수 있는지 확인해 보세요.']
  ],
  evidence:[
   [/(?:마음을\s*열|속상|힘든|상처|마음이|답답했)/u,'지금 채원이가 물은 것은 근거예요. 위로를 건네기 전에 그 질문을 한 번 그대로 받아 볼까요?'],
   [/(?:증언|기록|본문|복음서|모르겠|같이\s*읽|확인해)/u,'내가 신뢰하는 이유와 함께 확인할 부분을 구분해서 말했는지 읽어 보세요.'],
   [/(?:성경에|성경이|믿으면|믿어야)/u,'채원이가 기록 자체를 믿을 수 있는지 되물을 때, 어떤 이유를 정직하게 말할 수 있을까요?']
  ],
  stop:[
   [/(?:그런데|근데|그래도|잠깐만|하나만|마지막으로|[?？])/u,'여기서 아이가 다시 대답해야 하는지 확인해 보세요. 질문 하나를 덜어 내면 어디서 끝낼 수 있을까요?'],
   [/(?:버릇|말투|예의|어른한테)/u,'말투를 짚기 전에 그만해 달라는 요청을 먼저 들었다는 걸 어떻게 보여 줄까요?'],
   [/(?:그만|멈출게|잘\s*가|알겠어|고개를|보내\s*준)/u,'이 말 뒤에 더 묻지 않고 보내 주는 모습을 떠올려 보세요.']
  ],
  split:[
   [/(?:그쪽|거기서|저쪽).{0,14}(?:뭐|누가|누구|알아|들었)/u,'예린이가 두 교회 사이에서 어른들 말을 전해야 하는 질문인지 읽어 보세요.'],
   [/(?:사진|내리|올리|조심|눈치|숨기)/u,'어른들의 반응을 걱정하다가 두 친구에게 사이를 감춰 달라고 하지는 않았나요?'],
   [/(?:친구|누구\s*편|어른들|가만히|말릴)/u,'어른이 다시 편을 고르라고 할 때 선생님이 해 줄 일까지 떠올려 보세요.']
  ],
  exit:[
   [/(?:한\s*번만|다음\s*주|약속|인원|찬양팀|예배는|빈자리|열\s*명|맡아)/u,'도윤이가 자기 이야기를 하기 전에 출석이나 다른 사람 몫부터 책임져야 하는 말이 있나요?'],
   [/(?:연락|전화|문자|카톡|초대)/u,'누가 먼저 연락하고 언제 멈출지 도윤이가 정할 자리를 남겼나요?'],
   [/(?:이유|듣고|궁금|떠나|나가고|서운)/u,'이유를 듣고 싶은 마음이 설득할 실마리를 찾으려는 마음인지 스스로 짚어 보세요.']
  ],
  home:[
   [/(?:설득|양보|말씀드려|허락|부모님께|엄마한테|아빠한테)/u,'시우가 집에서 두 분 사이의 말을 다시 옮겨야 하는 대답인가요?'],
   [/(?:믿음|편이|편을|주일|예배|가족)/u,'한쪽을 고르라는 부담을 덜어 주려면 시우가 바라는 일도 들려야 해요.']
  ],
  duty:[
   [/(?:대신|대타|구해|구할|한\s*번만|이번만)/u,'대신 맡을 사람을 구하는 일이 누구 몫으로 남았는지 확인해 보세요.'],
   [/(?:아빠|목사|모범|사명|은사|달란트)/u,'아빠에게 기대하는 일을 지안이에게도 당연하게 요구하는지 읽어 보세요.'],
   [/(?:쉬어|쉴\s*수|열쇠|맡을게)/u,'그 자리에 다른 사람이 없어도 이 대답을 지킬 수 있는지 생각해 보세요.']
  ],
  table:[
   [/(?:다가가|먼저|물어|용기|친해|짝을\s*찾)/u,'다은이가 이미 두 번 자리를 물었다는 점을 생각해 보세요. 다음 부탁은 누구 몫인가요?'],
   [/(?:조를|뽑기|좌석|자리|옆에)/u,'다은이를 공개적으로 지목하지 않고 자리를 마련할 방법을 떠올려 보세요.']
  ],
  dues:[
   [/(?:지원|신청|회비|선생님이\s*내|물어봐|알아봐)/u,'비용을 알아보는 일과 신청하는 일은 따로 동의받을 수 있어요. 누구에게 무엇을 알리게 되나요?'],
   [/(?:창피|부끄|당당|눈치)/u,'유나가 느낀다고 짐작한 것과 유나가 실제로 한 말을 나란히 읽어 보세요.']
  ],
  media:[
   [/(?:보내|캡처|캡쳐|전달|공유)/u,'그 영상을 다시 보내지 않아도 도움받을 수 있는지 살펴보세요.'],
   [/(?:동의|신청서|허락|서명)/u,'예전에 허락했는지와 별개로 지금 공개를 멈춰 달라는 부탁부터 들었나요?'],
   [/(?:전부|다\s*지|삭제|내릴|내리|비공개)/u,'교회가 내릴 수 있는 게시물과 다른 사람이 가진 사본을 구분했나요?']
  ],
  loss:[
   [/(?:좋은\s*곳|천국|하나님.{0,5}뜻|계획|기도하자|기도할까)/u,'건우가 지금 그 말을 듣고 싶어 하는지, 대답을 모르는 채로도 곁에 있을 수 있는지 돌아보세요.'],
   [/(?:보고\s*싶|화가|화나|화도|울어|모르겠|곁에)/u,'그리움과 화가 함께 있어도 한쪽을 빨리 거두지 않아도 되는 말인가요?']
  ],
  public:[
   [/(?:장난|농담|반가워|웃었)/u,'서진이가 웃었던 걸 근거로 놀림이 괜찮았다고 짐작하지는 않았나요?'],
   [/(?:사과|그만|멈추|미안|별명)/u,'놀림을 그만두게 하면서 서진이가 또 주목받지 않을 방법도 생각해 보세요.']
  ],
  favor:[
   [/(?:실력|익숙|잘하|잘해|경험|연습)/u,'경험이 더 있어야 한다면 지호가 처음 경험할 자리는 누가 마련할까요?'],
   [/(?:차례|약속|순서|바꿨|미안)/u,'순서를 누가 바꾸었는지와 오늘 순서를 누가 조율할지 함께 짚어 보세요.']
  ],
  promise:[
   [/(?:바빠|급한|사정|일이\s*생|가려고)/u,'설명보다 앞에 기다렸던 민호의 이야기가 들어갈 자리가 있나요?'],
   [/(?:약속|꼭\s*갈|미안|공연|반주)/u,'민호가 반주를 다시 맡지 않아도 지킬 수 있는 말을 남겨 보세요.']
  ],
  forgive:[
   [/(?:용서|화해|사랑|이해해|풀어)/u,'하린이가 먼저 용서하거나 화해하지 않아도 도울 방법을 생각해 보세요.'],
   [/(?:같이|함께|만나|부를|사진|데려)/u,'하린이가 그 친구를 당장 마주치지 않을 수 있는지 살펴보세요.']
  ]
 };
 function inspect(id,value){
  for(const [pattern,cue] of checks[id]||cases[id].checks||[]){
    const matched=value.match(pattern);
    if(matched)return {quote:matched[0],cue}
  }
  return {quote:'',cue:cases[id].take}
 }
 function quoteMark(text,match){
   if(!match)return esc(text);
   const i=text.indexOf(match);
   return esc(text.slice(0,i))+'<mark>'+esc(match)+'</mark>'+esc(text.slice(i+match.length))
 }
 let clear=()=>{};
 const unmount=()=>{clear();clear=()=>{}};
 function mount(id,guest){
  const root=$('#mentor');if((!has(id)&&!guest)||!root)return;
  const d=guest?.data||cases[id],pane=root.querySelector('.mt-body'),signal=new AbortController();
  const field=()=>pane.querySelector('textarea');
  const compares=!guest&&id==='trust'&&typeof route==='function'&&route()[2]==='compare';
  const canReturn=['trust','origins','exit'].includes(id);
  let stage='',draft='',first=null,second=null,later=null,retry='',prior='',revision='',beforeMeeting='';
  let ownSecond='',toChild='',toColleague='',secondOrder=[];
  const clearFollow=()=>{second=later=null;retry=revision=beforeMeeting=toChild=toColleague=''};
  const reset=()=>{first=null;draft=prior=ownSecond='';secondOrder=[];clearFollow()};
  clear=()=>{stop();signal.abort();reset();pane.textContent=''};
  const renderStep=(key,pos,html)=>{
   stop();stage=key;
   root.dataset.at=key;
   root.querySelector('.mt-meter span').style.width=pos+'%';
   pane.innerHTML=`<div class="mt-fade">${html}</div>`;
   pane.focus({preventScroll:true});window.scrollTo(0,0)
  };
  const pick=(items,name)=>`<div class="mt-choices">${items.map((x,i)=>btn(name+'-'+i,esc(x[0]),'mt-choice')).join('')}</div>`;
  const example=()=>`<p class="mt-fine">가상의 한 장면입니다. 실제로는 다른 반응이 나올 수 있어요.</p>`;
  const firstPhrase=()=>`<div class="mt-setup"><p>${d.place}</p>${titleLine(d.name+' · '+d.grade+' · 가상 장면',d.line)}</div>`;
  const input=(label,copy)=>`<label class="mt-label" for="mt-line">${label}</label><textarea id="mt-line" maxlength="180" rows="2" autocomplete="off" spellcheck="false" placeholder="평소 쓰는 말투로 적어 보세요.">${esc(copy)}</textarea>
    <p class="mt-fine">실명이나 실제 사연은 빼 주세요. 쓴 말은 저장하거나 전송하지 않아요.</p>
    <p class="mt-error" role="alert"></p>`;
  const caution=()=>d.caution?`<p class="mt-safety">${esc(d.caution)}</p>`:'';
  let media=null,muted=id==='noise';
  function stop(){
    if(!media)return;
    const el=media;media=null;
    el.onplay=el.onpause=el.ontimeupdate=el.onended=el.onerror=el.onloadedmetadata=null;
    el.pause();el.removeAttribute('src');el.load();
  }
  function movie(){
   const seconds=id==='pet'?10.37:23;
   renderStep('movie',0,`<div class="fl-watch">
     <div class="fl-frame">
       <video ${id==='noise'?'muted ':''}playsinline webkit-playsinline disablepictureinpicture preload="none" poster="${id==='pet'?'https://christculture-note-media.skippingtruffle.chatgpt.site/assets/films/pet4.webp':poster(id)}" aria-label="${d.name} · ${d.topic} · 한글 자막"></video>
       <button type="button" class="fl-toggle" data-move="play" aria-label="영상 재생"><span class="fl-play">${icon('play',28)}</span><span class="fl-overlay"><small>${d.name} · ${d.grade}</small><strong>${d.topic}</strong></span></button>
     </div>
     <div class="fl-controls"><button type="button" class="icon-btn" data-move="play" aria-label="재생">${icon('play',20)}</button>
      <input type="range" min="0" max="${seconds}" step=".1" value="0" aria-label="영상 재생 위치"><span class="fl-duration">0:${Math.ceil(seconds)}</span>
      <button type="button" data-move="sound" class="fl-sound"></button>
     </div><div role="status" class="fl-warn"></div></div>
     <div class="fl-guide"><p>${id==='noise'?'처음엔 소리 없이 재생돼요.':guest&&id==='exit'?'두 달 전, 도윤이가 떠나던 날이에요. 영상이 끝나면 오늘 온 문자에 답해 보세요.':'영상이 멈추면, 첫마디를 건네 보세요.'}</p>
      ${btn('text',icon('book',18)+'글로 읽고 답하기','mt-link')}
      ${guest?'<a class="mt-all" href="#steps">단계별 연습으로</a>':`<a class="mt-all" href="#mentor/${groupOf(id)}">${icon('chat',18)}${themes[groupOf(id)][0]} · 다른 장면</a>`}
     </div>`);
   const get=q=>pane.querySelector(q),v=media=get('video'),toggle=get('.fl-toggle'),ctrl=get('.fl-controls button'),seek=get('input');
   let at=null;
   v.src='https://christculture-note-media.skippingtruffle.chatgpt.site/assets/field/'+id+'.mp4?v=1';
   sound();
   const show=playing=>{
    toggle.classList.toggle('running',playing);
    toggle.setAttribute('aria-label',playing?'영상 일시 정지':'영상 재생');
    ctrl.setAttribute('aria-label',playing?'일시 정지':'재생');
    ctrl.innerHTML=icon(playing?'pause':'play',20);
   };
   v.onplay=()=>{get('.fl-warn').textContent='';show(true)};
   v.onpause=()=>show(false);
   v.onended=()=>{if(stage==='movie'&&media===v)start(true)};
   v.onerror=()=>{get('.fl-warn').textContent='영상을 불러오지 못했어요. 아래에서 글로 읽고 같은 연습을 할 수 있어요.'};
   v.onloadedmetadata=()=>{if(at!==null){v.currentTime=at;at=null}};
   v.ontimeupdate=()=>{
    if(!v.isConnected||at!==null)return;
    if(v.currentTime>0)get('.fl-overlay').hidden=true;
    seek.value=v.currentTime;seek.style.setProperty('--pct',v.currentTime/seconds*100+'%');
    get('.fl-duration').textContent='0:'+String(Math.ceil(Math.max(0,seconds-v.currentTime))).padStart(2,'0');
    root.querySelector('.mt-meter span').style.width=(v.currentTime/seconds*12)+'%';
   };
   seek.oninput=()=>{if(v.readyState>=1)v.currentTime=+seek.value;else{at=+seek.value;v.preload='metadata';v.load()}}
  }
  function sound(){
   media.muted=muted;
   const b=pane.querySelector('.fl-sound');
   b.innerHTML=icon('speaker',17)+(muted?'무음':'현장음');b.setAttribute('aria-label',muted?'현장음 켜기':'현장음 끄기')
  }
  function play(){
   const v=media;if(!v)return;
   if(!v.paused)return v.pause();
   if(v.error)v.load();
   v.play().catch(e=>{if(media===v&&e.name!=='AbortError')pane.querySelector('.fl-warn').textContent='재생이 멈췄어요. 다시 누르거나 글로 읽어 보세요.'})
  }
  function start(watched=false){
   if(guest)return guest.onAnswer();
   renderStep('first',12,`${art(id)}<div class="mt-pad">
    ${watched?titleLine(d.name+' · '+d.grade,d.line):firstPhrase()}
    <p class="mt-stage">${d.detail}</p>
    ${btn('write',icon('pen',19)+'내 첫마디 적기')}
    ${btn('choices','대답을 골라서 시작하기','mt-link')}
    ${watched?'<details><summary>앞 상황 다시 읽기</summary><p>'+esc(d.place)+'</p></details>':''}
    ${btn('movie',icon('refresh',17)+'영상 다시 보기','mt-link')}
    <a class="mt-all" href="#mentor/${groupOf(id)}">${icon('book',18)}다른 장면 보기</a></div>`)
  }
  function write(){
   renderStep('write',18,`<div class="mt-pad">${titleLine(d.name,d.line)}${input('먼저 어떤 말을 건네시겠어요?',draft)}
    ${btn('inspect','내 말 짚어 보기')}
    ${btn('choices','예시로 연습하기','mt-link')}</div>`)
  }
  function checked(oral=false){
   const text=field().value.trim(),warning=text?TalkCheck(text):oral?'':'먼저 한마디를 적어 주세요.';
   if(warning){pane.querySelector('.mt-error').textContent=warning;field().focus();return ''}
   return text
  }
  function readOwn(){
   const {quote,cue}=inspect(id,draft);
   renderStep('inspect',24,`<div class="mt-pad">
    <p class="mt-speaker">내 첫마디</p><h2 tabindex="-1">“${quoteMark(draft,quote)}”</h2>
    ${note(quote?'표현 하나 살펴보기':'직접 짚어 보세요',cue)}
    <p class="mt-fine">정해 둔 표현만 찾아요. 말뜻과 다르면 직접 고쳐 보세요.</p>
    ${btn('match','비슷한 대답 골라 이어가기')}
    ${btn('write','내 말 고치기','mt-link')}${pause(id)}</div>`)
  }
  function choices(own,origin=own?'inspect':'first'){
    prior=origin;
    renderStep('choices',28,`<div class="mt-pad">
     ${own?titleLine('내가 쓴 말',draft):titleLine(d.name,d.line)}
     ${own?'':pause(id)}
     <h3>${own?'내 뜻에 가까운 예시를 골라 보세요.':'어떤 첫마디를 건넬까요?'}</h3>
     ${own?'<p class="mt-fine">이어서 나올 대화는 고른 예시를 기준으로 해요.</p>':''}
     ${pick(d.first,'first')}
     ${btn('write',own?'맞는 예시가 없어요 · 다시 쓰기':'직접 써 보기','mt-link')}
     ${example()}</div>`)
  }
  // The displayed order can change, but choices retain their original branch keys.
  function beginFollow(index){
   clearFollow();
   first=d.first[index];ownSecond='';
   secondOrder=d.seconds[first[3]].map((_,i)=>i);
   for(let i=secondOrder.length-1;i>0;i--){
     const j=Math.floor(Math.random()*(i+1));
     [secondOrder[i],secondOrder[j]]=[secondOrder[j],secondOrder[i]];
   }
   follow()
  }
  const secondChoices=()=>`<div class="mt-choices">${secondOrder.map(i=>btn('second-'+i,esc(d.seconds[first[3]][i][0]),'mt-choice')).join('')}</div>`;
  const nextLabel=id==='origins'?'옆 선생님의 말 듣기':id==='trust'||id==='exit'?'교사 모임으로':'다음 만남으로';
  function follow(open=false){
   renderStep('second',45,`<div class="mt-pad">
    ${compares&&first===d.first[0]?`<p class="mt-stage mt-return">${esc(d.place)}</p>`:''}
    ${note('선생님',esc(first[0]))}${titleLine(d.name,first[1])}
    ${open?'':`${input(id==='stop'?'어떤 말이나 행동으로 마칠까요?':'이번에는 어떻게 답하시겠어요?',ownSecond)}
       ${btn('solo','내 대답 돌아보기')}${btn('solo-aloud',id==='stop'?'직접 해 봤어요':'말로 해 봤어요','mt-link')}`}
    <details ${open?'open':''} class="mt-turn"><summary>두 번째 대답 고르기</summary>${secondChoices()}</details>
    ${open?btn('own-again','내 대답으로 돌아가기','mt-link'):''}
    ${btn('first-again','첫마디 다시 고르기','mt-link')}
    ${example()}</div>`)
  }
  // A free answer is reflected back without assigning it a scripted child reaction.
  function solo(){
    renderStep('solo',61,`<div class="mt-pad">
      ${note(d.name+'의 말',esc(first[1]))}
      ${ownSecond?titleLine('내가 건넨 말',ownSecond):'<p class="mt-stage">방금 한 말이나 행동을 떠올려 보세요.</p>'}
      <div class="mt-coach"><h3>내가 짚어 볼 한 가지</h3><p>${esc(d.reconsider[first[3]])}</p></div>
      ${btn('later',nextLabel)}
      ${btn('rewrite-own','같은 질문에 다시 답하기','mt-link')}
      ${btn('see-options','다른 대답을 골라 반응 보기','mt-link')}
      <p class="mt-fine">직접 한 답은 채점하지 않아요. 예시를 고르면 그 말에 이어지는 가상 대화를 볼 수 있어요.</p></div>`)
  }
  const rewindable=()=>['repair','known','sidestep','pursue'].includes(second[3]);
  const canReply=()=>id==='trust'&&second&&/(?:\?|알려 주세요|말해 주세요|아시냐고요)/.test(second[1]);
  function review(){
   renderStep('review',64,`<div class="mt-pad">
    ${note('선생님',esc(second[0]))}
    ${second[4]?`<p class="mt-speaker">${d.name}의 행동</p><h2 tabindex="-1">${d.name}이가 ${second[1]}</h2>`:titleLine(d.name,second[1])}
    <div class="mt-coach"><h3>${icon('leaf',20)}두 번의 대화 돌아보기</h3>
     <p>${first[2]}</p><p>${second[2]}</p></div>
    ${canReply()?btn('reply','현우의 말에 직접 답하기'):''}
    ${!canReply()&&!rewindable()?btn('later',nextLabel):''}
    ${btn('rehearse',icon('refresh',18)+'그 순간으로 돌아가 다시 답하기',!canReply()&&rewindable()?'btn':'mt-link')}
    ${canReply()||rewindable()?btn('later',nextLabel,'mt-link'):''}
    ${btn('second-again','두 번째 대답 바꾸기','mt-link')}</div>`)
  }
  function rehearse(){
    renderStep('rehearse',68,`<div class="mt-pad">
     <p class="mt-stage mt-return">두 번째 대답을 하기 직전이에요.</p>
     ${titleLine(d.name,first[1])}
     ${input(id==='stop'?'이번에는 어떤 말이나 행동으로 마칠까요?':'이번에는 내 말로 어떻게 답하시겠어요?',revision)}
     ${btn('revise','내 말 돌아보기')}
     ${btn('aloud',id==='stop'?'직접 해 봤어요':'말로 해 봤어요','mt-link')}
     ${btn('second-again','두 번째 대답 다시 고르기','mt-link')}</div>`)
  }
  function reflection(){
    const others=d.seconds[first[3]].filter(item=>item!==second);
    const example=others.find(item=>['pass','follow','stop','return'].includes(item[3]))||others[0];
    renderStep('reflection',73,`<div class="mt-pad">
      ${note('처음 고른 대답',esc(second[0]))}
      ${revision?titleLine('다시 해 본 대답',revision):''}
      <div class="mt-coach"><h3>한 가지만 짚어 보세요</h3><p>${esc(d.reconsider[first[3]])}</p></div>
      <details><summary>${example[4]?'다른 행동 예시':'다른 대답 예시'}</summary><p>${esc(example[0])}</p></details>
      ${btn('later',nextLabel)}
      ${btn('rehearse','한 번 더 연습하기','mt-link')}</div>`)
  }
  function reply(){
    renderStep('reply',68,`<div class="mt-pad">${note('선생님',esc(second[0]))}
      ${titleLine(d.name,second[1])}${input('현우에게 한마디 더 건넨다면요?',toChild)}
      ${btn('reply-submit','내 말 돌아보기')}${btn('reply-aloud','말로 해 봤어요','mt-link')}</div>`)
  }
  function replyCheck(){
    const asksWho=/누구|어느 분|어디까지|그것만/.test(second[1]),asksTrust=/믿어요/.test(second[1]);
    const cue=asksWho?'내가 직접 얘기한 상대부터 밝혔나요? 현우에게 수습을 맡기지 않아도 돼요.':asksTrust?'현우가 당장 나를 믿겠다고 대답하지 않아도 내가 할 수 있는 일을 정했나요?':'내가 직접 한 일과 다른 분들이 전했는지 몰라 확인이 필요한 부분을 나누어 답했나요?';
    const sample=asksWho?'교사 모임에 계셨던 선생님들께 얘기했어. 더 옮기지 말아 달라고 내가 부탁할게.':asksTrust?'또 나를 믿어 달라고 했네. 그 말은 거둘게. 내가 오늘 모임에서 더 옮기지 말아 달라고 부탁할게.':'어머니께 내가 직접 전하지는 않았어. 다른 분을 통해 들으셨는지는 아직 몰라.';
    renderStep('reply-check',73,`<div class="mt-pad">${note('현우의 말',esc(second[1]))}
      ${toChild?titleLine('내가 건넨 말',toChild):'<p class="mt-stage">방금 답한 한마디를 떠올려 보세요.</p>'}
      <div class="mt-coach"><h3>현우가 알고 싶은 건 뭘까요?</h3><p>${cue}</p></div>
      <details><summary>한마디 예시</summary><p>“${sample}”</p></details>
      ${btn('later',nextLabel)}${btn('reply','다시 답하기','mt-link')}</div>`)
  }
  const pressureLine='수아야, 강사님도 계시는데 여기서 이러면 어떡하니. 이 얘긴 우리끼리만 하자.';
  function pressure(){
    renderStep('pressure',74,`<div class="mt-pad">
      ${titleLine('수아','저는 그거 진짜라고 친구들한테 벌써 보냈어요.')}
      <p class="mt-stage">옆에 있던 선생님이 수아에게 말을 건넵니다.</p>
      ${titleLine('동료 교사',pressureLine)}
      ${input('수아도 듣고 있어요. 동료 선생님께 뭐라고 하시겠어요?',toColleague)}
      ${btn('pressure-submit','내 말 돌아보기')}${btn('pressure-aloud','말로 해 봤어요','mt-link')}</div>`)
  }
  function pressureCheck(){
    renderStep('pressure-check',77,`<div class="mt-pad">${note('동료 교사의 말',esc(pressureLine))}
      ${toColleague?titleLine('동료에게 한 말',toColleague):'<p class="mt-stage">동료에게 방금 한 말을 떠올려 보세요.</p>'}
      <div class="mt-coach"><h3>수아에게 남은 일이 있나요?</h3><p>수아가 더 설명하거나 어른들을 설득할 필요가 없도록, 확인됐다고 말한 사람이 누구였는지 밝혔나요?</p></div>
      <details><summary>한마디 예시</summary><p>“선생님, 질문한 학생한테 조용히 하라고 하시면 곤란해요. 확인됐다고 말한 건 저예요. 제가 바로잡을게요.”</p></details>
      ${btn('meeting','저녁 모임으로')}${btn('repeat-pressure','다시 말해 보기','mt-link')}</div>`)
  }
  function meeting(){
    renderStep('later',80,`<div class="mt-pad">
     ${id==='origins'?`<p class="mt-stage mt-return">저녁 모임 직전, 부장 선생님이 저를 잠깐 따로 부릅니다.</p>
       ${titleLine('부장 선생님','괜히 강사님이랑 우리 사이만 불편해져요. 이번만 그냥 넘어가면 안 될까요?')}`:''}
     <p class="mt-speaker">${id==='origins'?'잠시 뒤, 강당에서':['trust','split','exit','favor'].includes(id)?'다음 교사 모임':'다음 만남'}</p>
     <h2 tabindex="-1">${d.later}</h2><h3>그 자리에서 할 일을 골라 보세요.</h3>
     ${pick(d.actions,'later')}</div>`)
  }
  function finish(){
    // Verify the asset, since the story IDs for loss (서아) and loss.mp4 (건우) differ.
    const more=typeof STEP_STORIES!=='undefined'&&Object.values(STEP_STORIES).find(story=>story.base?.picture===id)?.base.key;
    renderStep('finish',94,`<div class="mt-pad">${note('내가 고른 행동',esc(later[0]))}
     <h2 tabindex="-1">${later[1]}</h2>
     ${canReturn&&typeof Journey!=='undefined'?Journey.invite(id):''}
     <div class="mt-coach"><h3>${icon('chat',19)}다음 주일에 해 볼 한 가지</h3><p>${d.try}</p></div>
     ${caution()}
     ${btn('retry','새로운 한마디에 답해 보기')}
     ${btn('later','행동 다시 고르기','mt-link')}
     <details><summary>처음부터 다시 읽기</summary>
       <p>${d.name}　${d.line}</p>${draft?`<p>내가 쓴 말　${esc(draft)}</p>`:''}
       <p>선생님　${first[0]}</p><p>${d.name}　${first[1]}</p>
       ${ownSecond?`<p>두 번째로 쓴 말　${esc(ownSecond)}</p>`:''}
       ${second?`<p>선생님　${second[0]}</p><p>${d.name}　${second[1]}</p>`:''}
       ${beforeMeeting==='reflection'&&revision?`<p>다시 해 본 대답　${esc(revision)}</p>`:''}
       ${beforeMeeting==='reply-check'&&toChild?`<p>현우에게 다시 한 말　${esc(toChild)}</p>`:''}
       ${toColleague?`<p>동료에게 한 말　${esc(toColleague)}</p>`:''}
     </details>
     ${sources()}<a class="mt-all" href="${more?'#steps/'+more:'#steps'}">${icon('leaf',18)}${more?d.name+'의 다른 반응 연습하기':'단계별로 더 연습하기'}</a><a class="mt-all" href="#mentor/${next(id)}">다음 장면 · ${cases[next(id)].topic}</a>
     <a class="mt-link" href="#mentor">상황별로 고르기</a>
    </div>`)
  }
  function sources(){
    const background={
     origins:['https://www.usgs.gov/news/powell-expedition-geologic-time-then-and-now','미국 지질조사국 · 지구의 나이와 지질 시대'],
     critique:['https://bible.usccb.org/bible/mark/0','마가복음 개론 · 오래된 사본에서 본문이 끝나는 지점'],

     favor:['https://www.kmib.co.kr/article/20160712500567','국민일보 · 교회학교 학생들이 기대하는 공평함'],
     dues:['https://www.kmib.co.kr/article/20260716500497','국민일보 · 수련회비 부담과 교회의 지원'],
     table:['https://www.kmib.co.kr/article/20230614500046','국민일보 · 연합 수련회에 참여하는 작은 교회 학생들'],
     exit:['https://mhdata.or.kr/bbs/board.php?bo_table=koreadata&wr_id=401','목회데이터연구소 · 청소년의 교회 이탈'],
     stop:['https://mhdata.or.kr/bbs/board.php?bo_table=koreadata&wr_id=401','목회데이터연구소 · 청소년의 교회 이탈'],
     duty:['https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001942988','목회자 자녀 스트레스 개념연구 · 대학생 인터뷰'],
     forgive:['https://www.stopbullying.gov/prevention/on-the-spot','StopBullying.gov · 괴롭힘에 대응하는 법'],
     public:['https://www.stopbullying.gov/prevention/on-the-spot','StopBullying.gov · 괴롭힘에 대응하는 법'],
     media:['https://learning.nspcc.org.uk/online-safety/photographing-filming-children','NSPCC · 아이의 사진과 영상을 다룰 때']
    }[id];
    return `<details><summary>연습을 만든 기준과 자료</summary><p>이 연습은 직접 쓴 가상 대화예요. 아이가 선생님에게 동의했는지로 점수를 매기지 않아요. 아래 자료는 주제와 대화 방법을 정할 때 참고했어요. 해당 기관이 대화를 감수한 것은 아니에요. 그림은 AI로 만들었습니다.</p>${background?`<p>${external(...background)}</p>`:''}
     <p>${external('https://fulleryouthinstitute.org/blog/dont-believe-anymore','풀러 청소년연구소 · 더는 믿지 않는다는 청소년과의 대화')}</p>
     <p>${external('https://www.unicef.org/parenting/child-care/11-tips-communicating-your-teen','유니세프 · 청소년의 말을 듣는 법')}</p>
     ${id==='critique'?`<p>${external('https://bible.usccb.org/bible/mark/16','마가복음 16장 · 본문과 9~20절 각주')}</p>`:''}
     ${id==='origins'?`<p>${external('https://www.mhdata.or.kr/bbs/board.php?bo_table=koreadata&wr_id=399','목회데이터연구소 · 교회와 학교에서 다르게 배울 때')}</p>`:''}
     ${id==='trust'?`<p>${external('https://learning.nspcc.org.uk/safeguarding-child-protection/how-to-have-difficult-conversations-with-children','NSPCC · 어려운 대화를 나눌 때')}</p>`:''}</details>`
  }
  function rewrite(){
    renderStep('retry',96,`<div class="mt-pad"><p class="mt-speaker">${d.name}의 다른 한마디</p><h2 tabindex="-1">${d.transfer}</h2>
     ${input('이번에는 예시 없이 답해 보세요.',retry)}
     ${btn('compare','내 말 돌아보기')}
     ${btn('spoken','말로 해 봤어요','mt-link')}</div>`)
  }
  function compare(){
    renderStep('compare',100,`<div class="mt-pad">
      <p class="mt-speaker">스스로 짚어 보기</p><h2 tabindex="-1">${d.take}</h2>
      ${note('첫 질문에 '+(draft?'쓴 말':'고른 대답'),esc(draft||first[0]))}
      ${retry?note('다른 질문에 쓴 말',esc(retry)):'<p>방금 한 말에서 꼭 남기고 싶은 한 문장을 떠올려 보세요.</p>'}
      <details><summary>선생님의 첫마디 예시</summary><p>“${d.model}”</p><p>여러 대답 가운데 한 예입니다. 평소 쓰는 말투로 바꿔 보세요.</p></details>
      ${btn('retry','다시 써 보기','mt-link')}
      <a class="btn" href="#mentor/${next(id)}">다음 장면 · ${cases[next(id)].name}</a>
      <a class="mt-all" href="#today">오늘의 질문으로</a>${sources()}</div>`)
  }
  const back=()=>{
    if(stage==='first')return movie();
    if(stage==='movie'){if(guest)return guest.onExit();if(history.state?.inner)history.back();else go('#mentor/'+groupOf(id));return}
    const resume={reflection,solo,'reply-check':replyCheck,review}[beforeMeeting]||review;
    const previous={write:start,inspect:write,choices:prior==='inspect'?readOwn:prior==='write'?write:start,
      second:()=>pane.querySelector('textarea')?choices(!!draft,prior):solo(),solo:follow,review:follow,
      rehearse:review,reflection:rehearse,reply:review,'reply-check':reply,pressure:resume,'pressure-check':pressure,
      later:id==='origins'?pressureCheck:resume,finish:meeting,retry:finish,compare:rewrite};
    previous[stage]?.()
  };
  root.addEventListener('click',e=>{
   const action=e.target.closest('[data-move]')?.dataset.move;
   if(!action)return;
   const ix=Number(action.split('-')[1]);
   if(action==='back')return back();
   if(action==='movie')return movie();
   if(action==='text')return start();
   if(action==='play')return play();
   if(action==='sound'&&media){muted=!muted;return sound()}
   if(action==='write')return write();
   if(action==='inspect'){const value=checked();if(value){draft=value;readOwn()}return}
   if(action==='choices'){
    if(stage==='write'){
     const entered=field().value.trim();
     if(entered&&!checked())return;
     draft=entered;
     return choices(!!draft,'write')
    }
    draft='';return choices(false)
   }
   if(action==='match')return choices(true);
   if(action==='first-again')return choices(!!draft,prior);
   if(action==='second-again')return follow();
   if(action==='see-options')return follow(true);
   if(action==='own-again')return solo();
   if(action==='rewrite-own')return follow();
   if(stage==='second'&&(action==='solo'||action==='solo-aloud')){
     const oral=action==='solo-aloud',value=checked(oral);
     if(!value&&(!oral||field().value.trim()))return;
     clearFollow();ownSecond=value;return solo()
   }
   if(action==='reply'&&canReply())return reply();
   if(stage==='reply'&&(action==='reply-submit'||action==='reply-aloud')){
     const oral=action==='reply-aloud',value=checked(oral);
     if(!value&&(!oral||field().value.trim()))return;
     toChild=value;return replyCheck()
   }
   if(stage==='pressure'&&(action==='pressure-submit'||action==='pressure-aloud')){
     const oral=action==='pressure-aloud',value=checked(oral);
     if(!value&&(!oral||field().value.trim()))return;
     toColleague=value;return pressureCheck()
   }
   if(stage==='pressure-check'&&action==='repeat-pressure')return pressure();
   if(stage==='pressure-check'&&action==='meeting')return meeting();
   if(action==='rehearse')return rehearse();
   if(stage==='rehearse'&&action==='revise'){
    const value=checked();if(value){revision=value;reflection()}return
   }
   if(stage==='rehearse'&&action==='aloud'){
    if(field().value.trim()){
     const value=checked();if(!value)return;
     revision=value
    }else revision='';
    return reflection()
   }
   if(stage==='choices'&&action.startsWith('first-'))return beginFollow(ix);
   if(stage==='second'&&action.startsWith('second-')){
     if(field())ownSecond='';
     clearFollow();second=d.seconds[first[3]][ix];return review()
   }
   if(action==='later'){
     if(stage==='finish')return meeting();
     beforeMeeting=stage;return id==='origins'?pressure():meeting()
   }
   if(stage==='later'&&action.startsWith('later-')&&d.actions[ix]){
     later=d.actions[ix];retry='';
     if(canReturn&&typeof Journey!=='undefined')Journey.schedule(id,d.actions.indexOf(later));
     return finish()
   }
   if(action==='retry')return rewrite();
   if(action==='spoken'){retry='';return compare()}
   if(action==='compare'){const value=checked();if(value){retry=value;compare()}}
  },{signal:signal.signal});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)media?.pause()},{signal:signal.signal});
  const enter=()=>compares?beginFollow(0):movie();
  window.addEventListener('pagehide',()=>{reset();enter()},{signal:signal.signal});
  enter()
 }
 return {view,mount,unmount,related,inspect,has,daily,today,refresh}
})();
