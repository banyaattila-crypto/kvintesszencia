"""Számítások: IV. A hajló tér (do Carmo), 4. fejezet – A felületek belső geometriája.

Minden számot külön kiszámol és ellenőriz, mielőtt a 4. fejezetbe kerül.
"""
import math
import numpy as np

# 1. Kúp kiterítése síkra (74. lap)
# Kúp: r(u) = u sin alpha, z(u) = u cos alpha -> E = 1, F = 0, G = u^2 sin^2 alpha
# Nyílásszög alpha = 30 fok -> sin alpha = 0,5 -> kiterített körcikk szöge 2pi * sin(30°) = pi (180 fok)!
alpha_cone = math.radians(30.0)
sector_deg = 360.0 * math.sin(alpha_cone)
assert abs(sector_deg - 180.0) < 1e-12
print(f"1. Kúp (alpha=30 fok) kiterített körcikk: {sector_deg:.1f} fok (pi rad)")

# 2. Brioschi / ortogonális Theorema Egregium képlet (F = 0):
# K = -1/(2*sqrt(E*G)) * [ d/dv (E_v / sqrt(E*G)) + d/du (G_u / sqrt(E*G)) ]
def K_intrinsic_ortho(E_fn, G_fn, u, v, h=1e-5):
    def sEG(uu, vv):
        return math.sqrt(E_fn(uu, vv) * G_fn(uu, vv))
    def Ev_over_s(uu, vv):
        Ev = (E_fn(uu, vv + h) - E_fn(uu, vv - h)) / (2 * h)
        return Ev / sEG(uu, vv)
    def Gu_over_s(uu, vv):
        Gu = (G_fn(uu + h, vv) - G_fn(uu - h, vv)) / (2 * h)
        return Gu / sEG(uu, vv)
    term1 = (Ev_over_s(u, v + h) - Ev_over_s(u, v - h)) / (2 * h)
    term2 = (Gu_over_s(u + h, v) - Gu_over_s(u - h, v)) / (2 * h)
    return -(term1 + term2) / (2.0 * sEG(u, v))

# Gömb (R=2): E = 4, G = 4 sin^2 u -> K = 1/4 = 0,25
K_sph = K_intrinsic_ortho(lambda u, v: 4.0, lambda u, v: 4.0 * math.sin(u)**2, 1.0, 0.5)
assert abs(K_sph - 0.25) < 1e-6
# Pszeudoszféra (a=1): traktrix ívhosszal r(s) = e^{-s}, E = 1, G = e^{-2s} -> K = -1!
K_ps = K_intrinsic_ortho(lambda u, v: 1.0, lambda u, v: math.exp(-2 * u), 0.7, 0.2)
assert abs(K_ps - (-1.0)) < 1e-6
# Katenoid: E = G = cosh^2 u -> K = -1/cosh^4 u
K_cat = K_intrinsic_ortho(lambda u, v: math.cosh(u)**2, lambda u, v: math.cosh(u)**2, 1.0, 0.0)
assert abs(K_cat - (-1.0 / math.cosh(1.0)**4)) < 1e-6
print(f"2. Belső Theorema Egregium: gömb(R=2) K={K_sph:.4f}, pszeudoszféra K={K_ps:.4f}, katenoid(u=1) K={K_cat:.4f}")

# 3. Christoffel-szimbólumok gömbön (R=1): E = 1, F = 0, G = sin^2 theta
# Gamma^1_22 = -sin theta cos theta, Gamma^2_12 = Gamma^2_21 = cot theta, többi 0
th0 = math.pi / 3  # 60 fok pólustávolság (30 fok szélesség)
G1_22 = -math.sin(th0) * math.cos(th0)
G2_12 = math.cos(th0) / math.sin(th0)
assert abs(G1_22 - (-math.sqrt(3)/4)) < 1e-12
assert abs(G2_12 - (1/math.sqrt(3))) < 1e-12
print(f"3. Gömb Christoffel (theta=60°): Gamma^1_22={G1_22:.4f}, Gamma^2_12={G2_12:.4f}")

# 4. Párhuzamos eltolás és geodetikus görbület gömb szélességi körén (R=1, pólustávolság theta0)
# Kör sugara r = sin theta0, kerület L = 2 pi sin theta0
# Geodetikus görbület: k_g = cot(theta0) / R
# Holonómia egy teljes kör (v: 0 -> 2pi) alatt:
# Az egyenlet: d(alpha)/dv = -cos(theta0) -> teljes elfordulás (a kúp-kiterítéshez / belső irányhoz képest):
# Delta phi = 2 pi (1 - cos theta0) = int_{süveg} K dA!
# Ellenőrzés Gauss-Bonnet-vel: int k_g ds + int_{süveg} K dA = 2 pi
for deg in [30, 60, 90]:
    th = math.radians(deg)
    kg = math.cos(th) / math.sin(th)
    L = 2 * math.pi * math.sin(th)
    int_kg = kg * L  # = 2 pi cos theta0
    int_K = 2 * math.pi * (1.0 - math.cos(th))  # gömbsüveg területe * (1/R^2)
    assert abs((int_kg + int_K) - 2 * math.pi) < 1e-12
    print(f"4. Gömb süveg (theta0={deg}°): k_g={kg:.4f}, int k_g ds={int_kg:.4f}, int K dA={int_K:.4f} (összeg=2pi)")
