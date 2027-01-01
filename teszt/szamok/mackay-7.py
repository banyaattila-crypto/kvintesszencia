#!/usr/bin/env python3
"""Független számítási ellenőrzés: III. kötet (MacKay), 7. fejezet (Ritka gráfokon alapuló kódok)."""
import math

egyezes = 0
def check(nev, val, ref, tol=1e-3):
    global egyezes
    ok = abs(val - ref) <= tol if isinstance(ref, (int, float)) else all(abs(a - b) <= tol for a, b in zip(val, ref))
    assert ok, f"ELTÉRÉS {nev}: {val} != {ref}"
    egyezes += 1
    print(f"rendben {nev}: {val}")

# --- 133. lap 1. fel.: (j=3, k=6) LDPC mátrix N=1000-re ---
N, j, k = 1000, 3, 6
M = N * j // k
R = 1 - M / N
ones = j * N
density_pct = ones / (M * N) * 100.0
check("133. lap 1. fel. LDPC M=500, R=0.5, 3000 egyes, 0.6%", [M, R, ones, round(density_pct, 2)], [500, 0.5, 3000, 0.6], 1e-4)

# --- 133. lap 2. fel.: 6 bites LDPC BEC hámozás + LLR tanh-szabály ---
# c1: x1^x2^x3=0, c2: x3^x4^x5=0, c3: x2^x5^x6=0; vett: (1, 0, ?, 1, ?, 0)
x1, x2, x4, x6 = 1, 0, 1, 0
x3 = x1 ^ x2       # 1
x5 = x3 ^ x4       # 0
c3_ok = (x2 ^ x5 ^ x6) == 0
check("133. lap 2. fel. BEC hámozás x3=1, x5=0, c3=0", [x3, x5, int(c3_ok)], [1, 0, 1], 0)

q1, q2 = 2.0, -1.0
prod_t = math.tanh(q1 / 2.0) * math.tanh(q2 / 2.0)
r_llr = 2.0 * math.atanh(prod_t)
check("133. lap 2. fel. LLR tanh-üzenet r=-0.735", [round(prod_t, 4), round(r_llr, 3)], [-0.3519, -0.735], 1e-3)

# --- 136. lap 1. fel.: Repeat-Accumulate q=3, üzenet '101' ---
# ismétlés: 111000111; oszlopos keverés -> u = [1,0,1, 1,0,1, 1,0,1]
u = [1, 0, 1, 1, 0, 1, 1, 0, 1]
t = []
acc = 0
for bit in u:
    acc ^= bit
    t.append(acc)
check("136. lap 1. fel. RA akkumulátor kimenet", t, [1, 1, 0, 1, 1, 0, 1, 1, 0], 0)

# --- 136. lap 2. fel.: Konvolúciós kódoló g1=(1,1,1), g2=(1,0,1), bemenet 1,0,1 ---
s1, s2 = 0, 0
conv_out = []
for x in (1, 0, 1):
    y1 = x ^ s1 ^ s2
    y2 = x ^ s2
    conv_out.extend([y1, y2])
    s2, s1 = s1, x
check("136. lap 2. fel. konvolúciós kimenet 11 10 00", conv_out, [1, 1, 1, 0, 0, 0], 0)

# --- 138. lap: Ideális szoliton eloszlás K=1000-re ---
K_sol = 1000
rho = [0.0] * (K_sol + 1)
rho[1] = 1.0 / K_sol
for d in range(2, K_sol + 1):
    rho[d] = 1.0 / (d * (d - 1))
sum_rho = sum(rho)
mean_d = sum(d * rho[d] for d in range(1, K_sol + 1))
check("138. lap ideális szoliton összeg=1, átlagfok=7.48", [round(sum_rho, 6), round(mean_d, 2)], [1.0, 7.48], 0.01)

# --- 139. lap 1. fel.: Kupon-gyűjtő K=1000 ---
H_1000 = sum(1.0 / i for i in range(1, 1001))
coupon_1000 = 1000 * H_1000
check("139. lap 1. fel. kupon-gyűjtő K=1000 (~7485)", round(coupon_1000), 7485, 1)

# --- 139. lap 2. fel.: 4 blokkos LT hámozás ---
# t1=s2=1, t2=s1^s2=1, t3=s1^s3^s4=0, t4=s2^s4=0
s2_lt = 1
s1_lt = 1 ^ s2_lt         # 0
s4_lt = 0 ^ s2_lt         # 1
s3_lt = 0 ^ s1_lt ^ s4_lt # 1
check("139. lap 2. fel. LT dekódolt (0,1,1,1)", [s1_lt, s2_lt, s3_lt, s4_lt], [0, 1, 1, 1], 0)

# --- 142. lap: Összekötő feladat (műholdas átvitel) ---
# (j=3, k=9) LDPC N=1800 -> M=600, R=2/3, sűrűség = 3/600 = 0.50%
M_sat = 1800 * 3 // 9
dens_sat = (3 * 1800) / (M_sat * 1800) * 100.0
# Kupon-gyűjtő K=500
coupon_500 = 500 * sum(1.0 / i for i in range(1, 501))
# Gauss-csatorna Eb/N0 határ R=2/3 (2*R=4/3 bit/komplex használat): (2^(2R)-1)/(2R)
ebn0_lin = (2 ** (4 / 3) - 1) / (4 / 3)
ebn0_db = 10 * math.log10(ebn0_lin)
check("142. lap összekötő LDPC M=600, sűrűség=0.50%, kupon(500)=3396, Eb/N0(R=2/3)=0.57 dB",
      [M_sat, round(dens_sat, 2), round(coupon_500), round(ebn0_db, 2)],
      [600, 0.50, 3396, 0.57], 1.0)

print(f"{egyezes} egyezés")
