// 외부 호출 없이 실제 색인과 고정 응답을 조합한다. 모델 판단 품질 시험과 구분한다.
const vm=require('node:vm'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const site=path.resolve(__dirname,'../..'),g=vm.createContext({AbortController,URL,console})
g.window=g
const engine={preference:'off',status:'idle'}
g.ASK_HYBRID={createForIds:()=>engine}
for(const f of ['qp-guard','qp-care','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/uses','guide-lab/contexts','guide-lab/finder','guide-lab/guide','mere/reader']){
 vm.runInContext(fs.readFileSync(path.join(site,f+'.js'),'utf8'),g,{filename:f})
}
const {docs}=g.GUIDE_CATALOG,record=id=>docs.find(d=>d.id===id)
const {records}=g.GUIDE_LIBRARY
const chosen=record('p1_0'),untimed=record('p43_9'),review=record('book-keller_1')
const checkStage=require('./review-fixture.cjs')
const q='가족을 떠나보낸 후 아주 작은 일도 버거워요. 남들은 제가 일을 하니 괜찮은 줄 알아요. 이런 마음을 담은 책만 추천해 주세요.'
const empty=[],base={goal:'support',who:'self',personal:true,aspect:'아주 작은 일도 버거워요',medium:'book',safety:'normal',terms:['슬픔','일상','작은 일','사별']}
async function query({question=q,intent={},d=chosen,h=empty,alter={},audience,request,aspect,selectionAspect,check,none=false,hold=false}={}){
 let calls=0,second
 const result=await g.GUIDE_CHAT.respond(question,h,new AbortController().signal,()=>{},async (text,signal,deep)=>{
  assert(text.length<=15000)
  const stage=checkStage(text,x=>!none&&x.자료===d.workName?'main':'skip')
  if(stage)return stage
  if(++calls===1)return {...base,follow:!!h.length,evidence:question,...intent}
  assert(deep)
  const body=JSON.parse(text.split('\n').at(-1))
  if(calls===2){
   second=body.후보
   assert(second.length<=32&&text.length<=14600)
   if(none)return {action:'none',say:'지금은 근거가 부족해요.'}
   const entry=second.find(row=>row.자료===d.workName&&row.대목===(d.heading||d.title))
   assert(entry,'후보에서 빠짐 '+d.id)
   return {action:'show',aspect:selectionAspect,picks:[{n:entry.번호,part:true,why:'최초 선정 설명'}]}
  }
  assert.equal(calls,3)
  assert(!text.includes('최초 선정 설명'))
  const x=body.후보.find(x=>x.대목ID===d.id)
  assert(x)
  assert.equal(x.대목ID,d.id)
  check?.(x)
  if(hold)return {outcome:'hold',accepted:[]}
  return {outcome:'show',request:request??question,aspect,accepted:[{id:d.id,key:'part',relation:'applied',evidence:d.context.body.slice(0,28),
   why:'메모로 확인한 대목이에요.',interpretation:'함께 살펴볼 수 있어요.',application:'다른 맥락에서 읽어 볼 수 있어요.',...alter}]}
 },false,[],audience)
 return {result,calls,second:second||[]}
}
;(async()=>{
 assert(!chosen.profile&&chosen.context.body&&chosen.context.use)
 for(const goal of ['daily','support','prayer','grief','companion']){
  const {second}=await query({intent:{goal,who:goal==='companion'?'helper':'self'},none:true})
  assert(second.length>2&&second.every(d=>d.매체==='책'))
 }
 const a=await query({check:x=>{
  assert(x.근거.part&&!x.근거.whole&&!x.근거.heading)
  assert(x.참고.독자&&x.참고.읽는관점&&x.참고.적용한계&&x.참고.오용주의)
 }})
 assert.equal(a.result.cards[0].id,chosen.id)
 assert.equal(a.result.cards[0].relation,'applied')
 for(const aspect of ['','사용자가 말하지 않은 감정']){
  const unclear=await query({intent:{aspect}})
  assert(!unclear.result.cards.length&&unclear.result.decision==='목적 확인')
 }
 for(const alter of [{key:'whole'},{evidence:chosen.limit},{application:''},{relation:'unknown'},{id:'wrong'},{evidence:record('w7207').context.body}]){
  assert.equal((await query({alter})).result.cards.length,0)
 }
 assert.equal((await query({hold:true})).result.cards.length,0)
 assert.equal((await query({request:'저번에 했던 말'})).result.cards.length,0)
 const downstream={intent:{aspect:''},aspect:'남들은 제가 일을 하니 괜찮은 줄 알아요'}
 const fromSelection=await query({intent:{aspect:''},aspect:'',selectionAspect:'아주 작은 일도 버거워요'})
 assert.equal(fromSelection.result.cards[0].id,chosen.id)
 const invented=await query({intent:{aspect:''},aspect:'',selectionAspect:'사용자가 말하지 않은 변화'})
 assert.equal(invented.result.cards.length,0)
 // 재검토가 사용자가 말한 구체적인 표현을 확인했다면 첫 선택의 빈칸만으로 막지 않는다.
 assert.equal((await query(downstream)).result.cards[0].id,chosen.id)
 assert.equal((await query({...downstream,selectionAspect:'앞선 AI가 덧붙인 말'})).result.cards[0].id,chosen.id)
 const recovered=await query({...downstream,selectionAspect:'작은 일도 버거워요'})
 assert.equal(recovered.result.cards[0].id,chosen.id)
 const earlier=[{q:'일터에서 평소처럼 지내는 척해요.',say:'웃으려 애쓰시는군요.',cards:[],calls:1}]
 const linked={...downstream,h:earlier,selectionAspect:'평소처럼 지내는 척해요'}
 assert.equal((await query(linked)).result.cards[0].id,chosen.id)
 assert.equal((await query({...linked,aspect:earlier[0].say})).result.cards.length,0)
 assert.equal((await query({...linked,aspect:earlier[0].q})).result.cards[0].id,chosen.id)
 assert.equal((await query({alter:{relation:'direct',application:''}})).result.cards[0].id,chosen.id)
 assert.equal((await query({...linked,intent:{aspect:'',broader:true},aspect:earlier[0].q})).result.cards.length,0)
 assert.equal((await query({...linked,request:earlier[0].q})).result.cards.length,0)
 const exact={demand:'exact',required:'이런 마음을 담은 책'}
 assert.equal((await query({intent:exact})).result.cards.length,0)
 assert.equal((await query({intent:exact,alter:{relation:'direct'}})).result.cards.length,1)
 const h=[{q:'루이스의 책은 빼고요.',cards:[],calls:1,refs:[]}]
 const omitted=await query({intent:{omit:['루이스']},h,none:true})
 assert(omitted.second.length&&!omitted.second.some(d=>d.자료===chosen.workName))
 const child=await query({audience:{ids:new Set([records.get(chosen.work).id]),label:'어린이',child:true},none:true})
 assert.equal(child.second.length,0)
 const mixed=async question=>query({question,intent:{medium:'any',terms:['슬픔','고통','욥기','탄식']},none:true})
 const onlyBooks=await mixed('마음에 위로가 될 책이 있을까요?')
 assert(onlyBooks.second.length&&onlyBooks.second.every(x=>x.매체==='책'))
 const both=await mixed('고통과 슬픔을 살펴볼 책과 영상이 있을까요?')
 assert(both.second.some(x=>x.매체==='책')&&both.second.some(x=>x.매체!=='책'))
 const noBook=await mixed('책 말고 다른 자료로 찾아 주세요.')
 assert(noBook.second.length&&noBook.second.every(x=>x.매체!=='책'))
 const other=await query({audience:{ids:new Set(['book-bonhoeffer']),label:'대상 확인'},none:true})
 assert(other.second.every(t=>t.자료==='성도의 공동생활'))
 const recordInfo=records.get(chosen.work),before=recordInfo.state
 recordInfo.state='보류'
 assert(!(await query({none:true})).second.some(d=>d.자료===chosen.workName))
 recordInfo.state=before
 const prev=[{q:'함께 읽을 책',work:chosen.work,cards:[chosen],calls:3,refs:[]}]
 assert(!(await query({question:'다른 책으로 찾아주세요.',h:prev,none:true})).second.some(d=>d.자료===chosen.workName))
 assert((await query({question:'지금 죽고 싶어요.'})).calls===0)
 const order=[untimed,review,chosen,...docs.filter(d=>![untimed,review,chosen].includes(d))]
 Object.assign(engine,{status:'ready',rank:async()=>({works:[],passages:order.map(d=>d.id)})})
 const reviewOnly=await query({d:review,check:x=>{
  assert(x.참고.편집자제안.includes('먼저 그 이야기를 들어 주자')&&!x.근거.part.includes('들어 주자'))
 },alter:{evidence:review.context.editorial}})
 assert(!reviewOnly.result.cards.length)
 const video={question:'원망하는 마음을 기도에 담아 볼 수 있는 영상이 있을까요?',intent:{medium:'video',goal:'prayer',aspect:'원망하는 마음을 기도에 담아'},d:untimed}
 const card=(await query(video)).result.cards[0]
 assert(card.whole&&!card.label&&!card.url.includes('&t=')&&card.provenance.includes('영어판'))
 const follow=await g.MERE_READER.converse('그 자료의 뜻을 알려 주세요.',[{q:video.question,cards:[card],mode:'B',calls:3}],new AbortController().signal,()=>{},{model:async (s,signal,deep)=>{
  if(!deep)return {goal:'study',who:'study',medium:'video',subject:1,safety:'normal',follow:true,read:[]}
  const stage=checkStage(s)
  if(stage)return stage
  // 2026-12-28: 하이쿠에게는 편집용 표시(E는)를 사람이 쓰는 말로 바꾼 글을 건넨다. 근거로 베낀 구절도 그 글과 맞대어 본다.
  const plain=g.GUIDE_CHAT.plainNote(untimed,untimed.context.body)
  assert(s.includes(plain)&&!/영어판 근거 · 한국어 시각 미확인|(?:^|[\s"])E는 /.test(s.slice(s.indexOf('{"자료기록"'))))
  return {p:[{kind:'record',proof:plain.slice(0,18),t:'이 대목은 탄식에 관한 내용이에요.',r:[card.noteId]}]}
 }})
 assert(follow.carried.includes(card.noteId))
 assert(!(await query({...video,question:'이 영상 재생 지점을 구체적으로 알려 주세요.',intent:{...video.intent,demand:'location',required:'재생 지점'},alter:{relation:'direct'}})).result.cards.length)
 console.log('PASS broad retrieval, role change, age, exclusions, provenance, evidence binding, explicit needs and untimed follow-up')
})().catch(e=>{console.error(e.stack.slice(0,700));process.exitCode=1})
