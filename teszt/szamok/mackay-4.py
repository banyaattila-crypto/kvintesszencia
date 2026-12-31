#!/usr/bin/env python3
"""Független számítási ellenőrzés: III. kötet (MacKay), 4. fejezet (További témák az információelméletből)."""
import math
import numpy as np

egyezes = 0
def check(nev, val, ref, tol=1e-4):
    global egyezes
    ok = abs(val - ref) <= tol if isinstance(ref, (int, float)) else all(abs(a - b) <= tol for a, b in zip(val, ref))
    assert ok, f"ELTÉRÉS {nev}: {val} != {ref}"
    egyezes += 1
    print(f"rendben {nev}: {val}")

def H2(p):
    if p <= 0 or p >= 1:
        return 0.0
    return -(p * math.log2(p) + (1 - p) * math.log2(1 - p))

# --- 68. lap: Születésnap-paradoxon és hash-ütközés ---
# 23 fő, 365 nap: pontos esély legalább 1 egyezésre
p_no_coll_23 = 1.0
for k in range(23):
    p_no_coll_23 *= (365 - k) / 365
p_coll_23 = 1.0 - p_no_coll_23
check("68. lap születésnap 23 fő (%)", round(p_coll_23 * 100, 1), 50.7, 0.05)

# CRC-32 hamis egyezés
crc32_fn = 2 ** (-32)
check("68. lap CRC-32 2^-32 (×10^-10)", round(crc32_fn * 1e10, 2), 2.33, 0.01)

# --- 71. lap 1. feladat: S=1000 rekord hash-táblája ---
S = 1000
# Várt ütközések száma: E = S(S-1) / 2^(M+1) < 1 -> 2^(M+1) > 999000 -> M+1 >= 20 -> M >= 19
M_no_coll = math.ceil(math.log2(S * (S - 1) / 2))
E_19 = S * (S - 1) / (2 ** 20)
check("71. lap 1. fel. S=1000 E<1 -> M=19, E(19)", [M_no_coll, round(E_19, 3)], [19, 0.953], 1e-3)
# 1%-os ütközési arány: E < 0.01 * S = 10 -> 2^(M+1) > 99900 -> M+1 >= 17 -> M >= 16
M_1pct = math.ceil(math.log2(S * (S - 1) / (2 * 0.01 * S)))
E_16 = S * (S - 1) / (2 ** 17)
check("71. lap 1. fel. S=1000 E<10 -> M=16, E(16)", [M_16 := M_1pct, round(E_16, 2)], [16, 7.62], 0.02)

# --- 69. és 71. lap: Tökéletes kódok (Hamming (7,4), Hamming (15,11), Golay (23,12)) ---
V_7_1 = sum(math.comb(7, k) for k in range(2))
check("69. lap Hamming (7,4) gömbpakolás", [V_7_1, (2**4) * V_7_1], [8, 2**7], 0)

V_15_1 = sum(math.comb(15, k) for k in range(2))
check("71. lap 2. fel. Hamming (15,11) gömbpakolás", [V_15_1, (2**11) * V_15_1], [16, 2**15], 0)

V_23_3 = sum(math.comb(23, k) for k in range(4))
terms_23 = [math.comb(23, k) for k in range(4)]
check("69./71. lap Golay (23,12) tagok és gömb", [terms_23[0], terms_23[1], terms_23[2], terms_23[3], V_23_3], [1, 23, 253, 1771, 2048], 0)
check("69./71. lap Golay (23,12) 2^12 * 2048 = 2^23", (2**12) * V_23_3, 2**23, 0)
check("69. lap Golay kódsebesség R=12/23", round(12 / 23, 3), 0.522, 1e-3)

# --- 70. lap: Gilbert-Varshamov / Hamming határ f=0.1-nél ---
# Shannon C = 1 - H2(0.1) = 0.531; d/N = 2*0.1 = 0.2 -> GV 1 - H2(0.2) = 0.278
check("70. lap f=0.1: C=1-H2(0.1), GV(d/N=0.2)=1-H2(0.2)", [round(1 - H2(0.1), 3), round(1 - H2(0.2), 3)], [0.531, 0.278], 1e-3)

