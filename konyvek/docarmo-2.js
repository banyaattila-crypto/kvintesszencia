'use strict';
/* IV. kötet (do Carmo), 2. fejezet: Reguláris felületek (23–46. lap) */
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

/* 23. lap: Térképezés U -> S (síkbeli négyzet hajló felületre) */
const nyito2=(()=>{
 const P=(u,v)=>{
  const z=.32*Math.sin(u*1.7)*Math.cos(v*1.4)-.22*(u*u+v*v);
  return[336+u*74-v*36,88-v*22-u*12-z*52];
 };
 let mesh='';
 for(let i=-2;i<=2;i++){
  const s=i*.42;
  mesh+=gorbe(t=>P(t,s),-1,1,24,K,.85);
  mesh+=gorbe(t=>P(s,t),-1,1,24,K,.85);
 }
 const p0=P(.25,.15),pu=P(.85,.15),pv=P(.25,.75);
 return svg(468,148,
  `${fc(24,18,'PARAMÉTERSÍK U ⊂ ℝ²')}${fc(246,18,'FELÜLET S ⊂ ℝ³')}`
 +`<rect x="34" y="34" width="108" height="92" rx="4" style="fill:rgba(133,96,34,.08);stroke:#856022;stroke-width:1.3"/>`
 +vonal('M56 34V126M78 34V126M100 34V126M122 34V126M34 52H142M34 71H142M34 90H142M34 108H142',K,.65)
 +pont(98,74,3.4,V)+ft(106,70,'q=(u,v)')
 +ft(146,128,'u')+ft(26,38,'v','end')
 +nyil(154,78,224,78,V,1.8)+fl(189,70,'x(u,v)','middle')
 +mesh
 +gorbe(t=>P(t,.15),-1,1,24,A,1.7)+gorbe(t=>P(.25,t),-1,1,24,V,1.7)
 +nyil(p0[0],p0[1],pu[0],pu[1],A,2.0)+nyil(p0[0],p0[1],pv[0],pv[1],V,2.0)
 +pont(p0[0],p0[1],3.6,V)+fl(p0[0]+14,p0[1]-17,'p = x(q)'));
})();

/* 24. lap: Két elrontott eset: kúp csúcsa és nyolcas önmetszés */
const hibasFel=(()=>{
 /* bal: kúp */
 let kup='';
 kup+=vonal('M54 34L114 114L174 34',V,2.0);
 kup+=`<ellipse cx="114" cy="34" rx="60" ry="13" style="fill:rgba(140,29,29,.08);stroke:#8c1d1d;stroke-width:1.4"/>`;
 kup+=vonal('M78 66L114 114L150 66',K,.8,SZ);
 kup+=pont(114,114,4,V)+fl(114,134,'csúcs: nincs érintősík','middle');
 /* jobb: nyolcas keresztmetszetű henger */
 const f8=(t,z)=>[344+68*Math.sin(t),98-36*Math.sin(t)*Math.cos(t)-z];
 const d0=gorbe(t=>f8(t,0),0,T,80,V,2.0);
 const d1=gorbe(t=>f8(t,46),0,T,80,V,1.5);
 return svg(468,148,
  `${fc(24,16,'KÚP (NEM SIMA A CSÚCSBAN)')}${fc(252,16,'ÖNMETSZŐ HENGER')}`
 +kup+d0+d1
 +vonal('M276 98V52M412 98V52M344 98V52',K,1.0,SZ)
 +pont(344,98,3.8,A)+pont(344,52,3.8,A)
 +fl(344,134,'metszésvonal: nem homeomorfia','middle'));
})();

/* 25. lap: Sztereografikus vetítés keresztmetszete (északi pólusból) */
const sztereo=(()=>{
 const cx=234,cy=86,R=52;
 /* N=(0,1), P=(cos a, sin a) a=20 fok -> (0.94, 0.34), egyenlítői metszés u = x/(1-z) = 1.42 */
 const px=cx+R*.80,py=cy-R*.60;
 /* egyenes N=(cx,cy-R)-ből P-n át az y=cy egyenlítői síkig: t = 1/(1-0.60) = 2.5 -> ux = cx + R*2.0 */
 const ux=cx+R*2.0;
 return svg(468,154,
  `${fc(24,16,'SZTEREOGRAFIKUS VETÍTÉS (METSZET)')}`
 +vonal(`M44 ${cy}H434`,K,1.2)+ft(438,cy-8,'z = 0 (u,v sík)','end')
 +vonal(`M${cx} 20V146`,K,.9,SZ)+ft(cx+6,26,'z')
 +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.6"/>`
 +vonal(`M${cx} ${cy-R}L${ux} ${cy}`,V,1.8)
 +vonal(`M${px} ${py}V${cy}`,A,1.1,SZ)
 +pont(cx,cy-R,3.6,V)+fl(cx-8,cy-R-4,'N=(0,0,1)','end')
 +pont(px,py,3.8,A)+fl(px+9,py-9,'p=(x,y,z)')
 +pont(ux,cy,3.8,V)+fl(ux,cy+16,'(u,v,0)','middle')
 +pont(cx,cy+R,3,K)+ft(cx-8,cy+R+8,'S=(0,0,−1)','end')
 +ft(cx+22,cy+14,'1','middle'));
})();

/* 26. lap: Hiperboloid család z^2 - x^2 - y^2 = a (a>0, a=0, a<0) */
const hiperboloid=(()=>{
 const box=(x0,ttl,body)=>`${fc(x0,16,ttl)}${body}`;
 /* a > 0: kétköpenyű */
 const b1=vonal('M78 24V138M28 82H128',K,.7)
  +gorbe(t=>[78+t*36,82-Math.sqrt(18*18+(t*36)**2)],-1,1,40,V,2.0)
  +gorbe(t=>[78+t*36,82+Math.sqrt(18*18+(t*36)**2)],-1,1,40,V,2.0)
  +ft(78,144,'kétköpenyű (sima)','middle');
 /* a = 0: kúp */
 const b2=vonal('M234 24V138M184 82H284',K,.7)
  +vonal('M192 40L276 124M276 40L192 124',A,2.0)
  +pont(234,82,4.2,V)+ft(234,144,'kúp: ∇f(0)=0','middle');
 /* a < 0: egyköpenyű */
 const b3=vonal('M390 24V138M340 82H440',K,.7)
  +gorbe(t=>[390-Math.sqrt(18*18+(t*42)**2),82+t*42],-1,1,40,V,2.0)
  +gorbe(t=>[390+Math.sqrt(18*18+(t*42)**2),82+t*42],-1,1,40,V,2.0)
  +ft(390,144,'egyköpenyű (sima)','middle');
 return svg(468,150,
  box(34,'a > 0 (REGULÁRIS)',b1)+box(188,'a = 0 (KRITIKUS)',b2)+box(340,'a < 0 (REGULÁRIS)',b3));
})();

/* 28. lap: Paramétercsere h = y^{-1} o x diagram */
const paramCsere=(()=>{
 return svg(468,150,
  `${fc(24,18,'ELSŐ TÉRKÉP U')}${fc(190,18,'FELÜLET S')}${fc(344,18,'MÁSODIK TÉRKÉP V')}`
 +`<rect x="24" y="34" width="96" height="72" rx="6" style="fill:rgba(133,96,34,.09);stroke:#856022;stroke-width:1.4"/>`
 +pont(72,70,3.5,V)+ft(72,88,'(u, v)','middle')
 +`<ellipse cx="234" cy="68" rx="66" ry="36" style="fill:rgba(140,29,29,.07);stroke:#241c14;stroke-width:1.5"/>`
 +`<ellipse cx="234" cy="68" rx="34" ry="20" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.3;stroke-dasharray:4 3"/>`
 +pont(234,68,3.8,V)+fl(234,58,'p','middle')
 +`<rect x="348" y="34" width="96" height="72" rx="6" style="fill:rgba(36,28,20,.06);stroke:#241c14;stroke-width:1.4"/>`
 +pont(396,70,3.5,V)+ft(396,88,'(ū, v̄)','middle')
 +nyil(124,64,164,64,A,1.7)+fl(144,54,'x','middle')
 +nyil(344,64,304,64,K,1.7)+fl(324,54,'y','middle')
 +`<path d="M98 112Q234 146 370 112" style="fill:none;stroke:#8c1d1d;stroke-width:2"/>`
 +nyil(362,114,372,111,V,2.0)
 +fl(234,142,'h = y⁻¹ ∘ x  (sima, det dh ≠ 0)','middle'));
})();

/* 29. lap: Érintősík T_p(S), görbe érintővektora, x_u, x_v és N */
const erintosik=(()=>{
 const P=(u,v)=>{
  const z=-.35*(u*u+v*v);
  return[234+u*92-v*44,96-v*24-u*12-z*60];
 };
 let mesh='';
 for(let i=-2;i<=2;i++){
  const s=i*.42;
  mesh+=gorbe(t=>P(t,s),-1,1,24,K,.8);
  mesh+=gorbe(t=>P(s,t),-1,1,24,K,.8);
 }
 /* érintősík a csúcsban (0,0,0): vízszintes sík z=0 */
 const Tpt=(u,v)=>[234+u*92-v*44,96-v*24-u*12];
 const c1=Tpt(-.65,-.65),c2=Tpt(.65,-.65),c3=Tpt(.65,.65),c4=Tpt(-.65,.65);
 const p0=Tpt(0,0),pu=Tpt(.52,0),pv=Tpt(0,.52),pw=Tpt(.42,.36);
 return svg(468,154,
  `${fc(24,18,'ÉRINTŐSÍK Tₚ(S) ÉS EGYSÉGNORMÁLIS N')}`
 +mesh
 +`<polygon points="${c1} ${c2} ${c3} ${c4}" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.3"/>`
 +gorbe(t=>P(t*.72,t*.62),-1,1,30,V,1.8)
 +nyil(p0[0],p0[1],pu[0],pu[1],A,2.0)+fl(pu[0]+8,pu[1]+10,'xᵤ')
 +nyil(p0[0],p0[1],pv[0],pv[1],K,2.0)+fl(pv[0]-10,pv[1]-6,'xᵥ','end')
 +nyil(p0[0],p0[1],pw[0],pw[1],V,2.1)+fl(pw[0]+8,pw[1]-6,'α′(0)=u′xᵤ+v′xᵥ')
 +nyil(p0[0],p0[1],p0[0],p0[1]-58,V,2.2)+fl(p0[0]+8,p0[1]-52,'N')
 +pont(p0[0],p0[1],3.8,V)+ft(p0[0]-12,p0[1]+14,'p','end'));
})();

