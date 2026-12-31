'use strict';
/* II. kötet (Strang), 3. fejezet: A négy altér (mély, tanító változat, 28 lap: 59–86. lap).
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

/* 59. lap: nyitó – Strang borítótérképe: R^n (sortér + nulltér) -> R^m (oszloptér + bal nulltér) */
const nyito=(()=>{
 return svg('Strang nagy térképe: balra az R^n térben a merőleges sortér és nulltér, jobbra az R^m térben a merőleges oszloptér és bal oldali nulltér',
  `${doboz(14,196)}${doboz(270,196)}${cim(26,'BEMENET: ℝⁿ')}${cim(282,'KIMENET: ℝᵐ')}`+
  /* bal: sortér és nulltér merőleges dobozok 0-ban találkozva */
  `<polygon points="44,44 134,44 122,82 32,82" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.4"/>`+
  `<polygon points="122,82 198,94 186,132 110,120" style="fill:#8c1d1d;fill-opacity:.18;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<circle cx="122" cy="82" r="3.4" fill="#3a2c1c"/>`+
  `${fl(83,61,'sortér C(Aᵀ)','middle')}${ft(83,75,'dim = r','middle')}`+
  `${fl(154,108,'N(A)','middle')}${ft(154,121,'dim = n − r','middle')}`+
  /* jobb: oszloptér és bal oldali nulltér */
  `<polygon points="298,44 394,44 382,82 286,82" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.4"/>`+
  `<polygon points="382,82 444,96 432,132 370,118" style="fill:#8c1d1d;fill-opacity:.18;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<circle cx="382" cy="82" r="3.4" fill="#3a2c1c"/>`+
  `${fl(340,61,'oszloptér C(A)','middle')}${ft(340,75,'dim = r','middle')}`+
  `${fl(408,108,'N(Aᵀ)','middle')}${ft(408,121,'dim = m − r','middle')}`+
  /* középső nyilak A */
  `${nyil(138,60,288,60,'#a87420',2.2)}${fl(240,52,'A (1–1)','middle')}`+
  `${nyil(176,108,376,84,'#8c1d1d',1.6)}${ft(240,109,'Ax = 0','middle')}`)})();

/* 60. lap: R^2 és R^3 összes altere */
const alterek=(()=>{
 return svg('A sík háromféle altere: csak az origó, egy origón átmenő egyenes, vagy az egész sík; térben ugyanez plusz egy origón átmenő sík',
  `${doboz(10,148)}${doboz(166,148)}${doboz(322,148)}${cim(22,'0 DIMENZIÓ')}${cim(178,'1 DIMENZIÓ')}${cim(334,'2 DIMENZIÓ (ℝ³-BAN)')}`+
  /* 0D */
  `<path class="fax" d="M24 88H146M84 128V38"/><circle cx="84" cy="88" r="4.5" fill="#8c1d1d"/>`+
  `${ft(84,137,'csak az origó {0}','middle')}`+
  /* 1D */
  `<path class="fax" d="M180 88H302M240 128V38"/><path d="M192 120L288 56" style="stroke:#8c1d1d;stroke-width:2.4"/>`+
  `<circle cx="240" cy="88" r="3" fill="#3a2c1c"/>`+
  `${ft(240,137,'origón átmenő egyenes','middle')}`+
  /* 2D sík R^3-ban */
  `<polygon points="342,96 410,64 452,82 384,114" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.6"/>`+
  `<circle cx="397" cy="89" r="3" fill="#8c1d1d"/>`+
  `${nyil(397,89,426,75,'#8c1d1d',1.7)}${nyil(397,89,418,98,'#3a2c1c',1.7)}`+
  `${ft(396,137,'origón átmenő sík','middle')}`)})();

/* 61. lap: ellenpéldák – mi NEM altér? */
const ellenp=(()=>{
 return svg('Három halmaz, amely nem altér: eltolt egyenes (nincs benne az origó), első síknegyed (mínusz egy kilép), két tengely uniója (összegük kilép)',
  `${doboz(10,148)}${doboz(166,148)}${doboz(322,148)}${cim(22,'ELTOLT EGYENES ✗')}${cim(178,'ELSŐ NEGYED ✗')}${cim(334,'KÉT TENGELY UNIÓJA ✗')}`+
  /* 1: eltolt */
  `<path class="fax" d="M22 96H146M72 128V38"/><path d="M28 84L138 42" style="stroke:#8c1d1d;stroke-width:2"/>`+
  `<circle cx="72" cy="96" r="3.4" style="fill:#fff;stroke:#3a2c1c;stroke-width:1.4"/>`+
  `${ft(84,137,'(0, 0) nincs benne','middle')}`+
  /* 2: első síknegyed */
  `<rect x="236" y="40" width="66" height="52" style="fill:#a87420;fill-opacity:.2"/>`+
  `<path class="fax" d="M180 92H302M236 128V38"/>`+
  `${nyil(236,92,272,62,'#3a2c1c',1.8)}${nyil(236,92,200,122,'#8c1d1d',1.8)}`+
  `${ft(240,137,'−1·v kilép belőle','middle')}`+
  /* 3: két tengely uniója */
  `<path d="M336 96H456M386 128V38" style="stroke:#a87420;stroke-width:2.5"/>`+
  `${nyil(386,96,424,96,'#3a2c1c',1.8)}${nyil(386,96,386,58,'#3a2c1c',1.8)}`+
  `${nyil(386,96,424,58,'#8c1d1d',2)}`+
  `${ft(396,137,'(1,0)+(0,1) = (1,1) kilép','middle')}`)})();

/* 63. lap: oszloptér C(D) és megoldhatóság D = [[2,4],[1,2]] */
const oszlop=(()=>{
 return svg('A 2 4, 1 2 mátrix két oszlopa egyetlen egyenesre esik: a rajta lévő (2, 1) elérhető, a külső (1, 1) elérhetetlen',
  `${doboz(14,452)}${cim(26,'OSZLOPTÉR C(D): AZ ÖSSZES OSZLOPKOMBINÁCIÓ (D = [2 4 ; 1 2])')}`+
  `<path class="fax faxa" d="M46 118H286M106 134V34"/>`+
  `<path d="M56 143L276 33" style="stroke:#a87420;stroke-width:2.4"/>`+
  `${nyil(106,118,166,88,'#8c1d1d',2.2)}${nyil(106,118,226,58,'#a87420',1.8)}`+
  `<circle cx="136" cy="88" r="3.6" fill="#3a2c1c"/>`+
  `${fl(172,96,'(2, 1) ∈ C(D) ✓')}${fl(232,64,'(4, 2)')}${fl(136,78,'(1, 1) ∉ C(D) ✗','end')}`+
  /* jobb szöveg */
  `${fl(304,58,'Ax = b megoldható')}`+
  `${fl(304,76,'⇔ b ∈ C(A)')}`+
  `${ft(304,102,'(2, 1) = 1·c₁ + 0·c₂')}`+
  `${ft(304,119,'(1, 1)-re nincs x!')}`)})();

/* 64. lap: téglalap mátrixok 3x2 (sík R^3-ban) és 2x3 (egész R^2) */
const teglalap=(()=>{
 return svg('Balra egy 3x2-es mátrix két oszlopa egy síkot feszít ki a térben, jobbra egy 2x3-as mátrix három oszlopa betölti az egész síkot',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'3×2 MÁTRIX: SÍK ℝ³-BAN')}${cim(256,'2×3 MÁTRIX: EGÉSZ ℝ²')}`+
  /* bal: 3D sík */
  `<polygon points="48,104 134,58 196,76 110,122" style="fill:#a87420;fill-opacity:.2;stroke:#a87420;stroke-width:1.4"/>`+
  `${nyil(118,92,162,70,'#8c1d1d',2)}${nyil(118,92,148,102,'#3a2c1c',2)}`+
  `${fl(166,68,'(1,1,0)')}${fl(152,110,'(0,1,1)')}${ft(122,136,'b₁ − b₂ + b₃ = 0 sík','middle')}`+
  /* jobb: 2x3: 3 vektor a síkban */
  `<rect x="256" y="34" width="198" height="88" rx="3" style="fill:#a87420;fill-opacity:.1"/>`+
  `<path class="fax faxa" d="M268 106H444M314 126V38"/>`+
  `${nyil(314,106,356,106,'#8c1d1d',2)}${nyil(314,106,396,68,'#a87420',2)}${nyil(314,106,356,68,'#3a2c1c',2)}`+
  `${fl(360,101,'(1,0)')}${fl(399,66,'(2,1)')}${fl(352,60,'(1,1)','end')}${ft(355,136,'3 vektor a síkban → C(B) = ℝ²','middle')}`)})();

/* 67. lap: RREF pivot és szabad oszlopok (Strang 3.2 klasszikus 3x4 mátrix) */
const rref=(()=>{
 return svg('A 3x4-es mátrix redukált lépcsős alakja: az 1. és 3. oszlop pivot, a 2. és 4. szabad, amiből két speciális megoldás adódik',
  `${doboz(14,452)}${cim(26,'REDUKÁLT LÉPCSŐS ALAK R: PIVOT ÉS SZABAD OSZLOPOK (r = 2)')}`+
  /* bal: R mátrix kiemelt oszlopokkal */
  `<rect x="44" y="42" width="28" height="72" rx="3" style="fill:#8c1d1d;fill-opacity:.16;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `<rect x="108" y="42" width="28" height="72" rx="3" style="fill:#8c1d1d;fill-opacity:.16;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `<rect x="76" y="42" width="28" height="72" rx="3" style="fill:#a87420;fill-opacity:.16;stroke:#a87420;stroke-width:1.1;stroke-dasharray:3 2"/>`+
  `<rect x="140" y="42" width="28" height="72" rx="3" style="fill:#a87420;fill-opacity:.16;stroke:#a87420;stroke-width:1.1;stroke-dasharray:3 2"/>`+
  `${[['1','2','0','−2'],['0','0','1','2'],['0','0','0','0']].map((r,i)=>r.map((v,j)=>fl(58+j*32,60+i*22,v,'middle')).join('')).join('')}`+
  `${ft(58,128,'P','middle')}${ft(90,128,'sz','middle')}${ft(122,128,'P','middle')}${ft(154,128,'sz','middle')}`+
  /* jobb: két speciális megoldás */
  `${fl(200,54,'Pivot: x₁, x₃ (r = 2)  ·  Szabad: x₂, x₄')}`+
  `${ft(200,76,'1. x₂ = 1, x₄ = 0  ⇒  s₁ = (−2, 1, 0, 0)')}`+
  `${ft(200,96,'2. x₂ = 0, x₄ = 1  ⇒  s₂ = (2, 0, −2, 1)')}`+
  `<rect x="198" y="108" width="248" height="22" rx="3" style="fill:#8c1d1d;fill-opacity:.12;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `${fl(322,123,'N(A) = c₁ s₁ + c₂ s₂   (dim = 4 − 2 = 2)','middle')}`)})();

/* 74. lap: teljes megoldás x_p + N(A) és képe b = (4, 2) */
const teljes=(()=>{
 return svg('Balra a megoldások egyenese a nulltér eltolása az xp pontba, jobbra minden pont ugyanabba a b = (4, 2) vektorba érkezik',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'MEGOLDÁSOK: xₚ + N(A)')}${cim(256,'A KÉP: MIND UGYANAZ A b')}`+
  `<path class="fax faxa" d="M30 112H214M106 134V36"/>`+
  `<path d="M40 79L184 143" style="stroke:#3a2c1c;stroke-width:1.6;stroke-dasharray:5 3"/>`+
  `<path d="M40 53L184 117" style="stroke:#8c1d1d;stroke-width:2.1;stroke-dasharray:5 3"/>`+
  `${nyil(106,112,106,82,'#a87420',2.1)}${nyil(106,112,62,92,'#3a2c1c',1.8)}`+
  `<circle cx="106" cy="82" r="3.4" fill="#8c1d1d"/><circle cx="62" cy="63" r="3.4" fill="#8c1d1d"/>`+
  `${fl(112,81,'xₚ = (0,1)')}${fl(152,128,'N(A)')}${fl(68,54,'xₚ + xₙ')}`+
  /* jobb: C(D) és b = (4, 2) */
  `<path class="fax faxa" d="M262 112H452M312 134V36"/>`+
  `<path d="M270 133L442 47" style="stroke:#a87420;stroke-width:2;stroke-dasharray:5 3"/>`+
  `${nyil(312,112,412,62,'#8c1d1d',2.2)}<circle cx="412" cy="62" r="3.6" fill="#8c1d1d"/>`+
  `${fl(406,52,'b = (4, 2)','end')}${fl(282,132,'C(D)')}`)})();

