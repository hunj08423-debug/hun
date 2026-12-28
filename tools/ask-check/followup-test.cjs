// Run against actual candidate sets. Deliberately misroute the first model reply.
const vm=require('node:vm'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const site=path.resolve(__dirname,'../..'),g=vm.createContext({AbortController,URL,console})
g.window=g
const engine={preference:'off',status:'idle'}
g.ASK_HYBRID={createForIds:()=>engine}
for(const f of ['qp-guard','qp-care','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/uses','guide-lab/contexts','guide-lab/finder','guide-lab/guide','mere/reader']){
 vm.runInContext(fs.readFileSync(path.join(site,f+'.js'),'utf8'),g,{filename:f})
}
const check=require('./review-fixture.cjs')
const docs=g.GUIDE_CATALOG.docs, card=id=>docs.find(x=>x.id===id)
const book=card('p4_4'), other=card('p5_2'), second=card('mere_map'), film=card('p128_1')
async function ask(q,h=[],opts={},raw={}){
 let request,plan,calls=0
 const model=async input=>{
  assert(input.length<=15400)
  if(++calls===1){
   plan=input
   return {safety:'normal',subject:1,follow:false,broader:true,goal:'study',terms:['믿음','삶'],evidence:q,medium:'any',...raw}
  }
  const stage=check(input)
  if(stage)return stage
  request=JSON.parse(input.split('\n').at(-1))
  assert(request.후보,'Expected library search for '+q)
  return {action:'none',say:'확인하기 어려워요.'}
 }
 const answer=await g.MERE_READER.converse(q,h,new AbortController().signal,()=>{},{...opts,model})
 return {...answer,q,request,plan}
}
function only(a,type){
 assert(a.request?.후보.length>0,'Empty search for '+a.q)
 assert(a.request.후보.every(d=>(d.매체==='책')===(type==='book')),a.q)
 assert.equal(a.intent.medium,type,a.q)
}
;(async()=>{
 const first=await ask('믿음에 관해 나누는 모임을 준비할 책을 추천해 주세요.',[],{all:true},{medium:'book'})
 first.cards=[book,second]
 const a=await ask('이 책 말고 다른 책을 추천해주세요.',[first],{work:book.work},{omit:['책','이 책']})
 only(a,'book')
 assert(!a.plan.includes('지금 읽을 수 있는 자료와 메모 색인'))
 assert(a.intent.excludeWorks.includes(book.work)&&!a.intent.excludeAuthors.length)
 assert(!a.request.후보.some(d=>d.자료===book.workName))
 assert(a.request.사용자표현.원문목록.some(row=>row.원문===first.q))
 const b=await ask('두 번째 책 말고 다른 책을 찾아주세요.',[first])
 only(b,'book')
 assert.equal(b.intent.excludeWorks.join(','),second.work)
 const c=await ask('팀 켈러의 책 말고 다른 책을 추천해 주세요.',[first],{work:book.work},{omit:['팀 켈러 책']})
 only(c,'book')
 assert(c.intent.excludeAuthors.includes('팀켈러'))
 assert(!c.request.후보.some(d=>[book.workName,other.workName].includes(d.자료)))
 const general={...first,intent:{...first.intent,medium:'any',media:{required:'',excluded:[]}},cards:[book]}
 const another=await ask('팀 켈러의 책 말고 다른 걸 추천해 달라',[general],{work:book.work},{omit:['책']})
 assert(another.intent.follow&&another.intent.excludeAuthors.includes('팀켈러'))
 assert.equal(another.intent.medium,'any')
 assert(another.request.후보.some(x=>x.매체==='책'))
 assert(!another.request.후보.some(x=>[book.workName,other.workName].includes(x.자료)))
 const read=await ask('팀 켈러의 책은 이미 읽었어요. 다른 걸 부탁드릴게요.',[general])
 assert(read.intent.excludeWorks.includes(book.work)&&!read.intent.excludeAuthors.length)
 const change=await ask('책 말고 다른 걸 추천해 주세요.',[general],{work:book.work})
 assert(change.request.후보.length&&!change.request.후보.some(x=>x.매체==='책'))
 const d=await ask('처음에 믿음에 관해 물어봤는데 왜 이게 나오죠?',[first,c])
 only(d,'book')
 assert(d.intent.excludeAuthors.includes('팀켈러'))
 assert(d.intent.carry===first.q&&!d.request.후보.some(x=>x.자료===book.workName||x.자료===other.workName))
 const e=await ask('이제 팀 켈러도 괜찮아요. 책을 추천해 주세요.',[first,c,d],{all:true})
 assert.equal(e.intent.excludeAuthors.length,0)
 const fresh=await ask('완전히 다른 질문입니다. 부활절에 볼 영상을 찾아주세요.',[first,c,d],{all:true},{follow:true,medium:'video'})
 only(fresh,'video')
 assert(!fresh.intent.excludeAuthors.length&&!fresh.intent.follow&&!fresh.intent.carry)
 const v=await ask('어린이와 볼 한국어 10분 이하 영상을 추천해 주세요.',[],{all:true},{medium:'video'})
 v.cards=[film];v.work=film.work
 const w=await ask('이 영상 대신 다른 영상을 하나 더 찾아주세요.',[v],{work:film.work},{lenses:['이웃을 돌보는 사람','돌봄이 필요한 이의 입장']})
 only(w,'video')
 assert(w.intent.child&&w.intent.limits.lang&&w.intent.limits.duration)
 assert(!w.request.후보.some(x=>x.자료===film.workName))
 assert.equal(w.intent.lenses.length,2)
 const x=await ask('영상 말고 교사가 먼저 읽을 책으로요.',[v,w])
 only(x,'book')
 assert(!x.intent.child&&!x.intent.limits.duration&&!x.intent.limits.lang)
 const y=await ask('책 말고 영상으로 추천해주세요.',[first])
 only(y,'video')
 const z=await ask('같은 고민으로 다른 책을 찾아 주세요.',[first],{work:book.work},{goal:'other',subject:1})
 only(z,'book')
 assert.equal(z.intent.anchor,first.q)
 const byWriter=await ask('그분의 다른 책도 말고, 다른 저자가 쓴 책으로 부탁해요.',[first],{work:book.work},{medium:'book'})
 only(byWriter,'book')
 assert(byWriter.intent.excludeAuthors.includes('팀켈러'))
 assert(!byWriter.request.후보.some(x=>x.자료===book.workName||x.자료===other.workName))
 const byWork=await ask('처음 소개해 주신 편 대신 또 있나요? 제작자가 같아도 괜찮아요.',[v],{work:film.work},{medium:'video'})
 only(byWork,'video')
 assert(byWork.intent.excludeWorks.includes(film.work)&&!byWork.intent.excludeAuthors.length)
 assert(!byWork.request.후보.some(x=>x.자료===film.workName))
 console.log('PASS replacement, ordinal, author, correction, release, new topic, age, media changes, catalogue routing')
})().catch(e=>{console.error(e.stack);process.exitCode=1})
