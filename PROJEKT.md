# Kvintesszencia: kézikönyv

Mi ez, hogyan néz ki, hogyan épül fel, és mit kell betartani, ha valaki folytatja. Ember és MI-eszköz is ebből induljon. A pillanatnyi állást a [STATUS_REPORT.md](STATUS_REPORT.md), a változásokat a [CHANGELOG.md](CHANGELOG.md), a teszteket a [teszt/README.md](teszt/README.md) írja le.

## 1. A lényeg

Hét matematikai és fizikai alapkönyv magyar nyelvű, lapozható, interaktív feldolgozása. Statikus oldal: nincs build, nincs szerver, nincs adatgyűjtés. Élő cím: https://banyaattila-crypto.github.io/kvintesszencia/

Az alapgondolat: **egy alak = egy könyv.** A főoldalon ugyanaz a részecskefelhő veszi fel mind a hét alakot, és mindegyikből egy könyv nyílik ki.

## 2. Lezárt döntések

Ezeken csak a tulajdonos kérésére változtatunk.

| Döntés | Tartalom |
|---|---|
| Arculat | Sötét, világító főoldal és papírhatású könyvlapok. Végleges. |
| Kötetcímek | A 3. pont táblázata szerint. Véglegesek. |
| Főoldali animációk | A II–VIII. animáció marad. A nyitókép a VI., a Lorenz-attraktor. |
| Kötetek száma | Hét. A hetedikként bekerült kötet a Strang. |
| Forráshasználat | Szöveget nem veszünk át a könyvekből, sem szó szerint, sem mondatonként fordítva. |
| Szövegstílus | Emberi hangú, tanító szakember stílusa (8. pont): alapoktól építkező levezetések, sok ábra, lépésenkénti feladatok. |
| Élesítés | A `main` ágra csak jóváhagyás után kerül bármi. |

## 3. A hét kötet

| | Cím | Forrás | Alak a főoldalon | Képlet | Gerincszín |
|---|---|---|---|---|---|
| I. | A rend ára | Schroeder: An Introduction to Thermal Physics (Addison Wesley Longman, 2000) | szétterjedő por | S = k ln Ω | `#a8501c` |
| II. | A tér nyelve | Strang: Introduction to Linear Algebra (5. kiadás, Wellesley–Cambridge, 2016) | összeadódó körök | Av = λv | `#8c1d1d` |
| III. | Üzenet a zajban | MacKay: Information Theory, Inference, and Learning Algorithms (Cambridge, 2003) | utak az adótól a vevőig | H(X) = Σ p log₂(1/p) | `#1f4a4d` |
| IV. | A hajló tér | do Carmo: Differential Geometry of Curves and Surfaces (Dover, 2016) | hajló felület | ∫K dA = 2πχ | `#27406f` |
| V. | A káosz rendje | Strogatz: Nonlinear Dynamics and Chaos (2. kiadás) | Lorenz-attraktor | a Lorenz-egyenletek | `#4a2160` |
| VI. | A szimmetria arca | Carter: Visual Group Theory (MAA) | forgó gyűrűk | \|G\| = [G:H]·\|H\| | `#6d5410` |
| VII. | A kristály belseje | Kittel: Introduction to Solid State Physics (nemzetközi kiadás) | a hidrogén 5f állapota | Bloch-függvény | `#173f5f` |

A kötetek adatai egy helyen, az `assets/konyvek.js` fájlban vannak: cím, forrás, képlet, bevezető, jelmondat, címkék, témák, kész fejezetek. Ugyanitt van a kilenc átjáró, vagyis a kötetek közti kapcsolat, és a borítók aranyrajza.

## 4. Arculat

### Színek

