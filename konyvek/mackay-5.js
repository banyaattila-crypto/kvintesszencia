'use strict';
/* III. kötet (MacKay): Üzenet a zajban, 5. fejezet: Valószínűség és következtetés (22 lap: 87–108. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;

/* 87. lap: nyitó – előre vs inverz következtetés */
const iranyok=svg('Előre modellezés a paraméterektől az adatokig, illetve inverz Bayes-következtetés a zajos adatoktól a modell és paraméter felé',`${doboz(14,452,8,134)}<rect x="34" y="42" width="128" height="62" rx="4" style="fill:#a87420;fill-opacity:.13;stroke:#856022;stroke-width:1.4"/>${fl(98,66,'MODELL, w','middle')}${ft(98,86,'rejtett okok','middle')}<rect x="318" y="42" width="128" height="62" rx="4" style="fill:#8c1d1d;fill-opacity:.13;stroke:#8c1d1d;stroke-width:1.4"/>${fl(382,66,'ADATOK, D','middle')}${ft(382,86,'zajos mérések','middle')}<path class="fa2" d="M168 58H310"/><path class="fak" d="M310 88H168"/>${fl(240,50,'előre: P(D | w, H)','middle')}${fl(240,104,'inverz: P(w | D, H)','middle')}${ft(240,130,'A 4–5. fejezet fordulata: a kódolás után a visszafejtés elmélete','middle')}`);

/* 88. lap: puha K-közép 2D pontfelhő */
const klaszter=(()=>{const p1=[[98,54],[126,72],[106,96],[144,58],[156,92]],p2=[[304,52],[336,68],[320,98],[364,82],[348,48]],pm=[234,74];
 return svg('Két klaszter pontfelhője puha felelősségi körökkel: a középső pont mindkét csoporthoz részlegesen tartozik',`${doboz(14,452,8,134)}<circle cx="128" cy="74" r="50" style="fill:#a87420;fill-opacity:.12;stroke:#856022;stroke-width:1.3;stroke-dasharray:4 3"/><circle cx="334" cy="72" r="50" style="fill:#8c1d1d;fill-opacity:.11;stroke:#8c1d1d;stroke-width:1.3;stroke-dasharray:4 3"/>${p1.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" style="fill:#856022"/>`).join('')}${p2.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.6" style="fill:#8c1d1d"/>`).join('')}<circle cx="${pm[0]}" cy="${pm[1]}" r="4.4" style="fill:#faf4e6;stroke:#4a4134;stroke-width:1.8"/>${fl(128,78,'μ₁','middle')}${fl(334,76,'μ₂','middle')}${fl(234,54,'r₁ ≈ r₂ ≈ 0,5','middle')}${ft(240,134,'Puha K-közép: minden pont a távolsága szerint megosztja a felelősséget','middle')}`)})();

/* 89. lap: ML szórás-összeomlás egyetlen pontra */
const omlas=(()=>{const X=x=>54+x*64,Y=v=>130-v*78;
 const g1=sor(0,6,90,x=>[x,.45*Math.exp(-.5*((x-1.6)/.9)**2)+1.15*Math.exp(-.5*((x-4.8)/.12)**2)]);
 const pts=[.9,1.5,2.2,4.8];
 return svg('Egy kétkomponensű Gauss-keverék maximum likelihood összeomlása: a második harang egyetlen adatpontra zsugorodva végtelen tűvé válik',`${doboz(14,452,8,134)}${teng(46,458,130,136,16,54)}${vonal(ut(g1,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${pts.map(x=>`<circle class="fdot" cx="${X(x).toFixed(1)}" cy="130" r="3.6"/>`).join('')}${fl(X(1.6),Y(.52),'normális klaszter','middle')}${fl(X(4.8)-8,34,'σ₂ → 0: likelihood → ∞','end')}${ft(458,124,'x','end')}${fl(60,24,'p(x)')}`)})();

/* 92. lap: faktorgráf összeg-szorzat üzenettel */
const faktorgraf=svg('Kétváltozós faktorgráf kerek változócsúcsokkal, négyzet faktorcsúcsokkal és a közös faktorból érkező összeg–szorzat üzenettel',`${doboz(14,452,8,134)}<path class="fa2" d="M108 70H168"/><path class="fa2" d="M266 70H202"/><path class="fa2" d="M360 70H298"/><rect x="74" y="54" width="32" height="32" rx="2" style="fill:#a87420;fill-opacity:.18;stroke:#856022;stroke-width:1.5"/>${fl(90,74,'fₐ','middle')}<circle cx="186" cy="70" r="16" style="fill:#faf4e6;stroke:#8c1d1d;stroke-width:1.7"/>${fl(186,74,'x₁','middle')}<rect x="266" y="54" width="32" height="32" rx="2" style="fill:#a87420;fill-opacity:.18;stroke:#856022;stroke-width:1.5"/>${fl(282,74,'f_b','middle')}<circle cx="378" cy="70" r="16" style="fill:#faf4e6;stroke:#856022;stroke-width:1.6"/>${fl(378,74,'x₂','middle')}${fl(234,54,'m = (4; 5)','middle')}${ft(240,124,'P(x₁, x₂) ∝ fₐ(x₁) · f_b(x₁, x₂)   →   x₁ pereme: fₐ(x₁) · Σ f_b(x₁, x₂)','middle')}`);

/* 94. lap: Laplace-közelítés x^5(1-x)^3-ra */
const laplace=(()=>{const X=x=>56+x*384,x0=5/8,A0=512/15,p0=(x0**5)*((1-x0)**3),Y=v=>130-(v/p0)*94;
 const ex=sor(0,1,90,x=>[x,(x**5)*((1-x)**3)]);
 const lp=sor(0,1,90,x=>[x,p0*Math.exp(-.5*A0*(x-x0)**2)]);
 return svg('A pontos x^5(1-x)^3 függvény és a csúcsára (x=0,625) illesztett Gauss Laplace-közelítés',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(ex,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(ut(lp,q=>X(q[0]),q=>Y(q[1])),A,2.0,SZ)}${vonal(`M${X(x0).toFixed(1)} 130V${Y(p0).toFixed(1)}`,K,.9,SZ)}${fl(X(.36),54,'pontos: x⁵(1−x)³','end')}${fl(X(.77),54,'Laplace (Gauss)')}${[0,.25,.5,.625,1].map(v=>ft(X(v),141,String(v).replace('.',','),'middle')).join('')}${ft(458,124,'x','end')}${fl(62,25,'P*(x)')}`)})();

/* 95. lap: Occam borotvája – P(D|H1) vs P(D|H2) az adatok terében */
const occam=(()=>{const X=d=>56+d*384,Y=v=>130-v*92;
 const h1=sor(0,1,90,d=>[d,.92*Math.exp(-.5*((d-.38)/.11)**2)]);
 const h2=sor(0,1,90,d=>[d,.36*Math.exp(-.5*((d-.52)/.28)**2)]);
 return svg('Egyszerű (H1) és összetett (H2) modell prediktív sűrűsége a lehetséges adatok felett: a H1 tartományában az egyszerűbb modell nagyobb valószínűséget ad',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(h1,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(ut(h2,q=>X(q[0]),q=>Y(q[1])),A,2.2)}${vonal(`M${X(.41).toFixed(1)} 130V32`,K,1,SZ)}<circle class="fdot" cx="${X(.41).toFixed(1)}" cy="${Y(.92*Math.exp(-.5*((.41-.38)/.11)**2)).toFixed(1)}" r="3.4"/><circle class="fdotg" cx="${X(.41).toFixed(1)}" cy="${Y(.36*Math.exp(-.5*((.41-.52)/.28)**2)).toFixed(1)}" r="3.4"/>${fl(X(.35),42,'egyszerű H₁','end')}${fl(X(.73),82,'összetett H₂')}${ft(X(.41),141,'megfigyelt D*','middle')}${ft(458,141,'adatok D','end')}${fl(62,25,'P(D | H)')}`)})();

/* 97. lap: nagy dimenziók tipikus héja (r^(D-1) exp(-r^2/2)) */
const hejak=(()=>{const X=r=>56+(r/13)*384,Y=v=>130-v*92;
 const curve=D=>{const rMax=Math.sqrt(Math.max(1e-6,D-1));const logM=(D-1)*Math.log(Math.max(1e-6,rMax))-.5*rMax*rMax;
  return sor(.02,13,110,r=>[r,D===1?Math.exp(-.5*r*r):Math.exp((D-1)*Math.log(r)-.5*r*r-logM)])};
 return svg('A standard Gauss-eloszlás sugársűrűsége 1, 10 és 100 dimenzióban: a tömeg egyre vékonyabb héjba szorul gyök-D sugárnál',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(curve(1),q=>X(q[0]),q=>Y(q[1])),K,1.5)}${vonal(ut(curve(10),q=>X(q[0]),q=>Y(q[1])),A,2.1)}${vonal(ut(curve(100),q=>X(q[0]),q=>Y(q[1])),V,2.4)}${fl(X(1.3),56,'D = 1')}${fl(X(3.9),42,'D = 10')}${fl(X(10.0),32,'D = 100','middle')}${[0,3,6,10,12].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(458,124,'r','end')}${fl(62,25,'sűrűség (r)')}`)})();

/* 98. lap: Metropolis-Hastings felfelé és lefelé lépés */
const metropolis=(()=>{const X=x=>56+x*384,Y=v=>130-v*92;
 const p=x=>.92*Math.exp(-.5*((x-.45)/.18)**2);
 const g=sor(0,1,90,x=>[x,p(x)]);
 return svg('Metropolis–Hastings lépés: a magasabb sűrűségű javaslatot mindig elfogadjuk, az alacsonyabbat a két magasság arányának megfelelő eséllyel',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.3)}<circle class="fdot" cx="${X(.34).toFixed(1)}" cy="${Y(p(.34)).toFixed(1)}" r="3.8"/><circle class="fdotg" cx="${X(.45).toFixed(1)}" cy="${Y(p(.45)).toFixed(1)}" r="3.8"/><circle class="fdot" cx="${X(.66).toFixed(1)}" cy="${Y(p(.66)).toFixed(1)}" r="3.8"/><path class="fa2" d="M${X(.35).toFixed(1)} ${(Y(p(.34))-6).toFixed(1)}Q${X(.40).toFixed(1)} 28 ${X(.44).toFixed(1)} ${(Y(p(.45))-6).toFixed(1)}"/><path class="fak" d="M${X(.47).toFixed(1)} ${(Y(p(.45))-2).toFixed(1)}Q${X(.58).toFixed(1)} 44 ${X(.65).toFixed(1)} ${(Y(p(.66))-6).toFixed(1)}"/>${fl(X(.32),36,'felfelé: a = 1','end')}${fl(X(.61),52,'lefelé: a = P*(x′)/P*(x)')}${ft(X(.34),141,'x','middle')}${ft(X(.45),141,'x₁','middle')}${ft(X(.66),141,'x₂','middle')}${ft(458,124,'állapot','end')}${fl(62,25,'P*(x)')}`)})();

