/* A tér nyelve: 1–4. fejezet, 3–42. lap. A címlapot és „A könyvről” oldalt az assets/konyvek.js adatai adják. */
KV.lapok("strang", String.raw`
  <!-- ===== 3. lap (bal): 1. fejezet nyitó ===== -->
  <section class="pg chap" data-name="1. fejezet · A mátrix mint mozgás">
    <p class="kicker">1. fejezet, lineáris leképezések</p>
    <h2>A mátrix mint mozgás</h2>
    <p class="dropcap">Vedd kezedbe a síkot, és mondd meg, mi történjen két nyíllal: a vízszintes egységgel és a függőlegessel. Ennyi elég. A többi pont helye ebből már következik, és amit megadtál, az egy $2\times2$-es mátrix.</p>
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
      <figcaption>Az egységnégyzetből paralelogramma lesz. A mátrix két oszlopa a két egységvektor új helye.</figcaption>
    </figure>
    <p>Strang könyvének első nagy fogása, hogy a mátrixot nem táblázatnak nézi. Gépnek nézi: bemegy egy pont, és máshol jön ki. A szorzás szabálya ettől nem megtanulandó lesz, hanem magától értetődő.</p>
    <p>A fejezet végére négy számról ránézésre meg tudod mondani, hogy nyújt, forgat, tükröz vagy összelapít. Előbb a vektorok jönnek, aztán a két oszlop, a terület szorzója, végül az, mi történik, ha két mozgás követi egymást.</p>
    <span class="folio">3</span>
  </section>

  <!-- ===== 4. lap (jobb): 1.1 vektorok ===== -->
  <section class="pg chap" data-name="1.1 · Mi az a vektor?">
    <p class="kicker">1.1, vektorok</p>
    <h2>Mi az a vektor?</h2>
    <p class="dropcap">Két szám. A (3, 2) azt mondja: menj hármat jobbra, kettőt fölfelé. A nyíl csak szemlélteti, ami a két számban már benne van.</p>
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
      <figcaption>Balra egyetlen vektor. Jobbra két lépés egymás után: a (2, 1), majd az (1, 3) a (3, 4)-be visz.</figcaption>
    </figure>
    <p>Hely, elmozdulás, sebesség, erő: ami irányból és nagyságból áll, az így leírható. Két művelet van hozzá, és mindkettőt ismered. Az összeadás egymás után fűzött lépés, ahogy két erő eredőjét is szerkeszted:</p>
    <div class="formula">$$(2,\,1)+(1,\,3)=(3,\,4)$$</div>
    <p>A számmal szorzás ugyanazt az irányt tartja, csak a hossz változik. $2\cdot(2,1)=(4,2),$ kétszer akkora lépés. $-1\cdot(2,1)=(-2,-1),$ ugyanakkora, visszafelé.</p>
    <p>Ha a kettőt keverjük, vagyis számokkal szorzott vektorokat adunk össze, azt <i>lineáris kombinációnak</i> hívjuk. Az egész lineáris algebra ebből az egy műveletből épül föl.</p>
    <span class="folio">4</span>
  </section>

  <!-- ===== 5. lap (bal): 1.2 a mátrix oszlopai ===== -->
  <section class="pg chap" data-name="1.2 · A mátrix két oszlopa">
    <p class="kicker">1.2, a mátrix</p>
    <h2>A mátrix két oszlopa</h2>
    <p class="dropcap">A négy szám valójában két megérkezési pont. Az első oszlop megmondja, hová kerül az $e_1=(1,0),$ a második, hová az $e_2=(0,1).$</p>
    <p>Nézd meg ezt: $\left(\begin{smallmatrix}2&1\\0&1\end{smallmatrix}\right)$. Az első oszlop (2, 0), a vízszintes egység tehát kétszeresére nyúlik. A második (1, 1), a függőleges jobbra dől.</p>
    <div class="formula">$$A\,x=x_1\,(\text{első oszlop})+x_2\,(\text{második oszlop})$$</div>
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
      <figcaption>Az $e_1$ a (2, 0)-ba, az $e_2$ az (1, 1)-be kerül. Az (1, 1) pont képe a kettő összege, a (3, 1).</figcaption>
    </figure>
    <p>Ezért elég két pontot megadni. Az $(x_1,x_2)$ pont $x_1$ lépés az egyik, $x_2$ lépés a másik irányban, és ez a mozgás után is így marad, csak a két irány lett más.</p>
    <p>Az ilyen leképezés <i>lineáris</i>. Az origó a helyén marad, egyenesből egyenes lesz, a párhuzamosok párhuzamosak maradnak. Eltolni viszont nem tud, ahhoz az origónak is el kellene mozdulnia.</p>
    <span class="folio">5</span>
  </section>

  <!-- ===== 6. lap (jobb): 1.3 determináns ===== -->
  <section class="pg chap" data-name="1.3 · A determináns: terület">
    <p class="kicker">1.3, determináns</p>
    <h2>A determináns: a terület szorzója</h2>
    <p class="dropcap">Az egységnégyzet területe 1. A mátrix paralelogrammát csinál belőle. A determináns megmondja, mekkorát.</p>
    <div class="formula">$$\det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc$$</div>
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
      <figcaption>Alap 2, magasság 1, terület 2. A képletből is ennyi jön ki: 2·1 − 1·0.</figcaption>
    </figure>
    <p>Honnan a képlet? Ha $b=c=0,$ a kép $a\times d$-s téglalap, a területe $ad.$ A $bc$ tag azt vonja le, amennyivel a két oszlop egymás felé dől. Ha teljesen egymásra dőlnek, $ad=bc,$ és a terület nulla.</p>
    <p>A szorzó nemcsak a négyzetre érvényes. Minden alakzat fölbontható apró négyzetekre, és mindegyik ugyanannyiszorosára változik. Egy folt, egy kör, egy ország térképe is.</p>
    <p class="takeaway"><b>Mire jó?</b>Egyetlen számból tudod, hogy a leképezés mennyit nagyít, átfordít-e, és visszacsinálható-e. A következő lap a két utóbbiról szól.</p>
    <span class="folio">6</span>
  </section>

  <!-- ===== 7. lap (bal): 1.4 előjel és nulla ===== -->
  <section class="pg chap" data-name="1.4 · Előjel, összelapulás, visszaút">
    <p class="kicker">1.4, az előjel és a nulla</p>
    <h2>Előjel, nulla, visszaút</h2>
    <p class="dropcap">Ha a determináns negatív, a sík átfordul, mint a könyv lapja, amikor lapozol. A bal kéz képe jobb kéz lesz. A terület ilyenkor is a szám nagysága szerint változik.</p>
    <p>Ha nulla, a sík egyenessé vagy ponttá lapul. A vízszintes tengelyre vetítve az (1, 2) és az (1, −1) ugyanoda, az (1, 0)-ba esik. A képből már nem derül ki, melyik volt az eredeti.</p>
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
      <figcaption>Balra negatív determináns: a négyzet átfordul. Jobbra nulla: két különböző pontnak ugyanaz a képe.</figcaption>
    </figure>
    <p>Ezért van visszaút, vagyis <i>inverz mátrix</i>, pontosan akkor, ha a determináns nem nulla:</p>
    <div class="formula">$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$</div>
    <p>Van egy kényelmetlen köztes eset: a két oszlop majdnem egy irányba mutat. A visszaút még létezik, de óriási számokkal, és a legkisebb mérési hibát is fölnagyítja. Ha egy program majdnem szinguláris mátrixra panaszkodik, erről beszél.</p>
    <span class="folio">7</span>
  </section>

  <!-- ===== 8. lap (jobb): 1.5 öt alapmozgás ===== -->
  <section class="pg chap" data-name="1.5 · Öt alapmozgás">
    <p class="kicker">1.5, öt alapmozgás</p>
    <h2>Öt alapmozgás</h2>
    <p class="dropcap">Ezt az ötöt érdemes fölismerni. A kísérletben is ezek a gombok várnak, kicsit más számokkal.</p>
    <table class="mtab">
      <thead><tr><th>Mozgás</th><th>Mátrix</th><th>Det</th><th>Mit látsz?</th></tr></thead>
      <tbody>
        <tr><td>Nyújtás</td><td><span class="mat2"><span>2</span><span>0</span><span>0</span><span>1</span></span></td><td class="n">2</td><td>kétszeres terület</td></tr>
        <tr><td>Forgatás</td><td><span class="mat2"><span>0</span><span>$-1$</span><span>1</span><span>0</span></span></td><td class="n">1</td><td>minden elfordul</td></tr>
        <tr><td>Nyírás</td><td><span class="mat2"><span>1</span><span>1</span><span>0</span><span>1</span></span></td><td class="n">1</td><td>megdől, a terület marad</td></tr>
        <tr><td>Tükrözés</td><td><span class="mat2"><span>1</span><span>0</span><span>0</span><span>$-1$</span></span></td><td class="n">$-1$</td><td>a kép átfordul</td></tr>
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
      <figcaption>A szaggatott a kiinduló téglalap, a színes a képe. A terület pontosan annyiszorosára változik, amennyi a determináns.</figcaption>
    </figure>
    <p>A nyírás megtévesztő: ferde lesz minden, a terület mégis marad. Told el oldalra egy csomag papír lapjait. A pakli megdől, papír nem lett se több, se kevesebb.</p>
    <p class="takeaway"><b>Olvasd oszloponként</b>A táblázat mátrixainál ne a négy számot nézd, hanem a két oszlopot: hová kerül a vízszintes, hová a függőleges egység.</p>
    <span class="folio">8</span>
  </section>

  <!-- ===== 9. lap (bal): 1.6 egymás után ===== -->
  <section class="pg chap" data-name="1.6 · Két mozgás egymás után">
    <p class="kicker">1.6, egymás után</p>
    <h2>Két mozgás egymás után</h2>
    <p class="dropcap">Elfordítod a térképet, aztán kinagyítod. Két mozgás egymás után megint mozgás, tehát megint egyetlen mátrix. Ez a mátrixszorzás, és jobbról balra olvasd: az $AB$ előbb $B$-t hajtja végre, aztán $A$-t.</p>
    <p>Legyen $B$ a nyírás, $\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)$, és $A$ a tükrözés a vízszintes tengelyre, $\left(\begin{smallmatrix}1&0\\0&-1\end{smallmatrix}\right)$. Kövesd a (0, 1) pontot. Előbb $B,$ aztán $A$: (0, 1), (1, 1), végül (1, −1). Fordítva: (0, 1), (0, −1), végül (−1, −1).</p>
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
      <figcaption>Ugyanaz a két lépés két sorrendben. Máshová érkeznek.</figcaption>
    </figure>
    <div class="formula">$$AB=\begin{pmatrix}1&1\\0&-1\end{pmatrix}\qquad BA=\begin{pmatrix}1&-1\\0&-1\end{pmatrix}$$</div>
    <p>Próbáld ki a szobában. Lépj hármat előre, és fordulj jobbra. Aztán kezdd elölről, de előbb fordulj. Két különböző helyen állsz.</p>
    <p>A szorzás szabálya ebből adódik: az $AB$ oszlopai a $B$ oszlopainak képei. Nem véletlenszerű recept, hanem az egyetlen, amelyik jól követi a két lépést. Így számol a robotkar minden csuklója és a tartószerkezeti program is, amikor a rúd saját tengelyéből a közösbe fordít.</p>
    <span class="folio">9</span>
  </section>

  <!-- ===== 10. lap (jobb): összefoglaló ===== -->
  <section class="pg chap" data-name="Összefoglaló · 1. fejezet">
    <p class="kicker">1. fejezet, összefoglaló</p>
    <h2>Ami ebből megmarad</h2>
    <ul class="sumlist">
      <li><b>Vektor.</b> Két szám: mennyit jobbra, mennyit fölfelé. Összeadni annyi, mint lépéseket fűzni egymás után.</li>
      <li><b>Mátrix.</b> Két oszlop, vagyis a két egységvektor új helye. Minden más pont ezekből keverhető ki.</li>
      <li><b>Lineáris.</b> Az origó marad, az egyenes egyenes marad, a párhuzamos párhuzamos.</li>
      <li><b>Determináns.</b> $ad-bc,$ a terület szorzója. Negatív: átfordít. Nulla: összelapít, és nincs visszaút.</li>
      <li><b>Sorrend.</b> Az $AB$ előbb $B,$ aztán $A.$ A kettő általában nem cserélhető föl.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>Hová viszi a 90 fokos forgatás az (1, 0) vektort? Miért 1 a determinánsa?</li>
        <li>Egy mátrix determinánsa 3. Mekkora lesz egy 5 cm²-es folt képe? És ha a determináns −3?</li>
        <li>A fénykép is vetítés. Mi vész el közben, és miért nem lehet egyetlen képből visszaszámolni?</li>
      </ol>
    </div>
    <span class="folio">10</span>
  </section>

  <!-- ===== 11. lap (bal): kísérlet útmutató ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató">
    <p class="kicker">kísérlet, útmutató</p>
    <h2>Mire figyelj a kísérletben?</h2>
    <p class="dropcap">A kék rács az egész sík képe, az arany négyzet az egységnégyzeté. A szaggatott vonalak olyan irányok, amelyek nem fordulnak el. Róluk szól majd a 2. fejezet.</p>
    <ol class="steps">
      <li><b>Nyújtás.</b> A determináns 1,26, mert vízszintesen 1,8-szoros, függőlegesen 0,7-szeres a méret. Told a $d$-t is 1,8-ra: 3,24 lesz.</li>
      <li><b>Forgatás.</b> A négyzet elfordul, a determináns 1,01. Azért nem pontosan 1, mert a 0,87 kerekített koszinusz.</li>
      <li><b>Nyírás.</b> Told ide-oda a $b$-t. A négyzet dől, a determináns nem mozdul.</li>
      <li><b>Tükrözés.</b> Vidd a $d$-t lassan 1-ről −1-re. Félúton, nullánál az egész sík egy vonalba csukódik, és a túloldalon fordítva nyílik ki.</li>
      <li><b>Vetítés.</b> A rács vonallá lapul. Innen nincs visszaút, a determináns nulla.</li>
    </ol>
    <p class="takeaway"><b>Próbáld előre</b>Állíts be négy számot, tippeld meg a determinánst, és csak utána nézz a kijelzőre.</p>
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
    <p class="demo-note">A kék rács a sík képe, az arany négyzet az egységnégyzeté, a szaggatott vonalak a sajátirányok.</p>
    <span class="folio">12</span>
  </section>

  <!-- ===== 13. lap (bal): 2. fejezet nyitó ===== -->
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
    <span class="folio">13</span>
  </section>

  <!-- ===== 14. lap (jobb): 2.1 sajátvektor és sajátérték ===== -->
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
    <span class="folio">14</span>
  </section>

  <!-- ===== 15. lap (bal): 2.2 számolás ===== -->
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
    <span class="folio">15</span>
  </section>

  <!-- ===== 16. lap (jobb): 2.3 három eset ===== -->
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
    <span class="folio">16</span>
  </section>

  <!-- ===== 17. lap (bal): 2.4 hatványok ===== -->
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
    <span class="folio">17</span>
  </section>

  <!-- ===== 18. lap (jobb): 2.5 Fibonacci és az aranymetszés ===== -->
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
    <span class="folio">18</span>
  </section>

  <!-- ===== 19. lap (bal): 2.6 Markov-lánc ===== -->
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
    <span class="folio">19</span>
  </section>

  <!-- ===== 20. lap (jobb): összefoglaló ===== -->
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
    <span class="folio">20</span>
  </section>

  <!-- ===== 21. lap (bal): kísérlet útmutató ===== -->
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
    <p class="demo-note">Vörös nyíl: a k-adik lépés. Pontok: az előző lépések. Arany szaggatott: a domináns irány.</p>
    <span class="folio">22</span>
  </section>

  <!-- ===== 23. lap (bal): 3. fejezet nyitó ===== -->
  <section class="pg chap" data-name="3. fejezet · A négy altér">
    <p class="kicker">3. fejezet, altér, rang, megoldás</p>
    <h2>A négy altér</h2>
    <p class="dropcap">Egy mátrixról két dolgot érdemes tudni. Mit tüntet el, és mit tud egyáltalán előállítani? Az első a <i>nulltér</i>, a második az <i>oszloptér</i>. A kettő együtt megmondja, mire számíthatsz egy egyenletrendszernél.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Balra a nulltér egy egyenes: az A a rajta lévő vektorokat nullába viszi. Jobbra az oszloptér egy egyenes; a rajta lévő b-hez van megoldás">
        <rect class="fpanel" x="14" y="26" width="214" height="116" rx="4"/>
        <rect class="fpanel" x="252" y="26" width="214" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A NULLTÉR: A·x = 0</text>
        <text class="flt" x="264" y="16">AZ OSZLOPTÉR: A·x = b</text>
        <path class="fgl" d="M50 46V126M70 46V126M90 46V126M110 46V126M130 46V126M150 46V126M170 46V126M50 46H170M50 66H170M50 86H170M50 106H170M50 126H170"/>
        <path class="fax faxa" d="M36 86H192M110 134V34"/>
        <path d="M58 60L162 112" fill="none" stroke="#8c1d1d" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M110 86L58 60"/>
        <circle class="fdot" cx="110" cy="86" r="2.6"/>
        <text class="flg" x="30" y="42">A·n = 0</text>
        <text class="fl" x="116" y="124" text-anchor="middle">nulltér N(A)</text>
        <path class="fgl" d="M286 46V126M306 46V126M326 46V126M346 46V126M366 46V126M386 46V126M406 46V126M426 46V126M286 46H426M286 66H426M286 86H426M286 106H426M286 126H426"/>
        <path class="fax faxa" d="M270 86H452M346 134V34"/>
        <path d="M286 116L426 46" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <circle class="fdotg" cx="406" cy="56" r="3.4"/>
        <circle class="fdot" cx="386" cy="96" r="3.4"/>
        <text class="fl" x="412" y="54">b</text>
        <text class="fl" x="392" y="106">b′</text>
        <text class="flg" x="264" y="136">C(A): egy egyenes</text>
      </svg>
      <figcaption>A $\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$ mátrix. Balra vörössel, amit nullába visz. Jobbra arannyal, amit elő tud állítani: a $b$ rajta van, a $b'$ nincs.</figcaption>
    </figure>
    <p>Strang kedvenc képe négy térből áll. A bemeneten a sortér és a nulltér, a kimeneten az oszloptér és a bal oldali nulltér. Mindegyik altér, és a méretük szorosan összefügg.</p>
    <p>Egy szerkezetnél ez kézzelfogható. Ha a merevségi mátrixnak van nulltere, akkor létezik olyan elmozdulás, amelyhez nem kell erő: a szerkezet labilis, vagy nincs rendesen megtámasztva. A program ilyenkor írja ki, hogy szinguláris a mátrix.</p>
    <span class="folio">23</span>
  </section>

  <!-- ===== 24. lap (jobb): 3.1 altér ===== -->
  <section class="pg chap" data-name="3.1 · Mi az altér?">
    <p class="kicker">3.1, altér</p>
    <h2>Mi az altér?</h2>
    <p class="dropcap">Az altér a térnek olyan része, amelyből összeadással és számmal szorzással nem tudsz kilépni. Két eleme közül bárhogyan keversz, az eredmény benne marad.</p>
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
      <figcaption>A síkban csak ez a három van: az origó, az origón átmenő egyenesek, és maga a sík.</figcaption>
    </figure>
    <p>Az origó mindig benne van, hiszen nullával is szorozhatsz. Ezért az $y=x+1$ egyenes nem altér. Két pontjának összege már nem esik rá: a (0, 1) és az (1, 2) összege (1, 3), pedig az 1 fölött a 2 jönne.</p>
    <p>A <i>dimenzió</i> azt számolja, hány független irányban mozoghatsz benne. A pontban nulla, az egyenesen egy, a síkon kettő.</p>
    <p class="takeaway"><b>Miért éppen ez a szabály?</b>Mert a mátrix is csak ezt a két műveletet tiszteli. Amit egy lineáris feladat előállít vagy eltüntet, az mindig altér lesz, sosem egy görbe vagy egy véletlen folt.</p>
    <span class="folio">24</span>
  </section>

  <!-- ===== 25. lap (bal): 3.2 oszlopok tere ===== -->
  <section class="pg chap" data-name="3.2 · Az oszloptér">
    <p class="kicker">3.2, az oszloptér</p>
    <h2>Amit a mátrix előállít</h2>
    <p class="dropcap">Az $Ax$ mindig az oszlopok keveréke. Amit az oszlopokból ki lehet keverni, az az <i>oszloptér</i>, jele $C(A).$ Ami azon kívül esik, azt a mátrix semmilyen bemenettel nem tudja előállítani.</p>
    <div class="formula">$$Ax=b\ \text{ megoldható}\quad\Longleftrightarrow\quad b\in C(A)$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:138px" role="img" aria-label="Balra b a oszloptérben: van megoldás. Jobbra b kívül: nincs megoldás.">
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
      <figcaption>A mátrix ugyanaz, csak a $b$ más. A (2, 1) az egyenesen van, az (1, 1) nincs.</figcaption>
    </figure>
    <p>A példa mátrixa $\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$. A második oszlop kétszerese az elsőnek, tehát hiába van kettő, csak egy irány jön ki belőlük. Az egész sík egy egyenesre lapul.</p>
    <p>Ha a két oszlop különböző irányba mutat, a teljes sík előáll, és minden $b$-hez van megoldás. Hogy melyik eset áll fenn, azt a determináns jelzi: nem nullánál sík, nullánál legfeljebb egyenes.</p>
    <p class="takeaway"><b>Fordítsd meg a kérdést</b>Ne azt nézd, hogyan oldd meg az egyenletet, hanem azt, hogy $b$ elérhető-e. Ha nem, a 4. fejezet megkeresi a hozzá legközelebbi elérhető pontot.</p>
    <span class="folio">25</span>
  </section>

  <!-- ===== 26. lap (jobb): 3.3 nulla tér ===== -->
  <section class="pg chap" data-name="3.3 · A nulltér">
    <p class="kicker">3.3, a nulltér</p>
    <h2>Amit a mátrix eltüntet</h2>
    <p class="dropcap">A <i>nulltér</i> azokból a vektorokból áll, amelyekből nulla lesz. Ez is altér: ha két bemenet eltűnik, az összegük is.</p>
    <div class="formula">$$N(A)=\{\,x:\;Ax=0\,\}$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" style="max-height:138px" role="img" aria-label="Balra a nulltér egy egyenes: A·n = 0. Jobbra a sík képe egyetlen egyenes.">
        <rect class="fpanel" x="14" y="26" width="214" height="116" rx="4"/>
        <rect class="fpanel" x="242" y="26" width="226" height="116" rx="4"/>
        <text class="flt" x="26" y="16">A NULLTÉR: A·n = 0</text>
        <text class="flt" x="254" y="16">A KÉPE EGY EGYENES</text>
        <path class="fgl" d="M50 46V126M70 46V126M90 46V126M110 46V126M130 46V126M150 46V126M170 46V126M50 46H170M50 66H170M50 86H170M50 106H170M50 126H170"/>
        <path class="fax faxa" d="M36 86H192M110 134V34"/>
        <path d="M56 56L176 116" fill="none" stroke="#8c1d1d" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M110 86L52 56"/>
        <text class="flg" x="34" y="46">A·n = 0</text>
        <text class="fl" x="116" y="124" text-anchor="middle">nulltér N(A)</text>
        <path class="fgl" d="M270 36V122M290 36V122M310 36V122M330 36V122M350 36V122M370 36V122M390 36V122M410 36V122M430 36V122M450 36V122M250 56H460M250 76H460M250 96H460M250 116H460"/>
        <path class="fax faxa" d="M250 116H462M300 132V34"/>
        <path d="M258 137L462 35" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M300 116L340 96"/>
        <path class="fa2" d="M300 116L380 76"/>
        <text class="flg" x="260" y="42">C(A): y = x/2</text>
        <text class="fl" x="346" y="108">a₁</text>
        <text class="fl" x="386" y="88">a₂</text>
      </svg>
      <figcaption>Balra a nulltér, a (−2, 1) irányú egyenes. Jobbra a két oszlop, amelyek ugyanarra mutatnak.</figcaption>
    </figure>
    <p>A $\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$ mátrixnál a feltétel $2x+4y=0,$ vagyis $x=-2y.$ A (−2, 1) és minden számszorosa eltűnik. A második sor ugyanezt mondja, nem ad új feltételt.</p>
    <p>Ha a determináns nem nulla, csak az origó tűnik el. Ilyenkor a képből visszaszámolható, mi volt a bemenet. A nulltér mérete azt mutatja, mennyi információ veszett el közben.</p>
    <p class="takeaway"><b>Amit a műszer nem lát</b>Egy mérőrendszer nulltere az, amit nem vesz észre. Ha a két ismeretlenedet két olyan érzékelő figyeli, amelyik ugyanazt méri, lesz olyan mozgás, amelyről egyik sem szól.</p>
    <span class="folio">26</span>
  </section>

  <!-- ===== 27. lap (bal): 3.4 rang ===== -->
  <section class="pg chap" data-name="3.4 · Mekkora a kép?">
    <p class="kicker">3.4, rang</p>
    <h2>Mekkora a kép?</h2>
    <p class="dropcap">Az oszlopokat meg lehet számolni, de nem biztos, hogy mindegyik ad valami újat. A <i>rang</i> azt számolja, hány független irány van köztük. Ez az oszloptér dimenziója.</p>
    <div class="formula">$$\operatorname{rang}(A)+\dim N(A)=2$$</div>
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
        <text class="fl" x="84" y="137" text-anchor="middle">oszloptér: sík</text>
        <path class="fgl" d="M182 46H298M182 62H298M182 78H298M182 94H298M182 110H298M182 126H298M198 46V126M214 46V126M230 46V126M246 46V126M262 46V126M278 46V126"/>
        <path class="fax faxa" d="M182 96H298M240 130V38"/>
        <path d="M184 124L296 68" fill="none" stroke="#856022" stroke-width="2" stroke-dasharray="6 4"/>
        <path class="fa1" d="M240 96L272 80"/>
        <path class="fa2" d="M240 96L296 68"/>
        <text class="fl" x="240" y="137" text-anchor="middle">oszloptér: egyenes</text>
        <path class="fgl" d="M338 46H454M338 62H454M338 78H454M338 94H454M338 110H454M338 126H454M354 46V126M370 46V126M386 46V126M402 46V126M418 46V126M434 46V126"/>
        <path class="fax faxa" d="M338 86H454M396 130V38"/>
        <circle class="fdot" cx="396" cy="86" r="4"/>
        <text class="fl" x="396" y="137" text-anchor="middle">oszloptér: pont</text>
      </svg>
      <figcaption>Kettes rang: sík. Egyes: egyenes. Nullás: csak az origó, és ilyen egyetlen mátrix van, a csupa nulla.</figcaption>
    </figure>
    <p>A képlet mérleg. Két irány jön be. Amelyik nem jelenik meg a kimeneten, az a nulltérben van. Semmi nem vész el nyomtalanul, és semmi nem lesz a semmiből. Nagyobb mátrixnál a 2 helyére az oszlopok száma kerül.</p>
    <p>Van benne egy meglepetés. Ha a sorok közül válogatod ki a függetleneket, ugyanennyit kapsz. Két egyenlet, amelyik ugyanazt mondja, és két oszlop, amelyik ugyanarra mutat, egyazon hiány két oldala.</p>
    <p class="takeaway"><b>A mérésnél vigyázz</b>Kerekített számoknál a rang ritkán látszik tisztán. Két majdnem párhuzamos oszlop papíron kettes rang, a gyakorlatban inkább egyes.</p>
    <span class="folio">27</span>
  </section>

  <!-- ===== 28. lap (jobb): 3.5 bázis és dimenzió ===== -->
  <section class="pg chap" data-name="3.5 · Független irányok">
    <p class="kicker">3.5, bázis és dimenzió</p>
    <h2>Független irányok</h2>
    <p class="dropcap">Hány nyíl kell ahhoz, hogy egy alteret leírj? Annyi, amennyivel mindenhová eljutsz, de egy se fölöslegesen. Az ilyen készlet a <i>bázis</i>.</p>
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
      <figcaption>Balra két független irány. Jobbra a harmadik nyíl az első kettő összege, új helyre nem visz.</figcaption>
    </figure>
    <p>A (2, 1) és az (1, 2) bázis a síkban. Egyik sem számszorosa a másiknak, és ketten mindent kikevernek. Az (1, 1), a (2, 1) és a (3, 2) együtt nem az, mert a harmadik az első kettő összege.</p>
    <p>Bázisból végtelen sok van, a darabszámuk viszont mindig egyforma. Ez a szám a <i>dimenzió</i>. Az egyenesé egy, a síké kettő, az origóé nulla, a bázisa pedig üres.</p>
    <p class="takeaway"><b>Válassz jól</b>Egy rossz bázisban minden számolás kusza, egy jóban majdnem magától megy. A 2. fejezet sajátvektorai is ezért hasznosak: ott a mátrix egyszerű szorzássá válik.</p>
    <span class="folio">28</span>
  </section>

  <!-- ===== 29. lap (bal): 3.6 teljes megoldás ===== -->
  <section class="pg chap" data-name="3.6 · A teljes megoldás">
    <p class="kicker">3.6, a teljes megoldás</p>
    <h2>Egy pont és a nulltér</h2>
    <p class="dropcap">Ha egy lineáris egyenletnek több megoldása van, akkor végtelen sok, és mind egyetlen képletbe fér. Kell hozzá egy tetszőleges megoldás, $x_p,$ és a teljes nulltér.</p>
    <div class="formula">$$x=x_p+x_n,\qquad Ax_p=b,\quad Ax_n=0$$</div>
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
      <figcaption>Balra a megoldások egyenese: a nulltér, eltolva az $x_p$ pontba. Jobbra mindegyiknek ugyanaz a képe, a (4, 2).</figcaption>
    </figure>
    <p>Legyen a mátrix $\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$ és $b=(4,2).$ Egy megoldás a (0, 1), a nulltér iránya a (−2, 1). A többi megoldás $(0,1)+t\,(-2,1).$ Ha $t=-1,$ ez a (2, 0). Behelyettesítve is jó: $2\cdot2=4$ és $1\cdot2=2.$</p>
    <p>Azért jó mind, mert $A(x_p+x_n)=b+0.$ És más nincs: két megoldás különbségét a mátrix nullába viszi, tehát a nulltérben van.</p>
    <p class="takeaway"><b>Ismerős lesz</b>A differenciálegyenleteknél ugyanez a szerkezet: egy partikuláris megoldás, plusz a homogén egyenlet összes megoldása. Ott is lineáris a feladat, ezért ott is ez a válasz.</p>
    <span class="folio">29</span>
  </section>

  <!-- ===== 30. lap (jobb): összefoglaló 3 ===== -->
  <section class="pg chap" data-name="Összefoglaló · 3. fejezet">
    <p class="kicker">3. fejezet, összefoglaló</p>
    <h2>Ami ebből megmarad</h2>
    <ul class="sumlist">
      <li><b>Altér.</b> Összeadással és szorzással nem lehet kilépni belőle. Az origó mindig benne van.</li>
      <li><b>Oszloptér.</b> Amit a mátrix elő tud állítani. Az $Ax=b$ akkor oldható meg, ha a $b$ benne van.</li>
      <li><b>Nulltér.</b> Amit a mátrix eltüntet. Ha csak az origó, a megoldás egyértelmű.</li>
      <li><b>Rang.</b> A független oszlopok száma. A rang és a nulltér dimenziója együtt az oszlopok száma.</li>
      <li><b>Bázis.</b> A legkevesebb irány, amely mindent leír. A darabszáma a dimenzió.</li>
      <li><b>Teljes megoldás.</b> Egy megoldás, plusz a nulltér.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>A $\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$ mátrixban írd át az egyik számot úgy, hogy a rang kettő legyen. Mi lett a nulltérrel?</li>
        <li>Két különböző, origón átmenő egyenes közös része is altér. Melyik?</li>
        <li>A 29. lap egyenletében mi a megoldás $t=1$-nél? Ellenőrizd, hogy ennek is (4, 2) a képe.</li>
      </ol>
    </div>
    <span class="folio">30</span>
  </section>

  <!-- ===== 31. lap (bal): kísérlet útmutató 3 ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató (3. fejezet)">
    <p class="kicker">kísérlet, útmutató</p>
    <h2>Mire figyelj a kísérletben?</h2>
    <p class="dropcap">Két sík van egymás mellett. A bal oldali a bemenet: vörös szaggatott a nulltér, arany a sortér. A jobb oldali a kimenet: arany az oszloptér, vörös nyíl a $b$ vektor. A két alsó csúszka a $b$-t mozgatja.</p>
    <ol class="steps">
      <li><b>Teljes rang.</b> Vidd a $b$ nyilat bárhová. Mindig van megoldás, a nulltér csak az origó.</li>
      <li><b>Összenyomott.</b> Az oszlopok egy egyenesre esnek. A $b=(1,1)$ nincs rajta, tehát nincs megoldás. Állítsd (2, 1)-re, és megjelenik a megoldások egyenese.</li>
      <li><b>Tükrözés.</b> A determináns −1, a rang mégis kettő. Az átfordítás nem veszít el semmit.</li>
      <li><b>Nulla.</b> Minden az origóba esik. A nulltér az egész sík, és csak a $b=(0,0)$ érhető el.</li>
    </ol>
    <p>Figyeld meg az Összenyomott esetnél a bal oldalt: a vörös és az arany vonal merőleges egymásra. Mindig így van. Az $Ax=0$ éppen azt mondja ki, hogy az $x$ merőleges minden sorra.</p>
    <p class="takeaway"><b>Mérleg</b>A rang meg a nulltér dimenziója minden állásban kettő. Próbáld elrontani.</p>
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
        <div class="readout"><span>rang: <b data-rank>2</b></span><span>nulltér dimenziója: <b data-null>0</b></span><span>det: <b data-det>3,00</b></span><span>$A\cdot x$ $=$ b: <b data-b>van megoldás</b></span></div>
      </div>
    </div>
    <p class="demo-note">Balra a bemenet: vörös szaggatott a nulltér, arany a sortér. Jobbra a kimenet: arany az oszloptér, vörös szaggatott a bal oldali nulltér, vörös nyíl a b.</p>
    <span class="folio">32</span>
  </section>

  <!-- ===== 33. lap (bal): 4. fejezet nyitó ===== -->
  <section class="pg chap" data-name="4. fejezet · Az ortogonalitás">
    <p class="kicker">4. fejezet, merőleges irányok</p>
    <h2>Az ortogonalitás</h2>
    <p class="dropcap">Papíron a merőlegest derékszögű vonalzóval ellenőrzöd. Számokkal egyetlen szorzás és összeadás elég hozzá, és ez száz dimenzióban is működik, ahol vonalzó már nincs.</p>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Balra két merőleges vektor, jobbra egy vektor vetítése egy egyenesre">
        <rect class="fpanel" x="14" y="26" width="219" height="116" rx="4"/><rect class="fpanel" x="247" y="26" width="219" height="116" rx="4"/><text class="flt" x="26" y="16">MERŐLEGESEK</text><text class="flt" x="259" y="16">VETÍTÉS</text><path class="fax faxa" d="M28.0 122H220"/><path class="fax faxa" d="M120 134.0V32.0"/><path class="fa1" d="M120 122L180 102"/><path class="fa2" d="M120 122L100 62"/><path d="M128.5 119.2L125.7 110.6L117.2 113.5" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="186" y="97" text-anchor="start">a</text><text class="fl" x="92" y="64" text-anchor="end">b</text><path d="M270.0 132.0L450.0 72.0" style="fill:none;stroke:#5f492a;stroke-width:1.5;"/><path class="fa2" d="M300 122L340 42"/><path d="M340 42L360 102" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path class="fa1" d="M300 122L360 102"/><path d="M351.5 104.8L348.6 96.3L357.2 93.5" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="334" y="44" text-anchor="end">b</text><text class="fl" x="364" y="117" text-anchor="start">p</text><text class="fl" x="357.0" y="75.0" text-anchor="start">r</text>
      </svg>
      <figcaption>Balra két merőleges vektor. Jobbra a $b$ árnyéka az egyenesen a $p,$ és ami kimarad, az $r.$</figcaption>
    </figure>
    <p>A jobb oldali ábra az egész fejezet. Van valami, amit el akarsz érni, és van, ami elérhető. A legjobb közelítés ott van, ahová a merőleges esik.</p>
    <p>Így illesztünk egyenest szórt mérési pontokra, így bontunk erőt összetevőkre, és így javítja ki a GPS a sok pontatlan távolságot egyetlen helyzetté. Előbb egyenesre vetítünk, aztán altérre, végül készítünk olyan bázist, amelyben minden irány merőleges a többire.</p>
    <span class="folio">33</span>
  </section>

  <!-- ===== 34. lap (jobb): 4.1 skalárszorzat ===== -->
  <section class="pg chap" data-name="4.1 · Skalárszorzat és merőlegesség">
    <p class="kicker">4.1, skalárszorzat</p>
    <h2>Merőlegesség számokkal</h2>
    <p class="dropcap">Szorozd össze a két vektor megfelelő koordinátáit, és add össze. Egyetlen szám lesz belőle, és az megmondja, mennyire mutatnak egy irányba.</p>
    <div class="formula">$$a\cdot b=a_1b_1+a_2b_2=|a|\,|b|\cos\theta$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Az a = (3, 1) és b = (2, 4) vektor 45 fokot zár be">
        <rect class="fpanel" x="14" y="8" width="452" height="134" rx="4"/><path class="fax faxa" d="M148 126H324"/><path class="fax faxa" d="M170 137.0V18.2"/><path class="fa1" d="M170 126L236 104"/><path class="fa2" d="M170 126L214 38"/><path d="M202.3 115.2A34 34 0 0 0 185.2 95.6" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/><text class="fl" x="242" y="99" text-anchor="start">a = (3, 1)</text><text class="fl" x="222" y="42" text-anchor="start">b = (2, 4)</text><text class="fl" x="205.5" y="96.5" text-anchor="start">45°</text>
      </svg>
      <figcaption>Két vektor, amelyről ránézésre nem mondanád meg, hogy éppen 45 fokot zár be.</figcaption>
    </figure>
    <p>Ha nulla, merőlegesek. Ha pozitív, hegyesszöget zárnak be, ha negatív, tompaszöget. Önmagával szorozva a hossz négyzetét kapod, ami Pitagorasz tétele.</p>
    <p><b>Példa.</b> $a=(3,1)$ és $b=(2,4).$ A szorzat $6+4=10,$ a hosszak $\sqrt{10}$ és $\sqrt{20}.$ A szög koszinusza $10/\sqrt{200}=1/\sqrt2,$ tehát 45 fok.</p>
    <p class="takeaway"><b>Munka</b>Ha az egyik vektor erő, a másik elmozdulás, a skalárszorzat a végzett munka. Az útra merőleges erő nem dolgozik.</p>
    <span class="folio">34</span>
  </section>

  <!-- ===== 35. lap (bal): 4.2 vetítés egyenesre ===== -->
  <section class="pg chap" data-name="4.2 · Vetítés egyenesre">
    <p class="kicker">4.2, vetítés</p>
    <h2>A legközelebbi pont egy egyenesen</h2>
    <p class="dropcap">Állsz a $b$ pontban, előtted egy egyenes. Melyik pontja van hozzád a legközelebb? Az, amelyikhez merőlegesen érsz oda.</p>
    <div class="formula">$$p=\frac{a\cdot b}{a\cdot a}\,a,\qquad r=b-p,\qquad r\cdot a=0$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="A b = (4, 8) vetülete az a = (3, 1) egyenesén p = (6, 2), a maradék r merőleges az egyenesre">
        <rect class="fpanel" x="14" y="8" width="452" height="134" rx="4"/><path d="M124 138.7L384 52" style="fill:none;stroke:#5f492a;stroke-width:1.5;"/><path class="fa2" d="M150 130L202 26"/><path d="M202 26L228 104" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path class="fa1" d="M150 130L228 104"/><path d="M219.5 106.8L216.6 98.3L225.2 95.5" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><circle class="fdotg" cx="189" cy="117" r="3.2"/><text class="fl" x="187" y="132" text-anchor="start">a</text><text class="fl" x="210" y="32" text-anchor="start">b = (4, 8)</text><text class="fl" x="232" y="121" text-anchor="start">p = (6, 2)</text><text class="fl" x="223" y="68" text-anchor="start">r</text><text class="fl" x="390" y="55">a egyenese</text>
      </svg>
      <figcaption>A lenti példa. A $p$ az egyenesen van, az $r$ merőleges rá.</figcaption>
    </figure>
    <p>A képletet nem kell megjegyezni. A keresett pont az egyenesen van, tehát $p=t\,a.$ A maradék merőleges, tehát $(b-t\,a)\cdot a=0.$ Ebből $t$ azonnal kijön.</p>
    <p><b>Példa.</b> $a=(3,1)$ és $b=(4,8).$ Ekkor $t=20/10=2,$ a vetület $p=(6,2),$ a maradék $r=(-2,6).$ Ellenőrzés: $-6+6=0.$</p>
    <p class="takeaway"><b>Miért a merőleges a legrövidebb?</b>Az egyenes bármely másik pontjáig mért távolság egy derékszögű háromszög átfogója, amelynek az $r$ az egyik befogója.</p>
    <span class="folio">35</span>
  </section>

  <!-- ===== 36. lap (jobb): 4.3 vetítés alterekre ===== -->
  <section class="pg chap" data-name="4.3 · Vetítés alterekre">
    <p class="kicker">4.3, projekciós mátrix</p>
    <h2>Vetítés egy altérre</h2>
    <p class="dropcap">Ha egyenes helyett síkra vagy nagyobb altérre vetítesz, a gondolat ugyanaz, csak a $t$ helyére több szám kerül. Tedd az altér bázisvektorait egy $A$ mátrix oszlopaiba.</p>
    <div class="formula">$$P=A\,(A^{T}A)^{-1}A^{T}$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="A b vektor merőleges vetülete egy síkra: p a síkban van, r merőleges a síkra">
        <rect class="fpanel" x="14" y="20" width="452" height="122" rx="4"/><path class="fimg" d="M150 130L194 82H318L274 130Z" style="opacity:.55"/><path class="fa2" d="M194 118L256 40"/><path class="fa1" d="M194 118L256 102"/><path d="M256 44V99" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M256 92L247 94.4V104" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="262" y="42">b</text><text class="fl" x="262" y="108">p = Pb</text><text class="fl" x="262" y="72">r</text><text class="fl" x="162" y="127">S</text>
      </svg>
      <figcaption>A $b$-ből a síkra ejtett merőleges talppontja a $p.$ Az $r$ a sík minden irányára merőleges.</figcaption>
    </figure>
    <p>Két tulajdonsága van, és ezekről minden vetítés fölismerhető. $P^2=P,$ mert aki már rajta van a síkon, az a helyén marad. És $P^T=P,$ mert merőlegesen vetítünk, nem ferdén.</p>
    <p><b>Példa.</b> Az előző lap egyeneséhez $P=\frac1{10}\begin{pmatrix}9&3\\3&1\end{pmatrix}$ tartozik. A (4, 8)-at a (6, 2)-be viszi, ahogy kézzel is kijött. A (6, 2)-t már nem mozdítja.</p>
    <p class="takeaway"><b>A maradék is vetítés</b>Az $I-P$ mátrix az $r$-et adja, vagyis a merőleges irányra vetít. A kettő együtt az egész vektor, átfedés nélkül.</p>
    <span class="folio">36</span>
  </section>

  <!-- ===== 37. lap (bal): 4.4 legkisebb négyzetek ===== -->
  <section class="pg chap" data-name="4.4 · Legkisebb négyzetek">
    <p class="kicker">4.4, legkisebb négyzetek</p>
    <h2>Megoldhatatlan egyenlet megoldása</h2>
    <p class="dropcap">Négy mérésed van, és egyenest keresel hozzájuk. Négy egyenlet, két ismeretlen, pontos megoldás nincs. A $b$ nem esik bele az oszloptérbe. Vetítsd rá.</p>
    <div class="formula">$$A^{T}A\,\hat x=A^{T}b$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Balra négy mérés és a rájuk illesztett egyenes, jobbra ugyanez mint vetítés az oszlopok terére">
        <rect class="fpanel" x="14" y="26" width="219" height="116" rx="4"/><rect class="fpanel" x="247" y="26" width="219" height="116" rx="4"/><text class="flt" x="26" y="16">NÉGY MÉRÉS, EGY EGYENES</text><text class="flt" x="259" y="16">UGYANEZ VETÍTÉSKÉNT</text><path class="fax faxa" d="M44 130H222"/><path class="fax faxa" d="M58 138V34"/><path d="M48.4 104.0L211.6 36.0" style="fill:none;stroke:#8c1d1d;stroke-width:2"/><path d="M58 110L58 100.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="58" cy="110" r="3.6"/><path d="M106 70L106 80.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="106" cy="70" r="3.6"/><path d="M154 50L154 60.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="154" cy="50" r="3.6"/><path d="M202 50L202 40.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="202" cy="50" r="3.6"/><text class="fl" x="139.6" y="96.0">y = 1,5 + t</text><path class="fimg" d="M270 130L314 82H438L394 130Z" style="opacity:.55"/><path class="fa2" d="M314 118L376 40"/><path class="fa1" d="M314 118L376 102"/><path d="M376 44V99" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M376 92L367 94.4V104" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="382" y="42">b</text><text class="fl" x="382" y="108">p = Ax̂</text><text class="fl" x="382" y="72">e</text><text class="fl" x="282" y="127">C(A)</text>
      </svg>
      <figcaption>Balra a szaggatott szakaszok a hibák. Jobbra ugyanez a feladat: a $b$-hez legközelebbi elérhető pont a $p.$</figcaption>
    </figure>
    <p>Ez a <i>normálegyenlet</i>. Azt mondja ki, hogy az $e=b-A\hat x$ hiba merőleges minden oszlopra. Ennél közelebb nem lehet jutni, a négyzetösszeg itt a legkisebb.</p>
    <p><b>Példa.</b> A 0., 1., 2. és 3. órában 1, 3, 4 és 4 a mért érték. Az $y=C+Dt$ egyeneshez $4C+6D=12$ és $6C+14D=23$ tartozik, ebből $C=1{,}5$ és $D=1.$ A hibák −0,5; 0,5; 0,5; −0,5. Az összegük nulla, a négyzetösszegük 1.</p>
    <p class="takeaway"><b>Amire érzékeny</b>A négyzet a nagy hibát bünteti a legjobban. Egyetlen elrontott mérés az egész egyenest maga felé húzza. Illesztés előtt nézd meg a pontokat, utána a hibákat.</p>
    <span class="folio">37</span>
  </section>

  <!-- ===== 38. lap (jobb): 4.5 Gram-Schmidt ===== -->
  <section class="pg chap" data-name="4.5 · Gram–Schmidt">
    <p class="kicker">4.5, Gram–Schmidt</p>
    <h2>Merőleges bázis készítése</h2>
    <p class="dropcap">Merőleges irányokkal könnyű dolgozni, mert nem zavarják egymást. Ha nem ilyeneket kaptál, csinálhatsz belőlük: mindegyikből vond ki azt, ami az előzőkben már benne van.</p>
    <div class="formula">$$u_1=v_1,\qquad u_2=v_2-\frac{v_2\cdot u_1}{u_1\cdot u_1}\,u_1$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="A v2 = (4, 8) vektorból levonva a (6, 2) vetületet az u2 = (-2, 6) marad, amely merőleges az u1-re">
        <rect class="fpanel" x="14" y="8" width="452" height="134" rx="4"/><path d="M124 138.7L384 52" style="fill:none;stroke:#5f492a;stroke-width:1.5;"/><path class="fa2" d="M150 130L202 26"/><path d="M202 26L228 104" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M202 26L124 52" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path class="fak" d="M150 130L228 104"/><path class="fa1" d="M150 130L189 117"/><path class="fa1" d="M150 130L124 52"/><path d="M158.5 127.2L155.7 118.6L147.2 121.5" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="185" y="133" text-anchor="start">u₁</text><text class="fl" x="210" y="32" text-anchor="start">v₂ = (4, 8)</text><text class="fl" x="232" y="121" text-anchor="start">levont vetület: (6, 2)</text><text class="fl" x="116" y="54" text-anchor="end">u₂ = (−2, 6)</text>
      </svg>
      <figcaption>A $v_2$-ből kivonjuk az $u_1$ irányú részét. Ami marad, az $u_2,$ merőleges rá.</figcaption>
    </figure>
    <p><b>Példa.</b> $v_1=(3,1)$ és $v_2=(4,8).$ A levont vetület (6, 2), tehát $u_2=(-2,6).$ Egységnyi hosszra osztva $\frac1{\sqrt{10}}(3,1)$ és $\frac1{\sqrt{10}}(-1,3).$</p>
    <p>A harmadik vektorból két vetületet vonsz le, a negyedikből hármat. Az altér közben nem változik, csak a leírása lesz kényelmesebb. Mátrixszal fölírva ez az $A=QR$ fölbontás: a $Q$ oszlopai az új, egységnyi irányok, az $R$ a levonásokat őrzi, és a főátlója alatt csupa nulla áll.</p>
    <p class="takeaway"><b>Kézben jó, gépen óvatosan</b>Majdnem párhuzamos vektoroknál két közeli számot vonsz ki egymásból, és a kerekítési hiba fölnagyul. A programok ezért többnyire más úton számolják a $QR$-t.</p>
    <span class="folio">38</span>
  </section>

  <!-- ===== 39. lap (bal): 4.6 ortogonális mátrixok ===== -->
  <section class="pg chap" data-name="4.6 · Ortogonális mátrixok">
    <p class="kicker">4.6, ortogonális mátrixok</p>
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
    <p>A merőlegesség minden m soros, n oszlopos, r rangú mátrixban ott van. A négy altér két merőleges pár: a bemeneten a sortér és a nulltér, a kimeneten az oszloptér és a bal oldali nulltér. Ez utóbbi a transzponált mátrix nulltere. A párok kitöltik a terüket: <span style="white-space:nowrap">$r+(n-r)=n$</span> és <span style="white-space:nowrap">$r+(m-r)=m.$</span></p>
    <p class="takeaway"><b>Ezért szeretik</b>Négyzetes mátrixnál a QᵀQ = I ingyen adja az inverzet, és szorzáskor a hiba sem nő meg. Általános mátrixnál a négy altér két merőleges párra bontja a teret.</p>
    <span class="folio">39</span>
  </section>

  <!-- ===== 40. lap (jobb): összefoglaló 4 ===== -->
  <section class="pg chap" data-name="Összefoglaló · 4. fejezet">
    <p class="kicker">4. fejezet, összefoglaló</p>
    <h2>Ami ebből megmarad</h2>
    <ul class="sumlist">
      <li><b>Skalárszorzat.</b> $a\cdot b=0,$ ha a két vektor merőleges.</li>
      <li><b>Vetítés egyenesre.</b> A legközelebbi pont. A maradék merőleges az egyenesre.</li>
      <li><b>Vetítés altérre.</b> $P=A(A^TA)^{-1}A^T.$ Kétszer vetíteni ugyanaz, mint egyszer.</li>
      <li><b>Legkisebb négyzetek.</b> Ha nincs pontos megoldás, a hiba legyen merőleges az oszloptérre.</li>
      <li><b>Gram–Schmidt.</b> Vond le, ami az előző irányokban már benne van.</li>
      <li><b>Ortogonális mátrix.</b> $Q^TQ=I.$ A hosszak és a szögek maradnak.</li>
    </ul>
    <div class="qs">
      <p class="qs-h">Gondold tovább</p>
      <ol>
        <li>Keress a (2, 1)-hez olyan vektort, amely merőleges rá és ugyanolyan hosszú. Hány ilyen van?</li>
        <li>Vetítsd a (3, 4)-et a vízszintes tengelyre. Mennyi a maradék, és mire merőleges?</li>
        <li>A 37. lap négy hibájának összege nulla. Véletlen? Nézd meg az $A$ első oszlopát.</li>
      </ol>
    </div>
    <span class="folio">40</span>
  </section>

  <!-- ===== 41. lap (bal): kísérlet útmutató 4 ===== -->
  <section class="pg chap" data-name="Kísérlet · útmutató (4. fejezet)">
    <p class="kicker">kísérlet, útmutató</p>
    <h2>Mire figyelj a kísérletben?</h2>
    <p class="dropcap">Egy vektort vetítünk egy egyenesre. Az arany nyíl a $b,$ a vörös a vetülete, a $p,$ a szaggatott a maradék $r.$ A felső csúszka az egyenest forgatja, a két alsó a $b$-t mozgatja.</p>
    <ol class="steps">
      <li><b>Általános.</b> Forgasd körbe az egyenest. A vetület nő és fogy, a maradék mindig merőleges marad.</li>
      <li><b>Merőleges.</b> A vetület nulla, a maradék maga a $b.$</li>
      <li><b>Párhuzamos.</b> Az egyenes 30 fokos, a $b$ kb. 27. A maradék hossza csak 0,13.</li>
      <li><b>45°.</b> A $b=(2,2)$ pontosan az egyenesen van. Nincs maradék, a vetítés nem változtat rajta.</li>
    </ol>
    <p>Ha csak az egyenest forgatod, a $|p|$ és az $|r|$ egymás rovására nő. A $|p|^2+|r|^2$ minden állásban a $b$ hosszának négyzete, mert a három vektor derékszögű háromszöget zár be.</p>
    <p class="takeaway"><b>Keresd meg</b>Állíts be egy tetszőleges $b$-t, és forgasd az egyenest, amíg a maradék a legkisebb. Éppen a $b$ irányánál fogsz megállni.</p>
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
    <p class="demo-note">Arany nyíl: b. Vörös: a vetülete, p. Szaggatott: a maradék, r.</p>
    <span class="folio">42</span>
  </section>
`);
