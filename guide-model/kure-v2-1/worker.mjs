// Same-origin, explicit download only. This version does not share E5 consent.
import meta from './manifest.mjs';
import {create} from './search.mjs';
import * as ort from '../e5-q8-v1/ort.wasm.min.mjs';
const base=new URL('./',import.meta.url),assets=meta.parts;
const digest=async a=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",a)),x=>x.toString(16).padStart(2,'0')).join('');
async function file(url) {
  const response=await fetch(url,{mode:"same-origin",redirect:"error"});
  if(!response.ok)throw Error("asset");
  return response;
}

let rank;
async function init({signature,ids,unit,download,cacheName}){
  if(signature!==meta.catalog||!unit||unit.catalog!==meta.units)throw Error('catalog');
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

  const files=new Map();
  let cursor=0;
  async function read(){
    while(cursor<assets.length){
      const item=assets[cursor++];
      files.set(item[0],await asset(item));
    }
  }
  await Promise.all([read(),read()]);
  ort.env.wasm.numThreads=1;
  ort.env.wasm.wasmPaths=new URL('../e5-q8-v1/',base).href;
  ort.env.wasm.wasmBinary=files.get(assets[0][0]);
  ort.env.logLevel='error';
  rank=await create(ort,files,meta,ids,unit);
  self.postMessage({type:'ready',cached,count:ids.length,units:unit.ids.length});
}
let queue=Promise.resolve();
self.onmessage=({data})=>{
  queue=queue.then(async()=>{
    if(data.type==='init')return init(data);
    if(data.type==='query'&&typeof data.text==='string'){
      self.postMessage({type:'rank',seq:data.seq,...await rank(data.text.slice(0,750))});
    }
  }).catch(e=>self.postMessage({type:'failed',reason:e.message?.slice(0,160)||'worker'}));
};
