// No network, browser, credentials, or LLM needed.
"use strict";
const assert=require("node:assert/strict"),vm=require("node:vm"),fs=require("node:fs"),path=require("node:path");
const crypto=require("node:crypto"),{execFileSync}=require("node:child_process");
const root=path.resolve(__dirname,"../.."), source=f=>fs.readFileSync(path.join(root,f),"utf8");
const docs=execFileSync(process.execPath,[path.join(__dirname,"index-input.cjs")],{maxBuffer:64*1024*1024});
const idx=JSON.parse(source("guide-model/index.json"));
assert.equal(crypto.createHash("sha256").update(docs).digest("hex"),idx.catalog,"자료 색인을 갱신하세요");
assert.deepEqual(idx.ids,JSON.parse(docs).map(d=>d.id));
// Keep recommendation limits out of retrieval. They belong only in the selection prompt.
{
  const c=vm.createContext({window:{}});
  vm.runInContext(source("ask-search-info.js"),c);
  const info=c.window.ASK_SEARCH_INFO;
  const ids=new Set(idx.ids);
  const html=source("library.html");
  assert.ok(html.indexOf('src="ask-search-info.js')>=0 && html.indexOf('src="ask-search-info.js')<html.indexOf('const guideInfo ='));
  for (const {id,text} of JSON.parse(docs)){
    const row=info.entries[id];
    assert.ok(row?.length===3 && row.every(v=>typeof v==="string" && v.trim()),id+": 주제·상황·범위를 확인하세요");
    const [topic,scene,limit]=row;
    if(info.active(id)){
      const expected=[topic,scene,info.examples[id]].filter(Boolean).join(" · ");
      assert.equal(info.positive(id),expected,id);
      assert.ok(text.endsWith(expected) && !info.positive(id).includes(limit),id);
      if(info.examples[id]) assert.ok(info.cue(id).includes(info.examples[id]),id);
      assert.ok(info.cue(id).includes(limit),id);
    }else{
      assert.equal(info.positive(id),"");assert.equal(info.cue(id),"");
      assert.ok(!text.includes(scene),id);
    }
  }
  for(const id of ["org-kacr","org-ofc"])assert.ok(!ids.has(id)&&!info.active(id),id);
  for(const id of ["org-cult","media-hd"])assert.ok(!info.active(id),id);
  assert.equal(info.positive("unknown"),"");
  assert.equal(info.cue("unknown"),"");
}
const binary=fs.readFileSync(path.join(root,"guide-model/vectors-"+idx.sha256.slice(0,14)+".bin"));
assert.equal(binary.length,idx.ids.length*384*4);
assert.equal(crypto.createHash("sha256").update(binary).digest("hex"),idx.sha256);
const model=crypto.createHash("sha256");
for(let i=0;i<8;i++)model.update(fs.readFileSync(path.join(root,"guide-model/e5-q8-v1/part"+i+".bin")));
assert.equal(model.digest("hex"),"f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193");
async function test(){
  const saved=new Map();
  const fake={localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},caches:{delete:async k=>{assert.equal(k,"cc-guide-e5-q8-v1");return true}}};
  const stubs=[],later=new Map();
  class Worker {
    constructor(){stubs.push(this)}
    postMessage(msg){
      if(msg.type==='init'){
        this.download=msg.download;
        this.onmessage({data:{type:'ready',count:msg.ids.length}});
      }else later.set(msg.seq,()=>this.onmessage?.({data:{type:'rank',seq:msg.seq,ids:['b','a']}}));
    }
    terminate(){this.dead=true}
  }
  const ctx={window:fake,document:{baseURI:"https://example.org/"},crypto:crypto.webcrypto,Worker,TextEncoder,URL,URLSearchParams,location:{protocol:'https:',search:''},navigator:{connection:{}},setTimeout,clearTimeout};
  Object.assign(fake,{crypto:ctx.crypto,Worker});
  vm.runInNewContext(source("ask-hybrid.js"),ctx);
  const {fuse,create}=fake.ASK_HYBRID;
  const a=Array.from({length:100},(_,i)=>"id"+i),b=a.slice().reverse();
  assert.equal(fuse(a,b,true)[0],a[0]);
  assert.deepEqual([...fuse(a,null)],a);
  const clean=fuse(a,['other',...b,...b]);
  assert.equal(clean.length,a.length);
  assert.equal(new Set(clean).size,a.length);
  assert.ok(clean.includes(a[0])&&!clean.includes("other"));
  for(const [search,protocol,connection] of [['?hybrid=0','https:',{}],['','https:',{saveData:true}],['','http:',{effectiveType:"3g"}],['','file:',{}],['','https:',{type:"cellular"}]]){
    Object.assign(ctx.location,{search,protocol});ctx.navigator.connection=connection;
    const h=create(()=>[]);
    assert.equal(await h.rank("test"),null);
    assert.equal(await h.warm(),false);
    assert.equal(stubs.length,0);
  }
  ctx.navigator.connection={};
  const h=create(()=>[{id:'a'},{id:'b'}]);
  ctx.location.search="?hybrid=1";
  const make=()=>create(()=>[{id:"a"},{id:"b"}]);
  const byLink=make();
  assert.equal(await byLink.warm(),false);
  assert.equal(await byLink.rank("주소만으로 받지 않음"),null);
  assert.equal(stubs.length,0);
  assert.ok(await h.download());
  assert.equal(stubs[0].download,true);
  const abort=new AbortController();
  const old=h.rank("이전",abort.signal);
  const current=h.rank("현재");
  await new Promise(r=>setImmediate(r));abort.abort();later.get(2)();later.get(1)();
  assert.equal(await old,null);
  assert.deepEqual(await current,['b','a']);
  assert.equal(h.completed,1);
  assert.equal(await h.rank("시간 초과"),null);
  stubs[0].onmessage({data:{type:"failed",reason:"catalog"}});
  assert.ok(stubs[0].dead);
  assert.equal(await h.rank("색인 변경"),null);
  const cached=make();
  assert.ok(await cached.warm());
  assert.equal(stubs.at(-1).download,false);
  stubs.at(-1).onmessage({data:{type:'failed',reason:'missing'}});
  assert.equal(await make().warm(),false);
  const retry=make();
  assert.ok(await retry.download());
  assert.equal(stubs.at(-1).download,true);
  await retry.remove();
  assert.equal(await make().warm(),false);
  const cancel=make(),n=stubs.length;
  const pending=cancel.download();
  cancel.pause();
  assert.equal(await pending,false);
  await new Promise(r=>setImmediate(r));
  assert.equal(stubs.length,n);
  const t={};vm.runInNewContext(source("ask-thread.js"),{window:t});
  const video={id:"v",kind:"영상",seconds:442,title:"예시",age:"중학생"};
  const timeNote=t.ASK_THREAD.playbackNote({duration:"6분",full:true},{...video,seconds:358},"한 절씩 멈춰 가며 보기 좋아요.");
  assert.match(timeNote,/2초 남아요/);assert.doesNotMatch(timeNote,/보기 좋아요/);
  const prev={goal:"대화",subject:"예시",focus:"v"},turn={related:true,state:{...prev,duration:"8분"}};
  const ask=(q)=>t.ASK_THREAD.discussionTime(q,turn,prev,video);
  assert.match(ask("시간표를 보니 8분까지 쓸 수 있네요."),/38초/);
  assert.equal(ask("다른 영상도 8분 안에 있나요?"),"");
  turn.state.duration="6분";assert.equal(ask("6분이에요."),"");
  console.log("PASS",idx.ids.length,"documents, model hash, fusion, opt-out, data, abort, timeout, stale reply, fallback, lesson timing");
}
test().catch(e=>{console.error(e);process.exitCode=1});