/* 33. lap: Három alapfelület metrikája (Henger, Gömb, Helikoid) */
const haromMetr=(()=>{
 /* 1. Henger */
 const b1=fc(26,16,'HENGER (E=R², G=1)')
  +`<ellipse cx="78" cy="40" rx="34" ry="10" style="fill:none;stroke:#241c14;stroke-width:1.4"/>`
  +`<path d="M44 40V116A34 10 0 0 0 112 116V40" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
  +`<rect x="68" y="68" width="20" height="22" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.5"/>`
  +ft(78,142,'nem torzul','middle');
 /* 2. Gömb */
 const b2=fc(176,16,'GÖMB (G=R² sin²θ)')
  +`<circle cx="234" cy="78" r="44" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
  +`<ellipse cx="234" cy="78" rx="44" ry="11" style="fill:none;stroke:#786c5c;stroke-width:1;stroke-dasharray:3 3"/>`
  +`<ellipse cx="234" cy="52" rx="35" ry="8" style="fill:none;stroke:#786c5c;stroke-width:1"/>`
  +`<rect x="224" y="70" width="20" height="16" style="fill:rgba(140,29,29,.20);stroke:#8c1d1d;stroke-width:1.4"/>`
  +`<rect x="229" y="45" width="10" height="14" style="fill:rgba(140,29,29,.34);stroke:#8c1d1d;stroke-width:1.5"/>`
  +ft(234,142,'pólusnál összeszűkül','middle');
 /* 3. Helikoid */
 let hel='';
 const H=(u,v)=>[392+u*38*Math.cos(v),118-v*15-u*12*Math.sin(v)];
 for(let i=0;i<=8;i++){const v=i*.65;hel+=vonal(`M${H(-1,v)}L${H(1,v)}`,K,.85)}
 hel+=gorbe(v=>H(1,v),0,5.2,50,V,1.8)+gorbe(v=>H(-1,v),0,5.2,50,A,1.5)+vonal('M392 122V32',K,1.1,SZ);
 const b3=fc(334,16,'HELIKOID (G=u²+a²)')+hel+ft(392,142,'kifelé nyúlik','middle');
 return svg(468,150,b1+b2+b3);
})();

/* 34. lap: Loxodróma gömbön: állandó beta szög minden délkörrel */
const loxodroma=(()=>{
 const cx=128,cy=87,R=48;
 const proj=(th,ph)=>[cx+R*Math.sin(th)*Math.sin(ph),cy-R*Math.cos(th)];
 let merid='';
 for(let k=-2;k<=2;k++){
  const ph=k*.55;
  merid+=gorbe(th=>proj(th,ph),.04,Math.PI-.04,36,K,.8);
 }
 /* loxodróma beta=60 fok: phi = tan(beta)*ln(tan(th/2)) */
 const tb=Math.tan(Math.PI/3);
 let lox='';
 const pts=[];
 for(let i=0;i<=90;i++){
  const th=.12+(Math.PI/2-.12)*i/90;
  const ph=-tb*Math.log(Math.tan(th/2));
  if(Math.cos(ph)>-0.05)pts.push(proj(th,ph));
 }
 /* rajzoljuk a gömb elülső felén futó ágat */
 const front=gorbe(th=>{const ph=-.85*Math.log(Math.tan(th/2));return proj(th,ph)},.15,Math.PI/2,70,V,2.1);
 /* jobb oldalon kiterített (phi, ln tan) síkon egyenes */
 return svg(468,150,
  `${fc(24,16,'LOXODRÓMA A GÖMBÖN')}${fc(256,16,'MERCATOR-KOORDINÁTÁKBAN')}`
 +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.5"/>`
 +`<ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="13" style="fill:none;stroke:#786c5c;stroke-width:.9;stroke-dasharray:3 3"/>`
 +merid+front
 +pont(cx,cy-R,3.5,V)+fl(cx+8,cy-R-2,'pólus (véges L)')
 +teng(264,448,128,134,26,274)
 +vonal('M312 128V34M356 128V34M400 128V34',K,.8,SZ)
 +vonal('M274 128L428 34',V,2.2)
 +fl(376,78,'állandó β szög')
 +ft(446,142,'φ','end')+ft(260,32,'y(θ)','end'));
})();

/* 35. lap: Felszín elem: du x dv -> x_u du x x_v dv paralelogramma */
const felszinElem=(()=>{
 return svg(468,144,
  `${fc(24,16,'TÉGLALAP A TÉRKÉPEN')}${fc(236,16,'PARALELOGRAMMA A FELÜLETEN')}`
 +`<rect x="46" y="42" width="66" height="66" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.6"/>`
 +ft(79,124,'du','middle')+ft(36,78,'dv','end')+fl(79,78,'du·dv','middle')
 +nyil(134,74,206,74,V,1.8)+fl(170,64,'dx','middle')
 +`<polygon points="248,112 362,96 406,36 292,52" style="fill:rgba(140,29,29,.14);stroke:#8c1d1d;stroke-width:1.6"/>`
 +nyil(248,112,362,96,A,2.1)+fl(312,118,'xᵤ du','middle')
 +nyil(248,112,292,52,K,2.1)+fl(254,74,'xᵥ dv','end')
 +fl(332,76,'√(EG−F²) du dv','middle'));
})();

/* 38. lap: Möbius-szalag és a megforduló normálvektor */
const mobiusAbra=(()=>{
 const cx=234,cy=80;
 const M=(u,v)=>{
  const R=1.05,r=R+u*Math.cos(v/2),x=r*Math.cos(v),y=r*Math.sin(v),z=u*Math.sin(v/2);
  return[cx+x*112-y*38,cy-z*82+y*28];
 };
 let mesh='';
 for(let i=0;i<=24;i++){
  const v=T*i/24;
  mesh+=vonal(`M${M(-.36,v)}L${M(.36,v)}`,K,.85);
 }
 const edge1=gorbe(v=>M(.36,v),0,T,80,A,1.8);
 const edge2=gorbe(v=>M(-.36,v),0,T,80,A,1.8);
 const mid=gorbe(v=>M(0,v),0,T,80,V,1.6);
 /* normálvektor v=0-nál felfelé, v=2pi-nél lefelé */
 const p0=M(0,0);
 return svg(468,154,
  `${fc(24,16,'MÖBIUS-SZALAG: A NORMÁLVEKTOR MEGFORDUL')}`
 +mesh+edge1+edge2+mid
 +nyil(p0[0],p0[1],p0[0],p0[1]-44,V,2.3)+fl(p0[0]+8,p0[1]-38,'N(0)=(0,0,1)')
 +nyil(p0[0],p0[1],p0[0],p0[1]+44,A,2.3)+fl(p0[0]+8,p0[1]+44,'N(2π)=(0,0,−1)')
 +pont(p0[0],p0[1],4,V)+ft(122,140,'egy teljes kör után −N-be érkezik vissza','middle'));
})();

/* 39. lap: Harmonika-háromszögelés figyelmeztetés vs érintősík-vetítés */
const schwarzAbra=(()=>{
 /* bal: henger beírt hegyes harmonika-háromszögekkel */
 let b1=fc(24,16,'ROSSZ HÁROMSZÖGELÉS (TÚLNŐ)')
  +vonal('M64 34V126M164 34V126',K,1.2);
 for(let r=0;r<4;r++){
  const y0=36+r*22,y1=y0+22;
  b1+=vonal(`M64 ${y0}L114 ${y1}L164 ${y0}M64 ${y1}L114 ${y0}L164 ${y1}`,V,1.2);
 }
 b1+=ft(114,142,'lapok elfordulnak → A → ∞','middle');
 /* jobb: helyes érintősík-közelítés */
 const b2=fc(252,16,'ÉRINTŐSÍKRA VETÍTETT ELEMEK')
  +gorbe(t=>[264+t*170,96-30*Math.sin(Math.PI*t)],0,1,40,K,1.7)
  +vonal('M278 90L318 68M318 68L364 60M364 60L412 72',V,2.1)
  +pont(298,79,3,A)+pont(341,64,3,A)+pont(388,66,3,A)
  +ft(348,142,'normálisok illeszkednek → pontos A','middle');
 return svg(468,150,b1+b2);
})();