| Hol | Szerep | Érték |
|---|---|---|
| Főoldal (`fo.css`) | háttér | `#050609` |
| | szöveg, halvány szöveg | `#f6f1e7`, `#aaa397` |
| | arany, vörös kiemelés | `#ffc24a`, `#ff5e45` |
| Könyvlap (`kv.css`) | papír, betétlap | `#f2e9d5`, `#fbf6ea` |
| | tinta, halvány tinta | `#211810`, `#54402a` |
| | arany (sötét, világos) | `#7d5a1c`, `#c9a45c` |
| | pecsétvörös | `#8c1d1d` |
| Ábrák (`abra.js`) | főszereplő, mellékszereplő, tengely | `#8c1d1d`, `#a87420`, `#3a2c1c` |
| Kísérletek (`KV.colors`) | szöveg, halvány, arany, vörös | `#f6f1e7`, `#b9c3dc`, `#ffc24a`, `#ff6a50` |

### Betűk

| Betűtípus | Szerep |
|---|---|
| Libre Caslon Display | nagy címek, laptetők |
| EB Garamond | folyó szöveg |
| Cinzel | logó, feliratok |
| JetBrains Mono | mérőszámok, kísérletek kijelzője |

Képletek: KaTeX 0.16.9.

### A porfelhő (`ter.js`)

WebGL2, nagyjából 110 000 részecske. Alakjai: 1–7 a hét kötet, 8 a sárkány. A Lorenz-pálya és a hidrogénállapot számolt pontokból áll, nem rajz.

### A könyvnyitás

| Idő | Mi történik |
|---|---|
| 0 s | a por sárkánnyá áll össze |
| 2,35 s | előemelkedik a borító |
| 4,3 s | a borító kinyílik |
| 5,15–5,9 s | a lapok átveszik a képernyőt |

Kattintás, Enter, szóköz vagy Esc átugorja. Ha a látogató a rendszerében csökkentett mozgást kért, a képsor elmarad.

A sárkány (`sarkany.js`) egyetlen leírásból készül: ebből lesz a részecskealak és az arany vonalrajz is. A viaszpecsét a logó része.

## 5. Felépítés

A fájlok listája a [README.md](README.md)-ben van. A működés lényege:

- **Terjedelem.** Két szemközti lap. Saját címe van: `#strogatz-9` a kilencedik terjedelem.
- **Betöltés.** Egy kötet lapjai csak nyitáskor töltődnek be. A listát a `kv.js` `SZKRIPT` táblája adja.
- **Illesztés.** Számítógépen a lap nem görög. Ha a tartalom magasabb, mint a hely, a lap arányosan kicsinyül, legfeljebb 0,62-szeresre. Ez vészmegoldás: 0,70 alatt már rövidíteni kell a lapot.
- **Mobil.** 820 képpont alatt a lapok egymás alatt vannak és görögnek.
- **Verzió.** A `kv.js` `VERZIO` állandója; ez jelenik meg az oldalon.

## 6. Egy fejezet receptje

Páros lapszám, annyi lap (tipikusan 24–40+), amennyi az elméleti ívek valódi, alapoktól induló megtanításához kell. A nyitólap bal oldalra kerül, az útmutató bal oldalra, a kísérlet jobb oldalra, a fejezet végére.

1. **Nyitólap** a vezérpéldával: egy kézzelfogható dolog, amely végigkíséri a fejezetet (inga, kerékpárpumpa, két fémkocka).
2. **Tanító elméleti blokkok.** Nem egyetlen lapra zsúfolva: minden komolyabb fogalom és képlet több egymásra épülő lapból álló ívet kap:
   - alapok és kérdésfelvetés (miért van rá szükség, mi romlik el a naiv megoldással),
   - lépésről lépésre levezetés (nincs „égből esett” képlet),
   - több, egymásra épülő számolt ábra,
   - lépésenként végigszámolt mintafeladatok a blokk végén.
3. **Mérnöki kitérő:** hol találkozik ezzel a tervező, kidolgozott mérnöki feladattal.
4. **Összekötő feladat és összefoglaló:** „Ami ebből megmarad” és „Gondold tovább”.
5. **Útmutató:** „Mire figyelj a kísérletben?”
6. **Kísérlet.**

