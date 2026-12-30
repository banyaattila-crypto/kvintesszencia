'use strict';
/* II. kötet (Strang), 1. fejezet: A mátrix mint mozgás (mély, tanító változat, 28 lap: 3–30. lap).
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

/* 3. lap: nyitó – egységnégyzet és képe M = [[2,1],[0,1]] */
const nyito=(()=>{
 const s=26;
 return svg('Az egységnégyzet képe a 2 1, 0 1 mátrixszal: paralelogramma, területe 2',
  `${doboz(14,204)}${doboz(250,216)}${cim(26,'EREDETI · EGYSÉGNÉGYZET')}${cim(262,'A KÉPE · DET = 2')}`+
  `${racs(56,42,s,4,3)}<path class="fax faxa" d="M36 120H194M56 134V34"/>`+
  `<rect class="fimg" x="56" y="${120-s}" width="${s}" height="${s}"/>`+
  `${nyil(56,120,56+s,120,'#8c1d1d',2.1)}${nyil(56,120,56,120-s,'#a87420',2.1)}`+
  `${fl(70,134,'e₁','middle')}${fl(47,108,'e₂','end')}`+
  `${racs(282,42,s,5,3)}<path class="fax faxa" d="M262 120H448M282 134V34"/>`+
  `<path class="ford" d="M282 ${120-s}H${282+s}V120H282Z"/>`+
  `<path class="fimg" d="M282 120L${282+2*s} 120L${282+3*s} ${120-s}L${282+s} ${120-s}Z"/>`+
  `${nyil(282,120,282+2*s,120,'#8c1d1d',2.1)}${nyil(282,120,282+s,120-s,'#a87420',2.1)}`+
  `<circle cx="${282+3*s}" cy="${120-s}" r="3" fill="#3a2c1c"/>`+
  `${fl(282+2*s,135,'(2, 0)','middle')}${fl(282+s,86,'(1, 1)','middle')}${fl(282+3*s+6,92,'(3, 1)')}`)})();

/* 4. lap: vektorok – (3, 2) és összeadás (2, 1) + (1, 3) = (3, 4) */
const vektorok=(()=>{
 const s1=26,s2=21;
 return svg('Balra a (3, 2) vektor, jobbra a (2, 1) és (1, 3) vektorok összege: (3, 4)',
  `${doboz(14,204)}${doboz(244,222)}${cim(26,'EGY VEKTOR: (3, 2)')}${cim(256,'ÖSSZEADÁS · (2, 1) + (1, 3)')}`+
  `${racs(52,44,s1,4,3)}<path class="fax faxa" d="M36 122H192M52 134V34"/>`+
  `<path d="M52 ${122-2*s1}H${52+3*s1}V122" style="fill:none;stroke:#a87420;stroke-width:1;stroke-dasharray:2 3;opacity:.7"/>`+
  `${nyil(52,122,52+3*s1,122-2*s1,'#8c1d1d',2.2)}`+
  `${fl(52+3*s1+6,122-2*s1+2,'(3, 2)')}${ft(52+3*s1,134,'3','middle')}${ft(45,122-2*s1+4,'2','end')}`+
  `${racs(286,40,s2,4,4)}<path class="fax faxa" d="M270 124H452M286 136V32"/>`+
  `${nyil(286,124,286+2*s2,124-s2,'#8c1d1d',2)}${nyil(286+2*s2,124-s2,286+3*s2,124-4*s2,'#a87420',2)}`+
  `${nyil(286,124,286+3*s2,124-4*s2,'#3a2c1c',2.2)}`+
  `${fl(286+2*s2+6,124-s2+12,'(2, 1)')}${fl(286+2.6*s2+8,124-2.5*s2,'(1, 3)')}${fl(286+3*s2+6,124-4*s2+4,'(3, 4)')}`)})();

/* 5. lap: sor-kép (két metsző egyenes) vs oszlop-kép (kombináció) a 2x - y = 0, -x + 2y = 3 rendszerre */
const sorOszlop=(()=>{
 /* bal: X(x) = 88 + x*30, Y(y) = 114 - y*24 */
 const X1=x=>88+x*30,Y1=y=>114-y*24;
 /* jobb: X2(u) = 336 + u*22, Y2(v) = 104 - v*20 */
 const X2=u=>336+u*22,Y2=v=>104-v*20;
 return svg('Balra a sor-kép: két egyenes metszéspontja (1, 2), jobbra az oszlop-kép: 1-szer az első oszlop plusz 2-szer a második oszlop kiadja a (0, 3) jobb oldalt',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'SOR-KÉP: KÉT EGYENES')}${cim(256,'OSZLOP-KÉP: KOMBINÁCIÓ')}`+
  /* bal: sor-kép */
  `<path class="fax faxa" d="M32 ${Y1(0)}H216M${X1(0)} 136V34"/>`+
  `${vonal(`M${X1(-0.8).toFixed(1)} ${Y1(-1.6).toFixed(1)}L${X1(1.6).toFixed(1)} ${Y1(3.2).toFixed(1)}`,V,2.1)}`+
  `${vonal(`M${X1(-1.4).toFixed(1)} ${Y1(0.8).toFixed(1)}L${X1(3.0).toFixed(1)} ${Y1(3.0).toFixed(1)}`,A,2.1)}`+
  `<circle cx="${X1(1)}" cy="${Y1(2)}" r="3.6" fill="#3a2c1c"/>`+
  `${fl(X1(1)+8,Y1(2)+4,'metszés (1, 2)')}${ft(92,47,'2x − y = 0')}${ft(24,75,'−x + 2y = 3')}`+
  /* jobb: oszlop-kép: c1 = (2,-1), c2 = (-1,2), 1·c1 + 2·c2 = (0,3) */
  `<path class="fax faxa" d="M262 ${Y2(0)}H454M${X2(0)} 136V34"/>`+
  `${nyil(X2(0),Y2(0),X2(2),Y2(-1),'#8c1d1d',2)}`+
  `${nyil(X2(2),Y2(-1),X2(0),Y2(3),'#a87420',2)}`+
  `${nyil(X2(0),Y2(0),X2(0),Y2(3),'#3a2c1c',2.3)}`+
  `${fl(X2(2)+4,Y2(-1)+4,'1·(2,−1)')}${fl(X2(1)+10,Y2(1)+2,'+2·(−1,2)')}${fl(X2(0)-6,Y2(3)+4,'b = (0,3)','end')}`)})();

/* 7. lap: linearitás – az (x1, x2) pont képe az új oszlopok kombinációja */
const oszlopok=(()=>{
 const s=24;
 return svg('A 2 1, 0 1 mátrix a (1, 0) vektort a (2, 0)-ba, a (0, 1)-et az (1, 1)-be, és az (1, 1)-et az összegükbe, a (3, 1)-be viszi',
  `${doboz(14,204)}${doboz(244,222)}${cim(26,'BEMENTI RÁCS')}${cim(256,'A KÉPE · LINEÁRISAN TORZUL')}`+
  `${racs(52,44,s,4,3)}<path class="fax faxa" d="M34 116H192M52 132V34"/>`+
  `${nyil(52,116,52+s,116,'#8c1d1d',2)}${nyil(52,116,52,116-s,'#a87420',2)}`+
  `${nyil(52,116,52+s,116-s,'#3a2c1c',1.8)}`+
  `${fl(52+s+4,116-s-2,'(1, 1)')}${ft(52+s,130,'e₁','middle')}${ft(44,116-s+4,'e₂','end')}`+
  `${racs(272,44,s,6,3)}<path class="fax faxa" d="M256 116H454M272 132V34"/>`+
  `<path class="fimg" d="M272 116L${272+2*s} 116L${272+3*s} ${116-s}L${272+s} ${116-s}Z"/>`+
  `${nyil(272,116,272+2*s,116,'#8c1d1d',2)}${nyil(272,116,272+s,116-s,'#a87420',2)}`+
  `${nyil(272,116,272+3*s,116-s,'#3a2c1c',2.1)}`+
  `${fl(272+2*s,131,'Ae₁ = (2,0)','middle')}${fl(272+s+14,82,'Ae₂ = (1,1)','middle')}${fl(272+3*s+4,92,'(3, 1)')}`)})();

/* 8. lap: Ax kétféle kiszámítása – oszlop-kombináció vs sor-skalárszorzat */
const ketUt=(()=>{
 return svg('Balra az Ax szorzat mint oszlopok kombinációja, jobbra ugyanaz soronkénti skalárszorzattal: mindkettő (6, 14)-et ad',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'OSZLOPOK KOMBINÁCIÓJA')}${cim(258,'SOROK SKALÁRSZORZATA')}`+
  /* bal: 4 * [2,3] - 2 * [1,-1] = [6,14] */
  `<rect x="28" y="42" width="46" height="58" rx="4" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `<rect x="92" y="42" width="46" height="58" rx="4" style="fill:#a87420;fill-opacity:.16;stroke:#a87420;stroke-width:1.2"/>`+
  `<rect x="166" y="42" width="52" height="58" rx="4" style="fill:#3a2c1c;fill-opacity:.1;stroke:#3a2c1c;stroke-width:1.2"/>`+
  `${fl(51,64,'2','middle')}${fl(51,86,'3','middle')}${ft(51,116,'4·oszl₁','middle')}`+
  `${fl(83,74,'−','middle')}`+
  `${fl(115,64,'1','middle')}${fl(115,86,'−1','middle')}${ft(115,116,'2·oszl₂','middle')}`+
  `${fl(152,74,'=','middle')}`+
  `${fl(192,64,'6','middle')}${fl(192,86,'14','middle')}${ft(192,116,'eredmény','middle')}`+
  /* jobb: sorok */
  `<rect x="262" y="42" width="188" height="28" rx="4" style="fill:#8c1d1d;fill-opacity:.12;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `<rect x="262" y="80" width="188" height="28" rx="4" style="fill:#a87420;fill-opacity:.14;stroke:#a87420;stroke-width:1.1"/>`+
  `${ft(356,60,'1. sor: 2·4 + 1·(−2) = 6','middle')}`+
  `${ft(356,98,'2. sor: 3·4 + (−1)·(−2) = 14','middle')}`+
  `${ft(356,128,'ugyanaz a két szám, más szemüveggel','middle')}`)})();

/* 9. lap: Gauss-elimináció és A = LU séma */
const elim=(()=>{
 return svg('A Gauss-elimináció a 2 1, 4 -6 mátrixból az E21 mátrixszal felső háromszöget csinál, majd L és U szorzataként felbontja',
  `${doboz(14,452)}${cim(26,'GAUSS-ELIMINÁCIÓ ÉS FELBONTÁS: E₂₁·A = U  ⇒  A = L·U')}`+
  /* A doboz */
  `<rect x="24" y="44" width="80" height="58" rx="4" style="fill:#a87420;fill-opacity:.12;stroke:#3a2c1c;stroke-width:1.3"/>`+
  `<circle cx="47" cy="64" r="10" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `${fl(47,68,'2','middle')}${fl(82,68,'1','middle')}${fl(47,90,'4','middle')}${fl(82,90,'−6','middle')}`+
  `${ft(64,118,'A (pivot: 2)','middle')}`+
  /* nyíl E21 */
  `${nyil(112,73,186,73,'#8c1d1d',2)}${ft(149,64,'sor₂ − 2·sor₁','middle')}${ft(149,88,'ℓ₂₁ = 2','middle')}`+
  /* U doboz */
  `<rect x="194" y="44" width="82" height="58" rx="4" style="fill:#8c1d1d;fill-opacity:.1;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `<circle cx="218" cy="64" r="10" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `<circle cx="252" cy="86" r="11" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `${fl(218,68,'2','middle')}${fl(252,68,'1','middle')}${fl(218,90,'0','middle')}${fl(252,90,'−8','middle')}`+
  `${ft(235,118,'U (pivotok: 2, −8)','middle')}`+
  /* jobb: L·U = A összegzés */
  `<rect x="294" y="44" width="158" height="58" rx="4" style="fill:#a87420;fill-opacity:.14;stroke:#a87420;stroke-width:1.2"/>`+
  `${fl(373,65,'L = [1 0 ; 2 1]','middle')}`+
  `${fl(373,88,'L · U = A','middle')}`+
  `${ft(373,118,'L őrzi a szorzókat!','middle')}`)})();

