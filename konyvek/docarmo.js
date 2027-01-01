'use strict';
/* IV. kötet (do Carmo): A hajló tér, 1. fejezet: Görbék (20 lap: 3–22. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;

/* 3. lap: nyitó – egyenes, kör, csavarvonal (három görbületi archetípus) */
const nyito1=(()=>{
 const hel=sor(0,4.2*Math.PI,100,t=>[392+34*Math.cos(t),116-t*6.2+9*Math.sin(t)]);
 return svg('A görbék három alapesete: egyenes nulla görbülettel, kör állandó görbülettel, csavarvonal állandó görbülettel és csavarodással',`${doboz(14,142)}${doboz(169,142)}${doboz(324,142)}${cim(22,'EGYENES')}${cim(177,'KÖR')}${cim(332,'CSAVARVONAL')}<path d="M36 106L134 54" style="fill:none;stroke:#8c1d1d;stroke-width:2.3"/>${ft(85,134,'κ = 0, τ = 0','middle')}<circle cx="240" cy="78" r="32" style="fill:none;stroke:#8c1d1d;stroke-width:2.3"/>${ft(240,134,'κ = 1/R, τ = 0','middle')}${vonal(ut(hel,q=>q[0],q=>q[1]),V,2.2)}${ft(395,134,'κ > 0, τ ≠ 0','middle')}`)})();

/* 4. lap: reguláris ív vs szinguláris csücsök (t^3, t^2) */
const szingularis=(()=>{
 const reg=sor(-1,1,60,t=>[123+t*64,96-36*(1-t*t)]);
 const cusp=sor(-1,1,70,t=>[356+62*(t**3),112-66*(t*t)]);
 return svg('Balra reguláris sima görbe nem nulla érintővektorral, jobbra a (t^3, t^2) félköbös parabola szinguláris csücske, ahol a sebesség nullára fékez',`${doboz(14,219)}${doboz(247,219)}${cim(26,'REGULÁRIS (α′ ≠ 0)')}${cim(259,'SZINGULÁRIS (t³, t²)')}${vonal(ut(reg,q=>q[0],q=>q[1]),V,2.3)}<circle class="fdot" cx="123" cy="60" r="3.5"/><path class="fa2" d="M123 60H174"/>${fl(152,52,'α′(t)')}${ft(123,136,'mindenütt van érintő','middle')}
 ${vonal(ut(cusp,q=>q[0],q=>q[1]),V,2.3)}<circle class="fdotg" cx="356" cy="112" r="4"/>${fl(356,128,'α′(0) = (0, 0)','middle')}${ft(356,42,'t = 0-nál megáll és irányt vált','middle')}`)})();

/* 5. lap: csavarvonal és a 3-4-5 kiterített háromszög */
const ivhossz=(()=>{
 const hel=sor(0,2*Math.PI,80,t=>[118+44*Math.cos(t),114-t*11.5+11*Math.sin(t)]);
 return svg('Balra egy csavarvonal egy teljes menete, jobbra a henger kiterítése: a 2πa alapú és 2πb magasságú derékszögű háromszög átfogója az ívhossz',`${doboz(14,219)}${doboz(247,219)}${cim(26,'CSAVARVONAL (a=3, b=4)')}${cim(259,'KITERÍTETT HENGER')}${vonal(ut(hel,q=>q[0],q=>q[1]),V,2.3)}<circle class="fdot" cx="${(118+44).toFixed(1)}" cy="114" r="3.2"/><circle class="fdot" cx="${(118+44).toFixed(1)}" cy="${(114-2*Math.PI*11.5).toFixed(1)}" r="3.2"/>${ft(123,137,'1 menet: t ∈ [0, 2π]','middle')}
 <polygon points="274,118 424,118 424,44" style="fill:#a87420;fill-opacity:.13;stroke:#856022;stroke-width:1.4"/><path d="M274 118L424 44" style="fill:none;stroke:#8c1d1d;stroke-width:2.4"/>${ft(349,132,'2πa = 6π','middle')}${ft(432,84,'8π')}${fl(338,72,'L = 10π','end')}`)})();

/* 7. lap: parabola y=x^2 és csúcssimulóköre (R=0,5) */
const simulokor=(()=>{
 const X=x=>240+x*90,Y=y=>124-y*76;
 const par=sor(-1.15,1.15,80,x=>[x,x*x]);
 return svg('Az y = x^2 parabola és a csúcspontban odasimuló R = 0,5 sugarú simulókör, az érintő (t) és főnormális (n) vektorokkal',`${doboz(14,452,8,134)}${teng(96,384,124,132,18,240)}${vonal(ut(par,q=>X(q[0]),q=>Y(q[1])),V,2.4)}<circle cx="${X(0)}" cy="${Y(.5)}" r="${(.5*76).toFixed(1)}" style="fill:#a87420;fill-opacity:.12;stroke:#856022;stroke-width:1.6;stroke-dasharray:4 3"/><circle class="fdotg" cx="${X(0)}" cy="${Y(.5)}" r="3"/><circle class="fdot" cx="${X(0)}" cy="${Y(0)}" r="3.6"/><path class="fa2" d="M${X(0)} ${Y(0)}H${X(.58)}"/><path class="fak" d="M${X(0)} ${Y(0)}V${Y(.58)}"/>${fl(X(.62),Y(0)-4,'t')}${fl(X(0)+8,Y(.62),'n')}${fl(X(.46),Y(.85),'simulókör (R = 0,5)')}${fl(X(-.92),Y(.78),'y = x²','end')}`)})();

/* 8. lap: Frenet-triéder (t, n, b) és simulósík */
const frenet=(()=>{
 const g=sor(-1.1,1.1,70,u=>[240+115*u,88-26*u*u-14*(u**3)]);
 return svg('A mozgó Frenet-triéder egy térgörbén: az érintő (t) és főnormális (n) feszíti ki a simulósíkot, rájuk merőleges a binormális (b)',`${doboz(14,452,8,134)}<polygon points="154,104 282,66 346,84 218,122" style="fill:#a87420;fill-opacity:.14;stroke:#856022;stroke-width:1.2;stroke-dasharray:3 2"/>${vonal(ut(g,q=>q[0],q=>q[1]),V,2.4)}<circle class="fdot" cx="240" cy="88" r="4"/><path class="fa2" d="M240 88L312 67"/><path class="fa2" d="M240 88L192 74"/><path class="fak" d="M240 88V30"/>${fl(318,68,'t')}${fl(184,72,'n','end')}${fl(248,34,'b = t × n')}${ft(336,118,'simulósík (t, n)','middle')}`)})();

