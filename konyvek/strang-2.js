'use strict';
/* II. kötet (Strang), 2. fejezet: A sajátvektorok (mély, tanító változat, 28 lap: 31–58. lap).
   Az ábrák a képletekből számolódnak; a számszámítások ellenőrzése: teszt/szamok/strang.py. */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`;
const ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const nyil=(x1,y1,x2,y2,sz='#8c1d1d',w=2)=>{
 const ang=Math.atan2(y2-y1,x2-x1),h=6.5;
 const p1x=x2-h*Math.cos(ang-.42),p1y=y2-h*Math.sin(ang-.42);
 const p2x=x2-h*Math.cos(ang+.42),p2y=y2-h*Math.sin(ang+.42);
 return`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" style="fill:none;stroke:${sz};stroke-width:${w}"/><path d="M${p1x.toFixed(1)} ${p1y.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}L${p2x.toFixed(1)} ${p2y.toFixed(1)}" style="fill:none;stroke:${sz};stroke-width:${Math.max(1.5,w-.2)}"/>`;
};
const racs=(x0,y0,s,nx,ny)=>{
 let d='';
 for(let i=0;i<=nx;i++)d+=`M${x0+i*s} ${y0}V${y0+ny*s}`;
 for(let j=0;j<=ny;j++)d+=`M${x0} ${y0+j*s}H${x0+nx*s}`;
 return`<path class="fgl" d="${d}"/>`;
};

/* 31. lap: nyitó – a [[2,1],[1,2]] mátrix elfordítja az egységnégyzetet, de két irány megmarad */
const nyito=(()=>{
 const s=24;
 return svg('Balra a 2 1, 1 2 mátrix elfordítja az egységnégyzet oldalait, jobbra két irány megmarad: (1, 1) háromszorosára nyúlik, (1, −1) változatlan',
  `${doboz(14,204)}${doboz(248,218)}${cim(26,'A MÁTRIX ELFORDÍTJA')}${cim(260,'DE KÉT IRÁNY MARAD')}`+
  `${racs(56,42,s,4,3)}<path class="fax faxa" d="M36 114H194M56 132V34"/>`+
  `<rect class="ford" x="56" y="${114-s}" width="${s}" height="${s}"/>`+
  `<polygon class="fimg" points="56,114 ${56+2*s},${114-s} ${56+3*s},${114-3*s} ${56+s},${114-2*s}"/>`+
  `${nyil(56,114,56+2*s,114-s,'#8c1d1d',2)}${nyil(56,114,56+s,114-2*s,'#a87420',2)}`+
  `${fl(56+2*s+5,114-s+4,'(2,1)')}${fl(56+s+5,114-2*s-4,'(1,2)')}`+
  /* jobb: két sajátirány */
  `<path class="fax faxa" d="M262 106H454M316 136V34"/>`+
  `<path d="M286 136L386 36" style="fill:none;stroke:#a87420;stroke-width:1.4;stroke-dasharray:5 3"/>`+
  `<path d="M286 76L346 136" style="fill:none;stroke:#3a2c1c;stroke-width:1.2;stroke-dasharray:3 3;opacity:.75"/>`+
  `${nyil(316,106,364,58,'#8c1d1d',2.2)}${nyil(316,106,332,90,'#a87420',2)}`+
  `${nyil(316,106,334,124,'#3a2c1c',2)}`+
  `${fl(368,56,'3·(1, 1)')}${fl(340,128,'1·(1, −1)')}`)})();

/* 32. lap: Av = λv négyféle λ érték esetén */
const elojelLam=(()=>{
 const s=22;
 return svg('Balra pozitív λ nyújt vagy zsugorít ugyanabban az irányban, jobbra negatív λ megfordítja a vektort, λ = 0 pedig eltünteti',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'λ > 0: NYÚJT VAGY ZSUGORÍT')}${cim(258,'λ < 0 FORDÍT · λ = 0 ELTÜNTET')}`+
  /* bal: egy egyenesen v, 3v és 0,5v */
  `${nyil(52,58,102,58,'#3a2c1c',2)}${fl(110,62,'v')}`+
  `${nyil(52,88,202,88,'#8c1d1d',2.2)}${fl(152,80,'λ = 3 (3v)')}`+
  `${nyil(52,118,77,118,'#a87420',2.2)}${fl(86,122,'λ = 0,5 (fele)')}`+
  /* jobb: v jobbra, -2v balra, 0v pont */
  `${nyil(352,62,394,62,'#3a2c1c',2)}${fl(402,66,'v')}`+
  `${nyil(352,88,268,88,'#8c1d1d',2.2)}${fl(268,80,'λ = −2 (fordít)')}`+
  `<circle cx="352" cy="114" r="4" fill="#a87420"/>${fl(364,118,'λ = 0 (origó)')}`)})();

/* 33. lap: különleges mátrixok ránézésre – vetítés és tükrözés sajátirányai */
const kulonleg=(()=>{
 return svg('Balra a vetítésnél a vonal menti vektor marad (λ = 1), a merőleges eltűnik (λ = 0); jobbra a tükrözésnél a tengely marad (λ = 1), a merőleges megfordul (λ = −1)',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'VETÍTÉS: λ = 1 ÉS λ = 0')}${cim(258,'TÜKRÖZÉS: λ = 1 ÉS λ = −1')}`+
  /* bal: vetítés y=x egyenesre */
  `<path class="fax faxa" d="M36 96H214M114 134V36"/>`+
  `<path d="M74 136L164 46" style="stroke:#a87420;stroke-width:1.6;stroke-dasharray:4 3"/>`+
  `${nyil(114,96,148,62,'#8c1d1d',2.2)}${nyil(114,96,84,66,'#3a2c1c',1.8)}`+
  `<circle cx="114" cy="96" r="3.4" fill="#3a2c1c"/>`+
  `${fl(152,62,'λ = 1')}${fl(42,84,'λ = 0 → 0')}`+
  /* jobb: tükrözés y=x egyenesre */
  `<path class="fax faxa" d="M268 96H452M352 134V36"/>`+
  `<path d="M312 136L402 46" style="stroke:#a87420;stroke-width:1.6;stroke-dasharray:4 3"/>`+
  `${nyil(352,96,386,62,'#8c1d1d',2.2)}`+
  `${nyil(352,96,322,66,'#3a2c1c',1.8)}${nyil(352,96,382,126,'#a87420',2)}`+
  `${fl(390,62,'λ = 1')}${fl(388,126,'λ = −1')}`)})();

