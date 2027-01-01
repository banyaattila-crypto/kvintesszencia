'use strict';
/* IV. kötet (do Carmo), 4. fejezet: A felületek belső geometriája (71–96. lap) */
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

/* 71. lap: A hangya a gömbön: külső 3D nézet nélkül is látja a görbületet (háromszög + nyíl) */
const nyito4=(()=>{
 const cx=126,cy=86,R=42;
 const b1=fc(22,18,'KÜLSŐ NÉZET (N A TÉRBEN)')
  +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
  +nyil(cx,cy-R,cx,cy-R-14,V,1.8)+nyil(cx+R,cy,cx+R+14,cy,V,1.8)
  +ft(cx,140,'3. fejezet: N elfordulása','middle');
 const b2=fc(256,18,'BELSŐ NÉZET (CSAK E, F, G)')
  +`<circle cx="352" cy="82" r="46" style="fill:rgba(140,29,29,.07);stroke:#241c14;stroke-width:1.4"/>`
  /* oktáns háromszög a gömbön */
  +`<path d="M352 36Q330 62 326 86Q352 94 378 86Q374 62 352 36Z" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.8"/>`
  +fl(352,72,'270°','middle')+ft(352,140,'4. fejezet: háromszög szögtöbblete','middle');
 return svg(468,148,b1+b2+nyil(196,82,276,82,A,1.9)+fl(236,72,'Theorema','middle')+fl(236,96,'Egregium','middle'));
})();

/* 72. lap: Izometria: kúp kiterítése félkörbe (alpha=30 fok -> 180 fokos körcikk) */
const izometria=(()=>{
 /* bal: 3D kúp */
 const b1=fc(24,16,'KÚP (α = 30°)')
  +vonal('M64 114L114 34L164 114',V,1.9)
  +`<ellipse cx="114" cy="114" rx="50" ry="11" style="fill:rgba(133,96,34,.10);stroke:#241c14;stroke-width:1.4"/>`
  +vonal('M114 34V114',K,.9,SZ)+fl(120,76,'α=30°')
  +ft(114,140,'kerület = 2π·(L/2) = πL','middle');
 /* jobb: kiterített félkör */
 const b2=fc(260,16,'KITERÍTETT SÍK (180°)')
  +`<path d="M294 116A58 58 0 0 1 410 116Z" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.9"/>`
  +pont(352,116,3.5,V)+fl(352,96,'π (180°)','middle')
  +ft(352,140,'nyújtás nélkül síkba terül','middle');
 return svg(468,148,b1+b2+nyil(184,78,266,78,A,1.9)+fl(225,68,'izometria','middle'));
})();

/* 76. lap: Theorema Egregium: gömb (K>0) nem teríthető síkra (K=0), pizza-trükk */
const egregium=(()=>{
 const b1=fc(22,16,'GÖMB (K = +1/R²) → SÍK (K = 0)')
  +`<circle cx="78" cy="80" r="34" style="fill:rgba(140,29,29,.10);stroke:#8c1d1d;stroke-width:1.6"/>`
  +nyil(120,80,154,80,K,1.6)+vonal('M131 73L143 87M143 73L131 87',V,2.1)
  +`<rect x="162" y="54" width="54" height="52" style="fill:rgba(133,96,34,.10);stroke:#856022;stroke-width:1.5"/>`
  +ft(122,138,'nincs lokális izometria','middle');
 const b2=fc(254,16,'PIZZA-ELV (K = 0 MARAD)')
  +`<path d="M274 96Q312 64 352 96L313 42Z" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.5"/>`
  +gorbe(t=>[366+t*66,86-16*Math.cos(Math.PI*t)],-1,1,40,V,2.0)
  +vonal('M399 44V104',A,1.7)+fl(406,76,'k₂ = 0')
  +ft(352,138,'ha k₁ ≠ 0, a másik irány egyenes','middle');
 return svg(468,148,b1+b2);
})();

/* 79. lap: Kovariáns derivált Dw/dt: a 3D derivált vetülete az érintősíkra */
const kovarians=(()=>{
 return svg(468,148,
  `${fc(24,18,'KOVARIÁNS DERIVÁLT: A 3D DERIVÁLT VETÜLETE Tₚ(S)-RE')}`
 +`<polygon points="74,116 334,116 394,70 134,70" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.4"/>`
 +ft(374,84,'Tₚ(S)','end')
 +pont(198,96,3.8,V)+ft(190,110,'p','end')
 +nyil(198,96,198,30,K,1.9)+fl(190,36,'N','end')
 +nyil(198,96,312,42,V,2.2)+fl(318,44,'dw/dt (3D térbeli)')
 +nyil(198,96,312,96,A,2.3)+fl(318,100,'Dw/dt (érintősíkban)')
 +vonal('M312 42V96',K,1.1,SZ)
 +ft(234,138,'párhuzamos eltolás ⇔ Dw/dt = 0 (dw/dt merőleges a felületre)','middle'));
})();

/* 80. lap: Párhuzamos eltolás a gömbön (theta0 = 60 fok -> Delta phi = pi = 180 fok) */
const parhuzamos=(()=>{
 const cx=126,cy=80,R=48;
 const b1=fc(22,16,'GÖMB θ₀ = 60° SZÉLESSÉGI KÖR')
  +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
  +`<ellipse cx="${cx}" cy="${cy-24}" rx="${(R*.866).toFixed(1)}" ry="10" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.8"/>`
  /* kezdő nyíl jobbra/le, visszatérő ellentétesen */
  +nyil(cx+41,cy-24,cx+41,cy-2,A,2.1)+fl(cx+46,cy-4,'w(0)')
  +nyil(cx+41,cy-24,cx+41,cy-46,V,2.1)+fl(cx+46,cy-42,'w(2π)')
  +ft(cx,140,'egy kör után 180°-kal elfordul','middle');
 /* jobb: holonómia Delta phi = 2pi(1 - cos theta0) grafikon */
 const X=d=>266+(d/90)*174,Y=v=>126-(v/360)*92;
 const b2=fc(256,16,'HOLONÓMIA Δφ = 360°(1 − cos θ₀)')
  +teng(260,448,126,132,30,266)
  +gorbe(d=>[X(d),Y(360*(1-Math.cos(d*Math.PI/180)))],0,90,60,V,2.2)
  +pont(X(60),Y(180),3.8,A)+fl(X(60)-8,Y(180)-6,'60° → 180°','end')
  +ft(X(90),140,'90° (egyenlítő)','end')+ft(262,40,'360°','end');
 return svg(468,148,b1+b2);
})();

/* 81. lap: Geodetikus görbület k_g és Clairaut-reláció forgásfelületen */
const clairaut=(()=>{
 /* bal: henger kiterítve -> csavarvonal egyenes = geodetikus */
 const b1=fc(22,16,'GEODETIKUSOK (k_g = 0)')
  +`<rect x="34" y="34" width="166" height="90" style="fill:rgba(133,96,34,.08);stroke:#856022;stroke-width:1.3"/>`
  +vonal('M34 114L200 44',V,2.2)+fl(116,66,'csavarvonal = egyenes','middle')
  +ft(117,140,'hengeren k_g = 0','middle');
 /* jobb: Clairaut r sin psi = c paraboloidon */
 const cx=352;
 const b2=fc(254,16,'CLAIRAUT: r · sin ψ = c')
  +gorbe(t=>[cx+t*64,122-82*t*t],-1,1,50,K,1.6)
  +vonal(`M${cx} 30V128`,K,.8,SZ)
  +`<ellipse cx="${cx}" cy="92" rx="38" ry="8" style="fill:none;stroke:#a87420;stroke-width:1.5;stroke-dasharray:4 3"/>`
  +gorbe(t=>[cx+44*Math.cos(t),108-26*(Math.sin(t)**2)],-1.1,1.1,40,V,2.1)
  +fl(cx+46,96,'r_min = c')+ft(cx,140,'nem jut be c alá','middle');
 return svg(468,148,b1+b2);
})();

/* 84. lap: Lokális Gauss-Bonnet: háromszög 3 görbületi világban (K>0, K=0, K<0) */
const haromszog3=(()=>{
 const b1=fc(26,16,'K > 0 (GÖMB)')
  +`<path d="M84 36Q118 68 122 114Q84 124 46 114Q50 68 84 36Z" style="fill:rgba(140,29,29,.14);stroke:#8c1d1d;stroke-width:1.9"/>`
  +fl(84,88,'α+β+γ > 180°','middle')+ft(84,140,'többlet = +∬K dA','middle');
 const b2=fc(186,16,'K = 0 (SÍK)')
  +`<polygon points="234,38 272,114 196,114" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.9"/>`
  +fl(234,94,'α+β+γ = 180°','middle')+ft(234,140,'euklideszi eset','middle');
 const b3=fc(330,16,'K < 0 (NYEREG)')
  +`<path d="M388 38Q396 86 426 114Q388 100 350 114Q380 86 388 38Z" style="fill:rgba(36,28,20,.10);stroke:#241c14;stroke-width:1.9"/>`
  +fl(388,92,'α+β+γ < 180°','middle')+ft(388,140,'hiány = −∬|K| dA','middle');
 return svg(468,148,b1+b2+b3);
})();

