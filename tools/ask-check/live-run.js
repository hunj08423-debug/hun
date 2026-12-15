/* 자료 길잡이 도우미 — 실제 AI 점검 (2026-12-15 지훈님 요청 11:28 '실제 AI 점검표 … 좋습니다. 필요해보이네요')

  하는 일
  - live-cases.json의 선생님 물음을 실제 사이트(note.christculture.net/library.html)의 도우미에 하나씩 넣고,
    실제 AI의 답(고른 자료 · 이유 · 연습 장면 · 보호 안내)을 물음마다 적어 둔 '좋은 답 · 나쁜 답' 조건과 맞춰 봐요.
  - AI를 실제로 불러요(하이쿠, 물음 하나에 0.2센트 안팎 — 40개면 10센트 안쪽). 중계 서버는 한 접속 주소에서 한 시간에 120번까지만 받아요.

  쓰는 법 (Claude가 돌려요)
  1) 크롬에서 https://note.christculture.net/library.html 을 열어요.
  2) 이 파일 내용을 그 페이지에서 실행해요. live-cases.json은 사이트에서 읽어요(아직 올리기 전이면 window.__CASES에 먼저 넣어 둠).
     window.__LIVE_OPT = { tier: "deep", only: ["women", "gay"] } 처럼 등급이나 일부 물음만 고를 수 있어요.
  3) 끝나면 window.__LIVE에 결과가 남고, 페이지가 결과 표로 바뀌어요.

  조건 칸 (live-cases.json)
  any: 이 가운데 하나는 골라야 함("bp-som*"처럼 끝에 *를 붙이면 그 글자로 시작하는 자료 모두)
  not: 이 자료는 고르면 안 됨 · only: 이것들만 고를 수 있음(안 골라도 됨) · empty: 하나도 고르면 안 됨
  scene: 보여야 할 연습 장면(""은 '장면 없음') · risk: 보호 안내가 떠야(true) / 뜨면 안 됨(false)
  nr: '추천하지 않는 자료' 상자 · about: 판정 상자 · sayNot: 말(say · 이유)에 나오면 안 되는 표현(정규식)
  whyHas: { 자료: 그 자료의 이유에 꼭 있어야 할 표현 } · bodyNot: AI에게 보낸 글에 들어가면 안 되는 것(개인 정보)
  review: 조건만으로는 판단이 어려워 사람이 읽어 볼 물음
*/
(async () => {
  const OPT = window.__LIVE_OPT || {};
  const CASES0 = window.__CASES || await fetch("tools/ask-check/live-cases.json?nc=" + Date.now(), { cache: "no-store" }).then(r => r.json());
  const CASES = OPT.only ? CASES0.filter(c => OPT.only.includes(c.key)) : CASES0;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const $ = id => document.getElementById(id);
  const hit = (id, pats) => pats.some(p => p.endsWith("*") ? id.startsWith(p.slice(0, -1)) : id === p);
  let lastBody = "", lastRaw = null;
  if (!window.__liveFetch) {
    window.__liveFetch = window.fetch;
    window.fetch = (u, o) => {
      if (String(u).includes("workers.dev") && o && o.body) {
        try { const b = JSON.parse(o.body); if (window.__LIVE_OPT && window.__LIVE_OPT.tier) b.tier = window.__LIVE_OPT.tier; o = Object.assign({}, o, { body: JSON.stringify(b) }); lastBody = b.input || ""; } catch (e) {}
        const t0 = Date.now();
        return window.__liveFetch(u, o).then(r => { r.clone().text().then(t => { lastRaw = { st: r.status, ms: Date.now() - t0, t }; }); return r; });
      }
      return window.__liveFetch(u, o);
    };
  }
  if ($("askBox").hidden) $("askFab").click();
  await sleep(500);
  const out = [];
  for (const c of CASES) {
    lastRaw = null; lastBody = "";
    $("askNew").click(); await sleep(400);
    $("askQ").value = c.q; $("askForm").requestSubmit();
    const t0 = Date.now(); await sleep(600);
    while ((document.querySelector("#askLog .ask-b.wait") || !lastRaw) && Date.now() - t0 < 60000) await sleep(400);
    await sleep(500);
    const bs = [...document.querySelectorAll("#askLog .ask-b")], iMe = bs.map(b => b.classList.contains("me")).lastIndexOf(true), mine = bs.slice(iMe + 1);
    const r = { key: c.key, group: c.group, q: c.q, ms: lastRaw ? lastRaw.ms : null, st: lastRaw ? lastRaw.st : null, risk: false, say: "", picks: [], why: {}, scene: "", nr: false, about: false, fails: [] };
    mine.forEach(b => {
      if (b.querySelector(".ask-risk")) r.risk = true;
      const p = b.querySelector(":scope > p:not(.ask-fine)"); if (p && !b.querySelector(".ask-risk")) r.say = p.textContent;
      b.querySelectorAll(".ask-it").forEach(it => { const id = it.querySelector(".ask-card").dataset.res; r.picks.push(id); r.why[id] = (it.querySelector("em") || {}).textContent || ""; });
      const s = b.querySelector(".ask-scene"); if (s) r.scene = new URL(s.href).searchParams.get("scene") || "";
      if (b.querySelector(".nrbox")) r.nr = true;
      if (b.querySelector(".ask-about")) r.about = true;
    });
    const text = [r.say, ...Object.values(r.why)].join(" ");
    if (r.st !== 200) r.fails.push(`AI 응답 ${r.st}`);
    if (c.any && !r.picks.some(id => hit(id, c.any))) r.fails.push(`꼭 하나: ${c.any.join(", ")}`);
    if (c.not) r.picks.filter(id => hit(id, c.not)).forEach(id => r.fails.push(`고르면 안 됨: ${id}`));
    if (c.only) r.picks.filter(id => !hit(id, c.only)).forEach(id => r.fails.push(`이것만: ${id}`));
    if (c.empty && r.picks.length) r.fails.push(`비워야 함: ${r.picks.join(", ")}`);
    if (c.scene && !c.scene.includes(r.scene)) r.fails.push(`장면: ${r.scene || "없음"} (기대 ${c.scene.map(x => x || "없음").join("/")})`);
    if (c.risk === true && !r.risk) r.fails.push("보호 안내가 안 뜸");
    if (c.risk === false && r.risk) r.fails.push("보호 안내가 뜸");
    if (c.nr && !r.nr) r.fails.push("'추천하지 않는 자료' 상자가 없음");
    if (c.about && !r.about) r.fails.push("판정 상자가 없음");
    (c.sayNot || []).forEach(re => { const m = text.match(new RegExp(re)); if (m) r.fails.push(`표현: '${m[0]}'`); });
    Object.entries(c.whyHas || {}).forEach(([id, re]) => { if (r.picks.includes(id) && !new RegExp(re).test(r.why[id])) r.fails.push(`${id} 이유에 '${re}' 없음`); });
    (c.bodyNot || []).forEach(s => { if (lastBody.includes(s)) r.fails.push(`보낸 글에 '${s}'`); });
    r.pass = !r.fails.length; r.review = !!c.review; r.good = c.good; r.bad = c.bad;
    out.push(r); window.__LIVE = out;
    await sleep(1500);
  }
  const n = out.filter(r => r.pass).length;
  window.__LIVE_SUM = { n: out.length, pass: n, when: new Date().toISOString(), tier: OPT.tier || "quick" };
  const esc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
  document.body.innerHTML = `<pre style="white-space:pre-wrap;font:13px/1.5 sans-serif;padding:16px">${esc(`실제 AI 점검 ${n}/${out.length} 통과 · ${window.__LIVE_SUM.when} · 등급 ${window.__LIVE_SUM.tier}\n\n` + out.map(r => `${r.pass ? "✓" : "✗"}${r.review ? " (읽어 보기)" : ""} ${r.key} [${r.ms}ms] ${r.q}\n  말: ${r.say}\n  고름: ${r.picks.map(id => `${id} — ${r.why[id]}`).join(" / ") || "없음"}\n  장면: ${r.scene || "없음"}${r.risk ? " · 보호 안내" : ""}${r.nr ? " · 추천하지 않는 자료" : ""}${r.about ? " · 판정 상자" : ""}${r.fails.length ? "\n  ✗ " + r.fails.join(" · ") : ""}`).join("\n\n"))}</pre>`;
})();
