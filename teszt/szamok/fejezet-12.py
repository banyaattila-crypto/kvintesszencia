"""12. fejezet: Különös attraktorok. A vonzási határ képe (12. fejezet ábrája) is innen jön: --kep kapcsolóval kiírja."""
import base64, sys
import numpy as np
from math import log, log10, pi, sqrt, cos
from scipy.integrate import solve_ivp
from scipy.spatial import cKDTree
T2 = 2 * pi


def lep(X, Y, t, h, F, d):
    f = lambda x, y, t: (y, -d * y + x - x ** 3 + F * np.cos(t))
    a = f(X, Y, t); b = f(X + h / 2 * a[0], Y + h / 2 * a[1], t + h / 2)
    c = f(X + h / 2 * b[0], Y + h / 2 * b[1], t + h / 2); e = f(X + h * c[0], Y + h * c[1], t + h)
    return X + h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + e[0]), Y + h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + e[1])


def utem(X, Y, F, d, n=1, N=60):
    h = T2 / N
    for _ in range(n):
        for i in range(N): X, Y = lep(X, Y, i * h, h, F, d)
    return X, Y


def vegzet(X, Y, F=.25, d=.25, n=120):
    """a lemez hol köt ki: True = jobb oldali mágnes"""
    return utem(X, Y, F, d, n)[0] > 0


if '--kep' in sys.argv:
    for (x0, x1, y0, y1) in ((-2, 2, -1.25, 1.25), (.3, .7, -.125, .125)):
        w, h = 200, 125
        X, Y = np.meshgrid(x0 + (np.arange(w) + .5) * (x1 - x0) / w, y1 - (np.arange(h) + .5) * (y1 - y0) / h)
        print(base64.b64encode(np.packbits(vegzet(X, Y).ravel()).tobytes()).decode())
    sys.exit()

print('PÉK a=0,3: d', 1 + log(.5) / log(.3), 'terület 5 lépés', .6 ** 5, '1e-3 hiba egységnyi', log(1000) / log(2), '1e-16', 16 / log10(2))
x = y = 0.; H = []
for i in range(220000):
    x, y = 1 - 1.4 * x * x + y, .3 * x; H.append((x, y))
H = np.array(H[100:]); s = 0; v = np.array([1., 0.])
for x, y in H[:100000]:
    v = np.array([-2.8 * x * v[0] + v[1], .3 * v[0]]); n = np.hypot(*v); s += log(n); v /= n
l1 = s / 1e5; l2 = log(.3) - l1; print('HÉNON λ1', l1, 'λ2', l2, 'Kaplan–Yorke', 1 + l1 / -l2, 'kiterjedés', H.min(0).round(3), H.max(0).round(3), '.3^10', .3 ** 10)
N = [len(np.unique(np.floor((H + 2) * 2 ** k).astype(int) @ [1, 1 << 20])) for k in range(3, 10)]; print('  doboz', N, np.polyfit(np.arange(3, 10) * log(2), np.log(N), 1)[0])
fix = (-.7 + sqrt(.49 + 5.6)) / 2.8; print('  nyereg', fix, .3 * fix, 'sajátértékek', np.linalg.eigvals([[-2.8 * fix, 1], [.3, 0]]))
f = lambda t, s: [-s[1] - s[2], s[0] + .2 * s[1], .2 + s[2] * (s[0] - 5.7)]
dt = .02; R = solve_ivp(f, (0, 1200), [1, 1, 0], t_eval=np.arange(200, 1200, dt), rtol=1e-9, atol=1e-9).y.T; X = R[:, 0]
m = np.where((X[1:-1] > X[:-2]) & (X[1:-1] >= X[2:]))[0] + 1; M = X[m]; T = np.diff(m).mean() * dt
print('RÖSSLER átlagos körülfordulás', T, 'csúcsok', M.min().round(2), M.max().round(2), len(M)); o = np.argsort(M[:-1]); q = M[1:][o]; print('  visszatérés: szomszédok szórása', np.abs(np.diff(q)).mean().round(3), 'véletlen sorrendben', np.abs(np.diff(np.random.default_rng(1).permutation(q))).mean().round(3), 'púp helye', M[:-1][np.argmax(M[1:])].round(2))
for tau in (.1, T / 4, T / 2, 3 * T):
    k = int(tau / dt); A = np.c_[X[:-2 * k], X[k:-k], X[2 * k:]]; c = np.linalg.svd(A - A.mean(0), compute_uv=False); print('  késleltetés', round(tau, 2), 'vastagság a hosszhoz (2D)', np.round(np.linalg.svd(A[:, :2] - A[:, :2].mean(0), compute_uv=False)[1] / np.linalg.svd(A[:, :2] - A[:, :2].mean(0), compute_uv=False)[0], 3))
