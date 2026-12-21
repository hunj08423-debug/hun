/* =====================================================================
   그림과 질문 노트 · 들어올 때 도우미 (qp-entry.js)
   ---------------------------------------------------------------------
   2026-12-09 처음 만듦. 지훈님 요청: 지저스월드처럼 "카톡에서 열면 기본 브라우저로 넘기고,
   홈 화면 추가 안내 띄우기" → "좋아요. 해볼께요". (지저스월드 inapp.js 를 본떠서)

   왜 필요한가요
   - 이 노트의 기록('이번 주 준비', '우리 교회 목록', 순례 수첩 도장, 글자 크기·AI 끄기)은
     그 기기의 브라우저 안에만 저장돼요.
   - 카톡에서 링크를 누르면 카톡 안의 작은 창에서 열려요. 그 창은 크롬·사파리와 저장 공간이
     따로라서, 거기서 적은 내용은 다음 주에 다른 브라우저로 열면 보이지 않아요.
   - 아이폰·아이패드 사파리는 한동안 들르지 않은 사이트의 기록을 지우기도 해요.
     홈 화면 아이콘으로 열면 사파리와 따로 날을 세서 훨씬 오래 남아요.

   하는 일
   1) 카톡 안 창 → 같은 주소를 기본 브라우저(크롬·사파리)로 엽니다. 탭마다 한 번만 해 봐요.
      카톡 창에는 맨 위에 '크롬·사파리로 열기' 한 줄이 남아요(넘기지 못했을 때 직접 누르게).
   2) 그 밖의 앱 안 창(밴드·네이버·인스타그램·페이스북·라인 등) → 바로 넘길 방법이 없어서
      맨 위에 '다른 브라우저로 열기' 안내 한 줄만.
   3) 카톡에서 넘어와 처음 연 화면 → '홈 화면에 두기' 안내를 한 번 띄워요.
   4) 처음 온 기기의 첫 화면(질문과 대화·절기와 그림) → '처음 오셨나요? 30초 안내' 한 줄.
      (지훈님 12/9: 아는 분이 첫인상이 "좀 딥하다"고 함 → 이용 안내 첫머리로 이어 줌)
      끄려면 site-config.js 의 welcomeNote 를 false 로.

   다른 파일에서 쓰는 법
   - 홈 화면 안내 열기: QPEntry.homeGuide()     - 안내를 띄울 수 있는 기기인지: QPEntry.canGuide()
   - 최근 오류 3개(의견 보낼 때만 함께 보냄): window.QP_ERRS

   붙이는 곳: 각 페이지 <head>의 <meta charset> 바로 다음(휴대폰판 이동 스크립트보다 먼저).
   휴대폰판(m/)은 PC판 파일을 그대로 불러오므로 따로 붙이지 않아요.
   ===================================================================== */
