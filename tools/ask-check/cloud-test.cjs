// node tools/ask-check/cloud-test.cjs
// 2026-12-23 지훈님 요청(18:42 'KURE를 설치하는 과정 자체를 힘들어하거나 … 휴대폰에서도 비교적 빠른 답변이 가능하게끔') — 설치 없이 뜻으로 찾기를 네트워크 없이 확인
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {webcrypto:crypto,createHash}=require('node:crypto')
const read=name=>fs.readFileSync(path.resolve(__dirname,'../..',name),'utf8')
const tick=()=>new Promise(resolve=>setTimeout(resolve,2)),same=(a,b)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),b)

// 방향 네 개짜리 작은 세계. 글에 든 낱말의 방향을 그대로 벡터로 쓴다.
const words={위로:[7,0,0,0],다툼:[0,7,0,0],성탄:[0,0,7,0],욥:[5,0,0,5]}
const vector=text=>{const v=[1,1,1,1];for(const [w,d] of Object.entries(words))if(text.includes(w))d.forEach((x,k)=>{v[k]=Math.min(7,v[k]+x)});return v}
const works=[['book-job','욥 이야기'],['clip-xmas','성탄 영상']]
let rows=[['p1','위로하는 대목'],['p2','다툼 뒤의 대목'],['p3','성탄 대목'],['~use0','위로가 필요한 모임']]
function pack(print){
 const models=[['m3',4],['gemma',4]],body=[Buffer.from(Uint32Array.from(rows,([,t])=>print(t)).buffer)]
 for(const _ of models){
  body.push(Buffer.from(Int8Array.from(works.flatMap(([,t])=>vector(t))).buffer))
  body.push(Buffer.from(rows.flatMap(([,t])=>{const v=vector(t);return [(v[0]+8)|(v[1]+8)<<4,(v[2]+8)|(v[3]+8)<<4]})))
 }
 const data=Buffer.concat(body),sha256=createHash('sha256').update(data).digest('hex')
 return {data,index:{models,works:works.map(([id])=>id),rows:rows.length,file:'v.bin',bytes:data.length,sha256}}
}
function world({broken,late,hold,now={t:0},reply}={}){
 const sent=[],w={URL,TextEncoder,AbortController,crypto,atob,console,Date:{now:()=>now.t},setTimeout:(fn,ms)=>ms>5000&&!late?setTimeout(fn,1e6).unref():setTimeout(fn,ms>5000?20:1),clearTimeout,location:{href:'https://example.org/sw.js'}}
 w.self=w.window=w
 let files
 w.fetch=async url=>{
  const name=String(url).split('/').at(-1).split('?')[0];sent.push('파일 '+name)
  assert(String(url).startsWith('https://example.org/guide-model/cloud-1/'))
  if(name==='index.json')return Response.json(files.index)
  await hold
  return new Response(broken?Buffer.alloc(files.data.length):files.data)
 }
 vm.runInNewContext(read('guide-lab/cloud.js'),w)
 files=pack(w.createGuideCloud.print)
 const cloud=w.createGuideCloud({endpoint:'https://relay.example/',rows:()=>rows,fetch:async(url,o)=>{
  assert.equal(url,'https://relay.example/?embed')
  const b=JSON.parse(o.body);sent.push(b.model+' '+b.texts.join('|'));assert.equal(b.query,true)
  const other=await reply?.(b,o);if(other)return other
  const v=Int8Array.from(b.texts.flatMap(vector))
  return Response.json({n:b.texts.length,dim:4,data:Buffer.from(v.buffer).toString('base64')})
 }})
 return {cloud,sent,now}
}
let finished=false
process.on('exit',()=>{if(!finished)process.exitCode=1}) // 기다리다 조용히 끝나는 일이 없게
;(async()=>{
 // 1. 작품과 대목을 KURE와 같은 모양으로 돌려주고, 같은 글은 다시 묻지 않는다.
 {
  const {cloud,sent}=world(),signal=new AbortController().signal
  const [a,b]=await cloud.rankAll(['위로의 말','성탄 행사'],signal)
  assert.equal(a.works[0],'book-job');assert.equal(b.works[0],'clip-xmas');assert.equal(b.passages[0],'p3')
  same([...a.passages].sort(),['p1','p2','p3','~use0']);assert.notEqual(a.passages.at(-1),'p1')
  same(sent.filter(s=>!s.startsWith('파일')).sort(),['gemma 위로의 말|성탄 행사','m3 위로의 말|성탄 행사'])
  const near=await cloud.compare('위로의 말',['p2','p1','없음'],signal)
  assert(near[1]>near[0]);assert.equal(near[2],null)
  assert.equal(sent.length,4) // 파일 둘 · 모델 둘. 비교는 앞에서 받은 숫자를 다시 쓴다.
 }
 // 2. 글이 바뀐 대목만 빠지고, 순서가 밀린 대목은 새 번호로 찾는다.
 {
  const {cloud}=world(),kept=rows
  rows=[['p0','새로 더한 대목'],['p1b','위로하는 대목'],['p2','다툼 뒤의 대목 (고침)'],['p3','성탄 대목'],['~use7','위로가 필요한 모임']]
  const [a]=await cloud.rankAll(['위로의 말'])
  same([...a.passages].sort(),['p1b','p3','~use7']);rows=kept
 }
 // 3. 한 모델이 답하지 못하면 나머지 하나로 찾고, 둘 다 안 되면 1분 동안 기본 검색만 쓴다.
 {
  const one=world({reply:b=>b.model==='m3'&&Response.json({error:'embed_failed'},{status:502})})
  assert.equal((await one.cloud.rankAll(['성탄']))[0].passages[0],'p3')
  assert.equal(one.sent.filter(s=>s.startsWith('m3')).length,2) // 한 번만 다시 묻는다
  assert(one.cloud.enabled())
  const none=world({reply:()=>Response.json({error:'embed_failed'},{status:502})})
  assert.equal(await none.cloud.rankAll(['성탄']),null);assert(!none.cloud.enabled())
  const count=none.sent.length;assert.equal(await none.cloud.compare('성탄',['p1']),null);assert.equal(none.sent.length,count)
  none.now.t=61000;assert(none.cloud.enabled())
 }
 // 답이 늦으면 다시 묻지 않고 넘어간다.
 {
  const w=world({late:true,reply:(b,o)=>new Promise((_,reject)=>o.signal.addEventListener('abort',()=>reject(o.signal.reason)))})
  assert.equal(await w.cloud.rankAll(['성탄']),null);assert.equal(w.sent.filter(x=>!x.startsWith('파일')).length,2);assert(!w.cloud.enabled())
 }
 // 숫자 파일을 받는 데 오래 걸리면 이번 질문만 기본 검색으로 넘기고, 다 받으면 다음 질문부터 쓴다.
 {
  let open
  const w=world({late:true,hold:new Promise(resolve=>{open=resolve})})
  assert.equal(await w.cloud.rankAll(['성탄']),null);assert(w.cloud.enabled());open();await tick()
  assert.equal((await w.cloud.rankAll(['성탄']))[0].passages[0],'p3')
 }
 // 4. 이용 한도(429)와 연결 안 됨(503)은 다시 묻지 않고, 풀릴 때까지 쉰다.
 for(const [status,seconds] of [[429,900],[503,1800]]){
  const w=world({reply:()=>Response.json({error:'x',retry_after:900},{status})})
  assert.equal(await w.cloud.rankAll(['성탄']),null);assert.equal(w.sent.filter(s=>!s.startsWith('파일')).length,2)
  w.now.t=seconds*1000-1;assert(!w.cloud.enabled());w.now.t++;assert(w.cloud.enabled())
 }
 // 5. 파일이 원본과 다르면 쓰지 않는다. 멈추면 바로 멈춘다.
 {
  const bad=world({broken:true});assert.equal(await bad.cloud.rankAll(['성탄']),null);assert(!bad.cloud.enabled())
  const ctrl=new AbortController(),slow=world({reply:(b,o)=>new Promise((_,reject)=>o.signal.addEventListener('abort',()=>reject(o.signal.reason)))})
  const run=slow.cloud.rankAll(['성탄'],ctrl.signal);await tick();ctrl.abort(Error('멈춤'))
  await assert.rejects(run,/멈춤/);assert(slow.cloud.enabled())
 }
 // 6. BGE가 없으면 사서가 '찾는 일'과 가까운 차례로 후보를 다시 정한다. BGE가 켜져 있으면 쓰지 않는다. 얕게 생각하는 단계도 확인한다.
 for(const bge of [false,true]){
  const w={},docs=Array.from({length:30},(_,n)=>({id:'d'+n,work:'w'+n,workName:'작품'+n,kind:'책',author:'저자',context:{body:'본문'+n},summary:'소개'})),asked=[],depth=[]
  vm.runInNewContext(read('guide-lab/librarian.js'),{window:w})
  if(bge)w.GUIDE_RERANK={enabled:()=>true,rank:async(q,list)=>list.map((_,n)=>-n)}
  let notes
  await w.GUIDE_LIBRARIAN({q:'질문',h:[],i:{task:'찾는 일'},pool:docs.slice(0,8),ranks:docs.map(d=>d.id),semantic:'passages',relation:{calls:1,hits:[]},signal:new AbortController().signal,
   byId:new Map(docs.map(d=>[d.id,d])),permitted:()=>true,allowWork:()=>true,verified:()=>'',readingLabel:()=>'',progress(){},visible:v=>v,
   verifyFit:raw=>({cards:raw.accepted.map(x=>docs.find(d=>d.id===x.id))}),
   compare:async(text,ids)=>{asked.push([text,ids.length]);return ids.map(id=>id==='d25'?9:id==='d3'?null:-Number(id.slice(1))/10)},
   async model(input,_,tier){depth.push(tier);if(input.includes('[목록 검토]'))return {keep:[8],query:''};notes=JSON.parse(input.split('\n').at(-1)).map(x=>x.작품);return {picks:[{n:1}]}}})
  assert.equal(notes[0],'작품7');same(depth,['light','light'])
  same(asked,bge?[]:[['찾는 일',30]]);assert.equal(notes[1],bge?'작품0':'작품25');assert(notes.includes('작품0'))
 }
 // 7. 백그라운드 작업자는 화면에 묻지 않고 직접 찾으며, 이어받을 때 같은 순서를 다시 쓴다.
 {
  const saved=new Map(),noOp=()=>{};let asked=0,gate=true,sent=[]
  function worker(){
   let handle
   const scope={location:{origin:'https://example.org'},crypto,URL,TextEncoder,TextDecoder,AbortController,Response,setTimeout:noOp,clearTimeout:noOp,Date:{now:()=>1000},importScripts:noOp,
    addEventListener:(type,fn)=>{if(type==='message')handle=fn},createGuideFinder:noOp,createGuideThread:noOp,createGuideLibrarian:noOp,GUIDE_RECOVERY:{snapshot:list=>({rows:list})},
    createGuideCloud:({rows:list})=>({enabled:()=>true,rankAll:async texts=>{asked++;return texts.map(t=>t+list().length)},compare:async()=>{asked++;return [asked]}}),
    createGuideSearch(env){env.cloud=env.GUIDE_CLOUD(()=>[1,2,3])},
    createGuideReader(env){env.MERE_READER={async converse(){
     const found=await env.cloud.rankAll(['하나','둘']),near=await env.cloud.compare('하나',['a'])
     const r=await(await env.guideFetch(env.QP_SITE.aiEndpoint,{method:'POST',body:found.join()+near.join()})).json()
     return {say:r.v,cards:[]}
    }}},
    fetch:async(_,o)=>{sent.push(o.body);if(gate)await new Promise(noOp);return Response.json({v:o.body})},
    storage:async action=>action({get:id=>saved.get(id),put:(row,id)=>saved.set(id,row),delete:id=>saved.delete(id)})}
   scope.self=scope
   vm.runInNewContext(read('guide-session-sw.js')+'\ndatabase=storage',scope)
   return data=>{const seen=[];let done;handle({source:{url:'https://example.org/guide-lab.html'},data,ports:[{close:noOp,postMessage:e=>seen.push(e)}],waitUntil:p=>{done=p}});return {seen,get done(){return done}}}
  }
  const ticket={token:'d'.repeat(64),queued:true,kure:false,bge:false},data={type:'connect',ticket,q:'질문',until:9999,resume:true}
  const lost=worker()(data);for(let n=0;n<200&&!sent.length;n++)await tick();await tick()
  assert.equal(asked,2);same(sent,['하나3,둘32']);assert(!lost.seen.some(e=>e.type==='rank'))
  gate=false;sent=[]
  const back=worker()({...data,ticket:{...ticket,queued:undefined}});await back.done
  assert.equal(back.seen.at(-1).result.rows[0].turn.say,'하나3,둘32');assert.equal(asked,2);same(sent,['하나3,둘32'])
 }
 finished=true
 console.log('PASS 설치 없이 찾기 · 바뀐 자료 · 한 모델만 · 한도와 끊김 · 손상된 파일 · 멈춤 · 가까운 차례 · 이어받기')
})().catch(e=>{console.error(e);process.exitCode=1})
