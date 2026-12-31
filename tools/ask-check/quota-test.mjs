// No external networking. Node 22+ SQLite with the same sync statements as the DO.
import { DatabaseSync } from 'node:sqlite'
import assert from 'node:assert/strict'
import relay, {GuideUsage} from '../../worker.js'
const origin='https://note.christculture.net', source='192.0.2.5'
const gate='그림과 질문 노트의 기독교 자료 길잡이다. 먼저 지금 필요한 도움을 읽는다. 아직 자료를 추천하지 마라.'
const prompt='그림과 질문 노트에서 한국어로 가상 자료를 함께 살피며 신앙 대화를 돕고 있다.'
const message=(c,first=true,text=first?gate:prompt,q='예시')=>({input:text+'\n'+JSON.stringify(first?{현재사용자:q}:{지금질문:q}),json:true,tier:'deep',guide:{id:c.repeat(64),first}})
let now=Date.parse('2026-12-31T14:59:55Z'),nextStatus=200,dispatched=0,hold
Date.now=()=>now
globalThis.fetch=async (url,options)=>{
 assert.equal(url,'https://test.invalid')
 const body=JSON.parse(options.body)
 assert(!body.guide && !options.body.includes('guideCalls'))
 dispatched++
 if(hold)await hold
 return Response.json({content:[{type:'text',text:'{}'}]},{status:nextStatus})
}
const db=new DatabaseSync(':memory:')
const storage={
 sql:{exec(sql,...args){const rows=db.prepare(sql).all(...args);return {toArray:()=>rows}}},
 transactionSync(f){db.exec('BEGIN');try{const out=f();db.exec('COMMIT');return out}catch(e){db.exec('ROLLBACK');throw e}},
 async getAlarm(){return 1},async setAlarm(){}
}
const env={API_URL:'https://test.invalid',ANTHROPIC_API_KEY:'test',PER_DAY:'2',DAY_TOTAL:'4',
 GUIDE_USAGE:{idFromName:n=>n,get:()=>({fetch:(url,opts)=>instance.fetch(new Request(url,opts))})}}
let instance=new GuideUsage({storage},env)
const total=()=>db.prepare("select n from usage where k='total'").get()?.n||0
const send=async (body,ip=source,path='')=>{
 const res=await relay.fetch(new Request('https://relay.invalid/'+path,{method:'POST',
  headers:{origin,'cf-connecting-ip':ip},body:JSON.stringify(body)}),env)
 return {status:res.status,...await res.json()}
}
const finish=(c,ip)=>send({id:c.repeat(64)},ip,'?guideEnd')
const status=ip=>send({},ip,'?guideStatus')
assert.deepEqual(await status(),{status:200,reason:null,low:true})
assert.equal(db.prepare("select count(*) as n from usage").get().n,0)
assert.equal(dispatched,0)
assert.equal((await send({input:''})).status,400)
assert.equal((await send(message('a',false))).status,409)
assert.equal((await send(message('a',false,gate))).status,400)
assert.equal(total(),0)
assert.equal((await send({input:'단일 호출'})).status,200)
assert.equal(total(),1)
const results=await Promise.all(['a','b'].map(c=>send(message(c))))
assert.deepEqual(results.map(x=>x.status).sort(),[200,429])
const winner=results[0].status===200?'a':'b'
assert.equal(results.find(x=>x.status===429).reason,'day')
assert.deepEqual(await status(),{status:200,reason:'day',retry_after:86400})
assert.equal(total(),2)
assert.equal((await send(message(winner,false),'192.0.2.6')).status,409)
assert.equal((await send(message(winner,false,prompt,'다른 주제'))).status,409)
assert.equal((await send(message(winner,true,gate,'두 번째 질문'))).status,409)
assert.equal((await send(message(winner,false,prompt,'두 번째 질문'))).status,409)
instance=new GuideUsage({storage},env) // isolate restart
let unblock
hold=new Promise(r=>{unblock=r})
const p=Promise.all([send(message(winner,false)),send(message(winner,false))])
await new Promise(r=>setTimeout(r,40))
unblock()
assert.deepEqual((await p).map(x=>x.guideCalls),[2,2])
hold=null
assert.equal(total(),3)
assert.equal((await send(message(winner,false,prompt+' 검토'))).guideCalls,3)
assert.equal(total(),4)
assert.equal((await send(message('c'),'192.0.2.7')).reason,'total')
assert.equal((await send(message(winner,false,prompt+' 재시도'))).guideCalls,4)
assert.equal(total(),5)
assert.equal(dispatched,5)
assert.deepEqual(await status('192.0.2.7'),{status:200,reason:'total',retry_after:5})
assert.equal((await status()).reason,'day')
assert.equal(total(),5)
assert.equal(dispatched,5)
await finish(winner)
assert.equal((await send(message(winner,false))).status,409)
assert.equal((await send(message('e'))).reason,'day')
assert.equal((await send({input:'site'},'192.0.2.9')).retry_after,5)
assert.equal(total(),5)
now+=5000
assert.equal((await status('192.0.2.7')).reason,null)
assert.equal((await send(message('e'))).reason,'day')
const ip='192.0.2.10'
nextStatus=529
const err=await send(message('e'),ip)
// A 529 is a server overload. The failed dispatch still counts once.
assert.equal(err.status,502)
assert.equal(err.error,'unavailable')
assert.equal(err.guideCalls,1)
assert.equal(total(),1)
nextStatus=200
assert.equal((await send(message('f'),ip)).reason,'finishing')
await finish('e',ip)
assert.equal((await send(message('f'),ip)).status,200)
assert.equal((await send(message('c'),ip)).reason,'day')
now+=30*60000
assert.equal((await send(message('f',false),ip)).status,409)
assert.equal(total(),2)
now+=86400000-1805000
assert.equal((await send(message('d'))).guideCalls,1) // first request + 24h
assert.equal(total(),3)
await finish('d')
const last=await Promise.all(['b','c'].map((k,i)=>send(message(k),'192.0.2.'+(31+i))))
assert.deepEqual(last.map(r=>r.status).sort(),[200,429])
assert.equal(last.find(r=>r.status===429).reason,'total')
assert.equal(total(),4)
const ix=last.findIndex(x=>x.status===200)
const id=['b','c'][ix],line='192.0.2.'+(31+ix)
assert.equal((await send(message(id,false),line)).guideCalls,2)
assert.equal(total(),5)
assert.equal(dispatched,10)
for(const table of ['usage','turns']){
 const data=JSON.stringify(db.prepare('SELECT * FROM '+table).all())
 assert(!/192\.0\.2|그림과|자료|질문|https:/.test(data))
}
now+=86400000;await instance.alarm()
assert.equal(total(),0)
assert.equal(db.prepare("select count(*) as n from turns").get().n,0)
now+=10000 // Begin the separate minute/hour checks after KST midnight.
env.PER_DAY=400;env.DAY_TOTAL=3000
env.SAME_TEXT=1
assert.equal((await send({input:'도배 점검'})).status,200)
assert.equal((await send({input:'도배 점검'})).reason,'same')
env.PER_MINUTE=2
assert.equal((await send({input:'속도 점검'})).reason,'minute')
env.PER_HOUR=3;now+=61000
assert.equal((await send({input:'세 번째'})).status,200)
assert.equal((await send({input:'시간 점검'})).reason,'hour')
assert.equal(total(),2)
assert.equal((await send({texts:['검색']},ip,'?embed')).status,503)
assert.equal(total(),2)
console.log('PASS day, site, competing starts, overrun, real retry, in-flight duplicate, midnight, 24h, expiry, privacy')
