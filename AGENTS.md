# Útmutató kódoló ágensnek

Kvintesszencia: magyar nyelvű interaktív könyvsorozat, statikus weboldal, build nélkül. A `main` ág az éles oldal, nagyjából másfél perccel a feltöltés után mindenki látja.

## Kezdés előtt olvasd el

1. `PROJEKT.md`: lezárt döntések, arculat, fejezetrecept, szövegstílus, munkamenet. Ez kötelező.
2. `STATUS_REPORT.md`: hol tart a munka, mi nyitott, mi nincs ellenőrizve.
3. Lapíráshoz a legutóbbi mély, tanító fejezet (`konyvek/schroeder-2.js`) és a hozzá tartozó kísérlet (`assets/demo-schroeder-2.js`). Minden elméleti blokk alapoktól épüljön fel (levezetés, több számolt ábra, lépésenkénti feladatok; lásd `PROJEKT.md` 6. és 8. pont).

## Tilos

- A `main` ágra írni, feltölteni vagy összefésülni a tulajdonos kifejezett jóváhagyása nélkül. Mindig külön ágon dolgozz.
- Force push, ágak törlése, előzmények átírása.
- Az arculathoz, a kötetcímekhez, a főoldali animációkhoz és a nyitóképhez nyúlni.
- A forráskönyvekből szöveget átvenni, szó szerint vagy mondatonként fordítva. A forráskönyv fájlja nem kerülhet a repóba.
- Jelszót, kulcsot, személyes adatot beírni bárhová. A repó nyilvános.
- Számot, évszámot, szabványadatot vagy hivatkozást kitalálni. Ha nem tudod igazolni, hagyd ki, vagy írd a STATUS_REPORT „Nem ellenőrizve” listájára.
- Tesztet gyengíteni azért, hogy átmenjen.

## Munkamenet

1. `git fetch`, majd új ág a friss `main`-ről.
2. Fejezetnél előbb rövid terv, és várd meg a jóváhagyást.
3. A számokat külön programmal számold ki (`teszt/szamok/`), csak utána írd a lapot.
4. Csak azt módosítsd, amit a feladat kér.
5. Futtasd a teszteket, és nézd át a képernyőképeket szemmel is.
6. Olvasd át a kész szöveget úgy, mintha más írta volna: minden állítás igaz, minden lapszám-hivatkozás jó? A tesztek ezt nem veszik észre.
7. Frissítsd: `CHANGELOG.md`, `STATUS_REPORT.md`, `README.md`, és ha az oldal változott, a `VERZIO` a `kv.js`-ben.
8. Töltsd fel az ágat, írd le, mi készült el és mi nincs ellenőrizve, és kérj jóváhagyást.

## Tesztek

Előkészítés: `teszt/README.md`.

```
python3 teszt/lapok.py [kötet]          # kifér-e minden lap, van-e hibás képlet
python3 teszt/kiserletek.py [kötet]     # működnek-e a kísérletek
python3 teszt/kepek.py strogatz 77 83   # képernyőképek átnézéshez
```

## Gyakori hibák

- Képletben a `<` után álló betűt a böngésző címkének nézi. Írj `\lt`-t.
- Tizedesvessző kell a szövegben, az ábrákon és a kijelzőkön is. KaTeX-ben: `0{,}5`.
- A fejezet nyitólapja bal oldalra kerül, ezért a fejezet páros lapszámú.
- Széles táblázat vagy csúszkasor telefonon kilóg. A `lapok.py` jelzi.
- Az új fájlokat a `kv.js` `SZKRIPT` táblájába is be kell írni.
