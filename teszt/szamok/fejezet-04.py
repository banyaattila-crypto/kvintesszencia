"""A káosz rendje (Strogatz-kötet), 4. fejezet (77–96. lap): minden számított érték független ellenőrzése."""
import math
import numpy as np
from scipy.integrate import quad

n = 0
PI = math.pi
D = PI / 180


def egyezik(nev, kapott, vart, tur=5e-4):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, np.round(kapott, 5).tolist())


# 79–80. lap: egyenletes oszcillátor, mutatók találkozása
egyezik('79. lap óramutatók T_tal (perc)', 1 / (1 / 60 - 1 / 720), 65.4545, 5e-4)
egyezik('80. lap napi találkozások', 24 * 60 / (720 / 11), 22.0)
egyezik('80. lap perc- és másodpercmutató (mp)', 1 / (1 / 60 - 1 / 3600), 61.0169, 5e-4)

# 81. lap: egyenetlen oszcillátor T/T0 = 1/sqrt(1 - (a/w)^2) + közvetlen integrál ellenőrzés
for a_rel, vart in ((0.5, 1.155), (0.9, 2.294), (0.99, 7.089), (0.999, 22.366)):
    t_exact = 1 / math.sqrt(1 - a_rel ** 2)
    t_num = quad(lambda th: 1 / (1 - a_rel * math.sin(th)), 0, 2 * PI, limit=500, points=[PI / 2])[0] / (2 * PI)
    egyezik(f'81. lap T/T0 a/w={a_rel}', [t_exact, t_num], [vart, vart], 1e-3)

# 82. lap: szűk keresztmetszet (a/w = 0.99, 90° ± 30° sáv + halastó összevetés)
a99 = 0.99
sav99 = quad(lambda th: 1 / (1 - a99 * math.sin(th)), PI / 2 - PI / 6, PI / 2 + PI / 6)[0] / (2 * PI / math.sqrt(1 - a99 ** 2))
egyezik('82. lap 90°±30° időhányad (a/w=0.99)', sav99, 0.83535, 1e-3)
egyezik('82. lap szűkület közelítés a/w=0.99', (PI * math.sqrt(2) / math.sqrt(1 - a99)) / (2 * PI), 7.0711, 1e-3)
egyezik('82. lap tó 700-300 / teljes', [2 / math.sqrt(5 * 0.0005) * math.atan(200 * math.sqrt(0.0005 / 5)), PI / math.sqrt(5 * 0.0005)], [44.286, 62.832], 5e-3)

# 83. lap: 4.3 feladatok (szűkület határkeresés és mu + cos(theta))
# 1. fel: T1=10 óra r1=0.04 -> T=40 óra r=0.0025; fordítva p1=1.08 T1=10, p2=1.02 T2=20 -> pc=1.00
egyezik('83. lap 1. fel. négyszeres idő -> 1/16 távolság', 0.04 / 16, 0.0025)
egyezik('83. lap 1. fel. határ két mérésből', (4 * 1.02 - 1.08) / 3, 1.0)
# 2. fel: mu=1.25 -> T = 2*pi/sqrt(1.25^2 - 1) = 2*pi/0.75 = 8*pi/3
t_cos = quad(lambda th: 1 / (1.25 + math.cos(th)), 0, 2 * PI)[0]
egyezik('83. lap 2. fel. mu=1.25 periódus', [2 * PI / math.sqrt(1.25 ** 2 - 1), t_cos], [8 * PI / 3, 8 * PI / 3], 1e-4)

