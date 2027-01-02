# Változások

## v0.52.0 — A kristály belseje (Kittel), 7. fejezet: Félvezető kristályok

- Elkészült a **VII. A kristály belseje** (Kittel) 7. fejezete (*Félvezető kristályok*, a forráskönyv 8. fejezete nyomán, 24 lap, 147–170. lap) részletes, lépésről lépésre kibontott elméleti magyarázatokkal és higgadt, tömör stílusban: direkt (GaAs, InSb, CdS) és indirekt (Si, Ge) tiltott sáv és fonon-segített optikai elnyelés, mért $E_g$ táblázat ($0\;\text{K}$ és $300\;\text{K}$), félklasszikus mozgásegyenlet ($\hbar\dot{\mathbf k}=\mathbf F$) és az effektív tömeg tenzora, a **lyuk** öt szabálya ($\mathbf k_h=-\mathbf k_e$, $m_h\gt 0$, $+e$ töltés), **ciklotron-rezonancia** ($\omega_c=eB/m^*$) és a Ge anizotrop $\langle 111\rangle$ ellipszoidjai ($m_l=1{,}59\,m$, $m_t=0{,}082\,m$), sajátvezetésű töltéshordozó-sűrűség ($n=N_c e^{-(E_c-\mu)/k_B T}$, $p=N_v e^{-(\mu-E_v)/k_B T}$) és a **tömeghatás-törvény** ($np=n_i^2$), mozgékonyságok ($\sigma=e(n\mu_e+p\mu_h)$, Kittel 3. táblázat), donorok (P, As, Sb) és akceptorok (B, Al, Ga), a kristálybeli hidrogénatom-modell ($E_d=\frac{m^*}{m\varepsilon_r^2}\cdot 13{,}6\;\text{eV}$, $a_B^*=\frac{\varepsilon_r m}{m^*}a_0$), a három hőmérsékleti tartomány (kifagyás–plató–sajátvezetés), termoelektromos hatás, félfémek és kvantumkút-szuperrácsok, a $p\text{–}n$ átmenet kiürített rétege és $V_0\approx 0{,}72\;\text{V}$ beépített gátja, kompenzált félvezetők, az **Einstein-reláció** ($D/\mu=k_B T/e$), mérnöki kitérő a 9N szilíciumról, napelemről, LED-ről és MOSFET-ről, 6 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük egy adalékolt szilíciumlapka négy lépéses összekötése), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *Félvezető és adalékolás* (`kittel-g`, `assets/demo-kittel-7.js`). Három félvezető (*Si*, *Ge*, *GaAs*) + *Tiszta* kapcsoló, állítható hőmérséklet ($80\text{–}800\;\text{K}$) és donorkoncentráció ($10^{13}\text{–}10^{18}\;\text{cm}^{-3}$): élőben megoldja a töltéssemlegességi egyenletet ($n=p+N_d^+$), balra a sávdiagramot és a mozgó $\mu(T)$ Fermi-szintet, jobbra a logaritmikus $\log_{10} n(T), \log_{10} p(T)$ görbét rajzolva.
- Új független számítási ellenőrzés: `teszt/szamok/kittel-7.py` (7 egyezés).

## v0.51.0 — A kristály belseje (Kittel), 6. fejezet: Energiasávok

- Elkészült a **VII. A kristály belseje** (Kittel) 6. fejezete (*Energiasávok*, a forráskönyv 7. fejezete nyomán, 24 lap, 123–146. lap) részletes, lépésről lépésre kibontott elméleti magyarázatokkal és higgadt, tömör stílusban: majdnem szabad elektronmodell és a tiltott sáv ($E_g=2|U_1|$) eredete a $k=\pm\pi/a$ Bragg-állóhullámokból ($\psi_+\propto\cos(\pi x/a)$ vs. $\psi_-\propto\sin(\pi x/a)$), **Bloch tétele** ($\psi_{\mathbf k}(\mathbf r)=u_{\mathbf k}(\mathbf r)e^{i\mathbf k\cdot\mathbf r}$, a kötet vezérképlete) lépésenkénti bizonyítással, kristályimpulzus és a három zónaséma (kiterjesztett, redukált, periodikus), a **Kronig–Penney-modell** ($\frac{P}{Ka}\sin(Ka)+\cos(Ka)=\cos(ka)$, $P=3\pi/2$ egzakt sávszéleivel), a Fourier-téri **központi egyenlet** ($(\lambda_k-\varepsilon)C(k)+\sum_G U_G C(k-G)=0$) és a $2\times 2$-es zónahatári megoldás, a sávszéli effektív tömeg ($m^*=\hbar^2/(d^2\varepsilon/dk^2)$, $m^*_-\lt 0$ a sáv tetején), a $2N$ sávkapacitás (fém, szigetelő, félvezető és átfedő kétvegyértékű fémek), miért nulla a telített sáv árama és a pozitív Hall-jel (lyuk) magyarázata, tiltott sávbeli evaneszcens hullámok ($\ell_{\text{dec}}$) és felületi állapotok, szoros kötés közelítés ($\varepsilon(k)=E_a-2t\cos(ka)$), mérnöki kitérő a gyémánt átlátszóságáról és a fotonikus kristályokról, 6 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük egy 1D kristály teljes sávszerkezetének négy lépéses összekötése), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *Kronig–Penney és energiasávok* (`kittel-f`, `assets/demo-kittel-6.js`). Négy gomb (*Redukált*, *Kiterjesztett*, *Szabad ($P=0$)*, *Kittel ($3\pi/2$)*) + potenciálerősség ($P$) és elektronszám ($Z$) csúszka: balra a Kronig–Penney-függvény a $[-1,+1]$ megengedett sávval, jobbra a pontosan megoldott $\varepsilon(k)$ energiasávok és az élő $E_F$ Fermi-szint.
- Új független számítási ellenőrzés: `teszt/szamok/kittel-6.py` (7 egyezés).

## v0.50.0 — A kristály belseje (Kittel), 5. fejezet: A szabad elektronok Fermi-gáza

- Elkészült a **VII. A kristály belseje** (Kittel) 5. fejezete (*A szabad elektronok Fermi-gáza*, a forráskönyv 6. fejezete nyomán, 24 lap, 99–122. lap) részletes, lépésről lépésre kibontott elméleti magyarázatokkal és higgadt, tömör stílusban: Sommerfeld-modell és miért „szabad” az elektron a kristályban, 1D potenciáldoboz ($\varepsilon_n=\frac{\hbar^2}{2m}(\frac{n\pi}{L})^2$) és Pauli-feltöltés, a Fermi–Dirac-eloszlás ($f(\varepsilon)=(e^{(\varepsilon-\mu)/k_B T}+1)^{-1}$) és a $\pm k_B T$ aktív sáv, 3D Fermi-gömb ($k_F=(3\pi^2 n)^{1/3}$, $E_F$, $v_F$, $T_F$) és 3D állapotsűrűség ($D(\varepsilon)=\frac{3N}{2E_F}\sqrt{\varepsilon/E_F}$), valódi fémek adatai (K, Na, Li, Ag, Cu, Al), a fémek elektronfajhőjének megoldása ($C_{\text{el}}=\frac{\pi^2}{2}Nk_B\frac{T}{T_F}=\gamma T$), teljes fémfajhő ($C/T=\gamma+AT^2$, réz $300\;\text{K}$ vs. $1\;\text{K}$ és $3{,}23\;\text{K}$ keresztezés), Ohm-törvény és a Fermi-gömb $\delta\mathbf k=-e\mathbf E\tau/\hbar$ eltolódása ($\sigma=ne^2\tau/m$, Matthiessen-szabály, $\ell=v_F\tau\approx 39\;\text{nm}$ rézben), Hall-effektus ($R_H=-1/(ne)$, és a pozitív Hall-jelű Al/Be mint híd az energiasávokhoz), a Wiedemann–Franz-törvény ($\kappa/(\sigma T)=L=\frac{\pi^2}{3}(k_B/e)^2=2{,}443\times 10^{-8}\;\text{W}\cdot\Omega/\text{K}^2$), Fermi-nyomás és kompresszibilitás ($P=\frac{2}{5}nE_F$, $B=\frac{5}{3}P$), a kémiai potenciál $\mu(T)$ eltolódása 3D-ben, mérnöki kitérő a sodródási sebességről és Hall-szenzorokról, 6 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük a nátrium négy lépéses összekötése), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *A Fermi-gömb és a Hall-effektus* (`kittel-e`, `assets/demo-kittel-5.js`). Négy fém (*Kálium*, *Nátrium*, *Réz*, *Alumínium*) + $T/T_F$ és $B$ csúszkák: balra a betöltött $D(\varepsilon)f(\varepsilon)$ állapotsűrűség élő $\pm k_B T$ aktív sávval, jobbra a Fermi-kör eltolódása és a Hall-sáv felépülő keresztirányú feszültségével.
- Új független számítási ellenőrzés: `teszt/szamok/kittel-5.py` (7 egyezés).

## v0.49.0 — A kristály belseje (Kittel), 4. fejezet: Fononok

- Elkészült a **VII. A kristály belseje** (Kittel) 4. fejezete (*Fononok – rácsrezgések és hőtani tulajdonságok*, a forráskönyv 4. és 5. fejezetét egyesítve, 24 lap, 75–98. lap) részletes, lépésről lépésre kibontott elméleti magyarázatokkal és higgadt, tömör stílusban: egyatomos 1D lánc mozgásegyenlete és $\omega(K)=\sqrt{4C/M}\,|\sin(Ka/2)|$ diszperziós relációja, az 1. Brillouin-zóna ($[-\pi/a,+\pi/a]$) periodicitása, csoportsebesség ($v_g=d\omega/dK$) és Bragg-állóhullám a zónahatáron, kétatomos lánc ($M_1\gt M_2$) akusztikus és optikai ága és tiltott frekvenciarése ($\sqrt{2C/M_1}$–$\sqrt{2C/M_2}$), a rácsrezgés kvantálása (fononok, $E_n=(n+\frac{1}{2})\hbar\omega$), kvázi-impulzus ($\hbar\mathbf K$) és rugalmatlan neutronszórás, a Dulong–Petit-törvény ($3Nk_B$) kudarca, Planck-eloszlás, 3D állapotsűrűség $D(\omega)=V\omega^2/(2\pi^2 v^3)$, Einstein- és Debye-modell, a **Debye $T^3$-törvény** ($C_V=\frac{12\pi^4}{5}Nk_B(T/\Theta_D)^3$) levezetése és mért $\Theta_D$ adatok (Ar, Pb, Cu, Si, gyémánt), Van Hove-szingularitások, anharmonikus hőtágulás ($\langle x\rangle=\frac{3g}{4c^2}k_B T$), fonon-hővezetés ($\kappa=\frac{1}{3}C_{\text{vol}}v_s\ell$), normál ($N$) vs. átbillenési (Umklapp, $U$) ütközés, a $\kappa(T)$ csúcsa és az izotóphatás, Debye–Waller-tényező és híd a szupravezetéshez, mérnöki kitérő a gyémánt hőelvezetéséről és a termoelektromosságról, 8 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük a szilíciumkristály fononjainak négy lépéses összekötése a hangsebességtől a szabad úthosszig), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *Fononok és fajhő* (`kittel-d`, `assets/demo-kittel-4.js`). Négy mód (*Akusztikus*, *Optikai*, *Egyatomos*, *Mozgat*) + állítható hullámszám ($Ka/\pi$) és hőmérséklet ($T/\Theta_D$): balra a kétatomos diszperziós görbe tiltott réssel és alatta az élőben rezgő 1D atomlánc, jobbra a pontosan integrált Debye- és Einstein-fajhőgörbe (C, Si, Cu $300\;\text{K}$ pontokkal).
- Új független számítási ellenőrzés: `teszt/szamok/kittel-4.py` (7 egyezés).

## v0.48.0 — A kristály belseje (Kittel), 3. fejezet: Kristálykötés és rugalmas állandók

