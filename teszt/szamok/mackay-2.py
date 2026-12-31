"""Üzenet a zajban (MacKay-kötet), 2. fejezet (27–46. lap): minden számított érték független ellenőrzése."""
import math
import heapq
import numpy as np

n = 0


def egyezik(nev, kapott, vart, tur=5e-4):
    global n
    n += 1
    assert np.allclose(kapott, vart, atol=tur), f'{nev}: {kapott} ≠ {vart}'
    print('rendben', nev, kapott if isinstance(kapott, bool) else np.round(kapott, 6).tolist())


def H(probs):
    return sum(-p * math.log2(p) for p in probs if p > 0)


def huffman_lengths(probs):
    heap = [(p, i, [i]) for i, p in enumerate(probs)]
    heapq.heapify(heap)
    lens = [0] * len(probs)
    while len(heap) > 1:
        p1, i1, l1 = heapq.heappop(heap)
        p2, i2, l2 = heapq.heappop(heap)
        for k in l1 + l2:
            lens[k] += 1
        heapq.heappush(heap, (p1 + p2, min(i1, i2), l1 + l2))
    return lens


# 28, 31. lap: 12 golyó és kétkarú mérleg
egyezik('28. lap log2(24), log2(3), 3*log2(3)', [math.log2(24), math.log2(3), 3 * math.log2(3)], [4.58496, 1.58496, 4.75489], 5e-4)
# 6 vs 6: bal 12/24, jobb 12/24, egyensúly 0 -> H = 1 bit
egyezik('28. lap 6 vs 6 entrópia', H([0.5, 0.5, 0.0]), 1.0)
# 4 vs 4: bal 8/24, jobb 8/24, egyensúly 8/24 -> H = log2(3)
egyezik('28. lap 4 vs 4 entrópia', H([1 / 3, 1 / 3, 1 / 3]), 1.58496, 5e-4)
# 31. lap 1. fel: 3 vs 3: bal 6/24=1/4, jobb 6/24=1/4, egyensúly 12/24=1/2 -> H = 1.5 bit
egyezik('31. lap 1. fel. 3 vs 3 entrópia', H([0.25, 0.25, 0.5]), 1.5)
# 5 vs 5: bal 10/24, jobb 10/24, egyensúly 4/24 -> H = 1.4834 bit
egyezik('31. lap 1. fel. 5 vs 5 entrópia', H([10 / 24, 10 / 24, 4 / 24]), 1.48336, 5e-4)

# 29–31. lap: lényegi bittartalom és tipikus halmaz (N=1000, p1=0.1)
h01 = H([0.1, 0.9])
egyezik('29. lap H2(0.1) és 1000*H2(0.1)', [h01, 1000 * h01], [0.46900, 468.996], 5e-3)
# 31. lap 2. fel: csupa 0 valószínűsége 0.9^1000, tipikus sorozat valószínűsége 2^-469
egyezik('31. lap 2. fel. log10(0.9^1000)', 1000 * math.log10(0.9), -45.7575, 1e-3)
egyezik('31. lap 2. fel. 0.9^1000 mantissza', 0.9 ** 1000 / 1e-46, 1.74787, 1e-3)
egyezik('31. lap 2. fel. log10(2^-469)', -468.996 * math.log10(2), -141.182, 1e-2)

# 32–35. lap: Kraft-egyenlőtlenség, Shannon-kód, Huffman-kód
# 34. lap minta: P = (0.40, 0.25, 0.20, 0.10, 0.05)
P5a = [0.40, 0.25, 0.20, 0.10, 0.05]
l5a = huffman_lengths(P5a)
L5a = sum(p * l for p, l in zip(P5a, l5a))
egyezik('34. lap Huffman P=(0.4,0.25,0.2,0.1,0.05) hosszak', l5a, [1, 2, 3, 4, 4], 0)
egyezik('34. lap H és L', [H(P5a), L5a], [2.04145, 2.10], 5e-4)
egyezik('34. lap Kraft-összeg', sum(2 ** (-l) for l in l5a), 1.0)
egyezik('34. lap H2(0.01)', H([0.01, 0.99]), 0.08079, 5e-4)

