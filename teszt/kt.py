"""Közös segédek a böngészős tesztekhez.

A lapot nem webszerver adja: a kéréseket a Playwright a repó fájljaiból szolgálja ki
(http://k.test/), a KaTeX és a betűk a teszt/node_modules mappából jönnek, így hálózat sem kell.
"""
import glob, mimetypes, os, re
from pathlib import Path
from playwright.sync_api import sync_playwright

TESZT = Path(__file__).resolve().parent
GYOKER = TESZT.parent
NM = TESZT / 'node_modules'
KEPEK = TESZT / 'kepek'
BETUK = {'Cinzel': 'cinzel', 'EB Garamond': 'eb-garamond', 'JetBrains Mono': 'jetbrains-mono', 'Libre Caslon Display': 'libre-caslon-display'}
# szoftveres WebGL, hogy videokártya nélkül is fusson
ARGS = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']


def _betucss():
    ki = ''
    for csalad, mappa in BETUK.items():
        for f in glob.glob(str(NM / '@fontsource' / mappa / 'files' / f'{mappa}-latin*-*.woff2')):
            m = re.search(r'-(latin(?:-ext)?)-(\d+)-(normal|italic)', f)
            if not m or m[2] not in ('400', '500', '600'):
                continue
            tart = 'U+0100-02AF,U+1E00-1EFF' if m[1] == 'latin-ext' else 'U+0000-00FF,U+2000-206F,U+2190-2193,U+2212'
            ki += (f"@font-face{{font-family:'{csalad}';font-weight:{m[2]};font-style:{m[3]};"
                   f"src:url(http://f.test/{mappa}/{os.path.basename(f)}) format('woff2');unicode-range:{tart}}}")
    return ki


_BC = None


def _kiszolgal(ut):
    global _BC
    u = ut.request.url.split('#')[0].split('?')[0]
    fej = {'access-control-allow-origin': '*'}
    if 'fonts.googleapis' in u:
        _BC = _BC or _betucss()
        return ut.fulfill(body=_BC, content_type='text/css', headers=fej)
    if 'f.test/' in u:
        p = NM / '@fontsource' / u.split('f.test/')[1].replace('/', '/files/', 1)
    elif 'k.test' in u:
        p = GYOKER / (u.split('k.test/')[1] or 'index.html')
    elif 'katex@' in u:
        p = NM / 'katex' / 'dist' / u.split('/dist/')[1]
    else:
        return ut.abort()
    if p.is_file():
        return ut.fulfill(path=str(p), content_type=mimetypes.guess_type(str(p))[0] or 'font/woff2', headers=fej)
    print('404', u)
    ut.fulfill(status=404, body='')


def lap(b, w=1440, h=860, gl=True, hibak=None):
    """Új böngészőlap. gl=False kikapcsolja a főoldal porfelhőjét, ettől a könyvlapok tesztje gyors."""
    g = b.new_page(viewport={'width': w, 'height': h})
    g.on('pageerror', lambda e: (hibak.append(str(e)) if hibak is not None else None, print('HIBA', e)))
    g.route('**/*', _kiszolgal)
    if not gl:
        g.add_init_script("const o=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t==='webgl2'?null:o.call(this,t,...a)}")
    return g


def kotetek(g):
    """A kész kötetek: {azonosító: terjedelmek száma}."""
    g.goto('http://k.test/')
    g.wait_for_timeout(800)
    ids = g.evaluate("KONYVEK.filter(k=>k.kesz).map(k=>k.id)")
    ki = {}
    for i in ids:
        g.goto(f'http://k.test/?{i}#{i}')
        g.wait_for_timeout(1800)
        ki[i] = g.evaluate('KV.allapot().osszes')
    return ki
