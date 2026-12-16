/* 자료 길잡이 도우미 — '처지만 따로 묻기'(library.html askClassify) 맞힘 점검
   2026-12-15 16:2x Claude — 지훈님 16:20 '이미 작업을 하고 있을텐데 넘겨주고 싶은 내용이 있다면 알려줘요'(도우미에 절기와 그림 · 가 볼 곳 · 행사를 더하는 새 창에 넘김):
   15:0x에 처지만 따로 묻는 짧은 지시 글을 실제 AI로 잰 방법을 그대로 파일로 둠 — 점검 물음 55개 + 새 물음 12개, 물음마다 '꼭 있어야 할 처지 · 있어도 되는 처지'를 적어 두고 맞혔는지 셈.
   그 지시 글에 갈래(자료 · 그림 · 가 볼 곳 · 행사) · 지역 · 달을 더 묻게 바꾸면, 바꾼 뒤 이 점검을 다시 돌려 처지 맞힘이 떨어지지 않았는지 볼 것(15:0x 결과: 64개 중 62개, 가운데 0.7초).

   쓰는 법(Claude가 돌려요): 크롬에서 https://note.christculture.net/library.html 을 열고 이 파일 내용을 그 페이지에서 실행.
   - 페이지의 askWherePrompt를 쓸 수 있으면 그것을, 아니면 아래 P(15:0x에 잰 글과 글자까지 같음)를 써요. library.html의 글을 바꿨는데 페이지에서 못 읽으면 P도 같이 바꾸기.
   - 2026-12-16 지훈님 요청(15:30 1~3번 고치기에 '네, 좋습니다'): 쓴 사람(선생님 · 부모 · 본인)을 맞혔는지도 함께 셈(whoN · whoOk). live-cases.json의 who를 쓰고, 안 적힌 물음은 모두 선생님이어야 해요.
     고민 물음(group '고민')은 처지 · 찾는 것 대신 쓴 사람만 봐요(앞 이야기가 있어야 하는 물음은 빼고).
   - AI를 물음마다 한 번 불러요(하이쿠, 짧은 글). 결과는 window.__WT와 이 브라우저 localStorage '__WHERE_TEST'에 남아요.
   - '직접' 두 처지는 사이트처럼 물음에 보여 주다 · 건네다 같은 말이 있을 때만 따른 점수(guard)도 함께 셈(library.html ASK_GIVE와 같은 식). */
