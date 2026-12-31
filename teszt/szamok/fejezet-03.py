"""A káosz rendje (Strogatz-kötet), 3. fejezet (53–76. lap): minden számított érték független ellenőrzése."""
import math
import numpy as np
from scipy.optimize import brentq
from scipy.special import ellipk
from scipy.integrate import solve_ivp

n = 0
D = math.pi / 180


def egyezik(nev, kapott, vart, tur=5e-4):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, np.round(kapott, 5).tolist())


# 54–55. lap: halászott tó (nyereg-csomó és kritikus lelassulás)
r_to, K_to = 0.5, 1000.0
for h, n_vart, tau_vart in ((0, 1000, 2.0), (100, 724, 4.5), (120, 600, 10.0), (124, 545, 22.4)):
    s = math.sqrt(1 - 4 * h / (r_to * K_to))
    egyezik(f'55. lap tó H={h} N*', 500 * (1 + s), n_vart, 0.6)
    egyezik(f'55. lap tó H={h} tau', 1 / (r_to * s), tau_vart, 0.1)

ev = lambda t, y: y[0]
ev.terminal = True
s130 = solve_ivp(lambda t, y: [r_to * y[0] * (1 - y[0] / K_to) - 130], (0, 200), [1000], events=ev, rtol=1e-11, atol=1e-11, max_step=0.005)
t_700 = float(np.interp(700, s130.y[0][::-1], s130.t[::-1]))
t_300 = float(np.interp(300, s130.y[0][::-1], s130.t[::-1]))
egyezik('55. lap H=130 kiürülés (év)', s130.t_events[0][0], 54.94, 0.05)
egyezik('55. lap H=130 700-300 (év)', t_300 - t_700, 44.29, 0.05)
egyezik('55. lap H=130 aszimptotikus palacknyak pi/sqrt(a*b)', math.pi / math.sqrt(5.0 * 0.0005), 62.832, 2e-3)

# 56. lap: 3.1 feladatok (ln(1+x) nyereg-csomó és palacknyak pi/sqrt(a))
egyezik('56. lap 1. fel. x*=0, r_c=0', 0.0 + 0.0 - math.log(1.0), 0.0)
egyezik('56. lap 2. fel. a=0.04', math.pi / math.sqrt(0.04), 15.708, 2e-3)
egyezik('56. lap 2. fel. a=0.01', math.pi / math.sqrt(0.01), 31.416, 2e-3)

# 57–59. lap: SIS járvány, lézerküszöb, ráfordításos halászat
egyezik('57. lap SIS R=1.5', 1 - 1 / 1.5, 1 / 3)
egyezik('57. lap SIS R=2.5', 1 - 1 / 2.5, 0.6)
egyezik('58. lap lézer n* = (N0 - k/G)/alpha', (2.0 - 1.0) / 0.5, 2.0)
egyezik('59. lap 1. fel. max hozam e=0.25', 1000 * 0.25 * (1 - 0.5), 125.0)
egyezik('59. lap 2. fel. r*x - ln(1+x), r=1.2', brentq(lambda x: 1.2 * x - math.log(1 + x), -0.8, -1e-6), -0.3137, 5e-4)
egyezik('59. lap 2. fel. r*x - ln(1+x), r=0.8', brentq(lambda x: 0.8 * x - math.log(1 + x), 1e-6, 5.0), 0.53855, 5e-4)

# 60–61, 64. lap: nyomott rúd (szuperkritikus villa)
for lam, vart_fok in ((1.01, 14.0), (1.05, 30.8), (1.10, 42.9), (1.50, 85.7)):
    x_deg = brentq(lambda x: lam * math.sin(x) - x, 1e-4, 3.0) / D
    egyezik(f'61. lap rúd λ={lam}', x_deg, vart_fok, 0.1)
k_el = math.sin(20 * D / 2)
K_el = ellipk(k_el * k_el)
egyezik('61. lap elastica P/Pkr=1.015 w/L', [float((2 * K_el / math.pi) ** 2), float(k_el / K_el)], [1.0154, 0.1102], 5e-3)
egyezik('64. lap 1. fel. köbös λ=1.1 (fok)', math.sqrt(6 * (1 - 1 / 1.1)) / D, 42.31, 0.05)

