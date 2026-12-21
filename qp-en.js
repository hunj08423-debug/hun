/* 그림과 질문 노트 영어판 불러오기 (작은 파일, 늘 불림)
   주소 끝에 ?lang=en 이 있을 때만 qp-content-en.js(영어 내용과 번역 엔진)를 불러옵니다. 한국어 화면에는 아무 영향이 없어요.
   그다음 qp-landing-en.js(첫 화면 '오늘의 질문'과 「의심하는 도마」의 영어 사전, 2026-12-04)를 불러옵니다.
   next-week.html은 이 파일 다음에 자기 사전(next-week-en.js, 2026-12-06)을, library.html은 library-en.js(2026-12-09)를 더 불러와요.
   머리줄의 'English / 한국어' 단추도 여기서 맞춥니다. */
(function () {
  var on = /(?:^|[?&])lang=en(?:&|$)/.test(location.search);
  window.QP_LANG = on ? "en" : "ko";
  var b = document.getElementById("langBtn");
  if (b) {
    b.textContent = on ? "한국어" : "English";
    b.setAttribute("lang", on ? "ko" : "en");
    b.setAttribute("hreflang", on ? "ko" : "en");
    b.setAttribute("data-no-tr", "");
    /* 영어판의 '한국어' 단추는 지금 페이지의 한국어판으로 (첫 화면이면 ./, 자료 길잡이면 library.html) */
    b.setAttribute("href", on ? (location.pathname.split("/").pop() || "./") : "?lang=en");
    b.addEventListener("click", function (e) {
      try {
        var u = new URL(location.href);
        if (on) u.searchParams.delete("lang"); else u.searchParams.set("lang", "en");
        e.preventDefault();
        var lib = on ? libKo() : "";
        location.href = lib || (u.pathname + u.search + u.hash);
      } catch (x) {}
    });
  }
  /* 영어판의 자료 길잡이(상황별 · 주제별)를 보다가 '한국어'를 누르면, 한국어판처럼 자료 길잡이 새 페이지(library.html)로 가요.
     주소를 만드는 방법은 index.html의 libToPage와 같아요. 우리 교회 목록과 다른 화면은 전처럼 그 자리의 한국어판으로 가요 (2026-12-09) */
  function libKo() {
    try {
      if (typeof S === "undefined" || !S || S.view !== "library" || !S.lib) return "";
      var L = S.lib;
      if (L.tab === "sit") return "library.html" + (L.sit ? "?sit=" + encodeURIComponent(L.sit) : "");
      if (L.tab === "topic") return "library.html" + (S.libTag ? "?tag=" + encodeURIComponent(S.libTag) : "");
    } catch (x) {}
    return "";
  }
  if (!on) return;
  document.documentElement.lang = "en";
  document.write('<script crossorigin="anonymous" src="https://christculture.net/_read/n/data/catalog_en.js?v=1"><\/script><script src="qp-content-en.js?v=rd1-20261221.1610"><\/script><script src="qp-landing-en.js?v=20261214.1"><\/script>'); /* 2026-12-14 지훈님 요청(13:32 '켈러… 표기만 하고 넘기면 돼요' · 13:24 '저자 개인의 스캔들이라면 표기만 제대로'): 되살린 책 3권의 영어 조심할 점 고침 — 판 번호 올림 */ /* 2026-12-14 지훈님 요청(12:37 '판정에 걸릴 것 같다 싶은 것들은 가차없이 다시 보류로 바꾸고 내려버리세요. 정말 대다수가 동의할만한 검증된, 수준 높은 도서들만'): 책 13권을 판정 보류로 내림 — 영어 내용 판 번호 올림 */ /* 2026-12-14 12:49 지훈님 요청: 이용 안내 '저작권과 함께 쓰기'에 책 표지 줄 영어 — qp-content-en.js 판 번호 올림 */ /* 2026-12-14 10:17 지훈님 요청: 창조 장면 아이 이름(채원)을 영어 사전에 더함 — 판 번호 올림 */ /* 2026-12-09 지훈님 요청(13:25): 김학철 대표 강의 ③ — 판 번호 올림 · 2026-12-09 지훈님 요청: 창조과학회 판정 까닭을 '입장 차이 / 사실 오류'로 나눠 설명 — 영어 자료 판 번호 올림 · 2026-12-09 지훈님 요청(18:01): 입문서 기준(초안)으로 쉬운 책 2권 정식 판정 — 『바울과 은혜의 능력』은 입문서 책장에 두고 '심화 · 교사·성경공부 인도자'로 표시 — 판 번호 올림 · 2026-12-13 지훈님 요청: '되돌아보기' 영어 글 — 판 번호 올림 */ /* 2026-12-09 지훈님 요청(18:23): 지저스월드 수록 — 영어 자료 판 번호 올림 */ /* 2026-12-12 지훈님 요청: 영어 AI 아이(되묻기만 이어질 때)와 돌아보기('하나'와 예시 맞추기) — 판 번호 올림 */ /* 2026-12-12 낮 지훈님 요청: 귀띔·돌아보기 예시를 '아까 하신 말 → 이번엔 이렇게'로 — 영어 돌아보기와 영어 귀띔 글 판 번호 올림 */ /* 2026-12-12 오후 지훈님 요청(13:13·13:37): '지난 연습'(이 기기에만 남기기·질문별 정리·변화 보기) 영어 글 — qp-landing-en.js 판 번호 올림 · 2026-12-13 11:34 지훈님 요청(가독성): 지난 연습 화면에서 필요한 것만 먼저 보이고 나머지는 접어 둠 — 판 번호 올림 */ /* 2026-12-14 지훈님 요청(04:13): 대영박물관·사해 사본 도서관 수록 — 영어 자료 판 번호 올림 */
})();