/* 35. lap: karakterisztikus parabola f(λ) = λ² − 7λ + 10 nullahelyei: 2 és 5 */
const parabola=(()=>{
 const X=l=>68+l/6.5*366,Y=v=>96-v/11*58;
 const g=sor(0,6.2,80,l=>[l,l*l-7*l+10]);
 return svg('Az f(λ) = λ² − 7λ + 10 karakterisztikus parabola nullahelyei λ = 2 és λ = 5',
  `${doboz(14,452)}${cim(26,'KARAKTERISZTIKUS PARABOLA: det(A − λI) = λ² − 7λ + 10 = 0')}`+
  `<path class="fax faxa" d="M50 96H454M68 134V34"/>`+
  `${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `<circle cx="${X(2).toFixed(1)}" cy="96" r="4" fill="#8c1d1d"/>`+
  `<circle cx="${X(5).toFixed(1)}" cy="96" r="4" fill="#8c1d1d"/>`+
  `${fl(X(2),116,'λ = 2','middle')}${fl(X(5),116,'λ = 5','middle')}`+
  `${fl(X(3.5),128,'összeg = 7 (nyom) · szorzat = 10 (det)','middle')}`+
  `${ft(62,40,'f(λ)','end')}${ft(450,88,'λ','end')}`)})();

/* 38. lap: három eset (két valós, kétszeres nyírás, komplex forgatás) */
const haromEset=(()=>{
 return svg('Három eset: két valós sajátirány, kétszeres gyök egyetlen iránnyal (nyírás), illetve komplex gyök valós irány nélkül (forgatás)',
  `${doboz(10,148)}${doboz(166,148)}${doboz(322,148)}${cim(22,'KÉT VALÓS')}${cim(178,'KÉTSZERES (NYÍRÁS)')}${cim(334,'KOMPLEX (FORGÁS)')}`+
  /* 1: két valós */
  `<path class="fax" d="M24 88H146M84 128V38"/>`+
  `<path d="M44 128L124 48" style="stroke:#8c1d1d;stroke-width:1.6;stroke-dasharray:4 3"/>`+
  `<path d="M52 56L116 120" style="stroke:#a87420;stroke-width:1.4;stroke-dasharray:3 3"/>`+
  `${ft(84,138,'λ = 3 és 1 (2 irány)','middle')}`+
  /* 2: kétszeres nyírás */
  `<path class="fax" d="M178 102H302M210 128V38"/>`+
  `<path d="M180 102H300" style="stroke:#8c1d1d;stroke-width:2;stroke-dasharray:5 3"/>`+
  `<polygon class="fimg" points="210,102 234,102 258,78 234,78"/>`+
  `${ft(240,138,'λ = 1, 1 (csak 1 irány!)','middle')}`+
  /* 3: komplex forgatás */
  `<path class="fax" d="M336 90H456M396 128V38"/>`+
  `<circle cx="396" cy="90" r="28" style="fill:none;stroke:#a87420;stroke-width:1.4;stroke-dasharray:3 2"/>`+
  `${nyil(396,90,424,90,'#3a2c1c',1.8)}${nyil(396,90,396,62,'#8c1d1d',2)}`+
  `<path d="M416 90A20 20 0 0 0 396 70" style="fill:none;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `${ft(396,138,'λ = ±i (0 valós irány)','middle')}`)})();

/* 39. lap: szimmetrikus mátrix merőleges sajátvektorai (spektráltétel) */
const spektral=(()=>{
 const cx=102,cy=90;
 return svg('Balra egy általános mátrix ferde sajátvektorai, jobbra egy szimmetrikus mátrix mindig merőleges sajátvektorai (90 fokos sarok)',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'ÁLTALÁNOS MÁTRIX: FERDE')}${cim(256,'SZIMMETRIKUS (Aᵀ = A): 90°!')}`+
  /* bal: C = [[3,1],[2,4]] v1=(1,2), v2=(1,-1) */
  `<path class="fax faxa" d="M34 ${cy}H214M${cx} 134V36"/>`+
  `${nyil(cx,cy,cx+24,cy-48,'#8c1d1d',2.2)}${nyil(cx,cy,cx+36,cy+36,'#a87420',2.2)}`+
  `${fl(cx+28,cy-40,'v₁ = (1, 2)')}${fl(cx+40,cy+36,'v₂ = (1, −1)')}${ft(62,126,'v₁·v₂ = −1 ≠ 0','middle')}`+
  /* jobb: S = [[5,2],[2,2]] v1=(2,1), v2=(-1,2) merőleges */
  `<path class="fax faxa" d="M262 ${cy}H452M352 134V36"/>`+
  `${nyil(352,cy,352+52,cy-26,'#8c1d1d',2.2)}${nyil(352,cy,352-26,cy-52,'#a87420',2.2)}`+
  `<path d="M362 85L357 75L347 80" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/>`+
  `${fl(406,cy-22,'(2, 1)')}${fl(320,cy-48,'(−1, 2)','end')}${ft(356,126,'v₁·v₂ = 0 (mindig merőleges!)','middle')}`)})();

/* 40. lap: pozitív definit energia-tál (ellipszis kontúrok) vs határozatlan nyereg (hiperbolák) */
const energTal=(()=>{
 const ell=(cx,cy,rx,ry,ang)=>{
  const pts=sor(0,2*PI,60,t=>{const x=rx*Math.cos(t),y=ry*Math.sin(t);return[cx+x*Math.cos(ang)-y*Math.sin(ang),cy+x*Math.sin(ang)+y*Math.cos(ang)]});
  return ut(pts,q=>q[0],q=>q[1])+'Z';
 };
 return svg('Balra pozitív definit mátrix zárt ellipszis-szintvonalai (völgy, minimum az origóban), jobbra határozatlan mátrix hiperbola-szintvonalai (nyereg)',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'POZITÍV DEFINIT: λ₁, λ₂ > 0')}${cim(258,'NYEREG: λ₁ > 0, λ₂ < 0')}`+
  /* bal: ellipszisek */
  `<path class="fax" d="M34 86H214M124 134V36"/>`+
  `${vonal(ell(124,86,52,28,-PI/4),V,1.7)}${vonal(ell(124,86,34,18,-PI/4),A,1.7)}${vonal(ell(124,86,17,9,-PI/4),K,1.4)}`+
  `<circle cx="124" cy="86" r="3" fill="#8c1d1d"/>`+
  `${ft(124,138,'xᵀAx > 0 mindenhol (minimum)','middle')}`+
  /* jobb: nyereg szintvonalak */
  `<path class="fax" d="M266 86H446M356 134V36"/>`+
  `<path d="M312 42L400 130M312 130L400 42" style="stroke:#3a2c1c;stroke-width:1.1;stroke-dasharray:3 3;opacity:.6"/>`+
  `<path d="M326 42Q356 74 386 42M326 130Q356 98 386 130" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `<path d="M308 56Q340 86 308 116M404 56Q372 86 404 116" style="fill:none;stroke:#a87420;stroke-width:1.8"/>`+
  `${fl(356,52,'+','middle')}${fl(356,126,'+','middle')}${fl(296,89,'−','middle')}${fl(416,89,'−','middle')}`+
  `${ft(356,138,'egyik irányban nő, másikban esik','middle')}`)})();

/* 42. lap: diagonalizálás A = S Λ S^-1 háromlépéses útja */
const diagUt=(()=>{
 return svg('A mátrixszorzás a sajátbázisba váltva (S⁻¹) egyszerű átlós skálázás (Λ), majd visszaváltás (S)',
  `${doboz(14,452)}${cim(26,'DIAGONALIZÁLÁS: A = S · Λ · S⁻¹  (A SAJÁTBÁZISBAN CSUPÁN SKÁLÁZÁS)')}`+
  `<rect x="30" y="46" width="84" height="44" rx="5" style="fill:#a87420;fill-opacity:.14;stroke:#3a2c1c;stroke-width:1.3"/>`+
  `<rect x="198" y="46" width="84" height="44" rx="5" style="fill:#8c1d1d;fill-opacity:.16;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `<rect x="366" y="46" width="84" height="44" rx="5" style="fill:#a87420;fill-opacity:.14;stroke:#3a2c1c;stroke-width:1.3"/>`+
  `${fl(72,66,'x','middle')}${ft(72,82,'eredeti bázis','middle')}`+
  `${fl(240,66,'c = S⁻¹x','middle')}${ft(240,82,'saját-súlyok','middle')}`+
  `${fl(408,66,'Λ c','middle')}${ft(408,82,'λ₁c₁, λ₂c₂','middle')}`+
  `${nyil(120,68,190,68,'#a87420',2)}${fl(155,60,'1. S⁻¹','middle')}`+
  `${nyil(288,68,358,68,'#8c1d1d',2)}${fl(323,60,'2. Λ','middle')}`+
  `<path d="M408 96Q240 130 72 96" style="fill:none;stroke:#3a2c1c;stroke-width:1.8;stroke-dasharray:4 3"/>`+
  `${fl(240,128,'3. vissza S-sel → A x = S Λ S⁻¹ x   (k lépés: S Λᵏ S⁻¹)','middle')}`)})();

/* 43. lap: hatványok – (1,0) -> (2,1) -> (5,4) -> (14,13) a domináns (1,1) felé */
const hatvany=(()=>{
 const X=u=>48+u/16*156,Y=v=>124-v/16*86;
 const pts=[[1,0],[2,1],[5,4],[14,13]];
 return svg('Balra a (2,1; 1,2) mátrix ismételt alkalmazása a (1,0) vektorra: a pontok rohamosan rásimulnak az (1,1) sajátirányra; jobbra a lépések táblázata',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'A LÉPÉSEK ÚTJA → (1, 1)')}${cim(256,'A KÉT KOMPONENS ARÁNYA')}`+
  `<path class="fax faxa" d="M36 124H214M48 134V36"/>`+
  `<path d="M48 124L204 38" style="stroke:#a87420;stroke-width:1.5;stroke-dasharray:5 3"/>`+
  `${vonal(ut(pts,q=>X(q[0]),q=>Y(q[1])),V,1.7)}`+
  `${pts.map((q,i)=>`<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`).join('')}`+
  `${fl(X(14)-8,Y(13)-4,'(14, 13)','end')}${fl(X(5)+6,Y(4)+4,'(5, 4)')}${ft(166,116,'v₀=(1,0)')}`+
  /* jobb: számértékek */
  `${fl(262,52,'k = 0:  (1; 0)')}`+
  `${fl(262,70,'k = 1:  (2; 1)        arány: 2,00')}`+
  `${fl(262,88,'k = 2:  (5; 4)        arány: 1,25')}`+
  `${fl(262,106,'k = 3:  (14; 13)     arány: 1,077')}`+
  `${fl(262,124,'k = 8:  (3281; 3280) → 1,0003')}`)})();

/* 44. lap: ODE u'(t) = Au lecsengése (-2,1; 1,-2), λ = -1 és -3 */
const odeAbra=(()=>{
 const X=t=>62+t/3*376,Y=u=>126-u/4.2*88;
 const u1=sor(0,3,60,t=>[t,2*Math.exp(-t)+2*Math.exp(-3*t)]);
 const u2=sor(0,3,60,t=>[t,2*Math.exp(-t)-2*Math.exp(-3*t)]);
 const koz=sor(0,3,60,t=>[t,2*Math.exp(-t)]);
 return svg('A du/dt = (−2 1; 1 −2) u rendszer megoldása u(0) = (4, 0) kezdőállapotból: a gyorsabb e^(−3t) módus hamar eltűnik, a két komponens rásimul a lassabb 2e^(−t) görbére',
  `${doboz(14,452)}${cim(26,'CSATOLT DIFFERENCIÁLEGYENLET: u₁(t) ÉS u₂(t) ÖSSZESIMUL')}`+
  `<path class="fax faxa" d="M62 126H448M62 134V34"/>`+
  `${vonal(ut(koz,q=>X(q[0]),q=>Y(q[1])),K,1.4,'stroke-dasharray:4 3')}`+
  `${vonal(ut(u1,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(u2,q=>X(q[0]),q=>Y(q[1])),A,2.2)}`+
  `${fl(108,54,'u₁(t) = 2e⁻ᵗ + 2e⁻³ᵗ')}${fl(258,96,'u₂(t) = 2e⁻ᵗ − 2e⁻³ᵗ')}${fl(258,72,'lassú módus: 2e⁻ᵗ (λ = −1)')}`+
  `${ft(56,Y(4)+3,'4','end')}${ft(56,Y(2)+3,'2','end')}${ft(56,129,'0','end')}${ft(446,138,'t','end')}`)})();

/* 45. lap: mérnöki kitérő – két rugóval csatolt tömeg két sajátmódusa */
const rugok=(()=>{
 const rugo=(x1,x2,y)=>{
  const n=6,dx=(x2-x1)/(n+1);
  let d=`M${x1} ${y}L${(x1+dx*.5).toFixed(1)} ${y}`;
  for(let i=0;i<n;i++)d+=`L${(x1+(i+1)*dx).toFixed(1)} ${y+(i%2?-5:5)}`;
  return`<path d="${d}L${x2} ${y}" style="fill:none;stroke:#3a2c1c;stroke-width:1.4"/>`;
 };
 return svg('Két rugóval csatolt tömeg két sajátmódusa: felül együtt lengenek (v1 = (1,1), lassabb), alul ellentétesen lengenek (v2 = (1,−1), √3-szor gyorsabb)',
  `${doboz(14,452)}${cim(26,'KÉT CSATOLT TÖMEG KÉT SAJÁTMÓDUSA (K = k [2 −1 ; −1 2])')}`+
  /* módus 1: y = 62 */
  `<rect x="34" y="42" width="6" height="36" fill="#3a2c1c"/><rect x="278" y="42" width="6" height="36" fill="#3a2c1c"/>`+
  `${rugo(40,104,60)}${rugo(132,190,60)}${rugo(218,278,60)}`+
  `<rect x="104" y="48" width="28" height="24" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.5"/>`+
  `<rect x="190" y="48" width="28" height="24" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.5"/>`+
  `${nyil(108,42,130,42,'#8c1d1d',1.8)}${nyil(194,42,216,42,'#8c1d1d',1.8)}`+
  `${fl(300,56,'1. módus: v₁ = (1, 1)')}${ft(300,71,'együtt leng · ω₁ = √(k/m)')}`+
  /* módus 2: y = 112 */
  `<rect x="34" y="92" width="6" height="36" fill="#3a2c1c"/><rect x="278" y="92" width="6" height="36" fill="#3a2c1c"/>`+
  `${rugo(40,104,110)}${rugo(132,190,110)}${rugo(218,278,110)}`+
  `<rect x="104" y="98" width="28" height="24" rx="3" style="fill:#a87420;fill-opacity:.22;stroke:#a87420;stroke-width:1.5"/>`+
  `<rect x="190" y="98" width="28" height="24" rx="3" style="fill:#a87420;fill-opacity:.22;stroke:#a87420;stroke-width:1.5"/>`+
  `${nyil(108,92,130,92,'#a87420',1.8)}${nyil(216,92,194,92,'#a87420',1.8)}`+
  `${fl(300,106,'2. módus: v₂ = (1, −1)')}${ft(300,121,'ellenfázis · ω₂ = √(3k/m)')}`)})();

