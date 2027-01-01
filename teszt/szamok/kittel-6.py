"""Számítások: VII. A kristály belseje (Kittel), 6. fejezet – Energiasávok.

Minden számot külön kiszámol és ellenőriz, mielőtt a 6. fejezetbe kerül.
"""
import math
import numpy as np

# Fizikai alapállandók (SI / CODATA)
hbar = 1.054571817e-34      # J*s
m_e = 9.1093837015e-31      # kg
e_q = 1.602176634e-19       # C
h_P = 6.62607015e-34        # J*s
c_0 = 2.99792458e8          # m/s

# 1. Majdnem szabad elektronmodell: zónahatári energia E0 = hbar^2 (pi/a)^2 / (2m)
def E0_eV(a_A):
    a = a_A * 1e-10
    return (hbar**2 * (math.pi / a)**2 / (2 * m_e)) / e_q

E0_3 = E0_eV(3.00)  # 4.178 eV
U1 = 0.50           # eV -> E_g = 2|U1| = 1.00 eV
E_minus = E0_3 - U1 # 3.678 eV
E_plus = E0_3 + U1  # 4.678 eV
assert abs(E0_3 - 4.178) < 0.005
print(f"1. NFE (a=3,00 Å, |U1|=0,50 eV): E0={E0_3:.3f} eV, E-={E_minus:.3f} eV, E+={E_plus:.3f} eV, Eg={2*U1:.2f} eV")

# 2. Kronig-Penney modell: f(x) = (P/x) sin(x) + cos(x) = cos(ka), x = Ka
# Kittel Fig. 5: P = 3 pi / 2 = 4.7124
def kp_f(x, P):
    return P * math.sin(x) / x + math.cos(x)

def bisect(fn, a, b, tol=1e-10):
    fa, fb = fn(a), fn(b)
    assert fa * fb <= 0, f"No sign change on [{a}, {b}]: {fa}, {fb}"
    for _ in range(80):
        m = 0.5 * (a + b)
        fm = fn(m)
        if fa * fm <= 0:
            b, fb = m, fm
        else:
            a, fa = m, fm
    return 0.5 * (a + b)

P_kittel = 1.5 * math.pi  # 4.71239
# 1. sáv: f(x)=+1 (alja, x1 in (0, pi)) .. f(x)=-1 (teteje, x=pi pontosan!)
x1_bot = bisect(lambda x: kp_f(x, P_kittel) - 1.0, 0.1, math.pi - 1e-6)
x1_top = math.pi
# 2. sáv: f(x)=-1 (alja, x2 in (pi, 2pi)) .. f(x)=+1 (teteje, x=2pi pontosan!)
x2_bot = bisect(lambda x: kp_f(x, P_kittel) + 1.0, math.pi + 0.05, 2*math.pi - 1e-6)
x2_top = 2 * math.pi
# Energia E / E0 = (x / pi)^2
e1_bot, e1_top = (x1_bot/math.pi)**2, (x1_top/math.pi)**2
e2_bot, e2_top = (x2_bot/math.pi)**2, (x2_top/math.pi)**2
gap1_ratio = e2_bot - e1_top
# Kittel Fig. 5 ellenőrzés: x1_bot = 2.2505 rad (0.7164 pi), x2_bot = 3pi/2 = 1.5000 pi PONTOSAN!
assert abs(x1_bot / math.pi - 0.7164) < 0.001
assert abs(x2_bot / math.pi - 1.5000) < 1e-9
print(f"2. Kronig-Penney (P=3pi/2={P_kittel:.3f}): 1. sáv Ka/pi=[{x1_bot/math.pi:.3f}, 1.000] -> E/E0=[{e1_bot:.3f}, 1.000]; 2. sáv Ka/pi=[{x2_bot/math.pi:.3f}, 2.000] -> E/E0=[{e2_bot:.3f}, 4.000]; 1. rés={gap1_ratio:.3f} E0")

# 3. 2x2 központi egyenlet a zónahatár közelében és effektív tömeg m*/m
# E_+(dk) = E0 + hbar^2 dk^2/(2m) + sqrt(4 E0 hbar^2 dk^2/(2m) + U^2)
# Kis dk-ra: E_+(dk) ~ E0 + U + (hbar^2 dk^2 / 2m) * (1 + 2 E0 / U) -> m*_+/m = 1 / (1 + 2 E0 / U)
# E_-(dk) ~ E0 - U + (hbar^2 dk^2 / 2m) * (1 - 2 E0 / U) -> m*_-/m = 1 / (1 - 2 E0 / U) < 0!
m_star_plus = 1.0 / (1.0 + 2 * E0_3 / U1)
m_star_minus = 1.0 / (1.0 - 2 * E0_3 / U1)
# Numerikus 2. derivált ellenőrzés:
def E_band_2x2(dk, a_A, U_eV, sign):
    a = a_A * 1e-10
    E0 = E0_eV(a_A)
    dE = (hbar**2 * dk**2 / (2 * m_e)) / e_q
    return E0 + dE + sign * math.sqrt(4 * E0 * dE + U_eV**2)

