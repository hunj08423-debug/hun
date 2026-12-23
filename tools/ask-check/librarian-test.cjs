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
// 2026-12-23 지훈님 요청(20:12) — 하이쿠가 목록 번호 대신 고른 순서를 적어도, 그대로 복사한 구절로 맞는 자료를 찾는다.
// 앞에서 보여 드린 대목을 표시하고, 책과 영상을 모두 반긴 질문에 한쪽만 고르면 그 사실을 알린다.
async function rebind(){
 const list=['가난한 이를 짓밟는 예배를 꾸짖는다','교회가 이래야 한다는 기대를 살핀다','약속과 일상 사이의 거리를 말한다'].map((body,n)=>({id:'p'+n,work:'w'+n,workName:'책'+n,kind:'책',author:'',context:{body}}))
 const ids=new Map(list.map(d=>[d.id,d])),seen=[]
 w.GUIDE_RERANK={enabled:()=>false}
 const result=await w.GUIDE_LIBRARIAN({q:'책들이 있나요? 영상도 좋고요',h:[{q:'앞 질문',calls:3,cards:[{id:'p0',workName:'책0'}]}],i:{task:'교회에 실망한 마음',media:{preferred:'book',open:true}},
  pool:list,ranks:[...ids.keys()],signal:new AbortController().signal,relation:{calls:0},byId:ids,permitted:()=>true,allowWork:()=>true,
  verified:()=>'',readingLabel:()=>'',progress:()=>{},visible:v=>v,
  verifyFit:(raw,opts,cards)=>({cards:raw.accepted.filter(a=>ids.get(a.id).context.body.includes(a.evidence)).map(a=>({...ids.get(a.id)}))}),
  model:async input=>{
   seen.push(input)
   return input.includes('[목록 검토]')?{keep:[1,2,3]}:{picks:[{n:1,evidence:'교회가 이래야 한다는 기대'},{n:2,evidence:'약속과 일상 사이의 거리'},{n:3,evidence:'어디에도 없는 구절이다'}]}
  }})
 assert.equal(result.cards.map(d=>d.id).join(),'p1,p2')
 assert.match(result.note,/책에서만 골랐어요/)
 assert(seen.every(t=>t.includes('"매체":"책을 먼저. 영상도 좋음"')))
 assert.deepEqual(JSON.parse(seen[0].split('\n').at(-1)).map(r=>r[3]),['보여드림',undefined,undefined])
 assert.deepEqual(JSON.parse(seen[1].split('\n').at(-1)).map(n=>n.이미보여드림),[true,undefined,undefined])
}
;(async()=>{
 await rebind()
 for(const budget of [20,25,30,35,40,45,50])await trial(Array.from({length:budget},(_,n)=>n),budget)
 await trial(Array.from({length:40},(_,n)=>n))
 await trial(null)
 console.log('PASS shortlist, exclusions, summary evidence, rerank, fallback, work limit, quote binding and media note')
})().catch(e=>{console.error(e);process.exitCode=1})
