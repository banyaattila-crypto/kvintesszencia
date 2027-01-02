# Állapotjelentés: v0.52.0

**Dátum:** 2027-01-02 · **Élő (main):** v0.51.0 · https://banyaattila-crypto.github.io/kvintesszencia/

Arculat, felépítés, szabályok, munkamenet: [PROJEKT.md](PROJEKT.md). Tesztek: [teszt/README.md](teszt/README.md).

## Összkép

A hét kötetből hatnak vannak kész fejezetei, összesen 870 lappal és 38 interaktív kísérlettel. A Strogatz-kötet mind a 12 fejezete kész (az 1–4. fejezet mély, tanító felépítésű), a MacKay-kötet (7/7) és a do Carmo-kötet (5/5) teljes mély, tanító felépítésben elkészült, a Kittel-kötetnek pedig az első hét fejezete kész. A Carter-kötetnek címlapja és témalistája van.

| Kötet | Kész | Hátravan |
|---|---|---|
| I. A rend ára (Schroeder) | 3 fejezet, 102 lap, 3 kísérlet (1–3. fej. mély tanító) | további 5 fejezet |
| II. A tér nyelve (Strang) | 4 fejezet, 112 lap, 4 kísérlet (1–4. fej. mély tanító) | további fejezetek |
| III. Üzenet a zajban (MacKay) | 7 fejezet, 146 lap, 7 kísérlet (1–7. fej. mély tanító, kész) | — |
| IV. A hajló tér (do Carmo) | 5 fejezet, 120 lap, 5 kísérlet (1–5. fej. mély tanító, kész) | — |
| V. A káosz rendje (Strogatz) | 12 fejezet, 220 lap, 12 kísérlet (1–4. fej. mély tanító) | 5–12. fejezet mély tanító átdolgozása |
| VI. A szimmetria arca (Carter) | címlap, témák | minden fejezet |
| VII. A kristály belseje (Kittel) | 7 fejezet, 170 lap, 7 kísérlet (1–7. fej. mély tanító) | 8–10. fejezet |

## A káosz rendje fejezetenként

| Fejezet | Lapok | Vezérpélda | Kísérlet | Verzió |
|---|---|---|---|---|
| 1. Áttekintés | 3–26 | inga | Az inga két arca | v0.30.0 |
| 2. Áramlások az egyenesen | 27–52 | tartály, pontyos tó | Formáld az áramlást! | v0.31.0 |
| 3. Bifurkációk | 53–76 | nyomott rúd, átpattanó ív | Terheld meg! | v0.32.0 |
| 4. Áramlások a körön | 77–96 | szentjánosbogarak | Az összehangolódó rét | v0.33.0 |
| 5. Lineáris rendszerek | 97–110 | lengő épület | Merevség és csillapítás | v0.12.0 |
| 6. A fázissík | 111–126 | átpattanó ív tehetetlenséggel | Lökd meg az ívet | v0.13.0 |
| 7. Határciklusok | 127–142 | nyikorgó ajtó | A nyikorgó szalag | v0.14.0 |
| 8. Bifurkációk a síkon | 143–158 | jeges távvezeték | Szélcsatorna | v0.15.0 |
| 9. A Lorenz-egyenletek | 159–174 | vízikerék | A vízikerék | v0.16.0 |
| 10. Egydimenziós leképezések | 175–190 | évente ívó tó | A fa | v0.17.0 |
| 11. Fraktálok | 191–204 | partvonal | Dobozolj! | v0.18.0 |
| 12. Különös attraktorok | 205–220 | rázott lemez két mágnes között | A rázott lemez | v0.19.0 |

A Strang-kötet szövege a v0.20.0-ban kapta meg ugyanezt a stílust.

Az 1–4. fejezet szövege a v0.12.1-ben kapta meg az 5. fejezet óta használt stílust.

## Ellenőrizve