/* 10. lap: lokális kanonikus alak három vetülete */
const kanonikus=(()=>{
 const p1=sor(-1,1,60,s=>[85+s*46,110-52*s*s]);
 const p2=sor(-1,1,60,s=>[240+s*46,82-36*(s**3)]);
 const p3=sor(-1,1,60,s=>[352+66*s*s,82-36*(s**3)]);
 return svg('A térgörbe lokális kanonikus alakjának három vetülete a Frenet-keret síkjaira: parabola, köbös átmetszés és csücsök',`${doboz(14,142)}${doboz(169,142)}${doboz(324,142)}${cim(22,'(t, n) SÍK')}${cim(177,'(t, b) SÍK')}${cim(332,'(n, b) SÍK')}${vonal(ut(p1,q=>q[0],q=>q[1]),V,2.2)}${ft(85,134,'parabola (κ)','middle')}
 ${vonal(ut(p2,q=>q[0],q=>q[1]),V,2.2)}${ft(240,134,'átmetszi a síkot (κτ)','middle')}
 ${vonal(ut(p3,q=>q[0],q=>q[1]),V,2.2)}${ft(395,134,'csücsök (n, b)','middle')}`)})();

/* 12. lap: fordulási tétel – érintővektor körbefordulása */
const fordulas=(()=>{
 const r=t=>1+0.22*Math.cos(2*t)+0.12*Math.sin(3*t);
 const X=t=>240+86*r(t)*Math.cos(t),Y=t=>76-46*r(t)*Math.sin(t);
 const pts=sor(0,2*Math.PI,120,t=>[X(t),Y(t)]);
 const ar=[0,1.05,2.1,3.14,4.2,5.25].map(t=>{
  const dt=0.01,x=X(t),y=Y(t),dx=X(t+dt)-x,dy=Y(t+dt)-y,L=Math.hypot(dx,dy);
  return`<circle class="fdot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.8"/><path class="fa2" d="M${x.toFixed(1)} ${y.toFixed(1)}L${(x+26*dx/L).toFixed(1)} ${(y+26*dy/L).toFixed(1)}"/>`;
 }).join('');
 return svg('Egyszerű zárt síkgörbén végighaladva az egységnyi érintővektor pontosan egy teljes fordulatot (2π) tesz meg',`${doboz(14,452,8,134)}${vonal(ut(pts,q=>q[0],q=>q[1]),V,2.2)}${ar}${ft(240,136,'Teljes elfordulás: ∮ κₛ ds = 2π (Hopf fordulási tétele)','middle')}`)})();

/* 13. lap: izoperimetrikus egyenlőtlenség (Schmidt bizonyítása) */
const izoper=svg('Schmidt bizonyításának geometriája: a görbét két párhuzamos érintő közé zárjuk, és mellé teszünk egy ugyanakkora 2r átmérőjű kört',`${doboz(14,452,8,134)}<path d="M52 34H428M52 114H428" style="fill:none;stroke:#856022;stroke-width:1.2;stroke-dasharray:4 3"/><path d="M108 74C108 42 152 34 182 34C214 34 226 56 226 74C226 98 198 114 162 114C126 114 108 98 108 74Z" style="fill:#8c1d1d;fill-opacity:.13;stroke:#8c1d1d;stroke-width:2.2"/><circle cx="336" cy="74" r="40" style="fill:#a87420;fill-opacity:.14;stroke:#856022;stroke-width:2.2"/><path d="M108 74H376" style="fill:none;stroke:#6b6355;stroke-width:.9;stroke-dasharray:2 2"/>${fl(168,78,'C (A, L)','middle')}${fl(336,78,'kör (r)','middle')}${ft(434,78,'2r')}${ft(240,135,'L² ≥ 4πA, egyenlőség pontosan a körre','middle')}`);

/* 14. lap: négycsúcs-tétel – ellipszis (a=3, b=2) és κ(t) */
const negycsucs=(()=>{
 const ePts=sor(0,2*Math.PI,100,t=>[123+66*Math.cos(t),80-44*Math.sin(t)]);
 const X=t=>266+(t/(2*Math.PI))*182,Y=k=>128-k*110;
 const kPts=sor(0,2*Math.PI,100,t=>[t,6/((9*Math.sin(t)**2+4*Math.cos(t)**2)**1.5)]);
 return svg('Balra az a=3, b=2 ellipszis négy görbületi csúcsa, jobbra a görbület görbéje két maximummal (0,75) és két minimummal (0,222)',`${doboz(14,219)}${doboz(247,219)}${cim(26,'ELLIPSZIS (4 CSÚCS)')}${cim(259,'GÖRBÜLET κ(t)')}${vonal(ut(ePts,q=>q[0],q=>q[1]),V,2.2)}${[[189,80,1],[57,80,1],[123,36,0],[123,124,0]].map(([x,y,m])=>`<circle class="${m?'fdot':'fdotg'}" cx="${x}" cy="${y}" r="4"/>`).join('')}${ft(123,139,'2 max (vörös), 2 min (arany)','middle')}
 ${teng(260,456,128,134,28,266)}${vonal(ut(kPts,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${[[0,.75,1],[Math.PI/2,2/9,0],[Math.PI,.75,1],[1.5*Math.PI,2/9,0]].map(([t,k,m])=>`<circle class="${m?'fdot':'fdotg'}" cx="${X(t).toFixed(1)}" cy="${Y(k).toFixed(1)}" r="3.4"/>`).join('')}${ft(262,Y(.75)+3,'0,75','end')}${ft(454,140,'2π','end')}`)})();

/* 15. lap: Cauchy-Crofton – görbe véletlen egyenesekkel (pontos metszéspontok) */
const crofton=(()=>{
 const gx=x=>240+136*x,gy=x=>78-36*Math.sin(2.4*x)-14*x*x;
 const g=sor(-1.1,1.1,100,x=>[gx(x),gy(x)]);
 const lin=[[74,30,196,126],[140,22,272,130],[220,22,340,130],[310,22,418,124]];
 const hits=[];
 lin.forEach(([x0,y0,x1,y1])=>{
  const side=x=>{const px=gx(x),py=gy(x);return(x1-x0)*(py-y0)-(y1-y0)*(px-x0)};
  let prev=-1.1,sp=side(prev);
  for(let i=1;i<=200;i++){
   const cur=-1.1+2.2*i/200,sc=side(cur);
   if(sp*sc<=0){const u=Math.abs(sp)/(Math.abs(sp)+Math.abs(sc)+1e-9),xm=prev+(cur-prev)*u;hits.push([gx(xm),gy(xm)])}
   prev=cur;sp=sc;
  }
 });
 return svg('Egy görbét különböző irányú egyenesek metszenek: a metszéspontok átlagos száma közvetlenül arányos a görbe ívhosszával',`${doboz(14,452,8,134)}${lin.map(([a,b,c,d])=>`<path d="M${a} ${b}L${c} ${d}" style="fill:none;stroke:#856022;stroke-width:1.1;stroke-dasharray:4 3"/>`).join('')}${vonal(ut(g,q=>q[0],q=>q[1]),V,2.4)}${hits.map(([x,y])=>`<circle class="fdot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4"/>`).join('')}${fl(84,48,'egyenesek (p, θ)')}${ft(240,136,'∬ n(p, θ) dp dθ = 2L (Cauchy–Crofton-képlet)','middle')}`)})();

