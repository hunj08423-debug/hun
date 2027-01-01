'use strict';
// A short illustrated encounter. The model can select one cue, never invent
// a child response. Everything the visitor writes lives only in this view.
const Film = (()=>{
 const responsePractice={
 "pet": [
  "근데 콩이 얘기 안 하고 딸깍만 해도 돼요?",
  "서아가 말하지 않아도 되는지 짧게 답하고 기다렸나요?",
  "응, 딸깍만 해도 돼. 나도 옆에 조용히 앉아 있을게."
 ],
 "hypo": [
  "근데 선생님도 그 목사님 얘기는 안 하고 좋은 사람 얘기부터 하셨잖아요.",
  "교회를 해명하려 했던 내 말부터 바로잡았나요?",
  "네 얘기를 듣자마자 내가 변명부터 해서 미안해. 그 일을 친구들한테 네가 대신 설명할 필요는 없어."
 ],
 "creation": [
  "그럼 선생님은 지구가 몇 살이라고 생각하세요? 또 사람마다 다르다고요?",
  "지구 나이의 과학적 추정과 성경 본문을 읽는 방식을 구분했나요?",
  "나는 과학자들이 추정한 약 45억 4천만 년으로 알고 있어. 창세기의 ‘하루’를 어떻게 읽는지는 그 숫자와 나눠서 살펴볼까?"
 ],
 "suffer": [
  "그 애 걱정되는 건 맞는데요. 하나님이 왜 안 막으셨냐고요.",
  "뉴스 속 아이의 안부와 하나님에 대한 질문 중 무엇에 답했나요?",
  "왜 막지 않으셨는지 나도 모르겠어. 내가 자꾸 다른 얘기로 넘어갔네."
 ],
 "loaves": [
  "근데 친구가 또 웃으면요? 저보고 어떻게 빵이 늘었는지 설명하래요.",
  "도윤이가 친구에게 믿음을 증명해야 한다는 부담을 덜었나요?",
  "빵이 어떻게 늘었는지 나도 설명 못 해. 친구한테 ‘나도 궁금해, 근데 비웃진 마’라고 해도 돼."
 ],
 "prayer": [
  "근데 저 그날 기도하다 잠들었어요. 그래서 그런 거 아니에요?",
  "기도하다 잠든 일에 책임이 없다고 답하고 아이가 지금 안전한지 살폈나요?",
  "아니야, 네가 잠들어서 싸우신 게 아니야. 지금 집에 돌아가도 안전할 것 같아?"
 ],
 "tongues": [
  "다음에도 손들라 그러면 저만 또 가만히 있어야 돼요?",
  "손을 들지 않을 자유를 전체 모임에서 어떻게 지킬 수 있을까요?",
  "손 안 들어도 돼. 우리 반에선 손들어서 확인하는 순서를 빼자."
 ],
 "jesa": [
  "어른들 일이라면서요. 그럼 엄마가 또 혼나는데 저만 가만있어요?",
  "지아에게 어른 사이의 말다툼을 중재할 몫을 남기지 않았나요?",
  "네가 큰아빠를 말려야 하는 건 아니야. 미리 엄마랑 ‘그때 난 어디에 있으면 좋을까?’ 하고 정해 두는 건 어때?"
 ],
 "inerrancy": [
  "이번에도 버스 오면 그냥 덮으실 거죠? 그럼 제가 또 잘못 본 거예요?",
  "본문에서 확인한 사실과 아직 설명할 수 없는 부분을 나눴나요?",
  "네가 짚은 두 숫자가 나한테도 다르게 보여. 왜 다른지는 아직 모르니, 지금 두 구절을 적고 다시 볼 시간을 정하자."
 ],
 "war": [
  "제가 안 읽으면요? 그럼 아기들까지 죽인 게 괜찮아져요?",
  "읽기 순서를 넘기는 것과 본문의 폭력에 답하는 것을 구분했나요?",
  "아니, 네가 안 읽는다고 그 일이 괜찮아지진 않아. 나도 그 대목과 하나님의 사랑을 어떻게 함께 이해할지 아직 모르겠어."
 ],
 "hell": [
  "어른한테 말하면 뭐가 달라져요? 할머니가 어디 계신지는 그대로잖아요.",
  "할머니의 사후를 단정하지 않으면서 오늘 밤 받을 도움을 구체화했나요?",
  "할머니가 어디 계신지 내가 단정할 수는 없어. 오늘 밤 잠이 안 올 때 곁에 있어 줄 어른에게 지금 같이 말해 볼까?"
 ],
 "women": [
  "다른 교단 말고요. 여기서도 제가 목사님 될 수 있냐고요.",
  "우리 교단의 규정을 정확히 아는지, 확인할 방법이 있는지 짚었나요?",
  "우리 교단에서 여성에게 목사 안수를 주는지는 내가 정확히 몰라. 지금 교단 이름부터 확인하고 안수 규정을 같이 찾아보자."
 ],
 "interfaith": [
  "같이 앉아 줬다는 얘기만 하시네요. 그 친구는 지옥 가냐고요.",
  "수아가 묻는 친구의 구원에 대해 아는 범위를 직접 말했나요?",
  "네 친구가 죽은 뒤 어디로 갈지 나는 몰라. 네가 물은 건 그건데, 내가 점심 얘기만 했네."
 ],
 "catholic": [
  "엄마한테 가서 그 기도 하지 말라고 제가 얘기해야 돼요?",
  "예린이가 두 부모 사이에서 신앙을 판정하거나 전달할 필요가 없다고 했나요?",
  "아니, 네가 엄마의 기도를 고치러 갈 필요는 없어. 궁금하면 그 기도가 어떤 뜻인지부터 나랑 같이 알아보자."
 ],
 "identity": [
  "근데 담임쌤이 왜 놀리냐고 물으면요? 저보고 거짓말하라고요?",
  "친구의 사적인 이야기를 밝히지 않고도 직접 본 일을 말할 수 있나요?",
  "거짓말할 필요 없어. ‘애들이 자꾸 친구 흉내를 내며 놀리는 걸 봤어요’라고 네가 본 일만 말하고 도움을 청하자."
 ],
 "cult": [
  "그 선배는 제 질문 끝까지 들어 줬어요. 선생님은 가지 말란 말밖에 없어요?",
  "선배의 의도를 단정하지 않고 비밀 요구와 준호의 질문을 구분했나요?",
  "선배를 잘 몰라도, 비밀로 하라는 모임은 어른과 확인하기 전까진 가지 말자. 계시록에서 궁금했던 건 지금 나한테 들려줄래?"
 ],
 "depress": [
  "잠 못 잔다니까 또 상담이요? 제가 믿음이 부족하냐고 물었잖아요.",
  "믿음에 관한 질문에 직접 답한 뒤 도움을 받을 때 쓸 말을 하나 제시했나요?",
  "잠이 안 오고 우울한 게 네 믿음이 부족하다는 증거는 아니야. 잠들기도 일어나기도 힘들다는 말부터 상담 선생님께 같이 해 볼까?"
 ],
 "parent": [
  "제 탓이 아니라고만 하시니 답답해요. 이번 주일에 또 깨워요, 말아요?",
  "이번 일요일 아침에 바로 적용할 수 있는 선택지를 제시했나요?",
  "이번엔 억지로 깨워 데려오는 건 쉬어 보셔도 돼요. 토요일에 도윤이한테 ‘내일 깨워 줬으면 좋겠니?’ 하고 미리 물어보실래요?"
 ],
 "fade": [
  "다음에도 믿음이 안 돌아오면요? 그때도 저랑 이렇게 만나실 거예요?",
  "다음 만남을 출석이나 신앙 회복의 조건과 분리했나요?",
  "응, 네 믿음이 달라지지 않아도 다시 만나고 싶어. 다음엔 예배 얘기 없이 차 한잔할까?"
 ],
 "canaan": [
  "쉬어도 된다면서 왜 대타는 제가 구해야 돼요? 그게 쉬는 거예요?",
  "봉사 공백을 메울 책임까지 서준이에게 남겨 두지 않았나요?",
  "쉬겠다는 사람한테 대타까지 맡기면 못 쉬지. 지금 담당자에게 빈자리는 팀에서 조정해 달라고 같이 전할까?"
 ]
};
 const scenes={
  pet:{who:'서아',age:'초등학교 3학년',chapter:'01',title:'서아의 빨간 목줄',short:'서아의 빨간 목줄',aim:'말을 줄이고 곁에 있기',
    start:'예배가 끝나고, 서아가 빨간 목줄을 만지작거려요.',
    ask:'선생님, 우리 콩이가 죽었어요. 콩이도 천국에 갔어요?',adult:'선생님도 잘 모르겠어. 옆에 좀 앉아도 돼?',
    line:'네. 근데 이거 자꾸 딸깍거려도 돼요?',lead:'서아 손에서 어떤 소리가 들리나요?', sample:'그 소리 들으면 콩이가 생각나니?',
    prompt:'지금은 목줄 소리를 계속 내도 되는지 묻고 있어요.',
    next:'다음에 아이가 소중한 물건을 보여 주면, 설명을 부탁하기 전에 같이 바라봐 주세요.',
    demo:['서아가 마지막에 뭘 물었는지 기억나세요?', '저라면, 딱 이만큼만 말해 볼 것 같아요.', '“응. 나도 여기서 같이 들을게.”','그리고 이렇게, 잠깐 기다려 주는 거예요.'],
    // Intent description for manual correction, brief observation, next move, comparison label.
    cues:{
     allow:['소리를 내도 된다고 했어요','서아가 물은 것에 바로 답한 말로 들려요. 이 한마디 뒤에 잠깐 조용해져도 괜찮아요.','허락하는 말만 남기고, 조용히 옆에 앉아 있는 시간을 상상해 보세요.','소리를 내도 된다는 말'],
     limit:['소리를 줄이거나 자리를 옮기자고 했어요','소리를 조절해야 할 때도 있죠. 서아에게는 목줄까지 넣어 두라는 말처럼 들릴 수도 있어요.','어디서라면 괜찮을지, 서아가 고를 수 있게 말해 볼까요?','소리나 장소에 대한 제안'],
     care:['그리운 마음을 알아주고 싶었어요','콩이를 그리워하는 마음을 헤아려 주셨네요. 서아 손에는 아직 목줄이 있죠.','그 마음은 그대로 두고, 소리를 내도 되는지 한마디 보태 볼까요?','마음을 헤아리는 말'],
     probe:['무슨 생각이 드는지 물었어요','콩이 이야기를 좀 더 듣고 싶으셨나 봐요. 서아가 대답하지 않아도 될 틈을 남겨 볼까요?','질문을 잠시 빼고, 서아가 물은 것에만 짧게 답해 보세요.','이야기를 청하는 질문'],
     solve:['안심시키거나 해결해 주고 싶었어요','빨리 안심시켜 주고 싶을 때 나오는 말일 수 있어요. 지금은 아주 작은 부탁이 하나 남아 있어요.','콩이에게 무슨 일이 생겼을지 결론짓지 않고, 목줄 소리에만 답해 볼까요?','결론을 먼저 건네는 말'],
     unsure:['다른 뜻이었어요','어느 대목을 짚으면 좋을지 확신이 없어요. 이 말에 담은 뜻을 직접 골라도 돼요.','서아가 손에 쥔 목줄을 떠올리며, 소리를 내도 되는지 한마디로 답해 보세요.','직접 살펴볼 말']
    }
  },
  hypo:{who:'현우',age:'고등학교 1학년',chapter:'02',title:'현우가 엎어 둔 휴대폰',short:'현우의 휴대폰',aim:'내가 먼저 한 말 고치기',
    start:'편의점 앞, 현우가 휴대폰을 엎어 놓아요.',
    ask:'선생님, 목사님이 또 나쁜 짓을 했대요. 저 교회 계속 다녀야 돼요?',adult:'모든 교회가 그렇진 않아. 좋은 분들도 많잖아.',
    line:'저도 알아요. 근데 그 얘길 제가 애들한테 해야 돼요?',lead:'현우의 마지막 말에 귀 기울여 보세요.',sample:'친구들이 너한테 뭐라고 했어?',
    prompt:'현우가 “제가 해야 돼요?” 하고 다시 물었어요.',
    next:'해명부터 하고 싶어질 때, ‘지금 네가 그 일을 설명해야 할 것 같다는 말이야?’ 하고 확인해 보세요.',
    demo:['현우가 마지막에 한 말, 기억나세요?', '“제가 해야 돼요?” 저는 그 말이 걸렸어요.','“아, 선생님이 변명부터 했네.”','“미안해. 네가 대신 설명할 일은 아니야.”'],
    cues:{
     burden:['현우가 설명했으면 했어요','현우에게 친구들을 설득할 몫이 남는 말처럼 들려요. 현우도 그 뉴스를 처음 들었다면 어떨까요?','교회를 설명하는 일을 현우가 맡아야 하는지, 어른의 입장에서 다시 답해 보세요.','현우에게 설명을 맡기는 말'],
     release:['현우가 설명할 필요는 없다고 했어요','“제가 해야 돼요?”에 바로 답해서, 누구 몫인지 짚어 준 말로 들려요.','그 뜻은 그대로 두고, 선생님이 먼저 변명한 부분을 짧게 고쳐 볼까요?','부담을 덜어 주는 말'],
     defend:['교회에 대해 설명하고 싶었어요','교회의 사정을 더 설명하고 싶을 수 있죠. 현우는 이미 “저도 알아요”라고 했어요.','이번엔 교회에 대한 설명을 빼고, “제가 해야 돼요?”에만 답해 보세요.','교회에 대한 설명'],
     probe:['무슨 일이 있었는지 물었어요','친구들 사이에 무슨 일이 있었는지 들을 수 있는 질문이에요. 그 전에 현우가 물은 게 하나 있죠.','그 질문 앞에, 현우가 친구들에게 해명할 필요가 있는지 먼저 답해 볼까요?','상황을 묻는 질문'],
     care:['현우의 마음을 알아주고 싶었어요','현우가 느꼈을 부담에 마음이 가셨나 봐요. 이제 그 부담을 누가 져야 할지 짚어 볼까요?','“제가 해야 돼요?”에 대한 대답을 한마디 덧붙여 보세요.','마음을 헤아리는 말'],
     repair:['앞서 한 말을 고치고 싶었어요','선생님이 먼저 한 말을 돌아보셨네요. 어른이 말을 고쳐도 된다는 걸 보여 줄 수 있어요.','그 뒤에 현우가 친구들에게 대신 설명할 필요가 있는지 답해 볼까요?','어른이 자기 말을 고치는 말'],
     unsure:['다른 뜻이었어요','한 가지 뜻으로 읽기 어려웠어요. 어떤 마음으로 건넨 말인지 직접 골라도 돼요.','“제가 해야 돼요?”에서 ‘제가’에 귀 기울이며 짧게 답해 보세요.','직접 살펴볼 말']
    }
  }
 };
 const has=id=>Object.prototype.hasOwnProperty.call(scenes,id);
 const img=(id,i)=>'https://christculture-note-media.skippingtruffle.chatgpt.site/assets/films/'+id+i+'.webp';
 const play=(size=25)=>`<span class="fl-play">${icon('play',size)}</span>`;
 const {order,branches,stories,clips,thoughts,groups,safety}=FILM_BOOK;
 const pairLabel=id=>id==='parent'?'어머니':id==='fade'||id==='canaan'?'청년':'아이';
 for(const id of order){
   const daily=scene(id),base=Q.scenes.find(x=>x.id===id);
   const who=daily?.name||base.name,age=daily?daily.who.split(' · ').slice(1).join(' · '):base.grade;
   const d=stories[id];
   if(d){
     const other=pairLabel(id);
     const cues={
       focus:['지금 가장 마음에 걸린 부분을 짚고 싶었어요',d.direct,d.nextTry,d.label],
       care:['마음을 먼저 알아주고 싶었어요','마음을 받아 주려는 구절로 읽었어요. '+d.notice,d.tryOne,'마음을 헤아리는 말'],
       probe:['사정을 더 듣고 싶었어요','이야기를 더 듣고 싶은 질문 같아요. '+d.notice,d.tryOne,'한 걸음 더 묻는 말'],
       explain:['배경을 설명하고 싶었어요','배경을 이야기하는 말로 들려요. '+d.notice,d.tryOne,'배경을 설명하는 말'],
       push:['어떻게 할지 방향을 알려 주고 싶었어요',d.limit,d.tryOne,'방향이나 결론을 먼저 주는 말'],
       unsure:['다른 뜻이었어요','지금은 한 가지 뜻으로 읽기 어려워요. 직접 골라도 괜찮아요.',d.tryOne,'함께 확인할 말']
     };
     scenes[id]={...d,age,who,title:d.short,cues,demo:[d.notice,d.tryOne,'“'+d.practice+'”','이 말을 '+other+'에게 건넨 다음 잠깐 기다려 보세요.']};
   }
   let obj=scenes[id];
   obj.thought=thoughts[id]||DAILY_STORIES[id]?.thought;
   obj.age=age;
   obj.topic=obj.topic||({pet:'반려동물과의 이별',hypo:'교회의 잘못과 책임'})[id];
   obj.source=clips[id];
   obj.isDaily=!!daily;
   obj.pos=order.indexOf(id);
   obj.vocative=id==='parent'?'어머니, ':who+((who.charCodeAt(who.length-1)-44032)%28?'아, ':'야, ');
 }
 let lastPosition=0, muted=false;
 const titleNumber=i=>String(i+1).padStart(2,'0');
 const arrow=side=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${side<0?'M15 5l-7 7 7 7':'M9 5l7 7-7 7'}"/></svg>`;
 const listIcon=()=>`<svg class="ico" width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M2 4h1m4 0h11M2 10h1m4 0h11M2 16h1m4 0h11"/></svg>`;
 const skipIcon=dir=>`<svg class="ico fl-skip" aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="currentColor">
   <g${dir<0?' transform="translate(24,0) scale(-1,1)"':''}>
    <path d="M5 5.6c0-1 1-1.55 1.84-.99l9.1 6.31c.76.53.76 1.63 0 2.16l-9.1 6.31C6 19.95 5 19.4 5 18.4z"/><rect x="17.4" y="4.4" width="2.25" height="15.2" rx="1.12"/>
   </g></svg>`;
 function card(id,i){
   const d=scenes[id],visible=i===lastPosition;
   return `<a class="fl-card" href="#film/${id}" data-slide="${i}" tabindex="${visible?0:-1}" aria-hidden="${!visible}" aria-label="${i+1}편 ${d.short}, ${d.aim}. 23초 영상 열기">
    <div class="fl-art"><img loading="${visible?'eager':'lazy'}" src="${img(id,6)}" width="560" height="700" alt="" draggable="false"><span class="fl-time" aria-hidden="true">${icon('play',14)}0:23</span></div>
    <div class="fl-caption"><h3>${d.short}</h3><p>${d.aim}</p><blockquote>“${d.ask}”</blockquote></div>
   </a>`
 }
 const shelf=(standalone=false)=>`<section class="fl-shelf" aria-label="영상으로 대화 연습" aria-roledescription="슬라이드">
  ${standalone?'':`<div class="heading"><h2>영상으로 대화 연습</h2><span>${icon('star',17)}참새 코칭</span></div>`}
  <div class="fl-cards">${order.map(card).join('')}</div>
  <div class="fl-nav">
   <a class="fl-topics" href="#films/topics">${listIcon()}주제별로 찾기</a>
   <div class="fl-pager">
    <button type="button" data-shift="-1" aria-label="이전 영상" title="이전 영상">${skipIcon(-1)}</button>
    <output aria-live="polite" aria-atomic="true">${lastPosition+1} / ${order.length}</output>
    <button type="button" data-shift="1" aria-label="다음 영상" title="다음 영상">${skipIcon(1)}${icon('refresh',19)}</button>
   </div>
  </div>
 </section>`;
 function bindShelf(){
   const el=$('.fl-shelf');if(!el)return;
   const rail=el.querySelector('.fl-cards'),cells=[...rail.children],buttons=el.querySelectorAll('[data-shift]'),out=el.querySelector('output');
   const step=()=>cells[0].getBoundingClientRect().width+parseFloat(getComputedStyle(rail).columnGap)||1;
   let current=-1,goal=lastPosition,swiping=false;
   function update(at){
     if(at===current)return;
     const focused=cells.includes(document.activeElement);
     current=lastPosition=at;
     const last=at===cells.length-1;
     buttons[0].setAttribute('aria-disabled',String(at===0));
     buttons[1].title=last?'첫 영상으로':'다음 영상';
     buttons[1].setAttribute('aria-label',last?'첫 영상으로':'다음 영상');
     buttons[1].classList.toggle('restart',last);
     if(focused)cells[at].removeAttribute('aria-hidden');
     if(focused)cells[at].focus({preventScroll:true});
     cells.forEach((cell,i)=>{
       cell.tabIndex=i===at?0:-1;
       cell.setAttribute('aria-hidden',String(i!==at))
     });
     out.textContent=(at+1)+' / '+cells.length;
     out.setAttribute('aria-label',cells.length+'편 중 '+(at+1)+'번째, '+scenes[order[at]].short);
   }
   const clamp=n=>Math.max(0,Math.min(cells.length-1,n));
   function shift(dir,wrap=false){
     const restart=wrap&&dir===1&&current===cells.length-1;
     goal=restart?0:clamp((swiping?current:goal)+dir);
     swiping=false;
     const instant=restart||window.matchMedia('(prefers-reduced-motion: reduce)').matches;
     rail.scrollTo({left:goal*step(),behavior:instant?'instant':'smooth'});
     if(instant)update(goal);
   }
   const start=()=>{swiping=true;goal=current};
   for(const type of ['touchstart','wheel','pointerdown'])rail.addEventListener(type,start,{passive:true});
   rail.addEventListener('scroll',()=>{
      if(!rail.isConnected)return;
      const at=clamp(Math.round(rail.scrollLeft/step()));
      if(swiping)goal=at;
      update(at);
   },{passive:true});
   rail.addEventListener('scrollend',()=>{goal=current});
   el.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key)||e.altKey||e.ctrlKey||e.metaKey)return;
    e.preventDefault();shift(e.key==='ArrowLeft'?-1:1)
   });
   for(const b of buttons)b.onclick=()=>{if(b.getAttribute('aria-disabled')!=='true')shift(+b.dataset.shift,true)};
   rail.scrollLeft=goal*step();update(goal);
   if(typeof ResizeObserver!=='undefined'){
     let width=rail.clientWidth;
     const observer=new ResizeObserver(()=>{
       if(rail.clientWidth!==width){width=rail.clientWidth;goal=current;rail.scrollLeft=goal*step()}
     });observer.observe(rail);
     teardown=()=>observer.disconnect();
   }
 }
 const library=(mode='')=>{
   const topic=mode==='topics';
   return `<div class="container fl-library ${topic?'fl-by-topic':'fl-feature'}">
    <div class="fl-list-head"><h1>${topic?'주제별로 찾기':'영상으로 대화 연습'}</h1><a href="#today" class="icon-btn" aria-label="오늘의 질문으로">${icon('close',22)}</a></div>
    ${topic?`<a href="#films" class="fl-browse-one">${icon('play',16)}한 편씩 보기</a>
    <a href="#mentor" class="fl-to-mentor">${icon('chat',19)} <span>하루 한 편, 실전 대화</span>${arrow(1)}</a>
    <div class="fl-groups">${Object.entries(groups).map(([name,ids],i)=>{
       const first=ids[0];
       return `<details data-group="${i}"><summary><img src="${img(first,6)}" width="56" height="56" alt=""><strong>${name}</strong><span>${ids.length}편</span>${icon('down',20)}</summary>
        <div class="fl-chapters">${ids.map(id=>{
         const d=scenes[id];return `<a href="#film/${id}" data-chapter="${id}"><span>${titleNumber(d.pos)}</span>
          <div class="fl-name"><small>${d.who} · ${d.topic}</small><b>${d.ask}</b></div>${arrow(1)}</a>`
        }).join('')}</div></details>`
    }).join('')}</div>`:`<p>${icon('star',17)}참새 코칭 <span>·</span> 자막과 현장음</p>${shelf(true)}`}
   </div>`
 };
 function bindLibrary(){
   if($('.fl-shelf'))return bindShelf();
   const list=[...document.querySelectorAll('.fl-groups details')];
   const show=(n,restore=false)=>{
     for(const [i,group] of list.entries())group.open=i===n;
     if(restore)return;
     try{history.replaceState({...history.state,filmGroup:n},'')}catch{}
     if(n>=0){
       const group=list[n],box=group.getBoundingClientRect();
       if(box.top<0||box.top>innerHeight*.36)group.scrollIntoView({block:'start'});
     }
   };
   list.forEach((group,i)=>group.querySelector('summary').onclick=e=>{
     e.preventDefault();show(group.open?-1:i);
   });
   const saved=history.state?.filmGroup;
   if(Number.isInteger(saved))show(saved,true);
 }

 const filmBar=(idx,suffix="")=>`<nav aria-label="영상 넘기기" class="fl-jump">
   <a href="#film/${order[(idx+order.length-1)%order.length]}${suffix}" aria-label="이전 영상">${arrow(-1)}이전</a>
   <a class="fl-choose-all" href="#films/topics" aria-label="주제별로 찾기">${listIcon()}${titleNumber(idx)} / 20</a>
   <a href="#film/${order[(idx+1)%order.length]}${suffix}" aria-label="다음 영상">다음${arrow(1)}</a>
 </nav>`;
 const view=id=>!has(id)?'':`<article class="fl" id="film" data-id="${id}">
  <header class="fl-bar"><button data-fl="back" class="icon-btn" aria-label="이전 화면"><svg class="ico" aria-hidden="true" width="23" height="23" viewBox="0 0 24 24"><path d="M15 4 7 12l8 8" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
   <h1>${scenes[id].title}</h1><a href="#today" class="icon-btn" aria-label="영상 연습 닫기">${icon('close',21)}</a></header>
  <div class="fl-track" aria-hidden="true"><i></i></div><div class="fl-pane" tabindex="-1"></div></article>`;
 const groupId=id=>branches[id];
 // Only adjust the exercise when another, explicit move is already there.
 // Don't ask someone to add the apology or invitation they just wrote.
 function lineCue(d,x){
   const c=(d.cues[x.label]||d.cues.unsure).slice();
   if(x.manual||x.label==='unsure')return c;
   const t=x.text.replace(/\s+/g,'');
   if(x.label==='solve'&&/(그만울어|울지마)/.test(t)){
     c[1]='서아가 울음을 그쳐야만 소리를 낼 수 있다고 들을 수도 있어요.';
     c[2]='울음을 그치라는 말은 빼고, 목줄 소리를 내도 되는지 먼저 답해 보세요.';
   }else if(x.label==='solve'&&/(잊자|잊어버려|그만잊어|그만하고잊)/.test(t)){
     c[1]='서아는 목줄 소리를 내도 되는지 물었어요. 이제 잊으라는 말은 콩이를 그리워하는 마음도 멈추라는 뜻으로 들릴 수 있어요.';
     c[2]='잊으라는 말은 잠깐 빼고, 서아가 물은 것에만 짧게 답해 볼까요?';
   }else if(x.label==='release'&&/(미안|변명부터|변명했|앞서갔|사과할게)/.test(t)){
     c[1]='선생님이 먼저 한 말을 돌아보고, 현우가 설명할 몫도 덜어 준 것 같아요.';
     c[2]='이제 현우가 이야기를 더 할지 직접 정할 수 있게, 한마디만 건네 볼까요?';
   }else if(x.label==='release'&&/[?？]$/.test(t)){
     c[2]='이제 끝에 붙인 질문을 잠깐 빼 볼까요? 두 말 사이에 현우가 끼어들 틈을 줘 보세요.';
   }else if(x.label==='allow'&&/(옆에|같이|함께|기다릴|곁에)/.test(t)){
     c[1]='소리를 내도 된다는 말에, 곁에 있겠다는 뜻까지 담으셨네요.';
     c[2]='이번엔 말 대신 고개를 끄덕인다고 생각해 보세요. 그래도 남기고 싶은 말이 있나요?';
   }else if(x.label==='allow'&&t.length<7){
     c[2]='한마디로 충분할 때도 있어요. 여기서 서아가 소리를 낼 때까지 잠깐 기다려 보세요.';
   }else if(x.label==='limit'&&/복도|밖에서|로가|저쪽|자리|다른곳/.test(t)){
     c[2]='자리를 옮기는 게 어려워도 괜찮다는 뜻을 어떻게 전할 수 있을까요?';
   }
   return c;
 }
 // Both the exercise and the guide must point to the same phrase in the submitted line.
 function checkLine(id,raw){
   if(!has(id)||typeof raw!=='string')return null;
   const d=scenes[id],text=raw.trim();
   if(!text||text.length>200||/^(?:딸[깍깎]|달칵|딸칵|음|어라|아하|흠|허허|아이고|그래서|글쎄|모르겠|몰라|네네네|하하|오호|응응응|[\s.,?!…])+$/u.test(text))return null;
   let found;
   try{found=(stories[id]?MoreModel:LineModel).classify(id,text)}catch{return null}
   if(typeof found?.quote!=='string'||!found.quote.trim()||!text.includes(found.quote)||found.label==='unsure'||!Object.prototype.hasOwnProperty.call(d.cues,found.label))return null;
   if(id==='pet'&&found.label==='solve'&&/(?:잊자|잊어|울어|울지마).{0,12}(?:않|말자|거둘|아니|안할|미안|취소)/.test(text.replace(/\s+/g,'')))return null;
   const [,observation,nudge]=lineCue(d,{text,label:found.label});
   return {label:found.label,quote:found.quote,observation,nudge};
 }
 let teardown;
 const unmount=()=>{teardown?.();teardown=null};
 function mount(id){
   const d=scenes[id],root=$('#film'),pane=root.querySelector('.fl-pane'),get=s=>root.querySelector(s);
   const eventScope=new AbortController(),opts={signal:eventScope.signal};
   const btn=(key,t,cls='btn',ico='')=>`<button type="button" data-fl="${key}" class="${cls}">${ico?icon(ico,18):''}${t}</button>`;
   const link=(key,t,ico='')=>btn(key,t,'fl-link',ico);
   let stage='',first=null,current=null,revision=false,draft='',sample=false,backFromFilm='',returnTo='',pendingSeek=0;
   lastPosition=d.pos;
   const extended=!!stories[id],modelPath=extended?'more-model.js':'coach-model.js';
   if((extended?typeof MoreModel==='undefined':typeof LineModel==='undefined')&&!document.querySelector('script[data-line-model="'+modelPath+'"]')){
     const script=document.createElement('script');
     script.src=modelPath+'?v=7';script.dataset.lineModel=modelPath;
     script.onerror=()=>script.remove();document.head.append(script);
   }
   const noMedia=()=>{for(const el of root.querySelectorAll('video')){el.onended=null;el.onpause=null;el.onerror=null;el.pause();el.removeAttribute('src');el.load()}};
   const stop=()=>{for(const el of root.querySelectorAll('video'))el.pause()};
   document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()},opts);
   window.addEventListener('pagehide',e=>{stop();if(e.persisted){draft='';echo='';current=first=null;sample=revision=false;backFromFilm='';movie()}},opts);
   teardown=()=>{eventScope.abort();noMedia();draft='';first=current=null;pane.replaceChildren()};
   function paint(name,percent,html){
     noMedia();stage=name;root.dataset.step=name;
     get('.fl-track i').style.width=percent+'%';
     pane.innerHTML=`<div class="fl-enter">${html}</div>`;
     window.scrollTo(0,0);pane.focus({preventScroll:true});
   }
   const label=t=>`<p class="fl-tag">${t}</p>`;
   const picture=(n=5)=>`<img class="fl-photo" alt="" src="${img(id,n)}">`;
   const quote=()=>`${label(d.who+' · '+d.age)}<h2>“${d.line}”</h2>`;
   function movie(){
     pendingSeek=0;
     paint('watch',0,`<div class="fl-watch">
       <div class="fl-frame">
        <video preload="none" playsinline webkit-playsinline disablepictureinpicture poster="${img(id,4)}" aria-label="${d.title} · 자막 포함"></video>
        <button class="fl-toggle" data-fl="play" aria-label="영상 재생">${play(32)}<span class="fl-overlay"><small>${d.age}　·　23초</small><strong>${d.title}</strong></span></button>
       </div>
       <div class="fl-controls"><button class="icon-btn" data-fl="play" aria-label="재생">${icon('play',20)}</button>
        <input type="range" min="0" max="23" step=".1" value="0" aria-label="영상 재생 위치"><span class="fl-duration">0:23</span>
        <button class="fl-sound" data-fl="sound"></button>
       </div>
       <div class="fl-warn" role="status"></div>
      </div>
      ${backFromFilm||draft||current?'':filmBar(d.pos)}
      <div class="fl-guide"><p>${d.lead}</p>
       ${backFromFilm?btn('resume','연습으로 돌아가기'):link('read','글로 읽고 답하기','book')}
      </div>`);
     const video=get('video'),toggle=get('.fl-toggle'),ctrl=get('.fl-controls button'),seek=get('input');
     function showPlay(isPlaying){
       toggle.classList.toggle('running',isPlaying);
       if(!isPlaying&&video.currentTime>0)get('.fl-overlay').hidden=true;
       toggle.setAttribute('aria-label',isPlaying?'영상 일시 정지':'영상 재생');
       ctrl.setAttribute('aria-label',isPlaying?'일시 정지':'재생');
       ctrl.innerHTML=icon(isPlaying?'pause':'play',20);
     }
     video.onplay=()=>{showPlay(true);get('.fl-warn').textContent=''};
     video.onpause=()=>showPlay(false);
     video.onended=()=>{if(stage==='watch')resumeFilm()};
     video.onerror=()=>{if(video.isConnected){get('.fl-warn').textContent='영상을 불러오지 못했어요. 글로도 같은 연습을 할 수 있어요.';showPlay(false);}};
     video.onloadedmetadata=()=>{if(pendingSeek>0){video.currentTime=pendingSeek;pendingSeek=0}};
     video.ontimeupdate=()=>{
       if(!video.isConnected||pendingSeek)return;
       if(video.currentTime>0)get('.fl-overlay').hidden=true;
       seek.value=video.currentTime;
       seek.style.setProperty('--pct',video.currentTime/23*100+'%');
       get('.fl-duration').textContent='0:'+String(Math.ceil(Math.max(0,23-video.currentTime))).padStart(2,'0');
       get('.fl-track i').style.width=(video.currentTime/23*29)+'%';
     };
     seek.oninput=()=>{if(video.readyState>=1)video.currentTime=+seek.value;else{pendingSeek=+seek.value;video.preload='metadata';video.load()}};
     bindTrack();
   }
   function bindTrack(){
     const v=get('video'),b=get('.fl-sound');
     if(!v.getAttribute('src')||v.error)v.src='https://christculture-note-media.skippingtruffle.chatgpt.site/assets/films/'+id+'.mp4?v=7';
     v.muted=muted;
     b.innerHTML=icon('speaker',17)+(muted?'무음':'현장음');
     b.setAttribute('aria-label',muted?'현장음 켜기':'현장음 끄기');
   }
   function startMedia(el){el.play().catch(e=>{
     if(!el.isConnected||e.name==='AbortError')return;
     get('.fl-warn').textContent='재생이 멈췄어요. 다시 누르거나 글로 읽어 보세요.';
   })}
   function transcript(){
     paint('read',18,`<div class="fl-paper">${picture()}${label('그림 영상　·　글로 읽기')}<p>${d.start}</p>
      <div class="fl-read">${[d.ask,d.adult,d.line].map((x,i)=>`<div>${label(i===1?'선생님':d.who)}<p>“${x}”</p></div>`).join('')}</div>
      ${btn('resume','내 말로 답하기','btn','pen')}</div>${filmBar(d.pos,'/read')}`)
   }
   function resumeFilm(){backFromFilm='';compose()}
   function compose(){
     paint('write',revision?68:32,`<div class="fl-paper">
       ${revision?'':picture()}${quote()}
       ${revision?`<div class="fl-tip">${cue(current)[2]}</div>`:''}
       <label for="fl-own">${revision?'이번엔 어떻게 말해 볼까요?':'뭐라고 대답하시겠어요?'}</label>
       <textarea maxlength="200" autocomplete="off" autocorrect="off" spellcheck="false" id="fl-own" rows="3" placeholder="${d.vocative}…">${esc(draft)}</textarea>
       <p class="fl-private">아래 버튼은 이 기기에서만 작동해요. 실명과 연락처는 빼 주세요.</p>
       <p class="fl-warn" role="alert"></p>
       ${btn('coach',revision?'두 문장 함께 보기':'내 문장 코칭 받기','btn','star')}
       <div class="fl-around">${link('replay','다시 보기','refresh')}${revision?link('retrieve','첫 문장 불러오기'):link('sample','예시로 해 볼게요')}</div>
       ${link('finish',d.who+'의 뒷이야기로','book')}
      </div>`);
     get('textarea').oninput=e=>{draft=e.target.value;sample=!revision&&draft.trim()===d.sample;get('.fl-warn').textContent=''};
   }
   const cue=x=>lineCue(d,x);
   function coach(){
     const text=draft.trim(),warn=get('.fl-warn');
     const issue=!text?'떠오른 말을 한마디 적어 보세요.':TalkCheck(text);
     if(issue){warn.textContent=issue+(issue.includes('범위를 벗어')&&safety[id]?' '+safety[id]:'');get('textarea').focus();return}
     if(revision&&text===first.text){warn.textContent='첫 문장과 같아요. 한 단어를 바꿔 보거나, 여기서 뒷이야기로 넘어가도 돼요.';return}
     const found=checkLine(id,text);
     current={text,sample:sample&&text===d.sample,label:found?.label||'unsure',quote:found?.quote||'',manual:false};
     if(!revision)first=current;
     result();
   }
   function highlight(x){
     const i=x.text.indexOf(x.quote);
     if(!x.quote||i===-1||x.manual)return esc(x.text);
     return esc(x.text.slice(0,i))+'<mark>'+esc(x.quote)+'</mark>'+esc(x.text.slice(i+x.quote.length));
   }
   function reply(x,when){
     return `<div class="fl-reply">${label(x.sample?'연습용 예시':when)}<p>“${highlight(x)}”</p></div>`;
   }
   function result(){
     const c=cue(current),unknown=current.label==='unsure',compare=revision&&!unknown&&first.label!=='unsure'&&!current.manual&&!first.manual;
     const observed=current.manual?(unknown?'고를 만한 뜻이 없었군요. 상대의 마지막 말과 내 문장을 나란히 읽어 보세요.':'“'+c[0]+'” 그 뜻이 상대에게도 전해질까요? 방금 쓴 말에서 그 부분을 찾아보세요.'):c[1];
     paint('result',revision?86:53,`<div class="fl-paper">
       <p class="fl-remember">${d.who}　“${d.line}”</p>
       ${revision?reply(first,'처음 한 말'):''}
       ${reply(current,revision?'다시 건넨 말':'내가 건넨 말')}
       <div class="fl-note">
         <h2>${icon('leaf',21)}${current.manual?'직접 고른 뜻으로 보기':unknown?'함께 짚어 보기':'내 말 한 구절 짚어 보기'}</h2>
         ${compare?`<p class="fl-diff">${first.label===current.label?'두 문장 모두 ‘'+c[3]+'’에 가까워 보여요. 바뀐 표현을 천천히 읽어 보세요.':'처음엔 ‘'+cue(first)[3]+'’, 이번엔 ‘'+c[3]+'’에 귀가 가요.'}</p>`:''}
         <p>${observed}</p>
         ${!unknown&&!revision?`<p class="fl-nudge">${c[2]}</p>`:''}
         ${link('correct',unknown?'내가 담은 뜻 고르기':current.manual?'다른 뜻 고르기':'제 뜻과 달라요')}
       </div>
       ${revision?btn('finish',d.who+'의 뒷이야기 열기','btn','book'):btn('revise','한마디 바꿔 보기','btn','pen')}
       <div class="fl-around">${link('demo','코치의 예시 보기','book')}${revision?link('revise','다시 쓰기'):link('finish','뒷이야기 열기')}</div>
       ${safety[id]?`<aside class="fl-protect">${safety[id]}</aside>`:''}
       <small class="fl-private">${current.manual?'지금은 선택한 뜻에 맞춰 안내해요.':'이 기기에서 일부 표현을 짚었어요. 내 뜻과 다르면 직접 골라 주세요.'}</small>
      </div>`)
   }
   function correct(){
     paint('correct',revision?86:53,`<div class="fl-paper">${reply({...current,quote:''},'내가 건넨 말')}
       <h2>어떤 뜻에 가까웠나요?</h2>
       <div class="fl-choose">${Object.entries(d.cues).map(([k,[t]])=>btn('pick-'+k,t,'btn line')).join('')}</div>
       ${link('result','돌아가기')}</div>`);
   }
   function demo(){
     paint('demo',revision?86:56,`<div class="fl-paper">
       ${picture(6)}${label('코치와 한마디씩')}
       <p>${d.demo[0]}${id==='hypo'?' '+d.demo[1]:''}</p>
       <div class="fl-lines" aria-live="polite"></div>
       ${btn('show','예시 한마디 보기','btn','book')}
       ${link('result','내 문장으로 돌아가기')}
     </div>`)
   }
   function showLines(){
     const a=get('.fl-lines'),b=get('[data-fl=show]');
     a.innerHTML=`<p>${d.demo.slice(2,id==='hypo'?4:3).join(' ')}</p><div class="fl-take">${id==='hypo'?'먼저 한 말을 고치고, 현우가 친구들에게 교회를 대신 설명할 필요가 없다고 말했어요.':id==='pet'?d.demo[3]:d.nextTry}</div>`;
     b.dataset.fl='revise';b.innerHTML=icon('pen',18)+'내 말로 바꿔 보기'
   }
   let echo='';
   function pushback(){
     const [line]=responsePractice[id];
     paint('challenge',92,`<div class="fl-paper">
       ${picture(6)}${label(d.who+'의 한마디 더')}
       <p class="fl-challenge-context">앞 장면에 이어 이렇게 되묻는다면요?</p>
       <h2>“${esc(line)}”</h2>
       <label for="fl-next">이번에는 뭐라고 하시겠어요?</label>
       <textarea rows="3" autocomplete="off" maxlength="180" spellcheck="false" id="fl-next" placeholder="내 말로 짧게 적어 보세요.">${esc(echo)}</textarea>
       <p class="fl-private">이름과 연락처는 빼 주세요. 목소리와 답은 저장하지 않아요.</p>
       <p class="fl-warn" role="alert"></p>
       ${btn('look','내 말 돌아보기')}
       ${link('oral','말로 해 봤어요')}
     </div>`)
   }
   function reflect(spoken){
     const field=get('textarea'),value=field.value.trim();
     const warn=value?TalkCheck(value):(spoken?'':'먼저 한마디를 적어 주세요.');
     if(warn){get('.fl-warn').textContent=warn;field.focus();return}
     echo=value;
     const [line,prompt,example]=responsePractice[id];
     const target=Mentor.related(id);
     paint('reflection',100,`<div class="fl-paper">
       ${label(d.who+'의 한마디 더')}<h2>“${esc(line)}”</h2>
       ${echo?`<div class="fl-letter">${label('내가 적은 말')}<h2>“${esc(echo)}”</h2></div>`:''}
       <div class="fl-take">${label('스스로 짚어 보기')}<p>${esc(prompt)}</p></div>
       <details class="fl-about"><summary>선생님의 한 가지 답변 예시</summary>
       <p>“${esc(example)}”</p>${id==='creation'?`<p>${external('https://www.usgs.gov/news/powell-expedition-geologic-time-then-and-now','미국 지질조사국 · 지구의 나이')}</p>`:''}</details>
       ${safety[id]?`<aside class="fl-protect">${safety[id]}</aside>`:''}
       ${btn('push','한마디 고쳐 보기','btn','pen')}
       ${link('after','뒷이야기로 돌아가기')}
       <a class="fl-to-mentor" href="#mentor/${target}">${icon('play',17)}<span>다른 실전 · ${esc(MENTOR_CASES[target].topic)}</span>${arrow(1)}</a>
     </div>`)
   }
   function end(){
     if(id==='pet'&&current&&!current.sample){
       if(current.label==='allow')Journey.schedule('pet',0);
       else if(current.label==='solve'&&/(잊자|잊어|그만하|새 강아지|다른 강아지)/.test(current.quote))Journey.schedule('pet',1);
       else Journey.schedule('pet',3);
     }
     const next=order[(d.pos+1)%order.length],src=d.source;
     paint('end',100,`<div class="fl-paper">
       <div class="fl-letter">${d.isDaily?DayStory.picture(id):`<img src="${img(id,5)}" class="fl-keepsake" alt="">`}${label(d.who+'의 뒷이야기')}
       <h2>“${esc(d.thought)}”</h2><small>이 장면을 위해 쓴 가상의 이야기예요.</small></div>
       <div class="fl-take">${label('다음 주일에 해 볼 한 가지')}<p>${d.next}</p></div>
       ${safety[id]?`<aside class="fl-protect">${safety[id]}</aside>`:''}
       ${btn('push',d.who+'의 다음 말에 답하기','btn fl-follow','chat')}
       ${id==='pet'&&typeof Journey!=='undefined'&&typeof Journey?.invite==='function'?Journey.invite('pet'):''}
       <a class="fl-expert" target="_blank" rel="noopener noreferrer" href="${esc(src.url)}">
        <span>${icon('play',17)}</span><div><small>${esc(src.by)}</small><strong>${esc(src.title)}</strong><small>${esc(src.kind)} · 새 창</small></div></a>
       <p class="fl-sub">${esc(src.watch)}</p>
       <a href="#film/${next}" class="btn">${icon('play',17)}${d.pos===order.length-1?'첫 편으로':'다음 편'} · ${scenes[next].short}</a>
       <div class="fl-around"><a class="fl-link" href="#films/topics">${listIcon()}주제별로 찾기</a><a href="#today" class="fl-link">오늘의 질문</a></div>
       ${d.isDaily?`<a class="fl-link" href="#pair/${id}/fresh">${icon('chat',17)}둘이 새 질문으로 연습하기</a>`:`<button class="fl-link" data-fl="repeat">${icon('refresh',17)}이 장면 처음부터</button>`}
       <details class="fl-about"><summary>영상과 코칭 안내</summary><p>이야기는 가상으로 구성했으며 그림과 현장음은 AI로 만들었어요. 외부 참고 영상은 별도의 교육 자료예요. 출연자가 이 연습을 감수하거나 추천한 것은 아닙니다.</p>
       <p>기기에서 동작하는 한국어 분류기와 표현 규칙으로 문장의 한 부분을 짚고 미리 쓴 안내를 보여 줍니다. 오해할 수 있으며 개인의 상태나 신앙을 판단하는 용도로 쓰지 마세요. 작성한 답은 서버에 보내거나 저장하지 않아요.</p></details>
      </div>`)
   }
   function back(){
     if(history.state?.fromFirstWord && stage==='read')return history.back();
     if(history.state?.fromFirstWord && stage==='write'&&!revision)return transcript();
     if(stage==='reflection')return pushback();
     if(stage==='challenge')return end();
     if(stage==='end'){if(returnTo==='result')return result();return compose()}
     if(stage==='demo'||stage==='correct')return result();
     if(stage==='result')return compose();
     if(stage==='write'&&revision){if(current===first)revision=false;else draft=current.text;return result()}
     if(stage==='write'||stage==='read'){backFromFilm=stage==='write'?'write':'';return movie()}
     if(backFromFilm)return resumeFilm();
     if(history.state?.inner&&history.state?.inLibrary)history.back();else go('#today')
   }
   // The text reader stays in reading mode while swiping through scripts.
   function flip(delta){
     const next=order[(d.pos+delta+order.length)%order.length];
     go('#film/'+next+(stage==='read'?'/read':''));
   }
   let from=null,blockTap=false;
   root.addEventListener('touchstart',e=>{
     from=null; blockTap=false;
     if(backFromFilm||draft||current||e.touches.length!==1)return;
     if(stage==='watch'?!e.target.closest('.fl-frame'):stage!=='read'||!e.target.closest('.fl-read,.fl-photo'))return;
     const t=e.touches[0];from=[t.clientX,t.clientY];
   },{...opts,passive:true});
   root.addEventListener('touchcancel',()=>{from=null},{...opts,passive:true});
   root.addEventListener('touchend',e=>{
     if(!from||!['watch','read'].includes(stage)||!e.changedTouches.length)return;
     const t=e.changedTouches[0],x=t.clientX-from[0],y=t.clientY-from[1];from=null;
     if(Math.abs(x)<58||Math.abs(x)<Math.abs(y)*1.6)return;
     if(e.cancelable)e.preventDefault();
     blockTap=true;
     flip(x<0?1:-1);
   },{...opts,passive:false});
   root.addEventListener('keydown',e=>{
     if((stage!=='read'&&!e.target.closest('.fl-toggle'))||draft||current||backFromFilm||!['ArrowLeft','ArrowRight'].includes(e.key))return;
     e.preventDefault();
     flip(e.key==='ArrowRight'?1:-1);
     document.querySelector('.fl-toggle')?.focus({preventScroll:true})
   },opts);
   root.addEventListener('click',e=>{
     if(blockTap){blockTap=false;return}
     const k=e.target.closest('[data-fl]')?.dataset.fl;if(!k)return;
     if(k==='back')return back();
     if(k==='push')return pushback();
     if(k==='look'||k==='oral')return reflect(k==='oral');
     if(k==='after')return end();
     if(k==='read')return transcript();
     if(k==='play'){e.stopPropagation();const v=get('video');if(v.error)bindTrack(true);if(v.paused)startMedia(v);else v.pause();return}
     if(k==='sound'){muted=!muted;bindTrack();return}
     if(k==='resume')return resumeFilm();
     if(k==='coach')return coach();
     if(k==='result')return result();
     if(k==='demo')return demo();
     if(k==='repeat'){draft='';sample=revision=false;backFromFilm='';current=first=null;return movie()}
     if(k==='show')return showLines();
     if(k==='correct')return correct();
     if(k.startsWith('pick-')){const l=k.slice(5);if(!Object.prototype.hasOwnProperty.call(d.cues,l))return;current.label=l;current.manual=true;current.quote='';return result()}
     if(k==='sample'){if(!draft.trim()){draft=d.sample;sample=true;get('textarea').value=draft;return coach()}get('.fl-warn').textContent='적어 둔 말이 있어요. 예시를 보려면 먼저 입력한 말을 지워 주세요.';return}
     if(k==='replay'){backFromFilm=stage;return movie()}
     if(k==='revise'){revision=true;sample=false;draft='';return compose()}
     if(k==='retrieve'){if(draft.trim()){get('.fl-warn').textContent='적어 둔 말을 지우면 앞 문장을 불러올 수 있어요.';return}draft=first.text;get('textarea').value=draft;get('textarea').focus();return}
     if(k==='finish'){returnTo=stage;return end()}
   },opts);
   if(route()[2]==='again')pushback();else if(route()[2]==='answer')compose();else if(route()[2]==='read')transcript();else movie();
 }
 return {has,checkLine,shelf,view,mount,unmount,bindShelf,library,bindLibrary,groupId,context:id=>has(id)?{story:scenes[id],challenge:responsePractice[id]}:null}
})();
