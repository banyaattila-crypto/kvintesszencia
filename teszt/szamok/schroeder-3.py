"""I. kötet (Schroeder), 3. fejezet: Kölcsönhatások és következmények (34 lap: 51–84. lap).

A fejezetben, a lépésenkénti feladatokban, az ábrákon és a kísérletben szereplő
minden számított érték független ellenőrzése.
"""
from math import cosh, exp, log, pi, sqrt, tanh

# 2019-es pontos SI-állandók
k_B = 1.380649e-23          # J/K
N_A = 6.02214076e23         # 1/mol
h_P = 6.62607015e-34        # J*s
e_C = 1.602176634e-19       # J/eV
R = N_A * k_B               # J/(mol*K)
g_0 = 9.80665               # m/s^2
T0 = 273.15                 # K

# --- 55-56. lap: 3.1 Hőáramlás és entrópiatermelés ---
Q_h = 1000.0
for TA, TB in ((400.0, 300.0), (310.0, 300.0)):
    dSA = -Q_h / TA
    dSB = Q_h / TB
    dS = dSA + dSB
    print(f'55/56. lap Q=1000 J, {TA:.0f}->{TB:.0f} K: ΔSA={dSA:.3f}, ΔSB={dSB:.3f}, ΔSössz={dS:.3f} J/K')
print(f'56. lap arány (400->300 vs 310->300): {(1/300-1/400)/(1/300-1/310):.2f}x')

# --- 58-61. lap: 3.2 Kalorimetria, harmadik főtétel, víz ---
c_viz = 4.18e3              # J/(kg·K) (1. fejezettel konzisztens)
L_olv = 334e3               # J/kg
L_forr = 2257e3             # J/kg
T_fagy = 273.15
T_forr = 373.15

dS_olv = L_olv / T_fagy
dS_mel = c_viz * log(T_forr / T_fagy)
dS_forr = L_forr / T_forr
print(f'59/61. lap 1 kg víz: olvadás={dS_olv:.1f} J/K ({dS_olv/1000:.3f} kJ/K), '
      f'melegítés={dS_mel:.1f} J/K ({dS_mel/1000:.3f} kJ/K), '
      f'forrás={dS_forr:.1f} J/K ({dS_forr/1000:.3f} kJ/K), '
      f'összesen={(dS_olv+dS_mel+dS_forr)/1000:.3f} kJ/K')

# 60-61. lap: 0,5 kg 80 °C és 0,5 kg 20 °C víz összeöntése
m_v = 0.5
T_m = 80.0 + T0             # 353.15 K
T_h = 20.0 + T0             # 293.15 K
T_k = 0.5 * (T_m + T_h)     # 323.15 K (50 °C)
dS_m = m_v * c_viz * log(T_k / T_m)
dS_h = m_v * c_viz * log(T_k / T_h)
dS_k = dS_m + dS_h
print(f'60/61. lap víz összeöntés (0,5+0,5 kg, 80+20->50 °C): '
      f'ΔS_meleg={dS_m:.1f}, ΔS_hideg={dS_h:.1f}, ΔS_össz={dS_k:.1f} J/K')

# --- 62-67. lap: 3.3 Paramágnes, Curie, Schottky, negatív T, mágneses hűtés ---
for x in (0.5, 1.0, 2.0):
    m_rel = tanh(x)
    p_up = 0.5 * (1 + m_rel)
    c_rel = (x / cosh(x)) ** 2
    print(f'63/64/67. lap paramágnes x=μB/kT={x}: M/Mmax={m_rel:.4f}, fel-arány={p_up*100:.2f}%, C/Nk={c_rel:.4f}')
# Schottky-csúcs maximuma: x = coth(x) -> x* ≈ 1.19968
# pontos ellenőrzés numerikusan
xs = [0.001 * i for i in range(100, 3000)]
x_csucs = max(xs, key=lambda x: (x / cosh(x)) ** 2)
c_csucs = (x_csucs / cosh(x_csucs)) ** 2
print(f'64. lap Schottky-csúcs: x*={x_csucs:.3f} (kT/μB={1/x_csucs:.3f}), C_max/Nk={c_csucs:.4f}')
# 66-67. lap: adiabatikus demagnetizálás B1=4 T -> B2=0,1 T, T1=2 K
T_demag = 2.0 * (0.1 / 4.0)
print(f'66/67. lap mágneses hűtés (4 T -> 0,1 T, 2 K): T2 = {T_demag:.3f} K = {T_demag*1000:.0f} mK')

# --- 72. lap: 3.4 Lépésenkénti feladatok ---
# 1 mol levegő (f=5: CV = 5/2 R, CP = 7/2 R), 300 K -> 600 K
CV_lev = 2.5 * R
CP_lev = 3.5 * R
dS_izov = CV_lev * log(600.0 / 300.0)
dS_izop = CP_lev * log(600.0 / 300.0)
print(f'72. lap f2 (1 mol levegő 300->600 K): CV={CV_lev:.2f}, CP={CP_lev:.2f} J/(mol·K); '
      f'ΔS_V={dS_izov:.2f}, ΔS_P={dS_izop:.2f}, különbség={dS_izop-dS_izov:.2f} (= R ln 2 = {R*log(2):.2f}) J/K')
