// node tools/lesson-room-check.cjs  (네트워크 없이 실행)
// 2026-12-27 Claude, 지훈 님 요청(12-25 11:24 공과책 한 쪽과 자료실 잇기)
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const at = file => path.join(__dirname,'..',file);
const source = ['references','room'].map(name=>fs.readFileSync(at('lesson/'+name+'.js'),'utf8')).join('\n');
const calls = [];
let online = true, room = [
  {id:'a-1',t:'규빗 자',w:'이집트',im:'a-1',ch:{'zec-005':[1,1]}},
  {id:'a-2',t:'글만 있는 자료',w:'예루살렘',im:'',ch:{}},
  {id:'a-3',t:'전차에 맨 말',w:'이집트',im:'a-3',ch:{'exo-014':[2,6,'','','']}},
  {id:'a-4',t:'먼저 읽을 자료',w:'바빌론',im:'../../x',ch:{}},
  {id:'n-1',t:'새 카드',w:'예루살렘',im:'n-1',q:['zec','스가랴 7장 5절','오십 년 동안에'],ch:{'zec-007':[1,0,1]}},
  {id:'n-2',t:'다른 장의 새 카드',w:'예루살렘',im:'',q:['zec','스가랴 14장 4절','감람산'],ch:{}}
];
const zec = {
  5:[[1,4,'날아가는 두루마리','두루마리가 날아가요.',[['a-2',0,0,'글'],['a-1',1,0,'자'],['gone',1,0,'내린 자료']]],[5,11,'에바 속의 여인','',[]]],
  6:[[1,8,'네 병거와 말들','병거가 나와요.',[['a-3',0,0,'말'],['a-1',0,0,'또 나온 자'],['a-4',0,1,'먼저']]],[9,15,'여호수아의 면류관','',[]]],
  7:[[1,14,'금식을 묻는 사람들','',[]]]
};
async function fetch(url,options){
  calls.push(url);
  if(!online) throw Error('offline');
  if(url==='https://christculture.net/stories/room/data.json'){
    assert.equal(options.credentials,'omit');
    assert.equal(options.referrerPolicy,'no-referrer');
    assert.equal(options.body,undefined);
    return {ok:true,json:async()=>JSON.parse(JSON.stringify(room))};
  }
  if(url==='lesson/room/seen.json?v=rm2')return {ok:true,json:async()=>['a-1','a-2','a-3','a-4']};
  assert.equal(url,'lesson/room/zec.json?v=rm2');
  return {ok:true,json:async()=>JSON.parse(JSON.stringify(zec))};
}
const load = () => vm.runInNewContext(source+'\n;({find:lessonRoom.find,parse,parseAll,refsLabel,joinRefs,scanRefs,books})',
  {fetch,AbortController,setTimeout,clearTimeout});
