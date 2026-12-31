"""A káosz rendje (Strogatz-kötet), 2. fejezet (27–52. lap): minden számított érték független ellenőrzése."""
import math
import numpy as np

n = 0


def egyezik(nev, kapott, vart, tur=5e-4):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, np.round(kapott, 5).tolist())


def rk4_1d(f, x0, dt, steps):
    x = float(x0)
    out = [x]
    for _ in range(steps):
        k1 = f(x)
        k2 = f(x + 0.5 * dt * k1)
        k3 = f(x + 0.5 * dt * k2)
        k4 = f(x + dt * k3)
        x += (dt / 6.0) * (k1 + 2 * k2 + 2 * k3 + k4)
        out.append(x)
    return np.array(out)


# 28. lap: víztartály h' = 0.3 - 0.2 sqrt(h)
tart = lambda h: 0.3 - 0.2 * math.sqrt(max(0.0, h))
egyezik('28. lap tartály h*', (0.3 / 0.2) ** 2, 2.25)
o_tart = rk4_1d(tart, 0.0, 0.01, 6000)
t95 = int(np.argmax(o_tart >= 0.95 * 2.25)) * 0.01
egyezik('28. lap 95% idő (perc)', t95, 40.53, 0.1)

# 31. lap: 2.2 feladatok (e^-x = x Newton-módszerrel)
x = 0.5
for _ in range(30):
    x -= (math.exp(-x) - x) / (-math.exp(-x) - 1)
egyezik('31. lap e^-x=x', x, 0.56714, 1e-4)
egyezik('31. lap f\'(x*)', -math.exp(-x) - 1, -1.56714, 1e-4)
egyezik('31. lap tau', 1 / (1 + x), 0.6381, 5e-4)

# 32–33. lap: logisztikus pontyos tó (r=0.5, K=1000, N0=50)
N_log = lambda t: 1000.0 / (1.0 + 19.0 * math.exp(-0.5 * t))
egyezik('32. lap csúcsszaporulat', 0.5 * 1000 / 4, 125.0)
egyezik('33. lap félúti idő (év)', 2 * math.log(19), 5.8889, 5e-4)
egyezik('33. lap N(10)', N_log(10), 886.52, 5e-2)
egyezik('33. lap korlátlan exp(5)*50', 50 * math.exp(5), 7420.66, 0.5)

# 35. lap: 2.3 feladatok (baktérium N0=100, K=1000, r=0.4)
egyezik('35. lap 1. fel. t(500)', math.log(9) / 0.4, 5.4931, 5e-4)
egyezik('35. lap 1. fel. t(900)', math.log(81) / 0.4, 10.9861, 5e-4)

# 36–37. lap: lineáris stabilitás (tartály) + köbös lassú lecsengés
egyezik('36. lap tartály f\'(2.25)', -0.1 / math.sqrt(2.25), -1 / 15)
egyezik('36. lap tartály tau', 15.0, 15.0)
egyezik('36. lap 20 cm lin becslés', 20 / math.e, 7.3576, 5e-4)
o_zav = rk4_1d(tart, 2.45, 0.01, 1500)
egyezik('36. lap 20 cm pontos', (o_zav[-1] - 2.25) * 100, 7.46, 2e-2)
egyezik('37. lap köbös t=10', 1 / math.sqrt(21), 0.21822, 1e-4)
egyezik('37. lap exp(-10)', math.exp(-10), 4.54e-5, 1e-6)

# 38. lap: 2.4 feladatok (halastó deriváltak és időállandók)
df_to = lambda x: -3 * x * x + 2.6 * x - 0.3
egyezik('38. lap 1. fel. f\'', [df_to(0), df_to(0.3), df_to(1.0)], [-0.3, 0.21, -0.7])
egyezik('38. lap 1. fel. tau', [1 / 0.3, 1 / 0.21, 1 / 0.7], [3.3333, 4.7619, 1.4286], 5e-4)

# 41. lap: 2.5–2.6 feladatok (tan t robbanás, tartály kiürülés)
egyezik('41. lap 1. fel. pi/2', math.pi / 2, 1.5708, 5e-4)
egyezik('41. lap 2. fel. kiürülés 1m, 4m', [2 * math.sqrt(1) / 0.2, 2 * math.sqrt(4) / 0.2], [10.0, 20.0])

