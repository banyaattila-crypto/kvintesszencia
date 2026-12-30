"""I. kötet (Schroeder), 1. fejezet: Energia a hőfizikában (mély, tanító változat, 32 lap: 3–34. lap).

A fejezetben és a kísérletben szereplő minden számított érték független ellenőrzése.
"""
from math import exp, log, pi, sqrt

# 2019-es pontos SI-állandók
k_B = 1.380649e-23          # J/K
N_A = 6.02214076e23         # 1/mol
R = N_A * k_B               # J/(mol*K)
T0 = 273.15                 # K (0 °C)

print(f'R = {R:.6f} J/(mol·K)')

# --- 4–6. lap: 1.1 Hőmérséklet, egyensúly és hőtágulás ---
L_sin = 30.0                # m (példaadat)
alpha_acel = 1.2e-5         # 1/K (példaadat)
beta_acel = 3 * alpha_acel
dT_sin = 50.0               # K (−10 °C -> +40 °C)
dL_sin = alpha_acel * L_sin * dT_sin
# 6. lap 1. feladat: 30 m acélsín + 10 cm élű acélkocka (+50 K)
V_kocka = 0.10 ** 3         # m^3 = 1000 cm^3
dV_kocka_lin = beta_acel * V_kocka * dT_sin
dV_kocka_pontos = V_kocka * ((1 + alpha_acel * dT_sin) ** 3 - 1)
print(f'5–6. lap acélsín: ΔL = {dL_sin*1000:.2f} mm; acélkocka (1000 cm³): '
      f'ΔV_lin = {dV_kocka_lin*1e6:.3f} cm³, pontos = {dV_kocka_pontos*1e6:.3f} cm³')

# 6. lap 2. feladat: 1,00 l üveglombik tele benzinnel/etanollal (példaadat: β_etanol = 1,10e-3 /K, β_üveg = 2,7e-5 /K)
V_lombik = 1.0              # liter = 1000 ml
beta_et = 1.10e-3           # 1/K (példaadat)
beta_uv = 2.7e-5            # 1/K (példaadat, közönséges üveg)
dT_lombik = 25.0            # K (15 °C -> 40 °C)
dV_et = beta_et * V_lombik * dT_lombik * 1000       # ml
dV_uv = beta_uv * V_lombik * dT_lombik * 1000       # ml
dV_kifolyik = dV_et - dV_uv
print(f'6. lap lombik (+25 K): ΔV_foly = {dV_et:.2f} ml, ΔV_üveg = {dV_uv:.2f} ml, '
      f'kifolyik = {dV_kifolyik:.2f} ml')

# --- 7–10. lap: 1.2 Ideális gáz, nyomás ütközésekből, v_rms ---
P1 = 1.0e5                  # Pa (1 bar)
V1 = 0.5e-3                 # m^3 (0,5 liter)
T1 = 20.0 + T0              # 293,15 K
n_pumpa = P1 * V1 / (R * T1)
N_pumpa = n_pumpa * N_A
V_mol_20 = R * T1 / P1 * 1e3  # liter / mol (1 bar, 20 °C)
print(f'7. lap pumpa: P1·V1 = {P1*V1:.2f} J, n = {n_pumpa:.5f} mol, N = {N_pumpa:.3e}, '
      f'V_mol(20°C, 1 bar) = {V_mol_20:.2f} l')

# Molekulasebességek 20 °C-on (293,15 K)
M_N2 = 0.028014             # kg/mol (N2)
M_He = 0.0040026            # kg/mol (He)
M_CO2 = 0.04401             # kg/mol (CO2)
v_N2 = sqrt(3 * R * T1 / M_N2)
v_He = sqrt(3 * R * T1 / M_He)
v_CO2 = sqrt(3 * R * T1 / M_CO2)
K_tr_20 = 1.5 * k_B * T1
print(f'9. lap v_rms (20 °C): He = {v_He:.1f}, N2 = {v_N2:.1f}, CO2 = {v_CO2:.1f} m/s; '
      f'K_tr = {K_tr_20:.3e} J')

