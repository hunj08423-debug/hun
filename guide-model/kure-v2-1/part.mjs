// 2026-12-23 지훈님 요청(16:36) — KURE-v2의 층 일부와 대목 색인 일부를 맡아 셈하는 갈래.
import {kernel} from '../simd/kernel.mjs?v=30a';
import {serve} from '../simd/pool.mjs?v=30a';
let k,layers,project,vectors,lengths,x,q,scores,ropes,docs;
const rope=theta=>['cos','sin'].map(fn=>{
 const a=new Float32Array(4096);
 for(let i=0;i<4096;i++)a[i]=Math[fn](Math.floor(i/64)*theta**(-((i%32)/32)));
 return k.put(a);
});
serve({
 async load(d){
  k=await kernel('kure');
  layers=d.layers.map(({data,wide,first})=>({at:k.put(data),wide,first}));
  project=d.project&&k.put(d.project);
  docs=d.lengths.length;
  lengths=k.put(d.lengths);
  let at=vectors=k.alloc(d.vectors.reduce((s,a)=>s+a.byteLength,0));
  for(const part of d.vectors){k.u8(at,part.byteLength).set(new Uint8Array(part.buffer,part.byteOffset,part.byteLength));at+=part.byteLength}
  x=k.alloc(64*768*4);q=k.alloc(64*128*4);scores=k.alloc(docs*4);
  ropes={wide:rope(160000),near:rope(10000)};
  return {value:true};
 },
 run({data,used}){
  k.f32(x,64*768).set(data);
  for(const {at,wide,first} of layers)k.run.layer(at,x,...ropes[wide?'wide':'near'],used,first?1:0);
  if(project)k.run.tail(project,x,q);
  const out=project?k.f32(q,64*128).slice():k.f32(x,64*768).slice();
  return {value:out,transfer:[out.buffer]};
 },
 score(data){
  k.f32(q,64*128).set(data);
  k.run.maxsim(vectors,lengths,docs,q,scores);
  const out=k.f32(scores,docs).slice();
  return {value:out,transfer:[out.buffer]};
 }
});