/* 47. lap: Fibonacci-arányok konvergenciája az aranymetszéshez φ = 1,618... */
const fibAbra=(()=>{
 const f=[1,1,2,3,5,8,13,21,34,55];
 const ar=f.slice(1).map((v,i)=>[i+1,v/f[i]]);
 const X=k=>58+(k-1)/8*376,Y=r=>126-(r-0.9)/1.2*88;
 const phi=(1+Math.sqrt(5))/2;
 return svg('A Fibonacci-számok hányadosai felváltva alulról és felülről közelítik az aranymetszést (1,618), mert a második sajátérték negatív (−0,618)',
  `${doboz(14,452)}${cim(26,'FIBONACCI-ARÁNYOK Fₖ₊₁ / Fₖ → φ = 1,61803...')}`+
  `<path class="fax faxa" d="M58 126H448M58 134V34"/>`+
  `<path class="fax" d="M58 ${Y(phi).toFixed(1)}H446" style="stroke:#a87420;stroke-width:1.4;stroke-dasharray:5 3"/>`+
  `${vonal(ut(ar,q=>X(q[0]),q=>Y(q[1])),V,2)}`+
  `${ar.map(q=>`<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`).join('')}`+
  `${fl(284,Y(phi)-10,'φ = (1 + √5)/2 ≈ 1,618')}`+
  `${ft(52,Y(2)+3,'2,0','end')}${ft(52,Y(phi)+3,'φ','end')}${ft(52,Y(1)+3,'1,0','end')}`+
  `${ft(X(1),138,'1/1','middle')}${ft(X(4),138,'5/3','middle')}${ft(X(7),138,'21/13','middle')}${ft(X(9),138,'55/34','middle')}`)})();

/* 51. lap: Markov-lánc (város-vidék) konvergenciája 2/3 és 1/3 felé */
const markov=(()=>{
 const X=k=>58+k/12*376,Y=p=>126-p*88;
 const varos=sor(0,12,48,k=>[k,2/3+(1/3)*0.7**k]);
 const videk=sor(0,12,48,k=>[k,1/3-(1/3)*0.7**k]);
 return svg('Város és vidék lakossági aránya 12 éven át: a 100%-os indulásból exponenciálisan a 2/3 és 1/3 egyensúlyba áll be',
  `${doboz(14,452)}${cim(26,'VÁROS–VIDÉK VÁNDORLÁS: EGYENSÚLY (2/3; 1/3), λ₂ = 0,7')}`+
  `<path class="fax faxa" d="M58 126H448M58 134V34"/>`+
  `<path class="fax" d="M58 ${Y(2/3).toFixed(1)}H446M58 ${Y(1/3).toFixed(1)}H446" style="stroke-dasharray:4 3;opacity:.55"/>`+
  `${vonal(ut(varos,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(videk,q=>X(q[0]),q=>Y(q[1])),A,2.2)}`+
  `${fl(260,Y(2/3)-10,'város → 2/3 (66,7%)')}${fl(260,Y(1/3)+14,'vidék → 1/3 (33,3%)')}`+
  `${ft(52,Y(1)+3,'100%','end')}${ft(52,Y(2/3)+3,'67%','end')}${ft(52,Y(1/3)+3,'33%','end')}`+
  `${ft(X(0),138,'0 év')}${ft(X(2),138,'2','middle')}${ft(X(6),138,'6','middle')}${ft(X(10),138,'10 év','middle')}`)})();

