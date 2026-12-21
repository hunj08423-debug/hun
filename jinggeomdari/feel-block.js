/* =====================================================================
   그림과 질문 노트 · 절기와 그림 맨 위 '이번 달 징검다리' 자리
   ---------------------------------------------------------------------
   - feel.html에는 두 줄만 더해요.
       <section class="sec" id="jinggeom" aria-labelledby="jgb-title" hidden></section>   (탭 바로 아래, #stage 위)
       <script src="jinggeomdari/feel-block.js?v=20261207"></script>                        (</body> 바로 위)
   - 휴대폰판(m/feel.html)은 PC판을 그대로 불러오므로 따로 고칠 것이 없어요. '이번 절기' 칸에 보여요.
   - 달마다 바꾸는 곳은 아래 ISSUE 하나예요. 영어 화면(#en)에서는 보이지 않아요(잡지가 한국어뿐이라서).
   - 스크립트가 안 돌면 자리는 숨은 채로 있어서 페이지가 깨지지 않아요.
   ===================================================================== */
(function () {
  'use strict';

  var ISSUE = {
    folder: '2026-12/',
    label: '2026년 12월호',
    title: '불을 켜고 기다리는 달',
    dek: '그림 한 점, 노래 한 곡, 빵 한 조각. 성탄을 기다려 온 사람들의 이야기 여섯 편을 한 장씩 넘겨 봐요.',
    cover: 'https://christculture.net/_read/n/img/latour.jpg',
    coverAlt: '조르주 드 라 투르의 그림. 어두운 방에서 붉은 옷의 여인이 갓난아기를 안고 있고, 옆의 여인이 손으로 촛불을 가리고 있다.',
    coverCredit: '표지 그림: 라 투르, 「갓난아기」(저작권 만료)',
    publicUrl: 'https://note.christculture.net/jinggeomdari/2026-12/',
    stories: [
      { n: 1, title: '그림 속 그 사람은 누구일까', kit: '20분 · 그림 속으로 들어가기', teacher: true },
      { n: 2, title: '금빛 두 여인은 무슨 말을 나눴을까', kit: '한 주 · 반가운 사람 찾아가기', teacher: true },
      { n: 3, title: '할렐루야가 처음 울린 날', kit: '30분 · 우리 교회 작은 음악회', teacher: true },
      { n: 4, title: '100년 전 서울의 교회', kit: '한 달 · 우리 교회는 몇 살일까', teacher: true },
      { n: 5, title: '성탄 식탁에는 어떤 빵이 오를까', kit: '40분 · S자 빵 굽고 나누기', teacher: true },
      { n: 6, title: '성당이 천문대였다고?', kit: '한 달 · 우리 교회 햇빛 자오선', teacher: true },
      { n: 7, label: '요즘 이야기', title: '올해의 구절은 ‘본받지 말고’', kit: '20분 · 우리 교회 올해의 구절', teacher: true }
    ],
    /* 주일마다 권하는 이야기. 날짜가 지나면 다음 것을 보여 줘요. */
    weeks: [
      { date: '2026-12-13', when: '12월 13일 주일', why: '루치아의 날이에요', n: 5 },
      { date: '2026-12-20', when: '12월 20일 주일', why: '성탄 전 주일, 작은 음악회로', n: 3 },
      { date: '2026-12-27', when: '12월 27일 주일', why: '동지를 막 지났어요', n: 6 }
    ]
  };

  if (location.hash === '#en' || /[?&]lang=en\b/.test(location.search)) return;
  var sec = document.getElementById('jinggeom');
  if (!sec) return;

  var me = document.querySelector('script[src*="jinggeomdari/feel-block.js"]');
  var base = new URL('./', me ? me.src : location.href);        // …/jinggeomdari/
  var root = new URL('../', base);                               // 사이트 맨 위
  var issueUrl = new URL(ISSUE.folder, base).href;
  function storyUrl(n) { return new URL(ISSUE.folder + n + '.html', base).href; }
  function teacherUrl(n) { return new URL(ISSUE.folder + n + '-teacher.html', base).href; }
  // 글과 교사용 자료는 노트에, 목차 그림은 비공개 자료실에 있어요.
  function thumbUrl(n) {
    return new URL(ISSUE.folder + 'thumb/' + n + '.jpg', 'https://christculture.net/_read/n/jinggeomdari/').href;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  var week = null;
  for (var i = 0; i < ISSUE.weeks.length; i++) { if (ISSUE.weeks[i].date >= today()) { week = ISSUE.weeks[i]; break; } }
  function story(n) { for (var j = 0; j < ISSUE.stories.length; j++) if (ISSUE.stories[j].n === n) return ISSUE.stories[j]; return null; }

  function row(s, big) {
    var teach = s.teacher
      ? '<a class="jgb-link" href="' + teacherUrl(s.n) + '">교사용 한 장</a>'
      : '<span class="jgb-soon">교사용 한 장 · 준비 중</span>';
    return '<div class="jgb-row' + (big ? ' big' : '') + '">' +
      '<img class="jgb-thumb" crossorigin="anonymous" src="' + thumbUrl(s.n) + '" alt="" loading="lazy" decoding="async">' +
      '<div class="jgb-rtxt"><span class="jgb-num">' + esc(s.label || ('이야기 ' + s.n)) + '</span>' +
      '<a class="jgb-rtitle" href="' + storyUrl(s.n) + '">' + esc(s.title) + '</a>' +
      '<span class="jgb-kit">' + esc(s.kit) + '</span>' +
      '<span class="jgb-acts"><a class="jgb-link" href="' + storyUrl(s.n) + '">이야기 보기</a>' + teach + '</span></div></div>';
  }

  var css = [
    '#jinggeom .jgb{background:#1C1411;color:#F2E8D5;border-radius:20px;padding:22px;box-shadow:0 18px 40px rgba(28,20,17,.16);font-family:"Noto Serif KR",serif;word-break:keep-all;overflow-wrap:break-word}',
    '#jinggeom .jgb a{color:inherit}',
    '#jinggeom .jgb a:focus-visible,#jinggeom .jgb button:focus-visible,#jinggeom .jgb summary:focus-visible{outline:2px solid #E9B868;outline-offset:3px;border-radius:8px}',
    '#jinggeom .jgb-head{display:grid;grid-template-columns:190px minmax(0,1fr);grid-template-areas:"cover ht" "cover dek" "cover btns" "cover note";column-gap:24px;row-gap:10px;align-content:start}',
    '#jinggeom .jgb-cover{grid-area:cover;display:block;width:190px;height:238px;border-radius:10px;overflow:hidden;background:#130D0B;align-self:start}',
    '#jinggeom .jgb-cover img{width:100%;height:100%;object-fit:cover;object-position:64% 50%;display:block}',
    '#jinggeom .jgb-ht{grid-area:ht;display:flex;flex-direction:column;gap:6px}',
    '#jinggeom .jgb-kicker{margin:0;font-size:14.5px;color:#E9B868}',
    '#jinggeom .jgb-title{margin:0;font-family:"Song Myung",serif;font-weight:400;font-size:32px;line-height:1.22;color:#F7EFDF;letter-spacing:-.01em}',
    '#jinggeom .jgb-dek{grid-area:dek;margin:0;font-size:16px;line-height:1.8;color:#D9CCB4}',
    '#jinggeom .jgb-btns{grid-area:btns;display:flex;flex-wrap:wrap;gap:10px;padding-top:2px}',
    '#jinggeom .jgb-btn{min-height:48px;padding:0 22px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;border:1px solid #E9B868;background:#E9B868;color:#1C1411 !important;font:inherit;font-size:16px;font-weight:600;text-decoration:none;cursor:pointer}',
    '#jinggeom .jgb-btn.line{background:transparent;color:#F2E8D5 !important;border-color:rgba(233,184,104,.6);font-weight:400}',
    '#jinggeom .jgb-note{grid-area:note;margin:0;font-size:14.5px;line-height:1.6;color:#B5A58C}',
    '#jinggeom .jgb-note.ok{color:#E9B868}',
    '#jinggeom .jgb-note input{width:100%;box-sizing:border-box;margin-top:6px;padding:9px 10px;border-radius:8px;border:1px solid rgba(233,184,104,.5);background:#241915;color:#F2E8D5;font:14.5px/1.4 system-ui,sans-serif}',
    '#jinggeom .jgb-week{margin-top:18px;padding:14px 16px 12px;border-radius:14px;background:#2A1F1A}',
    '#jinggeom .jgb-when{margin:0 0 10px;font-size:14.5px;color:#D9CCB4}',
    '#jinggeom .jgb-when b{color:#E9B868;font-weight:600}',
    '#jinggeom .jgb-row{display:flex;gap:14px;align-items:center}',
    '#jinggeom .jgb-thumb{flex:0 0 auto;width:56px;height:70px;object-fit:cover;border-radius:6px;background:#130D0B}',
    '#jinggeom .jgb-row.big .jgb-thumb{width:72px;height:90px}',
    '#jinggeom .jgb-rtxt{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '#jinggeom .jgb-num{font-size:13.5px;color:#E9B868}',
    '#jinggeom .jgb-rtitle{font-size:16.5px;line-height:1.45;color:#F7EFDF;text-decoration:none}',
    '#jinggeom .jgb-row.big .jgb-rtitle{font-family:"Song Myung",serif;font-size:21px;line-height:1.35}',
    '#jinggeom .jgb-kit{font-size:14.5px;line-height:1.5;color:#B5A58C}',
    '#jinggeom .jgb-acts{display:flex;flex-wrap:wrap;gap:0 18px}',
    '#jinggeom .jgb-link{min-height:44px;display:inline-flex;align-items:center;font-size:15px;color:#F2E8D5;text-decoration:underline;text-decoration-color:rgba(233,184,104,.6);text-underline-offset:4px}',
    '#jinggeom .jgb-soon{min-height:44px;display:inline-flex;align-items:center;font-size:14.5px;color:#9C8C74}',
    '#jinggeom .jgb-all{margin-top:10px;border-top:1px solid rgba(233,184,104,.22)}',
    '#jinggeom .jgb-all summary{min-height:50px;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;list-style:none;font-size:15.5px;color:#F2E8D5;padding:0 2px}',
    '#jinggeom .jgb-all summary::-webkit-details-marker{display:none}',
    '#jinggeom .jgb-all summary::after{content:"";flex:0 0 auto;width:9px;height:9px;border-right:1.8px solid #E9B868;border-bottom:1.8px solid #E9B868;transform:rotate(45deg) translateY(-3px);transition:transform .2s}',
    '#jinggeom .jgb-all[open] summary::after{transform:rotate(-135deg) translateY(-2px)}',
    '#jinggeom .jgb-list{list-style:none;margin:0;padding:2px 0 8px;display:flex;flex-direction:column;gap:12px}',
    '#jinggeom .jgb-credit{margin:6px 0 0;font-size:13px;color:#A89880}',
    '@media (max-width:560px){#jinggeom .jgb{padding:16px;border-radius:18px}#jinggeom .jgb-head{grid-template-columns:92px minmax(0,1fr);grid-template-areas:"cover ht" "dek dek" "btns btns" "note note";column-gap:14px}#jinggeom .jgb-cover{width:92px;height:115px;border-radius:8px}#jinggeom .jgb-ht{align-self:center}#jinggeom .jgb-title{font-size:25px}#jinggeom .jgb-btn{flex:1 1 auto;padding:0 14px}}',
    '@media (prefers-reduced-motion:reduce){#jinggeom .jgb-all summary::after{transition:none}}',
    '@media print{#jinggeom{display:none !important}}'
  ].join('\n');
  if (!document.getElementById('jgb-style')) {
    var st = document.createElement('style');
    st.id = 'jgb-style';
    st.textContent = css;
    document.head.appendChild(st);
  }
  if (!document.querySelector('link[href*="family=Song+Myung"]')) {
    var lk = document.createElement('link');
    lk.rel = 'stylesheet';
    lk.href = 'https://fonts.googleapis.com/css2?family=Song+Myung&display=swap';
    document.head.appendChild(lk);
  }

  var wk = week ? story(week.n) : null;
  var NOTE = '카톡으로 보내면 아이와 가족이 휴대폰에서 바로 열어 봐요.';
  sec.setAttribute('data-mgroup', 'season');
  // 그림을 받지 못해도 제목과 두 링크는 그대로 보여 줘요.
  sec.addEventListener('error', function (e) {
    if (e.target.matches('img.jgb-thumb')) e.target.remove();
  }, true);
  sec.innerHTML =
    '<div class="jgb">' +
      '<div class="jgb-head">' +
        '<a class="jgb-cover" href="' + issueUrl + '" tabindex="-1" aria-hidden="true"><img src="' + new URL(ISSUE.cover, root).href + '" alt="" decoding="async"></a>' +
        '<div class="jgb-ht"><p class="jgb-kicker">이번 달 징검다리 · ' + esc(ISSUE.label) + '</p>' +
          '<h2 class="jgb-title" id="jgb-title">' + esc(ISSUE.title) + '</h2></div>' +
        '<p class="jgb-dek">' + esc(ISSUE.dek) + '</p>' +
        '<div class="jgb-btns"><a class="jgb-btn" href="' + issueUrl + '">잡지 펼치기</a>' +
          '<button class="jgb-btn line" type="button" data-jgb-share>카톡으로 보내기</button></div>' +
        '<p class="jgb-note" aria-live="polite">' + NOTE + '</p>' +
      '</div>' +
      (wk ? '<div class="jgb-week"><p class="jgb-when"><b>' + esc(week.when) + '</b>에는 · ' + esc(week.why) + '</p>' + row(wk, true) + '</div>' : '') +
      '<details class="jgb-all"><summary>여섯 이야기와 요즘 이야기, 교사용 한 장</summary><ol class="jgb-list">' +
        ISSUE.stories.map(function (s) { return '<li>' + row(s, false) + '</li>'; }).join('') +
      '</ol></details>' +
      '<p class="jgb-credit">' + esc(ISSUE.coverCredit) + '</p>' +
    '</div>';
  sec.querySelector('.jgb-cover img').alt = ISSUE.coverAlt;
  sec.hidden = false;

  var note = sec.querySelector('.jgb-note');
  function copied() { note.className = 'jgb-note ok'; note.textContent = '주소를 복사했어요. 카톡 대화창에 붙여 넣으면 돼요.'; }
  function showField() {
    note.className = 'jgb-note ok';
    note.textContent = '아래 주소를 길게 눌러 복사해 주세요.';
    var f = document.createElement('input');
    f.type = 'text'; f.readOnly = true; f.value = ISSUE.publicUrl; f.setAttribute('aria-label', '잡지 주소');
    note.appendChild(f); f.focus(); f.select();
  }
  function copy() {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ISSUE.publicUrl).then(copied, showField);
    else showField();
  }
  sec.querySelector('[data-jgb-share]').addEventListener('click', function () {
    var data = { title: '징검다리 ' + ISSUE.label + ' · ' + ISSUE.title, text: ISSUE.dek, url: ISSUE.publicUrl };
    if (navigator.share) {
      navigator.share(data).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); });
    } else copy();
  });
})();