- Elkészült a **VII. A kristály belseje** (Kittel) 3. fejezete (*Kristálykötés és rugalmas állandók*, 24 lap, 51–74. lap) részletes, lépésről lépésre kibontott elméleti magyarázatokkal és higgadt, tömör stílusban: kohéziós és rácsenergia, az öt kötéstípus térképe, a $-C/R^6$ van der Waals–London-erő levezetése két csatolt kvantum-dipólus nullpont-energiájából, Pauli-taszítás és Lennard–Jones-potenciál FCC kristályban ($A_{12}=12{,}13$, $A_6=14{,}45$, $R_0=1{,}090\sigma$, argon $R_0, u_0, B$), ionos kristályok elektrontranszfer-mérlege ($\text{NaCl}$: $7{,}91-5{,}14+3{,}61=6{,}38\;\text{eV}$), Born–Mayer-potenciál, a Madelung-állandó levezetése 1D ionláncra ($\alpha_{\text{1D}}=2\ln 2\approx 1{,}3863$) és a 3D Evjen-összegzés (ZnS, NaCl, CsCl), a taszítás $\rho$ hatótávjának meghatározása a mért $B$ modulusból ($\text{KCl}$ példa és nyomás alatti $\text{NaCl}\to\text{CsCl}$ átalakulás), kovalens ($sp^3$), fémes és hidrogénkötés, atomi/ionsugarak és a $r_+/r_-$ koordinációs küszöbök ($0{,}732$, $0{,}414$, $0{,}225$), alakváltozási ($e_{ij}$) és feszültségi ($X_y=Y_x$) tenzor, általánosított Hooke-törvény ($36\to 21\to 3$ köbös állandó: $C_{11}, C_{12}, C_{44}$), térfogati modulus ($B=\frac{1}{3}(C_{11}+2C_{12})$), Zener-anizotrópia ($A=2C_{44}/(C_{11}-C_{12})$), Born-stabilitás, Young-modulus ($E_{[100]}$) volfrámra ($A=1{,}00$) és rézre ($A=3{,}21$), rugalmas hullámegyenlet köbös kristályban és a $[100], [110], [111]$ hangsebességek (Si, Cu, gyémánt), híd a 4. fejezet fononjaihoz és a diszlokációk szerepéhez, mérnöki kitérő az ultrahangos visszhang-mérésről (pulse–echo), a kvarcórákról és a gyémántról, 9 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük a $\text{NaCl}$ négy lépéses összekötése a Born–Mayer rácsenergiától a hangsebességig), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *Kötési görbe és kristályhangok* (`kittel-c`, `assets/demo-kittel-3.js`). Négy kristály (*NaCl*, *Volfrám*, *Réz*, *Gyémánt*) + állítható atomtávolság ($R/R_0$) és Zener-anizotrópia ($A$): balra a normalizált $U(R)/|U_0|$ kötési potenciálgödör élő erővektorral, jobbra a $(001)$ síkbeli 3 akusztikus hangsebesség-módus ($v_L, v_{T1}, v_{T2}$) élő polárdiagramja.
- Új független számítási ellenőrzés: `teszt/szamok/kittel-3.py` (7 egyezés).

## v0.47.0 — A kristály belseje (Kittel), 2. fejezet: Hullámelhajlás és reciprokrács

- Elkészült a **VII. A kristály belseje** (Kittel) 2. fejezete (*Hullámelhajlás és reciprokrács*, 24 lap, 27–50. lap) részletes, lépésről lépésre kibontott elméleti magyarázatokkal és higgadt, tömör stílusban: a Bragg-törvény ($2d\sin\theta=n\lambda$), a három próbanyaláb (röntgen $8{,}27\;\text{keV}$, elektron $66{,}8\;\text{eV}$, termikus neutron $36{,}4\;\text{meV}$ $\lambda=1{,}50\;\text{\AA}$-nél), periodikus elektronsűrűség Fourier-sora és a reciprokrács ($\mathbf b_i\cdot\mathbf a_j=2\pi\delta_{ij}$, $\mathbf G_{hkl}\perp(hkl)$, $d_{hkl}=2\pi/|\mathbf G_{hkl}|$), a három köbös rács reciprokpárjai (SC$\leftrightarrow$SC, BCC$\leftrightarrow$FCC) és $V_{\text{rec}}=(2\pi)^3/V_c$, szórt hullámamplitúdó, Laue-egyenletek ($\Delta\mathbf k=\mathbf G$, $2\mathbf k\cdot\mathbf G+G^2=0$) és az Ewald-gömb szerkesztése, 1D/2D/3D Brillouin-zónák (SC kocka, BCC rombododekaéder, FCC csonkolt oktaéder), a bázis Fourier-analízise: szerkezeti tényező ($S_{hkl}$) és atomi formatényező ($f_j$), BCC ($2,4,6,8$), FCC ($3,4,8,11$), gyémánt ($(200)$ kioltás!) és $\text{NaCl}/\text{KCl}$ kioltási szabályai, a fázisprobléma, mérnöki és tudományos kitérő a Debye–Scherrer pordiffrakcióról ($\sin^2\theta$ ujjlenyomat) és a DNS röntgenképéről, 9 számolt ábra (`ABRA`), 11 lépésenként megoldott feladat (köztük egy ismeretlen FCC rézpor négy lépéses azonosítása), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *Az Ewald-gömb és a Brillouin-zóna* (`kittel-b`, `assets/demo-kittel-2.js`). Három 2D reciprokrács (*Négyzet*, *Téglalap*, *Hatszög*) + *Forgat* gomb, állítható hullámhossz ($\lambda/a$) és beesési szög ($\phi$): balra a 2D reciprokrács az 1. Brillouin-zónával és a mozgó Ewald-körrel (Bragg-találatok vörös felvillanásával), jobbra a négy köbös szerkezet élő kioltási spektruma a $(2a/\lambda)^2$ Ewald-határral.
- Új független számítási ellenőrzés: `teszt/szamok/kittel-2.py` (7 egyezés).

## v0.46.0 — A kristály belseje (Kittel), 1. fejezet: Kristályszerkezet

- Új kötet megnyitása: **VII. A kristály belseje** (Charles Kittel: *Introduction to Solid State Physics* nyomán), 1. fejezet (*Kristályszerkezet*, 24 lap, 3–26. lap) részletes, lépésről lépésre kibontott elméleti magyarázatokkal és higgadt, tömör stílusban: periodikus rács ($\mathbf T=u_1\mathbf a_1+u_2\mathbf a_2+u_3\mathbf a_3$) és bázis megkülönböztetése, primitív és konvencionális elemi cella ($V_c=|\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)|$), Wigner–Seitz-cella szerkesztése, a krisztallográfiai korlátozás tétele ($2\cos\vartheta\in\mathbb Z\implies 1,2,3,4,6$-fogású tengelyek, miért tilos az ötszögletű periodikus kristály), az 5 kétdimenziós és a 7 kristályrendszerbe sorolt 14 háromdimenziós Bravais-rács, a három köbös rács (SC $52{,}4\%$, BCC $68{,}0\%$, FCC $74{,}0\%$) primitív vektorai és térkitöltése, Miller-indexek $(hkl)$, síktávolság ($d_{hkl}=a/\sqrt{h^2+k^2+l^2}$), síkszögek és FCC síksűrűségek ($\rho_{111}\gt\rho_{100}\gt\rho_{110}$), HCP ($ABAB\dots$ vs. FCC $ABCABC\dots$, ideális $c/a=\sqrt{8/3}\approx 1{,}633$), ionkristályok ($\text{CsCl}$ SC + 2 atom, $\text{NaCl}$ FCC + 2 atom), gyémánt- és cinkblende-szerkezet ($109{,}47^\circ$ tetraéderes kötési szög, $34{,}0\%$ térkitöltés, C/Si/Ge/ZnS rácsállandók), TEM/STM atomi képalkotás, rácshibák, politipizmus és kvázikristályok, mérnöki kitérő a szilícium-ostyák hasadási síkjairól és a fémek csúszási rendszereiről, 11 számolt ábra (`ABRA`), 11 lépésenként megoldott feladat (köztük a szilíciumkristály négy eszközös összekötése), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *A kristályrács és a síkok* (`kittel-a`, `assets/demo-kittel-1.js`). Négy 3D köbös szerkezet (*SC*, *BCC*, *FCC*, *Gyémánt*) + *Forgat* gomb és választható $(100),$ $(110),$ $(111),$ $(210)$ Miller-síkok: balra a forgatható 3D elemi cella a kötéspálcákkal és a síkba eső atomok vörös jelölésével, jobbra a $(hkl)$ sík belső 2D atommetszete és élő `atom/cella`, `szomszéd`, `kitöltés`, `d_hkl / a` kijelző.
- Új független számítási ellenőrzés: `teszt/szamok/kittel-1.py` (8 egyezés).

## v0.45.0 — A hajló tér (do Carmo), 5. fejezet: Globális differenciálgeometria (kötetzárás)

- Elkészült a **IV. A hajló tér** (do Carmo) záró, 5. fejezete (*Globális differenciálgeometria*, 24 lap, 97–120. lap) részletes, lépésről lépésre felépített elméleti levezetésekkel és higgadt, tömör stílusban: kompakt felületek elliptikus pontja (körülvevő gömbös érintés), a gömb merevsége és **Liebmann tétele** (kompakt, $K=\text{áll.}\implies$ gömb, kompakt minimálfelület tilalma), geodetikus teljesség és a **Hopf–Rinow-tétel** (minimális geodetikus bármely két pont közt), az ívhossz első ($L'(0)$) és második ($L''(0)=\int((u')^2-Ku^2)\,ds$) variációja, **Bonnet tétele** ($K\ge\delta\gt 0\implies$ kompakt, átmérő $\le\pi/\sqrt\delta$, teljes bizonyítással), **Jacobi-mezők** ($J''+KJ=0$, konjugált pontok $s^*=\pi/\sqrt K$ és exponenciális szétfutás), Sturm-összehasonlítás és **Hadamard tétele** ($K\le 0$, teljes, egyszerűen összefüggő $\implies \exp_p$ globális diffeomorfia), Fenchel- és **Fáry–Milnor-tétel** (csomózott térgörbék összgörbülete $\ge 4\pi$), teljes sík felületek (csak henger/sík), absztrakt felületek (Poincaré-körlap $K\equiv -1$) és **Hilbert tétele** (teljes $K\equiv -1$ nem ágyazható $\mathbb R^3$-ba), fizikai kitérő és átjáró az V. kötethez (geodetikus káosz $\lambda=\sqrt{|K|}$ és gravitációs lencsehatás), 9 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat, összegző tábla, feladatbank, kötetzáró visszapillantás és egyoldalas képlettár.
- Új interaktív kísérlet: *Geodetikusok és görbület* (`docarmo-e`, `assets/demo-docarmo-5.js`). Folytonosan állítható görbület ($K\in[-1{,}5;\;+1{,}5]$) három előre beállított világgal (*Gömb*, *Sík*, *Hiperbolikus*) és *Indít* animációval: balra a $J''+KJ=0$ Jacobi-mező (konjugált pont $s^*=\pi/\sqrt K$), jobbra a $p$-ből induló hét szomszédos geodetikus élő fókuszálása vagy exponenciális szétfutása.
- Új független számítási ellenőrzés: `teszt/szamok/docarmo-5.py` (7 egyezés).
- A **IV. A hajló tér** kötet immár teljes: **5 fejezet, 120 lap, 5 interaktív kísérlet**, mind az 5 fejezet mély, tanító felépítésben.

## v0.44.0 — A hajló tér (do Carmo), 4. fejezet: A felületek belső geometriája