/* 52. lap: Google PageRank – 3 csúcsú mini webgráf és rangjai (40%, 20%, 40%) */
const pagerank=(()=>{
 return svg('Három weblapból álló hálózat: az 1-es a 2-esre és 3-asra, a 2-es a 3-asra, a 3-as az 1-esre mutat; a stacionárius sajátvektor 40%, 20%, 40%',
  `${doboz(14,224)}${doboz(250,216)}${cim(26,'HÁROM OLDAL LINKHÁLÓZATA')}${cim(262,'STACIONÁRIUS RANG (λ = 1)')}`+
  /* bal: 3 csúcs */
  `<circle cx="66" cy="84" r="18" style="fill:#8c1d1d;fill-opacity:.18;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `<circle cx="152" cy="52" r="15" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.6"/>`+
  `<circle cx="166" cy="116" r="18" style="fill:#8c1d1d;fill-opacity:.18;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `${fl(66,88,'1','middle')}${fl(152,56,'2','middle')}${fl(166,120,'3','middle')}`+
  /* linkek: 1->2 (0,5), 1->3 (0,5), 2->3 (1), 3->1 (1) */
  `${nyil(83,76,135,57,'#3a2c1c',1.6)}${nyil(82,94,146,113,'#3a2c1c',1.6)}`+
  `${nyil(156,67,163,97,'#a87420',1.8)}${nyil(148,120,82,99,'#8c1d1d',1.8)}`+
  `${ft(102,58,'0,5')}${ft(172,84,'1')}${ft(108,122,'1')}`+
  /* jobb: oszlopdiagram rangok */
  `<rect x="266" y="46" width="96" height="20" rx="3" style="fill:#8c1d1d;fill-opacity:.28;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `<rect x="266" y="76" width="48" height="20" rx="3" style="fill:#a87420;fill-opacity:.25;stroke:#a87420;stroke-width:1.1"/>`+
  `<rect x="266" y="106" width="96" height="20" rx="3" style="fill:#8c1d1d;fill-opacity:.28;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `${fl(370,60,'1. oldal: 40%')}${fl(322,90,'2. oldal: 20%')}${fl(370,120,'3. oldal: 40%')}`)})();

KV.lapok('strang',String.raw`
<section class="pg chap" data-name="2. fejezet · A sajátvektorok">
  <p class="kicker">2. fejezet, sajátvektorok</p>
  <h2>A sajátvektorok</h2>
  <p class="dropcap">Rajzolj nyilakat egy gumilapra, és húzd meg a lapot átlósan. Szinte mindegyik nyíl elfordul. Kettő viszont nem: az átló irányú csak megnyúlik, a rá merőleges irányú pedig a helyén marad.</p>
  <figure class="fig">${nyito}<figcaption>Balra az egységnégyzet minden oldala elfordult. Jobbra az (1, 1) háromszorosára nyúlt, az (1, −1) változatlan maradt.</figcaption></figure>
  <p>Az ilyen kitartó irány a <i>sajátvektor</i>, a nyúlás szorzója a <i>sajátérték</i>. Ha ezt a kettőt megtalálod, a mátrix már nem kever össze irányokat: a sajátirányokon puszta szorzássá egyszerűsödik!</p>
  <p>Ebben a fejezetben az alapoktól építjük fel a sajátértékek elméletét: a karakterisztikus egyenlettől és a szimmetrikus mátrixok spektráltételétől eljutunk a pozitív definit energia-tálig, a csatolt tömegek lengésmódusaiig, a Fibonacci-számok zárt képletéig és a Google PageRank-ig.</p>
  <span class="folio">31</span>
</section>

<section class="pg chap" data-name="2.1 · A megmaradó irány">
  <p class="kicker">2.1, sajátvektor és sajátérték</p>
  <h2>A megmaradó irány</h2>
  <p class="dropcap">A $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$ mátrix az $(1,1)$ vektort a $(3,3)$-ba viszi: ugyanaz az irány, háromszoros hossz. Az $(1,-1)$-et önmagába viszi. Míg egy átlagos vektor — mint $(1,0)\mapsto(2,1)$ — elfordul, ez a kettő a saját egyenesén marad:</p>
  <div class="formula">$$A\,v = \lambda\,v,\qquad v \neq 0$$</div>
  <figure class="fig">${elojelLam}<figcaption>A λ sajátérték megmondja, hogyan nyújtja, zsugorítja, fordítja meg vagy tünteti el a mátrix a sajátvektort.</figcaption></figure>
  <p>Balra bonyolult mátrixszorzás, jobbra egyetlen számmal való szorzás! A $v\ne 0$ feltétel azért kell, mert $A0=\lambda\cdot 0$ minden $\lambda$-ra triviálisan igaz lenne. Maga a $\lambda$ viszont lehet nulla (ha $Av=0$, a vektor a nulltérben ül), lehet negatív (a nyíl $180^\circ$-kal megfordul), és lehet kisebb egynél (zsugorodás).</p>
  <p>Ha $v$ sajátvektor, akkor $2v$, $-5v$ és minden $cv$ ($c\ne 0$) is pontosan ugyanahhoz a $\lambda$-hoz tartozó sajátvektor: $A(cv)=c(Av)=\lambda(cv)$. A sajátvektor tehát valójában egy egész <b>sajátegyenest</b> jelöl ki.</p>
  <p class="takeaway"><b>Ezért csak arányokat ad a lengéskép</b>Egy híd vagy épület sajátmódusa sajátvektor: az emeletek elmozdulásainak arányát határozza meg, nem a kilengés nagyságát.</p>
  <span class="folio">32</span>
</section>

<section class="pg chap" data-name="2.1 · Sajátértékek ránézésre">
  <p class="kicker">2.1, öt gyors eset</p>
  <h2>Sajátértékek ránézésre, számolás nélkül</h2>
  <p class="dropcap">Mielőtt egyenleteket oldanánk meg, nézzünk meg öt fontos mátrixtípust, ahol a geometria vagy az alak alapján azonnal leolvashatod a sajátértékeket!</p>
  <figure class="fig">${kulonleg}<figcaption>Balra vetítés (λ = 1 a vonalon, λ = 0 rá merőlegesen). Jobbra tükrözés (λ = 1 a tengelyen, λ = −1 rá merőlegesen).</figcaption></figure>
  <ol class="steps">
    <li><b>Diagonális és háromszögmátrix:</b> a sajátértékek egyszerűen a <b>főátló elemei</b>! Például $\left(\begin{smallmatrix}3&7\\0&4\end{smallmatrix}\right)$ sajátértékei $3$ és $4$.</li>
    <li><b>Vetítés ($P^2=P$):</b> a vetítés egyenesén minden vektor helyben marad ($\lambda=1$), a rá merőlegesek nullába lapulnak ($\lambda=0$). Csak $0$ és $1$ lehet sajátérték!</li>
    <li><b>Tükrözés ($T^2=I$):</b> a tükörtengely helyben marad ($\lambda=1$), a merőleges irány megfordul ($\lambda=-1$).</li>
    <li><b>Szinguláris mátrix ($\det A=0$):</b> létezik nemnulla $v$, amelyre $Av=0=0\cdot v$, tehát $\mathbf{\lambda=0}$ biztosan sajátérték!</li>
  </ol>
  <p class="takeaway"><b>A $P^2=P$ trükk</b>Ha $Pv=\lambda v$, akkor $P^2v=\lambda^2 v$. Mivel $P^2=P$, kapjuk $\lambda^2=\lambda\implies\lambda\in\{0,1\}$! Ugyanígy $T^2=I\implies\lambda^2=1\implies\lambda=\pm1$.</p>
  <span class="folio">33</span>
</section>

<section class="pg chap" data-name="2.1 · Lépésenként megoldott feladatok">
  <p class="kicker">2.1, kidolgozott feladatok</p>
  <h2>Sajátvektorok ránézésre: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Felső háromszögmátrix: $A=\left(\begin{smallmatrix}4&2\\0&-1\end{smallmatrix}\right)$.</b> Add meg a sajátértékeit ránézésre, majd keresd meg a két sajátvektorát!<br>
    <i>1. lépés (sajátértékek):</i> Felső háromszög, tehát a főátló elemei: $\mathbf{\lambda_1=4}$ és $\mathbf{\lambda_2=-1}$.<br>
    <i>2. lépés ($\lambda_1=4$):</i> Az első oszlop $(4,0)=4(1,0)$, tehát $v_1=\mathbf{(1,0)}$ azonnal megvan!<br>
    <i>3. lépés ($\lambda_2=-1$):</i> $(A+I)v=\left(\begin{smallmatrix}5&2\\0&0\end{smallmatrix}\right)\binom{x}{y}=0\implies 5x+2y=0\implies v_2=\mathbf{(-2,5)}$. Próba: $A\binom{-2}{5}=\binom{2}{-5}=-1\binom{-2}{5}$.</li>
    <li><b>Vetítés a $45^\circ$-os egyenesre: $P=\frac{1}{2}\left(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\right)$.</b> Ellenőrizd, hogy vetítés, és add meg sajátértékeit és sajátvektorait!<br>
    <i>1. lépés ($P^2=P$):</i> $\frac{1}{4}\left(\begin{smallmatrix}2&2\\2&2\end{smallmatrix}\right)=P$ — valóban vetítés!<br>
    <i>2. lépés ($\lambda_1=1$):</i> Az $y=x$ egyenes minden vektora helyben marad: $P\binom{1}{1}=\binom{1}{1}\implies v_1=\mathbf{(1,1)}$.<br>
    <i>3. lépés ($\lambda_2=0$):</i> A rá merőleges irány eltűnik: $P\binom{1}{-1}=\binom{0}{0}\implies v_2=\mathbf{(1,-1)}$.</li>
  </ol>
  <p class="takeaway"><b>Mindig próbáld ki szorzással</b>Két másodperc beszorozni $Av$-t: ha pontosan $\lambda v$ jön ki, biztosan nem tévedtél.</p>
  <span class="folio">34</span>
</section>

<section class="pg chap" data-name="2.2 · A karakterisztikus egyenlet">
  <p class="kicker">2.2, a karakterisztikus egyenlet</p>
  <h2>Honnan jön a sajátérték?</h2>
  <p class="dropcap">Általános mátrixnál nem látszik ránézésre $\lambda$. Hozzuk mindent a bal oldalra! Az $Av=\lambda v$ egyenletben írjuk $\lambda v$-t $\lambda I v$-nek (hogy mátrixból mátrixot vonhassunk ki):</p>
  <div class="formula">$$(A - \lambda I)\,v = 0 \;\Longleftrightarrow\; \det(A - \lambda I) = 0$$</div>
  <p>Miért pont a determináns? Mert <i>nemnulla</i> $v$ megoldást keresünk! Az 1. fejezetben (17. lap) láttuk: egy homogén rendszernek pontosan akkor van nemnulla megoldása, ha a mátrix szinguláris, vagyis nulla a determinánsa!</p>
  <figure class="fig">${parabola}<figcaption>A C = (3 1; 2 4) mátrix karakterisztikus parabolája: a két tengelymetszet λ = 2 és λ = 5.</figcaption></figure>
  <p>Kifejtve $2\times2$-re: $\det\left(\begin{smallmatrix}a-\lambda&b\\c&d-\lambda\end{smallmatrix}\right)=(a-\lambda)(d-\lambda)-bc$, amiből a <i>karakterisztikus egyenlet</i>:</p>
  <div class="formula">$$\lambda^2 - (a+d)\,\lambda + (ad - bc) = 0$$</div>
  <p>Példánkon, $C=\left(\begin{smallmatrix}3&1\\2&4\end{smallmatrix}\right)$-nél $a+d=7$, $ad-bc=10$, tehát $\lambda^2-7\lambda+10=(\lambda-2)(\lambda-5)=0\implies \mathbf{\lambda_1=5,\; \lambda_2=2}$!</p>
  <p class="takeaway"><b>A képletet nem kell bemagolni</b>Csak vond ki $\lambda$-t a főátlóból, és tedd egyenlővé nullával a determinánst!</p>
  <span class="folio">35</span>
</section>

<section class="pg chap" data-name="2.2 · Nyom, determináns és a sajátvektorok">
  <p class="kicker">2.2, két arany-ellenőrzés</p>
  <h2>Nyom, determináns és a sajátvektorok kiszámítása</h2>
  <p class="dropcap">Ha $\lambda_1$ és $\lambda_2$ a karakterisztikus egyenlet két gyöke, a polinom szorzatalakja $(\lambda-\lambda_1)(\lambda-\lambda_2)=\lambda^2-(\lambda_1+\lambda_2)\lambda+\lambda_1\lambda_2$. Vessük össze ezt az előző lap $\lambda^2-(a+d)\lambda+\det A$ képletével!</p>
  <div class="formula">$$\lambda_1 + \lambda_2 = a + d = \text{tr}(A),\qquad \lambda_1 \cdot \lambda_2 = \det A$$</div>
  <p>Ez a két összefüggés <b>minden</b> $n\times n$-es mátrixra igaz! A sajátértékek összege mindig a főátló összege (a <i>nyom</i>, $\text{tr}(A)$), a szorzatuk pedig mindig a determináns! Ha egyetlen sajátértéket megsejtesz, $2\times2$-ben a másikat egyetlen kivonással azonnal megkapod.</p>
  <p><b>Hogyan lesz meg a sajátvektor?</b> Minden megtalált $\lambda$-t visszaírunk az $(A-\lambda I)v=0$ egyenletbe, és keressük a nullterét! Nézzük $C=\left(\begin{smallmatrix}3&1\\2&4\end{smallmatrix}\right)$-re:</p>
  <ol class="steps">
    <li><b>$\lambda_1=5$:</b> $C-5I=\left(\begin{smallmatrix}-2&1\\2&-1\end{smallmatrix}\right)$. A két sor egymás $(-1)$-szerese (mert $\det=0$!). Az első sor $-2v_1+v_2=0\implies v_2=2v_1$, tehát $v_1=\mathbf{(1,2)}$.</li>
    <li><b>$\lambda_2=2$:</b> $C-2I=\left(\begin{smallmatrix}1&1\\2&2\end{smallmatrix}\right)$. A második sor az első kétszerese! Innen $v_1+v_2=0\implies v_2=\mathbf{(1,-1)}$.</li>
  </ol>
  <p class="takeaway"><b>Beépített hibadetektor</b>Ha $A-\lambda I$ sorai nem arányosak ($2\times2$-ben), akkor biztosan elszámoltad $\lambda$-t!</p>
  <span class="folio">36</span>
</section>

<section class="pg chap" data-name="2.2 · Lépésenként megoldott feladatok">
  <p class="kicker">2.2, kidolgozott feladatok</p>
  <h2>Karakterisztikus egyenlet: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Szimmetrikus $2\times2$: $A=\left(\begin{smallmatrix}5&2\\2&2\end{smallmatrix}\right)$.</b> Keresd meg a sajátértékeit és sajátvektorait, majd ellenőrizd a szögüket!<br>
    <i>1. lépés (nyom és det):</i> $\text{tr}(A)=5+2=7$, $\det A=10-4=6\implies \lambda^2-7\lambda+6=(\lambda-6)(\lambda-1)=0\implies \mathbf{\lambda_1=6,\; \lambda_2=1}$.<br>
    <i>2. lépés ($\lambda=6$):</i> $A-6I=\left(\begin{smallmatrix}-1&2\\2&-4\end{smallmatrix}\right)\implies -x+2y=0\implies v_1=\mathbf{(2,1)}$.<br>
    <i>3. lépés ($\lambda=1$):</i> $A-I=\left(\begin{smallmatrix}4&2\\2&1\end{smallmatrix}\right)\implies 2x+y=0\implies v_2=\mathbf{(-1,2)}$. Skaláris szorzatuk $v_1\cdot v_2=-2+2=\mathbf{0}$ — merőlegesek!</li>
    <li><b>Blokk-háromszög $3\times3$: $B=\left(\begin{smallmatrix}2&0&0\\1&3&1\\0&2&4\end{smallmatrix}\right)$.</b> Számítsd ki mindhárom sajátértékét!<br>
    <i>1. lépés (1. sor szerinti kifejtés):</i> $\det(B-\lambda I)=(2-\lambda)\det\left(\begin{smallmatrix}3-\lambda&1\\2&4-\lambda\end{smallmatrix}\right)=(2-\lambda)(\lambda^2-7\lambda+10)$.<br>
    <i>2. lépés (gyökök):</i> $\mathbf{\lambda=2,\; 2,\; 5}$. Ellenőrzés: összegük $2+2+5=9=\text{tr}(B)$, szorzatuk $2\cdot2\cdot5=20=\det B$.</li>
  </ol>
  <p class="takeaway"><b>Ellenőrizz két másodperc alatt</b>Minden feladat végén nézd meg: $\sum\lambda_i=\text{tr}(A)$ és $\prod\lambda_i=\det A$.</p>
  <span class="folio">37</span>
</section>

<section class="pg chap" data-name="2.3 · Valós, kétszeres, komplex">
  <p class="kicker">2.3, a három eset</p>
  <h2>Valós, kétszeres és komplex sajátértékek</h2>
  <p class="dropcap">A másodfokú karakterisztikus egyenletnek háromféle kimenetele lehet — és mindhárom egészen más geometriai mozgást takar!</p>
  <figure class="fig">${haromEset}<figcaption>Balra két külön valós irány. Középen csak egyetlen irány marad (hiányos mátrix). Jobbra minden vektor elfordul.</figcaption></figure>
  <p><b>1. Két különböző valós gyök:</b> például $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$ ($\lambda=3,1$). Biztosan létezik két független sajátvektor — a sík bármely vektora felbontható rájuk.</p>
  <p><b>2. Kétszeres gyök (hiányos eset):</b> a nyírásnál $\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)$ a polinom $(\lambda-1)^2=0\implies \lambda=1,1$, de $(A-I)=\left(\begin{smallmatrix}0&1\\0&0\end{smallmatrix}\right)$ nulltere csak egyetlen irány, az $(1,0)$! Nincs második sajátirány — az ilyen mátrix <i>nem diagonalizálható</i>.</p>
  <p><b>3. Komplex konjugált gyökök:</b> a $90^\circ$-os forgatásnál $\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)$ kapjuk $\lambda^2+1=0\implies \mathbf{\lambda=\pm i}$. Valós sajátirány nincs, hiszen minden nyíl elfordul! Általában a komplex sajátértékek <b>forgást vagy spirált</b> jeleznek.</p>
  <p class="takeaway"><b>A 3 eset dinamikája</b>Hogyan lesz ezekből nyereg, csomópont vagy spirál egy időben mozgó rendszerben? Lásd <a href="#strogatz-31">A káosz rendje 62. lapjától</a>!</p>
  <span class="folio">38</span>
</section>

<section class="pg chap" data-name="2.3 · A szimmetrikus mátrixok csodája">
  <p class="kicker">2.3, spektráltétel</p>
  <h2>A szimmetrikus mátrixok csodája ($A^T=A$)</h2>
  <p class="dropcap">Az alkalmazott matematika legfontosabb mátrixai — merevségi mátrixok, tehetetlenségi tenzorok, kovarianciamátrixok — <i>szimmetrikusak</i>: a főátlóra tükrözve önmagukat adják ($A^T=A$). Rájuk a lineáris algebra egyik legszebb tétele, a <b>spektráltétel</b> teljesül!</p>
  <figure class="fig">${spektral}<figcaption>Általános mátrix sajátvektorai ferdék; szimmetrikus mátrix különböző sajátértékeihez tartozó vektorai mindig 90°-ot zárnak be.</figcaption></figure>
  <p><b>1. Minden sajátértéke valós</b> (soha nincs komplex gyök!). <b>2. Mindig van $n$ független sajátvektora</b> (soha nem hiányos!). <b>3. Különböző sajátértékek sajátvektorai merőlegesek ($v_1\perp v_2$)!</b> Bizonyítsuk be a harmadikat három lépésben ($Av_1=\lambda_1 v_1$, $Av_2=\lambda_2 v_2$, $\lambda_1\ne\lambda_2$):</p>
  <div class="formula">$$\lambda_1(v_1^T v_2) = (Av_1)^T v_2 = v_1^T A^T v_2 = v_1^T A v_2 = \lambda_2(v_1^T v_2)$$</div>
  <p>Vigyük át balra: $(\lambda_1-\lambda_2)(v_1^T v_2)=0$. Mivel $\lambda_1\ne\lambda_2$, biztosan $v_1^T v_2=0$, tehát $v_1\perp v_2$! Ha az egységnyi sajátvektorokat egy $Q$ ortogonális mátrixba tesszük ($Q^{-1}=Q^T$), kapjuk: $A=Q\Lambda Q^T$!</p>
  <p class="takeaway"><b>A szimmetria rendet tesz</b>Egy szimmetrikus mátrix egyszerűen elforgatja a tengelyeket ($Q^T$), a főtengelyek mentén nyújt ($\Lambda$), majd visszaforgat ($Q$).</p>
  <span class="folio">39</span>
</section>

<section class="pg chap" data-name="2.3 · Pozitív definit mátrixok: az energia-tál">
  <p class="kicker">2.3, pozitív definit mátrixok</p>
  <h2>Az energia-tál: pozitív definit mátrixok</h2>
  <p class="dropcap">Mikor stabil egy mechanikai egyensúly, vagy mikor van biztos minimuma egy többváltozós függvénynek? Amikor a hozzá tartozó szimmetrikus $A$ mátrix <i>pozitív definit</i>: minden nemnulla $x$ vektorra az $E(x)=x^T A x$ kvadratikus energia szigorúan pozitív!</p>
  <figure class="fig">${energTal}<figcaption>Balra pozitív definit mátrix (λ₁, λ₂ > 0): az origó stabil völgy. Jobbra ellentétes előjelű sajátértékek: nyeregpont.</figcaption></figure>
  <p>Nézzük $A=\left(\begin{smallmatrix}2&-1\\-1&2\end{smallmatrix}\right)$-t! Az energia $E(x_1,x_2)=x^TAx=2x_1^2-2x_1x_2+2x_2^2$. Hogyan döntjük el biztosan, hogy minden $(x_1,x_2)\ne(0,0)$-ra pozitív? Négy teljesen egyenértékű teszt létezik:</p>
  <div class="formula">$$\begin{aligned}x^T A x \gt 0 \;\Longleftrightarrow\; \text{minden }\lambda_i \gt 0 &\;\Longleftrightarrow\; \text{minden pivot } d_i \gt 0\\ &\;\Longleftrightarrow\; \text{minden bal felső } \det_k \gt 0\end{aligned}$$</div>
  <p>Ellenőrizzük $A$-n mind a négyet! (1) Sajátértékek: $\lambda=3$ és $1\gt 0$. (2) Eliminációs pivotok: $2$ és $2-\frac{1}{2}=\frac{3}{2}\gt 0$. (3) Bal felső determinánsok: $a_{11}=2\gt 0$ és $\det A=4-1=3\gt 0$. (4) Teljes négyzetté kiegészítve: $2(x_1-\frac{1}{2}x_2)^2+\frac{3}{2}x_2^2\gt 0$!</p>
  <p class="takeaway"><b>A legolcsóbb teszt $2\times2$-ben</b>Elég ránézni két számra: $a\gt0$ és $ad-b^2\gt0$ (nem kell kiszámolni a sajátértékeket!).</p>
  <span class="folio">40</span>
</section>

<section class="pg chap" data-name="2.3 · Lépésenként megoldott feladatok">
  <p class="kicker">2.3, kidolgozott feladatok</p>
  <h2>Három eset és szimmetria: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Pozitív definit-e $M_1=\left(\begin{smallmatrix}2&2\\2&5\end{smallmatrix}\right)$ és $M_2=\left(\begin{smallmatrix}2&3\\3&2\end{smallmatrix}\right)$?</b><br>
    <i>1. lépés ($M_1$):</i> Szimmetrikus, $a=2\gt0$, $\det M_1=10-4=6\gt0$. Pivotok: $2$ és $3\gt0$; sajátértékek: $\lambda^2-7\lambda+6=0\implies\lambda=6,1\gt0$. Tehát <b>igen, pozitív definit</b> (minimum)!<br>
    <i>2. lépés ($M_2$):</i> Szimmetrikus, $a=2\gt0$, de $\det M_2=4-9=-5\lt0$! Sajátértékei $\lambda=5$ és $-1$: ellentétes előjelűek, tehát <b>nem pozitív definit</b> (nyereg: $(1,-1)$ irányban $x^TM_2x=-2\lt0$!).</li>
    <li><b>A $45^\circ$-os forgatás $R(45^\circ)=\frac{\sqrt2}{2}\left(\begin{smallmatrix}1&-1\\1&1\end{smallmatrix}\right)$ komplex sajátértékei.</b><br>
    <i>1. lépés (nyom és det):</i> $\text{tr}(R)=\sqrt2$, $\det R=1\implies \lambda^2-\sqrt2\,\lambda+1=0$.<br>
    <i>2. lépés (megoldóképlet):</i> $\lambda=\frac{\sqrt2\pm\sqrt{2-4}}{2}=\mathbf{\frac{\sqrt2}{2}\pm i\frac{\sqrt2}{2}}=e^{\pm i\pi/4}$.<br>
    <i>3. lépés (abszolút érték):</i> $|\lambda|=\sqrt{\frac{1}{2}+\frac{1}{2}}=\mathbf{1}$ — minden tiszta forgatás sajátértékei a komplex egységkörön ülnek!</li>
  </ol>
  <p class="takeaway"><b>A determináns előjele azonnal figyelmeztet</b>Ha egy $2\times2$-es szimmetrikus mátrix determinánsa negatív, biztosan nyeregpontról van szó.</p>
  <span class="folio">41</span>
</section>

<section class="pg chap" data-name="2.4 · Diagonalizálás: A = S Λ S⁻¹">
  <p class="kicker">2.4, diagonalizálás</p>
  <h2>A mátrix szétbontása: $A = S\Lambda S^{-1}$</h2>
  <p class="dropcap">Ha egy $n\times n$-es $A$ mátrixnak van $n$ független sajátvektora ($v_1,\dots,v_n$), akkor megtehetjük a lineáris algebra egyik legnagyobb bűvésztrükkjét: tegyük a sajátvektorokat egy $S$ mátrix oszlopaiba, a sajátértékeket pedig egy $\Lambda$ diagonális mátrix főátlójába!</p>
  <figure class="fig">${diagUt}<figcaption>Az A = S Λ S⁻¹ felbontás: S⁻¹ áttér a sajátbázisba, Λ ott csak egyszerűen megszoroz, S visszavált.</figcaption></figure>
  <p>Szorozzuk meg $A$-t az $S=[v_1\;\; v_2]$ mátrixszal oszloponként! Mivel $Av_1=\lambda_1 v_1$ és $Av_2=\lambda_2 v_2$:</p>
  <div class="formula">$$A S = A\begin{pmatrix}\vert & \vert\\ v_1 & v_2\\ \vert & \vert\end{pmatrix} = \begin{pmatrix}\vert & \vert\\ \lambda_1 v_1 & \lambda_2 v_2\\ \vert & \vert\end{pmatrix} = S\begin{pmatrix}\lambda_1 & 0\\ 0 & \lambda_2\end{pmatrix} = S\Lambda$$</div>
  <p>Mivel a sajátvektorok függetlenek, $S$ invertálható — szorozzunk jobbról $S^{-1}$-gyel: <b>$A = S\Lambda S^{-1}$</b>! Ellenőrizzük $A=\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$-n: $S=\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$, $\Lambda=\left(\begin{smallmatrix}3&0\\0&1\end{smallmatrix}\right)$, $S^{-1}=\frac{1}{2}\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)$, és $S\Lambda S^{-1}=\frac{1}{2}\left(\begin{smallmatrix}3&1\\3&-1\end{smallmatrix}\right)\left(\begin{smallmatrix}1&1\\1&-1\end{smallmatrix}\right)=\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$!</p>
  <p class="takeaway"><b>Mikor nem működik?</b>Csak akkor, ha a mátrix hiányos (kevesebb független sajátvektora van, mint $n$, mint a nyírásnál), mert akkor nincs $S^{-1}$.</p>
  <span class="folio">42</span>
