# Tesztek és számítások

A weboldal működéséhez ezek nem kellenek. Fejlesztéskor futtasd őket, a repó gyökeréből.

## Előkészítés

```
pip install -r teszt/requirements.txt
python3 -m playwright install --with-deps chromium
npm install --prefix teszt
```

A lapokat a tesztek a repó fájljaiból szolgálják ki, a KaTeX és a betűk a `teszt/node_modules` mappából jönnek. Webszerver és hálózat nem kell hozzájuk. A `--with-deps` a böngésző rendszercsomagjait is telepíti, ehhez rendszergazdai jog kell. Friss Ubuntun vagy Debianon a Python-csomagokhoz készíts virtuális környezetet: `python3 -m venv .venv && . .venv/bin/activate`.

## Böngészős tesztek

| Program | Mit néz | Idő |
|---|---|---|
| `lapok.py [kötet …]` | minden kész lap három ablakméretben és mobilnézetben: kifér-e, mennyire kicsinyül, van-e hibás képlet vagy JavaScript-hiba | kb. 7 perc |
| `kiserletek.py [kötet …]` | minden kísérlet elindul, rajzol, a gombjai és csúszkái nem okoznak hibát | kb. 3 perc |
| `kepek.py kötet tól ig [szélesség magasság]` | képernyőképek a `teszt/kepek` mappába, átnézéshez | terjedelmenként 2 s |

Az első kettő 0 kilépési kóddal végez, ha nincs hiba.

Amit ezek nem mondanak meg: szép-e a lap, érthető-e a szöveg, és helyes-e a kísérlet fizikája. Az elsőhöz képernyőkép kell, az utolsóhoz a lenti számítások és kézi összevetés.

## Számítások

A `szamok/fejezet-NN` a Strogatz-kötet adott fejezetének számait állítja elő, az oldal kódjától függetlenül. Kiírják az értékeket; a szöveggel való összevetés kézi munka. A `07b` a 7. fejezet kiegészítése. Az 1. és a 2. fejezeté Node-dal fut, a többi Pythonnal. A 6. fejezeté nagyjából egy, a 12. fejezeté másfél percig fut, a többi fél percen belül kész.

A Strang-kötet példáit a `szamok/strang.py` számolja újra. Ez össze is veti őket a várt értékkel, és eltérésnél hibával leáll.

A Schroeder-kötet 1–3. fejezetének számait a `szamok/schroeder-1.py`, `szamok/schroeder-2.py` és `szamok/schroeder-3.py` számolja ki.
