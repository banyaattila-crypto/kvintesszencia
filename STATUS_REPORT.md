# Státuszjelentés — Kvintesszencia / A tér nyelve

**Dátum:** 2026-12-29
**Verzió:** v0.6.0
**Élő cím:** https://banyaattila-crypto.github.io/kvintesszencia/
**Utolsó commit:** (pusholás alatt)

## Áttekintés

Az *A tér nyelve* (Gilbert Strang: Introduction to Linear Algebra, 6. kiadás) interaktív könyv-weboldal (Papír & Sárkány). Egyetlen oldalú, teljes oldalként nyíló könyv lapozóval, 3 fejezettel, ábrákkal és interaktív kísérletekkel. Minden matematikai kifejezés KaTeX-szel renderelődik.

## Verziótörténet (releváns)

- v0.4.2 — teljes oldalú nyitott könyv (commit `304f0e1`, pusholva)
- v0.5.0 — 3. fejezet: *A négy altér* (10 oldal, folio 23–32, új kísérlet `strang-c`) (commit `94f1274`, pusholva)
- v0.5.1 — KaTeX minden matematikai kifejezéshez (commit `936b5e6`, pusholva)
- v0.6.0 — 4. fejezet: *Az ortogonalitás* (10 oldal, folio 33–42, új kísérlet `strang-d`)

## Struktúra

- `index.html` — 42 lap / 21 terjedelem, fejezetnyitók, ábrák (SVG), összefoglalók, kísérlet-útmutatók és demo-oldalak
- `assets/kv.js` — fejléc, óra, borító, lapozó, vászon-segédek, demo-nyilvántartás, KaTeX renderelés
- `assets/demo-01.js` — `strang-a`, `strang-b`, `strang-c` kísérletek (canvas)
- `assets/kv.css` — stílusok
- `README.md`, `CHANGELOG.md`, `STATUS_REPORT.md`

## Fejezetek

1. *A mátrix mint mozgás* — 10 oldal + kísérlet (`strang-a`)
2. *A sajátvektorok* — 10 oldal + kísérlet (`strang-b`)
3. *A négy altér* — 10 oldal + kísérlet (`strang-c`)
4. *Az ortogonalitás* — 10 oldal + kísérlet (`strang-d`)

## Interaktív kísérletek

- `strang-a`: mátrix mint mozgás
- `strang-b`: hatványok / sajátvektorok
- `strang-c`: két egymás melletti sík (bemenet: nulla tér + sortér; kimenet: oszlopok tere + b nyíl), 6 csúszka (a, b, c, d, b₁, b₂), 4 előre beállítás (Teljes rang, Összenyomott, Tükrözés, Nulla)
- `strang-d`: vetítés egy egyenesre: θ csúszka (egyenes iránya) és b₁, b₂; 4 előre beállítás (Általános, Merőleges, Párhuzamos, 45°); mutatja b·u, |p|, |r|

## KaTeX integráció (v0.5.1)

- KaTeX + auto-render CDN a `<head>`-ben
- `renderMathInElement` hívás az `initBook()`-ban és a `render()`-ben
- Az `index.html` szöveges részeinek matematikai kifejezései `$...$` határolókba kerültek (unicode → LaTeX fordítással)
- SVG-feliratok és HTML-attribútumok érintetlenek (canvas/vászon szöveg)
- 3 szintaktikai hiba kézzel javítva: `A⁻¹`, `Fₖ₊₁`, halmazjelölés `{ x : A·x = 0 }`

## Ellenőrzés

- **1440×900:** mind a 42 lap `over:false`, nincs konzolhiba
- **1280×720:** 3. fejezet lapjai `over:false` (1.1/1.3 előre ismert túlcsordulás elfogadott)
- **Mobil (390×844):** nincs hiba (`bad:[]`), nincs vízszintes túlcsordulás (4. fejezet is ellenőrizve)
- **KaTeX:** 0 `.katex-error` az összes lap átnézésekor
- **Élő oldal:** betölt, konzolhiba nélkül, KaTeX renderel

## Ismert korlátok

- A mobil nézetben a demo canvas alacsonyabb (300 px), belső görgetés elfogadott
- A kísérlet-oldalakon `free: 0` (canvas kitölti a rendelkezésre álló helyet) — ez szándékos
- GitHub Pages CDN ~40–55 mp késik; cache-bust (`?v=<commit>`) szükséges friss ellenőrzéshez

## Következő lehetséges lépések

- 5. fejezet hozzáadása (ha a könyv bővül)
- KaTeX finomhangolás (pl. `\operatorname` a `det`/`rang` jelölésekre)
- Akadálymentesség (aria-label frissítése a KaTeX-renderelt szövegekhez)
