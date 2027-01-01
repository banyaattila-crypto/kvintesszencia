"""Számítások: IV. A hajló tér (do Carmo), 2. fejezet – Reguláris felületek.

Minden számot külön kiszámol és ellenőriz, mielőtt a 2. fejezetbe kerül.
"""
import math
import numpy as np

# 1. Sztereografikus vetítés S^2 -> R^2 (északi pólusból N=(0,0,1))
# x(u,v) = (2u, 2v, u^2+v^2-1) / (u^2+v^2+1)
def stereo(u, v):
    d = u*u + v*v + 1.0
    return np.array([2*u/d, 2*v/d, (u*u + v*v - 1.0)/d])

for (u, v) in [(0.0, 0.0), (1.0, 0.0), (1.0, 2.0)]:
    p = stereo(u, v)
    assert abs(np.linalg.norm(p) - 1.0) < 1e-12
    # inverz: u = x/(1-z), v = y/(1-z)
    assert abs(p[0]/(1 - p[2]) - u) < 1e-12
    assert abs(p[1]/(1 - p[2]) - v) < 1e-12
# Konkrét pont (u,v) = (1, 2): d = 6 -> (2/6, 4/6, 4/6) = (1/3, 2/3, 2/3)
assert np.allclose(stereo(1.0, 2.0), [1/3, 2/3, 2/3])

# Sztereografikus metrika: E = G = 4/(u^2+v^2+1)^2, F = 0
eps = 1e-7
for (u, v) in [(0.0, 0.0), (1.0, 2.0)]:
    xu = (stereo(u+eps, v) - stereo(u-eps, v)) / (2*eps)
    xv = (stereo(u, v+eps) - stereo(u, v-eps)) / (2*eps)
    E, F, G = np.dot(xu, xu), np.dot(xu, xv), np.dot(xv, xv)
    d = u*u + v*v + 1.0
    assert abs(E - 4/(d*d)) < 1e-9
    assert abs(G - 4/(d*d)) < 1e-9
    assert abs(F) < 1e-9
# (1,2)-ben E = G = 4/36 = 1/9
assert abs(4/(6**2) - 1/9) < 1e-12
print("1. Sztereografikus vetítés és metrika: rendben; (1,2) -> (1/3,2/3,2/3), E=G=1/9")

# 2. Hiperbolikus paraboloid z = x^2 - y^2 az (1, 1, 0) pontban
# x(u,v) = (u, v, u^2 - v^2)
# x_u = (1, 0, 2u) = (1, 0, 2), x_v = (0, 1, -2v) = (0, 1, -2)
# x_u x x_v = (-2, 2, 1), hossza sqrt(4+4+1) = 3! Szép egész hossz!
xu_hp = np.array([1.0, 0.0, 2.0])
xv_hp = np.array([0.0, 1.0, -2.0])
cr_hp = np.cross(xu_hp, xv_hp)
assert np.allclose(cr_hp, [-2.0, 2.0, 1.0])
assert abs(np.linalg.norm(cr_hp) - 3.0) < 1e-12
# Implicit: f(x,y,z) = x^2 - y^2 - z = 0 -> grad f = (2x, -2y, -1) = (2, -2, -1) = -cr_hp
# Érintősík: 2(x-1) - 2(y-1) - z = 0 -> 2x - 2y - z = 0
print("2. Hiperbolikus paraboloid (1,1,0)-ban: x_u x x_v = (-2,2,1), ||.|| = 3, 2x-2y-z=0")

# 3. Gömb: x(theta, phi) = (R sin theta cos phi, R sin theta sin phi, R cos theta)
# E = R^2, F = 0, G = R^2 sin^2 theta, sqrt(EG-F^2) = R^2 sin theta
# Felszín: int_0^pi int_0^{2pi} R^2 sin theta dphi dtheta = 4 pi R^2
R_s = 2.0
th = math.pi / 3  # 60 fok (szélesség 30 fok)
E_s, F_s, G_s = R_s**2, 0.0, (R_s**2) * (math.sin(th)**2)
assert abs(E_s - 4.0) < 1e-12 and abs(G_s - 3.0) < 1e-12
assert abs(math.sqrt(E_s*G_s - F_s**2) - 2*math.sqrt(3)) < 1e-12
print(f"3. Gömb (R=2, theta=pi/3): E={E_s:.2f}, G={G_s:.2f}, sqrt(EG)={math.sqrt(E_s*G_s):.4f}")

