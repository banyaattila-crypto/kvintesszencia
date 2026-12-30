"""11. fejezet: Fraktálok. A part és a pálcák ugyanazzal a véletlensorral készülnek, mint az oldalon."""
import numpy as np
from math import log, log2, log10, sqrt, pi, cos, sin, floor
from scipy.integrate import solve_ivp


def veletlen(mag):
    while True:
        mag = mag * 16807 % 2147483647
        yield mag / 2147483647


def part(D, n, mag):
    """véletlen oldalú Koch-szerű görbe, D dimenzióval; a két vége 0 és 1"""
    R = veletlen(mag); r = 4 ** (-1 / D); m = sqrt(r * r - (.5 - r) ** 2); P = [(0., 0.), (1., 0.)]
    for _ in range(n):
        Q = [P[0]]
        for a, b in zip(P, P[1:]):
            dx, dy = b[0] - a[0], b[1] - a[1]; s = 1 if next(R) < .5 else -1
            Q += [(a[0] + r * dx, a[1] + r * dy), (a[0] + dx / 2 - s * m * dy, a[1] + dy / 2 + s * m * dx), (b[0] - r * dx, b[1] - r * dy), b]
        P = Q
    return np.array(P)


def korzo(P, e):
    """a part végiglépése e nyílású körzővel: (lépések, maradék)"""
    c = P[0]; i = 0; n = 0
    while True:
        j = i + 1
        while j < len(P) and np.hypot(*(P[j] - c)) < e: j += 1
        if j >= len(P): return n, np.hypot(*(P[-1] - c))
        a, b = (c if j - 1 == i else P[j - 1]), P[j]; d = b - a; f = a - c
        A = d @ d; B = 2 * f @ d; C = f @ f - e * e
        t = (-B + sqrt(max(0, B * B - 4 * A * C))) / (2 * A); c = a + t * d; i = j - 1; n += 1


print('vonalzó felezése', {D: round(2 ** (D - 1), 4) for D in (1.25, 1.15, 1.13, 1.02)}, 'tizedelése', {D: round(10 ** (D - 1), 3) for D in (1.25, 1.15, 1.14, 1.13, 1.02)})
for mag in (3, 7, 11, 19, 23, 42, 77):
    P = part(1.25, 7, mag); L = []
    for e in (.2, .1, .05, .025, .0125, .00625):
        n, m = korzo(P, e); L.append(n * e + m)
    s = np.polyfit(np.log([.2, .1, .05, .025, .0125, .00625]), np.log(L), 1)[0]
    print('part', mag, 'hossz km', [round(1000 * q) for q in L], 'D', round(1 - s, 3), 'y', P[:, 1].min().round(2), P[:, 1].max().round(2), 'x', P[:, 0].min().round(2), P[:, 0].max().round(2))
print('Cantor hossz', [round((2 / 3) ** n, 4) for n in (1, 2, 5, 10, 20)], 'd', log(2) / log(3), '1/4 hármasban', '0,0202...', sum(2 / 9 ** k for k in range(1, 30)))
print('hasonlósági', dict(koch=log(4) / log(3), szierp=log(3) / log(2), szonyeg=log(8) / log(3), menger=log(20) / log(3), otod=log(3) / log(5)))
print('Koch hossza 1 m-ről', [(n, round((4 / 3) ** n, 2), 3. ** -n) for n in (5, 10, 20, 50)], 'szakasz atomnyi (1e-10 m)', 10 / log10(3), (4 / 3) ** 21)


def dobozok(X, ks):
    return [len(np.unique(np.floor(X * 2 ** k).astype(np.int64) @ np.array([1, 1 << 20]))) for k in ks]


def surit(P, h=2e-4):
    o = []
    for a, b in zip(P, P[1:]):
        n = max(1, int(np.hypot(*(b - a)) / h)); o.append(a + (b - a) * np.linspace(0, 1, n, endpoint=False)[:, None])
    return np.vstack(o)


def koch(n):
    P = np.array([[0, 0], [1, 0]], float)
    for _ in range(n):
        a, b = P[:-1], P[1:]; d = b - a; Q = np.empty((4 * len(a) + 1, 2)); Q[0::4][:len(a)] = a
        Q[1::4] = a + d / 3; Q[2::4] = a + d / 2 + np.c_[-d[:, 1], d[:, 0]] * sqrt(3) / 6; Q[3::4] = b - d / 3; Q[-1] = P[-1]; P = Q
    return P


ks = range(1, 10)
for nev, X in (('koch', surit(koch(7)) * .98 + [.01, .3]), ('part', surit(part(1.25, 7, 11)) * .9 + [.05, .45])):
    N = dobozok(X, ks); print(nev, N, 'meredekség 2–9', np.polyfit([k * log(2) for k in ks][1:], np.log(N[1:]), 1)[0].round(3))