/* 17. lap: klotoid (átmeneti ív) és görbület-trapéz */
const klotoid=(()=>{
 return svg('Balra egy egyenes, egy klotoid átmeneti ív és egy körív csatlakozása, jobbra a görbület folyamatos felfutása',`${doboz(14,219)}${doboz(247,219)}${cim(26,'ÁTMENETI ÍV (KLOTOID)')}${cim(259,'GÖRBÜLET κ(s)')}<path d="M32 114H92" style="fill:none;stroke:#856022;stroke-width:2.3"/><path d="M92 114C126 114 152 104 170 84" style="fill:none;stroke:#8c1d1d;stroke-width:2.5"/><path d="M170 84A44 44 0 0 0 184 36" style="fill:none;stroke:#4a4134;stroke-width:2.3"/>${ft(62,106,'egyenes','middle')}${fl(136,126,'klotoid','middle')}${ft(160,54,'körív','end')}
 ${teng(260,456,128,134,28,266)}<path d="M266 128H318L392 48H448" style="fill:none;stroke:#8c1d1d;stroke-width:2.4"/>${vonal('M318 128V48M392 128V48',K,.9,SZ)}${ft(292,120,'0','middle')}${fl(388,108,'κ = c·s','end')}${ft(420,42,'1/R','middle')}${ft(454,140,'s','end')}`)})();

