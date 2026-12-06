/* 징검다리 — 이야기 한 장씩 넘기기 (그림과 질문 노트)
 *
 * 이야기 페이지 하나에 장 여덟 개가 <template id="jg-s1"> … <template id="jg-s8"> 로 들어 있고,
 * 장마다 JG.slides[n] = function (DCLogic) { class Component extends DCLogic { … } return Component; } 가 붙어 있어요.
 * 템플릿 문법: {{이름}} (글자나 속성 값 전체), <sc-if value="{{참거짓}}">…</sc-if>, onClick="{{함수}}"
 * 주소 끝의 #3 은 3장. 휴대폰에서는 옆으로 밀어 넘기고, PC에서는 ← → 키로도 넘깁니다.
 */
(function () {
  'use strict';

  var W = 390, H = 844;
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
    var cur = null;

    function render(host) {
      var vals = host.comp.renderVals() || {};
      host.vals = vals;
      var frag = build(host.tpl, vals);
      if (!host.mounted) { stage.textContent = ''; stage.appendChild(frag); host.mounted = true; }
      else morphKids(stage, frag);
    }

    function preload(n) {
      var tpl = document.getElementById('jg-s' + n);
      if (!tpl) return;
      Array.prototype.forEach.call(tpl.content.querySelectorAll('img[src]'), function (img) {
        var src = img.getAttribute('src');
        if (src && src.indexOf('{{') < 0) { var im = new Image(); im.src = src; }
      });
    }

    function show(n, focusIt) {
      n = Math.max(1, Math.min(N, parseInt(n, 10) || 1));
      if (cur && cur.n === n) return;
      if (cur) {
        try { if (cur.comp.componentWillUnmount) cur.comp.componentWillUnmount(); } catch (e) { /* 그냥 넘어가요 */ }
        cur.comp.__host = null;
      }
      var make = JG.slides[n];
      var Comp = make ? make(DCLogic) : DCLogic;
      var comp = new Comp();
      var host = { n: n, tpl: document.getElementById('jg-s' + n), comp: comp, vals: {}, mounted: false };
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

    /* 화면에 맞추기: 휴대폰 크기(390×844)를 줄여서 맞추되, 너무 작아지면 위아래로 밀어 보게 하고, 키우지는 않아요. */
    function fit() {
      var vw = document.documentElement.clientWidth || window.innerWidth;
      var vh = window.innerHeight;
      var wf = vw / W, hf = vh / H;
      var s = Math.min(wf, hf);
      s = Math.max(s, Math.min(wf, 1) * 0.84);
      s = Math.min(s, 1);
      box.style.width = Math.floor(W * s) + 'px';
      box.style.height = Math.floor(H * s) + 'px';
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
