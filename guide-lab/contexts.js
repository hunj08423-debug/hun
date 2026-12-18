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
const notes={
 w5343:['일이 의미를 잃을 때','일과 생계의 관계를 생각하는 독자','노동의 의미와 생계 사이의 긴장','실직 이후의 구체적인 생활 대책은 다루지 않는다.','급여나 성과로 사람의 가치를 판단하지 않는다.'],
 w9869:['일상의 몫','평범한 하루의 의미를 묻는 독자','먹고 마시고 일하는 일상의 기쁨','전도서에 대한 강사의 해석이다. 식사 준비나 일과를 짜는 절차는 없다.','기쁨을 느끼지 못하는 사람을 탓하지 않는다.'],
 'book-lewis-grief_2':['항변','상실 이후 신앙의 흔들림을 읽고 싶은 독자','하나님이 멀게 느껴지는 경험과 같은 비유의 변화','아내와 사별한 한 사람의 기록이다.','다른 사람의 슬픔이나 신앙이 같은 순서로 변해야 한다고 단정하지 않는다.'],
 p1_0:['무서운 대상','상실을 몸으로 겪는 당사자의 글을 찾는 독자','슬픔과 두려움, 일상의 수고','배우자와 사별한 사람의 경험이다.','신체 반응을 진단하거나 겉으로 일하는 모습을 회복의 척도로 쓰지 않는다.'],
 p1_2:['같은 집','가족마다 다른 애도 방식을 이해하려는 독자','당사자마다 다른 고통과 기록자의 시선','아이들의 속마음을 직접 확인한 기록이 아니다.','침묵을 동의로 읽거나 대화를 막지 않는다.'],
 p1_4:['영생을 믿는다는','믿음과 그리움을 함께 생각하는 독자','재회에 대한 믿음과 함께 지낸 구체적인 일상의 상실','아내와의 사별에서 나온 질문이다.','신앙이 약하다고 평가하거나 모든 종교적 위로를 금하지 않는다.'],
 p43_9:['찬양으로 끝나면','괴로움과 원망을 기도로 표현하고 싶은 독자','탄식과 찬양이 함께 있는 시편의 기도','시편의 배열에 대한 영어판 해설이다.','슬픔이 찬양으로 바뀌어야 할 시기나 순서를 정하지 않는다.'],
 p233_7:['기쁨을 택하면','기쁨과 슬픔이 공존할 수 있는지 묻는 독자','바울의 근심과 기쁨에 대한 해설','상실을 겪은 사람의 감정을 바꾸는 방법은 다루지 않는다.','당사자의 고백을 다른 사람에게 의무로 부과하지 않는다.'],
 'mere_3.6':['결혼의 약속','신앙 공동체의 결혼관과 시민법의 관계를 공부하는 독자','결혼에 대한 약속과 법적 요구의 구분','당시 영국의 논의다. 개인의 사정이나 오늘날의 법을 설명하지 않는다.','당사자의 책임을 판정하거나 교회의 합의로 일반화하지 않는다.'],
 'book-keller_1':['고통','고통과 정의에 대한 논증을 읽는 독자','고통을 부당하다고 느낄 때 전제하는 공정성','대화 중 경청하자는 제안은 편집자의 적용이다.','논증을 고통받는 이에게 바로 납득시키려 하지 않는다.'],
 'book-lewis-mere_2':['용서','용서와 잘못에 대한 판단을 함께 생각하는 독자','사람을 사랑하면서 행동에는 반대할 수 있는지 검토','관계 회복의 절차나 안전을 보장하지 않는다.','피해자에게 화해를 강요하지 않는다.']
};
// 활동 지시로 쓰인 기존 카드에서 자료 내용만 따로 정리한 메모. 원문 인용으로 쓰지 않는다.
const summaries={
 'yancey_2':'7장 발췌는 믿음을 실천할 때 늘어나는 책임을 다룬다. 8장 목차에는 하나님을 안다는 물음이 나온다.',
 'bonhoeffer_1':'2장은 아침 성경 읽기와 공동기도를 다루고 3장은 혼자 있는 시간을 다룬다.',
 'barclay-grace_1':'갈라디아서에서 서로 섬기는 일과 서로의 짐을 지는 일을 살핀다.',
 'barclay-grace_2':'로마서 4장 1~5절과 2장 10절이 독서 메모에 함께 제시된다.',
 'dunn-nt_2':'7장은 그리스도를 통해 예배자가 하나님께 다가가는 길을, 9장은 위기 속에서 요한이 예수께 둔 소망을 다룬다.',
 'dunn-jr_0':'도마복음과 공관복음의 유사한 전승을 역사 자료로 검토하는 문제다.',
 'dunn-jr_2':'당시 유대 집단들 사이의 논쟁과 성전·토라에 대한 공통 관심을 다룬다.',
 'king-israel_0':'서평에서는 집의 기둥과 공간 배치를 살핀다.',
 'barton-history_1':'두루마리와 코덱스의 차이, 널리 인정받은 글이 생긴 뒤에도 일부 책에 대한 논의가 이어진 과정을 살핀다.',
 'barton-history_2':'아담에서 그리스도로 이어지는 바울의 읽기와 아브라함의 후손과 땅을 중심에 놓는 유대교의 읽기가 나온다.',
 'fischer-ot_0':'쿰란의 성서 사본과 마소라 본문 및 다른 전승의 공통점과 차이를 살핀다.',
 'fischer-ot_2':'이사야서 21장 8절의 사자와 망대가 등장하는 표현을 통해 필사 과정에서 생기는 문제를 살핀다.',
 'drama_1':'막간에서는 다른 민족과 함께 하나님을 섬길 기대와 압제 후 다른 민족을 지배하려는 기대를 살핀다.',
 'drama_2':'4막에서는 예수와 소외된 이들의 식탁, 5막에서는 바울이 구분한 두 시대, 6막에서는 요한계시록이 그리는 역사를 다룬다.',
 'gordon-bible_2':'아프리카에서 하나님을 현지 언어로 부른 사례와 오순절 교인이 성경의 일을 오늘의 체험과 연결해 읽은 사례가 나온다.',
 'mcdonald-canon_0':'신약 저자와 초기 그리스도인이 구약을 인용할 때 그리스어 번역인 칠십인역을 사용한 사례가 나온다.',
 'mcdonald-canon_1':'교회가 이미 읽던 책과 공의회가 공식적으로 인정한 책의 관계를 다룬다.',
 'noll-turning_2':'1054년 이전부터 문화적 거리와 신학적 견해 차이, 교회 사이의 불신이 쌓였다는 설명이다.',
 'noll-turning_3':'보름스에서 루터의 선택과 설교 및 짧은 글을 통한 사상의 전달을 살핀다.',
 'wright-story_3':'고린도전서 13장에서 바울이 전하는 사랑 이야기를 다시 쓴 대목이다.',
 'deyoung-story_2':'요나서 4장 끝의 물음이 이 책에서는 꾸짖는 말로 바뀐다.'
};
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
