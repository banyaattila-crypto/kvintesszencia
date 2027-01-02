"""Számítások: VII. A kristály belseje (Kittel), 7. fejezet – Félvezető kristályok.

Minden számot külön kiszámol és ellenőriz, mielőtt a 7. fejezetbe kerül.
"""
import math

# Fizikai alapállandók (SI / CODATA)
hbar = 1.054571817e-34      # J*s
h_P = 6.62607015e-34        # J*s
c_0 = 2.99792458e8          # m/s
m_e = 9.1093837015e-31      # kg
e_q = 1.602176634e-19       # C
k_B = 1.380649e-23          # J/K
a_0 = 0.5291772109          # Å (Bohr-sugár)
Ry_eV = 13.605693           # eV

# 1. Optikai elnyelési határ (Kittel Table 1: 300 K-en Si 1.11 eV, Ge 0.66 eV, GaAs 1.43 eV, InSb 0.17 eV, CdS 2.42 eV)
hc_eVnm = h_P * c_0 / e_q * 1e9  # 1239.84 eV*nm
for name, eg in [("Si", 1.11), ("Ge", 0.66), ("GaAs", 1.43), ("InSb", 0.17), ("CdS", 2.42)]:
    print(f"1. Optikai határ {name:4s} (Eg={eg:.2f} eV): lambda={hc_eVnm/eg:.0f} nm")
assert abs(hc_eVnm / 1.11 - 1117.0) < 1.0
assert abs(hc_eVnm / 0.66 - 1878.5) < 1.0
assert abs(hc_eVnm / 1.43 - 867.0) < 1.0

# 2. Ciklotron-rezonancia: omega_c = e B / m* -> f_c = e B / (2 pi m*)
# Példa 1: GaAs elektron (m* = 0.066 m, Kittel Table 2) B = 0.20 T -> f_c = 84.8 GHz
# Példa 2: Ge ellipszoid (ml = 1.59 m, mt = 0.082 m): theta=0 -> mc=mt=0.082 m; theta=90° -> mc=sqrt(mt*ml)=0.361 m
f_c_free_1T = e_q / (2 * math.pi * m_e) / 1e9  # 27.992 GHz/T
f_c_gaas = f_c_free_1T * 0.20 / 0.066          # 84.83 GHz
mc_ge_0 = 0.082
mc_ge_90 = math.sqrt(0.082 * 1.59)             # 0.3611 m
assert abs(f_c_free_1T - 27.99) < 0.02
assert abs(f_c_gaas - 84.8) < 0.2
assert abs(mc_ge_90 - 0.361) < 0.002
print(f"2. Ciklotron: szabad e- (1 T)={f_c_free_1T:.2f} GHz; GaAs (0,20 T)={f_c_gaas:.1f} GHz; Ge mc(0°)={mc_ge_0:.3f}m, mc(90°)={mc_ge_90:.3f}m")

# 3. Sajátvezetésű koncentráció n_i = sqrt(N_c N_v) exp(-Eg / (2 k_B T))
# Effektív állapotsűrűség egyetlen izotrop sávra (m* = m): N0(300 K) = 2 * (m k_B T / (2 pi hbar^2))^(3/2)
def N_eff(m_ratio, T):
    return 2.0 * (m_ratio * m_e * k_B * T / (2 * math.pi * hbar**2))**1.5  # m^-3

