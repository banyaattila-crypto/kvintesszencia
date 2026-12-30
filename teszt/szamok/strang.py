"""A tér nyelve (Strang-kötet): minden kidolgozott példa és kísérleti gomb újraszámolva. Eltérésnél hibával áll le."""
import numpy as np
from math import sqrt, log, cos, sin, radians

A = np.array
n = 0


def egyezik(nev, kapott, vart, tur=6e-3):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, np.round(kapott, 4).tolist())


# --- 1. fejezet (mély, tanító változat, 3–30. lap) ---
M = A([[2, 1], [0, 1]])
egyezik('3. lap A·(1,1)', M @ [1, 1], [3, 1])
egyezik('3. lap det', np.linalg.det(M), 2)

# 4. lap: vektorok és lineáris kombináció
u, v = A([2, 1]), A([1, 3])
egyezik('4. lap u+v', u + v, [3, 4])
egyezik('4. lap 2u-v', 2 * u - v, [3, -1])

# 5. lap: sor-kép és oszlop-kép (Strang 2.1 klasszikus rendszer)
S21 = A([[2, -1], [-1, 2]])
egyezik('5. lap S21·(1,2)', S21 @ [1, 2], [0, 3])

# 6. lap: 1.1 feladatok
egyezik('6. lap 1. fel.', A([[1, 3], [2, 1]]) @ [2, 1], [5, 5])
egyezik('6. lap 2. fel.', A([[1, 2], [3, -1]]) @ [1, 2], [5, 1])

# 8. lap: Ax kétféle kiszámítása
egyezik('8. lap Ax', A([[2, 1], [3, -1]]) @ [4, -2], [6, 14])

# 9. lap: Gauss-elimináció és A = LU (2x2 és 3x3)
A2 = A([[2, 1], [4, -6]])
E21 = A([[1, 0], [-2, 1]])
L2 = A([[1, 0], [2, 1]])
U2 = A([[2, 1], [0, -8]])
egyezik('9. lap E21·A2=U2', E21 @ A2, U2)
egyezik('9. lap L2·U2=A2', L2 @ U2, A2)

A3 = A([[1, 2, 1], [3, 8, 1], [0, 4, 1]])
L3 = A([[1, 0, 0], [3, 1, 0], [0, 2, 1]])
U3 = A([[1, 2, 1], [0, 2, -2], [0, 0, 5]])
egyezik('9. lap L3·U3=A3', L3 @ U3, A3)

# 10. lap: 1.2 feladatok (elimináció 2x2 és 3x3)
egyezik('10. lap 1. fel.', np.linalg.solve(A2, [4, -8]), [1, 2])
egyezik('10. lap 2. fel. Lc=b', np.linalg.solve(L3, [2, 12, 2]), [2, 6, -10])
egyezik('10. lap 2. fel. Ux=c', np.linalg.solve(U3, [2, 6, -10]), [2, 1, -2])
egyezik('10. lap 2. fel. A3·x=b', A3 @ [2, 1, -2], [2, 12, 2])

# 11–14. lap: determináns 2x2, 3x3 és feladatok
egyezik('11. lap det 3,1;1,2', np.linalg.det([[3, 1], [1, 2]]), 5)
egyezik('12. lap szinguláris', np.linalg.det([[1, 2], [2, 4]]), 0)
egyezik('13. lap det A3 = pivotok szorzata', np.linalg.det(A3), 10)
egyezik('14. lap 1. fel.', np.linalg.det([[3, 1], [1, 4]]), 11)
egyezik('14. lap 1. fel. csere', np.linalg.det([[1, 3], [4, 1]]), -11)
egyezik('14. lap 2. fel. 3x3 det', np.linalg.det([[2, 1, 0], [1, 3, 1], [0, 2, 2]]), 6)

# 15–18. lap: inverz, Gauss-Jordan, szinguláris eset, feladatok
egyezik('15. lap M inverz', np.linalg.inv(M), A([[1, -1], [0, 2]]) / 2)
GJ = A([[1, 3], [2, 7]])
egyezik('16. lap Gauss-Jordan', np.linalg.inv(GJ), [[7, -3], [-2, 1]])
egyezik('17. lap szinguláris oszlop', A([[2, 4], [1, 2]]) @ [2, 0], [4, 2])
A18 = A([[3, 2], [4, 3]])
egyezik('18. lap 1. fel. inv', np.linalg.inv(A18), [[3, -2], [-4, 3]])
egyezik('18. lap 1. fel. x', np.linalg.inv(A18) @ [5, 7], [1, 1])
L18 = A([[1, 0, 0], [2, 1, 0], [0, 3, 1]])
egyezik('18. lap 2. fel. L^-1', np.linalg.inv(L18), [[1, 0, 0], [-2, 1, 0], [6, -3, 1]])

