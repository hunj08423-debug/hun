// node tools/ask-check/reader-test.cjs. No network, model or external packages.
'use strict'
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const env=vm.createContext({URL,AbortController,ASK_HYBRID:{createForIds:()=>({status:'idle'})}})
env.window=env
for(const name of ['qp-guard','qp-care','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/uses','guide-lab/contexts','guide-lab/finder','guide-lab/guide']){
 let src=fs.readFileSync(path.join(__dirname,'../..',name+'.js'),'utf8')
 if(name==='guide-lab/guide')src=src.replace('window.GUIDE_CHAT={','window.GUIDE_CHAT={normalize,contextPolicy,permitted,finish,readingLabel,recheckIds,verifyFit,')
 vm.runInContext(src,env,{filename:name})
}
const g=env.GUIDE_CHAT,docs=env.GUIDE_CATALOG.docs
function parse(q,over={},history=[]){
 const i=g.normalize({reader:'어른',who:'helper',goal:'study',safety:'normal',delivery:'adult',...over},q,history)
 g.contextPolicy(i,q,history)
 return i
}
for(const age of ['초등학교 2학년','중학생','고등학생']){
 const i=parse(age+' 학생이 질문했는데 수업 전에 교사가 어떤 점을 살펴보면 좋을까요?')
 assert(i.adultFirst&&!i.child&&!i.age)
 assert(i.readerAge)
 const c=parse(age+' 학생과 같이 볼 자료를 추천해 주세요')
 assert(c.child&&c.age&&!c.adultFirst)
 const h=[{q:i.inquiry,cards:[],intent:i,calls:2}]
 const switched=parse('그럼 아이에게 직접 보여 줄 자료는요?',{follow:true,delivery:'child'},h)
 assert(switched.child&&switched.age===i.readerAge)
}
const helper=parse('중학생 아들이 묻는데 어떻게 대화를 시작할까요?',{delivery:'child'})
assert(helper.adultFirst&&!helper.child)
assert(parse('저는 중학생입니다. 다음 주에 혼자 읽을 책을 찾고 있어요.').child)
assert(parse('초등학교 3학년 아이와 읽을 그림책이 있을까요?').child)
assert(parse('고등학생 아들하고 볼 영상을 구해요.').child)
assert(parse('저는 중학생 딸이 있어요. 부모가 먼저 참고할 책이 있을까요?').adultFirst)
assert(parse('저는 고등학생인데 읽을 책을 찾습니다.').minorSelf)
const both=parse('초등학교 2학년과 함께 볼 자료와 교사용 자료를 각각 원해요.',{delivery:'both'})
assert(both.dual)
const separately=parse('아이와 함께 볼 자료와 교사용 자료를 한 편씩 찾아요.',{delivery:'both'})
assert(separately.dual&&!separately.oneWork)
assert(parse('중학생 딸과 볼 영상 한 편만 찾아요.',{delivery:'child'}).oneWork)
const adult=docs.find(d=>d.id==='p4_4')
assert(g.permitted(adult,helper))
assert.equal(g.readingLabel(both,adult),'어른이 먼저 볼 자료')
assert(!g.permitted(adult,parse('초등학교 2학년에게 보여 줄 자료를 찾습니다.')))
assert.equal(parse('글을 구합니다.',{goal:'browse',focus:{level:'browse'}}).goal,'explore')
assert.throws(()=>parse('책을 구합니다.',{goal:'browse',safety:'typo',focus:{level:'browse'}}))
// A family request may name the shared topic without repeating it in each audience clause.
const topic='중학생들과 용서와 화해를 이야기해 보려고 해요'
const question=topic+'. 함께 볼 자료와 어른이 먼저 읽을 자료를 각각 하나씩 부탁해요.'
const readers=parse(question,{delivery:'both',goal:'companion',evidence:topic})
assert(readers.dual&&!readers.oneWork)
const pair=['p112_5','p6_12'].map(id=>docs.find(d=>d.id===id))
const opts=pair.map(d=>({근거:{part:d.context.body}}))
const approved=pair.map((d,k)=>({id:d.id,key:'part',evidence:d.context.body.slice(0,16),relation:k?'applied':'direct',why:'근거를 확인했습니다.',application:'대화할 때 먼저 돌아볼 만합니다.'}))
function verify(changes={}){
 const i={...readers,focus:{요청수준:'explain',요청:[{구절:question}]},...changes}
 return Array.from(g.verifyFit({outcome:'show',request:question,accepted:approved},opts,pair,question,i,'',[]).cards,c=>c.readerLabel)
}
assert.deepEqual(verify(),['아이와 함께 볼 수 있음','어른이 먼저 볼 자료'])
assert.equal(verify({evidence:'원문에 등장하지 않은 표현입니다'}).length,1)
assert.equal(verify({personal:true}).length,1)
assert.equal(verify({demand:'exact'}).length,1)
const tag=q=>g.finish({intent:parse(q),cards:[]}).browse?.tag
assert.equal(tag('반 친구가 고민이 많아요.'),undefined)
assert.equal(tag('학교 과학 시간에 배운 내용과 성경이 달라요.'),'창조와 과학')
assert.equal(tag('성경 읽기 자료를 찾습니다.'),'성경 읽기')
const pick={action:'show',picks:[{n:1,why:'비교는 4분 32초부터 해요.'},{n:9,why:'2쪽'}]}
assert.deepEqual(Array.from(g.recheckIds(pick,[adult],[],helper)),[adult.id])
assert.equal(g.recheckIds(pick,[adult],[],parse('초등학교 2학년과 같이 볼 책')).length,0)
assert.equal(g.recheckIds(pick,[adult],[adult],helper).length,0)
assert.equal(parse('영상은 9분 안쪽이면 좋겠어요').limits.duration.soft,true)
assert.equal(parse('영상은 반드시 9분 이내').limits.duration.soft,false)
console.log('PASS preparation, child, change of reader, dual audience, related lists, recheck')