dk_eps = 1e6  # m^-1
d2E_p = (E_band_2x2(dk_eps, 3.0, 0.5, +1) - 2*E_band_2x2(0, 3.0, 0.5, +1) + E_band_2x2(-dk_eps, 3.0, 0.5, +1)) / (dk_eps**2) * e_q
m_num_p = (hbar**2 / d2E_p) / m_e
assert abs(m_num_p - m_star_plus) / m_star_plus < 1e-4
assert abs(m_star_plus - 0.0565) < 0.001 and abs(m_star_minus - (-0.0636)) < 0.001
print(f"3. 2x2 effektív tömeg (a=3,00 Å, U=0,50 eV): m*+/m = +{m_star_plus:.4f}, m*-/m = {m_star_minus:.4f}")

# 4. Evaneszcens lecsengési hossz a tiltott sáv közepén (E = E0): kappa_max = (|U| / (2 E0)) * (pi / a)
l_dec_3 = (2 * E0_3 / U1) * (3.00 / math.pi)  # 15.96 Å
assert abs(l_dec_3 - 15.96) < 0.05
print(f"4. Evaneszcens lecsengés (a=3,00 Å, U=0,50 eV): l_dec={l_dec_3:.2f} Å (~{l_dec_3/3.0:.2f} a)")

# 5. Optikai elnyelési határhullámhossz: lambda = h c / E_g
hc_eVnm = h_P * c_0 / e_q * 1e9  # 1239.84 eV*nm
lam_dia = hc_eVnm / 5.5          # 225 nm (UV -> átlátszó!)
lam_si = hc_eVnm / 1.12          # 1107 nm (IR -> átlátszatlan!)
lam_gaas = hc_eVnm / 1.42        # 873 nm (közeli IR)
assert abs(lam_dia - 225.4) < 1.0 and abs(lam_si - 1107.0) < 2.0
print(f"5. Optikai határ: Gyémánt (5,5 eV)={lam_dia:.0f} nm (UV), Si (1,12 eV)={lam_si:.0f} nm (IR), GaAs (1,42 eV)={lam_gaas:.0f} nm")

# 6. Összekötő feladat (142. lap): 1D kristály a = 3,50 Å, |U1| = 0,60 eV
E0_syn = E0_eV(3.50)             # 3.070 eV
Eg_syn = 2 * 0.60                # 1.20 eV
E_lo_syn = E0_syn - 0.60         # 2.470 eV
E_hi_syn = E0_syn + 0.60         # 3.670 eV
m_p_syn = 1.0 / (1.0 + 2*E0_syn/0.60)   # 0.0890
m_m_syn = 1.0 / (1.0 - 2*E0_syn/0.60)   # -0.1083
lam_syn = hc_eVnm / Eg_syn       # 1033 nm
l_dec_syn = (2 * E0_syn / 0.60) * (3.50 / math.pi)  # 11.40 Å
assert abs(E0_syn - 3.070) < 0.005
assert abs(m_p_syn - 0.089) < 0.002
assert abs(lam_syn - 1033.2) < 1.0
print(f"6. Összekötő (a=3,50 Å, |U1|=0,60 eV): E0={E0_syn:.2f} eV, sáv=[0, {E_lo_syn:.2f}] és [{E_hi_syn:.2f}, ...], Eg={Eg_syn:.2f} eV, m*+/m={m_p_syn:.3f}, m*-/m={m_m_syn:.3f}, lam={lam_syn:.0f} nm, l_dec={l_dec_syn:.1f} Å")

# 7. Feladatbank (144. lap):
# 7a. a = 4,00 Å -> E0 = 2,350 eV; 1. és 2. sávhatár |U1|=0,40 eV -> E-=1,95, E+=2,75 eV
E0_4 = E0_eV(4.00)
assert abs(E0_4 - 2.350) < 0.005
# 7b. Kronig-Penney kis P (P << 1): 1. sáv alja cos(x) + P sin(x)/x = 1 -> 1 - x^2/2 + P ~ 1 -> x^2 ~ 2P -> E_bot ~ (hbar^2 / m a^2) P
x1_small = bisect(lambda x: kp_f(x, 0.1) - 1.0, 0.01, 2.0)
assert abs(x1_small**2 - 0.2) / 0.2 < 0.03
# 7c. Üres SC rács k=0-nál: 6 db (+-1,0,0) vektor degenerált E = 4 E0 = hbar^2 (2pi/a)^2 / (2m)
print(f"7. Feladatbank: E0(4,00 Å)={E0_4:.3f} eV | kis P=0,1: x1^2={x1_small**2:.4f} vs 2P=0,2000")

print("\nMinden 7 ellenőrzés sikeres.")
