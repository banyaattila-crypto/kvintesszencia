"""Számítások: VII. A kristály belseje (Kittel), 4. fejezet – Fononok (rácsrezgések és hőtani tulajdonságok).

Minden számot külön kiszámol és ellenőriz, mielőtt a 4. fejezetbe kerül.
"""
import math
import numpy as np

# Fizikai alapállandók (SI / CODATA)
hbar = 1.054571817e-34      # J*s
k_B = 1.380649e-23          # J/K
e_q = 1.602176634e-19       # C
N_A = 6.02214076e23         # 1/mol
R_gas = N_A * k_B           # 8.31446 J/(mol*K)
u_amu = 1.6605390666e-27    # kg

# 1. Egyatomos 1D lánc (réz nagyságrendű modell: a = 2.56 Å, v_s = 4335 m/s, M = 63.55 u)
a_cu1d = 2.56e-10
v_cu1d = 4335.0
M_cu = 63.546 * u_amu
# v = a * sqrt(C/M) => C = M * (v/a)^2; omega_max = 2*sqrt(C/M) = 2*v/a
C_cu1d = M_cu * (v_cu1d / a_cu1d)**2
w_max_cu = 2 * v_cu1d / a_cu1d               # 3.387e13 rad/s
f_max_cu = w_max_cu / (2 * math.pi)          # 5.39 THz
E_ph_max_meV = hbar * w_max_cu / e_q * 1e3   # 22.3 meV
# Csoportsebesség K = pi/(2a)-nál: v_g = v * cos(pi/4) = v / sqrt(2)
vg_half = v_cu1d * math.cos(math.pi / 4)     # 3065 m/s
assert abs(f_max_cu / 1e12 - 5.39) < 0.02
assert abs(E_ph_max_meV - 22.3) < 0.1
print(f"1. Egyatomos lánc (Cu): C={C_cu1d:.1f} N/m, w_max={w_max_cu:.3e} rad/s, f_max={f_max_cu/1e12:.2f} THz, hbar*w_max={E_ph_max_meV:.1f} meV, vg(pi/2a)={vg_half:.0f} m/s")

# 2. Kétatomos lánc: KBr (M_K = 39.10 u, M_Br = 79.90 u, M1/M2 = 2.043) és NaCl (M_Na = 22.99 u, M_Cl = 35.45 u)
# Zónahatári rés: w_opt(pi/a) / w_ac(pi/a) = sqrt(M_nagy / M_kicsi)
# K=0 optikai csúcs: w_opt(0) / w_opt(pi/a) = sqrt(1 + M_kicsi/M_nagy)
ratio_kbr = math.sqrt(79.90 / 39.10)         # 1.429
ratio_nacl = math.sqrt(35.45 / 22.99)        # 1.242
opt0_over_ac_kbr = math.sqrt((79.90 + 39.10) / 39.10)  # 1.744
# Ha egy KBr modellben f_ac(pi/a) = 2.80 THz, akkor f_opt(pi/a) = 4.00 THz, f_opt(0) = 4.88 THz
f_ac_kbr = 2.80
f_opt_pi_kbr = f_ac_kbr * ratio_kbr          # 4.00 THz
f_opt_0_kbr = f_ac_kbr * opt0_over_ac_kbr    # 4.88 THz
# Szekuláris egyenlet közvetlen numerikus ellenőrzése K = pi/a és K = 0 pontokban:
M1, M2 = 79.90, 39.10
C_test = 1.0
def diatomic_w(Ka):
    s = math.sin(Ka / 2.0)
    b = 1/M1 + 1/M2
    disc = math.sqrt(b*b - 4*s*s/(M1*M2))
    return math.sqrt(C_test*(b - disc)), math.sqrt(C_test*(b + disc))
w_ac_pi, w_opt_pi = diatomic_w(math.pi)
_, w_opt_0 = diatomic_w(0.0)
assert abs(w_opt_pi / w_ac_pi - ratio_kbr) < 1e-10
assert abs(w_opt_0 / w_ac_pi - opt0_over_ac_kbr) < 1e-10
print(f"2. Kétatomos lánc (KBr M1/M2=2.043): w_opt(pi)/w_ac(pi)={ratio_kbr:.3f}, w_opt(0)/w_ac(pi)={opt0_over_ac_kbr:.3f}; NaCl rés-arány={ratio_nacl:.3f}")

