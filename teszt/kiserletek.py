"""Minden kísérlet füstpróbája: elindul, rajzol, a gombjai és csúszkái hiba nélkül működnek, a kijelzője nem üres.

A tartalmi helyességet nem ez igazolja, hanem a szamok/ programjai és a kézi összevetés.
Használat:  python3 teszt/kiserletek.py [kötet …]
"""
import sys
from kt import ARGS, kotetek, lap, sync_playwright

RAJZOL = """e=>{const c=e.querySelector('canvas');if(!c||!c.width)return false;const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;return n>200}"""
CSUSZKA = """e=>{for(const q of e.querySelectorAll('input[type=range]')){const r=q.value;for(const v of[q.min,q.max,r]){q.value=v;q.dispatchEvent(new Event('input',{bubbles:true}))}}}"""
hiba = 0
with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)
    g = lap(b, gl=False)
    mind = kotetek(g)
    g.close()
    for k in (sys.argv[1:] or mind):
        js = []
        g = lap(b, gl=False, hibak=js)
        for i in range(1, mind[k] + 1):
            g.goto(f'http://k.test/?k{i}#{k}-{i}')
            g.wait_for_timeout(500)
            for nev in g.evaluate("[...document.querySelectorAll('#book [data-demo]')].map(e=>e.dataset.demo)"):
                elotte = len(js)
                e = g.locator(f'#book [data-demo="{nev}"]').first
                g.wait_for_timeout(900)
                rajz = e.evaluate(RAJZOL)
                gombok = e.locator('button:not([disabled])')
                n = gombok.count()
                for j in range(n):
                    if gombok.nth(j).is_enabled():
                        gombok.nth(j).click()
                        g.wait_for_timeout(120)
                e.evaluate(CSUSZKA)
                g.wait_for_timeout(500)
                ro = e.locator('.readout')
                szoveg = ro.first.inner_text().strip() if ro.count() else ''
                jo = rajz and len(js) == elotte and (not ro.count() or (szoveg and 'NaN' not in szoveg and 'undefined' not in szoveg))
                hiba += not jo
                print('rendben' if jo else 'HIBA   ', k, i, nev, f'{n} gomb', '|', szoveg.replace('\n', ' ')[:90])
        g.close()
    b.close()
print('Összesen', hiba, 'hiba')
sys.exit(bool(hiba))
