/* 자료 도우미의 세 갈래 — 그림 · 가 볼 곳 · 행사 (ask-more.js)
   ---------------------------------------------------------------------
   자료 길잡이(library.html)의 도우미와 절기와 그림(feel.html)의 도우미가 이 파일 하나를 함께 써요. 그래서 같은 물음에는 두 방에서 같은 기준으로 답해요.

   2026-12-15 지훈님 요청(14:32 '기존 기독교 문화 카드와 추천하는 교회 행사와, 탐방할 유적지등을 소개하면 좋을 듯 싶은데요' · 16:13 '자료 도우미는 우리 절기와 그림쪽에선 없나요?')
   · 16:27에 전해 주신 자료 길잡이 창과의 약속: 갈래 · 지역 · 달은 짧은 지시 글로 먼저 묻고, 목록 거르기는 AI가 아니라 사이트가 하고, 답 카드 모양은 갈래마다 다르게, 가 볼 곳에는 늘 '가기 전에 공식 쪽에서 확인'.

   답이 나오는 차례
   1) sort   : 짧은 지시 글로 찾는 것(자료 · 그림 · 가 볼 곳 · 행사), 지역, 달을 물어요. (자료 길잡이에서는 '처지'도 같은 글에서 함께 물어요)
   2) narrow : 사이트가 목록을 걸러요 — 지역, 달, 쉬는 요일, 어린이, 무료, 걸리는 시간. 실은 곳이 없는 지역이면 가까운 지역으로 바꾸고 그 사실을 사이트가 먼저 말해요.
   3) prompt : 거른 목록만 본 지시 글에 넣어요. AI는 그 안에서 1~4개를 고르고 까닭을 한 문장씩 써요.
   4) tidy   : 거른 목록에 없는 것은 버려요. 날짜 · 여는 때 · 준비물 · 조심할 점은 AI의 말이 아니라 자료에 적힌 그대로 보여 줘요.

   왜 이렇게: 12-15 16:4x에 목록을 통째로 보내고 규칙으로만 시켰더니(실제 AI, 물음 20개) 제주에 한 곳이 있는데 '제주는 목록에 없어요'라고 하고, 휠체어 물음에 자료에 없는 '평지'라는 말을 지어내고,
   월요일에 여는 곳을 못 골랐어요. 거르는 일은 사이트가 하면 늘 지켜져요.

   자료는 어디에: 가 볼 곳 feel-places.js · 행사와 그림 7점 feel-data.js · 절기 코스의 그림 30점 feel-art.js(절기 쪽에서 뽑아 만든 목록). 거기에 더하면 도우미도 저절로 알아요. */
(() => {
"use strict";
const SRC = (document.currentScript && document.currentScript.src) || "", HERE = /^https?:/.test(SRC) ? SRC : document.baseURI;
const at0 = f => new URL(f, HERE).href, VER = (/[?]v=[\w.-]+$/.exec(SRC) || [""])[0];   /* 2026-12-23: 판 번호에 '-'가 들어간 뒤로 빈 글이 되던 것 고침. VER: 이 파일을 부른 주소의 판 번호. 아래 자료 파일도 같은 번호로 불러서, 고친 자료가 브라우저에 남은 옛것과 섞이지 않게 */
const getJs = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });

/* 자료 길잡이처럼 절기와 그림의 자료가 없는 쪽에서: 필요할 때만 불러와요(첫 화면이 무거워지지 않게) */
let loading = null;
const load = en => loading || (loading = (async () => {
  if (en && !window.FEEL_EN) await getJs(at0("feel-en.js") + VER);
  if (!window.FEEL_PLACES) await getJs(at0("feel-places.js") + VER);
  if (!window.FEEL_DATA) await getJs(at0("feel-data.js") + VER);
  if (!window.FEEL_ART) await getJs(at0("feel-art.js") + VER);
  if (!window.QPBridge) await getJs(at0("qp-bridge.js") + VER).catch(() => {});   /* 행사 · 그림에 이어지는 카드 주소. 못 불러와도 답은 나와요 */
  return make(window.FEEL_DATA(en ? window.FEEL_EN : null), !!en, {});
})().catch(e => { loading = null; throw e; }));

/* 물은 지역에 실은 곳이 없을 때 대신 보여 줄 가까운 지역(가까운 순서) */
const NEAR = { gangwon:["gyeonggi","seoul","chungbuk","incheon"], gyeonggi:["seoul","incheon"], busan:["gyeongnam","ulsan","daegu","gyeongbuk"], ulsan:["busan","daegu","gyeongbuk"], gyeongnam:["busan","daegu","jeonnam"], daejeon:["chungnam","chungbuk","jeonbuk"], chungbuk:["chungnam","daejeon","gyeongbuk"],
  incheon:["seoul","gyeonggi"], seoul:["incheon","gyeonggi"], chungnam:["jeonbuk","daejeon"], jeonbuk:["chungnam","jeonnam"], jeonnam:["jeonbuk"], gyeongbuk:["daegu"], daegu:["gyeongbuk"], jeju:["jeonnam"] };
/* 지역: [이름, 한국어, 영어, 알아듣는 말] — feel-places.js의 regions와 같은 이름. '경기 광주'가 전남광주로 잡히지 않게 경기를 먼저 봐요 */
const REG = [["seoul","서울","Seoul",/서울|seoul/i],["incheon","인천","Incheon",/인천|incheon/i],["gyeonggi","경기","Gyeonggi",/경기|gyeonggi/i],["gangwon","강원","Gangwon",/강원|gangwon/i],["chungbuk","충북","Chungbuk",/충북|충청북|chungbuk|north chungcheong/i],["daejeon","대전·세종","Daejeon·Sejong",/대전|세종|daejeon|sejong/i],["chungnam","충남","Chungnam",/충남|충청남|chungnam|south chungcheong/i],
  ["jeonbuk","전북","Jeonbuk",/전북|전라북|jeonbuk|north jeolla/i],["jeonnam","전남광주","Jeonnam-Gwangju",/전남|전라남|광주|jeonnam|gwangju|south jeolla/i],["gyeongbuk","경북","Gyeongbuk",/경북|경상북|gyeongbuk|north gyeongsang/i],["daegu","대구","Daegu",/대구|daegu/i],["gyeongnam","경남","Gyeongnam",/경남|경상남|gyeongnam|south gyeongsang/i],["busan","부산","Busan",/부산|busan/i],["ulsan","울산","Ulsan",/울산|ulsan/i],["jeju","제주","Jeju",/제주|jeju/i]];
/* ---------- 1) 무엇을 · 어디서 · 언제 찾는지 묻는 짧은 지시 글 (자료를 부르지 않아도 써요) ----------
   자료 길잡이는 rules · ex를 '처지'를 묻는 짧은 지시 글에 함께 넣어 한 번에 물어요(library.html askWherePrompt) */
