// node tools/ask-check/korean-test.cjs
// 한국어 영상에서 들은 말을 예전 메모에 잇는 일(guide-lab/korean.js)과, 그 뒤 찾기·답·대조가 어느 글을 쓰는지 지키는 시험. 지어낸 영상 한 편만 쓰고, AI를 부르지 않는다.
// 2026-12-28 지훈님 요청(10:53 '네, 하세요') — 영어판을 읽은 메모가 한국어 영상을 본 선생님께 영상의 말로 전해지지 않게 한다.
'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const root=path.resolve(__dirname,'../..'),signal=()=>new AbortController().signal,quiet=()=>{},plain=v=>JSON.parse(JSON.stringify(v))
const print=s=>{let v=2166136261;for(let i=0;i<s.length;i++)v=Math.imul(v^s.charCodeAt(i),16777619);return (v>>>0).toString(36)}
const bodies={p1_1:'E는 등대지기가 밤마다 기름을 아홉 통 날랐다고 말한다. 배들은 그 불빛을 보고 항구로 돌아온다. E는 유리창의 두께를 잰다.',
 p1_2:'E는 새벽마다 갈매기가 먼저 깬다고 말한다.',lit1_1:'문헌은 등대의 높이를 다룬다.',p2_1:'책은 등대지기의 편지를 싣는다.'}