/* 11. lap: 2x2 determináns geometriai levezetése (3,1) és (1,2) befoglaló téglalapban */
const detLevez=(()=>{
 /* befoglaló téglalap: (a+b)=4 széles, (c+d)=3 magas; s=28 px */
 const x0=54,y0=126,s=28,X=u=>x0+u*s,Y=v=>y0-v*s;
 return svg('A (3, 1) és (1, 2) vektorok paralelogrammája egy 4-szer 3-as téglalapban: a 12-es területből 7-et vágunk le, marad ad − bc = 5',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'BEFOGLALÓ TÉGLALAP: (a+b)(c+d)')}${cim(256,'TERÜLET KIVONÁSA: ad − bc')}`+
  /* befoglaló téglalap */
  `<rect x="${X(0)}" y="${Y(3)}" width="${4*s}" height="${3*s}" style="fill:#a87420;fill-opacity:.12;stroke:#3a2c1c;stroke-width:1.2;stroke-dasharray:3 2"/>`+
  /* két b*c kis téglalap (1x1) */
  `<rect x="${X(3)}" y="${Y(1)}" width="${s}" height="${s}" style="fill:#3a2c1c;fill-opacity:.15;stroke:#3a2c1c;stroke-width:.9"/>`+
  `<rect x="${X(0)}" y="${Y(3)}" width="${s}" height="${s}" style="fill:#3a2c1c;fill-opacity:.15;stroke:#3a2c1c;stroke-width:.9"/>`+
  /* paralelogramma */
  `<polygon points="${X(0)},${Y(0)} ${X(3)},${Y(1)} ${X(4)},${Y(3)} ${X(1)},${Y(2)}" style="fill:#8c1d1d;fill-opacity:.22;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `${nyil(X(0),Y(0),X(3),Y(1),'#8c1d1d',2)}${nyil(X(0),Y(0),X(1),Y(2),'#a87420',2)}`+
  `${ft(X(2),Y(1.5)+3,'T = 5','middle')}${ft(X(3.5),Y(.5)+3,'bc','middle')}${ft(X(.5),Y(2.5)+3,'bc','middle')}`+
  `${ft(X(2),138,'a + b = 3 + 1 = 4','middle')}${ft(46,Y(1.5)+3,'c+d','end')}`+
  /* jobb: algebrai kivonás */
  `${fl(258,52,'Teljes téglalap: 4 × 3 = 12')}`+
  `${ft(260,72,'− két (a×c)/2 háromszög: −ac = −3')}`+
  `${ft(260,90,'− két (b×d)/2 háromszög: −bd = −2')}`+
  `${ft(260,108,'− két (b×c) téglalap: −2bc = −2')}`+
  `<rect x="258" y="116" width="192" height="20" rx="3" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `${fl(354,130,'Marad: ad − bc = 6 − 1 = 5','middle')}`)})();

/* 12. lap: előjel (átfordítás det = -1) és összelapulás (det = 0) */
const elojel=(()=>{
 return svg('Balra a tükrözés megfordítja a két tengely sorrendjét (det = −1), jobbra a szinguláris mátrix egyetlen egyenesre lapítja a négyzetet (det = 0)',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'TÜKRÖZÉS: DET = −1 (FORDÍT)')}${cim(258,'ÖSSZELAPULÁS: DET = 0')}`+
  /* bal: eredeti fenn, tükrözött lenn */
  `<path class="fax faxa" d="M36 86H214M82 134V38"/>`+
  `<rect class="ford" x="82" y="54" width="32" height="32"/>`+
  `<rect class="fseal" x="82" y="86" width="32" height="32"/>`+
  `${nyil(82,86,114,86,'#8c1d1d',2)}${nyil(82,86,82,118,'#a87420',2)}`+
  `<path d="M104 76A14 14 0 0 0 92 64" style="fill:none;stroke:#3a2c1c;stroke-width:1.3"/>`+
  `<path d="M104 96A14 14 0 0 1 92 108" style="fill:none;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `${fl(122,68,'eredeti (+)')}${fl(122,106,'átfordult (−)')}`+
  /* jobb: [[1,2],[2,4]] -> egyenes y = 2x */
  `<path class="fax faxa" d="M266 122H446M296 134V36"/>`+
  `<rect class="ford" x="296" y="96" width="26" height="26"/>`+
  `<path d="M296 122L364 42" style="stroke:#8c1d1d;stroke-width:3;stroke-linecap:round"/>`+
  `${nyil(296,122,318,96,'#8c1d1d',2)}${nyil(296,122,340,70,'#a87420',2)}`+
  `${fl(364,62,'(2, 4)')}${fl(332,104,'(1, 2)')}${ft(388,120,'terület = 0','middle')}`)})();

/* 13. lap: 3x3 determináns – paralelepipedon térfogata és kofaktor + − + előjelminta */
const det3d=(()=>{
 return svg('Balra három térbeli vektor paralelepipedonja, amelynek térfogata a 3x3 determináns abszolút értéke, jobbra az első sor kofaktor-kifejtésének előjelei',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'3D TÉRFOGAT = |DET A|')}${cim(258,'KOFAKTOR ELŐJELEK (+ − +)')}`+
  /* bal: paralelepipedon izometrikus */
  `<polygon points="62,116 140,108 176,78 98,86" style="fill:#a87420;fill-opacity:.14;stroke:#3a2c1c;stroke-width:1"/>`+
  `<polygon points="62,116 98,86 116,42 80,72" style="fill:#8c1d1d;fill-opacity:.12;stroke:#3a2c1c;stroke-width:1"/>`+
  `<polygon points="62,116 140,108 158,64 80,72" style="fill:#8c1d1d;fill-opacity:.18;stroke:#3a2c1c;stroke-width:1.1"/>`+
  `<polygon points="140,108 176,78 194,34 158,64" style="fill:#a87420;fill-opacity:.2;stroke:#3a2c1c;stroke-width:1.1"/>`+
  `<polygon points="80,72 158,64 194,34 116,42" style="fill:#a87420;fill-opacity:.12;stroke:#3a2c1c;stroke-width:1.1"/>`+
  `${nyil(62,116,140,108,'#8c1d1d',2)}${nyil(62,116,98,86,'#a87420',2)}${nyil(62,116,80,72,'#3a2c1c',2)}`+
  `${fl(148,120,'c₁')}${fl(64,68,'c₃','end')}${ft(122,136,'A = LU ⇒ det A = d₁·d₂·d₃','middle')}`+
  /* jobb: 3x3 kofaktor tábla */
  `${[0,1,2].map(r=>[0,1,2].map(c=>{
   const x=284+c*48,y=40+r*26,s=(r+c)%2===0?'+':'−';
   const bg=r===0?'#8c1d1d':'#a87420',op=r===0?.18:.08;
   return`<rect x="${x}" y="${y}" width="40" height="21" rx="3" style="fill:${bg};fill-opacity:${op};stroke:#3a2c1c;stroke-width:.9"/>`+fl(x+20,y+15,s,'middle');
  }).join('')).join('')}`+
  `${ft(356,134,'1. sor szerint: +a₁₁M₁₁ − a₁₂M₁₂ + a₁₃M₁₃','middle')}`)})();

/* 15. lap: inverz – oda A (det = 2) és vissza A^-1 (det = 1/2) */
const inverz=(()=>{
 return svg('Az M mátrix megduplázza és megdönti az egységnégyzetet (det = 2), az M inverze pontosan visszaviszi az eredeti négyzetbe (det = 1/2)',
  `${doboz(14,452)}${cim(26,'ODA ÉS VISSZA: M · M⁻¹ = I   (DET = 2  ÉS  DET = 1/2)')}`+
  /* bal: egységnégyzet */
  `<rect class="fimg" x="56" y="66" width="38" height="38"/>`+
  `${fl(75,120,'egységnégyzet','middle')}${ft(75,133,'terület = 1','middle')}`+
  /* középen: paralelogramma */
  `<polygon class="fimg" points="200,104 276,104 314,66 238,66"/>`+
  `${fl(254,120,'M képe','middle')}${ft(254,133,'terület = 2','middle')}`+
  /* jobb: vissza egységnégyzet */
  `<rect class="fimg" x="384" y="66" width="38" height="38"/>`+
  `${fl(403,120,'M⁻¹(Mx) = x','middle')}${ft(403,133,'vissza: 2 · ½ = 1','middle')}`+
  /* nyilak */
  `${nyil(108,76,192,76,'#8c1d1d',2)}${fl(150,68,'M (×2)','middle')}`+
  `${nyil(320,76,374,76,'#a87420',2)}${fl(347,68,'M⁻¹ (×½)','middle')}`)})();

/* 16. lap: zokni-cipő szabály (AB)^-1 = B^-1 A^-1 */
const zokni=(()=>{
 return svg('Előre B majd A hat a vektorra, visszafelé fordított sorrendben kell visszacsinálni: előbb A inverz, majd B inverz',
  `${doboz(14,452)}${cim(26,'FORDÍTOTT SORREND VISSZAFELÉ: (A B)⁻¹ = B⁻¹ A⁻¹')}`+
  `<rect x="34" y="54" width="68" height="44" rx="5" style="fill:#a87420;fill-opacity:.14;stroke:#3a2c1c;stroke-width:1.4"/>`+
  `<rect x="206" y="54" width="68" height="44" rx="5" style="fill:#a87420;fill-opacity:.14;stroke:#3a2c1c;stroke-width:1.4"/>`+
  `<rect x="378" y="54" width="68" height="44" rx="5" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `${fl(68,80,'x','middle')}${fl(240,80,'B x','middle')}${fl(412,80,'A B x','middle')}`+
  /* felső előre nyilak */
  `${nyil(108,64,200,64,'#8c1d1d',2)}${fl(154,56,'1. B (zokni)','middle')}`+
  `${nyil(280,64,372,64,'#8c1d1d',2)}${fl(326,56,'2. A (cipő)','middle')}`+
  /* alsó vissza nyilak */
  `${nyil(372,88,280,88,'#a87420',2)}${fl(326,112,'1. A⁻¹ (cipő le)','middle')}`+
  `${nyil(200,88,108,88,'#a87420',2)}${fl(154,112,'2. B⁻¹ (zokni le)','middle')}`+
  `${ft(240,134,'ellenőrzés: (A B)(B⁻¹ A⁻¹) = A (B B⁻¹) A⁻¹ = A I A⁻¹ = I','middle')}`)})();

/* 17. lap: szinguláris eset (det = 0) – mikor 0, mikor végtelen sok megoldás */
const szing=(()=>{
 return svg('Balra a szinguláris mátrix oszloptere egyetlen egyenes: a rajta lévő b=(4,2)-höz végtelen sok, a külső b=(4,3)-hoz nulla megoldás tartozik, jobbra a párhuzamos egyenesek',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'OSZLOP-KÉP: EGY EGYENES')}${cim(258,'SOR-KÉP: PÁRHUZAMOSAK')}`+
  /* bal: egyenes y = x/2, b1=(4,2) rajta, b2=(4,3) mellette */
  `<path class="fax faxa" d="M32 122H218M50 134V36"/>`+
  `<path d="M40 127L202 46" style="stroke:#8c1d1d;stroke-width:2.3"/>`+
  `<circle cx="170" cy="62" r="3.6" fill="#8c1d1d"/>`+
  `<circle cx="170" cy="40" r="3.6" fill="#3a2c1c"/>`+
  `${fl(176,68,'(4,2) ✓')}${fl(176,43,'(4,3) ✗')}${ft(58,92,'oszloptér')}`+
  `${ft(124,136,'rajta: ∞ megoldás · kívül: 0','middle')}`+
  /* jobb: két párhuzamos egyenes (0 megoldás) vs egybeeső */
  `<path class="fax faxa" d="M264 122H450M294 134V36"/>`+
  `<path d="M274 52L436 106" style="stroke:#8c1d1d;stroke-width:2.1"/>`+
  `<path d="M274 70L436 124" style="stroke:#a87420;stroke-width:2.1;stroke-dasharray:5 3"/>`+
  `${fl(352,66,'2x + 4y = 4')}${fl(278,116,'x + 2y = 3')}${ft(356,136,'nincs metszéspont (párhuzamos)','middle')}`)})();