# 42–44. lap: potenciál (halastó + x-x^3) és ajtócsukó
V_to = lambda x: x ** 4 / 4 - 1.3 * x ** 3 / 3 + 0.15 * x * x
egyezik('42. lap halastó gát üresből', V_to(0.3) - V_to(0), 0.003825, 1e-5)
egyezik('42. lap halastó gát teliből', V_to(0.3) - V_to(1), 0.037158, 1e-5)
egyezik('42. lap gátak aránya', (V_to(0.3) - V_to(1)) / (V_to(0.3) - V_to(0)), 9.714, 1e-2)
egyezik('44. lap 1. fel. V(±1)', -0.5 + 0.25, -0.25)
m_a, k_a, b_a = 25.0, 40.0, 100.0
b_kr = 2 * math.sqrt(m_a * k_a)
lam_slow = (-b_a + math.sqrt(b_a ** 2 - 4 * m_a * k_a)) / (2 * m_a)
egyezik('44. lap 2. fel. b_kr', b_kr, 63.2456, 5e-4)
egyezik('44. lap 2. fel. tau_1rend', b_a / k_a, 2.5)
egyezik('44. lap 2. fel. tau_pontos', -1 / lam_slow, 2.2182, 5e-4)

# 45–47. lap: Euler, Heun, RK4 hibák (x'=x(1-x), x0=0.1, t=4) + 2.8 feladatok
f_log = lambda x: x * (1 - x)
exact_4 = 1 / (1 + 9 * math.exp(-4))
egyezik('46. lap pontos x(4)', exact_4, 0.85849, 1e-4)
for dt, ve, vh, vr in (
    (0.5, 0.0135, 0.00861, 5.8e-5),
    (0.25, 0.0055, 0.00215, 3.7e-6),
    (0.125, 0.0025, 0.00054, 2.4e-7),
):
    steps = int(round(4 / dt))
    xe = xh = 0.1
    for _ in range(steps):
        xe += dt * f_log(xe)
        yp = xh + dt * f_log(xh)
        xh += 0.5 * dt * (f_log(xh) + f_log(yp))
    xr = rk4_1d(f_log, 0.1, dt, steps)[-1]
    egyezik(f'46. lap Euler hiba dt={dt}', abs(xe - exact_4), ve, 2e-4)
    egyezik(f'46. lap Heun hiba dt={dt}', abs(xh - exact_4), vh, 5e-5)
    egyezik(f'46. lap RK4 hiba dt={dt}', abs(xr - exact_4), vr, 5e-6)

# 47. lap: 1. fel. x'=-2x Euler; 2. fel. RK4 1 lépés x0=0.5, dt=1
egyezik('47. lap 1. fel. dt=0.4', [(1 - 0.8) ** 1, (1 - 0.8) ** 2], [0.2, 0.04])
egyezik('47. lap 1. fel. dt=1.2', [(1 - 2.4) ** 1, (1 - 2.4) ** 2], [-1.4, 1.96])
k1 = f_log(0.5)
k2 = f_log(0.5 + 0.5 * k1)
k3 = f_log(0.5 + 0.5 * k2)
k4 = f_log(0.5 + k3)
x1_rk4 = 0.5 + (k1 + 2 * k2 + 2 * k3 + k4) / 6
x1_exact = 1 / (1 + math.exp(-1))
egyezik('47. lap 2. fel. k1..k4', [k1, k2, k3, k4], [0.25, 0.234375, 0.236267, 0.194178], 1e-5)
egyezik('47. lap 2. fel. RK4 x(1)', x1_rk4, 0.73091, 5e-5)
egyezik('47. lap 2. fel. pontos x(1)', x1_exact, 0.73106, 5e-5)

# 48. lap: összekötő feladat — halászott tó N' = 0.5 N (1 - N/1000) - 80
f_hal = lambda N: 0.5 * N * (1 - N / 1000) - 80
df_hal = lambda N: 0.5 - 0.001 * N
V_hal = lambda N: N ** 3 / 6000 - 0.25 * N ** 2 + 80 * N
egyezik('48. lap fixpontok', [f_hal(200), f_hal(800)], [0.0, 0.0])
egyezik('48. lap deriváltak', [df_hal(200), df_hal(800)], [0.3, -0.3])
egyezik('48. lap tau', [1 / 0.3, 1 / 0.3], [3.3333, 3.3333], 5e-4)
egyezik('48. lap V(200)-V(800)', V_hal(200) - V_hal(800), 18000.0, 1e-2)
egyezik('48. lap Euler dt_max', 2 / 0.3, 6.6667, 5e-4)

print(n, 'egyezés')