(function () {
  "use strict";
  var w = window, d = document, ua = navigator.userAgent || "";
  var KAKAO = /KAKAOTALK/i.test(ua);
  /* 바깥 브라우저로 바로 넘길 방법이 없는 앱 안 창들. '; wv)'는 안드로이드 앱 안 창 표시예요. */
  var INAPP = !KAKAO && /BAND\/|NAVER\(inapp|Instagram|FBAN|FBAV|FB_IAB|\bLine\/|DaumApps|everytimeApp|; wv\)/i.test(ua);
  var IOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1);
  var ANDROID = /Android/i.test(ua);
  var SAMSUNG = /SamsungBrowser/i.test(ua);
  var EN = /(?:^|[?&])lang=en(?:&|$)/.test(location.search.slice(1)) || location.hash === "#en";

  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) {} return null; }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; }

  /* ---------- 최근 오류 3개 (각 200자) ----------
     지저스월드처럼, 의견을 보낼 때만 함께 보내서 고장을 빨리 찾게 해요. 그 밖에는 기기 밖으로 나가지 않아요. */
  if (!w.QP_ERRS) {
    w.QP_ERRS = [];
    var keep = function (m) { m = String(m || "").slice(0, 200); if (!m) return; w.QP_ERRS.push(m); if (w.QP_ERRS.length > 3) w.QP_ERRS.shift(); };
    w.addEventListener("error", function (e) {
      if (!e || !e.message) return;
      keep(e.message + (e.filename ? " @" + String(e.filename).split("/").pop().split("?")[0] + ":" + (e.lineno || "") : ""));
    });
    w.addEventListener("unhandledrejection", function (e) { var r = e && e.reason; keep("약속 오류: " + (r && (r.message || r))); });
  }

  /* ---------- 카톡에서 넘어온 표시 ----------
     바깥 브라우저로 넘길 때 주소 끝에 from=kakao 를 붙여요. 받은 쪽은 표시만 기억하고 주소에서는 지워요
     (휴대폰판으로 다시 넘어가도 이 탭 안에서는 기억이 이어져요). */
  try {
    var sp = new URLSearchParams(location.search);
    if (sp.get("from") === "kakao") {
      if (!KAKAO) ss("qp-from-kakao", "1");
      sp.delete("from");
      var qs = sp.toString();
      history.replaceState(history.state, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
    }
  } catch (e) {}

  /* ---------- 1) 카톡 안 창 → 기본 브라우저 ---------- */
  function kakaoOut() {
    try {
      var u = new URL(location.href); u.searchParams.set("from", "kakao");
      var go = "kakaotalk://web/openExternal?url=" + encodeURIComponent(u.toString());
      if (typeof w.QP_OPEN_OUT === "function") w.QP_OPEN_OUT(go);   /* 시험할 때만 바꿔 끼우는 자리 (평소에는 없음) */
      else location.href = go;
    } catch (e) {}
  }
  if (KAKAO && ss("qp-kakao-tried") !== "1") {
    ss("qp-kakao-tried", "1");
    /* 휴대폰판 이동 스크립트가 이 표시를 보고 1.5초 기다려요. 두 이동이 한꺼번에 일어나면 넘기기가 묻힐 수 있어서예요. */
    w.QP_KAKAO_OUT = true;
    kakaoOut();
    setTimeout(function () { w.QP_KAKAO_OUT = false; }, 2500);
  }

  /* ---------- 글 (한국어 · 영어) ---------- */
  var T = EN ? {
    kakaoBar: "You're inside KakaoTalk's built-in viewer. Anything you write stays only in this window.",
    kakaoBtn: "Open in Chrome/Safari",
    inappBar: "You're inside an app's built-in viewer. What you write may stay only in this window. Use the ⋯ menu → “Open in browser”.",
    close: "Close",
    welcome: "First time here? See what this note is in 30 seconds.",
    welcomeBtn: "30-second guide",
    gTitle: "Keep it on your home screen",
    gBody: "Your notes (this week's prep, pilgrimage stamps) stay only on this phone. Add an icon to your home screen and always open from it — your notes will last much longer.",
    iosSteps: ["Tap the Share button <SHARE> at the bottom (or top) of the screen.", "Scroll a little and tap “Add to Home Screen”.", "Tap “Add” at the top right. Done!"],
    iosNote: "On iPhone the home-screen icon keeps its own notes, separate from Safari. From now on, open it from the icon.",
    andSteps: ["Tap the ⋮ menu at the top right.", "Tap “Add to Home screen” or “Install app”."],
    samSteps: ["Tap the ≡ menu at the bottom.", "Tap “Add page to” → “Home screen”."],
    install: "Add to Home screen",
    ok: "Got it",
    later: "Maybe later",
    share: "Share"
  } : {
    kakaoBar: "카카오톡 안의 창에서 열려 있어요. 여기서 적은 내용은 이 창에만 남아요.",
    kakaoBtn: "크롬·사파리로 열기",
    inappBar: "앱 안의 창에서 열려 있어요. 적은 내용이 이 창에만 남을 수 있으니, ⋯ 메뉴에서 '다른 브라우저로 열기'를 눌러 주세요.",
    close: "닫기",
    welcome: "처음 오셨나요? 이 노트가 어떤 곳인지 30초면 알 수 있어요.",
    welcomeBtn: "30초 안내 보기",
    gTitle: "홈 화면에 두면, 다음 주에도 그대로예요",
    gBody: "'이번 주 준비'에 적은 내용과 순례 수첩 도장은 이 휴대폰 안에만 남아요. 홈 화면에 아이콘으로 두고 앞으로 그 아이콘으로 열면, 기록이 훨씬 오래 남아요.",
    iosSteps: ["화면 아래(또는 위)의 공유 단추 <SHARE> 를 누르세요.", "목록을 조금 내려 '홈 화면에 추가'를 누르세요.", "오른쪽 위 '추가'를 누르면 끝이에요."],
    iosNote: "아이폰에서는 홈 화면 아이콘이 사파리와 기록을 따로 써요. 앞으로는 아이콘으로 열어 주세요.",
    andSteps: ["오른쪽 위 ⋮ (점 세 개) 메뉴를 누르세요.", "'홈 화면에 추가' 또는 '앱 설치'를 누르세요."],
    samSteps: ["아래쪽 ≡ 메뉴를 누르세요.", "'현재 페이지 추가' → '홈 화면'을 누르세요."],
    install: "홈 화면에 추가하기",
    ok: "알겠어요",
    later: "다음에 할게요",
    share: "공유"
  };

  /* 지저스월드 '부모님 안내'처럼 차분하게: 노트의 색(바탕 #F6F3EC · 진초록 #1E3830)을 그대로 씀 */
  var CSS =
    ".qpe-bar{position:relative;z-index:46;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 12px;padding:10px 46px 10px 16px;background:#1E3830;color:#FBF9F5;font:500 14.5px/1.55 'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',system-ui,sans-serif;text-align:center}" +
    ".qpe-bar button.qpe-go,.qpe-bar a.qpe-go{min-height:38px;padding:6px 14px;border:1px solid rgba(251,249,245,.5);border-radius:999px;background:transparent;color:inherit;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;display:inline-flex;align-items:center}" +
    ".qpe-bar .qpe-x{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:40px;height:40px;border:0;border-radius:999px;background:transparent;color:inherit;font-size:20px;line-height:1;cursor:pointer}" +
    ".qpe-sheet{position:fixed;inset:0;z-index:2147482500;display:flex;align-items:flex-end;justify-content:center;background:rgba(27,26,23,.45);font:16px/1.65 'Noto Sans KR','Apple SD Gothic Neo','Malgun Gothic',system-ui,sans-serif;color:#1B1A17}" +
    ".qpe-sheet[hidden]{display:none}" +
    ".qpe-in{width:100%;max-width:520px;max-height:90%;overflow:auto;box-sizing:border-box;padding:22px 20px calc(20px + env(safe-area-inset-bottom,0px));border-radius:22px 22px 0 0;background:#FBF9F5;box-shadow:0 -10px 36px rgba(27,26,23,.25);-webkit-overflow-scrolling:touch}" +
    "@media (min-width:700px){.qpe-sheet{align-items:center}.qpe-in{border-radius:20px}}" +
    ".qpe-in h2{margin:0 0 8px;font:700 20px/1.4 'Noto Serif KR',serif;color:#1E3830}" +
    ".qpe-in p{margin:0 0 12px;color:#524E46;font-size:15.5px}" +
    ".qpe-in ol{margin:4px 0 12px;padding-left:1.4em}" +
    ".qpe-in li{margin:6px 0;font-size:16px}" +
    ".qpe-in .qpe-note{font-size:13.5px;color:#6b6457;background:#F1ECE1;border-radius:10px;padding:8px 10px}" +
    ".qpe-share{display:inline-block;vertical-align:-4px;width:22px;height:22px;margin:0 2px;color:#0a6cff}" +
    ".qpe-btns{display:flex;flex-direction:column;gap:8px;margin-top:14px}" +
    ".qpe-btns button{min-height:50px;border-radius:999px;font:inherit;font-weight:700;font-size:16px;cursor:pointer}" +
    ".qpe-main{border:0;background:#1E3830;color:#FBF9F5}" +
    ".qpe-sub{border:1px solid rgba(27,26,23,.18);background:transparent;color:#1B1A17}" +
    "@media print{.qpe-bar,.qpe-sheet{display:none!important}}";
  var SHARE = '<svg class="qpe-share" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="' + T.share + '"><path d="M12 3v12"/><path d="M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ready(fn) { if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", fn); else setTimeout(fn, 0); }
  function standalone() { try { return (w.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; } catch (e) { return false; } }
  function canGuide() { return (IOS || ANDROID) && !standalone() && !KAKAO && !INAPP; }
  function style() { if (d.getElementById("qpeCss")) return; var s = d.createElement("style"); s.id = "qpeCss"; s.textContent = CSS; (d.head || d.documentElement).appendChild(s); }

  /* 안드로이드 크롬이 '설치할 수 있어요' 신호를 주면 안내 창에 바로 추가 단추를 보여 줘요.
     카톡에서 막 넘어왔을 때만 크롬의 기본 알림을 막고 우리 안내로 대신해요. */
  var bip = null;
  w.addEventListener("beforeinstallprompt", function (e) {
    if (ss("qp-from-kakao") === "1" || d.querySelector(".qpe-sheet:not([hidden])")) e.preventDefault();
    bip = e;
    var b = d.getElementById("qpeInstall"); if (b) b.hidden = false;
  });

  /* ---------- 맨 위 한 줄 ---------- */
  function bar(html, key) {
    style();
    var el = d.createElement("div"); el.className = "qpe-bar"; el.setAttribute("role", "note");
    el.innerHTML = html + '<button type="button" class="qpe-x" aria-label="' + esc(T.close) + '">×</button>';
    el.querySelector(".qpe-x").addEventListener("click", function () { el.remove(); if (key) key(); });
    d.body.insertBefore(el, d.body.firstChild);
    return el;
  }

  /* ---------- 홈 화면 안내 ---------- */
  function steps(list) {
    return "<ol>" + list.map(function (t) { return "<li>" + esc(t).replace("&lt;SHARE&gt;", SHARE) + "</li>"; }).join("") + "</ol>";
  }
  function openGuide() {
    style();
    var old = d.querySelector(".qpe-sheet"); if (old) old.remove();
    var how = IOS ? steps(T.iosSteps) + '<p class="qpe-note">' + esc(T.iosNote) + "</p>"
      : SAMSUNG ? steps(T.samSteps)
      : steps(T.andSteps);
    var el = d.createElement("div"); el.className = "qpe-sheet";
    el.innerHTML = '<div class="qpe-in" role="dialog" aria-modal="true" aria-labelledby="qpeT">' +
      '<h2 id="qpeT">' + esc(T.gTitle) + "</h2><p>" + esc(T.gBody) + "</p>" + how +
      '<div class="qpe-btns">' +
        (ANDROID ? '<button type="button" class="qpe-main" id="qpeInstall"' + (bip ? "" : " hidden") + ">" + esc(T.install) + "</button>" : "") +
        '<button type="button" class="' + (ANDROID && bip ? "qpe-sub" : "qpe-main") + '" data-ok>' + esc(T.ok) + "</button>" +
        '<button type="button" class="qpe-sub" data-later>' + esc(T.later) + "</button>" +
      "</div></div>";
    function close(seen) { el.remove(); if (seen) ls("qp-home-guide", String(Date.now())); }
    el.addEventListener("click", function (e) {
      if (e.target === el) return close(false);
      if (e.target.closest("[data-ok]")) return close(true);
      if (e.target.closest("[data-later]")) return close(false);
      if (e.target.closest("#qpeInstall") && bip) {
        var p = bip; bip = null;
        try { p.prompt(); p.userChoice.then(function () { close(true); }, function () {}); } catch (x) {}
      }
    });
    d.addEventListener("keydown", function onKey(e) { if (e.key === "Escape") { close(false); d.removeEventListener("keydown", onKey); } });
    d.body.appendChild(el);
  }

  /* ---------- 화면이 준비되면 ---------- */
  ready(function () {
    if (!d.body) return;
    var site = w.QP_SITE || {};
    /* 1) 카톡 창: 넘기지 못했을 때 직접 누르는 한 줄 (이 탭에서 닫으면 다시 안 보임) */
    if (KAKAO) {
      if (ss("qp-inapp-bar") !== "x") {
        var kb = bar(esc(T.kakaoBar) + ' <button type="button" class="qpe-go">' + esc(T.kakaoBtn) + "</button>", function () { ss("qp-inapp-bar", "x"); });
        kb.querySelector(".qpe-go").addEventListener("click", kakaoOut);
      }
      return;
    }
    /* 2) 그 밖의 앱 안 창 */
    if (INAPP) {
      if (ss("qp-inapp-bar") !== "x") bar(esc(T.inappBar), function () { ss("qp-inapp-bar", "x"); });
      return;
    }
    /* 3) 카톡에서 막 넘어온 첫 화면 → 홈 화면 안내 한 번 */
    if (ss("qp-from-kakao") === "1") {
      ss("qp-from-kakao", "shown");
      if (canGuide()) { openGuide(); return; }
    }
    /* 4) 처음 온 기기의 첫 화면 → '30초 안내' 한 줄 (질문과 대화·절기와 그림 첫 화면에서만) */
    var file = location.pathname.split("/").pop() || "index.html";
    var first = (file === "index.html" || file === "feel.html") && !location.search;   /* 장면·꾸러미로 바로 들어온 주소에서는 띄우지 않음 */
    if (first && site.welcomeNote !== false && !EN && !standalone() && !ls("qp-welcome")) {
      var wb = bar(esc(T.welcome) + ' <a class="qpe-go" href="index.html?view=about">' + esc(T.welcomeBtn) + " →</a>", function () { ls("qp-welcome", "1"); });
      wb.querySelector(".qpe-go").addEventListener("click", function () { ls("qp-welcome", "1"); });
    }
  });

  w.QPEntry = {
    homeGuide: function () { ready(openGuide); },
    canGuide: canGuide,
    inApp: KAKAO || INAPP,
    kakao: KAKAO
  };
})();

/* 페이지와 팝업에서 공통으로 쓰는 미디어 열람 안내 */
;(function () {
  var here = document.currentScript;
  if (!here || !here.src || document.querySelector('script[data-view-media-loader]')) return;
  var script = document.createElement('script');
  script.dataset.viewMediaLoader = '1';
  script.src = new URL('view-media.js?v=1', here.src).href;
  (document.head || document.documentElement).appendChild(script);
})();
