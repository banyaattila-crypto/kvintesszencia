'use strict';
/* V. kötet (Strogatz), 2. fejezet: Áramlások az egyenesen (mély, tanító változat, 26 lap: 27–52. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js); független számítások: teszt/szamok/fejezet-02.py. */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix,nyil}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
/* sebességgörbe a tengelyre rajzolt áramlással; fx: [[hely,típus],…], ny: nyilak helye */
const folyam=({f,a,b,x,w,y0,m,fx,ny=[],szin=A,n=120})=>{const X=v=>x+w*(v-a)/(b-a),p=sor(a,b,n,v=>[v,f(v)]);return{X,s:`<path class="fax faxa" d="M${x-6} ${y0}H${x+w+8}"/>${vonal(ut(p,q=>X(q[0]),q=>y0-m*q[1]),szin,2)}${ny.map(v=>nyil(X(v).toFixed(1),y0,Math.sign(f(v)))).join('')}${fx.map(q=>fix(X(q[0]).toFixed(1),y0,q[1])).join('')}`}};
/* megoldások az idő függvényében, a dobozon kívüli rész levágva */
const idok=({f,kezd,T,x,w,Y,ylo,yhi,szin=()=>A})=>kezd.map((k,i)=>{const p=megold(s=>[f(s[0])],[k],T/600,600,5),q=[];for(let j=0;j<p.length;j++){const y=Y(p[j][0]);if(!(y>=ylo&&y<=yhi))break;q.push([x+w*j/(p.length-1),y])}return q.length>1?vonal(ut(q,v=>v[0],v=>v[1]),szin(k,i),1.8):''}).join('');

/* 27. lap: mozgójárda */
const jarda=(()=>{const f=x=>-1.15*(x+2)*(x-.2)*(x-2.3)*.16,g=folyam({f,a:-2.72,b:2.72,x:34,w:408,y0:76,m:30,fx:[[-2,'be'],[.2,'ki'],[2.3,'be']],ny:[-2.45,-1.3,-.6,.9,1.6,2.55]});
 return svg('Sebességgörbe a járda fölött: ahol pozitív, jobbra visz, ahol negatív, balra, ahol nulla, ott állunk',`${doboz(14,452,8,134)}${g.s}${fl(120,30,'a járda sebessége')}${fl(458,66,'hely','end')}${ft(g.X(-2)+4,64,'itt gyűlnek össze')}${ft(g.X(.2)+6,92,'innen szétfutnak')}${ft(g.X(2.3)-8,108,'itt gyűlnek össze','end')}`)})();

/* 28. lap: tartály */
const tart=h=>.3-.2*Math.sqrt(Math.max(0,h));
const tartaly=(()=>{const g=folyam({f:tart,a:0,b:4,x:34,w:182,y0:96,m:175,fx:[[2.25,'be']],ny:[1,3.2]}),Y=h=>132-h*25;
 return svg('Balra a vízszint változási sebessége a szint függvényében, jobbra a vízszint az idő múlásával három indításból',`${doboz(14,219)}${doboz(247,219)}${cim(26,'SEBESSÉG A SZINT SZERINT')}${cim(259,'SZINT AZ IDŐBEN')}${g.s}${fl(62,48,'0,3 − 0,2√h')}${fl(g.X(2.25),116,'2,25 m','middle')}${fl(226,90,'h','end')}
 <path class="fax faxa" d="M266 132H460"/><path class="fax faxa" d="M266 138V34"/>${vonal(`M266 ${Y(2.25)}H456`,V,1.2,'stroke-dasharray:4 3')}${idok({f:tart,kezd:[0,1.2,3.7],T:75,x:266,w:186,Y,ylo:30,yhi:134})}${fl(272,42,'h')}${ft(456,Y(2.25)-6,'2,25 m','end')}${[15,30,45,60].map(t=>ft(266+186*t/75,140,t,'middle')).join('')}${ft(462,128,'perc','end')}`)})();

/* 29. lap: háromféle fixpont */
const negyfele=(()=>{const L=[[x=>-x,'be','VONZÓ'],[x=>x,'ki','TASZÍTÓ'],[x=>x*x,'fel','FÉLIG STABIL']];
 return svg('Három fixpont: vonzó, taszító és félig stabil',L.map(([f,t,c],i)=>{const x=14+155*i,g=folyam({f,a:-1,b:1,x:x+14,w:112,y0:88,m:42,fx:[[0,t]],ny:[-.6,.6]});return doboz(x,142)+cim(x+8,c)+g.s}).join(''))})();

/* 30. lap: grafikus metszésmódszer: e^-x = x és sin x */
const metszes=(()=>{
 const X1=v=>42+v*112,Y1=u=>126-u*68;
 const g1=sor(-.2,1.55,80,v=>[v,Math.exp(-v)]),g2=sor(-.2,1.4,40,v=>[v,v]);
 const xs=0.56714;
 const gs=folyam({f:Math.sin,a:-1.25*PI,b:1.25*PI,x:262,w:188,y0:84,m:36,fx:[[-PI,'be'],[0,'ki'],[PI,'be']],ny:[-1.8,1.8]});
 return svg('Balra az e⁻ˣ és az x görbe egyetlen metszéspontja 0,567-nél, jobbra a sin x váltakozó stabil és instabil fixpontjai',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'KÉT GÖRBE METSZÉSE')}${cim(259,'ẋ = sin x')}`+
  `<path class="fax faxa" d="M26 126H224"/><path class="fax faxa" d="M42 136V34"/>`+
  `${vonal(ut(g1,q=>X1(q[0]),q=>Y1(q[1])),A,2)}${vonal(ut(g2,q=>X1(q[0]),q=>Y1(q[1])),K,1.6)}`+
  `<path d="M${X1(xs).toFixed(1)} ${Y1(xs).toFixed(1)}V126" style="stroke:#8c1d1d;stroke-width:1.1;stroke-dasharray:3 2"/>`+
  `${fix(X1(xs).toFixed(1),126,'be',3.8)}${nyil(X1(.22).toFixed(1),126,1,4)}${nyil(X1(1.1).toFixed(1),126,-1,4)}`+
  `${fl(X1(.08),Y1(1.18),'e⁻ˣ')}${fl(X1(1.12),Y1(1.22),'x')}${ft(X1(xs),139,'0,567','middle')}`+
  `${gs.s}${ft(gs.X(-PI),102,'−π','middle')}${ft(gs.X(0),102,'0','middle')}${ft(gs.X(PI),102,'π','middle')}${fl(456,78,'x','end')}`)})();

/* 32. lap: növekedés a határig */
const pont=(()=>{const f=n=>2*n*(1-n),g=folyam({f,a:0,b:1.13,x:34,w:182,y0:104,m:118,fx:[[0,'ki'],[1,'be']],ny:[.3,.7,1.08]}),Y=n=>132-n*68;
 return svg('Balra a szaporulat a létszám szerint, jobbra a létszám az idő múlásával',`${doboz(14,219)}${doboz(247,219)}${cim(26,'SZAPORULAT')}${cim(259,'LÉTSZÁM AZ IDŐBEN')}${vonal(`M${g.X(.5)} 104V45`,K,1,'stroke-dasharray:2 3')}${g.s}${fl(g.X(.5),40,'évi 125','middle')}${ft(g.X(.5),118,'500','middle')}${ft(g.X(1)-6,118,'1000','end')}${fl(226,97,'N','end')}
 <path class="fax faxa" d="M266 132H460"/><path class="fax faxa" d="M266 138V34"/>${vonal('M266 64H456',V,1.2,'stroke-dasharray:4 3')}${idok({f:n=>.5*n*(1-n),kezd:[.05,.6,1.35],T:16,x:266,w:186,Y,ylo:30,yhi:134})}${fl(272,42,'N')}${ft(458,60,'K = 1000','end')}${[4,8,12].map(t=>ft(266+186*t/16,140,t,'middle')).join('')}${ft(462,128,'év','end')}`)})();

/* 34. lap: küszöb */
const kf=x=>x*(1-x)*(x-.3);
const kuszob=(()=>{const g=folyam({f:kf,a:0,b:1.06,x:34,w:182,y0:92,m:520,fx:[[0,'be'],[.3,'ki'],[1,'be']],ny:[.15,.65]}),Y=n=>132-n*76;
 return svg('Balra a küszöbös modell sebességgörbéje, jobbra a megoldások: a küszöb alatt kihalás, fölötte telített tó',`${doboz(14,219)}${doboz(247,219)}${cim(26,'HÁROM FIXPONT')}${cim(259,'KÉT SORS')}${g.s}${fl(g.X(0)+2,114,'0','middle')}${fl(g.X(.3),114,'0,3','middle')}${fl(g.X(1)-8,110,'1','end')}
 <path class="fax faxa" d="M266 132H460"/><path class="fax faxa" d="M266 138V34"/>${vonal(`M266 ${Y(.3)}H456`,V,1.2,'stroke-dasharray:4 3')}${idok({f:kf,kezd:[.1,.2,.28,.32,.4,.6,1.2],T:40,x:266,w:186,Y,ylo:30,yhi:134,szin:k=>k<.3?K:A})}${ft(458,Y(.3)-5,'küszöb','end')}${fl(272,42,'x')}`)})();

/* 36. lap: érintőegyenes (lineáris közelítés) és exponenciális időállandó */
const tangens=(()=>{
 const g=folyam({f:tart,a:.6,b:4.2,x:28,w:190,y0:88,m:260,fx:[[2.25,'be']],ny:[1.3,3.3]});
 /* érintő 2.25-nél: meredekség -1/15 */
 const x1=1.1,x2=3.6,y1=88-260*(-(x1-2.25)/15),y2=88-260*(-(x2-2.25)/15);
 const X2=t=>266+t*44,Y2=v=>130-v*84;
 const ex=sor(0,4.1,80,t=>[t,Math.exp(-t)]);
 return svg('Balra a tartály sebességgörbéje és az érintőegyenese a fixpontnál, jobbra az exponenciális lecsengés az időállandóval',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'ÉRINTŐ A FIXPONTNÁL')}${cim(259,'IDŐÁLLANDÓ τ')}`+
  `${g.s}<path d="M${g.X(x1).toFixed(1)} ${y1.toFixed(1)}L${g.X(x2).toFixed(1)} ${y2.toFixed(1)}" style="fill:none;stroke:#8c1d1d;stroke-width:1.6;stroke-dasharray:5 3"/>`+
  `${ft(g.X(2.25),108,'h* = 2,25','middle')}${ft(g.X(3.35),122,'érintő','middle')}`+
  `<path class="fax faxa" d="M258 130H456"/><path class="fax faxa" d="M266 136V34"/>`+
  `${vonal(ut(ex,q=>X2(q[0]),q=>Y2(q[1])),V,2)}`+
  `<path d="M${X2(1)} 130V${Y2(Math.exp(-1)).toFixed(1)}H266M${X2(3)} 130V${Y2(Math.exp(-3)).toFixed(1)}" style="fill:none;stroke:#5f492a;stroke-width:1;stroke-dasharray:2 3"/>`+
  `<circle cx="${X2(1)}" cy="${Y2(Math.exp(-1)).toFixed(1)}" r="3.2" fill="#8c1d1d"/><circle cx="${X2(3)}" cy="${Y2(Math.exp(-3)).toFixed(1)}" r="3.2" fill="#a87420"/>`+
  `${ft(X2(1),140,'τ','middle')}${ft(X2(3),140,'3τ','middle')}${ft(X2(1)+6,Y2(Math.exp(-1))-4,'37%')}${ft(X2(3)+4,Y2(Math.exp(-3))-8,'5%')}${fl(272,42,'η')}`)})();

