// The publisher's exact FP32 files. No rank request can start a model download.
import meta from './manifest.mjs';
import * as ort from '../e5-q8-v1/ort.wasm.min.mjs';
const base=new URL('./',import.meta.url);
const cacheName='guide-bge-ko-'+meta.url.split('/').at(-2);
const total=Object.values(meta.files).flat().reduce((s,[n])=>s+n,0);
const key=(name,n)=>new URL('stored/'+name+'/'+n,base).href;
const weights='model.safetensors',words='tokenizer.json',step=16777216;
const sha=async a=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',a)),x=>x.toString(16).padStart(2,'0')).join('');
let cache,header,offset,graph,encode,loaded=0;
async function chunk(name,n,install=false){
 const [size,hash]=meta.files[name][n],url=key(name,n);
 const cached=await cache.match(url);
 if(cached){
  const a=await cached.arrayBuffer();
  if(a.byteLength===size&&await sha(a)===hash)return a;
  await cache.delete(url);
 }
 if(!install)throw Error('missing');
 const start=n*step;
 const r=await fetch(meta.url+name,{headers:{Range:'bytes='+start+'-'+(start+size-1)},credentials:'omit',referrerPolicy:'no-referrer'});
 if(r.status!==206)throw Error('range');
 const a=await r.arrayBuffer();
 if(a.byteLength!==size||await sha(a)!==hash)throw Error('checksum');
 await cache.put(url,new Response(a));
 return a;
}
async function install(){
 cache=await caches.open(cacheName);
 for(const [name,parts] of Object.entries(meta.files)){
  for(let n=0;n<parts.length;n++){
   await chunk(name,n,true);
   loaded+=parts[n][0];postMessage({progress:loaded/total});
  }
 }
}
// XLM-R Unigram. Viterbi decoding on normalized, metaspace-delimited words.
function tokenizer(file){
 const {model}=JSON.parse(new TextDecoder().decode(file));
 const vocab=new Map(model.vocab.map(([s,score],id)=>[s,[id,score]]));
 const max=model.vocab.reduce((m,[s])=>Math.max(m,s.length),0);
 const unknown=model.vocab.reduce((m,[,x])=>Math.min(x,m),0)-10;
 const memo=new Map();
 function split(w){
  if(memo.has(w))return memo.get(w);
  const s='▁'+w,dp=Array(s.length+1);
  dp[0]={val:0};
  for(let a=0;a<s.length;a++){
   if(!dp[a])continue;
   const one=s.codePointAt(a)>65535?2:1;
   for(let b=a+one;b<=Math.min(a+max,s.length);b++){
    const hit=vocab.get(s.slice(a,b));
    if(!hit&&b!==a+one)continue;
    const [id,score]=hit||[model.unk_id,unknown],val=dp[a].val+score;
    if(!dp[b]||val>dp[b].val)dp[b]={id,val,a};
   }
  }
  const ids=[];
  for(let b=s.length;b;b=dp[b].a)if(dp[b].id!==3||ids.at(-1)!==3)ids.push(dp[b].id);
  ids.reverse();memo.set(w,ids);return ids;
 }
 return text=>text.normalize('NFKC').trim().split(/[\s▁]+/u).filter(Boolean).flatMap(split);
}
const tensor=(data,dims)=>new ort.Tensor('float32',data,dims);
async function init(){
 cache=await caches.open(cacheName);
 const vocab=new Uint8Array(meta.files[words].reduce((a,[n])=>a+n,0));
 for(let k=0;k<meta.files[words].length;k++)vocab.set(new Uint8Array(await chunk(words,k)),k*step);
 encode=tokenizer(vocab);
 const first=await chunk(weights,0);
 offset=8+new DataView(first).getUint32(0,true);
 header=JSON.parse(new TextDecoder().decode(new Uint8Array(first,8,offset-8)));
 ort.env.wasm.numThreads=1;
 ort.env.wasm.wasmPaths=new URL('../e5-q8-v1/',base).href;
 ort.env.logLevel='error';
 graph=await ort.InferenceSession.create(new URL('layer.bin',base).href,{executionProviders:['wasm']});
}
// Read only the embedding rows used by the current batch. Release one layer
// before moving to the next instead of making a 2.27 GB contiguous allocation.
async function load(tensors){
 const requests=new Map();
 for(const [target,start] of tensors){
  const dst=new Uint8Array(target.buffer,target.byteOffset,target.byteLength);
  for(let n=0;n<dst.length;){
   const part=Math.floor((start+n)/step),src=(start+n)%step,len=Math.min(step-src,dst.length-n);
   if(!requests.has(part))requests.set(part,[]);
   requests.get(part).push({dst,n,src,len});n+=len;
  }
 }
 for(const [part,slices] of requests){
  const data=await chunk(weights,part);
  for(const {dst,n,src,len} of slices)dst.set(new Uint8Array(data,src,len),n);
 }
}
function alloc(name,need){
 const t=header[name];
 if(t.dtype!=='F32')throw Error('type');
 const [a,b]=t.data_offsets,arr=new Float32Array((b-a)/4);
 need.push([arr,a+offset]);return arr;
}
async function embeddings(rows){
 const need=[],unique=new Map(),at=offset+header['roberta.embeddings.word_embeddings.weight'].data_offsets[0];
 const lookup=name=>alloc('roberta.embeddings.'+name,need);
 const gamma=lookup('LayerNorm.weight'),beta=lookup('LayerNorm.bias'),kind=lookup('token_type_embeddings.weight');
 const position=new Float32Array((Math.max(...rows.map(a=>a.ids.length))+2)*1024);
 need.push([position,offset+header['roberta.embeddings.position_embeddings.weight'].data_offsets[0]]);
 for(const {ids} of rows)for(const id of ids)if(!unique.has(id)){
  const a=new Float32Array(1024);unique.set(id,a);need.push([a,at+4096*id]);
 }
 await load(need);
 for(const r of rows){
  r.x=new Float32Array(1024*r.ids.length);
  for(let j=0;j<r.ids.length;j++){
   const v=unique.get(r.ids[j]),row=r.x.subarray(j*1024,(j+1)*1024);
   let sum=0,sq=0;
   for(let k=0;k<1024;k++){
    row[k]=Math.fround(v[k]+kind[k])+position[(j+2)*1024+k];
    sum+=row[k];sq+=row[k]*row[k];
   }
   const mean=sum/1024,scale=1/Math.sqrt(sq/1024-mean*mean+1e-5);
   for(let k=0;k<1024;k++)row[k]=(row[k]-mean)*scale*gamma[k]+beta[k];
  }
 }
}
async function layer(index,rows){
 const feeds={},need=[];
 for(const name of graph.inputNames){
  if(name==='x'||name==='pad')continue;
  const k='roberta.encoder.layer.'+index+'.'+name;
  feeds[name]=tensor(alloc(k,need),header[k].shape);
 }
 await load(need);
 for(let start=0;start<rows.length;start+=4){
  const batch=rows.slice(start,start+4),b=batch.length,s=batch.at(-1).ids.length;
  const x=new Float32Array(b*s*1024),mask=new Float32Array(b*s);
  batch.forEach((r,k)=>{x.set(r.x,k*s*1024);mask.fill(-10000,k*s+r.ids.length,(k+1)*s)});
  const out=await graph.run({...feeds,x:tensor(x,[b,s,1024]),pad:tensor(mask,[b,1,1,s])});
  const t=out[graph.outputNames[0]];
  batch.forEach((r,k)=>r.x.set(t.data.subarray(k*s*1024,k*s*1024+r.x.length)));
  t.dispose();
 }
}
async function classify(rows){
 const need=[],get=n=>alloc('classifier.'+n,need);
 const w=get('dense.weight'),b=get('dense.bias'),u=get('out_proj.weight'),bias=get('out_proj.bias');
 await load(need);
 return rows.sort((a,b)=>a.idx-b.idx).map(r=>{
  let score=bias[0];
  for(let n=0;n<1024;n++){
   let a=b[n];
   for(let k=0;k<1024;k++)a+=r.x[k]*w[1024*n+k];
   score+=Math.tanh(a)*u[n];
  }
  return score;
 });
}
async function rank(query,documents){
 if(!graph)await init();
 const q=encode(query);
 const rows=documents.map((d,idx)=>({idx,ids:[0,...q,2,2,...encode(d),2]})).sort((a,b)=>a.ids.length-b.ids.length);
 if(rows.length<1||rows.length>50||rows.at(-1).ids.length>512)throw Error('length');
 await embeddings(rows);
 for(let n=0;n<24;n++){
  await layer(n,rows);
  postMessage({layer:n+1});
 }
 return classify(rows);
}
self.onmessage=async({data})=>{
 try{
  if(data.op==='install'){await install();postMessage({installed:true})}
  else if(data.op==='clear'){await caches.delete(cacheName);postMessage({removed:true})}
  else if(data.op==='rank')postMessage({scores:await rank(data.q,data.docs)});
 }catch(e){postMessage({error:String(e.message||e.name).slice(0,150)})}
};