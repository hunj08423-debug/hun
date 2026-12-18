// node tools/ask-check/build-usage.cjs <분석 디렉터리> [--write]
// 공개 요약과 출처 범위가 같은 항목만 연결한다. 분석 원본·검색 예문·내부 경로는 내보내지 않는다.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'../..'),dir=path.resolve(process.argv[2])
global.window=global
for(const f of ['guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich'])require(path.join(root,f+'.js'))
const read=file=>{
 const filename=path.resolve(dir,file)
 assert(filename.startsWith(dir+path.sep))
 return JSON.parse(fs.readFileSync(filename,'utf8').replace(/^\uFEFF/,''))
}
const entries=read('진행표.json').rows,docs=new Map(GUIDE_CATALOG.docs.map(d=>[d.id,d]))
const output=[],seen=new Set(),works=new Set()
function publicText(s){
 assert(typeof s==='string'&&s.length>0&&s.length<=180&&!/https?:|www\.|file:|localhost|[a-z]:\\|@|[<>\r\n]|\.(?:json|md|cjs)\b|\d{2,4}[- .]\d{3,4}[- .]\d{4}/i.test(s))
 return s.replace('E만으로','영어판만으로').replace('D의 보호 안내','자료실의 보호 안내').replace('D 역전 구간','시간 순서가 뒤집힌 구간')
}
for(const item of entries){
 if(item.status==='보류')continue
 const x=read(item.file)
 assert.equal(x.id,item.id)
 if(x.status==='보류')continue
 const valid=new Map()
 for(const [j,p] of x.passages.entries()){
  const d=docs.get('p'+item.no+'_'+j)
  if(!d)continue
  const i=p.length===5?1:2,rec=GUIDE_LIBRARY.records.get(d.work)
  assert(rec.state==='기준 통과'&&rec.id===x.id&&d.heading===p[i]&&d.guide===p[i+1]&&d.limit.includes(p[i+2]),'대목 재검토 필요 '+d.id)
  assert(!valid.has(p[0]));valid.set(p[0],d)
 }
 for(const b of x.B||[]){
  const targets=b.ids.map(id=>valid.get(id)).filter(Boolean)
  if(!targets.length)continue
  works.add(x.id)
  output.push([x.id,targets.map(d=>{seen.add(d.id);return [d.id,d.heading]}),publicText(b.intent),publicText(b.exclude)])
 }
}
assert(output.length)
const code='// 편집자가 기록한 활용 예와 주의 사항. 저자 발언이나 추천 조건으로 사용하지 않는다.\nwindow.GUIDE_USES=[\n'+output.map(row=>JSON.stringify(row)).join(',\n')+'\n];\n'
const file=path.join(root,'guide-lab','uses.js')
if(process.argv.includes('--write'))fs.writeFileSync(file,code)
else assert.equal(fs.readFileSync(file,'utf8').replace(/\r/g,'')===code,true,'기존 연결과 다릅니다.')
console.log(works.size,'works',seen.size,'notes',output.length,'use cases')