N0_300_cm3 = N_eff(1.0, 300.0) / 1e6           # 2.509e19 cm^-3!
kT_300_eV = k_B * 300.0 / e_q                  # 0.02585 eV
# Szilícium (effektív állapotsűrűség-tömegek: m_e* ~ 1.08 m (6 völgy!), m_h* ~ 0.56 m; Eg(300K) = 1.11 eV):
Nc_Si = N_eff(1.08, 300.0) / 1e6               # 2.82e19 cm^-3
Nv_Si = N_eff(0.56, 300.0) / 1e6               # 1.05e19 cm^-3
ni_Si_300 = math.sqrt(Nc_Si * Nv_Si) * math.exp(-1.11 / (2 * kT_300_eV))
# Melegítés 400 K-re (Eg ~ 1.08 eV vagy konstans 1.11 eV-vel a tiszta T-hatáshoz):
Nc_Si_400 = N_eff(1.08, 400.0) / 1e6
Nv_Si_400 = N_eff(0.56, 400.0) / 1e6
ni_Si_400 = math.sqrt(Nc_Si_400 * Nv_Si_400) * math.exp(-1.11 / (2 * (k_B * 400.0 / e_q)))
# Germánium (m_e* ~ 0.56 m (4 völgy), m_h* ~ 0.37 m, Eg(300K) = 0.66 eV):
Nc_Ge = N_eff(0.56, 300.0) / 1e6
Nv_Ge = N_eff(0.37, 300.0) / 1e6
ni_Ge_300 = math.sqrt(Nc_Ge * Nv_Ge) * math.exp(-0.66 / (2 * kT_300_eV))
# Egyszerű m_e = m_h = m modellben is nézzük meg:
ni_Si_simple = N0_300_cm3 * math.exp(-1.11 / (2 * kT_300_eV))
ni_Ge_simple = N0_300_cm3 * math.exp(-0.66 / (2 * kT_300_eV))
assert abs(N0_300_cm3 / 1e19 - 2.51) < 0.02
assert 0.8e10 < ni_Si_300 < 1.5e10
assert 1.5e13 < ni_Ge_300 < 4.5e13
print(f"3. Sajátvezetés (300 K): N0(m)={N0_300_cm3:.2e} cm^-3 | Si: Nc={Nc_Si:.2e}, Nv={Nv_Si:.2e}, ni(300K)={ni_Si_300:.2e}, ni(400K)={ni_Si_400:.2e} cm^-3 | Ge: ni(300K)={ni_Ge_300:.2e} cm^-3")

# 4. Hidrogénatom-modell donorokra (Kittel Table 4 & 5: Si eps=11.7, Ge eps=15.8)
# E_d = (m*/m) / eps^2 * 13.61 eV, a_B* = (eps / (m*/m)) * 0.529 Å
# Si: Kittel becslés m* ~ 0.20 m -> E_d = 0.20 / 11.7^2 * 13.61 = 19.9 meV (vagy m*=0.26 m -> 25.8 meV), a_B* = (11.7/0.20)*0.529 = 31.0 Å (Kittel: ~30 Å!)
# Ge: Kittel becslés m* ~ 0.10 m -> E_d = 0.10 / 15.8^2 * 13.61 = 5.45 meV (~6 meV Kittelben!), a_B* = (15.8/0.10)*0.529 = 83.6 Å (~80 Å Kittelben!)
Ed_Si_mod = (0.20 / 11.7**2) * Ry_eV * 1e3     # 19.9 meV
aB_Si_mod = (11.7 / 0.20) * a_0                # 31.0 Å
Ed_Ge_mod = (0.10 / 15.8**2) * Ry_eV * 1e3     # 5.45 meV
aB_Ge_mod = (15.8 / 0.10) * a_0                # 83.6 Å
assert abs(Ed_Si_mod - 19.9) < 0.2 and abs(aB_Si_mod - 31.0) < 0.2
assert abs(Ed_Ge_mod - 5.45) < 0.1 and abs(aB_Ge_mod - 83.6) < 0.3
print(f"4. Hidrogén-modell: Si (eps=11,7, m*=0,20m): Ed={Ed_Si_mod:.1f} meV, aB*={aB_Si_mod:.1f} Å | Ge (eps=15,8, m*=0,10m): Ed={Ed_Ge_mod:.2f} meV, aB*={aB_Ge_mod:.1f} Å")

