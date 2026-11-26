/* =====================================================================
   그림과 질문 노트 · 징검다리 자료함 & 나눔 카드 & 자매 사이트 브리지 (qp-bridge.js)
   ---------------------------------------------------------------------
   - cardbook / vcs-ko / bible-journey (읽기 전용 자매 사이트) 경로·썸네일·메타데이터 연결
   - 질문과 대화: 갤러리형 2열 '징검다리 자료함', 접이식 '선생님 참고 팁', 하단 플로팅 나눔 바, '?pack=' 대상별 분리 뷰
   - 절기와 그림 & 6개 절기 코스: 절기·명화·장소별 자매 사이트 갤러리 카드, 글자 크기·한영 동기화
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
    if (typeof location !== "undefined" && location.hash === "#en" && window.FEEL_EN) return true;
    return document.documentElement.lang === "en";
  }

  /* ---------- 로컬 테스트 / 배포 자매 사이트 주소 해석 ---------- */
  function useLocalSisters() {
    try {
      var host = location.hostname;
      var onLocal = host === "localhost" || host === "127.0.0.1" || host === "[::1]";
      var sp = new URLSearchParams(location.search);
      if (sp.get("localSisters") === "1") { try { sessionStorage.setItem("qp-local-sisters", "1"); } catch (e) {} return true; }
      if (sp.get("localSisters") === "0") { try { sessionStorage.removeItem("qp-local-sisters"); } catch (e) {} return false; }
      if (!onLocal) return false;
      var saved = "";
      try { saved = sessionStorage.getItem("qp-local-sisters") || ""; } catch (e) {}
      var cfg = window.QP_SITE || {};
      return !!(cfg.useLocalSisters || saved === "1");
    } catch (e) { return false; }
  }

  function slash(u) {
    u = String(u || "").trim();
    return u ? (u.endsWith("/") ? u : u + "/") : "";
  }

  function sisterBases() {
    var cfg = window.QP_SITE || {};
    var loc = (useLocalSisters() && cfg.localSisters) || {};
    return {
      cardbook: slash(loc.cardbookUrl || cfg.cardbookUrl || "https://cardbook.hunji08423.workers.dev/"),
      vcsKo: slash(loc.vcsKoUrl || cfg.vcsKoUrl || "https://hunj08423-debug.github.io/vcs-ko/"),
      bibleJourney: slash(loc.bibleJourneyUrl || cfg.bibleJourneyUrl || "https://hunj08423-debug.github.io/bible-journey/")
    };
  }

  function cardbookUrl(id, deep, kid) {
    var b = sisterBases().cardbook;
    if (deep) return b + "deep/" + encodeURIComponent(id) + ".html" + (kid ? "?kid=1" : "");
    return b + (kid ? "?kid=1" : "") + "#c-" + encodeURIComponent(id);
  }

  function cardbookThumbUrl(id) {
    return sisterBases().cardbook + "img/c/" + encodeURIComponent(id) + ".webp";
  }

  function vcsKoUrl(target) {
    return sisterBases().vcsKo + String(target || "annunciation.html").replace(/^\//, "");
  }

  function vcsThumbUrl(rel) {
    return sisterBases().vcsKo + String(rel || "img/annunciation/simone-1400.jpg").replace(/^\//, "");
  }

  function bibleJourneyUrl(passage) {
    return sisterBases().bibleJourney + "?passage=" + encodeURIComponent(passage || "");
  }

  function bskoreaBookUrl(passage) {
    var m = /^([A-Z0-9]+)\.(\d+)/.exec(String(passage || ""));
    if (!m) return "https://www.bskorea.or.kr/";
    return "https://bible.bskorea.or.kr/bible/NKRV/" + m[1] + "." + m[2];
  }

  function webBibleUrl(passage) {
    var map = { GEN: "genesis", EXO: "exodus", LEV: "leviticus", DEU: "deuteronomy", JOS: "joshua", PSA: "psalms", ISA: "isaiah", MAT: "matthew", MRK: "mark", LUK: "luke", JHN: "john", ACT: "acts", ROM: "romans", REV: "revelation" };
    var m = /^([A-Z0-9]+)\.(\d+)/.exec(String(passage || ""));
    if (!m || !map[m[1]]) return "https://biblehub.com/web/luke/1.htm";
    return "https://biblehub.com/web/" + map[m[1]] + "/" + m[2] + ".htm";
  }

  function practiceLink(opts, en) {
    var p = [];
    if (opts && opts.scene) p.push("scene=" + encodeURIComponent(opts.scene));
    else if (opts && opts.q) { p.push("view=prep"); p.push("q=" + encodeURIComponent(opts.q)); }
    else if (opts && opts.topic) { p.push("view=state"); p.push("topic=" + encodeURIComponent(opts.topic)); }
    if (en) p.push("lang=en");
    try { if (new URLSearchParams(location.search).get("localSisters") === "1") p.push("localSisters=1"); } catch (e) {}
    return "./" + (p.length ? "?" + p.join("&") : "");
  }

  /* ---------- 세이지·골드 미니멀 SVG 일러스트 엠블럼 & 오프라인 폴백 ---------- */
  var EMBLEMS = {
    art: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#EEF4F2"/><path d="M18 48V27a14 14 0 0 1 28 0v21Z" fill="#FAF7F0" stroke="#0F5E55" stroke-width="1.8"/><path d="M22 48c4-7 9-10 14-6 3-3 7-2 10 6" fill="none" stroke="#0F5E55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="32" cy="24" r="3.2" fill="#B58B3B"/><path d="M32 17v2.2M32 28.8V31M25 24h2.2M36.8 24H39" stroke="#B58B3B" stroke-width="1.4" stroke-linecap="round"/></svg>',
    bible: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#EEF4F2"/><path d="M14 20c6-2 13-1.5 18 2v24c-5-3.2-12-3.6-18-1.8V20Zm36 0c-6-2-13-1.5-18 2v24c5-3.2 12-3.6 18-1.8V20Z" fill="#FAF7F0" stroke="#0F5E55" stroke-width="1.8" stroke-linejoin="round"/><path d="M32 22v24" stroke="#0F5E55" stroke-width="1.6"/><path d="M39 20v12l3-2.4 3 2.4V20" fill="#B58B3B" opacity=".9"/><path d="M19 27h8M19 32h8M19 37h6" stroke="#0F5E55" stroke-width="1.3" stroke-linecap="round" opacity=".65"/></svg>',
    stars: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#EBF2F0"/><circle cx="32" cy="32" r="18" fill="#FAF7F0" stroke="#0F5E55" stroke-width="1.6" stroke-dasharray="3 3"/><ellipse cx="32" cy="32" rx="21" ry="9" transform="rotate(-24 32 32)" fill="none" stroke="#0F5E55" stroke-width="1.5"/><path d="M32 17l2.3 5.7 5.7 2.3-5.7 2.3L32 33l-2.3-5.7L24 25l5.7-2.3Z" fill="#B58B3B"/><circle cx="21" cy="40" r="1.8" fill="#0F5E55"/><circle cx="43" cy="22" r="1.6" fill="#0F5E55"/></svg>',
    columns: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#EEF4F2"/><path d="M15 24l17-9 17 9H15Z" fill="#FAF7F0" stroke="#0F5E55" stroke-width="1.8" stroke-linejoin="round"/><path d="M17 46h30M14 49.5h36" stroke="#0F5E55" stroke-width="1.8" stroke-linecap="round"/><path d="M22 26v18M32 26v18M42 26v18" stroke="#0F5E55" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="20" r="2" fill="#B58B3B"/></svg>',
    magnifier: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#EEF4F2"/><circle cx="29" cy="28" r="12.5" fill="#FAF7F0" stroke="#0F5E55" stroke-width="2"/><path d="M38 37l10 10" stroke="#0F5E55" stroke-width="2.6" stroke-linecap="round"/><path d="M25 31c2-5 6-7 9-7-1 5-3 8-9 7Z" fill="#B58B3B" opacity=".88"/><path d="M24 32c3-2 6-4 9-7" stroke="#0F5E55" stroke-width="1.3" stroke-linecap="round"/></svg>',
    landscape: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#EEF4F2"/><rect x="13" y="14" width="38" height="36" rx="8" fill="#FAF7F0" stroke="#0F5E55" stroke-width="1.7"/><path d="M14 41c7-5 14-5 21 0s10 4 15-1" fill="none" stroke="#0F5E55" stroke-width="1.6" stroke-linecap="round"/><path d="M27 49c1-5 5-8 9-11 3-2.5 3-5 0-7" fill="none" stroke="#B58B3B" stroke-width="1.7" stroke-linecap="round"/><path d="M40 21l1.5 3.5L45 26l-3.5 1.5L40 31l-1.5-3.5L35 26l3.5-1.5Z" fill="#B58B3B"/></svg>',
    care: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#EEF4F2"/><circle cx="32" cy="31" r="16" fill="#FAF7F0" stroke="#0F5E55" stroke-width="1.6"/><path d="M32 40s-9.5-5.8-9.5-12a5.4 5.4 0 0 1 9.5-3.4A5.4 5.4 0 0 1 41.5 28c0 6.2-9.5 12-9.5 12Z" fill="#B58B3B" opacity=".28" stroke="#0F5E55" stroke-width="1.7" stroke-linejoin="round"/><circle cx="32" cy="21" r="1.8" fill="#B58B3B"/></svg>',
    dialogue: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#EEF4F2"/><path d="M16 21h22a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H25l-7 5v-5h-2a5 5 0 0 1-5-5V26a5 5 0 0 1 5-5Z" fill="#FAF7F0" stroke="#0F5E55" stroke-width="1.7" stroke-linejoin="round"/><circle cx="23" cy="31" r="1.7" fill="#0F5E55"/><circle cx="29" cy="31" r="1.7" fill="#B58B3B"/><circle cx="35" cy="31" r="1.7" fill="#0F5E55"/></svg>'
  };

  function thumbHtml(item) {
    var svg = EMBLEMS[item.emblem || "art"] || EMBLEMS.art;
    var pos = item.pos || "50% 50%";
    var fbAttr = item.fallbackUrl ? ' data-fallback="' + esc(item.fallbackUrl) + '"' : "";
    var imgTag = item.thumbUrl
      ? '<img class="qpb-img" loading="lazy" decoding="async" src="' + esc(item.thumbUrl) + '"' + fbAttr + ' alt="" style="object-position:' + esc(pos) + '">'
      : "";
    return '<span class="qpb-thumb" aria-hidden="true">' + svg + imgTag + '</span>';
  }

  /* 16:9 전시 초대장 쇼케이스용 와이드 캔버스 배경 & 로컬 명화 폴백 */
  var WIDE_BACKDROP_SVG = '<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs><linearGradient id="qpbWg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0E1726"/><stop offset="55%" stop-color="#172A3A"/><stop offset="100%" stop-color="#19332D"/></linearGradient></defs>' +
    '<rect width="320" height="180" fill="url(#qpbWg)"/>' +
    '<circle cx="248" cy="44" r="34" fill="#F0C777" opacity=".12"/>' +
    '<circle cx="248" cy="44" r="3.2" fill="#F3D48E" opacity=".85"/>' +
    '<circle cx="76" cy="38" r="1.6" fill="#DCE8F5" opacity=".65"/><circle cx="132" cy="26" r="1.3" fill="#DCE8F5" opacity=".5"/><circle cx="196" cy="58" r="1.5" fill="#F3D48E" opacity=".6"/>' +
    '<path d="M0 144 Q82 114 164 136 T320 126 L320 180 L0 180 Z" fill="#0B131E" opacity=".55"/>' +
  '</svg>';

  var LOCAL_CB_FALLBACK = {
    "adv-annunciation": "img/angelico.jpg", "ren-annunciation": "img/angelico.jpg", "hl-nazareth": "img/era1-nazareth-spring.jpg",
    "adv-calendar": "img/wreath-2.jpg", "adv-nicholas": "img/nicholas-1.jpg", "lig-wreath": "img/wreath-1.jpg",
    "lig-lucia": "img/lucia-1.jpg", "lig-parol": "img/lantern-1.jpg", "mor-christingle": "img/christingle-1.jpg",
    "mor-star": "img/star-1.jpg", "cus-greccio": "img/manger-1.jpg", "hl-olivewood": "img/manger-3.jpg",
    "sil-truce": "img/carol-1.jpg", "ksg-saebyeok": "img/carol-2.jpg", "tb-vasilopita": "img/vasilopita-1.jpg",
    "bet-door": "img/xcolor1-nativity-church.jpg", "bet-star": "img/xera1-church-light.jpg", "bet-giotto": "img/xmas3-giotto.jpg",
    "mad-vladimir": "img/advent3-rublev.jpg", "nat-latour": "img/latour.jpg", "nat-honthorst": "img/xmas1-geertgen.jpg",
    "orth-nativity": "img/nativity-1.jpg", "orth-trinity": "img/pt1-rublev.jpg", "bq-thomas": "img/thomas.jpg",
    "hand-prodigal": "img/prodigal.jpg", "ren-isenheim": "img/isenheim-rise.jpg", "bq-elgreco": "img/elgreco.jpg",
    "bq-angelus": "img/millet.jpg", "care-vangogh": "img/pt3-vangogh.jpg", "il-moralisee": "img/illum-2.jpg",
    "il-kells": "img/illum-1.jpg", "book-sinaiticus": "img/illum-4.jpg", "ob-qumran": "img/illum-3.jpg",
    "bb-ehrman": "img/illum-4.jpg", "bb-barton": "img/illum-5.jpg", "or-creation": "img/creation-1.jpg",
    "sai-assisi": "img/animals-1.jpg", "sai-hildegard": "img/creation-5.jpg", "sf-sagrada": "img/sagrada-1.jpg",
    "kp-ganghwa": "img/ganghwa-1.jpg", "kp-jeongdong": "img/jeongdong-1.jpg", "kc-jeondong": "img/thanks-1.jpg",
    "kor-hulbert": "img/yanghwajin-1.jpg", "km-bskorea": "img/treasure-1.jpg", "kl-seoseopyeong": "img/yangnim-1.jpg",
    "kch-cheongna": "img/cheongna-1.jpg", "kch-geumsan": "img/geumsan-1.jpg", "kor-kwon": "img/kwon-1.jpg",
    "ms-macau": "img/macau-1.jpg", "hw-palm": "img/palm-1.jpg", "sh-pretzel": "img/pretzel-2.jpg",
    "eg-redeggs": "img/eggs-1.jpg", "ev-candle": "img/alleluia-1.jpg", "read-martin": "img/lentbox-3.jpg"
  };

  function bjShowcaseImg(passage) {
    var s = String(passage || "");
    if (s.indexOf("GEN.") === 0) return "img/creation-1.jpg";
    if (s.indexOf("LUK.1.") === 0) return "img/era1-nazareth-spring.jpg";
    if (s.indexOf("LUK.2.") === 0 || s.indexOf("MAT.2.") === 0) return "img/color-w4-bethlehem.jpg";
    if (s.indexOf("LUK.15.") === 0) return "img/prodigal.jpg";
    if (s.indexOf("JHN.20.") === 0 || s.indexOf("LUK.24.") === 0 || s.indexOf("MRK.16.") === 0) return "img/evr1-rolling-stone.jpg";
    if (s.indexOf("PSA.") === 0 || s.indexOf("ISA.") === 0) return "img/xcomet-halley-1986.jpg";
    return "img/ecolor4-tiberias-boat.jpg";
  }

  function extShowcaseImg(id) {
    var s = String(id || "");
    if (/nasa|faraday|biologos|cosmos|science/i.test(s)) return "img/xcomet-halley-1986.jpg";
    if (/bskorea|sbl|odyssey|bible|manuscript/i.test(s)) return "img/illum-2.jpg";
    return "img/pt2-rembrandt.jpg";
  }

  /* ---------- 1. cardbook 검증 카드 레지스트리 (실물 WebP 썸네일 초점 좌표 + 열린 질문) ---------- */
  var CB_CV = {
    "aa-kimkichang":[60,55],"adv-annunciation":[55,50],"adv-calendar":[50,50],"adv-nicholas":[50,35],"an-jw":[50,50],"ath-chora":[55,50],"bal-decani":[55,50],"bb-barton":[50,45],"bb-ehrman":[50,50],"bet-door":[60,85],"bet-giotto":[55,50],"bet-star":[55,65],"book-sinaiticus":[45,50],"bq-angelus":[50,55],"bq-elgreco":[50,40],"bq-thomas":[42,45],"care-vangogh":[42,50],"cl-gods":[5,50],"cus-greccio":[55,60],"dis-pilgrim":[50,50],"eg-redeggs":[50,50],"egy-holyfamily":[40,50],"el-silence":[55,45],"epi-chalk":[50,30],"epi-timkat":[55,50],"ev-candle":[62,50],"gen-servetus":[55,40],"gr-babette":[50,50],"hand-adam":[38,45],"hand-durer":[32,46],"hand-matthew":[50,45],"hand-prodigal":[26,50],"hl-nazareth":[65,50],"hl-olivewood":[50,15],"hw-palm":[45,55],"hymn-well":[50,50],"ic-pilgrim":[5,50],"il-kells":[50,40],"il-moralisee":[58,45],"jf-chosen":[50,50],"kb2-common":[50,40],"kb2-saehangeul":[50,50],"kch-cheongna":[50,55],"kch-geumsan":[45,55],"kc-jeondong":[62,50],"kc-myeongdong":[42,55],"kl-seoseopyeong":[50,55],"kl-sonyangwon":[45,50],"km-bskorea":[50,45],"kor-hulbert":[55,35],"kor-kwon":[55,45],"kor-sorokdo":[42,55],"kp-ganghwa":[50,50],"kp-jeongdong":[65,50],"ksg-saebyeok":[50,50],"lib-strahov":[68,50],"lig-lucia":[50,40],"lig-parol":[45,45],"lig-wreath":[50,50],"mad-vladimir":[50,35],"mor-christingle":[45,55],"mor-star":[35,45],"ms-macau":[50,40],"nat-honthorst":[60,50],"nat-latour":[55,50],"ob-qumran":[50,45],"or-creation":[50,40],"or-faure":[75,50],"orth-nativity":[50,50],"orth-trinity":[48,45],"pas-supper":[50,50],"pil-taize":[50,50],"read-martin":[50,50],"ren-annunciation":[60,45],"ren-isenheim":[48,45],"ren-maesta":[50,50],"rus-theophanes":[50,40],"sai-assisi":[45,50],"sai-hildegard":[50,45],"sb-anne":[50,50],"sb-narnia":[42,50],"sf-sagrada":[50,50],"sh-forgive":[48,50],"sh-pretzel":[65,45],"sil-truce":[50,55],"tb-vasilopita":[50,50]
  };

  /* 교사용 참고 팁이 특히 도움이 되는 일부 카드만 접이식 노트를 둡니다 */
  var CB_TIP = {
    "ob-qumran": ["사본·고고학 연구가 성경을 위협하는 것이 아니라 본문의 오랜 전승을 더 투명하게 보여 준다는 점을 차분히 짚어 줄 때 좋습니다.", "Helpful for showing that archaeology and manuscript discovery illuminate Scripture rather than threatening faith."],
    "book-sinaiticus": ["옛 사본에는 필사 흔적과 교정 자국이 그대로 남아 있어, 학자들이 숨기지 않고 본문을 연구해 왔음을 보여 주기 좋습니다.", "Shows how scholars study handwritten manuscripts openly rather than hiding textual history."],
    "bb-ehrman": ["인터넷 ‘성경 모순·조작’ 영상에 놀란 학생에게, 본문비평이 이미 수백 년간 투명하게 다뤄 온 학문 분야임을 알려 줄 때 유용합니다.", "Useful when online ‘Bible contradiction’ clips alarm teens—textual criticism is a transparent, established field."],
    "bb-barton": ["교단마다 성경 영감의 세부를 설명하는 결이 다를 수 있으니, 우리 교회의 신앙고백을 존중하며 역사적 배경으로 함께 읽어 주세요.", "Churches explain inspiration in varied ways; read alongside your congregation’s confession."],
    "il-moralisee": ["과학 법칙과 창조 신앙을 대립시키지 않고 우주의 질서를 함께 바라보게 돕는 중세 성화입니다.", "Helps science-minded students see cosmic order and faith in conversation rather than conflict."],
    "an-jw": ["겁을 주거나 추궁하기보다, 온라인 성경 콘텐츠는 ‘어느 공동체가 만들었는지’ 어른과 함께 출처를 확인하는 습관으로 안내해 주세요.", "Instead of alarming children, practice checking together who produced an online Bible animation."],
    "kc-jeondong": ["명절 제사 갈등은 가정마다 사정이 다르므로, 역사적 아픔을 이해하되 집안 어른께 예의를 지키는 태도를 함께 이야기해 주세요.", "Every family’s holiday situation differs; pair historical context with practical respect for elders."],
    "gen-servetus": ["교회의 역사적 과오를 변명하기보다, 잘못을 정직하게 인정하고 돌아보는 성숙한 전통도 있음을 보여 줄 때 적합합니다.", "Helpful when youth point out church failures—honest repentance is part of Christian history too."],
    "el-silence": ["고난과 침묵을 깊이 다룬 문학 작품이므로 고등학생·청년 이상에게 권하며, 빠른 정답 대신 질문을 함께 머물러 줄 때 좋습니다.", "A weighty literary work best suited for older teens and young adults wrestling with suffering."]
  };

  var CB = {
    "adv-annunciation": { deep: true, ko: ["산 마르코 수도원의 「수태고지」", "계단 끝에서 만나는 천사의 인사 · 프라 안젤리코", "두 손을 가슴에 모은 천사와 마리아 중 누가 더 긴장한 표정처럼 보여?"], en: ["Fra Angelico’s Annunciation at San Marco", "A quiet greeting at the top of the monastery stairs", "Between the angel and Mary, whose expression looks more startled to you?"] },
    "adv-calendar": { deep: true, ko: ["대림절 달력", "하루에 하나씩 여는 스물네 개의 창", "성탄절까지 하루에 창문 하나씩 열 수 있다면 오늘 창 안에는 무엇이 있으면 좋겠어?"], en: ["Advent Calendar", "Twenty-four windows opened one day at a time", "If you could open one window today while waiting for Christmas, what would you hope to find inside?"] },
    "adv-nicholas": { deep: true, ko: ["성 니콜라오", "산타클로스 이야기의 뿌리가 된 주교의 몰래 선물", "누가 알아주지 않아도 몰래 선물을 두고 간다면 누구에게 무엇을 건네고 싶어?"], en: ["Saint Nicholas", "The bishop whose secret gifts inspired Santa Claus", "If you could leave a secret gift without anyone knowing it was you, whom would you surprise?"] },
    "lig-wreath": { deep: true, ko: ["비헤른의 대림절 화환", "아이들과 날마다 초를 하나씩 켜며 기다린 성탄", "해가 일찍 지는 겨울에 작은 촛불 하나씩 늘어 가면 방 안 분위기가 어떻게 달라질까?"], en: ["Wichern’s Advent Wreath", "Lighting one candle each day while waiting for Christmas", "How does lighting one more small candle each evening change the feel of a dark winter room?"] },
    "lig-lucia": { deep: true, ko: ["스웨덴의 루치아 행렬", "가장 긴 겨울밤에 촛불을 들고 노래하는 아이들", "일 년 중 밤이 제일 긴 날에 친구들이 촛불을 들고 찾아오면 어떤 기분이 들까?"], en: ["Saint Lucia Procession", "Singing with candles on the longest winter night", "How would it feel to see friends walking in with candles on the darkest night of the year?"] },
    "lig-parol": { deep: true, ko: ["필리핀의 별등 ‘파롤’", "베들레헴의 별을 닮아 창가에 거는 등불", "밤길 걷는 이웃을 위해 우리 집 창가에 등불 하나를 건다면 어떤 빛깔로 만들고 싶어?"], en: ["Philippine Parol Star Lantern", "Window lanterns shaped like the Star of Bethlehem", "If you hung a star lantern in your window for people passing by at night, what colors would you choose?"] },
    "cus-greccio": { deep: true, ko: ["그레초의 첫 성탄 구유", "말로만 듣던 베들레헴을 눈앞에 펼쳐 보인 동굴 구유", "화려한 궁전이 아니라 여물통이 놓인 동굴에 아기가 누워 있다면 어떤 냄새와 소리가 났을까?"], en: ["The First Crèche at Greccio", "Bringing a real manger, ox, and donkey into Christmas night", "What sights and sounds do you imagine around a real feeding trough instead of a royal palace?"] },
    "sil-truce": { deep: true, ko: ["1914년 성탄 휴전", "전쟁터 참호 너머로 캐럴이 울리자 총을 내려놓은 밤", "서로 총을 겨누던 군인들이 노래 한 곡에 참호 밖으로 걸어 나올 수 있었던 건 무엇 때문이었을까?"], en: ["The 1914 Christmas Truce", "When carols across the trenches stopped the gunfire for a night", "What do you think gave soldiers the courage to step out of the trenches when they heard a carol?"] },
    "tb-vasilopita": { deep: true, ko: ["바실로피타 새해 빵", "첫 조각을 어려운 이웃 몫으로 먼저 떼어 놓는 빵", "새해 첫 빵을 자를 때 내 몫보다 먼저 챙기고 싶은 사람은 누구야?"], en: ["Vasilopita New Year Bread", "Setting aside the very first slice for neighbors in need", "When cutting the first bread of the new year, whom would you want to remember first?"] },
    "bet-door": { deep: true, ko: ["예수탄생교회 ‘겸손의 문’", "어른도 허리를 굽혀야 들어갈 수 있는 베들레헴의 작은 문", "커다란 성당 입구를 왜 어른도 허리를 숙여야만 들어갈 수 있게 낮췄을까?"], en: ["The Door of Humility in Bethlehem", "A church entrance so low everyone bows to enter", "Why do you think the entrance was built so low that even grown-ups have to bow to step inside?"] },
    "bet-star": { deep: true, ko: ["탄생 동굴의 은빛 별", "베들레헴 예수탄생교회 지하 동굴 바닥의 별 표시", "수천 년 뒤까지 사람들이 이 작은 지하 동굴 자리를 찾아오는 이유는 뭘까?"], en: ["The Silver Star in the Grotto of the Nativity", "Marking the cave beneath Bethlehem’s ancient basilica", "Why do you think people still travel from all over the world to stand beside this small cave floor?"] },
    "bet-giotto": { deep: true, ko: ["조토 「동방박사의 경배」와 혜성", "핼리 혜성을 보고 베들레헴의 별에 꼬리를 그린 화가", "밤하늘에서 직접 본 혜성을 성경 그림 속에 그려 넣었을 때 화가는 무슨 생각을 했을까?"], en: ["Giotto’s Adoration of the Magi & Halley’s Comet", "Why the painter gave the Star of Bethlehem a comet’s tail", "What might Giotto have felt painting a real comet he had seen in the night sky into the Bethlehem story?"] },
    "mad-vladimir": { deep: true, ko: ["블라디미르의 성모", "엄마의 뺨에 꼭 매달린 아기의 손과 따뜻한 눈맞춤", "엄마 볼에 뺨을 맞댄 아기의 손끝을 보면 두 사람 사이에 어떤 마음이 느껴져?"], en: ["The Vladimir Icon of Mary and Child", "Cheek to cheek: tenderness in an ancient icon", "When you look at the baby pressing his cheek to his mother’s, what feeling comes across first?"] },
    "nat-latour": { deep: true, ko: ["라 투르 「갓난아기」", "손으로 가린 촛불 하나가 비추는 고요한 성탄의 밤", "화려한 금빛 장식 하나 없는데도 이 밤이 유난히 고요하고 특별해 보이는 까닭은 뭘까?"], en: ["Georges de La Tour’s The Newborn", "A single shielded candle lighting a quiet birth", "Even without golden halos, what makes this candlelit room feel so still and sacred?"] },
    "nat-honthorst": { deep: true, ko: ["혼트호르스트 「목자들의 경배」", "촛불 없이 아기에게서 번져 나오는 빛과 목자들의 미소", "밤 들판에서 달려온 목자들의 얼굴을 환하게 비추는 빛은 어디에서 나오고 있을까?"], en: ["Honthorst’s Adoration of the Shepherds", "Light radiating from the baby onto the shepherds’ faces", "There is no lantern in sight—where is all the warm light on the shepherds’ faces coming from?"] },
    "epi-timkat": { deep: false, ko: ["에티오피아 팀카트", "온 마을이 물가에 모여 예수님의 세례를 기뻐하는 축제", "조용한 실내 예배와 달리 온 동네가 물가에 모여 축제로 기념하면 어떤 기분일까?"], en: ["Ethiopian Timkat Festival", "Remembering Jesus’ baptism together by the water", "How might celebrating by the water with the whole town feel different from sitting quietly indoors?"] },
    "epi-chalk": { deep: false, ko: ["문 위에 쓴 주현절 축복", "새해 집 문틀에 적는 20+C+M+B 축복 글자", "새해에 우리 방이나 집 문을 열고 들어오는 사람들에게 어떤 한 줄 인사를 적어 두고 싶어?"], en: ["Chalking the Door at Epiphany", "Blessing the home threshold for the new year", "What one-line blessing would you write above your door for everyone who walks in this year?"] },
    "read-martin": { deep: true, ko: ["톨스토이 「구두장이 마르틴」", "창밖의 지친 이웃들 속에서 예수님을 만난 구두장이 이야기", "구두장이 마르틴처럼 오늘 스쳐 지나간 이웃 중에 따뜻한 차 한 잔이 필요했던 사람은 누구였을까?"], en: ["Tolstoy’s Martin the Cobbler", "Meeting Christ in tired neighbors passing the window", "Among the people we passed today, who might have needed a warm cup of tea like Martin’s guests?"] },
    "sh-forgive": { deep: true, ko: ["용서의 주일", "사순절을 시작하며 한 사람씩 마주 보고 용서를 구하는 저녁", "새 계절을 시작하기 전에 마음속 묵은 짐을 먼저 털어 낸다면 누구 얼굴이 제일 먼저 떠올라?"], en: ["Forgiveness Sunday", "Beginning Lent by asking one another for forgiveness", "Before starting a new season, how does saying ‘forgive me’ first change a tense relationship?"] },
    "sh-pretzel": { deep: true, ko: ["기도하는 팔 모양 빵, 프레첼", "두 팔을 가슴에 얹고 기도하던 옛 수도원 이야기", "길고 어려운 말 대신 두 손을 모으는 몸짓만으로도 기도가 될 수 있을까?"], en: ["Pretzels & Praying Arms", "Monastery bread shaped like arms crossed in prayer", "Can a quiet posture—like crossing or folding your hands—already be a prayer without fancy words?"] },
    "hw-palm": { deep: true, ko: ["종려 십자가 접기", "전쟁터의 말 대신 나귀를 타고 오신 평화의 왕", "사람들이 기대하던 멋진 군마 대신 작은 나귀를 타고 성에 들어간 건 어떤 뜻이었을까?"], en: ["Folding Palm Crosses", "Welcoming a humble king who rode a donkey, not a warhorse", "What message was Jesus sending by riding a small donkey instead of a commander’s warhorse?"] },
    "pas-supper": { deep: true, ko: ["레오나르도 다빈치 「최후의 만찬」", "흔들리고 놀라는 제자들 한가운데 계신 예수님", "술렁이는 열두 제자의 손짓과 표정 중에서 지금 네 눈길이 제일 오래 머무는 사람은 누구야?"], en: ["Leonardo’s The Last Supper", "Startled, imperfect disciples gathered around Jesus’ table", "Among the twelve startled faces and gestures around the table, whose reaction catches your eye first?"] },
    "ev-candle": { deep: true, ko: ["부활초와 새벽의 첫 불", "캄캄한 예배당에서 작은 불꽃 하나가 모두에게 번지는 밤", "불 꺼진 어두운 방에서 작은 불꽃 하나가 옆 사람 초로 하나씩 옮겨 갈 때 어떤 느낌이 들까?"], en: ["The Paschal Candle", "One flame spreading through a darkened church on Easter Eve", "What does it feel like watching a single small flame pass from candle to candle in a dark room?"] },
    "eg-redeggs": { deep: true, ko: ["빨간 부활절 달걀", "단단한 껍데기를 깨고 나오는 새 생명과 부활 인사", "차가운 돌처럼 보이는 달걀 껍데기 안에서 새 생명이 깨어 나오는 장면은 무엇과 닮았을까?"], en: ["Red Easter Eggs", "Tapping eggs and greeting the risen life breaking the shell", "Why do you think a hard eggshell cracking open reminded early Christians of Easter morning?"] },
    "hand-adam": { deep: true, ko: ["미켈란젤로 「아담의 창조」", "막 닿을 듯 뻗어 오는 하나님의 손끝", "미켈란젤로는 두 손가락이 딱 붙은 순간이 아니라 닿기 직전의 틈을 왜 남겨 두었을까?"], en: ["Michelangelo’s Creation of Adam", "Two fingertips almost touching: God reaching out first", "Why do you think Michelangelo left a tiny gap right before the two fingertips touch?"] },
    "hand-durer": { deep: true, ko: ["뒤러 「기도하는 손」", "친구를 위해 묵묵히 일하고 기도했다는 투박한 두 손", "말을 멋지게 꾸미지 못할 때, 가만히 모은 이 투박한 손은 무슨 이야기를 하고 있을까?"], en: ["Dürer’s Praying Hands", "Work-worn hands folded quietly in prayer", "Without a single spoken word, what story do these worn, folded hands seem to tell?"] },
    "hand-prodigal": { deep: true, ko: ["렘브란트 「탕자의 귀향」", "다 잃고 돌아온 아들을 감싸 안은 아버지의 두 손", "아들의 어깨를 감싼 아버지의 왼손과 오른손 모양이 서로 다르게 그려진 걸 봤어? 어떤 느낌이야?"], en: ["Rembrandt’s Return of the Prodigal Son", "Two gentle hands welcoming home a weary child", "Did you notice the father’s two hands on his son’s shoulders look slightly different—what do you see in them?"] },
    "hand-matthew": { deep: true, ko: ["카라바조 「성 마태오의 부르심」", "어두운 세관 방으로 빛과 함께 들어와 손짓하시는 예수님", "빛줄기를 따라 손가락이 가리키는 끝에서 ‘저요?’ 하고 놀라는 사람은 어떤 마음이었을까?"], en: ["Caravaggio’s Calling of Saint Matthew", "A beam of light and a pointing hand in a dark tax room", "Following the beam of light across the dark room, what might Matthew be thinking as he points to himself?"] },
    "ren-isenheim": { deep: false, ko: ["그뤼네발트 「이젠하임 제단화」", "아픈 환자들이 머물던 병원 예배당에서 함께 아파하신 예수님", "몸이 아파 입원해 있던 환자들은 자기들처럼 상처 입은 예수의 그림 앞에서 어떤 위로를 받았을까?"], en: ["Grünewald’s Isenheim Altarpiece", "Painted for a hospital chapel where patients suffered", "What might suffering hospital patients have felt seeing a Christ who shared their wounds up close?"] },
    "ren-maesta": { deep: false, ko: ["두초 「마에스타」", "작은 나무판마다 복음서 이야기를 촘촘히 담은 시에나의 제단화", "인쇄된 책이 없던 시절에 성당 앞 이 그림판들은 동네 사람들에게 어떤 역할을 했을까?"], en: ["Duccio’s Maestà", "Gospel scenes painted panel by panel for the people of Siena", "Before printed books existed, how might townspeople have read these painted panels together?"] },
    "ren-annunciation": { deep: false, ko: ["프라 안젤리코 「수태고지」(프라도)", "무지갯빛 날개의 천사와 에덴에서 시작해 회복으로 이어지는 빛", "그림 왼쪽 바깥의 에덴동산과 오른쪽 방 안의 마리아를 한 화면에 같이 그린 이유는 뭘까?"], en: ["Fra Angelico’s Prado Annunciation", "Rainbow-winged Gabriel and a beam of light restoring hope", "Why did the painter place the garden of Eden on the left and Mary’s room on the right in one frame?"] },
    "bq-thomas": { deep: true, ko: ["카라바조 「의심하는 도마」", "직접 확인하고 싶어 한 제자의 손을 꾸짖지 않고 이끌어 주신 예수님", "직접 만져 봐야 믿겠다고 한 도마에게 예수님은 왜 화를 내지 않고 손을 끌어다 대 주셨을까?"], en: ["Caravaggio’s Doubting Thomas", "Jesus gently guiding the hand of a disciple who needed to see", "Why do you think Jesus guided Thomas’s hand closer instead of scolding him for wanting proof?"] },
    "bq-angelus": { deep: true, ko: ["밀레 「만종」", "해 질 녘 감자밭에서 종소리에 일손을 멈추고 드리는 짧은 기도", "바쁘게 돌아가는 하루 중 딱 10초만 멈춰 숨을 고른다면 언제 멈추고 싶어?"], en: ["Millet’s The Angelus", "Pausing in the potato field at evening bell for quiet prayer", "If you paused for just ten quiet seconds in the middle of a busy day, when would that be?"] },
    "bq-elgreco": { deep: true, ko: ["엘 그레코 「성령강림」", "두려워 모여 있던 제자들 머리 위에 내려앉은 작은 불꽃", "말도 고향도 다른 사람들이 한자리에서 서로의 말을 알아듣게 됐다면 그 방 분위기는 어땠을까?"], en: ["El Greco’s Pentecost", "Flames resting above disciples gathered in prayer", "What would the room have felt like when frightened people from many lands suddenly understood one another?"] },
    "aa-kimkichang": { deep: true, ko: ["김기창 「예수의 생애」 연작", "한국전쟁 피란지에서 갓 쓰고 한복 입은 모습으로 그린 예수님", "예수님 이야기를 오늘 우리 동네 풍경과 옷차림으로 그린다면 어떤 장소가 배경이 될까?"], en: ["Kim Ki-chang’s Life of Jesus in Korean Dress", "Thirty ink paintings from wartime Korea showing Jesus in hanbok", "If a painter set the Gospel story in your own neighborhood today, what everyday scene would appear?"] },
    "book-sinaiticus": { deep: true, ko: ["시나이 사본", "1,600년 전 양피지에 한 글자씩 손으로 베껴 쓴 가장 오래된 신약 성경", "인쇄기가 없던 시절에 양피지에 성경 전체를 손으로 한 자씩 옮겨 적으려면 어떤 마음이었을까?"], en: ["Codex Sinaiticus", "A 1,600-year-old handwritten Greek New Testament", "What would it take to copy the entire New Testament letter by letter onto parchment without a printer?"] },
    "ob-qumran": { deep: true, ko: ["사해 사본", "동굴 항아리 속에서 발견된 2천 년 전의 성경 두루마리", "2천 년 동안 사막 동굴 항아리 속에 잠들어 있던 성경 두루마리를 처음 펼쳤을 때 얼마나 놀랐을까?"], en: ["The Dead Sea Scrolls", "Two-thousand-year-old biblical scrolls found in desert caves", "Imagine unrolling a Bible scroll hidden inside a desert cave jar for two thousand years—what would you check first?"] },
    "il-kells": { deep: true, ko: ["켈스의 서", "1,200년 전 수도사들이 정성껏 꾸민 그림 복음서", "글자 하나를 꾸미는 데 며칠씩 공을 들인 옛 수도사들은 이 책을 어떤 마음으로 대했을까?"], en: ["The Book of Kells", "Intricate illuminated Gospel pages from 1,200 years ago", "Why would monks spend days painting tiny patterns inside a single Gospel letter?"] },
    "il-moralisee": { deep: true, ko: ["도덕 성경 「설계자 하나님」", "컴퍼스를 들고 우주의 질서를 그리시는 창조주 그림", "700년 전 성경 화가는 왜 창조주의 손에 수학 시간의 컴퍼스를 들려 드렸을까?"], en: ["God the Geometer (Bible Moralisée)", "A medieval illumination showing God shaping the cosmos with a compass", "Why do you think a medieval Bible artist placed a geometry compass in the Creator’s hand?"] },
    "bb-barton": { deep: true, ko: ["『성서의 역사』로 보는 성경의 형성", "수십 권의 글이 오랜 세월 공동체 안에서 한 권의 성경이 되기까지", "성경 속 66권(또는 수십 권)의 책들은 처음부터 한 권으로 묶여 있었을까, 어떻게 모였을까?"], en: ["How the Bible Came Together (John Barton)", "The long journey of Scripture’s books and canon", "How do you imagine dozens of ancient writings written across centuries came together into one Bible?"] },
    "bb-ehrman": { deep: true, ko: ["필사본의 다른 글자들 어떻게 볼까", "인쇄기 이전 손으로 베껴 쓰며 생긴 차이와 본문비평 이야기", "손으로 베껴 쓰다 생긴 작은 글자 차이들을 학자들은 수천 개의 사본으로 어떻게 대조해 볼까?"], en: ["Manuscript Variants & Textual Criticism", "What happens when scribes copy texts by hand for centuries", "When hand-copied manuscripts differ by a word or phrase, how do scholars compare thousands of copies to trace the text?"] },
    "lib-strahov": { deep: true, ko: ["스트라호프 수도원 도서관", "‘신학의 방’과 ‘철학·과학의 방’을 나란히 세운 수도원", "옛 수도원 도서관에 ‘신학의 방’과 ‘철학·과학의 방’을 나란히 지어 둔 이유는 무엇이었을까?"], en: ["Strahov Monastery Library", "Theological Hall and Philosophical Hall standing side by side", "Why do you think this monastery built a Hall of Philosophy & Science right beside its Hall of Theology?"] },
    "sf-sagrada": { deep: true, ko: ["사그라다 파밀리아 성당", "나무숲과 빛의 원리를 담아 140년 넘게 짓고 있는 성당", "기둥이 숲의 나무처럼 갈라지고 빛이 쏟아지는 공간에 서면 일반 건물과 무엇이 다르게 느껴질까?"], en: ["Sagrada Família", "A stone forest of light built over 140 years in Barcelona", "How would standing under stone columns branched like forest trees feel different from an ordinary building?"] },
    "pil-taize": { deep: false, ko: ["테제 공동체", "가톨릭과 개신교 수사들이 한 지붕 아래 함께 기도하고 노래하는 마을", "교파도 언어도 다른 세계 청년 수만 명이 왜 이 작은 언덕 마을에 모여 짧은 노래를 함께 부를까?"], en: ["Taizé Community", "Catholic and Protestant brothers praying and singing together", "What draws tens of thousands of young people from different churches and languages to sing simple chants together here?"] },
    "sai-assisi": { deep: false, ko: ["아시시의 성 프란치스코 성당", "작은 새와 동물들까지 하나님의 피조물로 아꼈던 프란치스코 이야기", "프란치스코는 왜 사람뿐 아니라 작은 새와 동물들까지 형제자매라고 불렀을까?"], en: ["Assisi & Saint Francis", "Remembering the saint who cherished every creature God made", "Why do you think Francis spoke of even small birds and animals as fellow creatures loved by God?"] },
    "sai-hildegard": { deep: false, ko: ["빙엔의 힐데가르트", "900년 전 신학 책을 쓰고 음악극을 짓고 약초를 연구한 여성 수도원장", "여성이 책에 이름을 남기기 어렵던 900년 전에 작곡과 자연 연구까지 해낸 힘은 어디서 왔을까?"], en: ["Hildegard of Bingen", "Twelfth-century abbess, composer, writer, and naturalist", "Nine hundred years ago, what enabled Hildegard to compose music, study nature, and write theology?"] },
    "orth-trinity": { deep: false, ko: ["루블료프의 「삼위일체」", "식탁 둘레에 둥글게 앉아 앞자리를 열어 둔 세 천사 이콘", "세 천사가 둘러앉은 이 식탁의 맨 앞자리가 비어 있는 건 누구를 초대하려는 걸까?"], en: ["Rublev’s Trinity Icon", "Three guests seated around a table with an open place in front", "Notice the open space at the front of the table—whom might the painter be inviting into the circle?"] },
    "orth-nativity": { deep: false, ko: ["크렘린의 「성탄」 이콘", "동굴 속 아기 예수와 깊은 생각에 잠긴 요셉까지 한 장에 담은 이콘", "그림 구석에서 턱을 괴고 깊은 생각에 잠긴 요셉은 그 밤에 무슨 고민을 하고 있었을까?"], en: ["The Kremlin Nativity Icon", "The cave manger, angels, shepherds, and thoughtful Joseph in one frame", "Down in the corner, Joseph sits chin in hand—what honest questions might be running through his mind?"] },
    "ath-chora": { deep: false, ko: ["코라 성당의 「아나스타시스(부활)」", "무덤 깊은 곳으로 내려가 사람들의 손목을 힘껏 잡아 일으키시는 예수님", "손가락 끝이 아니라 두 손목을 꽉 움켜쥐어 끌어 올리는 그림 속 손짓은 어떤 느낌을 줘?"], en: ["Chora Church Anastasis Fresco", "Christ descending to grasp Adam and Eve firmly by the wrists", "Why did the artist show Christ gripping them firmly by the wrists rather than barely touching fingers?"] },
    "bal-decani": { deep: false, ko: ["전쟁 속 이웃을 숨겨 준 데차니 수도원", "종교와 민족이 다른 이웃들까지 문을 열어 지켜 준 수도사들", "전쟁 한복판에서 종교가 다른 동네 이웃들에게 수도원 문을 열어 준 건 얼마나 큰 용기였을까?"], en: ["Visoki Dečani Monastery in Wartime", "Monks who sheltered neighbors of different faiths during war", "In the middle of war, what made these monks open their gates to protect neighbors of other faiths?"] },
    "rus-theophanes": { deep: false, ko: ["페오판 그레크의 「변모」", "산 위에서 눈부신 빛으로 드러나신 예수님과 놀란 제자들", "평소 늘 함께 걷던 선생님이 산 위에서 눈부신 빛으로 보였을 때 제자들은 왜 엎드렸을까?"], en: ["Theophanes the Greek’s Transfiguration", "Dazzling mountain light and startled disciples", "Why did the disciples tumble backward when they saw sudden light on Mount Tabor?"] },
    "ic-pilgrim": { deep: false, ko: ["이름 없는 순례자의 짧은 기도", "길게 말하지 못해도 숨 쉬듯 드리는 한 줄 기도 이야기", "미사여구 없이 숨 쉬듯 딱 한 문장만 마음속으로 읊조린다면 너는 어떤 말을 고르고 싶어?"], en: ["The Way of a Pilgrim", "Learning a simple one-line prayer you can breathe anywhere", "If prayer could be just one honest sentence breathed while walking, what sentence would feel natural to you?"] },
    "hl-nazareth": { deep: false, ko: ["나사렛 수태고지 성당의 세계 성모화", "한국 한복을 입은 그림부터 세계 각국의 모습으로 모인 성화", "세계 여러 나라 사람들이 각자 자기 나라의 옷과 얼굴로 성경 인물을 그린 까닭은 뭘까?"], en: ["Nazareth Basilica of the Annunciation", "Mosaics from Korea and around the world in Mary’s hometown", "Why did artists from Korea, Japan, Africa, and Europe each picture Mary in their own culture’s clothing?"] },
    "hl-olivewood": { deep: false, ko: ["베들레헴 올리브나무 조각", "예수님 태어난 마을 장인들이 나뭇결을 살려 깎는 구유와 목자", "2천 년 전 이야기가 깃든 베들레헴 마을에는 오늘날 어떤 사람들이 살아가고 있을까?"], en: ["Bethlehem Olive-Wood Carvings", "Nativity figures carved from local olive branches near Shepherd’s Field", "What do you wonder about the families and woodcarvers still living in Bethlehem today?"] },
    "egy-holyfamily": { deep: false, ko: ["이집트 성가족 피난길", "헤롯 왕을 피해 낯선 땅으로 피난 갔던 아기 예수 가족의 발자취", "갓난아기를 안고 국경을 넘어 낯선 나라에서 피난살이를 했던 가족의 밤은 어땠을까?"], en: ["The Holy Family’s Flight into Egypt", "Places in Egypt remembering the refugee journey of baby Jesus", "What strikes you about the fact that Jesus spent his earliest childhood as a refugee in a foreign land?"] },
    "gen-servetus": { deep: false, ko: ["제네바의 ‘사과의 돌(속죄비)’", "과거의 잘못을 변명하지 않고 후손들이 직접 세운 반성의 돌비", "자기가 존경하는 선배들의 옛 잘못을 숨기지 않고 돌비에 새겨 사과하는 건 왜 쉽지 않을까?"], en: ["Geneva’s Stone of Repentance", "A monument erected by Reformed heirs owning past intolerance", "Why does it take real courage for a community to put up a stone admitting its own past mistakes?"] },
    "dis-pilgrim": { deep: false, ko: ["존 버니언 『천로역정』", "의심의 성도 낙심의 늪도 지나며 함께 걸어가는 순례길 이야기", "마음의 길을 지도로 그린다면 요즘 네가 지나고 있는 구간에는 어떤 이름이 붙을까?"], en: ["John Bunyan’s Pilgrim’s Progress", "Walking through Doubting Castle and the Slough of Despond together", "If your current season were a place on a pilgrim map, what name would you give it?"] },
    "mor-christingle": { deep: false, ko: ["크리스팅글 오렌지 촛불", "오렌지 하나에 담긴 세상과 빛의 상징 이야기", "둥근 오렌지 하나에 작은 초와 열매를 꽂아 세상을 표현한다면 각 부분은 무엇을 뜻할까?"], en: ["Christingle Orange & Candle", "A small orange holding a candle for the light of the world", "How can a single orange and a small candle picture the whole world and warmth shared in winter?"] },
    "mor-star": { deep: false, ko: ["헤른후트 별", "기숙학교 수학 시간에 태어나 창가마다 걸린 25각 성탄 별", "기숙학교 기하학 수업에서 종이로 접어 만든 입체 도형이 어떻게 성탄 별이 되었을까?"], en: ["The Herrnhut Moravian Star", "A 25-pointed Christmas star born in a boarding-school geometry lesson", "Who knew a boarding-school geometry assignment would become a famous 25-pointed Christmas star?"] },
    "hymn-well": { deep: false, ko: ["찬송 「내 평생에 가는 길」의 사연", "큰 슬픔 한가운데서 눈물 흘리며 적은 정직한 고백", "슬픔이 하나도 없어야만 평안일까, 눈물이 흐르는 자리에서도 평안을 구할 수 있을까?"], en: ["The Story Behind ‘It Is Well with My Soul’", "A hymn written in deep grief rather than easy optimism", "Does peace mean feeling zero sadness, or can honest grief and peace exist in the same song?"] },
    "or-creation": { deep: false, ko: ["하이든 「천지창조」", "망원경으로 별을 본 감동을 ‘빛이 있으라!’ 화음으로 터뜨린 음악", "천문학자의 거대한 망원경으로 밤하늘을 처음 들여다본 작곡가는 어떤 소리를 떠올렸을까?"], en: ["Haydn’s The Creation", "After looking through Herschel’s telescope, setting ‘Let there be light!’ to music", "After peering deep into space through Herschel’s telescope, what kind of chord did Haydn want to write?"] },
    "or-faure": { deep: false, ko: ["포레 「레퀴엠」 · 무섭지 않은 진혼곡", "공포의 심판 대신 안식과 위로를 노래한 추모 음악", "죽음을 다룬 다른 곡들과 달리 포레는 왜 무서운 심판 대목 대신 고요한 자장가 같은 곡을 썼을까?"], en: ["Fauré’s Gentle Requiem", "Music of rest and mercy rather than terror at death", "Why did Fauré leave out the frightening wrath scenes and write music of quiet rest instead?"] },
    "sb-narnia": { deep: false, ko: ["루이스 『사자와 마녀와 옷장』", "한때 무신론자였던 작가가 동화로 풀어낸 희생과 새 봄의 이야기", "딱딱한 설명문보다 옷장 너머 눈 덮인 숲 이야기처럼 동화로 읽을 때 더 잘 와닿는 건 뭘까?"], en: ["C. S. Lewis’s The Lion, the Witch and the Wardrobe", "An imaginative doorway into grace written by a former skeptic", "Why does a story about a snowy forest beyond a wardrobe sometimes reach us deeper than a lecture?"] },
    "sb-anne": { deep: false, ko: ["『빨강 머리 앤』의 첫 기도", "기도하는 법을 몰라 편지처럼 인사하며 시작했던 소녀의 솔직한 기도", "교회식 말투를 하나도 모른 채 내 평소 말투 그대로 인사한다면 첫마디를 어떻게 시작할래?"], en: ["Anne of Green Gables’ First Prayer", "A girl who had never prayed before speaking honestly in her own words", "If you spoke to God in your own everyday voice without any formal phrases, how would you start?"] },
    "el-silence": { deep: false, ko: ["엔도 슈사쿠 『침묵』", "고통 속에서 침묵하시는 듯한 하나님이 함께 아파하고 계셨다는 이야기", "누군가 힘들 때 섣부른 조언을 건네는 사람과 말없이 곁에서 같이 아파하는 사람 중 누가 더 위로가 될까?"], en: ["Shusaku Endo’s Silence", "Wrestling honestly with why God seems silent in suffering", "When someone is hurting deeply, what is the difference between quick advice and suffering beside them?"] },
    "jf-chosen": { deep: false, ko: ["드라마 「더 초즌」", "어부와 세리, 평범한 제자들의 눈높이로 생생하게 그린 복음서 일상", "성경 속 인물들이 박물관 조각상이 아니라 우리처럼 농담도 하고 고민도 하던 사람이었다면 어떤 장면이 제일 보고 싶어?"], en: ["The Chosen Series", "Seeing Jesus through the everyday questions of fishermen and outcasts", "If the disciples worried, joked, and asked awkward questions like us, which Gospel moment would you want to watch?"] },
    "cl-gods": { deep: false, ko: ["영화 「신과 인간」", "이슬람 마을 이웃들과 우정을 지키며 끝까지 곁에 남은 수도사들", "떠날 수 있었는데도 위험에 처한 다른 종교의 마을 친구들 곁에 남기로 한 마음은 어디서 나왔을까?"], en: ["Of Gods and Men (Tibhirine Monks)", "Christian monks living in deep friendship with their Muslim village neighbors", "Even when danger grew, what kept these monks beside their Muslim neighbors as trusted friends?"] },
    "gr-babette": { deep: false, ko: ["영화 「바베트의 만찬」", "굳어 있던 작은 공동체를 녹인 따뜻한 한 끼 식탁", "말로 따질 때는 안 풀리던 서먹한 사이가 정성껏 차린 밥 한 끼 앞에서 풀린 적이 있어?"], en: ["Babette’s Feast", "One generous meal softening a tired, divided little community", "Have you ever seen a shared meal soften people’s hearts when arguments could not?"] },
    "an-jw": { deep: false, ko: ["비슷해 보여도 가르침이 다른 온라인 영상 구별하기", "귀여운 성경 만화처럼 보여도 만든 곳을 함께 살펴보는 법", "유튜브나 인스타에서 성경 이야기를 볼 때 누가 어떤 생각으로 만든 채널인지 어떻게 확인해 볼 수 있을까?"], en: ["Checking Who Made Online Bible Videos", "Why cute animations can still carry very different teachings", "When a Bible video pops up online, how can we check together who made the channel and what they teach?"] },
    "care-vangogh": { deep: false, ko: ["탄광 마을의 젊은 전도사 반 고흐", "가난하고 지친 광부들 곁에서 아픔을 나누다 화가가 된 이야기", "스스로도 마음이 많이 아팠던 반 고흐의 그림이 오늘 지친 사람들에게 유독 따뜻하게 다가오는 이유는 뭘까?"], en: ["Young Van Gogh in the Coal-Mining Village", "Sharing the hardships of miners before painting their lives with compassion", "Why do paintings by someone who knew deep loneliness himself often comfort hurting people so deeply?"] },
    "ms-macau": { deep: false, ko: ["마카오 성 바울 성당 유적", "불타고 앞벽 하나만 남아서도 동서양의 이야기를 전하는 성당", "큰불이 나고 돌 앞벽 한 장만 남았는데도 오히려 더 오래 기억되는 건 무엇 때문일까?"], en: ["Ruins of St. Paul’s in Macau", "A single standing stone facade where East and West met", "Everything behind it burned down—why does this lone stone wall still leave such a strong impression?"] },
    "kb2-common": { deep: false, ko: ["『공동번역 성서』(1977)", "오래 갈라져 있던 천주교와 개신교 학자들이 함께 우리말로 옮긴 성경", "오랫동안 다른 용어를 쓰던 천주교와 개신교 학자들이 한 책상에 앉아 성경을 같이 번역할 때 무엇이 제일 어려웠을까?"], en: ["The 1977 Korean Common Translation Bible", "When Catholic and Protestant scholars translated Scripture together", "What do you think was hardest—and most meaningful—when Catholic and Protestant scholars translated one Bible together?"] },
    "kb2-saehangeul": { deep: false, ko: ["『새한글성경』", "옛 성경 말투가 낯선 다음세대를 위해 요즘 우리말로 새로 옮긴 성경", "옛날 말투 성경과 요즘 우리말로 새로 옮긴 성경을 나란히 읽으면 느낌이 어떻게 달라?"], en: ["The New Hangul Bible (2024)", "Fresh Korean translation crafted for young digital readers", "When you read the same verse in everyday modern wording, which phrase jumps out most clearly?"] },
    "kor-sorokdo": { deep: false, ko: ["소록도의 마리안느와 마가렛", "40년 동안 아픈 이웃 곁을 지키고 편지 한 장만 남기고 떠난 두 간호사", "40년을 섬기고도 부담 주기 싫어 새벽에 편지 한 장만 남기고 떠난 두 분의 마음은 어땠을까?"], en: ["Marianne and Margaret of Sorokdo", "Forty years of quiet nursing service and a humble farewell letter", "Why do you think the two nurses slipped away quietly with just a short letter after forty years of care?"] },
    "kor-hulbert": { deep: false, ko: ["양화진과 호머 헐버트", "한글과 한국의 아픔을 아끼다 양화진 언덕에 잠든 선교사", "외국에서 온 청년이 평생 한글과 한국 역사를 아끼다 이 땅에 묻히고 싶어 한 까닭은 무엇이었을까?"], en: ["Homer Hulbert at Yanghwajin", "An educator and friend of Korea resting on Yanghwajin Hill", "What moved a young visitor from across the ocean to love Hangul and choose Korea as his final resting place?"] },
    "kor-kwon": { deep: false, ko: ["교회 문간방 종지기 작가, 권정생", "시골 교회 종을 치며 『강아지똥』을 쓴 이야기", "모두가 쓸모없다고 지나치던 작은 강아지똥이 민들레 꽃을 피운다는 이야기에서 어떤 장면이 제일 기억에 남아?"], en: ["Kwon Jeong-saeng, Bell-Ringer & Author of Doggy Poo", "Writing beloved stories from a tiny rural church room", "In the story of ‘Doggy Poo’ helping a dandelion bloom, what thought stays with you longest?"] },
    "kl-sonyangwon": { deep: false, ko: ["손양원 목사와 여수 애양원", "아픈 환자들 곁에 남고 미움의 사슬을 끊으려 했던 이야기", "말로만 하는 종교에 실망했을 때, 말 대신 삶으로 끝까지 남았던 사람의 이야기는 어떻게 다르게 다가와?"], en: ["Pastor Son Yang-won at Aeyangwon", "Staying with patients and choosing costly forgiveness", "When words alone feel hollow, what makes a life lived beside hurting people speak differently?"] },
    "kl-seoseopyeong": { deep: false, ko: ["서서평과 광주 양림동", "이름 없이 불리던 여성들과 고아 곁을 지키고 담요 반 장만 남긴 선교사", "‘성공이 아니라 섬김이다’라는 글을 머리맡에 붙여 두고 살았던 서서평은 무엇을 진짜 성공으로 봤을까?"], en: ["Elisabeth Shepping (Seo Seo-pyeong) in Yangnim-dong", "Empowering women and orphans, leaving behind half a blanket", "She wrote ‘Not success, but service’ above her desk—what do you think mattered most to her?"] },
    "kc-myeongdong": { deep: false, ko: ["명동대성당", "스무 가지 모양의 벽돌로 쌓아 올린 한국 근대 건축 유산", "서울 한복판 언덕 위 이 성당이 한국 현대사의 굵직한 순간마다 사람들의 피난처가 되었던 걸 알고 있었어?"], en: ["Myeongdong Cathedral", "Built with twenty shapes of locally fired brick in central Seoul", "Looking at the brick arches on this hill in Seoul, what chapters of modern Korean history come to mind?"] },
    "kc-jeondong": { deep: false, ko: ["전주 전동성당과 제사 논쟁의 역사", "조상 제사를 둘러싼 조선 후기의 아픔과 고민이 서린 자리", "조상을 기억하고 감사하는 마음과 신앙의 양심이 부딪칠 때 가족끼리 어떻게 서로를 존중할 수 있을까?"], en: ["Jeonju Jeondong Cathedral & Ancestral Rites History", "How Korean Christians wrestled with ancestral rites across centuries", "How can families honor elders with warmth while respecting sincere differences of conscience?"] },
    "kp-ganghwa": { deep: false, ko: ["대한성공회 강화성당", "기와지붕 한옥 안에 서양 바실리카 구조를 품은 1900년 예배당", "겉은 영락없는 우리 한옥 기와집인데 안은 긴 예배당으로 지은 건축가의 센스가 어때 보여?"], en: ["Ganghwa Anglican Hanok Church", "A 1900 church blending Korean tiled roofs with basilica space", "What do you notice first in a church shaped like a traditional Korean hanok on the outside and a basilica within?"] },
    "kp-jeongdong": { deep: false, ko: ["정동제일교회 벧엘예배당과 정동길", "붉은 벽돌 예배당과 성공회 성당, 옛 학교가 한 길에 모인 거리", "한 거리 안에 개신교 예배당과 성공회 성당, 옛 학교 건물이 나란히 서 있는 풍경을 걸으면 어떤 기분일까?"], en: ["Chungdong Bethel Chapel & Jeongdong-gil", "Methodist red brick and Anglican stone standing along one historic street", "If we walked down Jeongdong-gil where different historic chapels stand side by side, where would you stop first?"] },
    "kch-geumsan": { deep: false, ko: ["김제 금산교회 ㄱ자 예배당", "양반 주인이 마부 출신 장로를 먼저 세우고 함께 섬긴 한옥 교회", "신분 차별이 엄격하던 시절에 마부였던 분이 먼저 장로로 뽑히고 옛 주인이 기꺼이 따랐을 때 마을이 얼마나 놀랐을까?"], en: ["Gimje Geumsan L-Shaped Church", "Where a landowner honored his former groom as church elder", "In an era of strict social hierarchy, how shocking was it when a former stablehand was chosen elder ahead of his master?"] },
    "kch-cheongna": { deep: false, ko: ["대구 청라언덕", "담쟁이 넝쿨 주택과 첫 사과나무, 학교와 병원이 시작된 언덕", "푸른 담쟁이 언덕 위에 세워진 옛 학교와 병원 길을 걸어 본다면 무엇이 제일 궁금해?"], en: ["Daegu Cheongna Hill", "Ivy-covered homes, early schools, and Daegu’s first apple trees", "Walking up the ivy-covered hill where schools and a hospital began, what detail catches your curiosity?"] },
    "km-bskorea": { deep: false, ko: ["대한성서공회 성경 전시실", "1882년 첫 한글 복음서부터 오늘의 성경까지 한눈에 보는 전시", "140년 전 띄어쓰기도 없던 첫 한글 성경 쪽을 보면 지금 우리가 읽는 글자와 무엇이 제일 다르게 보여?"], en: ["Korean Bible Society Exhibition Hall", "140 years of Korean Bibles from 1882 to today", "Comparing the first 1882 Hangul Gospel without word spaces to a phone Bible today, what stands out?"] },
    "ksg-saebyeok": { deep: false, ko: ["성탄 새벽송", "등불을 들고 이웃 집 앞에서 캐럴을 부르던 한국 교회 풍습", "추운 성탄절 아침에 문밖에서 친구들이 부르는 따뜻한 노랫소리가 들려오면 어떤 기억으로 남을까?"], en: ["Korean Christmas Dawn Caroling (Saebyeok-song)", "Carrying lanterns door to door on Christmas morning", "How would you feel waking up on a frosty Christmas morning to friends singing softly outside your door?"] }
  };

  /* ---------- 2. vcs-ko 성경 미술 해설 레지스트리 (실물 성화 썸네일 + 열린 질문) ---------- */
  var VCS = {
    "annun": {
      path: "annunciation.html",
      img: "img/annunciation/simone-1400.jpg", pos: "50% 42%",
      ko: ["「수태고지」 성경 미술 전시", "누가복음 1:26~38 · 로세티·시모네 마르티니·필리포 리피 세 작품 비교", "같은 본문을 그린 세 화가의 그림 중 마리아의 표정이 네 상상과 제일 가까운 작품은 어느 쪽이야?", "그림을 크게 확대해 천사의 손짓과 마리아의 시선을 차근차근 비교해 볼 수 있는 한국어 성경 미술 해설입니다."],
      en: ["The Annunciation · Visual Commentary", "Luke 1:26–38 through Rossetti, Simone Martini, and Filippo Lippi", "Among the three painters’ versions of Luke 1, which Mary feels closest to how you pictured the scene?", "Interactive zoom and comparative notes exploring three paintings side by side."]
    },
    "simone": {
      path: "annunciation.html#simone",
      img: "img/annunciation/simone-1400.jpg", pos: "35% 45%",
      ko: ["시모네 마르티니 「수태고지」 확대 보기", "올리브 가지를 든 천사와 옷깃을 여미며 몸을 움츠린 마리아", "천사의 인사를 들은 마리아가 반가움보다 먼저 옷깃을 여미며 몸을 뒤로 뺀 건 어떤 마음이었을까?", "갑작스러운 부르심 앞에서 놀라고 주저하는 반응도 자연스러운 모습임을 그림 확대로 살필 수 있습니다."],
      en: ["Simone Martini’s Annunciation · Close-Up", "Gabriel’s olive branch and Mary recoiling in awe", "Why do you think Mary pulls her cloak tight and leans back at the angel’s first greeting?", "Shows through close-up detail that startled hesitation is an honest human response."]
    },
    "rossetti": {
      path: "annunciation.html#rossetti",
      img: "img/annunciation/rossetti-650.jpg", pos: "50% 35%",
      ko: ["로세티 「보소서, 주님의 여종이오니!」", "흰 방 구석에서 잠이 깨어 깊은 생각에 잠긴 십대 소녀 마리아", "화려한 날개 없는 천사 앞에서 벽 쪽으로 앉아 생각에 잠긴 마리아는 지금 무엇이 제일 두렵거나 궁금할까?", "믿음의 응답이 아무 고민 없는 확신이 아니라 깊은 생각 끝에 나온다는 점을 청소년과 나누기 좋습니다."],
      en: ["Rossetti’s Ecce Ancilla Domini!", "A young Mary waking in quiet contemplation", "Sitting against the white wall in silence, what honest question might be going through young Mary’s mind?", "Helpful when teens feel faith requires instant certainty without quiet wrestling."]
    },
    "lippi": {
      path: "annunciation.html#lippi",
      img: "img/annunciation/lippi-1600.jpg", pos: "50% 50%",
      ko: ["필리포 리피 「수태고지」 확대 보기", "닫힌 정원, 작은 빛줄기, 가슴에 손을 얹은 고요한 응답", "눈에 보이지 않는 바람이나 성령의 움직임을 화가는 정원과 빛줄기로 어떻게 그려 냈을까?", "화가가 상징과 빛의 세부를 통해 보이지 않는 신비를 시각화한 방식을 함께 찾아볼 수 있습니다."],
      en: ["Fra Filippo Lippi’s Annunciation · Close-Up", "Enclosed garden, golden rays, and quiet acceptance", "How did the painter use light and an enclosed courtyard to picture something invisible?", "Traces visual symbols of light and stillness across the painting."]
    },
    "comp": {
      path: "annunciation.html#comparative",
      img: "img/annunciation/lippi-1600.jpg", pos: "68% 48%",
      ko: ["수태고지 세 작품 비교 & 성전 봉헌 맥락", "누가복음 1~2장 · 프라 안젤리코와 로렌체티 작품까지 잇는 해설", "똑같은 성경 한 장면을 읽고도 시대마다 화가들이 전혀 다른 분위기를 그린 걸 보면 어떤 생각이 들어?", "한 본문을 여러 시대의 예술과 맥락으로 입체감 있게 읽도록 돕는 비교 해설입니다."],
      en: ["Three Annunciations & Luke 1–2 Context", "Connecting Fra Angelico and Lorenzetti’s Presentation at the Temple", "What does it tell us that artists across centuries read the very same passage in such different moods?", "Comparative commentary linking Luke 1–2 across periods and styles."]
    }
  };

  /* ---------- 3. 검증된 외부 공공·학술 자료 레지스트리 ---------- */
  var EXT = {
    "ext-science": {
      url: "https://www.science.go.kr/",
      emblem: "magnifier",
      ko: {
        badge: "국립중앙과학관",
        title: "자연사·인류진화 전시 안내",
        note: "지구의 역사와 화석, 자연사 전시 자료를 제공하는 공공 과학관입니다.",
        caution: "유사과학 주의 · 지구의 나이(약 46억 년)와 화석 기록은 검증된 주류 과학의 합의입니다. 비검증 ‘젊은 지구’ 유사과학 주장을 정설처럼 섞지 않고, 과학(‘어떻게’)과 신앙(‘왜·누가’)이 싸우지 않게 안내해 주세요.",
        talk: "지구가 이렇게 긴 시간을 거쳐 지금 모습이 되었다는 걸 보면 어떤 장면이 제일 신기해?"
      },
      en: {
        badge: "National Science Museum",
        title: "Natural History & Fossils Guide",
        note: "Verified public natural-history exhibitions on Earth’s age, fossils, and life.",
        caution: "Pseudoscience check · Distinguishes peer-reviewed geological evidence (4.6B years) from unverified flood-geology claims, without forcing a choice between science and faith.",
        talk: "Looking across billions of years of Earth’s history, what part amazes you the most?"
      }
    },
    "ext-kasi": {
      url: "https://astro.kasi.re.kr/",
      emblem: "stars",
      ko: {
        badge: "한국천문연구원",
        title: "천문우주지식정보 · 별과 우주의 시간",
        note: "우주의 나이와 별의 탄생, 달력의 원리를 쉽게 풀어 쓴 공공 천문 포털입니다.",
        caution: "유사과학 주의 · 별빛 관측과 우주 팽창 연구는 검증된 천문학 결과입니다. 천문 관측을 부정하는 유사과학 자료와 구분하되 밤하늘의 경이로움으로 대화를 열어 주세요.",
        talk: "수억 광년 너머에서 출발한 별빛이 오늘 밤 우리 눈에 닿는다는 걸 상상하면 기분이 어때?"
      },
      en: {
        badge: "KASI Astronomy Portal",
        title: "Stars, Cosmic Time & Calendars",
        note: "Trusted astronomy explanations on stars, cosmic history, and calendars.",
        caution: "Pseudoscience check · Grounds cosmic timelines in real astronomical observation while keeping room for wonder.",
        talk: "How does it feel knowing the starlight we see tonight began traveling long before humans existed?"
      }
    },
    "ext-bskorea": {
      url: "https://www.bskorea.or.kr/",
      emblem: "bible",
      ko: {
        badge: "대한성서공회",
        title: "성경 대조 읽기 (개역개정·새번역·새한글)",
        note: "한 구절을 여러 공인 우리말 번역본으로 나란히 비교하며 읽을 수 있습니다.",
        caution: "읽기 팁 · 사설 단체의 자의적 비유 풀이 대신, 공인 번역본 여러 개를 나란히 펴서 앞뒤 문맥 전체로 읽는 습관을 길러 줍니다.",
        talk: "같은 구절을 새번역이나 새한글성경으로 나란히 읽어 보니까 어떤 낱말이 새로 눈에 들어와?"
      },
      en: {
        badge: "Korean Bible Society",
        title: "Compare Translations Side by Side",
        note: "Read passages side by side in recognized Korean translations without login.",
        caution: "Reading tip · Comparing recognized translations in full context protects readers from private ‘secret code’ claims.",
        talk: "When we read the same verse side by side in an easier translation, which word sounds freshest to you?"
      }
    },
    "ext-bodyssey": {
      url: "https://www.bibleodyssey.org/",
      emblem: "columns",
      ko: {
        badge: "미국성서학회 · SBL",
        title: "Bible Odyssey · 성서 배경·고고학 해설",
        note: "세계 성서학자들이 고고학·역사·본문 배경을 일반 독자 눈높이로 정리한 무료 사이트입니다.",
        caution: "참고 팁 · 영어 사이트(브라우저 번역 가능)이며 특정 교단 교리가 아닌 다양한 학술 관점을 소개하므로, 먼저 한 꼭지를 골라 함께 읽으시면 좋습니다.",
        talk: "옛날 고대 근동 사람들이 글을 쓰던 방식을 알고 나니까 이 본문이 어떻게 다르게 읽혀?"
      },
      en: {
        badge: "SBL · Bible Odyssey",
        title: "Biblical History & Archaeology Articles",
        note: "Accessible scholar-written articles on ancient context, archaeology, and texts.",
        caution: "Teacher’s tip · Presents varied academic perspectives rather than one denomination’s doctrine; preview an article first.",
        talk: "Once you see how ancient Near Eastern writers told stories, what looks different in this passage?"
      }
    },
    "ext-ncmh": {
      url: "https://www.ncmh.go.kr/",
      emblem: "care",
      ko: {
        badge: "국립정신건강센터",
        title: "청소년·청년 마음건강 의학 안내",
        note: "우울·불안·수면 어려움에 대한 의학적으로 검증된 공공 정신건강 정보입니다(위기상담 109 · 1388).",
        caution: "유사치유 주의 · 마음의 아픔을 ‘믿음 부족’이나 ‘영적 탓’으로 몰아 진료를 막는 말을 피하고, 따뜻한 돌봄과 전문의 진료를 함께 지지해 주세요.",
        talk: "몸이 감기에 걸리듯 마음도 지치고 아플 수 있대. 요즘 잠이나 밥 먹는 건 좀 어때?"
      },
      en: {
        badge: "National Center for Mental Health",
        title: "Verified Youth Mental Health Guide",
        note: "Medically verified guidance on depression, anxiety, sleep, and crisis support.",
        caution: "Safety check · Never frame depression or anxiety as weak faith; support professional medical care alongside caring community.",
        talk: "Just like catching a cold, our minds get exhausted too—how have you been sleeping lately?"
      }
    },
    "ext-heritage": {
      url: "https://www.heritage.go.kr/",
      emblem: "columns",
      ko: {
        badge: "국가유산포털",
        title: "근대 기독교 문화유산 공식 기록",
        note: "강화성당·금산교회·정동교회·초기 한글성경 등 국가 등록 유산의 사료와 사진입니다.",
        caution: "역사 팁 · 확인되지 않은 전설 대신 공공 사료로 검증된 한국 근대사와 교회의 만남을 차분히 살펴볼 수 있습니다.",
        talk: "100년 전 우리나라에 지어진 예배당 사진을 보니까 지금 우리가 아는 건물과 어디가 제일 달라?"
      },
      en: {
        badge: "Korea Heritage Portal",
        title: "Historic Korean Churches & Early Bibles",
        note: "Official archival photos and records of registered Korean church heritage.",
        caution: "History tip · Grounded in verified public archives rather than unverified anecdotes.",
        talk: "Looking at photos of Korean chapels built a century ago, what architectural detail surprises you?"
      }
    },
    "ext-fno": {
      url: "https://www.fno.or.kr/",
      emblem: "dialogue",
      ko: {
        badge: "신앙과직제협의회",
        title: "한국 그리스도교 전통 간의 공통 고백과 차이",
        note: "천주교·정교회·개신교(NCCK 회원 교단)가 서로의 전통을 존중하며 정리한 대화 자료입니다.",
        caution: "교단 참고 · 모든 개신교 교단이 참여하는 기구는 아니므로, 각 교회의 가르침을 중심에 두되 이웃 전통을 왜곡 없이 이해하는 참고 자료로 활용하세요.",
        talk: "성당과 교회가 예배드리는 모습 중 다른 점과 함께 고백하는 사도신경 중 무엇이 더 궁금했어?"
      },
      en: {
        badge: "Faith & Order Korea",
        title: "Shared Creeds & Honest Tradition Differences",
        note: "Dialogue resources explaining shared Christian roots and distinct practices.",
        caution: "Context tip · Not every Protestant denomination belongs to this body; share your own church’s view clearly without caricaturing others.",
        talk: "Between what Catholics and Protestants share and where they differ, which part made you most curious?"
      }
    },
    "ext-mhdata": {
      url: "https://www.mhdata.or.kr/",
      emblem: "magnifier",
      ko: {
        badge: "목회데이터연구소",
        title: "다음세대·청년 신앙 고민 통계 리포트",
        note: "청소년·청년과 가나안 성도의 실제 고민을 설문 통계로 살펴보는 공개 보고서입니다.",
        caution: "해석 팁 · 통계 숫자로 개인을 단정하지 않고, ‘비슷한 고민을 하는 사람이 이렇게 많구나’ 하고 대화의 문턱을 낮출 때 유용합니다.",
        talk: "또래 친구들이 꼽은 고민들을 보니까 요즘 네 마음과 제일 비슷한 건 어느 쪽이야?"
      },
      en: {
        badge: "Pastoral Data Institute",
        title: "Youth & Young Adult Survey Reports",
        note: "Empirical survey reports on why young people wrestle with church life.",
        caution: "Reading tip · Use statistics to normalize honest conversation, never to stereotype one person.",
        talk: "Seeing how many peers wrestle with this same question, which part resonates most with you?"
      }
    },
    "ext-kmooc": {
      url: "https://www.kmooc.kr/",
      emblem: "columns",
      ko: {
        badge: "K-MOOC 공개강좌",
        title: "대학 종교학·기독교 역사 교양 강좌",
        note: "신앙 강요 없이 역사와 문화의 시선으로 기독교를 살펴보는 국내 대학 무료 강좌입니다.",
        caution: "활용 팁 · 무료 가입 후 수강하며 비신앙 학문 관점도 포함되므로, 교회 용어에 부담을 느끼는 청년·어른에게 권하기 전에 1주차를 먼저 살펴보세요.",
        talk: "설교가 아니라 역사·문화 교양 수업으로 들어 보니까 어떤 이야기가 새롭게 들렸어?"
      },
      en: {
        badge: "K-MOOC University Lectures",
        title: "Open Courses on Religion, Art & History",
        note: "Free Korean university courses exploring Christianity through culture and history.",
        caution: "Guide tip · Uses an academic lens and requires free sign-up; preview Week 1 before sharing.",
        talk: "Hearing this topic explored like a history class rather than a sermon, what stood out to you?"
      }
    },
    "ext-cult": {
      url: "http://www.jesus114.net/",
      emblem: "care",
      ko: {
        badge: "이단상담소협회",
        title: "비밀 성경공부·이단 의심 시 전문 상담 안내",
        note: "비밀 모임이나 시한부·교주 신격화 가르침이 의심될 때 보호자·교역자가 먼저 자문받는 창구입니다.",
        caution: "대응 주의 · 검증 안 된 인터넷 글로 학생을 추궁하지 마세요. 학생에게 링크만 던지기보다 보호자와 목회자가 먼저 조용히 전문가와 상의하는 용도입니다.",
        talk: "가족이나 교회 어른에게 비밀로 하라는 모임이 있다면, 혼자 부담 지지 말고 언제든 편하게 이야기해 줄래?"
      },
      en: {
        badge: "Heresy Counseling Network",
        title: "Expert Consultation on Secretive Groups",
        note: "Trusted consultation for parents and pastors when secretive Bible studies arise.",
        caution: "Safety check · Consult calmly as adults and pastors first—never corner or shame a student with unverified rumors.",
        talk: "If any group ever asks you to keep secrets from people who care about you, can we look into it together safely?"
      }
    }
  };

  /* ---------- 4. 질문과 대화 20개 주제별 징검다리 매핑 ---------- */
  var TOPIC_BRIDGE = {
    creation:   { cb: ["il-moralisee", "or-creation", "hand-adam"], vcs: [], ext: ["ext-science", "ext-kasi"], bj: ["GEN.1.1-31", "창세기 1장 · 창조의 노래", "Genesis 1 · Song of Creation"] },
    war:        { cb: ["hw-palm", "sil-truce", "bal-decani"], vcs: [], ext: ["ext-bodyssey", "ext-bskorea"], bj: ["MAT.5.43-48", "마태복음 5장 · 원수 사랑과 평화", "Matthew 5:43–48 · Peace & Enemies"] },
    inerrancy:  { cb: ["ob-qumran", "book-sinaiticus", "bb-ehrman"], vcs: ["comp"], ext: ["ext-bskorea", "ext-bodyssey"], bj: ["LUK.1.1-4", "누가복음 1:1~4 · 차근히 살펴 적은 기록", "Luke 1:1–4 · Carefully Investigated"] },
    hell:       { cb: ["ath-chora", "or-faure", "hand-prodigal"], vcs: [], ext: ["ext-bskorea", "ext-kmooc"], bj: ["LUK.15.11-32", "누가복음 15장 · 끝까지 기다리는 아버지", "Luke 15:11–32 · The Waiting Father"] },
    loaves:     { cb: ["jf-chosen", "lib-strahov", "gr-babette"], vcs: ["simone"], ext: ["ext-bskorea", "ext-bodyssey"], bj: ["JHN.6.1-14", "요한복음 6:1~14 · 오병이어의 식탁", "John 6:1–14 · Five Loaves and Two Fish"] },
    pet:        { cb: ["sai-assisi", "kor-kwon"], vcs: [], ext: ["ext-science"], bj: ["GEN.1.20-25", "창세기 1:20~25 · 보시기에 좋았던 생명들", "Genesis 1:20–25 · Every Living Creature"] },
    prayer:     { cb: ["bq-angelus", "sb-anne", "hand-durer"], vcs: ["rossetti"], ext: ["ext-bskorea"], bj: ["PSA.13.1-6", "시편 13편 · 솔직하게 묻는 기도", "Psalm 13 · Honest Lament"] },
    depress:    { cb: ["care-vangogh", "lig-lucia", "hymn-well"], vcs: [], ext: ["ext-ncmh"], bj: ["PSA.42.1-11", "시편 42편 · 지친 마음을 아뢰는 시", "Psalm 42 · Hope in Heaviness"] },
    suffer:     { cb: ["ren-isenheim", "el-silence", "hymn-well"], vcs: [], ext: ["ext-bodyssey"], bj: ["JHN.11.32-36", "요한복음 11:32~36 · 함께 눈물 흘리신 예수님", "John 11:32–36 · Jesus Wept"] },
    hypo:       { cb: ["gen-servetus", "kl-sonyangwon", "kor-sorokdo"], vcs: [], ext: ["ext-mhdata"], bj: ["MAT.23.1-12", "마태복음 23장 · 말과 삶이 일치하는 길", "Matthew 23:1–12 · Words and Life"] },
    women:      { cb: ["sai-hildegard", "kl-seoseopyeong", "kch-geumsan"], vcs: ["annun"], ext: ["ext-bodyssey", "ext-bskorea"], bj: ["JHN.20.11-18", "요한복음 20:11~18 · 부활의 첫 증인 마리아", "John 20:11–18 · Mary Sent First"] },
    jesa:       { cb: ["kc-jeondong", "aa-kimkichang", "kp-ganghwa"], vcs: [], ext: ["ext-heritage", "ext-fno"], bj: ["EXO.20.12", "출애굽기 20:12 · 공경과 화목", "Exodus 20:12 · Honor & Peace"] },
    identity:   { cb: ["kch-geumsan", "read-martin", "kor-kwon"], vcs: [], ext: ["ext-ncmh"], bj: ["GEN.1.26-27", "창세기 1:26~27 · 하나님의 형상과 존엄", "Genesis 1:26–27 · Image of God"] },
    tongues:    { cb: ["bq-elgreco", "ic-pilgrim", "pil-taize"], vcs: ["lippi"], ext: ["ext-bskorea"], bj: ["ACT.2.1-13", "사도행전 2:1~13 · 성령과 여러 은사", "Acts 2:1–13 · Diverse Gifts"] },
    catholic:   { cb: ["kb2-common", "pil-taize", "kp-jeongdong"], vcs: ["comp"], ext: ["ext-fno", "ext-heritage"], bj: ["JHN.17.20-23", "요한복음 17:20~23 · 하나 되기를 구하신 기도", "John 17:20–23 · Prayer for Unity"] },
    interfaith: { cb: ["cl-gods", "bal-decani", "read-martin"], vcs: [], ext: ["ext-kmooc"], bj: ["LUK.10.25-37", "누가복음 10:25~37 · 선한 사마리아인 이야기", "Luke 10:25–37 · The Good Samaritan"] },
    cult:       { cb: ["an-jw", "kb2-saehangeul"], vcs: [], ext: ["ext-cult", "ext-bskorea"], bj: ["REV.1.1-8", "요한계시록 1:1~8 · 숨긴 암호가 아닌 열린 편지", "Revelation 1:1–8 · An Open Letter"] },
    parent:     { cb: ["hand-prodigal", "sb-narnia", "gr-babette"], vcs: [], ext: ["ext-mhdata"], bj: ["LUK.15.11-24", "누가복음 15:11~24 · 멀리서 보고 달려간 아버지", "Luke 15:11–24 · Running to Meet Him"] },
    fade:       { cb: ["bq-thomas", "dis-pilgrim", "ic-pilgrim"], vcs: ["rossetti"], ext: ["ext-mhdata", "ext-kmooc"], bj: ["JHN.20.24-29", "요한복음 20:24~29 · 의심하던 도마와의 만남", "John 20:24–29 · Meeting Thomas"] },
    canaan:     { cb: ["gr-babette", "pil-taize", "hand-prodigal"], vcs: [], ext: ["ext-mhdata", "ext-kmooc"], bj: ["MAT.11.28-30", "마태복음 11:28~30 · 지친 이를 쉬게 하는 초대", "Matthew 11:28–30 · Rest for the Weary"] }
  };

  function guessTopicFromText(text) {
    var t = String(text || "");
    var rules = [
      ["creation", /진화|빅뱅|공룡|46억|화석|창조|우주|과학/],
      ["cult", /신천지|이단|복음방|14만|계시록|비유\s*풀이|어머니\s*하나님|비밀.*공부/],
      ["depress", /우울|불안|잠이\s*안|정신과|무기력|약\s*먹/],
      ["pet", /강아지|고양이|반려|동물.*천국/],
      ["hell", /지옥|안\s*믿.*돌아가|구원\s*못/],
      ["jesa", /제사|차례|절해|추석|설날/],
      ["catholic", /성당|가톨릭|천주교|마리아|교황/],
      ["interfaith", /불교|이슬람|무슬림|타종교|절에/],
      ["women", /여자.*목사|여성.*안수|남녀/],
      ["identity", /동성애|성\s*정체성|퀴어|혐오/],
      ["hypo", /위선|비리|뉴스.*목사|돈만|헌금/],
      ["war", /여호수아|전쟁|다\s*죽이|학살|구약.*잔인/],
      ["inerrancy", /모순|숫자가\s*달|오류|성경.*틀린/],
      ["loaves", /오병이어|기적|바다.*걸|물이\s*포도주/],
      ["tongues", /방언|은사|성령.*느끼/],
      ["prayer", /기도.*안\s*들어|기도.*응답/],
      ["suffer", /재난|지진|사고|왜\s*고통|악을\s*막/],
      ["canaan", /교회\s*안\s*나가|가나안|혼자\s*믿|유튜브\s*예배/],
      ["parent", /아이가\s*교회|자녀가\s*교회|사춘기/]
    ];
    for (var i = 0; i < rules.length; i++) if (rules[i][1].test(t)) return rules[i][0];
    return "fade";
  }

  /* ---------- 5. 절기 코스 28장면 & 절기와 그림(feel.html) 자매 사이트 매핑 ---------- */
  var SEASON_BRIDGE = {
    "advent.html": {
      week1: { cb: ["adv-annunciation", "hl-nazareth", "lig-wreath"], vcs: ["simone", "annun"], bj: ["LUK.1.26-38", "누가복음 1:26~38", "Luke 1:26–38"], prac: { scene: "prayer", qKo: "마리아는 왜 몸을 움츠렸을까요?", qEn: "Why did Mary shrink back?" } },
      week2: { cb: ["mad-vladimir", "lig-lucia", "adv-calendar"], vcs: ["comp"], bj: ["LUK.1.39-45", "누가복음 1:39~45", "Luke 1:39–45"], prac: { qKo: "엄마 배 속 아기도 기뻐할 수 있어요?", qEn: "Can a baby be glad before it is born?" } },
      week3: { cb: ["orth-nativity", "cus-greccio", "aa-kimkichang"], vcs: [], bj: ["LUK.2.1-7", "누가복음 2:1~7", "Luke 2:1–7"], prac: { qKo: "예수님은 정말 마구간에서 태어나셨어요?", qEn: "Was Jesus really born in a stable?" } },
      week4: { cb: ["nat-honthorst", "hl-olivewood", "ksg-saebyeok"], vcs: [], bj: ["LUK.2.8-20", "누가복음 2:8~20", "Luke 2:8–20"], prac: { qKo: "왜 목자들에게 제일 먼저 알려 주셨어요?", qEn: "Why were the shepherds told first?" } }
    },
    "christmas.html": {
      scene1: { cb: ["nat-latour", "mor-christingle", "sil-truce"], vcs: [], bj: ["JHN.1.1-14", "요한복음 1:1~14", "John 1:1–14"], prac: { qKo: "아기 예수님한테서 정말 빛이 났어요?", qEn: "Did baby Jesus really shine?" } },
      scene2: { cb: ["bet-door", "tb-vasilopita"], vcs: ["comp"], bj: ["LUK.2.22-40", "누가복음 2:22~40", "Luke 2:22–40"], prac: { qKo: "시므온 할아버지는 아기를 어떻게 알아봤어요?", qEn: "How did old Simeon recognize the baby?" } },
      scene3: { cb: ["bet-giotto", "mor-star", "epi-chalk"], vcs: [], bj: ["MAT.2.1-12", "마태복음 2:1~12", "Matthew 2:1–12"], prac: { scene: "creation", qKo: "박사들이 본 별은 어떤 별이었어요?", qEn: "What kind of star did the Magi see?" } },
      scene4: { cb: ["egy-holyfamily", "bal-decani"], vcs: [], bj: ["MAT.2.13-15", "마태복음 2:13~15", "Matthew 2:13–15"], prac: { scene: "suffer", qKo: "아기 예수님도 피난을 가셨어요?", qEn: "Did baby Jesus have to flee too?" } }
    },
    "after-epiphany.html": {
      scene1: { cb: ["epi-timkat", "kp-ganghwa"], vcs: [], bj: ["MAT.3.13-17", "마태복음 3:13~17", "Matthew 3:13–17"], prac: { qKo: "예수님은 왜 세례를 받으셨어요?", qEn: "Why was Jesus baptized?" } },
      scene2: { cb: ["gr-babette", "jf-chosen"], vcs: [], bj: ["JHN.2.1-11", "요한복음 2:1~11", "John 2:1–11"], prac: { scene: "loaves", qKo: "물이 정말 포도주가 됐어요?", qEn: "Did the water really turn into wine?" } },
      scene3: { cb: ["ren-maesta", "hand-matthew"], vcs: [], bj: ["MAT.4.18-22", "마태복음 4:18~22", "Matthew 4:18–22"], prac: { qKo: "베드로는 왜 그물을 버려두고 따라갔어요?", qEn: "Why did Peter leave his nets and follow Jesus?" } },
      scene4: { cb: ["rus-theophanes", "il-kells"], vcs: [], bj: ["MAT.17.1-9", "마태복음 17:1~9", "Matthew 17:1–9"], prac: { qKo: "예수님 옷이 왜 하얗게 빛났어요?", qEn: "Why did Jesus’ clothes shine so white?" } }
    },
    "lent.html": {
      scene1: { cb: ["ren-maesta", "sh-pretzel"], vcs: [], bj: ["MAT.4.1-11", "마태복음 4:1~11", "Matthew 4:1–11"], prac: { qKo: "예수님도 시험을 보셨어요?", qEn: "Was Jesus tempted too?" } },
      scene2: { cb: ["hand-prodigal", "sh-forgive"], vcs: [], bj: ["LUK.15.11-32", "누가복음 15:11~32", "Luke 15:11–32"], prac: { scene: "parent", qKo: "아빠는 왜 혼내지 않았어요?", qEn: "Why didn’t the father scold him?" } },
      scene3: { cb: ["kor-kwon", "sb-anne"], vcs: [], bj: ["MRK.10.13-16", "마가복음 10:13~16", "Mark 10:13–16"], prac: { qKo: "예수님도 아기를 안아 주셨어요?", qEn: "Did Jesus hold babies too?" } },
      scene4: { cb: ["hand-matthew", "kch-geumsan"], vcs: [], bj: ["LUK.19.1-10", "누가복음 19:1~10", "Luke 19:1–10"], prac: { qKo: "삭개오는 왜 나무에 올라갔어요?", qEn: "Why did Zacchaeus climb a tree?" } },
      scene5: { cb: ["ath-chora", "ren-isenheim"], vcs: [], bj: ["JHN.11.1-44", "요한복음 11:1~44", "John 11:1–44"], prac: { scene: "suffer", qKo: "예수님도 우셨어요?", qEn: "Did Jesus cry too?" } },
      scene6: { cb: ["hw-palm", "ren-maesta"], vcs: [], bj: ["MAT.21.1-11", "마태복음 21:1~11", "Matthew 21:1–11"], prac: { qKo: "왕이 왜 나귀를 타요?", qEn: "Why would a king ride a donkey?" } }
    },
    "easter.html": {
      scene1: { cb: ["ev-candle", "eg-redeggs", "adv-annunciation"], vcs: ["comp"], bj: ["JHN.20.1-18", "요한복음 20:1~18", "John 20:1–18"], prac: { scene: "women", qKo: "마리아는 왜 예수님을 못 알아봤어요?", qEn: "Why didn’t Mary recognize Jesus?" } },
      scene2: { cb: ["bq-thomas", "dis-pilgrim"], vcs: [], bj: ["JHN.20.19-29", "요한복음 20:19~29", "John 20:19–29"], prac: { scene: "fade", qKo: "도마는 왜 만져 봐야 믿는다고 했어요?", qEn: "Why did Thomas want to touch before he believed?" } },
      scene3: { cb: ["gr-babette", "pas-supper"], vcs: [], bj: ["LUK.24.13-35", "누가복음 24:13~35", "Luke 24:13–35"], prac: { scene: "canaan", qKo: "엠마오로 가던 제자들은 언제 예수님을 알아봤어요?", qEn: "When did the disciples on the road to Emmaus recognize Jesus?" } },
      scene4: { cb: ["jf-chosen", "sh-forgive"], vcs: [], bj: ["JHN.21.1-14", "요한복음 21:1~14", "John 21:1–14"], prac: { qKo: "예수님이 제자들한테 아침밥을 차려 주셨어요?", qEn: "Did Jesus make breakfast for his disciples?" } },
      scene5: { cb: ["bet-giotto", "ath-chora"], vcs: [], bj: ["ACT.1.1-11", "사도행전 1:1~11", "Acts 1:1–11"], prac: { qKo: "예수님은 하늘 어디로 가셨어요?", qEn: "Where in heaven did Jesus go?" } },
      scene6: { cb: ["bq-elgreco", "pil-taize"], vcs: [], bj: ["ACT.2.1-13", "사도행전 2:1~13", "Acts 2:1–13"], prac: { scene: "tongues", qKo: "머리 위의 불꽃은 뜨겁지 않았어요?", qEn: "Weren’t the flames on their heads hot?" } }
    },
    "after-pentecost.html": {
      scene1: { cb: ["orth-trinity", "pil-taize"], vcs: [], bj: ["GEN.18.1-8", "창세기 18:1~8", "Genesis 18:1–8"], prac: { qKo: "하나님이 세 분이에요?", qEn: "Is God three people?" } },
      scene2: { cb: ["hymn-well", "care-vangogh"], vcs: [], bj: ["MRK.4.35-41", "마가복음 4:35~41", "Mark 4:35–41"], prac: { scene: "prayer", qKo: "폭풍이 치는데 예수님은 어떻게 주무실 수 있었어요?", qEn: "How could Jesus sleep in a storm?" } },
      scene3: { cb: ["care-vangogh", "cl-gods", "bal-decani"], vcs: [], bj: ["LUK.10.25-37", "누가복음 10:25~37", "Luke 10:25–37"], prac: { scene: "interfaith", qKo: "내 이웃은 누구예요?", qEn: "Who is my neighbor?" } },
      scene4: { cb: ["gr-babette", "jf-chosen"], vcs: [], bj: ["JHN.6.1-14", "요한복음 6:1~14", "John 6:1–14"], prac: { scene: "loaves", qKo: "보리떡 다섯 개로 정말 오천 명이 먹었어요?", qEn: "Did five thousand people really eat from five loaves?" } },
      scene5: { cb: ["kor-sorokdo", "kl-sonyangwon"], vcs: [], bj: ["LUK.17.11-19", "누가복음 17:11~19", "Luke 17:11–19"], prac: { qKo: "왜 한 사람만 돌아와서 고맙다고 했어요?", qEn: "Why did only one man come back to say thank you?" } },
      scene6: { cb: ["read-martin", "kl-seoseopyeong", "kor-kwon"], vcs: [], bj: ["MAT.25.31-46", "마태복음 25:31~46", "Matthew 25:31–46"], prac: { scene: "hypo", qKo: "예수님을 어디서 만날 수 있어요?", qEn: "Where can we meet Jesus?" } }
    }
  };

  var FEEL_BRIDGE = {
    "art:thomas":   { cb: ["bq-thomas", "dis-pilgrim"], vcs: [], bj: ["JHN.20.24-29", "요한복음 20:24~29", "John 20:24–29"] },
    "art:prodigal": { cb: ["hand-prodigal", "sh-forgive"], vcs: [], bj: ["LUK.15.11-32", "누가복음 15:11~32", "Luke 15:11–32"] },
    "art:isenheim": { cb: ["ren-isenheim", "ath-chora"], vcs: [], bj: ["MAT.27.45-50", "마태복음 27:45~50 · 부활", "Matthew 27:45–50 & Resurrection"] },
    "art:angelico": { cb: ["ren-annunciation", "adv-annunciation", "hl-nazareth"], vcs: ["comp", "annun"], bj: ["LUK.1.26-38", "누가복음 1:26~38", "Luke 1:26–38"] },
    "art:latour":   { cb: ["nat-latour", "nat-honthorst"], vcs: [], bj: ["LUK.2.1-7", "누가복음 2:1~7", "Luke 2:1–7"] },
    "art:elgreco":  { cb: ["bq-elgreco", "pil-taize"], vcs: [], bj: ["ACT.2.1-13", "사도행전 2:1~13", "Acts 2:1–13"] },
    "art:millet":   { cb: ["bq-angelus", "hand-durer"], vcs: [], bj: ["PSA.141.2", "시편 141:2 · 저녁 기도", "Psalm 141:2 · Evening Prayer"] },

    "make:wreath":       { cb: ["lig-wreath", "adv-calendar"], bj: ["ISA.9.2", "이사야 9:2 · 어둠 속 큰 빛", "Isaiah 9:2"] },
    "make:christingle":  { cb: ["mor-christingle", "nat-latour"], bj: ["JHN.1.4-5", "요한복음 1:4~5", "John 1:4–5"] },
    "make:star":         { cb: ["mor-star", "lig-parol"], bj: ["MAT.2.1-12", "마태복음 2:1~12", "Matthew 2:1–12"] },
    "make:manger":       { cb: ["cus-greccio", "hl-olivewood"], bj: ["LUK.2.1-7", "누가복음 2:1~7", "Luke 2:1–7"] },
    "make:livenativity": { cb: ["cus-greccio", "nat-honthorst"], bj: ["LUK.2.8-20", "누가복음 2:8~20", "Luke 2:8–20"] },
    "make:nicholas":     { cb: ["adv-nicholas"], bj: ["MAT.6.3-4", "마태복음 6:3~4 · 은밀한 나눔", "Matthew 6:3–4"] },
    "make:lucia":        { cb: ["lig-lucia"], bj: ["JHN.1.5", "요한복음 1:5", "John 1:5"] },
    "make:dawn":         { cb: ["ksg-saebyeok", "sil-truce"], bj: ["LUK.2.10-14", "누가복음 2:10~14", "Luke 2:10–14"] },
    "make:vasilopita":   { cb: ["tb-vasilopita"], bj: ["ACT.2.46", "사도행전 2:46 · 떡을 떼며 나눔", "Acts 2:46"] },
    "make:starsingers":  { cb: ["epi-chalk", "bet-giotto"], bj: ["MAT.2.1-12", "마태복음 2:1~12", "Matthew 2:1–12"] },
    "make:questions":    { cb: ["pas-supper"], bj: ["EXO.12.26", "출애굽기 12:26 · 아이들의 질문", "Exodus 12:26"] },
    "make:eggs":         { cb: ["eg-redeggs", "ev-candle"], bj: ["LUK.24.1-8", "누가복음 24:1~8", "Luke 24:1–8"] },
    "make:honey":        { cb: ["il-kells", "km-bskorea"], bj: ["PSA.119.103", "시편 119:103", "Psalm 119:103"] },
    "make:animals":      { cb: ["sai-assisi", "kor-kwon"], bj: ["GEN.1.24-25", "창세기 1:24~25", "Genesis 1:24–25"] },
    "make:martin":       { cb: ["read-martin"], bj: ["MAT.25.35-40", "마태복음 25:35~40", "Matthew 25:35–40"] },
    "make:thanks":       { cb: ["kc-jeondong"], bj: ["PSA.100.1-5", "시편 100편", "Psalm 100"] },
    "make:lentbox":      { cb: ["sh-forgive", "read-martin"], bj: ["ISA.58.6-7", "이사야 58:6~7", "Isaiah 58:6–7"] },
    "make:pretzel":      { cb: ["sh-pretzel", "hand-durer"], bj: ["PSA.141.2", "시편 141:2", "Psalm 141:2"] },
    "make:palm":         { cb: ["hw-palm"], bj: ["MAT.21.1-11", "마태복음 21:1~11", "Matthew 21:1–11"] },
    "make:handwash":     { cb: ["pas-supper"], bj: ["JHN.13.1-15", "요한복음 13:1~15", "John 13:1–15"] },
    "make:alleluia":     { cb: ["ev-candle"], bj: ["PSA.150.1-6", "시편 150편", "Psalm 150"] },
    "make:garden":       { cb: ["ev-candle", "eg-redeggs"], bj: ["JHN.20.1-18", "요한복음 20:1~18", "John 20:1–18"] },
    "make:sunrise":      { cb: ["ev-candle", "mor-star"], bj: ["MRK.16.1-8", "마가복음 16:1~8", "Mark 16:1–8"] },
    "make:birthday":     { cb: ["bq-elgreco"], bj: ["ACT.2.1-13", "사도행전 2:1~13", "Acts 2:1–13"] },
    "make:pinwheel":     { cb: ["bq-elgreco"], bj: ["JHN.3.8", "요한복음 3:8", "John 3:8"] },
    "make:tongues":      { cb: ["bq-elgreco", "hl-nazareth"], bj: ["ACT.2.4-11", "사도행전 2:4~11", "Acts 2:4–11"] },
    "make:illum":        { cb: ["il-kells", "book-sinaiticus"], bj: ["PSA.119.105", "시편 119:105", "Psalm 119:105"] },
    "make:creation":     { cb: ["il-moralisee", "sai-assisi"], bj: ["GEN.1.26-31", "창세기 1:26~31", "Genesis 1:26–31"] },
    "make:treasure":     { cb: ["km-bskorea", "kp-jeongdong"], bj: ["LUK.22.19-20", "누가복음 22:19~20", "Luke 22:19–20"] },
    "make:sukkot":       { cb: ["bet-star"], bj: ["LEV.23.40-43", "레위기 23:40~43", "Leviticus 23:40–43"] },

    "place:ganghwa":    { cb: ["kp-ganghwa", "aa-kimkichang"] },
    "place:yanghwajin": { cb: ["kor-hulbert", "km-bskorea"] },
    "place:jeongdong":  { cb: ["kp-jeongdong", "kb2-common"] },
    "place:stnicholas": { cb: ["orth-trinity", "adv-nicholas"] },
    "place:cheongna":   { cb: ["kch-cheongna"] },
    "place:kwon":       { cb: ["kor-kwon"] },
    "place:geumsan":    { cb: ["kch-geumsan", "kc-jeondong"] },
    "place:yangnim":    { cb: ["kl-seoseopyeong"] },
    "place:macau":      { cb: ["ms-macau"] },
    "place:colmar":     { cb: ["ren-isenheim"] },
    "place:potsdam":    { cb: ["bq-thomas"] },
    "place:sagrada":    { cb: ["sf-sagrada"] }
  };

  /* ---------- 6. 갤러리형 컴팩트 그리드 & 플로팅 바 스타일 주입 ---------- */
  function injectStyles() {
    if (document.getElementById("qp-bridge-css")) return;
    var st = document.createElement("style");
    st.id = "qp-bridge-css";
    st.textContent = [
      ".qpb-box{background:var(--surface,#fff);border:1px solid var(--line,#CFDCD8);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:14px;margin-top:4px}",
      ".qpb-box.has-float{padding-bottom:22px;margin-bottom:56px}",
      ".qpb-head{display:flex;flex-direction:column;gap:4px}",
      ".qpb-eyebrow{font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--accent,#0F5E55)}",
      ".qpb-head h3,.qpb-head h2{margin:0;line-height:1.35}",
      ".qpb-sub{font-size:13.8px;color:var(--muted,#4B5D58);line-height:1.58;margin:0}",
      ".qpb-grid{display:grid;grid-template-columns:1fr;gap:11px}",
      "@media (min-width:620px){.qpb-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}}",
      ".qpb-item{border:1px solid var(--line,#CFDCD8);border-radius:14px;padding:12px;background:var(--bg,#F4F7F6);display:flex;flex-direction:column;gap:9px;min-width:0;transition:border-color .18s,background-color .18s}",
      ".qpb-item.picked{border-color:var(--accent,#0F5E55);background:color-mix(in srgb,var(--accent-soft,var(--soft,#E1F0ED)) 42%,var(--surface,#fff))}",
      ".qpb-card-hd{display:grid;grid-template-columns:66px minmax(0,1fr);gap:11px;align-items:start}",
      ".qpb-thumb{position:relative;width:66px;height:66px;border-radius:11px;overflow:hidden;background:#EEF4F2;border:1px solid rgba(15,94,85,.13);display:block;flex-shrink:0}",
      ".qpb-thumb svg{width:100%;height:100%;display:block}",
      ".qpb-thumb .qpb-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}",
      ".qpb-meta{display:flex;flex-direction:column;gap:4px;min-width:0}",
      ".qpb-top{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap}",
      ".qpb-badge{display:inline-flex;align-items:center;font-size:11.5px;font-weight:700;padding:2px 8px;border-radius:999px;background:var(--accent-soft,var(--soft,#E1F0ED));color:var(--accent,#0F5E55);max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".qpb-pick{display:inline-flex;align-items:center;justify-content:center;min-height:27px;padding:2px 9px;border-radius:999px;border:1px solid var(--line,#CFDCD8);background:var(--surface,#fff);color:var(--muted,#4B5D58);font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap}",
      ".qpb-pick:hover{border-color:var(--accent,#0F5E55);color:var(--accent,#0F5E55)}",
      ".qpb-pick[aria-pressed='true']{border-color:var(--accent,#0F5E55);background:var(--accent-soft,var(--soft,#E1F0ED));color:var(--accent,#0F5E55);font-weight:700}",
      ".qpb-ttl{font-weight:700;font-size:15px;line-height:1.36;color:var(--ink,#14231F)}",
      ".qpb-desc{font-size:13px;color:var(--muted,#4B5D58);line-height:1.48;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      ".qpb-q{background:var(--surface,#fff);border:1px solid color-mix(in srgb,var(--line,#CFDCD8) 72%,transparent);border-radius:10px;padding:8px 10px;display:flex;flex-direction:column;gap:2px;font-size:13px;line-height:1.52}",
      ".qpb-ql{font-size:11.5px;font-weight:700;color:var(--accent,#0F5E55)}",
      ".qpb-qt{color:var(--ink,#14231F)}",
      "details.qpb-tip{border:none;padding:0;margin:0;background:transparent}",
      "details.qpb-tip>summary{list-style:none;cursor:pointer;font-size:12.2px;font-weight:600;color:var(--muted,#4B5D58);display:inline-flex;align-items:center;gap:4px;padding:2px 0}",
      "details.qpb-tip>summary::-webkit-details-marker{display:none}",
      "details.qpb-tip>summary::after{content:'▾';font-size:11px;color:var(--accent,#0F5E55)}",
      "details.qpb-tip[open]>summary::after{content:'▴'}",
      "details.qpb-tip .qpb-tip-body{margin-top:5px;padding:7px 10px;border-radius:8px;background:var(--surface,#fff);border-left:2.5px solid var(--accent,#0F5E55);font-size:12.5px;line-height:1.52;color:var(--muted,#4B5D58)}",
      ".qpb-acts{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:auto;padding-top:2px}",
      ".qpb-btn{display:inline-flex;align-items:center;justify-content:center;min-height:33px;padding:4px 11px;border-radius:9px;border:1px solid color-mix(in srgb,var(--accent,#0F5E55) 42%,var(--line,#CFDCD8));background:var(--surface,#fff);color:var(--accent,#0F5E55);font-size:12.8px;font-weight:700;text-decoration:none;cursor:pointer}",
      ".qpb-btn:hover{background:var(--accent-soft,var(--soft,#E1F0ED));border-color:var(--accent,#0F5E55)}",
      ".qpb-btn.sub{border-color:var(--line,#CFDCD8);background:transparent;color:var(--muted,#4B5D58);font-weight:600}",
      ".qpb-btn.sub:hover{color:var(--accent,#0F5E55);border-color:var(--accent,#0F5E55)}",
      ".qpb-btn.solid{background:var(--accent,#0F5E55);border-color:var(--accent,#0F5E55);color:var(--accent-ink,var(--on-accent,#fff))}",
      ".qpb-btn.solid:hover{filter:brightness(1.06)}",
      ".qpb-float{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom,14px));transform:translateX(-50%);z-index:60;display:flex;align-items:center;gap:8px;padding:7px 9px 7px 15px;border-radius:999px;background:var(--ink,#14231F);color:#F7FAF9;box-shadow:0 12px 28px rgba(14,32,28,.28);max-width:calc(100vw - 24px);animation:qpbFloatIn .22s ease-out}",
      "@keyframes qpbFloatIn{from{transform:translate(-50%,12px);opacity:0}to{transform:translate(-50%,0);opacity:1}}",
      ".qpb-float-cnt{font-size:13.5px;font-weight:700;white-space:nowrap}",
      ".qpb-float-clear{border:1px solid rgba(255,255,255,.26);background:transparent;color:rgba(247,250,249,.86);border-radius:999px;padding:5px 10px;font-size:12px;cursor:pointer;white-space:nowrap}",
      ".qpb-float-cta{border:none;border-radius:999px;padding:8px 15px;background:var(--accent,#0F5E55);color:#fff;font-size:13.5px;font-weight:700;cursor:pointer;white-space:nowrap;box-shadow:0 0 0 1px rgba(255,255,255,.16) inset}",
      ".qpb-pack{border:1px solid var(--accent,#0F5E55);border-radius:14px;padding:15px;background:color-mix(in srgb,var(--accent-soft,var(--soft,#E1F0ED)) 32%,var(--surface,#fff));display:flex;flex-direction:column;gap:10px;scroll-margin-top:18px}",
      ".qpb-pack-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}",
      ".qpb-presets{display:flex;flex-wrap:wrap;gap:6px}",
      ".qpb-chip{min-height:34px;padding:4px 12px;border-radius:999px;border:1px solid var(--line,#CFDCD8);background:var(--surface,#fff);color:var(--ink,#14231F);font-size:12.8px;cursor:pointer;text-align:left}",
      ".qpb-chip[aria-pressed='true']{border-color:var(--accent,#0F5E55);background:var(--accent-soft,var(--soft,#E1F0ED));color:var(--accent,#0F5E55);font-weight:700}",
      ".qpb-row2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,12.5rem);gap:8px}",
      "@media (max-width:560px){.qpb-row2{grid-template-columns:1fr}}",
      ".qpb-sister{background:var(--soft,var(--accent-soft,#F1ECF8));border:1px solid var(--line,#E6E1D9);border-radius:16px;padding:15px 16px;display:flex;flex-direction:column;gap:11px}",
      ".qpb-sister h3,.qpb-sister h4{margin:0;font-size:14.5px;font-weight:700;color:var(--accent,#5B3E8C);font-family:var(--sans,inherit)}",
      ".qpb-sgrid{display:grid;grid-template-columns:1fr;gap:10px}",
      "@media (min-width:620px){.qpb-sgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}",
      ".qpb-scard{display:flex;flex-direction:column;gap:8px;background:var(--surface,#fff);border:1px solid var(--line,#E6E1D9);border-radius:13px;padding:11px 12px;min-width:0}",
      ".qpb-scard-hd{display:grid;grid-template-columns:56px minmax(0,1fr);gap:10px;align-items:start}",
      ".qpb-scard .qpb-thumb{width:56px;height:56px;border-radius:10px}",
      ".qpb-scard .st{font-size:11.5px;font-weight:700;color:var(--accent,#5B3E8C)}",
      ".qpb-scard .sn{font-weight:700;font-size:14.5px;color:var(--ink,#1C1A17);line-height:1.35}",
      ".qpb-scard .sd{font-size:12.8px;color:var(--muted,#5F584F);line-height:1.48;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      ".qpb-sbtns{display:flex;flex-wrap:wrap;gap:6px;margin-top:auto}",
      ".qpb-sbtn{display:inline-flex;align-items:center;min-height:31px;padding:3px 10px;border-radius:8px;border:1px solid color-mix(in srgb,var(--accent,#5B3E8C) 42%,var(--line,#E6E1D9));background:var(--surface,#fff);color:var(--accent,#5B3E8C);font-size:12.2px;font-weight:700;text-decoration:none}",
      ".qpb-sbtn:hover{background:var(--soft,var(--accent-soft,#F1ECF8));border-color:var(--accent,#5B3E8C)}",
      ".qpb-sbtn.sub{border-color:var(--line,#E6E1D9);background:transparent;color:var(--muted,#5F584F);font-weight:600}",
      ".qpb-postcard{background:var(--surface,#fff);border:1px solid var(--line,#CFDCD8);border-radius:18px;padding:22px 20px;display:flex;flex-direction:column;gap:16px;box-shadow:0 10px 28px -20px rgba(15,40,35,.2)}",
      ".qpb-greeting{background:color-mix(in srgb,var(--accent-soft,#E1F0ED) 48%,var(--surface,#fff));border-radius:13px;padding:14px 16px;font-size:1.02rem;line-height:1.68;color:var(--ink,#14231F)}",
      ".qpb-inv{display:flex;flex-direction:column;gap:22px}",
      ".qpb-inv-top{display:flex;flex-direction:column}",
      ".qpb-inv-hero{position:relative;overflow:hidden;border-radius:22px;padding:34px 24px 44px;color:#F7F3EA;background:radial-gradient(120% 95% at 84% 16%,rgba(240,192,108,.24),transparent 56%),radial-gradient(90% 80% at 14% 86%,rgba(99,199,184,.16),transparent 58%),linear-gradient(155deg,#0B1220 0%,#142336 54%,#162D28 100%);box-shadow:0 20px 42px -24px rgba(8,14,24,.62)}",
      ".qpb-inv-hero.has-no-letter{padding-bottom:32px}",
      ".qpb-inv-bg{position:absolute;inset:0;background:url('img/xcomet-halley-1986.jpg') center 36%/cover no-repeat;opacity:.22;mix-blend-mode:screen;pointer-events:none}",
      ".qpb-motes{position:absolute;inset:0;pointer-events:none;overflow:hidden}",
      ".qpb-mote{position:absolute;border-radius:50%;background:radial-gradient(circle,#FFF6DC 0%,rgba(243,204,126,.55) 55%,transparent 100%);opacity:.55;animation:qpbMoteFloat 7.5s ease-in-out infinite}",
      "@keyframes qpbMoteFloat{0%,100%{transform:translate3d(0,0,0) scale(.92);opacity:.32}50%{transform:translate3d(5px,-14px,0) scale(1.18);opacity:.82}}",
      "@media (prefers-reduced-motion:reduce){.qpb-mote{animation:none}}",
      ".qpb-inv-inner{position:relative;z-index:2;display:flex;flex-direction:column;align-items:flex-start;gap:9px}",
      ".qpb-inv-kicker{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:rgba(242,199,120,.14);border:1px solid rgba(242,199,120,.34);color:#F4D390;font-size:11.8px;font-weight:700;letter-spacing:.04em}",
      ".qpb-inv-title{font-family:var(--font-head,serif);font-size:clamp(1.35rem,3.6vw,1.8rem);line-height:1.36;color:#FCF9F2;margin:2px 0 0;text-shadow:0 2px 14px rgba(0,0,0,.42)}",
      ".qpb-inv-sub{font-size:14px;line-height:1.62;color:rgba(238,233,222,.84);max-width:36rem;margin:0}",
      ".qpb-letter{position:relative;z-index:3;margin:-24px 14px 0;padding:18px 20px 16px;border-radius:18px;background:#FCF9F2;border:1px solid #E5DCC6;color:#221E18;box-shadow:0 14px 30px -18px rgba(12,20,30,.28)}",
      ".qpb-letter::before{content:'';position:absolute;top:-7px;left:28px;width:13px;height:13px;background:#FCF9F2;border-top:1px solid #E5DCC6;border-left:1px solid #E5DCC6;transform:rotate(45deg)}",
      "@media (prefers-color-scheme:dark){:root:not([data-theme='light']) .qpb-letter{background:#1B2422;border-color:#354641;color:#F0EDE5}:root:not([data-theme='light']) .qpb-letter::before{background:#1B2422;border-color:#354641}}",
      ":root[data-theme='dark'] .qpb-letter{background:#1B2422;border-color:#354641;color:#F0EDE5}",
      ":root[data-theme='dark'] .qpb-letter::before{background:#1B2422;border-color:#354641}",
      ".qpb-letter-mark{font-size:11.8px;font-weight:700;color:#9A6D24;letter-spacing:.02em;display:inline-flex;align-items:center;gap:5px}",
      "@media (prefers-color-scheme:dark){:root:not([data-theme='light']) .qpb-letter-mark{color:#E6C075}}",
      ":root[data-theme='dark'] .qpb-letter-mark{color:#E6C075}",
      ".qpb-letter-txt{font-family:var(--font-head,serif);font-size:1.03rem;line-height:1.72;margin:6px 0 0;word-break:keep-all}",
      ".qpb-letter-from{margin:8px 0 0;text-align:right;font-size:13px;font-weight:600;color:var(--muted,#5A6662)}",
      ".qpb-showcase-list{display:grid;grid-template-columns:1fr;gap:16px}",
      "@media (min-width:660px){.qpb-showcase-list.multi{grid-template-columns:repeat(2,minmax(0,1fr))}.qpb-showcase-list.odd>.qpb-showcase:first-child{grid-column:1/-1}.qpb-showcase-list.odd>.qpb-showcase:first-child .qpb-sc-media{max-height:340px}}",
      ".qpb-showcase{border-radius:18px;overflow:hidden;background:var(--surface,#fff);border:1px solid var(--line,#CFDCD8);display:flex;flex-direction:column;box-shadow:0 12px 28px -20px rgba(12,24,32,.26);transition:transform .22s ease,box-shadow .22s ease}",
      ".qpb-showcase:hover{transform:translateY(-2px);box-shadow:0 16px 34px -18px rgba(12,24,32,.34)}",
      ".qpb-sc-media{position:relative;width:100%;aspect-ratio:16/9;max-height:360px;overflow:hidden;background:#101926;display:block;text-decoration:none}",
      ".qpb-sc-media>svg{position:absolute;inset:0;width:100%;height:100%;display:block}",
      ".qpb-sc-media .qpb-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .55s ease}",
      ".qpb-showcase:hover .qpb-sc-media .qpb-img{transform:scale(1.035)}",
      ".qpb-sc-scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,13,22,.24) 0%,rgba(8,13,22,.12) 34%,rgba(8,13,22,.78) 73%,rgba(8,13,22,.95) 100%);pointer-events:none}",
      ".qpb-sc-badge{position:absolute;top:12px;left:12px;z-index:2;padding:3px 10px;border-radius:999px;background:rgba(12,20,30,.66);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.18);color:#F3DFB5;font-size:11.5px;font-weight:700;max-width:calc(100% - 24px);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
      ".qpb-sc-over{position:absolute;left:16px;right:16px;bottom:14px;z-index:2;display:flex;flex-direction:column;gap:4px}",
      ".qpb-sc-ttl{font-family:var(--font-head,serif);font-weight:700;font-size:clamp(1.05rem,2.3vw,1.26rem);line-height:1.34;color:#FCF9F2;text-shadow:0 2px 10px rgba(0,0,0,.55)}",
      ".qpb-sc-desc{font-size:13px;line-height:1.46;color:rgba(239,234,224,.88);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}",
      ".qpb-sc-body{padding:14px 16px 15px;display:flex;flex-direction:column;gap:10px;flex:1}",
      ".qpb-sc-q{font-size:13.6px;line-height:1.58;color:var(--ink,#14231F);padding:10px 12px;border-radius:11px;background:color-mix(in srgb,var(--accent-soft,#E1F0ED) 38%,var(--surface,#fff))}",
      ".qpb-sc-ql{font-weight:700;color:var(--accent,#0F5E55);margin-right:3px}",
      ".qpb-inv-sec{display:flex;flex-direction:column;gap:12px}",
      ".qpb-inv-sec-k{font-size:12px;font-weight:700;letter-spacing:.04em;color:var(--accent,#0F5E55);margin:0}",
      "html.course-big{font-size:114%}",
      ".bar-tools{display:inline-flex;align-items:center;gap:7px;flex-wrap:wrap}"
    ].join("\n");
    document.head.appendChild(st);
  }

  /* ---------- 7. 서버리스 URL 나눔 카드('?pack=QP2....') 직렬화 / 복원 ---------- */
  function toB64Url(str) {
    var bytes = new TextEncoder().encode(str), bin = "";
    for (var i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function fromB64Url(b64) {
    var s = String(b64 || "").replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s), bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function validToken(tok) {
    var m = /^(cb|vcs|ext|bj|res|th):([A-Za-z0-9._-]+)$/.exec(String(tok || ""));
    if (!m) return false;
    var kind = m[1], id = m[2];
    if (kind === "cb") return !!CB[id];
    if (kind === "vcs") return !!VCS[id];
    if (kind === "ext") return !!EXT[id];
    if (kind === "bj") return /^[A-Z0-9]+\.\d+/.test(id);
    if (kind === "res") return typeof RES !== "undefined" && !!RES[id] && !!RES[id].url;
    if (kind === "th") return typeof window.QPThinkers !== "undefined" && !!window.QPThinkers.byId(id);
    return false;
  }

  function encodePack(data) {
    var items = (data.items || []).filter(validToken).slice(0, 5);
    if (!items.length) return "";
    var payload = {
      v: 2,
      t: String(data.topic || "").slice(0, 24),
      a: data.aud === "parent" ? "p" : "k",
      m: String(data.msg || "").trim().slice(0, 160),
      f: String(data.from || "").trim().slice(0, 30),
      i: items
    };
    return "QP2." + toB64Url(JSON.stringify(payload));
  }

  function decodePack(raw) {
    var s = String(raw || "").trim();
    var body = s.indexOf("QP2.") === 0 ? s.slice(4) : s;
    if (!body) return null;
    try {
      var d = JSON.parse(fromB64Url(body));
      if (!d || !Array.isArray(d.i)) return null;
      var items = d.i.filter(validToken).slice(0, 5);
      if (!items.length) return null;
      return {
        topic: String(d.t || ""),
        aud: d.a === "p" ? "parent" : "kid",
        msg: String(d.m || "").slice(0, 160),
        from: String(d.f || "").slice(0, 30),
        items: items
      };
    } catch (e) { return null; }
  }

  /* 토큰 하나를 갤러리 카드용 객체로 변환 (코드/연령 슬러그 무노출) */
  function resolveToken(tok, en) {
    var m = /^(cb|vcs|ext|bj|res):([A-Za-z0-9._-]+)$/.exec(String(tok || ""));
    if (!m) return null;
    var kind = m[1], id = m[2];
  var CB_WIDE_POS = {
    "il-moralisee": "56% 24%", "nat-latour": "55% 34%", "adv-annunciation": "55% 36%",
    "ren-annunciation": "58% 36%", "hand-prodigal": "34% 30%", "bq-thomas": "45% 34%",
    "bq-elgreco": "50% 32%", "mad-vladimir": "50% 28%", "orth-trinity": "48% 36%"
  };

  if (kind === "cb" && CB[id]) {
      var c = CB[id], tx = en ? c.en : c.ko;
      var cv = CB_CV[id] || [50, 50];
      var tip = CB_TIP[id] ? (en ? CB_TIP[id][1] : CB_TIP[id][0]) : "";
      var fb = LOCAL_CB_FALLBACK[id] || "img/illum-2.jpg";
      return {
        token: tok, kind: "cb",
        emblem: "art",
        thumbUrl: cardbookThumbUrl(id),
        fallbackUrl: fb,
        wideUrl: cardbookThumbUrl(id),
        pos: cv[0] + "% " + cv[1] + "%",
        widePos: CB_WIDE_POS[id] || (cv[0] + "% " + Math.max(24, cv[1] - 8) + "%"),
        badge: en ? "Culture Cardbook" : "기독교 문화 카드북",
        title: tx[0], desc: tx[1],
        question: tx[2],
        caution: tip,
        primaryUrl: cardbookUrl(id, c.deep, true),
        primaryLabel: en ? "Easy Read ↗" : "쉽게 읽기 ↗",
        secondaryUrl: cardbookUrl(id, c.deep, false),
        secondaryLabel: en ? "Deep Read ↗" : "깊이 읽기 ↗"
      };
    }
    if (kind === "vcs" && VCS[id]) {
      var v = VCS[id], vt = en ? v.en : v.ko;
      return {
        token: tok, kind: "vcs",
        emblem: "art",
        thumbUrl: vcsThumbUrl(v.img),
        fallbackUrl: "img/advent1-martini.jpg",
        wideUrl: vcsThumbUrl(v.img),
        pos: v.pos || "50% 45%",
        badge: en ? "Biblical Art Commentary" : "성경 미술 해설",
        title: vt[0], desc: vt[1],
        question: vt[2],
        caution: vt[3] || "",
        primaryUrl: vcsKoUrl(v.path),
        primaryLabel: en ? "Open Art Guide ↗" : "미술 해설 열기 ↗"
      };
    }
    if (kind === "ext" && EXT[id]) {
      var ex = EXT[id], et = en ? ex.en : ex.ko;
      return {
        token: tok, kind: "ext",
        emblem: ex.emblem || "columns",
        thumbUrl: "",
        wideUrl: extShowcaseImg(id),
        pos: "50% 42%",
        badge: et.badge,
        title: et.title, desc: et.note,
        question: et.talk,
        caution: et.caution || "",
        primaryUrl: ex.url,
        primaryLabel: en ? "Open Resource ↗" : "자료 열기 ↗"
      };
    }
    if (kind === "bj") {
      var tb = Object.values(TOPIC_BRIDGE).find(function (x) { return x.bj && x.bj[0] === id; });
      var label = tb ? (en ? tb.bj[2] : tb.bj[1]) : id;
      return {
        token: tok, kind: "bj",
        emblem: "landscape",
        thumbUrl: "",
        wideUrl: bjShowcaseImg(id),
        pos: "50% 48%",
        badge: en ? "Scenes of Scripture" : "성경 속 그날의 풍경",
        title: label,
        desc: en ? "Walk through the setting and surrounding verses of this passage." : "질문과 맞닿은 본문을 그날의 배경과 앞뒤 흐름 속에서 따라 읽습니다.",
        question: en ? "Reading this story from start to finish, which single line stays on your mind?" : "앞뒤 이야기를 쭉 이어 읽었을 때 제일 마음에 남거나 낯설었던 한 문장은 어디야?",
        caution: en ? "Read a few verses before and after together rather than quoting one line as a quick verdict." : "한 구절만 떼어 결론처럼 건네기보다 앞뒤 이야기를 함께 읽을 때 대화가 자연스럽게 열립니다.",
        primaryUrl: bibleJourneyUrl(id),
        primaryLabel: en ? "Open Scene Journey ↗" : "풍경 여정 열기 ↗",
        secondaryUrl: en ? webBibleUrl(id) : bskoreaBookUrl(id),
        secondaryLabel: en ? "Read Text ↗" : "성서공회 본문 ↗"
      };
    }
    if (kind === "res" && typeof RES !== "undefined" && RES[id] && RES[id].url) {
      var r = RES[id], meta = (typeof META !== "undefined" && META[id]) || {};
      var tr = en && window.QP_T ? window.QP_T : function (x) { return x; };
      return {
        token: tok, kind: "res",
        emblem: "bible",
        thumbUrl: "",
        wideUrl: extShowcaseImg(id),
        pos: "50% 45%",
        badge: (en ? "Recommended · " : "추천 자료 · ") + tr(r.kind || ""),
        title: r.title,
        desc: r.note || "",
        question: en ? "After looking through this, what part matched—or differed from—what you expected?" : "가볍게 둘러보니까 원래 생각했던 것과 비슷해, 아니면 다르게 느껴지는 부분이 있어?",
        caution: meta.c || meta.v || r.by || "",
        primaryUrl: r.url,
        primaryLabel: en ? "Open Resource ↗" : "자료 열기 ↗"
      };
    }
    return null;
  }

  /* 상태·대상별 따뜻한 인사말 프리셋 */
  function openerPresets(stateId, aud, en) {
    if (aud === "parent") {
      return en ? [
        "Thank you for sharing your concern. Here are a few gentle resources to look over together at home without any rush.",
        "Many families walk through this exact question. Asking ‘Which scene caught your eye?’ keeps the conversation warm.",
        "You don’t have to carry every answer alone at home—our church community walks alongside your family."
      ] : [
        "이야기 나눠 주셔서 감사합니다. 가정에서 편한 시간에 부담 없이 함께 펼쳐 보실 만한 그림과 자료를 골라 보았습니다.",
        "이 시기에 자연스럽게 찾아오는 질문입니다. 정답 확인보다 ‘어느 장면이 제일 눈에 들어왔어?’ 하고 가볍게 물어봐 주세요.",
        "가정에서 혼자 애쓰지 않으시도록 교회 공동체도 곁에서 함께 마음을 모으겠습니다."
      ];
    }
    if (stateId === "shaken") {
      return en ? [
        "Thanks for bringing this up honestly. Feeling shaken is nothing to hide—take a look whenever you feel like it.",
        "Many thoughtful people have wondered about the very same thing. Browse lightly and tell me what you think later.",
        "No need to rush to a conclusion right now. Let’s talk again whenever you’re ready."
      ] : [
        "솔직하게 이야기해 줘서 고마워. 마음이 흔들리는 건 이상한 일이 아니니까 편할 때 가볍게 펼쳐 봐.",
        "오래전부터 많은 사람들이 똑같이 고민했던 질문이야. 부담 갖지 말고 눈길 가는 카드만 둘러봐.",
        "당장 결론 내리지 않아도 괜찮아. 보고 나서 든 생각 있으면 다음에 편하게 들려줘."
      ];
    }
    if (stateId === "skeptical") {
      return en ? [
        "That was a sharp, honest question. Here are resources that don’t dodge the hard parts—curious what you’ll think.",
        "Rather than brushing it off with an easy cliché, I wanted to share materials we can examine fairly.",
        "It’s totally fine if you still see it differently after reading. Let’s talk about it next time."
      ] : [
        "지난번에 짚어 준 질문이 참 좋았어. 쉬운 말로 얼버무리지 않고 다룬 자료들이라 네 생각도 궁금해.",
        "정답을 정해 놓고 보내는 게 아니라 같이 살펴보고 싶어서 골라 봤어.",
        "읽고 나서 생각이 달라도 전혀 괜찮아. 어디가 고개 끄덕여지고 어디가 걸리는지 다음에 들려줘."
      ];
    }
    if (stateId === "hurt") {
      return en ? [
        "Your heart matters way more than any explanation. Rest first, and only open this if you ever feel like a quiet picture.",
        "Zero homework here—just a gentle story to keep you company whenever you want.",
        "Whenever you feel like talking again, take all the time you need."
      ] : [
        "어떤 설명보다 네 마음이 먼저야. 지금은 푹 쉬고, 나중에 마음 편할 때 그림 한 장만 가볍게 열어 봐.",
        "숙제도 대답도 필요 없는 카드야. 혼자가 아니라는 것만 기억해 줬으면 해서 보낸다.",
        "이야기하고 싶어질 때 언제든 천천히 말해 줘."
      ];
    }
    return en ? [
      "Loved your question! Here are a few interesting pictures and stories connected to what you asked.",
      "Not a quiz at all—just see if one detail surprises you, and let’s chat next time!",
      "Good questions open great conversations. Take a look whenever you’re curious!"
    ] : [
      "물어봐 줘서 반가웠어! 네가 궁금해하던 이야기랑 이어지는 그림과 자료를 몇 개 골라 봤어.",
      "숙제 아니니까 가볍게 넘겨 보고, 제일 신기했던 장면 하나만 다음에 알려 줘!",
      "궁금한 거 생기면 언제든 또 편하게 물어봐."
    ];
  }

  /* ---------- 8. '징검다리 자료함' 갤러리 그리드 & 플로팅 바 렌더링 ---------- */
  var BOX_STATE = {};

  function buildCandidateTokens(topicId, extraResIds) {
    var b = TOPIC_BRIDGE[topicId] || TOPIC_BRIDGE.fade;
    var out = [];
    (b.cb || []).forEach(function (id) { if (CB[id]) out.push("cb:" + id); });
    (b.vcs || []).forEach(function (id) { if (VCS[id]) out.push("vcs:" + id); });
    (b.ext || []).forEach(function (id) { if (EXT[id]) out.push("ext:" + id); });
    if (b.bj && b.bj[0]) out.push("bj:" + b.bj[0]);
    (extraResIds || []).forEach(function (id) {
      if (typeof RES !== "undefined" && RES[id] && RES[id].url && out.indexOf("res:" + id) < 0 && out.length < 8) out.push("res:" + id);
    });
    return out;
  }

  function ensureBoxState(key, topicId, stateId, roleHint) {
    if (!BOX_STATE[key] || BOX_STATE[key].topicId !== topicId) {
      var aud = roleHint === "parent" ? "parent" : "kid";
      var presets = openerPresets(stateId, aud, isEn());
      BOX_STATE[key] = {
        topicId: topicId,
        stateId: stateId || "curious",
        aud: aud,
        picked: [],
        openPack: false,
        openThinkers: false,
        msg: presets[0],
        from: isEn() ? (aud === "parent" ? "Sunday School" : "") : (aud === "parent" ? "교회학교 드림" : ""),
        copied: ""
      };
    } else if (stateId && BOX_STATE[key].stateId !== stateId) {
      BOX_STATE[key].stateId = stateId;
      BOX_STATE[key].msg = openerPresets(stateId, BOX_STATE[key].aud, isEn())[0];
    }
    return BOX_STATE[key];
  }

  function packShareUrl(code) {
    try {
      var u = new URL(location.href);
      u.search = "";
      u.hash = "";
      u.searchParams.set("pack", code);
      if (isEn()) u.searchParams.set("lang", "en");
      if (new URLSearchParams(location.search).get("localSisters") === "1") u.searchParams.set("localSisters", "1");
      return u.href;
    } catch (e) {
      return "./?pack=" + encodeURIComponent(code) + (isEn() ? "&lang=en" : "");
    }
  }

  function galleryCardHtml(item, opts) {
    opts = opts || {};
    var en = !!opts.en;
    var pickKey = opts.boxKey || "";
    var picked = !!opts.picked;
    var showTip = opts.showTip !== false && !!item.caution;
    var tipLabel = opts.tipLabel || (en ? "Teacher’s Note" : "선생님 참고 팁");

    return '<article class="qpb-item' + (picked ? " picked" : "") + '">' +
      '<div class="qpb-card-hd">' +
        thumbHtml(item) +
        '<div class="qpb-meta">' +
          '<div class="qpb-top">' +
            '<span class="qpb-badge">' + esc(item.badge) + '</span>' +
            (pickKey
              ? '<button type="button" class="qpb-pick" data-qpb-pick="' + esc(item.token) + '" data-qpb-key="' + esc(pickKey) + '" aria-pressed="' + (picked ? "true" : "false") + '">' +
                  esc(picked ? (en ? "Added ✓" : "담김 ✓") : (en ? "+ Add" : "+ 담기")) +
                '</button>'
              : '') +
          '</div>' +
          '<div class="qpb-ttl">' + esc(item.title) + '</div>' +
          '<div class="qpb-desc">' + esc(item.desc) + '</div>' +
        '</div>' +
      '</div>' +
      (item.question
        ? '<div class="qpb-q">' +
            '<span class="qpb-ql">' + esc(en ? "💬 Question to Share" : "💬 함께 나눌 질문") + '</span>' +
            '<span class="qpb-qt">“' + esc(item.question) + '”</span>' +
          '</div>'
        : '') +
      (showTip
        ? '<details class="qpb-tip"><summary>' + esc(tipLabel) + '</summary>' +
            '<div class="qpb-tip-body">' + esc(item.caution) + '</div>' +
          '</details>'
        : '') +
      '<div class="qpb-acts">' +
        '<a class="qpb-btn" href="' + esc(item.primaryUrl) + '" target="_blank" rel="noopener">' + esc(item.primaryLabel) + '</a>' +
        (item.secondaryUrl ? '<a class="qpb-btn sub" href="' + esc(item.secondaryUrl) + '" target="_blank" rel="noopener">' + esc(item.secondaryLabel) + '</a>' : '') +
      '</div>' +
    '</article>';
  }

  function steppingBoxHtml(opts) {
    injectStyles();
    opts = opts || {};
    var en = isEn();
    var topicId = opts.topicId && TOPIC_BRIDGE[opts.topicId] ? opts.topicId : guessTopicFromText(opts.customText || "");
    var stateId = opts.stateId || "curious";
    var boxKey = opts.key || ("box-" + topicId);
    var tokens = buildCandidateTokens(topicId, opts.resIds || []);
    if (!tokens.length) return "";
    var st = ensureBoxState(boxKey, topicId, stateId, opts.role);
    var presets = openerPresets(stateId, st.aud, en);
    var count = st.picked.length;
    var code = encodePack({ topic: topicId, aud: st.aud, msg: st.msg, from: st.from, items: st.picked });
    var shareHref = code ? packShareUrl(code) : "";

    var cardsHtml = tokens.map(function (tok) {
      var item = resolveToken(tok, en);
      if (!item) return "";
      return galleryCardHtml(item, {
        en: en,
        boxKey: boxKey,
        picked: st.picked.indexOf(tok) >= 0,
        showTip: true
      });
    }).join("");

    var composerHtml = (count > 0 && st.openPack)
      ? '<div class="qpb-pack" id="qpb-pack-' + esc(boxKey) + '">' +
          '<div class="qpb-pack-top">' +
            '<div class="qpb-head">' +
              '<h3>' + esc(en ? "Create a Share Card (" + count + " selected)" : "나눔 카드 만들기 (담은 자료 " + count + "개)") + '</h3>' +
              '<p class="qpb-sub">' + esc(en
                ? "Student mode sends a clean postcard without teacher notes; Parent mode includes home conversation tips. Avoid typing real student names or phone numbers."
                : "‘학생에게 건네기’는 교사용 팁을 모두 숨기고 그림·질문 엽서만 보여 주며, ‘학부모님께 공유하기’에만 가정 대화 가이드가 담깁니다. 실명·연락처는 적지 마세요.") + '</p>' +
            '</div>' +
            '<button type="button" class="qpb-btn sub" data-qpb-closepack="1" data-qpb-key="' + esc(boxKey) + '">' + esc(en ? "Fold" : "접기") + '</button>' +
          '</div>' +
          '<div class="qpb-presets" role="group" aria-label="' + esc(en ? "Recipient" : "받는 대상") + '">' +
            '<button type="button" class="qpb-chip" data-qpb-aud="kid" data-qpb-key="' + esc(boxKey) + '" aria-pressed="' + (st.aud === "kid" ? "true" : "false") + '">' + esc(en ? "For Student / Youth" : "학생에게 건네기") + '</button>' +
            '<button type="button" class="qpb-chip" data-qpb-aud="parent" data-qpb-key="' + esc(boxKey) + '" aria-pressed="' + (st.aud === "parent" ? "true" : "false") + '">' + esc(en ? "For Parents / Home" : "학부모님께 공유하기") + '</button>' +
          '</div>' +
          '<div class="qpb-presets" role="group" aria-label="' + esc(en ? "Greeting presets" : "인사말 문구 고르기") + '">' +
            presets.map(function (p, idx) {
              return '<button type="button" class="qpb-chip" data-qpb-preset="' + idx + '" data-qpb-key="' + esc(boxKey) + '" aria-pressed="' + (st.msg === p ? "true" : "false") + '">' + esc((en ? "Greeting " : "인사말 ") + (idx + 1)) + '</button>';
            }).join("") +
          '</div>' +
          '<div class="qpb-row2">' +
            '<div class="field"><label class="small">' + esc(en ? "Opening greeting" : "짧은 인사말 (직접 고쳐 쓰실 수 있어요)") + '</label>' +
              '<input type="text" maxlength="160" data-qpb-msg="' + esc(boxKey) + '" value="' + esc(st.msg) + '" placeholder="' + esc(en ? "A short, warm note…" : "부담 없이 건네는 짧은 인사말") + '">' +
            '</div>' +
            '<div class="field"><label class="small">' + esc(en ? "From (optional)" : "보내는 이 (선택)") + '</label>' +
              '<input type="text" maxlength="30" data-qpb-from="' + esc(boxKey) + '" value="' + esc(st.from) + '" placeholder="' + esc(en ? "e.g., Youth Group" : "예: 고등부에서") + '">' +
            '</div>' +
          '</div>' +
          '<div class="qpb-acts">' +
            '<button type="button" class="qpb-btn solid" data-qpb-copy="url" data-qpb-key="' + esc(boxKey) + '">' + esc(en ? "Copy Share Link" : "나눔 카드 링크 복사") + '</button>' +
            '<button type="button" class="qpb-btn" data-qpb-copy="msg" data-qpb-key="' + esc(boxKey) + '">' + esc(en ? "Copy Greeting + Link" : "인사말+링크 함께 복사") + '</button>' +
            '<a class="qpb-btn sub" data-qpb-preview="' + esc(boxKey) + '" href="' + esc(shareHref) + '" target="_blank" rel="noopener">' + esc(en ? "Preview Card ↗" : "받는 화면 미리 보기 ↗") + '</a>' +
          '</div>' +
          (st.copied ? '<p class="small muted" data-qpb-status="' + esc(boxKey) + '" aria-live="polite">' + esc(st.copied) + '</p>' : '<p class="small muted" data-qpb-status="' + esc(boxKey) + '" aria-live="polite"></p>') +
        '</div>'
      : '';

    var floatBarHtml = count > 0
      ? '<div class="qpb-float" role="region" aria-label="' + esc(en ? "Selected resources bar" : "담은 자료 나눔 바") + '">' +
          '<span class="qpb-float-cnt">' + esc(en ? "Selected " + count : "담은 자료 " + count + "개") + '</span>' +
          '<button type="button" class="qpb-float-clear" data-qpb-clear="1" data-qpb-key="' + esc(boxKey) + '">' + esc(en ? "Clear" : "비우기") + '</button>' +
          '<button type="button" class="qpb-float-cta" data-qpb-openpack="1" data-qpb-key="' + esc(boxKey) + '">' +
            esc(st.openPack ? (en ? "Copy Link ↓" : "나눔 카드 작성 중 ↓") : (en ? "Create Share Card →" : "나눔 카드 만들기 →")) +
          '</button>' +
        '</div>'
      : '';

    var thinkersHtml = (window.QPThinkers && window.QPThinkers.shouldShow(topicId, opts.langId))
      ? window.QPThinkers.drawerHtml({
          boxKey: boxKey,
          topicId: topicId,
          langId: opts.langId || "",
          picked: st.picked,
          open: !!st.openThinkers,
          en: en
        })
      : "";

    var inner = '<section class="qpb-box' + (count > 0 ? " has-float" : "") + '" data-no-tr data-qpb-box="' + esc(boxKey) + '">' +
      '<div class="qpb-head">' +
        '<span class="qpb-eyebrow">' + esc(en ? "STEPPING-STONE GALLERY" : "징검다리 자료함") + '</span>' +
        '<h2>' + esc(en ? "Art & Resources to Keep the Conversation Open" : "대화를 이어 주는 그림과 자료") + '</h2>' +
        '<p class="qpb-sub">' + esc(en
          ? "Pick 1–5 cards with ‘+ Add’ that fit your church community. Added resources can be handed straight to a student or family with a single link."
          : "교회의 방향과 상대의 마음에 맞는 카드를 ‘+ 담기’로 골라 보세요. 골라 담은 자료는 링크 하나로 학생이나 가정에 바로 건넬 수 있습니다.") + '</p>' +
      '</div>' +
      (st.copied && !st.openPack ? '<p class="small muted" aria-live="polite">' + esc(st.copied) + '</p>' : '') +
      '<div class="qpb-grid">' + cardsHtml + '</div>' +
      thinkersHtml +
      composerHtml +
      floatBarHtml +
    '</section>';

    if (opts.collapsedHurt) {
      return '<details class="card" data-no-tr><summary>' +
        esc(en ? "For a Later Visit · Quiet Art & Stepping-Stone Cards" : "마음이 조금 가라앉은 뒤 · 다음 만남에 건넬 그림과 자료") +
        '</summary><div>' + inner + '</div></details>';
    }
    return inner;
  }

  /* 자료함 이벤트 위임 및 이미지 오프라인 폴백 */
  function bindPracticeEvents() {
    if (window.__qpbBound) return;
    window.__qpbBound = true;

    /* 오프라인·미배포 환경에서 썸네일이 열리지 않으면 로컬 명화 폴백 시도 후 세이지·골드 SVG 엠블럼 노출 */
    document.addEventListener("error", function (e) {
      var t = e.target;
      if (t && t.classList && t.classList.contains("qpb-img")) {
        var fb = t.getAttribute("data-fallback");
        if (fb && !t.dataset.fbTried) {
          t.dataset.fbTried = "1";
          t.src = fb;
          return;
        }
        t.style.display = "none";
      }
    }, true);

    /* 지성사 서랍('<details>') 열림 상태 유지 */
    document.addEventListener("toggle", function (e) {
      var d = e.target;
      if (d && d.dataset && d.dataset.qpbThinkers) {
        var k = d.dataset.qpbThinkers;
        if (BOX_STATE[k]) BOX_STATE[k].openThinkers = !!d.open;
      }
    }, true);

    function refreshPackControls(box, key) {
      var st = BOX_STATE[key];
      if (!box || !st) return;
      var code = encodePack({ topic: st.topicId, aud: st.aud, msg: st.msg, from: st.from, items: st.picked });
      var href = code ? packShareUrl(code) : "";
      var prev = box.querySelector("[data-qpb-preview]");
      if (prev && href) prev.setAttribute("href", href);
    }

    document.addEventListener("input", function (e) {
      var el = e.target;
      if (!el || !el.dataset) return;
      if (el.dataset.qpbMsg) {
        var k = el.dataset.qpbMsg;
        if (BOX_STATE[k]) { BOX_STATE[k].msg = el.value.slice(0, 160); BOX_STATE[k].copied = ""; refreshPackControls(el.closest("[data-qpb-box]"), k); }
      } else if (el.dataset.qpbFrom) {
        var k2 = el.dataset.qpbFrom;
        if (BOX_STATE[k2]) { BOX_STATE[k2].from = el.value.slice(0, 30); BOX_STATE[k2].copied = ""; refreshPackControls(el.closest("[data-qpb-box]"), k2); }
      }
    });

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-qpb-pick],[data-qpb-openpack],[data-qpb-closepack],[data-qpb-clear],[data-qpb-aud],[data-qpb-preset],[data-qpb-copy]");
      if (!btn) return;
      var key = btn.dataset.qpbKey, st = BOX_STATE[key];
      if (!st) return;
      var en = isEn();

      if (btn.dataset.qpbPick) {
        var tok = btn.dataset.qpbPick, idx = st.picked.indexOf(tok);
        if (idx >= 0) {
          st.picked.splice(idx, 1);
          if (!st.picked.length) st.openPack = false;
          st.copied = "";
        } else {
          if (st.picked.length >= 5) {
            st.copied = en ? "Up to 5 cards can be added so the postcard stays light." : "받는 분이 한눈에 볼 수 있도록 최대 5개까지 담을 수 있습니다.";
          } else {
            st.picked.push(tok);
            st.copied = "";
          }
        }
        if (typeof window.render === "function") window.render();
        if (window.QPThinkers && window.QPThinkers.syncModalPicked) window.QPThinkers.syncModalPicked();
        return;
      }

      if (btn.dataset.qpbClear) {
        st.picked = [];
        st.openPack = false;
        st.copied = "";
        if (typeof window.render === "function") window.render();
        if (window.QPThinkers && window.QPThinkers.syncModalPicked) window.QPThinkers.syncModalPicked();
        return;
      }

      if (btn.dataset.qpbOpenpack) {
        st.openPack = true;
        if (typeof window.render === "function") window.render();
        setTimeout(function () {
          var packEl = document.getElementById("qpb-pack-" + key);
          if (packEl && packEl.scrollIntoView) packEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 30);
        return;
      }

      if (btn.dataset.qpbClosepack) {
        st.openPack = false;
        if (typeof window.render === "function") window.render();
        return;
      }

      if (btn.dataset.qpbAud) {
        st.aud = btn.dataset.qpbAud === "parent" ? "parent" : "kid";
        st.msg = openerPresets(st.stateId, st.aud, en)[0];
        st.from = en ? (st.aud === "parent" ? "Sunday School" : "") : (st.aud === "parent" ? "교회학교 드림" : "");
        st.copied = "";
        if (typeof window.render === "function") window.render();
        return;
      }

      if (btn.dataset.qpbPreset != null) {
        var ps = openerPresets(st.stateId, st.aud, en);
        var p = ps[+btn.dataset.qpbPreset];
        if (p) st.msg = p;
        st.copied = "";
        if (typeof window.render === "function") window.render();
        return;
      }

      if (btn.dataset.qpbCopy) {
        var code = encodePack({ topic: st.topicId, aud: st.aud, msg: st.msg, from: st.from, items: st.picked });
        if (!code) return;
        var url = packShareUrl(code);
        var text = btn.dataset.qpbCopy === "msg"
          ? [st.msg, url].filter(Boolean).join("\n\n")
          : url;
        var statusEl = document.querySelector('[data-qpb-status="' + key + '"]');
        var doneMsg = en
          ? "Copied! Paste it into a chat or text message."
          : "복사했습니다. 메신저나 문자에 그대로 붙여 건네 보세요.";
        try {
          navigator.clipboard.writeText(text).then(function () {
            st.copied = doneMsg;
            if (statusEl) statusEl.textContent = doneMsg;
          }, function () {
            window.prompt(en ? "Copy this link:" : "아래 주소를 복사해 보내 주세요:", text);
          });
        } catch (err) {
          window.prompt(en ? "Copy this link:" : "아래 주소를 복사해 보내 주세요:", text);
        }
      }
    });
  }

  /* ---------- 9. 대상별 분리 '전시 초대장' 뷰 ('?pack=...') ----------
     - 어두운 별밤/절기 빛 입자 커버 헤더 + 선생님의 손편지 말풍선 카드
     - 16:9 와이드 아트 쇼케이스 카드 (어두운 그라데이션 오버레이 위에 제목 노출)
     - 지성사 카드가 담긴 경우 5컷 '밤의 서재 극장' 인터랙티브 스테이지 인라인 재생
  */
  function showcaseCardHtml(item, opts) {
    opts = opts || {};
    var en = !!opts.en;
    var showTip = !!opts.showTip && !!item.caution;
    var tipLabel = opts.tipLabel || (en ? "Home Conversation Note" : "가정 대화 참고");
    var imgSrc = item.wideUrl || item.thumbUrl || "";
    var fbAttr = (item.fallbackUrl && item.fallbackUrl !== imgSrc) ? ' data-fallback="' + esc(item.fallbackUrl) + '"' : "";
    var pos = item.widePos || item.pos || "50% 42%";

    return '<article class="qpb-showcase">' +
      '<a class="qpb-sc-media" href="' + esc(item.primaryUrl) + '" target="_blank" rel="noopener">' +
        WIDE_BACKDROP_SVG +
        (imgSrc ? '<img class="qpb-img" decoding="async" src="' + esc(imgSrc) + '"' + fbAttr + ' alt="" style="object-position:' + esc(pos) + '">' : '') +
        '<span class="qpb-sc-scrim" aria-hidden="true"></span>' +
        '<span class="qpb-sc-badge">' + esc(item.badge) + '</span>' +
        '<span class="qpb-sc-over">' +
          '<span class="qpb-sc-ttl">' + esc(item.title) + '</span>' +
          (item.desc ? '<span class="qpb-sc-desc">' + esc(item.desc) + '</span>' : '') +
        '</span>' +
      '</a>' +
      '<div class="qpb-sc-body">' +
        (item.question
          ? '<div class="qpb-sc-q">' +
              '<span class="qpb-sc-ql">💬</span>“' + esc(item.question) + '”' +
            '</div>'
          : '') +
        (showTip
          ? '<details class="qpb-tip"><summary>' + esc(tipLabel) + '</summary>' +
              '<div class="qpb-tip-body">' + esc(item.caution) + '</div>' +
            '</details>'
          : '') +
        '<div class="qpb-acts">' +
          '<a class="qpb-btn" href="' + esc(item.primaryUrl) + '" target="_blank" rel="noopener">' + esc(item.primaryLabel) + '</a>' +
          (item.secondaryUrl ? '<a class="qpb-btn sub" href="' + esc(item.secondaryUrl) + '" target="_blank" rel="noopener">' + esc(item.secondaryLabel) + '</a>' : '') +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function renderPackView(packData, mountEl, onExitToHome) {
    injectStyles();
    var en = isEn();
    var isParent = packData.aud === "parent";
    var regularItems = [];
    var thinkerCards = [];

    packData.items.forEach(function (tok) {
      if (String(tok).indexOf("th:") === 0 && window.QPThinkers) {
        var thHtml = window.QPThinkers.packCardHtml(tok.slice(3), { en: en, isParent: isParent });
        if (thHtml) thinkerCards.push(thHtml);
      } else {
        var resolved = resolveToken(tok, en);
        if (resolved) regularItems.push(resolved);
      }
    });

    var gridCls = "qpb-showcase-list" +
      (regularItems.length >= 2 ? " multi" : "") +
      (regularItems.length >= 3 && regularItems.length % 2 === 1 ? " odd" : "");

    var cardsHtml = regularItems.map(function (item) {
      return showcaseCardHtml(item, {
        en: en,
        showTip: isParent,
        tipLabel: en ? "Home Conversation Note" : "가정 대화 참고"
      });
    }).join("");

    var thinkersBlock = thinkerCards.length
      ? '<section class="qpb-inv-sec">' +
          (regularItems.length
            ? '<p class="qpb-inv-sec-k">' + esc(en ? "🕯️ NIGHT STUDY REEL · TAP THROUGH AT YOUR PACE" : "🕯️ 밤의 서재 극장 · 탭해서 한 장면씩 넘겨 보세요") + '</p>'
            : '') +
          '<div class="stack">' + thinkerCards.join("") + '</div>' +
        '</section>'
      : '';

    var motesHtml = [
      [12, 22, 5, 0], [28, 68, 4, 1.4], [46, 28, 6, 2.6], [64, 74, 4.5, 0.8],
      [78, 24, 5.5, 3.2], [88, 62, 4, 1.9], [20, 48, 3.5, 4.1], [56, 52, 3.5, 2.1]
    ].map(function (m) {
      return '<span class="qpb-mote" style="left:' + m[0] + '%;top:' + m[1] + '%;width:' + m[2] + 'px;height:' + m[2] + 'px;animation-delay:' + m[3] + 's"></span>';
    }).join("");

    var hasLetter = !!(packData.msg || packData.from);
    var letterHtml = hasLetter
      ? '<div class="qpb-letter">' +
          '<div class="qpb-letter-mark">' + esc(isParent ? (en ? "✉ A Warm Note for Home" : "✉ 가정에 전하는 인사") : (en ? "✉ A Handwritten Note for You" : "✉ 건네는 손편지")) + '</div>' +
          (packData.msg ? '<p class="qpb-letter-txt">“' + esc(packData.msg) + '”</p>' : '') +
          (packData.from ? '<p class="qpb-letter-from">— ' + esc(packData.from) + '</p>' : '') +
        '</div>'
      : '';

    var parentGuideHtml = isParent
      ? '<section class="notice small" style="line-height:1.65">' +
          '<b>' + esc(en ? "Home Conversation Guide" : "가정에서 대화 나누실 때") + '</b><br>' +
          esc(en
            ? "You don’t need to explain every theological detail at once. Open one picture or story together, ask the question beneath it, and listen comfortably to your child’s thoughts."
            : "가정에서 모든 신학적 설명을 다 해 주시지 않아도 괜찮습니다. 그림이나 이야기 하나를 함께 펼쳐 보신 뒤 아래에 적힌 질문으로 아이의 생각만 편안히 들어 주세요.") +
        '</section>'
      : '';

    mountEl.innerHTML =
      '<div class="qpb-inv" data-no-tr>' +
        '<div class="qpb-inv-top">' +
          '<header class="qpb-inv-hero' + (hasLetter ? '' : ' has-no-letter') + '">' +
            '<div class="qpb-inv-bg" aria-hidden="true"></div>' +
            '<div class="qpb-motes" aria-hidden="true">' + motesHtml + '</div>' +
            '<div class="qpb-inv-inner">' +
              '<span class="qpb-inv-kicker">' + esc(isParent ? (en ? "✦ EXHIBITION FOR HOME CONVERSATION" : "✦ 가정으로 보내는 작은 전시 초대장") : (en ? "✦ ART & STORY INVITATION" : "✦ 밤에 여는 그림과 이야기 초대장")) + '</span>' +
              '<h1 class="qpb-inv-title">' + esc(isParent ? (en ? "Pictures & Stories to Unfold Together at Home" : "가정에서 함께 펼쳐 볼 그림과 이야기") : (en ? "A Quiet Gallery Picked Just for Your Question" : "천천히 걸으며 펼쳐 보는 작은 그림 전시")) + '</h1>' +
              '<p class="qpb-inv-sub">' + esc(isParent
                ? (en ? "Browse whichever artwork catches your eye first and chat without hurry." : "눈길 가는 작품부터 가볍게 열어 보시고 부담 없이 대화를 시작해 보세요.")
                : (en ? "Zero homework and zero right-or-wrong grading—just tap whichever scene draws your eye." : "숙제도 정답 맞히기도 없습니다. 시선이 머무는 장면 하나만 편하게 눌러 보세요.")) + '</p>' +
            '</div>' +
          '</header>' +
          letterHtml +
        '</div>' +
        (cardsHtml ? '<div class="' + gridCls + '">' + cardsHtml + '</div>' : '') +
        thinkersBlock +
        parentGuideHtml +
        '<div class="btn-row"><button class="btn ghost" type="button" id="qpbExitPack">' + esc(en ? "Explore Art & Question Notes" : "그림과 질문 노트 둘러보기") + '</button></div>' +
      '</div>';

    var exitBtn = document.getElementById("qpbExitPack");
    if (exitBtn && typeof onExitToHome === "function") exitBtn.onclick = onExitToHome;
  }

  /* ---------- 10. 절기와 그림(feel.html) & 6개 절기 코스용 자매 사이트 갤러리 카드 ---------- */
  function sisterCardsBlockHtml(spec, en, headingKo, headingEn) {
    if (!spec) return "";
    injectStyles();
    var rows = [];

    (spec.cb || []).forEach(function (id) {
      var item = resolveToken("cb:" + id, en);
      if (!item) return;
      rows.push(
        '<div class="qpb-scard">' +
          '<div class="qpb-scard-hd">' +
            thumbHtml(item) +
            '<div class="qpb-meta">' +
              '<span class="st">' + esc(item.badge) + '</span>' +
              '<span class="sn">' + esc(item.title) + '</span>' +
              '<span class="sd">' + esc(item.desc) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="qpb-sbtns">' +
            '<a class="qpb-sbtn" href="' + esc(item.primaryUrl) + '" target="_blank" rel="noopener">' + esc(item.primaryLabel) + '</a>' +
            '<a class="qpb-sbtn sub" href="' + esc(item.secondaryUrl) + '" target="_blank" rel="noopener">' + esc(item.secondaryLabel) + '</a>' +
          '</div>' +
        '</div>'
      );
    });

    (spec.vcs || []).forEach(function (id) {
      var item = resolveToken("vcs:" + id, en);
      if (!item) return;
      rows.push(
        '<div class="qpb-scard">' +
          '<div class="qpb-scard-hd">' +
            thumbHtml(item) +
            '<div class="qpb-meta">' +
              '<span class="st">' + esc(item.badge) + '</span>' +
              '<span class="sn">' + esc(item.title) + '</span>' +
              '<span class="sd">' + esc(item.desc) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="qpb-sbtns">' +
            '<a class="qpb-sbtn" href="' + esc(item.primaryUrl) + '" target="_blank" rel="noopener">' + esc(item.primaryLabel) + '</a>' +
          '</div>' +
        '</div>'
      );
    });

    if (spec.bj && spec.bj[0]) {
      var code = spec.bj[0], ref = en ? spec.bj[2] : spec.bj[1];
      var bjThumb = thumbHtml({ emblem: "landscape" });
      rows.push(
        '<div class="qpb-scard">' +
          '<div class="qpb-scard-hd">' +
            bjThumb +
            '<div class="qpb-meta">' +
              '<span class="st">' + esc(en ? "Scenes of Scripture" : "성경 속 그날의 풍경") + '</span>' +
              '<span class="sn">' + esc(ref) + '</span>' +
              '<span class="sd">' + esc(en ? "Follow the passage through its landscape and surrounding chapters." : "그림과 맞닿은 성경 본문을 그날의 풍경과 맥락 속에서 따라 읽습니다.") + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="qpb-sbtns">' +
            '<a class="qpb-sbtn" href="' + esc(bibleJourneyUrl(code)) + '" target="_blank" rel="noopener">' + esc(en ? "Open Scene Journey ↗" : "풍경 여정 열기 ↗") + '</a>' +
            '<a class="qpb-sbtn sub" href="' + esc(en ? webBibleUrl(code) : bskoreaBookUrl(code)) + '" target="_blank" rel="noopener">' + esc(en ? "Read Text ↗" : "성서공회 본문 ↗") + '</a>' +
          '</div>' +
        '</div>'
      );
    }

    if (spec.prac) {
      var pHref = practiceLink({ scene: spec.prac.scene, q: spec.prac.scene ? "" : (en ? spec.prac.qEn : spec.prac.qKo) }, en);
      var qLabel = en ? spec.prac.qEn : spec.prac.qKo;
      var prThumb = thumbHtml({ emblem: "dialogue" });
      rows.push(
        '<div class="qpb-scard">' +
          '<div class="qpb-scard-hd">' +
            prThumb +
            '<div class="qpb-meta">' +
              '<span class="st">' + esc(en ? "Questions & Dialogue" : "질문과 대화") + '</span>' +
              '<span class="sn">' + esc("“" + qLabel + "”") + '</span>' +
              '<span class="sd">' + esc(en ? "Explore gentle ways to keep this question open." : "이 질문에서 대화를 자연스럽게 이어 가는 길잡이를 살펴봅니다.") + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="qpb-sbtns">' +
            '<a class="qpb-sbtn" href="' + esc(pHref) + '">' + esc(en ? "Open in Questions & Dialogue ›" : "질문과 대화에서 보기 ›") + '</a>' +
          '</div>' +
        '</div>'
      );
    }

    if (!rows.length) return "";
    return '<section class="qpb-sister" data-no-tr>' +
      '<h3>' + esc(en ? (headingEn || "Explore Related Art & Scripture") : (headingKo || "함께 펼쳐 보기 · 그림·카드·성경 풍경")) + '</h3>' +
      '<div class="qpb-sgrid">' + rows.join("") + '</div>' +
    '</section>';
  }

  function feelLinksHtml(kind, id, en) {
    var spec = FEEL_BRIDGE[kind + ":" + id];
    return sisterCardsBlockHtml(spec, !!en, "함께 펼쳐 보기 · 카드북 · 성경 미술 · 그날의 풍경", "Explore Further · Cardbook · Art · Scenes of Scripture");
  }

  /* ---------- 11. 6개 절기 코스 페이지 자동 보강 (글자 크기 + 한영 동기화 + 28장면 연결 카드) ---------- */
  function enhanceCoursePage() {
    var page = (location.pathname.split("/").pop() || "").toLowerCase();
    var map = SEASON_BRIDGE[page];
    if (!map) return;
    injectStyles();

    function isBig() {
      try { return localStorage.getItem("qp-big") === "1"; } catch (e) { return false; }
    }
    function applyCourseSize(big) {
      document.documentElement.classList.toggle("course-big", !!big);
      document.querySelectorAll("[data-qpb-size]").forEach(function (b) {
        var box = b.closest(".L");
        var en = box && box.lang === "en";
        b.setAttribute("aria-pressed", big ? "true" : "false");
        b.textContent = en ? (big ? "Normal text" : "Larger text") : (big ? "글자 보통" : "글자 크게");
      });
    }
    document.querySelectorAll(".top .bar").forEach(function (bar) {
      var langBtn = bar.querySelector(".lang");
      if (!langBtn || bar.querySelector("[data-qpb-size]")) return;
      var wrap = document.createElement("span");
      wrap.className = "bar-tools";
      var sz = document.createElement("button");
      sz.type = "button";
      sz.className = "lang";
      sz.setAttribute("data-qpb-size", "1");
      langBtn.parentNode.insertBefore(wrap, langBtn);
      wrap.appendChild(langBtn);
      wrap.appendChild(sz);
    });
    applyCourseSize(isBig());
    document.addEventListener("click", function (e) {
      var sb = e.target.closest("[data-qpb-size]");
      if (!sb) return;
      var next = !document.documentElement.classList.contains("course-big");
      applyCourseSize(next);
      try { localStorage.setItem("qp-big", next ? "1" : "0"); } catch (err) {}
    });

    try {
      var ql = new URLSearchParams(location.search).get("lang");
      if (ql === "en" || ql === "ko") {
        var prefix = page.replace(/\.html$/, "");
        localStorage.setItem(prefix + "-lang", ql);
      }
    } catch (e) {}

    document.querySelectorAll("a[data-vcs-ko]").forEach(function (a) {
      a.setAttribute("href", vcsKoUrl(a.getAttribute("data-vcs-ko")));
    });
    document.querySelectorAll(".L").forEach(function (box) {
      var en = box.lang === "en";
      box.querySelectorAll("article.card[data-week]").forEach(function (card) {
        var wk = card.dataset.week;
        if (en && !card.id) card.id = "en-" + wk;
        var spec = map[wk];
        if (!spec || card.querySelector(".qpb-sister")) return;
        var txtCol = card.querySelector(".txt");
        if (!txtCol) return;
        var moreSec = txtCol.querySelector(".more") || txtCol.querySelector("details.src");
        var html = sisterCardsBlockHtml(spec, en, "함께 펼쳐 보기 · 카드북 · 성경 미술 · 그날의 풍경", "Explore Related Art · Cardbook · Scenes of Scripture");
        if (!html) return;
        if (moreSec) moreSec.insertAdjacentHTML("beforebegin", html);
        else txtCol.insertAdjacentHTML("beforeend", html);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { bindPracticeEvents(); enhanceCoursePage(); });
  } else {
    bindPracticeEvents();
    enhanceCoursePage();
  }

  window.QPBridge = {
    sisterBases: sisterBases,
    cardbookUrl: cardbookUrl,
    vcsKoUrl: vcsKoUrl,
    bibleJourneyUrl: bibleJourneyUrl,
    practiceLink: practiceLink,
    steppingBoxHtml: steppingBoxHtml,
    feelLinksHtml: feelLinksHtml,
    encodePack: encodePack,
    decodePack: decodePack,
    renderPackView: renderPackView,
    guessTopicFromText: guessTopicFromText,
    _peekPicked: function (boxKey, tok) {
      return !!(BOX_STATE[boxKey] && BOX_STATE[boxKey].picked.indexOf(tok) >= 0);
    }
  };
})();
