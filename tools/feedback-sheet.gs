/* =====================================================================
   그림과 질문 노트 · 의견 받는 구글 시트 (Google Apps Script)
   ---------------------------------------------------------------------
   2026-12-09 처음 만듦. 지훈님: 지저스월드 버그 신고 단추처럼 의견이 구글 시트에 바로 쌓이게
   ("이 방식이 훨씬 낫다는 거죠? 그럼 이것도 진행하죠").
   사이트의 '틀린 곳·의견 보내기'(jinggeomdari/feedback.js 2판)와 '의견 정리하기'(index.html)가
   이 웹 앱으로 보내요. 이 파일은 사이트에 올라가도 괜찮아요(비밀 정보 없음). 실제로 돌아가는 건
   구글 시트 안에 붙여 넣은 사본이에요.

   ■ 켜는 법 (10분, 한 번만)
   1) 구글 드라이브 → 새로 만들기 → Google 스프레드시트. 이름은 '그림과 질문 노트 · 의견 모음'.
   2) 시트 메뉴 '확장 프로그램' → 'Apps Script'. 처음 있는 글을 모두 지우고 이 파일 내용을 통째로
      붙여 넣은 뒤 저장(디스크 모양)을 누르세요.
   3) 오른쪽 위 '배포' → '새 배포' → 톱니바퀴에서 '웹 앱'을 고르세요.
      - 설명: 의견 받기 1판
      - 다음 사용자 인증 정보로 실행: 나
      - 액세스 권한이 있는 사용자: 모든 사용자
      '배포'를 누르고 권한을 허용하세요('고급' → '…(으)로 이동(안전하지 않음)' → '허용').
      지훈님 계정으로 지훈님 시트에 쓰고 지훈님께 메일을 보내는 권한이에요.
   4) 나오는 '웹 앱 URL'(https://script.google.com/macros/s/…/exec)을 복사해 Claude에게 알려 주세요.
      (직접 넣으려면 jinggeomdari/feedback.js 의 SHEET_URL = '' 따옴표 안에)
   5) 확인: 그 주소를 브라우저 주소창에 넣어 열면 "의견 받기가 켜져 있어요"가 보이면 돼요.

   ■ 고칠 때
   - 이 코드를 고쳤으면 '배포' → '배포 관리' → 연필 → 버전 '새 버전' → '배포'. (주소는 그대로예요)
   - 알림 받을 메일은 NOTIFY 한 줄만 바꾸면 돼요.
   - 시트 맨 오른쪽 '처리' 칸에 '고침', '보류', '답장함'처럼 적어 두면 고친 기록이 돼요.

   ■ 지켜 두는 것
   - 받는 칸마다 길이를 잘라서 시트가 넘치지 않게 해요.
   - 사람 눈에 안 보이는 칸(hp)이 채워져 온 글은 로봇으로 보고 버려요.
   - 한 시간에 30통이 넘으면 시트에는 쌓되 알림 메일은 잠시 쉬어요(무료 계정 메일 한도 하루 100통).
   - '=' '+' '-' '@'로 시작하는 글은 시트가 수식으로 읽지 않게 앞에 ' 를 붙여요.
   ===================================================================== */

var NOTIFY = 'askjihun@gmail.com';
var SHEET_NAME = '의견';
var HEAD = ['받은 때', '양식', '분야', '쪽', '어느 부분', '종류', '내용', '근거 자료', '보내는 분', '역할', '전공·소속',
  '이름 밝히기', '답장받을 메일', '쪽 주소', '판', '기기', '최근 오류', '처리'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try { lock.waitLock(10000); } catch (x) {}
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.hp) return reply_({ok: true});
    var content = cut_(d.content, 5000).trim();
    if (!content) return reply_({ok: false, err: 'empty'});

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEAD);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, HEAD.length).setFontWeight('bold');
    }
    var row = [
      new Date(), cut_(d.form, 40), cut_(d.area, 40), cut_(d.page, 200), cut_(d.part, 200),
      cut_([].concat(d.kinds || []).join(', '), 200), content, cut_(d.source, 2000),
      cut_(d.name, 80), cut_(d.role, 40), cut_(d.aff, 120), cut_(d.ok, 20), cut_(d.reply, 120),
      cut_(d.url, 500), cut_(d.ver, 80), cut_(d.ua, 120), cut_([].concat(d.errs || []).join('\n'), 700), ''
    ].map(safe_);
    sh.appendRow(row);

    if (mailOk_()) {
      var subject = cut_(d.subject || ('[의견] [' + (d.area || '그 밖에') + '] ' + (d.page || '')), 200);
      var opt = {to: NOTIFY, subject: subject, body: mailBody_(d, content, ss.getUrl())};
      if (isMail_(d.reply)) opt.replyTo = String(d.reply).trim();
      MailApp.sendEmail(opt);
    }
    return reply_({ok: true});
  } catch (err) {
    return reply_({ok: false, err: String(err)});
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function doGet() {
  return reply_({ok: true, hello: '의견 받기가 켜져 있어요'});
}

function mailBody_(d, content, sheetUrl) {
  var lines = [
    '■ 양식: ' + cut_(d.form, 40),
    '■ 분야: ' + cut_(d.area, 40) + (d.site ? ' (' + cut_(d.site, 80) + ')' : ''),
    '■ 쪽: ' + (cut_(d.page, 200) || '-'),
    '■ 어느 부분: ' + (cut_(d.part, 200) || '-'),
    '■ 종류: ' + (cut_([].concat(d.kinds || []).join(', '), 200) || '-'),
    '■ 내용:', content,
    '■ 근거 자료:', cut_(d.source, 2000) || '-',
    '■ 보내는 분: ' + ([cut_(d.name, 80) || '(이름 안 적음)', d.role && d.role !== '밝히지 않음' ? cut_(d.role, 40) : '', cut_(d.aff, 120)].filter(String).join(' / ')),
    '■ 이름 밝히기: ' + (cut_(d.ok, 20) || '-'),
    '■ 답장받을 메일: ' + (isMail_(d.reply) ? String(d.reply).trim() : '-'),
    '■ 쪽 주소: ' + (cut_(d.url, 500) || '-'),
    '■ 판: ' + (cut_(d.ver, 80) || '-'),
    '■ 기기: ' + (cut_(d.ua, 120) || '-'),
    '■ 보낸 때: ' + (cut_(d.at, 40) || '-')
  ];
  var errs = [].concat(d.errs || []).filter(String);
  if (errs.length) lines.push('■ 최근 오류:', cut_(errs.join('\n'), 700));
  lines.push('', '의견 모음 시트: ' + sheetUrl);
  return lines.join('\n');
}

/* 한 시간에 30통까지만 알림 메일 (넘으면 시트에만 쌓여요) */
function mailOk_() {
  var c = CacheService.getScriptCache();
  var n = Number(c.get('mails') || 0);
  if (n >= 30) return false;
  c.put('mails', String(n + 1), 3600);
  return MailApp.getRemainingDailyQuota() > 5;
}

function cut_(s, n) { s = String(s == null ? '' : s); return s.length > n ? s.slice(0, n) + '…' : s; }
function safe_(v) { return (typeof v === 'string' && /^[=+\-@]/.test(v)) ? "'" + v : v; }
function isMail_(m) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(m || '').trim()); }
function reply_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
