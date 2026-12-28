// 실제 중계 요청 없이 두 검색 경로, 선택 단계와 마지막 근거 대조를 확인한다.
const vm=require('node:vm'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const site=path.resolve(__dirname,'../..'),g=vm.createContext({AbortController,URL,console})
g.window=g
const engine={preference:'off',status:'idle'}
g.ASK_HYBRID={createForIds:()=>engine}
for(const name of ['qp-guard','qp-care','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/uses','guide-lab/contexts','guide-lab/finder','guide-lab/guide']){
 vm.runInContext(fs.readFileSync(path.join(site,name+'.js'),'utf8'),g,{filename:name})
}
const {docs,base}=g.GUIDE_CATALOG
const checkStage=require('./review-fixture.cjs')
const target=docs.find(d=>d.id==='book-bonhoeffer_2')
const q='함께 사는 공동체에서 어떻게 서로의 말을 듣는지 알려 주는 책을 찾습니다.'
const first={goal:'study',who:'study',medium:'book',safety:'normal',evidence:q,terms:['경청','공동체']}
async function check(mode,prev=[]){
 let calls=0
 const result=await g.GUIDE_CHAT.respond(q,prev,new AbortController().signal,()=>{},async(text,signal,deep)=>{
  const stage=checkStage(text,x=>x.자료===target.workName?'main':'skip')
  if(stage)return stage
  if(++calls===1)return prev.length?{...first,follow:true,who:'self',goal:'support'}:first
  assert(deep&&text.length<=14600)
  const input=JSON.parse(text.split('\n').at(-1))
  if(calls===2){
   const pool=input.후보
   assert(pool.length<=32&&pool.every(row=>row.매체==='책'))
   if(!prev.length)assert(pool.length>7)
   const found=pool.find(row=>row.자료===target.workName&&row.대목===target.title)
   assert(found)
   if(prev.length){
    assert.equal(input.이전[0].사용자,prev[0].q)
    assert(pool.some(t=>t.자료!==target.workName))
   }
   return {action:'show',
    picks:[{n:mode==='wrongPick'?999:found.번호,part:true,why:'경청을 다루는 부분이에요.'}]}
  }
  assert.equal(calls,3)
  assert.equal(input.현재사용자,q)
  return {outcome:'show',request:mode==='wrongQuote'?prev[0].q:q,accepted:[{relation:'direct',application:'경청에 관해 살펴볼 수 있어요.',id:mode==='wrongId'?'book-bonhoeffer_1':target.id,key:'part',
   evidence:mode==='wrongEvidence'?'없는 문구입니다':target.profile.stated,why:'경청에 관한 대목이에요.'}]}
 })
 assert.equal(result.cards.length,mode==='ok'?1:0,mode)
 if(mode==='ok')assert.equal(result.cards[0].id,target.id)
}
// 한 번의 검토에서 각 근거를 따로 확인한다.
async function recommendations(limit,invalid=false,audience=null){
 const question='고통과 신앙을 다룬 책과 영상이 있나요?'
 const titles=['고통의 문제','지혜서를 통해 배우는 삶의 기술','헤아려 본 슬픔']
 let calls=0
 const result=await g.GUIDE_CHAT.respond(question,[],new AbortController().signal,()=>{},async text=>{
  assert(text.length<=15000)
  const stage=checkStage(text,x=>titles.includes(x.자료)?'main':'skip')
  if(stage)return stage
  if(++calls===1)return {goal:'study',who:'study',medium:'any',safety:'normal',terms:['고통','상실','신앙','욥기']}
  const {후보:pool,사용자가고른대상}=JSON.parse(text.split('\n').at(-1))
  if(audience){
   assert.equal(사용자가고른대상,audience.label)
   assert(pool.every(d=>(d.자료||d.제목)==='고통의 문제'))
  }
  if(calls===2){
   const picks=titles.slice(0,audience?1:3).map(t=>{
    const d=pool.find(r=>r.자료===t)
    assert(d)
    return {n:d.번호,part:true,why:'검토할 후보예요.'}
   })
   return {action:'show',picks}
  }
  const accepted=pool.slice(0,limit).map((row,k)=>{
   const key=['part','intro','whole'].find(x=>row.근거[x])
   return {id:row.대목ID,relation:'direct',key,evidence:invalid&&k===1?'잘못 연결한 근거':row.근거[key].slice(0,38),why:'검사한 자료예요.'}
  })
  return {request:question,outcome:accepted.length?'show':'hold',accepted}
 },false,[],audience)
 assert.equal(calls,3)
 assert.deepEqual(Array.from(result.cards,d=>d.workName),titles.slice(0,limit).filter((_,k)=>!invalid||k!==1))
}
// 1개 후보만 보낸 경우에는 검색 밖의 4장 메모도 검토한다. 여러 작품이 경쟁하면
// 검토 분량에 따라 그 대신 같은 4장의 요약이 남을 수 있다. 1장과 4장의 근거를 각각 대조한다.
async function withinWork(one,isolated){
 const q='공동체에 기대하는 것과 그 안에서 다른 사람의 말을 들을 때 주의할 점을 알려 주세요.'+(one?' 한 대목만 부탁해요.':'')
 const pair=['p8_1','p8_4'].map(id=>docs.find(d=>d.id===id))
 const original=g.LAB_FIND
 g.LAB_FIND=(...args)=>{
  const result=original(...args)
  return {...result,pair:null,list:result.list.filter(item=>isolated?item.id===pair[0].id:item.id!==pair[1].id)}
 }
 let round=0
 try{
  const answer=await g.GUIDE_CHAT.respond(q,[],new AbortController().signal,()=>{},async s=>{
   assert(s.length<=15000)
   const stage=checkStage(s,x=>x.자료===pair[0].workName?'main':'skip')
   if(stage)return stage
   if(++round===1)return {...first,evidence:q,angles:['공동체에 거는 기대','귀 기울여 듣기']}
   const body=JSON.parse(s.split('\n').at(-1)),rows=body.후보
   if(round===2){
    // Select the requested first passage even when a chapter overview ranks above it.
    const row=rows.find(x=>x.자료===pair[0].workName&&x.대목===pair[0].heading)
    assert(row&&!rows.some(x=>x.대목===pair[1].heading))
    if(isolated)assert.equal(rows.length,1)
    else assert(rows.some(x=>x.자료!==pair[0].workName))
    return {action:'show',picks:[{n:row.번호,part:true,why:'첫 선택이에요.'}]}
   }
   assert.equal(round,3)
   assert(rows.every(x=>x.제목===pair[0].workName))
   if(!isolated&&!rows.some(x=>x.대목ID===pair[1].id))pair[1]=docs.find(d=>d.id==='book-bonhoeffer_2')
   assert(pair.every(d=>rows.some(x=>x.대목ID===d.id)))
   assert.equal(body.자료별공통.length,1)
   for(const row of rows){
    const originalDoc=docs.find(d=>d.id===row.대목ID)
    assert.equal(row.근거.part,originalDoc.context.body)
    assert.equal([row.참고.오용주의,body.자료별공통[0].공통주의].filter(Boolean).join(' · '),originalDoc.context.risk)
   }
   const items=pair.map(d=>({id:d.id,relation:'direct',key:'part',why:'공동체를 다루는 대목이에요.',evidence:d.context.body.slice(0,17)}))
   return {outcome:'show',request:q,accepted:[{...items[0],evidence:'편집자가 붙인 설명'},...items,items[0]]}
  },false,[],isolated?{label:'한 작품 안에서 비교',ids:new Set([pair[0].work])}:null)
  assert.deepEqual(Array.from(answer.cards,x=>x.id),pair.slice(0,one?1:2).map(x=>x.id))
  assert.equal(g.GUIDE_CHAT.groupCards(answer.cards).length,1)
 }finally{g.LAB_FIND=original}
}
async function audienceCheck(q,intent,h=[],audience=null){
 let pool=[]
 const out=await g.GUIDE_CHAT.respond(q,h,new AbortController().signal,()=>{},async (s,signal,deep)=>{
  if(!deep)return {...first,terms:['용서','경청','기도','하나님'],follow:!!h.length,evidence:q,...intent}
  const stage=checkStage(s)
  if(stage)return stage
  pool=JSON.parse(s.split('\n').at(-1)).후보
  return {action:'none',say:'확인된 자료가 없어요.'}
 },false,[],audience)
 return {out,pool}
}
;(async()=>{
 for(const isolated of [false,true])for(const one of [false,true])await withinWork(one,isolated)
 const allowed=new Set(['book-lewis-mere'])
 const adult=await audienceCheck('아이가 용서에 대해 물었어요. 부모인 제가 먼저 읽을 책을 원해요.',{who:'self',delivery:'adult'},[],{ids:allowed,label:'부모님께 전달'})
 assert(!adult.out.intent.child&&adult.out.intent.adultFirst&&adult.pool.some(x=>x.자료==='순전한 기독교'))
 const companion={delivery:'child',goal:'companion',who:'helper',medium:'any'}
 const help=await audienceCheck('아이가 친구와 다퉜다는데 제가 어떻게 도와주죠?',companion)
 assert(help.out.intent.adultFirst&&!help.out.intent.child)
 const mixed={reader:'아이와 배경을 이해하려는 보호자',delivery:'child',goal:'explore',who:'self',medium:'any'}
 const questionForAdult=await audienceCheck('아이가 친구 관계로 고민하고 있대요. 어떻게 이야기를 나눌까요?',mixed)
 assert(questionForAdult.out.intent.adultFirst&&!questionForAdult.out.intent.child)
 const requested=await audienceCheck('아이에게 직접 건넬 자료는 없을까요?',mixed)
 assert(requested.out.intent.child&&!requested.out.intent.adultFirst)
 const together=await audienceCheck('아이와 함께 볼 용서에 관한 영상이 있나요?',companion)
 assert(together.out.intent.child&&!together.out.intent.adultFirst)
 const minor=await audienceCheck('저는 중학생이에요. 고민하는 친구에게 어떤 말을 해요?',companion)
 assert(minor.out.intent.child&&!minor.out.intent.adultFirst)
 const h=[{q:'부모가 먼저 읽을 책',intent:adult.out.intent,calls:2,cards:[]}]
 for(const who of ['self','study','helper']){
  const child=await audienceCheck('이번엔 초등학교 2학년 아이가 혼자 직접 읽을 책을 찾아주세요.',{who,delivery:'adult'},h)
  assert(child.out.intent.child&&child.pool.length>0)
  assert(child.pool.every(x=>/초등/.test(x.독자)))
 }
 const selected=await audienceCheck('제가 먼저 읽을 책을 권해 주세요.',{delivery:'adult'},[],{ids:allowed,label:'초등 저학년',child:true})
 assert(selected.out.intent.child&&!selected.pool.length)
 const question='같은 생각을 강요하지 않고 질문하는 사람을 존중하는 책이 있을까요?'
 const topic=await audienceCheck(question,{goal:'unclear',terms:['의심','질문'],personal:true})
 assert.equal(topic.out.intent.goal,'explore')
 assert(topic.pool.length>0)
 const past=[{q:question,say:'두려워하시는군요.',intent:topic.out.intent,cards:[],calls:2}]
 const change='이번에는 영상만 찾아주세요.'
 const carry='질문하는 사람을 존중'
 const continued=await audienceCheck(change,{medium:'video',carry},past)
 assert.equal(continued.out.intent.carry,carry)
 assert(continued.pool.length&&continued.pool.every(d=>d.매체!=='책'))
 assert.equal((await audienceCheck(change,{carry:past[0].say},past)).out.intent.carry,'')
 assert.equal((await audienceCheck(change,{carry,broader:true},past)).out.intent.carry,'')
 for(const n of [0,1,2,3])await recommendations(n)
 await recommendations(3,true)
 await recommendations(1,false,{label:'선생님이 먼저',ids:new Set(['book-lewis-pain'])})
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
 console.log('PASS expanded selection, source binding, current request and follow-up quotes')
})().catch(e=>{console.error(e.message.slice(0,220),e.stack.split('\n').find(x=>x.includes('selection-test')));process.exitCode=1})
