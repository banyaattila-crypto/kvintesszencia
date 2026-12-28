/* ============================================================
   01 · A tér nyelve — interaktív kísérletek (Strang)
   ============================================================ */
(function () {
  'use strict';
  var KV = window.KV, C = KV.colors;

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
      if (!e.real) eigEl.textContent = 'nincs valós sajátirány';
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
      ctx.strokeStyle = 'rgba(107,83,52,.30)';
      for (var k = -4; k <= 4; k++) {
        seg(P(k, -4), P(k, 4));
        seg(P(-4, k), P(4, k));
      }

      /* tengelyek */
      ctx.strokeStyle = 'rgba(43,32,21,.45)';
      seg(P(-4, 0), P(4, 0));
      seg(P(0, -4), P(0, 4));

      /* egységnégyzet képe */
      var p0 = P(0, 0), p1 = P(1, 0), p2 = P(1, 1), p3 = P(0, 1);
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath();
      ctx.fillStyle = 'rgba(169,129,58,.28)';
      ctx.fill();
      ctx.strokeStyle = C.gold;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      /* sajátirányok */
      var e = eigen(D.a, D.b, D.c, D.d);
      if (e.real && Math.abs(D.a * D.d - D.b * D.c) > 0.02) {
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.lineWidth = 1.3;
        var same = Math.abs(e.l1 - e.l2) < 1e-3;
        [[e.v1, e.l1, C.ink], [e.v2, e.l2, e.l1 < e.l2 && !same ? C.gold : C.seal]].forEach(function (pair, i) {
          if (i === 1 && same) return;
          var v = pair[0], l = Math.hypot(v[0], v[1]);
          if (l < 1e-6) return;
          var vx = v[0] / l, vy = v[1] / l;
          ctx.strokeStyle = pair[2];
          seg(P(vx * 4, vy * 4), P(-vx * 4, -vy * 4));
        });
        ctx.restore();
      }

      /* bázisvektorok képe */
      drawArrow(ctx, p0[0], p0[1], p1[0], p1[1], C.seal, 2.2);
      drawArrow(ctx, p0[0], p0[1], p3[0], p3[1], '#8a6a24', 2.2);

      /* origó */
      ctx.beginPath();
      ctx.fillStyle = C.ink;
      ctx.arc(p0[0], p0[1], 2.6, 0, Math.PI * 2);
      ctx.fill();

      /* címkék */
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.fillStyle = C.seal;
      ctx.fillText('e₁', p1[0] + 7, p1[1] - 5);
      ctx.fillStyle = '#8a6a24';
      ctx.fillText('e₂', p3[0] + 7, p3[1] - 5);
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
})();