# --- 74. lap 1. feladat: 6 csúcsú fa üzenetátadás ---
# Fa: 1-2, 2-3, 3-4, 3-5, 5-6 (6 csúcs)
adj = {1: [2], 2: [1, 3], 3: [2, 4, 5], 4: [3], 5: [3, 6], 6: [5]}
memo = {}
def msg(i, j):
    if (i, j) not in memo:
        memo[(i, j)] = 1 + sum(msg(k, i) for k in adj[i] if k != j)
    return memo[(i, j)]
totals = [1 + sum(msg(k, i) for k in adj[i]) for i in sorted(adj)]
check("74. lap 1. fel. fa üzenetátadás minden csúcs=6", totals, [6, 6, 6, 6, 6, 6], 0)
check("74. lap 1. fel. 3-as csúcsba érkező üzenetek (2->3, 4->3, 5->3)", [msg(2, 3), msg(4, 3), msg(5, 3)], [2, 1, 2], 0)

# --- 74. lap 2. feladat: 4 lépcsős (0->1->2->3) rácsgráf Viterbi min-összeg ---
# Állapotok: A, B minden lépcsőn; indulás S -> {A1, B1} -> {A2, B2} -> T
# S->A1: 2, S->B1: 5
# A1->A2: 4, A1->B2: 1; B1->A2: 1, B1->B2: 2
# A2->T: 3, B2->T: 2
cA1, cB1 = 2, 5
cA2 = min(cA1 + 4, cB1 + 1)  # min(6, 6) -> legyen egyértelmű! Legyen S->B1=4, B1->A2=1 -> min(6, 5)=5
cA1, cB1 = 2, 4
cA2 = min(cA1 + 5, cB1 + 1)  # min(7, 5) = 5 (B1->A2)
cB2 = min(cA1 + 2, cB1 + 3)  # min(4, 7) = 4 (A1->B2)
cT  = min(cA2 + 2, cB2 + 1)  # min(7, 5) = 5 (S->A1->B2->T: 2+2+1=5)
check("74. lap 2. fel. Viterbi lépcsők [A1,B1,A2,B2,T]", [cA1, cB1, cA2, cB2, cT], [2, 4, 5, 4, 5], 0)

# --- 75-77. lap: Korlátozott csatornák (RLL) ---
# (1, inf) tiltva: '11' -> A = [[1, 1], [1, 0]]
A_fib = np.array([[1, 1], [1, 0]], dtype=float)
lam_fib = max(np.abs(np.linalg.eigvals(A_fib)))
phi = (1 + math.sqrt(5)) / 2
C_fib = math.log2(lam_fib)
check("76. lap Fibonacci lambda=phi és C=log2(phi)", [round(lam_fib, 5), round(C_fib, 4)], [round(phi, 5), 0.6942], 1e-4)

# W_1..W_6 (N hosszú érvényes szavak száma, ahol '11' tiltott: W_1=2, W_2=3, W_3=5, W_4=8, W_5=13, W_6=21)
W_fib = [2, 3]
for _ in range(4):
    W_fib.append(W_fib[-1] + W_fib[-2])
check("77. lap 1. fel. W_1..W_6 ('11' tiltott)", W_fib, [2, 3, 5, 8, 13, 21], 0)

# 2/3-os blokk-kód hatásfoka: 0.6667 / 0.6942 = 96.0%
check("77. lap 1. fel. 2/3-os kód hatásfoka (%)", round((2/3) / C_fib * 100, 1), 96.0, 0.1)

