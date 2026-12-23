// 2026-12-23 지훈님 요청(17:01 'BGE는 필요한 기능 … 지금같은 품질을 … 지키는 방법') — BGE 원본의 층 일부를 맡아 셈하는 갈래.
// 저장해 둔 원본(FP32)을 읽어 절반 크기(FP16)로 메모리에 두고, 대화가 이어지는 동안 다시 쓴다. 계산은 32비트 실수로 한다.
import {kernel} from '../simd/kernel.mjs?v=30a';
import {serve} from '../simd/pool.mjs?v=30a';
import {reader} from './store.mjs?v=30a';
const D=1024,F=4096,piece=D*D;
const rows=[['attention.self.query',D,D],['attention.self.key',D,D],['attention.self.value',D,D],['attention.output.dense',D,D],['intermediate.dense',F,D],['output.dense',D,F]];
const norms=['attention.output.LayerNorm','output.LayerNorm'];
const cells=rows.reduce((s,[,n,m])=>s+n*m,0),values=rows.reduce((s,[,n])=>s+n,0)+4*D;
let k,x,head;
const layers=[];
serve({
 async load({from,to,last,cacheName}){
  k=await kernel('bge');
  const store=await reader(cacheName),scratch=k.alloc(piece*4);
  const fill=(name,at,n,skip=0)=>store.read(name,new Uint8Array(n*4),skip).then(data=>k.u8(at,data.length).set(data));
  // 한 번에 4MB씩만 읽어 옮긴다. 원본 전체를 한꺼번에 메모리에 올리지 않는다.
  for(let i=from;i<to;i++){
   const base='roberta.encoder.layer.'+i+'.',start=k.alloc(cells*2+values*4);
   let at=start,value=start+cells*2;
   for(const [name,n,m] of rows){
    for(let done=0;done<n*m;done+=piece){
     await fill(base+name+'.weight',scratch,piece,done*4);
     k.run.pack(scratch,piece,at);
     at+=piece*2;
    }
    await fill(base+name+'.bias',value,n);
    value+=n*4;
   }
   for(const name of norms)for(const part of ['.weight','.bias']){await fill(base+name+part,value,D);value+=D*4}
   layers.push(start);
  }
  if(last){
   head={w:k.alloc(D*D*4),b:k.alloc(D*4),u:k.alloc(D*4),c:new Float32Array(1)};
   await fill('classifier.dense.weight',head.w,D*D);
   await fill('classifier.dense.bias',head.b,D);
   await fill('classifier.out_proj.weight',head.u,D);
   await store.read('classifier.out_proj.bias',new Uint8Array(head.c.buffer));
  }
  x=k.alloc(512*D*4);
  return {value:true};
 },
 run({data,n}){
  k.f32(x,n*D).set(data);
  for(const at of layers)k.run.layer(at,x,n);
  if(head)return {value:k.run.head(x,head.w,head.b,head.u,head.c[0])};
  data.set(k.f32(x,n*D));
  return {value:data,transfer:[data.buffer]};
 }
});
