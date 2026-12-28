/* 절기와 그림 · 자료 도우미 (feel-ask.js)
   ---------------------------------------------------------------------
   2026-12-15 지훈님 요청(16:13 '자료 도우미는 우리 절기와 그림쪽에선 없나요? 버튼이 있을 줄 알았는데' · 14:32 '[절기와 그림] 이쪽 사이트에도 [자료 도우미] 같은 기능이 있으면 …
   기존 기독교 문화 카드와 추천하는 교회 행사와, 탐방할 유적지등을 소개하면 좋을 듯 싶은데요'):
   자료 길잡이 도우미와 같은 얼굴(등불) · 같은 창으로, 이 방에 있는 것(가 볼 곳 · 교회 행사 · 그림) 안에서만 골라 건네요.

   - 이 파일에는 창만 있어요. 무엇을 찾는지 묻고, 목록을 거르고, 답 카드를 그리는 일은 ask-more.js에 있고 자료 길잡이 도우미와 함께 써요.
   - 영상 · 책 · 어려운 물음은 '자료 길잡이 도우미에게 이어서 물어보기'로 넘겨요. 적은 물음을 그대로 들고 가요(주소에는 넣지 않고 이 브라우저 탭에만 잠깐 둬요).
   - 도배 막기 · 'AI 끄기' · 개인 정보 가리기 · 보호 안내는 자료 길잡이 도우미와 같은 규칙이에요(저장 이름도 같아서 두 방을 합쳐 셈해요). 낱말표는 qp-guard.js.
   - 영어판(주소 끝 #en)에서는 글도 AI 지시도 영어로 나와요. 이 파일의 글은 L("한국어", "English")처럼 나란히 적어 뒀어요. */
