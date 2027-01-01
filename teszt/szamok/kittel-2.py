"""Számítások: VII. A kristály belseje (Kittel), 2. fejezet – Hullámelhajlás és reciprokrács.

Minden számot külön kiszámol és ellenőriz, mielőtt a 2. fejezetbe kerül.
"""
import math
import cmath
import numpy as np

# 1. Bragg-törvény: 2 d sin(theta) = n lambda, Cu K_alpha: lambda = 1,5406 Å (kerekítve 1,54 Å)
lam = 1.54  # Å
# NaCl (a = 5,63 Å): (200) síktávolság d_200 = a / 2 = 2,815 Å
d_nacl_200 = 5.63 / 2.0
th_nacl = math.degrees(math.asin(lam / (2 * d_nacl_200)))
# Si (a = 5,430 Å): (111) síktávolság d_111 = a / sqrt(3) = 3,1350 Å
d_si_111 = 5.430 / math.sqrt(3.0)
th_si = math.degrees(math.asin(lam / (2 * d_si_111)))
assert abs(th_nacl - 15.87) < 0.02
assert abs(th_si - 14.22) < 0.02
print(f"1. Bragg (lambda=1,54 Å): NaCl (200) theta={th_nacl:.2f}° (2th={2*th_nacl:.2f}°), Si (111) theta={th_si:.2f}° (2th={2*th_si:.2f}°)")

# 2. Próbanyalábok energiája lambda = 1,50 Å hullámhosszra (SI konstansok CODATA)
h_P = 6.62607015e-34
c_0 = 2.99792458e8
e_q = 1.602176634e-19
m_e = 9.1093837015e-31
m_n = 1.67492749804e-27
lam_m = 1.50e-10
E_xray_eV = (h_P * c_0 / lam_m) / e_q                 # ~8266 eV = 8,27 keV
E_elec_eV = ((h_P / lam_m) ** 2 / (2 * m_e)) / e_q    # ~66,85 eV
E_neut_eV = ((h_P / lam_m) ** 2 / (2 * m_n)) / e_q    # ~0,03636 eV = 36,4 meV (szobahőmérsékleti termikus neutron!)
assert abs(E_xray_eV / 1e3 - 8.266) < 0.01
assert abs(E_elec_eV - 66.85) < 0.05
assert abs(E_neut_eV * 1e3 - 36.36) < 0.1
print(f"2. lambda=1,50 Å energiák: röntgen={E_xray_eV/1e3:.2f} keV, elektron={E_elec_eV:.1f} eV, neutron={E_neut_eV*1e3:.1f} meV")

# 3. Reciprokrács vektorok: BCC -> FCC és FCC -> BCC (a = 1)
def recip(A):
    # sorok: a1, a2, a3 -> b1 = 2pi (a2 x a3)/(a1 . (a2 x a3))
    a1, a2, a3 = A[0], A[1], A[2]
    V = np.dot(a1, np.cross(a2, a3))
    return np.array([
        2*math.pi * np.cross(a2, a3) / V,
        2*math.pi * np.cross(a3, a1) / V,
        2*math.pi * np.cross(a1, a2) / V,
    ]), abs(V)

A_bcc = 0.5 * np.array([[-1, 1, 1], [1, -1, 1], [1, 1, -1]])
B_bcc, V_bcc = recip(A_bcc)
# Ellenőrizzük b_i . a_j = 2 pi delta_ij
assert np.allclose(B_bcc @ A_bcc.T, 2 * math.pi * np.eye(3))
# B_bcc sorai pontosan (2pi/a) * [(0,1,1), (1,0,1), (1,1,0)], vagyis FCC (konv. él 4pi/a)!
assert np.allclose(B_bcc / (2 * math.pi), [[0, 1, 1], [1, 0, 1], [1, 1, 0]])
V_rec_bcc = abs(np.linalg.det(B_bcc))
assert abs(V_rec_bcc - (2 * math.pi)**3 / V_bcc) < 1e-10