/* 41. lap: Mercator torzítás (sec^2 phi) és Lambert területtartás */
const vetuletek=(()=>{
 const X=ph=>48+(ph/75)*178,Y=s=>126-Math.min(1,(s-1)/8)*86;
 return svg(468,148,
  `${fc(24,16,'MERCATOR TERÜLETTORZÍTÁSA: sec²φ')}${fc(258,16,'LAMBERT HENGER (TERÜLETTARTÓ)')}`
 +teng(42,232,126,132,32,48)
 +gorbe(ph=>[X(ph),Y(1/(Math.cos(ph*Math.PI/180)**2))],0,70,50,V,2.2)
 +pont(X(70),Y(8.55),3.8,A)+fl(X(70)-8,Y(8.55)+4,'70°: 8,55×','end')
 +ft(48,140,'0°','middle')+ft(X(70),140,'70°','middle')
 /* jobb: gömb és köré írt henger azonos magasságú övvel */
 +`<circle cx="358" cy="80" r="42" style="fill:rgba(133,96,34,.08);stroke:#241c14;stroke-width:1.4"/>`
 +`<rect x="316" y="38" width="84" height="84" style="fill:none;stroke:#786c5c;stroke-width:1.2;stroke-dasharray:4 3"/>`
 +`<rect x="316" y="54" width="84" height="22" style="fill:rgba(140,29,29,.18);stroke:#8c1d1d;stroke-width:1.5"/>`
 +vonal('M406 54H416M406 76H416M411 54V76',A,1.2)+fl(420,68,'h')
 +ft(358,140,'öv területe = 2πRh','middle'));
})();

