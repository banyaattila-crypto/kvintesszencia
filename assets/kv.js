/* ============================================================
   Kvintesszencia — Papír & Sárkány
   Közös viselkedés: fejléc, óra, borító, lapozó, vászon-segédek
   ============================================================ */
(function () {
  'use strict';

  var KV = window.KV = window.KV || {};
  KV.colors = { paper: '#f2e9d5', ink: '#231910', mut: '#48351f', gold: '#856022', gold2: '#c9a45c', seal: '#8c1d1d' };
  KV.isMobile = function () { return window.matchMedia('(max-width: 820px)').matches; };

  /* ---------- fejléc ---------- */
  var SEAL_SVG = '<svg class="seal" viewBox="0 0 50 50" aria-hidden="true">' +
    '<g class="wax"><path d="M25 3c4 0 6 2 9 2s8-1 9 3-2 5-2 8 3 5 3 9-3 5-3 9 1 7-3 9-5-1-9 1-5 4-9 4-5-3-9-4-5 2-9-1-2-5-2-9-3-5-3-9 3-5 3-9-1-5 2-8 5 1 9-2 5-3 8-3z" fill="#8c1d1d"/>' +
    '<circle cx="25" cy="25" r="15.5" fill="none" stroke="#e8c9a0" stroke-width="1" opacity=".7"/>' +
    '<text x="25" y="31" text-anchor="middle" font-family="Cinzel,serif" font-size="17" font-weight="600" fill="#f3e2c8">Q</text></g>' +
    '<path class="shine" d="M11 17c5-7 17-9 25-5"/></svg>';

  function mountHeader(el) {
    var label = el.getAttribute('data-label') || 'papír & sárkány';
    el.innerHTML =
      '<a class="brand" href="index.html" title="Vissza a borítóhoz">' + SEAL_SVG +
      '<span class="brand-text"><strong>Kvintesszencia</strong><small>papír &amp; sárkány</small></span></a>' +
      '<span class="hnow" id="btNow"></span>' +
      '<div class="clock" aria-label="Pontos idő"><b data-clock>00:00:00</b><span data-clock-label></span></div>';
    var lab = el.querySelector('[data-clock-label]');
    if (lab) lab.textContent = label;
    function onScroll() { el.classList.toggle('scrolled', window.scrollY > 24); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function startClock() {
    var nodes = document.querySelectorAll('[data-clock]');
    if (!nodes.length) return;
    function tick() {
      var d = new Date();
      var s = [d.getHours(), d.getMinutes(), d.getSeconds()].map(function (v) { return String(v).padStart(2, '0'); }).join(':');
      nodes.forEach(function (n) { n.textContent = s; });
    }
    tick();
    setInterval(tick, 250);
  }

  /* ---------- vászon segédek ---------- */
  KV.fit = function (cv) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = cv.clientWidth || 1, h = cv.clientHeight || 1;
    var pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
    var ctx = cv.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx: ctx, w: w, h: h };
  };
  KV.onResize = function (el, cb) {
    if (window.ResizeObserver) {
      var lastW = 0, lastH = 0;
      new ResizeObserver(function (entries) {
        var r = entries[0].contentRect;
        if (Math.abs(r.width - lastW) > 1 || Math.abs(r.height - lastH) > 1) {
          lastW = r.width; lastH = r.height;
          cb();
        }
      }).observe(el);
    } else {
      window.addEventListener('resize', cb);
    }
  };

  /* ---------- demók nyilvántartása ---------- */
  var registry = {};
  KV.reg = function (name, fn) { registry[name] = fn; };
  function mountDemos(root) {
    var nodes = root.querySelectorAll ? root.querySelectorAll('[data-demo]') : [];
    if (root.matches && root.matches('[data-demo]')) nodes = [root].concat(Array.prototype.slice.call(nodes));
    Array.prototype.forEach.call(nodes, function (el) {
      if (el.dataset.demoReady) return;
      var fn = registry[el.dataset.demo];
      if (fn) {
        el.dataset.demoReady = '1';
        try { fn(el); } catch (err) { console.error('demo hiba:', el.dataset.demo, err); }
      }
    });
  }

  /* ---------- borító (főoldal) ---------- */
  function initCover() {
    var cover = document.getElementById('cover');
    if (!cover) return;
    var em = document.getElementById('embers');
    var ectx = em.getContext('2d');
    var DPR = Math.min(window.devicePixelRatio || 1, 2);
    var EW = 0, EH = 0, parts = [], raf = 0;
    function resizeEm() {
      EW = em.clientWidth; EH = em.clientHeight;
      em.width = Math.round(EW * DPR); em.height = Math.round(EH * DPR);
      ectx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    function makePart(init) {
      return {
        x: Math.random() * EW,
        y: init ? Math.random() * EH : EH + 12,
        r: Math.random() * 1.8 + 0.5,
        vy: Math.random() * 0.5 + 0.22,
        vx: (Math.random() - 0.5) * 0.32,
        ph: Math.random() * Math.PI * 2,
        sp: Math.random() * 0.02 + 0.008,
        a: Math.random() * 0.55 + 0.2,
        warm: Math.random() > 0.45
      };
    }
    function drawEmbers() {
      ectx.clearRect(0, 0, EW, EH);
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.ph += p.sp; p.y -= p.vy; p.x += p.vx + Math.sin(p.ph) * 0.3;
        if (p.y < -14 || p.x < -20 || p.x > EW + 20) { parts[i] = makePart(false); continue; }
        var tw = p.a * (0.65 + 0.35 * Math.sin(p.ph * 3));
        ectx.beginPath();
        ectx.fillStyle = p.warm ? 'rgba(255,196,110,' + tw + ')' : 'rgba(224,110,52,' + tw + ')';
        ectx.shadowColor = p.warm ? 'rgba(255,190,90,.9)' : 'rgba(220,90,30,.9)';
        ectx.shadowBlur = 7;
        ectx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ectx.fill();
      }
      ectx.shadowBlur = 0;
      if (!cover.classList.contains('done')) raf = requestAnimationFrame(drawEmbers);
    }
    resizeEm();
    var n = Math.max(34, Math.round(EW * EH / 26000));
    for (var i = 0; i < n; i++) parts.push(makePart(true));
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) drawEmbers();
    window.addEventListener('resize', function () { if (cover.style.display !== 'none') resizeEm(); });

    var opened = false;
    function openBook() {
      if (opened) return; opened = true;
      cover.classList.add('opening');
      document.body.classList.add('book-open');
      setTimeout(function () { cover.classList.add('done'); }, 1250);
      setTimeout(function () { cover.style.display = 'none'; cancelAnimationFrame(raf); }, 2150);
    }
    var ob = document.getElementById('openBook');
    var cb = document.getElementById('cbook');
    if (ob) ob.addEventListener('click', function (e) { e.stopPropagation(); openBook(); });
    if (cb) cb.addEventListener('click', function (e) { e.stopPropagation(); openBook(); });
    cover.addEventListener('click', openBook);
    window.addEventListener('keydown', function (e) {
      if (!opened && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openBook(); }
    });
  }

  /* ---------- könyv lapozó ---------- */
  function initBook() {
    var tpl = document.getElementById('pages');
    if (!tpl) return;
    var book = document.getElementById('book');
    var pgL = document.getElementById('pgLeft');
    var pgR = document.getElementById('pgRight');
    var ffL = document.getElementById('ff');
    var fbL = document.getElementById('fb');
    var count = document.getElementById('count');
    var prevBtn = document.getElementById('prev');
    var nextBtn = document.getElementById('next');
    var nowEl = document.getElementById('btNow');

    var pages = Array.prototype.slice.call(tpl.content.children);
    pages.forEach(function (p) { mountDemos(p); renderMath(p); });
    var spreads = Math.ceil(pages.length / 2);
    var idx = 0, busy = false;

    function cloneForFlip(node) {
      var c = node.cloneNode(true);
      var src = node.querySelectorAll('canvas'), dst = c.querySelectorAll('canvas');
      for (var i = 0; i < src.length; i++) {
        var d = dst[i];
        if (!d) continue;
        try { d.width = src[i].width; d.height = src[i].height; d.getContext('2d').drawImage(src[i], 0, 0); } catch (e) {}
      }
      var si = node.querySelectorAll('input'), di = c.querySelectorAll('input');
      for (var j = 0; j < si.length; j++) {
        if (!di[j]) continue;
        if (si[j].type === 'range') di[j].value = si[j].value;
        if (si[j].type === 'checkbox') di[j].checked = si[j].checked;
      }
      return c;
    }

    function renderMath(root) {
      if (!root || !window.renderMathInElement) return;
      try {
        window.renderMathInElement(root, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false,
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code']
        });
      } catch (e) { /* noop */ }
    }
    function render() {
      pgL.replaceChildren(pages[2 * idx] || document.createTextNode(''));
      pgR.replaceChildren(pages[2 * idx + 1] || document.createTextNode(''));
      if (count) count.textContent = (idx + 1) + ' / ' + spreads;
      if (nowEl) nowEl.textContent = (pages[2 * idx] && pages[2 * idx].dataset.name) || '';
      if (prevBtn) prevBtn.disabled = false;
      renderMath(pgL);
      renderMath(pgR);
    }

    function softSwap(newIdx, cb) {
      busy = true;
      var st = book.parentElement;
      st.style.transition = 'opacity .22s ease';
      st.style.opacity = '0';
      setTimeout(function () {
        idx = newIdx;
        render();
        st.style.opacity = '1';
        setTimeout(function () { st.style.transition = ''; busy = false; if (cb) cb(); }, 240);
      }, 230);
    }

    function next() {
      if (busy) return;
      if (idx >= spreads - 1) { softSwap(0); return; }
      if (KV.isMobile()) { busy = true; idx++; render(); setTimeout(function () { busy = false; }, 60); return; }
      busy = true;
      ffL.replaceChildren(cloneForFlip(pages[2 * idx + 1]));
      fbL.replaceChildren(pages[2 * idx + 2] ? cloneForFlip(pages[2 * idx + 2]) : document.createTextNode(''));
      pgR.replaceChildren(pages[2 * idx + 3] || document.createTextNode(''));
      book.classList.add('flipping');
      setTimeout(function () {
        book.classList.remove('flipping');
        idx++;
        render();
        busy = false;
      }, 960);
    }

    function prev() {
      if (busy) return;
      if (KV.isMobile()) { idx = (idx - 1 + spreads) % spreads; render(); return; }
      softSwap((idx - 1 + spreads) % spreads);
    }

    function goTo(i) {
      if (busy || i === idx || i < 0 || i >= spreads) return;
      softSwap(i);
    }

    book.addEventListener('click', function (e) {
      if (e.target.closest('a, button, input, .chip')) return;
      next();
    });
    book.addEventListener('keydown', function (e) {
      if (e.target !== book) return;
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); }
    });
    if (nextBtn) nextBtn.addEventListener('click', next);
    if (prevBtn) prevBtn.addEventListener('click', prev);
    document.addEventListener('click', function (e) {
      var g = e.target.closest('[data-goto]');
      if (g && tpl) { e.preventDefault(); goTo(+g.dataset.goto); }
    });
    window.addEventListener('keydown', function (e) {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    });

    render();
  }

  /* ---------- indulás ---------- */
  function init() {
    var hdrs = document.querySelectorAll('header.site');
    Array.prototype.forEach.call(hdrs, mountHeader);
    startClock();
    initCover();
    initBook();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
