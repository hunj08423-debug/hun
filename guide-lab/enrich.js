// 검토한 같은 작품에만 메모를 붙인다. 외국어판의 시각을 한국어 영상에 쓰지 않는다.
(()=>{
'use strict';
const extra=window.GUIDE_EXTRA;
if(!extra)return;
const {records}=GUIDE_LIBRARY,{docs,base}=GUIDE_CATALOG;
const allowed=new Set(base),workIds=new Set([...records.values()].map(r=>r.id));
const add=new Map(),seen=new Set(docs.map(d=>d.id));
for(const x of extra.videos){
 const {work,id,title,author,url,checks,subject,summary,fit,bound,tags}=x;
 const common=QP_REVIEWS.common.bp;
 if(common.state!=='기준 통과'||!allowed.has(id)||workIds.has(id)||!checks[0]||
    !id.startsWith('bp-')||records.has(work)||add.has(work)||url!=='https://www.youtube.com/watch?v='+work)return;
 const rows=common.rows.slice();
 rows.splice(2,0,['③','사실 주장','y',checks[0]]);
 const scope='영상 소개와 판정 기록을 확인했어요. 영어판을 대조한 메모도 있지만 한국어 재생 위치는 확인하지 못했어요.';
 const notes=[{id:'about',title:'어떤 자료인가요?',body:[title,author,summary,scope].join(' · '),links:[['전체 영상',url]]}];
 const rec={...common,...x,key:'bp',level:'영상별',kind:'영상',name:title,deep:false,scope,rows,notes,
   reviewURL:'library.html?res='+encodeURIComponent(id),docs:[]};
 const d={id:'overview_'+id,work,workName:title,workKey:id,author,kind:rec.kind,url,summary,fit,bound,tags,
   title:subject,at:'',role:'영상 소개',guide:'',limit:'',source:'기존 대표 위치',noteId:'about'};
 add.set(work,rec);workIds.add(id);rec.docs.push(d);seen.add(d.id);
}
const staged=[];
for(const [id,work,title,guide,limit,heading] of extra.rows){
 const rec=records.get(work)||add.get(work);
 if(!rec||rec.state!=='기준 통과'||!allowed.has(rec.id)||seen.has(id)||!guide||!heading)return;
 const first=rec.docs[0],book=rec.kind==='책',lecture=rec.level==='강의 묶음';
 const role=book?'공개 자료 독서 메모':lecture?'해당 강의 자동 자막 · 실청 전':'영어판 대본 · 한국어 위치 미확인';
 const d={id,work,kind:rec.kind,workName:rec.name,author:rec.author,workKey:first.workKey,url:rec.url,
  summary:first.summary,fit:first.fit,bound:first.bound,avoidFor:first.avoidFor,
  at:'',title,heading,role,guide,limit,tags:'',source:book?'공개 발췌·독서 메모':'기존 대표 위치',noteId:id};
 const note={id,title:heading,body:role+' · '+guide,reading:limit,links:[[book?'책 정보':'전체 영상',rec.url]]};
 staged.push({d,note,rec});seen.add(id);
}
for(const {d,note,rec} of staged){
 rec.docs.push(d);rec.notes.push(note);
 if(!add.has(d.work))docs.push(d);
}
for(const [work,r] of add){
 records.set(work,r);docs.push(...r.docs);
}
const entries=()=>docs.map(d=>[d.id,[d.title.split(' · ').at(-1),d.profile?.stated||d.guide||d.summary||'',d.workName]
 .filter(Boolean).join(' ').normalize('NFKC').replace(/\s+/gu,' ').trim()]);
window.GUIDE_SEMANTIC={entries,catalog:extra.catalog,sha256:extra.sha256};
delete window.GUIDE_EXTRA;
})();
