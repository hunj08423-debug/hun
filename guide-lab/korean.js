// 한국어 영상에서 실제로 들리는 말을 대목마다 정리한 기록을 기존 메모에 잇는다. 기록은 비공개 자료실에서 온다.
// 2026-12-28 지훈님 요청(10:53 '네, 하세요') — 영상 메모는 영어판 대본과 문헌을 읽고 적은 것이어서, 한국어 더빙판을 보신 선생님께 영상에 없는 말을 전할 수 있었다.
// (「시험」의 한국어판은 사십 일을 금식했다고만 하는데 메모에는 음식과 물을 모두 끊었다고 적혀 있었다.)
// 한국어 영상에서 들은 말이 있는 대목은 그것을 요지로 쓰고 재생 위치를 단다. 예전 메모는 english에 그대로 남긴다.
// 찾기는 예전 제목과 메모(found)로 한다. 그 글을 바꾸면 미리 계산해 둔 ‘뜻으로 찾기’ 색인과 어긋난다.
(()=>{
'use strict';
const pack=window.GUIDE_KOREAN;
delete window.GUIDE_KOREAN;
if(pack?.version!==1||!Array.isArray(pack.rows))return;
const {records}=window.GUIDE_LIBRARY,docs=new Map(window.GUIDE_CATALOG.docs.map(d=>[d.id,d])),works=new Set();
let count=0;
const fingerprint=s=>{
 let v=2166136261;
 for(let i=0;i<s.length;i++)v=Math.imul(v^s.charCodeAt(i),16777619);
 return (v>>>0).toString(36);
};
const clock=n=>[n>=3600&&Math.floor(n/3600),n>=3600?String(Math.floor(n/60)%60).padStart(2,'0'):Math.floor(n/60),String(n%60).padStart(2,'0')].filter(v=>v!==false).join(':');
for(const row of pack.rows){
 if(!Array.isArray(row))continue;
 // [메모, 예전 메모의 지문, 시작(초), 한국어 영상이 한 말, 영상이 답하지 않는 제목을 바꿀 새 제목]
 const [id,match,start,said,ask]=row,d=docs.get(id),c=d?.context,rec=records.get(d?.work),note=rec?.notes.find(n=>n.id===id);
 // 메모가 그 사이 바뀌었거나 다른 자료를 가리키면 잇지 않고 예전 메모를 그대로 쓴다.
 if(!c?.body||note?.context!==c||d.comparison||rec.kind!=='영상'||fingerprint(c.body)!==match)continue;
 if(!Number.isInteger(start)||start<0||typeof said!=='string'||said.length<20||said.length>400||ask!==undefined&&(typeof ask!=='string'||ask.length<5||ask.length>60))continue;
 d.found={title:d.title,heading:d.heading,body:c.body};
 if(ask){c.asked=d.title;d.title=d.heading=note.title=ask}
 Object.assign(c,{english:c.body,from:c.source,body:said,source:'한국어 영상에서 들은 말',voice:'한국어 영상',location:true,
  limit:(c.limit||'').replace(/영어판 근거 · 한국어 시각 미확인\.?\s*/,'')});
 d.source='한국어 영상';d.at=note.clock=clock(start);
 d.url=c.play=d.url.split('&t=')[0]+'&t='+start+'s';
 works.add(rec);count++;
}
for(const rec of works)rec.scope='한국어 영상의 말을 AI로 받아 적어 대목마다 정리했어요. 재생 위치는 몇 초쯤 다를 수 있어요.'+
 (rec.docs.some(d=>/^p\d/.test(d.id)&&!d.comparison&&!d.context.english)?' 한국어 영상에서 확인하지 못한 대목에는 다른 출처를 적어 두었어요.':'');
window.GUIDE_HEARD={works:works.size,notes:count};
})();
