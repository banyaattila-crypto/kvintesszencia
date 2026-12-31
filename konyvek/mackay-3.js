'use strict';
/* III. kötet (MacKay): Üzenet a zajban, 3. fejezet: Zajos csatornák kódolása (20 lap: 47–66. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{ut,V,A,K,vonal,doboz,sor,fix}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const H2=p=>p<=1e-9||p>=1-1e-9?0:-(p*Math.log2(p)+(1-p)*Math.log2(1-p));

/* 47. lap: nyitó – forrás, tömörítő, csatornakódoló, zajos csatorna, dekóderek */
const lanc=svg('Az üzenet útja: forráskódoló, csatornakódoló, zajos csatorna és a két dekóder lánca',`${doboz(14,452,8,134)}${[['FORRÁS','tömörítés',24],['KÓDOLÓ','védelem',114],['CSATORNA','zaj Q(y|x)',204],['DEKÓDER','javítás',294],['VEVŐ','visszafejtés',384]].map(([c,t,x],i)=>`<rect x="${x}" y="44" width="72" height="54" rx="3" style="fill:${i===2?'#8c1d1d':'#a87420'};fill-opacity:${i===2?.14:.11};stroke:${i===2?'#8c1d1d':'#856022'};stroke-width:1.3"/>${fl(x+36,66,c,'middle')}${ft(x+36,84,t,'middle')}${i<4?`<path class="fa2" d="M${x+72} 71H${x+88}"/>`:''}`).join('')}${ft(240,126,'Elválasztási tétel: a tömörítés és a hibajavítás külön is optimális','middle')}`);

/* 48. lap: entrópia Venn-diagram (H(X), H(Y), H(X|Y), H(Y|X), I(X;Y)) */
const vennEnt=svg('Két változó entrópiájának Venn-diagramja: a metszet a kölcsönös információ, a két holdsarló a két feltételes entrópia',`${doboz(14,452,8,134)}<circle cx="208" cy="72" r="50" style="fill:#a87420;fill-opacity:.16;stroke:#856022;stroke-width:1.6"/><circle cx="272" cy="72" r="50" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.6"/>${fl(184,76,'H(X|Y)','middle')}${fl(240,76,'I(X;Y)','middle')}${fl(296,76,'H(Y|X)','middle')}${fl(156,30,'H(X)','end')}${fl(324,30,'H(Y)')}${ft(240,135,'Teljes terület: H(X, Y) = H(X) + H(Y | X) = H(Y) + H(X | Y)','middle')}`);

/* 51. lap: három bináris csatorna (BSC, BEC, Z) */
const csatornak=(()=>{const bx=(x0,cimT,body)=>`${doboz(x0,142)}${cim(x0+8,cimT)}${body}`;
 const c=(x0,r)=>`<circle class="fdotg" cx="${x0+24}" cy="54" r="3.5"/><circle class="fdotg" cx="${x0+24}" cy="112" r="3.5"/>${fl(x0+14,58,'0','end')}${fl(x0+14,116,'1','end')}${r}`;
 const bsc=c(14,`<circle class="fdot" cx="130" cy="54" r="3.5"/><circle class="fdot" cx="130" cy="112" r="3.5"/><path class="fa2" d="M43 54H123M43 112H123"/><path class="fak" d="M43 57L123 109M43 109L123 57"/>${fl(138,58,'0')}${fl(138,116,'1')}${ft(84,47,'1−f','middle')}${ft(84,126,'f','middle')}`);
 const bec=c(169,`<circle class="fdot" cx="285" cy="54" r="3.5"/><circle class="fdot" cx="285" cy="83" r="3.5"/><circle class="fdot" cx="285" cy="112" r="3.5"/><path class="fa2" d="M198 54H278M198 112H278"/><path class="fak" d="M198 56L278 81M198 110L278 85"/>${fl(293,58,'0')}${fl(293,87,'?')}${fl(293,116,'1')}${ft(239,47,'1−f','middle')}${ft(239,126,'törlés: f','middle')}`);
 const zc=c(324,`<circle class="fdot" cx="440" cy="54" r="3.5"/><circle class="fdot" cx="440" cy="112" r="3.5"/><path class="fa2" d="M353 54H433M353 112H433"/><path class="fak" d="M353 109L433 57"/>${fl(448,58,'0')}${fl(448,116,'1')}${ft(394,47,'1','middle')}${ft(394,126,'1−f','middle')}`);
 return svg('Három alapvető zajos csatorna: bináris szimmetrikus, törlő és aszimmetrikus Z-csatorna',bx(14,'BSC',bsc)+bx(169,'BEC (TÖRLŐ)',bec)+bx(324,'Z-CSATORNA',zc))})();

