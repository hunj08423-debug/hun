/* qp-first.js : 처음 온 분의 첫 장면
   2026-12-16 15:22·15:27 지훈님 요청
     - 처음 들어온 분에게 소리가 난다고 먼저 알리고, 설명 대신 아이의 질문을 곧바로 겪게
     - "흰 바탕에 검은 글씨처럼 밝은 대비로", "그냥 흰 바탕에 딱 글자 떠오르는 건 아니고", "던지는 질문에 집중하게"
     - "이미 한번 경험을 해 본 사람에게 매번 보여 주면 불필요" → 처음 한 번만, 켜고 끌 수 있게
   2026-12-16 15:48 지훈님 요청: "너무 광고 같아요", "그냥 PPT처럼 글자가 담백하게 올라오는 식으로", "'말'이 화려하게 이동하는 모션이 굳이"
     → 글자 하나가 남아 옮겨 다니던 것과, 마침표가 물음표로 바뀌던 것을 뺐어요. 글은 한 줄씩 살짝 올라오기만 해요.
     → 흰 바탕, 3초의 커서, 켜고 끄기는 그대로 두었어요.
   2026-12-16 15:51 지훈님 요청: "첫 연출이 끝나면 다시 원래대로 돌아왔으면", 체크 칸은 "지저분하다고 생각하면 그럴 수도"
     → 3초가 끝나면 흰 화면이 걷히고 원래 연습 창(사진과 말풍선)으로 이어져요. 여기 있던 흰 '적는 화면'은 뺐어요.
     → 첫 화면에는 '첫 장면 다시 보기' 하나만 두고, '들어올 때마다 보기'는 그 단추로 열었을 때만 보여요.
   2026-12-16 16:07 지훈님: "이대로 업로드 해보죠. 나중에 차차 수정하면 될테니까" → 실제 사이트에 올림
   여는 곳은 qp-landing.js(playFirst · firstTime), 부르는 곳은 index.html 맨 끝이에요. 영어판에는 아직 글이 없어 열지 않아요.
   window.QP_FIRST_PREVIEW · QP_FIRST_NOTE 는 시안에서만 켜는 값이라 사이트에서는 쓰지 않아요.
   소리가 있는 첫 장면은 정식 홈페이지에서 누른 뒤에만 열고, 복사본과 미지원 기기에서는 글로 진행해요. */