/* 19. lap: nyújtás, nyírás, vetítés három panelben */
const alap3=(()=>{
 return svg('Három alapmozgás az egységnégyzeten: nyújtás (det = 2), nyírás (det = 1, a terület marad) és vetítés (det = 0)',
  `${doboz(14,142)}${doboz(169,142)}${doboz(324,142)}${cim(26,'NYÚJTÁS · DET = 2')}${cim(181,'NYÍRÁS · DET = 1')}${cim(336,'VETÍTÉS · DET = 0')}`+
  /* 1: nyújtás */
  `<path class="fax" d="M32 108H142M50 124V40"/>`+
  `<rect class="ford" x="50" y="76" width="32" height="32"/>`+
  `<rect class="fimg" x="50" y="76" width="64" height="32"/>`+
  `${ft(85,134,'[2 0 ; 0 1]','middle')}`+
  /* 2: nyírás */
  `<path class="fax" d="M186 108H298M204 124V40"/>`+
  `<rect class="ford" x="204" y="76" width="32" height="32"/>`+
  `<polygon class="fimg" points="204,108 236,108 268,76 236,76"/>`+
  `${ft(240,134,'[1 1 ; 0 1]','middle')}`+
  /* 3: vetítés */
  `<path class="fax" d="M342 108H452M368 124V40"/>`+
  `<rect class="ford" x="368" y="76" width="32" height="32"/>`+
  `<path d="M368 108H400" style="stroke:#8c1d1d;stroke-width:4;stroke-linecap:round"/>`+
  `${ft(395,134,'[1 0 ; 0 0]','middle')}`)})();

/* 20. lap: forgatási mátrix R(θ) levezetése az egységkörön + tükrözés */
const forgas=(()=>{
 const cx=124,cy=92,r=42,th=35*PI/180,c=Math.cos(th),s=Math.sin(th);
 return svg('Balra az egységkörön az e1 vektor (cos θ, sin θ)-ba, az e2 a (−sin θ, cos θ)-ba fordul, jobbra az x-tengelyre és az y=x egyenesre tükrözés',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'FORGATÁS R(θ) AZ EGYSÉGKÖRÖN')}${cim(258,'TÜKRÖZÉS (DET = −1)')}`+
  /* bal: egységkör */
  `<path class="fax faxa" d="M46 ${cy}H214M${cx} 136V36"/>`+
  `<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:#a87420;stroke-width:1.1;stroke-dasharray:3 2"/>`+
  `${nyil(cx,cy,cx+r*c,cy-r*s,'#8c1d1d',2.1)}`+
  `${nyil(cx,cy,cx-r*s,cy-r*c,'#a87420',2.1)}`+
  `<path d="M${cx+16} ${cy}A16 16 0 0 0 ${(cx+16*c).toFixed(1)} ${(cy-16*s).toFixed(1)}" style="fill:none;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `${ft(cx+21,cy-5,'θ')}${ft(cx+r*c+4,cy-r*s-3,'(cos θ, sin θ)')}${ft(cx-r*s-4,cy-r*c-3,'(−sin θ, cos θ)','end')}`+
  /* jobb: y = x tükrözés */
  `<path class="fax faxa" d="M272 118H444M304 134V38"/>`+
  `<path d="M286 136L396 38" style="stroke:#a87420;stroke-width:1.4;stroke-dasharray:4 3"/>`+
  `${nyil(304,118,376,92,'#8c1d1d',2)}${nyil(304,118,330,46,'#3a2c1c',2)}`+
  `<path d="M376 92L330 46" style="stroke:#a87420;stroke-width:1.1;stroke-dasharray:2 2"/>`+
  `${fl(382,95,'(a, b)')}${fl(336,48,'(b, a)')}${ft(404,48,'y = x')}${ft(370,134,'[0 1 ; 1 0] felcserél','middle')}`)})();

/* 21. lap: mérnöki kitérő – kétcsuklós robotkar */
const robotkar=(()=>{
 const x0=84,y0=124,sc=64;
 const x1=x0+sc*Math.cos(PI/6),y1=y0-sc*Math.sin(PI/6);
 const x2=x1+0.8*sc*Math.cos(75*PI/180),y2=y1-0.8*sc*Math.sin(75*PI/180);
 return svg('Kétcsuklós robotkar: az 1,0 méteres első rúd 30 fokra, a 0,8 méteres második további 45 fokra (összesen 75 fokra) fordul, a végpont (1,073; 1,273) m',
  `${doboz(14,452)}${cim(26,'KÉTCSUKLÓS ROBOTKAR: VÉGPONT FORGATÁSI MÁTRIXOKKAL')}`+
  `<path class="fax faxa" d="M44 ${y0}H244M${x0} 136V32"/>`+
  /* rúd 1 és rúd 2 */
  `<path d="M${x0} ${y0}L${x1.toFixed(1)} ${y1.toFixed(1)}" style="stroke:#8c1d1d;stroke-width:4.2;stroke-linecap:round"/>`+
  `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}" style="stroke:#a87420;stroke-width:3.8;stroke-linecap:round"/>`+
  `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${(x1+36*Math.cos(PI/6)).toFixed(1)} ${(y1-36*Math.sin(PI/6)).toFixed(1)}" style="stroke:#3a2c1c;stroke-width:1;stroke-dasharray:3 2"/>`+
  `<circle cx="${x0}" cy="${y0}" r="4.5" fill="#3a2c1c"/><circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4" fill="#3a2c1c"/>`+
  `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4.2" fill="#8c1d1d"/>`+
  `${ft(x0+26,y0-4,'30°')}${ft(x1+14,y1-16,'+45°')}${fl(x2+8,y2+4,'(1,073; 1,273)')}`+
  /* jobb: számítási képlet összefoglaló */
  `${fl(264,56,'1. kar: R(30°)(1,0; 0)')}${ft(272,72,'= (0,866; 0,500) m')}`+
  `${fl(264,94,'2. kar: R(30°)R(45°)(0,8; 0)')}${ft(272,110,'= R(75°)(0,8; 0) = (0,207; 0,773)')}`+
  `${ft(264,132,'összegük: (1,073; 1,273) m')}`)})();

