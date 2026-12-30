'use strict';
/* I. kötet, 3. fejezet: Kölcsönhatások és következmények (34 lap: 69–102. lap).
   Minden ábra a képletekből számolódik. */
const PARAMAG=(()=>{
 /* Kétállapotú paramágnes pontos képletei u = N_up / N (0 < u < 1) függvényében:
    U/(NμB) = 1 - 2u; S/(Nk) = -u ln u - (1-u) ln(1-u); (μB/kT) = 0.5 ln(u/(1-u)) */
 const S=u=>u<=1e-6||u>=1-1e-6?0:-(u*Math.log(u)+(1-u)*Math.log(1-u));
 const xT=u=>.5*Math.log(Math.max(1e-6,Math.min(1-1e-6,u))/(1-Math.max(1e-6,Math.min(1-1e-6,u))));
 const M=x=>Math.tanh(x);
 const C=x=>{if(Math.abs(x)<1e-4)return 0;const c=Math.cosh(x);return(x/c)*(x/c)};
 return{S,xT,M,C};
})();
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA,{S:pS,xT,M:pM,C:pC}=PARAMAG,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const teng=(x0,x1,y,y0,y1)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x0} ${y0}V${y1}"/>`;

/* 69. lap: nyitó – a három fal két kamra között */
const nyito=(()=>{
 const kam=(x,cimT,fal,also)=>`${doboz(x,142)}${cim(x+10,cimT)}`+
  `<rect x="${x+16}" y="42" width="110" height="62" rx="3" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<rect x="${x+17}" y="43" width="54" height="60" fill="#8c1d1d" fill-opacity=".12"/>`+
  `<rect x="${x+71}" y="43" width="54" height="60" fill="#a87420" fill-opacity=".12"/>`+
  `${fal}${ft(x+44,77,'A','middle')}${ft(x+98,77,'B','middle')}${fl(x+71,126,also,'middle')}`;
 return svg('Három egymás melletti kettős tartály: hővezető falnál a hőmérséklet, mozgó falnál a nyomás, lyukas falnál a kémiai potenciál egyenlítődik ki',
  kam(14,'1. HŐVEZETŐ FAL',`<path d="M85 42V104" style="stroke:#8c1d1d;stroke-width:2.5"/><path d="M74 64H96" style="stroke:#8c1d1d;stroke-width:1.5"/>`,'Tₐ = Tᵦ')+
  kam(169,'2. MOZGÓ FAL',`<rect x="237" y="42" width="5" height="62" fill="#a87420"/><path d="M225 64H254" style="stroke:#a87420;stroke-width:1.5"/>`,'Pₐ = Pᵦ')+
  kam(324,'3. ÁTERESZTŐ FAL',`<path d="M395 42V104" style="stroke:#3a2c1c;stroke-width:2;stroke-dasharray:5 5"/><circle cx="384" cy="64" r="2.5" fill="#8c1d1d"/><circle cx="406" cy="78" r="2.5" fill="#8c1d1d"/>`,'μₐ = μᵦ'))})();

/* 70. lap: S_A, S_B és S_össz meredekségeinek egyenlősége (240+160 kocka) */
const meredek=(()=>{
 const sA=q=>EINST.lne(240,q),sB=q=>EINST.lne(160,100-q),sO=q=>sA(q)+sB(q);
 const X=q=>56+q/100*388,Y=v=>128-v/270*86;
 const P_O=[...Array(101)].map((_,q)=>[q,sO(q)]),P_A=[...Array(101)].map((_,q)=>[q,sA(q)]),P_B=[...Array(101)].map((_,q)=>[q,sB(q)]);
 /* érintő a csúcsnál (q=60) és nem-egyensúlynál (q=25) */
 const y60=Y(sO(60)),m25=(sA(26)-sA(24))/2,yA25=sA(25),yB25=sB(25),mB25=(sB(26)-sB(24))/2;
 return svg('Az SA, SB és az összentrópia görbéje: a csúcsnál az összeg érintője vízszintes, mert SA emelkedése pontosan kiegyenlíti SB esését',
  `${doboz(14,452)}${cim(26,'AZ ÖSSZENTRÓPIA MAXIMUMÁNÁL A KÉT MEREDEKSÉG EGYENLŐ')}${teng(56,450,128,132,34)}`+
  `${vonal(ut(P_A,q=>X(q[0]),q=>Y(q[1])),A,1.7,'stroke-dasharray:4 3')}`+
  `${vonal(ut(P_B,q=>X(q[0]),q=>Y(q[1])),K,1.6,'stroke-dasharray:3 3')}`+
  `${vonal(ut(P_O,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  /* vízszintes érintő 60-nál */
  `<path d="M${(X(60)-44).toFixed(1)} ${y60.toFixed(1)}H${(X(60)+44).toFixed(1)}" style="stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<circle cx="${X(60).toFixed(1)}" cy="${y60.toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  /* meredek érintő A-n 25-nél */
  `<path d="M${X(15).toFixed(1)} ${Y(yA25-10*m25).toFixed(1)}L${X(35).toFixed(1)} ${Y(yA25+10*m25).toFixed(1)}" style="stroke:#a87420;stroke-width:1.6"/>`+
  `<path d="M${X(15).toFixed(1)} ${Y(yB25-10*mB25).toFixed(1)}L${X(35).toFixed(1)} ${Y(yB25+10*mB25).toFixed(1)}" style="stroke:#3a2c1c;stroke-width:1.5"/>`+
  `${fl(212,62,'∂Sₐ/∂Uₐ = ∂Sᵦ/∂Uᵦ')}${fl(64,104,'meredek Sₐ')}${fl(390,94,'Sₐ')}${fl(64,68,'Sᵦ')}`+
  `${ft(X(0),139,'0')}${ft(X(60),139,'egyensúly','middle')}${ft(X(100),139,'U_össz','end')}${ft(50,42,'S','end')}`)})();

/* 71. lap: meredek görbe = hideg, lapos görbe = meleg */
const homMer=(()=>{
 const X=u=>42+u*172,Y=s=>128-s*82;
 const g=sor(.05,1,50,u=>[u,Math.log(1+8*u)/Math.log(9)]);
 /* két pont: u=0.14 (meredek = hideg) és u=0.72 (lapos = meleg) */
 const f=u=>Math.log(1+8*u)/Math.log(9),df=u=>8/((1+8*u)*Math.log(9));
 const er=(u,sz)=>{const y=f(u),m=df(u),d=.12;return`<path d="M${X(u-d).toFixed(1)} ${Y(y-d*m).toFixed(1)}L${X(u+d).toFixed(1)} ${Y(y+d*m).toFixed(1)}" style="stroke:${sz};stroke-width:1.8"/><circle cx="${X(u).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.2" fill="${sz}"/>`};
 return svg('Balra egy S(U) görbe két érintővel: a meredekebb a hidegebb, a laposabb a melegebb állapot; jobbra a hő a kisebb meredekségtől a nagyobb felé folyik',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'MEREDEK = HIDEG, LAPOS = MELEG')}${cim(259,'MERRE FOLYIK A HŐ?')}`+
  `${teng(42,220,128,132,36)}${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),K,1.9)}`+
  `${er(.14,'#a87420')}${er(.72,'#8c1d1d')}`+
  `${fl(74,104,'nagy 1/T (hideg)')}${fl(102,48,'kis 1/T (meleg)')}${ft(216,139,'U','end')}${ft(38,42,'S','end')}`+
  /* jobb: hőáramlás */
  `<rect x="266" y="48" width="66" height="46" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<rect x="382" y="48" width="66" height="46" rx="3" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.4"/>`+
  `<path d="M336 71H376" style="stroke:#8c1d1d;stroke-width:2.2"/><path d="M370 66L378 71L370 76" style="fill:none;stroke:#8c1d1d;stroke-width:2.2"/>`+
  `${ft(299,68,'meleg','middle')}${ft(299,83,'kis ∂S/∂U','middle')}${ft(415,68,'hideg','middle')}${ft(415,83,'nagy ∂S/∂U','middle')}`+
  `${fl(356,115,'1 J átmegy: több S-t nyer,','middle')}${fl(356,129,'mint amennyit elveszít','middle')}`)})();

/* 73. lap: hőáramlás entrópiatermelése Q = 1000 J, TB = 300 K, TA = 300..600 K */
const hoAram=(()=>{
 const X=T=>56+(T-300)/300*388,Y=s=>128-s/1.8*86;
 const P=sor(300,600,60,T=>[T,1000*(1/300-1/T)]);
 return svg('Ezer joule hő 300 K-es testbe áramlásának entrópiatermelése a melegebb test hőmérséklete szerint: kis ugrásnál alig nő, nagy ugrásnál meredeken emelkedik',
  `${doboz(14,452)}${cim(26,'1000 J HŐ ÁTADÁSA Tᵦ = 300 K-RE: ΔS = Q(1/Tᵦ − 1/Tₐ)')}${teng(56,450,128,132,34)}`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `<circle cx="${X(310).toFixed(1)}" cy="${Y(.108).toFixed(1)}" r="3.2" fill="#a87420"/>`+
  `<circle cx="${X(400).toFixed(1)}" cy="${Y(.833).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(116,122,'310 K: 0,11 J/K')}${fl(208,96,'400 K: 0,83 J/K (7,8× több)')}`+
  `${ft(50,Y(1.5)+3,'1,5','end')}${ft(50,Y(.5)+3,'0,5','end')}${ft(X(300),139,'300 K')}${ft(X(400),139,'400 K','middle')}${ft(X(600),139,'600 K','end')}`)})();

/* 76. lap: ΔS = ∫ (C/T) dT mint görbe alatti terület */
const kalor=(()=>{
 const X=T=>56+(T-250)/150*388,Y=v=>128-v/18*84;
 const P=sor(273.15,373.15,50,T=>[T,4180/T]);
 return svg('A 4,18 kJ/K hőkapacitású 1 kg víz C/T görbéje 273 és 373 K között: a görbe alatti színezett terület pontosan ΔS = 1304 J/K',
  `${doboz(14,452)}${cim(26,'ENTRÓPIA MÉRÉSE HŐBŐL: ΔS = ∫ (C / T) dT  (1 KG VÍZ)')}${teng(56,450,128,132,34)}`+
  `<path d="${ut(P,q=>X(q[0]),q=>Y(q[1]))}L${X(373.15).toFixed(1)} 128H${X(273.15).toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".16"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `${fl(218,96,'terület = 4180 · ln(373/273) = 1304 J/K','middle')}`+
  `${ft(50,Y(15.3)+3,'15,3','end')}${ft(50,Y(11.2)+3,'11,2','end')}${ft(X(273.15),139,'273 K (0 °C)','middle')}${ft(X(373.15),139,'373 K (100 °C)','middle')}${ft(64,42,'C/T (J/K²)')}`)})();

/* 77. lap: 1 kg víz entrópiája 0 °C jégtől 100 °C gőzig (ugrásokkal) */
const vizS=(()=>{
 const X=T=>56+(T-250)/150*388,Y=s=>128-s/9.2*86;
 /* 273.15 K-en ugrás 0 -> 1.223 kJ/K; 273.15..373.15 görbe 1.223 -> 2.527; 373.15-en ugrás -> 8.575 */
 const mel=sor(273.15,373.15,40,T=>[T,1.2228+4.18*Math.log(T/273.15)]);
 const utv=`M${X(273.15).toFixed(1)} ${Y(0).toFixed(1)}V${Y(1.2228).toFixed(1)}`+ut(mel,q=>X(q[0]),q=>Y(q[1])).slice(1)+`V${Y(8.575).toFixed(1)}`;
 return svg('Egy kilogramm víz entrópiája 0 fokos jégtől 100 fokos gőzig: olvadáskor 1,22 kJ/K, melegítéskor 1,30 kJ/K, forráskor 6,05 kJ/K ugrás',
  `${doboz(14,452)}${cim(26,'1 KG VÍZ ENTRÓPIÁJA (0 °C JÉGHEZ KÉPEST, kJ/K)')}${teng(56,450,128,132,34)}`+
  `${vonal(utv,V,2.3)}`+
  `${fl(126,106,'olvadás: +1,22')}${fl(210,92,'melegítés: +1,30')}${fl(368,68,'forrás: +6,05 kJ/K','end')}`+
  `${ft(50,Y(8.575)+3,'8,6','end')}${ft(50,Y(2.53)+3,'2,5','end')}${ft(X(273.15),139,'0 °C','middle')}${ft(X(373.15),139,'100 °C','middle')}`)})();

/* 78. lap: két víz összeöntése (80 és 20 °C -> 50 °C) ΔS sávok */
const keverViz=(()=>{
 const y0=76,sc=.18;
 const sav=(x,v,sz,cimT)=>{const h=Math.abs(v)*sc;return`<rect x="${x}" y="${v>=0?y0-h:y0}" width="54" height="${h.toFixed(1)}" style="fill:${sz};fill-opacity:.26;stroke:${sz};stroke-width:1.4"/>${ft(x+27,v>=0?y0-h-5:y0+h+11,(v>0?'+':'−')+Math.abs(v).toFixed(1).replace('.',','),'middle')}${ft(x+27,138,cimT,'middle')}`};
 return svg('Fél kg 80 fokos és fél kg 20 fokos víz összeöntése: a meleg víz 185,5 J/K-t veszít, a hideg 203,6 J/K-t nyer, a nettó nyereség +18,1 J/K',
  `${doboz(14,452)}${cim(26,'0,5 KG 80 °C + 0,5 KG 20 °C VÍZ → 50 °C  (ΔS, J/K)')}`+
  `<path class="fax" d="M54 ${y0}H446"/>${ft(48,y0+3,'0','end')}`+
  `${sav(96,-185.5,'#3a2c1c','meleg (80→50°)')}${sav(214,203.6,'#a87420','hideg (20→50°)')}${sav(336,18.1,'#8c1d1d','összesen (+18,1)')}`)})();

/* 80. lap: kétállapotú paramágnes S(U) görbéje */
const paraS=(()=>{
 const X=e=>56+(e+1)/2*388,Y=s=>128-s/.78*86;
 const P=sor(.005,.995,80,u=>[1-2*u,pS(u)]);
 return svg('A kétállapotú paramágnes entrópiája az energia függvényében: −NμB-nél és +NμB-nél nulla, középen U = 0-nál N k ln 2 maximuma van',
  `${doboz(14,452)}${cim(26,'KÉTÁLLAPOTÚ PARAMÁGNES: S / (Nk) AZ ENERGIA FÜGGVÉNYÉBEN')}${teng(56,450,128,132,34)}`+
  `<path class="fax" d="M${X(0).toFixed(1)} 128V38" style="stroke-dasharray:3 3;opacity:.55"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `<circle cx="${X(0).toFixed(1)}" cy="${Y(Math.log(2)).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(66,54,'∂S/∂U > 0 (T > 0)')}${fl(332,54,'∂S/∂U < 0 (T < 0!)')}${fl(X(0)+8,Y(Math.log(2))-3,'ln 2 ≈ 0,693')}`+
  `${ft(X(-1),139,'−NμB')}${ft(X(0),139,'0','middle')}${ft(X(1),139,'+NμB','end')}`)})();

