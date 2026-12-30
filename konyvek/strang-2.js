/* A tér nyelve, 2. fejezet (31–40. lap). */
KV.lapok("strang", String.raw`
  <!-- ===== 31. lap (bal): 2. fejezet nyitó ===== -->
  <section class="pg chap" data-name="2. fejezet · A sajátvektorok">
    <p class="kicker">2. fejezet, sajátvektorok</p>
    <h2>A sajátvektorok</h2>
    <p class="dropcap">Rajzolj nyilakat egy gumilapra, és húzd meg a lapot átlósan. Szinte mindegyik nyíl elfordul. Kettő nem: az átló irányú csak megnyúlik, a rá merőlegessel pedig semmi sem történik.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="A 2 1, 1 2 mátrix: a legtöbb vektor elfordul, két irány megmarad">
        <rect class="fpanel" x="14" y="26" width="200" height="116" rx="4"/>
        <rect class="fpanel" x="244" y="26" width="222" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A MÁTRIX ELFORDÍTJA</text>
        <text class="flt" x="256" y="16">DE KÉT IRÁNY MARAD</text>
        <path class="fgl" d="M58 38V122M86 38V122M114 38V122M142 38V122M170 38V122M58 38H170M58 66H170M58 94H170M58 122H170"/>
        <path class="fax faxa" d="M40 122H194M58 136V32"/>
        <path class="ford" d="M58 94H86V122H58Z"/>
        <path class="fimg" d="M58 122L114 94L142 38L86 66Z"/>
        <path class="fa1" d="M58 122L114 94"/>
        <path class="fa2" d="M58 122L86 66"/>
        <circle class="fdotg" cx="142" cy="38" r="3"/>
        <text class="fl" x="108" y="111" text-anchor="end">(2, 1)</text>
        <text class="fl" x="66" y="58" text-anchor="end">(1, 2)</text>
        <text class="ft" x="88" y="136">1</text>
        <text class="ft" x="116" y="136">2</text>
        <text class="ft" x="144" y="136">3</text>
        <text class="ft" x="53" y="98" text-anchor="end">1</text>
        <text class="ft" x="53" y="70" text-anchor="end">2</text>
        <text class="ft" x="53" y="42" text-anchor="end">3</text>
        <path class="fgl" d="M268 42V140M282 42V140M296 42V140M310 42V140M324 42V140M338 42V140M352 42V140M366 42V140M380 42V140M394 42V140M268 42H394M268 56H394M268 70H394M268 84H394M268 98H394M268 112H394M268 126H394M268 140H394"/>
        <path class="fax faxa" d="M252 112H452M310 138V32"/>
        <path d="M280 142L376 46" fill="none" stroke="#856022" stroke-width="1.6" stroke-dasharray="6 4"/>
        <path d="M272 74L340 142" fill="none" stroke="#48351f" stroke-width="1.2" stroke-dasharray="3 4" opacity=".8"/>
        <path class="fa2" d="M310 112L352 70"/>
        <path class="fa1" d="M310 112L324 126"/>
        <circle class="fdotg" cx="352" cy="70" r="3"/>
        <circle class="fdot" cx="324" cy="126" r="2.6"/>
        <text class="fl" x="358" y="66">(3, 3)</text>
        <text class="fl" x="358" y="81">= 3·(1, 1)</text>
        <text class="fl" x="328" y="136">(1, −1)</text>
      </svg>
      <figcaption>Balra az egységnégyzet képe, minden oldala elfordult. Jobbra az (1, 1) háromszorosára nyúlt, az (1, −1) a helyén maradt.</figcaption>
    </figure>
    <p>Az ilyen kitartó irány a <i>sajátvektor</i>, a nyúlás mértéke a <i>sajátérték</i>. Ha ezt a kettőt ismered, a mátrix már nem kever össze semmit. Ezekben az irányokban egyszerű szorzás.</p>
    <p>Akkor derül ki, mennyit ér ez, amikor ugyanazt a mozgást sokszor ismétled. Egy kihajló rúd alakja, egy épület lengésképe, egy népesség eloszlása mind sajátvektor. A fejezetben kiszámoljuk, hatványozunk vele, és előkerül belőle az aranymetszés is.</p>
    <span class="folio">31</span>
  </section>

  <!-- ===== 32. lap (jobb): 2.1 sajátvektor és sajátérték ===== -->
  <section class="pg chap" data-name="2.1 · Sajátvektor és sajátérték">
    <p class="kicker">2.1, sajátvektor és sajátérték</p>
    <h2>A megmaradó irány</h2>
    <p class="dropcap">A $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$ mátrix az (1, 1)-et a (3, 3)-ba viszi. Ugyanaz az irány, háromszoros hossz. Az (1, −1)-et önmagába.</p>
    <div class="formula">$$A\,v=\lambda\,v,\qquad v\ne0$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:134px" role="img" aria-label="Az (1,1) vektor háromszorosára nyúlik, az (1,-1) változatlan">
        <rect class="fpanel" x="14" y="26" width="216" height="116" rx="4"/>
        <rect class="fpanel" x="244" y="26" width="222" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A(1, 1) = 3·(1, 1)</text>
        <text class="flt" x="256" y="16">A(1, −1) = 1·(1, −1)</text>
        <path class="fgl" d="M66 50V122M90 50V122M114 50V122M138 50V122M162 50V122M186 50V122M66 50H186M66 74H186M66 98H186M66 122H186"/>
        <path class="fax faxa" d="M48 122H224M66 136V32"/>
        <path d="M50 138L182 6" fill="none" stroke="#856022" stroke-width="1.5" stroke-dasharray="6 4"/>
        <path class="fa1" d="M66 122L90 98"/>
        <path class="fa2" d="M66 122L138 50"/>
        <circle class="fdotg" cx="138" cy="50" r="3"/>
        <text class="fl" x="84" y="112" text-anchor="end">v</text>
        <text class="fl" x="144" y="46">Av = (3, 3)</text>
        <text class="ft" x="92" y="136">1</text>
        <text class="ft" x="116" y="136">2</text>
        <text class="ft" x="140" y="136">3</text>
        <text class="ft" x="61" y="102" text-anchor="end">1</text>
        <text class="ft" x="61" y="78" text-anchor="end">2</text>
        <text class="ft" x="61" y="54" text-anchor="end">3</text>
        <path class="fgl" d="M280 76V128M306 76V128M332 76V128M358 76V128M384 76V128M280 50H410M280 76H410M280 102H410M280 128H410"/>
        <path class="fax faxa" d="M270 76H452M306 132V34"/>
        <path d="M276 46L356 126" fill="none" stroke="#48351f" stroke-width="1.4" stroke-dasharray="4 3" opacity=".85"/>
        <path class="fa2" d="M306 76L332 102"/>
        <circle class="fdotg" cx="332" cy="102" r="3"/>
        <text class="fl" x="340" y="96">Av = v</text>
        <text class="fl" x="340" y="112">(1, −1)</text>
      </svg>
      <figcaption>Balra a háromszoros nyúlás, jobbra a változatlan irány. A szaggatott vonal mindkét képen a sajátirány.</figcaption>
    </figure>
    <p>Balra mátrix, jobbra egyetlen szám. A képlet azt keresi, hol helyettesíthető az egyik a másikkal. A $\lambda$ előjele is beszél: negatívnál a vektor megfordul, nullánál eltűnik.</p>
    <p>A legtöbb irány nem ilyen. Az (1, 0)-ból (2, 1) lesz, és ez nem az (1, 0) számszorosa.</p>
    <p class="takeaway"><b>Egész egyenes, nem egy nyíl</b>Ha $v$ sajátvektor, a kétszerese és az ellentettje is az. Ezért mindegy, milyen hosszúnak írod, és ezért mond egy lengéskép csak arányokat, nagyságot nem.</p>
    <span class="folio">32</span>
  </section>

  <!-- ===== 33. lap (bal): 2.2 számolás ===== -->
  <section class="pg chap" data-name="2.2 · A sajátérték kiszámítása">
    <p class="kicker">2.2, számolás</p>
    <h2>Honnan jön a sajátérték?</h2>
    <p class="dropcap">Írd át az egyenletet: $(A-\lambda I)\,v=0,$ ahol $I$ az egységmátrix. Olyan nem nulla $v$ kell, amelyet az $A-\lambda I$ eltüntet. Ilyen csak akkor van, ha ez a mátrix összelapít, vagyis nulla a determinánsa.</p>
    <div class="formula">$$\det(A-\lambda I)=\lambda^2-(a+d)\,\lambda+(ad-bc)=0$$</div>
    <p>Vegyük a $\left(\begin{smallmatrix}3&1\\2&4\end{smallmatrix}\right)$ mátrixot. Az átló összege 7, a determináns 10, tehát $\lambda^2-7\lambda+10=0.$ A két gyök 2 és 5.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Az f(lambda) = lambda négyzet mínusz 7 lambda plusz 10 parabola nullahelyei: 2 és 5">
        <rect class="fpanel" x="14" y="26" width="452" height="116" rx="4"/>
        <text class="flt" x="26" y="16">f(λ) = det(A − λI) = λ² − 7λ + 10</text>
        <path class="fgl" d="M76 34V126M136 34V126M196 34V126M256 34V126M316 34V126M376 34V126M436 34V126M50 60H456M50 96H456"/>
        <path d="M196 96L220 102.2L244 106.6L268 109L286 109.5L304 109L328 106.6L352 102.2L376 96Z" fill="rgba(140,29,29,.10)"/>
        <path class="fax faxa" d="M48 96H456M76 132V30"/>
        <path d="M76 36L100 51.8L124 65.8L148 77.8L172 87.8L196 96L220 102.2L244 106.6L268 109L286 109.5L304 109L328 106.6L352 102.2L376 96L400 87.8L424 77.8L436 72L448 65.8" fill="none" stroke="#856022" stroke-width="2"/>
        <path d="M136 96V101M196 96V101M256 96V101M316 96V101M376 96V101M436 96V101" style="stroke:#5f492a;stroke-width:1.1"/>
        <circle class="fdot" cx="196" cy="96" r="4"/>
        <circle class="fdot" cx="376" cy="96" r="4"/>
        <text class="ft" x="136" y="112" text-anchor="middle">1</text>
        <text class="ft" x="256" y="112" text-anchor="middle">3</text>
        <text class="ft" x="316" y="112" text-anchor="middle">4</text>
        <text class="ft" x="436" y="112" text-anchor="middle">6</text>
        <text class="fl" x="196" y="126" text-anchor="middle">λ = 2</text>
        <text class="fl" x="376" y="126" text-anchor="middle">λ = 5</text>
        <text class="flg" x="70" y="36" text-anchor="end">f(λ)</text>
        <text class="flg" x="450" y="88" text-anchor="end">λ</text>
      </svg>
      <figcaption>Ahol a görbe metszi a tengelyt, ott lapít össze az $A-\lambda I.$</figcaption>
    </figure>
    <p>A vektor ezután egy sor. $\lambda=5$-nél az első sor $-2v_1+v_2=0,$ ebből $v=(1,2).$ $\lambda=2$-nél $v_1+v_2=0,$ ebből $v=(1,-1).$</p>
    <p class="takeaway"><b>Ellenőrizd két összeadással</b>A sajátértékek összege az átló összege, a <i>nyom</i>. A szorzatuk a determináns. Itt $2+5=7$ és $2\cdot5=10.$ Ha nem egyezik, elszámoltad.</p>
    <span class="folio">33</span>
  </section>

  <!-- ===== 34. lap (jobb): 2.3 három eset ===== -->
  <section class="pg chap" data-name="2.3 · Valós, kétszeres, komplex">
    <p class="kicker">2.3, három eset</p>
    <h2>Valós, kétszeres, komplex</h2>
    <p class="dropcap">Másodfokú egyenletnek két gyöke van, és háromféleképpen állhatnak. Mindhárom más mozgást jelent.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:150px" role="img" aria-label="Három eset: két valós sajátérték, kétszeres gyök, komplex gyök">
        <rect class="fpanel" x="10" y="26" width="148" height="116" rx="4"/>
        <rect class="fpanel" x="166" y="26" width="148" height="116" rx="4"/>
        <rect class="fpanel" x="322" y="26" width="148" height="116" rx="4"/>
        <text class="flt" x="84" y="16" text-anchor="middle">KÉT VALÓS</text>
        <text class="flt" x="240" y="16" text-anchor="middle">KÉTSZERES</text>
        <text class="flt" x="396" y="16" text-anchor="middle">KOMPLEX</text>
        <path class="fgl" d="M52 54V118M84 54V118M116 54V118M148 54V118M52 54H148M52 86H148M52 118H148"/>
        <path class="fax faxa" d="M34 86H154M84 124V34"/>
        <path class="fimg" d="M84 86L116 70L132 38L100 54Z"/>
        <path d="M52 118L132 38" fill="none" stroke="#856022" stroke-width="1.6" stroke-dasharray="5 4"/>
        <path d="M56 58L112 114" fill="none" stroke="#48351f" stroke-width="1.2" stroke-dasharray="3 4" opacity=".85"/>
        <text class="fl" x="38" y="134">λ = 3</text>
        <text class="fl" x="36" y="40">λ = 1</text>
        <path class="fgl" d="M180 60V120M200 60V120M220 60V120M240 60V120M260 60V120M280 60V120M300 60V120M180 80H300M180 100H300"/>
        <path class="fax faxa" d="M176 100H304M200 126V36"/>
        <path d="M178 100H300" fill="none" stroke="#856022" stroke-width="1.6" stroke-dasharray="6 4"/>
        <path class="fimg" d="M200 100L220 100L240 80L220 80Z"/>
        <circle class="fdotg" cx="220" cy="100" r="2.6"/>
        <text class="fl" x="252" y="120" text-anchor="middle">λ = 1</text>
        <path class="fgl" d="M348 68V120M374 68V120M400 68V120M426 68V120M348 94H452"/>
        <path class="fax faxa" d="M334 94H458M400 130V34"/>
        <path class="ford" d="M400 68H426V94H400Z"/>
        <path class="fimg" d="M400 94L400 68L374 68L374 94Z"/>
        <path class="fa1" d="M426 94A26 26 0 0 0 400 68"/>
        <text class="fl" x="406" y="56">λ = ±i</text>
        <text class="ft" x="432" y="80">90°</text>
      </svg>
      <figcaption>Balra két megmaradó irány. Középen csak egy. Jobbra egy sem, mert minden vektor elfordul.</figcaption>
    </figure>
    <p><b>Két valós.</b> A $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$ gyökei 3 és 1. Két független irány van, bármely vektor fölbontható rájuk.</p>
    <p><b>Kétszeres.</b> A nyírásnál, $\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)$, mindkét gyök 1, irány viszont csak egy akad, a vízszintes. A fölbontás itt nem megy.</p>
    <p><b>Komplex.</b> A 90 fokos forgatásnál, $\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)$, a gyökök $\pm i.$ Valós sajátvektor nincs. A komplex sajátérték forgásra utal.</p>
    <p>A szimmetrikus mátrix kivétel: a sajátértékei mindig valósak, és a különbözőkhöz tartozó irányok merőlegesek egymásra. A merevségi mátrix ilyen. Hogy a három esetből milyen lengés lesz, azt <a href="#strogatz-31">A káosz rendje 62. lapjától</a> találod.</p>
    <span class="folio">34</span>
  </section>

  <!-- ===== 35. lap (bal): 2.4 hatványok ===== -->
  <section class="pg chap" data-name="2.4 · Hatványok és a domináns irány">
    <p class="kicker">2.4, hatványok</p>
    <h2>Sok lépés után</h2>
    <p class="dropcap">Alkalmazd ugyanazt a mátrixot újra és újra. Ha az egyik sajátérték nagyobb a másiknál, a vektor egy idő után ugyanarra mutat, szinte bárhonnan indítod.</p>
    <div class="formula">$$A^k v=c_1\lambda_1^k\,v_1+c_2\lambda_2^k\,v_2$$</div>
    <p>A képlet megmondja, miért. Bontsd föl a kezdő vektort a két sajátirányra. Az egyik rész lépésenként $\lambda_1$-szeresére nő, a másik $\lambda_2$-szeresére. Ha $|\lambda_1|$ a nagyobb, a másik rész lemarad.</p>
    <p>A $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$ mátrixnál 3 és 1 a két szorzó. Az (1, 0)-ból (2, 1), (5, 4), (14, 13) lesz. A két szám aránya már a harmadik lépésben 1,08, a nyolcadikban 1,0003.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:138px" role="img" aria-label="A v0 = 1,0 vektor lépései: 2,1; 5,4; 14,13; az irány az 1,1 felé tart">
        <rect class="fpanel" x="14" y="26" width="200" height="116" rx="4"/>
        <rect class="fpanel" x="226" y="26" width="240" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A LÉPÉSEK ÚTJA</text>
        <text class="flt" x="238" y="16">A HATVÁNYOK SORRENDE</text>
        <path class="fgl" d="M84 34V118M98 34V118M112 34V118M126 34V118M140 34V118M154 34V118M168 34V118M182 34V118M196 34V118M84 34H196M84 48H196M84 62H196M84 76H196M84 90H196M84 104H196M84 118H196"/>
        <path class="fax faxa" d="M68 118H208M84 132V32"/>
        <path d="M56 146L200 2" fill="none" stroke="#856022" stroke-width="1.6" stroke-dasharray="6 4"/>
        <path d="M91 118L98 111L119 90L182 27" fill="none" stroke="rgba(140,29,29,.5)" stroke-width="1.2"/>
        <circle class="fdot" cx="91" cy="118" r="2.6"/>
        <circle class="fdot" cx="98" cy="111" r="2.6"/>
        <circle class="fdot" cx="119" cy="90" r="2.6"/>
        <path class="fa1" d="M84 118L182 27"/>
        <circle class="fdot" cx="182" cy="27" r="3.2"/>
        <text class="fl" x="91" y="132" text-anchor="middle">0</text>
        <text class="fl" x="104" y="120">1</text>
        <text class="fl" x="125" y="98">2</text>
        <text class="fl" x="176" y="40" text-anchor="end">3</text>
        <circle class="fdot" cx="238" cy="46" r="2.6"/>
        <text class="fl" x="248" y="50">v₀ = (1, 0)</text>
        <circle class="fdot" cx="238" cy="64" r="2.6"/>
        <text class="fl" x="248" y="68">v₁ = A·v₀ = (2, 1)</text>
        <circle class="fdot" cx="238" cy="82" r="2.6"/>
        <text class="fl" x="248" y="86">v₂ = A·v₁ = (5, 4)</text>
        <circle class="fdot" cx="238" cy="100" r="2.6"/>
        <text class="fl" x="248" y="104">v₃ = A·v₂ = (14, 13)</text>
        <text class="flg" x="238" y="126">Aᵏ·v ≈ c₁·3ᵏ·(1, 1)</text>
      </svg>
      <figcaption>A lépések útja. Az arany szaggatott a domináns irány, az (1, 1).</figcaption>
    </figure>
    <p class="takeaway"><b>Így keresi a gép is</b>A legnagyobb sajátértéket ismételt szorzással szokás megkapni. Annál gyorsabb, minél nagyobb a két legnagyobb aránya. Ha csaknem egyformák, lassan áll be.</p>
    <span class="folio">35</span>
  </section>

  <!-- ===== 36. lap (jobb): 2.5 Fibonacci és az aranymetszés ===== -->
  <section class="pg chap" data-name="2.5 · Fibonacci és az aranymetszés">
    <p class="kicker">2.5, aranymetszés</p>
    <h2>Fibonacci és az aranymetszés</h2>
    <p class="dropcap">Kezdd két egyessel, és mindig add össze az utolsó kettőt: 1, 1, 2, 3, 5, 8, 13, 21. Tedd a két utolsó tagot egy vektorba, és a szabályból mátrix lesz.</p>
    <div class="formula">$$\begin{pmatrix}F_{k+1}\\F_k\end{pmatrix}=\begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_k\\F_{k-1}\end{pmatrix}$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Fibonacci-négyzetek 1, 1, 2, 3, 5 és a belőlük növő spirál">
        <rect class="fpanel" x="14" y="26" width="202" height="116" rx="4"/>
        <rect class="fpanel" x="228" y="26" width="238" height="116" rx="4"/>
        <text class="flt" x="26" y="16">FIBONACCI-NÉGYZETEK</text>
        <text class="flt" x="240" y="16">AZ ARÁNY A φ-HOZ TART</text>
        <rect class="fimg" x="50" y="48" width="70" height="70"/>
        <rect class="fimg" x="120" y="76" width="42" height="42"/>
        <rect class="fimg" x="134" y="48" width="28" height="28"/>
        <rect class="fimg" x="120" y="48" width="14" height="14"/>
        <rect class="fimg" x="120" y="62" width="14" height="14"/>
        <path class="fspiral" d="M50 48A70 70 0 0 0 120 118A42 42 0 0 0 162 76A28 28 0 0 0 134 48A14 14 0 0 0 120 62A14 14 0 0 0 134 76"/>
        <text class="fl" x="85" y="90" text-anchor="middle" style="font-size:14px">5</text>
        <text class="fl" x="141" y="103" text-anchor="middle">3</text>
        <text class="fl" x="148" y="67" text-anchor="middle">2</text>
        <text class="fl" x="127" y="60" text-anchor="middle" style="font-size:9px">1</text>
        <text class="fl" x="127" y="74" text-anchor="middle" style="font-size:9px">1</text>
        <circle class="fdot" cx="242" cy="46" r="2.4"/>
        <text class="fl" x="252" y="50">13 / 8 = 1,625</text>
        <circle class="fdot" cx="242" cy="64" r="2.4"/>
        <text class="fl" x="252" y="68">21 / 13 = 1,615</text>
        <circle class="fdot" cx="242" cy="82" r="2.4"/>
        <text class="fl" x="252" y="86">34 / 21 = 1,619</text>
        <path d="M252 112H448M252 107V117M448 107V117" style="fill:none;stroke:#5f492a;stroke-width:1.2"/>
        <path d="M370 104V120" style="fill:none;stroke:#856022;stroke-width:2"/>
        <circle class="fdot" cx="415" cy="112" r="2.4"/>
        <circle class="fdot" cx="350" cy="112" r="2.4"/>
        <circle class="fdot" cx="376" cy="112" r="2.4"/>
        <circle class="fdotg" cx="370" cy="112" r="3"/>
        <text class="flg" x="370" y="101" text-anchor="middle">φ = (1 + √5)/2 ≈ 1,618</text>
        <text class="ft" x="252" y="132" text-anchor="middle">1,60</text>
        <text class="ft" x="448" y="132" text-anchor="middle">1,63</text>
      </svg>
      <figcaption>Balra Fibonacci-oldalú négyzetek. Jobbra a szomszédos tagok aránya, egyszer fölötte, egyszer alatta.</figcaption>
    </figure>
    <p>A sajátértékek a $\lambda^2-\lambda-1=0$ gyökei: $\lambda_1=\frac{1+\sqrt5}2\approx1{,}618$ és $\lambda_2\approx-0{,}618.$ Az első az aranymetszés, a $\varphi.$</p>
    <p>A második nagysága 1-nél kisebb, ezért a hatása elfogy, és a szomszédos tagok aránya $\varphi$-hez tart. Mivel negatív, lépésenként előjelet vált. Innen van, hogy a 13/8 fölötte van, a 21/13 alatta, a 34/21 megint fölötte.</p>
    <p class="takeaway"><b>Más kezdet, ugyanaz az arány</b>Indulj bármelyik két pozitív számról ugyanezzel a szabállyal. Az arány akkor is 1,618 lesz. Nem a sorozaté, hanem a mátrixé.</p>
    <span class="folio">36</span>
  </section>

  <!-- ===== 37. lap (bal): 2.6 Markov-lánc ===== -->
  <section class="pg chap" data-name="2.6 · Markov-lánc: az egyensúly">
    <p class="kicker">2.6, Markov-lánc</p>
    <h2>Az egyensúly felé</h2>
    <p class="dropcap">Évente a városiak 10%-a falura költözik, a falusiak 20%-a városba. Hol áll meg?</p>
    <div class="formula">$$M=\begin{pmatrix}0{,}9&0{,}2\\0{,}1&0{,}8\end{pmatrix}$$</div>
    <p>Az első oszlop a városiaké, a második a falusiaké. Mindkettő összege 1, mert senki sem tűnik el. Az ilyen <i>Markov-mátrixnak</i> az egyik sajátértéke mindig 1. A hozzá tartozó eloszlás az, amelyik már nem változik.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:140px" role="img" aria-label="A városban élők aránya a 2/3-hoz tart">
        <rect class="fpanel" x="14" y="26" width="452" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A VÁROSBAN ÉLŐK ARÁNYA AZ ÉVEK SZERINT</text>
        <path class="fgl" d="M56 30V118M112 30V118M168 30V118M224 30V118M280 30V118M336 30V118M56 30H336M56 59.3H336M56 88.7H336"/>
        <path d="M56 30L84 38.8L112 44.9L140 49.3L168 52.3L196 54.4L224 55.9L252 56.9L280 57.6L308 58.2L336 58.5L336 59.3L56 59.3Z" fill="rgba(140,29,29,.10)"/>
        <path class="fax faxa" d="M42 118H354M56 134V30"/>
        <path d="M46 59.3H360" fill="none" stroke="#856022" stroke-width="1.6" stroke-dasharray="6 4"/>
        <path d="M56 30L84 38.8L112 44.9L140 49.3L168 52.3L196 54.4L224 55.9L252 56.9L280 57.6L308 58.2L336 58.5" fill="none" stroke="#8c1d1d" stroke-width="2"/>
        <circle class="fdot" cx="56" cy="30" r="2.8"/>
        <circle class="fdot" cx="84" cy="38.8" r="2.8"/>
        <circle class="fdot" cx="112" cy="44.9" r="2.8"/>
        <circle class="fdot" cx="140" cy="49.3" r="2.8"/>
        <circle class="fdot" cx="168" cy="52.3" r="2.8"/>
        <circle class="fdot" cx="196" cy="54.4" r="2.8"/>
        <circle class="fdot" cx="224" cy="55.9" r="2.8"/>
        <circle class="fdot" cx="252" cy="56.9" r="2.8"/>
        <circle class="fdot" cx="280" cy="57.6" r="2.8"/>
        <circle class="fdot" cx="308" cy="58.2" r="2.8"/>
        <circle class="fdot" cx="336" cy="58.5" r="2.8"/>
        <text class="fl" x="364" y="63">2/3</text>
        <text class="ft" x="50" y="34" text-anchor="end">1</text>
        <text class="ft" x="50" y="92" text-anchor="end">1/3</text>
        <text class="ft" x="50" y="122" text-anchor="end">0</text>
        <text class="ft" x="56" y="132" text-anchor="middle">0</text>
        <text class="ft" x="112" y="132" text-anchor="middle">2</text>
        <text class="ft" x="168" y="132" text-anchor="middle">4</text>
        <text class="ft" x="224" y="132" text-anchor="middle">6</text>
        <text class="ft" x="280" y="132" text-anchor="middle">8</text>
        <text class="ft" x="336" y="132" text-anchor="middle">10</text>
        <text class="flg" x="364" y="92">λ₂ = 0,7</text>
        <text class="ft" x="364" y="108">különbség ×0,7</text>
        <text class="ft" x="364" y="122">minden évben</text>
      </svg>
      <figcaption>Ha mindenki városban indul: 100%, 90%, 83% és így tovább, a kétharmad felé.</figcaption>
    </figure>
    <p>Egyensúlyban évente ugyanannyian mennek, mint jönnek: $0{,}1\,x=0{,}2\,y,$ vagyis kétszer annyi a városi. Az arány 2/3 és 1/3.</p>
    <p>A sebességet a másik sajátérték adja, a 0,7. Az eltérés évente ennyiszeresére csökken, kevesebb mint két év alatt feleződik. Tíz év után 68 és 32 százalék.</p>
    <p class="takeaway"><b>Ahonnan indulsz, elfelejtődik</b>Ha minden szám pozitív a mátrixban, a végeredmény nem függ a kezdettől. Mindenki faluról indulva is kétharmad lesz a városi.</p>
    <span class="folio">37</span>
  </section>

  <!-- ===== 38. lap (jobb): összefoglaló ===== -->
  <section class="pg chap" data-name="Összefoglaló · 2. fejezet">
    <p class="kicker">2. fejezet, összefoglaló</p>
    <h2>Ami ebből megmarad</h2>
    <ul class="sumlist">
      <li><b>Sajátvektor.</b> $Av=\lambda v.$ Az az irány, amelyet a mátrix nem fordít el.</li>
      <li><b>Sajátérték.</b> A nyúlás mértéke. A $\det(A-\lambda I)=0$ adja. Az összegük a nyom, a szorzatuk a determináns.</li>
      <li><b>Három eset.</b> Két irány, egy irány, vagy egy sem. A forgatásnak nincs valós sajátvektora.</li>
      <li><b>Hatvány.</b> Sok lépés után a legnagyobb nagyságú sajátérték iránya marad meg.</li>
      <li><b>Markov.</b> Az 1-hez tartozó sajátvektor az egyensúly. A másik sajátérték a sebesség.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>A $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$ mátrixot az (1, −1) vektorral indítod. Hová tart? Miért nem az (1, 1) felé?</li>
        <li>Mennyi a 90 fokos forgatás nyoma és determinánsa? Miért nem lehet két valós szám, amelynek ennyi az összege és a szorzata?</li>
        <li>Mi az egyensúlya a $\left(\begin{smallmatrix}0{,}8&0{,}2\\0{,}2&0{,}8\end{smallmatrix}\right)$ mátrixnak? Számolás nélkül is kitalálható.</li>
      </ol>
    </div>
    <span class="folio">38</span>
  </section>

  <!-- ===== 39. lap (bal): kísérlet útmutató ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató (2. fejezet)">
    <p class="kicker">kísérlet, útmutató</p>
    <h2>Mire figyelj a kísérletben?</h2>
    <p class="dropcap">Itt ugyanazt a mátrixot alkalmazzuk egymás után. A vörös nyíl a $k$-adik lépés, a pontok az előzők, az arany szaggatott a domináns irány.</p>
    <ol class="steps">
      <li><b>Nyújtás.</b> Vidd a $k$-t nulláról fölfelé. A nyíl néhány lépés alatt ráfordul az aranyvonalra, és onnan csak nő.</li>
      <li><b>Fibonacci.</b> $k=8$-nál a vektor (34, 21). A hányadosuk 1,619.</li>
      <li><b>Markov.</b> Tíz lépés után (0,68; 0,32). A nyíl alig változik, elérte az egyensúlyt.</li>
      <li><b>Forgatás.</b> A nyíl körbejár, és négy lépés után visszaér. Nincs irány, amelyre ráállhatna.</li>
    </ol>
    <p>Aztán rontsd el. A Nyújtásnál a $b$-t és a $c$-t vidd egyszerre nullához közel. A két sajátérték összeér, és a nyíl egyre lassabban talál irányt.</p>
    <p class="takeaway"><b>Mi dönti el a sebességet?</b>A két sajátérték aránya. Ha a kisebbik fele a nagyobbiknak, minden lépés felezi a hibát.</p>
    <span class="folio">39</span>
  </section>

  <!-- ===== 40. lap (jobb): kísérlet ===== -->
  <section class="pg demo-page" data-name="Kísérlet · A hatványok">
    <div class="demo-head"><h3>A hatványok</h3><span>húzd a csúszkákat</span></div>
    <div class="demo" data-demo="strang-b">
      <div class="dcv"><canvas aria-label="A mátrix hatványai: a vektor lépései és a sajátvektorok"></canvas></div>
      <div class="demo-ctl">
        <div class="chips" role="group" aria-label="Kész példák">
          <button class="chip on" type="button" data-preset="stretch">Nyújtás</button>
          <button class="chip" type="button" data-preset="fib">Fibonacci</button>
          <button class="chip" type="button" data-preset="markov">Markov</button>
          <button class="chip" type="button" data-preset="rotate">Forgatás</button>
        </div>
        <div class="rowc"><label for="sb-a">a</label><input id="sb-a" type="range" data-k="a" min="-2" max="2" step="0.05" value="2"><span class="val" data-v="a">2,00</span></div>
        <div class="rowc"><label for="sb-b">b</label><input id="sb-b" type="range" data-k="b" min="-2" max="2" step="0.05" value="1"><span class="val" data-v="b">1,00</span></div>
        <div class="rowc"><label for="sb-c">c</label><input id="sb-c" type="range" data-k="c" min="-2" max="2" step="0.05" value="1"><span class="val" data-v="c">1,00</span></div>
        <div class="rowc"><label for="sb-d">d</label><input id="sb-d" type="range" data-k="d" min="-2" max="2" step="0.05" value="2"><span class="val" data-v="d">2,00</span></div>
        <div class="rowc"><label for="sb-k">lépések (k)</label><input id="sb-k" type="range" data-k="k" min="0" max="10" step="1" value="4"><span class="val" data-v="k">4</span></div>
        <div class="readout"><span>sajátértékek: <b data-eig>—</b></span><span>v<sub>k</sub> $=$ <b data-vk>—</b></span></div>
      </div>
    </div>
    <p class="demo-note">Vörös nyíl: a k-adik lépés. Pontok: az előző lépések. Arany szaggatott: a domináns irány.</p>
    <span class="folio">40</span>
  </section>

`, 2);