/* 23. lap: (BA)x = B(Ax) mátrixszorzás séma */
const szorzas=(()=>{
 return svg('A B·A mátrixszorzat úgy hat egy vektorra, hogy előbb A-t, majd B-t alkalmazzuk: a szorzat oszlopai B(Ae1) és B(Ae2)',
  `${doboz(14,452)}${cim(26,'KÉT MOZGÁS EGYMÁS UTÁN: (B A) x = B (A x)')}`+
  `<rect x="28" y="48" width="76" height="50" rx="5" style="fill:#a87420;fill-opacity:.12;stroke:#3a2c1c;stroke-width:1.3"/>`+
  `<rect x="184" y="48" width="84" height="50" rx="5" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.3"/>`+
  `<rect x="348" y="48" width="104" height="50" rx="5" style="fill:#8c1d1d;fill-opacity:.16;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `${fl(66,70,'e₁, e₂','middle')}${ft(66,88,'bemenet','middle')}`+
  `${fl(226,70,'A e₁, A e₂','middle')}${ft(226,88,'A oszlopai','middle')}`+
  `${fl(400,70,'B(Ae₁), B(Ae₂)','middle')}${ft(400,88,'BA oszlopai','middle')}`+
  `${nyil(110,73,178,73,'#8c1d1d',2)}${fl(144,64,'1. A','middle')}`+
  `${nyil(274,73,342,73,'#a87420',2)}${fl(308,64,'2. B','middle')}`+
  `<path d="M66 104Q233 134 400 104" style="fill:none;stroke:#3a2c1c;stroke-width:1.7;stroke-dasharray:4 3"/>`+
  `${fl(233,134,'egyetlen mátrix: B · A (jobbról balra hat!)','middle')}`)})();

/* 24. lap: sorrend számít – TB vs BT a (0, 1) ponton */
const sorrend=(()=>{
 return svg('A (0, 1) pont képe két sorrendben: előbb nyírás majd tükrözés (1, −1)-be, fordítva (−1, −1)-be visz',
  `${doboz(14,216)}${doboz(244,222)}${cim(26,'ELŐBB B, AZTÁN T (TB)')}${cim(256,'ELŐBB T, AZTÁN B (BT)')}`+
  /* bal: (0,1) -> (1,1) -> (1,-1) */
  `<path class="fax faxa" d="M32 88H212M96 134V36"/>`+
  `${nyil(96,58,130,58,'#8c1d1d',2)}${nyil(130,58,130,118,'#a87420',2)}`+
  `<circle cx="96" cy="58" r="3" fill="#3a2c1c"/><circle cx="130" cy="118" r="3.4" fill="#8c1d1d"/>`+
  `${fl(88,55,'(0, 1)','end')}${fl(136,56,'(1, 1)')}${fl(136,124,'(1, −1)')}${ft(113,50,'B','middle')}${ft(140,86,'T')}`+
  /* jobb: (0,1) -> (0,-1) -> (-1,-1) */
  `<path class="fax faxa" d="M262 88H452M352 134V36"/>`+
  `${nyil(352,58,352,118,'#a87420',2)}${nyil(352,118,318,118,'#8c1d1d',2)}`+
  `<circle cx="352" cy="58" r="3" fill="#3a2c1c"/><circle cx="318" cy="118" r="3.4" fill="#8c1d1d"/>`+
  `${fl(360,55,'(0, 1)')}${fl(360,124,'(0, −1)')}${fl(312,126,'(−1, −1)','end')}${ft(362,86,'T')}${ft(335,110,'B','middle')}`)})();

/* 26. lap: összekötő feladat – nyújtás × nyírás = nyitómátrix C = [[2,1],[0,1]] */
const korZaras=(()=>{
 const s=24;
 return svg('A 3. lap nyitómátrixa két alapmozgás szorzata: előbb vízszintes kétszerezés (det = 2), aztán nyírás (det = 1), végül az inverz visszavisz az egységnégyzetbe',
  `${doboz(14,452)}${cim(26,'A 3. LAP NYITÓMÁTRIXA KÉT LÉPÉSBŐL: C = A · B')}`+
  /* 1. négyzet */
  `<rect class="fimg" x="38" y="72" width="${s}" height="${s}"/>`+
  `${ft(50,114,'egység','middle')}${ft(50,127,'T = 1','middle')}`+
  `${nyil(70,84,128,84,'#8c1d1d',2)}${fl(99,76,'B (×2)','middle')}`+
  /* 2. 2x1 téglalap */
  `<rect class="fimg" x="136" y="72" width="${2*s}" height="${s}"/>`+
  `${ft(160,114,'nyújtott','middle')}${ft(160,127,'T = 2','middle')}`+
  `${nyil(192,84,250,84,'#a87420',2)}${fl(221,76,'A (nyírás)','middle')}`+
  /* 3. paralelogramma */
  `<polygon class="fimg" points="258,96 306,96 330,72 282,72"/>`+
  `${ft(294,114,'C képe','middle')}${ft(294,127,'T = 2·1 = 2','middle')}`+
  /* 4. vissza C^-1 */
  `${nyil(338,84,394,84,'#3a2c1c',2)}${fl(366,76,'C⁻¹','middle')}`+
  `<rect class="fimg" x="404" y="72" width="${s}" height="${s}"/>`+
  `${ft(416,114,'vissza','middle')}${ft(416,127,'T = 1','middle')}`)})();

KV.lapok('strang',String.raw`
<section class="pg chap" data-name="1. fejezet · A mátrix mint mozgás">
  <p class="kicker">1. fejezet, lineáris leképezések</p>
  <h2>A mátrix mint mozgás</h2>
  <p class="dropcap">Vedd kezedbe a síkot, és mondd meg, mi történjen két nyíllal: a vízszintes egységgel ($e_1$) és a függőlegessel ($e_2$). Ennyi elég. A sík minden többi pontjának helye ebből már egyértelműen következik — és amit felírtál, az egy $2\times2$-es mátrix.</p>
  <figure class="fig">${nyito}<figcaption>Az egységnégyzetből paralelogramma lesz. A mátrix két oszlopa a két egységvektor új helye, a területe a determináns.</figcaption></figure>
  <p>Gilbert Strang könyvének első nagy gondolata, hogy a mátrixot nem számtáblázatnak nézi, hanem <i>gépnek</i>: bemegy egy vektor, és elfordítva, megnyújtva vagy összelapítva jön ki. Ettől a mátrixszorzás, a determináns és az inverz sem bemagolandó recept lesz, hanem átlátható geometria.</p>
  <p>Ebben a fejezetben az alapoktól építjük fel ezt a nyelvet: a vektoroktól és az egyenletrendszerek két képétől eljutunk a Gauss-eliminációig, a determináns levezetéséig, az inverzig, a forgatási mátrixig és a mátrixszorzásig.</p>
  <span class="folio">3</span>
</section>

<section class="pg chap" data-name="1.1 · Vektorok és lineáris kombinációk">
  <p class="kicker">1.1, vektorok</p>
  <h2>Mi az a vektor, és mi a lineáris kombináció?</h2>
  <p class="dropcap">Egy síkbeli vektor egyszerűen két rendezett szám: a $(3,2)$ azt mondja, lépj hármat jobbra és kettőt fölfelé. Oszlopként is írjuk: $\binom{3}{2}$. Hely, sebesség, erő vagy áram — ami nagyságból és irányból áll, az vektor.</p>
  <figure class="fig">${vektorok}<figcaption>Balra egyetlen vektor. Jobbra két lépés egymás után fűzve: (2, 1) + (1, 3) = (3, 4).</figcaption></figure>
  <p>Két alapműveletünk van. Az <i>összeadás</i> koordinátánként történik (két lépés egymás után), a <i>skalárral szorzás</i> pedig megnyújtja vagy megfordítja a nyilat: $2\binom{2}{1}=\binom{4}{2}$, $-1\binom{2}{1}=\binom{-2}{-1}$.</p>
  <div class="formula">$$c\,u + d\,v = c\begin{pmatrix}2\\1\end{pmatrix} + d\begin{pmatrix}1\\3\end{pmatrix},\qquad 2u - v = \begin{pmatrix}3\\-1\end{pmatrix}$$</div>
  <p>Ha két vektort számokkal megszorzunk és összeadunk ($cu+dv$), azt <i>lineáris kombinációnak</i> hívjuk. Strang egész könyve ebből az egyetlen műveletből nő ki: ha $c$ és $d$ végigfut az összes valós számon, két nem párhuzamos vektor kombinációi bejárják az egész síkot!</p>
  <p class="takeaway"><b>A lineáris algebra alapköve</b>Összeadás + nyújtás = lineáris kombináció. Minden mátrixszorzás és egyenletrendszer erről szól.</p>
  <span class="folio">4</span>
</section>

<section class="pg chap" data-name="1.1 · Sor-kép és oszlop-kép">
  <p class="kicker">1.1, egyenletrendszerek két arca</p>
  <h2>Két szemüveg ugyanarra az egyenletre</h2>
  <p class="dropcap">Nézzük meg Strang klasszikus kétismeretlenes egyenletrendszerét: $2x-y=0$ és $-x+2y=3$. Két teljesen eltérő — mégis ugyanoda vezető — módon rajzolhatod le!</p>
  <figure class="fig">${sorOszlop}<figcaption>Balra a sor-kép: a két egyenes a (1, 2) pontban metszi egymást. Jobbra az oszlop-kép: 1·(2,−1) + 2·(−1,2) = (0,3).</figcaption></figure>
  <p><b>1. A sor-kép (iskolai módszer):</b> minden sor egy egyenes a síkon. Az első az $y=2x$, a második az $y=\frac{1}{2}x+\frac{3}{2}$. A megoldás a két egyenes metszéspontja: $(x,y)=(1,2)$.</p>
  <p><b>2. Az oszlop-kép (Strang módszere):</b> olvassuk függőlegesen az egyenletet! Milyen $x$ és $y$ súlyokkal kell összekeverni a két oszlopvektort, hogy megkapjuk a jobb oldali $b$ vektort?</p>
  <div class="formula">$$x\begin{pmatrix}2\\-1\end{pmatrix} + y\begin{pmatrix}-1\\2\end{pmatrix} = \begin{pmatrix}0\\3\end{pmatrix} \;\Longrightarrow\; x=1,\; y=2$$</div>
  <p class="takeaway"><b>Miért erősebb az oszlop-kép?</b>Három egyenletnél még el tudsz képzelni három síkot, de tíz ismeretlennél a tíz dimenziós síkok helyett az oszlopvektorok kombinációja tisztán működik tovább!</p>
  <span class="folio">5</span>
</section>

<section class="pg chap" data-name="1.1 · Lépésenként megoldott feladatok">
  <p class="kicker">1.1, kidolgozott feladatok</p>
  <h2>Vektorok és lineáris kombinációk: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Keverd ki az $(5,5)$ vektort az $u=(1,2)$ és $v=(3,1)$ vektorokból!</b> Keressük $c$ és $d$ számokat úgy, hogy $c\binom{1}{2}+d\binom{3}{1}=\binom{5}{5}$.<br>
    <i>1. lépés (koordinátákra bontás):</i> $c+3d=5$ és $2c+d=5$.<br>
    <i>2. lépés (kiküszöbölés):</i> Az elsőt megszorozva $2$-vel ($2c+6d=10$) és kivonva belőle a másodikat: $5d=5\implies \mathbf{d=1}$.<br>
    <i>3. lépés (visszahelyettesítés és próba):</i> $c=5-3\cdot1=\mathbf{2}$. Ellenőrzés: $2\binom{1}{2}+1\binom{3}{1}=\binom{2+3}{4+1}=\binom{5}{5}$.</li>
    <li><b>Írd fel sor-képpel és oszlop-képpel is az $x+2y=5,\; 3x-y=1$ rendszert, és oldd meg!</b><br>
    <i>1. lépés (oszlop-kép):</i> $x\binom{1}{3}+y\binom{2}{-1}=\binom{5}{1}$.<br>
    <i>2. lépés (megoldás):</i> A másodikból $y=3x-1$; beírva az elsőbe: $x+2(3x-1)=5\implies 7x=7\implies \mathbf{x=1}$, innen $\mathbf{y=2}$.<br>
    <i>3. lépés (ellenőrzés mindkét képpel):</i> Sor-kép: $1+4=5$ és $3-2=1$. Oszlop-kép: $1\binom{1}{3}+2\binom{2}{-1}=\binom{5}{1}$.</li>
  </ol>
  <p class="takeaway"><b>Mindig ellenőrizd a végén</b>Egyetlen vektoros visszahelyettesítés azonnal lebuktat minden előjelhibát.</p>
  <span class="folio">6</span>
</section>

<section class="pg chap" data-name="1.2 · A mátrix két oszlopa és a linearitás">
  <p class="kicker">1.2, a mátrix mint gép</p>
  <h2>A mátrix két oszlopa</h2>
  <p class="dropcap">A négy szám valójában két megérkezési pont. Egy $A$ mátrix első oszlopa megmondja, hová kerül az $e_1=(1,0)$, a második pedig, hová kerül az $e_2=(0,1)$. Nézzük a nyitólap $A=\left(\begin{smallmatrix}2&1\\0&1\end{smallmatrix}\right)$ mátrixát: $e_1\mapsto(2,0)$, $e_2\mapsto(1,1)$.</p>
  <figure class="fig">${oszlopok}<figcaption>Minden (x₁, x₂) pont az új oszlopok ugyanazzal az x₁, x₂ súllyal képzett kombinációjába kerül.</figcaption></figure>
  <p>Miért elég ez a két pont az egész sík leírásához? Mert bármely $x=(x_1,x_2)$ pont felírható $x=x_1 e_1+x_2 e_2$ alakban, és egy <i>lineáris leképezés</i> megtartja a lineáris kombinációkat:</p>
  <div class="formula">$$A(c u + d v) = c\,Au + d\,Av \;\Longrightarrow\; Ax = x_1(Ae_1) + x_2(Ae_2)$$</div>
  <p>Ennek két fontos geometriai következménye van. Először: az origó mindig a helyén marad ($A0=0$), tehát puszta mátrixszorzással nem tudsz eltolni. Másodszor: minden egyenesből egyenes (vagy pont), és párhuzamos egyenesekből párhuzamosak lesznek — a négyzetrács szabályos paralelogramma-ráccsá torzul.</p>
  <p class="takeaway"><b>A mátrix definíciója</b>$Ax$ egyszerűen $A$ oszlopainak lineáris kombinációja az $x$ koordinátáival mint súlyokkal.</p>
  <span class="folio">7</span>
</section>

<section class="pg chap" data-name="1.2 · Ax kétféle kiszámítása">
  <p class="kicker">1.2, számolás két szemüveggel</p>
  <h2>Hogyan számoljuk ki $Ax$-et?</h2>
  <p class="dropcap">Szorozzuk meg az $A=\left(\begin{smallmatrix}2&1\\3&-1\end{smallmatrix}\right)$ mátrixot az $x=\binom{4}{-2}$ vektorral! Két teljesen egyenértékű módszer van — érdemes mindkettőt csukott szemmel ismerni.</p>
  <figure class="fig">${ketUt}<figcaption>Balra oszloponként (geometriai kép), jobbra soronként (gyors kézi számolás). Mindkettő (6, 14)-et ad.</figcaption></figure>
  <p><b>1. Oszloponként (a mélyebb kép):</b> vegyél $4$-szer az első oszlopból és $-2$-szer a másodikból:</p>
  <div class="formula">$$Ax = 4\begin{pmatrix}2\\3\end{pmatrix} + (-2)\begin{pmatrix}1\\-1\end{pmatrix} = \begin{pmatrix}8-2\\12+2\end{pmatrix} = \begin{pmatrix}6\\14\end{pmatrix}$$</div>
  <p><b>2. Soronként (skalárszorzattal):</b> az eredmény első száma az első sor és $x$ szorzata ($2\cdot4+1\cdot(-2)=6$), a második száma a második sor és $x$ szorzata ($3\cdot4+(-1)\cdot(-2)=14$).</p>
  <p>Miért adnak mindig ugyanazt? Mert mindkettő pontosan a $(a_{11}x_1+a_{12}x_2,\; a_{21}x_1+a_{22}x_2)$ kifejezést számolja ki — csak az oszlopkép egyben mutatja a kimenet geometriáját, míg a sorkép számolásnál gyors.</p>
  <p class="takeaway"><b>Mikor melyiket használd?</b>Ha elméletet értesz meg (mi érhető el $Ax$-szel?), gondolj az oszlopokra. Ha konkrét számokat szorzol papíron, a sorok gyorsabbak.</p>
  <span class="folio">8</span>
</section>

<section class="pg chap" data-name="1.2 · Gauss-elimináció és A = LU">
  <p class="kicker">1.2, Gauss-elimináció</p>
  <h2>Hogyan oldjuk meg $Ax=b$-t? Elimináció és $A=LU$</h2>
  <p class="dropcap">Két egyenletet könnyű fejben megoldani, de százat már terv szerint kell. A <i>Gauss-elimináció</i> ötlete pofonegyszerű: a sorokból kivonjuk a felsőbb sorok megfelelő többszöröseit, amíg a főátló alá csupa nulla nem kerül — vagyis felső háromszögmátrixot ($U$) nem kapunk.</p>
  <figure class="fig">${elim}<figcaption>A 2-es pivot alól a 2-es szorzóval tüntetjük el a 4-est. A szorzókat az L alsó háromszögmátrix őrzi meg.</figcaption></figure>
  <p>Nézzük $A=\left(\begin{smallmatrix}2&1\\4&-6\end{smallmatrix}\right)$-n! Az első <i>pivot</i> a bal felső $2$. Hogy alatta a $4$ eltűnjön, a második sorból kivonjuk az első $\ell_{21}=4/2=2$-szeresét. Ezt az $E_{21}=\left(\begin{smallmatrix}1&0\\-2&1\end{smallmatrix}\right)$ eliminációs mátrix végzi el:</p>
  <div class="formula">$$\begin{aligned}E_{21}A &= \begin{pmatrix}1&0\\-2&1\end{pmatrix}\begin{pmatrix}2&1\\4&-6\end{pmatrix}=\begin{pmatrix}2&1\\0&-8\end{pmatrix}=U\\ A &= \begin{pmatrix}1&0\\2&1\end{pmatrix}\begin{pmatrix}2&1\\0&-8\end{pmatrix}=LU\end{aligned}$$</div>
  <p>Ugyanez működik $3\times3$-ban is! A $\left(\begin{smallmatrix}1&2&1\\3&8&1\\0&4&1\end{smallmatrix}\right)$ mátrixnál előbb $\text{sor}_2-3\cdot\text{sor}_1$ ad $(0,2,-2)$-t, majd $\text{sor}_3-2\cdot\text{sor}_2$ ad $(0,0,5)$-öt: a három pivot $1, 2, 5$, és $L=\left(\begin{smallmatrix}1&0&0\\3&1&0\\0&2&1\end{smallmatrix}\right)$, $U=\left(\begin{smallmatrix}1&2&1\\0&2&-2\\0&0&5\end{smallmatrix}\right)$, pontosan $LU=A$!</p>
  <p class="takeaway"><b>Miért kincs az $A=LU$?</b>Ha $U$ megvan, $Ux=c$ alulról felfelé másodpercek alatt megoldható — és ha új $b$ jobb oldal jön, nem kell újrakezdeni az eliminációt!</p>
  <span class="folio">9</span>
</section>

<section class="pg chap" data-name="1.2 · Lépésenként megoldott feladatok">
  <p class="kicker">1.2, kidolgozott feladatok</p>
  <h2>Mátrixok és elimináció: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Oldd meg eliminációval a $\left(\begin{smallmatrix}2&1\\4&-6\end{smallmatrix}\right)\binom{x}{y}=\binom{4}{-8}$ rendszert!</b><br>
    <i>1. lépés (előre elimináció):</i> A szorzó $\ell_{21}=4/2=2$. Vonjuk ki a 2. sorból az 1. sor kétszeresét mindkét oldalon: $2x+y=4$, alatta $0\cdot x+(-6-2)y=-8-8\implies -8y=-16$.<br>
    <i>2. lépés (visszahelyettesítés):</i> Alulról felfelé: $\mathbf{y=2}$, majd $2x+2=4\implies \mathbf{x=1}$.<br>
    <i>3. lépés (próba):</i> $2\cdot1+2=4$ és $4\cdot1-6\cdot2=-8$ — pontos!</li>
    <li><b>Oldd meg $A=LU$-val a 9. lap $3\times3$-as rendszerét $b=(2,12,2)$ jobb oldalra!</b> ($L=\left(\begin{smallmatrix}1&0&0\\3&1&0\\0&2&1\end{smallmatrix}\right)$, $U=\left(\begin{smallmatrix}1&2&1\\0&2&-2\\0&0&5\end{smallmatrix}\right)$.)<br>
    <i>1. lépés ($Lc=b$ előre):</i> $c_1=2$; $3c_1+c_2=12\implies c_2=6$; $2c_2+c_3=2\implies c_3=-10$.<br>
    <i>2. lépés ($Ux=c$ vissza):</i> $5x_3=-10\implies \mathbf{x_3=-2}$; $2x_2-2(-2)=6\implies \mathbf{x_2=1}$; $x_1+2(1)+(-2)=2\implies \mathbf{x_1=2}$.<br>
    <i>3. lépés (próba $Ax=b$):</i> $2+2-2=2$, $6+8-2=12$, $0+4-2=2$.</li>
  </ol>
  <p class="takeaway"><b>A pivot nem lehet nulla</b>Ha elimináció közben nulla kerül a pivot helyére, előbb sort kell cserélni egy alatta lévő nemnulla sorral; ha nincs ilyen, a mátrix szinguláris.</p>
  <span class="folio">10</span>
</section>

<section class="pg chap" data-name="1.3 · A 2×2 determináns levezetése">
  <p class="kicker">1.3, determináns</p>
  <h2>Honnan jön az $ad-bc$ képlet?</h2>
  <p class="dropcap">Az egységnégyzet területe $1$. Az $A=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$ mátrix paralelogrammát csinál belőle, amelyet az $(a,c)$ és $(b,d)$ oszlopvektorok feszítenek ki. De miért pont $ad-bc$ a területe? Vezessük le puszta elemi geometriával!</p>
  <figure class="fig">${detLevez}<figcaption>Példa: a (3, 1) és (1, 2) vektorok paralelogrammája egy 4×3-as téglalapban. A levágott részek területe 7, így marad 5 = 3·2 − 1·1.</figcaption></figure>
  <p>Tegyük az egész paralelogrammát egy $(a+b)$ széles és $(c+d)$ magas téglalapba ($a,b,c,d\gt0$, $ad\gt bc$). A téglalapból hat felesleges darabot kell levágnunk: két $\frac{1}{2}ac$ háromszöget, két $\frac{1}{2}bd$ háromszöget és két $bc$ kis téglalapot!</p>
  <div class="formula">$$\begin{aligned}T &= (a+b)(c+d) - 2\cdot\frac{ac}{2} - 2\cdot\frac{bd}{2} - 2bc\\ &= (ac+ad+bc+bd) - ac - bd - 2bc = ad - bc\end{aligned}$$</div>
  <p>Minden $ac$, $bd$ kiesik, és a $+bc-2bc=-bc$ marad! Mivel bármely alakzat felbontható apró négyzetekre, a determináns <b>minden</b> síkidom (kör, háromszög, térkép) területét pontosan ugyanannyiszorosára változtatja.</p>
  <p class="takeaway"><b>A képlet mögött egy olló van</b>Nem kellett semmi varázslat: egyetlen nagy téglalapból kivágtuk a hat szélső darabot, és megkaptuk az $ad-bc$-t.</p>
  <span class="folio">11</span>
</section>

<section class="pg chap" data-name="1.3 · Előjel, összelapulás és szorzatszabály">
  <p class="kicker">1.3, a determináns három arca</p>
  <h2>Előjel, nulla és két mozgás területe</h2>
  <p class="dropcap">A determináns nem csak nagyság: van <i>előjele</i> is, és lehet pontosan <i>nulla</i>. Mindkettőnek közvetlen, látható jelentése van.</p>
  <figure class="fig">${elojel}<figcaption>Balra a tükrözés átfordítja a síkot (det = −1). Jobbra az 1 2, 2 4 mátrix egyetlen egyenesre lapítja a négyzetet (det = 0).</figcaption></figure>
  <p><b>Negatív determináns ($\det A\lt 0$):</b> a sík <i>átfordul</i>, mintha egy átlátszó fóliát megfordítanál a kezedben. Az $e_1$-től $e_2$-ig vezető forgásirány az óramutatóval ellentétesről azzal megegyezőre vált. A terület abszolút értéke $|\det A|$.</p>
  <p><b>Nulla determináns ($\det A=0$):</b> a két oszlop egy egyenesbe esik (például $(1,2)$ és $(2,4)$). A négyzet területe eltűnik, a sík vonallá lapul össze — és ami összelapult, azt nem lehet egyértelműen visszacsinálni!</p>
  <div class="formula">$$\det(AB) = (\det A)\cdot(\det B)$$</div>
  <p>Miért igaz a szorzatszabály? Ha $B$ megszorozza minden alakzat területét $\det B$-vel, majd $A$ az eredményt megszorozza $\det A$-val, a teljes területváltozás pontosan a két szorzó szorzata!</p>
  <p class="takeaway"><b>Egyetlen szám elárulja a sorsát</b>$\det A\ne 0$: visszafordítható. $\det A=0$: összelapít, nincs inverz. $\det A\lt 0$: közben át is fordít.</p>
  <span class="folio">12</span>
</section>

<section class="pg chap" data-name="1.3 · A 3×3 determináns és a térfogat">
  <p class="kicker">1.3, három dimenzióban</p>
  <h2>A $3\times3$-as determináns: térfogat és pivotok</h2>
  <p class="dropcap">Három dimenzióban a mátrixnak három oszlopa van, és az egységkockából egy ferde dobozt (<i>paralelepipedont</i>) csinál. A $3\times3$-as determináns ennek az előjeles <b>térfogata</b> — és kétféleképpen is kiszámolhatod.</p>
  <figure class="fig">${det3d}<figcaption>Balra a három oszlopvektor által kifeszített doboz térfogata. Jobbra a kofaktor-kifejtés sakktábla-előjelei.</figcaption></figure>
  <p><b>1. Kofaktor-kifejtés az első sor szerint:</b> végigmegyünk az első sor elemein $+, -, +$ előjelekkel, és mindegyiket megszorozzuk a maradék $2\times2$-es almátrix (<i>minor</i>) determinánsával:</p>
  <div class="formula">$$\det\begin{pmatrix}a&b&c\\d&e&f\\g&h&i\end{pmatrix} = a(ei-fh) - b(di-fg) + c(dh-eg)$$</div>
  <p><b>2. Gyorsabb út eliminációból:</b> mivel sorok kivonása nem változtatja meg a paralelepipedon térfogatát (nyírás!), $\det A = \det U = \text{pivotok szorzata}$! Próbáljuk ki a 9. lap $A=\left(\begin{smallmatrix}1&2&1\\3&8&1\\0&4&1\end{smallmatrix}\right)$ mátrixán: pivotokkal $1\cdot2\cdot5=\mathbf{10}$; kofaktorral $1(8-4)-2(3-0)+1(12-0)=4-6+12=\mathbf{10}$!</p>
  <p class="takeaway"><b>Számítógép sosem kofaktorozik</b>Nagy mátrixnál a kofaktor-kifejtés $n!$ lépés (lehetetlen), az $A=LU$ pivot-szorzat viszont villámgyors!</p>
  <span class="folio">13</span>
</section>

<section class="pg chap" data-name="1.3 · Lépésenként megoldott feladatok">
  <p class="kicker">1.3, kidolgozott feladatok</p>
  <h2>Determináns és terület: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Paralelogramma területe és oszlopcsere.</b> Mekkora a $(3,1)$ és $(1,4)$ vektorok által kifeszített paralelogramma területe? Mi történik a determinánssal, ha felcseréljük a két oszlopot?<br>
    <i>1. lépés:</i> $A=\left(\begin{smallmatrix}3&1\\1&4\end{smallmatrix}\right)$, innen $\det A=3\cdot4-1\cdot1=\mathbf{11}$. A terület $11$ területegység.<br>
    <i>2. lépés (oszlopcsere):</i> $B=\left(\begin{smallmatrix}1&3\\4&1\end{smallmatrix}\right)$, innen $\det B=1\cdot1-3\cdot4=\mathbf{-11}$.<br>
    <i>3. lépés (jelentése):</i> A paralelogramma területe maradt $11$, de két oszlop cseréje mindig <b>előjelet vált</b>, mert megfordítja az orientációt.</li>
    <li><b>$3\times3$-as determináns kofaktorral.</b> Számítsd ki $M=\left(\begin{smallmatrix}2&1&0\\1&3&1\\0&2&2\end{smallmatrix}\right)$ determinánsát az első sor szerint!<br>
    <i>1. lépés (1. elem, $+$):</i> $+2\cdot\det\left(\begin{smallmatrix}3&1\\2&2\end{smallmatrix}\right)=2\cdot(6-2)=+8$.<br>
    <i>2. lépés (2. elem, $-$):</i> $-1\cdot\det\left(\begin{smallmatrix}1&1\\0&2\end{smallmatrix}\right)=-1\cdot(2-0)=-2$.<br>
    <i>3. lépés (3. elem, $+$):</i> $+0\cdot(\dots)=0$. Összesen: $\det M=8-2+0=\mathbf{6}$.</li>
  </ol>
  <p class="takeaway"><b>Keress nullákat a sorokban</b>Kofaktor-kifejtésnél bármelyik sor vagy oszlop választható — mindig azt válaszd, amelyikben a legtöbb a nulla!</p>
  <span class="folio">14</span>
</section>

<section class="pg chap" data-name="1.4 · Az inverz mátrix levezetése">
  <p class="kicker">1.4, az inverz mátrix</p>
  <h2>A visszaút: a $2\times2$-es inverz levezetése</h2>
  <p class="dropcap">Ha egy $A$ mozgás nem lapította össze a síkot ($\det A\ne 0$), minden képponthoz egyetlen eredeti pont tartozik. A visszaút maga is lineáris mozgás: ő az $A^{-1}$ <i>inverz mátrix</i>, amelyre $A^{-1}A=AA^{-1}=I$ (az $I=\left(\begin{smallmatrix}1&0\\0&1\end{smallmatrix}\right)$ egységmátrix).</p>
  <figure class="fig">${inverz}<figcaption>Ha M megkétszerezi a területet (det = 2), akkor M⁻¹ a felére kicsinyíti (det = 1/2), és minden pontot visszatesz a helyére.</figcaption></figure>
  <p>Vezessük le a $2\times2$-es inverz képletét! Próbáljuk meg megszorozni $A=\left(\begin{smallmatrix}a&b\\c&d\end{smallmatrix}\right)$-t a „főátló cserélve, mellékátló mínuszolva” $\left(\begin{smallmatrix}d&-b\\-c&a\end{smallmatrix}\right)$ mátrixszal:</p>
  <div class="formula">$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}d&-b\\-c&a\end{pmatrix} = \begin{pmatrix}ad-bc & -ab+ba\\cd-dc & -bc+ad\end{pmatrix} = (ad-bc)\,I$$</div>
  <p>A két mellékátló-elem pontosan kiejti egymást! Így elég leosztani a $\det A=ad-bc$ számmal (pont ezért kell $\det A\ne0$):</p>
  <div class="formula">$$A^{-1} = \frac{1}{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix},\qquad \begin{pmatrix}2&1\\0&1\end{pmatrix}^{-1} = \frac{1}{2}\begin{pmatrix}1&-1\\0&2\end{pmatrix}$$</div>
  <p class="takeaway"><b>Mire jó az inverz?</b>Ha $Ax=b$, és ismered $A^{-1}$-et, egyetlen szorzással megvan a megoldás: $x=A^{-1}b$. És mindig igaz: $\det(A^{-1})=1/\det A$.</p>
  <span class="folio">15</span>
</section>

<section class="pg chap" data-name="1.4 · Gauss–Jordan és a szorzat inverze">
  <p class="kicker">1.4, Gauss–Jordan és (AB)⁻¹</p>
  <h2>Hogyan találjuk meg $A^{-1}$-et nagyobb mátrixnál?</h2>
  <p class="dropcap">A $2\times2$-es képlet szép, de $3\times3$-ban vagy $10\times10$-ben már nem használjuk. Helyette a <i>Gauss–Jordan eljárás</i> egyetlen ötlettel megadja $A^{-1}$-et: tegyük egymás mellé $A$-t és $I$-t ($[A\mid I]$), és ugyanazokkal a sorműveletekkel alakítsuk át a bal oldalt $I$-vé — ekkor a jobb oldalon automatikusan $A^{-1}$ jelenik meg!</p>
  <p>Próbáljuk ki $A=\left(\begin{smallmatrix}1&3\\2&7\end{smallmatrix}\right)$-en! 1. $\text{sor}_2-2\cdot\text{sor}_1$: $\left(\begin{smallmatrix}1&3&\mid&1&0\\0&1&\mid&-2&1\end{smallmatrix}\right)$. 2. Felfelé elimináció, $\text{sor}_1-3\cdot\text{sor}_2$: $\left(\begin{smallmatrix}1&0&\mid&7&-3\\0&1&\mid&-2&1\end{smallmatrix}\right)$. Kész: $A^{-1}=\left(\begin{smallmatrix}7&-3\\-2&1\end{smallmatrix}\right)$!</p>
  <figure class="fig">${zokni}<figcaption>A „zokni–cipő” szabály: amit utoljára tettél fel (A), azt kell először levenned (A⁻¹).</figcaption></figure>
  <p>Miért működik a Gauss–Jordan? Mert minden sorművelet balról szorzás egy mátrixszal: ha az összes lépés szorzata $M$, akkor $MA=I\implies M=A^{-1}$, a jobb oldalon pedig éppen $MI=M=A^{-1}$ jön ki!</p>
  <div class="formula">$$(AB)^{-1} = B^{-1}A^{-1}$$</div>
  <p class="takeaway"><b>A sorrend megfordul!</b>Ha előbb $B$-t, majd $A$-t alkalmaztad, visszafelé előbb $A^{-1}$-et, majd $B^{-1}$-et kell végrehajtanod.</p>
  <span class="folio">16</span>
</section>

<section class="pg chap" data-name="1.4 · Amikor det A = 0: nulla vagy végtelen sok megoldás">
  <p class="kicker">1.4, a szinguláris eset</p>
  <h2>Mi történik, ha nincs inverz ($\det A = 0$)?</h2>
  <p class="dropcap">Ha $\det A=0$, a mátrix <i>szinguláris</i>: nem tudunk visszafelé menni. De ez még nem jelenti automatikusan azt, hogy az $Ax=b$ egyenletnek nincs megoldása! Két nagyon különböző eset fordulhat elő.</p>
  <figure class="fig">${szing}<figcaption>Az A = [2 4 ; 1 2] mátrix oszloptere egyetlen egyenes. Ha b rajta van: végtelen sok megoldás. Ha nincs rajta: nulla.</figcaption></figure>
  <p>Nézzük meg az $A=\left(\begin{smallmatrix}2&4\\1&2\end{smallmatrix}\right)$ mátrixot! A második oszlop pontosan az első kétszerese: $(4,2)=2\cdot(2,1)$, így $\det A=4-4=0$. Bármilyen $x_1, x_2$ súlyt választasz, $Ax=x_1\binom{2}{1}+x_2\binom{4}{2}=(x_1+2x_2)\binom{2}{1}$ <b>mindig</b> a $(2,1)$ irányú egyenesre esik!</p>
  <p><b>1. eset — $b=(4,2)$ (rajta van az egyenesen):</b> $x_1+2x_2=2$. Megoldás $(2,0)$, $(0,1)$, $(-2,2)$ és <b>végtelen sok</b> másik pont! A két sor-egyenes egybeesik.</p>
  <p><b>2. eset — $b=(4,3)$ (nincs rajta az egyenesen):</b> lehetetlen a $(2,1)$ többszöröséből $(4,3)$-at keverni — <b>nulla megoldás</b>! A sor-képben a $2x+4y=4$ és $x+2y=3$ egyenesek párhuzamosak, sosem találkoznak.</p>
  <p class="takeaway"><b>Előrejelzés a 3. fejezethez</b>Azt a vonalat, ahová $Ax$ eljut, <i>oszloptérnek</i> hívják; azt a vonalat, amelyik a nullába lapul, <i>nulltérnek</i>.</p>
  <span class="folio">17</span>
</section>

<section class="pg chap" data-name="1.4 · Lépésenként megoldott feladatok">
  <p class="kicker">1.4, kidolgozott feladatok</p>
  <h2>Inverz és megoldhatóság: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>$2\times2$-es inverz és egyenletrendszer.</b> Számítsd ki $A=\left(\begin{smallmatrix}3&2\\4&3\end{smallmatrix}\right)$ inverzét, és oldd meg vele az $Ax=\binom{5}{7}$ egyenletet!<br>
    <i>1. lépés (determináns):</i> $\det A=3\cdot3-2\cdot4=9-8=1\ne0$, tehát létezik $A^{-1}$.<br>
    <i>2. lépés (képlet):</i> $A^{-1}=\frac{1}{1}\left(\begin{smallmatrix}3&-2\\-4&3\end{smallmatrix}\right)=\mathbf{\left(\begin{smallmatrix}3&-2\\-4&3\end{smallmatrix}\right)}$.<br>
    <i>3. lépés (megoldás):</i> $x=A^{-1}b=\left(\begin{smallmatrix}3&-2\\-4&3\end{smallmatrix}\right)\binom{5}{7}=\binom{15-14}{-20+21}=\mathbf{\binom{1}{1}}$. Próba: $3+2=5$, $4+3=7$.</li>
    <li><b>Gauss–Jordan $3\times3$-as alsó háromszögmátrixra.</b> Keresd meg $L=\left(\begin{smallmatrix}1&0&0\\2&1&0\\0&3&1\end{smallmatrix}\right)$ inverzét!<br>
    <i>1. lépés ($\text{sor}_2-2\cdot\text{sor}_1$):</i> a 2. sorban balra $(0,1,0)$, jobbra $(-2,1,0)$ jelenik meg.<br>
    <i>2. lépés ($\text{sor}_3-3\cdot\text{sor}_2$):</i> balra kész az $I$! Jobbra a 3. sor: $(0,0,1)-3(-2,1,0)=\mathbf{(6,-3,1)}$.<br>
    <i>3. lépés (tanulság):</i> $L^{-1}=\left(\begin{smallmatrix}1&0&0\\-2&1&0\\6&-3&1\end{smallmatrix}\right)$ — figyelj a $+6$-ra! A 2. lépés hatása továbbgyűrűzött a 3. sorba!</li>
  </ol>
  <p class="takeaway"><b>A $+6$ titka</b>Két egymást követő sorművelet ($E_{32}E_{21}$) sorrendje megfordul az inverzben, ezért nem elég csak minden nemnulla elemet mínuszolni!</p>
  <span class="folio">18</span>
</section>

<section class="pg chap" data-name="1.5 · Alapmozgások: nyújtás, nyírás, vetítés">
  <p class="kicker">1.5, öt alapmozgás (1/2)</p>
  <h2>Nyújtás, nyírás és vetítés</h2>
  <p class="dropcap">Mielőtt bonyolult mátrixokat tanulmányoznánk, ismerjük meg az öt „építőkockát”, amelyekből minden síkbeli lineáris leképezés megérthető. Az első három azonnal leolvasható a két oszlopából:</p>
  <figure class="fig">${alap3}<figcaption>A szaggatott a kiinduló egységnégyzet, a színes a képe. A nyírás elferdíti a négyzetet, de a területe 1 marad.</figcaption></figure>
  <p><b>1. Nyújtás (skálázás):</b> $\left(\begin{smallmatrix}k_1&0\\0&k_2\end{smallmatrix}\right)$. Mindkét tengely a helyén marad, csak a hosszuk változik; $\det=k_1 k_2$. Például $k_1=2, k_2=1$ kétszeresére nyújt vízszintesen ($\det=2$).</p>
  <p><b>2. Nyírás:</b> $\left(\begin{smallmatrix}1&k\\0&1\end{smallmatrix}\right)$. A vízszintes tengely mozdulatlan, a függőleges $k$-val jobbra dől. Meglepő: $\det=1\cdot1-k\cdot0=1$! Gondolj egy ferde papírkötegre: a lapok elcsúsznak, a papír mennyisége nem változik.</p>
  <p><b>3. Vetítés:</b> $\left(\begin{smallmatrix}1&0\\0&0\end{smallmatrix}\right)$. Az $x$-koordinátát meghagyja, az $y$-t lenullázza: minden pont az $x$-tengelyre lapul ($\det=0$). Ha kétszer vetítesz, semmi új nem történik ($P^2=P$).</p>
  <p class="takeaway"><b>Olvasd oszloponként!</b>Ne képleteket magolj: nézd meg, hová megy $(1,0)$ és hová $(0,1)$, és azonnal látod a mozgást.</p>
  <span class="folio">19</span>
</section>

<section class="pg chap" data-name="1.5 · Forgatás és tükrözés levezetése">
  <p class="kicker">1.5, öt alapmozgás (2/2)</p>
  <h2>A forgatási mátrix levezetése és a tükrözés</h2>
  <p class="dropcap">Hogyan írjuk fel mátrixszal a sík elforgatását $\theta$ szöggel az óramutatóval ellentétesen? Elég megkérdeznünk, hová kerül az $e_1=(1,0)$ és az $e_2=(0,1)$ az egységkörön!</p>
  <figure class="fig">${forgas}<figcaption>Balra a két tengely elfordulása θ szöggel megadja R(θ) oszlopait. Jobbra az y = x egyenesre tükrözés felcseréli a két koordinátát.</figcaption></figure>
  <p>Az $e_1=(1,0)$ vektor $\theta$-val elfordulva pontosan a $(\cos\theta,\;\sin\theta)$ pontba jut. Az $e_2=(0,1)$ vektor $90^\circ$-kal előrébb jár: a $(-\sin\theta,\;\cos\theta)$ pontba kerül. Tegyük őket két oszlopba!</p>
  <div class="formula">$$R(\theta)=\begin{pmatrix}\cos\theta & -\sin\theta\\ \sin\theta & \cos\theta\end{pmatrix},\qquad \det R(\theta)=\cos^2\theta+\sin^2\theta=1$$</div>
  <p>Mi a forgatás inverze? Egyszerűen visszafordulunk $-\theta$-val! Mivel $\cos(-\theta)=\cos\theta$ és $\sin(-\theta)=-\sin\theta$, kapjuk, hogy $R(\theta)^{-1}=R(-\theta)=R(\theta)^T$ (a <i>transzponáltja</i>!). Például $90^\circ$-ra $R(90^\circ)=\left(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\right)$.</p>
  <p><b>Tükrözés:</b> az $x$-tengelyre $T_x=\left(\begin{smallmatrix}1&0\\0&-1\end{smallmatrix}\right)$, az $y=x$ átlóra $T_{yx}=\left(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\right)$. Mindkettőnél $\det=-1$, és kétszer tükrözve visszaérünk: $T^2=I$, tehát $T^{-1}=T$!</p>
  <p class="takeaway"><b>Hossz- és szögtartók</b>Mind a forgatás, mind a tükrözés megtartja a távolságokat; a 4. fejezetben <i>ortogonális mátrixként</i> találkozunk velük újra.</p>
  <span class="folio">20</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Kétcsuklós robotkar">
  <p class="kicker">1.5, mérnöki kitérő</p>
  <h2>Kétcsuklós robotkar forgatási mátrixokkal</h2>
  <p class="dropcap">Hol élnek a forgatási mátrixok a valóságban? Például minden ipari robotkar vezérlőjében! A csuklók szögét motorok mérik, a gépnek viszont azt kell tudnia, pontosan melyik $(x,y)$ pontban van a megfogó hegye.</p>
  <figure class="fig">${robotkar}<figcaption>Az első rúd 30°-kal fordul el, a második ehhez képest még 45°-kal (összesen 75°-ra). A végpont a két elmozdulás vektori összege.</figcaption></figure>
  <p>Legyen az első rúd $L_1=1{,}0\;\text{m}$, a második $L_2=0{,}8\;\text{m}$, a csuklók szöge pedig $\theta_1=30^\circ$ és relatív $\theta_2=45^\circ$! Mindkét rúd alaphelyzetben a vízszintes tengely mentén feküdt:</p>
  <ol class="steps">
    <li><b>1. csukló helye:</b> $p_1 = R(30^\circ)\binom{1{,}0}{0} = \binom{\cos 30^\circ}{\sin 30^\circ} = \mathbf{(0{,}866;\; 0{,}500)\;\text{m}}$.</li>
    <li><b>2. rúd a közös rendszerben:</b> előbb $45^\circ$-kal elfordítjuk a saját csuklójában, aztán az első kar $30^\circ$-ával együtt tovább: $p_2 = R(30^\circ)R(45^\circ)\binom{0{,}8}{0} = R(75^\circ)\binom{0{,}8}{0} = \mathbf{(0{,}207;\; 0{,}773)\;\text{m}}$.</li>
    <li><b>A megfogó végpontja:</b> $p = p_1 + p_2 = \mathbf{(1{,}073;\; 1{,}273)\;\text{m}}$.</li>
  </ol>
  <p class="takeaway"><b>Ugyanez működik 3D-ben is</b>Űrszondák, drónok, 3D játékok és végeselemes statikai programok minden képkockában forgatási mátrixokat szoroznak össze.</p>
  <span class="folio">21</span>
</section>

<section class="pg chap" data-name="1.5 · Lépésenként megoldott feladatok">
  <p class="kicker">1.5, kidolgozott feladatok</p>
  <h2>Alapmozgások: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>$60^\circ$-os forgatás kétszer.</b> Írd fel $R(60^\circ)$-ot, és alkalmazd a $v=(2,0)$ vektorra kétszer egymás után! ($\cos 60^\circ=\frac{1}{2}$, $\sin 60^\circ=\frac{\sqrt3}{2}$.)<br>
    <i>1. lépés (mátrix):</i> $R(60^\circ)=\frac{1}{2}\left(\begin{smallmatrix}1&-\sqrt3\\\sqrt3&1\end{smallmatrix}\right)$.<br>
    <i>2. lépés (első forgatás):</i> $v_1=R(60^\circ)\binom{2}{0}=\mathbf{(1,\;\sqrt3)}$ (hossza $\sqrt{1+3}=2$, megmaradt!).<br>
    <i>3. lépés (második forgatás):</i> $v_2=R(60^\circ)\binom{1}{\sqrt3}=\frac{1}{2}\binom{1-3}{\sqrt3+\sqrt3}=\mathbf{(-1,\;\sqrt3)}$ — pontosan $120^\circ$!</li>
    <li><b>Hatszoros nyírás és visszacsinálása.</b> Legyen $S=\left(\begin{smallmatrix}1&0{,}5\\0&1\end{smallmatrix}\right)$. Mennyi $S^2$, $S^6$ és $S^{-1}$?<br>
    <i>1. lépés ($S^2$):</i> $\left(\begin{smallmatrix}1&0{,}5\\0&1\end{smallmatrix}\right)\left(\begin{smallmatrix}1&0{,}5\\0&1\end{smallmatrix}\right)=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)$ — a nyírások egyszerűen összeadódnak!<br>
    <i>2. lépés ($S^6$):</i> $6\cdot0{,}5=3$, tehát $S^6=\mathbf{\left(\begin{smallmatrix}1&3\\0&1\end{smallmatrix}\right)}$ (és $\det S^6 = 1^6 = 1$).<br>
    <i>3. lépés (inverz):</i> Visszafelé toljuk a papírköteget: $S^{-1}=\mathbf{\left(\begin{smallmatrix}1&-0{,}5\\0&1\end{smallmatrix}\right)}$.</li>
  </ol>
  <p class="takeaway"><b>Geometria = gyors ellenőrzés</b>Forgatás után mindig ellenőrizd a vektor hosszát; nyírás után mindig $1$ a determináns.</p>
  <span class="folio">22</span>
</section>

<section class="pg chap" data-name="1.6 · Miért ilyen a mátrixszorzás?">
  <p class="kicker">1.6, mátrixszorzás levezetése</p>
  <h2>Miért pont ilyen a mátrixszorzás szabálya?</h2>
  <p class="dropcap">Sokan az egyetemen úgy találkoznak először a mátrixszorzással, mint egy érthetetlen „sor szorozva oszlop” recepttel. Pedig a szabály <b>egyetlen követelményből</b> fakad: két lineáris mozgás egymás után megint egyetlen mátrix legyen!</p>
  <figure class="fig">${szorzas}<figcaption>A B·A mátrixszorzat első oszlopa B(Ae₁), második oszlopa B(Ae₂). Mindig jobbról balra hat!</figcaption></figure>
  <p>Alkalmazzunk egy $x$ vektorra előbb $A$-t, aztán az eredményre $B$-t: ez $B(Ax)$. Milyen mátrix írja le ezt egyetlen lépésben? Elég megnéznünk, hová jut $e_1$ és $e_2$! Először $A$ elviszi $e_1$-et az $A$ első oszlopába ($a_1$), majd $B$ ezt elviszi $Ba_1$-be:</p>
  <div class="formula">$$BA = \begin{pmatrix}\vert & \vert \\ B a_1 & B a_2 \\ \vert & \vert\end{pmatrix} \;\Longleftrightarrow\; (BA)_{ij} = \sum_k B_{ik} A_{kj}$$</div>
  <p>Látod? A $BA$ mátrix $j$-edik oszlopa egyszerűen $B$ megszorozva $A$ $j$-edik oszlopával! Ha ezt kiszámoljuk soronként (8. lap), pontosan megkapjuk a klasszikus „$B$ $i$-edik sora szorozva $A$ $j$-edik oszlopával” képletet. A recept tehát nem önkényes — az egyetlen szabály, amellyel $(BA)x=B(Ax)$ mindig teljesül!</p>
  <p class="takeaway"><b>Mikor szorozható össze két mátrix?</b>$B$ ($m\times n$) és $A$ ($n\times p$) akkor és csak akkor, ha a belső méretek egyeznek — mert $B$-nek $n$ hosszú oszlopokat kell fogadnia.</p>
  <span class="folio">23</span>
</section>

<section class="pg chap" data-name="1.6 · Sorrend és a szorzás négy nézőpontja">
  <p class="kicker">1.6, AB ≠ BA és négy nézőpont</p>
  <h2>Miért számít a sorrend?</h2>
  <p class="dropcap">Számoknál $3\cdot5=5\cdot3$, de mozgásoknál a sorrend majdnem mindig számít! Lépj hármat előre, majd fordulj jobbra — aztán kezdd elölről, de előbb fordulj! Két teljesen különböző helyen állsz.</p>
  <figure class="fig">${sorrend}<figcaption>Ugyanaz a két lépés (B nyírás, T tükrözés) két sorrendben: a (0, 1) pont (1, −1)-be, illetve (−1, −1)-be érkezik.</figcaption></figure>
  <p>Számoljuk ki mindkét szorzatot $B=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)$ és $T=\left(\begin{smallmatrix}1&0\\0&-1\end{smallmatrix}\right)$ esetén:</p>
  <div class="formula">$$TB=\begin{pmatrix}1&1\\0&-1\end{pmatrix} \;\neq\; BT=\begin{pmatrix}1&-1\\0&-1\end{pmatrix}$$</div>
  <p><b>Strang négy nézőpontja $BA$-ra:</b> (1) <i>elemenként</i>: $B$ sorai $\cdot$ $A$ oszlopai; (2) <i>oszloponként</i>: $BA$ oszlopai a $B$ oszlopainak kombinációi; (3) <i>soronként</i>: $BA$ sorai az $A$ sorainak kombinációi; (4) <i>külső szorzatok összege</i>: $B$ $k$-adik oszlopa szorozva $A$ $k$-adik sorával, összeadva!</p>
  <p class="takeaway"><b>A zárójel viszont átrakható!</b>$AB\ne BA$, de <i>asszociatív</i>: $(AB)C=A(BC)$ — mert ugyanaz a három mozgás sorrendben, akárhogy csoportosítod.</p>
  <span class="folio">24</span>
