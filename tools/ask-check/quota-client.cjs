// No network or private data. Test the guard and recovery cache used by the application.
const vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(path.join(__dirname,'../..',f),'utf8')
const app=read('mere/app.js'),sw=read('guide-session-sw.js')
const now=new Date(),d=[now.getFullYear(),now.getMonth()+1,now.getDate()].join('-')
const store=new Map([['qp-ask-guard',JSON.stringify({d,n:59,t:[]})]])
const localStorage={setItem:(k,v)=>store.set(k,v),getItem:k=>store.get(k)}
let lock=Promise.resolve()
const locks={request(k,fn){assert.equal(k,'qp-ask-guard');return lock=lock.then(fn)}}
function tab(){
 const s=vm.createContext({navigator:{locks},localStorage,AbortController,$:()=>({}),sync(){},error(){},g:{off:()=>false}})
 vm.runInContext('let active,guard;\n'+app.slice(app.indexOf('function limit('),app.indexOf('function sizeDraft('))+
  app.slice(app.indexOf('let starting='),app.indexOf('function cancel('))+';globalThis.start=()=>active||starting?false:begin({})',s)
 return s
}
;(async()=>{
 const a=tab(),b=tab()
 const before=store.get('qp-ask-guard')
 assert.equal(a.limit(true).left,1)
 assert.equal(b.limit(true).left,1)
 assert.equal(store.get('qp-ask-guard'),before)
 assert.deepEqual(await Promise.all([a.start(),a.start(),b.start()]),[true,false,false])
 assert.equal(JSON.parse(store.get('qp-ask-guard')).n,60)
 assert.equal(b.limit(true).left,0)
 store.set('qp-ask-guard',JSON.stringify({d:'yesterday',n:60}))
 assert.equal(a.limit(true).left,60)
 let calls=0
 const s=vm.createContext({URL,TextEncoder,TextDecoder,crypto:require('node:crypto').webcrypto,Response,
  addEventListener(){},importScripts(){},fetch:async()=>Response.json({guideCalls:++calls,text:'{}'})})
 s.self=s
 vm.runInContext(sw+'\ncheckpoint=async()=>{};globalThis.doPost=(j,key)=>post(j,endpoint,{method:"POST",body:key})',s)
 const load=state=>({ctrl:new AbortController(),state,posts:new Map(),issued:0,confirmed:0})
 const job=load({responses:{},ranks:{}})
 const all=await Promise.all([s.doPost(job,'first'),s.doPost(job,'first')])
 for(const r of all)assert.equal((await r.json()).guideCalls,1)
 const restore=load(structuredClone(job.state))
 assert.equal((await (await s.doPost(restore,'first')).json()).guideCalls,1)
 assert.equal(restore.issued,0)
 assert.equal((await (await s.doPost(restore,'second')).json()).guideCalls,2)
 assert.equal(restore.issued,1)
 assert.equal(calls,2)
 console.log('PASS last browser question in two tabs, double submit, duplicate request, checkpoint replay and real follow-up')
})().catch(e=>{console.error(e);process.exitCode=1})
