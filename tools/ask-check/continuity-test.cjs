// No network or model required. Exercise the live storage and card projection code.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
let raw=null,now=1,timer,blocked=false
const doc={id:'s1',work:'w1',kind:'영상',url:'https://example.org/watch?a=1&t=7',context:{limit:'메모'}}
const ctx={
 window:{GUIDE_CATALOG:{docs:[doc]},GUIDE_LIBRARY:{records:new Map([['w1',{}]])}},
 Date:{now:()=>now},setTimeout:fn=>{timer=fn},clearTimeout:()=>{timer=null},
 sessionStorage:{
  getItem:()=>raw,removeItem:()=>{raw=null},
  setItem:(_,v)=>{if(blocked)throw Error('quota');raw=v}
 }
}
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../../mere/continuity.js'),'utf8'),ctx)
const {ttl,read,save,watch,erase,snapshot,unpack}=ctx.window.GUIDE_RECOVERY
const turn={q:'같이 볼까요?',mode:'B',audit:'private trace',intent:{audience:{ids:new Set(['a'])}},
 cards:[{...doc,whole:true,why:'함께 읽어요.',matchedFrom:'자료 소개'}]}
const rows=[{turn,label:turn.q,fresh:true}]
assert.equal(read(),null)
const personal=snapshot(rows,'w1',false)
assert.equal(raw,null)
const data={rows,work:'w1',all:false,pending:'다른 책도요?',until:now+ttl}
assert.equal(save(data),true)
assert(!raw.includes('private trace')&&!raw.includes('https://'))
assert.equal(read().pending,data.pending)
const tampered=read()
tampered.rows[0].turn.cards[0].url='javascript:invalid'
const restored=unpack(tampered)[0].turn
assert.equal(restored.cards[0].url,'https://example.org/watch?a=1')
assert.equal(restored.cards[0].noteId,'about')
assert(restored.intent.audience.ids.has('a'))
assert(turn.intent.audience.ids instanceof Set)
assert.equal(ttl,1800000)
let enabled
watch(v=>{enabled=!!v})
now+=ttl-1
assert(enabled&&read())
now++
timer()
assert(!enabled&&raw===null)
assert.equal(unpack(personal)[0].turn.q,turn.q)
data.until=now+ttl
save(data);erase();assert.equal(read(),null)
raw='{';assert.equal(read(),null);assert.equal(raw,null)
doc.hold=true;assert.throws(()=>unpack(personal))
blocked=true;assert.equal(save(data),false)
console.log('PASS tab expiry, interrupted query, manual snapshot, source links, revoked records and blocked storage')
