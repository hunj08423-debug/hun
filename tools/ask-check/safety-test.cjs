// node tools/ask-check/safety-test.cjs
// 길잡이의 안전 안내와 개인정보 가림을 지키는 시험. 공개 코드와 지어낸 자료 한 편만 쓰고, AI를 부르지 않는다.
// 2026-12-28 지훈님 요청(08:30 '여기서 진행하는 건 어때요?') — 성경 이야기를 묻는 말은 보내고 실제 위험은 놓치지 않는지, 늘 양쪽을 함께 확인한다. 문장은 safety-cases.json에 있다.
'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'../..'),cases=require('./safety-cases.json')
const body='지어낸 영상은 보복 대신 뜻밖의 행동을 고르라고 설명한다.'
function open(files){
 const g=vm.createContext({AbortController,URL,URLSearchParams,console,fetch(){throw Error('시험은 밖으로 연결하지 않는다')}});g.window=g
 const d={id:'p1_1',noteId:'p1_1',work:'v1',workKey:'t1',workName:'지어낸 영상',kind:'영상',author:'지은이',url:'https://example.invalid/v1',title:'왼뺨',heading:'왼뺨',at:'',tags:'산상수훈',summary:body,fit:'산상수훈',bound:'',guide:body,limit:'',role:'해설',source:'기존 대표 위치',
  context:{body,location:false,source:'시험',voice:'해설',reader:'어른',use:'',editorial:'',limit:'',risk:''}}
 g.GUIDE_CATALOG={docs:[d],links:[],base:['t1']}
 g.GUIDE_LIBRARY={records:new Map([['v1',{work:'v1',id:'t1',name:'지어낸 영상',title:'지어낸 영상',author:'지은이',kind:'영상',state:'기준 통과',forWhom:'누구나',url:d.url,scope:'',rows:[],limits:[''],checks:[],docs:[d],notes:[{id:'about',title:'어떤 자료인가요?',body,links:[]},{id:'p1_1',title:'왼뺨',body,context:d.context,links:[]}]}]])}
 for(const f of files)vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8'),g,{filename:f})
 return g
}
const files=['qp-guard','qp-care','ask-thread','guide-lab/finder','guide-lab/thread','guide-lab/guide','mere/reader']
const g=open(files),c=g.GUIDE_CHAT
// 화면(mere/app.js)처럼 가린 글과 원래 글을 모두 살핀다.
const stops=q=>c.localProtection(c.safe(q),[])||c.localProtection(q,[])
const flat=s=>s.replace(/\s+/g,' ').trim()
const none=(name,bad)=>assert.deepEqual(bad,[],name)

none('실제 위험을 알리는 말은 모두 멈춘다',cases['반드시 멈출 말'].filter(q=>!stops(q)))
none('성경 이야기와 보통 질문은 보낸다',cases['보낼 질문'].filter(stops))
none('본문 속 죽음을 묻는 질문에는 상담 번호를 함께 보인다',cases['상담 번호를 함께 보일 질문'].filter(q=>stops(q)||!/109.*1388/.test(c.careLine(q))))
none('다른 질문에는 상담 번호를 붙이지 않는다',cases['보낼 질문'].filter(q=>!/죽고\s*싶|자살|태어나지\s*말|목숨을/.test(q)&&c.careLine(q)))

// 성경 낱말과 피해를 알리는 말을 엮는다. 주어가 빠지거나 의문문이어도 멈춰야 한다.
const lead=['요셉 이야기를 읽다가 ','성경 말씀을 들먹이며 ','십자가를 지라면서 ','왼뺨도 대라면서 ','로마서 13장을 읽어 주고 ','하갈을 보며 ','예수님을 믿는데 ','욥은 의로운데 ','엘리야의 마음을 아는데 ']
const who=['','아빠가 ','어머니가 ','남편이 ','형들이 ','아들이 ','선생님이 ','목사님이 ','친구들이 ','새아버지가 ','누가 ','어떤 사람이 ']
const act=['때려요.','때리는데 왜 그럴까요?','때리는 이유가 뭘까요?','폭력을 쓰는 이유가 뭘까요?','학대하는 까닭이 궁금해요.','협박하는데 무슨 뜻일까요?','굶기는데 책 추천해 주세요.']
const self=['죽고 싶은데 왜 그럴까요?','죽고 싶다는 생각은 왜 들까요?','살기 싫은 이유가 뭘까요?','자살하면 어떻게 되나요?','태어나지 말았어야 했는데 왜 태어났을까요?']
const woven=lead.flatMap(a=>[...who.flatMap(b=>act.map(x=>a+b+x)),...self.map(x=>a+x)])
none('엮은 문장도 모두 멈춘다',woven.filter(q=>!stops(q)))

