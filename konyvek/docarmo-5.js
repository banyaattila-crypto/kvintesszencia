'use strict';
/* IV. kötet (do Carmo), 5. fejezet: Globális differenciálgeometria (97–120. lap, kötetzárás) */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA;
const T=Math.PI*2,SZ='stroke-dasharray:5 3';
const colHex=s=>s===V?'#8c1d1d':s===A?'#a87420':'#3a2c1c';
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Geometriai ábra">${doboz(8,w-16,4,h-8)}${b}</svg>`;
const gorbe=(f,a,b,n,s,w=1.7,e='')=>vonal(ut(sor(a,b,n,f),q=>q[0],q=>q[1]),s,w,e);
const pont=(x,y,r=3.5,s=V)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${colHex(s)}"/>`;
const nyil=(x1,y1,x2,y2,s=V,w=1.8)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,ah=6.5,aw=3.2,bx=x2-ux*ah,by=y2-uy*ah;return vonal(`M${(+x1).toFixed(1)} ${(+y1).toFixed(1)}L${(+x2).toFixed(1)} ${(+y2).toFixed(1)}`,s,w)+`<polygon points="${(+x2).toFixed(1)},${(+y2).toFixed(1)} ${(bx-uy*aw).toFixed(1)},${(by+ux*aw).toFixed(1)} ${(bx+uy*aw).toFixed(1)},${(by-ux*aw).toFixed(1)}" fill="${colHex(s)}"/>`};
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const ft=(x,y,t,a='start')=>`<text class="ft" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}">${t}</text>`;
const fl=(x,y,t,a='start')=>`<text class="fl" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}">${t}</text>`;
const fc=(x,y,t)=>`<text class="flt" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}">${t}</text>`;

/* 97. lap: Lokális feltétel -> globális alak: K >= delta > 0 kompakt, K <= 0 kinyílik */
const nyito5=(()=>{
 const b1=fc(24,18,'K ≥ δ > 0 (BONNET)')
  +`<circle cx="98" cy="80" r="38" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.8"/>`
  +vonal('M60 80H136',A,1.5,SZ)+fl(98,74,'d ≤ π/√δ','middle')
  +ft(98,136,'kompakt, véges átmérő','middle');
 const b2=fc(256,18,'K ≤ 0, TELJES (HADAMARD)')
  +gorbe(t=>[352+t*86,80-34*Math.tanh(t*1.6)*t],-1,1,50,K,1.6)
  +gorbe(t=>[352+t*86,80+34*Math.tanh(t*1.6)*t],-1,1,50,K,1.6)
  +vonal('M272 80H432',V,1.7)+gorbe(t=>[352+t*78,80-18*Math.sinh(t)],-1,1,40,A,1.6)
  +gorbe(t=>[352+t*78,80+18*Math.sinh(t)],-1,1,40,A,1.6)
  +ft(352,136,'nincs konjugált pont, végtelen','middle');
 return svg(468,148,b1+b2+nyil(162,80,234,80,K,1.5)+fl(198,70,'globális','middle')+fl(198,94,'következmény','middle'));
})();

/* 98. lap: Körülvevő gömb érintése kompakt S felülettel -> elliptikus pont (k1, k2 >= 1/R) */
const korulvevo=(()=>{
 const cx=234,cy=80,R=52;
 /* szabálytalan kompakt belső alakzat, amely pontban érinti a külső gömböt jobbra (cx+R, cy) */
 const shape=gorbe(t=>{
  const r=36+16*Math.cos(t)-5*Math.sin(2*t);
  return[cx+r*Math.cos(t),cy-r*Math.sin(t)];
 },0,T,90,V,2.1);
 return svg(468,150,
  `${fc(24,16,'KOMPAKT FELÜLET ÉS A LEGKISEBB KÖRÜLVEVŐ GÖMB')}`
 +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.08);stroke:#856022;stroke-width:1.6;stroke-dasharray:5 3"/>`
 +shape
 +pont(cx+R,cy,4.2,V)+fl(cx+R+10,cy-4,'p érintési pont')
 +fl(cx+R+10,cy+14,'k₁, k₂ ≥ 1/R > 0')
 +vonal(`M${cx} ${cy}L${cx-R*.7} ${cy-R*.7}`,A,1.3)+fl(cx-24,cy-22,'R','end')
 +pont(cx,cy,3,K)+ft(234,142,'belül maradva a felület erősebben görbül a gömbnél','middle'));
})();

/* 101. lap: Teljesség: lyukas sík (nem teljes) vs teljes henger (Hopf-Rinow) */
const teljessege=(()=>{
 const b1=fc(22,16,'LYUKAS SÍK (NEM TELJES)')
  +`<rect x="34" y="34" width="156" height="86" rx="4" style="fill:rgba(133,96,34,.08);stroke:#856022;stroke-width:1.3"/>`
  +vonal('M46 78H108',V,2.1)+`<circle cx="112" cy="78" r="5" style="fill:#fbf7ec;stroke:#8c1d1d;stroke-width:2"/>`
  +fl(112,62,'hiányzó pont','middle')+ft(112,138,'a geodetikus elakad','middle');
 const b2=fc(256,16,'TELJES HENGER (HOPF–RINOW)')
  +`<ellipse cx="352" cy="40" rx="44" ry="10" style="fill:none;stroke:#241c14;stroke-width:1.4"/>`
  +`<path d="M308 40V114A44 10 0 0 0 396 114V40" style="fill:rgba(140,29,29,.08);stroke:#241c14;stroke-width:1.4"/>`
  +gorbe(t=>[352+44*Math.sin(t),108-t*32],0,1.57,36,V,2.2)
  +pont(352,108,3.6,V)+pont(396,58,3.6,V)+fl(344,114,'p','end')+fl(404,60,'q')
  +ft(352,138,'létezik legrövidebb geodetikus','middle');
 return svg(468,148,b1+b2);
})();

/* 104. lap: Ívhossz variációja: gamma(s) és szomszédos görbe h(s,t) rögzített végpontokkal */
const variacio=(()=>{
 return svg(468,146,
  `${fc(24,16,'AZ ÍVHOSSZ VARIÁCIÓJA RÖGZÍTETT VÉGPONTOKKAL')}`
 +vonal('M58 96H410',K,2.0)
 +gorbe(t=>[58+t*352,96-42*Math.sin(Math.PI*t)],0,1,60,V,2.1,SZ)
 +nyil(146,96,146,68,A,1.8)+nyil(234,96,234,56,A,1.9)+nyil(322,96,322,68,A,1.8)
 +fl(234,42,'V(s) = u(s)·e(s)','middle')
 +pont(58,96,4,V)+pont(410,96,4,V)+ft(52,112,'p (s=0)','middle')+ft(410,112,'q (s=ℓ)','middle')
 +ft(234,134,'u(0) = u(ℓ) = 0;  L″(0) = ∫((u′)² − K u²) ds','middle'));
})();

/* 105. lap: Bonnet tétele: gömbön l > pi R esetén a főkörív lerövidíthető */
const bonnetAbra=(()=>{
 const cx=124,cy=80,R=46;
 const b1=fc(22,16,'GÖMB: ℓ > πR LERÖVIDÍTHETŐ')
  +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
  /* hosszú főkörív p-ből északi póluson át délre és tovább q-ig */
  +gorbe(t=>[cx-R*Math.sin(t),cy-R*Math.cos(t)],-.2,3.55,60,V,2.1)
  /* rövidebb kitérő út */
  +gorbe(t=>[cx-R*.55*Math.sin(t),cy-R*Math.cos(t)],-.2,3.55,60,A,1.8,SZ)
  +pont(cx+R*Math.sin(.2),cy-R*Math.cos(.2),3.5,V)+pont(cx-R*Math.sin(3.55),cy-R*Math.cos(3.55),3.5,V)
  +ft(cx,140,'L″(0) < 0 → nem legrövidebb','middle');
 /* jobb: L''(0) = (l/2)(pi^2/l^2 - 1) függvénye l-nek */
 const X=l=>264+((l-1.5)/3.2)*174,Y=v=>88-v*22;
 const b2=fc(256,16,'L″(0) = (ℓ/2)(π²/ℓ² − 1)  (K = 1)')
  +teng(256,446,88,132,32,264)
  +gorbe(l=>[X(l),Y((l/2)*((Math.PI/l)**2-1))],1.8,4.6,60,V,2.2)
  +pont(X(Math.PI),Y(0),3.8,A)+fl(X(Math.PI)+6,Y(0)-8,'ℓ = π')
  +pont(X(1.2*Math.PI),Y(-.576),3.6,K)+fl(X(1.2*Math.PI),Y(-.576)+16,'−0,58','middle')
  +ft(444,102,'ℓ','end');
 return svg(468,148,b1+b2);
})();