# 84–86. lap: motoros inga és Josephson-átmenet
egyezik('84. lap inga gamma=1.1 átlag', math.sqrt(1.1 ** 2 - 1), 0.45826, 5e-4)
egyezik('86. lap 1. fel. M_kr (Nm)', 2.0 * 9.81 * 0.5, 9.81)
egyezik('86. lap 1. fel. gamma=1.1 arány', math.sqrt(1.1 ** 2 - 1) / 1.1, 0.4166, 5e-4)
egyezik('86. lap 1. fel. gamma=2 arány', math.sqrt(2.0 ** 2 - 1) / 2.0, 0.8660, 5e-4)
# Josephson: SI 2019 exact constants e, h
e_si = 1.602176634e-19
h_si = 6.62607015e-34
K_J_GHz_mV = (2 * e_si / h_si) * 1e-12  # GHz / mV
egyezik('86. lap 2. fel. K_J (GHz/mV)', K_J_GHz_mV, 483.5978, 1e-3)
V_mV = 1.0 * 1.0 * math.sqrt(1.25 ** 2 - 1.0)
egyezik('86. lap 2. fel. <V> (mV)', V_mV, 0.75)
egyezik('86. lap 2. fel. f (GHz)', K_J_GHz_mV * V_mV, 362.698, 0.05)

# 87–89. lap: bogár–lámpa és két futó
w_b = 2 * PI / 0.9
A_b = 0.1 * w_b
egyezik('87. lap bogár sáv [T_min, T_max]', [2 * PI / (w_b + A_b), 2 * PI / (w_b - A_b)], [0.81818, 1.0], 5e-4)
O_85 = 2 * PI / 0.85
phi_85 = math.asin((O_85 - w_b) / A_b)
egyezik('87. lap bogár T=0.85 késés (fok, mp)', [phi_85 / D, phi_85 / O_85], [36.03, 0.08508], 0.05)
O_80 = 2 * PI / 0.80
egyezik('87. lap bogár T=0.80 sodródás (mp)', 2 * PI / math.sqrt((O_80 - w_b) ** 2 - A_b ** 2), 12.0, 1e-4)

w1, w2 = 2 * PI / 80.0, 2 * PI / 90.0
egyezik('88. lap futók lekörözés (perc)', (1 / (1 / 80 - 1 / 90)) / 60, 12.0)
egyezik('88. lap futók közös kör K1=K2 (mp)', 2 * PI / ((w1 + w2) / 2), 84.706, 5e-3)
# 89. lap 2. fel: aszimmetrikus csatolás K1=0.003, K2=0.009
K1, K2 = 0.003, 0.009
w_kozos = (K2 * w1 + K1 * w2) / (K1 + K2)
phi_fut = math.asin((w1 - w2) / (K1 + K2))
egyezik('89. lap 2. fel. w1-w2 (rad/s)', w1 - w2, 0.008727, 5e-5)
egyezik('89. lap 2. fel. fáziskülönbség (fok)', phi_fut / D, 46.66, 0.05)
egyezik('89. lap 2. fel. közös kör (mp)', 2 * PI / w_kozos, 82.286, 5e-3)

# 91–92. lap: Kuramoto rendparaméter és összekötő feladat
egyezik('91. lap Kuramoto r (K/Kc=1.25, 4)', [math.sqrt(1 - 1 / 1.25), math.sqrt(1 - 1 / 4)], [0.44721, 0.86603], 5e-4)
z4 = np.mean(np.exp(1j * np.array([0, 0, PI / 2, -PI / 2])))
egyezik('92. lap 4 oszcillátor r', abs(z4), 0.5)
# Összekötő: dphi/dt = 0.2 - K sin(phi) (Delta_w = 0.2 rad/s)
# K=0.25 -> befogás, sin(phi*)=0.8 -> phi*=53.13°, tau=1/(0.25*cos)=1/0.15=6.67 s
egyezik('92. lap összekötő K=0.25 (fok, tau)', [math.asin(0.8) / D, 1 / (0.25 * 0.6)], [53.13, 6.6667], 5e-3)
# K=0.16 -> sodródás, T = 2*pi/sqrt(0.2^2 - 0.16^2) = 2*pi/0.12 = 52.36 s
egyezik('92. lap összekötő K=0.16 sodródás T (mp)', 2 * PI / math.sqrt(0.2 ** 2 - 0.16 ** 2), 52.36, 5e-3)

print(n, 'egyezés')