</section>

<section class="pg chap" data-name="2.4 · Hatványok és a domináns irány">
  <p class="kicker">2.4, mátrixhatványok</p>
  <h2>Hatványok villámgyorsan: $A^k = S\Lambda^k S^{-1}$</h2>
  <p class="dropcap">Miért olyan értékes az $A=S\Lambda S^{-1}$ felbontás? Emeljük négyzetre $A$-t! A belső $S^{-1}S=I$ azonnal kiesik:</p>
  <div class="formula">$$A^2=(S\Lambda S^{-1})(S\Lambda S^{-1})=S\Lambda^2 S^{-1} \;\Longrightarrow\; A^k = S\Lambda^k S^{-1}$$</div>
  <figure class="fig">${hatvany}<figcaption>A (2 1; 1 2) mátrixnál (λ = 3, 1) az (1, 0) vektor már 3 lépés után 1,08-es aránnyal áll a domináns (1, 1) irányba.</figcaption></figure>
  <p>Nem kell $100$-szor mátrixot szorozni $A^{100}$-hoz: elég a főátlóban lévő két számot $100$-adik hatványra emelni! Ugyanez egy $v_0=c_1 v_1+c_2 v_2$ kezdővektorra alkalmazva:</p>
  <div class="formula">$$A^k v_0 = c_1 \lambda_1^k v_1 + c_2 \lambda_2^k v_2$$</div>
  <p>Ha $|\lambda_1|\gt|\lambda_2|$ (és $c_1\ne0$), akkor sok lépés után a $\lambda_1^k$ tag teljesen elnyomja a másikat: a vektor iránya beáll a <b>domináns sajátvektor</b> ($v_1$) irányába! Példánkon $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$-nél $3^8=6561$ szemben $1^8=1$-gyel: a 8. lépésben $(3281,3280)$, az arány $1{,}0003$!</p>
  <p class="takeaway"><b>Az egyetlen kivétel</b>Ha $v_0$ pontosan a kisebb sajátvektor egyenesén indul ($c_1=0$), akkor sosem tér át a domináns irányra.</p>
  <span class="folio">43</span>
</section>

