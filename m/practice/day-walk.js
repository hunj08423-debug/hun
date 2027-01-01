// The mobile edition of the Jeongdong walk in feel-places.js.
// Use the same site-hosted photographs and the place's existing card links.
const DayWalk=(()=>{
 'use strict';
 const walk={
  "id": "jeongdong",
  "r": "seoul",
  "name": "정동길 한 바퀴",
  "img": "https://christculture.net/_read/n/img/jeongdong-1.jpg",
  "alt": "은행잎이 물든 정동길",
  "meta": "걸어서 1시간 반 · 무료 · 서울 시청역",
  "best": "토요일이 좋아요.",
  "why": "배재학당역사박물관이 주일과 월요일, 공휴일에 쉬어요.",
  "stops": [
    {
      "n": "정동극장",
      "m": "국립정동극장 앞에서 만나요. 시청역 1호선 1번 출구나 2호선 12번 출구에서 걸어오세요.",
      "img": "https://christculture.net/_read/n/img/jeongdong-1-s.jpg",
      "map": "국립정동극장",
      "alt": "덕수궁 돌담을 따라 걷는 정동길. 가을이면 은행잎이 길을 노랗게 물들여요."
    },
    {
      "n": "중명전",
      "img": "https://christculture.net/_read/n/img/go-jeongdong-7-s.jpg",
      "m": "1905년 을사늑약이 강제로 맺어진 곳이에요. 화~일 9:30~17:30에 열어요.",
      "map": "덕수궁 중명전",
      "alt": "중명전 안. 1905년 을사늑약이 강제로 맺어진 곳이에요(2014년)."
    },
    {
      "n": "옛 러시아공사관",
      "m": "1896년 고종이 거처를 옮겼던 곳이에요. 언덕 위에 탑이 남아 있어요.",
      "map": "정동공원 구 러시아공사관"
    },
    {
      "n": "이화여고",
      "img": "https://christculture.net/_read/n/img/go-jeongdong-6-s.jpg",
      "m": "1886년 선교사 스크랜턴이 시작한 이화학당 자리예요. 학교 안에 들어가지 않고 길에서 살펴보세요.",
      "map": "정동 이화여고 백주년기념관",
      "alt": "이화여고 안의 심슨기념관. 1915년에 지은 붉은 벽돌 건물이에요(2013년)."
    },
    {
      "n": "정동제일교회",
      "img": "https://christculture.net/_read/n/img/go-bethel-s.jpg",
      "card": "kp-jeongdong",
      "open": "jeongdong",
      "m": "1897년에 봉헌한 붉은 벽돌 예배당이에요. 안은 먼저 전화로 물어봐 주세요.",
      "map": "정동제일교회",
      "alt": "붉은 벽돌로 지은 벧엘예배당. 네모난 종탑에 둥근 창이 나 있어요."
    },
    {
      "n": "배재학당역사박물관",
      "card": "art-kisan",
      "img": "https://christculture.net/_read/n/img/go-jeongdong-5-s.jpg",
      "m": "화~토 10~17시, 무료. 옛 교실을 보고 그때 교복을 입어 볼 수 있어요. 『천로역정』을 찍던 나무판을 간직한 곳이에요. 안에서는 사진을 찍을 수 없어요.",
      "map": "배재학당역사박물관",
      "alt": "옛 배재학당의 교실 건물. 지금은 배재학당역사박물관이에요(2013년)."
    },
    {
      "n": "서울시립미술관",
      "m": "한 바퀴의 끝이에요. 덕수궁 돌담길로 이어져요.",
      "map": "서울시립미술관 서소문본관"
    }
  ],
  "before": {
    "h": "작은 한옥에서 시작한 교회",
    "p": "1885년 아펜젤러 선교사가 한옥을 사서 시작했고, 12년 뒤 붉은 벽돌 예배당을 봉헌했어요.",
    "cards": [
      "kp-jeongdong",
      "art-kisan",
      "kp-anglican"
    ]
  },
  "look": [
    "건물마다 다른 십자가 모양",
    "예배당 종탑에 난 둥근 창",
    "박물관에 걸린 옛날 교복"
  ],
  "after": "한 사람이 시작한 작은 일이 오래 이어지는 것을 본 적이 있나요?",
  "check": [
    [
      "누가 운영하나요?",
      "정동제일교회(감리교)와 배재학당역사박물관이에요.",
      1
    ],
    [
      "지금 갈 수 있나요?",
      "길은 늘, 박물관은 화~토 10~17시에 열어요. 예배당 안은 02-753-0001에 물어봐 주세요.",
      0
    ],
    [
      "이야기에 기록이 있나요?",
      "있어요. 한국 첫 파이프오르간이 이 교회에 왔다는 이야기는 '그렇게 알려져 있다'고만 전해 주세요.",
      1
    ],
    [
      "나라나 교단이 지정했나요?",
      "벧엘예배당은 국가 사적 제277호예요.",
      1
    ],
    [
      "아이들과 가기 좋은가요?",
      "어린이부터 좋아요. 차가 다니는 길이라 어른이 앞뒤에 서 주세요.",
      1
    ],
    [
      "옆에 함께 볼 곳이 있나요?",
      "덕수궁 돌담길과 서울시립미술관이 가까워요.",
      1
    ]
  ],
  "asof": "2026년 12월",
  "tips": [
    "박물관은 10명부터 온라인 단체 예약이 필요해요. 입장은 오후 4시 30분까지예요. 전시 해설은 따로 없어요. 문의 02-319-5578",
    "중구청 무료 해설은 화·목·토요일 10시와 14시에 시작해요. 4명 이상이면 닷새 전까지 신청하세요. 7~8월과 12~2월에는 해설을 쉬어요. 문의 02-3396-4643"
  ],
  "src": [
    [
      "서울 중구청 · 정동 한바퀴 해설",
      "https://www.junggu.seoul.kr/tour/content.do?cmsid=14954"
    ],
    [
      "배재학당역사박물관 · 관람 안내",
      "https://appenzeller.pcu.ac.kr/appenzeller/contents/298"
    ],
    [
      "서울시 미디어허브 · 배재학당역사박물관",
      "https://mediahub.seoul.go.kr/archives/2016807"
    ],
    [
      "한국관광공사 정보 · 중명전",
      "https://www.ktriptips.com/kor/tourspot/1017547"
    ],
    [
      "한국관광공사 정보 · 정동교회",
      "https://www.ktriptips.com/kor/tourspot/250325"
    ]
  ],
  "thumb": "https://christculture.net/_read/n/img/jeongdong-1-s.jpg"
};
 const stops=walk.stops;
 const href='#walk/'+walk.id;
 const routeIcon=`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
  <circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="5" r="2.5"/><path d="M7 18h11a3 3 0 0 0 0-6H6a3.5 3.5 0 0 1 0-7h10"/></svg>`;
 const cards=()=>find('place',walk.id).cards.filter(c=>walk.before.cards.some(id=>c.url.endsWith('#c-'+id)));
 const label=t=>esc(t).replace(/0\d{1,2}-\d{3,4}-\d{4}/g,n=>`<a href="tel:${n}">${n}</a>`);
 const cue=()=>`<a class="walk-cue" href="${href}">
  <img loading="lazy" src="${walk.thumb}" alt="${esc(walk.alt)}" width="640" height="427">
  <span><small>${routeIcon} 하루 길</small><strong>${esc(walk.name)}</strong>
   <span>도보 1시간 반 · 7곳</span></span>${icon('down',21)}</a>`;
 function forRegion(id,mode){
  if(id!==walk.r||!['all','kid'].includes(mode))return '';
  return cue();
 }
 function related(id){
  return id===walk.id?`<a class="walk-related" href="${href}">${routeIcon} 하루 길 · ${esc(walk.name)} ${icon('down',17)}</a>`:'';
 }
 function search(words){
  if(!words.length)return '';
  const text=['하루길','서울',walk.name,'정동길 코스','탐방','산책',...stops.map(s=>s.map+' '+s.n)].join(' ').replace(/\s/g,'');
  return words.every(w=>text.includes(w))?`<section class="walk-hit">${cue()}</section>`:'';
 }
 // Schematic stop order, not a navigation map. Each pin has a full text label.
 const points=[[59,40],[73,14],[26,14],[20,40],[55,65],[26,88],[76,88]];
 function diagram(current){
  return `<div class="walk-map" role="group" aria-label="걸을 순서와 장소 선택">
    <svg viewBox="0 0 360 280" preserveAspectRatio="none" aria-hidden="true">
     <path fill="#dce8cf" d="M297 0h63v201h-53l-25-28 10-71-13-22Z"/>
     <path fill="#e4ead6" d="M0 0h74l-6 64-68 26Z M0 176l60-8-6 48L0 234Z"/>
     <g fill="none" stroke="#fffefa" stroke-width="11">
      <path d="M-5 50Q114 124 188 173T380 200M31 280L174 170L260-5M-10 209L122 179L230 274M45-4L82 113M140-5L124 72L40 94M0 144L124 72L294 94"/>
     </g>
     <g fill="#a2bd92"><circle cx="321" cy="84" r="7"/><circle cx="311" cy="99" r="6"/><circle cx="326" cy="102" r="5"/><circle cx="27" cy="179" r="6"/><circle cx="16" cy="189" r="5"/><circle cx="41" cy="188" r="4"/></g>
     <path d="M212 112L263 39 Q181 5 94 39L72 112Q122 173 198 182L94 246H274" fill="none" stroke="#95611f" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 6"/>
    </svg>
    <span class="walk-park">덕수궁</span>
    ${stops.map((s,i)=>`<button type="button" class="walk-node" style="left:${points[i][0]}%;top:${points[i][1]}%" data-walk-stop="${i}" aria-label="${i+1}번째, ${esc(s.n)}" aria-controls="walk-stop-info" aria-pressed="${i===current}"><b>${i+1}</b><span>${esc(s.n).replace('러시아공사관','러시아<wbr>공사관').replace('배재학당역사박물관','배재학당<wbr>역사박물관').replace('서울시립미술관','서울시립<wbr>미술관')}</span></button>`).join('')}
   </div>`;
 }
 function info(i){
  const s=stops[i],q=encodeURIComponent(s.map),card=s.card&&cards().find(c=>c.url.endsWith('#c-'+s.card));
  return `<div class="walk-progress">
   <h2>${esc(s.n)}</h2><span>${i===0?'출발 · ':i===stops.length-1?'도착 · ':''}${i+1} / ${stops.length}</span></div>
   <div class="walk-story">${s.img?`<img src="${s.img}" alt="${esc(s.alt)}" width="480" height="320">`:''}
   <p>${label(s.m)}</p></div>
   <div class="walk-links">${icon('pin',18)}${external('https://map.naver.com/p/search/'+q,'네이버 지도')}${external('https://map.kakao.com/link/search/'+q,'카카오맵')}</div>
   ${card?`<div class="walk-reading">${external(card.url,card.title+' ↗')}${s.open?`<a href="#place/${s.open}">교사 준비 노트 ›</a>`:''}</div>`:''}`;
 }
 function notes(title,body){
  return `<details class="walk-notes"><summary>${title}${icon('down',19)}</summary><div>${body}</div></details>`;
 }
 function view(id){
  if(id!==walk.id)return '';
  const place=history.state?.walkStop;
  const i=Number.isInteger(place)&&stops[place]?place:0;
  return `<article class="container narrow day-walk" data-walk="${id}">
   ${detailHeader('서울 · 하루 길')}
   <header><h1>${esc(walk.name)}</h1><p>${esc(walk.meta)}</p></header>
   <div class="walk-body">
    <section>
     ${diagram(i)}
     <p class="walk-hint">실제 거리와 다른 약도예요. 들를 곳을 눌러 보세요.</p>
     <div id="walk-stop-info" aria-live="polite" aria-atomic="true">${info(i)}</div>
    </section>
    <section class="walk-plan">
     <p class="walk-best"><b>${esc(walk.best)}</b> ${esc(walk.why)}</p>
     ${notes('출발 전 확인과 예약',`<p>${label(walk.tips[0])}</p>${external(walk.src[1][1],'박물관 관람·단체 예약 안내 ↗')}
       <p>${label(walk.tips[1])}</p>${external(walk.src[0][1],'서울 중구청 해설 안내 ↗')}
       <dl>${walk.check.map(([q,a])=>`<dt>${esc(q)}</dt><dd>${label(a)}</dd>`).join('')}</dl>
       <small>${walk.asof}에 작성한 자료예요. 방문 전 운영 여부를 확인해 주세요.</small>`)}
     ${notes('아이들과 나눌 이야기',`<h3>가기 전 · ${esc(walk.before.h)}</h3><p>${esc(walk.before.p)}</p>
      ${cards().map(c=>`<p>${external(c.url,c.title+' ↗')}<br>${esc(c.q)}</p>`).join('')}
      <h3>걸으며 찾아볼 것</h3><ul>${walk.look.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>
      <h3>돌아오는 길에</h3><p>“${esc(walk.after)}”</p>`)}
     ${notes('자료와 사진 출처',`<ul>${walk.src.map(([t,url])=>`<li>${external(url,t)}</li>`).join('')}</ul>
      <p>정동길 사진은 한국관광공사(TourAPI·포토코리아, 공공누리)에서 제공했습니다.</p>
      <p>중명전 ⓒ한국관광콘텐츠랩-이범수<br>이화여고·배재학당역사박물관 ⓒ한국관광콘텐츠랩-김지호<br>${external('https://www.kogl.or.kr/info/licenseType1.do','공공누리 제1유형')}</p>
      <p>${external('https://commons.wikimedia.org/wiki/File:정동교회_정문방향_사진.jpg','벧엘예배당 · Black207 · 위키미디어 공용')} · ${external('https://creativecommons.org/licenses/by-sa/4.0/','CC BY-SA 4.0')}</p>`)}
     <button type="button" class="btn walk-copy" data-walk-copy>단톡방에 보낼 글 복사</button>
     <textarea hidden readonly aria-label="복사할 탐방 안내문" rows="7"></textarea>
    </section>
   </div>
  </article>`;
 }
 async function copy(el){
  const text=['['+walk.name+']',walk.meta,'','날짜와 시간　　월　　일　　시','만나는 곳　국립정동극장 앞','',...stops.map((s,i)=>(i+1)+'. '+s.n),'',walk.best+' '+walk.why,...walk.tips,'','걷는 순서와 길찾기',new URL(href,location.href).href].join('\n');
  try{await navigator.clipboard.writeText(text);toast('탐방 안내문을 복사했어요.')}
  catch{
   const box=el.nextElementSibling;
   box.value=text;box.hidden=false;box.focus();box.select();toast('선택된 안내문을 복사해 주세요.');
  }
 }
 document.addEventListener('click',e=>{
  const btn=e.target.closest('.day-walk button');
  if(!btn)return;
  if(btn.hasAttribute('data-walk-copy'))return copy(btn);
  if(!btn.hasAttribute('data-walk-stop'))return;
  const i=Number(btn.dataset.walkStop);
  const area=btn.closest('.day-walk');
  area.querySelectorAll('[data-walk-stop]').forEach(el=>el.setAttribute('aria-pressed',String(btn===el)));
  const panel=area.querySelector('#walk-stop-info');
  panel.innerHTML=info(i);
  // Reveal the note on short screens without scrolling the chosen stop away.
  const dock=$('#dock').getBoundingClientRect().height;
  const need=panel.getBoundingClientRect().bottom+dock-innerHeight;
  const room=btn.getBoundingClientRect().top-$('#top').getBoundingClientRect().bottom-10;
  if(need>0&&room>0)scrollBy({top:Math.min(need,room),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});
  try{history.replaceState({...history.state,walkStop:i},'')}catch{}
 });
 return {view,forRegion,related,search};
})();
