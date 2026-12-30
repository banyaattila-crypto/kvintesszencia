"""I. kötet (Schroeder), 2. fejezet: A második főtétel.

A fejezetben és a kísérletben szereplő minden számított érték független ellenőrzése.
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


# --- 18. lap: 2.1 Kétállapotú rendszerek (érmék) ---
print(f'18. lap 10 érme: összes={2**10}, C(10,5)={comb(10,5)} ({comb(10,5)/2**10*100:.2f}%), '
      f'C(10,10)=1 ({1/2**10*100:.4f}%)')
tot100 = 2 ** 100
c100_50 = comb(100, 50)
sav40_60 = sum(comb(100, k) for k in range(40, 61))
print(f'18. lap 100 érme: összes={tot100:.3e}, C(100,50)={c100_50:.3e} ({c100_50/tot100*100:.2f}%), '
      f'40..60 sáv={sav40_60/tot100*100:.2f}%')

# --- 19. lap: 2.2 Einstein-szilárdtest ---
print('19. lap N=4:', [comb(q + 3, q) for q in range(6)])
print(f'19. lap N=10, q=10: Ω = {comb(19, 10)}')

# --- 20. lap: 2.3 Két kölcsönható Einstein-szilárdtest ---
# Kis példa: N_A=4, N_B=4, q=6
kis = [(qa, comb(qa + 3, qa) * comb(6 - qa + 3, 6 - qa)) for qa in range(7)]
tot_kis = sum(w for _, w in kis)
assert tot_kis == comb(6 + 8 - 1, 6)
print(f'20. lap kis (4+4, q=6): össz={tot_kis}, (3,3)={kis[3][1]} ({kis[3][1]/tot_kis*100:.1f}%), '
      f'(6,0)={kis[6][1]} ({kis[6][1]/tot_kis*100:.1f}%)')
# Közepes aszimmetrikus: N_A=240, N_B=160, q=100
ln_med = [ln_einstein(240, qa) + ln_einstein(160, 100 - qa) for qa in range(101)]
ln_med_tot = ln_einstein(400, 100)
qa_max = max(range(101), key=lambda i: ln_med[i])
p_max = exp(ln_med[qa_max] - ln_med_tot)
p_szel = exp(ln_med[100] - ln_med_tot)
print(f'20. lap közepes (240+160, q=100): csúcs qA={qa_max}, esély={p_max*100:.2f}%, '
      f'ln(Ω_max/Ω_100)={ln_med[qa_max]-ln_med[100]:.2f}, arány=10^{(ln_med[qa_max]-ln_med[100])/log(10):.1f}, '
      f'p(100,0)={p_szel:.2e}')

# --- 21. lap: 2.4 Stirling és nagy Einstein-szilárdtest ---
f10 = factorial(10)
st10 = (10 / exp(1)) ** 10 * sqrt(2 * pi * 10)
print(f'21. lap 10! = {f10}, Stirling = {st10:.1f} (hiba {(f10-st10)/f10*100:.2f}%)')
ln100 = lgamma(101)
st100_egysz = 100 * log(100) - 100
st100_telj = st100_egysz + 0.5 * log(2 * pi * 100)
print(f'21. lap ln(100!) = {ln100:.3f}, NlnN-N = {st100_egysz:.3f} (hiba {(ln100-st100_egysz)/ln100*100:.2f}%), '
      f'teljes Stirling = {st100_telj:.4f}')
N_nagy, q_nagy = 1e23, 1e25
lnOm_nagy = N_nagy * log(exp(1) * q_nagy / N_nagy)
S_nagy = lnOm_nagy * k_B
print(f'21. lap nagy Einstein (N=1e23, q=1e25): lnΩ = {lnOm_nagy:.3e}, S = {S_nagy:.2f} J/K')

# --- 22. lap: 2.4 A csúcs élessége (N_A = N_B = N, q = 2N) ---
for N in (20, 200, 2000):
    q = 2 * N
    lns = [ln_einstein(N, qa) + ln_einstein(N, q - qa) for qa in range(q + 1)]
    m = max(lns)
    ws = [exp(x - m) for x in lns]
    Z = sum(ws)
    ps = [w / Z for w in ws]
    var = sum(p * (qa - N) ** 2 for qa, p in enumerate(ps))
    sig = sqrt(var)
    print(f'22. lap csúcs N={N}, q={q}: σ={sig:.2f}, relatív σ/q={sig/q*100:.2f}%, '
          f'2σ/q={2*sig/q*100:.2f}%')
# Nagy N aszimptotikus képlet (q = 2N): Ω_A ~ (e q_A / N)^N => d^2 lnΩ / dq_A^2 = -N / q_A^2;
# két kockánál d^2 ln(Ω_A Ω_B)/dq_A^2 = -2N / N^2 = -2/N, pontosabb N/(q(q+N)) -> 1/(3N) -> σ = sqrt(3N/2)?
# Ellenőrizzük a pontos aszimptotikus szórást: var = q*(q+2N)/(4*(2N+1))? Hipergeometrikus/negatív binomiális!
# q=2N esetén d^2/dq_A^2 [ln Γ(q_A+N) - ln Γ(q_A+1)] = ψ1(q_A+N) - ψ1(q_A+1) ≈ 1/(q_A+N) - 1/q_A = -N/(q_A(q_A+N))
# q_A=N-nél: -1/(2N), két oldal együtt -1/N => σ ≈ sqrt(N)! (Pontos: N=2000-nél σ=44.73, sqrt(2000)=44.72!)
print(f'22. lap ellenőrzés sqrt(2000) = {sqrt(2000):.2f} (N=1e20 -> σ/q = {sqrt(1e20)/(2e20):.2e})')

# --- 23. lap: 2.5 Ideális gáz multiplicitása ---
print(f'23. lap 2^100 = {2**100:.3e}')

# --- 24. lap: 2.6 Entrópia és kártyapakli ---
ln52 = lgamma(53)
S52 = ln52 * k_B
print(f'24. lap 52 kártya: ln(52!) = {ln52:.2f}, S = {S52:.2e} J/K')

# --- 25. lap: 2.6 Sackur–Tetrode és szabad tágulás ---
def sackur_tetrode_1mol(M_kg_mol, T=T1, P=P1):
    m = M_kg_mol / N_A
    V = R * T / P
    U = 1.5 * R * T
    arg = (V / N_A) * ((4 * pi * m * U) / (3 * N_A * h_P ** 2)) ** 1.5
    S = R * (log(arg) + 2.5)
    return V, U, arg, S


for nev, M in (('He', 0.0040026), ('Ne', 0.020180), ('Ar', 0.039948)):
    V, U, arg, S = sackur_tetrode_1mol(M)
    print(f'25. lap 1 mol {nev} (20 °C, 1 bar): V={V:.5f} m³, U={U:.1f} J, arg={arg:.0f}, ln(arg)={log(arg):.2f}, S={S:.2f} J/K')

print(f'25. lap szabad tágulás 1 mol: 2x -> ΔS={R*log(2):.2f} J/K, 3x -> ΔS={R*log(3):.2f} J/K, 4x -> ΔS={R*log(4):.2f} J/K')

# --- 26. lap: 2.6 Keveredési entrópia ---
print(f'26. lap 1+1 mol keveredés (2R ln 2): ΔS = {2*R*log(2):.2f} J/K')
x_o2 = 0.21
dS_lev = -R * (x_o2 * log(x_o2) + (1 - x_o2) * log(1 - x_o2))
print(f'26. lap 1 mol levegő-arány (79/21%): ΔS = {dS_lev:.2f} J/K')

# --- 28. lap: Mérnöki kitérő ---
print(f'28. lap fojtószelep 1 mol (5 bar -> 1 bar): ΔS = {R*log(5):.2f} J/K')
# Két egyforma kocka 100+100 oszcillátor, q=100: (100,0) -> (50,50) ΔS/k
dSk_kocka = (2 * ln_einstein(100, 50)) - (ln_einstein(100, 100) + ln_einstein(100, 0))
print(f'28. lap kocka (100+100, q=100) kiegyenlítődés: ΔS/k = {dSk_kocka:.2f}')

# --- 29. lap: Három feladat ellenőrzése ---
# 1. feladat: N_A=4, N_B=4, q=6 (már fent kiszámolva)
# 2. feladat: 1 mol Ne, 20 °C, 1 bar -> S = 146,18 J/K; 4x szabad tágulás -> +11,53 J/K -> 157,71 J/K
_, _, _, S_Ne = sackur_tetrode_1mol(0.020180)
print(f'29. lap 2. feladat (Ne): S0={S_Ne:.2f}, +ΔS(4x)={R*log(4):.2f}, S_vég={S_Ne+R*log(4):.2f} J/K')
# 3. feladat: 1+1 mol N2+O2 vs 0,79+0,21 mol
print(f'29. lap 3. feladat: 1+1 mol -> {2*R*log(2):.2f} J/K; 0,79+0,21 mol -> {dS_lev:.2f} J/K')
