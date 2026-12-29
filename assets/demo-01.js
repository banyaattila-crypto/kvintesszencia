/* ============================================================
   01 · A tér nyelve — interaktív kísérletek (Strang)
   ============================================================ */
(function () {
  'use strict';
  var KV = window.KV, C = KV.colors;

  function drawLabel(ctx, text, x, y, color, size) {
    ctx.save();
    ctx.font = '600 ' + (size || 12) + 'px "JetBrains Mono", monospace';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(251,246,234,.92)';
    ctx.strokeText(text, x, y);
    ctx.fillStyle = color;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  /* ---------- 1. kísérlet: A mátrix mozgása ---------- */
  function eigen(a, b, c, d) {
    var tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
    if (disc < -1e-6) return { real: false };
    var sq = Math.sqrt(Math.max(disc, 0));
    var l1 = (tr + sq) / 2, l2 = (tr - sq) / 2;
    var eps = 1e-6, v1, v2;
    if (Math.abs(b) < eps && Math.abs(c) < eps) {
      v1 = [1, 0]; v2 = [0, 1];
      if (d > a) { v1 = [0, 1]; v2 = [1, 0]; }
    } else {
      function vec(l) {
        if (Math.abs(b) > eps) return [b, l - a];
        return [l - d, c];
      }
      v1 = vec(l1); v2 = vec(l2);
    }
    return { real: true, l1: l1, l2: l2, v1: v1, v2: v2 };
  }

  KV.reg('strang-a', function (root) {
    var cv = root.querySelector('canvas');
    var inputs = {}, vals = {};
    Array.prototype.forEach.call(root.querySelectorAll('input[data-k]'), function (el) { inputs[el.dataset.k] = el; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-v]'), function (el) { vals[el.dataset.v] = el; });
    var detEl = root.querySelector('[data-det]');
    var eigEl = root.querySelector('[data-eig]');
    var chips = root.querySelectorAll('.chip[data-preset]');

    var PRESETS = {
      stretch: { a: 1.8, b: 0, c: 0, d: 0.7 },
      rotate: { a: 0.87, b: -0.5, c: 0.5, d: 0.87 },
      shear: { a: 1, b: 0.9, c: 0, d: 1 },
      reflect: { a: 1, b: 0, c: 0, d: -1 },
      project: { a: 1, b: 0, c: 0, d: 0 }
    };
    var target = { a: 1.8, b: 0, c: 0, d: 0.7 };
    var disp = { a: 1.8, b: 0, c: 0, d: 0.7 };

    function updateReadout() {
      var t = target;
      var det = t.a * t.d - t.b * t.c;
      detEl.textContent = det.toFixed(2) + (Math.abs(det) < 0.01 ? ' (összenyomva)' : det < 0 ? ' (tükröz)' : '');
      var e = eigen(t.a, t.b, t.c, t.d);
      if (!e.real) eigEl.textContent = 'nincs valós sajátvektor';
      else if (Math.abs(e.l1 - e.l2) < 1e-3) eigEl.textContent = 'λ = ' + e.l1.toFixed(2) + ' (kétszeres)';
      else eigEl.textContent = 'λ₁ = ' + e.l1.toFixed(2) + ', λ₂ = ' + e.l2.toFixed(2);
    }

    function syncInputs() {
      ['a', 'b', 'c', 'd'].forEach(function (k) {
        inputs[k].value = target[k];
        vals[k].textContent = (+target[k]).toFixed(2);
      });
    }

    function setPreset(name) {
      var p = PRESETS[name];
      ['a', 'b', 'c', 'd'].forEach(function (k) { target[k] = p[k]; });
      syncInputs();
      updateReadout();
      Array.prototype.forEach.call(chips, function (ch) { ch.classList.toggle('on', ch.dataset.preset === name); });
    }

    Array.prototype.forEach.call(chips, function (ch) {
      ch.addEventListener('click', function () { setPreset(ch.dataset.preset); });
    });
    ['a', 'b', 'c', 'd'].forEach(function (k) {
      inputs[k].addEventListener('input', function () {
        target[k] = +inputs[k].value;
        vals[k].textContent = (+inputs[k].value).toFixed(2);
        Array.prototype.forEach.call(chips, function (ch) { ch.classList.remove('on'); });
        updateReadout();
      });
    });
    updateReadout();

    function drawArrow(ctx, x0, y0, x1, y1, color, lw) {
      var ang = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
      if (len < 6) return;
      ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
      var hx = x1 - Math.cos(ang) * 9, hy = y1 - Math.sin(ang) * 9;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(hx, hy); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - Math.cos(ang - 0.42) * 9, y1 - Math.sin(ang - 0.42) * 9);
      ctx.lineTo(x1 - Math.cos(ang + 0.42) * 9, y1 - Math.sin(ang + 0.42) * 9);
      ctx.closePath(); ctx.fill();
    }

    function draw() {
      var f = KV.fit(cv), ctx = f.ctx, w = f.w, h = f.h;
      ctx.clearRect(0, 0, w, h);
      var s = Math.min(w / 5.8, h / 5.4);
      var ox = w / 2, oy = h / 2;
      var D = disp;
      function P(x, y) { return [ox + (D.a * x + D.b * y) * s, oy - (D.c * x + D.d * y) * s]; }
      function seg(p, q) { ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); }

      /* átalakított rács */
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(72,53,31,.36)';
      for (var k = -4; k <= 4; k++) {
        seg(P(k, -4), P(k, 4));
        seg(P(-4, k), P(4, k));
      }

      /* tengelyek */
      ctx.strokeStyle = 'rgba(35,25,16,.58)';
      ctx.lineWidth = 1.2;
      seg(P(-4, 0), P(4, 0));
      seg(P(0, -4), P(0, 4));

      /* egységnégyzet képe */
      var p0 = P(0, 0), p1 = P(1, 0), p2 = P(1, 1), p3 = P(0, 1);
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath();
      var grd = ctx.createLinearGradient(p0[0], p0[1], p2[0], p2[1]);
      grd.addColorStop(0, 'rgba(224,189,120,.65)');
      grd.addColorStop(1, 'rgba(156,119,48,.38)');
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.strokeStyle = C.gold;
      ctx.lineWidth = 1.8;
      ctx.stroke();

      /* sajátvektorok */
      var e = eigen(D.a, D.b, D.c, D.d);
      if (e.real && Math.abs(D.a * D.d - D.b * D.c) > 0.02) {
        ctx.save();
        var same = Math.abs(e.l1 - e.l2) < 1e-3;
        var dom = Math.abs(e.l2) > Math.abs(e.l1) ? 1 : 0;
        [[e.v1, e.l1], [e.v2, e.l2]].forEach(function (pair, i) {
          if (i === 1 && same) return;
          var v = pair[0], l = Math.hypot(v[0], v[1]);
          if (l < 1e-6) return;
          var vx = v[0] / l, vy = v[1] / l;
          ctx.strokeStyle = i === dom ? C.gold : 'rgba(72,53,31,.72)';
          ctx.lineWidth = i === dom ? 1.9 : 1.3;
          ctx.setLineDash(i === dom ? [7, 4] : [2.5, 4]);
          seg(P(vx * 4, vy * 4), P(-vx * 4, -vy * 4));
        });
        ctx.restore();
      }

      /* bázisvektorok képe */
      drawArrow(ctx, p0[0], p0[1], p1[0], p1[1], C.seal, 2.5);
      drawArrow(ctx, p0[0], p0[1], p3[0], p3[1], '#7a5a20', 2.5);

      /* origó */
      ctx.beginPath();
      ctx.fillStyle = C.ink;
      ctx.arc(p0[0], p0[1], 3, 0, Math.PI * 2);
      ctx.fill();

      /* címkék */
      drawLabel(ctx, 'e₁', p1[0] + 8, p1[1] + 18, C.seal, 13);
      drawLabel(ctx, 'e₂', p3[0] + 8, p3[1] - 7, '#7a5a20', 13);
    }

    function loop() {
      var moving = false;
      ['a', 'b', 'c', 'd'].forEach(function (k) {
        var diff = target[k] - disp[k];
        if (Math.abs(diff) > 0.0005) moving = true;
        disp[k] += diff * 0.14;
      });
      if (!moving) { ['a', 'b', 'c', 'd'].forEach(function (k) { disp[k] = target[k]; }); }
      draw();
      requestAnimationFrame(loop);
    }
    loop();
  });

  /* ---------- 2. kísérlet: A hatványok (sajátirányok) ---------- */
  function drawArrow(ctx, x0, y0, x1, y1, color, lw) {
    var ang = Math.atan2(y1 - y0, x1 - x0), len = Math.hypot(x1 - x0, y1 - y0);
    if (len < 6) return;
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw;
    var hx = x1 - Math.cos(ang) * 9, hy = y1 - Math.sin(ang) * 9;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - Math.cos(ang - 0.42) * 9, y1 - Math.sin(ang - 0.42) * 9);
    ctx.lineTo(x1 - Math.cos(ang + 0.42) * 9, y1 - Math.sin(ang + 0.42) * 9);
    ctx.closePath(); ctx.fill();
  }
  var SUBS = '₀₁₂₃₄₅₆₇₈₉';
  function subNum(n) {
    return String(Math.max(0, Math.round(n))).replace(/\d/g, function (d) { return SUBS[+d]; });
  }

  KV.reg('strang-b', function (root) {
    var cv = root.querySelector('canvas');
    var inputs = {}, vals = {};
    Array.prototype.forEach.call(root.querySelectorAll('input[data-k]'), function (el) { inputs[el.dataset.k] = el; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-v]'), function (el) { vals[el.dataset.v] = el; });
    var eigEl = root.querySelector('[data-eig]');
    var vkEl = root.querySelector('[data-vk]');
    var chips = root.querySelectorAll('.chip[data-preset]');

    var PRESETS = {
      stretch: { a: 2, b: 1, c: 1, d: 2 },
      fib: { a: 1, b: 1, c: 1, d: 0 },
      markov: { a: 0.9, b: 0.2, c: 0.1, d: 0.8 },
      rotate: { a: 0, b: -1, c: 1, d: 0 }
    };
    var A = { a: 2, b: 1, c: 1, d: 2 };
    var kStep = 4;
    var v0 = [1, 0];

    function applyM(m, v) { return [m.a * v[0] + m.b * v[1], m.c * v[0] + m.d * v[1]]; }
    function fmt(x) {
      var ax = Math.abs(x);
      if (ax >= 1000) return x.toFixed(0);
      if (ax >= 100) return x.toFixed(1);
      return x.toFixed(2);
    }

    function updateReadout() {
      var e = eigen(A.a, A.b, A.c, A.d);
      if (!e.real) eigEl.textContent = 'nincs valós sajátvektor';
      else if (Math.abs(e.l1 - e.l2) < 1e-3) eigEl.textContent = 'λ = ' + e.l1.toFixed(2) + ' (kétszeres)';
      else eigEl.textContent = 'λ₁ = ' + e.l1.toFixed(2) + ', λ₂ = ' + e.l2.toFixed(2);
      var v = v0.slice();
      for (var i = 0; i < kStep; i++) v = applyM(A, v);
      vkEl.textContent = '(' + fmt(v[0]) + ', ' + fmt(v[1]) + ')';
    }

    function syncInputs() {
      ['a', 'b', 'c', 'd'].forEach(function (k) {
        inputs[k].value = A[k];
        vals[k].textContent = (+A[k]).toFixed(2);
      });
      inputs.k.value = kStep;
      vals.k.textContent = String(kStep);
    }

    function setPreset(name) {
      var p = PRESETS[name];
      ['a', 'b', 'c', 'd'].forEach(function (k) { A[k] = p[k]; });
      syncInputs();
      updateReadout();
      Array.prototype.forEach.call(chips, function (ch) { ch.classList.toggle('on', ch.dataset.preset === name); });
    }

    Array.prototype.forEach.call(chips, function (ch) {
      ch.addEventListener('click', function () { setPreset(ch.dataset.preset); });
    });
    ['a', 'b', 'c', 'd'].forEach(function (k) {
      inputs[k].addEventListener('input', function () {
        A[k] = +inputs[k].value;
        vals[k].textContent = (+inputs[k].value).toFixed(2);
        Array.prototype.forEach.call(chips, function (ch) { ch.classList.remove('on'); });
        updateReadout();
      });
    });
    inputs.k.addEventListener('input', function () {
      kStep = +inputs.k.value;
      vals.k.textContent = String(kStep);
      updateReadout();
    });

    function draw() {
      var f = KV.fit(cv), ctx = f.ctx, w = f.w, h = f.h;
      ctx.clearRect(0, 0, w, h);
      if (!w || !h) return;

      var pts = [v0];
      for (var i = 0; i < kStep; i++) pts.push(applyM(A, pts[pts.length - 1]));
      var m = 1.2;
      pts.forEach(function (p) { m = Math.max(m, Math.abs(p[0]), Math.abs(p[1])); });
      var s = Math.min(w, h) * 0.40 / m;
      var ox = w / 2, oy = h / 2;
      function P(x, y) { return [ox + x * s, oy - y * s]; }

      /* rács */
      var g = 1;
      [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000].some(function (cand) { g = cand; return cand * s >= 24; });
      var xr = (w / 2) / s, yr = (h / 2) / s;
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(72,53,31,.22)';
      for (var gx = Math.ceil(-xr / g) * g; gx <= xr; gx += g) {
        var pa = P(gx, -yr), pb = P(gx, yr);
        ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
      }
      for (var gy = Math.ceil(-yr / g) * g; gy <= yr; gy += g) {
        var pc = P(-xr, gy), pd = P(xr, gy);
        ctx.beginPath(); ctx.moveTo(pc[0], pc[1]); ctx.lineTo(pd[0], pd[1]); ctx.stroke();
      }
      /* tengelyek */
      ctx.strokeStyle = 'rgba(35,25,16,.55)';
      ctx.lineWidth = 1.2;
      var ax0 = P(-xr, 0), ax1 = P(xr, 0), ay0 = P(0, -yr), ay1 = P(0, yr);
      ctx.beginPath(); ctx.moveTo(ax0[0], ax0[1]); ctx.lineTo(ax1[0], ax1[1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ay0[0], ay0[1]); ctx.lineTo(ay1[0], ay1[1]); ctx.stroke();

      /* sajátvektorok */
      var e = eigen(A.a, A.b, A.c, A.d);
      if (e.real) {
        var same = Math.abs(e.l1 - e.l2) < 1e-3;
        var domIdx = Math.abs(e.l2) > Math.abs(e.l1) ? 1 : 0;
        var tmax = Math.max(w, h) / s;
        [0, 1].forEach(function (idx) {
          if (idx === 1 && same) return;
          var v = idx === 0 ? e.v1 : e.v2;
          var l = Math.hypot(v[0], v[1]);
          if (l < 1e-6) return;
          var ux = v[0] / l, uy = v[1] / l;
          var q1 = P(-ux * tmax, -uy * tmax), q2 = P(ux * tmax, uy * tmax);
          var dom = idx === domIdx;
          ctx.save();
          ctx.setLineDash(dom ? [7, 4] : [2.5, 5]);
          ctx.lineWidth = dom ? 1.9 : 1.3;
          ctx.strokeStyle = dom ? C.gold : 'rgba(72,53,31,.7)';
          ctx.beginPath(); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke();
          ctx.restore();
        });
      }

      /* lépések útja */
      ctx.strokeStyle = 'rgba(140,29,29,.45)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      pts.forEach(function (p, i) { var q = P(p[0], p[1]); if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]); });
      ctx.stroke();
      ctx.fillStyle = C.seal;
      ctx.strokeStyle = 'rgba(251,246,234,.92)';
      ctx.lineWidth = 1.4;
      for (var j = 0; j < pts.length - 1; j++) {
        var q = P(pts[j][0], pts[j][1]);
        ctx.beginPath(); ctx.arc(q[0], q[1], 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      var o = P(0, 0), last = P(pts[pts.length - 1][0], pts[pts.length - 1][1]);
      drawArrow(ctx, o[0], o[1], last[0], last[1], C.seal, 2.5);
      ctx.beginPath(); ctx.fillStyle = C.ink; ctx.arc(o[0], o[1], 3, 0, Math.PI * 2); ctx.fill();

      /* címkék */
      var p0 = P(pts[0][0], pts[0][1]);
      drawLabel(ctx, 'v₀', p0[0] + 8, p0[1] + 18, '#5a4426', 14);
      drawLabel(ctx, 'v' + subNum(kStep), last[0] + 9, last[1] - 8, C.seal, 14);
      drawLabel(ctx, 'k = ' + kStep, 14, 24, '#5a4426', 12);
    }

    function loop() { draw(); requestAnimationFrame(loop); }
    setPreset('stretch');
    loop();
  });
})();
