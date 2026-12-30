"""I. kötet (Schroeder), 1. fejezet: Energia a hőfizikában.

A fejezetben és a kísérletben szereplő minden számított érték független ellenőrzése.
"""
from math import exp, log, pi, sqrt

# 2019-es pontos SI-állandók
k_B = 1.380649e-23          # J/K
N_A = 6.02214076e23         # 1/mol
R = N_A * k_B               # J/(mol*K)
T0 = 273.15                 # K (0 °C)

print(f'R = {R:.6f} J/(mol·K)')

# --- 4. lap: 1.1 Hőmérséklet és hőtágulás ---
L_sin = 30.0                # m (példaadat)
alpha_acel = 1.2e-5         # 1/K (példaadat)
dT_sin = 50.0               # K (−10 °C -> +40 °C)
dL_sin = alpha_acel * L_sin * dT_sin
print(f'4. lap hőtágulás: ΔL = {dL_sin*1000:.2f} mm (L={L_sin} m, α={alpha_acel}, ΔT={dT_sin} K)')

# --- 5. lap: 1.2 Ideális gáz és a kerékpárpumpa ---
P1 = 1.0e5                  # Pa (1 bar)
V1 = 0.5e-3                 # m^3 (0,5 liter)
T1 = 20.0 + T0              # 293,15 K
n_pumpa = P1 * V1 / (R * T1)
N_pumpa = n_pumpa * N_A
print(f'5. lap pumpa: P1·V1 = {P1*V1:.2f} J, n = {n_pumpa:.5f} mol, N = {N_pumpa:.3e}')

# Molekulasebességek 20 °C-on (293,15 K)
M_N2 = 0.028014             # kg/mol (N2)
M_He = 0.0040026            # kg/mol (He)
v_N2 = sqrt(3 * R * T1 / M_N2)
v_He = sqrt(3 * R * T1 / M_He)
print(f'5. lap v_rms (20 °C): N2 = {v_N2:.2f} m/s, He = {v_He:.2f} m/s, arány = {v_He/v_N2:.3f}')

# --- 6. lap: 1.3 Ekvipartíció ---
for f, nev in ((3, 'egyatomos'), (5, 'levegő (20 °C)'), (6, 'szilárd')):
    U_mol = 0.5 * f * R * T1
    print(f'6. lap 1 mol {nev} (f={f}): U = {U_mol:.1f} J ({U_mol/1000:.3f} kJ)')
U1_pumpa = 2.5 * P1 * V1
print(f'6. lap pumpa levegője (f=5): U1 = {U1_pumpa:.2f} J')

# --- 7. lap: 1.4 Első főtétel, három út ΔU = +50 J-hoz (f=5) ---
dU_ut = 50.0
T_cel = T1 * (U1_pumpa + dU_ut) / U1_pumpa
# 1. út: állandó térfogat (W=0, Q=+50)
# 2. út: adiabatikus (Q=0, W=+50) -> térfogatarány
gamma_lev = (5 + 2) / 5
V_ad_ut = V1 * (T1 / T_cel) ** (1 / (gamma_lev - 1))
# 3. út: állandó nyomás (T -> 1,4 T => V -> 1,4 V)
W_izobar = -P1 * (V1 * (T_cel / T1) - V1)
Q_izobar = dU_ut - W_izobar
print(f'7. lap három út ΔU=+50 J: T_cél = {T_cel:.2f} K ({T_cel-T0:.1f} °C), '
      f'izobár: Q={Q_izobar:.1f} J, W={W_izobar:.1f} J; adiabatikus V2={V_ad_ut*1e3:.3f} l')

# --- 8. lap: 1.5 Összenyomás: izotermikus vs adiabatikus (5x sűrítés) ---
r_sur = 5.0                 # V1 / V2 = 5 (0,5 l -> 0,1 l)
P2_izo = P1 * r_sur
W_izo = P1 * V1 * log(r_sur)
Q_izo = -W_izo

P2_adi = P1 * (r_sur ** gamma_lev)
T2_adi = T1 * (r_sur ** (gamma_lev - 1))
W_adi = 2.5 * P1 * V1 * (r_sur ** (gamma_lev - 1) - 1)
# Ellenőrzés: W_adi = (P2*V2 - P1*V1) / (gamma - 1)
W_adi_chk = (P2_adi * (V1 / r_sur) - P1 * V1) / (gamma_lev - 1)
assert abs(W_adi - W_adi_chk) < 1e-9

# Egyatomos gáz (f=3, gamma=5/3) ugyanekkora 5x sűrítésnél
gamma_he = (3 + 2) / 3
P2_adi_he = P1 * (r_sur ** gamma_he)
T2_adi_he = T1 * (r_sur ** (gamma_he - 1))
print(f'8. lap 5x izotermikus: P2 = {P2_izo/1e5:.2f} bar, T2 = {T1-T0:.1f} °C, W = {W_izo:.2f} J, Q = {Q_izo:.2f} J')
print(f'8. lap 5x adiabatikus (f=5): P2 = {P2_adi/1e5:.2f} bar, T2 = {T2_adi:.2f} K ({T2_adi-T0:.1f} °C), W = {W_adi:.2f} J')
print(f'8. lap 5x adiabatikus (f=3): P2 = {P2_adi_he/1e5:.2f} bar, T2 = {T2_adi_he:.2f} K ({T2_adi_he-T0:.1f} °C)')

# --- 9. lap: 1.6 Hőkapacitás és entalpia ---
for f, nev in ((3, 'egyatomos'), (5, 'kétatomos')):
    CV = 0.5 * f * R
    CP = CV + R
    print(f'9. lap {nev}: CV = {CV:.2f}, CP = {CP:.2f} J/(mol·K), CP/CV = {CP/CV:.3f}')

