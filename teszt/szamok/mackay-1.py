"""Üzenet a zajban (MacKay-kötet), 1. fejezet (3–26. lap): minden számított érték független ellenőrzése."""
import math
import numpy as np

n = 0


def egyezik(nev, kapott, vart, tur=5e-4):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, kapott if isinstance(kapott, bool) else np.round(kapott, 6).tolist())


def H2(p):
    if p <= 0 or p >= 1:
        return 0.0
    return -(p * math.log2(p) + (1 - p) * math.log2(1 - p))


# 4. lap: BSC és binomiális eloszlás (N=10, f=0.1 és f=0.3)
p_bin_0 = 0.9 ** 10
p_bin_1 = 10 * 0.1 * (0.9 ** 9)
p_bin_ge2 = 1 - p_bin_0 - p_bin_1
egyezik('4. lap N=10 f=0.1 (0, 1, >=2 hiba)', [p_bin_0, p_bin_1, p_bin_ge2], [0.34868, 0.38742, 0.26390], 5e-4)
egyezik('4. lap N=10 f=0.1 várható, szórás', [10 * 0.1, math.sqrt(10 * 0.1 * 0.9)], [1.0, 0.9487], 5e-4)

# 5–6. lap: ismétléses kódok R3, R5, R61
for f, r3_v, r5_v in ((0.1, 0.028, 0.00856), (0.01, 0.000298, 9.85e-6)):
    p3 = 3 * f ** 2 - 2 * f ** 3
    p5 = 10 * f ** 3 * (1 - f) ** 2 + 5 * f ** 4 * (1 - f) + f ** 5
    egyezik(f'5. lap R3, R5 (f={f})', [p3, p5], [r3_v, r5_v], 1e-5)

# 6. lap 1. fel: R_N f=0.1 -> p_B <= 1e-15 (pontos binomiális összeg vs Stirling 2*sqrt(f*(1-f))^N)
def p_rep(N, f):
    k0 = (N + 1) // 2
    return sum(math.comb(N, k) * (f ** k) * ((1 - f) ** (N - k)) for k in range(k0, N + 1))

egyezik('6. lap 1. fel. R63 (f=0.1) < 1e-15', p_rep(63, 0.1) < 1e-15 and p_rep(61, 0.1) > 1e-15, True, 0)
egyezik('6. lap 1. fel. R63 p_B', math.log10(p_rep(63, 0.1)), -15.409, 0.01)
egyezik('6. lap 1. fel. Stirling N becslés', math.log(1e-15) / math.log(2 * math.sqrt(0.1 * 0.9)), 67.59, 0.05)

# 7–9. lap: Hamming (7,4) kód (G, H, szindróma, blokkhiba)
G = np.array([
    [1, 0, 0, 0, 1, 1, 1],
    [0, 1, 0, 0, 1, 1, 0],
    [0, 0, 1, 0, 1, 0, 1],
    [0, 0, 0, 1, 0, 1, 1],
], dtype=int)
H = np.array([
    [1, 1, 1, 0, 1, 0, 0],
    [1, 1, 0, 1, 0, 1, 0],
    [1, 0, 1, 1, 0, 0, 1],
], dtype=int)
egyezik('8. lap H G^T mod 2 = 0', (H @ G.T) % 2, np.zeros((3, 4), dtype=int), 0)
# 9. lap 1. fel: s = [1, 0, 1, 1] -> t = [1, 0, 1, 1, 0, 0, 1], 3. bit (index 2) hibás -> z = [1, 0, 1] (H 3. oszlopa)
s = np.array([1, 0, 1, 1])
t = (s @ G) % 2
egyezik('9. lap 1. fel. t = s G', t, [1, 0, 1, 1, 0, 0, 1], 0)
r_err = t.copy()
r_err[2] ^= 1
z = (H @ r_err) % 2
egyezik('9. lap 1. fel. szindróma z = H[:,2]', z, H[:, 2], 0)

# Hamming (7,4) blokkhiba vs kódolatlan 4 bit és R3 (4 bitre)
for f, pb_unc, pb_h74, pb_r3_4 in (
    (0.1, 0.3439, 0.14969, 0.10742),
    (0.01, 0.03940, 0.002031, 0.001191),
):
    unc = 1 - (1 - f) ** 4
    h74 = 1 - (1 - f) ** 7 - 7 * f * (1 - f) ** 6
    r3_4 = 1 - (1 - (3 * f ** 2 - 2 * f ** 3)) ** 4
    egyezik(f'8-9. lap blokkhiba f={f}', [unc, h74, r3_4], [pb_unc, pb_h74, pb_r3_4], 5e-5)

# 10. lap: Shannon-határ C = 1 - H2(f)
egyezik('10. lap C(0.1)', 1 - H2(0.1), 0.53100, 5e-4)
egyezik('10. lap C(0.05)', 1 - H2(0.05), 0.71360, 5e-4)
egyezik('10. lap C(0.01)', 1 - H2(0.01), 0.91921, 5e-4)

