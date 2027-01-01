'use strict';
/* IV. kötet (do Carmo), 3. fejezet: A Gauss-leképezés geometriája (47–70. lap) */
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

/* 47. lap: Gauss-leképezés N: S -> S^2 (három felület normálisainak képe az egységgömbön) */
const nyito3=(()=>{
 /* bal: sík -> egyetlen pont */
 const b1=fc(22,18,'SÍK (dN = 0)')
  +`<polygon points="24,104 94,104 122,74 52,74" style="fill:rgba(133,96,34,.10);stroke:#856022;stroke-width:1.4"/>`
  +nyil(52,92,52,50,V,1.8)+nyil(84,92,84,50,V,1.8)+nyil(68,82,68,40,V,1.8)
  +ft(74,136,'N állandó → 1 pont','middle');
 /* közép: henger -> egyenlítői kör */
 const b2=fc(166,18,'HENGER (K = 0)')
  +`<ellipse cx="234" cy="48" rx="34" ry="9" style="fill:none;stroke:#241c14;stroke-width:1.4"/>`
  +`<path d="M200 48V108A34 9 0 0 0 268 108V48" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
  +nyil(200,78,172,78,V,1.8)+nyil(268,78,296,78,V,1.8)+nyil(234,86,234,114,V,1.8)
  +ft(234,136,'N kört ír le S²-n','middle');
 /* jobb: gömb -> egész S^2 */
 const b3=fc(330,18,'GÖMB (K = 1/R²)')
  +`<circle cx="388" cy="80" r="34" style="fill:rgba(140,29,29,.09);stroke:#241c14;stroke-width:1.4"/>`
  +nyil(388,46,388,24,V,1.8)+nyil(422,80,444,80,V,1.8)+nyil(354,80,332,80,V,1.8)+nyil(412,56,428,40,V,1.8)
  +ft(388,136,'N lefedi egész S²-t','middle');
 return svg(468,148,b1+b2+b3);
})();

/* 49. lap: Meusnier-tétel: normálmetszet (k_n) vs ferde metszet (kappa, szög theta) */
const meusnier=(()=>{
 const cx=128,cy=88,R=46;
 return svg(468,148,
  `${fc(22,18,'NORMÁLMETSZET ÉS FERDE METSZET')}${fc(256,18,'FŐNORMÁLIS VETÍTÉSE')}`
 +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.5"/>`
 +`<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="14" style="fill:none;stroke:#8c1d1d;stroke-width:2.0"/>`
 +`<ellipse cx="${cx}" cy="${cy-18}" rx="${(R*.92).toFixed(1)}" ry="11" style="fill:rgba(133,96,34,.10);stroke:#a87420;stroke-width:1.7;stroke-dasharray:4 3"/>`
 +pont(cx+R*.92,cy-18,3.6,V)+fl(cx+R*.92+8,cy-14,'p')
 +ft(128,142,'közös érintő, különböző dőlés','middle')
 /* jobb: N és n közti theta szög */
 +vonal('M272 114H438',K,1.1)+ft(442,108,'érintősík Tₚ(S)','end')
 +nyil(340,114,340,36,V,2.1)+fl(348,44,'N')
 +nyil(340,114,394,54,A,2.1)+fl(398,50,'n (főnormális)')
 +vonal('M394 54H340',K,1.0,SZ)
 +fl(364,74,'θ')
 +fl(354,134,'kₙ = κ · cos θ','middle'));
})();

/* 50. lap: Euler-képlet: k_n(theta) = k1 cos^2 + k2 sin^2 (k1=3, k2=-1) */
const eulerAbra=(()=>{
 const X=d=>46+(d/180)*396,Y=k=>98-k*20;
 const kn=d=>3*(Math.cos(d*Math.PI/180)**2)-(Math.sin(d*Math.PI/180)**2);
 return svg(468,148,
  `${fc(22,16,'EULER-KÉPLET: kₙ(θ) = k₁ cos²θ + k₂ sin²θ  (k₁ = 3, k₂ = −1)')}`
 +teng(38,450,98,136,28,46)
 +gorbe(d=>[X(d),Y(kn(d))],0,180,90,V,2.3)
 +pont(X(0),Y(3),3.6,A)+fl(X(0)+10,Y(3)-2,'k₁ = 3')
 +pont(X(90),Y(-1),3.6,K)+fl(X(90),Y(-1)+16,'k₂ = −1 (90°)','middle')
 +pont(X(60),Y(0),3.8,V)+fl(X(60)+8,Y(0)-6,'60° (kₙ=0)')
 +pont(X(120),Y(0),3.8,V)+fl(X(120)+8,Y(0)-6,'120°')
 +ft(452,92,'θ','end')+ft(X(180),114,'180°','middle'));
})();

/* 52. lap: Ponttípusok (elliptikus K>0, hiperbolikus K<0, parabolikus K=0) */
const pontTipus=(()=>{
 /* 1. Elliptikus csésze */
 const b1=fc(24,18,'ELLIPTIKUS (K > 0)')
  +gorbe(t=>[84+t*44,64+34*t*t],-1,1,40,V,2.1)
  +gorbe(t=>[84+t*44,82+20*t*t],-1,1,40,A,1.7)
  +pont(84,64,3.5,V)+ft(84,136,'k₁, k₂ azonos előjelű','middle');
 /* 2. Hiperbolikus nyereg */
 const b2=fc(170,18,'HIPERBOLIKUS (K < 0)')
  +gorbe(t=>[234+t*48,80-32*t*t],-1,1,40,V,2.1)
  +gorbe(t=>[234+t*48,80+32*t*t],-1,1,40,A,2.1)
  +pont(234,80,3.8,V)+ft(234,136,'k₁ > 0, k₂ < 0 (nyereg)','middle');
 /* 3. Parabolikus henger */
 const b3=fc(326,18,'PARABOLIKUS (K = 0)')
  +gorbe(t=>[388+t*44,68+32*t*t],-1,1,40,V,2.1)
  +vonal('M344 68H432',A,2.0)
  +pont(388,68,3.6,V)+ft(388,136,'egyik főgörbület nulla','middle');
 return svg(468,148,b1+b2+b3);
})();

/* 53. lap: Dupin-indikátrix három esete: ellipszis, két hiperbola + aszimptoták, párhuzamosok */
const dupinAbra=(()=>{
 /* 1. Ellipszis */
 const b1=fc(26,16,'K > 0: ELLIPSZIS')
  +vonal('M36 82H132M84 36V128',K,.8)
  +`<ellipse cx="84" cy="82" rx="38" ry="22" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:2"/>`
  +ft(84,142,'k₁x² + k₂y² = 1','middle');
 /* 2. Két hiperbola + aszimptoták */
 const b2=fc(166,16,'K < 0: KÉT HIPERBOLA')
  +vonal('M186 82H282M234 36V128',K,.8)
  +vonal('M194 42L274 122M194 122L274 42',K,1.1,SZ)
  +gorbe(t=>[234+15*Math.cosh(t),82-15*Math.sinh(t)],-1.4,1.4,30,V,1.9)
  +gorbe(t=>[234-15*Math.cosh(t),82-15*Math.sinh(t)],-1.4,1.4,30,V,1.9)
  +gorbe(t=>[234+15*Math.sinh(t),82-15*Math.cosh(t)],-1.4,1.4,30,A,1.9)
  +gorbe(t=>[234+15*Math.sinh(t),82+15*Math.cosh(t)],-1.4,1.4,30,A,1.9)
  +ft(234,142,'szaggatott: aszimptotikus','middle');
 /* 3. Párhuzamosok */
 const b3=fc(320,16,'K = 0: PÁRHUZAMOSOK')
  +vonal('M340 82H436M388 36V128',K,.8)
  +vonal('M364 40V124M412 40V124',V,2.1)
  +ft(388,142,'k₁x² = 1 (k₂ = 0)','middle');
 return svg(468,148,b1+b2+b3);
})();

/* 54. lap: A Gauss-görbület területi értelmezése: Area(N(V)) / Area(V) -> |K| */
const gaussTerulet=(()=>{
 return svg(468,146,
  `${fc(24,16,'FELÜLET S (KIS V TARTOMÁNY)')}${fc(264,16,'EGYSÉGGÖMB S² (N(V) KÉP)')}`
 +gorbe(t=>[42+t*132,96-30*Math.sin(Math.PI*t)],0,1,40,K,1.6)
 +`<ellipse cx="108" cy="76" rx="28" ry="15" style="fill:rgba(133,96,34,.22);stroke:#856022;stroke-width:1.6"/>`
 +fl(108,80,'V','middle')+ft(108,128,'terület: A(V)','middle')
 +nyil(176,78,260,78,V,1.9)+fl(218,70,'N (Gauss)','middle')
 +`<circle cx="352" cy="78" r="46" style="fill:rgba(36,28,20,.05);stroke:#241c14;stroke-width:1.4"/>`
 +`<ellipse cx="352" cy="62" rx="20" ry="11" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.6"/>`
 +fl(352,66,'N(V)','middle')+ft(352,136,'A(N(V)) ≈ |K| · A(V)','middle'));
})();