/* 76. lap: mérnöki kitérő – 3 csúcsú, 3 élű áramköri hurok és incidencia-mátrix */
const graf=(()=>{
 return svg('Három csúcsú, három irányított élű áramköri háromszög: a nulltér a konstans feszültség (földelés kell), a bal oldali nulltér a zárt hurokáram',
  `${doboz(14,224)}${doboz(250,216)}${cim(26,'HÁROMSZÖG ÁRAMKÖR (3 CSÚCS, 3 ÉL)')}${cim(262,'A NÉGY ALTÉR JELENTÉSE')}`+
  /* 3 csúcs: 1 (bal lent), 2 (fent), 3 (jobb lent) */
  `<circle cx="64" cy="112" r="15" style="fill:#a87420;fill-opacity:.2;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<circle cx="126" cy="48" r="15" style="fill:#a87420;fill-opacity:.2;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<circle cx="188" cy="112" r="15" style="fill:#a87420;fill-opacity:.2;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `${fl(64,116,'1','middle')}${fl(126,52,'2','middle')}${fl(188,116,'3','middle')}`+
  `${nyil(75,100,115,59,'#8c1d1d',2)}${nyil(137,59,177,100,'#8c1d1d',2)}${nyil(80,112,171,112,'#a87420',2)}`+
  `${ft(78,74,'él 1')}${ft(160,74,'él 2')}${ft(126,128,'él 3','middle')}`+
  /* jobb: 4 jelentés */
  `${fl(264,52,'N(A) = c·(1,1,1):')}${ft(268,66,'konstans potenciál → földelés!')}`+
  `${fl(264,88,'N(Aᵀ) = c·(1,1,−1):')}${ft(268,102,'Kirchhoff-hurokáram!')}`+
  `${fl(264,122,'C(A): b₁ + b₂ − b₃ = 0')}${ft(268,136,'feszültségesés-huroktörvény')}`)})();

/* 79. lap: merőlegesség bizonyítása D = [[2,4],[1,2]] két térpárján */
const meroleges=(()=>{
 return svg('Balra a sortér (1, 2) és a nulltér (−2, 1) merőleges egymásra, jobbra az oszloptér (2, 1) és a bal oldali nulltér (−1, 2) is merőleges',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'BEMENET ℝ²: C(Aᵀ) ⟂ N(A)')}${cim(256,'KIMENET ℝ²: C(A) ⟂ N(Aᵀ)')}`+
  /* bal: (1,2) arany, (-2,1) vörös */
  `<path class="fax faxa" d="M32 106H212M114 134V36"/>`+
  `${nyil(114,106,144,46,'#a87420',2.2)}${nyil(114,106,54,76,'#8c1d1d',2.2)}`+
  `<path d="M119 96L109 91L104 101" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/>`+
  `${fl(148,52,'sortér (1,2)')}${fl(64,66,'N(A) (−2,1)','middle')}${ft(114,136,'(1,2)·(−2,1) = 0','middle')}`+
  /* jobb: (2,1) arany, (-1,2) vörös */
  `<path class="fax faxa" d="M262 106H452M336 134V36"/>`+
  `${nyil(336,106,396,76,'#a87420',2.2)}${nyil(336,106,306,46,'#8c1d1d',2.2)}`+
  `<path d="M346 101L341 91L331 96" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/>`+
  `${fl(396,68,'C(A) (2,1)','middle')}${fl(344,50,'N(Aᵀ) (−1,2)')}${ft(356,136,'(2,1)·(−1,2) = 0','middle')}`)})();

