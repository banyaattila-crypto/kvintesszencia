"""Számítások: IV. A hajló tér (do Carmo), 5. fejezet – Globális differenciálgeometria.

Minden számot külön kiszámol és ellenőriz, mielőtt az 5. fejezetbe kerül.
"""
import math
import numpy as np

# 1. Körülvevő gömbös érintés: kompakt S, legkisebb R sugarú körülvevő gömb érinti p-ben
# -> k1 >= 1/R és k2 >= 1/R -> K >= 1/R^2 > 0!
# Ellipszoid: x^2/4 + y^2/4 + z^2/1 = 1 (a=b=2, c=1)
# K(x,y,z) = 1 / (a^2 b^2 c^2 (x^2/a^4 + y^2/b^4 + z^2/c^4)^2)
# Legkisebb K a póluson (0,0,1): K_min = 1 / (4*4*1 * (1/1)^2) = 1/16 = 0.0625!
# Legnagyobb K az egyenlítőn (2,0,0): K_max = 1 / (16 * (4/16)^2) = 1 / (16 * 1/16) = 1.0!
a_e, b_e, c_e = 2.0, 2.0, 1.0
K_ell_min = 1.0 / ((a_e**2 * b_e**2 * c_e**2) * (1.0 / c_e**2)**2)
K_ell_max = 1.0 / ((a_e**2 * b_e**2 * c_e**2) * (1.0 / a_e**2)**2)
assert abs(K_ell_min - 1/16) < 1e-12
assert abs(K_ell_max - 1.0) < 1e-12
# Bonnet átmérőkorlát erre az ellipszoidra (delta = K_min = 1/16): d <= pi / sqrt(1/16) = 4*pi = 12,57!
# Valódi egyenlítői félkerület (a=2): pi*2 = 2*pi = 6,28 <= 4*pi (teljesül!)
bonnet_ell = math.pi / math.sqrt(K_ell_min)
assert abs(bonnet_ell - 4*math.pi) < 1e-12
print(f"1. Ellipszoid (2,2,1): K_min={K_ell_min:.4f}, K_max={K_ell_max:.2f}, Bonnet d <= {bonnet_ell:.2f} (4pi)")

# 2. Hengeren (R=1) két pont közti belső távolság (Hopf-Rinow minimális geodetikus):
# p = (1, 0, 0), q = (cos(pi/2), sin(pi/2), 2) = (0, 1, 2)
# Rövidebb kiterített út: dtheta = pi/2, dz = 2 -> d = sqrt((pi/2)^2 + 4) = 2.5431
# Másik irányból: dtheta = 3pi/2, dz = 2 -> L2 = sqrt((3pi/2)^2 + 4) = 5.1193
d_cyl1 = math.hypot(math.pi/2, 2.0)
d_cyl2 = math.hypot(3*math.pi/2, 2.0)
assert abs(d_cyl1 - 2.5431) < 1e-3
assert abs(d_cyl2 - 5.1193) < 1e-3
print(f"2. Henger (R=1) belső távolság: min={d_cyl1:.4f}, hosszabb={d_cyl2:.4f}")

# 3. Második variáció L''(0) = int_0^l ((u')^2 - K u^2) ds próbafüggvénnyel u(s) = sin(pi s / l)
# Zárt alak: L''(0) = (l/2) * (pi^2 / l^2 - K)
# R=1 gömbön (K=1), ha l = 1.2 * pi (túlmegy az antipodális ponton!):
l_ov = 1.2 * math.pi
ss = np.linspace(0, l_ov, 40000)
u_fn = np.sin(math.pi * ss / l_ov)
up_fn = (math.pi / l_ov) * np.cos(math.pi * ss / l_ov)
L2_num = np.trapezoid(up_fn**2 - 1.0 * u_fn**2, ss)
L2_ex = (l_ov / 2.0) * ((math.pi / l_ov)**2 - 1.0)
assert abs(L2_num - L2_ex) < 1e-6
assert L2_ex < 0  # szigorúan negatív -> lerövidíthető!
# Konkrétan: (1.2 pi / 2) * (1/1.44 - 1) = 0.6 pi * (-0.44 / 1.44) = -0.5760
assert abs(L2_ex - (-0.5760)) < 1e-3
print(f"3. Második variáció gömbön (l=1,2pi): L''(0) = {L2_ex:.4f} < 0 (num={L2_num:.4f})")

