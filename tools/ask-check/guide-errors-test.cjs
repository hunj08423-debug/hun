// Node.js 24 · node --test tools/ask-check/guide-errors-test.cjs
// 실제 중계 코드와 두 질문 경로를 잇는다. 두 환경의 fetch 모두 이 파일 안에서 끝난다.
'use strict'
const {test}=require('node:test')
const assert=require('node:assert/strict')
const {readFileSync}=require('node:fs')
const {resolve}=require('node:path')
const vm=require('node:vm')
const {DatabaseSync}=require('node:sqlite')
const {webcrypto}=require('node:crypto')
const read=file=>readFileSync(resolve(__dirname,'../..',file),'utf8')
const worker=read('worker.js').replace('export default {','globalThis.worker = {')
 .replace('export class GuideUsage','globalThis.GuideUsage = class GuideUsage')
const origin='https://example.invalid'
const monthly='이 사이트의 이번 달 AI 이용 한도가 다 찼어요. ‘제목 검색’으로 자료를 찾을 수 있어요.'
const busy='지금은 요청이 많아요. 잠시 뒤 다시 시도해 주세요.'
const outage='지금은 AI 서버에서 답을 받기 어려워요. 잠시 뒤 다시 시도해 주세요.'
const success=()=>Response.json({content:[{type:'text',text:'{"ok":true}'}],stop_reason:'end_turn'})
const failure=(status,error,headers)=>()=>Response.json({error,request_id:'private-id'},{status,headers})

// 시험마다 횟수 기록까지 새로 만든다. 실제 키나 환경 변수를 읽지 않는다.
function relay(upstream,config={}){
 const ctx=vm.createContext({fetch:upstream,Response,URL,AbortSignal,TextEncoder,crypto:webcrypto,console:{log(){}}})
 vm.runInContext(worker,ctx,{filename:'worker.js'})
 const env={ALLOWED_ORIGINS:origin,ANTHROPIC_API_KEY:'fake',...config}
 // Cloudflare의 저장 공간만 메모리 DB로 대신하고, 집계와 전송은 실제 GuideUsage를 거친다.
 const db=new DatabaseSync(':memory:')
 const storage={
  sql:{exec(sql,...args){
   const rows=db.prepare(sql).all(...args)
   return {toArray:()=>rows}
  }},
  transactionSync:fn=>fn(), getAlarm:()=>null, setAlarm:()=>{}
 }
 const ledger=new ctx.GuideUsage({storage},env)
 env.GUIDE_USAGE={idFromName:key=>key,get:()=>({fetch:(url,opts)=>ledger.fetch(new Request(url,opts))})}
 return (body='{"input":"시험"}',suffix='')=>ctx.worker.fetch(
  new Request(origin+suffix,{method:'POST',headers:{Origin:origin},body}),env)

}

function page(send){
 const record={id:'t1',work:'v1',name:'지어낸 영상',kind:'영상',author:'지은이',docs:[],
  notes:[{id:'about',title:'소개',body:'산상수훈을 다루는 영상입니다.',links:[]}]}
 const g=vm.createContext({crypto:webcrypto,URL,URLSearchParams,AbortController,AbortSignal,
  QP_SITE:{aiEndpoint:'https://ap-ai.hunji08423.workers.dev'},
  GUIDE_CATALOG:{docs:[],links:[],base:[]},GUIDE_LIBRARY:{records:new Map([['v1',record]])},
  fetch:async(url,opts)=>send(opts.body,new URL(url).search)})
 g.window=g
 for(const f of ['qp-guard.js','qp-care.js','ask-thread.js','guide-lab/guide.js','mere/reader.js']){
  vm.runInContext(read(f),g,{filename:f})
 }
 return g
}