# 10. lap 1. feladat: molekulánkénti térfogat és átlagos távolság 1 bar, 20 °C-on
V_per_N = k_B * T1 / P1     # m^3
d_atlag = V_per_N ** (1 / 3)
print(f'10. lap 1. feladat: V/N = {V_per_N:.3e} m³, átlagos távolság = {d_atlag*1e9:.2f} nm')

# 10. lap 2. feladat: milyen hőmérsékleten v_rms(N2) = 1000 m/s, és He/N2 arány
T_1000 = M_N2 * (1000.0 ** 2) / (3 * R)
print(f'10. lap 2. feladat: v_rms(N2)=1000 m/s -> T = {T_1000:.1f} K ({T_1000-T0:.1f} °C), '
      f'v_He/v_N2 = {v_He/v_N2:.2f}')

# --- 11–13. lap: 1.3 Ekvipartíció és a szabadsági fokok befagyása ---
for f, nev in ((3, 'egyatomos'), (5, 'levegő (20 °C)'), (6, 'szilárd')):
    U_mol = 0.5 * f * R * T1
    print(f'11. lap 1 mol {nev} (f={f}): U = {U_mol:.1f} J ({U_mol/1000:.3f} kJ)')
U1_pumpa_lev = 2.5 * P1 * V1
U1_pumpa_he = 1.5 * P1 * V1
# 13. lap 1. feladat: +50 J hozzáadása 0,5 l levegőhöz vs héliumhoz (1 bar, 20 °C)
dT_lev_50 = 50.0 / (2.5 * n_pumpa * R)
dT_he_50 = 50.0 / (1.5 * n_pumpa * R)
print(f'13. lap 1. feladat: U_lev={U1_pumpa_lev:.1f} J -> +50 J => ΔT={dT_lev_50:.1f} K ({20+dT_lev_50:.1f} °C); '
      f'U_He={U1_pumpa_he:.1f} J -> +50 J => ΔT={dT_he_50:.1f} K ({20+dT_he_50:.1f} °C)')

# 13. lap 2. feladat: Dulong–Petit (3R/mol) fajhő becslése vasra és ólomra
M_Fe = 0.055845             # kg/mol
M_Pb = 0.2072               # kg/mol
c_Fe_DP = 3 * R / M_Fe      # J/(kg*K)
c_Pb_DP = 3 * R / M_Pb      # J/(kg*K)
print(f'13. lap 2. feladat Dulong–Petit: 3R = {3*R:.2f} J/(mol·K), '
      f'c_Fe ≈ {c_Fe_DP:.0f} J/(kg·K), c_Pb ≈ {c_Pb_DP:.0f} J/(kg·K)')

# --- 14–16. lap: 1.4 Hő, munka és az első főtétel ---
dU_ut = 50.0
T_cel = T1 * (U1_pumpa_lev + dU_ut) / U1_pumpa_lev
gamma_lev = (5 + 2) / 5
V_ad_ut = V1 * (T1 / T_cel) ** (1 / (gamma_lev - 1))
W_izobar = -P1 * (V1 * (T_cel / T1) - V1)
Q_izobar = dU_ut - W_izobar
print(f'15. lap három út ΔU=+50 J: T_cél = {T_cel:.2f} K ({T_cel-T0:.1f} °C), '
      f'izobár: Q={Q_izobar:.1f} J, W={W_izobar:.1f} J; adiabatikus V2={V_ad_ut*1e3:.3f} l')

# 16. lap 1. feladat: 100 m magas vízesés alján mennyi a melegedés (g = 9,81 m/s^2, c_viz = 4180 J/(kg*K))
g = 9.81
h_viz = 100.0
c_viz_J = 4180.0
dT_vizeses = g * h_viz / c_viz_J
# 16. lap 2. feladat: körfolyamat három szakasz: A->B (Q=+120, W=-40), B->C (Q=0, W=-30), C->A (W=+50 -> Q=?)
dU_AB = 120.0 - 40.0
dU_BC = 0.0 - 30.0
dU_CA = -(dU_AB + dU_BC)
Q_CA = dU_CA - 50.0
W_kor = -40.0 - 30.0 + 50.0
Q_kor = 120.0 + 0.0 + Q_CA
print(f'16. lap 1. feladat vízesés (100 m): ΔT = {dT_vizeses:.3f} K')
print(f'16. lap 2. feladat körfolyamat: ΔU_AB={dU_AB:.0f}, ΔU_BC={dU_BC:.0f}, ΔU_CA={dU_CA:.0f}, '
      f'Q_CA={Q_CA:.0f} J; W_össz={W_kor:.0f} J, Q_össz={Q_kor:.0f} J')

