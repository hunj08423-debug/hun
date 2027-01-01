'use strict';
// These are cues for choosing a line of fiction. No measure of trust, empathy,
// success or the child's actual state is calculated or shown.
const Roleplay=(()=>{
 const labels={ask:'더 물어보기',care:'들어 주기',honest:'모르는 점 인정하기',offer:'함께할 일 제안하기',repair:'말을 고치거나 사과하기',explain:'설명하기',push:'결론을 재촉하기',avoid:'그 밖의 말',finish:'마무리하기',wait:'기다리기'};
 const clean=t=>String(t).normalize('NFKC').replace(/[^가-힣A-Za-z0-9]/g,'');
 const isQuestioning=t=>/(어떻|어떤|누가|뭐|왜|무슨|어느|아니|해요\?|나요\?|어요\?)/.test(t);
 const turn=(id,m,h,text,override)=>{
  const d=scene(id),s=find('q',id),mood=d.moods.find(x=>x.id===m);
  const bank=ROLE_LINES[id],last=h.at(-1),prev=last?.line||s.opening;
  const taken=new Set(h.map(x=>x.line)), key=clean(text);
  const preset=!h.length&&!override&&DialogueContext.options(id,m).find(o=>clean(o.say.replaceAll(s.name,d.name))===key);
  const kind=override||(preset?({open:'ask',closed:'push',subtle:'explain'})[preset.type]:null)||detectIntent(text,id);
  const young=id==='pet',sad=m==='hurt',skeptic=m==='skeptical',curious=m==='curious';
  const used=t=>h.filter(x=>x.kind===t).length;
  const detail=FOLLOW_UP[id][m],topic=last?.thread||'';
  let thread=topic,unresolved=!!last?.unresolved;
  const offset=+(sad||skeptic),details=h.some(x=>x.detail);
  const from=(group,i=offset)=>[bank[group][i],bank[group][1-i]];
  const fresh=(...items)=>items.flat().find(x=>x&&!taken.has(x));
  let line='',face='listen',note='',alternative='',revealed=false,stop=false;
  if(preset){
    line=preset.kid.replaceAll(s.name,d.name);face=preset.face;note=preset.coach.replaceAll(s.name,d.name);revealed=kind==='ask';
    if(kind==='push'){unresolved=true;thread=young?'dog':id==='hypo'?'some':'dismiss'}
  }else if(kind==='finish'){
    line=fresh(from('finish'));stop=true;
    note='마지막에 시간을 정하기 전, 지금 멈출지 더 말할지 상대가 정할 여지가 있었나요?';
    alternative='오늘은 여기서 쉴까? 더 하고 싶은 말이 있으면 들어도 돼.';
  }else if(kind==='push'){
    face=skeptic?'firm':'withdraw';
    if(unresolved&&last?.kind==='push'){
      line='…오늘은 그만 얘기할래요.'; stop=true;
      note='그만 이야기하고 싶다는 말이 나왔어요. 이유를 더 캐묻지 않고 멈춰 주세요.';
      alternative='응, 여기서 멈출게. 아까 내가 재촉한 건 미안해.';
    }else if(young&&/(새|다른)(강아지|개|동물)|또키우/.test(key)){
      thread='dog';line=fresh(sad?'…저는 콩이가 보고 싶은데요.':curious?'근데요, 새로 키우면 그건 콩이가 아니잖아요.':'저 다른 강아지 말한 거 아닌데요. 콩이요.',from('push'));
      note='새 강아지를 제안했을 때 서아가 다시 부른 이름을 들어 보세요. 해결책을 잠깐 내려놓고 그 이름으로 말을 건네 보세요.';
      alternative='미안해. 내가 다른 강아지 얘기를 너무 빨리 꺼냈네. 콩이 얘기 더 들어도 될까?';
    }else if(id==='hypo'&&key.includes('일부')){
      thread='some';line=fresh(skeptic?'일부면 그냥 넘어가도 돼요? 당한 사람은요?':sad?'근데요. 우리 교회에서도 비슷한 말을 들었거든요.':'…그럼 그 일부는 누가 책임지는데요?',from('push'));
      note='‘일부’라는 말 뒤에 현우가 다시 꺼낸 문제에 주목해 보세요. 몇 명인지 설명하기 전에 현우가 묻는 게 무엇인지 확인해 보세요.';
      alternative='내가 일부라는 얘기를 앞세웠네. 제일 마음에 남은 건 어떤 거였어?';
    }else if(young&&/천국|영혼/.test(key)){
      thread='certainty';line=fresh('선생님은 그걸 어떻게 아세요?',from('check'));
      note='확실하게 말한 근거를 되묻고 있어요. 내가 아는 것과 바라는 것을 나눠 말해 보세요.';
      alternative='선생님도 다 알지는 못해. 나도 콩이가 잘 지내면 좋겠어.';
    }else{
      thread='dismiss';line=fresh(sad?'…그냥 안 물어볼걸 그랬어요.':skeptic?'근데 제 질문도 좀 들어 주시면 안 돼요?':curious?'근데 그게 왜 그런지는 아직 모르겠는데요.':'…그게 제가 궁금한 거랑 좀 달라요.',from('push'));
      note='내 말에서 결론을 정해 버린 부분이 있었나요? 상대가 다르게 생각해도 괜찮다는 말을 덧붙여 보세요.';
      alternative='내가 너무 빨리 말했네. 네가 묻고 싶던 건 어떤 거였어?';
    }
    unresolved=true;
  }else if(kind==='repair'){
    unresolved=false;
    face=sad?'confide':last?.unresolved?'doubt':'listen';
    if(topic==='dog')line=fresh('…그럼 콩이 얘기 해도 돼요? 다른 강아지 말고요.',from('repair'));
    else if(topic==='some')line=fresh('아까 일부라고 하셔서요. 우리 교회 얘기도 해도 되는 거예요?',from('repair'));
    else if(last?.unresolved)line=fresh(from('repair'),mood.kid);
    else line=fresh(used('repair')?'…저 이제 제 얘기 해도 돼요?':'…네. 근데 제가 여쭤본 거 있잖아요.',from('check'));
    thread='';
    note=last?.unresolved?'아까 한 말로 돌아갔어요. 사과를 받아 달라고 하거나 괜찮은지 거듭 묻기보다 상대가 다시 말할 때까지 기다려 보세요.':'내가 어떤 말을 고치려는지 한 가지만 짚고, 다시 상대의 질문으로 돌아가 보세요.';
    alternative='내가 네 말을 다 듣기 전에 대답했네. 미안해. 지금 더 말하지 않아도 돼.';
  }else if(kind==='wait'){
    const repeats=last?.kind==='wait';
    line=fresh(repeats||unresolved?'… (잠시 말없이 앉아 있다.)':null,repeats?'… (아무 말 없이 잠시 더 기다린다.)':null,from('wait'),from('listen'));
    face=unresolved?'withdraw':sad?'confide':'listen';
    note='기다린 뒤에도 말이 바로 나오지 않을 수 있어요. 그 틈을 무엇으로 채우고 싶었는지 생각해 보세요.';
    alternative='천천히 해도 돼. 그냥 같이 있어도 괜찮아.';
  }else if(unresolved){
    face='doubt';
    line=fresh(topic==='dog'?'아까 새 강아지라고 하셨잖아요. 저는 콩이가 좋은데요.':topic==='some'?'근데 아까는 일부라면서요. 제 얘기는 좀 다른데요.':'…아까 하신 말이 좀 걸려서요.','지금은 무슨 말을 해야 할지 모르겠어요.');
    note='방금 한 대답보다 앞서 오간 말이 대화에 남아 있는 장면입니다. 내 첫마디를 다시 읽고, 고칠 부분을 내 말로 짚어 보세요.';
    alternative='아까 네 말을 끝까지 안 듣고 결론부터 말했네. 미안해.';
    if(last?.kind!=='wait'&&last?.kind!=='push')unresolved=false;
  }else if(kind==='avoid'){
    line=fresh(young?'선생님, 그게 무슨 말이에요?':'…어떤 뜻으로 하신 말씀이에요?',young?'그럼 콩이는요?':'아까 제가 물어본 거 있잖아요.','… (조용히 기다린다.)');
    face='doubt';note='이 기기에서 문장의 뜻을 구분하기 어려웠어요. 이 대사는 입력을 평가한 결과가 아닙니다. 의도를 직접 고르거나 짧게 다시 말해 보세요.';
  }else if(key&&last&&key===clean(last.text)){
    line=fresh('…그 말씀은 아까도 하셨어요.',from('check'));face='doubt';note='같은 대답을 두 번 했어요. 그사이 상대가 새로 꺼낸 말을 받아서 다시 말해 보세요.';
  }else if(kind==='ask'&&last?.kind==='ask'&&h.at(-2)?.kind==='ask'){
    line=fresh('…저도 하나 물어봐도 돼요?',from('check'));face='doubt';note='질문이 여러 번 이어졌어요. 방금 들은 한 가지를 내 말로 돌려주고 잠시 기다려 보세요.';
  }else if(kind==='care'||kind==='ask'){
    const reflects=kind==='care'&&/속상|슬프|슬펐|힘들|보고싶|아프/.test(key);
    if(curious&&reflects&&!details)line=fresh(young?'음… 그거 말고요. 하나님도 콩이 이름을 아세요?':'그것도 그런데요. 저는 진짜로 궁금해서 물어본 거예요.');
    if(young&&kind==='ask'&&/어떤강아지|뭘좋아|뭐를좋아|어떤아이|어떤애/.test(key))line=fresh('콩이는요, 제가 양말만 신어도 나가는 줄 알고 현관에 가 있었어요.',from('listen'));
    if(young&&kind==='ask'&&/목줄|냄새/.test(key))line=fresh('네. 제가 산책 갈 때마다 채워 줬어요. 여기 이름도 있어요.',from('listen'));
    if(young&&kind==='ask'&&/언제|가장|제일/.test(key)&&!sad)line=fresh('학교 갔다 올 때요. 맨날 문 앞에서 기다렸거든요.',from('listen'));
    if(young&&/양말|나가는줄/.test(prev))line=fresh('산책 가는 줄 안 거예요. 그래서 집에서도 양말을 못 신었어요.');
    if(young&&/문앞|현관|기다렸거든요/.test(prev)&&!sad)line=fresh('문에 발톱으로 이렇게 긁은 데가 있어요. 엄마한테 그냥 두랬어요.');
    if(id==='hypo'&&kind==='ask'&&/누가그랬|누군데|누구니|이름이뭐/.test(key))line=fresh('누군지는 말 안 할래요. 그래도 돼요?');
    if(id==='hypo'&&/친구가|학교애들/.test(prev)&&/친구|학교|애들/.test(key))line=fresh('애들이 막 웃었거든요. 저도 웃는 척했어요. 거기서 뭐라 그래요.');
    if(!line&&!details&&!taken.has(mood.kid)){
      const disclosure=mood.kid.replace(/^네[.…\s]+/,'');
      line=fresh(disclosure,from('listen'));revealed=line===disclosure;
    }
    if(!line)line=fresh(details?detail:null,from('listen'),from('check'),from('trust'));
    face=sad?'confide':skeptic&&!details?'firm':'listen';
    note=curious&&reflects&&!details?'속상했을 거라고 짐작했지만, 정말 궁금해서 한 질문일 수도 있어요. 예상과 달랐던 말을 짚어 보세요.':
      kind==='ask'? ((text.match(/\?/g)||[]).length>1?'한 번에 몇 가지를 물었나요? 마지막 질문 하나만 남기고 앞의 질문은 다음 기회로 미뤄 보세요.':'질문 뒤에 새로 나온 말 한 가지를 찾아보세요. 다음에 물을 내용을 정하기 전에 그 말을 한번 돌려주세요.'):
      isQuestioning(prev)?'마음을 짚어 주고 나서 처음 물었던 질문에도 답할 기회를 남겼나요? 짐작이 틀리면 고쳐 달라고 해도 괜찮아요.':'내가 덧붙인 해석과 상대가 직접 한 말을 구별해 보세요. 짧게 되짚고 맞는지 기다려 보세요.';
    if(details)alternative='방금 해 준 얘기가 마음에 남네. 내가 놓친 게 있을까?';
  }else if(kind==='honest'){
    line=fresh(young?'선생님도 잘 모르세요? 그럼… 같이 기도해도 돼요?':null,from('check'),from('listen'));
    face='doubt';note='모르는 부분을 솔직히 말한 뒤에도 질문은 남을 수 있어요. 언제 어떻게 다시 얘기할지 상대와 정해 보세요.';
    alternative='나도 지금은 잘 모르겠어. 다음에 같이 알아볼까, 아니면 지금 더 얘기할까?';
  }else if(kind==='offer'){
    line=fresh(young&&key.includes('기도')?sad?'네. 근데 제가 울어도 돼요?':'네. 선생님, 기도할 때 콩이 이름도 불러 주세요.':null,
      !details&&sad?'지금은 그냥 여기 같이 있어 주시면 안 돼요?':null,
      !details&&skeptic?'그거 하기 전에요. 선생님 생각을 좀 듣고 싶은데요.':null,from('trust'),from('check'));
    face=sad?'confide':skeptic?'doubt':'listen';note='함께 하자는 제안에 상대가 거절하거나 다른 것을 부탁할 여지가 있었나요? 대답을 기다려 보세요.';
    alternative='같이 해 볼까? 지금은 그냥 얘기만 해도 괜찮아.';
  }else{
    line=fresh(sad?'…지금은 그 말이 잘 안 들어와요.':null,from('clarify'),from('check'));
    face=sad?'withdraw':'doubt';note='내가 한 설명 중 상대의 처음 질문에 직접 닿는 문장은 어디인가요? 한 문장으로 줄이고 무엇이 남았는지 들어 보세요.';
    alternative='내가 설명을 길게 했네. 처음 궁금했던 얘기로 돌아가도 될까?';
  }
  if(/지금은그냥|그냥같이있어|지금은무슨말|여기조금만앉아/.test(clean(prev))&&kind!=='finish'&&kind!=='repair'){
    line=kind==='wait'||kind==='care'?'… (말없이 잠시 곁에 앉아 있다.)':'…지금은 얘기 안 하고 싶어요.';
    note='함께 있어 달라는 부탁이 나왔어요. 이럴 때는 대화가 짧게 끝나도 괜찮습니다.';
    alternative='응. 여기 같이 있을게.';stop=true;
  }
  if(!line){line='…오늘은 여기까지만 얘기할게요.';stop=true}
  if(!alternative&&kind!=='avoid')alternative=h.length?'내가 이해한 게 맞는지 먼저 물어봐도 될까?':mood.teacher;
  return {text,kind,line,face,note,alternative,thread,detail:revealed||line===mood.kid,unresolved,stop};
 };
 return {labels,turn};
})();
