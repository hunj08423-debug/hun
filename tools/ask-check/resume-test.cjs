// Exercise the real worker protocol without a browser, catalogue or external requests.
const assert=require('node:assert/strict')
const {webcrypto:crypto}=require('node:crypto')
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const script=fs.readFileSync(path.resolve(__dirname,'../../guide-session-sw.js'),'utf8')
const origin='https://example.org',page=origin+'/guide-lab.html?v=test'
const rows=new Map(),noOp=()=>{}
let calls=0,now=1000,finishRequest
function worker(){
 let handle
 const scope={
  location:{origin},crypto,URL,TextEncoder,TextDecoder,AbortController,Response,
  setTimeout:noOp,clearTimeout:noOp,Date:{now:()=>now},importScripts:noOp,
  addEventListener:(_,fn)=>{handle=fn},
  createGuideFinder:noOp,createGuideThread:noOp,createGuideSearch:noOp,createGuideLibrarian:noOp,
  GUIDE_RECOVERY:{snapshot:rows=>({rows})},
  createGuideReader(env){
   env.MERE_READER={async converse(q){
    const response=await env.guideFetch(env.QP_SITE.aiEndpoint,{method:'POST',body:q})
    return response.json()
   }}
  },
  fetch:async()=>{
   calls++
   if(finishRequest)await finishRequest
   return Response.json({say:'sample result',cards:[]})
  },
  // Simulate the storage adapter only. Encryption, expiry, routing and replay are real.
  storage:async action=>action({get:id=>rows.get(id),put:(row,id)=>rows.set(id,row),delete:id=>rows.delete(id)})
 }
 scope.self=scope
 vm.runInNewContext(script+'\ndatabase=storage',scope)
 return (data,url=page)=>{
  const events=[]
  let done
  const port={postMessage:event=>events.push(event),close:noOp}
  handle({source:{url},data,ports:[port],waitUntil:promise=>{done=promise}})
  return {events,done,port}
 }
}
async function test(){
 const connect=worker()
 const ticket={token:'a'.repeat(64),queued:true}
 const data={type:'connect',ticket,q:'sample question',until:now+1000,resume:true}
 const confirmed={...data,ticket:{token:ticket.token}}
 assert.equal(connect(data,origin+'/library.html').done,undefined)
 assert.equal(connect({...data,until:now-1}).events.at(-1).type,'error')
 assert.equal(calls,0)
 // Left before registration. A second page can attach while the first call is in progress.
 let finish
 finishRequest=new Promise(resolve=>{finish=resolve})
 const first=connect(data)
 for(let i=0;i<100&&!calls;i++)await new Promise(resolve=>setTimeout(resolve,5))
 assert(first.events.some(e=>e.type==='stored'))
 assert.equal(calls,1)
 const second=connect(confirmed)
 finish()
 await Promise.all([first.done,second.done])
 assert.equal(second.events.at(-1).type,'result')
 assert.equal(rows.size,1)
 const [row]=rows.values()
 assert.deepEqual(Object.keys(row).sort(),['data','iv','until'])
 assert(!Buffer.from(row.data).includes('sample'))
 // A cold worker must use the saved answer even if the page missed the acknowledgement.
 const restarted=worker()
 const recovered=restarted(data)
 await recovered.done
 assert.equal(recovered.events.at(-1).result.rows[0].turn.say,'sample result')
 assert.equal(calls,1)
 await restarted({...confirmed,type:'discard'}).done
 assert.equal(rows.size,0)
 const missing=worker()(confirmed)
 await missing.done
 assert.equal(missing.events.at(-1).type,'error')
 assert.equal(calls,1)
 const off=worker()({...data,resume:false,until:0})
 await off.done
 assert.equal(off.events.at(-1).type,'result')
 assert.equal(rows.size,0)
 assert.equal(calls,2)
 console.log('PASS guide worker queue, reattachment, cold recovery, deletion, expiry and no opt-in')
}
test().catch(e=>{console.error(e);process.exitCode=1})