// 화면에서 쓰는 두 진입점을 호출한다. 중계 응답에 없는 오류를 만들어 내면 안 된다.
async function checkBoth(send,expected){
 const g=page(send),args=['산상수훈을 설명해 주세요.',[],new AbortController().signal,()=>{}]
 await assert.rejects(g.GUIDE_CHAT.respond(...args),{message:expected})
 await assert.rejects(g.MERE_READER.reader('v1').discuss(...args),{message:expected})
}
const cap={type:'rate_limit_error',details:{error_code:'enforced_spend_limit_reached'},message:'private'}
const rate={type:'rate_limit_error',message:'private'}
const cases=[
 ['월 한도 코드가 429보다 우선',failure(429,cap),502,{error:'no_credit',reason:'monthly'},monthly],
 ['월 한도 코드 없이 월간 사용량을 알림',failure(429,{message:'Monthly API usage threshold reached'}),502,{error:'no_credit',reason:'monthly'},monthly],
 ['분당 제한에 usage limits가 들어 있어도 월 한도가 아님',failure(429,{message:'You have reached your API usage limits per minute.'}),429,{error:'rate_limited'},busy],
 ['직접 정한 월 한도',failure(400,{message:'You have reached your specified workspace API usage limits.'}),502,{error:'no_credit',reason:'monthly'},monthly],
 ['잔액 부족을 월 한도로 단정하지 않음',failure(400,{message:'Your credit balance is too low.'}),502,{error:'no_credit',reason:'billing'},'이 사이트의 AI 이용을 위해 운영하는 분의 확인이 필요해요.'],
 ['일시 제한과 대기 시간',failure(429,rate,{'Retry-After':'17'}),429,{error:'rate_limited',retry_after:17},'지금은 요청이 많아요. 17초 뒤 다시 시도해 주세요.'],
 ['대기 시간 없는 일시 제한',failure(429,rate),429,{error:'rate_limited'},busy],
 ['잘못된 대기 시간',failure(429,rate,{'Retry-After':'-1'}),429,{error:'rate_limited'},busy],
 ['서버 오류',failure(500,{type:'api_error'}),502,{error:'unavailable'},outage],
 ['서버 과부하',failure(529,{type:'overloaded_error'}),502,{error:'unavailable'},outage],
 ['서버가 HTML을 돌려줌',()=>new Response('<html>private</html>',{status:503}),502,{error:'unavailable'},outage],
 ['서버에 연결할 수 없음',async()=>{throw Error('private')},502,{error:'unavailable'},outage]
]
for(const [name,upstream,status,body,message] of cases)test(name,async()=>{
 const send=relay(upstream),r=await send()
 assert.equal(r.status,status)
 assert.deepEqual(await r.json(),body) // API의 원문, 식별자 등은 보내지 않는다.
 assert.equal(r.headers.get('Retry-After'),body.retry_after?String(body.retry_after):null)
 await checkBoth(send,message)
})

test('사이트 전체 하루 한도는 월 한도보다 먼저 안내',async()=>{
 let calls=0
 const send=relay(()=>{calls++;return success()},{DAY_TOTAL:'1'})
 const first=await send()
 assert.equal(first.status,200)
 assert.deepEqual(await first.json(),{text:'{"ok":true}',truncated:false})
 const r=await send(),data=await r.json()
 assert.equal(r.status,429)
 assert.equal(data.reason,'total')
 assert.equal(data.error,'no_credit')
 assert.ok(data.retry_after>0)
 await checkBoth(send,'오늘의 사이트 전체 이용 한도에 도달했습니다.')
 assert.equal(calls,1)
})
test('한 주소에서 잇따라 보낸 경우',async()=>{
 const send=relay(success,{PER_MINUTE:'1'})
 await send()
 await checkBoth(send,/이용 한도에 도달했습니다\. \d+초 뒤 다시 시도해 주세요\./)
})
test('이전 중계 서버의 502 no_credit',()=>checkBoth(
 ()=>Response.json({error:'no_credit'},{status:502}),'이 사이트의 AI 이용 한도에 닿았어요. 운영하는 분께 알려 주세요.'))
test('설정이 빠진 경우',()=>checkBoth(relay(success,{ANTHROPIC_API_KEY:''}),'현재 AI 연결이 준비되지 않았습니다.'))
test('중계 서버에서 JSON이 오지 않아도 장애로 안내',()=>checkBoth(()=>new Response('bad gateway',{status:502}),outage))

test('문장 대조 중 일시 제한을 만나면 곧바로 다시 보내지 않음',async()=>{
 let calls=0
 const g=page(relay(()=>{calls++;return failure(429,rate)()}))
 const record=g.GUIDE_LIBRARY.records.get('v1'),signal=new AbortController().signal
 const answer={parts:[{kind:'record',t:'이 영상은 산상수훈을 설명해요.',r:['about']}],refs:['about']}
 const model=()=>g.GUIDE_CHAT.respond('산상수훈을 설명해 주세요.',[],signal,()=>{})
 const result=await g.GUIDE_CHAT.proofReading(answer,'어떤 영상인가요?',new Map([['about',record.notes[0]]]),record,signal,()=>{},model)
 assert.equal(result.proof.status,'unavailable')
 assert.equal(calls,1)
})

test('월 한도 안내에도 실제로 보낸 횟수만 한 번 기록',async()=>{
 let calls=0
 const send=relay(()=>{calls++;return failure(429,cap)()},{DAY_TOTAL:'1'})
 const responses=[]
 const g=page(async(body,query)=>{
  const response=await send(body,query)
  responses.push([query,await response.clone().json()])
  return response
 })
 const status=async()=> (await send('{}','?guideStatus')).json()
 assert.equal((await status()).reason,null)
 await assert.rejects(g.MERE_READER.converse('산상수훈을 설명해 주세요.',[],new AbortController().signal,()=>{}),{message:monthly})
 assert.deepEqual(responses,[['',{error:'no_credit',reason:'monthly',guideCalls:1}],['?guideEnd',{ok:true}]])
 assert.equal((await status()).reason,'total')
 assert.equal(calls,1)
})
test('앞선 질문을 마무리하는 중이라는 기존 안내도 유지',async()=>{
 const g=page(()=>Response.json({error:'busy',reason:'finishing',retry_after:2},{status:409}))
 await assert.rejects(g.GUIDE_CHAT.respond('산상수훈을 설명해 주세요.',[],new AbortController().signal,()=>{}),
  {message:'앞서 시작한 질문을 마무리하고 있어요. 잠시 뒤 다시 시도해 주세요.'})
})
