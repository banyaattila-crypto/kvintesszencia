"""I. kötet (Schroeder), 2. fejezet: A második főtétel (mély, tanító kiadás, 34 lap).

A fejezetben, az ábrákon, a lépésenkénti feladatokban és a kísérletben szereplő
minden számított érték független ellenőrzése.
"""
from math import comb, exp, factorial, lgamma, log, pi, sqrt

# 2019-es pontos SI-állandók
k_B = 1.380649e-23          # J/K
N_A = 6.02214076e23         # 1/mol
h_P = 6.62607015e-34        # J*s
R = N_A * k_B               # J/(mol*K)
T1 = 293.15                 # K (20 °C)
P1 = 1.0e5                  # Pa (1 bar)


def ln_comb(n, k):
    return lgamma(n + 1) - lgamma(k + 1) - lgamma(n - k + 1)


def ln_einstein(N, q):
    return ln_comb(q + N - 1, q)


# --- 18-21. lap: 2.1 Kétállapotú rendszerek ---
print('18. lap 3 érme:', [comb(3, k) for k in range(4)], 'összes =', 2 ** 3)
print('19. lap 10 érme:', [comb(10, k) for k in range(11)], 'összes =', 2 ** 10)
print(f'19. lap C(10,5)={comb(10,5)} ({comb(10,5)/1024*100:.2f}%), C(10,10)=1 ({1/1024*100:.4f}%)')
for N in (10, 50, 100):
    tot = 2 ** N
    lo, hi = int(0.4 * N), int(0.6 * N)
    sav = sum(comb(N, k) for k in range(lo, hi + 1))
    print(f'20. lap N={N}: összes={tot:.3e}, közép={comb(N, N//2)/tot*100:.2f}%, 40-60% sáv={sav/tot*100:.2f}%')
# 21. lap 2.1 feladatok:
# 1) N=6 érme: minden makroállapot és legalább 5 fej esélye
c6 = [comb(6, k) for k in range(7)]
print(f'21. lap f1 (N=6): {c6}, össz={sum(c6)}, >=5 fej: {c6[5]+c6[6]}/64 = {(c6[5]+c6[6])/64*100:.2f}%')
# 2) N=12 paramágnes: 6 fel vs 12 fel
print(f'21. lap f2 (N=12): össz={2**12}, C(12,6)={comb(12,6)} ({comb(12,6)/4096*100:.2f}%), C(12,12)=1, arány={comb(12,6)}x')

# --- 22-26. lap: 2.2-2.3 Einstein-szilárdtest és kölcsönhatás ---
print(f'22. lap N=3, q=3: Ω = {comb(3+3-1, 3)}')
print('23. lap N=4 (q=0..8):', [comb(q + 3, q) for q in range(9)])
print(f'23. lap N=10, q=10: Ω = {comb(19, 10)}')
# 24. lap: 4+4, q=6 teljes táblázat
print('24. lap 4+4, q=6 táblázat:')
tot44 = comb(6 + 8 - 1, 6)
for qa in range(7):
    oa, ob = comb(qa + 3, qa), comb(6 - qa + 3, 6 - qa)
    oo = oa * ob
    print(f'  qA={qa}, qB={6-qa}: ΩA={oa}, ΩB={ob}, Ωössz={oo} ({oo/tot44*100:.2f}%)')
print(f'  összesen = {tot44}')
# 25. lap: 240+160, q=100
ln240 = [ln_einstein(240, qa) + ln_einstein(160, 100 - qa) for qa in range(101)]
ln240_tot = ln_einstein(400, 100)
qmax = max(range(101), key=lambda i: ln240[i])
print(f'25. lap 240+160, q=100: csúcs qA={qmax}, p={exp(ln240[qmax]-ln240_tot)*100:.2f}%, '
      f'p(100,0)={exp(ln240[100]-ln240_tot):.2e}, arány=10^{(ln240[qmax]-ln240[100])/log(10):.1f}')
# 26. lap 2.2-2.3 feladatok:
# 1) N_A=3, N_B=2, q=4 teljes táblázat
tot32 = comb(4 + 5 - 1, 4)
print(f'26. lap f1 (3+2, q=4, össz={tot32}):')
for qa in range(5):
    oa, ob = comb(qa + 2, qa), comb(4 - qa + 1, 4 - qa)
    oo = oa * ob
    print(f'  qA={qa}, qB={4-qa}: ΩA={oa}, ΩB={ob}, Ωössz={oo} ({oo/tot32*100:.1f}%)')
