/* =====================================================================
   그림과 질문 노트 · 휴대폰판 도우미 (m/m.js)
   ---------------------------------------------------------------------
   m-shell.js가 PC판 페이지를 불러온 뒤 맨 끝에 이 파일을 붙여요. 하는 일:
   1) PC판 페이지로 가는 링크를 휴대폰판(m/…)으로 이어 줘요.
   2) 너무 작은 글씨를 휴대폰에서 읽히는 크기로 키워요(절기와 그림, 절기 코스).
   3) 절기와 그림: 맨 위 탭(이번 절기 · 한 해 · 가 볼 곳 · 순례 수첩)으로 한 칸씩 보여 줘요.
   4) 절기 코스: 주 고르기를 작은 단추 줄로 줄이고, 긴 칸은 '펼쳐 보기'로 접어요.
   5) 맨 아래에 'PC 화면으로 보기'를 둬요.
   PC판 파일은 바꾸지 않아요. 글은 모두 PC판 파일에서 와요. (2026-12-06)
   ===================================================================== */
(function () {
  "use strict";
  var PAGES = ["index.html", "next-week.html", "feel.html", "advent.html", "christmas.html",
    "after-epiphany.html", "lent.html", "easter.html", "after-pentecost.html"];
  var SEASONS = ["advent", "christmas", "after-epiphany", "lent", "easter", "after-pentecost"];
  var file = location.pathname.split("/").pop() || "index.html";
  if (PAGES.indexOf(file) < 0) file = "index.html";
  var key = file.replace(/\.html$/, "");
  var ROOT = new URL("../", location.href).href;     // 사이트 맨 위 주소(…/)
  var ROOT_PATH = new URL(ROOT).pathname;
  var MROOT = ROOT + "m/";
  var EN = /(?:^|[?&])lang=en(?:&|$)/.test(location.search.slice(1)) || location.hash === "#en";
  var html = document.documentElement;
  html.classList.add("m-mobile", "m-" + key);
  if (SEASONS.indexOf(key) >= 0) html.classList.add("m-season");

  /* ---------- 1) 링크: PC판 페이지로 가는 링크는 휴대폰판으로 ---------- */
  document.addEventListener("click", function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || a.hasAttribute("data-m-pc") || a.hasAttribute("download")) return;
    var raw = a.getAttribute("href") || "";
    if (raw.charAt(0) === "#") {
      /* base 때문에 '#…'이 PC판 첫 화면으로 가지 않게, 이 페이지 안에서만 움직여요 */
      e.preventDefault();
      if (raw === "#") return;
      if (location.hash !== raw) location.hash = raw;
      else { var t = document.getElementById(decodeURIComponent(raw.slice(1))); if (t) t.scrollIntoView({ block: "start" }); }
      return;
    }
    if (a.target && a.target !== "_self") return;
    var u;
    try { u = new URL(a.href); } catch (x) { return; }
    if (u.origin !== location.origin || u.pathname.indexOf(ROOT_PATH) !== 0) return;
    var rest = u.pathname.slice(ROOT_PATH.length) || "index.html";
    if (PAGES.indexOf(rest) < 0) return;
    e.preventDefault();
    location.href = MROOT + rest + u.search + u.hash;
  }, true);

  /* ---------- 2) 작은 글씨 키우기 ---------- */
  var SKIP = "svg, .m-tabs, nav.weeks, .stamps, .stamp, .ring, .candles, .pill, .nw-try, .chip, .tag-chip";
  function bumpIn(root) {
    if (!root || !root.querySelectorAll) return;
    var list = root.querySelectorAll("p, li, span, div, a, summary, figcaption, small, b, strong, em, label, dd, dt, td, h4, h5");
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.__mfs) continue;
      el.__mfs = 1;
      if (el.closest(SKIP)) continue;
      var own = 0;
      for (var c = el.firstChild; c; c = c.nextSibling) if (c.nodeType === 3) own += c.nodeValue.replace(/\s+/g, "").length;
      if (own < 2) continue;
      var fs = parseFloat(getComputedStyle(el).fontSize);
      if (!fs) continue;
      var len = (el.textContent || "").replace(/\s+/g, " ").trim().length;
      var want = len >= 24 ? 16 : len >= 10 ? 14.5 : 13.5;
      if (fs < want - 0.2) {
        el.style.fontSize = want + "px";
        if (len >= 24) el.style.lineHeight = "1.7";
      }
    }
  }

  /* ---------- 3) 절기와 그림: 탭 ---------- */
  var FEEL_MAP = { stage: "season", scenes: "season", year: "year", month: "year", plan: "year", events: "year", go: "go", book: "book", ownSec: "book" };
  function feelTabs() {
    var page = document.getElementById("page");
    if (!page || page.querySelector(".m-tabs")) return;
    var T = EN ? [["season", "This season"], ["year", "The year"], ["go", "Places to go"], ["book", "Pilgrim book"]]
               : [["season", "이번 절기"], ["year", "한 해"], ["go", "가 볼 곳"], ["book", "순례 수첩"]];
    var nav = document.createElement("nav");
    nav.className = "m-tabs";
    nav.setAttribute("aria-label", EN ? "Choose a section" : "칸 고르기");
    nav.innerHTML = T.map(function (t) { return '<button type="button" data-mtab="' + t[0] + '" aria-pressed="false">' + t[1] + "</button>"; }).join("");
    var after = page.querySelector("nav.rooms") || page.querySelector("header");
    if (after) after.insertAdjacentElement("afterend", nav); else page.insertBefore(nav, page.firstChild);
    Object.keys(FEEL_MAP).forEach(function (id) { var s = document.getElementById(id); if (s) s.setAttribute("data-mgroup", FEEL_MAP[id]); });
    function show(k, scroll) {
      html.setAttribute("data-mtab", k);
      [].forEach.call(nav.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-mtab") === k ? "true" : "false"); });
      try { sessionStorage.setItem("m-feel-tab", k); } catch (e) {}
      if (scroll) window.scrollTo({ top: Math.max(0, nav.offsetTop - 4), behavior: "auto" });
      setTimeout(function () { bumpIn(page); }, 60);
    }
    nav.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button[data-mtab]") : null;
      if (b) show(b.getAttribute("data-mtab"), true);
    });
    function fromHash() { var g = FEEL_MAP[location.hash.slice(1)]; if (g) { show(g, false); var s = document.getElementById(location.hash.slice(1)); if (s) setTimeout(function () { s.scrollIntoView({ block: "start" }); }, 30); } return !!g; }
    window.addEventListener("hashchange", fromHash);
    if (!fromHash()) {
      var last = null;
      try { last = sessionStorage.getItem("m-feel-tab"); } catch (e) {}
      show(last && /^(season|year|go|book)$/.test(last) ? last : "season", false);
    }
  }

  /* ---------- 4) 절기 코스: 긴 칸 접기 ---------- */
  var FOLD = "section.blk.look, section.era, section.qpb-sister, section.blk.more";
  function seasonFold() {
    var secs = document.querySelectorAll("article.card .txt > section");
    [].forEach.call(secs, function (sec) {
      if (sec.__mfold || !sec.matches(FOLD) || !sec.firstElementChild) return;
      sec.__mfold = 1;
      sec.classList.add("m-fold");
      var b = document.createElement("button");
      b.type = "button";
      b.className = "m-fold-btn";
      b.setAttribute("aria-expanded", "false");
      b.textContent = EN ? "Show more" : "펼쳐 보기";
      b.addEventListener("click", function () {
        var open = sec.classList.toggle("m-open");
        b.setAttribute("aria-expanded", open ? "true" : "false");
        b.textContent = open ? (EN ? "Fold" : "접기") : (EN ? "Show more" : "펼쳐 보기");
        if (open) bumpIn(sec);
      });
      sec.appendChild(b);
    });
  }

  /* ---------- 5) PC 화면으로 보기 ---------- */
  function pcLink() {
    if (document.querySelector(".m-pc")) return;
    var p = document.createElement("p");
    p.className = "m-pc";
    var a = document.createElement("a");
    a.setAttribute("data-m-pc", "");
    a.href = ROOT + file + location.search + location.hash;
    a.textContent = EN ? "View the desktop version" : "PC 화면으로 보기";
    a.addEventListener("click", function () {
      a.href = ROOT + file + location.search + location.hash;            // 지금 보던 자리 그대로
      try { localStorage.setItem("qp-prefer-pc", "1"); } catch (e) {}   // 다음부터 휴대폰판으로 넘기지 않기
    });
    p.appendChild(a);
    var foot = document.querySelector("footer");
    (foot || document.body).appendChild(p);
  }

  /* ---------- 시작 ---------- */
  var BUMP = key === "feel" || html.classList.contains("m-season");
  function tick() {
    if (key === "feel") feelTabs();
    if (html.classList.contains("m-season")) seasonFold();
    if (BUMP) bumpIn(document.body);
  }
  function start() {
    tick();
    pcLink();
    var pend = null;
    new MutationObserver(function () {
      if (pend) return;
      pend = setTimeout(function () { pend = null; tick(); }, 250);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
