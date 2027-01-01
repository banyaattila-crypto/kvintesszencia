"""Számítások: VII. A kristály belseje (Kittel), 1. fejezet – Kristályszerkezet.

Minden számot külön kiszámol és ellenőriz, mielőtt az 1. fejezetbe kerül.
"""
import math
import numpy as np

# 1. Krisztallográfiai korlátozás: 2 cos(2pi / n) in Z
allowed = []
for n in range(1, 9):
    val = 2 * math.cos(2 * math.pi / n)
    is_int = abs(val - round(val)) < 1e-12
    if is_int:
        allowed.append(n)
    print(f"   n={n}: 2 cos({360/n:.1f}°) = {val:.4f} -> egész: {is_int}")
assert allowed == [1, 2, 3, 4, 6]
print(f"1. Krisztallográfiai korlátozás: megengedett n = {allowed}")

# 2. Primitív elemi cellák térfogata (a = 1)
# SC: a1=(1,0,0), a2=(0,1,0), a3=(0,0,1) -> V = 1
# BCC: a1=(1/2)(-1,1,1), a2=(1/2)(1,-1,1), a3=(1/2)(1,1,-1) -> V = 1/2
# FCC: a1=(1/2)(0,1,1), a2=(1/2)(1,0,1), a3=(1/2)(1,1,0) -> V = 1/4
V_bcc = abs(np.linalg.det(0.5 * np.array([[-1,1,1],[1,-1,1],[1,1,-1]])))
V_fcc = abs(np.linalg.det(0.5 * np.array([[0,1,1],[1,0,1],[1,1,0]])))
assert abs(V_bcc - 0.5) < 1e-12
assert abs(V_fcc - 0.25) < 1e-12
print(f"2. Primitív térfogatok: V_BCC = {V_bcc:.2f} a^3, V_FCC = {V_fcc:.2f} a^3")

# 3. Térkitöltési tényezők (packing fractions) és legközelebbi szomszédtávolságok (d / a)
# SC: 1 atom, d = a, r = a/2 -> pf = (4/3 pi (1/2)^3) = pi/6
# BCC: 2 atom, d = sqrt(3)/2 a, r = sqrt(3)/4 a -> pf = 2 * (4/3 pi (sqrt(3)/4)^3) = pi sqrt(3) / 8
# FCC: 4 atom, d = sqrt(2)/2 a = a/sqrt(2), r = sqrt(2)/4 a -> pf = 4 * (4/3 pi (sqrt(2)/4)^3) = pi sqrt(2) / 6
# Gyémánt: 8 atom, d = sqrt(3)/4 a, r = sqrt(3)/8 a -> pf = 8 * (4/3 pi (sqrt(3)/8)^3) = pi sqrt(3) / 16
pf_sc = math.pi / 6
pf_bcc = math.pi * math.sqrt(3) / 8
pf_fcc = math.pi * math.sqrt(2) / 6
pf_dia = math.pi * math.sqrt(3) / 16
assert abs(pf_sc - 0.5236) < 1e-3
assert abs(pf_bcc - 0.6802) < 1e-3
assert abs(pf_fcc - 0.7405) < 1e-3
assert abs(pf_dia - 0.3401) < 1e-3
print(f"3. Térkitöltés: SC={pf_sc*100:.1f}%, BCC={pf_bcc*100:.1f}%, FCC={pf_fcc*100:.1f}%, Gyémánt={pf_dia*100:.1f}%")

# 4. Miller-indexek: síktávolságok és szögek köbös rácsban
# d_hkl / a = 1 / sqrt(h^2 + k^2 + l^2)
for hkl, ex in [((1,0,0), 1.0), ((1,1,0), 1/math.sqrt(2)), ((1,1,1), 1/math.sqrt(3)), ((2,1,0), 1/math.sqrt(5))]:
    d = 1.0 / math.sqrt(sum(c*c for c in hkl))
    assert abs(d - ex) < 1e-12
# Szög (111) és (100) között: cos phi = 1/sqrt(3) -> 54.7356 fok
ang_111_100 = math.degrees(math.acos(1.0 / math.sqrt(3.0)))
assert abs(ang_111_100 - 54.74) < 0.01
# Szög (111) és (110) között: cos phi = 2 / sqrt(6) = sqrt(2/3) -> 35.2644 fok
ang_111_110 = math.degrees(math.acos(2.0 / math.sqrt(6.0)))
assert abs(ang_111_110 - 35.26) < 0.01
print(f"4. Síkszögek: (111)-(100) = {ang_111_100:.2f}°, (111)-(110) = {ang_111_110:.2f}°")

