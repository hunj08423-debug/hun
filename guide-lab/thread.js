// Recent dialogue and the catalogue are separate from this small, user-editable record.
// Anything held only in localName stays out of prompts, recoveries and saved chats.
function createGuideThread(window){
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
const cleanText=text=>text.normalize('NFC').replace(/[\u200b-\u200f\u202a-\u202e\u2060\ufeff]/g,'').trim();
function alias(text){
 const value=cleanText(text).replace(/\s+/g,' ');
 if(!/^[가-힣a-zA-Z0-9][가-힣a-zA-Z0-9 ·_-]{1,31}$/.test(value)||!/[가-힣a-zA-Z]/.test(value)||/\d{4}/.test(value))return '';
 return window.GUIDE_CHAT.safe(value)===value?value:'';
}
function hideName(q,value){
 const pattern=Array.from(value.replace(/\s/g,'')).join('\\s*');
 return q.replace(new RegExp(pattern,'gi'),'[모임명]');
}
function mask(text){
 // Only treat a declaration as a name. "모임 이름이 뭐였죠?" is a question.
 const values=[];
 let uncertain=false;
 const take=value=>{
  const name=localName&&norm(value)===norm(localName)?localName:alias(value);
  if(name)values.push(name);
  else uncertain=true;
  return '[모임명]';
 };
 let q=cleanText(text).replace(/((?:(?:모임|동아리|독서회|소그룹)의?\s*(?:이름|명칭|별명|별칭)|모임명)(?:은|이|을)?\s*[:：]?\s*)(?:[‘“"'「]([^’”"'」\n]+)[’”"'」]|([가-힣A-Za-z0-9_-]+?)(?=이라고|이라[서고]|이고|이며|입니다|이에요|예요|으로|로\s|[.,!]|$))/g,
  (all,prefix,quoted,bare)=>{
   const value=(quoted||bare).trim();
   if(!quoted&&/^(?:뭐|무엇|어떻게|여러|기억|다시|궁금|알려|확인|잊|몰라|없|바뀌|변경|정정)/.test(value))return all;
   return prefix+take(value);
  });
 // Only infer an informal alias from a quoted label or a possessive introduction.
 q=q.replace(/[‘“"'「]([^’”"'」\n]+)[’”"'」](?=\s*(?:모임|동아리|독서회|소그룹))/g,(_,value)=>take(value))
  .replace(/((?:저희|우리)\s+)([가-힣A-Za-z0-9_-]{2,32})(?=\s+(?:모임|소그룹|독서회|동아리))/g,(all,prefix,value)=>{
   if(/^(?:청년부?|대학부?|학생부?|중고등부|고등부|중등부|초등부|교회|학교|교사|가족|친구|소그룹|독서|성경|기도|공부|주일|이번|다음|작은|새로운|[월화수목금토일]요일)$/.test(value))return all;
   return prefix+take(value);
  });
 for(const value of [localName,...values].filter(Boolean).sort((a,b)=>b.length-a.length))q=hideName(q,value);
 // Do not send a partially parsed declaration, e.g. an unquoted multi-word name.
 if(/(?:(?:모임|동아리|독서회|소그룹)의?\s*(?:이름|명칭|별명|별칭)|모임명)(?:은|이|을|[:：])\s*(?!\s|\[|뭐|무엇|어떻|여러|기억|다시|궁금|알려|확인|잊|몰라|없|바뀌|변경|정정)[^.!?]{1,55}(?:입니다|이에요|예요|이고|이라고|으로\s*바|$)/.test(q))uncertain=true;
 const registerOnly=values.length>0&&/^(?:(?:우리|저희)\s*)?(?:(?:모임|동아리|독서회|소그룹)의?\s*(?:이름|명칭|별명|별칭)|모임명)(?:은|이|을)?\s*[:：]?\s*\[모임명\](?:입니다|이에요|예요)?[.!]*$/.test(q);
 return {q,name:values.at(-1),uncertain,registerOnly};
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

 // 2026-12-23 지훈님 요청(20:12) — '책들이 있나요? 영상도 좋고요'처럼 둘 다 반긴 질문은 어느 한쪽으로 좁히지 않고, 앞서 기억한 '책만·영상만' 조건도 지운다.
 const medium=raw.medium;
 if(['video','book'].includes(medium)&&!i.dual&&!i.media?.open&&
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
 else if(!once&&i.media?.open)delete m.medium;
 if(/(?:영상|상영).{0,12}(?:조건|제한).{0,8}(?:내려놓|해제|없애|풀|취소)/.test(q))delete m.video;
 if(i.medium==='video'){
  i.limits=limits(timeText(q),m.video);
  // A number the reader is checking in an open video is not a new maximum.
  if(targeted&&!/(?:이내|이하|미만|까지|넘지|상관\s*없|무관|제한\s*없)|(?:제한|상한|최대).{0,6}\d+\s*(?:시간|분|초)/.test(timeText(q))){
   if(m.video?.duration)i.limits.duration=m.video.duration;
   else delete i.limits.duration;
  }
  if(!once)m.video=i.limits;
 }else if(i.medium==='book'){
  // A running time and playback requirements belong to video, even after switching back.
  i.limits=/영상|강의|상영/.test(q)?{}:limits(q);
  delete i.limits.duration;delete i.limits.track;
 }
 pending.set(i,m);
}
// Keep running time, a viewing limit and points in the transcript independent.
function videoRequest(q){
 const position=/(?:몇\s*[분초]\s*(?:쯤|경)?\s*(?:부터|에|대|지점)|어디부터|언제부터)|재생\s*위치|시작\s*(?:시각|시간|지점)|타임(?:스탬프|코드)|(?:장면|부분|대목|구간).{0,14}(?:몇\s*[분초]|위치|시각|언제)|\d+\s*(?:분|초)\s*부터/.test(q);
 const total=/(?:길이|분량|상영\s*시간|재생\s*시간|몇\s*분짜리|(?:총|전체)(?:는|가|로)?\s*(?:몇\s*분|시간)|러닝\s*타임)/.test(q)||!position&&/몇\s*분/.test(q);
 return {position,total};
}
function timedCaption(d){
 if(!d.noteId||d.noteId==='about'||d.profile?.link==='whole'||!/^(?:자막 기준|자동 자막|한국어 영상)/.test(d.source))return false;
 const start=d.at?.split('~')[0];
 if(!/^(?:\d+:)?\d+:[0-5]\d$/.test(start))return false;
 const seconds=start.split(':').reduce((sum,v)=>sum*60+Number(v),0);
 const duration=window.GUIDE_CHAT.durationSeconds(d);
 return (!duration||seconds<duration)&&seconds===Number(d.url?.match(/[?&]t=(\d+)s?(?:&|$)/)?.[1]);
}
function catalogueText(rec,plan){
 const doc=rec.docs[0],info=window.GUIDE_CHAT.verified(doc);
 const seconds=window.GUIDE_CHAT.durationSeconds(doc);
 const cap=pending.get(plan.intent)?.video?.duration;
 const lines=['자료실에서 확인한 『'+rec.name+'』 정보예요.',info];
 if(!seconds)lines.push('전체 재생 시간은 확인하지 못했어요.');
 else if(cap){
  const fits=cap.strict?seconds<cap.seconds:seconds<=cap.seconds;
  lines.push((cap.soft?'원하신 ':'정하신 ')+durationText(cap.seconds)+(cap.strict?' 미만':' 이내')+' 조건에 '+(fits?'맞아요.':'맞지 않아요.'));
 }
 return lines.filter(Boolean).join('\n');
}
function details(q,plan){
 const rec=records().get(plan.discuss);
 const {position,total}=videoRequest(q);
 if(!rec||rec.site||rec.kind==='책'||position||!total&&!/(?:권장\s*(?:대상|연령)|언어|무료|비용)/.test(q))return;
 if(/(?:내용|주제|장면|줄거리|의미|대목|이유|메시지|교훈|본문)(?:도|을|를|은|는|이|가)?\s*(?:함께|같이|간단히|자세히|어떻게|알려|설명|궁금|요약|무엇|뭐)/.test(q))return;
 if(!plan.metadataOnly&&!/(?:길이|분량|재생\s*시간)(?:와|과|랑)?\s*(?:대상|연령)?만/.test(q))return;
 const say=catalogueText(rec,plan);
 return {say,cards:[],parts:[{kind:'talk',t:say,r:[]}],refs:[],carried:[],calls:1,decision:'목록 정보 확인'};
}
function addVideoFacts(q,plan,answer){
 const rec=records().get(plan.discuss);
 if(!rec||rec.site||rec.kind==='책'||answer.safety||answer.decision==='목록 정보 확인')return answer;
 const {position,total}=videoRequest(q);
 if(!position&&!total)return answer;
 const parts=[...answer.parts];
 if(total)parts.unshift({kind:'talk',t:catalogueText(rec,plan),r:[]});
 if(position){
  const times=rec.docs.filter(d=>answer.refs.includes(d.noteId)&&timedCaption(d));
  // 2026-12-28 지훈님 요청(10:53 '네, 하세요') — 한국어 영상에서 들은 말을 붙인 대목(korean.js)은 어느 이야기가 언제 나오는지 함께 적는다.
  const t=times.length?times.every(d=>d.source==='한국어 영상')?'한국어 영상에서 나오는 자리예요. '+times.map(d=>d.at+' ‘'+(d.heading||d.title)+'’').join(', ')+'. 몇 초쯤 다를 수 있어요.':
   '답변에 연결된 대목의 자막 위치예요. '+times.map(d=>d.at+' ('+d.source+')').join(', ')+'. 실제 장면의 시작 시각과 다를 수 있어요.':
   '찾으시는 장면의 재생 위치는 확인하지 못했어요.';
  parts.push({kind:'talk',t,r:[]});
 }
 return {...answer,parts,say:parts.map(p=>p.t).join('\n\n')};
}
const asksName=q=>/(?:모임|동아리|독서회|소그룹).{0,6}(?:이름|명칭|별명|별칭)|모임명/.test(q)&&!q.includes('[모임명]');
// Remove only a self-contained request for the local reminder. Keep unrelated clauses.
function separateName(q){
 if(!asksName(q))return q;
 const request=/^(?:처음에?|아까|지난번에?|앞서|제가?|우리|저희|그|이|말씀드린|말한|알려\s*드린|정한|정해\s*둔|\s)*(?:(?:모임|동아리|독서회|소그룹)의?\s*(?:이름|명칭|별명|별칭)|모임명)(?:(?:하고|과|이랑|와)\s*(?:모이는\s*)?요일)?(?:은|이|을|도|만)?\s*/;
 return q.split(/(?<=[.?!。？！])\s*/).map(s=>{
  if(!request.test(s))return s;
  const rest=s.replace(request,'').replace(/^(?:\[이름\]|뭐|무엇|어떻게)[가-힣]{0,6}\s*/,'')
   .replace(/^(?:(?:먼저|다시|한번|좀)\s*)?(?:알려|말해|확인해|기억해|기억하|아세요)\s*(?:주|줘)?(?:시고|고|시겠어요|실래요|나요|세요|시나요|실 수 있나요)?[,.\s]*/,'');
  return /^(?:요)?[.?!。？！\s]*$/.test(rest)?'':rest;
 }).filter(Boolean).join(' ');
}
function withoutGuess(text){
 return text.split(/(?<=[.?!。？！])\s+/).filter(s=>
  !/\[이름\]|\[모임명\]|(?:모임|동아리|독서회|소그룹).{0,9}(?:이름|명칭|별명|별칭|요일)|모이는\s*요일|모임명|(?:명칭|이름|별칭).{0,20}(?:모르|없|기억|확인|않)/.test(s)
 ).join(' ');
}
function finish(q,h,answer){
 const m=pending.get(answer.intent);
 if(!m||answer.safety)return answer;
 m.first={...m.first};
 const recent=[];
 for(const c of answer.cards||[]){
  if(!records().has(c.work))continue;
  const ref={id:c.work,note:c.noteId};
  m.first.any??=ref;
  if(!c.site)m.first[c.kind==='책'?'book':'video']??=ref;
  recent.push(c.work);
 }
 if(answer.talkWork)recent.push(answer.talkWork);
 m.recent=[...new Set([...recent,...(m.recent||[])])].slice(0,8);
 // The model cannot know a local alias. Never show a guess as a second answer.
 if(asksName(q)){
  if(answer.parts){
   const parts=answer.parts.map(p=>({...p,t:withoutGuess(p.t)})).filter(p=>p.t);
   answer={...answer,parts,refs:[...new Set(parts.flatMap(p=>p.r))],say:parts.map(p=>p.t).join('\n\n')};
  }else if(answer.say)answer={...answer,say:withoutGuess(answer.say)};
 }
 return {...answer,memory:m};
}
function notice(q,m){
 if(!m)return '';
 const labels=[];
 if(asksName(q))labels.push(localName?'모임 이름은 ‘'+localName+'’입니다.':'이 탭에서 모임 이름을 확인할 수 없어요.');
 if(/(?<![월화수목금토일])요일|일정\s*확인/.test(q)&&m.day)labels.push('모이는 날은 '+m.day+'이에요.');
 if(/(?:시간|길이).{0,8}(?:상한|최대|제한)|(?:상한|최대|제한).{0,8}(?:시간|길이)/.test(q)&&m.video?.duration)labels.push('정하신 상영 시간은 '+durationText(m.video.duration.seconds)+' '+(m.video.duration.strict?'미만':'이내')+'예요.');
 if(/(?:누구|무엇|기억|제목이\s*뭐)/.test(q)&&/제외|추천하지|빼\s*달/.test(q)){
  const names=[...(m.authors||[]).map(asAuthor),...(m.works||[]).map(asName)].filter(Boolean);
  if(names.length)labels.push('추천에서 빼 달라고 하신 건 '+names.join(', ')+'입니다.');
 }
 return labels.join(' ');
}
window.GUIDE_THREAD={details,videoRequest,addVideoFacts,asksName,separateName,alias,clear,mask,commit,fresh,returning,prior,summary,prompt,apply,finish,notice,local:()=>localName,forgetName:()=>{localName=''}};
}
if(typeof ServiceWorkerGlobalScope==='undefined')createGuideThread(window);
