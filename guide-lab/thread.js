// Recent dialogue and the catalogue are separate from this small, user-editable record.
// Anything held only in localName stays out of prompts, recoveries and saved chats.
(()=>{
'use strict';
const records=()=>window.GUIDE_LIBRARY.records;
const norm=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^가-힣a-z0-9]/g,'');
const prior=h=>h.at(-1)?.memory||{};
const pending=new WeakMap();
let localName='';
function clear(){
 localName='';
 window.GUIDE_RERANK?.reset?.();
}
function fresh(q){
 return /(?:전혀|완전히|아예)\s*다른\s*(?:주제|질문|얘기)|(?:이전|앞의?)\s*(?:대화|조건).{0,9}(?:잊고|초기화)/.test(q)||
  window.ASK_THREAD.fresh(q)&&!/(?:책|영상|강의|자료|도서)\s*(?:얘기|이야기)는?\s*여기까지/.test(q);
}
function mask(text){
 // Only treat a declaration as a name. "모임 이름이 뭐였죠?" is a question.
 const values=[];
 const masked=text.normalize('NFC').replace(/((?:(?:모임|동아리|독서회|소그룹)의?\s*(?:이름|명칭|별명)|모임명)(?:은|이|을)?\s*)(?:[‘“"'「]([^’”"'」\n]{1,32})[’”"'」]|([가-힣A-Za-z0-9]{2,24}?)(?=이라고|이라[서고]|이고|이며|입니다|이에요|예요|으로|로\s|[.,!]|$))/g,
  (all,prefix,quoted,bare)=>{
   const value=(quoted||bare).trim();
   if(!value||!quoted&&/^(?:뭐|무엇|어떻게|여러|기억|다시|궁금|알려)/.test(value))return all;
   values.push(value);
   return prefix+'[모임명]';
  });
 let q=masked;
 for(const value of [localName,...values])if(value)q=q.replaceAll(value,'[모임명]');
 return {q,name:values.at(-1)};
}
function commit({name},reset){
 if(reset)clear();
 if(name)localName=name;
}
const asName=id=>records().get(id)?.name;
const asAuthor=id=>[...records().values()].find(r=>norm(r.author)===id)?.author;
const firstOf=(m,q)=>m.first?.[/(?:처음|첫).{0,12}(영상|강의)/.test(q)?'video':/(?:처음|첫).{0,12}(책|도서)/.test(q)?'book':'any'];
function returning(h,q){
 const m=prior(h);
 if(!m.first||!/(?:처음|첫\s*(?:번째|책|자료|영상|강의)).{0,32}(?:돌아|다시\s*(?:읽|보|살펴|사용)|내용만|에서만)/.test(q))return;
 if(/(?:처음|첫).{0,14}(?:책|영상|자료|강의)(?:을|를|은|는)?\s*(?:말고|제외|빼)/.test(q))return;
 return firstOf(m,q);
}
const durationText=seconds=>[seconds>=60?Math.floor(seconds/60)+'분':'',seconds%60?seconds%60+'초':''].filter(Boolean).join(' ');
function summary(m={}){
 const v=m.video||{};
 return {처음목적:m.purpose,독자:m.reader,모임요일:m.day,
  영상조건:[v.duration&&((v.duration.soft?'선호 ':'')+durationText(v.duration.seconds)+' '+(v.duration.strict?'미만':'이내')),v.free&&(v.free.soft?'무료 선호':'무료'),v.lang?.name,v.track].filter(Boolean).join(' '),
  처음자료:asName(m.first?.any?.id),앞서본자료:m.recent?.map(asName).filter(Boolean),
  추천제외저자:m.authors?.map(asAuthor).filter(Boolean),추천제외작품:m.works?.map(asName).filter(Boolean)};
}
function prompt(h){
 return '\n현재 대화에만 쓰는 기록(자료 근거가 아님) '+JSON.stringify(summary(prior(h)))+
 '\n정정과 이번 요청을 우선한다. 자료 전환은 새 주제가 아니다. 단일 자료의 내용 질문은 subject에 해당 번호, 다른 자료 추천은 0. 목록의 전체 길이·언어·비용·권장 대상만 묻고 장면이나 내용은 묻지 않으면 추가 필드 metadataOnly=true. 조건을 회상하며 다른 일을 요청하면 그 일도 처리한다. 모임명과 일정 안내는 화면이 따로 처리하니 답변과 검색문에서 제외한다. 추가 JSON 필드 change에 현재 질문에서 명시한 변경만 기록한다. {"excludeAuthor":"","excludeTitle":"","includeAuthor":"","includeTitle":"","once":false,"day":"","purpose":"","reader":""}. 저자와 제목은 현재 질문이나 기록에서 그대로, 일시적 변경만 once=true. day는 모임 요일, purpose와 reader는 모임 목적과 독자를 현재 질문에서 그대로 짧게 복사한다. 변경 없으면 빈 문자열.';
}
function timeText(q){
 const n='영일이삼사오육칠팔구';
 return q.replace(/(^|[^가-힣])([일이삼사오육칠팔구]?십[일이삼사오육칠팔구]?|[일이삼사오육칠팔구])\s*분(?=\s*(?:이하|이내|미만|까지|짜리|안에|보다|을?\s*넘))/g,(_,p,x)=>{
  const [a,b]=x.split('십');
  return p+(b===undefined?n.indexOf(a):(n.indexOf(a)||1)*10+n.indexOf(b))+'분';
 });
}
const temporary=/(?:이번|지금|오늘)\s*(?:한\s*번|질문|요청|차례)?\s*만/;
const removing=/(?:제외|빼\s*고|빼\s*주|말고|이외|대신|추천하지|이미\s*(?:본|읽|봐|봤))/;
const releasing=/(?:풀어|풀겠|풀고|해제|철회|취소|다시.{0,12}(?:포함|넣|괜찮|허용)|포함해|포함하)/;
function apply(i,raw,q,h,limits){
 const old=prior(h),op=raw.change||{},m={...old};
 const text=norm(q),items=[...records().values()];
 const works=new Set(m.works),authors=new Set(m.authors);
 const once=temporary.test(q)||op.once===true&&/(?:잠깐|이번에|한\s*번|일시)/.test(q);
 const explicit=(s,max)=>typeof s==='string'&&s.length>=2&&s.length<=max&&q.includes(s);
 if(!m.purpose&&explicit(op.purpose,65))m.purpose=op.purpose;
 if(explicit(op.reader,30))m.reader=op.reader;
 const day=q.match(/[월화수목금토일]요일/g)?.at(-1);
 if(day&&(day===op.day||/모임|모이|모입|일정|요일.{0,8}(?:바뀌|바꾸|변경|정정)/.test(q)))m.day=day;
 // Only catalogue IDs may be used. A release never removes unrelated filters.
 const authorFor=value=>items.find(r=>norm(r.author)&&norm(r.author)===norm(value));
 const titleFor=value=>items.find(r=>norm(r.name)===norm(value));
 const author=authorFor(op.excludeAuthor),work=titleFor(op.excludeTitle);
 const known=r=>r&&(text.includes(norm(r.name))||old.recent?.includes(r.work));
 if(releasing.test(q)){
  const a=authorFor(op.includeAuthor),w=titleFor(op.includeTitle);
  for(const k of authors){
   const surname=norm(asAuthor(k)?.split(/\s+/).at(-1));
   const named=op.includeAuthor?norm(a?.author)===k:text.includes(k);
   const short=surname.length>=2&&text.includes(surname)&&[...authors].filter(key=>key.endsWith(surname)).length===1;
   if(named||short)authors.delete(k);
  }
  for(const id of works)if(w?w.work===id:text.includes(norm(asName(id))))works.delete(id);
  if(/(?:모든|전체|전부|모두)\s*(?:제외|제한)\s*조건|제외\s*조건을?\s*(?:모두|전부)/.test(q)){authors.clear();works.clear()}
  else if(/(?:저자|작가)\s*(?:제외|제한)/.test(q)&&old.authors?.length===1)authors.clear();
  else if(/(?:책|작품|자료).{0,10}제외\s*조건/.test(q)&&old.works?.length===1)works.clear();
 }
 if(removing.test(q)){
  if(author&&(text.includes(norm(author.author))||old.recent?.some(id=>records().get(id)?.author===author.author)))authors.add(norm(author.author));
  if(known(work))works.add(work.work);
 }
 // Legacy resolver handles ordinals and "the books you just showed me".
 // Skipping a recent work to find another is temporary. A separate
 // author/title exclusion in that same request still goes into memory.
 const another=/다른\s*(?:책|자료|영상|저자|작가|도서|강의)/.test(q);
 const lookupOnly=another&&(!removing.test(q)||!!(author||work));
 const durableWorks=[...works],durableAuthors=[...authors];
 if(!releasing.test(q)){
  for(const id of i.excludeWorks)works.add(id);
  for(const id of i.excludeAuthors)authors.add(id);
 }
 i.excludeWorks=[...works];i.excludeAuthors=[...authors];
 m.works=once?old.works||[]:lookupOnly?durableWorks:i.excludeWorks;
 m.authors=once?old.authors||[]:lookupOnly?durableAuthors:i.excludeAuthors;

 const medium=raw.medium;
 if(['video','book'].includes(medium)&&!i.dual&&
  (medium==='book'?/책|도서|권|읽/.test(q):/영상|강의|시청|상영/.test(q))){
  i.medium=medium;i.excludedMedia=i.excludedMedia.filter(x=>x!==medium);
  i.media={...i.media,required:medium,excluded:i.excludedMedia};
 }
 const targeted=Number(raw.subject)>0||returning(h,q);
 if(!targeted&&!once&&old.medium&&i.follow&&!i.dual&&!i.broader&&!/(?:책|영상|도서|강의|자료로|매체|형식|상관없|아무거나|한\s*[편권])/.test(q)){
  i.medium=old.medium;
  i.excludedMedia=i.excludedMedia.filter(v=>v!==i.medium);
  i.media={...i.media,required:i.medium,excluded:i.excludedMedia};
 }
 if(!once&&!targeted&&i.medium!=='any')m.medium=i.medium;
 if(/(?:영상|상영).{0,12}(?:조건|제한).{0,8}(?:내려놓|해제|없애|풀|취소)/.test(q))delete m.video;
 if(i.medium==='video'){
  i.limits=limits(timeText(q),m.video);
  if(!once)m.video=i.limits;
 }else if(i.medium==='book'){
  // A running time and playback requirements belong to video, even after switching back.
  i.limits=/영상|강의|상영/.test(q)?{}:limits(q);
  delete i.limits.duration;delete i.limits.track;
 }
 pending.set(i,m);
}
// Duration and audience come from the verified catalogue, never generated timestamps.
function details(q,plan){
 const rec=records().get(plan.discuss);
 if(!rec||rec.kind==='책'||!/(?:길이|분량|상영\s*시간|재생\s*시간|몇\s*분|권장\s*(?:대상|연령)|언어|무료|비용)/.test(q))return;
 if(!plan.metadataOnly&&!/(?:길이|분량|재생\s*시간)(?:와|과|랑)?\s*(?:대상|연령)?만/.test(q))return;
 const info=window.GUIDE_CHAT.verified(rec.docs[0]);
 if(!info)return;
 const say='자료실에서 확인한 『'+rec.name+'』 정보예요.\n'+info;
 return {say,cards:[],parts:[{kind:'talk',t:say,r:[]}],refs:[],carried:[],calls:1,decision:'목록 정보 확인'};
}
const asksName=q=>/(?:모임|동아리|독서회|소그룹).{0,6}(?:이름|명칭|별명)|모임명/.test(q)&&!q.includes('[모임명]');
function finish(q,h,answer){
 const m=pending.get(answer.intent);
 if(!m||answer.safety)return answer;
 m.first={...m.first};
 const recent=[];
 for(const c of answer.cards||[]){
  if(!records().has(c.work))continue;
  const ref={id:c.work,note:c.noteId};
  m.first.any??=ref;
  m.first[c.kind==='책'?'book':'video']??=ref;
  recent.push(c.work);
 }
 if(answer.talkWork)recent.push(answer.talkWork);
 m.recent=[...new Set([...recent,...(m.recent||[])])].slice(0,8);
 // The model cannot know a local alias. Never show a guess as a second answer.
 if(asksName(q)&&answer.parts){
  const parts=answer.parts.filter(p=>p.kind!=='talk'||p.r?.length||!/(?:모임|동아리|독서회|소그룹).{0,9}(?:이름|명칭|별명|요일)|모임명|\[이름\]/.test(p.t));
  answer={...answer,parts,say:parts.map(p=>p.t).join('\n\n')};
 }
 return {...answer,memory:m};
}
function notice(q,m){
 if(!m)return '';
 const labels=[];
 if(asksName(q))labels.push(localName?'모임 이름은 ‘'+localName+'’입니다.':'이 탭에서 모임 이름을 확인할 수 없어요.');
 if(/(?<![월화수목금토일])요일|일정\s*확인/.test(q)&&m.day)labels.push('모이는 날은 '+m.day+'이에요.');
 if(/(?:시간|길이).{0,8}(?:상한|최대|제한|얼마)/.test(q)&&m.video?.duration)labels.push('영상 길이는 '+durationText(m.video.duration.seconds)+' '+(m.video.duration.strict?'미만':'이내')+'예요.');
 if(/(?:누구|무엇|기억|제목이\s*뭐)/.test(q)&&/제외|추천하지|빼\s*달/.test(q)){
  const names=[...(m.authors||[]).map(asAuthor),...(m.works||[]).map(asName)].filter(Boolean);
  if(names.length)labels.push('추천에서 빼 달라고 하신 건 '+names.join(', ')+'입니다.');
 }
 return labels.join(' ');
}
window.GUIDE_THREAD={details,asksName,clear,mask,commit,fresh,returning,prior,summary,prompt,apply,finish,notice,local:()=>localName,forgetName:()=>{localName=''}};
})();
