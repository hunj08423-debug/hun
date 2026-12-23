// node tools/ask-check/librarian-test.cjs
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict')
const w={}
vm.runInNewContext(fs.readFileSync(path.resolve(__dirname,'../../guide-lab/librarian.js'),'utf8'),{window:w})
const docs=Array.from({length:52},(_,n)=>({id:n,work:'work'+n,workName:'작품'+n,kind:'책',author:'저자'+n,
 context:{body:n===50?'':'대목 설명을 조심해서 읽어요'},summary:'전체 소개에만 있는 내용'}))
const byId=new Map(docs.map(d=>[d.id,d]))
async function trial(scores,budget){
 const args={q:'아이와 볼 내용 한 권만',h:[],i:{oneWork:true},pool:docs.slice(0,7),ranks:[...byId.keys()],
  signal:new AbortController().signal,relation:{calls:0},byId,permitted:d=>d.id!==0,allowWork:()=>true,
  verified:()=>'',readingLabel:()=>'',progress:()=>{},visible:v=>v,verifyFit:(raw,opts,cards)=>{
   assert.equal(raw.accepted.length,2)
   assert.equal(raw.accepted[0].key,'whole')
   assert.equal(opts[0].근거.whole,docs[50].summary)
   return {cards:raw.accepted.map(x=>byId.get(x.id))}
  }}
 let calls=0,compared=0
 w.GUIDE_RERANK={budget,enabled:()=>true,rank:async(q,rows)=>{
  // 2026-12-23 — 하이쿠가 목록을 읽기 전에 앞쪽 후보를 먼저 비교하고, 고른 후보를 넣은 마지막 목록으로 순위를 정한다.
  assert.equal(rows.length,budget??40)
  if(!compared++){assert.equal(calls,0);return scores}
  assert.equal(calls,1)
  assert(rows.some(row=>row.includes(docs[50].summary)));return scores
 }}
 args.model=async input=>{
  assert(input.length<15400);calls++
  const rows=JSON.parse(input.split('\n').at(-1))
  if(calls===1){
   const rank=rows.find(x=>x[2].startsWith('작품50 '))[0]
   assert.equal(rows.length,50);assert.equal(rank,50)
   return {keep:[rank,999,-1]}
  }
  assert.equal(rows[0].작품,'작품50');assert(rows.some(v=>v.작품==='작품1'))
  assert(!rows.some(v=>v.작품==='작품0'))
  return {picks:[{n:1},{n:2},{n:100}]}
 }
 const result=await w.GUIDE_LIBRARIAN(args)
 assert.equal(result.cards.length,1)
 assert.equal(result.cards[0].id,50)
 assert.equal(result.reranker,scores?'bge':'fallback')
}
;(async()=>{
 for(const budget of [20,25,30,35,40,45,50])await trial(Array.from({length:budget},(_,n)=>n),budget)
 await trial(Array.from({length:40},(_,n)=>n))
 await trial(null)
 console.log('PASS shortlist, exclusions, summary evidence, rerank, fallback and work limit')
})().catch(e=>{console.error(e);process.exitCode=1})
