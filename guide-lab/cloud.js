// 설치 없이 뜻으로 찾기. 질문과 벡터는 저장하지 않는다.
// 2026-12-23 지훈님 요청(18:42 'BEG를 깔고, KURE를 설치하는 과정 자체를 힘들어하거나, 불편해 하시는 분들이 있을 겁니다 … 휴대폰에서도 비교적 빠른 답변이 가능하게끔') —
// KURE(389MB)를 받지 않은 분도 질문의 뜻으로 자료를 찾는다. 검색 문장을 숫자로 바꾸는 일만 사이트 중계 서버(worker.js의 ?embed)의 Cloudflare Workers AI가 맡고,
// 자료 쪽 숫자는 미리 만들어 둔 파일(약 3MB)로 받아 이 기기에서 견준다. 견주는 계산은 문장 여덟 개에 0.04초(지훈님 PC)라 휴대폰에도 부담이 없다.
// 두 모델(bge-m3 · embeddinggemma-2)의 점수를 더한다. 교사 질문 53개로 견주니 하나씩 쓰면 KURE보다 낮고(0.61 · 0.62), 더하면 KURE와 같았다(0.69 · 0.69).
// 2026-12-23 지훈님 요청(20:12 '답변 자체는 약간 오류도 있어보이고, 좀 애매하긴 하네요') — 요지가 한 줄뿐인 대목은 뜻이 드러나지 않아 뒤로 밀렸다(교회에 실망했다는 질문에 '교회의 불의'가 87번째).
// 꼬리표와 편집자의 제안까지 넣은 줄을 하나 더 두고, 둘 가운데 나은 점수를 쓴다(같은 질문에서 1번째). 덧붙인 줄은 rows()의 셋째 값만큼 점수를 깎는다. 찾을 때만 쓰고 설명의 근거로는 쓰지 않는다.
// 자료가 바뀌면 바뀐 줄만 빠지고 나머지는 그대로 찾는다. 숫자 파일은 tools/guide-cloud/build.js로 다시 만든다.
(self=>{
'use strict';
const root=new URL('guide-model/cloud-2/',self.document?.baseURI||self.location.href);
const print=text=>{let h=0x811c9dc5;for(let i=0;i<text.length;i++)h=Math.imul(h^text.charCodeAt(i),0x01000193);return h>>>0};
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
let store; // 화면과 백그라운드 작업자가 저마다 한 번만 읽는다.
async function read(){
 const get=async name=>{const r=await self.fetch(new URL(name,root),{credentials:'omit'});if(!r.ok)throw Error('vectors');return r};
 const index=await(await get('index.json?v=1')).json();
 const data=await(await get(index.file)).arrayBuffer();
 if(data.byteLength!==index.bytes)throw Error('vectors');
 if(self.crypto?.subtle){
  const sum=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
  if(Array.from(sum,b=>b.toString(16).padStart(2,'0')).join('')!==index.sha256)throw Error('vectors');
 }
 const works=index.works.length,count=works+index.rows,bytes=new Uint8Array(data);
 let at=index.rows*4;
 const models=index.models.map(([name,dim])=>{
  const rows=new Int8Array(count*dim),norm=new Float32Array(count);
  rows.set(new Int8Array(data,at,works*dim));at+=works*dim; // 작품 줄은 한 칸에 8비트
  for(let i=works*dim;i<rows.length;i+=2){const b=bytes[at++];rows[i]=(b&15)-8;rows[i+1]=(b>>4)-8} // 대목 줄은 4비트
  for(let i=0,p=0;i<count;i++){let s=0;for(let k=0;k<dim;k++,p++)s+=rows[p]*rows[p];norm[i]=Math.sqrt(s)||1}
  return {name,dim,rows,norm};
 });
 return {works:index.works,prints:new Uint32Array(data,0,index.rows),count,plain:count-(index.extra||0),models};
}
const load=()=>store||=read().catch(e=>{store=null;throw e});

self.createGuideCloud=({endpoint,rows,fetch=(...args)=>self.fetch(...args)})=>{
 let until=0,names;
 const cache=new Map();
 const enabled=()=>!!endpoint&&Date.now()>=until;
 const rest=seconds=>{until=Math.max(until,Date.now()+seconds*1000)}; // 막혔을 때는 잠시 기본 검색만 쓴다.
 // 자료 글의 지문으로 지금 목록의 번호를 찾는다. 글이 바뀐 대목은 짝이 없어 빠진다.
 function lookup(data){
  if(names)return names;
  const now=new Map();
  for(const [id,text,less=0] of rows()){const p=print(text);if(!now.has(p))now.set(p,[]);now.get(p).push([id,less])}
  return names=Array.from(data.prints,p=>now.get(p)||[]);
 }
 async function embed(model,texts,signal){
  const need=[...new Set(texts)].filter(t=>!cache.has(model+t));
  for(let a=0;a<need.length;a+=32){
   const part=need.slice(a,a+32);
   for(let retry=0;;retry++){
    let status=0,late=false;
    const ctrl=new AbortController(),stop=()=>ctrl.abort(signal?.reason),timer=setTimeout(()=>{late=true;ctrl.abort()},8000); // 답이 늦으면 기다리지 않고 기본 검색으로 넘어간다.
    signal?.addEventListener('abort',stop,{once:true});
    try{
     signal?.throwIfAborted();
     const r=await fetch(endpoint+'?embed',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',redirect:'error',cache:'no-store',signal:ctrl.signal,
      body:JSON.stringify({model,texts:part,query:true})});
     status=r.status;
     const d=await r.json();
     if(status===429)rest(Math.min(3600,Number(d.retry_after)||60));
     if(status===503)rest(1800); // 중계 서버에 Workers AI가 연결되어 있지 않다.
     if(!r.ok||d.n!==part.length)throw Error('embed');
     const raw=atob(d.data),all=new Int8Array(raw.length);
     for(let i=0;i<raw.length;i++)all[i]=raw.charCodeAt(i);
     part.forEach((t,n)=>cache.set(model+t,all.slice(n*d.dim,(n+1)*d.dim)));
     break;
    }catch(e){
     signal?.throwIfAborted();
     if(retry||late||status===429||status===503||status===400)throw e;
     await wait(400);
    }finally{clearTimeout(timer);signal?.removeEventListener('abort',stop)}
   }
  }
  const found=texts.map(t=>cache.get(model+t));
  while(cache.size>120)cache.delete(cache.keys().next().value);
  return found;
 }
 // 글마다 자료 전체와 얼마나 가까운지. 모델마다 점수의 폭이 달라 작품 줄과 대목 줄에서 각각 고르게 맞춘 뒤 더한다.
 async function scores(texts,signal){
  if(!enabled()||!texts.length)return null;
  texts=texts.map(t=>String(t).trim().slice(0,900)||'자료');
  const known=load();known.catch(()=>{});
  const sent=await Promise.allSettled(['m3','gemma'].map(name=>embed(name,texts,signal)));
  signal?.throwIfAborted();
  let data;
  try{data=await Promise.race([known,wait(6000)])}catch{rest(300);return null}
  if(!data)return null; // 느린 연결에서 파일을 아직 받는 중이면 이번 질문은 기본 검색으로 찾는다.
  const usable=data.models.map(m=>[m,sent[['m3','gemma'].indexOf(m.name)]?.value]).filter(([m,v])=>v?.every(q=>q?.length===m.dim));
  if(!usable.length){rest(60);return null}
  const W=data.works.length,N=data.count;
  const list=texts.map((_,t)=>{
   const total=new Float32Array(N),one=new Float32Array(N);
   for(const [{dim,rows,norm},vectors] of usable){
    const q=vectors[t];
    for(let i=0,p=0;i<N;i++){let v=0;for(let k=0;k<dim;k++)v+=q[k]*rows[p++];one[i]=v/norm[i]}
    for(const [a,b,end] of [[0,W,W],[W,data.plain,N]]){ // 덧붙인 줄은 평균과 폭을 셈하는 데 넣지 않는다.
     let mean=0,spread=0;
     for(let i=a;i<b;i++)mean+=one[i];
     mean/=b-a||1;
     for(let i=a;i<b;i++)spread+=(one[i]-mean)**2;
     spread=Math.sqrt(spread/(b-a||1))||1;
     for(let i=a;i<end;i++)total[i]+=(one[i]-mean)/spread;
    }
   }
   return total;
  });
  return {data,list};
 }
 // 대목마다 가장 나은 줄의 점수
 function best(data,s){
  const W=data.works.length,top=new Map();
  lookup(data).forEach((found,i)=>{for(const [id,less] of found){const v=s[W+i]-less;if(!(top.get(id)>=v))top.set(id,v)}});
  return top;
 }
 return {
  enabled,rows,
  warm(){if(enabled())load().catch(()=>{})},
  // KURE와 같은 모양으로 돌려준다: 글마다 작품 순서와 대목 순서.
  async rankAll(texts,signal){
   const got=await scores(texts,signal);
   if(!got)return null;
   const {data,list}=got;
   return list.map(s=>({works:data.works.map((id,i)=>[id,s[i]]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),
    passages:[...best(data,s)].sort((a,b)=>b[1]-a[1]).map(x=>x[0])}));
  },
  // 후보 대목이 '찾는 일' 한 문장과 얼마나 가까운지. 숫자가 없는 대목은 null.
  async compare(text,candidates,signal){
   const got=await scores([text],signal);
   if(!got)return null;
   const top=best(got.data,got.list[0]);
   return candidates.map(id=>top.get(id)??null);
  }
 };
};
self.createGuideCloud.print=print;
if(typeof ServiceWorkerGlobalScope==='undefined'&&self.QP_SITE?.aiEndpoint)
 self.GUIDE_CLOUD=rows=>self.createGuideCloud({endpoint:self.QP_SITE.aiEndpoint,rows});
})(typeof window==='undefined'?globalThis:window);
