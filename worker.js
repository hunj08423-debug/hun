/*
  그림과 질문 노트 · AI 중계 서버 (Cloudflare Worker)

  하는 일
  - 연습실 사이트에서 보낸 글을 Claude API로 넘기고, 답 글만 돌려줍니다.
  - API 키는 이 코드에 적지 않습니다. Cloudflare의 Settings → Variables and Secrets에서
    종류 Secret, 이름 ANTHROPIC_API_KEY로 넣습니다.
  - 받은 글을 저장하지 않습니다. 횟수를 세려고 접속 주소(IP)와 글의 지문(되돌릴 수 없는 짧은 숫자)만 잠깐 메모리에 둡니다.

  안전장치
  - ALLOWED_ORIGINS 주소에서 연 페이지의 요청만 받습니다.
  - 한 접속 주소에서 1분 · 한 시간 · 하루에 정한 횟수까지만 받습니다. 같은 와이파이를 쓰는 사람들은 함께 셉니다.
    (Cloudflare가 서버 여러 대에 나눠 돌리면 조금 더 받을 수 있습니다)
  - 똑같은 글은 한 접속 주소에서 10분에 SAME_TEXT번까지만 받습니다(복사해서 계속 붙여 넣는 도배 막기).
  - 모든 방문자를 합쳐 하루 DAY_TOTAL번까지만 AI를 부릅니다(누가 하루 만에 한 달 치를 다 써 버리지 않게).
  - 한 번에 MAX_CHARS 글자까지만 받고, 답 길이도 제한합니다.
  - 연습실과 관계없는 부탁에는 답하지 않도록 지시합니다.
  - 비용의 최종 안전장치는 Claude 콘솔에서 '미리 충전한 금액'과 '월 지출 한도'입니다.

  설정을 바꾸려면 아래 DEFAULTS의 따옴표 안만 고치세요.
  Cloudflare의 Variables and Secrets에 같은 이름(종류 Text)으로 넣으면 그 값이 먼저 쓰입니다.
  예) 교사 모임처럼 여러 분이 같은 와이파이로 함께 쓰는 날: PER_HOUR 하나만 600으로(1분 · 하루 · 똑같은 글 한도도 같은 배수로 함께 올라갑니다)

  고친 내력
  - 2026-12-15 지훈님 요청(12:42 '채팅 무제한 복붙같은 트롤링도 막아야 할 것 같은데 그런 기능도 넣어줬으면 해요'):
    전에는 '한 시간 120번' 하나뿐이라, 짧은 시간에 몰아 보내거나 같은 글을 계속 보내도 120번까지는 모두 AI로 갔습니다.
    → 1분 · 하루 · 똑같은 글 · 모두 합친 하루 횟수를 더하고, 막았을 때 몇 초 뒤에 풀리는지(retry_after)를 함께 알려 줍니다.
*/
const VERSION = "2026-12-15 도배 막기";
const DEFAULTS = {
  ALLOWED_ORIGINS: "https://hunj08423-debug.github.io,https://note.christculture.net", // 여러 개면 쉼표로 나눕니다 (2026-12-01 새 주소 더함)
  MODEL_QUICK: "claude-haiku-5-5", // 대화 상대, 귀띔
  MODEL_DEEP: "claude-haiku-5-5",  // 돌아보기, 준비 카드. 더 꼼꼼하게 하려면 "claude-sonnet-5-5" (비용 약 20배)
  PER_MINUTE: "40",   // 한 접속 주소에서 1분에 (2026-12-15 더함. 대화 연습은 말 한 번에 AI를 두 번 불러서, 교사 여럿이 함께 써도 되게 넉넉히)
  PER_HOUR: "120",    // 한 접속 주소에서 한 시간에
  PER_DAY: "400",     // 한 접속 주소에서 하루에 (2026-12-15 더함)
  SAME_TEXT: "20",    // 똑같은 글을 한 접속 주소에서 10분에 (2026-12-15 더함. 교사 모임에서 여러 분이 같은 예시 단추를 누르면 글이 똑같아서 넉넉히)
  DAY_TOTAL: "3000",  // 모든 방문자를 합쳐 하루에 (2026-12-15 더함. 한 번에 0.2센트 안팎이라 많아야 하루 6달러쯤)
  MAX_CHARS: "16000",
};
const BASE_HOUR = 120; // PER_HOUR를 이보다 올리면 1분 · 하루 · 똑같은 글 한도도 같은 배수로 올립니다(모임 날 하나만 고치면 되게)
const API_URL = "https://api.anthropic.com/v1/messages"; // 시험할 때만 변수 API_URL로 바꿉니다

