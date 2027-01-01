"""Számítások: IV. A hajló tér (do Carmo), 3. fejezet – A Gauss-leképezés geometriája.

Minden számot külön kiszámol és ellenőriz, mielőtt a 3. fejezetbe kerül.
"""
import math
import numpy as np

eps = 1e-4

def surface_curvatures(fn, u, v):
    """Numerikus E, F, G, e, f, g, k1, k2, K, H tetszőleges x(u,v) felületre."""
    p = fn(u, v)
    xu = (fn(u + eps, v) - fn(u - eps, v)) / (2 * eps)
    xv = (fn(u, v + eps) - fn(u, v - eps)) / (2 * eps)
    xuu = (fn(u + eps, v) - 2 * p + fn(u - eps, v)) / (eps ** 2)
    xvv = (fn(u, v + eps) - 2 * p + fn(u, v - eps)) / (eps ** 2)
    xuv = (fn(u + eps, v + eps) - fn(u + eps, v - eps) - fn(u - eps, v + eps) + fn(u - eps, v - eps)) / (4 * eps ** 2)
    E, F, G = np.dot(xu, xu), np.dot(xu, xv), np.dot(xv, xv)
    cr = np.cross(xu, xv)
    N = cr / np.linalg.norm(cr)
    e, f, g = np.dot(N, xuu), np.dot(N, xuv), np.dot(N, xvv)
    detI = E * G - F * F
    K = (e * g - f * f) / detI
    H = 0.5 * (e * G - 2 * f * F + g * E) / detI
    disc = max(0.0, H * H - K)
    k1 = H + math.sqrt(disc)
    k2 = H - math.sqrt(disc)
    return dict(E=E, F=F, G=G, e=e, f=f, g=g, K=K, H=H, k1=k1, k2=k2, N=N)

# 1. Meusnier és Euler példa (51. lap)
# Gömb (R=2) ferde metszete: sík 60 fokot zár be a normálissal -> k_n = 1/R = 0.5,
# görbület kappa = k_n / cos(60°) = 0.5 / 0.5 = 1.0 (kör sugara r = R cos 60° = 1.0)
R_sph = 2.0
kn_sph = 1.0 / R_sph
kap_oblique = kn_sph / math.cos(math.radians(60))
assert abs(kap_oblique - 1.0) < 1e-12
# Euler-képlet: k1 = 3, k2 = -1, theta = 30 fok -> k_n = 3*(3/4) + (-1)*(1/4) = 9/4 - 1/4 = 2.0
kn_euler = 3.0 * (math.cos(math.radians(30)) ** 2) + (-1.0) * (math.sin(math.radians(30)) ** 2)
assert abs(kn_euler - 2.0) < 1e-12
# Aszimptotikus irány: k_n = 0 -> tan^2(theta) = -k1/k2 = 3 -> tan(theta) = sqrt(3) -> theta = +-60 fok!
th_asymp = math.degrees(math.atan(math.sqrt(3.0)))
assert abs(th_asymp - 60.0) < 1e-12
print(f"1. Meusnier & Euler: kap_ferde={kap_oblique:.2f}, k_n(30°)={kn_euler:.2f}, aszimptotikus=±{th_asymp:.1f}°")

# 2. Hiperbolikus paraboloid z = x^2 - y^2 az origóban (0,0,0) és az (1,1,0) pontban
hp = lambda u, v: np.array([u, v, u*u - v*v])
m_hp0 = surface_curvatures(hp, 0.0, 0.0)
# (0,0): E=1, F=0, G=1, e=2, f=0, g=-2 -> k1=2, k2=-2, K=-4, H=0
assert abs(m_hp0['k1'] - 2.0) < 1e-6 and abs(m_hp0['k2'] - (-2.0)) < 1e-6
assert abs(m_hp0['K'] - (-4.0)) < 1e-6 and abs(m_hp0['H']) < 1e-6
# (1,1): z_x=2, z_y=-2, 1+z_x^2+z_y^2 = 9, z_xx=2, z_yy=-2, z_xy=0
# K = (2*(-2) - 0) / 9^2 = -4/81 = -0.04938...
# H = ( (1+4)*(-2) + (1+4)*2 ) / (2*27) = 0!
m_hp1 = surface_curvatures(hp, 1.0, 1.0)
assert abs(m_hp1['K'] - (-4.0 / 81.0)) < 1e-6 and abs(m_hp1['H']) < 1e-6
print(f"2. Nyereg z=x^2-y^2: (0,0) K={m_hp0['K']:.2f}, H={m_hp0['H']:.2f}; (1,1) K={m_hp1['K']:.5f} (-4/81), H={m_hp1['H']:.4f}")

