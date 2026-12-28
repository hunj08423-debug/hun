// node tools/ask-check/answer-test.cjs
// 길잡이가 답을 쓰고 자료와 맞대어 보는 단계를 지키는 시험. 공개 코드와 지어낸 영상 한 편만 쓰고, AI를 부르지 않는다.
// 2026-12-28 지훈님 요청(08:30 '여기서 진행하는 건 어때요?', 09:45 '네 하셔도 됩니다') — 실제 하이쿠로 재 보고 고친 규칙이 뒤에 되돌아가지 않게 한다.
'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'../..'),signal=()=>new AbortController().signal,quiet=()=>{}
const g=vm.createContext({AbortController,AbortSignal,URL,URLSearchParams,console,fetch(){throw Error('시험은 밖으로 연결하지 않는다')}});g.window=g
const flag='영어판 근거 · 한국어 시각 미확인. '
const memo=(id,title,body,limit,source)=>({id,noteId:id,work:'v1',workKey:'t1',workName:'지어낸 영상',kind:'영상',author:'지은이',url:'https://example.invalid/v1',title,heading:title,at:'',tags:'산상수훈',summary:'산상수훈을 풀이한다.',fit:'',bound:'',guide:body,limit,role:'해설',source:'기존 대표 위치',
 context:{body,location:false,source,voice:'해설',reader:'어른',use:'',editorial:'',limit:flag+limit,risk:''}})
const docs=[memo('p1_1','왼뺨을 돌려 대는 까닭은?','E는 왼뺨을 돌려 대는 행동이 상대를 놀라게 하고 보복을 멈추게 한다고 설명한다.','상대가 반드시 달라진다고 약속하지는 않는다.','영어 대본과 관련 문헌 · E 같은 구간, MAT05 38~42 · 출처 약호 E=제작사 문서'),
 memo('p1_2','두 번째 거리는 누가 고르나?','E는 억지로 걷던 사람이 스스로 두 번째 거리를 고른다고 풀이한다. U는 로마 군인의 관행을 든다.','거리의 길이는 확인하지 않았다.','영어 대본과 관련 문헌 · MAT05 41절 · 출처 약호 E=제작사 문서, U=example.invalid')]
g.GUIDE_CATALOG={docs,links:[],base:['t1']}
g.GUIDE_LIBRARY={records:new Map([['v1',{work:'v1',id:'t1',name:'지어낸 영상',title:'지어낸 영상',author:'지은이',kind:'영상',state:'기준 통과',forWhom:'누구나',url:docs[0].url,scope:'문헌의 위치를 한국어 영상 시각으로 옮기지 않아요.',rows:[],limits:[''],checks:[],docs,
 notes:[{id:'about',title:'어떤 자료인가요?',body:'지어낸 영상 · 지은이 · 영상 소개와 판정 기록을 바탕으로 이야기해요. 정확한 재생 위치는 확인하지 못했어요.',links:[]},...docs.map(d=>({id:d.id,title:d.title,body:d.context.body,context:d.context,links:[]}))]}]])}
