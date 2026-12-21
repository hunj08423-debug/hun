/* =====================================================================
   그림과 질문 노트 · 같은 질문을 고민한 사람들 (qp-thinkers.js)
   ---------------------------------------------------------------------
   - 긴 지성사 본문은 자매 사이트 cardbook 특별 카드(/study/*.html)로 이관
   - hun/ 내부에서는 슬림한 초상 썸네일 + 한 줄 소개 + cardbook 직행 링크 행으로만 경량 표시
   - 한·영 전환, 글자 크게 모드(48px 터치), 원클릭 링크 복사 및 구 '?pack=' 호환 지원
   ===================================================================== */
(function () {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function isEn() {
    if (window.QP_LANG === "en") return true;
    return document.documentElement.lang === "en";
  }

  function cardbookBase() {
    if (window.QPBridge && typeof window.QPBridge.sisterBases === "function") {
      return window.QPBridge.sisterBases().cardbook;
    }
    var cfg = window.QP_SITE || {};
    var u = String(cfg.cardbookUrl || "https://christculture.net/").trim();
    return u.endsWith("/") ? u : u + "/";
  }

  var THINKERS = [
    {
      id: "thinker-augustine",
      slug: "augustine",
      thumb: "https://christculture.net/_read/n/img/thinkers/augustine-botticelli.jpg",
      pos: "50% 22%",
      topics: ["creation", "inerrancy"],
      ko: {
        name: "아우구스티누스",
        era: "415년경 · 히포 주교",
        desc: "관측된 자연·천문의 이치 앞에서 성경 구절을 방패 삼아 억지로 우기지 말라고 당부한 『창세기 문자적 주해』의 기록"
      },
      en: {
        name: "Augustine of Hippo",
        era: "c. 415 · Bishop of Hippo",
        desc: "Warned fellow believers in The Literal Meaning of Genesis never to argue recklessly against observed astronomy with isolated verses."
      }
    },
    {
      id: "thinker-pascal",
      slug: "pascal",
      thumb: "https://christculture.net/_read/n/img/thinkers/pascal-portrait.jpg",
      pos: "50% 24%",
      topics: ["loaves", "fade", "prayer"],
      ko: {
        name: "블레즈 파스칼",
        era: "1654–1658년 · 수학자·물리학자",
        desc: "기계식 계산기와 확률론을 개척하면서, 기하학의 증명만으로는 다 담을 수 없는 마음의 이유를 남긴 『팡세』"
      },
      en: {
        name: "Blaise Pascal",
        era: "1654–1658 · Mathematician & Physicist",
        desc: "Built the first mechanical calculator and co-founded probability while recording the quiet reasons of the heart in his Pensées."
      }
    },
    {
      id: "thinker-maxwell",
      slug: "maxwell",
      thumb: "https://christculture.net/_read/n/img/thinkers/maxwell-portrait.jpg",
      pos: "50% 22%",
      topics: ["creation", "loaves"],
      ko: {
        name: "제임스 클러크 맥스웰",
        era: "1876년 11월 22일 서한 · 물리학자",
        desc: "전자기 방정식을 세우고 노동자를 위한 저녁 강좌에서도 가르치며, 유행하는 과학 가설에 성경을 억지로 묶지 말라 적은 편지"
      },
      en: {
        name: "James Clerk Maxwell",
        era: "Letter of Nov 22, 1876 · Physicist",
        desc: "Unified electromagnetism and taught night classes for working men, advising clergy never to tie Scripture to shifting scientific hypotheses."
      }
    },
    {
      id: "thinker-lemaitre",
      slug: "lemaitre",
      thumb: "https://christculture.net/_read/n/img/thinkers/lemaitre-einstein-1933.jpg",
      pos: "46% 24%",
      topics: ["creation", "inerrancy"],
      ko: {
        name: "조르주 르메트르",
        era: "1933 · 1951년 · 천체물리학자·사제",
        desc: "팽창 우주론(빅뱅 이론의 기초)을 세우고도 물리학 이론을 신앙 증명의 도구로 쓰지 말라고 구분한 과학자"
      },
      en: {
        name: "Georges Lemaître",
        era: "1933 & 1951 · Astrophysicist & Priest",
        desc: "Proposed the expanding universe yet insisted physical cosmology and Christian faith operate on distinct, mutually respectful levels."
      }
    },
    {
      id: "thinker-dostoevsky-weil",
      slug: "dostoevsky-weil",
      thumb: "https://christculture.net/_read/n/img/thinkers/dostoevsky-perov-1872.jpg",
      pos: "50% 20%",
      topics: ["suffer", "fade", "prayer"],
      ko: {
        name: "도스토옙스키와 시몬 베유",
        era: "1880 · 1942년 · 작가·철학자",
        desc: "이해할 수 없는 고통 앞에서 섣부른 교리 설명을 거두고 ‘당신은 무엇 때문에 아픈가요’라며 곁에 머문 두 권의 노트"
      },
      en: {
        name: "Fyodor Dostoevsky & Simone Weil",
        era: "1880 & 1942 · Writer & Philosopher",
        desc: "Refused cheap religious clichés before human suffering, choosing quiet attention beside those who hurt."
      }
    }
  ];

  /* 카드북에 아직 올리지 않은 특별 카드는 빈 링크가 되지 않도록 잠시 숨김 (2026-11-30)
     - 르메트르: 나중에 넣기로 함 / 도스토옙스키와 시몬 베유: 카드북 공개 전
     - 카드북에 study/<slug>.html 을 올린 뒤 아래 목록에서 지우면 다시 나타납니다 */
  var HOLD = ["thinker-lemaitre", "thinker-dostoevsky-weil"];
  THINKERS = THINKERS.filter(function (t) { return HOLD.indexOf(t.id) < 0; });

  var BY_ID = {};
  var TOPIC_MAP = {};
  THINKERS.forEach(function (t) {
    BY_ID[t.id] = t;
    (t.topics || []).forEach(function (tp) {
      if (!TOPIC_MAP[tp]) TOPIC_MAP[tp] = [];
      TOPIC_MAP[tp].push(t);
    });
  });

  function studyUrls(slug) {
    var base = cardbookBase() + "study/" + encodeURIComponent(slug) + ".html";
    return {
      base: base,
      kid: base + "?kid=1",
      full: base + "?fullscreen=1"
    };
  }

  function injectStyles() {
    if (document.getElementById("qp-thinkers-css")) return;
    var st = document.createElement("style");
    st.id = "qp-thinkers-css";
    st.textContent = [
      ".qpt-strip{background:#181A20;color:#F4F0E6;border-radius:10px;padding:16px 18px;display:flex;flex-direction:column;gap:10px}",
      ".qpt-strip-hd{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:4px 12px;padding-bottom:8px;border-bottom:1px solid rgba(244,240,230,.14)}",
      ".qpt-strip-t{font-family:var(--font-head,serif);font-size:1.05rem;font-weight:700;color:#FAF7F0;margin:0}",
      ".qpt-strip-s{font-size:0.8rem;color:#B8B2A4}",
      ".qpt-rows{display:flex;flex-direction:column}",
      ".qpt-row{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px 14px;align-items:center;padding:10px 0;border-top:1px solid rgba(244,240,230,.11)}",
      ".qpt-row:first-child{border-top:0;padding-top:2px}",
      ".qpt-row:last-child{padding-bottom:2px}",
      "@media (max-width:680px){.qpt-row{grid-template-columns:42px minmax(0,1fr)}.qpt-acts{grid-column:1/-1;padding-left:54px}}",
      "@media (max-width:420px){.qpt-acts{padding-left:0}}",
      "html.big .qpt-row{grid-template-columns:44px minmax(0,1fr)}",
      "html.big .qpt-acts{grid-column:1/-1}",
      ".qpt-ava{width:44px;height:54px;border-radius:5px;object-fit:cover;display:block;background:#101216;border:1px solid rgba(244,240,230,.16)}",
      ".qpt-main{display:flex;flex-direction:column;gap:2px;min-width:0}",
      ".qpt-top{display:flex;align-items:baseline;flex-wrap:wrap;gap:4px 8px}",
      ".qpt-nm{font-family:var(--font-head,serif);font-size:0.98rem;font-weight:700;color:#FAF7F0;text-decoration:none}",
      ".qpt-nm:hover{text-decoration:underline;color:#E5C28E}",
      ".qpt-era{font-size:0.77rem;font-weight:600;color:#CFA56E}",
      ".qpt-desc{margin:0;font-size:0.86rem;line-height:1.5;color:#CAC4B6;word-break:keep-all}",
      ".qpt-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px}",
      ".qpt-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0.4rem 0.82rem;border-radius:6px;border:1px solid rgba(244,240,230,.24);background:rgba(244,240,230,.06);color:#F4F0E6;font-family:var(--font-body,sans-serif);font-size:0.82rem;font-weight:600;text-decoration:none;cursor:pointer;white-space:nowrap;transition:border-color .15s,background-color .15s}",
      ".qpt-btn:hover{border-color:#CFA56E;background:rgba(207,165,110,.15);color:#FAF7F0}",
      ".qpt-btn.primary{border-color:rgba(207,165,110,.55);color:#EAD0A6;font-weight:700}",
      ".qpt-btn.copied{border-color:#95BDAE;color:#BEE3D4}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function rowHtml(t, en) {
    var tx = en ? t.en : t.ko;
    var u = studyUrls(t.slug);
    return '<div class="qpt-row">' +
      '<img class="qpt-ava" decoding="async" src="' + esc(t.thumb) + '" alt="' + esc(tx.name) + '" style="object-position:' + esc(t.pos || "50% 22%") + '">' +
      '<div class="qpt-main">' +
        '<div class="qpt-top">' +
          '<a class="qpt-nm" href="' + esc(u.base) + '" target="_blank" rel="noopener noreferrer">' + esc(tx.name) + '</a>' +
          '<span class="qpt-era">' + esc(tx.era) + '</span>' +
        '</div>' +
        '<p class="qpt-desc">' + esc(tx.desc) + '</p>' +
      '</div>' +
      '<div class="qpt-acts">' +
        '<a class="qpt-btn primary" href="' + esc(u.kid) + '" target="_blank" rel="noopener noreferrer">' + esc(en ? "Easy Read ↗" : "쉽게 읽기 ↗") + '</a>' +
        '<a class="qpt-btn" href="' + esc(u.full) + '" target="_blank" rel="noopener noreferrer">' + esc(en ? "Fullscreen ↗" : "전체 화면 ↗") + '</a>' +
        '<button type="button" class="qpt-btn" data-copy-url="' + esc(u.base) + '">' + esc(en ? "Copy Link" : "링크 복사") + '</button>' +
      '</div>' +
    '</div>';
  }

  function shouldShow(topicId, langId) {
    if (topicId && TOPIC_MAP[topicId] && TOPIC_MAP[topicId].length) return true;
    if (langId === "reason") return true;
    return false;
  }

  function listFor(topicId, langId) {
    if (topicId && TOPIC_MAP[topicId] && TOPIC_MAP[topicId].length) return TOPIC_MAP[topicId];
    if (langId === "reason") return [BY_ID["thinker-augustine"], BY_ID["thinker-maxwell"]];
    return [];
  }

  function drawerHtml(opts) {
    opts = opts || {};
    injectStyles();
    var en = opts.en != null ? !!opts.en : isEn();
    var list = listFor(opts.topicId || "", opts.langId || "");
    if (!list.length) return "";
    return '<div class="qpt-strip" data-no-tr>' +
      '<div class="qpt-strip-hd">' +
        '<h3 class="qpt-strip-t">' + esc(en ? "People Who Wrestled with the Same Question" : "같은 질문을 고민한 사람들") + '</h3>' +
        '<span class="qpt-strip-s">' + esc(en ? "Opens in Culture Cardbook" : "문화 카드북 특별 카드") + '</span>' +
      '</div>' +
      '<div class="qpt-rows">' +
        list.map(function (t) { return rowHtml(t, en); }).join("") +
      '</div>' +
    '</div>';
  }

  /* 구 '?pack=' 호환용 단일 행 렌더링 */
  function packCardHtml(id, opts) {
    var t = BY_ID[id];
    if (!t) return "";
    injectStyles();
    var en = opts && opts.en != null ? !!opts.en : isEn();
    return '<div class="qpt-strip" data-no-tr><div class="qpt-rows">' + rowHtml(t, en) + '</div></div>';
  }

  window.QPThinkers = {
    all: function () { return THINKERS.slice(); },
    byId: function (id) { return BY_ID[id] || null; },
    shouldShow: shouldShow,
    drawerHtml: drawerHtml,
    packCardHtml: packCardHtml
  };
})();
