/* 그림과 질문 노트 · 사이트 설정
   이 파일만 고치면 됩니다. 따옴표 안의 글자만 바꾸세요.
   - operator        : 운영하는 사람이나 모임 이름. 화면 맨 아래에 '운영: …'으로 나옵니다.
   - contact         : 문의처(메일 주소 등). 비워 두면 화면에 나오지 않습니다.
   - claudeUrl       : AI 기능이 있는 Claude 판 주소. 이 사이트에서 AI를 쓸 수 없을 때 안내 링크로 나옵니다.
   - aiEndpoint      : AI 중계 서버(Cloudflare Worker) 주소. 비워 두면("") 이 사이트에서는 AI 기능이 꺼집니다.
                       자기 판을 만드는 교회·교단은 자기 Worker 주소로 바꾸세요. API 키는 절대 여기에 넣지 마세요.
   - cardbookUrl     : 자매 사이트 '기독교 문화 카드북'(cardbook) 주소 (?kid=1#c-카드ID, deep/카드ID.html?kid=1 연결).
   - vcsKoUrl        : 자매 사이트 '그림으로 읽는 성경'(vcs-ko) 주소 (annunciation.html 등 미술 해설 연결).
   - bibleJourneyUrl : 자매 사이트 '성경 본문 여정'(bible-journey) 주소 (?passage=LUK.1.26-38 형식으로 연결).
   - welcomeNote     : 처음 온 기기의 첫 화면(질문과 대화·절기와 그림)에 '처음 오셨나요? 30초 안내' 한 줄을 띄울지.
                       끄려면 false. (qp-entry.js, 2026-12-09 — 아는 분이 첫인상이 "좀 딥하다"고 해서)
   - useLocalSisters : 로컬(localhost / 127.0.0.1)에서 자매 사이트도 로컬 서버로 띄워 함께 테스트할 때 true로 바꾸세요.
                       (코드를 안 고치고 주소창 뒤에 ?localSisters=1 을 붙여도 로컬 자매 주소로 전환됩니다.) */
window.QP_SITE = {
  operator: "지훈",
  contact: "askjihun@gmail.com",
  claudeUrl: "https://claude.ai/artifact/7Ld15z5DcujWTbEJQD3Lsd",
  aiEndpoint: "https://ap-ai.hunji08423.workers.dev",
  welcomeNote: true,

  /* 자매 사이트 기본 배포 주소 */
  cardbookUrl: "https://christculture.net/",
  vcsKoUrl: "https://hunj08423-debug.github.io/vcs-ko/",
  bibleJourneyUrl: "https://hunj08423-debug.github.io/bible-journey/",

  /* 로컬(localhost / 127.0.0.1) 연동 테스트 전환 옵션
     - false(기본): 로컬 프리뷰(8766 포트 등)에서 열어도 위 배포 주소로 연결되어 바로 작동 확인 가능
     - true(또는 주소 뒤에 ?localSisters=1): 아래 localSisters의 로컬 서버 주소로 연결 */
  useLocalSisters: false,
  localSisters: {
    cardbookUrl: "http://localhost:8765/",
    vcsKoUrl: "http://localhost:8767/",
    bibleJourneyUrl: "http://localhost:8768/"
  }
};

/* 페이지와 팝업에서 공통으로 쓰는 미디어 열람 안내 */
;(function () {
  var here = document.currentScript;
  if (!here || !here.src || document.querySelector('script[data-view-media-loader]')) return;
  var script = document.createElement('script');
  script.dataset.viewMediaLoader = '1';
  script.src = new URL('view-media.js?v=1', here.src).href;
  (document.head || document.documentElement).appendChild(script);
})();
