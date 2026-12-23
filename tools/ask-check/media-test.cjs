// node tools/ask-check/media-test.cjs
// 질문에서 '책'과 '영상' 가운데 무엇을 찾는지 읽는 규칙(guide-lab/guide.js의 mediaPolicy)을 확인한다.
// 2026-12-23 지훈님 질문 '자료나 책들이 있나요? 영상도 좋고요'에서 책을 모두 빼던 잘못을 고치며 만들었다.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const src=fs.readFileSync(path.resolve(__dirname,'../../guide-lab/guide.js'),'utf8')
const cut=(a,b)=>{const s=src.indexOf(a),e=src.indexOf(b,s);assert(s>=0&&e>s,a);return src.slice(s,e)}
const mediaPolicy=new Function('window',[cut('const bookOrVideo=','\n'),
 'const norm=s=>String(s||"").toLowerCase().replace(/[^0-9a-z가-힣]/g,"")',
 cut('function endsWithAuthor','// 2026-12-23'),cut('function mediaPolicy','function preferredDoc'),'return mediaPolicy'].join('\n'))(
 {GUIDE_LIBRARY:{records:new Map([['x',{author:'팀 켈러'}]])}})
const read=(q,prev,state={exclude:[]})=>{const i={follow:!!prev,demand:'open',medium:'any'};mediaPolicy(i,q,prev&&{media:prev},state);return i.media}
// [질문, 꼭 그것만, 먼저 고를 쪽, 둘 다 좋다고 했는지]
for(const [q,required,preferred,open] of [
 ['추천해주실만한 자료나 책들이 있나요? 영상도 좋고요','','book',true],
 ['책 추천해 주세요. 영상도 괜찮아요','','book',true],
 ['영상도 돼요. 책 위주로 부탁해요','','book',true],
 ['자료 추천해 주세요. 영상도 좋아요','','',true],
 ['자료나 책이 있을까요?','','',true],
 ['책이나 영상 추천해 주세요','','',true],
 ['책이 없으면 영상도 좋아요','','book',true],
 ['영상이 좋지만 책도 괜찮아요','','video',true],
 ['책들이 있을까요?','book','',false],
 ['영상들을 보여 주세요','video','',false],
 ['영상도 보여 주세요','video','',false],
 ['책만 추천해 주세요','book','',false],
 ['책으로 추천해 주세요. 영상은 빼고요','book','',false],
 ['되도록 책으로 부탁드려요','','book',false],
 ['책 읽는 모임에서 쓸 자료를 찾아요','','',false],
 ['교회에 대한 책들을 읽었는데 더 답답해요','','',false],
 ['교회가 실망스러워요','','',false],
]){
 const m=read(q)
 assert.deepEqual([m.required,m.preferred,!!m.open],[required,preferred,open],q)
}
// 다음 질문에 책이나 영상 이야기가 없으면 앞의 바람을 그대로 잇는다. 빼 달라고 한 것은 다시 넣지 않는다.
assert.deepEqual(read('교회를 떠나고 싶은 게 아니에요',{required:'',preferred:'book',excluded:[],open:true}),{required:'',preferred:'book',excluded:[],open:true})
assert.equal(read('더 쉬운 것으로요',{required:'video',preferred:'',excluded:[]}).required,'video')
assert.equal(read('영상도 좋아요',{required:'book',preferred:'',excluded:[]}).required,'')
assert.deepEqual(read('책도 좋아요',{required:'',preferred:'',excluded:['video']}).excluded,['video'])
console.log('PASS 책·영상 읽기 · 여럿을 뜻하는 말 · ~도 좋다 · 이어지는 질문 · 빼 달라는 말')