# 2) N_A=60, N_B=20, q=80
ln60 = [ln_einstein(60, qa) + ln_einstein(20, 80 - qa) for qa in range(81)]
ln60_tot = ln_einstein(80, 80)
qm60 = max(range(81), key=lambda i: ln60[i])
print(f'26. lap f2 (60+20, q=80): csúcs qA={qm60}, esély={exp(ln60[qm60]-ln60_tot)*100:.2f}%, '
      f'ln(Ω_max/Ω_80)={ln60[qm60]-ln60[80]:.2f}, arány=10^{(ln60[qm60]-ln60[80])/log(10):.1f}')

# --- 27-32. lap: 2.4 Nagy számok, Stirling, csúcs élessége ---
# 28. lap Stirling ellenőrzés N=5, 10, 20, 100
for N in (5, 10, 20, 100):
    ex = lgamma(N + 1)
    ap1 = N * log(N) - N
    ap2 = ap1 + 0.5 * log(2 * pi * N)
    print(f'28. lap Stirling N={N}: pontos lnN!={ex:.4f}, NlnN-N={ap1:.4f} (hiba {(ex-ap1)/ex*100:.2f}%), '
          f'teljes={ap2:.5f} (N! hiba {(1-exp(ap2-ex))*100:.3f}%)')
f20 = factorial(20)
st20 = (20 / exp(1)) ** 20 * sqrt(2 * pi * 20)
print(f'32. lap f1 (20!): pontos={f20:.4e}, Stirling={st20:.4e}, hiba={(f20-st20)/f20*100:.2f}%')
# 29. lap nagy és kis q Einstein-közelítés tesztje (N=50)
for q in (5, 50, 500):
    ex = ln_einstein(50, q)
    nagy_q = 50 * log(exp(1) * q / 50)
    kis_q = q * log(exp(1) * 50 / q)
    print(f'29. lap Einstein N=50, q={q}: pontos lnΩ={ex:.2f}, nagy-q={nagy_q:.2f}, kis-q={kis_q:.2f}')
# 30-31. lap: csúcs élessége két egyforma kockánál (q = 2N és q >> N)
for N in (20, 200, 2000):
    q = 2 * N
    lns = [ln_einstein(N, qa) + ln_einstein(N, q - qa) for qa in range(q + 1)]
    m = max(lns)
    ws = [exp(x - m) for x in lns]
    Z = sum(ws)
    ps = [w / Z for w in ws]
    sig = sqrt(sum(p * (qa - N) ** 2 for qa, p in enumerate(ps)))
    print(f'30. lap csúcs N={N}, q={q}: σ={sig:.2f}, σ/q={sig/q*100:.2f}%')
# 31. lap táblázat: q >> N esetén σ = q / sqrt(8N), σ/q = 1 / sqrt(8N)
# Ellenőrzés: ln Ω_össz = N ln(q/2+x) + N ln(q/2-x) + const ≈ const - 4N x^2 / q^2
# Gauss exp(-x^2/(2σ^2)) => 1/(2σ^2) = 4N/q^2 => σ = q / sqrt(8N) = q / (2*sqrt(2N))!
# És q = 2N pontosan (nem q >> N): ott σ ≈ sqrt(N), így σ/q = 1/(2*sqrt(N))!
for N in (10, 100, 10**4, 10**10, 10**20):
    rel_q2N = 1 / (2 * sqrt(N))
    rel_nagyq = 1 / sqrt(8 * N)
    # 1%-os kilengés (x = 0.01*q) súlya exp(-(0.01/rel)^2 / 2)
    z = 0.01 / rel_nagyq
    print(f'31. lap N={N:.0e}: σ/q (q=2N)={rel_q2N:.2e}, σ/q (q>>N)={rel_nagyq:.2e}, 1%-nál exp(-{0.5*z*z:.2g})')
# 32. lap f2: N=1e23, q=1e25
N_n, q_n = 1e23, 1e25
lnOm_n = N_n * log(exp(1) * q_n / N_n)
S_n = lnOm_n * k_B
rel_n = 1 / sqrt(8 * N_n)
print(f'32. lap f2 (N=1e23, q=1e25): lnΩ={lnOm_n:.3e}, S={S_n:.2f} J/K, σ/q={rel_n:.2e}')