# Konkrét érték theta0 = 60° (R=1): cos 60° = 0.5 -> int K dA = pi (180°!), k_g = 1/sqrt(3) = 0.5774, int k_g ds = pi!
assert abs(2*math.pi*(1 - 0.5) - math.pi) < 1e-12

# 5. Clairaut-reláció forgásfelületen: r * sin(psi) = c (állandó)
# Paraboloid z = x^2 + y^2: egy geodetikus r0 = 2 távolságból psi0 = 30 fokkal indul a meridiánhoz képest
# c = r0 * sin(psi0) = 2 * 0.5 = 1.0 -> minimális megközelítési sugár (ahol psi = 90°): r_min = c = 1.0!
c_cl = 2.0 * math.sin(math.radians(30.0))
assert abs(c_cl - 1.0) < 1e-12
print(f"5. Clairaut-reláció: r0=2, psi0=30° -> c = r_min = {c_cl:.2f}")

# 6. Geodetikus háromszög Gauss-Bonnet-vel: (alpha + beta + gamma) - pi = int_T K dA
# Oktáns háromszög (R=1): három 90 fokos szög -> 3*90 - 180 = 90 fok = pi/2 rad = (1/8) * 4pi!
# Ha egy gömbháromszög szögei 100°, 80°, 70° -> összeg = 250°, többlet = 70° = 7*pi/18 rad -> terület R=1-nél 7pi/18 = 1.2217
ex_oct = math.radians(90 + 90 + 90 - 180)
assert abs(ex_oct - math.pi/2) < 1e-12
ex_tri = math.radians(100 + 80 + 70 - 180)
assert abs(ex_tri - 7*math.pi/18) < 1e-12
# Hiperbolikus (K=-1) háromszög szögei 30°, 40°, 50° -> összeg 120°, hiány 60° = pi/3 rad -> terület = pi/3 = 1.0472!
def_hyp = math.radians(180 - (30 + 40 + 50))
assert abs(def_hyp - math.pi/3) < 1e-12
print(f"6. Háromszögek: oktáns többlet=pi/2; (100,80,70) A={ex_tri:.4f}; hip.(30,40,50) A={def_hyp:.4f}")

# 7. Globális Gauss-Bonnet közvetlen integrálással tóruszra (R=3, r=1)
# K = cos u / (r(R + r cos u)), dA = r(R + r cos u) du dv -> K dA = cos u du dv!
# int_0^{2pi} int_0^{2pi} cos u du dv = 2pi * [sin u]_0^{2pi} = 0!
# Külön a külső fél (u in [-pi/2, pi/2]): int K dA = 2pi * [sin u]_{-pi/2}^{pi/2} = +4pi!
# Belső fél (u in [pi/2, 3pi/2]): int K dA = 2pi * [sin u]_{pi/2}^{3pi/2} = -4pi!
us_out = np.linspace(-math.pi/2, math.pi/2, 20000)
int_out = 2 * math.pi * np.trapezoid(np.cos(us_out), us_out)
us_in = np.linspace(math.pi/2, 3*math.pi/2, 20000)
int_in = 2 * math.pi * np.trapezoid(np.cos(us_in), us_in)
assert abs(int_out - 4*math.pi) < 1e-6
assert abs(int_in - (-4*math.pi)) < 1e-6
assert abs(int_out + int_in) < 1e-10
print(f"7. Tórusz globális Gauss-Bonnet: külső=+{int_out/(math.pi):.2f}pi, belső={int_in/(math.pi):.2f}pi, összeg=0")

# 8. Foucault-inga (91. lap): szélesség lambda -> napi elfordulás 360° * sin(lambda), teljes kör 24 / sin(lambda) óra
# Budapest: lambda = 47.5 fok (közelítő)
lam_bp = math.radians(47.5)
deg_day = 360.0 * math.sin(lam_bp)
period_h = 24.0 / math.sin(lam_bp)
assert abs(deg_day - 265.42) < 0.05
assert abs(period_h - 32.55) < 0.05
# Megjegyzés: csillagnap 23,934 h, de a tankönyvi egyszerű 24 h-val 265,4°/nap és 32,6 óra;
# 15°/óra * sin(47.5°) = 11,06°/óra
deg_hr = 15.0 * math.sin(lam_bp)
print(f"8. Foucault-inga (Budapest 47,5°): {deg_day:.1f}°/nap ({deg_hr:.2f}°/óra), teljes fordulat {period_h:.1f} óra")

# 9. Gömb geodetikus körének kerülete: C(r) = 2 pi R sin(r/R) < 2 pi r (K > 0)
# Pszeudoszféra (K = -1/a^2): C(r) = 2 pi a sinh(r/a) > 2 pi r (K < 0)
# R = a = 1, r = 0,5: sík = pi = 3,1416; gömb = 2pi sin(0,5) = 3,0123; hip = 2pi sinh(0,5) = 3,2741
r_geo = 0.5
C_flat = 2 * math.pi * r_geo
C_sph = 2 * math.pi * math.sin(r_geo)
C_hyp = 2 * math.pi * math.sinh(r_geo)
assert C_sph < C_flat < C_hyp
print(f"9. Geodetikus kör (r=0,5): gömb={C_sph:.3f} < sík={C_flat:.3f} < hiperbolikus={C_hyp:.3f}")

print("\nMinden 9 ellenőrzés sikeres.")