# 19–22. lap: öt alapmozgás, forgatás, robotkar, feladatok
for nev, m, d in (
    ('nyújtás', [[2, 0], [0, 1]], 2),
    ('forgatás', [[0, -1], [1, 0]], 1),
    ('nyírás', [[1, 1], [0, 1]], 1),
    ('tükrözés', [[1, 0], [0, -1]], -1),
    ('vetítés', [[1, 0], [0, 0]], 0),
):
    egyezik('19. lap ' + nev, np.linalg.det(m), d)
egyezik('19. lap vetítés', A([[1, 0], [0, 0]]) @ A([[1, 1], [2, -1]]), [[1, 1], [0, 0]])

R = lambda deg: A([[cos(radians(deg)), -sin(radians(deg))], [sin(radians(deg)), cos(radians(deg))]])
egyezik('20. lap R(30)^T R(30)', R(30).T @ R(30), np.eye(2))
# 21. lap: kétcsuklós robotkar (L1 = 1,0 m @ 30°, L2 = 0,8 m @ +45° -> 75°)
p1 = R(30) @ [1.0, 0.0]
p2_rel = R(30) @ R(45) @ [0.8, 0.0]
p_veg = p1 + p2_rel
egyezik('21. lap robotkar p1', p1, [0.866, 0.500], 1e-3)
egyezik('21. lap robotkar p2', p2_rel, [0.207, 0.773], 1e-3)
egyezik('21. lap robotkar végpont', p_veg, [1.073, 1.273], 1e-3)
# 22. lap: 1.5 feladatok
egyezik('22. lap 1. fel. R(60)(2,0)', R(60) @ [2, 0], [1, sqrt(3)])
egyezik('22. lap 1. fel. R(60)(1,√3)', R(60) @ [1, sqrt(3)], [-1, sqrt(3)])
egyezik('22. lap 2. fel. S^6', np.linalg.matrix_power([[1, 0.5], [0, 1]], 6), [[1, 3], [0, 1]])

# 23–26. lap: mátrixszorzás, nem kommutatív, feladatok, összekötő feladat
B, T = A([[1, 1], [0, 1]]), A([[1, 0], [0, -1]])
egyezik('24. lap előbb nyírás', T @ B @ [0, 1], [1, -1])
egyezik('24. lap előbb tükrözés', B @ T @ [0, 1], [-1, -1])
egyezik('24. lap TB', T @ B, [[1, 1], [0, -1]])
egyezik('24. lap BT', B @ T, [[1, -1], [0, -1]])
egyezik('25. lap R(30)R(45)=R(75)', R(30) @ R(45), R(75))
egyezik('25. lap 2. fel. szorzat', A([[1, 2], [3, 1]]) @ A([[2, -1], [1, 4]]), [[4, 7], [7, 1]])
# 26. lap: összekötő feladat – C = A_nyírás · B_nyújtás = [[2,1],[0,1]]
B_nyujt = A([[2, 0], [0, 1]])
A_nyir = A([[1, 1], [0, 1]])
C_ossze = A_nyir @ B_nyujt
egyezik('26. lap C=AB=nyitó', C_ossze, M)
egyezik('26. lap C^-1 = B^-1 A^-1', np.linalg.inv(B_nyujt) @ np.linalg.inv(A_nyir), np.linalg.inv(M))
egyezik('26. lap visszaút', np.linalg.inv(C_ossze) @ [3, 1], [1, 1])

# 29. lap: kísérleti gombok
egyezik('29. lap det', [1.8 * .7, 1.8 ** 2, .87 ** 2 + .25], [1.26, 3.24, 1.007])

