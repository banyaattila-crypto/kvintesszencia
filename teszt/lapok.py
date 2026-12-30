"""Minden kész lap ellenőrzése: kifér-e, mennyire kicsinyül, van-e hibás vagy nyers képlet, mobilon túlcsordul-e.

Használat:  python3 teszt/lapok.py [kötet …]     pl.  python3 teszt/lapok.py strogatz
Kilépési kód: 0, ha nincs hiba.
"""
import sys
from kt import ARGS, kotetek, lap, sync_playwright

MERETEK = ((1440, 860), (1536, 695), (1920, 1080))
FIGYELMEZTET = .70   # ennél jobban kicsinyülő lapot érdemes rövidíteni
# A lap alja és a szöveg közti valódi távolságot mérjük. A scrollHeight kicsinyített lapon 3-5 képponttal
# többet mutathat akkor is, ha semmi sem lóg ki, ezért arra nem építünk.
MERES = r"""[...document.querySelectorAll('#pgLeft>.pg,#pgRight>.pg')].map(p=>{const f=p.querySelector('.folio'),hatar=f?f.getBoundingClientRect().top:p.getBoundingClientRect().bottom;let alja=0;for(const e of p.children)if(e!==f)alja=Math.max(alja,e.getBoundingClientRect().bottom);return{nev:p.dataset.name||'üres',folio:f?.innerText||'',nagyitas:+(p.style.zoom||1),hely:Math.round(hatar-alja),katex:[...p.querySelectorAll('.katex-error,.katex-html *')].filter(e=>e.className==='katex-error'||e.style.color==='rgb(204, 0, 0)').length,nyers:/\$/.test(p.innerText)}})"""
# A KaTeX az elrontott képletet .katex-error osztállyal, az ismeretlen parancsot csak a színével (#cc0000) jelöli.
# mobilon a saját dobozában görgethető képlet nem hiba, csak jelezzük
MOBIL = r"""(()=>{const t=[...document.querySelectorAll('.pg p,.pg li,.pg .formula')].filter(e=>e.offsetParent&&e.scrollWidth>e.clientWidth+2),g=e=>['auto','scroll'].includes(getComputedStyle(e).overflowX),n=e=>e.closest('.pg').dataset.name;return{szeles:document.querySelector('#olvaso').scrollWidth,kilog:t.filter(e=>!g(e)).map(n),gorgetheto:t.filter(g).map(n)}})()"""

hiba = 0
with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)
    g = lap(b, gl=False)
    mind = kotetek(g)
    g.close()
    for k in (sys.argv[1:] or mind):
        n = mind[k]
        for w, h in MERETEK:
            js = []
            g = lap(b, w, h, gl=False, hibak=js)
            kicsi = []
            for i in range(1, n + 1):
                g.goto(f'http://k.test/?{w}-{i}#{k}-{i}')
                g.wait_for_function('window.KV&&KV.allapot().kotet', timeout=8000)
                g.wait_for_timeout(350)
                for x in g.evaluate(MERES):
                    if x['hely'] < 0 or x['katex'] or x['nyers']:
                        hiba += 1
                        print('  HIBA', x)
                    if x['nagyitas'] < FIGYELMEZTET:
                        kicsi.append((x['folio'], x['nev'][:30], round(x['nagyitas'], 2)))
            hiba += len(js)
            print(f'{k} {w}×{h}: {n} terjedelem, JS-hiba: {len(js)}, túl kicsi: {kicsi or "nincs"}')
            g.close()
        g = lap(b, 390, 844, gl=False)
        rossz, gorget = [], []
        for i in range(1, n + 1):
            g.goto(f'http://k.test/?m{i}#{k}-{i}')
            g.wait_for_timeout(450)
            m = g.evaluate(MOBIL)
            gorget += m['gorgetheto']
            if m['szeles'] > 390 or m['kilog']:
                rossz.append((i, m['szeles'], m['kilog']))
        hiba += len(rossz)
        print(f'{k} mobil 390×844: {rossz or "rendben"}; oldalra görgethető képlet: {gorget or "nincs"}')
        g.close()
    b.close()
print('Összesen', hiba, 'hiba')
sys.exit(bool(hiba))