(() => {
  "use strict";
  if (typeof FD === "undefined" || !window.ASK_MORE || typeof esc !== "function") return;
  const en = typeof EN !== "undefined" && !!EN, L = (ko, e) => en ? e : ko;
  const AI = String((window.QP_SITE || {}).aiEndpoint || "").trim();
  const M = ASK_MORE.make(FD, en, { inPage: true }), item = M.item, WAIT = 30000;   /* 30초 안에 답이 없으면 멈춰요 */
  const $q = s => document.querySelector(s), cut = (s, n) => { s = String(s || ""); return s.length > n ? s.slice(0, n) + "…" : s; };
  const load = (k, v) => { try { const x = JSON.parse(localStorage.getItem(k) || "null"); return x == null ? v : x; } catch (e) { return v; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  const near = (d, n) => d && d - TODAY >= 0 && d - TODAY <= n * 86400000;
  const log = [];   /* 이 창에서 주고받은 것: 이어 묻는 말("주일 오후에도 되나요?")을 알아듣는 데 써요 */
  const post = async (text, sig) => { const r = await fetch(AI, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ input: text, tier: "quick", json: true }), signal: sig }), d = await r.json().catch(() => ({})); if (!r.ok) return { ok: false, d }; const x = String(d.text || ""), a = x.indexOf("{"), b = x.lastIndexOf("}"); return { ok: true, d, j: JSON.parse(a >= 0 && b > a ? x.slice(a, b + 1) : x) }; };
  /* 개인 정보 가리기: 우리 목록에 있는 곳의 이름(정동제일교회 …)은 가리지 않아요 */
  const NAMES = () => [...new Set(PLACES.flatMap(p => [p.name, p.mapq]).concat(["정동제일교회", "정동교회", "금산교회", "두동교회", "벧엘예배당"]).filter(Boolean))].sort((a, b) => b.length - a.length);
  /* 2026-12-28 지훈님 요청(14:06 '네, 이것도 고칠께요') — '손양원 목사님 기념관은 어디예요?'가 '목사님 기념관은 어디예요?'로, '그림 이름은 뭐예요?'가 '그림 이름은 [이름]?'으로 바뀌어 답할 수 없던 것을 고침.
     가리기와 보호 안내 모두 앞뒤 말까지 읽는 qp-care.js를 써요. 가 볼 곳 글에 나오는 교회 이름도 남기되, '저희 교회는 …'처럼 자기 교회로 말하면 가려요. 영어판과 그 파일을 못 불러온 때는 예전 그대로예요 */
  const CARE = !en && window.QP_CARE || null, risks = q => CARE ? CARE.risks(q) : typeof riskOf === "function" ? riskOf(q) : [];
  let siteNames = null;
  const keepNames = () => siteNames ||= [...new Set(NAMES().concat((JSON.stringify(PLACES).match(/(?<![가-힣])[가-힣]{2,9}교회/g) || []).filter(n => !/^(?:제일|중앙|주|선|장로|세계|한국천주교주)교회$/.test(n))))].sort((a, b) => b.length - a.length);
  const hide = q => { if (typeof maskPII !== "function") return { t: q, n: 0 }; if (CARE) return CARE.hide(q, keepNames()); const keep = []; let s = q; NAMES().forEach(n => { s = s.split(n).join("\u0001" + (keep.push(n) - 1) + "\u0002"); }); const m = maskPII(s); return { t: m.t.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[+i]), n: m.n }; };

  /* ---------- 도배 막기 (자료 길잡이 도우미와 같은 셈 · 같은 저장 이름) ---------- */
  const LIM = { min: 6, ten: 20, day: 60, rest: [30, 120, 600] }, GK = "qp-ask-guard";
  const off = () => !!(window.QP_ASK_CHECK || navigator.webdriver), today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
  const gGet = () => { const g = load(GK, null) || {}, u = +g.u || 0; return g.d === today() ? { d: g.d, t: Array.isArray(g.t) ? g.t : [], n: +g.n || 0, s: +g.s || 0, u, w: g.w || "" } : { d: today(), t: [], n: 0, s: 0, u, w: "" }; };
  const left = () => { if (off()) return 0; const s = Math.ceil((gGet().u - Date.now()) / 1000); return s > 0 && s <= 3600 ? s : 0; };
  const rest = (sec, w) => { const g = gGet(); g.u = Date.now() + Math.min(sec, 3600) * 1000; g.t = []; g.w = w || ""; save(GK, g); };
  const count = ai => { if (off()) return ""; if (left()) return "rest"; const g = gGet(), now = Date.now(); if (ai && g.n >= LIM.day) return "day"; g.t = g.t.filter(x => x <= now && now - x < 600000);
    if (g.t.length >= LIM.ten || g.t.filter(x => now - x < 60000).length >= LIM.min) { g.s += 1; save(GK, g); rest(LIM.rest[Math.min(g.s, LIM.rest.length) - 1]); return "rest"; } g.t.push(now); if (ai) g.n += 1; save(GK, g); return ""; };
  const clean = raw => { let x = String(raw || "").normalize("NFC").replace(/[\u00AD\u115F\u1160\u200B-\u200F\u2028-\u202E\u2060-\u206F\u3164\uFEFF\uFFA0]/g, "").replace(/\s+/g, " ").trim().slice(0, 300); const m = /^(.{2,100}?)(?:\s?\1){2,}/.exec(x); if (m) { const one = m[1].trim(), tail = x.slice(m[0].length).trim(); if (one && one.startsWith(tail)) x = one; } x = x.replace(/([^\d])\1{4,}/g, "$1$1"); return { q: x, ok: /[가-힣]|\p{L}{2,}/u.test(x.replace(/[ㄱ-ㆎ]/g, "")) }; };
  const keyOf = q => q.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");
  const aiOff = () => { try { return localStorage.getItem("qp-ai-off") === "1"; } catch (e) { return false; } };

  /* ---------- 모습 ---------- */
  const LAMP = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='22.6' r='14' fill='%23F9DE9B' opacity='.75'/%3E%3Cpath d='M14.4 11.4a5.6 5.6 0 0 1 11.2 0' fill='none' stroke='%231F4C48' stroke-width='2' stroke-linecap='round'/%3E%3Cpath d='M13.6 12h12.8l2 3.8H11.6z' fill='%231F4C48' stroke='%231F4C48' stroke-width='1' stroke-linejoin='round'/%3E%3Crect x='12.6' y='15.8' width='14.8' height='14' rx='2.6' fill='%23FFFAEC' stroke='%231F4C48' stroke-width='2'/%3E%3Cpath d='M20 17.4c3 2.9 4.1 5 4.1 6.8a4.1 4.1 0 0 1-8.2 0c0-1.8 1.1-3.9 4.1-6.8z' fill='%23D98E1F'/%3E%3Cpath d='M20 22c1.4 1.4 1.9 2.4 1.9 3.3a1.9 1.9 0 0 1-3.8 0c0-.9.5-1.9 1.9-3.3z' fill='%23FFE9A8'/%3E%3Crect x='11' y='29.4' width='18' height='3.6' rx='1.8' fill='%231F4C48'/%3E%3C/svg%3E")`;
  const STAR = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 .5C10.9 7 13 9.1 19.5 10 13 10.9 10.9 13 10 19.5 9.1 13 7 10.9.5 10 7 9.1 9.1 7 10 .5Z' fill='%23F4B82C' stroke='%23fff' stroke-width='1.2' stroke-linejoin='round'/%3E%3C/svg%3E")`;
  /* 자료 길잡이 도우미(library.html의 .ask-…)와 같은 크기 · 같은 색. 어두운 화면에서는 이 방의 색을 따라가요 */
  const DARK = "--qp:#151311;--qs:#1E1B18;--qc:#262220;--qi:#F1ECE4;--qi2:#D9D2C7;--qm:#B3AA9E;--ql:#3B352E;--ql2:#5A5248;--qt:#2F6F6A;--qti:#8FD3C8;--qtt:#1B3430;--qw:#33291A;--qwi:#F0D9A6;--qwl:#6B5426";
  const CSS = `
.qa-box,.qa-fab,.qa-tip{--qp:#F6F3EC;--qs:#FBF9F5;--qc:#fff;--qi:#1B1A17;--qi2:#3A3731;--qm:#67625A;--ql:rgba(27,26,23,.16);--ql2:rgba(27,26,23,.34);--qt:#2F6F6A;--qti:#1F4C48;--qtt:#EDF4F2;--qw:#FCF1D9;--qwi:#54390D;--qwl:rgba(212,160,58,.55);--am-l:var(--ql);--am-l2:var(--ql2);--am-c:var(--qc);--am-i:var(--qi);--am-i2:var(--qi2);--am-m:var(--qm);--am-s:var(--qs);--am-t:var(--qtt);--am-ti:var(--qti);--am-w:var(--qwi);font-family:var(--sans)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .qa-box,:root:not([data-theme="light"]) .qa-fab,:root:not([data-theme="light"]) .qa-tip{${DARK}}}
:root[data-theme="dark"] .qa-box,:root[data-theme="dark"] .qa-fab,:root[data-theme="dark"] .qa-tip{${DARK}}
.qa-box [hidden],.qa-fab[hidden],.qa-box[hidden],.qa-tip[hidden]{display:none!important}
.qa-box button,.qa-fab{cursor:pointer;font-family:inherit}
.qa-fab{position:fixed;right:calc(14px + env(safe-area-inset-right,0px));bottom:calc(74px + env(safe-area-inset-bottom,0px));z-index:46;display:inline-flex;align-items:center;gap:8px;min-height:50px;padding:0 16px 0 8px;border:0;border-radius:999px;background:var(--qt);color:#fff;font-size:15px;font-weight:600;line-height:1;box-shadow:0 8px 22px rgba(27,26,23,.26)}
.qa-fab:hover,.qa-fab:focus-visible{background:#1F4C48}
.qa-ava{flex:none;width:40px;height:40px;margin-right:8px;border-radius:50%;background:#FDF3DC ${LAMP} center/32px no-repeat}.qa-fab .qa-ava{width:36px;height:36px;margin:0;background-size:29px}
.qa-box{position:fixed;z-index:60;right:24px;bottom:24px;display:flex;flex-direction:column;width:min(420px,calc(100vw - 32px));height:min(700px,calc(100dvh - 48px));container:qa/inline-size;background:var(--qp);color:var(--qi);border:1px solid var(--ql2);border-radius:18px;box-shadow:0 22px 56px rgba(27,26,23,.34);overflow:hidden;animation:qaIn .18s ease-out;word-break:keep-all;overflow-wrap:anywhere}
.qa-box.max{left:16px!important;top:16px!important;width:calc(100vw - 32px)!important;height:calc(100dvh - 32px)!important}.qa-box.max .qa-grip{display:none}
.qa-box.min{height:auto!important}.qa-box.min>:not(.qa-top){display:none!important}
.qa-top{display:flex;align-items:center;gap:2px;padding:9px 8px 9px 12px;background:#2F6F6A;color:#fff;cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none}
.qa-top>div{flex:1;min-width:0}.qa-top h2,.qa-top p{margin:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.qa-top h2{font-family:var(--serif);font-size:17px;font-weight:700;line-height:1.35}.qa-top p{color:#E4EFEC;font-size:12.5px;line-height:1.4}
.qa-top button{flex:none;min-height:36px;padding:0 12px;border:1px solid rgba(255,255,255,.5);border-radius:999px;background:none;color:#fff;font-size:13px;font-weight:600;line-height:1}.qa-top .qa-ic{display:inline-flex;align-items:center;justify-content:center;width:36px;padding:0;border:0;border-radius:10px}.qa-top svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round}.qa-top button:hover{background:rgba(255,255,255,.16)}
.qa-regs.in{margin-top:8px;padding:0!important;border:0;background:none}.qa-chips,.qa-regs{flex:none;display:flex;flex-wrap:wrap;gap:7px;padding:10px 12px;border-bottom:1px solid var(--ql);background:var(--qs)}
.qa-chips button,.qa-regs button{min-height:40px;padding:0 13px;border:1px solid var(--ql2);border-radius:999px;background:var(--qc);color:var(--qi2);font-size:14px;font-weight:500;line-height:1.3;white-space:nowrap}.qa-regs button{border-color:var(--ql)}.qa-regs button span{margin-left:3px;color:var(--qm);font-size:13px}
.qa-chips button:hover,.qa-regs button:hover{border-color:var(--qt)}.qa-chips button[aria-expanded="true"]{border-color:var(--qt);background:var(--qt);color:#fff}
.qa-log{position:relative;flex:1;min-height:0;display:flex;flex-direction:column;gap:16px;padding:16px 12px 22px;overflow-y:auto;overscroll-behavior:contain}
.qa-b{animation:qaUp .22s ease-out}.qa-b.me{align-self:flex-end;max-width:84%;padding:10px 15px;border-radius:18px 18px 5px 18px;background:#2F6F6A;color:#fff;font-size:15.5px;line-height:1.55}
.qa-b.bot{position:relative;min-width:0}.qa-b.say::before{content:"";position:absolute;left:0;top:1px;width:32px;height:32px;border-radius:50%;background:#FDF3DC ${LAMP} center/26px no-repeat;box-shadow:0 0 0 1px rgba(212,160,58,.45)}
.qa-say{width:fit-content;max-width:calc(100% - 41px);margin:0 0 10px 41px;padding:10px 14px;border:1px solid var(--ql);border-radius:5px 16px 16px 16px;background:var(--qc);font-size:15.5px;line-height:1.6}.qa-say:last-child{margin-bottom:0}
.qa-b.wait .qa-say{color:var(--qm)}.qa-b.wait::before{animation:qaLamp 1.5s ease-in-out infinite}
.qa-dots{display:inline-flex;gap:4px;margin-left:7px;vertical-align:2px}.qa-dots i{width:5px;height:5px;border-radius:50%;background:#D4A03A;animation:qaDot 1.2s ease-in-out infinite}.qa-dots i:nth-child(2){animation-delay:.15s}.qa-dots i:nth-child(3){animation-delay:.3s}
.qa-stop{min-height:34px;margin-left:41px;padding:0 13px;border:1px solid var(--ql2);border-radius:999px;background:none;color:var(--qi2);font-size:13.5px}
.qa-soon{padding:12px;border:1px solid var(--qwl);border-radius:18px;background:var(--qw)}.qa-soon>p{margin:0 2px 10px;color:var(--qwi);font-family:var(--serif);font-size:15.5px;font-weight:700;line-height:1.45}
.qa-lb{margin:16px 2px 0;color:var(--qi2);font-size:13.5px;font-weight:600}.qa-fine{margin:12px 2px 0;color:var(--qm);font-size:13px;line-height:1.6}
.qa-more{display:flex;flex-wrap:wrap;gap:7px;margin-top:10px}.qa-more button,.qa-hand,.qa-copy{min-height:40px;padding:8px 15px;border:1px solid rgba(47,111,106,.45);border-radius:20px;background:var(--qc);color:var(--qti);font-size:14.5px;font-weight:500;line-height:1.45;text-align:left}.qa-more button:hover,.qa-hand:hover,.qa-copy:hover{border-color:var(--qt);background:var(--qtt)}
.qa-hand{display:block;width:100%;margin-top:10px;border-radius:14px;background:var(--qtt);font-weight:600}.qa-hand small{display:block;margin-top:2px;color:var(--qi2);font-size:13px;font-weight:400}.qa-copy{margin-top:10px;border-color:var(--ql2);color:var(--qi2);font-size:13.5px}
.qa-risk{margin-bottom:8px;padding:14px 16px;border:1.5px solid #2F6F6A;border-radius:14px;background:var(--qtt);font-size:15px;line-height:1.65}.qa-risk b{display:block;margin-bottom:4px}.qa-call{display:flex;flex-wrap:wrap;gap:7px;margin-top:11px}.qa-call a{display:inline-flex;align-items:center;min-height:44px;padding:8px 16px;border-radius:999px;background:#2F6F6A;color:#fff;font-size:14.5px;font-weight:600;text-decoration:none}
.qa-lim{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 16px;border-top:1px solid var(--qwl);background:var(--qw);color:var(--qwi);font-size:14px;line-height:1.5}.qa-lim em{flex:none;font-size:17px;font-style:normal;font-weight:600;font-variant-numeric:tabular-nums}.qa-lim button{flex:none;min-height:36px;padding:0 14px;border:1px solid currentColor;border-radius:999px;background:none;color:inherit;font-size:13.5px;font-weight:600}
.qa-f{flex:none;margin:0;padding:10px 12px 4px;border-top:1px solid var(--ql);background:var(--qs)}.qa-in{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:end;padding:5px;border:1.5px solid var(--ql2);border-radius:16px;background:var(--qc)}.qa-in:focus-within{border-color:var(--qt);box-shadow:0 0 0 3px rgba(47,111,106,.16)}
.qa-f textarea{display:block;width:100%;height:42px;min-height:42px;max-height:132px;margin:0;padding:9px 10px;border:0!important;border-radius:0!important;background:none!important;color:var(--qi);font:400 16px/1.5 var(--sans);resize:none;overflow-y:hidden;outline:none}.qa-f textarea::placeholder{color:var(--qm);opacity:1}
.qa-f button{height:42px;padding:0 17px;border:0;border-radius:12px;background:#D4A03A;color:#1B1A17;font-size:15px;font-weight:600}.qa-f button:disabled{opacity:.5;cursor:default}
.qa-note{flex:none;margin:0;padding:3px 26px 10px 16px;background:var(--qs);color:var(--qm);font-size:12.5px;line-height:1.5}
.qa-grip{position:absolute;right:0;bottom:0;z-index:2;width:20px;height:20px;cursor:nwse-resize;touch-action:none;background:linear-gradient(135deg,transparent 0 50%,var(--ql2) 50% 57%,transparent 57% 68%,var(--ql2) 68% 75%,transparent 75% 86%,var(--ql2) 86% 93%,transparent 93%)}
html.qa-drag,html.qa-drag *{cursor:grabbing!important;user-select:none!important}html.qa-size,html.qa-size *{cursor:nwse-resize!important;user-select:none!important}
html.qa-open .ccfb-fab{display:none!important}
.qa-tip{position:fixed;z-index:46;max-width:calc(100vw - 24px);padding:9px 13px;border-radius:10px;background:#1B1A17;color:#fff;font-size:14px;font-weight:500;line-height:1.45;white-space:nowrap;box-shadow:0 8px 20px rgba(27,26,23,.25);pointer-events:none;animation:qaIn .25s ease-out}.qa-tip::after{content:"";position:absolute;top:50%;right:-5px;width:10px;height:10px;margin-top:-5px;background:#1B1A17;transform:rotate(45deg)}.qa-tip.up::after{top:auto;right:26px;bottom:-5px;margin-top:0}
.qa-fab.beat{transform-origin:50% 100%;animation:qaHop 1.2s ease-in-out 5}.qa-fab.beat::before,.qa-fab.beat::after{content:"";position:absolute;top:-9px;left:4px;width:17px;height:17px;background:${STAR} center/contain no-repeat;opacity:0;pointer-events:none;animation:qaTw 1.2s ease-in-out 5}.qa-fab.beat::after{top:-6px;right:2px;left:auto;width:12px;height:12px;animation-delay:.45s}
@container qa (min-width:640px){.qa-log{padding:22px max(20px,calc((100% - 800px)/2)) 30px}.qa-chips,.qa-regs,.qa-f,.qa-note,.qa-lim{padding-inline:max(20px,calc((100% - 800px)/2))}.am-its{grid-template-columns:repeat(2,minmax(0,1fr))}.qa-b.me{max-width:70%}}
@media (max-width:719px), (orientation:landscape) and (max-width:1024px) and (max-height:520px) and (any-pointer:coarse){.qa-box,.qa-box.max{top:var(--qa-top,0px)!important;right:0!important;bottom:auto!important;left:0!important;width:auto!important;height:var(--qa-vh,100dvh)!important;border:0;border-radius:0;box-shadow:none}.qa-top{cursor:auto}.qa-top button{min-height:40px}.qa-top .qa-ic{width:40px}.qa-top .pc,.qa-grip{display:none!important}html.qa-open,html.qa-open body{overflow:hidden}.qa-note{padding-right:16px;padding-bottom:calc(10px + env(safe-area-inset-bottom,0px))}}
.qa-subject{display:flex;align-items:center;gap:8px;border-radius:12px;background:var(--qtt);color:var(--qti);margin-bottom:8px;padding-left:10px}
.qa-subject img{width:34px;height:34px;object-fit:cover;border-radius:6px;flex:none}
.qa-subject select{min-width:0;flex:1;min-height:44px;font:500 15px/1.4 var(--sans);color:inherit;background:transparent;border:0;overflow:hidden;text-overflow:ellipsis;padding:0;opacity:1;-webkit-text-fill-color:currentColor;cursor:pointer}
.qa-subject select.single{appearance:none;cursor:default}
.qa-subject option{background:var(--qc);color:var(--qi)}
.qa-f .qa-subject button{height:44px;min-width:44px;padding:0;font-size:20px;background:transparent;color:inherit}
.qa-f .qa-subject button:hover{background:var(--ql)}
.qa-box .qa-topics{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 10px}
.qa-topics button{min-height:44px;padding:6px 12px;border-radius:22px;color:var(--qti);background:var(--qc);border:1px solid var(--ql2);font-size:15px}
.qa-topics button:hover{border-color:var(--qt);background:var(--qtt)}
.qa-b.me small{display:block;font-size:13px;color:#e4f3ef;margin-bottom:3px}
.qa-fact{display:block;white-space:pre-line}.qa-fact+.qa-fact{margin-top:10px}
.qa-fact b{display:block;color:var(--qti);font-weight:600}
.qa-box.has-subject .qa-b.hi,.qa-box:not(.has-subject) .qa-b.context-hi{display:none}
.qa-b.context-hi .qa-fine{margin-left:42px}
.qa-box .qa-in{border-color:var(--ql2)}.qa-f button#qaGo{min-height:44px}
.qa-box .qa-regs:not(.in){max-height:28%;overflow-y:auto}
.qa-box .qa-part{font-size:14px;color:var(--qti);font-weight:600;margin-bottom:6px}
#sheet .qa-fab{bottom:max(22px,env(safe-area-inset-bottom,0px))}
#sheet .qa-box,#sheet .qa-fab{letter-spacing:normal}
@media(min-width:720px){
 #sheet .reel .next{right:calc(10px + var(--qa-r,0px))}
 #sheet .reel .prev{left:calc(10px + var(--qa-l,0px))}
}
html.big #sheet .qa-box,html.big #sheet .qa-fab{zoom:calc(1 / 1.14)}
@media(max-width:719px), (orientation:landscape) and (max-width:1024px) and (max-height:520px) and (any-pointer:coarse){
 .qa-box:not(.max){top:auto!important;bottom:var(--qa-bottom,0px)!important;height:min(max(55dvh,352px),var(--qa-vh,100dvh))!important;border-radius:20px 20px 0 0;box-shadow:0 -5px 30px #171b1c30}
 .qa-box .qa-top button.qa-ic.pc#qaMax{display:inline-flex!important}
 .qa-box .qa-top{padding:7px 5px 7px 10px}.qa-top .qa-ava{width:32px;height:32px;background-size:26px;margin-right:5px}
 .qa-box .qa-chips{flex-wrap:nowrap;overflow-x:auto;padding:7px 10px}
 .qa-box .qa-chips button{min-height:44px;font-size:14px;padding:0 10px}
 .qa-box .qa-note{font-size:12px;padding-bottom:calc(6px + env(safe-area-inset-bottom,0px))}
 html.qa-open:not(.qa-full),html.qa-open:not(.qa-full) body{overflow:visible}
 .qa-box .qa-f{padding-top:7px}
 .qa-box .qa-topics{gap:4px;margin-bottom:5px}
 .qa-box .qa-topics button{font-size:14px;padding:4px 8px}
}
@media(max-width:719px) and (max-height:510px){.qa-box:not(.max){height:min(94dvh,var(--qa-vh,100dvh))!important}}
.qa-box.compact .qa-chips,.qa-box.compact .qa-regs:not(.in),.qa-box.compact .qa-note,.qa-box.compact .qa-top p{display:none}
.qa-box.compact .qa-f{padding-bottom:8px}
/* 행사 노트 안에서도 실제 입력창과 대화, 제한·보호 안내를 그대로 쓴다. */
#qaBox.fm-event:not([hidden]){position:fixed;inset:var(--qa-top,0px) 0 auto!important;margin:0!important;width:auto!important;height:var(--qa-vh,100dvh)!important;max-height:none!important;border:0;border-radius:0;box-shadow:none}
#qaBox.fm-event>:not(.fm-host),#qaBox.fm-event #qaSubject,#qaBox.fm-event .qa-b.context-hi,#qaBox.fm-event .qa-b.hi{display:none!important}
#qaBox.fm-event .fm-host{flex:1;min-height:0;width:100%;display:block;overflow:hidden}
html.qa-open:has(#qaBox.fm-event),html.qa-open:has(#qaBox.fm-event) body{overflow:hidden}
#qaBox.fm-event #qaLog{display:flex!important;min-height:0;height:100%;overflow-y:auto;box-sizing:border-box;background:var(--qp);padding:14px 12px 20px}
#qaBox.fm-event #qaF{min-width:0;box-sizing:border-box;margin:0;padding:0;border:0;background:none;grid-column:2;grid-row:1}
#qaBox.fm-event .qa-in{background:var(--qc);border:1px solid var(--ql2);border-radius:24px;gap:0;padding:0 1px 0 15px;min-width:0;align-items:center}
#qaBox.fm-event .qa-in:focus-within{border-color:var(--qt);box-shadow:0 0 0 2px #21655920}
#qaBox.fm-event #qaQ{font:400 16px/24px PCSans,'Malgun Gothic',sans-serif;box-sizing:border-box;min-height:44px;max-height:min(132px,28dvh);padding:10px 0;letter-spacing:-.02em}
#qaBox.fm-event #qaGo{border:0;width:44px;height:44px;min-height:44px;padding:0;display:grid;place-items:center;font-size:0;background:radial-gradient(circle,#20665b 55%,transparent 57%);color:white}
#qaBox.fm-event #qaQ:placeholder-shown{height:44px!important}
#qaBox.fm-event #qaGo svg{display:none}
#qaBox.fm-event #qaGo::before{content:"";width:19px;height:19px;background:center/100% no-repeat url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='white' stroke-linecap='round' stroke-linejoin='round' stroke-width='2.3'%3E%3Cpath d='M12 20V4M5 11l7-7 7 7'/%3E%3C/svg%3E")}
#qaBox.fm-event #qaLim{max-height:24dvh;overflow:auto;font-size:14px}
#qaBox.fm-event #qaLog .fm-intro{font:500 16px/1.55 PCSans,sans-serif;color:var(--qti);margin:0 auto;padding:8px}
#qaBox.fm-event #qaLog .fm-intro:not(:last-child){display:none}
#qaBox.fm-event #qaLog .fm-scope{margin:2px auto;color:var(--qm);font-size:14px}
#qaBox.fm-event .fm-large #qaLog .qa-say{font-size:19px}

@keyframes qaIn{from{opacity:0;transform:translateY(14px)}}@keyframes qaUp{from{opacity:0;transform:translateY(8px)}}
@keyframes qaLamp{0%,100%{box-shadow:0 0 0 1px rgba(212,160,58,.45),0 0 0 0 rgba(244,184,44,0)}50%{box-shadow:0 0 0 1px rgba(212,160,58,.8),0 0 18px 6px rgba(244,184,44,.6)}}
@keyframes qaDot{0%,60%,100%{transform:none;opacity:.45}30%{transform:translateY(-4px);opacity:1}}
@keyframes qaHop{0%,54%,100%{transform:translateY(0) scale(1,1)}8%{transform:translateY(0) scale(1.05,.93)}19%{transform:translateY(-9px) scale(.97,1.04)}29%{transform:translateY(0) scale(1.05,.94)}38%{transform:translateY(-5px) scale(.99,1.02)}47%{transform:translateY(0) scale(1.02,.97)}}
@keyframes qaTw{0%,100%{opacity:0;transform:scale(.2) rotate(0)}22%{opacity:1;transform:scale(1.1) rotate(45deg)}46%{opacity:0;transform:scale(.3) rotate(90deg)}}
@media (prefers-reduced-motion:reduce){.qa-box,.qa-b,.qa-tip,.qa-b.wait::before,.qa-dots i{animation:none}.qa-fab.beat{animation:none;outline:3px solid #D4A03A;outline-offset:3px}.qa-fab.beat::before,.qa-fab.beat::after{display:none}}
@media print{.qa-fab,.qa-box,.qa-tip{display:none!important}}`;

  /* ---------- 창 ---------- */
  document.head.insertAdjacentHTML("beforeend", `<style id="qaCss">${CSS}</style>`);
  const ic = p => `<svg viewBox="0 0 16 16" aria-hidden="true">${p}</svg>`, X = ic('<path d="M4 4l8 8M12 4l-8 8"/>'), MN = ic('<path d="M3 8.5h10"/>'), MX = ic('<rect x="3" y="3" width="10" height="10" rx="1.5"/>');
  document.body.insertAdjacentHTML("beforeend", `<button class="qa-fab" id="qaFab" type="button" aria-controls="qaBox" aria-expanded="false"><span class="qa-ava" aria-hidden="true"></span><span>${L("자료 도우미", "Ask the helper")}</span></button>
<span class="qa-tip" id="qaTip" role="status" hidden>${L("어디로 갈지, 무엇을 할지 적으면 골라 드려요", "Tell me what you need, and I'll pick places and events")}</span>
<div class="qa-box" id="qaBox" role="dialog" aria-modal="false" aria-labelledby="qaT" hidden>
  <div class="qa-top"><span class="qa-ava" aria-hidden="true"></span><div><h2 id="qaT">${L("절기와 그림 도우미", "Seasons & Art helper")}</h2><p>${L("시험판 · 이 방 자료 안에서만", "Trial · only from this room")}</p></div>
    <button type="button" id="qaNew">${L("새 대화", "New")}</button><button type="button" class="qa-ic pc" id="qaMin" aria-label="${L("창 접기", "Minimize")}">${MN}</button><button type="button" class="qa-ic pc" id="qaMax" aria-label="${L("창 크게", "Enlarge")}">${MX}</button><button type="button" class="qa-ic" id="qaX" aria-label="${L("도우미 닫기", "Close")}">${X}</button></div>
  <div class="qa-chips" role="group" aria-label="${L("바로 보기", "Quick looks")}"><button type="button" data-qa="soon">${L("다가오는 행사", "Coming up")}</button><button type="button" id="qaRegT" aria-expanded="false" aria-controls="qaReg">${L("지역으로 찾기", "By region")} <span aria-hidden="true">▾</span></button><button type="button" data-qa="season">${L("이번 절기", "This season")}</button></div>
  <div class="qa-regs" id="qaReg" role="group" aria-label="${L("지역 고르기", "Choose a region")}" hidden></div>
  <div class="qa-log" id="qaLog" role="log" aria-live="polite"></div>
  <div class="qa-topics" id="qaSubjectQuick" hidden></div>
  <div class="qa-lim" id="qaLim" role="status" hidden></div>
  <form class="qa-f" id="qaF"><div class="qa-subject" id="qaSubject" hidden><img alt="" hidden><select aria-label="${L("함께 보는 자료", "Current material")}"></select><button type="button" aria-label="${L("자료 연결 해제", "Detach material")}" title="${L("자료 연결 해제", "Detach material")}">×</button></div><div class="qa-in"><textarea id="qaQ" rows="1" maxlength="300" enterkeyhint="send" aria-label="${L("찾는 것을 적기", "What are you looking for?")}" placeholder="${L("어디로, 누구와, 언제 가시나요?", "Where, with whom, and when?")}"></textarea><button type="submit" id="qaGo">${L("보내기", "Send")}</button></div></form>
  <p class="qa-note">${L("고르는 일만 AI가 하고, 안내는 이 방에 적힌 그대로예요.", "AI only does the picking. The details come from this room.")}</p>
  <span class="qa-grip" id="qaGrip" aria-hidden="true"></span>
</div>`);
  const box = $q("#qaBox"), fab = $q("#qaFab"), logEl = $q("#qaLog"), inp = $q("#qaQ"), lim = $q("#qaLim"), go = $q("#qaGo"), FULL = matchMedia("(max-width:719px), (orientation:landscape) and (max-width:1024px) and (max-height:520px) and (any-pointer:coarse)");
  const context = FEEL_CONTEXT.mount(M, en, L, box, fab);
  const topics = $q("#qaSubjectQuick");
  const same = el => { if (typeof keepSize === "function") keepSize(el); el.__mfs = 1; };   /* 휴대폰판이 글씨를 제각각 키우지 않게 */
  same(box); same(fab); same($q("#qaTip"));
  const add = (who, html) => { const el = document.createElement("div"); el.className = "qa-b " + who + (who !== "me" && html.includes('class="qa-say"') ? " say" : ""); el.innerHTML = html; if (who === "me" || who === "bot" || who === "bot wait") mobile?.showChat(); pcDesk?.beforeBubble(who); logEl.appendChild(el); if (typeof guardImgs === "function") guardImgs(el); same(el);
    let top = el; for (let p = el.previousElementSibling; p; p = p.previousElementSibling) if (p.classList.contains("me")) { top = p; break; }
    logEl.scrollTop = who === "bot" ? Math.max(0, top.offsetTop - 10) : who === "bot hi" ? 0 : logEl.scrollHeight; return el; };
  const say = s => `<p class="qa-say">${esc(s)}</p>`;
  const cards = M.cards;
  const subjectText = (s, q) => (s ? "<small>"+esc(s.label)+"</small>" : "") + esc(q);
  const factsHtml = (rows, subject, q) => pcDesk ? pcDesk.factsHtml(rows,subject,q) : '<div class="qa-say">'+rows.map(([label,text]) =>
    '<span class="qa-fact">'+(label ? '<b>'+esc(label)+'</b>' : '')+esc(text)+'</span>').join("")+'</div>';
  const share = picks => [L("함께 살펴볼 곳과 행사예요", "Places and events to look at together"), M.share(picks), "", L("그림과 질문 노트 '절기와 그림'의 AI 도우미가 골랐어요.", "Picked by the AI helper of 'Seasons & Art'.")].join("\n");
  /* 자료 길잡이 도우미로 이어 주기 */
  let lastQ = "";
  const hand = `<button type="button" class="qa-hand" data-qa="lib">${L("자료 길잡이 도우미에게 이어서 물어보기 →", "Ask the library helper the same question →")}<small>${L("영상 · 책 · 기사와 어려운 물음은 그쪽에서 찾아 드려요", "It finds videos, books, and help with hard questions")}</small></button>`;
  const toLib = () => { try { sessionStorage.setItem("qp-ask-next", JSON.stringify({ q: lastQ, t: Date.now() })); } catch (e) {} location.href = new URL("library.html" + (en ? "?lang=en&ask=1" : "?ask=1"), document.baseURI).href; };
  /* 보호가 먼저: 자료 길잡이 도우미와 같은 낱말표 · 같은 전화 */
  /* 2026-12-28 지훈님 요청(14:06): 1388은 휴대전화로 걸 때 지역번호가 있어야 해서(성평등가족부 누리집) 누르면 바로 이어지게 문자로 잇는다. 자료 길잡이와 같다 */
  const TEXT1388 = ["sms:1388", "1388에 문자 보내기"], tel = ([n, l]) => /^sms:/.test(n) ? `<a href="${n}">${esc(l)}</a>` : `<a href="tel:${n}">${esc(l)} ${L("전화", "· call")}</a>`;
  const CALL = { abuse: [["112", "112 아동학대 신고"]], self: [["109", "109 자살예방상담"], TEXT1388], mental: [["15770199", "1577-0199 정신건강위기상담"]], gamble: [["1336", "1336 도박문제 상담"]], adult: [["112", "112 신고"], TEXT1388] };
  /* 낱말표의 글은 선생님에게 하는 말('아이가 위험해 보이면 …')이라, 자기 이야기를 적은 분께는 이 글로 바꿔 보여 준다(글은 ask-heart.js의 '본인' 안내를 줄인 것) */
  const OWN = {
    self: ["혼자 버티지 않으셨으면 해요", "적어 주셔서 고마워요. 109는 24시간 전화를 받아요. 가까운 사람에게 곁에 있어 달라고도 말해 주세요. 지금 위험하면 119나 112에 전화해 주세요."],
    abuse: ["참아야 하는 일이 아니에요", "때리거나 위협하거나 몸을 함부로 만지는 일은 글쓴 분 잘못이 아니에요. 지금 위험하면 112에 전화해 주세요. 말하기 어려우면 문자로도 신고가 돼요."],
    mental: ["혼자 견디지 않으셔도 돼요", "많이 무서우셨을 거예요. 1577-0199는 24시간 전화를 받아요. 가족이나 가까운 분에게도 알려 주세요. 지금 위험하다고 느껴지면 119나 112에 전화해 주세요."],
    adult: ["혼자 나가지 않으셨으면 해요", "어른이 비밀로 하고 만나자거나 사진을 보내 달라고 하면, 믿을 만한 다른 어른에게 먼저 알려 주세요. 이미 무슨 일이 있었어도 글쓴 분 잘못이 아니에요. 112에 신고할 수 있어요."]
  }, OWNCALL = { abuse: [["112", "112 신고"], ["sms:112", "112에 문자 보내기"], TEXT1388] };
  const own = q => !!CARE && !CARE.maybeText(q) && !/아이|학생|제자|애가|애는|유치부|유년부|초등|중등|고등부|청소년|딸|아들|친구|조카|(?:대요|래요|냬요|대서)(?![가-힣])|[다라]고\s*(?:해|했|말|하)/.test(q);
  const riskHtml = (rs, q = "") => rs.map(r => { const x = own(q) && OWN[r.k], calls = x && OWNCALL[r.k] || CALL[r.k] || [];
    return `<div class="qa-risk" role="note"><b>${x ? esc(x[0]) : `${L("보호가 먼저예요", "Safety first")} · ${esc(r.short)}`}</b>${esc(x ? x[1] : r.text)}${calls.length ? `<span class="qa-call">${calls.map(tel).join("")}</span>` : ""}</div>`; }).join("");
  /* 그림이나 성경 이야기를 물었는데 멈췄을 때 이어 가는 단추. 실제로 겪는 일로 읽히는 말에는 보이지 않는다 */
  const onward = q => CARE && CARE.maybeText(q) ? `<div class="qa-more"><button type="button" data-story data-ask="${esc(q)}">그림이나 성경 이야기를 물은 거예요</button></div>` : "";
  /* 그림 속 인물의 죽음을 물은 말은 답하되, 묻는 분의 마음이 힘들 때를 위해 번호를 함께 보인다 */
  const careNote = q => { const s = CARE && CARE.careLine(q); return s ? `<p class="qa-fine">${esc(s)}</p>` : ""; };

  /* ---------- 글 쓰지 않고 바로 보기 ---------- */
  const soon = n => MAKE.map(m => [m, nextDate(m, TODAY)]).filter(([, d]) => near(d, n)).sort((a, b) => a[1] - b[1]).map(([m]) => item("m-" + m.id));
  const COURSE_OF = { advent: "advent", christmas: "christmas", lent: "lent", easter: "easter" };
  /* 이번 절기: 이번 주 그림 · 코스 · 곧 할 수 있는 행사 둘 */
  const seasonItems = () => { const k = CUR.key, c = k === "ordinary" || k === "pentecost" ? (TODAY.getMonth() < 4 ? "afterEpiphany" : "afterPentecost") : COURSE_OF[k], s = SEASONS[k], wk = M.SCENES.filter(x => x.d && x.d - TODAY >= -86400000 && x.d - TODAY <= 8 * 86400000)[0];
    return [wk ? item("s-" + wk.id) : s.art ? item("a-" + s.art) : null, item("c-" + c), ...MAKE.filter(m => (m.seasons || []).includes(k) && near(nextDate(m, TODAY), 60)).slice(0, 2).map(m => item("m-" + m.id))].filter(Boolean); };
  function quick(k) {
    pcDesk?.part();   /* '다가오는 행사' · '이번 절기' · 지역은 지금 보는 그림과 상관없는 목록이라 넓게 보여 준다 (2026-12-23) */
    if (k === "soon") { const l = soon(45); add("me", esc(L("다가오는 행사를 보여 주세요", "Show me what's coming up"))); add("bot", say(l.length ? L("앞으로 한 달 반 안에 할 수 있는 행사예요.", "These events fall within the next six weeks.") : L("한 달 반 안에 정해진 행사는 없어요. 언제든 할 수 있는 활동부터 보여 드릴게요.", "Nothing is set for the next six weeks, so here are activities for any time.")) + cards(l.length ? l.slice(0, 4) : [item("m-illum"), item("m-treasure")].filter(Boolean))); }
    else if (k === "season") { const s = SEASONS[CUR.key].name; add("me", esc(L(`${s}에 볼 것을 보여 주세요`, `Show me ${s}`))); add("bot", say(L(`지금은 ${s}이에요. 코스와 그림, 곧 할 수 있는 행사를 놓았어요.`, `It is ${s} now. Here are a course, a painting, and events coming up.`)) + cards(seasonItems())); }
    else if (k.startsWith("r:")) { const r = k.slice(2), x = M.regionList(r); add("me", esc(L(`${x.n}에 가 볼 곳을 보여 주세요`, `Show me places in ${x.n}`)));
      add("bot", say(x.say) + cards(x.all) + (typeof EVPAGE !== "undefined" && EVPAGE ? "" : `<div class="qa-more"><button type="button" data-qa="map:${r}">${L("지도에서 보기", "See on the map")}</button></div>`)); }
  }
  /* 2026-12-23 지훈님 요청(22:57 행사 내용 손보기): 예시 물음 가운데 하나는 지금 때에 맞춘다. 12월 23일에도 이미 지난 '성탄 전 주일'이 그대로 떠 있었다 */
  const TIMELY = (() => { const y = TODAY.getFullYear(), at = FD.at, xmas = at(y, 11, 25), before = FD.add(xmas, -((xmas.getDay() + 6) % 7 + 1)), E = FD.easter(y), t = TODAY;
    return t < at(y, 1, 1) ? [["새해에 할 행사", "새해에 아이들과 할 만한 행사가 있나요?"], ["Something for the new year", "Is there an event we could do with children in the new year?"]]
      : t < FD.add(E, -7) ? [["사순절에 할 활동", "사순절에 아이들과 할 만한 활동이 있나요?"], ["Something for Lent", "Is there an activity we could do with children during Lent?"]]
      : t <= E ? [["부활절에 할 행사", "부활절에 아이들과 할 만한 행사가 있나요?"], ["Something for Easter", "Is there an event we could do with children at Easter?"]]
      : t <= FD.add(E, 49) ? [["성령강림절에 할 행사", "성령강림절에 아이들과 할 만한 행사가 있나요?"], ["Something for Pentecost", "Is there an event we could do with children at Pentecost?"]]
      : t < at(y, 8, 1) ? [["여름에 할 활동", "7월과 8월에 아이들과 할 만한 활동이 있나요?"], ["Something for the summer", "Is there an activity we could do with children in July and August?"]]
      : t < at(y, 10, 22) ? [["추수감사절에 할 행사", "추수감사절에 아이들과 할 만한 행사가 있나요?"], ["Something for Thanksgiving", "Is there an event we could do with children at Thanksgiving?"]]
      : t <= before ? [["성탄 전 주일에 할 행사", "성탄 전 주일에 아이들과 할 만한 행사가 있나요?"], ["Something for the Sunday before Christmas", "Is there an event we could do on the Sunday before Christmas?"]]
      : [["연말에 할 행사", "올 연말에 아이들과 할 만한 행사가 있나요?"], ["Something for the end of the year", "Is there an event we could do with children at the end of the year?"]]; })();
  const EX = en ? [["A day trip in Jeonju with children", "Where could we go for a day in Jeonju with elementary school children?"], TIMELY[1], ["Where can we go on a Sunday afternoon?", "Where in Seoul can we go on a Sunday afternoon after church?"]]
    : [["초등부와 전주 하루 나들이", "초등부 아이들과 전주에 하루 나들이 가려는데 어디가 좋을까요?"], TIMELY[0], ["주일 오후, 서울에서 갈 곳", "주일 예배 마치고 오후에 서울에서 중고등부와 갈 만한 곳이 있나요?"]];
  function intro() {
    if (pcDesk) return pcDesk.intro();
    const s = soon(9).slice(0, 2);
    const hi=add("bot context-hi",say(L("보고 계신 자료에서 무엇이 궁금하세요?", "What would you like to know about this item?")));
    hi.append(topics);
    topics.style.marginLeft="41px";
    hi.insertAdjacentHTML("beforeend",'<p class="qa-fine">'+L("자료는 입력창 위에서 바꿀 수 있어요. 직접 넣은 사진과 설명은 이 기기에만 남아요. 아이 이름은 적지 말아 주세요.", "Change the item above the text box. Your own photos and captions stay on this device. Please omit children’s names.")+'</p>');
    add("bot hi", say(L("어디로 갈지, 무엇을 할지 찾고 계세요? 적어 주시면 이 방에 있는 곳과 행사, 그림 안에서 골라 드려요.", "Looking for somewhere to go or something to do? Tell me, and I'll pick from the places, events, and art in this room."))
      + (s.length ? `<section class="qa-soon"><p>${L("곧 다가와요", "Coming up soon")}</p>${cards(s)}</section>` : `<section class="qa-soon"><p>${L("이번 절기", "This season")}</p>${cards(seasonItems().slice(0, 2))}</section>`)
      + `<h3 class="qa-lb">${L("이렇게 물어보셔도 돼요", "You could ask")}</h3><div class="qa-more">${EX.map(([b, q]) => `<button type="button" data-ask="${esc(q)}">${esc(b)}</button>`).join("")}</div><p class="qa-fine">${L("학교 · 반 · 전화번호 · 주소 · 교회 이름은 보내기 전에 가려요. 아이 이름은 적지 말아 주세요.", "School, class, phone numbers, and addresses are hidden before sending. Please don't write a child's name.")}</p>`); }
  const regBtns = M.regionsOn.map(([k, n, c]) => `<button type="button" data-qa="r:${k}">${esc(n)}<span>${c}</span></button>`).join(""); $q("#qaReg").innerHTML = regBtns;

  /* ---------- 알림 줄 ---------- */
  let bT = 0, bI = 0; const barHide = () => { clearTimeout(bT); clearInterval(bI); lim.hidden = true; lim.innerHTML = ""; };
  const bar = (html, stay) => { barHide(); lim.innerHTML = html; lim.hidden = false; same(lim); if (!stay) bT = setTimeout(barHide, 8000); };
  const barRest = () => { if (!left()) return; bar(`<span><b>${L("잠깐 쉬어 가요.", "Let's take a short break.")}</b> ${L("시간이 되면 다시 물어보실 수 있어요.", "You can ask again when the time is up.")}</span><em aria-hidden="true"></em>`, true);
    const tick = () => { const s = left(); if (!s) { barHide(); if (!busy) go.disabled = false; return; } go.disabled = true; const e = lim.querySelector("em"); if (e) e.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }; tick(); bI = setInterval(tick, 500); };
  const barOff = () => bar(`<span>${L("이 기기에서는 AI를 꺼 두셨어요. 적으신 글은 어디로도 보내지 않아요.", "AI is turned off on this device. Nothing you write is sent anywhere.")}</span><button type="button" data-qa="aion">${L("다시 켜기", "Turn on")}</button>`, true);
  const size = () => { inp.style.height = "auto"; inp.style.height = Math.min(inp.scrollHeight, 132) + "px"; inp.style.overflowY = inp.scrollHeight > 132 ? "auto" : "hidden"; };

  /* ---------- 묻고 답하기 ---------- */
  const BOOKS = L(/영상|유튜브|책|도서|기사|자료집|누리집/, /video|youtube|book|article|website/i);   /* 영상 · 책을 찾는 물음은 곧장 자료 길잡이 도우미로 */
  /* 2026-12-23 지훈님 요청(22:44 '디자인 개선할만한 부분들 있을까요?'): 화면의 그림을 가리키는 듯한 말이면 답을 못 찾아도 그림을 접지 않는다 */
  const POINTS = /(^|\s)[이저그]\s+[가-힣]|누구|왼쪽|오른쪽|가운데|배경|무슨 뜻|왜 이렇게/;
  let busy = false, last = null, ctl = null;
  function partHtml(x) {
    const sy = x.say || (x.picks.length ? "" : L("아직 여기에 맞는 것이 없어요.", "Nothing here fits yet."));
    return (sy ? say(sy) : "") + (x.picks.length ? cards(x.picks) + `<button type="button" class="qa-copy" data-qa="copy">${L("단톡방에 보낼 글로 복사", "Copy for your group chat")}</button>` : "") + M.goneLine(x.c) + (x.regs ? `<p class="qa-fine">${L("지역을 고르시면 그곳만 모아 보여 드려요.", "Choose a region to see only the places there.")}</p><div class="qa-regs in">${regBtns}</div>` : "");
  }
  /* noteFor: 그림 속 인물의 죽음을 물은 말이면 답이 끝난 뒤 상담 번호 한 줄을 붙인다 · asStory: '성경 이야기를 물은 거예요'를 눌러 이어 묻는 말 (2026-12-28 지훈님 요청 14:06) */
  const URGENT = ["self", "abuse", "mental", "adult"];
  let noteFor = "";
  async function run(raw, topic, fromList, asStory) { await runOnce(raw, topic, fromList, asStory); const s = noteFor && careNote(noteFor); noteFor = ""; if (s) add("bot", s); }
  async function runOnce(raw,topic="",fromList=false,asStory=false) {
    if (busy) return; const c = clean(raw), q = c.q; if (!q) return; lastQ = q;
    const rs = risks(q).filter(r => !asStory || !URGENT.includes(r.k)), urgent = rs.some(r => URGENT.includes(r.k)), keep = () => { inp.value = q; size(); };
    /* 지금 도움이 급한 말이면 AI에게 묻지 않고 보호 안내와 전화부터 — 나들이를 고르는 도우미가 나설 때가 아니에요 */
    if (urgent) { add("me", esc(q)); add("bot", riskHtml(rs, q) + (onward(q) || hand)); inp.value = ""; size(); return; }
    const attached = fromList ? null : context.contextForSend();
    const nearPlace = attached?.kind==="go" && /근처|주변|가까운|nearby/i.test(q);
    const nearby = nearPlace && (!attached.facts.near || /다른|추천|찾아|유모차|휠체어|무료|주일|요일|another|find|free|Sunday/i.test(q));
    const fields = attached && !rs.length && !nearby ? context.answer(attached,q,nearPlace ? "near" : topic) : null;
    const subject = fields ? attached : null;
    if (fields?.length) {
      if (!topic) { inp.value=""; size(); context.sent(); }
      noteFor = q; add("me",subjectText(subject,q)); add("bot",factsHtml(fields,subject,q));
      mobile?.answer(fields,subject,topic);
      last=null;
      return;
    }
    if (aiOff()) { keep(); barOff(); return; }
    if (!c.ok) { if (count(false)) barRest(); else bar(L("어디로, 누구와 가시는지 한 문장만 적어 주세요.", "Please write one sentence about where and with whom.")); return; }
    const key = (subject?.stamp || (nearby ? attached.key : ""))+"|"+keyOf(q); if (last && last.key === key && last.el.isConnected) { if (count(false)) { barRest(); return; } inp.value = ""; size(); pcDesk?.showChat(); mobile?.showChat(); logEl.scrollTop = Math.max(0, (last.el.previousElementSibling || last.el).offsetTop - 10); bar(L("조금 전에 답해 드린 물음이에요. 그 답을 다시 보여 드려요.", "You just asked this. Here is that answer again.")); return; }
    const no = count(true); if (no) { keep(); if (no === "day") bar(L("오늘은 AI가 답할 수 있는 만큼 다 답해 드렸어요. 위의 단추로는 계속 보실 수 있어요.", "That's all the AI can answer today. The buttons above still work."), true); else barRest(); return; }
    busy = true; barHide(); inp.value = ""; size(); go.disabled = true; const m = hide(q);
    if (!subject && !nearby && !rs.length && (fromList || !POINTS.test(q))) pcDesk?.part();   /* 지금 보는 자료와 상관없는 물음: 그림을 접고 답을 넓게 (까닭은 feel-context.js의 part) */
    context.sent(); noteFor = q; add("me", subjectText(subject || (nearby ? attached : null),q)); if (rs.length) add("bot", riskHtml(rs, q));
    const wait = add("bot wait", `<p class="qa-say">${L("이 방에서 고르는 중이에요…", "Looking through this room…")}<span class="qa-dots" aria-hidden="true"><i></i><i></i><i></i></span></p><button type="button" class="qa-stop" data-qa="stop">${L("멈추기", "Stop")}</button>`);
    const ct = ctl = new AbortController(); ct.end = w => { ct.why = w; ct.abort(); }; const late = setTimeout(() => ct.end("late"), WAIT); let j = null, err = "", sec = 0, why = "";
    let sort = null, ans = [], selected = null;
    const parts=[];
    const onPart = x => {
      if(ct.signal.aborted || !wait.isConnected) return;
      const tag={go:L("가 볼 곳","Places"),make:L("행사","Activities"),art:L("그림","Art")}[x.k];
      const el=document.createElement("div");
      el.className="qa-b bot";
      el.innerHTML='<div class="qa-part">'+esc(tag)+'</div>'+partHtml(x);
      el._share=x.picks.length?share(x.picks):"";
      wait.before(el);same(el);parts.push(el);
      if (parts.length===1) logEl.scrollTop=Math.max(0,el.previousElementSibling.offsetTop-10);
      wait.querySelector(".qa-say").firstChild.textContent=L("나머지 자료도 확인하고 있어요…","Checking the remaining materials…");
    };
    const bad = d => { sec = +d.retry_after || 0; why = String(d.reason || ""); err = why === "total" ? L("오늘 이 사이트의 AI가 답할 수 있는 횟수를 다 썼어요. 내일 다시 물어봐 주세요.", "This site's AI has reached today's limit. Please try again tomorrow.") : d.error === "rate_limited" ? L("지금 묻는 사람이 많아요. 조금 뒤에 다시 해 주세요.", "Many people are asking now. Please try again soon.") : L("AI가 지금 답하지 못했어요.", "The AI could not answer just now."); };
    if (!AI) err = L("이 주소에서는 AI를 쓸 수 없어요.", "AI is not available at this address.");
    else try {
      /* 1) 무엇을 · 어디서 · 언제(짧은 지시 글) 2) 사이트가 거르기 3) 거른 목록에서 고르기 — 까닭은 ask-more.js 맨 위 */
      const askText = nearby ? attached.name+" · "+m.t : m.t;
      /* 2026-12-28 올린 뒤 확인하다 고침: '엘리야가 죽고 싶다고 했던 장면 그림 있나요?'를 AI가 위급하다고 읽어서, 성경 이야기를 물은 말이면 한 줄 알려 준다. 판단은 그대로 AI가 한다 */
      const told = !CARE ? "" : asStory ? "그림이나 성경 이야기를 물은 말이라고 확인했다. 낱말만으로 급하다고 보지 않는다." : CARE.forAI(q);
      const question = M.sortPrompt(askText, subject || nearby ? null : log[log.length-1]) + (told ? "\n(참고) " + told : "");
      const r = await post(subject ? question+"\n"+context.prompt(subject,m.t) : question, ct.signal).catch(e => { if (ct.why) throw e; return { ok: true, j: null }; });
      if (!r.ok) bad(r.d);
      else { sort = r.j ? M.settle(M.readSort(r.j), q, log[log.length - 1]) : { kinds: M.guess(q), regions: [], months: [], abroad: false }; if (!r.j && !sort.kinds.length) sort.kinds = ["go"];
        if (subject && !sort.care) selected = context.selected(subject,r.j);
        if (nearby && !sort.care) {
          const place = PLACES.find(x=>x.id===attached.id);
          sort.kinds=["go"];sort.abroad=!!place.abroad;sort.regions=place.r?[place.r]:[];
        }
        sort.ask = sort.kinds.length === 1 && sort.kinds[0] === "res";   /* 자료만 찾는 물음: 같은 물음을 여는 그림만 찾아 보고, 나머지는 자료 길잡이 도우미로 */
        const w = wait.querySelector(".qa-say"), names = { go: L("가 볼 곳", "places"), make: L("행사", "events"), art: L("그림", "paintings") }, wn = [sort.regions.map(M.regName).join(" · "), sort.ask ? names.art : sort.kinds.filter(k => k !== "res").map(k => names[k]).join(" · ")].filter(Boolean).join(" ");
        if (w && w.firstChild && wn) w.firstChild.textContent = L(`${wn}에서 고르는 중이에요…`, `Choosing from ${wn}…`);
        if (!selected && sort.kinds.length && sort.care !== "now" && !(sort.ask && BOOKS.test(q))) ans = await M.answer({ q:nearby ? askText : q, text:askText, sort, past:nearby ? [] : log.slice(-3), post, sig: ct.signal, onPart: sort.care ? null : onPart }).catch(e => { if (e.d) { bad(e.d); return []; } throw e; }); } }
    catch (e) { err = ct.why === "stop" ? L("멈췄어요.", "Stopped.") : ct.why ? L("답이 너무 늦어져서 멈췄어요.", "It took too long, so I stopped.") : navigator.onLine === false ? L("인터넷이 끊겨 있어요.", "You are offline.") : L("AI가 지금 답하지 못했어요.", "The AI could not answer just now."); }
    clearTimeout(late); if (ct.why === "new") { noteFor = ""; return; } wait.remove(); busy = false; ctl = null; go.disabled = false; if (sec && why !== "total" && !off()) { rest(sec, why); barRest(); }
    if (selected && !err) { const el=add("bot",factsHtml(selected,subject,q));mobile?.answer(selected,subject);last={key,el};return; }
    if (parts.length && ct.why) { add("bot",say(err || L("나머지 조회를 멈췄어요.","Stopped the remaining search."))); return; }
    if (err) { add("bot", say(`${err} ${L("위의 '지역으로 찾기'나 '다가오는 행사'로 보셔도 돼요.", "You can also use the buttons above.")}`) + (why === "total" ? "" : `<div class="qa-more"><button type="button" data-retry data-ask="${esc(q)}">${L("다시 물어보기", "Ask again")}</button></div>`)); return; }
    /* 낱말로는 못 잡았지만 지금 도움이 급한 아이 이야기면: 나들이나 그림 대신 도움 받을 곳부터 */
    if (sort.care === "now") { add("bot", (rs.length ? "" : `<div class="qa-risk" role="note"><b>${L("보호가 먼저예요", "Safety first")}</b>${L("아이의 안전부터 살펴 주세요. 혼자 판단하지 마시고 담당 교역자, 그리고 아래 기관과 함께 의논해 주세요.", "Please look after the child's safety first. Do not decide alone; talk with your pastor and the organizations below.")}<span class="qa-call">${[["112", L("112 아동학대 신고", "112 child abuse report")], ["109", L("109 자살예방상담", "109 suicide prevention")], [TEXT1388[0], L(TEXT1388[1], "Text 1388 youth counseling")]].map(tel).join("")}</span></div>`) + hand); return; }
    /* 마음이 오래 힘든 아이 이야기면: 곳이나 그림은 찾아 드리되, 혼자 돕지 않게 도움 받을 곳을 먼저 */
    if (sort.care === "heart" && !rs.length) add("bot", `<div class="qa-risk" role="note"><b>${L("함께 도울 분이 필요해요", "Please do not help alone")}</b>${L("마음이 오래 힘든 아이는 나들이나 활동만으로 돕기 어려워요. 담당 교역자, 보호자와 함께 나누고 청소년상담 1388에도 물어봐 주세요.", "A child who has been struggling for a long time needs more than an outing or an activity. Please share this with your pastor and the parents, and ask youth counseling (1388).")}<span class="qa-call">${tel([TEXT1388[0], L(TEXT1388[1], "Text 1388 youth counseling")])}</span></div>` + (sort.kinds.includes("res") ? "" : hand));
    if (!sort.kinds.length) { add("bot", say(L("이 도우미는 가 볼 곳과 행사, 그림을 찾는 일만 도와요. 아이의 고민이나 물음은 자료 길잡이 도우미가 도와드려요.", "This helper only looks for places, events, and paintings. The library helper can help with a child's worries and questions.")) + hand); return; }
    log.push({ q: m.t.slice(0, 120), names: ans.flatMap(x => x.picks.map(p => p.it.name)), kinds: sort.kinds, regions: sort.regions, months: sort.months, fq: sort.fq });
    /* 자료를 찾는 물음: 같은 물음을 여는 그림이 있으면 그 그림과 함께, 없으면 곧장 자료 길잡이 도우미로 */
    if (sort.ask && !ans.some(x => x.picks.length)) ans = [{ k: "ask", picks: [], more: [], say: L("영상 · 책이나 아이의 물음에 답하는 일은 자료 길잡이 도우미가 찾아 드려요.", "The library helper can find videos and books, and help you answer a child's question."), c: { gone: [] } }];
    const more = [...new Set(ans.flatMap(x => x.more))].slice(0, 3), all = sort.regions.length === 1 && M.regionsOn.find(x => x[0] === sort.regions[0]); let el = null;
    const tail = (sort.kinds.includes("res") ? hand : "") + ((more.length || all) ? `<div class="qa-more">${all && all[2] > 1 ? `<button type="button" data-qa="r:${all[0]}">${esc(L(`${all[1]} ${all[2]}곳 모두 보기`, `All ${all[2]} places in ${all[1]}`))}</button>` : ""}${more.map(y => `<button type="button" data-ask="${esc(y)}">${esc(y)}</button>`).join("")}</div>` : "");
    if(parts.length) {
      el=parts[parts.length-1];el.insertAdjacentHTML("beforeend",tail);
    } else ans.forEach((x,i)=>{
      el=add("bot",partHtml(x)+(i===ans.length-1?tail:""));
      el._share=x.picks.length?share(x.picks):"";
    });
    el.dataset.sort = [sort.kinds.join("+"), sort.regions.join("+"), sort.months.join("+")].join("|");   /* 점검 도구가 읽어요 */
    last = ans.some(x=>x.failed) ? null : { key, el };
    if (!FULL.matches && (document.activeElement === document.body || document.activeElement === go)) inp.focus({ preventScroll: true });
  }

  /* ---------- 여닫기 · 옮기기 · 크기 (컴퓨터) ---------- */
  const WK = "qp-ask-win-feel", num = v => parseFloat(v) || 0; let pushed = false, opened = false;
  // 창을 이동하거나 줄여도 사진 넘김 단추를 창 바깥에 둔다.
  const alignArrows = () => {
    const sheet=$q("#sheet"), reel=sheet.open && sheet.querySelector(".reel");
    if (!reel) return;
    const b=box.getBoundingClientRect(), r=reel.getBoundingClientRect();
    const over=!FULL.matches && !box.hidden && !box.classList.contains("max") && b.top<r.bottom && b.bottom>r.top;
    const inset = d => over && d>0 && d<r.width-112 ? d+"px" : "0px";
    reel.style.setProperty("--qa-r",inset(r.right-b.left));
    reel.style.setProperty("--qa-l",inset(b.right-r.left));
  };
  const place = (x, y, w, h) => { w = Math.max(320, Math.min(w, innerWidth - 16)); h = Math.max(360, Math.min(h, innerHeight - 16)); const vh = box.classList.contains("min") ? box.offsetHeight : h; x = Math.max(8, Math.min(x, innerWidth - w - 8)); y = Math.max(8, Math.min(y, innerHeight - vh - 8)); Object.assign(box.style, { left: x + "px", top: y + "px", right: "auto", bottom: "auto", width: w + "px", height: box.classList.contains("min") ? "" : h + "px" }); box.dataset.h = h; alignArrows(); };
  const keepWin = () => { if (!FULL.matches && !box.hidden && !box.classList.contains("max")) save(WK, { x: num(box.style.left), y: num(box.style.top), w: num(box.style.width), h: num(box.dataset.h) }); };
  const start = () => {
    if (FULL.matches) { box.classList.remove("min", "max"); box.removeAttribute("style"); return; }
    const s = load(WK,null), sheet=$q('#sheet');
    const normal=pcDesk ? 520 : 420;
    const w=s?.w || (sheet.open ? (pcDesk ? 496 : Math.max(320,Math.min(420,(innerWidth-sheet.offsetWidth)/2-28))) : normal);
    const h=s?.h || Math.min(pcDesk ? 810 : 700,innerHeight-48);
    place(s?.w ? s.x : innerWidth-w-24, s?.w ? s.y : innerHeight-h-24, w, h);
  };
  const drag = (el, cls, mv) => el.addEventListener("pointerdown", e => { if (FULL.matches || e.button !== 0 || e.target.closest("button") || box.classList.contains("max")) return; e.preventDefault(); const r = { x: num(box.style.left), y: num(box.style.top), w: num(box.style.width), h: num(box.dataset.h), a: e.clientX, b: e.clientY }; try { el.setPointerCapture(e.pointerId); } catch (x) {} document.documentElement.classList.add(cls);
    const on = v => mv(r, v.clientX - r.a, v.clientY - r.b), up = () => { el.removeEventListener("pointermove", on); el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up); document.documentElement.classList.remove(cls); keepWin(); }; el.addEventListener("pointermove", on); el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up); });
  drag(box.querySelector(".qa-top"), "qa-drag", (r, x, y) => place(r.x + x, r.y + y, r.w, r.h)); drag($q("#qaGrip"), "qa-size", (r, x, y) => place(r.x, r.y, r.w + x, r.h + y));
  const fit = () => {
    const v=window.visualViewport, s=document.documentElement.style;
    document.documentElement.classList.toggle("qa-full",FULL.matches && !box.hidden && box.classList.contains("max"));
    if(v && FULL.matches && !box.hidden) {
      s.setProperty("--qa-vh",v.height+"px");s.setProperty("--qa-top",v.offsetTop+"px");
      s.setProperty("--qa-bottom",Math.max(0,innerHeight-v.height-v.offsetTop)+"px");
    }
    box.classList.toggle("compact", !box.classList.contains("min") && box.clientHeight<390);
  };
  new ResizeObserver(()=>{fit();alignArrows();}).observe(box);
  $q("#sheet").addEventListener("feel:subject",alignArrows);
  addEventListener("resize",alignArrows);
  const open = () => { if (!box.hidden) return; still(); box.hidden = false; context.wake(); context.refresh(); fab.hidden = true; fab.setAttribute("aria-expanded", "true"); document.documentElement.classList.add("qa-open"); start(); if (!opened) { opened = true; intro(); logEl.scrollTop = 0; } size(); if (aiOff()) barOff(); else if (left()) barRest();
    mobile?.sync();
    if (FULL.matches) { try { history.pushState({ qaPanel: 1 }, ""); pushed = true; } catch (e) { pushed = false; } } else inp.focus({ preventScroll: true }); fit(); };
  const close = (pop, then) => { if (box.hidden) return; mobile?.leave(); keepWin(); box.hidden = true; fab.hidden = false; fab.setAttribute("aria-expanded", "false"); document.documentElement.classList.remove("qa-open","qa-full"); fit(); fab.focus({ preventScroll: true });
    if (pushed) { pushed = false; if (!pop) { if (then) addEventListener("popstate", () => setTimeout(then, 60), { once: true }); history.back(); return; } } if (then) then(); };
  const sheet = () => $q("#sheet") && $q("#sheet").open ? $q("#sheet") : null;
  addEventListener("popstate", e => { if(pushed && !e.state?.qaPanel) close(true); });
  document.addEventListener("keydown", e => {
    if(e.key==="Escape" && !box.hidden && !$q("#show")?.open){e.preventDefault();close();}
  });
  if (window.visualViewport) { visualViewport.addEventListener("resize", fit); visualViewport.addEventListener("scroll", fit); }
  addEventListener("resize", () => { if (!box.hidden && !FULL.matches) place(num(box.style.left), num(box.style.top), num(box.style.width), num(box.dataset.h)); }); FULL.addEventListener("change", () => { if (!box.hidden) { start(); mobile?.sync(); fit(); } });

  fab.addEventListener("click", open); $q("#qaX").addEventListener("click", () => close());
  $q("#qaMin").addEventListener("click", () => { box.classList.remove("max"); box.classList.toggle("min"); place(num(box.style.left), num(box.style.top), num(box.style.width), num(box.dataset.h)); });
  $q("#qaMax").addEventListener("click", () => { box.classList.remove("min"); box.classList.toggle("max"); fit(); });
  $q("#qaNew").addEventListener("click", () => { if (ctl) ctl.end("new"); busy = false; ctl = null; log.length = 0; last = null; logEl.innerHTML = ""; inp.value = ""; context.reset(); intro(); mobile?.reset(); size(); if (!aiOff() && !left()) { barHide(); go.disabled = false; } });
  $q("#qaF").addEventListener("submit", e => { e.preventDefault(); run(inp.value); }); inp.addEventListener("input", size);
  inp.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); run(inp.value); } });
  box.addEventListener("click", e => {
    const topic=e.target.closest("[data-topic]");
    if(topic){run(topic.textContent,topic.dataset.topic);return;}
    const a = e.target.closest("[data-ask]"); if (a) { run(a.dataset.ask,"",!a.hasAttribute("data-retry"),a.hasAttribute("data-story")); return; }
    if (e.target.closest("#qaRegT")) { const r = $q("#qaReg"); r.hidden = !r.hidden; $q("#qaRegT").setAttribute("aria-expanded", String(!r.hidden)); return; }
    const b = e.target.closest("[data-qa]"); if (!b) return; const k = b.dataset.qa;
    if (k === "lib") toLib(); else if (k === "stop") { if (ctl) ctl.end("stop"); } else if (k === "aion") { try { localStorage.removeItem("qp-ai-off"); } catch (x) {} barHide(); inp.focus({ preventScroll: true }); }
    else if (k === "copy") { const done = s => { b.textContent = s; setTimeout(() => { b.textContent = L("단톡방에 보낼 글로 복사", "Copy for your group chat"); }, 2500); }; try { navigator.clipboard.writeText(b.closest(".qa-b")._share || "").then(() => done(L("복사했어요. 단톡방에 붙여 넣어 주세요.", "Copied. Paste it into your chat.")), () => done(L("자동 복사가 안 됐어요. 다시 눌러 주세요.", "Could not copy. Please try again."))); } catch (x) { done(L("이 브라우저에서는 자동 복사가 안 돼요.", "This browser can't copy automatically.")); } }
    else if (k.startsWith("map:")) close(false, () => { const tab = $q('.m-tabs [data-mtab="go"]'); if (tab) tab.click(); goPick(k.slice(4)); const g = $q("#go"); if (g) g.scrollIntoView({ block: "start" }); });
    else { if (k.startsWith("r:")) { $q("#qaReg").hidden = true; $q("#qaRegT").setAttribute("aria-expanded", "false"); } quick(k); }
  });

  /* '함께 가 볼 곳'에 처음 닿으면 단추가 6초 동안 콩닥콩닥(자료 길잡이의 '모든 자료' 칸과 같은 알림) */
  const tip = $q("#qaTip"); let beaten = false, beT = 0; const still = () => { clearTimeout(beT); fab.classList.remove("beat"); tip.hidden = true; };
  const tipAt = () => { const r = fab.getBoundingClientRect(), up = FULL.matches; tip.classList.toggle("up", up); if (up) { tip.style.right = Math.max(8, innerWidth - r.right) + "px"; tip.style.bottom = innerHeight - r.top + 22 + "px"; } else { tip.style.right = innerWidth - r.left + 14 + "px"; tip.style.bottom = innerHeight - r.bottom + (r.height - tip.offsetHeight) / 2 + "px"; } };
  const goH = $q("#go h2"); if (goH && "IntersectionObserver" in window) { const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting)) { io.disconnect(); if (beaten || !box.hidden || sheet()) return; beaten = true; fab.classList.add("beat"); tip.hidden = false; tipAt(); beT = setTimeout(still, 6000); } }, { threshold: .5 }); io.observe(goH); }

  /* 자료 길잡이 도우미에서 넘어온 물음(주소 끝 ?ask=1): 창을 열고 그 물음을 이어 받아요 */
  if (/[?&]ask=1(&|$)/.test(location.search)) setTimeout(() => { open(); let n = null; try { n = JSON.parse(sessionStorage.getItem("qp-ask-next") || "null"); sessionStorage.removeItem("qp-ask-next"); } catch (e) {} if (n && n.q && Date.now() - n.t < 120000) run(String(n.q),"",true); }, 0);

  // 자료 길잡이 PC판과 같은 기준. m/에서 불러온 본문과 영어판은 원래 창을 유지한다.
  const pcDesk = !en && !FULL.matches && !$q('meta[name="qp-mobile"]') && matchMedia("(any-hover:hover)").matches
    ? window.createFeelDesk?.({box, context, topics, inp, go, logEl, lim, soon, seasonItems, cards, EX, MX, close, isBusy:()=>busy}) : null;
  const mobile = window.createFeelMobile?.({box,context,topics,inp,logEl,lim,FULL,en,L,run,close,fit,isBusy:()=>busy});
  window.FEEL_ASK = { M, post, open, close, run, hide, log };   /* 점검할 때 써요 */
})();
