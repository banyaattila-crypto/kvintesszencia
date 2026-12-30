'use strict';
/* I. kötet, 1. fejezet: Energia a hőfizikában. Az ábrák a képletekből számolódnak. */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const teng=(x0,x1,y,y0,y1)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x0} ${y0}V${y1}"/>`;

/* 3. lap: a kerékpárpumpa és a hőmérséklet gyors/lassú nyomásnál (V: 0,5 -> 0,1 l, f = 5) */
const nyito=(()=>{
 const T1=293.15,X=v=>238+(1-v)/.8*206,Y=t=>128-(t-20)/280*84;
 const adi=sor(1,.2,60,v=>[v,T1*v**-.4-273.15]),izo=sor(1,.2,10,v=>[v,20]);
 return svg('Balra befogott kerékpárpumpa lefelé nyomva, jobbra a levegő hőmérséklete összenyomás közben: lassan 20 fokon marad, gyorsan meredeken emelkedik',
  `${doboz(14,174)}${doboz(198,268)}${cim(26,'BEFOGOTT PUMPA')}${cim(210,'HŐMÉRSÉKLET ÖSSZENYOMÁSKOR')}`+
  /* pumpa henger és dugattyú */
  `<path d="M74 44V128H128V44" style="fill:none;stroke:#3a2c1c;stroke-width:2.2"/>`+
  `<rect x="76" y="78" width="50" height="49" fill="#8c1d1d" fill-opacity=".14"/>`+
  `<rect x="75" y="72" width="52" height="7" fill="#a87420"/><path d="M101 38V72" style="stroke:#3a2c1c;stroke-width:3"/><path d="M84 38H118" style="stroke:#3a2c1c;stroke-width:3;stroke-linecap:round"/>`+
  `<path d="M148 48V78" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/><path d="M143 72L148 80L153 72" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `<rect x="93" y="128" width="16" height="6" rx="2" fill="#8c1d1d"/>`+
  `${ft(148,96,'nyomás','middle')}${ft(101,108,'sűrűsödő','middle')}${ft(101,119,'levegő','middle')}`+
  /* jobb panel: T(V) */
  `${teng(238,454,128,132,36)}`+
  `${vonal(ut(izo,q=>X(q[0]),q=>Y(q[1])),A,1.8,'stroke-dasharray:5 3')}`+
  `${vonal(ut(adi,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `<circle cx="${X(.2).toFixed(1)}" cy="${Y(284.9).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(312,54,'gyorsan (Q = 0)')}${fl(352,122,'lassan (20 °C)')}`+
  `${ft(234,131,'20°','end')}${ft(234,47,'285°','end')}${ft(238,140,'0,5 l')}${ft(444,140,'0,1 l','end')}`)})();

/* 4. lap: két test termikus egyensúlyba jutása (80 °C és 20 °C -> 50 °C) */
const egyensuly=(()=>{
 const X=t=>54+t/4*384,Y=T=>130-(T-10)/80*90;
 const m=sor(0,4,60,t=>[t,50+30*Math.exp(-t)]),h=sor(0,4,60,t=>[t,50-30*Math.exp(-t)]);
 return svg('Egy 80 fokos és egy 20 fokos, azonos hőkapacitású test összekötve: hőmérsékletük exponenciálisan közelít a közös 50 fokhoz',
  `${doboz(14,452)}${cim(26,'KÉT TEST EGYMÁSHOZ ÉRVE')}${teng(54,448,130,134,34)}`+
  `<path class="fax" d="M54 ${Y(50).toFixed(1)}H444" style="stroke-dasharray:4 3;opacity:.65"/>`+
  `${vonal(ut(m,q=>X(q[0]),q=>Y(q[1])),V,2.1)}${vonal(ut(h,q=>X(q[0]),q=>Y(q[1])),A,2.1)}`+
  `${ft(48,Y(80)+3,'80 °C','end')}${ft(48,Y(50)+3,'50 °C','end')}${ft(48,Y(20)+3,'20 °C','end')}`+
  `${fl(120,54,'melegebb test')}${fl(120,118,'hidegebb test')}${fl(326,Y(50)-6,'közös egyensúly')}${ft(444,140,'idő','end')}`)})();

/* 5. lap: ideális gáz izotermái és molekulasebesség */
const gaz=(()=>{
 const R=8.314463,T1=293.15,T2=473.15;
 const X1=v=>44+(v-.1)/.4*168,Y1=p=>130-p/10*90;
 const g1=sor(.15,.5,50,v=>[v,.5/v]),g2=sor(.15,.5,50,v=>[v,.5*(T2/T1)/v]);
 const X2=T=>278+(T-100)/500*168,Y2=u=>130-u/2000*90;
 const n2=sor(100,600,50,T=>[T,Math.sqrt(3*R*T/.028014)]),he=sor(100,600,50,T=>[T,Math.sqrt(3*R*T/.0040026)]);
 return svg('Balra a nyomás a térfogat függvényében két hőmérsékleten, jobbra a molekulák átlagos sebessége a hőmérséklet függvényében héliumra és nitrogénre',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'NYOMÁS ÉS TÉRFOGAT')}${cim(259,'MOLEKULASEBESSÉG')}`+
  `${teng(44,222,130,134,36)}${vonal(ut(g1,q=>X1(q[0]),q=>Y1(q[1])),A,2)}${vonal(ut(g2,q=>X1(q[0]),q=>Y1(q[1])),V,2)}`+
  `${fl(128,80,'200 °C')}${fl(130,123,'20 °C')}${ft(40,42,'P','end')}${ft(220,140,'V','end')}`+
  `${teng(278,454,130,134,36)}${vonal(ut(he,q=>X2(q[0]),q=>Y2(q[1])),A,2)}${vonal(ut(n2,q=>X2(q[0]),q=>Y2(q[1])),V,2)}`+
  `<circle cx="${X2(T1).toFixed(1)}" cy="${Y2(510.9).toFixed(1)}" r="3.2" fill="#8c1d1d"/>`+
  `<circle cx="${X2(T1).toFixed(1)}" cy="${Y2(1351.6).toFixed(1)}" r="3.2" fill="#a87420"/>`+
  `${fl(318,49,'He (1352 m/s)')}${fl(336,94,'N₂ (511 m/s)')}${ft(274,42,'v','end')}${ft(342,140,'293 K','middle')}${ft(452,140,'T','end')}`)})();

/* 6. lap: szabadsági fokok és a rezgés befagyása (Einstein-oszcillátor, T/T_rezg) */
const ekvi=(()=>{
 const R=8.314463,X1=T=>44+(T/500)*168,Y1=u=>130-u/14*90;
 const l3=sor(0,500,10,T=>[T,1.5*R*T/1000]),l5=sor(0,500,10,T=>[T,2.5*R*T/1000]),l6=sor(0,500,10,T=>[T,3*R*T/1000]);
 const X2=r=>278+Math.log10(r/.05)/Math.log10(5/.05)*170,Y2=f=>130-(f-2)/6*90;
 const ein=r=>{const u=1/r;if(u>40)return 5;const e=Math.exp(u);return 5+2*u*u*e/((e-1)*(e-1))};
 const gorbe=sor(0,1,80,s=>{const r=.05*100**s;return[r,ein(r)]});
 return svg('Balra egy mól belső energiája 3, 5 és 6 szabadsági foknál, jobbra a kétatomos gáz szabadsági fokainak emelkedése 5-ről 7-re a rezgés felébredésekor',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'BELSŐ ENERGIA (1 MOL)')}${cim(259,'A REZGÉS FELÉBREDÉSE')}`+
  `${teng(44,222,130,134,36)}`+
  `${vonal(ut(l3,q=>X1(q[0]),q=>Y1(q[1])),K,1.5)}${vonal(ut(l5,q=>X1(q[0]),q=>Y1(q[1])),V,2)}${vonal(ut(l6,q=>X1(q[0]),q=>Y1(q[1])),A,1.8)}`+
  `${fl(140,50,'f = 6')}${fl(174,83,'f = 5')}${fl(170,116,'f = 3')}${ft(40,42,'U','end')}${ft(220,140,'T','end')}`+
  `${teng(278,454,130,134,36)}`+
  `<path class="fax" d="M278 ${Y2(5).toFixed(1)}H450M278 ${Y2(7).toFixed(1)}H450" style="stroke-dasharray:3 3;opacity:.55"/>`+
  `${vonal(ut(gorbe,q=>X2(q[0]),q=>Y2(q[1])),V,2.1)}`+
  `${ft(274,Y2(7)+3,'7','end')}${ft(274,Y2(5)+3,'5','end')}${ft(274,Y2(3)+3,'3','end')}`+
  `${fl(284,Y2(5)+13,'szobahőn befagyva')}${fl(382,Y2(7)+13,'rezgés aktív')}${ft(452,140,'T / Tᵣ','end')}`)})();

/* 7. lap: három út ΔU = +50 J eléréséhez (f = 5, P1·V1 = 50 J) */
const fotetel=(()=>{
 const X=v=>44+(v-.15)/.65*168,Y=p=>130-p/3.5*90;
 const izo1=sor(.2,.72,40,v=>[v,.5/v]),izo2=sor(.2,.72,40,v=>[v,.7/v]);
 const adi=sor(.5,.216,35,v=>[v,(.5/v)**1.4]);
 const bx=(x,q,w,c)=>{const y0=92,sc=.46;return `<rect x="${x}" y="${q>=0?y0-q*sc:y0}" width="18" height="${Math.abs(q)*sc}" fill="#8c1d1d" fill-opacity=".8"/>`+
  `<rect x="${x+20}" y="${w>=0?y0-w*sc:y0}" width="18" height="${Math.abs(w)*sc}" fill="#a87420" fill-opacity=".85"/>`+
  `${ft(x+19,135,c,'middle')}`};
 return svg('Balra három különböző út a 20 fokos izotermáról a 137 fokosra, jobbra az egyes utakhoz tartozó hő és munka: az összegük mindháromnál +50 J',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'HÁROM ÚT (+50 J)')}${cim(259,'HŐ (VÖRÖS) ÉS MUNKA (ARANY)')}`+
  `${teng(44,222,130,134,36)}`+
  `${vonal(ut(izo1,q=>X(q[0]),q=>Y(q[1])),K,1,'stroke-dasharray:3 3;opacity:.55')}`+
  `${vonal(ut(izo2,q=>X(q[0]),q=>Y(q[1])),K,1,'stroke-dasharray:3 3;opacity:.55')}`+
  /* 1: állandó V (.5, 1) -> (.5, 1.4) */
  `${vonal(`M${X(.5).toFixed(1)} ${Y(1).toFixed(1)}V${Y(1.4).toFixed(1)}`,V,2.2)}`+
  /* 2: adiabatikus (.5, 1) -> (.216, 3.24) */
  `${vonal(ut(adi,q=>X(q[0]),q=>Y(q[1])),A,2.2)}`+
  /* 3: állandó P (.5, 1) -> (.7, 1) */
  `${vonal(`M${X(.5).toFixed(1)} ${Y(1).toFixed(1)}H${X(.7).toFixed(1)}`,V,2.2)}`+
  `<circle cx="${X(.5).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.2" fill="#3a2c1c"/>`+
  `${ft(X(.5)+4,Y(1.4)-3,'1')}${ft(X(.28),Y(2.6),'2')}${ft(X(.7)+4,Y(1)+3,'3')}`+
  `${ft(40,42,'P','end')}${ft(220,140,'V','end')}`+
  /* jobb panel: sávok */
  `<path class="fax" d="M262 92H454"/>`+
  `${bx(274,50,0,'1. V áll.')}${bx(342,0,50,'2. gyors')}${bx(410,70,-20,'3. P áll.')}`+
  `${ft(283,63,'+50','middle')}${ft(371,63,'+50','middle')}${ft(419,54,'+70','middle')}${ft(439,115,'−20','middle')}`+
  `${ft(260,95,'0','end')}`)})();

/* 8. lap: ötszörös sűrítés (0,5 -> 0,1 l), izotermikus vs adiabatikus */
const surites=(()=>{
 const X=v=>64+(v-.08)/.46*364,Y=p=>130-p/10.5*92;
 const izo=sor(.1,.5,60,v=>[v,.5/v]),adi=sor(.1,.5,60,v=>[v,(.5/v)**1.4]);
 const ter=(p,sz,op)=>`<path d="${ut(p,q=>X(q[0]),q=>Y(q[1]))}L${X(.5).toFixed(1)} 130H${X(.1).toFixed(1)}Z" fill="${sz}" fill-opacity="${op}"/>`;
 return svg('A pumpa ötszörös összenyomása: a vörös adiabatikus görbe meredekebb az arany izotermikusnál, alatta nagyobb a munka területe',
  `${doboz(14,452)}${cim(26,'ÖTSZÖRÖS SŰRÍTÉS A P–V SÍKON (LEVEGŐ, f = 5)')}${teng(64,444,130,134,34)}`+
  `${ter(adi,'#8c1d1d',.13)}${ter(izo,'#a87420',.16)}`+
  `${vonal(ut(izo,q=>X(q[0]),q=>Y(q[1])),A,2.1)}${vonal(ut(adi,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `<circle cx="${X(.5).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.4" fill="#3a2c1c"/>`+
  `<circle cx="${X(.1).toFixed(1)}" cy="${Y(5).toFixed(1)}" r="3.4" fill="#a87420"/>`+
  `<circle cx="${X(.1).toFixed(1)}" cy="${Y(9.52).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(108,52,'gyorsan: 9,5 bar, 285 °C, W = 113 J')}${fl(184,91,'lassan: 5,0 bar, 20 °C, W = 80,5 J')}`+
  `${ft(58,Y(9.52)+3,'9,5','end')}${ft(58,Y(5)+3,'5,0','end')}${ft(58,Y(1)+3,'1,0','end')}`+
  `${ft(X(.1),140,'0,1 l','middle')}${ft(X(.5),140,'0,5 l','middle')}${ft(70,40,'P (bar)')}`)})();

/* 9. lap: CV vs CP, rögzített és szabad dugattyú */
const entalpia=(()=>{
 return svg('Balra rögzített dugattyúnál minden bevitt 50 J a belső energiát növeli, jobbra szabad dugattyúnál ugyanahhoz a melegedéshez 70 J kell, mert 20 J munkába megy',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'ÁLLANDÓ TÉRFOGAT: CV')}${cim(259,'ÁLLANDÓ NYOMÁS: CP')}`+
  /* bal henger */
  `<path d="M40 52V128H92V52" style="fill:none;stroke:#3a2c1c;stroke-width:2"/><rect x="42" y="76" width="48" height="51" fill="#8c1d1d" fill-opacity=".16"/>`+
  `<rect x="41" y="69" width="50" height="7" fill="#3a2c1c"/><rect x="34" y="65" width="7" height="4" fill="#8c1d1d"/><rect x="91" y="65" width="7" height="4" fill="#8c1d1d"/>`+
  `<rect x="114" y="68" width="96" height="22" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `${fl(116,61,'Q = 50 J')}${ft(162,83,'ΔU = 50 J','middle')}${ft(116,108,'tágulás nincs')}${ft(116,122,'W = 0 J')}`+
  /* jobb henger */
  `<path d="M273 52V128H325V52" style="fill:none;stroke:#3a2c1c;stroke-width:2"/><rect x="275" y="62" width="48" height="65" fill="#8c1d1d" fill-opacity=".16"/>`+
  `<rect x="274" y="55" width="50" height="7" fill="#a87420"/><path d="M299 76V64" style="stroke:#8c1d1d;stroke-width:1.6"/><path d="M295 68L299 63L303 68" style="fill:none;stroke:#8c1d1d;stroke-width:1.6"/>`+
  `<rect x="344" y="68" width="72" height="22" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.2"/><rect x="418" y="68" width="32" height="22" rx="3" style="fill:#a87420;fill-opacity:.25;stroke:#a87420;stroke-width:1.2"/>`+
  `${fl(346,61,'Q = 70 J (= ΔH)')}${ft(380,83,'ΔU = 50','middle')}${ft(434,83,'20','middle')}${ft(346,108,'tágulási munka:')}${ft(346,122,'PΔV = 20 J')}`)})();

