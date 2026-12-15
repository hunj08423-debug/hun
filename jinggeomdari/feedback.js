/*
 * 의견 보내기 · feedback.js (2026-12-02, 1판 · 2026-12-09, 2판)
 *
 * 사이트 어디서나 '틀린 곳·의견 보내기' 양식을 띄워서, 보내는 분의 메일 앱으로 보내게 해요.
 *
 * 2판에서 바뀐 것 (2026-12-09, 지훈님: 지저스월드 버그 신고 단추처럼 "이 방식이 훨씬 낫다는 거죠? 그럼 이것도 진행하죠")
 * - 아래 ENDPOINT 에 구글 시트(Apps Script 웹 앱) 주소를 넣으면 '보내기' 한 번으로 시트에 바로 쌓이고 알림 메일이 가요.
 *   왜: 메일 앱을 거치면 휴대폰·카톡 안 창에서 한 단계가 더 있고, 메일 앱이 설정되지 않은 기기에서는 막혀요.
 *   알림 메일 제목은 1판과 같은 꼬리표('[의견] [분야] …')라서 지금 쓰는 메일 정리 필터가 그대로 맞아요.
 * - 주소가 비어 있으면 1판과 똑같이 메일 앱으로 보내요. '메일 앱으로 보내기'·'내용 복사하기'도 늘 남겨 둬요(시트가 막힐 때 대비).
 * - 바로 보낼 때는 보내는 분 메일 주소가 따라가지 않으니, 답장을 원하시는 분만 '답장받을 메일' 칸에 적어요.
 * - 최근 오류 3개(qp-entry.js 가 모아 둔 window.QP_ERRS)를 함께 보내서 고장을 빨리 찾아요. 그 밖에는 기기 밖으로 나가지 않아요.
 * - 스크립트 태그에 data-fab 을 붙이면 오른쪽 아래에 작은 '의견 보내기' 단추가 떠요. data-area="질문과 대화" 처럼 분야를 정해 둬요.
 *     <script src="jinggeomdari/feedback.js?v=2" data-fab data-area="절기와 그림" defer></script>
 *   '이번 주 준비'(next-week.html)는 휴대폰 아래쪽 넘김 단추와 겹쳐서 붙이지 않았어요.
 * - 사이트는 적은 내용을 저장하지 않아요. 메일은 보내는 분의 메일 앱에서 나가요.
 * - 메일 앱이 열리지 않으면 '내용 복사하기'를 누른 뒤 받는 곳으로 붙여 보내면 돼요.
 *
 * 2판 다듬기 (2026-12-09, 지훈님: "창 색깔도 칙칙하고, 기존 사이트와 안 어울리네요. 손봅시다")
 * - 1·2판 창은 어두운 징검다리 이야기 화면에 맞춘 남색이라, 밝은 노트 쪽(미색 종이 바탕)에서는 칙칙하게 떠 보였어요.
 * - 이제 기본은 노트 쪽 모양: 미색 종이 · 먹색 글씨 · 먹색 테두리 창(자료 창과 같은 꼴) · 황토 '보내기' · 숲색 선택 표시.
 * - 쪽 바탕이 어두우면(징검다리 이야기 화면) 그 화면의 따뜻한 어두운 색으로 저절로 바꿔요.
 *   정해 두려면 스크립트 태그에 data-theme="light" 또는 "dark" (window.CC_FEEDBACK = {theme: 'dark'} 도 돼요).
 *
 * 붙이는 법
 *   1) </body> 바로 앞에:  <script src="feedback.js?v=1" defer></script>
 *   2) 단추로 열기:  <button type="button" data-feedback data-fb-area="카드북" data-fb-page="슈톨렌" data-fb-part="뒷이야기 2">틀린 곳·의견 보내기</button>
 *      스크립트로 열기:  CCFeedback.open({area: '모바일 숏츠', page: '실로암 터널', part: '자막 6', kind: ['틀린 사실'], ver: '시안 12-02'})
 *
 * 영어판 (2026-12-13, 영어판 정기 작업)
 * - 쪽이 영어로 보이면(html lang="en" — 주소 끝 ?lang=en · #en, 절기 코스의 English 단추) 단추와 양식을 영어로 보여 줘요. 한국어 화면은 그대로예요.
 * - 운영자가 받는 글(메일 제목의 꼬리표 · 본문 · 시트 칸)은 한국어 그대로 두고, 양식 이름에만 '영어판'을 붙여요. 보낸 분이 쓴 내용은 영어일 수 있어요.
 * - 글을 고치면 아래 영어 글(AREAS의 en, KINDS_EN, ROLES_EN, L('한국어', '영어'))도 함께 고쳐요.
 *
 * 고칠 때
 *   - 받는 곳은 TO 하나만 바꾸면 돼요. 사이트에서 window.CC_FEEDBACK = {to: '...'} 로 덮어쓸 수도 있어요.
 *   - 분야(AREAS)·종류(KINDS)를 바꾸면 '의견 받기 체계' 문서의 꼬리표 표도 같이 고쳐요(메일 정리 필터가 제목의 꼬리표를 봐요).
 *   - 양식을 크게 바꾸면 FORM_VER 를 올려요.
 */
