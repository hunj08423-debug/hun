// 공개 판정표와 자료 ID를 대조한다. 검색, 대화, 화면이 같은 목록을 사용한다.
(() => {
'use strict';
const catalog=window.GUIDE_CATALOG, {items,common}=window.QP_REVIEWS;
const mere='book-lewis-mere', records=new Map();
const status={y:'충족',p:'부분 확인',n:'확인 못 함',x:'미달'};
const stamp=t=>t.level==='강의 묶음'?'강의 묶음 기준 통과 · 일부 회차만 확인':t.level+' 기준 통과'+(t.errors?' · 곁가지 착오 '+t.errors+'곳':'');
const fullURL=d=>d.kind==='책'?d.url:d.url.split('&t=')[0];
const whole=d=>d.source==='기존 대표 위치'||d.profile?.link==='whole';
const label=d=>d.kind==='책'?d.title:d.at+' · '+d.title;
const pack=(...v)=>v.filter(Boolean).join(' · ');
const url=id=>'library.html?res='+encodeURIComponent(id);
for(const d of catalog.docs){
 const t=items[d.work],a=t&&common[t.key];
 if(d.hold||!a||a.state!=='기준 통과'||!/^https:\/\//.test(d.url))continue;
 if(t.level==='강의 묶음'){
  if(t.id!=='yt-kim'||d.work!=='sZ3lGWtxnmY'||d.workKey||!d.url.includes('v='+d.work+'&'))continue;
 }else if(t.id!==d.workKey||t.title!==d.workName)continue;
 if(!records.has(d.work)){
  const rows=a.rows.slice();
  if(t.key==='bp'){
   if(!t.checks.length)continue;
   rows.splice(2,0,['③','사실 주장','y',t.checks[0]]);
  }
  records.set(d.work,{...a,...t,rows,work:d.work,name:d.workName,author:d.author,kind:d.kind,
   reviewURL:url(t.id),url:fullURL(d),docs:[],notes:[]});
 }
 records.get(d.work).docs.push(d);
}
for(const rec of records.values()){
 const {work,docs,notes,rows}=rec, first=docs[0],deep=work===mere;
 rec.deep=deep;
 rec.scope=deep?'출판사 소개와 머리말, 공개 해설과 발췌를 정리했어요. 장별 제목은 찾기 쉽게 풀어 썼어요.':
  rec.level==='강의 묶음'?'강의 묶음에서 일부 회차를 확인했어요. 이 강의의 대목은 자동 자막을 정리했고 실제 음성 대조는 아직이에요.':
  docs.every(whole)?'영상 소개와 판정 기록을 바탕으로 이야기해요. 정확한 재생 위치는 확인하지 못했어요.':
  '자료 소개와 등록한 대목을 바탕으로 이야기해요. 대목마다 확인한 출처가 달라요.';
 if(deep){
  for(const n of window.MERE.notes){
   const title=pack(n.at,n.title);
   notes.push({...n,links:n.sources.map(k=>window.MERE.sources[k])});
   docs.push({...first,id:'mere_'+n.id,noteId:n.id,title,at:n.at,tags:title,
    guide:n.body,source:'독서 메모 · 공개 자료 요약',role:'독서 메모',limit:first.bound});
  }
 }else{
  notes.push({id:'about',title:'어떤 자료인가요?',body:pack(rec.name,rec.author,first.summary||rec.view,rec.scope),
   links:[[rec.kind==='책'?'책 정보':'전체 영상',rec.url]]});
 }
 for(const d of docs){
  if(d.noteId)continue;
  if(whole(d)){d.noteId='about';continue}
  d.noteId='n'+(notes.length+1);
  notes.push({id:d.noteId,title:label(d),body:pack(d.source,d.profile?.stated||d.guide||'제목만 등록했어요.'),
   reading:d.limit?(d.kind==='책'?'이런 쓰임은 피해주세요 · ':'')+d.limit:'',links:[[d.kind==='책'?'책 정보':'해당 대목 재생',d.url]]});
 }
 const review=pack(stamp(rec),rec.std,rec.date,'자료 기준표 1판 초안',rec.lead,
  rows.map(([no,name,m,s])=>no+name+' '+status[m]+(no==='③'?' '+s:'')).join(', '),rec.limits[0]);
 notes.push({id:'review',title:'선정 기준과 통과 근거',body:review,links:[['판정표 전체 보기',rec.reviewURL]]});
 for(const [name,txt] of rec.checks.slice(1)){
  notes.push({id:'v'+notes.length,title:'판정 기록 · '+name,body:txt,links:[['판정표 전체 보기',rec.reviewURL]]});
 }
 if(rec.warning||first.bound)notes.push({id:'limits',title:'읽을 때 유의할 점',body:pack(rec.warning,first.bound&&'권하지 않는 쓰임 · '+first.bound),links:[['판정표 전체 보기',rec.reviewURL]]});
}
catalog.docs=Array.from(records.values()).flatMap(x=>x.docs);
const ids=new Set(catalog.docs.map(x=>x.id));
catalog.links=catalog.links.filter(([a,b])=>ids.has(a)&&ids.has(b));
window.GUIDE_LIBRARY={records,mere,stamp,status};
})();