# 5. FCC síksűrűségek (atom / a^2):
# (100): 4 sarok*(1/4) + 1 lapközép = 2 atom / a^2 = 2,00 / a^2
# (110): téglalap a x a*sqrt(2): 4 sarok*(1/4) + 2 élközép*(1/2) = 2 atom / (a^2 sqrt(2)) = sqrt(2)/a^2 = 1,414 / a^2
# (111): egyenlő oldalú háromszög oldal=a*sqrt(2), terület=(sqrt(3)/4)*2a^2 = (sqrt(3)/2)a^2;
#        atomok: 3 sarok*(1/6) + 3 oldalfelező*(1/2) = 0,5 + 1,5 = 2 atom -> 2 / ((sqrt(3)/2)a^2) = 4/(sqrt(3)a^2) = 2,309 / a^2!
rho_100 = 2.0
rho_110 = math.sqrt(2.0)
rho_111 = 4.0 / math.sqrt(3.0)
assert rho_111 > rho_100 > rho_110
print(f"5. FCC síksűrűség (a^-2): (111)={rho_111:.3f} > (100)={rho_100:.3f} > (110)={rho_110:.3f}")

# 6. Ideális HCP c/a arány:
# Szabályos tetraéder élhossza a; alapháromszög súlypontjának távolsága csúcstól R_b = a / sqrt(3)
# Magasság c/2 = sqrt(a^2 - a^2/3) = a * sqrt(2/3) -> c/a = 2*sqrt(2/3) = sqrt(8/3) = 1,63299...
ca_hcp = math.sqrt(8.0 / 3.0)
assert abs(ca_hcp - 1.6330) < 1e-4
# HCP térkitöltés: alap terület a^2 * sqrt(3)/2, magasság c = a sqrt(8/3), 2 atom (r = a/2)
V_hcp_cell = (math.sqrt(3)/2) * ca_hcp
pf_hcp = 2 * (4/3) * math.pi * (0.5**3) / V_hcp_cell
assert abs(pf_hcp - pf_fcc) < 1e-12
print(f"6. Ideális HCP: c/a = {ca_hcp:.4f}, térkitöltés = {pf_hcp*100:.2f}% (= FCC)")

# 7. Gyémánt tetraéderes szög és Szilícium (Kittel: a = 5,430 Å)
# Kötésirányok (0,0,0) -> (1/4,1/4,1/4) ill. két sarok (1,1,1) és (1,-1,-1) az origóból (1/2,1/2,1/2)-ből:
v1 = np.array([1, 1, 1])
v2 = np.array([1, -1, -1])
cos_tet = np.dot(v1, v2) / (np.linalg.norm(v1) * np.linalg.norm(v2))
ang_tet = math.degrees(math.acos(cos_tet))
assert abs(cos_tet - (-1/3)) < 1e-12
assert abs(ang_tet - 109.47) < 0.01

a_si = 5.430  # Å (Kittel 1. fej., 2. feladat és szöveg)
d_si = a_si * math.sqrt(3) / 4.0  # 2,3513 Å
n_si = 8.0 / ((a_si * 1e-8) ** 3)  # cm^-3: 4,996e22 ~ 5,00e22 cm^-3
d111_si = a_si / math.sqrt(3.0)   # 3,1350 Å
assert abs(d_si - 2.351) < 1e-3
assert abs(n_si / 1e22 - 4.996) < 0.01
assert abs(d111_si - 3.135) < 1e-3
print(f"7. Gyémánt/Si: szög={ang_tet:.2f}°, Si-Si={d_si:.3f} Å, n={n_si:.3e} cm^-3, d_111={d111_si:.3f} Å")

# 8. NaCl (a = 5,63 Å, Kittel) és CsCl (a = 4,11 Å, Kittel) legközelebbi ellentétes ion távolság:
d_nacl = 5.63 / 2.0               # 2,815 Å
d_cscl = 4.11 * math.sqrt(3) / 2  # 3,559 Å
a_dia = 3.567                     # C gyémánt (Kittel) -> C-C = 1,545 Å
d_cc = a_dia * math.sqrt(3) / 4.0
assert abs(d_nacl - 2.815) < 1e-3
assert abs(d_cscl - 3.559) < 1e-3
assert abs(d_cc - 1.545) < 1e-3
print(f"8. Kötéstávok: NaCl={d_nacl:.3f} Å, CsCl={d_cscl:.3f} Å, gyémánt C-C={d_cc:.3f} Å")

print("\nMinden 8 ellenőrzés sikeres.")