</section>

<section class="pg chap" data-name="1.6 · Lépésenként megoldott feladatok">
  <p class="kicker">1.6, kidolgozott feladatok</p>
  <h2>Mátrixszorzás: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Vezesd le $\cos(\alpha+\beta)$ és $\sin(\alpha+\beta)$ képletét egyetlen mátrixszorzásból!</b><br>
    <i>1. lépés (geometria):</i> Előbb $\beta$-val, majd $\alpha$-val forgatni ugyanaz, mint egyszerre $(\alpha+\beta)$-val: $R(\alpha)R(\beta)=R(\alpha+\beta)$.<br>
    <i>2. lépés (szorzás első oszlopa):</i> $\left(\begin{smallmatrix}\cos\alpha&-\sin\alpha\\\sin\alpha&\cos\alpha\end{smallmatrix}\right)\binom{\cos\beta}{\sin\beta}=\binom{\cos\alpha\cos\beta-\sin\alpha\sin\beta}{\sin\alpha\cos\beta+\cos\alpha\sin\beta}$.<br>
    <i>3. lépés (leolvasás):</i> Ez épp $R(\alpha+\beta)$ első oszlopa, $\binom{\cos(\alpha+\beta)}{\sin(\alpha+\beta)}$ — egy sor alatt bebizonyítottuk mindkét addíciós tételt!</li>
    <li><b>Szorozd össze $\left(\begin{smallmatrix}1&2\\3&1\end{smallmatrix}\right)\left(\begin{smallmatrix}2&-1\\1&4\end{smallmatrix}\right)$-t kétféleképpen (sor$\times$oszlop és külső szorzat)!</b><br>
    <i>1. lépés (sor$\times$oszlop):</i> $(1\cdot2+2\cdot1,\; 1(-1)+2\cdot4)=(4,7)$; alul $(3\cdot2+1\cdot1,\; 3(-1)+1\cdot4)=(7,1)$.<br>
    <i>2. lépés (külső szorzatok):</i> $\binom{1}{3}(2\;-1)+\binom{2}{1}(1\;4)=\left(\begin{smallmatrix}2&-1\\6&-3\end{smallmatrix}\right)+\left(\begin{smallmatrix}2&8\\1&4\end{smallmatrix}\right)=\mathbf{\left(\begin{smallmatrix}4&7\\7&1\end{smallmatrix}\right)}$.</li>
  </ol>
  <p class="takeaway"><b>Soha nem kell bemagolni az addíciós képleteket</b>Elég, ha emlékszel $R(\theta)$-ra, és egyetlen szorzás visszaadja mindkettőt.</p>
  <span class="folio">25</span>
