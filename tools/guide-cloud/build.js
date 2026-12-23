// '설치 없이 뜻으로 찾기'(guide-lab/cloud.js)에 쓰는 자료 쪽 숫자 파일을 만든다.
// 2026-12-23 지훈님 요청(18:42 'KURE를 설치하는 과정 자체를 힘들어하거나 … 휴대폰에서도 비교적 빠른 답변이 가능하게끔')
//
// 쓰는 법: 자료를 더하거나 고친 뒤 https://note.christculture.net/guide-lab.html 을 열고, 개발자 도구(F12)의 Console에 이 파일을 통째로 붙여 넣는다.
//   2분쯤 뒤 index.json과 vectors-….bin이 내려받아진다. 둘을 guide-model/cloud-2/에 넣고(예전 .bin은 지운다) guide-lab/cloud.js의 'index.json?v=1' 숫자를 하나 올린다.
//   하지 않아도 사이트는 그대로 돌아간다. 새로 더했거나 글이 바뀐 대목만 기본 검색으로 찾는다.
// 비용: Cloudflare Workers AI의 하루 무료 한도 1만 뉴런 가운데 300쯤 쓴다. 제목과 짧은 요지만 한 번 보내고(선정 근거와 긴 분석 글은 보내지 않는다), 사이트에는 숫자만 남는다. 숫자만 봐서는 글을 읽을 수 없다.
window.buildGuideCloud=async({save=true,step=()=>{}}={})=>{
 const {cloud}=window.GUIDE_CHAT,endpoint=window.QP_SITE.aiEndpoint,models=[['m3',1024],['gemma',768]];
 // 1. 작품 줄: 자료실(library.html)의 제목·질문·소개·꼬리표. KURE의 작품 색인과 같은 글이다(tools/ask-check/index-input.cjs).
 async function works(){
  const page=document.createElement('iframe');
  page.style.cssText='position:fixed;left:-2000px;width:900px;height:700px';page.src='/library.html';
  await new Promise((resolve,reject)=>{page.onload=resolve;setTimeout(()=>reject(Error('자료실이 열리지 않았어요.')),60000);document.body.append(page)});
  try{
   const w=page.contentWindow,html=(await(await fetch('/library.html')).text()).replace(/\r/g,'');
   const part=(a,b)=>{const i=html.indexOf(a),j=html.indexOf(b,i+1);if(i<0||j<0)throw Error(a);return html.slice(i,j)};
   const line=name=>part('const '+name+' = ','\n');
   w.eval('{\n'+[line('LB_EN'),part('const VO_ON = ','const CHECKED = '),...['IDS','NR_IDS','LIST','Q','T','M','byFirst'].map(line),
    'window.__lib={LIST,RES,Q,T,M,byFirst,info:window.ASK_SEARCH_INFO}'].join('\n')+'\n}');
   const lib=w.__lib;
   return lib.LIST.map(id=>[id,[lib.RES[id].title,lib.Q(id),...(lib.RES[id].tags||[]),lib.T(id),lib.M(id).f,lib.byFirst(id),lib.info.positive(id)].filter(Boolean).join(' · ')]);
  }finally{page.remove()}
 }
 async function embed(model,texts){
  const out=[];
  for(let a=0;a<texts.length;a+=32){
   for(let n=0;;n++){
    const r=await fetch(endpoint+'?embed',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify({model,texts:texts.slice(a,a+32).map(t=>t.slice(0,1000)),query:false})});
    const d=await r.json().catch(()=>({}));
    if(r.ok){const raw=atob(d.data);for(let i=0;i<d.n;i++)out.push(Int8Array.from({length:d.dim},(_,k)=>raw.charCodeAt(i*d.dim+k)));break}
    if(n===5||r.status===503)throw Error('숫자로 바꾸지 못했어요: '+(d.error||r.status));
    await new Promise(resolve=>setTimeout(resolve,r.status===429?(Number(d.retry_after)||60)*1000:1500));
   }
   step(model+' '+Math.min(a+32,texts.length)+'/'+texts.length);
  }
  return out;
 }
 // 한 줄을 -7~7의 정수로 줄인다. 큰 값을 잘라 낼 자리는 원래 방향에 가장 가까운 곳으로 고른다.
 function squeeze(row){
  let top=0,best,score=-1;
  for(const v of row)top=Math.max(top,Math.abs(v));
  for(const cut of [.4,.5,.6,.7,.8,.9,1]){
   let dot=0,size=0;
   const q=Int8Array.from(row,v=>{const x=Math.max(-7,Math.min(7,Math.round(v*7/(top*cut||1))));dot+=x*v;size+=x*x;return x});
   if(dot/Math.sqrt(size||1)>score){score=dot/Math.sqrt(size||1);best=q}
  }
  return best;
 }
 const list=await works(),every=cloud.rows(),rows=[...every.filter(r=>!r[2]),...every.filter(r=>r[2])]; // 덧붙인 줄은 뒤에 모은다
 const texts=[...list,...rows].map(([,text])=>text);
 if(texts.some(t=>!t?.trim()))throw Error('빈 글이 있어요.');
 const vectors=await Promise.all(models.map(([name])=>embed(name,texts)));
 models.forEach(([name,dim],m)=>{if(vectors[m].some(v=>v.length!==dim))throw Error(name)});
 const bytes=rows.length*4+models.reduce((n,[,dim])=>n+list.length*dim+rows.length*dim/2,0),data=new Uint8Array(bytes);
 data.set(new Uint8Array(Uint32Array.from(rows,([,text])=>window.createGuideCloud.print(text)).buffer));
 let at=rows.length*4;
 for(const table of vectors){
  for(const row of table.slice(0,list.length)){data.set(new Uint8Array(row.buffer),at);at+=row.length}
  for(const row of table.slice(list.length)){const q=squeeze(row);for(let k=0;k<q.length;k+=2)data[at++]=(q[k]+8)|(q[k+1]+8)<<4}
 }
 const sha256=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),b=>b.toString(16).padStart(2,'0')).join('');
 const index=JSON.stringify({made:new Date().toISOString().slice(0,10),models,works:list.map(([id])=>id),rows:rows.length,extra:rows.filter(r=>r[2]).length,file:'vectors-'+sha256.slice(0,14)+'.bin',bytes,sha256});
 if(save)for(const [name,body] of [['index.json',index],['vectors-'+sha256.slice(0,14)+'.bin',data]]){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body]));a.download=name;a.click();
  await new Promise(resolve=>setTimeout(resolve,800));
 }
 return {index,data};
};
if(!window.GUIDE_CLOUD_TEST)window.buildGuideCloud({step:console.log}).then(({index})=>console.log('다 만들었어요',JSON.parse(index).bytes,'바이트'),e=>console.error(e));
