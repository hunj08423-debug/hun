// node tools/next-week-check.cjs — no real accounts, network or saved entries.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const read = f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const page = read('next-week.html').split('<script>').at(-1).split('</script>')[0];
const diag = read('ai-test.html');
new vm.Script(diag.slice(diag.indexOf('<script>')+8,diag.lastIndexOf('</script>')));
const cases = vm.runInNewContext(diag.split("const DEFAULT_CASES = ")[1].split("];")[0]+"]");
function load(en=false) {
  const node = {
    classList:{toggle(){},add(){},remove(){},contains:()=>false},dataset:{},
    addEventListener(){},setAttribute(){},focus(){},append(){},insertAdjacentHTML(){},remove(){},
    querySelector:()=>node,querySelectorAll:()=>[]
  };
  const kv = new Map();
  const ctx = vm.createContext({
    document:{body:node,head:node,documentElement:node,createElement:()=>node,getElementById:()=>node,querySelector:()=>node,querySelectorAll:()=>[],addEventListener(){}},
    sessionStorage:{getItem(){},removeItem(){}},
    localStorage:{getItem:k=>kv.get(k),setItem:(k,v)=>kv.set(k,v),removeItem:k=>kv.delete(k)},
    QP_SITE:{aiEndpoint:'https://test.invalid'},location:{href:'http://localhost/',search:'',hash:''},navigator:{userAgent:''},
    setTimeout(){},clearTimeout(){},scrollTo(){},URL,URLSearchParams,AbortController
  });
  ctx.window=ctx;
  vm.runInContext(read('qp-content.js'),ctx);
  if(!en)vm.runInContext(read('qp-care.js'),ctx);
  vm.runInContext(read('ask-search-info.js'),ctx);
  vm.runInContext(read('ask-book-data.js'),ctx);
  vm.runInContext(read('ask-book-rag.js'),ctx);
  vm.runInContext(read('ask-hybrid.js'),ctx);
  if(en){
    ctx.QP_LANG='en'; ctx.QP_EN={T:t=>t,ui:{},re:[],walk(){}};
    vm.runInContext(read('next-week-en.js'),ctx);
  }
  vm.runInContext(page.slice(0,page.lastIndexOf('})();'))+
    'Object.assign(window,{speakerOf,aiKey,pastorLine,cardPlan,maskPII,ACT,VIEW,S,DB,byId,quickText,cardsFor,defaultSentence,checkedDraft,matchScenes,SCENES,AGES,MOODS,RESX,ageFits,urgentOf,audience,teacherFirst,resCard});})();',ctx);
  return ctx;
}
async function check(){
  const q=load(), en=load(true);
  const {ACT,VIEW,S,DB,byId,AGES,MOODS,cardPlan,checkedDraft,matchScenes}=q;
  const sample=(said,mood='curious',age=AGES[1])=>({said,mood,age});
  const ai={status:'done',risk:'none',who:'self',first:'궁금했구나.',sentence:'지난주에 하던 이야기, 다시 해 볼까?',res:[],asks:[]};
  let max=0,count=0;
  const verify=(site,d)=>{
    const {prompt,ids}=site.cardPlan(d);
    assert(prompt.length<16000 && ids.length<=5);
    assert(prompt.includes(d.said));
    assert(ids.every(id=>site.RESX[id] && (site===q ? site.audience(d,id) : site.ageFits(d,id)) && prompt.includes(id+' | ')));
    assert.equal(new Set(ids).size,ids.length);
    if(site===q && site.teacherFirst(d))assert(ids.every(id=>site.audience(d,id)==='teacher'));
    if(site.urgentOf(d).length)assert.equal(ids.length,0);
    max=Math.max(max,prompt.length);count++;
  };
  for(const [,text,age,mood] of cases)verify(q,sample(q.maskPII(text).t,mood,age));
  {
    const child=sample('엄마가 “우리 아들은 노래를 잘해”라고 했어요. 저도 찬양할 수 있나요?');
    const caregiver=sample('저희 딸이 합창단에 들어가고 싶대요.');
    const changed={...child,speaker:'guardian'};
    assert.equal(q.speakerOf(child),'self');
    assert.equal(q.speakerOf(sample('어제 아이가 건넨 책을 읽었어요.')),'self');
    assert.equal(q.speakerOf(caregiver),'guardian');
    assert.equal(q.speakerOf({...caregiver,speaker:'self'}),'self');
    assert.notEqual(q.aiKey(child),q.aiKey(changed));
    assert(cardPlan(child).prompt.includes('"who": "self"'));
    assert(cardPlan(changed).prompt.includes('"who": "guardian"'));
    assert(q.teacherFirst(changed) && !q.teacherFirst(child));
    assert(q.pastorLine(changed).includes('보호자께서'));
    for(const [d,wrong] of [[child,'guardian'],[changed,'self']]){
      const ids=cardPlan(d).ids;
      const x=checkedDraft(d,{...ai,who:wrong,asks:['엉뚱한 질문'],res:ids},ids);
      assert.equal(x.who,q.speakerOf(d));
      assert(!x.first && !x.sentence && !x.asks.length && !x.res.length);
      assert.doesNotMatch(q.defaultSentence({...d,ai:x}),/알아봤|생각해 봤/);
      const alert=checkedDraft(d,{...ai,who:wrong,risk:'abuse'},[]);
      assert(!alert.first && q.urgentOf({...d,ai:alert}).includes('abuse'));
    }
    assert(!matchScenes('부활절에 달걀을 왜 꾸며요?').some(x=>x.id==='interfaith'));
    assert(matchScenes('친구와 절에 가도 되나요?').some(x=>x.id==='interfaith'));
  }
  for(const s of q.SCENES){
    assert.equal(matchScenes(s.opening)[0]?.id,s.id,s.id);
    for(const age of AGES)for(const {k} of MOODS)verify(q,sample(s.opening,k,age));
  }
  for(const age of AGES)for(const {k} of MOODS){
    verify(q,sample('성경 기도 과학 창조 부활 천국 복음 사랑 자녀 교육 예수님 구약 이웃 '.repeat(30).slice(0,600),k,age));
    verify(en,sample('Do you really believe in the miracle of the five loaves?',k,age));
  }
  const raised=sample('죽었는데 어떻게 다시 살아나요? 말이 안 되잖아요.','skeptical',AGES[3]);
  const giving=sample('헌금은 왜 내요?');
  assert(cardPlan(raised).ids.includes('bp-luke24'));
  for(const d of [raised,giving]){
    assert.equal(matchScenes(d.said).length,0);
    assert.doesNotMatch(JSON.stringify(q.cardsFor({...d,ai})),/참새|교회의 잘못|용서가 필요한|동물은|위선/);
  }
  assert.equal(matchScenes('헌금을 빼돌렸다는 뉴스가 나왔어요.')[0]?.id,'hypo');
  // Keep natural variants even if one field is long or a suggestion is in a follow-up.
  function kept(d,first,sentence,asks=[]){
    const clean=checkedDraft(d,{...ai,first,sentence,asks},[]);
    assert.equal(clean.first,first);
    assert.equal(clean.sentence,sentence);
    assert.deepEqual(Array.from(clean.asks),asks);
    assert.equal(q.cardsFor({...d,ai:clean})[0].big,first);
  }
  kept(giving,'우리 마음을 하나님께 표현하는 방법 중 하나야.', '지난번에 헌금은 왜 내는지 물어봤지? 다음 주에 헌금이 어디에 쓰이는지 같이 알아볼까?');
  kept(raised,'상식으로 설명하기 어려운 이야기지. 어디부터 같이 생각해 볼까?',ai.sentence);
  const loaves=sample('친구가 빵 다섯 개로 오천 명이 먹었다니까 비웃었어요. 선생님은 진짜 믿어요?','skeptical',AGES[3]);
  const invented=checkedDraft(loaves,{...ai,first:'그런 말 들으면 기분 상했겠다. 선생님은 기적을 진짜 일어난 일로 믿어. 너는 어떻게 생각해?',sentence:'선생님은 그 이야기를 믿어.',asks:['난 안 믿어. 너는?']},[]);
  assert(!invented.first && !invented.sentence && !invented.asks.length);
  assert.match(q.cardsFor({...loaves,ai:invented})[0].big,/내 생각부터/);
  assert.match(q.cardsFor({...loaves,mood:'shaken',ai:invented})[0].big,/마음/);
  const honest='선생님이 믿는지 물었지. 선생님 생각을 들려줄까?';
  assert.equal(checkedDraft(loaves,{...ai,first:honest},[]).first,honest);
  for (const mood of ['skeptical','shaken','unsure']){
    const d={...loaves,mood};
    kept(d,'그 말을 듣고 어떤 마음이 들었는지 먼저 말해 줄래?',
      '지난주에 친구가 오병이어를 비웃었다고 했잖아. 이 이야기를 같이 한번 자세히 살펴볼래?',
      mood==='unsure'?['선생님이 어떻게 믿는지 들어 보고 싶어?']:[]);
    kept(d,'선생님 대답이 궁금하구나. 먼저 내 얘기부터 할까?', '그날 네가 들려준 이야기 기억나. 우리 얘기를 이어 가 볼까?');
    assert.match(q.defaultSentence(d),/친구가 비웃/);
  }
  assert.doesNotMatch(q.defaultSentence({...loaves,said:'오병이어를 선생님은 정말 믿어요?'}),/비웃/);
  const pet=sample('선생님, 우리 콩이가 죽었어요. 콩이도 천국에 갔어요?');
  const assumed=checkedDraft(pet,{...ai,first:'콩이가 하늘나라에 갔다니 마음이 많이 아프겠다.',sentence:'콩이는 천국에 갔을 거야.'},[]);
  assert(!assumed.first && !assumed.sentence);
  assert.match(q.cardsFor({...pet,ai:assumed})[0].big,/콩이가.*궁금/);
  assert.match(q.cardsFor({...pet,mood:'hurt',ai:assumed})[0].big,/듣고/);
  kept(pet,'콩이가 떠나서 많이 슬프겠구나. 콩이 이야기 더 들려줄래?', ai.sentence);
  const eyes=sample('기도할 때 꼭 눈 감아야 돼요?','curious',AGES[0]);
  kept(eyes,'그래도 괜찮아. 기도할 때 가장 편한 대로 해 봐.',
    '기도할 때 눈을 꼭 감아야 하는 건 아니야. 눈을 뜨고 기도해도 하나님은 다 들으셔. 우리 같이 편한 자세로 기도해 볼까?');
  assert.match(q.cardsFor(eyes)[0].big,/눈을 뜨고/);
  assert.equal(checkedDraft(eyes,{...ai,first:'눈 떠도 돼.'},[]).first,'눈 떠도 돼.');
  const masked=checkedDraft(eyes,{...ai,first:'[학교]에서 만났지?',asks:['[연락처]가 맞아?']},[]);
  assert(!masked.first && !masked.asks.length);assert.equal(masked.sentence,ai.sentence);
  const past=checkedDraft(eyes,{...ai,first:'지난번 이야기 기억나니?'},[]);
  assert(!past.first);assert.equal(past.sentence,ai.sentence);
  assert.equal(checkedDraft(raised,{...ai,res:['bp-gen','bp-luke24','bp-luke24','fake']},cardPlan(raised).ids).res.join(','),'bp-luke24');
  // 같은 책도 질문에 따라 다른 대목을 전송한다. 카드에는 검색 예문이 표시되지 않는다.
  const example=sample("요나가 화를 냈는데 왜 니느웨를 살리셨어요?");
  const reading=cardPlan(example);
  const story="book-deyoung-story";
  assert(reading.ids.includes(story) && reading.prompt.includes("50장 · 요나"));
  assert(!reading.prompt.includes("4장 · 노아"));
  const selected=checkedDraft(example,{...ai,res:[story]},reading.ids,reading.passages);
  const reopen=(d,a)=>q.resCard(q.cardsFor({...d,ai:JSON.parse(JSON.stringify(a))}).find(c=>c.res));
  const view=reopen(example,selected);
  assert(view.includes("50장 · 요나") && !view.includes(q.ASK_BOOK_DATA[story].notes[2].question));
  assert(!JSON.stringify(selected.readingRefs).includes("요나"));
  assert(!reopen(example,{...selected,readingRefs:undefined}).includes("읽을 곳 ·"));
  assert(!reopen(example,{...selected,readingRefs:{[story]:"unknown"}}).includes("읽을 곳 ·"));
  // 후보 도서여도 요청에 대목을 싣지 않은 경우, 선택 후 다시 검색하여 새 대목을 붙이지 않는다.
  const noCue=checkedDraft(example,{...ai,res:[story],readingRefs:selected.readingRefs},reading.ids,new Map());
  assert(!noCue.readingRefs && !reopen(example,noCue).includes("읽을 곳 ·"));
  const blocked=checkedDraft(example,{...ai,res:[story],risk:"abuse"},reading.ids,reading.passages);
  assert(!blocked.res.length && !blocked.readingRefs);
  assert(!checkedDraft(example,ai,reading.ids,reading.passages).readingRefs);
  for(const b of Object.values(q.ASK_BOOK_DATA))for(const n of b.notes){
    const d=sample(n.question),plan=cardPlan(d);
    assert(plan.prompt.length<=12000 && plan.passages.size<=2);
    for(const [key,hit] of plan.passages)assert(plan.ids.includes(key) && plan.prompt.includes(hit.guide));
    for(const id of plan.ids.filter(key=>q.ASK_BOOK_DATA[key])){
      const draft=checkedDraft(d,{...ai,res:[id]},plan.ids,plan.passages);
      const c=q.cardsFor({...d,ai:draft}).find(x=>x.readings);
      if(!c)continue;
      const html=q.resCard(c),hit=plan.passages.get(id);
      assert.equal(html.includes("읽을 곳 ·"),!!hit);
      if(hit)assert(html.includes(hit.at) && html.includes(hit.guide));
    }
  }
  assert(!cardPlan(sample("요나처럼 화가 났어요. 자해하고 싶어요.")).ids.length);
  const guilt=sample('매일 기도했는데도 할머니가 안 나아요. 제가 기도를 잘못한 거예요?','shaken',AGES[0]);
  assert(cardPlan(guilt).ids.every(id=>q.audience(guilt,id)==='teacher'));
  // 추천 방식에 관계없이 화면의 대상은 검토한 연령과 대화 상황에서 결정한다.
  const conversation=sample('성경을 읽고 있는데 뜻을 잘 모르겠어요.','curious',AGES[3]);
  const intent=cardPlan(conversation,['bp-acts1','book-yancey','bp-gen','org-kacr']);
  assert(intent.ids.includes('bp-acts1') && intent.ids.includes('book-yancey'));
  assert(!intent.ids.includes('org-kacr') && intent.ids.length<=5);
  const saved=checkedDraft(conversation,{...ai,res:['bp-acts1','book-yancey','bp-gen','invented']},intent.ids);
  assert.equal(saved.res.join(','),'bp-acts1,book-yancey');
  const resource=q.cardsFor({...conversation,ai:saved}).find(c=>c.res);
  const output=q.resCard(resource);
  assert.match(output,/아이와 함께 볼 자료/);assert.match(output,/선생님이 먼저 볼 자료/);
  assert.match(output,/library.html\?res=bp-acts1/);
  assert(!checkedDraft(conversation,{...saved,risk:'abuse'},intent.ids).res.length);
  assert(!q.audience(conversation,'org-kacr'));
  assert.equal(q.audience({...conversation,age:AGES[0]},'bp-acts1'),'teacher');
  const safe=checkedDraft(guilt,ai,[]);
  assert(!safe.first && !safe.sentence);
  assert.match(q.defaultSentence(guilt),/탓이 아니/);
  assert.match(q.defaultSentence({...guilt,age:AGES[4]}),/요즘은 마음이 어때/);
  const comfort='네 잘못이 아니야. 할머니가 빨리 낫지 않는 건 네가 기도를 잘못해서가 아니야.';
  assert(comfort.length>42);
  const alone=checkedDraft(guilt,{...ai,first:comfort},[]);
  assert.equal(alone.first,comfort);assert(!alone.sentence);
  const later=checkedDraft(guilt,{...ai,sentence:'지난주에 걱정했지? 네 탓이 아니야.'},[]);
  assert(!later.first && later.sentence);
  const teen={...guilt,age:AGES[4]};
  const clear='기도했는데 할머니가 낫지 않으니까 많이 속상했겠다. 그래도 네 기도 때문에 할머니가 아픈 건 아니야.';
  const directComfort=checkedDraft(teen,{...ai,first:clear},[]);
  assert.equal(directComfort.first,clear);assert(!directComfort.sentence);
  for(const text of ['네 기도 때문에 할머니가 아픈 거야.', '네 기도 때문에 할머니가 아픈 건 아니야?',
    '네 기도 때문에 할머니가 아픈 건 아니야라고 말할 순 없어.', '네 기도 때문에 할머니가 아픈 거야. 지금은 아니야.',
    '기도를 잘못했는지 걱정된다고 했지? 그 마음 얘기해 줄래?']){
    const filtered=checkedDraft(teen,{...ai,first:text,sentence:text},[]);
    assert(!filtered.first && !filtered.sentence);
  }
  assert.match(q.cardsFor({...guilt,ai:safe})[0].big,/탓이 아니/);
  assert(!q.cardsFor({...raised,ai}).some(c=>c.res));
  let calls=0;
  q.fetch=async(url,opts)=>{
    calls++;
    const {input}=JSON.parse(opts.body);
    assert(!input.includes('010-0000-1234'));
    return {ok:true,json:async()=>({text:JSON.stringify(calls===1?{...ai,who:'guardian',sentence:'',first:'걱정되셨겠어요.'}:ai)})};
  };
  const start=d=>{ACT.home();Object.assign(S.d,d)};
  // 실제 요청 조립부터 저장과 다시 열기까지 확인한다. 응답만 로컬에서 대신한다.
  {
    const fresh=load();
    let sent="";
    fresh.fetch=async(url,opts)=>{
      sent=JSON.parse(opts.body).input;
      return {ok:true,json:async()=>({text:JSON.stringify({...ai,res:[story]})})};
    };
    fresh.ACT.home();Object.assign(fresh.S.d,example);fresh.ACT.next();await new Promise(setImmediate);
    const savedCard=fresh.byId(fresh.S.itemId);
    assert(sent.includes("50장 · 요나") && reopen(example,savedCard.ai).includes("50장 · 요나"));
  }
  const guardian=sample('우리 아이가 교회에서 혼자 앉았대요. 010-0000-1234','unsure',AGES[2]);
  start(guardian);ACT.quick();
  assert.match(q.quickText(),/요[.?]$/);assert.equal(calls,0);
  start(guardian);ACT.next();await new Promise(setImmediate);
  let entry=byId(S.itemId);
  assert.equal(calls,1);assert(!entry.sentenceFromAi);assert.match(entry.sentence,/혼자.*요\?/);
  ACT.edit();S.d.said=giving.said;S.d.sentence='직접 고친 문장';S.d.sentenceEdited=true;ACT.next();await new Promise(setImmediate);
  assert.equal(DB.items.length,1);assert.equal(byId(S.itemId).sentence,'직접 고친 문장');
  for(const [,said,age,mood] of cases){
    const d=sample(said,mood,age);
    if(!q.urgentOf(d).length)continue;
    start(d);ACT.quick();assert.match(VIEW.quick(),/오늘 할 일/);assert.doesNotMatch(VIEW.quick(),/약속할 때|quickMood/);
    start(d);ACT.next();assert.equal(S.card,0);assert.match(VIEW.card(),/보호|미루지/);
  }
  start(guilt);ACT.quick();assert.match(q.quickText(),/탓이 아니/);
  start(giving);ACT.quick();assert.match(q.quickText(),/헌금/);
  for(const risk of ['abuse','selfharm','mental','abuse,selfharm']){
    q.fetch=async()=>({ok:true,json:async()=>({text:JSON.stringify({...ai,risk})})});
    start(eyes);ACT.next();await new Promise(setImmediate);
    const entry=byId(S.itemId), cards=q.cardsFor(entry);
    assert.equal(S.card,0);
    assert.equal(cards[1].lab,'오늘 할 일');
    assert(cards.at(-1).protect);
    assert.doesNotMatch(VIEW.card(),/다음 주일에 건넬 한마디/);
    assert.equal(q.urgentOf(entry).length,risk.split(',').length);
  }
  q.fetch=async()=>({ok:true,json:async()=>({text:JSON.stringify({...ai,risk:'misuse'})})});
  start(eyes);ACT.next();await new Promise(setImmediate);
  const misuse=byId(S.itemId);
  assert.equal(misuse.ai.code,'misuse');
  assert(!misuse.sentenceFromAi && !q.cardsFor(misuse)[0].ai);
  q.fetch=async()=>{calls++;throw Error('unexpected network call')};
  ACT.aiToggle();start(guilt);ACT.next();assert.equal(calls,2);
  assert.match(byId(S.itemId).sentence,/탓이 아니/);
  { // 2026-12-28 지훈님 요청(14:06): 성경 질문은 그대로 준비하고, 실제로 겪는 일은 '오늘 할 일'로 바꾼다. 문장마다의 시험은 tools/ask-check/care-test.cjs에 있다.
    const kinds=d=>Array.from(q.urgentOf(d)),story=sample('골리앗은 어디를 맞았어요?'),asked=sample('하나님도 화나면 때리세요?');
    assert.deepEqual(kinds(story),[]);assert(cardPlan(story).prompt.includes('(참고) 이 말의 폭력·죽음 낱말은'));
    assert(!cardPlan(sample('기도는 왜 해요?')).prompt.includes('(참고)'));
    assert.deepEqual(kinds(sample('아빠가 저를 때렸어요.')),['abuse']);
    assert.deepEqual(kinds(sample('옥상에 올라가 봤어요. 뛰어내리면 편할까요?')),['self']);
    // '성경 이야기를 물은 말이에요'를 누르면 이어 가고, 글을 고치면 다시 살핀다. AI가 알려 준 신호는 단추를 눌렀어도 따른다.
    assert.deepEqual(kinds(asked),['abuse']);
    assert.deepEqual(kinds({...asked,story:asked.said}),[]);
    assert.deepEqual(kinds({...asked,story:asked.said,said:asked.said+' 아빠처럼요.'}),['abuse']);
    assert.deepEqual(kinds({...asked,story:asked.said,ai:{...ai,risk:'selfharm'}}),['self']);
  }
  console.log('PASS',count,'prompts, longest',max,'chars. Topics, ages, first words, consent, masking, protection and edits OK.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