KV.lapok('docarmo',String.raw`
<section class="pg chap" data-name="1. fejezet · Görbék">
  <p class="kicker">1. fejezet, görbék</p>
  <h2>Egyetlen szám, amely meghajlítja a vonalat</h2>
  <p class="dropcap">Honnan tudja egy síkban vagy térben haladó pont, mennyire kanyarodik el az egyenestől? A differenciálgeometria azzal kezdődik, hogy a kanyarodást és a csavarodást pontosan mérhető számokká fordítja: görbületté ($\kappa$) és csavarodássá ($\tau$).</p>
  <figure class="fig">${nyito1}<figcaption>A három alapeset: nulla görbületnél egyenes, állandó görbületnél kör, állandó görbületnél és csavarodásnál csavarvonal születik.</figcaption></figure>
  <p>A görbék elmélete két nagy részre válik. A <i>lokális elmélet</i> megmutatja, hogyan írja le két függvény ($\kappa(s)$ és $\tau(s)$) maradéktalanul egy térgörbe alakját a Frenet-keret segítségével.</p>
  <p>A <i>globális elmélet</i> meglepőbb kérdéseket tesz fel: miért a kör zárja be a legnagyobb területet adott kerülettel, miért van minden tojásdad görbének legalább négy csúcsa, és hogyan mérhetjük meg egy görbe hosszát véletlen egyenesekkel?</p>
  <span class="folio">3</span>
</section>

<section class="pg chap" data-name="1-2–1-3 · Paraméterezett görbék és regularitás">
  <p class="kicker">1-2–1-3, mozgás és nyom</p>
  <h2>Görbe mint mozgás: sebesség és csücsök</h2>
  <p class="dropcap">Egy paraméterezett differenciálható görbe egy $\alpha:I\to\mathbb R^3$ leképezés, amely a $t$ időponthoz hozzárendeli a mozgó pont helyét: $\alpha(t)=(x(t),y(t),z(t)).$ Fontos különbség van a <i>nyom</i> (a pontok halmaza) és maga az $\alpha$ mozgás között: ugyanazon a körön haladhatsz lassan, gyorsan vagy akár megállva is.</p>
  <p>Az $\alpha'(t)=(x'(t),y'(t),z'(t))$ vektor a pillanatnyi <i>sebességvektor</i>. Egy pont <i>reguláris</i>, ha $\alpha'(t)\ne\mathbf 0;$ ha $\alpha'(t)=\mathbf 0,$ a pont <i>szinguláris</i>.</p>
  <figure class="fig">${szingularis}<figcaption>Sima koordinátafüggvények is rajzolhatnak hegyes csücsköt, ha a pont közben nullára lassul és irányt fordít.</figcaption></figure>
  <p><b>Példa: a csücsök.</b> Az $\alpha(t)=(t^3,\;t^2)$ görbe koordinátái végtelenszer differenciálhatók, mégis $t=0$-nál hegyes csücsköt (szingularitást) alkot, mert $\alpha'(0)=(3\cdot 0^2,\;2\cdot 0)=(0,0).$ Ugyanez történik a gördülő kerék cikloisánál, amikor a pont megérinti a talajt.</p>
  <p>Ezért a görbék geometriájában <i>reguláris görbékkel</i> dolgozunk ($\alpha'(t)\ne\mathbf 0$ mindenütt): így minden pontban létezik egyértelmű érintőegyenes.</p>
  <span class="folio">4</span>
</section>

<section class="pg chap" data-name="1-3 · Ívhossz és természetes paraméterezés">
  <p class="kicker">1-3, ívhossz</p>
  <h2>Amikor a megtett út az óra</h2>
  <p class="dropcap">Ha ugyanazt a görbét különböző sebességgel járod be, a gyorsulásod megváltozik, holott a görbe alakja ugyanaz maradt. Hogy a mozgás önkényes tempóját kiszűrjük, a megtett <i>ívhosszat</i> választjuk paraméternek:</p>
  <div class="formula">$$s(t)=\int_{t_0}^t \|\alpha'(u)\|\,du$$</div>
  <p>Reguláris görbén $\|\alpha'(t)\|\gt 0,$ ezért $s(t)$ szigorúan növekvő és megfordítható ($t=t(s)$). Ha $s$ szerint paraméterezünk, a sebességvektor hossza minden pontban pontosan $1$: $\|\alpha'(s)\|=1.$ Ezt <i>természetes</i> (ívhossz szerinti) paraméterezésnek hívjuk.</p>
  <figure class="fig">${ivhossz}<figcaption>Az α(<i>t</i>)=(<i>a</i> cos <i>t</i>, <i>a</i> sin <i>t</i>, <i>bt</i>) csavarvonal hengerét kiterítve egyenes szakaszt kapunk: egy menet hossza Pitagorasz-tétellel 2π√(<i>a</i>² + <i>b</i>²).</figcaption></figure>
  <p><b>A csavarvonal sebessége.</b> $\alpha'(t)=(-a\sin t,\;a\cos t,\;b),$ hossza állandó: $\|\alpha'(t)\|=\sqrt{a^2+b^2}.$ Így $s=t\sqrt{a^2+b^2},$ és $t=s/\sqrt{a^2+b^2}$ behelyettesítésével azonnal megkapjuk a természetes paraméterezést.</p>
  <span class="folio">5</span>
</section>

<section class="pg chap" data-name="1-2–1-3 · Kidolgozott feladatok">
  <p class="kicker">1-2–1-3, kidolgozott feladatok</p>
  <h2>Csavarvonal és végtelen menetű spirál</h2>
  <ol class="steps">
    <li><b>Paraméterezd ívhossz szerint az $\alpha(t)=(3\cos t,\;3\sin t,\;4t)$ csavarvonalat, és számold ki egy teljes menet ($t\in[0,2\pi]$) hosszát.</b>
      <br><i>1. lépés (sebesség):</i> $\alpha'(t)=(-3\sin t,\;3\cos t,\;4),$ így $\|\alpha'(t)\|=\sqrt{9\sin^2 t+9\cos^2 t+16}=\sqrt{25}=5.$
      <br><i>2. lépés (ívhossz és visszahelyettesítés):</i> $s(t)=\int_0^t 5\,du=5t\implies t=s/5.$ A természetes paraméterezés: $\beta(s)=\bigl(3\cos(s/5),\;3\sin(s/5),\;4s/5\bigr).$
      <br><i>3. lépés (egy menet):</i> $t=2\pi$-nél $L=5\cdot 2\pi=10\pi\approx 31{,}42.$</li>
    <li><b>Számold ki az $\alpha(t)=(e^t\cos t,\;e^t\sin t)$ logaritmikus spirál teljes hosszát a $t\in(-\infty,\;0]$ félegyenesen, ahol a görbe végtelen sokszor megkerüli az origót.</b>
      <br><i>1. lépés (sebesség):</i> $\alpha'(t)=e^t(\cos t-\sin t,\;\sin t+\cos t).$ Négyzetösszege $e^{2t}(1-2\sin t\cos t+1+2\sin t\cos t)=2e^{2t},$ tehát $\|\alpha'(t)\|=\sqrt 2\,e^t.$
      <br><i>2. lépés (integrál):</i> $L=\int_{-\infty}^0 \sqrt 2\,e^t\,dt=\sqrt 2\,[e^t]_{-\infty}^0=\sqrt 2\approx 1{,}414.$ Végtelen sok körbefordulás is elfér véges hosszban.</li>
  </ol>
  <span class="folio">6</span>
</section>

<section class="pg chap" data-name="1-5 · Görbület és simulókör">
  <p class="kicker">1-5, lokális görbeelmélet</p>
  <h2>A görbület és a legjobban simuló kör</h2>
  <p class="dropcap">Legyen $\alpha(s)$ ívhossz szerint paraméterezve, $\mathbf t(s)=\alpha'(s)$ pedig az egységnyi érintővektor. Mivel a hossza állandó ($\mathbf t\cdot\mathbf t=1$), deriválva azonnal egy alapvető merőlegességet kapunk:</p>
  <div class="formula">$$\frac{d}{ds}(\mathbf t\cdot\mathbf t)=2\,\mathbf t'\cdot\mathbf t=0\implies \mathbf t'(s)\perp \mathbf t(s)$$</div>
  <p>Az egységnyi érintővektor csak az <i>irányát</i> változtathatja. Ennek a fordulási sebességnek a nagysága a <i>görbület</i>, iránya pedig (ha $\kappa(s)\gt 0$) a <i>főnormális</i> egységvektor:</p>
  <div class="formula">$$\kappa(s)=\|\mathbf t'(s)\|=\|\alpha''(s)\|,\qquad \mathbf n(s)=\frac{\mathbf t'(s)}{\kappa(s)}$$</div>
  <figure class="fig">${simulokor}<figcaption>A simulókör sugara $R=1/\kappa(s),$ középpontja $\alpha(s)+R\,\mathbf n(s):$ a pontban az érintője és a görbülete is megegyezik a görbével.</figcaption></figure>
  <p>Egy $R$ sugarú körön $\alpha(s)=(R\cos(s/R),R\sin(s/R)),$ így $\kappa(s)=1/R:$ minél szűkebb a kanyar, annál nagyobb a görbület; egyenesen $\kappa\equiv 0$ ($R=\infty$).</p>
  <span class="folio">7</span>
</section>

<section class="pg chap" data-name="1-5 · Csavarodás és a Frenet–Serret-képletek">
  <p class="kicker">1-5, a mozgó triéder</p>
  <h2>Kilépés a síkból: a csavarodás</h2>
  <p class="dropcap">Három dimenzióban a görbe nem csak kanyarodik: ki is csavarodhat a $(\mathbf t,\mathbf n)$ <i>simulósíkból</i>. Ehhez egészítsük ki a két merőleges egységvektort jobb sodrású ortonormált bázissá a <i>binormálissal</i>: $\mathbf b(s)=\mathbf t(s)\times\mathbf n(s).$</p>
  <figure class="fig">${frenet}<figcaption>A $(\mathbf t,\mathbf n,\mathbf b)$ Frenet-triéder merev testként utazik végig a görbén: $\kappa$ a $\mathbf b$ körüli, $\tau$ a $\mathbf t$ körüli forgás sebessége.</figcaption></figure>
  <p>Mivel $\mathbf b\cdot\mathbf b=1,$ a $\mathbf b'$ vektor merőleges $\mathbf b$-re; továbbá $\mathbf b\cdot\mathbf t=0$ deriválásából $\mathbf b'\cdot\mathbf t=-\mathbf b\cdot(\kappa\mathbf n)=0,$ így $\mathbf b'$ kizárólag $\mathbf n$ irányú lehet: $\mathbf b'(s)=-\tau(s)\,\mathbf n(s).$ A $\tau(s)$ szám a <i>csavarodás</i> (torzió). Ha $\tau\equiv 0,$ a binormális állandó, vagyis a görbe egyetlen síkban fekszik.</p>
  <p><b>A Frenet–Serret-egyenletek.</b> A három bázisvektor deriváltját egyetlen ferdeszimmetrikus mátrix fogja össze:</p>
  <div class="formula">$$\frac{d}{ds}\begin{pmatrix}\mathbf t\\ \mathbf n\\ \mathbf b\end{pmatrix}=\begin{pmatrix}0 & \kappa & 0\\ -\kappa & 0 & \tau\\ 0 & -\tau & 0\end{pmatrix}\begin{pmatrix}\mathbf t\\ \mathbf n\\ \mathbf b\end{pmatrix}$$</div>
  <span class="folio">8</span>
</section>

<section class="pg chap" data-name="1-5 · Általános képletek és a térgörbék alaptétele">
  <p class="kicker">1-5, alaptétel</p>
  <h2>Két függvény minden alakot meghatároz</h2>
  <p class="dropcap">A gyakorlatban ritkán van kéznél az ívhossz szerinti paraméterezés. Tetszőleges reguláris $\alpha(t)$ görbére a láncszabály és a vektoriális szorzat közvetlen képleteket ad:</p>
  <div class="formula">$$\kappa(t)=\frac{\|\alpha'(t)\times\alpha''(t)\|}{\|\alpha'(t)\|^3},\qquad \tau(t)=\frac{\bigl(\alpha'(t)\times\alpha''(t)\bigr)\cdot\alpha'''(t)}{\|\alpha'(t)\times\alpha''(t)\|^2}$$</div>
  <p><b>A térgörbék alaptétele.</b> Adott folytonos $\kappa(s)\gt 0$ és $\tau(s)$ függvényekhez létezik olyan ívhossz szerint paraméterezett $\alpha(s)$ térgörbe, amelynek pontosan ez a görbülete és csavarodása, és két ilyen görbe csak egy térbeli merev mozgásban (eltolás és forgatás) térhet el.</p>
  <p><b>Miért igaz az egyértelműség?</b> Mozgassuk el a két görbét úgy, hogy $s=0$-ban ugyanabból a pontból és ugyanazzal a $(\mathbf t_0,\mathbf n_0,\mathbf b_0)$ kerettel induljanak. Nézzük a két keret eltérésének négyzetösszegét:</p>
  <div class="formula">$$f(s)=\|\mathbf t-\bar{\mathbf t}\|^2+\|\mathbf n-\bar{\mathbf n}\|^2+\|\mathbf b-\bar{\mathbf b}\|^2$$</div>
  <p>A Frenet-mátrix ferdeszimmetriája miatt a deriválásnál az összes kereszt-tag pontosan kiejti egymást: $f'(s)\equiv 0.$ Mivel $f(0)=0,$ a két keret és így a két görbe minden $s$-re megegyezik.</p>
  <span class="folio">9</span>
</section>

<section class="pg chap" data-name="1-6 · A lokális kanonikus alak">
  <p class="kicker">1-6, Taylor-sor a Frenet-keretben</p>
  <h2>Hogyan néz ki egy térgörbe közelről?</h2>
  <p class="dropcap">Tegyük a koordináta-rendszer origóját a görbe $\alpha(0)=\mathbf 0$ pontjába, tengelyeit pedig igazítsuk a $(\mathbf t_0,\mathbf n_0,\mathbf b_0)$ Frenet-kerethez. Írjuk fel $\alpha(s)$ harmadfokú Taylor-sorát a Frenet-egyenletekkel ($\alpha'=\mathbf t,$ $\alpha''=\kappa\mathbf n,$ $\alpha'''=-\kappa^2\mathbf t+\kappa'\mathbf n+\kappa\tau\mathbf b$):</p>
  <div class="formula">$$\begin{aligned}\alpha(s)&\approx\left(s-\frac{\kappa^2 s^3}{6}\right)\mathbf t_0+\left(\frac{\kappa s^2}{2}+\frac{\kappa' s^3}{6}\right)\mathbf n_0\\ &\quad+\left(\frac{\kappa\tau s^3}{6}\right)\mathbf b_0\end{aligned}$$</div>
  <figure class="fig">${kanonikus}<figcaption>A görbe három alapvető vetülete a Frenet-keretben: a görbület a másodfokú parabolát, a csavarodás a harmadfokú kilépést vezérli.</figcaption></figure>
  <p>Ebből a képletből három geometriai tény azonnal leolvasható:</p>
  <ul class="sumlist">
    <li><b>$(\mathbf t,\mathbf n)$ sík (simulósík):</b> közelről $y\approx\frac{\kappa}{2}x^2$ parabola, amelynek csúcsgörbülete pontosan $\kappa.$</li>
    <li><b>$(\mathbf t,\mathbf b)$ sík:</b> $z\approx\frac{\kappa\tau}{6}x^3$: mivel $s^3$ előjelet vált, ha $\tau\ne 0,$ a görbe átdöfi a saját simulósíkját (előjelétől függően alulról fölfelé vagy fordítva).</li>
    <li><b>$(\mathbf n,\mathbf b)$ sík:</b> $y\propto s^2,$ $z\propto s^3,$ ami pontosan a 4. lap csücsök-alakja.</li>
  </ul>
  <span class="folio">10</span>
</section>

<section class="pg chap" data-name="1-5–1-6 · Kidolgozott feladatok">
  <p class="kicker">1-5–1-6, kidolgozott feladatok</p>
  <h2>Csavarvonal és parabola görbülete</h2>
  <ol class="steps">
    <li><b>Számold ki az $\alpha(t)=(a\cos t,\;a\sin t,\;bt)$ csavarvonal $\kappa$ görbületét és $\tau$ csavarodását, majd értékeld ki $a=3,\;b=4$ esetén.</b>
      <br><i>1. lépés (deriváltak):</i> $\alpha'=(-a\sin t,a\cos t,b),$ $\alpha''=(-a\cos t,-a\sin t,0),$ $\alpha'''=(a\sin t,-a\cos t,0).$
      <br><i>2. lépés (keresztszorzat):</i> $\alpha'\times\alpha''=(ab\sin t,\;-ab\cos t,\;a^2),$ hossza $a\sqrt{a^2+b^2},$ és $\|\alpha'\|=\sqrt{a^2+b^2}.$
      <br><i>3. lépés (képletek és számok):</i> $\kappa=\frac{a\sqrt{a^2+b^2}}{(a^2+b^2)^{3/2}}=\frac{a}{a^2+b^2},$ valamint $(\alpha'\times\alpha'')\cdot\alpha'''=a^2 b\implies \tau=\frac{b}{a^2+b^2}.$ $a=3,b=4$-re $\kappa=3/25=0{,}12$ ($R=8{,}33\gt 3$) és $\tau=4/25=0{,}16.$</li>
    <li><b>Számold ki az $y=x^2$ parabola görbületét és simulókör-sugarát $x=0$-nál és $x=1$-nél.</b>
      <br><i>1. lépés (általános képlet):</i> $\alpha(t)=(t,t^2,0),$ $\alpha'=(1,2t,0),$ $\alpha''=(0,2,0),$ $\|\alpha'\times\alpha''\|=2,$ így $\kappa(t)=\frac{2}{(1+4t^2)^{3/2}}.$
      <br><i>2. lépés (kiértékelés):</i> $t=0$-nál $\kappa=2{,}00,$ $R=0{,}50.$ $t=1$-nél $\kappa=2/5^{3/2}\approx 0{,}179,$ $R\approx 5{,}59.$ Síkgörbe lévén $\tau\equiv 0.$</li>
  </ol>
  <span class="folio">11</span>
</section>

<section class="pg chap" data-name="1-7 · Előjeles görbület és a fordulási tétel">
  <p class="kicker">1-7, síkgörbék globális geometriája</p>
  <h2>Teljes fordulat egy zárt görbe mentén</h2>
  <p class="dropcap">Eddig a görbe egyetlen pontja körüli helyi (lokális) viselkedést néztük. Most átlépünk a <i>globális</i> kérdésekhez: hogyan kényszeríti ki a görbe zártsága az egész alakjára vonatkozó törvényeket?</p>
  <p>Síkgörbén a főnormális helyett választhatjuk az egységnyi érintő $\mathbf t(s)=(\cos\theta(s),\;\sin\theta(s))$ pozitív $90^\circ$-os elforgatottját: $\mathbf N(s)=(-\sin\theta,\;\cos\theta).$ Ekkor $\mathbf t'(s)=\kappa_s(s)\,\mathbf N(s),$ ahol az <i>előjeles görbület</i> pontosan az érintő szögének deriváltja:</p>
  <div class="formula">$$\kappa_s(s)=\theta'(s)$$</div>
  <figure class="fig">${fordulas}<figcaption>Ha balra kanyarodsz, $\kappa_s\gt 0,$ ha jobbra, $\kappa_s\lt 0.$ Egy egyszerű zárt görbén a kanyarok összege mégis mindig pontosan egy teljes kör.</figcaption></figure>
  <p><b>Hopf fordulási tétele (Umlaufsatz).</b> Ha $\alpha$ egyszerű (önmagát nem metsző), zárt, reguláris síkgörbe az óramutató járásával ellentétes irányban bejárva, akkor az érintő szögének teljes megváltozása mindig pontosan $2\pi$:</p>
  <div class="formula">$$\oint_C \kappa_s(s)\,ds=2\pi$$</div>
  <p>Bár a lokális görbület összevissza hullámozhat, az egész görbére integrált összgörbület topológiai állandó. Ez a 4. fejezet Gauss–Bonnet-tételének egydimenziós előképe.</p>
  <span class="folio">12</span>
</section>

<section class="pg chap" data-name="1-7A · Az izoperimetrikus egyenlőtlenség">
  <p class="kicker">1-7A, a legjobb kerület</p>
  <h2>Miért a kör zárja be a legnagyobb területet?</h2>
  <p class="dropcap">Adott $L$ hosszúságú zsinegből milyen alakzatot formálj a síkon, hogy a lehető legnagyobb $A$ területet kerítsd körbe? A válasz az <i>izoperimetrikus egyenlőtlenség</i>:</p>
  <div class="formula">$$L^2\ge 4\pi A$$</div>
  <p>és egyenlőség pontosan akkor áll fenn, ha a görbe kör.</p>
  <figure class="fig">${izoper}<figcaption>Erhard Schmidt ($1939$) bizonyítása: két párhuzamos érintő közé $2r$ távolságra szorítjuk a görbét, és mellé rajzolunk egy $r$ sugarú segédkört.</figcaption></figure>
  <p><b>Schmidt rövid bizonyítása.</b> Paraméterezzük a $C$ görbét ívhossz szerint ($\alpha(s)=(x(s),y(s))$), a segédkört pedig úgy, hogy az $x$-koordinátája megegyezzen: $\bar\alpha(s)=(x(s),\;\bar y(s)),$ ahol $x^2+\bar y^2=r^2.$ Green tételével a görbe területe $A=\int_0^L x y'\,ds,$ a köré $\pi r^2=-\int_0^L \bar y x'\,ds.$ Adjuk össze a kettőt, majd használjuk a Cauchy–Schwarz- és a számtani–mértani egyenlőtlenséget:</p>
  <div class="formula">$$\begin{aligned}A+\pi r^2&=\int_0^L (xy'-\bar y x')\,ds\\ &\le\int_0^L\sqrt{x^2+\bar y^2}\sqrt{(x')^2+(y')^2}\,ds=rL\end{aligned}$$</div>
  <p>Innen $\sqrt{A\cdot\pi r^2}\le\frac{A+\pi r^2}{2}\le\frac{rL}{2}.$ Négyzetre emelve és $r^2$-tel egyszerűsítve pontosan $4\pi A\le L^2$ adódik.</p>
  <span class="folio">13</span>
</section>

<section class="pg chap" data-name="1-7B · A négycsúcs-tétel">
  <p class="kicker">1-7B, görbületi szélsőértékek</p>
  <h2>A négycsúcs-tétel</h2>
  <p class="dropcap">Egy görbe <i>csúcsának</i> nevezzük azokat a pontokat, ahol a görbület deriváltja nulla ($\kappa'(s)=0$), vagyis ahol a kanyarodás helyi maximumot vagy minimumot ér el. Egy nem-kör ellipszisnek például négy csúcsa van: kettő a nagytengely, kettő a kistengely végén.</p>
  <figure class="fig">${negycsucs}<figcaption>Az $a=3, b=2$ ellipszis görbülete $0{,}222$ és $0{,}75$ között oszcillál: egyetlen körbejárás alatt két csúcsot és két völgyet érint.</figcaption></figure>
  <p><b>A négycsúcs-tétel (Mukhopadhyaya, 1909).</b> Minden egyszerű, zárt, konvex síkgörbének legalább <i>négy</i> csúcsa van.</p>
  <p><b>Miért nem lehet csak kettő?</b> Folytonos függvénynek zárt görbén biztosan van egy globális maximuma ($p$) és egy globális minimuma ($q$). Húzzunk egyenest $p$-n és $q$-n át ($\mathbf a\cdot\alpha(s)+c=0$): a konvexitás miatt a görbe egyik íve az egyenes egyik, a másik íve a másik oldalára esik. Ha több csúcs nem lenne, akkor $\kappa'(s)$ az egyik íven végig pozitív, a másikon végig negatív lenne, tehát $\oint \kappa'(s)\bigl(\mathbf a\cdot\alpha(s)+c\bigr)\,ds$ szigorúan egy előjelű lenne. Parciális integrálással viszont ez az integrál pontosan $-\oint \kappa(s)\mathbf a\cdot\mathbf t(s)\,ds = -\mathbf a\cdot\oint \mathbf N'(s)\,ds = 0:$ ellentmondás.</p>
  <span class="folio">14</span>
</section>

<section class="pg chap" data-name="1-7C · A Cauchy–Crofton-képlet">
  <p class="kicker">1-7C, integrálgeometria</p>
  <h2>Hosszmérés véletlen egyenesekkel</h2>
  <p class="dropcap">Hogyan mérnéd meg egy kanyargós fonál vagy egy biológiai sejtmembrán $L$ hosszát mikroszkóp alatt, ha nem tudod kiegyenesíteni? Ráteszel egy egyenesrácsot, és egyszerűen megszámolod a metszéspontokat.</p>
  <p>A sík minden egyenesét egyértelműen leírja a $p$ előjeles távolsága az origótól és a normálisa $\theta\in[0,\pi)$ szöge: $x\cos\theta+y\sin\theta=p.$ Jelölje $n(p,\theta)$ a $C$ görbe és a $(p,\theta)$ egyenes metszéspontjainak számát.</p>
  <figure class="fig">${crofton}<figcaption>Minél hosszabb a görbe, annál több egyenes metszi és annál többször: a metszéspontok integrálja pontosan a hossz kétszerese.</figcaption></figure>
  <p><b>Cauchy–Crofton-képlet.</b> Minden reguláris, $L$ hosszúságú síkgörbére:</p>
  <div class="formula">$$\int_0^\pi\int_{-\infty}^{\infty} n(p,\theta)\,dp\,d\theta = 2L$$</div>
  <p><b>Miért működik?</b> Egyetlen $\ell$ hosszú vízszintes szakaszt adott $\theta$ szögű párhuzamos egyenesek egy $\ell|\sin\theta|$ szélességű sávban metszenek pontosan egyszer. Ennek $\theta\in[0,\pi)$ szerinti integrálja $\ell\int_0^\pi\sin\theta\,d\theta=2\ell.$ Mivel az integrál additív, tetszőleges töröttvonalra, és határátmenettel minden sima görbére is összeadódnak a kis szakaszok.</p>
  <span class="folio">15</span>
</section>

<section class="pg chap" data-name="1-7 · Kidolgozott feladatok">
  <p class="kicker">1-7, kidolgozott feladatok</p>
  <h2>Izoperimetrikus hányados, csúcsok és Crofton</h2>
  <ol class="steps">
    <li><b>Számold ki a $Q=\frac{4\pi A}{L^2}\le 1$ izoperimetrikus hányadost (a) négyzetre, (b) szabályos háromszögre és (c) $2:1$ oldalarányú téglalapra.</b>
      <br><i>1. lépés (négyzet, $a=1$):</i> $L=4,$ $A=1\implies Q=\frac{4\pi}{16}=\frac{\pi}{4}\approx 0{,}785.$
      <br><i>2. lépés (háromszög, $a=1$):</i> $L=3,$ $A=\frac{\sqrt 3}{4}\implies Q=\frac{\pi\sqrt 3}{9}\approx 0{,}605.$
      <br><i>3. lépés ($2\times 1$ téglalap):</i> $L=6,$ $A=2\implies Q=\frac{8\pi}{36}=\frac{2\pi}{9}\approx 0{,}698.$ Minél több a szimmetria és kevesebb a sarok, annál közelebb jutunk az $1{,}000$-hez.</li>
    <li><b>Számold ki az $a=3,\;b=2$ féltengelyű ellipszis görbületét a négy csúcsában, majd ellenőrizd a Cauchy–Crofton-képletet egy $R$ sugarú körre.</b>
      <br><i>1. lépés (ellipszis csúcsai):</i> $\kappa(t)=\frac{ab}{(a^2\sin^2 t+b^2\cos^2 t)^{3/2}}.$ $t=0,\pi$-nél $\kappa_{\max}=\frac{a}{b^2}=\frac34=0{,}75$ ($R_{\min}=1{,}33$); $t=\frac\pi2,\frac{3\pi}2$-nél $\kappa_{\min}=\frac{b}{a^2}=\frac29\approx 0{,}222$ ($R_{\max}=4{,}50$).
      <br><i>2. lépés (Crofton körre):</i> Minden $\theta\in[0,\pi)$ irányban a $p\in[-R,R]$ egyenesek $2$-szer metszik a kört: $\int_0^\pi\int_{-R}^R 2\,dp\,d\theta=\pi\cdot 2R\cdot 2=4\pi R=2(2\pi R)=2L.$</li>
  </ol>
  <span class="folio">16</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · A klotoid vasúton és autópályán">
  <p class="kicker">mérnöki kitérő, közlekedési ívek</p>
  <h2>Miért nem csatlakozik egyenes közvetlenül körhöz?</h2>
  <p class="dropcap">Ha egy $v=144\;\text{km/h}$ ($40\;\text{m/s}$) sebességű vonat egyenes pályáról ($\kappa=0$) közvetlenül egy $R=800\;\text{m}$ sugarú körívre ($\kappa=1/800$) hajtana rá, az oldalirányú gyorsulás egyetlen pillanat alatt $0$-ról $a_c=v^2/R=2{,}0\;\text{m/s}^2$-re ugrana.</p>
  <figure class="fig">${klotoid}<figcaption>A klotoid görbülete az ívhosszal arányosan nő ($\kappa(s)=cs$), így a kormánykereket és a vonat oldalgyorsulását egyenletesen, rántás nélkül növeli.</figcaption></figure>
  <p>Ez a hirtelen görbületi ugrás elméletileg végtelen <i>rántást</i> (a gyorsulás deriváltját) okozna, ami kisiklatná a szerelvényt vagy kirántaná az autót a sávból. A megoldás a 9. lap térgörbék alaptételéből születik: írjunk elő <i>lineárisan növekvő görbületet</i>, $\kappa(s)=c\cdot s.$ Az így meghatározott síkgörbe a <i>klotoid</i> (Euler-spirál).</p>
  <p>Ha a körív elé egy $L_{\text{kl}}=160\;\text{m}$ hosszú klotoidot építenek ($4{,}0\;\text{s}$ áthaladási idő $40\;\text{m/s}$-nál), a $2{,}0\;\text{m/s}^2$-es oldalgyorsulás simán, $0{,}50\;\text{m/s}^3$-es, alig érezhető rántással épül fel.</p>
  <p class="takeaway"><b>Kormányzás és görbület</b>Ha egyenletes sebességgel és egyenletes szögsebességgel tekered a kormányt, az autód pontosan klotoid ívet rajzol az aszfaltra.</p>
  <span class="folio">17</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Egy csavarvonal négy nézőpontból">
  <p class="kicker">1. fejezet, összekötő feladat</p>
  <h2>A csavarvonal és árnyéka négy szemmel</h2>
  <p class="dropcap">Tekintsük az $\alpha(t)=(3\cos t,\;3\sin t,\;4t)$ csavarvonal egy menetét ($t\in[0,2\pi]$) és az $xy$-síkra vetített árnyékát. Kössük össze a fejezet négy eszközét.</p>
  <ol class="steps">
    <li><b>Ívhossz (5. lap).</b> A csavarvonal sebessége $\sqrt{3^2+4^2}=5,$ így egy menet hossza $L=10\pi\approx 31{,}42.$ A síkvetület $R=3$ sugarú kör, kerülete csak $6\pi\approx 18{,}85.$</li>
    <li><b>Görbület és csavarodás (11. lap).</b> A térgörbe görbülete $\kappa=3/25=0{,}12$ (simulókör $R_{\text{sim}}=8{,}33$), csavarodása $\tau=4/25=0{,}16.$ A síkvetület görbülete $1/3\approx 0{,}333$: a felfelé emelkedés közel harmadára „lapítja” a kanyarodást.</li>
    <li><b>Frenet-keret (8. lap).</b> A főnormális $\mathbf n(t)=(-\cos t,-\sin t,0)$ minden pontban vízszintesen a $z$-tengely felé mutat; a binormális $z$-komponense állandóan $a/\sqrt{a^2+b^2}=3/5,$ tehát a görbe állandó szöget zár be a tengellyel.</li>
    <li><b>Izoperimetrikus határ (13. lap).</b> Az árnyék területe $A=9\pi\approx 28{,}27,$ hányadosa $4\pi(9\pi)/(6\pi)^2=1{,}000:$ pontosan eléri az izoperimetrikus optimumot.</li>
  </ol>
  <span class="folio">18</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 1. fejezet">
  <p class="kicker">1. fejezet, áttekintő</p>
  <h2>A görbék alapegyenletei</h2>
  <p class="dropcap">A lokális és globális görbeelmélet kulcsképletei egyetlen táblázatban.</p>
  <table class="mtab">
    <tr><th>Fogalom</th><th>Képlet</th><th>Geometriai jelentés</th></tr>
    <tr><td>Ívhossz</td><td>$s=\int\|\alpha'(t)\|\,dt$</td><td>egységsebesség ($\|\alpha'(s)\|=1$)</td></tr>
    <tr><td>Görbület</td><td>$\kappa=\|\mathbf t'\|=\frac{\|\alpha'\times\alpha''\|}{\|\alpha'\|^3}$</td><td>simulókör sugara $R=1/\kappa$</td></tr>
    <tr><td>Csavarodás</td><td>$\mathbf b'=-\tau\mathbf n$</td><td>kilépés a simulósíkból</td></tr>
    <tr><td>Fordulás</td><td>$\oint\kappa_s\,ds=2\pi$</td><td>teljes fordulat zárt görbén</td></tr>
    <tr><td>Izoperimetrikus</td><td>$L^2\ge 4\pi A$</td><td>kör zárja a legnagyobb területet</td></tr>
    <tr><td>Crofton</td><td>$\iint n\,dp\,d\theta=2L$</td><td>hossz véletlen metszésekből</td></tr>
  </table>
  <p><b>Hová tovább?</b> A 2. fejezetben kilépünk az egydimenziós görbékből a kétdimenziós <i>reguláris felületekre</i>: megtanulunk hosszat, szöget és területet mérni görbült felületen az első alapformával.</p>
  <span class="folio">19</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 1. fejezet">
  <p class="kicker">1. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Természetes paraméterezés.</b> Az ívhossz ($s$) kiszűri az utazás önkényes sebességét; reguláris görbén ($\alpha'\ne\mathbf 0$) minden pontban létezik érintő.</li>
    <li><b>Frenet-triéder és alaptétel.</b> A $(\mathbf t,\mathbf n,\mathbf b)$ keret deriváltját egy ferdeszimmetrikus mátrix adja; $\kappa(s)\gt 0$ és $\tau(s)$ merev mozgás erejéig egyértelműen meghatározza a térgörbét.</li>
    <li><b>Lokális kanonikus alak.</b> Közelről a görbe másodrendben parabola a simulósíkban ($\kappa$), harmadrendben pedig átdöfi a simulósíkot ($\kappa\tau$).</li>
    <li><b>Globális tételek.</b> Zárt síkgörbére $\oint\kappa_s\,ds=2\pi,$ $L^2\ge 4\pi A,$ konvex esetben legalább négy csúcs van, a hossz pedig véletlen egyenesek metszéspontjaiból is kiszámolható.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Ha egy csavarvonal $b$ emelkedését nagyon nagyra növeled rögzített $a$ sugár mellett, mihez tart a görbülete és a csavarodása?</li>
      <li>Miért szükséges a négycsúcs-tételhez, hogy a görbe zárt legyen? Tudsz-e nyitott ívet mondani nulla vagy egyetlen csúccsal?</li>
      <li>Hogyan változik a simulókör sugara, miközben egy egyenesről klotoidon át körívre kanyarodsz?</li>
    </ol>
  </div>
  <span class="folio">20</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (1. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a választott görbét látod a mozgó $(\mathbf t,\mathbf n)$ kerettel és a vörös simulókörrel (3D csavarvonalon a teljes $(\mathbf t,\mathbf n,\mathbf b)$ triéderrel), jobbra pedig élőben a görbületi görbét.</p>
  <ol class="steps">
    <li><b>Ellipszis módban húzd végig a <i>pozíció (t)</i> csúszkát (vagy indítsd el a <i>Mozgat</i> gombot).</b> Figyeld meg, hogyan szűkül össze a simulókör a két hegyes csúcsnál ($\kappa$ arany maximuma) és tágul ki a lapos oldalakon ($\kappa$ minimuma): pontosan $4$ arany csúcs jelenik meg.</li>
    <li><b>Válts <i>Klotoid</i> módra.</b> Jobbra a $\kappa(s)$ görbe tökéletes egyenes: ahogy haladsz előre, a simulókör fokozatosan, ugrás nélkül zsugorodik.</li>
    <li><b>Válts <i>Csavarvonal</i> módra,</b> és húzd az <i>emelkedés (b)</i> csúszkát $0$-tól felfelé. $b=0$-nál síkbeli kör ($\tau=0$); amint $b$ nő, a csavarodás $\tau(b)$ előbb nő, $b=a$-nál éri el a maximumát, majd nagy $b$-nél újra nullához tart, ahogy a görbe kiegyenesedik.</li>
    <li><b>Próbáld ki a <i>Háromlevelű</i> görbét,</b> és nézd meg, hogyan ugrik át a simulókör a görbe egyik oldaláról a másikra az inflexiós pontokban ($\kappa=0$).</li>
  </ol>
  <p class="takeaway"><b>A simulókör szeme</b>Ahol a görbület nulla, ott a simulókör végtelen nagy egyenessé nyílik ki; ahol csúcs van, ott simul a legszorosabban a görbéhez.</p>
  <span class="folio">21</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A mozgó keret">
  <div class="demo-head"><h3>A mozgó keret</h3><span>Frenet-triéder, simulókör és görbület</span></div>
  <div class="demo" data-demo="docarmo-a">
    <div class="dcv"><canvas aria-label="Balra görbe a mozgó Frenet-kerettel és simulókörrel, jobbra a görbületi görbe"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Görbe kiválasztása">
        <button class="chip on" type="button" data-mode="ell">Ellipszis</button>
        <button class="chip" type="button" data-mode="klot">Klotoid</button>
        <button class="chip" type="button" data-mode="helix">Csavarvonal</button>
        <button class="chip" type="button" data-mode="rose">Háromlevelű</button>
        <button class="chip" type="button" data-anim>Mozgat</button>
      </div>
      <div class="rowc"><label for="dc1-t">pozíció (t)</label><input id="dc1-t" type="range" data-k="t" min="0" max="1" step="0.01" value="0.14"><span class="val" data-v="t">14%</span></div>
      <div class="rowc"><label for="dc1-p" data-lp>arány b/a</label><input id="dc1-p" type="range" data-k="p" min="0.25" max="1.00" step="0.01" value="0.62"><span class="val" data-v="p">0,62</span></div>
      <div class="readout"><span>görbület κ: <b data-kap>—</b></span><span>sugár R: <b data-rad>—</b></span><span>csavarodás τ: <b data-tau>—</b></span><span>ívhossz s: <b data-arc>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany vektor az érintő (t), cián a főnormális (n), vörös a binormális (b) vagy a simulókör.</p>
  <span class="folio">22</span>
</section>
`,1);
}