A_fcc = 0.5 * np.array([[0, 1, 1], [1, 0, 1], [1, 1, 0]])
B_fcc, V_fcc = recip(A_fcc)
assert np.allclose(B_fcc @ A_fcc.T, 2 * math.pi * np.eye(3))
# B_fcc sorai pontosan (2pi/a) * [(-1,1,1), (1,-1,1), (1,1,-1)], vagyis BCC (konv. él 4pi/a)!
assert np.allclose(B_fcc / (2 * math.pi), [[-1, 1, 1], [1, -1, 1], [1, 1, -1]])
V_rec_fcc = abs(np.linalg.det(B_fcc))
assert abs(V_rec_fcc - 4 * (2 * math.pi)**3) < 1e-9  # V_fcc = 1/4 -> V_BZ = 4*(2pi/a)^3!
print(f"3. Reciprokrácsok: BCC <-> FCC igazolva; V_BZ(BCC)=2(2pi/a)^3, V_BZ(FCC)=4(2pi/a)^3")

# 4. Ewald-gömb korlát: |G| <= 2k = 4pi/lambda -> köbösben sqrt(h^2+k^2+l^2) <= 2a / lambda
# Példa: a = 4,00 Å, lambda = 1,54 Å -> 2a/lambda = 5,195 -> h^2+k^2+l^2 <= 26,98 -> max 26
max_hkl2 = int((2 * 4.00 / 1.54) ** 2)
assert max_hkl2 == 26
print(f"4. Ewald-korlát (a=4,00 Å, lambda=1,54 Å): max h^2+k^2+l^2 = {max_hkl2}")

# 5. Szerkezeti tényező S_G = sum_j exp(-i * 2pi * (h*x_j + k*y_j + l*z_j))
def S_struct(basis, h, k, l):
    return sum(cmath.exp(-1j * 2 * math.pi * (h*x + k*y + l*z)) for (x, y, z) in basis)

basis_bcc = [(0,0,0), (0.5,0.5,0.5)]
basis_fcc = [(0,0,0), (0.5,0.5,0), (0.5,0,0.5), (0,0.5,0.5)]
basis_dia = basis_fcc + [(x+0.25, y+0.25, z+0.25) for (x, y, z) in basis_fcc]

bcc_ok = [(h,k,l) for h in range(5) for k in range(h+1) for l in range(k+1) if (h,k,l)!=(0,0,0) and abs(S_struct(basis_bcc,h,k,l)) > 1e-6]
fcc_ok = [(h,k,l) for h in range(5) for k in range(h+1) for l in range(k+1) if (h,k,l)!=(0,0,0) and abs(S_struct(basis_fcc,h,k,l)) > 1e-6]
dia_ok = [(h,k,l) for h in range(5) for k in range(h+1) for l in range(k+1) if (h,k,l)!=(0,0,0) and abs(S_struct(basis_dia,h,k,l)) > 1e-6]

# Első négy megengedett h^2+k^2+l^2 érték:
bcc_s2 = sorted(set(h*h+k*k+l*l for h,k,l in bcc_ok))[:4]
fcc_s2 = sorted(set(h*h+k*k+l*l for h,k,l in fcc_ok))[:4]
dia_s2 = sorted(set(h*h+k*k+l*l for h,k,l in dia_ok))[:4]
assert bcc_s2 == [2, 4, 6, 8]      # arány 1 : 2 : 3 : 4 -> (110), (200), (211), (220)
assert fcc_s2 == [3, 4, 8, 11]     # (111), (200), (220), (311)
assert dia_s2 == [3, 8, 11, 16]    # (111), (220), (311), (400) — (200) kioltva!
assert abs(S_struct(basis_dia, 2, 0, 0)) < 1e-10
assert abs(abs(S_struct(basis_dia, 1, 1, 1))**2 - 32.0) < 1e-10  # |S_111|^2 = 32 f^2
assert abs(abs(S_struct(basis_dia, 2, 2, 0))**2 - 64.0) < 1e-10  # |S_220|^2 = 64 f^2
print(f"5. Kioltási sorozatok: BCC={bcc_s2}, FCC={fcc_s2}, Gyémánt={dia_s2} ((200) kioltva)")