# 4. Jacobi-egyenlet J'' + K J = 0, J(0) = 0, J'(0) = 1:
# K > 0: J(s) = sin(sqrt(K)*s) / sqrt(K) -> első zérushely (konjugált pont): s* = pi / sqrt(K)
# K = 0: J(s) = s
# K < 0: J(s) = sinh(sqrt(|K|)*s) / sqrt(|K|)
# K = +1 -> s* = pi = 3.1416; K = +4 -> s* = pi/2 = 1.5708
# K = -1, s = 3: J(3) = sinh(3) = 10.0179 (míg síkon 3.000)
# K = -4, s = 3: J(3) = sinh(6)/2 = 100.8566 (Ljapunov kitevő lambda = sqrt(|K|) = 2!)
J_k1_s3 = math.sinh(3.0)
J_k4_s3 = math.sinh(6.0) / 2.0
assert abs(J_k1_s3 - 10.0179) < 1e-3
assert abs(J_k4_s3 - 100.8566) < 1e-3
# Numerikus RK4 ellenőrzés K = -1-re
def rk4_jacobi(K_val, s_max, n=1000):
    h = s_max / n
    y, yp = 0.0, 1.0
    for _ in range(n):
        k1y, k1p = yp, -K_val * y
        k2y, k2p = yp + 0.5*h*k1p, -K_val * (y + 0.5*h*k1y)
        k3y, k3p = yp + 0.5*h*k2p, -K_val * (y + 0.5*h*k2y)
        k4y, k4p = yp + h*k3p, -K_val * (y + h*k3y)
        y += h*(k1y + 2*k2y + 2*k3y + k4y)/6
        yp += h*(k1p + 2*k2p + 2*k3p + k4p)/6
    return y
assert abs(rk4_jacobi(-1.0, 3.0) - J_k1_s3) < 1e-7
assert abs(rk4_jacobi(1.0, math.pi)) < 1e-7
print(f"4. Jacobi J(3): K=0 -> 3,00; K=-1 -> {J_k1_s3:.2f}; K=-4 -> {J_k4_s3:.2f}; K=+1 konjugált = pi")

# 5. Poincaré-körlap (hiperbolikus sík K = -1, absztrakt metrika):
# ds^2 = 4(du^2 + dv^2) / (1 - r^2)^2, ahol r^2 = u^2 + v^2 < 1
# Geodetikus távolság origótól r-ig: d(0, r) = int_0^r 2/(1-t^2) dt = ln((1+r)/(1-r))
# r = 0,5 -> d = ln(3) = 1,0986; r = 0,9 -> d = ln(19) = 2,9444; r -> 1 -> d -> inf (teljes!)
d_p05 = math.log((1 + 0.5) / (1 - 0.5))
d_p09 = math.log((1 + 0.9) / (1 - 0.9))
assert abs(d_p05 - math.log(3)) < 1e-12
assert abs(d_p09 - math.log(19)) < 1e-12
# Ellenőrizzük a belső K-t a 76. lap képletével: E = G = 4/(1-u^2-v^2)^2 -> K = -1!
h = 1e-5
def E_poinc(u, v):
    return 4.0 / ((1.0 - u*u - v*v)**2)
def K_iso(fn, u, v):
    # izoterm metrika E = G = lambda^2 -> K = -(1/(2 E)) * Delta(ln E)
    l0 = math.log(fn(u, v))
    lap = (math.log(fn(u+h, v)) + math.log(fn(u-h, v)) + math.log(fn(u, v+h)) + math.log(fn(u, v-h)) - 4*l0) / (h*h)
    return -lap / (2.0 * fn(u, v))
assert abs(K_iso(E_poinc, 0.3, 0.2) - (-1.0)) < 1e-5
print(f"5. Poincaré-körlap (K=-1): d(0; 0,5)={d_p05:.4f} (ln 3), d(0; 0,9)={d_p09:.4f} (ln 19)")

# 6. Fenchel és Fáry-Milnor: zárt kör összgörbülete = 2*pi; lóherecsomó (trefoil) összgörbülete > 4*pi!
# Egyszerű csomózott térgörbe: trefoil (2+cos 3t)cos 2t, (2+cos 3t)sin 2t, sin 3t
ts = np.linspace(0, 2*math.pi, 4000, endpoint=False)
dt = 2*math.pi / 4000
x = (2 + np.cos(3*ts)) * np.cos(2*ts)
y = (2 + np.cos(3*ts)) * np.sin(2*ts)
z = np.sin(3*ts)
pts = np.stack([x, y, z], axis=1)
dp = (np.roll(pts, -1, axis=0) - np.roll(pts, 1, axis=0)) / (2*dt)
ddp = (np.roll(pts, -1, axis=0) - 2*pts + np.roll(pts, 1, axis=0)) / (dt**2)
sp = np.linalg.norm(dp, axis=1)
kap = np.linalg.norm(np.cross(dp, ddp), axis=1) / (sp**3)
tot_k = np.sum(kap * sp) * dt
assert tot_k > 4 * math.pi
print(f"6. Lóherecsomó összgörbülete: {tot_k:.3f} = {tot_k/math.pi:.2f}*pi > 4*pi (Fáry-Milnor teljesül)")

# 7. Feladatbank számok:
# - K >= 0.25 -> Bonnet átmérő <= pi / sqrt(0.25) = 2*pi = 6.283
# - K = -9 -> Ljapunov kitevő lambda = sqrt(9) = 3, konjugált pont nincs
assert abs(math.pi / math.sqrt(0.25) - 2*math.pi) < 1e-12
print("7. Feladatbank (Bonnet K>=0,25 -> 2pi; K=-9 -> lambda=3): rendben")

print("\nMinden 7 ellenőrzés sikeres.")
