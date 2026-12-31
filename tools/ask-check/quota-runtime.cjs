// Run with Miniflare on NODE_PATH. All outbound calls, including Claude, are stubbed.
const {Miniflare,convertV4MiniflareOptions=opts=>opts}=require('miniflare')
const assert=require('node:assert/strict'),path=require('node:path')
const origin='https://note.christculture.net'
const ask=require('./worker-test.cjs')
let sent=0
const replies=[
 {safety:'normal',goal:'study',medium:'video',subject:1,follow:true,metadataOnly:true,read:[]},
 {read:[]},{p:[{kind:'talk',t:'함께 살펴봐요.',r:[]}]}
]
function server(){
return new Miniflare(convertV4MiniflareOptions({
 cf:false,workers:[{name:'test',modules:true,scriptPath:path.resolve(__dirname,'../../worker.js'),
 compatibilityDate:'2026-11-09',
 bindings:{ANTHROPIC_API_KEY:'test',API_URL:'https://test.invalid/ai',PER_DAY:'1',DAY_TOTAL:'2'},
 durableObjects:{GUIDE_USAGE:{className:'GuideUsage',useSQLite:true}},
 outboundService:async req=>{
  assert.equal(req.url,'https://test.invalid/ai')
  const body=await req.json()
  assert(!('guide' in body));sent++
  const input=body.messages.at(-1).content
  const value=replies[sent-1]||(input.includes('먼저 지금 필요한 도움')?
   {goal:'study',medium:'video',task:'산상수훈',who:'study',safety:'normal',terms:['산상수훈'],reader:'어른',lookup:'산상수훈을 다룬 영상'}:
   input.includes('[목록 검토]')?{keep:[1]}:{picks:[]})
  return Response.json({content:[{type:'text',text:JSON.stringify(value)}]})
 } }]
}))
}
let mf=server()
const send=async (first,k,close=false)=>{
 const id=k.repeat(64),guide={id,first}
 const input=first?'그림과 질문 노트의 기독교 자료 길잡이다. 먼저 지금 필요한 도움을 읽는다. 아직 자료를 추천하지 마라.':'그림과 질문 노트의 기독교 자료 길잡이다. 문장별 출처 대조.'
 const res=await mf.dispatchFetch('https://example.invalid/'+(close?'?guideEnd':''),{method:'POST',headers:{Origin:origin},body:JSON.stringify(close?{id}:{input:input+'\n'+JSON.stringify({현재사용자:'시험'}),json:true,tier:'deep',guide})})
 assert.equal(res.headers.get('access-control-allow-origin'),origin)
 return {...await res.json(),status:res.status}
}
;(async()=>{
 try{
 let closed
 const status=site=>mf.dispatchFetch('https://example.invalid/?guideStatus',{method:'POST',headers:{Origin:site}})
 assert.equal((await status('https://another.invalid')).status,403)
 for(let i=0;i<2;i++)assert.deepEqual(await (await status(origin)).json(),{reason:null,low:true})
 assert.equal(sent,0)
 const done=new Promise(r=>closed=r),receipts=[]
 const proxy=async(url,o)=>{
  if(url.includes('?embed'))return Response.json({error:'embed_off'},{status:503})
  const res=await mf.dispatchFetch(url,{method:'POST',headers:{Origin:origin},body:o.body})
  assert.equal(res.headers.get('access-control-allow-origin'),origin)
  const data=await res.json()
  if(url.endsWith('?guideEnd'))closed()
  else receipts.push(data.guideCalls)
  return Response.json(data,{status:res.status})
 }
 const got=await ask('이 영상의 전체 길이와 이 대목이 몇 분부터인지 알려 주세요.',null,proxy,'v1')
 assert.equal(got.type,'result',got.message)
 const win=got.asked[0].guide.id
 assert.notEqual(win,'a'.repeat(64))
 assert.deepEqual(got.asked.map(r=>r.guide.id),[win,win,win])
 assert.deepEqual(got.asked.map(r=>r.tier),['deep','quick','deep'])
 assert.deepEqual(receipts,[1,2,3])
 assert.match(JSON.stringify(got.result),/"calls":3/)
 await Promise.race([done,new Promise((_,reject)=>setTimeout(()=>reject(Error('close')),3000).unref())])
 assert.equal((await send(true,'c')).reason,'day')
 const replay=await mf.dispatchFetch('https://example.invalid/',{method:'POST',headers:{Origin:origin},body:JSON.stringify(got.asked[2])})
 assert.equal(replay.status,409)
 assert.equal(sent,3)
 await mf.dispose()
 mf=server()
 receipts.length=0
 const lookup=await ask('산상수훈을 다룬 영상을 추천해 주세요.',null,proxy)
 assert.equal(lookup.type,'result',lookup.message)
 const ai=lookup.asked.filter(x=>x.guide)
 assert(ai.length>=3)
 assert.deepEqual(receipts,ai.map((_,i)=>i+1))
 assert.equal(sent,3+ai.length)
 assert(JSON.stringify(lookup.result).includes('"calls":'+ai.length))
 console.log('PASS search + review + retry',ai.length,'AI calls, excluded',lookup.asked.length-ai.length,'embedding requests')
 console.log('PASS guide-session-sw → real conversation → workerd SQLite actor, final x3, close, CORS')
 }finally{await mf.dispose()}
})().then(()=>process.exit(0)).catch(e=>{console.error(e);process.exit(1)})
