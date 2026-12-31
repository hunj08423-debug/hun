// node tools/ask-check/worker-test.cjs
// 길잡이의 뒤편 일꾼(guide-session-sw.js)이 화면과 같은 코드를 스스로 갖춰 질문에 답하는지 보는 시험. 지어낸 자료 한 편만 쓰고, AI를 부르지 않는다.
// 2026-12-28 — 일꾼은 화면의 것을 모두 물려받지 않고 runtime()의 scope에 적은 것만 건네받는다. 새 규칙 파일(qp-care.js)이 거기서 빠져,
// 시험은 모두 지나갔는데 실제 화면에서는 모든 질문이 '검색을 이어오지 못했어요'로 끝난 일이 있어 만들었다. guide.js가 새로 기대는 것이 생기면 여기서 드러난다.
'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),{webcrypto}=require('node:crypto')
const root=path.resolve(__dirname,'../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8')
const body='지어낸 영상은 보복 대신 뜻밖의 행동을 고르라고 설명한다.'
const doc={id:'p1_1',noteId:'p1_1',work:'v1',workKey:'t1',workName:'지어낸 영상',kind:'영상',author:'지은이',url:'https://example.invalid/v1',title:'왼뺨',heading:'왼뺨',at:'',tags:'산상수훈',summary:body,fit:'산상수훈',bound:'',guide:body,limit:'',role:'해설',source:'기존 대표 위치',
 context:{body,location:false,source:'시험',voice:'해설',reader:'어른',use:'',editorial:'',limit:'',risk:''}}
const catalog={docs:[doc],links:[],base:['t1']}
const records=new Map([['v1',{work:'v1',id:'t1',name:'지어낸 영상',title:'지어낸 영상',author:'지은이',kind:'영상',state:'기준 통과',forWhom:'누구나',url:doc.url,scope:'',rows:[],limits:[''],checks:[],docs:[doc],notes:[{id:'about',title:'어떤 자료인가요?',body,links:[]},{id:'p1_1',title:'왼뺨',body,context:doc.context,links:[]}]}]])
const token='a'.repeat(64),origin='https://note.example.invalid'

async function ask(q,reply,relay,work){
 const heard={},asked=[],stored=new Map
 const g=vm.createContext({console,URL,URLSearchParams,AbortController,AbortSignal,TextEncoder,TextDecoder,Response,structuredClone,setTimeout,clearTimeout,setInterval,clearInterval,crypto:webcrypto,performance,
  ServiceWorkerGlobalScope:function(){},location:{origin,href:origin+'/guide-session-sw.js'},IDBKeyRange:{upperBound:x=>x},
  fetch:async(url,o)=>{
   if(!url.endsWith('?guideEnd'))asked.push(JSON.parse(o.body))
   if(relay)return relay(url,o)
   return Response.json({text:JSON.stringify(reply(asked.at(-1).input))})
  },
  indexedDB:{open(){const req={};setTimeout(()=>{const store={index:()=>({openCursor:()=>({})}),put:(v,k)=>{stored.set(k,v);return {}},get:k=>({result:stored.get(k)}),delete:k=>{stored.delete(k);return {}}},tx={objectStore:()=>store};req.result={transaction:()=>tx,close(){}};req.onsuccess();setTimeout(()=>tx.oncomplete?.())});return req}}})
 g.self=g;g.addEventListener=(type,fn)=>{heard[type]=fn};g.skipWaiting=()=>{};g.importScripts=(...files)=>files.forEach(f=>vm.runInContext(read(f),g,{filename:f}))
 vm.runInContext(read('guide-session-sw.js'),g,{filename:'guide-session-sw.js'})
 return new Promise((resolve,reject)=>{
  const stop=setTimeout(()=>reject(Error('일꾼이 답하지 않음')),15000)
  const port={postMessage(m){if(m.type==='result'||m.type==='error'){clearTimeout(stop);resolve({...m,asked})}},close(){}}
  heard.message({data:{type:'connect',ticket:{token,work,queued:true,kure:false,bge:false},until:0,q,history:[],resume:false,catalog,records},source:{url:origin+'/guide-lab.html'},ports:[port],waitUntil(){}})
 })
}
module.exports=ask
if(require.main===module)(async()=>{
 // 보통 질문은 일꾼이 끝까지 답한다.
 const plain=await ask('산상수훈을 다룬 영상을 추천해 주세요.',()=>({goal:'listen',who:'study',medium:'any',delivery:'adult',safety:'normal',riskEvidence:'',reader:'어른',task:'이야기',answer:'네, 들었어요.',terms:['산상수훈'],focus:{needs:[],level:'browse'}}))
 assert.equal(plain.type,'result',plain.message);assert(plain.asked.length>0)
 // 실제 위험은 일꾼에서도 AI를 부르기 전에 멈춘다.
 const danger=await ask('아빠가 저를 때렸어요.',()=>{throw Error('AI를 부르면 안 된다')})
 assert.equal(danger.type,'result',danger.message);assert.equal(danger.asked.length,0);assert(/protect/.test(JSON.stringify(danger.result)))
 console.log('PASS 보통 질문 · 멈추기 2가지')
 process.exit(0) // 일꾼이 30분 뒤에 지우려고 걸어 둔 시계가 남아 있다
})().catch(e=>{console.error(e);process.exit(1)})
