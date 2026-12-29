# Kvintesszencia — Papír & Sárkány

Interaktív könyv-weboldal. Egyetlen könyv, egyetlen webcím: *A tér nyelve* (Gilbert Strang).
A dizájn a 3. minta (Papír & Sárkány) alapján készült.
A minták: https://banyaattila-crypto.github.io/konyvek-mintak/

## Mi van benne most (v0.3.1)

- `index.html` — minden egy helyen: animált borító (sárkány, parázs, pecsét), kattintásra kinyílik, majd jön a lapozható könyv.
- *A tér nyelve* (Gilbert Strang):
  - címoldal + „A könyvről”,
  - 1. fejezet: *A mátrix mint mozgás* — hét oldal magyarázat (vektorok, a mátrix két oszlopa, determináns, előjel és nulla, öt alapmozgás, sorrend és szorzás, összefoglaló), kísérlet-útmutató és kísérlet.
  - Minden fejezetoldalon és a fejezetnyitón ábra mutatja a fogalmat (vektorok, oszlopok, terület, tükrözés, sorrend).
- A lapok egy képernyőre méretezve, nagy betűvel.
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

v0.3.1 — ábrák és szövegjavítás az 1. fejezetben.