- Elkészült a **IV. A hajló tér** (do Carmo) 4. fejezete (*A felületek belső geometriája*, 26 lap, 71–96. lap) részletes, lépésről lépésre felépített elméleti levezetésekkel és higgadt, tömör stílusban: izometriák és lokális izometriák (kúp kiterítése, katenoid–helikoid izometria), konform leképezések és izoterm koordináták, a hat Christoffel-szimbólum ($\Gamma_{ij}^k$) kizárólag $E,F,G$-ből, **Gauss *Theorema Egregiuma*** ($K$ belső képlete, torzításmentes földtérkép lehetetlensége, pizza-elv), Mainardi–Codazzi-egyenletek és Bonnet alaptétele, kovariáns derivált ($\frac{Dw}{dt}$), párhuzamos eltolás ($\frac{Dw}{dt}=\mathbf 0$) és holonómia a gömb szélességi körén ($\Delta\varphi=2\pi(1-\cos\theta_0)$), geodetikus görbület ($k_g$), geodetikusok ($k_g\equiv 0$) és Clairaut-reláció ($r\sin\psi=c$), **lokális és globális Gauss–Bonnet-tétel** ($\alpha+\beta+\gamma-\pi=\iint_T K\,dA$, valamint a kötet mottóképlete $\iint_S K\,dA=2\pi\,\chi(S)=2\pi(2-2g)$, sün-tétel / Poincaré–Hopf és két zárt geodetikus metszése), exponenciális leképezés ($\exp_p$), Gauss-lemma ($ds^2=dr^2+G\,d\theta^2$), geodetikus kör kerülete ($2\pi\sin r\lt 2\pi r\lt 2\pi\sinh r$) és Minding tétele, a holonómia és a bezárt összgörbület kapcsolatának bizonyítása ($\Delta\varphi\equiv\iint_R K\,dA$), fizikai kitérő a Foucault-ingáról (Budapest $\lambda=47{,}5^\circ$: $265{,}4^\circ$/nap, $32{,}6$ órás periódus) és az általános relativitáselméletről, 11 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük a $60^\circ$-os gömbsüveg négy eszközös összekötése), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *A hangya és a nyíl* (`docarmo-d`, `assets/demo-docarmo-4.js`). Három mód (*Párhuzamos*, *Háromszög*, *Foucault*) és *Indít* animáció: élő párhuzamos eltolás a gömb szélességi körén holonómia-iránytűvel, valódi főkör-háromszög szögtöbblet-mérővel és a Foucault-inga 24 órás elfordulása választható földrajzi szélességen.
- Új független számítási ellenőrzés: `teszt/szamok/docarmo-4.py` (9 egyezés).

## v0.43.0 — A hajló tér (do Carmo), 3. fejezet: A Gauss-leképezés geometriája

- Elkészült a **IV. A hajló tér** (do Carmo) 3. fejezete (*A Gauss-leképezés geometriája*, 24 lap, 47–70. lap) részletes, lépésről lépésre felépített elméleti levezetésekkel és higgadt, tömör stílusban: a Gauss-leképezés ($\mathbf N:S\to S^2$) és differenciáljának ($dN_p:T_p(S)\to T_p(S)$) önadjungáltsága, a második alapforma ($II_p(v)=-\langle dN_p(v),v\rangle$), normálgörbület és Meusnier tétele ($k_n=\kappa\cos\theta$), főgörbületek ($k_1,k_2$), főirányok, Euler-képlet ($k_n(\theta)=k_1\cos^2\theta+k_2\sin^2\theta$) és Olinde Rodrigues tétele, Gauss-görbület ($K=\det dN_p=k_1k_2$) és középgörbület ($H=\frac12(k_1+k_2)$), elliptikus/hiperbolikus/parabolikus/síkpontok, umbilikus pontok tétele, aszimptotikus irányok és a Dupin-indikátrix ($k_1x^2+k_2y^2=\pm 1$), a Gauss-görbület területi értelmezése ($\lim A(N(V))/A(V)=|K|$), helyi koordináták ($e,f,g$) és Weingarten-egyenletek ($-[dN_p]=I^{-1}II$), grafikonfelület és forgásfelület görbületképletei ($K=-r''(s)/r(s)$), a tórusz három görbületi öve és a pszeudoszféra ($K\equiv -1/a^2$), vektormezők és integrálgörbék felületeken (3-4), vonalas és kiteríthető felületek ($K\le 0$ vs. $K\equiv 0$), minimálfelületek és a felszín első variációjának levezetése ($A'(0)=-2\iint hH\,dA=0\iff H\equiv 0$, katenoid és helikoid), mérnöki kitérő a héjszerkezetek ($K\ne 0$) és szappanbuborékok ($\Delta p=4\gamma/R$) fizikájáról, 11 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük a $(R=3,\;r=1)$ tórusz három pontját összekötő feladat), összegző táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *A hajlás mátrixa* (`docarmo-c`, `assets/demo-docarmo-3.js`). Bal oldalon a Dupin-indikátrix a főirányokkal és aszimptotikus egyenesekkel, jobb oldalon forgatható 3D felület (*Tórusz*, *Nyereg*, *Katenoid*, *Henger*) a két főmetszet simulóívével, $\mathbf N$-nel és élő $k_1,$ $k_2,$ $K,$ $H$ kijelzővel.
- Új független számítási ellenőrzés: `teszt/szamok/docarmo-3.py` (10 egyezés).

## v0.42.0 — A hajló tér (do Carmo), 2. fejezet: Reguláris felületek

- Elkészült a **IV. A hajló tér** (do Carmo) 2. fejezete (*Reguláris felületek*, 24 lap, 23–46. lap) részletes, lépésről lépésre felépített elméleti magyarázatokkal és higgadt, tömör stílusban: a reguláris felület definíciójának három feltétele (simaság, homeomorfia, $\mathbf x_u\times\mathbf x_v\ne\mathbf 0$, kúp és önmetsző henger ellenpéldák), függvénygrafikonok és a gömb sztereografikus vetítése két térképpel, reguláris értékek tétele ($f^{-1}(a)$, $\nabla f\ne\mathbf 0$, ellipszoid, tórusz, hiperboloid-család), paramétercsere ($h=\mathbf y^{-1}\circ\mathbf x$, $\det dh\ne 0$) és differenciálható függvények felületeken, érintősík $T_p(S)=\operatorname{span}\{\mathbf x_u,\mathbf x_v\}$, normálvektor $\mathbf N$, implicit érintősík $\nabla f(p)\cdot(q-p)=0$ és a differenciál $d\varphi_p$ mint $2\times 2$-es Jacobi-mátrix, az első alapforma ($I_p=E(u')^2+2Fu'v'+G(v')^2$) belső értelmezése és végigszámolása hengerre, gömbre és helikoidra, ívhossz, metszésszög és a gömb loxodrómája ($\frac{d\varphi}{d\theta}=\frac{\tan\beta}{\sin\theta}$, véges hossz a pólusig), a felszínintegrál ($A=\iint\sqrt{EG-F^2}\,du\,dv$, Lagrange-azonosság, paraméterfüggetlenség, tórusz $4\pi^2 rR$), irányíthatóság ($\det dh\gt 0\iff$ globális sima $\mathbf N$ mező) és a Möbius-szalag explicit ellenpéldája, kompakt irányítható felületek csőkörnyezete és a felszín háromszögelésének buktatója (2-7–2-8), térképészeti kitérő a Mercator- ($8{,}55\times$ torzítás $70^\circ$-nál) és a területtartó Lambert-hengervetítésről, 11 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük egy $(R=3,\;r=1)$ tóruszt négy eszközzel összekötő feladat), összefoglaló táblázat és 5 feladatból álló feladatbank.
- Új interaktív kísérlet: *Az első alapforma* (`docarmo-b`, `assets/demo-docarmo-2.js`). Bal oldalon az $(u,v)$ paramétersík kis körrel és $45^\circ$-os irány-párral, jobb oldalon forgatható 3D felület (*Gömb*, *Tórusz*, *Helikoid*, *Möbius*) a felületre torzuló metrikus ellipszissel, $(\mathbf x_u,\mathbf x_v,\mathbf N)$ kerettel és élő $E,$ $G,$ $\sqrt{EG-F^2},$ $\vartheta$ kijelzővel.
- Új független számítási ellenőrzés: `teszt/szamok/docarmo-2.py` (9 egyezés).

## v0.41.0 — A hajló tér (do Carmo), 1. fejezet: Görbék