- A kész kötetek (Schroeder, Strang, MacKay, do Carmo, Strogatz, Kittel) lapjai 1440×860, 1536×695 és 1920×1080 ablakban kiférnek. Kis ablakban a sűrűbb lapok arányosan kicsinyülnek.
- Mobilnézetben (390×844, szimulált) a lapok és a vezérlősáv nem csúsznak oldalra; a szélesebb képletek a saját dobozukban görgethetők. Hibás képlet nincs.
- Mind a 38 kísérlet elindul, rajzol, a gombjai és csúszkái nem okoznak hibát.
- A szövegben szereplő számított értékeket külön program is kiszámolta. A kísérletek kijelzett értékeit a képletekkel összevetettük.
- Élesítés után minden verzióból néhány lapot Chrome-ban, az élő oldalon is megnéztünk.

## Nem ellenőrizve

- Safari, valódi telefon, képernyőolvasó.
- A 8. fejezet négyzetes szelvényének légerő-együtthatói (Parkinson és Smith, 1964) későbbi tanulmányból származnak, az eredeti cikk teljes szövegét nem láttuk.
- A 9. fejezet történeti adatai (Lorenz 1961, Malkus kereke, Pecora és Carroll 1990) és a 10. fejezeté (May 1976, Feigenbaum 1975, Li és Yorke 1975, Sarkovszkij 1964) külön forrásból nincsenek ellenőrizve.
- A 11. fejezetben Richardson partadatai Mandelbrot 1967-es cikkéből és a Yale oktatóanyagából, a törésfelület és az 1998-as fraktáláttekintés állításai a cikkek kivonatából valók; a teljes cikkeket nem láttuk. A korrelációs dimenziók (2,05 és 0,500) és a 0,538 a forráskönyvből származnak, a saját számítás 2,02-t, 0,496-ot és 0,52-t ad.
- A 12. fejezetben Moon és Holmes kísérletének leírása („órákon át”), a „legalább húszféle anyag” és a kémiai káosz 1977-es első közlése a forráskönyvből való. A Belouszov–Zsabotyinszkij-mérések eredményét a szerzők kivonatával is egyeztettük, a teljes cikkeket nem láttuk.
- A 10. fejezet Feigenbaum-mérései a forráskönyv táblázatából valók, nem az eredeti cikkekből.
- A Schroeder 1. fejezetben a víz ($\Delta H=-286\;\text{kJ/mol}$, olvadás-/forráshő), a hővezetési tényezők, a viszkozitás és a diffúzió mért adatai a forráskönyvvel (1.6–1.7) egyeztetve; az olvadás- és forráshő kerekítése 0,1–0,3%-ban tér el (334/2257 vs. 333/2260 kJ/kg). Az acél/etanol/üveg hőtágulási adatai és a téglafal hővezetési tényezői példaadatként szerepelnek.
- A Schroeder 2. fejezetben Maxwell démona 1867-es évszáma a forráskönyvből (76. oldal) való, külön történeti forrásból nincs ellenőrizve.
- A Schroeder 3. fejezetben a Curie-törvény 1895-ös évszáma történeti adat, külön forrásból nincs ellenőrizve; a Gouy–Stodola-tétel levezetése a 4. fejezetre van hagyva.
- A MacKay 7. fejezetben szereplő történeti évszámok és irodalmi mérföldkövek (Gallager 1962, Berrou és társai 1993, MacKay–Neal 1996, a 2001-es $0{,}0045\;\text{dB}$-es szabálytalan LDPC eredmény, valamint a 140. lap áttekintő $E_b/N_0$ tájékoztató értékei) a forráskönyvből és szakirodalmi összefoglalókból származnak, az eredeti szabványdokumentumokat (DVB-S2, 5G NR, IEEE 802.11ax/be, RFC 6330) külön nem ellenőriztük.
- A do Carmo 1. fejezetben szereplő történeti évszámok (Mukhopadhyaya 1909, Erhard Schmidt 1939) a forráskönyvből származnak, külön történeti forrásból nincsenek ellenőrizve.
- A Kittel 1. fejezetben az 1984-es kvázikristály-felfedezés évszáma, a vas $a=2{,}87\;\text{\AA}$ rácsállandója, valamint a Mg ($c/a\approx 1{,}62$) és Zn ($c/a\approx 1{,}86$) adatai a forráskönyv táblázatából/szakirodalomból valók, külön forrásból nincsenek összevetve.
- A Kittel 2. fejezetben a Bragg 1913-as és az 1952-es DNS 51-es fotó történeti évszámai általános szakirodalmi adatok, külön történeti forrásból nincsenek ellenőrizve.
- A Kittel 3. fejezetben a nemesgázok, alkáli-halogenidek és köbös kristályok mért állandói (Ar, Kr, NaCl, KCl, W, Cu, Al, Si, gyémánt) a forráskönyv 4., 6., 7., 11. és 12. táblázatából valók; a 64. lap polikristályos réz $\sim 120\;\text{GPa}$ tájékoztató Young-modulusa és a 68. lap tiszta réz néhány $\text{MPa}$-os folyáshatára általános anyagtudományi nagyságrend, külön elsődleges forrásból nincs ellenőrizve.
- A Kittel 4. fejezetben az argon ($\Theta_D=92{,}0\;\text{K}$), a gyémánt ($\Theta_E=1320\;\text{K}$), a kvarc és NaCl szabad úthossza, a zafír $30\;\text{K}$-es csúcsa és a $^{74}\text{Ge}$ izotóphatás a forráskönyv 5. fejezetéből valók; a történeti évszámok (Einstein 1907, Debye 1912, Peierls 1929), valamint a szobahőmérsékleti Si ($\kappa=148$), réz ($\sim 400$) és gyémánt ($\sim 2000$, izotóptiszta $>3000\;\text{W/(m}\cdot\text{K)}$) hővezetési és $\Theta_D$ (Pb 105, Cu 343, Si 645, gyémánt 2230 K) adatok általános szakirodalmi értékek, külön elsődleges forrásból nincsenek ellenőrizve.
- A Kittel 5. fejezetben a fémek elektronsűrűségei, Hall-együtthatói és Lorenz-számai a forráskönyv 6. fejezetének 1., 4. és 5. táblázatából valók; a Hall-effektus 1879-es évszáma, a szobahőmérsékleti fajlagos ellenállások ($\rho_{\text{Cu}}=1{,}70\times 10^{-8}$, $\rho_{\text{Na}}=4{,}77\times 10^{-8}\;\Omega\cdot\text{m}$) és a 117. lap mért $B_{\text{K}}\approx 3{,}7$, $B_{\text{Na}}\approx 6{,}6\;\text{GPa}$ adatai általános szakirodalmi értékek, külön elsődleges forrásból nincsenek ellenőrizve.
- A Kittel 6. fejezetben a történeti évszámok (Bloch 1928, Kronig–Penney 1931) és a szobahőmérsékleti tiltott sáv szélességek (gyémánt $5{,}5$, kvarc $\sim 9$, $\text{NaCl}\sim 8{,}5$, Si $1{,}12$, GaAs $1{,}42\;\text{eV}$, valamint $\text{GaAs}\;m^*\approx 0{,}067\,m$) általános szilárdtestfizikai adatok, külön elsődleges forrásból nincsenek ellenőrizve.
- A Kittel 7. fejezetben a félvezetők tiltott sávjai, effektív tömegei, mozgékonyságai, dielektromos állandói és donor/akceptor ionizációs energiái közvetlenül a forráskönyv 8. fejezetének 1–6. táblázatából valók; a 166. lap kék LED történeti megjegyzése ($\text{GaN}\;E_g\approx 3{,}4\;\text{eV}$, 2014-es Nobel-díj) és a 162. lap 9N szilícium-tisztasági adat általános szakirodalmi tény, külön forrásból nincs ellenőrizve.

## Nyitott döntések

1. **Eurocode, 110. lap.** Az EN 1991-1-4 E.7 táblázatából hiányzik a négyzetes szelvény a_G értéke. A lap most a táblázathoz irányít.

## Következő lépések

1. A Kittel-kötet 8–10. fejezetei (*Fermi-felületek és fémek*, *Szupravezetés*, *Mágneses jelenségek*), majd a fennmaradó kötetek (VI. Carter, I. Schroeder 4–8. fejezet) és a Strogatz 5–12. fejezet mély tanító átdolgozása a tulajdonos ütemezése szerint.

## Munkarend

Fejezetenként új ág a `main`-ről, tesztek, előnézet, jóváhagyás, gyorsított összefésülés (fast-forward) a `main` ágra. A GitHub Pages a `main` ágból frissül, nagyjából másfél perc alatt. Részletes változáslista: `CHANGELOG.md`.