KV.lapok('docarmo',String.raw`
<section class="pg chap" data-name="2. fejezet · Reguláris felületek">
  <p class="kicker">2. fejezet, reguláris felületek</p>
  <h2>Térkép a tér hajló lapjaira</h2>
  <p class="dropcap">Az 1. fejezetben egyetlen paraméter ($t$) elég volt ahhoz, hogy végigmenjünk egy görbén. Egy felületen viszont minden pontból <i>két</i> független irányba indulhatsz el: előre-hátra és jobbra-balra. Mégsem írható le minden felület egyetlen globális képlettel, ahogy a Föld felszínét sem lehet szakadás és torzítás nélkül egyetlen sík lapra kiteríteni.</p>
  <figure class="fig">${nyito2}<figcaption>A differenciálgeometria felületeket lokális térképekkel (paraméterezésekkel) ír le: egy síkbeli nyílt $U$ tartományt simán és torzulásmentes csúcsok nélkül ráhajlít a felület egy darabjára.</figcaption></figure>
  <p>A megoldás pontosan ugyanaz, mint a földrajzi atlaszban: több kis síkbeli lapot ($\mathbf x:U\subset\mathbb R^2\to S\subset\mathbb R^3$) fektetünk a felületre úgy, hogy az átfedéseken simán illeszkedjenek egymáshoz.</p>
  <p>Ebben a fejezetben lépésről lépésre felépítjük a reguláris felület fogalmát, az érintősíkot, a belső távolság- és szögmérést adó <i>első alapformát</i> ($E,F,G$), a felszínképletet és az irányíthatóságot.</p>
  <span class="folio">23</span>
</section>

<section class="pg chap" data-name="2-2 · A reguláris felület definíciója">
  <p class="kicker">2-2, a definíció három pillére</p>
  <h2>Miért kell pontosan három feltétel?</h2>
  <p class="dropcap">Egy $S\subset\mathbb R^3$ ponthalmaz akkor <i>reguláris felület</i>, ha minden $p\in S$ pont körül létezik egy $U\subset\mathbb R^2$ nyílt síktartomány, egy $V\subset\mathbb R^3$ nyílt térrész ($p\in V$), és egy $\mathbf x:U\to V\cap S$ leképezés, amely három feltételt teljesít:</p>
  <ol class="steps">
    <li><b>Simaság ($\mathbf x\in C^\infty$):</b> a $\mathbf x(u,v)=(x(u,v),\,y(u,v),\,z(u,v))$ koordinátafüggvények minden rendű parciális deriváltja folytonos. Ettől nincsenek megtört élek.</li>
    <li><b>Homeomorfia:</b> $\mathbf x$ kölcsönösen egyértelmű, folytonos, és az inverze ($\mathbf x^{-1}:V\cap S\to U$) is folytonos. Ha ezt elhagynánk, a lap áthatolhatna önmagán, vagy egy vége épp hozzáérhetne egy másik részhez.</li>
    <li><b>Regularitás ($d\mathbf x_q$ injektív):</b> a két parciális deriváltvektor, $\mathbf x_u=(\frac{\partial x}{\partial u},\frac{\partial y}{\partial u},\frac{\partial z}{\partial u})$ és $\mathbf x_v=(\frac{\partial x}{\partial v},\frac{\partial y}{\partial v},\frac{\partial z}{\partial v})$ minden $q\in U$ pontban lineárisan független, vagyis $\mathbf x_u\times\mathbf x_v\ne\mathbf 0.$</li>
  </ol>
  <figure class="fig">${hibasFel}<figcaption>Balra: a kúp csúcsában nincs egyértelmű érintősík (sérül a 3. vagy az 1. feltétel). Jobbra: az önmetsző nyolcas hengeren a metszésvonalon két lap találkozik (sérül a 2. feltétel).</figcaption></figure>
  <p>Miért pont $\mathbf x_u\times\mathbf x_v\ne\mathbf 0$? Mert két 3D vektor akkor feszít ki valódi síkot (és nem omlik össze egyenessé vagy ponttá), ha nem párhuzamosak, azaz keresztszorzatuk nem nulla.</p>
  <span class="folio">24</span>
</section>

<section class="pg chap" data-name="2-2 · Grafikonfelületek és a sztereografikus vetítés">
  <p class="kicker">2-2, első építőkövek</p>
  <h2>Grafikonok és a gömb két térképe</h2>
  <p class="dropcap">A legegyszerűbb módja egy reguláris felület megadásának a <i>függvénygrafikon</i>: ha $f:U\subset\mathbb R^2\to\mathbb R$ sima függvény, akkor $\mathbf x(u,v)=(u,\;v,\;f(u,v))$ mindig reguláris felület. Ellenőrizzük mindhárom feltételt: $\mathbf x$ sima, az inverze egyszerűen a vetítés $\mathbf x^{-1}(x,y,z)=(x,y)$ (nyilván folytonos), a parciális deriváltak pedig:</p>
  <div class="formula">$$\begin{aligned}\mathbf x_u=(1,0,f_u),\qquad &\mathbf x_v=(0,1,f_v)\\ \implies \mathbf x_u\times\mathbf x_v&=(-f_u,\;-f_v,\;1)\ne\mathbf 0\end{aligned}$$</div>
  <p>A harmadik koordináta mindig $1,$ így a keresztszorzat sehol sem tűnhet el. Az egységgömb ($x^2+y^2+z^2=1$) lefedhető hat félgömbbel ($\pm z=\sqrt{1-x^2-y^2}$ és társai), de a <i>sztereografikus vetítés</i> mindössze két térképpel megoldja ugyanezt.</p>
  <figure class="fig">${sztereo}<figcaption>Az északi pólusból ($N$) induló egyenes minden más gömbpontot ($p$) egyetlen síkbeli $(u,v,0)$ pontba vetít. A déli pólusból indított párja lefedi $N$-et is.</figcaption></figure>
  <p>Hasonló háromszögekből a $(0,0,1)\to(x,y,z)\to(u,v,0)$ egyenesen $\frac{u}{x}=\frac{v}{y}=\frac{1}{1-z}.$ Visszafejtve ($u^2+v^2=\frac{x^2+y^2}{(1-z)^2}=\frac{1-z^2}{(1-z)^2}=\frac{1+z}{1-z}$): megkapjuk a teljes $S^2\setminus\{N\}$ sima paraméterezését.</p>
  <span class="folio">25</span>
</section>

<section class="pg chap" data-name="2-2 · Reguláris értékek és implicit felületek">
  <p class="kicker">2-2, implicit függvények</p>
  <h2>Mikor ad sima felületet az $f(x,y,z)=a$ egyenlet?</h2>
  <p class="dropcap">Gyakran nem paraméterezéssel, hanem egyetlen egyenlettel kapunk meg egy felületet, például $x^2+y^2+z^2=1.$ Hogyan döntsük el térképek írása nélkül, hogy a megoldáshalmaz reguláris felület-e?</p>
  <p>Egy $a\in\mathbb R$ számot az $f:U\subset\mathbb R^3\to\mathbb R$ sima függvény <i>reguláris értékének</i> nevezünk, ha a szintfelület minden $p\in f^{-1}(a)$ pontjában a gradiens nem nulla: $\nabla f(p)=(f_x,f_y,f_z)\ne(0,0,0).$</p>
  <div class="formula">$$\text{Ha }a\text{ reguláris érték, akkor }S=f^{-1}(a)\text{ reguláris felület.}$$</div>
  <p><b>Miért működik?</b> Ha $p$-ben mondjuk $f_z(p)\ne 0,$ az implicit függvénytétel garantálja, hogy $p$ egy kis környezetében $z$ egyértelműen és simán kifejezhető: $z=g(x,y).$ Ez pedig már grafikonfelület, amelyről a 25. lapon beláttuk, hogy reguláris.</p>
  <figure class="fig">${hiperboloid}<figcaption>Az $f(x,y,z)=z^2-x^2-y^2$ gradiense $\nabla f=(-2x,-2y,2z),$ amely csak az origóban nulla. Ezért $a\ne 0$ reguláris érték (sima hiperboloid), míg $a=0$ kritikus (csúcsos kúp).</figcaption></figure>
  <p>Ugyanezzel az elvvel egy sorban igazolható az ellipszoid ($\frac{x^2}{a^2}+\frac{y^2}{b^2}+\frac{z^2}{c^2}=1$) és a tórusz ($\bigl(\sqrt{x^2+y^2}-R\bigr)^2+z^2=r^2,\;0\lt r\lt R$) regularitása is.</p>
  <span class="folio">26</span>
</section>

<section class="pg chap" data-name="2-2 · Kidolgozott feladatok">
  <p class="kicker">2-2, kidolgozott feladatok</p>
  <h2>Szintfelületek és a sztereografikus képlet</h2>
  <ol class="steps">
    <li><b>Vizsgáld meg az $f(x,y,z)=x^2+y^2-z^2$ függvény $f^{-1}(a)$ szintfelületeit. Mely $a\in\mathbb R$ értékeknél kapunk reguláris felületet?</b>
      <br><i>1. lépés (gradiens):</i> $\nabla f(x,y,z)=(2x,\;2y,\;-2z).$ Ez pontosan akkor nulla, ha $x=y=z=0.$
      <br><i>2. lépés (kritikus érték):</i> az egyetlen kritikus pont az origó, ahol $f(0,0,0)=0.$ Így minden $a\ne 0$ reguláris érték: $a\gt 0$-ra egyköpenyű, $a\lt 0$-ra kétköpenyű reguláris hiperboloidot kapunk.
      <br><i>3. lépés ($a=0$):</i> az $x^2+y^2=z^2$ kettős kúp az origóban nem reguláris, mert nincs sima környezete egy síklaphoz képest. Ha az origót elhagyjuk, a maradék már reguláris.</li>
    <li><b>Vezesd le az $S^2\setminus\{N\}$ sztereografikus paraméterezését, és számold ki a $(u,v)=(1,2)$ pont képét.</b>
      <br><i>1. lépés (egyenes egyenlete):</i> $N=(0,0,1)$-ből $(u,v,0)$-ba haladva $p(t)=(tu,\;tv,\;1-t).$
      <br><i>2. lépés (gömbfeltétel):</i> $\|p(t)\|^2=t^2(u^2+v^2)+(1-t)^2=1 \implies t\bigl(t(u^2+v^2+1)-2\bigr)=0.$ Mivel $t\ne 0,$ kapjuk: $t=\frac{2}{u^2+v^2+1}.$
      <br><i>3. lépés (képlet és próba):</i> $\mathbf x(u,v)=\left(\frac{2u}{u^2+v^2+1},\;\frac{2v}{u^2+v^2+1},\;\frac{u^2+v^2-1}{u^2+v^2+1}\right).$ A $(1,2)$ pontnál a nevező $1+4+1=6,$ így $\mathbf x(1,2)=\left(\frac{1}{3},\;\frac{2}{3},\;\frac{2}{3}\right),$ és valóban $\frac{1+4+4}{9}=1.$</li>
  </ol>
  <span class="folio">27</span>
</section>

<section class="pg chap" data-name="2-3 · Paramétercsere és sima függvények">
  <p class="kicker">2-3, térképek illesztése</p>
  <h2>Miért nem számít, melyik térképet választod?</h2>
  <p class="dropcap">Ha egy $p\in S$ pont két különböző térkép ($\mathbf x:U\to S$ és $\mathbf y:V\to S$) átfedésébe esik, akkor ugyanazt a pontot az egyik térkép $(u,v)$-vel, a másik $(\bar u,\bar v)$-vel címkézi. A két koordinátarendszer közötti átszámítást a $h=\mathbf y^{-1}\circ\mathbf x$ leképezés (<i>paramétercsere</i>) végzi.</p>
  <figure class="fig">${paramCsere}<figcaption>Az átfedésben az $h=\mathbf y^{-1}\circ\mathbf x$ síkbeli leképezés fordítja át az $(u,v)$ koordinátákat $(\bar u,\bar v)$-re. A regularitás garantálja, hogy $h$ és $h^{-1}$ is végtelenszer differenciálható.</figcaption></figure>
  <p><b>A paramétercsere tétele.</b> Minden reguláris felületen az $h(u,v)=(\bar u(u,v),\;\bar v(u,v))$ leképezés sima és megfordítható (<i>diffeomorfia</i>), vagyis Jacobi-determinánsa sehol sem nulla:</p>
  <div class="formula">$$\det(dh)=\frac{\partial(\bar u,\bar v)}{\partial(u,v)}=\bar u_u\bar v_v-\bar u_v\bar v_u\ne 0$$</div>
  <p><b>Miért döntő ez?</b> Mert így egy $f:S\to\mathbb R$ függvényről nyugodtan kimondhatjuk, hogy <i>differenciálható</i>, ha a $f\circ\mathbf x:U\to\mathbb R$ összetett függvény a síkon sima. Ha másik térképre váltasz, $f\circ\mathbf y=(f\circ\mathbf x)\circ h^{-1}$ két sima függvény összetétele, tehát ugyancsak sima marad. A differenciálhatóság a felület saját tulajdonsága, nem a térképé.</p>
  <span class="folio">28</span>
</section>

<section class="pg chap" data-name="2-4 · Az érintősík és a normálvektor">
  <p class="kicker">2-4, lineáris közelítés a pontban</p>
  <h2>Hogyan épül fel az érintősík görbékből?</h2>
  <p class="dropcap">Egy térgörbének minden pontban érintőegyenese volt; egy felületnek <i>érintősíkja</i> van. Honnan tudjuk pontosan, mely 3D vektorok „fekszenek bele” a felületbe egy $p$ pontban? Vegyünk egy tetszőleges $\alpha:(-\varepsilon,\varepsilon)\to S$ sima görbét a felületen, amely $t=0$-kor áthalad $p$-n ($\alpha(0)=p$). A térképen ez egy $(u(t),v(t))$ síkgörbe képe: $\alpha(t)=\mathbf x(u(t),v(t)).$</p>
  <p>Deriváljuk ezt $t$ szerint a kétváltozós láncszabállyal $t=0$-ban:</p>
  <div class="formula">$$\alpha'(0)=\mathbf x_u(q)\,u'(0)+\mathbf x_v(q)\,v'(0)$$</div>
  <p>Minden felületi görbe sebességvektora az $\mathbf x_u$ és $\mathbf x_v$ vektorok lineáris kombinációja, és megfordítva: bármely $(a,b)$ számpárhoz a $(u_0+at,v_0+bt)$ egyenes képe pont $a\mathbf x_u+b\mathbf x_v$ sebességgel indul. Ezért a $p$-beli érintővektorok összessége pontosan egy kétdimenziós sík: $T_p(S)=\operatorname{span}\{\mathbf x_u,\;\mathbf x_v\}.$</p>
  <figure class="fig">${erintosik}<figcaption>Az érintősíkot az $\mathbf x_u$ és $\mathbf x_v$ koordináta-érintővektorok feszítik ki; a rájuk merőleges egységnormális $\mathbf N=(\mathbf x_u\times\mathbf x_v)/\|\mathbf x_u\times\mathbf x_v\|.$</figcaption></figure>
  <p><b>Implicit felület érintősíkja.</b> Ha $S=f^{-1}(a),$ akkor minden felületi $\alpha(t)$ görbén $f(\alpha(t))\equiv a.$ Deriválva $\nabla f(p)\cdot\alpha'(0)=0,$ tehát $\nabla f(p)$ merőleges minden érintővektorra: az érintősík egyenlete egyszerűen $\nabla f(p)\cdot(q-p)=0.$</p>
  <span class="folio">29</span>
</section>

<section class="pg chap" data-name="2-4 · Leképezések differenciálja">
  <p class="kicker">2-4, a Jacobi-mátrix a felületen</p>
  <h2>A differenciál mint érintősíkok közötti mátrix</h2>
  <p class="dropcap">Legyen $\varphi:S_1\to S_2$ sima leképezés két reguláris felület között (például a gömb rávetítése a köré írt hengerre). Hogyan viselkedik $\varphi$ egy $p\in S_1$ pont közvetlen közelében? A görbék nyelvén ez egyetlen sor:</p>
  <p>Ha $w\in T_p(S_1)$ érintővektor egy $\alpha(t)$ görbe sebessége ($\alpha(0)=p,\;\alpha'(0)=w$), akkor $\varphi$ ezt a görbét egy $\beta(t)=\varphi(\alpha(t))$ görbébe viszi át $S_2$-n. A képgörbe sebességvektorát nevezzük $\varphi$ <i>differenciáljának</i>:</p>
  <div class="formula">$$d\varphi_p(w)=\beta'(0)=\left.\frac{d}{dt}\varphi(\alpha(t))\right|_{t=0}\in T_{\varphi(p)}(S_2)$$</div>
  <p><b>Hogyan számoljuk ki konkrétan?</b> Válasszunk $\mathbf x(u,v)$ térképet $S_1$-en és $\mathbf y(\bar u,\bar v)$ térképet $S_2$-n. Ekkor $\varphi$ koordinátákban két függvényt ad: $\bar u=\varphi_1(u,v)$ és $\bar v=\varphi_2(u,v).$ Ha $\alpha(t)=\mathbf x(u(t),v(t)),$ akkor a láncszabály szerint $\bar u'=\frac{\partial\varphi_1}{\partial u}u'+\frac{\partial\varphi_1}{\partial v}v'$ és $\bar v'=\frac{\partial\varphi_2}{\partial u}u'+\frac{\partial\varphi_2}{\partial v}v',$ vagyis a $\{\mathbf x_u,\mathbf x_v\}$ és $\{\mathbf y_{\bar u},\mathbf y_{\bar v}\}$ bázisokban $d\varphi_p$ pontosan a $2\times 2$-es Jacobi-mátrix:</p>
  <div class="formula">$$[d\varphi_p]=\begin{pmatrix}\partial\varphi_1/\partial u & \partial\varphi_1/\partial v \\ \partial\varphi_2/\partial u & \partial\varphi_2/\partial v\end{pmatrix}$$</div>
  <p>A $d\varphi_p$ leképezés lineáris: nem függ attól, melyik $\alpha$ görbét választottuk $w$-hez, és ez a felület legjobb egyenes (lineáris) közelítése $p$-ben. A 3. fejezetben pont egy ilyen differenciálból születik meg a görbület.</p>
  <span class="folio">30</span>
</section>

<section class="pg chap" data-name="2-3–2-4 · Kidolgozott feladatok">
  <p class="kicker">2-3–2-4, kidolgozott feladatok</p>
  <h2>Érintősík két úton és a forgásfelület</h2>
  <ol class="steps">
    <li><b>Határozd meg a $z=x^2-y^2$ hiperbolikus paraboloid érintősíkját és egységnormál-vektorát a $p=(1,1,0)$ pontban kétféle módszerrel.</b>
      <br><i>A) Paraméteresen:</i> $\mathbf x(u,v)=(u,\;v,\;u^2-v^2).$ Deriválva $\mathbf x_u=(1,0,2u)$ és $\mathbf x_v=(0,1,-2v).$ Az $(1,1)$ pontban $\mathbf x_u=(1,0,2)$ és $\mathbf x_v=(0,1,-2).$ A keresztszorzat $\mathbf x_u\times\mathbf x_v=(-2,\;2,\;1),$ amelynek hossza $\sqrt{4+4+1}=3.$ Így $\mathbf N=\frac{1}{3}(-2,\;2,\;1),$ az érintősík pedig $-2(x-1)+2(y-1)+z=0,$ vagyis $2x-2y-z=0.$
      <br><i>B) Implicit módon:</i> $f(x,y,z)=x^2-y^2-z=0.$ A gradiens $\nabla f=(2x,-2y,-1),$ $p$-ben $(2,-2,-1).$ Az érintősík $2(x-1)-2(y-1)-(z-0)=0 \iff 2x-2y-z=0.$ Pontosan ugyanaz a sík (csak $-\mathbf N$ irányítással).</li>
    <li><b>Paraméterezz egy forgásfelületet, amelyet a $z$-tengely körüli $(r(u),0,h(u))$ profilgörbe ($r(u)\gt 0,\;(r')^2+(h')^2\gt 0$) forgatásával kapsz, és ellenőrizd a regularitását.</b>
      <br><i>1. lépés (képlet):</i> $\mathbf x(u,v)=(r(u)\cos v,\;r(u)\sin v,\;h(u)).$
      <br><i>2. lépés (deriváltak):</i> $\mathbf x_u=(r'\cos v,\;r'\sin v,\;h')$ és $\mathbf x_v=(-r\sin v,\;r\cos v,\;0).$
      <br><i>3. lépés (regularitás):</i> $\mathbf x_u\times\mathbf x_v=(-r h'\cos v,\;-r h'\sin v,\;r r').$ Ennek hossznégyzete $r^2\bigl((h')^2+(r')^2\bigr)\gt 0,$ tehát minden pont reguláris, és a meridiánok ($v=\text{áll.}$) merőlegesek a szélességi körökre ($u=\text{áll.}$).</li>
  </ol>
  <span class="folio">31</span>
</section>

<section class="pg chap" data-name="2-5 · Az első alapforma (E, F, G)">
  <p class="kicker">2-5, belső geometria</p>
  <h2>Hogyan mér távolságot, aki csak a térképet látja?</h2>
  <p class="dropcap">Tegyük fel, hogy egy felületen élő hangya nem látja a környező háromdimenziós teret, csak a térkép $(u,v)$ koordinátáit ismeri. Hogyan tud mégis pontosan távolságot, szöget és területet mérni a hajló felületen?</p>
  <p>A kulcs a térbeli skalárszorzat korlátozása a $T_p(S)$ érintősíkra. Egy $w\in T_p(S)$ érintővektor hossznégyzetét nevezzük <i>első alapformának</i>: $I_p(w)=\langle w,w\rangle.$ Írjuk be $w=u'\mathbf x_u+v'\mathbf x_v$-t, és bontsuk ki lépésről lépésre a skalárszorzatot:</p>
  <div class="formula">$$\begin{aligned}I_p(w)&=\langle u'\mathbf x_u+v'\mathbf x_v,\;u'\mathbf x_u+v'\mathbf x_v\rangle\\ &=E(u')^2+2F\,u'v'+G(v')^2\end{aligned}$$</div>
  <p>ahol a három együttható a térkép lokális „mérőszalagja”:</p>
  <div class="formula">$$E=\langle\mathbf x_u,\mathbf x_u\rangle,\qquad F=\langle\mathbf x_u,\mathbf x_v\rangle,\qquad G=\langle\mathbf x_v,\mathbf x_v\rangle$$</div>
  <p><b>Mit jelent külön-külön a három szám?</b></p>
  <ol class="steps">
    <li><b>$E$ és $G$ (nyúlási tényezők):</b> ha $u$-irányban lépsz egy kis $du$-t, a felületen valójában $\sqrt E\,du$ utat teszel meg; $v$-irányban $\sqrt G\,dv$-t.</li>
    <li><b>$F$ (ferdeség):</b> a koordinátavonalak közötti szög koszinuszát hordozza ($\cos\gamma=F/\sqrt{EG}$). Ha $F=0,$ a koordinátaháló derékszögű.</li>
  </ol>
  <p>Mátrixos alakban $I_p(w)=(u',v')\bigl(\begin{smallmatrix}E & F\\ F & G\end{smallmatrix}\bigr)\binom{u'}{v'}:$ ez a szimmetrikus, pozitív definit mátrix a felület <i>metrikus tenzora</i>.</p>
  <span class="folio">32</span>
</section>

<section class="pg chap" data-name="2-5 · Az első alapforma három alapfelületen">
  <p class="kicker">2-5, végigszámolt példák</p>
  <h2>Henger, gömb és helikoid mérőszalagja</h2>
  <p class="dropcap">Számoljuk ki lépésről lépésre $E,$ $F$ és $G$ értékét három klasszikus felületen, hogy azonnal lássuk, mit mutat meg az első alapforma:</p>
  <figure class="fig">${haromMetr}<figcaption>A hengeren a metrika állandó (síkba kiteríthető), a gömbön a szélességi körök a pólus felé zsugorodnak, a helikoidon kifelé haladva egyre hosszabb a menet.</figcaption></figure>
  <ol class="steps">
    <li><b>Henger:</b> $\mathbf x(u,v)=(R\cos u,\;R\sin u,\;v).$ Deriválva $\mathbf x_u=(-R\sin u,R\cos u,0)$ és $\mathbf x_v=(0,0,1).$ Így $E=R^2,\;F=0,\;G=1.$ Az együtthatók konstansok: pontosan olyan, mint egy téglalap alakú síklap.</li>
    <li><b>Gömb ($R$ sugarú):</b> $\mathbf x(\theta,\varphi)=(R\sin\theta\cos\varphi,\;R\sin\theta\sin\varphi,\;R\cos\theta),$ ahol $\theta\in(0,\pi)$ a pólustávolság. Ekkor $\mathbf x_\theta=(R\cos\theta\cos\varphi,R\cos\theta\sin\varphi,-R\sin\theta)$ és $\mathbf x_\varphi=(-R\sin\theta\sin\varphi,R\sin\theta\cos\varphi,0).$ Ebből $E=R^2,\;F=0,\;G=R^2\sin^2\theta.$ Az egyenlítőn ($\theta=\pi/2$) $G=R^2,$ de $\theta=\pi/3$-nál $R=2$ mellett $E=4{,}00$ és $G=3{,}00,$ a pólus felé pedig $G\to 0.$</li>
    <li><b>Helikoid (csavarfelület):</b> $\mathbf x(u,v)=(u\cos v,\;u\sin v,\;av).$ Deriválva $\mathbf x_u=(\cos v,\sin v,0)$ és $\mathbf x_v=(-u\sin v,u\cos v,a).$ Skalárszorzatokkal $E=1,\;F=0,\;G=u^2+a^2.$ A tengelytől távolodva ($|u|$ nő) egy $dv$ elfordulás egyre hosszabb ívet jár be.</li>
  </ol>
  <span class="folio">33</span>
</section>

<section class="pg chap" data-name="2-5 · Ívhossz, szög és a loxodróma">
  <p class="kicker">2-5, mérés a felületen</p>
  <h2>Görbék hossza, metszésszöge és a loxodróma</h2>
  <p class="dropcap">Ha már ismered $E,$ $F$ és $G$ függvényeit, a 3D térre nincs is többé szükséged: minden görbehossz és minden szög tisztán az $(u,v)$ síkból kiszámítható.</p>
  <div class="formula">$$\begin{aligned}s&=\int_{t_0}^{t_1}\sqrt{E(u')^2+2Fu'v'+G(v')^2}\,dt\\ \cos\vartheta&=\frac{E u_1'u_2'+F(u_1'v_2'+v_1'u_2')+G v_1'v_2'}{\sqrt{I_p(w_1)}\sqrt{I_p(w_2)}}\end{aligned}$$</div>
  <p><b>Alkalmazás: a loxodróma (irányvonal).</b> Egy hajó állandó $\beta\in(0,\pi/2)$ irányszöget tart minden délkörhöz képest a gömbön. A délkör érintője $w_1=(1,0),$ a hajóé $w_2=(\theta',\varphi').$ Mivel a gömbön $E=R^2,\;F=0,\;G=R^2\sin^2\theta,$ a szögképlet:</p>
  <div class="formula">$$\cos\beta=\frac{R^2\theta'}{R\cdot R\sqrt{(\theta')^2+\sin^2\theta\,(\varphi')^2}}\implies \frac{d\varphi}{d\theta}=\frac{\tan\beta}{\sin\theta}$$</div>
  <figure class="fig">${loxodroma}<figcaption>A loxodróma végtelen sokszor megkerüli a pólust, mégis véges hosszú; Mercator-koordinátákban egyenes vonallá egyenesedik ki.</figcaption></figure>
  <p>Integrálva (használva, hogy $\int\frac{d\theta}{\sin\theta}=\ln\tan(\theta/2)$) kapjuk a pályát: $\varphi(\theta)=\tan\beta\cdot\ln\tan(\theta/2)+c.$ Ahogy $\theta\to 0,$ $\varphi\to-\infty,$ tehát a hajó végtelenszer körbejárja a pólust.</p>
  <span class="folio">34</span>
</section>

<section class="pg chap" data-name="2-5 · Felszín és a területi tényező">
  <p class="kicker">2-5, felszínintegrál</p>
  <h2>Miért pontosan $\sqrt{EG-F^2}$ a területelem?</h2>
  <p class="dropcap">Vegyünk a paramétersíkban egy apró $du\times dv$ téglalapot. Az $\mathbf x$ térkép ezt a felületen közelítőleg egy paralelogrammává feszíti ki, amelynek két oldala $\mathbf x_u\,du$ és $\mathbf x_v\,dv.$ A térbeli geometria szerint egy paralelogramma területe pontosan a két oldal keresztszorzatának hossza: $dA=\|\mathbf x_u\times\mathbf x_v\|\,du\,dv.$</p>
  <figure class="fig">${felszinElem}<figcaption>Az $(u,v)$ sík $du\cdot dv$ területű eleme a felületen $\|\mathbf x_u\times\mathbf x_v\|=$ √(<i>EG</i> − <i>F</i>²) arányban nyúlik vagy zsugorodik.</figcaption></figure>
  <p><b>Kapcsolat az első alapformával (Lagrange-azonosság).</b> Ha $\mathbf x_u$ és $\mathbf x_v$ szöge $\gamma,$ akkor:</p>
  <div class="formula">$$\begin{aligned}\|\mathbf x_u\times\mathbf x_v\|^2&=\|\mathbf x_u\|^2\|\mathbf x_v\|^2\sin^2\gamma\\ &=\|\mathbf x_u\|^2\|\mathbf x_v\|^2(1-\cos^2\gamma)=EG-F^2\end{aligned}$$</div>
  <p>Így egy $Q\subset U$ tartomány képének felszíne $A(\mathbf x(Q))=\iint_Q\sqrt{EG-F^2}\,du\,dv.$ Ez teljesen független a térkép választásától: paramétercserénél az új területelem $\det(dh)$-szorosa a réginek, de a kétváltozós helyettesítés $d\bar u\,d\bar v=|\det dh|\,du\,dv$ tényezője pontosan kiejti ezt.</p>
  <p><b>Példa: a tórusz felszíne.</b> $\mathbf x(u,v)=((R+r\cos u)\cos v,\;(R+r\cos u)\sin v,\;r\sin u)$ esetén $E=r^2,\;F=0,\;G=(R+r\cos u)^2,$ így $A=\int_0^{2\pi}\int_0^{2\pi} r(R+r\cos u)\,du\,dv=4\pi^2 rR.$</p>
  <span class="folio">35</span>
</section>

<section class="pg chap" data-name="2-5 · Kidolgozott feladatok">
  <p class="kicker">2-5, kidolgozott feladatok</p>
  <h2>A loxodróma hossza és a helikoid felszíne</h2>
  <ol class="steps">
    <li><b>Számold ki az egyenlítőtől ($\theta=\pi/2$) az északi pólusig ($\theta\to 0$) futó loxodróma pontos hosszát egy $R$ sugarú gömbön, majd értékeld ki $\beta=45^\circ$-ra és $\beta=60^\circ$-ra ($R=1$).</b>
      <br><i>1. lépés (ívelem):</i> a 34. lap egyenletéből $\sin\theta\,\frac{d\varphi}{d\theta}=\tan\beta.$ Behelyettesítve a gömb ívelemébe:
      $ds=R\sqrt{1+\sin^2\theta\,(d\varphi/d\theta)^2}\,|d\theta|=R\sqrt{1+\tan^2\beta}\,|d\theta|=\frac{R}{\cos\beta}\,|d\theta|.$
      <br><i>2. lépés (integrálás):</i> $L=\int_0^{\pi/2}\frac{R}{\cos\beta}\,d\theta=\frac{\pi R}{2\cos\beta}.$ Bár a görbe végtelenszer megkerüli a pólust, a hossza véges.
      <br><i>3. lépés (számértékek, $R=1$):</i> $\beta=45^\circ$-nál $L=\frac{\pi\sqrt 2}{2}\approx 2{,}221;$ $\beta=60^\circ$-nál $L=\pi\approx 3{,}142$ (pontosan kétszerese a délkör $\pi/2$ hosszának).</li>
    <li><b>Számold ki az $a=1$ paraméterű helikoid egy teljes menetének ($u\in[0,1],\;v\in[0,2\pi]$) felszínét.</b>
      <br><i>1. lépés (területelem):</i> a 33. lapról $E=1,\;F=0,\;G=u^2+1,$ ezért $\sqrt{EG-F^2}=\sqrt{u^2+1}.$
      <br><i>2. lépés (kettős integrál):</i> $A=\int_0^{2\pi}\int_0^1\sqrt{u^2+1}\,du\,dv=2\pi\left[\frac{u}{2}\sqrt{u^2+1}+\frac{1}{2}\ln\bigl(u+\sqrt{u^2+1}\bigr)\right]_0^1.$
      <br><i>3. lépés (eredmény):</i> $A=\pi\bigl(\sqrt 2+\ln(1+\sqrt 2)\bigr)\approx 7{,}212.$</li>
  </ol>
  <span class="folio">36</span>
</section>

<section class="pg chap" data-name="2-6 · Irányíthatóság és a normálmező">
  <p class="kicker">2-6, két oldal a térben</p>
  <h2>Mikor van a felületnek „kívül” és „belül” oldala?</h2>
  <p class="dropcap">Minden reguláris paraméterezés kijelöl egy egységnormál-vektort a saját tartományán: $\mathbf N=\frac{\mathbf x_u\times\mathbf x_v}{\|\mathbf x_u\times\mathbf x_v\|}.$ De két lehetséges irány van ($\mathbf N$ és $-\mathbf N$). Mi történik, ha átlépünk egy másik térképre ($\mathbf y(\bar u,\bar v)$)?</p>
  <p>A láncszabály szerint $\mathbf x_u=\bar u_u\mathbf y_{\bar u}+\bar v_u\mathbf y_{\bar v}$ és $\mathbf x_v=\bar u_v\mathbf y_{\bar u}+\bar v_v\mathbf y_{\bar v}.$ Keresztszorzatukat kiszámolva (mivel $\mathbf y_{\bar u}\times\mathbf y_{\bar u}=\mathbf 0$ és $\mathbf y_{\bar v}\times\mathbf y_{\bar u}=-\mathbf y_{\bar u}\times\mathbf y_{\bar v}$):</p>
  <div class="formula">$$\mathbf x_u\times\mathbf x_v=(\bar u_u\bar v_v-\bar u_v\bar v_u)\,(\mathbf y_{\bar u}\times\mathbf y_{\bar v})=\det(dh)\,(\mathbf y_{\bar u}\times\mathbf y_{\bar v})$$</div>
  <p>A képlet mindent eldönt: ha $\det(dh)\gt 0,$ a két térkép <i>ugyanarra</i> az oldalra mutat; ha $\det(dh)\lt 0,$ az új térkép megfordítja a normálvektort.</p>
  <p><b>Definíció és tétel.</b> Egy $S$ reguláris felület <i>irányítható</i>, ha lefedhető olyan térképekkel, amelyek minden átfedésén $\det(dh)\gt 0.$ Do Carmo 2-6 tétele szerint ez pontosan azzal ekvivalens, hogy létezik az egész felületen értelmezett, folytonos (sőt sima) $\mathbf N:S\to S^2$ egységnormál-mező.</p>
  <p><b>Fontos következmény:</b> minden $S=f^{-1}(a)$ reguláris implicit felület automatikusan irányítható, hiszen a globális $\mathbf N(p)=\frac{\nabla f(p)}{\|\nabla f(p)\|}$ mező sehol sem szakad meg.</p>
  <span class="folio">37</span>
</section>

<section class="pg chap" data-name="2-6 · A Möbius-szalag">
  <p class="kicker">2-6, egyoldalú felület</p>
  <h2>A Möbius-szalag: egy kör alatt megfordul a normális</h2>
  <p class="dropcap">Létezik olyan reguláris felület, amelyen nem adható meg ellentmondásmentesen a „fent” és a „lent”? Igen: a <i>Möbius-szalag</i>. Építsük fel pontosan képlettel, ne csak papírcsíkból:</p>
  <p>Vegyünk az $xy$-síkban egy $R=2$ sugarú alapkört, és a kör minden $v\in[0,2\pi]$ pontjához tűzzünk hozzá egy $u\in(-0{,}5;\;0{,}5)$ hosszúságú szakaszt. Ahogy $v$ végigmegy a teljes $2\pi$ körön, a szakaszt forgassuk meg a saját középpontja körül pontosan <i>fele</i> akkora szöggel ($v/2$):</p>
  <div class="formula">$$\mathbf x(u,v)=\Bigl((2+u\cos\tfrac{v}{2})\cos v,\,(2+u\cos\tfrac{v}{2})\sin v,\,u\sin\tfrac{v}{2}\Bigr)$$</div>
  <figure class="fig">${mobiusAbra}<figcaption>Ha a piros középső körön ($u=0$) elindítod az $\mathbf N(0)=(0,0,1)$ normálvektort, egy teljes fordulat ($v=2\pi$) után ugyanabba a pontba érsz vissza, de a vektor már lefelé mutat.</figcaption></figure>
  <p>Miért bizonyítja ez, hogy a szalag nem irányítható? Ha létezne globális folytonos $\mathbf N:S\to S^2$ normálmező, akkor a középső kör mentén folytonosan mozgatva egyetlen $2\pi$-s kör után pontosan önmagába kellene visszatérnie. A 40. lapon kiszámoljuk, hogy a két érték pontosan ellentétes ($\mathbf N(0)=-\mathbf N(2\pi)$): ez ellentmondás.</p>
  <span class="folio">38</span>
</section>

<section class="pg chap" data-name="2-7–2-8 · Kompakt felületek és a felszín buktatója">
  <p class="kicker">2-7–2-8, globális szerkezet és óvatosság</p>
  <h2>Kettéválasztott tér és a harmonika-csapda</h2>
  <p class="dropcap">Két mélyebb gondolat zárja do Carmo 2. fejezetét. Az első (2-7): minden kompakt, összefüggő, irányítható felület a térben (például a gömb vagy a tórusz) két különálló tartományra (egy korlátos <i>belsőre</i> és egy végtelen <i>külsőre</i>) bontja $\mathbb R^3$-at. Az irányíthatóság garantálja, hogy egy elég vékony $\varepsilon$-vastagságú <i>csőkörnyezet</i> ($p+t\mathbf N(p),\;|t|\lt\varepsilon$) nem metszi önmagát: a $t\gt 0$ és $t\lt 0$ oldal globálisan elválik egymástól.</p>
  <p>A második (2-8) a felszín fogalmának egyik leghíresebb csapdájára figyelmeztet. Egy görbe hosszát úgy kaptuk meg, hogy egyre sűrűbb töröttvonalakat írtunk bele. Miért <i>nem</i> működik ugyanez felületeknél beírt háromszögekkel?</p>
  <figure class="fig">${schwarzAbra}<figcaption>Balra: egy hengerbe írt harmonikaszerű háromszögek csúcsai közelednek a felülethez, mégis a lapjaik meredeken elfordulnak, és összterületük akármekkora lehet. Jobbra: az érintősíkra vetített elemek biztosan a valódi felszínhez tartanak.</figcaption></figure>
  <p>A különbség a normálvektorokban van: egy sűrű háromszögelés lapjai úgy is kifordulhatnak az érintősíkból, hogy a csúcsok a felületen maradnak. Ezért igényli a felszín geometriai definíciója (és a $\iint\sqrt{EG-F^2}\,du\,dv$ képlet), hogy a kis darabok normálvektorai valóban a felület normálvektoraihoz tartsanak.</p>
  <span class="folio">39</span>
</section>

<section class="pg chap" data-name="2-6–2-8 · Kidolgozott feladatok">
  <p class="kicker">2-6–2-8, kidolgozott feladatok</p>
  <h2>A Möbius-normális és a Lambert-hengervetítés</h2>
  <ol class="steps">
    <li><b>Számold ki a 38. lap Möbius-szalagjának $\mathbf x_u\times\mathbf x_v$ vektorát az $u=0$ középső körön, és igazold az előjelváltást $v=0$ és $v=2\pi$ között.</b>
      <br><i>1. lépés (parciális deriváltak $u=0$-nál):</i>
      $\mathbf x_u(0,v)=(\cos\tfrac{v}{2}\cos v,\;\cos\tfrac{v}{2}\sin v,\;\sin\tfrac{v}{2})$ és $\mathbf x_v(0,v)=(-2\sin v,\;2\cos v,\;0).$
      <br><i>2. lépés (kiértékelés $v=0$-ban):</i> $\mathbf x_u(0,0)=(1,0,0),$ $\mathbf x_v(0,0)=(0,2,0),$ így $\mathbf x_u\times\mathbf x_v=(0,0,2)$ és $\mathbf N(0)=(0,0,1).$
      <br><i>3. lépés ($v=2\pi$-ben):</i> ugyanabba a $(2,0,0)$ pontba érünk vissza, de $\cos\pi=-1,$ így $\mathbf x_u(0,2\pi)=(-1,0,0),$ $\mathbf x_v(0,2\pi)=(0,2,0),$ ezért $\mathbf x_u\times\mathbf x_v=(0,0,-2)$ és $\mathbf N(2\pi)=(0,0,-1)=-\mathbf N(0).$</li>
    <li><b>Igazold az első alapformával, hogy a gömb sugárirányú vetítése a köré írt hengerre (Lambert-vetítés) pontosan területtartó.</b>
      <br><i>1. lépés (közös $(z,\varphi)$ koordináták, $R=1$):</i> a henger $\mathbf y(z,\varphi)=(\cos\varphi,\sin\varphi,z),$ ahol $E_h=1,\;F_h=0,\;G_h=1,$ tehát $\sqrt{E_hG_h-F_h^2}=1.$
      <br><i>2. lépés (gömb ugyanebben a $(z,\varphi)$-ben):</i> mivel $z=\cos\theta$ és $\sin\theta=\sqrt{1-z^2},$ a gömb $\mathbf x(z,\varphi)=(\sqrt{1-z^2}\cos\varphi,\;\sqrt{1-z^2}\sin\varphi,\;z).$
      <br><i>3. lépés (metrika és determináns):</i> $E_g=\frac{z^2}{1-z^2}+1=\frac{1}{1-z^2},$ $F_g=0,$ $G_g=1-z^2.$ A szorzat: $\sqrt{E_gG_g-F_g^2}=\sqrt{\frac{1}{1-z^2}\cdot(1-z^2)}=1.$ Mindkét felületen minden $dz\,d\varphi$ téglalap pontosan ugyanakkora felszínű.</li>
  </ol>
  <span class="folio">40</span>
</section>

<section class="pg chap" data-name="Térképészeti kitérő · Mercator kontra Lambert">
  <p class="kicker">Térképészeti kitérő, a metrika a gyakorlatban</p>
  <h2>Miért óriási Grönland a falitérképen?</h2>
  <p class="dropcap">A 4. fejezetben látjuk majd (Gauss <i>Theorema Egregiuma</i>), hogy a gömb nem tekerhető ki a síkra úgy, hogy közben minden távolság megmaradjon. A térképésznek választania kell: a <i>szögeket</i> vagy a <i>területeket</i> őrzi meg? Az első alapforma pontosan megmondja, mi történik.</p>
  <p>A <b>Mercator-vetítés</b> ($x=R\lambda,\;y=R\ln\tan(\frac{\pi}{4}+\frac{\varphi}{2}),$ ahol $\varphi$ a földrajzi szélesség) úgy nyújtja meg az észak–déli tengelyt ($\frac{dy}{d\varphi}=\frac{R}{\cos\varphi}$), hogy a gömb metrikája $ds^2=\cos^2\varphi\,(dx^2+dy^2)$ legyen. Mivel $E=G$ és $F=0,$ minden szög pontosan megmarad (<i>konform</i> térkép), és minden loxodróma egyenes vonal rajta: ez tette nélkülözhetetlenné a tengeri hajózásban.</p>
  <figure class="fig">${vetuletek}<figcaption>Balra: a Mercator-térképen a terület $\sec^2\varphi$-szeresére nő ($\varphi=70^\circ$-nál 8,55-szörösére). Jobbra: a Lambert-hengervetítésben minden azonos $h$ magasságú öv felszíne $2\pi Rh,$ bár az alak nyúlik.</figcaption></figure>
  <p>Ennek ára az erős területtorzítás: a $70^\circ$ szélességen fekvő Grönland hossza $\frac{1}{\cos 70^\circ}\approx 2{,}92$-szeresére, területe pedig $\frac{1}{\cos^2 70^\circ}\approx 8{,}55$-szörösére dagad az egyenlítői területekhez képest.</p>
  <div class="callout">
    <p class="kicker">Arkhimédész henger-gömb tétele</p>
    <p>A 40. lap második feladata igazolta az antik geometria egyik kedvenc eredményét: egy gömb és a köré írt henger bármely két párhuzamos sík közé eső övének felszíne pontosan megegyezik ($2\pi Rh$).</p>
  </div>
  <span class="folio">41</span>
</section>

<section class="pg chap" data-name="2. fejezet · Összekötő feladat">
  <p class="kicker">2. fejezet, összekötő feladat</p>
  <h2>A tórusz négy szemmel</h2>
  <p class="dropcap">Tekintsük az $R=3$ fősugarú és $r=1$ csősugarú tóruszt: $\mathbf x(u,v)=((3+\cos u)\cos v,\;(3+\cos u)\sin v,\;\sin u).$ Kössük össze rajta a fejezet négy fő eszközét.</p>
  <ol class="steps">
    <li><b>Implicit egyenlet és regularitás (26. lap).</b> A tórusz az $f(x,y,z)=\bigl(\sqrt{x^2+y^2}-3\bigr)^2+z^2=1$ szintfelület (ahol $\sqrt{x^2+y^2}\ge 2\gt 0,$ tehát sima). A gradiens csak ott lehetne nulla, ahol $\sqrt{x^2+y^2}=3$ és $z=0,$ ott viszont $f=0\ne 1.$ Így $a=1$ reguláris érték.</li>
    <li><b>Érintősík és normálvektor (29. lap).</b> $\mathbf x_u=(-\sin u\cos v,\;-\sin u\sin v,\;\cos u),$ $\mathbf x_v=(-(3+\cos u)\sin v,\;(3+\cos u)\cos v,\;0).$ A külső egyenlítő $p=(4,0,0)$ pontjában ($u=v=0$): $\mathbf x_u=(0,0,1),$ $\mathbf x_v=(0,4,0),$ a kifelé mutató normális $(1,0,0),$ az érintősík $x=4.$</li>
    <li><b>Első alapforma és felszín (32–35. lap).</b> $E=1,$ $F=0,$ $G=(3+\cos u)^2,$ így $\sqrt{EG-F^2}=3+\cos u.$ A teljes felszín $A=\int_0^{2\pi}\int_0^{2\pi}(3+\cos u)\,du\,dv=12\pi^2\approx 118{,}44.$</li>
    <li><b>Szög és irányíthatóság (34., 37. lap).</b> Az $u=0$ külső egyenlítőn $E=1,G=16.$ Két görbe $w_1=(1,0)$ és $w_2=(4,1)$ irányban metszve: $\cos\vartheta=\frac{1\cdot 4}{1\cdot\sqrt{16+16}}=\frac{1}{\sqrt 2}\implies\vartheta=45^\circ.$ Mivel $f^{-1}(1)$ reguláris szintfelület, a tórusz irányítható.</li>
  </ol>
  <span class="folio">42</span>
</section>

<section class="pg chap" data-name="2. fejezet · Összegzés">
  <p class="kicker">2. fejezet, összegzés</p>
  <h2>A reguláris felületek eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben megteremtettük a kétváltozós analízis terepet adó nyelvét hajló felületeken. Az alábbi hét fogalomra épül a következő három fejezet teljes görbületelmélete.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td>Reguláris lap</td><td>$\mathbf x\in C^\infty,$ $\mathbf x_u\times\mathbf x_v\ne\mathbf 0$</td><td>Sima, csúcs nélküli lap</td></tr>
      <tr><td>Reguláris érték</td><td>$\nabla f\ne\mathbf 0$ az $f^{-1}(a)$-n</td><td>Az $f=a$ szintfelület sima</td></tr>
      <tr><td>Áttérés</td><td>$h=\mathbf y^{-1}\circ\mathbf x,$ $\det dh\ne 0$</td><td>A simaság térképfüggetlen</td></tr>
      <tr><td>Érintősík</td><td>$T_p(S)=\mathrm{span}\{\mathbf x_u,\mathbf x_v\}$</td><td>Görbék érintőinek síkja</td></tr>
      <tr><td>Első alapforma</td><td>$E(u')^2+2Fu'v'$ $+G(v')^2$</td><td>Belső hossz- és szögmérés</td></tr>
      <tr><td>Felszín</td><td>$\iint_Q\sqrt{EG-F^2}$ $du\,dv$</td><td>Térképtől független terület</td></tr>
      <tr><td>Irányíthatóság</td><td>$\det dh\gt 0\iff$ globális $\mathbf N$</td><td>Két külön oldal (nem Möbius)</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> Az első alapforma megméri a hosszakat és a szögeket a felületen <i>belül</i>, de egy sík és egy henger első alapformája pontosan megegyezik. Hogy megkülönböztessük a görbülést a térben, a 3. fejezetben azt nézzük meg, hogyan fordul el az $\mathbf N$ normálvektor.</p>
  <span class="folio">43</span>
</section>

<section class="pg chap" data-name="2. fejezet · Feladatbank">
  <p class="kicker">2. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Kétköpenyű hiperboloid.</b> Mutasd meg a reguláris érték tételével, hogy $S=\{(x,y,z): z^2-x^2-y^2=1\}$ reguláris felület, és írd fel a $(0,0,1)$ pontbeli érintősíkját.
      <br><i>Ellenőrzés:</i> $\nabla f=(-2x,-2y,2z)=\mathbf 0$ csak az origóban, ahol $f=0\ne 1;$ az érintősík $z=1.$</li>
    <li><b>Sztereografikus metrika.</b> Számold ki az $S^2\setminus\{N\}$ sztereografikus paraméterezésének $E,$ $F,$ $G$ együtthatóit (27. lap), és értékeld ki $(u,v)=(1,2)$-ben.
      <br><i>Ellenőrzés:</i> $E=G=\frac{4}{(u^2+v^2+1)^2},\;F=0$ (konform térkép); $(1,2)$-ben $E=G=\frac{1}{9}.$</li>
    <li><b>Forgásfelület metrikája.</b> Számold ki a 31. lapon bevezetett $\mathbf x(u,v)=(r(u)\cos v,\;r(u)\sin v,\;h(u))$ forgásfelület első alapformáját.
      <br><i>Ellenőrzés:</i> $E=(r')^2+(h')^2,\;F=0,\;G=r(u)^2.$</li>
    <li><b>Katenoid felszíne.</b> A katenoid $\mathbf x(u,v)=(\cosh u\cos v,\;\cosh u\sin v,\;u).$ Számold ki a felszínét $u\in[-1,1],\;v\in[0,2\pi]$ tartományon.
      <br><i>Ellenőrzés:</i> $E=G=\cosh^2 u,\;F=0;$ $A=2\pi\bigl(1+\frac{1}{2}\sinh 2\bigr)\approx 17{,}68.$</li>
    <li><b>Csúcs nélküli kúp irányíthatósága.</b> Irányítható-e az $S=\{(x,y,z): z=\sqrt{x^2+y^2},\;z\gt 0\}$ kúp?
      <br><i>Ellenőrzés:</i> igen, globális grafikonfelület egyetlen térképpel, egységnormálisa $\mathbf N=\frac{1}{\sqrt 2}\bigl(-\frac{x}{z},-\frac{y}{z},1\bigr).$</li>
  </ol>
  <span class="folio">44</span>
</section>

<section class="pg chap" data-name="Kísérlet · Az első alapforma (útmutató)">
  <p class="kicker">2. fejezet, interaktív kísérlet</p>
  <h2>Hogyan torzul egy kis kör a felületen?</h2>
  <p class="dropcap">A szemközti laborban egymás mellett látod az $(u,v)$ paramétersíkot és a 3D felületet. A bal oldali síkban mindig ugyanazt a kis vörös kört és ugyanazt a $45^\circ$-os arany–cián irány-párt rajzoljuk az aktuális $(u,v)$ pont köré.</p>
  <p>A jobb oldalon azt látod, mivé torzítja az $\mathbf x(u,v)$ térkép ugyanezt a kört a hajló felületen: ez a <i>metrikus ellipszis</i> (térképészetben Tissot-ellipszis). Hosszúságai $\sqrt E$ és $\sqrt G$ arányában nyúlnak, területét $\sqrt{EG-F^2}$ szabja meg, az arany–cián irányok valódi szöge ($\vartheta$) pedig eltérhet $45^\circ$-tól, ha $E\ne G.$</p>
  <ol class="steps">
    <li><b>Gömb:</b> húzd az $u$ (pólustávolság) csúszkát az egyenlítőtől a pólus felé. Figyeld meg, hogyan lapul össze vízszintesen az ellipszis ($G\to 0$), és hogyan csökken $\sqrt{EG-F^2}.$</li>
    <li><b>Tórusz:</b> vidd végig $u$-t a külső egyenlítőtől a belső lyuk felé: kint nagy a $G$ és széles az ellipszis, bent kicsi a $G,$ és a $45^\circ$-os irány-pár szöge látványosan megugrik.</li>
    <li><b>Helikoid:</b> állítsd $u$-t a közepére ($u=0$, tengely), majd húzd kifelé: $E=1$ állandó marad, de $G=u^2+a^2$ gyorsan nő.</li>
    <li><b>Möbius-szalag:</b> hagyd $u$-t középen ($u=0$), és húzd végig $v$-t $0$-tól $6{,}28$-ig ($2\pi$): a piros $\mathbf N$ normálvektor folyamatosan elfordul, és visszaérve pontosan ellentétes irányba mutat.</li>
  </ol>
  <span class="folio">45</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Az első alapforma">
  <div class="demo-head"><h3>Az első alapforma</h3><span>Paramétersík, 3D felület és metrikus ellipszis</span></div>
  <div class="demo" data-demo="docarmo-b">
    <div class="dcv"><canvas aria-label="Paramétersík és 3D felület metrikus ellipszissel és normálvektorral"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Felület kiválasztása">
        <button class="chip on" type="button" data-mode="sphere">Gömb</button>
        <button class="chip" type="button" data-mode="torus">Tórusz</button>
        <button class="chip" type="button" data-mode="helicoid">Helikoid</button>
        <button class="chip" type="button" data-mode="mobius">Möbius</button>
        <button class="chip" type="button" data-anim>Forgat</button>
      </div>
      <div class="rowc"><label for="dc2-u">paraméter u</label><input id="dc2-u" type="range" data-k="u" min="0" max="1" step="0.01" value="0.32"><span class="val" data-v="u">1,11</span></div>
      <div class="rowc"><label for="dc2-v">paraméter v</label><input id="dc2-v" type="range" data-k="v" min="0" max="1" step="0.01" value="0.28"><span class="val" data-v="v">1,76</span></div>
      <div class="readout"><span>E: <b data-e>—</b></span><span>G: <b data-g>—</b></span><span>√(EG−F²): <b data-det>—</b></span><span>45°→ϑ: <b data-ang>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany vektor az $\mathbf x_u$, cián az $\mathbf x_v$ érintővektor, vörös az $\mathbf N$ egységnormális és a felületre torzuló metrikus ellipszis.</p>
  <span class="folio">46</span>
</section>
`,2);
}
