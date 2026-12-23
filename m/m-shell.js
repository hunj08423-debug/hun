/* =====================================================================
   그림과 질문 노트 · 휴대폰판 껍데기 (m/m-shell.js)
   ---------------------------------------------------------------------
   - m/ 폴더의 페이지는 이 파일 하나만 불러요. 같은 이름의 PC판 페이지(../index.html 등)를
     그대로 가져온 뒤, 휴대폰에서 읽기 쉽게 하는 모양(m/m.css)과 도우미(m/m.js)만 더해요.
   - 글과 기능은 모두 PC판 파일에서 오므로, PC판을 고치면 휴대폰판도 같이 바뀌어요.
   - PC판 파일은 하나도 바꾸지 않아요. (2026-12-06)
   ===================================================================== */
(function () {
  "use strict";
  var V = "20261206.2";
  var PAGES = ["index.html", "next-week.html", "feel.html", "advent.html", "christmas.html",
    "after-epiphany.html", "lent.html", "easter.html", "after-pentecost.html"];
  var name = location.pathname.split("/").pop() || "index.html";
  if (PAGES.indexOf(name) < 0) name = "index.html";

  function fail() {
    var to = "../" + name + location.search + location.hash;
    document.body.innerHTML = '<p style="padding:30vh 24px 0;text-align:center;font:17px/1.7 sans-serif;color:#444">' +
      '휴대폰 화면을 불러오지 못했어요.<br><a href="' + to + '" style="color:#1f3a33;font-weight:700">PC 화면으로 보기</a></p>';
  }

  fetch("../" + name, { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error(String(r.status)); return r.text(); })
    .then(function (html) {
      /* base: PC판이 쓰는 그림·스크립트 주소(img/…, qp-content.js 등)가 그대로 맞게 해요 */
      var head = '<base href="../"><meta name="qp-mobile" content="1"><meta name="robots" content="noindex">' +
        '<link rel="stylesheet" href="m/m.css?v=rd1-' + V + '">';
      if (name === "index.html") head += '<link rel="stylesheet" href="m/practice.css?v=rd1-20261224.1">';
      if (/<head[^>]*>/i.test(html)) html = html.replace(/<head([^>]*)>/i, "<head$1>" + head);
      else html = head + html;
      var tail = '<script src="m/m.js?v=rd1-' + V + '"><\/script>';
      var at = html.toLowerCase().lastIndexOf("</body>");
      html = at >= 0 ? html.slice(0, at) + tail + html.slice(at) : html + tail;
      document.open();
      document.write(html);
      document.close();
    })
    .catch(fail);
})();
