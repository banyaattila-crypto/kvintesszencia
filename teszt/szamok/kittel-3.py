"""Számítások: VII. A kristály belseje (Kittel), 3. fejezet – Kristálykötés és rugalmas állandók.

Minden számot külön kiszámol és ellenőriz, mielőtt a 3. fejezetbe kerül.
"""
import math
import numpy as np

# Fizikai alapállandók (SI / CODATA)
e_q = 1.602176634e-19       # C
eps_0 = 8.8541878128e-12    # F/m
N_A = 6.02214076e23         # 1/mol
k_e = e_q**2 / (4 * math.pi * eps_0)  # e^2 / (4 pi eps_0) [J*m]

# 1. Lennard-Jones nemesgáz kristály: Argon (Kittel Table 4: eps = 167e-16 erg = 1.67e-21 J, sigma = 3.40 Å)
eps_Ar = 1.67e-21           # J
eps_Ar_meV = eps_Ar / e_q * 1e3  # 10.42 meV
sig_Ar = 3.40e-10           # m (3.40 Å)
A12 = 12.13188              # FCC sum p_ij^-12
A6 = 14.45392               # FCC sum p_ij^-6

R_pair_ratio = 2.0**(1/6)   # 1.12246
R0_ratio = (2 * A12 / A6)**(1/6)  # 1.09017
R_pair_Ar = R_pair_ratio * 3.40   # 3.816 Å
R0_Ar = R0_ratio * 3.40           # 3.707 Å

# Klasszikus kohéziós energia egy atomra: U/N = 2 eps [A12 (sig/R)^12 - A6 (sig/R)^6]
def u_lj_fcc(R):
    x = sig_Ar / R
    return 2 * eps_Ar * (A12 * x**12 - A6 * x**6)

u0_Ar = u_lj_fcc(R0_Ar * 1e-10)
u0_Ar_eV = u0_Ar / e_q                      # -0.0897 eV/atom
u0_Ar_kJmol = u0_Ar * N_A / 1e3             # -8.66 kJ/mol
assert abs(R_pair_ratio - 1.1225) < 1e-3
assert abs(R0_ratio - 1.0902) < 1e-3
assert abs(u0_Ar / (-eps_Ar) - 8.610) < 0.01  # -2.1525 * 4 eps = -8.610 eps
assert abs(u0_Ar_eV - (-0.0897)) < 0.001

# FCC LJ térfogati modulus B = V d^2U/dV^2 (V/N = R^3 / sqrt(2))
# Numerikus ellenőrzés V szerint:
V0_Ar = (R0_Ar * 1e-10)**3 / math.sqrt(2)
dV = V0_Ar * 1e-4
def u_lj_V(V):
    R = (V * math.sqrt(2))**(1/3)
    return u_lj_fcc(R)
B_Ar_num = V0_Ar * (u_lj_V(V0_Ar + dV) - 2*u_lj_V(V0_Ar) + u_lj_V(V0_Ar - dV)) / (dV**2)
# Analitikus: B = (4 eps / (9 R0^3 / sqrt(2))) * [12*13*A12*(sig/R0)^12 - 6*7*A6*(sig/R0)^6] / 2
# Mivel d^2u/dR^2 = 2 eps / R0^2 * [156 A12 x^12 - 42 A6 x^6], és dV/dR = 3 R^2 / sqrt(2):
# B = (V / (dV/dR)^2) d^2u/dR^2 = (sqrt(2) / (9 R0)) d^2u/dR^2
x0 = sig_Ar / (R0_Ar * 1e-10)
d2u_dR2 = (2 * eps_Ar / (R0_Ar * 1e-10)**2) * (156 * A12 * x0**12 - 42 * A6 * x0**6)
B_Ar_ana = (math.sqrt(2) / (9 * R0_Ar * 1e-10)) * d2u_dR2
assert abs(B_Ar_num - B_Ar_ana) / B_Ar_ana < 1e-5
print(f"1. Argon LJ: eps={eps_Ar_meV:.2f} meV, R_par={R_pair_Ar:.3f} Å, R0={R0_Ar:.3f} Å, u0={u0_Ar_eV:.4f} eV ({u0_Ar_kJmol:.2f} kJ/mol), B={B_Ar_ana/1e9:.2f} GPa")

# 2. Ionos kristályok: Madelung-állandó és Born-Mayer modell (NaCl, KCl; Kittel Table 7)
alpha_1D = 2 * math.log(2)  # 1.38629
alpha_NaCl = 1.747565
alpha_CsCl = 1.762675
alpha_ZnS = 1.638055
assert abs(alpha_1D - 1.3863) < 1e-4