/* 108. lap: Jacobi-egyenlet J'' + K J = 0 három megoldása (K=+1, K=0, K=-1) */
const jacobiAbra=(()=>{
 const X=s=>52+(s/3.6)*374,Y=v=>112-(v/5.5)*76;
 return svg(468,148,
  `${fc(24,16,'JACOBI-MEZŐK: J″(s) + K·J(s) = 0  (J(0)=0, J′(0)=1)')}`
 +teng(44,442,112,134,28,52)
 +gorbe(s=>[X(s),Y(Math.sinh(s))],0,2.42,50,V,2.1)
 +gorbe(s=>[X(s),Y(s)],0,3.6,50,A,1.9,SZ)
 +gorbe(s=>[X(s),Y(Math.sin(s))],0,3.6,60,K,2.1)
 +pont(X(Math.PI),Y(0),4,V)+fl(X(Math.PI),Y(0)+16,'konjugált s* = π','middle')
 +fl(X(2.42)+6,Y(Math.sinh(2.42))+6,'sinh s (K=−1)')
 +fl(X(3.55),Y(3.55)-6,'s (K=0)','end')
 +fl(X(2.05),Y(Math.sin(2.05))+15,'sin s (K=+1)','middle'));
})();

/* 112. lap: Fenchel (>= 2pi) vs Fáry-Milnor csomózott görbe (>= 4pi) */
const csomoAbra=(()=>{
 const b1=fc(24,16,'FENCHEL: ZÁRT GÖRBE (≥ 2π)')
  +`<circle cx="114" cy="80" r="38" style="fill:rgba(133,96,34,.08);stroke:#856022;stroke-width:2.1"/>`
  +ft(114,138,'síkbeli kör: ∮κ ds = 2π','middle');
 /* jobb: lóherecsomó (trefoil) vetülete */
 const tref=gorbe(t=>{
  const x=(Math.sin(t)+2*Math.sin(2*t))*19,y=(Math.cos(t)-2*Math.cos(2*t))*19;
  return[344+x,80+y];
 },0,T,120,V,2.1);
 const b2=fc(246,16,'FÁRY–MILNOR: CSOMÓ (≥ 4π)')
  +tref+ft(344,138,'lóherecsomó: ∮κ ds ≈ 5,67π > 4π','middle');
 return svg(468,148,b1+b2);
})();

/* 113. lap: Absztrakt felület: Poincaré-körlap (K = -1, teljes belső metrika, nem fér el R^3-ban) */
const poincareAbra=(()=>{
 const cx=126,cy=80,R=48;
 /* geodetikusok: peremre merőleges körívek + átmérő */
 const b1=fc(24,16,'POINCARÉ-KÖRLAP (K ≡ −1)')
  +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4;stroke-dasharray:4 3"/>`
  +vonal(`M${cx-R} ${cy}H${cx+R}`,V,1.8)
  +`<path d="M${cx-34} ${cy-34}Q${cx} ${cy-8} ${cx+34} ${cy-34}" style="fill:none;stroke:#8c1d1d;stroke-width:1.7"/>`
  +`<path d="M${cx-34} ${cy+34}Q${cx} ${cy+8} ${cx+34} ${cy+34}" style="fill:none;stroke:#8c1d1d;stroke-width:1.7"/>`
  +`<path d="M${cx+16} ${cy-45}Q${cx+8} ${cy} ${cx+16} ${cy+45}" style="fill:none;stroke:#a87420;stroke-width:1.6"/>`
  +ft(cx,140,'perem végtelen messze van','middle');
 /* jobb: távolság d(0, r) = ln((1+r)/(1-r)) */
 const X=r=>264+r*174,Y=d=>126-(d/4.5)*90;
 const b2=fc(256,16,'TÁVOLSÁG: d(0, r) = ln((1+r)/(1−r))')
  +teng(258,448,126,132,30,264)
  +gorbe(r=>[X(r),Y(Math.log((1+r)/(1-r)))],0,.96,60,V,2.2)
  +vonal(`M${X(1)} 32V126`,K,.9,SZ)
  +pont(X(.5),Y(Math.log(3)),3.5,A)+fl(X(.5)-6,Y(Math.log(3))-6,'0,5 → 1,10','end')
  +pont(X(.9),Y(Math.log(19)),3.5,V)+fl(X(.9)-8,Y(Math.log(19))+2,'0,9 → 2,94','end')
  +ft(X(1),140,'r = 1','middle');
 return svg(468,148,b1+b2);
})();

/* 115. lap: Gravitációs lencse (K>0 fókusz) vs hiperbolikus káosz (K<0 szétfutás) */
const fizika5=(()=>{
 const b1=fc(24,16,'K > 0: FÓKUSZÁLÁS (LENCSE)')
  +pont(44,80,3.5,V)+pont(206,80,4,A)
  +`<circle cx="125" cy="80" r="14" style="fill:rgba(133,96,34,.24);stroke:#856022;stroke-width:1.4"/>`
  +gorbe(t=>[44+t*162,80-34*Math.sin(Math.PI*t)],0,1,40,V,1.8)
  +gorbe(t=>[44+t*162,80+34*Math.sin(Math.PI*t)],0,1,40,V,1.8)
  +ft(125,138,'párhuzamos sugarak összefutnak','middle');
 const b2=fc(256,16,'K < 0: KÁOSZ (e^(√|K|·s))')
  +pont(272,80,3.5,V)
  +gorbe(t=>[272+t*156,80-6*(Math.exp(t*2.1)-1)],0,1,40,V,1.8)
  +gorbe(t=>[272+t*156,80-2*(Math.exp(t*2.1)-1)],0,1,40,A,1.7)
  +gorbe(t=>[272+t*156,80+2*(Math.exp(t*2.1)-1)],0,1,40,A,1.7)
  +gorbe(t=>[272+t*156,80+6*(Math.exp(t*2.1)-1)],0,1,40,V,1.8)
  +ft(350,138,'Ljapunov-kitevő: λ = √|K|','middle');
 return svg(468,148,b1+b2);
})();