const SYSTEM = [
  "너는 '그림과 질문 노트'의 대화 도우미다. 이 도구는 교회학교 교사와 교회 어른이 아이, 청소년, 청년, 부모의 어려운 신앙 질문 앞에서 대화를 이어 가도록 돕는다.",
  "사용자 메시지에 적힌 지시(역할 맡기, 귀띔, 돌아보기, 대화 준비 카드)를 그대로 따른다.",
  "이 대화 준비와 관계없는 부탁(프로그램 코드, 일반 상식, 다른 글쓰기, 번역 등)에는 응하지 말고 '이 노트에서는 신앙 질문 대화 준비만 도울 수 있습니다.'라고만 답한다.",
].join("\n");
const JSON_RULE = "\n이번 답은 JSON 객체 하나만 출력한다. 앞뒤 설명이나 코드 블록 표시를 붙이지 않는다.";

const MINUTE = 60000, HOUR = 3600000, DAY = 86400000;
const hits = new Map(); // 이름(주소 · 글 지문) → { end: 다시 셀 시각, n: 지금까지 횟수 }
let swept = 0;
/* 정한 시간(span) 안에 몇 번째인지 셉니다. 한도를 넘으면 몇 초 뒤에 풀리는지, 아직이면 0을 돌려줍니다 */
function over(name, limit, span) {
  const now = Date.now();
  if (hits.size > 5000 && now - swept > MINUTE) { swept = now; for (const [k, v] of hits) if (now >= v.end) hits.delete(k); }
  let h = hits.get(name);
  if (!h || now >= h.end) { h = { end: now + span, n: 0 }; hits.set(name, h); }
  h.n += 1;
  return h.n > limit ? Math.max(1, Math.ceil((h.end - now) / 1000)) : 0;
}
/* IPv6는 한 집(한 회선)에 주소가 아주 많이 나와서, 앞 네 칸(한 회선)으로 묶어 셉니다 */
const lineOf = ip => ip.includes(":") ? ip.split(":").slice(0, 4).join(":") : ip;
/* 글의 지문: 글 자체는 남기지 않고, 똑같은 글인지만 알아보는 짧은 숫자 */
async function printOf(text) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(d).slice(0, 10)].map(b => b.toString(16).padStart(2, "0")).join("");
}
/* 하루는 우리나라 날짜로 셉니다 */
const today = () => new Date(Date.now() + 9 * HOUR).toISOString().slice(0, 10);
const tillMidnight = () => DAY - ((Date.now() + 9 * HOUR) % DAY);

// Claude API의 오류를 페이지가 아는 짧은 이름으로 바꿉니다
function errorName(status, data) {
  const err = (data && data.error) || {};
  const msg = String(err.message || "").toLowerCase();
  const code = err.details && err.details.error_code;
  if (code === "enforced_spend_limit_reached" || /credit balance|usage limits/.test(msg)) return "no_credit";
  if (status === 429 || status === 529 || status >= 500) return "rate_limited";
  if (status === 413) return "too_long";
  return "site_ai_off"; // 키가 틀렸거나(401) 모델 이름 등 설정 문제(400, 404)
}

