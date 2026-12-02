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
  /* 사진 속 질문은 본 화면 연습 장면(qp-content.js)의 첫 질문을 줄인 것입니다. 누르면 그 장면 연습이 열려요. */
  const EVERY = [
    { src: "nextweek-steps", scene: "pet", where: "예배 끝난 교회 계단에서",
      q: "콩이도 천국에 갔어요? 친구는 못 간대요.",
      alt: "교회 앞 계단에 아이와 선생님이 나란히 앉아 있다. 아이는 빨간 강아지 목줄을 만지작거리며 말하고, 선생님은 몸을 돌려 듣는다." },
    { src: "nextweek-store", scene: "hypo", where: "학원 가는 길, 편의점 앞에서",
      q: "교회 다니는 사람들이 더 나쁜 것 같아요. 저 교회 계속 다녀야 돼요?",
      alt: "교회 근처 편의점 앞 초록 탁자에서 학생이 손짓하며 이야기하고, 젊은 선생님이 탁자에 팔을 얹고 귀 기울인다." },
    { src: "nextweek-cafe", scene: "creation", where: "주일 오후, 교회 카페에서",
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
.nw-every > p + p { margin-top: -0.55rem; }
.nw-cards { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(16rem, 84%); gap: 0.9rem; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0.2rem 0.1rem 0.6rem; margin-top: 0.3rem; }
.nw-card { scroll-snap-align: start; background: var(--surface); border: 1px solid var(--line); border-radius: 14px; overflow: hidden; display: flex; flex-direction: column; min-width: 0; }
.nw-pic { position: relative; aspect-ratio: 4 / 3; background: #14110D; }
.nw-pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.nw-ai { position: absolute; top: 10px; right: 10px; background: rgba(28, 26, 23, 0.62); color: #FBF6EC; font-size: 0.72rem; font-weight: 700; border-radius: 4px; padding: 2px 7px; pointer-events: none; }
.nw-bd { padding: 0.95rem 1.05rem 0.6rem; display: flex; flex-direction: column; gap: 0.45rem; flex: 1; }
.nw-where { font-size: 0.85rem; font-weight: 700; color: var(--muted); }
.nw-q { font-family: var(--font-head); font-size: 1.08rem; font-weight: 600; line-height: 1.55; color: var(--ink); }
.nw-go { margin-top: auto; align-self: flex-start; display: inline-flex; align-items: center; min-height: 48px; font-weight: 700; color: var(--accent); text-decoration: none; }
.nw-go:hover { text-decoration: underline; text-underline-offset: 0.2em; }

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
  .nw-in .nw-sheet { margin: -6.6rem var(--out) 0; padding: 0; }
  .nw-in .nw-sheet-in { gap: 44px; padding: 44px; }
  .nw-in .nw-every { margin: 5.5rem var(--out) 0; padding: 0; }
  .nw-in .nw-cards { gap: 1.25rem; }
}
@media print { .nw { display: none !important; } }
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
  /* 다시 온 선생님께는 제목만 작게 */
  function compact(o) {
    o = o || {};
    ensureCss();
    return `<section class="nw nw-band nw-sm${o.inset ? " nw-in" : ""}" aria-labelledby="nwTitle">${titleHtml(o)}</section>`;
  }
  /* o.inset: 좁은 본문 안에 둥근 판으로 넣음(본 화면)
     o.skipTo: '연습 메뉴로 바로 가기' 단추가 옮겨 갈 요소의 id
     o.startHtml: 시작 단추(각 화면이 넣음) · o.startNote: 단추 위 한 줄 */
  function html(o) {
    o = o || {};
    ensureCss();
    const sub = o.heading === "h2" ? "h3" : "h2";
    const pic = (src, sizes) => `srcset="img/${src}-s.jpg 640w, img/${src}.jpg 1600w" sizes="${sizes}" src="img/${src}.jpg" width="1600" height="1195"`;
    const band = `<section class="nw-band" aria-labelledby="nwTitle">${titleHtml(o)}
      <p class="nw-line">교회 다니는 고등학생의 70% 이상이 신앙을 심각하게 의심해 본 적이 있지만, 그 이야기를 누구에게든 털어놓은 학생은 절반도 되지 않았습니다.</p>
      <p class="nw-bandask">그 아이들은 왜 아무에게도 말하지 않았을까요?</p>
      <p class="nw-src"><a href="${esc(doubtUrl())}" target="_blank" rel="noopener">출처: 풀러 청소년 연구소 연구 (영어 기사)</a></p>
      ${o.skipTo ? `<button class="nw-skip" type="button" data-nw-skip="${esc(o.skipTo)}">연습 메뉴로 바로 가기 ↓</button>` : ""}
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
    const every = `<section class="nw-every" aria-labelledby="nwEvT">
      <${sub} class="nw-h" id="nwEvT">이번 주일에도, 어딘가에서</${sub}>
      <p>예배 끝난 계단에서, 학원 가는 길에서, 차 한 잔 앞에서. 아직 받은 질문이 없다면, 이 가운데 하나로 먼저 연습해 보세요.</p>
      <p class="nw-small nw-muted">사진처럼 보이지만 모두 AI로 만든 그림이고, 실제 인물이 아니에요.</p>
      <div class="nw-cards">${EVERY.map(c => `<article class="nw-card">
          <div class="nw-pic"><img ${pic(c.src, "(min-width: 1000px) 360px, 84vw")} alt="${esc(c.alt)}" loading="lazy" decoding="async"><span class="nw-ai">AI 그림</span></div>
          <div class="nw-bd">
            <p class="nw-where">${esc(c.where)}</p>
            <p class="nw-q">“${esc(c.q)}”</p>
            <a class="nw-go" href="./?scene=${esc(c.scene)}">이 질문으로 대화 연습하기 ›</a>
          </div>
        </article>`).join("")}</div>
    </section>`;
    return `<div class="nw${o.inset ? " nw-in" : ""}">${band}${sheet}${memory}${every}</div>`;
  }
  /* '연습 메뉴로 바로 가기' 단추 */
  function bind(root) {
    (root || document).querySelectorAll("[data-nw-skip]").forEach(b => b.addEventListener("click", () => {
      const t = document.getElementById(b.getAttribute("data-nw-skip"));
      if (!t) return;
      const rm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
      t.scrollIntoView({ behavior: rm ? "auto" : "smooth", block: "start" });
      const h = t.querySelector("h1, h2");
      if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) {} }
    }));
  }
  window.QPLanding = { html, compact, bind, ensureCss };
})();