L = solve_ivp(lambda t, s: [10 * (s[1] - s[0]), 28 * s[0] - s[1] - s[0] * s[2], s[0] * s[1] - 8 / 3 * s[2]], (0, 400), [1, 1, 20], t_eval=np.arange(20, 400, .01), rtol=1e-9, atol=1e-9).y.T
z = L[:, 2]; c = np.where((z[1:-1] > z[:-2]) & (z[1:-1] >= z[2:]))[0]; print('LORENZ körülfordulás', np.diff(c).mean() * .01)
for k in (1, 15, 200):
    q = L[k:, 0]; o = L[:-k, 0]; print('  késleltetés', k * .01, 'együttjárás', np.corrcoef(q, o)[0, 1].round(3))
n = i = 0; x = y = 0.
while n < 1300:
    x, y = 1 - 1.4 * x * x + y, .3 * x; i += 1; n += .625 < x < .64 and .185 < y < .191 and i > 50
print('HÉNON lépések a második nagyításhoz', i)
print('szerkezet 2,5 Hz: negyed periódus', 1 / 2.5 / 4)
# rázott lemez
rng = np.random.default_rng(1)
for F in (.1, .18, .25, .3, .4, .45, .5, .6):
    X, Y = utem(rng.uniform(-1.5, 1.5, 150), rng.uniform(-1, 1, 150), F, .25, 500); x0, y0 = X, Y; p = np.zeros(150, int); lo, hi = X.copy(), X.copy(); h = T2 / 60
    for k in range(1, 13):
        for i in range(60): X, Y = lep(X, Y, i * h, h, F, .25); lo = np.minimum(lo, X); hi = np.maximum(hi, X)
        p[(np.hypot(X - x0, Y - y0) < 1e-4) & (p == 0)] = k
    print('LEMEZ F', F, 'ütem', {int(k): int((p == k).sum()) for k in set(p)}, 'egy oldalon marad', int(((lo > 0) | (hi < 0)).sum()), 'kilengés', lo.min().round(2), hi.max().round(2), 'végállapotok', sorted({(float(round(a, 2)), float(round(b, 2))) for a, b in zip(x0[p == 1], y0[p == 1])}))
def ljap(F, d, n=3000, m=40):
    X, Y = utem(rng.uniform(-1, 1, m), rng.uniform(-1, 1, m), F, d, 300); e = 1e-7; U, V = X + e, Y; S = 0
    for _ in range(n):
        X, Y = utem(X, Y, F, d); U, V = utem(U, V, F, d); r = np.hypot(U - X, V - Y); S += np.log(r / e).mean(); U, V = X + (U - X) * e / r, Y + (V - Y) * e / r
    return S / n
for F in (.3, .4): l = ljap(F, .25, 800); print('  λ ütemenként', F, l, 'időegységre', l / T2, 'összehúzás ütemenként', np.exp(-.25 * T2), 'ezredről tizedre', log(100) / l, 'milliomodról tizedre', log(1e5) / l)
for x0 in (.2, .195):
    X, Y = np.array([x0]), np.array([.1]); s = []
    for k in range(60): X, Y = utem(X, Y, .25, .25, 1, 400); s.append(X[0])
    v = np.array(s); u = next(i for i in range(60) if np.all(np.abs(v[i:] - v[-1]) < .05)); print('  F=0,25 indulás', x0, 'vég', v[-1].round(3), 'beáll ütem', u)
X, Y = rng.uniform(-2, 2, 4000), rng.uniform(-1.25, 1.25, 4000); hist = []
for k in range(120): X, Y = utem(X, Y, .25, .25); hist.append(X.copy())
hist = np.array(hist); veg = np.where(hist[-1] > 0, hist[-1][hist[-1] > 0].mean(), hist[-1][hist[-1] < 0].mean()); rossz = np.abs(hist - veg) > .05; b = np.array([np.max(np.nonzero(rossz[:, i])[0], initial=-1) + 1 for i in range(4000)])
print('  tranziens F=0,25: medián, 90%, 99%, max', np.median(b), np.percentile(b, [90, 99]), b.max(), 'jobbra', (hist[-1] > 0).mean())
X, Y = rng.uniform(-2, 2, 12000), rng.uniform(-1.25, 1.25, 12000); a = vegzet(X, Y); E = [.1, .03, .01, .003, .001, .0003]; q = []
for e in E: q.append(((vegzet(X + e, Y) != a) | (vegzet(X - e, Y) != a)).mean())
k = np.polyfit(np.log(E), np.log(q), 1)[0]; print('  bizonytalan hányad', dict(zip(E, np.round(q, 4))), 'kitevő', k, 'tizedelés', 10 ** k, 'határ dim', 2 - k, 'felezéshez', .5 ** (-1 / k))
# metszet dimenziója F=0,4
X, Y = utem(rng.uniform(-1, 1, 400), rng.uniform(-1, 1, 400), .4, .25, 100); P = []
for _ in range(100): X, Y = utem(X, Y, .4, .25); P.append(np.c_[X, Y])
P = np.vstack(P); t = cKDTree(P[:20000]); r = 2. ** -np.arange(1, 8); C = t.count_neighbors(t, r) - 20000; print('  metszet korrelációs dimenziója', np.diff(np.log2(C)).round(2) * -1, 'kiterjedés', P.min(0).round(2), P.max(0).round(2))
