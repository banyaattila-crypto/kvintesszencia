/* A tér nyelve, 4. fejezet (51–60. lap). */
KV.lapok("strang", String.raw`
  <!-- ===== 51. lap (bal): 4. fejezet nyitó ===== -->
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
    <span class="folio">51</span>
  </section>

  <!-- ===== 52. lap (jobb): 4.1 skalárszorzat ===== -->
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
    <span class="folio">52</span>
  </section>

  <!-- ===== 53. lap (bal): 4.2 vetítés egyenesre ===== -->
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
    <span class="folio">53</span>
  </section>

  <!-- ===== 54. lap (jobb): 4.3 vetítés alterekre ===== -->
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
    <span class="folio">54</span>
  </section>

  <!-- ===== 55. lap (bal): 4.4 legkisebb négyzetek ===== -->
  <section class="pg chap" data-name="4.4 · Legkisebb négyzetek">
    <p class="kicker">4.4, legkisebb négyzetek</p>
    <h2>Megoldhatatlan egyenlet megoldása</h2>
    <p class="dropcap">Négy mérésed van, és egyenest keresel hozzájuk. Négy egyenlet, két ismeretlen, pontos megoldás nincs. A $b$ nem esik bele az oszloptérbe. Vetítsd rá.</p>
    <div class="formula">$$A^{T}A\,\hat x=A^{T}b$$</div>
    <figure class="fig">
      <svg viewBox="0 0 480 150" role="img" aria-label="Balra négy mérés és a rájuk illesztett egyenes, jobbra ugyanez mint vetítés az oszloptérre">
        <rect class="fpanel" x="14" y="26" width="219" height="116" rx="4"/><rect class="fpanel" x="247" y="26" width="219" height="116" rx="4"/><text class="flt" x="26" y="16">NÉGY MÉRÉS, EGY EGYENES</text><text class="flt" x="259" y="16">UGYANEZ VETÍTÉSKÉNT</text><path class="fax faxa" d="M44 130H222"/><path class="fax faxa" d="M58 138V34"/><path d="M48.4 104.0L211.6 36.0" style="fill:none;stroke:#8c1d1d;stroke-width:2"/><path d="M58 110L58 100.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="58" cy="110" r="3.6"/><path d="M106 70L106 80.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="106" cy="70" r="3.6"/><path d="M154 50L154 60.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="154" cy="50" r="3.6"/><path d="M202 50L202 40.0" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:2 2"/><circle class="fdotg" cx="202" cy="50" r="3.6"/><text class="fl" x="139.6" y="96.0">y = 1,5 + t</text><path class="fimg" d="M270 130L314 82H438L394 130Z" style="opacity:.55"/><path class="fa2" d="M314 118L376 40"/><path class="fa1" d="M314 118L376 102"/><path d="M376 44V99" style="fill:none;stroke:#3a2c1c;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M376 92L367 94.4V104" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/><text class="fl" x="382" y="42">b</text><text class="fl" x="382" y="108">p = Ax̂</text><text class="fl" x="382" y="72">e</text><text class="fl" x="282" y="127">C(A)</text>
      </svg>
      <figcaption>Balra a szaggatott szakaszok a hibák. Jobbra ugyanez a feladat: a $b$-hez legközelebbi elérhető pont a $p.$</figcaption>
    </figure>
    <p>Ez a <i>normálegyenlet</i>. Azt mondja ki, hogy az $e=b-A\hat x$ hiba merőleges minden oszlopra. Ennél közelebb nem lehet jutni, a négyzetösszeg itt a legkisebb.</p>
    <p><b>Példa.</b> A 0., 1., 2. és 3. órában 1, 3, 4 és 4 a mért érték. Az $y=C+Dt$ egyeneshez $4C+6D=12$ és $6C+14D=23$ tartozik, ebből $C=1{,}5$ és $D=1.$ A hibák −0,5; 0,5; 0,5; −0,5. Az összegük nulla, a négyzetösszegük 1.</p>
    <p class="takeaway"><b>Amire érzékeny</b>A négyzet a nagy hibát bünteti a legjobban. Egyetlen elrontott mérés az egész egyenest maga felé húzza. Illesztés előtt nézd meg a pontokat, utána a hibákat.</p>
    <span class="folio">55</span>
  </section>

  <!-- ===== 56. lap (jobb): 4.5 Gram-Schmidt ===== -->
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
    <span class="folio">56</span>
  </section>

  <!-- ===== 57. lap (bal): 4.6 ortogonális mátrixok ===== -->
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
    <span class="folio">57</span>
  </section>

  <!-- ===== 58. lap (jobb): összefoglaló 4 ===== -->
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
        <li>Az 55. lap négy hibájának összege nulla. Véletlen? Nézd meg az $A$ első oszlopát.</li>
      </ol>
    </div>
    <span class="folio">58</span>
  </section>

  <!-- ===== 59. lap (bal): kísérlet útmutató 4 ===== -->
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
    <span class="folio">59</span>
  </section>

  <!-- ===== 60. lap (jobb): kísérlet ===== -->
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
    <span class="folio">60</span>
  </section>
`, 4);