# 1 mol izotermikus tágulás 20 °C-on (293,15 K), V -> 3V
Q_izo3 = R * (20.0 + T0) * log(3.0)
dS_izo3 = R * log(3.0)
print(f'72. lap f1 (1 mol 3x izoterma 20 °C): Q={Q_izo3:.1f} J, ΔS={dS_izo3:.2f} J/K, Q/T={Q_izo3/293.15:.2f} J/K')

# --- 75-77. lap: 3.5 Kémiai potenciál és barometrikus formula ---
def mu_idealis(M_kg_mol, T=293.15, P=1.0e5):
    m = M_kg_mol / N_A
    v_egy = k_B * T / P                      # V/N
    v_Q = (h_P ** 2 / (2 * pi * m * k_B * T)) ** 1.5
    ratio = v_egy / v_Q
    mu_J = -k_B * T * log(ratio)
    return v_egy, v_Q, ratio, mu_J, mu_J / e_C, mu_J * N_A / 1000.0


for nev, M in (('He', 0.0040026), ('Ar', 0.039948)):
    ve, vq, rat, mJ, meV, mkJ = mu_idealis(M)
    print(f'75/77. lap {nev} (20 °C, 1 bar): V/N={ve:.3e}, vQ={vq:.3e}, arány={rat:.3e}, '
          f'ln={log(rat):.2f}, μ={meV:.3f} eV ({mkJ:.2f} kJ/mol)')

_, _, _, _, meV_10, mkJ_10 = mu_idealis(0.0040026, P=10.0e5)
dmu_10_eV = k_B * 293.15 * log(10.0) / e_C
dmu_10_kJ = R * 293.15 * log(10.0) / 1000.0
print(f'77. lap f1 (He 10 bar): μ={meV_10:.3f} eV ({mkJ_10:.2f} kJ/mol), Δμ=+{dmu_10_eV:.3f} eV (+{dmu_10_kJ:.2f} kJ/mol)')

# 76-77. lap: barometrikus formula nitrogénre (M = 0,028014 kg/mol), T = 293,15 K
M_N2 = 0.028014
m_N2 = M_N2 / N_A
H_skala = k_B * 293.15 / (m_N2 * g_0)       # = R*T / (M*g)
z_fele = H_skala * log(2.0)
print(f'76/77. lap barometrikus N2 (20 °C): skálamagasság H={H_skala/1000:.2f} km, felezési magasság={z_fele/1000:.2f} km')
print(f'76. lap 5 km-en arány={exp(-5000/H_skala)*100:.1f}%, 10 km-en={exp(-10000/H_skala)*100:.1f}%')

# --- 78-79. lap: Mérnöki kitérő – hőcserélők és elveszett munka ---
T_korny = 293.15            # 20 °C
Qdot = 10000.0              # 10 kW = 10 000 W
for T_forro_C, T_hideg_C in ((150.0, 50.0), (70.0, 50.0)):
    Tf, Th = T_forro_C + T0, T_hideg_C + T0
    Sdot = Qdot * (1.0 / Th - 1.0 / Tf)
    Wveszt = T_korny * Sdot
    print(f'78/79. lap hőcserélő 10 kW ({T_forro_C:.0f}->{T_hideg_C:.0f} °C): '
          f'S_dot={Sdot:.2f} W/K, W_veszt={Wveszt:.0f} W ({Wveszt/1000:.2f} kW)')
# 2. fejezet fojtószelepe: 10 mol/s, 5 -> 1 bar: S_dot = 133,8 W/K
Sdot_fojt = 10.0 * R * log(5.0)
Wveszt_fojt = T_korny * Sdot_fojt
print(f'79. lap f2 (fojtószelep 10 mol/s, 5->1 bar): S_dot={Sdot_fojt:.1f} W/K, W_veszt={Wveszt_fojt/1000:.1f} kW')

# --- 81. lap: Összekötő feladat (két kamra közös fallal, N_A=1 mol, N_B=1 mol He) ---
# Kezdetben A: V=10 l, T=400 K (P_A); B: V=30 l, T=200 K (P_B)
# Együtt: N=2 mol, V=40 l, U_össz = 3/2 R (400 + 200) = 3/2 * 2 * R * 300 => T_vég = 300 K!
# 1. fal (csak hő): T_A=T_B=300 K; P_A = R*300/0.01 = 2,494 bar; P_B = R*300/0.03 = 0,831 bar
# 2. fal (mozgó dugattyú is): P_A=P_B => V_A=V_B=20 l, P = 1,247 bar
# 3. fal (lyukak is): azonos N/V => μ_A = μ_B már teljesül!
# Számoljuk ki a lépésenkénti ΔS-eket!
dS_1 = 1.5 * R * log(300.0 / 400.0) + 1.5 * R * log(300.0 / 200.0)  # csak hőkiegyenlítődés
dS_2 = R * log(20.0 / 10.0) + R * log(20.0 / 30.0)                  # térfogat-kiegyenlítődés (20+20 l)
print(f'81. lap összekötő (1+1 mol He, 10 l/400 K és 30 l/200 K):')
print(f'  1. lépés (hő): T=300 K, P_A={R*300/0.01/1e5:.2f} bar, P_B={R*300/0.03/1e5:.2f} bar, ΔS1={dS_1:.2f} J/K')
print(f'  2. lépés (fal): V_A=V_B=20 l, P={R*300/0.02/1e5:.2f} bar, ΔS2={dS_2:.2f} J/K')
print(f'  3. lépés (lyuk): n_A=n_B már egyenlő -> μ_A=μ_B, ΔS3=0; össz ΔS={dS_1+dS_2:.2f} J/K')
