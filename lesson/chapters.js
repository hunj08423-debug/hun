'use strict';

// 2026-12-25 지훈 님 요청(“실제로 성경 장면을 찍어 올려보니 제대로 인식이 되는지조차 의문이네요”), Claude.
// 쪽머리가 안 찍혔거나 흐려도, 읽어 낸 본문 글이 성경 어느 장과 가장 닮았는지 이 기기에서 견주어 찾는다.
// chapters.bin은 tools/lesson_chapters.py가 개역한글로 만든다. 장마다 세 글자 조각이 있는지만 256바이트에 적었다.
const lessonChapters=(()=>{
  const SIZE=2048,ROW=SIZE/8;
  const list=books.flatMap(([name,,last])=>Array.from({length:last},(_,i)=>[name,i+1]));
  let ready;
  function load(){
    if(!ready)ready=fetch('lesson/chapters.bin?v=rd1-1').then(r=>{
      if(!r.ok)throw Error('chapters');
      return r.arrayBuffer();
    }).then(buffer=>{
      const bits=new Uint8Array(buffer);
      if(bits.length!==list.length*ROW)throw Error('chapters size');
      const often=new Uint16Array(SIZE),full=new Float32Array(list.length);
      for(let c=0;c<list.length;c++){
        let n=0;
        for(let b=0;b<SIZE;b++)if(bits[c*ROW+(b>>3)]>>(b&7)&1){often[b]++;n++;}
        full[c]=n/SIZE;
      }
      return {bits,full,weight:Float32Array.from(often,n=>Math.log(list.length/Math.max(1,n)))};
    }).catch(error=>{ready=null;throw error;});
    return ready;
  }
  function bucket(s,i){
    let v=0;
    for(let k=i;k<i+3;k++)v=(Math.imul(v,31)+s.charCodeAt(k)-0xAC00)>>>0;
    v=(v^v>>>13)>>>0;v=Math.imul(v,0x5bd1e995)>>>0;v=(v^v>>>15)>>>0;
    return v%SIZE;
  }
  // 우연히 겹칠 만큼을 빼고 얼마나 더 겹치는지 센다. 성경이 아닌 글은 4를 넘기 어렵고, 맞는 장은 보통 8을 넘는다.
  async function find(text){
    const grams=new Set();
    for(const line of text.split(/[\r\n]+/)){
      const s=line.replace(/[^가-힣]/g,'');
      for(let i=0;i+3<=s.length;i++)grams.add(bucket(s,i));
    }
    if(grams.size<25)return [];
    const {bits,full,weight}=await load();
    let sum=0,square=0;
    for(const b of grams){sum+=weight[b];square+=weight[b]**2;}
    const scores=list.map((ref,c)=>{
      let hit=0;
      for(const b of grams)if(bits[c*ROW+(b>>3)]>>(b&7)&1)hit+=weight[b];
      return [(hit-full[c]*sum)/Math.sqrt(full[c]*(1-full[c])*square),ref];
    }).sort((a,b)=>b[0]-a[0]);
    const best=scores[0][0];
    if(best<6.5||best<scores[1][0]*1.35&&scores[1][0]<6.5)return [];
    // 한 쪽에 두 장이 함께 찍히면 둘 다 뚜렷하게 나온다.
    return scores.slice(0,3).filter(([s],i)=>!i||s>=6.5&&s>best*0.55)
      .map(([,ref])=>refLabel([...ref,1,999,false]));
  }
  return {find};
})();