def ionic_calc(name, R0_A, rho_A, alpha=alpha_NaCl):
    R0 = R0_A * 1e-10
    rho = rho_A * 1e-10
    # Egy ionpár elektrosztatikus és teljes rácsenergiája
    u_mad = -alpha * k_e / R0
    u_tot = u_mad * (1.0 - rho / R0)
    # Térfogati modulus NaCl-szerkezetben: V_par = 2 R^3 -> B = (1 / (18 R0)) d^2u/dR^2
    # d^2u/dR^2 = (alpha k_e / R0^3) * (R0/rho - 2)
    B_ana = (alpha * k_e / (18 * R0**4)) * (R0 / rho - 2.0)
    # Numerikus ellenőrzés:
    zlam = (alpha * k_e * rho / R0**2) * math.exp(R0 / rho)
    def u_bm(V):
        R = (V / 2.0)**(1/3)
        return zlam * math.exp(-R / rho) - alpha * k_e / R
    V0 = 2.0 * R0**3
    dv = V0 * 1e-4
    B_num = V0 * (u_bm(V0 + dv) - 2*u_bm(V0) + u_bm(V0 - dv)) / (dv**2)
    assert abs(B_ana - B_num) / B_ana < 1e-5
    print(f"2. {name}: R0={R0_A:.3f} Å, rho/R0={rho_A/R0_A:.4f}, u_Mad={u_mad/e_q:.2f} eV, u_tot={u_tot/e_q:.2f} eV ({u_tot*N_A/1e3:.1f} kJ/mol), B={B_ana/1e9:.2f} GPa")
    return u_mad/e_q, u_tot/e_q, B_ana/1e9

u_mad_nacl, u_tot_nacl, B_nacl = ionic_calc("NaCl", 2.820, 0.321)
u_mad_kcl, u_tot_kcl, B_kcl = ionic_calc("KCl", 3.147, 0.326)
assert abs(u_tot_nacl - (-7.91)) < 0.02
assert abs(B_nacl - 24.0) < 0.2
assert abs(u_tot_kcl - (-7.17)) < 0.02
assert abs(B_kcl - 17.4) < 0.2
# NaCl semleges atomokhoz viszonyított kohéziós energia: 7.91 - 5.14 + 3.61 = 6.38 eV
E_coh_nacl = 7.91 - 5.14 + 3.61
assert abs(E_coh_nacl - 6.38) < 0.02

# 3. Ionsugár-arány geometriai küszöbök (koordinációs szám 8, 6, 4)
r_8 = math.sqrt(3) - 1       # 0.732
r_6 = math.sqrt(2) - 1       # 0.414
r_4 = math.sqrt(3/2) - 1     # 0.225
assert abs(r_8 - 0.732) < 1e-3 and abs(r_6 - 0.414) < 1e-3 and abs(r_4 - 0.225) < 1e-3
print(f"3. Ionsugár-küszöbök: 8-as={r_8:.3f}, 6-os={r_6:.3f}, 4-es={r_4:.3f}")

# 4. Köbös rugalmas állandók, térfogati modulus B, Zener-anizotrópia A, Young E_[100] és hangsebességek
# Adatok Kittel Table 11 (0 K / 300 K) és Table 12 (300 K) alapjan [GPa], sűrűség [kg/m^3]
crystals = {
    "W (0 K)":      (532.6, 204.9, 163.1, 19317.0),
    "Cu (300 K)":   (168.4, 121.4,  75.4,  8960.0),
    "Si (300 K)":   (166.0,  63.9,  79.6,  2329.0),
    "Gyémánt":      (1076.0, 125.0, 576.0, 3515.0),
    "NaCl (300 K)": ( 48.7,  12.4,  12.6,  2165.0),
}
for name, (c11, c12, c44, rho) in crystals.items():
    B = (c11 + 2*c12) / 3.0
    A = 2 * c44 / (c11 - c12)
    E100 = (c11 - c12) * (c11 + 2*c12) / (c11 + c12)
    # Born stabilitási feltételek
    assert c11 + 2*c12 > 0 and c11 - c12 > 0 and c44 > 0
    # Hangsebességek [m/s] (GPa -> 1e9 Pa)
    vL_100 = math.sqrt(c11 * 1e9 / rho)
    vT_100 = math.sqrt(c44 * 1e9 / rho)
    vL_110 = math.sqrt((c11 + c12 + 2*c44) * 0.5e9 / rho)
    vT1_110 = math.sqrt(c44 * 1e9 / rho)
    vT2_110 = math.sqrt((c11 - c12) * 0.5e9 / rho)
    vL_111 = math.sqrt((c11 + 2*c12 + 4*c44) * 1e9 / (3*rho))
    vT_111 = math.sqrt((c11 - c12 + c44) * 1e9 / (3*rho))
    print(f"4. {name:12s}: B={B:6.1f} GPa, A={A:.2f}, E100={E100:6.1f} GPa | [100] vL={vL_100:.0f}, vT={vT_100:.0f} | [110] vL={vL_110:.0f}, vT1={vT1_110:.0f}, vT2={vT2_110:.0f} | [111] vL={vL_111:.0f}, vT={vT_111:.0f} m/s")