# 3. Elliptikus paraboloid z = x^2 + 2y^2 az origóban (Dupin-indikátrix)
ep = lambda u, v: np.array([u, v, u*u + 2*v*v])
m_ep0 = surface_curvatures(ep, 0.0, 0.0)
# e=2, f=0, g=4 -> k1=4, k2=2, K=8, H=3; Dupin: 2x^2 + 4y^2 = 1 -> féltengelyek 1/sqrt(2) = 0.707 és 1/2 = 0.500
assert abs(m_ep0['k1'] - 4.0) < 1e-6 and abs(m_ep0['k2'] - 2.0) < 1e-6
assert abs(m_ep0['K'] - 8.0) < 1e-6 and abs(m_ep0['H'] - 3.0) < 1e-6
print(f"3. Paraboloid z=x^2+2y^2 (0,0): k1={m_ep0['k1']:.1f}, k2={m_ep0['k2']:.1f}, K={m_ep0['K']:.1f}, H={m_ep0['H']:.1f}")

# 4. Tórusz (R=3, r=1): x(u,v) = ((3 + cos u) cos v, (3 + cos u) sin v, sin u)
# Külső normálissal (N_ki = (cos u cos v, cos u sin v, sin u) = -(x_u x x_v)/||.||):
# K = cos u / (r (R + r cos u)) = cos u / (3 + cos u)
# H_be = -(R + 2r cos u) / (2 r (R + r cos u)) (vagy kifelé: előjel függ N irányától; |H| = (3 + 2 cos u)/(2(3 + cos u)))
torus = lambda u, v: np.array([(3 + math.cos(u))*math.cos(v), (3 + math.cos(u))*math.sin(v), math.sin(u)])
for name, u_val, K_ex, k1_ex, k2_ex in [
    ("külső (u=0)", 0.0, 1/4, 1.0, 1/4),
    ("felső (u=pi/2)", math.pi/2, 0.0, 1.0, 0.0),
    ("belső (u=pi)", math.pi, -1/2, 1.0, -1/2),
]:
    mt = surface_curvatures(torus, u_val, 0.0)
    # surface_curvatures uses N = (x_u x x_v)/||.|| which points INWARD on this parametrization,
    # so principal curvatures with inward N are (+k1, +k2) — let's verify!
    assert abs(mt['K'] - K_ex) < 1e-6
    assert abs(mt['k1'] - k1_ex) < 1e-6 and abs(mt['k2'] - k2_ex) < 1e-6
    H_ex = 0.5 * (k1_ex + k2_ex)
    assert abs(mt['H'] - H_ex) < 1e-6
    print(f"4. Tórusz {name}: k1={mt['k1']:.3f}, k2={mt['k2']:.3f}, K={mt['K']:.3f}, H={mt['H']:.3f}")

# 5. Pszeudoszféra (traktrix forgatása, a=1):
# r(t) = sin t, z(t) = cos t + ln(tan(t/2)), t in (0, pi/2)
# Állandó Gauss-görbület K = -1/a^2 = -1!
pseudo = lambda t, v: np.array([math.sin(t)*math.cos(v), math.sin(t)*math.sin(v), math.cos(t) + math.log(math.tan(t/2))])
for t_val in [0.4, 0.8, 1.2]:
    mp = surface_curvatures(pseudo, t_val, 0.0)
    assert abs(mp['K'] - (-1.0)) < 1e-5
print("5. Pszeudoszféra (a=1): K = -1,00000 minden t-re ellenőrizve")

# 6. Katenoid: x(u,v) = (cosh u cos v, cosh u sin v, u)
# Minimálfelület: H = 0, K = -1 / cosh^4 u
cat = lambda u, v: np.array([math.cosh(u)*math.cos(v), math.cosh(u)*math.sin(v), u])
for u_val in [0.0, 0.5, 1.0]:
    mc = surface_curvatures(cat, u_val, 0.0)
    K_ex = -1.0 / (math.cosh(u_val) ** 4)
    assert abs(mc['H']) < 1e-6
    assert abs(mc['K'] - K_ex) < 1e-6