# 12–13. lap: Bayes-tétel (orvosi szűrés: 0.1% gyakoriság, 99% érzékenység és fajlagosság)
p_d = 0.001
p_pos_d = 0.99
p_pos_nd = 0.01
p_pos = p_pos_d * p_d + p_pos_nd * (1 - p_d)
p_d_pos = (p_pos_d * p_d) / p_pos
egyezik('12. lap orvosi teszt P(beteg|+)', p_d_pos, 0.09016, 1e-4)
# 13. lap 2. fel: második független pozitív teszt
p_d_pos2 = (p_pos_d * p_d_pos) / (p_pos_d * p_d_pos + p_pos_nd * (1 - p_d_pos))
egyezik('13. lap 2. fel. két pozitív teszt', p_d_pos2, 0.90751, 1e-4)
# 13. lap 1. fel: két doboz (A: 3 piros, 1 kék; B: 1 piros, 3 kék), 1 piros húzás -> P(A|piros) = 3/4
egyezik('13. lap 1. fel. két doboz P(A|piros)', (0.5 * 0.75) / (0.5 * 0.75 + 0.5 * 0.25), 0.75)

# 14–16. lap: görbe pénzérme, Laplace-szabály és Bayes-tényező
egyezik('16. lap 1. fel. 3/3 fej Laplace', (3 + 1) / (3 + 2), 0.8)
# P(D|H0) = (1/2)^N, P(D|H1) = Fa! Fb! / (N+1)! -> BF = P(D|H1)/P(D|H0) = 2^N / ((N+1) * C(N, Fa))
def bf_coin(N, Fa):
    return (2 ** N) / ((N + 1) * math.comb(N, Fa))

egyezik('16. lap 2. fel. BF(N=10, Fa=9)', bf_coin(10, 9), 1024 / 110, 1e-4)
egyezik('16. lap 2. fel. BF(N=10, Fa=5)', bf_coin(10, 5), 1024 / (11 * 252), 1e-4)
egyezik('15. lap BF(N=10, Fa=10)', bf_coin(10, 10), 1024 / 11, 1e-4)

# 17–20. lap: Shannon-entrópia, felbonthatóság, relatív entrópia (KL)
egyezik('17. lap H2(0.1), H2(0.25), H2(0.5)', [H2(0.1), H2(0.25), H2(0.5)], [0.46900, 0.81128, 1.0], 5e-4)
egyezik('18. lap felbontás H(1/2,1/4,1/4)', H2(0.5) + 0.5 * H2(0.5), 1.5)
# 20. lap 1. fel: P = (1/2, 1/4, 1/8, 1/8) -> H = 1.75 bit
P4 = [0.5, 0.25, 0.125, 0.125]
H4 = sum(-p * math.log2(p) for p in P4)
egyezik('20. lap 1. fel. H(1/2,1/4,1/8,1/8)', H4, 1.75)
# 20. lap 2. fel: P=(0.5, 0.5) vs Q=(0.25, 0.75) -> D(P||Q) vs D(Q||P)
def dkl(P, Q):
    return sum(p * math.log2(p / q) for p, q in zip(P, Q) if p > 0)

egyezik('20. lap 2. fel. D(P||Q) és D(Q||P)', [dkl([0.5, 0.5], [0.25, 0.75]), dkl([0.25, 0.75], [0.5, 0.5])], [0.20752, 0.18872], 5e-4)

# 21. lap: ECC szervermemória SECDED (64 adatbit -> 72 bit, 8 paritásbit)
egyezik('21. lap 64-bit Hamming r=7 -> 2^7 >= 64+7+1', 2 ** 7 >= 64 + 7 + 1 and 2 ** 6 < 64 + 6 + 1, True, 0)
egyezik('21. lap SECDED többlet 8/64', 8 / 64, 0.125)
f_mem = 1e-6
egyezik('21. lap 64-bit hiba nélkül vs SECDED', [1 - (1 - f_mem) ** 64, 1 - (1 - f_mem) ** 72 - 72 * f_mem * (1 - f_mem) ** 71], [6.3998e-5, 2.5559e-9], 1e-8)

# 22. lap: összekötő feladat (f = 0.05)
f05 = 0.05
h74_05 = 1 - (1 - f05) ** 7 - 7 * f05 * (1 - f05) ** 6
unc_05 = 1 - (1 - f05) ** 4
# Bayes egyetlen vett bitre, ha P(x=1)=0.2, f=0.05 és y=1 érkezett
px1 = 0.2
py1 = (1 - f05) * px1 + f05 * (1 - px1)
px1_y1 = ((1 - f05) * px1) / py1
egyezik('22. lap összekötő (unc, h74, P(x=1|y=1), C)', [unc_05, h74_05, px1_y1, 1 - H2(f05)], [0.18549, 0.04438, 0.82609, 0.71360], 5e-4)

print(n, 'egyezés')