# --- 10. lap: 1.6 Látens hő és víz melegítési görbéje (1 kg) ---
c_jeg = 2.1                 # kJ/(kg·K)
L_olv = 334.0               # kJ/kg
c_viz = 4.18                # kJ/(kg·K)
L_forr = 2257.0             # kJ/kg (1 atm / 100 °C)
Q1_jeg = 1.0 * c_jeg * 20.0         # -20 -> 0 °C
Q2_olv = 1.0 * L_olv                # olvadás
Q3_viz = 1.0 * c_viz * 100.0        # 0 -> 100 °C
Q4_forr = 1.0 * L_forr              # forrás
M_H2O = 0.018015                    # kg/mol
n_1kg = 1.0 / M_H2O
PdV_forr = n_1kg * R * (100.0 + T0) / 1000.0  # kJ (gőz ideális közelítése)
dU_forr = Q4_forr - PdV_forr
print(f'10. lap 1 kg víz: jég={Q1_jeg:.0f}, olv={Q2_olv:.0f}, víz={Q3_viz:.0f}, '
      f'forr={Q4_forr:.0f} kJ; össz={Q1_jeg+Q2_olv+Q3_viz+Q4_forr:.0f} kJ')
print(f'10. lap forrás munka: PΔV ≈ {PdV_forr:.1f} kJ ({PdV_forr/Q4_forr*100:.1f}%), ΔU ≈ {dU_forr:.1f} kJ, '
      f'forr/meleg arány = {Q4_forr/Q3_viz:.2f}')

# --- 11. lap: 1.7 Mérnöki kitérő – hővezetés, falrétegek (példaadatok) ---
A_fal = 10.0                # m^2
dT_fal = 20.0               # K (20 °C bent, 0 °C kint)
d_tegla, lam_tegla = 0.30, 0.60      # m, W/(m·K)
d_szig, lam_szig = 0.10, 0.04        # m, W/(m·K)
R_tegla = d_tegla / lam_tegla
R_szig = d_szig / lam_szig
Qdot_csupasz = A_fal * dT_fal / R_tegla
Qdot_szig = A_fal * dT_fal / (R_tegla + R_szig)
T_hatar = 20.0 - dT_fal * R_tegla / (R_tegla + R_szig)
print(f'11. lap fal: R_tégla={R_tegla:.2f}, R_szig={R_szig:.2f} m²K/W; '
      f'csupasz={Qdot_csupasz:.1f} W, szig={Qdot_szig:.1f} W (arány {Qdot_csupasz/Qdot_szig:.1f}x), '
      f'T_határ={T_hatar:.1f} °C')

# --- 12. lap: 1.7 Szállítás és diffúzió ---
D_lev = 2.0e-5              # m^2/s (példaadat, levegő öndiffúziója szobahőmérsékleten)
for x_m, nev in ((0.001, '1 mm'), (0.01, '1 cm'), (1.0, '1 m')):
    t_s = x_m ** 2 / (2 * D_lev)
    print(f'12. lap diffúzió {nev}: t = {t_s:.4g} s ({t_s/3600:.2f} óra)')

# --- 13. lap: Három kidolgozott feladat ---
# 1. feladat: pumpa 4x sűrítés (0,5 l -> 0,125 l)
r4 = 4.0
P4_izo = P1 * r4 / 1e5
W4_izo = P1 * V1 * log(r4)
P4_adi = P1 * (r4 ** gamma_lev) / 1e5
T4_adi = T1 * (r4 ** (gamma_lev - 1))
W4_adi = 2.5 * P1 * V1 * (r4 ** (gamma_lev - 1) - 1)
print(f'13. lap 1. feladat (4x): izo P={P4_izo:.1f} bar, W={W4_izo:.1f} J; '
      f'adi P={P4_adi:.2f} bar, T={T4_adi:.1f} K ({T4_adi-T0:.1f} °C), W={W4_adi:.1f} J')

# 2. feladat: 0,5 kg 0 °C jég -> 100 °C víz -> gőz, 2 kW forraló
m_f2 = 0.5
Q_f2_olv = m_f2 * L_olv
Q_f2_mel = m_f2 * c_viz * 100.0
Q_f2_forr = m_f2 * L_forr
P_forralo = 2.0             # kW = kJ/s
print(f'13. lap 2. feladat (0,5 kg): olv={Q_f2_olv:.0f} kJ ({Q_f2_olv/P_forralo:.0f} s), '
      f'mel={Q_f2_mel:.0f} kJ ({Q_f2_mel/P_forralo:.0f} s), '
      f'össz víz={Q_f2_olv+Q_f2_mel:.0f} kJ ({(Q_f2_olv+Q_f2_mel)/P_forralo/60:.2f} perc); '
      f'forr={Q_f2_forr:.1f} kJ ({Q_f2_forr/P_forralo/60:.2f} perc)')

# 3. feladat: 10 m^2 fal, +15 cm szigetelés (λ=0,04), ΔT=20 K
R_szig15 = 0.15 / lam_szig
Qdot_15 = A_fal * dT_fal / (R_tegla + R_szig15)
T_hatar15 = 20.0 - dT_fal * R_tegla / (R_tegla + R_szig15)
print(f'13. lap 3. feladat (15 cm szig): R_össz={R_tegla+R_szig15:.2f}, '
      f'Qdot={Qdot_15:.1f} W (megtakarítás {Qdot_csupasz-Qdot_15:.1f} W, arány {Qdot_csupasz/Qdot_15:.1f}x), '
      f'T_határ={T_hatar15:.1f} °C')
