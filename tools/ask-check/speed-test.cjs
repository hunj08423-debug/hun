// node tools/ask-check/speed-test.cjs
// 2026-12-23 지훈님 요청(16:36 '시간이 오래걸려요' · 17:01 'BGE는 필요한 기능') — 함께 돌리기, 모델을 메모리에 두기, 중단과 복구를 네트워크 없이 확인한다.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const {webcrypto:crypto}=require('node:crypto')
const read=name=>fs.readFileSync(path.resolve(__dirname,'../..',name),'utf8')
const tick=()=>new Promise(resolve=>setTimeout(resolve,2))

// 1. BGE는 사건 검색과 목록 검토를 기다리지 않고 시작하되, 하이쿠에게 보내는 목록과 마지막 비교 목록은 차례로 돌릴 때와 같다.
async function together(){
 const w={},events=[],docs=Array.from({length:60},(_,n)=>({id:n,work:'w'+n,workName:'작품'+n,kind:'책',author:'저자',context:{body:'본문'+n},summary:'소개'}))
 vm.runInNewContext(read('guide-lab/librarian.js'),{window:w})
 const byId=new Map(docs.map(d=>[d.id,d])),lists=[],relation={calls:1,hits:[]},pool=docs.slice(0,8),ranks=docs.map(d=>d.id)
 w.GUIDE_RERANK={enabled:()=>true,async rank(q,rows){lists.push(rows);events.push('BGE');await tick();await tick();await tick();events.push('BGE 끝');return rows.map((_,n)=>-n)}}
 const settled=(async()=>{await tick();relation.hits=[{id:55}];relation.calls=2;events.push('사건 끝')
  return {pool:[...pool.slice(0,6),docs[55],...pool.slice(6)],ranks:[...ranks.slice(0,6),55,...ranks]}})()
 let notes
 const result=await w.GUIDE_LIBRARIAN({q:'질문',h:[],i:{},pool,ranks,semantic:'passages',relation,settled,
  signal:new AbortController().signal,byId,permitted:()=>true,allowWork:()=>true,verified:()=>'',readingLabel:()=>'',progress(){},visible:v=>v,
  verifyFit:(raw,_,cards)=>({cards:raw.accepted.map(x=>byId.get(x.id))}),
  async model(input){
   const review=input.includes('[목록 검토]'),rows=JSON.parse(input.split('\n').at(-1))
   events.push(review?'검토':'안내')
   if(review){
    assert.equal(rows.length,50);assert(rows[6][2].startsWith('작품55 ')) // 사건 검색이 찾은 대목도 하이쿠가 읽는다
    return {keep:[46],query:''}
   }
   notes=rows.map(x=>x.작품);return {picks:[{n:1}]}
  }})
 assert.deepEqual(events,['BGE','사건 끝','검토','BGE 끝','BGE','BGE 끝','안내'])
 assert.deepEqual(lists.map(x=>x.length),[40,40])
 for(const n of [44,55])assert(!lists[0].some(t=>t.startsWith('작품'+n+' '))&&lists[1].some(t=>t.startsWith('작품'+n+' ')))
 assert.equal(notes[0],'작품44');assert(notes.includes('작품55'))
 assert.equal(result.calls,5) // 질문 읽기 1 · 사건 검색 2 · 목록 검토 1 · 자료 안내 1
}

// 2. BGE 작업자는 질문 사이에 다시 띄우지 않고, 질문이 바뀌면 점수를 새로 매긴다.
async function warm(){
 const made=[],store=new Map([['guide.bge.fp32.2aca5884','on']]),timers=[]
 class Worker{
  constructor(){this.sent=[];made.push(this)}
  terminate(){this.dead=true}
  postMessage(m){
   this.sent.push(m)
   if(this.hold)return
   queueMicrotask(()=>this.onmessage?.({data:this.missing?{id:m.id,error:'missing'}:m.op==='warm'?{id:m.id,warm:true}:{id:m.id,scores:m.docs?.map(d=>(m.q+d).length)}}))
  }
 }
 const w={console,URL,AbortController,WebAssembly,crypto,caches:{},isSecureContext:true,Worker,URLSearchParams,location:{search:''},
  setTimeout:(fn,ms)=>timers.push({fn,ms}),clearTimeout:n=>{if(timers[n-1])timers[n-1].off=true},
  localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)},
  document:{getElementById:()=>({}),baseURI:'https://example.org/'}}
 w.self=w.window=w
 vm.runInNewContext(read('guide-lab/bge.js'),w)
 const api=w.GUIDE_RERANK,signal=new AbortController().signal
 api.warm();api.warm();await tick()
 assert.equal(made.length,1);assert.equal(made[0].sent.length,1)
 assert.deepEqual([...await api.rank('질문',['가','나나'],signal)],[3,4])
 assert.deepEqual([...await api.rank('질문',['나나','다'],signal)],[4,3])
 assert.deepEqual([...made[0].sent.at(-1).docs],['다']) // 같은 질문에서는 새 후보만
 await api.rank('이어진 질문',['가','나나'],signal)
 assert.deepEqual([...made[0].sent.at(-1).docs],['가','나나']) // 맥락이 바뀌면 모두 다시
 assert.equal(made.length,1)
 const idle=timers.filter(t=>t.ms===120000&&!t.off).at(-1)
 idle.fn();assert(made[0].dead)
 await api.rank('다음 대화',['가'],signal);assert.equal(made.length,2)
 // 멈추면 작업자를 닫지 않고 그 질문만 그만둔다.
 made[1].hold=true
 const stop=new AbortController(),waiting=api.rank('멈출 질문',['가'],stop.signal)
 await tick();stop.abort();assert.equal(await waiting,null)
 assert.equal(made[1].sent.at(-1).op,'cancel');assert(!made[1].dead);assert(api.enabled())
 made[1].hold=false;made[1].missing=true
 assert.equal(await api.rank('빠진 파일',['가'],signal),null)
 assert(made[1].dead&&!api.enabled());assert.equal(store.get('guide.bge.fp32.2aca5884'),'part')
}

