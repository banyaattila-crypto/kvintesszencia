# Állapotjelentés: v0.17.0

**Dátum:** 2026-12-30 · **Élő (main):** v0.17.0 · https://banyaattila-crypto.github.io/kvintesszencia/

Arculat, felépítés, szabályok, munkamenet: [PROJEKT.md](PROJEKT.md). Tesztek: [teszt/README.md](teszt/README.md).

## Összkép

A hét kötetből kettőnek vannak kész fejezetei, összesen 194 lappal és 14 interaktív kísérlettel. A Strogatz-kötet 12 fejezetéből 10 kész. A másik öt kötetnek címlapja és témalistája van.

| Kötet | Kész | Hátravan |
|---|---|---|
| I. A rend ára (Schroeder) | címlap, témák | minden fejezet |
| II. A tér nyelve (Strang) | 4 fejezet, 42 lap, 4 kísérlet | további fejezetek, az új szövegstílus |
| III. Üzenet a zajban (MacKay) | címlap, témák | minden fejezet |
| IV. A hajló tér (do Carmo) | címlap, témák | minden fejezet |
| V. A káosz rendje (Strogatz) | 10 fejezet, 152 lap, 10 kísérlet | 11. Fraktálok, 12. Különös attraktorok |
| VI. A szimmetria arca (Carter) | címlap, témák | minden fejezet |
| VII. A kristály belseje (Kittel) | címlap, témák | minden fejezet |

## A káosz rendje fejezetenként

| Fejezet | Lapok | Vezérpélda | Kísérlet | Verzió |
|---|---|---|---|---|
| 1. Áttekintés | 3–14 | inga | Az inga két arca | v0.8.0 |
| 2. Áramlások az egyenesen | 15–28 | tartály, pontyos tó | Formáld az áramlást! | v0.9.0 |
| 3. Bifurkációk | 29–44 | nyomott rúd, átpattanó ív | Terheld meg! | v0.10.0 |
| 4. Áramlások a körön | 45–58 | szentjánosbogarak | Az összehangolódó rét | v0.11.0 |
| 5. Lineáris rendszerek | 59–72 | lengő épület | Merevség és csillapítás | v0.12.0 |
| 6. A fázissík | 73–88 | átpattanó ív tehetetlenséggel | Lökd meg az ívet | v0.13.0 |
| 7. Határciklusok | 89–104 | nyikorgó ajtó | A nyikorgó szalag | v0.14.0 |
| 8. Bifurkációk a síkon | 105–120 | jeges távvezeték | Szélcsatorna | v0.15.0 |
| 9. A Lorenz-egyenletek | 121–136 | vízikerék | A vízikerék | v0.16.0 |
| 10. Egydimenziós leképezések | 137–152 | évente ívó tó | A fa | v0.17.0 |

Az 1–4. fejezet szövege a v0.12.1-ben kapta meg az 5. fejezet óta használt stílust.

## Ellenőrizve

- A Strogatz-kötet lapjai 1440×860, 1536×695 és 1920×1080 ablakban kiférnek. Kis ablakban a sűrűbb lapok arányosan kicsinyülnek.
- Mobilnézetben (390×844, szimulált) a lap nem csúszik oldalra. Hat lapon egy-egy széles képlet a saját dobozában görgethető (6.3, 7.1, 7.6, 9.1, 9.2, 10.7). Hibás képlet nincs.
- Mind a 14 kísérlet elindul, rajzol, a gombjai és csúszkái nem okoznak hibát.
- A szövegben szereplő számított értékeket külön program is kiszámolta. A kísérletek kijelzett értékeit a képletekkel összevetettük.
- Élesítés után minden verzióból néhány lapot Chrome-ban, az élő oldalon is megnéztünk.

## Ismert hiba

- Közvetlen linkkel megnyitott lapon a méretezés néha a betűk letöltése előtt fut le. Ilyenkor a szöveg alja néhány képponttal rácsúszhat a lapszámra. Eddig két lapon láttuk (Strang 31. és 39.), 1536×695-ös ablakban. Lapozáskor nem fordult elő.

## Nem ellenőrizve

- Safari, valódi telefon, képernyőolvasó.
- A 8. fejezet négyzetes szelvényének légerő-együtthatói (Parkinson és Smith, 1964) későbbi tanulmányból származnak, az eredeti cikk teljes szövegét nem láttuk.
- A 9. fejezet történeti adatai (Lorenz 1961, Malkus kereke, Pecora és Carroll 1990) és a 10. fejezeté (May 1976, Feigenbaum 1975, Li és Yorke 1975, Sarkovszkij 1964) külön forrásból nincsenek ellenőrizve.
- A 10. fejezet Feigenbaum-mérései a forráskönyv táblázatából valók, nem az eredeti cikkekből.

## Nyitott döntések

1. **Strang kiadása.** Az oldalon „6. kiadás” áll, a feldolgozáshoz kapott tankönyv az 5. kiadás. Melyik szerepeljen?
2. **A Strang-kötet stílusa.** Még a régi szövegstílusban van. Átírjuk az újra?
3. **Eurocode, 110. lap.** Az EN 1991-1-4 E.7 táblázatából hiányzik a négyzetes szelvény a_G értéke. A lap most a táblázathoz irányít.

## Következő lépések

1. Strogatz 11. fejezet: Fraktálok.
2. Strogatz 12. fejezet: Különös attraktorok. Ezzel a kötet kész.
3. A nyitott döntések lezárása, majd a következő kötet kiválasztása.

## Munkarend

Fejezetenként új ág a `main`-ről, tesztek, előnézet, jóváhagyás, gyorsított összefésülés (fast-forward) a `main` ágra. A GitHub Pages a `main` ágból frissül, nagyjából másfél perc alatt. Részletes változáslista: `CHANGELOG.md`.