/* 85. lap: Globális Gauss-Bonnet: Gömb (g=0, chi=2, 4pi), Tórusz (g=1, chi=0, 0), Kettős tórusz (g=2, chi=-2, -4pi) */
const globalGB=(()=>{
 const b1=fc(30,16,'GÖMB (g=0, χ=2)')
  +`<circle cx="84" cy="72" r="30" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.8"/>`
  +fl(84,116,'∬K dA = +4π','middle')+ft(84,136,'minden horpadással is 4π','middle');
 const b2=fc(176,16,'TÓRUSZ (g=1, χ=0)')
  +`<ellipse cx="234" cy="76" rx="48" ry="28" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.8"/>`
  +`<ellipse cx="234" cy="76" rx="18" ry="9" style="fill:#fbf7ec;stroke:#856022;stroke-width:1.5"/>`
  +fl(234,116,'∬K dA = 0','middle')+ft(234,136,'+4π kívül, −4π belül','middle');
 const b3=fc(322,16,'2 LYUK (g=2, χ=−2)')
  +`<rect x="330" y="50" width="116" height="52" rx="26" style="fill:rgba(36,28,20,.10);stroke:#241c14;stroke-width:1.8"/>`
  +`<ellipse cx="364" cy="76" rx="13" ry="8" style="fill:#fbf7ec;stroke:#241c14;stroke-width:1.4"/>`
  +`<ellipse cx="412" cy="76" rx="13" ry="8" style="fill:#fbf7ec;stroke:#241c14;stroke-width:1.4"/>`
  +fl(388,116,'∬K dA = −4π','middle')+ft(388,136,'χ = 2 − 2g = −2','middle');
 return svg(468,148,b1+b2+b3);
})();

/* 89. lap: Exponenciális leképezés és Gauss-lemma (geodetikus körök merőlegesek a sugarakra) */
const expAbra=(()=>{
 const b1=fc(24,16,'ÉRINTŐSÍK Tₚ(S)')
  +`<circle cx="104" cy="82" r="40" style="fill:rgba(133,96,34,.10);stroke:#856022;stroke-width:1.4;stroke-dasharray:4 3"/>`
  +`<circle cx="104" cy="82" r="22" style="fill:none;stroke:#856022;stroke-width:1.1;stroke-dasharray:3 3"/>`
  +nyil(104,82,138,62,V,1.8)+nyil(104,82,104,42,V,1.6)+nyil(104,82,70,62,V,1.6)
  +pont(104,82,3.5,V)+ft(104,138,'sugárirányú egyenesek','middle');
 const b2=fc(264,16,'FELÜLET S (expₚ KÉPE)')
  +`<ellipse cx="356" cy="82" rx="54" ry="38" style="fill:rgba(140,29,29,.09);stroke:#8c1d1d;stroke-width:1.6"/>`
  +`<ellipse cx="356" cy="82" rx="28" ry="20" style="fill:none;stroke:#8c1d1d;stroke-width:1.1;stroke-dasharray:4 3"/>`
  +gorbe(t=>[356+t*52,82-t*14-6*t*t],0,1,24,A,1.8)
  +gorbe(t=>[356-t*48,82-t*18-5*t*t],0,1,24,A,1.8)
  +gorbe(t=>[356+t*8,82-t*38],0,1,24,A,1.8)
  +pont(356,82,3.6,V)+fl(396,64,'90°')+ft(356,138,'Gauss-lemma: kör ⊥ sugár','middle');
 return svg(468,148,b1+b2+nyil(168,82,256,82,V,1.9)+fl(212,72,'expₚ','middle'));
})();

/* 90. lap: Geodetikus kör kerülete C(r) három görbületnél */
const korKerulet=(()=>{
 const X=r=>56+(r/1.4)*320,Y=c=>128-(c/13)*92;
 return svg(468,148,
  `${fc(24,16,'GEODETIKUS KÖR KERÜLETE C(r): GÖMB VS SÍK VS HIPERBOLIKUS')}`
 +teng(48,442,128,134,28,56)
 +gorbe(r=>[X(r),Y(T*Math.sinh(r))],0,1.4,60,V,2.1)
 +gorbe(r=>[X(r),Y(T*r)],0,1.4,60,A,2.0,SZ)
 +gorbe(r=>[X(r),Y(T*Math.sin(r))],0,1.4,60,K,2.1)
 +fl(X(1.4)+6,Y(T*Math.sinh(1.4))+4,'2π sinh r')
 +fl(X(1.4)+6,Y(T*1.4)+4,'2πr (K=0)')
 +fl(X(1.4)+6,Y(T*Math.sin(1.4))+4,'2π sin r')
 +ft(X(1.4),142,'r = 1,4','middle')+ft(52,36,'C(r)','end'));
})();

