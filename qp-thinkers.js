/* =====================================================================
   그림과 질문 노트 · 밤의 서재 몰입 극장 (qp-thinkers.js)
   ---------------------------------------------------------------------
   - 학습지식 원문자 번호 및 긴 보고서 줄글 완전 배제
   - 다크 네이비·웜 앰버 촛불 광원(Canvas/CSS) + 명화 다크 비네팅 + 선택형 밤비 앰비언트 사운드
   - 한 화면 1~2문장 호흡의 5컷 대화형 스토리 릴 + 2컷 독자 개입 선택지 + 5컷 별자리·양피지 두 질문 카드
   - '?pack=' 나눔 초대장 인라인 인터랙티브 극장 및 서랍 모달 극장 동시 지원 (한·영 전환 & 글자 크게 완벽 호환)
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

  /* 미니멀 금빛·양피지 상징 아이콘 (서재 인장) */
  var SEALS = {
    augustine:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="rgba(235,193,112,.12)" stroke="rgba(235,193,112,.45)" stroke-width="1.2"/><circle cx="24" cy="21" r="8.5" fill="none" stroke="#EBC170" stroke-width="1.5"/><path d="M16 21h16M24 12.5v17" stroke="#EBC170" stroke-width="1" stroke-dasharray="2 2"/><path d="M14 34c5-2 15-2 20 0" fill="none" stroke="#F6EFE2" stroke-width="1.5" stroke-linecap="round"/><circle cx="27" cy="18" r="1.8" fill="#F6EFE2"/></svg>',
    pascal:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="rgba(235,193,112,.12)" stroke="rgba(235,193,112,.45)" stroke-width="1.2"/><polygon points="23,13 13,33 33,33" fill="none" stroke="#EBC170" stroke-width="1.5" stroke-linejoin="round"/><path d="M35 14l1.4 3.2 3.2 1.4-3.2 1.4L35 23.2l-1.4-3.2-3.2-1.4 3.2-1.4Z" fill="#F6EFE2"/></svg>',
    maxwell:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="rgba(235,193,112,.12)" stroke="rgba(235,193,112,.45)" stroke-width="1.2"/><path d="M11 24c4-7 8-7 13 0s9 7 13 0" fill="none" stroke="#EBC170" stroke-width="1.6" stroke-linecap="round"/><path d="M11 24c4 6 8 6 13 0s9-6 13 0" fill="none" stroke="#F6EFE2" stroke-width="1.3" stroke-linecap="round" opacity=".8"/></svg>',
    lemaitre:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="rgba(235,193,112,.12)" stroke="rgba(235,193,112,.45)" stroke-width="1.2"/><circle cx="16" cy="32" r="2.4" fill="#EBC170"/><path d="M16 32c3-9 9-14 18-17M16 32c8-4 14-4 19-2" fill="none" stroke="#F6EFE2" stroke-width="1.4" stroke-linecap="round"/><path d="M23 20a13 13 0 0 1 9 9" fill="none" stroke="#EBC170" stroke-width="1.2" stroke-dasharray="2 2"/></svg>',
    weil:
      '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="rgba(235,193,112,.12)" stroke="rgba(235,193,112,.45)" stroke-width="1.2"/><path d="M24 12c-2.2 3.2-2.5 5.6 0 7.4 2.5-1.8 2.2-4.2 0-7.4Z" fill="#EBC170"/><path d="M24 19.5v4" stroke="#EBC170" stroke-width="1.4" stroke-linecap="round"/><path d="M13 26c4-1.4 8-1 11 1.4 3-2.4 7-2.8 11-1.4v9c-4-1.2-8-.8-11 1.4-3-2.2-7-2.6-11-1.4v-9Z" fill="none" stroke="#F6EFE2" stroke-width="1.4" stroke-linejoin="round"/></svg>'
  };

  /* 5대 지성사 '밤의 서재' 5컷 인터랙티브 시나리오 (한·영 완비, 보고서 문체 제로) */
  var THINKERS = [
    {
      id: "thinker-augustine",
      seal: "augustine",
      bgLocal: "img/illum-2.jpg",
      bgPos: "50% 38%",
      topics: ["creation", "inerrancy"],
      ko: {
        era: "415년 어느 밤 · 북아프리카 히포의 서재",
        name: "아우구스티누스",
        role: "별의 궤도와 성경의 자리를 가만히 비춰 본 밤",
        hook: "창밖엔 지중해의 별자리가 돌고, 책상 위엔 15년째 고쳐 쓰는 창세기 노트가 펼쳐져 있습니다.",
        cut1: [
          "서기 415년, 지중해의 밤바람이 작은 등잔불을 흔드는 히포의 서재입니다.",
          "늙은 주교 아우구스티누스가 펜을 내려놓고 깊은 한숨을 내쉽니다."
        ],
        cut2Setup: "낮에 들은 말다툼 때문이었습니다. 별의 움직임이나 일식 원리는 전혀 모르는 신자가, 창세기 구절 하나를 방패 삼아 천문학 상식을 큰소리로 부정했거든요.",
        cut2Prompt: "옆에서 그 장면을 지켜보던 비신자 친구는 속으로 무슨 생각을 했을까요?",
        choices: [
          "“별자리 계산도 못 하면서 목소리만 크네…”",
          "“저러니 성경에 적힌 다른 말도 다 안 믿기지”"
        ],
        cut3Bridge: [
          "아우구스티누스의 가슴을 가장 서늘하게 만든 것도 바로 그 시선이었습니다.",
          "정확히 그 지점이었습니다. 아우구스티누스가 밤잠을 설치며 양피지를 끌어당긴 이유가 바로 그것이었거든요."
        ],
        cut3Quote: "“누구든 관찰과 계산으로 확인되는 자연 현상을 두고 성경 이름으로 엉뚱한 소리를 우기면, 사람들은 그 한 사람만 비웃고 끝나지 않습니다. 성경을 기록한 이들까지 거짓말쟁이로 의심하게 됩니다.”",
        cut3Cite: "히포의 서재에서 남긴 『창세기 문자적 주해』 1권 19장 노트",
        cut4: [
          "등잔 심지를 낮추며 그는 노트를 여밉니다.",
          "성경은 ‘하늘이 어떤 물리 법칙으로 도는지’ 겨루는 책이 아니라, ‘어떻게 살아야 하늘에 닿는지’를 묻는 책이니까요."
        ],
        starTitle: "밤하늘을 재는 물음",
        starQ: "별과 행성, 지구와 생명은 어떤 자연의 질서와 과정으로 움직이는가?",
        parchTitle: "삶을 비추는 물음",
        parchQ: "이 세계가 우연한 혼돈이 아니라 선한 뜻에서 비롯됐다면, 나는 오늘 어떻게 살 것인가?",
        finalQ: "천육백 년 전 밤의 서재에서 그가 끝내 지키고 싶었던 건 ‘이기는 말싸움’이었을까요, ‘정직한 태도’였을까요?"
      },
      en: {
        era: "A Night c. 415 · Study in Hippo",
        name: "Augustine of Hippo",
        role: "By oil lamp, untangling starlight from forced proof-texts",
        hook: "Outside the shutter the Mediterranean stars wheel slowly; on the desk lies a Genesis notebook fifteen years in the making.",
        cut1: [
          "415 AD. Sea wind slips through a shutter in Hippo, making a small clay oil lamp tremble.",
          "Old Augustine sets down his reed pen and lets out a long, weary breath."
        ],
        cut2Setup: "An argument from earlier that day still echoes in his ears: a fellow Christian who knew nothing of eclipses or orbits had shouted down basic astronomy by waving a verse from Genesis.",
        cut2Prompt: "Watching from beside them, what would an observant friend outside the church quietly think?",
        choices: [
          "“They can’t even calculate the stars, yet they’re shouting…”",
          "“If they fake this, how can I trust anything else they preach?”"
        ],
        cut3Bridge: [
          "That quiet, embarrassed laughter was the very thing stinging Augustine’s conscience.",
          "That exact thought kept Augustine awake as he pulled a fresh sheet of parchment closer."
        ],
        cut3Quote: "“When someone makes reckless claims about nature that anyone can check by observation—and blames it on Scripture—outsiders don’t merely laugh at one person’s ignorance. They walk away doubting the sacred writers themselves.”",
        cut3Cite: "Notebook on The Literal Meaning of Genesis, Book I, Ch. 19",
        cut4: [
          "Trimming the lamp wick, he closes the manuscript.",
          "Scripture was never meant to compete with astronomers over how the heavens spin—its voice asks how human hearts live."
        ],
        starTitle: "Question Under the Night Sky",
        starQ: "By what observable laws and processes do stars, earth, and living things move?",
        parchTitle: "Question on the Parchment",
        parchQ: "If this world flows from purposeful goodness rather than blind chaos, how then shall I live?",
        finalQ: "Sixteen centuries ago by lamplight, was Augustine trying to win an argument—or protect intellectual honesty?"
      }
    },
    {
      id: "thinker-pascal",
      seal: "pascal",
      bgLocal: "img/xcomet-halley-1986.jpg",
      bgPos: "55% 42%",
      topics: ["fade", "prayer", "suffer"],
      ko: {
        era: "1658년 겨울밤 · 파리의 작은 방",
        name: "블레즈 파스칼",
        role: "기하학의 도형 옆에 끝없는 우주의 침묵을 받아 적은 밤",
        hook: "계산기를 발명한 천재 수학자가 창밖의 칠흑 같은 밤하늘 앞에서 잠시 펜을 멈춥니다.",
        cut1: [
          "1658년 파리의 깊은 겨울밤, 책상 위에는 날카로운 기하학 도형과 실로 묶은 종잇조각들이 흩어져 있습니다.",
          "확률론과 진공 실험으로 유럽을 놀라게 한 파스칼이 얼어붙은 유리창 너머 검은 밤하늘을 올려다봅니다."
        ],
        cut2Setup: "아무리 수식을 세워도 끝이 보이지 않는 광막한 우주. 그 한복판에 먼지처럼 서 있다는 감각이 갑자기 밀려옵니다.",
        cut2Prompt: "끝없는 밤하늘 앞에 홀로 선 기분일 때, 당신의 마음은 어느 쪽에 더 가깝나요?",
        choices: [
          "“수식과 증거로 저 우주의 끝까지 밝혀내고 싶다”",
          "“공식만으로는 설명 안 되는 서늘한 외로움이 스민다”"
        ],
        cut3Bridge: [
          "파스칼 역시 누구보다 치밀하게 수식을 파고든 과학자였습니다. 그러면서도 그 밤, 종잇조각에 떨리는 속마음을 숨기지 않습니다.",
          "당대 최고의 수학자였던 파스칼도 그 서늘함을 조금도 꾸미지 않고 종잇조각에 그대로 털어놓았습니다."
        ],
        cut3Quote: "“이 무한한 공간들의 영원한 침묵이 나를 두렵게 한다. … 세상에는 공리로 증명하는 ‘기하학의 눈’이 있고, 공식에 담기지 않는 사랑과 의미를 알아보는 ‘섬세함의 눈’이 따로 있다.”",
        cut3Cite: "실로 꿰어 남긴 밤의 단상 『팡세』(Pensées) 수고",
        cut4: [
          "잉크가 마르기를 기다리며 그는 한 줄을 덧붙입니다.",
          "인간은 자연 앞에서 가장 약한 한 줄기 갈대이지만, 스스로의 두려움을 정직하게 질문할 줄 아는 ‘생각하는 갈대’라고요."
        ],
        starTitle: "기하학 노트의 물음",
        starQ: "압력과 확률, 물리적 공간은 어떤 공리와 실험으로 오차 없이 증명할 수 있는가?",
        parchTitle: "작은 종잇조각의 물음",
        parchQ: "증명이 멈추는 자리에서, ‘생각하는 갈대’인 나는 무엇에 마음을 걸고 살아갈 것인가?",
        finalQ: "내 삶에서 끝까지 증거를 따져야 할 일과, 공식 너머의 신뢰로만 닿을 수 있는 일은 어디에서 만날까요?"
      },
      en: {
        era: "Winter Night, 1658 · A Quiet Room in Paris",
        name: "Blaise Pascal",
        role: "Where geometric proof met the vast silence of space",
        hook: "The inventor of the mechanical calculator pauses his pen before a pitch-black winter sky.",
        cut1: [
          "Winter 1658 in Paris. Crisp geometric sketches and small bundles of stitched paper lie under a single candle.",
          "Blaise Pascal—celebrated pioneer of probability and barometric physics—gazes through frosted glass into the dark sky."
        ],
        cut2Setup: "Beyond the window stretches an unfathomable cosmos. Suddenly, standing on a tiny spinning speck feels breathtakingly lonely.",
        cut2Prompt: "Standing beneath an endless sky like that, which thought visits you first?",
        choices: [
          "“I want equations and instruments to map every inch of it”",
          "“No formula quite quiets the ache of feeling this small”"
        ],
        cut3Bridge: [
          "Pascal loved mathematical proof as fiercely as anyone—yet that night he refused to pretend equations answered everything.",
          "Even one of Europe’s sharpest mathematicians refused to disguise that chill, writing it straight onto a scrap of paper."
        ],
        cut3Quote: "“The eternal silence of these infinite spaces terrifies me. … There is a geometric mind that proves step by step from axioms, and a subtle heart that perceives trust and meaning no formula can hold.”",
        cut3Cite: "From his stitched nighttime fragments, Pensées",
        cut4: [
          "Waiting for the ink to dry, he adds one quiet image.",
          "A human being is only the frailest reed in nature—yet a ‘thinking reed,’ dignified by daring to wonder."
        ],
        starTitle: "What Geometry Asks",
        starQ: "How can pressure, probability, and space be measured and proven from clear axioms?",
        parchTitle: "What the Night Slip Asks",
        parchQ: "Where proof reaches its boundary, what is worthy of a thinking reed’s trust and devotion?",
        finalQ: "In your own life, where do you need strict proof—and where do things only open through trust beyond formulas?"
      }
    },
    {
      id: "thinker-maxwell",
      seal: "maxwell",
      bgLocal: "img/latour.jpg",
      bgPos: "52% 45%",
      topics: ["creation", "loaves"],
      ko: {
        era: "1875년 11월 밤 · 케임브리지의 서재",
        name: "제임스 클러크 맥스웰",
        role: "최신 물리학으로 성경을 증명해 달라는 편지에 답장하던 밤",
        hook: "전기와 빛의 방정식을 완성한 물리학자 앞으로, 솔깃한 부탁이 담긴 편지 한 통이 도착합니다.",
        cut1: [
          "1875년 11월 22일 저녁, 안개 낀 영국 케임브리지. 전기·자기·빛을 네 줄의 방정식으로 풀어낸 맥스웰이 봉투 하나를 엽니다.",
          "당대 저명한 성직자 엘리고트 주교가 보낸 정중한 편지였습니다."
        ],
        cut2Setup: "편지 속 제안은 달콤했습니다. “박사님의 최신 빛 파동 이론을 쓰면, 창세기 1장의 ‘빛이 있으라’가 과학적으로도 맞다는 걸 멋지게 증명할 수 있지 않겠습니까?”",
        cut2Prompt: "깊은 신앙을 지닌 물리학자 맥스웰의 자리에 앉아 있다면 어떻게 답장했을까요?",
        choices: [
          "“최신 과학으로 성경을 변호할 좋은 기회니 기꺼이 돕는다”",
          "“과학 가설은 곧 바뀔 텐데, 성경을 거기에 묶으면 위험하다”"
        ],
        cut3Bridge: [
          "주변의 수많은 설교자들은 그런 ‘과학적 증명’에 열광했지만, 맥스웰은 조용히 고개를 저으며 만년필을 듭니다.",
          "맥스웰의 생각이 바로 그러했습니다. 그는 주교에게 정중하지만 단호한 거절의 답장을 써 내려갑니다."
        ],
        cut3Quote: "“과학 가설이 변하는 속도는 성경 해석보다 훨씬 빠릅니다. 저는 어떤 성경 구절도 ‘오늘날의 최신 과학 모형’에 밧줄로 묶어 두는 일을 결코 하고 싶지 않습니다.”",
        cut3Cite: "1875년 11월 22일, 엘리고트 주교에게 보낸 친필 서한",
        cut4: [
          "편지 봉투를 닫는 그의 손길은 담담했습니다.",
          "실제로 몇십 년 뒤 아인슈타인의 시대가 오며 19세기 빛 에테르 가설은 폐기되었고, 억지 끼워 맞추기를 거절한 그의 정직함만 오래 남았습니다."
        ],
        starTitle: "캐번디시 실험실의 물음",
        starQ: "빛과 전자기장, 물질의 운동은 실험과 반증을 거치며 어떻게 더 정밀한 모형으로 수정되는가?",
        parchTitle: "참나무 정문 위의 물음",
        parchQ: "시대의 과학 가설이 바뀌어도 흔들리지 않는 세계에 대한 경외와 인간의 책임은 무엇인가?",
        finalQ: "소중한 믿음을 지키기 위해 ‘언제 바뀔지 모를 억지 과학 증명’을 빌려 올 필요가 정말 있을까요?"
      },
      en: {
        era: "November 22, 1875 · Study in Cambridge",
        name: "James Clerk Maxwell",
        role: "Declining an invitation to ‘prove’ Genesis with 19th-century physics",
        hook: "To the physicist who unified electricity, magnetism, and light comes a tempting letter from a bishop.",
        cut1: [
          "Foggy Cambridge, evening of November 22, 1875. James Clerk Maxwell—architect of classical electromagnetism—opens a letter by lamplight.",
          "It is an earnest request from Bishop Charles Ellicott."
        ],
        cut2Setup: "The proposal sounds flattering: “Could your cutting-edge wave theory of light show skeptics that ‘Let there be light’ in Genesis 1 was scientifically spot-on all along?”",
        cut2Prompt: "Sitting at Maxwell’s desk as both a believer and a physicist, how would you answer?",
        choices: [
          "“Gladly! Let’s use top physics to prove Genesis right.”",
          "“Physics models change fast—tying Scripture to today’s theory will backfire.”"
        ],
        cut3Bridge: [
          "Plenty of popular lecturers jumped at offers like that—yet Maxwell quietly shook his head and dipped his pen to decline.",
          "That was Maxwell’s exact instinct. He wrote back to the Bishop with calm, unmistakable clarity."
        ],
        cut3Quote: "“The rate of change of scientific hypothesis is naturally much more rapid than that of Biblical interpretations. I should hesitate to tie any verse of Scripture to the scientific theory of the moment.”",
        cut3Cite: "Handwritten letter to Bishop C. J. Ellicott, Nov 22, 1875",
        cut4: [
          "He folds the letter and seals it without fanfare.",
          "Within decades, relativity and quantum mechanics overturned nineteenth-century ether theories—vindicating Maxwell’s refusal to force a match."
        ],
        starTitle: "Question in the Laboratory",
        starQ: "How do experiments and equations continually revise our models of light, fields, and matter?",
        parchTitle: "Question on the Oak Door",
        parchQ: "What wonder and human responsibility endure even as scientific models evolve?",
        finalQ: "Does genuine faith ever need short-lived, forced ‘scientific proofs’ to stand with dignity?"
      }
    },
    {
      id: "thinker-lemaitre",
      seal: "lemaitre",
      bgLocal: "img/xcomet-halley-1986.jpg",
      bgPos: "35% 52%",
      topics: ["creation"],
      ko: {
        era: "1951년 가을밤 · 루뱅 대학 연구실",
        name: "조르주 르메트르",
        role: "빅뱅 우주론을 창조 증명 도구로 쓰지 말아 달라고 직접 만류한 밤",
        hook: "빅뱅 이론의 씨앗을 내놓은 사제 물리학자가, 정작 교황청의 ‘과학적 창조 증명’ 발표를 말리러 나섭니다.",
        cut1: [
          "칠판 가득 아인슈타인의 중력 방정식이 적힌 벨기에 루뱅 대학의 밤 연구실입니다.",
          "우주가 팽창하며 ‘원시 원자’에서 출발했다는 빅뱅의 씨앗을 제안한 사제 조르주 르메트르가 굳은 표정으로 원고를 내려다봅니다."
        ],
        cut2Setup: "로마에서 들려온 소식 때문이었습니다. 교황 비오 12세가 연설에서 빅뱅 이론을 가리켜 “현대 물리학이 성경의 창조를 과학적으로 입증했다!”라고 선언하려 한 것입니다.",
        cut2Prompt: "당신이 사제이자 물리학자인 르메트르였다면 어떻게 했을까요?",
        choices: [
          "“신앙에 유리한 증거로 쓰인다니 반갑게 내어준다”",
          "“물리학과 신앙 모두를 위해 직접 찾아가 말린다”"
        ],
        cut3Bridge: [
          "칭찬처럼 들릴 수도 있었지만, 르메트르는 두 영역 모두가 다칠 것을 직감하고 바티칸 과학 자문단을 찾아갑니다.",
          "실제로 르메트르가 선택한 행동이었습니다. 그는 바티칸 과학원 원장과 함께 정중하지만 단호히 건의했습니다."
        ],
        cut3Quote: "“제 물리학 방정식은 시공간의 초기 상태를 계산할 뿐, 신학의 창조를 증명하지도 대신하지도 않습니다. 저는 진리로 향하는 이 두 갈래 길을 모두 사랑하기에 서로 섞지 않습니다.”",
        cut3Cite: "1951년 바티칸 과학원 자문 및 1958년 솔베이 회의 발언",
        cut4: [
          "그의 진심 어린 만류 뒤, 다음 국제 천문학 연설에서 ‘빅뱅으로 창조를 증명한다’는 문장은 조용히 빠졌습니다.",
          "과학자는 망원경 앞에서 자유롭고, 신앙인은 수식 너머의 의미를 고백할 자유를 함께 지킨 밤이었습니다."
        ],
        starTitle: "칠판 위 방정식의 물음",
        starQ: "은하의 적색편이와 중력 방정식을 거슬러 올라가면 초기 시공간은 어떻게 팽창했는가?",
        parchTitle: "고요한 기도의 물음",
        parchQ: "시간의 첫 순간이 어떠하든, 왜 ‘아무것도 없음’이 아니라 이 세계와 우리가 존재하는가?",
        finalQ: "서로 다른 두 질문을 억지로 하나로 합치지 않을 때, 과학과 신앙은 오히려 더 편안한 사이가 될 수 있지 않을까요?"
      },
      en: {
        era: "Autumn Night, 1951 · Study in Louvain",
        name: "Georges Lemaître",
        role: "The priest-physicist who asked church leaders not to use his Big Bang as proof",
        hook: "The proposer of the primeval atom steps forward to stop his own theory from becoming religious apologetics.",
        cut1: [
          "Chalk dust hangs in the lamplight of a Louvain study, boards covered in relativistic equations.",
          "Georges Lemaître—Catholic priest and pioneer of the expanding universe—stares quietly at a speech transcript from Rome."
        ],
        cut2Setup: "Pope Pius XII has begun citing Big Bang cosmology as thrilling “scientific proof” of the biblical creation.",
        cut2Prompt: "If you stood in Lemaître’s shoes as both priest and physicist, what would you do?",
        choices: [
          "“Welcome it gladly—my equations are helping the Church”",
          "“Intervene respectfully for the sake of both physics and faith”"
        ],
        cut3Bridge: [
          "Flattering as it sounded, Lemaître knew both science and theology would suffer—and went straight to Vatican scientific advisers.",
          "That is precisely what Lemaître did, consulting Vatican scientific advisers to urge restraint."
        ],
        cut3Quote: "“My equations describe the physical beginning of space and time—they neither prove nor replace creation. There are two paths to truth, and I cherish each too deeply to confuse them.”",
        cut3Cite: "Pontifical Academy counsel (1951) & Solvay Conference remarks (1958)",
        cut4: [
          "At the next international astronomy gathering, the concordist claims disappeared.",
          "Both the telescope and quiet prayer were left free to do their own honest work."
        ],
        starTitle: "Question on the Chalkboard",
        starQ: "Tracing galaxy redshifts and gravity backward, how did early spacetime expand?",
        parchTitle: "Question in Stillness",
        parchQ: "Whatever equations describe t = 0, why does anything exist at all rather than nothing?",
        finalQ: "When two distinct kinds of questions stop trying to conquer each other, might both become freer and more honest?"
      }
    },
    {
      id: "thinker-dostoevsky-weil",
      seal: "weil",
      bgLocal: "img/pt2-rembrandt.jpg",
      bgPos: "50% 48%",
      topics: ["suffer", "hypo", "depress"],
      ko: {
        era: "1880년 겨울 · 1942년 밤의 노트",
        name: "도스토옙스키와 시몬 베유",
        role: "고통 앞에서 값싼 정답을 거두고 가장 아픈 질문 옆에 앉은 밤",
        hook: "“다 깊은 뜻이 있겠지”라는 손쉬운 위로를 지워 버리고, 말없이 옆자리를 지킨 두 권의 노트.",
        cut1: [
          "촛불이 낮게 타들어 가는 러시아의 겨울밤, 작가 도스토옙스키의 원고지 위로 거친 펜 소리가 멈춥니다.",
          "독실한 신앙인이었던 그는 믿음을 변호하기 쉬운 대사 대신, 세상에서 가장 대답하기 힘든 절규를 소설 한복판에 적어 넣었습니다."
        ],
        cut2Setup: "이유 없는 아픔에 무너진 사람 앞에서 누군가 성급히 말합니다. “다 큰 뜻이 있어서 주신 시련이야, 감사함으로 이겨 내야지!”",
        cut2Prompt: "아파하는 친구 바로 옆자리에서 그 말을 들었을 때, 어떤 마음이 먼저 스치나요?",
        choices: [
          "“맞는 말처럼 포장돼 있지만 지금은 너무 잔인하게 들린다”",
          "“정답을 가르치는 사람보다 말없이 옆에 앉아 줄 사람이 필요하다”"
        ],
        cut3Bridge: [
          "도스토옙스키와 시몬 베유가 가장 경계한 것도 바로 그 ‘성급하고 값싼 설명’이었습니다.",
          "도스토옙스키가 소설 속 동생 알료샤에게 맡긴 자리가 바로 그 말없는 옆자리였습니다."
        ],
        cut3Quote: "“죄 없는 아이의 눈물 위에 세워진 조화라면, 나는 그 입장권을 정중히 반납하겠어.” 형 이반의 항변 앞에서 알료샤는 매끈한 교리로 반박하지 않고 끝까지 귀 기울입니다. 반세기 뒤 시몬 베유도 노트에 적습니다. “모든 판단을 멈추고 오직 물으라. ‘무엇이 당신을 아프게 합니까?’”",
        cut3Cite: "『카라마조프 가의 형제들』(1880) & 시몬 베유 『신을 기다리며』(1942)",
        cut4: [
          "아픔의 이유를 다 설명할 수 없을 때 솔직히 ‘모른다’고 말하며 곁에 남는 침묵.",
          "두 사람의 노트는 그것이 믿음의 패배가 아니라 인간을 향한 가장 깊은 예의임을 조용히 보여 줍니다."
        ],
        starTitle: "현실을 돌보는 물음",
        starQ: "재난과 질병, 우울과 폭력의 원인을 어떻게 밝혀내고 의학·제도로 아픔을 줄일 것인가?",
        parchTitle: "옆자리를 지키는 물음",
        parchQ: "설명되지 않는 고통 한가운데 놓인 사람 곁에서, 값싼 훈계 대신 어떻게 끝까지 머물 것인가?",
        finalQ: "누군가의 아픈 질문 앞에서 ‘빠른 정답’을 내려놓을 때, 비로소 들리기 시작하는 목소리는 무엇일까요?"
      },
      en: {
        era: "Winter 1880 & Night Notes of 1942",
        name: "Dostoevsky & Simone Weil",
        role: "Setting down cheap explanations to sit beside unanswered pain",
        hook: "Two midnight notebooks that crossed out ‘everything happens for a reason’ and chose silent presence instead.",
        cut1: [
          "A candle burns low on a Russian winter night as Fyodor Dostoevsky’s pen pauses over his manuscript.",
          "Though a committed believer, he refuses to script an easy defense—placing the fiercest protest against innocent pain at the heart of his novel."
        ],
        cut2Setup: "Beside someone crushed by senseless grief, a visitor rushes in with a tidy phrase: “It’s all part of a higher plan—just be grateful and stay strong!”",
        cut2Prompt: "Sitting right next to your hurting friend, how do those words land in your chest?",
        choices: [
          "“Dressed up as wisdom, yet right now it sounds unbearably cruel”",
          "“They don’t need a lecture—they need someone who won’t look away”"
        ],
        cut3Bridge: [
          "Both Dostoevsky and philosopher Simone Weil recoiled from that exact rush to explain away another’s pain.",
          "That quiet seat beside the sufferer is the exact place Dostoevsky gave to young Alyosha."
        ],
        cut3Quote: "“If eternal harmony costs the unavenged tears of one child, I respectfully return my ticket.” Before Ivan’s cry, Alyosha offers no slick rebuttal—he listens to the end. Half a century later, Simone Weil wrote: “Suspend judgment, look attentively, and ask only: ‘What are you going through?’”",
        cut3Cite: "The Brothers Karamazov (1880) & Simone Weil, Waiting for God (1942)",
        cut4: [
          "Admitting ‘I don’t have a neat explanation’ while refusing to leave someone alone in the dark—",
          "their notebooks remember that silence not as weak faith, but as the rarest human reverence."
        ],
        starTitle: "Question of Care & Medicine",
        starQ: "How can medicine, psychology, and society uncover causes of harm and mend preventable pain?",
        parchTitle: "Question of Presence",
        parchQ: "Beside someone in unexplained sorrow, how do we stay present without hiding behind easy clichés?",
        finalQ: "When we set down the urge to hand out a quick answer, what quiet voice finally becomes audible?"
      }
    }
  ];

  var BY_ID = {};
  var LINKED_TOPICS = {};
  THINKERS.forEach(function (t) {
    BY_ID[t.id] = t;
    (t.topics || []).forEach(function (tp) { LINKED_TOPICS[tp] = true; });
  });

  /* 스테이지별 진행 상태 (cut: 0..4, choice: 0|1) */
  var STAGE_STATE = {};
  var MODAL_STATE = { openId: "", boxKey: "" };

  function getStageState(stageKey) {
    if (!STAGE_STATE[stageKey]) STAGE_STATE[stageKey] = { cut: 0, choice: -1 };
    return STAGE_STATE[stageKey];
  }

  /* ---------- 선택형 밤비·밤바람 앰비언트 사운드 (Web Audio API 절차적 합성, 외부 파일 불필요) ---------- */
  var AUDIO = { ctx: null, gain: null, timer: 0, on: false };

  function toggleAmbientSound() {
    if (AUDIO.on) {
      stopAmbientSound();
      return false;
    }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!AUDIO.ctx) {
        var ctx = new AC();
        var len = ctx.sampleRate * 3;
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var data = buf.getChannelData(0);
        var b0 = 0, b1 = 0, b2 = 0;
        for (var i = 0; i < len; i++) {
          var white = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + white * 0.029;
          b1 = 0.985 * b1 + white * 0.032;
          b2 = 0.950 * b2 + white * 0.048;
          data[i] = (b0 + b1 + b2 + white * 0.018) * 0.35;
        }
        var src = ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        var lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 420;

        var lfo = ctx.createOscillator();
        var lfoGain = ctx.createGain();
        lfo.frequency.value = 0.11;
        lfoGain.gain.value = 110;
        lfo.connect(lfoGain);
        lfoGain.connect(lp.frequency);

        var master = ctx.createGain();
        master.gain.value = 0.0001;

        src.connect(lp);
        lp.connect(master);
        master.connect(ctx.destination);

        src.start(0);
        lfo.start(0);
        AUDIO.ctx = ctx;
        AUDIO.gain = master;
      }
      if (AUDIO.ctx.state === "suspended") AUDIO.ctx.resume();
      var now = AUDIO.ctx.currentTime;
      AUDIO.gain.gain.cancelScheduledValues(now);
      AUDIO.gain.gain.setValueAtTime(Math.max(0.0001, AUDIO.gain.gain.value), now);
      AUDIO.gain.gain.linearRampToValueAtTime(0.055, now + 0.9);
      AUDIO.on = true;
      syncSoundButtons();
      return true;
    } catch (e) {
      return false;
    }
  }

  function stopAmbientSound() {
    AUDIO.on = false;
    if (AUDIO.ctx && AUDIO.gain) {
      try {
        var now = AUDIO.ctx.currentTime;
        AUDIO.gain.gain.cancelScheduledValues(now);
        AUDIO.gain.gain.setValueAtTime(AUDIO.gain.gain.value, now);
        AUDIO.gain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      } catch (e) {}
    }
    syncSoundButtons();
  }

  function playSoftPenTick() {
    if (!AUDIO.on || !AUDIO.ctx) return;
    try {
      var ctx = AUDIO.ctx, now = ctx.currentTime;
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(240, now + 0.045);
      g.gain.setValueAtTime(0.018, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.055);
    } catch (e) {}
  }

  function syncSoundButtons() {
    var en = isEn();
    document.querySelectorAll("[data-qpt-sound]").forEach(function (b) {
      b.setAttribute("aria-pressed", AUDIO.on ? "true" : "false");
      b.textContent = AUDIO.on
        ? (en ? "🔊 Night Rain On" : "🔊 밤비 소리 켜짐")
        : (en ? "🔇 Night Rain" : "🔇 밤비 소리");
    });
  }

  /* ---------- Canvas 촛불·별빛 입자 애니메이션 (모달 열릴 때만 가볍게 구동) ---------- */
  var CANDLE_RAF = 0;
  function startCandleCanvas(canvas) {
    stopCandleCanvas();
    if (!canvas || !canvas.getContext) return;
    try {
      if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    } catch (e) {}
    var ctx = canvas.getContext("2d");
    var motes = [];
    for (var i = 0; i < 22; i++) {
      motes.push({
        x: Math.random(),
        y: Math.random(),
        r: 0.8 + Math.random() * 1.9,
        vy: 0.00035 + Math.random() * 0.00065,
        vx: (Math.random() - 0.5) * 0.0003,
        ph: Math.random() * Math.PI * 2
      });
    }
    var tick = function (ts) {
      if (!canvas.isConnected) { stopCandleCanvas(); return; }
      var w = canvas.clientWidth || 360, h = canvas.clientHeight || 420;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.clearRect(0, 0, w, h);
      var flicker = 0.86 + 0.14 * Math.sin(ts * 0.0042) * Math.cos(ts * 0.0097);
      var gx = w * 0.82, gy = h * 0.86;
      var grad = ctx.createRadialGradient(gx, gy, 4, gx, gy, Math.max(w, h) * 0.68);
      grad.addColorStop(0, "rgba(255, 196, 108, " + (0.20 * flicker).toFixed(3) + ")");
      grad.addColorStop(0.42, "rgba(218, 146, 58, " + (0.08 * flicker).toFixed(3) + ")");
      grad.addColorStop(1, "rgba(12, 16, 26, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      for (var j = 0; j < motes.length; j++) {
        var m = motes[j];
        m.y -= m.vy;
        m.x += m.vx + Math.sin(ts * 0.001 + m.ph) * 0.00018;
        if (m.y < -0.04) { m.y = 1.04; m.x = Math.random(); }
        var alpha = 0.22 + 0.42 * (0.5 + 0.5 * Math.sin(ts * 0.0024 + m.ph));
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(246, 214, 148, " + alpha.toFixed(3) + ")";
        ctx.fill();
      }
      CANDLE_RAF = requestAnimationFrame(tick);
    };
    CANDLE_RAF = requestAnimationFrame(tick);
  }

  function stopCandleCanvas() {
    if (CANDLE_RAF) { cancelAnimationFrame(CANDLE_RAF); CANDLE_RAF = 0; }
  }

  /* ---------- 스타일 주입 ---------- */
  function injectStyles() {
    if (document.getElementById("qp-thinkers-css")) return;
    var st = document.createElement("style");
    st.id = "qp-thinkers-css";
    st.textContent = [
      /* 접힘 서랍 */
      "details.qpt-drawer{border:1px solid #2A3546;border-radius:16px;background:linear-gradient(155deg,#0E1523 0%,#171E2C 60%,#1B1815 100%);color:#F4EFE6;padding:0;overflow:hidden;margin-top:4px;box-shadow:0 12px 28px -18px rgba(8,12,20,.55)}",
      "details.qpt-drawer>summary.qpt-sum{list-style:none;cursor:pointer;padding:0.92rem 1.05rem;display:flex;align-items:center;justify-content:space-between;gap:0.75rem;color:#F6F0E4}",
      "details.qpt-drawer>summary.qpt-sum::-webkit-details-marker{display:none}",
      "details.qpt-drawer>summary.qpt-sum:hover{background:rgba(255,214,145,.06)}",
      ".qpt-sum-main{display:flex;flex-direction:column;gap:0.18rem;min-width:0}",
      ".qpt-sum-t{font-family:var(--font-head,serif);font-weight:700;font-size:0.97rem;color:#F5D99B;line-height:1.4}",
      ".qpt-sum-s{font-size:0.8rem;color:rgba(244,239,230,.76);line-height:1.48}",
      ".qpt-sum-arrow{flex-shrink:0;font-size:0.78rem;font-weight:700;color:#F5D99B;padding:0.24rem 0.68rem;border-radius:999px;border:1px solid rgba(245,217,155,.35);background:rgba(245,217,155,.09);white-space:nowrap}",
      "details.qpt-drawer[open]>summary.qpt-sum{border-bottom:1px solid rgba(245,217,155,.16)}",
      ".qpt-drawer-body{padding:1rem;display:flex;flex-direction:column;gap:0.9rem}",
      ".qpt-drawer-lead{margin:0;font-size:0.83rem;line-height:1.6;color:rgba(244,239,230,.82)}",

      /* 서랍 내부 밤의 서재 포스터 그리드 (첫 카드 와이드 + 2x2 대칭) */
      ".qpt-posters{display:grid;grid-template-columns:1fr;gap:0.75rem}",
      "@media (min-width:620px){.qpt-posters{grid-template-columns:repeat(2,minmax(0,1fr))}.qpt-posters>.qpt-poster:first-child{grid-column:1/-1}}",
      ".qpt-poster{position:relative;border-radius:14px;overflow:hidden;border:1px solid rgba(235,193,112,.22);background:#121722;padding:1rem;display:flex;flex-direction:column;gap:0.62rem;min-height:168px;isolation:isolate;transition:transform .2s,border-color .2s}",
      ".qpt-poster:hover{border-color:rgba(245,217,155,.55)}",
      ".qpt-poster.picked{border-color:#EBC170;box-shadow:0 0 0 1px #EBC170 inset}",
      ".qpt-poster-bg{position:absolute;inset:0;z-index:-2;background-size:cover;background-position:center;opacity:.32;filter:sepia(.22) contrast(1.06);transition:transform .5s ease}",
      ".qpt-poster:hover .qpt-poster-bg{transform:scale(1.03)}",
      ".qpt-poster::after{content:'';position:absolute;inset:0;z-index:-1;background:radial-gradient(80% 80% at 88% 15%,rgba(245,190,98,.20),transparent 58%),linear-gradient(180deg,rgba(11,15,24,.62) 0%,rgba(12,15,22,.90) 65%,rgba(12,14,20,.96) 100%)}",
      ".qpt-p-top{display:flex;align-items:center;justify-content:space-between;gap:0.5rem;flex-wrap:wrap}",
      ".qpt-p-era{font-size:0.73rem;font-weight:700;color:#F0CA80;letter-spacing:.02em}",
      ".qpt-p-match{font-size:0.69rem;font-weight:700;padding:0.1rem 0.48rem;border-radius:999px;background:rgba(235,193,112,.18);color:#F7DFA8;border:1px solid rgba(235,193,112,.35)}",
      ".qpt-p-mid{display:flex;align-items:center;gap:0.65rem;margin-top:0.1rem}",
      ".qpt-p-seal{width:40px;height:40px;flex-shrink:0}",
      ".qpt-p-seal svg{width:100%;height:100%;display:block}",
      ".qpt-p-name{font-family:var(--font-head,serif);font-weight:700;font-size:1.08rem;color:#FAF5EC;line-height:1.3}",
      ".qpt-p-role{font-size:0.78rem;color:rgba(244,239,230,.75);line-height:1.4}",
      ".qpt-p-hook{margin:0;font-size:0.85rem;line-height:1.58;color:rgba(250,245,236,.92)}",
      ".qpt-p-acts{display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-top:auto;padding-top:0.25rem;flex-wrap:wrap}",
      ".qpt-enter{display:inline-flex;align-items:center;gap:0.35rem;min-height:34px;padding:0.32rem 0.85rem;border-radius:999px;border:1px solid rgba(245,217,155,.5);background:rgba(245,217,155,.14);color:#FBE6B7;font-size:0.8rem;font-weight:700;cursor:pointer}",
      ".qpt-enter:hover{background:rgba(245,217,155,.24)}",
      ".qpt-add{display:inline-flex;align-items:center;min-height:32px;padding:0.25rem 0.72rem;border-radius:999px;border:1px solid rgba(244,239,230,.28);background:rgba(15,20,30,.55);color:rgba(244,239,230,.88);font-size:0.76rem;font-weight:600;cursor:pointer}",
      ".qpt-add[aria-pressed='true']{border-color:#EBC170;background:rgba(235,193,112,.22);color:#FFE7B3;font-weight:700}",

      /* 몰입형 서재 극장 스테이지 (모달 & ?pack= 인라인 공용) */
      "dialog.qpt-dialog{width:min(640px,calc(100vw - 20px));max-width:100%;max-height:92dvh;margin:auto;padding:0;border:1px solid rgba(235,193,112,.32);border-radius:20px;background:#0C101A;color:#F6F1E7;overflow:hidden;box-shadow:0 26px 70px rgba(0,0,0,.72)}",
      "dialog.qpt-dialog::backdrop{background:rgba(5,8,14,.78);-webkit-backdrop-filter:blur(5px);backdrop-filter:blur(5px)}",
      "@media (max-width:520px){dialog.qpt-dialog{width:100vw;max-height:95dvh;margin:auto 0 0;border-radius:20px 20px 0 0;border-bottom:0}}",

      ".qpt-stage{position:relative;border-radius:18px;overflow:hidden;background:#0C111C;color:#F6F1E7;border:1px solid rgba(235,193,112,.28);isolation:isolate;display:flex;flex-direction:column;min-height:410px;box-shadow:0 18px 42px -20px rgba(7,10,18,.65)}",
      "dialog.qpt-dialog .qpt-stage{border:0;border-radius:0;max-height:92dvh;overflow-y:auto}",
      "@media (max-width:520px){dialog.qpt-dialog .qpt-stage{max-height:95dvh}}",
      ".qpt-stage-art{position:absolute;inset:0;z-index:-3;background-size:cover;background-position:center;opacity:.27;filter:sepia(.25) contrast(1.08)}",
      ".qpt-stage-vignette{position:absolute;inset:0;z-index:-2;background:radial-gradient(65% 55% at 78% 84%,rgba(238,175,78,.18),transparent 65%),radial-gradient(90% 75% at 50% 18%,rgba(20,28,46,.52),rgba(10,13,21,.94) 72%,rgba(9,11,18,.98) 100%);pointer-events:none}",
      ".qpt-stage-grain{position:absolute;inset:0;z-index:-1;opacity:.08;pointer-events:none;background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='g'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23g)'/></svg>\")}",
      ".qpt-canvas{position:absolute;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none}",
      ".qpt-candle-glow{position:absolute;right:22px;bottom:18px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,rgba(255,196,102,.22) 0%,rgba(255,172,68,.06) 52%,transparent 74%);z-index:-1;pointer-events:none;animation:qptPulse 4.2s ease-in-out infinite}",
      "@keyframes qptPulse{0%,100%{transform:scale(1);opacity:.82}50%{transform:scale(1.12);opacity:1}}",

      /* 상단 툴바 & 5컷 진행 바 */
      ".qpt-topbar{display:flex;align-items:center;justify-content:space-between;gap:0.5rem;padding:0.85rem 1rem 0.55rem;flex-wrap:wrap}",
      ".qpt-place{font-size:0.75rem;font-weight:700;color:#F0CA80;letter-spacing:.02em}",
      ".qpt-ttools{display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap}",
      ".qpt-tbtn{min-height:30px;padding:0.2rem 0.65rem;border-radius:999px;border:1px solid rgba(246,241,231,.24);background:rgba(15,20,30,.6);color:#F4EFE6;font-size:0.74rem;font-weight:600;cursor:pointer;white-space:nowrap}",
      ".qpt-tbtn[aria-pressed='true']{border-color:#EBC170;background:rgba(235,193,112,.2);color:#FFE7B3}",
      ".qpt-bars{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;padding:0 1rem}",
      ".qpt-bar{height:3.5px;border-radius:999px;border:0;padding:0;background:rgba(246,241,231,.2);cursor:pointer;transition:background-color .25s}",
      ".qpt-bar.done{background:rgba(235,193,112,.62)}",
      ".qpt-bar.now{background:#F7D78E;box-shadow:0 0 8px rgba(247,215,142,.6)}",

      /* 인물 헤더 */
      ".qpt-person{display:flex;align-items:center;gap:0.68rem;padding:0.75rem 1.05rem 0.25rem}",
      ".qpt-person .qpt-p-seal{width:42px;height:42px}",
      ".qpt-person-t{min-width:0}",
      ".qpt-person-name{font-family:var(--font-head,serif);font-size:1.12rem;font-weight:700;color:#FBF6EE;line-height:1.3}",
      ".qpt-person-sub{font-size:0.78rem;color:rgba(244,239,230,.72);line-height:1.4}",

      /* 컷 본문 (한 화면 1~2문장 호흡 + 만년필 잉크 리빌) */
      ".qpt-cut{padding:0.9rem 1.1rem 1.1rem;display:flex;flex-direction:column;gap:0.9rem;flex:1;justify-content:center}",
      ".qpt-ink{font-family:var(--font-head,serif);font-size:1.05rem;line-height:1.78;color:#FAF5EC;margin:0;animation:qptInkIn .38s ease-out both}",
      ".qpt-ink.d2{animation-delay:.12s}",
      "@keyframes qptInkIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}",
      ".qpt-setup{font-size:0.93rem;line-height:1.72;color:rgba(250,245,236,.92);margin:0;animation:qptInkIn .34s ease-out both}",
      ".qpt-prompt-box{background:rgba(255,248,232,.06);border:1px solid rgba(235,193,112,.28);border-radius:14px;padding:0.88rem 0.95rem;display:flex;flex-direction:column;gap:0.65rem;animation:qptInkIn .38s ease-out .08s both}",
      ".qpt-prompt-q{margin:0;font-weight:700;font-size:0.92rem;line-height:1.55;color:#F7DCA0}",
      ".qpt-choices{display:flex;flex-direction:column;gap:0.5rem}",
      ".qpt-choice{text-align:left;padding:0.72rem 0.9rem;border-radius:11px;border:1px solid rgba(246,241,231,.25);background:rgba(16,22,34,.78);color:#FAF5EC;font-size:0.88rem;line-height:1.52;cursor:pointer;transition:border-color .18s,background-color .18s,transform .12s}",
      ".qpt-choice:hover{border-color:#EBC170;background:rgba(235,193,112,.15)}",
      ".qpt-choice:active{transform:scale(.99)}",
      ".qpt-choice.sel{border-color:#F5D99B;background:rgba(235,193,112,.22);color:#FFF5DF;font-weight:700}",

      /* 3컷 양피지 육성 대사 카드 */
      ".qpt-bridge{margin:0;font-size:0.88rem;line-height:1.65;color:#EED39A;animation:qptInkIn .32s ease-out both}",
      ".qpt-voice{background:linear-gradient(165deg,#F7F0E2 0%,#EDE1C9 100%);color:#231B12;border-radius:14px;padding:1rem 1.05rem;border:1px solid #D7C299;box-shadow:0 12px 26px -16px rgba(0,0,0,.6);display:flex;flex-direction:column;gap:0.48rem;animation:qptInkIn .42s ease-out .08s both}",
      ".qpt-voice-q{margin:0;font-family:var(--font-head,serif);font-size:0.97rem;line-height:1.74;font-weight:600;color:#1F170E}",
      ".qpt-voice-cite{margin:0;font-size:0.75rem;color:#66553E;border-top:1px dashed rgba(90,70,40,.25);padding-top:0.38rem}",

      /* 5컷 별자리 & 양피지 두 장의 카드 */
      ".qpt-twin{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.65rem;animation:qptInkIn .36s ease-out both}",
      "@media (max-width:560px){.qpt-twin{grid-template-columns:1fr}}",
      ".qpt-leaf{border-radius:13px;padding:0.82rem 0.9rem;display:flex;flex-direction:column;gap:0.3rem;min-width:0}",
      ".qpt-leaf.star{background:rgba(19,30,49,.88);border:1px solid rgba(142,184,235,.34);color:#EAF2FC}",
      ".qpt-leaf.parch{background:linear-gradient(165deg,#F6EFE0 0%,#ECE0C8 100%);border:1px solid #D5C097;color:#241B11}",
      ".qpt-leaf-k{font-size:0.73rem;font-weight:700;letter-spacing:.02em}",
      ".qpt-leaf.star .qpt-leaf-k{color:#9CC5F4}",
      ".qpt-leaf.parch .qpt-leaf-k{color:#7A5315}",
      ".qpt-leaf-q{margin:0;font-size:0.85rem;line-height:1.58}",
      ".qpt-linger{margin:0.15rem 0 0;padding:0.78rem 0.92rem;border-radius:12px;background:rgba(245,217,155,.09);border-left:3px solid #EBC170;font-family:var(--font-head,serif);font-size:0.94rem;line-height:1.68;color:#FBF5E8;animation:qptInkIn .42s ease-out .12s both}",

      /* 하단 내비게이션 */
      ".qpt-nav{display:flex;align-items:center;justify-content:space-between;gap:0.55rem;padding:0.65rem 1.05rem 0.95rem;border-top:1px solid rgba(246,241,231,.1);margin-top:auto;flex-wrap:wrap}",
      ".qpt-step-no{font-size:0.75rem;color:rgba(244,239,230,.62);font-variant-numeric:tabular-nums;white-space:nowrap;flex-shrink:0}",
      ".qpt-nav-btns{display:flex;align-items:center;gap:0.42rem;flex-wrap:wrap;margin-left:auto}",
      ".qpt-prev{min-height:36px;padding:0.35rem 0.8rem;border-radius:999px;border:1px solid rgba(246,241,231,.24);background:transparent;color:rgba(246,241,231,.88);font-size:0.8rem;font-weight:600;cursor:pointer;white-space:nowrap;flex-shrink:0}",
      ".qpt-next{min-height:38px;padding:0.4rem 1.02rem;border-radius:999px;border:1px solid #EBC170;background:linear-gradient(180deg,#F2CF84,#D9AC54);color:#1E1508;font-size:0.83rem;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0}",
      ".qpt-next:hover{filter:brightness(1.05)}",
      "@media (max-width:480px){.qpt-nav{padding:0.6rem 0.88rem 0.88rem;gap:0.4rem}.qpt-nav-btns{gap:0.35rem}.qpt-prev{min-height:34px;padding:0.3rem 0.68rem;font-size:0.76rem}.qpt-next{min-height:35px;padding:0.34rem 0.86rem;font-size:0.79rem}}",
      "@media (prefers-reduced-motion:reduce){.qpt-ink,.qpt-setup,.qpt-prompt-box,.qpt-bridge,.qpt-voice,.qpt-twin,.qpt-linger,.qpt-candle-glow{animation:none!important}}"
    ].join("\n");
    document.head.appendChild(st);
  }

  function byId(id) {
    return BY_ID[id] || null;
  }

  function shouldShow(topicId, langId) {
    if (langId === "reason") return true;
    return !!(topicId && LINKED_TOPICS[topicId]);
  }

  /* ---------- 5컷 스토리 릴 HTML 렌더링 ---------- */
  function renderStageHtml(id, opts) {
    var t = byId(id);
    if (!t) return "";
    injectStyles();
    opts = opts || {};
    var en = opts.en != null ? !!opts.en : isEn();
    var tx = en ? t.en : t.ko;
    var stageKey = opts.stageKey || ("st-" + id);
    var st = getStageState(stageKey);
    var cut = Math.max(0, Math.min(4, st.cut || 0));
    var isModal = !!opts.isModal;
    var boxKey = opts.boxKey || "";
    var picked = !!opts.picked;
    var tok = "th:" + t.id;

    var barsHtml = [0, 1, 2, 3, 4].map(function (idx) {
      var cls = idx < cut ? "qpt-bar done" : (idx === cut ? "qpt-bar now" : "qpt-bar");
      return '<button type="button" class="' + cls + '" data-qpt-goto="' + idx + '" data-qpt-stage="' + esc(stageKey) + '" data-qpt-id="' + esc(id) + '" aria-label="' + esc((en ? "Scene " : "장면 ") + (idx + 1)) + '"></button>';
    }).join("");

    var bodyHtml = "";
    var nextLabel = "";

    if (cut === 0) {
      bodyHtml =
        '<p class="qpt-ink">' + esc(tx.cut1[0]) + '</p>' +
        (tx.cut1[1] ? '<p class="qpt-ink d2">' + esc(tx.cut1[1]) + '</p>' : '');
      nextLabel = en ? "Step closer to the desk →" : "책상 가까이 다가가기 →";
    } else if (cut === 1) {
      bodyHtml =
        '<p class="qpt-setup">' + esc(tx.cut2Setup) + '</p>' +
        '<div class="qpt-prompt-box">' +
          '<p class="qpt-prompt-q">🕯️ ' + esc(tx.cut2Prompt) + '</p>' +
          '<div class="qpt-choices">' +
            tx.choices.map(function (ch, idx) {
              return '<button type="button" class="qpt-choice' + (st.choice === idx ? " sel" : "") + '" data-qpt-choice="' + idx + '" data-qpt-stage="' + esc(stageKey) + '" data-qpt-id="' + esc(id) + '">' + esc(ch) + '</button>';
            }).join("") +
          '</div>' +
        '</div>';
      nextLabel = ""; /* 선택지를 누르면 바로 3컷으로 넘어감 */
    } else if (cut === 2) {
      var cIdx = st.choice === 1 ? 1 : 0;
      bodyHtml =
        '<p class="qpt-bridge">' + esc(tx.cut3Bridge[cIdx]) + '</p>' +
        '<div class="qpt-voice">' +
          '<p class="qpt-voice-q">' + esc(tx.cut3Quote) + '</p>' +
          '<p class="qpt-voice-cite">' + esc(tx.cut3Cite) + '</p>' +
        '</div>';
      nextLabel = en ? "Into the quiet after →" : "그날 밤 끝자락으로 →";
    } else if (cut === 3) {
      bodyHtml =
        '<p class="qpt-ink">' + esc(tx.cut4[0]) + '</p>' +
        (tx.cut4[1] ? '<p class="qpt-ink d2">' + esc(tx.cut4[1]) + '</p>' : '');
      nextLabel = en ? "Two notes left on the desk →" : "책상 위 두 장의 노트 보기 →";
    } else {
      bodyHtml =
        '<div class="qpt-twin">' +
          '<div class="qpt-leaf star">' +
            '<span class="qpt-leaf-k">🔭 ' + esc(tx.starTitle) + '</span>' +
            '<p class="qpt-leaf-q">' + esc(tx.starQ) + '</p>' +
          '</div>' +
          '<div class="qpt-leaf parch">' +
            '<span class="qpt-leaf-k">🕯️ ' + esc(tx.parchTitle) + '</span>' +
            '<p class="qpt-leaf-q">' + esc(tx.parchQ) + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="qpt-linger">“' + esc(tx.finalQ) + '”</p>';
      nextLabel = "";
    }

    return '<div class="qpt-stage" data-no-tr data-qpt-stage-wrap="' + esc(stageKey) + '" data-qpt-thinker="' + esc(id) + '" data-qpt-boxkey="' + esc(boxKey) + '">' +
      '<div class="qpt-stage-art" style="background-image:url(\'' + esc(t.bgLocal) + '\');background-position:' + esc(t.bgPos || "50% 50%") + '"></div>' +
      '<div class="qpt-stage-vignette"></div>' +
      '<div class="qpt-stage-grain"></div>' +
      '<div class="qpt-candle-glow"></div>' +
      (isModal ? '<canvas class="qpt-canvas" aria-hidden="true"></canvas>' : '') +
      '<div class="qpt-topbar">' +
        '<span class="qpt-place">' + esc(tx.era) + '</span>' +
        '<span class="qpt-ttools">' +
          '<button type="button" class="qpt-tbtn" data-qpt-sound="1" aria-pressed="' + (AUDIO.on ? "true" : "false") + '">' +
            esc(AUDIO.on ? (en ? "🔊 Night Rain On" : "🔊 밤비 소리 켜짐") : (en ? "🔇 Night Rain" : "🔇 밤비 소리")) +
          '</button>' +
          (boxKey
            ? '<button type="button" class="qpt-tbtn" data-qpb-pick="' + esc(tok) + '" data-qpb-key="' + esc(boxKey) + '" aria-pressed="' + (picked ? "true" : "false") + '">' +
                esc(picked ? (en ? "Added ✓" : "담김 ✓") : (en ? "+ Add to Card" : "+ 나눔 담기")) +
              '</button>'
            : '') +
          (isModal
            ? '<button type="button" class="qpt-tbtn" data-qpt-close="1">' + esc(en ? "✕ Close" : "✕ 닫기") + '</button>'
            : '') +
        '</span>' +
      '</div>' +
      '<div class="qpt-bars" role="group" aria-label="' + esc(en ? "Story progress" : "장면 진행") + '">' + barsHtml + '</div>' +
      '<div class="qpt-person">' +
        '<span class="qpt-p-seal">' + (SEALS[t.seal] || SEALS.augustine) + '</span>' +
        '<div class="qpt-person-t">' +
          '<div class="qpt-person-name">' + esc(tx.name) + '</div>' +
          '<div class="qpt-person-sub">' + esc(tx.role) + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="qpt-cut">' + bodyHtml + '</div>' +
      '<div class="qpt-nav">' +
        '<span class="qpt-step-no">' + (cut + 1) + ' / 5</span>' +
        '<div class="qpt-nav-btns">' +
          (cut > 0
            ? '<button type="button" class="qpt-prev" data-qpt-prev="1" data-qpt-stage="' + esc(stageKey) + '" data-qpt-id="' + esc(id) + '">' + esc(en ? "← Back" : "← 이전") + '</button>'
            : '') +
          (nextLabel
            ? '<button type="button" class="qpt-next" data-qpt-next="1" data-qpt-stage="' + esc(stageKey) + '" data-qpt-id="' + esc(id) + '">' + esc(nextLabel) + '</button>'
            : '') +
          (cut === 4
            ? '<button type="button" class="qpt-prev" data-qpt-goto="0" data-qpt-stage="' + esc(stageKey) + '" data-qpt-id="' + esc(id) + '">' + esc(en ? "↺ Replay" : "↺ 처음부터") + '</button>'
            : '') +
          (cut === 4 && isModal
            ? '<button type="button" class="qpt-next" data-qpt-close="1">' + esc(en ? "Leave the Study" : "서재 나서기") + '</button>'
            : '') +
        '</div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- 서랍 HTML (5인의 밤의 서재 초대장 포스터 그리드) ---------- */
  function posterCardHtml(t, opts) {
    var en = !!opts.en;
    var tx = en ? t.en : t.ko;
    var tok = "th:" + t.id;
    var boxKey = opts.boxKey || "";
    var picked = !!opts.picked;
    var matched = !!opts.matched;

    return '<article class="qpt-poster' + (picked ? " picked" : "") + '" data-thinker-poster="' + esc(t.id) + '">' +
      '<div class="qpt-poster-bg" style="background-image:url(\'' + esc(t.bgLocal) + '\');background-position:' + esc(t.bgPos || "50% 50%") + '"></div>' +
      '<div class="qpt-p-top">' +
        '<span class="qpt-p-era">' + esc(tx.era) + '</span>' +
        (matched ? '<span class="qpt-p-match">' + esc(en ? "Matched Scene" : "이 질문의 밤") + '</span>' : '') +
      '</div>' +
      '<div class="qpt-p-mid">' +
        '<span class="qpt-p-seal">' + (SEALS[t.seal] || SEALS.augustine) + '</span>' +
        '<div>' +
          '<div class="qpt-p-name">' + esc(tx.name) + '</div>' +
          '<div class="qpt-p-role">' + esc(tx.role) + '</div>' +
        '</div>' +
      '</div>' +
      '<p class="qpt-p-hook">' + esc(tx.hook) + '</p>' +
      '<div class="qpt-p-acts">' +
        '<button type="button" class="qpt-enter" data-qpt-open="' + esc(t.id) + '" data-qpt-box="' + esc(boxKey) + '">' +
          esc(en ? "🕯️ Enter the Night Study" : "🕯️ 밤의 서재 들어가기") +
        '</button>' +
        (boxKey
          ? '<button type="button" class="qpt-add" data-qpb-pick="' + esc(tok) + '" data-qpb-key="' + esc(boxKey) + '" aria-pressed="' + (picked ? "true" : "false") + '">' +
              esc(picked ? (en ? "Added ✓" : "담김 ✓") : (en ? "+ Add" : "+ 담기")) +
            '</button>'
          : '') +
      '</div>' +
    '</article>';
  }

  function drawerHtml(opts) {
    opts = opts || {};
    injectStyles();
    var en = !!opts.en;
    var topicId = opts.topicId || "";
    var boxKey = opts.boxKey || "";
    var pickedList = Array.isArray(opts.picked) ? opts.picked : [];

    var ordered = [];
    THINKERS.forEach(function (t) {
      if (topicId && (t.topics || []).indexOf(topicId) >= 0) ordered.push({ t: t, matched: true });
    });
    THINKERS.forEach(function (t) {
      if (!topicId || (t.topics || []).indexOf(topicId) < 0) ordered.push({ t: t, matched: false });
    });

    var pickedInDrawer = THINKERS.filter(function (t) { return pickedList.indexOf("th:" + t.id) >= 0; }).length;
    var arrowLabel = opts.open
      ? (en ? "Fold ▴" : "접기 ▴")
      : (pickedInDrawer > 0
          ? (en ? "Added " + pickedInDrawer + " · Enter ▾" : "담김 " + pickedInDrawer + " · 열기 ▾")
          : (en ? "Open 5 Scenes ▾" : "서재 5곳 열기 ▾"));

    return '<details class="qpt-drawer" data-no-tr data-qpb-thinkers="' + esc(boxKey) + '"' + (opts.open ? " open" : "") + '>' +
      '<summary class="qpt-sum">' +
        '<span class="qpt-sum-main">' +
          '<span class="qpt-sum-t">' + esc(en ? "🧭 Open Thinkers Across Centuries Who Shared This Question (5)" : "🧭 천 년 전 지성들의 같은 고민 열기 (5편)") + '</span>' +
          '<span class="qpt-sum-s">' + esc(en
            ? "Step into five candlelit studies—tap through 5 short scenes and choose how you would have answered"
            : "촛불 켜진 다섯 서재의 밤 · 한 번에 두 줄씩 넘기며 직접 골라 보는 5컷 이야기") + '</span>' +
        '</span>' +
        '<span class="qpt-sum-arrow">' + esc(arrowLabel) + '</span>' +
      '</summary>' +
      '<div class="qpt-drawer-body">' +
        '<p class="qpt-drawer-lead">' + esc(en
          ? "No textbook summaries or forced answers—enter any study to hear the night’s conversation, or tap ‘+ Add’ to send an interactive study card in your share link."
          : "딱딱한 요약문 대신 그날 밤 책상 옆자리에 앉아 대화를 듣듯 펼쳐집니다. ‘+ 담기’를 누르면 학생에게 가는 나눔 초대장에도 이 5컷 서재 극장이 그대로 담깁니다.") + '</p>' +
        '<div class="qpt-posters">' +
          ordered.map(function (entry) {
            return posterCardHtml(entry.t, {
              en: en,
              boxKey: boxKey,
              picked: pickedList.indexOf("th:" + entry.t.id) >= 0,
              matched: entry.matched
            });
          }).join("") +
        '</div>' +
      '</div>' +
    '</details>';
  }

  /* '?pack=' 나눔 초대장 내부 인라인 5컷 서재 극장 */
  function packCardHtml(id, opts) {
    var t = byId(id);
    if (!t) return "";
    opts = opts || {};
    return renderStageHtml(id, {
      en: opts.en != null ? !!opts.en : isEn(),
      stageKey: opts.stageKey || ("pack-" + id),
      isModal: false,
      boxKey: ""
    });
  }

  /* ---------- 모달 열기 / 닫기 / 스테이지 부분 갱신 ---------- */
  function ensureDialog() {
    var dlg = document.getElementById("qptDialog");
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "qptDialog";
      dlg.className = "qpt-dialog";
      dlg.setAttribute("data-no-tr", "");
      dlg.addEventListener("close", function () {
        stopCandleCanvas();
        stopAmbientSound();
        MODAL_STATE.openId = "";
      });
      dlg.addEventListener("click", function (e) {
        if (e.target === dlg) dlg.close();
      });
      document.body.appendChild(dlg);
    }
    return dlg;
  }

  function isPickedInBox(boxKey, tok) {
    if (!boxKey || !window.QPBridge || !window.QPBridge._peekPicked) return false;
    return window.QPBridge._peekPicked(boxKey, tok);
  }

  function openStudyModal(id, boxKey) {
    var t = byId(id);
    if (!t) return;
    injectStyles();
    MODAL_STATE.openId = id;
    MODAL_STATE.boxKey = boxKey || "";
    var stageKey = "modal-" + id;
    STAGE_STATE[stageKey] = { cut: 0, choice: -1 };
    var dlg = ensureDialog();
    dlg.innerHTML = renderStageHtml(id, {
      en: isEn(),
      stageKey: stageKey,
      isModal: true,
      boxKey: MODAL_STATE.boxKey,
      picked: isPickedInBox(MODAL_STATE.boxKey, "th:" + id)
    });
    if (!dlg.open) {
      try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); }
    }
    startCandleCanvas(dlg.querySelector("canvas.qpt-canvas"));
  }

  function refreshStageInPlace(stageKey, id) {
    var wrap = document.querySelector('[data-qpt-stage-wrap="' + stageKey + '"]');
    if (!wrap) return;
    var isModal = !!wrap.closest("dialog.qpt-dialog");
    var boxKey = wrap.getAttribute("data-qpt-boxkey") || "";
    var nextHtml = renderStageHtml(id, {
      en: isEn(),
      stageKey: stageKey,
      isModal: isModal,
      boxKey: boxKey,
      picked: isPickedInBox(boxKey, "th:" + id)
    });
    var tmp = document.createElement("div");
    tmp.innerHTML = nextHtml;
    var fresh = tmp.firstElementChild;
    if (!fresh) return;
    wrap.replaceWith(fresh);
    if (isModal) startCandleCanvas(fresh.querySelector("canvas.qpt-canvas"));
  }

  function bindEvents() {
    if (window.__qptBound) return;
    window.__qptBound = true;

    document.addEventListener("click", function (e) {
      var openBtn = e.target.closest("[data-qpt-open]");
      if (openBtn) {
        openStudyModal(openBtn.getAttribute("data-qpt-open"), openBtn.getAttribute("data-qpt-box") || "");
        return;
      }

      var closeBtn = e.target.closest("[data-qpt-close]");
      if (closeBtn) {
        var dlg = document.getElementById("qptDialog");
        if (dlg && dlg.open) dlg.close();
        return;
      }

      var soundBtn = e.target.closest("[data-qpt-sound]");
      if (soundBtn) {
        toggleAmbientSound();
        return;
      }

      var chBtn = e.target.closest("[data-qpt-choice]");
      if (chBtn) {
        var sk = chBtn.getAttribute("data-qpt-stage");
        var tid = chBtn.getAttribute("data-qpt-id");
        var st = getStageState(sk);
        st.choice = +chBtn.getAttribute("data-qpt-choice") || 0;
        st.cut = 2;
        playSoftPenTick();
        refreshStageInPlace(sk, tid);
        return;
      }

      var nxBtn = e.target.closest("[data-qpt-next]");
      if (nxBtn) {
        var sk2 = nxBtn.getAttribute("data-qpt-stage");
        var tid2 = nxBtn.getAttribute("data-qpt-id");
        var st2 = getStageState(sk2);
        st2.cut = Math.min(4, (st2.cut || 0) + 1);
        playSoftPenTick();
        refreshStageInPlace(sk2, tid2);
        return;
      }

      var pvBtn = e.target.closest("[data-qpt-prev]");
      if (pvBtn) {
        var sk3 = pvBtn.getAttribute("data-qpt-stage");
        var tid3 = pvBtn.getAttribute("data-qpt-id");
        var st3 = getStageState(sk3);
        st3.cut = Math.max(0, (st3.cut || 0) - 1);
        playSoftPenTick();
        refreshStageInPlace(sk3, tid3);
        return;
      }

      var goBtn = e.target.closest("[data-qpt-goto]");
      if (goBtn) {
        var sk4 = goBtn.getAttribute("data-qpt-stage");
        var tid4 = goBtn.getAttribute("data-qpt-id");
        var targetCut = +goBtn.getAttribute("data-qpt-goto") || 0;
        var st4 = getStageState(sk4);
        st4.cut = Math.max(0, Math.min(4, targetCut));
        playSoftPenTick();
        refreshStageInPlace(sk4, tid4);
      }
    });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden && AUDIO.on) stopAmbientSound();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindEvents);
  } else {
    bindEvents();
  }

  /* 모달 안에서 '+ 나눔 담기'를 눌렀을 때 모달 버튼 상태도 즉시 맞춰 줌 */
  function syncModalPicked() {
    if (!MODAL_STATE.openId) return;
    var dlg = document.getElementById("qptDialog");
    if (!dlg || !dlg.open) return;
    var btn = dlg.querySelector("[data-qpb-pick]");
    if (!btn) return;
    var on = isPickedInBox(MODAL_STATE.boxKey, "th:" + MODAL_STATE.openId);
    var en = isEn();
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.textContent = on ? (en ? "Added ✓" : "담김 ✓") : (en ? "+ Add to Card" : "+ 나눔 담기");
  }

  window.QPThinkers = {
    list: THINKERS,
    byId: byId,
    shouldShow: shouldShow,
    drawerHtml: drawerHtml,
    packCardHtml: packCardHtml,
    openStudyModal: openStudyModal,
    syncModalPicked: syncModalPicked,
    injectStyles: injectStyles
  };
})();