/* 80. lap: sortér -> oszloptér 1-1 megfeleltetés */
const bijekcio=(()=>{
 return svg('A mátrix a sortér minden vektorát egy-egyértelműen az oszloptérbe viszi, míg a nulltér minden vektorát a nullába küldi',
  `${doboz(14,452)}${cim(26,'A SORTÉRBŐL AZ OSZLOPTÉRBE: A INVERTÁLHATÓ!  (x = xᵣ + xₙ)')}`+
  `<rect x="34" y="42" width="124" height="40" rx="4" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.4"/>`+
  `<rect x="34" y="92" width="124" height="36" rx="4" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `${fl(96,60,'sortér C(Aᵀ)','middle')}${ft(96,74,'xᵣ (egyetlen!)','middle')}`+
  `${fl(96,114,'nulltér N(A): xₙ','middle')}`+
  `<rect x="322" y="42" width="124" height="40" rx="4" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.4"/>`+
  `<circle cx="384" cy="110" r="14" style="fill:#8c1d1d;fill-opacity:.16;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `${fl(384,60,'oszloptér C(A)','middle')}${ft(384,74,'b = A xᵣ','middle')}`+
  `${fl(384,114,'0','middle')}`+
  `${nyil(164,62,316,62,'#a87420',2.2)}${fl(240,54,'egy-egyértelmű!','middle')}`+
  `${nyil(164,110,364,110,'#8c1d1d',1.8)}${ft(240,103,'A xₙ = 0 (eltűnik)','middle')}`)})();

KV.lapok('strang',String.raw`
<section class="pg chap" data-name="3. fejezet · A négy altér">
  <p class="kicker">3. fejezet, a négy alapvető altér</p>
  <h2>A négy altér</h2>
  <p class="dropcap">Eddig szinte mindig négyzetes ($n\times n$-es) mátrixokkal dolgoztunk. A valódi adatoknál viszont a mátrixok ritkán négyzetesek: több mérés van, mint ismeretlen ($m\gt n$), vagy több változó, mint egyenlet ($n\gt m$). Minden $m\times n$-es mátrix négy teret határoz meg!</p>
  <figure class="fig">${nyito}<figcaption>Strang könyvének borítóképe: balra a bemenet két merőleges tere (sortér és nulltér), jobbra a kimenet két merőleges tere (oszloptér és bal oldali nulltér).</figcaption></figure>
  <p>Ez a kép a lineáris algebra csúcsa — <i>a lineáris algebra alaptétele</i>. Egyetlen ábrán mutatja meg, mely jobb oldalak érhetők el ($C(A)$), mi vész el ($N(A)$), hogyan épül fel minden megoldás ($x_p+x_n$), és miért pontosan merőleges a két-két tér egymásra.</p>
  <p>Ebben a fejezetben az alapoktól építjük fel mind a négy teret: az alterek definíciójától, a redukált lépcsős alaktól ($R$) és a bázistól eljutunk a teljes megoldásig, a villamos hálózatok incidencia-mátrixáig és a merőlegesség bizonyításáig.</p>
  <span class="folio">59</span>
</section>

<section class="pg chap" data-name="3.1 · Vektorterek és alterek">
  <p class="kicker">3.1, vektorterek és alterek</p>
  <h2>Mi az altér?</h2>
  <p class="dropcap">Egy $n$-dimenziós vektortér ($\mathbb{R}^n$) az összes $n$-elemű oszlopvektor halmaza. Egy benne lévő $S$ részhalmazt akkor hívunk <i>altérnek</i>, ha az összeadással és a számmal szorzással <b>soha nem lehet kilépni belőle</b>:</p>
  <div class="formula">$$u, v \in S \;\Longrightarrow\; c\,u + d\,v \in S \qquad (\text{minden } c, d \in \mathbb{R}\text{-re})$$</div>
  <figure class="fig">${alterek}<figcaption>Minden altér tartalmazza az origót (válassz c = d = 0-t!), és „egyenes” — nem görbül, nincs éle vagy határa.</figcaption></figure>
  <p>Nézzük meg, milyen alterek léteznek a síkban ($\mathbb{R}^2$)! Mindössze háromféle: (1) maga az origó $\{(0,0)\}$ ($0$-dimenziós); (2) bármely <i>origón átmenő</i> egyenes ($1$-dimenziós); (3) az egész sík $\mathbb{R}^2$ ($2$-dimenziós).</p>
  <p>Három dimenzióban ($\mathbb{R}^3$) négyféle van: az origó, egy origón átmenő egyenes, egy origón átmenő sík, vagy az egész $\mathbb{R}^3$. Minden altérben kötelezően benne van a nullvektor — ha $u\in S$, akkor $0\cdot u = 0\in S$!</p>
  <p class="takeaway"><b>Egyetlen próba elég</b>Az „összeadásra zárt” és „szorzásra zárt” szabály együtt egyetlen feltétel: minden $cu+dv$ lineáris kombináció maradjon $S$-ben.</p>
  <span class="folio">60</span>
</section>

<section class="pg chap" data-name="3.1 · Mi nem altér, és mi történik metszetkor?">
  <p class="kicker">3.1, ellenpéldák és metszet</p>
  <h2>Mi NEM altér — és mi marad altér?</h2>
  <p class="dropcap">Az altér fogalmát legjobban három klasszikus ellenpéldán lehet igazán megérteni. Mindháromnál más szabály sérül meg!</p>
  <figure class="fig">${ellenp}<figcaption>Balra hiányzik az origó. Középen a negatív skalár kilök. Jobbra két tengely összege az átlóba ugrik, ki a halmazból.</figcaption></figure>
  <ol class="steps">
    <li><b>Eltolt egyenes ($y=x+1$):</b> nem megy át az origón ($(0,0)$ nem megoldás), és két pont összege már az $y=x+2$ egyenesen van!</li>
    <li><b>Első síknegyed ($x\ge0,\; y\ge0$):</b> az origó benne van, és két vektor összege is benne marad — de $(-1)\cdot(1,1)=(-1,-1)$ kilép belőle!</li>
    <li><b>Az $x$- és $y$-tengely uniója:</b> szorzásra zárt, de $(1,0)+(0,1)=(1,1)$ már egyik tengelyen sincs rajta!</li>
  </ol>
  <p><b>Két altér metszete ($S\cap T$) viszont MINDIG altér!</b> Bizonyítás egy sorban: ha $u,v$ benne van $S$-ben is és $T$-ben is, akkor $cu+dv$ benne van $S$-ben (mert $S$ altér) és $T$-ben is (mert $T$ altér) — tehát benne van $S\cap T$-ben! Például két origón átmenő sík metszete $\mathbb{R}^3$-ban egy origón átmenő egyenes.</p>
  <p class="takeaway"><b>Metszet igen, unió majdnem sosem</b>Két altér uniója csak akkor altér, ha az egyik eleve tartalmazza a másikat.</p>
  <span class="folio">61</span>
</section>

<section class="pg chap" data-name="3.1 · Lépésenként megoldott feladatok">
  <p class="kicker">3.1, kidolgozott feladatok</p>
  <h2>Alterek: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Altér-e $\mathbb{R}^3$-ban $W_1=\{(x,y,z): x+2y-z=0\}$ és $W_2=\{(x,y,z): x+2y-z=3\}$?</b><br>
    <i>1. lépés ($W_1$):</i> Ha $u=(x_1,y_1,z_1)$ és $v=(x_2,y_2,z_2)$ eleget tesz a $=0$ egyenletnek, akkor $cu+dv$-re $(cx_1+dx_2)+2(cy_1+dy_2)-(cz_1+dz_2)=c\cdot0+d\cdot0=0$. Tehát $W_1$ <b>altér</b> (egy origón átmenő sík!).<br>
    <i>2. lépés ($W_2$):</i> Az origó $(0,0,0)$ esetén $0+0-0=0\ne3$, tehát $(0,0,0)\notin W_2$: <b>nem altér</b> (eltolt sík).</li>
    <li><b>Add meg a $P_1:\; x+y+z=0$ és $P_2:\; x-y=0$ síkok metszetét $\mathbb{R}^3$-ban!</b><br>
    <i>1. lépés (összekapcsolás):</i> A másodikból $y=x$. Írjuk be az elsőbe: $x+x+z=0\implies z=-2x$.<br>
    <i>2. lépés (paraméteres alak):</i> Minden közös pont $(x,x,-2x)=\mathbf{x\cdot(1,1,-2)}$ alakú.<br>
    <i>3. lépés (geometria):</i> Egy origón átmenő egyenes a $(1,1,-2)$ irányban — két altér metszete valóban altér!</li>
  </ol>
  <p class="takeaway"><b>Az origó-próba a leggyorsabb szűrő</b>Ha a nullvektor nincs a halmazban, egy másodperc alatt biztosan tudod, hogy nem altér.</p>
  <span class="folio">62</span>
</section>

<section class="pg chap" data-name="3.2 · Az oszloptér C(A) és megoldhatóság">
  <p class="kicker">3.2, az oszloptér</p>
  <h2>Amit a mátrix elő tud állítani: $C(A)$</h2>
  <p class="dropcap">Egy $m\times n$-es $A$ mátrixnak $n$ oszlopa van, mindegyik $\mathbb{R}^m$-ben él. Vegyük az oszlopok <b>összes lehetséges lineáris kombinációját</b>! Ez az <i>oszloptér</i>, jele $C(A)$ — és pontosan megegyezik az összes elérhető $Ax$ kimenet halmazával!</p>
  <figure class="fig">${oszlop}<figcaption>A D = (2 4; 1 2) mátrix két oszlopa egy irányba mutat, így C(D) egyetlen egyenes. Csak a rajta lévő b vektorokhoz van megoldás.</figcaption></figure>
  <div class="formula">$$\begin{aligned}C(A) &= \{A x : x \in \mathbb{R}^n\} \subset \mathbb{R}^m,\\ Ax=b\text{ megoldható} &\;\Longleftrightarrow\; b\in C(A)\end{aligned}$$</div>
  <p>Miért altér $C(A)$? Mert ha $b_1=Ax_1$ és $b_2=Ax_2$, akkor a linearitás miatt $cb_1+db_2=A(cx_1+dx_2)$ — az is az oszlopok egy kombinációja, tehát benne van $C(A)$-ban!</p>
  <p>Nézzük $D=\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$-n! A második oszlop $(4,2)=2\cdot(2,1)$, nem ad új irányt. Így $C(D)$ csupán a $(2,1)$ egyenese: $b=(2,1)$ elérhető ($x=(1,0)$), míg $b=(1,1)$ nincs a vonalon — semmilyen $x$-szel nem kaphatod meg!</p>
  <p class="takeaway"><b>Az egyenletrendszer geometriája</b>A „van-e megoldása $Ax=b$-nek?” kérdés szó szerint ugyanaz, mint hogy „benne van-e $b$ az $A$ oszlopterében?”.</p>
  <span class="folio">63</span>
</section>

<section class="pg chap" data-name="3.2 · Téglalap alakú mátrixok oszloptere">
  <p class="kicker">3.2, nem négyzetes mátrixok</p>
  <h2>Túl sok egyenlet vagy túl sok ismeretlen</h2>
  <p class="dropcap">Mi történik, ha $A$ nem négyzetes? Két nagyon eltérő eset jön elő, amely a mérnöki gyakorlatban nap mint nap felbukkan: a „magas, karcsú” ($m\gt n$) és a „széles, lapos” ($m\lt n$) mátrix.</p>
  <figure class="fig">${teglalap}<figcaption>Balra 3×2: két vektor legfeljebb egy síkot feszít ki ℝ³-ban, a legtöbb b elérhetetlen. Jobbra 2×3: három vektor könnyen betölti ℝ²-t.</figcaption></figure>
  <p><b>1. Túlhatározott ($3\times2$):</b> legyen $A=\left(\begin{smallmatrix}1&0\\1&1\\0&1\end{smallmatrix}\right)$. Két oszlopvektor él $\mathbb{R}^3$-ban, így a kombinációik legfeljebb egy <b>síkot</b> töltenek ki! Megfigyelhető, hogy minden oszlopban $b_1-b_2+b_3=0$: pontosan ez a sík az oszloptér $C(A)$. Bármely $b$, amelyre $b_1-b_2+b_3\ne0$, megoldhatatlan!</p>
  <p><b>2. Alulhatározott ($2\times3$):</b> legyen $B=\left(\begin{smallmatrix}1&2&1\\0&1&1\end{smallmatrix}\right)$. Három vektor él a $2$-dimenziós síkban $\mathbb{R}^2$! Már az első kettő — $(1,0)$ és $(2,1)$ — kifeszíti az egész síkot, így $C(B)=\mathbb{R}^2$: <b>minden</b> $b$-re van megoldás (sőt a harmadik felesleges oszlop miatt végtelen sok!).</p>
  <p class="takeaway"><b>A dimenzió a korlát</b>$n$ vektor legfeljebb $n$-dimenziós teret feszíthet ki — ezért ha $m\gt n$, az oszloptér sosem töltheti be az egész $\mathbb{R}^m$-et.</p>
  <span class="folio">64</span>
</section>

<section class="pg chap" data-name="3.2 · Lépésenként megoldott feladatok">
  <p class="kicker">3.2, kidolgozott feladatok</p>
  <h2>Oszloptér és megoldhatóság: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Benne van-e $b_1=(2,5,3)$ és $b_2=(2,4,3)$ a 64. lap $A=\left(\begin{smallmatrix}1&0\\1&1\\0&1\end{smallmatrix}\right)$ oszlopterében?</b><br>
    <i>1. lépés ($b_1$):</i> Az 1. és 3. sor azonnal megadja: $x_1=2$, $x_2=3$. Ellenőrizzük a középső sort: $x_1+x_2=2+3=5$ ✓! Tehát $b_1\in C(A)$, megoldás $x=\mathbf{(2,3)}$.<br>
    <i>2. lépés ($b_2$):</i> Az 1. és 3. sorból megint $x_1=2, x_2=3$ kellene, de a középső sor $2+3=5\ne4$! Ellenőrzés a síkegyenlettel: $b_1-b_2+b_3=2-4+3=1\ne0$, tehát $b_2\notin C(A)$ (<b>nincs megoldás</b>).</li>
    <li><b>Írd le $M=\left(\begin{smallmatrix}1&2\\2&4\\3&6\end{smallmatrix}\right)$ oszlopterét! Mely $b=(b_1,b_2,b_3)$ vektorokra van megoldása $Mx=b$-nek?</b><br>
    <i>1. lépés:</i> A második oszlop az első kétszerese: $(2,4,6)=2(1,2,3)$.<br>
    <i>2. lépés:</i> Minden kombináció $(x_1+2x_2)(1,2,3)$ alakú, tehát $C(M)$ a <b>$(1,2,3)$ irányú egyenes</b> $\mathbb{R}^3$-ban ($b_2=2b_1$ és $b_3=3b_1$).</li>
  </ol>
  <p class="takeaway"><b>A függő oszlop nem növeli $C(A)$-t</b>Ha egy oszlop a többi kombinációja, nyugodtan elhagyhatod az oszloptér leírásakor — semmi új pontot nem ad hozzá.</p>
  <span class="folio">65</span>
</section>

<section class="pg chap" data-name="3.3 · A nulltér N(A)">
  <p class="kicker">3.3, a nulltér</p>
  <h2>Amit a mátrix eltüntet: $N(A)$</h2>
  <p class="dropcap">Az oszloptér a <i>kimenetben</i> ($\mathbb{R}^m$) él. Most lépjünk át a <i>bemenetbe</i> ($\mathbb{R}^n$), és kérdezzük meg: mely vektorokat küldi az $A$ mátrix pontosan a nullába? Ezt hívjuk <i>nulltérnek</i>, jele $N(A)$:</p>
  <div class="formula">$$N(A) = \{x \in \mathbb{R}^n : A x = 0\} \subset \mathbb{R}^n$$</div>
  <p><b>Miért mindig altér a nulltér?</b> Ellenőrizzük egyetlen sorban! Ha $Ax_1=0$ és $Ax_2=0$, akkor a linearitás miatt $A(cx_1+dx_2)=c(Ax_1)+d(Ax_2)=c\cdot0+d\cdot0=0$, tehát $cx_1+dx_2\in N(A)$! (Viszont $Ax=b$ megoldásai $b\ne0$ esetén <i>nem</i> alkotnak alteret, mert a nullvektor nem megoldás.)</p>
  <p>Példánkon, $D=\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$ esetén: $2x_1+4x_2=0\implies x_1=-2x_2$. Minden $(-2t, t)=t(-2,1)$ vektor a nullába lapul! Így $N(D)$ a $(-2,1)$ irányú egyenes ($\dim N(D)=1$).</p>
  <p><b>Miért döntő a nulltér?</b> Mert ha $N(A)$ csak a nullvektorból áll ($\{0\}$), akkor nem létezhet két különböző megoldás ($Ax_1=Ax_2\implies A(x_1-x_2)=0\implies x_1=x_2$): a megoldás <b>egyértelmű</b>!</p>
  <p class="takeaway"><b>A nulltér nem változik eliminációkor</b>Ha sorokat vonsz ki egymásból ($A\to U\to R$), az $Ax=0$ egyenlet megoldásai pontosan ugyanazok maradnak: $N(A)=N(R)$!</p>
  <span class="folio">66</span>
</section>

<section class="pg chap" data-name="3.3 · Redukált lépcsős alak (RREF) és speciális megoldások">
  <p class="kicker">3.3, R = rref(A) és szabad változók</p>
  <h2>A nulltér gépe: redukált lépcsős alak ($R$)</h2>
  <p class="dropcap">Hogyan találjuk meg <i>minden</i> mátrix nullterét biztosan? Végezzünk Gauss–Jordan eliminációt, míg minden pivot $1$ nem lesz, és fölötte-alatta csupa $0$ nem áll! Ez a <i>redukált lépcsős alak</i> ($R=\text{rref}(A)$).</p>
  <figure class="fig">${rref}<figcaption>Strang 3.2 klasszikus 3×4-es mátrixának R alakja: két pivot (P) és két szabad (sz) oszlop adja a két speciális megoldást.</figcaption></figure>
  <p>Nézzük Strang híres $3\times4$-es példáját: $A=\left(\begin{smallmatrix}1&2&2&2\\2&4&6&8\\3&6&8&10\end{smallmatrix}\right)$. Előre eliminációval $U=\left(\begin{smallmatrix}1&2&2&2\\0&0&2&4\\0&0&0&0\end{smallmatrix}\right)$, majd a 2. sort elosztva $2$-vel és kivonva kétszer az 1. sorból kapjuk $R$-et ($r=2$ pivot az 1. és 3. oszlopban):</p>
  <div class="formula">$$R = \begin{pmatrix}\mathbf{1} & 2 & 0 & -2\\ 0 & 0 & \mathbf{1} & 2\\ 0 & 0 & 0 & 0\end{pmatrix} \;\Longrightarrow\; \begin{cases}x_1 = -2x_2 + 2x_4\\ x_3 = -2x_4\end{cases}$$</div>
  <p>A pivot nélküli oszlopok ($x_2, x_4$) a <b>szabad változók</b>: bármit választhatunk nekik! Ha sorban $1$-re és $0$-ra állítjuk őket, megkapjuk a <b>speciális megoldásokat</b>: $(x_2=1,x_4=0)\implies s_1=(-2,1,0,0)$; $(x_2=0,x_4=1)\implies s_2=(2,0,-2,1)$! Minden nulltér-vektor a kettő kombinációja: $x=c_1 s_1+c_2 s_2$!</p>
  <p class="takeaway"><b>A recept ránézésre</b>A speciális megoldásokban egyszerűen a szabad oszlopok mínuszszorosát kell a pivot-helyekre beírni!</p>
  <span class="folio">67</span>
</section>

<section class="pg chap" data-name="3.3 · A rang–nullitás tétel levezetése">
  <p class="kicker">3.3, rang és dimenzió mérlege</p>
  <h2>A rang–nullitás tétel</h2>
  <p class="dropcap">Az előző lapon valami egészen általános dolog történt — vegyük észre, hogy egyetlen számlálással megkaptuk a lineáris algebra egyik alappillérét!</p>
  <p>Egy $m\times n$-es $A$ mátrixnak összesen $n$ oszlopa van. Elimináció után ($A\to R$) minden egyes oszlop pontosan két csoport egyikébe esik — harmadik nincs:</p>
  <ol class="steps">
    <li><b>Pivot-oszlopok:</b> a számuk a mátrix <i>rangja</i> ($r$). Pontosan ennyi független oszlopa és sora van $A$-nak, tehát $\dim C(A)=r$.</li>
    <li><b>Szabad oszlopok:</b> a számuk pontosan $n-r$. Minden szabad változóhoz pontosan egy speciális megoldás tartozik (amelyben ő $1$, a többi szabad $0$). Ezek lineárisan függetlenek, és kifeszítik $N(A)$-t, tehát $\dim N(A)=n-r$!</li>
  </ol>
  <div class="formula">$$\underbrace{\text{rang}(A)}_{r\text{ (pivot-oszlopok)}} + \underbrace{\dim N(A)}_{n-r\text{ (szabad oszlopok)}} = n\text{ (összes oszlop)}$$</div>
  <p>Nézd meg a következményét: ha egy rendszernek több ismeretlenje van, mint egyenlete ($n\gt m$), akkor legfeljebb $r\le m\lt n$ pivot lehet, tehát <b>biztosan</b> van legalább $n-m\ge1$ szabad változó — vagyis $Ax=0$-nak mindig van nemnulla megoldása!</p>
  <p class="takeaway"><b>A megmaradás törvénye</b>Amit a mátrix „megtart” a bemenet dimenzióiból ($r$), plusz amit „eltüntet” ($n-r$), mindig kiadja a bemenet teljes dimenzióját ($n$).</p>
  <span class="folio">68</span>
</section>

<section class="pg chap" data-name="3.3 · Lépésenként megoldott feladatok">
  <p class="kicker">3.3, kidolgozott feladatok</p>
  <h2>Nulltér és RREF: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Add meg $M=\left(\begin{smallmatrix}1&3&1&2\\2&6&4&8\end{smallmatrix}\right)$ redukált lépcsős alakját, rangját és nullterét!</b><br>
    <i>1. lépés (előre elimináció):</i> $\text{sor}_2-2\cdot\text{sor}_1\implies \left(\begin{smallmatrix}1&3&1&2\\0&0&2&4\end{smallmatrix}\right)$.<br>
    <i>2. lépés (RREF):</i> A 2. sort elosztva $2$-vel $(0,0,1,2)$, majd $\text{sor}_1-\text{sor}_2\implies R=\mathbf{\left(\begin{smallmatrix}1&3&0&0\\0&0&1&2\end{smallmatrix}\right)}$. Pivot: $1., 3.$ ($\mathbf{r=2}$); szabad: $2., 4.$<br>
    <i>3. lépés (speciális megoldások):</i> $x_1=-3x_2$, $x_3=-2x_4\implies s_1=\mathbf{(-3,1,0,0)}$, $s_2=\mathbf{(0,0,-2,1)}$. Próba: $Ms_1=0$, $Ms_2=0$ ✓!</li>
    <li><b>Egy $4\times7$-es mátrix rangja $r=3$. Mekkora a nulltere, és lehet-e egyértelmű megoldása $Ax=b$-nek?</b><br>
    <i>1. lépés:</i> $n=7$ oszlopból $r=3$ pivot, tehát $\dim N(A)=7-3=\mathbf{4}$ szabad változó van.<br>
    <i>2. lépés:</i> Mivel $N(A)\ne\{0\}$, bármely megoldáshoz hozzáadhatunk egy $4$-dimenziós nulltér-vektort — tehát <b>soha nem lehet egyértelmű megoldás</b> (vagy $0$, vagy $\infty$ sok van)!</li>
  </ol>
  <p class="takeaway"><b>A speciális megoldások függetlenek</b>Mert a szabad helyeken az egységmátrix ($1,0$ és $0,1$) áll — egyiket sem lehet a másikból kikeverni.</p>
  <span class="folio">69</span>
</section>

<section class="pg chap" data-name="3.4 · Lineáris függetlenség és feszítőrendszer">
  <p class="kicker">3.4, függetlenség</p>
  <h2>Független irányok — felesleg nélkül</h2>
  <p class="dropcap">Mikor felesleges egy vektor egy csapatban? Amikor már ki lehet keverni a többiből! Ezt a hétköznapi gondolatot egyetlen pontos definíció foglalja össze: a $v_1,\dots,v_n$ vektorok <i>lineárisan függetlenek</i>, ha a nullvektort csak csupa nulla súllyal tudják kiadni:</p>
  <div class="formula">$$\begin{aligned}c_1 v_1 + \dots + c_n v_n = 0 &\;\Longrightarrow\; c_1 = \dots = c_n = 0\\ &\;\Longleftrightarrow\; N(A) = \{0\}\end{aligned}$$</div>
  <p>Tegyük a vektorokat egy $A$ mátrix oszlopaiba! Akkor a $c_1v_1+\dots+c_nv_n=0$ pontosan az $Ac=0$ egyenlet. A függetlenség tehát szó szerint egyenértékű azzal, hogy <b>nincs szabad oszlop</b> ($r=n$, $N(A)=\{0\}$)!</p>
  <p>Nézz két példát! Az $\left(\begin{smallmatrix}2&1\\1&2\end{smallmatrix}\right)$ oszlopai függetlenek ($\det=3\ne0$, $r=2$). Viszont a $(1,2)$, $(2,4)$ és $(3,6)$ vektorok függők: már $2\cdot(1,2)-1\cdot(2,4)+0\cdot(3,6)=(0,0)$ nemnulla súlyokkal ad nullát! Sőt: a síkban $\mathbb{R}^2$-ben <i>bármely három</i> vektor biztosan függő ($n=3\gt m=2\implies r\le2\lt3$).</p>
  <p>A másik oldal a <i>feszítőrendszer</i>: a vektorok akkor <i>feszítenek ki</i> egy $S$ alteret, ha minden eleme előáll a kombinációjukként (mint $A$ oszlopai $C(A)$-t).</p>
  <p class="takeaway"><b>A két fogalom egyensúlya</b>A függetlenség azt jelenti: „nincs túl sok vektor”. A kifeszítés: „nincs túl kevés vektor”.</p>
  <span class="folio">70</span>
</section>

<section class="pg chap" data-name="3.4 · Bázis és dimenzió">
  <p class="kicker">3.4, bázis és dimenzió</p>
  <h2>A bázis: pont annyi irány, amennyi kell</h2>
  <p class="dropcap">Ha egy vektorcsapat egyszerre <b>lineárisan független</b> (nincs felesleges) ÉS <b>kifeszíti</b> az alteret (minden pont elérhető belőle), akkor az az altér <i>bázisa</i>! Ekkor az altér minden egyes vektora <i>egyetlen</i> módon írható fel a bázisvektorok kombinációjaként.</p>
  <p><b>Miért ugyanannyi minden bázis elemszáma?</b> Tegyük fel, hogy egy altérnek van egy $k$-elemű és egy $p$-elemű bázisa ($p\gt k$). Ha a $p$ darab vektort felírjuk a $k$-elemű bázis kombinációiként, kapunk egy $k\times p$-es mátrixot, amelyben $p\gt k$ (több oszlop, mint sor) — így a 68. lap szerint van nemnulla nulltere, vagyis a $p$ vektor <i>függő</i>, nem lehet bázis! Tehát $p=k$: ez a közös szám az altér <b>dimenziója</b>!</p>
  <p><b>Hogyan olvassuk le a bázisokat $R$-ből?</b> Nézzük vissza a 67. lap $3\times4$-es $A$ mátrixát ($r=2$, pivot oszlopok $1., 3.$):</p>
  <ol class="steps">
    <li><b>Oszloptér $C(A)$ bázisa:</b> az <b>eredeti $A$</b> pivot-oszlopai! Itt $(1,2,3)$ és $(2,6,8)$! <i>(Vigyázat: az $R$ oszlopai NEM jók $C(A)$-hoz, mert a sorműveletek megváltoztatják az oszlopteret!)</i></li>
    <li><b>Sortér $C(A^T)$ bázisa:</b> az <b>$R$</b> (vagy $U$) nemnulla sorai! Itt $(1,2,0,-2)$ és $(0,0,1,2)$ — mert a sorműveletek <i>megtartják</i> a sortért!</li>
  </ol>
  <p class="takeaway"><b>A legfontosabb csapda</b>Sorműveletek közben $C(A^T)$ és $N(A)$ megmarad, de $C(A)$ elmozdul — ezért $C(A)$ bázisát mindig $A$-ból vedd!</p>
  <span class="folio">71</span>
</section>

<section class="pg chap" data-name="3.4 · A négy rang-eset">
  <p class="kicker">3.4, a rang négy esete</p>
  <h2>Mit árul el a rang $Ax=b$ megoldásairól?</h2>
  <p class="dropcap">Egy $m\times n$-es mátrix rangja ($r$) sosem nagyobb sem $m$-nél, sem $n$-nél ($r\le m$ és $r\le n$). Attól függően, hogy $r$ eléri-e $m$-et és/vagy $n$-et, pontosan négy eset létezik — ez Strang egyik legfontosabb összegzése:</p>
  <table class="mtab">
    <thead><tr><th>Eset ($m\times n$)</th><th>$R$ alakja</th><th>$Ax=b$ megoldásai</th></tr></thead>
    <tbody>
      <tr><td><b>Invertálható</b> ($r=m=n$)</td><td>$R=I$</td><td><b>pontosan 1</b> (minden $b$-re)</td></tr>
      <tr><td><b>Teljes oszloprang</b> ($r=n\lt m$)</td><td>$R=\binom{I}{0}$</td><td><b>0 vagy 1</b> ($N(A)=\{0\}$)</td></tr>
      <tr><td><b>Teljes sorrang</b> ($r=m\lt n$)</td><td>$R=[I\;\; F]$</td><td><b>$\infty$ sok</b> (minden $b$-re!)</td></tr>
      <tr><td><b>Ranghiányos</b> ($r\lt m, n$)</td><td>$\left(\begin{smallmatrix}I&F\\0&0\end{smallmatrix}\right)$</td><td><b>0 vagy $\infty$</b> (ha $b\in C(A)$)</td></tr>
    </tbody>
  </table>
  <p>Látod a kettős szimmetriát? A <b>létezésről</b> (van-e legalább 1 megoldás minden $b$-re?) az dönt, hogy minden sorban van-e pivot ($r=m$, ekkor $C(A)=\mathbb{R}^m$). Az <b>egyértelműségről</b> (legfeljebb 1 megoldás) pedig az, hogy minden oszlopban van-e pivot ($r=n$, ekkor $N(A)=\{0\}$)!</p>
  <p class="takeaway"><b>Két külön kérdés</b>$r=m$: mindig létezik megoldás. $r=n$: ha létezik, egyértelmű. Mindkettő egyszerre: invertálható mátrix!</p>
  <span class="folio">72</span>
</section>

<section class="pg chap" data-name="3.4 · Lépésenként megoldott feladatok">
  <p class="kicker">3.4, kidolgozott feladatok</p>
  <h2>Függetlenség és bázis: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Lineárisan független-e $v_1=(1,2,1)$, $v_2=(2,5,3)$ és $v_3=(3,7,4)$ $\mathbb{R}^3$-ban?</b><br>
    <i>1. lépés (megfigyelés):</i> Nézd meg az összegüket: $(1,2,1)+(2,5,3)=(3,7,4)$, vagyis $v_1+v_2-v_3=0$!<br>
    <i>2. lépés (következmény):</i> Találtunk nemnulla súlyokat $(1,1,-1)$, tehát <b>lineárisan függők</b>! Mivel $v_1$ és $v_2$ nem párhuzamos, a rang $r=2$: csak egy síkot feszítenek ki $\mathbb{R}^3$-ban.</li>
    <li><b>Add meg $A=\left(\begin{smallmatrix}1&2&3\\2&4&6\\1&3&4\end{smallmatrix}\right)$ oszlopterének, sorterének és nullterének bázisát!</b><br>
    <i>1. lépés (elimináció):</i> $\text{sor}_2-2\text{sor}_1=(0,0,0)$; $\text{sor}_3-\text{sor}_1=(0,1,1)$. Sorcserével és $\text{sor}_1-2\text{sor}_2$-vel: $R=\left(\begin{smallmatrix}1&0&1\\0&1&1\\0&0&0\end{smallmatrix}\right)$ ($r=2$, pivot oszlopok: $1., 2.$).<br>
    <i>2. lépés (bázisok):</i> $C(A)$: az eredeti $A$ 1. és 2. oszlopa, $\mathbf{(1,2,1)}$ és $\mathbf{(2,4,3)}$. $C(A^T)$: az $R$ nemnulla sorai, $\mathbf{(1,0,1)}$ és $\mathbf{(0,1,1)}$.<br>
    <i>3. lépés ($N(A)$):</i> Szabad $x_3=1\implies x_1=-1, x_2=-1\implies s_1=\mathbf{(-1,-1,1)}$.</li>
  </ol>
  <p class="takeaway"><b>A bázis nem egyetlen, a dimenzió igen</b>Egy altérnek végtelen sok bázisa van, de a bázisvektorok száma (a dimenzió) mindig ugyanannyi.</p>
  <span class="folio">73</span>
</section>

<section class="pg chap" data-name="3.5 · A teljes megoldás: x = x_p + x_n">
  <p class="kicker">3.5, a teljes megoldás</p>
  <h2>Egy pont és a nulltér: $x = x_p + x_n$</h2>
  <p class="dropcap">Ha az $Ax=b$ egyenlet megoldható ($b\in C(A)$), de a nulltér nem triviális ($r\lt n$), akkor végtelen sok megoldás létezik. Hogyan írjuk le mindet egyetlen képlettel? Keresünk <b>egyetlen</b> partikuláris megoldást ($x_p$), és hozzáadjuk az <b>összes</b> nulltér-vektort ($x_n\in N(A)$)!</p>
  <figure class="fig">${teljes}<figcaption>Balra a megoldások egyenese: a nulltér eltolva az xₚ pontba. Jobbra minden pont ugyanabba a b = (4, 2) vektorba jut.</figcaption></figure>
  <div class="formula">$$x_{\text{teljes}} = x_p + x_n \qquad (Ax_p = b,\;\; Ax_n = 0)$$</div>
  <p><b>Bizonyítsuk be oda-vissza!</b> (1) Ha $x=x_p+x_n$, akkor $Ax=Ax_p+Ax_n=b+0=b$, tehát valóban megoldás. (2) Ha $x$ <i>bármely</i> megoldás ($Ax=b$), akkor a különbségére $A(x-x_p)=Ax-Ax_p=b-b=0$, vagyis $x-x_p\in N(A)$, így $x=x_p+x_n$ — más megoldás nem létezhet!</p>
  <p>Példánkon ($D=\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$, $b=(4,2)$): egy megoldás $x_p=(0,1)$, a nulltér $t(-2,1)$, így $x=(0,1)+t(-2,1)$. Próbáld $t=-1$-re: $(2,0)$, és $D\binom{2}{0}=\binom{4}{2}$ ✓!</p>
  <p class="takeaway"><b>Ismerős szerkezet a fizikából</b>A lineáris differenciálegyenleteknél ugyanez a törvény: egy partikuláris megoldás, plusz a homogén egyenlet összes megoldása!</p>
  <span class="folio">74</span>
</section>

<section class="pg chap" data-name="3.5 · Teljes megoldás egy 3×4-es rendszeren">
  <p class="kicker">3.5, végigszámolt 3×4 példa</p>
  <h2>Teljes megoldás: $[A\mid b]\to[R\mid d]$</h2>
  <p class="dropcap">Hogyan találjuk meg $x_p$-t egy nagyobb, például a 67. lap $3\times4$-es $A=\left(\begin{smallmatrix}1&2&2&2\\2&4&6&8\\3&6&8&10\end{smallmatrix}\right)$ rendszerében, ha $b=(1,4,5)$? Végezzük el <b>ugyanazokat</b> a sorműveleteket a kibővített $[A\mid b]$ mátrixon!</p>
  <ol class="steps">
    <li><b>1. Megoldhatóság próbája (nullsorok!):</b> Előre eliminációval ($\text{sor}_2-2\text{sor}_1$, $\text{sor}_3-3\text{sor}_1$, majd $\text{sor}_3-\text{sor}_2$) a harmadik sor bal oldala $(0,0,0,0)$, jobb oldala pedig $b_3-b_1-b_2=5-1-4=\mathbf{0}$! Ha nem $0$ lenne, $0=\text{nemnulla}$ ellentmondást kapnánk (nincs megoldás!).</li>
    <li><b>2. Redukált alak $[R\mid d]$:</b> A 2. sort elosztva $2$-vel $(0,0,1,2\mid 1)$, majd $\text{sor}_1-2\text{sor}_2$:
    $$[R \mid d] = \begin{pmatrix}\mathbf{1} & 2 & 0 & -2 & \mid & -1\\ 0 & 0 & \mathbf{1} & 2 & \mid & 1\\ 0 & 0 & 0 & 0 & \mid & 0\end{pmatrix}$$</li>
    <li><b>3. Partikuláris megoldás $x_p$ (minden szabad változó $=0$!):</b> Ha $x_2=x_4=0$, akkor $x_1$ és $x_3$ azonnal leolvasható $d$-ből: $x_p=\mathbf{(-1,0,1,0)}$! Próba: $Ax_p=(-1+2,\;-2+6,\;-3+8)=(1,4,5)$ ✓!</li>
    <li><b>4. Teljes megoldás ($x_p + c_1 s_1 + c_2 s_2$):</b>
    $$x = \begin{pmatrix}-1\\0\\1\\0\end{pmatrix} + c_1\begin{pmatrix}-2\\1\\0\\0\end{pmatrix} + c_2\begin{pmatrix}2\\0\\-2\\1\end{pmatrix}$$</li>
  </ol>
  <p class="takeaway"><b>A nullsorok megadják $C(A)$ egyenletét</b>A $b_3-b_1-b_2=0$ pontosan az a feltétel, amely eldönti, hogy $b\in C(A)$ — és a $(-1,-1,1)$ vektor éppen a bal oldali nulltérben ül!</p>
  <span class="folio">75</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Áramkörök és incidencia-mátrix">
  <p class="kicker">3.5, mérnöki kitérő</p>
  <h2>Áramkörök és Kirchhoff törvényei a négy altérben</h2>
  <p class="dropcap">A négy altér nem elvont matematika: egyetlen kis áramköri vagy csővezeték-hálózatban mind a négy altérnek hús-vér fizikai neve van! Nézzünk egy 3 csúcsú, 3 irányított élű háromszöget ($1\to2$, $2\to3$, $1\to3$), amelynek <i>incidencia-mátrixa</i>:</p>
  <figure class="fig">${graf}<figcaption>Egy 3 csúcsú áramkör 3×3-as incidencia-mátrixa (r = 2): a nulltér a földelés, a bal nulltér a hurokáram!</figcaption></figure>
  <div class="formula">$$A = \begin{pmatrix}-1 & 1 & 0\\ 0 & -1 & 1\\ -1 & 0 & 1\end{pmatrix},\qquad Ax = \begin{pmatrix}x_2-x_1\\ x_3-x_2\\ x_3-x_1\end{pmatrix}$$</div>
  <p>Itt $x=(x_1,x_2,x_3)$ a csúcsok feszültsége (potenciálja), $Ax$ pedig az éleken mérhető <b>feszültségesések</b> vektora!</p>
  <ol class="steps">
    <li><b>Nulltér $N(A)$:</b> $Ax=0 \implies x_1=x_2=x_3 \implies x=c\mathbf{(1,1,1)}$. Ha minden csúcsot megemelsz $+5\;\text{V}$-tal, egyetlen feszültségkülönbség sem változik — ezért kell minden áramkört <i>földelni</i> (pl. $x_3=0$)!</li>
    <li><b>Bal oldali nulltér $N(A^T)$:</b> $A^T y=0$ pontosan <b>Kirchhoff áramtörvénye</b> (minden csúcsban a befolyó és kifolyó áramok összege $0$): $y=c\mathbf{(1,1,-1)}$ — egyetlen zárt <i>hurokáram</i>!</li>
    <li><b>Oszloptér $C(A)$:</b> $b_1+b_2-b_3=0$ — pontosan <b>Kirchhoff huroktörvénye</b> (körbejárva a feszültségesések összege $0$)!</li>
  </ol>
  <p class="takeaway"><b>A rang–nullitás tétel = Euler-képlet</b>Egy összefüggő gráfon a hurokáramok száma $m-r=m-(n-1)=\text{élek}-\text{csúcsok}+1$!</p>
  <span class="folio">76</span>
</section>

<section class="pg chap" data-name="3.5 · Lépésenként megoldott feladatok">
  <p class="kicker">3.5, kidolgozott feladatok</p>
  <h2>Teljes megoldás és áramkör: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Add meg $M=\left(\begin{smallmatrix}1&3&1&2\\2&6&4&8\end{smallmatrix}\right)x=\binom{5}{12}$ teljes megoldását!</b><br>
    <i>1. lépés (elimináció $[M\mid b]$-n):</i> $\text{sor}_2-2\text{sor}_1=(0,0,2,4\mid 2)\implies(0,0,1,2\mid 1)$; majd $\text{sor}_1-\text{sor}_2=(1,3,0,0\mid 4)$.<br>
    <i>2. lépés ($x_p$, szabad $x_2=x_4=0$):</i> $x_1=4, x_3=1\implies x_p=\mathbf{(4,0,1,0)}$. Próba: $M x_p=(4+1,\; 8+4)=(5,12)$ ✓!<br>
    <i>3. lépés (teljes megoldás a 69. lap nullterével):</i> $x=$ <b>$(4,0,1,0)$ $+ c_1(-3,1,0,0)$ $+ c_2(0,0,-2,1)$</b>.</li>
    <li><b>A 76. lap háromszög-áramkörében a mért feszültségesések $b=(3,4,7)\;\text{V}$. Van-e hozzá csúcsfeszültség, és mennyi, ha a 3. csúcsot földeljük ($x_3=0$)?</b><br>
    <i>1. lépés (Kirchhoff-próba $b\in C(A)$):</i> $b_1+b_2-b_3=3+4-7=0$ ✓ — van megoldás!<br>
    <i>2. lépés (földelés $x_3=0$):</i> A 2. él $x_3-x_2=4\implies \mathbf{x_2=-4\;\text{V}}$; a 3. él $x_3-x_1=7\implies \mathbf{x_1=-7\;\text{V}}$.<br>
    <i>3. lépés (próba az 1. élen):</i> $x_2-x_1=-4-(-7)=+3\;\text{V}=b_1$ ✓! Földelés nélkül: $(-7,-4,0)+c(1,1,1)$.</li>
  </ol>
  <p class="takeaway"><b>A földelés a szabad változó rögzítése</b>Pontosan azt jelenti a fizikában, mint $x_p$ választása a lineáris algebrában.</p>
  <span class="folio">77</span>
</section>

<section class="pg chap" data-name="3.6 · A lineáris algebra alaptétele (1. rész)">
  <p class="kicker">3.6, a lineáris algebra alaptétele</p>
  <h2>A négy alapvető altér dimenziói</h2>
  <p class="dropcap">Most már mind a négy alteret ismerjük név szerint — tegyük össze őket egyetlen teljes képpé! Egy $m\times n$-es, $r$ rangú $A$ mátrixhoz pontosan négy altér tartozik, kettő a bemenetben ($\mathbb{R}^n$), kettő a kimenetben ($\mathbb{R}^m$):</p>
  <div class="formula">$$\begin{aligned}\mathbb{R}^n:\;\; & \dim C(A^T) = r, & \dim N(A) &= n - r \quad (\Sigma = n)\\ \mathbb{R}^m:\;\; & \dim C(A) = r, & \dim N(A^T) &= m - r \quad (\Sigma = m)\end{aligned}$$</div>
  <p><b>Miért pontosan ugyanakkora a sortér és az oszloptér dimenziója ($\dim C(A^T)=\dim C(A)=r$)?</b> Nézzük meg $R$-et! Az $R$ mátrixban pontosan $r$ pivot van: minden pivot saját sorban ÉS saját oszlopban ül. A nemnulla sorok száma $r$ (ez $\dim C(A^T)$), a pivot-oszlopok száma szintén $r$ (ez $\dim C(A)$) — tehát a független sorok száma <b>mindig</b> megegyezik a független oszlopok számával!</p>
  <p><b>Mi az a bal oldali nulltér $N(A^T)$?</b> Az $A^T y=0$ (másképp $y^T A=0$) egyenlet megoldásai $\mathbb{R}^m$-ben! Mivel $A^T$ mérete $n\times m$ és rangja ugyanúgy $r$, a rang–nullitás tétel azonnal megadja: $\dim N(A^T)=m-r$. Pontosan ez az $m-r$ darab feltétel ($y^T b=0$), amely eldönti, hogy $b$ benne van-e $C(A)$-ban!</p>
  <p class="takeaway"><b>Sorok rangja = oszlopok rangja</b>Elsőre egyáltalán nem magától értetődő, hogy egy $100\times5$-ös mátrixban a független sorok és oszlopok száma mindig egyenlő — mégis mindig igaz!</p>
  <span class="folio">78</span>
</section>

<section class="pg chap" data-name="3.6 · A merőlegesség bizonyítása (2. rész)">
  <p class="kicker">3.6, az alaptétel második fele</p>
  <h2>Miért pontosan merőleges a két-két altér?</h2>
  <p class="dropcap">Strang borítóképén a sortér és a nulltér derékszögben találkozik az origóban, és ugyanígy az oszloptér és a bal oldali nulltér is. Nem véletlen rajz — ez a lineáris algebra alaptételének második fele, és a bizonyítása két sor!</p>
  <figure class="fig">${meroleges}<figcaption>A D = (2 4; 1 2) mátrix négy altere: mindkét térben pontosan 90 fokot zár be a két egymást kiegészítő altér!</figcaption></figure>
  <p><b>1. Bizonyítás ($C(A^T)\perp N(A)$):</b> Mit jelent soronként az $Ax=0$ egyenlet? Pontosan azt, hogy az $x$ vektor skaláris szorzata <i>minden egyes sorral</i> nulla:</p>
  <div class="formula">$$Ax = \begin{pmatrix}(\text{1. sor})\cdot x \\ \vdots \\ (\text{m. sor})\cdot x\end{pmatrix} = \begin{pmatrix}0 \\ \vdots \\ 0\end{pmatrix} \;\Longrightarrow\; N(A) \perp C(A^T)$$</div>
  <p>Ha $x$ merőleges minden sorra, akkor a sorok minden lineáris kombinációjára — vagyis az egész $C(A^T)$ sortérre — is merőleges! <b>2. Bizonyítás ($C(A)\perp N(A^T)$):</b> Írjuk be az iménti bizonyításba $A$ helyére $A^T$-t: $N(A^T)\perp C(A)$! Sőt mivel a dimenzióik összege $r+(n-r)=n$ és $r+(m-r)=m$, ezek <b>ortogonális komplementerek</b>!</p>
  <p class="takeaway"><b>A 4. fejezet nyitánya</b>Ezért bontható fel minden bemeneti $x$ vektor egyedülállóan egy sortérbeli és egy rá merőleges nulltérbeli részre: $x=x_r+x_n$!</p>
  <span class="folio">79</span>
</section>

<section class="pg chap" data-name="3.6 · Rang-1 mátrix és a sortér → oszloptér bijekció">
  <p class="kicker">3.6, a leképezés szíve</p>
  <h2>Rang-1 mátrixok és a $C(A^T)\to C(A)$ bijekció</h2>
  <p class="dropcap">Minden $r=1$ rangú mátrix felírható egyetlen oszlopvektor és egyetlen sorvektor külső szorzataként: $A=uv^T$! Például $D=\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)=\binom{2}{1}(1\;\;2)$. Azonnal látszik, hogy $C(D)$ az $u=(2,1)$ egyenese, $C(D^T)$ pedig a $v=(1,2)$ egyenese!</p>
  <figure class="fig">${bijekcio}<figcaption>Minden x = xᵣ + xₙ bemenet nulltérbeli része eltűnik (Axₙ = 0); a sortér és az oszloptér között A szigorúan egy-egyértelmű (invertálható)!</figcaption></figure>
  <p>És mit csinál egy <i>bármilyen</i> $r$ rangú $A$ mátrix? Bontsuk fel $x$-et merőlegesen: $x=x_r+x_n$ ($x_r\in C(A^T)$, $x_n\in N(A)$)! Ekkor $Ax=Ax_r+Ax_n=Ax_r+0=Ax_r$!</p>
  <p><b>A nagy felismerés:</b> minden egyes $b\in C(A)$ oszloptér-vektorhoz <b>egyetlen</b> $x_r\in C(A^T)$ sortér-vektor tartozik, amelyre $Ax_r=b$! (Bizonyítás: ha $Ax_r=Ax_r'$, akkor $x_r-x_r'$ egyszerre van a sortérben ÉS a nulltérben, de a két merőleges tér egyetlen közös pontja a $0$, tehát $x_r=x_r'$!) Vagyis a sortér és az oszloptér között <i>minden</i> mátrix invertálható!</p>
  <p class="takeaway"><b>A „legszebb” partikuláris megoldás</b>Az összes $x_p+x_n$ megoldás közül a sortérbeli $x_r$ a legrövidebb vektor, mert Pitagorasz szerint $\|x_r+x_n\|^2=\|x_r\|^2+\|x_n\|^2$!</p>
  <span class="folio">80</span>
</section>

<section class="pg chap" data-name="3.6 · Lépésenként megoldott feladatok">
  <p class="kicker">3.6, kidolgozott feladatok</p>
  <h2>A négy altér: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Rang-1 mátrix: $A=\left(\begin{smallmatrix}2&6&4\\1&3&2\end{smallmatrix}\right)$.</b> Írd fel $uv^T$ alakban, és add meg mind a négy altér bázisát és dimenzióját!<br>
    <i>1. lépés ($uv^T$):</i> $A=\binom{2}{1}(1\;\;3\;\;2)$, tehát $\mathbf{r=1}$ ($m=2, n=3$).<br>
    <i>2. lépés (sortér és oszloptér):</i> $C(A)$ bázisa $\mathbf{(2,1)}$ ($\dim=1$); $C(A^T)$ bázisa $\mathbf{(1,3,2)}$ ($\dim=1$).<br>
    <i>3. lépés (a két nulltér):</i> $N(A)$ ($x_1+3x_2+2x_3=0$, $\dim=3-1=2$): $\mathbf{(-3,1,0)}$ és $\mathbf{(-2,0,1)}$. $N(A^T)$ ($2y_1+y_2=0$, $\dim=2-1=1$): $\mathbf{(-1,2)}$. Minden pár merőleges!</li>
    <li><b>Egy $5\times8$-as mátrix bal oldali nulltere $2$-dimenziós. Mekkora a rangja, a sortér és a nulltér dimenziója?</b><br>
    <i>1. lépés (rang):</i> $\dim N(A^T)=m-r\implies 2=5-r\implies \mathbf{r=3}$.<br>
    <i>2. lépés (többi altér):</i> $\dim C(A)=\dim C(A^T)=\mathbf{3}$; $\dim N(A)=n-r=8-3=\mathbf{5}$. Ellenőrzés: $3+5=8=n$ és $3+2=5=m$ ✓!</li>
  </ol>
  <p class="takeaway"><b>Egyetlen szám elég a dimenziókhoz</b>Ha ismered $m$-et, $n$-et és bármelyik altér dimenzióját, azonnal megvan $r$ és a másik három dimenzió is!</p>
  <span class="folio">81</span>
</section>

<section class="pg chap" data-name="3. fejezet · Összekötő feladat">
  <p class="kicker">3. fejezet, összekötő feladat</p>
  <h2>A fejezet eszközei egyetlen feladatban</h2>
  <p class="dropcap">Elemezzük teljesen a $3\times3$-as $A=\left(\begin{smallmatrix}1&0&2\\0&1&1\\1&1&3\end{smallmatrix}\right)$ mátrixot! Itt mind a négy altér legalább $1$-dimenziós lesz — lássuk egyszerre $R$-et, mind a négy bázist, a merőlegességet és $Ax=(1,2,3)$ teljes megoldását!</p>
  <ol class="steps">
    <li><b>1. Redukált alak ($R$) és rang:</b> $\text{sor}_3-\text{sor}_1-\text{sor}_2=(0,0,0)\implies R=\left(\begin{smallmatrix}1&0&2\\0&1&1\\0&0&0\end{smallmatrix}\right)$. Pivot oszlopok: $1., 2.$ ($\mathbf{r=2}$), szabad: $3.$</li>
    <li><b>2. Mind a négy altér bázisa ($\dim=2, 2, 1, 1$):</b><br>
    • $C(A)$ ($A$ 1., 2. oszlopa): $\mathbf{(1,0,1),\; (0,1,1)}$. &nbsp; • $C(A^T)$ ($R$ 1., 2. sora): $\mathbf{(1,0,2),\; (0,1,1)}$.<br>
    • $N(A)$ ($x_3=1$): $\mathbf{(-2,-1,1)}$. &nbsp; • $N(A^T)$ ($\text{sor}_3-\text{sor}_1-\text{sor}_2=0$): $\mathbf{(-1,-1,1)}$.</li>
    <li><b>3. Merőlegesség ellenőrzése:</b> $(-2,-1,1)\cdot(1,0,2)=0$ és $(-2,-1,1)\cdot(0,1,1)=0$ ✓ ($N(A)\perp C(A^T)$)! És $(-1,-1,1)\cdot(1,0,1)=0$, $(-1,-1,1)\cdot(0,1,1)=0$ ✓ ($N(A^T)\perp C(A)$)!</li>
    <li><b>4. Teljes megoldás $b=(1,2,3)$-ra:</b> $b\cdot(-1,-1,1)=-1-2+3=0\implies b\in C(A)$ ✓! Szabad $x_3=0\implies x_p=(1,2,0)$, így $x=\mathbf{(1,2,0)+t(-2,-1,1)}$! (Próbáld $t=1$-re: $(-1,1,1)\implies A(-1,1,1)=(1,2,3)$ ✓!)</li>
  </ol>
  <p class="takeaway"><b>A négy altér összhangja</b>A $b\in C(A)$ feltétel pontosan az volt, hogy $b$ merőleges $N(A^T)$-re!</p>
  <span class="folio">82</span>
</section>

<section class="pg chap" data-name="3. fejezet · Áttekintő táblázat">
  <p class="kicker">3. fejezet, áttekintés</p>
  <h2>A négy alapvető altér egyetlen táblázatban</h2>
  <p class="dropcap">Minden $m\times n$-es, $r$ rangú $A$ mátrix szerkezetét ez a négy sor foglalja össze — a bázisok közvetlenül az $A$ és $R=\text{rref}(A)$ mátrixokból olvashatók le.</p>
  <table class="mtab">
    <thead><tr><th>Altér (és hol él)</th><th>Dimenzió</th><th>Bázis és merőleges pár</th></tr></thead>
    <tbody>
      <tr><td><b>Oszloptér $C(A)$</b> ($\mathbb{R}^m$)</td><td>$r$</td><td>$A$ pivot-oszlopai; $\perp N(A^T)$</td></tr>
      <tr><td><b>Nulltér $N(A)$</b> ($\mathbb{R}^n$)</td><td>$n-r$</td><td>speciális megoldások; $\perp C(A^T)$</td></tr>
      <tr><td><b>Sortér $C(A^T)$</b> ($\mathbb{R}^n$)</td><td>$r$</td><td>$R$ nemnulla sorai; $\perp N(A)$</td></tr>
      <tr><td><b>Bal nulltér $N(A^T)$</b> ($\mathbb{R}^m$)</td><td>$m-r$</td><td>$A^Ty=0$ megoldásai; $\perp C(A)$</td></tr>
    </tbody>
  </table>
  <p><b>Két kulcsösszefüggés:</b> $r+\dim N(A)=n$ és $r+\dim N(A^T)=m$. Megoldhatóság: $Ax=b$ megoldható $\iff b\in C(A)\iff b\perp N(A^T)$, és ekkor minden megoldás $x=x_p+x_n$.</p>
  <p class="takeaway"><b>És ha $b\notin C(A)$?</b>A gyakorlatban a zajos méréseknél $b$ szinte sosem esik pontosan $C(A)$-ba — akkor $b$-t <i>rávetítjük</i> $C(A)$-ra! Erről szól a 4. fejezet!</p>
  <span class="folio">83</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 3. fejezet">
  <p class="kicker">3. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Altér.</b> Lineáris kombinációval nem lehet kilépni belőle; az origó mindig benne van. Két altér metszete mindig altér.</li>
    <li><b>Oszloptér $C(A)$.</b> Amit $A$ elő tud állítani ($\dim=r$). $Ax=b$ akkor oldható meg, ha $b\in C(A)$.</li>
    <li><b>Nulltér $N(A)$.</b> Amit $A$ eltüntet ($\dim=n-r$). Speciális megoldásai $R=\text{rref}(A)$ szabad oszlopaiból jönnek.</li>
    <li><b>Bázis és dimenzió.</b> Független + kifeszít. $C(A)$ bázisa $A$ pivot-oszlopai; $C(A^T)$ bázisa $R$ nemnulla sorai.</li>
    <li><b>Teljes megoldás.</b> Egy partikuláris megoldás, plusz a teljes nulltér: $x=x_p+x_n$.</li>
    <li><b>Alaptétel.</b> $C(A^T)\perp N(A)$ ($\mathbb{R}^n$-ben) és $C(A)\perp N(A^T)$ ($\mathbb{R}^m$-ben); $A$ a sortérről az oszloptérre invertálható.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A $\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$ mátrixban írj át egyetlen számot úgy, hogy a rang $2$ legyen. Mi lett a nulltérrel és a bal oldali nulltérrel?</li>
      <li>A 74. lap egyenletében ($D=\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$, $b=(4,2)$) mi a megoldás $t=1$-nél? Ellenőrizd, hogy ennek is $(4,2)$ a képe!</li>
      <li>Miért biztos, hogy egy $3\times5$-ös mátrix $Ax=0$ egyenletének végtelen sok megoldása van?</li>
      <li>Melyik az a megoldás a 74. lap $x=(0,1)+t(-2,1)$ egyenesén, amelyik a <i>sortérben</i> ($(1,2)$ irányában) fekszik?</li>
    </ol>
  </div>
  <span class="folio">84</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (3. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Két sík van egymás mellett. A bal oldali a bemenet ($\mathbb{R}^2$): vörös szaggatott a nulltér, arany a sortér. A jobb oldali a kimenet ($\mathbb{R}^2$): arany az oszloptér, vörös szaggatott a bal oldali nulltér, vörös nyíl a $b$ vektor.</p>
  <ol class="steps">
    <li><b>Teljes rang.</b> Vidd a $b$ nyilat bárhová. Mindig van megoldás ($C(A)=\mathbb{R}^2$), a nulltér csak az origó.</li>
    <li><b>Összenyomott.</b> Az oszlopok egy egyenesre esnek ($r=1$). A $b=(1,1)$ nincs rajta, tehát nincs megoldás. Állítsd $(2,1)$-re, és megjelenik a megoldások $x_p+N(A)$ egyenese!</li>
    <li><b>Tükrözés.</b> A determináns $-1$, a rang mégis $2$. Az átfordítás nem veszít el dimenziót.</li>
    <li><b>Nulla.</b> Minden az origóba esik ($r=0$). A nulltér az egész sík, és csak a $b=(0,0)$ érhető el.</li>
  </ol>
  <p>Figyeld meg az <i>Összenyomott</i> esetnél mindkét oldalt: a vörös és az arany egyenes pontosan merőleges egymásra — ez a 79. lapon bizonyított $C(A^T)\perp N(A)$ és $C(A)\perp N(A^T)$!</p>
  <p class="takeaway"><b>A dimenzió-mérleg</b>A rang meg a nulltér dimenziója minden állásban pontosan $2$ — próbáld elrontani!</p>
  <span class="folio">85</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A négy altér">
  <div class="demo-head"><h3>A négy altér</h3><span>húzd a csúszkákat</span></div>
  <div class="demo" data-demo="strang-c">
    <div class="dcv"><canvas aria-label="A mátrix négy tere: bemenet a nulltérrel és a sortérrel, kimenet az oszloptérrel és a b vektorral"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész példák">
        <button class="chip on" type="button" data-preset="full">Teljes rang</button>
        <button class="chip" type="button" data-preset="pinch">Összenyomott</button>
        <button class="chip" type="button" data-preset="reflect">Tükrözés</button>
        <button class="chip" type="button" data-preset="zero">Nulla</button>
      </div>
      <div class="rowc"><label for="sc-a">a</label><input id="sc-a" type="range" data-k="a" min="-4" max="4" step="0.05" value="2"><span class="val" data-v="a">2,00</span></div>
      <div class="rowc"><label for="sc-b">b</label><input id="sc-b" type="range" data-k="b" min="-4" max="4" step="0.05" value="1"><span class="val" data-v="b">1,00</span></div>
      <div class="rowc"><label for="sc-c">c</label><input id="sc-c" type="range" data-k="c" min="-4" max="4" step="0.05" value="1"><span class="val" data-v="c">1,00</span></div>
      <div class="rowc"><label for="sc-d">d</label><input id="sc-d" type="range" data-k="d" min="-4" max="4" step="0.05" value="2"><span class="val" data-v="d">2,00</span></div>
      <div class="rowc"><label for="sc-p">$b_1$</label><input id="sc-p" type="range" data-k="p" min="-2" max="2" step="0.05" value="1"><span class="val" data-v="p">1,00</span></div>
      <div class="rowc"><label for="sc-q">$b_2$</label><input id="sc-q" type="range" data-k="q" min="-2" max="2" step="0.05" value="1"><span class="val" data-v="q">1,00</span></div>
      <div class="readout"><span>rang: <b data-rank>2</b></span><span>nulltér dimenziója: <b data-null>0</b></span><span>det: <b data-det>3,00</b></span><span>$A\cdot x$ $=$ b: <b data-b>van megoldás</b></span></div>
    </div>
  </div>
  <p class="demo-note">Balra a bemenet: vörös szaggatott a nulltér, arany a sortér. Jobbra a kimenet: arany az oszloptér, vörös szaggatott a bal oldali nulltér, vörös nyíl a b.</p>
  <span class="folio">86</span>
</section>
`,3);
}