print(f"6. Katenoid: H=0 mindenütt; u=0 -> K=-1,000; u=1 -> K={-1/(math.cosh(1)**4):.4f}")

# 7. Helikoid: x(u,v) = (u cos v, u sin v, a v), a = 1
# Minimálfelület és vonalas felület: H = 0, K = -a^2 / (u^2 + a^2)^2
hel = lambda u, v: np.array([u*math.cos(v), u*math.sin(v), v])
for u_val in [0.0, 1.0, 2.0]:
    mh = surface_curvatures(hel, u_val, 0.0)
    K_ex = -1.0 / ((u_val**2 + 1.0) ** 2)
    assert abs(mh['H']) < 1e-6
    assert abs(mh['K'] - K_ex) < 1e-6
print(f"7. Helikoid (a=1): H=0 mindenütt; u=0 -> K=-1,000; u=1 -> K=-0,250; u=2 -> K=-0,040")

# 8. Egyköpenyű hiperboloid: x^2 + y^2 - z^2 = 1
# Vonalas paraméterezés: x(t, v) = (cos t - v sin t, sin t + v cos t, v)
# Ellenőrizzük x^2 + y^2 - z^2 = (cos^2+sin^2) + v^2(sin^2+cos^2) - v^2 = 1!
# v=0 (derékkör, t=0 -> (1,0,0)): E=1, F=1, G=2? Számoljuk!
hyp1 = lambda t, v: np.array([math.cos(t) - v*math.sin(t), math.sin(t) + v*math.cos(t), v])
for v_val in [0.0, 1.0]:
    p = hyp1(0.3, v_val)
    assert abs(p[0]**2 + p[1]**2 - p[2]**2 - 1.0) < 1e-12
mh1 = surface_curvatures(hyp1, 0.0, 0.0)
# (1,0,0)-ban: a vízszintes kör görbülete +1, a függőleges hiperbola görbülete -1 -> K = -1, H = 0!
assert abs(mh1['K'] - (-1.0)) < 1e-6 and abs(mh1['H']) < 1e-6
mh1_v1 = surface_curvatures(hyp1, 0.0, 1.0)
# v=1-nél K = -1 / (1 + 2 v^2)^2 = -1/9!
assert abs(mh1_v1['K'] - (-1.0 / 9.0)) < 1e-6
print(f"8. Egyköpenyű hiperboloid: v=0 -> K={mh1['K']:.3f}, H={mh1['H']:.3f}; v=1 -> K={mh1_v1['K']:.4f} (-1/9)")

# 9. Laplace-Young szappanbuborék (65. lap): R = 2 cm = 0,02 m, gamma = 0,025 N/m
# Szappanbuboréknak KÉT felszíne van (külső+belső): Delta p = 4 gamma / R = 2 * (2 gamma H)
# Egyetlen csepp / egyetlen határfelület: Delta p = 2 gamma H = 2 gamma / R
# Szappanbuborék R = 0,02 m, gamma = 0,025 N/m -> Delta p = 4 * 0.025 / 0.02 = 5,0 Pa
R_bub, gam = 0.02, 0.025
dp_bub = 4 * gam / R_bub
assert abs(dp_bub - 5.0) < 1e-12
# Hengeres tartály vs gömb (belső nyomás, membrán): gömbön k1=k2=1/R -> H=1/R; nyeregtetőn k1=-k2 -> H=0 -> Delta p = 0!
print(f"9. Szappanbuborék (R=2 cm, gamma=0,025 N/m): Delta p = {dp_bub:.1f} Pa")

# 10. Feladatbank: z = x^3 - 3xy^2 (majomnyereg) az origóban (0,0,0):
# z_xx=0, z_xy=0, z_yy=0 -> e=f=g=0 -> síkpont (K=0, H=0, k1=k2=0)
ms = lambda u, v: np.array([u, v, u**3 - 3*u*v*v])
m_ms = surface_curvatures(ms, 0.0, 0.0)
assert abs(m_ms['K']) < 1e-6 and abs(m_ms['H']) < 1e-6
# Gömb (R=5): K = 1/25 = 0,04, H = +-1/5 = +-0,20
# Henger (R=2): k1 = 1/2 = 0,50, k2 = 0, K = 0, H = 0,25
print("10. Majomnyereg origója: K=0, H=0 (síkpont); gömb R=5 -> K=0,04; henger R=2 -> H=0,25")

print("\nMinden 10 ellenőrzés sikeres.")