# --- 33-36. lap: 2.5 Ideális gáz multiplicitása ---
# 36. lap f1: N=100, V -> 2V, U -> 1.5 U
ratio_f1 = (2.0 ** 100) * (1.5 ** 150)
print(f'36. lap f1 (N=100, 2V, 1.5U): 2^100={2**100:.3e}, 1.5^150={1.5**150:.3e}, szorzat={ratio_f1:.3e}')
# 36. lap f2: N_A=60, N_B=40, V_össz=10 l -> V_A = 6 l, V_B = 4 l
print(f'36. lap f2: V_A/V_B = 60/40 => V_A = 6,0 l, V_B = 4,0 l')

# --- 37-44. lap: 2.6 Entrópia, Sackur–Tetrode, keveredés, Gibbs ---
ln52 = lgamma(53)
print(f'37. lap 52 kártya: ln(52!)={ln52:.2f}, S={ln52*k_B:.2e} J/K')


def sackur_tetrode_1mol(M_kg_mol, T=T1, P=P1):
    m = M_kg_mol / N_A
    V = R * T / P
    U = 1.5 * R * T
    arg = (V / N_A) * ((4 * pi * m * U) / (3 * N_A * h_P ** 2)) ** 1.5
    S = R * (log(arg) + 2.5)
    return m, V, U, arg, S


for nev, M in (('He', 0.0040026), ('Ne', 0.020180), ('Ar', 0.039948)):
    m, V, U, arg, S = sackur_tetrode_1mol(M)
    print(f'40/44. lap 1 mol {nev}: m={m:.3e} kg, V/N={V/N_A:.3e} m³, U/N={U/N_A:.3e} J, '
          f'arg={arg:.3e}, ln(arg)={log(arg):.2f}, S={S:.2f} J/K')

print(f'40. lap szabad tágulás 1 mol: 2x={R*log(2):.2f}, 3x={R*log(3):.2f}, 4x={R*log(4):.2f} J/K')
print(f'41/44. lap keveredés: 1+1 mol={2*R*log(2):.2f} J/K; 1 mol 50/50={R*log(2):.2f} J/K; '
      f'1 mol 79/21={-R*(0.79*log(0.79)+0.21*log(0.21)):.2f} J/K')
_, _, _, _, S_Ne = sackur_tetrode_1mol(0.020180)
print(f'44. lap f1 (Ne 4x): S0={S_Ne:.2f}, +ΔS={R*log(4):.2f}, S_vég={S_Ne+R*log(4):.2f} J/K')

# --- 45-46. lap: Mérnöki kitérő ---
print(f'45. lap fojtószelep 1 mol (5->1 bar): ΔS={R*log(5):.2f} J/K')
print(f'46. lap mérnöki feladat (10 mol/s, 5->1 bar): S_dot={10*R*log(5):.1f} W/K; '
      f'50 mol/s levegő szétválasztás: S_dot_min={50*(-R*(0.79*log(0.79)+0.21*log(0.21))):.1f} W/K')

# --- 47. lap: Összekötő nagy feladat (100+100 oszcillátor, q=100) ---
ln_kezd = ln_einstein(100, 100) + ln_einstein(100, 0)
ln_veg = 2 * ln_einstein(100, 50)
dSk_pont = ln_veg - ln_kezd
# Stirling-közelítéssel (ln(M!) ≈ M ln M - M):
def ln_einst_stirl(N, q):
    if q == 0:
        return 0.0
    return (q + N) * log(q + N) - q * log(q) - N * log(N)

dSk_stirl = 2 * ln_einst_stirl(100, 50) - ln_einst_stirl(100, 100)
print(f'47. lap összekötő (100+100, q=100): pontos lnΩ_kezd={ln_kezd:.2f}, lnΩ_vég={ln_veg:.2f}, '
      f'ΔS/k={dSk_pont:.2f} (arány 10^{dSk_pont/log(10):.1f}); '
      f'Stirling lnΩ_kezd={ln_einst_stirl(100,100):.2f}, lnΩ_vég={2*ln_einst_stirl(100,50):.2f}, '
      f'ΔS/k={dSk_stirl:.2f}')