/* 81. lap: mágnesezettség M/Mmax és Curie-törvény */
const curie=(()=>{
 const X=x=>56+x/3.2*388,Y=m=>128-m/1.15*86;
 const P=sor(0,3.2,60,x=>[x,pM(x)]),lin=sor(0,1.15,20,x=>[x,x]);
 return svg('A paramágnes relatív mágnesezettsége μB/kT függvényében: kis mezőnél egyenes (Curie-törvény), nagy mezőnél telítődik 1-nél',
  `${doboz(14,452)}${cim(26,'MÁGNESEZETTSÉG: M / (Nμ) = tanh(μB / kT)')}${teng(56,450,128,132,34)}`+
  `<path class="fax" d="M56 ${Y(1).toFixed(1)}H446" style="stroke-dasharray:3 3;opacity:.55"/>`+
  `${vonal(ut(lin,q=>X(q[0]),q=>Y(q[1])),A,1.7,'stroke-dasharray:4 3')}${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `${[.5,1,2].map(x=>`<circle cx="${X(x).toFixed(1)}" cy="${Y(pM(x)).toFixed(1)}" r="3.1" fill="#8c1d1d"/>`).join('')}`+
  `${fl(194,46,'Curie-egyenes: M/Nμ ≈ μB/kT')}${fl(298,76,'telítődés (minden fel)')}`+
  `${ft(50,Y(1)+3,'1,0','end')}${ft(50,Y(.5)+3,'0,5','end')}${ft(X(0),139,'0')}${ft(X(1),139,'1','middle')}${ft(X(2),139,'2','middle')}${ft(X(3),139,'μB/kT = 3','end')}`)})();

/* 82. lap: Schottky hőkapacitás-púp C/(Nk) a kT/(μB) függvényében */
const schottky=(()=>{
 const X=t=>56+t/4*388,Y=c=>128-c/.52*86;
 const P=sor(.05,4,80,t=>[t,pC(1/t)]);
 return svg('A paramágnes hőkapacitásának Schottky-púpja: alacsony és magas hőmérsékleten is nullához tart, kT = 0,83 μB-nél 0,44 Nk a csúcsa',
  `${doboz(14,452)}${cim(26,'SCHOTTKY-PÚP: A PARAMÁGNES HŐKAPACITÁSA C / (Nk)')}${teng(56,450,128,132,34)}`+
  `<path d="${ut(P,q=>X(q[0]),q=>Y(q[1]))}L${X(4).toFixed(1)} 128H${X(.05).toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".14"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `<circle cx="${X(.833).toFixed(1)}" cy="${Y(.439).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(X(.833)+12,Y(.439)+4,'csúcs: 0,44 Nk (kT = 0,83 μB)')}${fl(256,96,'túl forró: U nem nőhet tovább')}`+
  `${ft(50,Y(.44)+3,'0,44','end')}${ft(X(0),139,'0')}${ft(X(1),139,'1','middle')}${ft(X(2),139,'2','middle')}${ft(X(4),139,'kT / μB = 4','end')}`)})();

/* 83. lap: negatív hőmérséklet – 1/T az energia függvényében (folytonos átmenet 0-n!) */
const negT=(()=>{
 const X=e=>56+(e+1)/2*388,Y=b=>82-b/2.6*42;
 const P=sor(.05,.95,70,u=>[1-2*u,xT(u)]);
 return svg('A paramágnes 1/T függvénye az energia szerint: +∞-ről simán átmegy nullán (−∞ és +∞ találkozik), majd negatívba fordul',
  `${doboz(14,452)}${cim(26,'A VALÓDI SORREND: 1/T = ∂S/∂U SIMÁN ÁTMENETEL NULLÁN')}`+
  `<path class="fax faxa" d="M56 82H450"/><path class="fax faxa" d="M${X(0).toFixed(1)} 132V34"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `<circle cx="${X(0).toFixed(1)}" cy="82" r="3.4" fill="#8c1d1d"/>`+
  `${fl(76,56,'T > 0 (hidegtől +∞-ig)')}${fl(270,114,'T < 0: melegebb a +∞-nél!')}`+
  `${ft(X(-1),139,'−NμB (T=+0)')}${ft(X(0),139,'U = 0 (T=±∞)','middle')}${ft(X(1),139,'+NμB (T=−0)','end')}`)})();

/* 84. lap: mágneses hűtés (két S(T) görbe B1 = 4 T és B2 = 0,1 T esetén) */
const magHut=(()=>{
 const X=t=>56+t/2.4*388,Y=s=>128-s/.78*86;
 const S_T=(T,B)=>{const x=B/T,u=1/(1+Math.exp(-2*x));return pS(u)};
 const g1=sor(.12,2.4,60,t=>[t,S_T(t,2.0)]),g2=sor(.04,2.4,60,t=>[t,S_T(t,.4)]);
 const sC=S_T(2.0,2.0),tV=2.0*(.4/2.0);
 return svg('Adiabatikus demagnetizálás: a nagy mezőn (vörös) elinduló állapot állandó entrópián vízszintesen átsiklik a kis mező (arany) görbéjére, közben lehűl',
  `${doboz(14,452)}${cim(26,'MÁGNESES HŰTÉS: ÁLLANDÓ ENTRÓPIÁN B/T = ÁLLANDÓ')}${teng(56,450,128,132,34)}`+
  `${vonal(ut(g2,q=>X(q[0]),q=>Y(q[1])),A,2)}${vonal(ut(g1,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `<path d="M${X(2.0).toFixed(1)} ${Y(sC).toFixed(1)}H${X(tV).toFixed(1)}" style="stroke:#3a2c1c;stroke-width:1.8;stroke-dasharray:4 3"/>`+
  `<circle cx="${X(2.0).toFixed(1)}" cy="${Y(sC).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `<circle cx="${X(tV).toFixed(1)}" cy="${Y(sC).toFixed(1)}" r="3.4" fill="#a87420"/>`+
  `${fl(218,Y(sC)-8,'B csökken, S állandó → T leesik!','middle')}${fl(352,108,'nagy B')}${fl(110,48,'kis B')}`+
  `${ft(X(tV),139,'T₂','middle')}${ft(X(2.0),139,'T₁','middle')}${ft(50,42,'S','end')}`)})();

