// 대목 비교용 로컬 실험. 검색 입력은 자료, 검토한 관계, 현재 질문, 선택적인 의미 유사도 순위뿐이다.
function makeFinder(docs,links){
 const clean=s=>(s||'').normalize('NFKC').toLowerCase().replace(/[^가-힣a-z0-9]/g,'');
 const words=s=>(s||'').normalize('NFKC').toLowerCase().match(/[가-힣a-z0-9]+/g)||[];
 const distinct=a=>[...new Set(a)];
 const idmap=new Map(docs.map(d=>[d.id,d]));
 if(idmap.size!==docs.length)throw Error('Duplicate passage');
 const graph=new Set();
 for(const [a,b,r,reason] of links){
  const key=[a,b].sort().join('|');
  if(a===b||graph.has(key)||!idmap.has(a)||!idmap.has(b)||idmap.get(a).work!==idmap.get(b).work||!r||!reason)throw Error('Check linked sources '+key);
  graph.add(key);
 }
 const noise=/^(곳만|하나|두곳|대목|김교수|부분|장면|설명|말씀|강의|있나요|궁금|알려|보고|어디|듣고|다른|자료|읽고|영상|내용|어디서|시간|예시|어떤|하게|에서|주신|그런|싶습|주세|좋을|관련|한번|싶어|사람|다시|다룬|문제|했던|싶은|실제|대한|그런|하나만|이야기|어떻게|주세요|알려주세요|등장|있는|있을|같이|하는|함께|합니다|소개|하면|하는지|건가요|있을까요|위해|이나|들어|하는지|무엇|예를|나오는|했나요|다룬|정리|인가요|해야|싶어요|싶습니다|듣고싶어요|무슨|말고|보여|찾고|해서|정확한|영상에서)$/;
 const trim=w=>w.replace(/^(.{2,}?)(에게는|에서는|으로부터|하고는|이라는|에게|까지|에서|으로|하는|이랑|처럼|하고|입니다|들을|들이|에는|적인|만요|부터|한다|대한|이라는|하는지|인가요|은|는|을|를|에|로|과|와|도|만|의|가|한|이|들)$/,'$1');
 function parts(s){
  const r=[];
  for(const token of words(s)){
   const w=trim(token);
   if(noise.test(w)||noise.test(trim(w)))continue;
   for(let l=2;l<=Math.min(4,w.length);l++)for(let i=0;i<=w.length-l;i++){
    let t=w.slice(i,i+l);if(!noise.test(t)&&!(/^\d+$/.test(t)))r.push(t)
   }
  }
  return distinct(r)
 }
 const df=new Map(),works=new Map(),known=new Set();
 const index=docs.map(d=>{
  const feats=new Map();
  const put=(k,w)=>feats.set(k,Math.max(w,feats.get(k)||0));
  // 활용 관점은 검색 단서일 뿐이다. 주의·금지 문구가 일치해 순위가 오르는 일은 피한다.
  // 2026-12-28 지훈님 요청(10:53) — 한국어 영상에서 들은 말을 붙인 대목도 찾기는 예전 제목과 메모(found)로 한다(korean.js).
  const c=d.context,f=d.found||{title:d.title,body:c?.body??d.guide};
  for(const [field,w] of [[f.title,1.65],[f.body,.82],[c?.use,.65],[d.profile?.audience,.55],[d.tags,1.05],[d.chapter,.22],[d.workName,.33]])for(const t of parts(field))put(t,w);
  for(const k of feats.keys())df.set(k,(df.get(k)||0)+1);
  const names=[d.workName,d.workName.split('·')[0].trim(),d.author?.replace(/\s*(?:교수|목사|박사)$/,'')].filter(Boolean).map(clean).filter(k=>k.length>=3);
  for(const field of [f.title,d.tags,d.guide,d.workName,d.author])for(const token of words(field))known.add(trim(token));
  works.set(d.work,names);
  return {d,feats,terms:words(d.tags).filter(t=>t.length>=2&&!noise.test(t)),compact:clean(f.title)};
 });
 // 유사한 문구가 여러 자료에 있으면 명시한 자료의 범위부터 확인한다.
 function analyze(input){
  const pieces=String(input).slice(0,550).split(/말고|아니라|아니고|빼고|제외하고|대신에|정정할게요/);
  const q=pieces.at(-1).trim(),f=clean(q);
  const full=clean(input.slice(0,550)),labels=[],removed=new Set();
  for(const [work,keys] of works)for(const k of keys){
   const i=full.indexOf(k);if(i<0)continue;
   if(/\d$/.test(k)&&/\d/.test(full.charAt(i+k.length)))continue;
   if(/^(?:은|는|을|를)?(?:말고|빼고|제외)/.test(full.slice(i+k.length))){removed.add(work);continue}
   labels.push([work,k]);
  }
  const named=distinct(labels.filter(([,k])=>!labels.some(([,l])=>l!==k&&l.includes(k))).map(x=>x[0])).filter(x=>!removed.has(x));
  // A question about exclusion from a canon is a topic, not an instruction to skip a work.
  const polarity=q.replace(/정경에서\s*제외(?:하면|되면|된|했|되었)/g,'');
  const negated=/제외|빼\s*주|관심\s*없|원하지\s*않|아니[에예]요/.test(polarity);
  const only=/(?:^|\s)한\s*(?:곳|군데|대목)|하나만|만\s*(?:알려|보여|듣고|찾아)/.test(q);
  const sequence=/각각|나란히|둘\s*다|두\s*(?:곳|가지|장면|대목)|이어\s*(?:서|보|읽|듣)|어떻게\s*(?:달라|바뀌|연결|넘어)|부터.{2,}까지|처음.{0,15}나중|뒤.{1,30}(?:바뀌|넘어)|(?:고|뒤)[, ]+.{2,35}(?:지도|도)\s*(?:알고|찾|듣|보)|(?:과|와)\s*.{1,22}(?:함께|같이)\s*(?:보|읽|듣)/.test(q);
  const two=!negated&&!only&&(sequence||/함께|같이|비교|(?:비유|예|사례)로\s*어떻게/.test(q));
  return {q,f,two,sequence,named,labels:labels.map(([,s])=>s),removed:[...removed],negated,excluded:pieces.length>1}
 }
 const weight=t=>Math.log((docs.length+1)/(1+(df.get(t)||0)))*(.65+.35*(t.length-1));
 function search(input,ranks=[],eligible=null,count=3){
  const info=analyze(input),{q,f,two,named,negated}=info;
  if(!f||negated)return {info,list:[],pair:null,reason:'주제 확인 필요',offer:false};
  const semantic=new Map(ranks.map((k,i)=>[k,i+1]));
  const grams=parts(q);
  const mentions=words(q).map(trim).filter(w=>w.length>=2&&!noise.test(w));
  const pool=index.filter(({d})=>(!named.length||named.includes(d.work))&&!info.removed.includes(d.work)&&(!eligible||eligible(d)));
  const scored=pool.map(({d,feats,terms,compact})=>{
   const seen=grams.filter(t=>feats.has(t));
   const hits=seen.filter(t=>!seen.some(s=>s!==t&&s.includes(t)));
   let lex=hits.reduce((s,t)=>s+weight(t)*feats.get(t),0);
   for(const t of distinct(terms)){
    if(mentions.includes(t))lex+=Math.min(6,t.length);
    else if(t.length>2&&f.includes(t)&&!hits.includes(t))lex+=Math.min(5,t.length);
   }
   if(compact.length>2&&f.includes(compact))lex+=10;
   const strong=hits.filter(t=>feats.get(t)>.5&&df.get(t)<docs.length*.25&&!/^(으로|에서|되는|얼마나|있는|는지|했던|들은|니까|이면|같은|하는|있다|해요|라면|되고|다고|나오는|다는|이나|처럼|들이|하고|자가|지만|하면|하고|도록|부터|해야|까요|때문|하다)$/.test(t));
   return {id:d.id,hits:strong,lex,sem:semantic.get(d.id)}
  }).sort((a,b)=>b.lex-a.lex);
  for(const [i,row] of scored.entries()){
   const bonus=row.sem ? .42/(7+row.sem) : 0;
   row.score=bonus+(row.lex>0?Math.min(1,row.lex/7)/(6+i):0);
  }
  scored.sort((a,b)=>b.score-a.score);
  const byId=new Map(scored.map(r=>[r.id,r]));
  let pair=null;
  if(two)for(const link of links){
   const [a,b]=link,x=byId.get(a),y=byId.get(b);if(!x||!y)continue;
   const best=Math.max(x.score,y.score),weak=Math.min(x.score,y.score);
   if(!scored.length||best<scored[0].score*.69||weak<best*.16)continue;
   if(!x.hits.length||!y.hits.length)continue;
   if(!info.sequence&&![x,y].every((r,i)=>r.hits.some(h=>!(i?x:y).hits.some(k=>k.includes(h)||h.includes(k)))))continue;
   const union=distinct([...x.hits,...y.hits]);
   const score=best+.85*weak+.008*Math.min(6,union.length);
   if(!pair||score>pair.score)pair={link,score};
  }
  if(eligible)return {info,list:scored.filter(r=>r.score>0&&r.hits.length).slice(0,count),pair:null,offer:false};
  const shortlist=scored.filter(r=>r.score>0).slice(0,3);
  // 하나의 검색 경로가 다른 경로의 최상위 근거를 밀어내지 않도록 마지막 한 자리를 쓴다.
  if(shortlist.length===3&&!info.excluded&&!pair){
   const leaders=[scored.find(r=>r.sem===1),scored.reduce((a,b)=>a.lex>=b.lex?a:b)].filter(r=>r&&(r.lex>0||r.sem===1));
   for(const row of leaders)if(!shortlist.includes(row)){
    const i=shortlist.findLastIndex(r=>!leaders.includes(r));
    if(i>0)shortlist[i]=row
   }
  }
  const list=pair?[...pair.link.slice(0,2).map(id=>byId.get(id)),...shortlist.filter(r=>!pair.link.slice(0,2).includes(r.id))].slice(0,3):shortlist;
  // 검색에는 부분 문자열을 허용해도 표시를 결정할 때는 질문 낱말의 시작과 맞아야 한다.
  const evidence=distinct(list.slice(0,pair?2:1).flatMap(r=>r.hits)).filter(h=>mentions.some(t=>t.startsWith(h)));
  // 후보 검색과 표시 가능성은 따로 기록한다. 질문의 구체적인 핵심어가 근거에 거의 없으면 보류한다.
  const meaningful=distinct(mentions.filter(t=>!/(나요|요$|습니다|주세요|니까|할까|인지|에서|있어|싶어|강의|언제|자세히|따라|찾습|설명|정확|여러|어디|했는지|해주|바로|되죠|했죠|하는지|궁금|대해|같아요|알려|교수|하나요|해당)/.test(t)));
  const core=meaningful.filter(t=>!info.labels.some(s=>s.includes(t))&&!/(?:합니다|드립니다|주세요|주세요|해요|줘요|습니다|세요)$/.test(t));
  const unsupported=core.filter(t=>!evidence.some(e=>t.includes(e)||e.includes(t)));
  const coverage=core.length?(1-unsupported.length/core.length):0;
  const ending=core.at(-1)||'';
  const missingObject=ending.length>=3&&unsupported.includes(ending)&&!known.has(ending)&&!/(?:었|았|는지|지요|으면|라고|을지|하게|는데|하죠|했|싶|까요|필요|보고|보여|듣고|알고|있|같|느끼|까요|한대|느껴|관련|말씀|주셨|될까|곳이)/.test(ending);
  const clear=!!list[0]&&(list[0].lex>=9||evidence.some(t=>df.get(t)===1))&&(evidence.length>=2||evidence.some(t=>t.length>=3||df.get(t)===1));
  const tailGap=core.length>=3&&core.slice(-3).every(t=>unsupported.includes(t));
  const offer=clear&&(!missingObject||/(?:죠|까지|인데|다고|서요)$/.test(ending))&&(!tailGap||!!pair)&&(coverage>=.38||evidence.length>=3)&&(!info.sequence||!!pair);
  const reason=offer?'일치하는 단서 있음':info.sequence&&!pair?'두 곳을 연결할 근거가 부족함':missingObject?'질문 끝의 구체적인 요청을 확인하지 못함':'핵심 단서를 더 확인해야 함';
  return {info,list,pair:pair?.link||null,offer,reason,coverage,unsupported}
 }
 return search;
}
if(typeof module!=='undefined')module.exports=makeFinder;


