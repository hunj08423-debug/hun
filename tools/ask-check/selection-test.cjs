// 실제 중계 요청 없이 두 검색 경로, 선택 단계와 마지막 근거 대조를 확인한다.
const vm=require('node:vm'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const site=path.resolve(__dirname,'../..'),g=vm.createContext({AbortController,URL,console})
g.window=g
const engine={preference:'off',status:'idle'}
g.ASK_HYBRID={createForIds:()=>engine}
for(const name of ['qp-guard','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/finder','guide-lab/guide']){
 vm.runInContext(fs.readFileSync(path.join(site,name+'.js'),'utf8'),g,{filename:name})
}
const {docs,base}=g.GUIDE_CATALOG
const target=docs.find(d=>d.id==='book-bonhoeffer_2')
const q='함께 사는 공동체에서 어떻게 서로의 말을 듣는지 알려 주는 책을 찾습니다.'
const first={goal:'study',who:'study',medium:'book',safety:'normal',evidence:q,terms:['경청','공동체']}
async function check(mode,prev=[]){
 let calls=0
 const result=await g.GUIDE_CHAT.respond(q,prev,new AbortController().signal,()=>{},async(text,signal,deep)=>{
  if(++calls===1)return prev.length?{...first,follow:true,who:'self',goal:'support'}:first
  assert(deep&&text.length<=14600)
  const input=JSON.parse(text.split('\n').at(-1))
  if(calls===2){
   const pool=input.후보
   assert(pool.length<=32&&pool.every(row=>row.매체==='책'))
   if(!prev.length)assert(pool.length>7)
   const found=pool.find(row=>row.자료===target.workName&&row.대목===target.title)
   assert(found)
   if(prev.length)assert(input.용도대조)
   return {action:'show',sameUse:true,beforeQuote:prev[0]?.q,nowQuote:mode==='wrongQuote'?'없는 문구':q,
    picks:[{n:mode==='wrongPick'?999:found.번호,part:true,why:'경청을 다루는 부분이에요.'}]}
  }
  assert.equal(calls,3)
  return {outcome:'show',accepted:[{id:mode==='wrongId'?'book-bonhoeffer_1':target.id,key:'part',
   evidence:mode==='wrongEvidence'?'없는 문구입니다':target.profile.stated,why:'경청에 관한 대목이에요.'}]}
 })
 assert.equal(result.cards.length,mode==='ok'?1:0,mode)
 if(mode==='ok')assert.equal(result.cards[0].id,target.id)
}
;(async()=>{
 await check('ok')
 const inputs=[]
 Object.assign(engine,{status:'ready',preference:'on',warm:async()=>true,rank:async text=>{
  inputs.push(text)
  return {works:base,passages:[target.id,...docs.filter(d=>d!==target).map(d=>d.id)]}
 }})
 await check('ok')
 assert.equal(new Set(inputs).size,2)
 for(const mode of ['wrongPick','wrongId','wrongEvidence'])await check(mode)
 const prev=[{q:'상대를 돕는 사람이 먼저 읽을 자료가 있을까요?',cards:[target],calls:3,work:target.work,refs:[target.noteId],
  intent:{who:'helper',goal:'companion',medium:'book',safety:'normal',omit:[]}}]
 await check('ok',prev)
 await check('wrongQuote',prev)
 console.log('PASS expanded selection, source binding, follow-up quotes')
})().catch(e=>{console.error(e.message.slice(0,220),e.stack.split('\n').find(x=>x.includes('selection-test')));process.exitCode=1})