/* 88. lap: reverzibilis vs szabad tágulás ugyanabba a végpontba */
const utAzon=(()=>{
 const X=v=>56+(v-.8)/2.4*388,Y=p=>128-p/1.2*86;
 const izo=sor(1,3,50,v=>[v,1/v]);
 return svg('Ugyanabból a kezdeti állapotból két út vezet ugyanabba a végállapotba: a lassú izotermikus úton Q = TΔS, a szabad tágulásnál Q = 0, mégis mindkettőre igaz dU = TdS − PdV',
  `${doboz(14,452)}${cim(26,'KÉT ÚT UGYANABBA A VÉGPONTBA: dU = T dS − P dV MINDIG IGAZ')}${teng(56,450,128,132,34)}`+
  `${vonal(ut(izo,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `<path d="M${X(1).toFixed(1)} ${Y(1).toFixed(1)}Q${X(2.1).toFixed(1)} ${Y(.9).toFixed(1)} ${X(3).toFixed(1)} ${Y(1/3).toFixed(1)}" style="fill:none;stroke:#a87420;stroke-width:1.9;stroke-dasharray:5 4"/>`+
  `<circle cx="${X(1).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.5" fill="#3a2c1c"/>`+
  `<circle cx="${X(3).toFixed(1)}" cy="${Y(1/3).toFixed(1)}" r="3.5" fill="#8c1d1d"/>`+
  `${fl(92,114,'lassú: Q = TΔS, W = −PΔV')}${fl(246,56,'szabad tágulás: Q = 0, W = 0')}`+
  `${ft(X(1),139,'V₁','middle')}${ft(X(3),139,'V₂','middle')}${ft(50,42,'P','end')}`)})();

/* 92. lap: μ = (∂U/∂N)_{S,V} a kis Einstein-szilárdtesten (N=3,q=3 -> N=4,q=2, Ω=10!) */
const muEinst=(()=>{
 const rajz=(x0,s,cimT)=>s.map((db,i)=>{
  const x=x0+i*38,p=[...Array(db)].map((_,j)=>`<circle cx="${x+15}" cy="${98-j*11}" r="3.6" fill="#8c1d1d"/>`).join('');
  return`<rect x="${x}" y="54" width="30" height="52" rx="3" style="fill:#a87420;fill-opacity:.12;stroke:#5f492a;stroke-width:1.3"/>${p}`;
 }).join('')+fl(x0+s.length*19-4,126,cimT,'middle');
 return svg('Három oszcillátor három energiaadaggal (Ω = 10) és négy oszcillátor két energiaadaggal (szintén Ω = 10): egy új részecske mellé egy adag energiát el kell venni, hogy S változatlan maradjon',
  `${doboz(14,452)}${cim(26,'ÁLLANDÓ ENTRÓPIA (Ω = 10): +1 OSZCILLÁTOR → −1 ENERGIAADAG (μ = −ε)')}`+
  `${rajz(48,[1,1,1],'N = 3, q = 3  (Ω = 10)')}`+
  `<path d="M188 80H234" style="stroke:#8c1d1d;stroke-width:2.2"/><path d="M228 75L236 80L228 85" style="fill:none;stroke:#8c1d1d;stroke-width:2.2"/>`+
  `${ft(211,72,'+1 hely, −1 ε','middle')}`+
  `${rajz(264,[1,0,1,0],'N = 4, q = 2  (Ω = 10)')}`)})();

/* 93. lap: ideális gáz kémiai potenciálja μ(P) 20 °C-on He és Ar esetén */
const muGaz=(()=>{
 const X=p=>56+Math.log10(p)/2*388,Y=m=>42+(-m-.18)/.3*84;
 const kT=1.380649e-23*293.15/1.602176634e-19;
 const he=sor(0,2,50,e=>{const p=10**e;return[p,-.319+kT*Math.log(p)]});
 const ar=sor(0,2,50,e=>{const p=10**e;return[p,-.406+kT*Math.log(p)]});
 return svg('Hélium és argon kémiai potenciálja eV-ban 20 fokon, 1-től 100 bar nyomásig: mindkettő negatív, de a nyomással nő (kevésbé negatív lesz)',
  `${doboz(14,452)}${cim(26,'IDEÁLIS GÁZ KÉMIAI POTENCIÁLJA μ (eV, 20 °C, LOG P)')}${teng(56,450,128,132,34)}`+
  `${vonal(ut(he,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(ar,q=>X(q[0]),q=>Y(q[1])),A,2)}`+
  `<circle cx="${X(1).toFixed(1)}" cy="${Y(-.319).toFixed(1)}" r="3.2" fill="#8c1d1d"/>`+
  `<circle cx="${X(10).toFixed(1)}" cy="${Y(-.261).toFixed(1)}" r="3.2" fill="#8c1d1d"/>`+
  `${fl(250,48,'He (−0,32 → −0,20 eV)')}${fl(250,108,'Ar (−0,41 → −0,29 eV)')}`+
  `${ft(50,Y(-.2)+3,'−0,20','end')}${ft(50,Y(-.3)+3,'−0,30','end')}${ft(50,Y(-.4)+3,'−0,40','end')}`+
  `${ft(X(1),139,'1 bar')}${ft(X(10),139,'10 bar','middle')}${ft(X(100),139,'100 bar','end')}`)})();

/* 94. lap: barometrikus formula nitrogénre (H = 8,87 km) */
const barom=(()=>{
 const H=8.87,X=z=>56+z/20*388,Y=r=>128-r*86;
 const P=sor(0,20,60,z=>[z,Math.exp(-z/H)]);
 return svg('Izotermikus nitrogén-légkör sűrűsége a magasság függvényében 20 fokon: 6,15 km-en feleződik, 10 km-en már csak 32 százalék',
  `${doboz(14,452)}${cim(26,'BAROMETRIKUS FORMULA (N₂, 20 °C): n(z) = n(0) · e^(−mgz / kT)')}${teng(56,450,128,132,34)}`+
  `<path class="fax" d="M56 ${Y(.5).toFixed(1)}H${X(6.15).toFixed(1)}V128" style="stroke-dasharray:3 3;opacity:.55"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `<circle cx="${X(6.15).toFixed(1)}" cy="${Y(.5).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `<circle cx="${X(10).toFixed(1)}" cy="${Y(Math.exp(-10/H)).toFixed(1)}" r="3.1" fill="#a87420"/>`+
  `${fl(X(6.15)+10,Y(.5)-6,'6,15 km: 50%')}${fl(X(10)+10,Y(.324)-2,'10 km: 32%')}`+
  `${ft(50,Y(1)+3,'100%','end')}${ft(50,Y(.5)+3,'50%','end')}${ft(X(0),139,'0')}${ft(X(10),139,'10 km','middle')}${ft(X(20),139,'20 km','end')}`)})();

/* 96. lap: mérnöki kitérő – hőcserélő elveszett teljesítménye W_veszt = T0 * S_dot */
const hocser=(()=>{
 const T0=293.15,Th=323.15,X=dT=>56+dT/140*230,Y=w=>128-w/3*86;
 const P=sor(2,140,60,dT=>[dT,T0*10*(1/Th-1/(Th+dT))]);
 const sav=(x,v,sz,t)=>{const h=v/3*86;return`<rect x="${x}" y="${(128-h).toFixed(1)}" width="48" height="${h.toFixed(1)}" style="fill:${sz};fill-opacity:.25;stroke:${sz};stroke-width:1.3"/>${ft(x+24,128-h-5,v.toFixed(2).replace('.',',')+' kW','middle')}${ft(x+24,139,t,'middle')}`};
 return svg('Balra 10 kW hőátadásnál elveszett munkateljesítmény a hőmérséklet-ugrás függvényében, jobbra 20 fokos és 100 fokos ugrás összevetése',
  `${doboz(14,288)}${doboz(312,154)}${cim(26,'10 KW HŐCSERÉLŐ: ELVESZETT MUNKA (kW)')}${cim(324,'ÖSSZEVETÉS')}`+
  `${teng(56,294,128,132,36)}${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `<circle cx="${X(20).toFixed(1)}" cy="${Y(.529).toFixed(1)}" r="3.1" fill="#a87420"/>`+
  `<circle cx="${X(100).toFixed(1)}" cy="${Y(2.144).toFixed(1)}" r="3.3" fill="#8c1d1d"/>`+
  `${fl(X(100)-6,Y(2.144)-8,'ΔT = 100 K: 2,14 kW','end')}`+
  `${ft(52,Y(2)+3,'2','end')}${ft(52,Y(1)+3,'1','end')}${ft(X(0),139,'0')}${ft(X(100),139,'100 K','middle')}`+
  `${sav(332,.529,'#a87420','ΔT=20 K')}${sav(396,2.144,'#8c1d1d','ΔT=100 K')}`)})();

KV.lapok('schroeder',String.raw`
<section class="pg chap" data-name="3. fejezet · Kölcsönhatások és következmények">
  <p class="kicker">3. fejezet, kölcsönhatások és következmények</p>
  <h2>Három fal, három egyensúly</h2>
  <p class="dropcap">Képzelj el két zárt tartályt egy közös fallal. Ha a fal merev, de vezeti a hőt, egy idő után kiegyenlítődik a <i>hőmérséklet</i>. Ha a fal el is tud mozdulni, kiegyenlítődik a <i>nyomás</i>. Ha apró lyukak nyílnak rajta, a részecskék áramlása addig tart, amíg egy harmadik mennyiség, a <i>kémiai potenciál</i> egyenlő nem lesz.</p>
  <figure class="fig">${nyito}<figcaption>Ugyanaz a második főtétel kormányozza mindhármat: az összentrópia maximuma egyenlővé tesz egy-egy deriváltat.</figcaption></figure>
  <p>A 2. fejezetben megkaptuk az entrópiát ($S=k\ln\Omega$), de még nem mondtuk meg, hogyan lesz belőle hőmérséklet vagy nyomás. Most kiderül, hogy $T$, $P$ és $\mu$ nem három független alapfogalom, hanem ugyanannak az $S(U,V,N)$ függvénynek a három parciális deriváltja.</p>
  <p>Ebben a fejezetben sorra levezetjük mindhármat, megismerjük a negatív abszolút hőmérsékletet, a harmadik főtételt, a termodinamikai azonosságot és a hőcserélők elveszett munkáját.</p>
  <span class="folio">69</span>
</section>

<section class="pg chap" data-name="3.1 · Meredekségek egyenlősége">
  <p class="kicker">3.1, hőmérséklet</p>
  <h2>A csúcs feltétele: azonos meredekség</h2>
  <p class="dropcap">Érints össze két elszigetelt testet ($A$ és $B$), amelyek csak energiát cserélhetnek ($U_{\text{össz}}=U_A+U_B$ állandó, $V$ és $N$ rögzített). A 2. fejezet szerint az egyensúly ott van, ahol $S_{\text{össz}}=S_A(U_A)+S_B(U_B)$ a legnagyobb.</p>
  <figure class="fig">${meredek}<figcaption>A 240+160 oszcillátoros rendszer entrópiái. A maximum helyén az össz-görbe érintője vízszintes.</figcaption></figure>
  <p>Egy sima függvény maximumánál a deriváltja nulla. Deriváljuk $S_{\text{össz}}$-et $U_A$ szerint: $\frac{\partial S_A}{\partial U_A}+\frac{\partial S_B}{\partial U_A}=0$. Mivel ha $A$ nyer $dU_A$ energiát, $B$ pontosan ugyanennyit veszít ($dU_B=-dU_A$), ezért $\frac{\partial S_B}{\partial U_A}=-\frac{\partial S_B}{\partial U_B}$:</p>
  <div class="formula">$$\left(\frac{\partial S_A}{\partial U_A}\right)_{N,V} = \left(\frac{\partial S_B}{\partial U_B}\right)_{N,V}$$</div>
  <p>Vagyis termikus egyensúlyban a két test $S(U)$ görbéjének <b>meredeksége</b> egyenlő. Ha nem egyenlő, akkor egy kis $dU$ energia átlépésével nő az összentrópia — pontosan addig, míg a két meredekség össze nem ér.</p>
  <p class="takeaway"><b>A két alsó index számít</b>A parciális derivált közben $N$-et és $V$-t szigorúan rögzítve tartjuk, mert most csak energia cserélődik.</p>
  <span class="folio">70</span>
</section>

<section class="pg chap" data-name="3.1 · Miért a meredekség reciproka a hőmérséklet?">
  <p class="kicker">3.1, a hőmérséklet definíciója</p>
  <h2>Miért a meredekség reciproka?</h2>
  <p class="dropcap">Már tudjuk, hogy egyensúlyban $\partial S/\partial U$ egyenlő — akárcsak a hőmérséklet. De maga a meredekség a hőmérséklet, vagy a reciproka? Nézzük meg, merre folyik a hő, ha a két meredekség <i>eltér</i>.</p>
  <figure class="fig">${homMer}<figcaption>Balra egy tipikus, felfelé domború S(U) görbe. Jobbra a hő mindig a kisebb meredekségű testből a nagyobb felé áramlik.</figcaption></figure>
  <p>Tegyük fel, hogy $A$ görbéje lapos ($\partial S_A/\partial U_A$ kicsi), $B$-é meredek ($\partial S_B/\partial U_B$ nagy). Ha 1 joule átmegy $A$-ból $B$-be, $A$ kevés entrópiát veszít, $B$ viszont sokat nyer: az összentrópia nő! A hő tehát spontán a <b>kisebb</b> meredekségű testből folyik a <b>nagyobb</b> felé.</p>
  <p>A hőmérsékletről viszont azt szoktuk meg, hogy a hő a <i>nagyobb</i> $T$-től a <i>kisebb</i> $T$ felé folyik. Ezért a hőmérséklet pontosan a meredekség reciproka (és az egysége is stimmel: $\text{J}/(\text{J/K})=\text{K}$):</p>
  <div class="formula">$$\frac{1}{T} \equiv \left(\frac{\partial S}{\partial U}\right)_{N,V}$$</div>
  <p class="takeaway"><b>Meredek görbe = hideg test</b>Egy hideg test „hálásabb” minden új joule-ért: sokkal több új mikroállapot nyílik meg neki, mint egy forró testnek.</p>
  <span class="folio">71</span>
</section>

<section class="pg chap" data-name="3.1 · Próba két ismert rendszeren">
  <p class="kicker">3.1, levezetések</p>
  <h2>Próba: visszakapjuk az 1. fejezetet!</h2>
  <p class="dropcap">Ha a $\frac{1}{T}=(\partial S/\partial U)_{N,V}$ definíció valóban jó, akkor a 2. fejezet entrópia-képleteiből vissza kell adnia az 1. fejezet ekvipartícióját. Próbáljuk ki mindkét ismert rendszeren, lépésről lépésre!</p>
  <p><b>1. Nagy Einstein-szilárdtest ($q\gg N$).</b> A 47. lapon levezettük: $S=Nk\ln\frac{eq}{N}=Nk\bigl(\ln U-\ln(N\varepsilon)+1\bigr)$, hiszen $U=q\varepsilon$. Deriváljuk $U$ szerint (a többi tag állandó, kiesik):</p>
  <div class="formula">$$\frac{1}{T}=\left(\frac{\partial S}{\partial U}\right)_{N}=\frac{Nk}{U} \quad\Longrightarrow\quad U = N k T$$</div>
  <p>Mivel egy atom 3 oszcillátor ($N=3N_{\text{atom}}$), ez $U=3N_{\text{atom}}kT=\frac{6}{2}N_{\text{atom}}kT$ — pontosan a szilárd test $f=6$ szabadsági foka!</p>
  <p><b>2. Egyatomos ideális gáz.</b> Az 57. lap Sackur–Tetrode-egyenletében $U$ egyetlen helyen szerepel: $S=Nk\bigl[\frac{3}{2}\ln U + \text{állandó}(N,V)\bigr]$. Deriváljuk $U$ szerint:</p>
  <div class="formula">$$\frac{1}{T}=\left(\frac{\partial S}{\partial U}\right)_{N,V}=\frac{3}{2}\frac{Nk}{U} \quad\Longrightarrow\quad U = \frac{3}{2}\,N k T$$</div>
  <p class="takeaway"><b>Minden összeért</b>Az 1. fejezetben még csak kimondtuk az ekvipartíciót — itt a puszta mikroállapot-számlálásból levezettük.</p>
  <span class="folio">72</span>
</section>

<section class="pg chap" data-name="3.1 · Hőáramlás és entrópiatermelés">
  <p class="kicker">3.1, következmény</p>
  <h2>Hőáramlás és entrópiatermelés</h2>
  <p class="dropcap">A hőmérséklet új definíciója azonnal megadja, mennyi entrópia változik, amikor egy kis $Q$ hőmennyiség (munka nélkül, rögzített $V$-n és $N$-en) belép egy $T$ hőmérsékletű testbe: $dS = \frac{dU}{T} = \frac{Q}{T}$.</p>
  <figure class="fig">${hoAram}<figcaption>1000 J hő átadása egy 300 K-es testnek. 400 K-ről 7,8-szer annyi entrópia születik, mint 310 K-ről.</figcaption></figure>
  <p>Engedj át $Q$ hőt egy melegebb, $T_A$ hőmérsékletű nagy hőtartályból egy hidegebb, $T_B$-s tartályba (olyan nagyok, hogy $T_A$ és $T_B$ közben nem változik). A meleg tartály veszít $\Delta S_A=-Q/T_A$ entrópiát, a hideg nyer $\Delta S_B=+Q/T_B$-t:</p>
  <div class="formula">$$\Delta S_{\text{össz}} = \Delta S_A + \Delta S_B = Q\left(\frac{1}{T_B}-\frac{1}{T_A}\right) \gt 0$$</div>
  <p>Mivel $T_A\gt T_B$, a zárójel mindig pozitív. Ha $Q=1000\;\text{J}$ átmegy $400\;\text{K}$-ről $300\;\text{K}$-re, akkor $\Delta S_A=-2{,}50\;\text{J/K}$, $\Delta S_B=+3{,}33\;\text{J/K}$, az össznyereség $+0{,}83\;\text{J/K}$. Ha csak $310\;\text{K}$-ről megy $300\;\text{K}$-re, alig $+0{,}11\;\text{J/K}$ születik.</p>
  <p class="takeaway"><b>A kis ugrás kíméletes</b>Minél kisebb a hőmérséklet-különbség hőátadáskor, annál közelebb vagy a reverzibilis határhoz ($\Delta S_{\text{össz}}\to 0$).</p>
  <span class="folio">73</span>
</section>

<section class="pg chap" data-name="3.1 · Lépésenként megoldott feladatok">
  <p class="kicker">3.1, kidolgozott feladatok</p>
  <h2>Hőmérséklet és entrópiatermelés: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Hányszor több entrópia születik $1000\;\text{J}$ hőátadásakor $400\to300\;\text{K}$ között, mint $310\to300\;\text{K}$ között?</b><br>
      <i>1. lépés ($400\to300\;\text{K}$):</i> $\Delta S_A=-1000/400=-2{,}500\;\text{J/K}$, $\Delta S_B=+1000/300=+3{,}333\;\text{J/K}$, így $\Delta S_1=+0{,}833\;\text{J/K}$.<br>
      <i>2. lépés ($310\to300\;\text{K}$):</i> $\Delta S_A=-1000/310=-3{,}226\;\text{J/K}$, $\Delta S_B=+3{,}333\;\text{J/K}$, így $\Delta S_2=+0{,}108\;\text{J/K}$.<br>
      <i>3. lépés (arány):</i> $0{,}833/0{,}108=7{,}75$-ször több entrópia születik a nagyobb hőmérséklet-ugrásnál.</li>
    <li><b>Egy fotongáz (hősugárzás) entrópiája $S(U,V)=a\,V^{1/4}U^{3/4}$ alakú ($a$ állandó). Add meg $U(T)$-t!</b><br>
      <i>1. lépés (deriválás $U$ szerint, $V$ rögzítve):</i> $\frac{1}{T}=\left(\frac{\partial S}{\partial U}\right)_V=\frac{3}{4}\,a\,V^{1/4}U^{-1/4}$.<br>
      <i>2. lépés (kifejezzük $U$-t):</i> $U^{1/4}=\frac{3}{4}\,a\,V^{1/4}T$, negyedik hatványra emelve $U=\left(\frac{3a}{4}\right)^4 V\,T^4$ — ez a Stefan–Boltzmann-féle $T^4$-es törvény alapja!</li>
  </ol>
  <p class="takeaway"><b>Az entrópia mindent tud</b>Ha megadod $S(U,V)$-t, egyetlen deriválással rögtön megkapod az $U(T)$ energiatörvényt.</p>
  <span class="folio">74</span>
</section>

<section class="pg chap" data-name="3.2 · Entrópia és hőkapacitás">
  <p class="kicker">3.2, entrópia és hő</p>
  <h2>Entrópia és hőkapacitás</h2>
  <p class="dropcap">Az 1. fejezetből ismerjük az állandó térfogatú hőkapacitást: $C_V=(\partial U/\partial T)_V$. Most kössük össze az entrópiával! Mivel állandó $V$-n és $N$-en $dU=T\,dS$, a láncszabály egyetlen sorban összeköti őket:</p>
  <div class="formula">$$C_V = \left(\frac{\partial U}{\partial T}\right)_{N,V} = T\left(\frac{\partial S}{\partial T}\right)_{N,V} \;\Rightarrow\; \left(\frac{\partial S}{\partial T}\right)_{N,V}=\frac{C_V}{T}$$</div>
  <p>Nézd meg, mit mond a jobb oldali egyenlet. Ha egy testnek állandó a hőkapacitása, akkor $1\;\text{K}$ melegítésre ugyanannyi hő ($C_V$) kell hidegen és melegen is — de a hozzá tartozó entrópiaváltozás ($C_V/T$) <b>kisebb</b>, minél melegebb a test.</p>
  <p>Ugyanez a kapcsolat megfordítható: ha egy anyag hőkapacitását megméred kaloriméterben (mennyi elektromos energia kell egy fok melegítéshez), akkor $C_V/T$-t megismerve közvetlenül megkapod, milyen meredeken nő az entrópiája a hőmérséklettel.</p>
  <p>Kicsit később (a 89. lapon) látni fogjuk, hogy állandó nyomáson ugyanez él: $C_P=T(\partial S/\partial T)_{N,P}$ — márpedig a laborban szinte mindent nyitott légkörben, állandó nyomáson mérnek.</p>
  <p class="takeaway"><b>A híd a méréshez</b>A mikroállapotokat nem tudod megszámolni a laborban, de a $C(T)$ hőkapacitást igen — és ebből kijön $S$.</p>
  <span class="folio">75</span>
</section>

<section class="pg chap" data-name="3.2 · Hogyan mérjük meg az entrópiát?">
  <p class="kicker">3.2, kalorimetria</p>
  <h2>Entrópia mérése hőből</h2>
  <p class="dropcap">Ha egy testet $T_1$-ről $T_2$-re melegítesz (állandó térfogaton vagy nyomáson), a hőmérséklet közben változik, ezért nem írhatsz egyszerű $Q/T$-t. Vágd fel az utat apró $dT$ darabokra, és add össze (integráld) a $dS=C(T)\,dT/T$ lépéseket:</p>
  <div class="formula">$$\Delta S = \int_{T_1}^{T_2}\frac{C(T)}{T}\,dT,\qquad C=\text{áll.}\;\Rightarrow\;\Delta S = C\ln\frac{T_2}{T_1}$$</div>
  <figure class="fig">${kalor}<figcaption>1 kg víz felmelegítése 0-ról 100 °C-ra: a C/T görbe alatti terület pontosan 4180 · ln(373,15/273,15) = 1304 J/K.</figcaption></figure>
  <p>Ha a hőkapacitás nem állandó, az integrált numerikusan vagy grafikonról számolják ki (a $C(T)/T$ görbe alatti területként). Ha egy szakaszon állandó (mint a folyékony víznél jó közelítéssel $C=4180\;\text{J/K}$), az integrál azonnal zárt alakot ad: $C\ln(T_2/T_1)$.</p>
  <p>Mi történik fázisváltáskor (olvadáskor vagy forráskor)? Akkor a hőmérséklet végig állandó ($T_{\text{fagy}}$ vagy $T_{\text{forr}}$), így az egész $Q=mL$ látens hőt eloszthatod vele: $\Delta S = mL/T$.</p>
  <p class="takeaway"><b>Két szabály a számoláshoz</b>Változó hőmérsékletnél logaritmus ($C\ln(T_2/T_1)$), fázisváltásnál egyszerű osztás ($mL/T$) — és mindig kelvinben!</p>
  <span class="folio">76</span>
</section>

<section class="pg chap" data-name="3.2 · A harmadik főtétel és az abszolút entrópia">
  <p class="kicker">3.2, a harmadik főtétel</p>
  <h2>A harmadik főtétel: az abszolút nulla</h2>
  <p class="dropcap">Az előző lap képletével $S(T_2)-S(T_1)$-et tudsz mérni. Ha $T_1=0\;\text{K}$-ről indulsz, megkapod az <i>abszolút entrópiát</i>: $S(T)=S(0)+\int_0^T\frac{C(T')}{T'}\,dT'$. De mi a helyzet $T\to 0$-nál?</p>
  <figure class="fig">${vizS}<figcaption>1 kg víz entrópiája 0 °C-os jégtől 100 °C-os gőzig: a forrás ugrása egymaga több mint kétszerese az addiginak.</figcaption></figure>
  <p>Ha a hőkapacitás nem tartana nullához $T\to 0$-nál, a $\int_0^T (C/T)\,dT$ integrál a végtelenbe szaladna! A valóságban kvantummechanikai okból minden anyag hőkapacitása nullához tart az abszolút nulla közelében (befagynak a szabadsági fokok), így az integrál véges.</p>
  <p>Tökéletes, tiszta kristályban $T=0$-nál egyetlen legalacsonyabb energiájú alapállapot van: $\Omega=1$, tehát $S(0)=k\ln 1=0$. Ez a <i>termodinamika harmadik főtétele</i> (gyakorlatban üvegeknél vagy rendezetlen ötvözeteknél maradhat pici maradék entrópia). A mérésekből így minden anyag abszolút entrópiája táblázatba foglalható.</p>
  <p class="takeaway"><b>A víz három ugrása</b>1 kg 0 °C-os jégből 100 °C-os gőzig: olvadás $+1{,}22$, melegítés $+1{,}30$, forrás $+6{,}05\;\text{kJ/K}$ — együtt $8{,}58\;\text{kJ/K}$.</p>
  <span class="folio">77</span>
</section>

<section class="pg chap" data-name="3.2 · Két víz összeöntése entrópiával">
  <p class="kicker">3.2, alkalmazás</p>
  <h2>Forró és hideg víz összeöntése</h2>
  <p class="dropcap">Önts össze egy szigetelt termoszban $0{,}5\;\text{kg}$ 80 °C-os (353,15 K) és $0{,}5\;\text{kg}$ 20 °C-os (293,15 K) vizet. A tömegek és fajhők egyformák, így a közös hőmérséklet pontosan a középérték: 50 °C (323,15 K). Mennyi entrópia születik?</p>
  <figure class="fig">${keverViz}<figcaption>A hideg víz több entrópiát nyer, mint amennyit a meleg veszít, mert alacsonyabb hőmérsékleten vette fel ugyanazt a hőt.</figcaption></figure>
  <p>Bár a keveredés gyors és visszafordíthatatlan, az entrópia <i>állapotfüggvény</i>: csak a kezdő- és végállapot számít. Kiszámolhatjuk mindkét fél $\Delta S$-jét a 76. lap képletével ($C=0{,}5\cdot4180=2090\;\text{J/K}$):</p>
  <div class="formula">$$\begin{aligned}\Delta S_{\text{meleg}} &= 2090\ln\frac{323{,}15}{353{,}15} = -185{,}5\;\text{J/K}\\ \Delta S_{\text{hideg}} &= 2090\ln\frac{323{,}15}{293{,}15} = +203{,}6\;\text{J/K}\end{aligned}$$</div>
  <p>Összeadva: $\Delta S_{\text{össz}}=+18{,}1\;\text{J/K}\gt0$. Miért nagyobb a nyereség a veszteségnél? Mert ugyanannyi hő ($62{,}7\;\text{kJ}$) távozott a melegből, mint amennyi bement a hidegbe, de a kisebb nevező ($T$) miatt több entrópiát hozott létre!</p>
  <p class="takeaway"><b>Az állapotfüggvény trükkje</b>Irreverzibilis folyamat $\Delta S$-jét mindig egy ugyanoda vezető reverzibilis úton számoljuk ki.</p>
  <span class="folio">78</span>
</section>

<section class="pg chap" data-name="3.2 · Lépésenként megoldott feladatok">
  <p class="kicker">3.2, kidolgozott feladatok</p>
  <h2>Kalorimetria és entrópia: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>1 kg 0 °C-os jégből 100 °C-os gőz: számold ki $\Delta S$-t szakaszról szakaszra!</b><br>
      <i>1. szakasz (olvadás 273,15 K-en):</i> $\Delta S_1=mL_{\text{olv}}/T=334\,000/273{,}15=1222{,}8\;\text{J/K}$.<br>
      <i>2. szakasz (víz melegítése $273{,}15\to373{,}15\;\text{K}$):</i> $\Delta S_2=4180\ln(373{,}15/273{,}15)=4180\cdot0{,}31197=1304{,}0\;\text{J/K}$.<br>
      <i>3. szakasz (forrás 373,15 K-en):</i> $\Delta S_3=2\,257\,000/373{,}15=6048{,}5\;\text{J/K}$.<br>
      <i>Összesen:</i> $1{,}223+1{,}304+6{,}049=8{,}575\;\text{kJ/K}$.</li>
    <li><b>Ellenőrizd a 78. lap eredményét általánosan: két azonos $C$ hőkapacitású test ($T_1, T_2$) összeérve miért mindig $\Delta S_{\text{össz}}\gt0$?</b><br>
      <i>1. lépés:</i> $T_{\text{köz}}=\frac{T_1+T_2}{2}$. Összeadva a két logaritmust: $\Delta S_{\text{össz}}=C\ln\frac{T_{\text{köz}}}{T_1}+C\ln\frac{T_{\text{köz}}}{T_2}=C\ln\frac{(T_1+T_2)^2}{4T_1T_2}$.<br>
      <i>2. lépés (egyenlőtlenség):</i> $(T_1+T_2)^2-4T_1T_2=(T_1-T_2)^2\gt0$, tehát a tört mindig $1$-nél nagyobb, a logaritmusa pedig szigorúan pozitív (ha $T_1\neq T_2$).</li>
  </ol>
  <p class="takeaway"><b>A számtani–mértani közép a fizikában</b>Az előző bizonyítás lényege pont az, hogy a számtani közép mindig nagyobb a mértaninál.</p>
  <span class="folio">79</span>
</section>

<section class="pg chap" data-name="3.3 · A paramágnes energiája és entrópiája">
  <p class="kicker">3.3, paramágnesesség</p>
  <h2>A kétállapotú paramágnes entrópiája</h2>
  <p class="dropcap">Vegyük elő újra a 38. lap kétállapotú paramágnesét: $N$ elemi mágnes (dipólus) egy külső $B$ mágneses térben. Egy felfelé álló dipólus energiája $-\mu B$, egy lefelé állóé $+\mu B$ (ahol $\mu$ a mágneses momentum). Ha $N_\uparrow$ áll felfelé, az összenergia:</p>
  <div class="formula">$$U = -\mu B\,(N_\uparrow - N_\downarrow) = \mu B\,(N - 2N_\uparrow)$$</div>
  <figure class="fig">${paraS}<figcaption>A paramágnes entrópiája felső és alsó korlátos: az energia növelése a felén túl csökkenti a lehetőségek számát!</figcaption></figure>
  <p>A multiplicitást már ismerjük: $\Omega=\binom{N}{N_\uparrow}$. Alkalmazzuk Stirling képletét ($\ln M!\approx M\ln M-M$) az $S=k\ln\Omega$-ra! Jelöljük $u=N_\uparrow/N$-nel a felfelé állók arányát (így $1-u=N_\downarrow/N$):</p>
  <div class="formula">$$\begin{aligned}S/k &\approx N\ln N - N_\uparrow\ln N_\uparrow - (N-N_\uparrow)\ln(N-N_\uparrow)\\ &= -N\bigl[u\ln u + (1-u)\ln(1-u)\bigr]\end{aligned}$$</div>
  <p>Nézd meg a görbét: $U=-N\mu B$-nél minden dipólus felfelé áll ($u=1$, $S=0$). $U=0$-nál fele-fele az arány ($u=\tfrac12$, $S=Nk\ln 2$ maximum). $U=+N\mu B$-nél minden lefelé áll ($u=0$, megint $S=0$)!</p>
  <span class="folio">80</span>
</section>

<section class="pg chap" data-name="3.3 · Hőmérséklet, mágnesezettség és Curie-törvény">
  <p class="kicker">3.3, Curie-törvény</p>
  <h2>Mágnesezettség és Curie-törvény</h2>
  <p class="dropcap">Most alkalmazzuk a hőmérséklet definícióját ($\frac{1}{T}=\frac{\partial S}{\partial U}$) a paramágnes előző lapon levezetett entrópiájára! A láncszabály szerint $\frac{\partial S}{\partial U}=\frac{\partial S}{\partial N_\uparrow}\cdot\frac{\partial N_\uparrow}{\partial U}$, ahol $U=\mu B(N-2N_\uparrow)$-ből $\frac{\partial N_\uparrow}{\partial U}=-\frac{1}{2\mu B}$:</p>
  <div class="formula">$$\frac{1}{T}=\frac{k}{2\mu B}\ln\frac{N_\uparrow}{N-N_\uparrow} \quad\Longrightarrow\quad \frac{N_\uparrow}{N_\downarrow}=e^{2\mu B/(kT)}$$</div>
  <figure class="fig">${curie}<figcaption>A mágnesezettség pontos görbéje (vörös) és a kis mezőre érvényes egyenes Curie-törvény (arany szaggatott).</figcaption></figure>
  <p>Ebből egy kis algebrával megkapjuk a fel- és le-dipólusok különbségét, vagyis az energiát ($U$) és a teljes mágnesezettséget ($M=\mu(N_\uparrow-N_\downarrow)=-U/B$):</p>
  <div class="formula">$$U(T) = -N\mu B\tanh\frac{\mu B}{kT},\qquad M(T) = N\mu\tanh\frac{\mu B}{kT}$$</div>
  <p>Magas hőmérsékleten vagy gyenge mezőben ($\mu B\ll kT$) $\tanh x\approx x$, ezért $M\approx \frac{N\mu^2 B}{kT}$ — ez a kísérletből 1895 óta ismert <i>Curie-törvény</i>: a mágnesezettség $B$-vel egyenesen, $T$-vel fordítottan arányos. Hidegben vagy erős mezőben $\tanh x\to 1$, a kristály telítődik.</p>
  <span class="folio">81</span>
</section>

<section class="pg chap" data-name="3.3 · A Schottky-púp">
  <p class="kicker">3.3, hőkapacitás</p>
  <h2>A Schottky-púp: különös hőkapacitás</h2>
  <p class="dropcap">Ideális gáznál a hőkapacitás állandó volt ($\tfrac32 Nk$). Mi történik egy paramágnesnél? Deriváljuk $U(T)=-N\mu B\tanh(\mu B/kT)$-t $T$ szerint (mivel $\frac{d}{dx}\tanh x=\frac{1}{\cosh^2 x}$ és $\frac{d}{dT}(\frac{\mu B}{kT})=-\frac{\mu B}{kT^2}$):</p>
  <div class="formula">$$C_B = \left(\frac{\partial U}{\partial T}\right)_B = N k\,\frac{(\mu B/kT)^2}{\cosh^2(\mu B/kT)}$$</div>
  <figure class="fig">${schottky}<figcaption>A Schottky-púp. A maximuma kT = 0,833 μB-nél van, értéke 0,439 Nk; mindkét végén nullához simul.</figcaption></figure>
  <p>Miért nulla a hőkapacitás <b>nagyon hidegben</b>? Mert az átfordításhoz $2\mu B$ energiakvantum kell, a hideg környezetben viszont szinte egyetlen ütközésnek sincs ekkora energiája — a szabadsági fok befagyott (akárcsak a nitrogén rezgése az 1. fejezetben).</p>
  <p>És miért esik vissza nullára <b>nagyon melegen</b> is? Mert a paramágnes energiájának felső korlátja van ($U\to 0$, amikor már fele-fele az arány): hiába emeled tovább $T$-t, a dipólusok nem tudnak több energiát elnyelni! A kettő között alakul ki a jellegzetes <i>Schottky-púp</i>.</p>
  <p class="takeaway"><b>Minden kétállapotú rendszer jele</b>Ha egy kísérleti hőkapacitás-görbén ilyen púp jelenik meg, egy véges energiaközű kétállapotú átmenetet látsz.</p>
  <span class="folio">82</span>
</section>

<section class="pg chap" data-name="3.3 · Negatív abszolút hőmérséklet">
  <p class="kicker">3.3, negatív hőmérséklet</p>
  <h2>Negatív abszolút hőmérséklet!</h2>
  <p class="dropcap">Nézz vissza a 80. lap $S(U)$ görbéjének jobb oldalára ($U\gt0$, vagyis több dipólus áll a mezővel szemben, mint vele egyezően). Itt ha energiát adsz a rendszernek, az entrópia <i>csökken</i>: $\partial S/\partial U\lt0$!</p>
  <figure class="fig">${negT}<figcaption>Az 1/T görbe simán áthalad nullán (T = ±∞). A negatív hőmérséklet nem hidegebb az abszolút nullánál, hanem melegebb a végtelennél!</figcaption></figure>
  <p>A hőmérséklet definíciója ($\frac{1}{T}=\frac{\partial S}{\partial U}$) szerint itt <b>$T\lt0$</b>! Hogyan lehetséges ez? Két feltétel kell: a rendszer energiájának legyen <i>felső korlátja</i> (gáznál nincs, mert a sebesség akármekkora lehet, ott nincs negatív $T$), és a spinrendszer legyen átmenetileg elszigetelve a rács rezgéseitől.</p>
  <p>És merre folyik a hő, ha egy negatív $T$-jű spinrendszert összeérintesz egy pozitív $T$-jű testtel? Mindig a kisebb $1/T$-től a nagyobb $1/T$ felé (71. lap)! Mivel minden negatív szám kisebb minden pozitívnál, a hő mindig a <b>$T\lt0$</b> rendszerből áramlik a <b>$T\gt0$</b> rendszerbe. A valódi hideg–meleg sorrend tehát: $+0\;\text{K} \to +300\;\text{K} \to +\infty \equiv -\infty \to -300\;\text{K} \to -0\;\text{K}$!</p>
  <p class="takeaway"><b>Az 1/T a természetes skála</b>A mínusz jel csak a $1/T$ reciprok miatt tűnik ugrásnak: valójában $1/T$ teljesen simán megy át nullán.</p>
  <span class="folio">83</span>
</section>

<section class="pg chap" data-name="3.3 · Mágneses hűtés">
  <p class="kicker">3.3, adiabatikus demagnetizálás</p>
  <h2>Hűtés mágneses térrel</h2>
  <p class="dropcap">Hogyan jutnak el a laboratóriumokban a folyékony hélium ~1–2 K-es hőmérséklete alá, millikelvinekig? A paramágnes entrópiájával! Nézd meg a 80–81. lap képleteit: az $S$ kizárólag a $\mu B/(kT)$ aránytól függ.</p>
  <figure class="fig">${magHut}<figcaption>Előbb erős mezőben (B₁) lehűtik a sót, ezzel rendezik a spineket; majd elszigetelve lassan leveszik a mezőt (B₂): S állandó, így T is arányosan leesik.</figcaption></figure>
  <p>A <i>mágneses hűtés</i> (adiabatikus demagnetizálás) két lépése:<br>
  <b>1. Izotermikus mágnesezés:</b> a paramágneses sót $T_1$ hőmérsékleten (pl. $2\;\text{K}$-en) erős $B_1$ mezőbe teszik. A dipólusok beállnak, az entrópia lecsökken, a felszabaduló hőt elviszi a héliumfürdő.<br>
  <b>2. Adiabatikus demagnetizálás:</b> hőszigetelik a mintát ($Q=0$), majd lassan (reverzibilisen, tehát $S=\text{áll.}$) lecsökkentik a mezőt $B_2$-re. Mivel $S$ csak $B/T$-től függ:</p>
  <div class="formula">$$S=\text{áll.}\quad\Longrightarrow\quad \frac{B_1}{T_1}=\frac{B_2}{T_2}\quad\Longrightarrow\quad T_2 = T_1\,\frac{B_2}{B_1}$$</div>
  <p>Ha $B$-t $4\;\text{T}$-ről $0{,}1\;\text{T}$-re csökkented $2\;\text{K}$-ről, a hőmérséklet negyvedére, $50\;\text{mK}$-re esik (a határt a szomszédos spinek saját belső mágneses mezeje szabja meg).</p>
  <span class="folio">84</span>
</section>

<section class="pg chap" data-name="3.3 · Lépésenként megoldott feladatok">
  <p class="kicker">3.3, kidolgozott feladatok</p>
  <h2>Paramágnes és hűtés: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Egy paramágnesnél $x=\mu B/(kT)=0{,}5$, majd $2{,}0$. Számold ki a fel-dipólusok arányát, a mágnesezettséget és a hőkapacitást!</b><br>
      <i>1. eset ($x=0{,}5$):</i> $M/M_{\max}=\tanh(0{,}5)=0{,}462$. A fel-arány $u=\frac{1+0{,}462}{2}=73{,}1\%$. A hőkapacitás $C/(Nk)=(0{,}5/\cosh 0{,}5)^2=(0{,}5/1{,}128)^2=0{,}197$.<br>
      <i>2. eset ($x=2{,}0$):</i> $M/M_{\max}=\tanh(2{,}0)=0{,}964$ (szinte telített!), $u=98{,}2\%$. A hőkapacitás $(2{,}0/\cosh 2{,}0)^2=(2{,}0/3{,}762)^2=0{,}283$ — már túljutott a $0{,}439$-es csúcson, elkezdett befagyni!</li>
    <li><b>Adiabatikus demagnetizálás: egy só $T_1=2{,}0\;\text{K}$-en, $B_1=4{,}0\;\text{T}$ mezőben van, majd elszigetelve $B_2=0{,}10\;\text{T}$-re csökkentjük a mezőt.</b><br>
      <i>1. lépés (feltétel):</i> lassú, hőszigetelt folyamatban $S$ állandó, tehát $B/T$ is állandó.<br>
      <i>2. lépés (számolás):</i> $T_2=T_1\cdot\frac{B_2}{B_1}=2{,}0\cdot\frac{0{,}10}{4{,}0}=0{,}050\;\text{K}=50\;\text{mK}$ (feltéve, hogy a belső dipólusmező jóval kisebb $0{,}10\;\text{T}$-nél).</li>
  </ol>
  <p class="takeaway"><b>A fel-arány gyors képlete</b>Mivel $M/M_{\max}=2u-1=\tanh x$, a felfelé állók aránya azonnal $u=(1+\tanh x)/2$.</p>
  <span class="folio">85</span>
</section>

<section class="pg chap" data-name="3.4 · Mechanikai egyensúly és a nyomás">
  <p class="kicker">3.4, mechanikai egyensúly</p>
  <h2>A nyomás mint entrópia-derivált</h2>
  <p class="dropcap">Most oldjuk fel a második falat: a válaszfal szabadon elmozdulhat két tartály között, miközben hő is átmehet rajta ($U_A+U_B$ és $V_A+V_B$ állandó). Az összentrópia maximumánál mindkét változó szerinti derivált nulla: $\partial S_A/\partial U_A=\partial S_B/\partial U_B$ (vagyis $T_A=T_B$) <i>és</i>:</p>
  <div class="formula">$$\left(\frac{\partial S_A}{\partial V_A}\right)_{U,N}=\left(\frac{\partial S_B}{\partial V_B}\right)_{U,N} \quad\Longrightarrow\quad P \equiv T\left(\frac{\partial S}{\partial V}\right)_{U,N}$$</div>
  <p>Miért szorozzuk meg $T$-vel? Egyrészt egyensúlyban $T_A=T_B$, így az egyenlőség megmarad; másrészt ellenőrizd az egységet: $\text{K}\cdot(\text{J/K})/\text{m}^3=\text{J/m}^3=\text{N/m}^2=\text{Pa}$ — pontosan a nyomás egysége!</p>
  <p><b>Próba ideális gázon!</b> Az 57. lap Sackur–Tetrode-egyenletében a térfogat egyetlen tagban áll: $S=Nk\ln V+\text{állandó}(U,N)$. Deriváljuk $V$ szerint, és szorozzuk meg $T$-vel:</p>
  <div class="formula">$$P = T\left(\frac{\partial S}{\partial V}\right)_{U,N} = T\,\frac{Nk}{V} \quad\Longrightarrow\quad P V = N k T$$</div>
  <p>Az ideális gáz állapotegyenlete egyetlen sor deriválással kijött a mikroállapotok számából! A nyomás azért tolja a dugattyút, mert a tágulás több helycellát (nagyobb entrópiát) nyit meg a gáznak.</p>
  <span class="folio">86</span>
</section>

<section class="pg chap" data-name="3.4 · A termodinamikai azonosság">
  <p class="kicker">3.4, a termodinamikai azonosság</p>
  <h2>A termodinamikai azonosság levezetése</h2>
  <p class="dropcap">Most már ismerjük az $S(U,V)$ függvény mindkét parciális deriváltját rögzített $N$ mellett: $(\partial S/\partial U)_V=1/T$ és $(\partial S/\partial V)_U=P/T$. Írjuk fel az entrópia teljes megváltozását, ha $U$ és $V$ egyszerre változik kicsit ($dU$ és $dV$):</p>
  <div class="formula">$$dS = \left(\frac{\partial S}{\partial U}\right)_V dU + \left(\frac{\partial S}{\partial V}\right)_U dV = \frac{1}{T}\,dU + \frac{P}{T}\,dV$$</div>
  <p>Szorozzuk meg mindkét oldalt $T$-vel, és rendezzük át $dU$-ra! Így kapjuk a termodinamika egyik legtöbbet használt egyenletét, a <i>termodinamikai azonosságot</i>:</p>
  <div class="formula">$$dU = T\,dS - P\,dV$$</div>
  <p><b>Rendkívül fontos finomság:</b> ez az egyenlet tiszta matematikai következménye annak, hogy $S$ az $(U,V)$ állapot függvénye. Ezért <b>bármely</b> két egymáshoz közeli egyensúlyi állapot között igaz — teljesen mindegy, hogyan jutottál el az egyikből a másikba (akár súrlódással vagy szabad tágulással is)!</p>
  <p class="takeaway"><b>Azonnal visszaad mindent</b>Ha $dV=0$: $dU=T\,dS\Rightarrow \frac{1}{T}=(\frac{\partial S}{\partial U})_V$. Ha $dU=0$: $0=T\,dS-P\,dV\Rightarrow \frac{P}{T}=(\frac{\partial S}{\partial V})_U$.</p>
  <span class="folio">87</span>
</section>

<section class="pg chap" data-name="3.4 · Mikor Q = T dS, és mikor nem?">
  <p class="kicker">3.4, reverzibilis vs. irreverzibilis</p>
  <h2>Mikor igaz $Q = T\,dS$, és mikor nem?</h2>
  <p class="dropcap">Vesd össze az első főtételt ($dU=Q+W$) az előző lap termodinamikai azonosságával ($dU=T\,dS-P\,dV$). Kísértésbe eshetsz, hogy mindig $Q=T\,dS$-t és $W=-P\,dV$-t írj — de ez csapda!</p>
  <figure class="fig">${utAzon}<figcaption>A két végállapot azonos, ezért ΔU és ΔS mindkét úton megegyezik — de a Q és a W teljesen más!</figcaption></figure>
  <p><b>Kvázisztatikus, súrlódásmentes folyamatban</b> (nincs más munka, csak dugattyú) valóban $W=-P\,dV$. Ha ezt behelyettesíted az első főtételbe és összeveted a $dU=T\,dS-P\,dV$ azonossággal, akkor valóban kijön: <b>$Q = T\,dS$</b>.</p>
  <p><b>De nézd meg a szabad tágulást vákuumba</b> ($V_1\to V_2$, állandó $T$, ideális gáz)! Itt $Q=0$ és $W=0$, tehát $dU=0$. Mégis $T\,dS = +P\,dV \gt 0$ (mert az entrópia nő!), tehát $Q=0 \lt T\,dS$ és $W=0 \gt -P\,dV$. A $dU=T\,dS-P\,dV$ egyenlet ennek ellenére pontosan teljesül ($0 = P\,dV - P\,dV$)!</p>
  <p class="takeaway"><b>A szabály röviden</b>$dU=T\,dS-P\,dV$ mindig igaz két közeli egyensúly között; $Q=T\,dS$ csak reverzibilis, súrlódásmentes folyamatban.</p>
  <span class="folio">88</span>
</section>

<section class="pg chap" data-name="3.4 · Állandó nyomású hőkapacitás és gumiszalag">
  <p class="kicker">3.4, következmények</p>
  <h2>Hőkapacitás állandó nyomáson és a gumiszalag</h2>
  <p class="dropcap">A termodinamikai azonosságból ($dU=T\,dS-P\,dV$) két sor alatt megkapjuk az állandó nyomású hőkapacitást is. Osszuk el $dT$-vel rögzített $P$ mellett:</p>
  <div class="formula">$$C_P = \left(\frac{\partial U}{\partial T}\right)_P + P\left(\frac{\partial V}{\partial T}\right)_P = T\left(\frac{\partial S}{\partial T}\right)_P$$</div>
  <p>Ezért állandó nyomású mérésnél is ugyanúgy működik a kalorimetria: $\Delta S=\int (C_P/T)\,dT$ — ezt használtuk már a víz fűtésénél a 76–78. lapon is! Ideális gáznál $C_P=C_V+nR$, így állandó nyomáson $T_1\to T_2$ melegítéskor $nR\ln(T_2/T_1)$-nel nagyobb az entrópianövekedés, mint rögzített térfogaton — pontosan a közbeni tágulás miatt.</p>
  <p><b>Meglepő rokon: a gumiszalag.</b> Egy 1D-s gumiszalagban a $-P\,dV$ helyére $+F\,dL$ lép ($dU=T\,dS+F\,dL$), ahol $F$ a húzóerő, $L$ a hossz. Mivel a gumiláncok összegabalyodva több mikroállapotot (nagyobb entrópiát) adnak, mint kifeszítve, a húzóerő főként <i>entrópia-erő</i>: $F=-T(\partial S/\partial L)_U\propto T$. Ezért van az, hogy egy megfeszített gumiszalag melegítésre <b>összehúzódik</b> (ellentétben a fémekkel!), hirtelen megnyújtva pedig érezhetően felmelegszik.</p>
  <p class="takeaway"><b>Próbáld ki otthon!</b>Húzz ki gyorsan egy vastag befőttesgumit és érintsd az ajkadhoz: meleg lesz; engedd vissza: hűvös.</p>
  <span class="folio">89</span>
</section>

<section class="pg chap" data-name="3.4 · Lépésenként megoldott feladatok">
  <p class="kicker">3.4, kidolgozott feladatok</p>
  <h2>Nyomás és azonosság: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>1 mol ideális gáz 20 °C-on (293,15 K) lassan, izotermikusan háromszoros térfogatra tágul. Ellenőrizd $Q=T\Delta S$-t!</b><br>
      <i>1. lépés (hő az 1. fejezetből):</i> állandó $T$-n $\Delta U=0$, így $Q=-W=RT\ln(V_2/V_1)=8{,}314\cdot293{,}15\cdot\ln 3=2677{,}7\;\text{J}$.<br>
      <i>2. lépés (entrópia a 2. fejezetből):</i> $\Delta S=R\ln 3=8{,}314\cdot1{,}0986=9{,}13\;\text{J/K}$.<br>
      <i>3. lépés (összevetés):</i> $Q/T=2677{,}7/293{,}15=9{,}13\;\text{J/K}=\Delta S$ — a reverzibilis úton hajszálpontosan egyezik!</li>
    <li><b>1 mol levegő ($f=5$) melegítése $300\;\text{K}$-ről $600\;\text{K}$-re állandó $V$-n és állandó $P$-n.</b><br>
      <i>1. lépés (hőkapacitások):</i> $C_V=\tfrac52 R=20{,}79\;\text{J/K}$, $C_P=\tfrac72 R=29{,}10\;\text{J/K}$.<br>
      <i>2. lépés (állandó $V$):</i> $\Delta S_V=C_V\ln(600/300)=20{,}79\cdot\ln 2=14{,}41\;\text{J/K}$.<br>
      <i>3. lépés (állandó $P$):</i> $\Delta S_P=C_P\ln 2=29{,}10\cdot0{,}6931=20{,}17\;\text{J/K}$. A különbség $20{,}17-14{,}41=5{,}76\;\text{J/K}=R\ln 2$, mert állandó nyomáson a térfogat megduplázódott!</li>
  </ol>
  <p class="takeaway"><b>A kettős ellenőrzés szépsége</b>Az állandó $P$ út felbontható egy állandó $V$ melegítésre ($14{,}41$) meg egy $2\times$ izotermikus tágulásra ($5{,}76$).</p>
  <span class="folio">90</span>
</section>

<section class="pg chap" data-name="3.5 · Diffúziós egyensúly és kémiai potenciál">
  <p class="kicker">3.5, diffúziós egyensúly</p>
  <h2>A harmadik fal: kémiai potenciál</h2>
  <p class="dropcap">Most nyissuk ki az utolsó korlátot is: két rendszer energiát és <b>részecskéket</b> is cserélhet egymással ($U_A+U_B$ és $N_A+N_B$ állandó, $V$-k rögzítve). A szokásos maximumfeltételből ($T_A=T_B$ mellett) következik:</p>
  <div class="formula">$$\left(\frac{\partial S_A}{\partial N_A}\right)_{U,V}=\left(\frac{\partial S_B}{\partial N_B}\right)_{U,V} \quad\Longrightarrow\quad \mu \equiv -T\left(\frac{\partial S}{\partial N}\right)_{U,V}$$</div>
  <p>Ezt a $\mu$ mennyiséget hívjuk <i>kémiai potenciálnak</i>. Miért tettünk elé <b>mínuszjelet</b> (és miért szoroztuk meg $T$-vel)? Két okból.</p>
  <p>Először az irány miatt: ha két rendszer nincs egyensúlyban, a részecskék oda áramlanak, ahol egy új részecske <i>több</i> entrópiát hoz (ahol $\partial S/\partial N$ nagyobb). A mínuszjel miatt pontosan ott <i>kisebb</i> $\mu$! Így a részecskék mindig a <b>nagyobb $\mu$ felől a kisebb $\mu$ felé</b> áramlanak — akárcsak a hő a nagyobb $T$-ből a kisebbe, vagy a gáz a nagyobb $P$-ből a kisebbe.</p>
  <p>Másodszor az egység miatt: $T\cdot(\text{J/K})/\text{db}=\text{J}$ — a kémiai potenciál energiát mér (részecskénként joule-ban vagy eV-ban; a kémiában mólra, kJ/mol-ban adják meg).</p>
  <p class="takeaway"><b>Egyensúlyi szabály</b>Diffúziós egyensúlyban $\mu_A=\mu_B$. Vigyázz: gázoknál $\mu$ rendszerint negatív, a „nagyobb” ekkor a kevésbé negatívat jelenti (pl. $-0{,}26\;\text{eV}\gt-0{,}32\;\text{eV}$)!</p>
  <span class="folio">91</span>
</section>

<section class="pg chap" data-name="3.5 · Az általános termodinamikai azonosság">
  <p class="kicker">3.5, általános azonosság</p>
  <h2>Mit jelent $\mu$ az energiával?</h2>
  <p class="dropcap">Ha egyszerre változhat $U$, $V$ és $N$, írjuk fel az entrópia teljes megváltozását mindhárom változóban: $dS=\frac{1}{T}dU+\frac{P}{T}dV-\frac{\mu}{T}dN$. Átrendezve $dU$-ra kapjuk az <i>általános termodinamikai azonosságot</i>:</p>
  <div class="formula">$$dU = T\,dS - P\,dV + \mu\,dN \quad\Longrightarrow\quad \mu = \left(\frac{\partial U}{\partial N}\right)_{S,V}$$</div>
  <figure class="fig">${muEinst}<figcaption>A 40. lap 3 oszcillátorához teszünk egy negyediket: hogy a multiplicitás maradjon Ω = 10, egy energiaadagot el kell venni, tehát μ = −ε.</figcaption></figure>
  <p>Nézd meg a jobb oldali képletet: $\mu$ pontosan annyi energia, amennyivel a rendszer energiája változik, ha beteszel 1 új részecskét úgy, hogy a térfogat és az <b>entrópia</b> változatlan maradjon!</p>
  <p>Ez azonnal megmagyarázza, miért <b>negatív</b> szinte mindig $\mu$ egy gáznál vagy oszcillátornál. Ha beteszel egy új részecskét, több mikroállapot nyílik meg, nőne az entrópia. Hogy $S$ mégis állandó maradjon, <i>el kell venned</i> energiát a rendszerből ($\Delta U\lt0$), ahogy a fenti ábrán is $3\to 2$ adagra csökkentettük $q$-t.</p>
  <p>Ha több különböző anyag van jelen, mindegyiknek saját kémiai potenciálja van: $dU=T\,dS-P\,dV+\sum_i\mu_i\,dN_i$.</p>
  <span class="folio">92</span>
</section>

<section class="pg chap" data-name="3.5 · Az ideális gáz kémiai potenciálja">
  <p class="kicker">3.5, levezetés</p>
  <h2>Az ideális gáz kémiai potenciálja</h2>
  <p class="dropcap">Számoljuk ki $\mu$-t egyatomos ideális gázra az 57. lap Sackur–Tetrode-egyenletéből! Írjuk át úgy, hogy látszódjon, hol áll $N$: $S=Nk\bigl[\ln V+\tfrac32\ln(4\pi m U/(3h^2))-\tfrac52\ln N+\tfrac52\bigr]$. Deriváljuk $N$ szerint rögzített $U, V$ mellett (szorzatderiválás: a második tagból $-Nk\cdot\frac52\frac1N=-\frac52 k$ jön, amely pontosan kiejti a $+\frac52 k$-t!):</p>
  <div class="formula">$$\begin{aligned}\mu &= -T\left(\frac{\partial S}{\partial N}\right)_{U,V} = -kT\ln\left[\frac{V}{N}\left(\frac{4\pi m U}{3 N h^2}\right)^{3/2}\right]\\ &= -kT\ln\left[\frac{V}{N}\left(\frac{2\pi m k T}{h^2}\right)^{3/2}\right] = -kT\ln\frac{V/N}{v_Q}\end{aligned}$$</div>
  <figure class="fig">${muGaz}<figcaption>Hélium és argon kémiai potenciálja 20 °C-on. Tízszeres nyomásnövelés +0,058 eV-vel emeli μ-t (kevésbé negatív lesz).</figcaption></figure>
  <p>Az utolsó sorban beírtuk $U=\tfrac32 NkT$-t, és $v_Q=\bigl(\frac{h^2}{2\pi m k T}\bigr)^{3/2}$ a részecske <i>kvantumtérfogata</i>. Szobahőn és 1 bar-on $V/N=4{,}05\times10^{-26}\;\text{m}^3$, míg héliumra $v_Q=1{,}32\times10^{-31}\;\text{m}^3$ (háromszázezerszer kisebb!). A logaritmus $12{,}63$, így $\mu=-0{,}319\;\text{eV}$ ($-30{,}8\;\text{kJ/mol}$). Ha növeled a sűrűséget ($N/V$), $V/N$ csökken, $\mu$ nő — a sűrűbb gáz szívesebben ad le részecskéket.</p>
  <span class="folio">93</span>
</section>

<section class="pg chap" data-name="3.5 · Barometrikus formula a kémiai potenciálból">
  <p class="kicker">3.5, alkalmazás</p>
  <h2>A légkör ritkulása: barometrikus formula</h2>
  <p class="dropcap">Mi van, ha a részecskéknek külső helyzeti energiájuk is van — például egy izotermikus légkör molekuláinak $mgz$ gravitációs energiája $z$ magasságban? A 92. lap $\mu=(\partial U/\partial N)_{S,V}$ jelentése szerint egy új molekula elhelyezése $z$ magasságban pontosan $+mgz$-vel több energiába kerül:</p>
  <div class="formula">$$\mu(z) = -kT\ln\frac{1}{n(z)\,v_Q} + mgz = kT\ln\bigl(n(z)\,v_Q\bigr) + mgz$$</div>
  <figure class="fig">${barom}<figcaption>Nitrogén-légkör sűrűsége 20 °C-on: a felezési magasság 6,15 km, a skálamagasság kT/(mg) = 8,87 km.</figcaption></figure>
  <p>Diffúziós egyensúlyban a kémiai potenciál minden magasságban azonos: $\mu(z)=\mu(0)$. Írjuk fel az egyenlőséget, a $kT\ln v_Q$ tag mindkét oldalról kiesik:</p>
  <div class="formula">$$kT\ln n(z) + mgz = kT\ln n(0) \quad\Longrightarrow\quad n(z) = n(0)\,e^{-mgz/(kT)}$$</div>
  <p>Három sor alatt megkaptuk a <i>barometrikus formulát</i>! Nitrogénre ($M=28{,}01\;\text{g/mol}$) 20 °C-on a skálamagasság $H=RT/(Mg)=8{,}87\;\text{km}$, tehát $6{,}15\;\text{km}$-en feleződik a sűrűség, $10\;\text{km}$-en (repülőgép utazómagassága) már csak a $32{,}4\%$-a marad (a valódi légkörben a magassággal hűlő hőmérséklet ezt módosítja).</p>
  <span class="folio">94</span>
</section>

<section class="pg chap" data-name="3.5 · Lépésenként megoldott feladatok">
  <p class="kicker">3.5, kidolgozott feladatok</p>
  <h2>Kémiai potenciál: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Hélium kémiai potenciálja 20 °C-on, 1 bar-on, majd 10 bar-on.</b><br>
      <i>1. lépés (1 bar):</i> $V/N=kT/P=4{,}047\times10^{-26}\;\text{m}^3$, $v_Q=\bigl(\frac{h^2}{2\pi m k T}\bigr)^{3/2}=1{,}324\times10^{-31}\;\text{m}^3$. Hányadosuk $3{,}057\times10^5$, logaritmusa $12{,}63$.<br>
      <i>2. lépés (szorzás $-kT$-vel):</i> $kT=4{,}047\times10^{-21}\;\text{J}=0{,}02526\;\text{eV}$, így $\mu_1=-12{,}63\cdot0{,}02526=-0{,}319\;\text{eV}$ (mólra: $-30{,}8\;\text{kJ/mol}$).<br>
      <i>3. lépés (10 bar):</i> $V/N$ tizedére csökken, így $\Delta\mu=+kT\ln 10=+0{,}058\;\text{eV}$ ($+5{,}61\;\text{kJ/mol}$): $\mu_{10}=-0{,}261\;\text{eV}$ ($-25{,}2\;\text{kJ/mol}$).</li>
    <li><b>Milyen magasságban feleződik meg egy 20 °C-os izotermikus nitrogén-légkör sűrűsége?</b><br>
      <i>1. lépés (skálamagasság):</i> $H=\frac{RT}{Mg}=\frac{8{,}314\cdot293{,}15}{0{,}028014\cdot9{,}807}=8870\;\text{m}=8{,}87\;\text{km}$.<br>
      <i>2. lépés (felezés, $e^{-z/H}=1/2$):</i> $z=H\ln 2=8{,}87\cdot0{,}6931=6{,}15\;\text{km}$.</li>
  </ol>
  <p class="takeaway"><b>A nyomás hatása gyorsan</b>Állandó $T$-n ideális gáz kémiai potenciálja egyszerűen $\Delta\mu = kT\ln(P_2/P_1)$ — mólra $RT\ln(P_2/P_1)$.</p>
  <span class="folio">95</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Hőcserélők és elveszett munka">
  <p class="kicker">3. fejezet, mérnöki kitérő</p>
  <h2>Mennyi watt vész el az entrópiával?</h2>
  <p class="dropcap">A 2. fejezet végén kiszámoltuk, hány $\text{W/K}$ entrópia születik egy fojtószelepen, de ott még nem tudtuk forintosítani wattban. Most, hogy megvan a $T$ és a hőáramlás képlete, megvan a hiányzó szorzó is: a környezet $T_0$ hőmérséklete!</p>
  <figure class="fig">${hocser}<figcaption>10 kW hő átadása egy 50 °C-os közegnek (T₀ = 20 °C mellett): 100 K ugrásnál 2,14 kW munkalehetőség vész el, 20 K-nél csak 0,53 kW.</figcaption></figure>
  <p>A mérnöki termodinamika alapszabálya (Gouy–Stodola-tétel, amelyet a 4. fejezet hőerőgépeivel le is vezetünk) szerint minden $\dot S_{\text{term}}$ entrópiatermelés pontosan <b>$\dot W_{\text{veszt}}=T_0\,\dot S_{\text{term}}$</b> hasznosítható munkateljesítmény elvesztését jelenti:</p>
  <div class="formula">$$\dot S_{\text{term}} = \dot Q\left(\frac{1}{T_{\text{hideg}}}-\frac{1}{T_{\text{forró}}}\right),\qquad \dot W_{\text{veszt}} = T_0\,\dot S_{\text{term}}$$</div>
  <p>Ezért terveznek a mérnökök nagy felületű, <i>ellenáramú</i> hőcserélőket: minél kisebb a két folyadék közti $\Delta T$ ugrás, annál kisebb $\dot S_{\text{term}}$ — viszont nagyobb és drágább hőcserélő kell hozzá. A jó tervezés ennek a kettőnek a kompromisszuma.</p>
  <p class="takeaway"><b>A nagy ΔT láthatatlan ára</b>Az energia ugyan megmarad a hőcserélőben (10 kW be, 10 kW ki), de a munkavégző képesség egy része visszafordíthatatlanul elveszik.</p>
  <span class="folio">96</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Kidolgozott feladatok">
  <p class="kicker">3. fejezet, mérnöki feladatok</p>
  <h2>Hőcserélő és fojtószelep wattban</h2>
  <ol class="steps">
    <li><b>$\dot Q=10\;\text{kW}$ hőt adunk át egy 50 °C-os (323,15 K) vízáramnak 20 °C-os ($T_0=293{,}15\;\text{K}$) környezetben. Vesd össze a 150 °C-os és a 70 °C-os hőforrást!</b><br>
      <i>1. eset (150 °C = 423,15 K):</i> $\dot S_{\text{term}}=10\,000\cdot\bigl(\frac{1}{323{,}15}-\frac{1}{423{,}15}\bigr)=7{,}31\;\text{W/K}$. Elveszett munkateljesítmény: $\dot W_{\text{veszt}}=293{,}15\cdot7{,}31=2144\;\text{W}=2{,}14\;\text{kW}.$<br>
      <i>2. eset (70 °C = 343,15 K):</i> $\dot S_{\text{term}}=10\,000\cdot\bigl(\frac{1}{323{,}15}-\frac{1}{343{,}15}\bigr)=1{,}80\;\text{W/K}$. Elveszett munka: $293{,}15\cdot1{,}80=529\;\text{W}=0{,}53\;\text{kW}$ — negyedannyi veszteség!</li>
    <li><b>Vissza a 64. lap fojtószelepéhez: $\dot n=10\;\text{mol/s}$ gáz, 5 bar → 1 bar, $T_0=293{,}15\;\text{K}$.</b><br>
      <i>1. lépés (a 64. lapról):</i> $\dot S_{\text{term}}=10\cdot R\ln 5=133{,}8\;\text{W/K}$.<br>
      <i>2. lépés (wattba átszámolva):</i> $\dot W_{\text{veszt}}=293{,}15\cdot133{,}8=39\,200\;\text{W}=39{,}2\;\text{kW}$! Egy ekkora szelep folyamatosan egy kisautó motorjának megfelelő munkalehetőséget pazarol el.</li>
  </ol>
  <p class="takeaway"><b>Mikor éri meg a turbina?</b>Az ilyen $T_0\dot S$ becslés perceken belül megmutatja, mekkora teljesítmény nyerhető vissza egy nyomáscsökkentőből.</p>
  <span class="folio">97</span>
</section>

<section class="pg chap" data-name="3.6 · A három kölcsönhatás egy lapon">
  <p class="kicker">3.6, az egységes kép</p>
  <h2>A klasszikus termodinamika alapja</h2>
  <p class="dropcap">Ezzel befejeztük a hőfizika alapelveinek felépítését. Egyetlen központi elvből — az elszigetelt rendszer entrópiája a maximumára törekszik — levezettük mindhárom egyensúlyi törvényt.</p>
  <table class="mtab">
    <tr><th>Kölcsönhatás</th><th>Csere → egyensúly</th><th>Definíció</th></tr>
    <tr><td>termikus</td><td>energia ($U$) → $T$</td><td>$\frac{1}{T}=\left(\frac{\partial S}{\partial U}\right)_{V,N}$</td></tr>
    <tr><td>mechanikai</td><td>térfogat ($V$) → $P$</td><td>$\frac{P}{T}=\left(\frac{\partial S}{\partial V}\right)_{U,N}$</td></tr>
    <tr><td>diffúziós</td><td>részecske ($N$) → $\mu$</td><td>$\frac{\mu}{T}=-\left(\frac{\partial S}{\partial N}\right)_{U,V}$</td></tr>
  </table>
  <div class="formula">$$dU = T\,dS - P\,dV + \mu\,dN$$</div>
  <p>Ez a négy sor a <b>klasszikus termodinamika</b> magja: bármilyen nagy rendszerre érvényes, függetlenül attól, hogy gázról, mágnesről, gumiszalagról vagy kémiai oldatról van szó. Amikor viszont a mikroszkopikus modellből (Einstein-kocka, paramágnes, Sackur–Tetrode) magát az $S(U,V,N)$ képletet vezetjük le, az a <b>statisztikus mechanika</b>.</p>
  <p class="takeaway"><b>Ami ezután jön</b>A 4–5. fejezetben a fenti törvényekkel hőerőgépeket, hűtőgépeket és fázisátalakulásokat számolunk.</p>
  <span class="folio">98</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · A három fal sorban">
  <p class="kicker">3. fejezet, összekötő feladat</p>
  <h2>Három fal kinyitása egymás után</h2>
  <p class="dropcap">Két szigetelt kamrában 1-1 mol hélium van. Kezdetben $A$: $V_A=10\;\text{l}, T_A=400\;\text{K}$; $B$: $V_B=30\;\text{l}, T_B=200\;\text{K}$. Nyissuk ki sorban a 69. lap három falát, és kövessük végig az állapotot és $\Delta S$-t!</p>
  <ol class="steps">
    <li><b>1. fal (csak hővezető, $V_A, V_B$ rögzített):</b> egyatomos gáznál $U=\frac32 RT$; mivel $n_A=n_B=1\;\text{mol}$, a közös hőmérséklet $T=\frac{400+200}{2}=300\;\text{K}$. A nyomások még nem egyenlők: $P_A=\frac{RT}{0{,}01}=2{,}49\;\text{bar}$, $P_B=\frac{RT}{0{,}03}=0{,}83\;\text{bar}$. Entrópianövekedés: $\Delta S_1=\frac32 R\ln\frac{300}{400}+\frac32 R\ln\frac{300}{200}=+1{,}47\;\text{J/K}$.</li>
    <li><b>2. fal (a fal elmozdulhat, hővezető):</b> $T=300\;\text{K}$ marad ($U_{\text{össz}}$ állandó!), a dugattyú $P_A=P_B$-ig tolódik: $V_A=V_B=20\;\text{l}$, $P=1{,}25\;\text{bar}$. Térfogati entrópianövekedés: $\Delta S_2=R\ln\frac{20}{10}+R\ln\frac{20}{30}=+2{,}39\;\text{J/K}$.</li>
    <li><b>3. fal (lyukak nyílnak a falon):</b> mindkét oldalon azonos a gáz (He), a $T=300\;\text{K}$ és a sűrűség ($1\;\text{mol}/20\;\text{l}$), tehát $\mu_A=\mu_B$ már teljesül! Nem születik új entrópia ($\Delta S_3=0$). Összesen $\Delta S=1{,}47+2{,}39=3{,}86\;\text{J/K}$.</li>
  </ol>
  <span class="folio">99</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 3. fejezet">
  <p class="kicker">3. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Hőmérséklet.</b> $1/T=(\partial S/\partial U)_{N,V}$. A hő mindig a kisebb $1/T$-től a nagyobb felé folyik.</li>
    <li><b>Kalorimetria és 3. főtétel.</b> $\Delta S=\int (C/T)\,dT$, fázisváltáskor $mL/T$; tiszta kristálynál $S(0)=0$.</li>
    <li><b>Paramágnes.</b> $M=N\mu\tanh(\mu B/kT)$, Schottky-púp hőkapacitás, és felső energiakorlát miatt $T\lt0$ is létezhet.</li>
    <li><b>Nyomás és azonosság.</b> $P=T(\partial S/\partial V)_{U,N}$; $dU=T\,dS-P\,dV$ mindig igaz, $Q=T\,dS$ csak reverzibilis úton.</li>
    <li><b>Kémiai potenciál.</b> $\mu=-T(\partial S/\partial N)_{U,V}=(\partial U/\partial N)_{S,V}$; részecskék a nagyobb $\mu$-ből a kisebb felé áramlanak.</li>
    <li><b>Elveszett munka.</b> Minden $\dot S_{\text{term}}$ entrópiatermelés $T_0\,\dot S_{\text{term}}$ hasznosítható teljesítményt éget el.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Miért nem tud egy ideális gáz negatív abszolút hőmérsékletet felvenni, szemben a paramágnessel?</li>
      <li>Miért melegszik fel a megnyújtott gumiszalag a 89. lap alapján, ha hirtelen (adiabatikusan) kihúzod?</li>
      <li>A 99. lap 3. lépésében mi változna, ha a bal oldalon hélium, a jobb oldalon neon lett volna?</li>
    </ol>
  </div>
  <span class="folio">100</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (3. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra $N$ elemi mágnes (fel: arany, le: kék) egy $B$ mágneses térben. Jobbra a paramágnes $S(U)$ görbéje látható, rajta a jelenlegi állapot és a mozgó <i>érintő</i> — ennek a meredeksége maga az $1/T$!</p>
  <ol class="steps">
    <li><b>Kövesd az érintőt.</b> Válaszd a <i>Hideg</i>, majd a <i>Közepes</i> gombot, és húzd lassan jobbra az energia csúszkát. Az érintő egyre laposabb lesz: $1/T$ csökken, $T$ nő.</li>
    <li><b>Lépj át a végtelenen!</b> Kattints a <i>Végtelen T</i> gombra (fele-fele fel/le): az érintő vízszintes ($1/T=0$). Most húzd kicsit tovább jobbra (vagy nyomd meg a <i>Negatív T</i> gombot): az érintő lefelé billen, a kijelzőn megjelenik a negatív abszolút hőmérséklet!</li>
    <li><b>Schottky-púp és Curie.</b> Kapcsold be a <i>C(T) és M(T)</i> nézetet, és mozgasd a mágneses tér ($B$) csúszkát. Nézd meg, hogyan tolódik el a hőkapacitás csúcsa és a mágnesezettség telítődése.</li>
    <li><b>Mágneses hűtés.</b> Jegyezd meg $T$-t erős mezőnél ($B=4\;\text{T}$), majd csökkentsd $B$-t állandó fel-arány (állandó $S$) mellett $1\;\text{T}$-ra: $T$ pontosan a negyedére esik!</li>
  </ol>
  <p class="takeaway"><b>A szemmel látható derivált</b>Az érintő dőlése szó szerint a $1/T$: meredeken felfelé hideg, vízszintesen $\pm\infty$, lefelé negatív hőmérséklet.</p>
  <span class="folio">101</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A paramágnes">
  <div class="demo-head"><h3>A paramágnes</h3><span>érintő, Schottky-púp, negatív T</span></div>
  <div class="demo" data-demo="schroeder-c">
    <div class="dcv"><canvas aria-label="Elemi mágnesek rácsa és a paramágnes entrópia-, hőkapacitás- és mágnesezettség-görbéje"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Állapotok és nézet">
        <button class="chip" type="button" data-preset="hideg">Hideg (T &gt; 0)</button>
        <button class="chip on" type="button" data-preset="kozep">Közepes</button>
        <button class="chip" type="button" data-preset="vegt">Végtelen T</button>
        <button class="chip" type="button" data-preset="neg">Negatív T</button>
        <button class="chip" type="button" data-nezet aria-pressed="false">C(T) és M(T)</button>
      </div>
      <div class="rowc"><label for="s3-u">energia</label><input id="s3-u" type="range" min="-0.96" max="0.96" step="0.02" value="-0.5" data-k="e"><span class="val" data-v="e">−0,50</span></div>
      <div class="rowc"><label for="s3-b">mező B</label><input id="s3-b" type="range" min="0.5" max="4" step="0.1" value="2" data-k="B"><span class="val" data-v="B">2,0 T</span></div>
      <div class="rowc"><label for="s3-n">dipólusok</label><input id="s3-n" type="range" min="16" max="100" step="4" value="64" data-k="N"><span class="val" data-v="N">64</span></div>
    </div>
    <div class="readout"><span>fel: <b data-up></b></span><span>T: <b data-t></b></span><span>M/Mₘₐₓ: <b data-m></b></span><span>C/Nk: <b data-c></b></span></div>
  </div>
  <p class="demo-note">μB/k = 1 K·T⁻¹ skálán (1 T ≈ 1 K). Húzd az energiát 0 fölé a negatív hőmérséklethez.</p>
  <span class="folio">102</span>
</section>
`,3);
}
