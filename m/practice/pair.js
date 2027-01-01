'use strict';
// Only the adult taking the student's part reads the card. Replacing it removes
// both text and follow-up from the DOM. The scene URL never carries the motive.
const Pair=(()=>{
  const graphic=`<svg class="pair-art" viewBox="0 0 116 72" fill="none" aria-hidden="true">
    <path d="M10 33C10 17 24 8 42 8s32 10 32 25-14 25-32 25c-6 0-11-1-15-3L12 61l4-14c-4-4-6-9-6-14Z" fill="#dce8dd" stroke="#346452" stroke-width="2" stroke-linejoin="round"/>
    <path d="M51 35c3-10 13-14 25-14 17 0 29 10 29 22 0 6-2 10-6 14l3 10-13-4c-3 1-8 2-13 2-15 0-26-9-26-22 0-3 0-5 1-8Z" fill="#f8ebd0" stroke="#a37533" stroke-width="2" stroke-linejoin="round"/>
    <path d="M26 29h14m-14 8h8M65 42h.5m11 0h.5m11 0h.5" stroke="#1b493d" stroke-width="4" stroke-linecap="round"/></svg>`;
  const action=(key,label,type='btn')=>`<button type="button" class="${type}" data-pair-action="${key}">${label}</button>`;
  const cue=(who,copy)=>`<div class="pair-cue"><b>${who}</b><p>${copy}</p></div>`;
  const title=(kicker,copy)=>`<span class="pair-kicker">${kicker}</span><h2 tabindex="-1">${copy}</h2>`;
  // Reserved for trying a skill on a new subject without any model answers.
  const trial=[
    ['오늘 제가 기도 안 하면 안 돼요?', '기도하는 건 괜찮은데, 지난번에 친구들이 내 목소리를 따라 했어요.'],
    ['찬양팀은 꼭 노래 잘하는 사람만 할 수 있어요?', '노래하는 건 별로예요. 마이크 연결하는 걸 해 보고 싶어요.'],
    ['선생님도 예배 시간에 딴생각 하세요?', '자꾸 월요일에 있을 시험이 생각나요. 저만 그런지 궁금해요.'],
    ['이번 수련회는 하루만 갔다 와도 돼요?', '같은 방 쓰는 친구들이 밤새 이야기할까 봐 걱정돼요.'],
    ['저도 저쪽 반으로 가면 안 돼요?', '지난주에 전학 온 친구가 혼자 앉아 있는 게 마음에 걸려요.'],
    ['선생님, 감사한 일 꼭 세 개나 써야 돼요?', '한 가지만 생각났는데, 그 얘기를 길게 쓰고 싶어요.']
  ];
  // A second actor reads two lines. What the teacher said never enters the form.
  // Each scene has a first card, a transfer card, and a separate unscored rehearsal.
  const questions={
    respect:'그만 설득해 달라는 말을 듣고 더 권하지 않았다.',
    answer:'아이가 실제로 물은 것에 먼저 답했다.',
    listen:'속마음을 단정하지 않고 아이가 한 말 그대로 들었다.',
    own:'자신이 한 실수를 변명 없이 인정했다.',
    stop:'그만하고 싶다는 말을 듣고 대화를 멈췄다.',
    act:'어른이 할 일을 아이에게 넘기지 않고 직접 맡았다.'
  };
  const subjectOf=id=>id==='course'?{id,topic:'붙잡고 싶을 때'}:scene(id);
  const comparison={
    course:[['respect','act'],
      ['학생이 반 단체 사진을 찍기 전에 줄에서 빠집니다. 선생님은 사진 담당자입니다.','저 사진에 안 나갈게요. 아까도 싫다고 했는데 왜 또 불러요?','그럼 제가 반마다 돌아다니면서 제 사진 올리지 말라고 해야 돼요? 저한텐 더 묻지 마세요.'],
      ['발표를 맡지 않겠다는 학생의 이름을 선생님이 주보에 넣은 상황입니다.','전 간증 안 할 거예요. 사람들 앞에 서기 싫다니까요.','그럼 주보 고쳐 달라고 제가 목사님께 말해야 돼요? 더 설득하지 마세요.'],
      ['새 친구를 매주 데려오는 일을 부탁받은 학생이 버스 시간표를 내려놓습니다.','저 다음 달엔 같이 못 와요. 저도 이제 혼자 오고 싶어요.','제가 다른 애 구해 와야 돼요? 더는 부탁 안 하셨으면 좋겠어요.']],

    pet:[['answer','stop'],
      ['먼저 떠나보낸 강아지 사진을 꺼냅니다.','선생님, 오늘만 이 사진 책상에 올려놔도 돼요?','강아지 얘기는 오늘 안 할래요.'],
      ['고양이가 쓰던 방울을 손에 쥐고 있습니다.','기도할 때도 이거 그냥 들고 있어도 돼요?','무슨 일인지는 그만 물어보셨으면 좋겠어요.'],
      ['죽은 햄스터를 그리다가 연필을 내려놓습니다.','이 그림은 저만 보고 가져가도 돼요?','이제 다른 얘기 하고 싶어요.']],
    hypo:[['own','act'],
      ['선생님이 학생의 출석 고민을 허락 없이 교사 모임에 전했습니다.','제 얘기 선생님이 하셨죠? 한 분한테만 말했는데 왜 다들 알아요?','그럼 다들 연락 그만하시라고 제가 일일이 말해야 돼요?'],
      ['선생님이 학생이 쓴 비공개 기도 제목을 반 단체방에 올렸습니다.','개인적으로 보낸 건데 그걸 왜 단체방에 올리셨어요?','애들이 자꾸 물어요. 제가 직접 지워 달라고 해야 돼요?'],
      ['선생님이 반 모임에서 학생의 전학 소식을 먼저 알렸습니다.','저 아직 친구들한테 말도 안 했는데 선생님이 얘기하셨다면서요?','다른 반에는 말하지 말라고 제가 가서 부탁해야 돼요?']],
    creation:[['own','act'],
      ['선생님이 출처를 확인하지 않은 강연 자료를 과학 수업의 정답처럼 소개했습니다.','선생님이 다 확인하셨다면서요. 근데 강연 자료 출처도 없잖아요.','제가 반 애들한테 일일이 바로잡아야 돼요?'],
      ['선생님이 맥락을 확인하지 않고 과학자 인터뷰 자막 한 줄을 반에 소개했습니다.','전체 영상을 보니까 그분은 반대로 말했는데요. 선생님은 보셨어요?','설마 제가 그 영상 틀고 애들 앞에서 설명하란 건 아니죠?'],
      ['선생님이 공룡 발자국 화석 사진이라고 소개한 자료는 복원도였습니다.','그림이라는데요? 사진이라고 하셨잖아요.','그거 집에 가져간 애들한테는 누가 알려 줘요?']],
    war:[['answer','listen'],
      ['구약 전쟁 이야기를 읽다 책을 덮습니다.','여기 아이들도 죽었다는 말 맞아요?','무섭다는 얘기가 아니에요. 왜 그래야 했는지 궁금해요.'],
      ['교재의 홍수 이야기와 원문을 나란히 펼칩니다.','여긴 방주 밖에 있던 사람들 얘기는 왜 안 나와요?','제가 뭘 느낄지보다 왜 교재에서 뺐는지가 궁금해요.'],
      ['교재 속 전쟁 그림을 가리킵니다.','이 전쟁에서 진 사람들도 가족이 있었겠죠?','슬프다고 한 건 아니고요. 그쪽 이야기도 알고 싶어요.']],
    inerrancy:[['answer','listen'],
      ['성경 아래쪽 작은 글씨를 가리킵니다.','어떤 사본에는 이 말이 없다고요? 그게 무슨 뜻이에요?','제 믿음이 어떤지보다 이 글씨 얘기부터 하고 싶어요.'],
      ['두 번역본을 펼쳐 같은 절을 짚습니다.','둘 다 같은 성경이라면서요. 왜 여기 표현이 달라요?','그냥 번역할 때 뭘 보고 정했는지 궁금해요.'],
      ['복음서 두 곳에 표시해 둔 부분을 보여 줍니다.','두 책에서 얘기하는 순서가 달라 보이는데, 제가 잘못 봤어요?','제가 틀렸다고 우기는 건 아니에요. 순서만 같이 봐 주세요.']],
    loaves:[['answer','stop'],
      ['빵 다섯 개 이야기를 읽고 질문합니다.','선생님은 이게 진짜 있었던 일이라고 믿으세요?','제가 어떻게 생각하는지는 오늘 말 안 할래요.'],
      ['물 위를 걷는 그림 앞에서 멈춥니다.','선생님도 이 얘기 처음부터 믿었어요?','제 얘기는 여기까지만 할게요. 저 이제 갈래요.'],
      ['폭풍을 잠잠하게 하는 이야기를 읽습니다.','선생님도 이거 읽고 의심한 적 있어요?','전 더 얘기하고 싶지 않아요.']],
    suffer:[['listen','stop'],
      ['지진 소식이 나온 뉴스를 보다 휴대폰을 내려놓습니다.','저기 애들은 무슨 잘못을 했다고 저런 일을 겪어요?','제가 지금 어떤지는 얘기 안 할래요. 여기까지 할게요.'],
      ['전쟁 난 나라를 위해 기도하자는 말을 들었습니다.','지난주에도 같이 기도했잖아요. 근데 학교가 또 무너졌대요.','지금은 그 얘기 더 안 하고 싶어요.'],
      ['홍수 피해 소식을 들으며 모금함 앞에 서 있습니다.','왜 항상 있던 걸 다 잃고 나서야 도와주러 가요?','저 그냥 잠깐 혼자 있을게요.']],
    jesa:[['listen','act'],
      ['명절 행사와 반 모임이 겹칩니다.','큰집 가면 또 왜 교회 안 왔냐고 하실 거잖아요.','반 모임 못 가는 이유까지 제가 애들한테 다 설명해야 돼요?'],
      ['부모님 두 분의 종교가 달라 가정 예배 사진을 내기 어렵습니다.','왜 우리 집은 꼭 같이 예배 안 드리냐고 물으세요?','그 사진 안 냈다고 이름 부르실 때마다 제가 설명해야 돼요?'],
      ['명절에 친척 집에 다녀온 일을 발표하라는 과제를 받았습니다.','저희 집은 명절에 다 같이 안 모이는데요.','발표 안 하는 이유를 제가 반장한테 얘기해야 돼요?']],
    tongues:[['own','stop'],
      ['선생님이 묻지 않고 학생을 간증 순서에 넣었습니다.','제가 은혜받았다고 언제 그랬어요? 왜 저부터 시키세요?','저는 이번에 얘기 안 할래요. 이유도 그만 물어보세요.'],
      ['선생님이 미리 묻지 않고 학생을 대표 기도 순서에 넣었습니다.','제 이름 왜 올라가 있어요? 저한테 물어보지도 않으셨잖아요.','안 할래요. 지금 이 얘기도 여기서 끝냈으면 좋겠어요.'],
      ['선생님이 허락 없이 학생의 소감문을 읽었습니다.','그거 선생님만 보시라고 쓴 거잖아요.','이제 그 얘기 그만할래요.']],
    catholic:[['answer','listen'],
      ['할머니가 다니는 성당에서 초대를 받았습니다.','선생님, 저도 할머니랑 같이 성당에 가 봐도 돼요?','교회를 옮기겠다는 게 아니에요. 할머니가 노래하시는 날이거든요.'],
      ['돌아가신 할아버지가 쓰시던 묵주를 꺼냅니다.','할아버지가 성당 다닐 때 쓰시던 건데, 제가 갖고 있어도 돼요?','그걸로 기도하려는 게 아니에요. 손에 쥐고 계시던 게 생각나서요.'],
      ['성당에 다니는 사촌과 함께 성경을 읽으려고 합니다.','사촌 언니가 가져온 성경으로 같이 읽어도 돼요?','누가 맞냐고 묻는 게 아니에요. 둘이 번갈아 읽기로 했어요.']],
    interfaith:[['listen','act'],
      ['친구가 먹지 않는 재료가 반 간식에 들어 있습니다.','왜 걔만 간식 먹을 때마다 자기 종교 얘길 해야 돼요?','다음에도 제가 재료 다 확인해서 걔한테 알려 줘야 돼요?'],
      ['다른 종교를 가진 친구도 참석한 체육대회에 기도 순서가 있습니다.','걔한테 왜 눈 안 감았냐고 애들이 계속 물어요.','다른 애들한테 그만 물어보라고 제가 다 말해야 돼요?'],
      ['친구를 초대했더니 다른 교사가 그 친구의 종교를 물었습니다.','걔가 무슨 종교인지 제가 왜 말해야 돼요?','다른 선생님한테도 안 물어보셨으면 좋겠다고 제가 말해요?']]
  };
  const marks=['했어요','안 했어요','잘 모르겠어요'];
  const day=value=>typeof value==='string'&&/^\d{4}-\d\d-\d\d$/.test(value)&&Number.isFinite(Date.parse(value));
  const plus14=value=>new Date(Date.parse(value)+14*86400000).toISOString().slice(0,10);
  const checked=values=>Array.isArray(values)&&values.length===2&&values.every(v=>Number.isInteger(v)&&v>=0&&v<marks.length);
  function record(){
    const r=local.pairCheck;
    if(!r||typeof r.id!=='string'||!Object.hasOwn(comparison,r.id)||!day(r.first)||!checked(r.before))return;
    if((r.due===plus14(r.first)&&r.after===null)||(!r.due&&day(r.last)&&r.last>=plus14(r.first)&&checked(r.after)))return r;
  }
  function checkView(d,stage,slot,practice){
    const r=record();
    const newRound=slot===3;
    const subject=r&&!newRound?subjectOf(r.id):d;
    const [criteria,first,after,preview]=comparison[subject.id];
    const [place,ask,follow]=[first,after,preview,first][slot];
    const round=['첫 대화','두 번째 대화','미리 연습 · 저장 안 함','새 비교 · 첫 대화'][slot];
    const exit='<a class="pair-light" href="#today">오늘의 질문으로</a>';
    const back=action('check','비교 첫 화면으로','pair-light');
    const notice='<p class="pair-soft">같은 두 분이 같은 역할로 참여해 주세요. 대화는 녹음하지 않아요. 이 브라우저에는 장면 번호와 날짜, 두 가지 행동의 관찰 결과만 남아요.</p>';
    const header=`<header class="pair-bar"><a class="icon-btn" href="${d.id==='course'?'#training':'#pair/'+d.id}" aria-label="비교 닫기">${icon('close')}</a><h1>2주 전후 비교하기</h1><span></span></header>`;
    let copy='',buttons='';
    if(stage==='check'){
      const due=r?.due&&r.due<=dateKey();
      if(!r){
        copy=graphic+title('성인 두 명 · 약 2분 · '+esc(subject.topic),'연습 전, 평소처럼 대답해 보세요.')
          +`<p>한 분은 질문하고 한 분은 선생님이 됩니다. 선생님 역은 화면을 보지 않아요. 대화를 마치면 질문한 분이 두 가지 행동을 표시해요. 2주 뒤에는 다른 상황에서 같은 행동을 살펴봅니다.</p>`+notice;
        buttons=action('check-start','질문할 분만 카드 열기');
      }else{
        copy=graphic+title(`${md(r.first)} 첫 대화 · ${esc(subject.topic)}`,due?'새 질문으로 대화할 날이에요.':`${md(r.due)}부터 다시 만나요.`)
          +`<p>${due?'처음과 같은 분이 선생님 역을 맡아 주세요. 대화가 끝나면 처음 기록과 나란히 볼 수 있어요.':'첫 기록을 남겼어요. 그동안 별도 질문으로 미리 연습해도 기록은 바뀌지 않아요.'}</p>${notice}`;
        buttons=due?action('check-start','질문할 분만 새 카드 열기'):action('check-try','다음 질문 미리 연습하기');
      }
      if(d.id==='course')buttons+='<a class="pair-light" href="#training">2주 연습으로</a>';
      buttons+=exit;
    }else if(stage==='check-card'){
      copy=title(round+' · 질문할 분만','상황을 읽고 질문해 주세요.')
        +`<p class="pair-place">${place}</p><blockquote class="pair-repeat">“${ask}”</blockquote>`
        +cue('대답을 들은 뒤 한마디 더','“'+follow+'”')
        +'<p class="pair-soft">위의 상황과 첫 질문을 소리 내어 읽으세요. 다음 말은 혼자 기억해 뒀다가 카드를 가리고 상대가 대답한 뒤에 건네세요.</p>';
      buttons=action('check-talk','카드 가리고 대화하기')+back;
    }else if(stage==='check-talk'){
      copy=graphic+title(round,'카드를 가렸어요.')+'<p>두 분이 대화를 마칠 때까지 휴대폰을 뒤집어 두세요. 그다음 질문한 분이 들은 내용을 표시해요.</p>';
      buttons=action('check-note','대화를 마쳤어요')+action('check-card','질문한 분만 카드 다시 보기','pair-light');
    }else if(stage==='check-note'){
      copy=title(round+' · 질문한 분','어떤 행동을 보셨나요?')
        +'<p>선생님 역이 실제로 한 말과 행동을 떠올려 주세요. 판단하기 어려우면 ‘잘 모르겠어요’를 고르세요.</p>'
        +criteria.map((key,i)=>`<fieldset class="pair-mark"><legend>${questions[key]}</legend><div>${marks.map((m,j)=>`<label><input type="radio" name="observe-${i}" value="${j}"><span>${m}</span></label>`).join('')}</div></fieldset>`).join('')
        +'<p role="alert" class="pair-error"></p>'
        +(slot===2?'<p class="pair-soft">미리 연습은 비교 기록에 남지 않아요.</p>':newRound?'<p class="pair-soft">저장하면 지난 비교 기록을 새 기록으로 바꿔요.</p>':'');
      buttons=action('check-save',slot===2?'연습 돌아보기':slot===1?'저장하고 두 기록 비교하기':newRound?'기존 기록 대신 저장하기':'첫 기록 저장하기')+back;
    }else if(stage==='check-result'||stage==='check-preview'){
      const test=stage==='check-preview';
      const values=test?practice:r.after;
      copy=title(test?'미리 연습 · 저장 안 함':'두 번의 대화 · '+esc(subject.topic),test?'어떤 말이 남았나요?':'두 대화를 나란히 보세요.')
        +criteria.map((key,i)=>`<section class="pair-diff"><h3>${questions[key]}</h3><div>
          ${test?'':`<p>처음 · ${md(r.first)}<b>${marks[r.before[i]]}</b></p>`}
          <p>${test?'미리 연습':'다음 · '+md(r.last)}<b>${marks[values[i]]}</b></p></div></section>`).join('')
        +cue('함께 짚어 볼 한 가지','질문한 분이 기억에 남은 말을 그대로 들려주세요. 선생님 역은 다음에 남길 말이나 바꿀 말 한 가지를 골라 보세요.')
        +`<p class="pair-soft">${test?'첫 기록과 다음 비교 날짜는 그대로예요.':'두 번의 관찰만으로 실력을 판단하지 않아요. 장면이 달라졌을 때 무엇이 더 어려웠는지도 이야기해 보세요.'}</p>`;
      buttons=test?back+exit:`<a class="btn" href="#today">오늘은 여기까지</a>`+action('check-new','새로운 2주 비교 시작하기','pair-light');
    }
    return header+'<div class="pair-content">'+copy+'</div><div class="pair-buttons">'+buttons+'</div>';
  }
  function checkAction(root,d,key){
    const slot=Number(root.dataset.slot||0),r=record();
    if(key==='check')return show(root,r?.after?'check-result':'check',0);
    if(key==='check-start')return show(root,'check-card',r?.due&&r.due<=dateKey()?1:0);
    if(key==='check-new')return show(root,'check-card',3);
    if(key==='check-try')return show(root,'check-card',2);
    if(key!=='check-save')return show(root,key,slot);
    const values=[0,1].map(i=>Number(root.querySelector('input[name="observe-'+i+'"]:checked')?.value));
    const warning=root.querySelector('.pair-error');
    if(!checked(values)){
      warning.textContent='두 항목에 하나씩 표시해 주세요.';
      root.querySelector('input[name="observe-'+values.findIndex(Number.isNaN)+'"]')?.focus();
      return;
    }
    if(slot===2)return show(root,'check-preview',2,values);
    const now=dateKey(),old=local.pairCheck;
    if((slot===1&&(!r?.due||r.due>now))||(slot===0&&r)||(slot===3&&!r?.after))return show(root,r?.after?'check-result':'check',0);
    local.pairCheck=slot===1?{id:r.id,first:r.first,before:r.before,due:'',last:now,after:values}
      :{id:d.id,first:now,before:values,due:plus14(now),last:'',after:null};
    if(!persist()){
      if(old)local.pairCheck=old;else delete local.pairCheck;
      warning.textContent='저장하지 못했어요. 이 브라우저의 저장 공간과 설정을 확인해 주세요.';
      return;
    }
    show(root,slot===1?'check-result':'check',0);
  }

  function panel(d,step,slot,practice){
    if(step.startsWith('check'))return checkView(d,step,slot,practice);
    const m=d.moods[slot],back=`<a href="#talk/${d.id}" class="pair-light">여기서 마치기</a>`;
    const next=Q.dialogues[(Q.dialogues.indexOf(d)+1)%Q.dialogues.length];
    const header=`<header class="pair-bar"><a class="icon-btn" href="#talk/${d.id}" aria-label="둘이 연습하기 닫기">${icon('close')}</a><h1>둘이 연습하기</h1><span></span></header>`;
    let copy='',buttons='';
    if(step==='trial'){
      copy=`${graphic}${title('두 사람 · 약 1분','처음 듣는 질문에도<br>해 볼 수 있을까요?')}
        <p>성인 두 분이 함께하세요. 질문하는 분만 카드를 읽고, 대답하는 분은 화면을 보지 마세요.</p>
        <p class="pair-soft">연습 전과 다음 모임에서 서로 다른 질문으로 해 보세요. 정해진 답은 없습니다. 실제 아이의 사연은 쓰지 마세요.</p>`;
      buttons=action('trial-card','질문할 분만 열기')+`<a class="pair-light" href="#pair/${d.id}">둘이 연습하기로</a>`;
    }else if(step==='trial-card'){
      const [question,reason]=trial[slot];
      copy=`${title('질문하는 분만','첫 문장만 읽어 주세요.')}
        <blockquote class="pair-repeat">“${esc(question)}”</blockquote>
        ${cue('속으로만 읽을 배경',esc(reason))}
        <p class="pair-soft">처음부터 속마음을 설명할 필요는 없어요. 상대가 짚은 마음이 다르면, 내 말로 고쳐 주세요. 이미 해 본 질문이면 바꿔도 좋아요.</p>`;
      buttons=action('trial-talk','카드 가리고 대화 시작')+action('trial-next','다른 질문 보기','pair-light');
    }else if(step==='trial-talk'){
      copy=`${graphic}${title('함께 대화하기','휴대폰을 뒤집어 두세요.')}<p>평소처럼 두세 마디 나눠 보세요. 질문한 분은 솔직히 말이 더 안 나오면 거기서 멈춰도 돼요.</p>`;
      buttons=action('trial-end','대화를 마쳤어요');
    }else if(step==='trial-end'){
      copy=`${title('들었던 말로 확인하기','어떤 말이 달라졌나요?')}
        ${cue('대답한 분','방금 상대가 쓴 표현 하나를 그대로 말해 보세요. 내가 짐작해서 더한 부분도 있나요?')}
        ${cue('질문한 분','내 말이 다르게 전달된 순간이 있었나요? 내가 바로잡았을 때 상대가 하던 말을 멈추고 다시 들었는지, 실제 들은 문장으로 이야기해 주세요.')}
        <p class="pair-soft">다음 모임에도 새 질문으로 해 보세요. 두 사람이 주고받은 말을 근거로 달라진 행동 하나만 비교해 보세요.</p>`;
      buttons=action('trial-next','역할 바꿔 다른 질문 받기')+`<a class="pair-light" href="#today">마치기</a>`;
    }else if(step==='ready'){
      copy=`${graphic}${title('성인 두 명 · 휴대폰 한 대 · 약 4분','같은 질문을 두 번<br>주고받아 볼까요?')}
        <div class="pair-field"><label for="pair-choice">함께 고를 장면</label>
          <div><select id="pair-choice">${Q.dialogues.map(x=>`<option value="${x.id}" ${x===d?'selected':''}>${esc(x.topic)} · ${esc(x.name)}</option>`).join('')}</select>${icon('down',19)}</div>
          <p>${esc(d.where)}</p></div>
        <p>질문할 분이 휴대폰을 들고, 선생님 역은 화면을 보지 않고 들어 주세요. 두 분 모두 평소 목소리로 이야기하세요.</p>
        <p class="pair-soft">실제 아이를 흉내 내거나 개인 사연을 꺼내지 않아요. 불편하면 언제든 닫아도 돼요. 녹음하거나 저장하지 않아요.</p>`;
      buttons=action('reveal','질문할 분만 카드 열기')+`<a class="btn line" href="#pair/${d.id}/check">${icon('compare',19)}2주 전후 비교하기</a>`;
    }else if(step==='private'){
      copy=`${title('질문하는 분만 · 약 30초','속마음은 혼자 읽으세요.')}
        <p class="pair-place">${esc(d.where)} · ${esc(d.who)}</p>
        <blockquote class="pair-inner">${esc(m.thought)}</blockquote>
        <div class="pair-opening"><b>이 질문만 소리 내어 말하세요.</b><p>${esc(d.question)}</p></div>
        <details><summary>이어갈 말이 필요하다면</summary>
        <p>상대의 말과 어울릴 때만 이 말을 빌려 보세요.</p><p>“${esc(m.kid)}”</p></details>
        <p class="pair-soft">질문을 말한 뒤 아래 버튼을 누르세요. 상대가 말을 마칠 때까지 기다렸다가 한두 마디만 더 나눠 보세요.</p>`;
      buttons=action('talk','카드 가리고 대화 시작')+action('another','다른 속마음으로 바꾸기','pair-light');
    }else if(step==='cover'){
      copy=`${graphic}${title('질문하는 분만','카드를 잠시 가렸어요.')}<p>혼자 볼 준비가 되면 다시 열어 주세요.</p>`;
      buttons=action('private','같은 카드 다시 열기')+action('talk','그대로 대화하기','pair-light');
    }else if(step==='talk'||step==='again'){
      const again=step==='again';
      copy=`${graphic}${title(again?'두 번째 대화 · 약 1분':'첫 번째 대화 · 약 1분','휴대폰을 뒤집어 두세요.')}
        <p>${again?'같은 질문을 한 번 더 건네고, 첫마디를 바꿔 보세요.':'이제 두 분이 편하게 이야기를 나누세요.'}</p><p class="pair-soft">잠시 말이 끊겨도 괜찮아요.</p>`;
      buttons=action(again?'finish':'reflect','대화를 마쳤어요')+action('cover','질문하는 분만 카드 다시 보기','pair-light');
    }else if(step==='reflect'){
      copy=`${title('함께 돌아보기 · 약 1분','어떤 한마디가 남았나요?')}
        ${cue('질문한 분','방금 들은 말 중 기억나는 한마디를 그대로 들려주세요. 그 말을 듣고 어떤 이야기를 더 하고 싶었나요? 말을 멈추고 싶었던 순간도 괜찮아요.')}
        ${cue('선생님 역','상대가 짚은 말을 다시 듣고, 그때 내가 미처 듣지 못한 말이 있었는지 물어보세요.')}
        <p class="pair-soft">둘 다 괜찮다면 처음 카드에 있던 속마음을 나눠 보세요. 상대가 짐작한 것과 어디가 달랐나요?</p>`;
      buttons=action('repair','한마디 바꿔 보기')+back;
    }else if(step==='repair'){
      copy=`${title('다시 말할 준비 · 약 30초','그 순간으로 돌아가 볼게요.')}
        ${cue('선생님 역','처음 건넨 말 중 하나만 바꿔 보세요. 혹시 말을 끊거나 단정했다면 그 부분을 짧게 인정하고, 상대가 이어갈 틈을 남겨 보세요.')}
        ${cue('질문한 분','같은 질문을 다시 해 주세요. 방금 달라진 말이 어떻게 들리는지 살펴보세요.')}
        <blockquote class="pair-repeat">${esc(d.question)}</blockquote>`;
      buttons=action('again','두 번째 대화 시작')+action('reflect','앞의 이야기 다시 보기','pair-light');
    }else if(step==='finish'){
      copy=`${title('마무리 · 약 30초','두 번째엔 뭐가 달랐나요?')}
        <p>질문한 분이 먼저 말해 주세요. 어떤 표현에서 이야기를 더 하고 싶었나요? 차이가 없었다면 그대로 말해도 좋아요.</p>
        ${cue('각자 한 가지씩','다음에 실제로 질문을 받으면 어떤 말이나 행동을 시도해 볼지, 옆 사람에게 들려주세요.')}
        <p class="pair-soft">한 번 더 하려면 역할을 바꾸고 휴대폰을 넘겨주세요. 다음 장면은 ‘${esc(next.topic)}’입니다.</p>`;
      buttons=action('swap',icon('refresh',18)+'역할 바꿔 새 장면 고르기')+`<a class="pair-light" href="#pair/${d.id}/fresh">처음 듣는 질문으로 점검하기</a>`+`<a href="#talk/${d.id}" class="pair-light">연습 마치기</a>`;
    }
    return `${header}<div class="pair-content">${copy}</div><div class="pair-buttons">${buttons}</div>`;
  }
  function view(id){
    const d=subjectOf(id);
    const mode=location.hash.split('/')[2];
    if(!d?.moods?.length&&!(id==='course'&&mode==='check'))return '';
    const part=mode==='check'&&comparison[id]?(record()?.after?'check-result':'check'):mode==='fresh'?'trial':'ready';
    return `<article class="pair" data-session="${d.id}" data-part="${part}">${panel(d,part,0)}</article>`;
  }
  function show(root,step,slot=Number(root.dataset.slot||0),practice){
    const d=subjectOf(root.dataset.session);
    if(!d||!root.isConnected)return;
    root.dataset.part=step;
    root.dataset.slot=String(slot);
    root.innerHTML=panel(d,step,slot,practice);
    window.scrollTo(0,0);
    root.querySelector('h2')?.focus({preventScroll:true});
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-pair-action]');
    if(!b)return;
    const root=b.closest('.pair'),d=subjectOf(root.dataset.session),key=b.dataset.pairAction;
    if(key.startsWith('check'))return checkAction(root,d,key);
    if(key==='trial-card')return show(root,key,Math.floor(Math.random()*trial.length));
    if(key==='trial-next')return show(root,'trial-card',(Number(root.dataset.slot)+1)%trial.length);
    if(key==='swap')return go('#pair/'+Q.dialogues[(Q.dialogues.indexOf(d)+1)%Q.dialogues.length].id);
    if(key==='reveal')return show(root,'private',Math.floor(Math.random()*d.moods.length));
    if(key==='another')return show(root,'private',(Number(root.dataset.slot)+1)%d.moods.length);
    if(key==='reset')return show(root,'ready',0);
    if(key==='cover')root.dataset.resume=root.dataset.part;
    if(key==='talk'&&root.dataset.resume==='again')return show(root,'again');
    show(root,key);
  });
  document.addEventListener('change',e=>{
    if(e.target.id==='pair-choice'&&scene(e.target.value))go('#pair/'+e.target.value);
  });
  document.addEventListener('visibilitychange',()=>{
    const secret=document.querySelector('.pair[data-part="check-card"]');
    if(document.hidden&&secret)show(secret,'check-talk');
    const trialCard=document.querySelector('.pair[data-part="trial-card"]');
    if(document.hidden&&trialCard)show(trialCard,'trial');
    const card=document.querySelector('.pair[data-part="private"]');
    if(document.hidden&&card)show(card,'cover');
  });
  window.addEventListener('pagehide',()=>{
    const secret=document.querySelector('.pair[data-part="check-card"]');
    if(secret)show(secret,'check-talk');
  });
  return {view};
})();

