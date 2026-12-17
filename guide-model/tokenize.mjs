// XLM-R / multilingual-e5-small. Treat query text as ordinary text, including special-token spellings.
export function unigram(vocab) {
  const tokens=new Map();
  let min=0, longest=1;
  for(let i=4;i<vocab.length;i++){
    const [part,value]=vocab[i];
    if(!part || part==="<mask>")continue;
    tokens.set(part,[i,value]);min=Math.min(min,value);longest=Math.max(longest,part.length);
  }
  return text=>{
    const ids=[0];
    for(const word of ("query: "+text).normalize("NFKC").trim().split(/\s+/u)){
      const s="▁"+word, cost=new Float64Array(s.length+1).fill(-Infinity);
      const prev=[],tok=[];cost[0]=0;
      for(let i=0;i<s.length;i++){
        if(!Number.isFinite(cost[i]))continue;
        const next=i+(s.codePointAt(i)>65535?2:1);
        for(let j=next;j<=s.length && j<=i+longest;j++){
          const v=tokens.get(s.slice(i,j));
          if(!v && j!==next)continue;
          const total=cost[i]+(v?v[1]:min-10);
          if(total>cost[j]){cost[j]=total;prev[j]=i;tok[j]=v?v[0]:3;}
        }
      }
      const parts=[];
      for(let i=s.length;i>0;i=prev[i])parts.push(tok[i]);
      for(const part of parts.reverse())if(part!==3 || ids.at(-1)!==3)ids.push(part);
      if(ids.length>=255)break;
    }
    return ids.slice(0,255).concat(2);
  };
}
