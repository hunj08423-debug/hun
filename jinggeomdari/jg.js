/* 징검다리 — 이야기 한 장씩 넘기기 (그림과 질문 노트)
 *
 * 이야기 페이지 하나에 장 여덟 개가 <template id="jg-s1"> … <template id="jg-s8"> 로 들어 있고,
 * 장마다 JG.slides[n] = function (DCLogic) { class Component extends DCLogic { … } return Component; } 가 붙어 있어요.
 * 템플릿 문법: {{이름}} (글자나 속성 값 전체), <sc-if value="{{참거짓}}">…</sc-if>, onClick="{{함수}}"
 * 주소 끝의 #3 은 3장. 휴대폰에서는 옆으로 밀어 넘기고, PC에서는 ← → 키로도 넘깁니다.
 *
 * PC판: 같은 장의 가로 판이 <template id="jg-p1"> … 와 JG.pcSlides[n] 으로 함께 들어 있으면,
 * 폭이 넉넉한 화면(1000px 이상: PC·교회 TV·큰 태블릿)에서는 창 모양과 상관없이 1280×720 판을,
 * 그보다 좁은 화면(휴대폰·세워 든 태블릿)에서는 390×844 판을 보여 줘요.
 * (2026-12-08 고침: 예전에는 가로가 세로보다 1.15배 넘게 길 때만 PC판이라, 정사각형에 가까운 창에서도 휴대폰판이 작게 떴어요.)
 * PC판은 1.5배(1920×1080)보다 크게 키우지 않아요. 그림이 원래 크기보다 커지지 않게 하려는 거예요.
 */
