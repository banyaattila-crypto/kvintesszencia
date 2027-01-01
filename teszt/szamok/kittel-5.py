"""Számítások: VII. A kristály belseje (Kittel), 5. fejezet – A szabad elektronok Fermi-gáza.

Minden számot külön kiszámol és ellenőriz, mielőtt az 5. fejezetbe kerül.
"""
import math
import numpy as np

# Fizikai alapállandók (SI / CODATA)
hbar = 1.054571817e-34      # J*s
m_e = 9.1093837015e-31      # kg
e_q = 1.602176634e-19       # C
k_B = 1.380649e-23          # J/K
N_A = 6.02214076e23         # 1/mol
R_gas = N_A * k_B           # 8.31446 J/(mol*K)

# 1. 1D szabad elektron doboz (példa: L = 1,00 nm, N = 10 elektron -> n_max = 5)
L_1d = 1.00e-9
E1_1d = (hbar**2 / (2 * m_e)) * (math.pi / L_1d)**2 / e_q   # 0.3760 eV
EF_1d_10 = 5**2 * E1_1d                                      # 9.401 eV
assert abs(E1_1d - 0.376) < 0.001 and abs(EF_1d_10 - 9.40) < 0.01
print(f"1. 1D doboz (L=1,00 nm): E1={E1_1d:.3f} eV, 10 elektronnal EF=E5={EF_1d_10:.2f} eV")

# 2. 3D szabad elektrongáz paraméterei Kittel Table 1 sűrűségeiből [m^-3]
metals = {
    "Li": 4.70e28,
    "Na": 2.65e28,
    "K":  1.40e28,
    "Cu": 8.45e28,
    "Ag": 5.85e28,
    "Al": 18.06e28,
}
res = {}
for name, n in metals.items():
    kF = (3 * math.pi**2 * n)**(1/3)
    vF = hbar * kF / m_e
    EF_J = hbar**2 * kF**2 / (2 * m_e)
    EF_eV = EF_J / e_q
    TF = EF_J / k_B
    # Fermi-nyomás P = (2/5) n E_F [GPa]
    P_GPa = (2.0 / 5.0) * n * EF_J / 1e9
    # Szabad elektron moláris fajhő együttható gamma = (pi^2 / 2) * R / T_F [mJ/(mol*K^2)] (Z=1-re, Al-nél Z=3!)
    Z = 3 if name == "Al" else 1
    gamma_mJ = Z * (math.pi**2 / 2.0) * R_gas / TF * 1e3
    # Hall-együttható R_H = -1 / (n e) [10^-11 m^3/C]
    RH = -1.0 / (n * e_q)
    res[name] = (n, kF, vF, EF_eV, TF, P_GPa, gamma_mJ, RH)
    print(f"2. {name:2s}: n={n/1e28:5.2f}e28 | kF={kF/1e10:.2f} Å^-1 | vF={vF/1e6:.2f}e6 m/s | EF={EF_eV:5.2f} eV | TF={TF/1e4:5.2f}e4 K | P={P_GPa:5.1f} GPa | gamma={gamma_mJ:.2f} mJ/molK² | RH={RH*1e11:6.2f}e-11 m³/C")

# Ellenőrzés Kittel Table 1 ellen:
assert abs(res["Cu"][3] - 7.00) < 0.03
assert abs(res["Cu"][4] / 1e4 - 8.12) < 0.05
assert abs(res["Cu"][2] / 1e6 - 1.57) < 0.02
assert abs(res["Na"][3] - 3.23) < 0.03
assert abs(res["Al"][3] - 11.63) < 0.05

# 3. Elektron- vs. fonon-fajhő rézben (Theta_D = 343 K, gamma_free = 0.505 mJ/(mol K^2), T_F = 81 200 K)
# 300 K-en: C_el = gamma * 300 = 0.152 J/(mol K) vs. C_ph = 23.39 J/(mol K) -> 0.65%!
# 1 K-en: C_el = 0.505e-3 J/(mol K) vs. C_ph = 1943.7 * (1/343)^3 = 0.0482e-3 J/(mol K) -> elektron 10x nagyobb!
# Keresztezési hőmérséklet gamma * T = A * T^3 -> T_cross = sqrt(gamma / A)
gamma_Cu = res["Cu"][6] * 1e-3  # J/(mol K^2)
A_Cu = (12 * math.pi**4 / 5.0) * R_gas / (343.0**3)  # J/(mol K^4)
C_el_300 = gamma_Cu * 300.0
C_el_1 = gamma_Cu * 1.0
C_ph_1 = A_Cu * 1.0**3
T_cross_Cu = math.sqrt(gamma_Cu / A_Cu)  # 3.24 K
assert abs(C_el_300 - 0.152) < 0.005
assert abs(T_cross_Cu - 3.24) < 0.05
print(f"3. Réz fajhő: 300 K-en C_el={C_el_300:.3f} J/molK (0,65% a fononhoz képest); 1 K-en C_el={C_el_1*1e3:.3f} vs C_ph={C_ph_1*1e3:.3f} mJ/molK; egyenlőség T={T_cross_Cu:.2f} K")

