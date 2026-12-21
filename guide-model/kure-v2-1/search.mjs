// KURE-v2 query encoder. Inference stays in this dedicated browser worker.
// At 64 positions every query fits the encoder's shortest attention window.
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

export async function create(ort,files,meta,ids,units){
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
  const tensor=(buf,dims)=>new ort.Tensor('float32',buf,dims);
  const session=async name=>ort.InferenceSession.create(take(name),{executionProviders:['wasm'],graphOptimizationLevel:'all'});
  const layer=await session('block'),tail=await session('tail'),score=await session('score');
  const run=async(net,args)=>(await net.run(args))[net.outputNames[0]];
  const rope=theta=>{
    const cs=new Float32Array(4096),sn=new Float32Array(4096);
    for(let i=0;i<4096;i++){
      const pos=Math.floor(i/64)*theta**(-((i%32)/32));
      cs[i]=Math.cos(pos);sn[i]=Math.sin(pos);
    }
    return {cs:tensor(cs,[64,64]),sn:tensor(sn,[64,64])};
  };
  const global=rope(160000),local=rope(10000);
  function readWeights(array,shapes){
    let offset=0;
    const weights={};
    for(const [name,dims] of Object.entries(shapes)){
      const n=dims.reduce((a,b)=>a*b);
      weights[name]=tensor(array.subarray(offset,offset+n),dims);
      offset+=n;
    }
    if(offset!==array.length)throw Error('dimensions');
    return weights;
  }
  const project=readWeights(new Float32Array(take('project').buffer),{ln:[768],w1:[1536,768],w2:[768,1536],w3:[128,768]});
  const layers=Array.from({length:22},(_,i)=>new Uint16Array(take('layer'+i).buffer));
  const buf=new Float32Array(layers[0].length),bits=new Uint32Array(buf.buffer);
  const weights=readWeights(buf,{an:[768],qkv:[2304,768],wo:[768,768],mn:[768],wi:[2304,768],mo:[768,1152]});
  const words=[],vectors=[];
  for(let i=0;files.has('words'+i+'.bin');i++)words.push(new Uint16Array(take('words'+i).buffer));
  for(let i=0;files.has('vectors'+i+'.bin');i++)vectors.push(new Float32Array(take('vectors'+i).buffer));
  if(lengths.reduce((s,n)=>s+n,0)*128!==vectors.reduce((s,v)=>s+v.length,0))throw Error('index');
  async function encode(text){
    const tokens=tokenize(text,vocab),values=new Uint32Array(64*768);
    for(let p=0;p<64;p++){
      const start=(tokens[p]??4)*768;
      for(let j=0;j<768;j++){
        const at=start+j;
        values[p*768+j]=words[at>>>23][at&0x7fffff]<<16;
      }
    }
    const mask=tensor(new Float32Array(64).fill(-1e8,tokens.length),[64]);
    let x=tensor(new Float32Array(values.buffer),[64,768]);
    for(let i=0;i<layers.length;i++){
      const w=layers[i];
      for(let j=0;j<w.length;j++)bits[j]=w[j]<<16;
      const first=tensor(Float32Array.of(i===0?1:0),[1]);
      x=await run(layer,{x,mask,first,...weights,...(meta.full.includes(i)?global:local)});
    }
    return run(tail,{x,...project});
  }
  async function rank(text){
    const q=await encode(text),scores=[],best=new Float32Array(64).fill(-Infinity);
    let left=lengths[0];
    // Tile the product to avoid an allocation proportional to corpus × query length.
    for(const data of vectors){
      for(let off=0;off<data.length;off+=4096*128){
        const a=data.subarray(off,off+4096*128);
        const m=(await run(score,{vec:tensor(a,[a.length/128,128]),q})).data;
        for(let j=0;j<m.length;j+=64){
          for(let i=0;i<64;i++)best[i]=Math.max(best[i],m[j+i]);
          if(--left===0){
            let v=0;for(const x of best)v+=x;
            if(!Number.isFinite(v))throw Error('scores');
            scores.push(v);best.fill(-Infinity);left=lengths[scores.length];
          }
        }
      }
    }
    const order=(a,b)=>scores.slice(a,b).map((_,j)=>j+a).sort((i,j)=>scores[j]-scores[i]).map(i=>keys[i]);
    return {ids:order(0,ids.length),passages:order(ids.length)};
  }
  return rank;
}