/* 37. lap: gyors és lassú megnyugvás */
const lassu=(()=>{const Y=v=>132-v*96,e=sor(0,10,100,t=>[t,Math.exp(-t)]),k=sor(0,10,100,t=>[t,1/Math.sqrt(1+2*t)]),X=q=>52+q[0]*38,y=q=>Y(q[1]);
 return svg('Az exponenciális lecsengés gyorsan nullához ér, a köbös egyenleté tíz időegység után is 0,22',`${doboz(14,452,8,134)}<path class="fax faxa" d="M52 132H456"/><path class="fax faxa" d="M52 138V20"/>${vonal(ut(e,X,y),V,2)}${vonal(ut(k,X,y),A,2)}${fl(64,124,'ẋ = −x')}${fl(170,72,'ẋ = −x³')}${fl(424,Y(.218)-8,'0,22','end')}${[1,5,10].map(t=>ft(52+38*t,141,t,'middle')).join('')}${ft(458,126,'idő','end')}${fl(58,26,'eltérés')}`)})();

/* 39. lap: kiürülő tartály és robbanás */
const egyert=(()=>{const X=t=>30+t*11.4,Y=h=>132-h*78,X2=t=>266+t*150;
 const ur=t0=>sor(0,16,160,t=>[t,t<t0?(.1*(t0-t))**2:0]);
 return svg('Balra három tartály, amely más-más időben ürült ki, jobbra egy megoldás, amely véges idő alatt végtelenné válik',`${doboz(14,219)}${doboz(247,219)}${cim(26,'MELYIK VOLT TELE?')}${cim(259,'VÉGTELEN, VÉGES IDŐ ALATT')}<path class="fax faxa" d="M24 132H226"/><path class="fax faxa" d="M30 138V34"/>${[6,8.5,11].map((t,i)=>vonal(ut(ur(t),q=>X(q[0]),q=>Y(q[1])),[A,K,V][i],1.8)).join('')}${fl(36,42,'h')}${fl(216,122,'üres','end')}
 <path class="fax faxa" d="M260 132H460"/><path class="fax faxa" d="M266 138V34"/>${vonal('M416 34V138',K,1.1,'stroke-dasharray:3 3')}${vonal(ut(sor(0,.905,120,t=>[t,1/(1-t)]),q=>X2(q[0]),q=>132-q[1]*9),V,2)}${fl(272,42,'x')}${fl(422,126,'t = 1')}`)})();

/* 40. lap: miért lehetetlen a rezgés 1D-ben */
const nincsRezg=(()=>{
 const s1=sor(0,2*PI,80,t=>[36+t*28,84-34*Math.sin(t)]);
 const X2=t=>268+t*36,Y2=v=>84-v*36;
 return svg('Balra a tiltott rezgés: ugyanazon az x₀ szinten két különböző előjelű meredekség kellene; jobbra az egyetlen megengedett monoton haladás két fixpont között',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'ELLENTMONDÁS: REZGÉS')}${cim(259,'MONOTON PÁLYÁK')}`+
  `<path class="fax faxa" d="M26 128H222"/><path class="fax faxa" d="M36 136V34"/>`+
  `<path d="M36 68H220" style="stroke:#5f492a;stroke-width:1.1;stroke-dasharray:3 3"/>`+
  `${vonal(ut(s1,q=>q[0],q=>q[1]),V,1.8)}`+
  `<circle cx="${(36+Math.asin(.47)*28).toFixed(1)}" cy="68" r="3.4" fill="#8c1d1d"/>`+
  `<circle cx="${(36+(PI-Math.asin(.47))*28).toFixed(1)}" cy="68" r="3.4" fill="#8c1d1d"/>`+
  `${ft(32,65,'x₀','end')}${ft(42,50,'ẋ > 0')}${ft(124,50,'ẋ < 0')}${ft(218,123,'t','end')}`+
  /* jobb */
  `<path class="fax faxa" d="M260 128H456"/><path class="fax faxa" d="M268 136V34"/>`+
  `<path d="M268 ${Y2(1)}H452M268 ${Y2(-1)}H452" style="stroke:#8c1d1d;stroke-width:1.2;stroke-dasharray:4 3"/>`+
  `${vonal(ut(sor(0,5,60,t=>[X2(t),Y2(Math.tanh(t-.6))]),q=>q[0],q=>q[1]),A,2)}`+
  `${vonal(ut(sor(0,5,60,t=>[X2(t),Y2(Math.tanh(t-2))]),q=>q[0],q=>q[1]),A,1.6)}`+
  `${ft(452,Y2(1)-5,'stabil','end')}${ft(452,Y2(-1)-5,'instabil','end')}${ft(454,123,'t','end')}`)})();

/* 42. lap: potenciál */
const VP=x=>x**4/4-1.3*x**3/3+.15*x*x;
const taj=(()=>{const X=x=>70+x*290,Y=v=>58-v*1900,p=sor(-.1,1.2,140,x=>[x,VP(x)]).filter(q=>Y(q[1])>16),go=(x,c)=>`<circle cx="${X(x).toFixed(1)}" cy="${(Y(VP(x))-7).toFixed(1)}" r="6.5" style="fill:${c};stroke:#3a2c1c;stroke-width:1.1"/>`;
 return svg('A halastó potenciálja: sekély völgy a kihalásnál, gát a küszöbnél, mély völgy a telített tónál',`${doboz(14,452,8,136)}<path d="${ut(p,q=>X(q[0]),q=>Y(q[1]))}L${X(p.at(-1)[0])} 144H${X(p[0][0])}Z" class="fimg" style="opacity:.32;stroke:none"/>${vonal(ut(p,q=>X(q[0]),q=>Y(q[1])),'stroke:#856022',2.2)}${go(0,'#8c1d1d')}${go(1,'#8c1d1d')}${go(.3,'#fbf7ec')}${fl(X(0),84,'kihalás','middle')}${fl(X(.3),30,'küszöb','middle')}${fl(X(1),138,'telített tó','middle')}${nyil(X(.52),Y(VP(.52))-12,1)}${nyil(X(.17),Y(VP(.17))-12,-1)}`)})();

/* 43. lap: ajtócsukó */
const ajto=(()=>{const megy=m=>megold(s=>[s[1],(-s[1]-s[0])/m],[1,0],.01,1400,10),Y=v=>78-v*52;
 const g=(m,sz,w)=>{const p=megy(m);return vonal('M'+p.map((s,i)=>`${(52+400*i/(p.length-1)).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),sz,w)};
 return svg('Két ajtó: az erősen csillapított túllendülés nélkül záródik, a nehéz többször átlendül',`${doboz(14,452,8,134)}<path class="fax faxa" d="M52 78H458"/><path class="fax faxa" d="M52 138V16"/>${g(2,K,1.5)}${g(.05,V,2.3)}${fl(60,98,'jó ajtócsukó')}${fl(196,114,'nehéz ajtó, gyenge fék')}${ft(458,92,'idő','end')}${fl(58,24,'nyitva')}${fl(46,82,'0','end')}`)})();