(function () {
  'use strict';
  if (window.CCFeedback) return;

  var CFG = window.CC_FEEDBACK || {};
  var TO = CFG.to || 'askjihun@gmail.com';
  var FORM_VER = '의견 양식 2판';
  /* ★ 의견을 받는 구글 시트(Apps Script 웹 앱) 주소 — https://script.google.com/macros/s/…/exec
     만드는 법: tools/feedback-sheet.gs 맨 위 안내. 아래 따옴표 안에 넣으면 사이트 모든 쪽(징검다리 포함)에 함께 적용돼요.
     비워 두면('') 1판처럼 메일 앱으로 보내요. */
  var SHEET_URL = '';
  var ENDPOINT = CFG.endpoint || SHEET_URL;
  var DIRECT = /^https:\/\/\S+$/.test(ENDPOINT) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(ENDPOINT);
  var ME = document.currentScript;   /* data-fab 이 붙어 있으면 오른쪽 아래 작은 단추를 띄워요 */
  /* 영어판(2026-12-13): 쪽의 언어(html lang)를 그때그때 봐요. 절기 코스는 쪽 안에서 언어를 바꿔요 */
  function EN() { return document.documentElement.lang === 'en'; }
  function L(ko, en) { return EN() ? en : ko; }
  function formVer() { return FORM_VER + (EN() ? ' · 영어판' : ''); }

  /* 분야: 제목 꼬리표 [분야] 로 메일을 나눠요. where = '어느 부분' 칸 안내 */
  var AREAS = [
    {k: '카드북', site: '처음 만나는 기독교 문화 · christculture.net', where: '카드의 어느 부분인가요?', ph: '예: 앞면 이야기, 뒷이야기 2, 더 깊이, 사진 설명', ex: '예: 앞면 이야기의 연도가 다른 자료와 달라요. → 근거 칸에 자료 이름과 쪽',
      en: ['Culture Cardbook', 'Which part of the card?', 'e.g., front story, back story 2, going deeper, photo caption', 'e.g., The year in the front story differs from other sources. → In the sources box, give the source name and page.']},
    {k: '전시관', site: '고고과학관 · 사람관 · 쉼관', where: '전시의 어느 부분인가요?', ph: '예: 실로암 터널 전시, 둘째 그림 설명', ex: '예: 둘째 그림 설명의 소장처가 실제와 달라요. → 근거 칸에 소장처 누리집 주소',
      en: ['Exhibition halls', 'Which part of the exhibition?', 'e.g., the Siloam Tunnel exhibit, the caption of the second picture', 'e.g., The second picture\'s caption names the wrong museum or owner as holding the work. → In the sources box, give the website of the museum or owner that holds it.']},
    {k: '모바일 숏츠', site: '한 장면', where: '몇 번째 자막인가요?', ph: '예: 6번째 자막, 끝 화면, 소리', ex: '예: 여섯째 자막의 숫자가 원 논문과 달라요. → 근거 칸에 논문 이름과 쪽',
      en: ['Short mobile videos', 'Which caption?', 'e.g., caption 6, end screen, sound', 'e.g., The number in the sixth caption differs from the original paper. → In the sources box, give the paper\'s title and page.']},
    {k: '질문과 대화', site: '그림과 질문 노트', where: '어느 장면·질문인가요?', ph: '예: 장면 3, AI 답의 둘째 문단', ex: '예: AI 답이 교단마다 다르게 보는 점을 빠뜨렸어요. 아이에게 이렇게 말하면 오해할 수 있어요.',
      en: ['Questions & Dialogue', 'Which scene or question?', 'e.g., scene 3, the second paragraph of the AI reply', 'e.g., The AI reply left out that denominations see this differently. Said this way to a child, it could be misunderstood.']},
    {k: '절기와 그림', site: '그림과 질문 노트', where: '어느 절기·그림·활동인가요?', ph: '예: 대림절 둘째 주, 촛불 활동 사진', ex: '예: 이 절기의 풍습은 교단·나라마다 달라요. 우리 교회에서는 이렇게 해요.',
      en: ['Seasons & Art', 'Which season, artwork, or activity?', 'e.g., the second week of Advent, the candle activity photo', 'e.g., The customs of this season differ by denomination and country. At our church, we do it this way.']},
    {k: '그림으로 읽는 성경', site: 'VCS 해설 한국어 번역', where: '어느 전시·문단인가요?', ph: '예: 수태고지, 셋째 문단', ex: '예: 셋째 문단의 번역이 원문과 뜻이 달라요. → 원문 문장을 함께 적어 주세요.',
      en: ['Korean Visual Commentary (vcs-ko)', 'Which exhibition or paragraph?', 'e.g., The Annunciation, the third paragraph', 'e.g., The translation of the third paragraph doesn\'t match the original\'s meaning. → Please include the original sentence.']},
    {k: '성경 본문 여정', site: '별과 모닥불 사이', where: '어느 책·장·장면인가요?', ph: '예: 누가복음 2장, 목자 장면', ex: '예: 장면 설명의 지명이 다른 곳이에요. → 근거 칸에 자료 이름',
      en: ['Journey through Bible passages', 'Which book, chapter, or scene?', 'e.g., Luke 2, the shepherds scene', 'e.g., The scene description names the wrong place. → In the sources box, give the source name.']},
    {k: '그 밖에', site: '', where: '어느 쪽·부분인가요?', ph: '예: 첫 화면, 메뉴', ex: '예: 휴대폰에서 단추가 겹쳐서 눌리지 않아요. 어떤 휴대폰인지도 적어 주시면 좋아요.',
      en: ['Other', 'Which page or part?', 'e.g., the home page, the menu', 'e.g., On my phone the buttons overlap and can\'t be tapped. It helps to tell us which phone you use.']}
  ];
  var KINDS = ['틀린 사실', '출처·근거', '번역·표현', '그림·영상·소리', '저작권·이용 조건', '오해나 상처를 줄 수 있는 표현', '고장·쓰기 불편', '그 밖의 의견'];
  var ROLES = ['밝히지 않음', '일반 독자', '교회학교 교사·봉사자', '목회자·사역자', '관련 분야 전공자·연구자', '그 밖에'];
  /* 영어판 이름표(차례는 위와 같아요). 보내는 값은 위의 한국어 그대로예요 */
  var KINDS_EN = ['Factual error', 'Sources and evidence', 'Translation or wording', 'Images, video, or sound', 'Copyright or terms of use', 'Wording that could mislead or hurt', 'Broken or hard to use', 'Other feedback'];
  var ROLES_EN = ['Prefer not to say', 'General reader', 'Sunday school teacher or volunteer', 'Pastor or minister', 'Specialist or researcher in a related field', 'Other'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]; }); }
  function $(s, r) { return (r || document).querySelector(s); }
  function areaOf(k) { for (var i = 0; i < AREAS.length; i++) if (AREAS[i].k === k) return AREAS[i]; return AREAS[AREAS.length - 1]; }
  function stamp() { var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()); }

  /* 2026-12-09 지훈님 요청("창 색깔도 칙칙하고, 기존 사이트와 안 어울리네요. 손봅시다"):
     남색 창 → 노트 쪽 모양(자료 창 dialog#sheet 와 같은 미색 종이 · 먹색 테두리 · 황토 단추 · 숲색 선택)을 기본으로.
     쪽 바탕이 어두우면(징검다리 이야기 화면) .ccfb-dark 로 그 화면의 따뜻한 어두운 색을 써요. 노트 쪽 공통 꾸밈(editorial-theme.css)이
     칸 바탕을 !important 로 바꾸므로 칸 색은 이 양식 안에서도 !important 로 정해요. */
  var CSS =
    /* 뼈대 (두 모양 공통) */
    '.ccfb{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:flex-end;justify-content:center;font:15px/1.65 "IBM Plex Sans KR","Pretendard Variable","Pretendard","Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif;word-break:keep-all;overflow-wrap:break-word}' +
    '.ccfb[hidden]{display:none}' +
    '.ccfb-in{width:100%;max-width:600px;max-height:92%;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}' +
    '@media (min-width:700px){.ccfb{align-items:center;padding:20px}.ccfb-in{max-height:88%}}' +
    '.ccfb .ccfb-top{position:sticky;top:0;z-index:1;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 22px}' +
    '.ccfb .ccfb-kick{font-size:13px;font-weight:600;letter-spacing:.02em}' +
    '.ccfb .ccfb-x{display:inline-flex;align-items:center;gap:6px;min-height:44px;padding:6px 0;border:0;background:none;color:inherit;font:inherit;font-size:14.5px;font-weight:500;cursor:pointer}' +
    '.ccfb .ccfb-x:hover{text-decoration:underline;text-underline-offset:4px}' +
    '.ccfb .ccfb-body{padding:20px 22px 26px}' +
    '.ccfb h2{margin:0 0 6px;font:700 22px/1.35 "Hahmlet","Noto Serif KR","Gowun Batang",serif;letter-spacing:-.015em}' +
    '.ccfb .ccfb-sub{margin:0;font-size:14px}' +
    '.ccfb label,.ccfb .ccfb-lab{display:block;margin:20px 0 7px;font-weight:600;font-size:14.5px}' +
    '.ccfb .ccfb-opt{font-weight:400;font-size:13px}' +
    '.ccfb input[type=text],.ccfb input[type=email],.ccfb select,.ccfb textarea{width:100%;box-sizing:border-box;min-height:48px;margin:0;padding:11px 13px;border-radius:6px !important;font-family:inherit;font-size:16px;line-height:1.5;box-shadow:none}' +
    '.ccfb ::placeholder{opacity:1}' +
    '.ccfb textarea{min-height:120px;resize:vertical}' +
    '.ccfb .ccfb-row{display:flex;gap:8px}.ccfb .ccfb-row>*{flex:1;min-width:0}' +
    '.ccfb .ccfb-chips{display:flex;flex-wrap:wrap;gap:8px}' +
    '.ccfb .ccfb-chips button{min-height:42px;padding:8px 14px;border-radius:6px;font-family:inherit;font-weight:500;font-size:14px;line-height:1.3;cursor:pointer}' +
    '.ccfb .ccfb-chips button[aria-pressed=true]{font-weight:600}' +
    '.ccfb .ccfb-ex{margin:7px 0 0;font-size:13px}' +
    '.ccfb .ccfb-radios{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:14.5px}.ccfb .ccfb-radios label{display:flex;align-items:center;gap:7px;min-height:44px;margin:0;font-weight:400;cursor:pointer}' +
    '.ccfb .ccfb-radios input{width:18px;height:18px;margin:0}' +
    '.ccfb .ccfb-go{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}' +
    '.ccfb .ccfb-go a,.ccfb .ccfb-go button{min-height:48px;display:inline-flex;align-items:center;justify-content:center;padding:0 22px;border-radius:0;font-family:inherit;font-weight:600;font-size:15.5px;text-decoration:none;cursor:pointer}' +
    '.ccfb .ccfb-go button:disabled{opacity:.6;cursor:default}' +
    '.ccfb .ccfb-note{margin:20px 0 0;padding-top:14px;font-size:13px;line-height:1.7}' +
    '.ccfb .ccfb-err{margin:12px 0 0;font-size:14px;font-weight:500}' +
    '.ccfb .ccfb-done{margin:14px 0 0;padding:11px 14px;border-radius:6px;font-size:14px}' +
    '.ccfb :focus-visible{outline:2px solid;outline-offset:2px}' +
    '.ccfb textarea.ccfb-copy{position:absolute;left:-9999px;top:0;width:1px;height:1px;opacity:0}' +
    /* 노트 쪽 모양 (기본) — 미색 종이 #FBF9F5 · 먹색 #1B1A17 · 황토 #D4A03A · 숲색 #1E3830 (library.html 의 :root 와 같은 값) */
    '.ccfb{color:#1B1A17;background:rgba(27,26,23,.5);color-scheme:light}' +
    '.ccfb-in{background:#FBF9F5;border:1px solid #1B1A17;border-width:1px 0 0;box-shadow:0 -12px 36px rgba(27,26,23,.18)}' +
    '@media (min-width:700px){.ccfb-in{border-width:1px;box-shadow:0 18px 50px rgba(27,26,23,.25)}}' +
    '.ccfb .ccfb-top{background:#FBF9F5;border-bottom:1px solid rgba(27,26,23,.16)}' +
    '.ccfb .ccfb-kick,.ccfb .ccfb-sub,.ccfb .ccfb-ex,.ccfb .ccfb-note{color:#67625A}' +
    '.ccfb .ccfb-opt,.ccfb ::placeholder{color:#8A8478}' +
    '.ccfb input[type=text],.ccfb input[type=email],.ccfb select,.ccfb textarea{border:1px solid rgba(27,26,23,.28) !important;background:#fff !important;color:#1B1A17 !important}' +
    '.ccfb input[type=text]:focus,.ccfb input[type=email]:focus,.ccfb select:focus,.ccfb textarea:focus{border-color:#1E3830 !important;outline:2px solid rgba(47,111,106,.3);outline-offset:0}' +
    '.ccfb select option{background:#fff;color:#1B1A17}' +
    '.ccfb .ccfb-chips button{border:1px solid rgba(27,26,23,.28);background:#fff;color:#1B1A17}' +
    '.ccfb .ccfb-chips button:hover{background:#EDE8DD}' +
    '.ccfb .ccfb-chips button[aria-pressed=true]{background:#1E3830;border-color:#1E3830;color:#FBF9F5}' +
    '.ccfb .ccfb-chips button[aria-pressed=true]:hover{background:#152922;border-color:#152922}' +
    '.ccfb .ccfb-radios input{accent-color:#1E3830}' +
    '.ccfb .ccfb-go a,.ccfb .ccfb-go button{border:1.5px solid #1B1A17;background:transparent;color:#1B1A17}' +
    '.ccfb .ccfb-go a:hover,.ccfb .ccfb-go button:hover{background:rgba(27,26,23,.06)}' +
    '.ccfb .ccfb-go .ccfb-main{border-color:#D4A03A;background:#D4A03A;color:#1B1A17}' +
    '.ccfb .ccfb-go .ccfb-main:hover{border-color:#C28F2A;background:#C28F2A}' +
    '.ccfb .ccfb-note{border-top:1px solid rgba(27,26,23,.12)}' +
    '.ccfb .ccfb-note b{color:#1B1A17}' +
    '.ccfb .ccfb-err{color:#A3341F}' +
    '.ccfb .ccfb-done{background:#E3ECE9;color:#1F4C48}' +
    '.ccfb :focus-visible{outline-color:#2F6F6A}' +
    /* 어두운 쪽 모양 — 징검다리 이야기 화면(바탕 #1C1411 · 글씨 #F2E8D5 · 금빛 #E9B868)에 맞춘 따뜻한 어두운 색 */
    '.ccfb.ccfb-dark{color:#F2E8D5;background:rgba(0,0,0,.55);color-scheme:dark}' +
    '.ccfb-dark .ccfb-in{background:#241915;border-color:rgba(242,232,213,.35);box-shadow:0 -12px 40px rgba(0,0,0,.45)}' +
    '.ccfb-dark .ccfb-top{background:#241915;border-bottom-color:rgba(242,232,213,.14)}' +
    '.ccfb-dark .ccfb-kick,.ccfb-dark .ccfb-sub,.ccfb-dark .ccfb-ex,.ccfb-dark .ccfb-note{color:#CDBFA6}' +
    '.ccfb-dark .ccfb-opt,.ccfb-dark ::placeholder{color:#A8987F}' +
    '.ccfb-dark input[type=text],.ccfb-dark input[type=email],.ccfb-dark select,.ccfb-dark textarea{border-color:rgba(242,232,213,.28) !important;background:#1C1411 !important;color:#F2E8D5 !important}' +
    '.ccfb-dark input[type=text]:focus,.ccfb-dark input[type=email]:focus,.ccfb-dark select:focus,.ccfb-dark textarea:focus{border-color:#E9B868 !important;outline-color:rgba(233,184,104,.35)}' +
    '.ccfb-dark select option{background:#1C1411;color:#F2E8D5}' +
    '.ccfb-dark .ccfb-chips button{border-color:rgba(242,232,213,.3);background:transparent;color:#F2E8D5}' +
    '.ccfb-dark .ccfb-chips button:hover{background:rgba(242,232,213,.08)}' +
    '.ccfb-dark .ccfb-chips button[aria-pressed=true]{background:#E9B868;border-color:#E9B868;color:#1C1411}' +
    '.ccfb-dark .ccfb-chips button[aria-pressed=true]:hover{background:#F0C982;border-color:#F0C982}' +
    '.ccfb-dark .ccfb-radios input{accent-color:#E9B868}' +
    '.ccfb-dark .ccfb-go a,.ccfb-dark .ccfb-go button{border-color:rgba(242,232,213,.45);color:#F2E8D5}' +
    '.ccfb-dark .ccfb-go a:hover,.ccfb-dark .ccfb-go button:hover{background:rgba(242,232,213,.08)}' +
    '.ccfb-dark .ccfb-go .ccfb-main{border-color:#E9B868;background:#E9B868;color:#1C1411}' +
    '.ccfb-dark .ccfb-go .ccfb-main:hover{border-color:#F0C982;background:#F0C982}' +
    '.ccfb-dark .ccfb-note{border-top-color:rgba(242,232,213,.14)}' +
    '.ccfb-dark .ccfb-note b{color:#F2E8D5}' +
    '.ccfb-dark .ccfb-err{color:#FFB4A8}' +
    '.ccfb-dark .ccfb-done{background:rgba(233,184,104,.15);color:#F2E8D5}' +
    '.ccfb-dark :focus-visible{outline-color:#E9B868}' +
    '.ccfb input.ccfb-hp{position:absolute !important;left:-9999px !important;width:1px !important;height:1px !important;min-height:0 !important;padding:0 !important;border:0 !important;opacity:0}' +
    /* 오른쪽 아래 작은 단추 (2판). 노트의 진초록 · 휴대폰에서는 동그라미만 */
    '.ccfb-fab{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:45;display:inline-flex;align-items:center;justify-content:center;gap:7px;min-width:48px;min-height:48px;padding:0 16px 0 13px;border:0;border-radius:999px;background:#1E3830;color:#FBF9F5;font:600 14.5px/1 "Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;box-shadow:0 6px 18px rgba(27,26,23,.22);cursor:pointer;opacity:.92}' +
    '.ccfb-fab:hover,.ccfb-fab:focus-visible{opacity:1}' +
    '.ccfb-fab svg{width:20px;height:20px;flex:none}' +
    '.ccfb-fab-gap{height:72px}' +
    '@media (max-width:640px){.ccfb-fab{padding:0;width:48px}.ccfb-fab span{display:none}}' +
    '@media print{.ccfb-fab,.ccfb-fab-gap{display:none}}';
  /* 2026-12-09 지훈님 요청(창 색이 사이트와 안 어울림): 쪽 바탕이 어두우면(징검다리 이야기 화면) 어두운 모양, 아니면 노트 쪽 밝은 모양 */
  function darkPage() {
    var t = (ME && ME.getAttribute('data-theme')) || CFG.theme;
    if (t === 'dark' || t === 'light') return t === 'dark';
    var els = [document.body, document.documentElement];
    for (var i = 0; i < els.length; i++) {
      if (!els[i]) continue;
      var m = String(getComputedStyle(els[i]).backgroundColor || '').match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s\/]+([\d.]+))?/);
      if (!m || (m[4] !== undefined && +m[4] === 0)) continue;   /* 바탕이 투명하면 html 바탕을 봐요 */
      return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255 < 0.4;
    }
    return false;
  }
  function styleOnce() { if (document.getElementById('ccfbCss')) return; var st = document.createElement('style'); st.id = 'ccfbCss'; st.textContent = CSS; document.head.appendChild(st); }

  var root = null, ctx = {}, builtEn = null, keyOn = false;
  function build() {
    if (root && builtEn !== EN()) { root.remove(); root = null; }   /* 영어판: 쪽의 언어가 바뀌었으면 그 언어로 다시 만들어요 */
    if (root) return root;
    builtEn = EN();
    styleOnce();
    root = document.createElement('div'); root.className = 'ccfb' + (darkPage() ? ' ccfb-dark' : ''); root.hidden = true;   /* 2026-12-09: 쪽 바탕에 맞춰 밝은·어두운 모양 */
    root.innerHTML =
      '<div class="ccfb-in" role="dialog" aria-modal="true" aria-labelledby="ccfbT">' +
        /* 2026-12-09 지훈님 요청: 자료 창처럼 위에 작은 머리(이름 · 닫기)를 붙여 스크롤해도 닫기가 보이게 */
        '<div class="ccfb-top"><span class="ccfb-kick">' + L('의견 보내기', 'Send feedback') + '</span><button type="button" class="ccfb-x" data-x>' + L('닫기', 'Close') + ' <span aria-hidden="true">✕</span></button></div>' +
        '<div class="ccfb-body">' +
        '<h2 id="ccfbT">' + L('틀린 곳·의견 보내기', 'Report a mistake or send feedback') + '</h2>' +
        '<p class="ccfb-sub">' + L('고칠 곳을 알려 주시면 근거를 확인해서 고치고, 고친 기록도 남길게요.', 'Tell us what to fix, and we\'ll check the evidence, fix it, and keep a record of the change.') + '</p>' +
        /* 영어판: 고르기 칸은 이름표만 영어로, 값(value)은 한국어 그대로 */
        '<div class="ccfb-row"><div><label for="ccfbA">' + L('분야', 'Area') + '</label><select id="ccfbA">' + AREAS.map(function (a) { return EN() ? '<option value="' + esc(a.k) + '">' + esc(a.en[0]) + '</option>' : '<option>' + esc(a.k) + '</option>'; }).join('') + '</select></div></div>' +
        '<label for="ccfbP">' + L('쪽 이름', 'Page name') + '</label><input type="text" id="ccfbP" autocomplete="off">' +
        '<label for="ccfbW" id="ccfbWl">' + L('어느 부분인가요?', 'Which part?') + '</label><input type="text" id="ccfbW" autocomplete="off">' +
        '<span class="ccfb-lab">' + L('무엇을 알려 주시나요?', 'What is your feedback about?') + ' <span class="ccfb-opt">' + L('여러 개 골라도 돼요', 'You can pick more than one') + '</span></span><div class="ccfb-chips" id="ccfbK">' + KINDS.map(function (k, i) { return EN() ? '<button type="button" aria-pressed="false" data-k="' + esc(k) + '">' + esc(KINDS_EN[i]) + '</button>' : '<button type="button" aria-pressed="false">' + esc(k) + '</button>'; }).join('') + '</div>' +
        '<label for="ccfbC">' + L('내용', 'Details') + '</label><textarea id="ccfbC" placeholder="' + L('무엇이 어떻게 다른지 적어 주세요. 고친 문장을 제안해 주셔도 좋아요.', 'Please tell us what doesn\'t match, and how. You\'re welcome to suggest a corrected sentence.') + '"></textarea>' +
        '<p class="ccfb-ex" id="ccfbX"></p>' +
        '<label for="ccfbS">' + L('근거가 되는 자료', 'Supporting sources') + ' <span class="ccfb-opt">' + L('(있으면) 책·논문·누리집 주소', '(if any) books, papers, or web addresses') + '</span></label><textarea id="ccfbS" style="min-height:70px"></textarea>' +
        '<span class="ccfb-lab">' + L('보내는 분', 'About you') + ' <span class="ccfb-opt">' + L('(적지 않아도 돼요)', '(optional)') + '</span></span>' +
        '<div class="ccfb-row"><input type="text" id="ccfbN" placeholder="' + L('이름 또는 별명', 'Name or nickname') + '" autocomplete="name"><select id="ccfbR">' + ROLES.map(function (r, i) { return EN() ? '<option value="' + esc(r) + '">' + esc(ROLES_EN[i]) + '</option>' : '<option>' + esc(r) + '</option>'; }).join('') + '</select></div>' +
        '<input type="text" id="ccfbF" placeholder="' + L('전공·소속 (전공자·연구자이시면)', 'Field and affiliation (if you\'re a specialist or researcher)') + '" style="margin-top:8px" autocomplete="organization">' +
        (DIRECT ? '<input type="email" id="ccfbR2" placeholder="' + L('답장받을 메일 (원하실 때만)', 'Email for a reply (only if you want one)') + '" style="margin-top:8px" autocomplete="email" inputmode="email">' : '') +
        '<input type="text" id="ccfbHp" class="ccfb-hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<span class="ccfb-lab">' + L('고친 기록에 알려 주신 분 이름을 밝혀도 될까요?', 'May we name you in the record of changes?') + '</span>' +
        '<div class="ccfb-radios"><label><input type="radio" name="ccfbOk" value="밝히지 말아 주세요" checked> ' + L('밝히지 말아 주세요', 'Please don\'t') + '</label><label><input type="radio" name="ccfbOk" value="밝혀도 돼요"> ' + L('밝혀도 돼요', 'Yes, you may') + '</label></div>' +
        '<p class="ccfb-err" id="ccfbE" hidden></p>' +
        (DIRECT
          ? '<div class="ccfb-go"><button type="button" class="ccfb-main" id="ccfbSend">' + L('보내기', 'Send') + '</button><a id="ccfbM" href="#">' + L('메일 앱으로 보내기', 'Send with your email app') + '</a><button type="button" id="ccfbY">' + L('내용 복사하기', 'Copy the text') + '</button></div>'
          : '<div class="ccfb-go"><a class="ccfb-main" id="ccfbM" href="#">' + L('메일로 보내기', 'Send by email') + '</a><button type="button" id="ccfbY">' + L('내용 복사하기', 'Copy the text') + '</button></div>') +
        '<p class="ccfb-done" id="ccfbD" hidden></p>' +
        (DIRECT
          ? '<p class="ccfb-note">' + L('\'보내기\'를 누르면 운영자의 의견 모음(구글 시트)에 바로 쌓이고, 운영자에게 알림 메일이 가요. 이름·메일은 적지 않아도 돼요.<br>아이를 알아볼 수 있는 정보(이름·학교·사는 곳)는 적지 말아 주세요.<br>보내기가 안 되면 \'메일 앱으로 보내기\'나 \'내용 복사하기\'를 써 주세요(받는 곳: <b>' + esc(TO) + '</b>). 보내 주신 이름과 메일 주소는 의견을 확인하고 답장하는 데만 써요.',
              'Press \'Send\' and it goes straight into the operator\'s feedback collection (a Google Sheet), and the operator gets an email alert. You don\'t have to give your name or email.<br>Please don\'t write anything that could identify a child (name, school, where they live).<br>If sending doesn\'t work, use \'Send with your email app\' or \'Copy the text\' (to: <b>' + esc(TO) + '</b>). Any name and email address you give are used only to check your feedback and reply.') + '</p>'
          : '<p class="ccfb-note">' + L('받는 곳: <b>' + esc(TO) + '</b> (의견 전용 메일)<br>메일 앱이 열리지 않으면 \'내용 복사하기\'를 누른 뒤 이 주소로 붙여 보내 주세요.<br>사이트는 적으신 내용을 저장하지 않아요. 보내 주신 이름과 메일 주소는 의견을 확인하고 답장하는 데만 써요.',
              'To: <b>' + esc(TO) + '</b> (an email address just for feedback)<br>If your email app doesn\'t open, press \'Copy the text\' and paste it into an email to this address.<br>This site doesn\'t save what you write. Any name and email address you give are used only to check your feedback and reply.') + '</p>') +
      '</div></div>';
    document.body.appendChild(root);
    root.addEventListener('click', function (e) { if (e.target === root || (e.target.closest && e.target.closest('[data-x]'))) close(); });   /* 2026-12-09: 닫기 안의 ✕ 를 눌러도 닫히게 */
    $('#ccfbA', root).addEventListener('change', syncArea);
    $('#ccfbK', root).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); });
    $('#ccfbM', root).addEventListener('click', function (e) { var m = compose(); if (!m) { e.preventDefault(); return; } if (m.href.length > 6000) { e.preventDefault(); copy(m); note(L('내용이 길어서 메일 앱에 다 담기지 않을 수 있어요. 내용을 복사했어요. ' + TO + ' 로 붙여 보내 주세요.', 'It may be too long to fit in your email app, so we copied it. Please paste it into an email to ' + TO + '.')); return; } this.href = m.href; note(L('메일 앱이 열렸으면 보내기만 누르면 돼요. 열리지 않았으면 \'내용 복사하기\'를 눌러 주세요.', 'If your email app opened, just press send. If it didn\'t, press \'Copy the text\'.')); });
    $('#ccfbY', root).addEventListener('click', function () { var m = compose(); if (!m) return; copy(m); });
    var sendBtn = $('#ccfbSend', root);
    if (sendBtn) sendBtn.addEventListener('click', function () {
      var m = compose(); if (!m || sendBtn.disabled) return;
      sendBtn.disabled = true; sendBtn.textContent = L('보내는 중…', 'Sending…');
      send(m.data).then(function () {
        sendBtn.textContent = L('보냈어요', 'Sent');
        $('#ccfbC', root).value = ''; $('#ccfbS', root).value = '';
        note(L('보냈어요. 고맙습니다! 근거를 확인해서 고치고, 고친 기록도 남길게요.', 'Sent. Thank you! We\'ll check the evidence, fix it, and keep a record of the change.'));
      }, function (err) {
        sendBtn.disabled = false; sendBtn.textContent = L('보내기', 'Send');
        fail(err && err.message === 'too-soon' ? L('조금 전에 보내셨어요. 잠시 뒤에 다시 보내 주세요.', 'You sent one a moment ago. Please try again in a little while.') : L('보내지 못했어요. 아래 \'메일 앱으로 보내기\'나 \'내용 복사하기\'로 보내 주세요.', 'Couldn\'t send. Please use \'Send with your email app\' or \'Copy the text\' below.'));
      });
    });
    if (!keyOn) { keyOn = true; document.addEventListener('keydown', function (e) { if (root && !root.hidden && e.key === 'Escape') close(); }); }   /* 영어판: 다시 만들어도 한 번만 */
    return root;
  }
  function syncArea() { var a = areaOf($('#ccfbA', root).value), e = EN() ? a.en : null; $('#ccfbWl', root).textContent = e ? e[1] : a.where; $('#ccfbW', root).placeholder = e ? e[2] : a.ph; $('#ccfbX', root).textContent = e ? e[3] : (a.ex || ''); }
  function note(t) { var d = $('#ccfbD', root); d.textContent = t; d.hidden = false; }
  function fail(t) { var e = $('#ccfbE', root); e.textContent = t; e.hidden = !t; }
  function val(id) { return ($(id, root).value || '').trim(); }

  function compose() {
    var content = val('#ccfbC');
    if (!content) { fail(L('내용 칸을 채워 주세요.', 'Please fill in the \'Details\' box.')); $('#ccfbC', root).focus(); return null; }
    fail('');
    var area = val('#ccfbA'), page = val('#ccfbP'), part = val('#ccfbW');
    var kinds = [].slice.call(root.querySelectorAll('#ccfbK button[aria-pressed=true]')).map(function (b) { return b.getAttribute('data-k') || b.textContent; });   /* 영어판은 data-k 의 한국어 값 */
    var name = val('#ccfbN'), role = val('#ccfbR'), aff = val('#ccfbF');
    var reply = DIRECT ? val('#ccfbR2') : '';
    var ok = (root.querySelector('input[name=ccfbOk]:checked') || {}).value || '밝히지 말아 주세요';
    var a = areaOf(area);
    var subject = ('[의견] [' + area + '] ' + (page || a.site || '') + (part ? ' · ' + part : '') + ' · ' + (kinds.length ? kinds.join('/') : '의견')).slice(0, 140);
    var who = [name || '(이름 안 적음)', role === '밝히지 않음' ? '' : role, aff].filter(Boolean).join(' / ');
    var body = [
      formVer(),
      '■ 분야: ' + area + (a.site ? ' (' + a.site + ')' : ''),
      '■ 쪽: ' + (page || '-'),
      '■ 어느 부분: ' + (part || '-'),
      '■ 종류: ' + (kinds.length ? kinds.join(', ') : '-'),
      '■ 내용:',
      content,
      '■ 근거 자료:',
      val('#ccfbS') || '-',
      '■ 보내는 분: ' + who,
      '■ 이름 밝히기: ' + ok,
      reply ? '■ 답장받을 메일: ' + reply : null,
      '■ 쪽 주소: ' + (ctx.url || location.href),
      '■ 판: ' + (ctx.ver || '-'),
      '■ 보낸 때: ' + stamp()
    ].filter(function (x) { return x !== null; }).join('\n');
    var data = {form: formVer(), subject: subject, area: area, site: a.site, page: page, part: part, kinds: kinds, content: content,
      source: val('#ccfbS'), name: name, role: role, aff: aff, ok: ok, reply: reply, url: ctx.url || location.href, ver: ctx.ver || '',
      at: stamp(), ua: device(), errs: (window.QP_ERRS || []).slice(-3), hp: val('#ccfbHp')};
    return {subject: subject, body: body, data: data, href: 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)};
  }
  function copy(m) {
    var text = L('받는 곳: ', 'To: ') + TO + L('\n제목: ', '\nSubject: ') + m.subject + '\n\n' + m.body;
    var done = function () { note(L('복사했어요. 메일을 새로 써서 받는 곳(' + TO + ')에 보내고, 본문에 붙여 넣어 주세요.', 'Copied. Write a new email to ' + TO + ' and paste it into the body.')); };
    var legacy = function () {
      var t = document.createElement('textarea'); t.className = 'ccfb-copy'; t.value = text; root.appendChild(t); t.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      t.remove(); if (ok) done(); else note(L('복사하지 못했어요. 이 창의 글을 길게 눌러 직접 복사해 주세요.', 'Couldn\'t copy. Press and hold the text in this window to copy it yourself.'));
    };
    try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, legacy); else legacy(); } catch (e) { legacy(); }
  }
  function open(o) {
    o = o || {}; ctx = o; build();
    var sel = $('#ccfbA', root); sel.value = areaOf(o.area || '그 밖에').k; syncArea();
    /* 영어판: 쪽 이름이 한국어로 왔으면(예: 이용 안내) 영어판 사전(QP_T)이 있을 때 영어로 */
    $('#ccfbP', root).value = o.page && EN() && /[가-힣]/.test(o.page) && typeof window.QP_T === 'function' ? window.QP_T(o.page) : (o.page || ''); $('#ccfbW', root).value = o.part || '';
    [].forEach.call(root.querySelectorAll('#ccfbK button'), function (b) { b.setAttribute('aria-pressed', String((o.kind || []).indexOf(b.getAttribute('data-k') || b.textContent) >= 0)); });
    if (o.role) $('#ccfbR', root).value = o.role;
    $('#ccfbD', root).hidden = true; fail('');
    var sb = $('#ccfbSend', root); if (sb) { sb.disabled = false; sb.textContent = L('보내기', 'Send'); }
    root.hidden = false; $('.ccfb-in', root).scrollTop = 0;
    setTimeout(function () { $('#ccfbC', root).focus({preventScroll: true}); }, 50);
    if (typeof o.onOpen === 'function') o.onOpen();
  }
  function close() { if (!root || root.hidden) return; root.hidden = true; if (typeof ctx.onClose === 'function') ctx.onClose(); }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-feedback]');
    if (!b) return; e.preventDefault();
    open({area: b.getAttribute('data-fb-area'), page: b.getAttribute('data-fb-page'), part: b.getAttribute('data-fb-part'), ver: b.getAttribute('data-fb-ver')});
  });
  /* ---------- 2판: 구글 시트로 바로 보내기 ----------
     Apps Script 웹 앱은 다른 주소에서 온 요청의 답을 읽게 해 주지 않아서(no-cors), 보내지기만 하면 '보냈어요'로 봐요.
     같은 기기에서 15초 안에 다시 보내면 잠시 기다리게 해요(실수로 두 번 누르기 막기). */
  function send(d) {
    if (!DIRECT) return Promise.reject(new Error('no-endpoint'));
    d = d || {};
    if (d.hp) return Promise.resolve(true);   /* 사람 눈에 안 보이는 칸이 채워져 있으면 로봇이에요 */
    var last = 0; try { last = +localStorage.getItem('ccfb-last') || 0; } catch (e) {}
    if (Date.now() - last < 15000) return Promise.reject(new Error('too-soon'));
    if (!d.form) d.form = formVer();
    if (!d.at) d.at = stamp();
    if (!d.ua) d.ua = device();
    if (!d.errs) d.errs = (window.QP_ERRS || []).slice(-3);
    if (!d.url) d.url = location.href;
    return fetch(ENDPOINT, {method: 'POST', mode: 'no-cors', headers: {'Content-Type': 'text/plain;charset=utf-8'}, body: JSON.stringify(d), keepalive: true})
      .then(function () { try { localStorage.setItem('ccfb-last', String(Date.now())); } catch (e) {} return true; });
  }
  /* 기기 정보는 고장 찾기에 필요한 만큼만: 기기 종류 · 브라우저 · 화면 너비 */
  function device() {
    var u = navigator.userAgent || '';
    var os = /iPhone/.test(u) ? 'iPhone' : /iPad/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1) ? 'iPad' : /Android/.test(u) ? 'Android' : /Windows/.test(u) ? 'Windows' : /Mac OS X/.test(u) ? 'Mac' : '기타';
    var br = /KAKAOTALK/i.test(u) ? '카톡 안 창' : /BAND\//.test(u) ? '밴드 안 창' : /NAVER\(inapp/.test(u) ? '네이버 안 창' : /SamsungBrowser/.test(u) ? '삼성 인터넷' : /Edg\//.test(u) ? 'Edge' : /CriOS|Chrome\//.test(u) ? 'Chrome' : /Firefox|FxiOS/.test(u) ? 'Firefox' : /Safari/.test(u) ? 'Safari' : '기타';
    var app = '';
    try { if ((window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone) app = ' · 홈 화면'; } catch (e) {}
    return os + ' · ' + br + app + ' · ' + (window.innerWidth || 0) + 'px';
  }
  var ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5h16a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-9l-4.5 3.5v-3.5H4A1.5 1.5 0 0 1 2.5 16V7A1.5 1.5 0 0 1 4 5.5z"/><path d="M8 10.5h8M8 13.5h5"/></svg>';
  function addFab(area) {
    if (document.querySelector('.ccfb-fab')) return;
    styleOnce();
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ccfb-fab';
    var paint = function () { var t = L('틀린 곳·의견 보내기', 'Report a mistake or send feedback'); b.title = t; b.setAttribute('aria-label', t); b.innerHTML = ICON + '<span>' + L('의견 보내기', 'Feedback') + '</span>'; };
    paint();
    /* 영어판: 절기 코스처럼 쪽 안에서 언어를 바꾸면 단추 글도 따라 바꿔요 */
    try { new MutationObserver(function () { if (b.getAttribute('aria-label') !== L('틀린 곳·의견 보내기', 'Report a mistake or send feedback')) paint(); }).observe(document.documentElement, {attributes: true, attributeFilter: ['lang']}); } catch (e) {}
    b.addEventListener('click', function () { open({area: area, page: String(document.title || '').split(' · ')[0]}); });
    var gap = document.createElement('div'); gap.className = 'ccfb-fab-gap'; gap.setAttribute('aria-hidden', 'true');
    document.body.appendChild(gap);   /* 맨 아래 글이 단추에 가려지지 않게 빈자리 */
    document.body.appendChild(b);
  }
  function onReady(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }
  if (ME && ME.hasAttribute('data-fab')) { var fabArea = ME.getAttribute('data-area') || '그 밖에'; onReady(function () { addFab(fabArea); }); }

  window.CCFeedback = {open: open, close: close, send: send, direct: DIRECT, to: TO, areas: AREAS.map(function (a) { return a.k; }), kinds: KINDS.slice()};
})();