const sorter = en => {
  const L = (ko, e) => en ? e : ko, regName = k => { const r = REG.find(x => x[0] === k); return r ? r[en ? 2 : 1] : ""; };
  const KN = en ? { resources: "res", art: "art", places: "go", events: "make" } : { "자료": "res", "그림": "art", "가 볼 곳": "go", "행사": "make" }, KO_OF = Object.fromEntries(Object.entries(KN).map(([a, b]) => [b, a]));
  const D = new Date(), ymdNow = en ? D.toDateString() : `${D.getFullYear()}년 ${D.getMonth() + 1}월 ${D.getDate()}일(${"일월화수목금토"[D.getDay()]})`;
  const sortRules = en ? [
    "kind (what they want. Usually one; list all if they want more than one):",
    "- resources: videos, books, articles, or websites; or how to answer or help with a child's question or worry, or how to prepare a Bible passage, a lesson, or a group series. If they only describe a child's or a family's trouble, quote a child's question, or want a video or book to use at an event, choose only resources. If unclear, choose resources.",
    "- art: a painting or artwork to look at together (a picture book is a book: only resources).",
    "- places: a church, cathedral, shrine, museum, trip, or walk to visit, or a question about such a place.",
    "- events: an event, activity, craft, or seasonal program to do at church or home.",
    "If the request has nothing to do with Sunday school or faith, kind is [].",
    `region (only when they look for places and name somewhere in Korea; turn a city into its region): choose from ${REG.map(r => r[2]).join(", ")}, overseas. Otherwise [].`,
    `month (only when they say when they will go or do it; 1-12; turn a church season or a season of the year into months. Today is ${ymdNow}). Otherwise [].`] : [
    "찾는 것(kind. 물음이 바라는 것. 대개 하나이고, 둘 넘게 바라면 모두):",
    "- 자료: 영상 · 책 · 기사 · 사이트를 찾거나, 아이의 물음 · 고민을 어떻게 답하고 도울지, 성경 본문 · 공과 · 모임을 어떻게 준비할지 묻는다. 아이나 가정의 어려움만 적은 글, 아이가 물은 말을 옮긴 글, 행사에서 쓸 영상 · 책을 찾는 글도 자료만이다. 뚜렷하지 않으면 자료다.",
    "- 그림: 함께 볼 그림 · 명화를 찾는다(그림책은 책이니 자료만이다).",
    "- 가 볼 곳: 찾아갈 교회 · 성당 · 성지 · 박물관 · 여행지 · 나들이 길을 찾거나, 그런 곳에 대해 묻는다.",
    "- 행사: 교회나 집에서 할 행사 · 활동 · 만들기 · 절기 프로그램을 찾는다.",
    "교회학교나 신앙과 관계없는 부탁이면 kind는 []이다.",
    `지역(region. 가 볼 곳을 찾으며 곳을 말했을 때만. 도시 이름은 그 시도로 바꾼다): ${REG.map(r => r[1]).join(", ")}, 해외 가운데서. 없으면 [].`,
    `달(month. 갈 때나 할 때를 말했을 때만 1~12. 절기나 계절은 달로 바꾼다. 오늘은 ${ymdNow}이다). 없으면 [].`];
  /* 점검 물음과 겹치지 않게 지은 예 — [물음, kind, region, month] */
  const sortEx = en ? [["A grade schooler asks if Noah's ark was real", ["resources"], [], []], ["Is there a church we could look around with the children in Cheongju on a Saturday?", ["places"], ["Chungbuk"], []], ["An activity for the whole family in May", ["events"], [], [5]], ["A video on Jonah to use at our church retreat", ["resources"], [], []], ["A famous painting and something to do together at Thanksgiving", ["art", "events"], [], [11]], ["What was the score of the soccer game?", [], [], []]]
    : [["초등학생이 노아 방주가 진짜냐고 물어요", ["자료"], [], []], ["청주에서 토요일에 아이들과 둘러볼 교회가 있을까요", ["가 볼 곳"], ["충북"], []], ["5월 가정의 달에 온 가족이 함께할 활동을 추천해 주세요", ["행사"], [], [5]], ["전교인 수련회에서 쓸 요나서 영상을 찾아요", ["자료"], [], []], ["추수감사절에 함께 볼 명화와 할 만한 활동을 찾아요", ["그림", "행사"], [], [11]], ["여름방학에 강릉으로 가족 여행을 가는데 들를 성지가 있나요", ["가 볼 곳"], ["강원"], [7, 8]], ["어제 축구 경기 결과 알려 주세요", [], [], []]];
  const prevLine = p => !p ? [] : [L(`바로 앞 물음: "${p.q}" → ${JSON.stringify({ kind: p.kinds.map(k => KO_OF[k]), region: p.regions.map(regName), month: p.months })}. 이번 물음이 여기에 이어 묻는 짧은 말이면, 이번 물음에 없는 것은 앞 물음 것을 그대로 쓴다.`, `The request just before: "${p.q}" → ${JSON.stringify({ kind: p.kinds.map(k => KO_OF[k]), region: p.regions.map(regName), month: p.months })}. If this request is a short follow-up to it, keep whatever it does not mention.`)];
  /* 절기와 그림에서 쓰는 짧은 지시 글. care: 지금 도움이 급한 아이 이야기인지 — 낱말표(qp-guard.js)로 못 잡는 말("집에 가기 무섭대요")에도 나들이를 권하지 않고 도움 받을 곳부터 보여 주려고(자료 길잡이는 '처지'로 같은 일을 해요) */
  const sortPrompt = (q, prev) => [L('교회학교 선생님의 물음을 읽고, 찾는 것 · 지역 · 달 · 급한지를 고른다. 답은 JSON 한 줄: {"kind":[],"region":[],"month":[],"care":""}', 'Read a Sunday school teacher\'s request and pick what they want, where, when, and whether a child needs help now. Answer with one line of JSON: {"kind":[],"region":[],"month":[],"care":""}'), ...sortRules,
    L('급한지(care): 물음 속 아이가 지금 맞거나 위협받거나 위험한 만남을 겪거나 죽고 싶어 하면 "위급", 우울 · 불안이 오래 이어진다는 말이 있으면 "마음", 그 밖에는 모두 ""이다.', 'care: "urgent" if a child in the request is now being hurt, threatened, or drawn into danger, or wants to die; "heavy" if it says depression or anxiety has gone on for a long time; otherwise "".'), L("예)", "Examples:"),
    ...sortEx.map(([x, k, r, m]) => `${x} → ${JSON.stringify({ kind: k, region: r, month: m, care: "" })}`), L('아이가 삼촌이 몸을 만진다고 털어놨어요 → {"kind":["자료"],"region":[],"month":[],"care":"위급"}', 'A child told me an uncle touches them → {"kind":["resources"],"region":[],"month":[],"care":"urgent"}'), ...prevLine(prev), L("물음: ", "Request: ") + q].join("\n");
  /* AI가 고른 것 읽기: 모르는 말은 버려요 */
  const arr = x => Array.isArray(x) ? x : x == null || x === "" ? [] : [x];
  const readSort = j => { const kinds = [...new Set(arr(j && j.kind).map(x => KN[String(x).trim()]).filter(Boolean))], names = arr(j && j.region).map(String);
    return { care: /^(위급|urgent)$/i.test(j && j.care) ? "now" : /^(마음|heavy)$/i.test(j && j.care) ? "heart" : "", kinds, regions: [...new Set(names.flatMap(n => REG.filter(r => r[3].test(n)).slice(0, 1).map(x => x[0])))], abroad: names.some(n => /해외|외국|overseas|abroad/i.test(n)), months: [...new Set(arr(j && j.month).map(Number).filter(n => n >= 1 && n <= 12))] }; };
  /* 낱말로 어림하기: 가 볼 곳 · 행사 · 그림을 찾는 물음 같은지(자료 길잡이에서 본 지시 글을 미리 부를지 정할 때, 짧은 지시 글이 실패했을 때) */
  const guess = q => { const k = []; if (L(/가 ?볼|갈 ?만|갈 ?곳|다녀|나들이|소풍|견학|탐방|답사|순례|성지|유적|여행|박물관|기념관|들를|둘러볼|수련회/, /\b(visit|trip|travel|tour|museum|shrine|cathedral|walk|go to|somewhere|place)/i).test(q)) k.push("go"); if (L(/행사|활동|프로그램|만들기|잔치|축제|놀이|이벤트|해 ?볼|할 ?만한|할 ?거/, /\b(event|activit|craft|program|celebrat|party)/i).test(q)) k.push("make"); if (L(/그림(?!책)|명화|화가|미술/, /\b(painting|artwork|picture(?! ?book)|art)\b/i).test(q)) k.push("art"); return k; };
  /* "주일 오후에도 되나요?"처럼 이어 묻는 짧은 말이면 앞 물음의 조건(어린이와 · 무료 …)도 이어받아요 */
  const follow = (q, p) => !!p && (L(/^(그럼|거기|그곳|같은 |이 ?중|그 ?중|더 |또 |다른 )/, /^(and |what about|which ones|are they|there |same )/i).test(q) || (!guess(q).length && q.replace(/\s/g, "").length <= (en ? 26 : 20)));   /* 짧아도 '갈 만한 곳' · '행사' 같은 말이 있으면 새 물음이에요 */
  /* 자료와 함께 다른 갈래가 붙어 왔으면, 물음에 그 갈래의 말이 있을 때만 남겨요 — 12-15 17:4x 실제 AI 점검에서 '산상수훈으로 4주 동안 모임을 하려고 해요'에 행사가 덤으로 붙었어요(규칙과 예를 더해도 그대로라 사이트가 지켜요).
     '전도 축제에서 쓸 영상'처럼 쓸 자리를 말한 행사도 찾는 것이 아니에요 */
  const USED = L(/\S*(행사|축제|잔치|프로그램|활동)\S*(에서|에|때) ?(쓸|틀|사용|활용|보여)\S*/g, /\b(to )?(use|show|play) (at|in|for|during) (an?|the|our|my)? ?[\w ]{0,30}(event|activity|program|party|celebration)/gi);
  const TOLD = { go:/./, make:L(/행사|활동|프로그램|만들|잔치|축제|놀이|이벤트|캠프|체험|게임|공예|해 ?볼|할 ?만한|할 ?(거|게|것|일|수 있는)|(뭐|뭘|무엇을|어떻게) ?(를 )?(하|해|보내|지내|기념)|하면 ?(좋|되|어떨)/, /event|activit|craft|program|celebrat|party|game|play|\bdo\b|make/i), art:L(/그림(?!책)|명화|화가|미술|작품|성화|조각|스테인드|벽화/, /painting|artwork|picture(?! ?book)|\bart\b|stained|mural|sculpture/i) };
  /* lib(자료 길잡이에서만): 자료 없이 행사나 그림이라고 읽었는데 물음에 그런 말이 하나도 없으면 자료로 봐요 — 같은 물음을 두 번째로 돌렸을 때는 행사만 골라서 '산상수훈' 영상이 하나도 안 나왔어요 */
  const settle = (s, q, p, lib) => { if (!s.kinds.length || follow(q, p)) return s; const t = q.replace(USED, " "); if (s.kinds.length > 1 && s.kinds.includes("res")) { const g = guess(t); s.kinds = s.kinds.filter(k => k === "res" || g.includes(k)); } else if (lib && !s.kinds.includes("res")) { const k2 = s.kinds.filter(k => TOLD[k].test(t)); s.kinds = k2.length ? k2 : ["res"]; } return s; };
  return { KO_OF, regName, rules: sortRules, ex: sortEx, prevLine, prompt: sortPrompt, read: readSort, settle, guess, follow };
};

/* 이름을 줄여 부르는 곳: 물음에 이 말이 있으면 다른 조건에 걸려도 목록에 꼭 넣어요 */
const CALLED = { jeongdong:/정동 ?(길|교회|제일)|벧엘|jeongdong|chungdong/i, yanghwajin:/양화진|yanghwajin/i, stnicholas:/니콜라스|정교회|nicholas cath|orthodox/i, anglican:/성공회|주교좌|anglican/i, ganghwa:/강화 ?성당|강화도|ganghwa/i, cheongna:/청라 ?언덕|cheongna/i, kwon:/권정생|강아지똥|몽실|kwon jeong/i, geumsan:/금산 ?교회|geumsan/i, yangnim:/양림|yangnim/i,
  myeongdong:/명동 ?(성당|대성당)|myeongdong/i, history:/기독교 ?역사 ?문화관/, seosomun:/서소문|seosomun/i, jeoldusan:/절두산|jeoldusan/i, soongsil:/숭실|soongsil/i, bskorea:/성서 ?공회|성경 ?전시/, underwood:/언더우드|underwood/i, gongseri:/공세리|gongseri/i, solmoe:/솔뫼|solmoe/i, haemi:/해미|haemi/i, jeondong:/전동 ?성당|jeondong/i, chimyeong:/치명자|chimyeong/i, dudong:/두동 ?교회|dudong/i,
  sorokdo:/소록도|sorokdo/i, aeyang:/손양원|애양원|aeyang/i, gongsaeng:/공생원|gongsaeng/i, gyesan:/계산 ?성당|gyesan/i, isidore:/이시돌|새미 ?은총|isidore/i, macau:/마카오|macau/i, colmar:/콜마르|colmar/i, potsdam:/포츠담|상수시|potsdam/i, sagrada:/사그라다|가우디|sagrada/i };