/* 58. lap: Tórusz K(u) = cos u / (3 + cos u) grafikon és három görbületi öv */
const toruszK=(()=>{
 /* bal: metszet 3 övvel */
 const cx=112,cy=80;
 const b1=fc(22,16,'TÓRUSZ HÁROM ÖVE (R=3, r=1)')
  +`<circle cx="${cx+36}" cy="${cy}" r="28" style="fill:none;stroke:#241c14;stroke-width:1.6"/>`
  +`<circle cx="${cx-36}" cy="${cy}" r="28" style="fill:none;stroke:#241c14;stroke-width:1.6"/>`
  +vonal(`M${cx} 30V130`,K,.9,SZ)
  +pont(cx+64,cy,4,V)+fl(cx+70,cy+4,'K=+1/4')
  +pont(cx+36,cy-28,4,A)+fl(cx+36,cy-34,'K=0','middle')
  +pont(cx+8,cy,4,K)+vonal(`M${cx+8} ${cy}L${cx} ${cy+42}`,K,.9,SZ)+fl(cx,cy+54,'K=−1/2','middle');
 /* jobb: K(u) u in [0, 2pi] */
 const X=u=>262+(u/T)*180,Y=k=>76-k*70;
 const b2=fc(256,16,'K(u) = cos u / (3 + cos u)')
  +teng(256,448,76,132,30,262)
  +gorbe(u=>[X(u),Y(Math.cos(u)/(3+Math.cos(u)))],0,T,90,V,2.2)
  +pont(X(0),Y(.25),3.5,V)+pont(X(Math.PI/2),Y(0),3.5,A)+pont(X(Math.PI),Y(-.5),3.5,K)
  +ft(X(Math.PI),130,'u = π (belső)','middle')+ft(446,88,'u','end');
 return svg(468,148,b1+b2);
})();

/* 58. lap / pszeudoszféra vagy 59. lap: Pszeudoszféra profilja (traktrix) */
const pszeudoAbra=(()=>{
 const cx=126,cy=124;
 const tr=t=>[Math.sin(t),Math.cos(t)+Math.log(Math.tan(t/2))];
 const b1=fc(24,16,'PSZEUDOSZFÉRA (K = −1/a²)')
  +vonal(`M${cx} 26V132`,K,.9,SZ)
  +gorbe(t=>{const q=tr(t);return[cx+q[0]*56,cy+q[1]*34]},.16,Math.PI/2,60,V,2.1)
  +gorbe(t=>{const q=tr(t);return[cx-q[0]*56,cy+q[1]*34]},.16,Math.PI/2,60,V,2.1)
  +`<ellipse cx="${cx}" cy="${cy}" rx="56" ry="11" style="fill:rgba(140,29,29,.10);stroke:#8c1d1d;stroke-width:1.4"/>`
  +ft(cx,144,'állandó negatív görbület','middle');
 /* jobb: traktrix érintőszakasza állandó a hosszúságú */
 const t0=0.85,q0=tr(t0),px=316+q0[0]*72,py=122+q0[1]*40;
 /* érintő találkozása a z-tengellyel: (0, z0 - r0 * dz/dr) ahol dz/dr = -cos t / sin t ... egyszerűen (0, q0[1] - cos t0) */
 const zy=122+(q0[1]-Math.cos(t0))*40;
 const b2=fc(256,16,'TRAKTRIX PROFILGÖRBE')
  +vonal('M316 26V132',K,1.2)+ft(308,34,'z','end')
  +gorbe(t=>{const q=tr(t);return[316+q[0]*72,122+q[1]*40]},.18,Math.PI/2,60,V,2.1)
  +vonal(`M${px.toFixed(1)} ${py.toFixed(1)}L316 ${zy.toFixed(1)}`,A,2.0)
  +pont(px,py,3.6,V)+pont(316,zy,3.4,A)+fl((px+316)/2+8,(py+zy)/2-4,'állandó a')
  +ft(366,144,'érintőszakasz hossza = a','middle');
 return svg(468,150,b1+b2);
})();