# 4. Elektromos vezetés, ütközési idő tau és szabad úthossz ell = v_F * tau (Cu: rho = 1.70e-8 Ohm*m, Na: rho = 4.77e-8 Ohm*m)
def transport(name, rho_ohm_m):
    n, kF, vF = res[name][0], res[name][1], res[name][2]
    sigma = 1.0 / rho_ohm_m
    tau = m_e / (n * e_q**2 * rho_ohm_m)
    ell = vF * tau
    # Sodródási sebesség j = 10^6 A/m^2 (= 1 A/mm^2) mellett: v_d = j / (n e)
    vd = 1e6 / (n * e_q)
    print(f"4. {name}: rho={rho_ohm_m*1e8:.2f}e-8 Ωm -> tau={tau*1e14:.2f}e-14 s, ell={ell*1e9:.1f} nm, v_d(1 A/mm²)={vd*1e3:.3f} mm/s")
    return tau, ell, vd

tau_cu, ell_cu, vd_cu = transport("Cu", 1.70e-8)
tau_na, ell_na, vd_na = transport("Na", 4.77e-8)
assert abs(tau_cu * 1e14 - 2.47) < 0.05 and abs(ell_cu * 1e9 - 38.8) < 0.5
assert abs(tau_na * 1e14 - 2.80) < 0.05 and abs(ell_na * 1e9 - 30.0) < 0.5

# 5. Wiedemann-Franz-törvény és Lorenz-szám: L = (pi^2 / 3) * (k_B / e)^2
L_theor = (math.pi**2 / 3.0) * (k_B / e_q)**2  # 2.443e-8 W*Ohm/K^2
kappa_cu_wf = L_theor * 300.0 / 1.70e-8        # 431 W/(m*K)
kappa_na_wf = L_theor * 300.0 / 4.77e-8        # 154 W/(m*K)
assert abs(L_theor * 1e8 - 2.443) < 0.005
assert abs(kappa_cu_wf - 431.1) < 2.0
print(f"5. Wiedemann-Franz: L={L_theor*1e8:.3f}e-8 WΩ/K² | Cu kappa(300K)={kappa_cu_wf:.0f} W/mK | Na kappa(300K)={kappa_na_wf:.0f} W/mK")

# 6. Hall-feszültség példa: rézszalag vastagság d = 0.10 mm, I = 10 A, B = 1.0 T -> V_H = I*B / (n*e*d)
d_strip = 0.10e-3
I_strip = 10.0
B_strip = 1.0
VH_cu = abs(res["Cu"][7]) * I_strip * B_strip / d_strip * 1e6  # uV
VH_na = abs(res["Na"][7]) * I_strip * B_strip / d_strip * 1e6  # uV
assert abs(VH_cu - 7.39) < 0.05
print(f"6. Hall-feszültség (I=10 A, B=1 T, d=0,10 mm): Cu V_H={VH_cu:.2f} μV, Na V_H={VH_na:.2f} μV")

# 7. Kittel Table 4 CGS -> SI ellenőrzés Na-ra: -2.603e-24 CGS * 9e13 = -2.343e-10 m^3/C vs -1/(n e) = -2.355e-10 m^3/C
RH_na_cgs_to_si = -2.603e-24 * 9e13
assert abs(RH_na_cgs_to_si - res["Na"][7]) / abs(res["Na"][7]) < 0.01
# Feladatbank (120. lap):
# 7a. K (n=1.40e28) de Broglie hullámhossz lambda_F = 2pi / k_F = (8pi / (3n))^(1/3)
lamF_K = (8 * math.pi / (3 * 1.40e28))**(1/3) * 1e10  # 8.43 Å
# 7b. Ezüst (n=5.85e28) Hall-együttható: R_H = -1.07e-10 m^3/C
# 7c. Réz Fermi-nyomás: 37.9 GPa (374 ezer atmoszféra!)
assert abs(lamF_K - 8.43) < 0.02
assert abs(res["Ag"][7] * 1e10 - (-1.067)) < 0.01
print(f"7. Feladatbank: K lambda_F={lamF_K:.2f} Å | Ag RH={res['Ag'][7]*1e10:.2f}e-10 m³/C | Cu P_F={res['Cu'][5]:.1f} GPa")

print("\nMinden 7 ellenőrzés sikeres.")