<section class="pg chap" data-name="2.4 · Differenciálegyenletek: du/dt = Au">
  <p class="kicker">2.4, folytonos idő</p>
  <h2>Differenciálegyenletek egyetlen ötlettel</h2>
  <p class="dropcap">Eddig diszkrét lépéseket tettünk ($u_{k+1}=Au_k$). Mi történik, ha az idő folytonosan telik, és két mennyiség egymás változási sebességét szabja meg ($\frac{du}{dt}=Au$)? Pontosan ugyanez a sajátvektoros kulcs nyitja ki!</p>
  <figure class="fig">${odeAbra}<figcaption>A du/dt = (−2 1; 1 −2)u megoldása u(0) = (4, 0)-ból: a gyorsabb e⁻³ᵗ módus hamar lecseng, a két komponens kiegyenlítődik.</figcaption></figure>
  <p>Egy skalár egyenlet ($\frac{du}{dt}=\lambda u$) megoldása $e^{\lambda t}$. Próbáljunk meg a rendszerre tiszta exponenciális megoldást keresni: $u(t)=e^{\lambda t}v$! Deriváljuk $t$ szerint, és írjuk be $\frac{du}{dt}=Au$-ba:</p>
  <div class="formula">$$\lambda e^{\lambda t} v = A e^{\lambda t} v \;\Longleftrightarrow\; Av = \lambda v \;\Longrightarrow\; u(t) = c_1 e^{\lambda_1 t} v_1 + c_2 e^{\lambda_2 t} v_2$$</div>
  <p>Az $e^{\lambda t}\ne0$ kiesik, és visszakaptuk az $Av=\lambda v$ sajátérték-egyenletet! Példánkon $A=\left(\begin{smallmatrix}-2&1\\1&-2\end{smallmatrix}\right)$ sajátértékei $\lambda_1=-1$ és $\lambda_2=-3$. Mivel mindkettő <b>negatív</b>, mindkét exponenciális tag nullához tart: a rendszer <i>stabil</i>! (Ha bármelyik $\text{Re}(\lambda)\gt0$, a megoldás felrobban.)</p>
  <p class="takeaway"><b>Diszkrét vs. folytonos stabilitás</b>Diszkrét lépéseknél $|\lambda|\lt1$ ad stabilitást ($0{,}7^k\to0$); folytonos időben $\text{Re}(\lambda)\lt0$ ($e^{-t}\to0$)!</p>
  <span class="folio">44</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Két csatolt tömeg lengésmódusai">
  <p class="kicker">2.4, mérnöki kitérő</p>
  <h2>Két csatolt tömeg lengésmódusai</h2>
  <p class="dropcap">Köss össze két azonos $m$ tömeget három azonos $k$ rugóval két fal között! Ha az egyiket meglököd, a mozgás elsőre kaotikusnak tűnik: az energia oda-vissza vándorol a két tömeg között. A sajátvektorok viszont azonnal kibogozzák!</p>
  <figure class="fig">${rugok}<figcaption>Bármilyen bonyolult lengés e két tiszta sajátmódus (együtt lengés és ellenfázis) összege!</figcaption></figure>
  <p>Newton törvénye a két $x_1, x_2$ kitérésre $m\ddot x_1=-k x_1-k(x_1-x_2)$ és $m\ddot x_2=-k x_2-k(x_2-x_1)$, mátrixalakban $m\ddot x=-Kx$, ahol a szimmetrikus, pozitív definit merevségi mátrix:</p>
  <div class="formula">$$K = k\begin{pmatrix}2 & -1\\ -1 & 2\end{pmatrix} \;\Longrightarrow\; \lambda_1=k,\;\; \lambda_2=3k$$</div>
  <p>Keressünk tiszta szinuszos lengést ($x(t)=\cos(\omega t)\,v \implies \ddot x=-\omega^2 x$): ez pontosan $Kv=m\omega^2 v$! Két alaprezgés (<i>sajátmódus</i>) létezik:</p>
  <ol class="steps">
    <li><b>1. módus ($v_1=(1,1)$, $\omega_1=\sqrt{k/m}$):</b> a két tömeg <i>együtt</i> mozog, a középső rugó nem nyúlik — lassabb rezgés.</li>
    <li><b>2. módus ($v_2=(1,-1)$, $\omega_2=\sqrt{3k/m}\approx1{,}73\,\omega_1$):</b> <i>ellenfázisban</i> mozognak, a középső rugó duplán dolgozik — gyorsabb rezgés!</li>
  </ol>
  <p class="takeaway"><b>Így méreteznek hidakat és toronyházakat</b>Egy $n$-emeletes épületnek $n$ sajátfrekvenciája és $n$ merőleges sajátmódusa van — a földrengés és a szél ezeket gerjeszti.</p>
  <span class="folio">45</span>
</section>

<section class="pg chap" data-name="2.4 · Lépésenként megoldott feladatok">
  <p class="kicker">2.4, kidolgozott feladatok</p>
  <h2>Diagonalizálás és hatványok: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Zárt képlet $S^k\binom{1}{0}$-ra ($S=\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$), és $k=8$ kiszámítása.</b><br>
    <i>1. lépés (felbontás a sajátvektorokra):</i> $v_1=\binom{1}{1}$ ($\lambda_1=3$), $v_2=\binom{1}{-1}$ ($\lambda_2=1$). Mivel $\binom{1}{1}+\binom{1}{-1}=\binom{2}{0}$, kapjuk: $\binom{1}{0}=\frac{1}{2}v_1+\frac{1}{2}v_2$.<br>
    <i>2. lépés ($k$-adik hatvány):</i> $S^k\binom{1}{0}=\frac{1}{2}\cdot3^k\binom{1}{1}+\frac{1}{2}\cdot1^k\binom{1}{-1}=\mathbf{\frac{1}{2}\binom{3^k+1}{3^k-1}}$.<br>
    <i>3. lépés (próba $k=3$ és $k=8$):</i> $k=3\implies\frac{1}{2}(28,26)=(14,13)$; $k=8\implies 3^8=6561\implies \mathbf{(3281,\; 3280)}$!</li>
    <li><b>Oldd meg $\frac{du}{dt}=\left(\begin{smallmatrix}-2&1\\1&-2\end{smallmatrix}\right)u$ rendszert $u(0)=\binom{4}{0}$ kezdőfeltétellel, és számítsd ki $u(1)$-et!</b><br>
    <i>1. lépés (sajátértékek):</i> Nyom $-4$, det $3\implies \lambda_1=-1$ ($v_1=\binom{1}{1}$), $\lambda_2=-3$ ($v_2=\binom{1}{-1}$).<br>
    <i>2. lépés (súlyok $t=0$-ban):</i> $\binom{4}{0}=2\binom{1}{1}+2\binom{1}{-1}\implies u(t)=\mathbf{2e^{-t}\binom{1}{1}+2e^{-3t}\binom{1}{-1}}$.<br>
    <i>3. lépés ($t=1$):</i> $2e^{-1}\approx0{,}7358$, $2e^{-3}\approx0{,}0996\implies u(1)\approx\mathbf{(0{,}835;\; 0{,}636)}$.</li>
  </ol>
  <p class="takeaway"><b>A képlet mindig csak 3 lépés</b>1. Sajátértékek és sajátvektorok. 2. Kezdővektor felbontása ($c_1,c_2$). 3. Minden tag kap egy $\lambda_i^k$-t vagy $e^{\lambda_i t}$-t!</p>
  <span class="folio">46</span>
</section>

<section class="pg chap" data-name="2.5 · Fibonacci-számok mátrixból">
  <p class="kicker">2.5, Fibonacci és aranymetszés</p>
  <h2>Fibonacci-számok egyetlen mátrixból</h2>
  <p class="dropcap">A Fibonacci-sorozatban minden szám az előző kettő összege: $0,1,1,2,3,5,8,13,21,34,55,\dots$ ($F_{k+1}=F_k+F_{k-1}$). Elsőre két lépéssel visszatekintő szabály — de egy okos trükkel egylépéses mátrixszorzássá alakíthatjuk!</p>
  <p>Tegyünk két egymás melletti tagot egyetlen $u_k=\binom{F_{k+1}}{F_k}$ vektorba! Akkor a következő pár $u_{k+1}=\binom{F_{k+2}}{F_{k+1}}=\binom{F_{k+1}+F_k}{F_{k+1}}$:</p>
  <div class="formula">$$u_{k+1} = \begin{pmatrix}1 & 1\\ 1 & 0\end{pmatrix} u_k = F\,u_k \;\Longrightarrow\; u_k = F^k \begin{pmatrix}1\\0\end{pmatrix}$$</div>
  <figure class="fig">${fibAbra}<figcaption>A szomszédos Fibonacci-számok hányadosai oszcillálva simulnak rá az aranymetszésre (φ ≈ 1,61803).</figcaption></figure>
  <p>Számoljuk ki az $F=\left(\begin{smallmatrix}1&1\\1&0\end{smallmatrix}\right)$ szimmetrikus mátrix sajátértékeit! A nyom $1$, a determináns $-1$, tehát a karakterisztikus egyenlet $\lambda^2-\lambda-1=0$. A két gyök pontosan az <b>aranymetszés</b> és negatív párja:</p>
  <div class="formula">$$\lambda_1 = \varphi = \frac{1+\sqrt5}{2} \approx 1{,}6180,\qquad \lambda_2 = 1-\varphi = \frac{1-\sqrt5}{2} \approx -0{,}6180$$</div>
  <p class="takeaway"><b>Miért billeg fel-le a hányados?</b>Mert $\lambda_2\approx-0{,}618$ negatív, így $\lambda_2^k$ minden lépésben előjelet vált, miközben zsugorodik!</p>
  <span class="folio">47</span>
</section>

<section class="pg chap" data-name="2.5 · A Binet-képlet teljes levezetése">
  <p class="kicker">2.5, a zárt képlet levezetése</p>
  <h2>A Binet-képlet levezetése sajátvektorokból</h2>
  <p class="dropcap">Most már megvan $F$ két sajátértéke ($\varphi$ és $1-\varphi$). Lépjünk végig a 46. lap háromlépéses receptjén, és kapjuk meg egyetlen zárt képletben a $k$-adik Fibonacci-számot — anélkül, hogy az előző $k-1$-et össze kellene adni!</p>
  <ol class="steps">
    <li><b>Sajátvektorok:</b> Az $(F-\lambda I)v=0$ második sora $v_1-\lambda v_2=0\implies v_1=\lambda v_2$. Így $v_1=\binom{\varphi}{1}$ és $v_2=\binom{1-\varphi}{1}$! (Szimmetrikus a mátrix, ellenőrizzük: $v_1\cdot v_2=\varphi(1-\varphi)+1=-1+1=0$, valóban merőlegesek!)</li>
    <li><b>A kezdővektor $u_0=\binom{1}{0}$ felbontása ($c_1 v_1+c_2 v_2=\binom{1}{0}$):</b><br>
    Az alsó sor $c_1+c_2=0\implies c_2=-c_1$. A felső sor $c_1\varphi-c_1(1-\varphi)=c_1(2\varphi-1)=1$. Mivel $2\varphi-1=\sqrt5$, azonnal adódik $\mathbf{c_1=\frac{1}{\sqrt5}}$ és $\mathbf{c_2=-\frac{1}{\sqrt5}}$!</li>
    <li><b>$k$-adik hatvány ($u_k=c_1\lambda_1^k v_1+c_2\lambda_2^k v_2$):</b> az alsó koordináta pontosan $F_k$:</li>
  </ol>
  <div class="formula">$$F_k = \frac{1}{\sqrt5}\left[\left(\frac{1+\sqrt5}{2}\right)^k - \left(\frac{1-\sqrt5}{2}\right)^k\right]$$</div>
  <p>Bámulatos: csupa irracionális $\sqrt5$-ös szám összevonása minden egész $k$-ra pontosan egész Fibonacci-számot ad! Mivel $|1-\varphi|\approx0{,}618\lt1$, a második tag gyorsan $0$-hoz tart, ezért $F_k$ egyszerűen a $\varphi^k/\sqrt5$-höz legközelebbi egész, és $F_{k+1}/F_k\to\varphi$!</p>
  <p class="takeaway"><b>Minden lineáris rekurzió megoldható így</b>Elég a szabályt egy mátrixba csomagolni, és a sajátértékei azonnal kiadják a növekedési ütemet.</p>
  <span class="folio">48</span>