</section>

<section class="pg chap" data-name="1. fejezet · Összekötő feladat">
  <p class="kicker">1. fejezet, összekötő feladat</p>
  <h2>A fejezet eszközei egyetlen feladatban</h2>
  <p class="dropcap">Zárjuk be a kört a 3. lap nyitómátrixával! Alakítsuk át a síkot két alapmozgással egymás után: előbb vízszintesen kétszerezzünk ($B=\left(\begin{smallmatrix}2&0\\0&1\end{smallmatrix}\right)$), majd nyírjunk ($A=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)$). Kövessük végig az eredményt, a területet és a visszaút mátrixát!</p>
  <figure class="fig">${korZaras}<figcaption>A 3. lap nyitómátrixa pontosan egy nyújtás és egy nyírás szorzata: C = A·B, területe 2·1 = 2, inverze B⁻¹·A⁻¹.</figcaption></figure>
  <ol class="steps">
    <li><b>Eredő mátrix ($C=AB$):</b> $C=\left(\begin{smallmatrix}1&1\\0&1\end{smallmatrix}\right)\left(\begin{smallmatrix}2&0\\0&1\end{smallmatrix}\right)=\mathbf{\left(\begin{smallmatrix}2&1\\0&1\end{smallmatrix}\right)}$ — pontosan a 3. lap nyitómátrixa! Az $(1,1)$ pont képe $C\binom{1}{1}=\binom{3}{1}$.</li>
    <li><b>Terület a szorzatszabályból:</b> $\det B=2$, $\det A=1\implies \det C=\det A\cdot\det B=\mathbf{2}$.</li>
    <li><b>Visszaút fordított sorrendben ($C^{-1}=B^{-1}A^{-1}$):</b> $B^{-1}=\left(\begin{smallmatrix}0{,}5&0\\0&1\end{smallmatrix}\right)$, $A^{-1}=\left(\begin{smallmatrix}1&-1\\0&1\end{smallmatrix}\right)\implies C^{-1}=\mathbf{\left(\begin{smallmatrix}0{,}5&-0{,}5\\0&1\end{smallmatrix}\right)}$. Próba: $C^{-1}\binom{3}{1}=\binom{1{,}5-0{,}5}{1}=\binom{1}{1}$!</li>
  </ol>
  <p class="takeaway"><b>Így áll össze a kép</b>Egyetlen bonyolultabb mátrix egyszerű mozgások lánca — és minden tulajdonsága (terület, inverz) követi a lánc szabályait.</p>
  <span class="folio">26</span>
