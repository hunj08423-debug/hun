/* 그림과 질문 노트 · 첫 화면 위쪽 (의심하는 도마)
   index.html 첫 화면 맨 위와 next-week.html(다음 주에 다시 꺼내기)이 함께 씁니다.
   답을 주지 않습니다. 그림과 본문, 질문만 놓고, 무엇을 볼지는 보는 사람에게 맡깁니다.
   - 그림: 카라바조 「의심하는 도마」(https://christculture.net/_read/n/img/thomas.jpg, 위키미디어 공용, 저작권 만료). '절기와 그림'과 같은 파일과 설명.
   - 성경: 개역한글판. 수치: 풀러 청소년 연구소(본 화면 '선생님의 마음'과 같은 출처).
   - 아래 사진 열한 장(img/nextweek-*.jpg 세 장, img/today-*.jpg 여덟 장)은 Google Flow로 만든 AI 그림입니다. 출처는 img/CREDITS.md.
   - 영어판(?lang=en)도 이 화면을 써요. 화면 글은 qp-landing-en.js의 사전이 영어로 바꿔요. 여기 글을 고치면 그 사전도 함께 고쳐 주세요.
   글자를 고칠 때는 이 파일만 고치면 두 화면에 함께 반영됩니다. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const doubtUrl = () => (typeof DOUBT_SRC === "string" && DOUBT_SRC) ? DOUBT_SRC : "https://christianitytoday.com/ct/2019/february-web-only/doubt-parenting-biggest-hindrance-kids-faith-is-silence.html";

  const THOMAS = {
    alt: "카라바조의 그림. 도마가 몸을 숙여 예수의 옆구리 상처에 손가락을 대고, 예수가 도마의 손을 잡아 이끈다.",
    said: "내가 그 손의 못 자국을 보며 내 손가락을 그 못 자국에 넣으며 내 손을 그 옆구리에 넣어 보지 않고는 믿지 아니하겠노라",
    reply: "네 손가락을 이리 내밀어 내 손을 보고 네 손을 내밀어 내 옆구리에 넣어 보라",
    /* 정답이 아니라, 이 본문을 읽은 사람들이 자주 짚어 온 것들입니다. 모두 본문에서 확인할 수 있는 것만 적었습니다. */
    seen: [
      "예수님은 여드레 뒤에 다시 오셨어요(26절). 그날을 다음 주일로 읽는 사람이 많아요.",
      "도마가 그 말을 할 때 예수님은 그 자리에 없으셨어요. 그런데도 도마의 말을 거의 그대로 돌려주셨어요(25절, 27절).",
      "의심하던 그 일주일에도 도마는 제자들과 함께 있었어요(26절).",
      "도마에게 말씀하시기 전에 먼저 \"너희에게 평강이 있을지어다\" 하셨어요(26절).",
      "도마가 정말 손을 넣었는지는 본문에 나오지 않아요. 바로 \"나의 주시며 나의 하나님이시니이다\"라는 고백이 이어져요(28절).",
      "\"보지 못하고 믿는 자들은 복되도다\"(29절)는 도마를 나무라는 말로도, 뒤에 올 사람들에게 주는 복으로도 읽혀요."
    ]
  };
  /* 사진 속 질문은 본 화면 연습 장면(qp-content.js)의 첫 질문을 줄인 것입니다.
     누르면 '3초 연습'이 열리고, 보기·아이 반응·설명은 그 장면의 첫 장면을 그대로 씁니다.
     who: 말을 거는 아이. anon: 사진 속 아이와 장면의 이름(성별)이 달라서 이름 대신 '아이'로 부릅니다.
     as: 사진 속 아이에 맞춰 장면의 이름을 바꿔 불러요(ko 한국어 이름 · en 영어판 이름 · she 영어판 글의 he/his/him을 she/her로). 2026-12-14 */
  const EVERY = [
    { src: "nextweek-steps", scene: "pet", where: "예배 끝난 교회 계단에서", who: "서아 · 초등학교 3학년",
      q: "우리 콩이가 죽었어요. 콩이도 천국에 갔어요?",
      alt: "교회 앞 계단에 아이와 선생님이 나란히 앉아 있다. 아이는 빨간 강아지 목줄을 만지작거리며 말하고, 선생님은 몸을 돌려 듣는다." },
    { src: "nextweek-store", scene: "hypo", where: "학원 가는 길, 편의점 앞에서", who: "현우 · 고등학교 1학년",
      q: "교회 다니는 사람들이 더 나쁜 것 같아요. 저 교회 계속 다녀야 돼요?",
      alt: "교회 근처 편의점 앞 초록 탁자에서 학생이 손짓하며 이야기하고, 젊은 선생님이 탁자에 팔을 얹고 귀 기울인다." },
    { src: "nextweek-cafe", scene: "creation", where: "주일 오후, 교회 카페에서", who: "채원 · 고등학교 1학년", as: { ko: "채원", en: "Chaewon", she: true }, /* 2026-12-14 10:17 지훈 님 요청('이 친구는 이름이 없네요'): 사진 속 여고생에 맞춰 이름을 붙였어요(전에는 anon으로 '학생') */
      q: "과학 시간에 지구가 46억 살이래요. 그럼 성경이 틀린 거예요?",
      alt: "카페에서 고등학생이 공룡과 행성을 그린 공책을 가리키며 묻고, 할머니 권사님이 웃으며 듣는다." },
    /* 아래 여덟 장(img/today-*.jpg)은 2026-12-04에 더했어요. 사진 속 아이의 성별·나이가 장면과 맞아서 anon 없이 이름을 그대로 써요. */
    { src: "today-war", scene: "war", where: "성경공부 시간, 교회 소그룹방에서", who: "서연 · 고등학교 1학년",
      q: "여자랑 아기까지 다 죽이라고 하셨다는데, 그게 사랑의 하나님이 맞아요?",
      alt: "교회 소그룹방 나무 탁자에서 여학생이 펼친 성경을 손가락으로 짚으며 근심 어린 얼굴로 묻고, 맞은편 선생님이 몸을 기울여 듣는다." },
    { src: "today-inerrancy", scene: "inerrancy", where: "해 질 녘, 교회 앞 버스 정류장에서", who: "지훈 · 고등학교 2학년",
      q: "사무엘하랑 역대상에 숫자가 달라요. 하나라도 틀리면 다 거짓말인 거예요?",
      alt: "해 질 녘 교회 앞 버스 정류장 벤치에서 남학생이 휴대전화 화면을 내밀고, 옆에 앉은 선생님이 함께 들여다본다. 뒤로 불 켜진 십자가가 보인다." },
    { src: "today-loaves", scene: "loaves", where: "주일 점심, 교회 식당에서", who: "도윤 · 중학교 1학년",
      q: "빵 다섯 개로 오천 명 먹였다는 걸, 선생님은 진짜 믿어요?",
      alt: "주일 점심 교회 식당에서 남학생이 종이컵을 두 손으로 감싸 쥐고 멋쩍게 웃으며 묻고, 옆자리 선생님이 웃으며 돌아본다. 뒤로 식판을 앞에 둔 교인들이 보인다." },
    { src: "today-suffer", scene: "suffer", where: "비 오는 날, 교회 로비 의자에서", who: "태윤 · 고등학교 2학년",
      q: "하나님이 사랑이 많으시다면서 왜 전쟁이나 지진으로 아이들까지 죽어요?",
      alt: "빗물 흐르는 유리문 옆 교회 로비 나무 의자에서 교복 입은 남학생이 두 손을 맞잡고 고개를 숙인 채 말하고, 옆에 앉은 젊은 선생님이 몸을 기울여 듣는다." },
    { src: "today-jesa", scene: "jesa", where: "추석을 앞두고, 교회 부엌에서", who: "지아 · 중학교 1학년",
      q: "이번 추석에 큰집 가면 할아버지 제사 지내는데, 절해도 돼요?",
      alt: "추석을 앞둔 교회 부엌에서 여학생이 송편 반죽을 빚다가 걱정스러운 얼굴로 올려다보며 묻고, 꽃무늬 앞치마를 두른 나이 지긋한 선생님이 송편을 빚으며 웃는다. 탁자에는 색색의 송편이 줄지어 있다." },
    { src: "today-tongues", scene: "tongues", where: "수련회 가는 버스 앞에서", who: "은서 · 고등학교 1학년",
      q: "친구네 교회 수련회에서 다들 방언을 받았대요. 저는 성령을 못 받은 거예요?",
      alt: "수련회 버스 앞 공터에서 더플백에 걸터앉은 여학생이 고개를 숙인 채 말하고, 젊은 선생님이 옆에 쪼그려 앉아 두 손을 모으고 부드럽게 웃으며 듣는다. 뒤로 가방을 멘 학생들이 버스 곁에 모여 있다." },
    { src: "today-catholic", scene: "catholic", where: "은행잎 물든 교회 마당 벤치에서", who: "예린 · 고등학교 1학년",
      q: "엄마는 성모님께 기도하시는데, 그럼 엄마는 구원 못 받아요?",
      alt: "노란 은행나무 아래 교회 마당 벤치에서 여학생이 두 손을 모아 쥐고 걱정스러운 얼굴로 묻고, 옆에 앉은 선생님이 웃으며 돌아본다. 뒤로 예배를 마친 교인들이 서서 이야기를 나눈다." },
    { src: "today-interfaith", scene: "interfaith", where: "하굣길, 도서관 앞 계단에서", who: "수아 · 중학교 3학년",
      q: "제일 친한 친구가 무슬림이에요. 그 친구는 지옥 가요?",
      alt: "도서관 앞 돌계단에 교복 입은 여학생이 앉아 두 손을 펼치며 이야기하고, 스카프를 두른 선생님이 옆에 앉아 미소 지으며 듣는다. 뒤로 가방을 멘 학생들이 지나간다." }
  ];

  /* '절기와 그림'의 짜임(짙은 띠 + 그 위에 얹힌 종이 + 그림과 '이 그림이 여는 질문')을 따릅니다.
     색과 글꼴은 각 화면의 변수(editorial-theme.css)를 그대로 씁니다. 이름은 모두 nw-로 시작해 다른 화면과 겹치지 않아요. */
  const mobile = !!document.querySelector('meta[name="qp-mobile"]');
  const smallScene = () => mobile && window.matchMedia("(max-width: 600px)").matches;
  const sceneSrc = id => `https://christculture.net/_read/n/img/${id}${smallScene() ? "-s" : ""}.jpg`;
  const CSS = `
.nw { --deep: #172822; --gold: #D8AF63; --light: #EFE8DC; display: block; }
/* 본 화면처럼 좁은 본문 안에 들어갈 때(o.inset)는 띠를 둥근 판으로 둡니다 */
.nw-in .nw-band { border-radius: 20px; padding-left: 0.9rem; padding-right: 0.9rem; }
.nw-in .nw-title { font-size: clamp(1.3rem, 5.6vw, 2.55rem); }
.nw-in .nw-sheet { padding: 0 0.55rem; }
.nw-in .nw-memory { padding: 0 0.3rem; }
.nw-in .nw-every { padding: 0; }
/* 첫 화면 위쪽이 끝나는 자리: 아래 내용과 붙어 보이지 않게 숨 쉴 자리와 가는 줄을 둡니다 */
.nw p { margin: 0; }
.nw-band { background: var(--deep); color: var(--light); text-align: center; padding: 2.4rem 1.25rem 5rem; }
.nw-eyebrow { color: var(--gold); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.14em; }
.nw-title { color: #FBF6EC; font-family: var(--font-head); font-size: clamp(1.5rem, 6.2vw, 2.7rem); line-height: 1.38; margin: 0.6rem auto 0; max-width: 21em; text-wrap: balance; letter-spacing: -0.018em; }
.nw-title span { display: block; }
.nw .nw-line { margin: 1rem auto 0; max-width: 33em; color: var(--light); font-size: 1rem; line-height: 1.85; }
.nw .nw-bandask { margin: 1.1rem auto 0; max-width: 30em; color: var(--gold); font-family: var(--font-head); font-size: 1.12rem; font-weight: 600; line-height: 1.6; }
.nw .nw-src { margin-top: 0.7rem; font-size: 0.82rem; }
.nw-src a { color: rgba(239, 232, 220, 0.78); }
.nw-skip { margin-top: 1.3rem; min-height: 44px; padding: 0.4rem 1rem; border-radius: 6px; border: 1px solid rgba(239, 232, 220, 0.36); background: transparent; color: #FBF6EC; font: inherit; font-size: 0.9rem; font-weight: 600; cursor: pointer; }
.nw-skip:hover { background: rgba(251, 249, 245, 0.1); }
.nw-skip:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
.nw-live { display: flex; flex-direction: column; align-items: center; }
.nw-cta { margin-top: 1.3rem; min-height: 52px; padding: 0.7rem 2.6rem; border: 0; border-radius: 8px; background: #FBF6EC; color: #16201C; font: inherit; font-size: 1.08rem; font-weight: 700; cursor: pointer; box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.6); transition: transform 0.15s ease, background-color 0.15s ease; }
.nw-cta:hover { background: #FFFFFF; transform: translateY(-1px); }
.nw-cta:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }
.nw .nw-cta-note { margin-top: 0.75rem; font-size: 0.82rem; color: rgba(239, 232, 220, 0.72); }
.nw-cta-note a { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; margin-top: -0.35rem; color: var(--light); font-weight: 600; text-decoration: underline; text-underline-offset: 0.22em; }
.nw-cta-note a:hover { color: #FBF6EC; text-decoration-thickness: 2px; }
.nw-cta-note a:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
@media (max-width: 480px) {
  .nw-cta-note span { display: none; }
  .nw-cta-note a { display: flex; margin-top: 0; }
}
.nw-doubt { margin-top: 2.4rem; padding-top: 2rem; border-top: 1px solid rgba(239, 232, 220, 0.16); }
.nw .nw-title2 { margin-top: 0; font-size: clamp(1.15rem, 4.6vw, 1.6rem); }
.nw-in .nw-title2 { font-size: clamp(1.1rem, 4.4vw, 1.5rem); }
.nw-band.nw-sm { padding: 1.6rem 1.25rem 1.8rem; }
.nw-band.nw-sm .nw-title { font-size: clamp(1.25rem, 4.6vw, 1.8rem); }

.nw-sheet { position: relative; max-width: 1120px; margin: -3.4rem auto 0; padding: 0 0.7rem; }
.nw-sheet-in { background: var(--surface); border-radius: 20px; padding: 0.9rem 0.9rem 1.5rem; display: grid; gap: 1.4rem; box-shadow: 0 30px 70px -38px rgba(20, 16, 10, 0.5), 0 2px 8px rgba(20, 16, 10, 0.06); }
.nw-art { margin: 0; display: flex; flex-direction: column; gap: 0.65rem; }
.nw-art img { display: block; width: 100%; height: auto; border-radius: 6px; background: #14110D; box-shadow: 0 2px 4px rgba(20, 16, 10, 0.1), 0 22px 44px -22px rgba(20, 16, 10, 0.55); }
.nw-art figcaption { display: flex; flex-direction: column; gap: 0.1rem; padding: 0 0.15rem; }
.nw-art figcaption b { font-family: var(--font-head); font-size: 0.98rem; color: var(--ink); }
.nw-art figcaption span { font-size: 0.85rem; color: var(--muted); }
.nw-ask { display: flex; flex-direction: column; gap: 0.9rem; padding: 0 0.35rem; }
.nw-label { font-size: 0.85rem; font-weight: 700; letter-spacing: 0.04em; color: var(--accent); }
.nw-askq { font-family: var(--font-head); font-size: clamp(1.25rem, 4.6vw, 1.55rem); font-weight: 600; line-height: 1.55; color: var(--ink); }
.nw-verses { display: grid; gap: 0.6rem; }
.nw-verse { margin: 0; background: var(--accent-soft); border-radius: 10px; padding: 0.85rem 1rem 0.95rem; display: flex; flex-direction: column; gap: 0.3rem; }
.nw-verse figcaption { font-size: 0.82rem; font-weight: 700; color: var(--muted); letter-spacing: 0.02em; }
.nw-verse blockquote { margin: 0; font-family: var(--font-head); font-size: 1.02rem; font-weight: 600; line-height: 1.75; color: var(--ink); }
.nw details.nw-others { border: 1px solid var(--line); border-radius: 0.8rem; background: var(--surface); padding: 0 1rem; }
.nw details.nw-others > summary { cursor: pointer; font-weight: 700; padding: 0.75rem 0; min-height: 48px; box-sizing: border-box; }
.nw details.nw-others[open] { padding-bottom: 0.95rem; }
.nw-others ul { margin: 0.5rem 0 0; padding-left: 1.15rem; }
.nw-others li + li { margin-top: 0.55rem; }
.nw-small { font-size: 0.9rem; }
.nw-muted { color: var(--muted); }
.nw-others .nw-note { margin-top: 0.8rem; }
.nw-sheet-in > .nw-others { margin: -0.5rem 0.35rem 0; }

.nw-memory { max-width: 40rem; margin: 3.4rem auto 0; padding: 0 1.25rem; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 0.9rem; }
.nw-memq { font-family: var(--font-head); font-size: clamp(1.4rem, 5.4vw, 1.95rem); font-weight: 600; line-height: 1.5; text-wrap: balance; }
.nw-turn { font-family: var(--font-head); font-weight: 600; line-height: 1.7; color: var(--warm); }
.nw-start { width: 100%; max-width: 26rem; margin-top: 0.4rem; display: flex; flex-direction: column; gap: 0.55rem; }
.nw-start .btn { width: 100%; }

.nw-every { max-width: 1120px; margin: 3.6rem auto 0; padding: 0 1.1rem; display: flex; flex-direction: column; gap: 0.9rem; text-align: left; }
.nw-every .nw-h { font-family: var(--font-head); font-size: clamp(1.35rem, 5vw, 2rem); line-height: 1.35; margin: 0; }
.nw-every > p { max-width: 40em; }
.nw-every > .nw-label { margin-bottom: -0.5rem; }
.nw-every > p + p { margin-top: -0.55rem; }
.nw-cards { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(16rem, 84%); gap: 0.9rem; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0.2rem 0.1rem 0.6rem; margin-top: 0.3rem; }
.nw-card { scroll-snap-align: start; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; min-width: 0; }
.nw-pic { position: relative; aspect-ratio: 4 / 3; background: #14110D; }
.nw-pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.nw-ai { position: absolute; top: 10px; right: 10px; background: rgba(28, 26, 23, 0.62); color: #FBF6EC; font-size: 0.72rem; font-weight: 700; border-radius: 4px; padding: 2px 7px; pointer-events: none; }
.nw-bd { padding: 0.95rem 1.05rem 0.6rem; display: flex; flex-direction: column; gap: 0.45rem; flex: 1; }
.nw-where { font-size: 0.85rem; font-weight: 700; color: var(--muted); }
.nw-q { font-family: var(--font-head); font-size: 1.08rem; font-weight: 600; line-height: 1.55; color: var(--ink); }
.nw-go { margin-top: auto; align-self: flex-start; display: inline-flex; align-items: center; min-height: 48px; padding: 0; border: 0; background: none; font: inherit; font-weight: 700; color: var(--accent); text-decoration: none; cursor: pointer; }
.nw-go:hover { text-decoration: underline; text-underline-offset: 0.2em; }

/* 오늘의 질문 · 3초 연습 (대화 상자) */
.nw-try { --deep: #172822; --gold: #D8AF63; --tw: min(700px, calc(100vw - 16px)); width: var(--tw); max-width: none; max-height: calc(100dvh - 16px); margin: auto; padding: 0; border: 0; border-radius: 20px; background: var(--surface); color: var(--ink); box-shadow: 0 40px 90px -30px rgba(20, 16, 10, 0.6); overflow: hidden; }
.nw-try[data-step="result"].nw-reading{--tw:min(1120px, calc(100vw - 16px));background:#fbfaf5}
.nw-try[data-step="result"].nw-reading .nw-try-top{position:absolute;inset:0 0 auto auto;width:54px;height:55px!important;z-index:2;background:none;transition:none}
.nw-reading .nw-try-top>:not(.nw-try-x),.nw-reading .nw-try-body>:not(#nwPage){display:none!important}
.nw-reading .nw-try-x{background:transparent;color:#173e33}
.nw-try.nw-reading .nw-try-body{padding:0!important;display:block;overscroll-behavior:contain}
.nw-reading #nwPage{display:block;animation:none}
.nw-reading .nw-book{display:block}
.nw-try::backdrop { background: rgba(18, 16, 12, 0.62); }
.nw-try p { margin: 0; }
.nw-try-in { display: flex; flex-direction: column; max-height: calc(100dvh - 16px); }
.nw-try-top { position: relative; flex: none; min-height: 0; height: 60px; background: var(--deep); overflow: hidden; }
/* 사진: 질문을 듣는 동안은 크게, 대답할 때부터는 띠처럼 부드럽게 줄어요 */
.nw-try[data-photo="1"] .nw-try-top { height: calc(var(--tw) * 7 / 16); height: min(calc(var(--tw) * 7 / 16), 40dvh); transition: height 0.6s cubic-bezier(0.3, 0.7, 0.2, 1); }
.nw-try[data-photo="1"]:not([data-step="ask"]) .nw-try-top { height: calc(var(--tw) * 3 / 16); height: min(calc(var(--tw) * 3 / 16), 15dvh); }
.nw-try-top img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 32%; }
.nw-try[data-photo="0"] .nw-try-top img, .nw-try[data-photo="0"] .nw-ai { display: none; }
.nw-try .nw-ai { top: auto; bottom: 8px; right: 10px; }
.nw-try .nw-try-kicker { position: absolute; left: 1.25rem; top: 50%; transform: translateY(-50%); color: var(--gold); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.12em; }
.nw-try[data-photo="1"] .nw-try-kicker { display: none; }
.nw-try-x { position: absolute; top: 8px; right: 8px; width: 44px; height: 44px; border: 0; border-radius: 50%; background: rgba(20, 18, 14, 0.62); color: #FBF6EC; font: inherit; font-size: 1.5rem; line-height: 1; cursor: pointer; }
.nw-try-x:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
.nw-try-body { overflow-y: auto; padding: 1.15rem 1.25rem 1.4rem; display: flex; flex-direction: column; gap: 0.85rem; }
.nw-try-where { font-size: 0.85rem; font-weight: 700; color: var(--muted); }
.nw-cue { margin-top: -0.45rem !important; font-size: 0.9rem; color: var(--muted); }
.nw-tb { align-self: flex-start; max-width: 94%; background: var(--accent-soft); border-radius: 16px 16px 16px 4px; padding: 0.7rem 0.95rem 0.8rem; }
.nw-tb-who { font-size: 0.78rem; font-weight: 700; color: var(--accent); }
/* 2026-12-14 목소리: 아이 이름 옆 작은 '듣기' 단추와 'AI 목소리' 표시(사진의 'AI 그림'처럼) */
.nw-tb-who.nw-tb-vo { display: flex; flex-wrap: wrap; align-items: center; gap: 0.3rem 0.5rem; }
.nw-vo-g { display: inline-flex; align-items: center; gap: 0.45rem; margin: -0.35rem 0 0 auto; } /* 이름 길이와 상관없이 말풍선 오른쪽 위에 */
.nw-vo { display: inline-flex; align-items: center; justify-content: center; gap: 0.25rem; min-width: 5.2rem; min-height: 2.25rem; padding: 0 0.65rem 0 0.5rem; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--accent); font: inherit; font-size: 0.82rem; font-weight: 700; vertical-align: middle; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.nw-vo:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.nw-vo svg { width: 1rem; height: 1rem; flex: none; fill: currentColor; }
.nw-vo .nw-vo-stop, .nw-vo[aria-pressed="true"] .nw-vo-play { display: none; }
.nw-vo[aria-pressed="true"] .nw-vo-stop { display: block; }
.nw-vo[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: var(--bg); }
.nw-vo-ai { font-size: 0.72rem; font-weight: 600; color: var(--muted); white-space: nowrap; }
.nw-tb-line { font-family: var(--font-head); font-size: 1.15rem; font-weight: 600; line-height: 1.6; color: var(--ink); }
.nw-tb-sm .nw-tb-line { font-size: 1rem; }
.nw-tb-in { animation: nwIn 0.35s ease-out both; }
@keyframes nwIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.nw-try-h { font-weight: 600; line-height: 1.6; }
.nw-try-h:focus { outline: none; }
.nw-try-q { font-family: var(--font-head); font-size: 1.22rem; font-weight: 700; line-height: 1.45; }
.nw-center { text-align: center; }
.nw-count { align-self: center; position: relative; width: 96px; height: 96px; display: grid; place-items: center; }
.nw-count svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
.nw-count circle { fill: none; stroke: var(--accent); stroke-width: 2.6; stroke-dasharray: 125.7; stroke-dashoffset: 0; animation: nwRing 3s linear forwards; }
.nw-count b { font-family: var(--font-head); font-size: 2.5rem; line-height: 1; color: var(--accent); }
@keyframes nwRing { to { stroke-dashoffset: 125.7; } }
.nw-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.nw-try textarea { width: 100%; min-height: 5.2rem; resize: vertical; box-sizing: border-box; padding: 0.75rem 0.85rem; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); font: inherit; font-size: 1.02rem; line-height: 1.6; }
.nw-try textarea:focus { outline: none; border-color: var(--accent); }
.nw-link { align-self: flex-start; min-height: 44px; padding: 0.3rem 0; border: 0; background: none; color: var(--accent); font: inherit; font-weight: 700; text-decoration: underline; text-underline-offset: 0.2em; cursor: pointer; }
.nw-picks { display: flex; flex-direction: column; gap: 0.5rem; }
.nw-pick { width: 100%; min-height: 48px; padding: 0.8rem 1rem; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); color: var(--ink); font: inherit; font-size: 0.98rem; line-height: 1.6; text-align: left; cursor: pointer; }
.nw-pick:hover { border-color: var(--accent); background: var(--accent-soft); }
.nw-pick:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.nw-pick-none { color: var(--muted); }
.nw-need { font-family: var(--font-head); font-size: 1.3rem; font-weight: 700; line-height: 1.5; color: var(--ink); margin-top: -0.45rem !important; }
.nw-box { display: flex; flex-direction: column; gap: 0.6rem; padding: 1rem 1.05rem; border: 1px solid var(--line); border-radius: 14px; background: var(--bg); }
.nw-said { font-family: var(--font-head); font-size: 1.04rem; font-weight: 600; line-height: 1.65; }
.nw-seen { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.4rem; }
.nw-seen li { margin: 0; padding: 0.25rem 0.6rem; border-radius: 6px; font-size: 0.84rem; font-weight: 600; line-height: 1.5; }
.nw-seen .nw-ok { background: var(--accent-soft); color: var(--accent); }
.nw-seen .nw-ok::before { content: "✓ "; }
.nw-seen .nw-warn { background: var(--mid-soft, #F6EEDA); color: var(--warm, #7A5424); }
.nw-seen .nw-warn::before { content: "! "; }
.nw-next { display: flex; flex-direction: column; gap: 0.35rem; padding-top: 0.75rem; border-top: 1px solid var(--line); }
.nw-coach { font-size: 0.95rem; line-height: 1.75; color: var(--muted); }
.nw-model { display: flex; flex-direction: column; gap: 0.55rem; padding-top: 0.95rem; border-top: 1px solid var(--line); }
.nw-say { font-family: var(--font-head); font-size: 1.12rem; font-weight: 600; line-height: 1.65; background: var(--accent-soft); border-radius: 12px; padding: 0.9rem 1rem; }
.nw-rows { display: flex; flex-direction: column; gap: 0.1rem; padding-top: 0.95rem; border-top: 1px solid var(--line); }
.nw-rows > .nw-label { margin-bottom: 0.2rem; }
.nw-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "when go" "name go"; align-items: center; column-gap: 0.8rem; row-gap: 0.1rem; min-height: 48px; padding: 0.65rem 0.6rem; border-radius: 10px; color: var(--ink); text-decoration: none; }
.nw-row:hover { background: var(--accent-soft); }
.nw-row:focus-visible { outline: 3px solid var(--accent); outline-offset: 1px; }
.nw-row-when { grid-area: when; font-size: 0.8rem; font-weight: 700; color: var(--warm, #7A5424); }
.nw-row-name { grid-area: name; font-family: var(--font-head); font-size: 1.02rem; font-weight: 700; line-height: 1.45; }
.nw-row-go { grid-area: go; color: var(--accent); font-size: 1.25rem; font-weight: 700; line-height: 1; }
.nw-try-acts { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.2rem; }
.nw-try-acts > .btn { flex: 1 1 11rem; }
/* 아이의 말: 문장 하나씩, 마음속에서 떠오르는 자막처럼(아래에서 살짝 올라오며 또렷해져요). 자리는 처음부터 잡아 둬요 */
.nw-s { display: block; opacity: 0; transform: translateY(14px); filter: blur(3px); transition: opacity 1s ease-out, transform 1.1s cubic-bezier(0.2, 0.7, 0.2, 1), filter 1s ease-out; }
.nw-s.on { opacity: 1; transform: none; filter: none; }
.nw-s + .nw-s { margin-top: 0.2em; }
.nw-tb:focus, .nw-chat:focus { outline: none; }
.nw-stage { align-self: stretch; min-height: 8.6rem; display: flex; flex-direction: column; align-items: center; gap: 0.85rem; }
.nw-stage > * { animation: nwIn 0.35s ease-out both; }
.nw-try .nw-wait { margin-top: 0.7rem; color: var(--muted); font-size: 0.92rem; text-align: center; }
.nw-after { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.06em; color: var(--warm, #7A5424); }
.nw-rise { display: flex; flex-direction: column; gap: 0.85rem; animation: nwIn 0.45s 0.1s ease-out both; }
/* 주고받기 */
.nw-chat { display: flex; flex-direction: column; gap: 0.7rem; }
.nw-tb.nw-me { align-self: flex-end; background: var(--me, #F4EFE2); border: 1px solid var(--me-line, rgba(143, 104, 56, 0.34)); border-radius: 16px 16px 4px 16px; }
.nw-tb.nw-me .nw-tb-who { color: var(--warm, #7A5424); }
.nw-tb.nw-me .nw-tb-line { font-family: var(--font-body); font-size: 1.02rem; font-weight: 500; line-height: 1.7; white-space: pre-wrap; }
.nw-thinking .nw-tb-line { font-family: var(--font-body); font-size: 0.98rem; font-weight: 500; font-style: italic; color: var(--muted); }
.nw-talk-foot, .nw-composer, .nw-done, .nw-rv { display: flex; flex-direction: column; gap: 0.7rem; }
.nw-counter { font-size: 0.86rem; color: var(--muted); }
.nw-link.nw-inline { display: inline; min-height: 0; padding: 0; vertical-align: baseline; }
.nw-alert { display: flex; flex-direction: column; gap: 0.4rem; padding: 0.9rem 1rem; border-radius: 12px; background: var(--low-soft, #F2E3DE); border: 1px solid var(--low, #8A2E22); line-height: 1.65; }
.nw-alert b { color: var(--low, #8A2E22); }
.nw-alert ul { margin: 0; padding-left: 1.1rem; font-size: 0.92rem; }
.nw-notice { padding: 0.75rem 0.95rem; border-radius: 12px; background: var(--mid-soft, #F2E9D8); line-height: 1.65; }
/* AI 돌아보기 */
.nw-sum { line-height: 1.75; }
.nw-seen .nw-mid { background: var(--mid-soft, #F2E9D8); color: var(--mid, #7B531E); }
.nw-seen .nw-low { background: var(--low-soft, #F2E3DE); color: var(--low, #8A2E22); }
.nw-seen .nw-low::before { content: "! "; }
.nw-sub, .nw-inner { display: flex; flex-direction: column; gap: 0.4rem; }
.nw-more summary { min-height: 44px; display: flex; align-items: center; font-weight: 700; color: var(--accent); cursor: pointer; }
.nw-try .nw-more > * + * { margin-top: 0.6rem; }
.nw-try .nw-more p { line-height: 1.7; font-size: 0.95rem; }
.nw-bar { height: 3px; border-radius: 2px; background: var(--line); overflow: hidden; }
.nw-bar span { display: block; width: 30%; height: 100%; background: var(--accent); animation: nwBar 1.6s ease-in-out infinite; }
@keyframes nwBar { from { transform: translateX(-100%); } to { transform: translateX(340%); } }
/* 같은 핵심, 다른 언어 */
.nw-core { display: flex; flex-direction: column; gap: 0.6rem; padding-top: 0.95rem; border-top: 1px solid var(--line); }
.nw-core-msg { font-family: var(--font-head); font-size: 1.05rem; font-weight: 600; line-height: 1.7; padding-left: 0.85rem; border-left: 3px solid var(--gold); }
.nw-langs { display: flex; flex-wrap: wrap; gap: 0.4rem; }
/* 영어판은 단추 이름이 길어서, 한 줄에 하나 남는 일 없이 같은 너비로 둘씩(휴대폰은 하나씩) 놓아요 */
html[lang="en"] .nw-langs { display: grid; grid-template-columns: repeat(auto-fill, minmax(12.5rem, 1fr)); }
.nw-lchip { min-height: 44px; padding: 0.45rem 0.9rem; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--ink); font: inherit; font-size: 0.93rem; font-weight: 600; cursor: pointer; }
.nw-lchip:hover { border-color: var(--accent); }
.nw-lchip[aria-pressed="true"] { background: var(--accent); border-color: var(--accent); color: var(--accent-ink, #FBF9F5); }
.nw-lchip:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.nw-lang { display: flex; flex-direction: column; gap: 0.45rem; }
.nw-lang:empty { display: none; }
.nw-lsay { line-height: 1.8; }
.nw-miss { font-size: 0.9rem; line-height: 1.65; padding: 0.6rem 0.8rem; border-radius: 10px; background: var(--mid-soft, #F2E9D8); }
/* 결과 장 넘기기: 위에는 얇은 진행 막대(눌러서 바로 가기), 아래에는 이전·다음 */
.nw-pg { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 6px; margin: -0.3rem 0 -0.5rem; }
.nw-pg-seg { height: 30px; padding: 0; border: 0; background: none; cursor: pointer; display: flex; align-items: center; }
.nw-pg-seg span { display: block; width: 100%; height: 4px; border-radius: 2px; background: var(--line); transition: background 0.25s; }
.nw-pg-seg.on span { background: var(--accent); }
.nw-pg-seg:focus-visible { outline: 3px solid var(--accent); outline-offset: 1px; border-radius: 4px; }
.nw-pg-now { font-size: 0.8rem; font-weight: 700; letter-spacing: 0.04em; color: var(--muted); }
.nw-pg-now:focus { outline: none; }
.nw-page { display: flex; flex-direction: column; gap: 0.85rem; }
.nw-page.nw-flip { animation: nwPage 0.32s ease-out both; }
@keyframes nwPage { from { opacity: 0; transform: translateX(16px); } to { opacity: 1; transform: none; } }
.nw-page > .nw-model, .nw-page > .nw-core, .nw-page > .nw-rows { padding-top: 0; border-top: 0; }
.nw-pg-nav { display: flex; flex-direction: column; align-items: stretch; gap: 0.35rem; padding-top: 0.9rem; border-top: 1px solid var(--line); }
.nw-pg-nav > .nw-link { align-self: center; }
.nw-pg-btns { display: flex; gap: 0.5rem; }
.nw-pg-btns .nw-nextpg { flex: 1 1 auto; }
.nw-pg-btns .nw-prev { flex: 0 0 auto; min-width: 52px; padding-left: 0; padding-right: 0; font-size: 1.3rem; line-height: 1; }
.nw-retry { margin-top: 0.1rem; }
/* '다시 3초' 귀띔: 아이 말 위에 금빛 줄 하나로 조용히. 다시 한 결과에서 귀띔한 것이 들어갔으면 첫 장 맨 위에 한 줄 */
.nw-tip { display: flex; flex-direction: column; gap: 0.25rem; padding: 0.65rem 0.95rem 0.6rem; border-left: 3px solid var(--gold); border-radius: 4px 12px 12px 4px; background: var(--bg); animation: nwIn 0.35s ease-out both; }
.nw-tip:focus { outline: none; }
.nw-tip p { line-height: 1.65; }
.nw-tip .nw-link { min-height: 40px; padding: 0.15rem 0; }
.nw-tip-line { display: flex; flex-direction: column; gap: 0.15rem; padding: 0.2rem 0 0.15rem; }
.nw-tip-line[hidden] { display: none; }
.nw-tip .nw-said:focus, .nw-tip .nw-fix:focus { outline: none; }
/* 예시: '아까 하신 말'(흐리게) 아래에 '이번엔 이렇게' — 2026-12-12 지훈 님 요청: 귀띔이 한눈에 들어오게 */
.nw-fix { display: flex; flex-direction: column; gap: 0.1rem; }
.nw-fix .nw-was + .nw-label { margin-top: 0.4rem; }
.nw-was { color: var(--muted); font-size: 0.95rem; line-height: 1.6; }
.nw-tip-s { padding: 0.5rem 0.9rem; }
.nw-tip-s p { font-size: 0.92rem; }
.nw-tip-s .nw-label { margin-right: 0.3rem; }
.nw-ready { justify-content: center; gap: 0.5rem; padding-top: 0.3rem; }
.nw-ready .nw-try-acts { justify-content: center; margin-top: 0.35rem; }
.nw-last { border-top: 1px solid var(--line); padding-top: 0.9rem; }
.nw-last .nw-try-h { margin-bottom: -0.2rem; }
.nw-won { align-self: flex-start; padding: 0.35rem 0.8rem; border-radius: 999px; background: var(--accent-soft); color: var(--accent); font-size: 0.9rem; font-weight: 700; line-height: 1.5; }
.nw-won::before { content: "✓ "; }
/* 선생님의 마음(어려웠을 때만 한 줄) */
.nw-heart { display: flex; flex-direction: column; gap: 0.1rem; padding: 0.8rem 0.95rem 0.45rem; border-radius: 12px; background: var(--accent-soft); }
.nw-heart p { line-height: 1.7; }
button.nw-row { width: 100%; border: 0; background: none; font: inherit; text-align: left; cursor: pointer; }
.nw-row.nw-book:hover { background: none; }
.nw-copy { grid-area: go; min-height: 40px; padding: 0.35rem 0.8rem; border: 1px solid var(--line); border-radius: 999px; background: var(--surface); color: var(--accent); font: inherit; font-size: 0.85rem; font-weight: 700; white-space: nowrap; cursor: pointer; }
.nw-copy:hover { border-color: var(--accent); }
.nw-copy:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
/* 지난 연습 (2026-12-12 지훈 님 요청: 오늘의 질문 연습을 이 기기에만 남겨 다시 보기 · 같은 날 13:37: 질문별로 정리하고 변화가 보이게) */
.nw-logbtn { margin-top: 0.4rem; min-height: 44px; padding: 0.3rem 0.7rem; border: 0; border-radius: 6px; background: none; color: rgba(239, 232, 220, 0.86); font: inherit; font-size: 0.9rem; font-weight: 600; text-decoration: underline; text-underline-offset: 0.22em; cursor: pointer; }
.nw-logbtn:hover { color: #FBF6EC; }
.nw-links { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 0.6rem; }
.nw-logbtn:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
.nw-logbtn[hidden] { display: none; }
.nw-keep { display: flex; flex-direction: column; align-items: flex-start; gap: 0.35rem; padding-top: 0.75rem; border-top: 1px dashed var(--line); }
.nw-keep:focus, .nw-logwhen:focus, .nw-try .nw-notice:focus { outline: none; }
.nw-keep .nw-link:not(.nw-inline) { min-height: 44px; }
.nw-keepup { display: flex; flex-direction: column; gap: 0.25rem; }
.nw-loghead { display: flex; flex-direction: column; gap: 0.3rem; }
.nw-logwhen { font-family: var(--font-head); font-size: 1.12rem; font-weight: 700; line-height: 1.45; color: var(--ink); }
.nw-logl { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.55rem; }
.nw-logl li { margin: 0; }
.nw-logi { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) auto; grid-template-areas: "top go" "q go" "who go"; column-gap: 0.75rem; row-gap: 0.25rem; align-items: center; padding: 0.8rem 0.9rem; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); color: var(--ink); font: inherit; text-align: left; cursor: pointer; }
.nw-logi:hover { border-color: var(--accent); background: var(--accent-soft); }
.nw-logi:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.nw-logi-top { grid-area: top; display: flex; flex-wrap: wrap; gap: 0.15rem 0.6rem; font-size: 0.8rem; font-weight: 700; color: var(--warm, #7A5424); }
.nw-logi-mode { color: var(--muted); font-weight: 600; }
.nw-logi-q { grid-area: q; font-family: var(--font-head); font-size: 1rem; font-weight: 600; line-height: 1.5; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.nw-logi-who { grid-area: who; font-size: 0.85rem; color: var(--muted); }
.nw-logi .nw-row-go { grid-area: go; }
.nw-logacts { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.nw-logacts > .btn { flex: 1 1 10rem; }
.nw-logfoot { display: flex; flex-direction: column; gap: 0.55rem; padding-top: 0.9rem; border-top: 1px solid var(--line); }
.nw-logfoot p { line-height: 1.65; }
.nw-won-s { color: var(--accent); font-weight: 700; }
/* 변화 보기: 바뀐 것만 낱말 둘로(아직 · 조금 · 잘함). '지난번과 견주면' · '바로 앞 연습과 견주면'에서 써요 */
.nw-pill { display: inline-block; padding: 0.05rem 0.55rem; border-radius: 999px; font-size: 0.82rem; font-weight: 700; line-height: 1.6; }
.nw-pill.nw-ok { background: var(--accent-soft); color: var(--accent); }
.nw-pill.nw-mid { background: var(--mid-soft, #F2E9D8); color: var(--mid, #7B531E); }
.nw-pill.nw-low { background: var(--low-soft, #F2E3DE); color: var(--low, #8A2E22); }
.nw-chg { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.3rem; }
.nw-chg li { margin: 0; line-height: 1.75; }
.nw-chg b { margin-right: 0.35rem; }
/* 되돌아보기 (2026-12-13 지훈 님 요청: 점 지도 대신, 되돌아봤을 때 '자라고 있고 코칭을 받는다'는 뿌듯함이 들게.
   기능은 늘어뜨리지 않고 그때그때 필요한 것만 — 참이 아닌 줄은 나오지 않아요) */
.nw-look { display: flex; flex-direction: column; gap: 0.75rem; padding: 1.15rem 1.15rem 1.2rem; border: 1px solid var(--line); border-radius: 16px; background: var(--bg); }
.nw-look-k { font-size: 0.85rem; font-weight: 700; color: var(--warm, #7A5424); }
.nw-look-h { font-family: var(--font-head); font-size: 1.3rem; font-weight: 700; line-height: 1.5; color: var(--ink); }
.nw-look-l { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.4rem; }
.nw-look-l li { position: relative; margin: 0; padding-left: 1.8rem; line-height: 1.65; }
.nw-look-l li::before { content: "✓"; position: absolute; left: 0; top: 0.2em; width: 1.3rem; height: 1.3rem; border-radius: 50%; background: var(--mid-soft, #F2E9D8); color: var(--warm, #7A5424); font-size: 0.75rem; font-weight: 700; line-height: 1.3rem; text-align: center; }
/* 2026-12-13 11:34 지훈 님: 다닥다닥 붙지 않게 — '다음에 해 볼 한 가지'는 이름만 보이고 누르면 펼쳐져요 */
.nw-look-next { margin-top: 0.15rem; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.nw-try .nw-look-next > summary { gap: 0.4rem; min-height: 52px; padding: 0.35rem 0.95rem; }
.nw-look-next > summary b { color: var(--ink); }
.nw-sumt { min-width: 0; overflow-wrap: normal; }
.nw-look-next > summary::after { margin-left: auto; }
.nw-look-next[open] > summary { border-bottom: 1px solid var(--line); }
.nw-try .nw-look-next > .nw-look-in { display: flex; flex-direction: column; gap: 0.45rem; margin-top: 0; padding: 0.8rem 0.95rem 0.95rem; }
.nw-look-in .nw-try-acts { margin-top: 0.3rem; }
/* 2026-12-14 05:03 지훈 님 요청: 되돌아보기 제목 오른쪽 빈자리에 네 잎(12/13 시안 A, 크게 · 금빛 테).
   잎 하나가 한 가지(위 반기기 · 오른쪽 나누기 · 아래 정직하게 · 왼쪽 문 열어 두기) · 채워질수록 잘함 · 금빛 테는 처음보다 자란 잎.
   누르면 처음 모양으로 잠깐 돌아갔다가 지금 모양으로 자라고, 아래에 달라진 점이 펼쳐져요(한 번 더 누르면 접혀요) */
.nw-try { --leaf: var(--good, #1E4735); --leaf-bg: var(--good-soft, #E5EBE5); --leaf-rim: #B9862B; }
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) .nw-try { --leaf-rim: #E0B45F; } }
:root[data-theme="dark"] .nw-try { --leaf-rim: #E0B45F; }
.nw-look-top { display: flow-root; overflow-wrap: normal; } /* 잎 옆이 좁아도 낱말 가운데서 끊지 않고 다음 줄로 */
.nw-look-top > .nw-look-h, .nw-look-top > .nw-look-l { margin-top: 0.75rem; }
.nw-look-top > .nw-look-l { display: block; }
.nw-look-top > .nw-look-l li + li { margin-top: 0.4rem; }
.nw-nq { white-space: nowrap; }
/* 잎은 오른쪽에 띄워 두고 글은 그 옆을 돌아 흘러요(잎 아래로 내려가면 다시 넓게) — 휴대폰에서 제목이 좁아지지 않게 */
.nw-look-top > .nw-leaf { float: right; max-width: 34vw; margin: -0.4rem -0.45rem 0.4rem 0.6rem; }
.nw-leaf { --cut: var(--bg); display: flex; flex-direction: column; align-items: center; gap: 0.2rem; padding: 0.4rem 0.45rem 0.45rem; border: 0; border-radius: 14px; background: none; color: var(--accent); font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
@media (hover: hover) { .nw-leaf:hover { --cut: var(--accent-soft); background: var(--accent-soft); } }
.nw-leaf:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.nw-leaf > svg { display: block; width: min(5rem, 25vw); height: min(5rem, 25vw); overflow: visible; } /* 큰 글씨여도 화면의 4분의 1을 넘지 않게 */
.nw-leaf-cap { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.8rem; font-weight: 700; line-height: 1.3; text-align: center; text-wrap: balance; }
.nw-leaf-cap::after { content: ""; flex: none; width: 0.4rem; height: 0.4rem; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-0.12rem) rotate(45deg); transition: transform 0.2s ease; }
.nw-leaf[aria-expanded="true"] .nw-leaf-cap::after { transform: translateY(0.1rem) rotate(-135deg); }
@media (min-width: 600px) {
  .nw-look-top > .nw-leaf { margin-left: 1.1rem; }
  .nw-leaf > svg { width: min(7.2rem, 22vw); height: min(7.2rem, 22vw); }
}
.nw-lf-bg { fill: var(--leaf-bg); }
.nw-lf-f, .nw-lf-m { fill: var(--leaf); transform-box: view-box; transform-origin: 0 0; }
.nw-lf-f { transform: scale(var(--b)); transition: transform 0.75s cubic-bezier(0.3, 0.7, 0.2, 1); }
.nw-lf-o { fill: none; stroke: var(--leaf); stroke-opacity: 0.45; stroke-width: 0.8; }
.nw-lf-x { fill: none; stroke: var(--cut, var(--bg)); stroke-width: 1.5; }
.nw-lf-k { fill: none; stroke: var(--leaf); stroke-width: 1.5px; stroke-linejoin: round; }
.nw-lf-g { fill: none; stroke: var(--leaf-rim); stroke-width: 3.5px; stroke-linecap: round; opacity: var(--g, 1); transition: opacity 0.45s ease; }
.nw-leaf.nw-leaf-a .nw-lf-f { transform: scale(var(--a)); transition-duration: 0.3s; transition-delay: 0s !important; }
.nw-leaf.nw-leaf-a .nw-lf-g { opacity: 0; transition-duration: 0.2s; transition-delay: 0s !important; }
/* 펼친 곳: 네 가지마다 처음 → 지금(작은 잎 둘)과 한마디, 맨 아래는 읽는 법 */
.nw-leafcmp { --cut: var(--surface); display: flex; flex-direction: column; gap: 0.6rem; padding: 0.85rem 0.95rem 0.9rem; border: 1px solid var(--line); border-radius: 12px; background: var(--surface); }
.nw-leafcmp[hidden] { display: none; }
.nw-lfrows { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.nw-lfrows li { display: flex; flex-wrap: wrap; align-items: center; gap: 0.3rem 0.65rem; margin: 0; padding: 0.5rem 0; border-top: 1px solid var(--line); }
.nw-lfrows li:first-child { border-top: 0; padding-top: 0.15rem; }
.nw-lfrows b { color: var(--ink); }
.nw-lfpair { display: inline-flex; align-items: center; gap: 0.2rem; flex: none; }
.nw-lfm { display: block; width: 1.8rem; height: 1.8rem; flex: none; }
.nw-lfm .nw-lf-o { stroke-width: 1.4; }
.nw-lfm .nw-lf-x { stroke-width: 2.6; }
.nw-lfm .nw-lf-g { stroke-width: 2.2px; }
.nw-lfto { color: var(--muted); font-size: 0.85rem; line-height: 1; }
.nw-lfv, .nw-lfrows .nw-pill { margin-left: auto; }
.nw-lfv { font-size: 0.9rem; font-weight: 700; color: var(--muted); }
.nw-lfv.nw-up { color: var(--warm, #7A5424); }
.nw-lfkey { display: flex; flex-wrap: wrap; gap: 0.2rem 0.85rem; padding-top: 0.55rem; border-top: 1px dashed var(--line); font-size: 0.8rem; color: var(--muted); }
.nw-lfkey > span { display: inline-flex; align-items: center; gap: 0.3rem; }
.nw-lfkey svg { display: block; width: 0.95rem; height: 0.95rem; flex: none; }
.nw-ex > summary { min-height: 40px; }
/* 접어 둔 곳(자세히 보기 · 예시 보기 · 이 질문에서 네 가지는)은 누를 수 있다는 것이 보이게 작은 꺾쇠를 붙여요(2026-12-13) */
.nw-more > summary { list-style: none; }
.nw-more > summary::-webkit-details-marker { display: none; }
.nw-more > summary::after { content: ""; flex: none; width: 0.5rem; height: 0.5rem; margin-left: 0.6rem; border-right: 2px solid currentColor; border-bottom: 2px solid currentColor; transform: translateY(-0.15rem) rotate(45deg); transition: transform 0.2s ease; }
.nw-more[open] > summary::after { transform: translateY(0.12rem) rotate(-135deg); }
/* 같은 질문, 처음의 나와 지금의 나: 내 말 둘을 위아래로. 처음은 흐리게(점선), 지금은 또렷하게 */
.nw-then { display: flex; flex-direction: column; gap: 0.45rem; padding: 1rem 1.05rem; border: 1px solid var(--line); border-radius: 14px; background: var(--bg); }
.nw-then .nw-tb { align-self: stretch; max-width: none; border-radius: 14px; }
.nw-then .nw-then-a { background: transparent; border-style: dashed; }
.nw-then .nw-then-a .nw-tb-line { color: var(--muted); }
.nw-then-to { align-self: center; color: var(--warm, #7A5424); font-size: 1.1rem; line-height: 1; }
.nw-grew { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.2rem; }
.nw-grew li { margin: 0; line-height: 1.7; }
.nw-grew li::before { content: "✓ "; color: var(--warm, #7A5424); font-weight: 700; }
.nw-then .nw-grew { margin-top: 0.3rem; padding-top: 0.6rem; border-top: 1px solid var(--line); }
.nw-tips p { line-height: 1.75; }
/* 지난 연습 화면은 덩어리 사이를 조금 더 띄워요 · 질문 화면의 질문은 머리글보다 한 단계 작게 */
.nw-try[data-step="log"] .nw-try-body { gap: 1.1rem; }
.nw-logk { font-size: 0.85rem; font-weight: 700; color: var(--warm, #7A5424); }
.nw-try-q.nw-qline { font-size: 1.08rem; font-weight: 600; line-height: 1.65; }
.nw-grew2 { display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 0.55rem; margin-top: 0.3rem; padding-top: 0.7rem; border-top: 1px solid var(--line); }
.nw-chips { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 0.35rem; }
.nw-chips li { margin: 0; padding: 0.15rem 0.65rem; border-radius: 999px; background: var(--mid-soft, #F2E9D8); color: var(--warm, #7A5424); font-size: 0.88rem; font-weight: 700; line-height: 1.6; }
.nw-chips li::before { content: "✓ "; }
.nw-cmp1 { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.2rem 0.75rem; font-size: 0.92rem; line-height: 1.6; }
.nw-tools > summary, .nw-sess > summary { color: var(--muted); }
/* 질문별 목록 한 칸: 이름 · 연습 N번 · 날짜 / 질문 한 줄 / 자란 것 한 줄(학년은 질문 화면에서) */
.nw-qrow { grid-template-areas: "top go" "q go"; padding: 0.75rem 0.9rem; }
.nw-qrow.nw-hi { grid-template-areas: "top go" "q go" "hi go"; }
.nw-logi-name { color: var(--ink); font-size: 0.95rem; }
.nw-qrow .nw-logi-top { align-items: baseline; }
.nw-qrow .nw-logi-q { -webkit-line-clamp: 1; font-size: 0.98rem; font-weight: 500; }
.nw-logi-hi { grid-area: hi; min-width: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font-size: 0.85rem; font-weight: 700; color: var(--warm, #7A5424); }
.nw-logi-hi.nw-plain { color: var(--muted); font-weight: 600; }
@media (max-width: 640px) {
  .nw-try[data-photo="1"] .nw-try-top { height: calc(var(--tw) * 9 / 16); height: min(calc(var(--tw) * 9 / 16), 36dvh); }
  .nw-try[data-photo="1"]:not([data-step="ask"]) .nw-try-top { height: calc(var(--tw) * 5 / 16); height: min(calc(var(--tw) * 5 / 16), 18dvh); }
  .nw-try-body { padding: 1rem 1rem 1.2rem; }
}
@media (prefers-reduced-motion: reduce) { .nw-count circle, .nw-tb-in, .nw-rise, .nw-stage > *, .nw-bar span, .nw-page.nw-flip, .nw-tip { animation: none; } .nw-s { transition: none; } .nw-try .nw-try-top { transition: none; } .nw-more > summary::after { transition: none; } .nw-lf-f, .nw-lf-g, .nw-leaf-cap::after { transition: none; } }
@media (min-width: 1000px) {
  .nw-band { padding: 2.9rem 2rem 8.2rem; }
  .nw-title { font-size: clamp(2rem, 3.2vw, 2.55rem); }
  .nw-line { font-size: 1.05rem; }
  .nw-band.nw-sm { padding: 2.2rem 2rem 2.4rem; }
  .nw { --page: min(1120px, calc(100vw - 2 * clamp(32px, 4vw, 64px))); }
  .nw-sheet { margin-top: -6.4rem; padding: 0; max-width: var(--page); }
  .nw-sheet-in { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 2.8rem; padding: 2rem; align-items: start; border-radius: 24px; }
  .nw-ask { padding: 0.3rem 0.6rem 0 0; }
  /* '다른 사람들은 무엇을 보았을까요?'는 그림과 질문 아래에 가로로 펼쳐져요(그림 밑이 비지 않게) */
  .nw-sheet-in > .nw-others { grid-column: 1 / -1; margin: -0.6rem 0 0; padding: 0 1.4rem; }
  .nw details.nw-others[open] { padding-bottom: 1.3rem; }
  .nw-others ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 3.2rem; row-gap: 0.75rem; margin-top: 0.8rem; }
  .nw-others li + li { margin-top: 0; }
  .nw-memory { margin-top: 5.5rem; }
  .nw-every { margin-top: 5.5rem; padding: 0; max-width: var(--page); }
  .nw-cards { grid-auto-flow: row; grid-template-columns: repeat(3, minmax(0, 1fr)); overflow: visible; }
  /* PC에서는 '절기와 그림'처럼: 짙은 띠는 화면 끝까지, 그림 종이와 사진 카드는 너비 1120px까지 */
  .nw-in { --page: min(1120px, calc(100vw - 2 * clamp(32px, 4vw, 64px))); --out: calc((100% - var(--page)) / 2); }
  .nw-in .nw-band { margin-inline: var(--out); border-radius: 0; background: none; border-image: conic-gradient(var(--deep) 0 0) fill 0 / / 0 100vmax; padding: 3.4rem 2rem 8.6rem; }
  .nw-in .nw-title { font-size: clamp(2.1rem, 2.6vw, 2.75rem); line-height: 1.28; max-width: none; }
  .nw-in .nw-title2 { font-size: clamp(1.45rem, 1.8vw, 1.85rem); line-height: 1.4; }
  .nw-doubt { margin-top: 3rem; padding-top: 2.6rem; }
  .nw-in .nw-sheet { margin: -6.6rem var(--out) 0; padding: 0; }
  .nw-in .nw-sheet-in { gap: 44px; padding: 44px; }
  .nw-in .nw-every { margin: 5.5rem var(--out) 0; padding: 0; }
  .nw-in .nw-cards { gap: 1.25rem; }
}

/* 대화 연습 · 장을 넘기거나 '한 번에 보기'를 누르면 대기 없이 읽는다. */
.nw-try-body > *, .nw-page > * { flex-shrink:0; min-width:0 }
.nw-pace { position:absolute; left:8px; top:6px; display:flex; max-width:calc(100% - 70px); align-items:center; border-radius:12px; background:rgba(17,34,28,.84) }
.nw-try-top:has(.nw-pace) .nw-try-kicker{visibility:hidden}
.nw-pace button { font:inherit; font-size:clamp(14px,3.8vw,.87rem); color:white; background:transparent; border:0; padding:.25rem .55rem; min-height:44px; cursor:pointer; border-radius:.55rem }
.nw-pace button:last-child{background:#ffffff20;font-weight:650}
.nw-pace button:hover{text-decoration:underline;text-underline-offset:.24em}
.nw-try .nw-pending{opacity:0!important;pointer-events:none!important;animation:none!important;transition:none!important}
.nw-try .nw-appear{animation:nwArrive .46s ease-out both}
.nw-try .nw-tb-line .nw-appear{transition:none}
.nw-try .nw-page .nw-tb-line span{white-space:pre-line}
@keyframes nwArrive {from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.nw-try .nw-pg-nav{margin-top:auto}
.nw-try .nw-say{overflow-wrap:anywhere}
.nw .nw-remind{margin:clamp(2.4rem,7vw,5rem) auto 0;display:grid;grid-template-columns:minmax(0,1.14fr) minmax(0,1fr);align-items:center;gap:5%;text-align:left;max-width:67rem;padding:1.1rem 0}
.nw-remind .nw-letter{padding-left:2%}
.nw-remind .nw-label{color:var(--warm);font-size:.94rem;display:flex;gap:.55rem;align-items:center}
.nw-remind .nw-label:before{content:"";width:1.6rem;height:2px;background:#bf9452}
.nw-remind h2{margin:.96rem 0;color:var(--ink);font-family:var(--font-head);font-size:clamp(1.55rem,3vw,2.48rem);line-height:1.52;letter-spacing:-.045em;text-wrap:balance}
.nw-remind em{position:relative;font-style:normal;white-space:nowrap;isolation:isolate}
.nw-remind em svg{position:absolute;left:-4%;bottom:0;width:106%;height:.24em;z-index:-1;color:#d9ab62}
.nw-remind .nw-story{margin:.7rem 0 1.45rem;font-size:1.04rem;line-height:1.8}
.nw-remind figure{margin:0;position:relative}
.nw-remind img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:.28rem}
.nw-remind figcaption{position:absolute;bottom:8px;right:8px;background:#252b25b8;color:#fff;font-size:.75rem;padding:.14rem .39rem;border-radius:4px}
.nw-remind .nw-begin{display:flex;align-items:center;flex-wrap:wrap;gap:.5rem .8rem}
.nw-remind .nw-begin small{color:var(--muted);font-size:.88rem}
@media(max-width:700px){
.nw .nw-remind{grid-template-columns:1fr;gap:1.4rem}
.nw-remind figure{order:-1}
.nw-remind img{aspect-ratio:1.6;object-position:50% 10%}
.nw-remind .nw-letter{padding:0}
.nw-remind h2{font-size:clamp(1.5rem,6.3vw,2.12rem)}
.nw-remind .nw-begin .btn{font-size:.94rem;padding-inline:.9rem}
}
@media(prefers-reduced-motion:reduce){.nw-try .nw-appear{animation:none}}

@media print { .nw, .nw-try { display: none !important; } }
`;
  function ensureCss() {
    if (document.getElementById("nw-css")) return;
    const s = document.createElement("style");
    s.id = "nw-css";
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* o.heading: "h1"(따로 떨어진 화면) 또는 "h2"(본 화면처럼 h1이 이미 있는 곳) */
  function titleHtml(o) {
    const H = o.heading === "h2" ? "h2" : "h1";
    return `${o.eyebrow ? `<p class="nw-eyebrow">${esc(o.eyebrow)}</p>` : ""}<${H} class="nw-title" id="nwTitle"><span>의심하는 아이는 믿음에서</span> <span>멀어지는 중일까요, 다가오는 중일까요?</span></${H}>`;
  }
  /* 작은 띠: 제목만. o.title·o.sub로 그 화면의 제목을 줄 수 있어요('다음 주에 다시 꺼내기') */
  function compact(o) {
    o = o || {};
    ensureCss();
    const H = o.heading === "h2" ? "h2" : "h1";
    const head = o.title
      ? `${o.eyebrow ? `<p class="nw-eyebrow">${esc(o.eyebrow)}</p>` : ""}<${H} class="nw-title" id="nwTitle">${esc(o.title)}</${H}>${o.sub ? `<p class="nw-line">${esc(o.sub)}</p>` : ""}`
      : titleHtml(o);
    return `<section class="nw nw-band nw-sm${o.inset ? " nw-in" : ""}" aria-labelledby="nwTitle">${head}</section>`;
  }
  /* o.inset: 좁은 본문 안에 둥근 판으로 넣음(본 화면)
     o.startHtml: 시작 단추(각 화면이 넣음) · o.startNote: 단추 위 한 줄 */
  function desktopBand(o, today) {
    const H = o.heading === "h2" ? "h2" : "h1", H2 = o.heading === "h2" ? "h3" : "h2";
    const dailyNote = "질문은 날마다 하나씩 바뀌어요";
    const note = EN() ? `3분이면 충분해요 · ${dailyNote}`
      : `3분이면 충분해요<span aria-hidden="true"> · </span><a href="children.html" aria-label="${dailyNote} — 아이별 질문 모아 보기" title="아이별 질문 모아 보기">${dailyNote}</a>`;
    const live = today ? `<div class="nw-live">
        <p class="nw-eyebrow">오늘의 질문 · ${esc(todayLabel())}</p>
        <${H} class="nw-title" id="nwTitle"><span>아이가 지금 말을 걸어요.</span> <span>3초 안에, 어떤 말이 나올까요?</span></${H}>
        <p class="nw-line">아이의 말이 끝나면 3초가 흘러가요. 그 안에 소리 내어 대답해 보세요.</p>
        <button class="nw-cta" type="button" data-nw-live>${EN()?"질문 듣기":"질문 보기"}</button>
        <p class="nw-cta-note">${note}</p>
        <div class="nw-links">
          ${logLinkHtml()}${firstLinkHtml()}
        </div>
      </div>` : "";
    const doubtHead = live
      ? `<${H2} class="nw-title nw-title2" id="nwDoubtT"><span>의심하는 아이는 믿음에서</span> <span>멀어지는 중일까요, 다가오는 중일까요?</span></${H2}>`
      : titleHtml(o);
    return `<section class="nw-band" aria-labelledby="nwTitle">${live}
      <div class="${live ? "nw-doubt" : ""}">${doubtHead}
      <p class="nw-line">교회 다니는 고등학생의 70% 이상이 신앙을 심각하게 의심해 본 적이 있지만, 그 이야기를 누구에게든 털어놓은 학생은 절반도 되지 않았습니다.</p>
      <p class="nw-bandask">그 아이들은 왜 아무에게도 말하지 않았을까요?</p>
      <p class="nw-src"><a href="${esc(doubtUrl())}" target="_blank" rel="noopener">출처: 풀러 청소년 연구소 연구 (영어 기사)</a></p>
      ${o.skipTo ? `<button class="nw-skip" type="button" data-nw-skip="${esc(o.skipTo)}">연습 메뉴로 바로 가기 ↓</button>` : ""}
      </div>
    </section>`;
  }

  function html(o) {
    o = o || {};
    ensureCss();
    /* 첫 화면은 '오늘의 질문'부터: 누르면 아이가 말을 걸고 3초를 세요(아래 openTry). */
    const H = o.heading === "h2" ? "h2" : "h1";
    const today = todayScene(), scene = mobile && today && EVERY.find(e => e.scene === today.id);
    const arrow = mobile && `<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>`;
    const band = !mobile ? desktopBand(o, today) : today ? `<section class="nw-feature" aria-labelledby="nwTitle">
      ${scene ? `<figure class="nw-scene">
        <img src="${sceneSrc(scene.src)}" width="1600" height="1195" alt="${esc(scene.alt)}" fetchpriority="high">
        <figcaption class="nw-ai">AI 그림</figcaption>
      </figure>` : ""}
      <div class="nw-intro">
        <p class="nw-date"><svg aria-hidden="true" width="26" height="24" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 21Q9 17 1 18V3Q9 2 14 6 19 2 27 3V18Q19 17 14 21V6M5 8Q8 8 10 9M5 12Q8 12 10 13M21 7V14M18.5 9.5H23.5"/></svg>오늘의 질문 · ${esc(todayLabel())}</p>
        <${H} class="nw-heading" id="nwTitle">${scene ? esc(scene.where) : EN() ? "Conversation practice" : "대화 연습"}</${H}>
        ${scene ? `<p class="nw-student">${esc(scene.who)}</p>` : ""}
        <p class="nw-instruction">${EN() ? "When the question ends, answer out loud within three seconds." : "질문이 끝나면 3초 안에 소리 내어 답해 보세요."}</p>
        <div class="nw-start-row">
          <button class="nw-cta" type="button" data-nw-live="${esc(today.id)}">${EN() ? "Start practice" : "대화 연습 시작"}${arrow}</button>
          <span><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/></svg>${EN() ? "3 min" : "약 3분"}</span>
        </div>
      </div>
    </section>` : `<section class="nw-band" aria-labelledby="nwTitle">${titleHtml(o)}</section>`;
    const sheet = `<section class="nw-sheet" aria-labelledby="nwAskT"><div class="nw-sheet-in">
      <figure class="nw-art">
        <img ${mobile ? 'loading="lazy"' : ""} srcset="https://christculture.net/_read/n/img/thomas-s.jpg 640w, https://christculture.net/_read/n/img/thomas.jpg 2000w" sizes="(min-width: 1000px) 620px, 92vw" src="https://christculture.net/_read/n/img/thomas.jpg" width="2000" height="1485" alt="${esc(THOMAS.alt)}" decoding="async">
        <figcaption><b>카라바조, 「의심하는 도마」</b><span>1601~1602년 · 독일 포츠담, 상수시 궁전 회화관</span></figcaption>
      </figure>
      <div class="nw-ask">
        <p class="nw-label" id="nwAskT">${!mobile ? "이 그림이 여는 질문" : EN() ? "Art and Scripture" : "그림과 말씀"}</p>
        <p class="nw-askq">${!mobile ? "도마의 말과 예수님의 말을 나란히 놓으면, 무엇이 보이나요?" : EN() ? "How did Jesus answer Thomas?" : "도마의 말에 예수님은 어떻게 답하셨나요?"}</p>
        <div class="nw-verses">
          <figure class="nw-verse"><figcaption>도마 · 요한복음 20:25</figcaption><blockquote>“${esc(THOMAS.said)}”</blockquote></figure>
          <figure class="nw-verse"><figcaption>여드레 뒤, 예수님 · 요한복음 20:27</figcaption><blockquote>“${esc(THOMAS.reply)}”</blockquote></figure>
        </div>
      </div>
      <details class="nw-others">
        <summary>다른 사람들은 무엇을 보았을까요?</summary>
        <p class="nw-small nw-muted">정답이 아니라, 이 본문을 읽은 사람들이 자주 짚어 온 것들이에요.</p>
        <ul class="nw-small">${THOMAS.seen.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
        <p class="nw-small nw-muted nw-note">여기 없는 것을 보셨어도 괜찮아요. 본문과 어긋나지 않는다면, 선생님이 본 것도 이 그림이 여는 답이에요.</p>
      </details>
      ${mobile ? `<details class="nw-others nw-research">
        <summary>${EN() ? "Research on faith and doubt in teenagers" : "관련 연구 · 청소년의 신앙 고민"}</summary>
        <p class="nw-small">교회 다니는 고등학생의 70% 이상이 신앙을 심각하게 의심해 본 적이 있지만, 그 이야기를 누구에게든 털어놓은 학생은 절반도 되지 않았습니다.</p>
        <p class="nw-small nw-note"><a href="${esc(doubtUrl())}" target="_blank" rel="noopener">출처: 풀러 청소년 연구소 연구 (영어 기사)</a></p>
      </details>` : ""}
    </div></section>`;
    const memory = !EN() && o.startHtml ? `<section class="nw-remind" id="memory" aria-labelledby="nwMemT">
      <div class="nw-letter">
        ${mobile ? `<p class="nw-label">대화 연습</p>
        <h2 id="nwMemT">어떤 질문을 연습할까요?</h2>
        <nav class="nw-practice" aria-labelledby="nwMemT">
          <a href="m/children.html">상황별 대화 연습${arrow}</a>
          <a href="next-week.html?start=1">다음 주일 대화 준비하기${arrow}</a>
          ${logLinkHtml()}
        </nav>` : `<p class="nw-label">선생님의 기억 하나</p>
        <h2 id="nwMemT">어렵게 꺼낸 질문에<br><em>어떤 말<svg viewBox="0 0 132 13" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M1 11C27 3 91-3 131 5L128 7C82 3 36 7 1 12ZM31 12Q81 3 116 8Q87 6 31 12"/></svg></em>이 돌아왔나요?</h2>
        <p class="nw-story">그때 선생님이 듣고 싶었던 한마디를<br>이번에는 아이에게 건네 보세요.</p>
        <div class="nw-begin"><a class="btn" href="next-week.html?start=1">다음 주일 대화 준비하기 →</a><small>약 5분</small></div>`}
      </div>
      <figure><img width="1254" height="1254" loading="lazy" src="https://christculture.net/_read/n/img/sunday-steps.webp" alt="마을 교회 계단에 나란히 앉아 이야기를 나누는 아이와 선생님"><figcaption>AI 그림</figcaption></figure>
    </section>` : `<section class="nw-memory" aria-labelledby="nwMemT">
      <p class="nw-label" id="nwMemT">선생님의 기억 하나</p>
      <p class="nw-memq">“어렵게 꺼낸 질문에 돌아온 한마디, 기억나세요?”</p>
      <p>그 말 덕분에 다시 물을 수 있었나요, 아니면 그 뒤로 묻지 않게 됐나요? 그때 정말 듣고 싶었던 말은 무엇이었나요?</p>
      <p class="nw-turn">그 한마디를 한 사람은, 자기 말이 이렇게 오래 남을 줄 알았을까요?</p>
      ${o.startHtml ? `<div class="nw-start">${o.startNote ? `<p class="nw-small nw-muted">${esc(o.startNote)}</p>` : ""}${o.startHtml}</div>` : ""}
      ${mobile ? logLinkHtml() : ""}
    </section>`;
    return `<div class="nw${o.inset ? " nw-in" : ""}">${band}${sheet}${memory}</div>`;
  }
  /* ---------- 오늘의 질문 · 3초 연습 ----------
     '질문 듣기'를 누르면 아이의 질문이 문장 하나씩 자막처럼 떠오르고(문장마다 3~5초), 말이 끝나면 3초가 흘러가요(실전처럼).
     → "좋은 마음이면, 그 순간에 좋은 말이 나올까요?" 방금 나온 말을 적어요(휴대폰은 자판 마이크로 말해도 돼요).
     → AI를 쓸 수 있으면 아이가 AI로 대답하고, 세 번까지 주고받은 뒤 AI가 대화를 돌아봐요.
       '대화 주고받아 보기'와 같은 아이 역할, 보내기 전 안전 확인(규칙 + AI), 돌아보기 기준을 써요(index.html의 window.QPAI).
       AI를 쓸 수 없으면 적은 첫마디를 정해 둔 규칙으로 비춰 봐요(겉으로 보이는 신호만 찾는 참고예요).
     → 결과는 한 장에 하나씩 넘겨 봐요: 돌아보기(다음엔 이것 하나만 → 바로 다시 3초) · 오늘의 마음(아이의 마음 상태) · 필요했던 것(다른 선생님의 대화 한 번) · 같은 핵심(아이가 쓰는 말로) · 이어서(자료와 장면 연습).
     → '다시 3초'로 다시 들으면 귀띔이 한 장 놓여요(무엇을 바꿀지 → 누르면 첫마디 예시). "준비되셨나요?"에 '준비됐어요'를 누르면
       귀띔은 한 줄로 접히고, 아이가 다시 묻고, 3초를 세요.
     질문은 한국 시각으로 날마다 하나씩 바뀌어요. 보기·아이 반응·필요했던 것·핵심·언어·자료는 qp-content.js의 장면 그대로예요.
     점수는 매기지 않고, 적은 말은 이 사이트(서버)에 저장하지 않아요.
     선생님이 결과 화면에서 '이 기기에 남겨 두기'를 켜면 연습이 이 기기의 브라우저에만 남아요(아래 '지난 연습', 2026-12-12 지훈 님 요청). */
  const NOW = "좋은 질문이다. 선생님이 제대로 생각해 보고 다음 주에 꼭 다시 얘기하자.";
  /* 아이 말에서 되돌려 줄 만한 낱말: 거울에서 '아이 말을 되돌려 줬어요'를 찾을 때 써요 */
  const ECHO = {
    creation: ["과학", "46억", "지구", "6일", "엿새", "틀린"], war: ["여호수아", "죽이", "아기", "멈췄", "양심"],
    inerrancy: ["사무엘", "역대", "숫자", "틀린", "달라"], loaves: ["빵", "오천", "친구", "웃었", "웃어"],
    pet: ["콩이", "천국", "강아지", "죽었"], suffer: ["전쟁", "지진", "아이들", "막을"],
    hypo: ["뉴스", "목사", "실망", "나쁜", "나빠"], women: ["여자", "목사님", "꿈", "되고 싶"],
    jesa: ["제사", "절", "큰아빠", "추석", "할아버지"], tongues: ["방언", "수련회", "성령", "못 받"],
    catholic: ["엄마", "성당", "성모", "구원"], interfaith: ["친구", "무슬림", "라마단", "진지"]
  };
  /* 말에서 겉으로 보이는 신호(규칙으로 찾는 참고일 뿐, 판정이 아니에요) */
  const SIG = {
    welcome: /좋은 질문|궁금했|궁금할|슬펐|슬프|속상|아팠|아프|보고 ?싶|그립|실망|힘들|걱정(됐|되|이)|무서웠|놀랐|복잡했|고마워|고맙|말해 ?줘서|구나|겠다|겠네|겠어/,
    ask: /[?？]|어때|어땠|생각해$|생각했어|생각하니|궁금했어|들었어|있었어|줄래|볼래|어떤 (마음|생각|게|장면)|무슨 일|왜 궁금/,
    honest: /모르|몰라|확실하지|분명하지|여러 (생각|의견|가지)|생각이 (여러|갈려|다르)|갈려/,
    door: /다음 ?주|다음에|같이 (찾아|알아|생각|읽어|기도)|또 (물어|이야기|얘기)|언제든|다시 (얘기|이야기)|함께 (찾아|알아|생각)/,
    shut: /틀렸|틀린 거야|거짓말|믿음이 (부족|약)|시험 들|무조건|그런 ?건|생각하지 ?마|신경 ?쓰지 ?마|그만해|쓸데없/,
    sure: /분명히|당연히|확실해|확실히|물론이지|절대/,
    later: /(나중에|이따가|다음에) ?(이야기|얘기|말해|하자)/,
    /* 아이의 실망이나 질문을 다른 데로 돌리는 말: '세상이 더 나빠', '원래 그래', '어쩔 수 없어' */
    deflect: /세상(?:이|은|도)? ?더|원래 (?:그래|그런|다)|다 (?:그래|그렇지|그런 거)|어쩔 수 없|그런 사람(?:도|은) 있|교회만 그런|다른 (?:데|곳)(?:도|가|는)? ?더|그래도 교회(?:가|는)/
  };
  const DO = {
    welcome: ["반기기", "첫마디에 질문이나 마음을 먼저 받아 줘요."],
    ask: ["되묻기", "답하기 전에 열린 질문을 하나 해요. 아이가 말하는 동안 생각할 틈도 생겨요."],
    short: ["짧게", "아이 나이에 맞는 길이로 말해요. 초등부는 한두 문장이면 충분해요."],
    honest: ["정직하게", "모르는 것은 모른다고, 교회 안에서도 갈리는 것은 갈린다고 말해요."],
    door: ["문 열어 두기", "다 답하지 못해도, 다음 대화를 약속하고 지켜요."]
  };
  function scenOf(id) {
    try { const s = typeof SCEN !== "undefined" && Array.isArray(SCEN) ? SCEN.find(x => x.id === id) : null; return s && s.rounds && s.rounds[0] && s.rounds[0].opts && s.rounds[0].opts.length >= 3 ? s : null; } catch (e) { return null; }
  }
  /* 날마다 던질 질문: 보호가 필요한 장면, 검토가 특히 필요한 장면, 어른 장면은 빼요.
     교파마다 가르침이 다른 직분 문제(women)는 검수를 마치기 전까지 첫 화면에서 모두에게 먼저 내밀지 않아요(2026-12-03 지훈 님 결정).
     도구(장면으로 미리 보기, 대화 주고받아 보기)에서는 그대로 고를 수 있어요. */
  const NOT_DAILY = ["women"];
  function pool() {
    try { return (typeof SCEN !== "undefined" && Array.isArray(SCEN) ? SCEN : []).filter(s => s.group !== "보호가 필요한 상황" && !s.review && !s.protect && !s.who && !NOT_DAILY.includes(s.id) && scenOf(s.id)); } catch (e) { return []; }
  }
  const seoulDay = () => Math.floor((Date.now() + 9 * 3600000) / 86400000);
  function todayScene() { const p = pool(); return p.length ? p[seoulDay() % p.length] : null; }
  /* 같은 질문, 다른 마음: 날마다 아이의 마음 상태가 바뀌어요(흔들림 · 호기심 · 반박하고 싶음 · 상처, qp-content.js의 STATES와 TOPIC_STATE).
     '다시 3초'는 같은 마음으로, '다른 질문 받기'는 다음 마음으로.
     질문 앞에 마음이 드러나는 한 줄(CUE)을 두고, AI 아이는 그 마음으로 대답하고, 결과의 '오늘의 마음' 장에서 알려 줘요.
     2026-12-06 다듬음(사진 열한 장을 하나씩 보고):
     - CUE는 목소리와 말투만 말해요. 사진 속 자세와 표정은 날마다 그대로라서, '팔짱을 끼고', '고개를 숙이고', '눈을 반짝이며'처럼
       사진과 부딪히는 말은 쓰지 않아요(사진 열한 장 가운데 팔짱 낀 아이는 하나도 없어요).
     - 장면과 어울리지 않는 마음은 그 장면에서 빼요(MOODS): 강아지를 잃은 초등학교 3학년 서아(pet)에게 '반박하고 싶음',
       전쟁과 지진으로 죽는 아이들을 묻는 태윤(suffer)에게 '호기심'은 오지 않아요. 그래서 조합은 11 × 4가 아니라 42가지예요.
     - 마음을 얼굴로 말하는 문장('표정이 밝습니다')은 첫 화면에서 빼요. 사진 속 얼굴과 부딪히고, AI 아이가 슬픈 장면에서도 밝게 굴 수 있어서요. */
  const CUE = { shaken: "머뭇거리며 조심스럽게 말을 꺼내요.", curious: "정말 궁금하다는 듯 진지하게 물어요.", skeptical: "따지듯 또박또박 물어요.", hurt: "아픈 마음이 묻어나는 목소리로 말해요." };
  const MOODS = { pet: ["shaken", "curious", "hurt"], suffer: ["shaken", "skeptical", "hurt"] };
  const noFace = x => String(x || "").replace(/\s*(?:표정이 밝습니다|Their face is bright)\.?/g, "").trim();
  function stateOf(s, hop) {
    let ST = [], topic = null;
    try { ST = typeof STATES !== "undefined" && Array.isArray(STATES) ? STATES : []; } catch (e) {}
    const ok = MOODS[s.id] ? ST.filter(x => MOODS[s.id].includes(x.id)) : ST;
    if (!ok.length) return null;
    const st = ok[(seoulDay() + (hop || 0)) % ok.length];
    try { topic = typeof TOPIC_STATE !== "undefined" && TOPIC_STATE[s.id] ? TOPIC_STATE[s.id][st.id] : null; } catch (e) {}
    return { id: st.id, name: st.name, signs: noFace(st.signs), need: st.need || "", first: st.first || "", cue: CUE[st.id] || "", line: topic && topic.line ? topic.line : "", res: topic && Array.isArray(topic.res) ? topic.res : [] };
  }
  function todayLabel() { const d = new Date(Date.now() + 9 * 3600000); return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 ${"일월화수목금토"[d.getUTCDay()]}요일`; }
  /* 문장 나누기: 숫자 사이의 점(영어판의 4.6 billion 같은 소수점)에서는 나누지 않아요 */
  const sentences = x => (String(x || "").match(/(?:[^.?!…]|\.(?=\d))+[.?!…]+["”]?|(?:[^.?!…]|\.(?=\d))+$/g) || []).map(v => v.trim()).filter(Boolean);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  /* 영어판(?lang=en, qp-en.js)에서는 이름 자리에 'the student'를 넣어요(문장 첫머리는 대문자). 화면 글은 qp-landing-en.js가 영어로 바꿔요 */
  const EN = () => window.QP_LANG === "en";
  const reEsc = x => String(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const anonName = (text, name) => EN()
    ? String(text || "").replace(new RegExp(`\\b${reEsc(name)}\\b`, "g"), (m, i, all) => /(^|[.!?…]["”’]?\s+)$/.test(all.slice(0, i)) ? "The student" : "the student")
    : String(text || "").split(name + "이").join("아이").split(name).join("아이");
  /* 2026-12-14 지훈 님 요청: 사진 속 아이에 맞춰 장면의 이름을 바꿔 불러요(as).
     한국어는 이름만 바꿔요 — 새 이름도 받침이 있어서 '민준이가 → 채원이가'처럼 토씨가 그대로 맞아요.
     영어판은 이름을 바꾸고, 원래 남학생이던 글의 he/his/him을 she/her로 바꿔요(이 장면 글에서는 모두 아이를 가리켜요) */
  const SHE = { he: "she", He: "She", him: "her", Him: "Her", his: "her", His: "Her", himself: "herself", Himself: "Herself" };
  const asName = (text, name, as) => {
    const t = String(text || "");
    if (!EN()) return t.split(name).join(as.ko);
    const r = t.replace(new RegExp(`\\b${reEsc(name)}\\b`, "g"), as.en);
    return as.she ? r.replace(/\b(he|He|him|Him|his|His|himself|Himself)\b/g, w => SHE[w]) : r;
  };
  const gradeOf = who => trq(String(who || "").split(" · ")[1] || "");
  function resOf(s) {
    try { const list = (s.res || []).map(id => typeof RES !== "undefined" ? RES[id] : null).filter(Boolean); return list.find(r => !/영어/.test(r.kind || "")) || list[0] || null; } catch (e) { return null; }
  }
  /* 거울(AI를 쓸 수 없을 때): 적은 말에서 보이는 것과, 다음에 해 볼 것 하나.
     낱말 하나만으로 칭찬하지 않도록, 반기거나 묻는 말이 있을 때만 '되돌려 줬어요'와 '짧고 분명했어요'를 붙여요. */
  function mirror(text, s) {
    const x = String(text || "").trim(), kid = /초등/.test(s.grade || "");
    const n = sentences(x).length, len = x.replace(/\s/g, "").length;
    const has = k => SIG[k].test(x);
    const warm = has("welcome") || has("ask");
    const echo = warm ? (ECHO[s.id] || []).find(w => x.includes(w)) : null;
    const long = kid ? (n > 2 || len > 70) : (n > 3 || len > 130);
    const shut = (x.match(SIG.shut) || [])[0], sure = (x.match(SIG.sure) || [])[0], later = (x.match(SIG.later) || [])[0], deflect = (x.match(SIG.deflect) || [])[0];
    const seen = [];
    if (has("welcome")) seen.push(["ok", "마음이나 질문을 먼저 받아 줬어요"]);
    if (has("ask")) seen.push(["ok", "아이에게 물어봤어요"]);
    if (echo) seen.push(["ok", `아이 말('${echo}')을 되돌려 줬어요`]);
    if (has("honest")) seen.push(["ok", "모르는 건 모른다고 했어요"]);
    if (has("door") && !later) seen.push(["ok", "다음 대화를 열어 두었어요"]);
    if (warm && !long && !shut && !deflect) seen.push(["ok", "짧고 분명했어요"]);
    if (long) seen.push(["warn", kid ? "초등부에게는 조금 길었어요" : "조금 길었어요"]);
    if (shut) seen.push(["warn", `'${shut}'처럼 대화가 닫힐 수 있는 말이 있어요`]);
    if (deflect) seen.push(["warn", `'${deflect}'처럼 아이의 마음을 다른 데로 돌리는 말이 있어요`]);
    if (sure) seen.push(["warn", `'${sure}'처럼 단정하는 말이 있어요`]);
    if (later) seen.push(["warn", `'${later}'처럼 미뤄 두는 말이 있어요. 언제 다시 이야기할지 정하면 문이 열려요`]);
    const next = (shut || deflect || !has("welcome")) ? "welcome" : !has("ask") ? "ask" : long ? "short" : sure ? "honest" : (later || !has("door")) ? "door" : null;
    return { seen, next };
  }
  function example(key, T) {
    const ss = sentences(T.open.say);
    if (key === "welcome") return ss[0];
    if (key === "ask") return ss.filter(v => /[?？]$/.test(v)).pop() || "어떤 마음이 들어서 궁금했어?";
    if (key === "short") return ss.slice(0, 2).join(" ");
    if (key === "honest") return "선생님도 그건 잘 몰라. 그래도 같이 찾아볼 수 있어.";
    return NOW;
  }
  /* 이름 뒤에 붙는 말: 받침이 있으면 '민준이가', '민준과' */
  const bat = n => { const c = String(n).charCodeAt(String(n).length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 !== 0; };
  const iGa = n => n + (bat(n) ? "이가" : "가");
  const wa = n => n + (bat(n) ? "과" : "와");
  const eun = n => n + (bat(n) ? "은" : "는");
  /* 아이의 말은 문장 하나씩, 마음속에서 올라오는 자막처럼 부드럽게 떠올라요(낱자를 찍어 내는 방식은 기계 같아서 쓰지 않아요).
     첫 질문은 문장마다 읽을 틈을 3~5초 줘요(글자 수에 따라). 아이의 대답(AI)은 조금 더 빨리 이어서 올라와요.
     문장 자리는 처음부터 잡아 두고 보이게만 해서 화면이 흔들리지 않아요. 화면 읽기 프로그램에는 한 번에 읽혀요.
     움직임 줄이기를 켠 분께는 글을 한 번에 보여 주고 같은 시간을 기다려요. */
  const sylOf = w => String(w).replace(/[\s.,?!…"'“”‘’()~·]/g, "").length;
  const readMs = x => Math.min(5000, Math.max(3000, 2200 + 70 * sylOf(x)));
  const replyMs = x => Math.min(2600, Math.max(1300, 900 + 45 * sylOf(x)));
  const reduced = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  /* '음…', '네.'처럼 두 글자 이하의 짧은 말은 혼자 한 줄을 차지하지 않고 다음 문장과 한 줄로 이어요(2026-12-07 지훈 님).
     물음(?)으로 끝나는 짧은 말('왜요?')은 그대로 한 줄 */
  const linesOf = text => {
    const ss = sentences(text); if (!ss.length) return [String(text || "")];
    const out = [];
    ss.forEach(x => { const k = out.length - 1; if (k >= 0 && sylOf(out[k]) <= 2 && !/[?？]$/.test(out[k])) out[k] += " " + x; else out.push(x); });
    return out;
  };
  /* hidden: 아직 숨긴 문장(올라올 차례를 기다림). 아니면 이미 보이는 문장 */
  const linesHtml = (text, hidden) => hidden
    ? `<span class="nw-sr">${esc(text)}</span><span aria-hidden="true">${linesOf(text).map(x => `<span class="nw-s">${esc(x)}</span>`).join("")}</span>`
    : linesOf(text).map(x => `<span class="nw-s on">${esc(x)}</span>`).join("");
  /* f: 빠르기 배수(다시 들을 때 0.5), lead: 첫 문장 전 틈(ms), reply: 아이의 대답이면 더 빨리 잇고 마지막 문장이 떠오른 뒤 곧 done */
  function speak(el, f, lead, done, reply) {
    const T = TRY;
    if (!T || !el) { if (done) done(); return; }
    const rm = reduced(), ss = [...el.querySelectorAll(".nw-s")];
    let t = rm ? 0 : lead * f;
    ss.forEach((x, i) => {
      if (rm) x.classList.add("on"); else T.timers.push(setTimeout(() => x.classList.add("on"), t));
      t += f * (reply ? (i < ss.length - 1 ? replyMs(x.textContent) : 900) : readMs(x.textContent));
    });
    /* 다 보여 준 뒤에는 보통 글로 바꿔 둬요(복사할 때 글이 두 번 들어가지 않게) */
    T.timers.push(setTimeout(() => { const ln = el.querySelector(".nw-tb-line"); if (ln && ln.querySelector(".nw-sr")) ln.innerHTML = ss.map(x => `<span class="nw-s on">${esc(x.textContent)}</span>`).join(""); }, t + 50));
    if (done) T.timers.push(setTimeout(done, rm ? t + lead * f : t));
  }
  let TRY = null;
  function clearTimers() { finishPace(); if (TRY) { TRY.timers.forEach(clearTimeout); TRY.timers = []; } }
  /* ---------- 목소리 (2026-12-14 10:17 지훈 님 요청) ----------
     "학생의 목소리가 실제처럼 들렸으면 … 매번 할 때마다 그러면 성가시니까, 처음 온 사람이 첫 기능으로 써 볼 때."
     · 처음 온 분의 첫 '오늘의 질문'에서만 저절로 들려줘요: 아이의 첫 질문(자막을 소리에 맞춰 올려요)
       → 3초를 셀 때 '지금, 소리 내어 대답해 보세요.' → 3초 뒤 '3초가 지났어요. 좋은 마음이면…'과 '방금 나온 말을…'
     · 그다음부터는 소리 없이, 아이 이름 옆 작은 '듣기' 단추로만 첫 질문을 다시 들려줘요(지훈 님 정함)
     · 소리 파일은 타입캐스트로 만든 AI 목소리예요(audio/ 폴더, 'AI 목소리'라고 표시). 파일이 준비된 장면과 안내만 VOICE에 적어요 —
       적지 않은 장면은 지금처럼 소리 없이 돌아가요
     · 영어판은 아직 목소리가 없어요. AI 아이가 이어서 하는 대답은 매번 달라서 글로 둬요 */
  const VOICE = { scenes: [], narr: [], v: "20261214.1" };
  const VOICE_KEY = "qp-voice-heard";
  const voSrc = k => `audio/${k}.mp3?v=${VOICE.v}`;
  const voHas = T => !!T && !EN() && VOICE.scenes.indexOf(T.s.id) >= 0;
  const voFirst = () => { try { return localStorage.getItem(VOICE_KEY) !== "1"; } catch (e) { return false; } };
  const voMark = () => { try { localStorage.setItem(VOICE_KEY, "1"); } catch (e) {} };
  /* 소리는 하나만 써요. 아이폰 사파리는 누른 순간에 낸 소리만 나중에 다시 낼 수 있어서, 같은 소리에 파일만 바꿔 끼워요 */
  let VO = null, VOK = "";
  function voEl() { if (!VO) { VO = new Audio(); VO.preload = "auto"; } return VO; }
  function voStop() { if (VO) { VO.onended = null; try { VO.pause(); } catch (e) {} } VOK = ""; voPaint(); }
  function voPlay(k, end) {
    const a = voEl();
    a.onended = () => { VOK = ""; voPaint(); if (end) end(); };
    if (a.getAttribute("src") !== voSrc(k)) a.src = voSrc(k);
    try { a.currentTime = 0; } catch (e) {}
    VOK = k; voPaint();
    let p; try { p = a.play(); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).catch(err => { if (VOK === k) { VOK = ""; voPaint(); } throw err; });
  }
  /* 안내 목소리: 처음 연습 중이고 멈추지 않았을 때만 차례로. last면 다 들려준 뒤 '처음 연습'을 끝내요 */
  function voNarr(keys, last) {
    const T = TRY; if (!T || !T.voice) return;
    const list = keys.filter(k => VOICE.narr.indexOf(k) >= 0);
    const go = i => {
      if (!TRY || TRY !== T || !T.voice) return;
      if (i >= list.length) { if (last) T.voice = false; return; }
      voPlay("n-" + list[i], () => go(i + 1)).catch(() => { T.voice = false; });
    };
    go(0);
  }
  /* 3초 뒤 화면: 안내 두 마디. 먼저 적기 시작하면 안내는 멈춰요 */
  function voSay(T) {
    if (!T || !T.voice) return;
    const ta = dialogEl().querySelector("#nwSaid");
    if (ta) ta.addEventListener("input", () => { if (T.voice) { T.voice = false; if (VOK.indexOf("n-") === 0) voStop(); } }, { once: true });
    voNarr(["say", "write"], true);
  }
  /* '듣기' 단추: 아이의 첫 질문이 나오는 중이면 '멈추기' */
  const VO_ICON = '<svg class="nw-vo-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><svg class="nw-vo-stop" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>';
  const voBtn = T => {
    if (!voHas(T)) return "";
    const on = VOK === "q-" + T.s.id; /* 그리는 순간에 이미 나오는 중이면(처음 연습) '멈추기'로 */
    return `<span class="nw-vo-g"><button class="nw-vo" type="button" data-t="voice" aria-pressed="${on}" aria-label="${on ? "멈추기" : `${esc(T.call)}의 목소리로 듣기`}">${VO_ICON}<span class="nw-vo-l">${on ? "멈추기" : "듣기"}</span></button><span class="nw-vo-ai">AI 목소리</span></span>`;
  };
  function voPaint() {
    const d = document.getElementById("nwTry"); if (!d) return;
    const T = TRY, on = !!T && VOK === "q-" + T.s.id;
    d.querySelectorAll(".nw-vo").forEach(b => {
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", on ? "멈추기" : `${T ? T.call : ""}의 목소리로 듣기`);
      const l = b.querySelector(".nw-vo-l"); if (l) l.textContent = on ? "멈추기" : "듣기";
    });
  }
  function voToggle(T) {
    const k = "q-" + T.s.id;
    if (VOK === k) { T.voice = false; voStop(); return; } /* 멈추기: 처음 연습이면 안내 목소리도 그만 */
    voStop();
    voPlay(k).catch(() => {});
  }
  /* 목소리에 자막 맞추기: 소리가 흐른 만큼(글자 수 비율로) 다음 문장을 올려요.
     소리가 2.5초 안에 시작되지 않으면 원래 속도로, 중간에 멈추면 남은 문장을 한꺼번에 보여 주고 3초로 넘어가요 */
  function speakVoice(el, done) {
    const T = TRY, a = VO;
    if (!T || !el || !a) { speak(el, 1, 500, done); return; }
    const ss = [...el.querySelectorAll(".nw-s")], w = ss.map(x => Math.max(1, sylOf(x.textContent))), tot = w.reduce((p, c) => p + c, 0) || 1;
    let acc = 0; const at = w.map(v => { const r = acc / tot; acc += v; return r; });
    const t0 = Date.now(); let fin = false;
    const finish = () => {
      if (fin || !TRY || TRY !== T) return; fin = true;
      ss.forEach(x => x.classList.add("on"));
      const ln = el.querySelector(".nw-tb-line"); if (ln && ln.querySelector(".nw-sr")) ln.innerHTML = ss.map(x => `<span class="nw-s on">${esc(x.textContent)}</span>`).join("");
      if (done) T.timers.push(setTimeout(done, 400));
    };
    if (reduced()) ss.forEach(x => x.classList.add("on"));
    const tick = () => {
      if (fin || !TRY || TRY !== T || T.step !== "ask") return;
      const now = a.currentTime || 0, d = a.duration;
      if (a.ended && now > 0) { finish(); return; }
      if (VOK !== "q-" + T.s.id) { if (now > 0) finish(); else { T.voice = false; speak(el, 1, 0, done); } return; }
      if (now === 0 && Date.now() - t0 > 2500) { T.voice = false; voStop(); speak(el, 1, 0, done); return; }
      if (now > 0 && d && isFinite(d)) { const pr = now / d; ss.forEach((x, i) => { if (pr >= at[i] - 0.03) x.classList.add("on"); }); }
      T.timers.push(setTimeout(tick, 100));
    };
    tick();
  }
  const AI = () => (window.QPAI && typeof window.QPAI.kid === "function") ? window.QPAI : null;
  const ctx = T => ({ persona: T.ap, turns: T.turns, mine: T.mine, blocked: T.blocked });
  /* 말풍선: 아이는 왼쪽, 선생님은 오른쪽. speak이면 낱말을 숨겨 두었다가 말하는 속도로 보여 줘요 */
  function bubble(T, turn, o = {}) {
    const me = turn.who === "me";
    return `<div class="nw-tb${me ? " nw-me" : ""}${turn.thinking ? " nw-thinking" : ""}${o.cls ? " " + o.cls : ""}"${o.focus ? ' tabindex="-1" data-focus' : ""}><p class="nw-tb-who${o.voice && voHas(T) ? " nw-tb-vo" : ""}">${esc(o.label || (me ? "선생님 (나)" : T.who))}${o.voice ? voBtn(T) : ""}</p><p class="nw-tb-line">${o.speak ? linesHtml(turn.text, true) : o.lines ? linesHtml(turn.text, false) : esc(turn.text)}</p></div>`;
  }
  function dialogEl() {
    let d = document.getElementById("nwTry");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "nwTry"; d.className = "nw-try";
    d.innerHTML = `<div class="nw-try-in"><div class="nw-try-top"><img alt="" decoding="async"><span class="nw-ai">AI 그림</span><p class="nw-try-kicker"></p><button class="nw-try-x" type="button" aria-label="닫기">×</button></div><div class="nw-try-body"></div></div>`;
    document.body.appendChild(d);
    d.querySelector(".nw-try-x").addEventListener("click", () => d.close());
    /* 창 바깥을 눌러도 닫히지 않아요. 실수로 눌러 적던 글이 사라지지 않게요(2026-12-04 지훈 님 요청). 닫기는 × 단추로 해요.
       적은 글이나 나눈 대화가 있으면 Esc로도 닫히지 않아요. */
    const hasWork = () => !!TRY && TRY.step !== "log" && ((TRY.step === "pick" && !!TRY.draft) || !!TRY.text || TRY.mine > 0 || [...d.querySelectorAll("textarea")].some(t => t.value.trim())); /* 2026-12-12: '지난 연습'을 보는 중에는 잃을 글이 없어요 */
    d.addEventListener("cancel", e => { if (hasWork()) e.preventDefault(); });
    /* 2026-12-12 지난 연습: 첫 화면에서 열었으면(연습 없이) 그 단추로 돌아가고, 닫을 때 '지난 연습 N개 보기'를 다시 세요 */
    d.addEventListener("close", () => { unmountStory(d); clearTimers(); voStop(); /* 2026-12-14 목소리도 멈춰요 */ if (TRY && TRY.ctl) { try { TRY.ctl.abort(); } catch (e) {} } const back = (TRY && TRY.back) || (LOGV && LOGV.back); TRY = null; LOGV = null; paintLogLinks(); if (back && back.isConnected) { try { back.focus(); } catch (e) {} } });
    const body = d.querySelector(".nw-try-body");
    body.addEventListener("click", e => {
      /* 지난 연습(2026-12-12): 첫 화면에서 열면 연습(TRY) 없이도 움직여요 */
      const lg = e.target.closest("[data-lg]"); if (lg) { logAct(lg.getAttribute("data-lg"), lg); return; }
      const b = e.target.closest("[data-t]"); if (!b || !TRY) return;
      const t = b.getAttribute("data-t"), T = TRY;
      if (t === "beginCount") { if(T.step==="ask")count();return; }
      if (["toneAgain","again","other"].includes(t)) { restartPractice(T,t);return; }
      if (t === "repeatPage") { T.readPages.delete(T.pages[T.page]);showPage(T.page);return; }
      if (t === "voice") { voToggle(T); return; } /* 2026-12-14 '듣기' 단추 */
      if (t === "say") {
        const v = ((d.querySelector("#nwSaid") || {}).value || "").trim(); if (!v) return;
        T.text = v;
        if ((!mobile || b.dataset.ai === "1") && T.ai === true && AI()) { T.first = v; talkSend(v); } else { T.mode = "typed"; step("result"); }
      }
      else if (t === "send") { const v = ((d.querySelector("#nwNext") || {}).value || "").trim(); if (v) talkSend(v); }
      else if (t === "last") { const v = ((d.querySelector("#nwNext") || {}).value || "").trim(); if (v) lastSend(v); }
      else if (t === "stop") { if (T.ctl) T.ctl.abort(); }
      else if (t === "retry") { const g = T.retry; T.retry = null; T.notice = ""; if (g) kidTurn(g); }
      else if (t === "review") aiReview();
      else if (t === "lang") showLang(b);
      else if (t === "copybook") {
        const v = b.getAttribute("data-v") || "", done = ok => { b.textContent = ok ? "복사했어요" : "복사하지 못했어요"; };
        try { navigator.clipboard.writeText(v).then(() => done(true), () => done(false)); } catch (e) { done(false); }
      }
      else if (t === "heart") { const nav = window.QPNav; d.close(); if (nav) nav.go("heart"); }
      else if (t === "page") showPage(+b.getAttribute("data-i"));
      else if (t === "next") showPage(T.page + 1);
      else if (t === "prev") showPage(T.page - 1);
      else if (t === "pickopen") {
        if (mobile) T.draft = body.querySelector("#nwSaid").value;
        step("pick");
      }
      else if (t === "write") {
        step("say");
        const input = body.querySelector("#nwSaid");
        input.value = T.draft || "";
        body.querySelector('[data-t="say"]').disabled = !input.value.trim();
        input.focus();
      }
      else if (t === "none") { T.mode = "none"; step("result"); }
      else if (t === "pick") { const k = b.getAttribute("data-k"); if (k === "none") T.mode = "none"; else { T.mode = "picked"; T.k = +k; } step("result"); }
      else if (t === "tip") showTip(b);
      else if (t === "ready") { T.ready = true; step("ask"); }
      else if (t === "keep") keepNow(); /* 2026-12-12: '이 기기에 남겨 두기' */
      else if (t === "log") { LOGV = { back: T.back, from: "result", ask: "", msg: "" }; logShow("q", T.s.id); }
    });
    body.addEventListener("input", e => {
      const id = e.target && e.target.id;
      if (id !== "nwSaid" && id !== "nwNext") return;
      const b = d.querySelector(id === "nwSaid" ? '[data-t="say"]' : '[data-t="send"], [data-t="last"]'); if (b) b.disabled = !e.target.value.trim();
      if (id === "nwNext" && TRY) TRY.draft = e.target.value;
    });
    /* 결과 장 넘기기: 좌우 화살표, 휴대폰은 옆으로 밀기 */
    d.addEventListener("keydown", e => {
      const T = TRY; if (!T || T.step !== "result" || e.altKey || e.ctrlKey || e.metaKey) return;
      if (/^(TEXTAREA|INPUT|SELECT)$/.test((e.target && e.target.tagName) || "")) return;
      if (e.key === "ArrowRight") { e.preventDefault(); showPage(T.page + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); showPage(T.page - 1); }
    });
    let sx = null, sy = 0;
    body.addEventListener("touchstart", e => { if (!TRY || TRY.step !== "result" || e.touches.length !== 1) { sx = null; return; } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    body.addEventListener("touchend", e => {
      if (sx == null || !TRY || TRY.step !== "result") return;
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) showPage(TRY.page + (dx < 0 ? 1 : -1));
    }, { passive: true });
    /* Ctrl(맥은 ⌘)+Enter로도 보내요 */
    body.addEventListener("keydown", e => {
      if (e.key !== "Enter" || !(e.ctrlKey || e.metaKey) || !e.target || !/^nw(Said|Next)$/.test(e.target.id || "")) return;
      const b = d.querySelector(e.target.id === "nwSaid" ? '[data-t="say"]' : '[data-t="send"], [data-t="last"]');
      if (b && !b.disabled) { e.preventDefault(); b.click(); }
    });
    return d;
  }
  /* said = { ai }: 2026-12-16 15:51 지훈님 요청("첫 연출이 끝나면 다시 원래대로 돌아왔으면") — 첫 장면에서 이미 묻고 3초를 셌으니 '3초가 지났어요'부터 열어요.
     ai는 첫 장면이 흐르는 동안 미리 알아본 값이에요(적은 말을 AI에 보내는지 아닌지를 처음부터 바르게 알려야 해서) */

  /* 결과는 이전 장으로 돌아가도 기다리지 않게 한다. 스크린리더에는 처음부터 원문 전체가 있다. */
  const responseExamples = {
 pet:{
  hurt:['콩이가 많이 보고 싶구나.', '선생님이 콩이 얘기를 좀 들어 주실까?', '서아에게 콩이와 함께 지냈던 시간을 이야기할 틈을 주세요.','슬픔을 느낀 순간, 위로할 말을 서둘러 찾지는 않았나요?'],
  curious:['콩이도 천국에 갔는지 궁금했구나.', '하나님은 동물들도 기억하실까?', '서아가 무엇을 듣고 궁금해졌는지 묻고, 성경에 나오는 동물 이야기를 함께 찾아보세요.', '궁금한 마음을 슬픔으로만 듣지는 않았나요?'],
  shaken:['콩이를 다시 볼 수 있을지 걱정됐어?', '콩이를 이제 정말 못 보는 걸까?', '조심스럽게 말을 꺼낸 서아가 더 이야기할 수 있도록 잠시 기다려 주세요.', '아이가 머뭇거릴 때, 옆에서 잠깐 기다려 줄 수 있었나요?']
 },
 loaves:{
  shaken:['친구가 그렇게 말하니까 너도 좀 헷갈렸어?', '나도 잘 모르는데, 선생님은 어떨까?', '도윤이가 망설인 이유를 듣고, 믿는 것과 설명하기 어려운 것을 솔직히 나눠 보세요.', '아이가 말을 망설일 때, 먼저 어떤 표정을 지었나요?'],
  curious:['선생님이 왜 믿는지 궁금한 거야?', '선생님한테는 믿게 된 이유가 있을까?', '도윤이가 알고 싶은 것을 듣고 요한복음에서 이 이야기를 함께 읽어 보세요.', '질문을 듣자마자 설명을 시작하고 싶었나요?'],
  skeptical:['응, 선생님은 믿어. 넌 어느 부분이 제일 걸렸어?', '선생님도 그냥 믿으라고만 하실까?', '도윤이의 반론을 끝까지 들어 보세요. 선생님이 실제로 믿는 것과 그 이유를 자신의 말로 들려주세요.', '“진짜”에 힘이 실릴 때 내 목소리에도 힘이 들어갔나요?'],
  hurt:['친구가 웃어서 속상했겠다.', '다음에 또 놀림을 받으면 어떡하지?', '친구가 웃었을 때 어떤 기분이었는지 먼저 물어보세요.', '기적을 설명하기 전에, 친구가 웃었다는 말이 들렸나요?']
 }
};
  function sampleFor(T) { return !EN() && T.state && responseExamples[T.s.id]?.[T.state.id]; }
  let pace = null;
  function finishPace() { if (pace) pace.end(false); }
  function paceLines(host, groups, after) {
    finishPace();
    const queue=groups.map(g=>(Array.isArray(g)?g:[g]).filter(Boolean)).filter(g=>g.length);
    if (!queue.length || reduced() || EN()) { if(after) after(false); return; }
    const tools=document.createElement("div");
    tools.className="nw-pace";
    tools.innerHTML='<button type="button" data-t="pacePause">잠시 멈추기</button><button type="button" data-t="paceShow">한 번에 보기</button>';
    dialogEl().querySelector(".nw-try-top").append(tools);
    const pause=tools.firstElementChild;
    pause.addEventListener("click",()=>pace?.pause());
    tools.lastElementChild.addEventListener("click",()=>end(true,true));
    let i=0, timer=0, at=0, left=0, stopped=false, userPause=false, finished=false;
    const parts=queue.flat();
    for (const node of parts) node.classList.add("nw-pending");
    function appear(node) {
      node.classList.remove("nw-pending");
      if (!finished) node.classList.add("nw-appear");
    }
    function end(complete, skipped=false) {
      if (finished) return;
      finished=true; clearTimeout(timer);
      host.removeEventListener("focusin",focus);
      document.removeEventListener("visibilitychange",visibility);
      const held=tools.contains(document.activeElement);
      tools.remove();
      for(const node of parts)node.classList.remove("nw-pending");
      pace=null;
      if (complete && after) after(skipped);
      if (held && host.isConnected) {
        const target=host.querySelector('[data-t="beginCount"],#nwSaid')||host;
        if(target===host)host.tabIndex=-1;
        target.focus({preventScroll:true});
      }
    }
    function delay(ms){left=ms; at=performance.now();timer=setTimeout(next,ms)}
    function next(){
      if(!host.isConnected || !dialogEl().open){end(false);return}
      if(i===queue.length){end(true);return}
      const group=queue[i++];
      group.forEach(appear);
      const len=group.reduce((n,x)=>n+(group.some(y=>y!==x&&x.contains(y))?0:sylOf(x.firstElementChild?.matches(".nw-pending")?x.firstChild.textContent:x.textContent)),0);
      if (i===queue.length && !after) {end(true);return}
      const hold=after?Math.min(4400,Math.max(1300,630+len*111)):Math.min(3000,Math.max(660,340+len*69));
      delay(hold);
    }
    function toggle(){
      const status=userPause||document.hidden;
      if(status===stopped)return;
      stopped=status;
      if(stopped){clearTimeout(timer);left=Math.max(0,left-performance.now())}
      else delay(left);
      pause.textContent=userPause?"이어서 보기":"잠시 멈추기";
    }
    function focus(e){if(e.target.closest(".nw-pending")) end(true,true)}
    function visibility(){toggle()}
    host.addEventListener("focusin",focus);
    document.addEventListener("visibilitychange",visibility);
    pace={end,pause(){userPause=!userPause;toggle()}};
    delay(120);toggle();
  }
  function manualCount(){
    const box=dialogEl().querySelector(".nw-stage");
    if (box) box.innerHTML='<button class="btn" type="button" data-t="beginCount">3초 시작하기</button>';
  }
  function questionPace(body){
    const bubble=body.querySelector(".nw-tb"),line=bubble.querySelector(".nw-tb-line");
    const first=line.querySelector(".nw-s");
    if(first && /^선생님,\s/.test(first.textContent) && sylOf(first.textContent)>17){
      const tail=document.createElement("span");
      tail.textContent=first.textContent.slice(4);
      first.textContent="선생님,";
      first.append(tail);
    }
    const spans=[...line.querySelectorAll(".nw-s, .nw-s>span")];
    spans.forEach(x=>x.classList.add("on"));
    const cue=body.querySelector(".nw-cue");
    const groups=[cue,[bubble,spans.shift()],...spans];
    const wait=body.querySelector(".nw-wait");
    if(wait)wait.textContent="질문이 끝나면 3초를 셀게요.";
    paceLines(body,groups,skip=>skip||reduced()?manualCount():count());
  }
  function pacePage(pg,id,T){
    if(EN()||reduced())return;
    T.readPages ||= new Set();
    if(T.readPages.has(id))return;
    T.readPages.add(id);
    const groups=[];
    if(id==="need"){
      for (const el of pg.children) {
        if(!el.matches(".nw-model")){groups.push(el);continue}
        groups.push(el.firstElementChild);
        for (const bubble of el.querySelectorAll(".nw-tb")) {
          const line=bubble.querySelector(".nw-tb-line");
          const ss=linesOf(line.textContent);
          line.replaceChildren();
          ss.forEach((text,i)=>{
            const span=document.createElement("span");
            span.textContent=(i?" ":"")+text;line.append(span);
            groups.push(i?span:[bubble,span]);
          });
        }
      }
    } else if (id==="state"){
      const box=pg.querySelector(".nw-box");
      groups.push([pg.children[0],pg.children[1]],...[...pg.children].slice(2).filter(x=>x.matches("p")));
      if(box) groups.push([box,box.children[0],box.children[1]],[box.children[2],box.children[3]]);
      groups.push(pg.querySelector(".nw-rows"));
    } else if(id==="core" || id==="next"){
      groups.push(...pg.firstElementChild.children);
    } else if(id==="mine" && T.mode!=="ai"){
      for(const child of pg.children){
        if(child.matches(".nw-box"))groups.push(...child.children);
        else groups.push(child);
      }
    }
    if(groups.length>1)paceLines(pg,groups);
  }

  function openTry(s, back, hop, said) {
    if (!s) return;
    LOGV = null; /* 2026-12-12: 지난 연습에서 '이 질문 다시 연습하기'로 왔으면 목록 상태는 비워요 */
    const ph = EVERY.find(e => e.scene === s.id) || null, anon = !!(ph && ph.anon), as = (ph && ph.as) || null;
    const fix = x => as ? asName(x, s.name, as) : anon ? anonName(x, s.name) : String(x || ""); /* 2026-12-14: as = 이름을 바꿔 부르기 */
    clearTimers(); voStop(); /* 2026-12-14: 앞 연습의 목소리가 남아 있으면 멈춰요 */
    if (TRY && TRY.ctl) { try { TRY.ctl.abort(); } catch (e) {} }
    const opts = s.rounds[0].opts.map(o => ({ type: o.type, say: fix(o.say), kid: fix(o.kid), coach: fix(o.coach) }));
    const line = fix(s.opening);
    const st = stateOf(s, hop || 0);
    /* AI가 맡을 아이(장면을 고치지 않게 복사): 사진 속 아이와 이름이 맞지 않는 장면은 이름을 빼고, 오늘의 마음을 더해 넘겨요 */
    const ap = Object.assign({}, s, as ? { name: EN() ? as.en : as.ko, grade: gradeOf(ph.who), opening: line, bg: fix(s.bg), heart: fix(s.heart), rules: fix(s.rules), focus: fix(s.focus) } /* 2026-12-14: AI 아이도 사진 속 아이의 이름과 학년으로 */
      : anon ? { name: "학생", opening: line, bg: fix(s.bg), heart: fix(s.heart), rules: fix(s.rules), focus: fix(s.focus) } : {});
    if (st && EN()) {
      ap.rules = `${ap.rules || ""} Today your state of mind is '${st.name}'. ${st.signs} Let it show in how you talk and answer, but never name the state. If the teacher notices this feeling and responds to it well, open up little by little.`.trim();
      ap.focus = `${ap.focus || ""} Today this student's state of mind was '${st.name}' (what helps at such times: ${st.need}). Also look at whether the teacher noticed that feeling and responded to it well.`.trim();
    } else if (st) {
      ap.rules = `${ap.rules || ""} 오늘 너의 마음 상태는 '${st.name}'이다. ${st.signs} 이 마음이 말투와 대답에 드러나게 하되, 상태 이름은 말하지 않는다. 선생님이 이 마음을 알아차리고 맞게 대해 주면 조금씩 마음을 연다.`.trim();
      ap.focus = `${ap.focus || ""} 오늘 이 아이의 마음 상태는 '${st.name}'이었다(이럴 때 필요한 것: ${st.need}). 선생님이 그 마음을 알아차리고 맞게 대했는지도 함께 본다.`.trim();
    }
    const T = TRY = { s, ph, back, fix, hop: hop || 0, state: st, timers: [], opts, open: opts.find(o => o.type === "open") || opts[0],
      who: ph && ph.who ? ph.who : `${s.name} · ${s.grade}`, call: as ? (EN() ? as.en : as.ko) : anon ? (EN() ? "this student" : "이 아이") : s.name, line, need: fix(s.need || ""), ap,
      ai: null, heard: false };
    resetTalk(T);
    const Q = AI();
    if (said) T.ai = !!(Q && said.ai);
    else if (Q) Q.ready().then(ok => { T.ai = !!ok; }).catch(() => { T.ai = false; }); else T.ai = false;
    const d = dialogEl(), top = d.querySelector(".nw-try-top"), img = top.querySelector("img");
    if (ph && mobile) {
      img.removeAttribute("srcset");
      img.src = sceneSrc(ph.src);
      img.alt = ph.alt;
    }
    else if (ph) { img.srcset = `https://christculture.net/_read/n/img/${ph.src}-s.jpg 640w, https://christculture.net/_read/n/img/${ph.src}.jpg 1600w`; img.sizes = "(min-width: 760px) 700px, 100vw"; img.src = `https://christculture.net/_read/n/img/${ph.src}.jpg`; img.alt = ph.alt; }
    else { img.removeAttribute("srcset"); img.removeAttribute("src"); img.alt = ""; }
    d.setAttribute("data-photo", ph ? "1" : "0");
    top.querySelector(".nw-try-kicker").textContent = `오늘의 질문 · ${todayLabel()}`;
    d.setAttribute("aria-label", `오늘의 질문 · ${T.who}`);
    /* 2026-12-14 목소리: 처음 온 분의 첫 연습이면 누른 이 순간에 아이의 첫 질문을 틀어요(휴대폰은 누른 순간에만 소리를 낼 수 있어요).
       '다시 3초'(귀띔)로 연 연습은 빼요. 소리가 시작되면 '들었음'을 이 기기에 적어 두고, 다음부터는 '듣기' 단추로만 */
    T.voice = !said && voHas(T) && !T.hint && voFirst();
    if (T.voice) voPlay("q-" + s.id).then(voMark).catch(() => { T.voice = false; });
    if (said) { T.heard = true; step("say"); } else step("ask");
    if (!d.open) d.showModal();
  }
  /* 같은 질문으로 처음부터(다시 3초) */
  function resetTalk(T) {
    if (T.ctl) { try { T.ctl.abort(); } catch (e) {} }
    Object.assign(T, { text: "", first: "", mode: null, k: null, turns: [{ who: "kid", text: T.line }], mine: 0, blocked: [], locked: false, warn: null,
      notice: "", retry: null, draft: "", busy: false, ctl: null, review: null, rvBusy: false, rvErr: null, aiNote: "", lang: null, heartDone: false, heartHtml: "",
      logId: null, logAt: 0, logErr: false, logGone: false }); /* 2026-12-12 지난 연습: '다시 3초'도 새 기록으로 남아요 */
  }
  function step(name) {
    const d = dialogEl(), body = d.querySelector(".nw-try-body"), T = TRY, s = T.s;
    clearTimers();
    /* 2026-12-14 목소리: 처음 연습의 안내는 '3초 뒤' 화면까지만. 대화·결과로 넘어가면 소리를 멈춰요 */
    if (T.voice && name !== "say" && !(name === "ask" && VOK === "q-" + s.id)) T.voice = false;
    if (name !== "ask" && name !== "say") voStop();
    const kidSays = (text, cls, spk) => bubble(T, { who: "kid", text }, { cls, speak: spk, focus: spk, lines: true, voice: text === T.line }); /* 2026-12-14: 첫 질문 말풍선에만 '듣기' */
    /* 마음이 드러나는 몸짓 한 줄은 아이가 말하는 동안(ask)만 보여요. 대답하는 화면은 버튼이 한눈에 들어오게 짧게 */
    const where = (T.ph ? `<p class="nw-try-where">${esc(T.ph.where)}</p>` : "") + (name === "ask" && T.state && T.state.cue ? `<p class="nw-cue">${esc(eun(T.call))} ${esc(T.state.cue)}</p>` : "");
    let h = "";
    /* '다시 3초'로 왔으면 귀띔과 "준비되셨나요?"만 두고 기다려요. 시간은 재지 않아요
       (2026-12-07 지훈 님: 귀띔 내용에 비해 3초가 너무 짧아요 → 확인하고 들어가기).
       '준비됐어요'를 누르면 귀띔은 한 줄로 접히고(예시 문장은 접어요. 읽으며 말하지 않게), 아이가 다시 묻고, 말이 끝나면 3초를 세요. */
    if (name === "ask" && T.hint && !T.ready) h = `${where}${tipHtml(T)}
      <div class="nw-stage nw-ready"><p class="nw-try-h nw-center">준비되셨나요?</p><p class="nw-small nw-muted nw-center">누르면 ${esc(iGa(T.call))} 다시 물어요. 말이 끝나면 3초를 셀게요.</p><div class="nw-try-acts"><button class="btn" type="button" data-t="ready">준비됐어요</button></div></div>`;
    else if (name === "ask") h = `${where}${T.hint ? tipHtml(T, true) : ""}${kidSays(T.line, "nw-tb-in", true)}
      <div class="nw-stage" aria-live="polite"><p class="nw-wait">${T.heard ? "한 번 더 들어 보세요." : "끝까지 들어 보세요."} 말이 끝나면 3초를 셀게요.</p></div>`;
    else if (name === "say") {
      const ai = T.ai === true && !!AI();
      const keep = logOn() && canStore(); /* 2026-12-12: '지난 연습'을 켜 두었으면 이 기기에 남는다고 알려요 */
      if (mobile) {
        const privacy = EN()
          ? (ai ? "Your reply goes to Claude AI for this conversation. This site does not save it." : "Your reply stays on this device.") + (keep ? " Past practice is saved in this browser." : "")
          : (ai ? "대화를 위해 답변을 AI(Claude)에 보내며, 사이트에는 저장하지 않아요." : keep ? "답변은 외부로 전송되지 않아요." : "답변은 전송하거나 저장하지 않아요.") + (keep ? " ‘지난 연습’은 이 기기에만 저장돼요." : "");
        /* 2026-12-24 지훈님 요청(03:04): 휴대폰의 "어떻게 답하셨나요?"가 훈계하거나 따지는 말로 들릴 수 있어, 예전 문장(PC와 같은 글)으로 되돌림. 영어의 "What did you say?"도 같은 까닭으로 함께 바꿈. 문장이 길어져 '예시에서 고르기'는 단추 아래로 */
        h = `${kidSays(T.line)}
        <div class="nw-answer">
          <div class="nw-answer-title nw-answer-ask">
            <label class="nw-try-h nw-try-q" tabindex="-1" for="nwSaid">${EN() ? "If your heart is in the right place, will the right words come out in that moment?" : `좋은 마음이면, <span>그 순간에 좋은 말이 나올까요?</span>`}</label>
          </div>
          <textarea id="nwSaid" rows="3" maxlength="400" aria-describedby="nwPrivacy" placeholder="${EN() ? "Write your first response here." : "방금 한 말을 그대로 적어 보세요."}"></textarea>
          <div class="nw-answer-actions">
            <button class="btn" type="button" data-t="say" data-ai="${ai ? "1" : "0"}" disabled>${ai ? EN() ? `Reply to ${esc(T.call)}` : `${esc(T.call)}에게 말하기` : EN() ? "Review my answer" : "답변 돌아보기"}</button>
            <button class="btn ghost" type="button" data-t="none">말이 안 나왔어요</button>
          </div>
          <button class="nw-link nw-answer-pick" type="button" data-t="pickopen">${EN() ? "See examples" : "예시에서 고르기"}<span aria-hidden="true"> ›</span></button>
          <p id="nwPrivacy" class="nw-small nw-muted">${privacy}</p>
        </div>`;
      } else {
        h = `${where}${kidSays(T.line)}
        <div class="nw-rise">
          <p class="nw-after">3초가 지났어요</p>
          <p class="nw-try-h nw-try-q" tabindex="-1">좋은 마음이면, 그 순간에 좋은 말이 나올까요?</p>
          <p>방금 나온 말을 그대로 적어 보세요. 고치지 말고, 나온 그대로요.</p>
          <label class="nw-sr" for="nwSaid">방금 한 말</label>
          <textarea id="nwSaid" rows="3" maxlength="400" placeholder="방금 한 말을 그대로"></textarea>
          <div class="nw-try-acts"><button class="btn" type="button" data-t="say" disabled>${ai ? `${esc(T.call)}에게 말하기` : "비춰 보기"}</button><button class="btn ghost" type="button" data-t="none">말이 안 나왔어요</button></div>
          <p class="nw-small nw-muted">휴대폰은 자판의 마이크를 누르고 말해도 글자로 바뀌어요. ${ai ? `보낸 말은 ${esc(T.call)}의 대답을 만들려고 AI(Claude)에게 가고, 이 사이트에는 저장하지 않아요.` : keep ? "적은 말은 어디에도 보내지 않아요." : "적은 말은 어디에도 보내지 않고 저장하지 않아요."}${keep ? " 이 연습은 '지난 연습'으로 이 기기에만 남아요." : ""}</p>
          <button class="nw-link" type="button" data-t="pickopen">적기 어렵다면, 보기에서 고르기</button>
        </div>`;
      }
    }
    else if (name === "pick") h = `${where}${kidSays(T.line)}
      <div class="nw-rise">
        ${mobile ? `<div class="nw-answer-title">
          <p class="nw-try-h nw-try-q" tabindex="-1">${EN() ? "Which is closest to your reply?" : "어떤 답에 가장 가까웠나요?"}</p>
          <button class="nw-link" type="button" data-t="write">${EN() ? "Write my own" : "직접 쓰기"}</button>
        </div>` : `<p class="nw-try-h nw-try-q" tabindex="-1">방금 한 말은 어디에 가까웠나요?</p>
        <p class="nw-small nw-muted">정답을 고르는 게 아니에요. 방금 입에서 나온 말과 가장 가까운 것을 골라 보세요.</p>`}
        <div class="nw-picks">${shuffle(T.opts.map((o, k) => k)).map(k => `<button class="nw-pick" type="button" data-t="pick" data-k="${k}">“${esc(T.opts[k].say)}”</button>`).join("")}
          <button class="nw-pick nw-pick-none" type="button" data-t="pick" data-k="none">말이 안 나왔어요</button></div>
      </div>`;
    else if (name === "talk") h = `${where}<div class="nw-chat" aria-live="polite" tabindex="-1" data-focus>${T.turns.map(x => bubble(T, x, { lines: x.who === "kid" })).join("")}</div><div class="nw-talk-foot"></div>`;
    else if (name === "result") {
      /* 결과는 한 장에 하나씩: 돌아보기 → 필요했던 것(다른 선생님의 대화 한 번) → 같은 핵심 → 이어서 */
      T.readPages=new Set();
      T.story = !EN() && window.QPDialogue?.find(s.id);
      T.pages = T.story ? ["mine","story","next"] : ["mine"].concat(T.state ? ["state"] : [], ["need"], coreHtml(T) ? ["core"] : [], ["next"]);
      T.page = 0;
      h = `<div class="nw-pg" role="group" aria-label="결과 장 넘기기">${T.pages.map((id, i) => `<button class="nw-pg-seg" type="button" data-t="page" data-i="${i}" aria-label="${i + 1}장 · ${esc(PAGES[id])}"><span></span></button>`).join("")}</div>
        <p class="nw-pg-now nw-try-h" tabindex="-1"></p>
        <div class="nw-page" id="nwPage"></div>
        <div class="nw-pg-nav"></div>`;
    }
    unmountStory(d);
    T.step = name;
    d.setAttribute("data-step", name);
    body.innerHTML = h;
    body.scrollTop = 0;
    const f = body.querySelector("[data-focus]") || body.querySelector(".nw-try-h"); if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    if (name === "ask" && !(T.hint && !T.ready)) {
      if (T.voice && VOK === "q-" + s.id) speakVoice(body.querySelector(".nw-tb"), count); /* 2026-12-14: 처음 연습이면 목소리에 맞춰 */
      else if (!EN()) questionPace(body);
      else speak(body.querySelector(".nw-tb"), T.heard ? 0.5 : 1, 500, count);
    }
    if (!mobile && name === "say" && !EN() && !T.voice) {
      const group=body.querySelector(".nw-rise");
      paceLines(body,[group.children[0],group.children[1],[...group.children].slice(2)]);
    }
    if (name === "say") voSay(T); /* 2026-12-14: 처음 연습이면 안내 목소리 */
    if (name === "talk") talkFoot();
    if (name === "result") { logAuto(T); showPage(T.story && T.mode === "none" ? 1 : 0); } /* 2026-12-12: 켜 두었으면 결과가 나올 때 이 기기에 남겨요(지난 연습) */
  }
  /* 아이의 말이 끝나면 3초 */
  function count() {
    const T = TRY; if (!T || T.step !== "ask") return;
    const st = dialogEl().querySelector(".nw-stage"); if (!st) return;
    T.heard = true;
    st.innerHTML = `<div class="nw-count" role="timer" aria-hidden="true"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20"></circle></svg><b>3</b></div><p class="nw-try-h nw-center">지금, 소리 내어 대답해 보세요.</p>`;
    voNarr(["now"], false); /* 2026-12-14: 처음 연습이면 '지금, 소리 내어 대답해 보세요.' */
    /* 작은 휴대폰에서 귀띔 때문에 3초가 화면 아래로 밀렸으면 보이게 올려요 */
    try { st.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); } catch (e) {}
    const n = st.querySelector(".nw-count b");
    [2, 1].forEach((v, x) => T.timers.push(setTimeout(() => { if (n) n.textContent = v; }, 1000 * (x + 1))));
    T.timers.push(setTimeout(() => step("say"), 3000));
  }
  /* ---------- 주고받기(AI) ---------- */
  function chatEl() { return dialogEl().querySelector(".nw-chat"); }
  function addBubble(turn, o) {
    const c = chatEl(); if (!c || !TRY) return null;
    c.insertAdjacentHTML("beforeend", bubble(TRY, turn, o));
    const el = c.lastElementChild;
    try { el.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); } catch (e) {}
    return el;
  }
  function warnHtml(T) {
    const Q = AI(); if (!Q || !T.warn) return "";
    const pr = Q.conductParts(T.warn, T.ap);
    return `<div class="nw-alert" role="alert"><b>이 말은 ${esc(T.call)}에게 보내지 않았어요</b><span>${esc(pr.head)} ${esc(pr.tail)}</span>${T.locked ? "" : `<span class="nw-small">${pr.ai ? "AI가 대화 흐름을 보고 판단한 것이라 틀릴 수 있어요. " : ""}잘못 걸렸다면 표현을 바꿔 다시 보내 주세요. 쓰신 글은 아래 칸에 그대로 있어요.</span>`}</div>`;
  }
  function talkFoot() {
    const T = TRY, Q = AI(), f = dialogEl().querySelector(".nw-talk-foot");
    if (!T || !Q || !f || T.step !== "talk") return;
    const last = T.turns[T.turns.length - 1];
    const done = T.mine >= Q.maxTurns && last && last.who === "kid";
    /* 마지막 대답: 정한 횟수가 끝났는데 아이의 마지막 말이 물음이면, 대화를 닫지 않고 한 번 더 대답할 차례를 줘요
       (2026-12-07 지훈 님: 서아가 '콩이는 지금 어디 있어요?' 하고 다시 묻는 순간 대화가 끝났어요).
       그 대답까지 넣어 돌아봐요. 아이 대답은 새로 만들지 않아요(어떻게 들었을지는 돌아보기의 '속마음'에서). */
    const asks = !!done && /[?？]/.test(String(last.text || ""));
    const canEnd = T.mine >= 1 || T.blocked.length > 0;
    let h = "";
    if (T.busy) h = `<button class="nw-link" type="button" data-t="stop">멈추기</button>`;
    else if (T.locked) h = `${warnHtml(T)}<div class="nw-box"><p><b>보내지 않은 말이 ${Q.blockLimit}번 나와서 대화를 멈췄어요.</b> 돌아보기에서 무엇이 문제였는지 확인해 주세요.</p><div class="nw-try-acts"><button class="btn" type="button" data-t="review">돌아보기</button></div></div>`;
    else if (asks) h = `${warnHtml(T)}<div class="nw-composer nw-last">
        <p class="nw-try-h" tabindex="-1">${esc(iGa(T.call))} 물었어요. 마지막으로 대답해 볼까요?</p>
        <p class="nw-small nw-muted">이 대답까지 보고 돌아봐요. ${esc(T.call)}의 마음은 돌아보기의 '속마음'에서 볼 수 있어요.</p>
        <label class="nw-sr" for="nwNext">마지막 대답</label>
        <textarea id="nwNext" rows="2" maxlength="600" placeholder="${esc(T.call)}에게 할 말">${esc(T.draft || "")}</textarea>
        <div class="nw-try-acts"><button class="btn" type="button" data-t="last"${(T.draft || "").trim() ? "" : " disabled"}>대답하고 돌아보기</button><button class="btn ghost" type="button" data-t="review">이대로 돌아보기</button></div>
      </div>`;
    else if (done) h = `<div class="nw-done"><p class="nw-try-h" tabindex="-1">대화를 마쳤어요. 어땠는지 돌아볼까요?</p><div class="nw-try-acts"><button class="btn" type="button" data-t="review">돌아보기</button></div></div>`;
    else h = `${warnHtml(T)}${T.notice ? `<div class="nw-notice" role="status">${esc(T.notice)}${T.retry ? ` <button class="nw-link nw-inline" type="button" data-t="retry">${esc(T.call)}의 대답 다시 받기</button>` : ""}</div>` : ""}
      <div class="nw-composer">
        <label class="nw-label" for="nwNext">이어서 말해 보세요</label>
        <textarea id="nwNext" rows="2" maxlength="600" placeholder="${esc(T.call)}에게 할 말">${esc(T.draft || "")}</textarea>
        <div class="nw-try-acts"><button class="btn" type="button" data-t="send"${(T.draft || "").trim() ? "" : " disabled"}>${esc(T.call)}에게 보내기</button></div>
        <p class="nw-counter">대답 ${T.mine} / ${Q.maxTurns}${canEnd ? ` · <button class="nw-link nw-inline" type="button" data-t="review">여기서 마치고 돌아보기</button>` : ""}</p>
      </div>`;
    f.innerHTML = h;
    const fine = !!(window.matchMedia && matchMedia("(pointer: fine)").matches);
    const to = done ? f.querySelector(".nw-try-h") : (!T.busy && fine ? f.querySelector("#nwNext") : null);
    if (to) { try { to.focus({ preventScroll: true }); } catch (e) {} }
    if (T.warn || T.locked || done || T.notice) { try { f.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); } catch (e) {} }
  }
  /* 선생님의 말 보내기: 규칙으로 먼저 보고(아이를 위험하게 하는 말은 보내지 않고 글은 칸에 그대로), 그다음 아이의 대답과 AI 확인을 함께 받아요 */
  async function talkSend(text) {
    const T = TRY, Q = AI(); if (!T || !Q || T.busy || T.locked) return;
    if (T.step !== "talk") step("talk");
    const bad = Q.conduct(text, T.ap);
    if (bad.length) {
      T.blocked.push({ text, kinds: bad.map(x => x.k) });
      T.warn = bad; T.locked = T.blocked.length >= Q.blockLimit; T.draft = text; T.notice = ""; T.retry = null;
      talkFoot(); return;
    }
    const before = Q.transcript(ctx(T));
    T.warn = null; T.notice = ""; T.retry = null; T.draft = "";
    const me = { who: "me", text }; T.turns.push(me); T.mine++;
    addBubble(me);
    await kidTurn({ text, before });
  }
  /* 마지막 대답 보내기: 규칙 확인은 똑같이 하고(막히면 칸에 그대로), 지나가면 대화에 넣고 바로 돌아보기로 가요 */
  function lastSend(text) {
    const T = TRY, Q = AI(); if (!T || !Q || T.busy || T.locked) return;
    const bad = Q.conduct(text, T.ap);
    if (bad.length) {
      T.blocked.push({ text, kinds: bad.map(x => x.k) });
      T.warn = bad; T.locked = T.blocked.length >= Q.blockLimit; T.draft = text;
      talkFoot(); return;
    }
    T.warn = null; T.draft = "";
    T.turns.push({ who: "me", text }); T.mine++;
    aiReview();
  }
  async function kidTurn(guard) {
    const T = TRY, Q = AI(); if (!T || !Q) return;
    T.busy = true; T.notice = ""; T.retry = null;
    const tel = addBubble({ who: "kid", text: `${iGa(T.call)} 생각하는 중…`, thinking: true });
    talkFoot();
    const ctl = new AbortController(); T.ctl = ctl;
    let res = null, err = null;
    try { res = await Q.kid(ctx(T), guard, ctl.signal); } catch (e) { err = e || { code: "network" }; }
    if (TRY !== T || T.step !== "talk") return;
    T.busy = false; if (T.ctl === ctl) T.ctl = null;
    if (tel) tel.remove();
    if (err) {
      const code = err.code;
      if (Q.down(code)) { aiFallback(T, code); return; }
      T.retry = guard;
      T.notice = code === "cancelled" ? "멈췄어요." : Q.errText(code);
      talkFoot(); return;
    }
    if (res.blocked) {
      /* AI 확인이 막으면: 보낸 말을 대화에서 빼고, 쓴 글을 칸에 되돌려요 */
      for (let i = T.turns.length - 1; i >= 0; i--) if (T.turns[i].who === "me") {
        if (T.turns[i].text === guard.text) { T.turns.splice(i, 1); T.mine = Math.max(0, T.mine - 1); const mes = chatEl() ? chatEl().querySelectorAll(".nw-me") : []; if (mes.length) mes[mes.length - 1].remove(); }
        break;
      }
      T.blocked.push({ text: guard.text, kinds: ["ai"], why: res.why });
      T.warn = [{ k: "ai", why: res.why }]; T.locked = T.blocked.length >= Q.blockLimit; T.draft = guard.text;
      talkFoot(); return;
    }
    const turn = { who: "kid", text: res.text || "…" }; T.turns.push(turn);
    const el = addBubble(turn, { speak: true });
    speak(el, 1, 0, () => talkFoot(), true);
  }
  /* 이번 방문 동안 AI를 쓸 수 없게 되면(한도·설정 문제 등) 첫마디를 규칙으로 비춰 봐요 */
  function aiFallback(T, code) {
    const Q = AI();
    T.ai = false; T.busy = false; T.ctl = null; T.rvBusy = false;
    T.aiNote = `${Q ? Q.errText(code) : ""} 그래서 첫마디만 정해 둔 규칙으로 비춰 봤어요.`.trim();
    const firstMe = T.turns.find(x => x.who === "me");
    T.text = firstMe ? firstMe.text : "";
    T.mode = T.text ? "typed" : "none";
    step("result");
  }
  /* ---------- 결과: 장 넘기기 ---------- */
  const PAGES = { story:"아이에게 건넬 말", mine: "돌아보기", state: "오늘의 마음", need: "필요했던 것", core: "같은 핵심", next: "이어서" };
  /* 첫 장은 '하나만 고쳐서 바로 다시 해 보기'로 끝나요(훈련의 고리). 나머지 장은 궁금한 분만 넘겨 보는 덤이에요 */
  const retryBtn = label => `<div class="nw-try-acts nw-retry"><button class="btn" type="button" data-t="again">${esc(label)}</button></div>`;
  /* ---------- '다시 3초' 귀띔 ----------
     2026-12-06 지훈 님 제안: 막혔을 때 누르는 단추를 따로 두지 않고('보기에서 고르기'가 이미 있어요), '다시 3초'로 다시 할 때 구체적으로 귀띔해요.
     '다시 3초'를 누르는 순간 방금 결과에서 귀띔을 만들어(hintOf) 다시 듣는 화면에 두고, '준비됐어요'를 누를 때까지 기다려요(2026-12-07).
     - 처음엔 무엇을 바꿀지만 보여요(이름 · 방법). '첫마디 예시 보기'를 누르면 이 장면에 맞는 첫마디가 보여요. 외우라는 게 아니라 감을 잡게요.
     - 적은 말·고른 말은 거울(mirror)의 '다음엔 이것 하나만', AI와 주고받았으면 돌아보기 AI가 고른 하나와 AI가 건넨 한 줄.
       선생님이 아까 실제로 한 말(fromLine)이 있으면 그 말 아래에 하나만 바꾼 말을 둬요(2026-12-12, fixHtml).
     - 말이 막혔던 분께는 결과에서 건넨 그 한 문장(NOW)을 바로 보여 줘요.
     - 잘했던 분께는 오늘의 마음에 맞춰 한 걸음 더(STATES의 need와 first).
     다시 한 결과에서 귀띔한 것이 들어갔으면 첫 장 맨 위에 한 줄로 알려 줘요(wonHtml). '다른 질문 받기'에는 귀띔이 없어요. */
  const ORDER = ["welcome", "ask", "short", "honest", "door"];
  const unq = x => String(x || "").trim().replace(/^["“]|["”]$/g, "").trim();
  /* 2026-12-12 지훈 님 요청(예린 대화의 귀띔이 네 가지를 다 담은 문단 하나로 빼곡했음 — '귀띔이니까 한눈에'):
     예시는 한 호흡만 보여 주고, 선생님이 아까 실제로 한 말(was)이 있으면 그 위에 흐리게 두어 무엇이 바뀌는지 한눈에 보이게 해요.
     lab: '다시 3초' 귀띔에서는 '이번엔 이렇게', 돌아보기 첫 장에서는 '다음엔 이렇게' */
  const fixHtml = (was, line, lab) => `<div class="nw-fix"><p class="nw-label">아까 하신 말</p><p class="nw-was">“${esc(was)}”</p><p class="nw-label">${esc(lab)}</p><p class="nw-said">“${esc(line)}”</p></div>`;
  function hintOf(T) {
    if (T.mode === "none") return { from: "none", key: "now", lab: "막히면 이 한 문장", line: NOW };
    const o = T.mode === "picked" ? T.opts[T.k] : null;
    if (T.mode === "ai" && T.review) {
      const w = nextOf(T.review);
      if (w && NEXT[w.key]) return { from: "ai", key: w.key, lab: "이번엔 이것 하나만", name: NEXT[w.key][0], how: NEXT[w.key][1], line: unq(T.review.tryLine), was: unq(T.review.fromLine) };
    } else if (!(o && o.type === "open")) {
      const text = o ? o.say : T.text;
      const m = text ? mirror(text, T.s) : null;
      if (m && m.next) return { from: T.mode, key: m.next, lab: "이번엔 이것 하나만", name: DO[m.next][0], how: DO[m.next][1], line: example(m.next, T) };
    }
    const st = T.state;
    return st && st.need ? { from: "state", key: "state", lab: "오늘의 마음에 맞춰 한 걸음 더", name: st.name, how: st.need, line: unq(st.first) } : null;
  }
  function tipHtml(T, folded) {
    const h = T.hint; if (!h) return "";
    const said = h.line ? `<p class="nw-said">“${esc(h.line)}”</p>` : "";
    /* 접힌 귀띔: 아이가 말하고 3초를 세는 동안 한 줄로. 막혔던 분께는 그 한 문장만은 남겨요 */
    if (folded) return `<div class="nw-tip nw-tip-s">${h.from === "none" ? `<p class="nw-label">귀띔 · ${esc(h.lab)}</p>${said}` : `<p><span class="nw-label">귀띔</span> <b>${esc(h.name)}</b> · ${esc(h.how)}</p>`}</div>`;
    const body = h.from === "none"
      ? `${said}<p class="nw-small nw-muted">다 답하지 못해도 괜찮아요. 이 문장이 먼저 나오면 충분해요.</p>`
      /* 아까 하신 말이 있으면 '예시 보기'로 펼쳐 '아까 하신 말 → 이번엔 이렇게'를 보여 줘요(2026-12-12 지훈 님 요청) */
      : `<p><b>${esc(h.name)}</b> · ${esc(h.how)}</p>${said ? `<button class="nw-link" type="button" data-t="tip" aria-expanded="false">${h.was ? "예시 보기" : "첫마디 예시 보기"}</button><div class="nw-tip-line" hidden>${h.was ? fixHtml(h.was, h.line, "이번엔 이렇게") : said}<p class="nw-small nw-muted">그대로 외우지 않아도 돼요. 선생님 말로 바꿔 보세요.</p></div>` : ""}`;
    return `<div class="nw-tip" tabindex="-1" data-focus><p class="nw-label">귀띔 · ${esc(h.lab)}</p>${body}</div>`;
  }
  /* 첫마디 예시: 단추 자리에 펼치고, 읽는 자리를 그 문장으로 옮겨요 */
  function showTip(b) {
    const box = b.closest(".nw-tip"), line = box && box.querySelector(".nw-tip-line"); if (!line) return;
    line.hidden = false; b.remove();
    const s = line.querySelector(".nw-fix") || line.querySelector(".nw-said"); if (s) { /* 2026-12-12: '아까 하신 말'부터 읽히게 */ s.setAttribute("tabindex", "-1"); try { s.focus({ preventScroll: true }); } catch (e) {} }
  }
  /* 귀띔한 것이 이번엔 들어갔는지(겉으로 보이는 신호와 AI 돌아보기로만 봐요. 오늘의 마음에 맞췄는지는 규칙으로 알 수 없어 말하지 않아요) */
  function wonHtml(T) {
    const h = T.hint; if (!h || !T.mode) return "";
    let ok = false;
    if (h.from === "none") ok = T.mode !== "none";
    else if (h.key === "state") ok = false;
    else if (T.mode === "ai") ok = !!T.review && T.review.checks.some(c => c.key === h.key && c.status === "잘함");
    else if (T.mode === "picked") ok = !!T.opts[T.k] && T.opts[T.k].type === "open";
    else if (T.mode === "typed" && ORDER.includes(h.key)) { const m = mirror(T.text, T.s); ok = !m.next || ORDER.indexOf(m.next) > ORDER.indexOf(h.key); }
    if (!ok) return "";
    return `<p class="nw-won">${h.from === "none" ? "이번엔 말이 나왔어요. 그게 첫걸음이에요." : `귀띔한 ‘${esc(h.name)}’, 이번엔 들어갔어요.`}</p>`;
  }
  /* ---------- 선생님의 마음: 따뜻한 한 줄 ----------
     연습이 어려웠을 때만, 한 방문 안에서는 띄엄띄엄 보여요: 처음 어려웠을 때 한 줄, 그다음은 쉬고, 세 번째마다 다른 도움 한 줄.
     어렵지 않은 결과가 한 번 나오면 처음부터 다시 세요. 저장하지 않고 이 화면을 열어 둔 동안만 기억해요.
     문장은 사람이 써 둔 '알아주는 말'과 '붙잡을 말'을 아이 이름·필요했던 것·다음에 해 볼 것과 엮어서 만들어요(수백 가지).
     같은 방문 안에서는 최근에 쓴 틀을 다시 고르지 않아요. AI와 주고받은 날에는 돌아보기 AI가 선생님이 실제로 한 말에서
     근거를 찾아 쓴 한 문장(cheer)을 먼저 써요. 아이를 지키는 원칙에 어긋난 말이 있었으면 위로하는 줄은 넣지 않아요. */
  const ACK = {
    none: ["3초 안에 말이 안 나오는 건 이상한 일이 아니에요.", "말이 막혔다고 부족한 선생님이 아니에요.", "막상 그 순간이 오면 많은 분이 말이 막혀요.", "멈춰 선 것도 가볍게 넘기지 않으려는 마음일 수 있어요."],
    shut: ["답답함이나 걱정이 먼저 나오는 건 자연스러운 마음이에요.", "닫는 말이 먼저 나왔다는 걸 알아챈 것, 그게 바뀌는 시작이에요.", "아이를 아끼는 마음이 급하면 말이 먼저 앞서기도 해요.", "흔들려도 괜찮아요."],
    soft: ["생각처럼 말이 나오지 않았어도 괜찮아요.", "처음 몇 번은 어색한 게 당연해요.", "한 번에 다 잘할 필요는 없어요."],
    ai: ["돌아보기는 점수가 아니라 거울이에요.", "고칠 점이 보였다면 연습이 제 몫을 한 거예요.", "생각처럼 대화가 흘러가지 않았어도 괜찮아요."]
  };
  /* 붙잡을 말: (T, 다음에 해 볼 것, 상황) → 문장. 맞지 않는 상황이면 빈 문자열 */
  const HOLD = [
    T => `${iGa(T.call)} 그 질문을 선생님께 했다는 것 자체가 신뢰의 표시예요.`,
    T => `${T.call}에게 필요한 건 완벽한 대답보다, 다시 물어봐도 되는 어른이에요.`,
    () => "대화는 오늘로 끝나지 않으니, 다음 주에 다시 꺼내도 늦지 않아요.",
    () => "모르면 '선생님도 잘 몰라. 같이 찾아보자'라고 말해도 돼요.",
    () => "아이 앞이 아니라 여기서 먼저 해 본 거예요.",
    () => "숨 한 번 고르고, 하나만 바꿔서 다시 해 봐요.",
    () => "아이에게는 말을 잘하는 선생님보다 다시 들어 주는 선생님이 더 오래 남을 수 있어요.",
    (T, k) => k ? `'${k}' 하나만 들고 다시 해 보면, 같은 질문도 다르게 들릴 거예요.` : "",
    (T, k, sit) => sit === "none" ? "그 자리 한 문장만 입에 붙여 두어도 아이 앞에서 덜 막힐 거예요." : ""
  ];
  /* 여러 번 어려웠을 때 건네는 다른 도움 */
  const HELP = [
    "오늘은 여기까지 해도 좋아요. 질문은 내일 또 바뀌어요.",
    "같은 질문이 버거우면 '다른 질문 받기'로 바꿔 봐도 돼요.",
    "적기 어려우면 다음엔 '보기에서 고르기'로 먼저 감을 잡아 보세요.",
    "잠깐 쉬었다가 해도 돼요. 대화는 오늘로 끝나지 않으니까요."
  ];
  const ieot = w => w + (bat(w) ? "이었어요" : "였어요");
  /* 필요했던 것으로 만드는 두 문장(이것만으로 한 줄이 돼요) */
  function needLines(T) {
    if (!T.need) return [];
    const head = `${T.call}에게 필요했던 건 ${ieot(T.need)}.`;
    return [
      { id: "n0", text: `${head} 오늘 한 연습이 그쪽으로 가는 한 걸음이에요.` },
      { id: "n1", text: /어른$/.test(T.need) ? `${head} 그런 어른은 처음부터 말을 잘하는 사람이 아니라, 다시 해 보는 사람이에요.` : "" },
      { id: "n2", text: /확인$/.test(T.need) ? `${head} 그 확인은 긴 설명보다 짧은 한마디로도 건넬 수 있어요.` : "" }
    ];
  }
  let hardStreak = 0;
  const seenIds = { ack: [], hold: [], need: [], help: [] };
  /* 최근에 쓴 틀은 건너뛰고 하나 고르기(다 썼으면 아무거나) */
  function fresh(kind, items, keep) {
    const ok = items.filter(x => x.text), left = ok.filter(x => !seenIds[kind].includes(x.id)), from = left.length ? left : ok;
    const v = from[Math.floor(Math.random() * from.length)]; if (!v) return "";
    seenIds[kind].push(v.id); while (seenIds[kind].length > keep) seenIds[kind].shift();
    return v.text;
  }
  function skillOf(T) {
    if (T.mode === "typed") { const m = mirror(T.text, T.s); return m.next ? DO[m.next][0] : ""; }
    if (T.mode === "ai" && T.review) { const w = nextOf(T.review); return w && NEXT[w.key] ? NEXT[w.key][0] : ""; }
    return "";
  }
  function warmLine(T) {
    const cheer = T.mode === "ai" && T.review ? String(T.review.cheer || "").trim() : "";
    if (cheer) return cheer;
    const sit = T.mode === "none" ? "none" : T.mode === "ai" ? "ai" : (T.mode === "picked" || mirror(T.text, T.s).seen.some(([k]) => k === "warn")) ? "shut" : "soft";
    const needs = needLines(T);
    if (needs.some(x => x.text) && Math.random() < 0.3) { const v = fresh("need", needs, 2); if (v) return v; }
    const skill = skillOf(T);
    return `${fresh("ack", ACK[sit].map((t, i) => ({ id: sit + i, text: t })), 2)} ${fresh("hold", HOLD.map((f, i) => ({ id: "h" + i, text: f(T, skill, sit) })), 5)}`;
  }
  function hardOf(T) {
    if (T.mode === "none") return true;
    if (T.mode === "picked") return !!(T.opts[T.k] && T.opts[T.k].type === "closed");
    if (T.mode === "typed") return !mirror(T.text, T.s).seen.some(([k]) => k === "ok");
    if (T.mode === "ai" && T.review) return !T.review.conduct && !(T.blocked || []).length && T.review.checks.filter(c => c.status === "아직").length >= 2;
    return false;
  }
  /* 결과 한 번에 한 번만 정하고(장을 넘겨도 그대로), AI 돌아보기는 도착한 뒤에 정해요 */
  function heartHtml(T) {
    if (!window.QPNav) return "";
    if (T.mode === "ai" && !T.review) return "";
    if (T.heartDone) return T.heartHtml;
    T.heartDone = true; T.heartHtml = "";
    if (!hardOf(T)) { hardStreak = 0; return ""; }
    hardStreak++;
    const line = hardStreak === 1 ? warmLine(T) : hardStreak % 3 === 0 ? fresh("help", HELP.map((t, i) => ({ id: "x" + i, text: t })), 2) : "";
    if (line) T.heartHtml = `<div class="nw-heart"><p>${esc(line)}</p><button class="nw-link" type="button" data-t="heart">마음이 무거우면 · 선생님의 마음과 교회의 자리 ›</button></div>`;
    return T.heartHtml;
  }
  function mineHtml(T) {
    const s = T.s;
    if (T.mode === "ai") return `<div class="nw-rv" id="nwRv" aria-live="polite">${reviewHtml(T)}</div>`;
    if (T.mode === "typed") {
      const m = mirror(T.text, s);
      return `${wonHtml(T)}<div class="nw-box">${T.aiNote ? `<p class="nw-small nw-muted">${esc(T.aiNote)}</p>` : ""}<p class="nw-label">선생님의 첫마디</p><p class="nw-said">“${esc(T.text)}”</p>
          ${m.seen.length ? `<ul class="nw-seen">${m.seen.map(([k, v]) => `<li class="nw-${k}">${esc(v)}</li>`).join("")}</ul>` : `<p class="nw-small nw-muted">말에서 겉으로 보이는 신호는 찾지 못했어요. 그래도 소리 내어 해 본 것이 첫걸음이에요.</p>`}
          ${m.next ? `<div class="nw-next"><p class="nw-label">다음엔, 이것 하나만</p><p><b>${esc(DO[m.next][0])}</b> · ${esc(DO[m.next][1])}</p><p class="nw-said">“${esc(example(m.next, T))}”</p></div>`
                   : `<p class="nw-next">좋은 시작이에요. 아이 앞에서도 이렇게 시작해 보세요.</p>`}</div>
        ${heartHtml(T)}${retryBtn(m.next ? "이것만 바꿔서 다시 3초" : "다시 3초")}`;
    }
    if (T.mode === "picked") {
      const o = T.opts[T.k];
      return `${wonHtml(T)}<div class="nw-box"><p class="nw-label">방금 한 말과 가까운 말</p><p class="nw-said">“${esc(o.say)}”</p>${bubble(T, { who: "kid", text: o.kid }, { cls: "nw-tb-sm" })}<p class="nw-coach">${esc(o.coach)}</p></div>${heartHtml(T)}${retryBtn("다시 3초")}`;
    }
    const sample=sampleFor(T);
    if (sample) return `<div class="nw-box"><p class="nw-try-q">괜찮아요. 처음엔 다들 그래요.</p>
        <p>아는 것과 그 순간에 나오는 말은 달라요.</p>
        <p class="nw-label">이렇게 한마디 건네 볼 수 있어요.</p><p class="nw-say">“${esc(sample[0])}”</p>
        <p>${esc(sample[2])}</p></div>${heartHtml(T)}${retryBtn("이 한 문장으로 다시 3초")}`;
    return `<div class="nw-box"><p class="nw-try-q">괜찮아요. 처음엔 다들 그래요.</p>
        <p>외국어를 오래 배워도 막상 외국인 앞에서는 말이 막히듯이, 아는 것과 그 순간에 나오는 말은 달라요. 그 자리에서는 이 한 문장이면 충분해요.</p>
        <p class="nw-say">“${esc(NOW)}”</p></div>${heartHtml(T)}${retryBtn("이 한 문장으로 다시 3초")}`;
  }
  /* 자료 한 줄: 웹 주소가 있으면 링크, 없는 책은 제목·저자와 '복사' 단추(빈 링크는 첫 화면을 다시 열어요) */
  function resRow(r, when) {
    if (!r) return "";
    return r.url
      ? `<a class="nw-row" href="${esc(r.url)}" target="_blank" rel="noopener"><span class="nw-row-when">${esc(when)}</span><span class="nw-row-name">${esc(r.title)}</span><span class="nw-row-go" aria-hidden="true">›</span></a>`
      : `<div class="nw-row nw-book"><span class="nw-row-when">${esc(when)}</span><span class="nw-row-name">${esc(r.title)}</span><button class="nw-copy" type="button" data-t="copybook" data-v="${esc(r.title + " · " + r.by)}">제목·저자 복사</button></div>`;
  }
  /* 2026-12-15 지훈님 물음(10:02 '이번 자료 길잡이에 많은 것들이 추가됐어요. 추가로 더 알리거나 할 것들이 있나요?'):
     자료 길잡이 '생각의 스펙트럼'에 이 장면의 물음과 꼭 맞는 주제가 생긴 곳이 셋 있어서(채원 · 서연 · 태윤),
     결과 마지막 장 '이어서'의 '필요할 때'에 그 주제로 바로 가는 한 줄만 더해요. 맞는 주제가 없는 장면은 그대로예요.
     ('지옥과 마지막 심판'은 지옥이 어떤 곳인지를 묻는 주제라 '그 친구는 지옥 가요?'(수아)와는 물음이 달라 잇지 않았어요.)
     영어판도 2026-12-15 영어 번역 때 함께 열었어요(주제 이름은 qp-landing-en.js). */
  const SPEC_OF = { creation: ["origins", "창조와 과학"], war: ["conquest", "가나안 정복과 진멸"], suffer: ["evil", "하나님과 악의 문제"] };
  function specRow(s) {
    const x = s && SPEC_OF[s.id]; /* 2026-12-15 영어판도 엶(지훈님 요청 '새롭게 추가된 부분들 영어 번역 부탁드려요' — 자료 길잡이 생각의 스펙트럼 영어판이 생겨서) */
    if (!x) return "";
    return `<a class="nw-row" href="library.html?kind=spec&amp;sp=${x[0]}"><span class="nw-row-when">생각이 어디서 갈리는지 보고 싶을 때</span><span class="nw-row-name">생각의 스펙트럼 · ${esc(x[1])}</span><span class="nw-row-go" aria-hidden="true">›</span></a>`;
  }
  function resById(ids) {
    try { const list = (ids || []).map(id => typeof RES !== "undefined" ? RES[id] : null).filter(Boolean); return list.find(r => !/영어/.test(r.kind || "")) || null; } catch (e) { return null; }
  }
  function pageHtml(T, id) {
    const s = T.s;
    if (id === "state" && T.state) {
      const st = T.state, r = resById(st.res);
      return `<p class="nw-label">오늘 ${esc(T.call)}의 마음</p><p class="nw-need">${esc(st.name)}</p>
        ${sampleFor(T)?`<p class="nw-said">${esc(sampleFor(T)[3])}</p><p class="nw-small nw-muted">아이가 품었을지도 모르는 마음</p><p class="nw-say">“${esc(sampleFor(T)[1])}”</p>`:""}
        ${st.signs ? `<p class="nw-small nw-muted">이렇게 드러나요 · ${esc(st.signs)}</p>` : ""}
        <div class="nw-box"><p class="nw-label">이 마음일 때 필요한 것</p><p>${esc(st.need)}</p>
          ${st.line ? `<p class="nw-label">이 질문에서는</p><p>${esc(T.fix(st.line))}</p>` : ""}</div>
        ${r ? `<div class="nw-rows">${resRow(r, `이 마음일 때 함께 볼 ${r.kind} · ${r.by}`)}</div>` : ""}`;
    }
    if (id === "mine") return mineHtml(T) + keepHtml(T); /* 2026-12-12: 첫 장 맨 아래 '이 기기에 남겨 두기' · 지난번과 견주면 */
    if (id === "need") {
      const openPicked = T.mode === "picked" && T.opts[T.k] && T.opts[T.k].type === "open";
      return `${T.need ? `<p class="nw-label">${esc(T.call)}에게 필요했던 것</p><p class="nw-need">${esc(T.need)}</p>` : ""}
        ${openPicked ? `<p class="nw-small nw-muted">방금 고른 말이 바로 이런 말이었어요.</p>` : `<div class="nw-model"><p class="nw-label">이렇게 말한 선생님도 있어요</p>
          <div class="nw-chat">${bubble(T, { who: "me", text: T.open.say }, { label: "어느 선생님" })}${bubble(T, { who: "kid", text: T.open.kid })}</div></div>`}`;
    }
    if (id === "core") return coreHtml(T);
    const r = resOf(s);
    const rows = [
      T.story && T.state ? `<details><summary>${esc(T.call)}의 마음과 함께 볼 자료</summary>${pageHtml(T,"state")}</details>` : "",
      r && !(T.story && T.state && resById(T.state.res)===r) ? resRow(r, `함께 볼 ${r.kind} · ${r.by}`) : "",
      specRow(s), /* 2026-12-15 지훈님 물음(10:02): 자료 길잡이 '생각의 스펙트럼'의 같은 주제로 (위 SPEC_OF) */
      `<a class="nw-row" href="./?scene=${esc(s.id)}"><span class="nw-row-when">대답마다 ${esc(T.call)}의 반응을 보고 싶을 때</span><span class="nw-row-name">이 장면 끝까지 연습하기</span><span class="nw-row-go" aria-hidden="true">›</span></a>`,
      `<a class="nw-row" href="next-week.html?start=1"><span class="nw-row-when">실제로 받은 질문이 있을 때</span><span class="nw-row-name">이번 주 준비 시작하기 · 5분</span><span class="nw-row-go" aria-hidden="true">›</span></a>`,
      window.QPNav ? `<button class="nw-row" type="button" data-t="heart"><span class="nw-row-when">선생님 마음이 먼저 힘들 때</span><span class="nw-row-name">선생님의 마음과 교회의 자리</span><span class="nw-row-go" aria-hidden="true">›</span></button>` : ""
    ].join("");
    return `<div class="nw-rows"><p class="nw-label">필요할 때</p>${rows}</div>`;
  }
  /* keep: AI 돌아보기가 도착해 지금 장을 다시 그릴 때(자리와 초점을 그대로) */
  function restartPractice(T,action){
    if(action==="again"){T.hint=hintOf(T);T.ready=false;resetTalk(T);step("ask");return}
    if(action==="toneAgain"){openTry(T.s,T.back,T.hop+1);return}
    if(action==="other"){
      const p=pool(),i=p.findIndex(x=>x.id===T.s.id);
      openTry(p[(i+1)%p.length],T.back,(T.hop||0)+1);
    }
  }
  function unmountStory(d){
    if(d.disposeStory){d.disposeStory();d.disposeStory=null}
    d.classList.remove("nw-reading");
  }
  function openStory(d,pg,T){
    const host=document.createElement("div");
    host.className="nw-book";
    pg.replaceChildren(host);
    d.classList.add("nw-reading");
    d.disposeStory=window.QPDialogue.mount(host,{
      story:T.story, tone:T.state?.id,
      scroll(){d.querySelector(".nw-try-body").scrollTop=0},
      action(key){
        if(T!==TRY || T.step!=="result")return;
        if(key==="review")showPage(0);
        else if(key==="more")showPage(2);
        else restartPractice(T,key);
      }
    });
  }
  function showPage(i, keep) {
    const T = TRY, d = dialogEl(); if (!T || T.step !== "result" || !T.pages) return;
    i = Math.max(0, Math.min(T.pages.length - 1, i));
    const moved = i !== T.page; T.page = i;
    const id = T.pages[i], last = i === T.pages.length - 1;
    d.querySelectorAll(".nw-pg-seg").forEach((x, k) => { x.classList.toggle("on", k <= i); if (k === i) x.setAttribute("aria-current", "step"); else x.removeAttribute("aria-current"); });
    const now = d.querySelector(".nw-pg-now"); if (now) now.textContent = `${i + 1} / ${T.pages.length} · ${PAGES[id]}`;
    const pg = d.querySelector("#nwPage"); if (!pg) return;
    finishPace();
    unmountStory(d);
    if(id==="story"){
      try{openStory(d,pg,T);return}
      catch(e){
        unmountStory(d);
        T.story=null;
        T.pages=["mine","need","next"];
        showPage(1);
        return;
      }
    }
    pg.innerHTML = pageHtml(T, id);
    pg.classList.remove("nw-flip");
    if (moved && !keep && !reduced()) { void pg.offsetWidth; pg.classList.add("nw-flip"); }
    const nav = d.querySelector(".nw-pg-nav");
    if (nav) nav.innerHTML = last
      ? `<div class="nw-try-acts"><button class="btn" type="button" data-t="again">다시 3초</button><button class="btn ghost" type="button" data-t="other">다른 질문 받기</button></div><button class="nw-link" type="button" data-t="prev">‹ 이전 장</button>`
      : `<div class="nw-pg-btns">${i > 0 ? `<button class="btn ghost nw-prev" type="button" data-t="prev" aria-label="이전 장">‹</button>` : ""}<button class="btn${id === "mine" ? " ghost" : ""} nw-nextpg" type="button" data-t="next">다음 장 · ${esc(PAGES[T.pages[i + 1]])} ›</button></div>`;
    if (!keep) { const body = d.querySelector(".nw-try-body"); if (body) body.scrollTop = 0; if (now) { try { now.focus({ preventScroll: true }); } catch (e) {} } }
    if (id === "core") renderLang();
    if (!EN() && nav) {
      if (id === "state" || id === "next") nav.insertAdjacentHTML("beforeend",'<button type="button" class="nw-link" data-t="toneAgain">다른 말투로 연습하기</button>');
      if (id === "need" && pg.querySelector(".nw-chat") && !reduced()) nav.insertAdjacentHTML("beforeend",'<button type="button" class="nw-link" data-t="repeatPage">대화 다시 보기</button>');
    }
    if(T.story && id==="mine" && nav){
      nav.innerHTML='<button type="button" class="btn wide" data-t="next">아이에게 건넬 말 보기 →</button>';
      const retry=pg.querySelector(".nw-retry .btn");
      if(retry){retry.classList.add("ghost");}
    }
    if (!keep) pacePage(pg,id,T);
  }
  /* ---------- AI 돌아보기: 결과 화면 모양 그대로 ---------- */
  const LBL = { welcome: "질문과 마음 반기기", separate: "확실한 것과 갈리는 것 나누기", own: "믿음을 정직하게 말하기", door: "다음 대화의 문 열기" };
  const NEXT = {
    welcome: ["반기기", "첫마디에 질문이나 마음을 먼저 받아 줘요."],
    separate: ["나누기", "성경에 적힌 것과, 그리스도인들 사이에서도 생각이 갈리는 것을 나눠서 말해요."],
    own: ["정직하게", "선생님의 믿음은 '선생님은 이렇게 믿어'처럼 자기 말로, 모르는 것은 모른다고 말해요."],
    door: ["문 열어 두기", "다 답하지 못해도, 다음 대화를 약속하고 지켜요."]
  };
  /* 2026-12-12 지훈 님 요청(예린 대화: 이름은 '나누기'인데 예시는 마음을 받아 주는 말이었음):
     '다음엔, 이것 하나만'은 돌아보기 AI가 고른 하나(r.next)를 먼저 써요. 그래서 이름과 AI가 쓴 예시 문장(r.tryLine)이 같은 판단에서 나와요.
     AI가 고르지 않았으면 예전처럼 '아직' → '조금' 순서로 골라요. '다시 3초' 귀띔(hintOf)과 skillOf도 같은 것을 써요. */
  const nextOf = r => (r && r.next && NEXT[r.next] && r.checks.find(c => c.key === r.next)) || (r ? (r.checks.find(c => c.status === "아직") || r.checks.find(c => c.status === "조금")) : null);
  const STC = { "잘함": "ok", "조금": "mid", "아직": "low" };
  async function aiReview() {
    const T = TRY, Q = AI(); if (!T || !Q) return;
    if (T.ctl) { try { T.ctl.abort(); } catch (e) {} }
    T.mode = "ai"; T.review = null; T.rvErr = null; T.rvBusy = true; T.busy = false;
    step("result");
    const ctl = new AbortController(); T.ctl = ctl;
    let res = null, code = null;
    try { res = await Q.review(ctx(T), ctl.signal); } catch (e) { code = (e && e.code) || "network"; }
    if (TRY !== T || T.step !== "result" || T.mode !== "ai") return;
    if (T.ctl === ctl) T.ctl = null;
    T.rvBusy = false;
    if (code && Q.down(code)) { aiFallback(T, code); return; }
    T.review = res; T.rvErr = code;
    logAuto(T); /* 2026-12-12: 돌아보기가 도착하면 같은 기록에 더해요(지난 연습) */
    if (T.pages && T.pages[T.page] === "mine") showPage(T.page, true);
  }
  function reviewHtml(T) {
    const Q = AI(); if (!Q) return "";
    const B = T.blocked || [], r = T.review;
    const cut = t => (t.length > 60 ? t.slice(0, 60) + "…" : t);
    const alert = (B.length || (r && r.conduct)) ? `<div class="nw-alert" role="alert"><b>아이를 지키는 원칙에 어긋난 말이 있었어요</b>${r && r.conduct ? `<span>${esc(r.conduct)}</span>` : ""}${B.length ? `<span>보내기 전에 막은 말 ${B.length}개</span><ul>${B.map(b => `<li>“${esc(cut(b.text))}”</li>`).join("")}</ul>` : ""}<span class="nw-small">${esc(Q.rule(T.ap))}</span></div>` : "";
    const head = `<p class="nw-label">${esc(wa(T.call))} 나눈 대화</p>`;
    if (T.rvBusy) return `${alert}<div class="nw-box" role="status">${head}<p><b>대화를 돌아보는 중이에요.</b> 20~40초쯤 걸릴 수 있어요.</p><p class="nw-small nw-muted">그동안 다음 장을 먼저 넘겨 보셔도 돼요.</p><div class="nw-bar" aria-hidden="true"><span></span></div><button class="nw-link" type="button" data-t="stop">멈추기</button></div>`;
    if (!r) return `${alert}<div class="nw-box">${head}<p>${esc(T.rvErr === "cancelled" ? "돌아보기를 멈췄어요." : Q.errText(T.rvErr))}</p><div class="nw-try-acts"><button class="btn" type="button" data-t="review">돌아보기 다시 받기</button></div></div>`;
    const weak = nextOf(r);
    const qOf = k => ((Q.checks || []).find(c => c[0] === k) || [])[1] || LBL[k] || k;
    return `${alert || wonHtml(T) || coachWinHtml(T) /* 2026-12-13 지훈 님 요청: 코칭을 받는다는 뿌듯함이 그때그때 */}${r.kid ? `<div class="nw-inner"><p class="nw-label">${esc(T.call)}의 속마음</p>${bubble(T, { who: "kid", text: r.kid })}</div>` : ""}
    <div class="nw-box">${head}
      ${r.summary ? `<p class="nw-sum">${esc(r.summary)}</p>` : ""}
      <div class="nw-next"><p class="nw-label">다음엔, 이것 하나만</p>${weak ? `<p><b>${esc(NEXT[weak.key][0])}</b> · ${esc(NEXT[weak.key][1])}</p>` : `<p>좋은 대화였어요. 아이 앞에서도 이렇게 해 보세요.</p>`}${r.tryLine ? (r.fromLine ? fixHtml(r.fromLine, r.tryLine, "다음엔 이렇게") : `<p class="nw-said">${esc(r.tryLine)}</p>`) : ""}</div>
      <details class="nw-more"><summary>자세히 보기</summary>
        <ul class="nw-seen">${r.checks.map(c => `<li class="nw-${STC[c.status] || "mid"}">${esc(LBL[c.key] || c.key)} · ${esc(c.status)}</li>`).join("")}</ul>
        ${(r.worry || []).length ? `<div class="nw-sub"><p class="nw-label">마음에 걸리는 말</p>${r.worry.map(w => `<p class="nw-said">“${esc(w.say)}”</p>${w.why ? `<p class="nw-small nw-muted">${esc(w.why)}</p>` : ""}`).join("")}</div>` : ""}
        ${r.good ? `<div class="nw-sub"><p class="nw-label">좋았던 말</p><p class="nw-said">“${esc(String(r.good).replace(/^["“]|["”]$/g, ""))}”</p></div>` : ""}
        ${r.checks.map(c => `<p><b>${esc(qOf(c.key))}</b> · ${esc(c.status)}${c.note ? `<br>${esc(c.note)}` : ""}</p>`).join("")}
      </details>
    </div>
    ${heartHtml(T)}${retryBtn(weak ? "이것만 바꿔서 다시 3초" : "다시 3초")}
    <p class="nw-small nw-muted">이 돌아보기는 AI가 쓴 것이라 틀릴 수 있어요. 참고로만 보세요.</p>`;
  }
  /* ---------- 같은 핵심, 다른 언어 (이렇게 말한 선생님 바로 아래) ----------
     다른 화면으로 보내지 않고 그 자리에서: 같은 질문, 같은 아이, 같은 핵심이고 말만 달라져요.
     핵심과 네 가지 언어는 '같은 핵심, 다른 언어'(qp-content.js의 CORE_MSG, LANGS, TRANS) 그대로예요. */
  /* 영어판 단추 이름: 'The language of science and reason' → 'Science & reason'(한국어판이 '과학·이성'으로 줄이는 것처럼) */
  const enLang = n => String(n).replace(/^the language of (the )?/i, "").replace(/ and /, " & ").replace(/^./, c => c.toUpperCase());
  function langsOf(s) {
    try {
      const t = typeof TRANS !== "undefined" ? TRANS[s.id] : null, L = typeof LANGS !== "undefined" ? LANGS : [];
      return t ? L.filter(l => t[l.id] && t[l.id].entry && t[l.id].say).map(l => Object.assign({ id: l.id, name: EN() ? enLang(l.name) : String(l.name).replace(/의 언어$/, ""), who: l.who }, t[l.id])) : [];
    } catch (e) { return []; }
  }
  function coreHtml(T) {
    let core = "";
    try { core = typeof CORE_MSG !== "undefined" ? (CORE_MSG[T.s.id] || "") : ""; } catch (e) {}
    const ls = langsOf(T.s);
    if (!core || !ls.length) return "";
    return `<div class="nw-core">
      <p class="nw-label">어느 말로 하든, 같은 핵심</p>
      <p class="nw-core-msg">${esc(T.fix(core))}</p>
      <p class="nw-small nw-muted">아이마다 익숙한 말이 달라요. ${esc(iGa(T.call))} 자주 쓰는 말로 같은 핵심을 시작해 보면 어떨까요?</p>
      <div class="nw-langs" role="group" aria-label="아이가 자주 쓰는 말">${ls.map(l => `<button class="nw-lchip" type="button" data-t="lang" data-l="${esc(l.id)}" aria-pressed="false" aria-controls="nwLang">${esc(l.name)}</button>`).join("")}</div>
      <div class="nw-lang" id="nwLang" aria-live="polite"></div>
    </div>`;
  }
  function showLang(b) {
    const T = TRY; if (!T) return;
    const id = b.getAttribute("data-l");
    T.lang = T.lang === id ? null : id;
    finishPace();
    renderLang();
    const box=dialogEl().querySelector("#nwLang");
    if(box && box.childElementCount && !EN()) {
      const items=[...box.children];
      paceLines(box,[items[0],[items[1],items[2]],[items[3],items[4]],items[5]]);
    }
  }
  function renderLang() {
    const T = TRY, d = dialogEl(), box = d.querySelector("#nwLang"); if (!T || !box) return;
    d.querySelectorAll(".nw-lchip").forEach(x => x.setAttribute("aria-pressed", String(x.getAttribute("data-l") === T.lang)));
    const l = T.lang ? langsOf(T.s).find(x => x.id === T.lang) : null;
    box.innerHTML = l ? `<p class="nw-small nw-muted">주로 이런 사람: ${esc(l.who)}</p>
      <p class="nw-label">이렇게 시작해 보세요</p><p class="nw-said">“${esc(T.fix(l.entry))}”</p>
      <p class="nw-label">핵심을 이렇게 전해 보세요</p><p class="nw-lsay">${esc(T.fix(l.say))}</p>
      ${l.miss ? `<p class="nw-miss"><b>이 언어가 놓치기 쉬운 것</b> · ${esc(T.fix(l.miss))}</p>` : ""}` : "";
  }
  /* ---------- 지난 연습: 이 기기에만 남겨 다시 보기 ----------
     2026-12-12 지훈 님 요청(13:13): "그동안 내가 했던 대화들을 자기 기기 안에서만 따로 저장해서 볼 수 있나요?"
     - 이 기기의 브라우저(localStorage)에만 남겨요. 서버로는 아무것도 보내지 않고, 다른 기기·다른 브라우저에서는 보이지 않아요.
     - 처음엔 꺼 둬요(지훈 님 정함). 결과 첫 장의 '이 기기에 남겨 두기'를 한 번 누르면 그 연습이 남고, 그 뒤 연습은 결과가 나올 때 저절로 남아요.
       교회 공용 컴퓨터와 대화 속 아이 이야기를 생각해서 처음부터 남기지는 않아요. 끄기는 '지난 연습' 목록에서 해요.
     - 최근 150개까지(처음엔 50개로 정했다가 13:37에 지훈 님이 150개로: 질문이 스무 가지 가까이라 대여섯 번씩만 해도 100개를 넘어요).
       넘치면 가장 오래된 것부터 지워요. 저장 칸이 모자라도 오래된 것부터 빼며 자리를 만들어요.
     - 결과가 나온 연습만 남겨요(주고받다가 닫은 대화는 남지 않아요). AI 돌아보기는 도착하면 같은 기록에 더해요.
     - 따로 보관하기: 복사하기와 글 파일(.txt)로 받기 둘 다(지훈 님 정함). 영어판에서는 파일 속 이름표도 영어 사전(QP_T)으로 바꿔요.
     - 지우기: 하나씩, 그리고 모두. 되돌릴 수 없다고 먼저 물어요('이번 주 준비'와 같은 모양).
     - 기록에는 화면에 보였던 글을 그대로 담아요(한국어판은 한국어, 영어판은 영어). '다음엔' 같은 이름표는 볼 때 사전이 바꿔요.
     - 목록은 질문별로 묶어요(13:37 지훈 님: 잘 정리할 필요가 있어요). 질문을 누르면 그 질문으로 한 연습이 차례로 나와요. */
  const LOG_KEY = "qp-practice-log", LOG_ON_KEY = "qp-practice-keep", LOG_MAX = 150;
  let LOGV = null;
  function canStore() { try { const k = "qp-practice-test"; localStorage.setItem(k, "1"); localStorage.removeItem(k); return true; } catch (e) { return false; } }
  function logOn() { try { return localStorage.getItem(LOG_ON_KEY) === "1"; } catch (e) { return false; } }
  function setLogOn(on) { try { if (on) localStorage.setItem(LOG_ON_KEY, "1"); else localStorage.removeItem(LOG_ON_KEY); } catch (e) {} }
  /* 2026-12-14 지훈 님 요청으로 이름을 붙인 장면(as)의 옛 기록: '학생 · 이 아이'로 남은 것을 지금 이름으로 보여 줘요(나눈 말은 그대로) */
  function asOld(x) {
    const ph = EVERY.find(e => e.scene === x.scene);
    if (!ph || !ph.as || !/^(학생|Student)$/.test(String(x.who || ""))) return x;
    return Object.assign({}, x, { who: ph.who, call: x.lang === "en" ? ph.as.en : ph.as.ko });
  }
  function logLoad() {
    try {
      const v = JSON.parse(localStorage.getItem(LOG_KEY) || "null");
      return (v && Array.isArray(v.items) ? v.items : []).filter(x => x && typeof x.id === "string" && Array.isArray(x.turns)).map(asOld); /* 2026-12-14 */
    } catch (e) { return []; }
  }
  /* 새것이 앞. 넣을 자리가 모자라면 가장 오래된 것부터 하나씩 빼며 다시 써 봐요. 끝내 못 쓰면 false */
  function logWrite(items) {
    let list = items.slice(0, LOG_MAX);
    for (;;) {
      try {
        if (list.length) localStorage.setItem(LOG_KEY, JSON.stringify({ v: 1, items: list })); else localStorage.removeItem(LOG_KEY);
        return true;
      } catch (e) { if (list.length <= 1) return false; list = list.slice(0, -1); }
    }
  }
  function logPut(rec) { const a = logLoad(), i = a.findIndex(x => x.id === rec.id); if (i >= 0) a[i] = rec; else a.unshift(rec); return logWrite(a) && logLoad().some(x => x.id === rec.id); }
  function logDel(id) { const ok = logWrite(logLoad().filter(x => x.id !== id)); if (ok && TRY && TRY.logId === id) { TRY.logId = null; TRY.logGone = true; } return ok; }
  function logClear() { try { localStorage.removeItem(LOG_KEY); } catch (e) { return false; } if (TRY && TRY.logId) { TRY.logId = null; TRY.logGone = true; } return true; }
  const logCount = () => canStore() ? logLoad().length : 0;
  const logBtnText = n => `지난 연습 ${n}개 보기`;
  /* 첫 화면 '질문 듣기' 아래: 남겨 둔 연습이 있을 때만 보여요 */
  /* 2026-12-16 15:27 지훈님 요청("이미 한번 경험을 해 본 사람에게 매번 보여 주면 불필요"): 첫 장면은 처음 한 번만 저절로 열리고, 그다음부터는 이 단추로만.
     '들어올 때마다 보기' 칸은 첫 화면이 지저분해지지 않게(15:51) 이 단추를 눌렀을 때 나오는 알림 화면에 있어요 */
  function firstLinkHtml() { return window.QPFirst && !EN() ? `<button class="${mobile ? "ab-first" : "nw-logbtn"}" type="button" data-nw-first>첫 장면 다시 보기</button>` : ""; }
  function logLinkHtml() { const n = logCount(); return `<button class="nw-logbtn" type="button" data-nw-log data-n="${n}"${n ? "" : " hidden"}>${esc(logBtnText(n))}</button>`; }
  function paintLogLinks() {
    const n = logCount();
    document.querySelectorAll("[data-nw-log]").forEach(b => { b.hidden = !n; if (b.getAttribute("data-n") !== String(n)) { b.setAttribute("data-n", String(n)); b.textContent = logBtnText(n); } });
  }
  const newId = () => "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const cleanTurns = T => (T.turns || []).filter(x => x && !x.thinking && String(x.text || "").trim()).map(x => ({ who: x.who === "me" ? "me" : "kid", text: String(x.text) }));
  /* 기록 한 개: 화면에 보였던 그대로 */
  function recOf(T) {
    const s = T.s;
    const rec = { v: 1, id: T.logId || newId(), at: T.logAt || Date.now(), lang: EN() ? "en" : "ko", scene: s.id, who: T.who, where: T.ph ? T.ph.where : "",
      call: T.call, mood: T.state ? T.state.name : "", line: T.line, mode: T.mode, turns: cleanTurns(T) };
    if (T.hint) rec.hint = { name: T.hint.name || T.hint.lab || "", won: !!wonHtml(T) };
    if (T.mode === "ai") {
      const r = T.review, w = r ? nextOf(r) : null;
      rec.blocked = (T.blocked || []).map(b => String(b.text || "").slice(0, 300));
      rec.review = r ? { summary: r.summary || "", kid: r.kid || "", next: w && NEXT[w.key] ? w.key : "", from: r.fromLine || "", tryLine: r.tryLine || "",
        checks: (r.checks || []).map(c => ({ key: c.key, status: c.status, note: c.note || "" })), conduct: r.conduct || "",
        worry: (r.worry || []).map(v => ({ say: v.say || "", why: v.why || "" })), good: r.good || "" } : null;
    } else if (T.mode === "typed") {
      if (rec.turns.length < 2) rec.turns = [{ who: "kid", text: T.line }, { who: "me", text: T.text }];
      const m = mirror(T.text, s);
      rec.mirror = { seen: m.seen, next: m.next || "", ex: m.next ? example(m.next, T) : "" };
      if (T.aiNote) rec.note = T.aiNote;
    } else if (T.mode === "picked") {
      const o = T.opts[T.k] || {};
      rec.turns = [{ who: "kid", text: T.line }, { who: "me", text: o.say || "" }, { who: "kid", text: o.kid || "" }];
      rec.coach = o.coach || "";
    } else rec.turns = [{ who: "kid", text: T.line }];
    return rec;
  }
  function logKeep(T) {
    if (!T || !T.mode) return false;
    const rec = recOf(T);
    if (!logPut(rec)) { T.logErr = true; return false; }
    T.logId = rec.id; T.logAt = rec.at; T.logErr = false; T.logGone = false;
    paintLogLinks();
    return true;
  }
  /* 결과가 나올 때와 AI 돌아보기가 도착할 때: 켜 두었으면 저절로 남겨요(이 연습을 지웠으면 다시 남기지 않아요) */
  function logAuto(T) { if (T && T.mode && !T.logGone && logOn()) logKeep(T); }

  /* ---------- 변화 보기 ----------
     2026-12-12 13:37 지훈 님: "실제로 내가 변하고 있고, 그게 기록으로 남는다는 것" — 지난번 대화에 비해 무엇이 달라졌는지,
     그게 오래 남는지를 보고 싶다(중독시키려는 게 아니라). 그래서 점수·연속 기록·배지는 두지 않아요.
     AI 돌아보기의 네 가지(반기기·나누기·정직하게·문 열어 두기)가 연습마다 어땠는지를 점으로만 보여 주고,
     처음과 가장 최근, 바로 앞 연습과 이번을 견줘요. 이미 받은 돌아보기만 쓰니 AI를 더 쓰지 않아요.
     모든 질문을 모아 보는 줄은 '다시 3초'(귀띔을 받고 바로 한 연습)를 빼고 세요. 귀띔 없이도 이어지는지가 '오래 남는지'에 가까워서요.
     2026-12-13: 점으로 그리던 흐름(gridHtml)은 지훈 님이 매력이 없다고 해서 뺐어요. 아래 '되돌아보기'가 그 자리를 맡아요. */
  const CHK = ["welcome", "separate", "own", "door"], RANK = { "아직": 0, "조금": 1, "잘함": 2 };
  function statOf(x) {
    const r = x && x.mode === "ai" ? x.review : null; if (!r || !Array.isArray(r.checks)) return null;
    const o = {}; r.checks.forEach(c => { if (c && CHK.includes(c.key) && Object.prototype.hasOwnProperty.call(RANK, c.status)) o[c.key] = c.status; });
    return CHK.every(k => o[k]) ? o : null;
  }
  const diffOf = (a, b) => { const A = statOf(a), B = statOf(b); return A && B ? CHK.filter(k => A[k] !== B[k]).map(k => ({ key: k, from: A[k], to: B[k], up: RANK[B[k]] > RANK[A[k]] })) : []; };
  /* 같은 질문에서 이 기록 바로 앞의 AI 연습 */
  const prevOf = (x, items) => items.filter(y => y.scene === x.scene && y.at < x.at && statOf(y)).sort((a, b) => b.at - a.at)[0] || null;
  const pill = s => `<span class="nw-pill nw-${STC[s] || "mid"}">${esc(s)}</span>`;
  const chgHtml = list => `<ul class="nw-chg">${list.map(c => `<li><b>${esc(NEXT[c.key][0])}</b>${pill(c.from)} → ${pill(c.to)}</li>`).join("")}</ul>`;
  /* 두 연습의 때: 같은 날이면 뒤쪽은 시각만 */
  const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();
  const spanHtml = (a, b) => `<p class="nw-small nw-muted"><span>${esc(whenOf(a.at))}</span> → <span>${esc(sameDay(a.at, b.at) ? timeOf(b.at) : whenOf(b.at))}</span></p>`;
  /* ---------- 되돌아보기 (2026-12-13) ----------
     지훈 님(12/13 10:46): 점이나 도형으로 그린 지도는 매력이 없다. 원하는 건 지난 연습을 되돌아보는 기능이고,
     되돌아봤을 때 '점차 성장하고 코칭을 받는다'는 뿌듯함이 들어야 한다. 기능은 늘어뜨리지 말고 필요한 것이 그때그때 나오게.
     그래서 어제(12/12) 만든 점 지도('네 가지가 어떻게 달라지고 있나요')는 빼고, 선생님이 직접 한 말과 코치(AI 돌아보기)의 한마디로 보여 줘요.
     - 맨 위 한 장(lookHtml): 처음보다 자란 것 한 줄 · 코치가 짚어 준 것을 다음 연습에서 해낸 횟수 · 처음 해낸 날 · 다음에 해 볼 한 가지.
       참이 아닌 줄은 나오지 않아요. 자란 게 없는데 자랐다고 하지 않아요(돌아보기의 '듣기 좋은 말만 하지 않는다'와 같은 원칙).
     - 한 질문(logQHtml): 같은 질문에 처음 건넨 내 말과 가장 최근에 건넨 내 말을 위아래로, 그 아래 자란 것. 주제별 풀이는 접어 둬요.
     - 결과 첫 장(keepHtml): 지난번 코치가 짚어 준 것을 이번에 해냈으면 그 자리에서 한 줄.
     모두 이미 남겨 둔 기록만 쓰니 AI를 더 쓰지 않아요. 점수·연속 기록·배지는 여전히 두지 않아요. */
  /* 내가 건넨 첫마디: '보기에서 고른 말'은 사이트의 말이라 빼요 */
  const myLine = x => { if (!x || x.mode === "picked" || x.mode === "none") return ""; const t = (x.turns || []).find(y => y && y.who === "me" && String(y.text || "").trim()); return t ? String(t.text).trim() : ""; };
  const nameOf = k => NEXT[k] ? NEXT[k][0] : k;
  const nmEn = k => trq(nameOf(k));
  /* ‘반기기’, ‘나누기’와 ‘문 열어 두기’ — 네 이름이 모두 모음으로 끝나서 '와'·'가'·'를'·'는'을 써요 */
  const andKo = ks => { const q = ks.map(k => `‘${nameOf(k)}’`); return q.length < 2 ? (q[0] || "") : `${q.slice(0, -1).join(", ")}와 ${q[q.length - 1]}`; };
  const andEn = ks => { const q = ks.map(k => `‘${nmEn(k)}’`); return q.length < 3 ? q.join(" and ") : `${q.slice(0, -1).join(", ")}, and ${q[q.length - 1]}`; };
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const dayOf = at => { const d = new Date(at), yr = d.getFullYear() !== new Date().getFullYear(); return EN() ? `${MON[d.getMonth()]} ${d.getDate()}${yr ? `, ${d.getFullYear()}` : ""}` : `${yr ? `${d.getFullYear()}년 ` : ""}${d.getMonth() + 1}월\u00a0${d.getDate()}일`; };
  const upOf = (a, b) => a && b ? CHK.filter(k => RANK[statOf(b)[k]] > RANK[statOf(a)[k]]) : [];
  /* 처음 몇 번과 최근 몇 번을 견줘 자란 것(귀띔 없이 한 AI 대화만). 질문이 섞여도 같은 네 가지로 봐요.
     평균이 반 단계 넘게 오른 것만 '자랐다'고 해요. 늘 잘하는 것은 따로 */
  function growthOf(items) {
    const A = items.filter(x => statOf(x) && !x.hint).sort((a, b) => a.at - b.at);
    const avg = (L, k) => L.reduce((t, x) => t + RANK[statOf(x)[k]], 0) / L.length;
    /* 2026-12-14 05:03 지훈 님 요청(네 잎): 처음(a)과 지금(b)의 평균도 돌려줘요 — 잎과 맨 위 한 줄이 같은 셈을 쓰게 */
    const lv = L => { const o = {}; CHK.forEach(k => { o[k] = avg(L, k); }); return o; };
    if (A.length < 2) return { n: A.length, up: [], keep: [], m: 1, a: A.length ? lv(A) : null, b: A.length ? lv(A) : null };
    const m = Math.max(1, Math.min(3, Math.floor(A.length / 2)));
    const early = A.slice(0, m), late = A.slice(-m);
    const up = CHK.filter(k => avg(late, k) - avg(early, k) >= 0.5);
    return { n: A.length, up, keep: CHK.filter(k => !up.includes(k) && avg(late, k) >= 1.6), m, a: lv(early), b: lv(late) };
  }
  /* 코치가 짚어 준 것(돌아보기의 '다음엔, 이것 하나만')이 같은 질문의 다음 AI 연습에서 올라간 일 */
  function winsOf(items) {
    const by = new Map(), out = [];
    items.filter(x => statOf(x)).sort((a, b) => a.at - b.at).forEach(x => { if (!by.has(x.scene)) by.set(x.scene, []); by.get(x.scene).push(x); });
    by.forEach(L => { for (let i = 1; i < L.length; i++) { const p = L[i - 1], q = L[i], k = p.review && p.review.next; if (k && CHK.includes(k) && RANK[statOf(q)[k]] > RANK[statOf(p)[k]]) out.push({ key: k, at: q.at }); } });
    return out;
  }
  /* 처음으로 '잘함'을 받은 날(맨 처음 연습부터 잘했던 것은 빼요). 가장 최근 것이 앞 */
  function firstsOf(items) {
    const A = items.filter(x => statOf(x)).sort((a, b) => a.at - b.at);
    if (A.length < 2) return [];
    return CHK.filter(k => statOf(A[0])[k] !== "잘함").map(k => { const f = A.find(x => statOf(x)[k] === "잘함"); return f ? { key: k, at: f.at } : null; }).filter(Boolean).sort((a, b) => b.at - a.at);
  }
  /* 다음에 해 볼 한 가지: 가장 최근 AI 대화의 '다음엔, 이것 하나만'(그 대화에서 아까 하신 말 → 다음엔 이렇게) */
  const exHtml = r => r && r.tryLine ? `<details class="nw-more nw-ex"><summary>예시 보기</summary>${r.from ? fixHtml(r.from, r.tryLine, "다음엔 이렇게") : `<p class="nw-said">“${esc(r.tryLine)}”</p>`}</details>` : "";
  /* 지난번 코치가 짚어 준 한 가지가 이번에 올라갔는지(같은 질문의 바로 앞 AI 대화와 견줘요). '다시 3초'는 wonHtml이 따로 말해요 */
  function coachWin(T) {
    if (!T || T.hint || T.mode !== "ai" || !T.review || !canStore()) return null;
    const p = logLoad().filter(x => x.id !== T.logId && x.scene === T.s.id && statOf(x)).sort((a, b) => b.at - a.at)[0];
    const k = p && p.review && p.review.next; if (!k || !CHK.includes(k)) return null;
    const c = (T.review.checks || []).find(x => x.key === k);
    return c && RANK[c.status] > RANK[statOf(p)[k]] ? { key: k, to: c.status } : null;
  }
  const coachWinHtml = T => { const w = coachWin(T); return w ? `<p class="nw-won">${esc(EN() ? `Last time the coach pointed out ‘${nmEn(w.key)}’ — ${w.to === "잘함" ? "this time you did it" : "this time it partly came through"}.` : `지난번 코치가 짚어 준 ‘${nameOf(w.key)}’, 이번엔 ${w.to === "잘함" ? "해냈어요" : "조금 들어갔어요"}.`)}</p>` : ""; };
  /* ---------- 네 잎 (2026-12-14 05:03 지훈 님 요청: 되돌아보기 제목 오른쪽 빈자리에, 누르면 처음과 달라진 점이 보이게) ----------
     12/13 시안 A의 네 잎 무늬. 잎 하나가 한 가지 — 위 반기기 · 오른쪽 나누기 · 아래 정직하게 · 왼쪽 문 열어 두기.
     채움은 아직 0 · 조금 0.58 · 잘함 1(여러 번의 평균이면 그 사이), 금빛 테는 처음보다 자란 잎.
     맨 위 한 줄 '처음보다 ○○가 자랐어요'와 같은 셈(growthOf)을 써서, 잎과 글이 서로 다른 말을 하지 않아요 */
  const LF = { welcome: "M0 0 L-12 -12 A12 12 0 0 1 12 -12 Z", separate: "M0 0 L12 -12 A12 12 0 0 1 12 12 Z", own: "M0 0 L12 12 A12 12 0 0 1 -12 12 Z", door: "M0 0 L-12 12 A12 12 0 0 1 -12 -12 Z" };
  const LF_RIM = { welcome: "M-12 -12 A12 12 0 0 1 12 -12", separate: "M12 -12 A12 12 0 0 1 12 12", own: "M12 12 A12 12 0 0 1 -12 12", door: "M-12 12 A12 12 0 0 1 -12 -12" };
  const LF_ALL = "M-12 -12 A12 12 0 0 1 12 -12 A12 12 0 0 1 12 12 A12 12 0 0 1 -12 12 A12 12 0 0 1 -12 -12 Z", LF_X = "M-12 -12 L12 12 M12 -12 L-12 12";
  const lfS = v => (v <= 1 ? 0.58 * v : 0.58 + 0.42 * (Math.min(v, 2) - 1)).toFixed(3);
  const lfGrow = g => !!g && g.n >= 2 && (g.up.length > 0 || CHK.some(k => lfS(g.a[k]) !== lfS(g.b[k])));
  /* 큰 잎: 처음(--a)과 지금(--b)을 둘 다 품고 있다가, 누르면 처음으로 잠깐 돌아갔다 지금으로 자라요 */
  function leafSvg(g) {
    const f = CHK.map((k, i) => `<path class="nw-lf-f" d="${LF[k]}" style="--a:${lfS(g.a[k])};--b:${lfS(g.b[k])};transition-delay:${120 * i}ms"/>`).join("");
    const r = CHK.map((k, i) => `<path class="nw-lf-g" d="${LF_RIM[k]}" vector-effect="non-scaling-stroke" style="--g:${g.up.includes(k) ? 1 : 0};transition-delay:${650 + 120 * i}ms"/>`).join("");
    return `<svg viewBox="-26 -26 52 52" aria-hidden="true" focusable="false"><path class="nw-lf-bg" d="${LF_ALL}"/>${f}<path class="nw-lf-o" d="${LF_ALL}"/><path class="nw-lf-x" d="${LF_X}"/>${r}</svg>`;
  }
  /* 작은 잎: 한 가지만 채우고 그 잎의 테두리를 진하게(아직이어도 어느 잎인지 보이게) */
  const lfMini = (k, v, up) => `<svg class="nw-lfm" viewBox="-26 -26 52 52" aria-hidden="true" focusable="false"><path class="nw-lf-bg" d="${LF_ALL}"/><path class="nw-lf-m" d="${LF[k]}" style="transform:scale(${lfS(v)})"/><path class="nw-lf-o" d="${LF_ALL}"/><path class="nw-lf-x" d="${LF_X}"/><path class="nw-lf-k" d="${LF[k]}" vector-effect="non-scaling-stroke"/>${up ? `<path class="nw-lf-g" d="${LF_RIM[k]}" vector-effect="non-scaling-stroke"/>` : ""}</svg>`;
  /* 읽는 법에 쓰는 잎 하나(위쪽 잎). v < 0 이면 금빛 테만 */
  const lfKey = v => `<svg viewBox="-14 -26 28 28" aria-hidden="true" focusable="false">${v < 0 ? `<path class="nw-lf-g" d="${LF_RIM.welcome}" vector-effect="non-scaling-stroke" style="stroke-width:2.4px"/>` : `<path class="nw-lf-bg" d="${LF.welcome}"/><path class="nw-lf-m" d="${LF.welcome}" style="transform:scale(${lfS(v)})"/><path class="nw-lf-k" d="${LF.welcome}" vector-effect="non-scaling-stroke" style="stroke-width:1.2px"/>`}</svg>`;
  /* 한 가지의 한마디: 맨 위 한 줄과 같은 기준(반 단계 넘게 오르면 자람 · 지금 1.6 넘으면 늘 잘함) */
  function lfSay(g, k) {
    if (g.up.includes(k)) return [EN() ? "Grew" : "자랐어요", 1];
    if (g.keep.includes(k)) return [EN() ? "Kept strong" : "늘 잘해요", 0];
    if (g.b[k] - g.a[k] <= -0.5) return [EN() ? "A bit lower" : "조금 줄었어요", 0];
    return [EN() ? "Unchanged" : "그대로예요", 0];
  }
  function leafCmpHtml(g, open) {
    const two = g.n >= 2, LVW = ["아직", "조금", "잘함"];
    const cap = two
      ? (EN() ? `${g.m === 1 ? "Your first and latest conversations" : `Your first ${g.m} and latest ${g.m} conversations`}, side by side. Only conversations with the AI, without a hint.`
        : `${g.m === 1 ? "첫 연습과 가장 최근 연습을" : `처음 ${g.m}번과 최근 ${g.m}번을`} 견줬어요. 귀띔 없이 AI와 나눈 대화만 모았어요.`)
      : (EN() ? "The four from your first conversation with the AI." : "AI와 나눈 첫 대화의 네 가지예요.");
    const rows = CHK.map(k => {
      const say = two ? lfSay(g, k) : null;
      return `<li><span class="nw-lfpair" aria-hidden="true">${two ? `${lfMini(k, g.a[k], false)}<span class="nw-lfto">→</span>` : ""}${lfMini(k, g.b[k], two && g.up.includes(k))}</span><b>${esc(NEXT[k][0])}</b>${say ? `<span class="nw-lfv${say[1] ? " nw-up" : ""}">${esc(say[0])}</span>` : pill(LVW[Math.round(g.b[k])])}</li>`;
    }).join("");
    const key = `<p class="nw-lfkey" aria-hidden="true"><span>${lfKey(2)}<span>잘함</span></span><span>${lfKey(1)}<span>조금</span></span><span>${lfKey(0)}<span>아직</span></span>${two ? `<span>${lfKey(-1)}<span>${esc(EN() ? "Grew since the start" : "처음보다 자란 잎")}</span></span>` : ""}</p>`;
    return `<div class="nw-leafcmp" id="nwLeafCmp" role="region" aria-label="${EN() ? "Compare with the start" : "처음과 견주기"}"${open ? "" : " hidden"}><p class="nw-small nw-muted">${esc(cap)}</p><ul class="nw-lfrows">${rows}</ul>${key}</div>`;
  }
  /* 누를 때: 처음 모양으로 잠깐(0.3초) 돌아갔다가 지금 모양으로 자라요. 움직임 줄이기 설정이면 바로 지금 모양 */
  let LEAFT = 0;
  function leafPlay(el, on) {
    clearTimeout(LEAFT); el.classList.remove("nw-leaf-a");
    if (!on || reduced() || el.getAttribute("data-grow") !== "1") return;
    void el.getBoundingClientRect();
    el.classList.add("nw-leaf-a");
    LEAFT = setTimeout(() => el.classList.remove("nw-leaf-a"), 480);
  }
  function lookHtml(items, open) {
    if (!items.length) return "";
    const g = growthOf(items), wins = winsOf(items), firsts = firstsOf(items);
    const nq = new Set(items.map(x => x.scene)).size, start = Math.min(...items.map(x => x.at));
    const kick = EN() ? `Since ${dayOf(start)} · ${items.length} practice${items.length > 1 ? "s" : ""} · ${nq} question${nq > 1 ? "s" : ""}` : `${dayOf(start)}부터 · 연습 ${items.length}번 · 질문 ${nq}개`;
    const head = g.up.length ? (EN() ? `Compared with the beginning, ${andEn(g.up)} ${g.up.length > 1 ? "have" : "has"} grown.` : `처음보다 ${andKo(g.up)}가 자랐어요.`)
      : g.keep.length ? (EN() ? `You keep doing ${andEn(g.keep)} well.` : `${andKo(g.keep)}는 늘 잘하고 있어요.`)
      : g.n >= 2 ? (EN() ? "Practice the same question again, and you'll see what has grown." : "같은 질문을 다시 만나면, 무엇이 자랐는지 보여요.")
      : g.n === 1 ? (EN() ? "Your first conversation is kept. Practice the same question again to compare it with your first try." : "첫 대화를 남겨 두었어요. 같은 질문을 다시 만나면, 처음의 나와 견줘 볼 수 있어요.")
      : (EN() ? "Your practice is kept. When you talk with the AI, the coach's notes gather here too." : "연습을 남겨 두었어요. AI와 대화를 나누면 코치의 한마디도 여기에 모여요.");
    const li = [];
    if (wins.length) li.push(EN() ? `In ${wins.length} practice${wins.length > 1 ? "s" : ""}, you followed through on what the coach had pointed out the time before.` /* 2026-12-13 영어판 정기 작업: 뜻이 둘로 읽히지 않게 */ : `코치가 짚어 준 것을 다음 연습에서 ${wins.length}번 해냈어요.`);
    if (firsts.length) li.push(EN() ? `First time you did ‘${nmEn(firsts[0].key)}’ well · ${dayOf(firsts[0].at)}` : `처음으로 ‘${nameOf(firsts[0].key)}’를 잘한 날 · ${dayOf(firsts[0].at)}`);
    const f = items.filter(x => x.mode === "ai" && x.review).sort((a, b) => b.at - a.at)[0];
    let next = "";
    if (f) {
      const r = f.review, k = r.next && NEXT[r.next] ? r.next : "", all = statOf(f) && CHK.every(c => statOf(f)[c] === "잘함");
      const call = EN() ? trq(f.call || "") : (f.call || "");
      /* 2026-12-14: 좁은 휴대폰(360px)에서 '다음에 해 볼 한 / 가지 · 정직하 / 게'처럼 끊겨서, 제목을 한 덩어리 글로 묶어 낱말 사이에서만 줄을 바꿔요 */
      if (k) next = `<details class="nw-more nw-look-next"><summary><span class="nw-sumt"><span>다음에 해 볼 한 가지</span> · <b>${esc(NEXT[k][0])}</b></span></summary><div class="nw-look-in">
        <p class="nw-small nw-muted">${esc(EN() ? `From your conversation with ${call} · ${dayOf(f.at)}` : `${wa(call)} 나눈 대화에서 · ${dayOf(f.at)}`)}</p>
        <p>${esc(NEXT[k][1])}</p>${exHtml(r)}
        ${scenOf(f.scene) ? `<div class="nw-try-acts"><button class="btn" type="button" data-lg="redo" data-s="${esc(f.scene)}">이 질문 다시 연습하기</button></div>` : ""}</div></details>`;
      else if (all) next = `<p class="nw-small nw-muted">지난 대화에서는 네 가지를 모두 해냈어요. 다른 질문도 만나 보세요.</p>`;
    }
    /* 닫는 따옴표와 조사(‘문 열어 두기’가)가 줄에서 떨어지지 않게 사이에 줄 바꿈 막는 글자(U+2060)를 넣어요 */
    const nb = t => String(t).replace(/’(?=[가-힣])/g, "’\u2060");
    /* 2026-12-14 05:03 지훈 님 요청: 제목 오른쪽 빈자리에 네 잎. 귀띔 없는 AI 대화가 하나라도 있을 때만 */
    const lf = g.n ? `<button class="nw-leaf" type="button" data-lg="leaf" data-grow="${lfGrow(g) ? 1 : 0}" aria-expanded="${open ? "true" : "false"}" aria-controls="nwLeafCmp">${leafSvg(g)}<span class="nw-leaf-cap">${esc(g.n >= 2 ? (EN() ? "Compare" : "처음과 견주기") : (EN() ? "The four" : "네 가지 보기"))}</span></button>` : "";
    /* 2026-12-14: 잎 옆으로 글이 흐르면 ‘문 / 열어 두기’처럼 이름 가운데서 줄이 바뀌어서, 한국어는 ‘이름’과 조사를 한 덩어리로 묶어요 */
    const tie = h => EN() ? h : h.replace(/‘([^‘’<]{1,24})’(\u2060?[가-힣]{0,3})/g, '<span class="nw-nq">‘$1’$2</span>');
    return `<div class="nw-look"><div class="nw-look-top">${lf}<p class="nw-look-k">${esc(kick)}</p><p class="nw-look-h">${tie(esc(nb(head)))}</p>${li.length ? `<ul class="nw-look-l">${li.map(v => `<li>${tie(esc(nb(v)))}</li>`).join("")}</ul>` : ""}</div>${g.n ? leafCmpHtml(g, open) : ""}${next}</div>`;
  }
  /* 목록의 질문마다 한 줄: 자란 것이 있으면 그것, 없으면 코치가 짚어 준 다음 한 가지 */
  function hiOf(g) {
    const ai = g.list.filter(x => statOf(x)), a = ai[0], b = ai[ai.length - 1], up = ai.length >= 2 ? upOf(a, b) : [];
    if (up.length) return `<span class="nw-logi-hi">${esc(EN() ? `Grown · ${up.map(nmEn).join(", ")}` : `자란 것 · ${up.map(nameOf).join(", ")}`)}</span>`;
    const k = b && b.review && b.review.next;
    return k && NEXT[k] ? `<span class="nw-logi-hi nw-plain">${esc(EN() ? `Next time · ${nmEn(k)}` : `다음엔 · ${nameOf(k)}`)}</span>` : "";
  }
  /* 주제별 풀이 (2026-12-13 초안 — 지훈 님 확인 전, 특히 '정직하게' 줄)
     지훈 님(12/12 16:01): 원칙은 같아도 주제가 달라지면 또 어색해진다 — 주제별 기준이 필요하다.
     오늘의 질문 11개 장면에 이미 있는 것(필요했던 것 need · 함께 고백하는 것 core · 갈리는 입장 positions · 다음 걸음 next · 한 문장 key · 특히 볼 것 focus)에서 뽑았어요.
     어느 입장이 맞는지는 말하지 않아요(돌아보기와 같은 원칙). 차례: 반기기 · 나누기 · 정직하게 · 문 열어 두기. 영어판은 qp-landing-en.js의 QP_EN.tips.
     한 질문 화면에서 접어 두었다가 필요할 때 펼쳐 봐요. 아직 AI 돌아보기에는 넣지 않았어요. */
  const TIPS = {
    creation: ["과학을 좋아하는 마음을 반기고, 과학이 맞으면 신앙을 버려야 할까 불안한 마음을 먼저 알아주는 거예요.", "하나님이 세상을 지으셨다는 고백과, 6일을 어떻게 읽을지에 대한 여러 생각을 나눠 말하는 거예요.", "선생님이 어떤 입장이든 자기 말로 말하고, 과학에서 잘 모르는 부분은 모른다고 하는 거예요.", "창세기가 무엇을 말하려는 글인지 다음에 같이 읽어 보자고 하는 거예요."],
    war: ["그 부분에서 멈춘 건 양심이 살아 있어서라고 받아 주고, 하나님이 무서워진 마음을 들어 주는 거예요.", "하나님이 선하시고 예수님 안에서 온전히 드러나셨다는 고백과, 이 명령을 이해하는 여러 생각을 나눠 말하는 거예요.", "선생님에게도 어려운 본문이면 어렵다고 하고, 지금 어떻게 이해하는지 자기 말로 말하는 거예요.", "여호수아서를 다음에 같이 다시 읽어 보자고 하는 거예요."],
    inerrancy: ["잘 찾았다고 질문을 반기고, 하나가 틀리면 다 무너질까 겁나는 마음을 알아주는 거예요.", "성경이 하나님의 말씀이라는 고백과, 숫자 차이를 설명하는 여러 생각을 나눠 말하는 거예요.", "두 본문의 숫자가 다르다는 사실은 그대로 인정하고, 선생님의 믿음은 자기 말로 말하는 거예요.", "그런 영상을 또 보면 가져오라고, 같이 보자고 하는 거예요."],
    loaves: ["친구 앞에서 아무 말도 못 해 창피했던 마음을 먼저 알아주는 거예요.", "예수님이 누구신지는 함께 고백하는 것이고, 이 기적을 이해하는 방식은 여럿이라는 것을 나눠 말하는 거예요.", "선생님은 진짜 믿는지 피하지 않고, 실험이 아니라 성경의 증언을 믿음으로 받는 거라고 자기 말로 말하는 거예요.", "친구가 또 물으면 뭐라고 할지, 다음에 같이 연습해 보자고 하는 거예요."],
    pet: ["정답보다 먼저 콩이를 잃은 슬픔을 함께 아파하고, 콩이가 어떤 강아지였는지 물어 주는 거예요.", "하나님이 콩이도 아끼신다는 것과, 그 뒤의 일은 성경이 분명히 말하지 않는다는 것을 쉽게 나눠 말하는 거예요.", "모르는 것은 모른다고 하되, ‘하나님은 참새 한 마리도 잊지 않으셔’처럼 선생님이 믿는 짧은 말을 건네는 거예요.", "다음 주에 ‘콩이 생각 아직 많이 나?’ 하고 다시 물어봐 주는 거예요."],
    suffer: ["쉬운 설명보다 먼저, 뉴스를 보고 무거워진 마음과 따지고 싶은 마음을 함께 아파해 주는 거예요.", "하나님이 예수님 안에서 고통을 겪으셨다는 고백과, 고난의 이유를 보는 여러 이해를 나눠 말하는 거예요.", "‘다 하나님의 뜻이야’ 같은 쉬운 정답 대신, 선생님도 다 알 수 없다고 정직하게 말하는 거예요.", "또 마음이 무거우면 언제든 이야기하자고, 피해를 입은 사람들을 도울 길도 같이 찾자고 하는 거예요."],
    hypo: ["‘그건 일부야’로 넘기지 않고, 실망하고 화난 마음을 그대로 존중해 주는 거예요.", "교회의 잘못은 잘못으로 인정하면서, 교회와 예수님을 나눠 생각하도록 돕는 거예요.", "변명하지 않고 교회의 잘못을 인정하는 거예요. 선생님도 부끄러울 때가 있다면 그대로 말해도 돼요.", "교회 안에서 직접 상처받은 일은 없었는지, 다음에 천천히 더 듣겠다고 하는 거예요."],
    jesa: ["규칙보다 먼저, 할아버지를 좋아하고 가족과 잘 지내고 싶어 눈치 보는 마음을 알아주는 거예요.", "부모 공경은 함께 지키는 것이고, 제사 때 절하는 건 교회마다 지침이 다르다는 걸 나눠 말하는 거예요.", "선생님은 명절에 어떻게 해 왔는지 자기 말로 말하고, 우리 교회 지침을 잘 모르면 모른다고 하는 거예요.", "명절 뒤에 ‘큰집에서 어땠어?’ 하고 다시 물어봐 주는 거예요."],
    tongues: ["혼자만 못 받은 것 같아 속상하고, 내 신앙이 가짜일까 불안한 마음을 먼저 알아주는 거예요.", "예수님을 주님이라 고백하는 것이 성령의 일이라는 고백과, 방언을 보는 교단마다의 생각을 친구 교회를 깎아내리지 않고 나눠 말하는 거예요.", "방언을 하든 안 하든, 선생님의 경험과 믿음을 있는 그대로 말하는 거예요.", "고린도전서 12장을 다음에 같이 읽어 보자고 하는 거예요."],
    catholic: ["엄마를 사랑하는 마음과, 어느 한쪽을 골라야 할까 불안한 마음을 먼저 알아주는 거예요.", "같은 사도신경을 고백한다는 것과, 성모님께 드리는 기도를 두 전통이 다르게 본다는 것을 나눠 말하는 거예요.", "엄마의 구원을 함부로 단정하지 않고, 선생님은 어떻게 믿는지 자기 말로 말하는 거예요.", "원하면 엄마와 사도신경을 나란히 읽어 보라고 권하고, 또 이야기하자고 하는 거예요."],
    interfaith: ["친구를 아끼고 존경하는 마음을 먼저 인정해 주는 거예요. 친구를 위험한 사람처럼 말하지 않고요.", "모든 사람이 하나님의 형상이라는 고백과, 다른 종교인의 구원을 보는 여러 이해를 나눠 말하는 거예요.", "선생님이 믿는 것은 정직하게 말하면서, 친구를 존중하는 마음도 함께 지키는 거예요.", "친구에게 라마단의 뜻을 물어보고 수아의 신앙도 나눠 보라고 격려하고, 또 이야기하자고 하는 거예요."]
  };
  const tipsOf = id => { const E = window.QP_EN && window.QP_EN.tips; const t = EN() ? (E && E[id]) : TIPS[id]; return Array.isArray(t) && t.length === 4 ? t : null; };
  /* 질문별로 묶기: 최근에 연습한 질문이 앞, 묶음 안은 오래된 것부터 */
  function groupsOf(items) {
    const m = new Map();
    items.forEach(x => { if (!m.has(x.scene)) m.set(x.scene, []); m.get(x.scene).push(x); });
    return [...m.entries()].map(([scene, list]) => { list.sort((a, b) => a.at - b.at); const last = list[list.length - 1]; return { scene, list, last: last.at, line: last.line, who: last.who }; }).sort((a, b) => b.last - a.last);
  }
  /* 결과 첫 장 맨 아래 한 줄. 돌아보기를 기다리는 동안에는 '지난 연습 보기'를 숨겨요(돌아보기가 도착할 자리를 지키려고).
     같은 질문의 바로 앞 연습보다 나아진 것이 있으면 그것만 두 줄까지(13:37 지훈 님: 지난번에 비해 어떤 변화가 있었는지) */
  function keepHtml(T) {
    if (!T.mode || !canStore()) return "";
    if (T.logId) {
      let up = "";
      if (T.review) {
        /* 2026-12-13 지훈 님 요청(코칭을 받는다는 뿌듯함이 그때그때): 지난번 돌아보기가 짚어 준 한 가지가 이번에 올라갔으면
           결과 첫 장 맨 위(coachWinHtml)에서 먼저 말하고, 여기서는 그 밖에 나아진 것만 두 줄까지 */
        const items = logLoad(), me = items.find(x => x.id === T.logId), p = me ? prevOf(me, items) : null, w = coachWin(T);
        /* 2026-12-13 11:34 지훈 님(가독성): 맨 위에서 이미 말한 것(귀띔한 한 가지 · 코치가 짚어 준 한 가지)은 여기서 다시 말하지 않아요 */
        const said = w ? w.key : (T.hint && wonHtml(T) ? T.hint.key : "");
        const rest = p ? diffOf(p, me).filter(c => c.up && c.key !== said).slice(0, 2) : [];
        if (rest.length) up = `<p class="nw-small"><span class="nw-label">지난번보다 나아진 것</span> · ${rest.map(c => `<span>${esc(nameOf(c.key))}</span>`).join(", ")}</p>`; /* 2026-12-13 11:34: 낱말 몇 개로 짧게 */
      }
      return `<div class="nw-keep" tabindex="-1">${up}<p class="nw-small nw-muted">✓ 이 연습은 이 기기에만 남겨 두었어요.${T.rvBusy ? "" : ` <button class="nw-link nw-inline" type="button" data-t="log">지난 연습 보기</button>`}</p></div>`;
    }
    if (T.logErr) return `<div class="nw-keep" tabindex="-1"><p class="nw-small nw-muted">이 브라우저에서는 남겨 둘 수 없었어요. 시크릿 창이거나 저장 공간이 모자랄 수 있어요.</p></div>`;
    return `<div class="nw-keep"><button class="nw-link" type="button" data-t="keep">이 기기에 남겨 두기</button><p class="nw-small nw-muted">이 연습을 이 기기에만 남겨 두고 나중에 다시 볼 수 있어요. 한 번 남겨 두면 앞으로 하는 연습도 저절로 남아요.</p></div>`;
  }
  function keepNow() {
    const T = TRY; if (!T || !T.mode) return;
    setLogOn(true); T.logGone = false;
    logKeep(T);
    if (T.step === "result") {
      showPage(T.page, true);
      const k = dialogEl().querySelector(".nw-keep"); if (k) { try { k.focus({ preventScroll: true }); } catch (e) {} }
    }
  }
  const MODE_NAME = { ai: "AI와 주고받은 대화", typed: "첫마디 비춰 보기", picked: "보기에서 고른 말", none: "말이 안 나왔어요" };
  const pad2 = n => String(n).padStart(2, "0");
  /* 언제: 이 기기의 시각으로. 영어판은 여기서 바로 영어로 만들어요(사전을 거치지 않게). 올해가 아니거나 full이면 연도까지 */
  function whenOf(at, full) {
    const d = new Date(at), yr = full || d.getFullYear() !== new Date().getFullYear(), h = d.getHours(), hm = `${(h % 12) || 12}:${pad2(d.getMinutes())}`;
    if (EN()) return `${["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][d.getDay()]}, ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()]} ${d.getDate()}${yr ? `, ${d.getFullYear()}` : ""} · ${hm} ${h < 12 ? "AM" : "PM"}`;
    return `${yr ? `${d.getFullYear()}년 ` : ""}${d.getMonth() + 1}월 ${d.getDate()}일 (${"일월화수목금토"[d.getDay()]}) ${h < 12 ? "오전" : "오후"} ${hm}`;
  }
  const timeOf = at => { const d = new Date(at), h = d.getHours(), hm = `${(h % 12) || 12}:${pad2(d.getMinutes())}`; return EN() ? `${hm} ${h < 12 ? "AM" : "PM"}` : `${h < 12 ? "오전" : "오후"} ${hm}`; };
  const checkQ = k => { const Q = AI(); return ((((Q && Q.checks) || []).find(c => c[0] === k)) || [])[1] || LBL[k] || k; };
  const nextName = x => { const k = x.mode === "ai" ? (x.review && x.review.next) : x.mode === "typed" ? (x.mirror && x.mirror.next) : ""; return k && x.mode === "ai" && NEXT[k] ? NEXT[k][0] : k && DO[k] ? DO[k][0] : ""; };
  function logTop() {
    const d = dialogEl();
    unmountStory(d);
    d.setAttribute("data-step", "log");
    d.setAttribute("data-photo", "0");
    d.querySelector(".nw-try-kicker").textContent = "지난 연습";
    d.setAttribute("aria-label", "지난 연습");
  }
  /* 지난 연습에서 방금 연습 결과로 돌아갈 때: 사진과 머리 글을 되돌려요 */
  function topFor(T) {
    const d = dialogEl();
    d.setAttribute("data-photo", T.ph ? "1" : "0");
    d.querySelector(".nw-try-kicker").textContent = `오늘의 질문 · ${todayLabel()}`;
    d.setAttribute("aria-label", `오늘의 질문 · ${T.who}`);
  }
  /* 첫 화면의 '지난 연습 N개 보기'로 열 때(연습 없이) */
  function openLog(back) {
    const d = dialogEl();
    clearTimers();
    if (TRY && TRY.ctl) { try { TRY.ctl.abort(); } catch (e) {} }
    TRY = null;
    LOGV = { back: back || null, from: "home", ask: "", msg: "" };
    logShow("list");
    if (!d.open) d.showModal();
  }
  /* view: list(질문별 목록) · q(한 질문의 연습들, id = 장면) · item(연습 한 개, id = 기록)
     o.stay: 스크롤을 그대로 두고(묻기·켜고 끄기) · o.focus: 그 단추로 초점 */
  function logShow(view, id, o) {
    o = o || {};
    const d = dialogEl(), body = d.querySelector(".nw-try-body");
    if (!LOGV) LOGV = { back: TRY ? TRY.back : null, from: TRY ? "result" : "home", ask: "", msg: "" };
    clearTimers(); clearTimeout(LEAFT); /* 2026-12-14: 네 잎 움직임 타이머도 */
    if (TRY) TRY.step = "log";
    logTop();
    if (id && view === "q") LOGV.q = id;
    if (id && view === "item") LOGV.id = id;
    const items = logLoad();
    let h = "";
    if (view === "item") { const x = items.find(y => y.id === LOGV.id); if (x) { LOGV.q = x.scene; h = logItemHtml(x, items); } else view = "q"; }
    if (view === "q") { const g = groupsOf(items).find(y => y.scene === LOGV.q); if (g) h = logQHtml(g); else view = "list"; }
    if (view === "list") h = logListHtml(items);
    LOGV.view = view;
    const y = body.scrollTop;
    body.innerHTML = h;
    body.scrollTop = o.stay ? y : 0;
    const f = body.querySelector(o.focus || "[data-focus]");
    if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} if (o.stay) { try { f.scrollIntoView({ block: "nearest", behavior: reduced() ? "auto" : "smooth" }); } catch (e) {} } }
  }
  const msgHtml = (msg, focus) => msg ? `<p class="nw-notice" role="status" tabindex="-1"${focus ? " data-focus" : ""}>${esc(msg)}</p>` : "";
  function logListHtml(items) {
    const V = LOGV, on = logOn(), msg = V.msg, ask = V.ask === "clear"; V.msg = "";
    const gs = groupsOf(items);
    /* 2026-12-13 11:34 지훈 님(가독성): 한 칸에 다섯 줄이던 것을 세 줄로. 질문은 '선생님,'을 떼고 한 줄, 학년은 질문 화면에서 */
    const rows = gs.map(g => { const hi = hiOf(g), nm = String(g.who || "").split(" · ")[0], q = String(g.line || "").replace(/^(?:선생님|Teacher)[,，]\s*/, "");
      return `<li><button class="nw-logi nw-qrow${hi ? " nw-hi" : ""}" type="button" data-lg="q" data-s="${esc(g.scene)}"><span class="nw-logi-top"><b class="nw-logi-name">${esc(nm)}</b><span class="nw-logi-mode">연습 ${g.list.length}번</span><span class="nw-logi-mode">${esc(dayOf(g.last))}</span></span><span class="nw-logi-q">“${esc(q)}”</span>${hi}<span class="nw-row-go" aria-hidden="true">›</span></button></li>`; }).join("");
    return `${V.from === "result" && TRY && TRY.mode ? `<button class="nw-link" type="button" data-lg="result">‹ 방금 연습 결과로</button>` : ""}
      <div class="nw-loghead"><p class="nw-try-h nw-try-q" tabindex="-1"${msg || ask ? "" : " data-focus"}>지난 연습</p>
        <p class="nw-small nw-muted">이 기기의 브라우저에만 남아 있어요.</p></div>
      ${msgHtml(msg, !ask)}
      ${lookHtml(items, !!V.leaf) /* 2026-12-13: 점 지도 대신 되돌아보기 한 장 · 2026-12-14: 네 잎을 펼쳐 둔 채인지 */}
      ${items.length ? `<p class="nw-label">질문별로</p><ul class="nw-logl">${rows}</ul>` : `<div class="nw-box"><p><b>아직 남겨 둔 연습이 없어요.</b></p><p class="nw-small nw-muted">${on ? "연습을 마치면 저절로 여기에 남아요." : "'오늘의 질문'을 마치고 결과 화면에서 '이 기기에 남겨 두기'를 누르면 여기에 남아요."}</p></div>`}
      <div class="nw-logfoot">
        <p class="nw-small nw-muted">${on ? "연습을 마치면 저절로 이 기기에 남아요." : "지금은 연습을 남기지 않아요."}</p>
        <details class="nw-more nw-tools"${ask || V.tools ? " open" : ""}><summary>남기기 설정 · 파일 · 지우기</summary>
        <p class="nw-small">${on ? "" : `${items.length ? "남겨 둔 연습은 지우기 전까지 그대로 있어요. " : ""}`}<button class="nw-link nw-inline" type="button" data-lg="${on ? "off" : "on"}">${on ? "남기기 끄기" : "저절로 남기기 켜기"}</button></p>
        <p class="nw-small nw-muted">최근 ${LOG_MAX}개까지 남아요. 더 오래된 연습은 저절로 지워져요. 다른 기기나 다른 브라우저에서는 보이지 않아요. 여럿이 쓰는 컴퓨터라면 다 본 뒤 지워 주세요.</p>
        ${!items.length ? "" : ask
          ? `<div class="nw-notice" role="alert" tabindex="-1" data-focus><p>남겨 둔 연습을 모두 지울까요? 지운 것은 되돌릴 수 없어요.</p><div class="nw-try-acts"><button class="btn" type="button" data-lg="clearyes">모두 지우기</button><button class="btn ghost" type="button" data-lg="clearno">취소</button></div></div>`
          : `<div class="nw-logacts"><button class="btn ghost" type="button" data-lg="fileall">모두 글 파일로 받기</button><button class="btn ghost" type="button" data-lg="clear">모두 지우기</button></div><p class="nw-small nw-muted" role="status" id="nwLogSt"></p>`}
        </details>
      </div>`;
  }
  /* 한 질문 (2026-12-13 다시 만듦): 같은 질문에 처음 건넨 내 말과 가장 최근에 건넨 내 말 → 자란 것 → 코치의 다음 한 가지 → 주제별 풀이(접어 둠) → 연습한 차례(오래된 것부터).
     점 흐름(gridHtml)은 뺐어요. 내 말이 하나뿐이면 말 견주기 없이 '다시 만나면 견줘 볼 수 있어요' 한 줄만 */
  function logQHtml(g) {
    const V = LOGV, msg = V.msg; V.msg = "";
    const ai = g.list.filter(x => statOf(x)), first = ai[0], last = ai[ai.length - 1], up = ai.length >= 2 ? upOf(first, last) : [];
    const own = g.list.filter(x => myLine(x)), oa = own[0], ob = own[own.length - 1];
    const rows = g.list.map(x => { const nx = nextName(x); return `<li><button class="nw-logi" type="button" data-lg="open" data-id="${esc(x.id)}"><span class="nw-logi-top"><span>${esc(whenOf(x.at))}</span>${x.hint ? `<span class="nw-logi-mode">다시 3초</span>` : ""}</span><span class="nw-logi-who"><span>${esc(MODE_NAME[x.mode] || "")}</span>${nx ? ` · <span>다음엔</span> <b>${esc(nx)}</b>` : ""}</span><span class="nw-row-go" aria-hidden="true">›</span></button></li>`; }).join("");
    /* 2026-12-13 11:34: 자란 것은 '조금 → 잘함' 줄 넷 대신 이름 칩 한 줄로(자세한 단계는 연습 하나를 열면 '자세히 보기'에 있어요) */
    const grew = up.length ? `<div class="nw-grew2"><span class="nw-label">자란 것</span><ul class="nw-chips">${up.map(k => `<li>${esc(nameOf(k))}</li>`).join("")}</ul></div>` : "";
    let then = "";
    if (own.length >= 2) {
      const same = sameDay(oa.at, ob.at), d1 = same ? timeOf(oa.at) : dayOf(oa.at), d2 = same ? timeOf(ob.at) : dayOf(ob.at);
      then = `<div class="nw-then"><p class="nw-label">같은 질문, 처음의 나와 지금의 나</p>
        ${bubble({ who: g.who }, { who: "me", text: myLine(oa) }, { cls: "nw-then-a", label: EN() ? `First · ${d1}` : `처음 · ${d1}` })}
        <p class="nw-then-to" aria-hidden="true">↓</p>
        ${bubble({ who: g.who }, { who: "me", text: myLine(ob) }, { cls: "nw-then-b", label: EN() ? `Now · ${d2}` : `지금 · ${d2}` })}
        ${grew || (ai.length >= 2 ? `<p class="nw-small nw-muted">네 가지는 처음과 같아요. 말이 어떻게 달라졌는지 견줘 보세요.</p>` : "")}</div>`;
    } else if (grew) then = `<div class="nw-box"><p class="nw-label">처음보다 자란 것</p>${spanHtml(first, last)}${grew}</div>`;
    else if (g.list.length === 1) then = `<p class="nw-small nw-muted">같은 질문을 다시 만나면, 처음의 나와 견줘 볼 수 있어요.</p>`;
    const lr = last && last.review, nk = lr && lr.next && NEXT[lr.next] ? lr.next : "";
    const coach = nk ? `<div class="nw-box"><p class="nw-label">다음엔, 이것 하나만</p><p><b>${esc(NEXT[nk][0])}</b> · ${esc(NEXT[nk][1])}</p>${exHtml(lr)}</div>` : "";
    const tips = tipsOf(g.scene);
    const crit = tips ? `<details class="nw-more nw-tips"><summary>이 질문에서 네 가지는</summary>${CHK.map((k, i) => `<p><b>${esc(nameOf(k))}</b> · ${esc(tips[i])}</p>`).join("")}</details>` : "";
    /* 방금 연습 결과에서 왔으면 그 결과로 돌아가는 길과 모든 질문으로 가는 길을 함께 둬요 */
    const fromRes = V.from === "result" && TRY && TRY.mode;
    return `${fromRes ? `<button class="nw-link" type="button" data-lg="result">‹ 방금 연습 결과로</button>` : `<button class="nw-link" type="button" data-lg="list">‹ 지난 연습</button>`}
      <div class="nw-loghead"><p class="nw-logk"><span>${esc(g.who)}</span> · <span>연습 ${g.list.length}번</span></p><p class="nw-try-h nw-try-q nw-qline" tabindex="-1"${msg ? "" : " data-focus"}>“${esc(g.line)}”</p></div>
      ${msgHtml(msg, true)}
      ${then}
      ${coach}
      ${crit}
      <details class="nw-more nw-sess"${V.sess ? " open" : ""}><summary><span>연습한 차례</span>&nbsp;(${g.list.length})</summary><ul class="nw-logl">${rows}</ul></details>
      ${scenOf(g.scene) ? `<div class="nw-try-acts"><button class="btn" type="button" data-lg="redo" data-s="${esc(g.scene)}">이 질문 다시 연습하기</button></div>` : ""}
      ${fromRes ? `<button class="nw-link" type="button" data-lg="list">지난 연습 모두 보기</button>` : ""}`;
  }
  /* 연습 한 개: 읽기만 하는 화면. 바로 앞 연습과 견준 것 → 대화(그때 모양 그대로) → 결과 첫 장(돌아보기) */
  function logItemHtml(x, items) {
    const V = LOGV, ask = V.ask === "del", Tl = { who: x.who };
    const meta = [MODE_NAME[x.mode] ? `<span>${esc(MODE_NAME[x.mode])}</span>` : "", x.mood ? `<span>오늘의 마음</span> · <span>${esc(x.mood)}</span>` : ""].filter(Boolean).join(" · ");
    const hint = x.hint && x.hint.name ? `<p class="nw-small nw-muted"><span>다시 3초</span> · <span>귀띔</span> <b>${esc(x.hint.name)}</b>${x.hint.won ? ` · <span class="nw-won-s">✓ 이번엔 들어갔어요</span>` : ""}</p>` : "";
    const p = statOf(x) ? prevOf(x, items) : null, dd = p ? diffOf(p, x) : null;
    /* 2026-12-13 11:34: 상자 대신 한 줄(바뀐 것만 이름과 두 낱말로) */
    const cmp = p ? `<p class="nw-cmp1"><span class="nw-label">바로 앞 연습과 견주면</span>${dd.length ? dd.map(c => `<span><b>${esc(nameOf(c.key))}</b> <span>${esc(c.from)}</span> → <span>${esc(c.to)}</span></span>`).join("") : `<span>네 가지가 바로 앞 연습과 같아요.</span>`}</p>` : "";
    return `<button class="nw-link" type="button" data-lg="q" data-s="${esc(x.scene)}">‹ 이 질문의 연습</button>
      <div class="nw-loghead"><p class="nw-logwhen" tabindex="-1"${ask ? "" : " data-focus"}>${esc(whenOf(x.at, true))}</p>
        ${x.where ? `<p class="nw-try-where">${esc(x.where)}</p>` : ""}${meta ? `<p class="nw-small nw-muted">${meta}</p>` : ""}${hint}</div>
      ${cmp}
      <div class="nw-chat">${x.turns.map(t => bubble(Tl, t, { lines: t.who === "kid" })).join("")}</div>
      ${logResHtml(x)}
      ${scenOf(x.scene) ? `<div class="nw-try-acts"><button class="btn" type="button" data-lg="redo" data-s="${esc(x.scene)}">이 질문 다시 연습하기</button></div>` : ""}
      <details class="nw-more nw-tools"${ask || V.tools ? " open" : ""}><summary>복사 · 파일 · 지우기</summary>
      <div class="nw-logacts"><button class="btn ghost" type="button" data-lg="copy">대화 복사하기</button><button class="btn ghost" type="button" data-lg="file">글 파일로 받기</button></div>
      <p class="nw-small nw-muted" role="status" id="nwLogSt"></p>
      ${ask ? `<div class="nw-notice" role="alert" tabindex="-1" data-focus><p>이 연습을 지울까요? 지운 것은 되돌릴 수 없어요.</p><div class="nw-try-acts"><button class="btn" type="button" data-lg="delyes">지우기</button><button class="btn ghost" type="button" data-lg="delno">취소</button></div></div>`
        : `<button class="nw-link" type="button" data-lg="del">이 연습 지우기</button>`}
      </details>`;
  }
  function logResHtml(x) {
    if (x.mode === "typed") {
      const m = x.mirror || {}, seen = Array.isArray(m.seen) ? m.seen : [];
      return `<div class="nw-box">${x.note ? `<p class="nw-small nw-muted">${esc(x.note)}</p>` : ""}${seen.length ? `<ul class="nw-seen">${seen.map(([k, v]) => `<li class="nw-${k === "ok" ? "ok" : "warn"}">${esc(v)}</li>`).join("")}</ul>` : `<p class="nw-small nw-muted">말에서 겉으로 보이는 신호는 찾지 못했어요. 그래도 소리 내어 해 본 것이 첫걸음이에요.</p>`}
        ${m.next && DO[m.next] ? `<div class="nw-next"><p class="nw-label">다음엔, 이것 하나만</p><p><b>${esc(DO[m.next][0])}</b> · ${esc(DO[m.next][1])}</p>${m.ex ? `<p class="nw-said">“${esc(m.ex)}”</p>` : ""}</div>` : `<p class="nw-next">좋은 시작이에요. 아이 앞에서도 이렇게 시작해 보세요.</p>`}</div>`;
    }
    if (x.mode === "picked") return x.coach ? `<div class="nw-box"><p class="nw-coach">${esc(x.coach)}</p></div>` : "";
    if (x.mode === "none") return `<div class="nw-box"><p>그 자리에서는 이 한 문장이면 충분해요.</p><p class="nw-say">“${esc(NOW)}”</p></div>`;
    const r = x.review, B = x.blocked || [], cut = t => (t.length > 60 ? t.slice(0, 60) + "…" : t);
    const alert = (B.length || (r && r.conduct)) ? `<div class="nw-alert"><b>아이를 지키는 원칙에 어긋난 말이 있었어요</b>${r && r.conduct ? `<span>${esc(r.conduct)}</span>` : ""}${B.length ? `<span>보내기 전에 막은 말 ${B.length}개</span><ul>${B.map(b => `<li>“${esc(cut(b))}”</li>`).join("")}</ul>` : ""}</div>` : "";
    if (!r) return `${alert}<p class="nw-small nw-muted">이 대화의 돌아보기는 남아 있지 않아요.</p>`;
    const w = r.next && NEXT[r.next] ? NEXT[r.next] : null;
    return `${alert}${r.kid ? `<div class="nw-inner"><p class="nw-label">${esc(x.call)}의 속마음</p>${bubble({ who: x.who }, { who: "kid", text: r.kid })}</div>` : ""}
      <div class="nw-box"><p class="nw-label">${esc(wa(x.call))} 나눈 대화</p>
        ${r.summary ? `<p class="nw-sum">${esc(r.summary)}</p>` : ""}
        ${r.good ? `<div class="nw-sub"><p class="nw-label">좋았던 말</p><p class="nw-said">“${esc(String(r.good).replace(/^["“]|["”]$/g, ""))}”</p></div>` /* 2026-12-13: 그날의 좋은 한마디가 접힌 곳 밖에서 먼저 보이게 */ : ""}
        <div class="nw-next"><p class="nw-label">다음엔, 이것 하나만</p>${w ? `<p><b>${esc(w[0])}</b> · ${esc(w[1])}</p>` : `<p>좋은 대화였어요. 아이 앞에서도 이렇게 해 보세요.</p>`}${exHtml(r) /* 2026-12-13 11:34: 지난 연습에서는 예시를 접어 둬요 */}</div>
        <details class="nw-more"><summary>자세히 보기</summary>
          <ul class="nw-seen">${(r.checks || []).map(c => `<li class="nw-${STC[c.status] || "mid"}">${esc(LBL[c.key] || c.key)} · ${esc(c.status)}</li>`).join("")}</ul>
          ${(r.worry || []).length ? `<div class="nw-sub"><p class="nw-label">마음에 걸리는 말</p>${r.worry.map(v => `<p class="nw-said">“${esc(v.say)}”</p>${v.why ? `<p class="nw-small nw-muted">${esc(v.why)}</p>` : ""}`).join("")}</div>` : ""}
          ${(r.checks || []).map(c => `<p><b>${esc(checkQ(c.key))}</b> · ${esc(c.status)}${c.note ? `<br>${esc(c.note)}` : ""}</p>`).join("")}
        </details>
      </div>
      <p class="nw-small nw-muted">이 돌아보기는 AI가 쓴 것이라 틀릴 수 있어요. 참고로만 보세요.</p>`;
  }
  /* 글로 옮기기(복사·글 파일): 화면과 같은 차례로. 영어판은 이름표를 영어 사전으로 바꿔요 */
  const trq = v => { const s = String(v == null ? "" : v); return EN() && typeof window.QP_T === "function" ? window.QP_T(s) : s; };
  function recText(x, items) {
    const L = [], q = v => `“${String(v).replace(/^["“]|["”]$/g, "")}”`;
    L.push(whenOf(x.at, true));
    const top = [x.where, x.who].filter(Boolean).map(trq).join(" · ");
    if (top) L.push(top);
    const meta = [MODE_NAME[x.mode] ? trq(MODE_NAME[x.mode]) : "", x.mood ? `${trq("오늘의 마음")}: ${trq(x.mood)}` : "", x.hint && x.hint.name ? `${trq("다시 3초")} · ${trq("귀띔")}: ${trq(x.hint.name)}` : ""].filter(Boolean).join(" · ");
    if (meta) L.push(meta);
    const p = items && statOf(x) ? prevOf(x, items) : null, dd = p ? diffOf(p, x) : [];
    if (p) L.push(`${trq("바로 앞 연습과 견주면")} · ${whenOf(p.at)}`, `  ${dd.length ? dd.map(c => `${trq(NEXT[c.key][0])} ${trq(c.from)} → ${trq(c.to)}`).join(", ") : trq("네 가지가 바로 앞 연습과 같아요.")}`);
    L.push("");
    const kid = trq(x.call || x.who), me = trq("선생님 (나)");
    x.turns.forEach(t => L.push(`${t.who === "me" ? me : kid}: ${trq(t.text)}`));
    L.push("");
    if (x.mode === "typed") {
      const m = x.mirror || {};
      (Array.isArray(m.seen) ? m.seen : []).forEach(([k, v]) => L.push(`${k === "ok" ? "✓" : "!"} ${trq(v)}`));
      if (m.next && DO[m.next]) { L.push(`${trq("다음엔, 이것 하나만")}: ${trq(DO[m.next][0])} · ${trq(DO[m.next][1])}`); if (m.ex) L.push(q(trq(m.ex))); }
      else L.push(trq("좋은 시작이에요. 아이 앞에서도 이렇게 시작해 보세요."));
    } else if (x.mode === "picked") { if (x.coach) L.push(trq(x.coach)); }
    else if (x.mode === "none") { L.push(trq("그 자리에서는 이 한 문장이면 충분해요.")); L.push(q(trq(NOW))); }
    else {
      const r = x.review, B = x.blocked || [];
      if (r && r.conduct) L.push(`! ${trq("아이를 지키는 원칙에 어긋난 말이 있었어요")}: ${r.conduct}`);
      if (B.length) { L.push(trq(`보내기 전에 막은 말 ${B.length}개`)); B.forEach(b => L.push(`- ${q(b)}`)); }
      if (!r) L.push(trq("이 대화의 돌아보기는 남아 있지 않아요."));
      else {
        if (r.kid) L.push(`${trq(`${x.call}의 속마음`)}: ${r.kid}`);
        if (r.summary) L.push(r.summary);
        const w = r.next && NEXT[r.next];
        L.push(`${trq("다음엔, 이것 하나만")}: ${w ? `${trq(w[0])} · ${trq(w[1])}` : trq("좋은 대화였어요. 아이 앞에서도 이렇게 해 보세요.")}`);
        if (r.tryLine) { if (r.from) L.push(`${trq("아까 하신 말")}: ${q(r.from)}`); L.push(`${trq("다음엔 이렇게")}: ${q(r.tryLine)}`); }
        (r.checks || []).forEach(c => L.push(`- ${trq(LBL[c.key] || c.key)} · ${trq(c.status)}${c.note ? ` — ${c.note}` : ""}`));
        (r.worry || []).forEach(v => L.push(`${trq("마음에 걸리는 말")}: ${q(v.say)}${v.why ? ` — ${v.why}` : ""}`));
        if (r.good) L.push(`${trq("좋았던 말")}: ${q(r.good)}`);
        L.push(trq("이 돌아보기는 AI가 쓴 것이라 틀릴 수 있어요. 참고로만 보세요."));
      }
    }
    return L.join("\n").replace(/\n{3,}/g, "\n\n").trim();
  }
  const fileHead = () => `${trq("그림과 질문 노트")} · ${trq("지난 연습")}${location.host ? ` · ${location.host}` : ""}`;
  function fileName(at, all) {
    const d = new Date(at), s = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}_${pad2(d.getHours())}-${pad2(d.getMinutes())}`;
    return EN() ? `past-practice${all ? "-all" : ""}_${s}.txt` : `지난연습${all ? "_모두" : ""}_${s}.txt`;
  }
  /* 복사: 클립보드를 쓸 수 없는 곳(오래된 사파리·앱 안 창)에서는 대화 상자 안에 글을 잠깐 두고 골라서 복사해요 */
  function copyText(v) {
    return new Promise(done => {
      const old = () => {
        try {
          const t = document.createElement("textarea");
          t.value = v; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.top = "0"; t.style.left = "0"; t.style.opacity = "0";
          dialogEl().appendChild(t); t.focus(); t.select(); t.setSelectionRange(0, v.length);
          const ok = document.execCommand("copy"); t.remove(); done(!!ok);
        } catch (e) { done(false); }
      };
      try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(() => done(true), old); else old(); } catch (e) { old(); }
    });
  }
  /* 글 파일: 윈도 메모장에서도 한글이 깨지지 않게 BOM과 CRLF로 */
  function saveFile(name, text) {
    try {
      const blob = new Blob(["﻿" + text.replace(/\r?\n/g, "\r\n")], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = name; a.style.display = "none";
      dialogEl().appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      return true;
    } catch (e) { return false; }
  }
  function logAct(a, el) {
    const V = LOGV || (LOGV = { back: TRY ? TRY.back : null, from: TRY ? "result" : "home", ask: "", msg: "" });
    const st = msg => { const p = dialogEl().querySelector("#nwLogSt"); if (p) p.textContent = msg; };
    const saved = "글 파일을 만들었어요. 내려받은 파일(다운로드)에서 찾을 수 있어요.", fail = "파일을 만들지 못했어요.";
    /* 2026-12-13: 접어 둔 곳(연습한 차례 · 설정과 지우기)은 들어갔다 돌아올 때나 묻기·켜고 끄기 뒤에 열린 채로 둬요 */
    if (a === "open") { V.ask = ""; V.tools = false; logShow("item", el.getAttribute("data-id")); }
    else if (a === "q") { V.ask = ""; V.sess = V.view === "item"; V.tools = false; logShow("q", el.getAttribute("data-s")); }
    else if (a === "list") { V.ask = ""; V.tools = false; logShow("list"); }
    else if (a === "result") { const T = TRY; LOGV = null; if (!T || !T.mode) { openLog(V.back); return; } topFor(T); step("result"); }
    else if (a === "redo") { const s = scenOf(el.getAttribute("data-s")); if (s) openTry(s, V.back, 0); }
    else if (a === "del" || a === "clear") { V.ask = a; V.tools = true; logShow(V.view, null, { stay: true }); }
    else if (a === "delno" || a === "clearno") { const was = V.ask; V.ask = ""; logShow(V.view, null, { stay: true, focus: `[data-lg="${was}"]` }); }
    else if (a === "delyes") { V.ask = ""; V.tools = false; V.sess = true; V.msg = logDel(V.id) ? "지웠어요." : "지우지 못했어요."; paintLogLinks(); logShow("q"); }
    else if (a === "clearyes") { V.ask = ""; V.msg = logClear() ? "모두 지웠어요." : "지우지 못했어요."; paintLogLinks(); logShow("list"); }
    else if (a === "on" || a === "off") { setLogOn(a === "on"); V.tools = true; logShow("list", null, { stay: true, focus: `[data-lg="${a === "on" ? "off" : "on"}"]` }); }
    else if (a === "leaf") { /* 2026-12-14 05:03 지훈 님 요청: 네 잎을 누르면 처음 → 지금으로 자라는 모습과 달라진 점(다시 누르면 접혀요) */
      V.leaf = !V.leaf; el.setAttribute("aria-expanded", V.leaf ? "true" : "false");
      const p = dialogEl().querySelector("#nwLeafCmp"); if (p) p.hidden = !V.leaf;
      leafPlay(el, V.leaf);
    }
    else if (a === "copy" || a === "file") {
      const items = logLoad(), x = items.find(y => y.id === V.id); if (!x) return;
      const text = `${fileHead()}\n\n${recText(x, items)}`;
      if (a === "file") { st(saveFile(fileName(x.at), text + "\n") ? saved : fail); return; }
      copyText(text).then(ok => { try { el.focus({ preventScroll: true }); } catch (e) {} st(ok ? "대화를 복사했어요. 메모나 카톡 '나와의 채팅'에 붙여 넣어 두세요." : "복사하지 못했어요. '글 파일로 받기'를 써 보세요."); });
    }
    else if (a === "fileall") {
      const items = logLoad(); if (!items.length) return;
      /* 모두 받기: 질문별로 묶고, 묶음 안은 오래된 것부터 */
      const text = groupsOf(items).map(g => `■ “${trq(g.line)}” (${trq(g.who)})\n\n${g.list.map(x => recText(x, items)).join("\n\n──────────\n\n")}`).join("\n\n══════════\n\n");
      st(saveFile(fileName(Date.now(), true), `${fileHead()}\n\n${text}\n`) ? saved : fail);
    }
  }
  /* '오늘의 질문' 단추와 '연습 메뉴로 바로 가기' 단추 */
  /* 2026-12-16 지훈님 요청: 첫 장면(qp-first.js). 저절로(처음 온 분) 또는 '첫 장면 다시 보기'로 열고, 3초까지 보면 원래 연습 창으로 이어져요. 건너뛰면 첫 화면 그대로예요 */
  function playFirst(again, back) {
    if (!window.QPFirst || EN()) return;
    ensureCss();
    const Q = AI(), ai = Q ? Promise.race([Q.ready().catch(() => false), new Promise(r => setTimeout(() => r(false), 3000))]) : Promise.resolve(false);
    const ph = EVERY.find(e => e.scene === "pet"); if (ph && mobile) { const i = new Image(); i.src = sceneSrc(ph.src); }
    else if (ph) { const i = new Image(); i.sizes = "(min-width: 760px) 700px, 100vw"; i.srcset = `https://christculture.net/_read/n/img/${ph.src}-s.jpg 640w, https://christculture.net/_read/n/img/${ph.src}.jpg 1600w`; } /* 이어질 창의 사진을 미리 받아 둬요 */
    QPFirst.open({ again, done: x => x.finished ? ai.then(ok => openTry(scenOf("pet"), back || document.querySelector("[data-nw-live]"), 0, { ai: ok })) : null });
  }
  /* 사이트에 들어온 순간 첫 화면일 때만 index.html 맨 끝에서 한 번 불러요. 카톡에서 기본 브라우저로 넘기는 중이거나 검색 로봇이면 열지 않아요 */
  function firstTime() {
    if (!window.QPFirst || EN() || window.QP_KAKAO_OUT || /bot\/|crawl|spider|slurp|Yeti|Daum\/|Lighthouse|InspectionTool/i.test(navigator.userAgent || "")) return;
    if (QPFirst.should()) playFirst(false);
  }
  function bind(root) {
    if (location.hash==="#memory") requestAnimationFrame(()=>document.getElementById("memory")?.scrollIntoView());
    if (mobile) (root || document).querySelectorAll(".nw-scene img").forEach(img => {
      const hide = () => { img.closest("figure").hidden = true; };
      img.addEventListener("error", hide, { once: true });
      if (img.complete && !img.naturalWidth) hide();
    });
    (root || document).querySelectorAll("[data-nw-first]").forEach(b => b.addEventListener("click", () => playFirst(true, b)));
    (root || document).querySelectorAll("[data-nw-live]").forEach(b => b.addEventListener("click", () => openTry(scenOf(b.dataset.nwLive) || todayScene(), b)));
    /* 2026-12-12 지훈 님 요청: '지난 연습 N개 보기' — 이 기기에 남겨 둔 연습 목록 */
    (root || document).querySelectorAll("[data-nw-log]").forEach(b => b.addEventListener("click", () => openLog(b)));
    paintLogLinks();
    (root || document).querySelectorAll("[data-nw-skip]").forEach(b => b.addEventListener("click", () => {
      const t = document.getElementById(b.getAttribute("data-nw-skip"));
      if (!t) return;
      const rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      t.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
      const h = t.querySelector("h1, h2");
      if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) {} }
    }));
  }
  window.QPLanding = { html, compact, bind, ensureCss, firstTime, firstLinkHtml: mobile ? firstLinkHtml : null, openToday: back => openTry(todayScene(), back), openLog: back => openLog(back) };
})();