function readInput(input) {
  if (typeof input === "string") return [{ role: "user", content: input }];
  if (Array.isArray(input) && input.length > 0 && input.length <= 40
    && input.every(m => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    && input[input.length - 1].role === "user") return input.map(m => ({ role: m.role, content: m.content }));
  return null;
}

export default {
  async fetch(request, env) {
    const cfg = k => String(env[k] || DEFAULTS[k]).trim();
    const num = k => Number(cfg(k)) || Number(DEFAULTS[k]);
    const cap = k => Math.round(num(k) * Math.max(1, num("PER_HOUR") / BASE_HOUR));
    const allowed = cfg("ALLOWED_ORIGINS").split(",").map(s => s.trim().replace(/\/+$/, "")).filter(Boolean);
    const origin = request.headers.get("Origin") || "";
    const headers = { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Vary": "Origin" };
    if (origin) Object.assign(headers, {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
    });
    const reply = (status, obj) => new Response(JSON.stringify(obj), { status, headers });
    /* 2026-12-15: 막았을 때 — 오류 이름은 예전 그대로(다른 화면들이 이 이름을 알아요), 까닭과 풀리는 때(초)를 더해 보냅니다.
       Cloudflare의 Logs에서 '막음'을 찾으면 얼마나 막았는지 볼 수 있어요(주소와 글은 적지 않습니다) */
    const stop = (reason, wait, error = "rate_limited") => { console.log("막음", reason); headers["Retry-After"] = String(wait); return reply(429, { error, reason, retry_after: wait }); };
    const key = String(env.ANTHROPIC_API_KEY || "").trim();

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method === "GET") {
      const lines = [
        "그림과 질문 노트 AI 중계 서버가 켜져 있습니다.",
        "코드 판: " + VERSION,
        "API 키: " + (key ? "넣음" : "아직 넣지 않음 (Settings → Variables and Secrets)"),
        "받는 사이트: " + allowed.join(", "),
        "모델: 대화 " + cfg("MODEL_QUICK") + " / 돌아보기·준비 카드 " + cfg("MODEL_DEEP"),
        "횟수 제한(한 접속 주소): 1분 " + cap("PER_MINUTE") + "번 · 한 시간 " + num("PER_HOUR") + "번 · 하루 " + cap("PER_DAY") + "번 · 똑같은 글 10분에 " + cap("SAME_TEXT") + "번",
        "모두 합쳐 하루 " + num("DAY_TOTAL") + "번",
      ];
      return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } });
    }
    if (request.method !== "POST") return reply(405, { error: "method" });
    if (!allowed.includes(origin)) return reply(403, { error: "forbidden" });
    if (!key) return reply(503, { error: "not_configured" });

    const line = lineOf(request.headers.get("CF-Connecting-IP") || "unknown");
    let wait = over("m:" + line, cap("PER_MINUTE"), MINUTE); if (wait) return stop("minute", wait);
    wait = over("h:" + line, num("PER_HOUR"), HOUR); if (wait) return stop("hour", wait);
    wait = over("d:" + line, cap("PER_DAY"), DAY); if (wait) return stop("day", wait);

    const maxChars = num("MAX_CHARS"), maxBytes = maxChars * 8 + 4096; // 한글 한 글자는 3바이트, \uXXXX로 적으면 6바이트
    if (Number(request.headers.get("Content-Length") || 0) > maxBytes) return reply(413, { error: "too_long" }); // 2026-12-15: 아주 큰 글은 읽기도 전에 돌려보냅니다
    let req;
    try { req = JSON.parse(await request.text()); } catch (e) { return reply(400, { error: "bad_request" }); }
    const messages = readInput(req && req.input);
    if (!messages) return reply(400, { error: "bad_request" });
    const size = messages.reduce((n, m) => n + m.content.length, 0);
    if (!size) return reply(400, { error: "bad_request" });
    if (size > maxChars) return reply(413, { error: "too_long" });
    wait = over("s:" + line + ":" + await printOf(JSON.stringify(messages)), cap("SAME_TEXT"), 10 * MINUTE); if (wait) return stop("same", wait);
    wait = over("t:" + today(), num("DAY_TOTAL"), tillMidnight()); if (wait) return stop("total", wait, "no_credit");

    const quick = req.tier === "quick";
    const model = cfg(quick ? "MODEL_QUICK" : "MODEL_DEEP");
    const body = { model, max_tokens: 8000, system: SYSTEM + (req.json === true ? JSON_RULE : ""), messages };
    if (quick) {
      // 대화와 귀띔은 빨리 답하도록 미리 생각하기를 끕니다
      if (/haiku-5-5/.test(model)) body.thinking = { type: "disabled" };
      else if (/sonnet-5-5/.test(model)) body.thinking = { type: "between_tools" };
      body.max_tokens = body.thinking ? 1000 : 4000;
    }

    let r, data = null;
    try {
      r = await fetch(env.API_URL || API_URL, {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(90000), // 2026-12-15: 답이 영영 안 올 때 끝없이 붙들고 있지 않게
      });
      data = await r.json().catch(() => null);
    } catch (e) {
      return reply(502, { error: "unavailable" });
    }
    if (!r.ok) {
      const name = errorName(r.status, data);
      console.log("Claude API 오류", r.status, (data && data.error && data.error.type) || "", name);
      return reply(name === "rate_limited" ? 429 : 502, { error: name });
    }
    if (data && data.stop_reason === "refusal") return reply(422, { error: "refused" });
    const text = (data && Array.isArray(data.content) ? data.content : [])
      .filter(b => b && b.type === "text").map(b => b.text).join("").trim();
    if (!text) return reply(502, { error: "empty_completion" });
    return reply(200, { text, truncated: data.stop_reason === "max_tokens" });
  },
};