# 62, 64. lap: szubkritikus villa r x + x^3 - x^5
egyezik('62. lap szubkritikus r_s, x_s', [-0.25, math.sqrt(0.5)], [-0.25, 0.70711], 1e-4)

# 65. lap: tökéletlen rúd (x0 = 2°)
t0 = 2 * D
for lam, p_vart, lin_vart in ((0.0, 2.0, 2.0), (0.5, 4.0, 4.0), (0.8, 9.8, 10.0), (0.9, 17.5, 20.0)):
    x_deg = brentq(lambda x: lam * math.sin(x) - (x - t0), 1e-6, 3.0) / D
    egyezik(f'65. lap ferde 2° λ={lam}', x_deg, p_vart, 0.1)
    egyezik(f'65. lap lin λ={lam}', 2.0 / (1 - lam), lin_vart, 0.1)
x_lam1 = brentq(lambda x: math.sin(x) - (x - t0), 1e-6, 3.0) / D
egyezik('65. lap ferde 2° λ=1', x_lam1, 34.23, 0.05)

# 66, 68. lap: átpattanó acélív
pc = 2 / (3 * math.sqrt(3))
EA = 210e3 * 1000.0  # N
P_kN = pc * EA * (0.1 / 2.0) ** 3 / 1000.0
sigma = 210e3 * (1 - 1 / 3) * (0.1 / 2.0) ** 2 / 2
egyezik('66. lap pc', pc, 0.3849, 2e-4)
egyezik('66. lap acélív P_c (kN)', P_kN, 10.10, 0.05)
egyezik('66. lap acélív feszültség (MPa)', sigma, 175.0, 0.5)
egyezik('68. lap 1. fel. 2h erő, fesz.', [8 * P_kN, 4 * sigma], [80.83, 700.0], 0.2)

# 67–68, 72. lap: csúcskatasztrófa h + rx - x^3 (r=3 -> hc=±2, x=∓1, ugrás +2)
egyezik('68. lap 2. fel. hc(r=3)', 2 * 3 / 3 * math.sqrt(3 / 3), 2.0)
egyezik('68. lap 2. fel. f(2,3,2)=0', 2 + 3 * 2 - 2 ** 3, 0.0)
egyezik('72. lap r=-1, h=2 -> x*=1, tau=0.25', [2 - 1 - 1, 1 / abs(-1 - 3 * 1 ** 2)], [0.0, 0.25])

# 69–71. lap: hernyójárvány (k=10, r=0.5 + paraméteres csúcsgörbe)
roots_h = sorted(np.roots([-0.05, 0.5, -1.05, 0.5]).real)
egyezik('69. lap hernyó gyökök (k=10, r=0.5)', roots_h, [0.6834, 2.0, 7.3166], 5e-4)
g_k = lambda x: 2 * x ** 3 / (x * x - 1) - 10
x1_h = brentq(g_k, 1.001, math.sqrt(3))
x2_h = brentq(g_k, math.sqrt(3), 40)
R_h = lambda x: 2 * x ** 3 / (1 + x * x) ** 2
egyezik('70. lap hernyó határ r1, r2', [R_h(x1_h), R_h(x2_h)], [0.5595, 0.3840], 5e-4)
egyezik('70. lap hernyó x1, x2', [x1_h, x2_h], [1.1378, 4.7813], 5e-4)
ugras_fel = max(np.roots([-R_h(x1_h) / 10, R_h(x1_h), -R_h(x1_h) / 10 - 1, R_h(x1_h)]).real)
vissza_le = min(np.roots([-R_h(x2_h) / 10, R_h(x2_h), -R_h(x2_h) / 10 - 1, R_h(x2_h)]).real)
egyezik('70. lap ugrás fel / vissza le', [ugras_fel, vissza_le], [7.70, 0.43], 0.05)
egyezik('71. lap 1. fel. x=2 (k, r)', [2 * 8 / 3, 2 * 8 / 25], [16 / 3, 0.64])
egyezik('71. lap 1. fel. csúcs x=√3 (k_min, r)', [3 * math.sqrt(3), 3 * math.sqrt(3) / 8], [5.196, 0.6495], 1e-3)

print(n, 'egyezés')