</section>

<section class="pg chap" data-name="1. fejezet · Áttekintő táblázat">
  <p class="kicker">1. fejezet, áttekintés</p>
  <h2>Az öt alapmozgás és a fő szabályok</h2>
  <p class="dropcap">Ezen a lapon egyetlen pillantással áttekintheted az öt alapmozgást és a mátrixalgebra négy alapszabályát, amelyekre a következő fejezetek (sajátvektorok, négy altér, ortogonalitás) épülnek.</p>
  <table class="mtab">
    <thead><tr><th>Mozgás</th><th>Mátrix ($2\times2$)</th><th>$\det$ és tulajdonság</th></tr></thead>
    <tbody>
      <tr><td><b>Nyújtás</b></td><td>$\left(\begin{smallmatrix}k_1&0\\0&k_2\end{smallmatrix}\right)$</td><td>$k_1k_2$, tengelyek maradnak</td></tr>
      <tr><td><b>Forgatás</b></td><td>$\left(\begin{smallmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{smallmatrix}\right)$</td><td>$+1$, $R^{-1}=R^T$</td></tr>
      <tr><td><b>Nyírás</b></td><td>$\left(\begin{smallmatrix}1&k\\0&1\end{smallmatrix}\right)$</td><td>$+1$, terület változatlan</td></tr>
      <tr><td><b>Tükrözés</b></td><td>$\left(\begin{smallmatrix}1&0\\0&-1\end{smallmatrix}\right)$</td><td>$-1$, átfordít, $T^2=I$</td></tr>
      <tr><td><b>Vetítés</b></td><td>$\left(\begin{smallmatrix}1&0\\0&0\end{smallmatrix}\right)$</td><td>$0$, lapít, $P^2=P$</td></tr>
    </tbody>
  </table>
  <p><b>Négy alapszabály:</b> (1) $A(cu+dv)=cAu+dAv$; (2) $\det(AB)=\det A\cdot\det B$; (3) $(AB)^{-1}=B^{-1}A^{-1}$; (4) $A=LU$ (elimináció $\implies \det A=\text{pivotok szorzata}$).</p>
  <p class="takeaway"><b>A következő kérdés</b>Vannak-e olyan irányok, amelyek a mozgás közben egyáltalán nem fordulnak el? Erről szól a 2. fejezet!</p>
  <span class="folio">27</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 1. fejezet">
  <p class="kicker">1. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Vektor és kombináció.</b> Két szám: mennyit jobbra, mennyit fölfelé. A $cu+dv$ lineáris kombináció a lineáris algebra alapköve.</li>
    <li><b>Két szemüveg $Ax=b$-re.</b> Sor-kép: metsző egyenesek. Oszlop-kép: az oszlopok megfelelő keveréke adja ki $b$-t.</li>
    <li><b>Mátrix és elimináció.</b> Az oszlopok az $e_1, e_2$ új helyei. Gauss-eliminációval $A=LU$, és a pivotok elárulják a megoldhatóságot.</li>
    <li><b>Determináns.</b> $ad-bc$, az előjeles terület-szorzó (3D-ben térfogat). Negatív: átfordít. Nulla: összelapít, nincs inverz.</li>
    <li><b>Inverz.</b> Ha $\det A\ne0$, $A^{-1}$ visszacsinálja a mozgást; $(AB)^{-1}=B^{-1}A^{-1}$ fordított sorrendben.</li>
    <li><b>Mátrixszorzás.</b> A $BA$ előbb $A$, aztán $B$; oszlopai $B(Ae_1), B(Ae_2)$. A sorrend általában nem cserélhető fel ($AB\ne BA$).</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Hová viszi a $90^\circ$-os forgatás az $(1,0)$ vektort? Miért $+1$ a determinánsa?</li>
      <li>Egy mátrix determinánsa $3$. Mekkora lesz egy $5\;\text{cm}^2$-es folt képe? És ha a determináns $-3$?</li>
      <li>A fénykép is vetítés (3D $\to$ 2D). Mi vész el közben, és miért nem lehet egyetlen képből visszaszámolni a távolságot?</li>
      <li>Igaz-e, hogy ha $AB=I$ négyzetes mátrixokra, akkor $\det A$ és $\det B$ egyike sem lehet nulla?</li>
    </ol>
  </div>
  <span class="folio">28</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">A kék rács az egész sík képe, az arany négyzet az egységnégyzeté. A szaggatott vonalak olyan irányok, amelyek nem fordulnak el — róluk szól majd a 2. fejezet.</p>
  <ol class="steps">
    <li><b>Nyújtás.</b> A determináns $1{,}26$, mert vízszintesen $1{,}8$-szoros, függőlegesen $0{,}7$-szeres a méret. Told a $d$-t is $1{,}8$-ra: $3{,}24$ lesz.</li>
    <li><b>Forgatás.</b> A négyzet elfordul, a determináns $1{,}01$. Azért nem pontosan $1$, mert a $0{,}87$ kerekített $\cos 30^\circ$.</li>
    <li><b>Nyírás.</b> Told ide-oda a $b$-t. A négyzet dől, a determináns nem mozdul: pontosan $1$ marad.</li>
    <li><b>Tükrözés.</b> Vidd a $d$-t lassan $1$-ről $-1$-re. Félúton, nullánál az egész sík egy vonalba csukódik, és a túloldalon fordítva nyílik ki.</li>
    <li><b>Vetítés.</b> A rács vonallá lapul. Innen nincs visszaút, a determináns nulla.</li>
  </ol>
  <p class="takeaway"><b>Próbáld előre</b>Állíts be négy számot, tippeld meg a determinánst ($ad-bc$), és csak utána nézz a kijelzőre!</p>
  <span class="folio">29</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A mátrix mozgása">
  <div class="demo-head"><h3>A mátrix mozgása</h3><span>húzd a csúszkákat</span></div>
  <div class="demo" data-demo="strang-a">
    <div class="dcv"><canvas aria-label="A mátrixszal átalakított rács és egységnégyzet"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész leképezések">
        <button class="chip on" type="button" data-preset="stretch">Nyújtás</button>
        <button class="chip" type="button" data-preset="rotate">Forgatás</button>
        <button class="chip" type="button" data-preset="shear">Nyírás</button>
        <button class="chip" type="button" data-preset="reflect">Tükrözés</button>
        <button class="chip" type="button" data-preset="project">Vetítés</button>
      </div>
      <div class="rowc"><label for="sa-a">a</label><input id="sa-a" type="range" data-k="a" min="-2" max="2" step="0.05" value="1.8"><span class="val" data-v="a">1,80</span></div>
      <div class="rowc"><label for="sa-b">b</label><input id="sa-b" type="range" data-k="b" min="-2" max="2" step="0.05" value="0"><span class="val" data-v="b">0,00</span></div>
      <div class="rowc"><label for="sa-c">c</label><input id="sa-c" type="range" data-k="c" min="-2" max="2" step="0.05" value="0"><span class="val" data-v="c">0,00</span></div>
      <div class="rowc"><label for="sa-d">d</label><input id="sa-d" type="range" data-k="d" min="-2" max="2" step="0.05" value="0.7"><span class="val" data-v="d">0,70</span></div>
      <div class="readout"><span>det A $=$ <b data-det>1,26</b></span><span>sajátértékek: <b data-eig>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">A kék rács a sík képe, az arany négyzet az egységnégyzeté, a szaggatott vonalak a sajátirányok.</p>
  <span class="folio">30</span>
</section>
`,1);
}
