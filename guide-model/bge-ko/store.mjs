// BGE 원본 파일을 16MB 조각으로 저장하고, 필요한 부분만 꺼내 읽는다. 조각은 받을 때 한 번 해시를 대조한 뒤 저장한다.
import meta from './manifest.mjs';
export const files=meta.files,step=16777216,weights='model.safetensors',words='tokenizer.json';
export const cacheName='guide-bge-ko-'+meta.url.split('/').at(-2);
const base=new URL('./',import.meta.url);
export const key=(name,n)=>new URL('stored/'+name+'/'+n,base).href;
export async function reader(name=cacheName){
 const cache=await caches.open(name),blobs=new Map();
 function piece(file,n){
  const id=file+'/'+n;
  if(!blobs.has(id))blobs.set(id,cache.match(key(file,n)).then(async hit=>{
   const blob=await hit?.blob();
   if(blob?.size!==files[file][n][0])throw Error('missing');
   return blob;
  }));
  return blobs.get(id);
 }
 async function bytes(file,at,out){
  for(let n=0;n<out.length;){
   const from=(at+n)%step,size=Math.min(step-from,out.length-n);
   const blob=await piece(file,Math.floor((at+n)/step));
   out.set(new Uint8Array(await blob.slice(from,from+size).arrayBuffer()),n);
   n+=size;
  }
  return out;
 }
 const length=new DataView((await bytes(weights,0,new Uint8Array(8))).buffer).getUint32(0,true);
 const table=JSON.parse(new TextDecoder().decode(await bytes(weights,8,new Uint8Array(length))));
 const find=name=>{
  const t=table[name];
  if(t?.dtype!=='F32')throw Error('type');
  return 8+length+t.data_offsets[0];
 };
 return {bytes,read:(name,out,skip=0)=>bytes(weights,find(name)+skip,out)};
}
