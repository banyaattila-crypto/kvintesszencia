'use strict';
/* VII. kötet (Kittel), 2. fejezet: Hullámelhajlás és reciprokrács (27–50. lap) */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA;
const T=Math.PI*2,SZ='stroke-dasharray:5 3';
const colHex=s=>s===V?'#8c1d1d':s===A?'#a87420':'#3a2c1c';
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Diffrakciós és reciprokrács ábra">${doboz(8,w-16,4,h-8)}${b}</svg>`;
const gorbe=(f,a,b,n,s,w=1.7,e='')=>vonal(ut(sor(a,b,n,f),q=>q[0],q=>q[1]),s,w,e);
const pont=(x,y,r=3.5,s=V)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${colHex(s)}"/>`;
const nyil=(x1,y1,x2,y2,s=V,w=1.8)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,ah=6.5,aw=3.2,bx=x2-ux*ah,by=y2-uy*ah;return vonal(`M${(+x1).toFixed(1)} ${(+y1).toFixed(1)}L${(+x2).toFixed(1)} ${(+y2).toFixed(1)}`,s,w)+`<polygon points="${(+x2).toFixed(1)},${(+y2).toFixed(1)} ${(bx-uy*aw).toFixed(1)},${(by+ux*aw).toFixed(1)} ${(bx+uy*aw).toFixed(1)},${(by-ux*aw).toFixed(1)}" fill="${colHex(s)}"/>`};
const ft=(x,y,t,a='start')=>`<text class="ft" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}">${t}</text>`;
const fl=(x,y,t,a='start')=>`<text class="fl" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}">${t}</text>`;
const fc=(x,y,t)=>`<text class="flt" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}">${t}</text>`;

/* 27. lap: Bragg-törvény 2d sin(theta) = n lambda geometriai levezetése */
const braggAbra=(()=>{
 const y1=68,y2=110;
 /* felső és alsó atomsor */
 let rows=vonal(`M44 ${y1}H424M44 ${y2}H424`,K,1.0,SZ);
 for(let i=0;i<6;i++)rows+=pont(74+i*64,y1,3.5,K)+pont(74+i*64,y2,3.5,K);
 /* felső sugár: (126,24) -> (202,68) -> (278,24); alsó sugár: (78,24) -> (226,110) -> (374,24) */
 /* pontos szög: tan theta = 42 / 72 -> theta = 30,2 fok */
 const p1=[202,y1],p2=[226,y2];
 const rays=nyil(130,26,p1[0],p1[1],A,1.9)+nyil(p1[0],p1[1],274,26,A,1.9)
  +nyil(82,26,p2[0],p2[1],V,2.0)+nyil(p2[0],p2[1],370,26,V,2.0);
 /* merőlegesek p1-ből az alsó beeső és visszavert sugárra -> többletút d sin theta + d sin theta */
 const qL=[196,92],qR=[256,92];
 const extra=vonal(`M${p1[0]} ${p1[1]}L${qL[0]} ${qL[1]}M${p1[0]} ${p1[1]}L${qR[0]} ${qR[1]}`,K,1.0,SZ)
  +vonal(`M${qL[0]} ${qL[1]}L${p2[0]} ${p2[1]}L${qR[0]} ${qR[1]}`,V,3.2)
  +vonal(`M64 ${y1}V${y2}`,A,1.4)+fl(56,93,'d','end')
  +fl(162,62,'θ')+fl(244,62,'θ')
  +fl(226,134,'többletút = d sin θ + d sin θ = 2d sin θ = nλ','middle');
 return svg(468,146,`${fc(24,18,'BRAGG-VISSZAVERŐDÉS ATOMI SÍKOKRÓL')}`+rows+rays+extra);
})();

/* 30. lap: Periodikus n(r) elektronsűrűség és Fourier-komponensei (1D) */
const fourier1D=(()=>{
 /* bal: 1D periodikus sűrűség a periódussal */
 const b1=fc(22,16,'VALÓDI TÉR: n(x + a) = n(x)')
  +vonal('M26 116H216',K,1.1)
  +gorbe(x=>[26+x*190,116-58*(.45+.35*Math.cos(T*3*x)+.20*Math.cos(T*6*x))],0,1,120,V,2.1)
  +vonal('M58 118V126M121 118V126',A,1.4)+ft(89,136,'a','middle');
 /* jobb: diszkrét G_p = 2pi p / a pálcikák a Fourier-térben */
 const b2=fc(256,16,'RECIPROK TÉR: G = 2πp / a')
  +vonal('M256 116H448',K,1.1)
  +[[-2,16],[-1,44],[0,72],[1,44],[2,16]].map(([p,h])=>{
   const x=352+p*38;
   return vonal(`M${x} 116V${116-h}`,V,2.4)+pont(x,116-h,3.2,V)+ft(x,130,p===0?'0':`${p}b`,'middle');
  }).join('')
  +ft(352,142,'b = 2π / a','middle');
 return svg(468,148,b1+b2);
})();

/* 31. lap: Valódi rács (a1, a2) vs reciprokrács (b1, b2): fordított hossz és merőlegesség */
const valodiRecip=(()=>{
 /* bal: ferde/téglalap 2D rács: a1 hosszú, a2 rövid */
 let b1=fc(22,16,'VALÓDI RÁCS (a₁ > a₂)');
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)b1+=pont(42+i*56,112-j*30,3.3,K);
 b1+=nyil(42,112,98,112,V,2.0)+fl(70,126,'a₁','middle');
 b1+=nyil(42,112,42,82,A,2.0)+fl(32,98,'a₂','end');
 /* jobb: reciprok rács: b1 rövid, b2 hosszú */
 let b2=fc(256,16,'RECIPROKRÁCS (b₁ < b₂)');
 for(let i=0;i<4;i++)for(let j=0;j<2;j++)b2+=pont(274+i*32,112-j*56,3.3,K);
 b2+=nyil(274,112,306,112,V,2.0)+fl(290,126,'b₁=2π/a₁','middle');
 b2+=nyil(274,112,274,56,A,2.0)+fl(266,84,'b₂','end');
 b2+=ft(356,140,'bᵢ · aⱼ = 2π δᵢⱼ','middle');
 return svg(468,148,b1+b2+nyil(190,82,248,82,K,1.5)+fl(219,72,'Fourier','middle'));
})();

/* 35. lap: Szórási vektor Delta k = k' - k = G és Bragg-háromszög */
const szorasAbra=(()=>{
 const b1=fc(22,16,'SZÓRÁS: Δk = k′ − k = G')
  +nyil(48,108,162,72,A,2.1)+fl(100,104,'k')
  +nyil(48,108,162,36,V,2.1)+fl(96,58,'k′')
  +nyil(162,72,162,36,K,2.1)+fl(170,56,'Δk = G')
  +ft(116,136,'rugalmas szórás: |k′| = |k|','middle');
 /* jobb: 2 k . G + G^2 = 0 -> k vetülete G-re pontosan -G/2 */
 const b2=fc(256,16,'BRAGG-SÍK: k · (G/2) = (G/2)²')
  +vonal('M354 30V124',V,2.0,SZ)+fl(360,40,'felezősík')
  +pont(284,78,3.6,K)+pont(424,78,3.6,V)
  +nyil(284,78,424,78,K,1.6)+fl(396,70,'G','middle')
  +nyil(284,78,354,48,A,2.0)+fl(312,56,'k')
  +fl(354,136,'k végpontja a felezősíkon','middle');
 return svg(468,148,b1+b2);
})();

/* 35. lap: Ewald-szerkesztés 2D reciprokrácsban */
const ewaldAbra=(()=>{
 const ox=242,oy=92,sp=36;
 /* C = (ox - 1.5*sp, oy + 0.5*sp), O=(ox,oy) -> R = hypot(1.5, 0.5)*sp;
    G = (-1, 1) -> (ox-sp, oy-sp): dist from C = hypot(0.5, -1.5)*sp = R (pontos találat) */
 const cx2=ox-1.5*sp,cy2=oy+0.5*sp,R2=Math.hypot(1.5*sp,0.5*sp);
 const gx=ox-sp,gy=oy-sp;
 let pts='';
 for(let i=-3;i<=2;i++)for(let j=-1;j<=1;j++){
  pts+=pont(ox+i*sp,oy-j*sp,(i===0&&j===0)?4.0:2.8,(i===-1&&j===1)?V:K);
 }
 return svg(468,150,
  `${fc(24,16,'EWALD-GÖMB A RECIPROKRÁCSBAN (G = (−1, 1))')}`
 +`<circle cx="${cx2.toFixed(1)}" cy="${cy2.toFixed(1)}" r="${R2.toFixed(1)}" style="fill:rgba(133,96,34,.09);stroke:#856022;stroke-width:1.7"/>`
 +pts
 +nyil(cx2,cy2,ox,oy,A,2.1)+fl((cx2+ox)/2+4,(cy2+oy)/2+12,'k')
 +nyil(cx2,cy2,gx,gy,V,2.1)+fl((cx2+gx)/2-14,(cy2+gy)/2,'k′','end')
 +nyil(ox,oy,gx,gy,K,1.7)+fl((ox+gx)/2+8,(oy+gy)/2-4,'G')
 +pont(cx2,cy2,3.4,A)+ft(cx2-8,cy2+12,'C','end')+ft(ox+8,oy+12,'O')
 +fl(340,62,'sugár = 2π/λ')
 +fl(340,84,'G pont a körön')
 +fl(340,102,'→ Bragg-csúcs'));
})();