/* 10. lap: 1 kg víz melegítési görbéje (-20 °C jégtől 100 °C gőzig) */
const latens=(()=>{
 const X=q=>54+q/3100*392,Y=T=>126-(T+25)/140*88;
 const P=[[0,-20],[42,0],[376,0],[794,100],[3051,100]];
 return svg('Egy kilogramm víz hőmérséklete a közölt hő függvényében: 0 fokon 334 kJ-os olvadási plató, 100 fokon 2257 kJ-os forrási plató',
  `${doboz(14,452)}${cim(26,'1 KG VÍZ MELEGÍTÉSE (−20 °C JÉGTŐL 100 °C GŐZIG)')}${teng(54,452,126,132,34)}`+
  `<path class="fax" d="M54 ${Y(0).toFixed(1)}H448M54 ${Y(100).toFixed(1)}H448" style="stroke-dasharray:3 3;opacity:.45"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `${P.map(q=>`<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="2.8" fill="#8c1d1d"/>`).join('')}`+
  `${ft(48,Y(100)+3,'100°','end')}${ft(48,Y(0)-1,'0°','end')}${ft(48,Y(-20)+6,'−20°','end')}`+
  `${fl(92,Y(0)-7,'olvadás: 334 kJ')}${fl(226,Y(100)+15,'forrás: 2257 kJ (5,4× több)')}`+
  `${ft(X(794),138,'794','middle')}${ft(X(3051),138,'3051 kJ','end')}${ft(54,138,'0')}`)})();

/* 11. lap: hőmérséklet-profil csupasz és szigetelt falban */
const fal=(()=>{
 const Y=T=>128-T/22*88;
 const X1=x=>46+x/.3*156,X2=x=>278+x/.4*164;
 return svg('Balra 30 cm csupasz téglafalban a hőmérséklet egyenletesen esik 20-ról 0 fokra, jobbra 10 cm szigeteléssel a téglában alig esik, a szigetelésben zuhan',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'CSUPASZ TÉGLA: 400 W')}${cim(259,'+10 CM SZIGETELÉS: 66,7 W')}`+
  /* bal: tégla */
  `<rect x="${X1(0)}" y="36" width="${X1(.3)-X1(0)}" height="92" fill="#8c1d1d" fill-opacity=".1"/>`+
  `${teng(46,216,128,132,36)}${vonal(`M${X1(0)} ${Y(20).toFixed(1)}L${X1(.3)} ${Y(0).toFixed(1)}`,V,2.2)}`+
  `${ft(42,Y(20)+3,'20°','end')}${ft(42,Y(0)+3,'0°','end')}${ft(124,139,'30 cm tégla','middle')}`+
  /* jobb: tégla + szigetelés */
  `<rect x="${X2(0)}" y="36" width="${X2(.3)-X2(0)}" height="92" fill="#8c1d1d" fill-opacity=".1"/>`+
  `<rect x="${X2(.3)}" y="36" width="${X2(.4)-X2(.3)}" height="92" fill="#a87420" fill-opacity=".2"/>`+
  `${teng(278,452,128,132,36)}${vonal(`M${X2(0)} ${Y(20).toFixed(1)}L${X2(.3).toFixed(1)} ${Y(16.67).toFixed(1)}L${X2(.4).toFixed(1)} ${Y(0).toFixed(1)}`,V,2.2)}`+
  `<circle cx="${X2(.3).toFixed(1)}" cy="${Y(16.67).toFixed(1)}" r="3.2" fill="#8c1d1d"/>`+
  `${ft(274,Y(20)+3,'20°','end')}${fl(X2(.3)-6,Y(16.67)-8,'16,7 °C','end')}${ft(339,139,'30 cm tégla','middle')}${ft(422,139,'10 cm','middle')}`)})();

