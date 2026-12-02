/* 그림과 질문 노트 · 첫 화면 위쪽 (의심하는 도마)
   index.html 첫 화면 맨 위와 next-week.html(다음 주에 다시 꺼내기)이 함께 씁니다.
   답을 주지 않습니다. 그림과 본문, 질문만 놓고, 무엇을 볼지는 보는 사람에게 맡깁니다.
   - 그림: 카라바조 「의심하는 도마」(img/thomas.jpg, 위키미디어 공용, 저작권 만료). '절기와 그림'과 같은 파일과 설명.
   - 성경: 개역한글판. 수치: 풀러 청소년 연구소(본 화면 '선생님의 마음'과 같은 출처).
   - 아래 사진 세 장(img/nextweek-*.jpg)은 Google Flow로 만든 AI 그림입니다. 출처는 img/CREDITS.md.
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
     who: 말을 거는 아이. anon: 사진 속 아이와 장면의 이름(성별)이 달라서 이름 대신 '아이'로 부릅니다. */
  const EVERY = [
    { src: "nextweek-steps", scene: "pet", where: "예배 끝난 교회 계단에서", who: "서아 · 초등학교 3학년",
      q: "우리 콩이가 죽었어요. 콩이도 천국에 갔어요?",
      alt: "교회 앞 계단에 아이와 선생님이 나란히 앉아 있다. 아이는 빨간 강아지 목줄을 만지작거리며 말하고, 선생님은 몸을 돌려 듣는다." },
    { src: "nextweek-store", scene: "hypo", where: "학원 가는 길, 편의점 앞에서", who: "현우 · 고등학교 1학년",
      q: "교회 다니는 사람들이 더 나쁜 것 같아요. 저 교회 계속 다녀야 돼요?",
      alt: "교회 근처 편의점 앞 초록 탁자에서 학생이 손짓하며 이야기하고, 젊은 선생님이 탁자에 팔을 얹고 귀 기울인다." },
    { src: "nextweek-cafe", scene: "creation", where: "주일 오후, 교회 카페에서", who: "학생", anon: true,
      q: "과학 시간에 지구가 46억 살이래요. 그럼 성경이 틀린 거예요?",
      alt: "카페에서 고등학생이 공룡과 행성을 그린 공책을 가리키며 묻고, 할머니 권사님이 웃으며 듣는다." }
  ];

  /* '절기와 그림'의 짜임(짙은 띠 + 그 위에 얹힌 종이 + 그림과 '이 그림이 여는 질문')을 따릅니다.
     색과 글꼴은 각 화면의 변수(editorial-theme.css)를 그대로 씁니다. 이름은 모두 nw-로 시작해 다른 화면과 겹치지 않아요. */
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
.nw-try { --deep: #172822; --gold: #D8AF63; width: min(700px, calc(100vw - 16px)); max-width: none; max-height: calc(100dvh - 16px); margin: auto; padding: 0; border: 0; border-radius: 20px; background: var(--surface); color: var(--ink); box-shadow: 0 40px 90px -30px rgba(20, 16, 10, 0.6); overflow: hidden; }
.nw-try::backdrop { background: rgba(18, 16, 12, 0.62); }
.nw-try p { margin: 0; }
.nw-try-in { display: flex; flex-direction: column; max-height: calc(100dvh - 16px); }
.nw-try-top { position: relative; flex: none; min-height: 0; height: 60px; background: var(--deep); overflow: hidden; }
.nw-try[data-photo="1"] .nw-try-top { height: auto; aspect-ratio: 16 / 7; }
.nw-try[data-photo="1"][data-step="say"] .nw-try-top, .nw-try[data-photo="1"][data-step="pick"] .nw-try-top, .nw-try[data-photo="1"][data-step="result"] .nw-try-top { aspect-ratio: 16 / 3; }
.nw-try-top img { position: absolute; inset: 0; display: block; width: 100%; height: 100%; object-fit: cover; object-position: 50% 32%; }
.nw-try[data-photo="0"] .nw-try-top img, .nw-try[data-photo="0"] .nw-ai { display: none; }
.nw-try .nw-ai { top: auto; bottom: 8px; right: 10px; }
.nw-try .nw-try-kicker { position: absolute; left: 1.25rem; top: 50%; transform: translateY(-50%); color: var(--gold); font-size: 0.8rem; font-weight: 700; letter-spacing: 0.12em; }
.nw-try[data-photo="1"] .nw-try-kicker { display: none; }
.nw-try-x { position: absolute; top: 8px; right: 8px; width: 44px; height: 44px; border: 0; border-radius: 50%; background: rgba(20, 18, 14, 0.62); color: #FBF6EC; font: inherit; font-size: 1.5rem; line-height: 1; cursor: pointer; }
.nw-try-x:focus-visible { outline: 3px solid var(--gold); outline-offset: 2px; }
.nw-try-body { overflow-y: auto; padding: 1.15rem 1.25rem 1.4rem; display: flex; flex-direction: column; gap: 0.85rem; }
.nw-try-where { font-size: 0.85rem; font-weight: 700; color: var(--muted); }
.nw-tb { align-self: flex-start; max-width: 94%; background: var(--accent-soft); border-radius: 16px 16px 16px 4px; padding: 0.7rem 0.95rem 0.8rem; }
.nw-tb-who { font-size: 0.78rem; font-weight: 700; color: var(--accent); }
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
.nw-try textarea { width: 100%; min-height: 6rem; resize: vertical; box-sizing: border-box; padding: 0.75rem 0.85rem; border: 2px solid var(--line); border-radius: 12px; background: var(--bg); color: var(--ink); font: inherit; font-size: 1.02rem; line-height: 1.6; }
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
@media (max-width: 640px) {
  .nw-try[data-photo="1"] .nw-try-top { aspect-ratio: 16 / 9; }
  .nw-try[data-photo="1"][data-step="say"] .nw-try-top, .nw-try[data-photo="1"][data-step="pick"] .nw-try-top, .nw-try[data-photo="1"][data-step="result"] .nw-try-top { aspect-ratio: 16 / 5; }
  .nw-try-body { padding: 1rem 1rem 1.2rem; }
}
@media (prefers-reduced-motion: reduce) { .nw-count circle, .nw-tb-in { animation: none; } }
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
     o.skipTo: '연습 메뉴로 바로 가기' 단추가 옮겨 갈 요소의 id
     o.startHtml: 시작 단추(각 화면이 넣음) · o.startNote: 단추 위 한 줄 */
  function html(o) {
    o = o || {};
    ensureCss();
    const sub = o.heading === "h2" ? "h3" : "h2";
    const pic = (src, sizes) => `srcset="img/${src}-s.jpg 640w, img/${src}.jpg 1600w" sizes="${sizes}" src="img/${src}.jpg" width="1600" height="1195"`;
    /* 첫 화면은 '오늘의 질문'부터: 누르면 아이가 말을 걸고 3초를 세요(아래 openTry). */
    const H = o.heading === "h2" ? "h2" : "h1", H2 = o.heading === "h2" ? "h3" : "h2";
    const live = todayScene() ? `<div class="nw-live">
        <p class="nw-eyebrow">오늘의 질문 · ${esc(todayLabel())}</p>
        <${H} class="nw-title" id="nwTitle"><span>아이가 지금 말을 걸어요.</span> <span>3초 안에, 어떤 말이 나올까요?</span></${H}>
        <p class="nw-line">생각할 틈은 없어요. 질문을 듣는 순간, 소리 내어 대답해 보세요.</p>
        <button class="nw-cta" type="button" data-nw-live>질문 듣기</button>
        <p class="nw-cta-note">1분이면 충분해요 · 질문은 날마다 하나씩 바뀌어요</p>
      </div>` : "";
    const doubtHead = live
      ? `<${H2} class="nw-title nw-title2" id="nwDoubtT"><span>의심하는 아이는 믿음에서</span> <span>멀어지는 중일까요, 다가오는 중일까요?</span></${H2}>`
      : titleHtml(o);
    const band = `<section class="nw-band" aria-labelledby="nwTitle">${live}
      <div class="${live ? "nw-doubt" : ""}">${doubtHead}
      <p class="nw-line">교회 다니는 고등학생의 70% 이상이 신앙을 심각하게 의심해 본 적이 있지만, 그 이야기를 누구에게든 털어놓은 학생은 절반도 되지 않았습니다.</p>
      <p class="nw-bandask">그 아이들은 왜 아무에게도 말하지 않았을까요?</p>
      <p class="nw-src"><a href="${esc(doubtUrl())}" target="_blank" rel="noopener">출처: 풀러 청소년 연구소 연구 (영어 기사)</a></p>
      ${o.skipTo ? `<button class="nw-skip" type="button" data-nw-skip="${esc(o.skipTo)}">연습 메뉴로 바로 가기 ↓</button>` : ""}
      </div>
    </section>`;
    const sheet = `<section class="nw-sheet" aria-labelledby="nwAskT"><div class="nw-sheet-in">
      <figure class="nw-art">
        <img srcset="img/thomas-s.jpg 640w, img/thomas.jpg 2000w" sizes="(min-width: 1000px) 620px, 92vw" src="img/thomas.jpg" width="2000" height="1485" alt="${esc(THOMAS.alt)}" decoding="async">
        <figcaption><b>카라바조, 「의심하는 도마」</b><span>1601~1602년 · 독일 포츠담, 상수시 궁전 회화관</span></figcaption>
      </figure>
      <div class="nw-ask">
        <p class="nw-label" id="nwAskT">이 그림이 여는 질문</p>
        <p class="nw-askq">도마의 말과 예수님의 말을 나란히 놓으면, 무엇이 보이나요?</p>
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
    </div></section>`;
    const memory = `<section class="nw-memory" aria-labelledby="nwMemT">
      <p class="nw-label" id="nwMemT">선생님의 기억 하나</p>
      <p class="nw-memq">“어렵게 꺼낸 질문에 돌아온 한마디, 기억나세요?”</p>
      <p>그 말 덕분에 다시 물을 수 있었나요, 아니면 그 뒤로 묻지 않게 됐나요? 그때 정말 듣고 싶었던 말은 무엇이었나요?</p>
      <p class="nw-turn">그 한마디를 한 사람은, 자기 말이 이렇게 오래 남을 줄 알았을까요?</p>
      ${o.startHtml ? `<div class="nw-start">${o.startNote ? `<p class="nw-small nw-muted">${esc(o.startNote)}</p>` : ""}${o.startHtml}</div>` : ""}
    </section>`;
    return `<div class="nw${o.inset ? " nw-in" : ""}">${band}${sheet}${memory}</div>`;
  }
  /* ---------- 오늘의 질문 · 3초 연습 ----------
     '질문 듣기'를 누르면 아이가 말을 걸고 바로 3초를 세요(실전처럼).
     → "좋은 마음이면, 그 순간에 좋은 말이 나올까요?" 방금 나온 말을 적거나(휴대폰은 자판 마이크로 말해도 돼요) 보기에서 고르고
     → 아이에게 필요했던 것 하나, 거울(말에서 보이는 것)과 다음에 해 볼 것 하나, 이렇게 말한 선생님,
       필요할 때 이어질 자료 하나와 장면 연습.
     질문은 한국 시각으로 날마다 하나씩 바뀌어요. 보기·아이 반응·필요했던 것·자료는 qp-content.js의 장면 그대로예요.
     점수는 매기지 않고, 적은 말은 어디에도 보내거나 저장하지 않아요. */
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
    later: /(나중에|이따가|다음에) ?(이야기|얘기|말해|하자)/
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
  /* 날마다 던질 질문: 보호가 필요한 장면, 검토가 특히 필요한 장면, 어른 장면은 빼요 */
  function pool() {
    try { return (typeof SCEN !== "undefined" && Array.isArray(SCEN) ? SCEN : []).filter(s => s.group !== "보호가 필요한 상황" && !s.review && !s.protect && !s.who && scenOf(s.id)); } catch (e) { return []; }
  }
  const seoulDay = () => Math.floor((Date.now() + 9 * 3600000) / 86400000);
  function todayScene() { const p = pool(); return p.length ? p[seoulDay() % p.length] : null; }
  function todayLabel() { const d = new Date(Date.now() + 9 * 3600000); return `${d.getUTCMonth() + 1}월 ${d.getUTCDate()}일 ${"일월화수목금토"[d.getUTCDay()]}요일`; }
  const sentences = x => (String(x || "").match(/[^.?!…]+[.?!…]+["”]?|[^.?!…]+$/g) || []).map(v => v.trim()).filter(Boolean);
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const anonName = (text, name) => String(text || "").split(name + "이").join("아이").split(name).join("아이");
  function resOf(s) {
    try { const list = (s.res || []).map(id => typeof RES !== "undefined" ? RES[id] : null).filter(Boolean); return list.find(r => !/영어/.test(r.kind || "")) || list[0] || null; } catch (e) { return null; }
  }
  /* 거울: 적은 말에서 보이는 것과, 다음에 해 볼 것 하나 */
  function mirror(text, s) {
    const x = String(text || "").trim(), kid = /초등/.test(s.grade || "");
    const n = sentences(x).length, len = x.replace(/\s/g, "").length;
    const echo = (ECHO[s.id] || []).find(w => x.includes(w));
    const has = k => SIG[k].test(x);
    const long = kid ? (n > 2 || len > 70) : (n > 3 || len > 130);
    const shut = (x.match(SIG.shut) || [])[0], sure = (x.match(SIG.sure) || [])[0], later = (x.match(SIG.later) || [])[0];
    const seen = [];
    if (has("welcome")) seen.push(["ok", "마음이나 질문을 먼저 받아 줬어요"]);
    if (has("ask")) seen.push(["ok", "아이에게 물어봤어요"]);
    if (echo) seen.push(["ok", `아이 말('${echo}')을 되돌려 줬어요`]);
    if (has("honest")) seen.push(["ok", "모르는 건 모른다고 했어요"]);
    if (has("door") && !later) seen.push(["ok", "다음 대화를 열어 두었어요"]);
    if (seen.length && !long) seen.push(["ok", "짧고 분명했어요"]);
    if (long) seen.push(["warn", kid ? "초등부에게는 조금 길었어요" : "조금 길었어요"]);
    if (shut) seen.push(["warn", `'${shut}'처럼 대화가 닫힐 수 있는 말이 있어요`]);
    if (sure) seen.push(["warn", `'${sure}'처럼 단정하는 말이 있어요`]);
    if (later) seen.push(["warn", `'${later}'처럼 미뤄 두는 말이 있어요. 언제 다시 이야기할지 정하면 문이 열려요`]);
    const next = (shut || !has("welcome")) ? "welcome" : !has("ask") ? "ask" : long ? "short" : sure ? "honest" : (later || !has("door")) ? "door" : null;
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
  let TRY = null;
  function clearTimers() { if (TRY) { TRY.timers.forEach(clearTimeout); TRY.timers = []; } }
  function dialogEl() {
    let d = document.getElementById("nwTry");
    if (d) return d;
    d = document.createElement("dialog");
    d.id = "nwTry"; d.className = "nw-try";
    d.innerHTML = `<div class="nw-try-in"><div class="nw-try-top"><img alt="" decoding="async"><span class="nw-ai">AI 그림</span><p class="nw-try-kicker"></p><button class="nw-try-x" type="button" aria-label="닫기">×</button></div><div class="nw-try-body"></div></div>`;
    document.body.appendChild(d);
    d.querySelector(".nw-try-x").addEventListener("click", () => d.close());
    d.addEventListener("click", e => { if (e.target === d) d.close(); });
    d.addEventListener("close", () => { clearTimers(); const back = TRY && TRY.back; TRY = null; if (back && back.isConnected) { try { back.focus(); } catch (e) {} } });
    d.querySelector(".nw-try-body").addEventListener("click", e => {
      const b = e.target.closest("[data-t]"); if (!b || !TRY) return;
      const t = b.getAttribute("data-t");
      if (t === "say") { const v = (d.querySelector("#nwSaid") || {}).value || ""; if (!v.trim()) return; TRY.text = v.trim(); TRY.mode = "typed"; step("result"); }
      else if (t === "pickopen") step("pick");
      else if (t === "none") { TRY.mode = "none"; step("result"); }
      else if (t === "pick") { const k = b.getAttribute("data-k"); if (k === "none") TRY.mode = "none"; else { TRY.mode = "picked"; TRY.k = +k; } step("result"); }
      else if (t === "again") { TRY.text = ""; step("ask"); }
      else if (t === "other") { const p = pool(), i = p.findIndex(x => x.id === TRY.s.id); openTry(p[(i + 1) % p.length], TRY.back); }
    });
    d.querySelector(".nw-try-body").addEventListener("input", e => {
      if (e.target && e.target.id === "nwSaid") { const b = d.querySelector('[data-t="say"]'); if (b) b.disabled = !e.target.value.trim(); }
    });
    return d;
  }
  function openTry(s, back) {
    if (!s) return;
    const ph = EVERY.find(e => e.scene === s.id) || null, anon = !!(ph && ph.anon);
    const fix = x => anon ? anonName(x, s.name) : String(x || "");
    clearTimers();
    const opts = s.rounds[0].opts.map(o => ({ type: o.type, say: fix(o.say), kid: fix(o.kid), coach: fix(o.coach) }));
    TRY = { s, ph, back, timers: [], mode: null, text: "", k: null, opts, open: opts.find(o => o.type === "open") || opts[0],
      who: ph && ph.who ? ph.who : `${s.name} · ${s.grade}`, call: anon ? "이 아이" : s.name, line: fix(s.opening), need: fix(s.need || "") };
    const d = dialogEl(), top = d.querySelector(".nw-try-top"), img = top.querySelector("img");
    if (ph) { img.srcset = `img/${ph.src}-s.jpg 640w, img/${ph.src}.jpg 1600w`; img.sizes = "(min-width: 760px) 700px, 100vw"; img.src = `img/${ph.src}.jpg`; img.alt = ph.alt; }
    else { img.removeAttribute("srcset"); img.removeAttribute("src"); img.alt = ""; }
    d.setAttribute("data-photo", ph ? "1" : "0");
    top.querySelector(".nw-try-kicker").textContent = `오늘의 질문 · ${todayLabel()}`;
    d.setAttribute("aria-label", `오늘의 질문 · ${TRY.who}`);
    step("ask");
    if (!d.open) d.showModal();
  }
  function step(name) {
    const d = dialogEl(), body = d.querySelector(".nw-try-body"), T = TRY, s = T.s;
    clearTimers();
    const kidSays = (text, cls) => `<div class="nw-tb${cls ? " " + cls : ""}"><p class="nw-tb-who">${esc(T.who)}</p><p class="nw-tb-line">${esc(text)}</p></div>`;
    const where = T.ph ? `<p class="nw-try-where">${esc(T.ph.where)}</p>` : "";
    let h = "";
    if (name === "ask") h = `${where}${kidSays(T.line, "nw-tb-in")}
      <div class="nw-count" role="timer" aria-hidden="true"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="20"></circle></svg><b>3</b></div>
      <p class="nw-try-h nw-center" tabindex="-1">지금, 소리 내어 대답해 보세요.</p>`;
    else if (name === "say") h = `${kidSays(T.line, "nw-tb-sm")}
      <p class="nw-try-h nw-try-q" tabindex="-1">좋은 마음이면, 그 순간에 좋은 말이 나올까요?</p>
      <p>방금 나온 말을 그대로 적어 보세요. 고치지 말고, 나온 그대로요.</p>
      <label class="nw-sr" for="nwSaid">방금 한 말</label>
      <textarea id="nwSaid" rows="3" maxlength="400" placeholder="방금 한 말을 그대로"></textarea>
      <p class="nw-small nw-muted">휴대폰은 자판의 마이크를 누르고 말해도 글자로 바뀌어요. 적은 말은 어디에도 보내지 않고 저장하지 않아요.</p>
      <div class="nw-try-acts"><button class="btn" type="button" data-t="say" disabled>비춰 보기</button><button class="btn ghost" type="button" data-t="none">말이 안 나왔어요</button></div>
      <button class="nw-link" type="button" data-t="pickopen">적기 어렵다면, 보기에서 고르기</button>`;
    else if (name === "pick") h = `${kidSays(T.line, "nw-tb-sm")}
      <p class="nw-try-h nw-try-q" tabindex="-1">방금 한 말은 어디에 가까웠나요?</p>
      <p class="nw-small nw-muted">정답을 고르는 게 아니에요. 방금 입에서 나온 말과 가장 가까운 것을 골라 보세요.</p>
      <div class="nw-picks">${shuffle(T.opts.map((o, k) => k)).map(k => `<button class="nw-pick" type="button" data-t="pick" data-k="${k}">“${esc(T.opts[k].say)}”</button>`).join("")}
        <button class="nw-pick nw-pick-none" type="button" data-t="pick" data-k="none">말이 안 나왔어요</button></div>`;
    else if (name === "result") {
      const r = resOf(s);
      let mine = "";
      if (T.mode === "typed") {
        const m = mirror(T.text, s);
        mine = `<div class="nw-box"><p class="nw-label">선생님의 첫마디</p><p class="nw-said">“${esc(T.text)}”</p>
          ${m.seen.length ? `<ul class="nw-seen">${m.seen.map(([k, v]) => `<li class="nw-${k}">${esc(v)}</li>`).join("")}</ul>` : `<p class="nw-small nw-muted">말에서 겉으로 보이는 신호는 찾지 못했어요. 그래도 소리 내어 해 본 것이 첫걸음이에요.</p>`}
          ${m.next ? `<div class="nw-next"><p class="nw-label">다음엔, 이것 하나만</p><p><b>${esc(DO[m.next][0])}</b> · ${esc(DO[m.next][1])}</p><p class="nw-said">“${esc(example(m.next, T))}”</p></div>`
                   : `<p class="nw-next">좋은 시작이에요. 아이 앞에서도 이렇게 시작해 보세요.</p>`}</div>`;
      } else if (T.mode === "picked") {
        const o = T.opts[T.k];
        mine = `<div class="nw-box"><p class="nw-label">방금 한 말과 가까운 말</p><p class="nw-said">“${esc(o.say)}”</p>${kidSays(o.kid, "nw-tb-sm")}<p class="nw-coach">${esc(o.coach)}</p></div>`;
      } else {
        mine = `<div class="nw-box"><p class="nw-try-q">괜찮아요. 처음엔 다들 그래요.</p>
          <p>외국어를 오래 배워도 막상 외국인 앞에서는 말이 막히듯이, 아는 것과 그 순간에 나오는 말은 달라요. 그 자리에서는 이 한 문장이면 충분해요.</p>
          <p class="nw-say">“${esc(NOW)}”</p></div>`;
      }
      const model = T.mode === "picked" && T.opts[T.k].type === "open" ? "" : `<div class="nw-model"><p class="nw-label">이렇게 말한 선생님도 있어요</p><p class="nw-said">“${esc(T.open.say)}”</p>${kidSays(T.open.kid, "nw-tb-sm")}</div>`;
      const rows = [
        r ? `<a class="nw-row" href="${esc(r.url)}" target="_blank" rel="noopener"><span class="nw-row-when">함께 볼 ${esc(r.kind)} · ${esc(r.by)}</span><span class="nw-row-name">${esc(r.title)}</span><span class="nw-row-go" aria-hidden="true">›</span></a>` : "",
        `<a class="nw-row" href="./?scene=${esc(s.id)}"><span class="nw-row-when">대답마다 ${esc(T.call)}의 반응을 보고 싶을 때</span><span class="nw-row-name">이 장면 끝까지 연습하기</span><span class="nw-row-go" aria-hidden="true">›</span></a>`,
        `<a class="nw-row" href="next-week.html?start=1"><span class="nw-row-when">실제로 받은 질문이 있을 때</span><span class="nw-row-name">이번 주 준비 시작하기 · 5분</span><span class="nw-row-go" aria-hidden="true">›</span></a>`
      ].join("");
      h = `${T.need ? `<p class="nw-label">${esc(T.call)}에게 필요했던 것</p><p class="nw-need nw-try-h" tabindex="-1">${esc(T.need)}</p>` : ""}
        ${mine}${model}
        <div class="nw-rows"><p class="nw-label">필요할 때</p>${rows}</div>
        <div class="nw-try-acts"><button class="btn" type="button" data-t="again">다시 3초</button><button class="btn ghost" type="button" data-t="other">다른 질문 받기</button></div>`;
    }
    T.step = name;
    d.setAttribute("data-step", name);
    body.innerHTML = h;
    body.scrollTop = 0;
    const f = body.querySelector(".nw-try-h"); if (f) { try { f.focus({ preventScroll: true }); } catch (e) {} }
    if (name === "ask") {
      const n = body.querySelector(".nw-count b");
      [2, 1].forEach((v, x) => T.timers.push(setTimeout(() => { if (n) n.textContent = v; }, 1000 * (x + 1))));
      T.timers.push(setTimeout(() => step("say"), 3000));
    }
  }
  /* '오늘의 질문' 단추와 '연습 메뉴로 바로 가기' 단추 */
  function bind(root) {
    (root || document).querySelectorAll("[data-nw-live]").forEach(b => b.addEventListener("click", () => openTry(todayScene(), b)));
    (root || document).querySelectorAll("[data-nw-skip]").forEach(b => b.addEventListener("click", () => {
      const t = document.getElementById(b.getAttribute("data-nw-skip"));
      if (!t) return;
      const rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      t.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
      const h = t.querySelector("h1, h2");
      if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) {} }
    }));
  }
  window.QPLanding = { html, compact, bind, ensureCss, openToday: back => openTry(todayScene(), back) };
})();