/* 39. lap: 1D és 2D első + második Brillouin-zóna */
const bz2D=(()=>{
 /* bal: 1D zóna [-pi/a, pi/a] */
 const b1=fc(22,16,'1D ELSŐ BRILLOUIN-ZÓNA')
  +vonal('M32 82H212',K,1.2)
  +vonal('M86 82H158',V,4.0)
  +vonal('M86 58V106M158 58V106',A,1.5,SZ)
  +pont(50,82,3.4,K)+pont(122,82,3.8,V)+pont(194,82,3.4,K)
  +ft(86,120,'−π/a','middle')+ft(122,120,'0','middle')+ft(158,120,'+π/a','middle')
  +ft(122,138,'határokon Bragg-reflexió','middle');
 /* jobb: 2D négyzetrács 1. (négyzet) és 2. (4 háromszög -> gyémánt) Brillouin-zóna */
 const cx=354,cy=80,s=28;
 const b2=fc(256,16,'2D: 1. ÉS 2. BRILLOUIN-ZÓNA')
  /* 2. zóna (külső gyémánt: csúcsok (0, +-2s), (+-2s, 0)) */
  +`<polygon points="${cx},${cy-2*s} ${cx+2*s},${cy} ${cx},${cy+2*s} ${cx-2*s},${cy}" style="fill:rgba(133,96,34,.18);stroke:#856022;stroke-width:1.6"/>`
  /* 1. zóna (belső négyzet: +-s) */
  +`<rect x="${cx-s}" y="${cy-s}" width="${2*s}" height="${2*s}" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.9"/>`
  +pont(cx,cy,3.5,V)+fl(cx,cy+15,'1.','middle')+fl(cx,cy-s-10,'2.','middle')
  +ft(cx,142,'mindkét zóna területe = (2π/a)²','middle');
 return svg(468,148,b1+b2);
})();

/* 40. lap: 3D Brillouin-zónák (SC kocka, BCC rombododekaéder, FCC csonkolt oktaéder) */
const bz3D=(()=>{
 /* 1. SC kocka */
 const b1=fc(24,16,'SC: KOCKA (6 LAP)')
  +`<polygon points="56,56 106,56 106,106 56,106" style="fill:rgba(133,96,34,.12);stroke:#241c14;stroke-width:1.4"/>`
  +`<polygon points="56,56 76,38 126,38 106,56" style="fill:rgba(133,96,34,.20);stroke:#241c14;stroke-width:1.4"/>`
  +`<polygon points="106,56 126,38 126,88 106,106" style="fill:rgba(133,96,34,.16);stroke:#241c14;stroke-width:1.4"/>`
  +ft(86,136,'V = (2π/a)³','middle');
 /* 2. BCC -> rombododekaéder (12 rombuszlap, 2D sziluett + elülső élek) */
 const cx2=234,cy2=78;
 const b2=fc(170,16,'BCC: ROMBODODEKAÉDER')
  +`<polygon points="${cx2},${cy2-42} ${cx2+36},${cy2-20} ${cx2+36},${cy2+20} ${cx2},${cy2+42} ${cx2-36},${cy2+20} ${cx2-36},${cy2-20}" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.6"/>`
  +vonal(`M${cx2} ${cy2-42}L${cx2-18} ${cy2-6}L${cx2} ${cy2+22}L${cx2+18} ${cy2-6}Z`,V,1.3)
  +vonal(`M${cx2-36} ${cy2-20}L${cx2-18} ${cy2-6}M${cx2+36} ${cy2-20}L${cx2+18} ${cy2-6}M${cx2} ${cy2+22}V${cy2+42}`,V,1.2)
  +ft(cx2,136,'12 lap · V = 2(2π/a)³','middle');
 /* 3. FCC -> csonkolt oktaéder (14 lap: 8 hatszög + 6 négyzet) */
 const cx3=388,cy3=78;
 const b3=fc(318,16,'FCC: CSONKOLT OKTAÉDER')
  +`<polygon points="${cx3-16},${cy3-40} ${cx3+16},${cy3-40} ${cx3+40},${cy3-16} ${cx3+40},${cy3+16} ${cx3+16},${cy3+40} ${cx3-16},${cy3+40} ${cx3-40},${cy3+16} ${cx3-40},${cy3-16}" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.6"/>`
  /* elülső hatszög és két kis négyzet */
  +`<polygon points="${cx3-14},${cy3-24} ${cx3+14},${cy3-24} ${cx3+26},${cy3} ${cx3+14},${cy3+24} ${cx3-14},${cy3+24} ${cx3-26},${cy3}" style="fill:rgba(140,29,29,.16);stroke:#8c1d1d;stroke-width:1.4"/>`
  +vonal(`M${cx3-16} ${cy3-40}L${cx3-14} ${cy3-24}M${cx3+16} ${cy3-40}L${cx3+14} ${cy3-24}M${cx3+40} ${cy3-16}L${cx3+26} ${cy3}M${cx3-40} ${cy3-16}L${cx3-26} ${cy3}M${cx3-16} ${cy3+40}L${cx3-14} ${cy3+24}M${cx3+16} ${cy3+40}L${cx3+14} ${cy3+24}`,K,1.1)
  +ft(cx3,136,'14 lap · V = 4(2π/a)³','middle');
 return svg(468,148,b1+b2+b3);
})();

/* 43. lap: Kioltási szabályok spektruma: SC, BCC, FCC, Gyémánt */
const kioltasAbra=(()=>{
 const rows=[
  {nm:'SC',s2:[1,2,3,4,5,6,8,9,10,11,12],y:44,col:K},
  {nm:'BCC',s2:[2,4,6,8,10,12],y:72,col:A},
  {nm:'FCC',s2:[3,4,8,11,12],y:100,col:V},
  {nm:'Gyém.',s2:[3,8,11],y:128,col:V}
 ];
 const X=v=>70+(v/12.5)*368;
 let out=fc(24,16,'MEGENGEDETT BRAGG-CSÚCSOK (h² + k² + l² SZERINT)');
 rows.forEach(r=>{
  out+=vonal(`M70 ${r.y}H444`,K,.7)+fl(62,r.y-2,r.nm,'end');
  r.s2.forEach(v=>{out+=vonal(`M${X(v).toFixed(1)} ${r.y}V${r.y-18}`,r.col,2.4)});
 });
 /* (200) kioltás jelzése gyémántnál */
 out+=`<circle cx="${X(4).toFixed(1)}" cy="120" r="5" style="fill:none;stroke:#8c1d1d;stroke-width:1.4;stroke-dasharray:2 2"/>`
  +ft(X(4)+8,123,'(200) kioltva');
 [1,2,3,4,6,8,11,12].forEach(v=>{out+=ft(X(v),142,String(v),'middle')});
 return svg(468,148,out);
})();

/* 45. lap: Pordiffrakció Debye-Scherrer kúpjai és 2theta csúcsok */
const porAbra=(()=>{
 const b1=fc(22,16,'PORDIFFRAKCIÓ (DEBYE–SCHERRER)')
  +nyil(24,78,86,78,A,2.0)+fl(48,70,'nyaláb','middle')
  +`<rect x="86" y="64" width="12" height="28" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.4"/>`
  +vonal('M98 78L206 34M98 78L206 122M98 78L206 52M98 78L206 104',V,1.4)
  +`<ellipse cx="206" cy="78" rx="12" ry="44" style="fill:none;stroke:#8c1d1d;stroke-width:1.6"/>`
  +`<ellipse cx="206" cy="78" rx="7" ry="26" style="fill:none;stroke:#a87420;stroke-width:1.6"/>`
  +ft(116,138,'véletlen kristálykák → kúpok (2θ)','middle');
 /* jobb: Cu (FCC) pordiffrakciós csúcsok 2theta mentén: 43,4; 50,5; 74,2; 90,1 fok */
 const X=d=>266+((d-30)/70)*176;
 const b2=fc(256,16,'RÉZ (FCC) MÉRT CSÚCSAI (2θ)')
  +vonal('M262 118H446',K,1.2)
  +[[43.36,74,'111'],[50.50,48,'200'],[74.21,36,'220'],[90.05,40,'311']].map(([d,ht,lb])=>
   vonal(`M${X(d).toFixed(1)} 118V${118-ht}`,V,2.4)+ft(X(d),118-ht-5,lb,'middle')+ft(X(d),131,`${Math.round(d)}°`,'middle')
  ).join('')
  +ft(354,142,'arány: 3 : 4 : 8 : 11','middle');
 return svg(468,148,b1+b2);
})();

