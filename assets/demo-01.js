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
    ctx.strokeStyle = 'rgba(9,11,17,.92)';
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
      detEl.textContent = det.toFixed(2).replace('.', ',') + (Math.abs(det) < 0.01 ? ' (összenyomva)' : det < 0 ? ' (tükröz)' : '');
      var e = eigen(t.a, t.b, t.c, t.d);
      if (!e.real) eigEl.textContent = 'nincs valós sajátvektor';
      else if (Math.abs(e.l1 - e.l2) < 1e-3) eigEl.textContent = 'λ = ' + e.l1.toFixed(2).replace('.', ',') + ' (kétszeres)';
      else eigEl.textContent = 'λ₁ = ' + e.l1.toFixed(2).replace('.', ',') + ', λ₂ = ' + e.l2.toFixed(2).replace('.', ',');
    }

    function syncInputs() {
      ['a', 'b', 'c', 'd'].forEach(function (k) {
        inputs[k].value = target[k];
        vals[k].textContent = (+target[k]).toFixed(2).replace('.', ',');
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
        vals[k].textContent = (+inputs[k].value).toFixed(2).replace('.', ',');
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
      ctx.strokeStyle = 'rgba(150,168,210,.36)';
      for (var k = -4; k <= 4; k++) {
        seg(P(k, -4), P(k, 4));
        seg(P(-4, k), P(4, k));
      }

      /* tengelyek */
      ctx.strokeStyle = 'rgba(222,228,242,.58)';
      ctx.lineWidth = 1.2;
      seg(P(-4, 0), P(4, 0));
      seg(P(0, -4), P(0, 4));

      /* egységnégyzet képe */
      var p0 = P(0, 0), p1 = P(1, 0), p2 = P(1, 1), p3 = P(0, 1);
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath();
      var grd = ctx.createLinearGradient(p0[0], p0[1], p2[0], p2[1]);
      grd.addColorStop(0, 'rgba(255,194,74,.5)');
      grd.addColorStop(1, 'rgba(255,140,50,.2)');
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
          ctx.strokeStyle = i === dom ? C.gold : 'rgba(150,168,210,.72)';
          ctx.lineWidth = i === dom ? 1.9 : 1.3;
          ctx.setLineDash(i === dom ? [7, 4] : [2.5, 4]);
          seg(P(vx * 4, vy * 4), P(-vx * 4, -vy * 4));
        });
        ctx.restore();
      }

      /* bázisvektorok képe */
      drawArrow(ctx, p0[0], p0[1], p1[0], p1[1], C.seal, 2.5);
      drawArrow(ctx, p0[0], p0[1], p3[0], p3[1], '#ffc24a', 2.5);

      /* origó */
      ctx.beginPath();
      ctx.fillStyle = C.ink;
      ctx.arc(p0[0], p0[1], 3, 0, Math.PI * 2);
      ctx.fill();

      /* címkék */
      drawLabel(ctx, 'e₁', p1[0] + 8, p1[1] + 18, C.seal, 13);
      drawLabel(ctx, 'e₂', p3[0] + 8, p3[1] - 7, '#ffc24a', 13);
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
      if (ax >= 1000) return x.toFixed(0).replace('.', ',');
      if (ax >= 100) return x.toFixed(1).replace('.', ',');
      return x.toFixed(2).replace('.', ',');
    }

    function updateReadout() {
      var e = eigen(A.a, A.b, A.c, A.d);
      if (!e.real) eigEl.textContent = 'nincs valós sajátvektor';
      else if (Math.abs(e.l1 - e.l2) < 1e-3) eigEl.textContent = 'λ = ' + e.l1.toFixed(2).replace('.', ',') + ' (kétszeres)';
      else eigEl.textContent = 'λ₁ = ' + e.l1.toFixed(2).replace('.', ',') + ', λ₂ = ' + e.l2.toFixed(2).replace('.', ',');
      var v = v0.slice();
      for (var i = 0; i < kStep; i++) v = applyM(A, v);
      vkEl.textContent = '(' + fmt(v[0]) + ', ' + fmt(v[1]) + ')';
    }

    function syncInputs() {
      ['a', 'b', 'c', 'd'].forEach(function (k) {
        inputs[k].value = A[k];
        vals[k].textContent = (+A[k]).toFixed(2).replace('.', ',');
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
        vals[k].textContent = (+inputs[k].value).toFixed(2).replace('.', ',');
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
      ctx.strokeStyle = 'rgba(150,168,210,.28)';
      for (var gx = Math.ceil(-xr / g) * g; gx <= xr; gx += g) {
        var pa = P(gx, -yr), pb = P(gx, yr);
        ctx.beginPath(); ctx.moveTo(pa[0], pa[1]); ctx.lineTo(pb[0], pb[1]); ctx.stroke();
      }
      for (var gy = Math.ceil(-yr / g) * g; gy <= yr; gy += g) {
        var pc = P(-xr, gy), pd = P(xr, gy);
        ctx.beginPath(); ctx.moveTo(pc[0], pc[1]); ctx.lineTo(pd[0], pd[1]); ctx.stroke();
      }
      /* tengelyek */
      ctx.strokeStyle = 'rgba(222,228,242,.55)';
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
          ctx.strokeStyle = dom ? C.gold : 'rgba(150,168,210,.7)';
          ctx.beginPath(); ctx.moveTo(q1[0], q1[1]); ctx.lineTo(q2[0], q2[1]); ctx.stroke();
          ctx.restore();
        });
      }

      /* lépések útja */
      ctx.strokeStyle = 'rgba(255,106,80,.45)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      pts.forEach(function (p, i) { var q = P(p[0], p[1]); if (i === 0) ctx.moveTo(q[0], q[1]); else ctx.lineTo(q[0], q[1]); });
      ctx.stroke();
      ctx.fillStyle = C.seal;
      ctx.strokeStyle = 'rgba(9,11,17,.92)';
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
      drawLabel(ctx, 'v₀', p0[0] + 8, p0[1] + 18, '#b9c3dc', 14);
      drawLabel(ctx, 'v' + subNum(kStep), last[0] + 9, last[1] - 8, C.seal, 14);
      drawLabel(ctx, 'k = ' + kStep, 14, 24, '#b9c3dc', 12);
    }

    function loop() { draw(); requestAnimationFrame(loop); }
    setPreset('stretch');
    loop();
  });

  /* ---------- 3. kísérlet: A négy altér ---------- */
  function analyzeM(A, b) {
    var det = A.a * A.d - A.b * A.c;
    var mx = Math.max(Math.abs(A.a), Math.abs(A.b), Math.abs(A.c), Math.abs(A.d));
    var rank = mx < 0.02 ? 0 : (Math.abs(det) < 0.08 ? 1 : 2);
    var col = (Math.abs(A.a) + Math.abs(A.c) > 0.02) ? [A.a, A.c] : [A.b, A.d];
    var row = (Math.abs(A.a) + Math.abs(A.b) > 0.02) ? [A.a, A.b] : [A.c, A.d];
    var solvable = false, xp = null;
    if (rank === 2) {
      solvable = true;
      xp = [(A.d * b[0] - A.b * b[1]) / det, (-A.c * b[0] + A.a * b[1]) / det];
    } else if (rank === 1) {
      var u2 = col[0] * col[0] + col[1] * col[1];
      solvable = Math.abs(col[0] * b[1] - col[1] * b[0]) / Math.sqrt(u2) < 0.045;
      if (solvable) {
        var t = (b[0] * col[0] + b[1] * col[1]) / u2;
        var w0 = (A.a * col[0] + A.c * col[1]) / u2;
        var w1 = (A.b * col[0] + A.d * col[1]) / u2;
        var w2 = w0 * w0 + w1 * w1;
        xp = [t * w0 / w2, t * w1 / w2];
      }
    } else {
      solvable = Math.hypot(b[0], b[1]) < 1e-6;
      xp = solvable ? [0, 0] : null;
    }
    return { det: det, rank: rank, col: col, row: row, solvable: solvable, xp: xp };
  }

  KV.reg('strang-c', function (root) {
    var cv = root.querySelector('canvas');
    var inputs = {}, vals = {};
    Array.prototype.forEach.call(root.querySelectorAll('input[data-k]'), function (el) { inputs[el.dataset.k] = el; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-v]'), function (el) { vals[el.dataset.v] = el; });
    var rankEl = root.querySelector('[data-rank]');
    var nullEl = root.querySelector('[data-null]');
    var detEl = root.querySelector('[data-det]');
    var bEl = root.querySelector('[data-b]');
    var chips = root.querySelectorAll('.chip[data-preset]');

    var PRESETS = {
      full: { a: 2, b: 1, c: 1, d: 2, p: 1, q: 1 },
      pinch: { a: 2, b: 4, c: 1, d: 2, p: 1, q: 1 },
      reflect: { a: 1, b: 0, c: 0, d: -1, p: 1, q: 1 },
      zero: { a: 0, b: 0, c: 0, d: 0, p: 1, q: 1 }
    };
    var A = { a: 2, b: 1, c: 1, d: 2 }, bv = [1, 1];

    function updateReadout() {
      var r = analyzeM(A, bv);
      rankEl.textContent = String(r.rank);
      nullEl.textContent = String(2 - r.rank);
      detEl.textContent = r.det.toFixed(2).replace('.', ',');
      bEl.textContent = r.solvable ? 'van megoldás' : 'nincs megoldás';
    }

    function syncInputs() {
      ['a', 'b', 'c', 'd'].forEach(function (k) { inputs[k].value = A[k]; vals[k].textContent = (+A[k]).toFixed(2).replace('.', ','); });
      inputs.p.value = bv[0]; inputs.q.value = bv[1];
      vals.p.textContent = (+bv[0]).toFixed(2).replace('.', ','); vals.q.textContent = (+bv[1]).toFixed(2).replace('.', ',');
    }

    function setPreset(name) {
      var p = PRESETS[name];
      ['a', 'b', 'c', 'd'].forEach(function (k) { A[k] = p[k]; });
      bv = [p.p, p.q];
      syncInputs(); updateReadout();
      Array.prototype.forEach.call(chips, function (ch) { ch.classList.toggle('on', ch.dataset.preset === name); });
    }

    Array.prototype.forEach.call(chips, function (ch) {
      ch.addEventListener('click', function () { setPreset(ch.dataset.preset); });
    });
    ['a', 'b', 'c', 'd'].forEach(function (k) {
      inputs[k].addEventListener('input', function () {
        A[k] = +inputs[k].value;
        vals[k].textContent = (+inputs[k].value).toFixed(2).replace('.', ',');
        Array.prototype.forEach.call(chips, function (ch) { ch.classList.remove('on'); });
        updateReadout();
      });
    });
    ['p', 'q'].forEach(function (k, i) {
      inputs[k].addEventListener('input', function () {
        bv[i] = +inputs[k].value;
        vals[k].textContent = (+inputs[k].value).toFixed(2).replace('.', ',');
        updateReadout();
      });
    });

    function lab(ctx, text, x, y, color, size, align) {
      ctx.save();
      ctx.font = '600 ' + (size || 11) + 'px "JetBrains Mono", monospace';
      ctx.textAlign = align || 'left';
      ctx.lineJoin = 'round'; ctx.lineWidth = 3.4;
      ctx.strokeStyle = 'rgba(9,11,17,.92)';
      ctx.strokeText(text, x, y);
      ctx.fillStyle = color; ctx.fillText(text, x, y);
      ctx.restore();
    }

    function draw() {
      var f = KV.fit(cv), ctx = f.ctx, w = f.w, h = f.h;
      ctx.clearRect(0, 0, w, h);
      if (!w || !h) return;
      var res = analyzeM(A, bv);
      var gap = Math.max(8, w * 0.014);
      var pw = (w - gap) / 2, top = 24, ph = h - top - 6;
      var R = 3.2;

      function panel(i) {
        var x0 = i === 0 ? 0 : pw + gap;
        var cx = x0 + pw / 2, cy = top + ph / 2;
        var s = Math.min((pw - 22) / (2 * R), (ph - 18) / (2 * R));
        function unit(v) { var l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; }
        /* redefine P with correct s/cx/cy */
        function p(x, y) { return [cx + x * s, cy - y * s]; }
        function extentP(u) { return p(u[0] * R * 0.95, u[1] * R * 0.95); }
        function lineP(a, b, color, lw, dash) {
          ctx.save();
          ctx.strokeStyle = color; ctx.lineWidth = lw;
          if (dash) ctx.setLineDash(dash);
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          ctx.restore();
        }
        function lineLabelP(text, q, color) {
          var lx = Math.max(x0 + 46, Math.min(x0 + pw - 46, q[0]));
          var ly = Math.max(top + 20, Math.min(top + ph - 8, q[1] + (q[1] > cy ? -8 : 14)));
          lab(ctx, text, lx, ly, color, 11, 'center');
        }

        ctx.save();
        ctx.beginPath(); ctx.rect(x0, top, pw, ph); ctx.clip();
        ctx.fillStyle = 'rgba(24,29,42,.4)';
        ctx.fillRect(x0, top, pw, ph);

        /* rács és tengelyek */
        ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(150,168,210,.28)';
        for (var kk = -3; kk <= 3; kk++) {
          var g1 = p(kk, -R), g2 = p(kk, R), g3 = p(-R, kk), g4 = p(R, kk);
          ctx.beginPath(); ctx.moveTo(g1[0], g1[1]); ctx.lineTo(g2[0], g2[1]); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(g3[0], g3[1]); ctx.lineTo(g4[0], g4[1]); ctx.stroke();
        }
        lineP(p(-R, 0), p(R, 0), 'rgba(222,228,242,.55)', 1.2);
        lineP(p(0, -R), p(0, R), 'rgba(222,228,242,.55)', 1.2);

        var o = p(0, 0);

        if (i === 0) {
          if (res.rank === 2) {
            ctx.fillStyle = 'rgba(201,164,92,.16)';
            ctx.fillRect(x0, top, pw, ph);
            lab(ctx, 'sortér = sík', x0 + pw - 8, top + 16, '#ffc24a', 11, 'right');
          } else if (res.rank === 0) {
            ctx.fillStyle = 'rgba(255,106,80,.10)';
            ctx.fillRect(x0, top, pw, ph);
            lab(ctx, 'nulla tér = sík', x0 + pw - 8, top + 16, '#ff6a50', 11, 'right');
          } else {
            var ur = unit(res.row);
            lineP(extentP([-ur[0], -ur[1]]), extentP(ur), '#ffc24a', 2, [7, 4]);
            var un = [-ur[1], ur[0]];
            lineP(extentP([-un[0], -un[1]]), extentP(un), '#ff6a50', 2, [7, 4]);
            if (res.solvable && res.xp) {
              var dl = R * 1.7;
              lineP(p(res.xp[0] - un[0] * dl, res.xp[1] - un[1] * dl), p(res.xp[0] + un[0] * dl, res.xp[1] + un[1] * dl), 'rgba(222,228,242,.7)', 1.5, [3, 4]);
            }
            var er = extentP(ur), en = extentP(un);
            lineLabelP('sortér', er, '#ffc24a');
            lineLabelP('nulla tér', en, '#ff6a50');
          }
          if (res.solvable && res.xp) {
            var xp = res.xp, xi = p(xp[0], xp[1]);
            if (Math.hypot(xp[0], xp[1]) < R * 1.15) {
              drawArrow(ctx, o[0], o[1], xi[0], xi[1], '#f6f1e7', 2);
              ctx.beginPath(); ctx.fillStyle = '#f6f1e7'; ctx.arc(xi[0], xi[1], 3, 0, Math.PI * 2); ctx.fill();
              lab(ctx, 'x_p', xi[0] + 8, xi[1] - 8, '#f6f1e7', 12);
            }
          }
          ctx.beginPath(); ctx.fillStyle = C.ink; ctx.arc(o[0], o[1], 2.8, 0, Math.PI * 2); ctx.fill();
        } else {
          if (res.rank === 2) {
            ctx.fillStyle = 'rgba(201,164,92,.16)';
            ctx.fillRect(x0, top, pw, ph);
            lab(ctx, 'oszlopok tere = sík', x0 + pw - 8, top + 16, '#ffc24a', 11, 'right');
          } else if (res.rank === 0) {
            ctx.fillStyle = 'rgba(255,106,80,.10)';
            ctx.fillRect(x0, top, pw, ph);
            lab(ctx, 'bal-nulla tér = sík', x0 + pw - 8, top + 16, '#ff6a50', 11, 'right');
          } else {
            var uc = unit(res.col);
            lineP(extentP([-uc[0], -uc[1]]), extentP(uc), '#ffc24a', 2, [7, 4]);
            var uln = [-uc[1], uc[0]];
            lineP(extentP([-uln[0], -uln[1]]), extentP(uln), '#ff6a50', 2, [7, 4]);
            var ec = extentP(uc), el = extentP(uln);
            lineLabelP('oszlopok tere', ec, '#ffc24a');
            lineLabelP('bal-nulla tér', el, '#ff6a50');
          }
          if (res.rank > 0) {
            [[[A.a, A.c], '#b9c3dc', 'a₁'], [[A.b, A.d], '#ffc24a', 'a₂']].forEach(function (item) {
              var v = item[0];
              if (Math.hypot(v[0], v[1]) < 0.15) return;
              var q = p(v[0], v[1]);
              if (q[0] < x0 + 6 || q[0] > x0 + pw - 6 || q[1] < top + 6 || q[1] > top + ph - 6) return;
              drawArrow(ctx, o[0], o[1], q[0], q[1], item[1], 2);
              lab(ctx, item[2], q[0] + 7, q[1] + (q[1] > o[1] ? -5 : 13), item[1], 11);
            });
          }
          var bp = p(bv[0], bv[1]);
          drawArrow(ctx, o[0], o[1], bp[0], bp[1], '#ff6a50', 2.6);
          ctx.beginPath(); ctx.fillStyle = '#ff6a50'; ctx.arc(bp[0], bp[1], 3, 0, Math.PI * 2); ctx.fill();
          lab(ctx, 'b', bp[0] + 7, bp[1] - 7, '#ff6a50', 12);
          if (!res.solvable) {
            lab(ctx, 'b nincs a képtérben', x0 + 8, top + 16, '#ff6a50', 11);
          }
          ctx.beginPath(); ctx.fillStyle = C.ink; ctx.arc(o[0], o[1], 2.8, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        ctx.save();
        ctx.strokeStyle = 'rgba(150,168,210,.32)'; ctx.lineWidth = 1;
        ctx.strokeRect(x0 + .5, top + .5, pw - 1, ph - 1);
        ctx.restore();
        lab(ctx, i === 0 ? 'BEMENET · x sík' : 'KIMENET · b sík', x0 + 4, 15, '#d9b56a', 11);
      }

      panel(0);
      panel(1);
    }

    function loop() { draw(); requestAnimationFrame(loop); }
    setPreset('full');
    loop();
  });

  /* ---------- 4. kísérlet: Az ortogonalitás (vetítés) ---------- */
  KV.reg('strang-d', function (root) {
    var cv = root.querySelector('canvas');
    var inputs = {}, vals = {};
    Array.prototype.forEach.call(root.querySelectorAll('input[data-k]'), function (el) { inputs[el.dataset.k] = el; });
    Array.prototype.forEach.call(root.querySelectorAll('[data-v]'), function (el) { vals[el.dataset.v] = el; });
    var dotEl = root.querySelector('[data-dot]');
    var pnEl = root.querySelector('[data-pn]');
    var rnEl = root.querySelector('[data-rn]');
    var chips = root.querySelectorAll('.chip[data-preset]');

    var PRESETS = {
      gen: { t: 20, x: 2, y: 2 },
      perp: { t: 45, x: 1, y: -1 },
      par: { t: 30, x: 2, y: 1 },
      fortyfive: { t: 45, x: 2, y: 2 }
    };
    var S = { t: 20, x: 2, y: 2 };

    function rad(d) { return d * Math.PI / 180; }
    function vec() {
      var u = [Math.cos(rad(S.t)), Math.sin(rad(S.t))];
      var b = [S.x, S.y];
      var dot = b[0] * u[0] + b[1] * u[1];
      var p = [dot * u[0], dot * u[1]];
      var r = [b[0] - p[0], b[1] - p[1]];
      return { u: u, b: b, p: p, r: r, dot: dot };
    }

    function updateReadout() {
      var v = vec();
      dotEl.textContent = v.dot.toFixed(2).replace('.', ',');
      pnEl.textContent = Math.hypot(v.p[0], v.p[1]).toFixed(2).replace('.', ',');
      rnEl.textContent = Math.hypot(v.r[0], v.r[1]).toFixed(2).replace('.', ',');
    }

    function syncInputs() {
      inputs.t.value = S.t; vals.t.textContent = S.t + '°';
      inputs.x.value = S.x; vals.x.textContent = (+S.x).toFixed(2).replace('.', ',');
      inputs.y.value = S.y; vals.y.textContent = (+S.y).toFixed(2).replace('.', ',');
    }

    function setPreset(name) {
      var p = PRESETS[name];
      S.t = p.t; S.x = p.x; S.y = p.y;
      syncInputs(); updateReadout();
      Array.prototype.forEach.call(chips, function (ch) { ch.classList.toggle('on', ch.dataset.preset === name); });
    }

    Array.prototype.forEach.call(chips, function (ch) {
      ch.addEventListener('click', function () { setPreset(ch.dataset.preset); });
    });
    inputs.t.addEventListener('input', function () {
      S.t = +inputs.t.value; vals.t.textContent = S.t + '°';
      Array.prototype.forEach.call(chips, function (ch) { ch.classList.remove('on'); });
      updateReadout();
    });
    inputs.x.addEventListener('input', function () {
      S.x = +inputs.x.value; vals.x.textContent = (+inputs.x.value).toFixed(2).replace('.', ',');
      updateReadout();
    });
    inputs.y.addEventListener('input', function () {
      S.y = +inputs.y.value; vals.y.textContent = (+inputs.y.value).toFixed(2).replace('.', ',');
      updateReadout();
    });

    function draw() {
      var f = KV.fit(cv), ctx = f.ctx, w = f.w, h = f.h;
      ctx.clearRect(0, 0, w, h);
      if (!w || !h) return;
      var v = vec();
      var R = 3.4;
      var cx = w / 2, cy = h / 2;
      var s = Math.min((w - 40) / (2 * R), (h - 40) / (2 * R));
      function P(x, y) { return [cx + x * s, cy - y * s]; }

      /* rács */
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(150,168,210,.28)';
      for (var k = -3; k <= 3; k++) {
        var g1 = P(k, -R), g2 = P(k, R), g3 = P(-R, k), g4 = P(R, k);
        ctx.beginPath(); ctx.moveTo(g1[0], g1[1]); ctx.lineTo(g2[0], g2[1]); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(g3[0], g3[1]); ctx.lineTo(g4[0], g4[1]); ctx.stroke();
      }
      /* tengelyek */
      ctx.strokeStyle = 'rgba(222,228,242,.55)'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(P(-R, 0)[0], P(-R, 0)[1]); ctx.lineTo(P(R, 0)[0], P(R, 0)[1]); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(P(0, -R)[0], P(0, -R)[1]); ctx.lineTo(P(0, R)[0], P(0, R)[1]); ctx.stroke();

      /* egyenes */
      var u = v.u;
      var e1 = P(-u[0] * R, -u[1] * R), e2 = P(u[0] * R, u[1] * R);
      ctx.save(); ctx.setLineDash([7, 4]); ctx.strokeStyle = '#ffc24a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(e1[0], e1[1]); ctx.lineTo(e2[0], e2[1]); ctx.stroke();
      ctx.restore();

      var o = P(0, 0);
      function arrow(x0, y0, x1, y1, color, lw) {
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

      /* b vektor */
      var bp = P(v.b[0], v.b[1]);
      arrow(o[0], o[1], bp[0], bp[1], '#ffc24a', 2.6);
      /* p vetítés */
      var pp = P(v.p[0], v.p[1]);
      arrow(o[0], o[1], pp[0], pp[1], '#ff6a50', 2.6);
      /* r maradék */
      var rp = P(v.r[0], v.r[1]);
      ctx.save(); ctx.setLineDash([4, 3]);
      arrow(bp[0], bp[1], pp[0], pp[1], '#b9c3dc', 1.8);
      ctx.restore();

      ctx.beginPath(); ctx.fillStyle = C.ink; ctx.arc(o[0], o[1], 3, 0, Math.PI * 2); ctx.fill();

      function lab(text, x, y, color, size, align) {
        ctx.save();
        ctx.font = '600 ' + (size || 12) + 'px "JetBrains Mono", monospace';
        ctx.textAlign = align || 'left';
        ctx.lineJoin = 'round'; ctx.lineWidth = 3.4;
        ctx.strokeStyle = 'rgba(9,11,17,.92)';
        ctx.strokeText(text, x, y);
        ctx.fillStyle = color; ctx.fillText(text, x, y);
        ctx.restore();
      }
      lab('b', bp[0] + 8, bp[1] - 8, '#ffc24a', 13);
      lab('p', pp[0] + 8, pp[1] + 14, '#ff6a50', 13);
      lab('r', (bp[0] + pp[0]) / 2 + 8, (bp[1] + pp[1]) / 2, '#b9c3dc', 12);
      lab('egyenes', e2[0] - 60, e2[1] + 18, '#ffc24a', 11);
    }

    function loop() { draw(); requestAnimationFrame(loop); }
    setPreset('gen');
    loop();
  });

})();