# 5. Christoffel-egyenlet ellenőrzése a (001) síkban (phi = 0 -> [100], phi = pi/4 -> [110])
def christoffel_001(c11, c12, c44, rho, phi):
    nx, ny = math.cos(phi), math.sin(phi)
    Gxx = c11*nx*nx + c44*ny*ny
    Gyy = c44*nx*nx + c11*ny*ny
    Gxy = (c12 + c44)*nx*ny
    tr = Gxx + Gyy
    disc = math.sqrt((Gxx - Gyy)**2 + 4*Gxy*Gxy)
    lam_L = 0.5 * (tr + disc)
    lam_T2 = 0.5 * (tr - disc)
    lam_T1 = c44  # z-polarizált tiszta transzverzális módus
    return math.sqrt(lam_L*1e9/rho), math.sqrt(lam_T1*1e9/rho), math.sqrt(lam_T2*1e9/rho)

c11, c12, c44, rho = crystals["Cu (300 K)"]
assert abs(christoffel_001(c11,c12,c44,rho,0)[0] - math.sqrt(c11*1e9/rho)) < 1e-6
assert abs(christoffel_001(c11,c12,c44,rho,math.pi/4)[0] - math.sqrt((c11+c12+2*c44)*0.5e9/rho)) < 1e-6
assert abs(christoffel_001(c11,c12,c44,rho,math.pi/4)[2] - math.sqrt((c11-c12)*0.5e9/rho)) < 1e-6
print("5. Christoffel (001) síkbeli formula igazolva [100] és [110] irányban.")

# 6. NaCl sűrűségének közvetlen ellenőrzése a = 2 R0 = 5.640 Å és M = 58.443 g/mol alapján
a_nacl = 2 * 2.820e-10
rho_nacl_calc = (4 * 58.443e-3 / N_A) / (a_nacl**3)
assert abs(rho_nacl_calc - 2163.0) < 10.0
# Szilícium sűrűségének ellenőrzése a = 5.430 Å és M = 28.0855 g/mol (8 atom/cella)
rho_si_calc = (8 * 28.0855e-3 / N_A) / ((5.430e-10)**3)
assert abs(rho_si_calc - 2329.0) < 5.0
print(f"6. Sűrűség-ellenőrzés: rho(NaCl)={rho_nacl_calc:.0f} kg/m^3, rho(Si)={rho_si_calc:.0f} kg/m^3")

# 7. Feladatbank kiegészítő számok (72. lap)
# 7a. Kr LJ egyensúlyi távolság és klasszikus kohéziós energia (Kittel Table 4: eps = 225e-16 erg = 2.25e-21 J, sig = 3.65 Å)
R0_Kr = R0_ratio * 3.65  # 3.979 Å
u0_Kr_eV = -8.610 * 2.25e-21 / e_q  # -0.1209 eV
# 7b. CsCl vs NaCl Madelung-arány: 1.7627 / 1.7476 = 1.0086 (+0.86%)
mad_ratio = alpha_CsCl / alpha_NaCl
# 7c. Al (300 K, Table 11: C11=106.8, C12=60.7, C44=28.2 GPa) B és A:
B_Al = (106.8 + 2*60.7) / 3.0   # 76.1 GPa
A_Al = 2*28.2 / (106.8 - 60.7)  # 1.22
# 7d. 1D Madelung sor első 3 tagja: 2*(1 - 1/2 + 1/3) = 5/3 = 1.667 vs pontos 2 ln 2 = 1.386
s3_1d = 2 * (1 - 1/2 + 1/3)
# 7e. Ultrahangos visszhang idő 10 mm-es Si kristályon [100] longitudinális irányban (oda-vissza 20 mm):
vL_Si = math.sqrt(166.0e9 / 2329.0)  # 8443 m/s
t_echo_us = (2 * 0.010 / vL_Si) * 1e6  # 2.369 us
assert abs(R0_Kr - 3.98) < 0.01 and abs(u0_Kr_eV - (-0.121)) < 0.001
assert abs(B_Al - 76.1) < 0.1 and abs(A_Al - 1.22) < 0.01
assert abs(t_echo_us - 2.37) < 0.01
print(f"7. Feladatbank: Kr R0={R0_Kr:.2f} Å, u0={u0_Kr_eV:.3f} eV | CsCl/NaCl={mad_ratio:.4f} | Al B={B_Al:.1f} GPa, A={A_Al:.2f} | Si visszhang={t_echo_us:.2f} us")

print("\nMinden 7 ellenőrzés sikeres.")
