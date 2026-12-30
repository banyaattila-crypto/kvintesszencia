"""Képernyőképek szemrevételezéshez a teszt/kepek mappába.

Használat:  python3 teszt/kepek.py strogatz 69 76          (terjedelmek, tól–ig)
            python3 teszt/kepek.py strogatz 69 76 1536 695 (más ablakméret)
"""
import sys
from kt import ARGS, KEPEK, lap, sync_playwright

if len(sys.argv) < 4:
    sys.exit(__doc__)
k, a, z = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
w, h = (int(x) for x in sys.argv[4:6]) if len(sys.argv) > 5 else (1440, 860)
KEPEK.mkdir(exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)
    g = lap(b, w, h, gl=False)
    for i in range(a, z + 1):
        g.goto(f'http://k.test/?{i}#{k}-{i}')
        g.wait_for_timeout(1500)
        ki = KEPEK / f'{k}-{i:02d}-{w}.png'
        g.screenshot(path=str(ki))
        print(ki)
    b.close()