/* 100. lap: variációs közelítés – bonyolult P(x) vs egyszerű Q(x) */
const variacios=(()=>{const X=x=>56+x*384,Y=v=>130-v*92;
 const p=x=>.45*Math.exp(-.5*((x-.28)/.09)**2)+.88*Math.exp(-.5*((x-.64)/.12)**2);
 const q=x=>.82*Math.exp(-.5*((x-.63)/.13)**2);
 return svg('Bonyolult kétcsúcsú cél-eloszlás (P) és a KL-divergenciát minimalizáló egyszerű variációs Gauss-közelítés (Q)',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(sor(0,1,100,x=>[x,p(x)]),z=>X(z[0]),z=>Y(z[1])),V,2.3)}${vonal(ut(sor(0,1,100,x=>[x,q(x)]),z=>X(z[0]),z=>Y(z[1])),A,2.1,SZ)}${fl(X(.28),78,'valódi P(x)','middle')}${fl(X(.81),52,'variációs Q(x)')}${ft(240,141,'F(Q) = D_KL(Q || P) − ln Z ≥ −ln Z','middle')}${ft(458,124,'x','end')}`)})();

/* 101. lap: ferde poszterior 3 döntéselméleti optimuma */
const veszteseg=(()=>{const X=x=>56+x*384,Y=v=>130-v*92;
 const f=x=>x<=0?0:((x/.18)**1.2)*Math.exp(1.2*(1-x/.18));
 const g=sor(.005,1,100,x=>[x,Math.min(1,f(x))]);
 return svg('Ferde poszterior eloszlás és a három különböző optimális becslés: módusz, medián és várható érték',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.3)}${vonal(`M${X(.18).toFixed(1)} 130V32`,K,1,SZ)}${vonal(`M${X(.29).toFixed(1)} 130V48`,A,1.2,SZ)}${vonal(`M${X(.39).toFixed(1)} 130V64`,V,1.2,SZ)}${fl(X(.18)+4,30,'módusz (0–1)')}${fl(X(.29)+4,48,'medián (L₁)')}${fl(X(.39)+4,68,'átlag (L₂)')}${ft(458,124,'x','end')}${fl(62,25,'P(x | D)')}`)})();