/* 61. lap: Vonalas felületek: egyköpenyű hiperboloid (K<0) vs kúp (K=0, kiteríthető) */
const vonalasAbra=(()=>{
 /* bal: egyköpenyű hiperboloid két egyenesserege */
 let h1='';
 for(let i=0;i<14;i++){
  const th=T*i/14;
  const p1=[122+38*Math.cos(th)-38*Math.sin(th)*.75,82+36*.75+10*Math.sin(th)];
  const p2=[122+38*Math.cos(th)+38*Math.sin(th)*.75,82-36*.75+10*Math.sin(th)];
  h1+=vonal(`M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`,V,1.1);
 }
 const b1=fc(22,16,'EGYKÖPENYŰ HIPERBOLOID (K < 0)')+h1
  +`<ellipse cx="122" cy="82" rx="38" ry="10" style="fill:none;stroke:#a87420;stroke-width:1.6"/>`
  +ft(122,140,'két egyenessereg, de K < 0','middle');
 /* jobb: kiteríthető kúp (K=0) */
 let k1='';
 for(let i=-4;i<=4;i++){k1+=vonal(`M352 38L${352+i*15} 120`,A,1.1)}
 const b2=fc(264,16,'KITERÍTHETŐ KÚP (K = 0)')+k1
  +`<ellipse cx="352" cy="120" rx="60" ry="11" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
  +pont(352,38,3.6,V)+ft(352,142,'N állandó minden alkotón','middle');
 return svg(468,148,b1+b2);
})();

/* 62. lap: Minimálfelületek: katenoid (k1 = -k2, H = 0) és normálvariáció x + t h N */
const minimalAbra=(()=>{
 /* bal: katenoid két gyűrű közt */
 const cx=116,cy=80;
 const b1=fc(24,16,'KATENOID (H = 0, K < 0)')
  +gorbe(u=>[cx+24*Math.cosh(u),cy-u*34],-1.15,1.15,40,V,2.1)
  +gorbe(u=>[cx-24*Math.cosh(u),cy-u*34],-1.15,1.15,40,V,2.1)
  +`<ellipse cx="${cx}" cy="${cy-39}" rx="${(24*Math.cosh(1.15)).toFixed(1)}" ry="9" style="fill:rgba(133,96,34,.10);stroke:#241c14;stroke-width:1.3"/>`
  +`<ellipse cx="${cx}" cy="${cy+39}" rx="${(24*Math.cosh(1.15)).toFixed(1)}" ry="9" style="fill:rgba(133,96,34,.10);stroke:#241c14;stroke-width:1.3"/>`
  +`<ellipse cx="${cx}" cy="${cy}" rx="24" ry="6" style="fill:none;stroke:#a87420;stroke-width:1.5;stroke-dasharray:3 3"/>`
  +ft(cx,140,'szappanhártya: k₁ + k₂ = 0','middle');
 /* jobb: normálvariáció x^t = x + t h N */
 const b2=fc(256,16,'FELSZÍN VARIÁCIÓJA: x + t·h·N')
  +gorbe(t=>[266+t*174,104-28*Math.sin(Math.PI*t)],0,1,40,K,1.7)
  +gorbe(t=>[266+t*174,104-54*Math.sin(Math.PI*t)],0,1,40,V,2.1,SZ)
  +nyil(312,84,312,64,A,1.7)+nyil(353,76,353,50,A,1.9)+nyil(394,84,394,64,A,1.7)
  +fl(360,41,'t·h·N')+ft(353,134,'A′(0) = −2∬ h·H dA = 0','middle');
 return svg(468,148,b1+b2);
})();

/* 65. lap: Mérnöki kitérő: héjszerkezetek (kupola K>0 vs nyeregtető K<0 vs szappanbuborék) */
const hejAbra=(()=>{
 const b1=fc(26,18,'KUPOLA (K > 0)')
  +gorbe(t=>[84+t*52,110-58*Math.sqrt(Math.max(0,1-t*t))],-1,1,60,V,2.2)
  +vonal('M32 110H136',K,1.2)
  +ft(84,136,'nyomóerők a héjban','middle');
 const b2=fc(176,18,'NYEREGTETŐ (K < 0)')
  +gorbe(t=>[234+t*48,88-30*t*t],-1,1,40,V,2.1)
  +gorbe(t=>[234+t*48,88+26*t*t],-1,1,40,A,2.1)
  +ft(234,136,'két irányban merevített','middle');
 const b3=fc(328,18,'BUBORÉK (Δp = 4γ/R)')
  +`<circle cx="388" cy="78" r="36" style="fill:rgba(140,29,29,.10);stroke:#8c1d1d;stroke-width:2"/>`
  +nyil(388,78,414,56,A,1.8)+fl(396,62,'R')
  +ft(388,136,'állandó H = 1/R','middle');
 return svg(468,148,b1+b2+b3);
})();

KV.lapok('docarmo',String.raw`
<section class="pg chap" data-name="3. fejezet · A Gauss-leképezés geometriája">
  <p class="kicker">3. fejezet, a Gauss-leképezés</p>
  <h2>Hogyan mérjük meg, merre és mennyire hajlik a lap?</h2>
  <p class="dropcap">A 2. fejezet végén egy meglepő ténnyel találkoztunk: egy síklapnak és egy hengernek <i>pontosan ugyanaz</i> az első alapformája ($E,F,G$ állandó). Aki tehát csak belső távolságokat mér a lapon, meg sem tudja különböztetni az egyenes papírlapot a feltekert hengertől. Mégis nyilvánvaló, hogy a henger görbül a térben.</p>
  <figure class="fig">${nyito3}<figcaption>A Gauss-leképezés minden $p\in S$ ponthoz hozzárendeli az egységnormál-vektorát az $S^2$ egységgömbön. Minél gyorsabban fordul el $\mathbf N,$ annál erősebben hajlik a felület.</figcaption></figure>
  <p>Gauss ötlete egyszerű és kimerítő: figyeljük meg, milyen gyorsan fordul el az $\mathbf N(p)$ egységnormál-vektor, ahogy elmozdulunk a felületen. Sík lapon $\mathbf N$ egy helyben áll; hengeren egy kör mentén elfordul, de az alkotók mentén mozdulatlan; gömbön minden irányban egyformán billen el.</p>
  <p>Ebben a fejezetben ezt az elfordulást egyetlen $2\times 2$-es szimmetrikus operátorba ($dN_p$, a <i>hajlás mátrixába</i>) sűrítjük, amelyből sajátértékként megszületnek a főgörbületek ($k_1,k_2$), a Gauss-görbület ($K$) és a középgörbület ($H$).</p>
  <span class="folio">47</span>
</section>

<section class="pg chap" data-name="3-2 · A Gauss-leképezés és önadjungáltsága">
  <p class="kicker">3-2, a hajlás operátora</p>
  <h2>Miért szimmetrikus leképezés a $dN_p$ differenciál?</h2>
  <p class="dropcap">Legyen $S\subset\mathbb R^3$ irányított reguláris felület, $\mathbf N:S\to S^2$ pedig az egységnormál-mezője (a <i>Gauss-leképezés</i>). Egy $p\in S$ pontban a $dN_p:T_p(S)\to T_{N(p)}(S^2)$ differenciál azt méri, mennyit változik $\mathbf N,$ ha $v\in T_p(S)$ irányba indulunk el.</p>
  <p><b>Miért hat $dN_p$ önmagára ($T_p(S)\to T_p(S)$)?</b> Mert az egységgömb $N(p)$ pontbeli érintősíkja pontosan a $N(p)$-re merőleges sík, amely párhuzamos $T_p(S)$-sel. Ha $\alpha(t)$ felületi görbe ($\alpha(0)=p,\;\alpha'(0)=v$), akkor $\mathbf N(\alpha(t))\cdot\mathbf N(\alpha(t))\equiv 1,$ deriválva $dN_p(v)\perp \mathbf N(p),$ tehát $dN_p(v)\in T_p(S).$</p>
  <p><b>A kulcstétel (do Carmo 3-2, 1. állítás):</b> $dN_p:T_p(S)\to T_p(S)$ <i>önadjungált</i> (szimmetrikus) lineáris operátor, azaz minden $v,w\in T_p(S)$ vektorra:</p>
  <div class="formula">$$\langle dN_p(v),\;w\rangle=\langle v,\;dN_p(w)\rangle$$</div>
  <p><b>Lépésenkénti bizonyítás.</b> Elég az $\{\mathbf x_u,\mathbf x_v\}$ bázisvektorokra belátni. Mivel $\mathbf N$ minden pontban merőleges a felületre, $\langle\mathbf N,\mathbf x_u\rangle\equiv 0$ és $\langle\mathbf N,\mathbf x_v\rangle\equiv 0.$ Deriváljuk az elsőt $v$ szerint, a másodikat $u$ szerint:</p>
  <div class="formula">$$\begin{aligned}\langle\mathbf N_v,\mathbf x_u\rangle+\langle\mathbf N,\mathbf x_{uv}\rangle&=0\implies \langle\mathbf N_v,\mathbf x_u\rangle=-\langle\mathbf N,\mathbf x_{uv}\rangle\\ \langle\mathbf N_u,\mathbf x_v\rangle+\langle\mathbf N,\mathbf x_{vu}\rangle&=0\implies \langle\mathbf N_u,\mathbf x_v\rangle=-\langle\mathbf N,\mathbf x_{vu}\rangle\end{aligned}$$</div>
  <p>Mivel a sima függvények vegyes parciális deriváltjai felcserélhetők ($\mathbf x_{uv}=\mathbf x_{vu}$), a két jobb oldal pontosan egyenlő, tehát $\langle dN_p(\mathbf x_u),\mathbf x_v\rangle=\langle\mathbf x_u,dN_p(\mathbf x_v)\rangle.$ A II. kötet spektráltétele miatt minden szimmetrikus operátornak két merőleges valós sajátvektora van.</p>
  <span class="folio">48</span>
</section>

<section class="pg chap" data-name="3-2 · Második alapforma és Meusnier tétele">
  <p class="kicker">3-2, normálgörbület</p>
  <h2>A második alapforma és Meusnier tétele</h2>
  <p class="dropcap">Az önadjungált $dN_p$ operátorhoz tartozik egy kvadratikus alak a $T_p(S)$ érintősíkon, a <i>második alapforma</i> (a mínuszjel azért kerül elé, hogy a normálvektor felé hajló görbe görbülete pozitív legyen):</p>
  <div class="formula">$$II_p(v)=-\langle dN_p(v),\;v\rangle$$</div>
  <p><b>Mi a geometriai jelentése?</b> Vegyünk egy ívhossz szerint paraméterezett $\alpha(s)$ felületi görbét ($\alpha(0)=p,\;\alpha'(0)=v,\;\|v\|=1$). Az 1. fejezetből tudjuk, hogy $\alpha''(0)=\kappa\,\mathbf n,$ ahol $\kappa$ a térgörbe görbülete és $\mathbf n$ a főnormálisa. Ha $\alpha'(s)$ mindig merőleges $\mathbf N(\alpha(s))$-re, akkor $\langle\mathbf N(\alpha(s)),\alpha'(s)\rangle\equiv 0.$ Deriváljuk $s=0$-ban:</p>
  <div class="formula">$$\begin{aligned}\langle dN_p(v),\,v\rangle+\langle\mathbf N(p),\,\alpha''(0)\rangle&=0\\ \implies II_p(v)=\langle\mathbf N(p),\,\kappa\mathbf n\rangle&=\kappa\cos\theta=k_n\end{aligned}$$</div>
  <figure class="fig">${meusnier}<figcaption>A $k_n=\kappa\cos\theta$ mennyiség a <i>normálgörbület</i>: a görbe gyorsulásvektorának $\mathbf N$-re eső vetülete. Egyedül a $v$ érintővektortól függ.</figcaption></figure>
  <p><b>Meusnier tétele.</b> A levezetés jobb oldalán álló $II_p(v)$ <i>csak a $v$ iránytól függ</i>, a görbe alakjától nem. Ezért minden olyan felületi görbének, amely $p$-ben ugyanazzal a $v$ érintővel halad át, pontosan ugyanaz a normálgörbülete ($k_n=\kappa\cos\theta$). Ha egy ferde síkkal ($\theta$ dőlésszögűvel) metsszük el a felületet, a metszetgörbe valódi görbülete $\kappa=k_n/\cos\theta$ (sugara $r=R_n\cos\theta$).</p>
  <span class="folio">49</span>
</section>

<section class="pg chap" data-name="3-2 · Főgörbületek, Euler- és Rodrigues-képlet">
  <p class="kicker">3-2, sajátértékek és főirányok</p>
  <h2>Főgörbületek, Euler-képlet és görbületi vonalak</h2>
  <p class="dropcap">Mivel a $-dN_p$ operátor önadjungált a kétdimenziós $T_p(S)$ síkon, a spektráltétel garantál egy ortonormált $\{\mathbf e_1,\mathbf e_2\}$ sajátbázist és két valós sajátértéket ($k_1\ge k_2$):</p>
  <div class="formula">$$dN_p(\mathbf e_1)=-k_1\,\mathbf e_1,\qquad dN_p(\mathbf e_2)=-k_2\,\mathbf e_2$$</div>
  <p>A $k_1$ és $k_2$ számok a <i>főgörbületek</i> (a legnagyobb és a legkisebb normálgörbület $p$-ben), az $\mathbf e_1,\mathbf e_2$ vektorok pedig a két merőleges <i>főirány</i>.</p>
  <p><b>Euler képlete (lépésről lépésre).</b> Vegyünk egy tetszőleges $v\in T_p(S)$ egységvektort, amely $\theta$ szöget zár be $\mathbf e_1$-gyel: $v=\cos\theta\,\mathbf e_1+\sin\theta\,\mathbf e_2.$ Helyettesítsük be $II_p(v)=-\langle dN_p(v),v\rangle$-be, kihasználva hogy $\langle\mathbf e_1,\mathbf e_2\rangle=0$:</p>
  <div class="formula">$$\begin{aligned}k_n(\theta)&=-\langle -k_1\cos\theta\,\mathbf e_1-k_2\sin\theta\,\mathbf e_2,\;\cos\theta\,\mathbf e_1+\sin\theta\,\mathbf e_2\rangle\\ &=k_1\cos^2\theta+k_2\sin^2\theta\end{aligned}$$</div>
  <figure class="fig">${eulerAbra}<figcaption>Az összes lehetséges irány normálgörbülete a $k_1$ és $k_2$ szélsőértékek között hullámzik; $k_1=3,\;k_2=-1$ esetén $\theta=60^\circ$-nál és $120^\circ$-nál áthalad nullán.</figcaption></figure>
  <p><b>Olinde Rodrigues tétele.</b> Egy felületi görbét <i>görbületi vonalnak</i> hívunk, ha minden pontjában érintője főirány. Mivel a főirány pontosan sajátvektor, egy reguláris $\alpha(t)$ görbe akkor és csak akkor görbületi vonal, ha létezik $\lambda(t)$ függvény, amelyre $\frac{d}{dt}\mathbf N(\alpha(t))=\lambda(t)\,\alpha'(t)$ (ahol $\lambda(t)=-k(t)$).</p>
  <span class="folio">50</span>
</section>

<section class="pg chap" data-name="3-2 · Kidolgozott feladatok">
  <p class="kicker">3-2, kidolgozott feladatok</p>
  <h2>Gömb, henger, Meusnier és Euler számokkal</h2>
  <ol class="steps">
    <li><b>Határozd meg egy $R$ sugarú gömb és egy $R$ sugarú henger $dN_p$ operátorát, főgörbületeit és főirányait.</b>
      <br><i>A) Gömb (kifelé mutató $\mathbf N(p)=p/R$):</i> bármely $\alpha(t)$ gömbgörbén $\mathbf N(\alpha(t))=\alpha(t)/R.$ Deriválva $dN_p(v)=\frac{1}{R}v$ minden $v\in T_p(S)$-re. Így $-dN_p=-\frac{1}{R}I,$ tehát $k_1=k_2=-1/R$ (befelé mutató normálissal $+1/R$), és minden irány főirány.
      <br><i>B) Henger ($x^2+y^2=R^2$, befelé mutató normális):</i> egy $v_1$ vízszintes körirányban $\mathbf N$ az 1. fejezet szerint $1/R$ sebességgel fordul ($k_1=1/R$), míg a $v_2=(0,0,1)$ függőleges alkotó mentén $\mathbf N$ állandó, így $dN_p(v_2)=\mathbf 0\implies k_2=0.$</li>
    <li><b>Egy $R=2$ sugarú gömböt elmetszünk egy olyan síkkal, amely $60^\circ$-os szöget zár be a pontbeli normálissal; mekkora a metszetgörbe görbülete? Egy másik felület pontjában $k_1=3,\;k_2=-1;$ számold ki $k_n(30^\circ)$-t és a nulla normálgörbületű irányokat.</b>
      <br><i>1. rész (Meusnier):</i> a gömb normálgörbülete $k_n=1/R=0{,}50.$ Mivel $k_n=\kappa\cos 60^\circ,$ kapjuk $\kappa=\frac{0{,}50}{0{,}50}=1{,}00$ (a metszetkör sugara $r=R\cos 60^\circ=1{,}00$).
      <br><i>2. rész (Euler):</i> $k_n(30^\circ)=3\cos^2 30^\circ-1\sin^2 30^\circ=3\cdot\frac{3}{4}-\frac{1}{4}=2{,}00.$
      <br><i>3. rész ($k_n=0$):</i> $3\cos^2\theta-\sin^2\theta=0\implies \tan^2\theta=3\implies \theta=\pm 60^\circ.$</li>
  </ol>
  <span class="folio">51</span>
</section>

<section class="pg chap" data-name="3-2 · Gauss- és középgörbület, ponttípusok">
  <p class="kicker">3-2, invariánsok és alakok</p>
  <h2>Gauss-görbület ($K$), középgörbület ($H$) és ponttípusok</h2>
  <p class="dropcap">Egy $2\times 2$-es lineáris operátornak két olyan száma van, amely egyáltalán nem függ a bázis választásától: a determinánsa és a nyoma. A $-dN_p$ hajlásmátrixnál ez a két szám a differenciálgeometria két legfontosabb mennyisége:</p>
  <div class="formula">$$K=\det(dN_p)=k_1\,k_2,\qquad H=-\frac{1}{2}\operatorname{tr}(dN_p)=\frac{k_1+k_2}{2}$$</div>
  <p>A $K$ a <i>Gauss-görbület</i>, a $H$ a <i>középgörbület</i>. Figyeld meg az előjelek viselkedését, ha megfordítjuk a normálvektort ($\mathbf N\mapsto -\mathbf N$): $k_1$ és $k_2$ is előjelet vált, ezért $H$ előjelet vált, de $K=(-k_1)(-k_2)=k_1k_2$ <i>teljesen független az irányítástól</i>.</p>
  <figure class="fig">${pontTipus}<figcaption>A $K=k_1k_2$ előjele azonnal elárulja a felület helyi alakját: $K\gt 0$-nál tálka (az érintősík egyik oldalán marad), $K\lt 0$-nál nyereg (átmetszi az érintősíkot), $K=0$-nál hengerszerű.</figcaption></figure>
  <p><b>A pontok négy típusa:</b> (1) <i>elliptikus</i> ($K\gt 0$); (2) <i>hiperbolikus</i> ($K\lt 0$); (3) <i>parabolikus</i> ($K=0,$ de $dN_p\ne 0,$ például henger); (4) <i>síkpont</i> ($dN_p=0,$ például a majomnyereg origója).</p>
  <p><b>Umbilikus (köldök-) pontok.</b> Ha $k_1=k_2,$ minden irányban ugyanaz a normálgörbület. Do Carmo 3-2, 4. állítása bizonyítja: ha egy összefüggő felület <i>minden</i> pontja umbilikus, akkor a felület egy sík vagy egy gömb része.</p>
  <span class="folio">52</span>
</section>

<section class="pg chap" data-name="3-2 · Aszimptotikus irányok és a Dupin-indikátrix">
  <p class="kicker">3-2, a másodrendű közelítés rajza</p>
  <h2>Aszimptotikus irányok és a Dupin-indikátrix</h2>
  <p class="dropcap">Hogyan néz ki egy felület a $p$ pont mikroszkopikus közelében? Helyezzük az origót $p$-be, az $x$- és $y$-tengelyt az $\mathbf e_1,\mathbf e_2$ főirányokba, a $z$-tengelyt pedig $\mathbf N$ irányába. Ekkor a felület $z=h(x,y)$ Taylor-sorának második rendű tagja pontosan a második alapforma:</p>
  <div class="formula">$$z(x,y)=\frac{1}{2}\bigl(k_1 x^2+k_2 y^2\bigr)+O\bigl((x^2+y^2)^{3/2}\bigr)$$</div>
  <p>Ha ezt a közelítő felületet elmetsszük két nagyon közeli, az érintősíkkal párhuzamos síkkal ($z=\pm\varepsilon$), az átméretezett metszetgörbe a <i>Dupin-indikátrix</i>:</p>
  <div class="formula">$$k_1 x^2+k_2 y^2=\pm 1$$</div>
  <figure class="fig">${dupinAbra}<figcaption>Elliptikus pontban ($K\gt 0$) a metszet ellipszis, hiperbolikus pontban ($K\lt 0$) két konjugált hiperbola, parabolikus pontban ($K=0$) két párhuzamos egyenes.</figcaption></figure>
  <p><b>Aszimptotikus irányok.</b> Olyan $v\ne\mathbf 0$ érintőirány, amelyben a normálgörbület nulla: $II_p(v)=k_1x^2+k_2y^2=0.$ Elliptikus pontban ($k_1,k_2$ azonos előjelű) ilyen nem létezik; hiperbolikus pontban pontosan két aszimptotikus irány van (a hiperbolák aszimptotái, ahol a felület átvágja a saját érintősíkját: $z=0$).</p>
  <span class="folio">53</span>
</section>

<section class="pg chap" data-name="3-2–3-3 · A Gauss-görbület területi értelmezése">
  <p class="kicker">3-3, miért éppen a szorzat?</p>
  <h2>A Gauss-görbület mint a normálkép területaránya</h2>
  <p class="dropcap">Miért a $K=k_1k_2$ szorzat a geometria legmélyebb mennyisége, és miért nem mondjuk $k_1^2+k_2^2$? Gauss eredeti definíciója választ ad erre egyetlen képpel.</p>
  <figure class="fig">${gaussTerulet}<figcaption>A Gauss-leképezés egy $p$ körüli kis $V$ foltot az egységgömb $N(V)$ tartományába visz át. A két terület arányának határértéke pontosan $|K(p)|$.</figcaption></figure>
  <p><b>A levezetés két sorban (do Carmo 3-3, 2. állítás).</b> Az $\mathbf x_u$ és $\mathbf x_v$ vektorok kifeszítette kis paralelogramma területe $A=\|\mathbf x_u\times\mathbf x_v\|.$ A Gauss-leképezés ezt a paralelogrammát a $dN_p(\mathbf x_u)$ és $dN_p(\mathbf x_v)$ vektorok paralelogrammájába viszi át. De bármely kétdimenziós lineáris leképezés a területeket pontosan a determinánsa abszolút értékével szorozza meg:</p>
  <div class="formula">$$dN_p(\mathbf x_u)\times dN_p(\mathbf x_v)=\det(dN_p)\,(\mathbf x_u\times\mathbf x_v)=K\,(\mathbf x_u\times\mathbf x_v)$$</div>
  <p>Integrálva egy $p$ körüli zsugorodó $V$ tartományra:</p>
  <div class="formula">$$|K(p)|=\lim_{V\to p}\frac{\text{Terület}\bigl(N(V)\bigr)}{\text{Terület}(V)}$$</div>
  <p>A $K$ előjele azt is megmondja, hogy $N$ megőrzi-e a körüljárási irányt ($K\gt 0$) vagy megfordítja ($K\lt 0$, nyereg). Hengeren $N(V)$ egy egydimenziós körívbe lapul össze, amelynek területe nulla: ezért $K=0.$</p>
  <span class="folio">54</span>
</section>

<section class="pg chap" data-name="3-2 · Kidolgozott feladatok">
  <p class="kicker">3-2, kidolgozott feladatok</p>
  <h2>Nyereg aszimptotái és a paraboloid indikátrixa</h2>
  <ol class="steps">
    <li><b>Határozd meg a $z=x^2-y^2$ hiperbolikus paraboloid főgörbületeit, $K$-ját, $H$-ját és aszimptotikus irányait az origóban ($p=(0,0,0)$).</b>
      <br><i>1. lépés (összehasonlítás a Taylor-sorral):</i> az origóban az érintősík a $z=0$ sík ($\mathbf N=(0,0,1)$), és $z=\frac{1}{2}(2x^2-2y^2).$ Innen azonnal leolvasható a két főgörbület: $k_1=2$ (az $x$-tengely mentén felfelé hajlik) és $k_2=-2$ (az $y$-tengely mentén lefelé hajlik).
      <br><i>2. lépés ($K$ és $H$):</i> $K=k_1k_2=-4\lt 0$ (hiperbolikus pont), $H=\frac{2+(-2)}{2}=0.$
      <br><i>3. lépés (aszimptotikus irányok):</i> $2x^2-2y^2=0\implies y=\pm x$ ($\pm 45^\circ$). Valóban, a $z=x^2-y^2$ felületbe pontosan beleillenek az $y=x,\;z=0$ és $y=-x,\;z=0$ egyenesek.</li>
    <li><b>Írd fel a $z=x^2+2y^2$ elliptikus paraboloid főgörbületeit és Dupin-indikátrixát az origóban.</b>
      <br><i>1. lépés (főgörbületek):</i> $z=\frac{1}{2}(2x^2+4y^2),$ tehát $k_2=2$ ($x$-irány), $k_1=4$ ($y$-irány).
      <br><i>2. lépés ($K$ és $H$):</i> $K=2\cdot 4=8\gt 0$ (elliptikus pont), $H=\frac{2+4}{2}=3.$
      <br><i>3. lépés (Dupin-indikátrix):</i> $2x^2+4y^2=1\iff \frac{x^2}{(1/\sqrt 2)^2}+\frac{y^2}{(1/2)^2}=1.$ A hosszabb féltengely ($0{,}707$) a kisebb görbületű $x$-irányba, a rövidebb ($0{,}500$) a meredekebb $y$-irányba esik.</li>
  </ol>
  <span class="folio">55</span>
</section>

<section class="pg chap" data-name="3-3 · Helyi koordináták és Weingarten-egyenletek">
  <p class="kicker">3-3, számolható képletek</p>
  <h2>A második alapforma együtthatói ($e, f, g$) és Weingarten mátrixa</h2>
  <p class="dropcap">A gyakorlatban egy felületet $\mathbf x(u,v)$ paraméterezéssel kapunk meg, nem pedig előre ismert főirányokkal. Hogyan számoljuk ki $K$-t, $H$-t és $k_1,k_2$-t közvetlenül $\mathbf x(u,v)$ deriváltjaiból?</p>
  <p>A 48. lap azonosságait használva ($-\langle\mathbf N_u,\mathbf x_u\rangle=\langle\mathbf N,\mathbf x_{uu}\rangle$ stb.) bevezetjük a <i>második alapforma három együtthatóját</i>:</p>
  <div class="formula">$$e=\langle\mathbf N,\mathbf x_{uu}\rangle,\qquad f=\langle\mathbf N,\mathbf x_{uv}\rangle,\qquad g=\langle\mathbf N,\mathbf x_{vv}\rangle$$</div>
  <p>Ekkor bármely $w=u'\mathbf x_u+v'\mathbf x_v$ vektorra $II_p(w)=e(u')^2+2f\,u'v'+g(v')^2.$ Hogy megkapjuk a $dN_p$ mátrixát az $\{\mathbf x_u,\mathbf x_v\}$ bázisban (<i>Weingarten-egyenletek</i>), írjuk fel $\mathbf N_u=a_{11}\mathbf x_u+a_{21}\mathbf x_v$ és $\mathbf N_v=a_{12}\mathbf x_u+a_{22}\mathbf x_v$ alakban, majd szorozzuk be mindkettőt skalárisan $\mathbf x_u$-val és $\mathbf x_v$-vel:</p>
  <div class="formula">$$\begin{aligned}-\begin{pmatrix}e & f\\ f & g\end{pmatrix}&=\begin{pmatrix}E & F\\ F & G\end{pmatrix}\begin{pmatrix}a_{11} & a_{12}\\ a_{21} & a_{22}\end{pmatrix}\\ \implies -[dN_p]&=\begin{pmatrix}E & F\\ F & G\end{pmatrix}^{-1}\begin{pmatrix}e & f\\ f & g\end{pmatrix}\end{aligned}$$</div>
  <p><b>A két legfontosabb számolási képlet</b> (a mátrixszorzat determinánsából és nyomából, egyetlen soros algebrával):</p>
  <div class="formula">$$K=\frac{eg-f^2}{EG-F^2},\qquad H=\frac{1}{2}\,\frac{eG-2fF+gE}{EG-F^2}$$</div>
  <p>Ha a koordinátaháló derékszögű és főirányú ($F=0$ és $f=0$), a képletek még tovább egyszerűsödnek: a két főgörbület közvetlenül $k_1=e/E$ és $k_2=g/G.$</p>
  <span class="folio">56</span>
</section>

<section class="pg chap" data-name="3-3 · Grafikonfelület és forgásfelület görbülete">
  <p class="kicker">3-3, kész receptek</p>
  <h2>Görbület függvénygrafikonon és forgásfelületen</h2>
  <p class="dropcap">Alkalmazzuk a 56. lap képleteit a két leggyakoribb felülettípusra, hogy ne kelljen minden alkalommal elölről levezetni őket.</p>
  <p><b>1. Függvénygrafikon: $z=h(x,y).$</b> Itt $\mathbf x_x=(1,0,h_x),$ $\mathbf x_y=(0,1,h_y),$ tehát $E=1+h_x^2,$ $F=h_xh_y,$ $G=1+h_y^2,$ és $EG-F^2=1+h_x^2+h_y^2.$ A normális $\mathbf N=\frac{(-h_x,-h_y,1)}{\sqrt{1+h_x^2+h_y^2}},$ a második deriváltak pedig $\mathbf x_{xx}=(0,0,h_{xx}),$ $\mathbf x_{xy}=(0,0,h_{xy}),$ $\mathbf x_{yy}=(0,0,h_{yy}).$ Skalárszorzatukkal $e=\frac{h_{xx}}{\sqrt{1+h_x^2+h_y^2}}$ (és hasonlóan $f,g$), így:</p>
  <div class="formula">$$\begin{aligned}K&=\frac{h_{xx}h_{yy}-h_{xy}^2}{(1+h_x^2+h_y^2)^2}\\ H&=\frac{(1+h_y^2)h_{xx}-2h_xh_yh_{xy}+(1+h_x^2)h_{yy}}{2\,(1+h_x^2+h_y^2)^{3/2}}\end{aligned}$$</div>
  <p><b>Példa:</b> a $z=x^2-y^2$ nyergen $h_{xx}=2,\;h_{yy}=-2,\;h_{xy}=0.$ A $(1,1,0)$ pontban $h_x=2,\;h_y=-2,$ tehát $1+h_x^2+h_y^2=9,$ innen $K=\frac{-4}{81}\approx -0{,}0494$ és $H=\frac{5\cdot 2+5\cdot(-2)}{54}=0.$</p>
  <p><b>2. Forgásfelület</b> ívhossz szerint paraméterezett profilgörbével ($\mathbf x(s,v)=(r(s)\cos v,\;r(s)\sin v,\;z(s)),$ $(r')^2+(z')^2=1$): ekkor $E=1,\;F=0,\;G=r^2,$ a meridián és a szélességi kör főirány ($f=0$), a Gauss-görbület pedig feltűnően tömör:</p>
  <div class="formula">$$K=-\frac{r''(s)}{r(s)}$$</div>
  <p>Csak a profilgörbe sugárfüggvényének második deriváltja dönti el a Gauss-görbületet.</p>
  <span class="folio">57</span>
</section>

<section class="pg chap" data-name="3-3 · A tórusz és a pszeudoszféra">
  <p class="kicker">3-3, két klasszikus felület</p>
  <h2>A tórusz három világa és a pszeudoszféra</h2>
  <p class="dropcap">Két felületet érdemes fejből ismerni: a tórusz egyetlen alakzaton belül bemutatja mindhárom görbületi típust, a pszeudoszféra pedig a gömb tökéletes negatív görbületű párja.</p>
  <figure class="fig">${toruszK}<figcaption>Az $R=3,\;r=1$ tóruszon $K(u)=\frac{\cos u}{3+\cos u}$: a külső egyenlítőn elliptikus ($+1/4$), a két tetőkörön parabolikus ($0$), a belső lyuknál hiperbolikus ($-1/2$).</figcaption></figure>
  <p><b>A pszeudoszféra ($K\equiv -1/a^2$).</b> A 57. lap képletéből ($K=-r''/r$) keressünk állandó $K=-1/a^2$ görbületű forgásfelületet. Az $r''-\frac{1}{a^2}r=0$ egyenlet megoldása $r(s)=a\,e^{-s/a}.$ A profilgörbe a <i>traktrix</i> (az a görbe, amelynek az érintőszakasza a forgástengelyig állandó $a$ hosszúságú): $r(t)=a\sin t,\;z(t)=a\bigl(\cos t+\ln\tan\frac{t}{2}\bigr).$</p>
  <figure class="fig">${pszeudoAbra}<figcaption>A traktrix megforgatásával kapott pszeudoszféra minden sima pontjában pontosan $K=-1/a^2$ (a $t=\pi/2$ peremkörön éles perem keletkezik).</figcaption></figure>
  <p>A pszeudoszféra a hiperbolikus (Bolyai–Lobacsevszkij) sík helyi modellje a térben, ahogy a gömb a szférikus geometriáé.</p>
  <span class="folio">58</span>
</section>

<section class="pg chap" data-name="3-3 · Kidolgozott feladatok">
  <p class="kicker">3-3, kidolgozott feladatok</p>
  <h2>A tórusz és a forgásfelület görbületének levezetése</h2>
  <ol class="steps">
    <li><b>Számold ki az $R=3,\;r=1$ tórusz $\mathbf x(u,v)=((3+\cos u)\cos v,$ $(3+\cos u)\sin v,$ $\sin u)$ második alapformáját, majd a $K$ és $H$ görbületeit az $u=0,$ $u=\pi/2$ és $u=\pi$ pontokban.</b>
      <br><i>1. lépés (első alapforma és normális):</i> a 42. lapról $E=1,\;F=0,\;G=(3+\cos u)^2.$ A befelé mutató egységnormális $\mathbf N=\frac{\mathbf x_u\times\mathbf x_v}{\|\mathbf x_u\times\mathbf x_v\|}$ $=(-\cos u\cos v,$ $-\cos u\sin v,$ $-\sin u).$
      <br><i>2. lépés (második deriváltak és $e,f,g$):</i>
      $\mathbf x_{uu}=(-\cos u\cos v,$ $-\cos u\sin v,$ $-\sin u),$ így $e=\langle\mathbf N,\mathbf x_{uu}\rangle=1;$
      $\mathbf x_{uv}=(\sin u\sin v,$ $-\sin u\cos v,$ $0),$ így $f=0;$
      $\mathbf x_{vv}=(-(3+\cos u)\cos v,$ $-(3+\cos u)\sin v,$ $0),$ így $g=(3+\cos u)\cos u.$
      <br><i>3. lépés ($k_1,k_2,K,H$):</i> mivel $F=f=0,$ a két főgörbület $k_1=e/E=1$ és $k_2=g/G=\frac{\cos u}{3+\cos u}.$ Innen $K=\frac{\cos u}{3+\cos u}$ és $H=\frac{3+2\cos u}{2(3+\cos u)}.$
      <br><i>4. lépés (három pont):</i> $u=0$: $K=0{,}250,\;H=0{,}625;$ $u=\pi/2$: $K=0,\;H=0{,}500;$ $u=\pi$: $K=-0{,}500,\;H=0{,}250.$</li>
    <li><b>Igazold a 57. lap $K=-r''(s)/r(s)$ képletét egy ívhossz-paraméterű forgásfelületre ($r'^2+z'^2=1$).</b>
      <br><i>1. lépés (normális):</i> $\mathbf x_s=(r'\cos v,r'\sin v,z'),$ $\mathbf x_v=(-r\sin v,r\cos v,0),$ így $\mathbf N=(-z'\cos v,-z'\sin v,r').$
      <br><i>2. lépés ($e,f,g$):</i> $e=\langle\mathbf N,\mathbf x_{ss}\rangle=r'z''-z'r'',$ $f=0,$ $g=\langle\mathbf N,\mathbf x_{vv}\rangle=r z'.$
      <br><i>3. lépés (egyszerűsítés):</i> mivel $r'^2+z'^2=1,$ deriválva $r'r''+z'z''=0,$ ezért $z'e=r'(z'z'')-z'^2r''$ $=-r''(r'^2+z'^2)=-r''.$ Így $K=\frac{eg}{EG}=\frac{e\cdot r z'}{1\cdot r^2}=\frac{z'e}{r}=-\frac{r''}{r}.$</li>
  </ol>
  <span class="folio">59</span>
</section>

<section class="pg chap" data-name="3-4 · Vektormezők és görbehálók felületeken">
  <p class="kicker">3-4, folyások és koordinátahálók</p>
  <h2>Vektormezők felületeken: hogyan rajzolnak hálót a főirányok?</h2>
  <p class="dropcap">A 3. fejezet első felében minden $p\in S$ pontban kaptunk két kitüntetett érintőirányt: a főirányokat ($\mathbf e_1,\mathbf e_2$), illetve $K\lt 0$ esetén a két aszimptotikus irányt. Hogyan fűzzük össze ezeket az apró nyilakat összefüggő görbékké a felületen?</p>
  <p>Egy <i>differenciálható vektormező</i> egy $U\subset S$ nyílt tartomány minden $p$ pontjához simán hozzárendel egy $w(p)\in T_p(S)$ érintővektort. Helyi $(u,v)$ térképben ez egyszerűen két sima koordinátafüggvény: $w(u,v)=a(u,v)\,\mathbf x_u+b(u,v)\,\mathbf x_v.$</p>
  <p><b>Integrálgörbék.</b> Egy $\alpha(t)=\mathbf x(u(t),v(t))$ görbe a $w$ vektormező <i>integrálgörbéje</i>, ha minden pillanatban a sebessége megegyezik a mező nyilával: $\alpha'(t)=w(\alpha(t)),$ vagyis koordinátákban:</p>
  <div class="formula">$$\frac{du}{dt}=a(u,v),\qquad \frac{dv}{dt}=b(u,v)$$</div>
  <p>Ez egy közönséges differenciálegyenlet-rendszer (lásd V. kötet). A létezési és egyértelműségi tétel szerint minden nem nulla ponton ($w(p)\ne\mathbf 0$) pontosan egy integrálgörbe halad át, és két lineárisan független vektormező ($w_1,w_2$) egy pont kis környezetében új <i>koordinátahálót</i> feszít ki.</p>
  <p><b>Miért hasznos ez a geometriában?</b> Ha egy pont nem umbilikus ($k_1\ne k_2$), a két főirány sima, egymásra merőleges vektormezőt alkot, ezért a felület lokálisan paraméterezhető a saját <i>görbületi vonalaival</i> ($F=0$ és $f=0$ egyszerre). Hiperbolikus pont körül pedig az aszimptotikus görbék adnak kényelmes hálót ($e=0$ és $g=0$).</p>
  <span class="folio">60</span>
</section>

<section class="pg chap" data-name="3-5 · Vonalas és kiteríthető felületek">
  <p class="kicker">3-5, egyenesekből épített felületek</p>
  <h2>Vonalas felületek: egyenesekből hajló tér</h2>
  <p class="dropcap">Képzelj el egy egyenes rudat, amely egy $\alpha(t)$ görbe mentén mozog a térben, miközben az iránya ($w(t),\;\|w(t)\|=1$) folyamatosan elfordul. A rúd által súrolt felületet <i>vonalas felületnek</i> nevezzük:</p>
  <div class="formula">$$\mathbf x(t,v)=\alpha(t)+v\,w(t)$$</div>
  <p>A $v$ menti egyeneseket <i>alkotóknak</i> hívjuk. Mivel $\mathbf x_{vv}=\mathbf 0,$ a második alapforma harmadik együtthatója minden pontban automatikusan nulla: $g=\langle\mathbf N,\mathbf x_{vv}\rangle=0.$ Írjuk be ezt az 56. lap Gauss-görbület képletébe:</p>
  <div class="formula">$$K=\frac{e\cdot 0-f^2}{EG-F^2}=-\frac{f^2}{EG-F^2}\le 0$$</div>
  <figure class="fig">${vonalasAbra}<figcaption>Minden vonalas felület Gauss-görbülete nempozitív ($K\le 0$). Kiteríthető ($K\equiv 0$) pontosan akkor, ha $f=0,$ azaz a normálvektor nem fordul el az alkotó mentén.</figcaption></figure>
  <p><b>Két nagy család:</b> (1) Ha az érintősík csavarodik az alkotó mentén ($f\ne 0$), akkor $K\lt 0$: ilyen az <i>egyköpenyű hiperboloid</i> (amelynek ráadásul két különböző egyenesserege is van, ezért építenek belőle hűtőtornyokat egyenes gerendákból) és a <i>helikoid</i>. (2) Ha $f\equiv 0,$ akkor $K\equiv 0$: ezek a <i>kiteríthető felületek</i> (henger, kúp és térgörbék érintőfelületei), amelyek nyújtás nélkül síkba fektethetők.</p>
  <span class="folio">61</span>
</section>

<section class="pg chap" data-name="3-5 · Minimálfelületek és a felszín első variációja">
  <p class="kicker">3-5, szappanhártyák matematikája</p>
  <h2>Minimálfelületek: miért éppen $H \equiv 0$?</h2>
  <p class="dropcap">Ha egy drótkeretet szappanos vízbe mártasz, a kifeszülő hártya a felületi feszültség miatt a <i>legkisebb lehetséges felszínt</i> igyekszik felvenni. Milyen görbületi egyenletet teljesít egy ilyen felület?</p>
  <p>Tegyük fel, hogy $\mathbf x(u,v)$ egy $D$ tartomány feletti felület, és kissé megemeljük a normálvektor irányába egy a peremen nulla $h(u,v)$ függvénnyel: $\mathbf x^t(u,v)=\mathbf x(u,v)+t\,h(u,v)\,\mathbf N(u,v).$ Számoljuk ki a variált felület első alapformáját $t$-ben első rendig:</p>
  <div class="formula">$$\mathbf x^t_u=\mathbf x_u+t(h_u\mathbf N+h\mathbf N_u)\implies E(t)=E-2th\,e+O(t^2)$$</div>
  <p>Hasonlóan $F(t)=F-2th\,f+O(t^2)$ és $G(t)=G-2th\,g+O(t^2).$ A determináns első rendű változása: $E(t)G(t)-F(t)^2=(EG-F^2)\bigl(1-4thH\bigr)+O(t^2),$ mert $eG-2fF+gE=2H(EG-F^2).$ Gyököt vonva ($\sqrt{1-4thH}\approx 1-2thH$) és integrálva kapjuk a <i>felszín első variációját</i>:</p>
  <div class="formula">$$A'(0)=-2\iint_D h(u,v)\,H(u,v)\,\sqrt{EG-F^2}\,du\,dv$$</div>
  <figure class="fig">${minimalAbra}<figcaption>Mivel $A'(0)=0$-nak minden peremen eltűnő $h$ variációra teljesülnie kell, a felület pontosan akkor kritikus pontja a felszínnek, ha $H\equiv 0$ (azaz $k_1=-k_2$ minden pontban).</figcaption></figure>
  <p>A $H\equiv 0$ egyenletet teljesítő felületek a <i>minimálfelületek</i>. Ha $k_1=-k_2,$ akkor $K=-k_1^2\le 0:$ minden nem sík minimálfelület nyeregszerű. Klasszikus példa a <i>katenoid</i> (az egyetlen nem sík minimális forgásfelület) és a <i>helikoid</i> (az egyetlen nem sík minimális vonalas felület).</p>
  <span class="folio">62</span>
</section>

<section class="pg chap" data-name="3-5 · Kidolgozott feladatok">
  <p class="kicker">3-5, kidolgozott feladatok</p>
  <h2>Katenoid, helikoid és az egyköpenyű hiperboloid</h2>
  <ol class="steps">
    <li><b>Igazold, hogy a katenoid $\mathbf x(u,v)=(\cosh u\cos v,\;\cosh u\sin v,\;u)$ minimálfelület ($H\equiv 0$), és számold ki a Gauss-görbületét $u=0$-ban és $u=1$-ben.</b>
      <br><i>1. lépés (első alapforma):</i> a 44. lapról $E=\cosh^2 u,\;F=0,\;G=\cosh^2 u.$
      <br><i>2. lépés (normális és második deriváltak):</i> $\mathbf x_u=(\sinh u\cos v,\sinh u\sin v,1),$ $\mathbf x_v=(-\cosh u\sin v,\cosh u\cos v,0),$ innen $\mathbf N=\frac{1}{\cosh u}(-\cos v,\;-\sin v,\;\sinh u).$ A második deriváltak: $\mathbf x_{uu}=(\cosh u\cos v,\cosh u\sin v,0),$ $\mathbf x_{vv}=(-\cosh u\cos v,-\cosh u\sin v,0).$
      <br><i>3. lépés ($e,f,g$):</i> $e=\langle\mathbf N,\mathbf x_{uu}\rangle=-1,$ $f=0,$ $g=\langle\mathbf N,\mathbf x_{vv}\rangle=+1.$
      <br><i>4. lépés ($H$ és $K$):</i> $H=\frac{eG+gE}{2EG}=\frac{-\cosh^2 u+\cosh^2 u}{2\cosh^4 u}=0$ mindenütt. A Gauss-görbület $K=\frac{-1}{\cosh^4 u}:$ a derékkörön ($u=0$) $K=-1{,}000,$ míg $u=1$-nél $K=-1/\cosh^4 1\approx -0{,}1764.$</li>
    <li><b>Mutasd meg, hogy a $\mathbf x(t,v)=(\cos t-v\sin t,\;\sin t+v\cos t,\;v)$ vonalas felület az $x^2+y^2-z^2=1$ egyköpenyű hiperboloid, és számold ki $K$-ját és $H$-ját a $(1,0,0)$ derékkör-pontban ($t=0,\;v=0$).</b>
      <br><i>1. lépés (egyenlet):</i> $x^2+y^2-z^2=(\cos^2 t+\sin^2 t)+v^2(\sin^2 t+\cos^2 t)-v^2=1.$
      <br><i>2. lépés (első alapforma és normális $(0,0)$-ban):</i> $\mathbf x_t=(-\sin t-v\cos t,\;\cos t-v\sin t,\;0)\implies \mathbf x_t(0,0)=(0,1,0);$ $\mathbf x_v=(-\sin t,\;\cos t,\;1)\implies \mathbf x_v(0,0)=(0,1,1).$ Innen $E=1,\;F=1,\;G=2,$ $EG-F^2=1,$ és $\mathbf x_t\times\mathbf x_v=(1,0,0)=\mathbf N.$
      <br><i>3. lépés ($e,f,g$ és $K,H$):</i> $\mathbf x_{tt}(0,0)=(-1,0,0),$ $\mathbf x_{tv}(0,0)=(-1,0,0),$ $\mathbf x_{vv}=\mathbf 0,$ tehát $e=-1,\;f=-1,\;g=0.$ Innen $K=\frac{0-(-1)^2}{1}=-1$ és $H=\frac{(-1)\cdot 2-2(-1)\cdot 1+0}{2}=0.$</li>
  </ol>
  <span class="folio">63</span>
</section>

<section class="pg chap" data-name="3-5 · A helikoid és a katenoid összehasonlítása">
  <p class="kicker">3-5, a két testvérfelület</p>
  <h2>Helikoid és katenoid: ugyanaz a belső geometria?</h2>
  <p class="dropcap">A helikoid $\mathbf x(u,v)=(u\cos v,\;u\sin v,\;v)$ a katenoid mellett a másik legismertebb minimálfelület. Számoljuk ki rajta is $H$-t és $K$-t, és figyeljük meg a meglepő rokonságot a 63. lap katenoidjával.</p>
  <p>A 33. lapról a helikoid ($a=1$) első alapformája $E=1,\;F=0,\;G=u^2+1.$ A keresztszorzat $\mathbf x_u\times\mathbf x_v=(\sin v,\;-\cos v,\;u),$ így $\mathbf N=\frac{1}{\sqrt{u^2+1}}(\sin v,\;-\cos v,\;u).$</p>
  <p>A második deriváltak: $\mathbf x_{uu}=\mathbf 0,$ $\mathbf x_{uv}=(-\sin v,\cos v,0),$ $\mathbf x_{vv}=(-u\cos v,-u\sin v,0).$ Skalárszorzattal:</p>
  <div class="formula">$$e=0,\qquad f=-\frac{1}{\sqrt{u^2+1}},\qquad g=0$$</div>
  <p>Innen azonnal kiadódik a két görbület:</p>
  <div class="formula">$$\begin{aligned}H&=\frac{0\cdot G-2f\cdot 0+0\cdot E}{2(u^2+1)}=0\\ K&=\frac{0-f^2}{u^2+1}=-\frac{1}{(u^2+1)^2}\end{aligned}$$</div>
  <p>Helyettesítsük be $u=\sinh \bar u$-t. Ekkor $u^2+1=\cosh^2\bar u,$ tehát $K=-\frac{1}{\cosh^4\bar u},$ és $ds^2=du^2+(u^2+1)dv^2=\cosh^2\bar u\,(d\bar u^2+dv^2)$: pontosan a katenoid első alapformája és Gauss-görbülete. A katenoid nyújtás és szakadás nélkül, folyamatosan felcsavarható helikoiddá: erről szól a 4. fejezet belső geometriája.</p>
  <span class="folio">64</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Héjak, kupolák és szappanbuborékok">
  <p class="kicker">Mérnöki kitérő, görbület a szerkezetekben</p>
  <h2>Miért tartja meg a tojáshéj és a nyeregtető a terhet?</h2>
  <p class="dropcap">Egy lapos papírlap ($K=0$) azonnal meghajlik a saját súlya alatt. Ha viszont meghajlítod egyik irányban (henger, $K=0$), a másik irányban merev lesz; ha pedig <i>mindkét</i> irányban görbült felületet építesz ($K\ne 0$), a héj nem tud hajlítással deformálódni anélkül, hogy meg ne nyúlna vagy össze ne nyomódna (ezt bizonyítja a 4. fejezetben Gauss tétele).</p>
  <figure class="fig">${hejAbra}<figcaption>A pozitív görbületű kupola és a negatív görbületű hiperbolikus paraboloid héj a külső terhet tiszta héjerőkkel (nyomással és húzással) vezeti le; a buborék nyomását a középgörbület adja meg.</figcaption></figure>
  <p><b>Szappanbuborék és Laplace–Young-törvény.</b> Egy görbült folyadékhártya két oldala között a felületi feszültség ($\gamma$) nyomáskülönbséget tart fenn: egyetlen határfelületre $\Delta p=2\gamma H.$ Ha a hártya nyitott keretre feszül (mindkét oldalán ugyanaz a légnyomás, $\Delta p=0$), akkor $H=0,$ tehát minimálfelületet kapunk. Zárt szappanbuboréknak két felszíne van (külső és belső), így $\Delta p=4\gamma/R$: egy $R=2\;\text{cm}$ sugarú, $\gamma=0{,}025\;\text{N/m}$ feszültségű buborék belsejében a túlnyomás $\Delta p=\frac{4\cdot 0{,}025}{0{,}02}=5{,}0\;\text{Pa}.$</p>
  <div class="callout">
    <p class="kicker">Feszített membrántetők</p>
    <p>A feszített ponyvatetők és stadionfedések tervezésénél a mérnökök nyereg alakú ($K\lt 0,\;H\approx 0$) minimálfelületeket használnak: minden pontban az egyik irányú húzás pontosan kiegyensúlyozza a merőleges irányú húzást, így a ponyva gyűrődésmentesen feszül.</p>
  </div>
  <span class="folio">65</span>
</section>

<section class="pg chap" data-name="3. fejezet · Összekötő feladat">
  <p class="kicker">3. fejezet, összekötő feladat</p>
  <h2>A tórusz három arca négy szemmel</h2>
  <p class="dropcap">Vegyük újra az $R=3,\;r=1$ tóruszt (59. lap), és hasonlítsuk össze három jellegzetes pontját (a külső egyenlítőt $u=0$-nál, a tetőkört $u=\pi/2$-nél és a belső egyenlítőt $u=\pi$-nél) a fejezet négy eszközével.</p>
  <ol class="steps">
    <li><b>Második alapforma (56. lap).</b> A befelé mutató normálissal $E=1,\;F=0,\;G=(3+\cos u)^2,$ míg $e=1,\;f=0,\;g=(3+\cos u)\cos u.$ Mindhárom pontban $F=f=0,$ tehát a meridián és a szélességi kör a két főirány.</li>
    <li><b>Főgörbületek (50. lap).</b> A meridián görbülete mindenütt $k_1=e/E=1{,}00.$ A szélességi kör főgörbülete $k_2=g/G=\frac{\cos u}{3+\cos u}:$ kívül $+0{,}25,$ fent $0{,}00,$ belül $-0{,}50.$</li>
    <li><b>Gauss- és középgörbület (52. lap).</b> Kívül $K=+0{,}25\gt 0$ (elliptikus, $H=0{,}625$); fent $K=0$ (parabolikus, $H=0{,}500$); belül $K=-0{,}50\lt 0$ (hiperbolikus, $H=0{,}250$).</li>
    <li><b>Dupin-indikátrix és aszimptoták (53. lap).</b> Kívül ellipszis ($x^2+\frac{1}{4}y^2=1$); fent két párhuzamos egyenes ($x=\pm 1$); belül két konjugált hiperbola ($x^2-\frac{1}{2}y^2=\pm 1$), amelyeknek aszimptotikus irányai $y=\pm\sqrt 2\,x$ ($\pm 54{,}7^\circ$).</li>
  </ol>
  <span class="folio">66</span>
</section>

<section class="pg chap" data-name="3. fejezet · Összegzés">
  <p class="kicker">3. fejezet, összegzés</p>
  <h2>A hajlás mátrixának eszköztára</h2>
  <p class="dropcap">A Gauss-leképezés differenciálja minden görbületi információt egyetlen $2\times 2$-es önadjungált operátorba foglal. Az alábbi hét tétel és képlet alkotja a külső görbületelmélet gerincét.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td>Gauss-leképezés</td><td>$\mathbf N:S\to S^2,$ $dN_p$ szimm.</td><td>Normális elfordulása a térben</td></tr>
      <tr><td>2. alapforma</td><td>$II_p(v)=-\langle dN_p(v),v\rangle$</td><td>Normálgörbület $k_n=\kappa\cos\theta$</td></tr>
      <tr><td>Euler-képlet</td><td>$k_n(\theta)=k_1\cos^2\theta$ $+k_2\sin^2\theta$</td><td>Főgörbületek közti hullámzás</td></tr>
      <tr><td>Gauss-görbület</td><td>$K=k_1k_2=\frac{eg-f^2}{EG-F^2}$</td><td>Területarány $\frac{A(N(V))}{A(V)},$ ponttípus</td></tr>
      <tr><td>Középgörbület</td><td>$H=\frac{k_1+k_2}{2}=\frac{eG-2fF+gE}{2(EG-F^2)}$</td><td>Felszín első variációja</td></tr>
      <tr><td>Vonalas lap</td><td>$g=0\implies K\le 0$</td><td>Egyenesekkel épített felület</td></tr>
      <tr><td>Minimálfelület</td><td>$H\equiv 0\iff k_1=-k_2$</td><td>Szappanhártya (katenoid, helikoid)</td></tr>
    </tbody>
  </table>
  <p><b>A nagy kérdés a 4. fejezetre:</b> a $K$ Gauss-görbületet a térbeli $\mathbf N$ normálvektorból definiáltuk, mégis a katenoid és a helikoid példája sejteti, hogy $K$ valójában kizárólag $E,$ $F,$ $G$-től függ. Ezt bizonyítja a 4. fejezetben Gauss nevezetes tétele.</p>
  <span class="folio">67</span>
</section>

<section class="pg chap" data-name="3. fejezet · Feladatbank">
  <p class="kicker">3. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Gömb és henger.</b> Számold ki egy $R=5$ sugarú gömb és egy $R=2$ sugarú henger Gauss- és középgörbületét (befelé mutató normálissal).
      <br><i>Ellenőrzés:</i> gömb: $K=0{,}04,\;H=0{,}20;$ henger: $K=0,\;H=0{,}25.$</li>
    <li><b>Majomnyereg ($z=x^3-3xy^2$).</b> Használd az 57. lap grafikonképletét, és határozd meg a $(0,0,0)$ pont típusát.
      <br><i>Ellenőrzés:</i> $h_{xx}=h_{xy}=h_{yy}=0\implies k_1=k_2=0,$ $K=0,\;H=0$ (síkpont, bár a felület nem sík).</li>
    <li><b>Helikoid görbülete.</b> A 64. lap képletéből számold ki az $a=1$ helikoid Gauss-görbületét $u=0,$ $u=1$ és $u=2$ távolságban.
      <br><i>Ellenőrzés:</i> $K(0)=-1{,}000,$ $K(1)=-0{,}250,$ $K(2)=-0{,}040.$</li>
    <li><b>Egyköpenyű hiperboloid.</b> Az $x^2+y^2-z^2=1$ hiperboloidon $K(v)=-1/(1+2v^2)^2.$ Számold ki $K$-t $v=1$ magasságban, és indokold, miért nem kiteríthető.
      <br><i>Ellenőrzés:</i> $K(1)=-1/9\approx -0{,}111\ne 0,$ tehát az érintősík csavarodik az alkotó mentén.</li>
    <li><b>Állandó görbületű görbületi vonal.</b> Mit mond Olinde Rodrigues tétele egy görbületi vonalról, amely mentén a főgörbület $k\equiv 0$?
      <br><i>Ellenőrzés:</i> $\frac{d}{dt}\mathbf N(\alpha(t))=\mathbf 0,$ tehát az egységnormális állandó a görbe mentén (például a henger alkotóin és a tórusz tetőkörén).</li>
  </ol>
  <span class="folio">68</span>
</section>

<section class="pg chap" data-name="Kísérlet · A hajlás mátrixa (útmutató)">
  <p class="kicker">3. fejezet, interaktív kísérlet</p>
  <h2>Olvasd le a felület alakját a Dupin-indikátrixról</h2>
  <p class="dropcap">A szemközti laborban négy felületet vizsgálhatsz meg pontról pontra. Jobbra a 3D felületen az aktuális pontban megjelenik az $\mathbf N$ egységnormális (vörös) és a két főirány menti simulóív: arany a $k_1$ főgörbület, cián a $k_2$ főgörbület íve.</p>
  <p>Balra a helyi <i>Dupin-indikátrix</i> látható az $\mathbf e_1,\mathbf e_2$ főtengelyek rendszerében, alatta pedig a pont típusa ($K\gt 0$ elliptikus, $K\lt 0$ hiperbolikus, $K=0$ parabolikus).</p>
  <ol class="steps">
    <li><b>Tórusz:</b> húzd az $u$ csúszkát $0$-tól $3{,}14$-ig. Nézd végig a hármas átmenetet: kívül arany ellipszis ($K\gt 0$), a tetőkörön ($u\approx 1{,}57$) két párhuzamos egyenes ($K=0$), a belső lyuknál pedig két hiperbola a vörös szaggatott aszimptotikus egyenesekkel ($K\lt 0$).</li>
    <li><b>Nyereg ($z=0{,}52(u^2-v^2)$):</b> állítsd $(u,v)$-t a közepére ($0,0$). A két ív ellentétes irányba hajlik ($k_1=-k_2,$ $H=0$), az aszimptoták pontosan merőlegesek egymásra.</li>
    <li><b>Katenoid:</b> mozgasd $u$-t bármerre: a kijelzőn a középgörbület mindvégig $H=0{,}00$ marad, miközben a Gauss-görbület a derékkörön a legnegatívabb, kifelé pedig gyorsan nulla felé tart.</li>
    <li><b>Henger:</b> figyeld meg, hogy a cián ív egyenes vonal ($k_2=0$), $K=0{,}00$ mindenütt, a Dupin-indikátrix pedig végig két párhuzamos egyenes marad.</li>
  </ol>
  <span class="folio">69</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A hajlás mátrixa">
  <div class="demo-head"><h3>A hajlás mátrixa</h3><span>Főgörbületek, Dupin-indikátrix és 3D főmetszetek</span></div>
  <div class="demo" data-demo="docarmo-c">
    <div class="dcv"><canvas aria-label="Balra a Dupin-indikátrix a főirányokkal, jobbra a 3D felület a két főmetszet ívével és normálvektorral"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Felület kiválasztása">
        <button class="chip on" type="button" data-mode="torus">Tórusz</button>
        <button class="chip" type="button" data-mode="saddle">Nyereg</button>
        <button class="chip" type="button" data-mode="catenoid">Katenoid</button>
        <button class="chip" type="button" data-mode="cylinder">Henger</button>
        <button class="chip" type="button" data-anim>Forgat</button>
      </div>
      <div class="rowc"><label for="dc3-u">paraméter u</label><input id="dc3-u" type="range" data-k="u" min="0" max="1" step="0.01" value="0.12"><span class="val" data-v="u">0,75</span></div>
      <div class="rowc"><label for="dc3-v">paraméter v</label><input id="dc3-v" type="range" data-k="v" min="0" max="1" step="0.01" value="0.22"><span class="val" data-v="v">1,38</span></div>
      <div class="readout"><span>k₁: <b data-k1>—</b></span><span>k₂: <b data-k2>—</b></span><span>K: <b data-kg>—</b></span><span>H: <b data-hm>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany ív a $k_1,$ cián a $k_2$ főmetszet, vörös az $\mathbf N$ egységnormális; balra szaggatott vörös az aszimptotikus irány.</p>
  <span class="folio">70</span>
</section>
`,3);
}
