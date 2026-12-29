# Kvintesszencia — Papír & Sárkány

Interaktív könyv-weboldal öt könyvből. A dizájn a 3. minta (Papír & Sárkány) alapján készül.
A minták: https://banyaattila-crypto.github.io/konyvek-mintak/

## Mi van benne most (v0.2.1)

- `index.html` — animált borító (sárkány, parázs, pecsét), majd a könyvtár: öt kötet kártyája.
- `book-01.html` — 01. kötet, *A tér nyelve* (Gilbert Strang):
  - címoldal + „A könyvről”,
  - 1. fejezet: *A mátrix mint mozgás* — hét oldal magyarázat (vektorok, a mátrix két oszlopa, determináns, előjel és nulla, öt alapmozgás, sorrend és szorzás, összefoglaló), kísérlet-útmutató és kísérlet.
- A többi kötet és fejezet „Hamarosan” jelzéssel szerepel — fejezetenként készül.

## Fájlok

```
index.html            főoldal (borító + könyvtár)
book-0X.html          könyvoldalak (lapozható könyv, 2 lap egy terjedelem)
assets/kv.css         közös stílus
assets/kv.js          fejléc, óra, borító, lapozó, vászon-segédek
assets/demo-0X.js     az adott kötet kísérletei
```

## Helyi megnyitás

Elég megnyitni az `index.html`-t böngészőben. Webszerverrel:

```
python3 -m http.server 8080
```

## Verzió

v0.2.1 — Papír & Sárkány alap + 01. kötet 1. fejezete részletes magyarázattal.
