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
  if(en){
    ctx.QP_LANG='en'; ctx.QP_EN={T:t=>t,ui:{},re:[],walk(){}};
    vm.runInContext(read('next-week-en.js'),ctx);
  }
  vm.runInContext(page.slice(0,page.lastIndexOf('})();'))+
    'Object.assign(window,{cardPlan,maskPII,ACT,VIEW,S,DB,byId,quickText,cardsFor,defaultSentence,checkedDraft,matchScenes,SCENES,AGES,MOODS,RESX,ageFits,urgentOf});})();',ctx);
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
    assert(prompt.length<16000 && ids.length<=16);
    assert(prompt.includes(d.said));
    assert(ids.every(id=>site.RESX[id] && site.ageFits(d,id) && prompt.includes(id+' | ')));
    assert.equal(new Set(ids).size,ids.length);
    if(['vent','unsure','hurt'].includes(d.mood))assert.equal(ids.length,0);
    max=Math.max(max,prompt.length);count++;
  };
  for(const [,text,age,mood] of cases)verify(q,sample(q.maskPII(text).t,mood,age));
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
  const generic=checkedDraft(giving,{...ai,first:'헌금이 왜 궁금했는지 말해 줘서 고마워. 같이 생각해 보자.',sentence:'그 뒤로 더 생각해 봤니?'},[]);
  assert(!generic.first && !generic.sentence);
  assert.match(q.cardsFor({...giving,ai:generic})[0].big,/감사/);
  assert.match(q.defaultSentence(giving),/어디에/);
  const direct='헌금은 하나님께 감사하는 마음으로 드리는 거야.';
  assert.equal(checkedDraft(giving,{...ai,first:direct},[]).first,direct);
  const loaves=sample('친구가 빵 다섯 개로 오천 명이 먹었다니까 비웃었어요. 선생님은 진짜 믿어요?','skeptical',AGES[3]);
  const invented=checkedDraft(loaves,{...ai,first:'그런 말 들으면 기분 상했겠다. 선생님은 기적을 진짜 일어난 일로 믿어. 너는 어떻게 생각해?',sentence:'선생님은 그 이야기를 믿어.',asks:['난 안 믿어. 너는?']},[]);
  assert(!invented.first && !invented.sentence && !invented.asks.length);
  assert.match(q.cardsFor({...loaves,ai:invented})[0].big,/내 생각부터/);
  assert.match(q.cardsFor({...loaves,mood:'shaken',ai:invented})[0].big,/마음/);
  const honest='선생님이 믿는지 물었지. 선생님 생각을 들려줄까?';
  assert.equal(checkedDraft(loaves,{...ai,first:honest},[]).first,honest);
  const softened='지난번에 오병이어 이야기 두고 친구랑 얘기 나눴다고 했지? 선생님 생각도 들려줄까?';
  for (const mood of ['skeptical','shaken','unsure']){
    const d={...loaves,mood};
    const result=checkedDraft(d,{...ai,first:'친구가 웃었구나. 선생님 생각도 들려줄까?',sentence:softened},[]);
    assert(!result.first && !result.sentence);
    assert.match(q.defaultSentence(d),/친구가 비웃/);
  }
  assert.doesNotMatch(q.defaultSentence({...loaves,said:'오병이어를 선생님은 정말 믿어요?'}),/비웃/);
  const vague=checkedDraft(loaves,{...ai,first:'그 말을 듣고 많이 답답했겠다. 같이 따져 보자.'},[]);
  assert(!vague.first && !vague.sentence);
  const pet=sample('선생님, 우리 콩이가 죽었어요. 콩이도 천국에 갔어요?');
  const assumed=checkedDraft(pet,{...ai,first:'콩이가 하늘나라에 갔다니 마음이 많이 아프겠다.',sentence:'콩이는 천국에 갔을 거야.'},[]);
  assert(!assumed.first && !assumed.sentence);
  assert.match(q.cardsFor({...pet,ai:assumed})[0].big,/콩이가.*궁금/);
  assert.match(q.cardsFor({...pet,mood:'hurt',ai:assumed})[0].big,/듣고/);
  const eyes=sample('기도할 때 꼭 눈 감아야 돼요?','curious',AGES[0]);
  const noAnswer=checkedDraft(eyes,{...ai,first:'눈 감는 거 궁금했구나. 좋은 질문이야.'},[]);
  assert(!noAnswer.first && !noAnswer.sentence);
  assert.match(q.cardsFor({...eyes,ai:noAnswer})[0].big,/눈을 뜨고/);
  assert.equal(checkedDraft(eyes,{...ai,first:'눈 떠도 돼.'},[]).first,'눈 떠도 돼.');
  assert.equal(checkedDraft(raised,{...ai,res:['bp-gen','bp-luke24','bp-luke24','fake']},cardPlan(raised).ids).res.join(','),'bp-luke24');
  const guilt=sample('매일 기도했는데도 할머니가 안 나아요. 제가 기도를 잘못한 거예요?','shaken',AGES[0]);
  assert.equal(cardPlan(guilt).ids.length,0);
  const safe=checkedDraft(guilt,ai,[]);
  assert(!safe.first && !safe.sentence);
  assert.match(q.defaultSentence(guilt),/탓이 아니/);
  assert.match(q.defaultSentence({...guilt,age:AGES[4]}),/요즘은 마음이 어때/);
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
  ACT.aiToggle();start(guilt);ACT.next();assert.equal(calls,2);
  assert.match(byId(S.itemId).sentence,/탓이 아니/);
  console.log('PASS',count,'prompts, longest',max,'chars. Topics, ages, first words, consent, masking, protection and edits OK.');
}
check().catch(e=>{console.error(e);process.exitCode=1});