A korábbi (v0.22.0 előtti) rövidebb fejezetek (Schroeder 1., Strang 1–4., Strogatz 1–12.) fokozatosan kerülnek át erre a mély, tanító felépítésre.

## 7. Számok, ábrák, kísérletek

- Minden számot, amely a szövegben eredményként szerepel, külön program is kiszámol (`teszt/szamok/`).
- Az ábrák betöltéskor, a képletből számolódnak. Kézzel rajzolt „kb. ilyen” görbe nincs. Egy kivétel van: a 177. lap vonzási képe előre kiszámolt bittérkép, mert betöltéskor túl sokáig tartana. A programja: `teszt/szamok/fejezet-12.py --kep`.
- A példaadat legyen példaként megjelölve. Történeti vagy szabványadat csak forrásból kerülhet be; ami nincs ellenőrizve, az a STATUS_REPORT „Nem ellenőrizve” listájára kerül.
- Szabványnál szerepeljen a szám és a szakasz vagy a táblázat.
- Ábraméret: `viewBox` 480×150. Vörös a főszereplő, arany a mellékszereplő, teli kör a stabil, üres kör az instabil fixpont.
- Kísérlet: `KV.reg("nev", gyoker => …)`. Rajzolás előtt mindig `KV.fit(canvas)`; a fényudvart ez teszi rá, ezért a kitöltések legyenek sötétebbek a kívántnál.
- A kísérlet álljon meg, ha nem látszik, és tartsa tiszteletben a csökkentett mozgást. Négy–hat gomb, néhány csúszka, egy kijelző.
- Tizedesvessző és valódi mínuszjel (−) a kijelzőkön is.
- Képletben a kisebb jel `\lt`, mert a `<` után álló betűt a böngésző címkének nézi.

## 8. Szövegstílus

- Tegező, világos, rövid mondatok. Előbb a jelenség és a kérdés, utána a levezetés és a képlet.
- Úgy szóljon, mintha egy türelmes, alapos szakember tanítaná a kollégáját: nem siklik át a nehéz lépéseken, és nem dob be levezetetlen képleteket.
- Nincs töltelék, reklámhang, emoji, reflexszerű hármas felsorolás. Gondolatjel a mondatban csak akkor, ha tényleg kell.
- Magyar szakszó, ahol van. A ritkábbat az első előforduláskor megmagyarázzuk.
- Az állítás legyen olyan erős, amennyit a számítás vagy a forrás elbír. Amit nem tudunk, azt kimondjuk.
- A kidolgozott feladatokban minden köztes átalakítást és behelyettesítést mutatunk, nem csak a végeredményt.

## 9. Forráshasználat

A könyvek a témát és a sorrendet adják. A magyarázat, a példa, az ábra és a kísérlet saját. A szerző és a mű minden kötetben szerepel. A forráskönyvek fájljai nem kerülnek a repóba.

## 10. Munkamenet

1. Fejezetterv: vezérgondolat, vezérpélda, mérnöki kitérő, kísérlet, terjedelem, és hogy mi ronthatja el. Jóváhagyás.
2. Új ág a `main`-ről, például `strogatz-11`.
3. Előbb a számok külön programmal, utána a lapok és a kísérlet.
4. Bejegyzés: `konyvek.js` (`kesz`, `lapszam`), `kv.js` (`SZKRIPT`, `VERZIO`), `README.md`, `CHANGELOG.md`, `STATUS_REPORT.md`.
5. Tesztek: `teszt/lapok.py`, `teszt/kiserletek.py`, képernyőképek átnézése szemmel.
6. Előnézet és jóváhagyás.
7. Gyorsított összefésülés (fast-forward) a `main`-re. A GitHub Pages nagyjából másfél perc alatt frissül. Utána ellenőrzés az élő oldalon.

A repó nyilvános: jelszó, kulcs, személyes adat nem kerülhet bele, a tesztekbe és a jelentésekbe sem.