# --- 17–20. lap: 1.5 Összenyomási munka (izotermikus és adiabatikus) ---
r_sur = 5.0                 # V1 / V2 = 5 (0,5 l -> 0,1 l)
P2_izo = P1 * r_sur
W_izo = P1 * V1 * log(r_sur)
Q_izo = -W_izo

P2_adi = P1 * (r_sur ** gamma_lev)
T2_adi = T1 * (r_sur ** (gamma_lev - 1))
W_adi = 2.5 * P1 * V1 * (r_sur ** (gamma_lev - 1) - 1)
W_adi_chk = (P2_adi * (V1 / r_sur) - P1 * V1) / (gamma_lev - 1)
assert abs(W_adi - W_adi_chk) < 1e-9

gamma_he = (3 + 2) / 3
P2_adi_he = P1 * (r_sur ** gamma_he)
T2_adi_he = T1 * (r_sur ** (gamma_he - 1))
W_adi_he = 1.5 * P1 * V1 * (r_sur ** (gamma_he - 1) - 1)
print(f'18. lap 5x izotermikus: P2 = {P2_izo/1e5:.2f} bar, W = {W_izo:.2f} J, Q = {Q_izo:.2f} J')
print(f'19. lap 5x adiabatikus (f=5): P2 = {P2_adi/1e5:.2f} bar, T2 = {T2_adi:.2f} K ({T2_adi-T0:.1f} °C), W = {W_adi:.2f} J')
print(f'19. lap 5x adiabatikus (f=3): P2 = {P2_adi_he/1e5:.2f} bar, T2 = {T2_adi_he:.2f} K ({T2_adi_he-T0:.1f} °C), W = {W_adi_he:.2f} J')

# 20. lap 1. feladat: pumpa 4x sűrítés (0,5 l -> 0,125 l)
r4 = 4.0
P4_izo = P1 * r4 / 1e5
W4_izo = P1 * V1 * log(r4)
P4_adi = P1 * (r4 ** gamma_lev) / 1e5
T4_adi = T1 * (r4 ** (gamma_lev - 1))
W4_adi = 2.5 * P1 * V1 * (r4 ** (gamma_lev - 1) - 1)
print(f'20. lap 1. feladat (4x): izo P={P4_izo:.1f} bar, W={W4_izo:.1f} J; '
      f'adi P={P4_adi:.2f} bar, T={T4_adi:.1f} K ({T4_adi-T0:.1f} °C), W={W4_adi:.1f} J')

# 20. lap 2. feladat: dízelmotor 18x-os adiabatikus sűrítése 20 °C, 1 bar levegővel (f=5, γ=1,4)
r_diz = 18.0
T_diz = T1 * (r_diz ** (gamma_lev - 1))
P_diz = 1.0 * (r_diz ** gamma_lev)
print(f'20. lap 2. feladat dízel (18x): T2 = {T_diz:.1f} K ({T_diz-T0:.1f} °C), P2 = {P_diz:.1f} bar')

# --- 21–24. lap: 1.6 Hőkapacitás, entalpia és látens hő ---
for f, nev in ((3, 'egyatomos'), (5, 'kétatomos')):
    CV = 0.5 * f * R
    CP = CV + R
    print(f'21. lap {nev}: CV = {CV:.2f}, CP = {CP:.2f} J/(mol·K), CP/CV = {CP/CV:.3f}')

# 22. lap: víz képződése H2 + 1/2 O2 -> H2O (folyékony) 298 K-en (Schroeder 35. o.: ΔH = -286 kJ/mol)
T_298 = 298.15
PdV_H2O = -1.5 * R * T_298 / 1000.0   # kJ/mol (1,5 mol gáz eltűnik)
dH_H2O = -286.0
dU_H2O = dH_H2O - PdV_H2O
print(f'22. lap víz képződése: ΔH = {dH_H2O:.1f} kJ/mol, PΔV = {PdV_H2O:.2f} kJ/mol, ΔU = {dU_H2O:.1f} kJ/mol')

