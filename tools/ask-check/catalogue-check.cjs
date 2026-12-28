// node tools/ask-check/catalogue-check.cjs [--write]
// 자료가 바뀌면 --write로 내장 목록을 갱신하고 실행 파일의 캐시 버전도 확인한다.
'use strict'
const assert=require('node:assert/strict'),vm=require('node:vm')
const fs=require('node:fs'),path=require('node:path')
const file=f=>path.resolve(__dirname,'../..',f)
const read=f=>fs.readFileSync(file(f),'utf8')
const qp=read('qp-content.js'),page=read('library.html'),target='guide-lab/guide.js'
const begin=qp.indexOf('const YT ='),end=qp.indexOf('const SITS =')
assert(begin>=0&&end>begin)
const {RES,META,GUIDE}=vm.runInNewContext(qp.slice(begin,end)+'\n;({RES,META,GUIDE})')
function literal(key){
 const at=page.indexOf('const '+key+' ='),stop=page.indexOf('};',at)
 assert(at>=0&&stop>at,key)
 return vm.runInNewContext(page.slice(at,stop+2)+'\n;'+key)
}
const vid=literal('VID'),start=literal('ASK_START'),out={}
for(const [id,r] of Object.entries(RES)){
 if(META[id]?.fail)continue
 const seconds=vid[id]?.[0]??null
 if(seconds!==null)assert(Number.isInteger(seconds)&&seconds>0,id)
 const cost=GUIDE[id]?.need||(seconds?'무료':'')
 const age=META[id]?.f||''
 // 채널의 판본 표시는 더빙이나 자막의 확인 근거로 사용하지 않는다.
 const lang=/(한국어|우리말)/.test(r.by)&&seconds?'한국어판':''
 const marker=start[id]
 out[id]={seconds,cost,age,lang,tags:r.tags||[],example:marker&&seconds&&marker[1]>=0&&marker[1]<seconds?marker[0]:undefined}
}
assert(Object.values(out).some(x=>x.seconds&&x.lang&&x.example))
const src=read(target),pattern=/^const catalogue=(\{[^\r\n]*\});/gm
const found=[...src.matchAll(pattern)]
assert.equal(found.length,1)
const current=JSON.parse(found[0][1]),next=JSON.stringify(out)
const changed=[...new Set([...Object.keys(current),...Object.keys(out)])]
 .filter(id=>JSON.stringify(current[id])!==JSON.stringify(out[id]))
if(changed.length&&!process.argv.includes('--write')){
 throw Error('자료실과 검색 정보 불일치 '+changed.join(', ')+' — --write로 갱신 후 확인')
}
const built=src.replace(pattern,()=>'const catalogue='+next+';')
const g=vm.createContext({AbortController,URL,console})
g.window=g
g.ASK_HYBRID={createForIds:()=>({preference:'off',status:'idle'})}
for(const f of ['qp-guard','qp-care','ask-thread','guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/uses','guide-lab/contexts','guide-lab/finder']){
 vm.runInContext(read(f+'.js'),g,{filename:f})
}
vm.runInContext(built,g,{filename:target})
const {docs}=g.GUIDE_CATALOG,ids=new Set()
for(const d of docs){
 const id=d.workKey||g.GUIDE_LIBRARY.records.get(d.work)?.id
 const row=out[id]
 assert(row,'목록에 없는 대목 '+d.id+' ('+id+')')
 ids.add(id)
 const text=g.GUIDE_CHAT.verified(d)
 for(const v of [row.age,row.lang,row.cost])if(v)assert(text.includes(v),d.id+' '+v)
 if(row.seconds)assert(text.includes('전체 '),d.id+' 전체 길이')
}
if(changed.length)fs.writeFileSync(file(target),built)
console.log('PASS 목록',Object.keys(out).length,'대화 자료',ids.size,'색인',docs.length,'변경',changed.length)