/* 91. lap: Foucault-inga Budapesten (47,5 fok -> 265,4 fok/nap) */
const foucaultAbra=(()=>{
 const X=l=>48+(l/90)*182,Y=d=>126-(d/360)*88;
 const b1=fc(24,16,'NAPI ELFORDULÁS: 360° · sin λ')
  +teng(42,236,126,132,32,48)
  +gorbe(l=>[X(l),Y(360*Math.sin(l*Math.PI/180))],0,90,60,V,2.2)
  +pont(X(47.5),Y(265.4),3.8,A)+fl(X(47.5)+8,Y(265.4)+14,'Budapest: 265,4°')
  +ft(48,140,'0°','middle')+ft(X(90),140,'90°','middle');
 const b2=fc(264,16,'BUDAPEST (λ = 47,5°): 1 NAP')
  +`<circle cx="356" cy="82" r="42" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
  +`<path d="M356 82L356 40A42 42 0 1 1 314 85Z" style="fill:rgba(140,29,29,.18)"/>`
  +vonal('M356 40V124',A,1.4,SZ)+vonal('M314 85L398 79',V,2.2)
  +fl(356,138,'32,6 óra = 1 teljes kör','middle');
 return svg(468,148,b1+b2);
})();

KV.lapok('docarmo',String.raw`
<section class="pg chap" data-name="4. fejezet · A felületek belső geometriája">
  <p class="kicker">4. fejezet, belső geometria</p>
  <h2>Mit tud a hangya, ha sosem lép ki a felületről?</h2>
  <p class="dropcap">A 3. fejezetben a Gauss-görbületet ($K=k_1k_2$) az $\mathbf N$ külső normálvektor elfordulásából számoltuk ki, tehát egy olyan szemlélő szemszögéből, aki kívülről, a háromdimenziós térből nézi a felületet.</p>
  <figure class="fig">${nyito4}<figcaption>A 4. fejezet fordulata: a felületen élő, a külső teret nem látó lény is pontosan meg tudja mérni a $K$ Gauss-görbületet, például háromszögek szögeiből vagy egy nyíl körbehordozásából.</figcaption></figure>
  <p>Ebben a fejezetben eljutunk a kötet csúcspontjához. Először tisztázzuk, mikor <i>izometrikus</i> két felület (ugyanaz az első alapformájuk). Utána bizonyítjuk Gauss <i>Theorema Egregiumát</i>: $K$ valójában tisztán <i>belső</i> mennyiség, amely kizárólag $E,$ $F,$ $G$-től függ.</p>
  <p>Végül felépítjük a párhuzamos eltolást, a geodetikusokat (a hajló tér egyeneseit) és a kötet mottóját adó <i>Gauss–Bonnet-tételt</i> ($\iint_S K\,dA=2\pi\,\chi(S)$), amely a helyi görbületet összeköti a felület globális lyukainak számával.</p>
  <span class="folio">71</span>
</section>

<section class="pg chap" data-name="4-2 · Izometriák és hajlítás nyújtás nélkül">
  <p class="kicker">4-2, távolságtartó leképezések</p>
  <h2>Izometria: mikor azonos két felület belső geometriája?</h2>
  <p class="dropcap">Ha egy lapos papírlapot csővé (hengerré) vagy tölcsérré (kúppá) tekersz anélkül, hogy megnyújtanád vagy elszakítanád, a papíron rajzolt minden görbe hossza és minden két görbe metszésszöge változatlan marad. Ezt formalizálja az <i>izometria</i> fogalma.</p>
  <p>Egy $\varphi:S\to\bar S$ diffeomorfia <i>izometria</i>, ha minden $p\in S$ pontban és minden $w_1,w_2\in T_p(S)$ érintővektorra megőrzi a belső skalárszorzatot (az első alapformát):</p>
  <div class="formula">$$\langle d\varphi_p(w_1),\;d\varphi_p(w_2)\rangle_{\varphi(p)}=\langle w_1,\;w_2\rangle_p$$</div>
  <p>Ha ez csak egy-egy pont kis környezetében teljesül, <i>lokális izometriáról</i> beszélünk. Helyi koordinátákban (do Carmo 4-2, 1. állítás) ennek pontos és könnyen ellenőrizhető kritériuma van: két felület lokálisan izometrikus, ha található olyan $\mathbf x(u,v)$ és $\bar{\mathbf x}(u,v)$ paraméterezésük, amelyben az első alapforma együtthatói azonosak: $E=\bar E,$ $F=\bar F,$ $G=\bar G.$</p>
  <figure class="fig">${izometria}<figcaption>Egy $\alpha=30^\circ$ félnyílásszögű kúp egy alkotó mentén felvágva pontosan egy $180^\circ$-os síkbeli félkörbe terül ki nyújtás nélkül: a kúp lokálisan izometrikus a síkkal.</figcaption></figure>
  <p><b>Mi a különbség a lokális és a globális izometria között?</b> A henger minden kis darabja izometrikus a síkkal, mégsem izometrikusak globálisan: a hengeren vannak zárt geodetikus körök, a síkon nincsenek.</p>
  <span class="folio">72</span>
</section>

<section class="pg chap" data-name="4-2 · Konform leképezések és izoterm koordináták">
  <p class="kicker">4-2, szögtartó leképezések</p>
  <h2>Konform leképezések: amikor a szögek megmaradnak</h2>
  <p class="dropcap">Gyakran lehetetlen minden távolságot megőrizni (például gömb és sík között), de a szögeket mégis megőrizhetjük. Egy $\varphi:S\to\bar S$ diffeomorfia <i>konform</i> (szögtartó), ha létezik mindenütt pozitív $\lambda^2(p)\gt 0$ skálafüggvény, amelyre:</p>
  <div class="formula">$$\langle d\varphi_p(w_1),\;d\varphi_p(w_2)\rangle_{\varphi(p)}=\lambda^2(p)\,\langle w_1,\;w_2\rangle_p$$</div>
  <p>Mivel a szögképletben ($\cos\vartheta=\frac{\langle w_1,w_2\rangle}{\|w_1\|\|w_2\|}$) a számlálóban megjelenő $\lambda^2$ és a nevezőben megjelenő $\lambda\cdot\lambda$ pontosan kiejti egymást, a szögek változatlanok maradnak, a kis alakzatok pedig csak lokálisan nagyítódnak vagy kicsinyítődnek.</p>
  <p><b>Koordinátakritérium (do Carmo 4-2, 2. állítás):</b> $\varphi$ akkor és csak akkor konform, ha közös $(u,v)$ paraméterezésben $\bar E=\lambda^2 E,\;\bar F=\lambda^2 F,\;\bar G=\lambda^2 G.$ Ha egy felületet a síkra konform módon térképezünk ($E=G=\lambda^2(u,v)$ és $F=0$), akkor $(u,v)$-t <i>izoterm koordinátáknak</i> hívjuk.</p>
  <p><b>Három híres példa:</b> (1) a gömb sztereografikus vetítése ($E=G=\frac{4}{(u^2+v^2+1)^2},\;F=0$, 44. lap); (2) a Mercator-térkép ($ds^2=\cos^2\varphi\,(dx^2+dy^2)$, 41. lap); (3) a katenoid ($E=G=\cosh^2 u,\;F=0$). Sőt mélyebb tétel (Gauss / Korn–Lichtenstein), hogy <i>bármely két reguláris felület lokálisan konform egymással</i>, ellentétben az izometriával.</p>
  <span class="folio">73</span>
</section>

<section class="pg chap" data-name="4-2 · Kidolgozott feladatok">
  <p class="kicker">4-2, kidolgozott feladatok</p>
  <h2>Kúp kiterítése és a katenoid–helikoid izometria</h2>
  <ol class="steps">
    <li><b>Igazold, hogy az $\alpha=30^\circ$ félnyílásszögű kúp $\mathbf x(u,v)=(u\sin 30^\circ\cos v,$ $u\sin 30^\circ\sin v,$ $u\cos 30^\circ)$ ($u\gt 0$) lokálisan izometrikus a síkkal, és add meg a kiterített körcikk középponti szögét.</b>
      <br><i>1. lépés (a kúp metrikája):</i> mivel $\sin 30^\circ=\frac{1}{2}$ és $\cos 30^\circ=\frac{\sqrt 3}{2},$ $\mathbf x_u=(\frac{1}{2}\cos v,\frac{1}{2}\sin v,\frac{\sqrt 3}{2})$ és $\mathbf x_v=(-\frac{u}{2}\sin v,\frac{u}{2}\cos v,0).$ Innen $E=\frac{1}{4}+\frac{3}{4}=1,$ $F=0,$ $G=\frac{u^2}{4}.$
      <br><i>2. lépés (síkbeli polárkoordináták):</i> a síkban $\bar{\mathbf x}(r,\theta)=(r\cos\theta,\;r\sin\theta)$ metrikája $\bar E=1,\;\bar F=0,\;\bar G=r^2.$
      <br><i>3. lépés (illesztés):</i> válasszuk $r=u$ és $\theta=\frac{v}{2}$ cserét. Ekkor $dr^2+r^2d\theta^2=du^2+u^2\frac{dv^2}{4}=du^2+\frac{u^2}{4}dv^2,$ vagyis $E,F,G$ pontosan megegyezik. Ahogy $v$ végigmegy $0$-tól $2\pi$-ig, $\theta$ pontosan $0$-tól $\pi$-ig ($180^\circ$) fut: egy félkörlap születik.</li>
    <li><b>Ellenőrizd, hogy a katenoid és a helikoid ($a=1$) lokálisan izometrikusak.</b>
      <br><i>1. lépés:</i> a katenoid $\mathbf x(u,v)=(\cosh u\cos v,\;\cosh u\sin v,\;u)$ első alapformája $E=\cosh^2 u,\;F=0,\;G=\cosh^2 u.$
      <br><i>2. lépés:</i> a helikoid $\bar{\mathbf x}(\bar u,v)=(\bar u\cos v,\;\bar u\sin v,\;v)$ paraméterében helyettesítsük be $\bar u=\sinh u$-t. Ekkor $d\bar u=\cosh u\,du,$ és $\bar u^2+1=\sinh^2 u+1=\cosh^2 u.$
      <br><i>3. lépés (metrika):</i> $d\bar s^2=d\bar u^2+(\bar u^2+1)dv^2=\cosh^2 u\,du^2+\cosh^2 u\,dv^2.$ A két első alapforma minden pontban azonos.</li>
  </ol>
  <span class="folio">74</span>
</section>

<section class="pg chap" data-name="4-3 · A Christoffel-szimbólumok">
  <p class="kicker">4-3, a második deriváltak felbontása</p>
  <h2>Christoffel-szimbólumok: hogyan bontjuk fel a gyorsulást?</h2>
  <p class="dropcap">Minden $p$ pontban a $\{\mathbf x_u,\;\mathbf x_v,\;\mathbf N\}$ hármas bázisa a teljes $\mathbb R^3$ térnek. Ezért bármely második parciális derivált ($\mathbf x_{uu},\;\mathbf x_{uv},\;\mathbf x_{vv}$) egyértelműen felírható e három vektor lineáris kombinációjaként. A normálvektor előtti együtthatókat már ismerjük a 3. fejezetből ($e,f,g$); a két érintővektor előtti hat számot <i>Christoffel-szimbólumoknak</i> nevezzük:</p>
  <div class="formula">$$\begin{aligned}\mathbf x_{uu}&=\Gamma_{11}^1\mathbf x_u+\Gamma_{11}^2\mathbf x_v+e\,\mathbf N\\ \mathbf x_{uv}&=\Gamma_{12}^1\mathbf x_u+\Gamma_{12}^2\mathbf x_v+f\,\mathbf N\\ \mathbf x_{vv}&=\Gamma_{22}^1\mathbf x_u+\Gamma_{22}^2\mathbf x_v+g\,\mathbf N\end{aligned}$$</div>
  <p><b>A döntő észrevétel: a $\Gamma_{ij}^k$ együtthatók kizárólag $E,$ $F,$ $G$-től függenek.</b> Szorozzuk be az első egyenletet skalárisan $\mathbf x_u$-val és $\mathbf x_v$-vel (emlékezzünk, hogy $\langle\mathbf N,\mathbf x_u\rangle=\langle\mathbf N,\mathbf x_v\rangle=0$, tehát $e\,\mathbf N$ teljesen eltűnik): $\Gamma_{11}^1 E+\Gamma_{11}^2 F=\langle\mathbf x_{uu},\mathbf x_u\rangle=\frac{1}{2}E_u,$ és $\Gamma_{11}^1 F+\Gamma_{11}^2 G=\langle\mathbf x_{uu},\mathbf x_v\rangle=F_u-\frac{1}{2}E_v.$ Mivel $EG-F^2\gt 0,$ ez egyértelműen megoldható mind a hat $\Gamma_{ij}^k$-ra pusztán $E,F,G$ és első deriváltjaik ismeretében.</p>
  <p><b>Ortogonális hálón ($F\equiv 0$) a képletek különösen áttekinthetők:</b></p>
  <div class="formula">$$\begin{aligned}\Gamma_{11}^1&=\frac{E_u}{2E}, & \Gamma_{11}^2&=-\frac{E_v}{2G}, & \Gamma_{12}^1&=\frac{E_v}{2E}\\ \Gamma_{12}^2&=\frac{G_u}{2G}, & \Gamma_{22}^1&=-\frac{G_u}{2E}, & \Gamma_{22}^2&=\frac{G_v}{2G}\end{aligned}$$</div>
  <p>Egy $R=1$ gömbön ($E=1,\;G=\sin^2\theta$) például szinte minden nulla, kivéve $\Gamma_{22}^1=-\sin\theta\cos\theta$ és $\Gamma_{12}^2=\Gamma_{21}^2=\cot\theta.$</p>
  <span class="folio">75</span>
</section>

<section class="pg chap" data-name="4-3 · Gauss Theorema Egregiuma">
  <p class="kicker">4-3, a nevezetes tétel</p>
  <h2>Gauss <i>Theorema Egregiuma</i>: a görbület belső tulajdonság</h2>
  <p class="dropcap">Most jön a differenciálgeometria legmeglepőbb felismerése. Vegyük a 75. lap egyenleteit, és használjuk ki, hogy a harmadik parciális deriváltak sorrendje felcserélhető: $(\mathbf x_{uu})_v=(\mathbf x_{uv})_u.$ Ha mindkét oldalt kifejtjük a $\{\mathbf x_u,\mathbf x_v,\mathbf N\}$ bázisban, és az $\mathbf x_v$ együtthatóit egyenlővé tesszük, a $dN_p$ tagokból pont az $eg-f^2$ (vagyis $K(EG-F^2)$) jelenik meg, míg a másik oldalon <i>kizárólag a Christoffel-szimbólumok és azok deriváltjai</i> maradnak:</p>
  <div class="formula">$$\begin{aligned}&\text{Theorema Egregium (Gauss):}\\ &K\text{ kizárólag }E,F,G\text{-től és deriváltjaiktól függ.}\end{aligned}$$</div>
  <p>Ortogonális koordinátákban ($F\equiv 0$) a pontos belső képlet (egyetlen külső normálvektor nélkül):</p>
  <div class="formula">$$K=-\frac{1}{2\sqrt{EG}}\left[\frac{\partial}{\partial v}\!\left(\frac{E_v}{\sqrt{EG}}\right)+\frac{\partial}{\partial u}\!\left(\frac{G_u}{\sqrt{EG}}\right)\right]$$</div>
  <figure class="fig">${egregium}<figcaption>Balra: mivel a gömb $K=1/R^2\ne 0,$ a sík pedig $K=0,$ nem létezik torzításmentes földtérkép. Jobbra: ha a pizzát hosszában meghajlítod ($k_1\ne 0$), a nyújtásmentesség ($K=k_1k_2=0$) kikényszeríti, hogy előrefelé egyenes maradjon ($k_2=0$).</figcaption></figure>
  <p><b>Következmény:</b> minden lokális izometria pontosan megőrzi a $K$ Gauss-görbületet. A főgörbületek ($k_1,k_2$) és a középgörbület ($H$) megváltozhatnak hajlításkor (például papírlap $\to$ henger: $H=0\to \frac{1}{2R}$), de a $k_1k_2$ szorzatuk mozdíthatatlan.</p>
  <span class="folio">76</span>
</section>

<section class="pg chap" data-name="4-3 · Mainardi–Codazzi-egyenletek és Bonnet tétele">
  <p class="kicker">4-3, összeférhetőségi egyenletek</p>
  <h2>Mikor születik valódi felület hat függvényből?</h2>
  <p class="dropcap">Az 1. fejezetben láttuk, hogy két függvény ($\kappa(s)\gt 0$ és $\tau(s)$) mindig egyértelműen meghatároz egy térgörbét. Felületeknél vajon tetszőleges hat függvény ($E,F,G$ és $e,f,g$) meghatároz-e egy felületet a térben?</p>
  <p>A válasz: <i>nem</i>, mert az $(\mathbf x_{uu})_v=(\mathbf x_{uv})_u$ és $(\mathbf x_{vv})_u=(\mathbf x_{uv})_v$ azonosságok nemcsak a 76. lap Gauss-egyenletét adják ki az érintőkomponensekből, hanem az $\mathbf N$ normálkomponensből még két szigorú korlátozást is: ezek a <i>Mainardi–Codazzi-egyenletek</i>:</p>
  <div class="formula">$$\begin{aligned}e_v-f_u&=e\Gamma_{12}^1+f(\Gamma_{12}^2-\Gamma_{11}^1)-g\Gamma_{11}^2\\ f_v-g_u&=e\Gamma_{22}^1+f(\Gamma_{22}^2-\Gamma_{12}^1)-g\Gamma_{12}^2\end{aligned}$$</div>
  <p><b>Bonnet tétele (a felületelmélet alaptétele, do Carmo 4-3):</b> Ha egy egyszerűen összefüggő $U\subset\mathbb R^2$ tartományon adott hat sima függvény ($E\gt 0,\;G\gt 0,\;EG-F^2\gt 0$ és $e,f,g$), és ezek kielégítik a Gauss-egyenletet és a két Mainardi–Codazzi-egyenletet, akkor létezik olyan $\mathbf x:U\to\mathbb R^3$ reguláris felület, amelynek pontosan ezek az első és második alapformái, és ez a felület merev térbeli mozgások erejéig <i>egyértelmű</i>.</p>
  <p>Például nincs olyan felület, amelyre $E=G=1,\;F=0$ (sík metrika) és $e=g=1,\;f=0$ (gömb második alapformája), mert a Gauss-egyenlet bal oldala $0,$ míg a jobb oldal $eg-f^2=1\ne 0.$</p>
  <span class="folio">77</span>
</section>

<section class="pg chap" data-name="4-3 · Kidolgozott feladatok">
  <p class="kicker">4-3, kidolgozott feladatok</p>
  <h2>Gauss-görbület normálvektor nélkül</h2>
  <ol class="steps">
    <li><b>Számold ki az $R=2$ sugarú gömb Gauss-görbületét kizárólag a 76. lap belső képletével ($E=4,\;F=0,\;G=4\sin^2 u$), az $\mathbf N$ normálvektor használata nélkül.</b>
      <br><i>1. lépés (előtagok):</i> $\sqrt{EG}=\sqrt{16\sin^2 u}=4\sin u.$ Mivel $E=4$ állandó, $E_v=0,$ tehát az első tag eltűnik.
      <br><i>2. lépés ($G_u$ hányados):</i> $G_u=8\sin u\cos u,$ így $\frac{G_u}{\sqrt{EG}}=\frac{8\sin u\cos u}{4\sin u}=2\cos u.$
      <br><i>3. lépés (deriválás és osztás):</i> $\frac{\partial}{\partial u}(2\cos u)=-2\sin u.$ Behelyettesítve: $K=-\frac{1}{2\cdot 4\sin u}(-2\sin u)=\frac{1}{4}=0{,}25$ (pontosan $1/R^2$).</li>
    <li><b>Egy felület első alapformája $E=1,\;F=0,\;G=e^{-2u}$ (a pszeudoszféra traktrix-metrikája $a=1$-nél). Számold ki $K$-t tisztán $E$ és $G$-ből.</b>
      <br><i>1. lépés:</i> $\sqrt{EG}=e^{-u},$ $E_v=0,$ $G_u=-2e^{-2u}.$
      <br><i>2. lépés:</i> $\frac{G_u}{\sqrt{EG}}=\frac{-2e^{-2u}}{e^{-u}}=-2e^{-u},$ ennek $u$ szerinti deriváltja $+2e^{-u}.$
      <br><i>3. lépés:</i> $K=-\frac{1}{2e^{-u}}\cdot(2e^{-u})=-1$ minden pontban. Egyetlen normálvektor nélkül megkaptuk az állandó negatív görbületet.</li>
  </ol>
  <span class="folio">78</span>
</section>

<section class="pg chap" data-name="4-4 · A kovariáns derivált">
  <p class="kicker">4-4, differenciálás a felületen belül</p>
  <h2>A kovariáns derivált: hogyan derivál a hangya?</h2>
  <p class="dropcap">Tegyük fel, hogy egy $\alpha(t)$ görbe mentén a felületen viszel magaddal egy $w(t)\in T_{\alpha(t)}(S)$ érintővektort. Ha egyszerűen kiszámolod a szokásos 3D deriváltat ($\frac{dw}{dt}$), az általában <i>kilóg</i> a felület érintősíkjából (gondolj egy gömbön futó sebességvektorra: a gyorsulása befelé, a gömb középpontja felé mutat).</p>
  <figure class="fig">${kovarians}<figcaption>A kovariáns derivált ($\frac{Dw}{dt}$) a térbeli $\frac{dw}{dt}$ derivált merőleges vetülete az érintősíkra: pontosan az a változás, amelyet a felületen élő lény érzékel.</figcaption></figure>
  <p><b>Definíció:</b> a $w(t)$ vektormező $\alpha(t)$ menti <i>kovariáns deriváltja</i>, $\frac{Dw}{dt}(t),$ a $\frac{dw}{dt}(t)$ vektor $T_{\alpha(t)}(S)$ érintősíkra eső merőleges vetülete.</p>
  <p><b>Miért teljesen belső fogalom ez?</b> Írjuk fel $w(t)=a(t)\,\mathbf x_u+b(t)\,\mathbf x_v$ alakban, deriváljuk $t$ szerint, majd a 75. lap felbontásával dobjuk el a $\mathbf N$-irányú tagokat. Kizárólag a Christoffel-szimbólumok maradnak:</p>
  <div class="formula">$$\begin{aligned}\frac{Dw}{dt}&=\bigl(a'+\Gamma_{11}^1 a u'+\Gamma_{12}^1(a v'+b u')+\Gamma_{22}^1 b v'\bigr)\mathbf x_u\\ &\quad+\bigl(b'+\Gamma_{11}^2 a u'+\Gamma_{12}^2(a v'+b u')+\Gamma_{22}^2 b v'\bigr)\mathbf x_v\end{aligned}$$</div>
  <p>Mivel minden $\Gamma_{ij}^k$ kizárólag $E,F,G$-ből adódik, két izometrikus felületen a kovariáns derivált is pontosan azonos.</p>
  <span class="folio">79</span>
</section>

<section class="pg chap" data-name="4-4 · Párhuzamos eltolás és holonómia">
  <p class="kicker">4-4, egyenesen tartott nyíl görbült térben</p>
  <h2>Párhuzamos eltolás: miért fordul el a nyíl egy körút után?</h2>
  <p class="dropcap">A síkon egy vektort úgy tolsz el párhuzamosan, hogy a deriváltja nulla ($\frac{dw}{dt}=\mathbf 0$). Hajló felületen ezt nem teheted meg, mert a vektor kilépne az érintősíkból. A legjobb, amit tehetsz, hogy <i>a felületen belül nem forgatod</i>: $\frac{Dw}{dt}=\mathbf 0$ (azaz $\frac{dw}{dt}$ kizárólag $\mathbf N$ irányú).</p>
  <p><b>Alaptulajdonságok (do Carmo 4-4, 1–2. állítás):</b> ha $v(t)$ és $w(t)$ párhuzamos vektormezők $\alpha(t)$ mentén, akkor $\frac{d}{dt}\langle v,w\rangle=\langle\frac{Dv}{dt},w\rangle+\langle v,\frac{Dw}{dt}\rangle=0,$ tehát a párhuzamos eltolás <i>megőrzi a vektorok hosszát és egymással bezárt szögét</i>. Ráadásul bármely $w_0\in T_{\alpha(0)}(S)$ kezdővektorhoz pontosan egy párhuzamos mező létezik a görbe mentén.</p>
  <figure class="fig">${parhuzamos}<figcaption>Egy $R=1$ gömb $\theta_0=60^\circ$-os szélességi körén párhuzamosan körbehordozott nyíl egyetlen kör után $\Delta\varphi=2\pi(1-\cos 60^\circ)=\pi$ ($180^\circ$) szöggel elfordulva érkezik vissza.</figcaption></figure>
  <p><b>Miért nem tér vissza önmagába?</b> A síkon a párhuzamos eltolás független az úttól. Görbült felületen viszont a zárt körút végén a vektor egy $\Delta\varphi$ <i>holonómia-szöggel</i> elfordul, és a 90. lapon belátjuk, hogy $\Delta\varphi$ pontosan a körút által bezárt $\iint_R K\,dA$ összgörbülettel egyenlő.</p>
  <span class="folio">80</span>
</section>

<section class="pg chap" data-name="4-4 · Geodetikus görbület, geodetikusok és Clairaut-reláció">
  <p class="kicker">4-4, a hajló tér egyenesei</p>
  <h2>Geodetikusok: amikor a gyorsulás nem húz oldalra</h2>
  <p class="dropcap">Haladjunk állandó sebességgel ($\|\gamma'(s)\|=1$) egy $\gamma(s)$ felületi görbén. A térbeli $\gamma''(s)$ gyorsulásvektor két merőleges részre bontható: a felületre merőleges rész a <i>normálgörbület</i> ($k_n\mathbf N$), a felület érintősíkjába eső rész pedig a <i>kovariáns gyorsulás</i>:</p>
  <div class="formula">$$\frac{D\gamma'}{ds}=k_g\,(\mathbf N\times\gamma')$$</div>
  <p>Az előjeles $k_g$ szám a <i>geodetikus görbület</i>: azt méri, mennyire kanyarodik a görbe balra vagy jobbra <i>magán a felületen belül</i> (ha autót vezetsz a felületen, $k_g$ a kormány elfordítása). A 3D görbület így két négyzet összege: $\kappa^2=k_n^2+k_g^2.$</p>
  <p><b>Geodetikus görbe:</b> olyan állandó sebességű görbe, amely sehol sem kanyarodik a felületen belül: $k_g\equiv 0\iff \frac{D\gamma'}{ds}=\mathbf 0$ (azaz $\gamma''(s)$ mindenütt párhuzamos $\mathbf N$-nel). Koordinátákban ez két másodrendű egyenlet: $u''+\sum\Gamma_{ij}^1 u_i'u_j'=0$ és $v''+\sum\Gamma_{ij}^2 u_i'u_j'=0.$</p>
  <figure class="fig">${clairaut}<figcaption>Balra: hengeren minden csavarvonal (és kör, alkotó) geodetikus, mert kiterítve egyenes. Jobbra: forgásfelületen Clairaut törvénye ($r\sin\psi=c$) szabja meg, milyen közel mehet a geodetikus a tengelyhez.</figcaption></figure>
  <p><b>Clairaut-reláció:</b> forgásfelületen egy geodetikus meridiánnal bezárt $\psi$ szöge és a tengelytől való $r$ távolsága mentén $r(s)\sin\psi(s)=\text{állandó}$ (mert a forgásszimmetria miatt a perdülethez hasonló mennyiség megmarad).</p>
  <span class="folio">81</span>
</section>

<section class="pg chap" data-name="4-4 · Kidolgozott feladatok">
  <p class="kicker">4-4, kidolgozott feladatok</p>
  <h2>Szélességi kör geodetikus görbülete és Clairaut-pálya</h2>
  <ol class="steps">
    <li><b>Számold ki egy $R=1$ gömb $\theta=\theta_0$ szélességi körének $k_g$ geodetikus görbületét és a rajta párhuzamosan körbevitt vektor $\Delta\varphi$ elfordulását, majd értékeld ki $\theta_0=60^\circ$-ra.</b>
      <br><i>1. lépés (3D görbület és normálgörbület):</i> a kör sugara $r=\sin\theta_0,$ tehát térbeli görbülete $\kappa=1/\sin\theta_0.$ A kör főnormálisa vízszintesen a $z$-tengely felé mutat, míg a befelé mutató gömbnormális $\mathbf N$ az origó felé, így szögük $\frac{\pi}{2}-\theta_0.$
      <br><i>2. lépés ($k_g$ kiszámítása):</i> a 81. lapról $k_n=\kappa\sin\theta_0=1,$ így $k_g=\sqrt{\kappa^2-k_n^2}$ $=\sqrt{\frac{1}{\sin^2\theta_0}-1}=\cot\theta_0.$
      <br><i>3. lépés (holonómia):</i> a 75. lap Christoffel-szimbólumaival ($\Gamma_{12}^2=\cot\theta_0,\;\Gamma_{22}^1=-\sin\theta_0\cos\theta_0$) a meridiánhoz mért $\alpha(v)$ szög egyenlete $\alpha'(v)=-\cos\theta_0,$ egy teljes kör után az elfordulás $\Delta\varphi=2\pi(1-\cos\theta_0).$
      <br><i>4. lépés ($\theta_0=60^\circ$):</i> $k_g=\cot 60^\circ=\frac{1}{\sqrt 3}\approx 0{,}577,$ a kerület $L=2\pi\frac{\sqrt 3}{2}=\pi\sqrt 3,$ így $\int k_g\,ds=\pi,$ míg $\Delta\varphi=2\pi(1-0{,}5)=\pi$ ($180^\circ$).</li>
    <li><b>A $z=x^2+y^2$ forgásparaboloidon egy geodetikus $r_0=2$ távolságból $\psi_0=30^\circ$-os szögben indul a meridiánhoz képest. Milyen közel kerülhet a $z$-tengelyhez?</b>
      <br><i>1. lépés (Clairaut-állandó):</i> $c=r_0\sin\psi_0=2\cdot\sin 30^\circ=2\cdot 0{,}5=1{,}0.$
      <br><i>2. lépés (legkisebb sugár):</i> mivel $|\sin\psi|\le 1,$ mindig $r=c/\sin\psi\ge c=1{,}0.$ A geodetikus tehát pontosan $r_{\min}=1{,}0$-nál érinti a fordulókört ($\psi=90^\circ$), majd újra kifelé emelkedik.</li>
  </ol>
  <span class="folio">82</span>
</section>

<section class="pg chap" data-name="4-5 · A lokális Gauss–Bonnet-tétel">
  <p class="kicker">4-5, helyi görbület és peremfordulás</p>
  <h2>Lokális Gauss–Bonnet-tétel: háromszögek szögtöbblete</h2>
  <p class="dropcap">A síkon egy egyszerű zárt görbe érintővektora egy teljes körüljárás során pontosan $2\pi$-t fordul (1. fejezet, Hopf-tétel). Ha ugyanezt egy hajló felület egy egyszerű, lyukmentes $R$ tartományának szakaszonként sima $\partial R$ peremén (külső törésszögei $\theta_1,\dots,\theta_m$) végezzük el, megjelenik egy új tag: a bezárt felület összgörbülete.</p>
  <div class="formula">$$\sum_{i=1}^m\int_{s_{i-1}}^{s_i} k_g(s)\,ds+\iint_R K\,dA+\sum_{i=1}^m\theta_i=2\pi$$</div>
  <p><b>Hogyan jön ki ez?</b> Do Carmo 4-5 bizonyítása izoterm koordinátákban ($\sqrt{EG}$ segítségével) a 76. lap $K$ képletét Green síkbeli tételével peremintegrállá alakítja át: a belső $\iint_R K\,dA$ és a perem $\int k_g\,ds$ összege pontosan a koordinátakerethez mért érintőfordulás ($2\pi-\sum\theta_i$).</p>
  <figure class="fig">${haromszog3}<figcaption>Geodetikus háromszögben minden oldalon $k_g=0,$ a külső szögek $\theta_i=\pi-\alpha_i,$ így $\alpha+\beta+\gamma-\pi=\iint_T K\,dA.$ A görbületet egyetlen szögmérővel leolvashatod.</figcaption></figure>
  <p><b>A háromszög szögtöbblete.</b> Ha $R=T$ geodetikus háromszög (belső szögei $\alpha,\beta,\gamma$), akkor $k_g\equiv 0$ és $\sum\theta_i=3\pi-(\alpha+\beta+\gamma).$ Behelyettesítve azonnal megkapjuk a hangya receptjét:</p>
  <div class="formula">$$(\alpha+\beta+\gamma)-\pi=\iint_T K\,dA$$</div>
  <span class="folio">83</span>
</section>

<section class="pg chap" data-name="4-5 · A globális Gauss–Bonnet-tétel">
  <p class="kicker">4-5, geometria találkozása a topológiával</p>
  <h2>A globális Gauss–Bonnet-tétel: görbületből lyukszám</h2>
  <p class="dropcap">Most borítsunk be egy teljes zárt, kompakt, irányítható felületet (gömböt, tóruszt vagy kétlyukú fánkot) egy geodetikus háromszögeléssel, amelynek $V$ csúcsa, $E$ éle és $F$ háromszöglapja van. Írjuk fel a 83. lap lokális Gauss–Bonnet-tételét minden egyes háromszögre, és adjuk össze az összes egyenletet.</p>
  <p><b>A pontos kiejtődés (lépésről lépésre):</b></p>
  <ol class="steps">
    <li><b>Az él-integrálok eltűnnek:</b> minden belső élen kétszer megyünk végig, ellentétes irányban, így a $\int k_g\,ds$ tagok páronként kioltják egymást.</li>
    <li><b>A belső szögek összegződnek:</b> minden csúcs körül a találkozó háromszögszögek összege pontosan $2\pi,$ így az összes belső szög összege $2\pi V.$</li>
    <li><b>Összeadás:</b> $\iint_S K\,dA=\sum_{T}(\alpha_T+\beta_T+\gamma_T-\pi)=2\pi V-\pi F.$ Mivel minden háromszögnek $3$ éle van és minden él $2$ háromszöghöz tartozik, $3F=2E,$ vagyis $F=2E-2F,$ innen $2\pi V-\pi F=2\pi(V-E+F).$</li>
  </ol>
  <div class="formula">$$\iint_S K\,dA=2\pi\,\chi(S)=2\pi(2-2g)$$</div>
  <figure class="fig">${globalGB}<figcaption>A $\chi(S)=V-E+F=2-2g$ Euler-karakterisztika kizárólag a $g$ lyukak (fogantyúk) számától függ: horpadás, nyújtás nem változtatja meg az összgörbületet.</figcaption></figure>
  <p>Ez a kötet címlapjának egyenlete: bárhogy nyomkodsz meg egy gumigömböt, ahol jobban kidudorodik ($K$ nő), másutt ellapul, és $\iint K\,dA$ mindvégig hajszálpontosan $4\pi$ marad.</p>
  <span class="folio">84</span>
</section>

<section class="pg chap" data-name="4-5 · Topológiai következmények: sün és zárt geodetikusok">
  <p class="kicker">4-5, meglepő alkalmazások</p>
  <h2>Miért nem fésülhető ki a sün, és mikor metszik egymást a geodetikusok?</h2>
  <p class="dropcap">A globális Gauss–Bonnet-tétel nem csak egy szép képlet: szigorú korlátokat szab arra, mi létezhet egy zárt felületen.</p>
  <ol class="steps">
    <li><b>Nincs sehol sem eltűnő sima vektormező gömbön (Poincaré–Hopf-tétel):</b> egy kompakt felületen minden izolált szingularitással rendelkező $w$ érintő-vektormező szingularitásainak (örvények, források, nyergek) össz-indexe pontosan az Euler-karakterisztika: $\sum_i I(p_i)=\chi(S).$ Gömbön $\chi=2\ne 0,$ tehát legalább egy forgó vagy kopasz pont (a szélben legalább egy szélcsendes pont a Földön) mindig marad. Tóruszon $\chi=0,$ azt simán körbe lehet fésülni.</li>
    <li><b>Két egyszerű zárt geodetikus mindig metszi egymást $K\gt 0$ felületen (do Carmo 4-5):</b> tegyük fel, hogy egy $K\gt 0$ gömbszerű felületen két zárt geodetikus ($\Gamma_1,\Gamma_2$) nem metszené egymást. Akkor egy hengerhez hasonló $R$ sávot fognának közre, amelynek Euler-karakterisztikája $\chi(R)=0.$ A lokális Gauss–Bonnet-tétel szerint $\iint_R K\,dA=2\pi\chi(R)=0,$ ami ellentmond annak, hogy $K\gt 0$ mindenütt.</li>
    <li><b>Pozitív összgörbület tilalma több lyukon:</b> egy $g\ge 2$ lyukú felületen $\chi=2-2g\lt 0,$ ezért lehetetlen olyan alakot adni neki a térben, amelyen $K\ge 0$ mindenütt: biztosan kell rajta legyenek nyeregszerű ($K\lt 0$) részek.</li>
  </ol>
  <p>A lokális analízis ($K$) és a globális topológia ($\chi$) itt válik elválaszthatatlanná.</p>
  <span class="folio">85</span>
</section>

<section class="pg chap" data-name="4-5 · Kidolgozott feladatok">
  <p class="kicker">4-5, kidolgozott feladatok</p>
  <h2>Gömbháromszög, hiperbolikus háromszög és a tórusz integrálja</h2>
  <ol class="steps">
    <li><b>Egy $R=1$ gömbön egy geodetikus háromszög szögei $100^\circ,$ $80^\circ$ és $70^\circ;$ egy $K=-1$ pszeudoszférán egy másik háromszög szögei $30^\circ,$ $40^\circ$ és $50^\circ.$ Számold ki mindkettő területét.</b>
      <br><i>1. lépés (gömbháromszög):</i> szögösszeg $100^\circ+80^\circ+70^\circ=250^\circ.$ A szögtöbblet $250^\circ-180^\circ=70^\circ=\frac{7\pi}{18}\;\text{rad}.$ Mivel $K\equiv 1,$ a Gauss–Bonnet-tétel szerint $A=\iint_T 1\,dA=\frac{7\pi}{18}\approx 1{,}222.$ (Három $90^\circ$-os oktánsnál $270^\circ-180^\circ=90^\circ=\frac{\pi}{2},$ ami pontosan a teljes $4\pi$ gömbfelszín nyolcada.)
      <br><i>2. lépés (hiperbolikus háromszög):</i> szögösszeg $120^\circ,$ szöghiány $180^\circ-120^\circ=60^\circ=\frac{\pi}{3}\;\text{rad}.$ Mivel $K\equiv -1,$ kapjuk $-\frac{\pi}{3}=\iint_T(-1)\,dA=-A\implies A=\frac{\pi}{3}\approx 1{,}047.$</li>
    <li><b>Ellenőrizd közvetlen integrálással, hogy az $R=3,\;r=1$ tóruszon $\iint_S K\,dA=0,$ és számold ki külön a külső ($K\gt 0$) és a belső ($K\lt 0$) fél összgörbületét.</b>
      <br><i>1. lépés (integrandus egyszerűsödése):</i> az 59. lapról $K=\frac{\cos u}{3+\cos u},$ a 42. lapról pedig $dA=(3+\cos u)\,du\,dv.$ A szorzatban $(3+\cos u)$ pontosan kiesik: $K\,dA=\cos u\,du\,dv.$
      <br><i>2. lépés (külső és belső fél):</i> a külső félen ($u\in[-\pi/2,\;\pi/2]$) $\int_0^{2\pi}\int_{-\pi/2}^{\pi/2}\cos u\,du\,dv=2\pi[\sin u]_{-\pi/2}^{\pi/2}=+4\pi.$ A belső félen ($u\in[\pi/2,\;3\pi/2]$) $2\pi[\sin u]_{\pi/2}^{3\pi/2}=-4\pi.$
      <br><i>3. lépés (teljes tórusz):</i> $+4\pi+(-4\pi)=0=2\pi\chi(T^2).$</li>
  </ol>
  <span class="folio">86</span>
</section>

<section class="pg chap" data-name="4-6 · Exponenciális leképezés és a Gauss-lemma">
  <p class="kicker">4-6, geodetikus polárkoordináták</p>
  <h2>Az exponenciális leképezés és a Gauss-lemma</h2>
  <p class="dropcap">Hogyan tud egy felületen élő lény saját polárkoordináta-rendszert építeni egy $p\in S$ pont körül? Minden $v\in T_p(S)$ irányba elindít egy geodetikus görbét $\gamma_v(t)$ sebességgel $v,$ és megnézi, hová érkezik $t=1$ idő múlva. Ez az <i>exponenciális leképezés</i>:</p>
  <div class="formula">$$\exp_p(v)=\gamma_v(1)$$</div>
  <p>Mivel $\exp_p(\mathbf 0)=p$ és differenciálja az identitás ($d(\exp_p)_{\mathbf 0}=I$), az inverz függvénytétel szerint egy elég kis $\varepsilon$-sugarú körön $\exp_p:B_\varepsilon(\mathbf 0)\to S$ diffeomorfia. Az érintősík $(r,\theta)$ polárkoordinátáit így átvihetjük a felületre: ezek a <i>geodetikus polárkoordináták</i>.</p>
  <figure class="fig">${expAbra}<figcaption>Az $\exp_p$ leképezés a $T_p(S)$ sugarait sugárirányú geodetikusokba, a koncentrikus köröket pedig $r$ sugarú geodetikus körökbe viszi át, amelyek merőlegesek a sugarakra.</figcaption></figure>
  <p><b>A Gauss-lemma (do Carmo 4-6):</b> a $p$-ből induló sugárirányú geodetikusok minden pontban <i>merőlegesek</i> a konstans $r$ távolságú geodetikus körökre ($F\equiv 0$ és $E\equiv 1$). A metrika alakja tehát minden felületen egyszerűen:</p>
  <div class="formula">$$ds^2=dr^2+G(r,\theta)\,d\theta^2,\qquad \lim_{r\to 0}\sqrt{G(r,\theta)}=0,\quad \lim_{r\to 0}(\sqrt{G})_r=1$$</div>
  <span class="folio">87</span>
</section>

<section class="pg chap" data-name="4-6–4-7 · Legrövidebb utak, geodetikus kör és Minding tétele">
  <p class="kicker">4-6–4-7, távolság és állandó görbület</p>
  <h2>Miért a geodetikus a legrövidebb út (helyben)?</h2>
  <p class="dropcap">A Gauss-lemma ($ds^2=dr^2+G\,d\theta^2$) azonnal megmagyarázza a geodetikusok leghíresebb tulajdonságát. Ha bármely $\alpha(t)=(r(t),\theta(t))$ görbe eljut $p$-ből ($r=0$) egy $r=r_0$ sugarú geodetikus körig, akkor a hossza:</p>
  <div class="formula">$$L(\alpha)=\int_0^1\sqrt{(r')^2+G\,(\theta')^2}\,dt\ge\int_0^1 |r'(t)|\,dt\ge r_0$$</div>
  <p>Egyenlőség pontosan akkor áll fenn, ha $\theta'\equiv 0$ és $r'\ge 0,$ azaz a sugárirányú geodetikus mentén. <i>Elég kis környezetben minden geodetikus a legrövidebb összekötő út két pont között.</i> Nagy távolságon ez megszakadhat: a gömbön a főkör a déli póluson (antipodális ponton) túl már hosszabb, mint a másik irányú főkörív.</p>
  <figure class="fig">${korKerulet}<figcaption>A $K$ görbület közvetlenül leolvasható egy kis $r$ sugarú geodetikus kör $C(r)$ kerületéből: gömbön kisebb, nyergen nagyobb $2\pi r$-nél ($r=0{,}5$-nél $3{,}012\lt 3{,}142\lt 3{,}274$).</figcaption></figure>
  <p><b>A görbület és a kör kerülete (Bertrand–Diquet–Puiseux):</b> a $ds^2=dr^2+G\,d\theta^2$ metrikából Taylor-sorral adódik $C(r)=2\pi r\bigl(1-\frac{K(p)}{6}r^2+O(r^4)\bigr).$ Ha $K$ állandó, $G(r)$ egyértelműen meghatározott ($R^2\sin^2(r/R)$ vagy $r^2$ vagy $a^2\sinh^2(r/a)$): ebből következik <b>Minding tétele</b>, amely szerint bármely két, azonos konstans $K$ görbületű felület lokálisan izometrikus.</p>
  <span class="folio">88</span>
</section>

<section class="pg chap" data-name="4-6–4-7 · Kidolgozott feladatok">
  <p class="kicker">4-6–4-7, kidolgozott feladatok</p>
  <h2>Geodetikus kör kerülete és Minding tétele</h2>
  <ol class="steps">
    <li><b>Egy $R=1$ sugarú gömbön ($K=+1$), a síkon ($K=0$) és egy $a=1$ pszeudoszférán ($K=-1$) mérjük meg az $r=0{,}5$ geodetikus sugarú kör kerületét, és vessük össze a $\frac{K}{6}r^2$ közelítéssel.</b>
      <br><i>1. lépés (pontos képletek):</i> gömbön $C_{\text{g}}(r)=2\pi\sin r,$ síkon $C_{\text{s}}(r)=2\pi r,$ pszeudoszférán $C_{\text{h}}(r)=2\pi\sinh r.$
      <br><i>2. lépés (kiértékelés $r=0{,}5$-re):</i> $C_{\text{g}}(0{,}5)=2\pi\sin 0{,}5\approx 3{,}012;$ $C_{\text{s}}(0{,}5)=\pi\approx 3{,}142;$ $C_{\text{h}}(0{,}5)=2\pi\sinh 0{,}5\approx 3{,}274.$
      <br><i>3. lépés (közelítés ellenőrzése):</i> $1-\frac{1}{6}(0{,}5)^2=1-\frac{1}{24}=0{,}9583,$ amivel $3{,}142\cdot 0{,}9583=3{,}011$ (három tizedesjegyig pontos); a negatív görbületnél $1+\frac{1}{24}=1{,}0417\implies 3{,}273.$</li>
    <li><b>Milyen mértékben tér el a gömbön egy $r$-sugarú kör területe a síkbeli $\pi r^2$-től? Vezesd le a $ds^2=dr^2+\sin^2 r\,d\theta^2$ polármetrikából.</b>
      <br><i>1. lépés (integrál):</i> $\sqrt{EG}=\sin r,$ így $A(r)=\int_0^{2\pi}\int_0^r\sin\rho\,d\rho\,d\theta=2\pi(1-\cos r).$
      <br><i>2. lépés (Taylor-sor):</i> $\cos r=1-\frac{r^2}{2}+\frac{r^4}{24}-\dots,$ innen $A(r)=\pi r^2\bigl(1-\frac{1}{12}r^2+O(r^4)\bigr).$ A terület hiánya $K(p)/12\cdot r^2$ arányú.</li>
  </ol>
  <span class="folio">89</span>
</section>

<section class="pg chap" data-name="4. fejezet · Együttes mélyítés: a holonómia értelme">
  <p class="kicker">4-4–4-5, összekapcsolás</p>
  <h2>Miért egyenlő a holonómia a bezárt összgörbülettel?</h2>
  <p class="dropcap">A 80. lapon kiszámoltuk, hogy egy gömb $\theta_0$ szélességi körén párhuzamosan körbehordozott nyíl $\Delta\varphi=2\pi(1-\cos\theta_0)$ szöggel fordul el; a 83. lapon pedig kiderült, hogy ugyanez a szám a bezárt gömbsüveg $\iint_R K\,dA$ összgörbülete. Véletlen egybeesés ez?</p>
  <p><b>Egyáltalán nem, ez általános törvény.</b> Legyen $\gamma(s)$ egy egyszerű, zárt, sima görbe egy felületen, amely egy $R$ tartományt zár közre, és toljunk el mellette párhuzamosan egy $w(s)$ egységvektort. Jelölje $\psi(s)$ a $w(s)$ és a görbe $\gamma'(s)$ érintővektora közti szöget.</p>
  <p>Mivel $w(s)$ párhuzamos ($\frac{Dw}{ds}=\mathbf 0$), a szög változási sebessége pontosan az érintővektor elfordulásának ellentettje: $\frac{d\psi}{ds}=-k_g(s).$ Integráljuk ezt a teljes zárt perem mentén:</p>
  <div class="formula">$$\psi(L)-\psi(0)=-\oint_{\partial R} k_g(s)\,ds$$</div>
  <p>Másrészt a 83. lap lokális Gauss–Bonnet-tétele sima zárt peremre (nincs törésszög, $\sum\theta_i=0$) azt mondja, hogy $\oint_{\partial R} k_g\,ds=2\pi-\iint_R K\,dA.$ Behelyettesítve ($2\pi$ teljes fordulat modulo eltűnik):</p>
  <div class="formula">$$\Delta\varphi\equiv\iint_R K\,dA \pmod{2\pi}$$</div>
  <p>Így a hangya egyetlen bezárt körút végén a saját iránytűje elfordulásából leolvassa a körbezárt terület teljes Gauss-görbületét, külső tér és háromszögelés nélkül is.</p>
  <span class="folio">90</span>
</section>

<section class="pg chap" data-name="Fizikai kitérő · A Foucault-inga és a relativitás">
  <p class="kicker">Fizikai kitérő, párhuzamos eltolás a valóságban</p>
  <h2>A Foucault-inga mint élő párhuzamos eltolás</h2>
  <p class="dropcap">Ha egy nehéz ingát egy csarnok mennyezetére függesztesz (a gravitáció mindig a Föld középpontja felé húz, tehát merőleges a felszínre, $\mathbf N$ irányú), az inga lengéssíkjára nem hat érintőirányú forgatónyomaték. Ahogy a Föld 24 óra alatt megfordul a tengelye körül, a csarnok padlója végigviszi az ingát a $\lambda$ földrajzi szélességi körön ($\theta_0=90^\circ-\lambda$), miközben a lengéssík <i>párhuzamosan eltolódik</i> a gömb felszínén.</p>
  <figure class="fig">${foucaultAbra}<figcaption>Egyetlen 24 órás fordulat alatt a lengéssík pontosan a bezárt gömbsüveg $\Delta\varphi=360^\circ\sin\lambda$ holonómiájával fordul el (a csillagnap $23{,}93$ órájához képest a 24 órás kerekítés $0{,}3\%$ eltérést ad).</figcaption></figure>
  <p>Budapesten ($\lambda\approx 47{,}5^\circ$) a napi elfordulás $360^\circ\cdot\sin 47{,}5^\circ\approx 265{,}4^\circ$ (óránként $11{,}06^\circ$), így egy teljes $360^\circ$-os körbefordulás $24/\sin 47{,}5^\circ\approx 32{,}6$ óráig tart. Az Egyenlítőn ($\lambda=0^\circ$, főkör, $k_g=0$) az inga egyáltalán nem fordul el; a póluson ($\lambda=90^\circ$) pontosan $360^\circ$-ot fordul 24 óra alatt.</p>
  <div class="callout">
    <p class="kicker">Út az általános relativitáselmélethez</p>
    <p>Einstein 1915-ben pontosan e fejezet három eszközét (metrikus tenzor, Christoffel-szimbólumok, geodetikusok és belső görbület) emelte át 4D téridőre: a szabadon eső bolygók és fénysugarak nem „erő” hatására hajlanak el, hanem a tömeg által meggörbített téridő geodetikusain haladnak.</p>
  </div>
  <span class="folio">91</span>
</section>

<section class="pg chap" data-name="4. fejezet · Összekötő feladat">
  <p class="kicker">4. fejezet, összekötő feladat</p>
  <h2>A $60^\circ$-os gömbsüveg négy szemmel</h2>
  <p class="dropcap">Tekintsük az $R=1$ egységgömb északi gömbsüvegét a $\theta_0=60^\circ$ szélességi körig ($0\le\theta\le\pi/3$). Kössük össze rajta a fejezet négy fő tételét egyetlen közös ellenőrzésben.</p>
  <ol class="steps">
    <li><b>Belső Gauss-görbület (76. lap).</b> A metrika $E=1,\;F=0,\;G=\sin^2\theta.$ A belső képletből $\sqrt{EG}=\sin\theta,$ $G_\theta=2\sin\theta\cos\theta,$ így $K=-\frac{1}{2\sin\theta}(2\cos\theta)'=+1,$ külső normálvektor nélkül.</li>
    <li><b>A süveg összgörbülete (35., 84. lap).</b> A gömbsüveg felszíne $A=\int_0^{2\pi}\int_0^{\pi/3}\sin\theta\,d\theta\,d\varphi=2\pi(1-\cos 60^\circ)=2\pi\cdot 0{,}5=\pi.$ Mivel $K\equiv 1,$ kapjuk $\iint_R K\,dA=\pi.$</li>
    <li><b>Perem geodetikus görbülete (82. lap).</b> A $\theta_0=60^\circ$ peremkörön $k_g=\cot 60^\circ=\frac{1}{\sqrt 3}\approx 0{,}577,$ kerülete $L=2\pi\sin 60^\circ=\pi\sqrt 3.$ Az integrál $\oint k_g\,ds=\frac{1}{\sqrt 3}\cdot\pi\sqrt 3=\pi.$</li>
    <li><b>Gauss–Bonnet és holonómia (83., 90. lap).</b> Összeadva a két integrált: $\oint k_g\,ds+\iint_R K\,dA=\pi+\pi=2\pi$ (mivel a perem sima, nincs törésszög). A párhuzamosan körbevitt nyíl holonómiája pontosan $\Delta\varphi=\iint_R K\,dA=\pi$ ($180^\circ$).</li>
  </ol>
  <span class="folio">92</span>
</section>

<section class="pg chap" data-name="4. fejezet · Összegzés">
  <p class="kicker">4. fejezet, összegzés</p>
  <h2>A belső geometria eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben bebizonyítottuk, hogy a felület görbületének legmélyebb része teljesen belülről, a térkép első alapformájából leolvasható. A hét alapkő az alábbi táblázatban áll össze.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td>Izometria</td><td>$E=\bar E,\;F=\bar F,\;G=\bar G$</td><td>Nyújtásmentes hajlítás</td></tr>
      <tr><td>Konform lap</td><td>$\bar E=\lambda^2 E,$ $\bar F=\lambda^2 F$</td><td>Szögtartó leképezés</td></tr>
      <tr><td>Christoffel</td><td>$\Gamma_{ij}^k$ csak $E,F,G$-ből</td><td>Belső gyorsulás együtthatói</td></tr>
      <tr><td>Theorema Egr.</td><td>$K=K(E,F,G)$</td><td>$K$ izometriánál változatlan</td></tr>
      <tr><td>Párh. eltolás</td><td>$\frac{Dw}{dt}=\mathbf 0,$ $\Delta\varphi=\iint K\,dA$</td><td>Holonómia méri a görbületet</td></tr>
      <tr><td>Geodetikus</td><td>$k_g\equiv 0,$ $r\sin\psi=c$</td><td>Helyben legrövidebb görbe</td></tr>
      <tr><td>Gauss–Bonnet</td><td>$\iint_S K\,dA=2\pi\,\chi(S)$</td><td>Görbület és topológia hídja</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> A 4. fejezet végén már belekóstoltunk a globális eredményekbe ($\chi(S)$ és a két zárt geodetikus). Az utolsó, 5. fejezetben a teljes felület nagy léptékű viselkedését vizsgáljuk: a teljességet (Hopf–Rinow), a Jacobi-mezőket (amelyek a káoszhoz is kapcsolódnak) és a merevséget.</p>
  <span class="folio">93</span>
</section>

<section class="pg chap" data-name="4. fejezet · Feladatbank">
  <p class="kicker">4. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Kúp kiterítése.</b> Mekkora középponti szögű körcikket ad a $\sin\alpha=0{,}6$ félnyílásszögű kúp kiterítése?
      <br><i>Ellenőrzés:</i> $360^\circ\cdot 0{,}6=216^\circ$ ($1{,}2\pi\;\text{rad}$).</li>
    <li><b>Belső $K$ sztereografikus metrikából.</b> A gömb sztereografikus metrikája $E=G=\frac{4}{(1+u^2+v^2)^2},\;F=0.$ Mit ad a 76. lap képlete?
      <br><i>Ellenőrzés:</i> minden $(u,v)$-ben $K=+1,$ mert $\Delta\ln\frac{2}{1+u^2+v^2}=-\frac{4}{(1+u^2+v^2)^2}.$</li>
    <li><b>Párhuzamos eltolás $\theta_0=30^\circ$-on.</b> Mekkora a holonómia ($\Delta\varphi$) és a $k_g$ geodetikus görbület az $R=1$ gömb $\theta_0=30^\circ$-os szélességi körén?
      <br><i>Ellenőrzés:</i> $k_g=\cot 30^\circ=\sqrt 3\approx 1{,}732;$ $\Delta\varphi=2\pi(1-\frac{\sqrt 3}{2})\approx 0{,}842\;\text{rad}$ ($48{,}2^\circ$).</li>
    <li><b>Foucault-inga a $30^\circ$ szélességen.</b> Hány fokot fordul el az inga lengéssíkja 24 óra alatt, és hány óra egy teljes kör?
      <br><i>Ellenőrzés:</i> $360^\circ\sin 30^\circ=180^\circ$/nap; teljes fordulat $24/0{,}5=48{,}0$ óra.</li>
    <li><b>Háromlyukú felület összgörbülete.</b> Mennyi $\iint_S K\,dA$ egy kompakt, irányítható, $g=3$ lyukú felületen?
      <br><i>Ellenőrzés:</i> $\chi=2-2\cdot 3=-4,$ tehát $\iint_S K\,dA=2\pi(-4)=-8\pi.$</li>
  </ol>
  <span class="folio">94</span>
</section>

<section class="pg chap" data-name="Kísérlet · A hangya és a nyíl (útmutató)">
  <p class="kicker">4. fejezet, interaktív kísérlet</p>
  <h2>Mérd meg a gömb görbületét belülről</h2>
  <p class="dropcap">A szemközti laborban a 4. fejezet három kísérletét próbálhatod ki közvetlenül az egységgömbön. Balra a belső mérőműszer (iránytű, szögösszeg-sáv vagy ingapadló), jobbra maga a 3D gömb látható.</p>
  <ol class="steps">
    <li><b>Párhuzamos eltolás:</b> állítsd a <i>pólustáv $\theta_0$</i> csúszkát $60^\circ$-ra, majd húzd végig a <i>körút ($t$)</i> csúszkát $0\%$-tól $100\%$-ig (vagy nyomd meg az <i>Indít</i> gombot). Figyeld meg, hogy a vörös nyíl pontosan $180^\circ$-kal elfordulva tér vissza, és a holonómia ($\Delta\varphi$) radiánban pontosan megegyezik a bezárt süveg $\iint K\,dA$ területével.</li>
    <li><b>Egyenlítő próba:</b> húzd $\theta_0$-t közel $85^\circ$-ra (az egyenlítőhöz). Látod, hogy $k_g\to 0$ (az egyenlítő geodetikus), de $\Delta\varphi\to 360^\circ$: egy teljes félgömb összgörbülete $2\pi.$</li>
    <li><b>Geodetikus háromszög:</b> válts a második módra, állítsd $\alpha=90^\circ$-ra és $\theta_1=90^\circ$-ra: megkapod a három derékszögű oktánst ($270^\circ,$ $+90^\circ$ többlet, terület $\pi/2\approx 1{,}57$).</li>
    <li><b>Foucault-inga:</b> válts a harmadik módra (alapból Budapest, $\lambda=47{,}5^\circ$). Indítsd el a 24 órás fordulatot, majd nézd meg $\lambda=0^\circ$-nál (Egyenlítő: nincs elfordulás) és $\lambda=90^\circ$-nál (Északi-sark: pontosan $360^\circ$/nap).</li>
  </ol>
  <span class="folio">95</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A hangya és a nyíl">
  <div class="demo-head"><h3>A hangya és a nyíl</h3><span>Párhuzamos eltolás, háromszög és Foucault-inga</span></div>
  <div class="demo" data-demo="docarmo-d">
    <div class="dcv"><canvas aria-label="Balra belső iránytű vagy szögtöbblet, jobbra 3D gömb párhuzamosan eltolt nyíllal vagy geodetikus háromszöggel"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kísérlet módja">
        <button class="chip on" type="button" data-mode="par">Párhuzamos</button>
        <button class="chip" type="button" data-mode="tri">Háromszög</button>
        <button class="chip" type="button" data-mode="foucault">Foucault</button>
        <button class="chip" type="button" data-anim>Indít</button>
      </div>
      <div class="rowc"><label for="dc4-p" data-lp>pólustáv θ₀</label><input id="dc4-p" type="range" data-k="p" min="0" max="1" step="0.01" value="0.60"><span class="val" data-v="p">60°</span></div>
      <div class="rowc"><label for="dc4-t" data-lt>körút (t)</label><input id="dc4-t" type="range" data-k="t" min="0" max="1" step="0.01" value="0.75"><span class="val" data-v="t">75%</span></div>
      <div class="readout"><span><span data-l1>holonómia Δφ:</span> <b data-r1>—</b></span><span><span data-l2>∬K dA:</span> <b data-r2>—</b></span><span><span data-l3>geod. k_g:</span> <b data-r3>—</b></span><span><span data-l4>aktuális szög:</span> <b data-r4>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany a kezdőirány vagy a szélességi kör, vörös az eltolt nyíl (illetve a geodetikus háromszög és az inga lengéssíkja).</p>
  <span class="folio">96</span>
</section>
`,4);
}
