/* A tér nyelve, 3. fejezet (59–68. lap). */
KV.lapok("strang", String.raw`
  <!-- ===== 59. lap (bal): 3. fejezet nyitó ===== -->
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
    <span class="folio">59</span>
  </section>

  <!-- ===== 60. lap (jobb): 3.1 altér ===== -->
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
    <span class="folio">60</span>
  </section>

  <!-- ===== 61. lap (bal): 3.2 oszloptér ===== -->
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
    <span class="folio">61</span>
  </section>

  <!-- ===== 62. lap (jobb): 3.3 nulltér ===== -->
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
    <span class="folio">62</span>
  </section>

  <!-- ===== 63. lap (bal): 3.4 rang ===== -->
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
    <span class="folio">63</span>
  </section>

  <!-- ===== 64. lap (jobb): 3.5 bázis és dimenzió ===== -->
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
    <span class="folio">64</span>
  </section>

  <!-- ===== 65. lap (bal): 3.6 teljes megoldás ===== -->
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
    <span class="folio">65</span>
  </section>

  <!-- ===== 66. lap (jobb): összefoglaló 3 ===== -->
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
        <li>A 65. lap egyenletében mi a megoldás $t=1$-nél? Ellenőrizd, hogy ennek is (4, 2) a képe.</li>
      </ol>
    </div>
    <span class="folio">66</span>
  </section>

  <!-- ===== 67. lap (bal): kísérlet útmutató 3 ===== -->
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
    <span class="folio">67</span>
  </section>

  <!-- ===== 68. lap (jobb): kísérlet ===== -->
  <section class="pg demo-page" data-name="Kísérlet · A négy altér">
    <div class="demo-head"><h3>A négy altér</h3><span>húzd a csúszkákat</span></div>
    <div class="demo" data-demo="strang-c">
      <div class="dcv"><canvas aria-label="A mátrix négy tere: bemenet a nulltérrel és a sortérrel, kimenet az oszloptérrel és a b vektorral"></canvas></div>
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
    <span class="folio">68</span>
  </section>

`, 3);