- Új kötet megnyitása: **IV. A hajló tér** (Manfredo P. do Carmo: *Differential Geometry of Curves and Surfaces* nyomán), 1. fejezet (*Görbék*, 20 lap, 3–22. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: paraméterezett és reguláris görbék ($\alpha'\ne\mathbf 0$, szinguláris csücsök $(t^3,t^2)$), ívhossz és természetes paraméterezés (csavarvonal és végtelen menetű logaritmikus spirál), görbület $\kappa(s)$, főnormális $\mathbf n$ és simulókör ($R=1/\kappa$), binormális $\mathbf b$, csavarodás $\tau(s)$ és a Frenet–Serret ferdeszimmetrikus mátrixegyenletei, általános paraméterezés képletei és a térgörbék alaptétele (egyértelműségi bizonyítással), lokális kanonikus alak (Taylor-sor a Frenet-keretben), síkgörbék globális tételei: előjeles görbület és Hopf fordulási tétele ($\oint\kappa_s\,ds=2\pi$), az izoperimetrikus egyenlőtlenség ($L^2\ge 4\pi A$, Schmidt bizonyítása), a négycsúcs-tétel és a Cauchy–Crofton-képlet ($\iint n\,dp\,d\theta=2L$), mérnöki kitérő a klotoid (Euler-spirál) vasúti és közúti átmeneti ívekről, 11 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük egy csavarvonalat és síkvetületét összekötő feladat), áttekintő táblázat, összefoglaló és útmutató.
- Új interaktív kísérlet: *A mozgó keret* (`docarmo-a`, `assets/demo-docarmo-1.js`). Négy görbe (*Ellipszis*, *Klotoid*, *Csavarvonal (3D)*, *Háromlevelű*) mozgó Frenet-kerettel, élő simulókörrel, 3D $(\mathbf t,\mathbf n,\mathbf b)$ triéderrel, görbület-grafikonnal (az ellipszis 4 arany csúcsával) és kapcsolható animációval.
- Új független számítási ellenőrzés: `teszt/szamok/docarmo-1.py` (8 egyezés).

## v0.40.1 — Valódi oldalszámozás a láblécben

- Az olvasó alsó vezérlősávjában (`#count`, `assets/kv.js`) a terjedelemszám (`72 / 73`) helyett a látható valódi oldalpár jelenik meg (`143–144 / 146`), így egyezik a lapok alján álló oldalszámokkal. Az URL-címzés (`#mackay-72`) és a lapozás működése változatlan.

## v0.40.0 — Üzenet a zajban (MacKay), 7. fejezet: Ritka gráfokon alapuló kódok (kötetzárás)

- Elkészült a **III. Üzenet a zajban** (MacKay) záró, 7. fejezete (*Ritka gráfokon alapuló kódok*, VI. rész / 47–50. fej., 18 lap, 129–146. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: ritka $(j,k)$ LDPC paritásmátrix ($R\ge 1-j/k$) és páros Tanner-gráf, hurkos összeg–szorzat dekódolás log-esélyhányadosokkal (LLR és $\tanh$-szabály), BEC hámozásos (*peeling*) dekóder és a szabálytalan LDPC $0{,}0045\;\text{dB}$-es eredménye, konvolúciós kódok és turbókódok (külső üzenetcsere), Repeat–Accumulate kódok ($O(N)$ ismétlés–keverés–futó XOR), sebesség nélküli digitális szökőkút és a kupon-gyűjtő csapdája ($K H_K$ vs. $\approx 1{,}05\,K$), Luby-transzformáció (LT) és az ideális szoliton-eloszlás ($\rho(1)=1/K,\;\rho(d)=\frac{1}{d(d-1)}$), a Shannon-fal meghódításának összehasonlító skálája, mérnöki kitérő (5G NR, Wi-Fi 6/7, DVB-S2 LDPC és RaptorQ), 9 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük egy műholdas átvitelt négy eszközzel összefogó feladat), áttekintő táblázat, összefoglaló és a teljes kötet ívének lezárása.
- Új interaktív kísérlet: *A digitális szökőkút* (`mackay-g`, `assets/demo-mackay-7.js`). Élő páros Tanner-gráfos LT hámozásos dekóder ($K=6\dots 12$ forrásblokk, szoliton vs. egyenletes fokszám-eloszlás, `+1 csepp`, `1 hámozás`, `Végig hámoz`), élőben mutatva a hullám terjedését és a rossz fokszám-eloszlás elakadását.
- Új független számítási ellenőrzés: `teszt/szamok/mackay-7.py` (9 egyezés).
- A **III. Üzenet a zajban** kötet immár teljes: **7 fejezet, 146 lap, 7 interaktív kísérlet**, mind a 7 fejezet mély, tanító felépítésben.

## v0.39.0 — Üzenet a zajban (MacKay), 6. fejezet: Neurális hálózatok

- Üzenet a zajban (MacKay), 6. fejezet (*Neurális hálózatok*, V. rész / 38–46. fej., 20 lap, 109–128. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: egyetlen osztályozó neuron ($a=\mathbf w^T\mathbf x+b$, szigmoid, keresztentrópia hibafüggvény és egyszerű gradiense), lineáris elválaszthatóság, az XOR-korlát és a súlycsillapítás, Cover tétele ($T(N,K)=2\sum_{k=0}^{K-1}\binom{N-1}{k}$, $2$ bit/súly kapacitás), tanulás mint Bayes-következtetés (súlycsillapítás = Gauss-prior, peremezés hatása a döntési határra), Hopfield-hálózat (Hebb-súlyok, Ljapunov-energiafüggvény $E=-\frac12\sum w_{ij}x_i x_j$ szigorú csökkenése, $K_{\max}\approx 0{,}138\,N$ kapacitáshatár), Boltzmann-gép (hőmérséklet, Gibbs-mintavétel, ébren–alvó tanulás), többrétegű hálók (XOR két rejtett neuronnal, visszaterjesztés / backpropagation), Gauss-folyamatok mint végtelen széles ($H\to\infty$) Bayes-hálók zárt előrejelzéssel, mérnöki kitérő a modern Hopfield-hálók / Transformer-figyelem és a súlycsillapítás kapcsolatáról, 10 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük négy nézőpontot összekötő feladat), áttekintő táblázat, összefoglaló és útmutató.
- Új interaktív kísérlet: *A Hopfield-emlékezet* (`mackay-f`, `assets/demo-mackay-6.js`). Kattintható $7\times 7$-es ($N=49$ neuronos) Hopfield asszociatív memória `H`, `O`, `X` és további tárolt mintákkal, élő Ljapunov-energia $E(t)$ görbével, emlék-átfedés oszlopokkal, állítható zajszinttel ($0\text{–}45\%$) és emlékek számával ($K=1\dots 8$).
- Új független számítási ellenőrzés: `teszt/szamok/mackay-6.py` (10 egyezés).

## v0.38.0 — Üzenet a zajban (MacKay), 5. fejezet: Valószínűség és következtetés

- Üzenet a zajban (MacKay), 5. fejezet (*Valószínűség és következtetés*, IV. rész / 20–37. fej., 22 lap, 87–108. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: előre vs. inverz Bayes-következtetés, K-közép és puha K-közép (felelősségek és iteratív EM-frissítés), maximum likelihood és a Gauss-keverék szórás-összeomlása ($\sigma_k\to 0$), pontos peremezés (zavaró paraméterek kiintegrálása, az $N-1$ nevező és a Student-$t$ előrejelzési variancia), faktorgráfok és az összeg–szorzat (sum–product) algoritmus, Laplace-közelítés ($Z\approx P^*(w_0)\sqrt{(2\pi)^K/\det A}$), modellösszehasonlítás és Occam borotvája mint Bayes-tétel ($\text{evidencia}\approx\text{illeszkedés}\times\text{Occam-faktor}$), a nagy dimenziók átka (tipikus $\sqrt D$ Gauss-héj és $0{,}99^D$), Metropolis–Hastings és Gibbs-mintavétel a részletes egyensúly bizonyításával, variációs szabadenergia ($F(Q)=D_{\mathrm{KL}}(Q\parallel P)-\ln Z\ge -\ln Z$, átjáró az I. kötethez), döntéselmélet (módusz, medián, átlag) és a megállási szabály paradoxona ($12$ dobás / $3$ fej kétféle $p$-értéke vs. likelihood-elv), mérnöki kitérő az A/B-tesztelés korai megállási csapdájáról és a gyakorlati MCMC-ről, 10 számolt ábra (`ABRA`), 11 lépésenként megoldott feladat (köztük négy nézőpontot összekötő feladat), áttekintő táblázat, összefoglaló és útmutató.
- Új interaktív kísérlet: *A mintavevő bolyongása* (`mackay-e`, `assets/demo-mackay-5.js`). Élő Metropolis–Hastings MCMC kétcsúcsú cél-eloszláson, három lépésköz-profillal (*Optimális*, *Túl kicsi*, *Túl nagy*), *+200 minta* és *Újrakezd* gombbal, két csúszkával (lépésköz $\sigma$, csúcstávolság $d$), élő hisztogrammal és $x(t)$ bolyongási pályával.
- Új független számítási ellenőrzés: `teszt/szamok/mackay-5.py` (11 egyezés).

## v0.37.0 — Üzenet a zajban (MacKay), 4. fejezet: További témák az információelméletből

- Üzenet a zajban (MacKay), 4. fejezet (*További témák az információelméletből*, III. rész / 12–19. fej., 20 lap, 67–86. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: hash-kódok és a születésnap-paradoxon ($\mathbb E\approx S^2/2^{M+1}$, 23 fő → $50{,}7\%$, CRC-32 vs. SHA-256), bináris kódok gömbpakolási (Hamming-) korlátja ($2^K V(N,t)\le 2^N$, a Hamming $(7,4)$, $(15,11)$ és a Golay $(23,12)$ kód tökéletessége), a Gilbert–Varshamov alsó távolság-határ és a véletlen lineáris kódok Shannon-kapacitása, üzenetátadás fán (a katonák számlálása, $v_{i\to j}=1+\sum_{k\ne j} v_{k\to i}$) és rácsgráfon (Viterbi min–összeg algoritmus, $O(LK^2)$ a $K^L$ út helyett), korlátozott zajmentes csatornák (a `11` tiltású $(1,\infty)$-RLL Fibonacci-rekurziója, $C=\log_2\lambda_{\max}=\log_2\phi\approx 0{,}6942$ bit, $(1,3)$-RLL és `111` tiltású Tribonacci-csatorna), keresztrejtvények entrópiaküszöbe ($H\gt\frac12 H_0$ tömör 2D, $\frac14 H_0$ brit típusú és $\frac23 H_0$ 3D rácsnál), evolúciós információgyűjtés ($G$ bites genom csonkoló szelekcióval: csak mutáció $\sim 2G$ generáció vs. rekombináció $\sim\frac{\pi}{2\eta}\sqrt G$), mérnöki kitérő a CD EFM $(2,10)$-RLL kódjáról és a Git SHA-256 hash-fájáról, 10 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük egy négy nézőpontot összekötő feladat), áttekintő táblázat, összefoglaló és útmutató.
- Új interaktív kísérlet: *Üzenetek a rácson* (`mackay-d`, `assets/demo-mackay-4.js`). Viterbi min–összeg üzenetátadás lépcsőről lépcsőre 6 oszlopos, 81 útvonalas rácsgráfon újrasorsolható súlyokkal, valamint három korlátozott csatorna (`11`, `111`, `(1,3)`-RLL) állapotgráfja és a $\log_2 W_N/N\to\log_2\lambda_{\max}$ konvergencia.
- Új független számítási ellenőrzés: `teszt/szamok/mackay-4.py` (22 egyezés).

## v0.36.0 — Üzenet a zajban (MacKay), 3. fejezet: Zajos csatornák kódolása

- Üzenet a zajban (MacKay), 3. fejezet (*Zajos csatornák kódolása*, II. rész / 8–11. fej., 20 lap, 47–66. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: a forrás–csatorna elválasztás lánca, együttes és feltételes entrópia ($H(X,Y)=H(X)+H(Y\mid X)$ láncolási szabálya, Venn-diagram), kölcsönös információ ($I(X;Y)=D_{\mathrm{KL}}(P(x,y)\parallel P(x)P(y))$, nemnegativitás, szimmetria, adatfeldolgozási egyenlőtlenség), négy alapcsatorna (BSC, BEC, Z-csatorna, $26$ betűs zajos írógép) és kapacitásaik levezetése (köztük a Z-csatorna $p_1^*=0{,}40$, $C=\log_2(5/4)=0{,}322$ bit aszimmetrikus maximuma és a zajos írógép nulla hibájú kódja), együttesen tipikus sorozatok és a zajfelhők gömbpakolása ($M\le 2^{NI(X;Y)}$), Shannon véletlen kódolásos bizonyítása ($P(\text{hiba})\le\epsilon+2^{-N(C-R)}$), folytonos Gauss-csatorna ($y=x+n$, Bayes-becslés $\hat x=\frac{v}{v+\sigma^2}y$), az $N$-dimenziós gömbpakolásból levezetett Shannon–Hartley-képlet ($C=\frac12\log_2(1+\text{SNR})$, $C_W=W\log_2(1+S/(N_0 W))$), az abszolút $E_b/N_0\ge\ln 2\approx -1{,}59\;\text{dB}$ energiahatár, mérnöki kitérő a teljesítmény-korlátos mélyűri rádió és a sávszélesség-korlátos Wi-Fi/5G üzemmódokról, 10 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük három csatornát összevető összekötő feladat), áttekintő táblázat, összefoglaló és útmutató.
- Új interaktív kísérlet: *A csatorna határa* (`mackay-c`, `assets/demo-mackay-3.js`). BSC, BEC, Z-csatorna és Gauss mód, élő átmeneti rajz / két eltolt Gauss-harang, élő $I(X;Y)$ és Shannon–Hartley-görbe az arany kapacitáscsúccsal és *Optimális p₁* gombbal.
- Új független számítási ellenőrzés: `teszt/szamok/mackay-3.py` (17 egyezés).

## v0.35.0 — Üzenet a zajban (MacKay), 2. fejezet: Adattömörítés

- Üzenet a zajban (MacKay), 2. fejezet (*Adattömörítés*, I. rész / 4–7. fej., 20 lap, 27–46. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: a 12 golyó és a kétkarú mérleg ($\log_2 24$ vs. $3\log_2 3$, miért a 4 vs. 4 optimális), a lényegi bittartalom ($H_\delta(X)$), a tipikus halmaz ($|T_{N\beta}|\approx 2^{NH(X)}$) és Shannon forráskódolási tétele, szimbólumkódok és a Kraft–McMillan-egyenlőtlenség ($\sum 2^{-\ell_i}\le 1$) fás bizonyítása, az $L\ge H(X)$ alsó korlát bizonyítása Gibbs-egyenlőtlenséggel és a Shannon-kód $L\lt H(X)+1$ korlátja, a Huffman-kód algoritmusa és három korlátja (blokkosítási számításokkal), folyamkódok és aritmetikai kódolás ($[0,1)$ intervallum-szűkítés lépésenként), Lempel–Ziv (LZ77/LZ78) szótáras tömörítés, egész számok önhatároló kódjai (unáris és Elias-gamma), mérnöki kitérő a DEFLATE (ZIP/PNG, RFC 1951) kétlépéses felépítéséről és a skatulyaelvről, 10 számolt ábra (`ABRA`), 10 lépésenként megoldott feladat (köztük egy négybetűs forrást összefogó feladat), áttekintő táblázat, összefoglaló és útmutató.
- Új interaktív kísérlet: *A tömörítőgép* (`mackay-b`, `assets/demo-mackay-2.js`). Négy szimbólum valószínűségei csúszkákkal és 4 kész profillal, élőben újraépülő Huffman-kódfa, négybetűs aritmetikai intervallum-szűkítés, $H(X)$ vs. $L_{\text{Huffman}}$ összehasonlítás és Kraft-ellenőrzés.
- Új független számítási ellenőrzés: `teszt/szamok/mackay-2.py` (26 egyezés).

## v0.34.1 — Lapozási ugrás javítása

- Javítva a lapozás végén jelentkező bal oldali lap-felugrás az `assets/kv.js` `lapoz()` függvényében: az átforduló lapok (`#ff`, `#fb`) korábban még `display: none` állapotban futtatták a méretillesztést (`illeszt()`), ezért `zoom = 1`-en maradtak, majd a fordítás végén hirtelen összementek a valódi nagyításra. Most a már látható oldal megőrzi a saját `zoom` értékét, a beérkező oldal a `.flipper` megjelenítése után illeszkedik, a csere pedig a CSS `animationend` eseményére (biztonsági időkorláttal) történik, hogy ne vágja el korán az animációt.

## v0.34.0 — Üzenet a zajban (MacKay), 1. fejezet: Információ, zaj és valószínűség

- Új kötet megnyitása: **III. Üzenet a zajban** (David J. C. MacKay: *Information Theory, Inference, and Learning Algorithms* nyomán), 1. fejezet (*Információ, zaj és valószínűség*, 24 lap, 3–26. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: bináris szimmetrikus csatorna és binomiális eloszlás, ismétléses kódok ($R_3$, $R_5$, $R_{63}$ Stirling-becsléssel), a Hamming (7,4)-es kód Venn-körös geometriája, generátor- és paritásmátrixa ($G$, $H$), szindróma-dekódolása ($\mathbf z=H\mathbf r^T\pmod 2$) és blokkhibája ($p_B\approx 21f^2$), a Shannon-határ ($C=1-H_2(f)$), valószínűségi sokaságok (összeg- és szorzatszabály), Bayes-tétel és ritka betegség szűrése (alaparány-tévedés, két egymást követő teszt), a görbe pénzérme Béta-poszteriorja és Laplace utódlási szabálya ($\frac{F_a+1}{N+2}$), modellösszehasonlítás és Bayes-tényező (Occam borotvájának előképe), Shannon-információ és entrópia ($h(x)$, $H_2(p)$, felbonthatóság, híd a hőtani entrópiához), relatív entrópia ($D_{\mathrm{KL}}$), Jensen- és Gibbs-egyenlőtlenség bizonyítása, mérnöki kitérő az ECC szervermemóriák SECDED (64+8 bites) kódjáról, 13 számolt ábra (`ABRA`), 11 lépésenként megoldott feladat (köztük egy négy nézőpontot összekötő feladat), áttekintő táblázat, összefoglaló és útmutató.
- Új interaktív kísérlet: *A zajos vonal* (`mackay-a`, `assets/demo-mackay-1.js`). Hamming (7,4) Venn-körös kattintható bithibákkal és élő szindróma-dekódolással, $R_3$ ismétléses és kódolatlan móddal, elméleti $p_B(f)$ görbékkel és 1000 blokkos Monte Carlo méréssel.
- Új független számítási ellenőrzés: `teszt/szamok/mackay-1.py` (30 egyezés).

## v0.33.0 — A káosz rendje, 4. fejezet mély, tanító átdolgozása

- A káosz rendje (Strogatz), 4. fejezet (*Áramlások a körön*) teljes átdolgozása 14 lapról 20 lapra (77–96. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: vektormező a körön ($\dot\theta=-\sin\theta$, periodicitási feltétel és a páros számú fixpontok szabálya), egyenletes oszcillátor, mutatók találkozása ($1/T_{\text{tal}}=|1/T_1-1/T_2|$) és lebegés, egyenetlen oszcillátor ($\dot\theta=\omega-a\sin\theta$) és a $T=2\pi/\sqrt{\omega^2-a^2}$ periódusidő pontos levezetése $u=\tan(\theta/2)$ helyettesítéssel, szűk keresztmetszet ($T_{\text{szűk}}=\pi/\sqrt{rc}$) és összevetése az 55. lap halastavával, túlicsillapított motoros inga ($\theta'=\gamma-\sin\theta$, $\langle\theta'\rangle=\sqrt{\gamma^2-1}$), szupravezető Josephson-átmenet (a két Josephson-egyenlet + RCSJ-áramkör levezetése, az időátlagolt $\langle V\rangle=I_c R\sqrt{(I/I_c)^2-1}$ karakterisztika új számolt `josephson` ábrával és gigahertzes frekvenciaszámítással), szentjánosbogár és villogó lámpa (befogási sáv, fáziskésés és sodródás), két kölcsönösen csatolt futó közös tempójának levezetése, mérnöki kitérő a londoni Millennium híd negatív csillapításáról, kitekintés a Kuramoto-modellre és a komplex rendparaméter ($re^{i\psi}$) átlagmezős levezetésére, összesen 11 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük egy összekötő feladat), áttekintő táblázat, összefoglaló, útmutató és a meglévő *Az összehangolódó rét* (`strogatz-d`) kísérlet.
- Az 5–12. fejezetek lapszámai, belső laphivatkozásai (+6 lap, a 4. fejezet régi lapjaira mutató hivatkozások pontosítva) és tartalomjegyzék-mutatói (+3 terjedelem) frissítve; a Strogatz-kötet összlapszáma 220 lap.
- Kibővített független számítási ellenőrzés: `teszt/szamok/fejezet-04.py` (32 egyezés).

## v0.32.0 — A káosz rendje, 3. fejezet mély, tanító átdolgozása

- A káosz rendje (Strogatz), 3. fejezet (*Bifurkációk*) teljes átdolgozása 16 lapról 24 lapra (53–76. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: nyereg–csomó bifurkáció és a halászott tó ($\dot N=0{,}5N(1-N/1000)-H$), a parabola-normálalak ($\dot x=r-x^2$) levezetése Taylor-sorból, kritikus lelassulás és a palacknyak $\pi/\sqrt a$ skálatörvényének levezetése, transzkritikus bifurkáció ($\dot x=rx-x^2$) és SIS-járvány ($i^*=1-1/R$), a lézerküszöb ($\dot n=(GN_0-k)n-\alpha Gn^2$) levezetése új számolt ábrával, nyomott rúd egyenlete ($\dot x=\lambda\sin x-x$) és köbös közelítése ($x^2\approx 6(1-1/\lambda)$), szuperkritikus villa potenciálja és időállandói, szubkritikus villa ($\dot x=rx+x^3-x^5$) és az $r_s=-1/4$ hiszterézis-fordulópont levezetése, dimenziótlanítás ($\varepsilon=\Theta c/b^2$) és gyors–lassú átmenet, két mérnöki kitérő (ferde rúd és az EN 1993-1-1 5.2.2 nagyítótényezője, valamint átpattanó acélív $10{,}1\;\text{kN}$-nál és $175\;\text{MPa}$-nál), a csúcskatasztrófa ($h_c=\pm\frac{2r}{3}\sqrt{r/3}$) levezetése, a hernyójárvány modellje és paraméteres csúcsgörbéje ($r(x)=2x^3/(1+x^2)^2,\;k(x)=2x^3/(x^2-1)$) új számolt térképpel, összesen 13 számolt ábra (`ABRA`), 11 lépésenként megoldott feladat (köztük egy összekötő feladat a csúcstérkép három útvonaláról), áttekintő táblázat, összefoglaló, útmutató és a meglévő *Terheld meg!* (`strogatz-c`) kísérlet.
- A 4–12. fejezetek lapszámai, belső laphivatkozásai (+8 lap, a 3. fejezet régi lapjaira mutató hivatkozások és névelők pontosítva) és tartalomjegyzék-mutatói (+4 terjedelem) frissítve; a Strogatz-kötet összlapszáma 214 lap.
- Kibővített független számítási ellenőrzés: `teszt/szamok/fejezet-03.py` (49 egyezés).

## v0.31.0 — A káosz rendje, 2. fejezet mély, tanító átdolgozása

- A káosz rendje (Strogatz), 2. fejezet (*Áramlások az egyenesen*) teljes átdolgozása 14 lapról 26 lapra (27–52. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: mozgójárda és $\dot x=f(x)$, a víztartály levezetése Torricelli-törvényből, fixpontok és stabilitás (négy típus, lokális vs. globális, váltakozási szabály), grafikus metszésmódszer ($e^{-x}-x$, $\sin x$), logisztikus növekedés és inflexiós pont, a logisztikus egyenlet pontos integrálása parciális törtekkel, Allee-küszöb, lineáris stabilitásvizsgálat Taylor-sorból és az időállandó ($\tau=1/|f'(x^*)|$), nulla derivált és algebrai lecsengés ($\dot x=-x^3$ megoldása), létezés, egyértelműség, elveszett múlt és véges idejű robbanás ($\dot x=x^2$), a rezgés lehetetlenségének bizonyítása, potenciáltáj ($f=-V'\implies \dot V=-f^2\le 0$ és gátmagasságok), mérnöki kitérő automata ajtócsukóról ($b^2\ge 4mk$) és RC-körről, Euler-módszer stabilitási határa ($\Delta t\lt 2/|f'|$), javított Euler (Heun) és negyedrendű Runge–Kutta (RK4) összevetése hibatáblázattal, 14 számolt ábra (`ABRA`), 13 lépésenként megoldott feladat (köztük egy halászott tavat végigelemző összekötő feladat), áttekintő táblázat, összefoglaló, útmutató és a meglévő *Formáld az áramlást!* (`strogatz-b`) kísérlet.
- A 3–12. fejezetek lapszámai, belső laphivatkozásai (+12 lap, a 2. fejezet régi lapjaira mutató hivatkozások és névelők pontosítva) és tartalomjegyzék-mutatói (+6 terjedelem) frissítve; a Strogatz-kötet összlapszáma 206 lap.
- Új független számítási ellenőrzés: `teszt/szamok/fejezet-02.py` (48 egyezés).

## v0.30.0 — A káosz rendje, 1. fejezet mély, tanító átdolgozása

- A káosz rendje (Strogatz), 1. fejezet (*Áttekintés: Ami mozog, annak alakja van*) teljes átdolgozása 12 lapról 24 lapra (3–26. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: a három sors és háromszáz év dinamika, az állapot és az elsőrendű rendszer, fázistér és az egyértelműség, dimenziómentesítés ($\omega_0=\sqrt{k/m},\;\zeta=b/(2\sqrt{km})$ három esete), az inga energiamegmaradása és potenciálgödre ($E=\frac{1}{2}\dot\theta^2+1-\cos\theta$), teljes fáziskép és a szeparatrix ($\dot\theta=\pm 2\cos(\theta/2)$) levezetése, a pontos lengésidő elliptikus integrálja és az $1+A^2/16$ javítás levezetése, az AGM-eljárás lépésenként, csillapított inga ($dE/d\tau=-b\dot\theta^2\le 0$), linearitás és szuperpozíció, mérnöki kitérő másodrendű ($P\text{–}\Delta$) hatásról nyomott konzolrúdon, az idő mint harmadik irány (autonóm rendszer és hajtott inga káosza), diszkrét rendszerek és az előrejelzési horizont ($t_{\text{hor}}=\frac{1}{\lambda}\ln(a/\delta_0)$), a dinamika térképe, 12 számolt ábra (`ABRA`), 9 lépésenként megoldott feladat (köztük egy összekötő feladat), áttekintő táblázat, összefoglaló, útmutató és a meglévő *Az inga két arca* (`strogatz-a`) kísérlet.
- A 2–12. fejezetek lapszámai, belső laphivatkozásai (+12 lap, a 7. lapra mutató hivatkozás a 10. lapra igazítva, a névelők hozzáigazítva) és tartalomjegyzék-mutatói (+6 terjedelem) frissítve; a Strogatz-kötet összlapszáma 194 lap.
- Új független számítási ellenőrzés: `teszt/szamok/fejezet-01.py` (37 egyezés).

## v0.29.1 — Stílus-letisztítás a korábbi mély fejezeteken

- A `PROJEKT.md` 8. pontja és a `strogatz-12.js` higgadt, tömör, kijelentő szövegstílusához igazítottuk a korábbi hat mély, tanító fejezet szövegét és ábrafeliratait (`schroeder.js`, `schroeder-2.js`, `schroeder-3.js`, `strang.js`, `strang-2.js`, `strang-3.js`): eltávolítottuk a prózai és ábrafeliratokban szereplő felkiáltójeleket (a matematikai faktoriálisok érintetlenül hagyásával), a pipákat (`✓`, `✗`), a csupa nagybetűs kiemeléseket, a felesleges gondolatjeleket (`—`) és a lelkesedő/töltelék fordulatokat.
- Minden levezetés, képlet, szám, ábra, feladat és kísérlet változatlanul megmaradt.

## v0.29.0 — A tér nyelve, 4. fejezet mély, tanító átdolgozása

- A tér nyelve (Strang), 4. fejezet (*Az ortogonalitás*) teljes átdolgozása 10 lapról 26 lapra (87–112. lap) a mély, tanító felépítés és a higgadt, tömör szövegstílus szerint: skalárszorzat és szög levezetése a koszinusztételből (Cauchy–Schwarz), Pitagorasz $n$ dimenzióban és ortogonális komplementer ($S^\perp$, a négy altér párjai), vetítés egyenesre (Pitagorasz-bizonyítás, 1D projekciós mátrix $P=aa^T/(a^Ta)$ és $I-P$, a számtani közép mint vetítés), vetítés alterekre (normálegyenlet $A^TA\hat x=A^Tb$, $A^TA$ invertálhatóságának és $P^2=P,\;P^T=P$ bizonyítása, a 65. lap $3\times 2$-es példájának teljes 3D vetítése, projekciós mátrix sajátértékei és nyoma), legkisebb négyzetek (geometria + deriválás, négy mérés és kiugró pont hatása), mérnöki kitérő (parabola illesztése és a GPS túlhatározott egyenleteinek elve), ortogonális mátrixok ($Q^TQ=I$, hossz- és szögtartás, $P=QQ^T$), Gram–Schmidt 2D-ben és 3D-ben ($A=QR$, $R\hat x=Q^Tb$), numerikus stabilitás ($A^TA$ kondíciószám-csapdája és Householder-tükrözés), kitekintés a szingulárisérték-felbontásra ($A=U\Sigma V^T$), 14 számolt ábra (`ABRA`), 11 lépésenként megoldott feladat (köztük a 96. lap feladatát $A=QR$ úton bezáró összekötő feladat), áttekintő táblázat, összefoglaló, útmutató és a meglévő *Az ortogonalitás* (`strang-d`) kísérlet.
- A Strang-kötet immár mind a négy fejezetében mély, tanító felépítésű (összesen 112 lap).
- Bővített független számítások: `teszt/szamok/strang.py` (179 egyezés).

## v0.28.0 — A tér nyelve, 3. fejezet mély, tanító átdolgozása

- A tér nyelve (Strang), 3. fejezet (*A négy altér*) teljes átdolgozása 10 lapról 28 lapra (59–86. lap) a mély, tanító felépítés szerint: vektorterek és alterek (ellenpéldák, metszet), oszloptér $C(A)$ és nem négyzetes ($3\times2$, $2\times3$) mátrixok, nulltér $N(A)$, redukált lépcsős alak ($R=\text{rref}(A)$) és speciális megoldások a $3\times4$-es mintamátrixon, a rang–nullitás tétel ($r+\dim N(A)=n$) levezetése, lineáris függetlenség, bázis és dimenzió (hogyan olvassuk le $C(A)$ és $C(A^T)$ bázisát), a négy rang-eset, a teljes megoldás ($x=x_p+x_n$) bizonyítása és $[A\mid b]\to[R\mid d]$ eljárás, mérnöki kitérő áramkörök incidencia-mátrixáról és Kirchhoff törvényeiről, a lineáris algebra alaptétele (mind a négy altér dimenziói, merőlegesség bizonyítása, rang-1 és sortér $\to$ oszloptér bijekció), 10 számolt ábra (`ABRA`), 13 lépésenként megoldott feladat (köztük egy $3\times3$-as rang-2 összekötő feladat), áttekintő táblázat, összefoglaló, útmutató és a meglévő *A négy altér* (`strang-c`) kísérlet.
- A 4. fejezet lapszámai, belső hivatkozása és tartalomjegyzék-mutatója frissítve (87–96. lap, összesen 96 lap a Strang-kötetben).
- Bővített független számítások: `teszt/szamok/strang.py` (132 egyezés).

## v0.27.0 — A tér nyelve, 2. fejezet mély, tanító átdolgozása

- A tér nyelve (Strang), 2. fejezet (*A sajátvektorok*) teljes átdolgozása 10 lapról 28 lapra (31–58. lap) a mély, tanító felépítés szerint: sajátvektor és sajátérték geometriája, 5 különleges mátrix ránézésre, a karakterisztikus egyenlet ($\det(A-\lambda I)=0$), a nyom és determináns összefüggésének bizonyítása, a három eset (valós, kétszeres hiányos nyírás, komplex forgatás), szimmetrikus mátrixok spektráltétele (merőlegesség bizonyítása), pozitív definit mátrixok és az energia-tál 4 egyenértékű tesztje, diagonalizálás ($A=S\Lambda S^{-1}$) és mátrixhatványok ($A^k=S\Lambda^k S^{-1}$), csatolt differenciálegyenletek ($du/dt=Au$), mérnöki kitérő két rugóval csatolt tömeg lengésmódusairól, a Fibonacci-számok Binet-képletének teljes levezetése, Markov-mátrixok ($\lambda_1=1$ bizonyítása, város–vidék felezési idő, 3 oldalas Google PageRank), 14 számolt ábra (`ABRA`), 13 lépésenként megoldott feladat (köztük egy teljes összekötő feladat), áttekintő táblázat, összefoglaló, útmutató és a meglévő *A hatványok* (`strang-b`) kísérlet.
- A 3–4. fejezet lapszámai, belső hivatkozásai és tartalomjegyzék-mutatói frissítve (59–78. lap, összesen 78 lap a Strang-kötetben).
- Bővített független számítások: `teszt/szamok/strang.py` (111 egyezés).

## v0.26.0 — A tér nyelve, 1. fejezet mély, tanító átdolgozása

- A tér nyelve (Strang), 1. fejezet (*A mátrix mint mozgás*) teljes átdolgozása 10 lapról 28 lapra (3–30. lap) a mély, tanító felépítés szerint: vektorok és lineáris kombinációk, egyenletrendszerek sor-képe és oszlop-képe, a mátrix két oszlopa és $Ax$ kétféle kiszámítása, Gauss-elimináció és $A=LU$ felbontás ($2\times2$ és $3\times3$), a $2\times2$ determináns ($ad-bc$) teljes geometriai levezetése téglalapból levágva, előjel/szinguláris eset és $3\times3$ térfogat/kofaktor, az inverz mátrix levezetése, Gauss–Jordan eljárás és $(AB)^{-1}=B^{-1}A^{-1}$, a forgatási mátrix $R(\theta)$ levezetése és tükrözés, mérnöki kitérő kétcsuklós robotkarról, a mátrixszorzás $(BA)x=B(Ax)$ levezetése és négy nézőpontja, 18 számolt ábra (`ABRA`), 13 lépésenként megoldott feladat (köztük a 3. lap nyitómátrixát bezáró összekötő feladat), áttekintő táblázat, összefoglaló, útmutató és a meglévő *A mátrix mozgása* (`strang-a`) kísérlet.
- A Strang-kötet fejezetenkénti fájlokra bontva (`konyvek/strang.js`, `strang-2.js`, `strang-3.js`, `strang-4.js`), a 2–4. fejezet lapszámai és hivatkozásai (31–60. lap) frissítve; az `assets/abra.js` bekötve a Strang-kötethez.
- Bővített független számítások: `teszt/szamok/strang.py` (84 egyezés).

## v0.25.0 — A rend ára, 1. fejezet mély, tanító átdolgozása

- A rend ára, 1. fejezet (*Energia a hőfizikában*) teljes átdolgozása 14 lapról 32 lapra (3–34. lap) a mély, tanító felépítés szerint: hőtágulás ($\beta=3\alpha$ levezetése), az ideális gáz nyomásának mikroszkopikus levezetése falütközésekből ($P=\frac{N}{V}m\overline{v_x^2}\to\overline{K}_{\text{hal}}=\frac{3}{2}kT$), ekvipartíció és a szabadsági fokok kvantumos befagyása ($\text{H}_2$ lépcsőgörbe és kristályok $3R$ határa), Joule keverőlapát-kísérlete és az első főtétel három útja, az izotermikus integrál és az adiabatikus törvény ($TV^{2/f}=\text{áll.}$, $PV^\gamma=\text{áll.}$) teljes levezetése, $C_P-C_V=nR$, entalpia ($\text{H}_2+\frac{1}{2}\text{O}_2\to\text{H}_2\text{O}$ példával) és látens hő, Fourier-törvény és réteges fal hőellenállása, a szabad úthossz ($\ell$) és a nyomásfüggetlen gáz-hővezetés ($\lambda$) kinetikus levezetése, viszkozitás és diffúzió ($\sqrt{2Dt}$), 21 számolt ábra, 15 lépésenként megoldott feladat (köztük egy háromlépéses pumpaciklus), áttekintő táblázat, összefoglaló, útmutató és a meglévő *A dugattyú* (`schroeder-a`) kísérlet.
- A 2. fejezet (35–68. lap) és a 3. fejezet (69–102. lap) lapszámai, belső laphivatkozásai és tartalomjegyzék-mutatói a bővítéshez igazítva (összesen 102 lap a Schroeder-kötetben).
- Bővített független számítások: `teszt/szamok/schroeder-1.py`.

## v0.24.0 — A rend ára, 3. fejezet: Kölcsönhatások és következmények

- Új, mély tanító fejezet harmincnégy lapon (51–84. lap): a három fal vezérpéldája, a hőmérséklet definíciója ($1/T=\partial S/\partial U$) és az ekvipartíció levezetése, kalorimetria és harmadik főtétel, kétállapotú paramágnes (Curie-törvény, Schottky-púp, negatív abszolút hőmérséklet, mágneses hűtés), mechanikai egyensúly és a termodinamikai azonosság ($dU=T\,dS-P\,dV$), gumiszalag mint entrópia-rugó, diffúziós egyensúly és kémiai potenciál (Sackur–Tetrode deriválás és barometrikus formula), mérnöki kitérő a hőcserélők és fojtószelepek elveszett munkateljesítményéről ($T_0\dot S$), 17 számolt ábra, 13 lépésenként megoldott feladat, összefoglaló, útmutató és kísérlet.
- Új kísérlet: *A paramágnes* (`schroeder-c`). Elemi mágnesek rácsa, élő $S(U)$ görbe mozgó $1/T$ érintővel (negatív abszolút hőmérséklettel!), kapcsolható Schottky-hőkapacitás és mágnesezettség nézet, mágneses hűtés.
- Új: `teszt/szamok/schroeder-3.py`, a 3. fejezet minden számított értékének független ellenőrzése.

## v0.23.0 — Mély, tanító felépítés: új fejezetrecept és a Schroeder 2. fejezet átdolgozása

- Új tanító alapelv a `PROJEKT.md` (6. és 8. pont) és az `AGENTS.md` fájlban: elengedtük a 12–16 lapos korlátot; minden elméleti blokk az alapoktól épül fel, levezetésekkel, több számolt ábrával és blokkonként lépésenként megoldott feladatokkal.
- A rend ára, 2. fejezet (*A második főtétel*) teljes átdolgozása 16 lapról 34 lapra (17–50. lap): levezetett binomiális és Einstein-képlet, integrálos Stirling-levezetés a háromszög-csücskökkel, a nagy/kis energiás Einstein-határesetek és a Gauss-csúcs levezetése, fázistér és $3N$-dimenziós impulzusgömb, a Sackur–Tetrode-egyenlet, a keveredési entrópia és a Gibbs-paradoxon teljes levezetése, 22 egyedi számolt ábra és 13 lépésenként megoldott feladat.
- Bővített független számítások: `teszt/szamok/schroeder-2.py`.

## v0.22.0 — A rend ára, 2. fejezet: A második főtétel

- Új fejezet tizenhat lapon (17–32. lap): a két összetett fémkocka vezérpéldája, kétállapotú rendszerek (érmék, paramágnes), Einstein-féle szilárdtest, kölcsönható rendszerek és a statisztikus mechanika alaptétele, Stirling képlete és a multiplicitási csúcs élessége, az ideális gáz multiplicitása, az entrópia ($S=k\ln\Omega$), Sackur–Tetrode-egyenlet és szabad tágulás, keveredési entrópia és Gibbs-paradoxon, reverzibilis és irreverzibilis folyamatok, mérnöki kitérő a gépek entrópiatermeléséről (fojtószelep, légelválasztás), három kidolgozott feladat, összefoglaló, útmutató és kísérlet.
- Új kísérlet: *A két kocka* (`schroeder-b`). Két érintkező Einstein-szilárdtest valódi véletlen energiaadag-cserével, mellette logaritmusban számolt multiplicitás- és entrópiagörbe.
- Új: `teszt/szamok/schroeder-2.py`, a 2. fejezet minden számított értékének független ellenőrzése.

## v0.21.0 — A rend ára, 1. fejezet: Energia a hőfizikában

- Új fejezet tizennégy lapon (3–16. lap): a forró kerékpárpumpa mint vezérpélda, termikus egyensúly és Kelvin-skála, az ideális gáz és a molekulasebesség, szabadsági fokok és ekvipartíció, az első főtétel három útja, izotermikus és adiabatikus összenyomás, hőkapacitás és entalpia, látens hő és a víz melegítési görbéje, mérnöki kitérő a hővezetésről és fal-hőszigetelésről, a szállítás három arca (diffúzió), három kidolgozott feladat, összefoglaló, útmutató és kísérlet.
- Új kísérlet: *A dugattyú* (`schroeder-a`). Mozgó dugattyús henger és élő P–V diagram öt folyamattal (izotermikus, adiabatikus, állandó térfogat, állandó nyomás, körfolyamat), állítható térfogattal, melegítéssel és szabadsági fokkal.
- Új: `teszt/szamok/schroeder-1.py`, a fejezet minden számított értékének független ellenőrzése.

## v0.20.0 — A tér nyelve új szöveggel

- A Strang-kötet szövege a Strogatz-kötet hangján, új mérnöki példákkal. A lapok sorrendje, az ábrák és a kísérletek működése nem változott. A 39. lap szövegét az `agy` CLI írta át, külön ágon.
- Forrásmegjelölés: 5. kiadás, 2016. A 6. kiadásból csak a megoldáskötet volt meg.
- Javítva: a 3. kísérlet útmutatója szerint a tükrözésnél a nulltér is az egész sík lett volna; a 4. kísérlet „Ellenőrzés” pontja értelmetlen volt, az útmutató nem a valódi gombokat követte; hibás névelők.
- Egységes szóhasználat: nulltér, oszloptér.
- Új: `teszt/szamok/strang.py`, a kötet minden kidolgozott példája újraszámolva (48 egyezés).

## v0.19.0 — A káosz rendje, 12. fejezet: Különös attraktorok. A kötet teljes.

- Új fejezet tizenhat lapon: a rázott lemez mint vezérpélda, nyújtás és hajtás, a pék leképezése, a Hénon-attraktor és finomszerkezete, a Rössler-szalag, mérnöki kitérő két lapon (attraktor egyetlen mért jelből és a módszer csapdái), zaj vagy káosz, Poincaré-metszet, fraktál vonzási határ, három kidolgozott feladat, összefoglaló, kötetzáró lap, útmutató, kísérlet.
- Új kísérlet: *A rázott lemez* (`strogatz-l`). Mozgó lemez, metszet, fokozatosan kirajzolódó vonzási kép, ikerlemez.

## Átadás (2026-12-30, a weboldal nem változott)

- Új: `AGENTS.md`, rövid útmutató kódoló ágenseknek: mit olvassanak el, mit nem szabad, milyen tesztet futtassanak.

## v0.18.0 — A káosz rendje, 11. fejezet: Fraktálok

- Új fejezet tizennégy lapon: a part hossza, Richardson adatai, megszámlálható és megszámlálhatatlan, Cantor-halmaz, hasonlósági dimenzió, dobozszámlálás, mérnöki kitérő a mért adatból számolt dimenzió csapdáiról és a törésfelületről, korrelációs dimenzió, a tó a káosz küszöbén, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- Új kísérlet: *Dobozolj!* (`strogatz-k`). Öt kész alakzat vagy saját rajz, állítható rács és illesztési tartomány.

## v0.17.1 — Lapméretezés közvetlen linknél

- Javítva: közvetlen linkkel megnyitott lapon a szöveg alja néha rácsúszott a lapszámra, mert a méretezés a betűk letöltése előtt futott le. A lap most a betűk megérkezése után újra beáll.

## Dokumentáció (2026-12-30, a weboldal nem változott)

- Új: `PROJEKT.md`, a projekt kézikönyve: döntések, arculat, felépítés, fejezetrecept, szövegstílus, munkamenet.
- Új: `teszt/` mappa lapellenőrzővel, kísérletpróbával, képernyőkép-készítővel és a Strogatz-kötet 1–10. fejezetének független számításaival.

## v0.17.0 — A káosz rendje, 10. fejezet: Egydimenziós leképezések

- Új fejezet tizenhat lapon: pókháló, stabilitás, az évente ívó tó (logisztikus leképezés), a pályadiagram, perióduskettőződés, a túlbuzgó szabályozó, a hármas ablak és a szakaszosság, Ljapunov-kitevő, Feigenbaum állandója és a mérések, renormálás, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- Új kísérlet: *A fa* (`strogatz-j`). Nyolcszor nagyítható pályadiagram, pókháló és idősor.
- „A könyvről” lap: hat fejezet fölött tömör tartalomjegyzék, így kis ablakban sem kicsinyül a betű.

## v0.16.0 — A káosz rendje, 9. fejezet: A Lorenz-egyenletek

- Új fejezet tizenhat lapon: a vízikerék mint vezérpélda, a Lorenz-egyenletek levezetése, zsugorodás, fixpontok és bifurkációk, a különös attraktor, Ljapunov-kitevő és az előrejelzés határa, mit higgy el egy szimulációnak, nyújtás és hajtogatás, Lorenz-leképezés, átmeneti káosz, szinkronizáció, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- Új kísérlet: *A vízikerék* (`strogatz-i`). Állítható vízhozam, ikerkerék választható kezdeti eltéréssel.

## v0.15.0 — A káosz rendje, 8. fejezet: Bifurkációk a síkon

- Új fejezet tizenhat lapon: a jeges távvezeték galoppozása, a Hopf-bifurkáció szelíd és veszélyes esete, a galoppozás határsebessége (EN 1991-1-4, E.2.2), ciklusok nyereg–csomó bifurkációja, homoklin bifurkáció, a hajtott inga hiszterézise, kémiai óra, kváziperiodikus mozgás, Poincaré-leképezés, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- A négyzetes szelvény légerő-együtthatói: Parkinson és Smith (1964).
- Új kísérlet: *Szélcsatorna* (`strogatz-h`). Állítható és önműködő szél, élő válaszgörbe két stabil ággal.

## v0.14.0 — A káosz rendje, 7. fejezet: Határciklusok

- Új fejezet tizenhat lapon: a tapadva csúszás mint vezérpélda, a rángató szán hiszterézise, Bendixson-feltétel, Poincaré–Bendixson-tétel, a van der Pol-egyenlet, relaxációs rezgés, energiamérleg, két időskála, a Tacoma-híd, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- A Tacoma-híd a lapon nem a rezonancia, hanem az öngerjesztett lengés példája (Billah és Scanlan, 1991).
- Új kísérlet: *A nyikorgó szalag* (`strogatz-g`). A tapadás külön állapot, állítható szalagsebesség, csillapítás és súrlódás.

## v0.13.0 — A káosz rendje, 6. fejezet: A fázissík

- Új fejezet tizenhat lapon: nullvonalak, a pályák mint falak, linearizálás és korlátai (légellenállás), ponty és kárász, vonzási tartomány, energia-szintvonalak, a hirtelen rátett teher (8/27), az inga hengeren, átfordulások száma, index, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- Vezérpélda: a 38. lap átpattanó íve tehetetlenséggel.
- Új kísérlet: *Lökd meg az ívet* (`strogatz-f`). Fokozatosan finomodó vonzási tartományok, állítható teher és csillapítás, küszöbsebesség.

## v0.12.1 — A káosz rendje, 1–4. fejezet: egységes szövegstílus

- Az 1–4. fejezet szövege az 5. fejezet tömörebb hangján újraírva. A képletek, a számok, az ábrák, a kísérletek és a lapszámok változatlanok.
- Pontosítás a 30. lapon: évi 125 halnál még éppen van egyensúly, fölötte nincs. A 37. lapon új számolt érték: a kétfokos ferdeségű rúd a kritikus tehernél 34 fokban dől.

## v0.12.0 — A káosz rendje, 5. fejezet: Lineáris rendszerek

- Új fejezet tizennégy lapon: fázissík, csomó és nyereg, sajátirányok két szoba hőfokán, a lengő épület csillapítása (EN 1998-1 szerinti lengésidővel), kritikus csillapítás, a seprű mint nyereg, a nyom–determináns térkép, a stabilitás szavai, két bolt árversenye, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- Új kísérlet: *Merevség és csillapítás* (`strogatz-e`). Húzható pont a térképen, mellette élő fázissík és időbeli lefutás.
- Kereszthivatkozás A tér nyelve és A káosz rendje sajátértékes lapjai között.
- Tömörebb, személyesebb szövegstílus.

## v0.11.0 — A káosz rendje, 4. fejezet: Áramlások a körön

- Új fejezet tizennégy lapon: vektormező a körön, egyenletes és egyenetlen forgás, a szűk keresztmetszet négyzetgyökös törvénye, a motoros inga és a Josephson-átmenet, a bogár és a lámpa, két futó, a Millennium híd, kitekintés a Kuramoto-modellre, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- A híd nem a szinkronizáció példája: a lap Belykh és társai (Nature Communications, 2021) nyomán a negatív csillapítással magyarázza.
- Új kísérlet: *Az összehangolódó rét* (`strogatz-d`). Százötven villogó bogár állítható csatolással, és külön a bogár és a lámpa.

## v0.10.0 — A káosz rendje, 3. fejezet: Bifurkációk

- Új fejezet tizenhat lapon: a halászat határa, kritikus lelassulás, lézer és járvány, a nyomott rúd és a villa, a szubkritikus eset, dimenziótlanítás, a tökéletlen rúd, az átpattanó ív, a csúcskatasztrófa térképe, a hernyójárvány, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- A rúd modellje merev rúd rugalmas csuklóval, ezért a kritikus teher fölött is érvényes.
- Új kísérlet: *Terheld meg!* (`strogatz-c`). Rúd, ferde rúd és átpattanó ív élő bifurkációs diagrammal, lökéssel és önműködő terheléssel.

## v0.9.0 — A káosz rendje, 2. fejezet: Áramlások az egyenesen

- Új fejezet tizennégy lapon: olvasás a sebességgörbéről, fixpontok és stabilitás, növekedés a határig, küszöbös halastó, időállandó, létezés és egyértelműség, a rezgés lehetetlensége, potenciál, számítógépes megoldás, három kidolgozott feladat, összefoglaló, útmutató, kísérlet.
- Új kísérlet: *Formáld az áramlást!* (`strogatz-b`). Húzható sebességgörbe, áramló fénypontok, alatta a potenciál tája.
- Egy kötet lapjai fejezetenként külön fájlban is lehetnek; a számolt ábrák segédei közös fájlba kerültek (`assets/abra.js`).

## v0.8.1 — A tér nyelve: hibajavítás és példák

- Tartalmi javítás: a determináns magyarázata (6. lap), a Markov-mátrix feltétele (19. lap), az üres bázis (28. lap), a sorok és oszlopok felcserélt jelölése (39. lap).
- A 33–39. lap ábrái újrarajzolva: a vetületek eddig nem voltak merőlegesek.
- Nyers képlet a 38. lapon javítva.
- A 4. fejezet hat elméleti lapja számpéldát kapott.
- Strang tankönyvének 5. kiadásával összevetve; a szöveghez közel álló részek átfogalmazva (9., 13., 14., 20. lap).

## v0.8.0 — A káosz rendje, 1. fejezet: Áttekintés

- Új fejezet tizenkét lapon Strogatz nyomán: a dinamika sorsai, története, az állapot, a fázistér, az inga teljes fázisképe, a kis szögű közelítés ára, a szuperpozíció bukása, az idő mint harmadik változó, a dinamika térképe, összefoglaló, útmutató és kísérlet.
- Az ábrák görbéit a lap betöltéskor számolja az egyenletekből (negyedrendű Runge–Kutta).
- Új kísérlet: *Az inga két arca* (`strogatz-a`). A valódi és a kis szögű inga közös fázissíkon, sodródó fénypontokkal; a képre kattintva is indítható.
- Forráshasználati szabály a README-ben: szó szerinti átvétel és mondatonkénti fordítás nincs.
- A lapszám kötetenként adat (`lapszam`), a félkész kötet a hátralévő fejezeteit is felsorolja.

## v0.7.0 — Végleges arculat: porfelhő és papír

- Új főoldal fekete térben: 110 000 részecskés WebGL2 porfelhő, amely hét alakot vesz fel. Nyitókép a Lorenz-attraktor.
- Hét kötet, kötetenként egy alak: Schroeder, Strang, MacKay, do Carmo, Strogatz, Carter, Kittel. Mindegyiknek saját borítója, gerincszíne, aranyrajza, címlapja és témalistája van; a témák a forráskönyvek tartalomjegyzékét követik.
- Könyvnyitás: a por sárkánnyá áll össze, előemelkedik a borító, kinyílik, és teljes oldalas könyvvé válik. Kattintással, Enterrel vagy Esc-kel átugorható.
- Új sárkányrajz, egyetlen leírásból készül a részecskealak és az arany vonalrajz (`assets/sarkany.js`).
- Olvasó: a lapok a fejléc és a lapozósáv között férnek el, alacsony ablakban arányosan kisebbek lesznek. Visszafelé is van lapfordítás. Minden terjedelemnek saját címe van (`#strang-17`).
- A kísérletek sötét, világító táblára kerültek.
- Átjárók: kilenc kapcsolat a kötetek között.
- A Strang-kötet lapjai külön fájlba kerültek (`konyvek/strang.js`), és csak nyitáskor töltődnek be.
- Javítva: nyers LaTeX a gombokon és az oldalcímben; „cdot” felirat a 4. fejezet 15 helyén; képletbe csúszott toldalékok 8 helyen; tizedespont helyett tizedesvessző a kísérletekben; a lapozósáv nem takar ki szöveget; egyértelmű számjegyek a törzsszövegben.


## v0.6.0 — 4. fejezet: Az ortogonalitás

- Új fejezet tíz oldalon: fejezetnyitó, 4.1 skalárszorzat és merőlegesség, 4.2 vetítés egyenesre, 4.3 vetítés alterekre (projekciós mátrix), 4.4 legkisebb négyzetek, 4.5 Gram–Schmidt, 4.6 ortogonális mátrixok és a négy altér párai, összefoglaló, kísérlet-útmutató és kísérlet.
- Mind a tíz lapon ábra: merőleges vektorok és vetítés, skalárszorzat geometriai jelentése, vetítés egyenesre és altérre, legkisebb négyzetek, Gram–Schmidt, ortogonális mátrix.
- Új kísérlet: *Az ortogonalitás* (`strang-d`) — egy egyenesre vetítés: csúszkákkal az egyenes iránya (θ) és a b vektor állítható; négy kész példa: Általános, Merőleges, Párhuzamos, 45°. Mutatja a b·u skalárszorzatot, a vetítés hosszát és a maradék hosszát.
- „A könyvről” oldal: a 4. fejezet is nyitható (10 oldal →), a kötet leírása az új fejezetre frissítve (Ortogonalitás téma).
- A könyv 32 helyett 42 lapos (21 terjedelem), verzió v0.6.0.
- 1440×900-on mind a 42 lap kifér (`over:false`), mobilon (390×844) nincs hiba.

## v0.5.1 — KaTeX minden matematikai kifejezéshez

- A könyv minden oldalának matematikai kifejezései KaTeX-szel renderelődnek (inline és blokk), egységes, szép tipográfia.
- Az új oldalak (render) KaTeX renderelést kapnak lapozáskor is.
- A kísérlet (strang-a/b/c) canvas-feliratai megmaradtak sima szövegként (vászon).

## v0.5.0 — 3. fejezet: A négy altér

- Új fejezet tíz oldalon: fejezetnyitó, 3.1 altér (zárt a lineáris kombinációra, átmegy az origón), 3.2 az oszlopok tere (A·x = b megoldható ⇔ b ∈ C(A)), 3.3 a nulla tér (A·x = 0), 3.4 a rang (rang + dim N(A) = 2), 3.5 bázis és dimenzió, 3.6 a teljes megoldás (x = x_p + x_n), összefoglaló, kísérlet-útmutató és kísérlet.
- Mind a tíz lapon ábra: a háromféle altér, a képtérben levő és kívül eső b, a nulla tér, a rang három esete, a bázis és a függő vektorok, a megoldások egyenese.
- Új kísérlet: *A négy altér* (`strang-c`) — két egymás melletti sík: a bemenet a nulla térrel és a sortérrel, a kimenet az oszlopok terével és a b vektorral. A csúszkákkal a mátrix és a b állítható; négy kész példa: Teljes rang, Összenyomott, Tükrözés, Nulla. Mutatja a rangot, a nulla tér dimenzióját, a determinánst és hogy van-e megoldás.
- „A könyvről” oldal: a 3. fejezet is nyitható (10 oldal →), a kötet leírása az új fejezetre frissítve (Alterek téma).
- A könyv 22 helyett 32 lapos (16 terjedelem), verzió v0.5.0.
- 1440×900-on mind a 32 lap kifér (`over:false`), mobilon (390×844) nincs hiba.

## v0.4.2 — a könyv teljes oldalként nyílik meg

- A főoldali borító kinyitása után nem jelenik meg egy második, lebegő könyv: a lapok kitöltik az egész ablakot (teljes oldalú olvasófelület).
- A fejléc, a lapozó sáv és a lábléc a lapok fölött lebeg; a lapozó sáv az alsó szél közepén ül, és a borító eltűnésekor úszik be.
- A lapfordítás, a lapok belső görgetése és a kísérletek vásznai a teljes oldalon is működnek; a kísérletek nagyobb vásznat kaptak.
- Mobilon (≤820 px) a lapok továbbra is egymás alatt, görgetve olvashatók.
- 1440×900-on mind a 22 lap kifér (`over:false`), mobilon (390×844) nincs hiba.

## v0.4.1 — olvashatóbb szöveg, gazdagabb ábrák, pontosabb magyar szöveg

- Sötétebb szöveg- és jelzőszínek: a törzsszöveg, a feliratok, az ábrák címkéi és a kísérletek feliratai jobban elválnak a papírtól; a kis betűk és az ábracímkék nagyobbak lettek.
- Mind a 14 ábra újra készült: világos lap, rács és koordinátatengelyek, kitöltött képalakzatok, szaggatott eredeti alak, jelölt pontok és lépések, feliratok. Új részlet a Fibonacci-ábrán a φ-hez tartó arányok számegyenese, a 2.4 ábrán a lépések listája.
- Pontosabb magyar szöveg és szakkifejezések: a *sajátirány* helyett a szabványos *sajátvektor*; a mátrix-vektor szorzás magyarázata az 1.2-ben (x₁, x₂); a vetítés pontjai a szövegben és az ábrában azonosak; a tükrözés, a sorrend és a Leontief-modell leírása pontosabb; a szimmetrikus mátrix és a domináns sajátérték állítása pontosítva.
- A 2.1, 2.4 és 2.6 alcím rövidebb lett, hogy egy sorba férjen; a 2.3 alcíme *Valós, kétszeres, komplex*. A kísérletek vásznán sötétebb feliratok és halos címkék, látható lépésszám.
- 1440×900-on mind a 22 lap kifér (`over:false`), mobilon (390×844) nincs hiba.

## v0.4.0 — 2. fejezet: A sajátirányok

- Új fejezet tíz oldalon: fejezetnyitó, 2.1 sajátirány és sajátérték, 2.2 számolás (det(A − λI) = 0, nyom és determináns), 2.3 valós / kétszeres / komplex eset, 2.4 hatványok és a domináns sajátirány, 2.5 Fibonacci és az aranymetszés, 2.6 Markov-lánc és az egyensúly, összefoglaló, kísérlet-útmutató és kísérlet.
- Mind a tíz lapon ábra: a megmaradó irányok, nyúlás és fix irány, a determináns parabola, a három eset, a lépések útja, Fibonacci-négyzetek spirállal, a városi lakosok aránya a 2/3 felé.
- Új kísérlet: *A hatványok* (`strang-b`) — a mátrix és a lépésszám (k) csúszkájával; példák: Nyújtás, Fibonacci, Markov, Forgatás. Mutatja a lépések útját és a sajátirányokat.
- „A könyvről” oldal: a 2. fejezet is nyitható (10 oldal →), a kötet leírása az új fejezetre frissítve.
- A könyv 12 helyett 22 lapos (11 terjedelem), verzió v0.4.0.

## v0.3.1 — ábrák és szövegjavítás

- Ábrák az 1. fejezet lapjain: a fejezetnyitón, az 1.1–1.6 oldalakon és az 1.5 táblázat alatt is (vektorok, a mátrix oszlopai, determináns, tükrözés és vetítés, öt alapmozgás, sorrend).
- Szövegjavítások: pontosabb determináns-magyarázat; e₁ és e₂ bevezetése az 1.2-ben; a lineáris kombináció utalása; „majdnem kétszeres” az útmutatóban; az idézet „a kötet vezérmondata” jelölése; „10 oldal” a fejezetnél.
- A 2×2-es determináns képlet magyarázata egyszerűbb lett, rövidebb szöveggel; 1440×900-on minden lap kifér.

## v0.3.0 — egy webcím, nagyobb lapok

- Egyetlen oldal lett: a borító és a könyv összekerült az `index.html`-be. A könyvtár és a többi kötet kártyája kikerült; a `book-01.html` csak átirányít.
- A könyv lapjai nagyobbak lettek: egy képernyőre méretezett terjedelem (1440×900-on 1060×652 helyett 1168×723), a törzsszöveg 15,5 px helyett 19 px, a címek és a kísérlet is arányosan nagyobbak.
- A fejléc középre kapta az aktuális fejezet nevét; a külön címsor és a könyvtár-link kikerült.
- A lábléc a könyv alá került, hogy ne lógjon ki semmi a képernyőről.

## v0.2.1 — részletesebb magyarázat (01/1. fejezet)

- A 01. kötet 1. fejezete hét oldalra bővült: vektorok, a mátrix két oszlopa, determináns, előjel és nulla, öt alapmozgás táblázatban, sorrend és szorzás, összefoglaló és továbbgondoló kérdések.
- Kísérlet-útmutató oldal: lépésenként mit állíts a csúszkákon, és mit figyelj.
- Új szövegblokkok: kiemelt példa-dobozok, lépéslista, táblázat, összefoglaló-lista, kérdések.
- A törzsszöveg kisebb betűvel fut, hogy több magyarázat férjen a lapra.

## v0.2.0 — Papír & Sárkány alap

- Animált borító a főoldalon: arany sárkány rajzolódik, parázs száll, viaszpecsét lüktet; kattintásra kinyílik.
- Könyvtár öt kötet kártyájával; a kész kötet nyitható, a többi „Hamarosan”.
- Lapozható könyv-motor: kétlapos terjedelem, 3D lapfordítás, mobilnézetben egymás alá csúszó lapok.
- 01. kötet (Strang, *A tér nyelve*): címoldal, „A könyvről”, 1. fejezet és a *Mátrix mozgása* kísérlet.

## v0.1.0 — designminták

- Öt designminta és választóoldal (külön repó: `konyvek-mintak`).