</section>

<section class="pg chap" data-name="2.5 · Lépésenként megoldott feladatok">
  <p class="kicker">2.5, kidolgozott feladatok</p>
  <h2>Rekurziók mátrixszal: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Számítsd ki a 10. Fibonacci-számot közvetlenül a Binet-képlettel!</b><br>
    <i>1. lépés (főtag):</i> $\varphi^{10}=(1{,}618034)^{10}\approx122{,}992$. Elosztva $\sqrt5\approx2{,}23607$-tel: $\mathbf{55{,}0036}$.<br>
    <i>2. lépés (korrekciós tag):</i> $(1-\varphi)^{10}/{\sqrt5}=(-0{,}618034)^{10}/\sqrt5\approx+0{,}0036$.<br>
    <i>3. lépés (különbség):</i> $55{,}0036-0{,}0036=\mathbf{55}$ — pontosan $F_{10}$! (A 34 után 55 jön!)</li>
    <li><b>Új rekurzió: $g_{k+1}=g_k+2g_{k-1}$, kezdés $g_0=0,\; g_1=1$.</b> Keresd meg a zárt képletet mátrixszal!<br>
    <i>1. lépés (mátrix és sajátértékek):</i> $G=\left(\begin{smallmatrix}1&2\\1&0\end{smallmatrix}\right)$. Nyom $1$, det $-2\implies \lambda^2-\lambda-2=(\lambda-2)(\lambda+1)=0\implies \mathbf{\lambda_1=2,\; \lambda_2=-1}$.<br>
    <i>2. lépés (sajátvektorok és felbontás):</i> $v_1=\binom{2}{1}$, $v_2=\binom{-1}{1}$. $\binom{1}{0}=\frac{1}{3}v_1-\frac{1}{3}v_2$.<br>
    <i>3. lépés (zárt képlet és próba):</i> $g_k=\mathbf{\frac{1}{3}(2^k-(-1)^k)}$. Próba: $k=0\dots5$-re $0,1,1,3,5,11$ — stimmel ($3+2\cdot1=5$, $5+2\cdot3=11$)!</li>
  </ol>
  <p class="takeaway"><b>A domináns gyök a növekedés</b>Míg Fibonacci $\approx1{,}618$-szeresére nő lépésenként, a $g_k$ sorozat megduplázódik ($\lambda_1=2$).</p>
  <span class="folio">49</span>
</section>

<section class="pg chap" data-name="2.6 · Markov-mátrixok: miért mindig sajátérték az 1?">
  <p class="kicker">2.6, Markov-mátrixok</p>
  <h2>Miért mindig sajátérték a $\lambda_1 = 1$?</h2>
  <p class="dropcap">Sok folyamatban a teljes mennyiség megmarad, csak átrendeződik: lakosság költözik város és vidék között, vevők váltanak márkát, vagy egy szörföző kattintgat weblapok között. Az ilyen átmeneteket <i>Markov-mátrix</i> írja le: minden eleme $\ge0$, és <b>minden oszlopának összege pontosan $1$</b>.</p>
  <div class="formula">$$\sum_{i} K_{ij} = 1 \;\Longrightarrow\; (1, 1, \dots, 1)(K - I) = 0 \;\Longrightarrow\; \lambda_1 = 1$$</div>
  <p><b>Bizonyítsuk be, hogy $\lambda_1=1$ mindig sajátérték!</b> Vonjunk ki $1$-et minden főátlóbeli elemből ($K-I$). Ekkor $K-I$ minden oszlopának összege $1-1=0$! Vagyis ha összeadjuk $K-I$ összes sorát, pontosan a nullsort kapjuk: a sorok lineárisan összefüggők, tehát $\det(K-I)=0$ — így $\mathbf{\lambda_1=1}$ garantáltan sajátérték!</p>
  <p><b>És miért nem lehet $|\lambda_i|\gt 1$?</b> Mert ha lenne $|\lambda|\gt 1$ sajátérték, akkor $K^k$ elemei minden határon túl megnőnének — holott $K^k$ is Markov-mátrix, minden eleme $0$ és $1$ között marad! Ezért minden más sajátértékre $|\lambda_i|\le 1$.</p>
  <p class="takeaway"><b>Az egyensúly neve sajátvektor</b>A $\lambda_1=1$-hez tartozó (összegre $1$-re normált) $v_1$ sajátvektor az a stacionárius eloszlás, amely többé nem változik: $Kv_1=v_1$.</p>
  <span class="folio">50</span>
</section>

<section class="pg chap" data-name="2.6 · Város és vidék: egyensúly és felezési idő">
  <p class="kicker">2.6, vándorlási egyensúly</p>
  <h2>Város és vidék: merre és milyen gyorsan?</h2>
  <p class="dropcap">Képzelj el egy országot, ahol évente a városlakók $10\%$-a vidékre költözik ($90\%$ marad), a vidékiek $20\%$-a pedig városba ($80\%$ marad). Az éves átmenet mátrixa $K=\left(\begin{smallmatrix}0{,}9&0{,}2\\0{,}1&0{,}8\end{smallmatrix}\right)$ — mindkét oszlop összege $1$!</p>
  <figure class="fig">${markov}<figcaption>Ha mindenki városból indul, 1 év után (0,90; 0,10), 10 év után (0,68; 0,32), végül a (2/3; 1/3) egyensúlyba áll be.</figcaption></figure>
  <p><b>1. Sajátértékek egy pillanat alatt:</b> Markov-mátrix, tehát $\lambda_1=1$ biztos! A nyom $0{,}9+0{,}8=1{,}7$, így a másik sajátérték kivonással $\mathbf{\lambda_2=0{,}7}$.</p>
  <p><b>2. Sajátvektorok:</b> $(K-I)=\left(\begin{smallmatrix}-0{,}1&0{,}2\\0{,}1&-0{,}2\end{smallmatrix}\right)\implies 0{,}1x=0{,}2y\implies v_1=\mathbf{(2/3,\; 1/3)}$ (évente ugyanannyian mennek el, ahányan jönnek!). $\lambda_2=0{,}7$-hez $v_2=(1,-1)$ (nulla összegű eltérés).</p>
  <div class="formula">$$u_k = \begin{pmatrix}2/3\\ 1/3\end{pmatrix} + \frac{1}{3}\,(0{,}7)^k \begin{pmatrix}1\\ -1\end{pmatrix}$$</div>
  <p>Ha mindenki városból indul ($u_0=(1,0)$): az eltérés évente $0{,}7$-szeresére csökken, tehát a felezési idő $\ln(0{,}5)/\ln(0{,}7)\approx\mathbf{1{,}94\;\text{év}}$! Tíz év után $0{,}7^{10}\approx0{,}028$, a megoszlás már $(0{,}68;\; 0{,}32)$.</p>
  <p class="takeaway"><b>A kezdet elfelejtődik</b>Pozitív Markov-mátrixnál a végállapot nem függ $u_0$-tól: ha mindenki vidékről indul, akkor is $2/3$ lesz a városi!</p>
  <span class="folio">51</span>
</section>

<section class="pg chap" data-name="2.6 · Google PageRank mint sajátvektor">
  <p class="kicker">2.6, hálózati rangsorolás</p>
  <h2>Google PageRank: a világ legdrágább sajátvektora</h2>
  <p class="dropcap">Hogyan dönti el egy keresőmotor, melyik weboldal a legfontosabb? A Google alapötlete egy hatalmas Markov-lánc! Képzelj el egy véletlen böngészőt, aki minden oldalon egyenlő eséllyel rákattint valamelyik kimenő linkre. Az oldal <i>PageRank</i>-ja az az arány, amennyi időt a böngésző hosszú távon ott tölt!</p>
  <figure class="fig">${pagerank}<figcaption>A 3. oldalra mindenki mutat, a 3. oldal pedig minden rangját továbbadja az 1.-nek — így 1. és 3. holtversenyben vezet (40–40%).</figcaption></figure>
  <p>Nézzük a fenti apró, 3 oldalas hálózatot! Az 1. oldal fele-fele arányban a 2.-ra és 3.-ra mutat; a 2. csak a 3.-ra; a 3. csak az 1.-re. Az átmeneti Markov-mátrix (oszlopösszegek $=1$):</p>
  <div class="formula">$$P = \begin{pmatrix}0 & 0 & 1\\ 0{,}5 & 0 & 0\\ 0{,}5 & 1 & 0\end{pmatrix},\qquad P\,x = 1\cdot x \;\Longrightarrow\; x = \begin{pmatrix}0{,}40\\ 0{,}20\\ 0{,}40\end{pmatrix}$$</div>
  <p>Ellenőrizzük $Px=x$-et! Az első sor $x_3=x_1$, a második $0{,}5 x_1=x_2$. Mivel $x_1+x_2+x_3=1$, adódik $2{,}5 x_1=1\implies x_1=0{,}40,\; x_2=0{,}20,\; x_3=0{,}40$! Milliárdnyi oldalnál a gépek nem determinánst számolnak, hanem egyszerűen $P^k x_0$-t szoroznak (hatványmódszer, 43. lap)!</p>
  <p class="takeaway"><b>A minőségi link számít</b>Az 1. oldalra csak egyetlen link mutat (a 3.-ról), mégis 40%-ot kap — mert egy fontos oldal ajánlja!</p>
  <span class="folio">52</span>
</section>

<section class="pg chap" data-name="2.6 · Lépésenként megoldott feladatok">
  <p class="kicker">2.6, kidolgozott feladatok</p>
  <h2>Markov-láncok: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Időjárás-modell: $M=\left(\begin{smallmatrix}0{,}8&0{,}4\\0{,}2&0{,}6\end{smallmatrix}\right)$ (napos/esős).</b> Ha ma napos ($80\%$-kal holnap is napos), ha esős ($40\%$-kal holnap napos). Mi a hosszú távú arány és a lecsengési tényező?<br>
    <i>1. lépés (sajátértékek):</i> Markov-mátrix $\implies \mathbf{\lambda_1=1}$. Nyom $0{,}8+0{,}6=1{,}4\implies \mathbf{\lambda_2=0{,}4}$.<br>
    <i>2. lépés (stacionárius sajátvektor):</i> $(M-I)=\left(\begin{smallmatrix}-0{,}2&0{,}4\\0{,}2&-0{,}4\end{smallmatrix}\right)\implies x=2y\implies \mathbf{(2/3,\; 1/3)}$.<br>
    <i>3. lépés (sebesség):</i> Mivel $\lambda_2=0{,}4$, már $2$ nap után $0{,}4^2=16\%$, $5$ nap után alig $1\%$ marad a mai időjárás hatásából!</li>
    <li><b>Szimmetrikus Markov-mátrix: $\left(\begin{smallmatrix}0{,}8&0{,}2\\0{,}2&0{,}8\end{smallmatrix}\right)$.</b> Mi az egyensúlya számolás nélkül, és mi $\lambda_2$?<br>
    <i>1. lépés (szimmetria):</i> Mindkét irányban pontosan $20\%$ vándorol át, tehát egyensúlyban egyenlők: $\mathbf{(0{,}5;\; 0{,}5)}$!<br>
    <i>2. lépés ($\lambda_2$):</i> Nyom $1{,}6\implies \lambda_2=1{,}6-1=\mathbf{0{,}6}$.</li>
  </ol>
  <p class="takeaway"><b>Kétirányú szimmetria = egyenlő eloszlás</b>Ha a sorösszegek is $1$-ek (duplán sztochasztikus mátrix), a stacionárius állapot mindig az egyenletes eloszlás.</p>
  <span class="folio">53</span>