# 4. Loxodróma gömbön: konstans beta szög minden délkörrel
# dphi/dtheta = tan(beta) / sin(theta) -> phi(theta) = tan(beta) * ln(tan(theta/2))
# Ívhossz egyenlítőtől (theta=pi/2) az északi pólusig (theta->0):
# ds = R * sqrt(1 + sin^2(theta)*(dphi/dtheta)^2) dtheta = R * sqrt(1 + tan^2 beta) dtheta = (R / cos beta) dtheta
# L = int_0^{pi/2} (R / cos beta) dtheta = pi * R / (2 cos beta)
for deg, exact_factor in [(45, math.pi*math.sqrt(2)/2), (60, math.pi)]:
    beta = math.radians(deg)
    # Numerikus ellenőrzés Simpson/trapéz szabállyal theta in [1e-6, pi/2]
    ts = np.linspace(1e-6, math.pi/2, 20000)
    dphi_dth = math.tan(beta) / np.sin(ts)
    ds_dth = np.sqrt(1.0 + (np.sin(ts)**2) * (dphi_dth**2))
    L_num = np.trapezoid(ds_dth, ts)
    L_ex = math.pi / (2.0 * math.cos(beta))
    assert abs(L_num - L_ex) < 1e-4
    assert abs(L_ex - exact_factor) < 1e-12
    print(f"4. Loxodróma (R=1, beta={deg} fok): L = {L_ex:.4f} (num={L_num:.4f})")

# 5. Helikoid: x(u,v) = (u cos v, u sin v, a v)
# x_u = (cos v, sin v, 0), x_v = (-u sin v, u cos v, a)
# E = 1, F = 0, G = u^2 + a^2, sqrt(EG-F^2) = sqrt(u^2 + a^2)
# Felszín u in [0, 1], v in [0, 2pi], a = 1:
# A = 2*pi * int_0^1 sqrt(u^2 + 1) du = 2*pi * [ (u/2)sqrt(u^2+1) + (1/2) arsinh(u) ]_0^1
#   = pi * (sqrt(2) + ln(1 + sqrt(2)))
us = np.linspace(0, 1, 50000)
A_hel_num = 2 * math.pi * np.trapezoid(np.sqrt(us*us + 1.0), us)
A_hel_ex = math.pi * (math.sqrt(2.0) + math.log(1.0 + math.sqrt(2.0)))
assert abs(A_hel_num - A_hel_ex) < 1e-7
print(f"5. Helikoid felszín (a=1, u in [0,1], 1 menet): exact = {A_hel_ex:.4f} (num={A_hel_num:.4f})")

# 6. Tórusz (R=3, r=1): x(u,v) = ((R + r cos u) cos v, (R + r cos u) sin v, r sin u)
# E = r^2 = 1, F = 0, G = (R + r cos u)^2 = (3 + cos u)^2
# A = int_0^{2pi} int_0^{2pi} r(R + r cos u) du dv = 4 pi^2 r R = 12 pi^2
R_t, r_t = 3.0, 1.0
A_tor = 4 * (math.pi**2) * r_t * R_t
assert abs(A_tor - 12 * math.pi**2) < 1e-12
# Külső egyenlítőn (u=0): E = 1, F = 0, G = 16.
# Két görbe u=0-ban: alpha_1 irány w_1 = (1, 0) (meridián), alpha_2 irány w_2 = (4, 1) (du/dv=4)
# I(w_1) = 1, I(w_2) = 1*16 + 16*1 = 32, I(w_1, w_2) = 1*4 = 4
# cos(theta) = 4 / (1 * sqrt(32)) = 4 / (4 sqrt(2)) = 1/sqrt(2) -> 45 fok!
w1, w2 = np.array([1.0, 0.0]), np.array([4.0, 1.0])
M_tor = np.array([[1.0, 0.0], [0.0, 16.0]])
cos_ang = (w1 @ M_tor @ w2) / math.sqrt((w1 @ M_tor @ w1) * (w2 @ M_tor @ w2))
assert abs(cos_ang - 1/math.sqrt(2)) < 1e-12
print(f"6. Tórusz (R=3, r=1): A = 12 pi^2 = {A_tor:.4f}; u=0-nál (1,0) és (4,1) szöge = {math.degrees(math.acos(cos_ang)):.1f} fok")

# 7. Möbius-szalag: x(u,v) = ((2 + u cos(v/2)) cos v, (2 + u cos(v/2)) sin v, u sin(v/2))
# u in (-0.5, 0.5), v in [0, 2pi]
def mobius(u, v):
    r = 2.0 + u * math.cos(v/2.0)
    return np.array([r * math.cos(v), r * math.sin(v), u * math.sin(v/2.0)])