const make = (FD, en, opt) => {
  const L = (ko, e) => en ? e : ko, T = x => (en && window.FEEL_EN && FEEL_EN.ui && FEEL_EN.ui[x]) || x;
  const { MAKE, PLACES, ART, SEASONS, COURSES, BORROW, TASTE, FEEL, FP, AGE, ageT, thumb, posOf, at, add, easter, advent1, seasonOf, nextDate, dayLabel } = FD;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cut = (s, n) => { s = String(s || ""); return s.length > n ? s.slice(0, n) + "…" : s; };
  const now = new Date(), TODAY = at(now.getFullYear(), now.getMonth(), now.getDate()), NOW = seasonOf(TODAY);
  const CARDS = FP.cards || {}, WALKS = FP.walks || [], REGIONS = FP.regions || [], KIND = (en ? (window.FEEL_EN || {}).kind : FP.kind) || {}, SHUT = FP.shut || {}, OFF = FP.off || {}, STEP = FP.step || {}, stepOf = id => { const x = String(id).slice(2); return String(id).startsWith("p-") && STEP[x] ? (en ? ((window.FEEL_EN || {}).step || {})[x] : STEP[x].t) || "" : ""; };
  const S = sorter(en), { KO_OF, regName, guess, follow } = S, ymdNow = en ? TODAY.toDateString() : `${TODAY.getFullYear()}년 ${dayLabel(TODAY)}`;
  const home = PLACES.filter(p => !p.abroad), away = PLACES.filter(p => p.abroad), order = FP.order || [];
  home.sort((a, b) => (order.indexOf(a.id) + 1 || 999) - (order.indexOf(b.id) + 1 || 999));
  const day = d => !d ? "" : en ? `${dayLabel(d)}, ${d.getFullYear()}` : `${d.getFullYear()}년 ${dayLabel(d)}`;

  /* ---------- 그림: 절기와 그림의 7점 + 절기 코스의 30점 ---------- */
  const artSeason = {}; Object.entries(SEASONS).forEach(([k, s]) => { [s.art, s.art2].forEach(a => { if (a) artSeason[a] = k; }); });
  /* 절기 코스의 날짜: 여섯 절기 쪽(advent.html …)이 쓰는 셈과 같아요. 다 지난 코스는 다음 해로 넘어가요 */
  const sunFrom = (y, m, d) => { const x = at(y, m, d); return add(x, (7 - x.getDay()) % 7); };
  const PLAN = {
    advent: y => [0, 7, 14, 21].map(n => add(advent1(y), n)),
    christmas: y => { const x = at(y, 11, 25), w = x.getDay(), e = sunFrom(y + 1, 0, 2); return [x, add(x, w ? 7 - w : 7), e, add(e, 7)]; },
    afterEpiphany: y => { const e = sunFrom(y, 0, 2); return [add(e, 7), add(e, 14), add(e, 21), add(easter(y), -49)]; },
    lent: y => [-42, -35, -28, -21, -14, -7].map(n => add(easter(y), n)),
    easter: y => [0, 7, 14, 21, 42, 49].map(n => add(easter(y), n)),
    afterPentecost: y => { const t = add(easter(y), 56), j = sunFrom(y, 5, 19); return [t, j <= t ? add(t, 7) : j, sunFrom(y, 6, 10), sunFrom(y, 9, 1), add(sunFrom(y, 10, 1), 14), add(advent1(y), -7)]; } };
  const planNow = {}; Object.entries(PLAN).forEach(([k, f]) => { for (const y of [TODAY.getFullYear() - 1, TODAY.getFullYear(), TODAY.getFullYear() + 1]) { const p = f(y); if (TODAY < add(p[p.length - 1], 7)) { planNow[k] = p; break; } } });
  const SUNDAY = add(TODAY, (7 - TODAY.getDay()) % 7);   /* 다가오는 주일(오늘이 주일이면 오늘) */
  const nth = {}, SCENES = (window.FEEL_ART || []).map(r => { const i = nth[r.s] = r.s in nth ? nth[r.s] + 1 : 0; return { ...r, x: r[en ? "en" : "ko"], d: (planNow[r.s] || [])[i] || null }; });

  /* 하루가 아니라 한동안 하는 행사(크리스팅글 · 구유 · 사순절 상자)의 끝 날. 셈은 feel-data.js의 SPAN에 있어요(2026-12-15 옮김) */
  const till = m => FD.till ? FD.till(m, TODAY) : null;
  /* 2026-12-23: 바실로피타처럼 '우리 반은 새해 첫 주일'이라고 적은 행사는 1월 1일이 지나도 첫 주일까지는 할 수 있어요. 1월 2일(토)에 물으면 이튿날 할 수 있는데 '한 해 뒤'로 셈했어요 */
  const firstSun = (m, y) => { const d = /새해 첫 주일|first sunday of the (new )?year/i.test(m.when || "") ? FD.dateIn(m, y) : null; return d ? add(d, (7 - d.getDay()) % 7) : null; };
  const lateSun = m => { const s = firstSun(m, TODAY.getFullYear()); return s && s >= TODAY && FD.dateIn(m, TODAY.getFullYear()) < TODAY ? s : null; };
  const when = m => till(m) || lateSun(m) || nextDate(m, TODAY);   /* 거를 때 쓰는 날 */
  const whenTxt = m => { if(m.id==="kettle") return L("12월 · 해마다 달라요","December · dates vary"); const e = till(m), s1 = lateSun(m), d = nextDate(m, TODAY); return s1 ? L(`새해 첫 주일 ${dayLabel(s1)}`, `the first Sunday of the year, ${dayLabel(s1)}`) : e ? L(`지금부터 ${dayLabel(e)}까지`, `From now until ${dayLabel(e)}`) : d ? day(d) : L("언제든", "Any time"); };

  /* 남은 날(AI에게만): '지금부터 12월 24일까지'만 적으면 그게 내일인 줄 몰라요 — 2026-12-23 */
  const leftTxt = m => { if (m.id === "kettle" || lateSun(m)) return ""; const e = till(m), d = e || nextDate(m, TODAY); if (!d) return ""; const s1 = firstSun(m, d.getFullYear()), sun = s1 && +s1 !== +d && d - TODAY <= 60 * 864e5 ? L(`, 새해 첫 주일은 ${dayLabel(s1)}`, `, the first Sunday is ${dayLabel(s1)}`) : ""; const n = Math.round((d - TODAY) / 864e5); return e ? L(n < 1 ? ", 오늘 끝남" : n < 2 ? ", 내일 끝남" : `, ${n}일 남음`, n < 1 ? ", ends today" : n < 2 ? ", ends tomorrow" : `, ${n} days left`) : n > 60 ? "" : L(n < 1 ? ", 오늘" : n < 2 ? ", 내일" : `, ${n}일 뒤`, n < 1 ? ", today" : n < 2 ? ", tomorrow" : `, in ${n} days`) + sun; };
  const seasonNow = () => { const n = NOW.end ? Math.round((NOW.end - TODAY) / 864e5) : 99; return SEASONS[NOW.key].name + (n <= 7 ? L(`(${dayLabel(NOW.end)}에 끝난다)`, ` (ends ${dayLabel(NOW.end)})`) : ""); };

  /* ---------- 이어지는 카드 (처음 만나는 기독교 문화) ---------- */
  const cardUrl = id => window.QPBridge && QPBridge.cardbookUrl ? QPBridge.cardbookUrl(id) : `https://christculture.net/#c-${id}`;
  const placeCard = p => { const id = ((FP.meet || {})[p.id] || []).find(x => CARDS[x]); return id ? cardUrl(id) : ""; };
  const memo = {}, bridgeCard = (kind, id) => { const k = kind + ":" + id; if (k in memo) return memo[k]; let u = "";
    try { const d = document.createElement("div"); d.innerHTML = window.QPBridge ? QPBridge.feelLinksHtml(kind, id, en) : ""; const a = d.querySelector(".qpb-plate [data-copy-url]"); if (a && /christculture[.]net[/](#c-|deep[/])/.test(a.dataset.copyUrl)) u = a.dataset.copyUrl; } catch (e) {}
    return memo[k] = u; };
  /* 확인할 곳: 공식 쪽(feel-places.js의 off) → 전화 → 지도 */
  const offOf = p => { if (OFF[p.id]) return { t: L("공식 안내", "Official site"), u: OFF[p.id], n: true }; const tel = (/0\d{1,2}-\d{3,4}-\d{4}/.exec(p.how || "") || [])[0]; if (tel) return { t: L("전화 ", "Call ") + tel, u: "tel:" + tel };
    const q = encodeURIComponent(p.mapq || p.name); return { t: L("지도 앱에서 보기", "Open in Maps"), u: en ? `https://www.google.com/maps/search/?api=1&query=${q}` : `https://map.kakao.com/link/search/${q}`, n: true }; };
  const feelUrl = h => { const u = at0("feel.html"); return en ? `${u}?open=${h}#en` : `${u}#${h}`; };
  const borrow = m => { const b = BORROW[m.id]; return b && b[0] !== m.name ? b[0] : ""; };

  /* id → 화면에 보일 것 하나. p- 가 볼 곳 · w- 하루 길 · m- 행사 · a- 그림(절기와 그림) · s- 그림(절기 코스) · c- 절기 코스 */
  const item = id => { const k = String(id).slice(0, 2), x = String(id).slice(2);
    if (k === "p-") { const p = PLACES.find(y => y.id === x); if (!p) return null; const g = (p.gallery || (p.img ? [{ src: p.img, pos: "50% 50%" }] : []))[0];
      return { id, kind: "go", name: p.name, sub: [p.area, p.visit].filter(Boolean).join(" · "), care: p.care, img: g && thumb(g.src), pos: g && posOf(g), open: "go:" + x, card: placeCard(p), off: offOf(p), url: feelUrl("place-" + x) }; }
    if (k === "w-") { const w = WALKS.find(y => y.id === x); if (!w) return null; const c = ((w.before || {}).cards || []).find(y => CARDS[y]); return { id, kind: "go", name: w.name, sub: w.meta, care: `${w.best} ${w.why}`, whole: true, img: w.img, pos: w.pos, open: "walk:" + x, card: c ? cardUrl(c) : "", url: feelUrl("walk-" + x) }; }
    if (k === "m-") { const m = MAKE.find(y => y.id === x); if (!m) return null; const g = (m.gallery || [])[0], b = borrow(m);
      return { id, kind: "make", name: m.name, sub: [g?.credit?.[0]==="ai"?L("AI 그림","AI image"):"",whenTxt(m), m.time, ageT(m), b ? L(`우리 교회식 '${b}'`, `for our church: '${b}'`) : ""].filter(Boolean).join(" · "), need: (m.need || []).slice(0, 4).join(", "), care: m.care, img: g && thumb(g.src), pos: g && posOf(g), open: "make:" + x, card: bridgeCard("make", x), url: feelUrl("make-" + x) }; }
    if (k === "a-") { const a = ART.find(y => y.id === x); return a ? { id, kind: "art", name: a.title, sub: [a.artist, a.year].filter(Boolean).join(" · "), q: a.q, care: a.care, img: thumb(a.cover || a.img), pos: posOf(a), open: "art:" + x, card: bridgeCard("art", x), url: feelUrl("art-" + x) } : null; }
    if (k === "s-") { const s = SCENES.find(y => y.id === x); return s ? { id, kind: "art", name: s.x.t, sub: s.x.a.split(" · ")[0] + " · " + s.x.w.split(" · ")[0], q: s.x.q, care: s.x.c, img: s.img, pos: s.pos, href: at0(s.p) + (en ? "?lang=en" : "") + "#" + s.h, url: at0(s.p) + (en ? "?lang=en" : "") + "#" + s.h } : null; }
    if (k === "c-") { const c = COURSES[x]; return c ? { id, kind: "art", name: T(c.n), sub: T(c.s), img: c.img, pos: "50% 40%", href: at0(c.href) + (en ? "?lang=en" : ""), url: at0(c.href) + (en ? "?lang=en" : "") } : null; }
    return null; };

  /* ---------- 2) 사이트가 거르기 ---------- */
  // 시간 상한이 있을 때만 쓰는 분 단위 계산. 반나절이나 여러 날에 걸친 행사는 분 단위로 보증하지 않는다.
  const minutes = value => {
    const s = String(value || "").replace(/한\s*시간/g, "1시간").replace(/두\s*시간/g, "2시간")
      .replace(/\b(?:an?|one) hour\b/gi, "1 hour").replace(/half an hour/i, "30 minutes");
    const h = /(\d+(?:\.\d+)?)\s*(?:시간|hours?|hrs?)\s*(반|and a half)?/i.exec(s);
    const m = /(\d+)\s*(?:분(?!의)|min(?:ute)?s?\b)/i.exec(s);
    return (h ? +h[1] * 60 + (h[2] ? 30 : 0) : 0) + (m ? +m[1] : 0);
  };
  const duration = m => {
    if (/반나절|half a day|40일|40 days/i.test(m.time)) return null;
    return minutes(m.time) * (/씩 두 번|twice/i.test(m.time) ? 2 : 1) || null;
  };
  // 주의문에 두 사람 이상이 명시된 활동. 나머지는 인원 미확인으로 둔다.
  const minAdults = { dawn: 2, starsingers: 2, emmaus: 2, samuel: 2 };
  const isOutside = m => (TASTE[m.id] || []).includes("out") || ["dawn", "starsingers", "livenativity"].includes(m.id);
  const fitsEvent = (m, f) => (!f.tiny || AGE[m.id] === 0) && (!f.lower || AGE[m.id] <= 1) && (!f.min || (duration(m) != null && duration(m) <= f.min))
    && (!f.solo || !minAdults[m.id]) && (!f.in || !isOutside(m)) && (!f.out || isOutside(m));
  const flags = q => { const f = {}, has = (ko, e) => L(ko, e).test(q); f.days = [];
    if (has(/주말/, /weekend/i)) f.days = ["토", "일"], f.any = true; else { if (has(/주일(?!학교| ?학교)|일요일/, /\bsundays?\b(?! school)/i)) f.days.push("일"); [["월", "mon"], ["화", "tues"], ["수", "wednes"], ["목", "thurs"], ["금", "fri"], ["토", "satur"]].forEach(([k, e]) => { if (en ? new RegExp(`\\b${e}day`, "i").test(q) : q.includes(k + "요일")) f.days.push(k); }); }
    f.kid = has(/유치|유아|영아|유년|어린이|초등|저학년|꼬마|아이들?(?!돌)/, /\b(kids?|child|children|toddler|preschool|kindergart|grade school|elementary|little ones)/i) && !has(/중고등|중등|고등|중학|청소년|청년|대학|어른|장년|성인/, /\b(teens?|youth|middle school|high school|college|adults?)\b/i);
    f.lower = has(/저학년|초(?:등학교|등)?\s*[1-3](?!\d)|유년부/, /\b(?:lower grades?|grades? [123])\b/i);
    f.tiny = has(/유치|유아|영아|미취학|어린이집/, /toddler|preschool|kindergart/i);   /* 유치부와 하는 행사는 '유치부부터'만(feel-data.js의 AGE) */
    f.teen = has(/중고등|중등|고등|중학|청소년|청년|대학|어른|장년|교사 ?모임/, /\b(teens?|youth|middle school|high school|college|adults?)\b/i);
    f.free = has(/무료|공짜|돈 ?(이 ?)?(안|없이|들지)|입장료(가)? ?없/, /\bfree\b|no (cost|fee)/i); f.access = has(/휠체어|유모차|장애|계단|엘리베이터|거동|다리가 불편/, /wheelchair|stroller|disab|stairs|elevator|step-free/i);
    f.out = has(/야외|바깥|밖에서|마당|공원|산책|숲/, /outdoor|outside|\bpark\b/i); f.in = !f.out && has(/실내|비 ?오|비가 ?오|예배당 안|교실/, /indoor|inside|rain/i); f.soon = has(/다가오는|이번 ?주|다음 ?주|곧 /, /coming up|this week|next week|upcoming/i);
    f.week = has(/다음 ?주/, /next (week|sunday)/i) ? add(SUNDAY, 7) : has(/이번 ?주|다가오는 ?주일|이번 ?일요일/, /this (week|sunday)|coming sunday/i) ? SUNDAY : null;
    /* 해마다 날짜가 바뀌는 절기는 달이 아니라 절기로 걸러요 — 12-15 16:5x 실제 AI가 '부활절 새벽'을 4월로 옮겼는데 2027년 부활절은 3월 28일이라 행사가 하나도 안 남았어요 */
    f.feast = [
      ["advent", /대림|대강절|^강림절/, /\badvent\b/i],
      ["christmas", /성탄|크리스마스/, /\bchristmas\b/i],
      ["lent", /사순절|고난 ?주간|종려|재의 ?수요일|성금요일|세족/, /\blent|holy week|palm sunday|ash wednesday|good friday/i], ["easter", /부활/, /\beaster|resurrection/i], ["pentecost", /성령 ?강림|오순절/, /pentecost/i], ["thanks", /추수 ?감사|감사절/, /thanksgiving/i]].filter(([, k, e]) => has(k, e)).map(x => x[0]);
    f.holiday = has(/설날|추석|명절|연휴|공휴일|성탄절(에|날| 당일)|크리스마스(에| ?날| 당일)/, /holiday|(on|at) christmas/i);
    f.min = minutes(q.replace(/(?:교사|어른|선생님|성인)\s*1\s*분/g, ""));
    f.solo = has(/(?:교사|선생님|성인|어른|인솔자)(?:이|가|는|은|도)?\s*(?:한\s*명|한\s*분|1\s*[명인분]|한\s*사람|혼자|하나)|(?:저|나|저희)\s*혼자|(?:한\s*명|한\s*분|1\s*[명인])의?\s*(?:교사|선생님|어른|성인)|^혼자/, /\b(?:one|1|single|only)\s+(?:adult|teacher|leader)|\b(?:alone|on my own|by myself)\b/i);
    return f;
  };
  /* 2026-12-23 지훈님 요청(22:57 '행사 내용에 대해서도 조금 손봐야겠네요'): 때를 달이 아니라 날짜로 읽기.
     12월 23일에 '올 연말에 진행할 행사'를 물으면 '12월 전체'로 읽어, 내일 끝나는 크리스팅글과 대림절 첫 주부터 채우는 구유를 먼저 권했어요.
     '이번 주일(27일)'에도 24일에 끝나는 크리스팅글을, '올해 마지막 주일'에도 '성탄 아침을 기다리는' 빈 구유를 권했고요(실제 AI로 물은 12가지 가운데 6가지).
     뜻을 못 알아들은 것이 아니라 날짜 문제라서, 날짜는 AI에게 맡기지 않고 여기서 정해요. → { a, b: 첫날과 끝날, t: 부르는 이름, lo · hi: 하루짜리 행사를 앞뒤로 며칠까지 함께 볼지 } */
  const spanOf = q => {
    const has = (ko, e) => L(ko, e).test(q), Y = TODAY.getFullYear(), from = d => d < TODAY ? TODAY : d;
    const W = (a, b, ko, e, lo = 0, hi = 0) => ({ a, b, t: L(ko, e), lo, hi }), one = (d, ko, e) => W(d, d, ko, e, 4, 7);
    const coming = (m, d) => { const x = at(Y, m, d); return x < TODAY ? at(Y + 1, m, d) : x; }, xmas = coming(11, 25), eve = coming(11, 31), ny = TODAY.getMonth() === 0 && TODAY.getDate() <= 14 ? at(Y, 0, 1) : at(Y + 1, 0, 1);
    const dm = en ? null : /(\d{1,2})\s*월\s*(\d{1,2})\s*일/.exec(q); if (dm && +dm[1] >= 1 && +dm[1] <= 12 && +dm[2] >= 1 && +dm[2] <= 31) return one(coming(+dm[1] - 1, +dm[2]), `${+dm[1]}월 ${+dm[2]}일`, "");
    if (has(/모레/, /day after tomorrow/i)) return W(add(TODAY, 2), add(TODAY, 2), "모레", "the day after tomorrow", 0, 1);
    if (has(/내일/, /\btomorrow\b/i)) return W(add(TODAY, 1), add(TODAY, 1), "내일", "tomorrow", 0, 1);
    if (has(/오늘 ?(저녁|밤|오후|오전|당장|바로|할|하기|모임)/, /\b(today|tonight)\b/i)) return W(TODAY, TODAY, "오늘", "today", 0, 1);
    if (has(/(성탄|크리스마스)절? ?(전야|이브)/, /christmas eve/i)) return W(add(xmas, -1), add(xmas, -1), "성탄 전야", "Christmas Eve", 0, 1);
    if (has(/(성탄|크리스마스)절? ?(바로 ?)?전 ?(마지막 ?)?(주일|일요일)/, /sunday before christmas/i)) { const s = add(at(Y, 11, 25), -((at(Y, 11, 25).getDay() + 6) % 7 + 1)); return s >= TODAY || TODAY > at(Y, 11, 25) ? one(s >= TODAY ? s : add(at(Y + 1, 11, 25), -((at(Y + 1, 11, 25).getDay() + 6) % 7 + 1)), "성탄 전 주일", "the Sunday before Christmas") : { ...W(TODAY, at(Y, 11, 25), "성탄절까지", "from now to Christmas"), gone: s }; }
    if (has(/(성탄|크리스마스)절? ?(당일|아침|새벽|낮)/, /christmas (day|morning)/i)) return W(xmas, xmas, "성탄절", "Christmas Day");
    if (days(TODAY, xmas) <= 10 && has(/성탄절|성탄(에|때)|크리스마스/, /christmas/i)) return W(from(add(xmas, -1)), xmas, "성탄 전야와 성탄절", "Christmas Eve and Christmas Day", 7, 0);   /* 멀리서 물으면 절기 전체를 보여 주고, 열흘 안이면 그날로 좁혀요 */
    if (has(/(새해|신년|내년)(의|에)? ?(첫 ?(번째 ?)?)?(주일|일요일)(?!학교)|1월 ?첫 ?(번째 ?)?(주일|일요일)/, /first sunday (of|in) (the (new )?year|january)/i)) { const s = add(ny, (7 - ny.getDay()) % 7); if (s >= TODAY) return one(s, "새해 첫 주일", "the first Sunday of the year"); }
    if (has(/연말 ?연시/, /holiday season/i)) return W(from(add(eve, -6)), add(eve, 6), "연말연시", "the turn of the year");
    if (has(/송구 ?영신|제야|올해 ?(의 ?)?마지막 ?날|한 ?해 ?(의 ?)?마지막 ?날/, /new year'?s eve|last day of the year/i)) return W(eve, add(eve, 1), "송구영신", "New Year's Eve", 0, 2);
    if (has(/(올해|한 ?해|12월|송년)(의|을|를)? ?마지막 ?(주일|일요일)|송년 ?주일/, /last sunday of (the year|december)/i)) { const s = add(eve, -eve.getDay()); return one(s < TODAY ? add(s, 364) : s, "올해 마지막 주일", "the last Sunday of the year"); }
    if (has(/연말|송년|12월 ?말|한 ?해(를|의)? ?(마무리|돌아)/, /year[- ]?end|end of (the|this) year/i)) return W(from(add(eve, -6)), eve, "연말", "the end of the year", 0, 1);
    if (!has(/설날|구정|음력/, /lunar/i) && has(/새해|신년|연초|정초/, /new year/i)) return W(from(ny), add(ny, 13), "새해", "the new year");
    if (has(/겨울 ?방학/, /winter (break|vacation)/i)) { const a = TODAY.getMonth() < 2 ? TODAY : from(at(Y, 11, 26)); return W(a, at(a.getMonth() === 11 ? a.getFullYear() + 1 : a.getFullYear(), 2, 0), "겨울방학", "the winter break"); }
    if (has(/이번 ?주말/, /this weekend/i)) return W(add(SUNDAY, -1), SUNDAY, "이번 주말", "this weekend", 4, 7);
    if (has(/(이번|다가오는|돌아오는) ?(주 ?)?(주일|일요일)(?!학교)/, /(this|coming) sunday/i)) return one(SUNDAY, "이번 주일", "this Sunday");
    if (has(/다음 ?주 ?말/, /next weekend/i)) return W(add(SUNDAY, 6), add(SUNDAY, 7), "다음 주말", "next weekend", 4, 7);
    if (has(/다음 ?(주 ?)?(주일|일요일)(?!학교)/, /next sunday/i)) return one(add(SUNDAY, 7), "다음 주일", "next Sunday");
    if (has(/이번 ?주(?![가-힣])|이번 ?주(에|엔|안|중|내|까지|는|은|도|의|쯤)/, /this week\b/i)) return W(TODAY, SUNDAY, "이번 주", "this week", 0, 7);
    if (has(/다음 ?주(?![가-힣])|다음 ?주(에|엔|안|중|내|까지|부터|는|은|도|의|쯤)/, /next week\b/i)) return W(add(SUNDAY, 1), add(SUNDAY, 7), "다음 주", "next week", 2, 3);
    if (has(/이번 ?달|이달/, /this month/i)) return W(TODAY, at(Y, TODAY.getMonth() + 1, 0), "이번 달", "this month");
    if (has(/다음 ?달|내달/, /next month/i)) return W(at(Y, TODAY.getMonth() + 1, 1), at(Y, TODAY.getMonth() + 2, 0), "다음 달", "next month");
    return null; };
  /* 여러 날에 걸쳐 조금씩 채우거나 모으는 활동: 절반이 지났으면 '지금 처음부터' 권하지 않아요. 여기에 적은 것은 그때에도 할 수 있는 부분이에요(feel-data.js의 steps에서). 빈 글은 '남은 부분이 따로 없음'이에요.
     지시 글에 '처음부터는 늦었으니 남은 부분만 말하라'고 적었더니, AI가 오히려 구유 이야기만 하거나 '빈 마구간부터 시작해 보세요'라고 했어요(2026-12-23 실제 AI로 12가지를 물어봄).
     그래서 당부하지 않고, 목록에서 그 줄 자체를 '그때 할 수 있는 것'으로 바꿔 보여 줘요(아래 line의 on) */
  const SLOW = { manger: w => { const x = at(w.a.getFullYear() - (w.a.getMonth() < 6 ? 1 : 0), 11, 25); return [w.a <= x && L("구유에 아기 예수 인형을 성탄 아침에 눕히기", "laying the baby Jesus figure in the manger on Christmas morning"), w.b > x && L("동방박사 인형을 구유 쪽으로 조금씩 옮겨 1월 6일 주현절에 도착하게 하기", "moving the wise men a little closer each time so that they reach the manger on January 6, Epiphany")].filter(Boolean).join(L(" · ", "; ")); },
    lentbox: () => L("부활절까지 남은 날 동안 나눌 몫을 모으기", "collecting something to share in the days left until Easter"), simbang: () => "" };
  const MSD = 864e5, days = (a, b) => Math.round((b - a) / MSD), spell = (m, y) => FD.spell ? FD.spell(m, y) : null;
  const past = (m, p) => !!SLOW[m.id] && TODAY >= p[0] && TODAY <= p[1] && days(p[0], TODAY) > days(p[0], p[1]) / 2, late = m => [TODAY.getFullYear() - 1, TODAY.getFullYear()].some(y => { const p = spell(m, y); return p && past(m, p); });
  const flex = m => /무렵|주일|가까운|다른 때/.test(m.when || "") || /near|sunday|around|other times/i.test(m.when || "");   /* 그날이 아니어도 가까운 주일에 하는 행사인지(feel-data.js의 when) */
  /* 물은 때에 맞는지와 놓는 차례(작을수록 앞): 0 그때 날짜가 드는 것 · 1 그때 한창인 것 · 1.5 많이 지났지만 바로 그날 할 일이 있는 것(성탄 아침의 아기 예수 · 끝 날) · 2 많이 지났지만 할 수 있는 부분이 남은 것 · 3 내일이면 끝나는 것 · 4 물은 때와 며칠 차이 나는 것 · 5 많이 지나 남은 부분이 없는 것 → [차례, 끝 날] */
  const fitSpan = (m, w) => { let best = null; for (const y of new Set([w.a.getFullYear() - 1, w.a.getFullYear(), add(w.b, w.hi).getFullYear()])) { const p = spell(m, y), d = p ? p[0] : FD.dateIn(m, y), e = p ? p[1] : d, s1 = firstSun(m, y); let r = null; if (!d) continue;
      if (s1 && s1 >= TODAY && s1 >= w.a && s1 <= w.b) r = days(w.a, s1) / 1e3;
      else if (e < TODAY) continue;
      else if (d <= w.b && e >= w.a) r = p ? (past(m, p) ? (!SLOW[m.id](w) ? 5 : days(w.a, w.b) <= 3 && ((+w.a <= +at(p[0].getFullYear(), 11, 25) && +w.b >= +at(p[0].getFullYear(), 11, 25)) || (+w.a <= +e && +w.b >= +e)) ? 1.5 : 2) : days(TODAY, e) <= 1 && days(w.a, w.b) > 3 ? 3 : 1) + Math.max(0, days(d, w.a)) / 1e4 : days(w.a, d) / 1e3;
      else if (!p && d > w.b && d <= add(w.b, w.hi)) r = 4 + days(w.b, d) / 1e3;
      else if (!p && d < w.a && d >= add(w.a, -w.lo) && flex(m)) r = 4.5 + days(d, w.a) / 1e3;   /* 이미 지난 날의 행사는 가까운 주일로 옮겨 할 수 있는 것만 */
      if (r != null && (!best || r < best[0])) best = [r, e]; } return best; };
  const sunAt = d => (x => x ? x.x.w.split(" · ")[0] : "")(SCENES.find(x => x.d && +x.d === +d));   /* 그 주일의 이름(성탄 후 첫 주일 …) */
  /* AI에게 물은 때를 알려 주는 글: 짧게, 그때의 절기까지. '대림절이 지났다'고 적으면 AI가 그 말만 되풀이해서 그때의 절기만 적어요 */
  const spanFact = sp => { const one = +sp.a === +sp.b, sun = add(sp.a, (7 - sp.a.getDay()) % 7), sn = days(sp.a, sp.b) <= 8 && sun <= sp.b ? sunAt(sun) : "", k = seasonOf(sp.a).key, sea = k === seasonOf(sp.b).key && SEASONS[k] ? SEASONS[k].name : "";
    return L(`물은 때는 ${sp.t}(${dayLabel(sp.a)}${one ? (sn ? `, ${sn}` : "") : `~${dayLabel(sp.b)}`})이다.`, `The time they asked about is ${sp.t} (${dayLabel(sp.a)}${one ? (sn ? `, ${sn}` : "") : ` to ${dayLabel(sp.b)}`}).`)
      + (sea ? L(` 그때의 절기: ${sea}.`, ` The church season then: ${sea}.`) : "") + (!one && sn ? L(` 그 사이의 주일: ${dayLabel(sun)}, ${sn}.`, ` The Sunday in that time: ${dayLabel(sun)}, ${sn}.`) : "")
      + L(" 목록에는 그때 할 수 있는 것만 남겼고, 잘 맞는 것부터 놓았다.", " The list keeps only what can be done then, best first."); };
  const two = s => { const r = new Set(); String(s).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").split(" ").forEach(w => { for (let i = 0; i < w.length - 1; i++) r.add(w.slice(i, i + 2)); }); return r; };
  const shutOn = (p, d) => { const s = SHUT[p.id] || ""; return d === "일" ? p.sun === 0 || s.includes("일") : s.includes(d); };
  const inFeast = (m, k) => k === "thanks" ? m.id === "thanks" : (m.seasons || []).includes(k);
  const inMonths = (d, ms) => d && ms.includes(d.getMonth() + 1);
  const callName = m => [m.name, borrow(m)].filter(Boolean).map(x => x.replace(/\s+/g, "")).filter(x => x.length >= 3);
  const list = ks => ks.map(regName).join(L(" · ", " and "));
  const DAYN = en ? { "일": "Sundays", "월": "Mondays", "화": "Tuesdays", "수": "Wednesdays", "목": "Thursdays", "금": "Fridays", "토": "Saturdays" } : { "일": "주일", "월": "월요일", "화": "화요일", "수": "수요일", "목": "목요일", "금": "금요일", "토": "토요일" };
  /* 때는 가장 나중에 말한 것만: '올 연말 행사' 다음에 '그럼 새해에는요?' → 새해, 그다음 '30분 안에 할 수 있는 것은요?'도 새해(이어 묻는 말은 줄을 나눠 이어 둬요). 2026-12-23 */
  const timeLine = q => { const l = q.split("\n"); return (l.length > 1 && l.reverse().find(x => { const f = flags(x); return spanOf(x) || f.feast.length || f.week; })) || q; };
  const narrow = (q, s) => {
    let near = false, named = 0, win = null; const on = {}, F = flags(q), tq = timeLine(q), flat = q.replace(/\s+/g, ""), lead = [], fact = [], gone = [], ids = [], want = new Set(s.kinds), push = l => l.forEach(x => { if (!ids.includes(x)) ids.push(x); });
    if (tq !== q) { const f = flags(tq); F.feast = f.feast; F.week = f.week; F.soon = f.soon; }
    if (want.has("go")) {
      const called = PLACES.filter(p => CALLED[p.id] ? CALLED[p.id].test(q) : flat.includes(p.name.replace(/\s+/g, ""))), regs = s.regions || []; named = called.length; let l = home, w = WALKS;
      if (s.abroad) { l = away.concat(regs.length ? home.filter(p => regs.includes(p.r)) : []); w = []; }
      else if (regs.length) { const on = regs.filter(r => home.some(p => p.r === r)), no = regs.filter(r => !on.includes(r)); let use = on;
        if (!on.length) { use = [...new Set(regs.flatMap(r => NEAR[r] || []))].filter(r => !regs.includes(r) && home.some(p => p.r === r)).slice(0, 2);
          lead.push(L(`${list(no)}에는 아직 실은 곳이 없어요. 지금 조사하고 있어요.`, `We don't have any places in ${list(no)} yet. We are still researching.`) + (use.length ? L(` 대신 가까운 ${list(use)} 쪽에서 골랐어요.`, ` Here are some in nearby ${list(use)} instead.`) : "")); near = use.length > 0; if (near) fact.push(L("물은 지역에는 실은 곳이 없어서, 아래는 가까운 지역의 곳이다. 이 가운데 2~3개를 고른다.", "We have no place in the region they asked about, so the list shows nearby regions. Pick 2 or 3 of them.")); }
        else { fact.push(L(`지역은 ${list(on)}${no.length ? `(${list(no)}에는 아직 실은 곳이 없다)` : ""}이다. 아래 가 볼 곳은 모두 이 지역에 있다. 요청한 시·군 안의 곳을 우선한다.`, `The region is ${list(on)}. Every place below is there. Respect the requested city or county.`)); if (no.length) lead.push(L(`${list(no)}에는 아직 실은 곳이 없어요.`, `We don't have any places in ${list(no)} yet.`)); }
        l = home.filter(p => use.includes(p.r)); w = WALKS.filter(x => use.includes(x.r)); }
      // 시·군이 명시된 경우 도 전체로 후보를 자동 확장하지 않는다.
      if (!s.abroad && !near) {
        const local = l.filter(p => {
          const city = (p.area || "").split(" ")[1];
          return city && city.length > 1 && !/^[동서남북중]구$/.test(city) && q.toLowerCase().includes(city.toLowerCase());
        });
        if (local.length) {
          l = local;
          w = w.filter(x => x.stops.some(t => local.some(p => t.open === "go:" + p.id)));
        }
      }
      if (F.days.length) { const bad = p => F.any ? F.days.every(d => shutOn(p, d)) : F.days.some(d => shutOn(p, d)), out = l.filter(bad); l = l.filter(p => !bad(p)); gone.push(...out.map(p => p.name)); if (!F.any && w.some(x => F.days.some(d => (SHUT["w-" + x.id] || "").includes(d)))) w = w.filter(x => !F.days.some(d => (SHUT["w-" + x.id] || "").includes(d)));
        fact.push(L(`${F.days.map(d => DAYN[d]).join(" · ")}에 둘러볼 수 없는 곳은 이미 뺐다. 남은 곳은 그날 갈 수 있거나 전화로 확인하면 되는 곳이다.`, `Places closed to visitors on ${F.days.map(d => DAYN[d]).join(" and ")} are already left out.`)); }
      if (F.free) { const y = l.filter(p => /무료|free/i.test(p.visit || "")); l = y; w = w.filter(x => /무료|free/i.test(x.meta || "")); if (y.length) { fact.push(L("아래 가 볼 곳은 모두 무료다.", "Every place below is free.")); } }
      if (F.kid) { const y = l.filter(p => p.kid === 1); if (y.length >= 2) { l = y; fact.push(L("아래 가 볼 곳은 모두 어린이와 가기 좋은 곳이다.", "Every place below is good for children.")); } }
      const focus = called.length && called.length <= 2 && !regs.length && !s.abroad;   /* 곳 이름을 콕 집은 물음: 그곳과 같은 지역만 */
      push(called.filter(p => l.includes(p)).map(p => "p-" + p.id)); push(w.filter(x => !called.length || called.some(c => c.r === x.r)).map(x => "w-" + x.id)); push((focus ? l.filter(p => called.some(c => c.r === p.r)) : l).map(p => "p-" + p.id));
      if (F.access) {   /* 휠체어 · 유모차: 들어가는 길이 확인된 곳(feel-places.js의 step — 한국관광공사 '열린관광')만 골라요. 이름을 콕 집은 곳은 확인 안 됐어도 넣어요.
           턱 · 경사 · 대여 이야기는 AI가 하지 않고(words가 그런 문장을 빼요) 사이트가 카드에 적어요 — 자료에 없는 '평지'를 AI가 지어낸 적이 있어서(12-15 16:4x) */
        const yes = [...new Set([...called.filter(p => STEP[p.id]), ...(focus ? [] : l).filter(p => (STEP[p.id] || {}).ok)])]; ids.length = 0;
        if (yes.length) { push(yes.map(p => "p-" + p.id)); lead.push(L("휠체어나 유모차로 들어가는 길은 한국관광공사 '열린관광'에 적힌 안내를 옮겨 적었어요. 가기 전에 전화로 한 번 더 확인해 주세요.", "The wheelchair and stroller notes come from the Korea Tourism Organization's accessible travel guide. Please call to check once more before you go."));
          fact.push(L("휠체어 · 유모차 · 턱 · 경사 · 계단 이야기는 사이트가 카드에 적으니 하지 않는다.", "The site shows the notes on wheelchairs, strollers, steps, and ramps on each card, so do not mention them.")); }
        else if (called.length) { push(called.map(p => "p-" + p.id)); lead.push(L("그곳에 휠체어나 유모차로 들어갈 수 있는지는 아직 확인하지 못했어요. 가기 전에 전화로 먼저 물어봐 주세요.", "We have not checked wheelchair or stroller access there yet. Please call before you go.")); }
        else { lead.length = fact.length = gone.length = 0; near = false; lead.push(L("휠체어나 유모차로 다닐 수 있는지는 아직 확인하지 못했어요. 지역을 고르시면 그곳의 전화번호와 함께 보여 드릴게요. 가기 전에 꼭 물어봐 주세요.", "We have not checked wheelchair or stroller access yet. Choose a region to see places with their phone numbers, and please ask before you go.")); } }
    }
    if (want.has("make")) {
      /* 하루 안에 끝나는 것은 맨 앞에 두지 않아요(준비할 틈이 없어요). 바로 그날을 물으면 아래 spanOf가 앞으로 가져와요 — 2026-12-23 */
      const soonOver = ([m, d]) => (d || 9e15) - 0 + (till(m) && days(TODAY, d) <= 1 ? 10 * MSD : 0) + (d && late(m) ? 20 * MSD : 0);
      const dated = MAKE.map(m => [m, when(m)]).sort((a, b) => soonOver(a) - soonOver(b)), called = MAKE.filter(m => callName(m).some(n => flat.includes(n))); let l = dated;
      const feast = F.feast.filter(k => dated.some(([m]) => inFeast(m, k)));
      const winter = feast.length && feast.every(k=>k==="advent"||k==="christmas");
      /* 물은 때에 맞는 것만: 꼭 맞는 것이 둘 이상이면 그것만 두고, 모자라면 많이 지났거나 내일 끝나는 것까지 넣어요. 그래도 셋이 안 되면 며칠 차이 나는 것으로 채워요.
         AI는 목록에 있으면 고르기 때문에(12월 23일에 '이번 달'을 물으니 내일 끝나는 포사다스를 먼저 권했어요) 당부하지 않고 목록에서 빼요. 시간 · 나이 조건에 안 맞는 것도 먼저 빼요 */
      const sp = spanOf(tq);
      const fit = sp ? dated.map(([m]) => [m, ...(fitSpan(m, sp) || [null])]).filter(([m, r]) => r != null && fitsEvent(m, F) && (!feast.length || feast.some(k => inFeast(m, k)))).sort((x, y) => x[1] - y[1]).map(([m, r, d]) => [m, d, r]) : [];
      let hit = fit.filter(x => x[2] < 2); if (hit.length < 2) hit = fit.filter(x => x[2] < 4); hit = hit.concat(fit.filter(x => x[2] >= 4 && x[2] < 5).slice(0, Math.max(0, 3 - hit.length))); if (hit.length < 2) hit = hit.concat(fit.filter(x => x[2] >= 5));
      if (hit.length) { l = hit; win = sp; fact.push(spanFact(sp));
        hit.forEach(([m, d, r]) => { if (r >= 1.5 && r < 3) on["m-" + m.id] = { can: SLOW[m.id](sp) }; else if (r >= 4 && r < 5) on["m-" + m.id] = { off: d }; });
        if (sp.gone) lead.push(L(`올해 성탄 전 주일은 ${dayLabel(sp.gone)}이라 지났어요. 성탄절까지 할 수 있는 것을 골랐어요.`, `This year's Sunday before Christmas was ${dayLabel(sp.gone)}. Here is what still fits before Christmas.`)); }
      else if (feast.length && !(winter && (F.week || s.months.length))) { l = dated.filter(([m]) => feast.some(k => inFeast(m, k))); fact.push(L("아래 행사는 모두 물은 절기에 하는 것이다.", "Every event below belongs to the season they asked about.")); }
      else if (F.week) { const y = dated.filter(([, d]) => d && d - F.week >= -8 * 864e5 && d >= add(TODAY, -2) && d - F.week <= 10 * 864e5); l = y.length ? y : dated.filter(([,d]) => !d); }
      else if (s.months.length) { let y = dated.filter(([m, d]) => { const e = till(m); if (!e) return inMonths(d, s.months); for (let x = TODAY; x <= e; x = at(x.getFullYear(), x.getMonth() + 1, 1)) if (inMonths(x, s.months)) return true; return false; }); const ahead = y.filter(([, d]) => !(d.getMonth() === TODAY.getMonth() && (d < TODAY || d.getFullYear() > TODAY.getFullYear()))); if (ahead.length >= 2) y = ahead;   /* 이번 달에 이미 지나 한 해 뒤에나 돌아오는 행사는 빼요 */
        const any = dated.filter(([, d]) => !d), mn = s.months.map(n => en ? at(2026, n - 1, 1).toLocaleString("en", { month: "long" }) : n + "월").join(L(" · ", ", "));
        if (y.length) { l = y.length < 3 ? y.concat(any) : y; fact.push(L(`행사 때는 ${mn}이다. 날짜가 적힌 행사는 모두 그때 하는 것이다.`, `The time is ${mn}. Every dated event below falls then.`)); }
        else { l = any; lead.push(L(`${mn}에 날짜가 드는 행사는 아직 없어요. 언제든 할 수 있는 활동을 보여 드릴게요.`, `No event falls in ${mn} yet. Here are activities for any time.`)); } }
      else if (F.soon) { const y = dated.filter(([, d]) => d && d - TODAY <= 40 * 864e5); if (y.length) l = y; }
      // 제목을 직접 적어도 시간·인원 등 명시적인 조건은 유지한다.
      const match = m => fitsEvent(m, F) && (!feast.length || feast.some(k=>inFeast(m,k)));
      l = l.filter(([m]) => match(m));
      const fits = called.filter(match);
      if (called.length !== fits.length) lead.push(L("말씀하신 행사 중 조건에 맞지 않거나 확인할 수 없는 것은 뺐어요.", "I left out named activities that don't match or cannot be confirmed."));
      push(fits.map(m => "m-" + m.id)); push(l.map(([m]) => "m-" + m.id));
      if (!fits.length && !l.length) {
        lead.push(F.min ? L("조건에 맞으면서 " + F.min + "분 안에 마칠 수 있는 행사는 아직 없어요.", "No matching activity is confirmed to fit within " + F.min + " minutes.")
                        : L("말씀하신 조건에 맞는 행사를 찾지 못했어요.", "I couldn't find a matching activity."));
      } else {
        if (F.tiny) fact.push(L("유치부부터 할 수 있는 행사다.", "These activities are for preschool and up."));
        if (F.min) fact.push(L("전체 시간은 " + F.min + "분 이내다. 사전 준비 시간은 별도다. 여러 행사는 하나를 택할 대안으로 제시한다. 이어 하라고 권하지 않는다.", "Activities take at most " + F.min + " minutes, excluding advance preparation."));
        if (F.solo) {
          lead.push(L("어른 두 명 이상이 필요한 활동은 뺐어요. 아래 활동은 필요한 인원이 명시되지 않아 한 분으로 가능한지 확인이 필요해요.", "I excluded activities requiring multiple adults. Staffing for the others is unspecified, so check before leading alone."));
          fact.push(L("성인 한 명으로 가능하다고 단정하지 않는다.", "Never claim that one adult is sufficient."));
        }
      }
    }
    if (want.has("art") || s.ask) {
      let a = ART, c = SCENES; const feastOf = x => x.d && (F.feast.includes(seasonOf(x.d).key) || (F.feast.includes("thanks") && /추수감사|Thanksgiving/.test(x.x.w)));
      if (!s.ask) {
        const sp = spanOf(tq), own = sp && SCENES.filter(x => x.d && x.d >= add(sp.a, -Math.min(sp.lo, 3)) && x.d <= add(sp.b, Math.min(sp.hi, 3)));   /* 그림도 행사와 같은 날짜로 (2026-12-23) */
        if (own && own.length) { c = own; const ks = new Set(own.map(x => seasonOf(x.d).key)); a = ART.filter(x => ks.has(artSeason[x.id])); fact.push(L(`아래 그림은 물은 때(${sp.t})에 맞는 것이다.`, `The paintings below fit ${sp.t}.`)); }
        else if (F.week) { const y = SCENES.filter(x => x.d && Math.abs(x.d - F.week) <= 4 * 864e5); if (y.length) { c = y; a = ART.filter(x => artSeason[x.id] === seasonOf(F.week).key); fact.push(L("아래 그림은 물은 주일에 맞는 것이다.", "The paintings below match the Sunday they asked about.")); } }
        else if (F.feast.length) { const y = SCENES.filter(feastOf); if (y.length) { c = y; a = ART.filter(x => F.feast.includes(artSeason[x.id])); } }
        else if (s.months.length) { const y = SCENES.filter(x => inMonths(x.d, s.months)), ks = new Set(y.map(x => seasonOf(x.d).key)); if (y.length) { c = y; a = ART.filter(x => ks.has(artSeason[x.id])); } } }
      push([...a.map(x => "a-" + x.id), ...c.map(x => "s-" + x.id)]);
    }
    return { ids, lead: lead.join(" "), fact, gone, F, near, named, on, win, must: (F.access || (want.has("go") && s.regions.length > 0)) && ids.some(x => x.startsWith("p-")) };   /* must: AI가 비워도 사이트가 앞의 셋은 보여 줘요. 2026-12-15 18:52 지역을 물은 때도 더함 — 제주에 한 곳이 있는데도 AI가 '여행 정보라 안내하기 어렵다'고 한 번 비워서 */
  };

  /* ---------- 3) 본 지시 글: 거른 목록만 ---------- */
  const TAG = en ? { craft: "craft", food: "food", music: "singing", out: "outdoors", share: "sharing", word: "story" } : { craft: "만들기", food: "음식", music: "노래", out: "바깥", share: "나눔", word: "이야기" };
  const line = (id, full, on) => { const k = id.slice(0, 2), x = id.slice(2), bar = a => a.filter(Boolean).join(" | ");
    if (k === "p-") { const p = PLACES.find(y => y.id === x); return bar([id, p.name, p.area, KIND[x], p.abroad ? "" : p.kid ? L("어린이부터", "good for children") : L("청소년부터(어린아이에게는 미리 설명)", "teens and up (explain first to young children)"), p.sun === -1 ? L("주일은 전화로 확인", "call to check Sundays") : "", p.line, ...(full ? [p.feel, p.kids ? L("아이와: ", "with children: ") + p.kids : "", p.with ? L("함께 들를 곳: ", "nearby: ") + p.with : "", p.care ? L("조심: ", "note: ") + p.care : ""] : [])]); }
    if (k === "w-") { const w = WALKS.find(y => y.id === x); return bar([id, w.name, L("하루 길", "day walk"), regName(w.r), `${w.best} ${w.why}`, w.stops.map(y => y.n).join(" → "), full && w.before ? w.before.p : ""]); }
    if (k === "m-") { const m = MAKE.find(y => y.id === x), b = borrow(m), o = (on && on[id]) || {};
      if (o.can) return bar([id, m.name, m.branch, L("때: ", "when: ") + whenTxt(m), L("그때 할 수 있는 것: ", "what can be done then: ") + o.can, ageT(m), L("뜻: ", "meaning: ") + m.root]);
      return bar([id, m.name, m.title, m.branch, L("때: ", "when: ") + m.when + (when(m) ? ` (${whenTxt(m)}${leftTxt(m)})` : "") + (o.off ? L(" — 물은 때와 날짜가 다르니 고르면 이 날짜를 말한다", " — not the time they asked about, so say this date if you pick it") : ""), m.time, ageT(m), (x => x ? L("성경: ", "Bible: ") + x : "")(m.bible || (window.QPBridge && QPBridge.feelPassage ? QPBridge.feelPassage("make", m.id, en) : "")), (TASTE[x] || []).map(t => TAG[t]).join("/"), b ? L("우리 교회식 이름: ", "name for our church: ") + b : "", ...(full ? [((FEEL[x] || [])[1] || (m.story || [])[0] || ""), L("뜻: ", "meaning: ") + m.root, m.q ? L("이런 물음에도: ", "also for the question: ") + m.q : "", m.care ? L("조심: ", "note: ") + cut(m.care, en ? 170 : 100) : ""] : [])]); }
    if (k === "a-") { const a = ART.find(y => y.id === x); return bar([id, `「${a.title}」`, a.artist, artSeason[x] ? SEASONS[artSeason[x]].name : "", L("여는 물음: ", "opens the question: ") + a.q, ...(full ? [a.line, a.care ? L("조심: ", "note: ") + cut(a.care, en ? 160 : 90) : ""] : [])]); }
    const s = SCENES.find(y => y.id === x); return bar([id, `「${s.x.t}」`, s.x.a.split(" · ")[0], s.x.w + (s.d ? ` (${day(s.d)})` : ""), L("여는 물음: ", "opens the question: ") + s.x.q, ...(full ? [s.x.l, s.x.c ? L("조심: ", "note: ") + cut(s.x.c, en ? 160 : 90) : ""] : [])]); };
  /* 글자 한도 안에서: 물음과 가까운 것부터 자세히, 나머지는 짧게. 그래도 넘치면 덜 가까운 것부터 빠져요 */
  const catalog = (ids, q, room, on) => { const qs = two(q), full = ids.map(id => line(id, true, on)), rank = ids.map((id, i) => [i, [...two(full[i])].filter(b => qs.has(b)).length]).sort((a, b) => b[1] - a[1] || a[0] - b[0]), out = {}; let used = 0;
    for (const [i] of rank) { const s = line(ids[i], false, on); if (used + s.length + 1 > room) continue; out[i] = s; used += s.length + 1; }
    for (const [i] of rank) { if (!out[i]) continue; const d = full[i].length - out[i].length; if (d > 0 && used + d <= room) { out[i] = full[i]; used += d; } }
    return ids.map((_, i) => out[i]).filter(Boolean).join("\n"); };
  const MAX = 15000, sunName = (x => x ? `, ${x}` : "")(sunAt(SUNDAY));
  const prompt = (q, s, c, past, pins) => { const names = s.ask ? L("그림", "a painting") : s.kinds.filter(k => k !== "res").map(k => KO_OF[k]).join(L(" · ", ", "));
    const head = (en ? [
      `[Task] You are the helper of 'Art & Question Notes'. From the [List] below, choose what fits a Sunday school teacher's request (${names}). Write everything in English.`,
      "- The site has already filtered the list to match the region, time, and age in the request. Talk only about what is in the list. Never make anything up.",
      s.ask ? "- Pick 1 or 2 paintings only if they open the same question as the child's or the teacher's. If none do, leave picks empty. Do not stretch." : "- Pick 1 to 4 that fit. If several fit, pick 2 to 4. If nothing fits, leave picks empty.",
      "- why: one sentence on why it fits (under 25 words). Include one story or thing to see that is written in the list.",
      "- say: one or two short, warm sentences on how to use the picks and in what order. Do not preach. Use names, never ids.",
      "- Never state opening hours, fees, bookings, phone numbers, distances, or travel times (the site shows them). Never mention anything the list does not say (flat ground, wheelchairs, parking).",
      "- When you pick a Catholic, Anglican, or Orthodox place, say so in why. Never judge which tradition is right. If they ask whether it is all right to visit, suggest talking with their pastor first, because churches differ.",
      "- For places with stories of martyrdom, execution, or burial, say that young children need an explanation first.",
      "- Do not give your own judgment on the Bible or doctrine. Do not praise anything as the best or perfect. Do not repeat a child's name or school.",
      s.solo ? `- They want other things too, but you handle only ${names}. The rest is answered separately, so do not mention it.` : "",
      s.kinds.includes("make") ? "- The events are things the teacher runs at church, not events held somewhere. Do not write that they 'are held' or 'take place'." : "",
      `- Today is ${ymdNow}. ${c.win && !(SUNDAY >= c.win.a && SUNDAY <= c.win.b) ? "" : `The coming Sunday is ${day(SUNDAY)}${sunName}.`}${c.win ? "" : ` The church season now: ${seasonNow()}.`} Do not work out dates yourself.${c.win ? "" : " Pick something that ends today or tomorrow only if they ask about exactly that time."}`].filter(Boolean)
    : [`[할 일] 너는 '그림과 질문 노트'의 자료 도우미다. 교회학교 선생님이 찾는 것(${names})을 아래 [목록]에서 골라 건넨다.`,
      "- 목록은 사이트가 물음의 지역 · 때 · 나이에 맞춰 이미 거른 것이다. 목록에 있는 것만 말하고, 지어내지 않는다.",
      s.ask ? "- 선생님이나 아이의 물음과 같은 물음을 여는 그림이 있을 때만 1~2점 고른다. 없으면 picks를 비운다. 억지로 잇지 않는다." : "- 물음에 맞는 것을 1~4개 고른다. 맞는 것이 여럿이면 2~4개를 고른다. 맞는 것이 없으면 picks를 비운다.",
      "- why: 왜 맞는지 한 문장(45자 안팎, '~요'). 목록에 적힌 이야기나 볼거리 하나를 넣는다.",
      "- say: 고른 것을 어떤 차례로 어떻게 쓰면 좋을지 1~2문장('~요'로 끝나는 존댓말). 설교하지 않는다. id가 아니라 이름으로 말한다.",
      "- 여는 때 · 요금 · 예약 · 전화 · 거리 · 걸리는 시간은 말하지 않는다(사이트가 따로 보여 준다). 목록에 적혀 있지 않은 것(평지인지 · 휠체어 · 주차)도 말하지 않는다.",
      "- 천주교 · 성공회 · 정교회의 곳을 고르면 why에 어느 전통의 곳인지 밝힌다. 어느 전통이 옳은지 말하지 않는다. 가도 되는지 묻는 물음에는 교회마다 생각이 달라 담당 교역자와 먼저 나눠 보라고 한다.",
      "- 순교 · 처형 · 묘지 이야기가 있는 곳은 어린아이에게 미리 설명이 필요하다고 말한다.",
      "- 성경 · 교리에 대한 판단을 직접 말하지 않는다. '최고' · '완벽한' 같은 말로 치켜세우지 않는다. 아이 이름 · 학교는 되풀이하지 않는다.",
      s.solo ? `- 선생님은 다른 것도 함께 찾지만 너는 ${names}만 맡는다. 나머지는 따로 답하니 그 이야기는 하지 않는다.` : "",
      s.kinds.includes("make") ? "- 행사는 어디에서 열리는 것이 아니라 선생님이 교회에서 직접 해 보는 활동이다. '열린다' · '참여한다'고 쓰지 않고 '해 본다'고 쓴다." : "",
      `- 오늘은 ${ymdNow}이다. ${c.win && !(SUNDAY >= c.win.a && SUNDAY <= c.win.b) ? "" : `다가오는 주일은 ${day(SUNDAY)}${sunName}이다.`}${c.win ? "" : ` 지금 절기: ${seasonNow()}.`} 날짜는 이 말과 목록만 따르고 따로 셈하지 않는다.${c.win ? "" : " 오늘이나 내일 끝나는 것은 물음이 바로 그때를 말할 때만 고른다."}`].filter(Boolean))
      .concat(c.fact.length ? [L("[사이트가 거른 조건] ", "[What the site filtered] ") + c.fact.join(" ")] : [], c.lead ? [L(`[사이트가 이미 선생님께 한 말] "${c.lead}" — say에서 되풀이하거나 뒤집지 않는다.`, `[What the site already told the teacher] "${c.lead}" Do not repeat or contradict it in say.`)] : [],
        pins && pins.length ? [L("[늘 함께 두는 곳] 물음에 아이가 다치거나 위험하다는 말, 죽고 싶다는 말, 오래 이어진 우울이 있을 때만 여기에서 골라 picks 맨 앞에 넣는다. 그런 말이 없으면 고르지 않고 이야기하지도 않는다.", "[Always here] Choose from these, and put them first in picks, only if the request says a child is being hurt or in danger, wants to die, or has long-lasting depression. Otherwise do not choose or mention them."), ...pins.map(p => p.line)] : [],
        [L('답은 JSON 하나: {"say":"","picks":[{"id":"","why":""}]}', 'Answer with one JSON object: {"say":"","picks":[{"id":"","why":""}]}'), "", L("[목록] (id | 이름 | 나머지 안내)", "[List] (id | name | details)")]).join("\n");
    const tail = (past && past.length ? `\n\n${L("[앞선 대화]", "[Earlier]")}\n${past.map((x, i) => `${i + 1}) ${L("선생님", "Teacher")}: ${x.q} → ${L("고른 것", "picked")}: ${x.names.join(", ") || L("없음", "none")}`).join("\n")}` : "") + `\n\n${L("[선생님의 물음]", "[Teacher's request]")}\n${q}`;
    return head + "\n" + catalog(c.ids, q, MAX - head.length - tail.length - 1, c.on) + tail; };

  /* ---------- 4) 답 다듬기 ---------- */
  const tidy = (j, c) => { const seen = new Set(), ok = new Set(c.ids), r = (j && Array.isArray(j.picks) ? j.picks : []).filter(p => p && typeof p.id === "string" && ok.has(p.id.trim()) && !seen.has(p.id.trim()) && seen.add(p.id.trim())).slice(0, 4).map(p => ({ it: item(p.id.trim()), why: p.why })).filter(p => p.it);
    return r.length || !(c.near || c.must) ? r : c.ids.filter(x => x.startsWith("p-")).slice(0, 3).map(x => ({ it: item(x), why: "" })); };   /* 가까운 지역에서 골랐다고 말해 놓고 AI가 비우면 사이트가 앞의 셋을 보여 줘요 */
  /* 말에 섞인 id는 이름으로. 휠체어 물음에는 자료에 없는 '평지 · 계단' 같은 말이 든 문장을 빼요(지어낸 말이 사고로 이어질 수 있어서) */
  const sents = t => String(t || "").match(/[^.!?]+[.!?]*/g) || [];
  const same = (a, b) => { const x = two(a), y = two(b); if (!x.size) return false; let n = 0; x.forEach(k => { if (y.has(k)) n++; }); return n / x.size >= .6; };   /* 사이트가 이미 한 말을 AI가 되풀이하면 빼요 */
  const words = (s, c, n) => { let t = String(s || "").replace(/\b[pwmasc]-[A-Za-z]+(?:-[A-Za-z0-9]+)?\b/g, x => { const i = item(x); return i ? i.name : ""; }).trim(); if (c.F.access) t = sents(t).filter(x => !L(/평지|평평|휠체어|유모차|계단|경사|턱이|엘리베이터|오르막/, /flat|level|wheelchair|stroller|stair|slope|ramp|elevator|accessib/i).test(x)).join("").trim(); if (c.lead) t = sents(t).filter(x => !same(x, c.lead) && !(/열린관광/.test(c.lead) && /열린관광/.test(x))).join("").trim(); return t.slice(0, n); };
  const firstOf = s => (/^.*?[.!?](?=\s|$)/.exec(s || "") || [s || ""])[0];
  /* 2026-12-15 (지훈님 요청 16:27 '전체 점검은 live-run.js로 두 번'을 돌려 답을 읽다가 찾음, 18:47)
     mine : 여러 갈래를 함께 찾는 물음에서 '영상은 제가 드릴 수 없어요' · '장소 추천은 범위가 아니에요'처럼 다른 갈래를 못 한다는 문장을 빼요.
            지시 글에 '나머지는 따로 답한다'고 적어도 AI가 그렇게 말해서, 바로 아래 칸의 답과 어긋났어요.
     stray: 카드로 보여 주지 않는 곳 · 행사의 이름이 든 문장을 빼요('금산교회나 솔뫼성지도 살펴보세요'라고 하고 카드는 다른 곳이었어요). 남는 문장이 없으면 그대로 둬요. */
  const NOT_MINE = L(/(드릴|추천할|도울|도와줄|소개할|다룰|답할|안내할|고를) 수(는|가)? ?없|범위가 아니|범위 밖|맡지 않/, /can(?:'|no)t (?:help|recommend|suggest|offer|provide|give|answer)|unable to|outside (?:what|my|the)/i), KINDW = L(/자료|영상|책|그림|곳|장소|행사|활동|나들이|유적/, /resource|video|book|painting|picture|place|trip|event|activit/i);
  const mine = t => sents(t).filter(x => !(NOT_MINE.test(x) && KINDW.test(x))).join("").trim();
  const lastW = n => { const w = String(n || "").split(" "), x = w[w.length - 1]; return !en && x.length >= 4 ? x : String(n || ""); };
  const stray = (t, c, picks) => { if (!picks.length) return t; const on = picks.map(p => p.it.name).join(" "), off = c.ids.filter(id => !picks.some(p => p.it.id === id)).flatMap(id => { const n = String((item(id) || {}).name || ""); return [lastW(n), n.split(/\s·\s|[와과]\s/)[0]]; }).filter(n => n.replace(/\s/g, "").length >= 3 && !on.includes(n)), l = sents(t), y = l.filter(x => !off.some(n => x.includes(n))), r = (y.length ? y : l).join("").trim(); return y.length && y[0] !== l[0] ? r.replace(L(/^(이어서|그리고|그다음에?는?|그 다음에?는?|다음으로|마지막으로|또한?|이어)[,]?\s+/, /^(then|next|and|also|after that|finally)[,]?\s+/i), "") : r; };   /* 2026-12-23: 앞 문장을 뺀 자리에 '이어서 …'만 남던 것, '워치 나이트와 자유의 전야'를 '워치 나이트'로 줄여 말하면 못 알아보던 것 고침 */

  /* ---------- 답 카드 (갈래마다 모양이 달라요) ---------- */
  const noPic = '<span class="am-no" aria-hidden="true">✦</span>';
  const card = (it, why) => { const inner = `<span class="am-th">${it.img ? `<img src="${esc(new URL(it.img, HERE).href)}" alt="" loading="lazy" style="object-position:${esc(it.pos || "50% 50%")}" onerror="this.outerHTML='${noPic.replace(/"/g, "&quot;")}'">` : noPic}</span><b>${esc(it.name)}</b><small>${esc(it.sub)}</small>${it.q ? `<span class="q">“${esc(it.q)}”</span>` : ""}${why ? `<span class="y">${esc(why)}</span>` : ""}${it.step ? `<span class="n">${L("휠체어 · 유모차", "Wheelchairs and strollers")} · ${esc(it.step)}</span>` : ""}${it.need ? `<span class="n">${L("준비할 것", "You need")} · ${esc(it.need)}</span>` : ""}${it.care ? `<span class="c">${esc(it.whole || it.care.length <= (en ? 150 : 80) ? it.care : firstOf(it.care))}</span>` : ""}`;
    const main = opt.inPage && it.open ? `<button type="button" class="am-card" data-open="${esc(it.open)}">${inner}</button>` : `<a class="am-card" href="${esc(it.href || it.url)}"${opt.inPage ? "" : ' target="_blank" rel="noopener"'}>${inner}</a>`;
    const acts = [it.card ? `<a href="${esc(it.card)}" target="_blank" rel="noopener noreferrer">${it.kind === "art" ? L("카드로 더 보기", "Culture card (in Korean)") : L("카드 먼저 보기", "See the card first (in Korean)")} ↗</a>` : "", it.off ? `<a class="o" href="${esc(it.off.u)}"${it.off.n ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(it.off.t)}${it.off.n ? " ↗" : ""}</a>` : ""].filter(Boolean).join("");
    return `<div class="am-it" data-am="${esc(it.id)}">${main}${acts ? `<div class="am-acts">${acts}</div>` : ""}</div>`; };
  const CHECK = L("여는 때와 요금은 바뀔 수 있어요. 가기 전에 공식 쪽이나 전화로 한 번 더 확인해 주세요.", "Hours and fees can change. Please check the official site or call before you go.");
  const cards = l => { const x = l.map(p => p.it ? p : { it: p }); return `<div class="am-its">${x.map(p => card(p.it, p.why)).join("")}</div>${x.some(p => p.it.kind === "go") ? `<div class="am-fine">${CHECK}</div>` : ""}`; };
  const goneLine = c => (c.F && c.F.holiday && c.ids.some(x => /^[pw]-/.test(x)) ? `<div class="am-fine">${L("성탄절과 명절에는 쉬는 곳도 있고, 성당과 교회는 미사와 예배로 안을 둘러보기 어려울 수 있어요.", "On Christmas and other holidays some places close, and churches may be busy with services.")}</div>` : "") + (c.gone.length ? `<div class="am-fine">${L("그날 둘러볼 수 없어서 뺀 곳", "Left out because they are closed to visitors that day")} · ${esc(c.gone.slice(0, 6).join(", "))}${c.gone.length > 6 ? L(" 등", " and more") : ""}</div>` : "");
  const share = picks => picks.map(p => [`- ${p.it.name}${p.it.sub ? ` (${p.it.sub})` : ""}`, p.why ? `  ${p.why}` : "", p.it.step ? `  ${L("휠체어 · 유모차", "Wheelchairs and strollers")}: ${p.it.step}` : "", p.it.need ? `  ${L("준비할 것", "You need")}: ${p.it.need}` : "", `  ${p.it.url}`, p.it.card && p.it.kind === "go" ? `  ${L("먼저 볼 카드", "Card to see first")}: ${p.it.card}` : ""].filter(Boolean).join("\n")).join("\n") + (picks.some(p => p.it.kind === "go") ? "\n\n" + CHECK : "");

  /* 이어서 물을 만한 말: AI에게 지어 달라고 했더니 예로 든 말만 되풀이해서(12-15 17:0x), 아직 안 물은 조건을 사이트가 골라 줘요 */
  const nexts = (k, s, c) => k === "go" ? (s.abroad || c.F.access ? [] : [!c.F.days.length && L("주일 오후에도 갈 수 있나요?", "Are they open on Sunday afternoons?"), !c.F.kid && !c.F.teen && L("어린이와 가기 좋은 곳은요?", "Which ones are good for children?"), !c.F.free && c.F.days.length && L("무료인 곳은요?", "Which ones are free?")].filter(Boolean).slice(0, 2))
    : k === "make" ? [L("같은 때 함께 볼 그림도 찾아 주세요", "Find a painting for the same time too"), !c.F.min && L("30분 안에 할 수 있는 것은요?", "Which ones fit in 30 minutes?")].filter(Boolean) : k === "art" ? [L("같은 때 할 만한 행사도 찾아 주세요", "Find an activity for the same time too")] : [];
  /* ---------- 물음 하나에 답하기: 갈래마다 따로 묻고 모아요 ----------
     '그림과 갈 만한 곳을 함께'처럼 여러 갈래를 찾는 물음을 한 번에 시키면 한 갈래를 빠뜨려요(12-15 16:5x 실제 AI). 그래서 갈래마다 그 목록만 들고 함께 물어요(동시에 불러서 늦어지지 않아요).
     post(글, 멈춤 손잡이)는 쓰는 쪽의 'AI 부르기'예요. → [{ k, say, picks, pin, more, regs, c }]
     pins(자료 길잡이만): 위기 · 보호 다섯 곳 [{ id, line }] — 지훈님이 16:27에 전해 주신 꼭 지킬 것 '위기 · 보호 다섯 곳(ASK_PIN)은 어느 갈래든 늘 넣고, 절대 빼지 않기'. 어느 갈래의 지시 글에든 함께 넣고, AI가 고르면 pin으로 따로 돌려줘요(그릇은 자료 길잡이가 그려요) */
  function refinedQuestion(q, prev) {
    if (!follow(q,prev) || !prev.fq) return q;
    let base=prev.fq;
    // 바꾼 조건은 가장 최근 값만 쓴다. 같은 대화의 지역, 절기 등 나머지 조건은 유지한다.
    if (flags(q).min) base=base.replace(/(?:\d+(?:\.\d+)?|한|두|one|an?|half an)\s*(?:시간\s*반?|분|hours?(?: and a half)?|min(?:ute)?s?\b)/gi, "");
    if (/(?:어른|교사|선생님|성인|인솔자)(?:이|가|는|은)?\s*(?:두|세|둘|[2-9])\s*(?:명|분|사람)?|(?:two|[2-9])\s*(?:adults|teachers|leaders)/i.test(q)) {
      base=base.replace(/(?:교사|선생님|성인|어른|인솔자)(?:이|가|는|은)?\s*(?:한\s*[명분]|1\s*[명인분]|혼자)|(?:저|나)?\s*혼자|(?:one|1|single)\s+(?:adult|teacher|leader)|alone/gi,"");
    }
    return (base+"\n"+q).slice(-600);   /* 줄을 나눠 둬요: 때는 가장 나중 줄의 것을 읽어요(아래 lastTime) — 2026-12-23 */
  }
  const answer = ({ q, text, sort, past, post, sig, pins, onPart }) => {
    q=refinedQuestion(q,past?.at(-1));
    sort.fq=q;
    const ks = sort.ask ? ["ask"] : sort.kinds.filter(k => k !== "res"), solo = ks.length > 1 || (!sort.ask && sort.kinds.includes("res"));
    const pick = async k => { const s = k === "ask" ? { ...sort, kinds: ["art"] } : { ...sort, ask: false, kinds: [k], solo }, c = narrow(q, s); let j = null;
      if (c.ids.length) { const r = await post(prompt(text, s, c, past, pins), sig); if (!r.ok) throw Object.assign(new Error("ai"), { d: r.d || {} }); j = r.j; }
      const pin = (j && Array.isArray(j.picks) ? j.picks : []).filter(p => p && (pins || []).some(x => x.id === p.id)).map(p => ({ id: p.id, why: String(p.why || "") })), picks = tidy(j, c); picks.forEach(p => { p.why = words(p.why, c, en ? 240 : 140); if (c.F.access) p.it = { ...p.it, step: stepOf(p.it.id) }; });
      let say = stray(words(j && j.say, c, en ? 420 : 240), c, picks); if (solo) say = mine(say);
      const ai = (j && Array.isArray(j.picks) ? j.picks : []).some(p => p && c.ids.includes(String(p.id || "").trim())), rn = s.regions.map(regName).join(L(" · ", ", "));
      if (!ai && picks.length && !c.F.access && !c.near) say = L(`${rn}에서 가 볼 만한 기독교 유산이에요. 가기 전에 카드를 먼저 보여 주면 아이들이 더 반가워해요.`, `Here ${picks.length === 1 ? "is a place" : "are places"} of Christian heritage in ${rn}. Show the children the card first.`);   /* AI는 '없다'고 했는데 사이트가 채운 때: AI 말 대신 */
      // 한 활동이 각각 맞더라도, 준비된 시간 안에 모두 할 수 있다는 뜻은 아니다.
      if (k==="make" && c.F.min && picks.length>1) {
        const minutesEach=picks.map(p=>duration(MAKE.find(m=>"m-"+m.id===p.it.id)));
        const total=minutesEach.reduce((sum,v)=>sum+v,0);
        if(minutesEach.includes(null) || total>c.F.min) {
          say=L("전체 "+c.F.min+"분 안에 하려면 아래 활동 중 하나만 골라 보세요. 준비 시간은 따로 잡아 주세요.",
            "Choose one of these activities for the "+c.F.min+" minutes you have. Allow extra time for preparation.");
          picks.forEach((p,i)=>{p.why=minutesEach[i]?L("활동 시간은 "+minutesEach[i]+"분이에요.", "Allow "+minutesEach[i]+" minutes."):"";});
        }
      }
      return { k, c, picks, pin, say: [c.lead, say].filter(Boolean).join(" "), more: nexts(k, s, c), regs: k === "go" && !s.abroad && (c.F.access || (!s.regions.length && !c.named)) };
    };
    if (ks.length < 2 || !onPart) return Promise.all(ks.map(pick));
    return Promise.all(ks.map(async k => {
      let part;
      try { part = await pick(k); }
      catch (e) {
        const label = {art:L("그림","Art"),make:L("행사","Activities"),go:L("장소","Places")}[k];
        part = { k, failed:true, error:e.d, picks:[], pin:[], more:[], c:{gone:[]},
          say:label + L(" 자료는 이번에 불러오지 못했어요.", " could not be loaded.") };
      }
      if (!sig?.aborted) onPart(part);
      return part;
    }));
  };
  /* 지역 하나 모아 보기(AI를 부르지 않아요): 하루 길 먼저, 많으면 앞의 넷 */
  const regionList = k => { const l = home.filter(p => p.r === k), all = [...WALKS.filter(x => x.r === k).map(x => item("w-" + x.id)), ...l.map(p => item("p-" + p.id))], n = regName(k);
    return { n, all, say: L(n + "에 등록된 " + l.length + "곳을 모두 보여 드려요.", "Here are all " + l.length + " places in " + n + ".") }; };
  const regionsOn = REGIONS.map(r => [r.k, regName(r.k), home.filter(p => p.r === r.k).length]).filter(x => x[2]);

  return { en, FD, duration, minAdults, fitsEvent, item, answer, mine, follow, regionList, regionsOn, sortPrompt: S.prompt, readSort: S.read, settle: S.settle, guess, flags, narrow, prompt, tidy, words, cards, goneLine, share, catalog, SCENES, home, regName, REGIONS, WALKS, TODAY, NOW, nextDate, MAKE, day };
};

/* 카드 모양: 두 방이 함께 써요. 색은 쓰는 쪽에서 --am-…로 바꿀 수 있고, 안 정하면 밝은 화면 색이에요 */
const CSS = `
.am-its{display:grid;gap:10px}
.am-it{display:flex;flex-direction:column;min-width:0;overflow:hidden;border:1px solid var(--am-l,rgba(27,26,23,.16));border-radius:14px;background:var(--am-c,#fff);color:var(--am-i,#1B1A17)}.am-it:hover{border-color:#2F6F6A}
.am-card{display:grid;grid-template-columns:104px minmax(0,1fr);grid-template-rows:auto 1fr;column-gap:12px;align-items:start;width:100%;padding:10px;border:0;background:none;color:inherit;font:inherit;font-size:15px;text-align:left;text-decoration:none;cursor:pointer;word-break:keep-all;overflow-wrap:anywhere}.am-card:focus-visible{outline-offset:-3px;border-radius:14px}
.am-th{grid-row:1/span 2;display:block;width:104px;aspect-ratio:104/88;overflow:hidden;border-radius:9px;background:var(--am-s,#EDE8DD)}.am-th img{display:block;width:100%;height:100%;object-fit:cover}.am-no{display:flex;align-items:center;justify-content:center;width:100%;height:100%;color:#B59A62;font-size:22px}
.am-card b{font-family:var(--serif);font-size:16.5px;font-weight:700;line-height:1.4}.am-card small{margin-top:3px;color:var(--am-m,#67625A);font-size:13.5px;line-height:1.5}
.am-card .q,.am-card .y,.am-card .n,.am-card .c{grid-column:1/-1;line-height:1.58}.am-card .q{margin-top:10px;font-family:var(--serif);font-size:15px;font-weight:600}.am-card .y{margin-top:10px;color:var(--am-i2,#3A3731);font-size:14.5px}.am-card .q+.y{margin-top:4px}.am-card .n{margin-top:6px;color:var(--am-m,#67625A);font-size:13.5px;line-height:1.55}
.am-card .c{margin-top:6px;padding-left:21px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none' stroke='%23B07A1C' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M8 2.2 14.4 13.4H1.6z'/%3E%3Cpath d='M8 6.6v3M8 11.6v.1'/%3E%3C/svg%3E") 0 3px/15px no-repeat;color:var(--am-w,#54390D);font-size:13.5px}
.am-acts{display:flex;flex-wrap:wrap;gap:6px;padding:0 10px 10px}.am-acts a{display:inline-flex;align-items:center;min-height:38px;padding:6px 14px;border-radius:999px;background:var(--am-t,#EDF4F2);color:var(--am-ti,#1F4C48);font-size:13.5px;font-weight:600;line-height:1.35;text-decoration:none}.am-acts a:hover{text-decoration:underline}.am-acts a.o{background:none;box-shadow:inset 0 0 0 1px var(--am-l2,rgba(27,26,23,.34));color:var(--am-i2,#3A3731);font-weight:500}
.am-fine{margin:12px 2px 0;color:var(--am-m,#67625A);font-size:13px;line-height:1.6}`;
if (!document.getElementById("amCss")) document.head.insertAdjacentHTML("beforeend", `<style id="amCss">${CSS}</style>`);

window.ASK_MORE = { make, load, sorter };
})();