// 전체 자료명과 고유한 대목명을 함께 지목했을 때는 목록에서 직접 연다.
// 본문에 대한 추가 질문이 있거나 구분이 안 되면 단일 위치로 확정하지 않는다.
function locateOrSearch(docs,search){
 const norm=s=>s.normalize('NFKC').toLowerCase().replace(/\s+/g,'').replace(/[’‘“”"'〈〉《》「」『』]/g,'');
 const works=new Map();
 for(const d of docs){const key=norm(d.workName);if(!works.has(key))works.set(key,[]);works.get(key).push(d)}
 const names=[...works.keys()].sort((a,b)=>b.length-a.length);
 return (input,ranks=[],eligible=null,count=3)=>{
  if(eligible)return search(input,ranks,eligible,count);
  let text=norm(String(input).slice(0,550));
  const name=names.find(x=>text.startsWith(x)),pool=works.get(name);
  if(!name||new Set(pool.map(x=>x.work)).size!==1)return search(input,ranks);
  const rest=text.slice(name.length).replace(/^(?:에서|중에서|의|중|안에서|에나오는)/,'').split(/말고|아니라|빼고|제외하고/).at(-1);
  const heading=pool.filter(d=>{
   const label=norm(d.title);
   if(!rest.startsWith(label))return false;
   return /^(?:부분|장면|구간|대목|위치|시간|링크|쪽수)?(?:을|를|만|은|는|이|가)?(?:찾고있어요|찾아주세요|찾습니다|보고싶어요|읽고싶어요|어디예요|어디인가요|알려주세요|보여주세요|요)?[?!.]*$/.test(rest.slice(label.length))
  });
  if(heading.length!==1)return search(input,ranks);
  const d=heading[0];
  return {info:{q:input,named:[d.work],removed:[],two:false,negated:false,sequence:false,exact:true},list:[{id:d.id,hits:[d.title]}],offer:true,pair:null,reason:'자료명과 대목명 일치'};
 }
}
if(typeof module!=='undefined')module.exports=locateOrSearch;


function createGuideFinder(window){
 const {docs,links}=window.GUIDE_CATALOG;
 window.LAB_FIND=locateOrSearch(docs,makeFinder(docs,links));
}
if(typeof ServiceWorkerGlobalScope==='undefined')createGuideFinder(window);