# 23. lap: 1 kg víz melegítési görbéje (-20 °C jég -> 100 °C gőz)
c_jeg = 2.1                 # kJ/(kg·K)
L_olv = 334.0               # kJ/kg
c_viz = 4.18                # kJ/(kg·K)
L_forr = 2257.0             # kJ/kg
Q1_jeg = 1.0 * c_jeg * 20.0
Q2_olv = 1.0 * L_olv
Q3_viz = 1.0 * c_viz * 100.0
Q4_forr = 1.0 * L_forr
M_H2O = 0.018015
n_1kg = 1.0 / M_H2O
PdV_forr = n_1kg * R * (100.0 + T0) / 1000.0
dU_forr = Q4_forr - PdV_forr
print(f'23. lap 1 kg víz: jég={Q1_jeg:.0f}, olv={Q2_olv:.0f}, víz={Q3_viz:.0f}, '
      f'forr={Q4_forr:.0f} kJ; össz={Q1_jeg+Q2_olv+Q3_viz+Q4_forr:.0f} kJ; '
      f'PΔV≈{PdV_forr:.1f} kJ ({PdV_forr/Q4_forr*100:.1f}%), ΔU≈{dU_forr:.1f} kJ')

# 24. lap 1. feladat: 0,5 kg 0 °C jég -> gőz 2 kW vízforralóban
m_f2 = 0.5
Q_f2_olv = m_f2 * L_olv
Q_f2_mel = m_f2 * c_viz * 100.0
Q_f2_forr = m_f2 * L_forr
P_forralo = 2.0
print(f'24. lap 1. feladat (0,5 kg): olv={Q_f2_olv:.0f} kJ ({Q_f2_olv/P_forralo:.0f} s), '
      f'mel={Q_f2_mel:.0f} kJ ({Q_f2_mel/P_forralo:.0f} s), össz víz={Q_f2_olv+Q_f2_mel:.0f} kJ '
      f'({(Q_f2_olv+Q_f2_mel)/P_forralo/60:.2f} perc); forr={Q_f2_forr:.1f} kJ ({Q_f2_forr/P_forralo/60:.2f} perc)')

# 24. lap 2. feladat: 1,0 mol levegő (f=5) melegítése ΔT = +100 K állandó V-n vs állandó P-n
dT_100 = 100.0
dU_100 = 2.5 * R * dT_100
Q_P_100 = 3.5 * R * dT_100
W_P_100 = -R * dT_100
print(f'24. lap 2. feladat (1 mol levegő, +100 K): ΔU = {dU_100:.0f} J ({dU_100/1000:.2f} kJ), '
      f'Q_P = ΔH = {Q_P_100:.0f} J ({Q_P_100/1000:.2f} kJ), W_P = {W_P_100:.0f} J ({W_P_100/1000:.2f} kJ)')

# --- 25–29. lap: 1.7 Szállítási folyamatok ---
# 25. lap: Mérnöki kitérő – hővezetés, téglafal + 10 cm szigetelés (példaadatok)
A_fal = 10.0
dT_fal = 20.0
d_tegla, lam_tegla = 0.30, 0.60
d_szig, lam_szig = 0.10, 0.04
R_tegla = d_tegla / lam_tegla
R_szig = d_szig / lam_szig
Qdot_csupasz = A_fal * dT_fal / R_tegla
Qdot_szig = A_fal * dT_fal / (R_tegla + R_szig)
T_hatar = 20.0 - dT_fal * R_tegla / (R_tegla + R_szig)
print(f'25. lap fal: R_tégla={R_tegla:.2f}, R_szig={R_szig:.2f} m²K/W; '
      f'csupasz={Qdot_csupasz:.1f} W, szig={Qdot_szig:.1f} W, T_határ={T_hatar:.1f} °C')

