'use strict';
const $ = s=>document.querySelector(s);
const esc = x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const artList = ['thomas','angelico','millet','latour','prodigal','elgreco','isenheim'].map(id=>S.art.find(a=>a.id===id));
const groups={q:Q.scenes,art:[...artList,...S.works], event:S.activities, place:S.places};
const find=(t,id)=>groups[t]?.find(x=>x.id===id);
const scene=id=>Q.dialogues.find(d=>d.id===id);
// Keep these illustrations independent of the daily dialogue and mood data.
const questionArt=new Map([
 ['hell','목련이 핀 교회 앞 벤치에서 꽃 장식이 달린 작은 가방을 쥔 하은과 선생님'],
 ['prayer','교실에서 손바닥에 파란 종이별을 올린 시우와 몸을 기울여 듣는 선생님'],
 ['depress','교실 창가에서 배낭을 멘 채 고개를 숙인 예준과 이야기를 듣는 선생님'],
 ['women','나무 의자가 놓인 예배당에서 하린이 선생님에게 질문하는 모습'],
 ['identity','벚꽃이 핀 학교 운동장 앞 벤치에서 서진과 이야기를 나누는 선생님'],
 ['cult','도서실에서 책을 펼쳐 놓고 선생님에게 질문하는 준호'],
 ['parent','주일학교 교실 옆 탁자에서 도윤 어머니와 선생님이 나누는 대화'],
 ['fade','비 오는 날 카페 창가에서 선생님과 마주 앉은 지민'],
 ['canaan','교회가 보이는 길가 카페에서 퇴근 후 선생님과 이야기하는 서준']
]);
function questionPicture(id,dialogue){
 if(dialogue?.photo)return dialogue;
 const alt=questionArt.get(id);
 return alt?{photo:'q-art/'+id+'.webp?v=2',thumb:'q-art/'+id+'-sm.webp?v=2',alt}:null;
}
const orig='https://note.christculture.net/';
const paths = {
 down:'M6 9l6 6 6-6',
 compare:'M3 5.5h7v13H3z M14 5.5h7v13h-7z M6 10.5h1 M17 10.5h1',
 chat:'M19 11a7.7 7.7 0 0 0-8.25-8C5.5 3 2 6.3 2 10.6c0 2.2 1 4 2.7 5.5l-.8 4 4.2-2.3c.9.24 1.75.35 2.65.35C15.3 18.15 19 15.3 19 11Z M14 18c.9 1.1 2.6 1.9 4.25 1.7l3.1 1.3-.6-3A5.35 5.35 0 0 0 22 14.5c0-1.8-.8-3.3-3-4.5 M7 10.4h.2m3.4 0h.2m3.4 0h.2',
 art:'M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM3.5 17l5-5 4 4 3.5-3.5 5 5M17.8 8a1.8 1.8 0 1 1-3.6 0 1.8 1.8 0 0 1 3.6 0',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM16.5 7.5l-2.8 6.2-6.2 2.8 2.8-6.2Z',
 note:'M5 4a1.5 1.5 0 0 1 1.5-1.5H18A1.5 1.5 0 0 1 19.5 4v16a1.5 1.5 0 0 1-1.5 1.5H6.5A1.5 1.5 0 0 1 5 20ZM3 8h4m-4 4h4m-4 4h4M12 3v7l2-1.5 2 1.5V3',
 search:'M17.7 10a7.6 7.6 0 1 1-15.2 0 7.6 7.6 0 0 1 15.2 0Zm-2.2 5.5L22 22',
 menu:'M3 5.5h18M3 12h18M3 18.5h18',close:'M5 5l14 14M19 5 5 19',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v3m0 16v3M1 12h3m16 0h3M4 4l2.25 2.25M18 18l2 2M4 20l2.25-2.25M18 6l2-2',
 clock:'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM12 6.5v5.7l3.6 2.1',
 bookmark:'M5.1 4.5A1.9 1.9 0 0 1 7 2.6h10a1.9 1.9 0 0 1 1.9 1.9v17L12 17l-6.9 4.5Z',
 play:'M6.5 4.8c0-.8.9-1.3 1.6-.9l12 7.2a1 1 0 0 1 0 1.8l-12 7.2c-.7.4-1.6-.1-1.6-.9Z',
 pause:'M8 5v14m8-14v14',check:'M4 12.5l5 5L20 6.5',
 expand:'M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5m0 6v5a1 1 0 0 1-1 1h-5m-6 0H4a1 1 0 0 1-1-1v-5',
 star:'M12 1c.7 7.6 2.7 10 10.5 11C15 13 13 15 12 23 11 15 9 13 1.5 12 9.3 11 11.3 8.6 12 1Z',
 calendar:'M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 2v5m10-5v5M3 10h18M7 14h2m3 0h1m3 0h1M7 17h2m3 0h1',
 refresh:'M3 10a9 9 0 1 1 0 5M3 4v6h6', heart:'M12 21C9 18.4 2 14.1 2 8.6 2 3 9 1.3 12 6c3-4.7 10-3 10 2.6 0 5.5-7 9.8-10 12.4Z',
 book:'M12 6v15c-2-2-6-3-10-3V3c4 0 8 1 10 3 2-2 6-3 10-3v15c-4 0-8 1-10 3', pen:'M4 16l12-12q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4',
 speaker:'M4 9h4l5-4v14l-5-4H4zM16 9q3 3 0 6m3-9q5 6 0 12', map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17',
 pin:'M12 22S4 14 4 10a8 8 0 1 1 16 0c0 4-8 12-8 12ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 stamp:'M3 21h18M6 13h3c1-4-1-4-1-7a4 4 0 1 1 8 0c0 3-2 3-1 7h3q3 0 3 5H3q0-5 3-5Z',
 camera:'M4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
 leaf:'M5 18Q-1 5 21 3q.1 20-16 15Zm-2 3 12-12',
 save:'M12 3v11m-4-3 4 4 4-4M4 15v4q0 2 2 2h12q2 0 2-2v-4',
};
function icon(name,size=22) {
 return `<svg aria-hidden="true" class="ico i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]||paths.star}"/></svg>`;
}
function nowKorea(){return new Date(Date.now()+32400000)}
const dateKey=()=>nowKorea().toISOString().slice(0,10);
const todayQ=()=>Q.daily[Math.floor(nowKorea().getTime()/86400000)%Q.daily.length];
const whenDay=()=>{let d=nowKorea();return `${d.getUTCMonth()+1}월 ${d.getUTCDate()}일 ${'일월화수목금토'[d.getUTCDay()]}요일`};
const md=d=>d?Number(d.slice(5,7))+'월 '+Number(d.slice(-2))+'일':'날짜 미정';
const seasonNow=()=>S.calendar.find(s=>s.start<=dateKey()&&s.end>=dateKey())||{key:'ordinary'};
const firstDate=a=>a.dates.find(d=>d>=dateKey())||'';
const planDate=a=>local.dates[a.id]||firstDate(a);
const hideTag=s=>esc(s).replaceAll('\n','<br>');
const local={saved:[],stamps:[],plans:[],done:[],dates:{},size:0};
try {const prev=JSON.parse(localStorage.getItem('cc.phone.v1'));if(prev)Object.assign(local,prev)} catch{}
// Respect existing first-visit preferences without migrating earlier practice records.
if (!local.opening) {
  try {
    const mode=localStorage.getItem('qp-first-scene');
    if (mode==='always'||mode==='seen') local.opening=mode;
    else if (localStorage.getItem('qp-practice-log')||localStorage.getItem('qp-voice-heard')) local.opening='seen';
  } catch {}
}
function persist(){try{localStorage.setItem('cc.phone.v1',JSON.stringify(local));return true}catch{return false}}
function markDone(id){if(!local.done.includes(id))local.done.unshift(id);persist()}
function applySize(){document.documentElement.style.fontSize=[100,112.5,125][local.size]+'%'}
applySize();
function saveButton(kind,id){
 const key=kind+'/'+id, saved=local.saved.includes(key);
 return `<button class="icon-btn save" data-save="${esc(key)}" aria-label="${saved?'저장 취소':'내 노트에 저장'}" aria-pressed="${saved}">${icon('bookmark',21)}</button>`
}
function planButton(id){let has=local.plans.includes(id);return `<button class="btn plan ${has?'line':''}" data-plan="${esc(id)}" aria-pressed="${has}">${icon(has?'check':'calendar',20)}${has?'계획표에서 빼기':'계획표에 담기'}</button>`}
function stampButton(id){
 let has=local.stamps.includes(id);
 return `<button class="btn line" data-stamp="${esc(id)}" aria-pressed="${has}">${icon(has?'check':'stamp')}${has?'순례 도장 보기':id.startsWith('p-')?'보물찾기와 탐방 도장':'활동 담당자 확인'}</button>`;
}
function detailHeader(title) {return `<div class="detail-bar"><button data-back>닫기</button><b>${esc(title)}</b><span></span></div>`}
function external(url,label,s=''){return /^https:\/\//i.test(url)?`<a target="_blank" rel="noopener noreferrer" class="${s}" href="${esc(url)}">${esc(label)}</a>`:esc(label)}
function hx(text,t='',url=''){
 return `<div class="heading"><h2>${text}</h2>${t?`<a href="${url}">${t}</a>`:''}</div>`;
}
function imageFor(obj,alt=''){
 if(!obj?.img)return `<span class="noimg">${icon('pin',30)}</span>`;
 return `<img loading="lazy" src="${artList.includes(obj)?obj.img.replace('.webp','-small.webp'):obj.img}" style="object-position:${esc(obj.pos||'50% 46%')}" alt="${esc(alt)}">`;
}
function card(kind,x,sub){
 let isArt=kind==='art', label=isArt?x.title:x.short||x.name;
 let line=sub||(isArt?x.artist.split(',')[0]:kind==='place'?x.area:[shortTime(x),x.age].filter(Boolean).join(' · '));
 return `<article class="tile"><a href="#${kind}/${x.id}"><div class="image-box">${imageFor(x)}</div><div class="tile-caption"><b>${esc(label)}</b><span>${esc(line)}</span></div></a>${saveButton(kind,x.id)}</article>`
}
function strip(items,kind='art'){
 return `<div class="strip">${items.map(x=>card(kind,x)).join('')}</div>`;
}
function linkList(rows){
 return `<div class="link-list">${rows.map(([ic,label,url,info])=>`<a href="${esc(url)}" ${url.startsWith('https')?'target="_blank" rel="noopener noreferrer"':''}>${icon(ic)}<b>${label}</b><span>${info||''}</span></a>`).join('')}</div>`
}
// Without an editorial caption, quote the last question from the opening line.
function questionCaption(x,dialogue){
 if(dialogue?.caption)return dialogue.caption;
 const question=x.opening?.match(/[^.?!…？]+[?？]/g)?.at(-1)?.trim();
 return question?'“'+question+'”':x.topic;
}
function row(t,x,sub=''){
 const d=t==='q'?scene(x.id):null;
 const title=t==='q'?questionCaption(x,d):t==='art'?x.title:t==='event'?x.short||x.name:x.name;
 const by=sub||(t==='q'?(d?d.who:x.name+' · '+x.grade):t==='art'?x.artist.split(',')[0]:t==='event'?[shortTime(x),x.age].filter(Boolean).join(' · '):x.area+' · '+x.line);
 const picture=t==='q'?questionPicture(x.id,d):null;
 const pic=picture?{img:picture.thumb||picture.photo,pos:'50% 36%'}:x;
 const el=t==='q'?'button':'a';
 return `<article class="row"><${el} class="row-main" ${t==='q'?`data-practice="${x.id}"`:`href="#${t}/${x.id}"`}>
 <span class="mini${t==='place'&&x.contain?' place-whole':''}">${pic.img?imageFor(pic):icon(t==='q'?'chat':'pin',25)}</span><span class="row-data"><b>${esc(title)}</b><small>${esc(by)}</small></span></${el}>${saveButton(t,x.id)}</article>`;
}
function footer(){
 return `<footer><p>그림과 질문 노트</p><div>교회학교 선생님을 위한 대화 연습과 절기 활동을 담았습니다. 감수 전 자료이니 교회에서 쓰기 전에 목회자와 함께 살펴보세요.</div><button data-sheet="info">이용 안내와 출처</button> <a href="../../index.html" data-desktop>PC 화면으로 보기</a></footer>`;
}

function shortTime(x){return ({dawn:'반나절',manger:'첫 모임 1시간',lentbox:'만들기 20분'})[x.id]||x.time}
