#!/usr/bin/env python3
"""Független számítási ellenőrzés: III. kötet (MacKay), 6. fejezet (Neurális hálózatok)."""
import math

egyezes = 0
def check(nev, val, ref, tol=1e-3):
    global egyezes
    ok = abs(val - ref) <= tol if isinstance(ref, (int, float)) else all(abs(a - b) <= tol for a, b in zip(val, ref))
    assert ok, f"ELTÉRÉS {nev}: {val} != {ref}"
    egyezes += 1
    print(f"rendben {nev}: {val}")

sig = lambda a: 1.0 / (1.0 + math.exp(-a))

# --- 112. lap 1. fel.: Egyetlen 2D neuron és gradienslépés ---
# w=(1,-1), b=0; x1=(2,1), t1=1; x2=(0,1), t2=0
a1, a2 = 1*2 + (-1)*1, 1*0 + (-1)*1
y1, y2 = sig(a1), sig(a2)
G_ce = -(math.log(y1) + math.log(1 - y2))
g_w1 = (y1 - 1) * 2 + (y2 - 0) * 0
g_w2 = (y1 - 1) * 1 + (y2 - 0) * 1
g_b  = (y1 - 1) + (y2 - 0)
check("112. lap 1. fel. y1, y2, G", [round(y1, 4), round(y2, 4), round(G_ce, 4)], [0.7311, 0.2689, 0.6265], 1e-3)
check("112. lap 1. fel. gradiens (w1,w2,b) és új w1", [round(g_w1, 4), round(g_w2, 4), round(g_b, 4), round(1 - g_w1, 2)], [-0.5379, 0.0, 0.0, 1.54], 1e-3)

# --- 115. lap 1. fel.: Cover tétele K=3-ra, N=3..7 ---
def cover_frac(N, K):
    T = 2 * sum(math.comb(N - 1, k) for k in range(min(K, N)))
    return T, T / (2 ** N)

res_cov = [cover_frac(N, 3) for N in (3, 4, 5, 6, 7)]
check("115. lap 1. fel. Cover T(N,3)", [x[0] for x in res_cov], [8, 14, 22, 32, 44], 0)
check("115. lap 1. fel. Cover arányok", [round(x[1], 3) for x in res_cov], [1.000, 0.875, 0.688, 0.500, 0.344], 1e-3)

# --- 115. lap 2. fel.: Súlycsillapítás mint Gauss-prior ---
# M(w) = 0.5*(w-4)^2 + 0.5*alpha*w^2, alpha=1 -> w_MP = 4/(1+alpha) = 2.0, sig_w = 1/sqrt(alpha)=1.0
check("115. lap 2. fel. MAP w=2.0, sig_w=1.0", [4.0 / (1 + 1), 1.0 / math.sqrt(1)], [2.0, 1.0], 1e-6)

# --- 119. lap 1. fel.: 4 neuronos Hopfield-hálózat 1 emlékkel (+1,+1,-1,-1) ---
m = [1, 1, -1, -1]
W = [[0 if i == j else m[i] * m[j] for j in range(4)] for i in range(4)]
def energy(x):
    return -0.5 * sum(W[i][j] * x[i] * x[j] for i in range(4) for j in range(4))
x_bad = [-1, 1, -1, -1]
E_bad = energy(x_bad)
a_bad0 = sum(W[0][j] * x_bad[j] for j in range(4))  # +3
x_fix = [1, 1, -1, -1]
E_fix = energy(x_fix)
dE_formula = -(x_fix[0] - x_bad[0]) * a_bad0  # -2 * 3 = -6
check("119. lap 1. fel. Hopfield E_bad=0, a1=+3, E_fix=-6, dE=-6", [E_bad, a_bad0, E_fix, dE_formula], [0.0, 3, -6.0, -6], 0)

# --- 119. lap 2. fel.: Hopfield kapacitás N=1000 ---
N_h = 1000
K_max = 0.138 * N_h
# 1 lépéses bithiba K=100 véletlen emléknél: Phi(-sqrt(N/K))
p_bit_100 = 0.5 * math.erfc(math.sqrt(N_h / 100.0) / math.sqrt(2.0))
K_zero = N_h / (4.0 * math.log(N_h))
check("119. lap 2. fel. K_max=138, p_bit(K=100)=0.078%, K_zero=36.2",
      [round(K_max, 1), round(p_bit_100 * 100, 3), round(K_zero, 1)],
      [138.0, 0.078, 36.2], 0.05)

# --- 122. lap 1. fel.: XOR 2 rejtett neuronnal ---
xor_out = []
for x1 in (0, 1):
    for x2 in (0, 1):
        h1 = 1 if (x1 + x2 - 0.5) > 0 else 0
        h2 = 1 if (x1 + x2 - 1.5) > 0 else 0
        y  = 1 if (h1 - 2 * h2 - 0.5) > 0 else 0
        xor_out.append(y)
check("122. lap 1. fel. XOR kimenetek [0,1,1,0]", xor_out, [0, 1, 1, 0], 0)

# --- 122. lap 2. fel.: Visszaterjesztés 1 lépése ---
x_bp, w1_bp, w2_bp, t_bp = 2.0, 0.5, 1.0, 1.0
a1_bp = w1_bp * x_bp
h_bp = sig(a1_bp)
y_bp = w2_bp * h_bp
E_bp = 0.5 * (y_bp - t_bp) ** 2
d2 = y_bp - t_bp
gw2 = d2 * h_bp
d1 = h_bp * (1 - h_bp) * w2_bp * d2
gw1 = d1 * x_bp
check("122. lap 2. fel. backprop h, E, dE/dw2, dE/dw1",
      [round(h_bp, 4), round(E_bp, 4), round(gw2, 4), round(gw1, 4)],
      [0.7311, 0.0361, -0.1966, -0.1058], 1e-3)

# --- 124. lap: Összekötő feladat (8 bites bemenet, 8x8 Hopfield) ---
check("124. lap összekötő 2K=18, sig_w=2.0, 0.138*64=8.8",
      [2 * 9, 1.0 / math.sqrt(0.25), round(0.138 * 64, 1)],
      [18, 2.0, 8.8], 0.05)

print(f"{egyezes} egyezés")