/* 45. lap: Euler-lépések */
const euler=(()=>{const P=(dt,n)=>{let x=1,o=[[0,1]];for(let i=1;i<=n;i++){x-=dt*x;o.push([i*dt,x])}return o};
 const panel=(x0,c,dt,n,T,Y)=>{const X=q=>x0+18+184*q[0]/T,p=P(dt,n);return`${doboz(x0,219)}${cim(x0+12,c)}<path class="fax faxa" d="M${x0+12} ${Y(0)}H${x0+212}"/>${vonal(ut(sor(0,T,80,t=>[t,Math.exp(-t)]),X,q=>Y(q[1])),A,3,'opacity:.75')}${vonal(ut(p,X,q=>Y(q[1])),V,1.4)}${p.map(q=>`<circle class="fdot" cx="${X(q).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="2.8"/>`).join('')}`};
 return svg('Euler-lépések az ẋ = −x egyenletre: fél időegységgel jó, két és fél időegységgel egyre nagyobbat ugrik',panel(14,'LÉPÉS: 0,5',.5,10,5,v=>126-v*86)+panel(247,'LÉPÉS: 2,5',2.5,5,12.5,v=>90-v*5.6))})();

/* 46. lap: egyetlen lépés összehasonlítása (Euler vs RK4) x'=x(1-x), x0=0,5, dt=1 */
const rk4abra=(()=>{
 const X=t=>76+t*300,Y=v=>130-(v-.45)*310;
 const ex=sor(0,1.08,60,t=>[t,1/(1+Math.exp(-t))]);
 return svg('Egyetlen egységnyi lépés az ẋ = x(1 − x) egyenleten x₀ = 0,5-ről: az Euler-lépés felülmegy (0,75), az RK4 szinte a pontos 0,7311 értékre érkezik',
  `${doboz(14,452,8,134)}<path class="fax faxa" d="M60 130H444"/><path class="fax faxa" d="M76 136V18"/>`+
  `${vonal(ut(ex,q=>X(q[0]),q=>Y(q[1])),A,2.6)}`+
  `<path d="M${X(0)} ${Y(.5).toFixed(1)}L${X(1)} ${Y(.75).toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:5 3"/>`+
  `<path d="M${X(0)} ${Y(.5).toFixed(1)}L${X(1)} ${Y(.73091).toFixed(1)}" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `<circle cx="${X(0)}" cy="${Y(.5).toFixed(1)}" r="3.4" fill="#3a2c1c"/>`+
  `<circle cx="${X(1)}" cy="${Y(.75).toFixed(1)}" r="3.4" fill="#3a2c1c"/>`+
  `<circle cx="${X(1)}" cy="${Y(.73091).toFixed(1)}" r="3.8" fill="#8c1d1d"/>`+
  `${fl(X(1)+8,Y(.75)+2,'Euler: 0,750')}${fl(X(1)+8,Y(.73091)+8,'RK4: 0,731')}${ft(X(.52),Y(.62)+14,'pontos görbe')}${ft(X(0),140,'0','middle')}${ft(X(1),140,'Δt = 1','middle')}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="2. fejezet · Áramlások az egyenesen">
  <p class="kicker">2. fejezet, áramlások az egyenesen</p>
  <h2>Egy görbe, benne az egész jövő</h2>
  <p class="dropcap">Vegyünk egy hosszú mozgójárdát, amely nem mindenhol egyformán halad. Van, ahol jobbra visz, van, ahol balra, és néhány ponton áll. Ha tudod, hol milyen gyors, azt is tudod, hová jutsz, bárhol lépsz rá.</p>
  <figure class="fig">${jarda}<figcaption>A görbe a járda sebessége. A tengely fölött jobbra visz, alatta balra. A teli pontok gyűjtenek, az üres szétszór.</figcaption></figure>
  <p>Az egyváltozós rendszer ilyen járda. Az $x$ a helyed, az $f(x)$ a sebesség azon a helyen:</p>
  <div class="formula">$$\dot x=f(x)$$</div>
  <p>Ebben a fejezetben egyetlen számot követünk. Lesz belőle vízszint, halállomány, ajtó szöge és numerikus közelítés. Megoldóképlet alig kell. Előbb a görbe alakjából olvasunk, aztán levezetjük az időállandót, a potenciált és a számítógépes lépések határait.</p>
  <span class="folio">27</span>
</section>

<section class="pg chap" data-name="2.1 · Olvasás a görbéről">
  <p class="kicker">2.1, geometria számolás helyett</p>
  <h2>Mikor telik meg a tartály?</h2>
  <p class="dropcap">Egy állandó $A$ alapterületű tartályba egyenletes $Q_{\text{be}}$ ütemmel folyik a víz, az alján lévő kis nyíláson pedig Torricelli törvénye szerint $v=\sqrt{2gh}$ sebességgel távozik. A térfogatmérlegből $A\dot h=Q_{\text{be}}-a\sqrt{2gh}.$ Számokkal:</p>
  <div class="formula">$$\dot h=0{,}3-0{,}2\sqrt h$$</div>
  <figure class="fig">${tartaly}<figcaption>Balra a görbe, amelyről olvasunk. Jobbra, ami kijön belőle: üresen, félig telve vagy túltöltve indítva.</figcaption></figure>
  <p>Az egyenlet szétválasztással integrálható, de az eredmény az időt adja meg a szint függvényében, és azt nehéz megfordítani. A bal oldali rajzról viszont rögtön látszik minden. Alacsony szintnél $f(h)\gt 0,$ a víz emelkedik. Magasnál $f(h)\lt 0,$ a víz süllyed. Köztük, $0{,}3=0{,}2\sqrt h\implies h^*=(0{,}3/0{,}2)^2=2{,}25\;\text{m}$-nél van az egyensúly.</p>
  <p>A görbe magassága az ütemet is mutatja. Az üres tartály eleinte gyorsan telik, aztán egyre lassabban: $40{,}5$ perc múlva éri el a végső szint 95 százalékát, a maradékra még sokáig várhatsz.</p>
  <p class="takeaway"><b>A módszer</b>Rajzold fel az $f(x)$ görbét, jelöld meg a zérushelyeit, és tegyél közéjük nyilakat az előjel szerint. Ezzel megvan a fázisegyenes.</p>
  <span class="folio">28</span>
</section>

<section class="pg chap" data-name="2.2 · Fixpontok és stabilitás">
  <p class="kicker">2.2, fixpontok és stabilitás</p>
  <h2>Ami megáll, és ami meg is marad</h2>
  <p class="dropcap">Ahol a sebesség nulla, ott a rendszer nyugalomban marad. Ez a <i>fixpont</i>, jele $x^*,$ és $f(x^*)=0.$ A nyugalomból többféle van: a golyó a tál alján is áll, meg a gömb tetején is.</p>
  <figure class="fig">${negyfele}<figcaption>A nyilak a fixpont két oldalán döntenek. Félig teli jel: az egyik oldalról vonz, a másikról taszít.</figcaption></figure>
  <table class="mtab">
    <tr><th>Tőle balra</th><th>Tőle jobbra</th><th>A fixpont</th></tr>
    <tr><td>$f\gt 0$</td><td>$f\lt 0$</td><td><b>stabil:</b> a kis zavar elhal</td></tr>
    <tr><td>$f\lt 0$</td><td>$f\gt 0$</td><td><b>instabil:</b> a kis zavar megnő</td></tr>
    <tr><td>azonos előjel</td><td>azonos előjel</td><td><b>félig stabil:</b> az oldal dönt</td></tr>
  </table>
  <p>A tartálynál a $2{,}25\;\text{m}$-es szint stabil. Ha beleöntesz egy vödör vizet, a többlet elfolyik. Ráadásul minden $h\ge 0$ kezdőszintről ide jutunk, tehát <i>globálisan stabil</i>. Ha egy fixpont csak a közvetlen környezetéből vonzza vissza a pályákat, azt <i>lokálisan stabilnak</i> hívjuk.</p>
  <p class="takeaway"><b>Váltakozási szabály</b>Ha $f$ folytonos, két szomszédos egyszerű (átmetsző) fixpont nem lehet egyaránt stabil: közéjük mindig beékelődik egy instabil pont.</p>
  <span class="folio">29</span>
</section>

<section class="pg chap" data-name="2.2 · Grafikus metszésmódszer">
  <p class="kicker">2.2, transzcendens egyenletek</p>
  <h2>Két görbe különbsége</h2>
  <p class="dropcap">Sok egyenletnél az $f(x)=0$ zérushely nem írható fel elemi képlettel, például $\dot x=e^{-x}-x$ esetén. Nem is kell a különbséget megrajzolni: rajzold fel külön a két tagot.</p>
  <figure class="fig">${metszes}<figcaption>Balra az $e^{-x}$ és az $x$ görbe egyetlen metszéspontja ($0{,}567$). Jobbra a $\sin x$ periodikusan ismétlődő fixpontjai.</figcaption></figure>
  <p>Ahol a két görbe metszi egymást, ott $e^{-x}=x,$ tehát $\dot x=0.$ Ahol az $e^{-x}$ fut felül, ott $e^{-x}-x\gt 0$ (jobbra tart a nyíl); ahol az $x$ egyenes van felül, ott $e^{-x}-x\lt 0$ (balra tart). Mivel $e^{-x}$ szigorúan csökken, $x$ pedig szigorúan nő, pontosan egyetlen metszéspont létezik, és az globálisan stabil.</p>
  <p>A jobb oldali ábrán az $\dot x=\sin x$ egyenlet látható. Végtelen sok fixpontja van ($x^*=k\pi$): a páratlan többszörösök ($\pm\pi,\pm 3\pi$) stabilak, a párosak ($0,\pm 2\pi$) instabilak. Bármely $x_0\in(0,2\pi)$ indítás $\pi$-hez tart.</p>
  <p class="takeaway"><b>Mikor segít a kettébontás?</b>Ha $f(x)=g(x)-h(x)$ alakú, mindig a $g$ és $h$ görbék metszéspontjait keresd. A felül futó görbe rögtön megadja az előjelet.</p>
  <span class="folio">30</span>
</section>

<section class="pg chap" data-name="2.2 · Lépésenként megoldott feladatok (1. blokk)">
  <p class="kicker">2.2, kidolgozott feladatok</p>
  <h2>Két feladat: fázisegyenes és metszés</h2>
  <p class="dropcap">Készítsünk teljes fázisegyenest egy másodfokú egyenlethez, majd keressük meg egy transzcendens egyenlet fixpontját és időállandóját.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Elemezd az $\dot x=x^2-4$ egyenletet: add meg a fixpontokat, a stabilitásukat, és mondd meg, hová tart a megoldás $x_0=1{,}5$ és $x_0=2{,}1$ indításból.
      <br><i>1. lépés (fixpontok):</i> $x^2-4=(x-2)(x+2)=0\implies$ <b>$x^*=-2$</b> és <b>$x^*=2.$</b>
      <br><i>2. lépés (előjelek):</i> $x\lt -2$-re $f(x)\gt 0$ (jobbra); $-2\lt x\lt 2$-re $f(x)\lt 0$ (balra); $x\gt 2$-re $f(x)\gt 0$ (jobbra).
      <br><i>3. lépés (stabilitás és sors):</i> Az $x^*=-2$ pontra mindkét oldalról befelé mutatnak a nyilak, tehát <b>stabil</b> (de csak lokálisan). Az $x^*=2$ <b>instabil</b>. Így $x_0=1{,}5$ esetén $x(t)\to -2,$ míg $x_0=2{,}1$ esetén $x(t)\to+\infty.$</li>
    <li><b>2. feladat.</b> Határozd meg közelítőleg az $\dot x=e^{-x}-x$ egyenlet fixpontját, stabilitását és a fixpontbeli meredekséget.
      <br><i>1. lépés (keresés):</i> $x=0{,}5$-nél $e^{-0{,}5}-0{,}5\approx 0{,}607-0{,}5=+0{,}107\gt 0.$ $x=0{,}6$-nál $e^{-0{,}6}-0{,}6\approx 0{,}549-0{,}6=-0{,}051\lt 0.$ Finomítva <b>$x^*\approx 0{,}567.$</b>
      <br><i>2. lépés (stabilitás):</i> Balra pozitív, jobbra negatív, tehát <b>stabil.</b>
      <br><i>3. lépés (meredekség):</i> $f'(x^*)=-e^{-x^*}-1=-x^*-1\approx$ <b>$-1{,}567.$</b> Az időállandó $\tau=1/1{,}567\approx$ <b>$0{,}64.$</b></li>
  </ol>
  <span class="folio">31</span>
</section>

<section class="pg chap" data-name="2.3 · Növekedés a határig">
  <p class="kicker">2.3, logisztikus modell</p>
  <h2>Hány hal fér el a tóban?</h2>
  <p class="dropcap">Telepíts 50 pontyot egy üres tóba. Ha évente 50 százalékos ütemben szaporodnának korlátlanul ($\dot N=rN$), tíz év múlva $50e^5\approx 7421$ hal lenne. A tó azonban csak $K=1000$ halat tart el, ezért a fajlagos növekedés $N=K$-nál nullára csökken:</p>
  <div class="formula">$$\dot N=rN\left(1-\frac NK\right),\qquad r=0{,}5,\quad K=1000$$</div>
  <figure class="fig">${pont}<figcaption>A szaporulat fordított parabola. A csúcsa félúton ($N=500$) van, ezért a létszám görbéje S alakú.</figcaption></figure>
  <p>Két fixpont van: az $N=0$ instabil (néhány hal elindítja a növekedést), az $N=K$ stabil. A parabola csúcsa $N=K/2=500$-nál van, ott a legnagyobb az éves szaporulat: $\dot N_{\max}=rK/4=125\;\text{hal/év}.$</p>
  <p><b>Miért S alakú a görbe?</b> Számold ki a második deriváltat láncszabállyal: $\ddot N=\frac{d}{dt}f(N)=f'(N)\dot N=f'(N)f(N).$ Mivel $f'(N)=r(1-2N/K),$ az $N\lt K/2$ szakaszon $\ddot N\gt 0$ (felfelé gyorsul), $N\gt K/2$-nél $\ddot N\lt 0$ (lassul). A fordulópont (inflexió) pontosan $N=K/2$-nél van.</p>
  <p class="takeaway"><b>Verhulst 1838-as modellje</b>Élesztőnél és baktériumnál jól bevált, bonyolultabb fajoknál csak első közelítés. A lényeget adja meg: a korlátos növekedés alakját.</p>
  <span class="folio">32</span>
</section>

<section class="pg chap" data-name="2.3 · A logisztikus egyenlet pontos megoldása">
  <p class="kicker">2.3, integrálás lépésről lépésre</p>
  <h2>A logisztikus görbe képlete</h2>
  <p class="dropcap">Az előző lapon képből mindent kiolvastunk, de a logisztikus egyenlet pontosan is integrálható. A levezetés megmutatja, hogyan jön ki az $S$ alakú képlet.</p>
  <p><b>1. Változók szétválasztása.</b> Hozd át $N$-et balra, $dt$-t jobbra, majd bontsd parciális törtekre a bal oldalt:</p>
  <div class="formula">$$\frac{dN}{N(1-N/K)}=r\,dt\;\Longleftrightarrow\;\left(\frac{1}{N}+\frac{1/K}{1-N/K}\right)dN=r\,dt$$</div>
  <p>Ellenőrzés: közös nevezőre hozva a számláló $(1-N/K)+N/K=1.$ Most integrálj mindkét oldalon $0$-tól $t$-ig ($N_0$-tól $N$-ig):</p>
  <div class="formula">$$\ln\frac{N}{N_0}-\ln\frac{K-N}{K-N_0}=rt\;\implies\;\frac{N}{K-N}=\frac{N_0}{K-N_0}\,e^{rt}$$</div>
  <p><b>2. Kifejezés $N$-re.</b> Fordítsd meg mindkét törtet ($\frac{K}{N}-1=\frac{K-N_0}{N_0}e^{-rt}$), adj hozzá $1$-et, majd vedd a reciprokát:</p>
  <div class="formula">$$N(t)=\frac{K}{1+\left(\frac{K}{N_0}-1\right)e^{-rt}}$$</div>
  <p><b>Számok a 32. lap pontytaván.</b> $N_0=50,$ $K=1000,$ $r=0{,}5\implies \frac{K}{N_0}-1=19.$ A félút ($N=500$) akkor jön el, amikor $19e^{-0{,}5t}=1,$ tehát $t=2\ln 19\approx 5{,}89\;\text{év}.$ Tíz év után $N(10)=1000/(1+19e^{-5})\approx 887\;\text{hal}.$</p>
  <span class="folio">33</span>
</section>

<section class="pg chap" data-name="2.3 · A küszöb">
  <p class="kicker">2.3, Allee-küszöb a tóban</p>
  <h2>Amikor a kevés már semmi</h2>
  <p class="dropcap">Sok állatfajnál a túl kicsi létszám is pusztuláshoz vezet, mert nem találnak párt vagy nem tudnak rajban védekezni. Mérjük a létszámot a $K$ befogadóképességhez ($x=N/K$), és legyen a küszöb $0{,}3$:</p>
  <div class="formula">$$\dot x=x\,(1-x)\,(x-0{,}3)$$</div>
  <figure class="fig">${kuszob}<figcaption>Balra a görbe, jobbra hét indítás. A $0{,}28$-ról és a $0{,}32$-ről induló tó sokáig alig tér el egymástól.</figcaption></figure>
  <p>Most három fixpont van. A telített tó ($x^*=1$) stabil, de az üres ($x^*=0$) is az. Köztük a küszöb ($x^*=0{,}3$) instabil, és ez a pont dönt mindenről. Ami $0{,}3$ alatt indul, kihal; ami fölötte, megtelik.</p>
  <p>Ezért kockázatos a „kicsit többet halászunk” érvelés. A telített tó a kis zavarokat kiheveri, egy nagyot viszont nem. Ha egyszer a küszöb alá esik, hiába hagyják békén. A telített állapot itt csak <i>lokálisan stabil</i>.</p>
  <p class="takeaway"><b>A vízválasztó</b>Az instabil fixpontot a természetben sosem látod, mert semmi nem áll meg rajta. Mégis ő osztja két sorsra a világot.</p>
  <span class="folio">34</span>
</section>

<section class="pg chap" data-name="2.3 · Lépésenként megoldott feladatok (2. blokk)">
  <p class="kicker">2.3, kidolgozott feladatok</p>
  <h2>Két feladat: baktériumok és autokatalízis</h2>
  <p class="dropcap">Használjuk a logisztikus képletet egy baktériumtenyészetre, majd ismerjük fel ugyanazt az egyenletet egy kémiai reakcióban.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Egy baktériumtenyészetben $N_0=100,$ $K=1000$ és $r=0{,}4\;\text{óra}^{-1}.$ Mennyi idő alatt éri el a létszám az $500$-at, és mennyi alatt a $900$-at?
      <br><i>1. lépés (képlet):</i> $\frac{K}{N_0}-1=\frac{1000}{100}-1=9,$ tehát $N(t)=\frac{1000}{1+9e^{-0{,}4t}}.$
      <br><i>2. lépés ($N=500$):</i> $1+9e^{-0{,}4t_1}=2\implies 9e^{-0{,}4t_1}=1\implies t_1=\frac{\ln 9}{0{,}4}\approx$ <b>$5{,}49\;\text{óra}.$</b>
      <br><i>3. lépés ($N=900$):</i> $1+9e^{-0{,}4t_2}=\frac{10}{9}\implies 9e^{-0{,}4t_2}=\frac{1}{9}\implies e^{-0{,}4t_2}=\frac{1}{81}.$ Innen $t_2=\frac{\ln 81}{0{,}4}=2t_1\approx$ <b>$10{,}99\;\text{óra}.$</b> A görbe szimmetrikus: $100$-tól $500$-ig pont annyi idő kell, mint $500$-tól $900$-ig.</li>
    <li><b>2. feladat.</b> Egy autokatalitikus reakcióban ($A+X\rightleftharpoons 2X$) az $A$ anyag koncentrációját állandó $a$ értéken tartják. Az $X$ koncentrációja $\dot x=k_1 ax-k_{-1}x^2$ szerint változik ($k_1,k_{-1},a\gt 0$). Add meg a fixpontokat és a stabilitásukat.
      <br><i>1. lépés (átírás):</i> Emelj ki $k_1 ax$-et: $\dot x=k_1 ax\left(1-\frac{k_{-1}}{k_1 a}x\right).$ Ez pontosan logisztikus egyenlet $r=k_1 a$ és $K=k_1 a/k_{-1}$ paraméterekkel.
      <br><i>2. lépés (fixpontok):</i> <b>$x^*=0$</b> (instabil) és <b>$x^*=k_1 a/k_{-1}$</b> (stabil, minden $x_0\gt 0$ ide tart).</li>
  </ol>
  <span class="folio">35</span>
</section>

<section class="pg chap" data-name="2.4 · Milyen gyorsan nyugszik meg?">
  <p class="kicker">2.4, lineáris stabilitásvizsgálat</p>
  <h2>Milyen gyorsan nyugszik meg?</h2>
  <p class="dropcap">A nyilak megmondják, visszatér-e a rendszer. Azt nem, hogy mennyi idő alatt. Ehhez a görbe meredeksége kell: közelről minden sima görbe az érintőegyenese.</p>
  <p>Legyen $\eta(t)=x(t)-x^*$ a kis eltérés a fixponttól. Mivel $\dot\eta=\dot x$ és $f(x^*)=0,$ Taylor-sorba fejtve:</p>
  <div class="formula">$$\dot\eta=f(x^*+\eta)=f'(x^*)\,\eta+\frac{1}{2}f''(x^*)\,\eta^2+\dots\approx f'(x^*)\,\eta$$</div>
  <figure class="fig">${tangens}<figcaption>Balra a tartály görbéje és az érintője $h^*=2{,}25$-nél. Jobbra az exponenciális lecsengés $\tau$ és $3\tau$ alatt.</figcaption></figure>
  <p>A lineáris egyenlet megoldása $\eta(t)=\eta_0 e^{f'(x^*)t}.$ Ha $f'(x^*)\lt 0,$ az eltérés elhal (stabil); ha $f'(x^*)\gt 0,$ nő (instabil). A $\tau=1/|f'(x^*)|$ az <i>időállandó</i>: ennyi idő alatt az eltérés az $e$-ed részére ($37\%$-ra) csökken, $3\tau$ után már csak $5\%$ marad.</p>
  <p><b>Példa (a tartály).</b> $f'(h)=-0{,}1/\sqrt h,$ tehát $f'(2{,}25)=-0{,}1/1{,}5=-1/15,$ az időállandó $\tau=15\;\text{perc}.$ Ha $20\;\text{cm}$-t ráöntesz, negyedóra múlva a lineáris becslés $20/e\approx 7{,}4\;\text{cm}$-t jósol, a pontos megoldás $7{,}5\;\text{cm}.$</p>
  <span class="folio">36</span>
</section>

<section class="pg chap" data-name="2.4 · Amikor a derivált nulla">
  <p class="kicker">2.4, algebrai lecsengés</p>
  <h2>Amikor nincs időállandó</h2>
  <p class="dropcap">Ha a fixpontban $f'(x^*)=0,$ az érintő vízszintes, és a lineáris stabilitásvizsgálat semmit nem mond. Ilyenkor a görbe magasabb rendű alakja dönt, és a visszatérés drámaian lelassul.</p>
  <figure class="fig">${lassu}<figcaption>Mindkettő a nullához tart $x_0=1$-ről. Az exponenciális gyorsan eltűnik, a köbös $t=10$-nél még $0{,}22.$</figcaption></figure>
  <p>Nézd meg az $\dot x=-x^3$ egyenletet ($f'(0)=0$). A görbe $x\lt 0$-ra pozitív, $x\gt 0$-ra negatív, tehát $x^*=0$ stabil. Szétválasztással pontosan megoldható:</p>
  <div class="formula">$$\begin{aligned}\int_{x_0}^{x}\frac{du}{u^3}=-\int_0^t ds&\;\implies\;-\frac{1}{2x^2}+\frac{1}{2x_0^2}=-t\\ &\;\implies\;x(t)=\frac{x_0}{\sqrt{1+2x_0^2 t}}\end{aligned}$$</div>
  <p>Ha $x_0=1,$ akkor $t=10$-nél a lineáris $\dot x=-x$ megoldása $e^{-10}\approx 0{,}000045,$ gyakorlatilag nulla. A köbös egyenleté $1/\sqrt{21}\approx 0{,}218,$ közel ötezerszer nagyobb. Mivel a lecsengés $1/\sqrt{2t}$ szerint hatványfüggvényes, nincs állandó felezési ideje.</p>
  <p class="takeaway"><b>A 3. fejezet előjele</b>Amikor egy paraméter közeledik egy bifurkációhoz, $f'(x^*)$ nullához tart, $\tau=1/|f'(x^*)|$ elszáll, és pontosan ilyen lassulás jelenik meg.</p>
  <span class="folio">37</span>
</section>

<section class="pg chap" data-name="2.4 · Lépésenként megoldott feladatok (3. blokk)">
  <p class="kicker">2.4, kidolgozott feladatok</p>
  <h2>Két feladat: derivált, időállandó, határeset</h2>
  <p class="dropcap">Számoljuk ki a küszöbös halastó három időállandóját, majd próbáljuk ki a lineáris tesztet két klasszikus egyenleten.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> A 34. lap halastavának egyenlete $f(x)=x(1-x)(x-0{,}3).$ Határozd meg $f'(x^*)$-t és $\tau$-t mindhárom fixpontban.
      <br><i>1. lépés (kifejtés és deriválás):</i> $f(x)=-x^3+1{,}3x^2-0{,}3x,$ ezért $f'(x)=-3x^2+2{,}6x-0{,}3.$
      <br><i>2. lépés (behelyettesítés):</i>
      $f'(0)=$ <b>$-0{,}3$</b> (stabil, $\tau=3{,}33$);
      $f'(0{,}3)=-0{,}27+0{,}78-0{,}3=$ <b>$+0{,}21$</b> (instabil, $\tau=4{,}76$);
      $f'(1)=-3+2{,}6-0{,}3=$ <b>$-0{,}7$</b> (stabil, $\tau=1{,}43$).
      <br><i>3. lépés (értelmezés):</i> A telített tó több mint kétszer gyorsabban áll helyre, mint amilyen gyorsan az üres tóból eltűnik néhány betévedt hal.</li>
    <li><b>2. feladat.</b> Vizsgáld meg lineárisan az $\dot x=x^2$ ($x^*=0$) és az $\dot x=\sin x$ ($x^*=k\pi$) egyenletek fixpontjait.
      <br><i>1. lépés ($\dot x=x^2$):</i> $f'(x)=2x,$ tehát $f'(0)=0.$ A lineáris teszt nem dönt. A görbe mindkét oldalon pozitív, tehát $x^*=0$ <b>félig stabil.</b>
      <br><i>2. lépés ($\dot x=\sin x$):</i> $f'(x)=\cos x.$ Páros $k$-ra $\cos(k\pi)=+1$ (<b>instabil</b>, $\tau=1$), páratlan $k$-ra $\cos(k\pi)=-1$ (<b>stabil</b>, $\tau=1$).</li>
  </ol>
  <span class="folio">38</span>
</section>

<section class="pg chap" data-name="2.5 · Mikor biztos a jövő?">
  <p class="kicker">2.5, létezés és egyértelműség</p>
  <h2>Mikor biztos a jövő?</h2>
  <p class="dropcap">Eddig természetesnek vettük, hogy minden kezdőpontból pontosan egy megoldás indul, és az örökké létezik. Mindkét feltevés elromolhat.</p>
  <figure class="fig">${egyert}<figcaption>Balra három tartály, amely különböző időpontban ürült ki. Jobbra az $\dot x=x^2$ megoldása $t=1$-nél végtelenné válik.</figcaption></figure>
  <p><b>Elveszett múlt (sérül az egyértelműség).</b> Zárd el a csapot a tartálynál: $\dot h=-c\sqrt h.$ Integrálva $2\sqrt h=2\sqrt{h_0}-ct,$ innen $h(t)=\bigl(\sqrt{h_0}-\frac{c}{2}t\bigr)^2,$ amely véges $t^*=2\sqrt{h_0}/c$ idő alatt eléri a nullát, és ott marad. Ha üresen találod a tartályt, nem tudod, mikor ürült ki. Az ok: $f'(h)=-c/(2\sqrt h)$ a nullánál végtelen.</p>
  <p><b>Véget érő jövő (véges idejű robbanás).</b> Az $\dot x=x^2$ egyenletben $f$ és $f'$ is mindenütt folytonos, mégis: integrálva $-\frac{1}{x}+\frac{1}{x_0}=t,$ tehát:</p>
  <div class="formula">$$x(t)=\frac{x_0}{1-x_0 t},\qquad t^*=\frac{1}{x_0}$$</div>
  <p>Ha $x_0=1,$ a megoldás $t=1$-nél végtelenbe szökik, a létezés csak egy véges időszakra szól.</p>
  <p class="takeaway"><b>A biztosíték</b>Ha $f$ és $f'$ folytonos $x_0$ környezetében, akkor onnan biztosan indul megoldás, és egyetlen van belőle. Azt a tétel nem ígéri, hogy minden $t$-re fennmarad.</p>
  <span class="folio">39</span>
</section>

<section class="pg chap" data-name="2.6 · Miért nincs rezgés?">
  <p class="kicker">2.6, a rezgés lehetetlensége</p>
  <h2>Miért nem rezeghet az egyenes?</h2>
  <p class="dropcap">Az 1. fejezet térképén állítottuk, hogy folytonos időben egyetlen változóval nincs rezgés. Most két sorban be is bizonyítjuk.</p>
  <figure class="fig">${nincsRezg}<figcaption>Balra a tiltott visszafordulás: az $x_0$ magasságon két ellentétes meredekség kellene. Jobbra a megengedett monoton pályák.</figcaption></figure>
  <p><b>Bizonyítás.</b> Tegyük fel, hogy egy nem állandó $x(t)$ megoldás periodikus: egy $T\gt 0$ idő után visszatér a kiinduló $x_0$ pontba. Akkor útközben el kell érnie egy maximumot vagy minimumot, tehát ugyanazon a belső $x_0$ értéken egyszer felfelé ($\dot x=f(x_0)\gt 0$), később pedig lefelé ($\dot x=f(x_0)\lt 0$) kellene áthaladnia.</p>
  <p>Ez lehetetlen, mert az $f(x_0)$ egyetlen szám: nem lehet egyszer pozitív, máskor negatív. Egyetlen dimenzióban minden megoldás vagy állandó (fixpont), vagy végig monoton növekszik, vagy végig monoton csökken.</p>
  <p><b>Következmény.</b> Egy egyváltozós $\dot x=f(x)$ rendszer minden megoldása vagy megközelít egy fixpontot, vagy elszalad $\pm\infty$-be. Csillapított rezgéshez, határciklushoz legalább két változó (vagy késleltetés, vagy diszkrét idő) kell.</p>
  <p class="takeaway"><b>A kör más</b>Ha az egyenest bezárod körré (mint egy óramutató szögénél), a pont visszafordulás nélkül is visszatérhet a kezdőpontjába. Erről szól a 4. fejezet.</p>
  <span class="folio">40</span>
</section>

<section class="pg chap" data-name="2.5–2.6 · Lépésenként megoldott feladatok (4. blokk)">
  <p class="kicker">2.5–2.6, kidolgozott feladatok</p>
  <h2>Két feladat: robbanás és kiürülés</h2>
  <p class="dropcap">Számoljuk ki egy mindenütt sima egyenlet robbanási idejét, majd két különböző magasságú tartály kiürülési idejét.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Oldd meg az $\dot x=1+x^2$ egyenletet az $x(0)=0$ kezdettel. Meddig létezik a megoldás?
      <br><i>1. lépés (szétválasztás):</i> $\frac{dx}{1+x^2}=dt.$ Mindkét oldalt integrálva $\arctan x=t+C.$
      <br><i>2. lépés (kezdeti feltétel):</i> $x(0)=0\implies\arctan 0=C=0,$ tehát <b>$x(t)=\tan t.$</b>
      <br><i>3. lépés (robbanási idő):</i> A tangensfüggvény $t^*=\pi/2\approx$ <b>$1{,}571$</b> időpontban végtelenbe szökik. Pedig $f(x)=1+x^2$ és $f'(x)=2x$ sehol nem szakad meg.</li>
    <li><b>2. feladat.</b> Egy csap nélküli tartály $\dot h=-0{,}2\sqrt h$ szerint ürül ($h$ méterben, $t$ percben). Mennyi idő alatt ürül ki $h_0=1\;\text{m}$ és $h_0=4\;\text{m}$ kezdőszintnél?
      <br><i>1. lépés (képlet):</i> A 39. lap levezetésével $t^*=2\sqrt{h_0}/c,$ itt $c=0{,}2.$
      <br><i>2. lépés (számolás):</i> $h_0=1\;\text{m}$-re $t^*=2\cdot 1/0{,}2=$ <b>$10\;\text{perc}.$</b> $h_0=4\;\text{m}$-re $t^*=2\cdot 2/0{,}2=$ <b>$20\;\text{perc}.$</b>
      <br><i>3. lépés (tanulság):</i> Négyszer annyi víz csak kétszer annyi idő alatt folyik ki, mert nagyobb magasságnál nagyobb a kifolyási sebesség.</li>
  </ol>
  <span class="folio">41</span>
</section>

<section class="pg chap" data-name="2.7 · Völgyek és gátak">
  <p class="kicker">2.7, potenciál</p>
  <h2>Völgyek és gátak</h2>
  <p class="dropcap">Minden egyváltozós $\dot x=f(x)$ egyenlet megrajzolható tájként is. Olyan $V(x)$ potenciálfüggvényt keresünk, amelynek a negatív lejtése adja a sebességet: $f(x)=-dV/dx,$ vagyis $V(x)=-\int f(x)\,dx.$</p>
  <div class="formula">$$\frac{dV}{dt}=\frac{dV}{dx}\dot x=\left(-\dot x\right)\dot x=-f(x)^2\le 0$$</div>
  <figure class="fig">${taj}<figcaption>A 34. lap küszöbös halastavának potenciálja. A völgyek a stabil, a dombtető az instabil fixpont.</figcaption></figure>
  <p>A $dV/dt\le 0$ egyenlőtlenség újabb bizonyítása annak, hogy nincs rezgés: a pont mint egy lendület nélküli kavics a nedves agyagon, csak lefelé csúszhat, amíg meg nem áll egy völgyben ($f(x)=0$). Visszakapaszkodni nem tud.</p>
  <p><b>Gátmagasság a halastónál.</b> Integrálva $f(x)=-x^3+1{,}3x^2-0{,}3x$ mínuszát: $V(x)=\frac{1}{4}x^4-\frac{1{,}3}{3}x^3+0{,}15x^2.$ A három fixpontban $V(0)=0,$ $V(0{,}3)=0{,}00383$ és $V(1)=-0{,}03333.$ A telített tó völgyéből a gát $0{,}0372$ magas, az üres tóéból csak $0{,}0038,$ közel tízszer kisebb. A teli tavat tehát sokkal nagyobb zavar kell kiüssön az egyensúlyából.</p>
  <p class="takeaway"><b>Többet mond a nyilaknál</b>A potenciál nemcsak a stabilitást mutatja meg, hanem a völgyek mélységét és a kiszabadulás gátmagasságát is.</p>
  <span class="folio">42</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Az ajtócsukó és az RC-kör">
  <p class="kicker">mérnöki kitérő, túlcsillapított határeset</p>
  <h2>A jó ajtó nem lendül vissza</h2>
  <p class="dropcap">A valóságban minden testnek van tömege, tehát a mozgása másodrendű: $m\ddot x+b\dot x+kx=0.$ Mikor cserélhető le mégis egyetlen elsőrendű egyenletre, amelyben már biztosan nincs lengés?</p>
  <figure class="fig">${ajto}<figcaption>Ugyanaz a rugó és olajfék két különböző tömegű ajtón. A tehetetlenség hozza vissza a túllendülést.</figcaption></figure>
  <p>Az 1. fejezet 7. lapján láttuk, hogy a csillapítási tényező $\zeta=b/(2\sqrt{km}).$ Túllendülés pontosan akkor nincs, ha $\zeta\ge 1,$ vagyis $b^2\ge 4mk.$ Ha a fék jóval erősebb ennél ($b^2\gg 4mk$), az ajtó az első pillanatban felveszi a végsebességét, és utána a gyorsulás elhanyagolható ($m\ddot x\approx 0$):</p>
  <div class="formula">$$m\ddot x+b\dot x+kx=0\;\xrightarrow{\;b^2\gg 4mk\;}\;\dot x=-\frac{k}{b}\,x,\qquad \tau=\frac{b}{k}$$</div>
  <p>Ugyanez az elsőrendű egyenlet írja le a soros $RC$-kört is, ahol az induktivitás elhanyagolható: $R\dot Q+Q/C=V_0\implies \dot Q=(V_0-Q/C)/R.$ Egyetlen stabil fixpontja van ($Q^*=CV_0$), az időállandója $\tau=RC,$ és töltés közben sosem leng túl.</p>
  <p class="takeaway"><b>Mikor gyanakodj?</b>Ha egy túlcsillapított mechanizmus mégis átlendül, két ok lehet: túl nehéz a mozgó tömeg (nőtt az $m$), vagy elfáradt a csillapító (csökkent a $b$).</p>
  <span class="folio">43</span>
</section>

<section class="pg chap" data-name="2.7 · Lépésenként megoldott feladatok (5. blokk)">
  <p class="kicker">2.7, kidolgozott feladatok</p>
  <h2>Két feladat: potenciál és ajtócsukó</h2>
  <p class="dropcap">Számoljuk ki egy kettős völgy potenciálját és gátmagasságát, majd méretezzünk egy automata ajtócsukót.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Add meg az $\dot x=x-x^3$ rendszer potenciálját ($V(0)=0$ választással), fixpontjait és a völgyekből kivezető gát magasságát.
      <br><i>1. lépés (integrálás):</i> $V(x)=-\int(x-x^3)\,dx=$ <b>$-\frac{1}{2}x^2+\frac{1}{4}x^4.$</b>
      <br><i>2. lépés (fixpontok):</i> $x(1-x^2)=0\implies x^*=0$ (dombtető, instabil) és $x^*=\pm 1$ (két szimmetrikus völgy, stabil).
      <br><i>3. lépés (gátmagasság):</i> $V(0)=0,$ és $V(\pm 1)=-\frac{1}{2}+\frac{1}{4}=-0{,}25.$ A gát magassága mindkét völgyből $V(0)-V(\pm 1)=$ <b>$0{,}25.$</b></li>
    <li><b>2. feladat.</b> Egy $m=25\;\text{kg}$ effektív tömegű ajtót $k=40\;\text{N/m}$ rugó zár. Legalább mekkora $b$ csillapítás kell, hogy ne csapódjon át? Mekkora a záródási időállandó $b=100\;\text{N}\cdot\text{s/m}$ esetén?
      <br><i>1. lépés (kritikus csillapítás):</i> $b_{\text{kr}}=2\sqrt{mk}=2\sqrt{25\cdot 40}=2\sqrt{1000}\approx$ <b>$63{,}2\;\text{N}\cdot\text{s/m}.$</b>
      <br><i>2. lépés (elsőrendű időállandó):</i> $b=100\;\text{N}\cdot\text{s/m}$ esetén $\tau\approx b/k=100/40=$ <b>$2{,}5\;\text{s}.$</b>
      <br><i>3. lépés (pontos összevetés):</i> A teljes másodrendű egyenlet lassabb sajátértéke $\lambda=\frac{-100+\sqrt{10\,000-4000}}{50}\approx -0{,}451\;\text{s}^{-1},$ amelyből a pontos $\tau=1/0{,}451\approx$ <b>$2{,}22\;\text{s}.$</b></li>
  </ol>
  <span class="folio">44</span>
</section>

<section class="pg chap" data-name="2.8 · Euler-módszer és numerikus stabilitás">
  <p class="kicker">2.8, számítógépes megoldás</p>
  <h2>Lépésről lépésre: az Euler-módszer</h2>
  <p class="dropcap">A számítógép nem lát görbét, csak lépni tud. Kiszámolja a meredekséget az adott pontban, egy kis $\Delta t$ ideig az érintő mentén halad, majd újra számol. Ez az <i>Euler-módszer</i>:</p>
  <div class="formula">$$x_{n+1}=x_n+f(x_n)\,\Delta t$$</div>
  <figure class="fig">${euler}<figcaption>Az $\dot x=-x$ egyenlet $x_0=1$-ről. Arany: a pontos $e^{-t}$ görbe. Vörös: Euler-lépések $\Delta t=0{,}5$ és $\Delta t=2{,}5$ mellett.</figcaption></figure>
  <p><b>Mikor romlik el a lépésköz?</b> Próbáld ki a legegyszerűbb $\dot x=-ax$ ($a\gt 0$) egyenleten. Egy lépés után $x_{n+1}=x_n-a\Delta t\,x_n=(1-a\Delta t)x_n,$ tehát $n$ lépés után:</p>
  <div class="formula">$$x_n=(1-a\Delta t)^n\,x_0$$</div>
  <p>A pontos megoldás monoton tart a nullához. A numerikus megoldás háromféle lehet a $\Delta t$ méretétől függően: ha $0\lt a\Delta t\lt 1,$ monoton csökken (helyes); ha $1\lt a\Delta t\lt 2,$ előjelet váltva csillapodik (hamis rezgés); ha $a\Delta t\gt 2,$ az átlépés egyre nő, a megoldás elszáll. Általános $f(x)$-nél a stabilitási korlát a fixpontnál $\Delta t\lt 2/|f'(x^*)|.$</p>
  <p class="takeaway"><b>Mérnöki ökölszabály</b>Ha egy szimuláció váratlanul rezegni kezd vagy elszáll, először felezd meg a lépésközt. Ha a rezgés eltűnik, a numerika volt a hibás, nem a modell.</p>
  <span class="folio">45</span>
</section>

<section class="pg chap" data-name="2.8 · Javított Euler és Runge–Kutta">
  <p class="kicker">2.8, magasabb rendű módszerek</p>
  <h2>Négy próba egyetlen lépésben</h2>
  <p class="dropcap">Az Euler-módszer hibája csak elsőrendű ($O(\Delta t)$): fele lépésközzel feleakkora a hiba, tehát tízszeres pontossághoz tízszer annyi lépés kell. Jobb, ha a lépés közben többször is megnézed a meredekséget.</p>
  <figure class="fig">${rk4abra}<figcaption>Egyetlen $\Delta t=1$ lépés $\dot x=x(1-x)$-re $x_0=0{,}5$-ről. Az Euler-lépés felülmegy ($0{,}750$), az RK4 eltalálja a pontos görbét ($0{,}731$).</figcaption></figure>
  <p>A <i>javított Euler- (Heun-) módszer</i> előbb próbálkozik egy Euler-lépéssel, majd a kezdőpont és a végpont meredekségének átlagával lép: hibája $O(\Delta t^2).$ A <i>negyedrendű Runge–Kutta-módszer (RK4)</i> négy meredekséget súlyoz (a kezdőpontban, kétszer a félúton és a végpontban):</p>
  <div class="formula">$$\begin{aligned}k_1&=f(x_n),\qquad k_2=f\bigl(x_n+\tfrac{\Delta t}{2}k_1\bigr)\\ k_3&=f\bigl(x_n+\tfrac{\Delta t}{2}k_2\bigr),\qquad k_4=f(x_n+\Delta t\,k_3)\end{aligned}$$</div>
  <p>Az új pont $x_{n+1}=x_n+\frac{\Delta t}{6}(k_1+2k_2+2k_3+k_4).$ Hibája $O(\Delta t^4)$: fele lépésközzel tizenhatodára esik, ahogy az $\dot x=x(1-x)$ ($x_0=0{,}1,\;t=4$) táblázata mutatja:</p>
  <table class="mtab">
    <tr><th>Lépésköz</th><th>Euler</th><th>Heun</th><th>RK4</th></tr>
    <tr><td>0,5</td><td class="n">0,0135</td><td class="n">0,00861</td><td class="n">0,000058</td></tr>
    <tr><td>0,25</td><td class="n">0,0055</td><td class="n">0,00215</td><td class="n">0,0000037</td></tr>
    <tr><td>0,125</td><td class="n">0,0025</td><td class="n">0,00054</td><td class="n">0,00000024</td></tr>
  </table>
  <span class="folio">46</span>
</section>

<section class="pg chap" data-name="2.8 · Lépésenként megoldott feladatok (6. blokk)">
  <p class="kicker">2.8, kidolgozott feladatok</p>
  <h2>Két feladat: Euler-határ és egy RK4-lépés</h2>
  <p class="dropcap">Nézzük meg számokkal az Euler-módszer instabilitását, majd számoljunk végig kézzel egyetlen negyedrendű Runge–Kutta-lépést.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Az $\dot x=-2x$ egyenletre ($x_0=1$) mekkora az Euler-módszer stabilitási határa? Számolj két lépést $\Delta t=0{,}4$ és $\Delta t=1{,}2$ lépésközzel.
      <br><i>1. lépés (határ):</i> Itt $a=2,$ ezért $\Delta t_{\max}=2/2=$ <b>$1{,}0.$</b>
      <br><i>2. lépés ($\Delta t=0{,}4$):</i> A szorzó $1-2\cdot 0{,}4=0{,}2.$ Így $x_1=$ <b>$0{,}2,$</b> $x_2=$ <b>$0{,}04$</b> (helyesen csillapodik).
      <br><i>3. lépés ($\Delta t=1{,}2$):</i> A szorzó $1-2\cdot 1{,}2=-1{,}4.$ Így $x_1=$ <b>$-1{,}4,$</b> $x_2=$ <b>$+1{,}96$</b> (hamis rezgéssel elszáll).</li>
    <li><b>2. feladat.</b> Számolj egyetlen $\Delta t=1$ lépést az $\dot x=x(1-x)$ egyenletre $x_0=0{,}5$-ről RK4-gyel, és vesd össze a pontos $x(1)=1/(1+e^{-1})\approx 0{,}73106$ értékkel.
      <br><i>1. lépés ($k_1,k_2$):</i> $k_1=0{,}5\cdot 0{,}5=0{,}2500.$ Félút: $0{,}5+0{,}5\cdot 0{,}25=0{,}625,$ így $k_2=0{,}625\cdot 0{,}375=0{,}23438.$
      <br><i>2. lépés ($k_3,k_4$):</i> Új félút: $0{,}5+0{,}5\cdot 0{,}23438=0{,}61719,$ így $k_3=0{,}61719\cdot 0{,}38281=0{,}23627.$ Végpont: $0{,}5+0{,}23627=0{,}73627,$ így $k_4=0{,}73627\cdot 0{,}26373=0{,}19418.$
      <br><i>3. lépés (összegzés):</i> $x_1=0{,}5+\frac{1}{6}(0{,}2500+2\cdot 0{,}23438+2\cdot 0{,}23627+0{,}19418)\approx$ <b>$0{,}73091.$</b> A hiba csak $0{,}00015,$ míg az Euler-lépés $0{,}75000$-et adott volna.</li>
  </ol>
  <span class="folio">47</span>
</section>

<section class="pg chap" data-name="2. fejezet · Összekötő feladat">
  <p class="kicker">2. fejezet, összekötő feladat</p>
  <h2>A halászott tó, minden eszközzel</h2>
  <p class="dropcap">A 32. lap pontytavából fogjunk ki évente állandó $80$ halat: $\dot N=0{,}5N(1-N/1000)-80.$ Vizsgáljuk meg a fejezet összes módszerével.</p>
  <ol class="steps">
    <li><b>1. Fixpontok.</b> Rendezve $-0{,}0005N^2+0{,}5N-80=0,$ megszorozva $-2000$-rel $N^2-1000N+160\,000=0,$ vagyis $(N-200)(N-800)=0.$ Két fixpont van: <b>$N_1^*=200$</b> és <b>$N_2^*=800.$</b></li>
    <li><b>2. Stabilitás és időállandó.</b> A derivált $f'(N)=0{,}5-0{,}001N.$ Így $f'(200)=+0{,}3$ (<b>instabil küszöb</b>, $\tau=3{,}33\;\text{év}$) és $f'(800)=-0{,}3$ (<b>stabil egyensúly</b>, $\tau=3{,}33\;\text{év}$). Ha a létszám $200$ alá esik, a tó kiürül.</li>
    <li><b>3. Potenciál és gát.</b> $V(N)=-\int f(N)\,dN=\frac{N^3}{6000}-0{,}25N^2+80N.$ Behelyettesítve $V(200)=7333$ és $V(800)=-10\,667.$ A stabil tóból a küszöbig a gát magassága $\Delta V=V(200)-V(800)=$ <b>$18\,000.$</b></li>
    <li><b>4. Numerikus stabilitás.</b> Ha Euler-módszerrel szimulálod a stabil egyensúly környékét, a lépésköz korlátja $\Delta t\lt 2/|f'(800)|=2/0{,}3\approx$ <b>$6{,}67\;\text{év}.$</b></li>
    <li><b>5. Mi jön a 3. fejezetben?</b> A tó csúcsszaporulata évi $125$ hal volt. Ha a halászatot $80$-ról $125$ fölé emeled, a két fixpont összeér és eltűnik, a tó összeomlik. Ez lesz a 3. fejezet nyereg–csomó bifurkációja.</li>
  </ol>
  <span class="folio">48</span>
</section>

<section class="pg chap" data-name="2. fejezet · Áttekintő">
  <p class="kicker">2. fejezet, áttekintő</p>
  <h2>Áramlások az egyenesen: egy lapon</h2>
  <p class="dropcap">Ha egyváltozós $\dot x=f(x)$ egyenletet kapsz, ugyanaz a négy lépés visz végig rajta: rajz, derivált, potenciál, végül numerika.</p>
  <table class="mtab">
    <tr><th>Eszköz</th><th>Képlet / feltétel</th><th>Mit ad meg</th></tr>
    <tr><td>Fázisegyenes</td><td>$f(x^*)=0,$ $f\gtrless 0$</td><td>fixpontok, irányok, globális kép</td></tr>
    <tr><td>Lineáris teszt</td><td>$\dot\eta\approx f'(x^*)\eta,\; \tau=1/|f'|$</td><td>stabilitás és lecsengési idő</td></tr>
    <tr><td>Nulla derivált</td><td>$f'(x^*)=0$</td><td>lassú hatványfüggvényes lecsengés</td></tr>
    <tr><td>Egyértelműség</td><td>$f$ és $f'$ folytonos</td><td>egyetlen út indul, de robbanhat</td></tr>
    <tr><td>Nincs rezgés</td><td>$f(x)$ egyértékű</td><td>minden pálya monoton</td></tr>
    <tr><td>Potenciál</td><td>$f=-V',\;\dot V=-f^2\le 0$</td><td>völgyek mélysége, gátmagasság</td></tr>
    <tr><td>Túlcsillapítás</td><td>$b^2\ge 4mk,\;\tau=b/k$</td><td>nincs túllendülés (ajtó, RC-kör)</td></tr>
    <tr><td>Euler és RK4</td><td>$\Delta t\lt 2/|f'|,$ $O(\Delta t^4)$</td><td>stabil lépésköz és pontos integrálás</td></tr>
  </table>
  <p class="takeaway"><b>A sorrend</b>Előbb rajzold fel a görbét, utána számolj deriváltat, és csak a végén indíts számítógépes szimulációt. Így rögtön észreveszed, ha a program lépésköze csap be.</p>
  <span class="folio">49</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 2. fejezet">
  <p class="kicker">2. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Olvasás.</b> Ahol $f$ pozitív, az $x$ nő, ahol negatív, csökken, ahol nulla, ott fixpont van.</li>
    <li><b>Stabilitás.</b> Csökkenő átmetszés stabil, növekvő instabil. Az instabil pont vízválasztó.</li>
    <li><b>Időállandó.</b> $\tau=1/|f'(x^*)|.$ Három időállandó után az eltérés 5 százaléka marad.</li>
    <li><b>Nulla derivált.</b> Ha $f'(x^*)=0,$ nincs időállandó, a visszatérés algebrai és lassú.</li>
    <li><b>Nincs rezgés.</b> Az egyenesen a pont nem fordulhat vissza, mert egy helyen csak egy sebesség van.</li>
    <li><b>Táj.</b> A potenciálon a pont mindig lefelé csúszik. A völgy stabil, a dombtető instabil.</li>
    <li><b>Numerika.</b> Túl nagy lépésköznél az Euler-módszer ott is rezgést mutat, ahol nincs.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A tartály csapját kétszer akkorára nyitod: $\dot h=0{,}6-0{,}2\sqrt h.$ Hányszorosára nő az egyensúlyi szint? Miért nem kétszeresére?</li>
      <li>A 48. lap halászott tavánál mi történik, ha évi $130$ halat fogsz ki?</li>
      <li>Rajzolj olyan görbét, amelynek két szomszédos, átmetsző fixpontja is stabil. Miért nem sikerül, ha a görbe folytonos?</li>
    </ol>
  </div>
  <span class="folio">50</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (2. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Itt te írod az egyenletet, rajzolva. Fogd meg a görbe valamelyik kerek fogantyúját, és húzd fel vagy le. A járda azonnal az új szabály szerint viszi a fénypontokat, és alul a táj is átalakul.</p>
  <ol class="steps">
    <li><b>Egy völgy.</b> Bárhonnan indulnak, a pontok ugyanoda érnek. Húzd meredekebbre a görbét a fixpontnál, és gyorsabban gyűlnek össze.</li>
    <li><b>Két völgy.</b> A középső, üres jel a vízválasztó. Nézd meg, melyik pont merre dől el tőle.</li>
    <li><b>Halastó.</b> A gát és a két völgy mélysége nem egyforma, ahogy a 42. lapon sem.</li>
    <li><b>Félig stabil.</b> Told meg egy hajszálnyit az eltolás csúszkáját. Az egyik irányban eltűnik a fixpont, a másikban kettő lesz belőle.</li>
    <li><b>Nincs megállás.</b> A görbe végig pozitív, minden pont jobbra tart. Hol lassulnak le mégis?</li>
  </ol>
  <p class="takeaway"><b>Próbáld meg elrontani</b>Rajzolj olyan görbét, amelytől a fénypontok ide-oda járnak. Nem fog menni, és a 40. lapból tudod, miért.</p>
  <span class="folio">51</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Formáld az áramlást!">
  <div class="demo-head"><h3>Formáld az áramlást!</h3><span>húzd a görbe fogantyúit</span></div>
  <div class="demo" data-demo="strogatz-b">
    <div class="dcv"><canvas aria-label="Felül a húzható sebességgörbe, középen az egyenesen áramló fénypontok, alul a potenciáltáj"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész görbék">
        <button class="chip on" type="button" data-preset="ket">Két völgy</button>
        <button class="chip" type="button" data-preset="egy">Egy völgy</button>
        <button class="chip" type="button" data-preset="to">Halastó</button>
        <button class="chip" type="button" data-preset="fel">Félig stabil</button>
        <button class="chip" type="button" data-preset="nincs">Nincs megállás</button>
      </div>
      <div class="rowc"><label for="sh-c">eltolás</label><input id="sh-c" type="range" data-k="c" min="-1" max="1" step="0.02" value="0"><span class="val" data-v="c">0,00</span></div>
      <div class="rowc"><label for="sh-s">tempó</label><input id="sh-s" type="range" data-k="s" min="0.2" max="2" step="0.1" value="1"><span class="val" data-v="s">1,0</span></div>
      <div class="readout"><span>stabil: <b data-be>—</b></span><span>instabil: <b data-ki>—</b></span><span>leglassabb időállandó: <b data-tau>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany: jobbra tart. Kék: balra tart. Teli jel: stabil fixpont, üres: instabil. Alul a potenciál tája.</p>
  <span class="folio">52</span>
</section>
`,2);
}