/* 12. lap: diffúziós Gauss-görbék t = 1, 4, 16 */
const diffuzio=(()=>{
 const X=x=>240+x*26,Y=c=>128-c*220;
 const G=t=>sor(-7.5,7.5,90,x=>[x,Math.exp(-x*x/(4*t))/Math.sqrt(4*PI*t)]);
 return svg('Egy pontból induló szemcsék szétterjedése t = 1, 4 és 16 időpontban: négyszeres idő alatt a szélesség csak a kétszeresére nő',
  `${doboz(14,452)}${cim(26,'SZÉTTERJEDÉS DIFFÚZIÓVAL: A SZÉLESSÉG √t ARÁNYOS')}${teng(36,448,128,132,34)}`+
  `<path class="fax" d="M240 128V36" style="stroke-dasharray:3 3;opacity:.45"/>`+
  `${vonal(ut(G(16),q=>X(q[0]),q=>Y(q[1])),K,1.7)}${vonal(ut(G(4),q=>X(q[0]),q=>Y(q[1])),A,2)}${vonal(ut(G(1),q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${fl(264,54,'t = 1')}${fl(296,86,'t = 4 (2× szélesebb)')}${fl(308,109,'t = 16 (4× szélesebb)')}${ft(444,139,'távolság','end')}`)})();

