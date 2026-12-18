// Runs on this device. Fetches only static assets from this site. No queries are cached.
import {unigram} from "./tokenize.mjs";
const base=new URL("./e5-q8-v1/",import.meta.url);
const digest=async a=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",a)),x=>x.toString(16).padStart(2,'0')).join('');
async function file(url) {
  const response=await fetch(url,{mode:"same-origin",redirect:"error"});
  if(!response.ok)throw Error("asset");
  return response;
}
// 먼저 파일별 크기와 해시를 대조하고 확인된 조각만 저장한다.
// 새 버전은 아래 목록과 캐시·선택 키를 함께 바꾼다.
const assets=[
  ["ort-wasm-simd-threaded.wasm",11210254,"71aef04959c5c1b6de461b6538e2058e306610034a85aad2742d0c7fd4533fe4"],
  ["part0.bin",16777216,"82781670492595966bd46f61a64aadd686db34bc63900c2af45db72184fbff5a"],
  ["part1.bin",16777216,"e59bd8455bd29e1929319291fcec139d2c7ceac8e3d7837d8563e6cb97b6aa34"],
  ["part2.bin",16777216,"ab3f8d619867ba1e9eef44f47267f0a76dba206044fcca6a8519df6c1650f82f"],
  ["part3.bin",16777216,"fd842780295ea7e72020fa9f2fb0e154b6dab6bb69d356fa488a20578de2885c"],
  ["part4.bin",16777216,"472d74a3b79463421ccfe5ec828d33339b900b0481f1cd111fb51b195684040f"],
  ["part5.bin",16777216,"9801431b66c5901ba3a3f37b33aa7c9238672e31262d894157cb11ec13ba6418"],
  ["part6.bin",16777216,"7e54f2dcb44e6825c86af81b30b15131b2cc6ba157540ac66d3675f8fc83a503"],
  ["part7.bin",867673,"b4f2dfeb74766902d5ea41ae8d2fe6070d8b4b21642fe7442c4024524dc9224a"],
  ["pieces.json",8763132,"d477c542bf9c987938301e332162f6dc022d7cce6cdd55a2346294d02c9e9118"]
];
let ort,encode,session,vectors,index,units,unitVectors;
async function matrix({ids,sha256}){
  if(!/^[0-9a-f]{64}$/.test(sha256)||!ids.length||new Set(ids).size!==ids.length)throw Error('index');
  const data=await (await file(new URL("./vectors-"+sha256.slice(0,14)+".bin",import.meta.url))).arrayBuffer();
  if(data.byteLength!==ids.length*384*4||await digest(data)!==sha256)throw Error('index');
  return new Float32Array(data);
}
async function init({signature,ids,download,cacheName,unit}){
  index=await (await file(new URL('./index.json?v='+signature,import.meta.url))).json();
  if(index.model!=='e5-q8-v1'||index.width!==384||index.catalog!==signature||JSON.stringify(index.ids)!==JSON.stringify(ids)||!/^[0-9a-f]{64}$/.test(index.sha256))throw Error("catalog");
  units=unit;
  [vectors,unitVectors]=await Promise.all([matrix(index),unit?matrix(unit):null]);
  let cache;
  try{cache=await caches.open(cacheName)}catch{}
  let cached=!!cache,loaded=0,last=-1;
  const total=assets.reduce((s,row)=>s+row[1],0);
  function advance(bytes){
    loaded+=bytes;
    const percent=Math.floor(loaded*100/total);
    if(percent!==last){
      last=percent;self.postMessage({type:"progress",loaded,total});
    }
  }
  async function asset([name,size,hash]){
    const url=new URL(name,base);
    let hit;
    try{hit=await cache?.match(url)}catch{}
    if(hit){
      try{
        const b=await hit.arrayBuffer();
        if(b.byteLength===size && await digest(b)===hash){
          advance(size);return new Uint8Array(b);
        }
      }catch{}
      try{await cache.delete(url)}catch{}
    }
    // 캐시가 비워졌더라도 ‘받기’를 누르기 전에는 자동 재다운로드하지 않는다.
    if(download!==true)throw Error("missing");
    const response=await file(url);
    const out=new Uint8Array(size),reader=response.body.getReader();
    let offset=0;
    while(true){
      const {value,done}=await reader.read();
      if(done)break;
      if(offset+value.length>size)throw Error('checksum');
      out.set(value,offset); offset+=value.length;
      advance(value.length);
    }
    if(offset!==size || await digest(out)!==hash)throw Error("checksum");
    if(cache)try{await cache.put(url,new Response(out))}catch{cached=false}
    return out;
  }
  const model=new Uint8Array(118308185);
  let block=0,wasm,vocab;
  const read=async()=>{
    while(block<assets.length){
      const entry=assets[block++],name=entry[0];
      const bytes=await asset(entry);
      if(name.endsWith(".wasm"))wasm=bytes;
      else if(name==="pieces.json")vocab=bytes;
      else model.set(bytes,Number(name.slice(4,-4))*16*1024*1024);
    }
  };
  await Promise.all([read(),read(),read()]);
  if(await digest(model)!=="f80102d3f2a1229f387d3c81909990d8945513e347b0eab049f7de3c6f98c193")throw Error('checksum');
  const voc=JSON.parse(new TextDecoder().decode(vocab));
  if(voc.length!==250002)throw Error("vocab");
  encode=unigram(voc);
  ort=await import("./e5-q8-v1/ort.wasm.min.mjs");
  ort.env.wasm.numThreads=1;
  ort.env.wasm.wasmPaths=base.href;
  ort.env.wasm.wasmBinary=wasm;
  ort.env.logLevel="error";
  session=await ort.InferenceSession.create(model,{executionProviders:["wasm"],graphOptimizationLevel:"all"});
  return cached;
}
async function rank(text){
  const ids=encode(text),len=ids.length;
  const tensor=arr=>new ort.Tensor('int64',BigInt64Array.from(arr,x=>BigInt(x)),[1,len]);
  const output=await session.run({input_ids:tensor(ids),attention_mask:tensor(ids.map(()=>1)),token_type_ids:tensor(ids.map(()=>0))});
  const hidden=output[session.outputNames[0]].data,query=new Float32Array(384);
  if(hidden.length!==len*384)throw Error('dimension');
  for(let i=0;i<hidden.length;i++)query[i%384]+=hidden[i];
  const norm=Math.hypot(...query);
  if(!norm||!Number.isFinite(norm))throw Error('norm');
  for(let j=0;j<384;j++)query[j]/=norm;
  return {ids:order(index.ids,vectors,query),passages:units?order(units.ids,unitVectors,query):undefined};
}
function order(ids,table,query){
  return ids.map((id,i)=>{
    let cos=0;
    for(let j=0;j<384;j++)cos+=table[i*384+j]*query[j];
    return [id,cos];
  }).sort((a,b)=>b[1]-a[1]).map(pair=>pair[0]);
}
self.onmessage=async({data})=>{
  try {
    if(data.type==='init'){
      const cached=await init(data);
      self.postMessage({type:'ready',cached,count:index.ids.length,units:units?.ids.length});
    }else if(data.type==='query' && typeof data.text==='string'){
      self.postMessage({type:'rank',seq:data.seq,...await rank(data.text.slice(0,750))});
    }
  }catch(e){self.postMessage({type:'failed',reason:e.message?.slice(0,120)||"worker"});}
};
