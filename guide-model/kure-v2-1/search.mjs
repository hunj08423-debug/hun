// KURE-v2 query encoder. Inference stays in dedicated browser workers.
// At 64 positions every query fits the encoder's shortest attention window.
// 2026-12-23 지훈님 요청(16:36 '시간이 오래걸려요 … 휴대폰은 더 오래걸리는 감이') — ONNX Runtime 한 갈래에서 하던 계산을
// 전용 계산기(../simd)와 여러 갈래로 나눴다. 모델과 색인 파일은 그대로라 다시 받지 않아도 되고, 순위도 이전 판과 같다.
import {lane,lanes,share} from '../simd/pool.mjs?v=30a';
export function tokenize(text,vocab){
  const words=text.replace(/[\t\n\r]|\p{Zs}/gu,' ').replace(/[\0\uFFFD\p{C}]/gu,'')
    .replace(/[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u{20000}-\u{2FA1F}\p{P}!-/:-@[-\x60{-~]/gu,' $& ')
    .split(/\s+/u);
  const ids=[5,50000];
  for(const w of words){
    if(!w)continue;
    const chars=Array.from(w),pieces=[];
    for(let start=0;start<chars.length;){
      let end=chars.length,token;
      while(end>start&&chars.length<=100){
        const s=(start?'##':'')+chars.slice(start,end).join('');
        if(Object.hasOwn(vocab,s)){token=vocab[s];break}
        end--;
      }
      if(token===undefined){pieces.length=0;pieces.push(2);break}
      pieces.push(token);start=end;
    }
    ids.push(...pieces);
    if(ids.length>=63)break;
  }
  return [...ids.slice(0,63),3];
}

export async function create(files,meta,ids,units){
  function take(name){
    const data=files.get(name+'.bin');
    files.delete(name+'.bin');
    if(!data)throw Error('missing');
    return data;
  }
  const json=name=>JSON.parse(new TextDecoder().decode(take(name)));
  const [keys,lengths]=json('rows'),vocab=json('vocab');
  if(!units||JSON.stringify(keys)!==JSON.stringify([...ids,...units.ids])||
    lengths.length!==keys.length||lengths.some(n=>!Number.isInteger(n)||n<1||n>8192))throw Error('catalog');
  const words=[],pieces=[];
  for(let i=0;files.has('words'+i+'.bin');i++)words.push(new Uint16Array(take('words'+i).buffer));
  for(let i=0;files.has('vectors'+i+'.bin');i++)pieces.push(take('vectors'+i));
  const width=512,total=lengths.reduce((s,n)=>s+n,0)*width;
  if(total!==pieces.reduce((s,v)=>s+v.length,0))throw Error('index');
  // 대목을 자르지 않고 갈래마다 비슷한 양을 맡긴다.
  function vectorsFor(from,to){
    const out=[];
    let at=0;
    for(const piece of pieces){
      const a=Math.max(from,at),b=Math.min(to,at+piece.length);
      if(a<b)out.push(piece.slice(a-at,b-at));
      at+=piece.length;
    }
    return out;
  }
  const count=lanes([6,4,3,2,1]),parts=[],project=take('project');
  try{
    let doc=0,at=0;
    await Promise.all(share(22,count).map(([a,b],n)=>{
      const first=doc,from=at;
      while(doc<lengths.length&&(n===count-1||at<total*(n+1)/count))at+=lengths[doc++]*width;
      const vectors=vectorsFor(from,at),layers=[];
      for(let i=a;i<b;i++)layers.push({data:take('layer'+i),wide:meta.full.includes(i),first:i===0});
      const part=lane(new URL('./part.mjs?v=30a',import.meta.url));
      parts.push(part);
      const data={layers,vectors,lengths:Uint32Array.from(lengths.slice(first,doc)),project:n===count-1?project:null};
      return part.call('load',data,[...layers.map(l=>l.data.buffer),...vectors.map(v=>v.buffer)]);
    }));
  }catch(e){parts.forEach(p=>p.close());throw e}
  pieces.length=0;
  return async function rank(text){
    const tokens=tokenize(text,vocab),values=new Uint32Array(64*768);
    for(let p=0;p<64;p++){
      const start=(tokens[p]??4)*768;
      for(let j=0;j<768;j++){
        const at=start+j;
        values[p*768+j]=words[at>>>23][at&0x7fffff]<<16;
      }
    }
    let x=new Float32Array(values.buffer);
    for(const part of parts)x=await part.call('run',{data:x,used:tokens.length},[x.buffer]);
    const scores=(await Promise.all(parts.map(part=>part.call('score',x)))).flatMap(a=>Array.from(a));
    if(scores.length!==keys.length||!scores.every(Number.isFinite))throw Error('scores');
    const order=(a,b)=>scores.slice(a,b).map((_,j)=>j+a).sort((i,j)=>scores[j]-scores[i]).map(i=>keys[i]);
    return {ids:order(0,ids.length),passages:order(ids.length)};
  };
}
