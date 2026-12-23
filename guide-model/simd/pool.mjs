// 2026-12-23 지훈님 요청(16:36 · 17:01 '지금같은 품질을 … 지키는 방법') — 모델 하나를 층별로 나눠 여러 갈래(Worker)에서 셈한다.
// 질문이나 후보 여러 개가 공장 줄처럼 이어서 지나가므로, 모델을 갈래마다 통째로 복사하지 않아도 된다.
const phone=/Android|iPhone|iPad|Mobile/i.test(self.navigator?.userAgent||'');
const cores=self.navigator?.hardwareConcurrency||2;
// 층이 고르게 나뉘는 갈래 수 가운데 이 기기에 맞는 가장 큰 것을 고른다.
// 휴대폰은 빠른 코어가 적어 두 갈래까지만 쓰고, PC도 다른 일을 할 여유를 남긴다.
export const lanes=choices=>{
 const limit=phone?Math.min(2,cores):Math.max(1,cores*.6);
 return choices.find(n=>n<=limit)||1;
};
// 층 n개를 갈래 수에 맞춰 고르게 나눈다.
export const share=(n,count)=>Array.from({length:count},(_,i)=>[Math.floor(i*n/count),Math.floor((i+1)*n/count)]);
export function lane(url){
 const worker=new Worker(url,{type:'module'}),waiting=new Map();
 let seq=0,broken=null;
 function fail(why){
  broken=Error(why);
  for(const {reject} of waiting.values())reject(broken);
  waiting.clear();
 }
 worker.onerror=()=>fail('lane');
 worker.onmessageerror=()=>fail('lane');
 worker.onmessage=({data:{id,value,error}})=>{
  const job=waiting.get(id);
  waiting.delete(id);
  if(error)job?.reject(Error(error));else job?.resolve(value);
 };
 return {
  call(op,data,transfer=[]){
   if(broken)return Promise.reject(broken);
   return new Promise((resolve,reject)=>{
    const id=++seq;
    waiting.set(id,{resolve,reject});
    worker.postMessage({id,op,data},transfer);
   });
  },
  close(){worker.terminate();fail('closed')}
 };
}
// 갈래 쪽: 받은 순서대로 하나씩 셈하고 답을 돌려보낸다.
export function serve(ops){
 let queue=Promise.resolve();
 self.onmessage=({data:{id,op,data}})=>{
  queue=queue.then(async()=>{
   try{
    const {value,transfer=[]}=await ops[op](data);
    self.postMessage({id,value},transfer);
   }catch(e){self.postMessage({id,error:String(e?.message||'lane').slice(0,120)})}
  });
 };
}