KV.lapok('mackay',String.raw`
<section class="pg chap" data-name="5. fejezet · Valószínűség és következtetés">
  <p class="kicker">5. fejezet, valószínűség és következtetés</p>
  <h2>A visszafejtés művészete</h2>
  <p class="dropcap">Az előző három fejezetben az adatot tömörítettük és zajon át küldtük. Most megfordítjuk a szemüveget: adottak a zajos mérések, és belőlük akarjuk visszafejteni az ismeretlen paramétereket, csoportokat és modelleket.</p>
  <figure class="fig">${iranyok}<figcaption>Az előre irányú valószínűség megmondja, mit várunk egy modelltől; a Bayes-tétel visszafelé, az adatoktól a modell felé dolgozik.</figcaption></figure>
  <p>A két nagy világ valójában egy tőről fakad. Az entrópiából, a KL-divergenciából és a 4. fejezet gráfos üzenetátadásából épül fel a modern gépi tanulás egész következtetési eszköztára.</p>
  <p>Ebben a fejezetben a klaszterezéssel és a maximum likelihood korlátaival kezdünk, eljutunk a faktorgráfokig, a Laplace-közelítésig és Occam borotvájának pontos bizonyításáig, majd megismerjük a Metropolis–Hastings mintavételt, a variációs szabadenergiát és a döntéselmélet alapjait.</p>
  <span class="folio">87</span>
</section>

<section class="pg chap" data-name="20 · Klaszterezés: K-közép és puha K-közép">
  <p class="kicker">20, klaszterezés</p>
  <h2>Csoportkeresés címkék nélkül</h2>
  <p class="dropcap">Képzelj el $N$ mérési pontot, amelyek $K$ ismeretlen csoportból származnak, de senki nem mondta meg, melyik pont hová tartozik. A <i>K-közép</i> (k-means) algoritmus két lépést ismétel: minden pontot a legközelebbi $\mu_k$ középponthoz rendel, majd minden középpontot a saját pontjai átlagára mozgat.</p>
  <p>A kemény hozzárendelés azonban elvágja a bizonytalanságot a határon. A <i>puha K-közép</i> (a Gauss-keverék EM-algoritmusának magja) minden ponthoz $r_k^{(n)}\in(0,1)$ <i>felelősséget</i> rendel a $\beta=1/\sigma^2$ merevséggel:</p>
  <div class="formula">$$r_k^{(n)}=\frac{\exp\!\bigl(-\frac{\beta}{2}\|x^{(n)}-\mu_k\|^2\bigr)}{\sum_{j=1}^K \exp\!\bigl(-\frac{\beta}{2}\|x^{(n)}-\mu_j\|^2\bigr)}$$</div>
  <figure class="fig">${klaszter}<figcaption>A két csoport közötti pont nem dönt kényszerből: mindkét középpont frissítésébe a saját felelősségével súlyozva szól bele.</figcaption></figure>
  <p>Az új középpontok ezután egyszerű súlyozott átlagok:</p>
  <div class="formula">$$\mu_k^{\text{új}}=\frac{\sum_{n=1}^N r_k^{(n)}\,x^{(n)}}{\sum_{n=1}^N r_k^{(n)}}$$</div>
  <p>Nagy $\beta$ mellett visszakapjuk a kemény K-közép eljárást; mérsékelt $\beta$-nál a határmenti pontok lágyan egyensúlyoznak.</p>
  <span class="folio">88</span>
</section>

<section class="pg chap" data-name="22 · Maximum likelihood és a szórás-összeomlás">
  <p class="kicker">22, maximum likelihood</p>
  <h2>Amikor a legjobb illeszkedés csapdába ejt</h2>
  <p class="dropcap">A legegyszerűbb becslési elv a <i>maximum likelihood</i> (ML): keresd azt a $\theta$ paramétert, amely mellett a megfigyelt adatok $P(D\mid\theta)$ valószínűsége a legnagyobb. Egyetlen Gauss-eloszlásnál a log-likelihood deriválása azonnal a mintaátlagot és a szórásnégyzetet adja:</p>
  <div class="formula">$$\hat\mu_{\text{ML}}=\frac1N\sum_{n=1}^N x_n,\qquad \hat\sigma^2_{\text{ML}}=\frac1N\sum_{n=1}^N (x_n-\hat\mu_{\text{ML}})^2$$</div>
  <figure class="fig">${omlas}<figcaption>Két Gauss-harang illesztésekor az egyik középpont ráülhet egyetlen pontra ($\mu_2=x_4$): ahogy $\sigma_2\to 0,$ a sűrűség és a likelihood végtelenbe nő.</figcaption></figure>
  <p><b>A szórás-összeomlás.</b> Mihelyt két Gauss-komponens szórását is szabadon optimalizáljuk, a maximum likelihood elromlik. Ha $\mu_2$ pontosan egy adatpontra esik és $\sigma_2\to 0,$ az adott pont sűrűsége $\propto 1/\sigma_2\to\infty,$ miközben a többi pontot a másik komponens fedi le. A legjobb ML-megoldás értelmetlen tűcsúcs.</p>
  <p><b>A kiút.</b> Két okból történik a hiba: a ML nem tesz priort a szórásra, és egyetlen csúcsértéket választ ahelyett, hogy kiintegrálná a paraméter bizonytalanságát. Pontosan ezt javítja ki a teljes Bayes-következtetés.</p>
  <span class="folio">89</span>
</section>

<section class="pg chap" data-name="20–22 · Kidolgozott feladatok">
  <p class="kicker">20–22, kidolgozott feladatok</p>
  <h2>Puha K-közép lépés és Gauss-ML</h2>
  <ol class="steps">
    <li><b>Három egydimenziós adatpontunk $x=\{0,\;2,\;6\},$ a kezdeti középpontok $\mu_1=1,$ $\mu_2=5,$ a merevség $\beta=1.$ Számold ki egy puha K-közép lépés felelősségeit és az új középpontokat.</b>
      <br><i>1. lépés (felelősségek az $1$. klaszterre):</i> $x=0$-nál $e^{-0{,}5}/(e^{-0{,}5}+e^{-12{,}5})=1{,}000.$ $x=2$-nél $e^{-0{,}5}/(e^{-0{,}5}+e^{-4{,}5})=1/(1+e^{-4})=0{,}982.$ $x=6$-nál $e^{-12{,}5}/(e^{-12{,}5}+e^{-0{,}5})=0{,}000.$
      <br><i>2. lépés (új középpontok):</i> $\mu_1^{\text{új}}=\frac{1{,}000\cdot 0+0{,}982\cdot 2}{1{,}982}=0{,}99;$ a második csoportnál $r_2=(0{,}000;\;0{,}018;\;1{,}000),$ így $\mu_2^{\text{új}}=\frac{0{,}018\cdot 2+1{,}000\cdot 6}{1{,}018}=5{,}93.$</li>
    <li><b>Adott négy mérés: $\{2,\;4,\;4,\;6\}.$ Számold ki a Gauss maximum likelihood $\hat\mu_{\text{ML}}$ és $\hat\sigma^2_{\text{ML}}$ becslését, és vesd össze a torzítatlan $s^2$ mintaszórás-négyzettel.</b>
      <br><i>1. lépés (átlag):</i> $\hat\mu_{\text{ML}}=\frac{2+4+4+6}{4}=4{,}0.$
      <br><i>2. lépés (négyzetösszeg):</i> $(2-4)^2+(4-4)^2+(4-4)^2+(6-4)^2=4+0+0+4=8.$
      <br><i>3. lépés (összevetés):</i> $\hat\sigma^2_{\text{ML}}=8/4=2{,}00,$ míg az $N-1$-gyel osztott $s^2=8/3\approx 2{,}67.$ A ML $25\%$-kal alulbecsüli a szórást, mert a mintaátlagra illeszkedik.</li>
  </ol>
  <span class="folio">90</span>
</section>

<section class="pg chap" data-name="24 · Pontos peremezés">
  <p class="kicker">24, zavaró paraméterek</p>
  <h2>Miért integrálunk csúcskeresés helyett?</h2>
  <p class="dropcap">Gyakran egy ismeretlen paraméter (például a valódi $\sigma$ zajszórás) csak köztes szereplő, minket pedig egy új $x_{N+1}$ mérés eloszlása érdekel. A valószínűségszámítás összegszabálya egyértelmű: minden nem kért, <i>zavaró paramétert</i> ki kell integrálni (<i>peremezni</i>):</p>
  <div class="formula">$$P(x_{N+1}\mid D)=\int P(x_{N+1}\mid\mu,\sigma)\,P(\mu,\sigma\mid D)\,d\mu\,d\sigma$$</div>
  <p><b>Honnan jön az $N-1$ nevező?</b> A 90. lapon a maximum likelihood $N$-nel osztott, ami kis mintán túl magabiztos, szűk becslést ad. Ha viszont $\mu$-t egyenletes priorral kiintegráljuk a Gauss-likelihoodból, a $\sigma$ poszteriorjának csúcsa pontosan az $N-1$ szabadságfokú szórásnégyzetnél jelenik meg:</p>
  <div class="formula">$$s^2=\frac{1}{N-1}\sum_{n=1}^N (x_n-\bar x)^2$$</div>
  <p>Ha ezután $\sigma$-t is kiintegráljuk, a következő mérés előrejelzése nem Gauss-harang lesz, hanem a vastagabb farkú <i>Student-$t$ eloszlás</i>, amelynek szórása figyelembe veszi mind az $s^2$ mérési zajt, mind az átlag $s^2/N$ bizonytalanságát:</p>
  <div class="formula">$$\text{Var}_{\text{előrejelzés}}\approx s^2\left(1+\frac1N\right)$$</div>
  <p>Kis mintán a peremezés életmentő: megvéd attól, hogy néhány adatpont alapján irreálisan biztosnak higgyük a jóslatunkat.</p>
  <span class="folio">91</span>
</section>

<section class="pg chap" data-name="26 · Faktorgráfok és az összeg–szorzat algoritmus">
  <p class="kicker">26, grafikus modellek</p>
  <h2>Összeg–szorzat a faktorgráfon</h2>
  <p class="dropcap">Sok változó esetén a közös eloszlás $2^N$ elemű tábláját nem lehet végigösszegezni. A valódi modellek többsége azonban kisebb, helyi tényezők (faktorok) szorzatára bomlik:</p>
  <div class="formula">$$P(x_1,\dots,x_N)=\frac{1}{Z}\prod_{a} f_a(\mathbf x_a)$$</div>
  <figure class="fig">${faktorgraf}<figcaption>A faktorgráf páros gráf: körök jelölik a változókat, négyzetek a szorzótényezőket. Egy él akkor van köztük, ha a változó szerepel a faktorban.</figcaption></figure>
  <p>A 4. fejezetben (72. lap) látott üzenetátadás itt <i>összeg–szorzat</i> (sum–product) algoritmussá általánosul. Két szabály dolgozik egymás kezére:</p>
  <ul class="sumlist">
    <li><b>Változóból faktorba.</b> A változó összeszorozza a többi faktortól kapott üzeneteket: $q_{n\to a}(x_n)=\prod_{b\ne a} r_{b\to n}(x_n).$</li>
    <li><b>Faktorból változóba.</b> A faktor megszorozza saját $f_a$ tábláját a többi változó üzeneteivel, majd kiösszegzi őket: $r_{a\to n}(x_n)=\sum_{\mathbf x_a\setminus x_n} f_a(\mathbf x_a)\prod_{m\ne n} q_{m\to a}(x_m).$</li>
  </ul>
  <p>Körmentes faktorgráfon ez pontos peremeloszlást ad lineáris időben. A 7. fejezetben ugyanez az algoritmus dekódolja a modern LDPC hibajavító kódokat is.</p>
  <span class="folio">92</span>
</section>

<section class="pg chap" data-name="24–26 · Kidolgozott feladatok">
  <p class="kicker">24–26, kidolgozott feladatok</p>
  <h2>Faktorgráf-üzenetek és kis mintás előrejelzés</h2>
  <ol class="steps">
    <li><b>Adott a 92. lap faktorgráfja két bináris változóval ($x_1,x_2\in\{0,1\}$), ahol $f_a(0)=1,\;f_a(1)=2,$ és $f_b(x_1,x_2)$ sorai $x_1=0$-ra $(3,\;1),$ $x_1=1$-re $(1,\;4).$ Számold ki $P(x_1=1)$-et összeg–szorzat üzenetekkel.</b>
      <br><i>1. lépés ($x_2\to f_b$):</i> Mivel $x_2$-nek nincs más szomszédja, üzenete $q_{x_2\to f_b}=(1,\;1).$
      <br><i>2. lépés ($f_b\to x_1$):</i> Kiösszegezzük $x_2$-t: $r_{f_b\to x_1}(0)=3+1=4,$ $r_{f_b\to x_1}(1)=1+4=5.$
      <br><i>3. lépés ($x_1$ pereme):</i> Összeszorozzuk $f_a$ és $f_b$ üzenetét: $(1\cdot 4,\;2\cdot 5)=(4,\;10).$ Normalizálva $Z=14,$ így $P(x_1=1)=10/14\approx 0{,}714.$</li>
    <li><b>A 90. lap négy mérése ($\{2,4,4,6\}$, $N=4$) alapján mekkora a következő $x_5$ mérés előrejelzési varianciája naiv ML-lel, illetve peremezéssel?</b>
      <br><i>1. lépés (ML):</i> Ha bedugjuk $\hat\sigma^2_{\text{ML}}=2{,}00$-t fixnek véve, a jósolt szórásnégyzet $2{,}00.$
      <br><i>2. lépés (peremezés):</i> A 91. lap képletével $s^2=8/3\approx 2{,}67,$ és az átlag bizonytalanságával együtt $s^2(1+1/4)=\frac83\cdot\frac54=\frac{10}{3}\approx 3{,}33$ ($67\%$-kal tágabb, óvatosabb sáv).</li>
  </ol>
  <span class="folio">93</span>
</section>

<section class="pg chap" data-name="27 · A Laplace-módszer">
  <p class="kicker">27, Gauss-közelítés</p>
  <h2>Integrálás a csúcs görbületéből</h2>
  <p class="dropcap">A Bayes-következtetés leggyakoribb akadálya a normalizáló integrál: $Z=\int P^*(w)\,dw.$ Ha az integrál nem számolható ki zárt alakban, a <i>Laplace-módszer</i> a logaritmusát másodfokú Taylor-sorral közelíti a $w_0$ maximum körül:</p>
  <div class="formula">$$\ln P^*(w)\approx \ln P^*(w_0)-\frac12 (w-w_0)^T A\,(w-w_0)$$</div>
  <p>ahol $A=-\nabla\nabla\ln P^*(w_0)$ a negatív log-sűrűség görbületi (Hesse-) mátrixa a csúcsban. Exponenciálva $P^*(w)$ lokálisan egy Gauss-harang, amelynek integrálja ismert:</p>
  <div class="formula">$$Z=\int P^*(w)\,dw\approx P^*(w_0)\,\sqrt{\frac{(2\pi)^K}{\det A}}$$</div>
  <figure class="fig">${laplace}<figcaption>Egydimenziós példa: $x^5(1-x)^3$ csúcsa $x_0=0{,}625$-nél van. A csúcsra illesztett Gauss-harang már $8$ adatnál is $9\%$ alatti hibával adja az integrált.</figcaption></figure>
  <p>Egy dimenzióban ($K=1$) a gyökös tényező egyszerűen $\sqrt{2\pi}\,\sigma_{w\mid D},$ ahol $\sigma_{w\mid D}=A^{-1/2}$ a csúcs szélessége. Vagyis az integrál nem más, mint <i>csúcsmagasság $\times$ csúcsszélesség</i>.</p>
  <p>Nagy mintán a centrális határeloszlás miatt a poszterior egyre inkább Gauss-alakúvá válik, ezért a Laplace-közelítés rohamosan pontosodik.</p>
  <span class="folio">94</span>
</section>

<section class="pg chap" data-name="28 · Modellösszehasonlítás és Occam borotvája">
  <p class="kicker">28, Occam borotvája</p>
  <h2>Miért bünteti a Bayes-tétel a bonyolult modellt?</h2>
  <p class="dropcap">Adott a $-1,\;3,\;7,\;11$ számsor. Mi a következő szám? Az egyszerű $H_1$ szabály („adj hozzá $4$-et”) $15$-öt jósol; egy harmadfokú $H_2$ polinom is pontosan átmegy rajtuk, de $-19{,}9$-et jósol. Miért hiszünk $H_1$-nek?</p>
  <figure class="fig">${occam}<figcaption>Mivel minden modell prediktív sűrűsége $1$-re integrálódik, a sokfélét megmagyarázó $H_2$ kénytelen vékonyra kenni a valószínűségét a $D$ tengelyen.</figcaption></figure>
  <p>Nem esztétikai szabályról van szó: a Bayes-tétel <i>evidenciája</i> ($P(D\mid H)=\int P(D\mid w,H)P(w\mid H)\,dw$) automatikusan érvényesíti Occam borotváját. A 94. lap Laplace-képletével az evidencia két tényező szorzatára bomlik:</p>
  <div class="formula">$$\begin{aligned}P(D\mid H)&\approx\underbrace{P(D\mid w_{\text{MP}},H)}_{\text{legjobb illeszkedés}}\times\underbrace{P(w_{\text{MP}}\mid H)\,\sqrt{\frac{(2\pi)^K}{\det A}}}_{\text{Occam-faktor}}\\ &\approx P(D\mid w_{\text{MP}},H)\cdot\frac{\sigma_{w\mid D}}{\sigma_w}\end{aligned}$$</div>
  <p><b>Az Occam-faktor jelentése.</b> A $\sigma_{w\mid D}/\sigma_w\lt 1$ arány méri, mennyire kellett finomra hangolni a $w$ paramétert az adatok után a prior $\sigma_w$ tartományához képest. Minden felesleges paraméter újabb $1$-nél kisebb szorzót hoz be, ezért a bonyolultabb modell csak akkor nyer, ha az illeszkedése sokkal többet javul, mint amennyibe a paraméterei kerülnek.</p>
  <span class="folio">95</span>
</section>

<section class="pg chap" data-name="27–28 · Kidolgozott feladatok">
  <p class="kicker">27–28, kidolgozott feladatok</p>
  <h2>Occam-faktor és Laplace-integrál számokkal</h2>
  <ol class="steps">
    <li><b>Két modell verseng ugyanazon az adaton. $H_1$-nek nincs szabad paramétere, és $P(D\mid H_1)=0{,}10.$ $H_2$-nek egy $w$ paramétere van $\sigma_w=10$ prior szélességgel; a legjobb illeszkedése háromszor jobb ($0{,}30$), de a poszterior szélessége $\sigma_{w\mid D}=0{,}5.$ Melyik modell nyer?</b>
      <br><i>1. lépés (Occam-faktor):</i> $\frac{\sigma_{w\mid D}}{\sigma_w}=\frac{0{,}5}{10}=0{,}05$ (húszszoros büntetés a finomhangolásért).
      <br><i>2. lépés (evidencia és Bayes-tényező):</i> $P(D\mid H_2)\approx 0{,}30\cdot 0{,}05=0{,}015.$ A Bayes-tényező $0{,}10/0{,}015\approx 6{,}67:1$ az egyszerűbb $H_1$ javára, hiába illeszkedett $H_2$ jobban.</li>
    <li><b>Becsüld meg Laplace-közelítéssel az $I=\int_0^1 x^5(1-x)^3\,dx$ integrált, és vesd össze a pontos $\frac{5!\,3!}{9!}=\frac{1}{504}\approx 1{,}984\times 10^{-3}$ értékkel.</b>
      <br><i>1. lépés (csúcs):</i> $L(x)=5\ln x+3\ln(1-x),$ $L'(x)=\frac5x-\frac3{1-x}=0\implies x_0=\frac58=0{,}625.$ Itt $P^*(x_0)=0{,}625^5\cdot 0{,}375^3=5{,}030\times 10^{-3}.$
      <br><i>2. lépés (görbület és integrál):</i> $A=-L''(x_0)=\frac5{x_0^2}+\frac3{(1-x_0)^2}=\frac{512}{15}\approx 34{,}13.$ Így $I_{\text{Lap}}=5{,}030\times 10^{-3}\sqrt{2\pi/34{,}13}\approx 2{,}158\times 10^{-3}$ ($+8{,}7\%$ eltérés).</li>
  </ol>
  <span class="folio">96</span>
</section>

<section class="pg chap" data-name="29.1–29.3 · Nagy dimenziók átka és Monte Carlo">
  <p class="kicker">29.1–29.3, nagy dimenziók</p>
  <h2>Ahol a csúcs üres: a tipikus héj</h2>
  <p class="dropcap">Ha egy modellnek $D=100$ paramétere van, a Laplace-közelítés torzíthat, a közvetlen rács-integrálás pedig $10^{100}$ pontot kívánna. A <i>Monte Carlo</i> módszer véletlen mintákkal becsüli a várható értékeket:</p>
  <div class="formula">$$\mathbb E_P[\phi(x)]=\int P(x)\,\phi(x)\,dx\approx\frac1R\sum_{r=1}^R \phi(x^{(r)})$$</div>
  <figure class="fig">${hejak}<figcaption>A $D$-dimenziós standard Gauss-eloszlás sűrűsége a $0$-ban a legnagyobb, de a térfogatelem ($r^{D-1}$) miatt a valószínűség szinte teljes egésze az <i>r</i> ≈ √<i>D</i> héjon ül.</figcaption></figure>
  <p><b>Miért bukik el az egyszerű mintavétel?</b> Ha egyenletesen dobunk pontokat a térbe (fontossági vagy elutasításos mintavétel), szinte soha nem találjuk el a nagy valószínűségű tartományt. Egy $D=1000$ dimenziós kockának a $0{,}99$ oldalhosszú belső magja mindössze $0{,}99^{1000}\approx 0{,}0043\%$-át teszi ki: szinte minden térfogat a vékony külső héjban van.</p>
  <p>A megoldás az, hogy nem vaktában dobálunk, hanem egy <i>Markov-lánccal</i> a cél-eloszlás sűrűsége mentén bolyongunk oda, ahol a tömeg valójában lakik.</p>
  <span class="folio">97</span>
</section>

<section class="pg chap" data-name="29.4–29.5 · Metropolis–Hastings és Gibbs">
  <p class="kicker">29.4–29.5, Markov-láncos Monte Carlo</p>
  <h2>A bolyongás, amely megtalálja az eloszlást</h2>
  <p class="dropcap">Hogyan vegyünk mintát egy bonyolult $P(x)=P^*(x)/Z$ eloszlásból úgy, hogy a $Z$ normalizáló tényezőt <i>nem is ismerjük</i>? A <i>Metropolis–Hastings</i> algoritmus minden lépésben tesz egy szimmetrikus $x'=x+\delta$ javaslatot, majd kiszámolja a hányadost:</p>
  <div class="formula">$$a=\min\!\left(1,\;\frac{P^*(x')}{P^*(x)}\right)$$</div>
  <p>Ha $a=1$ (felfelé lépünk), mindig elfogadjuk $x'$-t. Ha $a\lt 1$ (lefelé lépünk), $a$ valószínűséggel elfogadjuk, $1-a$ eséllyel pedig helyben maradunk (és az $x$-et újra feljegyezzük). Mivel csak a hányados kell, $Z$ kiesik.</p>
  <figure class="fig">${metropolis}<figcaption>A felfelé lépés biztos, a lefelé lépés arányos esélyű: így a bolyongó pontosan $P(x)$-szel arányos időt tölt minden tartományban.</figcaption></figure>
  <p><b>Miért működik? A részletes egyensúly.</b> Ha $P^*(x')\lt P^*(x),$ az oda-vissza valószínűségi áramok pontosan kiegyenlítik egymást:</p>
  <div class="formula">$$P(x)\,T(x\to x')=P(x)\,\frac{P^*(x')}{P^*(x)}=P(x')=P(x')\,T(x'\to x)$$</div>
  <p>A <i>Gibbs-mintavétel</i> különösen hasznos változat: egyszerre egyetlen $x_i$ koordinátát frissít a többiek feltételes eloszlásából ($P(x_i\mid x_{-i})$), ami mindig $a=1$ elfogadási arányú lépést ad.</p>
  <span class="folio">98</span>
</section>

<section class="pg chap" data-name="29 · Kidolgozott feladatok">
  <p class="kicker">29, kidolgozott feladatok</p>
  <h2>Részletes egyensúly és a térfogat eltűnése</h2>
  <ol class="steps">
    <li><b>Egy kétállapotú rendszer nem normalizált súlyai $P^*(1)=1$ és $P^*(2)=3.$ A javaslat mindig a másik állapotra ugrik. Számold ki a Metropolis-átmeneteket, és igazold, hogy $P=(1/4,\;3/4)$ stacionárius eloszlás.</b>
      <br><i>1. lépés (elfogadások):</i> $1\to 2$ irányban $a=\min(1,3/1)=1,$ tehát $T(1\to 2)=1.$ Visszafelé $a=\min(1,1/3)=1/3,$ tehát $T(2\to 1)=1/3$ (és $T(2\to 2)=2/3$).
      <br><i>2. lépés (részletes egyensúly):</i> $P(1)T(1\to 2)=\frac14\cdot 1=\frac14,$ és $P(2)T(2\to 1)=\frac34\cdot\frac13=\frac14.$ A két áram egyenlő, így a lánc pontosan $1:3$ arányban tölti az idejét.</li>
    <li><b>Egy $D$-dimenziós egységkocka belsejéből vágjunk le minden oldalon $0{,}5\%$-ot (így a belső mag oldalhossza $0{,}99$). A térfogat hány százaléka marad a belső magban $D=1,\;10,\;100,\;1000$ esetén?</b>
      <br><i>1. lépés (képlet):</i> A belső térfogat aránya $0{,}99^D.$
      <br><i>2. lépés (számértékek):</i> $D=1\to 99{,}0\%,$ $D=10\to 90{,}4\%,$ $D=100\to 36{,}6\%,$ $D=1000\to 0{,}0043\%.$ Ezer dimenzióban a kocka térfogatának $99{,}9957\%$-a a külső $1\%$-os kéregben van.</li>
  </ol>
  <span class="folio">99</span>
</section>

<section class="pg chap" data-name="33 · Variációs módszerek és a szabadenergia">
  <p class="kicker">33, variációs következtetés</p>
  <h2>Integrálás helyett optimalizálás</h2>
  <p class="dropcap">Ha a Monte Carlo túl lassú, más utat is választhatunk: közelítsük a bonyolult $P(\mathbf x)=P^*(\mathbf x)/Z$ poszteriort egy egyszerű, jól kezelhető $Q(\mathbf x)$ eloszlással, és minimalizáljuk a kettő közötti KL-divergenciát.</p>
  <p>Bontsuk ki a $D_{\mathrm{KL}}(Q\parallel P)\ge 0$ Gibbs-egyenlőtlenséget (19. lap), természetes logaritmussal:</p>
  <div class="formula">$$\begin{aligned}F(Q)&=\sum_{\mathbf x} Q(\mathbf x)\ln\frac{Q(\mathbf x)}{P^*(\mathbf x)}\\ &=D_{\mathrm{KL}}(Q\parallel P)-\ln Z\ge -\ln Z\end{aligned}$$</div>
  <figure class="fig">${variacios}<figcaption>A variációs szabadenergia $F(Q)$ pontosan akkor minimális, amikor $Q=P.$ A minimum alulról korlátozza $-\ln Z$-t (vagyis felülről az evidenciát).</figcaption></figure>
  <p><b>Híd a fizikához.</b> Ha $P^*(\mathbf x)=e^{-E(\mathbf x)}$ (Boltzmann-tényező), akkor $F(Q)=\langle E\rangle_Q-H(Q):$ pontosan az I. kötet (Schroeder) <i>Helmholtz-szabadenergiája</i>. Az energia csökkentése és az entrópia növelése ugyanabban az egyenletben egyensúlyoz.</p>
  <p>Az <i>átlagmező-közelítés</i> $Q(\mathbf x)=\prod_i q_i(x_i)$ alakú független szorzatot keres, és $F(Q)$-t koordinátánként csökkenti: ma ez a mély generatív modellek (VAE) és a modern Bayes-hálók egyik alapmotorja.</p>
  <span class="folio">100</span>
</section>

<section class="pg chap" data-name="36–37 · Döntéselmélet és a megállási szabály">
  <p class="kicker">36–37, döntés és szignifikancia</p>
  <h2>Hogyan dönts, és miért csap be a $p$-érték?</h2>
  <p class="dropcap">A Bayes-tétel eloszlást ad ($P(x\mid D)$), a való élet viszont gyakran egyetlen konkrét $a$ döntést kér. A <i>döntéselmélet</i> ehhez egy $L(x,a)$ veszteségfüggvényt társít, és a várható veszteséget minimalizálja:</p>
  <div class="formula">$$a^*=\arg\min_a\int P(x\mid D)\,L(x,a)\,dx$$</div>
  <figure class="fig">${veszteseg}<figcaption>Ferde poszteriornál nem mindegy, mire büntet a veszteség: a négyzetes hiba az átlagot, az abszolút a mediánt, a $0\text{–}1$ hiba a móduszt választja.</figcaption></figure>
  <p><b>A megállási szabály paradoxona (37. fej.).</b> Egy pénzérmével $12$ dobásból $3$ fej és $9$ írás lett. Vajon szabályos-e ($p=0{,}5$)? A klasszikus $p$-érték a nem megfigyelt, „még szélsőségesebb” kimenetek esélyét összegzi, ezért attól függ, <i>miért hagyta abba</i> a kísérletező a dobást:</p>
  <ul class="sumlist">
    <li><b>1. terv (fix $12$ dobás):</b> $P(k\le 3)=299/4096=7{,}30\%$ (nem szignifikáns $5\%$-on).</li>
    <li><b>2. terv (3. fejnél megáll):</b> $P(N\ge 12)=67/2048=3{,}27\%$ (szignifikáns $5\%$-on).</li>
  </ul>
  <p>A Bayes-következtetés a <i>likelihood-elv</i> miatt mentes ettől: a két eset likelihoodja csak egy $p$-től független konstansban tér el, így ugyanaz az adat mindig ugyanazt a következtetést adja.</p>
  <span class="folio">101</span>
</section>

<section class="pg chap" data-name="36–37 · Kidolgozott feladatok">
  <p class="kicker">36–37, kidolgozott feladatok</p>
  <h2>Optimális döntés és kétféle $p$-érték</h2>
  <ol class="steps">
    <li><b>Egy ismeretlen költség poszteriorja három értéket vehet fel: $0$ ($40\%$), $2$ ($35\%$) és $10$ ($25\%$). Mi az optimális $a^*$ becslés $0\text{–}1$, abszolút ($L_1$) és négyzetes ($L_2$) veszteségnél?</b>
      <br><i>1. lépés ($0\text{–}1$ veszteség):</i> A legvalószínűbb érték (módusz) $a^*=0$ ($40\%$).
      <br><i>2. lépés ($L_1$ abszolút veszteség):</i> A halmozott valószínűségek $0{,}40;\;0{,}75;\;1{,}00,$ az $50\%$-ot $2$-nél lépjük át, tehát a medián $a^*=2$ (várható hiba $0{,}4\cdot 2+0{,}25\cdot 8=2{,}80,$ míg $a=3{,}2$-nél már $3{,}40$).
      <br><i>3. lépés ($L_2$ négyzetes veszteség):</i> A várható érték $a^*=0\cdot 0{,}40+2\cdot 0{,}35+10\cdot 0{,}25=3{,}20$ (minimális négyzetes hiba $16{,}16$).</li>
    <li><b>Igazold a 101. lap $12$ dobás / $3$ fej megállási szabályának két $p$-értékét szabályos érmére ($p=0{,}5$).</b>
      <br><i>1. lépés (fix $N=12$):</i> $\sum_{k=0}^3\binom{12}{k}2^{-12}=\frac{1+12+66+220}{4096}=\frac{299}{4096}=0{,}0730.$
      <br><i>2. lépés (fix $r=3$ fej):</i> Akkor kell $N\ge 12$ dobás, ha az első $11$ dobásban legfeljebb $2$ fej volt: $\sum_{k=0}^2\binom{11}{k}2^{-11}=\frac{1+11+55}{2048}=\frac{67}{2048}=0{,}0327.$</li>
  </ol>
  <span class="folio">102</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · A/B-tesztelés és MCMC">
  <p class="kicker">mérnöki kitérő, adatelemzés</p>
  <h2>A korai megállás csapdája és a gyakorlati MCMC</h2>
  <p class="dropcap">A 101. lap látszólag elméleti vitája webes A/B-teszteknél és klinikai vizsgálatoknál naponta súlyos milliókba kerül, amikor valaki „leskelődik” a $p$-értékekbe.</p>
  <p><b>A/B-tesztelés és leskelődés.</b> Ha egy csapat naponta ránéz egy fix mintás $p$-értékre, és rögtön leállítja a kísérletet, amint $p\lt 0{,}05$ lesz, a valódi hamis pozitív arány könnyen $20\text{–}30\%$-ra szökik fel, még akkor is, ha a két változat teljesen egyforma. A Bayes-féle megközelítésben (vagy előre rögzített szekvenciális tesztben) a poszterior valószínűség és a várható veszteség minden pillanatban következetesen frissíthető anélkül, hogy a megállási szándék elrontaná a számítást.</p>
  <p><b>MCMC a valóságban.</b> A fizikai modellek, járványügyi előrejelzések és részecskefizikai illesztések gyakran $20\text{–}1000$ paraméteres poszteriorral dolgoznak. A modern szoftverek (Stan, PyMC) a Metropolis–Hastings gradienssel gyorsított változatát (Hamilton-féle Monte Carlo, HMC) futtatják, amely a 98. lap részletes egyensúlyát megőrizve elkerüli a véletlen bolyongás lassúságát.</p>
  <p class="takeaway"><b>Két szabály a gyakorlatban</b>Soha ne válassz megállási pillanatot a $p$-értékre nézve, és nagy dimenzióban mindig ellenőrizd a lánc keveredését (elfogadási arány és pálya).</p>
  <span class="folio">103</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Egy méréssorozat négy eszközzel">
  <p class="kicker">5. fejezet, összekötő feladat</p>
  <h2>Egy méréssorozat négy szemüvegen át</h2>
  <p class="dropcap">Egy ismeretlen $\mu$ feszültséget $N=10$ alkalommal mértünk ismert $\sigma=1\;\text{V}$ Gauss-zajjal; a mintaátlag $\bar x=5{,}0\;\text{V}.$ A prior $\mu\sim\mathcal N(0,\;\sigma_0^2)$ szélessége $\sigma_0=10\;\text{V}.$ Nézzük végig a fejezet négy eszközével.</p>
  <ol class="steps">
    <li><b>Maximum likelihood (89. lap).</b> A likelihood maximuma egyszerűen a mintaátlag: $\hat\mu_{\text{ML}}=\bar x=5{,}0\;\text{V}.$</li>
    <li><b>Laplace-görbület és poszterior szélesség (94. lap).</b> Mivel a log-likelihood $-\frac{1}{2\sigma^2}\sum(x_n-\mu)^2,$ második deriváltjának ellentettje $A=N/\sigma^2=10$ (a széles prior $+0{,}01$-e elhanyagolható). Így a poszterior szórása $\sigma_{\mu\mid D}=1/\sqrt{10}\approx 0{,}316\;\text{V}.$</li>
    <li><b>Occam-faktor (95. lap).</b> Az adat a $10\;\text{V}$-os prior sávot $0{,}316\;\text{V}$-ra szűkítette: az Occam-faktor $\sigma_{\mu\mid D}/\sigma_0\approx 0{,}316/10=0{,}0316$ (harmincegyszeres paraméter-ár).</li>
    <li><b>Optimális döntés (101. lap).</b> Mivel a poszterior itt szimmetrikus Gauss-eloszlás, a módusz, a medián és az átlag egybeesik: $0\text{–}1,$ $L_1$ és $L_2$ veszteségnél egyaránt $a^*\approx 5{,}0\;\text{V}$ az optimális tipp.</li>
  </ol>
  <span class="folio">104</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 5. fejezet">
  <p class="kicker">5. fejezet, áttekintő</p>
  <h2>A valószínűségi következtetés eszköztára</h2>
  <p class="dropcap">Mikor melyik módszerhez érdemes nyúlni, ha egy bonyolult poszteriorral állsz szemben?</p>
  <table class="mtab">
    <tr><th>Módszer</th><th>Alapképlet</th><th>Mire jó?</th></tr>
    <tr><td>K-közép</td><td>$e^{-\beta\|x-\mu_k\|^2/2}$</td><td>klaszterezés</td></tr>
    <tr><td>Faktorgráf</td><td>$\frac1Z\prod_a f_a(\mathbf x_a)$</td><td>peremezés</td></tr>
    <tr><td>Laplace</td><td>$P^*(w_0)\sqrt{2\pi/A}$</td><td>gyors integrál</td></tr>
    <tr><td>Occam</td><td>$L_{\max}\cdot\sigma_{w\mid D}/\sigma_w$</td><td>modellválasztás</td></tr>
    <tr><td>Metropolis</td><td>$\min(1,P^*(x')/P^*(x))$</td><td>MCMC</td></tr>
    <tr><td>Variációs</td><td>$D_{\mathrm{KL}}(Q\parallel P)-\ln Z$</td><td>közelítés</td></tr>
  </table>
  <p><b>Hová tovább?</b> A 6. fejezetben ugyanezt a Bayes- és optimalizálási gépezetet ráállítjuk a <i>neurális hálózatokra</i>: az egyetlen neurontól a Hopfield-memórián át a többrétegű hálókig.</p>
  <span class="folio">105</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 5. fejezet">
  <p class="kicker">5. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Maximum likelihood és peremezés.</b> A ML kényelmes, de szórás-összeomlásra hajlamos és kis mintán alulbecsüli a bizonytalanságot; a Bayes-peremezés kiintegrálja a zavaró paramétereket.</li>
    <li><b>Laplace és Occam borotvája.</b> A bonyolultabb modell nagyobb adatteret fed le, ezért kisebb sűrűséggel jósol; az evidencia önműködően bünteti a felesleges paramétereket.</li>
    <li><b>Nagy dimenzió és MCMC.</b> Nagy $D$-ben a valószínűség vékony héjban él; a Metropolis–Hastings részletes egyensúllyal, $Z$ ismerete nélkül is a cél-eloszlásból mintavételez.</li>
    <li><b>Variációs szabadenergia és döntés.</b> Az integrálás $F(Q)$ minimalizálásává alakítható; az optimális becslés a veszteségfüggvénytől függ, a Bayes-következtetés pedig független a megállási szabálytól.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Miért nem omlik össze egy kétkomponensű Gauss-keverék, ha a két komponens szórását egyenlőnek és rögzítettnek vesszük?</li>
      <li>Ha a Metropolis–Hastings javaslati lépésköze túl nagy, miért esik le az elfogadási arány, és miért marad rossz a becslés?</li>
      <li>Egy nagyon ferde poszteriornál (pl. jövedelemeloszlás) miért tér el egymástól látványosan a módusz, a medián és az átlag?</li>
    </ol>
  </div>
  <span class="folio">106</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (5. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Fent egy kétcsúcsú cél-eloszlást ($35\%$ bal, $65\%$ jobb csúcs, arany görbe) és az élőben épülő Metropolis–Hastings hisztogramot látod, alul pedig az utolsó $260$ lépés $x(t)$ bolyongási pályáját.</p>
  <ol class="steps">
    <li><b>Nézd meg az <i>Optimális (1,8)</i> beállítást.</b> A bolyongási pálya rendszeresen átugrik a két csúcs között, a hisztogram mindkét arany harangot kitölti, a becsült átlag közel áll a pontoshoz ($0{,}66$).</li>
    <li><b>Kattints a <i>Túl kicsi (0,2)</i> gombra.</b> Az elfogadási arány nagyon magas ($90\%$ körül), mégis csapdában marad a lánc: a bolyongó szinte csak a bal csúcsban kúszik, a jobb csúcs üres, és a becsült átlag teljesen elrontott (negatív).</li>
    <li><b>Kattints a <i>Túl nagy (9,0)</i> gombra.</b> Az elfogadási arány zuhan ($15\text{–}20\%$ körül), a pálya hosszú vízszintes lépcsőkből áll, mert a legtöbb javaslat a távoli üres farokba esik.</li>
    <li><b>Húzd fel a <i>csúcstávolság (d)</i> csúszkát $3{,}0$-ra,</b> majd nyomogasd a <i>+200 minta</i> gombot: minél mélyebb a völgy a két csúcs között, annál ritkábbak az átugrások.</li>
  </ol>
  <p class="takeaway"><b>A jó MCMC jele</b>Nem a magas elfogadási arány a cél, hanem a gyors keveredés: a pályának könnyedén át kell járnia az eloszlás összes fontos tartományát.</p>
  <span class="folio">107</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A mintavevő bolyongása">
  <div class="demo-head"><h3>A mintavevő bolyongása</h3><span>Metropolis–Hastings MCMC</span></div>
  <div class="demo" data-demo="mackay-e">
    <div class="dcv"><canvas aria-label="Fent kétcsúcsú cél-eloszlás élő Metropolis–Hastings hisztogrammal, alul a bolyongási pálya"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Lépésköz profilok">
        <button class="chip on" type="button" data-preset="opt">Optimális (1,8)</button>
        <button class="chip" type="button" data-preset="small">Túl kicsi (0,2)</button>
        <button class="chip" type="button" data-preset="big">Túl nagy (9,0)</button>
        <button class="chip" type="button" data-add>+200 minta</button>
        <button class="chip" type="button" data-reset>Újrakezd</button>
      </div>
      <div class="rowc"><label for="mk5-s">lépésköz (σ)</label><input id="mk5-s" type="range" data-k="sig" min="0.1" max="10.0" step="0.1" value="1.8"><span class="val" data-v="sig">1,8</span></div>
      <div class="rowc"><label for="mk5-d">csúcstávolság (d)</label><input id="mk5-d" type="range" data-k="d" min="0.8" max="3.2" step="0.1" value="2.2"><span class="val" data-v="d">2,2</span></div>
      <div class="readout"><span>minták: <b data-n>—</b></span><span>elfogadás: <b data-acc>—</b></span><span>becsült: <b data-est>—</b></span><span>pontos: <b data-ex>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Fent az arany görbe a pontos cél-sűrűség, a szaggatott vonalak a pontos (arany) és becsült (cián) átlagot jelölik.</p>
  <span class="folio">108</span>
</section>
`,5);
}