KV.lapok('schroeder',String.raw`
<section class="pg chap" data-name="1. fejezet · Energia a hőfizikában">
  <p class="kicker">1. fejezet, energia a hőfizikában</p>
  <h2>A forró kerékpárpumpa</h2>
  <p class="dropcap">Fogd be az ujjaddal egy kerékpárpumpa végét, és nyomd le gyorsan a dugattyút. A henger alja átforrósodik. Nem gyújtottál alá, mégis meleg lett. Most ismételd meg egészen lassan: alig melegszik meg.</p>
  <figure class="fig">${nyito}<figcaption>Ugyanaz a pumpa, ugyanaz az ötszörös összenyomás. A különbség csak az idő.</figcaption></figure>
  <p>A két eset között egyetlen dolog változott: volt-e ideje a levegőnek leadni a hőt a fémfalon át. Gyors nyomásnál a karod munkája bent marad a gázban, és a molekulák gyorsabban kezdenek ütközni. Ezt érzed forróságnak.</p>
  <p>Ebben a fejezetben ezt az utat járjuk végig. Mi a hőmérséklet, mennyi energia fér egy gázba, mi a különbség a hő és a munka között, és miért olyan drága elforralni a vizet vagy kifűteni egy szigeteletlen falat.</p>
  <span class="folio">3</span>
</section>

<section class="pg chap" data-name="1.1 · Hőmérséklet és egyensúly">
  <p class="kicker">1.1, termikus egyensúly</p>
  <h2>Amerre a hő magától folyik</h2>
  <p class="dropcap">Tegyél össze egy forró és egy hideg testet. A melegebb hűl, a hidegebb melegszik, végül mindkettő ugyanazon a szinten állapodik meg. Ez a <i>termikus egyensúly</i>.</p>
  <figure class="fig">${egyensuly}<figcaption>Egy 80 °C-os és egy 20 °C-os, azonos hőkapacitású test érintkezve 50 °C-on találkozik.</figcaption></figure>
  <p>A hőmérséklet az a szám, amely egyensúlyban egyenlő. Mindig a nagyobb felől áramlik a kisebb felé, magától sosem fordítva. A hőmérő is így mér: kicsi, ezért gyorsan átveszi a környezete hőmérsékletét, anélkül hogy érdemben megváltoztatná.</p>
  <div class="formula">$$T\,[\text{K}]=t\,[^\circ\text{C}]+273{,}15,\qquad \Delta L=\alpha\,L\,\Delta T$$</div>
  <p>A Celsius-skála nullája a víz fagyáspontja, a Kelvin-skála nullája viszont valódi alsó határ: alatta nincs hidegebb. A legtöbb szilárd anyag melegedve tágul. Egy 30 méteres acélsín, $\alpha=1{,}2\times10^{-5}\;\text{K}^{-1}$ példaadattal, $50\;\text{K}$ hőingásnál 18 millimétert nyúlik.</p>
  <p class="takeaway"><b>A képletekben mindig kelvin kell</b>Különbségnél mindegy ($\Delta T$ ugyanannyi), de szorzásnál és aránynál csak az abszolút skála ad helyes eredményt.</p>
  <span class="folio">4</span>
</section>

<section class="pg chap" data-name="1.2 · Az ideális gáz">
  <p class="kicker">1.2, az ideális gáz</p>
  <h2>Nyomás ütközésekből</h2>
  <p class="dropcap">A gáz nem rugalmas párna. Üres tér, benne molekulák milliárdjai, amelyek egymásnak és a falnak csapódnak. A nyomás nem más, mint ezeknek az ütközéseknek az átlagos ereje egységnyi felületen.</p>
  <div class="formula">$$P V = N k T = n R T,\qquad v_{\text{rms}}=\sqrt{\frac{3 R T}{M}}$$</div>
  <figure class="fig">${gaz}<figcaption>Balra a nyomás fordított arányban nő, ahogy csökken a térfogat. Jobbra a könnyebb hélium jóval gyorsabban repül a nitrogénnél.</figcaption></figure>
  <p>A képletben $k=1{,}381\times10^{-23}\;\text{J/K}$ a Boltzmann-állandó, $R=8{,}314\;\text{J/(mol}\cdot\text{K)}$ a gázállandó. A fél literes pumpában 1 bar nyomáson és 20 °C-on (293,15 K) 0,0205 mol, vagyis $1{,}24\times10^{22}$ molekula száguldozik.</p>
  <p>Milyen gyorsan? A nitrogénmolekulák átlagos négyzetes sebessége 20 °C-on 511 m/s, gyorsabb a hangnál. A hétszer könnyebb héliumé ugyanekkor 1352 m/s, mégis ugyanakkora az átlagos mozgási energiájuk: $\tfrac32 kT$.</p>
  <p class="takeaway"><b>Mikor ideális a gáz?</b>Amíg ritka és nem túl hideg: a molekulák saját térfogata és vonzása elhanyagolható. A szobalevegőre ez bőven jó.</p>
  <span class="folio">5</span>
</section>

<section class="pg chap" data-name="1.3 · Hová bújik az energia?">
  <p class="kicker">1.3, ekvipartíció</p>
  <h2>Hová bújik az energia?</h2>
  <p class="dropcap">Ha egy héliumatomnak energiát adsz, csak gyorsabban tud repülni a tér három irányában. Egy nitrogénmolekula viszont súlyzó alakú: repülés közben foroghat is, sőt a két atom rezeghet egymáshoz képest.</p>
  <div class="formula">$$U=\frac{f}{2}\,N k T=\frac{f}{2}\,n R T$$</div>
  <figure class="fig">${ekvi}<figcaption>Balra egy mól gáz és szilárd test belső energiája. Jobbra a kétatomos rezgés kvantumos felébredése.</figcaption></figure>
  <p>Az <i>ekvipartíció</i> tétele szerint minden aktív, négyzetes energiatároló irányra, vagyis <i>szabadsági fokra</i> átlagosan $\tfrac12 kT$ jut. Egyatomos gáznál $f=3$, szobahőmérsékletű levegőnél $f=5$ (három haladás, két forgás), szilárd kristályban $f=6$ (három irányú rezgés mozgási és rugalmas része).</p>
  <p>Miért nem 7 a levegőnél? Kvantummechanikai okból a rezgéshez nagy energiaadag kell; szobahőn az ütközések ehhez gyengék, a rezgés befagyva marad. A fél literes pumpa levegőjének belső energiája $f=5$-tel pontosan $U=\tfrac52 P V=125\;\text{J}$.</p>
  <p class="takeaway"><b>Több zseb, kisebb melegedés</b>Ugyanannyi bevitt energia több szabadsági fok között oszlik szét, ezért a levegő kevésbé forrósodik fel, mint a hélium.</p>
  <span class="folio">6</span>
</section>

<section class="pg chap" data-name="1.4 · Hő, munka és az első főtétel">
  <p class="kicker">1.4, az első főtétel</p>
  <h2>Ugyanaz a meleg, három úton</h2>
  <p class="dropcap">A pumpában lévő levegő belső energiáját kétféleképpen növelheted: melegíted (hő, $Q$), vagy összenyomod a dugattyúval (munka, $W$). A kettő összege adja a belső energia változását.</p>
  <div class="formula">$$\Delta U = Q + W$$</div>
  <figure class="fig">${fotetel}<figcaption>A pumpa levegőjét 20 °C-ról 137 °C-ra visszük (+50 J). Mindhárom úton más a Q és a W, de az összegük azonos.</figcaption></figure>
  <p>Itt $W$ a gázon végzett munka: ha összenyomod, pozitív, ha a gáz tágul, negatív. Sok gépészeti könyv fordítva választja, ott $\Delta U=Q-W$ áll. A fizika ugyanaz, csak az előjelre figyelj.</p>
  <p>Nézd meg a három utat a pumpa $125\;\text{J}$-os levegőjénél, ha $+50\;\text{J}$-t adsz hozzá. Rögzített dugattyúnál $Q=+50\;\text{J},$ $W=0.$ Gyors összenyomásnál $Q=0,$ $W=+50\;\text{J}.$ Állandó nyomáson melegítve tágul is, így $Q=+70\;\text{J}$ kell, amelyből $20\;\text{J}$ kimegy munkaként <span style="white-space:nowrap">($W=-20\;\text{J}$).</span></p>
  <p class="takeaway"><b>A testnek nincs „hőtartalma”</b>A belső energia $U$ az állapottól függ. A hő és a munka csak átadás közben létezik, és az úttól függ.</p>
  <span class="folio">7</span>
</section>

<section class="pg chap" data-name="1.5 · Lassan vagy gyorsan?">
  <p class="kicker">1.5, összenyomási munka</p>
  <h2>Lassan vagy gyorsan?</h2>
  <p class="dropcap">Ha a dugattyút egy kicsit benyomod, a végzett munka $P\,\Delta V$, vagyis a $P$–$V$ görbe alatti terület. Minél meredekebben nő a nyomás összenyomás közben, annál többet kell dolgoznod.</p>
  <div class="formula">$$W=-\int_{V_1}^{V_2} P\,dV,\quad P V^\gamma=\text{áll.},\quad T V^{\gamma-1}=\text{áll.}$$</div>
  <figure class="fig">${surites}<figcaption>A fél literes pumpa ötszörös sűrítése levegővel (γ = 7/5 = 1,4). A vörös terület nagyobb az aranynál.</figcaption></figure>
  <p>Lassú, <i>izotermikus</i> összenyomásnál a hő elszökik a falon át, $T$ marad 20 °C. Ötszörös sűrítésnél a nyomás 5,0 bar, a munka $W=P_1 V_1\ln 5=80{,}5\;\text{J}$, és pontosan ennyi hő távozik ($Q=-80{,}5\;\text{J}$).</p>
  <p>Gyors, <i>adiabatikus</i> összenyomásnál nincs idő hőleadásra ($Q=0$). A gáz melegedése miatt a nyomás 9,5 bar-ra ugrik, a munka 113 J, az ideális hőmérséklet 285 °C (egyatomos héliumnál $\gamma=5/3$, ott 584 °C). Valódi pumpában a fémfal hűt, a tömítés súrlódik, így a 285 °C felső becslés.</p>
  <p class="takeaway"><b>Ugyanakkora löket, nagyobb erő</b>Az adiabatikus sűrítés mindig drágább munkában, mert a felmelegedett gáz erősebben nyom vissza.</p>
  <span class="folio">8</span>
</section>

<section class="pg chap" data-name="1.6 · Hőkapacitás és entalpia">
  <p class="kicker">1.6, hőkapacitás és entalpia</p>
  <h2>A tágulás ára</h2>
  <p class="dropcap">Mennyi hő kell ahhoz, hogy egy testet egy kelvinnel melegíts? Attól függ, engeded-e tágulni. Rögzített térfogaton minden joule a belső energiát növeli; szabad nyomáson a gáz közben arrébb tolja a légkört is.</p>
  <div class="formula">$$C_V=\frac{f}{2}\,nR,\quad C_P=C_V+nR,\quad H=U+PV$$</div>
  <figure class="fig">${entalpia}<figcaption>Levegőnél (f = 5) állandó nyomáson 40%-kal több hő kell ugyanakkora melegedéshez, mint zárt tartályban.</figcaption></figure>
  <p>Egy mól egyatomos gáznál $C_V=12{,}5$, $C_P=20{,}8\;\text{J/(mol}\cdot\text{K)}$. Kétatomos levegőnél $20{,}8$ és $29{,}1$. A különbség mindkettőnél pontosan $R=8{,}31\;\text{J/(mol}\cdot\text{K)}$, a hányadosuk pedig épp az előző lapon látott $\gamma=C_P/C_V$.</p>
  <p>Mivel a kazánok, a konyhai lábas és a legtöbb kémiai reakció nyitott légkörben, állandó nyomáson zajlik, bevezették az <i>entalpiát</i> ($H=U+PV$). Ha más munka nincs, állandó nyomáson a közölt hő egyszerűen az entalpia változása: $Q_P=\Delta H$.</p>
  <p class="takeaway"><b>Mit mér az entalpia?</b>A test belső energiáját, plusz azt a $PV$ munkát, amely ahhoz kell, hogy helyet csináljon magának a légkörben.</p>
  <span class="folio">9</span>
</section>

<section class="pg chap" data-name="1.6 · Olvadás és forrás">
  <p class="kicker">1.6, látens hő</p>
  <h2>Amikor megáll a hőmérő</h2>
  <p class="dropcap">Melegíts egy fazék jeget állandó lángon. Mínusz húszról hamar fölér nullára, aztán a hőmérő megáll. A láng megy tovább, mégis marad nulla fok, amíg az utolsó jégdarab el nem olvad. Száz fokon ugyanez történik.</p>
  <figure class="fig">${latens}<figcaption>Egy kilogramm víz melegítése légköri nyomáson. A két vízszintes szakasz a két fázisváltás.</figcaption></figure>
  <div class="formula">$$Q=m\,L,\qquad c_{\text{víz}}=4{,}18\;\text{kJ/(kg}\cdot\text{K)}$$</div>
  <p>Fázisváltáskor a hő nem a molekulákat gyorsítja, hanem a kötéseket bontja. A szükséges hőt <i>látens hőnek</i> hívják. Egy kilogramm jég megolvasztása 334 kJ, a víz felmelegítése 0-ról 100 °C-ra 418 kJ, az elforralása viszont 2257 kJ — több mint ötször annyi.</p>
  <p>A forráshőből nagyjából $172\;\text{kJ}$ (7,6%) arra megy, hogy a gőz kiszorítsa a levegőt <span style="white-space:nowrap">($P\Delta V$).</span> A maradék $2085\;\text{kJ}$ valóban a vízmolekulák szétválasztása. Ezért olyan hatékony az izzadás és a gőzfűtés is.</p>
  <p class="takeaway"><b>A forrás a legdrágább lépés</b>Amíg forr a víz, fölösleges feljebb tekerni a lángot: a víz nem lesz melegebb, csak gyorsabban elforr.</p>
  <span class="folio">10</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Hővezetés és szigetelés">
  <p class="kicker">1.7, mérnöki kitérő</p>
  <h2>Hővezetés és szigetelés</h2>
  <p class="dropcap">Az első főtétel nem mondja meg, milyen gyorsan szökik a hő. Pedig a pumpánál is, a fűtésnél is ez dönt. A hőáram a hőmérséklet-eséssel és a felülettel arányos: ez Fourier törvénye.</p>
  <div class="formula">$$\dot Q=-\lambda A\frac{dT}{dx},\quad R_{\text{th}}=\sum\frac{d_i}{\lambda_i},\quad \dot Q=\frac{A\,\Delta T}{R_{\text{th}}}$$</div>
  <figure class="fig">${fal}<figcaption>Példaadatokkal, 10 m² falra, 20 °C bent és 0 °C kint. A hőmérséklet-esés 5/6-a a vékony szigetelésben történik.</figcaption></figure>
  <p>A $\lambda$ a hővezetési tényező (a Boltzmann-féle $k$-tól megkülönböztetve). Tegyük fel példaadatként, hogy 30 cm téglafal ($\lambda=0{,}60\;\text{W/(m}\cdot\text{K)}$) választ el 20 °C-ot 0 °C-tól, 10 m²-en. A hőellenállás $R_{\text{th}}=0{,}50\;\text{m}^2\text{K/W}$, a veszteség 400 W.</p>
  <p>Tegyél rá 10 cm szigetelést ($\lambda=0{,}04$ példaadat): ez egymaga $2{,}50\;\text{m}^2\text{K/W}$-ot ad hozzá. Az összellenállás 3,00, a hőveszteség 66,7 W-ra, a hatodára esik, és a tégla külső oldala 16,7 °C-on marad. (Pontos méretezéshez a két felületi hőátadási ellenállást is hozzáadják.)</p>
  <p class="takeaway"><b>Ezért dönt a sebesség a pumpánál is</b>Ha a lenyomás rövidebb, mint a fémfalon át vezetődő lehűlés ideje, a folyamat adiabatikus. Ha sokkal hosszabb, izotermikus.</p>
  <span class="folio">11</span>
</section>

<section class="pg chap" data-name="1.7 · A szállítás három arca">
  <p class="kicker">1.7, folyamatsebességek</p>
  <h2>A szállítás három arca</h2>
  <p class="dropcap">A hő a melegtől a hideg felé folyik. A levegő fékezi a mozgó lemezt (viszkozitás). Egy kinyitott parfümös üveg illata szétterjed (diffúzió). Három külön név, de gázban ugyanaz a mechanizmus hajtja mindhármat.</p>
  <figure class="fig">${diffuzio}<figcaption>Ugyanaz a jelenség, mint a kötet főoldali porfelhője: a szórás az idő négyzetgyökével nő.</figcaption></figure>
  <div class="formula">$$D\approx\frac{1}{3}\,\ell\,\bar v,\qquad x_{\text{rms}}=\sqrt{2 D t}$$</div>
  <p>A molekulák két ütközés között átlagosan egy <i>szabad úthosszt</i> ($\ell$) tesznek meg $\bar v$ sebességgel. Hővezetésnél energiát visznek át egyik rétegből a másikba, viszkozitásnál lendületet, diffúziónál saját magukat.</p>
  <p>A diffúzió azért különös, mert a távolság csak $\sqrt t$-vel nő: tízszer messzebbre százszor annyi idő kell. Levegőben $D=2\times10^{-5}\;\text{m}^2/\text{s}$ példaadattal $1\;\text{mm}$-hez $0{,}025\;\text{s}$, $1\;\text{cm}$-hez $2{,}5\;\text{s}$, de $1\;\text{m}$-hez már majdnem $7\;\text{óra}$ kell. A szobában nem a diffúzió, hanem a légáramlás hozza el a kávé illatát.</p>
  <p class="takeaway"><b>Rövid távon gyors, nagy távon reménytelen</b>A négyzetgyökös skála miatt a diffúzió millimétereken hatékony, métereken a keverés veszi át a helyét.</p>
  <span class="folio">12</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (1. fejezet)">
  <p class="kicker">1. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Pumpa négyszeres sűrítéssel.</b> $V_1=0{,}5\;\text{l}\to0{,}125\;\text{l},$ $P_1=1\;\text{bar},$ $T_1=293{,}15\;\text{K},$ levegő ($\gamma=1{,}4,$ $P_1 V_1=50\;\text{J}$). Lassan: $P_2=4{,}0\;\text{bar},$ $W=50\ln 4=69{,}3\;\text{J}.$ Gyorsan: $P_2=4^{1{,}4}=6{,}96\;\text{bar},$ $T_2=293{,}15\cdot4^{0{,}4}=510{,}4\;\text{K}$ (237 °C), $W=\tfrac52\cdot50\cdot(4^{0{,}4}-1)=92{,}6\;\text{J}.$</li>
    <li><b>Jégből gőz egy vízforralóban.</b> 0,5 kg, 0 °C-os jég 2 kW-os forralón (veszteség nélkül). Olvasztás: $0{,}5\cdot334=167\;\text{kJ}$ (84 s). Melegítés 100 °C-ra: $0{,}5\cdot4{,}18\cdot100=209\;\text{kJ}$ (104 s). A forrásig együtt bő 3,1 perc. Elforralni az egészet: $0{,}5\cdot2257=1128{,}5\;\text{kJ}$, újabb 9,4 perc.</li>
    <li><b>Vastagabb szigetelés.</b> A 11. lap 10 m²-es téglafalára ($R_1=0{,}50\;\text{m}^2\text{K/W}$) 15 cm szigetelés kerül ($\lambda=0{,}04$ példaadat): $R_2=3{,}75$, együtt $4{,}25\;\text{m}^2\text{K/W}$. Hőveszteség: $10\cdot20/4{,}25=47{,}1\;\text{W}$, a csupasz fal 400 W-jából 353 W bent marad. A tégla külső oldala 17,6 °C.</li>
  </ol>
  <p class="takeaway"><b>Közös bennük</b>Először mindig tisztázd, mi állandó ($V$, $P$, $T$ vagy $Q=0$), és utána válaszd hozzá a képletet.</p>
  <span class="folio">13</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 1. fejezet">
  <p class="kicker">1. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Hőmérséklet.</b> Egyensúlyban egyenlő; a hő mindig a nagyobb felől folyik. Képletekben kelvin.</li>
    <li><b>Ideális gáz.</b> $PV=NkT=nRT$. A nyomás ütköző molekulák átlagos ereje.</li>
    <li><b>Ekvipartíció.</b> Minden aktív szabadsági fokra $\tfrac12 kT$ jut: $U=\tfrac{f}{2}NkT$.</li>
    <li><b>Első főtétel.</b> $\Delta U=Q+W$. $U$ állapotfüggvény, $Q$ és $W$ az úttól függ.</li>
    <li><b>Izotermikus és adiabatikus.</b> Lassan $PV=\text{áll.}$, gyorsan $PV^\gamma=\text{áll.}$ és a gáz melegszik.</li>
    <li><b>Entalpia és látens hő.</b> Állandó nyomáson $Q_P=\Delta H$. Fázisváltáskor a hő a kötéseket bontja.</li>
    <li><b>Szállítás.</b> A hőáramot $R_{\text{th}}$ fékezi; diffúziónál a távolság csak $\sqrt t$-vel nő.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Ha befogott pumpából hirtelen kiengeded a sűrített levegőt, miért hűl le a szelep?</li>
      <li>Miért nagyobb a szén-dioxid moláris hőkapacitása, mint az argoné?</li>
      <li>Ha megduplázod egy fal szigetelésének vastagságát, pontosan a felére esik-e a hőveszteség?</li>
    </ol>
  </div>
  <span class="folio">14</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (1. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a dugattyús hengerben levegő vagy egyatomos gáz molekulái pattognak, a színük a hőmérsékletet mutatja. Jobbra a $P$–$V$ diagramon kirajzolódik az út és alatta a munka területe.</p>
  <ol class="steps">
    <li><b>Lassan, majd gyorsan.</b> Válaszd az <i>Izotermikus</i>, aztán az <i>Adiabatikus</i> gombot, és húzd balra a térfogat csúszkát $0{,}1\;\text{l}$-ig. Nézd meg, mennyivel meredekebb a vörös görbe, és mennyi plusz munka kell.</li>
    <li><b>Több zseb, kisebb forróság.</b> Adiabatikus módban válts $f=5$-ről $f=3$-ra. A molekulák már nem forognak, ezért ugyanakkorára nyomva jóval magasabbra ugrik a hőmérséklet.</li>
    <li><b>$C_V$ és $C_P$.</b> <i>Állandó térfogat</i>, majd <i>Állandó nyomás</i> módban emeld a hőmérsékletet ugyanannyival. A kijelzőn látszik, hogy állandó nyomáson negyven százalékkal több hő kell, mert a gáz közben tágul.</li>
    <li><b>Körfolyamat.</b> Indítsd el a <i>Körfolyamat</i> gombot: a gáz visszaér az elejére ($\Delta U=0$), mégis marad nettó munka és hő a bezárt területből.</li>
  </ol>
  <p class="takeaway"><b>Az előjel a kijelzőn</b>$W\gt0$, amikor te nyomod össze a gázt; $W\lt0$, amikor a gáz tágul. Minden pillanatban ellenőrizhető: $\Delta U=Q+W$.</p>
  <span class="folio">15</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A dugattyú">
  <div class="demo-head"><h3>A dugattyú</h3><span>hő, munka, belső energia</span></div>
  <div class="demo" data-demo="schroeder-a">
    <div class="dcv"><canvas aria-label="Dugattyús henger mozgó gázmolekulákkal és élő nyomás–térfogat diagram"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Folyamat típusa">
        <button class="chip" type="button" data-mod="izo">Izotermikus</button>
        <button class="chip on" type="button" data-mod="adi">Adiabatikus</button>
        <button class="chip" type="button" data-mod="izov">Állandó V</button>
        <button class="chip" type="button" data-mod="izop">Állandó P</button>
        <button class="chip" type="button" data-mod="kor">Körfolyamat</button>
      </div>
      <div class="rowc"><label for="s1-v">térfogat</label><input id="s1-v" type="range" min="0.1" max="0.8" step="0.01" value="0.2" data-k="V"><span class="val" data-v="V">0,20 l</span></div>
      <div class="rowc"><label for="s1-t">melegítés</label><input id="s1-t" type="range" min="220" max="600" step="2" value="410" data-k="T"><span class="val" data-v="T">137 °C</span></div>
      <div class="rowc"><label for="s1-f">szab. fok</label><input id="s1-f" type="range" min="0" max="2" step="1" value="1" data-k="f"><span class="val" data-v="f">5 (N₂)</span></div>
    </div>
    <div class="readout"><span>T: <b data-t></b></span><span>P: <b data-p></b></span><span>Q: <b data-q></b></span><span>W: <b data-w></b></span><span>ΔU: <b data-u></b></span></div>
  </div>
  <p class="demo-note">Indulás: 0,50 l, 1,0 bar, 20 °C. A szaggatott görbe a másik összenyomási mód összehasonlításként.</p>
  <span class="folio">16</span>
</section>
`,1);
}