# 26. lap: szabad úthossz és gáz hővezetése (Schroeder 41–43. o.)
r_mol = 1.5e-10             # m (1,5 Å effektív molekulasugár, Schroeder 42. o.)
sigma = 4 * pi * (r_mol ** 2)
ell_lev = V_per_N / sigma   # m (1 bar, 20 °C)
v_atlag_N2 = sqrt(8 * R * T1 / (pi * M_N2))
dt_utk = ell_lev / v_atlag_N2
# C_V / V = (5/2) * (P / T)
CV_per_V = 2.5 * P1 / T1    # J/(m^3*K)
lam_kin_harmad = (1 / 3) * CV_per_V * ell_lev * v_atlag_N2
lam_kin_fel = 0.5 * CV_per_V * ell_lev * v_atlag_N2
print(f'26. lap kinetikus elmélet (1 bar, 20 °C): σ={sigma:.3e} m², ℓ={ell_lev*1e9:.0f} nm '
      f'({ell_lev/d_atlag:.0f}× távolság), v_átl={v_atlag_N2:.0f} m/s, Δt={dt_utk:.2e} s')
print(f'26. lap λ_becslés: C_V/V={CV_per_V:.0f} J/(m³·K), (1/3)→{lam_kin_harmad:.3f}, '
      f'(1/2)→{lam_kin_fel:.3f} W/(m·K) (mért levegő: 0,026)')

# 27. lap: viszkozitás becslés (levegő 1 bar, 20 °C)
rho_lev = P1 * M_N2 / (R * T1)
eta_kin = (1 / 3) * rho_lev * ell_lev * v_atlag_N2
D_kin = (1 / 3) * ell_lev * v_atlag_N2
print(f'27. lap levegő: ρ={rho_lev:.2f} kg/m³, η_becslés={eta_kin*1e6:.1f} μPa·s (mért: 19 μPa·s), '
      f'D_becslés={D_kin:.2e} m²/s (mért ~2×10⁻⁵)')

# 28. lap: diffúziós idők (D = 2e-5 m^2/s, Schroeder 47. o.)
D_lev = 2.0e-5
for x_m, nev in ((0.001, '1 mm'), (0.01, '1 cm'), (1.0, '1 m')):
    t_s = x_m ** 2 / (2 * D_lev)
    print(f'28. lap diffúzió {nev}: t = {t_s:.4g} s ({t_s/3600:.2f} óra)')

# 29. lap 1. feladat: +15 cm szigetelés (10 m^2 fal, ΔT = 20 K)
R_szig15 = 0.15 / lam_szig
Qdot_15 = A_fal * dT_fal / (R_tegla + R_szig15)
T_hatar15 = 20.0 - dT_fal * R_tegla / (R_tegla + R_szig15)
# 29. lap 2. feladat: szabad úthossz 1 mbar (10^-3 bar) vákuumban és diffúzió 10 cm-re
ell_vak = ell_lev * 1000.0
t_10cm = (0.10 ** 2) / (2 * D_lev)
print(f'29. lap 1. feladat (15 cm): R_össz={R_tegla+R_szig15:.2f}, Qdot={Qdot_15:.1f} W, T_határ={T_hatar15:.1f} °C')
print(f'29. lap 2. feladat: ℓ(1 mbar) = {ell_vak*1e3:.2f} mm; diffúzió 10 cm: t = {t_10cm:.0f} s ({t_10cm/60:.2f} perc)')

# --- 30. lap: Összekötő feladat – teljes 3 lépéses pumpaciklus ---
# 1. Gyors adiabatikus 5x sűrítés (0,5 l -> 0,1 l): W1 = +112,95 J, Q1 = 0, ΔU1 = +112,95 J, T2 = 558,1 K, P2 = 9,52 bar
# 2. Rögzített dugattyúval lehűl 20 °C-ra (V = 0,1 l áll.): W2 = 0, ΔU2 = -112,95 J, Q2 = -112,95 J, P3 = 5,0 bar
# 3. Lassú izotermikus visszaengedés 0,5 l-re (20 °C): ΔU3 = 0, W3 = -80,47 J, Q3 = +80,47 J
W_ciklus = W_adi + 0.0 - W_izo
Q_ciklus = 0.0 - W_adi + W_izo
print(f'30. lap pumpaciklus: 1. W1=+{W_adi:.1f} J, Q1=0; 2. W2=0, Q2=-{W_adi:.1f} J; '
      f'3. W3=-{W_izo:.1f} J, Q3=+{W_izo:.1f} J => W_nettó=+{W_ciklus:.1f} J, Q_nettó={Q_ciklus:.1f} J')
