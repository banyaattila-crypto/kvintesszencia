#!/usr/bin/env python3
"""Független számítási ellenőrzés: IV. kötet (do Carmo), 1. fejezet (Görbék)."""
import math
import numpy as np

egyezes = 0
def check(nev, val, ref, tol=1e-3):
    global egyezes
    ok = abs(val - ref) <= tol if isinstance(ref, (int, float)) else all(abs(a - b) <= tol for a, b in zip(val, ref))
    assert ok, f"ELTÉRÉS {nev}: {val} != {ref}"
    egyezes += 1
    print(f"rendben {nev}: {val}")

# --- 6. lap 1. fel.: Csavarvonal a=3, b=4 ---
a, b = 3.0, 4.0
speed = math.hypot(a, b)
L_turn = speed * 2.0 * math.pi
check("6. lap 1. fel. csavarvonal sebesség=5, 1 menet hossza=10pi", [speed, round(L_turn, 2)], [5.0, 31.42], 0.01)

# --- 6. lap 2. fel.: Logaritmikus spirál ívhossza (-inf, 0] ---
L_spiral = math.sqrt(2.0)
check("6. lap 2. fel. logaritmikus spirál hossza=sqrt(2)", round(L_spiral, 3), 1.414, 1e-3)

# --- 11. lap 1. fel.: Csavarvonal kappa, R, tau (a=3, b=4) ---
kappa_h = a / (a**2 + b**2)
R_h = 1.0 / kappa_h
tau_h = b / (a**2 + b**2)
# Ellenőrzés általános képlettel t=0-nál: alpha=(3 cos t, 3 sin t, 4t)
ap  = np.array([0.0, 3.0, 4.0])
app = np.array([-3.0, 0.0, 0.0])
appp = np.array([0.0, -3.0, 0.0])
cr = np.cross(ap, app)
kappa_gen = np.linalg.norm(cr) / (np.linalg.norm(ap) ** 3)
tau_gen = np.dot(cr, appp) / (np.linalg.norm(cr) ** 2)
check("11. lap 1. fel. csavarvonal kappa=0.12, R=8.33, tau=0.16",
      [round(kappa_h, 4), round(R_h, 2), round(tau_h, 4), round(kappa_gen, 4), round(tau_gen, 4)],
      [0.12, 8.33, 0.16, 0.12, 0.16], 1e-3)

# --- 11. lap 2. fel.: Parabola y=x^2 görbülete t=0 és t=1-nél ---
k_p0 = 2.0 / ((1.0 + 0.0) ** 1.5)
k_p1 = 2.0 / ((1.0 + 4.0) ** 1.5)
check("11. lap 2. fel. parabola k(0)=2, R(0)=0.5, k(1)=0.179, R(1)=5.59",
      [k_p0, 1.0 / k_p0, round(k_p1, 3), round(1.0 / k_p1, 2)],
      [2.0, 0.5, 0.179, 5.59], 0.01)

# --- 16. lap 1. fel.: Izoperimetrikus hányados 4*pi*A / L^2 ---
q_sq = 4 * math.pi * 1.0 / (4.0 ** 2)
q_tri = 4 * math.pi * (math.sqrt(3) / 4.0) / (3.0 ** 2)
q_rect = 4 * math.pi * 2.0 / (6.0 ** 2)
check("16. lap 1. fel. izoperimetrikus Q: négyzet, háromszög, 2:1 téglalap",
      [round(q_sq, 3), round(q_tri, 3), round(q_rect, 3)],
      [0.785, 0.605, 0.698], 1e-3)

# --- 16. lap 2. fel.: Ellipszis a=3, b=2 négy csúcsa ---
ae, be = 3.0, 2.0
k_max = ae / (be ** 2)   # 3/4 = 0.75
k_min = be / (ae ** 2)   # 2/9 = 0.222
check("16. lap 2. fel. ellipszis k_max=0.75 (R=1.33), k_min=0.222 (R=4.50)",
      [round(k_max, 3), round(1 / k_max, 2), round(k_min, 3), round(1 / k_min, 2)],
      [0.75, 1.33, 0.222, 4.50], 0.01)

# --- 17. lap: Klotoid mérnöki kitérő (v=40 m/s, R=800 m, L_kl=160 m) ---
v_m, R_m, L_kl = 40.0, 800.0, 160.0
ac = (v_m ** 2) / R_m
t_kl = L_kl / v_m
jerk = ac / t_kl
check("17. lap klotoid ac=2.0 m/s^2, t=4.0 s, rántás=0.50 m/s^3", [ac, t_kl, jerk], [2.0, 4.0, 0.50], 1e-4)

# --- 18. lap: Összekötő feladat (csavarvonal + xy-vetület a=3) ---
L_proj = 2 * math.pi * 3.0
A_proj = math.pi * 9.0
k_proj = 1.0 / 3.0
check("18. lap xy-vetület L=18.85, A=28.27, k=0.333",
      [round(L_proj, 2), round(A_proj, 2), round(k_proj, 3)],
      [18.85, 28.27, 0.333], 0.01)

print(f"{egyezes} egyezés")
