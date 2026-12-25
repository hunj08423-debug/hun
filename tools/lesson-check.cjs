// node tools/lesson-check.cjs
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const {books,parse,scanRefs,refLabel,overview} = vm.runInNewContext(
  read('lesson/references.js') + '\n;({books,parse,scanRefs,refLabel,overview})'
);
const guides = new Map([...read('qp-content.js').matchAll(/"(bp-[\w-]+)":\s*\{\s*kind:\s*"영상",\s*title:\s*"([^"]+개요)"/g)]
  .map(m => ['library.html?res='+m[1],m[2]]));
assert.equal(books.length,66);
let chapters=0;
for(const [name,short,last] of books){
  assert.equal(parse(name+(last+1)+'장'),null);
  for(let ch=1;ch<=last;ch++){
    const label=name+' '+ch+(name==='시편'?'편':'장');
    const p=parse(label);
    assert.equal(refLabel(p),label);
    assert.equal(refLabel(parse(short+ch)),label);
    assert.deepEqual([...scanRefs('본문 · '+label)],[label]);
    assert.deepEqual([...scanRefs(short+ch+':1')],[name+' '+ch+':1']);
    const {title,href}=overview(p);
    assert.equal(guides.get(href),title,label);
    chapters++;
  }
}
assert.equal(chapters,1189);
assert.deepEqual([...scanRefs('1278\n\n아 모 스 4 장\n4 본문\n2 다음 줄')],['아모스 4장']);
assert.equal(overview(parse('암 4:1')).href,'library.html?res=bp-amos');
assert.deepEqual([...scanRefs('암 4:1–3, 아모스 4장 1절부터 3절까지 / 요 1:5')],['아모스 4:1~3','요한복음 1:5']);
assert.deepEqual([...scanRefs('요한복음 １：１～１４')],['요한복음 1:1~14']);
assert.deepEqual([...scanRefs('시편 23편 1절')],['시편 23:1']);
assert.deepEqual([...scanRefs('1278\n나합습\n학슥말\n4 사마리아의 산에\n2 주 여호와께서')],[]);
for(const s of ['아모스 0장','암 10장','요한복음 1:5~3','마 3:0','아모스 4:3~','누가복음 2:222~40','그림 3장']){
  assert.equal(parse(s),null);
  assert.deepEqual([...scanRefs(s)],[],s);
}
// 2026-12-25 지훈 님 요청(사진 인식), Claude: 두 장에 걸친 쪽머리, 글자가 빠진 책 이름, 절까지 적힌 글
assert.deepEqual([...scanRefs('1316 스가랴 5ㆍ6장')],['스가랴 5장','스가랴 6장']);
assert.deepEqual([...scanRefs('사무엘상 16-17장')],['사무엘상 16장','사무엘상 17장']);
assert.equal(scanRefs('스가 5ㆍ6장').guess,true);
assert.deepEqual([...scanRefs('아모스 4장 1절부터 3절까지')],['아모스 4:1~3']);
console.log('66권, 1189장, 개요 영상 연결과 장절 판독 검사 통과');