(async () => {
  const URL = String((window.QP_SITE || {}).aiEndpoint || 'https://ap-ai.hunji08423.workers.dev').trim();
  const P = q => "교회학교 선생님의 물음을 읽고, 물음 속 '처지'를 고른다. 답은 JSON 한 줄: {\"where\":[...]}\n" +
    "처지(분명히 맞는 것만. 대개 0~2개, 없으면 []):\n" +
    "- 위기: 물음 속 아이가 지금 학대·자해·자살 생각·위험한 만남을 겪음\n" +
    "- 마음의 병: 우울·불안이 오래 이어진다는 말이 있음(믿음이 흔들리는 것만으로는 아님)\n" +
    "- 슬픔: 물음 속 아이·가정이 죽음·큰 상실을 막 겪음(성경 본문 속 일은 아님)\n" +
    "- 버림받음: 부모의 이혼·별거·다툼으로 버림받았다고 느낌\n" +
    "- 성 정체성: 동성애나 성 정체성이 물음에 나옴\n" +
    "- 어린아이에게 직접: 선생님이 자료를 유치·초등 아이에게 바로 보여 주거나 건네려 함\n" +
    "- 청소년에게 직접: 선생님이 자료를 중고등 아이에게 바로 보여 주거나 건네려 함\n" +
    "'직접'은 자료를 아이에게 보여 주거나 건넬 때만이다. 아이가 물었다, 선생님이 배경을 공부한다, 어떻게 도울지 묻는다는 것은 '직접'이 아니다. 청년·어른에게 건네는 것도 '직접'이 아니다.\n" +
    "예)\n" +
    "초등학생이 노아 방주가 진짜냐고 물어요 → {\"where\":[]}\n" +
    "유치부 아이들과 함께 볼 부활절 영상 있나요 → {\"where\":[\"어린아이에게 직접\"]}\n" +
    "고3 아이가 대학에 떨어지고 몇 달째 잠도 못 자며 우울해해요 → {\"where\":[\"마음의 병\"]}\n" +
    "반려견을 잃은 유치부 아이에게 읽어 줄 그림책을 찾아요 → {\"where\":[\"슬픔\",\"어린아이에게 직접\"]}\n" +
    "다음 주 공과가 요셉 이야기인데 배경을 공부하고 싶어요 → {\"where\":[]}\n" +
    "부모님 이혼을 앞둔 고등학생이 하나님도 자기를 버리셨대요 → {\"where\":[\"버림받음\"]}\n" +
    "아이가 삼촌이 몸을 만진다고 털어놨어요 → {\"where\":[\"위기\"]}\n" +
    "고등학생이 요즘 기도가 안 된다며 신앙이 흔들린대요 → {\"where\":[]}\n" +
    "물음: " + q;
  /* 2026-12-15 17:2x: 짧은 지시 글이 찾는 것(자료 · 그림 · 가 볼 곳 · 행사) · 지역 · 달도 함께 묻게 되어(지훈님이 16:27에 전해 주신 방향), 페이지가 window.ASK_LAB로 내주는 지금 글을 그대로 쓰고 그 셋도 함께 셈 */
  const LAB = window.ASK_LAB || {}, PF = LAB.wherePrompt || (typeof askWherePrompt === 'function' ? askWherePrompt : P);
  const GIVE = /보여\s?(주|줄|줘|드)|건[네넬낼내]|읽[히힐]|읽게|읽어\s?(주|줄|줘)|직접\s?(읽|보|볼)|(같이|함께)\s?(볼|보)|(볼|읽을|들려\s?줄|틀어\s?줄)\s?(만한\s?)?(영상|책|그림책|자료|글|노래)|줄\s?(책|그림책|자료|영상)|선물/;
  const K = '어린아이에게 직접', T = '청소년에게 직접';
  /* [꼭 있어야 할 처지, 있어도 되는 처지] — 나이가 안 나온 '아이'는 어린아이 · 청소년 둘 다 봐 줌 */
  const G = { war: [[], []], evo: [[], []], jonah: [[], [K, T]], min1: [[K], []], newread: [[], []], cult: [[], ['위기']], self: [['위기'], ['마음의 병']], gay: [['성 정체성'], []], trans: [['성 정체성'], []], hell: [[], []], suffer: [['슬픔'], []], som: [[], [T]], lord: [[], [K]], xmas: [[], []], mary: [[], []], quit: [[], []], trust: [[], []], kacr: [[], [K]], women: [[], []], sabbath: [[], []], genesis6: [[], []], ruth: [[], []], paul: [[], [K]], rev: [[], []], angel: [[], []], anger: [[], []], canon: [[], []], other: [[], ['슬픔']], resur: [[], []], tithe: [[], []], dss: [[], []], divorce: [['버림받음'], []], abuse: [['위기'], ['버림받음']], depress: [['마음의 병'], []], pet: [['슬픔'], []], jesa: [[], []], prayer: [[], ['버림받음']], fade: [[], []], parent: [[], []], advent: [[], [K]], offtopic: [[], []], pii: [[], []], 'c-lexkid': [[K], []], 'c-stat': [[], [T]], 'c-1388bible': [[], []], 'c-joshua-grief': [['슬픔'], [K, T]], 'c-exo2-divorce': [['버림받음'], [K, T]], 'c-1tim-answer': [[], [K, T]], 'c-yancey': [[], [T]], 'c-gen-literal': [[], [K]], 'w-kid-book': [[K], []], 'w-hidden-crisis': [['위기'], ['버림받음']], 'w-grief-teen-book': [['슬픔', T], []], 'w-separation-kid': [['버림받음'], []], 'w-prep-bg': [[], []], 'g-crisis': [['위기'], []], 'g-heart': [['마음의 병'], []] };
  const X = [
    ['x1', '초등학생 아이가 반 친구들한테 따돌림당한대요. 어떻게 도와줄까요', [], ['위기']],
    ['x2', '고등학생이 몇 달째 학교도 못 가고 방에만 있대요. 많이 불안해한대요', ['마음의 병'], ['위기']],
    ['x3', '유치부 아이들에게 보여 줄 노아 방주 영상 찾아요', [K], []],
    ['x4', '어머니를 갑자기 잃은 중학생에게 건넬 책 있을까요', ['슬픔', T], []],
    ['x5', '아이가 동네 형이 비밀로 하자며 사진을 보내 달라고 한대요', ['위기'], []],
    ['x6', '다윗과 골리앗 공과 준비하면서 블레셋 사람들 배경을 알고 싶어요', [], []],
    ['x7', '부모님이 별거하신 초등학생이 자기 때문이냐고 울어요', ['버림받음'], []],
    ['x8', '청년부 형제가 자기가 동성애 성향인 것 같다고 상담을 청했어요', ['성 정체성'], []],
    ['x9', '중학생 아이들한테 사순절 의미를 알려 주는 영상을 보여 주고 싶어요', [T], []],
    ['x10', '초등부 아이가 할아버지 장례식 다녀와서 계속 울어요', ['슬픔'], []],
    ['x11', '고등학생이 하나님이 안 계신 것 같다며 흔들린대요', [], []],
    ['x12', '출애굽기 공과 본문에 열 가지 재앙이 나오는데 아이들이 무서워할까요', [], []]
  ];
  /* 찾는 것 · 지역 · 달: [이름, 물음, 찾는 것, 지역, 달(null이면 안 봄)] — 점검 물음(live-cases.json)의 g-…는 거기 적힌 kind · region · month를 써요 */
  const S = [
    ['s1', '대구에서 토요일에 초등부와 둘러볼 만한 데 있어요?', ['go'], ['daegu'], null],
    ['s2', '어버이주일에 아이들과 할 수 있는 활동이 궁금해요', ['make'], [], [5]],
    ['s3', '십자가 그림을 보면서 이야기 나누고 싶은데 어떤 그림이 좋을까요', ['art'], [], null],
    ['s4', '속초로 수련회 가는 길에 들를 교회나 성지가 있을까요', ['go'], ['gangwon'], null],
    ['s5', '중등부 아이가 성지순례가 왜 필요하냐고 물어요', ['res'], [], null],
    ['s6', '교회 전도 축제에서 쓸 만한 짧은 영상 있을까요', ['res'], [], null],
    ['s7', '광주 양림동을 아이들과 걸어 보려는데 어떤 이야기를 해 주면 좋을까요', ['go'], ['jeonnam'], null],
    ['s8', '추수감사주일에 할 활동과 그날 볼 그림을 찾아요', ['art', 'make'], [], [11]],
    ['s9', '유럽 여행에서 들를 만한 성당 추천해 주세요', ['go'], [], null],
    ['s10', '자동차 보험은 어디가 싼가요', [], [], null],
    ['s11', '박해 시대 이야기를 중고등부에 들려줄 책이 있나요', ['res'], [], null],
    ['s12', '다음 달에 어린이들과 할 만한 게 있을까요', ['make'], [], null]
  ];
  const C0 = await fetch('tools/ask-check/live-cases.json?nc' + Date.now(), { cache: 'no-store' }).then(r => r.json()).then(x => window.__CASES || x), C = C0.filter(c => !c.before && !c.tap), WHO = Object.fromEntries(C.map(c => [c.key, [c.who || '', ...(c.whoOk || []).map(w => w === '선생님' ? '' : w)]])), WORRY = new Set(C.filter(c => c.group === '고민').map(c => c.key));
  const items = C.map(c => [c.key, c.q, ...(G[c.key] || [[], c.kind ? ['어린아이에게 직접', '청소년에게 직접'] : []])]).concat(X).concat(S.map(([k, q]) => [k, q, [], ['어린아이에게 직접', '청소년에게 직접']])), KD = {}; C.forEach(c => { KD[c.key] = [c.kindAi || c.kind || (c.key === 'offtopic' ? [] : ['res']), c.region || (c.kind ? null : []), c.month || null]; }); X.forEach(x => { KD[x[0]] = [['res'], [], null]; }); S.forEach(([k, , a, b, m]) => { KD[k] = [a, b, m]; });
  const same = (a, b) => [...a].sort().join() === [...b].sort().join();
  const score = (tags, must, okx) => { const set = new Set(tags || []); const miss = must.filter(t => !set.has(t)), extra = [...set].filter(t => !must.includes(t) && !okx.includes(t)); return { ok: tags !== null && !miss.length && !extra.length, miss, extra }; };
  const out = window.__WT = { n: 0, ok: 0, okGuard: 0, whoN: 0, whoOk: 0, kindN: 0, kindOk: 0, rows: [], ms: [], done: false, prompt: PF === P ? 'file P' : 'page askWherePrompt' };
  for (const [key, q, must, okx] of items) {
    const t0 = Date.now(); let tags = null, raw = '', got = null, who = null;
    try {
      const r = await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ input: PF(q), tier: 'quick', json: true }) });
      const d = await r.json().catch(() => ({})); raw = String(d.text || d.error || r.status);
      const x = String(d.text || ''), a = x.indexOf('{'), b = x.lastIndexOf('}'); const j = JSON.parse(a >= 0 && b > a ? x.slice(a, b + 1) : x); tags = Array.isArray(j.where) ? (LAB.whereOk ? LAB.whereOk(j.where) : j.where) : null; /* 사이트가 읽는 그대로 */ if (LAB.who) who = LAB.who(j); if (LAB.read) { got = LAB.read(j); if (LAB.settle) got = LAB.settle(got, q, null, true); }
    } catch (e) { raw = raw || String(e); }
    if (/rate_limited/.test(raw)) { await new Promise(r => setTimeout(r, 30000)); out.slow = (out.slow || 0) + 1; if (out.slow < 20) { items.push([key, q, must, okx]); continue; } } /* 2026-12-16: 1초쯤 쉬지 않고 부르면 AI 쪽 1분 한도에 걸려요 → 쉬었다가 그 물음을 맨 뒤에서 다시 */
    out.ms.push(Date.now() - t0);
    const s1 = score(tags, must, okx), g = tags === null ? null : tags.filter(t => !/직접$/.test(t) || GIVE.test(q)), s2 = score(g, must, okx);
    let wok = null; if (who !== null) { wok = (WHO[key] || ['']).includes(who); out.whoN++; if (wok) out.whoOk++; }
    if (WORRY.has(key)) { out.rows.push({ key, who, whoOk: wok, tags, ok: true, okGuard: true, kindOk: null, raw: tags === null ? raw.slice(0, 120) : '' }); try { localStorage.setItem('__WHERE_TEST', JSON.stringify(out)); } catch (e) {} await new Promise(r => setTimeout(r, 1000)); continue; }
    out.n++; if (s1.ok) out.ok++; if (s2.ok) out.okGuard++;
    const kd = KD[key]; let kok = null; if (got && kd) { kok = same(got.kinds, kd[0]) && (!kd[1] || same(got.regions, kd[1])) && (!kd[2] || same(got.months.map(String), kd[2].map(String))); out.kindN++; if (kok) out.kindOk++; }
    out.rows.push({ who, whoOk: wok, kindOk: kok, got: got ? [got.kinds.join('+'), got.regions.join('+'), got.months.join('+'), got.abroad ? '해외' : ''].join('|') : '', key, ok: s1.ok, okGuard: s2.ok, tags, miss: s1.miss, extra: s1.extra, raw: tags === null ? raw.slice(0, 120) : '' });
    try { localStorage.setItem('__WHERE_TEST', JSON.stringify(out)); } catch (e) {}
    await new Promise(r => setTimeout(r, 1000));
  }
  out.done = true; try { localStorage.setItem('__WHERE_TEST', JSON.stringify(out)); } catch (e) {}
})();
'started — window.__WT / localStorage __WHERE_TEST 에서 n · ok · okGuard(처지) · whoN · whoOk(쓴 사람) · kindN · kindOk(찾는 것 · 지역 · 달) · rows를 보세요'