# 35. lap 1. fel: P = (0.45, 0.25, 0.15, 0.10, 0.05)
P5b = [0.45, 0.25, 0.15, 0.10, 0.05]
l5b = huffman_lengths(P5b)
L5b = sum(p * l for p, l in zip(P5b, l5b))
egyezik('35. lap 1. fel. Huffman hosszak', l5b, [1, 2, 3, 4, 4], 0)
egyezik('35. lap 1. fel. H és L', [H(P5b), L5b], [1.97724, 2.00], 5e-4)
# Wait! Let's check exact H(P5b): 0.45, 0.25, 0.15, 0.10, 0.05!
# 35. lap 2. fel: blokkosítás p1=0.1 (1-es, 2-es, 3-as blokk)
P_b2 = [0.81, 0.09, 0.09, 0.01]
l_b2 = huffman_lengths(P_b2)
L_b2 = sum(p * l for p, l in zip(P_b2, l_b2)) / 2
P_b3 = [0.9 ** (3 - k) * 0.1 ** k for k in (0, 1, 1, 1, 2, 2, 2, 3)]
l_b3 = huffman_lengths(P_b3)
L_b3 = sum(p * l for p, l in zip(P_b3, l_b3)) / 3
egyezik('35. lap 2. fel. 2-es és 3-as blokk L/bit', [L_b2, L_b3], [0.645, 0.53267], 5e-4)

# 36, 39. lap: aritmetikai kódolás (P(a)=0.7, P(b)=0.3)
# 36. lap: 'aba' -> [0, 0.7) -> [0.49, 0.7) -> [0.49, 0.637), szélesség 0.147
# 39. lap 1. fel: 'aab' -> [0, 0.7) -> [0, 0.49) -> [0.343, 0.49), szélesség 0.147
def arith_interval(seq, pa=0.7):
    lo, hi = 0.0, 1.0
    for ch in seq:
        w = hi - lo
        if ch == 'a':
            hi = lo + w * pa
        else:
            lo = lo + w * pa
    return [lo, hi, hi - lo]

egyezik('36. lap aritmetikai aba', arith_interval('aba', 0.7), [0.49, 0.637, 0.147], 1e-6)
egyezik('39. lap 1. fel. aritmetikai aab', arith_interval('aab', 0.7), [0.343, 0.49, 0.147], 1e-6)
# 0.0110_2 = 6/16 = 0.375 -> [6/16, 7/16) = [0.375, 0.4375) ⊂ [0.343, 0.49)
egyezik('39. lap 1. fel. 0110 [0.375, 0.4375) benne van', 0.343 <= 6 / 16 and 7 / 16 <= 0.49, True, 0)
egyezik('39. lap 1. fel. log2(1/0.147)', -math.log2(0.147), 2.7661, 5e-4)

# 38–39. lap: Elias-gamma kód (n=13 -> '0001101', 7 bit; '00101' -> n=5)
def elias_gamma(k):
    b = bin(k)[2:]
    return '0' * (len(b) - 1) + b

egyezik('39. lap 2. fel. Elias-gamma(13) hossz', len(elias_gamma(13)), 7, 0)
assert elias_gamma(13) == '0001101' and elias_gamma(5) == '00101'

# 41. lap: skatulyaelv (1000 bites fájlok: legalább 1 bittel rövidebbek aránya <= 2^999 / 2^1000 = 1/2, legalább 10 bittel rövidebbek < 1/1024)
egyezik('41. lap skatulyaelv 10 bit megtakarítás korlát', (2 ** 990 - 1) * 1024 < 2 ** 1000, True, 0)

# 42. lap: összekötő feladat P = (0.5, 0.25, 0.15, 0.10)
P_o = [0.5, 0.25, 0.15, 0.10]
l_o = huffman_lengths(P_o)
L_o = sum(p * l for p, l in zip(P_o, l_o))
egyezik('42. lap összekötő Huffman hosszak', l_o, [1, 2, 3, 3], 0)
egyezik('42. lap összekötő H és L', [H(P_o), L_o], [1.74274, 1.75], 5e-4)
egyezik('42. lap összekötő hatásfok H/L', H(P_o) / L_o, 0.99585, 5e-4)
# 'AC' aritmetikai intervalluma: A=[0,0.5), C=[0.75,0.90) -> [0.375, 0.450), szélesség 0.075
egyezik('42. lap összekötő AC intervallum', [0.5 * 0.75, 0.5 * 0.90, 0.5 * 0.15], [0.375, 0.45, 0.075], 1e-6)

print(n, 'egyezés')
