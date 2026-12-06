/* 그림과 질문 노트 영어판 · '다음 주에 다시 꺼내기' 사전 (next-week-en.js)
   next-week.html이 주소에 ?lang=en 이 있을 때만 qp-content-en.js · qp-landing-en.js 다음에 불러옵니다. 한국어 화면에는 아무 영향이 없어요.
   2026-12-06(정기 작업)에 만들었어요.
   - 화면에 보이는 한국어 글을 통째로 찾아 영어로 바꿔요(qp-content-en.js · qp-landing-en.js의 사전과 같은 방식).
     next-week.html의 한국어 글을 고치면 여기 사전도 같이 고쳐야 그 줄이 영어로 나와요.
   - 낱말을 보는 일(위험 신호 · 비슷한 연습 장면 · 거울 · 바쁜 형편)은 window.QP_NW_EN이 영어 글에서도 하게 해요.
     위험 신호 낱말과 안내 글은 qp-content-en.js의 QP_EN.risk를 그대로 써요(한국 전화번호 대신 '사는 곳의 번호').
   - 영어에는 반말·존댓말 구분이 없어서, 아이에게 하는 말과 어른에게 하는 말이 비슷하게 옮겨진 곳이 있어요. */
(function () {
  var T = QP_EN.T;
  var MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  function md(m, d) { return (MON[Number(m) - 1] || m) + " " + Number(d); }
  function reEsc(x) { return String(x).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  /* 거울의 예문에서 'your'를 붙이면 자연스러운 낱말(친구 → your friend) */
  var YOUR = {};
  ("friend friends mom mother dad father parents grandma grandmother grandpa grandfather sister brother family uncle aunt cousin " +
   "dog cat pet puppy kitten hamster school class classmate classmates exams exam grades job work").split(" ").forEach(function (w) { YOUR[w] = 1; });
  /* 따옴표 안 말이 문장부호 없이 끝나면 마침표를 붙여요(뒤 문장과 붙어 읽히지 않게) */
  function stop(x) { x = String(x || ""); return /[.?!…]["”’']?$/.test(x) ? x : x + "."; }

  Object.assign(QP_EN.ui, {
    /* 머리줄 · 바닥글 */
    "다음 주에 다시 꺼내기 · 그림과 질문 노트": "Bring It Up Again Next Week · Art & Question Notes",
    "다음 주에 다시 꺼내기": "Bring It Up Again Next Week",
    "그 자리에서 다 답하지 않아도 돼요. 약속하는 한 문장과 5분 준비면, 다음 주일에 다시 꺼낼 수 있어요.": "You don't have to answer everything on the spot. With one sentence that makes a promise and five minutes of prep, you can bring it up again next Sunday.",
    "위험해 보일 때 연락할 곳": "Who to contact if someone seems to be in danger",
    "이 순서는 어디서 왔나요?": "Where do these steps come from?",
    "다음 시간에 답해도 되지만, 꼭 돌아온다": "You can answer next time, but always come back to it",
    "성교육 교사들은 익명 질문 상자를 쓰고, 시간이 필요하면 다음 시간으로 미루되 꼭 다시 답하라고 배웁니다. 질문을 네 갈래로 읽는 것도 거기서 빌려 왔어요.": "Sex-education teachers use an anonymous question box. They're taught that if they need time, they can wait until the next class, but they must come back and answer. Reading questions as four types is borrowed from there, too.",
    "\"선생님도 ~이면 좋겠어\"": "\"I wish …, too\"",
    "중병 환자와 대화하는 의료진이 배우는 'I wish' 문장입니다. 바라는 쪽에 함께 서면서도 모르는 것을 아는 척하지 않는 말이에요.": "This is the 'I wish' statement that clinicians learn for talking with seriously ill patients. It lets you stand with what the other person hopes for, without pretending to know what you don't.",
    "거울이 한 가지만 보는 까닭": "Why the mirror looks at only one thing",
    "학생 말을 받아 주는 행동 하나만 짚어 주었더니 자원봉사 강사들의 그 행동이 13% 늘었다는 스탠퍼드 연구를 따랐어요.": "We followed a Stanford study: when volunteer tutors got feedback on just one behavior, picking up on what students said, they did it 13% more.",
    "교사 모임 10분": "10 minutes at a teachers' meeting",
    "평신도 돌봄 사역인 스데반 사역은 훈련 뒤에도 동료 감독 모임을 이어 가고, 미국 항공 안전 보고 시스템은 실수를 탓하지 않고 모아 모두의 배움으로 돌립니다. 그 둘을 작게 옮겼어요.": "Stephen Ministries, a lay caregiving ministry, keeps peer supervision groups going even after training. The U.S. Aviation Safety Reporting System collects mistakes without blame and turns them into lessons for everyone. We borrowed both, on a small scale.",
    "여기 적은 내용은 이 기기(브라우저)에만 저장되고 어디로도 보내지 않습니다. 이 화면은 AI를 쓰지 않습니다.": "What you write here is saved only on this device (browser) and is never sent anywhere. This page doesn't use AI.",
    "그림과 질문 노트 첫 화면으로": "Back to the Art & Question Notes home page",

    /* 위험 신호 */
    "학대가 의심될 때": "If you suspect abuse",
    "자해나 자살이 걱정될 때": "If you're worried about self-harm or suicide",
    "이단·사이비가 의심될 때": "If you suspect a cult or an exploitative group",
    "현실과 다른 경험을 말할 때": "If they describe experiences that don't match reality",
    "보호가 먼저입니다": "Safety comes first",
    "이 일은 다음 주로 미루지 마세요": "Don't put this off until next week",
    "혼자 해결하려 하지 마세요": "Don't try to handle this alone",

    /* 질문의 네 갈래 + 털어놓는 말 */
    "알고 싶어서 묻는 질문": "Asking to find out",
    "궁금한 것이 있어서 묻는 질문": "They're curious about something and want to know",
    "공룡은 왜 성경에 안 나와요?": "Why aren't dinosaurs in the Bible?",
    "아는 만큼 짧게 말하고, 모르는 건 \"알아보고 말해 줄게\"라고 해도 됩니다. 말하기 전에 \"너는 어떻게 생각해?\" 하고 먼저 물어 주세요.": "Say briefly what you know. For what you don't know, it's fine to say, \"I'll look into it and tell you.\" Before you answer, first ask, \"What do you think?\"",
    "\"저 괜찮아요?\" 하는 질문": "An \"Am I okay?\" question",
    "자기가 이상한 건지, 잘못한 건지 걱정하는 질문": "They're worried that something is wrong with them, or that they did something wrong",
    "기도해도 아무 느낌이 없는데, 저 믿음이 없는 거예요?": "When I pray, I don't feel anything. Does that mean I don't have faith?",
    "답보다 \"괜찮다\"는 말이 먼저 필요할 때가 많아요. 그런 마음이 드는 게 이상한 일이 아니라는 것부터 말해 주세요.": "Often they need to hear \"you're okay\" before any answer. Start by telling them it isn't strange to feel that way.",
    "\"해도 돼요?\" 하는 질문": "An \"Is it okay if I…?\" question",
    "허락이나 판단을 구하는 질문": "They're asking for permission or for your judgment",
    "명절에 큰집 가면 제사 때 절해도 돼요?": "When we go to my uncle's house for Chuseok or Lunar New Year, is it okay if I bow at the memorial rite?",
    "된다, 안 된다를 말하기 전에 어떤 상황인지, 무엇이 걱정되는지 먼저 들어요. 교회마다 답이 다를 수 있으면 교역자께 함께 여쭤봐요.": "Before saying yes or no, first listen: what's the situation, and what are they worried about? If the answer may differ from church to church, ask a minister together.",
    "반응을 떠보는 질문": "Testing your reaction",
    "선생님이 어떻게 반응하는지 보려는 질문": "They want to see how you'll react",
    "성경은 다 지어낸 얘기라던데요?": "People say the Bible is all made-up stories?",
    "놀라거나 화내지 않는 것이 첫 대답이에요. 이런 말도 받아 주는 어른이라는 걸 알면, 다음에는 진짜 궁금한 것을 꺼낼 수도 있어요.": "Not being shocked or angry is your first answer. Once they know you're an adult who can take even this, they may bring up what they really want to know next time.",
    "질문이 아니라 털어놓는 말": "Not a question, but opening up",
    "\"가기 싫어요\", \"재미없어요\"처럼 마음이나 형편을 말한 경우": "When they talk about how they feel or what's going on, like \"I don't want to go\" or \"It's boring\"",
    "공부해야 돼서 교회 가기 싫어요.": "I have to study, so I don't want to go to church.",
    "설득보다 관계가 먼저예요. 형편부터 알아주고(\"요즘 공부 때문에 많이 바쁘구나\"), 오든 안 오든 선생님은 그대로라는 걸 알려 주세요. '재미없다'는 말은 교회가 돌아볼 이야기로 고맙게 들어요. 초대는 부담 없는 작은 것 하나만 건네요.": "The relationship comes before persuading. First acknowledge what's going on (\"You've been really busy with school lately\"), and let them know you'll be the same whether they come or not. Take \"it's boring\" gratefully, as something for the church to reflect on. Offer just one small invitation, with no pressure.",
    "기운이 없어 보이거나, 특정 사람을 피하거나, 갑자기 달라졌다면 조심스럽게 조금 더 물어봐요.": "If they seem low on energy, avoid a particular person, or have suddenly changed, gently ask a little more.",
    "연락은 보호자가 아는 자리에서 하고, 둘만 연락하거나 만나는 일은 피해요.": "Stay in touch in ways their parents or guardians know about, and avoid contacting or meeting them one-on-one.",
    "잘 모르겠어요": "I'm not sure",
    "어떤 마음으로 물었는지 아직 모르겠어요": "I don't know yet what was behind the question",
    "괜찮아요. 다음 주에는 \"그때 어떤 마음으로 물어봤어?\" 하고 묻는 데서 시작하면 됩니다.": "That's okay. Next week, you can start by asking, \"What made you ask that?\"",

    /* 처음 채워 주는 문장(꺼낼 말): 문장마다 옮겨 두면 엔진이 이어 붙여요 */
    "지난주에 네가 물어본 거, 선생님이 계속 생각해 봤어.": "I've kept thinking about what you asked last week.",
    "지난주에 물어보신 거, 계속 생각해 봤어요.": "I've kept thinking about what you asked last week.",
    "지난주에 네가 한 이야기, 선생님이 계속 생각났어.": "I kept thinking about what you told me last week.",
    "지난주에 해 주신 이야기, 계속 생각났어요.": "I kept thinking about what you told me last week.",
    "요즘은 좀 어때?": "How are you doing these days?",
    "요즘은 좀 어떠세요?": "How have you been lately?",
    "요즘 많이 바쁘지?": "You've been really busy lately, huh?",
    "요즘 많이 바쁘시죠?": "You've been really busy lately, haven't you?",
    "교회에 오고 안 오고를 떠나서, 선생님은 네가 어떻게 지내는지 궁금했어.": "Whether you come to church or not, I've been wondering how you're doing.",
    "교회에 나오고 안 나오고를 떠나서, 어떻게 지내시는지 궁금했어요.": "Whether or not you come to church, I've been wondering how you're doing.",
    "선생님이 알아본 거 이야기해 줄게.": "I'll tell you what I found out.",
    "그 전에, 너는 어떻게 생각해?": "But first, what do you think?",
    "제가 알아본 걸 말씀드릴게요.": "Let me share what I found out.",
    "그 전에, 어떻게 생각하세요?": "But first, what do you think?",
    "그런 마음이 드는 건 이상한 게 아니야.": "It isn't strange to feel that way.",
    "그런 고민 하는 사람, 생각보다 많아.": "Lots of people worry about that, more than you'd think.",
    "그런 마음이 드는 건 이상한 게 아니에요.": "It isn't strange to feel that way.",
    "그런 고민 하는 분들, 생각보다 많아요.": "Many people struggle with that, more than you'd think.",
    "그 일 때문에 마음이 많이 쓰였구나.": "That's been on your mind a lot, huh?",
    "어떤 상황인지 조금 더 얘기해 줄래?": "Can you tell me a little more about what's going on?",
    "그 일로 마음이 많이 쓰이셨겠어요.": "That must have been weighing on you.",
    "어떤 상황인지 조금 더 들려주실래요?": "Could you tell me a little more about the situation?",
    "솔직하게 말해 줘서 고마웠어.": "I was glad you were honest with me.",
    "그런 얘기는 어디서 들었어?": "Where did you hear that?",
    "솔직하게 말해 주셔서 고마웠어요.": "Thank you for being honest with me.",
    "그런 이야기는 어디서 들으셨어요?": "Where did you hear that?",
    "그때 어떤 마음으로 물어봤는지 궁금했어.": "I've been wondering what made you ask that.",
    "그때 어떤 마음으로 물어보셨는지 궁금했어요.": "I've been wondering what made you ask that.",

    /* 나이 */
    "유아·유치부": "Preschool & kindergarten",
    "초등 저학년": "Lower elementary",
    "초등 고학년": "Upper elementary",
    "중학생": "Middle school",
    "고등학생": "High school",
    "청년·어른": "Young adults & adults",

    /* 주일, 그 자리에서는 이 한 문장 */
    "좋은 질문이에요. 제가 제대로 생각해 보고 다음 주에 꼭 다시 이야기 나눠요.": "That's a good question. Let me give it some proper thought, and let's be sure to talk it over again next week.",
    "\"좋은 질문이다. 선생님이 제대로 생각해 보고 다음 주에 꼭 다시 얘기하자.\"": "\"That's a good question. Let me think it through properly, and let's be sure to talk about it again next week.\"",
    "\"좋은 질문이에요. 제가 제대로 생각해 보고 다음 주에 꼭 다시 이야기 나눠요.\"": "\"That's a good question. Let me give it some proper thought, and let's be sure to talk it over again next week.\"",

    /* 다녀와서 */
    "아이가 더 이야기했어요": "The child said more",
    "그 순간을 한 줄로 남겨 두세요. 교사 모임에서 나누면 다른 선생님에게도 힘이 돼요.": "Write that moment down in one line. If you share it at a teachers' meeting, it encourages other teachers, too.",
    "예: 아이가 \"콩이는요…\" 하고 이야기를 꺼냈다.": "e.g., The child started telling me, \"Kongi used to…\"",
    "조용히 듣기만 했어요": "They just listened quietly",
    "실패가 아니에요. 이 질문은 '열어 둔 문'으로 남겨 둘게요. 아이가 나중에 먼저 꺼낼 수도 있어요. \"그 얘기 또 하고 싶으면 언제든 말해\" 한마디만 남겨 두세요.": "That's not a failure. We'll keep this question as an 'open door.' The child may bring it up on their own later. Just leave them with one line: \"If you ever want to talk about it again, just tell me.\"",
    "예: 고개만 끄덕였지만 끝까지 들었다.": "e.g., They only nodded, but listened all the way through.",
    "아직 못 꺼냈어요": "I haven't brought it up yet",
    "괜찮아요. 다음 주일로 옮겨 둘게요.": "That's okay. We'll move it to next Sunday.",
    "예: 예배 뒤에 시간이 없었다.": "e.g., There was no time after the service.",
    "아이를 만나지 못했어요": "I didn't get to see the child",
    "다음 주일로 옮겨 둘게요. 일주일이 더 지나도 \"그때 네 질문 계속 생각했어\"는 여전히 힘 있는 말이에요.": "We'll move it to next Sunday. Even a week later, \"I kept thinking about your question\" still means a lot.",
    "아이가 나중에 먼저 꺼냈어요": "Later, the child brought it up on their own",
    "기다려 준 시간이 헛되지 않았네요. 그 순간을 한 줄로 남겨 두세요.": "Your waiting wasn't wasted. Write that moment down in one line.",
    "예: 3주 뒤에 아이가 먼저 콩이 이야기를 했다.": "e.g., Three weeks later, the child brought up Kongi on their own.",
    "한 번 더 꺼내 볼래요": "I'd like to try bringing it up once more",
    "다음 주일로 다시 준비해 둘게요. 첫 문장을 조금 바꿔 봐도 좋아요.": "We'll set it up again for next Sunday. You might try changing your first sentence a little.",
    "편했어요": "I felt at ease",
    "조금 떨렸어요": "I was a little nervous",
    "많이 당황했어요": "I was really flustered",
    "준비됨": "Ready",
    "다음 주일로 옮김": "Moved to next Sunday",
    "열어 둔 문": "Open door",
    "나중에 열렸어요": "Opened up later",

    /* 칸 이름 */
    "알아주고 싶은 형편": "What they're going through (to acknowledge)",
    "교회가 돌아볼 점": "What the church could reflect on",
    "아직 모르는 것": "What you don't know yet",
    "확실하게 말할 수 있는 것": "What you can say for sure",
    "교회마다 생각이 갈리는 것": "Where churches see it differently",

    /* 단계 머리 */
    "← 처음으로": "← Back to start",
    "← 이전": "← Back",
    "처음으로": "Back to start",
    "무슨 일이 있었나요?": "What happened?",
    "이 질문은 어떤 질문일까요?": "What kind of question is this?",
    "알아 둘 것을 정리해요": "Sort out what you need to know",
    "다음 주일에 꺼낼 첫 문장": "Your first sentence for next Sunday",
    "아이가 한 말": "What the child said",
    "상대가 한 말": "What they said",
    "다음": "Next",

    /* 비슷한 연습 장면 */
    "비슷한 연습 장면이 있어요": "There's a similar practice scene",
    "더 보기 · 함께 붙드는 것과 여러 이해": "More · What we hold together, and different views",
    "어느 입장이든 함께 붙드는 것": "What every position holds together",
    "붙들 한 문장": "One sentence to hold on to",
    "이 문장 넣기": "Add this sentence",
    "장면 연습하기": "Practice the scene",

    /* 모를 때 쓸 수 있는 말 */
    "모를 때 쓸 수 있는 말": "Words you can use when you don't know",
    "\"저도 ○○이면 좋겠어요.\"": "\"I wish ○○, too.\"",
    "\"선생님도 ○○이면 좋겠어.\"": "\"I wish ○○, too.\"",
    "예: \"저도 그분을 다시 만날 수 있으면 좋겠어요.\"": "e.g., \"I wish you could see them again, too.\"",
    "예: \"선생님도 콩이를 다시 만날 수 있으면 좋겠어. 그리고 하나님은 참새 한 마리도 잊지 않으셔.\"": "e.g., \"I wish you could see Kongi again, too. And God doesn't forget even one sparrow.\"",
    "중병 환자와 대화하는 의료진이 배우는 'I wish' 문장이에요. 바라는 쪽에 함께 서면서도, 모르는 것을 아는 척하지 않는 말이에요.": "It's the 'I wish' statement that clinicians learn for talking with seriously ill patients. It lets you stand with what they hope for, without pretending to know what you don't.",

    /* 거울 */
    "거울 · 아이의 말을 받아 주었나요?": "Mirror · Did you pick up on the child's words?",
    "거울 · 상대의 말을 받아 주었나요?": "Mirror · Did you pick up on their words?",
    "아이가 쓴 낱말 하나를 그대로 넣어 보세요. 자기 말을 다시 들으면 아이는 '들었구나' 하고 느껴요.": "Try using one of the child's own words, just as they said it. Hearing their own words again, the child feels heard.",
    "상대가 쓴 낱말 하나를 그대로 넣어 보세요. 자기 말을 다시 들으면 상대는 '들었구나' 하고 느껴요.": "Try using one of their own words, just as they said it. Hearing their own words again, they feel heard.",
    "고쳐서 다시 말해 보고 '다시 말해 봤어요'를 눌러 주세요. 거울은 글자로만 비교해서 틀릴 수 있어요.": "Revise it, say it again, and tap 'I said it again.' The mirror only compares the wording, so it can be wrong.",

    /* 정리 카드 · 목록 */
    "다음 주일에 꺼낼 말": "What you'll say next Sunday",
    "꺼낸 말": "What you said",
    "이 준비를 지울까요? 지운 것은 되돌릴 수 없어요.": "Delete this prep? This can't be undone.",
    "지우기": "Delete",
    "취소": "Cancel",
    "다녀와서 적기": "Note how it went",
    "그 뒤로 어떻게 됐나요": "What happened after that",
    "다시 보기": "View again",
    "지난 질문": "Past question",
    "지난 이야기": "Past conversation",

    /* 첫 화면 */
    "좋은 한마디는 준비할 수 있어요": "The right words can be prepared",
    "당황한 순간에 바로 나오기는 어려워요. 그래서 그 자리에서는 약속하는 한 문장만 하고, 일주일 동안 준비해서 다음 주일에 다시 꺼내면 됩니다. 준비는 5분이면 충분해요.": "When you're caught off guard, the right words are hard to find. So in the moment, just say one sentence that makes a promise. Then prepare during the week, and bring it up again next Sunday. Five minutes is enough to prepare.",
    "당황한 순간에는 마음보다 익숙한 말이 먼저 나와요. 끝까지 듣는 것도, 아이 말을 되돌려 주는 것도, 모르는 것을 모른다고 말하는 것도 연습한 만큼 늘어요. 아이의 마음을 움직이는 대화는 하루아침에 되지 않아요.": "When you're caught off guard, familiar words come out before your heart does. Listening all the way through, repeating the child's words back, saying you don't know when you don't: each of these grows with practice. Conversations that move a child's heart don't happen overnight.",
    "그래서 이 노트는 한 주에 한 번, 작게 연습하도록 만들었어요.": "So these notes are made for a small practice once a week.",
    "주일, 그 자리에서는": "On Sunday, in the moment,",
    "약속하는 한 문장만 해요.": "just say one sentence that makes a promise.",
    "주중에 5분,": "Five minutes during the week:",
    "들은 질문을 준비하고 꺼낼 말을 소리 내어 읽어 봐요.": "prepare for the question you heard, and read what you'll say out loud.",
    "다음 주일에": "Next Sunday,",
    "다시 꺼내고, 어땠는지 한 줄 남겨요.": "bring it up again, and write one line about how it went.",
    "학생 말을 받아 주는 행동 하나만 짚어 주며 연습하게 했더니, 자원봉사 강사들의 그 행동이 13% 늘었다는 연구가 있어요.": "One study found that when volunteer tutors practiced with feedback on just one behavior, picking up on what students said, they did it 13% more.",
    "출처: 스탠퍼드 대학교 (영어 기사)": "Source: Stanford University (article)",
    "주일, 그 자리에서는 이 한 문장": "On Sunday, in the moment: this one sentence",
    "문장 복사": "Copy sentence",
    "아이에게 하는 말로 보기": "Show the version for children",
    "청년·어른에게는 이렇게": "For young adults & adults, say it like this",
    "슬픈 일이 담긴 질문이면": "If the question carries something sad,",
    "'좋은 질문'보다 마음이 먼저예요. \"많이 슬펐겠다. 선생님도 같이 생각해 볼게.\"": "care for their feelings before saying \"Good question.\" \"That must have been really sad. I'll think about it with you.\"",
    "질문이 아니라 털어놓는 말이면": "If they're opening up rather than asking,",
    "설득보다 먼저 알아주세요. \"그랬구나. 말해 줘서 고마워. 다음 주에 또 얘기하자.\"": "acknowledge it before trying to persuade. \"I see. Thanks for telling me. Let's talk again next week.\"",
    "아이가 위험해 보이면": "If the child seems to be in danger,",
    "미루지 마세요. 그 자리에서 도움을 청하세요.": "don't wait. Get help right then.",
    "연락할 곳 보기": "See who to contact",
    "약속은 꼭 지켜 주세요.": "Please keep your promise.",
    "돌아오지 않는 약속은 처음부터 대화를 닫은 것보다 아이에게 더 아플 수 있어요.": "A promise you never come back to can hurt a child more than closing the conversation in the first place.",
    "다가오는 주일에 꺼낼 질문": "Questions to bring up this coming Sunday",
    "조용히 듣기만 했던 질문들이에요. 닫힌 게 아니라 열어 둔 문이에요.": "These are questions where they just listened quietly. They're not closed; they're doors left open.",
    "열린 순간": "Moments that opened up",
    "마음을 꺼내 주었던 순간들이에요. 이 기기에만 남아요.": "Moments when they opened their heart to you. These stay only on this device.",
    "교사 모임 10분 함께 하기": "Practice together at a teachers' meeting (10 min)",
    "쓰던 준비 이어서 하기": "Continue your prep",
    "지우고 새로 시작": "Delete and start over",
    "이번 주 준비 시작하기 · 5분": "Start this week's prep · 5 min",

    /* 1단계 */
    "예: 선생님, 우리 콩이가 죽었어요. 콩이도 천국에 갔어요?": "e.g., Teacher, our dog Kongi died. Did Kongi go to heaven too?",
    "이름, 학교, 사는 곳처럼 아이를 알아볼 수 있는 말은 빼 주세요.": "Leave out anything that could identify the child, like their name, school, or where they live.",
    "누가 물었나요?": "Who asked?",
    "그때 선생님이 한 말": "What you said then",
    "(적지 않아도 돼요)": "(optional)",
    "기억나는 만큼만요. 잘 못 했어도 괜찮아요.": "Just as much as you remember. It's okay if it didn't go well.",

    /* 2단계 */
    "그 아이를 떠올리며, 가장 가까운 것을 골라 주세요. 정답은 없어요. 그 아이를 아는 사람은 선생님이니까요.": "Picture the child and choose the closest one. There's no right answer. You're the one who knows the child.",
    "그분을 떠올리며, 가장 가까운 것을 골라 주세요. 정답은 없어요. 그분을 아는 사람은 선생님이니까요.": "Picture the person and choose the closest one. There's no right answer. You're the one who knows them.",
    "질문의 종류": "Type of question",
    "이럴 때는": "In this case",
    "살펴볼 것": "Things to watch for",
    "이 질문에 슬픔이 담겨 있어요": "There's grief in this question",
    "이 이야기에 슬픔이 담겨 있어요": "There's grief in what they shared",
    "누군가를, 또는 무언가를 잃었거나 아파하고 있어요.": "They've lost someone or something, or they're hurting.",
    "슬픔이 담긴 질문은": "When a question holds grief",
    "슬픔이 담긴 이야기는": "When what they share holds grief",
    "답을 찾기 전에 마음이 먼저예요. \"많이 보고 싶구나\", \"많이 슬펐겠다\" 하고 먼저 들어 주세요.": "Their heart comes before finding an answer. Listen first, saying things like \"You really miss them\" or \"That must have been so sad.\"",
    "앞의 네 갈래는 성교육 교사들이 익명 질문 상자를 다룰 때 쓰는 구분을 신앙 질문에 맞게 빌려 왔어요. '털어놓는 말'은 질문이 아닌 말도 받아 두려고 이 노트에서 덧붙였어요.": "The first four types are borrowed from how sex-education teachers sort the questions in an anonymous question box, adapted for faith questions. 'Opening up' was added in these notes, so that words that aren't questions can be received too.",

    /* 3단계 */
    "설득할 말을 찾는 게 아니에요. 아이의 형편을 알아주고, 교회가 돌아볼 점을 적어 둬요. 비워 둔 칸이 있어도 괜찮아요.": "You're not looking for words to persuade. Acknowledge what's going on for the child, and note what the church could reflect on. It's okay to leave some boxes empty.",
    "설득할 말을 찾는 게 아니에요. 상대의 형편을 알아주고, 교회가 돌아볼 점을 적어 둬요. 비워 둔 칸이 있어도 괜찮아요.": "You're not looking for words to persuade. Acknowledge what's going on for them, and note what the church could reflect on. It's okay to leave some boxes empty.",
    "대답을 외우려는 게 아니에요. 다음 주에 선생님이 어디에 서서 말할지 정리해요. 비워 둔 칸이 있어도 괜찮아요.": "You're not memorizing an answer. You're sorting out where you'll stand when you talk next week. It's okay to leave some boxes empty.",
    "예: 주말에만 겨우 쉴 만큼 일이 많아요.": "e.g., They work so much that weekends are their only chance to rest.",
    "예: 시험 때문에 주말에도 학원에 가요.": "e.g., Because of exams, they go to tutoring classes even on weekends.",
    "예: 하나님은 네 마음을 다 아셔.": "e.g., God knows everything in your heart.",
    "아이가 쓴 말을 그대로 적어 두면, 다음 주에 되돌려 주기 좋아요.": "If you write down the child's own words, it's easier to repeat them back next week.",
    "상대가 쓴 말을 그대로 적어 두면, 다음 주에 되돌려 주기 좋아요.": "If you write down their own words, it's easier to repeat them back next week.",
    "예: 예배가 끝나고 모임이 길어서 지친대요.": "e.g., They say they're worn out because the meeting after the service runs long.",
    "예: 그리스도인들 사이에서도 생각이 여러 가지인 부분": "e.g., Points where Christians themselves hold different views",
    "따지지 말고 고맙게 받아 두세요. 교사 모임이나 교역자께 전하면 교회가 달라지는 데 보탬이 돼요.": "Don't argue; receive it with thanks. Passing it on at a teachers' meeting or to a minister helps the church change.",
    "이런 부분은 이렇게 말할 수 있어요. \"우리 교회는 이렇게 가르쳐. 다른 교회들은 다르게 보기도 해. 더 궁금하면 목사님께도 같이 여쭤보자.\"": "For points like these, you can say, \"Our church teaches it this way. Other churches sometimes see it differently. If you want to know more, let's ask our pastor together.\"",
    "예: 정말 바빠서인지, 다른 까닭이 있는지": "e.g., Whether it's really because they're busy, or there's another reason",
    "예: 성경이 분명하게 말하지 않는 부분": "e.g., Things the Bible doesn't clearly say",
    "모르는 것은 모르는 채로 두어도 돼요. 다른 까닭이 있어 보이면 서두르지 말고 조금 더 들어 주세요.": "It's okay to leave what you don't know as unknown. If there seems to be another reason, don't rush; listen a little more.",
    "모르는 것은 모른다고 해도 됩니다. 다만 \"모르지만, 이건 알아\"를 함께 말해 주세요.": "It's okay to say you don't know. But add, \"I don't know, but here's what I do know.\"",
    "교역자께 여쭐 한 줄": "A line to ask your minister",
    "복사해서 보내기": "Copy and send",
    "'교회가 돌아볼 점'에 적은 것이 있으면 이때 함께 전해 주세요.": "If you wrote anything under 'What the church could reflect on,' pass it on at the same time.",
    "교회마다 가르침이 다른 부분은 담당 교역자와 함께 정하는 게 가장 안전해요.": "For points where churches teach differently, it's safest to decide together with the minister in charge.",

    /* 4단계 */
    "다음 주일에 처음 건넬 말이에요.": "These are the first words you'll say next Sunday.",
    "선생님 말투로 고쳐 주세요.": "Change them so they sound like you.",
    "초등학생에게는 한두 문장이면 충분해요.": "For elementary-age children, one or two sentences is enough.",
    "꺼낼 말": "What you'll say",
    "소리 내어 한 번": "Say it out loud once",
    "속으로 읽는 것과 입으로 말하는 것은 달라요. 아이가 앞에 있다고 생각하고, 한 번만 소리 내어 말해 보세요.": "Reading silently and saying it out loud are different. Imagine the child is right in front of you, and say it out loud just once.",
    "속으로 읽는 것과 입으로 말하는 것은 달라요. 그분이 앞에 있다고 생각하고, 한 번만 소리 내어 말해 보세요.": "Reading silently and saying it out loud are different. Imagine the person is right in front of you, and say it out loud just once.",
    "말한 그대로 적어 보기": "Write down exactly what you said",
    "키보드의 마이크를 누르고 말하면 글로 바뀌어요.": "Tap the microphone on your keyboard and speak; it turns into text.",
    "다시 말해 봤어요": "I said it again",
    "말해 봤어요": "I said it out loud",
    "준비 마치기": "Finish prep",

    /* 5단계 · 다시 보기 */
    "준비가 끝났어요": "Your prep is done",
    "준비해 둔 질문": "Prepared question",
    "준비해 둔 이야기": "Prepared conversation",
    "이 질문을 이렇게 준비했었어요.": "This is how you prepared for this question.",
    "이 이야기를 이렇게 준비했었어요.": "This is how you prepared for this conversation.",
    "다음 주일 알림 넣기": "Add a reminder for next Sunday",
    "꺼낼 말 복사": "Copy what you'll say",
    "캘린더에는 꺼낼 말만 들어가요. 아이가 한 말은 이 기기에만 남아요.": "Only what you'll say goes into the calendar. What the child said stays only on this device.",
    "캘린더에는 꺼낼 말만 들어가요. 상대가 한 말은 이 기기에만 남아요.": "Only what you'll say goes into the calendar. What they said stays only on this device.",
    "주일이 지나면": "After Sunday,",
    "처음 화면에서 '다녀와서 적기'를 눌러 주세요. 잘 안 됐어도 괜찮아요. 그것도 다음 준비가 돼요.": "tap 'Note how it went' on the start screen. It's okay if it didn't go well. That becomes part of your next prep, too.",
    "남긴 기록": "Your notes",
    "교사 모임에서 이 장면으로 연습": "Practice this scene at a teachers' meeting",
    "고치기": "Edit",

    /* 다녀와서 적기 */
    "그 뒤로 어떻게 됐나요?": "What happened after that?",
    "그 질문, 어떻게 됐어요?": "How did it go with that question?",
    "그 이야기, 어떻게 됐어요?": "How did that conversation go?",
    "어떻게 됐는지": "How it went",
    "선생님 마음은 어땠어요?": "How did you feel?",
    "한 줄 남기기": "Write one line",
    "다음 주일로 옮기기": "Move to next Sunday",
    "남기기": "Save",

    /* 교사 모임 10분 */
    "한 사람의 지난주 장면으로, 모두가 한 번씩 소리 내어 연습해요. AI도 준비물도 필요 없어요.": "Using one person's scene from last week, everyone practices out loud once. No AI or supplies needed.",
    "두 가지 약속": "Two promises",
    "아이 이름과 알아볼 수 있는 이야기는 꺼내지 않아요.": "We don't mention the child's name or anything that could identify them.",
    "잘잘못을 따지지 않아요. 누구나 처음엔 서툴러요.": "We don't judge who was right or wrong. Everyone is clumsy at first.",
    "2분 · 장면 꺼내기": "2 min · Share the scene",
    "한 분이 지난주 장면을 이야기해요. 아이가 한 말, 그때 내가 한 말.": "One person tells about a scene from last week: what the child said, and their own reply at the time.",
    "5분 · 둘씩 연습": "5 min · Practice in pairs",
    "한 사람은 아이의 말을 소리 내어 읽고, 한 사람은 다시 꺼낼 첫 문장을 말해요. 역할을 바꿔 한 번 더 해요.": "One person reads the child's words out loud, and the other says the first sentence for bringing it up again. Then switch roles and do it once more.",
    "3분 · 한 가지만 나누기": "3 min · Share just one thing",
    "아이 역을 한 사람이 한 가지만 말해요. \"그 말을 듣고 어떤 마음이 들었는지.\"": "The person who played the child shares just one thing: \"How I felt when I heard those words.\"",
    "이 기기에 있는 장면으로 하기": "Use a scene saved on this device",
    "준비해 둔 질문이 아직 없어요. 처음 화면에서 준비를 하나 만들면, 여기서 그 장면으로 연습할 수 있어요.": "You don't have any prepared questions yet. Once you make one from the start screen, you can practice with that scene here.",
    "아이 역 · 이 말을 소리 내어 읽어 주세요": "Child's part · Please read these words out loud",
    "선생님 역 · 준비한 말": "Teacher's part · The prepared words",
    "모임에 나눌 글 복사": "Copy text to share with the group",

    /* 알림(토스트) */
    "복사하지 못했어요. 글을 길게 눌러 직접 복사해 주세요.": "Couldn't copy. Press and hold the text to copy it yourself.",
    "캘린더 파일을 받았어요. 열면 일정에 들어가요.": "Calendar file downloaded. Open it to add it to your calendar.",
    "문장을 복사했어요": "Sentence copied",
    "지웠어요": "Deleted",
    "'확실하게 말할 수 있는 것'에 넣었어요": "Added to 'What you can say for sure'",
    "복사했어요. 문자나 메신저에 붙여 넣으세요": "Copied. Paste it into a text or messaging app",
    "꺼낼 말을 복사했어요": "Copied what you'll say",
    "모임에 나눌 글을 복사했어요": "Copied the text to share with the group",
    "열어 둔 문으로 남겨 두었어요": "Kept as an open door",
    "남겨 두었어요": "Saved",

    /* 복사 · 캘린더로 나가는 글 */
    "[교사 모임 · 지난주 장면]": "[Teachers' meeting · Last week's scene]",
    "지난주 그 질문, 다시 꺼내기": "Bring up last week's question again",
    "지난주 그 이야기, 다시 꺼내기": "Bring up last week's conversation again"
  });

  /* 날짜 · 사용자가 적은 말 · 낱말이 들어가는 글: 기존 규칙보다 먼저 봐요(unshift) */
  QP_EN.re.unshift(
    [/^(\d{1,2})월 (\d{1,2})일 주일에 꺼낼 (?:질문|이야기)$/, function (m, a, b) { return "To bring up on Sunday, " + md(a, b); }],
    [/^(\d{1,2})월 (\d{1,2})일 주일에 이렇게 다시 꺼내 보세요\.$/, function (m, a, b) { return "On Sunday, " + md(a, b) + ", try bringing it up again like this."; }],
    [/^(\d{1,2})월 (\d{1,2})일 주일로 옮겨 두었어요$/, function (m, a, b) { return "Moved to Sunday, " + md(a, b); }],
    [/^(\d{1,2})월 (\d{1,2})일$/, function (m, a, b) { return md(a, b); }],
    [/^다섯 단계 가운데 (\d)단계$/, function (m, n) { return "Step " + n + " of 5"; }],
    [/^목사님\(전도사님\), (제가 만나는 분이|제 반 아이가) "([\s\S]*)" 하고 말했어요\. (?:이분과|이 아이와) 어떻게 이어 가면 좋을지 여쭤봐도 될까요\?$/, function (m, w, x) {
      return w === "제 반 아이가"
        ? "Pastor, a child in my class said, \"" + stop(x) + "\" May I ask how I should keep the conversation going with this child?"
        : "Pastor, someone I meet with said, \"" + stop(x) + "\" May I ask how I should keep the conversation going with them?";
    }],
    [/^목사님\(전도사님\), (제가 만나는 분이|제 반 아이가) "([\s\S]*)" 하고 물었어요\. 우리 교회는 이 부분을 어떻게 가르치는지, 어떻게 이야기해 주면 좋을지 여쭤봐도 될까요\?$/, function (m, w, x) {
      return (w === "제 반 아이가" ? "Pastor, a child in my class asked, \"" : "Pastor, someone I meet with asked, \"") + stop(x) +
        "\" May I ask how our church teaches on this, and how I might talk with " + (w === "제 반 아이가" ? "the child" : "them") + " about it?";
    }],
    /* 거울: 받아 준 낱말이 있을 때 · 넣어 볼 낱말을 권할 때 */
    [/^(.+?)[을를] 다시 불러 주었어요\. 자기 말을 다시 들으면 (아이|상대)는 '내 말을 들었구나' 하고 느껴요\.$/, function (m, list, w) {
      return "You repeated their words: " + list + ". Hearing their own words again, " + (w === "아이" ? "the child feels" : "they feel") + ", 'You heard me.'";
    }],
    [/^(아이|상대)가 한 말 가운데 '(.+?)'[을를] 넣어 보면 어떨까요\? 예: "(?:지난주에 네가 .+? 이야기한 거, 선생님이 계속 생각해 봤어|지난주에 .+? 이야기하신 거, 계속 생각해 봤어요)\." 자기 말을 다시 들으면 (?:아이|상대)는 '들었구나' 하고 느껴요\.$/, function (m, w, x) {
      var kid = w === "아이", about = YOUR[x.toLowerCase()] ? "your " + x : x;
      return "How about using '" + x + "', a word " + (kid ? "the child" : "they") + " used? e.g., \"I kept thinking about what you said about " + about + " last week.\" Hearing their own words again, " + (kid ? "the child feels" : "they feel") + " heard.";
    }],
    [/^준비한 말: "([\s\S]*)"$/, function (m, x) { return "What you prepared: \"" + x + "\""; }],
    /* 모임에 나눌 글(줄마다) · 캘린더 설명 */
    [/^(아이|상대)(?:\(([^)]*)\))?가 한 말: ([\s\S]*)$/, function (m, w, age, x) {
      return w === "아이" ? "What the child" + (age ? " (" + T(age).toLowerCase() + ")" : "") + " said: " + x : "What they said: " + x;
    }],
    [/^그때 제가 한 말: ([\s\S]*)$/, function (m, x) { return "What I said then: " + x; }],
    [/^다음 주에 꺼낼 말: ([\s\S]*)$/, function (m, x) { return "What I'll say next week: " + x; }],
    [/^꺼낼 말: ([\s\S]*)$/, function (m, x) { return "What to say: " + x; }],
    /* 예: "…"(질문의 갈래 예시), 예: …(장면의 '붙들 한 문장'을 넣은 자리) */
    [/^예: "(.+)"$/, function (m, x) { return "e.g., \"" + T(x) + "\""; }],
    [/^예: (.+)$/, function (m, x) { return "e.g., " + T(x); }]
  );

  /* ---------- 낱말을 보는 일: 영어 글에서도 ---------- */
  /* 거울에서 빼는 낱말(한국어판의 STOP처럼: '선생님', '하나님', '교회', 자주 쓰는 작은 말과 흔한 동사, 뜻이 넓은 낱말) */
  var STOP = {};
  ("a an the and or but so if then than that this these those there here it its it's is are was were be been being am do does did done doing " +
   "have has had having i i'm i've i'd i'll me my mine myself you you're your yours yourself we us our ours they them their theirs he him his she her hers " +
   "what why how when where who whom which whose will would can could should shall may might must not no yes yeah don't doesn't didn't isn't aren't " +
   "wasn't weren't won't can't couldn't shouldn't wouldn't just really very also too even still only about of to in on at for from with by as into " +
   "out up down over off again teacher teachers mr ms mrs miss god church um uh oh okay ok like well hey hi please thank thanks such " +
   "because cause though although while since until unless whether either neither both each every all any some few less least own other others another " +
   "anything something everything nothing anyone someone everyone nobody somebody anybody everybody thing things stuff people person way kind sort lot lots " +
   "much many more most gonna wanna gotta guess say said says tell told ask asked think thought know knew want wanted get got go goes went gone going " +
   "come came see saw look make made let need keep kept mean means meant always never ever sometimes maybe actually already yet now today " +
   "yesterday tomorrow tonight night morning evening afternoon weekend weekends time times day days year years week last next one two three first").split(" ")
    .forEach(function (w) { STOP[w] = 1; });
  /* 받아 준 말로는 세지만 '그대로 넣어 볼 낱말'로 권하지는 않는 말(흔한 동사·형용사): 권하는 예문이 '…에 대해 한 말'이라 이름이나 사물이 어울려요 */
  var PLAIN = {};
  ("believe believed believes pray prayed prays feel felt feels love loved hate hated hurt hurts cry cried miss missed fight fought lie lied forgive " +
   "worry worried die died dies dead dying happen happened stop stopped help helped real true sure good bad sad happy mad angry upset scared afraid " +
   "lonely tired busy boring bored hard easy fun weird stupid fair unfair fake wrong right different same fine better worse nice great cool " +
   "bible seriously honestly probably totally literally basically finally usually definitely especially exactly suddenly recently nearly likely").split(" ")
    .forEach(function (w) { PLAIN[w] = 1; });
  function base(k) { var b = k.replace(/(?:'s|’s|ies|es|s|ed|ing)$/, ""); return b.length >= 3 ? b : k; }
  function wordRe(k) { return new RegExp("\\b" + reEsc(base(k)) + "(?:s|es|ed|ing|ies|y|'s|’s)?\\b", "i"); }
  /* 낱말 고르기: 문장 첫머리라서 대문자인 낱말은 소문자로 보여 주고, 문장 가운데서도 대문자인 낱말(이름)은 그대로 둬요 */
  function stems(text) {
    var seen = {}, out = [], src = String(text || ""), re = /[\p{L}\p{N}'’]+(?:-[\p{L}\p{N}'’]+)*/gu, m;
    while ((m = re.exec(src))) {
      var w = m[0].replace(/^['’]+|['’]+$/g, "").replace(/['’]s$/i, ""), k = w.toLowerCase();
      if (k.length < 3 || STOP[k] || STOP[base(k)] || /^\d+$/.test(k)) continue;
      var first = /(^|[.?!…]["”’']?)\s*["“‘']?$/.test(src.slice(0, m.index)), cap = /^\p{Lu}/u.test(w);
      if (seen[k]) { if (cap && !first) seen[k].w = w; continue; }
      seen[k] = { w: cap && !first ? w : k, k: k, noun: !PLAIN[k] && !PLAIN[base(k)] && !/ing$|-/.test(k) };
      out.push(seen[k]);
    }
    return out;
  }
  /* 비슷한 연습 장면을 찾는 영어 낱말(한국어판 SCENE_KEYS와 같은 장면) */
  var KEYS = {
    creation: ["creation", "created the world", "evolution", "evolve", "dinosaur", "big bang", "monkey", "ape", "six days", "6 days", "science", "billion years", "4.6 billion"],
    war: ["joshua", "canaan", "wipe out", "destroy them all", "kill everyone", "kill them all", "genocide", "massacre", "women and children"],
    inerrancy: ["contradiction", "contradict", "numbers are different", "different numbers", "errors in the bible", "mistake in the bible", "doesn't add up", "bible is wrong", "bible wrong"],
    hell: ["hell", "passed away", "can't be saved", "not saved", "died without believing", "without believing", "heaven"],
    loaves: ["miracle", "five loaves", "loaves", "walk on water", "walked on water", "red sea", "really believe"],
    pet: ["dog", "puppy", "cat", "kitten", "pet", "hamster", "animal", "rabbit", "died", "went to heaven", "go to heaven", "see again"],
    prayer: ["prayed", "praying", "pray", "unanswered", "answer my prayer", "doesn't listen", "didn't listen", "fight", "fought", "fighting"],
    depress: ["depressed", "depression", "anxious", "anxiety", "can't sleep", "don't want to go to school", "don't want to do anything", "no energy"],
    suffer: ["earthquake", "disaster", "why didn't god stop", "why doesn't god stop", "tragedy", "war", "suffering", "suffer"],
    hypo: ["bad pastor", "pastor did", "in the news", "hypocrite", "hypocrisy", "people who go to church", "church people", "only want money", "offering", "tithe"],
    women: ["woman pastor", "women pastors", "female pastor", "women can't", "women be pastors", "girls can't be pastors"],
    jesa: ["ancestral rite", "ancestor", "bow", "chuseok", "lunar new year", "seollal", "jesa", "memorial rite"],
    identity: ["gay", "lesbian", "lgbt", "transgender", "trans", "gender identity", "same-sex", "homosexual", "coming out", "came out", "bisexual", "queer"],
    tongues: ["tongues", "baptized in the spirit", "holy spirit", "spiritual gifts", "gift of"],
    catholic: ["catholic", "virgin mary", "mary", "cathedral", "rosary"],
    interfaith: ["muslim", "islam", "buddhist", "buddhism", "monk", "temple", "other religion", "ramadan", "hindu"],
    cult: ["shincheonji", "revelation", "bible study group", "keep it a secret", "secret", "gospel room"],
    parent: ["won't go to church", "doesn't want to go to church", "refuses to go", "make him go", "make her go", "force him", "force her"],
    fade: ["faith is gone", "lost my faith", "losing my faith", "can't believe anymore", "don't believe anymore", "faith disappeared"],
    canaan: ["don't need church", "don't have to go to church", "stopped going to church", "don't want to go to church", "youtube sermon", "online sermon", "watch sermons"]
  };
  var KEY_RE = {};
  Object.keys(KEYS).forEach(function (id) {
    KEY_RE[id] = KEYS[id].map(function (k) { return new RegExp("\\b" + reEsc(k) + (/\w$/.test(k) ? "(?:s|es|ed|ing)?\\b" : ""), "i"); });
  });

  window.QP_NW_EN = {
    /* 위험 신호: qp-content-en.js의 영어 낱말 규칙 */
    risk: function (k, t) { var e = QP_EN.risk && QP_EN.risk[k]; return !!(e && e.re && e.re.test(String(t || ""))); },
    /* 바쁜 형편: 털어놓는 말에서 '요즘 많이 바쁘지?'로 시작할지 */
    busy: /\b(busy|study|studying|exams?|tests?|homework|assignments?|tutoring|cram school|academy|part-time|job|work|working|overtime|shifts?)\b/i,
    sceneHits: function (id, t) { var a = KEY_RE[id] || [], n = 0; for (var i = 0; i < a.length; i++) if (a[i].test(t)) n++; return n; },
    /* 거울: 아이(상대)가 쓴 낱말을 선생님이 다시 불러 주었는지(큰·작은 글자, -s/-ed/-ing는 같게 봐요) */
    uptake: function (child, mine) {
      var list = stems(child), t = String(mine || "");
      var hit = list.filter(function (s) { return wordRe(s.k).test(t); });
      var sugg = null;
      for (var i = 0; i < list.length; i++) if (list[i].noun && hit.indexOf(list[i]) < 0) { sugg = list[i]; break; }
      return { hit: hit, sugg: sugg };
    },
    markHits: function (text, hit, esc) {
      text = String(text || "");
      var words = hit.map(function (s) { return base(s.k); }).sort(function (a, b) { return b.length - a.length; });
      if (!words.length) return esc(text);
      var re = new RegExp("\\b(?:" + words.map(reEsc).join("|") + ")(?:s|es|ed|ing|ies|y|'s|’s)?\\b", "gi"), out = "", last = 0, m;
      while ((m = re.exec(text))) {
        out += esc(text.slice(last, m.index)) + "<mark>" + esc(m[0]) + "</mark>";
        last = m.index + m[0].length;
        if (!m[0].length) re.lastIndex++;
      }
      return out + esc(text.slice(last));
    }
  };

  /* 이 사전은 qp-content-en.js가 화면을 한 번 바꾼 뒤에 더해져요. 이미 그려진 제목·머리줄·바닥글을 다시 바꿔요 */
  document.title = T(document.title);
  if (document.body) QP_EN.walk(document.body);
})();