(function () {
  "use strict";
  const KEY = "qp-first-scene";                        /* 없음: 아직 · "seen": 봤음 · "always": 들어올 때마다 */
  const OLD = ["qp-practice-log", "qp-voice-heard"];   /* 이미 연습해 본 기기에서는 저절로 열지 않아요 */
  /* 질문은 qp-content.js 의 pet 장면 첫마디 그대로예요: 사실 한 문장 + 물음 한 문장 */
  const KID = { tag: "서아 · 초등학교 3학년", a: "선생님, 우리 콩이가 죽었어요.", b: "콩이도 천국에 갔어요?" };

  const get = k => { try { return localStorage.getItem(k); } catch (e) { return undefined; } };
  const put = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const should = () => {
    if (location.hash === "#first-scene") {
      try { history.replaceState(history.state, "", location.pathname + location.search); } catch {}
      return true;
    }
    const m = get(KEY);
    if (m === undefined) return !!window.QP_FIRST_PREVIEW;   /* 저장이 막힌 창에서는 매번 뜨지 않게 */
    return m === "always" || (!m && !OLD.some(k => get(k)));
  };

  const CSS = `
.fs{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;outline:none;color-scheme:light;z-index:90;overflow:hidden;background:#fff;color:#111;font:400 16px/1.7 "Noto Sans KR",system-ui,sans-serif;word-break:keep-all;transition:opacity .7s ease}
.fs *{box-sizing:border-box}
.fs p{margin:0}
.fs.bye{opacity:0}
.fs button{font:inherit;cursor:pointer}
.fs button:focus-visible{outline:3px solid #1E3830;outline-offset:3px}
.fs-brand{position:absolute;left:22px;top:max(10px,env(safe-area-inset-top));line-height:44px;font:700 17px/44px "Noto Serif KR",serif;transition:opacity .3s}
.fs-skip{position:absolute;right:10px;top:max(10px,env(safe-area-inset-top));z-index:3;min-height:44px;padding:0 14px;border:0;background:none;color:#6B6B67;font-size:15px;transition:opacity .3s}
.fs-skip:hover{color:#111}
.fs-l{font-family:"Noto Serif KR",serif;font-weight:700;letter-spacing:-.02em;line-height:1.5;text-align:center;font-size:min(6.1vw,8.6vh,58px)}
.fs-stage{position:absolute;left:0;right:0;transform:translateY(-50%)}
.fs-mid{top:44%}
.fs-kid{top:33%}
.fs-r{display:block}
/* 담백하게: 한 줄씩 살짝 올라와요 */
.fs-up{opacity:0;transform:translateY(16px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1),color .6s ease}
.fs-up.on{opacity:1;transform:none}
.fs-up.out{opacity:0;transition:opacity .45s ease}
.fs-up.dim{color:#767672}
.fs-tag{font:500 16px/2.4 "Noto Sans KR",sans-serif;letter-spacing:0;color:#6B6B67}
.fs-s1{transition:opacity .35s ease;position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px 24px 48px;text-align:center}
.fs-sub{margin-top:1.1em!important;font-size:17px;color:#444441;transition:opacity .25s}
.fs-btns{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin-top:30px;transition:opacity .25s}
.fs-b{min-height:52px;padding:0 26px;border-radius:8px;border:1.5px solid #111;background:#fff;color:#111;font-weight:700!important}
.fs-b.k{background:#111;color:#fff}
.fs-note{margin-top:22px!important;font-size:14px;color:#6B6B67;transition:opacity .25s}
.fs-rights{color:#555551;line-height:1.6;text-wrap:balance}
@media(max-height:440px){
  .fs-s1{padding:56px 16px 10px;overflow:auto;justify-content:safe center}
  .fs-s1>*{flex-shrink:0}
  .fs-btns,.fs-s1 .fs-sub,.fs-s1 .fs-rights,.fs-each{margin-top:10px!important}
}
.fs-gone{opacity:0;pointer-events:none}
.fs-turn{position:absolute;left:0;right:0;top:52%;text-align:center}
.fs-gap{position:relative;height:min(12vw,15vh,104px);margin-top:min(5vh,34px)}
.fs-cur{position:absolute;left:50%;top:0;width:4px;height:100%;margin-left:-2px;background:#111;transition:opacity .08s}
.fs-cur.off{opacity:0}
.fs-now{font-size:clamp(19px,2vw,28px);font-weight:700}
.fs-n{position:absolute;left:calc(50% + .7em);top:50%;transform:translateY(-50%);font:700 clamp(24px,2.6vw,38px)/1 "Noto Serif KR",serif;color:#6B6B67;font-variant-numeric:tabular-nums}
.fs-movie{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(100vw,116vh,1024px);max-width:none;height:auto;aspect-ratio:4/5;pointer-events:none}
.fs-loading{position:absolute;left:0;right:0;top:47%;text-align:center;color:#555}
.fs-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.fs-each{display:inline-flex;align-items:center;gap:9px;min-height:44px;margin-top:14px;font-size:15px;color:#444441;cursor:pointer}
.fs-each input{width:20px;height:20px;margin:0;accent-color:#111}
@media(prefers-reduced-motion:reduce){.fs,.fs *{transition:none!important}}`;

  const RM = () => !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const STOP = {};
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const line = (c, rows) => { const p = el("p", "fs-l " + c); p.setAttribute("aria-hidden", "true"); rows.forEach(x => p.append(el("span", "fs-r fs-up" + (x[1] ? " " + x[1] : ""), x[0]))); return p; };

  let run = 0, box = null, back = null, stopMovie = null;
  const SCENE_HOST = "https://note.christculture.net";
  const SCENE_SOCKET = "wss://note-first-scene.hunji08423.workers.dev/play";
  const TYPE = 'video/mp4; codecs="avc1.4D4028, mp4a.40.2"';
  const Media = [window.MediaSource, window.ManagedMediaSource].find(m => m && m.isTypeSupported(TYPE));

  // 한 번의 선택으로 한 장면만 재생해요. 파일 주소, 별도 오디오, 저장 공간을 쓰지 않아요.
  function playMovie(parent, say, finish, fallback) {
    const v = el("video", "fs-movie"), state = el("p", "fs-loading", "장면을 준비하고 있어요.");
    state.setAttribute("role", "status");
    v.playsInline = true;
    v.disableRemotePlayback = v.disablePictureInPicture = true;
    v.setAttribute("data-qp-first", "");
    v.setAttribute("controlslist", "nodownload noremoteplayback");
    v.setAttribute("aria-label", "첫 장면. 아이가 지금 말을 걸어요. 3초 안에, 어떤 말이 나올까요? 서아, 초등학교 3학년. " + KID.a + " " + KID.b);
    v.oncontextmenu = e => e.preventDefault();
    let src, url, socket, buffer, timer, done = false, ended = false, invited = false;
    const pending = [];
    const dispose = () => {
      if (done) return;
      done = true;
      stopMovie = null;
      clearTimeout(timer);
      if (socket) socket.close();
      v.pause(); v.removeAttribute("src"); v.load(); v.remove(); state.remove();
      if (url) URL.revokeObjectURL(url);
      pending.length = 0;
    };
    stopMovie = dispose;
    const fail = () => { if (!done) { dispose(); fallback(); } };
    const watchdog = () => { clearTimeout(timer); timer = setTimeout(fail, 6500); };
    const drain = () => {
      if (done || !buffer || buffer.updating || src.readyState !== "open") return;
      try {
        if (pending.length) buffer.appendBuffer(pending.shift());
        else if (ended) src.endOfStream();
      } catch { fail(); }
    };
    v.onerror = fail;
    v.onplaying = () => { state.remove(); };
    v.ontimeupdate = () => {
      if (done || v.paused) return;
      watchdog();
      if (!invited && v.currentTime >= 13) { invited = true; say("지금, 소리 내어 대답해 보세요."); }
    };
    v.onended = () => {
      if (done) return;
      if (v.currentTime < 16) return fail();
      dispose(); finish();
    };
    parent.append(state, v);
    try {
      watchdog();
      src = new Media();
      src.addEventListener("sourceopen", () => {
        if (done || buffer) return;
        try {
          buffer = src.addSourceBuffer(TYPE);
          buffer.onupdateend = drain;
          buffer.onerror = fail;
          socket = new WebSocket(SCENE_SOCKET);
          socket.binaryType = "arraybuffer";
          socket.onmessage = e => {
            if (done) return;
            if (e.data === "end") ended = true;
            else if (e.data instanceof ArrayBuffer && e.data.byteLength < 512000) pending.push(e.data);
            else return fail();
            drain();
          };
          socket.onerror = fail;
          socket.onclose = () => { if (!ended) fail(); };
        } catch { fail(); }
      }, { once: true });
      url = URL.createObjectURL(src);
      v.src = url;
      v.play().catch(fail);
    } catch { fail(); }
  }
  function close(o, res) {
    run++; if (stopMovie) stopMovie();
    const b = box; box = null; document.documentElement.style.overflow = "";
    removeEventListener("keydown", esc);
    if (!(res && res.finished) && back && back.focus && back.isConnected) back.focus({ preventScroll: true });
    /* done이 아래에 원래 창을 다 열고 나면, 그 위에서 흰 화면을 걷어요 */
    const lift = () => {
      if (!b) return;
      if (b.showPopover && b.isConnected) { try { b.hidePopover(); b.showPopover(); } catch (e) {} }
      b.offsetWidth; b.classList.add("bye"); b.style.pointerEvents = "none"; setTimeout(() => b.remove(), RM() ? 0 : 700);
    };
    let d = null; try { d = o && o.done ? o.done(res || {}) : null; } catch (e) { console.error(e); }
    if (d && d.then) d.then(lift, lift); else lift();
  }
  let esc = () => {};

  /* again: '첫 장면 다시 보기'로 열었을 때. done({ finished }) 3초까지 봄 · done({ skipped }) 건너뜀. 약속(Promise)을 돌려주면 그 일이 끝난 뒤에 흰 화면을 걷어요 */
  function open(o) {
    o = o || {}; if (box) return;
    if (!document.getElementById("fs-css")) { const s = el("style", "", CSS); s.id = "fs-css"; document.head.append(s); }
    const id = ++run, B = (box = el("section", "fs")); B.setAttribute("role", "dialog"); B.setAttribute("aria-modal", "true"); B.setAttribute("aria-label", "아이가 말을 걸어요"); B.tabIndex = -1;
    const skip = el("button", "fs-skip", "건너뛰기"); skip.type = "button"; const brand = el("div", "fs-brand", "그림과 질문 노트"), live = el("p", "fs-sr"); live.setAttribute("aria-live", "polite");
    B.append(brand, skip, live); back = document.activeElement; document.body.append(B); if (B.showPopover) { B.setAttribute("popover", "manual"); B.showPopover(); } document.documentElement.style.overflow = "hidden"; B.focus({ preventScroll: true });
    const seen = () => { if (get(KEY) !== "always") put("seen"); };
    const leave = () => { seen(); close(o, { skipped: true }); };
    skip.onclick = leave; esc = e => { if (e.key === "Escape") leave(); }; addEventListener("keydown", esc);

    const ok = () => { if (id !== run) throw STOP; }, wait = ms => new Promise(r => setTimeout(r, ms)).then(ok);
    const say = t => { live.textContent = t; };
    async function rise(e, ms) { e.classList.add("on"); await wait(ms); }
    const out = async p => { p.querySelectorAll(".fs-up").forEach(e => e.classList.add("out")); await wait(450); p.remove(); };
    const fonts = document.fonts && document.fonts.load ? document.fonts.load('700 40px "Noto Serif KR"', "아이가질문을하나할거예요지금말걸어3초안에,떤이나올까?.좋은마음면그순간" + KID.a + KID.b).catch(() => {}) : Promise.resolve(), ready = Promise.race([fonts, new Promise(r => setTimeout(r, 2500))]);

    async function child() {
      /* 아이의 말은 두 줄을 함께 둬요. 대답할 때 앞말까지 보이게. 둘째 줄이 올라오면 첫 줄은 옅어져요 */
      const q = line("fs-stage fs-kid", [[KID.tag, "fs-tag"], [KID.a], [KID.b]]), [g, a1, b1] = q.children; B.append(q); say(`${KID.tag}. ${KID.a} ${KID.b}`); q.offsetWidth;
      await rise(g, 900); await rise(a1, 2700); a1.classList.add("dim"); await rise(b1, 2500);
      /* 3초: 비어 있는 자리에서 커서가 세 번 깜빡여요 */
      const t = el("div", "fs-turn"), cur = el("i", "fs-cur"), now = el("p", "fs-now", "지금, 소리 내어 대답해 보세요."), n = el("b", "fs-n", "3"); n.setAttribute("aria-hidden", "true"); const gap = el("div", "fs-gap"); gap.append(cur, n); t.append(now, gap); t.classList.add("fs-up"); B.append(t); t.offsetWidth; t.classList.add("on"); say("지금, 소리 내어 대답해 보세요.");
      for (let k = 3; k > 0; k--) { n.textContent = k; cur.classList.remove("off"); await wait(600); cur.classList.add("off"); await wait(400); }
      /* 글자가 먼저 사라지고, 흰 바탕만 남은 다음에 원래 창으로 걷혀요(두 화면의 글자가 겹쳐 보이지 않게) */
      skip.classList.add("fs-gone"); t.classList.add("out"); await out(q);
      seen(); close(o, { finished: true });
    }

    async function intro(s1) {
      s1.classList.add("fs-gone"); brand.style.opacity = 0; await ready; ok(); await wait(400);
      const p = line("fs-stage fs-mid", [["아이가 지금 말을 걸어요."], ["3초 안에, 어떤 말이 나올까요?"]]); B.append(p); p.offsetWidth; say("아이가 지금 말을 걸어요. 3초 안에, 어떤 말이 나올까요?");
      await rise(p.children[0], 2000); await rise(p.children[1], 2700); await out(p); await wait(650);   /* 아이가 말하기 전, 아무것도 없는 흰 화면 */
    }

    const go = s1 => (async () => { await intro(s1); await child(); })().catch(e => { if (e !== STOP) { console.error(e); close(o, { error: true }); } });
    const s1 = el("div", "fs-s1"), p = el("p", "fs-l", "아이가 질문을 하나 할 거예요.");
    const voiced = (location.origin === SCENE_HOST && !!Media && !!window.WebSocket) || !!window.QP_FIRST_PREVIEW;
    const b1 = el("button", "fs-b k", voiced ? "소리 켜고 듣기" : "시작하기"), b2 = el("button", "fs-b", "글로 보기"), bt = el("div", "fs-btns"); b1.type = b2.type = "button"; bt.append(b1); if (voiced) bt.append(b2);
    s1.append(p, el("p", "fs-sub", voiced ? "소리를 켜면 목소리가 들려요. 17초쯤 걸려요." : "15초쯤 걸려요."), bt);
    if (voiced) {
      const notice = el("p", "fs-note fs-rights", "녹음된 음성의 별도 추출 및 재배포를 금지합니다.");
      notice.id = "fs-rights-" + id;
      b1.setAttribute("aria-describedby", notice.id);
      s1.append(notice);
    }
    if (o.again) { const l = el("label", "fs-each"), c = el("input"); c.type = "checkbox"; c.checked = get(KEY) === "always"; c.onchange = () => put(c.checked ? "always" : "seen"); l.append(c, "들어올 때마다 보기"); s1.append(l); }
    if (o.note || window.QP_FIRST_NOTE) s1.append(el("p", "fs-note", o.note || window.QP_FIRST_NOTE)); B.append(s1);
    const start = sound => {
      if (b1.disabled) return;
      b1.disabled = b2.disabled = true;
      B.focus({ preventScroll: true });
      if (!sound || location.origin !== SCENE_HOST || !Media) return go(s1);
      s1.classList.add("fs-gone"); brand.style.opacity = 0;
      playMovie(B, say, () => {
        if (id !== run) return;
        seen(); close(o, { finished: true });
      }, () => {
        if (id !== run) return;
        const msg = el("p", "fs-loading", "소리를 재생하기 어려워 글로 이어갈게요.");
        B.append(msg); say(msg.textContent);
        wait(1500).then(() => { msg.remove(); go(s1); }).catch(() => {});
      });
    };
    b1.onclick = () => start(true); b2.onclick = () => start(false);
  }

  window.QPFirst = { open, should, text: { opening: `${KID.a} ${KID.b}` } };
})();
