# build.sh가 부른다. 만든 계산기 네 개를 글자로 바꿔 kernel.mjs 한 파일에 넣는다.
import base64,pathlib,sys
out=pathlib.Path(sys.argv[1]);target=pathlib.Path(__file__).resolve().parents[2]/'guide-model/simd/kernel.mjs'
b=lambda n:base64.b64encode((out/(n+'.wasm')).read_bytes()).decode()
rows=',\n'.join(f' "{n}-{k}":"{b(n+"-"+k)}"' for n in ('kure','bge') for k in ('relaxed','simd'))
target.write_text('''// 2026-12-23 지훈님 요청(16:36 '시간이 오래걸려요 … 휴대폰은 더 오래걸리는 감이') — 기기에서 하는 계산을 빠르게.
// tools/guide-kernel의 C 코드(kure.c · bge.c)를 build.sh로 만든 계산기. 손으로 고치지 말고 C를 고친 뒤 다시 만든다.
// relaxed: 곱셈과 덧셈을 한 번에 하는 브라우저용. 지원하지 않으면 simd 판을 쓴다.
const code={
'''+rows+'''
};
const bytes=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function kernel(name){
 const fast=bytes(code[name+'-relaxed']);
 const {instance}=await WebAssembly.instantiate(WebAssembly.validate(fast)?fast:bytes(code[name+'-simd']));
 const run=instance.exports,memory=run.memory;
 let top=run.__heap_base.value;
 function alloc(size){
  const at=top=(top+63)&~63;
  top+=size;
  const more=Math.ceil(top/65536)-memory.buffer.byteLength/65536;
  if(more>0)memory.grow(more);
  return at;
 }
 // memory.grow 뒤에는 이전 배열을 쓸 수 없으므로 읽고 쓸 때마다 새로 만든다.
 const f32=(at,n)=>new Float32Array(memory.buffer,at,n);
 const u8=(at,n)=>new Uint8Array(memory.buffer,at,n);
 function put(data){
  const src=ArrayBuffer.isView(data)?new Uint8Array(data.buffer,data.byteOffset,data.byteLength):new Uint8Array(data);
  const at=alloc(src.length);u8(at,src.length).set(src);return at;
 }
 return {run,alloc,put,f32,u8,memory};
}
''',encoding='utf-8',newline='\n')