// 3. 화면을 떠났다 돌아와도 함께 돌던 KURE와 BGE를 각각 이어받고, 끝난 일은 다시 시키지 않는다.
async function resume(){
 const rows=new Map(),noOp=()=>{};let fetches=[],gate
 const origin='https://example.org',page=origin+'/guide-lab.html'
 function worker(){
  let handle
  const scope={location:{origin},crypto,URL,TextEncoder,TextDecoder,AbortController,Response,setTimeout:noOp,clearTimeout:noOp,Date:{now:()=>1000},importScripts:noOp,
   addEventListener:(_,fn)=>{handle=fn},createGuideFinder:noOp,createGuideThread:noOp,createGuideSearch:noOp,createGuideLibrarian:noOp,
   GUIDE_RECOVERY:{snapshot:r=>({rows:r})},
   createGuideReader(env){
    const post=body=>env.guideFetch(env.QP_SITE.aiEndpoint,{method:'POST',body}).then(r=>r.json())
    env.MERE_READER={async converse(q){
     await post('plan '+q)
     const engine=env.ASK_HYBRID.createForIds()
     const found=await engine.rankAll(['하나','둘'])
     const early=env.GUIDE_RERANK.rank('질문',['가'])
     const event=await engine.rankAll(['사건'])
     const match=await post('match'),checked=await Promise.all([post('대조1'),post('대조2')])
     return {say:[match.v,...checked.map(x=>x.v),await early,found,event].join('|'),cards:[]}
    }}
   },
   fetch:async(_,o)=>{fetches.push(o.body);if(gate?.has(o.body))await new Promise(noOp);return Response.json({v:o.body})},
   storage:async action=>action({get:id=>rows.get(id),put:(row,id)=>rows.set(id,row),delete:id=>rows.delete(id)})}
  scope.self=scope
  vm.runInNewContext(read('guide-session-sw.js')+'\ndatabase=storage',scope)
  return (data,answer=()=>true)=>{
   const seen=[];let done
   const port={close:noOp,postMessage(event){seen.push(event);if(event.type==='rank'&&answer(event))queueMicrotask(()=>port.onmessage({data:{type:'ranked',seq:event.seq,value:event.kind+':'+event.args[0]}}))}}
   handle({source:{url:page},data,ports:[port],waitUntil:p=>{done=p}})
   return {seen,done,port}
  }
 }
 const ticket={token:'b'.repeat(64),queued:true,kure:true,bge:true},data={type:'connect',ticket,q:'질문',until:9999,resume:true}
 // BGE가 비교하고 하이쿠의 답을 기다리는 사이에 화면이 사라진 경우
 gate=new Set(['match'])
 const lost=worker()(data,event=>event.kind!=='bge')
 for(let n=0;n<200&&!fetches.includes('match');n++)await tick()
 await tick();assert.deepEqual(fetches,['plan 질문','match'])
 assert.deepEqual(lost.seen.filter(e=>e.type==='rank').map(e=>[e.kind,e.args[0]].join(':')).sort(),['bge:질문','kure-all:사건','kure-all:하나,둘'])
 gate=null;fetches=[]
 const back=worker()({...data,ticket:{...ticket,queued:undefined}})
 await back.done
 assert.equal(back.seen.at(-1).type,'result')
 assert.equal(back.seen.at(-1).result.rows[0].turn.say,'match|대조1|대조2|bge:질문|kure-all:하나,둘|kure-all:사건')
 assert.deepEqual(fetches,['match','대조1','대조2']) // 이미 받은 답은 다시 보내지 않는다
 assert.deepEqual(back.seen.filter(e=>e.type==='rank').map(e=>e.kind),['bge']) // 끝난 KURE는 다시 돌리지 않는다
 // 카드별 문장 대조를 한꺼번에 보낸 사이에 화면이 사라진 경우: 답이 온 카드는 두고 나머지만 다시 묻는다
 rows.clear();fetches=[];gate=new Set(['대조2'])
 const other={...data,ticket:{...ticket,token:'c'.repeat(64)},until:9999}
 worker()(other)
 for(let n=0;n<300&&!fetches.includes('대조2');n++)await tick()
 await tick();await tick();assert.deepEqual(fetches,['plan 질문','match','대조1','대조2'])
 gate=null;fetches=[]
 const again=worker()({...other,ticket:{...other.ticket,queued:undefined}})
 await again.done
 assert.equal(again.seen.at(-1).result.rows[0].turn.say,'match|대조1|대조2|bge:질문|kure-all:하나,둘|kure-all:사건')
 assert.deepEqual(fetches,['대조2']);assert(!again.seen.some(e=>e.type==='rank'))
}
;(async()=>{
 await together();await warm();await resume()
 console.log('PASS 함께 돌리기 · 비교 목록 · BGE 재사용과 맥락별 재정렬 · 멈춤 · 빠진 파일 · 함께 보낸 요청 복구')
})().catch(e=>{console.error(e);process.exitCode=1})
