"""Üzenet a zajban (MacKay-kötet), 3. fejezet (47–66. lap): minden számított érték független ellenőrzése."""
import math
import numpy as np

n = 0


def egyezik(nev, kapott, vart, tur=5e-4):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, kapott if isinstance(kapott, bool) else np.round(kapott, 6).tolist())


def H(probs):
    return sum(-p * math.log2(p) for p in probs if p > 0)


def H2(p):
    return H([p, 1 - p])


# 50. lap 1. fel: 2x2 együttes eloszlás P = [[0.4, 0.1], [0.1, 0.4]]
P22 = np.array([[0.4, 0.1], [0.1, 0.4]])
Hx = H(P22.sum(axis=1))
Hy = H(P22.sum(axis=0))
Hxy = H(P22.ravel())
Hy_x = Hxy - Hx
Ixy = Hx + Hy - Hxy
egyezik('50. lap 1. fel. Hx, Hy, Hxy, Hy|x, I', [Hx, Hy, Hxy, Hy_x, Ixy], [1.0, 1.0, 1.72193, 0.72193, 0.27807], 5e-4)

# 50. lap 2. fel & 52. lap: Z-csatorna (1->0 f valószínűséggel, 0->0 biztosan)
def z_I(p1, f):
    py1 = p1 * (1 - f)
    return H2(py1) - p1 * H2(f)

egyezik('50. lap 2. fel. Z(f=0.5, p1=0.5) I', z_I(0.5, 0.5), H2(0.25) - 0.5, 1e-6)
egyezik('50. lap 2. fel. Z(f=0.5, p1=0.5) érték', z_I(0.5, 0.5), 0.31128, 5e-4)
# Optimális bemenet Z-csatornára: py1* = 1 / (1 + 2^(H2(f)/(1-f))), p1* = py1* / (1-f)
# f = 0.5 -> H2(0.5)/(0.5) = 2 -> py1* = 1/(1+4) = 0.2 -> p1* = 0.4 -> C = log2(5/4)
p1_z_opt = (1 / (1 + 2 ** (H2(0.5) / 0.5))) / 0.5
egyezik('52. lap Z(f=0.5) opt p1*, C', [p1_z_opt, z_I(p1_z_opt, 0.5), math.log2(5 / 4)], [0.4, 0.32193, 0.32193], 5e-4)

# 52–53. lap: BSC, BEC, zajos írógép (26 betű)
egyezik('52. lap BSC(0.1), BEC(0.1)', [1 - H2(0.1), 1 - 0.1], [0.53100, 0.9], 5e-4)
egyezik('53. lap 1. fel. BEC(f=0.25, p1=0.5)', 0.75 * H2(0.5), 0.75)
egyezik('53. lap 2. fel. zajos írógép 26 betű C = log2(13)', [math.log2(26) - 1, math.log2(13)], [3.70044, 3.70044], 5e-4)

# 56. lap: 10. fejezet feladatok (N=1000 BSC f=0.1, és forrás-csatorna elválasztás f=0.15)
egyezik('56. lap 1. fel. N=1000 BSC(0.1) zajfelhő, kódszó kitevő', [1000 * H2(0.1), 1000 * (1 - H2(0.1))], [468.996, 531.004], 5e-3)
egyezik('56. lap 2. fel. BSC C(0.15)', 1 - H2(0.15), 0.39016, 5e-4)

# 57–60. lap: Gauss-csatorna, Shannon-Hartley, Eb/N0 határ
# 57. lap: Bayes-becslés v=4, sig2=1 -> x_hat = 0.8 * y
egyezik('57. lap Bayes-szorzó v=4, sig2=1', 4 / (4 + 1), 0.8)
# 58–60. lap: C = 0.5*log2(1 + SNR)
egyezik('60. lap 1. fel. SNR=15 -> C=2 bit/használat', 0.5 * math.log2(1 + 15), 2.0)
egyezik('60. lap 1. fel. W=20 MHz, SNR=10 dB (10x)', 20 * math.log2(1 + 10), 69.1886, 5e-3)
# 59–60. lap: Eb/N0 >= ln(2) -> -1.5917 dB; eta = C/W = 1 bit/s/Hz -> Eb/N0 >= (2^1 - 1)/1 = 1 (0 dB)
egyezik('59. lap Shannon-határ Eb/N0 (ln2, dB)', [math.log(2), 10 * math.log10(math.log(2))], [0.69315, -1.59175], 5e-4)
egyezik('60. lap 2. fel. eta=1 -> Eb/N0=1 (0 dB)', [2 ** 1 - 1, 10 * math.log10(2 ** 1 - 1)], [1.0, 0.0], 5e-4)
egyezik('60. lap 2. fel. eta=4 -> Eb/N0=3.75 (5.74 dB)', [(2 ** 4 - 1) / 4, 10 * math.log10((2 ** 4 - 1) / 4)], [3.75, 5.7403], 5e-4)

# 62. lap: összekötő feladat (H=0.5 bit/jel; BSC f=0.1, BEC f=0.4, Gauss SNR=3)
egyezik('62. lap összekötő C_BSC(0.1), C_BEC(0.4), C_Gauss(SNR=3)',
        [1 - H2(0.1), 1 - 0.4, 0.5 * math.log2(1 + 3)],
        [0.53100, 0.60, 1.0], 5e-4)
egyezik('62. lap összekötő Gauss max SNR=3 tartalék (2x)', 1.0 / 0.5, 2.0)

print(n, 'egyezés')