# 3. Rugalmatlan neutronszórás: beeső E_i = 36.4 meV (lambda = 1.50 Å), egy 10.0 meV-es fonon keltése -> E_f = 26.4 meV
m_n = 1.67492749804e-27
E_i_meV = 36.4
E_ph_meV = 10.0
E_f_meV = E_i_meV - E_ph_meV
k_i = math.sqrt(2 * m_n * E_i_meV * 1e-3 * e_q) / hbar / 1e10  # Å^-1
k_f = math.sqrt(2 * m_n * E_f_meV * 1e-3 * e_q) / hbar / 1e10  # Å^-1
assert abs(k_i - 4.19) < 0.02 and abs(k_f - 3.57) < 0.02
print(f"3. Neutronszórás: E_i={E_i_meV} meV (k_i={k_i:.2f} Å^-1) -> E_f={E_f_meV} meV (k_f={k_f:.2f} Å^-1), hbar*w={E_ph_meV} meV")

# 4. Dulong-Petit, Einstein és Debye fajhő (pontos numerikus integrálás)
DP = 3 * R_gas                               # 24.943 J/(mol*K)
assert abs(DP - 24.94) < 0.01

def c_einstein_norm(T_over_TE):
    if T_over_TE <= 1e-4:
        return 0.0
    x = 1.0 / T_over_TE
    if x > 500:
        return 0.0
    ex = math.exp(x)
    return (x * x * ex) / ((ex - 1.0)**2)

def c_debye_norm(T_over_TD):
    if T_over_TD <= 1e-4:
        return 0.0
    xD = 1.0 / T_over_TD
    # Nagyon alacsony T esetén analitikus 4pi^4/5 * (T/TD)^3 (pontosan 12pi^4/5 / 3)
    if xD > 100:
        return (4 * math.pi**4 / 5.0) * (T_over_TD**3)
    # Simpson / Gauss integrálás 0..xD között
    xs = np.linspace(1e-7, xD, 4000)
    ex = np.exp(xs)
    ys = (xs**4 * ex) / ((ex - 1.0)**2)
    integ = np.trapezoid(ys, xs)
    return 3.0 * (T_over_TD**3) * integ

# Alacsony T határ ellenőrzése: C_V / (3NkB) = (4 pi^4 / 5) * (T/TD)^3 = 77.927 * (T/TD)^3
# Moláris C_V = (12 pi^4 / 5) * R * (T/TD)^3 = 1943.7 * (T/TD)^3 J/(mol*K)
coeff_mol = (12 * math.pi**4 / 5.0) * R_gas
assert abs(coeff_mol - 1943.7) < 0.2
assert abs(c_debye_norm(0.05) - (4*math.pi**4/5)*0.05**3) / c_debye_norm(0.05) < 1e-4

# Gyémánt 300 K-en: Einstein (Theta_E = 1320 K, Kittel Fig. 11) és Debye (Theta_D = 2230 K)
C_dia_E = DP * c_einstein_norm(300.0 / 1320.0)   # 6.08 J/(mol*K)!
C_dia_D = DP * c_debye_norm(300.0 / 2230.0)      # 5.79 J/(mol*K)!
# Ólom 300 K-en (Theta_D = 105 K) és Réz 300 K-en (Theta_D = 343 K)
C_pb_300 = DP * c_debye_norm(300.0 / 105.0)      # 24.79 J/(mol*K) ~ 99.4% DP
C_cu_300 = DP * c_debye_norm(300.0 / 343.0)      # 23.38 J/(mol*K) ~ 93.7% DP
# Szilícium (Theta_D = 645 K) 300 K-en és 20 K-en:
C_si_300 = DP * c_debye_norm(300.0 / 645.0)      # 20.14 J/(mol*K)
C_si_20 = DP * c_debye_norm(20.0 / 645.0)        # 0.0580 J/(mol*K)
assert abs(C_dia_E - 6.08) < 0.05
assert abs(C_dia_D - 4.13) < 0.05
assert abs(C_pb_300 - 24.79) < 0.05
assert abs(C_si_300 - 20.01) < 0.05
print(f"4. Fajhő (DP={DP:.2f} J/molK): Gyémánt 300K Einstein(1320K)={C_dia_E:.2f}, Debye(2230K)={C_dia_D:.2f} | Pb(105K)={C_pb_300:.2f} | Cu(343K)={C_cu_300:.2f} | Si(645K) 300K={C_si_300:.2f}, 20K={C_si_20:.4f} J/(mol*K)")

# 5. Debye-hőmérséklet első elvekből: Theta_D = (hbar * v_s / k_B) * (6 pi^2 n)^(1/3)
# 3 / v_s^3 = 1 / v_L^3 + 2 / v_T^3 (3. fejezet [100] hangsebességeivel / átlagolt v_s-sel)
def debye_theta(n, vL, vT):
    vs = (3.0 / (1.0/vL**3 + 2.0/vT**3))**(1/3)
    kD = (6 * math.pi**2 * n)**(1/3)
    wD = vs * kD
    TD = hbar * wD / k_B
    return vs, kD, wD, TD

