/* A tér nyelve: 1–4. fejezet, 3–42. lap. A címlapot és „A könyvről” oldalt az assets/konyvek.js adatai adják. */
KV.lapok("strang", String.raw`
  
  

  
  

  <!-- ===== 3. lap (bal): 1. fejezet nyitó ===== -->
  <section class="pg chap" data-name="1. fejezet · A mátrix mint mozgás">
    <p class="kicker">1. fejezet $\cdot $ lineáris leképezések</p>
    <h2>A mátrix mint mozgás</h2>
    <p class="dropcap">Vedd kezedbe a síkot, és mondd ki az utasítást: „a vízszintes irányt nyújtsd a kétszeresére, a függőlegest hagyd békén”. Ez a rövid utasítás mindent elmond, amit egy $2\times 2$-es mátrix jelent. A mátrix nem csupán számok halmaza, hanem gép: beadod neki a sík egy pontját, és más helyre teszi.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:150px" role="img" aria-label="Az egységnégyzet képe a 2 1, 0 1 mátrixszal: paralelogramma, területe 2">
        <rect class="fpanel" x="14" y="26" width="204" height="116" rx="4"/>
        <rect class="fpanel" x="252" y="26" width="214" height="116" rx="4"/>
        <text class="flt" x="26" y="16">EREDETI · EGYSÉGNÉGYZET</text>
        <path class="fgl" d="M56 40V124M84 40V124M112 40V124M140 40V124M168 40V124M56 40H168M56 68H168M56 96H168M56 124H168"/>
        <path class="fax faxa" d="M36 124H198M56 136V32"/>
        <rect class="fimg" x="56" y="96" width="28" height="28"/>
        <path class="fa1" d="M56 124H84"/>
        <path class="fa2" d="M56 124V96"/>
        <text class="fl" x="72" y="138" text-anchor="middle">e₁</text>
        <text class="fl" x="48" y="116" text-anchor="end">e₂</text>
        <text class="flt" x="264" y="16">A KÉPE · DET = 2</text>
        <path class="fgl" d="M282 40V124M310 40V124M338 40V124M366 40V124M394 40V124M282 40H394M282 68H394M282 96H394M282 124H394"/>
        <path class="fax faxa" d="M262 124H448M282 136V32"/>
        <path class="ford" d="M282 96H310V124H282Z"/>
        <path class="fimg" d="M282 124L338 124L366 96L310 96Z"/>
        <path class="fa1" d="M282 124H338"/>
        <path class="fa2" d="M282 124L310 96"/>
        <path class="fak" d="M338 124L366 96" style="stroke-dasharray:2 3;opacity:.65"/>
        <circle class="fdotg" cx="366" cy="96" r="3"/>
        <text class="fl" x="346" y="138" text-anchor="middle">(2, 0)</text>
        <text class="fl" x="296" y="88" text-anchor="middle">(1, 1)</text>
        <text class="fl" x="372" y="90">(3, 1)</text>
        <text class="ft" x="314" y="136">1</text>
        <text class="ft" x="386" y="136">3</text>
      </svg>
      <figcaption>A mátrix az egységnégyzetet paralelogrammává mozdítja. A két oszlop mondja meg, hova kerül a két egységvektor.</figcaption>
    </figure>
    <p>Strang könyvének egyik fő gondolata, hogy a mátrixszal végzett szorzás nem „számolás”, hanem <i>mozgás</i>. Ha ezt a képet magadévá teszed, a lineáris algebra többé nem képletek gyűjteménye lesz, hanem a tér tanulmányozása.</p>
    <p>Ebben a fejezetben lépésről lépésre építjük fel a képet: előbb a vektorok, aztán a mátrix oszlopai, majd a determináns és a nevezetes esetek, végül az, mi történik, ha két mozgást egymás után hajtunk végre. A fejezet végén a kísérlet és egy útmutató segít, hogy mindezt kézzel is kipróbáld.</p>
    <span class="folio">3</span>
  </section>

  <!-- ===== 4. lap (jobb): 1.1 vektorok ===== -->
  <section class="pg chap" data-name="1.1 · Mi az a vektor?">
    <p class="kicker">1.1 $\cdot $ vektorok</p>
    <h2>Mi az a vektor?</h2>
    <p class="dropcap">A vektor két szám, semmi több. A (3, 2) vektor azt jelenti: „menj 3 egységet jobbra, és 2 egységet felfelé”. Az origóból éppen a (3, 2) pontba érkezel; a nyíl csak a kényelem, a két szám már mindent elmond.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:142px" role="img" aria-label="Egy vektor: (3, 2). Összeadás: (2, 1) + (1, 3) = (3, 4)">
        <rect class="fpanel" x="14" y="26" width="204" height="116" rx="4"/>
        <rect class="fpanel" x="244" y="26" width="222" height="116" rx="4"/>
        <text class="flt" x="26" y="16">EGY VEKTOR: (3, 2)</text>
        <text class="flt" x="256" y="16">ÖSSZEADÁS · (2, 1) + (1, 3)</text>
        <path class="fgl" d="M52 40V124M80 40V124M108 40V124M136 40V124M164 40V124M52 40H164M52 68H164M52 96H164M52 124H164"/>
        <path class="fax faxa" d="M36 124H192M52 136V32"/>
        <path d="M52 68H136M136 68V124" style="fill:none;stroke:#856022;stroke-width:.9;stroke-dasharray:2 3;opacity:.7"/>
        <path class="fa1" d="M52 124L136 68"/>
        <circle class="fdot" cx="136" cy="68" r="3"/>
        <text class="fl" x="142" y="64">(3, 2)</text>
        <text class="ft" x="82" y="136">1</text>
        <text class="ft" x="110" y="136">2</text>
        <text class="ft" x="138" y="136">3</text>
        <text class="ft" x="47" y="100" text-anchor="end">1</text>
        <text class="ft" x="47" y="72" text-anchor="end">2</text>
        <path class="fgl" d="M286 36V128M309 36V128M332 36V128M355 36V128M378 36V128M286 36H378M286 59H378M286 82H378M286 105H378M286 128H378"/>
        <path class="fax faxa" d="M270 128H456M286 138V30"/>
        <path class="fak" d="M286 128L355 36"/>
        <path class="fa1" d="M286 128L332 105"/>
        <path class="fa2" d="M332 105L355 36"/>
        <circle class="fdot" cx="355" cy="36" r="3"/>
        <circle class="fdot" cx="332" cy="105" r="2.4"/>
        <text class="fl" x="302" y="119" text-anchor="middle">(2, 1)</text>
        <text class="fl" x="346" y="76" text-anchor="end">(1, 3)</text>
        <text class="fl" x="361" y="34">(3, 4)</text>
      </svg>
      <figcaption>Balra: egyetlen vektor. Jobbra: a (2, 1) lépés, majd az (1, 3) lépés egymás után — a végpont a (3, 4).</figcaption>
    </figure>
    <p>Leírhatsz vele helyet, elmozdulást, sebességet vagy erőt: a világban minden irány és méret két-három számmal megfogható.</p>
    <div class="formula">a + b $=$ $(a_1 +$ $b_1,$ &nbsp;a₂ + $b_2)$</div>
    <p>Az összeadás egymás után fűzött lépések. Előbb a (2, 1), majd az (1, 3): vízszintesen 2 + 1 $=$ 3-ig, függőlegesen 1 + 3 $=$ 4-ig jutsz, a végpont a (3, 4) — pontosan annyi, mintha a két nyilat egymás végére raknád.</p>
    <p>A számmal szorzás is egyszerű: <i>$2\cdot (2, 1)$ $= (4, 2)$</i> ugyanaz az irány, kétszer akkora lépés; <i>$-1\cdot (2, 1)$ $=$ $(-2,$ $-1)$</i> ugyanaz visszafelé. Az ilyen keverékeket hívjuk <i>lineáris kombinációnak</i> — a következő lapon már használni fogjuk.</p>
    <span class="folio">4</span>
  </section>

  <!-- ===== 5. lap (bal): 1.2 a mátrix oszlopai ===== -->
  <section class="pg chap" data-name="1.2 · A mátrix két oszlopa">
    <p class="kicker">1.2 $\cdot $ a mátrix</p>
    <h2>A mátrix két oszlopa</h2>
    <p class="dropcap">A mátrix négy száma nem négy valami, hanem két megérkezési pont. Az első oszlop megmondja, hova kerül az (1, 0) $=$ $e_1,$ a második, hova a (0, 1) $=$ $e_2.$</p>
    <p>Vedd a <span class="mat2"><span>2</span><span>1</span><span>0</span><span>1</span></span> mátrixot! Az első oszlop (2, 0): a jobbra mutató $e_1$ kétszeresére nyúlik. A második (1, 1): az $e_2$ ferdén jobbra dől.</p>
    <div class="formula">$A\cdot x$ $=$ $x_1\cdot $<b>első oszlop</b> + $x_2\cdot $<b>második oszlop</b></div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Az e1 és e2 egységvektor képe a 2 1, 0 1 mátrixszal">
        <rect class="fpanel" x="14" y="26" width="200" height="116" rx="4"/>
        <rect class="fpanel" x="244" y="26" width="222" height="116" rx="4"/>
        <text class="flt" x="26" y="16">EREDETI · e₁ ÉS e₂</text>
        <text class="flt" x="256" y="16">A KÉPE · ÚJ OSZLOPOK</text>
        <path class="fgl" d="M52 40V124M80 40V124M108 40V124M136 40V124M164 40V124M52 40H164M52 68H164M52 96H164M52 124H164"/>
        <path class="fax faxa" d="M36 124H192M52 136V32"/>
        <rect class="fimg" x="52" y="96" width="28" height="28"/>
        <path class="fa1" d="M52 124H80"/>
        <path class="fa2" d="M52 124V96"/>
        <text class="fl" x="68" y="116" text-anchor="middle">e₁</text>
        <text class="fl" x="44" y="112" text-anchor="end">e₂</text>
        <path class="fgl" d="M272 40V124M300 40V124M328 40V124M356 40V124M384 40V124M272 40H384M272 68H384M272 96H384M272 124H384"/>
        <path class="fax faxa" d="M256 124H456M272 138V32"/>
        <path class="ford" d="M272 96H300V124H272Z"/>
        <path class="fimg" d="M272 124L328 124L356 96L300 96Z"/>
        <path class="fa1" d="M272 124H328"/>
        <path class="fa2" d="M272 124L300 96"/>
        <path class="fak" d="M328 124L356 96" style="stroke-dasharray:2 3;opacity:.6"/>
        <path class="fak" d="M272 124L356 96"/>
        <circle class="fdotg" cx="356" cy="96" r="3"/>
        <text class="fl" x="330" y="138" text-anchor="middle">(2, 0)</text>
        <text class="fl" x="286" y="90" text-anchor="middle">(1, 1)</text>
        <text class="fl" x="362" y="90">(3, 1)</text>
      </svg>
      <figcaption>$e_1$ $\to  (2, 0),$ $e_2$ $\to  (1, 1),$ ezért az (1, 1) pont $\to  (3, 1).$</figcaption>
    </figure>
    <p>Minden pont képe a fenti képletből jön: az $x_1$ az első oszlop szorzója, az $x_2$ a másodiké. Az (1, 1) ponté: $1\cdot (2, 0) +$ $1\cdot (1, 1)$ $= (3, 1).$</p>
    <p>A leképezés <i>lineáris</i>: megőrzi az összeadást és a számmal szorzást. Ezért marad az origó a helyén, lesz egyenesből egyenes, és maradnak párhuzamosak a párhuzamosok.</p>
    <span class="folio">5</span>
  </section>

  <!-- ===== 6. lap (jobb): 1.3 determináns ===== -->
  <section class="pg chap" data-name="1.3 · A determináns: terület">
    <p class="kicker">1.3 $\cdot $ determináns</p>
    <h2>A determináns: a terület szorzója</h2>
    <p class="dropcap">Az egységnégyzet sarkai (0, 0), (1, 0), (1, 1), (0, 1), területe 1. A mátrix elmozdítja; a képe paralelogramma lesz. A determináns megmondja, hányszorosa a kép területe az eredetinek.</p>
    <div class="formula">det A $=$ $a\cdot d$ $-$ $b\cdot c$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Az egységnégyzet területe 1, a képé 2">
        <rect class="fpanel" x="14" y="26" width="204" height="116" rx="4"/>
        <rect class="fpanel" x="244" y="26" width="222" height="116" rx="4"/>
        <text class="flt" x="26" y="16">TERÜLET = 1</text>
        <text class="flt" x="256" y="16">A KÉPE · TERÜLET = 2</text>
        <path class="fgl" d="M56 32V116M84 32V116M112 32V116M140 32V116M168 32V116M56 32H168M56 60H168M56 88H168M56 116H168"/>
        <path class="fax faxa" d="M40 116H196M56 130V30"/>
        <rect class="fimg" x="56" y="88" width="28" height="28"/>
        <text class="fl" x="70" y="106" text-anchor="middle">1</text>
        <text class="fl" x="50" y="106" text-anchor="end">1</text>
        <text class="fl" x="70" y="136" text-anchor="middle">1</text>
        <path class="fgl" d="M282 32V116M310 32V116M338 32V116M366 32V116M394 32V116M282 32H394M282 60H394M282 88H394M282 116H394"/>
        <path class="fax faxa" d="M266 116H452M282 132V30"/>
        <path class="ford" d="M282 88H310V116H282Z"/>
        <path class="fimg" d="M282 116L338 116L366 88L310 88Z"/>
        <path d="M310 88V116" style="fill:none;stroke:#74531f;stroke-width:1.1;stroke-dasharray:3 2.5"/>
        <path d="M282 122V126H338V122" style="fill:none;stroke:#74531f;stroke-width:1.1"/>
        <text class="fl" x="304" y="106" text-anchor="end">h = 1</text>
        <text class="fl" x="310" y="137" text-anchor="middle">alap = 2</text>
      </svg>
      <figcaption>A determináns a terület szorzója: itt det $= 2,$ a kép területe $2\cdot 1$ $= 2.$</figcaption>
    </figure>
    <p>Miért ez a képlet? A paralelogramma oldalvektorai (a, c) és (b, d); területe $a\cdot d$ $-$ $b\cdot c.$ Ha az oldalak a tengelyek irányában maradnak, vagyis $b=c=0,$ a kép téglalap, és a területe $a\cdot d.$ Az általános képletben a $b\cdot c$ tag a ferdeség és az elfordulás hatását veszi számba.</p>
    <p>Ellenőrzés: det $=$ $2\cdot 1$ $-$ $1\cdot 0$ $= 2;$ a kép területe $2\cdot 1$ $= 2.$</p>
    <p class="takeaway"><b>A tanulság</b>A determináns a terület szorzója: értéke a nagyság, előjele a tájolás.</p>
    <span class="folio">6</span>
  </section>

  <!-- ===== 7. lap (bal): 1.4 előjel és nulla ===== -->
  <section class="pg chap" data-name="1.4 · Előjel, összelapulás, visszaút">
    <p class="kicker">1.4 $\cdot $ az előjel és a nulla</p>
    <h2>Előjel, nulla, visszaút</h2>
    <p class="dropcap">A determináns előjele tájékoztat. Ha pozitív, a körbejárás iránya marad. Ha negatív, a mozgás <i>tükröz</i>: a sík átfordul, mint egy kinyitott könyv lapja. A terület nagysága ilyenkor is |det|.</p>
    <p>Nulla determinánsnál a sík egyenesre vagy pontra lapul: információ vész el. A vetítés az x-tengelyre az (1, 2) és az (1, $-1)$ pontot is az (1, 0)-ba viszi.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:150px" role="img" aria-label="Tükrözés negatív determinánssal és vetítés nulla determinánssal">
        <rect class="fpanel" x="14" y="26" width="212" height="116" rx="4"/>
        <rect class="fpanel" x="244" y="26" width="222" height="116" rx="4"/>
        <text class="flt" x="26" y="16">TÜKRÖZÉS · DET = −1</text>
        <text class="flt" x="256" y="16">VETÍTÉS · DET = 0</text>
        <path class="fax faxa" d="M40 92H214M88 132V36"/>
        <path d="M100 64H128V92H100Z" class="ford"/>
        <path d="M100 64V120M128 64V120" style="fill:none;stroke:#856022;stroke-width:.9;stroke-dasharray:2 3;opacity:.75"/>
        <rect class="fimg" x="100" y="92" width="28" height="28"/>
        <path d="M154 68C172 82 172 102 154 116" style="fill:none;stroke:#8c1d1d;stroke-width:1.8;stroke-linecap:round;marker-end:url(#arrS)"/>
        <text class="fl" x="94" y="110" text-anchor="end">x-tengely</text>
        <path class="fax faxa" d="M258 100H456M286 138V34"/>
        <path d="M312 40V132" style="fill:none;stroke:#74531f;stroke-width:.9;stroke-dasharray:2 3;opacity:.65"/>
        <path class="fa1" d="M312 48V98"/>
        <path class="fa2" d="M312 126V102"/>
        <circle class="fdot" cx="312" cy="48" r="3"/>
        <circle class="fdot" cx="312" cy="126" r="3"/>
        <circle class="fdotg" cx="312" cy="100" r="4"/>
        <text class="fl" x="320" y="46">(1, 2)</text>
        <text class="fl" x="320" y="104">(1, 0)</text>
        <text class="fl" x="320" y="132">(1, −1)</text>
      </svg>
      <figcaption>Balra: negatív determináns — a sík tükröz. Jobbra: nulla determináns — a (1, 2) és a (1, $-1)$ pont is a (1, 0)-ba esik.</figcaption>
    </figure>
    <p>Ezért inverz mátrix csak <i>det A $\ne  0$</i> esetén van. A $2\times 2$-es képlet: a főátló elemei helyet cserélnek, a két ferde előjelet vált, és az egészet elosztjuk a determinánssal:</p>
    <div class="formula">$A^{-1}$ $= (1 /$ det A) $\cdot $ <span class="mat2"><span>d</span><span>$-b$</span><span>$-c$</span><span>a</span></span></div>
    <p>Az 1/det éppen a terület-változás reciproka: az inverz visszateszi a pontokat az eredeti helyükre.</p>
    <span class="folio">7</span>
  </section>

  <!-- ===== 8. lap (jobb): 1.5 öt alapmozgás ===== -->
  <section class="pg chap" data-name="1.5 · Öt alapmozgás">
    <p class="kicker">1.5 $\cdot $ öt alapmozgás</p>
    <h2>Öt alapmozgás</h2>
    <p class="dropcap">A kísérlet öt gombja ugyanezt az öt mozgást mutatja.</p>
    <table class="mtab">
      <thead><tr><th>mozgás</th><th>mátrix</th><th>det</th><th>mit látni</th></tr></thead>
      <tbody>
        <tr><td>Nyújtás</td><td><span class="mat2"><span>2</span><span>0</span><span>0</span><span>1</span></span></td><td class="n">2</td><td>terület $\times 2$</td></tr>
        <tr><td>Forgatás</td><td><span class="mat2"><span>0</span><span>$-1$</span><span>1</span><span>0</span></span></td><td class="n">1</td><td>minden elfordul</td></tr>
        <tr><td>Nyírás</td><td><span class="mat2"><span>1</span><span>1</span><span>0</span><span>1</span></span></td><td class="n">1</td><td>ferdén dől, terület marad</td></tr>
        <tr><td>Tükrözés</td><td><span class="mat2"><span>1</span><span>0</span><span>0</span><span>$-1$</span></span></td><td class="n">$-1$</td><td>a kép függőlegesen tükröződik</td></tr>
        <tr><td>Vetítés</td><td><span class="mat2"><span>1</span><span>0</span><span>0</span><span>0</span></span></td><td class="n">0</td><td>minden egy vonalra lapul</td></tr>
      </tbody>
    </table>
    <figure class="fig">
      <svg viewBox="0 0 480 122" style="max-height:122px" role="img" aria-label="A négyszög képe az öt mozgásnál">
        <g>
          <rect class="fpanel" x="10" y="22" width="86" height="80" rx="4"/>
          <rect class="fpanel" x="104" y="22" width="86" height="80" rx="4"/>
          <rect class="fpanel" x="198" y="22" width="86" height="80" rx="4"/>
          <rect class="fpanel" x="292" y="22" width="86" height="80" rx="4"/>
          <rect class="fpanel" x="386" y="22" width="86" height="80" rx="4"/>
        </g>
        <path class="fgl" d="M14 90H92M27 26V102M108 90H186M135 26V102M202 90H280M215 26V102M296 90H374M309 26V102M390 90H468M403 26V102"/>
        <text class="flt" x="53" y="13" text-anchor="middle">NYÚJTÁS</text>
        <text class="flt" x="147" y="13" text-anchor="middle">FORGATÁS</text>
        <text class="flt" x="241" y="13" text-anchor="middle">NYÍRÁS</text>
        <text class="flt" x="335" y="13" text-anchor="middle">TÜKRÖZÉS</text>
        <text class="flt" x="429" y="13" text-anchor="middle">VETÍTÉS</text>
        <rect class="fimg" x="27" y="76" width="56" height="14"/>
        <rect class="ford" x="27" y="76" width="28" height="14"/>
        <rect class="fimg" x="121" y="62" width="14" height="28"/>
        <rect class="ford" x="135" y="76" width="28" height="14"/>
        <path class="fimg" d="M215 90L243 90L257 76L229 76Z"/>
        <rect class="ford" x="215" y="76" width="28" height="14"/>
        <rect class="ford" x="309" y="76" width="28" height="14"/>
        <rect class="fseal" x="309" y="90" width="28" height="14"/>
        <rect class="ford" x="403" y="76" width="28" height="14"/>
        <path d="M403 90H431" fill="none" stroke="#856022" stroke-width="3.6" stroke-linecap="round"/>
        <circle class="fdotg" cx="403" cy="90" r="2.4"/>
        <circle class="fdotg" cx="431" cy="90" r="2.4"/>
        <text class="fl" x="53" y="117" text-anchor="middle">det = 2</text>
        <text class="fl" x="147" y="117" text-anchor="middle">det = 1</text>
        <text class="fl" x="241" y="117" text-anchor="middle">det = 1</text>
        <text class="fl" x="335" y="117" text-anchor="middle">det = −1</text>
        <text class="fl" x="429" y="117" text-anchor="middle">det = 0</text>
      </svg>
      <figcaption>A $2\times 1$-es téglalap képe az öt mozgásnál. A terület csak a det-tel változik.</figcaption>
    </figure>
    <p>A nyírás területe marad, a vetítésé nulla.</p>
    <p class="takeaway"><b>A tanulság</b>A determinánst nem kell fejből hinni: a négy számból kiszámolod, és megmondja, mi történik a területtel.</p>
    <span class="folio">8</span>
  </section>

  <!-- ===== 9. lap (bal): 1.6 egymás után ===== -->
  <section class="pg chap" data-name="1.6 · Két mozgás egymás után">
    <p class="kicker">1.6 $\cdot $ egymás után</p>
    <h2>Két mozgás egymás után</h2>
    <p class="dropcap">A valódi világban a mozgások egymás után jönnek: először elfordítod a térképet, aztán kinagyítod. Két mátrix szorzata ezt jelenti: <i>AB</i> $=$ először B, aztán A. A sorrend pedig nem mindegy.</p>
    <p>Legyen B a nyírás <span class="mat2"><span>1</span><span>1</span><span>0</span><span>1</span></span>, A pedig a tükrözés az x-tengelyre <span class="mat2"><span>1</span><span>0</span><span>0</span><span>$-1$</span></span>. Nézzük a (0, 1) pontot! Előbb B, aztán A: (0, 1) $\to  (1, 1)$ $\to  (1,$ $-1).$ Fordított sorrendben, előbb A, aztán B: (0, 1) $\to  (0,$ $-1)$ $\to $ $(-1,$ $-1).$</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:142px" role="img" aria-label="A (0, 1) pont képe két sorrendben: (1, -1) és (-1, -1)">
        <rect class="fpanel" x="14" y="26" width="212" height="116" rx="4"/>
        <rect class="fpanel" x="244" y="26" width="222" height="116" rx="4"/>
        <text class="flt" x="26" y="16">ELŐBB B, AZTÁN A</text>
        <text class="flt" x="256" y="16">ELŐBB A, AZTÁN B</text>
        <path class="fgl" d="M34 68V120M60 68V120M86 68V120M112 68V120M138 68V120M164 68V120M190 68V120M34 68H190M34 94H190M34 120H190"/>
        <path class="fax faxa" d="M28 94H212M86 136V32"/>
        <path class="fa1" d="M86 68H112"/>
        <path class="fa2" d="M112 68V120"/>
        <circle class="fdot" cx="86" cy="68" r="3"/>
        <circle class="fdot" cx="112" cy="68" r="2.6"/>
        <circle class="fdot" cx="112" cy="120" r="3.2"/>
        <text class="fl" x="80" y="60" text-anchor="end">(0, 1)</text>
        <text class="fl" x="117" y="58">(1, 1)</text>
        <text class="fl" x="118" y="126">(1, −1)</text>
        <text class="flg" x="99" y="82" text-anchor="middle">B</text>
        <text class="flg" x="105" y="102" text-anchor="end">A</text>
        <path class="fgl" d="M254 68V120M280 68V120M306 68V120M332 68V120M358 68V120M384 68V120M410 68V120M254 68H410M254 94H410M254 120H410"/>
        <path class="fax faxa" d="M248 94H450M306 136V32"/>
        <path class="fa1" d="M306 68V120"/>
        <path class="fa2" d="M306 120H280"/>
        <circle class="fdot" cx="306" cy="68" r="3"/>
        <circle class="fdot" cx="306" cy="120" r="2.6"/>
        <circle class="fdot" cx="280" cy="120" r="3.2"/>
        <text class="fl" x="312" y="58">(0, 1)</text>
        <text class="fl" x="312" y="128">(0, −1)</text>
        <text class="fl" x="276" y="138" text-anchor="end">(−1, −1)</text>
        <text class="flg" x="313" y="99">A</text>
        <text class="flg" x="293" y="113" text-anchor="middle">B</text>
      </svg>
      <figcaption>A (0, 1) pontból (1, $-1)$ vagy $(-1,$ $-1)$ lesz: a sorrend nem cserélhető fel.</figcaption>
    </figure>
    <p>Próbáld ki a szobában! Lépj hármat előre, aztán fordulj jobbra. Most fordulj előbb, és úgy lépj hármat: máshová érkezel. A mátrixszorzás: az új elemek sor-oszlop szorzatok, azaz A egy sora szorozva B egy oszlopával.</p>
    <p>Hol találkozol ezzel? A számítógépes grafika minden elforgatása, méretezése és tükrözése ilyen mátrix; a robotkar mozgása is. A fizikában a feszültség és az alakváltozás, a közgazdaságtanban a Leontief-féle ráfordítás–hozam modell — ugyanez a négy szám.</p>
    <span class="folio">9</span>
  </section>

  <!-- ===== 10. lap (jobb): összefoglaló ===== -->
  <section class="pg chap" data-name="Összefoglaló · 1. fejezet">
    <p class="kicker">1. fejezet $\cdot $ összefoglaló</p>
    <h2>Amit ebből a fejezetből magaddal viszel</h2>
    <ul class="sumlist">
      <li><b>Vektor</b>Két szám: mennyit jobbra, mennyit felfelé. Összeadni annyi, mint a lépéseket egymás után fűzni.</li>
      <li><b>Mátrix</b>Négy szám, azaz két oszlop. Az oszlopok megmondják, hova kerül $e_1$ és $e_2;$ minden más pont e két oszlop keveréke.</li>
      <li><b>Lineáris</b>Az origó marad, az egyenesből egyenes lesz, a párhuzamosok párhuzamosak maradnak.</li>
      <li><b>Determináns</b>det A $=$ ad $-$ bc, a terület szorzója. Negatív: tükrözés. Nulla: a sík összelapul, nincs inverz.</li>
      <li><b>Sorrend</b>AB azt jelenti: előbb B, aztán A. A sorrend nem cserélhető fel.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>A forgatás mátrixa a fenti 90 fokos eset. Hova kerül az (1, 0) vektor? Miért 1 a determinánsa?</li>
        <li>Egy mátrix determinánsa 3. Hányszorosára változik egy 5 $cm^2$-es alakzat területe? Mi van, ha −3?</li>
        <li>A fénykép is vetítés: a háromdimenziós világot egy síkra lapítja. Mi vész el ilyenkor?</li>
      </ol>
    </div>
    <span class="folio">10</span>
  </section>

  <!-- ===== 11. lap (bal): kísérlet útmutató ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató">
    <p class="kicker">kísérlet $\cdot $ útmutató</p>
    <h2>Hogyan olvasd a kísérletet</h2>
    <p class="dropcap">A következő lapon a mátrix működés közben látható. A kékes rács a sík képe, az arany négyzet az egységnégyzet képe, a szaggatott vonalak a sajátvektorok. Mozgasd a csúszkákat, és figyeld, hogyan változik a determináns!</p>
    <ol class="steps">
      <li><b>Nyújtás</b>a $=$ 1,8, d $=$ 0,7. A rács vízszintesen nyúlik, a det 1,26. Állítsd d-t 1,8-ra: minden irányban majdnem kétszeres (1,8-szoros) a nyújtás, det $=$ 3,24 $\approx $ 3,2.</li>
      <li><b>Forgatás</b>a $=$ 0,87, b $=$ $-0,5,$ c $=$ 0,5, d $=$ 0,87. A négyzet elfordul, a det csaknem 1 (0,76 + 0,25).</li>
      <li><b>Nyírás</b>a $= 1,$ d $= 1,$ c $= 0,$ b $=$ 0,9. A négyzet ferdén dől, de a det még mindig 1 — a terület marad.</li>
      <li><b>Tükrözés</b>d $=$ $-1.$ A det negatív lesz, a rács tükröződik.</li>
      <li><b>Vetítés</b>d $= 0.$ A det nulla, a sík egy vonalra lapul; a második sajátérték is nulla lesz, az $e_2$ iránya összenyomódik.</li>
    </ol>
    <p class="takeaway"><b>Jegyezd meg</b>A gombok ugyanazt az öt esetet adják, mint a táblázat. A det értéke mindig megmondja előre, mi történik a területtel.</p>
    <span class="folio">11</span>
  </section>

  <!-- ===== 12. lap (jobb): kísérlet ===== -->
  <section class="pg demo-page" data-name="Kísérlet · A mátrix mozgása">
    <div class="demo-head"><h3>A mátrix mozgása</h3><span>húzd a csúszkákat</span></div>
    <div class="demo" data-demo="strang-a">
      <div class="dcv"><canvas aria-label="A mátrixszal átalakított rács és egységnégyzet"></canvas></div>
      <div class="demo-ctl">
        <div class="chips" role="group" aria-label="Kész leképezések">
          <button class="chip on" type="button" data-preset="stretch">Nyújtás</button>
          <button class="chip" type="button" data-preset="rotate">Forgatás</button>
          <button class="chip" type="button" data-preset="shear">Nyírás</button>
          <button class="chip" type="button" data-preset="reflect">Tükrözés</button>
          <button class="chip" type="button" data-preset="project">Vetítés</button>
        </div>
        <div class="rowc"><label for="sa-a">a</label><input id="sa-a" type="range" data-k="a" min="-2" max="2" step="0.05" value="1.8"><span class="val" data-v="a">1,80</span></div>
        <div class="rowc"><label for="sa-b">b</label><input id="sa-b" type="range" data-k="b" min="-2" max="2" step="0.05" value="0"><span class="val" data-v="b">0,00</span></div>
        <div class="rowc"><label for="sa-c">c</label><input id="sa-c" type="range" data-k="c" min="-2" max="2" step="0.05" value="0"><span class="val" data-v="c">0,00</span></div>
        <div class="rowc"><label for="sa-d">d</label><input id="sa-d" type="range" data-k="d" min="-2" max="2" step="0.05" value="0.7"><span class="val" data-v="d">0,70</span></div>
        <div class="readout"><span>det A $=$ <b data-det>1,26</b></span><span>sajátértékek: <b data-eig>—</b></span></div>
      </div>
    </div>
    <p class="demo-note">A kékes rács a sík képe, az arany négyzet az egységnégyzet képe (területe a determináns), a szaggatott vonalak a sajátvektorok.</p>
    <span class="folio">12</span>
  </section>

  <!-- ===== 13. lap (bal): 2. fejezet nyitó ===== -->
  <section class="pg chap" data-name="2. fejezet · A sajátvektorok">
    <p class="kicker">2. fejezet $\cdot $ irányok, amelyek megmaradnak</p>
    <h2>A sajátvektorok</h2>
    <p class="dropcap">Rajzolj nyilakat egy gumilapra, és húzd meg a lapot átlósan. Szinte mindegyik nyíl más felé fog mutatni. Kettő viszont kitart: az átló irányú csak megnyúlik, a rá merőleges meg sem változik. Az ilyen kitartó irány a <i>sajátvektor</i>, a nyúlás mértéke pedig a <i>sajátérték</i>.</p>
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
      <figcaption>Balra: az egységnégyzet képe; az oldalai elfordulnak. Jobbra: az (1, 1) háromszorosára nyúlik, az (1, $-1)$ változatlan — ez a két sajátvektor.</figcaption>
    </figure>
    <p>A sajátvektorokból érthető meg igazán, mi történik, ha a mátrixot sokszor egymás után alkalmazzuk.</p>
    <p>Ebben a fejezetben: mi a sajátvektor és a sajátérték, hogyan számoljuk ki őket, mi történik a mátrix hatványaival $(A^k),$ miből lesz az aranymetszés, és miért nyugszik meg egy ismételt lépéssor. A végén megint kísérlet és útmutató segít.</p>
    <span class="folio">13</span>
  </section>

  <!-- ===== 14. lap (jobb): 2.1 sajátvektor és sajátérték ===== -->
  <section class="pg chap" data-name="2.1 · Sajátvektor és sajátérték">
    <p class="kicker">2.1 $\cdot $ sajátvektor és sajátérték</p>
    <h2>A megmaradó irány</h2>
    <p class="dropcap">A <span class="mat2"><span>2</span><span>1</span><span>1</span><span>2</span></span> mátrixnál A(1, 1) $= (3, 3):$ az (1, 1) ugyanabba az irányba mutat, csak háromszor olyan hosszú. Az (1, $-1)$ pedig: A(1, $-1)$ $= (1,$ $-1),$ változatlanul.</p>
    <div class="formula">$A\cdot v$ $=$ $\lambda \cdot v$</div>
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
      <figcaption>A [2 1; 1 2] mátrix két sajátvektora: az (1, 1) háromszorosára nyúlik, az (1, $-1)$ változatlan.</figcaption>
    </figure>
    <p>A <i>v</i> vektort sajátvektornak, a <i>$\lambda $</i> számot sajátértéknek hívjuk: a sajátvektor nem fordul el, a sajátérték a nyúlás mértéke. Pozitív $\lambda $ esetén az irány marad, negatív $\lambda $ esetén megfordul, nulla $\lambda $ esetén a vektor nullává zsugorodik.</p>
    <p>Próbáld ki egy harmadik iránnyal: az (1, 0)-ból (2, 1) lesz. Ez nem az eredeti számszorosa, tehát az (1, 0) nem sajátvektor.</p>
    <p class="takeaway"><b>A tanulság</b>A sajátvektor olyan irány, amelyet a mátrix nem fordít el, csak nyújt vagy zsugorít.</p>
    <span class="folio">14</span>
  </section>

  <!-- ===== 15. lap (bal): 2.2 számolás ===== -->
  <section class="pg chap" data-name="2.2 · A sajátérték kiszámítása">
    <p class="kicker">2.2 $\cdot $ számolás</p>
    <h2>Honnan jön a sajátérték?</h2>
    <p class="dropcap">Az $A\cdot v$ $=$ $\lambda \cdot v$ egyenletet átrendezzük: (A $-$ $\lambda I)\cdot v$ $= 0,$ ahol I az egységmátrix. Ennek akkor van nem nulla v megoldása, ha a determináns nulla: det(A $-$ $\lambda I)$ $= 0.$</p>
    <div class="formula">det(A $-$ $\lambda I)$ $=$ $\lambda ^2$ $-$ (a + $d)\cdot \lambda  +$ (ad $-$ bc) $= 0$</div>
    <p>A két gyök összege a <i>nyom</i> (a + d), szorzata a <i>determináns</i>. Ez kiváló ellenőrzés: ha a gyökök nem adják ki ezeket, hibáztál.</p>
    <p>Példa: A $=$ <span class="mat2"><span>3</span><span>1</span><span>2</span><span>4</span></span>. A nyom 7, a determináns 10, tehát $\lambda ^2$ $-$ $7\lambda  +$ 10 $= 0.$ A gyökök: $\lambda $ $= 2$ és $\lambda $ $= 5.$</p>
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
      <figcaption>A sajátérték ott van, ahol a det(A $-$ $\lambda I)$ nulla: a [3 1; 2 4] mátrixnál $\lambda $ $= 2$ és $\lambda $ $= 5.$</figcaption>
    </figure>
    <p>Ellenőrzés: $\lambda $ $=$ 5-nél A $-$ 5I $=$ <span class="mat2"><span>$-2$</span><span>1</span><span>2</span><span>$-1$</span></span>, és a (1, 2) vektort nullába viszi. A sajátvektor tehát (1, 2); a $\lambda $ $=$ 2-höz az (1, $-1)$ tartozik.</p>
    <span class="folio">15</span>
  </section>

  <!-- ===== 16. lap (jobb): 2.3 három eset ===== -->
  <section class="pg chap" data-name="2.3 · Valós, kétszeres, komplex">
    <p class="kicker">2.3 $\cdot $ három eset</p>
    <h2>Valós, kétszeres, komplex</h2>
    <p class="dropcap">A det(A $-$ $\lambda I)$ $= 0$ egyenlet másodfokú, ezért két gyöke van. Lehet két külön valós szám, egy kétszeres szám, vagy két komplex szám. Mindháromra jut egy mozgás a kísérletből.</p>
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
      <figcaption>Balra: két valós gyök (3 és 1), két megmaradó irány. Középen: a nyírásnál $\lambda $ $= 1$ kétszeres, egy irány marad. Jobbra: a $90^\circ $-os forgatásnak nincs valós sajátvektora.</figcaption>
    </figure>
    <p><b>Két valós.</b> A <span class="mat2"><span>2</span><span>1</span><span>1</span><span>2</span></span> mátrixnál $\lambda $ $= 3$ és $\lambda $ $= 1:$ két külön sajátvektor, az (1, 1) és az (1, $-1).$</p>
    <p><b>Kétszeres.</b> A nyírásnál <span class="mat2"><span>1</span><span>1</span><span>0</span><span>1</span></span> $\lambda $ $= 1$ kétszer. Csak egy irány marad, a vízszintes; a sík elcsúszik.</p>
    <p><b>Komplex.</b> A $90^\circ $-os forgatásnál <span class="mat2"><span>0</span><span>$-1$</span><span>1</span><span>0</span></span> $\lambda $ $=$ $\pm i.$ Valójában nincs valós sajátvektor: minden vektor elfordul.</p>
    <p>Ha a mátrix szimmetrikus (b $=$ c), a sajátértékek mindig valósak; ha a két sajátérték különböző, a sajátvektorok egymásra merőlegesek. Hogy mit jelent ez a három eset egy lengő szerkezetnél, azt <a href="#strogatz-31">A káosz rendje 62. lapjától</a> találod.</p>
    <span class="folio">16</span>
  </section>

  <!-- ===== 17. lap (bal): 2.4 hatványok ===== -->
  <section class="pg chap" data-name="2.4 · Hatványok és a domináns irány">
    <p class="kicker">2.4 $\cdot $ hatványok</p>
    <h2>Sok lépés után</h2>
    <p class="dropcap">Sok lépés után a vektor egyetlen irányba áll be: a legnagyobb abszolút értékű sajátértékhez tartozó sajátvektor irányába. Ez a domináns sajátvektor.</p>
    <div class="formula">$A^k\cdot v$ $\approx $ $c_1\cdot \lambda _1^k\cdot v_1$ &nbsp;&nbsp;ha&nbsp;&nbsp; |λ₁| &gt; |λ₂|</div>
    <p>Miért? Ha van két független valós sajátvektor, minden vektor a keverékük: v $=$ $c_1v_1 +$ $c_2v_2.$ Ekkor $A^kv$ $=$ $c_1\lambda _1^kv_1 +$ $c_2\lambda _2^kv_2;$ ha |λ₁| &gt; |λ₂|, az első tag elnyomja a másodikat.</p>
    <p>Példa: <span class="mat2"><span>2</span><span>1</span><span>1</span><span>2</span></span>, $\lambda _1$ $= 3,$ $\lambda _2$ $= 1.$ A $v_0$ $= (1, 0)$ $=$ $\tfrac12 (1, 1) +$ $\tfrac12 (1,$ $-1);$ egy lépés után (2, 1), kettő után (5, 4), három után (14, 13).</p>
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
      <figcaption>A $v_0$ lépései; az arany szaggatott vonal a (1, 1) sajátvektor iránya.</figcaption>
    </figure>
    <p>Az arány dönt: |λ| &lt; 1 esetén a tag elhalványul, |λ| &gt; 1 esetén nő.</p>
    <p class="takeaway"><b>A tanulság</b>Sok lépés után csak a legnagyobb abszolút értékű sajátérték tagja marad.</p>
    <span class="folio">17</span>
  </section>

  <!-- ===== 18. lap (jobb): 2.5 Fibonacci és az aranymetszés ===== -->
  <section class="pg chap" data-name="2.5 · Fibonacci és az aranymetszés">
    <p class="kicker">2.5 $\cdot $ aranymetszés</p>
    <h2>Fibonacci és az aranymetszés</h2>
    <p class="dropcap">A Fibonacci-sor: 1, 1, 2, 3, 5, 8, 13, 21, … Minden tag a két előző összege. A sor a <span class="mat2"><span>1</span><span>1</span><span>1</span><span>0</span></span> mátrix hatványaiból származik.</p>
    <p>A mátrix az (1, 0) vektort a sorba viszi: A(1, 0) $= (1, 1),$ $A^2(1, 0)$ $= (2, 1),$ $A^3(1, 0)$ $= (3, 2),$ $A^4(1, 0)$ $= (5, 3).$ Általában $A^k(1, 0)$ $=$ $(F_{k+1},$ $F_k).$</p>
    <p>A sajátértékek a $\lambda ^2$ $-$ $\lambda $ $- 1$ $= 0$ gyökei: $\lambda _1$ $= (1 +$ $\sqrt5)/2$ $\approx $ 1,618 és $\lambda _2$ $= (1$ $-$ $\sqrt5)/2$ $\approx $ $-0,618.$ Az első a görög $\phi ,$ az aranymetszés.</p>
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
      <figcaption>Fibonacci-négyzetek (1, 1, 2, 3, 5) és a belőlük növő spirál; a szomszédos tagok aránya φ-hez tart.</figcaption>
    </figure>
    <p>Mivel |λ₂| &lt; 1, a második tag elhalványul, és a szomszédos tagok aránya φ-hez tart: 13/8 $=$ 1,625; 21/13 $\approx $ 1,615; 34/21 $\approx $ 1,619.</p>
    <p class="takeaway"><b>A tanulság</b>Az aranymetszés a [1 1; 1 0] mátrix domináns sajátértéke: $\phi $ $\approx $ 1,618.</p>
    <span class="folio">18</span>
  </section>

  <!-- ===== 19. lap (bal): 2.6 Markov-lánc ===== -->
  <section class="pg chap" data-name="2.6 · Markov-lánc: az egyensúly">
    <p class="kicker">2.6 $\cdot $ Markov-lánc</p>
    <h2>Az egyensúly felé</h2>
    <p class="dropcap">Minden évben a városiak 10%-a a faluba költözik, a falusiak 20%-a a városba. A mátrix oszlopai ezt mondják ki: az első a városból indul, a második a faluból; az oszlopok összege 1.</p>
    <div class="formula">M $=$ <span class="mat2"><span>0,9</span><span>0,2</span><span>0,1</span><span>0,8</span></span></div>
    <p>Az ilyen mátrixot Markov-mátrixnak hívjuk. Van egy különleges sajátértéke: $\lambda _1$ $= 1;$ a hozzá tartozó sajátvektor adja az egyensúlyt. $M\cdot v$ $=$ v $\to $ $0,1\cdot x$ $=$ $0,2\cdot y$ $\to $ x $=$ 2y; x + y $= 1$ miatt <b>(2/3, 1/3)</b>.</p>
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
      <figcaption>A városban élők aránya a 2/3-hoz tart; a különbség évente 0,7-szeres.</figcaption>
    </figure>
    <p>Kezdetben mindenki a városban él: $v_0$ $= (1, 0).$ Egy év után (0,9; 0,1), tíz után (0,68; 0,32). A második sajátérték 0,7, ezért a különbség gyorsan elhalványul.</p>
    <p class="takeaway"><b>A tanulság</b>Ha a Markov-mátrix minden eleme pozitív, bármilyen kezdetből az egyensúlyhoz jutunk: a $\lambda =1$ tagja megmarad, a többi elhal.</p>
    <span class="folio">19</span>
  </section>

  <!-- ===== 20. lap (jobb): összefoglaló ===== -->
  <section class="pg chap" data-name="Összefoglaló · 2. fejezet">
    <p class="kicker">2. fejezet $\cdot $ összefoglaló</p>
    <h2>Amit ebből a fejezetből magaddal viszel</h2>
    <ul class="sumlist">
      <li><b>Sajátvektor</b>Av $=$ $\lambda v.$ Olyan nem nulla vektor, amelynek a képe önmaga számszorosa.</li>
      <li><b>Sajátérték</b>A nyúlás mértéke. A det(A $-$ $\lambda I)$ $= 0$ adja; a gyökök összege a nyom (a + d), szorzata a determináns.</li>
      <li><b>Három eset</b>Két valós, kétszeres vagy komplex. A tiszta forgatásnak nincs valós sajátvektora.</li>
      <li><b>Hatvány</b>$A^kv$ a domináns sajátvektor felé fordul, mert |λ₁| &gt; |λ₂|. Az aranymetszés a [1 1; 1 0] mátrix sajátértéke.</li>
      <li><b>Markov</b>Az oszlopok összege 1; a $\lambda $ $=$ 1-hez tartozó sajátvektor az egyensúly, a többi tag elhalványul.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>A [2 1; 1 2] mátrixnál miért a (1, 1) a domináns irány? Mi a második sajátvektor?</li>
        <li>Miért nincs a $90^\circ $-os forgatásnak valós sajátvektora? Mi a determinánsa és a nyoma?</li>
        <li>A [0,8 0,2; 0,2 0,8] mátrixnál mi az egyensúly? Miért 1 a sajátérték?</li>
      </ol>
    </div>
    <span class="folio">20</span>
  </section>

  <!-- ===== 21. lap (bal): kísérlet útmutató ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató (2. fejezet)">
    <p class="kicker">kísérlet $\cdot $ útmutató</p>
    <h2>Hogyan olvasd a kísérletet</h2>
    <p class="dropcap">A következő lapon ugyanazt a mátrixot alkalmazzuk újra és újra. A vörös nyíl a <i>k</i>. lépés vektora, a kis pontok az előző lépések, az arany szaggatott vonal a domináns sajátvektor. A csúszkákkal a mátrixot és a lépések számát állítod.</p>
    <ol class="steps">
      <li><b>Nyújtás</b>a $= 2,$ b $= 1,$ c $= 1,$ d $= 2.$ Állítsd k-t 0-ról 6-ra! A (1, 0) vektor a (1, 1) felé fordul: ez a domináns sajátvektor $(\lambda _1$ $= 3).$ A második tag $(\lambda _2$ $= 1)$ elhalványul.</li>
      <li><b>Fibonacci</b>a $= 1,$ b $= 1,$ c $= 1,$ d $= 0.$ k $= 8:$ a vektor (34, 21). A két szám aránya az aranymetszéshez tart.</li>
      <li><b>Markov</b>a $=$ 0,9, b $=$ 0,2, c $=$ 0,1, d $=$ 0,8. k $=$ 10: a (2/3, 1/3) egyensúly közelében járunk; $\lambda _1$ $= 1.$</li>
      <li><b>Forgatás</b>a $= 0,$ b $=$ $-1,$ c $= 1,$ d $= 0.$ A vektor körbe jár, nem áll be: nincs valós sajátvektor.</li>
    </ol>
    <p class="takeaway"><b>Jegyezd meg</b>A gombok a fejezet négy fő esetét adják. A k csúszka mutatja meg, mi történik sok lépés után.</p>
    <span class="folio">21</span>
  </section>

  <!-- ===== 22. lap (jobb): kísérlet ===== -->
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
    <p class="demo-note">A vörös nyíl a k. lépés vektora, a pontok az előző lépések. A szaggatott vonalak a sajátvektorok; az arany a domináns.</p>
    <span class="folio">22</span>
  </section>

  <!-- ===== 23. lap (bal): 3. fejezet nyitó ===== -->
  <section class="pg chap" data-name="3. fejezet · A négy altér">
    <p class="kicker">3. fejezet $\cdot $ altér, rang, megoldás</p>
    <h2>A négy altér</h2>
    <p class="dropcap">A mátrix nemcsak mozgat: meg is őrzi a szerkezetet. Két különleges halmaz tartozik hozzá. Az első azokat a vektorokat gyűjti, amelyeket nullába visz — ez a nulla tér. A második azokat, amelyeket előállít — ez az oszlopok tere. A kettő együtt mondja meg, mi történik az $A\cdot x$ $=$ b egyenlettel.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Balra a nulla tér egy egyenes: az A a rajta lévő vektorokat nullába viszi. Jobbra az oszlopok tere egy egyenes; a rajta lévő b-hez van megoldás">
        <rect class="fpanel" x="14" y="26" width="214" height="116" rx="4"/>
        <rect class="fpanel" x="252" y="26" width="214" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A NULLA TÉR: A·x = 0</text>
        <text class="flt" x="264" y="16">AZ OSZLOPOK TERE: A·x = b</text>
        <path class="fgl" d="M50 46V126M70 46V126M90 46V126M110 46V126M130 46V126M150 46V126M170 46V126M50 46H170M50 66H170M50 86H170M50 106H170M50 126H170"/>
        <path class="fax faxa" d="M36 86H192M110 134V34"/>
        <path d="M58 60L162 112" fill="none" stroke="#8c1d1d" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M110 86L58 60"/>
        <circle class="fdot" cx="110" cy="86" r="2.6"/>
        <text class="flg" x="30" y="42">A·n = 0</text>
        <text class="fl" x="116" y="124" text-anchor="middle">nulla tér N(A)</text>
        <path class="fgl" d="M286 46V126M306 46V126M326 46V126M346 46V126M366 46V126M386 46V126M406 46V126M426 46V126M286 46H426M286 66H426M286 86H426M286 106H426M286 126H426"/>
        <path class="fax faxa" d="M270 86H452M346 134V34"/>
        <path d="M286 116L426 46" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <circle class="fdotg" cx="406" cy="56" r="3.4"/>
        <circle class="fdot" cx="386" cy="96" r="3.4"/>
        <text class="fl" x="412" y="54">b</text>
        <text class="fl" x="392" y="106">b′</text>
        <text class="flg" x="264" y="136">C(A): egy egyenes</text>
      </svg>
      <figcaption>A [2 4; 1 2] mátrixnál a nulla tér (vörös) egy egyenes a bemeneten, az oszlopok tere (arany) egy egyenes a kimeneten.</figcaption>
    </figure>
    <p>A négy altér Strang kedvenc képe: az oszlopok tere, a nulla tér, a sorok tere és a bal oldali nulla tér. Ezek együtt írják le a mátrix működését.</p>
    <p>Ebben a fejezetben: mi az altér, mi az oszlopok tere és a nulla tér, hogyan méri a rang a méretet, mi a bázis és a dimenzió, és hogyan áll össze az összes megoldás. A végén megint kísérlet és útmutató segít.</p>
    <span class="folio">23</span>
  </section>

  <!-- ===== 24. lap (jobb): 3.1 altér ===== -->
  <section class="pg chap" data-name="3.1 · Mi az altér?">
    <p class="kicker">3.1 $\cdot $ altér</p>
    <h2>Mi az altér?</h2>
    <p class="dropcap">Az altér a sík egy része, amely maga is térként viselkedik: zárt a vektorok összeadására és a számmal szorzásra. Ha két vektor benne van, a keverékük is benne van. Ezért minden altér tartalmazza az origót.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:150px" role="img" aria-label="A síkban háromféle altér van: az origó, az origón átmenő egyenes és az egész sík">
        <rect class="fpanel" x="10" y="26" width="148" height="116" rx="4"/>
        <rect class="fpanel" x="166" y="26" width="148" height="116" rx="4"/>
        <rect class="fpanel" x="322" y="26" width="148" height="116" rx="4"/>
        <text class="flt" x="84" y="16" text-anchor="middle">CSAK AZ ORIGÓ</text>
        <text class="flt" x="240" y="16" text-anchor="middle">EGY EGYENES</text>
        <text class="flt" x="396" y="16" text-anchor="middle">AZ EGÉSZ SÍK</text>
        <path class="fgl" d="M36 54H132M36 70H132M36 86H132M36 102H132M36 118H132M52 54V118M68 54V118M84 54V118M100 54V118M116 54V118"/>
        <path class="fax faxa" d="M24 86H144M84 128V36"/>
        <circle class="fdot" cx="84" cy="86" r="3.6"/>
        <text class="fl" x="84" y="137" text-anchor="middle">0 dimenzió</text>
        <path class="fgl" d="M176 54H304M176 70H304M176 86H304M176 102H304M176 118H304M192 54V118M208 54V118M224 54V118M240 54V118M256 54V118M272 54V118M288 54V118"/>
        <path class="fax faxa" d="M180 86H300M240 128V36"/>
        <path d="M176 118L304 54" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <text class="fl" x="240" y="137" text-anchor="middle">1 dimenzió</text>
        <path class="fgl" d="M340 54H452M340 70H452M340 86H452M340 102H452M340 118H452M356 54V118M372 54V118M388 54V118M404 54V118M420 54V118M436 54V118"/>
        <rect x="340" y="54" width="112" height="64" rx="2" fill="rgba(201,164,92,.26)" stroke="#856022" stroke-width="1.6"/>
        <path class="fax faxa" d="M334 86H458M396 128V36"/>
        <circle class="fdotg" cx="396" cy="86" r="3.2"/>
        <text class="fl" x="396" y="137" text-anchor="middle">2 dimenzió</text>
      </svg>
      <figcaption>A síkban csak háromféle altér van: az origó (0 dimenzió), az origón átmenő egyenes (1) és az egész sík (2).</figcaption>
    </figure>
    <p>A <i>dimenzió</i> azt mondja meg, hány független irányt kell megadni az altérhez. A pontnak nulla, az egyenesnek egy, a síknak két iránya van.</p>
    <p>Egy eltolt egyenes viszont nem altér: nem megy át az origón, és két pontjának összege kilóg belőle. A nulla vektor nélkül nincs értelme az altérnek.</p>
    <p class="takeaway"><b>A tanulság</b>Az altér zárt a lineáris kombinációra, ezért mindig átmegy az origón.</p>
    <span class="folio">24</span>
  </section>

  <!-- ===== 25. lap (bal): 3.2 oszlopok tere ===== -->
  <section class="pg chap" data-name="3.2 · Az oszlopok tere">
    <p class="kicker">3.2 $\cdot $ az oszlopok tere</p>
    <h2>Amit a mátrix előállít</h2>
    <p class="dropcap">A mátrix minden vektort az oszlopai keverékeként állít elő: $A\cdot x$ $=$ $x_1\cdot a_1 +$ $x_2\cdot a_2.$ Az oszlopok összes lineáris kombinációját a mátrix <i>oszlopainak terének</i> vagy képterének hívjuk.</p>
    <div class="formula">$A\cdot x$ $=$ b megoldható $\Leftrightarrow $ b $\in $ C(A)</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:138px" role="img" aria-label="Balra b a képtérben: van megoldás. Jobbra b kívül: nincs megoldás.">
        <rect class="fpanel" x="14" y="26" width="216" height="116" rx="4"/>
        <rect class="fpanel" x="242" y="26" width="226" height="116" rx="4"/>
        <text class="flt" x="26" y="16">VAN MEGOLDÁS: b ∈ C(A)</text>
        <text class="flt" x="254" y="16">NINCS MEGOLDÁS: b NINCS A KÉPEN</text>
        <path class="fgl" d="M36 46V126M56 46V126M76 46V126M96 46V126M116 46V126M136 46V126M156 46V126M176 46V126M196 46V126M36 46H196M36 66H196M36 86H196M36 106H196M36 126H196"/>
        <path class="fax faxa" d="M26 86H214M116 134V36"/>
        <path d="M36 126L196 46" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M116 86L156 66"/>
        <circle class="fdotg" cx="156" cy="66" r="3.4"/>
        <text class="fl" x="122" y="52">b = (2, 1)</text>
        <text class="flg" x="40" y="122">C(A): egy egyenes</text>
        <path class="fgl" d="M272 46V126M292 46V126M312 46V126M332 46V126M352 46V126M372 46V126M392 46V126M412 46V126M432 46V126M272 46H432M272 66H432M272 86H432M272 106H432M272 126H432"/>
        <path class="fax faxa" d="M258 86H456M352 134V36"/>
        <path d="M272 126L432 46" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M352 86L372 66"/>
        <circle class="fdot" cx="372" cy="66" r="3.4"/>
        <text class="fl" x="380" y="62">b = (1, 1)</text>
        <text class="flg" x="276" y="122">C(A): egy egyenes</text>
      </svg>
      <figcaption>A [2 4; 1 2] mátrix képe az y $=$ x/2 egyenes. A (2, 1) a képen van, van megoldás; az (1, 1) nincs rajta, nincs megoldás.</figcaption>
    </figure>
    <p>A példában a mátrix <span class="mat2"><span>2</span><span>4</span><span>1</span><span>2</span></span>: az oszlopok (2, 1) és (4, 2), a második éppen kétszerese az elsőnek. A képtér egyetlen egyenes: az egész sík egy egyenesbe nyomódik.</p>
    <p>Ha a két oszlop független irány, a képtér az egész sík, és minden b-hez van megoldás. A determináns ezt méri: det $\ne  0$ esetén a képtér sík, det $= 0$ esetén legfeljebb egyenes.</p>
    <p class="takeaway"><b>A tanulság</b>Az $A\cdot x$ $=$ b egyenletnek pontosan akkor van megoldása, ha b az oszlopok terében van.</p>
    <span class="folio">25</span>
  </section>

  <!-- ===== 26. lap (jobb): 3.3 nulla tér ===== -->
  <section class="pg chap" data-name="3.3 · A nulla tér">
    <p class="kicker">3.3 $\cdot $ a nulla tér</p>
    <h2>Amit a mátrix nullába visz</h2>
    <p class="dropcap">A nulla tér azokból a vektorokból áll, amelyeket a mátrix nullába visz: $A\cdot x$ $= 0.$ Itt is altérről van szó: ha $A\cdot x$ $= 0$ és $A\cdot y$ $= 0,$ akkor $A\cdot (x +$ y) $= 0$ és $A\cdot (c\cdot x)$ $= 0$ is.</p>
    <div class="formula">N(A) $= \{ x : A \cdot x = 0 \}$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:138px" role="img" aria-label="Balra a nulla tér egy egyenes: A·n = 0. Jobbra a sík képe egyetlen egyenes.">
        <rect class="fpanel" x="14" y="26" width="214" height="116" rx="4"/>
        <rect class="fpanel" x="242" y="26" width="226" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A NULLA TÉR: A·n = 0</text>
        <text class="flt" x="254" y="16">A KÉPE EGY EGYENES</text>
        <path class="fgl" d="M50 46V126M70 46V126M90 46V126M110 46V126M130 46V126M150 46V126M170 46V126M50 46H170M50 66H170M50 86H170M50 106H170M50 126H170"/>
        <path class="fax faxa" d="M36 86H192M110 134V34"/>
        <path d="M56 56L176 116" fill="none" stroke="#8c1d1d" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M110 86L52 56"/>
        <text class="flg" x="34" y="46">A·n = 0</text>
        <text class="fl" x="116" y="124" text-anchor="middle">nulla tér N(A)</text>
        <path class="fgl" d="M270 36V122M290 36V122M310 36V122M330 36V122M350 36V122M370 36V122M390 36V122M410 36V122M430 36V122M450 36V122M250 56H460M250 76H460M250 96H460M250 116H460"/>
        <path class="fax faxa" d="M250 116H462M300 132V34"/>
        <path d="M258 137L462 35" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M300 116L340 96"/>
        <path class="fa2" d="M300 116L380 76"/>
        <text class="flg" x="260" y="42">C(A): y = x/2</text>
        <text class="fl" x="346" y="108">a₁</text>
        <text class="fl" x="386" y="88">a₂</text>
      </svg>
      <figcaption>Balra: a $(-2, 1)$ irányú vektorokat a mátrix nullába viszi. Jobbra: a sík képe egyetlen egyenes; az oszlopok (2, 1) és (4, 2) ugyanarra mutatnak.</figcaption>
    </figure>
    <p>A példában <span class="mat2"><span>2</span><span>4</span><span>1</span><span>2</span></span>: a 2x + 4y $= 0$ egyenletből x $=$ $-2y,$ tehát a nulla tér a $(-2, 1)$ irányú egyenes. A rajta lévő vektorok mind nullába esnek.</p>
    <p>Ha a determináns nem nulla, a mátrix semmit sem tüntet el: a nulla tér csak az origóból áll. A nulla tér mérete azt mutatja, mennyi információt veszít a mátrix.</p>
    <p class="takeaway"><b>A tanulság</b>A nulla tér azokból a vektorokból áll, amelyeket a mátrix eltüntet: $A\cdot x$ $= 0.$</p>
    <span class="folio">26</span>
  </section>

  <!-- ===== 27. lap (bal): 3.4 rang ===== -->
  <section class="pg chap" data-name="3.4 · Mekkora a kép?">
    <p class="kicker">3.4 $\cdot $ rang</p>
    <h2>Mekkora a kép?</h2>
    <p class="dropcap">A rang annak a mértéke, hány független irányt készít a mátrix: az oszlopok terének a dimenziója. A $2\times 2$-es mátrix rangja háromféle lehet: 2, 1 vagy 0.</p>
    <div class="formula">rang(A) + dim N(A) $= 2$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:138px" role="img" aria-label="Rang 2: sík. Rang 1: egyenes. Rang 0: pont.">
        <rect class="fpanel" x="10" y="26" width="148" height="116" rx="4"/>
        <rect class="fpanel" x="166" y="26" width="148" height="116" rx="4"/>
        <rect class="fpanel" x="322" y="26" width="148" height="116" rx="4"/>
        <text class="flt" x="84" y="16" text-anchor="middle">RANG 2</text>
        <text class="flt" x="240" y="16" text-anchor="middle">RANG 1</text>
        <text class="flt" x="396" y="16" text-anchor="middle">RANG 0</text>
        <path class="fgl" d="M26 46H142M26 62H142M26 78H142M26 94H142M26 110H142M26 126H142M42 46V126M58 46V126M74 46V126M90 46V126M106 46V126M122 46V126"/>
        <path class="fax faxa" d="M26 96H142M84 130V38"/>
        <path class="fimg" d="M84 96L116 80L132 48L100 64Z"/>
        <path class="fa1" d="M84 96L116 80"/>
        <path class="fa2" d="M84 96L100 64"/>
        <text class="fl" x="84" y="137" text-anchor="middle">képtér: sík</text>
        <path class="fgl" d="M182 46H298M182 62H298M182 78H298M182 94H298M182 110H298M182 126H298M198 46V126M214 46V126M230 46V126M246 46V126M262 46V126M278 46V126"/>
        <path class="fax faxa" d="M182 96H298M240 130V38"/>
        <path d="M184 124L296 68" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M240 96L272 80"/>
        <path class="fa2" d="M240 96L296 68"/>
        <text class="fl" x="240" y="137" text-anchor="middle">képtér: egyenes</text>
        <path class="fgl" d="M338 46H454M338 62H454M338 78H454M338 94H454M338 110H454M338 126H454M354 46V126M370 46V126M386 46V126M402 46V126M418 46V126M434 46V126"/>
        <path class="fax faxa" d="M338 86H454M396 130V38"/>
        <circle class="fdot" cx="396" cy="86" r="4"/>
        <text class="fl" x="396" y="137" text-anchor="middle">képtér: pont</text>
      </svg>
      <figcaption>A rang az oszlopok terének dimenziója: 2 (sík), 1 (egyenes) vagy 0 (csak az origó). A nulla tér mérete ezzel éppen 2-re egészül ki.</figcaption>
    </figure>
    <p><b>Rang 2:</b> det $\ne  0,$ az oszlopok függetlenek, a képtér az egész sík, a nulla tér csak az origó. <b>Rang 1:</b> det $= 0,$ az oszlopok egy egyenesen, a nulla tér egy egyenes. <b>Rang 0:</b> a nullmátrix mindent az origóba visz.</p>
    <p>A formula szerint a rang és a nulla tér mérete mindig 2-re egészül ki: ami irány a bemeneten elvész, az a nulla térben van; ami megmarad, az a képtér. A sorok tere ugyanannyi független irányt ad, mint az oszlopok tere.</p>
    <p class="takeaway"><b>A tanulság</b>Rang $=$ a képtér mérete; rang + a nulla tér mérete $= 2.$</p>
    <span class="folio">27</span>
  </section>

  <!-- ===== 28. lap (jobb): 3.5 bázis és dimenzió ===== -->
  <section class="pg chap" data-name="3.5 · Független irányok">
    <p class="kicker">3.5 $\cdot $ bázis és dimenzió</p>
    <h2>Független irányok</h2>
    <p class="dropcap">Egy altér leírásához elég néhány vektor, amelyek kifeszítik, de egyik sem keveréke a többinek. Az ilyen független vektorok halmaza a <i>bázis</i>; a bázis elemszáma a <i>dimenzió</i>.</p>
    <div class="formula">bázis $=$ független + kifeszít &nbsp;·&nbsp; dimenzió $=$ bázis elemszáma</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:138px" role="img" aria-label="Balra két független vektor kifeszítik a síkot. Jobbra a harmadik vektor nem új irány.">
        <rect class="fpanel" x="14" y="26" width="216" height="116" rx="4"/>
        <rect class="fpanel" x="242" y="26" width="226" height="116" rx="4"/>
        <text class="flt" x="26" y="16">BÁZIS: KÉT FÜGGETLEN IRÁNY</text>
        <text class="flt" x="254" y="16">NEM BÁZIS: v₃ = v₁ + v₂</text>
        <path class="fgl" d="M30 46H206M30 62H206M30 78H206M30 94H206M30 110H206M30 126H206M46 46V126M62 46V126M78 46V126M94 46V126M110 46V126M126 46V126M142 46V126M158 46V126M174 46V126M190 46V126"/>
        <path class="fax faxa" d="M30 92H212M116 132V38"/>
        <path class="fimg" d="M116 92L148 76L164 44L132 60Z"/>
        <path class="fa1" d="M116 92L148 76"/>
        <path class="fa2" d="M116 92L132 60"/>
        <text class="fl" x="152" y="90">v₁</text>
        <text class="fl" x="122" y="56" text-anchor="end">v₂</text>
        <text class="fl" x="122" y="137" text-anchor="middle">bázis: 2 dimenzió</text>
        <path class="fgl" d="M258 46H456M258 62H456M258 78H456M258 94H456M258 110H456M258 126H456M274 46V126M290 46V126M306 46V126M322 46V126M338 46V126M354 46V126M370 46V126M386 46V126M402 46V126M418 46V126M434 46V126"/>
        <path class="fax faxa" d="M258 100H456M286 132V36"/>
        <path d="M326 80L346 60" fill="none" stroke="rgba(72,53,31,.6)" stroke-width="1.3" stroke-dasharray="3 3"/>
        <path d="M306 80L346 60" fill="none" stroke="rgba(72,53,31,.6)" stroke-width="1.3" stroke-dasharray="3 3"/>
        <path class="fa1" d="M286 100L326 80"/>
        <path class="fa2" d="M286 100L306 80"/>
        <path class="fak" d="M286 100L346 60"/>
        <text class="fl" x="330" y="94">v₁</text>
        <text class="fl" x="300" y="94" text-anchor="end">v₂</text>
        <text class="fl" x="352" y="56">v₃</text>
        <text class="fl" x="355" y="137" text-anchor="middle">csak 2 független irány</text>
      </svg>
      <figcaption>Balra: a (2, 1) és az (1, 2) független, együtt kifeszítik a síkot. Jobbra: az (1, 1), a (2, 1) és az összegük, a (3, 2) együtt nem bázis — a harmadik nem új irány.</figcaption>
    </figure>
    <p>A (2, 1) és az (1, 2) független: egyik sem számszorosa a másiknak, ketten kifeszítik a síkot. Az (1, 1), a (2, 1) és az összegük, a (3, 2) együtt nem bázis: a harmadik csak a két másik keveréke.</p>
    <p>Egy egyenes bázisa egyetlen nem nulla vektor (dimenzió 1), a csak az origóból álló altér bázisa pedig az üres halmaz (dimenzió 0). A dimenzió nem függ a bázis választásától: a síknak mindig két iránya van.</p>
    <p class="takeaway"><b>A tanulság</b>A dimenzió a független irányok száma; a bázis a legtakarékosabb kifeszítő halmaz.</p>
    <span class="folio">28</span>
  </section>

  <!-- ===== 29. lap (bal): 3.6 teljes megoldás ===== -->
  <section class="pg chap" data-name="3.6 · A teljes megoldás">
    <p class="kicker">3.6 $\cdot $ a teljes megoldás</p>
    <h2>Egy pont és a nulla tér</h2>
    <p class="dropcap">Az $A\cdot x$ $=$ b megoldásai általában nem egyetlen pontot alkotnak, hanem egy egész eltolt alteret: x $=$ $x_p +$ $x_n,$ ahol $x_p$ egy megoldás (partikuláris megoldás), $x_n$ pedig a nulla tér bármely vektora.</p>
    <div class="formula">x $=$ $x_p +$ $x_n$ &nbsp;·&nbsp; ahol $A\cdot x_p$ $=$ b és $A\cdot x_n$ $= 0$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:138px" role="img" aria-label="Balra a megoldások egy egyenesen: x_p + N(A). Jobbra bármely megoldás képe ugyanaz a b.">
        <rect class="fpanel" x="14" y="26" width="216" height="116" rx="4"/>
        <rect class="fpanel" x="242" y="26" width="226" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A MEGOLDÁSOK: x_p + N(A)</text>
        <text class="flt" x="254" y="16">A KÉP: MIND UGYANAZ A b</text>
        <path class="fgl" d="M30 46V126M52 46V126M74 46V126M96 46V126M118 46V126M140 46V126M162 46V126M184 46V126M30 46H184M30 68H184M30 90H184M30 112H184"/>
        <path class="fax faxa" d="M30 118H196M96 132V38"/>
        <path d="M56 56L176 116" fill="none" stroke="#8c1d1d" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M30 63L186 141" fill="none" stroke="rgba(35,25,16,.75)" stroke-width="2" stroke-dasharray="7 4"/>
        <path class="fa2" d="M96 118L96 96"/>
        <path class="fa1" d="M96 118L52 96"/>
        <circle class="fdot" cx="52" cy="74" r="3.2"/>
        <text class="fl" x="102" y="106">x_p</text>
        <text class="fl" x="50" y="114" text-anchor="end">n</text>
        <text class="fl" x="44" y="68">x_p + n</text>
        <text class="flg" x="130" y="128">N(A)</text>
        <text class="flg" x="32" y="56">x_p + N(A)</text>
        <path class="fgl" d="M266 40V120M286 40V120M306 40V120M326 40V120M346 40V120M366 40V120M386 40V120M406 40V120M426 40V120M446 40V120M266 40H446M266 60H446M266 80H446M266 100H446M266 120H446"/>
        <path class="fax faxa" d="M256 100H456M346 134V36"/>
        <path d="M266 140L446 50" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M346 100L426 60"/>
        <circle class="fdotg" cx="426" cy="60" r="3.4"/>
        <text class="fl" x="430" y="50" text-anchor="end">b = (4, 2)</text>
        <text class="flg" x="270" y="130">C(A)</text>
      </svg>
      <figcaption>Balra: a megoldások az $x_p$ $= (0, 1)$ ponton átmenő, a nulla térrel párhuzamos egyenesen vannak. Jobbra: bármelyik megoldás képe ugyanaz a b $= (4, 2).$</figcaption>
    </figure>
    <p>Példa: A $=$ <span class="mat2"><span>2</span><span>4</span><span>1</span><span>2</span></span> és b $= (4, 2).$ Az $x_p$ $= (0, 1)$ egy megoldás; a nulla tér n $=$ $(-2, 1)$ iránya. A megoldások: (0, 1) + $t\cdot (-2, 1):$ t $=$ 0-nál (0, 1), t $=$ −1-nél (2, 0).</p>
    <p>Miért mind ugyanaz? Mert $A\cdot (x_p +$ $x_n)$ $=$ $A\cdot x_p +$ $A\cdot x_n$ $=$ b + 0 $=$ b. A megoldások halmaza tehát az $x_p$ ponton átmenő, a nulla térrel párhuzamos egyenes.</p>
    <p class="takeaway"><b>A tanulság</b>Minden megoldás $=$ egy partikuláris megoldás + a nulla tér egy vektora.</p>
    <span class="folio">29</span>
  </section>

  <!-- ===== 30. lap (jobb): összefoglaló 3 ===== -->
  <section class="pg chap" data-name="Összefoglaló · 3. fejezet">
    <p class="kicker">3. fejezet $\cdot $ összefoglaló</p>
    <h2>Amit ebből a fejezetből magaddal viszel</h2>
    <ul class="sumlist">
      <li><b>Altér</b>Zárt a lineáris kombinációra, ezért átmegy az origón. A síkban: pont, egyenes, sík.</li>
      <li><b>Oszlopok tere</b>Az oszlopok összes keveréke. $A\cdot x$ $=$ b akkor megoldható, ha b benne van.</li>
      <li><b>Nulla tér</b>Az $A\cdot x$ $= 0$ megoldásai. A determináns nulla volta nem nulla vektort ad ide.</li>
      <li><b>Rang</b>Az oszlopok terének dimenziója. rang + dim N(A) $= 2.$</li>
      <li><b>Bázis és dimenzió</b>Független kifeszítő vektorok; elemszámuk a dimenzió.</li>
      <li><b>Teljes megoldás</b>x $=$ $x_p +$ $x_n;$ a megoldások a nulla térrel eltolt egyenes.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>A [2 4; 1 2] mátrixnál mi a nulla tér és mi a rang? Miért?</li>
        <li>Miért nem altér az y $=$ x + 1 egyenes?</li>
        <li>Az x $= (0, 1) +$ $t\cdot (-2, 1)$ megoldása a [2 4; 1 $2]\cdot x$ $= (4, 2)$ egyenletnek. Mi lesz t $=$ 1-nél a vektor, és miért ugyanaz a képe?</li>
      </ol>
    </div>
    <span class="folio">30</span>
  </section>

  <!-- ===== 31. lap (bal): kísérlet útmutató 3 ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató (3. fejezet)">
    <p class="kicker">kísérlet $\cdot $ útmutató</p>
    <h2>Hogyan olvasd a kísérletet</h2>
    <p class="dropcap">A következő lapon két egymás melletti sík látható. A bal a bemenet: itt a nulla tér (vörös szaggatott) és a sortér (arany) mutatja, mely vektorok esnek egy irányba. A jobb a kimenet: itt az oszlopok tere látszik, és a b nyíl. A csúszkákkal a mátrix és a b vektora állítható.</p>
    <ol class="steps">
      <li><b>Teljes rang</b>a $= 2,$ b $= 1,$ c $= 1,$ d $= 2,$ b $= (1, 1).$ Mindkét sík tele van: rang 2, a nulla tér csak az origó. Mozgasd a b csúszkáit: mindig van megoldás.</li>
      <li><b>Összenyomott</b>a $= 2,$ b $= 4,$ c $= 1,$ d $= 2.$ Az oszlopok egy egyenesbe esnek: a kép egyenes. A nulla tér a $(-2, 1)$ irányú vörös egyenes. A b $= (1, 1)$ nincs az arany egyenesen: nincs megoldás. Állítsd b-t (2, 1)-re: megjelenik a megoldások egyenese.</li>
      <li><b>Tükrözés</b>a $= 1,$ b $= 0,$ c $= 0,$ d $=$ $-1.$ Rang 2, det $=$ $-1.$ A két tér újra az egész sík.</li>
      <li><b>Nulla</b>a $=$ b $=$ c $=$ d $= 0.$ Rang 0: minden az origóba esik; a nulla tér az egész sík. Csak a b $= (0, 0)$ van a képtérben.</li>
    </ol>
    <p class="takeaway"><b>Jegyezd meg</b>A rang azt mutatja, hány irány marad a kimeneten; a nulla tér azt, hány irány veszik el.</p>
    <span class="folio">31</span>
  </section>

  <!-- ===== 32. lap (jobb): kísérlet ===== -->
  <section class="pg demo-page" data-name="Kísérlet · A négy altér">
    <div class="demo-head"><h3>A négy altér</h3><span>húzd a csúszkákat</span></div>
    <div class="demo" data-demo="strang-c">
      <div class="dcv"><canvas aria-label="A mátrix négy tere: bemenet a nulla térrel és a sortérrel, kimenet az oszlopok terével és a b vektorral"></canvas></div>
      <div class="demo-ctl">
        <div class="chips" role="group" aria-label="Kész példák">
          <button class="chip on" type="button" data-preset="full">Teljes rang</button>
          <button class="chip" type="button" data-preset="pinch">Összenyomott</button>
          <button class="chip" type="button" data-preset="reflect">Tükrözés</button>
          <button class="chip" type="button" data-preset="zero">Nulla</button>
        </div>
        <div class="rowc"><label for="sc-a">a</label><input id="sc-a" type="range" data-k="a" min="-4" max="4" step="0.05" value="2"><span class="val" data-v="a">2,00</span></div>
        <div class="rowc"><label for="sc-b">b</label><input id="sc-b" type="range" data-k="b" min="-4" max="4" step="0.05" value="1"><span class="val" data-v="b">1,00</span></div>
        <div class="rowc"><label for="sc-c">c</label><input id="sc-c" type="range" data-k="c" min="-4" max="4" step="0.05" value="1"><span class="val" data-v="c">1,00</span></div>
        <div class="rowc"><label for="sc-d">d</label><input id="sc-d" type="range" data-k="d" min="-4" max="4" step="0.05" value="2"><span class="val" data-v="d">2,00</span></div>
        <div class="rowc"><label for="sc-p">$b_1$</label><input id="sc-p" type="range" data-k="p" min="-2" max="2" step="0.05" value="1"><span class="val" data-v="p">1,00</span></div>
        <div class="rowc"><label for="sc-q">$b_2$</label><input id="sc-q" type="range" data-k="q" min="-2" max="2" step="0.05" value="1"><span class="val" data-v="q">1,00</span></div>
        <div class="readout"><span>rang: <b data-rank>2</b></span><span>nulltér: <b data-null>0</b></span><span>det: <b data-det>3,00</b></span><span>$A\cdot x$ $=$ b: <b data-b>van megoldás</b></span></div>
      </div>
    </div>
    <p class="demo-note">Balra a bemenet: vörös szaggatott a nulla tér, arany a sortér. Jobbra a kimenet: arany az oszlopok tere, a vörös nyíl a b vektor.</p>
    <span class="folio">32</span>
  </section>

  <!-- ===== 33. lap (bal): 4. fejezet nyitó ===== -->
  <section class="pg chap" data-name="4. fejezet · Az ortogonalitás">
    <p class="kicker">4. fejezet $\cdot $ merőleges irányok</p>
    <h2>Az ortogonalitás</h2>
    <p class="dropcap">A lineáris algebra egyik legszebb gondolata, hogy a merőlegesség nemcsak geometria, hanem számolás is. Két vektor merőleges, ha a skalárszorzatuk nulla — és ez a feltétel minden dimenzióban működik.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Balra két merőleges vektor, jobbra egy vektor vetítése egy egyenesre">
        <rect class="fpanel" x="14" y="26" width="219" height="116" rx="4"/><rect class="fpanel" x="247" y="26" width="219" height="116" rx="4"/><text class="flt" x="26" y="16">MERŐLEGESEK</text><text class="flt" x="259" y="16">VETÍTÉS</text><path class="fax faxa" d="M28.0 122H220"/><path class="fax faxa" d="M120 134.0V32.0"/><path class="fa1" d="M120 122L180 102"/><path class="fa2" d="M120 122L100 62"/><path d="M128.5 119.2L125.7 110.6L117.2 113.5" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="186" y="97" text-anchor="start">a</text><text class="fl" x="92" y="64" text-anchor="end">b</text><path d="M270.0 132.0L450.0 72.0" style="fill:none;stroke:#5f492a;stroke-width:1.5;"/><path class="fa2" d="M300 122L340 42"/><path d="M340 42L360 102" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path class="fa1" d="M300 122L360 102"/><path d="M351.5 104.8L348.6 96.3L357.2 93.5" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="334" y="44" text-anchor="end">b</text><text class="fl" x="364" y="117" text-anchor="start">p</text><text class="fl" x="357.0" y="75.0" text-anchor="start">r</text>
      </svg>
      <figcaption>Balra: derékszögben állnak, ezért a skalárszorzatuk nulla. Jobbra: a p a b árnyéka az egyenesen, az r ami kimarad.</figcaption>
    </figure>
    <p>Ebben a fejezetben: mi a skalárszorzat, hogyan vetítünk egyenesre és alterekre, hogyan oldunk meg megoldhatatlan egyenletet legkisebb négyzetekkel, hogyan készítünk ortogonális bázist Gram–Schmidt-tel, és mit jelent, hogy egy mátrix ortogonális. A végén megint kísérlet és útmutató segít.</p>
    <span class="folio">33</span>
  </section>

  <!-- ===== 34. lap (jobb): 4.1 skalárszorzat ===== -->
  <section class="pg chap" data-name="4.1 · Skalárszorzat és merőlegesség">
    <p class="kicker">4.1 $\cdot $ skalárszorzat</p>
    <h2>Merőlegesség számokkal</h2>
    <p class="dropcap">Két vektor skalárszorzata nem mátrixszorzás, hanem egy szám: a vektorok összeszorzott koordinátáinak összege. Ez a szám megmondja, mennyire mutatnak egy irányba.</p>
    <div class="formula">a $\cdot $ b $=$ $a_1b_1 + a_2b_2$</div>
    <p>Ha a·b = 0, a két vektor merőleges. Ha pozitív, hegyesszöget zárnak be; ha negatív, tompaszöget. A hossz is kijön belőle: a·a = |a|².</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Az a = (3, 1) és b = (2, 4) vektor 45 fokot zár be">
        <rect class="fpanel" x="14" y="8" width="452" height="134" rx="4"/><path class="fax faxa" d="M148 126H324"/><path class="fax faxa" d="M170 137.0V18.2"/><path class="fa1" d="M170 126L236 104"/><path class="fa2" d="M170 126L214 38"/><path d="M202.3 115.2A34 34 0 0 0 185.2 95.6" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/><text class="fl" x="242" y="99" text-anchor="start">a = (3, 1)</text><text class="fl" x="222" y="42" text-anchor="start">b = (2, 4)</text><text class="fl" x="205.5" y="96.5" text-anchor="start">45°</text>
      </svg>
      <figcaption>Az a = (3, 1) és b = (2, 4) szöge a skalárszorzatból számolva 45 fok.</figcaption>
    </figure>
    <p>A skalárszorzat a hosszakból és a közbezárt szögből is megkapható: $a\cdot b=|a|\,|b|\cos\theta.$ Szimmetrikus, a·b = b·a, és mindkét tényezőjében lineáris.</p>
    <p><b>Példa.</b> Legyen a = (3, 1) és b = (2, 4). Ekkor a·b = 6 + 4 = 10, |a| = √10 és |b| = √20. A szög koszinusza $10/\sqrt{200}=1/\sqrt2,$ tehát a két vektor 45 fokot zár be.</p>
    <p class="takeaway"><b>A tanulság</b>A merőlegesség feltétele a·b = 0; a skalárszorzat a közös irány mérése.</p>
    <span class="folio">34</span>
  </section>

  <!-- ===== 35. lap (bal): 4.2 vetítés egyenesre ===== -->
  <section class="pg chap" data-name="4.2 · Vetítés egyenesre">
    <p class="kicker">4.2 $\cdot $ vetítés</p>
    <h2>A legközelebbi pont egy egyenesen</h2>
    <p class="dropcap">Adott egy b vektor és egy a egyenes. A vetítés (projekció) az a-ra az a legközelebbi pont b-hez: p = (b·a / a·a) · a. A maradék r = b − p merőleges az egyenesre.</p>
    <div class="formula">p $=$ $(b \cdot  a / a \cdot  a) \cdot  a$ &nbsp;·&nbsp; r $=$ b $-$ p &nbsp;·&nbsp; r $\cdot $ a $=$ 0</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="A b = (4, 8) vetülete az a = (3, 1) egyenesén p = (6, 2), a maradék r merőleges az egyenesre">
        <rect class="fpanel" x="14" y="8" width="452" height="134" rx="4"/><path d="M124 138.7L384 52" style="fill:none;stroke:#5f492a;stroke-width:1.5;"/><path class="fa2" d="M150 130L202 26"/><path d="M202 26L228 104" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path class="fa1" d="M150 130L228 104"/><path d="M219.5 106.8L216.6 98.3L225.2 95.5" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><circle class="fdotg" cx="189" cy="117" r="3.2"/><text class="fl" x="187" y="132" text-anchor="start">a</text><text class="fl" x="210" y="32" text-anchor="start">b = (4, 8)</text><text class="fl" x="232" y="121" text-anchor="start">p = (6, 2)</text><text class="fl" x="223" y="68" text-anchor="start">r</text><text class="fl" x="390" y="55">a egyenese</text>
      </svg>
      <figcaption>A példa számaival. A p az egyenesen van, az r merőleges rá.</figcaption>
    </figure>
    <p>Miért ez a képlet? A p = t·a alakban keressük a legjobb t-t. A hiba r = b − t·a merőleges a-ra: r·a = 0. Ebből t = (b·a)/(a·a).</p>
    <p><b>Példa.</b> Legyen a = (3, 1) és b = (4, 8). Ekkor t = 20/10 = 2, így p = (6, 2) és r = (−2, 6). Ellenőrzés: r·a = −6 + 6 = 0.</p>
    <p>Ugyanez a gondolat segít majd a megoldhatatlan egyenleteknél: ha b nem érhető el, a hozzá legközelebbi elérhető pontot keressük.</p>
    <p class="takeaway"><b>A tanulság</b>A vetítés a legközelebbi pont; a maradék merőleges az egyenesre.</p>
    <span class="folio">35</span>
  </section>

  <!-- ===== 36. lap (jobb): 4.3 vetítés alterekre ===== -->
  <section class="pg chap" data-name="4.3 · Vetítés alterekre">
    <p class="kicker">4.3 $\cdot $ projekciós mátrix</p>
    <h2>Vetítés egy altérre</h2>
    <p class="dropcap">Ha a cél egy altér (nemcsak egy egyenes), a vetítés mátrixszal írható. Legyen A az altér bázisának oszlopai. A projekciós mátrix P = A(AᵀA)⁻¹Aᵀ.</p>
    <div class="formula">P $=$ A(A$^T$A)$^{-1}$A$^T$ &nbsp;·&nbsp; P² $=$ P &nbsp;·&nbsp; P$^T$ $=$ P</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="A b vektor merőleges vetülete egy síkra: p a síkban van, r merőleges a síkra">
        <rect class="fpanel" x="14" y="20" width="452" height="122" rx="4"/><path class="fimg" d="M150 130L194 82H318L274 130Z" style="opacity:.55"/><path class="fa2" d="M194 118L256 40"/><path class="fa1" d="M194 118L256 102"/><path d="M256 44V99" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M256 92L247 94.4V104" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="262" y="42">b</text><text class="fl" x="262" y="108">p = Pb</text><text class="fl" x="262" y="72">r</text><text class="fl" x="162" y="127">S</text>
      </svg>
      <figcaption>A síkra ejtett merőleges talppontja a p. Az r a sík minden irányára merőleges.</figcaption>
    </figure>
    <p>A P mátrix két tulajdonsága: P² = P (egyszer vetíteni elég) és Pᵀ = P (szimmetrikus). Ezért P·b mindig az S-ben van, és b − P·b merőleges S-re.</p>
    <p>P képtere maga az S, a nulla tere az S-re merőleges altér, a rangja pedig S dimenziója.</p>
    <p><b>Példa.</b> Az előző lap egyeneséhez, az a = (3, 1) irányhoz tartozó mátrix $P=\frac1{10}\begin{pmatrix}9&3\\3&1\end{pmatrix}.$ A b = (4, 8) vektort a (6, 2) pontba viszi, ahogy kézzel is kijött. A (6, 2)-t már a helyén hagyja.</p>
    <p class="takeaway"><b>A tanulság</b>A projekciós mátrix P az identitásból „kivágja” az S altérre eső részt.</p>
    <span class="folio">36</span>
  </section>

  <!-- ===== 37. lap (bal): 4.4 legkisebb négyzetek ===== -->
  <section class="pg chap" data-name="4.4 · Legkisebb négyzetek">
    <p class="kicker">4.4 $\cdot $ legkisebb négyzetek</p>
    <h2>Megoldhatatlan egyenlet megoldása</h2>
    <p class="dropcap">Ha A·x = b megoldhatatlan (b nincs az oszlopok terében), a legjobb, amit tehetünk: minimalizáljuk a hibát |A·x − b|. A megoldás a normálegyenletekből jön.</p>
    <div class="formula">A$^T$A $\cdot $ x $=$ A$^T$b &nbsp;·&nbsp; x $=$ (A$^T$A)$^{-1}$A$^T$b</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Balra négy mérés és a rájuk illesztett egyenes, jobbra ugyanez mint vetítés az oszlopok terére">
        <rect class="fpanel" x="14" y="26" width="219" height="116" rx="4"/><rect class="fpanel" x="247" y="26" width="219" height="116" rx="4"/><text class="flt" x="26" y="16">NÉGY MÉRÉS, EGY EGYENES</text><text class="flt" x="259" y="16">UGYANEZ VETÍTÉSKÉNT</text><path class="fax faxa" d="M44 130H222"/><path class="fax faxa" d="M58 138V34"/><path d="M48.4 104.0L211.6 36.0" style="fill:none;stroke:#8c1d1d;stroke-width:2"/><path d="M58 110L58 100.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="58" cy="110" r="3.6"/><path d="M106 70L106 80.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="106" cy="70" r="3.6"/><path d="M154 50L154 60.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="154" cy="50" r="3.6"/><path d="M202 50L202 40.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="202" cy="50" r="3.6"/><text class="fl" x="139.6" y="96.0">y = 1,5 + t</text><path class="fimg" d="M270 130L314 82H438L394 130Z" style="opacity:.55"/><path class="fa2" d="M314 118L376 40"/><path class="fa1" d="M314 118L376 102"/><path d="M376 44V99" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M376 92L367 94.4V104" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="382" y="42">b</text><text class="fl" x="382" y="108">p = Ax̂</text><text class="fl" x="382" y="72">e</text><text class="fl" x="282" y="127">C(A)</text>
      </svg>
      <figcaption>Balra a szaggatott szakaszok a hibák. Jobbra ugyanaz a feladat: a b-hez legközelebbi elérhető pont a p.</figcaption>
    </figure>
    <p>A hiba vektor e = b − A·x̂ merőleges az oszlopok terére, ezért Aᵀe = 0, amiből AᵀA·x̂ = Aᵀb. Ez a normálegyenlet.</p>
    <p>Ha az oszlopok függetlenek, AᵀA invertálható, és x̂ = (AᵀA)⁻¹Aᵀb. A b előtt álló mátrix az A pszeudoinverze.</p>
    <p><b>Példa.</b> Négy mérés a 0., 1., 2. és 3. órában: 1, 3, 4, 4. Nincs egyenes, amely mind a négyen átmegy. Az $y=C+Dt$ egyenesre a normálegyenletek: $4C+6D=12$ és $6C+14D=23.$ A megoldás $C=1{,}5$ és $D=1.$ A négy hiba −0,5; 0,5; 0,5; −0,5, az összegük nulla.</p>
    <p class="takeaway"><b>A tanulság</b>A legkisebb négyzetek a megoldhatatlan egyenlet legjobb megoldását adják: a hiba merőleges az oszlopok terére.</p>
    <span class="folio">37</span>
  </section>

  <!-- ===== 38. lap (jobb): 4.5 Gram-Schmidt ===== -->
  <section class="pg chap" data-name="4.5 · Gram–Schmidt">
    <p class="kicker">4.5 $\cdot $ Gram–Schmidt</p>
    <h2>Ortogonális bázis készítése</h2>
    <p class="dropcap">Ha adott néhány független vektor, a Gram–Schmidt-eljárás ortogonális (merőleges) vektorokat készít belőlük: minden új vektort vetítünk a korábbiakra, és levonjuk.</p>
    <div class="formula">$$u_1=v_1,\qquad u_2=v_2-\frac{v_2\cdot u_1}{u_1\cdot u_1}\,u_1$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="A v2 = (4, 8) vektorból levonva a (6, 2) vetületet az u2 = (-2, 6) marad, amely merőleges az u1-re">
        <rect class="fpanel" x="14" y="8" width="452" height="134" rx="4"/><path d="M124 138.7L384 52" style="fill:none;stroke:#5f492a;stroke-width:1.5;"/><path class="fa2" d="M150 130L202 26"/><path d="M202 26L228 104" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M202 26L124 52" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path class="fak" d="M150 130L228 104"/><path class="fa1" d="M150 130L189 117"/><path class="fa1" d="M150 130L124 52"/><path d="M158.5 127.2L155.7 118.6L147.2 121.5" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="185" y="133" text-anchor="start">u₁</text><text class="fl" x="210" y="32" text-anchor="start">v₂ = (4, 8)</text><text class="fl" x="232" y="121" text-anchor="start">levont vetület: (6, 2)</text><text class="fl" x="116" y="54" text-anchor="end">u₂ = (−2, 6)</text>
      </svg>
      <figcaption>A példa számaival: a v₂ vetülete kiesik, és marad az u₂, amely merőleges az u₁-re.</figcaption>
    </figure>
    <p>A harmadik vektorból már két vetítést vonunk le, a negyedikből hármat. A kapott vektorok merőlegesek, és ugyanazt az alteret feszítik ki, mint az eredetiek. Ha mindegyiket elosztjuk a hosszával, ortonormált bázist kapunk.</p>
    <p><b>Példa.</b> Legyen v₁ = (3, 1) és v₂ = (4, 8). Ekkor u₁ = (3, 1), a levont vetítés (6, 2), tehát u₂ = (−2, 6). Egységnyire osztva: $\frac1{\sqrt{10}}(3,1)$ és $\frac1{\sqrt{10}}(-1,3).$</p>
    <p>A QR-felbontás ezt mátrixnyelven mondja: A = Q·R, ahol Q oszlopai ortonormáltak, R pedig felső háromszög.</p>
    <p class="takeaway"><b>A tanulság</b>Gram–Schmidt: minden új vektorból levonjuk a korábbiakra eső vetítést; a maradék merőleges rájuk.</p>
    <span class="folio">38</span>
  </section>

  <!-- ===== 39. lap (bal): 4.6 ortogonális mátrixok ===== -->
  <section class="pg chap" data-name="4.6 · Ortogonális mátrixok">
    <p class="kicker">4.6 $\cdot $ ortogonális mátrixok</p>
    <h2>Forgatás és tükrözés</h2>
    <p class="dropcap">Forgass el egy vektort, vagy tükrözd: a hossza és a szögek nem változnak. A síkban ezt teszi az <i>ortogonális</i> Q mátrix. Négyzetes, oszlopai egységnyi hosszúak és merőlegesek.</p>
    <div class="formula">Q$^T$Q $=$ I &nbsp;·&nbsp; Q$^{-1}$ $=$ Q$^T$ &nbsp;·&nbsp; |Q·x| $=$ |x|</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Az (5, 10) vektor elforgatva (-5, 10), a hossza nem változik">
        <rect class="fpanel" x="14" y="8" width="452" height="134" rx="4"/><path class="fax faxa" d="M96.0 128.0H393.6"/><path class="fax faxa" d="M240.0 137.6V12.8"/><path d="M164.2 52.2A107.3 107.3 0 0 1 315.8 52.2" style="fill:none;stroke:#5f492a;stroke-width:1.1;stroke-dasharray:4 3"/><path class="fa2" d="M240.0 128.0L288.0 32.0"/><path class="fa1" d="M240.0 128.0L192.0 32.0"/><text class="fl" x="298.0" y="36.0" text-anchor="start">x = (5, 10)</text><text class="fl" x="182.0" y="36.0" text-anchor="end">Qx = (−5, 10)</text><text class="fl" x="325.8" y="60.2" text-anchor="start">azonos hossz: √125</text>
      </svg>
      <figcaption>Az arany nyíl elfordul a vörösbe. A két hegy ugyanazon a körön fekszik.</figcaption>
    </figure>
    <p>A $Q=\frac15\begin{pmatrix}3&-4\\4&3\end{pmatrix}$ forgatás például az (5, 10) vektort a (−5, 10)-be viszi, a hossza marad √125. Visszafelé elég felcserélni a sorait és oszlopait: a transzponált maga az inverz.</p>
    <p>A merőlegesség minden m soros, n oszlopos, r rangú mátrixban ott van. A négy altér két merőleges pár: a bemeneten a sorok tere és a nulla tér, a kimeneten az oszlopok tere és a bal oldali nulla tér, a transzponálté. A párok kitöltik a terüket: <span style="white-space:nowrap">$r+(n-r)=n$</span> és <span style="white-space:nowrap">$r+(m-r)=m.$</span></p>
    <p class="takeaway"><b>Ezért szeretik</b>Négyzetes mátrixnál a QᵀQ = I ingyen adja az inverzet, és szorzáskor a hiba sem nő meg. Általános mátrixnál a négy altér két merőleges párra bontja a teret.</p>
    <span class="folio">39</span>
  </section>

  <!-- ===== 40. lap (jobb): összefoglaló 4 ===== -->
  <section class="pg chap" data-name="Összefoglaló · 4. fejezet">
    <p class="kicker">4. fejezet $\cdot $ összefoglaló</p>
    <h2>Amit ebből a fejezetből magaddal viszel</h2>
    <ul class="sumlist">
      <li><b>Skalárszorzat</b>a·b = a₁b₁ + a₂b₂. Merőlegesség, ha nulla.</li>
      <li><b>Vetítés egyenesre</b>p = (b·a / a·a)·a; a maradék merőleges rá.</li>
      <li><b>Vetítés altérre</b>P = A(AᵀA)⁻¹Aᵀ; P² = P, Pᵀ = P.</li>
      <li><b>Legkisebb négyzetek</b>AᵀA·x̂ = Aᵀb; a hiba merőleges az oszlopok terére.</li>
      <li><b>Gram–Schmidt</b>Levonjuk a korábbiakra eső vetítést; ortogonális bázist kapunk.</li>
      <li><b>Ortogonális mátrix</b>QᵀQ = I; forgatás vagy tükrözés. A négy altér merőleges párokban áll.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>Miért nulla a (2, 1) és az (1, −2) skalárszorzata? Mi a geometriai jelentése?</li>
        <li>Projektáld a (3, 4) vektort az (1, 0) egyenesre! Mi a maradék?</li>
        <li>Miért lesz a legkisebb négyzetek hibája merőleges az oszlopok terére?</li>
      </ol>
    </div>
    <span class="folio">40</span>
  </section>

  <!-- ===== 41. lap (bal): kísérlet útmutató 4 ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató (4. fejezet)">
    <p class="kicker">kísérlet $\cdot $ útmutató</p>
    <h2>Hogyan olvasd a kísérletet</h2>
    <p class="dropcap">A következő lapon egy egyenesen keresztül vetítünk. Az arany nyíl a b vektor, a vörös a vetítés p, a szaggatott a maradék r. A csúszkákkal az egyenes iránya (θ) és a b vektor állítható.</p>
    <ol class="steps">
      <li><b>Merőleges</b>θ = 45°, b = (1, −1). A b merőleges az egyenesre: a vetítés nulla, a maradék maga b.</li>
      <li><b>Párhuzamos</b>θ = 30°, b = (2, 1). A b közel párhuzamos az egyenessel: a maradék kicsi.</li>
      <li><b>Általános</b>θ = 20°, b = (2, 2). A vetítés és a maradék is látható; r·a = 0.</li>
      <li><b>Ellenőrzés</b>Mozgasd b-t úgy, hogy r merőleges a-ra maradjon: a skalárszorzat mindig nulla.</li>
    </ol>
    <p class="takeaway"><b>Jegyezd meg</b>A vetítés a legközelebbi pont; a maradék mindig merőleges az egyenesre.</p>
    <span class="folio">41</span>
  </section>

  <!-- ===== 42. lap (jobb): kísérlet ===== -->
  <section class="pg demo-page" data-name="Kísérlet · Az ortogonalitás">
    <div class="demo-head"><h3>Az ortogonalitás</h3><span>húzd a csúszkákat</span></div>
    <div class="demo" data-demo="strang-d">
      <div class="dcv"><canvas aria-label="Vetítés egy egyenesre: b, p és a merőleges r"></canvas></div>
      <div class="demo-ctl">
        <div class="chips" role="group" aria-label="Kész példák">
          <button class="chip on" type="button" data-preset="gen">Általános</button>
          <button class="chip" type="button" data-preset="perp">Merőleges</button>
          <button class="chip" type="button" data-preset="par">Párhuzamos</button>
          <button class="chip" type="button" data-preset="fortyfive">45°</button>
        </div>
        <div class="rowc"><label for="sd-t">θ (fok)</label><input id="sd-t" type="range" data-k="t" min="-90" max="90" step="1" value="20"><span class="val" data-v="t">20°</span></div>
        <div class="rowc"><label for="sd-x">b₁</label><input id="sd-x" type="range" data-k="x" min="-3" max="3" step="0.05" value="2"><span class="val" data-v="x">2,00</span></div>
        <div class="rowc"><label for="sd-y">b₂</label><input id="sd-y" type="range" data-k="y" min="-3" max="3" step="0.05" value="2"><span class="val" data-v="y">2,00</span></div>
        <div class="readout"><span>b·u $=$ <b data-dot>—</b></span><span>|p| $=$ <b data-pn>—</b></span><span>|r| $=$ <b data-rn>—</b></span></div>
      </div>
    </div>
    <p class="demo-note">Az arany nyíl a b vektor, a vörös a vetítés p az egyenesre, a szaggatott a maradék r (merőleges az egyenesre).</p>
    <span class="folio">42</span>
  </section>
`);
