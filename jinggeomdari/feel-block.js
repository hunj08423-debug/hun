/* =====================================================================
   그림과 질문 노트 · 절기와 그림 맨 위 '이번 달 징검다리' 자리
   ---------------------------------------------------------------------
   - feel.html에는 두 줄만 더해요.
       <section class="sec" id="jinggeom" aria-labelledby="jgb-title" hidden></section>   (탭 바로 아래, #stage 위)
       <script src="jinggeomdari/feel-block.js?v=20261228"></script>                        (</body> 바로 위)
   - 휴대폰판(m/feel.html)은 PC판을 그대로 불러오므로 따로 고칠 것이 없어요. '이번 절기' 칸에 보여요.
   - 달마다 바꾸는 곳은 아래 ISSUE 하나예요. 영어 화면(#en)에서는 보이지 않아요(잡지가 한국어뿐이라서).
   - 스크립트가 안 돌면 자리는 숨은 채로 있어서 페이지가 깨지지 않아요.
   ===================================================================== */
(function () {
  'use strict';

  var ISSUE = {
    "folder": "2027-01/",
    "label": "2027년 1월호",
    "title": "새해를 맞는 일곱 풍경",
    "dek": "한밤의 시계에서 시작해 얼음장 같은 강을 건너 세부의 꽃길까지. 새해를 맞는 여섯 이야기와 요즘 이야기 한 편을 만나 보세요.",
    "cover": "https://christculture.net/_read/n/jinggeomdari/2027-01/img/a1.jpg",
    "coverAlt": "조지아 트빌리시에서 해와 별을 든 사람들이 걷는 알릴로 행렬.",
    "coverCredit": "표지 사진　Paata Vardanashvili · CC BY 2.0",
    "publicUrl": "https://note.christculture.net/jinggeomdari/2027-01/",
    "stories": [
      {
        "n": 1,
        "title": "시곗바늘이 넘어가면",
        "kit": "25분 · 곁에 앉아 건네는 말",
        "teacher": true
      },
      {
        "n": 2,
        "title": "강 한가운데서 어깨동무",
        "kit": "25분 · 옆자리로 건네는 박자",
        "teacher": true
      },
      {
        "n": 3,
        "title": "노래가 지나간 자리에",
        "kit": "25분 · 세 목소리로 건네는 안부",
        "teacher": true
      },
      {
        "n": 4,
        "title": "교회 앞에 트랙터가 왔어요",
        "kit": "25분 · 빵 한 조각의 길",
        "teacher": true
      },
      {
        "n": 5,
        "title": "트리에 마지막 춤을",
        "kit": "25분 · 상자에 넣어 둘 한마디",
        "teacher": true
      },
      {
        "n": 6,
        "title": "앞으로 두 걸음, 뒤로 한 걸음",
        "kit": "25분 · 한 사람을 위한 짧은 편지",
        "teacher": true
      },
      {
        "n": 7,
        "title": "길 끝에서 누가 기다릴까요?",
        "kit": "25분 · 잠깐 쉬어 가는 지도",
        "teacher": true,
        "label": "요즘 이야기"
      }
    ],
    "weeks": [
      {
        "date": "2026-12-31",
        "when": "12월 31일 목요일",
        "n": 1,
        "why": "해가 바뀌는 밤을 함께 기다려요"
      },
      {
        "date": "2027-01-03",
        "when": "1월 3일 주일",
        "n": 3,
        "why": "조지아의 성탄 행렬을 따라가요"
      },
      {
        "date": "2027-01-06",
        "when": "1월 6일 수요일",
        "n": 2,
        "why": "강가에서 예수님의 세례를 기억해요"
      },
      {
        "date": "2027-01-07",
        "when": "1월 7일 목요일",
        "n": 3,
        "why": "알릴로의 노래에 귀를 기울여요"
      },
      {
        "date": "2027-01-10",
        "when": "1월 10일 주일",
        "n": 4,
        "why": "새해 농사를 앞둔 이들을 기억해요"
      },
      {
        "date": "2027-01-13",
        "when": "1월 13일 수요일",
        "n": 5,
        "why": "트리 장식에 올해의 기억을 남겨요"
      },
      {
        "date": "2027-01-15",
        "when": "1월 15일 금요일",
        "n": 7,
        "why": "길을 걷는 사람에게 쉼을 건네요"
      },
      {
        "date": "2027-01-17",
        "when": "1월 17일 주일",
        "n": 6,
        "why": "세부의 거리를 걸어 봐요"
      },
      {
        "date": "2027-01-24",
        "when": "1월 24일 주일",
        "n": 7,
        "why": "처음 오는 이웃에게 길을 안내해요"
      },
      {
        "date": "2027-01-31",
        "when": "1월 31일 주일",
        "n": 4,
        "why": "우리 식탁까지 온 빵 한 조각의 길을 그려요"
      }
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
    '#jinggeom .jgb{background:linear-gradient(145deg,#dcebf9,#fff4df 83%);color:#192f4d;border-radius:20px;padding:22px;box-shadow:0 18px 40px rgba(28,54,80,.11);font-family:"Noto Serif KR",serif;word-break:keep-all;overflow-wrap:break-word}',
    '#jinggeom .jgb a{color:inherit}',
    '#jinggeom .jgb a:focus-visible,#jinggeom .jgb button:focus-visible,#jinggeom .jgb summary:focus-visible{outline:2px solid #983e27;outline-offset:3px;border-radius:8px}',
    '#jinggeom .jgb-head{display:grid;grid-template-columns:190px minmax(0,1fr);grid-template-areas:"cover ht" "cover dek" "cover btns" "cover note";column-gap:24px;row-gap:10px;align-content:start}',
    '#jinggeom .jgb-cover{grid-area:cover;display:block;width:190px;height:238px;border-radius:10px;overflow:hidden;background:#dce8f1;align-self:start}',
    '#jinggeom .jgb-cover img{width:100%;height:100%;object-fit:cover;object-position:52% 50%;display:block}',
    '#jinggeom .jgb-ht{grid-area:ht;display:flex;flex-direction:column;gap:6px}',
    '#jinggeom .jgb-kicker{margin:0;font-size:14.5px;color:#983e27}',
    '#jinggeom .jgb-title{margin:0;font-family:"Song Myung",serif;font-weight:400;font-size:32px;line-height:1.22;color:#142b47;letter-spacing:-.01em}',
    '#jinggeom .jgb-dek{grid-area:dek;margin:0;font-size:16px;line-height:1.8;color:#344862}',
    '#jinggeom .jgb-btns{grid-area:btns;display:flex;flex-wrap:wrap;gap:10px;padding-top:2px}',
    '#jinggeom .jgb-btn{min-height:48px;padding:0 22px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;border:1px solid #983e27;background:#983e27;color:#f5f7fa !important;font:inherit;font-size:16px;font-weight:600;text-decoration:none;cursor:pointer}',
    '#jinggeom .jgb-btn.line{background:transparent;color:#192f4d !important;border-color:rgba(148,68,36,.6);font-weight:400}',
    '#jinggeom .jgb-note{grid-area:note;margin:0;font-size:14.5px;line-height:1.6;color:#465976}',
    '#jinggeom .jgb-note.ok{color:#983e27}',
    '#jinggeom .jgb-note input{width:100%;box-sizing:border-box;margin-top:6px;padding:9px 10px;border-radius:8px;border:1px solid rgba(148,68,36,.5);background:#ffffff;color:#192f4d;font:14.5px/1.4 system-ui,sans-serif}',
    '#jinggeom .jgb-week{margin-top:18px;padding:14px 16px 12px;border-radius:14px;background:#fffcf6}',
    '#jinggeom .jgb-when{margin:0 0 10px;font-size:14.5px;color:#344862}',
    '#jinggeom .jgb-when b{color:#983e27;font-weight:600}',
    '#jinggeom .jgb-row{display:flex;gap:14px;align-items:center}',
    '#jinggeom .jgb-thumb{flex:0 0 auto;width:56px;height:70px;object-fit:cover;border-radius:6px;background:#dce8f1}',
    '#jinggeom .jgb-row.big .jgb-thumb{width:72px;height:90px}',
    '#jinggeom .jgb-rtxt{display:flex;flex-direction:column;gap:3px;min-width:0}',
    '#jinggeom .jgb-num{font-size:13.5px;color:#983e27}',
    '#jinggeom .jgb-rtitle{font-size:16.5px;line-height:1.45;color:#142b47;text-decoration:none}',
    '#jinggeom .jgb-row.big .jgb-rtitle{font-family:"Song Myung",serif;font-size:21px;line-height:1.35}',
    '#jinggeom .jgb-kit{font-size:14.5px;line-height:1.5;color:#465976}',
    '#jinggeom .jgb-acts{display:flex;flex-wrap:wrap;gap:0 18px}',
    '#jinggeom .jgb-link{min-height:44px;display:inline-flex;align-items:center;font-size:15px;color:#192f4d;text-decoration:underline;text-decoration-color:rgba(148,68,36,.6);text-underline-offset:4px}',
    '#jinggeom .jgb-soon{min-height:44px;display:inline-flex;align-items:center;font-size:14.5px;color:#4e5d77}',
    '#jinggeom .jgb-all{margin-top:10px;border-top:1px solid rgba(148,68,36,.22)}',
    '#jinggeom .jgb-all summary{min-height:50px;display:flex;align-items:center;justify-content:space-between;gap:12px;cursor:pointer;list-style:none;font-size:15.5px;color:#192f4d;padding:0 2px}',
    '#jinggeom .jgb-all summary::-webkit-details-marker{display:none}',
    '#jinggeom .jgb-all summary::after{content:"";flex:0 0 auto;width:9px;height:9px;border-right:1.8px solid #983e27;border-bottom:1.8px solid #983e27;transform:rotate(45deg) translateY(-3px);transition:transform .2s}',
    '#jinggeom .jgb-all[open] summary::after{transform:rotate(-135deg) translateY(-2px)}',
    '#jinggeom .jgb-list{list-style:none;margin:0;padding:2px 0 8px;display:flex;flex-direction:column;gap:12px}',
    '#jinggeom .jgb-credit{margin:6px 0 0;font-size:13px;color:#485c71}',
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
        '<a class="jgb-cover" href="' + issueUrl + '" tabindex="-1" aria-hidden="true"><img crossorigin="anonymous" src="' + new URL(ISSUE.cover, root).href + '" alt="" decoding="async"></a>' +
        '<div class="jgb-ht"><p class="jgb-kicker">이번 달 징검다리 · ' + esc(ISSUE.label) + '</p>' +
          '<h2 class="jgb-title" id="jgb-title">' + esc(ISSUE.title) + '</h2></div>' +
        '<p class="jgb-dek">' + esc(ISSUE.dek) + '</p>' +
        '<div class="jgb-btns"><a class="jgb-btn" href="' + issueUrl + '">잡지 펼치기</a>' +
          '<button class="jgb-btn line" type="button" data-jgb-share>카톡으로 보내기</button></div>' +
        '<p class="jgb-note" aria-live="polite">' + NOTE + '</p>' +
      '</div>' +
      (wk ? '<div class="jgb-week"><p class="jgb-when"><b>' + esc(week.when) + '</b>　·　' + esc(week.why) + '</p>' + row(wk, true) + '</div>' : '') +
      '<details class="jgb-all"><summary>여섯 이야기와 요즘 이야기, 교사용 한 장</summary><ol class="jgb-list">' +
        ISSUE.stories.map(function (s) { return '<li>' + row(s, false) + '</li>'; }).join('') +
      '</ol></details>' +
      '<p class="jgb-credit"><a href="' + issueUrl + 'sources.html#art3-1">' + esc(ISSUE.coverCredit) + '</a></p>' +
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
