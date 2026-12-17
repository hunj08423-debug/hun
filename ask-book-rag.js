// 책 단위의 기존 순위 안에서 질문별로 읽을 대목을 찾는다. 질문·점수는 저장하지 않는다.
(() => {
  "use strict";
  const clean = s => String(s||"").normalize("NFKC").toLowerCase().replace(/[^가-힣a-z0-9]/g,"");
  const grams = s => {
    const out=new Set();
    for(let i=0;i+3<=s.length;i++) out.add(s.slice(i,i+3));
    return out;
  };
  // 저장한 카드에는 공개 메모의 식별값만 남긴다. 목록 순서가 바뀌어도 같고, 대목이 바뀌면 달라진다.
  function reference(id,row) {
    let n=0;
    for(const ch of [id,row.at,row.basis,row.guide].join("\n"))n=(Math.imul(n,31)+ch.codePointAt(0))>>>0;
    return n.toString(36);
  }
  // 공백은 별개 단서, /는 같은 단서의 여러 표현, !는 하나만으로도 구체적인 단서.
  const index=Object.entries(window.ASK_BOOK_DATA||{}).flatMap(([id,book])=>
    book.notes.map(row=>({
      id,book,row,ref:reference(id,row),example:grams(clean(row.question)),
      groups:row.keys.split(/\s+/).map(key=>({
        strong:key.startsWith("!"),
        words:key.replace(/^!/,"").split("/").map(clean).filter(Boolean).sort((a,b)=>b.length-a.length)
      }))
    }))
  );
  const df=new Map(), byRef=new Map();
  for(const {id,ref,book,row,example} of index) {
    for(const g of example)df.set(g,1+(df.get(g)||0));
    const key=id+"/"+ref;
    // 같은 책에서 식별값이 겹치면 두 대목 모두 표시를 보류한다.
    byRef.set(key,byRef.has(key) ? undefined : Object.freeze({id,ref,at:row.at,basis:row.basis,guide:row.guide,limit:book.limit}));
  }
  function resolve(id,ref) {
    if(typeof ref==="string")return byRef.get(id+"/"+ref);
  }

  function find(question,allowed,order=[]) {
    const text=String(question||"").normalize("NFKC").toLowerCase();
    const wordsInText=text.match(/[가-힣a-z0-9]+/g);
    if(!wordsInText || !allowed?.size) return [];
    // 짧은 고유명사 등이 이웃한 두 낱말이나 문장의 경계에서 우연히 만들어지지 않도록 한다.
    const starts=new Set(wordsInText.map(word=>word.slice(0,2)));
    const q=text.replace(/[ \t]+/g,"").replace(/[^가-힣a-z0-9]+/g,"|");
    const ranks=new Map(order.map((id,i)=>[id,i]));
    const best=new Map();
    for(const {id,ref,groups,example} of index) {
      if(!allowed.has(id))continue;
      const matches=[];
      for(const {strong,words} of groups){
        const word=words.find(w=>strong && w.length===2 ? starts.has(w) : q.includes(w));
        if(word)matches.push({word,strong});
      }
      // 같은 어근 하나가 두 표현에 걸려도 독립적인 단서로 세지 않는다.
      const independent=matches.filter(({word},i)=>!matches.some(({word:w},j)=>
        i!==j && w.includes(word) && (w.length>word.length || i>j)));
      const strong=matches.some(m=>m.strong);
      const strength=independent.reduce((n,m)=>n+Math.min(m.word.length,6),0);
      let overlap=0,rare=0,shared=0;
      for(const g of example)if(q.includes(g)){
        shared++;
        overlap+=1/df.get(g);
        if(df.get(g)===1)rare++;
      }
      // 단서가 부족할 때는 예문의 끝맺음만 같아도 다른 사건을 고를 수 있다.
      // 고유한 표현과 예문 전체의 2/3 이상이 함께 겹칠 때만 보완한다.
      if(!strong && independent.length<2 && !(rare>=6 && shared*3>=example.size*2 && overlap>=example.size*.42))continue;
      // 기존 순위는 대목을 뽑는 문턱에 영향을 주지 않고, 겹치는 주제의 순서만 보완한다.
      const relevance=(strong?4:0)+strength+Math.min(overlap,7);
      if(relevance<4)continue;
      const score=relevance+2/(1+(ranks.get(id)??Infinity));
      if(score<=(best.get(id)?.score??0))continue;
      const passage=resolve(id,ref);
      if(passage)best.set(id,{...passage,score});
    }
    const ranked=[...best.values()].sort((a,b)=>b.score-a.score);
    return ranked.slice(0,2).filter(hit=>hit.score>=ranked[0].score*2/3);
  }
  // 검색용 예시와 표현 목록은 모델의 근거로 사용하지 않는다.
  const cue=hit=>hit ?
    '찾은 대목('+hit.basis+') '+hit.at+' — '+hit.guide+' / 용도 밖: '+hit.limit : '';
  const label=hit=>hit ? '읽을 곳 · '+hit.at+' ('+hit.basis+')' : '';
  window.ASK_BOOK_RAG=Object.freeze({find,cue,label,resolve});
})();
