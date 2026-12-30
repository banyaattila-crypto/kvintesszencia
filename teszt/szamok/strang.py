"""A tér nyelve (Strang-kötet): minden kidolgozott példa és kísérleti gomb újraszámolva. Eltérésnél hibával áll le."""
import numpy as np
from math import sqrt, log

A = np.array
n = 0


def egyezik(nev, kapott, vart, tur=6e-3):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, np.round(kapott, 4).tolist())


# 1. fejezet
M = A([[2, 1], [0, 1]])
egyezik('5. lap A·(1,1)', M @ [1, 1], [3, 1]); egyezik('6. lap det', np.linalg.det(M), 2)
egyezik('7. lap vetítés', A([[1, 0], [0, 0]]) @ A([[1, 1], [2, -1]]), [[1, 1], [0, 0]])
egyezik('7. lap inverz', np.linalg.inv(M), A([[1, -1], [0, 2]]) / 2)
for nev, m, d in (('nyújtás', [[2, 0], [0, 1]], 2), ('forgatás', [[0, -1], [1, 0]], 1), ('nyírás', [[1, 1], [0, 1]], 1), ('tükrözés', [[1, 0], [0, -1]], -1), ('vetítés', [[1, 0], [0, 0]], 0)):
    egyezik('8. lap ' + nev, np.linalg.det(m), d)
B, T = A([[1, 1], [0, 1]]), A([[1, 0], [0, -1]])
egyezik('9. lap előbb nyírás', T @ B @ [0, 1], [1, -1]); egyezik('9. lap előbb tükrözés', B @ T @ [0, 1], [-1, -1])
egyezik('9. lap TB', T @ B, [[1, 1], [0, -1]]); egyezik('9. lap BT', B @ T, [[1, -1], [0, -1]])
egyezik('11. lap det', [1.8 * .7, 1.8 ** 2, .87 ** 2 + .25], [1.26, 3.24, 1.007])
# 2. fejezet
S = A([[2, 1], [1, 2]])
egyezik('14. lap', S @ A([[1, 1, 1], [1, -1, 0]]), [[3, 1, 2], [3, -1, 1]])
C = A([[3, 1], [2, 4]])
egyezik('15. lap gyökök', sorted(np.linalg.eigvals(C)), [2, 5]); egyezik('15. lap sajátvektorok', C @ A([[1, 1], [2, -1]]), [[5, 2], [10, -2]])
egyezik('16. lap nyírás', np.linalg.eigvals(B), [1, 1]); egyezik('16. lap forgatás', sorted(np.linalg.eigvals([[0, -1], [1, 0]]).imag), [-1, 1])
v = A([1, 0]); L = []
for _ in range(8): v = S @ v; L.append(v)
egyezik('17. lap lépések', L[:3], [[2, 1], [5, 4], [14, 13]]); egyezik('17. lap arány 8 lépés után', L[7][0] / L[7][1], 1.0003, 1e-4)
F = A([[1, 1], [1, 0]]); f = (1 + sqrt(5)) / 2
egyezik('18. lap A^k', [np.linalg.matrix_power(F, k) @ [1, 0] for k in (1, 2, 3, 4, 8)], [[1, 1], [2, 1], [3, 2], [5, 3], [34, 21]])
egyezik('18. lap φ', sorted(np.linalg.eigvals(F)), [1 - f, f]); egyezik('18. lap arányok', [13 / 8, 21 / 13, 34 / 21], [1.625, 1.615, 1.619], 6e-4)
K = A([[.9, .2], [.1, .8]]); P = lambda k: np.linalg.matrix_power(K, k) @ [1, 0]
egyezik('19. lap sajátértékek', sorted(np.linalg.eigvals(K)), [.7, 1]); egyezik('19. lap 1 és 10 év', [P(1), P(10)], [[.9, .1], [.68, .32]]); egyezik('19. lap egyensúly', P(200), [2 / 3, 1 / 3])
print('       19. lap felezési idő', log(.5) / log(.7), 'év'); egyezik('20. lap kérdés', np.linalg.matrix_power(A([[.8, .2], [.2, .8]]), 99) @ [1, 0], [.5, .5])
# 3. fejezet
D = A([[2, 4], [1, 2]])
egyezik('26. lap nulla tér', D @ [-2, 1], [0, 0]); egyezik('27. lap rang', np.linalg.matrix_rank(D), 1)
egyezik('25. lap b=(2,1)', D @ [1, 0], [2, 1]); assert np.linalg.matrix_rank(np.c_[D, [1, 1]]) == 2
egyezik('28. lap', np.linalg.det([[2, 1], [1, 2]]), 3); egyezik('29. lap', [D @ [0, 1], D @ [2, 0], D @ [-2, 2]], [[4, 2]] * 3)
# 4. fejezet
a, b = A([3, 1]), A([2, 4]); egyezik('34. lap szög', np.degrees(np.arccos(a @ b / sqrt((a @ a) * (b @ b)))), 45)
b = A([4, 8]); p = (b @ a) / (a @ a) * a; egyezik('35. lap p, r', [p, b - p], [[6, 2], [-2, 6]]); egyezik('35. lap r·a', (b - p) @ a, 0)
Q = np.outer(a, a) / (a @ a); egyezik('36. lap P', Q, A([[9, 3], [3, 1]]) / 10); egyezik('36. lap P²=P', Q @ Q, Q); egyezik('36. lap Pb', [Q @ b, Q @ p], [p, p])
X, y = np.c_[np.ones(4), range(4)], A([1, 3, 4, 4]); c = np.linalg.solve(X.T @ X, X.T @ y)
egyezik('37. lap normálegyenlet', np.c_[X.T @ X, X.T @ y], [[4, 6, 12], [6, 14, 23]]); egyezik('37. lap C, D', c, [1.5, 1]); egyezik('37. lap hibák', y - X @ c, [-.5, .5, .5, -.5])
egyezik('37. lap hiba ⟂ oszlopok', X.T @ (y - X @ c), [0, 0]); print('       37. lap négyzetösszeg', ((y - X @ c) ** 2).sum())
egyezik('38. lap QR', np.abs(np.linalg.qr(np.c_[a, b])[0]), A([[3, 1], [1, 3]]) / sqrt(10)); egyezik('38. lap R', np.abs(np.linalg.qr(np.c_[a, b])[1]), [[sqrt(10), 2 * sqrt(10)], [0, 2 * sqrt(10)]])
G = A([[3, -4], [4, 3]]) / 5; egyezik('39. lap', [G @ [5, 10], [np.hypot(5, 10) ** 2, 125]], [[-5, 10], [125, 125]]); egyezik('39. lap QᵀQ', G.T @ G, np.eye(2))
egyezik('40. lap (2,1)·(1,−2)', A([2, 1]) @ [1, -2], 0)
for nev, t, b in (('általános', 20, (2, 2)), ('merőleges', 45, (1, -1)), ('párhuzamos', 30, (2, 1)), ('45°', 45, (2, 2))):
    u = A([np.cos(np.radians(t)), np.sin(np.radians(t))]); q = A(b) @ u; print('       41. lap', nev, 'b·u', round(q, 2), '|r|', round(np.hypot(*(A(b) - q * u)), 2))
print(n, 'egyezés')