/* 52. lap: kapacitás görbék (BSC, BEC, Z-csatorna f=0.5 I(p1)) */
const kapacitas=(()=>{const X1=f=>38+f*178,Y1=c=>130-c*92;
 const bsc=sor(0,.5,60,f=>[f,1-H2(f)]),bec=sor(0,.95,40,f=>[f,1-f]);
 const X2=p=>270+p*168,Y2=v=>130-v*240;
 const zf=sor(.005,.995,80,p=>[p,H2(p*.5)-p]);
 return svg('Balra a BSC és BEC kapacitása a zaj függvényében, jobbra a Z-csatorna kölcsönös információja p1 függvényében: a csúcs 0,4-nél van',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KAPACITÁS C(f)')}${cim(259,'Z-CSATORNA (f = 0,5)')}${teng(30,224,130,136,28,38)}${vonal(ut(bec,q=>X1(q[0]),q=>Y1(q[1])),A,2.1)}${vonal(ut(bsc,q=>X1(q[0]),q=>Y1(q[1])),V,2.3)}${fl(176,58,'BEC','end')}${fl(98,108,'BSC','end')}${[.25,.5,.75].map(v=>ft(X1(v),141,String(v).replace('.',','),'middle')).join('')}${ft(34,Y1(1)+3,'1','end')}${ft(224,124,'f','end')}
 ${teng(262,458,130,136,28,270)}${vonal(ut(zf,q=>X2(q[0]),q=>Y2(q[1])),V,2.3)}${vonal(`M${X2(.4)} 130V${Y2(Math.log2(5/4)).toFixed(1)}`,K,.9,SZ)}<circle class="fdot" cx="${X2(.4)}" cy="${Y2(Math.log2(5/4)).toFixed(1)}" r="3.4"/>${fl(X2(.42),Y2(Math.log2(5/4))-8,'p₁* = 0,40 (0,322)')}${[0,.4,1].map(v=>ft(X2(v),141,String(v).replace('.',','),'middle')).join('')}${ft(460,124,'p₁','end')}`)})();

/* 54. lap: együttesen tipikus zajfelhők (gömbpakolás) */
const gomb=svg('Minden bemeneti kódszó egy zajfelhőt vetít a tipikus kimenetek terébe: csak nem átfedő felhők különböztethetők meg biztosan',`${doboz(14,452,8,134)}<rect x="26" y="26" width="130" height="98" rx="4" class="fpanel"/><rect x="264" y="24" width="188" height="102" rx="8" style="fill:#a87420;fill-opacity:.09;stroke:#856022;stroke-width:1.4"/>${[46,75,104].map((y,i)=>`<circle class="fdot" cx="91" cy="${y}" r="4"/>${fl(78,y+4,'x'+(i+1),'end')}`).join('')}${[[316,52],[396,60],[346,98]].map(([cx,cy])=>`<circle cx="${cx}" cy="${cy}" r="21" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.3;stroke-dasharray:3 2"/><circle class="fdot" cx="${cx}" cy="${cy}" r="3"/>`).join('')}<path class="fa2" d="M96 46L292 52"/><path class="fa2" d="M96 75L372 60"/><path class="fa2" d="M96 104L322 98"/>${cim(46,'BEMENETEK')}${cim(292,'TIPIKUS KIMENETEK')}${ft(91,136,'2^(NR) kódszó','middle')}${ft(358,139,'tér: 2^(NH(Y)), felhő: 2^(NH(Y|X))','middle')}`);

/* 55. lap: véletlen kódolás hibája R < C vs R > C */
const veletlen=(()=>{const X=r=>56+r*378,Y=p=>130-p*84;
 const g=(N,sz,w)=>{const q=sor(0,1,120,r=>[r,1/(1+Math.exp(-N*(r-.531)))]);return vonal(ut(q,p=>X(p[0]),p=>Y(p[1])),sz,w)};
 return svg('A blokkhiba valószínűsége a kódsebesség függvényében: hosszú blokkoknál a C = 0,531 kapacitásnál éles fal alakul ki',`${doboz(14,452,8,134)}${teng(48,458,130,136,16,56)}${vonal(`M${X(.531)} 130V22`,K,1,SZ)}${g(12,K,1.4)}${g(35,A,1.9)}${g(160,V,2.4)}${fl(X(.531)-8,34,'R < C: hiba → 0','end')}${fl(X(.531)+8,34,'R > C: hiba → 1')}${fl(X(.531)+6,122,'C = 0,531')}${[0,.25,.5,.75,1].map(v=>ft(X(v),141,String(v).replace('.',','),'middle')).join('')}${ft(48,Y(1)+3,'1','end')}${ft(458,124,'R','end')}${fl(62,24,'pB')}`)})();

/* 57. lap: Gauss-csatorna két harangja és Bayes-zsugorítás */
const gauss=(()=>{const X=y=>56+(y+4)*47,Y=v=>130-v*210;
 const bell=mu=>sor(-4,4,100,y=>[y,Math.exp(-.5*(y-mu)**2)/Math.sqrt(2*Math.PI)]);
 return svg('A Gauss-csatornán a +2 és −2 bemeneti jelek szórása σ = 1-es zajharanggá mosódik szét',`${doboz(14,452,8,134)}${teng(46,458,130,136,16,244)}${vonal(ut(bell(-2),q=>X(q[0]),q=>Y(q[1])),A,2.1)}${vonal(ut(bell(2),q=>X(q[0]),q=>Y(q[1])),V,2.3)}${vonal(`M${X(-2)} 130V38`,A,1,SZ)}${vonal(`M${X(2)} 130V38`,V,1,SZ)}${fl(X(-2),32,'x = −2','middle')}${fl(X(2),32,'x = +2','middle')}${[-4,-2,0,2,4].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(458,124,'y','end')}${fl(252,24,'p(y | x)')}`)})();

/* 58. lap: Shannon-Hartley gömbpakolás és C(SNR) görbe */
const shannonHartley=(()=>{const X=s=>268+s*11.6,Y=c=>130-c*44;
 const g=sor(0,16,80,s=>[s,.5*Math.log2(1+s)]);
 return svg('Balra a N-dimenziós gömbpakolás elve a jel- és zajgömbökkel, jobbra a Shannon-Hartley kapacitás görbéje az SNR függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'GÖMBPAKOLÁS')}${cim(259,'SHANNON–HARTLEY')}<circle cx="123" cy="84" r="46" style="fill:#a87420;fill-opacity:.11;stroke:#856022;stroke-width:1.4"/>${[[104,64],[144,68],[114,104],[142,102]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="14" style="fill:#8c1d1d;fill-opacity:.15;stroke:#8c1d1d;stroke-width:1.2;stroke-dasharray:3 2"/><circle class="fdot" cx="${x}" cy="${y}" r="2.4"/>`).join('')}${ft(123,139,'külső sugár: √(N(v+σ²))','middle')}
 ${teng(260,458,130,136,28,268)}${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.4)}<circle class="fdot" cx="${X(15)}" cy="${Y(2)}" r="3.4"/>${fl(X(15)-6,Y(2)-7,'SNR=15 → 2 bit','end')}${[0,5,10,15].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(264,Y(2)+3,'2','end')}${ft(264,Y(1)+3,'1','end')}${ft(456,124,'SNR','end')}${fl(274,38,'C')}`)})();

/* 59. lap: Eb/N0 Shannon-határ görbe (spektrális hatásfok vs Eb/N0 dB) */
const ebn0=(()=>{const X=db=>112+(db+2)*28,Y=e=>130-e*17;
 const sh=sor(.04,5.88,100,e=>[10*Math.log10((2**e-1)/e),e]);
 return svg('A spektrális hatásfok felső határa az egy bitre jutó energia (Eb/N0) függvényében: −1,59 dB alatt semmilyen megbízható átvitel nem lehetséges',`${doboz(14,452,8,134)}<path d="${ut([[10*Math.log10(Math.log(2)),0],...sh,[sh[sh.length-1][0],0]],q=>X(q[0]),q=>Y(q[1]))}Z" class="fimg" style="opacity:.24;stroke:none"/>${teng(46,458,130,136,16,X(0))}${vonal(ut(sh,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(`M${X(-1.592).toFixed(1)} 130V20`,K,1.1,SZ)}${fl(X(-1.592)-6,48,'−1,59 dB','end')}${fl(X(5.5),94,'elérhető','middle')}${fl(X(1.2),46,'lehetetlen','middle')}${[-2,0,2,4,6,8,10].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(X(0)-4,Y(4)+3,'4','end')}${ft(X(0)-4,Y(2)+3,'2','end')}${ft(458,124,'Eb/N0 (dB)','end')}${fl(X(0)+6,24,'C / W')}`)})();

/* 61. lap: űrszonda vs Wi-Fi két üzemmódja */
const link=svg('Két szélsőséges rádiókapcsolat: mélyűri szonda kis SNR-rel és erős hibajavítással, illetve Wi-Fi magas SNR-rel és sűrű modulációval',`${doboz(14,219)}${doboz(247,219)}${cim(26,'MÉLYŰRI KAPCSOLAT')}${cim(259,'WI-FI / 5G (KÖZEL)')}<rect x="28" y="38" width="190" height="40" rx="3" class="fpanel"/>${fl(123,55,'teljesítmény-korlátos','middle')}${ft(123,70,'alacsony SNR, közel −1,59 dB-hez','middle')}${ft(123,104,'hosszú LDPC / turbókód','middle')}${ft(123,122,'kevés bit/Hz, maximális érzékenység','middle')}
 <rect x="261" y="38" width="190" height="40" rx="3" style="fill:#a87420;fill-opacity:.13;stroke:#856022;stroke-width:1.3"/>${fl(356,55,'sávszélesség-korlátos','middle')}${ft(356,70,'magas SNR (15–30 dB)','middle')}${ft(356,104,'sűrű QAM + magas kódsebesség','middle')}${ft(356,122,'sok bit/Hz, nagy adatsebesség','middle')}`);

KV.lapok('mackay',String.raw`
<section class="pg chap" data-name="3. fejezet · Zajos csatornák kódolása">
  <p class="kicker">3. fejezet, zajos csatornák kódolása</p>
  <h2>Mennyi információ fér át a zajon?</h2>
  <p class="dropcap">Az 1. fejezetben láttuk, hogy a Hamming-kód csökkenti a hibát, Shannon pedig azt ígérte, hogy egy $C$ határsebesség alatt tetszőlegesen közel mehetünk a hibamentes átvitelhez. Most kiderül, honnan jön ez a $C$ szám, és miért igaz a tétel.</p>
  <figure class="fig">${lanc}<figcaption>A forrás fölöslegét a forráskódoló eltávolítja, majd a csatornakódoló célzott, zaj ellen védő többletet ad hozzá.</figcaption></figure>
  <p>Elsőre furcsának tűnhet, hogy előbb kivesszük a fölösleget (tömörítés), aztán visszateszünk másfajta fölösleget (hibajavítás). Shannon elválasztási tétele szerint azonban ez nem veszteség: a két lépés függetlenül is eléri ugyanazt az elméleti határt.</p>
  <p>Ebben a fejezetben bevezetjük a feltételes entrópiát és a kölcsönös információt, kiszámoljuk négy csatorna kapacitását, megértjük a véletlen kódolás bizonyítását, majd levezetjük a folytonos Gauss-csatorna Shannon–Hartley-képletét.</p>
  <span class="folio">47</span>
</section>

<section class="pg chap" data-name="8.1 · Együttes és feltételes entrópia">
  <p class="kicker">8.1, összefüggő valószínűségi változók</p>
  <h2>Mennyi bizonytalanság marad?</h2>
  <p class="dropcap">Egy zajos csatornán két változó él egyszerre: az elküldött $X$ és a megérkezett $Y.$ A kettő együttes meglepetését az <i>együttes entrópia</i> méri: $H(X,Y)=\sum_{x,y} P(x,y)\log_2\frac1{P(x,y)}.$</p>
  <p>Ha már megfigyeltük $Y=y$ értékét, a még megmaradó bizonytalanság $X$-ről a $H(X\mid y)=\sum_x P(x\mid y)\log_2\frac1{P(x\mid y)}$ entrópia. Ennek $Y$ szerinti átlaga a <i>feltételes entrópia</i>:</p>
  <div class="formula">$$H(X\mid Y)=\sum_{y} P(y)\,H(X\mid y)=\sum_{x,y} P(x,y)\log_2\frac1{P(x\mid y)}$$</div>
  <figure class="fig">${vennEnt}<figcaption>A feltételes entrópia mindig legfeljebb akkora, mint az eredeti: átlagosan az új adat sosem növeli a bizonytalanságot.</figcaption></figure>
  <p><b>A láncolási szabály.</b> A szorzatszabályt ($P(x,y)=P(x)P(y\mid x)$) beírva a logaritmusba a szorzat összegre bomlik:</p>
  <div class="formula">$$H(X,Y)=H(X)+H(Y\mid X)=H(Y)+H(X\mid Y)$$</div>
  <p>Ha $X$ és $Y$ függetlenek, akkor $H(Y\mid X)=H(Y),$ tehát az entrópiák egyszerűen összeadódnak. Ha $Y$ egyértelműen meghatározza $X$-et, akkor $H(X\mid Y)=0.$</p>
  <span class="folio">48</span>
</section>

<section class="pg chap" data-name="8.1 és 9.5 · Kölcsönös információ">
  <p class="kicker">8.1 és 9.5, kölcsönös információ</p>
  <h2>Mennyit árul el a kimenet a bemenetről?</h2>
  <p class="dropcap">Amikor megkapod a zajos $Y$ jelet, a bemenetre vonatkozó bizonytalanságod $H(X)$-ről $H(X\mid Y)$-ra csökken. A kettő különbsége pontosan az a mennyiség, amelyet $Y$ elárult $X$-ről: a <i>kölcsönös információ</i>.</p>
  <div class="formula">$$\begin{aligned}I(X;Y)&=H(X)-H(X\mid Y)=H(Y)-H(Y\mid X)\\ &=\sum_{x,y} P(x,y)\log_2\frac{P(x,y)}{P(x)P(y)}\\ &=D_{\mathrm{KL}}\!\bigl(P(x,y)\parallel P(x)P(y)\bigr)\end{aligned}$$</div>
  <p>A második sorból azonnal két alapvető tulajdonság következik:</p>
  <ul class="sumlist">
    <li><b>Nemnegativitás.</b> A Gibbs-egyenlőtlenség (19. lap) miatt $I(X;Y)\ge 0,$ és egyenlőség pontosan akkor áll fenn, ha $X$ és $Y$ függetlenek (ilyenkor a csatorna semmit nem visz át).</li>
    <li><b>Szimmetria.</b> $I(X;Y)=I(Y;X):$ pontosan ugyanannyi információt mond $Y$ $X$-ről, mint $X$ $Y$-ról.</li>
  </ul>
  <p><b>Adatfeldolgozási egyenlőtlenség.</b> Ha a jelet tovább dolgozzuk fel ($X\to Y\to Z,$ ahol $Z$ csak $Y$-tól függ, $X$-től közvetlenül nem), akkor:</p>
  <div class="formula">$$I(X;Z)\le I(X;Y)$$</div>
  <p>Semmilyen utólagos szűrés, átalakítás vagy dekódolás nem teremthet új információt a bemenetről, legfeljebb megőrzi, amit a csatorna átengedett.</p>
  <span class="folio">49</span>
</section>

<section class="pg chap" data-name="8–9 · Kidolgozott feladatok">
  <p class="kicker">8–9, kidolgozott feladatok</p>
  <h2>Együttes entrópia és kölcsönös információ számokkal</h2>
  <ol class="steps">
    <li><b>Adott a $P(0,0)=0{,}4,\;P(0,1)=0{,}1,\;P(1,0)=0{,}1,\;P(1,1)=0{,}4$ együttes eloszlás. Számold ki $H(X),$ $H(Y),$ $H(X,Y),$ $H(Y\mid X)$ és $I(X;Y)$ értékét.</b>
      <br><i>1. lépés (peremek):</i> $P_X=(0{,}5;\;0{,}5)$ és $P_Y=(0{,}5;\;0{,}5),$ tehát $H(X)=H(Y)=1{,}00\;\text{bit}.$
      <br><i>2. lépés (együttes entrópia):</i> $H(X,Y)=2\cdot 0{,}4\log_2\frac1{0{,}4}+2\cdot 0{,}1\log_2\frac1{0{,}1}=0{,}8\cdot 1{,}3219+0{,}2\cdot 3{,}3219=1{,}722\;\text{bit}.$
      <br><i>3. lépés (feltételes és kölcsönös):</i> $H(Y\mid X)=H(X,Y)-H(X)=0{,}722\;\text{bit}$ (ami pontosan $H_2(0{,}2)$, hiszen $20\%$ a hiba), és $I(X;Y)=1{,}000-0{,}722=0{,}278\;\text{bit}.$</li>
    <li><b>A Z-csatornán a $0$ mindig $0$ marad, az $1$ pedig $f=0{,}5$ eséllyel $0$-ra fordul. Mennyi $I(X;Y),$ ha a bemenet egyenletes ($p_1=0{,}5$)?</b>
      <br><i>1. lépés (kimenet eloszlása):</i> $P(y=1)=p_1(1-f)=0{,}5\cdot 0{,}5=0{,}25,$ tehát $H(Y)=H_2(0{,}25)=0{,}811\;\text{bit}.$
      <br><i>2. lépés (zajentrópia):</i> $x=0$-nál $H(Y\mid x=0)=0;$ $x=1$-nél $H(Y\mid x=1)=H_2(0{,}5)=1.$ Átlagolva $H(Y\mid X)=0{,}5\cdot 0+0{,}5\cdot 1=0{,}500\;\text{bit}.$
      <br><i>3. lépés (különbség):</i> $I(X;Y)=0{,}811-0{,}500=0{,}311\;\text{bit}.$</li>
  </ol>
  <span class="folio">50</span>
</section>

<section class="pg chap" data-name="9.3–9.5 · Négy klasszikus csatorna">
  <p class="kicker">9.3–9.5, zajos csatornák</p>
  <h2>Milyen arcai vannak a zajnak?</h2>
  <p class="dropcap">Egy emlékezet nélküli diszkrét csatornát teljesen meghatároz a $Q(y\mid x)$ átmeneti mátrix: adott $x$ bemenetnél milyen valószínűséggel jön ki $y.$ Négy alapesetet érdemes fejből ismerni.</p>
  <figure class="fig">${csatornak}<figcaption>A BSC hibát ejt és elhallgatja; a BEC jelzi, melyik bit veszett el; a Z-csatorna csak egyik irányba hibázik.</figcaption></figure>
  <ul class="sumlist">
    <li><b>Bináris szimmetrikus (BSC).</b> Mindkét bit $f$ eséllyel átfordul. A vevő nem tudja, melyik bit sérült.</li>
    <li><b>Bináris törlő (BEC).</b> A bit vagy hibátlanul átér ($1-f$), vagy elveszik, és a vevő $?$ jelet kap ($f$). Ilyen a csomagvesztéses internet.</li>
    <li><b>Z-csatorna.</b> Csak az $1\to 0$ átmenet fordul elő ($f$ eséllyel), a $0$ sosem romlik el (pl. fényimpulzus elnyelődése optikai szálban).</li>
    <li><b>Zajos írógép.</b> A $26$ betű mindegyike $1/2$ eséllyel önmaga, $1/2$ eséllyel a soron következő szomszéd betűként jelenik meg.</li>
  </ul>
  <p>A csatorna adottság, a bemeneti $P(x)$ eloszlást viszont a kódoló választja meg, és ezzel állítja maximumra az átvitt információt.</p>
  <span class="folio">51</span>
</section>

<section class="pg chap" data-name="9.6 és 10.6 · A csatornakapacitás">
  <p class="kicker">9.6 és 10.6, kapacitás kiszámítása</p>
  <h2>Mennyi a maximum: a csatornakapacitás</h2>
  <p class="dropcap">Egy $Q(y\mid x)$ csatorna <i>kapacitása</i> a bemeneti eloszlásra optimalizált legnagyobb kölcsönös információ:</p>
  <div class="formula">$$C=\max_{P(x)} I(X;Y)$$</div>
  <figure class="fig">${kapacitas}<figcaption>Balra: a törlő csatorna mindig jóval jobb a bitfordítónál, mert tudjuk, hol a hiba. Jobbra: aszimmetrikus zajnál a bemenetnek is aszimmetrikusnak kell lennie.</figcaption></figure>
  <p><b>BSC.</b> Mivel $H(Y\mid X)=H_2(f)$ független $p_1$-től, $I=H(Y)-H_2(f)$ akkor a legnagyobb, ha $H(Y)=1,$ vagyis $p_1^*=0{,}5:$ $C_{\text{BSC}}=1-H_2(f).$ ($f=0{,}1$-nél $0{,}531$ bit.)</p>
  <p><b>BEC.</b> Ha $y\ne ?,$ akkor $x$ biztos ($H=0$); ha $y=?,$ semmit nem tudtunk meg ($H=H_2(p_1)$). Így $I=(1-f)H_2(p_1),$ maximuma $p_1^*=0{,}5$-nél: $C_{\text{BEC}}=1-f.$ ($f=0{,}1$-nél $0{,}900$ bit.)</p>
  <p><b>Z-csatorna ($f=0{,}5$).</b> A $0$ megbízhatóbb, mint az $1,$ ezért érdemes kicsit több $0$-t küldeni. Az $I(p_1)=H_2(0{,}5\,p_1)-p_1$ deriváltja nulla, amikor $0{,}5\,p_1^*=1/5,$ azaz $p_1^*=0{,}40,$ és $C=\log_2(5/4)=0{,}322\;\text{bit}$ (több, mint az egyenletes $0{,}311$ bit).</p>
  <span class="folio">52</span>
</section>

<section class="pg chap" data-name="9.6 · Kidolgozott feladatok">
  <p class="kicker">9.6, kidolgozott feladatok</p>
  <h2>Törlő csatorna és a zajos írógép</h2>
  <ol class="steps">
    <li><b>Vezesd le pontosan a BEC csatorna $I(X;Y)$ kölcsönös információját tetszőleges $p_1$ és $f$ értékre, és számold ki $f=0{,}25$ esetén.</b>
      <br><i>1. lépés (feltételes entrópia $H(X\mid Y)$):</i> A kimenet három értékének esélye $P(0)=(1-p_1)(1-f),$ $P(1)=p_1(1-f),$ $P(?)=f.$
      <br><i>2. lépés (értékelés kimenetenként):</i> Ha $y=0$ vagy $y=1,$ az $x$ biztos, tehát $H(X\mid y)=0.$ Ha $y=?,$ a törlés független $x$-től, így $H(X\mid ?)=H(X)=H_2(p_1).$
      <br><i>3. lépés (eredmény):</i> $H(X\mid Y)=f H_2(p_1),$ ezért $I(X;Y)=H(X)-f H_2(p_1)=(1-f)H_2(p_1).$ A maximum $p_1=0{,}5$-nél $C=1-f,$ amely $f=0{,}25$-re $0{,}75\;\text{bit}.$</li>
    <li><b>Számold ki a $26$ betűs zajos írógép kapacitását, és adj meg rá egyszerű, <i>nulla hibájú</i> kódot.</b>
      <br><i>1. lépés (kapacitás):</i> Minden bemeneti betű két szomszédos kimenetre szóródik $1/2\text{–}1/2$ eséllyel, tehát $H(Y\mid X)=1\;\text{bit}.$ Egyenletes bemenettel $H(Y)=\log_2 26,$ így $C=\log_2 26-1=\log_2 13\approx 3{,}70\;\text{bit}.$
      <br><i>2. lépés (hibamentes kód):</i> Használj csak minden második betűt ($A,C,E,\dots,Y$: összesen $13$ betűt). A kimeneti párok $\{A,B\}, \{C,D\},\dots$ nem fedik át egymást, így minden karakter egyértelműen visszafejthető, és a sebesség pontosan $\log_2 13=C.$</li>
  </ol>
  <span class="folio">53</span>
</section>

<section class="pg chap" data-name="9.7 és 10.2 · Együttesen tipikus sorozatok">
  <p class="kicker">9.7 és 10.2, a bizonyítás geometriája</p>
  <h2>Hány zajfelhő fér el egymás mellett?</h2>
  <p class="dropcap">Honnan tudta Shannon, hogy <i>minden</i> diszkrét csatornán elérhető a $C$ kapacitás? A 2. fejezet tipikus halmazát kiterjesztette a $(\mathbf x,\mathbf y)$ bemenet–kimenet párokra.</p>
  <figure class="fig">${gomb}<figcaption>Hosszú $N$ blokknál minden $\mathbf x$ kódszó körül egy $2^{NH(Y\mid X)}$ méretű tipikus zajfelhő jelenik meg a $2^{NH(Y)}$ méretű kimeneti térben.</figcaption></figure>
  <p>Ha $N$ nagy, három számlálási tény egyszerre igaz:</p>
  <ol class="steps">
    <li><b>Kimenetek tere.</b> A megérkező tipikus $\mathbf y$ sorozatok száma $\approx 2^{NH(Y)}.$</li>
    <li><b>Egyetlen kódszó zajfelhője.</b> Rögzített $\mathbf x$ mellett a csatorna zaja $\approx 2^{NH(Y\mid X)}$ tipikus $\mathbf y$-t hoz létre (együttesen tipikus párok).</li>
    <li><b>Elválasztható üzenetek száma.</b> Ha azt akarjuk, hogy a dekóder ne keverje össze két kódszó felhőjét, a felhők nem fedhetik át egymást. Legfeljebb ennyi fér el:</li>
  </ol>
  <div class="formula">$$M\le \frac{2^{NH(Y)}}{2^{NH(Y\mid X)}}=2^{N(H(Y)-H(Y\mid X))}=2^{NI(X;Y)}$$</div>
  <p>A kódsebesség $R=\frac{\log_2 M}{N}$ tehát legfeljebb $I(X;Y)\le C$ lehet.</p>
  <span class="folio">54</span>
</section>

<section class="pg chap" data-name="10.3–10.5 · Véletlen kódolás és a kódolási tétel">
  <p class="kicker">10.3–10.5, Shannon zajos csatorna tétele</p>
  <h2>A meglepő bizonyítás: sorsolj kódszavakat</h2>
  <p class="dropcap">Az 54. lap megmutatta, hány felhő fér el elvben. De hogyan pakoljuk el őket összeérés nélkül $N=1000$ dimenzióban? Shannon meglepő ötlete az volt, hogy <i>véletlenszerűen</i> sorsolta ki az $M=2^{NR}$ kódszót az optimális $P^*(x)$ eloszlásból.</p>
  <p><b>A dekóder és a hiba becslése.</b> A vevő megkeresi, melyik kódszó együttesen tipikus a vett $\mathbf y$-nal. Két dolog romolhat el: (1) a valódi pár nem tipikus (ennek esélye $\to 0$ nagy $N$-re), vagy (2) egy másik, független $\mathbf x'$ kódszó véletlenül beleesik $\mathbf y$ zajfelhőjébe. Ennek esélye pontosan a két térfogat aránya, $2^{-NI(X;Y)}.$ Mind az $M-1$ idegen kódszóra összegezve (uniókorlát):</p>
  <div class="formula">$$P(\text{hiba})\le \epsilon + M\cdot 2^{-NI(X;Y)}=\epsilon + 2^{-N(C-R)}$$</div>
  <figure class="fig">${veletlen}<figcaption>Ha $R\lt C,$ a $2^{-N(C-R)}$ hiba exponenciálisan nullához tart $N$ növelésével. Ha $R\gt C,$ a felhők szükségképpen összecsúsznak.</figcaption></figure>
  <p>Ha $R\lt C,$ az átlagos hiba minden véletlen kódra $\to 0,$ tehát biztosan <i>létezik</i> olyan konkrét kód is, amelynek hibája önkényesen kicsi. A bizonyítás nem ad gyors dekódert: azt a modern ritka gráfos kódok (7. fejezet) hozzák el.</p>
  <span class="folio">55</span>
</section>

<section class="pg chap" data-name="10 · Kidolgozott feladatok">
  <p class="kicker">10, kidolgozott feladatok</p>
  <h2>Zajfelhők száma és a forrás–csatorna elválasztás</h2>
  <ol class="steps">
    <li><b>Egy $f=0{,}1$-es BSC-n $N=1000$ bites blokkokkal küldünk egyenletes bemenetet. Mekkora a kimenetek tere, egy zajfelhő mérete, és hány különálló kódszó fér el?</b>
      <br><i>1. lépés (kimenetek):</i> $H(Y)=1\;\text{bit},$ így a tipikus kimenetek száma $2^{1000}.$
      <br><i>2. lépés (zajfelhő):</i> $H(Y\mid X)=H_2(0{,}1)=0{,}469\;\text{bit},$ ezért egy kódszó zajfelhője $\approx 2^{469}$ kimenetet fed le.
      <br><i>3. lépés (kódszavak):</i> A hányados $2^{1000}/2^{469}=2^{531},$ vagyis $531$ hibamentes adatbit fér el egy $1000$ bites blokkban ($R=0{,}531=C$).</li>
    <li><b>Egy elfogult bitforrás ($p_1=0{,}1$) adatait szeretnénk valós időben (1 forrásbit / csatornahasználat) hibamentesen átküldeni egy BSC-n. Sikerülhet-e $f=0{,}10$ illetve $f=0{,}15$ esetén?</b>
      <br><i>1. lépés (forrás entrópiája):</i> A 2. fejezetből $H(S)=H_2(0{,}1)=0{,}469\;\text{bit/jel}.$
      <br><i>2. lépés (csatornakapacitások):</i> $f=0{,}10$-nél $C=0{,}531\gt 0{,}469\implies$ igen, előbb $0{,}469$-re tömörítjük, majd védjük. $f=0{,}15$-nél viszont $C=1-H_2(0{,}15)=0{,}390\lt 0{,}469\implies$ lehetetlen, nincs elég kapacitás.</li>
  </ol>
  <span class="folio">56</span>
</section>

<section class="pg chap" data-name="11.1–11.2 · A valós Gauss-csatorna">
  <p class="kicker">11.1–11.2, folytonos zaj</p>
  <h2>Amikor a jel valós feszültség</h2>
  <p class="dropcap">A valódi rádióhullámok és kábelek nem diszkrét $0$-kat és $1$-eket hordoznak, hanem folytonos valós $x$ feszültségeket, amelyekhez hőmozgásból eredő additív Gauss-zaj adódik:</p>
  <div class="formula">$$y=x+n,\qquad n\sim\mathcal N(0,\sigma^2)$$</div>
  <figure class="fig">${gauss}<figcaption>Két lehetséges bemeneti feszültség ($x=\pm 2$) mellett a megérkezett $y$ eloszlása két átfedő Gauss-harang.</figcaption></figure>
  <p>Ha korlátlanul nagy feszültségeket küldhetnénk, végtelen sok információt vihetnénk át. A valódi adónak azonban véges a teljesítménye: $\overline{x^2}\le v.$ A csatorna minőségét egyetlen dimenziótlan arány, a <i>jel-zaj viszony</i> írja le: $\text{SNR}=v/\sigma^2.$</p>
  <p><b>Bayes-becslés folytonos jelre.</b> Ha a bemenet maga is Gauss-eloszlású ($x\sim\mathcal N(0,v)$), és $y$ érkezett meg, a poszterior várható érték (a legjobb becslés a zajos mintából):</p>
  <div class="formula">$$\hat x=\frac{v}{v+\sigma^2}\,y$$</div>
  <p>Ha $v=4$ és $\sigma^2=1,$ akkor $\hat x=0{,}8\,y:$ a Bayes-becslő húsz százalékkal a nulla felé húzza a zajos mérést.</p>
  <span class="folio">57</span>
</section>

<section class="pg chap" data-name="11.3 · A Shannon–Hartley-képlet">
  <p class="kicker">11.3, a Gauss-csatorna kapacitása</p>
  <h2>Gömbpakolás a rádiócsatornán</h2>
  <p class="dropcap">Hány megkülönböztethető $N$-dimenziós $\mathbf x=(x_1,\dots,x_N)$ jel fér át az $y_i=x_i+n_i$ Gauss-csatornán? Az 54. lap ötlete itt szó szerint <i>euklideszi gömbpakolássá</i> válik.</p>
  <figure class="fig">${shannonHartley}<figcaption>Balra: minden küldött kódszó körül √(<i>N</i>σ²) sugarú zajgömb ül a √(<i>N</i>(<i>v</i>+σ²)) sugarú nagy gömbön belül. Jobbra: logaritmikus növekedés.</figcaption></figure>
  <p>Nagy $N$-re a bemenet hossza $\approx\sqrt{Nv},$ a független zajé $\approx\sqrt{N\sigma^2},$ a kettő összege pedig Pitagorasz-tétellel $\sqrt{N(v+\sigma^2)}$ sugarú gömbön belül marad. Egy $N$-dimenziós gömb térfogata $R^N$-nel arányos, így a nem átfedő zajgömbök száma:</p>
  <div class="formula">$$\begin{aligned}M&\le\frac{\bigl(\sqrt{N(v+\sigma^2)}\bigr)^N}{\bigl(\sqrt{N\sigma^2}\bigr)^N}=\left(1+\frac{v}{\sigma^2}\right)^{N/2}\\ &\implies C=\frac{\log_2 M}{N}=\frac12\log_2\!\left(1+\frac{v}{\sigma^2}\right)\end{aligned}$$</div>
  <p>Ha a csatorna sávszélessége $W$ hertz, a Nyquist–Shannon mintavételi tétel szerint másodpercenként $2W$ független valós minta küldhető, $S$ jel- és $N_0 W$ zajteljesítménnyel:</p>
  <div class="formula">$$C_W=W\log_2\!\left(1+\frac{S}{N_0 W}\right)\quad\text{(Shannon–Hartley-képlet)}$$</div>
  <span class="folio">58</span>
</section>

<section class="pg chap" data-name="11.3–11.4 · Energia bitenként és a −1,59 dB-es határ">
  <p class="kicker">11.3–11.4, abszolút energiahatár</p>
  <h2>A −1,59 dB-es fal</h2>
  <p class="dropcap">Mi történik, ha az adó $S$ teljesítménye rögzített, de a $W$ sávszélességet tetszőlegesen megnöveljük? A zajteljesítmény ($N_0 W$) is nő vele, így $\text{SNR}=S/(N_0 W)$ kicsivé válik. A $\ln(1+u)\approx u$ közelítéssel:</p>
  <div class="formula">$$\lim_{W\to\infty} W\log_2\!\left(1+\frac{S}{N_0 W}\right)=\frac{S}{N_0\ln 2}$$</div>
  <p>Végtelen sávszélességgel sem lesz végtelen a sebesség. Legyen $E_b=S/C_W$ az egyetlen hibamentes bitre jutó energia. Mivel $\frac{C_W}{W}=\log_2\!\bigl(1+\frac{E_b}{N_0}\frac{C_W}{W}\bigr),$ átrendezve minden $\eta=C_W/W$ spektrális hatásfokra:</p>
  <div class="formula">$$\frac{E_b}{N_0}\ge\frac{2^\eta-1}{\eta}\xrightarrow{\;\eta\to 0\;}\ln 2\approx 0{,}693\quad(-1{,}59\;\text{dB})$$</div>
  <figure class="fig">${ebn0}<figcaption>A színezett tartomány alatt a fizika megengedi a hibamentes átvitelt. A −1,59 dB-es függőleges vonaltól balra semmilyen kód nem működhet.</figcaption></figure>
  <p>Évtizedekig a gyakorlati kódok $3\text{–}6\;\text{dB}$-re lemaradtak ettől a határtól. A 7. fejezetben megismerendő turbó- és LDPC-kódok végül tized decibelen belülre jutottak Shannon falához.</p>
  <span class="folio">59</span>
</section>

<section class="pg chap" data-name="11 · Kidolgozott feladatok">
  <p class="kicker">11, kidolgozott feladatok</p>
  <h2>Shannon–Hartley és a spektrális hatásfok</h2>
  <ol class="steps">
    <li><b>Számold ki a Gauss-csatorna kapacitását (a) $\text{SNR}=15$ esetén csatornahasználatonként, illetve (b) $W=20\;\text{MHz}$ sávszélesség és $10\;\text{dB}$-es jel-zaj arány mellett.</b>
      <br><i>1. lépés ($\text{SNR}=15$):</i> $C=\frac12\log_2(1+15)=\frac12\log_2 16=\frac42=2{,}00\;\text{bit/használat}.$
      <br><i>2. lépés (decibel átváltás):</i> A $10\;\text{dB}$ lineáris arányban $10^{10/10}=10.$
      <br><i>3. lépés (sávszélességgel):</i> $C_W=20\;\text{MHz}\cdot\log_2(1+10)=20\cdot 3{,}4594=69{,}2\;\text{Mbit/s}.$</li>
    <li><b>Mekkora minimális $E_b/N_0$ szükséges $\eta=1\;\text{bit/s/Hz}$, illetve $\eta=4\;\text{bit/s/Hz}$ spektrális hatásfokhoz?</b>
      <br><i>1. lépés ($\eta=1$):</i> Az 59. lap képletével $E_b/N_0\ge\frac{2^1-1}{1}=1{,}00,$ ami $10\log_{10} 1=0{,}0\;\text{dB}$ ($1{,}59\;\text{dB}$-lel több az abszolút határnál).
      <br><i>2. lépés ($\eta=4$):</i> $E_b/N_0\ge\frac{2^4-1}{4}=\frac{15}{4}=3{,}75,$ decibelben $10\log_{10}(3{,}75)=5{,}74\;\text{dB}.$ A négyszeres adatsebesség ugyanabban a sávban közel négyszeres energiát kér bitenként.</li>
  </ol>
  <span class="folio">60</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Mélyűri szonda és Wi-Fi">
  <p class="kicker">mérnöki kitérő, rádiókapcsolatok</p>
  <h2>Két véglet ugyanazon a görbén</h2>
  <p class="dropcap">Az 59. lap görbéje két merőben eltérő mérnöki világot köt össze: a milliárd kilométerre járó űrszondák rádióját és a szobai Wi-Fi routert. Mindkettőt ugyanaz a Shannon–Hartley-törvény irányítja.</p>
  <figure class="fig">${link}<figcaption>A szonda teljesítményből, a Wi-Fi rádiósávból van szűkében, ezért teljesen más kódsebességet és modulációt választanak.</figcaption></figure>
  <p><b>Teljesítmény-korlátos üzem (űrszonda).</b> A Naprendszer külső részén a vett jel rendkívül gyenge, frekvenciasáv viszont van. Ezért a kódsebességet alacsonyra veszik ($\eta\ll 1$), erős hibajavító kóddal (konvolúciós, turbó vagy LDPC), hogy az $E_b/N_0$ minél közelebb kerüljön a $-1{,}59\;\text{dB}$-es falhoz.</p>
  <p><b>Sávszélesség-korlátos üzem (Wi-Fi, 5G).</b> Közel az adóhoz bőven van jelerősség, a rádióspektrum viszont drága és zsúfolt. Itt nagy $\eta$ kell: egyetlen jelimpulzusba $6$ vagy $8$ bitet csomagolnak (64-QAM, 256-QAM), és nagy kódsebességű LDPC-vel védik, amíg a jel-zaj arány engedi.</p>
  <p class="takeaway"><b>Az alkalmazkodó rádió</b>A modern telefon másodpercenként többször méri az SNR-t, és élőben csúszkál fel-le az 59. lap görbéje mentén: közel 256-QAM, a szoba sarkában már csak BPSK.</p>
  <span class="folio">61</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Három csatorna">
  <p class="kicker">3. fejezet, összekötő feladat</p>
  <h2>Egy forrás három csatornán</h2>
  <p class="dropcap">Egy $H=0{,}50\;\text{bit/jel}$ entrópiájú forrást szeretnénk $1$ forrásjel / csatornahasználat ütemben hibamentesen átküldeni három különböző csatornán. Melyik bírja el, és mekkora tartalékkal?</p>
  <ol class="steps">
    <li><b>BSC ($f=0{,}10$).</b> Kapacitása $C=1-H_2(0{,}10)=0{,}531\;\text{bit}.$ Mivel $0{,}531\gt 0{,}50,$ a feladat megoldható, optimális bemenet $p_1^*=0{,}50,$ a tartalék azonban kicsi ($6\%$).</li>
    <li><b>BEC ($f=0{,}40$).</b> Bár a bitek $40\%$-a elveszik, a vevő látja a törléseket, így $C=1-0{,}40=0{,}60\;\text{bit}\gt 0{,}50.$ Több a tartalék ($20\%$), mint az $f=0{,}10$-es BSC-n, amely csak negyedannyi bitet ront el.</li>
    <li><b>Gauss-csatorna ($\text{SNR}=3$).</b> Az 58. lap képletével $C=\frac12\log_2(1+3)=\frac12\cdot 2=1{,}00\;\text{bit/használat}.$ Ez pontosan kétszerese a forrás entrópiájának, tehát két forrásjel is elférne egyetlen csatornahasználatban.</li>
    <li><b>Összevetés.</b> Ugyanazt a $0{,}50$ bites adatfolyamot a BEC $40\%$-os veszteséggel is könnyebben átengedi, mint a BSC $10\%$-os néma bithibával.</li>
  </ol>
  <span class="folio">62</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 3. fejezet">
  <p class="kicker">3. fejezet, áttekintő</p>
  <h2>Csatornamodellek és kapacitásaik</h2>
  <p class="dropcap">A fejezet végére minden alapvető zajmodellhez pontos, zárt vagy optimalizálható kapacitásképlet tartozik.</p>
  <table class="mtab">
    <tr><th>Csatorna</th><th>Kapacitás, $C$</th><th>Optimális bemenet</th></tr>
    <tr><td>BSC ($f$)</td><td>$1-H_2(f)$</td><td>egyenletes ($p_1^*=0{,}5$)</td></tr>
    <tr><td>BEC ($f$)</td><td>$1-f$</td><td>egyenletes ($p_1^*=0{,}5$)</td></tr>
    <tr><td>Z-csatorna</td><td>$\max H_2(p_1(1-f))-p_1 H_2(f)$</td><td>aszimmetrikus ($p_1^*\lt 0{,}5$)</td></tr>
    <tr><td>Írógép ($K$)</td><td>$\log_2(K/2)$</td><td>egyenletes (vagy páros betűk)</td></tr>
    <tr><td>Gauss ($\text{SNR}$)</td><td>$\frac12\log_2(1+\text{SNR})$</td><td>Gauss ($\mathcal N(0,v)$)</td></tr>
    <tr><td>Sávos Gauss</td><td>$W\log_2(1+S/(N_0 W))$</td><td>fehér Gauss-jel, $E_b/N_0\ge -1{,}59\;\text{dB}$</td></tr>
  </table>
  <p><b>Hová tovább?</b> A 4. fejezetben az információelmélet gyakorlati és gráfelméleti eszközeit (hash-kódok, lineáris kódok korlátai, üzenetátadás fákon) vesszük kézbe.</p>
  <span class="folio">63</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 3. fejezet">
  <p class="kicker">3. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Láncolás és kölcsönös információ.</b> $H(X,Y)=H(X)+H(Y\mid X)$ és $I(X;Y)=H(X)-H(X\mid Y)\ge 0.$ Utólagos feldolgozás sosem növelheti $I(X;Y)$-t.</li>
    <li><b>Csatornakapacitás.</b> $C=\max_{P(x)} I(X;Y).$ Aszimmetrikus csatornán (Z-csatorna) a legjobb bemenet is aszimmetrikus; a jelzett törlés (BEC) mindig kevésbé árt, mint a rejtett bitfordítás (BSC).</li>
    <li><b>Shannon második tétele.</b> Véletlen kódolással és tipikus zajfelhőkkel minden $R\lt C$ sebesség elérhető önkényesen kis hibával; $R\gt C$ lehetetlen.</li>
    <li><b>Gauss és $-1{,}59\;\text{dB}$.</b> $N$-dimenziós gömbpakolással $C=\frac12\log_2(1+\text{SNR}),$ végtelen sávszélességnél pedig $E_b/N_0\ge\ln 2\approx -1{,}59\;\text{dB}$ a fizikai határ.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Egy BSC-n $f=0{,}90,$ tehát tízből kilenc bit átfordul. Nulla-e a kapacitása, vagy meg lehet fordítani a dolgot?</li>
      <li>Miért nagyobb a BEC kapacitása ($1-f$) a BSC kapacitásánál ($1-H_2(f)$) minden $0\lt f\le 0{,}5$ esetén?</li>
      <li>Ha egy Gauss-csatornán megduplázod a jel-zaj arányt ($\text{SNR}\gg 1$), körülbelül hány bittel nő a kapacitás használatonként?</li>
    </ol>
  </div>
  <span class="folio">64</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (3. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a választott csatorna átmeneteit (vagy Gauss-módban a két eltolt zajharangot) látod, jobbra pedig élőben a kölcsönös információ $I(X;Y)$ görbéjét és a $C$ kapacitáscsúcsot.</p>
  <ol class="steps">
    <li><b>BSC-n told fel a zajt $f=0{,}50$-re.</b> A vörös görbe teljesen lelapul nullára: ilyenkor a kimenet független a bemenettől. Ha $0{,}50$ fölé mész, a kapacitás megint nő, mert a vevő egyszerűen megfordíthat minden bitet.</li>
    <li><b>Válts BEC-re ugyanazzal az $f=0{,}40$ zajjal.</b> Figyeld meg, hogy $C=0{,}60$ bit marad, miközben a BSC ugyanezzel a zajjal már csak $0{,}03$ bitet visz át.</li>
    <li><b>Válts Z-csatornára ($f=0{,}50$).</b> A görbe aszimmetrikus: a csúcs (arany pont) $p_1^*=0{,}40$-nél áll. Nyomd meg az <i>Optimális p₁</i> gombot, és nézd meg, mennyit nyersz az egyenletes $0{,}50$-hez képest.</li>
    <li><b>Válts Gauss-módra,</b> és húzd az SNR csúszkát $0$-tól $15$-ig. Balra a két zajharang szétválik, jobbra a Shannon–Hartley-görbe logaritmikusan laposodik: az első néhány egységnyi SNR adja a legtöbb bitet.</li>
  </ol>
  <p class="takeaway"><b>A csúcs jelentése</b>A csatorna csak a zajt szabja meg; a bemenet eloszlását a kódoló választja, hogy pontosan az arany csúcson dolgozzon.</p>
  <span class="folio">65</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A csatorna határa">
  <div class="demo-head"><h3>A csatorna határa</h3><span>hangold a zajt és a bemenetet, keresd a kapacitáscsúcsot</span></div>
  <div class="demo" data-demo="mackay-c">
    <div class="dcv"><canvas aria-label="Balra a zajos csatorna átmeneti rajza vagy Gauss-harangjai, jobbra a kölcsönös információ görbéje a kapacitáscsúccsal"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Csatorna típusa">
        <button class="chip on" type="button" data-mode="bsc">BSC</button>
        <button class="chip" type="button" data-mode="bec">BEC</button>
        <button class="chip" type="button" data-mode="z">Z-csatorna</button>
        <button class="chip" type="button" data-mode="gauss">Gauss</button>
        <button class="chip" type="button" data-opt>Optimális p₁</button>
      </div>
      <div class="rowc"><label for="mk3-a" data-l1>zaj (f)</label><input id="mk3-a" type="range" data-k="a" min="0" max="0.80" step="0.01" value="0.15"><span class="val" data-v="a">0,15</span></div>
      <div class="rowc"><label for="mk3-b" data-l2>bemenet p₁</label><input id="mk3-b" type="range" data-k="b" min="0.01" max="0.99" step="0.01" value="0.50"><span class="val" data-v="b">0,50</span></div>
      <div class="readout"><span>H(X): <b data-hx>—</b></span><span>H(X|Y): <b data-hxy>—</b></span><span>I(X;Y): <b data-mi>—</b></span><span>C: <b data-cap>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Az arany pont a csatorna C kapacitáscsúcsa, a fehér gyűrű az aktuális p₁ bemenethez tartozó kölcsönös információ.</p>
  <span class="folio">66</span>
</section>
`,3);
}