# 5. Adalékolt szilícium (összekötő feladat, 166. lap): N_d = 1.0e16 cm^-3 (foszfor, 300 K)
# Kittel Table 3: mu_e = 1350 cm^2/(V s), mu_h = 480 cm^2/(V s)
Nd = 1.0e16                                    # cm^-3
p_n = (ni_Si_300**2) / Nd                      # ~1.0e4 cm^-3!
# Vezetőképesség: sigma = e * n * mu_e [S/cm], fajlagos ellenállás rho = 1 / sigma [Ohm*cm]
sigma_Si_n = e_q * Nd * 1350.0                 # 2.163 S/cm = 216.3 S/m
rho_Si_n = 1.0 / sigma_Si_n                    # 0.462 Ohm*cm
# Sajátvezetésű Si vezetőképessége 300 K-en: sigma_i = e * ni * (mu_e + mu_h)
sigma_Si_i = e_q * ni_Si_300 * (1350.0 + 480.0) # ~3.0e-6 S/cm (rho_i ~ 3.3e5 Ohm*cm!)
# Fermi-szint távolsága E_c-től: E_c - mu = k_B T * ln(N_c / N_d)
dEc_mu = kT_300_eV * math.log(Nc_Si / Nd)      # 0.205 eV!
# Hall-együttható: R_H = -1 / (n e) [cm^3/C és m^3/C]
RH_Si_n = -1.0 / (Nd * 1e6 * e_q)              # -6.24e-4 m^3/C (8 milliószor nagyobb mint a rézé!)
assert abs(sigma_Si_n - 2.163) < 0.01
assert abs(dEc_mu - 0.205) < 0.005
print(f"5. Adalékolt Si (Nd=10^16 cm^-3, 300 K): p={p_n:.2e} cm^-3, Ec-mu={dEc_mu:.3f} eV, sigma={sigma_Si_n:.2f} S/cm (rho={rho_Si_n:.3f} Ω·cm), sigma_i={sigma_Si_i:.2e} S/cm, RH={RH_Si_n:.2e} m³/C")

# 6. p-n átmenet beépített potenciálgátja (164. lap példa: Nd = Na = 10^16 cm^-3 Si-ben):
# e V_0 = k_B T ln(N_d N_a / n_i^2)
V0_pn = kT_300_eV * math.log((1e16 * 1e16) / (ni_Si_300**2))  # ~0.71 V!
assert 0.68 < V0_pn < 0.74
print(f"6. Szilícium p-n átmenet (Nd=Na=10^16 cm^-3, 300 K): V_0={V0_pn:.2f} V")

# 7. Feladatbank (168. lap):
# 7a. InSb elektron ciklotron-frekvenciája (m* = 0.015 m, Kittel Table 2) B = 0.10 T-ban:
fc_insb = f_c_free_1T * 0.10 / 0.015           # 186.6 GHz
# 7b. Sajátvezetésű Fermi-szint eltolódása 300 K-en GaAs-ban (m_e=0.066, m_h=0.50): (3/4) kT ln(m_h/m_e)
dmu_gaas = 0.75 * kT_300_eV * math.log(0.50 / 0.066) * 1e3  # +39.3 meV
# 7c. Donor-átfedési koncentráció Si-ben (n_c ~ 1 / (4 a_B*^3)): a_B* = 31 Å -> ~8.4e18 cm^-3
# 7d. Sajátvezetésű Ge vezetőképessége 300 K-en (mu_e=3600, mu_h=1800)
sigma_Ge_i = e_q * ni_Ge_300 * (3600.0 + 1800.0)
assert abs(fc_insb - 186.6) < 0.3
assert abs(dmu_gaas - 39.3) < 0.3
print(f"7. Feladatbank: InSb fc(0,10 T)={fc_insb:.1f} GHz | GaAs dmu(300K)=+{dmu_gaas:.1f} meV | Ge sigma_i={sigma_Ge_i:.3f} S/cm (rho_i={1/sigma_Ge_i:.1f} Ω·cm)")

print("\nMinden 7 ellenőrzés sikeres.")