# szórt pálcák: nem fraktál
for db, hossz in ((60, .06), (100, .06), (150, .05), (200, .04)):
    R = veletlen(5); S = []
    for _ in range(db):
        x, y, a = next(R), next(R), next(R) * pi; S.append(surit(np.array([[x, y], [x + hossz * cos(a), y + hossz * sin(a)]])))
    X = np.vstack(S); X = X[(X >= 0).all(1) & (X < 1).all(1)]; N = dobozok(X, ks); lx = [k * log(2) for k in ks]; ln = np.log(N)
    fit = {}
    for a, b in ((0, 5), (1, 6), (2, 7), (3, 8), (0, 3), (5, 9)):
        c = np.polyfit(lx[a:b], ln[a:b], 1); fit[(a + 1, b)] = (round(c[0], 2), round(np.corrcoef(lx[a:b], ln[a:b])[0, 1] ** 2, 4))
    print('pálcák', db, hossz, N, fit, 'nagyságrend 4 felezés', 4 * log10(2))
print('racionális számok: minden doboz foglalt, d = 1')
# korrelációs dimenzió
def korr(X, eps, kihagy=1):
    n = len(X); C = np.zeros(len(eps)); tot = 0; e2 = np.sort(eps) ** 2
    for i in range(n - kihagy):
        d = ((X[i + kihagy:] - X[i]) ** 2).sum(1); C += np.searchsorted(np.sort(d), e2); tot += len(d)
    return C / tot
f = lambda t, s: [10 * (s[1] - s[0]), 28 * s[0] - s[1] - s[0] * s[2], s[0] * s[1] - 8 / 3 * s[2]]
for n in (3000, 10000):
    X = solve_ivp(f, (0, 50 + n * .25), [1, 1, 20], t_eval=50 + .25 * np.arange(n), rtol=1e-9, atol=1e-9).y.T
    e = 2. ** np.arange(-3, 6); C = korr(X, e); l = np.log2(C); print('Lorenz', n, dict(zip(e, l.round(2))), 'helyi', np.diff(l).round(2), 'illesztés 0,5–8', np.polyfit(np.log2(e[2:7]), l[2:7], 1)[0].round(3))
# időben szomszédos pontok csapdája: sűrű mintavétel, rövid jel
X = solve_ivp(f, (0, 80), [1, 1, 20], t_eval=50 + .003 * np.arange(10000), rtol=1e-9, atol=1e-9).y.T; e = 2. ** np.arange(-3, 6)
print('sűrű minta, szomszédokkal', np.diff(np.log2(korr(X, e))).round(2)); print('           szomszédok nélkül', np.diff(np.log2(korr(X, e, 200))).round(2))
x = .5; o = []
for i in range(40000):
    x = 3.569945671871 * x * (1 - x); o.append(x)
o = np.array(o[10000:]); e = 2. ** -np.arange(3, 13)
so = np.sort(o[:20000]); C = np.array([(np.searchsorted(so, so + q) - np.arange(len(so)) - 1).sum() for q in e]) / (len(so) ** 2 / 2)
print('r végtelen korrelációs', np.polyfit(np.log(e), np.log(C), 1)[0].round(3), 'doboz', np.polyfit(np.arange(4, 14) * log(2), np.log([len(np.unique(np.floor(o * 2 ** k))) for k in range(4, 14)]), 1)[0].round(3))
y = [.5]
for i in range(20000): y.append(3.569945671871 * y[i] * (1 - y[i]))
y = np.array(y)
for n in range(6):
    sz = [sorted((y[i], y[i + 2 ** n])) for i in range(1, 2 ** n + 1)]
    print('fedés', 2 ** n, 'szakasz, kimaradó pont:', sum(not any(a - 1e-9 <= v <= b + 1e-9 for a, b in sz) for v in y[1:]), 'szélesség arány', round(max(b - a for a, b in sz) / min(b - a for a, b in sz), 1))
print('pontszám d=6: egy nagyságrend', sqrt(2 * 10 ** 6), 'két nagyságrend', sqrt(2 * 10 ** 12), 'd korlát 1000, 5000 pont', 2 * log10(1000) - log10(2), 2 * log10(5000) - log10(2))
print('feladat: D két hosszból', 1 + log(620 / 480) / log(4), '1 km-rel', 620 * 5 ** (log(620 / 480) / log(4)), 'öv 5-ből 3', log(3) / log(5), .6 ** 10)
# törésvonal: önaffin, zeta 0,8
print('önaffin: tízszeres nagyítás meredekségnyereség', 10 ** .2, '1 mm-en 0,1 mm, 100 mm-en', .1 * 100 ** .8, 'arány', .1 * 100 ** .8 / 100, 'dim', 2 - .8, 3 - .8)