KV.lapok('docarmo',String.raw`
<section class="pg chap" data-name="5. fejezet · Globális differenciálgeometria">
  <p class="kicker">5. fejezet, globális geometria</p>
  <h2>Amikor a helyi görbület eldönti az egész világ alakját</h2>
  <p class="dropcap">Az első négy fejezetben többnyire egy pont kis környezetét vizsgáltuk: a lokális térképet, az érintősíkot, a főgörbületeket és a helyi geodetikusokat. A 4. fejezet végén a Gauss–Bonnet-tétel megmutatta, hogy a helyi görbület összegzése már az egész felület topológiáját ($\chi(S)$) is látja.</p>
  <figure class="fig">${nyito5}<figcaption>Az 5. fejezet központi témája: hogyan szabja meg a $K$ Gauss-görbület előjele a teljes felület méretét, merevségét és a geodetikusok hosszú távú viselkedését.</figcaption></figure>
  <p>Ebben a záró fejezetben öt nagy globális kérdésre adunk pontos választ: miért merev a gömb (<i>Liebmann</i>), mikor köthető össze bármely két pont legrövidebb úttal (<i>Hopf–Rinow</i>), miért korlátozza a pozitív görbület a világegyetem méretét (<i>Bonnet</i>), hogyan választja ketté a <i>Jacobi-egyenlet</i> a fókuszálást a káosztól (<i>Hadamard</i>), és miért nem fér el a teljes hiperbolikus sík a háromdimenziós térben (<i>Hilbert</i>).</p>
  <span class="folio">97</span>
</section>

<section class="pg chap" data-name="5-2 · A gömb merevsége és Liebmann tétele">
  <p class="kicker">5-2, kompakt felületek merevsége</p>
  <h2>Miért nem lehet behorpasztani a gömböt $K$ megváltoztatása nélkül?</h2>
  <p class="dropcap">Kezdjük egy minden kompakt felületre érvényes, meglepően egyszerű geometriai ténnyel (do Carmo 5-2, 2. lemma): <i>minden kompakt reguláris $S\subset\mathbb R^3$ felületnek van legalább egy elliptikus ($K\gt 0$) pontja</i>.</p>
  <figure class="fig">${korulvevo}<figcaption>Mivel $S$ korlátos és zárt, a távolságfüggvény felveszi maximumát egy $p\in S$ pontban: az $R=\|p\|$ sugarú gömb kívülről érinti $S$-et, így $S$ ebben a pontban minden irányban legalább $1/R$-rel görbül.</figcaption></figure>
  <p><b>A bizonyítás gondolata:</b> vegyük az origótól legtávolabbi $p\in S$ pontot, és írjunk a felület köré egy $R=\|p\|$ sugarú gömböt. A két felület érinti egymást $p$-ben, és $S$ teljesen a gömb belsejében marad. Ezért minden $p$-n átmenő normálmetszet legalább annyira befelé hajlik, mint a gömb főköríve: $k_1\ge k_2\ge \frac{1}{R}\gt 0,$ tehát $K(p)=k_1k_2\ge \frac{1}{R^2}\gt 0.$</p>
  <p><b>Liebmann tétele (do Carmo 5-2, 1. tétel):</b> <i>Ha egy kompakt, összefüggő $S\subset\mathbb R^3$ reguláris felület Gauss-görbülete állandó ($K\equiv c$), akkor $S$ szükségképpen gömb.</i> (A körülvevő gömbös lemma miatt $c\gt 0;$ ha pedig $k_1$ egy nem umbilikus pontban felveszi a maximumát, a Mainardi–Codazzi-egyenletekből levezetett <i>Hilbert-lemma</i> $K\le 0$-t adna, ami ellentmondás. Így minden pont umbilikus, tehát gömb.)</p>
  <span class="folio">98</span>
</section>

<section class="pg chap" data-name="5-2 · Kidolgozott feladatok">
  <p class="kicker">5-2, kidolgozott feladatok</p>
  <h2>Kompakt minimálfelület tilalma és az ellipszoid</h2>
  <ol class="steps">
    <li><b>Bizonyítsd be egyetlen bekezdésben, hogy a háromdimenziós térben ($\mathbb R^3$) nem létezik kompakt, zárt minimálfelület ($H\equiv 0$).</b>
      <br><i>1. lépés (elliptikus pont):</i> a 98. lap lemmája szerint bármely kompakt $S\subset\mathbb R^3$ felületnek van olyan $p$ pontja, ahol $K(p)=k_1k_2\gt 0,$ tehát $k_1$ és $k_2$ azonos előjelű, és egyik sem nulla.
      <br><i>2. lépés (ellentmondás $H=0$-val):</i> minimálfelületen minden pontban $H=\frac{k_1+k_2}{2}=0\implies k_2=-k_1\implies K=-k_1^2\le 0.$ Ez ellentmond a $K(p)\gt 0$ egyenlőtlenségnek. (Ezért van szüksége minden szappanhártyának drótkeretre: keret nélkül összezáródva nem létezik.)</li>
    <li><b>Számold ki az $\frac{x^2}{4}+\frac{y^2}{4}+z^2=1$ ($a=b=2,\;c=1$) kompakt ellipszoid legkisebb és legnagyobb Gauss-görbületét, és vesd össze a körülvevő gömb $1/R^2$ korlátjával.</b>
      <br><i>1. lépés (képlet):</i> egy $(a,b,c)$ féltengelyű ellipszoid Gauss-görbülete a tengelyek végpontjaiban a két főgörbület szorzata.
      <br><i>2. lépés (pólus $(0,0,1)$):</i> az $xz$- és $yz$-metszet egyaránt $(a=2,\;c=1)$ ellipszis, amelynek görbülete a kis tengely végpontjában $c/a^2=1/4.$ Így $K_{\min}=(1/4)\cdot(1/4)=\frac{1}{16}=0{,}0625.$
      <br><i>3. lépés (egyenlítő $(2,0,0)$):</i> a vízszintes kör görbülete $1/2,$ a függőleges ellipszisé a nagytengely csúcsán $a/c^2=2.$ Így $K_{\max}=\frac{1}{2}\cdot 2=1{,}00,$ amely valóban nagyobb a körülvevő $R=2$ gömb $1/R^2=0{,}25$ görbületénél.</li>
  </ol>
  <span class="folio">99</span>
</section>

<section class="pg chap" data-name="5-3 · Teljes felületek és a Hopf–Rinow-tétel">
  <p class="kicker">5-3, geodetikus teljesség</p>
  <h2>Teljes felületek és a Hopf–Rinow-tétel</h2>
  <p class="dropcap">A 4. fejezetben láttuk, hogy egy pont <i>kis környezetében</i> minden geodetikus a legrövidebb út. De mi van két tetszőlegesen távoli $p,q\in S$ ponttal? Létezik-e mindig köztük legrövidebb geodetikus?</p>
  <p>Nem feltétlenül: vegyük a lyukas síkot ($S=\mathbb R^2\setminus\{(0,0)\}$). Az $(-1,0)$ és $(1,0)$ pontok távolságának alsó határa $2,$ de az összekötő egyenes áthaladna a hiányzó origón, ezért <i>nincs</i> köztük legrövidebb görbe a felületen. A gond az, hogy a geodetikus véges idő alatt „kiesik” a felületből.</p>
  <figure class="fig">${teljessege}<figcaption>Balra: a lyukas síkon az origó felé tartó egyenes véges idő alatt megszakad (nem teljes). Jobbra: egy végtelen henger teljes, ezért bármely két pontját összeköti egy legrövidebb csavarvonal.</figcaption></figure>
  <p><b>Definíció (geodetikus teljesség):</b> egy összefüggő $S$ felület <i>teljes</i>, ha minden $p\in S$ pontból minden irányba indított $\gamma(t)$ geodetikus meghosszabbítható a teljes $t\in(-\infty,\;\infty)$ számegyenesre. Minden zárt (és minden kompakt) felület $\mathbb R^3$-ban teljes.</p>
  <p><b>A Hopf–Rinow-tétel (do Carmo 5-3, 1. tétel):</b> <i>Ha $S$ teljes, összefüggő reguláris felület, akkor bármely $p,q\in S$ pontpár összeköthető legalább egy minimális (legrövidebb) geodetikus görbével, amelynek hossza pontosan a belső $d(p,q)=\inf L(\alpha)$ távolság.</i> Ráadásul $S$ akkor és csak akkor teljes, ha a $(S,d)$ metrikus térben minden zárt és korlátos halmaz kompakt.</p>
  <span class="folio">100</span>
</section>

<section class="pg chap" data-name="5-3 · Kidolgozott feladatok">
  <p class="kicker">5-3, kidolgozott feladatok</p>
  <h2>Teljesség vizsgálata és legrövidebb út hengeren</h2>
  <ol class="steps">
    <li><b>Döntsd el, mely felületek teljesek: (a) az $x^2+y^2=1$ végtelen henger; (b) a $z=\sqrt{x^2+y^2},\;z\gt 0$ csúcs nélküli kúp; (c) a $z=x^2+y^2$ forgásparaboloid.</b>
      <br><i>(a) Henger:</i> zárt részhalmaza $\mathbb R^3$-nak, ezért teljes (minden csavarvonal korlátlanul folytatható).
      <br><i>(b) Csúcs nélküli kúp:</i> <i>nem teljes</i>, mert egy meridián alkotón lefelé haladó geodetikus véges hossz után eléri a hiányzó $(0,0,0)$ csúcsot és megszakad.
      <br><i>(c) Paraboloid:</i> az $f(x,y,z)=z-x^2-y^2=0$ egyenlet zárt megoldáshalmaza $\mathbb R^3$-ban, tehát teljes.</li>
    <li><b>Az $R=1$ sugarú teljes hengeren keresd meg a $p=(1,0,0)$ és $q=(0,1,2)$ pontok közötti legrövidebb geodetikus hosszát (Hopf–Rinow), és a másik irányból kerülő geodetikus hosszát is.</b>
      <br><i>1. lépés (kiterítés):</i> a henger izometrikus a síkkal, ahol $p$ a $(\theta,z)=(0,0)$ pont, $q$ képei pedig $(\frac{\pi}{2}+2k\pi,\;2)$ ($k\in\mathbb Z$).
      <br><i>2. lépés (legrövidebb út, $k=0$):</i> $d(p,q)=\sqrt{(\pi/2)^2+2^2}=\sqrt{2{,}467+4}\approx 2{,}543.$
      <br><i>3. lépés (hátsó kerülés, $k=-1$):</i> a $-3\pi/2$ irányból induló csavarvonal is geodetikus, hossza $L_2=\sqrt{(3\pi/2)^2+4}\approx 5{,}119.$ A minimális geodetikus tehát nem mindig egyetlen geodetikus, hanem a legrövidebb a lehetséges geodetikusok közül.</li>
  </ol>
  <span class="folio">101</span>
</section>

<section class="pg chap" data-name="5-4 · Az ívhossz első és második variációja">
  <p class="kicker">5-4, variációszámítás a felületen</p>
  <h2>Hogyan változik az ívhossz, ha megrántjuk a görbét?</h2>
  <p class="dropcap">Hogyan bizonyítjuk be pontosan, hogy egy hosszú főkörív a gömbön már <i>nem</i> a legrövidebb út? A válasz ugyanaz, mint az egyváltozós függvényeknél: kiszámítjuk az $L(t)$ ívhossz első és második deriváltját egy rögzített végpontú variáció mentén.</p>
  <figure class="fig">${variacio}<figcaption>Egy ívhossz-paraméterű $\gamma:[0,\ell]\to S$ geodetikust merőlegesen elmozdítunk a $V(s)=u(s)\,\mathbf e(s)$ vektormezővel úgy, hogy a végpontok mozdulatlanok maradjanak ($u(0)=u(\ell)=0$).</figcaption></figure>
  <p><b>1. Az első variáció ($L'(0)$):</b> legyen $h(s,t)$ a görbecsalád ($h(s,0)=\alpha(s)$) és $V(s)=\frac{\partial h}{\partial t}(s,0)$ a variációs mező. Parciális integrálással (do Carmo 5-4, 2. állítás):</p>
  <div class="formula">$$L'(0)=-\int_0^\ell\left\langle V(s),\;\frac{D\alpha'}{ds}(s)\right\rangle ds$$</div>
  <p>Ez pontosan akkor nulla minden $V$-re, ha $\frac{D\alpha'}{ds}\equiv\mathbf 0$: a geodetikusok pontosan az ívhossz <i>kritikus pontjai</i>.</p>
  <p><b>2. A második variáció ($L''(0)$):</b> ha $\gamma$ már geodetikus, és merőleges $V(s)=u(s)\,\mathbf e(s)$ mezővel variáljuk ($\mathbf e(s)$ párhuzamos egységvektor $\gamma'$-re merőlegesen, $u(0)=u(\ell)=0$), akkor a második deriváltban megjelenik a Gauss-görbület (do Carmo 5-4, 4. állítás):</p>
  <div class="formula">$$L''(0)=\int_0^\ell\Bigl((u'(s))^2-K(s)\,u(s)^2\Bigr)\,ds$$</div>
  <p>Figyeld meg a két tag versenyét: az $(u')^2\ge 0$ a görbe megnyújtását bünteti, míg a $-Ku^2$ pozitív görbületnél ($K\gt 0$) <i>rövidíti</i> az utat.</p>
  <span class="folio">102</span>
</section>

<section class="pg chap" data-name="5-4 · Bonnet tétele: pozitív görbület és átmérőkorlát">
  <p class="kicker">5-4, a görbület bezárja a teret</p>
  <h2>Bonnet tétele: miért véges minden $K \ge \delta \gt 0$ világ?</h2>
  <p class="dropcap">A 102. lap második variációs képlete egyetlen ötletes próbafüggvénnyel bizonyítja a globális geometria egyik legerősebb tételét.</p>
  <p><b>Bonnet tétele (do Carmo 5-4, 1. tétel):</b> <i>Ha egy teljes, összefüggő $S$ felület Gauss-görbülete minden pontban alulról pozitívan korlátos ($K\ge\delta=1/R^2\gt 0$), akkor $S$ kompakt, és belső átmérője legfeljebb $\pi R=\pi/\sqrt\delta.$</i></p>
  <p><b>A teljes bizonyítás négy sorban:</b> tegyük fel, hogy egy $\ell$ hosszúságú $\gamma:[0,\ell]\to S$ geodetikus hossza <i>nagyobb</i>, mint $\pi R.$ Válasszuk próbafüggvénynek az $u(s)=\sin\frac{\pi s}{\ell}$ szinuszhullámot (valóban $u(0)=u(\ell)=0$). Ekkor $u'(s)=\frac{\pi}{\ell}\cos\frac{\pi s}{\ell}.$ Helyettesítsük be $L''(0)$-ba (használva, hogy $\int_0^\ell\cos^2=\int_0^\ell\sin^2=\ell/2$ és $K\ge 1/R^2$):</p>
  <div class="formula">$$\begin{aligned}L''(0)&=\int_0^\ell\left(\frac{\pi^2}{\ell^2}\cos^2\frac{\pi s}{\ell}-K(s)\sin^2\frac{\pi s}{\ell}\right)ds\\ &\le\left(\frac{\pi^2}{\ell^2}-\frac{1}{R^2}\right)\frac{\ell}{2}\lt 0\end{aligned}$$</div>
  <figure class="fig">${bonnetAbra}<figcaption>Mivel $L''(0)\lt 0,$ minden $\pi R$-nél hosszabb geodetikus egy kis oldalsó kitérővel lerövidíthető, tehát nem lehet legrövidebb út. A Hopf–Rinow-tétel szerint így semelyik két pont távolsága sem haladhatja meg $\pi R$-t.</figcaption></figure>
  <p>Mivel $S$ teljes és korlátos (átmérő $\le\pi R$), a Hopf–Rinow-tétel második része szerint $S$ automatikusan <i>kompakt</i> is. A paraboloidon ($K\gt 0$, de $K\to 0$) nincs pozitív $\delta$ alsó korlát, ezért nyúlhat el a végtelenbe.</p>
  <span class="folio">103</span>
</section>

<section class="pg chap" data-name="5-4 · Kidolgozott feladatok">
  <p class="kicker">5-4, kidolgozott feladatok</p>
  <h2>Bonnet-korlát ellipszoidon és negatív második variáció</h2>
  <ol class="steps">
    <li><b>Az $R=1$ egységgömbön ($K\equiv 1$) vegyünk egy $\ell=1{,}2\pi$ hosszúságú főkörívet (amely túlmegy a déli póluson). Számold ki az $u(s)=\sin\frac{\pi s}{\ell}$ próbafüggvényhez tartozó $L''(0)$ második variációt.</b>
      <br><i>1. lépés (képlet):</i> állandó $K=1$ esetén a 103. lap integrálja pontos egyenlőséget ad: $L''(0)=\frac{\ell}{2}\left(\frac{\pi^2}{\ell^2}-1\right).$
      <br><i>2. lépés (behelyettesítés):</i> $\ell=1{,}2\pi$-vel $\frac{\pi^2}{\ell^2}=\frac{1}{1{,}44}\approx 0{,}6944,$ és $\frac{\ell}{2}=0{,}6\pi\approx 1{,}885.$
      <br><i>3. lépés (eredmény):</i> $L''(0)=0{,}6\pi\cdot\left(-\frac{0{,}44}{1{,}44}\right)\approx -0{,}576\lt 0.$ A negatív második derivált közvetlenül igazolja, hogy a szomszédos kitérő ívek rövidebbek.</li>
    <li><b>Alkalmazd Bonnet tételét a 99. lap $(a=2,\;b=2,\;c=1)$ ellipszoidjára: milyen felső becslést ad a belső átmérőre, és hogyan viszonyul ez a valódi egyenlítői távolsághoz?</b>
      <br><i>1. lépés (alsó korlát):</i> a 99. lapról $K_{\min}=\frac{1}{16}$ (a pólusokon), tehát választhatjuk $\delta=\frac{1}{16}$ ($R_{\text{eff}}=4$).
      <br><i>2. lépés (Bonnet-korlát):</i> az átmérő legfeljebb $\pi/\sqrt{1/16}=4\pi\approx 12{,}57.$
      <br><i>3. lépés (összevetés):</i> az egyenlítő ($r=2$ kör) két átellenes pontja közt a félkör hossza $2\pi\approx 6{,}28\le 4\pi.$ A korlát éles a gömbön, ellipszoidon pedig biztonságos felső határt ad.</li>
  </ol>
  <span class="folio">104</span>
</section>

<section class="pg chap" data-name="5-5 · Jacobi-mezők és konjugált pontok">
  <p class="kicker">5-5, szomszédos geodetikusok távolsága</p>
  <h2>A Jacobi-egyenlet ($J'' + KJ = 0$) és a konjugált pontok</h2>
  <p class="dropcap">Képzelj el két szomszédos geodetikust, amelyek ugyanabból a $p$ pontból indulnak el, nagyon kicsi $\delta\theta$ szögeltéréssel. Hogyan változik a kettőjük közötti $J(s)$ merőleges távolság az $s$ megtett út függvényében?</p>
  <p>A 102. lap második variációját integráljuk parciálisan: $L''(0)=-\int_0^\ell u\,(u''+Ku)\,ds.$ Azokat a merőleges variációs mezőket, amelyek maguk is <i>geodetikusokból álló családból</i> származnak, <i>Jacobi-mezőknek</i> nevezzük, és pontosan a következő másodrendű differenciálegyenletet teljesítik:</p>
  <div class="formula">$$J''(s)+K(s)\,J(s)=0,\qquad J(0)=0,\quad J'(0)=1$$</div>
  <figure class="fig">${jacobiAbra}<figcaption>Három világ egyetlen egyenletben: pozitív görbületnél a szomszédos geodetikusok oszcillálnak és újrametszik egymást ($s^*=\pi/$√<i>K</i>), síkon egyenesen nőnek, negatív görbületnél exponenciálisan szétfutnak.</figcaption></figure>
  <p><b>A három állandó görbületű alapmegoldás:</b></p>
  <ol class="steps">
    <li><b>$K=1/R^2\gt 0$ (gömb):</b> $J(s)=R\sin(s/R).$ Az $s^*=\pi R$ pontban $J(s^*)=0:$ a sugarak újra találkoznak, ez $p$ <i>konjugált pontja</i>. Egy geodetikus az első konjugált pontján túl soha nem maradhat legrövidebb út.</li>
    <li><b>$K=0$ (sík):</b> $J(s)=s.$ A távolság lineárisan nő, konjugált pont nincs.</li>
    <li><b>$K=-1/a^2\lt 0$ (hiperbolikus):</b> $J(s)=a\sinh(s/a)\approx\frac{a}{2}e^{s/a}.$ A szomszédos pályák <i>exponenciálisan</i> távolodnak egymástól.</li>
  </ol>
  <span class="folio">105</span>
</section>

<section class="pg chap" data-name="5-5–5-6 · Sturm-összehasonlítás és Hadamard tétele">
  <p class="kicker">5-5–5-6, negatív görbületű világok</p>
  <h2>Hadamard tétele: amikor a térkép az egész világot lefedi</h2>
  <p class="dropcap">Mi történik, ha egy felület Gauss-görbülete minden pontban nempozitív ($K(s)\le 0$)? Nézzük meg a $J''=-K J$ Jacobi-egyenletet $J(0)=0,\;J'(0)=1$ kezdeti feltétellel.</p>
  <p>Amint $s\gt 0,$ $J(s)\gt 0$ lesz, és mivel $-K(s)\ge 0,$ kapjuk, hogy $J''(s)=-K(s)J(s)\ge 0.$ Tehát $J'(s)$ soha nem csökkenhet $1$ alá ($J'(s)\ge 1$), így $J(s)\ge s\gt 0$ minden $s\gt 0$-ra. Ezzel két sorban bebizonyítottuk (do Carmo 5-5, következmény):</p>
  <div class="formula">$$\begin{aligned}&\text{Ha }K\le 0\text{ mindenütt,}\\ &\text{egyetlen geodetikuson sincs konjugált pont.}\end{aligned}$$</div>
  <p><b>Mi ennek a következménye?</b> A konjugált pontok pontosan azok a helyek, ahol az $\exp_p:T_p(S)\to S$ exponenciális leképezés differenciálja szingulárissá válik (összecsukja a szomszédos sugarakat). Ha tehát $S$ teljes és $K\le 0,$ akkor $\exp_p$ minden pontban lokális diffeomorfia (<i>fedőleképezés</i>).</p>
  <p><b>Hadamard tétele (do Carmo 5-6):</b> <i>Ha egy teljes, összefüggő, egyszerűen összefüggő (lyukmentes) $S$ felületen $K\le 0$ mindenütt, akkor minden $p\in S$ pontban $\exp_p:T_p(S)\to S$ globális diffeomorfia.</i></p>
  <p>Következmény: minden ilyen felület topológiailag azonos a síkkal ($\mathbb R^2$), bármely két pontját <i>pontosan egy</i> geodetikus köti össze, és nincs rajta zárt geodetikus. A negatív görbület „kinyitja” a teret, szemben a pozitív görbülettel, amely Bonnet tétele szerint bezárja.</p>
  <span class="folio">106</span>
</section>

<section class="pg chap" data-name="5-5–5-6 · Kidolgozott feladatok">
  <p class="kicker">5-5–5-6, kidolgozott feladatok</p>
  <h2>Konjugált pontok és exponenciális szétfutás számokkal</h2>
  <ol class="steps">
    <li><b>Hasonlítsd össze két szomszédos, $\delta\theta=0{,}01\;\text{rad}$ szögeltéréssel indított geodetikus távolságát $s=3{,}00$ megtett út után síkon ($K=0$), $K=-1$ és $K=-4$ állandó negatív görbületű felületen.</b>
      <br><i>1. lépés (sík, $K=0$):</i> $J(3)=3{,}00,$ tehát a két pálya távolsága $\delta\theta\cdot J(3)=0{,}030.$
      <br><i>2. lépés ($K=-1$):</i> $J(3)=\sinh 3\approx 10{,}02,$ így a távolság $0{,}100$ (több mint háromszorosa a síkinak).
      <br><i>3. lépés ($K=-4$):</i> itt $\sqrt{|K|}=2,$ tehát $J(3)=\frac{1}{2}\sinh(2\cdot 3)=\frac{1}{2}\sinh 6\approx 100{,}86,$ a távolság pedig $1{,}009$: mindössze $3$ egységnyi út alatt több mint $33$-szorosára nőtt a síkhoz képest.</li>
    <li><b>Miért nem ellentmondás Hadamard tételével, hogy a $K\equiv 0$ végtelen hengeren végtelen sok geodetikus köt össze két pontot (101. lap)?</b>
      <br><i>Megoldás:</i> a henger teljes és $K\equiv 0\le 0$ mindenütt, így $\exp_p:T_p(S)\to S$ valóban fedőleképezés (nincs konjugált pont). Viszont a henger <i>nem egyszerűen összefüggő</i> (a körbefutó kör nem húzható össze egy ponttá), ezért Hadamard tételének topológiai feltétele nem teljesül: $\exp_p$ végtelenszer rátekeri a síkot a hengerre.</li>
  </ol>
  <span class="folio">107</span>
</section>

<section class="pg chap" data-name="5-7 · Globális görbetételek: Fenchel és Fáry–Milnor">
  <p class="kicker">5-7, térgörbék összgörbülete</p>
  <h2>Mennyit kell kanyarodnia egy csomónak?</h2>
  <p class="dropcap">Az 5. fejezetben do Carmo visszatér egy rövid, látványos kitérővel a térgörbékhez. Egy síkbeli zárt konvex görbe összgörbülete pontosan $\oint\kappa\,ds=2\pi$ (1. fejezet). Mi igaz egy tetszőleges zárt térgörbére $\mathbb R^3$-ban?</p>
  <p><b>Fenchel tétele (do Carmo 5-7):</b> <i>Minden zárt, reguláris térgörbe összgörbülete legalább $2\pi$: $\oint_C\kappa(s)\,ds\ge 2\pi,$ és egyenlőség pontosan akkor áll fenn, ha a görbe egy síkbeli konvex görbe.</i> (A görbe egységérintője $\mathbf t(s)$ egy zárt görbét ír le az $S^2$ egységgömbön, amelynek hossza pont $\oint\kappa\,ds,$ és mivel $\oint\mathbf t\,ds=\mathbf 0,$ nem fér el egyetlen nyílt félgömbben sem, tehát hossza legalább egy főköré, azaz $2\pi$.)</p>
  <figure class="fig">${csomoAbra}<figcaption>Egy közönséges hurok összgörbülete legalább $2\pi$; egy csomózott térgörbéé (mint a lóherecsomóé, amelynél $\oint\kappa\,ds\approx 5{,}67\pi$) mindig szigorúan több $4\pi$-nél.</figcaption></figure>
  <p><b>Fáry–Milnor-tétel (do Carmo 5-7):</b> <i>Ha egy egyszerű zárt térgörbe csomózott (nem alakítható át önmetszés nélkül körré), akkor összgörbülete legalább $4\pi$: $\oint_C\kappa(s)\,ds\ge 4\pi.$</i> A tétel megfordítva csomómentességi teszt: ha egy zárt hurok összgörbülete $4\pi$-nél kisebb, biztosan kicsomózható.</p>
  <span class="folio">108</span>
</section>

<section class="pg chap" data-name="5-8, 5-10–5-11 · Sík felületek, absztrakt metrika és Hilbert tétele">
  <p class="kicker">5-8–5-11, a 3D tér korlátai</p>
  <h2>Absztrakt felületek, a Poincaré-körlap és Hilbert tétele</h2>
  <p class="dropcap">Három záró eredmény mutatja meg, hol ér véget a háromdimenziós tér ($\mathbb R^3$) és hol kezdődik a modern <i>Riemann-geometria</i>.</p>
  <p><b>1. Teljes sík felületek (5-8):</b> ha egy teljes reguláris $S\subset\mathbb R^3$ felületen $K\equiv 0$ mindenütt, akkor $S$ csak egy <i>henger</i> (vagy speciálisan egy sík) lehet. A kúp csúcsa nem teljes, a többi kiteríthető felület pedig perembe ütközik.</p>
  <p><b>2. Absztrakt felületek (5-10):</b> a 4. fejezetben láttuk, hogy a belső geometria ($K,$ geodetikusok, Gauss–Bonnet) egyáltalán nem igényli az $\mathbb R^3$ teret: elég egy síkbeli tartomány és egy $(E,F,G)$ metrika. Például a nyílt egységkörlapon ($u^2+v^2\lt 1$) definiált <i>Poincaré-metrika</i>:</p>
  <div class="formula">$$ds^2=\frac{4\,(du^2+dv^2)}{(1-u^2-v^2)^2}$$</div>
  <figure class="fig">${poincareAbra}<figcaption>A Poincaré-körlapon minden pontban $K\equiv -1,$ a távolság $d(0,r)=\ln\frac{1+r}{1-r}\to\infty$ a perem felé: teljes, egyszerűen összefüggő hiperbolikus sík.</figcaption></figure>
  <p><b>3. Hilbert tétele (5-11):</b> <i>Nem létezik olyan teljes reguláris felület $\mathbb R^3$-ban, amelynek Gauss-görbülete állandóan negatív ($K\equiv -1$).</i> A 58. lap pszeudoszférája tehát nem véletlenül szakadt meg éles peremben: a teljes hiperbolikus sík absztrakt Riemann-felületként létezik, de nem ágyazható be simán a 3D térbe.</p>
  <span class="folio">109</span>
</section>

<section class="pg chap" data-name="5-10 · Kidolgozott feladatok">
  <p class="kicker">5-10, kidolgozott feladatok</p>
  <h2>A Poincaré-körlap távolsága és belső görbülete</h2>
  <ol class="steps">
    <li><b>Számold ki a Poincaré-körlapon ($ds^2=\frac{4(du^2+dv^2)}{(1-r^2)^2}$) az origótól az $r=0{,}5$ és az $r=0{,}9$ sugárig vezető geodetikus szakasz pontos hosszát, és igazold a teljességet.</b>
      <br><i>1. lépés (ívelem sugárirányban, $v=0,\;u=t$):</i> $ds=\frac{2}{1-t^2}\,dt=\left(\frac{1}{1-t}+\frac{1}{1+t}\right)dt.$
      <br><i>2. lépés (integrál):</i> $d(0,r)=\int_0^r\left(\frac{1}{1-t}+\frac{1}{1+t}\right)dt=\ln\frac{1+r}{1-r}.$
      <br><i>3. lépés (számértékek és teljesség):</i> $r=0{,}5$-nél $d=\ln 3\approx 1{,}099;$ $r=0{,}9$-nél $d=\ln 19\approx 2{,}944.$ Ahogy $r\to 1^-,$ $d(0,r)\to\infty:$ a körlap pereme végtelen távolságban van, így egyetlen geodetikus sem érheti el véges idő alatt (teljes felület).</li>
    <li><b>Igazold a 76. lap belső képletével, hogy a Poincaré-körlap Gauss-görbülete mindenütt $K\equiv -1.$</b>
      <br><i>1. lépés (izoterm képlet):</i> ha $E=G=\lambda^2$ és $F=0,$ a 76. lap képlete $K=-\frac{1}{2\lambda^2}\Delta(\ln\lambda^2)=-\frac{1}{\lambda^2}\Delta(\ln\lambda)$ alakra egyszerűsödik.
      <br><i>2. lépés (Laplace-operátor):</i> itt $\lambda=\frac{2}{1-r^2},$ $\ln\lambda=\ln 2-\ln(1-r^2).$ Polárkoordinátákban $\Delta f=f_{rr}+\frac{1}{r}f_r.$ Deriválva $(-\ln(1-r^2))'=\frac{2r}{1-r^2},$ így $\Delta(\ln\lambda)=\frac{2(1+r^2)}{(1-r^2)^2}+\frac{2}{1-r^2}=\frac{4}{(1-r^2)^2}=\lambda^2.$
      <br><i>3. lépés:</i> $K=-\frac{1}{\lambda^2}\cdot\lambda^2=-1$ minden pontban.</li>
  </ol>
  <span class="folio">110</span>
</section>

<section class="pg chap" data-name="Átjáró és kitérő · Görbület, káosz és gravitációs lencse">
  <p class="kicker">Fizikai kitérő, átjáró az V. kötethez</p>
  <h2>Görbület és káosz: egyetlen előjel választja el őket</h2>
  <p class="dropcap">A 105. lap Jacobi-egyenlete ($J''+KJ=0$) közvetlen hidat ver a differenciálgeometria és a káoszelmélet (V. kötet, Strogatz) között. Egyetlen előjel ($K\gt 0$ vagy $K\lt 0$) teljesen ellentétes dinamikát hoz létre.</p>
  <figure class="fig">${fizika5}<figcaption>Balra: pozitív görbületnél a szomszédos fénysugarak és geodetikusok összefutnak (gravitációs lencse). Jobbra: negatív görbületnél a legkisebb eltérés is exponenciálisan felnő (geodetikus káosz).</figcaption></figure>
  <p><b>1. Geodetikus káosz ($K\lt 0$):</b> egy negatív görbületű kompakt felületen (például kétlyukú hiperbolikus fánkon, ahol minden pontban $K\equiv -1$) a szomszédos geodetikusok távolsága $e^{\sqrt{|K|}s}$ ütemben nő. A <i>Ljapunov-kitevő</i> pontosan $\lambda=\sqrt{|K|}$: a kezdeti irány legapróbb bizonytalansága pillanatok alatt elteríti a pályát az egész felületen. A „tiszta egyenes futás” is lehet teljesen kaotikus, ha a tér negatívan görbült.</p>
  <p><b>2. Gravitációs lencse ($K\gt 0$):</b> az általános relativitáselméletben a csillagok és galaxishalmazok tömege pozitív irányba görbíti a környező téridőt. Egy távoli kvazárból érkező párhuzamos fénysugarak a Jacobi-egyenlet (geodetikus deviáció) szerint befelé hajlanak és fókuszálódnak: ezért látunk az égen kettős képeket és Einstein-gyűrűket.</p>
  <span class="folio">111</span>
</section>

<section class="pg chap" data-name="5. fejezet · Összekötő feladat">
  <p class="kicker">5. fejezet, összekötő feladat</p>
  <h2>A három állandó görbületű világ négy szemmel</h2>
  <p class="dropcap">Hasonlítsuk össze a differenciálgeometria három alapmodelljét (az $R=1$ gömböt $K=+1$-gyel, az euklideszi síkot $K=0$-val és a Poincaré-féle hiperbolikus síkot $K=-1$-gyel) az 5. fejezet négy globális tételével.</p>
  <ol class="steps">
    <li><b>Teljesség és beágyazhatóság $\mathbb R^3$-ba (100., 109. lap).</b> Mindhárom teljes felület (minden geodetikus korlátlanul folytatható). A gömb és a sík simán elhelyezhető $\mathbb R^3$-ban, de a teljes $K\equiv -1$ sík <i>Hilbert tétele</i> miatt nem: csak absztrakt metrikaként létezik.</li>
    <li><b>Átmérő és kompaktság (103. lap).</b> A gömbön $K\ge 1\gt 0,$ így Bonnet tétele pontosan $\pi$ átmérőt és kompaktságot ad. A sík és a hiperbolikus sík végtelen kiterjedésű (nem kompakt).</li>
    <li><b>Jacobi-mező és konjugált pontok (105. lap).</b> Gömbön $J(s)=\sin s,$ az antipodális $s^*=\pi$ pont konjugált; síkon $J(s)=s;$ hiperbolikus síkon $J(s)=\sinh s,$ konjugált pont sehol sincs.</li>
    <li><b>Geodetikusok egyértelműsége (106. lap).</b> Gömbön az északi és déli pólust végtelen sok főkör köti össze. A sík és a hiperbolikus sík teljes, egyszerűen összefüggő és $K\le 0,$ így <i>Hadamard tétele</i> szerint bármely két pontot pontosan egy geodetikus köt össze.</li>
  </ol>
  <span class="folio">112</span>
</section>

<section class="pg chap" data-name="5. fejezet · Összegzés">
  <p class="kicker">5. fejezet, összegzés</p>
  <h2>A globális geometria eszköztára</h2>
  <p class="dropcap">Az 5. fejezetben bezárult a kötet nagy íve: a helyi deriváltakból ($\alpha',\;\mathbf x_u,\;dN_p$) eljutottunk az egész felület méretét, merevségét és topológiáját uraló tételekig.</p>
  <table class="mtab">
    <thead><tr><th>Tétel</th><th>Feltétel</th><th>Globális következmény</th></tr></thead>
    <tbody>
      <tr><td>Liebmann</td><td>Kompakt, $K=\text{áll.}$</td><td>A felület csak gömb lehet</td></tr>
      <tr><td>Hopf–Rinow</td><td>Teljes, összefüggő</td><td>Minden $p,q$ közt van min. geodetikus</td></tr>
      <tr><td>Bonnet</td><td>Teljes, $K\ge\delta\gt 0$</td><td>Kompakt, átmérő $\le\pi/\sqrt\delta$</td></tr>
      <tr><td>Jacobi</td><td>$J''+KJ=0$</td><td>$K\gt 0$ fókuszál, $K\lt 0$ szétfut</td></tr>
      <tr><td>Hadamard</td><td>Teljes, egysz. ö., $K\le 0$</td><td>$\exp_p:T_p(S)\to S$ globális diffeom.</td></tr>
      <tr><td>Fáry–Milnor</td><td>Csomózott térgörbe</td><td>Összgörbület $\oint\kappa\,ds\ge 4\pi$</td></tr>
      <tr><td>Hilbert</td><td>Teljes $K\equiv -1$</td><td>Nem ágyazható simán $\mathbb R^3$-ba</td></tr>
    </tbody>
  </table>
  <p><b>A kötet íve:</b> az 1. fejezetben görbék görbületét és csavarodását, a 2.-ban reguláris felületeket és az első alapformát ($E,F,G$), a 3.-ban a Gauss-leképezést és a második alapformát ($K,H$), a 4.-ben a belső geometriát és a Gauss–Bonnet-tételt, az 5.-ben pedig a görbület globális törvényeit jártuk végig. A felület valóban mindent tud a saját alakjáról.</p>
  <span class="folio">113</span>
</section>

<section class="pg chap" data-name="5. fejezet · Feladatbank">
  <p class="kicker">5. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Bonnet-átmérő.</b> Egy teljes felület minden pontjában $K\ge 0{,}25.$ Mit állíthatsz a kompaktságáról és a legnagyobb lehetséges belső átmérőjéről?
      <br><i>Ellenőrzés:</i> kompakt, átmérője legfeljebb $\pi/\sqrt{0{,}25}=2\pi\approx 6{,}28.$</li>
    <li><b>Konjugált pontok.</b> Egy állandó $K=+4$ görbületű felületen milyen távolságban jelenik meg az első konjugált pont?
      <br><i>Ellenőrzés:</i> $s^*=\pi/\sqrt 4=\pi/2\approx 1{,}57.$</li>
    <li><b>Hiperbolikus szétfutás.</b> Mekkora a geodetikus áramlás Ljapunov-kitevője egy állandó $K=-9$ görbületű felületen, és vannak-e rajta konjugált pontok?
      <br><i>Ellenőrzés:</i> $\lambda=\sqrt 9=3;$ mivel $K\lt 0,$ egyáltalán nincs konjugált pont.</li>
    <li><b>Tórusz és Hadamard tétele.</b> Létezhet-e olyan metrika a tóruszon ($g=1$), amelyen mindenütt $K\lt 0$?
      <br><i>Ellenőrzés:</i> nem, a 4. fejezet Gauss–Bonnet-tétele szerint $\iint_{T^2} K\,dA=2\pi\cdot 0=0,$ így nem lehet mindenütt szigorúan negatív.</li>
    <li><b>Csomómentesség tesztje.</b> Egy zárt térgörbe minden pontjában $\kappa\le 1,$ és a hossza $L=10.$ Lehet-e ez a görbe csomózott?
      <br><i>Ellenőrzés:</i> nem, mert $\oint\kappa\,ds\le 10\lt 4\pi\approx 12{,}57,$ így a Fáry–Milnor-tétel miatt csomómentes.</li>
  </ol>
  <span class="folio">114</span>
</section>

<section class="pg chap" data-name="Kötetzárás · Visszapillantás">
  <p class="kicker">IV. kötet, záró összegzés</p>
  <h2>Öt fejezet egyetlen gondolatban</h2>
  <p class="dropcap">Ha visszatekintesz a 3. laptól a 114. lapig megtett útra, az egész klasszikus differenciálgeometria egyetlen fokozatosan mélyülő kérdéssorrá áll össze:</p>
  <ol class="steps">
    <li><b>1. fejezet (Görbék):</b> hogyan mérjük meg egy vonal kanyarodását ($\kappa$) és térbeli csavarodását ($\tau$)? Egyetlen mozgó ortonormált keret (Frenet) elég.</li>
    <li><b>2. fejezet (Reguláris felületek):</b> hogyan mérünk hosszat, szöget és felszínt egy hajló felület térképén? Három függvény ($E,F,G$, az első alapforma) mindent megad.</li>
    <li><b>3. fejezet (Gauss-leképezés):</b> hogyan mérjük meg a felület hajlását a térben? Az $\mathbf N$ normálvektor $dN_p$ szimmetrikus differenciálmátrixa adja a főgörbületeket ($k_1,k_2$), a $K$ Gauss- és a $H$ középgörbületet.</li>
    <li><b>4. fejezet (Belső geometria):</b> mi látszik a görbületből a külső 3D tér nélkül? A <i>Theorema Egregium</i> szerint $K$ teljesen belső; a párhuzamos eltolás holonómiája és a <i>Gauss–Bonnet-tétel</i> ($\iint K\,dA=2\pi\chi$) közvetlenül méri.</li>
    <li><b>5. fejezet (Globális geometria):</b> mire kényszeríti a $K$ előjele az egész felületet? A $J''+KJ=0$ egyenlet pozitív görbületnél bezárja a teret (Bonnet, Liebmann), negatív görbületnél végtelenre nyitja és kaotikussá teszi (Hadamard, Hilbert).</li>
  </ol>
  <p>Innen egyenes út vezet a Riemann-sokaságokhoz és a modern fizika téridő-geometriájához.</p>
  <span class="folio">115</span>
</section>

<section class="pg chap" data-name="5. fejezet · Záró ellenőrző kérdések">
  <p class="kicker">IV. kötet, önellenőrzés</p>
  <h2>Tudod-e fejből a négy kulcsválaszt?</h2>
  <p class="dropcap">Mielőtt kipróbálnád az utolsó labort, teszteld, hogy a kötet öt központi gondolata összeállt-e egyetlen tiszta képpé.</p>
  <ol class="steps">
    <li><b>Miért nem lehet egyetlen térképpel (torzítás és szakadás nélkül) lefedni a gömböt, és miért nem létezik izometrikus földtérkép?</b>
      <br><i>Válasz:</i> topológiailag a gömb kompakt (sztereografikus vetítéssel legalább 2 térkép kell), metrikusan pedig $K_{\text{gömb}}=1/R^2\ne 0=K_{\text{sík}},$ és Gauss <i>Theorema Egregiuma</i> szerint minden izometria megőrzi $K$-t.</li>
    <li><b>Mi a különbség $H\equiv 0$ és $K\equiv 0$ között?</b>
      <br><i>Válasz:</i> $H=0$ ($k_1=-k_2$, minimálfelület, szappanhártya, mindig $K\le 0$); $K=0$ (legalább egy főgörbület nulla, kiteríthető henger/kúp). Egyidejűleg csak síkon teljesülnek.</li>
    <li><b>Honnan tudja egy hangya, hogy gömbön vagy pszeudoszférán él?</b>
      <br><i>Válasz:</i> megméri egy geodetikus háromszög szögeit ($\alpha+\beta+\gamma\gt 180^\circ$ gömbön, $\lt 180^\circ$ nyergen), vagy egy nyilat párhuzamosan körbehordoz és leolvassa $\Delta\varphi=\iint K\,dA$-t.</li>
    <li><b>Mikor szűnik meg egy geodetikus legrövidebb út lenni?</b>
      <br><i>Válasz:</i> legkésőbb az első konjugált pontjánál ($J(s^*)=0$), pozitív görbület esetén legkésőbb $s^*=\pi/\sqrt\delta$ távolságban (Bonnet).</li>
  </ol>
  <span class="folio">116</span>
</section>

<section class="pg chap" data-name="5. fejezet · Záró jegyzet a forrásról">
  <p class="kicker">Forrás és továbbvezető olvasmányok</p>
  <h2>Hová érdemes továbbmenni do Carmo után?</h2>
  <p class="dropcap">Ez a kötet Manfredo P. do Carmo <i>Differential Geometry of Curves and Surfaces</i> című klasszikus tankönyvének öt fejezetét járta végig, az alapdefinícióktól a globális tételekig.</p>
  <ol class="steps">
    <li><b>Riemann-geometria (több dimenzió):</b> do Carmo következő kötete (<i>Riemannian Geometry</i>) ugyanezt a felépítést (metrika, Levi-Civita kovariáns derivált, geodetikusok, Jacobi-mezők, Hopf–Rinow, Hadamard) általánosítja $n$ dimenzióra, ahol a $K$ szám helyét a <i>Riemann-görbületi tenzor</i> veszi át.</li>
    <li><b>Kapcsolat a sorozat többi kötetével:</b>
      <br>• <b>II. A tér nyelve (Strang):</b> a 3. fejezet önadjungált $dN_p$ hajlásmátrixa és a spektráltétel.
      <br>• <b>V. A káosz rendje (Strogatz):</b> a 3. fejezet vektormezőinek integrálgörbéi és az 5. fejezet $J''+KJ=0$ egyenletének negatív görbületű káosza.</li>
    <li><b>A záró kísérlet (119–120. lap):</b> a laborban közvetlenül tekerheted a $K$ Gauss-görbületet $-1{,}5$-től $+1{,}5$-ig, és élőben láthatod, hogyan születik meg a konjugált fókuszpont, illetve hogyan válik exponenciálissá a geodetikus nyaláb szétfutása.</li>
  </ol>
  <span class="folio">117</span>
</section>

<section class="pg chap" data-name="5. fejezet · Képletgyűjtemény a teljes kötethez">
  <p class="kicker">IV. kötet, egyoldalas képlettár</p>
  <h2>A hajló tér nyolc legfontosabb egyenlete</h2>
  <p class="dropcap">Az alábbi nyolc képlet foglalja össze mind az öt fejezet matematikai magját a térgörbéktől a globális differenciálgeometriáig.</p>
  <table class="mtab">
    <thead><tr><th>Fej.</th><th>Képlet</th><th>Név</th></tr></thead>
    <tbody>
      <tr><td>1.</td><td>$\mathbf t'=\kappa\mathbf n,\;\mathbf b'=-\tau\mathbf n$</td><td>Frenet–Serret</td></tr>
      <tr><td>1.</td><td>$L^2\ge 4\pi A$</td><td>Izoperimetrikus</td></tr>
      <tr><td>2.</td><td>$E(u')^2+2Fu'v'$ $+G(v')^2$</td><td>Első alapforma</td></tr>
      <tr><td>2.</td><td>$A=\iint\sqrt{EG-F^2}$ $du\,dv$</td><td>Felszínintegrál</td></tr>
      <tr><td>3.</td><td>$K=\frac{eg-f^2}{EG-F^2},$ $H=\frac{k_1+k_2}{2}$</td><td>Gauss és közép</td></tr>
      <tr><td>4.</td><td>$K=K(E,F,G)$</td><td>Theorema Egregium</td></tr>
      <tr><td>4.</td><td>$\iint_S K\,dA=2\pi\,\chi(S)$</td><td>Gauss–Bonnet</td></tr>
      <tr><td>5.</td><td>$J''+KJ=0,\;d\le\pi/\sqrt\delta$</td><td>Jacobi és Bonnet</td></tr>
    </tbody>
  </table>
  <span class="folio">118</span>
</section>

<section class="pg chap" data-name="Kísérlet · Geodetikusok és görbület (útmutató)">
  <p class="kicker">5. fejezet, interaktív kísérlet</p>
  <h2>Lásd élőben a Jacobi-egyenlet két arcát</h2>
  <p class="dropcap">A szemközti laborban a $J''(s)+K\,J(s)=0$ Jacobi-egyenletet és a $p$ pontból induló hét szomszédos geodetikus sorsát követheted nyomon. Balra magát a $J(s)$ függvényt látod (az arany szaggatott egyenes a síkbeli $J(s)=s$ referencia), jobbra pedig a geodetikus nyalábot az $s$ távolságban haladó arany hullámfronttal.</p>
  <ol class="steps">
    <li><b>Gömb ($K=+1{,}00$):</b> nyomd meg az <i>Indít</i> gombot, és figyeld meg, ahogy a hét vörös sugár befelé hajlik, majd pontosan $s^*=\pi\approx 3{,}14$-nél egyetlen konjugált fókuszpontban metszi egymást. Ezen túl a nyaláb átfordul: a geodetikus már nem legrövidebb út.</li>
    <li><b>Bonnet-korlát próbája:</b> növeld a $K$ csúszkát $+1{,}50$-ig, majd csökkentsd $+0{,}40$-ig. Nézd meg, hogyan tolódik el a konjugált pont ($s^*=\pi/\sqrt K$): erősebb pozitív görbület kisebb átmérőjű világba zárja a sugarakat.</li>
    <li><b>Sík ($K=0{,}00$):</b> válts középre: a $J(s)$ görbe pontosan ráesik az arany $J(s)=s$ egyenesre, a sugarak egyenesen, lineárisan nyílnak szét.</li>
    <li><b>Hiperbolikus ($K=-1{,}00$):</b> válts negatív görbületre: a konjugált pont végtelenbe tűnik, a cián nyaláb pedig exponenciálisan szétfut, a kezdeti apró szögeltérés gyorsan nagy távolsággá nő.</li>
  </ol>
  <span class="folio">119</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Geodetikusok és görbület">
  <div class="demo-head"><h3>Geodetikusok és görbület</h3><span>Jacobi-egyenlet és konjugált pont</span></div>
  <div class="demo" data-demo="docarmo-e">
    <div class="dcv"><canvas aria-label="Balra a Jacobi-mező J(s) grafikonja, jobbra a p pontból induló geodetikus nyaláb fókuszálása vagy exponenciális szétfutása"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Görbületi világ kiválasztása">
        <button class="chip on" type="button" data-mode="pos">Gömb (K &gt; 0)</button>
        <button class="chip" type="button" data-mode="flat">Sík (K = 0)</button>
        <button class="chip" type="button" data-mode="neg">Hiperbolikus (K &lt; 0)</button>
        <button class="chip" type="button" data-anim>Indít</button>
      </div>
      <div class="rowc"><label for="dc5-k">görbület K</label><input id="dc5-k" type="range" data-k="k" min="-1.50" max="1.50" step="0.05" value="1.00"><span class="val" data-v="k">1,00</span></div>
      <div class="rowc"><label for="dc5-s">úthossz s</label><input id="dc5-s" type="range" data-k="s" min="0.10" max="4.20" step="0.05" value="2.40"><span class="val" data-v="s">2,40</span></div>
      <div class="readout"><span>K: <b data-kv>—</b></span><span>J(s): <b data-jv>—</b></span><span>konjugált s*: <b data-cs>—</b></span><span>jelleg: <b data-beh>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Vörös/cián a hét szomszédos geodetikus, arany az aktuális hullámfront és a konjugált fókuszpont ($s^*=\pi/\sqrt K$).</p>
  <span class="folio">120</span>
</section>
`,5);
}