(async()=>{
  const {find,parseAll,refsLabel,joinRefs,scanRefs,books} = load();
  const see = async s => {const r=await find(parseAll(s));return r&&{near:r.near,scenes:r.scenes.map(x=>[x.title,...x.items.map(i=>i.id)].join(' ')),rest:r.rest.map(x=>x.title)}};
  const plain = x => JSON.parse(JSON.stringify(x));
  // 처음에 끊겨 있으면 조용히 null을 주고, 다시 이어지면 다시 받는다.
  online=false;assert.equal(await see('스가랴 5장'),null);online=true;
  // 꼭 맞는 것, 사진 있는 것이 먼저. 자료실에서 내린 자료는 사라진다.
  assert.deepEqual(plain(await see('스가랴 5장')),{near:false,scenes:['날아가는 두루마리 a-1 a-2'],rest:['에바 속의 여인']});
  // 두 장을 함께 찾으면 같은 자료는 가장 잘 맞는 장면에 한 번만 나온다.
  assert.deepEqual(plain(await see('스가랴 5·6장')),{near:false,scenes:['날아가는 두루마리 a-1 a-2','네 병거와 말들 a-3 a-4'],rest:['에바 속의 여인','여호수아의 면류관']});
  assert.deepEqual(plain((await see('스가랴 6:2~3')).scenes),['네 병거와 말들 a-3 a-1 a-4']);
  // 그 절에 없으면 같은 장의 다른 장면을 가깝다고 알려 준다.
  assert.deepEqual(plain(await see('스가랴 5:5~11')),{near:true,scenes:['날아가는 두루마리 a-1 a-2'],rest:['에바 속의 여인']});
  // 카본이 아직 안 본 새 카드는 그 절의 장면에, 선생님이 먼저 볼 자료로 놓인다. 두 번 찾아도 겹치지 않는다.
  assert.deepEqual(plain(await see('스가랴 7장')),{near:false,scenes:['금식을 묻는 사람들 n-1'],rest:[]});
  assert.deepEqual(plain(await see('스가랴 7장')).scenes,['금식을 묻는 사람들 n-1']);
  const n1=(await find(parseAll('스가랴 7장'))).scenes[0].items[0];
  assert.deepEqual([n1.first,n1.say],[1,'5절 “오십 년 동안에”']);
  assert.deepEqual(plain(await see('스가랴 8장')),{near:true,scenes:[],rest:[]});
  const r=await find(parseAll('스가랴 6장')),items=r.scenes[0].items;
  assert.equal(items.find(i=>i.id==='a-3').im,'https://christculture.net/stories/room/im/a-3.webp');
  assert.equal(items.find(i=>i.id==='a-4').im,'','이상한 사진 이름은 쓰지 않는다');
  assert.deepEqual(plain(r.more),[{label:'스가랴 6장',href:'https://christculture.net/stories/room/#zec-006'}]);
  assert.equal(calls.filter(u=>u.endsWith('data.json')).length,2,'자료실 목록은 한 번만 받는다(끊겼을 때 한 번 더)');
  // 한 쪽에 걸친 두 장
  assert.equal(refsLabel(parseAll('스가랴 5·6장')),'스가랴 5·6장');
  assert.equal(refsLabel(parseAll('시편 22·23편')),'시편 22·23편');
  assert.equal(refsLabel(parseAll('창 1~3장')),'창세기 1~3장');
  assert.equal(refsLabel(parseAll('눅 15:11-32')),'누가복음 15:11~32');
  for(const s of ['창세기 1~6장','스가랴 5·8장','그림 3장','스가랴'])assert.equal(parseAll(s),null,s);
  assert.equal(joinRefs([...scanRefs('1253 스가랴 5·6장')]),'스가랴 5·6장');
  assert.equal(joinRefs(['스가랴 5장','말라기 1장']),'');
  assert.equal(joinRefs(['스가랴 5:1~4','스가랴 6:1~8']),'');
  // 이은 표 66권
  let lines=0;
  const codes=source.match(/codes=\(([\s\S]+?)\)\.split/)[1].match(/[1-3a-z]{3}(?=[ '])/g);
  assert.equal(codes.length,66);
  books.forEach(([name,,last],n)=>{
    const doc=JSON.parse(fs.readFileSync(at('lesson/room/'+codes[n]+'.json'),'utf8'));
    assert.equal(Object.keys(doc).length,last,name);
    for(const scenes of Object.values(doc))for(const [a,b,title,line,items] of scenes){
      assert.ok(a>=1&&a<=b&&b<=176&&title&&!/[<>]/.test(title+line),name+title);
      for(const [id,sure,first,say] of items){
        assert.match(id,/^[a-z0-9][a-z0-9-]+$/);assert.ok(sure<2&&first<2&&say&&!/[<>]/.test(say),id);lines++;
      }
    }
  });
  assert.ok(JSON.parse(fs.readFileSync(at('lesson/room/seen.json'),'utf8')).length>2000);
  console.log('장면 고르기, 새 카드 놓기, 두 장 함께 찾기, 내린 자료 빼기, 재연결, 66권 '+lines+'줄 검사 통과');
})().catch(error=>{console.error(error);process.exit(1)});
