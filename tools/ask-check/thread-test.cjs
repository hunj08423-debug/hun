// node tools/ask-check/thread-test.cjs
// Uses the real catalogue and guard, with controlled interpretation outputs. No API calls.
const vm=require('node:vm'),path=require('node:path'),fs=require('node:fs'),assert=require('node:assert/strict')
const g=vm.createContext({AbortController,URL,URLSearchParams,console})
g.window=g
g.ASK_HYBRID={createForIds:()=>({preference:'off',status:'idle'})}
// Read site-only fixtures locally. Never copy the catalogue or reviews into the public tree.
const fixtureRoot=process.env.CC_READING_ROOT||path.join(require('node:os').homedir(),'ChristCulture-Private','migration-01')
const privateFiles=new Set(['guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/passages','guide-lab/uses','data/context'])
function readSource(f){
 if(!privateFiles.has(f)) return fs.readFileSync(path.join(__dirname,'../..',f+'.js'),'utf8')
 const inventory=path.join(fixtureRoot,'vault','visible.json')
 if(!fs.existsSync(inventory)) throw Error('Set CC_READING_ROOT to your private reading library to run this integration test.')
 const file=JSON.parse(fs.readFileSync(inventory,'utf8'))['n/'+f+'.js']
 assert.match(file,/^[0-9a-f]{40}\.js$/)
 const buf=fs.readFileSync(path.join(fixtureRoot,'vault','files',file))
 assert.equal(require('node:crypto').createHash('sha256').update(buf).digest('hex').slice(0,40),file.slice(0,40))
 return buf.toString('utf8')
}
for(const f of ['qp-guard','qp-care','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/uses','data/context','guide-lab/contexts','guide-lab/finder','guide-lab/thread','guide-lab/librarian','guide-lab/guide','mere/reader','mere/continuity']){
 const src=readSource(f)
 vm.runInContext(src.replace('window.GUIDE_CHAT={','window.GUIDE_CHAT={limits,normalize,contextPolicy,turnSignals,workFilters,permitted,'),g,{filename:f})
}
const c=g.GUIDE_CHAT,t=g.GUIDE_THREAD,doc=id=>g.GUIDE_CATALOG.docs.find(d=>d.id===id)
let h=[]
function turn(text,medium='any',ids=[],change={},subject=0){
 const local=t.mask(text),q=c.safe(local.q)
 if(t.fresh(q)){h=[];t.clear()}
 t.commit(local,false)
 const raw={safety:'normal',goal:'study',medium,follow:!!h.length,change,subject}
 const sig=c.turnSignals(q,h),i=c.normalize(raw,q,h,sig)
 c.contextPolicy(i,q,h)
 c.workFilters(i,q,h,[],sig)
 t.apply(i,raw,q,h,c.limits)
 const a=t.finish(q,h,{q,intent:i,cards:ids.map(doc),calls:1})
 h=[...h,a].slice(-4)
 return a
}
const a=turn('모임 이름은 느티나무입니다. 토요일 오전 모임에서 한국어로 볼 수 있는 무료 영상 한 편을 찾아 주세요. 십 분 이내여야 해요.','video',['p35_2'])
assert.equal(t.local(),'느티나무')
assert(!JSON.stringify(a).includes('느티나무'))
assert.equal(a.intent.limits.duration.seconds,600)
assert(a.intent.limits.free)
assert(!t.mask('느티나무 모임에서 다시 봐요').q.includes('느티나무'))
assert.equal(c.safe('이름이 여러 가지인 이유가 뭐죠?'),'이름이 여러 가지인 이유가 뭐죠?')
assert(!/김민수|010|test@/.test(c.safe('제 이름은 김민수예요. 010-1234-5678 test@example.org')))
assert(t.notice('모임 이름과 요일을 알려 주세요',a.memory).includes('느티나무'))
const b=turn('이번에는 팀 켈러의 책 말고 다른 책을 권해 주세요.','book',['p2_2'])
assert.equal(b.intent.medium,'book')
assert(!b.intent.limits.free&&!b.intent.limits.duration)
assert(b.memory.authors.includes('팀켈러')&&!c.permitted(doc('p5_7'),b.intent))
assert(c.permitted(doc('p2_2'),b.intent))
const more=turn('처음부터 추천하지 말아 달라고 했던 저자를 기억하시나요? 그 조건을 지키면서 다른 책을 하나 더 권해 주세요.','book',[],{excludeAuthor:'팀 켈러'})
assert(more.memory.authors.includes('팀켈러'))
assert(more.intent.excludeWorks.includes('book-lewis-pain'))
assert(!more.memory.works.includes('book-lewis-pain'))
const once=turn('이번 한 번만 루이스의 책도 제외하고 다른 작가를 원해요.','book',[],{excludeAuthor:'C. S. 루이스',once:true})
assert(!c.permitted(doc('p2_2'),once.intent))
assert(!once.memory.authors.includes('cs루이스'))
assert.equal(turn('모임 날짜는 토요일에서 목요일로 바뀌었어요.','book').memory.day,'목요일')
for(let n=0;n<6;n++)turn('같은 주제에 대한 다른 관점을 설명해 주세요.','book')
const v=turn('다시 영상으로 부탁해요.','video',['p56_3'])
assert.equal(v.intent.limits.duration.seconds,600)
assert(v.intent.limits.free)
assert.equal(v.memory.day,'목요일')
assert(v.memory.authors.includes('팀켈러'))
assert.equal(t.returning(h,'맨 처음 영상으로 돌아갈래요.').id,doc('p35_2').work)
assert.equal(t.returning(h,'처음 책으로 다시 돌아가죠.').id,doc('p2_2').work)
assert.equal(t.returning(h,'처음 영상 말고 다른 책을 다시 보죠.'),undefined)
assert(!t.fresh('영상 이야기는 여기까지 할게요. 다시 책으로 골라 주세요.'))
assert(t.fresh('이제는 앞의 모임과 전혀 다른 주제로 새 질문을 드리겠습니다.'))
const s=g.GUIDE_RECOVERY.snapshot([{turn:v,label:v.q}],null,false)
assert(!JSON.stringify(s).includes('느티나무'))
assert.equal(g.GUIDE_RECOVERY.unpack(s)[0].turn.memory.day,'목요일')
const x=turn('책을 추천하실 때 헤아려 본 슬픔은 앞으로 빼 주세요.','book')
assert(x.memory.works.includes('book-lewis-grief'))
assert(!c.permitted(doc('p1_4'),x.intent)&&c.permitted(doc('p2_2'),x.intent))
const y=turn('팀 켈러도 다시 포함해 주세요.','book',[],{includeAuthor:'팀 켈러'})
assert(!y.memory.authors.length&&y.memory.works.includes('book-lewis-grief'))
const z=turn('완전히 다른 주제입니다. 기도에 대한 영상 한 편을 찾습니다.','video',[],{excludeTitle:'없는 책',excludeAuthor:'없는 작가'})
assert(!z.memory.authors.length&&!z.memory.works.length&&!z.memory.day&&!z.memory.video.duration&&!t.local())
assert(c.localProtection('지금 스스로를 해치려 해요',[]))
console.log('PASS scoped conditions, temporary exclusion, correction, return after 10 turns, private alias, save and reset')
// The model cannot infer the group name from [모임명]. A local reminder
// and a grounded source paragraph may be shown together, never a second guess.
const a2={medium:'video',excludeAuthors:[],excludeWorks:[],excludedMedia:[]}
t.apply(a2,{medium:'video'},'질문',[],c.limits)
const clean=t.finish('모임 이름과 요일을 알려 주세요.',[],{intent:a2,cards:[],parts:[
 {kind:'talk',t:'모임 이름은 [이름] 적혀 있지 않아요.',r:[]},
 {kind:'record',t:'자료에서 확인한 내용이에요.',r:['about']}
]})
assert.equal(clean.parts.length,1)
assert.equal(clean.say,'자료에서 확인한 내용이에요.')
const item=t.details('길이와 대상만 확인해 주세요.',{discuss:doc('p35_2').work})
assert(item.say.includes('7분 22초')&&item.say.includes('초등 고학년'))
assert(!t.details('이 영상은 어떤 내용인가요?',{discuss:doc('p35_2').work}))
assert.equal(t.mask('모임명이 “푸른 나무”입니다.').name,'푸른 나무')
assert(!t.mask('모임 이름이 무엇이었죠?').name)
assert.equal(t.mask('모임 이름이 여러 가지예요.').q,'모임 이름이 여러 가지예요.')
const intro=t.mask('저희 둥근돌 모임에서 지난번에 이야기했던 책이 무엇이었죠?')
assert.equal(intro.name,'둥근돌')
assert(!intro.registerOnly)
assert(t.mask('모임 이름은 둥근돌입니다.').registerOnly)
assert(!t.mask('모임 이름은 둥근돌입니다. 다른 책을 추천해 주세요.').registerOnly)
assert(!intro.q.includes(intro.name))
assert.equal(t.mask('저희 청년부 모임에서 읽어요.').name,undefined)
assert(t.mask('모임 이름은 푸른 나무입니다.').uncertain)
assert(!t.alias('test@example.org')&&!t.alias('010-0000-0000'))
t.commit({name:t.alias('푸른 나무')})
assert.equal(t.mask('푸른나무와 푸 른 나 무').q,'[모임명]와 [모임명]')
assert.equal(t.separateName(c.safe('모임 이름이 뭐였죠?')),'')
assert.equal(t.separateName('처음에 말씀드린 모임 이름과 모이는 요일을 다시 알려 주시겠어요?'),'')
assert.equal(t.separateName('모임 이름을 알려 주시고 이 책도 설명해 주세요.'),'이 책도 설명해 주세요.')
assert.equal(t.separateName('모임 이름과 요일을 먼저 확인해 주세요. 이 책이 궁금해요.'),'이 책이 궁금해요.')
t.forgetName()
assert(!t.notice('모임 이름은요?',{}).includes('푸른 나무'))
const seen=[]
const worker={
 console,URL,AbortController,clearTimeout,setTimeout:(cb,ms)=>setTimeout(cb,ms).unref(),localStorage:{getItem:()=>'on'},
 location:{search:''},URLSearchParams,
 document:{getElementById:()=>({}),baseURI:'https://example.org/'},
 Worker:class {terminate(){}postMessage({id,q,docs}){seen.push([q,...docs]);this.onmessage({data:{id,scores:docs.map(t=>t.length)}})}}
}
worker.window=worker
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../guide-lab/bge.js'),'utf8'),worker)
;(async()=>{
 const api=worker.GUIDE_RERANK,signal=new AbortController().signal
 const video=doc('p35_2').work
 const mixed='모임 이름과 요일을 알려 주세요. 이 영상의 전체 길이와 대목이 몇 분부터 나오는지 알려 주세요.'
 const prior=[{q:'영상은 10분 이내로 정했어요.',calls:1,cards:[],memory:{day:'금요일',video:{duration:{seconds:600}}}}]
 const selected={safety:'normal',goal:'study',medium:'video',subject:1,follow:true,metadataOnly:true,read:[]}
 const inputs=[]
 const tiers=[]
 const model=async (input,signal,deep)=>{
  inputs.push(input)
  tiers.push(deep)
  if(inputs.length===1)return selected
  return {p:[{kind:'talk',t:'모임 이름은 몰라요. 4분 13초부터 보세요. 함께 살펴봐요.',r:[]}]}
 }
 t.commit({name:t.alias('소나무숲')})
 const result=await g.MERE_READER.converse(mixed,prior,signal,()=>{},{work:video,model})
 assert.equal(inputs.length,3)
 assert.equal(result.calls,inputs.length)
 assert.deepEqual(tiers,[true,false,true])
 const planned=[]
 const preselected=await g.MERE_READER.converse(mixed,prior,signal,()=>{},{work:video,model:async (input,signal,deep)=>{
  planned.push(deep)
  return planned.length===1?{...selected,read:['about']}:{p:[{kind:'talk',t:'함께 살펴봐요.',r:[]}]}
 }})
 assert.equal(preselected.calls,2)
 assert.deepEqual(planned,[true,true])
 assert(!inputs.some(input=>input.includes('소나무숲')||input.includes('모임 이름과 요일을 알려 주세요')))
 assert(t.notice(mixed,result.memory).includes('소나무숲'))
 assert(!JSON.stringify(result).includes('소나무숲'))
 assert.match(result.say,/전체 7분 22초/)
 assert.match(result.say,/10분 이내 조건에 맞아요/)
 assert.match(result.say,/재생 위치는 확인하지 못했어요/)
 assert.match(result.say,/함께 살펴봐요/)
 assert.doesNotMatch(result.say,/몰라요|4분|1:20/)
 const snap=g.GUIDE_RECOVERY.snapshot([{turn:{...result,q:mixed,localNotice:t.notice(mixed,result.memory)},label:mixed}],video,false)
 assert(!JSON.stringify(snap).includes('소나무숲'))
 assert(!g.GUIDE_RECOVERY.unpack(snap)[0].turn.localNotice)
 t.clear()
 const timed=g.GUIDE_CATALOG.docs.find(d=>d.source==='자막 기준'&&d.noteId!=='about'&&d.at)
 const pos='이 장면은 몇 분부터 나오나요?'
 const located=t.addVideoFacts(pos,{discuss:timed.work},{parts:[],refs:[timed.noteId]})
 assert(located.say.includes(timed.at)&&located.say.includes('자막'))
 assert(!t.addVideoFacts(pos,{discuss:timed.work},{parts:[],refs:['about']}).say.includes(timed.at))
 assert(!t.details(pos,{discuss:video,metadataOnly:true}))
 for(const strict of [true,false]){
  const prev=[{...prior[0],memory:{video:{duration:{seconds:442,strict}}}}]
  const answer=await g.MERE_READER.converse('이 영상 전체 길이가 7분 22초 맞나요?',prev,signal,()=>{},{work:video,model:async()=>selected})
  assert.equal(answer.calls,1)
  assert.equal(answer.memory.video.duration.strict,strict)
  assert(answer.say.includes(strict?'미만 조건에 맞지 않아요':'이내 조건에 맞아요'))
 }
 console.log('PASS local names, split requests, stored copies, duration limits and caption positions')
 const current=doc('p2_2')
 const previous=[{q:'고통에 관해 읽고 싶어요.',calls:2,intent:b.intent,memory:b.memory,cards:[current],work:current.work}]
 const choices=[{rec:g.GUIDE_LIBRARY.records.get(current.work),source:'현재 자료'}]
 const plan=(q,subject)=>c.respond(q,previous,signal,()=>{},async()=>({
  safety:'normal',goal:'study',subject,follow:true,medium:'book',read:[],change:{}
 }),false,choices)
 const stay=await plan('다른 책을 추천하지 말고 이 책에서 다루는 질문만 살펴 주세요.',1)
 assert.equal(stay.discuss,current.work)
 // Stop at the discovery boundary. Neither branch needs a paid request.
 g.GUIDE_LIBRARIAN=async({i})=>({intent:i,cards:[],decision:'search'})
 const next=await plan('제가 추천하지 말아 달라고 했던 저자를 기억하나요? 다른 책을 한 권 더 권해 주세요.',0)
 assert.equal(next.decision,'search')
 assert(next.intent.excludeAuthors.includes('팀켈러'))
 assert.deepEqual(Array.from(await api.rank('주제',['가','가','다른'],signal)),[1,1,2])
 assert.deepEqual(Array.from(await api.rank('주제',['다른','가'],signal)),[2,1])
 await api.rank('주제',['가','추가'],signal)
 await api.rank('새 주제',['가'],signal);api.reset();await api.rank('새 주제',['가'],signal)
 assert.deepEqual(seen,[['주제','가','다른'],['주제','추가'],['새 주제','가'],['새 주제','가']])
 console.log('PASS catalogue metadata, suppressed duplicate guesses and exact-pair BGE cache')
})().catch(err=>{console.error(err);process.exitCode=1})