# 6. NaCl szerkezeti tényező: FCC Cl (0,0,0) + FCC Na (1/2, 1/2, 1/2)
# (111): S = 4(f_Cl - f_Na), (200): S = 4(f_Cl + f_Na)
# KCl-ben f_K+ ~ f_Cl- (mindkettő 18 elektronos Ar-héj!), ezért (111) szinte eltűnik és SC-nek tűnik!
S_nacl_111_Cl = S_struct(basis_fcc, 1, 1, 1)
S_nacl_111_Na = S_struct([(x+0.5, y+0.5, z+0.5) for x,y,z in basis_fcc], 1, 1, 1)
assert abs(S_nacl_111_Cl - 4) < 1e-10 and abs(S_nacl_111_Na - (-4)) < 1e-10
print("6. NaCl szerkezeti tényező: (111) -> 4(f_Cl - f_Na), (200) -> 4(f_Cl + f_Na)")

# 7. Összekötő feladat: ismeretlen fémpor azonosítása (FCC réz, a = 3,61 Å, Cu K_alpha lambda = 1,54 Å)
a_cu = 3.61
cu_peaks = []
for (h,k,l) in [(1,1,1), (2,0,0), (2,2,0), (3,1,1)]:
    s2 = h*h + k*k + l*l
    d = a_cu / math.sqrt(s2)
    sin_th = lam / (2 * d)
    th = math.degrees(math.asin(sin_th))
    cu_peaks.append((f"({h}{k}{l})", s2, d, sin_th**2, th, 2*th))
    print(f"7. Cu {h}{k}{l}: d={d:.3f} Å, sin^2(th)={sin_th**2:.4f}, th={th:.2f}°, 2th={2*th:.2f}°")
# Arányok sin^2(th_i) / sin^2(th_1): 1,000 : 1,333 : 2,667 : 3,667 -> x3 -> 3 : 4 : 8 : 11!
r_cu = [p[3] / cu_peaks[0][3] * 3 for p in cu_peaks]
assert np.allclose(r_cu, [3, 4, 8, 11], atol=1e-10)
# Cu első Brillouin-zóna térfogata: 4 * (2pi / 3,61)^3 Å^-3
V_bz_cu = 4 * (2 * math.pi / a_cu)**3
print(f"   Cu arányok: {[round(x,2) for x in r_cu]}; V_BZ(Cu) = {V_bz_cu:.2f} Å^-3")

# 8. Kiegészítő számok (39. lap és 48. lap feladatbank)
E_cu_keV = h_P * c_0 / (1.54e-10) / e_q / 1000.0
assert abs(E_cu_keV - 8.05) < 0.01
a_fe = 2.87
assert abs(a_fe / math.sqrt(2) - 2.029) < 0.001
assert abs(a_fe / 2.0 - 1.435) < 0.001
lam_max_si = 2 * 5.430 / math.sqrt(3)
assert abs(lam_max_si - 6.270) < 0.001
k_X_cu = 2 * math.pi / a_cu
k_L_cu = math.sqrt(3) * math.pi / a_cu
assert abs(k_X_cu - 1.74) < 0.01 and abs(k_L_cu - 1.51) < 0.01
print(f"8. Kiegészítő számok: E_Cu={E_cu_keV:.2f} keV, Fe d110={a_fe/math.sqrt(2):.3f} Å, d200={a_fe/2:.3f} Å, Si lam_max={lam_max_si:.3f} Å, Cu k_X={k_X_cu:.2f}, k_L={k_L_cu:.2f}")

print("\nMinden 8 ellenőrzés sikeres.")
