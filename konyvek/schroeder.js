'use strict';
/* I. kötet, 1. fejezet: Energia a hőfizikában (mély, tanító változat, 32 lap: 3–34. lap).
   Az ábrák a képletekből számolódnak; a számszámítások ellenőrzése: teszt/szamok/schroeder-1.py. */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`;
const ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const teng=(x0,x1,y,y0,y1)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x0} ${y0}V${y1}"/>`;

/* 3. lap: nyitó – befogott kerékpárpumpa és T(V) gyors/lassú összenyomáskor */
const nyito=(()=>{
 const T1=293.15,X=v=>242+(1-v)/.8*204,Y=t=>128-(t-20)/280*84;
 const adi=sor(1,.2,60,v=>[v,T1*v**-.4-273.15]),izo=sor(1,.2,10,v=>[v,20]);
 return svg('Balra befogott kerékpárpumpa lefelé nyomva, jobbra a levegő hőmérséklete összenyomás közben: lassan 20 fokon marad, gyorsan 285 fokig ugrik',
  `${doboz(14,174)}${doboz(198,268)}${cim(26,'BEFOGOTT PUMPA')}${cim(210,'HŐMÉRSÉKLET ÖSSZENYOMÁSKOR')}`+
  `<path d="M74 44V128H128V44" style="fill:none;stroke:#3a2c1c;stroke-width:2.2"/>`+
  `<rect x="76" y="78" width="50" height="49" fill="#8c1d1d" fill-opacity=".14"/>`+
  `<rect x="75" y="72" width="52" height="7" fill="#a87420"/><path d="M101 38V72" style="stroke:#3a2c1c;stroke-width:3"/><path d="M84 38H118" style="stroke:#3a2c1c;stroke-width:3;stroke-linecap:round"/>`+
  `<path d="M148 48V78" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/><path d="M143 72L148 80L153 72" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `<rect x="93" y="128" width="16" height="6" rx="2" fill="#8c1d1d"/>`+
  `${ft(148,96,'nyomás','middle')}${ft(101,106,'sűrűsödő','middle')}${ft(101,118,'levegő','middle')}`+
  `${teng(242,456,128,132,36)}`+
  `${vonal(ut(izo,q=>X(q[0]),q=>Y(q[1])),A,1.8,'stroke-dasharray:5 3')}`+
  `${vonal(ut(adi,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `<circle cx="${X(.2).toFixed(1)}" cy="${Y(284.9).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(312,56,'gyorsan (Q = 0)')}${fl(352,121,'lassan (20 °C)')}`+
  `${ft(237,131,'20°','end')}${ft(237,48,'285°','end')}${ft(242,140,'0,5 l')}${ft(446,140,'0,1 l','end')}`)})();

/* 4. lap: két test termikus egyensúlyba jutása (80 °C és 20 °C -> 50 °C) */
const egyensuly=(()=>{
 const X=t=>56+t/4*384,Y=T=>128-(T-10)/80*88;
 const m=sor(0,4,60,t=>[t,50+30*Math.exp(-t)]),h=sor(0,4,60,t=>[t,50-30*Math.exp(-t)]);
 return svg('Egy 80 fokos és egy 20 fokos, azonos hőkapacitású test összekötve: hőmérsékletük exponenciálisan közelít a közös 50 fokhoz',
  `${doboz(14,452)}${cim(26,'TERMIKUS EGYENSÚLY: 80 °C ÉS 20 °C ÉRINTKEZVE')}${teng(56,448,128,132,34)}`+
  `<path class="fax" d="M56 ${Y(50).toFixed(1)}H444" style="stroke-dasharray:4 3;opacity:.65"/>`+
  `${vonal(ut(m,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(h,q=>X(q[0]),q=>Y(q[1])),A,2.2)}`+
  `${ft(50,Y(80)+3,'80 °C','end')}${ft(50,Y(50)+3,'50 °C','end')}${ft(50,Y(20)+3,'20 °C','end')}`+
  `${fl(120,54,'melegebb test (hűl)')}${fl(120,118,'hidegebb test (melegszik)')}${fl(326,Y(50)-8,'közös egyensúly')}${ft(446,140,'idő','end')}`)})();

/* 5. lap: hőtágulás – kocka (L + ΔL)^3 levezetése és példa-összehasonlítás */
const tagulas=(()=>{
 return svg('Balra egy L élű kocka melegítéskor minden irányban ΔL-lel nő, a három laplemeze adja a 3 L² ΔL térfogatnövekedést, jobbra 30 m acélsín és 1 l etanol tágulása',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'KOCKA TÁGULÁSA: β = 3α')}${cim(256,'KÉT HÉTKÖZNAPI PÉLDA')}`+
  /* bal: eredeti kocka + 3 vékony réteg */
  `<rect x="52" y="64" width="68" height="58" style="fill:#a87420;fill-opacity:.18;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<polygon points="52,64 74,46 142,46 120,64" style="fill:#a87420;fill-opacity:.12;stroke:#3a2c1c;stroke-width:1.4"/>`+
  `<polygon points="120,64 142,46 142,104 120,122" style="fill:#a87420;fill-opacity:.22;stroke:#3a2c1c;stroke-width:1.4"/>`+
  /* vörös külső héj (+ΔL) */
  `<rect x="120" y="64" width="9" height="58" style="fill:#8c1d1d;fill-opacity:.28;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `<polygon points="52,56 74,38 142,38 120,56" style="fill:#8c1d1d;fill-opacity:.22;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `<polygon points="142,46 151,46 151,104 142,104" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `${ft(86,96,'L³','middle')}${fl(156,74,'+ΔL')}${ft(86,136,'3 lap: +3 L² ΔL','middle')}`+
  /* jobb: két sáv összehasonlítás */
  `<rect x="262" y="44" width="106" height="16" rx="2" style="fill:#3a2c1c;fill-opacity:.18;stroke:#3a2c1c;stroke-width:1.2"/>`+
  `<rect x="368" y="44" width="56" height="16" rx="2" style="fill:#8c1d1d;fill-opacity:.35;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `${fl(262,38,'30 m acélsín (+50 K)')}${ft(396,56,'+18 mm','middle')}`+
  `<rect x="262" y="96" width="94" height="22" rx="2" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.2"/>`+
  `<rect x="356" y="96" width="68" height="22" rx="2" style="fill:#8c1d1d;fill-opacity:.32;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `${fl(262,89,'1,0 l etanol lombikban (+25 K)')}${ft(390,111,'+26,8 ml','middle')}`+
  `${ft(262,136,'a folyadék ≈ 40× jobban tágul az üvegnél')}`)})();

/* 7. lap: ideális gáz izotermái P(V) és mól-térfogat */
const izoterma=(()=>{
 const X=v=>58+(v-.1)/.44*378,Y=p=>128-p/8.5*88;
 const g1=sor(.12,.52,60,v=>[v,.5/v]),g2=sor(.12,.52,60,v=>[v,.5*(473.15/293.15)/v]);
 return svg('A fél literes pumpa izotermái 20 fokon és 200 fokon: állandó hőmérsékleten a nyomás a térfogattal fordítottan arányos',
  `${doboz(14,452)}${cim(26,'IDEÁLIS GÁZ IZOTERMÁI (n = 0,0205 MOL, P·V = n·R·T)')}${teng(58,448,128,132,34)}`+
  `${vonal(ut(g1,q=>X(q[0]),q=>Y(q[1])),A,2.2)}${vonal(ut(g2,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `<circle cx="${X(.5).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.4" fill="#a87420"/>`+
  `<circle cx="${X(.25).toFixed(1)}" cy="${Y(2).toFixed(1)}" r="3.4" fill="#a87420"/>`+
  `<circle cx="${X(.25).toFixed(1)}" cy="${Y(2*473.15/293.15).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(218,62,'200 °C (473 K): magasabb hiperbola')}${fl(152,123,'20 °C (293 K): P·V = 50 J')}`+
  `${ft(52,Y(1)+3,'1 bar','end')}${ft(52,Y(4)+3,'4 bar','end')}${ft(52,Y(8)+3,'8 bar','end')}`+
  `${ft(X(.12),140,'0,12 l')}${ft(X(.25),140,'0,25 l','middle')}${ft(X(.5),140,'0,50 l','middle')}`)})();

/* 8. lap: mikroszkopikus modell – falütközés L_x x A dobozban */
const utkozes=(()=>{
 return svg('Egy L_x hosszúságú és A keresztmetszetű dobozban a molekula +v_x sebességgel a jobb falnak ütközik és −v_x-szel pattan vissza',
  `${doboz(14,452)}${cim(26,'EGYETLEN MOLEKULA ÜTKÖZÉSE A JOBB FALLAL')}`+
  /* doboz */
  `<rect x="50" y="42" width="196" height="82" style="fill:#a87420;fill-opacity:.08;stroke:#3a2c1c;stroke-width:2"/>`+
  `<rect x="246" y="42" width="8" height="82" style="fill:#8c1d1d;fill-opacity:.28;stroke:#8c1d1d;stroke-width:1.4"/>`+
  /* molekula oda és vissza */
  `<circle cx="118" cy="70" r="5" fill="#8c1d1d"/>`+
  `<path d="M126 70H234" style="stroke:#8c1d1d;stroke-width:1.9"/><path d="M228 66L236 70L228 74" style="fill:none;stroke:#8c1d1d;stroke-width:1.7"/>`+
  `<circle cx="240" cy="83" r="4" fill="#8c1d1d" fill-opacity=".45"/>`+
  `<path d="M234 96H132" style="stroke:#a87420;stroke-width:1.9;stroke-dasharray:4 2"/><path d="M138 92L130 96L138 100" style="fill:none;stroke:#a87420;stroke-width:1.7"/>`+
  `${fl(180,62,'+vₓ (oda)','middle')}${fl(180,111,'−vₓ (vissza)','middle')}`+
  `${ft(148,138,'← Lₓ →','middle')}${ft(260,86,'A fal')}`+
  /* jobb oldali lépések összegzése */
  `${fl(314,56,'1. Δpₓ = −2 m vₓ')}`+
  `${fl(314,76,'2. Δt = 2 Lₓ / vₓ')}`+
  `${fl(314,96,'3. F₁ = m vₓ² / Lₓ')}`+
  `${fl(314,116,'4. P = (N/V) m ⟨vₓ²⟩')}`)})();

/* 9. lap: molekulasebesség v_rms(T) He, N2, CO2-re */
const sebesseg=(()=>{
 const R=8.314463,T1=293.15;
 const X=T=>58+(T-50)/600*376,Y=v=>128-v/2100*88;
 const he=sor(50,650,60,T=>[T,Math.sqrt(3*R*T/.0040026)]);
 const n2=sor(50,650,60,T=>[T,Math.sqrt(3*R*T/.028014)]);
 const co2=sor(50,650,60,T=>[T,Math.sqrt(3*R*T/.04401)]);
 return svg('A molekulák négyzetes középsebessége a hőmérséklet függvényében héliumra, nitrogénre és szén-dioxidra: 293 K-en 1352, 511 és 408 m/s',
  `${doboz(14,452)}${cim(26,'NÉGYZETES KÖZÉPSEBESSÉG: vᵣₘₛ = √(3RT / M)')}${teng(58,448,128,132,34)}`+
  `<path class="fax" d="M${X(T1).toFixed(1)} 128V36" style="stroke-dasharray:3 3;opacity:.55"/>`+
  `${vonal(ut(he,q=>X(q[0]),q=>Y(q[1])),A,2.2)}${vonal(ut(n2,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(co2,q=>X(q[0]),q=>Y(q[1])),K,1.9)}`+
  `<circle cx="${X(T1).toFixed(1)}" cy="${Y(1351.6).toFixed(1)}" r="3.4" fill="#a87420"/>`+
  `<circle cx="${X(T1).toFixed(1)}" cy="${Y(510.9).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `<circle cx="${X(T1).toFixed(1)}" cy="${Y(407.6).toFixed(1)}" r="3.2" fill="#3a2c1c"/>`+
  `${fl(194,48,'He: 1352 m/s (20 °C)')}${fl(244,93,'N₂: 511 m/s')}${fl(244,123,'CO₂: 408 m/s')}`+
  `${ft(52,Y(2000)+3,'2000','end')}${ft(52,Y(1000)+3,'1000','end')}${ft(52,Y(500)+3,'500','end')}`+
  `${ft(X(T1),140,'293 K (20 °C)','middle')}${ft(446,140,'T (K)','end')}${ft(64,42,'m/s')}`)})();

/* 11. lap: ekvipartíció – belső energia 1 mólra f = 3, 5, 6 és szabadsági fokok rajza */
const ekviU=(()=>{
 const R=8.314463,X=T=>238+(T/500)*206,Y=u=>128-u/14*88;
 const l3=sor(0,500,10,T=>[T,1.5*R*T/1000]),l5=sor(0,500,10,T=>[T,2.5*R*T/1000]),l6=sor(0,500,10,T=>[T,3*R*T/1000]);
 return svg('Balra egy molekula haladó, forgó és rezgő mozgásai, jobbra egy mól belső energiája 3, 5 és 6 szabadsági fok esetén',
  `${doboz(14,174)}${doboz(198,268)}${cim(26,'ENERGIAZSEBEK')}${cim(210,'1 MOL BELSŐ ENERGIÁJA (kJ)')}`+
  /* bal: haladás, forgás, rezgés */
  `<circle cx="44" cy="54" r="6" fill="#3a2c1c"/><path d="M52 54H72" style="stroke:#8c1d1d;stroke-width:1.8"/><path d="M67 50L73 54L67 58" style="fill:none;stroke:#8c1d1d;stroke-width:1.6"/>`+
  `${fl(82,57,'haladás (3)')}`+
  `<circle cx="38" cy="86" r="5" fill="#8c1d1d"/><circle cx="62" cy="86" r="5" fill="#8c1d1d"/><path d="M43 86H57" style="stroke:#3a2c1c;stroke-width:2"/>`+
  `<path d="M45 76A10 10 0 0 1 58 76" style="fill:none;stroke:#a87420;stroke-width:1.5"/>`+
  `${fl(82,89,'forgás (+2)')}`+
  `<circle cx="34" cy="118" r="5" fill="#a87420"/><circle cx="68" cy="118" r="5" fill="#a87420"/>`+
  `<path d="M39 118L44 113L49 123L54 113L59 123L63 118" style="fill:none;stroke:#3a2c1c;stroke-width:1.4"/>`+
  `${fl(82,121,'rezgés (+2)')}`+
  /* jobb: U(T) */
  `${teng(238,456,128,132,36)}`+
  `${vonal(ut(l3,q=>X(q[0]),q=>Y(q[1])),K,1.7)}${vonal(ut(l5,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(l6,q=>X(q[0]),q=>Y(q[1])),A,2)}`+
  `${fl(272,50,'f = 6 (kristály)')}${fl(396,90,'f = 5 (N₂)')}${fl(384,117,'f = 3 (He)')}`+
  `${ft(233,Y(12)+3,'12','end')}${ft(233,Y(6)+3,'6','end')}${ft(233,131,'0','end')}${ft(448,140,'500 K','end')}`)})();

/* 12. lap: a szabadsági fokok kvantumos befagyása – H2 lépcsőgörbe és kristály 3R határ */
const kvantum=(()=>{
 const X1=lg=>48+(lg-1)/2.7*172,Y1=c=>128-(c-1)/3*88;
 /* sima lépcső H2-re: 1,5 (T<80 K) -> 2,5 (300 K) -> 3,5 (T>2500 K) */
 const h2=sor(1,3.7,90,lg=>{
  const T=10**lg;
  const rot=1/(1+Math.exp(-(Math.log10(T)-2.15)*4.2));
  const u=6100/T;const vib=u>40?0:u*u*Math.exp(u)/((Math.exp(u)-1)**2);
  return[lg,1.5+rot+vib];
 });
 /* jobb: Einstein-kristály (3R határ) két jellemző hőmérsékletre (ólom vs gyémánt jelleg) */
 const X2=T=>278+T/400*172,Y2=c=>128-c/3.3*88;
 const einC=(T,Te)=>{if(T<2)return 0;const u=Te/T;if(u>40)return 0;const e=Math.exp(u);return 3*u*u*e/((e-1)**2)};
 const pb=sor(5,400,70,T=>[T,einC(T,80)]),gy=sor(5,400,70,T=>[T,einC(T,1300)]);
 return svg('Balra a hidrogéngáz moláris hőkapacitásának kvantumos lépcsői a hőmérséklet logaritmusa szerint, jobbra szilárd kristályok közelítése a 3R határhoz',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'H₂ LÉPCSŐGÖRBÉJE (CV / R)')}${cim(258,'KRISTÁLYOK (CV / R → 3)')}`+
  `${teng(48,224,128,132,36)}`+
  `<path class="fax" d="M48 ${Y1(1.5).toFixed(1)}H222M48 ${Y1(2.5).toFixed(1)}H222M48 ${Y1(3.5).toFixed(1)}H222" style="stroke-dasharray:3 3;opacity:.5"/>`+
  `${vonal(ut(h2,q=>X1(q[0]),q=>Y1(q[1])),V,2.2)}`+
  `${ft(44,Y1(3.5)+3,'7/2','end')}${ft(44,Y1(2.5)+3,'5/2','end')}${ft(44,Y1(1.5)+3,'3/2','end')}`+
  `${ft(X1(1),140,'10')}${ft(X1(2),140,'100','middle')}${ft(X1(3),140,'1000 K','middle')}`+
  `${fl(54,Y1(1.5)-6,'haladás')}${fl(102,Y1(2.5)-7,'+forgás')}${fl(148,Y1(3.5)-5,'+rezgés')}`+
  `${teng(278,456,128,132,36)}`+
  `<path class="fax" d="M278 ${Y2(3).toFixed(1)}H452" style="stroke-dasharray:3 3;opacity:.55"/>`+
  `${vonal(ut(pb,q=>X2(q[0]),q=>Y2(q[1])),V,2.1)}${vonal(ut(gy,q=>X2(q[0]),q=>Y2(q[1])),A,2.1)}`+
  `${ft(274,Y2(3)+3,'3R','end')}${fl(332,68,'lágy fém (ólom)')}${fl(354,121,'kemény (gyémánt)')}`+
  `${ft(X2(0),140,'0')}${ft(X2(200),140,'200','middle')}${ft(452,140,'400 K','end')}`)})();

/* 14. lap: Joule keverőlapát-kísérlete és az első főtétel előjelei */
const joule=(()=>{
 return svg('Balra Joule keverőlapátos víztartálya, amelyet leereszkedő súly hajt meg munkával, jobbra az első főtétel energiakönyvelése',
  `${doboz(14,222)}${doboz(248,218)}${cim(26,'JOULE KEVERŐLAPÁTJA')}${cim(260,'AZ ELSŐ FŐTÉTEL ELŐJELEI')}`+
  /* víztartály + lapát + csiga + súly */
  `<rect x="36" y="64" width="84" height="62" rx="3" style="fill:#a87420;fill-opacity:.14;stroke:#3a2c1c;stroke-width:1.8"/>`+
  `<path d="M78 44V112" style="stroke:#3a2c1c;stroke-width:2.4"/>`+
  `<rect x="54" y="84" width="48" height="6" rx="2" fill="#8c1d1d"/><rect x="54" y="102" width="48" height="6" rx="2" fill="#8c1d1d"/>`+
  `<path d="M78 48H166V86" style="fill:none;stroke:#3a2c1c;stroke-width:1.5"/>`+
  `<circle cx="166" cy="48" r="7" style="fill:#fff;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<rect x="154" y="86" width="24" height="24" rx="2" style="fill:#8c1d1d;fill-opacity:.3;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<path d="M188 76V112" style="stroke:#8c1d1d;stroke-width:1.6"/><path d="M184 106L188 113L192 106" style="fill:none;stroke:#8c1d1d;stroke-width:1.6"/>`+
  `${ft(166,102,'m','middle')}${ft(202,96,'mgh')}${ft(122,138,'víz melegszik (W > 0)','middle')}`+
  /* jobb: rendszer doboz + Q és W nyilak */
  `<rect x="314" y="54" width="86" height="52" rx="6" style="fill:#a87420;fill-opacity:.16;stroke:#3a2c1c;stroke-width:1.8"/>`+
  `${fl(357,84,'Rendszer U','middle')}`+
  `<path d="M262 72H310" style="stroke:#8c1d1d;stroke-width:2.2"/><path d="M304 68L312 72L304 76" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `<path d="M262 94H310" style="stroke:#a87420;stroke-width:2.2"/><path d="M304 90L312 94L304 98" style="fill:none;stroke:#a87420;stroke-width:1.8"/>`+
  `${ft(286,65,'Q > 0','middle')}${ft(286,108,'W > 0','middle')}`+
  `${ft(357,130,'beáramló energia = +ΔU','middle')}`)})();

/* 15. lap: három út ΔU = +50 J eléréséhez (f = 5, P1·V1 = 50 J) */
const fotetel=(()=>{
 const X=v=>44+(v-.15)/.65*168,Y=p=>128-p/3.5*88;
 const izo1=sor(.2,.72,40,v=>[v,.5/v]),izo2=sor(.2,.72,40,v=>[v,.7/v]);
 const adi=sor(.5,.216,35,v=>[v,(.5/v)**1.4]);
 const bx=(x,q,w,c)=>{const y0=92,sc=.46;return `<rect x="${x}" y="${q>=0?y0-q*sc:y0}" width="18" height="${Math.abs(q)*sc}" fill="#8c1d1d" fill-opacity=".8"/>`+
  `<rect x="${x+20}" y="${w>=0?y0-w*sc:y0}" width="18" height="${Math.abs(w)*sc}" fill="#a87420" fill-opacity=".85"/>`+
  `${ft(x+19,136,c,'middle')}`};
 return svg('Balra három különböző út a 20 fokos izotermáról a 137 fokosra, jobbra az egyes utakhoz tartozó hő és munka: az összegük mindháromnál +50 J',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'HÁROM ÚT (+50 J)')}${cim(259,'HŐ (VÖRÖS) ÉS MUNKA (ARANY)')}`+
  `${teng(44,222,128,132,36)}`+
  `${vonal(ut(izo1,q=>X(q[0]),q=>Y(q[1])),K,1,'stroke-dasharray:3 3;opacity:.55')}`+
  `${vonal(ut(izo2,q=>X(q[0]),q=>Y(q[1])),K,1,'stroke-dasharray:3 3;opacity:.55')}`+
  `${vonal(`M${X(.5).toFixed(1)} ${Y(1).toFixed(1)}V${Y(1.4).toFixed(1)}`,V,2.2)}`+
  `${vonal(ut(adi,q=>X(q[0]),q=>Y(q[1])),A,2.2)}`+
  `${vonal(`M${X(.5).toFixed(1)} ${Y(1).toFixed(1)}H${X(.7).toFixed(1)}`,V,2.2)}`+
  `<circle cx="${X(.5).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.2" fill="#3a2c1c"/>`+
  `${ft(X(.5)+4,Y(1.4)-3,'1')}${ft(X(.28),Y(2.6),'2')}${ft(X(.7)+4,Y(1)+3,'3')}`+
  `${ft(40,42,'P','end')}${ft(220,140,'V','end')}`+
  `<path class="fax" d="M262 92H454"/>`+
  `${bx(274,50,0,'1. V áll.')}${bx(342,0,50,'2. gyors')}${bx(410,70,-20,'3. P áll.')}`+
  `${ft(283,63,'+50','middle')}${ft(371,63,'+50','middle')}${ft(419,54,'+70','middle')}${ft(439,115,'−20','middle')}`+
  `${ft(260,95,'0','end')}`)})();

/* 17. lap: kvázisztatikus munka (terület P-V alatt) vs szabad tágulás vákuumba (W = 0) */
const munkaTer=(()=>{
 const X=v=>46+(v-.1)/.5*168,Y=p=>128-p/5.5*86;
 const g=sor(.18,.52,40,v=>[v,.9/v]);
 const ter=`<path d="${ut(g,q=>X(q[0]),q=>Y(q[1]))}L${X(.52).toFixed(1)} 128H${X(.18).toFixed(1)}Z" fill="#a87420" fill-opacity=".2"/>`;
 return svg('Balra kvázisztatikus folyamatnál a munka a P-V görbe alatti sávok összege, jobbra vákuumba történő szabad tágulásnál a gáz nem tol semmit, így W = 0',
  `${doboz(14,218)}${doboz(244,222)}${cim(26,'LASSÚ: W = −∫ P dV')}${cim(256,'SZABAD TÁGULÁS: W = 0')}`+
  `${teng(46,222,128,132,36)}${ter}`+
  /* vékony sáv */
  `<rect x="${X(.30).toFixed(1)}" y="${Y(3).toFixed(1)}" width="14" height="${(128-Y(3)).toFixed(1)}" style="fill:#8c1d1d;fill-opacity:.28;stroke:#8c1d1d;stroke-width:1"/>`+
  `${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.1)}`+
  `${ft(X(.30)+7,Y(3)-5,'P·dV','middle')}${ft(42,42,'P','end')}${ft(218,140,'V','end')}`+
  /* jobb: kétkamrás doboz szakadó fallal */
  `<rect x="266" y="44" width="178" height="58" rx="3" style="fill:none;stroke:#3a2c1c;stroke-width:1.8"/>`+
  `<rect x="268" y="46" width="86" height="54" fill="#8c1d1d" fill-opacity=".16"/>`+
  `<path d="M355 44V102" style="stroke:#8c1d1d;stroke-width:2;stroke-dasharray:4 3"/>`+
  `${fl(311,77,'gáz','middle')}${fl(400,77,'vákuum','middle')}`+
  `${ft(355,119,'nincs ellennyomás → W = 0','middle')}${ft(355,133,'pedig ΔV > 0!','middle')}`)})();

/* 18. lap: izotermikus 5x összenyomás görbéje és integrál-területe */
const izoGorbe=(()=>{
 const X=v=>64+(v-.08)/.46*364,Y=p=>128-p/6*88;
 const izo=sor(.1,.5,60,v=>[v,.5/v]);
 const ter=`<path d="${ut(izo,q=>X(q[0]),q=>Y(q[1]))}L${X(.5).toFixed(1)} 128H${X(.1).toFixed(1)}Z" fill="#a87420" fill-opacity=".2"/>`;
 return svg('Izotermikus ötszörös összenyomás 20 fokon: a nyomás 1-ről 5 bar-ra nő, a görbe alatti terület pontosan 80,5 J munka',
  `${doboz(14,452)}${cim(26,'IZOTERMIKUS SŰRÍTÉS (20 °C): W = P₁V₁ ln(V₁/V₂) = 80,5 J')}${teng(64,444,128,132,34)}`+
  `${ter}${vonal(ut(izo,q=>X(q[0]),q=>Y(q[1])),A,2.3)}`+
  `<circle cx="${X(.5).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.4" fill="#3a2c1c"/>`+
  `<circle cx="${X(.1).toFixed(1)}" cy="${Y(5).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(148,70,'P(V) = 50 J / V')}${fl(116,121,'terület = +80,5 J (= −Q)')}`+
  `${ft(58,Y(5)+3,'5 bar','end')}${ft(58,Y(1)+3,'1 bar','end')}`+
  `${ft(X(.1),140,'0,1 l','middle')}${ft(X(.5),140,'0,5 l','middle')}`)})();

/* 19. lap: ötszörös sűrítés (0,5 -> 0,1 l), izotermikus vs adiabatikus */
const surites=(()=>{
 const X=v=>64+(v-.08)/.46*364,Y=p=>128-p/10.5*90;
 const izo=sor(.1,.5,60,v=>[v,.5/v]),adi=sor(.1,.5,60,v=>[v,(.5/v)**1.4]);
 const ter=(p,sz,op)=>`<path d="${ut(p,q=>X(q[0]),q=>Y(q[1]))}L${X(.5).toFixed(1)} 128H${X(.1).toFixed(1)}Z" fill="${sz}" fill-opacity="${op}"/>`;
 return svg('A pumpa ötszörös összenyomása: a vörös adiabatikus görbe meredekebb az arany izotermikusnál, alatta nagyobb a munka területe',
  `${doboz(14,452)}${cim(26,'ÖTSZÖRÖS SŰRÍTÉS A P–V SÍKON (LEVEGŐ, f = 5, γ = 1,4)')}${teng(64,444,128,132,34)}`+
  `${ter(adi,'#8c1d1d',.13)}${ter(izo,'#a87420',.16)}`+
  `${vonal(ut(izo,q=>X(q[0]),q=>Y(q[1])),A,2.1)}${vonal(ut(adi,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `<circle cx="${X(.5).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.4" fill="#3a2c1c"/>`+
  `<circle cx="${X(.1).toFixed(1)}" cy="${Y(5).toFixed(1)}" r="3.4" fill="#a87420"/>`+
  `<circle cx="${X(.1).toFixed(1)}" cy="${Y(9.52).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(116,52,'gyorsan: 9,52 bar, 285 °C, W = 113 J')}${fl(184,91,'lassan: 5,0 bar, 20 °C, W = 80,5 J')}`+
  `${ft(58,Y(9.52)+3,'9,5','end')}${ft(58,Y(5)+3,'5,0','end')}${ft(58,Y(1)+3,'1,0','end')}`+
  `${ft(X(.1),140,'0,1 l','middle')}${ft(X(.5),140,'0,5 l','middle')}${ft(70,40,'P (bar)')}`)})();

/* 21. lap: CV vs CP, rögzített és szabad dugattyú */
const entalpia=(()=>{
 return svg('Balra rögzített dugattyúnál minden bevitt 50 J a belső energiát növeli, jobbra szabad dugattyúnál ugyanahhoz a melegedéshez 70 J kell, mert 20 J munkába megy',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'ÁLLANDÓ TÉRFOGAT: CV')}${cim(259,'ÁLLANDÓ NYOMÁS: CP')}`+
  `<path d="M40 52V128H92V52" style="fill:none;stroke:#3a2c1c;stroke-width:2"/><rect x="42" y="76" width="48" height="51" fill="#8c1d1d" fill-opacity=".16"/>`+
  `<rect x="41" y="69" width="50" height="7" fill="#3a2c1c"/><rect x="34" y="65" width="7" height="4" fill="#8c1d1d"/><rect x="91" y="65" width="7" height="4" fill="#8c1d1d"/>`+
  `<rect x="114" y="68" width="96" height="22" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `${fl(116,61,'Q = 50 J')}${ft(162,83,'ΔU = 50 J','middle')}${ft(116,108,'tágulás nincs')}${ft(116,122,'W = 0 J')}`+
  `<path d="M273 52V128H325V52" style="fill:none;stroke:#3a2c1c;stroke-width:2"/><rect x="275" y="62" width="48" height="65" fill="#8c1d1d" fill-opacity=".16"/>`+
  `<rect x="274" y="55" width="50" height="7" fill="#a87420"/><path d="M299 76V64" style="stroke:#8c1d1d;stroke-width:1.6"/><path d="M295 68L299 63L303 68" style="fill:none;stroke:#8c1d1d;stroke-width:1.6"/>`+
  `<rect x="344" y="68" width="72" height="22" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.2"/><rect x="418" y="68" width="32" height="22" rx="3" style="fill:#a87420;fill-opacity:.25;stroke:#a87420;stroke-width:1.2"/>`+
  `${fl(346,61,'Q = 70 J (= ΔH)')}${ft(380,83,'ΔU = 50','middle')}${ft(434,83,'20','middle')}${ft(346,108,'tágulási munka:')}${ft(346,122,'PΔV = 20 J')}`)})();

/* 22. lap: entalpia kémiai reakcióban – H2 + 1/2 O2 -> H2O (folyékony), ΔH = -286 kJ/mol */
const reakcio=(()=>{
 return svg('Egy mól folyékony víz képződésekor 286 kJ hő szabadul fel állandó nyomáson: ebből 282,3 kJ a kémiai belső energia csökkenése, 3,7 kJ a légkör összenyomási munkája',
  `${doboz(14,452)}${cim(26,'ENTALPIA ÉS BELSŐ ENERGIA: H₂ + ½ O₂ → H₂O (1 MOL, 298 K)')}`+
  `<rect x="24" y="42" width="166" height="24" rx="3" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.3"/>`+
  `${ft(107,58,'H₂ + ½ O₂ (1,5 mol gáz)','middle')}`+
  `<rect x="24" y="104" width="166" height="24" rx="3" style="fill:#8c1d1d;fill-opacity:.16;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `${ft(107,120,'H₂O folyékony (≈ 0 térfogat)','middle')}`+
  `<path d="M202 54V116" style="stroke:#8c1d1d;stroke-width:2.2"/><path d="M197 109L202 118L207 109" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `${fl(212,88,'ΔH = −286 kJ')}`+
  /* jobb: szétbontás */
  `<rect x="306" y="46" width="146" height="32" rx="3" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.2"/>`+
  `${ft(379,66,'ΔU = −282,3 kJ (kötések)','middle')}`+
  `<rect x="306" y="88" width="146" height="32" rx="3" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.2"/>`+
  `${ft(379,108,'PΔV = −3,7 kJ (légkör munkája)','middle')}`)})();

/* 23. lap: 1 kg víz melegítési görbéje (-20 °C jégtől 100 °C gőzig) */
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

/* 25. lap: hőmérséklet-profil csupasz és szigetelt falban */
const fal=(()=>{
 const Y=T=>128-T/22*88;
 const X1=x=>46+x/.3*156,X2=x=>278+x/.4*164;
 return svg('Balra 30 cm csupasz téglafalban a hőmérséklet egyenletesen esik 20-ról 0 fokra, jobbra 10 cm szigeteléssel a téglában alig esik, a szigetelésben zuhan',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'CSUPASZ TÉGLA: 400 W')}${cim(259,'+10 CM SZIGETELÉS: 66,7 W')}`+
  `<rect x="${X1(0)}" y="36" width="${X1(.3)-X1(0)}" height="92" fill="#8c1d1d" fill-opacity=".1"/>`+
  `${teng(46,216,128,132,36)}${vonal(`M${X1(0)} ${Y(20).toFixed(1)}L${X1(.3)} ${Y(0).toFixed(1)}`,V,2.2)}`+
  `${ft(42,Y(20)+3,'20°','end')}${ft(42,Y(0)+3,'0°','end')}${ft(124,139,'30 cm tégla','middle')}`+
  `<rect x="${X2(0)}" y="36" width="${X2(.3)-X2(0)}" height="92" fill="#8c1d1d" fill-opacity=".1"/>`+
  `<rect x="${X2(.3)}" y="36" width="${X2(.4)-X2(.3)}" height="92" fill="#a87420" fill-opacity=".2"/>`+
  `${teng(278,452,128,132,36)}${vonal(`M${X2(0)} ${Y(20).toFixed(1)}L${X2(.3).toFixed(1)} ${Y(16.67).toFixed(1)}L${X2(.4).toFixed(1)} ${Y(0).toFixed(1)}`,V,2.2)}`+
  `<circle cx="${X2(.3).toFixed(1)}" cy="${Y(16.67).toFixed(1)}" r="3.2" fill="#8c1d1d"/>`+
  `${ft(274,Y(20)+3,'20°','end')}${fl(X2(.3)-6,Y(16.67)-8,'16,7 °C','end')}${ft(339,139,'30 cm tégla','middle')}${ft(422,139,'10 cm','middle')}`)})();

/* 26. lap: szabad úthossz ütközési hengere és a nyomástól független gáz-hővezetés */
const uthossz=(()=>{
 return svg('Balra egy mozgó molekula 2r sugarú ütközési hengere, jobbra a ritkább gázban fele annyi szállító molekula kétszer messzebbre viszi a hőt, így λ állandó marad',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'ÜTKÖZÉSI HENGER: σ = 4π r²')}${cim(258,'MIÉRT ÁLLANDÓ λ NYOMÁSSAL?')}`+
  /* bal: henger */
  `<rect x="34" y="54" width="142" height="44" rx="14" style="fill:#a87420;fill-opacity:.14;stroke:#a87420;stroke-width:1.4;stroke-dasharray:4 2"/>`+
  `<circle cx="48" cy="76" r="7" fill="#8c1d1d"/>`+
  `<path d="M58 76H164" style="stroke:#8c1d1d;stroke-width:1.8"/><path d="M158 72L166 76L158 80" style="fill:none;stroke:#8c1d1d;stroke-width:1.6"/>`+
  `<circle cx="176" cy="64" r="7" style="fill:#3a2c1c;fill-opacity:.8"/>`+
  `<circle cx="114" cy="40" r="4" fill="#3a2c1c" fill-opacity=".35"/><circle cx="136" cy="112" r="4" fill="#3a2c1c" fill-opacity=".35"/>`+
  `${ft(105,122,'ℓ ≈ 143 nm (1 bar, 20 °C)','middle')}${ft(105,135,'42× a molekula-távolság!','middle')}`+
  /* jobb: P vs ℓ és λ */
  `${fl(262,56,'Ha a nyomást felezed (P/2):')}`+
  `${ft(266,76,'• sűrűség N/V → fele')}`+
  `${ft(266,94,'• szabad úthossz ℓ → kétszeres')}`+
  `<rect x="262" y="106" width="188" height="26" rx="3" style="fill:#8c1d1d;fill-opacity:.12;stroke:#8c1d1d;stroke-width:1.1"/>`+
  `${fl(356,123,'(N/V)·ℓ = állandó → λ állandó!','middle')}`)})();

/* 27. lap: viszkozitás – nyírt rétegek és gáz vs folyadék T-függése */
const viszkoz=(()=>{
 const X=t=>274+t/100*172,Y=v=>128-v*86;
 const gazV=sor(0,100,40,t=>[t,.34*Math.sqrt((273+t)/273)]);
 const vizV=sor(0,100,40,t=>[t,.92*Math.exp(-t/54)]);
 return svg('Balra egy mozgó és egy álló lemez közötti gázrétegek sebességprofilja és a molekulák impulzuscseréje, jobbra a levegő és a víz viszkozitása a hőmérséklet függvényében',
  `${doboz(14,220)}${doboz(246,220)}${cim(26,'IMPULZUSCSERE RÉTEGEK KÖZÖTT')}${cim(258,'HŐMÉRSÉKLET HATÁSA (η)')}`+
  /* bal: két lemez + sebességnyilak */
  `<rect x="30" y="42" width="184" height="6" fill="#8c1d1d"/><rect x="30" y="118" width="184" height="6" fill="#3a2c1c"/>`+
  `${[0,1,2,3].map(i=>{const y=58+i*16,w=92-i*24;return`<path d="M44 ${y}H${44+w}" style="stroke:#a87420;stroke-width:1.8"/><path d="M${40+w} ${y-3}L${45+w} ${y}L${40+w} ${y+3}" style="fill:none;stroke:#a87420;stroke-width:1.4"/>`}).join('')}`+
  `<path d="M168 60V104" style="stroke:#8c1d1d;stroke-width:1.6;stroke-dasharray:3 2"/><path d="M164 98L168 106L172 98" style="fill:none;stroke:#8c1d1d;stroke-width:1.5"/>`+
  `${ft(184,84,'pₓ','middle')}${ft(122,138,'álló lemez (u = 0)','middle')}${ft(190,38,'mozgó','end')}`+
  /* jobb: gáz vs folyadék */
  `${teng(274,454,128,132,36)}`+
  `${vonal(ut(vizV,q=>X(q[0]),q=>Y(q[1])),A,2.2)}${vonal(ut(gazV,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${fl(304,54,'víz: melegen hígul')}${fl(340,91,'levegő: melegen nő')}`+
  `${ft(274,140,'0 °C')}${ft(446,140,'100 °C','end')}`)})();

/* 28. lap: diffúziós Gauss-görbék t = 1, 4, 16 */
const diffuzio=(()=>{
 const X=x=>240+x*26,Y=c=>128-c*220;
 const G=t=>sor(-7.5,7.5,90,x=>[x,Math.exp(-x*x/(4*t))/Math.sqrt(4*PI*t)]);
 return svg('Egy pontból induló szemcsék szétterjedése t = 1, 4 és 16 időpontban: négyszeres idő alatt a szélesség csak a kétszeresére nő',
  `${doboz(14,452)}${cim(26,'SZÉTTERJEDÉS DIFFÚZIÓVAL: A SZÉLESSÉG √t ARÁNYOS')}${teng(36,448,128,132,34)}`+
  `<path class="fax" d="M240 128V36" style="stroke-dasharray:3 3;opacity:.45"/>`+
  `${vonal(ut(G(16),q=>X(q[0]),q=>Y(q[1])),K,1.7)}${vonal(ut(G(4),q=>X(q[0]),q=>Y(q[1])),A,2)}${vonal(ut(G(1),q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${fl(264,54,'t = 1')}${fl(296,86,'t = 4 (2× szélesebb)')}${fl(308,109,'t = 16 (4× szélesebb)')}${ft(444,139,'távolság','end')}`)})();

/* 30. lap: összekötő feladat – a 3 lépéses pumpaciklus bezárt területe (+32,5 J) */
const ciklus=(()=>{
 const X=v=>64+(v-.08)/.46*364,Y=p=>128-p/10.5*90;
 const adi=sor(.5,.1,50,v=>[v,(.5/v)**1.4]),izo=sor(.1,.5,50,v=>[v,.5/v]);
 const hurok=`${ut(adi,q=>X(q[0]),q=>Y(q[1]))}L${X(.1).toFixed(1)} ${Y(5).toFixed(1)}${ut(izo,q=>X(q[0]),q=>Y(q[1])).replace(/^M/,'L')}Z`;
 return svg('A háromlépéses pumpaciklus a P-V síkon: gyors adiabatikus sűrítés fel, állandó térfogaton lehűlés le, lassú izotermikus visszaengedés vissza, a bezárt terület 32,5 J',
  `${doboz(14,452)}${cim(26,'HÁROMLÉPÉSES PUMPACIKLUS: BEZÁRT TERÜLET = +32,5 J')}${teng(64,444,128,132,34)}`+
  `<path d="${hurok}" fill="#8c1d1d" fill-opacity=".16"/>`+
  `${vonal(ut(adi,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `${vonal(`M${X(.1).toFixed(1)} ${Y(9.52).toFixed(1)}V${Y(5).toFixed(1)}`,K,2.2)}`+
  `${vonal(ut(izo,q=>X(q[0]),q=>Y(q[1])),A,2.3)}`+
  `<circle cx="${X(.5).toFixed(1)}" cy="${Y(1).toFixed(1)}" r="3.4" fill="#3a2c1c"/>`+
  `<circle cx="${X(.1).toFixed(1)}" cy="${Y(9.52).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `<circle cx="${X(.1).toFixed(1)}" cy="${Y(5).toFixed(1)}" r="3.4" fill="#a87420"/>`+
  `${fl(158,52,'1. gyors sűrítés (+113 J)')}${ft(84,76,'2. hűl')}${fl(228,96,'3. lassú tágulás (−80,5 J)')}`+
  `${ft(58,Y(9.52)+3,'9,5','end')}${ft(58,Y(5)+3,'5,0','end')}${ft(58,Y(1)+3,'1,0','end')}`+
  `${ft(X(.1),140,'0,1 l','middle')}${ft(X(.5),140,'0,5 l','middle')}`)})();

KV.lapok('schroeder',String.raw`
<section class="pg chap" data-name="1. fejezet · Energia a hőfizikában">
  <p class="kicker">1. fejezet, energia a hőfizikában</p>
  <h2>A forró kerékpárpumpa</h2>
  <p class="dropcap">Fogd be az ujjaddal egy kerékpárpumpa végét, és nyomd le gyorsan a dugattyút. A henger alja átforrósodik. Nem gyújtottál alá, mégis meleg lett. Most ismételd meg egészen lassan: alig melegszik meg.</p>
  <figure class="fig">${nyito}<figcaption>Ugyanaz a pumpa, ugyanaz az ötszörös összenyomás. A különbség csak az idő.</figcaption></figure>
  <p>A két eset között egyetlen dolog változott: volt-e ideje a levegőnek leadni a hőt a fémfalon át. Gyors nyomásnál a karod munkája bent marad a gázban, és a molekulák gyorsabban kezdenek ütközni. Ezt érzed forróságnak.</p>
  <p>Ebben a fejezetben az alapoktól építjük fel a hőfizika energiakönyvelését: mi a hőmérséklet, hogyan születik a gáznyomás ütközésekből, hová bújik az energia a molekulákban, mennyi munka kell a sűrítéshez, és milyen gyorsan szökik el a hő.</p>
  <span class="folio">3</span>
</section>

<section class="pg chap" data-name="1.1 · Termikus egyensúly és a nulladik főtétel">
  <p class="kicker">1.1, termikus egyensúly</p>
  <h2>Amerre a hő magától folyik</h2>
  <p class="dropcap">Tegyél össze egy forró és egy hideg testet. A melegebb hűl, a hidegebb melegszik, végül mindkettő ugyanazon az állandó értéken állapodik meg. Ez a <i>termikus egyensúly</i>.</p>
  <figure class="fig">${egyensuly}<figcaption>Egy 80 °C-os és egy 20 °C-os, azonos hőkapacitású test érintkezve exponenciálisan közelít a közös 50 °C-hoz.</figcaption></figure>
  <p>Ha $A$ test egyensúlyban van $B$-vel, és $B$ egyensúlyban van $C$-vel, akkor $A$ és $C$ is egyensúlyban lesz — ez a <i>nulladik főtétel</i>. Pontosan erre épül minden hőmérő: kicsi testként gyorsan felveszi a mért tárgy hőmérsékletét anélkül, hogy érdemben megváltoztatná.</p>
  <div class="formula">$$T\,[\text{K}] = t\,[{}^\circ\text{C}] + 273{,}15$$</div>
  <p>A Celsius-skála nullája a víz fagyáspontja (önkényes választás), a Kelvin-skála nullája viszont a valódi alsó határ ($-273{,}15\;{}^\circ\text{C}$): alatta nincs hidegebb állapot.</p>
  <p class="takeaway"><b>A képletekben mindig kelvin kell</b>Hőmérséklet-különbségnél mindegy ($\Delta T$ ugyanannyi), de szorzásnál és aránynál csak az abszolút skála ad helyes eredményt.</p>
  <span class="folio">4</span>
</section>

<section class="pg chap" data-name="1.1 · Hőtágulás: hosszúság és térfogat">
  <p class="kicker">1.1, hőtágulás</p>
  <h2>Miért pontosan háromszoros a térfogati tágulás?</h2>
  <p class="dropcap">Melegítésre a legtöbb szilárd test és folyadék kitágul: az atomok nagyobb kilengéssel rezegnek, és az aszimmetrikus kötések miatt távolabb kerülnek egymástól. Kis $\Delta T$-re a nyúlás arányos az eredeti hosszal és a melegedéssel:</p>
  <div class="formula">$$\Delta L = \alpha\,L\,\Delta T,\qquad \Delta V = \beta\,V\,\Delta T$$</div>
  <figure class="fig">${tagulas}<figcaption>Balra egy L élű kocka tágulása minden irányban. Jobbra két példa: a folyadékok jóval erősebben tágulnak a szilárd anyagoknál.</figcaption></figure>
  <p>Mi a kapcsolat az $\alpha$ lineáris és a $\beta$ térfogati tágulási tényező között? Nézzünk meg egy $L$ élű, izotrop kockát ($V=L^3$)! Ha minden éle $L+\Delta L$-re nő, az új térfogata:</p>
  <div class="formula">$$V+\Delta V=(L+\Delta L)^3=L^3+3L^2\Delta L+3L(\Delta L)^2+(\Delta L)^3$$</div>
  <p>Mivel $\Delta L\ll L$, a négyzetes és köbös tagok elhanyagolhatók (csak a három külső „laplemez” marad): $\Delta V\approx 3L^2\Delta L = 3L^2(\alpha L\Delta T) = 3\alpha\,V\,\Delta T$, vagyis <b>$\beta=3\alpha$</b>.</p>
  <p class="takeaway"><b>Ugyanez működik üregre is</b>Ha egy fémlapban lyuk van, melegítésre a lyuk nem összeszűkül, hanem az anyaggal együtt kitágul.</p>
  <span class="folio">5</span>
</section>

<section class="pg chap" data-name="1.1 · Lépésenként megoldott feladatok">
  <p class="kicker">1.1, kidolgozott feladatok</p>
  <h2>Egyensúly és hőtágulás: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Acélsín és acélkocka (+50 K).</b> Egy $30\;\text{m}$ hosszú acélsín és egy $10\;\text{cm}$ élű acélkocka ($V=1000\;\text{cm}^3$) hőmérséklete −10 °C-ról +40 °C-ra emelkedik ($\alpha=1{,}2\times10^{-5}\;\text{K}^{-1}$ példaadat). Mennyit nyúlik a sín, és mennyit nő a kocka térfogata?<br>
    <i>1. lépés:</i> $\Delta T=40-(-10)=50\;\text{K}$. A sín nyúlása $\Delta L=\alpha L\Delta T=1{,}2\times10^{-5}\cdot30\cdot50=0{,}018\;\text{m}=\mathbf{18{,}0\;\text{mm}}$.<br>
    <i>2. lépés:</i> Térfogati tényező: $\beta=3\alpha=3{,}6\times10^{-5}\;\text{K}^{-1}$. A kocka bővülése: $\Delta V=\beta V\Delta T=3{,}6\times10^{-5}\cdot1000\cdot50=\mathbf{1{,}80\;\text{cm}^3}$.<br>
    <i>3. lépés (ellenőrzés):</i> A pontos $(1+6\times10^{-4})^3-1$ képlet $1{,}801\;\text{cm}^3$-t ad — a lineáris közelítés hibája kevesebb mint $0{,}1\%$.</li>
    <li><b>Túlcsorduló lombik.</b> Egy $1{,}00\;\text{l}$-es üveglombik színültig van etanollal 15 °C-on, majd 40 °C-ra melegszik ($\beta_{\text{et}}=1{,}10\times10^{-3}\;\text{K}^{-1}$, $\beta_{\text{üveg}}=2{,}7\times10^{-5}\;\text{K}^{-1}$ példaadatok). Mennyi folyadék folyik ki?<br>
    <i>1. lépés:</i> $\Delta T=25\;\text{K}$. Az etanol tágulása: $\Delta V_{\text{et}}=1{,}10\times10^{-3}\cdot1000\cdot25=27{,}50\;\text{ml}$.<br>
    <i>2. lépés:</i> Az üveg ürege is tágul: $\Delta V_{\text{üveg}}=2{,}7\times10^{-5}\cdot1000\cdot25=0{,}68\;\text{ml}$.<br>
    <i>3. lépés:</i> Kifolyik a különbség: $27{,}50-0{,}68=\mathbf{26{,}8\;\text{ml}}$.</li>
  </ol>
  <p class="takeaway"><b>Mindig a különbség számít</b>A hőtágulási hibákat (kifolyó folyadék, bimetall, feszülő hidak) két eltérő anyag $\alpha$-jának különbsége okozza.</p>
  <span class="folio">6</span>
</section>

<section class="pg chap" data-name="1.2 · Az ideális gáz törvénye">
  <p class="kicker">1.2, az ideális gáz</p>
  <h2>A makroszkopikus gáztörvény</h2>
  <p class="dropcap">Ha egy ritka gázt zárt hengerben összenyomsz, a nyomás fordítottan arányos a térfogattal ($P\propto 1/V$). Ha rögzített térfogaton melegíted, a nyomás az abszolút hőmérséklettel arányos ($P\propto T$). Együtt ezek adják az <i>ideális gáz állapotegyenletét</i>:</p>
  <div class="formula">$$P V = N k T = n R T$$</div>
  <figure class="fig">${izoterma}<figcaption>A fél literes pumpa izotermái 20 °C-on és 200 °C-on. Állandó hőmérsékleten a P·V szorzat a görbe minden pontján ugyanaz.</figcaption></figure>
  <p>Itt $N$ a molekulák száma, $k=1{,}381\times10^{-23}\;\text{J/K}$ a Boltzmann-állandó. Mólokban számolva $n=N/N_A$ ($N_A=6{,}022\times10^{23}\;\text{mol}^{-1}$), és $R=N_A k=8{,}314\;\text{J/(mol}\cdot\text{K)}$ a gázállandó.</p>
  <p>Nézzük meg a kerékpárpumpát: $V_1=0{,}50\;\text{l}=5\times10^{-4}\;\text{m}^3$, $P_1=1{,}0\;\text{bar}=10^5\;\text{Pa}$, $T_1=293{,}15\;\text{K}$. A szorzat $P_1V_1=50{,}0\;\text{J}$, a benne lévő anyag $n=50{,}0/(8{,}314\cdot293{,}15)=0{,}0205\;\text{mol}$, vagyis $N=1{,}24\times10^{22}$ molekula. Egyetlen mól gáz $1\;\text{bar}$-on, 20 °C-on $24{,}4\;\text{l}$ helyet foglal.</p>
  <p class="takeaway"><b>Mikor jó az ideális közelítés?</b>Amíg a gáz elég ritka és nem túl hideg: a molekulák saját térfogata és vonzása elhanyagolható. A szobalevegőre bőven pontos.</p>
  <span class="folio">7</span>
</section>

<section class="pg chap" data-name="1.2 · Nyomás molekulák ütközéseiből">
  <p class="kicker">1.2, mikroszkopikus levezetés (1/2)</p>
  <h2>Nyomás molekulák ütközéseiből</h2>
  <p class="dropcap">A gáz nem rugalmas párna, hanem üres tér, benne ütköző molekulák hada. Honnan jön pontosan a $P$ nyomás? Vezessük le az alapoktól egy $L_x$ hosszúságú és $A$ jobb oldali falú dobozban ($V=A\,L_x$)!</p>
  <figure class="fig">${utkozes}<figcaption>Egyetlen molekula rugalmasan visszapattan a jobb falról, majd a túloldalról visszatérve újra ütközik.</figcaption></figure>
  <p><b>1. Impulzusátadás egy ütközésben.</b> Egy $m$ tömegű, $+v_x$ sebességű molekula rugalmasan visszapattan $-v_x$-re. Saját impulzusa $\Delta p_x=-2mv_x$-szel változik, így a falnak $+2mv_x$ impulzust ad át.</p>
  <p><b>2. Milyen gyakran ér vissza?</b> A bal falig és vissza $2L_x$ utat tesz meg, tehát két ütközés között $\Delta t=2L_x/v_x$ idő telik el. Az egyetlen molekula által kifejtett átlagos erő: $\bar F_1=\frac{2mv_x}{\Delta t}=\frac{m v_x^2}{L_x}$.</p>
  <p><b>3. Mind az $N$ molekula együtt.</b> Összegezve és elosztva az $A$ felülettel ($A L_x=V$), a négyzetek átlagát $\overline{v_x^2}$-tel jelölve:</p>
  <div class="formula">$$P = \frac{1}{A}\sum_{i=1}^{N}\frac{m v_{ix}^2}{L_x} = \frac{N}{V}\,m\,\overline{v_x^2}$$</div>
  <p class="takeaway"><b>A nyomás kétszeresen függ a sebességtől</b>Egy gyorsabb molekula erősebben csapódik a falnak, és sűrűbben is ér vissza — ezért áll a képletben $v_x^2$.</p>
  <span class="folio">8</span>
</section>

<section class="pg chap" data-name="1.2 · Mit mér valójában a hőmérséklet?">
  <p class="kicker">1.2, mikroszkopikus levezetés (2/2)</p>
  <h2>Mit mér valójában a hőmérséklet?</h2>
  <p class="dropcap">A levezetés végén már csak egy lépés van hátra. A dobozban egyik irány sem kitüntetett, ezért az átlagos sebességnégyzetek a három tengely mentén egyenlők: $\overline{v_x^2}=\overline{v_y^2}=\overline{v_z^2}=\frac{1}{3}\overline{v^2}$.</p>
  <p>Írjuk ezt be az előző lap $PV=Nm\overline{v_x^2}$ egyenletébe, és vessük össze a kísérleti $PV=NkT$ gáztörvénnyel:</p>
  <div class="formula">$$\begin{aligned}NkT &= \frac{1}{3}Nm\overline{v^2} \;\Longrightarrow\; \overline{K}_{\text{hal}}=\frac{1}{2}m\overline{v^2}=\frac{3}{2}kT,\\ v_{\text{rms}} &= \sqrt{\frac{3kT}{m}} = \sqrt{\frac{3RT}{M}}\end{aligned}$$</div>
  <figure class="fig">${sebesseg}<figcaption>20 °C-on (293 K) a hélium 1352 m/s-mal, a nitrogén 511 m/s-mal, a szén-dioxid 408 m/s-mal száguldozik.</figcaption></figure>
  <p>Megdöbbentő eredmény: az abszolút hőmérséklet nem más, mint egyetlen molekula átlagos haladó mozgási energiája (20 °C-on $\overline{K}_{\text{hal}}=6{,}07\times10^{-21}\;\text{J}$), teljesen függetlenül attól, milyen gázról van szó!</p>
  <p>Mivel a mozgási energia egyenlő, a könnyebb molekula gyorsabban repül: a hétszer könnyebb hélium $\sqrt{7}\approx2{,}65$-ször gyorsabb a nitrogénnél ($1352$ vs. $511\;\text{m/s}$).</p>
  <p class="takeaway"><b>A gázban nincs „nyugalom”</b>A szoba levegője azért tűnik mozdulatlannak, mert a fél kilométer/másodperces molekulák minden irányban átlagosan kioltják egymást.</p>
  <span class="folio">9</span>
</section>

<section class="pg chap" data-name="1.2 · Lépésenként megoldott feladatok">
  <p class="kicker">1.2, kidolgozott feladatok</p>
  <h2>Az ideális gáz: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Milyen messze vannak egymástól a levegő molekulái?</b> Számítsd ki az egy molekulára jutó térfogatot és a tipikus távolságot szobalevegőben ($P=1{,}0\;\text{bar}$, $T=293{,}15\;\text{K}$)!<br>
    <i>1. lépés:</i> Az állapotegyenletből $V/N=kT/P=(1{,}381\times10^{-23}\cdot293{,}15)/10^5=4{,}05\times10^{-26}\;\text{m}^3$.<br>
    <i>2. lépés:</i> Ha minden molekula egy apró kocka közepén ül, annak éle $d=(V/N)^{1/3}=(4{,}05\times10^{-26})^{1/3}=\mathbf{3{,}43\;\text{nm}}$.<br>
    <i>3. lépés (összevetés):</i> Egy nitrogénmolekula átmérője kb. $0{,}3\;\text{nm}$, tehát a szomszédok több mint tízszer olyan messze vannak, mint a saját méretük — a levegő 99,9%-a üres tér!</li>
    <li><b>Milyen hőmérsékleten éri el a nitrogén az $1000\;\text{m/s}$-ot?</b> ($M_{\text{N}_2}=0{,}02801\;\text{kg/mol}$.)<br>
    <i>1. lépés:</i> Emeljük négyzetre a $v_{\text{rms}}=\sqrt{3RT/M}$ képletet: $T=M v_{\text{rms}}^2/(3R)$.<br>
    <i>2. lépés:</i> Behelyettesítve: $T=0{,}02801\cdot10^6/(3\cdot8{,}314)=\mathbf{1123\;\text{K}}$ (<b>850 °C</b>).<br>
    <i>3. lépés (ellenőrzés):</i> Mivel $v_{\text{rms}}\propto\sqrt{T}$, a sebesség közel megkétszerezéséhez ($511\to1000\;\text{m/s}$) majdnem négyszerezni kell a kelvin-hőmérsékletet ($293\to1123\;\text{K}$).</li>
  </ol>
  <p class="takeaway"><b>A négyzetgyök ára</b>A sebesség kétszerezéséhez nem kétszeres, hanem négyszeres abszolút hőmérséklet kell.</p>
  <span class="folio">10</span>
</section>

<section class="pg chap" data-name="1.3 · Az ekvipartíció tétele">
  <p class="kicker">1.3, ekvipartíció</p>
  <h2>Hová bújik az energia?</h2>
  <p class="dropcap">Az előbb láttuk, hogy a három haladó irányra ($\frac{1}{2}mv_x^2+\frac{1}{2}mv_y^2+\frac{1}{2}mv_z^2$) együtt $\frac{3}{2}kT$, vagyis irányonként pontosan $\frac{1}{2}kT$ jut. Egy nitrogénmolekula azonban súlyzó alakú: repülés közben foroghat, sőt a két atom rezeghet is egymáshoz képest.</p>
  <div class="formula">$$U = \frac{f}{2}\,N k T = \frac{f}{2}\,n R T$$</div>
  <figure class="fig">${ekviU}<figcaption>Balra egy molekula energiazsebei, jobbra egy mól belső energiája 3, 5 és 6 szabadsági fok esetén.</figcaption></figure>
  <p>Az <i>ekvipartíció tétele</i> kimondja: a molekulák energiájában minden olyan független tag, amely valamelyik koordináta vagy sebesség <b>négyzetével</b> arányos ($\frac{1}{2}mv^2$, $\frac{1}{2}I\omega^2$, $\frac{1}{2}k_r x^2$), egyensúlyban átlagosan $\frac{1}{2}kT$ energiát kap. Ezek a <i>szabadsági fokok</i> ($f$).</p>
  <p>Egyatomos gáznál csak a haladás számít ($f=3$; 1 mól 20 °C-on $3{,}66\;\text{kJ}$). Kétatomos levegőnél szobahőn két forgástengely is aktív ($f=5$; $6{,}09\;\text{kJ/mol}$). Szilárd kristályban minden atom három irányban rezeg — ez 3 mozgási és 3 rugalmas tag, összesen $f=6$ ($7{,}31\;\text{kJ/mol}$).</p>
  <p class="takeaway"><b>A 3. fejezetben be is bizonyítjuk</b>Most még csak használjuk az ekvipartíciót; később a puszta mikroállapot-számlálásból le fogjuk vezetni.</p>
  <span class="folio">11</span>
</section>

<section class="pg chap" data-name="1.3 · Amikor a mozgás befagy: kvantumlépcsők">
  <p class="kicker">1.3, szabadsági fokok befagyása</p>
  <h2>Miért nem 7 a levegőnél — és miért nem végtelen?</h2>
  <p class="dropcap">Ha minden belső mozgás kapna $\frac{1}{2}kT$-t, a kétatomos gáznak a rezgés miatt $f=7$-tel kellene rendelkeznie — sőt az atommagokban élő protonok miatt végtelen sok szabadsági foka lenne! Mégis, szobahőmérsékleten a levegőnél $f=5$.</p>
  <figure class="fig">${kvantum}<figcaption>Balra a hidrogéngáz moláris hőkapacitásának kvantumos lépcsői (logaritmikus T-skálán). Jobbra szilárd kristályok: alacsony T-n minden rezgés befagy.</figcaption></figure>
  <p>A kulcs a kvantummechanika. Egy rezgés vagy forgás nem vehet fel tetszőlegesen pici energiát: van egy legkisebb megengedett energiaadag ($\Delta E$). Ha a hőmozgás jellemző energiája jóval kisebb ennél ($kT\ll\Delta E$), az ütközések egyszerűen nem tudják „beindítani” azt a mozgást — a szabadsági fok <i>befagy</i>.</p>
  <p>A hidrogéngáz ($H_2$) mérésein mindkét lépcső látszik: $100\;\text{K}$ alatt még a forgás is befagy ($f=3$), szobahőn a forgás felébred ($f=5$), és csak $1000\;\text{K}$ fölött kapcsol be a rezgés ($f\to7$). Ugyanez történik a kristályokban is: szobahőn az ólom már eléri a $3R$ (Dulong–Petit) határt, míg a kemény kötések miatt a gyémánt rezgései javarészt be vannak fagyva.</p>
  <p class="takeaway"><b>A hőmérséklet nyitja ki a zsebeket</b>Az ekvipartíció klasszikus közelítés: csak azokra a szabadsági fokokra érvényes, ahol $kT\gg\Delta E$.</p>
  <span class="folio">12</span>
</section>

<section class="pg chap" data-name="1.3 · Lépésenként megoldott feladatok">
  <p class="kicker">1.3, kidolgozott feladatok</p>
  <h2>Ekvipartíció: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Levegő vs. hélium a pumpában (+50 J).</b> A fél literes pumpában ($P_1V_1=50\;\text{J}$, 20 °C) mennyi a belső energia levegővel ($f=5$) és héliummal ($f=3$)? Hány fokot melegszenek, ha mindkettőbe $+50\;\text{J}$-t viszünk be (tágulás nélkül)?<br>
    <i>1. lépés:</i> $U=\frac{f}{2}NkT=\frac{f}{2}PV$. Levegőnél $U_{\text{lev}}=\frac{5}{2}\cdot50=\mathbf{125\;\text{J}}$; héliumnál $U_{\text{He}}=\frac{3}{2}\cdot50=\mathbf{75\;\text{J}}$.<br>
    <i>2. lépés:</i> Mivel $U\propto T$, $\Delta T/T_1=\Delta U/U_1$. Levegőnél $\Delta T=293{,}15\cdot(50/125)=\mathbf{117{,}3\;\text{K}}$ (137,3 °C-ra).<br>
    <i>3. lépés:</i> Héliumnál $\Delta T=293{,}15\cdot(50/75)=\mathbf{195{,}4\;\text{K}}$ (215,4 °C-ra) — mert a hélium nem tud forgásba rejteni energiát!</li>
    <li><b>Vas és ólom fajhője az ekvipartícióból.</b> Becsüld meg $1\;\text{kg}$ vas ($M=55{,}85\;\text{g/mol}$) és $1\;\text{kg}$ ólom ($M=207{,}2\;\text{g/mol}$) fajhőjét a kristály $f=6$ ($3R/\text{mol}$) törvényéből!<br>
    <i>1. lépés:</i> Egy mól kristály hőkapacitása $C_{\text{mol}}=3R=3\cdot8{,}314=24{,}94\;\text{J/(mol}\cdot\text{K)}$.<br>
    <i>2. lépés:</i> Egy kilogrammban $1/M$ mól van, így $c=3R/M$. Vasra: $24{,}94/0{,}05585\approx\mathbf{447\;\text{J/(kg}\cdot\text{K)}}$.<br>
    <i>3. lépés:</i> Ólomra: $24{,}94/0{,}2072\approx\mathbf{120\;\text{J/(kg}\cdot\text{K)}}$ — majdnem négyszer kisebb, pusztán mert az ólomatom közel négyszer nehezebb!</li>
  </ol>
  <p class="takeaway"><b>A nehéz atomok „olcsón” melegszenek</b>Egy kilogramm ólomban közel négyszer kevesebb atom van, mint egy kilogramm vasban, ezért sokkal kevesebb hő kell neki.</p>
  <span class="folio">13</span>
</section>

<section class="pg chap" data-name="1.4 · Hő, munka és az első főtétel">
  <p class="kicker">1.4, az első főtétel</p>
  <h2>Ugyanaz a meleg, két kapun át</h2>
  <p class="dropcap">A 19. század közepéig sokan külön láthatatlan folyadéknak („kalorikumnak”) hitték a hőt. James Joule híres keverőlapát-kísérlete tette világossá a valóságot: egy leereszkedő súly mechanikai munkája pontosan ugyanúgy felmelegíti a vizet, mint egy láng.</p>
  <div class="formula">$$\Delta U = Q + W$$</div>
  <figure class="fig">${joule}<figcaption>Balra Joule keverőlapátja: a mechanikai munka hőbevezetés nélkül is növeli a víz belső energiáját. Jobbra a könyv előjel-megállapodása.</figcaption></figure>
  <p>Ez a <i>termodinamika első főtétele</i>, az energiamegmaradás törvénye. Az $U$ belső energiát két csatornán változtathatod meg: <i>hővel</i> ($Q$, spontán átadás hőmérséklet-különbség miatt) vagy <i>munkával</i> ($W$, bármilyen más, makroszkopikus erővel történő energiaátadás).</p>
  <p>A könyvben minden befelé érkező energia pozitív: ha összenyomod a gázt, $W\gt0$; ha a gáz tágul, $W\lt0$. Sok gépészeti tankönyv fordítva választja ($W_{\text{ki}}=-W$), ott $\Delta U=Q-W_{\text{ki}}$ áll. A fizika ugyanaz, csak az előjelet kell következetesen tartani.</p>
  <p class="takeaway"><b>$4{,}18\;\text{kJ}$ munka = $1\;\text{kg}$ víz +$1\;\text{K}$</b>A hő és a munka ugyanannak az energiának a két átadási módja — a mértékegységük is közös (joule).</p>
  <span class="folio">14</span>
</section>

<section class="pg chap" data-name="1.4 · Miért nincs a testnek hőtartalma?">
  <p class="kicker">1.4, állapotfüggvény és útfüggvény</p>
  <h2>Miért nincs a testnek „hőtartalma”?</h2>
  <p class="dropcap">Képzeld el a pumpa $125\;\text{J}$ belső energiájú levegőjét (20 °C). Vigyük fel a hőmérsékletét 137,3 °C-ra ($410{,}4\;\text{K}$)! Mivel $U=\frac{5}{2}nRT$, a végállapot belső energiája biztosan $175\;\text{J}$, vagyis $\Delta U=+50\;\text{J}$ — bármilyen úton jutunk oda.</p>
  <figure class="fig">${fotetel}<figcaption>Három különböző út a 20 °C-os izotermáról a 137 °C-osra. Mindháromnál más a Q és a W, de az összegük pontosan +50 J.</figcaption></figure>
  <p>Nézd meg a három utat az ábrán:</p>
  <ol class="steps">
    <li><b>Rögzített dugattyú ($V$ állandó):</b> nincs elmozdulás ($W=0$), minden melegedés hőből jön ($Q=+50\;\text{J}$).</li>
    <li><b>Gyors összenyomás ($Q=0$):</b> hő nem lép be, a dugattyút $0{,}216\;\text{l}$-ig nyomva tisztán munkából nő az energia ($W=+50\;\text{J}$).</li>
    <li><b>Szabad dugattyú ($P$ állandó):</b> melegítés közben a gáz $0{,}70\;\text{l}$-re tágul, közben $20\;\text{J}$ munkát végez kifelé ($W=-20\;\text{J}$), ezért $Q=+70\;\text{J}$ hő kell.</li>
  </ol>
  <p class="takeaway"><b>$U$ a bankszámla, $Q$ és $W$ az utalások</b>A végállapotból lehetetlen megmondani, mennyi „hő” vagy „munka” van a gázban — csak az számít, mennyi belső energiája van.</p>
  <span class="folio">15</span>
</section>

<section class="pg chap" data-name="1.4 · Lépésenként megoldott feladatok">
  <p class="kicker">1.4, kidolgozott feladatok</p>
  <h2>Első főtétel: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Vízesés melegedése.</b> Egy $100\;\text{m}$ magas vízesés alján a lezuhanó víz mozgási energiája teljesen belső energiává alakul (hőveszteség nincs, $c_{\text{víz}}=4180\;\text{J/(kg}\cdot\text{K)}$, $g=9{,}81\;\text{m/s}^2$). Mennyivel melegebb a víz lent, mint fent?<br>
    <i>1. lépés:</i> $1\;\text{kg}$ víz helyzeti energiája $mgh=1\cdot9{,}81\cdot100=981\;\text{J}$. Ez alakul $\Delta U=981\;\text{J}$-ra.<br>
    <i>2. lépés:</i> A melegedés $\Delta T=\Delta U/(mc)=981/4180=\mathbf{0{,}235\;\text{K}}$.<br>
    <i>3. lépés (érzet):</i> A víz fajhője hatalmas! Ezért nehéz egy keverővel látványosan felmelegíteni a vizet — Joule-nak is tizedfokokat kellett mérnie.</li>
    <li><b>Zárt körfolyamat könyvelése.</b> Egy gáz három szakaszban tér vissza a kiindulási állapotba: $A\to B$-ben $Q=+120\;\text{J}$, $W=-40\;\text{J}$; $B\to C$-ben $Q=0$, $W=-30\;\text{J}$; $C\to A$-ban $W=+50\;\text{J}$. Mennyi $Q_{CA}$ és a nettó munka?<br>
    <i>1. lépés:</i> $\Delta U_{AB}=120-40=+80\;\text{J}$; $\Delta U_{BC}=0-30=-30\;\text{J}$.<br>
    <i>2. lépés:</i> Körfolyamatnál az össz-$\Delta U=0$, tehát $\Delta U_{CA}=-(80-30)=-50\;\text{J}$.<br>
    <i>3. lépés:</i> Ebből $Q_{CA}=\Delta U_{CA}-W_{CA}=-50-50=\mathbf{-100\;\text{J}}$. Összesen $Q_{\text{össz}}=+20\;\text{J}$, $W_{\text{össz}}=\mathbf{-20\;\text{J}}$ (a gáz $20\;\text{J}$ nettó munkát adott le).</li>
  </ol>
  <p class="takeaway"><b>Körfolyamatban $\Delta U=0$</b>Ha egy gép visszatér a kezdőállapotba, a nettó kinyert munka pontosan egyenlő a nettó felvett hővel.</p>
  <span class="folio">16</span>
</section>

<section class="pg chap" data-name="1.5 · Összenyomási munka: terület és korlátai">
  <p class="kicker">1.5, összenyomási munka</p>
  <h2>A $P$–$V$ görbe alatti terület — és mikor nem igaz</h2>
  <p class="dropcap">Ha egy $A$ felületű dugattyút lassan, apró $\Delta x$ úton benyomsz, hogy a gáz közben végig egyensúlyban maradjon (<i>kvázisztatikus</i> folyamat), a dugattyút nyomó erő $F=PA$, a gázon végzett elemi munka pedig:</p>
  <div class="formula">$$dW = F\,dx = P A\,dx = -P\,dV \quad\Longrightarrow\quad W = -\int_{V_1}^{V_2} P\,dV$$</div>
  <figure class="fig">${munkaTer}<figcaption>Balra lassú folyamatban a munka a görbe alatti terület. Jobbra szabad tágulásnál nincs ellennyomás, így W = 0.</figcaption></figure>
  <p>A mínuszjel azért kell, mert összenyomáskor a térfogat csökken ($dV\lt0$), a gázon végzett munka viszont pozitív ($dW\gt0$). Táguláskor fordítva: $dV\gt0$, így $W\lt0$ (a gáz végez munkát kifelé).</p>
  <p><b>Vigyázz a korlátra!</b> A $W=-\int P\,dV$ képlet csak akkor érvényes, ha a gáz nyomása egyenletes, és megegyezik a külső ellennyomással. Ha átszakítasz egy válaszfalat, és a gáz <i>vákuumba tágul</i> (szabad tágulás), semmit nem tol el maga előtt: $W=0$, hiába nőtt meg $V$!</p>
  <p class="takeaway"><b>Munka csak ellenállással szemben van</b>Lassú nyomásnál a terület megadja a munkát; hirtelen ütésnél vagy szabad tágulásnál a $P$ nincs is jól definiálva.</p>
  <span class="folio">17</span>
</section>

<section class="pg chap" data-name="1.5 · Lassú, izotermikus összenyomás">
  <p class="kicker">1.5, izotermikus folyamat</p>
  <h2>Lassú, izotermikus összenyomás</h2>
  <p class="dropcap">Nyomjuk össze a fél literes pumpát egészen lassan, hogy a levegő hőmérséklete végig 20 °C ($293{,}15\;\text{K}$) maradjon! Mennyi munkát végzünk, és mennyi hő távozik a fémfalon át?</p>
  <figure class="fig">${izoGorbe}<figcaption>Ötszörös izotermikus összenyomásnál a nyomás 1-ről 5 bar-ra emelkedik, a terület pontosan 80,5 J.</figcaption></figure>
  <p>Mivel $T$ állandó, az ideális gáz nyomása $P(V)=NkT/V$. Helyettesítsük be a munkaintegrálba, emeljük ki a konstans $NkT$-t, és integráljuk $1/V$-t (aminek primitív függvénye $\ln V$):</p>
  <div class="formula">$$W = -\int_{V_1}^{V_2}\frac{NkT}{V}\,dV = -NkT\ln\frac{V_2}{V_1} = P_1 V_1 \ln\frac{V_1}{V_2}$$</div>
  <p>A pumpa ötszörös sűrítésénél ($V_1/V_2=5$, $P_1V_1=50\;\text{J}$): a végnyomás $P_2=5{,}0\;\text{bar}$, a munka $W=50\cdot\ln 5=\mathbf{80{,}5\;\text{J}}$. Mivel $T$ nem változott, az ideális gáz belső energiája sem változott ($\Delta U=0$), ezért az első főtételből $Q=-W=\mathbf{-80{,}5\;\text{J}}$: pontosan ennyi hő szökött ki a falon át!</p>
  <p class="takeaway"><b>Izotermikus gáz = energia-átfolyás</b>Minden bevitt joule munka azonnal hőként távozik a környezetbe, hogy a hőmérséklet ne emelkedjen.</p>
  <span class="folio">18</span>
</section>

<section class="pg chap" data-name="1.5 · Gyors, adiabatikus összenyomás">
  <p class="kicker">1.5, adiabatikus levezetés</p>
  <h2>Gyors, adiabatikus összenyomás</h2>
  <p class="dropcap">Most nyomjuk le a pumpát villámgyorsan, hogy ne legyen idő hőleadásra ($Q=0$)! Ekkor az első főtétel $dU=dW$. Helyettesítsük be $dU=\frac{f}{2}Nk\,dT$-t és $dW=-P\,dV=-\frac{NkT}{V}\,dV$-t, majd osszuk el $NkT$-vel:</p>
  <div class="formula">$$\frac{f}{2}\frac{dT}{T}=-\frac{dV}{V} \;\Longrightarrow\; \frac{f}{2}\ln T+\ln V=\text{áll.} \;\Longrightarrow\; T\,V^{2/f}=\text{áll.}$$</div>
  <figure class="fig">${surites}<figcaption>A pumpa ötszörös összenyomása levegővel (γ = 7/5 = 1,4). Az adiabatikus görbe meredekebb, a munka 40%-kal nagyobb.</figcaption></figure>
  <p>Ha $T=PV/(Nk)$-t visszaírjuk, és bevezetjük a $\gamma\equiv\frac{f+2}{f}$ <i>adiabatikus kitevőt</i> (levegőre $f=5\implies\gamma=7/5=1{,}4$; egyatomos héliumra $f=3\implies\gamma=5/3\approx1{,}67$), megkapjuk a klasszikus törvényt:</p>
  <div class="formula">$$P V^\gamma = \text{áll.},\qquad T V^{\gamma-1} = \text{áll.}$$</div>
  <p>A pumpánál ($5\times$ sűrítés, $f=5$): $P_2=1\cdot5^{1{,}4}=\mathbf{9{,}52\;\text{bar}}$, $T_2=293{,}15\cdot5^{0{,}4}=558{,}1\;\text{K}$ (<b>285 °C</b>), a munka $W=\Delta U=\frac{5}{2}P_1V_1(5^{0{,}4}-1)=\mathbf{113\;\text{J}}$. Héliummal ugyanez <b>584 °C</b> és $144\;\text{J}$ lenne! Valódi pumpában a fémfal hűt, így a 285 °C felső becslés.</p>
  <p class="takeaway"><b>Ezért nehezebb gyorsan pumpálni</b>A bennragadó munka felmelegíti a gázt, a forró gáz erősebben nyom vissza, ezért többet kell rajta dolgoznod.</p>
  <span class="folio">19</span>
</section>

<section class="pg chap" data-name="1.5 · Lépésenként megoldott feladatok">
  <p class="kicker">1.5, kidolgozott feladatok</p>
  <h2>Összenyomási munka: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Pumpa négyszeres sűrítéssel.</b> A $0{,}50\;\text{l}$-es pumpa levegőjét ($1{,}0\;\text{bar}$, 20 °C, $P_1V_1=50\;\text{J}$, $\gamma=1{,}4$) $0{,}125\;\text{l}$-re nyomjuk össze lassan, illetve gyorsan. Mennyi a végnyomás, a hőmérséklet és a munka?<br>
    <i>1. lépés (lassan, izotermikus):</i> $P_2=1{,}0\cdot4=\mathbf{4{,}0\;\text{bar}}$, $T_2=20$ °C, $W=50\ln4=\mathbf{69{,}3\;\text{J}}$ (és $Q=-69{,}3\;\text{J}$).<br>
    <i>2. lépés (gyorsan, adiabatikus):</i> $P_2=1{,}0\cdot4^{1{,}4}=\mathbf{6{,}96\;\text{bar}}$, $T_2=293{,}15\cdot4^{0{,}4}=\mathbf{510{,}4\;\text{K}}$ (<b>237 °C</b>).<br>
    <i>3. lépés (adiabatikus munka):</i> $Q=0\implies W=\Delta U=\frac{5}{2}\cdot50\cdot(4^{0{,}4}-1)=\mathbf{92{,}6\;\text{J}}$.</li>
    <li><b>Dízelmotor gyújtógyertya nélkül.</b> Egy dízelhenger $1{,}0\;\text{bar}$, 20 °C-os levegőt ($\gamma=1{,}4$) adiabatikusan $18$-szorosára sűrít össze. Milyen forró és mekkora nyomású lesz a levegő a felső holtponton?<br>
    <i>1. lépés:</i> $T_2=T_1\cdot18^{\gamma-1}=293{,}15\cdot18^{0{,}4}=\mathbf{931\;\text{K}}$ (<b>658 °C</b>).<br>
    <i>2. lépés:</i> $P_2=P_1\cdot18^{\gamma}=1{,}0\cdot18^{1{,}4}=\mathbf{57{,}2\;\text{bar}}$.<br>
    <i>3. lépés (következmény):</i> A befecskendezett gázolaj 658 °C-on azonnal öngyullad — pontosan ez a kerékpárpumpa-hatás felnagyítva!</li>
  </ol>
  <p class="takeaway"><b>Adiabatikus munka gyorsan</b>Ideális gáznál nem is kell integrálni $PV^\gamma$-t: mivel $Q=0$, egyszerűen $W=\Delta U=\frac{f}{2}nR(T_2-T_1)$.</p>
  <span class="folio">20</span>
</section>

<section class="pg chap" data-name="1.6 · Hőkapacitás: állandó térfogat vs. nyomás">
  <p class="kicker">1.6, hőkapacitás</p>
  <h2>A tágulás ára: $C_V$ és $C_P$</h2>
  <p class="dropcap">A <i>hőkapacitás</i> ($C\equiv Q/\Delta T$) megmondja, hány joule hő kell egy test $1\;\text{K}$-es melegítéséhez. Mivel a hő az úttól függ, mindig meg kell adni, mi marad állandó: a térfogat ($C_V$) vagy a nyomás ($C_P$).</p>
  <figure class="fig">${entalpia}<figcaption>Levegőnél (f = 5) állandó nyomáson 40%-kal több hő kell ugyanakkora melegedéshez, mint rögzített dugattyúnál.</figcaption></figure>
  <p>Állandó térfogaton nincs tágulási munka ($W=0$), tehát $Q=\Delta U$, és ideális gázra:</p>
  <div class="formula">$$\begin{aligned}C_V &= \left(\frac{\partial U}{\partial T}\right)_V=\frac{f}{2}\,nR,\\ C_P &= \left(\frac{\partial U}{\partial T}\right)_P+P\left(\frac{\partial V}{\partial T}\right)_P=C_V+nR\end{aligned}$$</div>
  <p>Honnan jött az extra $+nR$? Állandó nyomáson melegítve a gáz kitágul: $P\Delta V=nR\Delta T$ munkát végez a légkör ellen, és ezt is a melegítő lángnak kell kifizetnie! Egy mól egyatomos gáznál $C_V=12{,}5$, $C_P=20{,}8\;\text{J/(mol}\cdot\text{K)}$; kétatomos levegőnél $20{,}8$ és $29{,}1$. A hányadosuk pontosan a már ismert adiabatikus kitevő: $C_P/C_V=(f+2)/f=\gamma$.</p>
  <p class="takeaway"><b>Szilárdaknál és folyadékoknál majdnem egyenlők</b>Mert alig tágulnak, így a $P\Delta V$ munka elenyésző. Gázoknál viszont $C_P$ akár $40\text{–}67\%$-kal nagyobb!</p>
  <span class="folio">21</span>
</section>

<section class="pg chap" data-name="1.6 · Entalpia: a nyitott légkör könyvelése">
  <p class="kicker">1.6, entalpia</p>
  <h2>Entalpia: a nyitott légkör könyvelése</h2>
  <p class="dropcap">A legtöbb kémiai reakció, a kazán és a konyhai lábas nyitott légkörben, állandó $P$ nyomáson zajlik. Hogy ne kelljen minden alkalommal külön számolni a légkör arrébb tolásának $P\Delta V$ munkáját, bevezetünk egy új állapotfüggvényt, az <i>entalpiát</i>:</p>
  <div class="formula">$$H \equiv U + P V \quad\Longrightarrow\quad \Delta H = \Delta U + P\Delta V = Q_P$$</div>
  <figure class="fig">${reakcio}<figcaption>Folyékony víz képződése hidrogénből és oxigénből (298 K, 1 bar): a légkör összenyomási munkája 3,7 kJ-lal toldja meg a felszabaduló hőt.</figcaption></figure>
  <p>Lépjünk végig a levezetésen! Állandó nyomáson $\Delta H=\Delta U+P\Delta V$. Ha csak tágulási munka történik ($W=-P\Delta V$), akkor $\Delta U=Q_P-P\Delta V$, tehát a két $P\Delta V$ tag kiejti egymást, és marad <b>$\Delta H=Q_P$</b> (ha más, pl. elektromos munka is van, akkor $\Delta H=Q_P+W_{\text{egyéb}}$).</p>
  <p>Nézd meg $1\;\text{mol}$ folyékony víz képződését ($H_2+\frac{1}{2}O_2\to H_2O$, $298\;\text{K}$): a reakcióban $1{,}5\;\text{mol}$ gáz tűnik el, így a légkör $P\Delta V=-\frac{3}{2}RT=-3{,}7\;\text{kJ}$ munkával „rásegít”. A felszabaduló hő $\Delta H=-286\;\text{kJ/mol}$, amiből $\Delta U=-282{,}3\;\text{kJ/mol}$ a kötések energiája.</p>
  <p class="takeaway"><b>Mit tábláznak a kémikusok?</b>Szinte mindig $\Delta H$-t, mert nyitott edényben ez egyezik meg a kaloriméterrel mért hővel.</p>
  <span class="folio">22</span>
</section>

<section class="pg chap" data-name="1.6 · Látens hő: amikor megáll a hőmérő">
  <p class="kicker">1.6, látens hő</p>
  <h2>Amikor megáll a hőmérő</h2>
  <p class="dropcap">Melegíts egy fazék jeget állandó lángon! Mínusz húszról hamar fölér nullára, aztán a hőmérő megáll. A láng megy tovább, mégis marad 0 °C, amíg az utolsó jégdarab el nem olvad. Száz fokon ugyanez ismétlődik.</p>
  <figure class="fig">${latens}<figcaption>Egy kilogramm víz melegítése légköri nyomáson (−20 °C-tól 100 °C gőzig). A két vízszintes szakasz a két fázisváltás.</figcaption></figure>
  <div class="formula">$$Q = m\,L,\qquad c_{\text{víz}} = 4{,}18\;\text{kJ/(kg}\cdot\text{K)}$$</div>
  <p>Fázisváltáskor a hő nem a molekulák sebességét növeli, hanem a közöttük lévő kötéseket bontja. Ezt a rejtett energiát <i>látens hőnek</i> hívják. Egy kilogramm víz adatai: a jég melegítése −20 → 0 °C ($42\;\text{kJ}$), olvadás ($334\;\text{kJ}$), víz melegítése 0 → 100 °C ($418\;\text{kJ}$), elforralás ($\mathbf{2257\;\text{kJ}}$ — $5{,}4$-szer több, mint a forrásig melegítés!).</p>
  <p>Mivel a forrás állandó nyomáson történik, $2257\;\text{kJ}$ a forrási entalpia ($\Delta H$). Ebből $P\Delta V\approx nRT=55{,}5\cdot8{,}314\cdot373{,}15\approx\mathbf{172\;\text{kJ}}$ ($7{,}6\%$) arra megy, hogy a gőz kiszorítsa a levegőt; a maradék $2085\;\text{kJ}$ a vízmolekulák szétválasztása.</p>
  <p class="takeaway"><b>A forrás a legdrágább lépés</b>Amíg forr a leves, fölösleges nagy lángon tartani: nem lesz 100 °C-nál melegebb, csak gyorsabban elforr.</p>
  <span class="folio">23</span>
</section>

<section class="pg chap" data-name="1.6 · Lépésenként megoldott feladatok">
  <p class="kicker">1.6, kidolgozott feladatok</p>
  <h2>Hőkapacitás, entalpia és látens hő: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Jégből gőz egy $2\;\text{kW}$-os vízforralóban.</b> Mennyi idő alatt olvad el, melegszik 100 °C-ra, majd forr el teljesen $0{,}50\;\text{kg}$ 0 °C-os jég (veszteség nélkül)?<br>
    <i>1. lépés (olvadás):</i> $Q_1=0{,}50\cdot334=167\;\text{kJ}\implies t_1=167/2=\mathbf{84\;\text{s}}$.<br>
    <i>2. lépés (melegítés):</i> $Q_2=0{,}50\cdot4{,}18\cdot100=209\;\text{kJ}\implies t_2=209/2=\mathbf{104\;\text{s}}$ (forrásig összesen $3{,}13\;\text{perc}$).<br>
    <i>3. lépés (elforralás):</i> $Q_3=0{,}50\cdot2257=1128{,}5\;\text{kJ}\implies t_3=1128{,}5/2=564\;\text{s}=\mathbf{9{,}4\;\text{perc}}$ — háromszor tovább tart, mint a jégtől a forrásig!</li>
    <li><b>Egy mól levegő $+100\;\text{K}$ melegítése ($f=5$).</b> Számítsd ki $\Delta U$-t, $Q$-t, $W$-t és $\Delta H$-t állandó térfogaton és állandó nyomáson is!<br>
    <i>1. lépés ($\Delta U$ mindkettőnél azonos):</i> $\Delta U=\frac{5}{2}R\Delta T=2{,}5\cdot8{,}314\cdot100=\mathbf{2{,}08\;\text{kJ}}$.<br>
    <i>2. lépés ($V$ állandó):</i> $W=0$, $Q_V=\Delta U=\mathbf{2{,}08\;\text{kJ}}$.<br>
    <i>3. lépés ($P$ állandó):</i> $Q_P=\Delta H=\frac{7}{2}R\Delta T=\mathbf{2{,}91\;\text{kJ}}$, a tágulási munka $W=-R\Delta T=\mathbf{-0{,}83\;\text{kJ}}$. Ellenőrzés: $2{,}91-0{,}83=2{,}08\;\text{kJ}=\Delta U$.</li>
  </ol>
  <p class="takeaway"><b>A munka egyenesen arányos $\Delta T$-vel</b>Állandó nyomáson ideális gáznál mindig pontosan $W=-nR\Delta T$.</p>
  <span class="folio">24</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Hővezetés és szigetelés">
  <p class="kicker">1.7, mérnöki kitérő</p>
  <h2>Hővezetés és szigetelés: Fourier törvénye</h2>
  <p class="dropcap">Az első főtétel nem árulja el, milyen <i>gyorsan</i> szökik el a hő — pedig a pumpánál is, a fűtésnél is ez dönt. A hőáram ($\dot Q$, wattban) a felülettel és a hőmérséklet-esés meredekségével arányos (<i>Fourier törvénye</i>):</p>
  <div class="formula">$$\dot Q=-\lambda A\frac{dT}{dx},\qquad R_{\text{th}}=\sum\frac{d_i}{\lambda_i},\qquad \dot Q=\frac{A\,\Delta T}{R_{\text{th}}}$$</div>
  <figure class="fig">${fal}<figcaption>10 m² fal, 20 °C bent és 0 °C kint (példaadatokkal). A hőmérséklet-esés 5/6-a a vékony szigetelésben történik.</figcaption></figure>
  <p>Miért adódnak össze a rétegek $d_i/\lambda_i$ hőellenállásai? Mert állandósult állapotban ugyanannyi $\dot Q$ hőáram halad át a téglán és a szigetelésen is: $\Delta T_1=\frac{\dot Q}{A}R_1$, $\Delta T_2=\frac{\dot Q}{A}R_2$, így a teljes $\Delta T=\frac{\dot Q}{A}(R_1+R_2)$.</p>
  <p>Példaadatokkal ($10\;\text{m}^2$, $\Delta T=20\;\text{K}$): $30\;\text{cm}$ tégla ($\lambda=0{,}60\;\text{W/(m}\cdot\text{K)}$) ellenállása $R_1=0{,}50\;\text{m}^2\text{K/W}$, a veszteség $400\;\text{W}$. Ha ráteszel $10\;\text{cm}$ szigetelést ($\lambda=0{,}04$), $R_2=2{,}50$, együtt $3{,}00$: a veszteség a hatodára ($\mathbf{66{,}7\;\text{W}}$) esik, a tégla külseje pedig $20-20\cdot(0{,}50/3{,}00)=$ <b>16,7 °C</b>-on marad! (Pontos méretezéshez a két felületi hőátadási ellenállást is hozzáadják.)</p>
  <p class="takeaway"><b>A réz 15 000× jobban vezet a levegőnél</b>Mért $\lambda$ értékek [W/(m·K)]: levegő $0{,}026$, fa $0{,}08$, víz $0{,}6$, üveg $0{,}8$, vas $80$, réz $400$. A jó szigetelő valójában csapdába ejtett levegő!</p>
  <span class="folio">25</span>
</section>

<section class="pg chap" data-name="1.7 · Szabad úthossz és a gáz hővezetése">
  <p class="kicker">1.7, kinetikus levezetés</p>
  <h2>Szabad úthossz és a meglepő gáz-hővezetés</h2>
  <p class="dropcap">Honnan jön a levegő $\lambda=0{,}026\;\text{W/(m}\cdot\text{K)}$ hővezetése? Becsüljük meg molekulák ütközéseiből! Egy $r$ sugarú molekula repülés közben minden másiknak nekimegy, amelynek a középpontja $2r$-en belülre esik — így $\sigma=\pi(2r)^2=4\pi r^2$ keresztmetszetű „ütközési hengert” söpör végig.</p>
  <figure class="fig">${uthossz}<figcaption>Balra az ütközési henger, amelyben átlagosan 1 molekula van. Jobbra a kinetikus elmélet egyik legnagyobb meglepetése.</figcaption></figure>
  <p>Akkor történik egy ütközés, amikor a henger $\sigma\ell$ térfogata eléri az egy molekulára jutó $V/N$ térfogatot. Ebből a <i>közepes szabad úthossz</i>: $\ell\approx\frac{V}{N\sigma}$. Szobalevegőben ($r\approx1{,}5\times10^{-10}\;\text{m}$, $V/N=4{,}05\times10^{-26}\;\text{m}^3$) $\ell\approx\mathbf{143\;\text{nm}}$ ($42$-szer nagyobb a molekulák távolságánál!), két ütközés között $\Delta t=\ell/\bar v\approx3\times10^{-10}\;\text{s}$ telik el.</p>
  <p>A hőszállítás közben a molekulák egy $\ell$ vastag rétegen át viszik az energiát $\bar v$ sebességgel; háromdimenziós átlagolással a gáz hővezetési tényezője:</p>
  <div class="formula">$$\ell \approx \frac{1}{4\pi r^2}\frac{V}{N},\qquad \lambda \approx \frac{1}{3}\,\frac{C_V}{V}\,\ell\,\bar v$$</div>
  <p>Behelyettesítve levegőre ($C_V/V=853\;\text{J/(m}^3\cdot\text{K)}$, $\bar v=471\;\text{m/s}$) $\lambda\approx0{,}019\;\text{W/(m}\cdot\text{K)}$ jön ki — nagyságrendre telitalálat a mért $0{,}026$-hoz! És nézd a csattanót: $C_V/V\propto N/V$, míg $\ell\propto V/N$, tehát a nyomás <b>kiesik</b>! A ritkább gáz ugyanolyan jól vezet hőt — egészen addig, amíg $\ell$ el nem éri az edény méretét (termosz vákuumfala).</p>
  <p class="takeaway"><b>A termosz csak nagy vákuumban működik</b>Ha csak a felére csökkented a légnyomást a két fal között, semmit nem nyersz — egészen addig kell szivattyúzni, míg $\ell$ nagyobb nem lesz a falak távolságánál.</p>
  <span class="folio">26</span>
</section>

<section class="pg chap" data-name="1.7 · Viszkozitás: impulzus szállítása">
  <p class="kicker">1.7, viszkozitás</p>
  <h2>Viszkozitás: amikor a gáz lendületet szállít</h2>
  <p class="dropcap">Húzz el egy sima lapot egy álló lap fölött! A köztes levegő vagy víz fékezi a mozgást: ez a belső súrlódás, vagyis a <i>viszkozitás</i> ($\eta$). Gázban pontosan ugyanazok a cikázó molekulák okozzák, mint a hővezetést — csak most nem energiát, hanem vízszintes lendületet ($m u_x$) visznek át a gyorsabb rétegből a lassabba.</p>
  <figure class="fig">${viszkoz}<figcaption>Balra a rétegek közötti impulzuscsere. Jobbra ellentétes viselkedés: a víz melegen hígul, a levegő viszkozitása nő.</figcaption></figure>
  <div class="formula">$$\frac{F_x}{A} = -\eta\,\frac{du_x}{dz},\qquad \eta \approx \frac{1}{3}\,\rho\,\ell\,\bar v$$</div>
  <p>A levezetés szó szerint az előző lap másolata, csak a $C_V/V$ fajlagos hőkapacitás helyére a $\rho=Nm/V$ tömegsűrűség lép. Szobalevegőre ($\rho=1{,}15\;\text{kg/m}^3$, $\ell=143\;\text{nm}$, $\bar v=471\;\text{m/s}$) $\eta\approx26\;\mu\text{Pa}\cdot\text{s}$ adódik (a mért érték $19\;\mu\text{Pa}\cdot\text{s}$).</p>
  <p>Itt is kiesik a nyomás ($\rho\ell=\text{áll.}$), a hőmérséklettel viszont $\eta\propto\bar v\propto\sqrt{T}$ <b>nő</b>: a forró gáz „ragadósabb”, mert gyorsabban cserél lendületet! Folyadékban (pl. méz, víz) épp fordítva: ott a molekulák egymáshoz tapadnak, és melegítéskor könnyebben kiszabadulnak, ezért a víz viszkozitása 0 → 100 °C között a hatodára csökken.</p>
  <p class="takeaway"><b>Ugyanaz a kinetikus minta</b>Energia szállítása: $\lambda\approx\frac{1}{3}(C_V/V)\ell\bar v$. Lendület szállítása: $\eta\approx\frac{1}{3}\rho\ell\bar v$. Mindkettő nyomásfüggetlen gázban!</p>
  <span class="folio">27</span>
</section>

<section class="pg chap" data-name="1.7 · Diffúzió és véletlen bolyongás">
  <p class="kicker">1.7, diffúzió</p>
  <h2>Diffúzió: miért csak $\sqrt{t}$ a távolság?</h2>
  <p class="dropcap">Nyiss ki egy parfümös üveget egy teljesen huzatmentes szobában! A részecskék a sűrűbb helyről a ritkább felé vándorolnak: ez <i>Fick törvénye</i> ($J_x=-D\,dn/dx$, ahol $J_x$ a részecskeáram, $n$ a sűrűség). Harmadszor is ugyanaz a kinetikus séma adja a $D$ <i>diffúziós együtthatót</i>:</p>
  <figure class="fig">${diffuzio}<figcaption>Ugyanaz a jelenség, mint a kötet főoldali porfelhője: négyszeres idő alatt a szétterjedés csak a kétszeresére nő.</figcaption></figure>
  <div class="formula">$$J_x = -D\,\frac{dn}{dx},\qquad D \approx \frac{1}{3}\,\ell\,\bar v,\qquad x_{\text{rms}} = \sqrt{2 D t}$$</div>
  <p>Honnan jön a négyzetgyökös skála? A részecske minden ütközés után véletlen irányba pattan ($\pm\ell$). Ha $N_{\text{lép}}=t/\Delta t$ független véletlen lépést tesz, az elmozdulások előjele nagyrészt kioltja egymást, a négyzetes közepük viszont összeadódik: $\overline{x^2}=N_{\text{lép}}\ell^2\propto t$, tehát $x_{\text{rms}}\propto\sqrt{t}$.</p>
  <p>Levegőben ($D\approx2\times10^{-5}\;\text{m}^2/\text{s}$; a mi becslésünk $\frac{1}{3}\ell\bar v=2{,}2\times10^{-5}$): $1\;\text{mm}$-hez $0{,}025\;\text{s}$, $1\;\text{cm}$-hez $2{,}5\;\text{s}$, de $1\;\text{m}$-hez már $25\,000\;\text{s}\approx\mathbf{6{,}9\;\text{óra}}$ kell! Ezért terjed a kávé illata a szobában légáramlással, míg a tüdő apró léghólyagjaiban (tizedmillimétereken) a diffúzió villámgyors.</p>
  <p class="takeaway"><b>A $D$ viszont függ a nyomástól!</b>Mivel $D\approx\frac{1}{3}\ell\bar v$ képletében nincs előtte $N/V$, ritkább gázban a diffúzió gyorsabb ($D\propto 1/P$).</p>
  <span class="folio">28</span>
</section>

<section class="pg chap" data-name="1.7 · Lépésenként megoldott feladatok">
  <p class="kicker">1.7, kidolgozott feladatok</p>
  <h2>Szállítási folyamatok: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Vastagabb szigetelés a téglafalon.</b> A 25. lap $10\;\text{m}^2$-es téglafalára ($R_1=0{,}50\;\text{m}^2\text{K/W}$, $\Delta T=20\;\text{K}$) $10\;\text{cm}$ helyett $15\;\text{cm}$ szigetelés kerül ($\lambda=0{,}04$ példaadat). Mennyi lesz a hőveszteség és a tégla külső hőmérséklete?<br>
    <i>1. lépés:</i> $R_2=0{,}15/0{,}04=3{,}75\;\text{m}^2\text{K/W}$, összellenállás $R_{\text{össz}}=0{,}50+3{,}75=4{,}25\;\text{m}^2\text{K/W}$.<br>
    <i>2. lépés:</i> Hőveszteség: $\dot Q=10\cdot20/4{,}25=\mathbf{47{,}1\;\text{W}}$ (a csupasz $400\;\text{W}$-ból $353\;\text{W}$ bent marad!).<br>
    <i>3. lépés:</i> A téglán eső hőmérséklet $20\cdot(0{,}50/4{,}25)=2{,}4\;\text{K}$, tehát a tégla külseje <b>17,6 °C</b>-os.</li>
    <li><b>Szabad úthossz vákuumban és diffúzió $10\;\text{cm}$-re.</b> Mekkora a levegő szabad úthossza $1\;\text{mbar}$ ($10^{-3}\;\text{bar}$) nyomáson 20 °C-on, és mennyi idő alatt diffundál át egy illatmolekula $10\;\text{cm}$-t normál levegőben ($D=2\times10^{-5}\;\text{m}^2/\text{s}$)?<br>
    <i>1. lépés:</i> Mivel $\ell\propto1/P$, az $1\;\text{bar}$-os $143\;\text{nm}$ ezerszeresére nő: $\ell=143\times10^{-6}\;\text{m}=\mathbf{0{,}14\;\text{mm}}$.<br>
    <i>2. lépés:</i> A $x_{\text{rms}}=\sqrt{2Dt}$ képletből $t=x^2/(2D)=0{,}10^2/(2\cdot2\times10^{-5})=\mathbf{250\;\text{s}}$ ($\mathbf{4{,}2\;\text{perc}}$).</li>
  </ol>
  <p class="takeaway"><b>Tízszer nagyobb táv = százszor több idő</b>$1\;\text{cm}$-hez $2{,}5\;\text{s}$ kellett, $10\;\text{cm}$-hez $250\;\text{s}$, $1\;\text{m}$-hez $25\,000\;\text{s}$.</p>
  <span class="folio">29</span>
</section>

<section class="pg chap" data-name="1. fejezet · Összekötő feladat">
  <p class="kicker">1. fejezet, összekötő feladat</p>
  <h2>A fejezet eszközei egyetlen feladatban</h2>
  <p class="dropcap">Térjünk vissza a nyitólap befogott kerékpárpumpájához ($V_1=0{,}50\;\text{l}$, $P_1=1{,}0\;\text{bar}$, 20 °C, $f=5$), és zárjunk be vele egy teljes háromlépéses körfolyamatot! Kövessük végig $\Delta U$-t, $Q$-t és $W$-t minden szakaszon!</p>
  <figure class="fig">${ciklus}<figcaption>A háromlépéses pumpaciklus bezárt területe +32,5 J: ennyivel több munkát tettünk bele, mint amennyit visszakaptunk.</figcaption></figure>
  <ol class="steps">
    <li><b>1. Gyors adiabatikus $5\times$ összenyomás ($0{,}5\to0{,}1\;\text{l}$):</b> $Q_1=0$. A 19. lap szerint $P_2=9{,}52\;\text{bar}$, $T_2=285$ °C, és $W_1=\Delta U_1=\mathbf{+113{,}0\;\text{J}}$.</li>
    <li><b>2. Rögzített dugattyúval lehűlés (285 → 20 °C):</b> $V$ állandó, így $W_2=0$. A gáz visszahűl a kiindulási hőmérsékletre: $P_3=5{,}0\;\text{bar}$, $\Delta U_2=-113{,}0\;\text{J}\implies Q_2=\mathbf{-113{,}0\;\text{J}}$ hő távozik a falon át.</li>
    <li><b>3. Lassú izotermikus visszaengedés ($0{,}1\to0{,}5\;\text{l}$, 20 °C):</b> $\Delta U_3=0$. A 18. lap integráljának ellentettje: a gáz munkát végez rajtunk, $W_3=\mathbf{-80{,}5\;\text{J}}$, miközben $Q_3=\mathbf{+80{,}5\;\text{J}}$ hőt vesz fel a szobából.</li>
  </ol>
  <p><b>Mérleg:</b> a levegő pontosan visszatért a kiindulási állapotba ($\Delta U_{\text{össz}}=0$), mégis $W_{\text{nettó}}=113{,}0-80{,}5=\mathbf{+32{,}5\;\text{J}}$ munkánk eltűnt, és $Q_{\text{nettó}}=-32{,}5\;\text{J}$ hőként a szobába távozott! Fordítva (hőből munkát nyerni) miért nem megy ilyen könnyen? Erről szól a 2. fejezet!</p>
  <span class="folio">30</span>
</section>

<section class="pg chap" data-name="1. fejezet · Négy alapfolyamat táblázata">
  <p class="kicker">1. fejezet, áttekintés</p>
  <h2>Négy alapfolyamat egyetlen táblázatban</h2>
  <p class="dropcap">Bármilyen ideális gázos feladatnál az első és legfontosabb lépés, hogy azonosítsd, melyik mennyiség marad állandó. Utána az első főtétel ($\Delta U=Q+W$) és az állapotegyenlet ($PV=nRT$) minden mást azonnal megad.</p>
  <table class="mtab">
    <thead><tr><th>Folyamat</th><th>Állandó</th><th>Munka $W$ és hő $Q$</th></tr></thead>
    <tbody>
      <tr><td><b>Izochor</b></td><td>$V=\text{áll.}$</td><td>$W=0,\quad Q=\Delta U=C_V\Delta T$</td></tr>
      <tr><td><b>Izobár</b></td><td>$P=\text{áll.}$</td><td>$W=-P\Delta V,\quad Q=\Delta H=C_P\Delta T$</td></tr>
      <tr><td><b>Izotermikus</b></td><td>$T=\text{áll.}$</td><td>$\Delta U=0,\quad W=-Q=P_1V_1\ln(V_1/V_2)$</td></tr>
      <tr><td><b>Adiabatikus</b></td><td>$Q=0$</td><td>$PV^\gamma=\text{áll.},\quad W=\Delta U=C_V\Delta T$</td></tr>
    </tbody>
  </table>
  <p><b>Három szállítási törvény ugyanazzal a szerkezettel:</b></p>
  <table class="mtab">
    <thead><tr><th>Jelenség</th><th>Mit szállít?</th><th>Kinetikus becslés (gáz)</th></tr></thead>
    <tbody>
      <tr><td><b>Hővezetés</b></td><td>energiát</td><td>$\lambda\approx\frac{1}{3}(C_V/V)\ell\bar v$</td></tr>
      <tr><td><b>Viszkozitás</b></td><td>lendületet</td><td>$\eta\approx\frac{1}{3}\rho\ell\bar v$</td></tr>
      <tr><td><b>Diffúzió</b></td><td>részecskéket</td><td>$D\approx\frac{1}{3}\ell\bar v,\quad x_{\text{rms}}=\sqrt{2Dt}$</td></tr>
    </tbody>
  </table>
  <p class="takeaway"><b>A recept minden feladathoz</b>1. Írd fel, mi állandó. 2. Számold ki $\Delta U=\frac{f}{2}nR\Delta T$-t. 3. A fenti sorból add meg $W$-t és $Q$-t!</p>
  <span class="folio">31</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 1. fejezet">
  <p class="kicker">1. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Hőmérséklet és tágulás.</b> Egyensúlyban egyenlő; képletekben kelvin. Izotrop testnél $\beta=3\alpha$.</li>
    <li><b>Ideális gáz.</b> $PV=NkT=nRT$. A nyomás a falütközések átlagos ereje: $\overline{K}_{\text{hal}}=\frac{3}{2}kT$.</li>
    <li><b>Ekvipartíció.</b> Minden aktív, négyzetes szabadsági fokra $\frac{1}{2}kT$ jut ($U=\frac{f}{2}NkT$); alacsony $T$-n a kvantumlépcsők miatt befagynak.</li>
    <li><b>Első főtétel.</b> $\Delta U=Q+W$. $U$ állapotfüggvény, $Q$ és $W$ az úttól függ.</li>
    <li><b>Izotermikus és adiabatikus.</b> Lassan $PV=\text{áll.}$, gyorsan $PV^\gamma=\text{áll.}$ és a gáz felmelegszik.</li>
    <li><b>Entalpia és látens hő.</b> Állandó nyomáson $Q_P=\Delta H$, $C_P=C_V+nR$. Fázisváltáskor a hő kötéseket bont.</li>
    <li><b>Szállítás.</b> Réteges falnál $R_{\text{th}}=\sum d_i/\lambda_i$; gázban $\lambda$ és $\eta$ nyomásfüggetlen, diffúziónál $x_{\text{rms}}=\sqrt{2Dt}$.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Ha befogott pumpából hirtelen kiengeded a sűrített levegőt, miért hűl le a szelep?</li>
      <li>Miért nagyobb a szén-dioxid moláris hőkapacitása, mint az argoné?</li>
      <li>Ha megduplázod egy fal szigetelésének vastagságát, pontosan a felére esik-e a hőveszteség?</li>
      <li>Miért kell a termosz falai közül majdnem minden levegőt kiszivattyúzni, ha már fél légnyomáson fele annyi molekula van benne?</li>
    </ol>
  </div>
  <span class="folio">32</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (1. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a dugattyús hengerben levegő vagy egyatomos gáz molekulái pattognak, a színük a hőmérsékletet mutatja. Jobbra a $P$–$V$ diagramon kirajzolódik az út és alatta a munka területe.</p>
  <ol class="steps">
    <li><b>Lassan, majd gyorsan.</b> Válaszd az <i>Izotermikus</i>, aztán az <i>Adiabatikus</i> gombot, és húzd balra a térfogat csúszkát $0{,}1\;\text{l}$-ig. Nézd meg, mennyivel meredekebb a vörös görbe, és mennyi plusz munka kell ($80{,}5$ vs. $113\;\text{J}$).</li>
    <li><b>Több zseb, kisebb forróság.</b> Adiabatikus módban válts $f=5$-ről $f=3$-ra. A molekulák már nem forognak, ezért ugyanakkorára nyomva jóval magasabbra ugrik a hőmérséklet (285 → 584 °C).</li>
    <li><b>$C_V$ és $C_P$.</b> <i>Állandó térfogat</i>, majd <i>Állandó nyomás</i> módban emeld a hőmérsékletet ugyanannyival. A kijelzőn látszik, hogy állandó nyomáson negyven százalékkal több hő kell, mert a gáz közben tágul.</li>
    <li><b>Körfolyamat.</b> Indítsd el a <i>Körfolyamat</i> gombot: a gáz visszaér az elejére ($\Delta U=0$), mégis marad nettó munka és hő a bezárt területből — akárcsak a 30. lap pumpaciklusában.</li>
  </ol>
  <p class="takeaway"><b>Az előjel a kijelzőn</b>$W\gt0$, amikor te nyomod össze a gázt; $W\lt0$, amikor a gáz tágul. Minden pillanatban ellenőrizhető: $\Delta U=Q+W$.</p>
  <span class="folio">33</span>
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
  <span class="folio">34</span>
</section>
`,1);
}
