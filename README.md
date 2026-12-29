# Kvintesszencia — Papír & Sárkány

Interaktív könyv-weboldal. Egyetlen könyv, egyetlen webcím: *A tér nyelve* (Gilbert Strang).
A dizájn a 3. minta (Papír & Sárkány) alapján készült.
A minták: https://banyaattila-crypto.github.io/konyvek-mintak/

## Mi van benne most (v0.6.0)

- `index.html` — minden egy helyen: animált borító (sárkány, parázs, pecsét), kattintásra kinyílik, majd a lapozható könyv teljes oldalként jelenik meg: a két lap kitölti az egész ablakot, a fejléc, a lapozó sáv és a lábléc a lapok fölött lebeg.
- *A tér nyelve* (Gilbert Strang):
  - címoldal + „A könyvről”,
  - 1. fejezet: *A mátrix mint mozgás* — hét oldal magyarázat (vektorok, a mátrix két oszlopa, determináns, előjel és nulla, öt alapmozgás, sorrend és szorzás, összefoglaló), kísérlet-útmutató és kísérlet.
  - 2. fejezet: *A sajátvektorok* — tíz oldal (fejezetnyitó, sajátvektor és sajátérték, számolás, három eset, hatványok és domináns irány, Fibonacci és aranymetszés, Markov-lánc, összefoglaló), kísérlet-útmutató és a *Hatványok* kísérlet.
  - 3. fejezet: *A négy altér* — tíz oldal (fejezetnyitó, altér, oszlopok tere, nulla tér, rang, bázis és dimenzió, teljes megoldás, összefoglaló), kísérlet-útmutató és a *Négy altér* kísérlet.
  - 4. fejezet: *Az ortogonalitás* — tíz oldal (fejezetnyitó, skalárszorzat és merőlegesség, vetítés egyenesre, vetítés alterekre, legkisebb négyzetek, Gram–Schmidt, ortogonális mátrixok, összefoglaló), kísérlet-útmutató és az *Ortogonalitás* kísérlet.
  - Minden fejezetoldalon és a fejezetnyitón részletes ábra mutatja a fogalmat (vektorok, oszlopok, terület, tükrözés, sorrend, megmaradó irányok, lépések útja, spirál). Az ábrák rácson, tengelyeken és feliratokon állnak, a hátterük világos lap.
- A lapok egy képernyőre méretezve, nagy betűvel. A szöveg és az ábrák feliratai sötétbarnák, jó kontraszttal olvashatók.
- `book-01.html` már csak átirányít az `index.html`-re (régi link miatt).

## Fájlok

```
index.html            borító + könyv (lapozható, 2 lap egy terjedelem)
book-01.html          átirányítás az index.html-re
assets/kv.css         stílus
assets/kv.js          fejléc, óra, borító, lapozó, vászon-segédek
assets/demo-01.js     a könyv kísérletei
```

## Helyi megnyitás

Elég megnyitni az `index.html`-t böngészőben. Webszerverrel:

```
python3 -m http.server 8080
```

## Verzió

v0.6.0 — 4. fejezet: Az ortogonalitás (skalárszorzat, vetítés egyenesre és alterekre, legkisebb négyzetek, Gram–Schmidt, ortogonális mátrixok) ábrákkal, útmutatóval és új kísérlettel (strang-d).