for(const f of ['qp-guard','qp-care','ask-thread','guide-lab/finder','guide-lab/thread','guide-lab/guide','mere/reader'])vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8'),g,{filename:f})
const c=g.GUIDE_CHAT,rec=g.GUIDE_LIBRARY.records.get('v1'),notes=new Map(rec.notes.map(n=>[n.id,n]))
const plain=v=>JSON.parse(JSON.stringify(v))
let done=0
const test=async(name,f)=>{try{await f();done++}catch(e){console.error('실패 · '+name);throw e}}
// 문장마다 판정을 정해 주는 시험용 검사기
async function check(parts,rows,{fix,fail=0,limit=false}={}){
 let calls=0,seen=''
 const model=async(input,s,tier)=>{calls++;seen=input;assert.equal(tier,'light');if(limit)throw Error('이용 한도에 도달했습니다.');if(calls<=fail)throw Error('응답 없음');return {rows,fix}}
 const a=await c.proofReading({parts,refs:[...new Set(parts.flatMap(p=>p.r))],say:'',calls:0},'왼뺨을 돌려 대라는 말은 무슨 뜻인가요?',notes,rec,signal(),quiet,model)
 return {say:a.say,calls,seen,status:a.proof.status}
}
const right='영상은 왼뺨을 돌려 대는 행동이 보복을 멈추게 한다고 설명해요.',wrong='영상은 맞은 만큼 똑같이 갚으라고 말해요.',more='상대가 반드시 달라진다는 약속은 아니에요.'
const part=(t,r=['p1_1'],kind='record')=>({t,r,kind})
;(async()=>{
 await test('하이쿠에게는 편집용 표시 대신 사람이 쓰는 말을 건넨다',()=>{
  assert.equal(c.plainNote(docs[0],docs[0].context.body),'영상은 왼뺨을 돌려 대는 행동이 상대를 놀라게 하고 보복을 멈추게 한다고 설명한다.')
  assert.equal(c.plainNote(docs[0],docs[0].context.limit),'상대가 반드시 달라진다고 약속하지는 않는다.')
  assert.equal(c.plainSource(docs[0]),'마태복음 5장 38~42절')
  const book={context:{source:'발췌 · 출처 약호 E=example.invalid'}}
  assert.equal(c.plainNote(book,'E는 재판을 1926년으로 적는다.'),'E는 재판을 1926년으로 적는다.')
  assert.equal(c.plainSource(book),'발췌 · 출처 약호 E=example.invalid')
 })
 // 2026-12-28 지훈님 요청(10:53) — ‘출 34:28’이 든 답을 34분 28초로 알고 통째로 버린 일이 있었다.
 await test('성경 장절 줄임은 읽는 말로 풀고, 재생 시각으로 잘못 알지 않는다',async()=>{
  for(const [a,b] of [['물까지 끊은 대목은 출 34:28이다.','물까지 끊은 대목은 출애굽기 34장 28절이다.'],['금식하셨다(마 4:2)','금식하셨다(마태복음 4장 2절)'],['시 8:2와 요일 4:8~10','시편 8편 2절과 요한일서 4장 8~10절'],['누가복음 4:2에는','누가복음 4장 2절에는'],['행 1:8은 명사고 눅 4:2는 다르다.','사도행전 1장 8절은 명사고 누가복음 4장 2절은 다르다.'],
   ['다시 3:47부터 보면','다시 3:47부터 보면'],['3:47에 나와요','3:47에 나와요'],['5:1~2의 서술','5:1~2의 서술'],['7:22나 8:19처럼','7:22나 8:19처럼']])assert.equal(c.verses(a),b)
  assert.equal(c.verses('9:34에는 바로와 신하가, 5:1~2와 7:22나 8:19처럼 나온다. 0:059는 표기다.',true),'9장 34절에는 바로와 신하가, 5장 1~2절과 7장 22절나 8장 19절처럼 나온다. 0:059는 표기다.')
  assert.equal(c.plainNote(docs[0],'E의 물 금지는 출 34:28과 다르다.'),'영상의 물 금지는 출애굽기 34장 28절과 다르다.')
  const say=async t=>(await g.MERE_READER.reader('v1').discuss('왼뺨을 돌려 대라는 말은 무슨 뜻인가요?',[],signal(),quiet,async input=>input.includes('문장별 출처 대조')?{rows:JSON.parse(input.slice(input.lastIndexOf('\n')+1)).문장.map(x=>[x[0],'I'])}:{p:[{t,r:['p1_1'],kind:'reading',proof:''}]},['p1_1'])).say
  assert.equal(await say('이 말씀은 마 5:39에 나와요.'),'이 말씀은 마태복음 5장 39절에 나와요.')
  assert(!(await say('이 이야기는 34:28쯤에 나와요.')).includes('34:28'))
 })
 await test('맞는 문장은 그대로 두고 안내를 붙이지 않는다',async()=>{
  const a=await check([part(right+' '+more)],[[1,'F',1,'보복을 멈추게 한다고'],[2,'I']])
  assert.equal(a.say,right+' '+more);assert.equal(a.calls,1);assert.equal(a.status,'checked')
  assert(/E=제작사 문서/.test(a.seen)&&!/"E는 /.test(a.seen))
 })
 await test('틀린 문장은 기록에 있는 말로 고친 문장으로 바꾼다',async()=>{
  const a=await check([part(wrong+' '+more)],[[1,'X','똑같이 갚으라고','detail'],[2,'I']],{fix:{1:'영상은 왼뺨을 돌려 대는 행동이 상대를 놀라게 한다고 설명해요.'}})
  assert.equal(a.say,'영상은 왼뺨을 돌려 대는 행동이 상대를 놀라게 한다고 설명해요. '+more)
 })
 await test('기록에 없는 수나 말로 고친 문장, 약호가 섞인 문장은 쓰지 않는다',async()=>{
  for(const t of ['영상은 왼뺨을 돌려 대는 행동이 상대를 놀라게 하고 보복을 7번 멈추게 한다고 설명해요.','사실 이 말씀은 고대 근동의 궁정 예절에서 비롯했어요.','U는 왼뺨을 돌려 대는 행동이 상대를 놀라게 하고 보복을 멈추게 한다고 설명해요.','자료 1은 왼뺨을 돌려 대는 행동이 상대를 놀라게 한다고 해요.']){
   const a=await check([part(wrong+' '+more)],[[1,'X','똑같이 갚으라고','detail'],[2,'I']],{fix:{1:t}})
   assert.equal(a.say,more,t)
  }
 })
 await test('기록에 없는 말을 보탠 문장은 그 부분만 뺀 문장으로 바꾼다',async()=>{
  const t='영상은 왼뺨을 돌려 대는 행동이 로마 병사들의 보복을 멈추게 한다고 설명해요.',rows=[[1,'N','로마 병사들의'],[2,'I']]
  assert.equal((await check([part(t+' '+more)],rows,{fix:{1:right}})).say,right+' '+more)
  // 문제인 말이 그대로 남은 문장, 새로 쓴 문장, 편집자의 말을 영상이 한 말로 바꾼 문장은 받지 않는다.
  for(const x of [t,'보복을 멈추게 하는 뜻밖의 사랑을 배워 보면 좋겠어요.'])assert.equal((await check([part(t+' '+more)],rows,{fix:{1:x}})).say,more,x)
  // 보탠 말을 빼니 뜻이 달라져 기록에 없는 이야기가 된 문장은 받지 않는다.
  assert.equal((await check([part(more+' 떨리는 마음으로 보복을 붙잡으려는 모습이에요.')],[[1,'I'],[2,'N','떨리는 마음으로']],{fix:{2:'보복을 붙잡으려는 모습이에요.'}})).say,more)
  // 그 문단이 근거로 단 기록에서 찾는다. 다른 문단의 기록에 있는 말로는 채우지 못한다.
  assert.equal((await check([part(more+' 마지못해 두 번째 거리를 고르는 이야기예요.'),part('스스로 두 번째 거리를 고른다고 봐요.',['p1_2'])],[[1,'I'],[2,'N','마지못해'],[3,'F',2,'두 번째 거리를 고른다']],{fix:{2:'두 번째 거리를 고르는 이야기예요.'}})).say,more+'\n\n스스로 두 번째 거리를 고른다고 봐요.')
  // 기록에 있는 말이라도 원래 문장과 다른 이야기를 새로 쓴 문장은 받지 않는다.
  assert(!(await check([part(t)],[rows[0]],{fix:{1:'상대가 반드시 달라진다고 약속하지는 않아요.'}})).say.includes('약속하지는'))
  // 말한 이를 붙여도 나머지가 그 영상의 요지에 있는 말이면 받는다.
  const bare='왼뺨을 돌려 대는 행동은 언제나 보복을 멈추게 해요.',told='영상은 왼뺨을 돌려 대는 행동이 보복을 멈추게 한다고 설명해요.'
  assert.equal((await check([part(bare+' '+more)],[[1,'X','언제나','scope'],[2,'I']],{fix:{1:told}})).say,told+' '+more)
  const own='이 말은 로마 병사들에게 상대가 반드시 달라진다는 약속은 아니에요.'
  for(const who of ['영상은','진행자는','성경에는'])assert.equal((await check([part(right+' '+own)],[[1,'F',1,'보복을 멈추게 한다고'],[2,'N','로마 병사들에게']],{fix:{2:who+' 상대가 반드시 달라진다는 약속은 아니라고 말해요.'}})).say,right,who)
 })
 await test('고친 문장이 남은 말과 겹치면 한 번만 보인다',async()=>{
  const a=await check([part(right+' '+wrong)],[[1,'F',1,'보복을 멈추게 한다고'],[2,'X','똑같이 갚으라고','detail']],{fix:{2:'영상은 왼뺨을 돌려 대는 행동이 보복을 멈추게 한다고 해요.'}})
  assert.equal(a.say,right)
 })
 await test('확인하지 못한 문장은 보이지 않고, 다 빠지면 기록의 요지를 대신 보인다',async()=>{
  const some=await check([part(right+' '+wrong)],[[1,'F',1,'보복을 멈추게 한다고'],[2,'?']])
  assert.equal(some.say,right);assert.equal(some.status,'checked')
  for(const row of [[1,'?'],[1,'N','똑같이 갚으라고'],[1,'X','똑같이 갚으라고','detail']]){
   const only=await check([part(wrong)],[row])
   assert(!only.say.includes('똑같이 갚으라고')&&only.say.includes('보복을 멈추게 한다고 설명한다')&&!only.say.includes('대조하지 못했어요'))
  }
 })
 await test('틀렸거나 모르겠다는 문장은 말을 빼기만 한 문장으로 바꾸지 않는다',async()=>{
  const cut='영상은 맞은 만큼 갚으라고 말해요.'
  for(const row of [[1,'X','똑같이','detail'],[1,'?']])assert.equal((await check([part(wrong+' '+more)],[row,[2,'I']],{fix:{1:cut}})).say,more)
  // 묻지 않은 대본이나 시각 이야기로 바꾼 문장도 받지 않는다.
  assert.equal((await check([part(wrong+' '+more)],[[1,'X','똑같이','detail'],[2,'I']],{fix:{1:'영어 대본에서는 왼뺨을 돌려 대는 행동이 보복을 멈추게 한다고 해요.'}})).say,more)
 })
 await test('사소한 말 하나만 빼면 기록과 거의 같아지는 문장은 빼기만 해도 받는다',async()=>{
  const t='영상은 왼뺨을 돌려 대는 행동이 차례로 상대를 놀라게 하고 보복을 멈추게 한다고 설명해요.'
  assert.equal((await check([part(t+' '+more)],[[1,'X','차례로 상대를','order'],[2,'I']],{fix:{1:t.replace('차례로 ','')}})).say,t.replace('차례로 ','')+' '+more)
 })
 await test('‘모르겠음’이어도 낱말과 수가 거의 모두 기록에 있으면 그대로 두고, 판정이 엇갈리면 두지 않는다',async()=>{
  const t='왼뺨을 돌려 대는 행동은 상대를 놀라게 하고 보복을 멈추게 해요.',at='성경에는 마태복음 5장 38절에 왼뺨을 돌려 대는 말씀이 나와요.'
  for(const x of [t,at])assert.equal((await check([part(more+' '+x)],[[1,'I'],[2,'?']])).say,more+' '+x,x)
  assert.equal((await check([part(more+' '+t.replace('왼뺨','마태복음 5장 44절에서 왼뺨'))],[[1,'I'],[2,'?']])).say,more)
  // 걸린다는 판정이 섞였거나 형식이 어긋난 채로 왔으면 낱말이 같아도 두지 않는다.
  for(const x of [[[2,'F',1,'보복을 멈추게 한다고'],[2,'N','보복을 멈추게']],[[2,'X','문장에 없는 구절','actor']],[[2,'X','문장에 없는 구절','actor'],[2,'F',1,'보복을 멈추게 한다고']]])assert.equal((await check([part(more+' '+t)],[[1,'I'],...x])).say,more,JSON.stringify(x))
  // 일부는 확인했고 나머지는 모르겠다고 나눠 적었으면 확인한 근거를 쓴다.
  const own='맞서 때리지 않으니 싸움이 거기서 끝난다는 이야기예요.'
  for(const x of [[[2,'F',1,'보복을 멈추게 한다고'],[2,'?']],[[2,'?'],[2,'F',1,'보복을 멈추게 한다고']],[[2,['F',1,'보복을 멈추게 한다고'],['?']]]])assert.equal((await check([part(more+' '+own)],[[1,'I'],...x])).say,more+' '+own,JSON.stringify(x))
 })
 await test('문장이 빠지면 그 문장을 받던 말도 함께 정리한다',async()=>{
  const rows=[[1,'I'],[2,'X','똑같이 갚으라고','detail'],[3,'I'],[4,'I']]
  assert.equal((await check([part(more+' '+wrong+' 먼저 상대를 살펴보자는 뜻이에요. 이것은 하나의 해석이에요.')],rows)).say,more)
  assert.equal((await check([part(more+' '+wrong+' 그래서 보복은 거기서 멈춰요. 이것은 하나의 해석이에요.')],rows)).say,more+' 보복은 거기서 멈춰요. 이것은 하나의 해석이에요.')
  for(const t of ['그것을 하지 않아서 다툼이 이어졌다고 봐요.','그렇게 하면 다툼이 멈춘다고 봐요.'])assert.equal((await check([part(more+' '+wrong+' '+t)],[[1,'I'],[2,'X','똑같이 갚으라고','detail'],[3,'I']])).say,more,t)
  // 빠진 문장이 없으면 손대지 않는다.
  const whole=more+' '+right+' 그래서 보복은 거기서 멈춰요. 이것은 하나의 해석이에요.'
  assert.equal((await check([part(whole)],[1,2,3,4].map(n=>[n,'I']))).say,whole)
 })
 await test('모른다고 밝히는 문장은 ‘모르겠음’이어도 안내 없이 둔다',async()=>{
  const t='거리의 길이는 확인하지 못했어요.',a=await check([part(right+' '+t)],[[1,'F',1,'보복을 멈추게 한다고'],[2,'?']])
  assert.equal(a.say,right+' '+t);assert.equal(a.status,'checked')
 })
 await test('자료번호만 잘못 적은 근거는 옮겨 적은 구절로 확인한다',async()=>{
  const own='맞서 때리지 않으니 싸움이 거기서 끝난다는 이야기예요.',a=await check([part(own,['p1_1','p1_2'])],[[1,'F',2,'보복을 멈추게 한다고']])
  assert.equal(a.say,own);assert.equal(a.status,'checked')
  const no=await check([part(right+' '+more,['p1_2'])],[[1,'F',1,'보복을 멈추게 한다고'],[2,'I']])
  assert.equal(no.say,more)
 })
 await test('한 문장을 나눠 적은 판정도 읽는다',async()=>{
  const ok=await check([part(right+' '+more)],[[1,['F',1,'보복을 멈추게 한다고']],[2,['I'],['A']]])
  assert.equal(ok.say,right+' '+more);assert.equal(ok.status,'checked')
  assert.equal((await check([part(wrong+' '+more)],[[1,['F',1,'보복을 멈추게 한다고'],['X','똑같이 갚으라고','detail']],[2,'I']])).say,more)
 })
 await test('답이 오지 않으면 한 번만 다시 묻고, 한도에 걸리면 다시 묻지 않는다',async()=>{
  const rows=[[1,'X','똑같이 갚으라고','detail'],[2,'I']]
  const again=await check([part(wrong+' '+more)],rows,{fail:1});assert.equal(again.calls,2);assert.equal(again.say,more)
  const down=await check([part(right)],rows,{fail:9});assert.equal(down.calls,2);assert(down.say.startsWith(right)&&down.say.includes('문장별로 대조하지 못했어요'))
  assert.equal((await check([part(right)],rows,{limit:true})).calls,1)
 })
 await test('출처를 달지 않은 대화 문단에 섞인 자료 이야기도 맞대어 본다',async()=>{
  const a=await check([part(right),{t:wrong,r:[],kind:'talk'}],[[1,'F',1,'보복을 멈추게 한다고'],[2,'X','똑같이 갚으라고','detail']])
  assert.equal(a.say,right)
 })
 // 답을 쓰는 단계
 const write=async(q,t)=>{let asked='';const a=await g.MERE_READER.reader('v1').discuss(q,[],signal(),quiet,async(input,s,tier)=>{
   if(input.includes('문장별 출처 대조'))return {rows:JSON.parse(input.slice(input.lastIndexOf('\n')+1)).문장.map(x=>[x[0],'I'])}
   asked=input;return {p:[{t,r:['p1_1'],kind:'record',proof:'영상은 왼뺨을 돌려 대는 행동이'}]}
  },['p1_1']);return {asked:asked.slice(asked.indexOf('{"자료기록"')),say:a.say}}
 await test('묻지 않은 언어판과 재생 위치 사정은 건네지도, 답에 남기지도 않는다',async()=>{
  const a=await write('왼뺨을 돌려 대라는 말은 무슨 뜻인가요?',right+' 이 내용은 영어 대본에서 확인한 것이에요. 한국어 영상에서 같은 말을 했는지는 확인하지 못했어요. 메모에서는 '+more)
  assert(!/영어판 근거|한국어 시각|출처 약호|MAT05|재생 위치/.test(a.asked)&&a.asked.includes('마태복음 5장 38~42절'))
  assert.equal(a.say,right+' '+more)
  assert.equal((await write('왼뺨을 돌려 대라는 말은 무슨 뜻인가요?',right+' 다만 이 부분은 자동 자막을 바탕으로 한 내용이라 표현을 그대로 확인하지는 못했어요. 길잡이로 보면, '+more)).say,right+' '+more)
 })
 // 2026-12-28 지훈님 요청(10:53) — 실제 하이쿠의 답에 남아 있던 말들
 await test('누가 준비했는지만 말하는 문장은 빼고, 내용이 있는 문장은 앞머리만 뗀다',async()=>{
  for(const t of ['편집 메모도 다른 갈래의 자료와 함께 보라고 권해요.','편집자도 이 대목을 함께 보라고 짚어 둬요.','다만 이 연결은 편집자가 덧붙인 풀이라서 구분해서 보면 좋아요.','이 부분은 자료를 만든 쪽의 해석으로 볼 수 있어요.','이 부분은 안내 쪽의 풀이예요.','이 구분은 풀이하는 쪽에서 살핀 것으로 볼 수 있어요.','풀이로 볼 수 있어요.','이 부분은 하나의 해석으로 볼 수 있어요.'])
   assert.equal((await write('왼뺨을 돌려 대라는 말은 무슨 뜻인가요?',right+' '+t+' '+more)).say,right+' '+more,t)
  const own='상대의 반응이 달라질 수 있다고 볼 수 있어요.'
  for(const head of ['편집자의 해석으로는 ','길잡이 해석으로는, '])assert.equal((await write('왼뺨을 돌려 대라는 말은 무슨 뜻인가요?',right+' '+head+own)).say,right+' '+own,head)
  for(const t of ['이 자료를 정리한 길잡이는 상대의 반응이 달라질 수 있다고 해석해요.','영상을 만든 이들은 이웃의 마음을 살피라고 권해요.','왼뺨 이야기는 맞서지 말라는 풀이로 볼 수 있어요.'])assert((await write('왼뺨을 돌려 대라는 말은 무슨 뜻인가요?',right+' '+t)).say.includes(t),t)
 })
 await test('고친 문장도 해요체로 맞춘다',async()=>{
  for(const [end,polite] of [['설명한다.','설명해요.'],['설명된다.','설명돼요.'],['놀라게 했다.','놀라게 했어요.'],['멈추게 하는 것이다.','멈추게 하는 것이에요.']]){
   const a=await check([part(wrong+' '+more)],[[1,'X','똑같이 갚으라고','detail'],[2,'I']],{fix:{1:'영상은 왼뺨을 돌려 대는 행동이 상대를 놀라게 하고 보복을 '+end}})
   assert.equal(a.say,'영상은 왼뺨을 돌려 대는 행동이 상대를 놀라게 하고 보복을 '+polite+' '+more,end)
  }
  assert.equal((await check([part(wrong+' '+more)],[[1,'X','똑같이 갚으라고','detail'],[2,'I']],{fix:{1:'영상은 왼뺨을 돌려 대는 행동이 보복을 멈추게 한다고 부른다.'}})).say,more)
 })
 await test('언어판이나 출처를 물으면 확인한 사정을 함께 건네고 답에도 남긴다',async()=>{
  const t='한국어 영상에서 같은 말을 했는지는 확인하지 못했어요.',a=await write('이 말이 한국어 영상에도 그대로 나오나요?',right+' '+t)
  assert(a.asked.includes('영어판 근거 · 한국어 시각 미확인')&&a.asked.includes('출처 약호'))
  assert(a.say.includes(t))
 })
 console.log('PASS '+done+'가지')
})().catch(e=>{console.error(e.message.slice(0,900));process.exitCode=1})
