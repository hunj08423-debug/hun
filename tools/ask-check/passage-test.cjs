// 자료와 대목 색인이 어긋나면 배포 전에 감지한다. 외부 통신 없음.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const root=path.resolve(__dirname,'../..')
global.window=global
for(const name of ['guide-lab/catalog','mere/book','guide-lab/reviews','guide-lab/registry','guide-lab/passages','guide-lab/enrich','guide-lab/uses','guide-lab/contexts','guide-lab/finder'])require(path.join(root,name+'.js'))
const {records}=GUIDE_LIBRARY,{docs,base}=GUIDE_CATALOG,{entries,sha256,catalog}=GUIDE_SEMANTIC
const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex')
assert.equal(digest(JSON.stringify(entries())),catalog)
assert.equal(new Set(docs.map(d=>d.id)).size,docs.length)
assert.equal(new Set([...records.values()].map(x=>x.id)).size,records.size)
for(const d of docs){
 const r=records.get(d.work)
 assert(r&&r.state==='기준 통과'&&base.includes(r.id)&&r.docs.includes(d))
 assert(d.context&&d.context.source)
 if(d.context.editorial)assert(!d.context.body.includes(d.context.editorial))
 assert(!d.hold&&r.notes.some(n=>n.id===d.noteId))
 if(d.heading&&d.kind!=='책')assert.equal(d.url,r.url)
}
const indexed=new Map(docs.map(d=>[d.id,d]))
for(const [work,targets,example,risk] of GUIDE_USES){
 for(const [id,heading] of targets){
  const d=indexed.get(id)
  assert(d&&records.get(d.work).id===work&&d.heading===heading)
  assert(d.context.use.includes(example)&&d.context.risk.includes(risk))
  assert(!d.context.body.includes(example)&&!d.context.body.includes(risk))
 }
}
const data=fs.readFileSync(path.join(root,'guide-model','vectors-'+sha256.slice(0,14)+'.bin'))
assert.equal(digest(data),sha256)
assert.equal(data.byteLength,docs.length*384*4)
const matrix=new Float32Array(data.buffer,data.byteOffset,data.byteLength/4)
for(let j=0;j<docs.length;j++)assert(Math.abs(1-Math.hypot(...matrix.subarray(j*384,j*384+384)))<.0001)
console.log('PASS',records.size,'works',docs.length,'indexed entries')