(function () {
  'use strict';

  var SIZE = { phone: { w: 390, h: 844, tpl: 'jg-s', slides: 'slides' }, pc: { w: 1280, h: 720, tpl: 'jg-p', slides: 'pcSlides' } };
  var PC_MAX = 1.5;
  var TALL_MAX = 1.6;   // 세워 든 태블릿처럼 큰 세로 화면에서 휴대폰판을 키우는 한도
  var HOLE = /\{\{(\w+)\}\}/g;
  var WHOLE = /^\{\{(\w+)\}\}$/;

  class DCLogic {
    constructor() { this.state = {}; this.__host = null; }
    setState(patch) {
      var next = typeof patch === 'function' ? patch(this.state) : patch;
      this.state = Object.assign({}, this.state, next);
      if (this.__host) this.__host.render();
    }
    renderVals() { return {}; }
  }
  window.DCLogic = DCLogic;
  var JG = window.JG = window.JG || {};
  JG.slides = JG.slides || {};
  JG.pcSlides = JG.pcSlides || {};

  function str(v) { return v === undefined || v === null ? '' : String(v); }

  /* 템플릿 + 값 → 새 조각 */
  function build(tpl, vals) {
    var frag = tpl.content.cloneNode(true);
    var walker = document.createTreeWalker(frag, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    var node, texts = [], els = [];
    while ((node = walker.nextNode())) (node.nodeType === 1 ? els : texts).push(node);

    texts.forEach(function (t) {
      if (t.nodeValue.indexOf('{{') > -1) {
        t.nodeValue = t.nodeValue.replace(HOLE, function (_, k) { return str(vals[k]); });
      }
    });

    els.forEach(function (el) {
      for (var i = el.attributes.length - 1; i >= 0; i--) {
        var a = el.attributes[i];
        if (a.value.indexOf('{{') < 0) continue;
        var m = WHOLE.exec(a.value), name = a.name;
        if (!m) { el.setAttribute(name, a.value.replace(HOLE, function (_, k) { return str(vals[k]); })); continue; }
        var key = m[1];
        if (name === 'hint-placeholder-val') { el.removeAttribute(name); continue; }
        if (name.indexOf('on') === 0) { el.removeAttribute(name); el.setAttribute('data-jg-' + name.slice(2), key); continue; }
        if (name === 'value' && el.localName === 'sc-if') { el.removeAttribute(name); el.setAttribute('data-jg-if', vals[key] ? '1' : ''); continue; }
        var v = vals[key];
        if ((v === undefined || v === null || v === false) && name.indexOf('aria-') !== 0) el.removeAttribute(name);
        else el.setAttribute(name, str(v));
      }
    });

    var ifs = frag.querySelectorAll('sc-if');
    for (var j = 0; j < ifs.length; j++) {
      var s = ifs[j], p = s.parentNode;
      if (!p) continue;
      if (s.getAttribute('data-jg-if')) { while (s.firstChild) p.insertBefore(s.firstChild, s); }
      p.removeChild(s);
    }
    return frag;
  }

  /* 바뀐 곳만 고치기 (그래야 글자색·투명도 같은 전환 효과가 살아요) */
  function morph(a, b) {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) { a.parentNode.replaceChild(b, a); return; }
    if (a.nodeType === 3 || a.nodeType === 8) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    if (a.nodeType !== 1) return;
    var i, at;
    for (i = a.attributes.length - 1; i >= 0; i--) {
      at = a.attributes[i];
      if (!b.hasAttributeNS(at.namespaceURI, at.localName)) a.removeAttributeNS(at.namespaceURI, at.localName);
    }
    for (i = 0; i < b.attributes.length; i++) {
      at = b.attributes[i];
      if (a.getAttributeNS(at.namespaceURI, at.localName) !== at.value) a.setAttributeNS(at.namespaceURI, at.name, at.value);
    }
    if (a.localName === 'audio' || a.localName === 'video') return;
    morphKids(a, b);
  }
  function morphKids(a, b) {
    var ak = Array.prototype.slice.call(a.childNodes), bk = Array.prototype.slice.call(b.childNodes), i;
    for (i = 0; i < bk.length; i++) {
      if (i < ak.length) morph(ak[i], bk[i]);
      else a.appendChild(bk[i]);
    }
    for (i = bk.length; i < ak.length; i++) if (ak[i].parentNode === a) a.removeChild(ak[i]);
  }

  function start() {
    var stage = document.getElementById('jg-stage');
    var box = document.getElementById('jg-box');
    if (!stage || !box) return;
    var N = document.querySelectorAll('template[id^="jg-s"]').length;
    var hasPC = document.querySelectorAll('template[id^="jg-p"]').length === N && N > 0;
    var cur = null;
    var mode = pickMode();

    /* 폭이 넉넉한 화면(1000px 이상)이면 창 모양과 상관없이 PC판 */
    function pickMode() {
      if (!hasPC) return 'phone';
      var vw = document.documentElement.clientWidth || window.innerWidth;
      return vw >= 1000 ? 'pc' : 'phone';
    }
    function applyMode() {
      var z = SIZE[mode];
      stage.style.width = z.w + 'px';
      stage.style.height = z.h + 'px';
      document.documentElement.setAttribute('data-jg-mode', mode);
    }
    applyMode();

    function render(host) {
      var vals = host.comp.renderVals() || {};
      host.vals = vals;
      var frag = build(host.tpl, vals);
      if (!host.mounted) { stage.textContent = ''; stage.appendChild(frag); host.mounted = true; }
      else morphKids(stage, frag);
    }

    function preload(n) {
      var tpl = document.getElementById(SIZE[mode].tpl + n);
      if (!tpl) return;
      Array.prototype.forEach.call(tpl.content.querySelectorAll('img[src]'), function (img) {
        var src = img.getAttribute('src');
        if (src && src.indexOf('{{') < 0) { var im = new Image(); im.src = src; }
      });
    }

    function show(n, focusIt, again) {
      n = Math.max(1, Math.min(N, parseInt(n, 10) || 1));
      if (cur && cur.n === n && !again) return;
      if (cur) {
        try { if (cur.comp.componentWillUnmount) cur.comp.componentWillUnmount(); } catch (e) { /* 그냥 넘어가요 */ }
        cur.comp.__host = null;
      }
      var z = SIZE[mode];
      var make = JG[z.slides][n];
      var Comp = make ? make(DCLogic) : DCLogic;
      var comp = new Comp();
      var host = { n: n, tpl: document.getElementById(z.tpl + n), comp: comp, vals: {}, mounted: false };
      host.render = function () { render(host); };
      comp.__host = host;
      cur = host;
      host.render();
      stage.classList.remove('jg-enter');
      void stage.offsetWidth;
      stage.classList.add('jg-enter');
      window.scrollTo(0, 0);
      if (focusIt) {
        var h = stage.querySelector('h1, h2');
        if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      }
      preload(n + 1);
    }

    function fromHash() { return parseInt((location.hash || '').replace('#', ''), 10) || 1; }
    function go(d) {
      if (!cur) return;
      var n = cur.n + d;
      if (n < 1 || n > N) return;
      location.hash = '#' + n;
    }

    stage.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-jg-click]') : null;
      if (!el || !stage.contains(el) || !cur) return;
      var fn = cur.vals[el.getAttribute('data-jg-click')];
      if (typeof fn === 'function') fn(e);
    });

    window.addEventListener('hashchange', function () {
      var inside = document.activeElement && stage.contains(document.activeElement);
      show(fromHash(), inside);
    });

    document.addEventListener('keydown', function (e) {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target;
      if (t && (t.closest && t.closest('audio, video, input, textarea, select, .ccfb'))) return;
      var fb = document.querySelector('.ccfb');
      if (fb && !fb.hidden) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { go(1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { go(-1); e.preventDefault(); }
    });

    /* 옆으로 밀어 넘기기. 가로로 밀리는 사진 띠 위에서는 넘기지 않아요. */
    var sx = 0, sy = 0, st = 0, skip = false;
    function scrollsSideways(el) {
      for (; el && el !== stage; el = el.parentElement) {
        var cs = window.getComputedStyle(el);
        if ((cs.overflowX === 'auto' || cs.overflowX === 'scroll') && el.scrollWidth > el.clientWidth + 2) return true;
      }
      return false;
    }
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { skip = true; return; }
      var t = e.touches[0];
      sx = t.clientX; sy = t.clientY; st = Date.now();
      skip = scrollsSideways(e.target);
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (skip) return;
      var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.6 && Date.now() - st < 700) go(dx < 0 ? 1 : -1);
    }, { passive: true });

    /* 화면에 맞추기
       휴대폰판(390×844): 줄여서 맞추되, 너무 작아지면 위아래로 밀어 보게 해요.
         휴대폰(폭 600px 미만)에서는 키우지 않고, 세워 든 태블릿처럼 큰 화면에서는 높이에 맞게 1.6배까지 키워요.
       PC판(1280×720): 화면에 꽉 차게 맞추되 1.5배까지만 키워요. 위아래나 양옆에 남는 곳은 어둡게 둬요. */
    function fit() {
      var next = pickMode();
      if (next !== mode) {
        mode = next;
        applyMode();
        if (cur) show(cur.n, false, true);
      }
      var z = SIZE[mode];
      var vw = document.documentElement.clientWidth || window.innerWidth;
      var vh = window.innerHeight;
      var wf = vw / z.w, hf = vh / z.h;
      var s = Math.min(wf, hf);
      if (mode === 'pc') s = Math.min(s, PC_MAX);
      else { s = Math.max(s, Math.min(wf, 1) * 0.84); s = Math.min(s, vw >= 600 ? TALL_MAX : 1); }
      box.style.width = Math.floor(z.w * s) + 'px';
      box.style.height = Math.floor(z.h * s) + 'px';
      stage.style.transform = 'scale(' + s + ')';
    }
    window.addEventListener('resize', fit);
    if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
    fit();

    show(fromHash(), false);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
