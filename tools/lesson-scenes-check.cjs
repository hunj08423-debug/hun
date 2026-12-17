// node tools/lesson-scenes-check.cjs  (네트워크 없이 실행)
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = ['references','scenes'].map(name=>
  fs.readFileSync(path.join(__dirname,'../lesson',name+'.js'),'utf8')
).join('\n');
let time = 0, calls = 0;
const chapters = {
  'AMO.4': { bookName:'아모스', state:'draft', scenes:[
    {vs:[1,3], title:'앞 장면'}, {vs:[4,5,6], title:'다음 장면'}
  ]},
  '1JN.1': { label:'요한일서 1장', scenes:[{ref:'1:1~2', title:'기존 형식'}] }
};
let online = true;
async function fetch(url,options){
  assert.equal(url,'https://christculture.net/bible/data/scenes/index.json');
  assert.equal(options.credentials,'omit');
  assert.equal(options.referrerPolicy,'no-referrer');
  assert.equal(options.body,undefined);
  calls++;
  if(!online) throw Error('offline');
  return {ok:true,json:async()=>JSON.parse(JSON.stringify({chapters}))};
}
const {find,parse,scanRefs} = vm.runInNewContext(source+'\n;({find:lessonScenes.find,parse,scanRefs})',
  {fetch,AbortController,setTimeout,clearTimeout,Date:{now:()=>time}});
const lookup = text => find(parse(text));
async function check(){
  const [ref] = scanRefs('1278\n아모스 4장\n2 주 여호와');
  assert.equal((await lookup(ref)).length,2);
  assert.equal((await lookup('암 4:3~4')).length,2);
  const [hit] = await lookup('아모스 4장 5절');
  assert.equal(hit.href,'https://christculture.net/bible/scenes/#AMO.4.2');
  assert.equal(hit.draft,true);
  assert.equal((await lookup('암 4:7')).length,0);
  assert.equal((await lookup('요일 1:1'))[0].title,'기존 형식');
  assert.equal(calls,1);
  chapters['AMO.4'].scenes.splice(0,1);
  chapters['AMO.4'].scenes[0].title='수정';
  chapters['AMO.5']={bookName:'아모스',scenes:[{vs:[2],title:'추가'}]};
  time+=61000;
  assert.equal((await lookup('암 4:2')).length,0);
  const [changed] = await lookup('암 4:6');
  assert.equal(changed.title,'수정');
  assert.ok(changed.href.endsWith('#AMO.4.1'));
  assert.equal((await lookup('암 5:2'))[0].title,'추가');
  delete chapters['AMO.4'];
  chapters['AMO.5'].state='private';
  time+=61000;
  online=false;
  assert.equal(await lookup('암 4장'),null);
  online=true;
  assert.equal((await lookup('암 4장')).length,0);
  assert.equal((await lookup('암 5장')).length,0);
  console.log('사진·직접 입력, 장면 범위, 추가·수정·삭제, 재연결 검사 통과');
}
check().catch(error=>{console.error(error);process.exitCode=1});
