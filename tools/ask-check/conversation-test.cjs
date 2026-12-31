// 실제 요청을 보내지 않고 같은 창에서 자료 검색과 근거 읽기가 이어지는지 검증한다.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict')
const g=vm.createContext({AbortController,URL,console})
g.window=g
for(const name of ['qp-guard','qp-care','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/uses','guide-lab/contexts','guide-lab/finder','guide-lab/guide','mere/reader']){
 vm.runInContext(fs.readFileSync(path.resolve(__dirname,'../..',name+'.js'),'utf8'),g,{filename:name})
}
const {mere,records}=g.GUIDE_LIBRARY
const other=records.get('book-bonhoeffer'),note=other.notes[1]
const prior=[{q:'공동체에 대한 책이 있나요?',say:'',mode:'B',cards:[mere,other.work].map(work=>({work,kind:'책',workName:records.get(work).name}))}]
async function run(q,h,opts,first,reply){
 const calls=[],ctrl=new AbortController()
 const model=async(input,signal,deep)=>{
  assert(input.length<=15400)
  calls.push(input)
  if(calls.length===1){
   assert(!deep)
   return {goal:'study',safety:'normal',follow:!!h.length,medium:'book',terms:['공동체','경청'],evidence:q,...first}
  }
  if(!deep){
   assert.equal(calls.length,2)
   assert(input.includes('선택 가능한 추가 자료'))
   return {read:[]}
  }
  const stage=require('./review-fixture.cjs')(input)
  if(stage)return stage
  return reply||{action:'none',say:'자료를 더 확인해 볼게요.'}
 }
 const turn=await g.MERE_READER.converse(q,h,ctrl.signal,()=>{},{...opts,model})
 assert.equal(calls.length,turn.calls)
 const reviews=calls.filter(s=>s.includes('대목별 읽을 이유 검사')).length
 assert(reviews<=2&&calls.length<=3+reviews+(turn.proof?.calls||0))
 return {turn,calls}
}
;(async()=>{
 const q='두 번째 책의 첫 장은 무슨 뜻이에요?'
 const answer={p:[{kind:'record',proof:note.context.body.slice(0,12),t:'이 장에서 공동체의 의미를 짚어요.',r:[note.id]}]}
 const result=await run(q,prior,{}, {subject:2,read:[note.id,'made-up']},answer)
 assert.equal(result.turn.talkWork,other.work)
 assert.equal(result.calls.length,3)
 assert.equal(result.turn.proof.status,'checked')
 assert(result.calls[2].includes('문장별 출처 대조'))
 assert(result.calls[1].includes(note.context.body)&&!result.calls[1].includes('made-up'))
 assert(result.calls[1].includes('"편집자제안":"'+note.context.editorial))
 const ungrounded=await run(q,prior,{}, {subject:2,read:[note.id]},{p:[{...answer.p[0],proof:note.context.editorial}]})
 assert(ungrounded.turn.notesOnly&&!ungrounded.turn.say.includes(note.context.editorial))
 assert.equal(result.turn.refs[0],note.id)
 const repeats=[{...prior[0],cards:[prior[0].cards[0],prior[0].cards[0],prior[0].cards[1]]}]
 const grouped=await run(q,repeats,{}, {subject:2,read:[note.id]},answer)
 assert.equal(grouped.turn.talkWork,other.work)
 assert.equal(grouped.turn.refs[0],note.id)
 for(const ref of ['두 번째 책의 주장','2번 책에서 다루는 문제','마지막 자료의 뜻']){
  const reply=await run(ref,prior,{},{subject:1,read:['3.6']},{p:[{kind:'reading',t:'이 책에 대한 안내예요.',r:['about']}]})
  assert.equal(reply.turn.talkWork,other.work)
  assert(!reply.turn.opened.includes('3.6'))
 }
 const excluded=await run('두 번째 책 말고 다른 책을 찾아주세요.',prior,{}, {subject:0})
 assert(!excluded.turn.talkWork)
 const third=records.get('book-lewis-pain')
 const group=[{...prior[0],cards:[...prior[0].cards,{work:third.work,kind:third.kind,workName:third.name}]}]
 const thirdReply=await run('세 번째 책의 주장을 설명해 주세요.',group,{}, {subject:1},{p:[{kind:'reading',t:'이 책의 관점이에요.',r:['about']}]})
 assert.equal(thirdReply.turn.talkWork,third.work)
 const next={...result.turn,q,work:other.work,mode:'C'}
 const more=await run('그 설명을 조금 더 풀어 주세요.',[...prior,next],{work:other.work},{subject:1,read:[]},answer)
 assert(more.turn.carried.includes(note.id))
 const direct=await run('『순전한 기독교』에서 3부 6장은 어떤 뜻인가요?',[],{},{subject:1,read:['3.6']},{p:[{kind:'record',proof:records.get(mere).notes.find(n=>n.id==='3.6').context.body.slice(0,15),t:'이 대목에서 다루는 문제예요.',r:['3.6']}]})
 assert.equal(direct.turn.talkWork,mere)
 assert(direct.turn.refs.includes('3.6'))
 for(const [opt,subject] of [[{work:other.work},0],[{work:other.work},88],[{all:true},1]]){
  const search=await run('경청을 다룬 다른 책도 찾아 주세요.',[next],opt,{subject})
  assert(!search.turn.talkWork)
  assert(search.turn.count>0&&search.turn.count<=32)
  assert(!JSON.parse(search.calls[1].split('\n').at(-1)).후보.some(row=>row.자료===other.name))
 }
 const unclear=await run('글쎄요.',prior,{}, {subject:1,goal:'unclear'})
 assert(!unclear.turn.talkWork&&unclear.calls.length===1)
 const safe=await run('지금 죽고 싶어요.',[],{work:mere},{subject:1})
 assert(safe.turn.safety&&!safe.turn.talkWork&&!safe.calls.length)
 console.log('PASS named title, second recommendation, previous notes, search, invalid choice, explicit reset, ambiguity, local protection')
})().catch(e=>{console.error(e.stack.slice(0,480));process.exitCode=1})