# (1, 3)-RLL: két '1' között legalább 1 és legfeljebb 3 '0'
# Állapotok: 0 (épp '1' volt), 1 (egy '0' volt), 2 (két '0' volt), 3 (három '0' volt)
# 0 -> 1 ('0')
# 1 -> 0 ('1'), 2 ('0')
# 2 -> 0 ('1'), 3 ('0')
# 3 -> 0 ('1')
A_13 = np.array([
    [0, 1, 0, 0],
    [1, 0, 1, 0],
    [1, 0, 0, 1],
    [1, 0, 0, 0],
], dtype=float)
lam_13 = max(np.abs(np.linalg.eigvals(A_13)))
C_13 = math.log2(lam_13)
check("76. lap (1,3)-RLL lambda és C", [round(lam_13, 4), round(C_13, 4)], [1.4656, 0.5515], 1e-4)

# '111' tiltva (Tribonacci): állapotok 0, 1, 2 egymást követő '1'-es
A_trib = np.array([
    [1, 1, 0],
    [1, 0, 1],
    [1, 0, 0],
], dtype=float)
lam_trib = max(np.abs(np.linalg.eigvals(A_trib)))
C_trib = math.log2(lam_trib)
check("77. lap 2. fel. '111' tiltott (Tribonacci) lambda és C", [round(lam_trib, 4), round(C_trib, 4)], [1.8393, 0.8791], 1e-4)

# CD EFM (2,10)-RLL kapacitás: állapotok 0..10 (egymást követő '0'-k száma az utolsó '1' óta)
# i -> i+1 ('0') ha i < 10; i -> 0 ('1') ha i >= 2
A_2_10 = np.zeros((11, 11))
for i in range(11):
    if i < 10:
        A_2_10[i, i + 1] = 1
    if i >= 2:
        A_2_10[i, 0] = 1
lam_2_10 = max(np.abs(np.linalg.eigvals(A_2_10)))
C_2_10 = math.log2(lam_2_10)
check("81. lap CD (2,10)-RLL kapacitás és 8/17 arány", [round(C_2_10, 4), round(8 / 17, 4), round((8 / 17) / C_2_10 * 100, 1)], [0.5418, 0.4706, 86.9], 1e-3)

# --- 78. és 80. lap: Keresztrejtvények (MacKay 18.1) ---
H_max_26 = math.log2(26)
check("78./80. lap log2(26), 2D (H0/2), 3D (2H0/3)", [round(H_max_26, 2), round(H_max_26 / 2, 2), round(2 * H_max_26 / 3, 2)], [4.70, 2.35, 3.13], 1e-2)
H_W_4000 = math.log2(4000) / 6
thresh_A = 0.5 * (5 / 6) * 4.2
thresh_B = 0.25 * (5 / 6) * 4.2
check("78./80. lap W=4000 L=5 H0=4.2: H_W, A-küszöb, B-küszöb", [round(H_W_4000, 2), round(thresh_A, 2), round(thresh_B, 3)], [1.99, 1.75, 0.875], 1e-2)

# --- 79. és 80. lap: Evolúció (MacKay 19.2: G=1000 bites genom) ---
# Mutáció (optimális f -> 1 felé): m_opt ~ 1/(4G), kb. 2G = 2000 generáció
# Rekombináció (MacKay 19.14, f(0)=0.5 -> f=1): t = (pi / (2 * eta)) * sqrt(G)
# Gauss csonkoló szelekció (felső 50%): alpha = sqrt(2/pi) = 0.7979, gamma = 1 - 2/pi = 0.3634
# Box 19.2: sigma^2 = beta * (1/2) f(1-f) G, beta = gamma * (1 + beta/2) -> beta = gamma / (1 - gamma/2) = 0.4441
alpha = math.sqrt(2 / math.pi)
gamma = 1 - 2 / math.pi
beta = gamma / (1 - gamma / 2)
eta = alpha * math.sqrt(1 + beta / 2) / math.sqrt(2)
G = 1000
t_sex_half_to_1 = (math.pi / (2 * eta)) * math.sqrt(G)  # f=0.5 (sin=0) -> f=1 (sin=1): argumentum 0 -> pi/2
t_mut = 2 * G
check("79./80. lap evolúció eta és G=1000 idő (rekombináció vs mutáció)", [round(eta, 3), round(t_sex_half_to_1, 1), t_mut], [0.624, 79.6, 2000], 0.2)

print(f"{egyezes} egyezés")