KV.lapok('kittel',String.raw`
<section class="pg chap" data-name="2. fejezet · Hullámelhajlás és reciprokrács">
  <p class="kicker">2. fejezet, hullámelhajlás</p>
  <h2>Hogyan mérjük meg az atomok közötti távolságot?</h2>
  <p class="dropcap">Az 1. fejezetben kész számokkal dolgoztunk: a szilícium rácsállandója $5{,}430\;\text{\AA},$ a konyhasóé $5{,}63\;\text{\AA}.$ De hogyan mérünk meg néhány tized nanométeres távolságokat? Látható fénnyel ($\lambda\approx 5000\;\text{\AA}$) ez lehetetlen, mert egy hullám csak a saját hullámhosszával összemérhető ($\lambda\lesssim 2d$) szerkezeteken hajlik el.</p>
  <figure class="fig">${braggAbra}<figcaption>Bragg egyszerű képe: két szomszédos, $d$ távolságú atomi síkról visszavert sugár útkülönbsége $2d\sin\theta.$ Erősítés pontosan akkor lép fel, ha ez egész számú hullámhossz ($n\lambda$).</figcaption></figure>
  <p><b>A Bragg-törvény ($1913$):</b> ha egy $\lambda$ hullámhosszú síkhullám $\theta$ beesési szöggel (a <i>síktól</i> mérve) éri az atomi síkokat, a mélyebb síkról visszavert sugár pontosan $2d\sin\theta$-val hosszabb utat tesz meg:</p>
  <div class="formula">$$2d\sin\theta=n\lambda,\qquad n=1,2,3,\dots$$</div>
  <p>Mivel $\sin\theta\le 1,$ elhajlás csak akkor jöhet létre, ha $\lambda\le 2d.$ Ezért használunk kristályszerkezet-vizsgálathoz $1\text{–}2\;\text{\AA}$ hullámhosszú <i>röntgenhullámokat</i>, <i>termikus neutronokat</i> vagy <i>elektronnyalábokat</i>.</p>
  <span class="folio">27</span>
</section>

<section class="pg chap" data-name="2-1 · Röntgen, neutron és elektron összevetése">
  <p class="kicker">2-1, a három próbanyaláb</p>
  <h2>Röntgen, neutron, elektron: mit lát az egyik, és mit a másik?</h2>
  <p class="dropcap">Bár a Bragg-törvény ($2d\sin\theta=n\lambda$) minden hullámra ugyanaz, a három különböző próbanyaláb egészen más energiával rendelkezik ugyanazon $\lambda=1{,}50\;\text{\AA}$ hullámhosszon, és a kristály más részével lép kölcsönhatásba.</p>
  <table class="mtab">
    <thead><tr><th>Nyaláb</th><th>Energia ($1{,}50\;\text{\AA}$)</th><th>Mi szórja?</th></tr></thead>
    <tbody>
      <tr><td>Röntgen</td><td>$E=hc/\lambda\approx 8{,}27\;\text{keV}$</td><td>Elektronfelhő (nehéz atom erős)</td></tr>
      <tr><td>Elektron</td><td>$E=h^2/(2m_e\lambda^2)\approx 66{,}8\;\text{eV}$</td><td>Elektrosztatikus mező (felszín)</td></tr>
      <tr><td>Neutron</td><td>$E=h^2/(2m_n\lambda^2)\approx 36{,}4\;\text{meV}$</td><td>Atommag (H is) és spin (mágnes)</td></tr>
    </tbody>
  </table>
  <p><b>Miért nem elég egyetlen módszer?</b> A röntgenhullám a nehéz atomok sok elektronjáról verődik vissza erősen, így a könnyű hidrogénatomokat alig látja. A neutron viszont az atommagról szóródik, ezért kristályvíz és mágneses spinrendszerek vizsgálatára páratlan; ráadásul $36{,}4\;\text{meV}$-es energiája pontosan akkora, mint a kristály rezgéseinek (fononok, 4. fejezet) energiája.</p>
  <p>Az elektron töltése miatt rendkívül erősen szóródik, így csak néhány atomréteg mélyre hatol be: ideális a kristály <i>felszínének</i> feltérképezésére (LEED).</p>
  <span class="folio">28</span>
</section>

<section class="pg chap" data-name="2-1 · Kidolgozott feladatok">
  <p class="kicker">2-1, kidolgozott feladatok</p>
  <h2>Bragg-szögek és de Broglie-energiák számolása</h2>
  <ol class="steps">
    <li><b>Réz anódú röntgencső $K_\alpha$ sugárzása ($\lambda=1{,}54\;\text{\AA}$) esik konyhasóra ($\text{NaCl}$, $a=5{,}63\;\text{\AA}$) és szilíciumra ($\text{Si}$, $a=5{,}430\;\text{\AA}$). Mekkora $\theta$ és $2\theta$ szögben jelenik meg az elsőrendű ($n=1$) Bragg-csúcs az $\text{NaCl}$ $(200)$ és a $\text{Si}$ $(111)$ síkján?</b>
      <br><i>1. lépés (NaCl $(200)$):</i> a síktávolság $d_{200}=a/2=2{,}815\;\text{\AA}.$ A Bragg-törvényből $\sin\theta=\frac{1{,}54}{2\cdot 2{,}815}\approx 0{,}2735\implies \theta\approx 15{,}87^\circ$ (a detektor által mért eltérülési szög $2\theta\approx 31{,}75^\circ$).
      <br><i>2. lépés (Si $(111)$):</i> $d_{111}=\frac{5{,}430}{\sqrt 3}\approx 3{,}135\;\text{\AA}.$ Innen $\sin\theta=\frac{1{,}54}{2\cdot 3{,}135}\approx 0{,}2456\implies \theta\approx 14{,}22^\circ,$ $2\theta\approx 28{,}44^\circ.$</li>
    <li><b>Mekkora mozgási energiája (eV-ban) van egy $\lambda=1{,}50\;\text{\AA}$ hullámhosszú elektronnak és egy ugyanilyen hullámhosszú neutronnak?</b>
      <br><i>1. lépés (impulzus):</i> de Broglie képletéből $p=h/\lambda=\frac{6{,}626\times 10^{-34}}{1{,}50\times 10^{-10}}\approx 4{,}417\times 10^{-24}\;\text{kg}\cdot\text{m/s}.$
      <br><i>2. lépés (elektron):</i> $E_e=\frac{p^2}{2m_e}=\frac{(4{,}417\times 10^{-24})^2}{2\cdot 9{,}109\times 10^{-31}}\approx 1{,}071\times 10^{-17}\;\text{J}\approx 66{,}8\;\text{eV}.$
      <br><i>3. lépés (neutron):</i> mivel $m_n\approx 1839\,m_e,$ az energia ugyanannyiszor kisebb: $E_n\approx \frac{66{,}8}{1839}\approx 0{,}0364\;\text{eV}=36{,}4\;\text{meV}.$</li>
  </ol>
  <span class="folio">29</span>
</section>

<section class="pg chap" data-name="2-2 · A kristály Fourier-sora és a reciprokrács">
  <p class="kicker">2-2, periodikus függvények Fourier-tere</p>
  <h2>Miért születik meg a reciprokrács a Fourier-sorból?</h2>
  <p class="dropcap">A Bragg-törvény egyszerű és szemléletes, de két dolgot nem mond meg: <i>milyen erősek</i> a visszavert csúcsok, és hogyan működik a szórás bonyolult bázisokon? Ehhez a kristály <i>elektronsűrűségét</i> ($n(\mathbf r)$) kell megvizsgálnunk. Mivel a kristály periodikus, $n(\mathbf r+\mathbf T)=n(\mathbf r)$ minden $\mathbf T$ rácsvektorra.</p>
  <figure class="fig">${fourier1D}<figcaption>Egy $a$ periódusú 1D függvény Fourier-sorában kizárólag a $2\pi/a$ hullámszám egész többszörösei ($G_p=2\pi p/a$) jelenhetnek meg.</figcaption></figure>
  <p><b>Lépésenkénti átmenet 1D-ből 3D-be:</b> egy dimenzióban minden $a$ periódusú függvény felírható $n(x)=\sum_{p\in\mathbb Z} n_p\,e^{i(2\pi p/a)x}$ alakban, mert $e^{i(2\pi p/a)(x+a)}=e^{i 2\pi p}e^{i(2\pi p/a)x}=e^{i(2\pi p/a)x}.$ Három dimenzióban ugyanez történik:</p>
  <div class="formula">$$n(\mathbf r)=\sum_{\mathbf G} n_{\mathbf G}\,e^{i\mathbf G\cdot\mathbf r}$$</div>
  <p>Mely $\mathbf G$ hullámvektorokra marad változatlan $e^{i\mathbf G\cdot(\mathbf r+\mathbf T)}=e^{i\mathbf G\cdot\mathbf r}$ minden $\mathbf T=u_1\mathbf a_1+u_2\mathbf a_2+u_3\mathbf a_3$ rácseltolásnál? Pontosan azokra, amelyekre $\mathbf G\cdot\mathbf T$ a $2\pi$ egész többszöröse ($e^{i\mathbf G\cdot\mathbf T}=1$). Ezek a $\mathbf G$ vektorok maguk is egy rácsot alkotnak a hullámszámtérben: ez a <b>reciprokrács</b>.</p>
  <span class="folio">30</span>
</section>

<section class="pg chap" data-name="2-2 · A reciprokrács bázisvektorai és tulajdonságai">
  <p class="kicker">2-2, pontos definíció</p>
  <h2>Hogyan számoljuk ki a $\mathbf b_1, \mathbf b_2, \mathbf b_3$ reciprok vektorokat?</h2>
  <p class="dropcap">Keressük meg azt a három $\mathbf b_1,\mathbf b_2,\mathbf b_3$ bázisvektort, amellyel minden reciprokrács-vektor $\mathbf G=v_1\mathbf b_1+v_2\mathbf b_2+v_3\mathbf b_3$ ($v_i\in\mathbb Z$) alakban felírható úgy, hogy $\mathbf G\cdot\mathbf T=2\pi(v_1u_1+v_2u_2+v_3u_3)\in 2\pi\mathbb Z.$ Ehhez pontosan a $\mathbf b_i\cdot\mathbf a_j=2\pi\delta_{ij}$ ortogonalitás kell:</p>
  <div class="formula">$$\begin{aligned}\mathbf b_1&=2\pi\,\frac{\mathbf a_2\times\mathbf a_3}{V_c},\qquad \mathbf b_2=2\pi\,\frac{\mathbf a_3\times\mathbf a_1}{V_c}\\ \mathbf b_3&=2\pi\,\frac{\mathbf a_1\times\mathbf a_2}{V_c},\qquad V_c=\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)\end{aligned}$$</div>
  <figure class="fig">${valodiRecip}<figcaption>A reciprokrácsban minden megfordul: ahol a valódi rács tágas ($a_1$ nagy), ott a reciprokrács sűrű ($b_1=2\pi/a_1$ kicsi), és fordítva. A $\mathbf b_1$ vektor mindig merőleges $\mathbf a_2$-re és $\mathbf a_3$-ra.</figcaption></figure>
  <p><b>Két kulcstulajdonság (1. fejezet Miller-síkjainak igazi jelentése):</b></p>
  <ol class="steps">
    <li><b>Merőlegesség:</b> a $\mathbf G_{hkl}=h\mathbf b_1+k\mathbf b_2+l\mathbf b_3$ vektor <i>minden</i> kristályrendszerben pontosan merőleges a $(hkl)$ síkra. (Ellenőrzés: a sík két irányvektora $\frac{\mathbf a_1}{h}-\frac{\mathbf a_2}{k}$ és $\frac{\mathbf a_2}{k}-\frac{\mathbf a_3}{l};$ skalárszorzatuk $\mathbf G_{hkl}$-lel $2\pi-2\pi=0.$)</li>
    <li><b>Síktávolság:</b> a szomszédos $(hkl)$ síkok távolsága pontosan $d_{hkl}=\frac{2\pi}{|\mathbf G_{hkl}|}$ (a legkisebb közös osztó nélküli $(hkl)$-re).</li>
  </ol>
  <span class="folio">31</span>
</section>

<section class="pg chap" data-name="2-2 · A három köbös rács reciprokrácsa">
  <p class="kicker">2-2, SC, BCC és FCC a Fourier-térben</p>
  <h2>BCC reciproka FCC, FCC reciproka BCC</h2>
  <p class="dropcap">Alkalmazzuk a 31. lap keresztszorzatos képletét a három köbös Bravais-rácsra. Az egyszerű köbös rácsnál ($\mathbf a_1=a\hat{\mathbf x}$ stb.) azonnal $\mathbf b_1=\frac{2\pi}{a}\hat{\mathbf x}$ adódik: az <b>SC reciprokrácsa újra SC</b>, rácsállandója $\frac{2\pi}{a}.$</p>
  <p>A két centrált köbös rács viszont egymásba alakul át:</p>
  <ol class="steps">
    <li><b>BCC $\longrightarrow$ FCC:</b> a 10. lapról a BCC primitív vektorai $\mathbf a_1=\frac{a}{2}(-1,1,1),$ $\mathbf a_2=\frac{a}{2}(1,-1,1),$ $\mathbf a_3=\frac{a}{2}(1,1,-1),$ cellatérfogata $V_c=\frac{a^3}{2}.$ Keresztszorzattal $\mathbf a_2\times\mathbf a_3=\frac{a^2}{4}(0,2,2)=\frac{a^2}{2}(0,1,1).$ Behelyettesítve a képletbe:
      <br>$\mathbf b_1=\frac{2\pi}{a}(0,1,1),\;$ $\mathbf b_2=\frac{2\pi}{a}(1,0,1),\;$ $\mathbf b_3=\frac{2\pi}{a}(1,1,0).$
      <br>Ez pontosan egy <b>FCC rács</b> primitív vektorhármasa, amelynek konvencionális kockaéle $\frac{4\pi}{a}.$</li>
    <li><b>FCC $\longrightarrow$ BCC:</b> az FCC primitív vektorai $\mathbf a_1=\frac{a}{2}(0,1,1)$ stb., $V_c=\frac{a^3}{4}.$ Kiszámolva $\mathbf a_2\times\mathbf a_3=\frac{a^2}{4}(-1,1,1),$ osztva $V_c$-vel:
      <br>$\mathbf b_1=\frac{2\pi}{a}(-1,1,1),\;$ $\mathbf b_2=\frac{2\pi}{a}(1,-1,1),\;$ $\mathbf b_3=\frac{2\pi}{a}(1,1,-1).$
      <br>Ez pedig pontosan egy $\frac{4\pi}{a}$ élű <b>BCC rács</b> primitív vektorhármasa.</li>
  </ol>
  <p>Mivel a reciprokrács reciprokrácsa visszaadja a valódi rácsot, a két eredmény kölcsönösen ellenőrzi egymást.</p>
  <span class="folio">32</span>
</section>

<section class="pg chap" data-name="2-2 · Kidolgozott feladatok">
  <p class="kicker">2-2, kidolgozott feladatok</p>
  <h2>A reciprokrács cellájának térfogata és síktávolság</h2>
  <ol class="steps">
    <li><b>Bizonyítsd be, hogy a reciprokrács primitív elemi cellájának térfogata $V_{\text{rec}}=|\mathbf b_1\cdot(\mathbf b_2\times\mathbf b_3)|=\frac{(2\pi)^3}{V_c}.$</b>
      <br><i>1. lépés (mátrixos írás):</i> rakjuk az $\mathbf a_1,\mathbf a_2,\mathbf a_3$ sorvektorokat egy $A$ mátrixba, $\mathbf b_1,\mathbf b_2,\mathbf b_3$-at pedig egy $B$ mátrixba.
      <br><i>2. lépés (szorzatmátrix):</i> a $\mathbf b_i\cdot\mathbf a_j=2\pi\delta_{ij}$ összefüggés pontosan azt jelenti, hogy $B A^T=2\pi I_3.$
      <br><i>3. lépés (determináns):</i> vegyük mindkét oldal determinánsát: $\det(B)\cdot\det(A)=(2\pi)^3.$ Mivel $|\det A|=V_c$ és $|\det B|=V_{\text{rec}},$ azonnal kapjuk $V_{\text{rec}}=\frac{(2\pi)^3}{V_c}.$ (Így BCC-re $2(2\pi/a)^3,$ FCC-re $4(2\pi/a)^3.$)</li>
    <li><b>Ellenőrizd a $d_{hkl}=2\pi/|\mathbf G_{hkl}|$ képletet egy ortorombos ($a_1,a_2,a_3$, derékszögű) rácsra.</b>
      <br><i>1. lépés:</i> a reciprok bázis $\mathbf b_1=\frac{2\pi}{a_1}\hat{\mathbf x},$ $\mathbf b_2=\frac{2\pi}{a_2}\hat{\mathbf y},$ $\mathbf b_3=\frac{2\pi}{a_3}\hat{\mathbf z}.$
      <br><i>2. lépés:</i> $\mathbf G_{hkl}=2\pi\bigl(\frac{h}{a_1},\;\frac{k}{a_2},\;\frac{l}{a_3}\bigr),$ hossza $2\pi\sqrt{(h/a_1)^2+(k/a_2)^2+(l/a_3)^2}.$
      <br><i>3. lépés:</i> $d_{hkl}=\frac{2\pi}{|\mathbf G_{hkl}|}=\bigl[(h/a_1)^2+(k/a_2)^2+(l/a_3)^2\bigr]^{-1/2},$ amely hajszálpontosan megegyezik a 12. lap geometriai képletével.</li>
  </ol>
  <span class="folio">33</span>
</section>

<section class="pg chap" data-name="2-3 · Szórt hullámamplitúdó és a Laue-egyenletek">
  <p class="kicker">2-3, a diffrakció hullámtana</p>
  <h2>A szórási feltétel ($\Delta\mathbf k = \mathbf G$) és a Laue-egyenletek</h2>
  <p class="dropcap">Most jön a híd a Fourier-sor és a kísérlet között. Bocsássunk $\mathbf k$ hullámvektorú síkhullámot ($|\mathbf k|=2\pi/\lambda$) a kristályra, és mérjük a $\mathbf k'$ irányba rugalmasan ($|\mathbf k'|=|\mathbf k|$) szórt hullám $F$ amplitúdóját. Egy $\mathbf r$ helyen lévő $n(\mathbf r)\,dV$ térfogatelem fáziseltolódása a kezdőponthoz képest $e^{i(\mathbf k-\mathbf k')\cdot\mathbf r}=e^{-i\Delta\mathbf k\cdot\mathbf r},$ ahol $\Delta\mathbf k=\mathbf k'-\mathbf k$ a <i>szórási vektor</i>.</p>
  <p>A teljes kristályból érkező amplitúdó az integrál, amelybe beírjuk a 30. lap Fourier-sorát:</p>
  <div class="formula">$$F=\int n(\mathbf r)\,e^{-i\Delta\mathbf k\cdot\mathbf r}\,dV=\sum_{\mathbf G} n_{\mathbf G}\int e^{i(\mathbf G-\Delta\mathbf k)\cdot\mathbf r}\,dV$$</div>
  <p>Egy nagy kristályban az $e^{i\mathbf q\cdot\mathbf r}$ rezgő integrál minden $\mathbf q\ne\mathbf 0$-ra kioltja önmagát, és <i>csak akkor marad meg hatalmas csúcsként</i>, ha a kitevő pontosan eltűnik: $\Delta\mathbf k=\mathbf G.$ Ezt nevezzük a <b>Laue-féle szórási feltételnek</b>:</p>
  <figure class="fig">${szorasAbra}<figcaption>Rugalmas szórásnál $|\mathbf k'|=|\mathbf k+\mathbf G|=|\mathbf k|.$ Négyzetre emelve $2\mathbf k\cdot\mathbf G+G^2=0,$ vagyis $\mathbf k$ végpontjának a $\mathbf G$ szakasz felezőmerőleges síkjára kell esnie.</figcaption></figure>
  <p>Ha a $\Delta\mathbf k=\mathbf G$ vektor-egyenletet skalárisan beszorozzuk $\mathbf a_1,\mathbf a_2,\mathbf a_3$-mal, megkapjuk a három <i>Laue-egyenletet</i>: $\mathbf a_1\cdot\Delta\mathbf k=2\pi v_1,$ $\mathbf a_2\cdot\Delta\mathbf k=2\pi v_2,$ $\mathbf a_3\cdot\Delta\mathbf k=2\pi v_3.$</p>
  <span class="folio">34</span>
</section>

<section class="pg chap" data-name="2-3 · Az Ewald-gömb szerkesztése">
  <p class="kicker">2-3, geometria a reciproktérben</p>
  <h2>Az Ewald-gömb: mely csúcsok látszanak egy adott hullámhossznál?</h2>
  <p class="dropcap">Ewald egyetlen rajzba sűrítette a rugalmassági feltételt ($|\mathbf k'|=|\mathbf k|$) és a Laue-feltételt ($\mathbf k'-\mathbf k=\mathbf G$). Hogyan építsük fel?</p>
  <ol class="steps">
    <li>Rajzold fel a kristály reciprokrácsát, és jelölj ki egy $O$ origót.</li>
    <li>Mérd fel az $O$ pontba <i>beérkező</i> $\mathbf k$ beeső hullámvektort (hossza $k=2\pi/\lambda$): a kezdőpontja legyen $C$ ($C=-\mathbf k$).</li>
    <li>Rajzolj $C$ középponttal $k=2\pi/\lambda$ sugarú gömböt (ez az <b>Ewald-gömb</b>). A gömb áthalad az $O$ origón.</li>
  </ol>
  <figure class="fig">${ewaldAbra}<figcaption>Diffrakciós csúcs pontosan akkor keletkezik, ha az Ewald-gömb felszíne az $O$ origón kívül egy másik $\mathbf G$ reciprokrácspontot is eltalál: ekkor a $C\to\mathbf G$ sugár a szórt $\mathbf k'$ nyaláb.</figcaption></figure>
  <p><b>Két azonnali következmény:</b> (1) Egy rögzített egykristályon, egyetlen monokromatikus $\lambda$-val az Ewald-gömb ritkán talál el pontosan rácspontot: ezért kell vagy a kristályt <i>forgatni</i>, vagy folyamatos spektrumot használni (Laue-módszer), vagy finom <i>port</i> szórni (ahol minden tájolás egyszerre jelen van). (2) A gömb átmérője $2k=4\pi/\lambda,$ így csak a $|\mathbf G|\le 4\pi/\lambda$ vektorok érhetők el (ez pontosan a $\lambda\le 2d$ Bragg-korlát).</p>
  <span class="folio">35</span>
</section>

<section class="pg chap" data-name="2-3 · Kidolgozott feladatok">
  <p class="kicker">2-3, kidolgozott feladatok</p>
  <h2>A Laue- és a Bragg-feltétel egyenértékűsége, Ewald-korlát</h2>
  <ol class="steps">
    <li><b>Bizonyítsd be, hogy a $2\mathbf k\cdot\mathbf G+G^2=0$ vektoros feltétel pontosan megegyezik a $2d\sin\theta=n\lambda$ Bragg-törvénnyel.</b>
      <br><i>1. lépés (előjel és szög):</i> mivel $\mathbf G$ merőleges a visszaverő $(hkl)$ síkra, és $\mathbf k$ a síkkal $\theta$ szöget zár be, a $\mathbf k$ és $-\mathbf G$ közti szög $\frac{\pi}{2}-\theta,$ tehát $-\mathbf k\cdot\mathbf G=kG\sin\theta.$
      <br><i>2. lépés (behelyettesítés):</i> $2\mathbf k\cdot\mathbf G+G^2=0\implies 2kG\sin\theta=G^2\implies 2k\sin\theta=G.$
      <br><i>3. lépés ($k$ és $G$ alakja):</i> $k=2\pi/\lambda.$ Ha a $\mathbf G$ vektor a legkisebb $(hkl)$ irány $n$-szerese, akkor $G=n\cdot\frac{2\pi}{d}.$ Beírva: $2\frac{2\pi}{\lambda}\sin\theta=n\frac{2\pi}{d}\implies 2d\sin\theta=n\lambda.$</li>
    <li><b>Egy $a=4{,}00\;\text{\AA}$ rácsállandójú köbös kristályt $\lambda=1{,}54\;\text{\AA}$ röntgensugárral világítunk meg. Mi a legnagyobb $h^2+k^2+l^2$ érték, amely az Ewald-gömbbel egyáltalán elérhető?</b>
      <br><i>1. lépés (Ewald-átmérő):</i> $|\mathbf G|\le 2k\iff \frac{2\pi}{a}\sqrt{h^2+k^2+l^2}\le\frac{4\pi}{\lambda}\iff \sqrt{h^2+k^2+l^2}\le\frac{2a}{\lambda}.$
      <br><i>2. lépés (számolás):</i> $\frac{2a}{\lambda}=\frac{8{,}00}{1{,}54}\approx 5{,}195.$ Négyzetre emelve $h^2+k^2+l^2\le 26{,}98,$ tehát a legnagyobb lehetséges egész érték $26$ (például a $(510)$ vagy $(431)$ sík).</li>
  </ol>
  <span class="folio">36</span>
</section>

<section class="pg chap" data-name="2-4 · Brillouin-zónák (1D és 2D)">
  <p class="kicker">2-4, Bragg-síkok a hullámszámtérben</p>
  <h2>A Brillouin-zóna: a reciprokrács Wigner–Seitz-cellája</h2>
  <p class="dropcap">A 34. lapon láttuk, hogy a diffrakciós feltétel ($\mathbf k\cdot\frac{1}{2}\mathbf G=\bigl(\frac{1}{2}G\bigr)^2$) pontosan azokat a síkokat jelöli ki a $\mathbf k$-térben, amelyek merőlegesen felezik az origóból a $\mathbf G$ reciprokrácspontokba mutató vektorokat. Ha megkeressük az e felezősíkok által az origó körül bezárt legkisebb tartományt, pontosan a reciprokrács <i>Wigner–Seitz primitív celláját</i> kapjuk: ez az <b>első Brillouin-zóna</b>.</p>
  <figure class="fig">${bz2D}<figcaption>Balra: 1D rácsban az első Brillouin-zóna a $[-\pi/a,\;+\pi/a]$ szakasz. Jobbra: 2D négyzetrácsban az 1. zóna négyzet, a 2. zónát a négy külső háromszög alkotja (együtt pontosan ugyanakkora a területük).</figcaption></figure>
  <p><b>Miért ez a szilárdtestfizika legfontosabb alakzata?</b></p>
  <ol class="steps">
    <li>Minden olyan hullám, amelynek $\mathbf k$ vektora szigorúan az első Brillouin-zóna <i>belsejében</i> marad, szabadon áthalad a rácson diffrakció nélkül.</li>
    <li>Amint $\mathbf k$ eléri a zóna <i>határát</i>, pontosan teljesül a Bragg-feltétel: a hullám visszaverődik, állóhullám alakul ki, és a 4. és 6. fejezetben pont e határokon nyílik meg a fononok és az elektronok <i>tiltott energiasávja</i>.</li>
  </ol>
  <p>A magasabb ($2.,\;3.,\;\dots$) Brillouin-zónák mindegyikének pontosan ugyanaz a térfogata ($V_{\text{BZ}}=(2\pi)^3/V_c$), és $\mathbf G$-eltolásokkal hiánytalanul összerakhatók az első zónába.</p>
  <span class="folio">37</span>
</section>

<section class="pg chap" data-name="2-4 · 3D Brillouin-zónák: SC, BCC és FCC">
  <p class="kicker">2-4, térbeli zónaformák</p>
  <h2>A három köbös rács első Brillouin-zónája</h2>
  <p class="dropcap">Mivel a 32. lapon már meghatároztuk a három köbös rács reciprokrácsát, azonnal felrajzolhatjuk mindhárom kristály első Brillouin-zónáját:</p>
  <figure class="fig">${bz3D}<figcaption>A három köbös kristály első Brillouin-zónája: SC-nél kocka, BCC-nél 12 lapú rombododekaéder, FCC-nél 14 lapú csonkolt oktaéder (8 hatszög és 6 négyzet).</figcaption></figure>
  <ol class="steps">
    <li><b>SC (reciproka SC, él $\frac{2\pi}{a}$):</b> a $6$ legközelebbi $\mathbf G$ vektor $(\pm\frac{2\pi}{a},0,0)$ stb. Felezősíkjaik a $\pm\frac{\pi}{a}$ síkok: az első Brillouin-zóna egy $\frac{2\pi}{a}$ élű <b>kocka</b>, térfogata $(\frac{2\pi}{a})^3.$</li>
    <li><b>BCC (reciproka FCC, él $\frac{4\pi}{a}$):</b> a $12$ legközelebbi $\mathbf G$ vektor a $\frac{2\pi}{a}(\pm 1,\pm 1,0)$ (és permutációi) típusú. A $12$ felezősík egy <b>rombododekaédert</b> zár közre, térfogata $2(\frac{2\pi}{a})^3.$</li>
    <li><b>FCC (reciproka BCC, él $\frac{4\pi}{a}$):</b> a $8$ legközelebbi $\mathbf G$ a $\frac{2\pi}{a}(\pm 1,\pm 1,\pm 1)$ (ezek vágják le a $8$ hatszöglapot), a $6$ második szomszéd pedig a $\frac{2\pi}{a}(\pm 2,0,0)$ (ezek csapják le a sarkokat $6$ négyzetté). A $14$ lapú <b>csonkolt oktaéder</b> térfogata $4(\frac{2\pi}{a})^3.$</li>
  </ol>
  <span class="folio">38</span>
</section>

<section class="pg chap" data-name="2-4 · Kidolgozott feladatok">
  <p class="kicker">2-4, kidolgozott feladatok</p>
  <h2>Brillouin-zóna területek és határoló síkok</h2>
  <ol class="steps">
    <li><b>Igazold közvetlen terület-számítással, hogy a 2D négyzetrács (rácsállandó $a$) 1. és 2. Brillouin-zónájának területe pontosan megegyezik.</b>
      <br><i>1. lépés (1. zóna):</i> határai $k_x=\pm\frac{\pi}{a}$ és $k_y=\pm\frac{\pi}{a}.$ A négyzet oldalhossza $\frac{2\pi}{a},$ területe $A_1=\left(\frac{2\pi}{a}\right)^2.$
      <br><i>2. lépés (2. zóna):</i> a második szomszédos $\mathbf G$ vektorok $(\pm\frac{2\pi}{a},\;\pm\frac{2\pi}{a}),$ felezőegyeneseik $|k_x|+|k_y|=\frac{2\pi}{a}.$ Ez egy $\frac{2\pi}{a}\sqrt 2$ oldalú elforgatott négyzet, amelynek összterülete $A_{1+2}=\left(\frac{2\pi}{a}\sqrt 2\right)^2=2\left(\frac{2\pi}{a}\right)^2.$
      <br><i>3. lépés (kivonás):</i> a 2. zóna területe $A_2=A_{1+2}-A_1=\left(\frac{2\pi}{a}\right)^2=A_1.$</li>
    <li><b>Számold ki az FCC réz ($a=3{,}61\;\text{\AA}$) első Brillouin-zónájának térfogatát és a középponttól a hatszöglap ($L$ pont) és a négyzetlap ($X$ pont) középpontjáig mért távolságot.</b>
      <br><i>1. lépés (térfogat):</i> $V_{\text{BZ}}=4\left(\frac{2\pi}{3{,}61}\right)^3\approx 4\cdot(1{,}7405)^3\approx 21{,}09\;\text{\AA}^{-3}.$
      <br><i>2. lépés ($X$ pont, $(200)$ felező):</i> $k_X=\frac{1}{2}\cdot\frac{4\pi}{a}=\frac{2\pi}{3{,}61}\approx 1{,}74\;\text{\AA}^{-1}.$
      <br><i>3. lépés ($L$ pont, $(111)$ felező):</i> $k_L=\frac{1}{2}\cdot\frac{2\pi}{a}\sqrt 3=\frac{\pi\sqrt 3}{3{,}61}\approx 1{,}51\;\text{\AA}^{-1}.$</li>
  </ol>
  <span class="folio">39</span>
</section>

<section class="pg chap" data-name="2-5 · A szerkezeti tényező és az atomi formatényező">
  <p class="kicker">2-5, a bázis Fourier-analízise</p>
  <h2>A szerkezeti tényező ($S_{\mathbf G}$): miért tűnnek el csúcsok?</h2>
  <p class="dropcap">A Bragg-törvény megmondja, <i>mely szögekben lehet</i> visszaverődés, de a bázis több atomjáról érkező hullámok fáziskülönbséggel találkoznak, és akár teljesen <b>ki is olthatják egymást</b>. Bontsuk fel a 34. lap szórási integrálját $N$ darab cella összegére, majd egyetlen cellán belül a bázis $s$ darab atomjának összegére ($\mathbf r=\mathbf r_j+\boldsymbol\rho$):</p>
  <div class="formula">$$F_{\mathbf G}=N\cdot S_{\mathbf G},\qquad S_{\mathbf G}=\sum_{j=1}^s f_j\,e^{-i\mathbf G\cdot\mathbf r_j}$$</div>
  <p>A képlet két gyönyörűen szétváló tényezőre bomlik:</p>
  <ol class="steps">
    <li><b>Atomi formatényező ($f_j=\int n_j(\boldsymbol\rho)\,e^{-i\mathbf G\cdot\boldsymbol\rho}\,dV$):</b> egyetlen $j$-edik atom elektronfelhőjének szórási képessége (előrefelé, $\mathbf G=\mathbf 0$-nál pontosan a $Z_j$ rendszám, nagyobb szögeknél csökken).</li>
    <li><b>Geometriai szerkezeti tényező ($S_{\mathbf G}$):</b> az elemi cella bázisatomjainak interferencia-összege. Ha $\mathbf r_j=x_j\mathbf a_1+y_j\mathbf a_2+z_j\mathbf a_3$ és $\mathbf G=h\mathbf b_1+k\mathbf b_2+l\mathbf b_3,$ akkor $\mathbf G\cdot\mathbf r_j=2\pi(hx_j+ky_j+lz_j)$:</li>
  </ol>
  <div class="formula">$$S_{hkl}=\sum_{j=1}^s f_j\,e^{-i2\pi(hx_j+ky_j+lz_j)},\qquad I_{hkl}\propto |S_{hkl}|^2$$</div>
  <p>Ha egy $(hkl)$ síkra $S_{hkl}=0,$ a visszavert intenzitás nulla: a Bragg-csúcs <i>szisztematikusan kioltódik</i>.</p>
  <span class="folio">40</span>
</section>

<section class="pg chap" data-name="2-5 · Kioltási szabályok: BCC, FCC és gyémánt">
  <p class="kicker">2-5, a szerkezet ujjlenyomata</p>
  <h2>BCC, FCC és gyémánt kioltási szabályai</h2>
  <p class="dropcap">Írjuk le a BCC, FCC és gyémánt szerkezetet a konvencionális kockacellában mint egyszerű köbös rácsot többatomos bázissal, és számoljuk ki lépésről lépésre $S_{hkl}$-t:</p>
  <figure class="fig">${kioltasAbra}<figcaption>Az $h^2+k^2+l^2$ menti megengedett vonalak azonnal elárulják a kristálytípust: BCC-nél csak a párosak ($2,4,6,8$), FCC-nél a $3,4,8,11$ minta, gyémántnál a $(200)$ is eltűnik.</figcaption></figure>
  <ol class="steps">
    <li><b>BCC bázis:</b> $(0,0,0)$ és $(\frac{1}{2},\frac{1}{2},\frac{1}{2}).$ Így $S_{hkl}=f\bigl(1+e^{-i\pi(h+k+l)}\bigr)=f\bigl(1+(-1)^{h+k+l}\bigr).$ Ha $h+k+l$ páratlan, $S=0$ (kioltva); ha páros, $S=2f.$ Első csúcsok: $(110),\;(200),\;(211),\;(220)$ ($h^2+k^2+l^2=2,4,6,8$).</li>
    <li><b>FCC bázis:</b> $(0,0,0),$ $(\frac{1}{2},\frac{1}{2},0),$ $(\frac{1}{2},0,\frac{1}{2}),$ $(0,\frac{1}{2},\frac{1}{2}).$ Így $S_{hkl}=f\bigl(1+e^{-i\pi(h+k)}+e^{-i\pi(k+l)}+e^{-i\pi(l+h)}\bigr).$ Ha $h,k,l$ <i>mind páros</i> vagy <i>mind páratlan</i>, mind a négy tag $+1\implies S=4f;$ vegyes paritásnál két $+1$ és két $-1$ kioltja egymást ($S=0$). Első csúcsok: $(111),\;(200),\;(220),\;(311)$ ($3,4,8,11$).</li>
    <li><b>Gyémánt (Si, Ge):</b> az FCC-hez hozzáadjuk a $(\frac{1}{4},\frac{1}{4},\frac{1}{4})$ eltolást: $S_{\text{gyém}}=S_{\text{FCC}}\cdot\bigl(1+e^{-i\frac{\pi}{2}(h+k+l)}\bigr).$ Ha $h+k+l=4m+2$ (például $(200)$, ahol $h+k+l=2$), $e^{-i\pi}=-1,$ tehát a <b>$(200)$ csúcs is kioltódik</b> ($3,8,11,16$).</li>
  </ol>
  <span class="folio">41</span>
</section>

<section class="pg chap" data-name="2-5 · Kidolgozott feladatok">
  <p class="kicker">2-5, kidolgozott feladatok</p>
  <h2>NaCl és KCl különbsége, és a gyémánt intenzitásai</h2>
  <ol class="steps">
    <li><b>Számold ki a konyhasó ($\text{NaCl}$) szerkezeti tényezőjét a $(111)$ és a $(200)$ síkra, és magyarázd meg, miért látszik a $\text{KCl}$ röntgenképén eltűnni a $(111)$ csúcs.</b>
      <br><i>1. lépés (bázis):</i> a konvencionális kockában $4$ db $\text{Cl}^-$ ül az FCC pontokon, $4$ db $\text{Na}^+$ pedig $(\frac{1}{2},\frac{1}{2},\frac{1}{2})$-del eltolva.
      <br><i>2. lépés (szorzat):</i> $S_{hkl}=S_{\text{FCC}}\cdot\bigl(f_{\text{Cl}}+f_{\text{Na}}\,e^{-i\pi(h+k+l)}\bigr).$
      <br><i>3. lépés ($(111)$ és $(200)$):</i> $(111)$-nél $h+k+l=3$ (páratlan), így $S_{111}=4(f_{\text{Cl}}-f_{\text{Na}})$ (gyenge csúcs). $(200)$-nél $h+k+l=2$ (páros), így $S_{200}=4(f_{\text{Cl}}+f_{\text{Na}})$ (erős csúcs).
      <br><i>4. lépés (KCl trükk):</i> a $\text{K}^+$ és a $\text{Cl}^-$ ionnak is pontosan $18$ elektronja van ($f_{\text{K}}\approx f_{\text{Cl}}$), ezért $S_{111}\approx 0$: röntgennel a $\text{KCl}$ úgy néz ki, mint egy $a/2$ élű egyszerű köbös rács.</li>
    <li><b>Számold ki a gyémánt $|S_{hkl}|^2$ intenzitás-tényezőjét a $(111),$ $(200)$ és $(220)$ síkokra.</b>
      <br><i>1. $(111)$:</i> $h+k+l=3,$ $1+e^{-i3\pi/2}=1+i,$ $|1+i|^2=2\implies |S_{111}|^2=16\cdot 2\,f^2=32\,f^2.$
      <br><i>2. $(200)$:</i> $h+k+l=2,$ $1+e^{-i\pi}=0\implies |S_{200}|^2=0.$
      <br><i>3. $(220)$:</i> $h+k+l=4,$ $1+e^{-i2\pi}=2\implies |S_{220}|^2=16\cdot 4\,f^2=64\,f^2.$</li>
  </ol>
  <span class="folio">42</span>
</section>

<section class="pg chap" data-name="2. fejezet · Együttes mélyítés: miért adja ki a fázis a szerkezetet?">
  <p class="kicker">2. fejezet, elméleti összekapcsolás</p>
  <h2>A fázisprobléma: mit mér a detektor, és mi vész el?</h2>
  <p class="dropcap">A 40. lap képletében ($I_{\mathbf G}\propto |S_{\mathbf G}|^2$) rejtőzik a krisztallográfia leghíresebb matematikai akadálya, a <i>fázisprobléma</i>. Ha ismernénk az $n_{\mathbf G}$ komplex Fourier-együtthatók <i>nagyságát és fázisát is</i>, egyetlen inverz Fourier-transzformációval azonnal kirajzolhatnánk a teljes kristály 3D elektronsűrűségét ($n(\mathbf r)=\sum n_{\mathbf G}e^{i\mathbf G\cdot\mathbf r}$).</p>
  <p>A röntgendetektor azonban csak a beérkező fotonok számát, azaz az <b>intenzitást</b> ($I_{\mathbf G}\propto |n_{\mathbf G}|^2$) méri: a komplex szám $\phi_{\mathbf G}$ fázisszöge elveszik ($n_{\mathbf G}=|n_{\mathbf G}|e^{i\phi_{\mathbf G}}$).</p>
  <ol class="steps">
    <li><b>Egyszerű kristályoknál (fémek, sók, félvezetők):</b> a szimmetria és a 41. lap kioltási szabályai egyből kijelölik a szerkezetet, inverziós közép esetén pedig $\phi_{\mathbf G}$ csak $0$ vagy $\pi$ (előjel $\pm 1$) lehet.</li>
    <li><b>Óriásmolekuláknál (fehérjék, vírusok):</b> több ezer atomnál nem lehet találgatni. A megoldás a <i>nehézatom-helyettesítés</i> (egy-két nehéz atomot, pl. aranyat vagy szelént építenek a fehérjébe, és a csúcsok elmozdulásából háromszögelik a fázist) vagy a többhullámhosszú szinkrotron-mérés (MAD).</li>
  </ol>
  <p>Ugyanez a Fourier-nyelv tér vissza a 6. fejezetben, amikor az elektronok mozgását írjuk le a kristály periodikus potenciáljában.</p>
  <span class="folio">43</span>
</section>

<section class="pg chap" data-name="2. fejezet · További kidolgozott feladatok">
  <p class="kicker">2. fejezet, számolási gyakorlat</p>
  <h2>Hexagonális reciprokrács és 1D rács szórási csúcsa</h2>
  <ol class="steps">
    <li><b>Egy 2D hatszögletű rács primitív vektorai $\mathbf a_1=a(1,0)$ és $\mathbf a_2=a(\frac{1}{2},\;\frac{\sqrt 3}{2}).$ Határozd meg a $\mathbf b_1,\mathbf b_2$ reciprokrács-vektorokat, és állapítsd meg, milyen szögben állnak egymáshoz.</b>
      <br><i>1. lépés (terület és 3D segédvektor):</i> vegyünk $\mathbf a_3=(0,0,1)$-et, így $V_c=a^2\frac{\sqrt 3}{2}.$
      <br><i>2. lépés (keresztszorzatok):</i> $\mathbf a_2\times\mathbf a_3=a(\frac{\sqrt 3}{2},\;-\frac{1}{2},\;0),$ $\mathbf a_3\times\mathbf a_1=a(0,1,0).$ Osztva $V_c$-vel és szorozva $2\pi$-vel:
      $\mathbf b_1=\frac{2\pi}{a}\bigl(1,\;-\frac{1}{\sqrt 3}\bigr),$ $\mathbf b_2=\frac{2\pi}{a}\bigl(0,\;\frac{2}{\sqrt 3}\bigr).$
      <br><i>3. lépés (hossz és szög):</i> $|\mathbf b_1|=|\mathbf b_2|=\frac{4\pi}{a\sqrt 3},$ és $\cos\gamma^*=\frac{\mathbf b_1\cdot\mathbf b_2}{|\mathbf b_1||\mathbf b_2|}=-\frac{1}{2}\implies \gamma^*=120^\circ.$ A hatszögletű rács reciproka is <b>hatszögletű rács</b> ($30^\circ$-kal elforgatva).</li>
    <li><b>Egy $M$ darab azonos atomot tartalmazó 1D lánc ($a$ rácsállandó) szórt amplitúdója $F=\sum_{m=0}^{M-1}e^{-i m a\Delta k}.$ Mutasd meg, miért lesz a csúcs $1/M$ szélességű.</b>
      <br><i>Mértani sor összege:</i> $F=\frac{1-e^{-iMa\Delta k}}{1-e^{-ia\Delta k}},$ innen $|F|^2=\frac{\sin^2(Ma\Delta k/2)}{\sin^2(a\Delta k/2)}.$ A főcsúcsnál ($a\Delta k=2\pi p$) a magasság $M^2,$ az első zérushely pedig $\delta(\Delta k)=\frac{2\pi}{Ma}$ távolságra van: minél nagyobb a kristály ($M$), annál tűhegyesebb a Bragg-csúcs.</li>
  </ol>
  <span class="folio">44</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Pordiffrakció és a DNS hélixe">
  <p class="kicker">Tudományos kitérő, diffrakció a gyakorlatban</p>
  <h2>Hogyan azonosít egy labor ismeretlen port 5 perc alatt?</h2>
  <p class="dropcap">A legtöbb anyagvizsgáló laborban nem növesztenek centiméteres egykristályt, hanem megőrlik a mintát finom porrá (<i>Debye–Scherrer-módszer</i>). Mivel a millió apró kristályka minden lehetséges szögben áll, minden megengedett $(hkl)$ reflexió egy $2\theta$ félnyílásszögű kúpot rajzol a detektorra.</p>
  <figure class="fig">${porAbra}<figcaption>Balra: a pormintából minden megengedett $(hkl)$ sík egy $2\theta$ kúpot szór ki. Jobbra: a réz ($\lambda=1{,}54\;\text{\AA}$) négy fő csúcsa, amelyek $\sin^2\theta$-aránya pontosan $3:4:8:11$ (FCC).</figcaption></figure>
  <p><b>A $\sin^2\theta$-trükk:</b> a Bragg-törvényt négyzetre emelve köbös kristályra $\sin^2\theta=\frac{\lambda^2}{4a^2}(h^2+k^2+l^2).$ Mivel $\frac{\lambda^2}{4a^2}$ minden csúcsnál ugyanaz az állandó, a mért $\sin^2\theta$ értékek aránya közvetlenül kiadja a megengedett $h^2+k^2+l^2$ sorozatot: ha $1:2:3:4,$ akkor <b>BCC</b>; ha $3:4:8:11,$ akkor <b>FCC</b>; ha $3:8:11:16,$ akkor <b>gyémánt</b>.</p>
  <div class="callout">
    <p class="kicker">A DNS röntgenképe</p>
    <p>1952-ben Rosalind Franklin és Raymond Gosling röntgendiffrakciós felvétele (az úgynevezett 51-es fotó) jellegzetes X-alakú mintázatot mutatott: a Fourier-analízis szerint egy csavarvonal (hélix) diffrakciós képe pontosan X-alakú, a hiányzó 4. rétegvonal pedig a kettős hélix két szálának eltolását árulta el.</p>
  </div>
  <span class="folio">45</span>
</section>

<section class="pg chap" data-name="2. fejezet · Összekötő feladat">
  <p class="kicker">2. fejezet, összekötő feladat</p>
  <h2>Ismeretlen fémpor azonosítása négy szemmel</h2>
  <p class="dropcap">Egy ismeretlen köbös fémporon $\lambda=1{,}54\;\text{\AA}$ röntgensugárral az első négy diffrakciós csúcsot a következő $2\theta$ szögekben mértük: $43{,}36^\circ,$ $50{,}50^\circ,$ $74{,}21^\circ$ és $90{,}05^\circ.$ Határozzuk meg a kristályt négy lépésben.</p>
  <ol class="steps">
    <li><b>Rácstípus a $\sin^2\theta$-arányból (41., 45. lap).</b> A fél-szögek ($\theta$): $21{,}68^\circ,$ $25{,}25^\circ,$ $37{,}11^\circ,$ $45{,}03^\circ.$ Négyzetük ($\sin^2\theta$): $0{,}1365,$ $0{,}1820,$ $0{,}3640,$ $0{,}5004.$ Az elsővel elosztva: $1{,}000 : 1{,}333 : 2{,}667 : 3{,}667.$ Hárommal szorozva pontosan $3 : 4 : 8 : 11$: ez <b>FCC</b> rács ($(111),(200),(220),(311)$).</li>
    <li><b>Rácsállandó (27., 36. lap).</b> Az első csúcs $(111)$: $d_{111}=\frac{1{,}54}{2\sin 21{,}68^\circ}\approx 2{,}084\;\text{\AA}.$ Innen $a=d_{111}\sqrt 3\approx 3{,}61\;\text{\AA}$ (ez pontosan a réz rácsállandója).</li>
    <li><b>Szerkezeti tényező (41. lap).</b> Az FCC kioltási szabálya megmagyarázza, miért hiányzik az $h^2+k^2+l^2=1,2,5,6$ csúcs ($S_{100}=S_{110}=0$), míg a négy mért csúcsnál $|S|^2=16 f^2.$</li>
    <li><b>Reciprokrács és Brillouin-zóna (32., 39. lap).</b> A réz reciprokrácsa BCC ($\frac{4\pi}{a}$ éllel), első Brillouin-zónája a $14$ lapú csonkolt oktaéder, térfogata $V_{\text{BZ}}=4(2\pi/3{,}61)^3\approx 21{,}09\;\text{\AA}^{-3}.$</li>
  </ol>
  <span class="folio">46</span>
</section>

<section class="pg chap" data-name="2. fejezet · Összegzés">
  <p class="kicker">2. fejezet, összegzés</p>
  <h2>A diffrakció és a reciprokrács eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben áttértünk a valódi térből a Fourier- (hullámszám-) térbe. Az alábbi hét tétel kíséri végig a kötet összes hátralévő fejezetét a fononoktól a szupravezetésig.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td>Bragg-törvény</td><td>$2d\sin\theta=n\lambda$</td><td>Erősítő interferencia ($\lambda\le 2d$)</td></tr>
      <tr><td>Reciprokrács</td><td>$\mathbf b_i\cdot\mathbf a_j=2\pi\delta_{ij}$</td><td>$\mathbf G_{hkl}\perp(hkl),$ $d_{hkl}=2\pi/|\mathbf G|$</td></tr>
      <tr><td>Köbös párok</td><td>SC$\leftrightarrow$SC, BCC$\leftrightarrow$FCC</td><td>$V_{\text{rec}}=(2\pi)^3/V_c$</td></tr>
      <tr><td>Laue / Ewald</td><td>$\Delta\mathbf k=\mathbf G,$ $2\mathbf k\cdot\mathbf G+G^2=0$</td><td>$k=2\pi/\lambda$ gömb eltalál egy $\mathbf G$-t</td></tr>
      <tr><td>Brillouin-zóna</td><td>Reciprokrács W–S cellája</td><td>Határokon Bragg-visszaverődés</td></tr>
      <tr><td>Szerkezeti t.</td><td>$S_{hkl}=\sum f_j e^{-i2\pi(hx_j+ky_j+lz_j)}$</td><td>Bázis interferenciája ($I\propto |S|^2$)</td></tr>
      <tr><td>Kioltások</td><td>BCC: $2,4,6,8$; FCC: $3,4,8,11$</td><td>Gyémánt: $(200)$ is kioltva ($3,8,11$)</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> Most már pontosan tudjuk, hogyan helyezkednek el az atomok és hogyan látjuk őket diffrakcióval. A 3. fejezetben megkérdezzük: <i>mi tartja össze a kristályt</i>, mekkora a kötési energiája, és hogyan terjednek benne a rugalmas hanghullámok?</p>
  <span class="folio">47</span>
</section>

<section class="pg chap" data-name="2. fejezet · Feladatbank">
  <p class="kicker">2. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Röntgenenergia.</b> Mekkora fotonenergiája van (keV-ban) a Cu $K_\alpha$ sugárzásnak ($\lambda=1{,}54\;\text{\AA}$)?
      <br><i>Ellenőrzés:</i> $E=hc/\lambda\approx 8{,}05\;\text{keV}.$</li>
    <li><b>BCC első két csúcsa.</b> Egy BCC vasrács ($a=2{,}87\;\text{\AA}$) első két megengedett Bragg-reflexiója mely $(hkl)$ síkokról jön, és mekkora $d_{hkl}$-jük?
      <br><i>Ellenőrzés:</i> $(110)$ ($d=2{,}029\;\text{\AA}$) és $(200)$ ($d=1{,}435\;\text{\AA}$).</li>
    <li><b>Brillouin-zóna térfogata.</b> Hányszorosa egy FCC kristály első Brillouin-zónájának térfogata egy azonos $a$ konvencionális kockaélű SC kristályénak?
      <br><i>Ellenőrzés:</i> pontosan $4$-szerese ($V_{\text{BZ,FCC}}=4(2\pi/a)^3$ vs. $(2\pi/a)^3$), mert az FCC primitív cellája negyedakkora.</li>
    <li><b>CsCl szerkezeti tényezője.</b> Írd fel $S_{hkl}$-t a $\text{CsCl}$-re ($\text{Cl}(0,0,0),$ $\text{Cs}(\frac{1}{2},\frac{1}{2},\frac{1}{2})$), és döntsd el, kioltódik-e a $(100)$ csúcs.
      <br><i>Ellenőrzés:</i> $S_{hkl}=f_{\text{Cl}}+(-1)^{h+k+l}f_{\text{Cs}};$ $(100)$-nál $f_{\text{Cl}}-f_{\text{Cs}}\ne 0,$ tehát <i>nem</i> oltódik ki (ez különbözteti meg a BCC-től).</li>
    <li><b>Ewald-határ.</b> Mi a leghosszabb hullámhossz ($\lambda_{\max}$), amellyel egy $a=5{,}430\;\text{\AA}$ szilíciumkristályban még megfigyelhető a $(111)$ Bragg-csúcs?
      <br><i>Ellenőrzés:</i> $\lambda_{\max}=2d_{111}=2\cdot 3{,}135=6{,}270\;\text{\AA}.$</li>
  </ol>
  <span class="folio">48</span>
</section>

<section class="pg chap" data-name="Kísérlet · Az Ewald-gömb és a Brillouin-zóna (útmutató)">
  <p class="kicker">2. fejezet, interaktív kísérlet</p>
  <h2>Pörgesd meg az Ewald-kört a reciprokrácsban</h2>
  <p class="dropcap">A szemközti labor bal oldala a 2D reciprokrácsot mutatja az arany <i>első Brillouin-zónával</i> és a cián <i>Ewald-körrel</i> (sugara $k=2\pi/\lambda$). A beeső $\mathbf k$ sugár arany színnel fut a kör $C$ középpontjából az $O$ origóba.</p>
  <p>Amint a forgatás vagy a hullámhossz állítása során az Ewald-kör eltalál egy másik $\mathbf G$ reciprokrácspontot, a pont vörösen felvillan, és megjelenik a $\mathbf k'=\mathbf k+\mathbf G$ szórt sugár.</p>
  <ol class="steps">
    <li><b>Találatok keresése:</b> indítsd el a <i>Forgat</i> gombot (vagy húzd a <i>beesési szög</i> csúszkát). Figyeld meg, hogy a diffrakciós csúcsok csak diszkrét szögekben villannak fel: pontosan ez a forgókristályos módszer működése.</li>
    <li><b>Hullámhossz hatása:</b> csökkentsd a $\lambda/a$ csúszkát $0{,}45$-re, majd növeld $1{,}40$-re. Kisebb $\lambda$-nál az Ewald-kör kitágul, és a jobb oldali spektrumban egyre több $(h^2+k^2+l^2)$ vonal kerül a $(2a/\lambda)^2$ arany határvonalon belülre.</li>
    <li><b>Hatszögletű rács:</b> válts <i>Hatszög</i> módra, és nézd meg a hatszögletű 1. Brillouin-zónát.</li>
    <li><b>Kioltások a jobb panelen:</b> hasonlítsd össze a négy sort (<i>SC</i>, <i>BCC</i>, <i>FCC</i>, <i>Gyém.</i>): jól látszik, hogyan ritkulnak ki a vonalak, és hogyan tűnik el a $h^2+k^2+l^2=4$ (azaz $(200)$) csúcs a gyémántnál.</li>
  </ol>
  <span class="folio">49</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Az Ewald-gömb és a Brillouin-zóna">
  <div class="demo-head"><h3>Ewald-gömb és Brillouin-zóna</h3><span>Ewald-kör és kioltások</span></div>
  <div class="demo" data-demo="kittel-b">
    <div class="dcv"><canvas aria-label="Balra 2D reciprokrács az 1. Brillouin-zónával és a mozgó Ewald-körrel, jobbra a köbös kioltási spektrum"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="2D reciprokrács kiválasztása">
        <button class="chip on" type="button" data-mode="sq">Négyzet</button>
        <button class="chip" type="button" data-mode="rect">Téglalap</button>
        <button class="chip" type="button" data-mode="hex">Hatszög</button>
        <button class="chip" type="button" data-anim>Forgat</button>
      </div>
      <div class="rowc"><label for="kt2-l">hullámhossz λ/a</label><input id="kt2-l" type="range" data-k="lam" min="0.35" max="1.60" step="0.02" value="0.78"><span class="val" data-v="lam">0,78</span></div>
      <div class="rowc"><label for="kt2-p">beesési szög φ</label><input id="kt2-p" type="range" data-k="phi" min="0" max="360" step="1" value="37"><span class="val" data-v="phi">37°</span></div>
      <div class="readout"><span>k·a/2π: <b data-kr>—</b></span><span>max s²: <b data-ms>—</b></span><span>találat: <b data-hit>—</b></span><span>Bragg θ: <b data-th>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany az 1. Brillouin-zóna és a beeső k sugár, cián az Ewald-kör, vörös a felvillanó Bragg-találat (k′).</p>
  <span class="folio">50</span>
</section>
`,2);
}
