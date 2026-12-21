// 자료 기록과 편집자의 독서 안내를 분리한다. 어떤 항목도 추천 허가 목록으로 쓰지 않는다.
(()=>{
'use strict';
const {records}=window.GUIDE_LIBRARY;
const uses=new Map();
for(const [work,targets,example,warning] of window.GUIDE_USES||[]){
 for(const [id,heading] of targets){
  if(!uses.has(id))uses.set(id,[]);
  uses.get(id).push({work,heading,example,warning});
 }
}
// 개별 보강은 기존 요약과 한계에서 확인한 범위만 쓴다. 순번이 바뀐 자료에 잘못 붙지 않도록 표제도 대조한다.
// 표제 단서, 예상 독자, 읽어 볼 관점, 적용 한계, 오용 주의
const notes=globalThis.CC_read_notes;
// 활동 지시로 쓰인 기존 카드에서 자료 내용만 따로 정리한 메모. 원문 인용으로 쓰지 않는다.
const summaries=globalThis.CC_read_summaries;
const distinct=(...v)=>[...new Set(v.filter(Boolean))].join(' · ');
// 초기 독서 카드에서 독자 활동과 본문 요약이 한 필드에 섞인 경우, 대조한 문장까지만 근거로 제공한다.
const splitAfter=new Map();
for(const [n,keys] of [
 [1,'lewis-grief_0 bonhoeffer_2 drama_0 fischer-ot_1 keller_0 keller_1 keller_2 lewis-grief_1 lewis-pain_2 keller2_0 keller2_2 lewis-mere_0 lewis-mere_1 lewis-mere_3 yancey_1 yancey_2 bonhoeffer_0 bonhoeffer_1 barclay-grace_0 barclay-grace_1 barclay-grace_2 dunn-nt_2 barclay-gift_0 barclay-gift_2 dunn-jr_1 dunn-jr_2 king-israel_2 cline-arch_0 cline-arch_2 lexham-gospels_0 lexham-gospels_1 lexham-gospels_2 barton-history_0 pelikan-bible_0 pelikan-bible_2 dever-lives_0 dever-lives_2 gordon-bible_0 gordon-bible_2 mcdonald-canon_0 mcdonald-canon_1 mcdonald-canon_2 noll-turning_0 noll-turning_1 noll-turning_2 wright-story_0 wright-story_1 wright-story_2 deyoung-story_0 deyoung-story_1 deyoung-story_2'],
 [2,'lewis-pain_1 lewis-grief_2 lewis-mere_2 king-israel_1 cline-arch_1 dever-lives_1 gordon-bible_1']
])for(const key of keys.split(' '))splitAfter.set('book-'+key,n);
for(const rec of records.values()){
 const byNote=new Map(rec.notes.map(n=>[n.id,n]));
 for(const d of rec.docs){
  const p=d.profile||{},row=notes[d.id];
  const [,reader,use,gap,risk]=row&&d.title.includes(row[0])?row:[];
  const examples=(uses.get(d.id)||[]).filter(t=>t.work===rec.id&&t.heading===d.heading);
  const note=byNote.get(d.noteId),sentences=(d.guide||'').split(/(?<=[.?!])\s+/u),end=splitAfter.get(d.id)??sentences.length;
  const summary=d.id.startsWith('book-')&&summaries[d.id.slice(5)];
  const reviewed=sentences.slice(0,end).join(' ');
  const body=summary||((d.kind==='강의'||d.id==='book-lewis-pain_1')&&reviewed)||p.stated||reviewed;
  const editorial=summary?d.guide:sentences.slice(end).join(' ');
  const location=d.source!=='기존 대표 위치'&&p.link!=='whole';
  const origin=d.heading?d.role:d.source==='기존 대표 위치'?'':d.source;
  const source=(origin&&p.source?.includes(origin)?p.source:distinct(origin,p.source))||'자료 소개';
  const context={
   body,location,source,voice:p.voice||d.role,
   reader:reader||p.audience||rec.forWhom,
   use:distinct(use,p.use,...examples.map(t=>t.example)),editorial,
   limit:distinct(gap,p.gap,d.limit,note?.reading?.replace(/^이런 쓰임은 피해주세요 · /,'')),
   risk:distinct(risk,p.impact,...examples.map(t=>t.warning),d.bound,rec.warning)
  };
  d.context=context;
  // 상세 대화도 같은 본문과 편집 의견을 쓴다. 작품 소개 메모 하나에 여러 위치를 덮어쓰지 않는다.
  if(note&&note.id!=='about'&&body)note.context=context;
 }
}
})();