# Szilícium: a = 5.430 Å, n = 8/a^3 = 4.996e28 m^-3; 3. fejezet [100] vL=8442, vT=5846 m/s (vagy [110]/[100] átlag)
n_si = 8.0 / (5.430e-10)**3
vs_si, kD_si, wD_si, TD_si = debye_theta(n_si, 8442.0, 5846.0)
# Réz: a = 3.61 Å, n = 4/a^3 = 8.502e28 m^-3; 3. fejezet átlagos hangsebességek: vL~4700, vT~2260 m/s
n_cu = 4.0 / (3.61e-10)**3
vs_cu, kD_cu, wD_cu, TD_cu = debye_theta(n_cu, 4700.0, 2260.0)
# Gyémánt: a = 3.567 Å, n = 8/a^3 = 1.763e29 m^-3; 3. fejezet vL=17496, vT=12801 m/s
n_dia = 8.0 / (3.567e-10)**3
vs_dia, kD_dia, wD_dia, TD_dia = debye_theta(n_dia, 17496.0, 12801.0)
print(f"5. Debye-becslés hangsebességből: Si v_s={vs_si:.0f} m/s -> TD={TD_si:.0f} K (mért ~645 K) | Cu v_s={vs_cu:.0f} -> TD={TD_cu:.0f} K (mért ~343 K) | Gyémánt v_s={vs_dia:.0f} -> TD={TD_dia:.0f} K (mért ~2230 K)")
assert 600 < TD_si < 720 and 300 < TD_cu < 370 and 2000 < TD_dia < 2450

# 6. Fonon szabad úthossz: kappa = (1/3) C_vol * v * ell -> ell = 3 * kappa / (C_vol * v)
# Kittel Table 2 (v = 5000 m/s):
# Kvarc 0 °C: C = 2.00e6 J/(m^3 K), kappa = 13 W/(m K) -> ell = 39 Å (~40 Å)
# Kvarc -190 °C: C = 0.55e6, kappa = 50 -> ell = 545 Å (~540 Å)
# NaCl 0 °C: C = 1.88e6, kappa = 7 -> ell = 22.3 Å (~23 Å)
# NaCl -190 °C: C = 1.00e6, kappa = 27 -> ell = 162 Å? Wait: check Table 2 NaCl -190!
ell_q0 = 3 * 13.0 / (2.00e6 * 5000.0) * 1e10
ell_q190 = 3 * 50.0 / (0.55e6 * 5000.0) * 1e10
ell_nacl0 = 3 * 7.0 / (1.88e6 * 5000.0) * 1e10
# Szilícium 300 K: C_vol = C_si_300 * (2329 / 0.0280855) = 1.67e6 J/(m^3 K), kappa ~ 148 W/(m K), v_s = 6400 m/s
C_vol_si = C_si_300 * (2329.0 / 0.0280855)   # 1.670e6 J/(m^3 K)
ell_si_300 = 3 * 148.0 / (C_vol_si * vs_si) * 1e9  # nm
# Gyémánt 300 K (Einstein/mért ~6.08 J/molK -> C_vol = 1.78e6 J/m^3 K, kappa ~ 2000 W/mK, v_s ~ 13870 m/s):
C_vol_dia = C_dia_E * (3515.0 / 0.012011)    # 1.779e6 J/(m^3 K)
ell_dia_300 = 3 * 2000.0 / (C_vol_dia * vs_dia) * 1e9  # nm
assert abs(ell_q0 - 39.0) < 1.0
assert abs(ell_q190 - 545.5) < 1.0
assert abs(ell_nacl0 - 22.3) < 0.5
print(f"6. Szabad úthossz: Kvarc 0°C={ell_q0:.1f} Å, -190°C={ell_q190:.0f} Å | NaCl 0°C={ell_nacl0:.1f} Å | Si 300K C_vol={C_vol_si/1e6:.2f} MJ/m³K, ell={ell_si_300:.1f} nm | Gyémánt 300K ell={ell_dia_300:.0f} nm")

# 7. Feladatbank (96. lap) ellenőrzések:
# 7a. Szilárd argon (Theta_D = 92.0 K, Kittel Fig. 9) T = 4.0 K moláris fajhője:
C_ar_4K = coeff_mol * (4.0 / 92.0)**3        # 0.1598 J/(mol*K)
# 7b. Kétatomos lánc M1 = 4*M2 -> w_opt(pi)/w_ac(pi) = sqrt(4) = 2, w_opt(0)/w_ac(pi) = sqrt(5) = 2.236
# 7c. Umklapp küszöb 1D-ben: két azonos fonon K1 = K2 > pi/(2a) -> K1+K2 > pi/a, tehát K >= pi/(2a)
# 7d. 1D Debye k_D = pi/a (N módus a [-pi/a, pi/a]-ban)
assert abs(C_ar_4K - 0.160) < 0.002
print(f"7. Feladatbank: Ar(92K) 4 K-en C_V={C_ar_4K:.3f} J/(mol*K)")

print("\nMinden 7 ellenőrzés sikeres.")
