#!/usr/bin/env python3
"""Független számítási ellenőrzés: III. kötet (MacKay), 5. fejezet (Valószínűség és következtetés)."""
import math

egyezes = 0
def check(nev, val, ref, tol=1e-3):
    global egyezes
    ok = abs(val - ref) <= tol if isinstance(ref, (int, float)) else all(abs(a - b) <= tol for a, b in zip(val, ref))
    assert ok, f"ELTÉRÉS {nev}: {val} != {ref}"
    egyezes += 1
    print(f"rendben {nev}: {val}")

# --- 90. lap 1. fel.: Puha K-közép (beta=1, x=[0, 2, 6], mu1=1, mu2=5) ---
xs = [0.0, 2.0, 6.0]
mu1, mu2 = 1.0, 5.0
r1 = []
for x in xs:
    a = math.exp(-0.5 * (x - mu1) ** 2)
    b = math.exp(-0.5 * (x - mu2) ** 2)
    r1.append(a / (a + b))
r2 = [1.0 - v for v in r1]
mu1_new = sum(r * x for r, x in zip(r1, xs)) / sum(r1)
mu2_new = sum(r * x for r, x in zip(r2, xs)) / sum(r2)
check("90. lap 1. fel. felelősségek r1", [round(v, 3) for v in r1], [1.000, 0.982, 0.000], 1e-3)
check("90. lap 1. fel. új középpontok mu1', mu2'", [round(mu1_new, 2), round(mu2_new, 2)], [0.99, 5.93], 0.01)

# --- 90. lap 2. fel. & 93. lap 2. fel.: Gauss ML vs Bayes-peremezés ---
minta = [2.0, 4.0, 4.0, 6.0]
N = len(minta)
mu_hat = sum(minta) / N
var_ml = sum((x - mu_hat) ** 2 for x in minta) / N
s2 = sum((x - mu_hat) ** 2 for x in minta) / (N - 1)
pred_var = s2 * (1.0 + 1.0 / N)
check("90./93. lap minta [2,4,4,6]: mu, var_ML, s2, pred_var", [mu_hat, var_ml, round(s2, 2), round(pred_var, 2)], [4.0, 2.0, 2.67, 3.33], 0.01)

# --- 93. lap 1. fel.: Faktorgráf összeg-szorzat ---
# f_a(x1): f_a(0)=1, f_a(1)=2; f_b(x1,x2): [[3, 1], [1, 4]]
fa = [1.0, 2.0]
fb = [[3.0, 1.0], [1.0, 4.0]]
# Üzenet f_b -> x1: sum_{x2} f_b(x1, x2) = [4, 5]
m_fb_x1 = [sum(fb[0]), sum(fb[1])]
unnorm_x1 = [fa[i] * m_fb_x1[i] for i in range(2)]
Z_fg = sum(unnorm_x1)
p_x1_1 = unnorm_x1[1] / Z_fg
check("93. lap 1. fel. faktorgráf üzenet [4,5], Z=14, P(x1=1)=10/14", [m_fb_x1[0], m_fb_x1[1], Z_fg, round(p_x1_1, 3)], [4.0, 5.0, 14.0, 0.714], 1e-3)

# --- 96. lap 1. fel.: Occam-faktor és Bayes-tényező ---
L1, L2 = 0.10, 0.30
sig_w, sig_post = 10.0, 0.5
occam = sig_post / sig_w
ev2 = L2 * occam
bf_12 = L1 / ev2
check("96. lap 1. fel. Occam=0.05, Ev2=0.015, BF(H1/H2)=6.67", [occam, round(ev2, 4), round(bf_12, 2)], [0.05, 0.015, 6.67], 0.01)

# --- 96. lap 2. fel.: Laplace-közelítés I = int_0^1 x^5 (1-x)^3 dx ---
exact_I = math.factorial(5) * math.factorial(3) / math.factorial(9)  # 1/504
x0 = 5.0 / 8.0
A_lap = 5.0 / (x0 ** 2) + 3.0 / ((1.0 - x0) ** 2)  # 512/15
lap_I = (x0 ** 5) * ((1.0 - x0) ** 3) * math.sqrt(2.0 * math.pi / A_lap)
rel_err = (lap_I - exact_I) / exact_I * 100.0
check("96. lap 2. fel. pontos 1/504, A=512/15, Laplace, hiba%",
      [round(exact_I * 1e3, 3), round(A_lap, 2), round(lap_I * 1e3, 3), round(rel_err, 1)],
      [1.984, 34.13, 2.158, 8.7], 0.05)

# --- 99. lap 1. fel.: Metropolis részletes egyensúly ---
P1, P2 = 0.25, 0.75
T12 = min(1.0, 3.0 / 1.0)
T21 = min(1.0, 1.0 / 3.0)
check("99. lap 1. fel. Metropolis áramok P1*T12 == P2*T21 == 0.25", [P1 * T12, P2 * T21], [0.25, 0.25], 1e-6)

# --- 99. lap 2. fel.: Nagy dimenziók átka (0.99^D) ---
vols = [0.99 ** d * 100.0 for d in (1, 10, 100, 1000)]
check("99. lap 2. fel. 0.99^D (%) D=1,10,100,1000", [round(vols[0], 1), round(vols[1], 1), round(vols[2], 1), round(vols[3], 4)], [99.0, 90.4, 36.6, 0.0043], 0.05)

# --- 102. lap 1. fel.: Döntéselmélet (0, 2, 10) súlyokkal (0.40, 0.35, 0.25) ---
vals = [0.0, 2.0, 10.0]
probs = [0.40, 0.35, 0.25]
mean_d = sum(v * p for v, p in zip(vals, probs))
# Várható L2 veszteség a=3.2-nél vs a=2-nél
l2_mean = sum(p * (v - mean_d) ** 2 for v, p in zip(vals, probs))
l1_med = sum(p * abs(v - 2.0) for v, p in zip(vals, probs))
l1_mean = sum(p * abs(v - mean_d) for v, p in zip(vals, probs))
check("102. lap 1. fel. átlag=3.20, L2(3.2)=16.16, L1(2)=2.80 < L1(3.2)=3.40", [round(mean_d, 2), round(l2_mean, 2), round(l1_med, 2), round(l1_mean, 2)], [3.20, 16.16, 2.80, 3.40], 0.01)

# --- 102. lap 2. fel.: Megállási szabály paradoxona (12 dobás, 3 fej) ---
# 1) Fix N=12 (binomiális): P(k <= 3)
p_binom = sum(math.comb(12, k) for k in range(4)) / (2 ** 12)
# 2) Fix r=3 fej (negatív binomiális): P(N >= 12) = P(első 11-ben <= 2 fej)
p_negbin = sum(math.comb(11, k) for k in range(3)) / (2 ** 11)
check("102. lap 2. fel. p_binom=299/4096 (0.0730), p_negbin=67/2048 (0.0327)", [round(p_binom, 4), round(p_negbin, 4)], [0.0730, 0.0327], 1e-4)

# --- 104. lap: Összekötő feladat (N=10, x_bar=5.0, sigma=1, prior sigma_0=10) ---
sig_post_10 = 1.0 / math.sqrt(10.0)
occam_10 = sig_post_10 / 10.0
check("104. lap összekötő sigma_post=0.316, Occam=0.0316", [round(sig_post_10, 3), round(occam_10, 4)], [0.316, 0.0316], 1e-3)

print(f"{egyezes} egyezés")
