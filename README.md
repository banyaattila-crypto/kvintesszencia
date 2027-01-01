# Kvintesszencia

Interaktív könyvsorozat: hét matematikai és fizikai alapkönyv magyar nyelvű, lapozható feldolgozása. Statikus oldal, build lépés nélkül.

Arculat, felépítés, szabályok, munkamenet: [PROJEKT.md](PROJEKT.md). Pillanatnyi állás: [STATUS_REPORT.md](STATUS_REPORT.md). Kódoló ágensnek: [AGENTS.md](AGENTS.md).

| Kötet | Forrás | Alak | Állapot |
|---|---|---|---|
| I. A rend ára | Schroeder: Thermal Physics | szétterjedő por | 3 fejezet, 102 lap |
| II. A tér nyelve | Strang: Linear Algebra | összeadódó körök | 4 fejezet, 112 lap |
| III. Üzenet a zajban | MacKay: Information Theory | utak A és B között | 7 fejezet, 146 lap, kész |
| IV. A hajló tér | do Carmo: Differential Geometry | hajló felület | 5 fejezet, 120 lap, kész |
| V. A káosz rendje | Strogatz: Nonlinear Dynamics | Lorenz-attraktor | 12 fejezet, 220 lap, kész |
| VI. A szimmetria arca | Carter: Visual Group Theory | forgó gyűrűk | címlap és témák |
| VII. A kristály belseje | Kittel: Solid State Physics | elektronpálya | 6 fejezet, 146 lap |

## Fájlok

```
index.html           főoldal, borító és olvasó váza
assets/konyvek.js    a hét kötet adatai, átjárók, borítórajzok
assets/ter.js        porfelhő (WebGL2)
assets/sarkany.js    a sárkány leírása (SVG és részecskék)
assets/kv.js         könyvnyitás, lapozó, útvonalak, kísérletek alapja
assets/fo.css        főoldal (sötét)
assets/kv.css        borító és olvasó (papír)
assets/demo-01.js         a Strang-kötet kísérletei
assets/demo-schroeder-*.js  a Schroeder-kötet kísérletei, fejezetenként
assets/demo-mackay-*.js     a MacKay-kötet kísérletei, fejezetenként
assets/demo-docarmo-*.js    a do Carmo-kötet kísérletei, fejezetenként
assets/demo-kittel-*.js     a Kittel-kötet kísérletei, fejezetenként
assets/abra.js            közös segédek a számolt ábrákhoz
assets/demo-strogatz*.js  a Strogatz-kötet kísérletei, fejezetenként
konyvek/schroeder*.js     a Schroeder-kötet lapjai fejezetenként
konyvek/strang*.js        a Strang-kötet lapjai fejezetenként
konyvek/mackay*.js        a MacKay-kötet lapjai fejezetenként
konyvek/docarmo*.js       a do Carmo-kötet lapjai fejezetenként
konyvek/kittel*.js        a Kittel-kötet lapjai fejezetenként
konyvek/strogatz*.js a Strogatz-kötet lapjai fejezetenként, az ábrákat betöltéskor számolja
teszt/               lapellenőrzés, kísérletek próbája, független számítások (a weboldalhoz nem kell)
```

## Új kötet lapjai

1. `konyvek/<id>.js`: `KV.lapok("<id>", String.raw`…`, fejezetszám)`, benne `<section class="pg chap" data-name="…">` lapok. Képlet: `$…$` vagy `$$…$$`.
2. `assets/konyvek.js`: a kötethez `kesz: [["Fejezetcím", kezdő terjedelem], …]` és `lapszam`. Ha a `tema` is ott van, a hátralévő fejezetek „készülő” listaként látszanak.
3. `assets/kv.js`: a `SZKRIPT` táblába a betöltendő fájlok.
4. Kísérlet: `KV.reg("nev", gyoker => …)`, a lapon `data-demo="nev"`. Rajzolás előtt `KV.fit(canvas)`, a fényudvar magától rákerül.

## Forráshasználat

A könyvekből nem veszünk át szöveget: sem szó szerint, sem mondatonként fordítva. A gondolatmenetet saját szavakkal, saját példákkal és saját ábrákkal mondjuk el. A szerzőt és a művet a kötet feltünteti.

## Futtatás

Elég megnyitni az `index.html` fájlt. A KaTeX és a betűtípusok CDN-ről jönnek.