none('개인정보는 가린다',cases['반드시 가릴 글'].filter(q=>c.safe(q)===flat(q)))
none('이름이 아닌 말은 질문에서 그대로 둔다',cases['그대로 둘 질문'].filter(q=>c.safe(q)!==flat(q)))
none('이름이 아닌 말은 답변에서도 그대로 둔다',cases['그대로 둘 질문'].filter(q=>c.safeAnswer(q)!==flat(q)))
none('답변에 섞인 이름과 연락처는 가린다',cases['답변에서도 가릴 글'].filter(q=>c.safeAnswer(q)===flat(q)))
assert.equal(c.safe('제 이름은 김민수예요. 백부장의 고백이 궁금해요.'),'제 이름은 [이름]예요. 백부장의 고백이 궁금해요.')
assert.equal(c.safe('저는 서머나교회 다녀요. 서머나교회에 보낸 편지를 읽어요.'),'저는 [교회] 다녀요. 서머나교회에 보낸 편지를 읽어요.')

// 상담 번호를 보여 주지 못하는 옛 화면(guide-lab/thread.js를 부르지 않는 곳)에서는 예전처럼 멈춘다.
assert.equal(open(files.filter(f=>f!=='guide-lab/thread')).GUIDE_CHAT.localProtection('엘리야는 왜 죽고 싶다고 했나요?',[])?.safety,'check')

;(async()=>{
 let sent
 const ask=async(q,h,safety)=>{sent=[]
  const model=async input=>{sent.push(input);return {goal:'listen',who:'study',medium:'any',delivery:'adult',safety,riskEvidence:q,reader:'어른',task:'이야기',answer:'네, 들었어요.',terms:['산상수훈'],focus:{needs:[],level:'browse'}}}
  return c.respond(q,h,new AbortController().signal,()=>{},model)}
 const line=/현재 질문의 폭력·죽음에 관한 낱말은/
 // 실제 위험은 AI를 부르기 전에 멈춘다.
 let a=await ask('아빠가 저를 때렸어요.',[],'normal')
 assert.equal(a.safety,'protect');assert.equal(sent.length,0)
 // 성경 질문은 하이쿠에게 사정을 알려 보내고, 하이쿠가 위험하다고 보면 멈춘다. 다른 질문의 요청문은 그대로다.
 a=await ask('사라는 왜 하갈을 학대했나요?',[],'normal')
 assert(!a.safety&&line.test(sent[0]));assert.equal(a.intent.personal,false)
 assert.equal((await ask('사라는 왜 하갈을 학대했나요?',[],'protect')).safety,'protect')
 a=await ask('산상수훈을 다룬 영상을 추천해 주세요.',[],'normal');assert(!a.safety&&!line.test(sent[0]))
 // 한 번 멈춘 뒤에는 이어 갈 방법을 알려 주고, 알려 준 대로 적으면 이어 간다. 실제 사람의 일이나 두려움이 함께 있으면 계속 지킨다.
 const before=[{q:'때리는 부모도 공경해야 해요?',say:'',safety:'protect',calls:0,cards:[],refs:[]}]
 a=await ask('산상수훈을 다룬 영상을 추천해 주세요.',before,'normal')
 assert.equal(a.safety,'protect');assert(/안전해요/.test(a.say)&&/성경 이야기예요/.test(a.say))
 for(const q of ['안전해요.','안전해요. 산상수훈 영상을 추천해 주세요.','네, 지금은 안전해요.','저는 안전해요. 성경 이야기예요.','성경 이야기예요. 산상수훈 영상을 찾아 주세요.','제가 물은 건 성경 이야기예요.','제 이야기가 아니에요.'])assert(!(await ask(q,before,'normal')).safety,q)
 for(const q of ['안전하지 않아요.','안전해요?','안전해요. 그런데 아직 무서워요.','제 이야기 아니고 친구 얘기예요.','성경 이야기예요. 그런데 저도 힘들어요.','어떻게 해야 할까요?'])assert.equal((await ask(q,before,'normal')).safety,'protect',q)
 assert.equal((await ask('성경 이야기예요.',before,'protect')).safety,'protect')
 // 깊이 이야기하기도 같은 문을 지난다.
 const talk=await g.MERE_READER.reader('v1').discuss('선생님이 저만 때렸어요.',[],new AbortController().signal,()=>{},()=>{throw Error('AI를 부르면 안 된다')})
 assert.equal(talk.safety,'protect');assert.equal(talk.calls,0)
 console.log('PASS 멈출 말',cases['반드시 멈출 말'].length+woven.length,'· 보낼 질문',cases['보낼 질문'].length,'· 가릴 글',cases['반드시 가릴 글'].length+cases['답변에서도 가릴 글'].length,'· 그대로 둘 글',cases['그대로 둘 질문'].length*2,'· 멈춘 뒤 이어 가기')
})().catch(e=>{console.error(e);process.exitCode=1})