</section>

<section class="pg chap" data-name="2. fejezet · Összekötő feladat">
  <p class="kicker">2. fejezet, összekötő feladat</p>
  <h2>A fejezet eszközei egyetlen feladatban</h2>
  <p class="dropcap">Fogjuk össze minden eszközünket a 35. lap $C=\left(\begin{smallmatrix}3&1\\2&4\end{smallmatrix}\right)$ mátrixán! Számoljuk ki lépésről lépésre a sajátértékeit, sajátvektorait, az $S\Lambda S^{-1}$ felbontását, majd adjunk zárt képletet $C^k\binom{3}{0}$-ra — és ellenőrizzük $k=0, 1, 2$-re!</p>
  <ol class="steps">
    <li><b>1. Karakterisztikus egyenlet:</b> $\text{tr}(C)=7$, $\det C=10\implies \lambda^2-7\lambda+10=0\implies \mathbf{\lambda_1=5,\; \lambda_2=2}$.</li>
    <li><b>2. Sajátvektorok és $S, S^{-1}$:</b> A 36. lap alapján $v_1=\binom{1}{2}$ és $v_2=\binom{1}{-1}$, így $S=\left(\begin{smallmatrix}1&1\\2&-1\end{smallmatrix}\right)$ ($\det S=-3$). Az 1. fejezet $2\times2$-es inverzképletével:
    $$S^{-1}=\frac{1}{-3}\begin{pmatrix}-1&-1\\-2&1\end{pmatrix}=\frac{1}{3}\begin{pmatrix}1&1\\2&-1\end{pmatrix}$$</li>
    <li><b>3. Kezdővektor felbontása ($c=S^{-1}\binom{3}{0}$):</b> $c=\frac{1}{3}\left(\begin{smallmatrix}1&1\\2&-1\end{smallmatrix}\right)\binom{3}{0}=\binom{1}{2}$, vagyis $\binom{3}{0}=1\cdot\binom{1}{2}+2\cdot\binom{1}{-1}$!</li>
    <li><b>4. Zárt képlet és próba:</b> $C^k\binom{3}{0}=\mathbf{5^k\binom{1}{2}+2^k\binom{2}{-2}}$.<br>
    • $k=0$: $(1,2)+(2,-2)=(3,0)$ ✓ &nbsp; • $k=1$: $(5,10)+(4,-4)=(9,6)=C\binom{3}{0}$ ✓ &nbsp; • $k=2$: $(25,50)+(8,-8)=(33,42)=C\binom{9}{6}$ ✓!</li>
  </ol>
  <p class="takeaway"><b>Az egész fejezet egyetlen képletben</b>Minden nagy rendszer — rekurzió, lengés, Markov-lánc — pontosan erre a négy lépésre épül.</p>
  <span class="folio">54</span>
</section>

<section class="pg chap" data-name="2. fejezet · Áttekintő táblázat">
  <p class="kicker">2. fejezet, áttekintés</p>
  <h2>Mátrixtípusok és sajátértékeik</h2>
  <p class="dropcap">Ebben a táblázatban együtt látod a hat legfontosabb mátrixtípust, sajátértékeik és sajátvektoraik kulcstulajdonságait.</p>
  <table class="mtab">
    <thead><tr><th>Mátrixtípus</th><th>Sajátértékek ($\lambda$)</th><th>Sajátvektorok / megjegyzés</th></tr></thead>
    <tbody>
      <tr><td><b>Szimmetrikus</b> ($A^T=A$)</td><td>mindig valósak</td><td>merőlegesek ($A=Q\Lambda Q^T$)</td></tr>
      <tr><td><b>Pozitív definit</b></td><td>minden $\lambda_i\gt0$</td><td>$x^TAx\gt0$, stabil völgy</td></tr>
      <tr><td><b>Forgatás</b> ($R(\theta)$)</td><td>$e^{\pm i\theta}$, $|\lambda|=1$</td><td>komplexek, nincs valós irány</td></tr>
      <tr><td><b>Vetítés</b> ($P^2=P$)</td><td>csak $1$ és $0$</td><td>$1$: a képen; $0$: merőleges</td></tr>
      <tr><td><b>Markov</b> (oszlop $=1$)</td><td>$\lambda_1=1$, $|\lambda_i|\le1$</td><td>$v_1$: stacionárius egyensúly</td></tr>
      <tr><td><b>Nyírás</b> (hiányos)</td><td>kétszeres $\lambda=1$</td><td>csak 1 irány, nem diag.</td></tr>
    </tbody>
  </table>
  <p><b>Négy örök szabály:</b> (1) $\sum\lambda_i=\text{tr}(A)$; (2) $\prod\lambda_i=\det A$; (3) $A=S\Lambda S^{-1}\implies A^k=S\Lambda^k S^{-1}$; (4) $du/dt=Au\implies u(t)=\sum c_i e^{\lambda_i t}v_i$.</p>
  <p class="takeaway"><b>A következő kérdés</b>Mi van, ha a mátrix nem is négyzetes ($m\times n$)? Ehhez jön a 3. fejezet: a négy alapvető altér!</p>
  <span class="folio">55</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 2. fejezet">
  <p class="kicker">2. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Sajátvektor és sajátérték.</b> $Av=\lambda v$ ($v\ne0$): az irány, amelyet $A$ nem fordít el, csak $\lambda$-szorosára nyújt.</li>
    <li><b>Karakterisztikus egyenlet.</b> $\det(A-\lambda I)=0$. Összegük mindig a nyom, szorzatuk a determináns.</li>
    <li><b>Szimmetria és energia.</b> Ha $A^T=A$, a sajátértékek valósak és a sajátvektorok merőlegesek; ha minden $\lambda_i\gt0$, pozitív definit.</li>
    <li><b>Diagonalizálás.</b> $A=S\Lambda S^{-1}\implies A^k=S\Lambda^k S^{-1}$ és $u(t)=\sum c_i e^{\lambda_i t}v_i$. Sok lépés után a legnagyobb $|\lambda_1|$ iránya uralkodik.</li>
    <li><b>Fibonacci és Markov.</b> A rekurzió sajátértéke az aranymetszés ($\varphi$); Markov-mátrixnál $\lambda_1=1$ az egyensúly, a többi a sebesség.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$ mátrixot az $(1,-1)$ vektorral indítod. Hová tart? Miért nem az $(1,1)$ felé?</li>
      <li>Mennyi a $90^\circ$-os forgatás nyoma és determinánsa? Miért nem létezhet két valós szám, amelynek ennyi az összege és a szorzata?</li>
      <li>Miért biztos, hogy egy szinguláris mátrix ($\det A=0$) nem lehet pozitív definit?</li>
      <li>Ha egy Markov-mátrix második sajátértéke $0{,}99$ helyett $0{,}50$, melyik rendszer éri el gyorsabban az egyensúlyt?</li>
    </ol>
  </div>
  <span class="folio">56</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (2. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Itt ugyanazt a mátrixot alkalmazzuk egymás után. A vörös nyíl a $k$-adik lépés, a pontok az előzők, az arany szaggatott a domináns sajátirány.</p>
  <ol class="steps">
    <li><b>Nyújtás.</b> Vidd a $k$-t nulláról fölfelé. A nyíl néhány lépés alatt ráfordul az aranyvonalra ($(1,1)$), és onnan csak $3$-szorosára nő minden lépésben.</li>
    <li><b>Fibonacci.</b> $k=8$-nál a vektor $(34,21)$. A hányadosuk $1{,}619$ — már két tizedesre az aranymetszés!</li>
    <li><b>Markov.</b> Tíz lépés után $(0{,}68;\; 0{,}32)$. A nyíl alig változik, elérte a $(2/3;\; 1/3)$ stacionárius sajátvektort.</li>
    <li><b>Forgatás.</b> A nyíl körbejár, és négy lépés után visszaér. Nincs valós sajátirány, amelyre ráállhatna.</li>
  </ol>
  <p>Aztán rontsd el! A Nyújtásnál a $b$-t és a $c$-t vidd egyszerre nullához közel. A két sajátérték összeér ($2$ és $2$), és a nyíl egyre lassabban talál irányt.</p>
  <p class="takeaway"><b>Mi dönti el a sebességet?</b>A két sajátérték aránya ($|\lambda_2/\lambda_1|$). Ha a kisebbik fele a nagyobbiknak, minden lépés felezi a hibát.</p>
  <span class="folio">57</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A hatványok">
  <div class="demo-head"><h3>A hatványok</h3><span>húzd a csúszkákat</span></div>
  <div class="demo" data-demo="strang-b">
    <div class="dcv"><canvas aria-label="A mátrix hatványai: a vektor lépései és a sajátvektorok"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész példák">
        <button class="chip on" type="button" data-preset="stretch">Nyújtás</button>
        <button class="chip" type="button" data-preset="fib">Fibonacci</button>
        <button class="chip" type="button" data-preset="markov">Markov</button>
        <button class="chip" type="button" data-preset="rotate">Forgatás</button>
      </div>
      <div class="rowc"><label for="sb-a">a</label><input id="sb-a" type="range" data-k="a" min="-2" max="2" step="0.05" value="2"><span class="val" data-v="a">2,00</span></div>
      <div class="rowc"><label for="sb-b">b</label><input id="sb-b" type="range" data-k="b" min="-2" max="2" step="0.05" value="1"><span class="val" data-v="b">1,00</span></div>
      <div class="rowc"><label for="sb-c">c</label><input id="sb-c" type="range" data-k="c" min="-2" max="2" step="0.05" value="1"><span class="val" data-v="c">1,00</span></div>
      <div class="rowc"><label for="sb-d">d</label><input id="sb-d" type="range" data-k="d" min="-2" max="2" step="0.05" value="2"><span class="val" data-v="d">2,00</span></div>
      <div class="rowc"><label for="sb-k">lépések (k)</label><input id="sb-k" type="range" data-k="k" min="0" max="10" step="1" value="4"><span class="val" data-v="k">4</span></div>
      <div class="readout"><span>sajátértékek: <b data-eig>—</b></span><span>v<sub>k</sub> $=$ <b data-vk>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Vörös nyíl: a k-adik lépés. Pontok: az előző lépések. Arany szaggatott: a domináns irány.</p>
  <span class="folio">58</span>
</section>
`,2);
}