def mobius_normal(u, v):
    xu = (mobius(u+eps, v) - mobius(u-eps, v)) / (2*eps)
    xv = (mobius(u, v+eps) - mobius(u, v-eps)) / (2*eps)
    c = np.cross(xu, xv)
    return c, c / np.linalg.norm(c)

c0, n0 = mobius_normal(0.0, 0.0)
c2p, n2p = mobius_normal(0.0, 2*math.pi)
# u=0-on: x_u(0,v) = (cos(v/2)cos v, cos(v/2)sin v, sin(v/2)), x_v(0,v) = (-2 sin v, 2 cos v, 0)
# v=0: x_u=(1,0,0), x_v=(0,2,0) -> x_u x x_v = (0,0,2), N=(0,0,1)
# v=2pi: x_u=(-1,0,0), x_v=(0,2,0) -> x_u x x_v = (0,0,-2), N=(0,0,-1)
assert np.allclose(c0, [0, 0, 2], atol=1e-6)
assert np.allclose(c2p, [0, 0, -2], atol=1e-6)
assert np.allclose(n0, -n2p, atol=1e-6)
print("7. Möbius-szalag: v=0 -> N=(0,0,1), v=2pi -> N=(0,0,-1) (előjelváltás igazolva)")

# 8. Mercator-torzítás és Lambert-hengervetítés
# Mercator: x=R*lambda, y=R*ln(tan(pi/4 + phi/2)) -> dy/dphi = R / cos(phi)
# Gömb metrika (phi szélesség, lambda hosszúság): ds^2 = R^2 dphi^2 + R^2 cos^2(phi) dlambda^2
#                                                       = cos^2(phi) * (dx^2 + dy^2)
# Tehát a térképen az 1x1-es elem területe a valóságban cos^2(phi), vagyis a térkép sec^2(phi)-szeresére nagyítja a területet!
phi_gr = math.radians(70.0)  # Grönland (~70° É)
merc_area_scale = 1.0 / (math.cos(phi_gr)**2)
merc_len_scale = 1.0 / math.cos(phi_gr)
assert abs(merc_area_scale - 8.54863217) < 1e-5
assert abs(merc_len_scale - 2.9238044) < 1e-5
# Lambert-hengervetítés: P(theta, phi) = (R cos phi, R sin phi, R cos theta) = (R cos phi, R sin phi, z) ahol z = R cos theta
# Henger paraméterezve (z, phi)-vel: E_h = 1, F_h = 0, G_h = R^2 -> sqrt(E_h G_h - F_h^2) = R
# Gömb paraméterezve (z, phi)-vel: sin theta = sqrt(1 - z^2/R^2), dtheta/dz = -1/(R sin theta)
# -> E_g = R^2 (dtheta/dz)^2 = 1/sin^2 theta, F_g = 0, G_g = R^2 sin^2 theta -> sqrt(E_g G_g - F_g^2) = R!
z_val = 0.6  # R=1
sin2 = 1.0 - z_val**2
assert abs(math.sqrt((1.0/sin2) * (1.0 * sin2)) - 1.0) < 1e-12
print(f"8. Mercator 70 foknál: hossztorzítás = {merc_len_scale:.2f}x, területtorzítás = {merc_area_scale:.2f}x; Lambert területtartás igazolva")

# 9. Katenoid felszín (feladatbank): x(u,v) = (cosh u cos v, cosh u sin v, u), u in [-1, 1], v in [0, 2pi]
# E = sinh^2 u + 1 = cosh^2 u, F = 0, G = cosh^2 u -> sqrt(EG) = cosh^2 u
# A = 2*pi * int_{-1}^1 cosh^2 u du = 2*pi * [ u/2 + sinh(2u)/4 ]_{-1}^1 = 2*pi * (1 + sinh(2)/2)
us_c = np.linspace(-1, 1, 50000)
A_cat_num = 2 * math.pi * np.trapezoid(np.cosh(us_c)**2, us_c)
A_cat_ex = 2 * math.pi * (1.0 + math.sinh(2.0)/2.0)
assert abs(A_cat_num - A_cat_ex) < 1e-7
print(f"9. Katenoid felszín (u in [-1,1]): exact = {A_cat_ex:.4f} (num={A_cat_num:.4f})")

print("\nMinden 9 ellenőrzés sikeres.")
