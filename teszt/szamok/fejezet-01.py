"""A káosz rendje (Strogatz-kötet), 1. fejezet (3–26. lap): minden számított érték független ellenőrzése."""
import math
import numpy as np

n = 0


def egyezik(nev, kapott, vart, tur=5e-4):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, np.round(kapott, 5).tolist())


def agm(a, b):
    for _ in range(40):
        a, b = (a + b) / 2, math.sqrt(a * b)
    return a


def rk4(f, s, dt, steps):
    s = np.array(s, dtype=float)
    out = [s.copy()]
    t = 0.0
    for _ in range(steps):
        k1 = np.array(f(s, t))
        k2 = np.array(f(s + 0.5 * dt * k1, t + 0.5 * dt))
        k3 = np.array(f(s + 0.5 * dt * k2, t + 0.5 * dt))
        k4 = np.array(f(s + dt * k3, t + dt))
        s = s + (dt / 6.0) * (k1 + 2 * k2 + 2 * k3 + k4)
        t += dt
        out.append(s.copy())
    return np.array(out)


# 8. lap: 1.2 feladatok (rugó-tömeg-csillapító dimenziómentesítés)
m, k, b = 2.0, 50.0, 4.0
w0 = math.sqrt(k / m)
zeta = b / (2 * math.sqrt(k * m))
T0_8 = 2 * math.pi / w0
egyezik('8. lap w0', w0, 5.0)
egyezik('8. lap T0', T0_8, 1.2566, 5e-4)
egyezik('8. lap zeta', zeta, 0.2)
x_8, v_8 = 0.1, -0.5
egyezik('8. lap iranyvektor', [v_8, -(k / m) * x_8 - (b / m) * v_8], [-0.5, -1.5])

# 9–10. lap: inga energiája és szeparatrix
egyezik('10. lap tető energia', 1 - math.cos(math.pi), 2.0)
egyezik('10. lap kritikus sebesség alul', 2 * math.cos(0), 2.0)

# 11–12. lap: pontos lengésidő (AGM + RK4 összevetés + 1 + A^2/16)
a0, b0 = 1.0, math.cos(math.radians(45))
a1, b1 = (a0 + b0) / 2, math.sqrt(a0 * b0)
a2, b2 = (a1 + b1) / 2, math.sqrt(a1 * b1)
a3, b3 = (a2 + b2) / 2, math.sqrt(a2 * b2)
egyezik('12. lap AGM 90° lépések', [a1, b1, a2, b2, a3], [0.85355, 0.84090, 0.84723, 0.84720, 0.84721], 1e-4)
egyezik('12. lap T/T0 90°', 1 / a3, 1.18034, 1e-4)

for deg, vart in ((10, 1.0019), (45, 1.0400), (60, 1.0732), (90, 1.1803), (120, 1.3729), (150, 1.7622), (179, 3.9011)):
    ratio = 1.0 / agm(1.0, math.cos(math.radians(deg) / 2))
    egyezik(f'12. lap T/T0 {deg}°', ratio, vart, 2e-4)
egyezik('12. lap 10° napi hiba (perc)', (1 / agm(1, math.cos(math.radians(5))) - 1) * 1440, 2.74, 2e-2)

# 14. lap: 1.2 feladatok (2. blokk: L=1 m, 60°; átfordulási küszöb)
T0_14 = 2 * math.pi * math.sqrt(1.0 / 9.81)
A_14 = math.radians(60)
approx_14 = 1 + A_14 ** 2 / 16
exact_14 = 1 / agm(1.0, math.cos(A_14 / 2))
egyezik('14. lap 1. fel. T0', T0_14, 2.0061, 5e-4)
egyezik('14. lap 1. fel. 1+A^2/16', approx_14, 1.0685, 5e-4)
egyezik('14. lap 1. fel. T_approx', T0_14 * approx_14, 2.1435, 5e-4)
egyezik('14. lap 1. fel. AGM', exact_14, 1.0732, 5e-4)
egyezik('14. lap 1. fel. T_exact', T0_14 * exact_14, 2.1529, 5e-4)
v_crit_60 = math.sqrt(2 * (1 + math.cos(A_14)))
egyezik('14. lap 2. fel. v_kr(60°)', v_crit_60, math.sqrt(3))
egyezik('14. lap 2. fel. szeparatrix', 2 * math.cos(A_14 / 2), math.sqrt(3))

# 15. lap: szuperpozíció 40° + 80° vs 120° két kis szögű periódus alatt
inga = lambda s, t: [s[1], -math.sin(s[0])]
p40 = rk4(inga, [math.radians(40), 0], 0.005, 2514)
p80 = rk4(inga, [math.radians(80), 0], 0.005, 2514)
p120 = rk4(inga, [math.radians(120), 0], 0.005, 2514)
max_diff_deg = np.max(np.abs(p40[:, 0] + p80[:, 0] - p120[:, 0])) * 180 / math.pi
egyezik('15. lap max szuperpozíció eltérés (fok)', max_diff_deg, 181.2, 0.5)

# 17. lap: mérnöki kitérő P-Delta feladat (N_kr=200 kN, Delta0=4 mm)
Nkr, D0 = 200.0, 4.0
egyezik('17. lap 2. fel. N=100 kN', D0 / (1 - 100 / Nkr), 8.0)
egyezik('17. lap 2. fel. N=150 kN', D0 / (1 - 150 / Nkr), 16.0)

# 18. lap: hajtott inga elválás (b=0.5, F=1.15, w=2/3, dx0=0.001)
hajt = lambda s, t: [s[1], -math.sin(s[0]) - 0.5 * s[1] + 1.15 * math.cos((2 / 3) * t)]
h1 = rk4(hajt, [0.2, 0], 0.01, 7000)
h2 = rk4(hajt, [0.201, 0], 0.01, 7000)
idx_div = int(np.argmax(np.abs(h1[:, 0] - h2[:, 0]) > 1.0))
t_div = idx_div * 0.01
egyezik('18. lap hajtott inga elválás t', t_div, 52.0, 1.0)
egyezik('18. lap elválás T0-ban', t_div / (2 * math.pi), 8.3, 0.3)

# 20. lap: előrejelzési horizont (lambda=0.20 s^-1, a=0.1, d0=1e-3 és 1e-4)
lam = 0.20
egyezik('20. lap 2. fel. t1', math.log(0.1 / 1e-3) / lam, 23.026, 2e-2)
egyezik('20. lap 2. fel. t2', math.log(0.1 / 1e-4) / lam, 34.539, 2e-2)
egyezik('20. lap 2. fel. többletidő', math.log(10) / lam, 11.513, 2e-2)

# 22. lap: összekötő feladat (L=2.45 m, g=9.80 m/s^2, b=0.10, A=90°)
w0_22 = math.sqrt(9.80 / 2.45)
T0_22 = 2 * math.pi / w0_22
T_22 = T0_22 / agm(1.0, math.cos(math.radians(45)))
egyezik('22. lap w0', w0_22, 2.0)
egyezik('22. lap T0', T0_22, math.pi)
egyezik('22. lap E0', 1 - math.cos(math.pi / 2), 1.0)
egyezik('22. lap T (90°)', T_22, 3.7081, 5e-4)
egyezik('22. lap v_alja', math.sqrt(2.0), 1.4142, 5e-4)
egyezik('22. lap dE/dtau alul', -0.10 * 2.0, -0.20)

print(n, 'egyezés')