# --- 2. fejezet (31–40. lap) ---
S = A([[2, 1], [1, 2]])
egyezik('32. lap', S @ A([[1, 1, 1], [1, -1, 0]]), [[3, 1, 2], [3, -1, 1]])
C = A([[3, 1], [2, 4]])
egyezik('33. lap gyökök', sorted(np.linalg.eigvals(C)), [2, 5])
egyezik('33. lap sajátvektorok', C @ A([[1, 1], [2, -1]]), [[5, 2], [10, -2]])
egyezik('34. lap nyírás', np.linalg.eigvals(B), [1, 1])
egyezik('34. lap forgatás', sorted(np.linalg.eigvals([[0, -1], [1, 0]]).imag), [-1, 1])
v = A([1, 0]); L = []
for _ in range(8): v = S @ v; L.append(v)
egyezik('35. lap lépések', L[:3], [[2, 1], [5, 4], [14, 13]])
egyezik('35. lap arány 8 lépés után', L[7][0] / L[7][1], 1.0003, 1e-4)
F = A([[1, 1], [1, 0]]); f = (1 + sqrt(5)) / 2
egyezik('36. lap A^k', [np.linalg.matrix_power(F, k) @ [1, 0] for k in (1, 2, 3, 4, 8)], [[1, 1], [2, 1], [3, 2], [5, 3], [34, 21]])
egyezik('36. lap φ', sorted(np.linalg.eigvals(F)), [1 - f, f])
egyezik('36. lap arányok', [13 / 8, 21 / 13, 34 / 21], [1.625, 1.615, 1.619], 6e-4)
K = A([[.9, .2], [.1, .8]]); P = lambda k: np.linalg.matrix_power(K, k) @ [1, 0]
egyezik('37. lap sajátértékek', sorted(np.linalg.eigvals(K)), [.7, 1])
egyezik('37. lap 1 és 10 év', [P(1), P(10)], [[.9, .1], [.68, .32]])
egyezik('37. lap egyensúly', P(200), [2 / 3, 1 / 3])
print('       37. lap felezési idő', log(.5) / log(.7), 'év')
egyezik('38. lap kérdés', np.linalg.matrix_power(A([[.8, .2], [.2, .8]]), 99) @ [1, 0], [.5, .5])

# --- 3. fejezet (41–50. lap) ---
D = A([[2, 4], [1, 2]])
egyezik('44. lap nulla tér', D @ [-2, 1], [0, 0])
egyezik('45. lap rang', np.linalg.matrix_rank(D), 1)
egyezik('43. lap b=(2,1)', D @ [1, 0], [2, 1]); assert np.linalg.matrix_rank(np.c_[D, [1, 1]]) == 2
egyezik('46. lap', np.linalg.det([[2, 1], [1, 2]]), 3)
egyezik('47. lap', [D @ [0, 1], D @ [2, 0], D @ [-2, 2]], [[4, 2]] * 3)

# --- 4. fejezet (51–60. lap) ---
a, b = A([3, 1]), A([2, 4])
egyezik('52. lap szög', np.degrees(np.arccos(a @ b / sqrt((a @ a) * (b @ b)))), 45)
b = A([4, 8]); p = (b @ a) / (a @ a) * a
egyezik('53. lap p, r', [p, b - p], [[6, 2], [-2, 6]])
egyezik('53. lap r·a', (b - p) @ a, 0)
Q = np.outer(a, a) / (a @ a)
egyezik('54. lap P', Q, A([[9, 3], [3, 1]]) / 10)
egyezik('54. lap P²=P', Q @ Q, Q)
egyezik('54. lap Pb', [Q @ b, Q @ p], [p, p])
X, y = np.c_[np.ones(4), range(4)], A([1, 3, 4, 4]); c = np.linalg.solve(X.T @ X, X.T @ y)
egyezik('55. lap normálegyenlet', np.c_[X.T @ X, X.T @ y], [[4, 6, 12], [6, 14, 23]])
egyezik('55. lap C, D', c, [1.5, 1])
egyezik('55. lap hibák', y - X @ c, [-.5, .5, .5, -.5])
egyezik('55. lap hiba ⟂ oszlopok', X.T @ (y - X @ c), [0, 0])
print('       55. lap négyzetösszeg', ((y - X @ c) ** 2).sum())
egyezik('56. lap QR', np.abs(np.linalg.qr(np.c_[a, b])[0]), A([[3, 1], [1, 3]]) / sqrt(10))
egyezik('56. lap R', np.abs(np.linalg.qr(np.c_[a, b])[1]), [[sqrt(10), 2 * sqrt(10)], [0, 2 * sqrt(10)]])
G = A([[3, -4], [4, 3]]) / 5
egyezik('57. lap', [G @ [5, 10], [np.hypot(5, 10) ** 2, 125]], [[-5, 10], [125, 125]])
egyezik('57. lap QᵀQ', G.T @ G, np.eye(2))
egyezik('58. lap (2,1)·(1,−2)', A([2, 1]) @ [1, -2], 0)
for nev, t, b in (('általános', 20, (2, 2)), ('merőleges', 45, (1, -1)), ('párhuzamos', 30, (2, 1)), ('45°', 45, (2, 2))):
    u = A([np.cos(np.radians(t)), np.sin(np.radians(t))]); q = A(b) @ u
    print('       59. lap', nev, 'b·u', round(q, 2), '|r|', round(np.hypot(*(A(b) - q * u)), 2))
print(n, 'egyezés')
