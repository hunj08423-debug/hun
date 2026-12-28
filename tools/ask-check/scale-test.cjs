// 검색의 확장성만 검사한다. 가상 자료는 실제 판정이나 추천 품질 평가에 포함하지 않는다.
const vm=require('node:vm'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const g=vm.createContext({AbortController,URL})
g.window=g
const load=name=>vm.runInContext(fs.readFileSync(path.join(__dirname,'../..',name+'.js'),'utf8'),g,{filename:name})
for(const name of ['qp-guard','qp-care','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich'])load(name)
const {records}=g.GUIDE_LIBRARY,{docs}=g.GUIDE_CATALOG
const original=records.size,marker='작은텃밭돌봄'
for(let n=0;n<1000;n++){
 const work='fixture'+n,workName='연습 자료 '+n,title=n===999?marker:'아침을 여는 방법 '+n
 const d={id:work+'-1',work,workName,kind:'책',source:'시험용 발췌',title,guide:'하루에 한 번 마음을 나누는 이야기입니다.',noteId:'n1'}
 records.set(work,{work,id:work,name:workName,kind:d.kind,state:'기준 통과',notes:[{id:d.noteId,body:d.guide}],docs:[d]})
 docs.push(d)
}
for(const name of ['guide-lab/uses','guide-lab/contexts','guide-lab/finder','guide-lab/guide'])load(name)
;(async()=>{
 const q=marker+' 활동으로 하루를 시작해 보고 싶어요. 관련 책을 알려 주세요.'
 let round=0
 const result=await g.GUIDE_CHAT.respond(q,[],new AbortController().signal,()=>{},async input=>{
  if(++round===1)return {goal:'daily',safety:'normal',personal:true,medium:'book',who:'self',terms:[marker],evidence:q}
  if(round>2){
   const stage=require('./review-fixture.cjs')(input)
   assert(stage?.ratings)
   return stage
  }
  const pool=JSON.parse(input.split('\n').at(-1)).후보
  assert(input.length<=14600&&pool.length<=32)
  assert(pool.some(row=>row.대목===marker))
  return {action:'none',say:'내용을 확인하지 못했어요.'}
 })
 assert.equal(round,result.calls)
 assert(round>=2&&round<=4)
 assert.equal(result.cards.length,0)
 assert.equal(records.size,original+1000)
 console.log('PASS',records.size,'works',docs.length,'records',result.count,'candidates. Only retrieval tested.')
})().catch(e=>{console.error(e.stack.slice(0,500));process.exitCode=1})