// 낱말 찾기는 자료의 4분의 1 넘게 나오는 말을 단서로 치지 않으므로 상관없는 메모를 함께 넣는다.
for(const [k,w] of ['사과나무','돌다리','우체부','종이배','빗자루','눈사람','나침반','물레방아','연날리기','장독대'].entries())bodies['p3_'+k]=w+' 이야기를 한 쪽씩 적는다.'
// 작품 후보를 고르는 단계는 목록에 실제로 있는 열쇠만 보므로 영상에는 그 열쇠 하나를 빌려 쓴다.
const keys={v1:'bp-gen',b1:'tb1'}
const said='등대지기가 밤마다 기름을 날라 불을 지켰다고 한다. 폭풍이 와도 불을 끄지 않은 까닭은 돌아올 배가 있었기 때문이라고 말한다.'
function load(pack,lone=''){
 const g=vm.createContext({AbortController,AbortSignal,URL,URLSearchParams,console,fetch(){throw Error('시험은 밖으로 연결하지 않는다')}});g.window=g
 const doc=(id,work,kind,title)=>({id,noteId:id,edition:true,work,workKey:keys[work],workName:'지어낸 '+kind+' '+work,kind,author:'지은이',url:'https://example.invalid/watch?v='+work,title,heading:title,at:'',tags:'등대',summary:'등대를 소개한다.',fit:'',bound:'',guide:bodies[id],limit:'',role:'해설',source:'해설',comparison:id.startsWith('lit')||undefined,
  context:{body:bodies[id],location:false,source:'영어 대본과 관련 문헌 · E 같은 구간, JHN08 12 · 출처 약호 E=제작사 문서, U=example.invalid',voice:'영어 대본과 관련 문헌',reader:'어른',use:'',editorial:'',limit:'영어판 근거 · 한국어 시각 미확인. E의 통 수는 어림이다. 9:34에는 수가 없다.',risk:''}})
 const docs=[doc('p1_1','v1','영상','등대지기는 왜 불침번을 섰나?'),doc('p1_2','v1','영상','누가 먼저 깨나?'),doc('lit1_1','v1','영상','등대는 얼마나 높나?'),doc('p2_1','b1','책','편지에는 무엇이 있나?'),...Object.keys(bodies).filter(k=>k.startsWith('p3')).map(k=>doc(k,'b1','책',bodies[k].slice(0,8)))]
 const rec=(work,kind)=>({work,id:keys[work],name:'지어낸 '+kind+' '+work,title:'',author:'지은이',kind,state:'기준 통과',forWhom:'누구나',url:'https://example.invalid/watch?v='+work,scope:'예전 범위',rows:[],limits:[''],checks:[],docs:docs.filter(d=>d.work===work),
  notes:[{id:'about',title:'어떤 자료인가요?',body:'등대를 소개한다.',links:[]},...docs.filter(d=>d.work===work&&d.id!==lone).map(d=>({id:d.id,title:d.title,body:d.context.body,context:d.context,comparison:d.comparison,links:[]}))]})
 g.GUIDE_CATALOG={docs,links:[],base:Object.values(keys)};g.GUIDE_LIBRARY={records:new Map([['v1',rec('v1','영상')],['b1',rec('b1','책')]])}
 g.GUIDE_CLOUD=rows=>{g.rows=rows();return {enabled:()=>false,warm(){}}}
 if(pack!==undefined)g.GUIDE_KOREAN=pack
 for(const f of ['qp-guard','qp-care','ask-thread','guide-lab/korean','guide-lab/finder','guide-lab/thread','guide-lab/guide','mere/reader'])vm.runInContext(fs.readFileSync(path.join(root,f+'.js'),'utf8').replace('window.GUIDE_CHAT={','window.GUIDE_CHAT={nominate,'),g,{filename:f})
 return g
}
const row=(id='p1_1',more={})=>[id,more.match??print(bodies[id]),more.start??227,more.said??said,...(more.ask===undefined?[]:[more.ask])],pack=(...rows)=>({version:1,rows})
const doc=(g,id)=>g.GUIDE_CATALOG.docs.find(d=>d.id===id),note=(g,id)=>[...g.GUIDE_LIBRARY.records.values()].flatMap(r=>r.notes).find(n=>n.id===id)
let done=0
const test=async(name,f)=>{try{await f();done++}catch(e){console.error('실패 · '+name);throw e}}
;(async()=>{
 const old=load(),g=load(pack(row())),d=doc(g,'p1_1'),c=d.context
 await test('들은 말이 요지가 되고, 예전 메모와 출처는 따로 남는다',()=>{
  assert.equal(c.body,said);assert.equal(c.english,bodies.p1_1);assert(c.from.startsWith('영어 대본과'));assert.equal(c.source,'한국어 영상에서 들은 말')
  assert.equal(c.limit,'E의 통 수는 어림이다. 9:34에는 수가 없다.')
  assert.equal(note(g,'p1_1').context,c);assert(!('GUIDE_KOREAN' in g));assert.deepEqual(plain(g.GUIDE_HEARD),{works:1,notes:1})
  const rec=g.GUIDE_LIBRARY.records.get('v1');assert(/AI로 받아 적어/.test(rec.scope)&&/확인하지 못한 대목/.test(rec.scope))
  assert(!/확인하지 못한 대목/.test(load(pack(row(),row('p1_2'))).GUIDE_LIBRARY.records.get('v1').scope))
 })
 await test('재생 위치를 단다',()=>{
  assert.equal(d.at,'3:47');assert.equal(d.url,'https://example.invalid/watch?v=v1&t=227s');assert.equal(note(g,'p1_1').clock,'3:47');assert.equal(c.play,d.url)
  for(const [n,t] of [[0,'0:00'],[65,'1:05'],[3725,'1:02:05']])assert.equal(doc(load(pack(row('p1_1',{start:n}))),'p1_1').at,t)
  const a=g.GUIDE_THREAD.addVideoFacts('그 이야기는 몇 분부터 나와요?',{discuss:'v1'},{parts:[{t:'답',r:['p1_1'],kind:'record'}],refs:['p1_1']})
  assert(a.say.includes('3:47 ‘등대지기는 왜 불침번을 섰나?’')&&a.say.includes('몇 초쯤'))
  assert(g.GUIDE_THREAD.addVideoFacts('그 이야기는 몇 분부터 나와요?',{discuss:'v1'},{parts:[{t:'답',r:['p1_2'],kind:'record'}],refs:['p1_2']}).say.includes('확인하지 못했어요'))
 })
 await test('메모가 바뀌었거나 자료가 다르거나 모양이 어긋나면 예전 메모를 그대로 쓴다',()=>{
  const bad=[row('p1_1',{match:'zzz'}),row('lit1_1'),row('p2_1'),['p9_9','x',1,said],row('p1_1',{start:-1}),row('p1_1',{start:1.5}),row('p1_1',{said:'짧다'}),row('p1_1',{said:'가'.repeat(401)}),row('p1_1',{ask:''}),row('p1_1',{ask:3}),null]
  for(const r of bad){const x=load(pack(r));assert.deepEqual(plain(x.GUIDE_CATALOG.docs),plain(old.GUIDE_CATALOG.docs),JSON.stringify(r)?.slice(0,60));assert.equal(x.GUIDE_LIBRARY.records.get('v1').scope,'예전 범위')}
  // 메모 없이 목록에만 있는 대목이 있어도 화면이 멈추지 않는다.
  assert.deepEqual(plain(load(pack(row()),'p1_1').GUIDE_CATALOG.docs),plain(old.GUIDE_CATALOG.docs))
  for(const p of [undefined,null,{version:2,rows:[row()]},{version:1}])assert.deepEqual(plain(load(p).GUIDE_CATALOG.docs),plain(old.GUIDE_CATALOG.docs))
  assert.equal(doc(load(pack(row(),row('p1_1',{said:said+' 한 번 더.'}))),'p1_1').context.english,bodies.p1_1)
 })
 const fresh=load(pack(row('p1_1',{ask:'폭풍에도 불을 끄지 않은 까닭은?'})))
 await test('영상이 답하지 않는 제목은 새 제목으로 보인다',()=>{
  const x=doc(fresh,'p1_1');assert.equal(x.title,'폭풍에도 불을 끄지 않은 까닭은?');assert.equal(x.heading,x.title);assert.equal(note(fresh,'p1_1').title,x.title)
  assert.equal(d.title,'등대지기는 왜 불침번을 섰나?');assert.equal(note(g,'p1_1').title,d.title)
 })
 await test('찾기는 예전 제목과 메모로 한다',()=>{
  const find=(x,q)=>[plain(x.LAB_FIND(q,[],()=>true,9)),plain(x.GUIDE_CHAT.nominate({inquiry:q,terms:[]},()=>true).map(v=>[v.id,v.points]))]
  assert(old.rows.length>=4);const some=find(old,'갈매기는 언제 깨나요');assert(some[0].list.length&&some[1].length)
  for(const x of [g,fresh]){
   assert.deepEqual(plain(x.rows),plain(old.rows))
   for(const q of ['갈매기는 언제 깨나요','유리창 두께','등대지기는 왜 불침번을 섰나','폭풍이 와도 불을 끄지 않은 까닭'])assert.deepEqual(find(x,q),find(old,q),q)
  }
 })
 const ask=async(q,t,rows)=>{let asked='',seen='';const a=await g.MERE_READER.reader('v1').discuss(q,[],signal(),quiet,async input=>{
   if(input.includes('문장별 출처 대조')){seen=input;return {rows:rows||JSON.parse(input.slice(input.lastIndexOf('\n')+1)).문장.map(x=>[x[0],'I'])}}
   asked=input;return {p:[{t,r:['p1_1'],kind:'record',proof:'밤마다 기름을 날라 불을 지켰다고'}]}
  },['p1_1']);return {asked:asked.slice(asked.indexOf('{"자료기록"')),rules:asked.slice(0,asked.indexOf('{"자료기록"')),seen,say:a.say}}
 const right='영상은 등대지기가 밤마다 기름을 날라 불을 지켰다고 해요.'
 await test('답과 대조에는 들은 말을 건네고, 영어판 메모는 묻지 않았으면 건네지 않는다',async()=>{
  const a=await ask('등대지기는 왜 불을 끄지 않았나요?',right)
  for(const s of [a.asked,a.seen])assert(s.includes('돌아올 배가 있었기 때문')&&!/아홉 통|유리창|영어판메모|영어 대본|한국어 시각/.test(s))
  // 한계 글은 영어판을 두고 적은 것이다. 그렇게 읽어 주고, 묻지 않았으면 꺼내지 말라고 이른다.
  assert(a.asked.includes('요한복음 8장 12절')&&a.asked.includes('영어판의 통 수는 어림이다. 9장 34절에는 수가 없다.')&&a.seen.includes('영어판의 통 수는 어림이다. 9장 34절에는 수가 없다.')&&a.seen.includes('한국어 영상에서 들은 말'))
  assert(a.rules.includes('답에서 영어판 이야기를 꺼내지 않는다')&&!a.rules.includes('영어판메모'))
  assert.equal(a.say,right)
 })
 await test('언어판이나 출처를 물으면 영어판 메모를 갈라서 함께 건넨다',async()=>{
  const a=await ask('기름이 아홉 통이라는 말이 한국어 영상에도 나오나요?',right+' 아홉 통이라는 말은 한국어 영상에는 나오지 않고 영어판 해설에 있어요.',[[1,'F',1,'불을 지켰다고 한다'],[2,'F',1,'기름을 아홉 통']])
  assert(a.rules.includes('물은 말이 요지에 없으면')&&a.asked.includes('영어판의 통 수는 어림이다. 9장 34절에는 수가 없다.')&&a.asked.includes('"영어판메모":"영어판은 등대지기가')&&a.seen.includes('‘영어판메모’는')&&a.seen.includes('"영어판메모":"영어판은 등대지기가'))
  assert(a.say.includes('한국어 영상에는 나오지 않고'))
  // 영상이 한 말로 옮겼으면 근거로 받지 않는다.
  assert.equal((await ask('기름이 아홉 통이라는 말이 한국어 영상에도 나오나요?',right+' 영상은 기름이 아홉 통이라고 해요.',[[1,'F',1,'불을 지켰다고 한다'],[2,'F',1,'기름을 아홉 통']])).say,right)
 })
 await test('위치를 물었을 때 확인하지 못했다는 말과 시작 시각이 함께 나오지 않는다',async()=>{
  const a=await ask('등대지기가 불을 지킨 이야기는 몇 분부터 나와요?','몇 분부터 나오는지는 이 자료에서 확인하지 못했어요. 재생 위치는 화면 안내를 따라 찾아보시면 돼요. 화면에서 따로 안내하니 그쪽을 봐 주세요. '+right)
  assert.equal(a.say,right)
 })
 // 2026-12-28 지훈님 요청(10:53, 올리기 승인 13:51) — 올린 뒤 첫 화면에서 물어 보니, 시작 시각을 아는 대목도 하이쿠가 모른다며 답을 보류했다.
 await test('첫 화면에서 위치를 물으면 확인한 위치를 건네고, 그 자리의 카드를 보여 준다',async()=>{
  const find=async(q,demand)=>{const seen={},body=input=>JSON.parse(input.slice(input.lastIndexOf('\n{')+1))
   const model=async input=>{const note=k=>seen[k]=['"확인한위치":"3:47"','위치를 알려 달라는 필수조건을 채운다'].filter(t=>input.includes(t)).length
    if(input.includes('반환 형식 {'))return {subject:0,read:[],follow:false,broader:false,carry:'',reader:'어른',delivery:'general',task:'등대지기가 불을 지킨 이야기를 찾는다',concept:'등대지기',practice:'',angles:[],focus:{view:'',needs:[{from:1,aim:'등대지기가 불을 지킨 이야기'}],format:'',purpose:q,level:'verify'},demand,required:demand==='open'?'':'몇 분부터 나와요?',aspect:'',who:'study',goal:demand==='open'?'study':'locate',topic:'general',medium:'video',personal:false,safety:'normal',fact:'',evidence:'등대지기가 불을 지킨 이야기',need:'등대지기가 불을 지킨 이야기',terms:['등대지기','불'],answer:''}
    if(input.includes('두 번째 단계다')){note('고르기');return {action:'show',say:'',aspect:'',alternatives:[],picks:body(input).후보.filter(c=>/폭풍/.test(c.대목요지)).map(c=>({n:c.번호,part:true,why:'등대지기가 밤마다 불을 지킨 이야기예요.'})),basis:'확인'}}
    if(input.includes('대목별 읽을 이유 검사다'))return {ratings:body(input).대목.map(d=>[d.번호,/폭풍/.test(d.근거)?'main':'skip'])}
    if(input.includes('추천 직전 적합성을 새로 판단한다')){note('판단');const o=body(input).후보.find(c=>/폭풍/.test(c.근거.part));return {outcome:'show',request:'등대지기가 불을 지킨 이야기',aspect:'',accepted:[{id:o.대목ID,key:'part',evidence:o.근거.part.slice(0,20),relation:'direct',why:'등대지기가 밤마다 기름을 날라 불을 지켰다고 해요.',interpretation:'',application:''}]}}
    if(input.includes('최종 안내 점검이다')){note('점검');return {checks:[{need:1,support:[{card:1,source:'E1',role:'main',gain:''}],complete:true}]}}
    if(input.includes('문장별 출처 대조'))return {rows:JSON.parse(input.slice(input.lastIndexOf('\n')+1)).문장.map(x=>[x[0],'I'])}
    return {}}
   const a=await g.MERE_READER.converse(q,[],signal(),quiet,{work:null,all:false,model,audience:null});return {seen,cards:plain(a.cards.map(c=>c.at+' '+c.url.split('?')[1]))}}
  const a=await find('등대지기가 불을 지킨 이야기는 몇 분부터 나와요?','location')
  assert.deepEqual(a.cards,['3:47 v=v1&t=227s']);assert.deepEqual(a.seen,{고르기:2,판단:2,점검:2})
  const b=await find('등대지기가 불을 지킨 이야기를 들려주는 영상이 있나요?','open')
  assert.deepEqual(b.cards,['3:47 v=v1&t=227s']);assert.deepEqual(b.seen,{고르기:0,판단:0,점검:0})
 })
 await test('예전 제목이나 메모에만 있는 낱말로 물어도 그 대목을 펴 본다',async()=>{
  const opened=async(x,q)=>{let asked='';await x.MERE_READER.reader('v1').discuss(q,[],signal(),quiet,async input=>{
    if(input.includes('문장별 출처 대조'))return {rows:JSON.parse(input.slice(input.lastIndexOf('\n')+1)).문장.map(v=>[v[0],'I'])}
    if(!input.includes('{"자료기록"'))return {read:[]}
    asked=input;return {p:[{t:right,r:[asked.includes('"id":"p1_1"')?'p1_1':'about'],kind:'reading',proof:''}]}
   });return asked.slice(asked.indexOf('{"자료기록"')).includes('"id":"p1_1"')}
  assert(await opened(g,'항구와 유리창 이야기가 나오나요?'));assert(await opened(fresh,'불침번 이야기가 나오나요?'));assert(!await opened(g,'고래잡이 이야기가 나오나요?'))
 })
 console.log('PASS '+done+'가지')
})().catch(e=>{console.error((e.stack||e.message).slice(0,1500));process.exitCode=1})
