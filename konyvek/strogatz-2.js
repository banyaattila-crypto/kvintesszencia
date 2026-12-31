'use strict';
/* V. kötet, 2. fejezet: Áramlások az egyenesen. Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix,nyil}=ABRA;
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

/* 29. lap: négyféle fixpont */
const negyfele=(()=>{const L=[[x=>-x,'be','VONZÓ'],[x=>x,'ki','TASZÍTÓ'],[x=>x*x,'fel','FÉLIG STABIL'],[x=>x*x*x*1.3-.25*x,null,'']].slice(0,3);
 return svg('Három fixpont: vonzó, taszító és félig stabil',L.map(([f,t,c],i)=>{const x=14+155*i,g=folyam({f,a:-1,b:1,x:x+14,w:112,y0:88,m:42,fx:[[0,t]],ny:[-.6,.6]});return doboz(x,142)+cim(x+8,c)+g.s}).join(''))})();

/* 30. lap: növekedés a határig */
const pont=(()=>{const f=n=>2*n*(1-n),g=folyam({f,a:0,b:1.13,x:34,w:182,y0:104,m:118,fx:[[0,'ki'],[1,'be']],ny:[.3,.7,1.08]}),Y=n=>132-n*68;
 return svg('Balra a szaporulat a létszám szerint, jobbra a létszám az idő múlásával',`${doboz(14,219)}${doboz(247,219)}${cim(26,'SZAPORULAT')}${cim(259,'LÉTSZÁM AZ IDŐBEN')}${vonal(`M${g.X(.5)} 104V45`,K,1,'stroke-dasharray:2 3')}${g.s}${fl(g.X(.5),40,'évi 125','middle')}${ft(g.X(.5),118,'500','middle')}${ft(g.X(1)-6,118,'1000','end')}${fl(226,97,'N','end')}
 <path class="fax faxa" d="M266 132H460"/><path class="fax faxa" d="M266 138V34"/>${vonal('M266 64H456',V,1.2,'stroke-dasharray:4 3')}${idok({f:n=>.5*n*(1-n),kezd:[.05,.6,1.35],T:16,x:266,w:186,Y,ylo:30,yhi:134})}${fl(272,42,'N')}${ft(458,60,'K = 1000','end')}${[4,8,12].map(t=>ft(266+186*t/16,140,t,'middle')).join('')}${ft(462,128,'év','end')}`)})();

/* 31. lap: küszöb */
const kf=x=>x*(1-x)*(x-.3);
const kuszob=(()=>{const g=folyam({f:kf,a:0,b:1.06,x:34,w:182,y0:92,m:520,fx:[[0,'be'],[.3,'ki'],[1,'be']],ny:[.15,.65]}),Y=n=>132-n*76;
 return svg('Balra a küszöbös modell sebességgörbéje, jobbra a megoldások: a küszöb alatt kihalás, fölötte telített tó',`${doboz(14,219)}${doboz(247,219)}${cim(26,'HÁROM FIXPONT')}${cim(259,'KÉT SORS')}${g.s}${fl(g.X(0)+2,114,'0','middle')}${fl(g.X(.3),114,'0,3','middle')}${fl(g.X(1)-8,110,'1','end')}
 <path class="fax faxa" d="M266 132H460"/><path class="fax faxa" d="M266 138V34"/>${vonal(`M266 ${Y(.3)}H456`,V,1.2,'stroke-dasharray:4 3')}${idok({f:kf,kezd:[.1,.2,.28,.32,.4,.6,1.2],T:40,x:266,w:186,Y,ylo:30,yhi:134,szin:k=>k<.3?K:A})}${ft(458,Y(.3)-5,'küszöb','end')}${fl(272,42,'x')}`)})();

/* 32. lap: gyors és lassú megnyugvás */
const lassu=(()=>{const Y=v=>132-v*96,e=sor(0,10,100,t=>[t,Math.exp(-t)]),k=sor(0,10,100,t=>[t,1/Math.sqrt(1+2*t)]),X=q=>52+q[0]*38,y=q=>Y(q[1]);
 return svg('Az exponenciális lecsengés gyorsan nullához ér, a köbös egyenleté tíz időegység után is 0,22',`${doboz(14,452,8,134)}<path class="fax faxa" d="M52 132H456"/><path class="fax faxa" d="M52 138V20"/>${vonal(ut(e,X,y),V,2)}${vonal(ut(k,X,y),A,2)}${fl(64,124,'ẋ = −x')}${fl(170,72,'ẋ = −x³')}${fl(424,Y(.218)-8,'0,22','end')}${[1,5,10].map(t=>ft(52+38*t,141,t,'middle')).join('')}${ft(458,126,'idő','end')}${fl(58,26,'eltérés')}`)})();

/* 33. lap: kiürülő tartály és robbanás */
const egyert=(()=>{const X=t=>30+t*11.4,Y=h=>132-h*78,X2=t=>266+t*150;
 const ur=t0=>sor(0,16,160,t=>[t,t<t0?(.1*(t0-t))**2:0]);
 return svg('Balra három tartály, amely más-más időben ürült ki, jobbra egy megoldás, amely véges idő alatt végtelenné válik',`${doboz(14,219)}${doboz(247,219)}${cim(26,'MELYIK VOLT TELE?')}${cim(259,'VÉGTELEN, VÉGES IDŐ ALATT')}<path class="fax faxa" d="M24 132H226"/><path class="fax faxa" d="M30 138V34"/>${[6,8.5,11].map((t,i)=>vonal(ut(ur(t),q=>X(q[0]),q=>Y(q[1])),[A,K,V][i],1.8)).join('')}${fl(36,42,'h')}${fl(216,122,'üres','end')}
 <path class="fax faxa" d="M260 132H460"/><path class="fax faxa" d="M266 138V34"/>${vonal('M416 34V138',K,1.1,'stroke-dasharray:3 3')}${vonal(ut(sor(0,.905,120,t=>[t,1/(1-t)]),q=>X2(q[0]),q=>132-q[1]*9),V,2)}${fl(272,42,'x')}${fl(422,126,'t = 1')}`)})();

/* 34. lap: ajtócsukó */
const ajto=(()=>{const megy=m=>megold(s=>[s[1],(-s[1]-s[0])/m],[1,0],.01,1400,10),X=(p)=>(q,i)=>0,Y=v=>78-v*52;
 const g=(m,sz,w)=>{const p=megy(m);return vonal('M'+p.map((s,i)=>`${(52+400*i/(p.length-1)).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),sz,w)};
 return svg('Két ajtó: az erősen csillapított túllendülés nélkül záródik, a nehéz többször átlendül',`${doboz(14,452,8,134)}<path class="fax faxa" d="M52 78H458"/><path class="fax faxa" d="M52 138V16"/>${g(2,K,1.5)}${g(.05,V,2.3)}${fl(60,98,'jó ajtócsukó')}${fl(196,114,'nehéz ajtó, gyenge fék')}${ft(458,92,'idő','end')}${fl(58,24,'nyitva')}${fl(46,82,'0','end')}`)})();

/* 35. lap: potenciál */
const VP=x=>x**4/4-1.3*x**3/3+.15*x*x;
const taj=(()=>{const X=x=>70+x*290,Y=v=>58-v*1900,p=sor(-.1,1.2,140,x=>[x,VP(x)]).filter(q=>Y(q[1])>16),go=(x,c)=>`<circle cx="${X(x).toFixed(1)}" cy="${(Y(VP(x))-7).toFixed(1)}" r="6.5" style="fill:${c};stroke:#3a2c1c;stroke-width:1.1"/>`;
 return svg('A halastó potenciálja: sekély völgy a kihalásnál, gát a küszöbnél, mély völgy a telített tónál',`${doboz(14,452,8,136)}<path d="${ut(p,q=>X(q[0]),q=>Y(q[1]))}L${X(p.at(-1)[0])} 144H${X(p[0][0])}Z" class="fimg" style="opacity:.32;stroke:none"/>${vonal(ut(p,q=>X(q[0]),q=>Y(q[1])),'stroke:#856022',2.2)}${go(0,'#8c1d1d')}${go(1,'#8c1d1d')}${go(.3,'#fbf7ec')}${fl(X(0),84,'kihalás','middle')}${fl(X(.3),30,'küszöb','middle')}${fl(X(1),138,'telített tó','middle')}${nyil(X(.52),Y(VP(.52))-12,1)}${nyil(X(.17),Y(VP(.17))-12,-1)}`)})();

/* 36. lap: Euler-lépések */
const euler=(()=>{const P=(dt,n)=>{let x=1,o=[[0,1]];for(let i=1;i<=n;i++){x-=dt*x;o.push([i*dt,x])}return o};
 const panel=(x0,c,dt,n,T,Y)=>{const X=q=>x0+18+184*q[0]/T,p=P(dt,n);return`${doboz(x0,219)}${cim(x0+12,c)}<path class="fax faxa" d="M${x0+12} ${Y(0)}H${x0+212}"/>${vonal(ut(sor(0,T,80,t=>[t,Math.exp(-t)]),X,q=>Y(q[1])),A,3,'opacity:.75')}${vonal(ut(p,X,q=>Y(q[1])),V,1.4)}${p.map(q=>`<circle class="fdot" cx="${X(q).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="2.8"/>`).join('')}`};
 return svg('Euler-lépések az ẋ = −x egyenletre: fél időegységgel jó, két és fél időegységgel egyre nagyobbat ugrik',panel(14,'LÉPÉS: 0,5',.5,10,5,v=>126-v*86)+panel(247,'LÉPÉS: 2,5',2.5,5,12.5,v=>90-v*5.6))})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="2. fejezet · Áramlások az egyenesen">
  <p class="kicker">2. fejezet, áramlások az egyenesen</p>
  <h2>Egy görbe, benne az egész jövő</h2>
  <p class="dropcap">Vegyünk egy hosszú mozgójárdát, amely nem mindenhol egyformán halad. Van, ahol jobbra visz, van, ahol balra, és néhány ponton áll. Ha tudod, hol milyen gyors, azt is tudod, hová jutsz, bárhol lépsz rá.</p>
  <figure class="fig">${jarda}<figcaption>A görbe a járda sebessége. A tengely fölött jobbra visz, alatta balra. A teli pontok gyűjtenek, az üres szétszór.</figcaption></figure>
  <p>Az egyváltozós rendszer ilyen járda. Az $x$ a helyed, az $f(x)$ a sebesség azon a helyen.</p>
  <div class="formula">$$\dot x=f(x)$$</div>
  <p>Ebben a fejezetben egyetlen számot követünk. Lesz belőle vízszint, halállomány és egy ajtó szöge. Megoldóképlet alig kell. Azt nézzük, hol metszi a görbe a tengelyt, és melyik oldalon fut.</p>
  <span class="folio">27</span>
</section>

<section class="pg chap" data-name="2.1 · Olvasás a görbéről">
  <p class="kicker">2.1, geometria számolás helyett</p>
  <h2>Mikor telik meg a tartály?</h2>
  <p class="dropcap">Egy tartályba egyenletesen folyik a víz, az alján pedig egy nyíláson távozik. Minél magasabb a vízszint, annál erősebben ömlik ki. A szint változása percenként</p>
  <div class="formula">$$\dot h=0{,}3-0{,}2\sqrt h$$</div>
  <figure class="fig">${tartaly}<figcaption>Balra a görbe, amelyről olvasunk. Jobbra, ami kijön belőle: üresen, félig telve vagy túltöltve indítva.</figcaption></figure>
  <p>Az egyenlet megoldható, de az eredmény az időt adja meg a szint függvényében, és azt nehéz megfordítani. A bal oldali rajzról viszont rögtön látszik minden. Alacsony szintnél a görbe pozitív, a víz emelkedik. Magasnál negatív, a víz süllyed. Köztük, $h=2{,}25$ méternél van az egyensúly.</p>
  <p>A görbe magassága az ütemet is megadja. Az üres tartály eleinte gyorsan telik, aztán egyre lassabban. Negyven perc múlva a végső szint 95 százalékánál jár, és a maradékra még sokáig várhatsz.</p>
  <p class="takeaway"><b>A módszer</b>Rajzold fel az $f$ görbét, jelöld meg a nulláit, és tegyél közéjük nyilakat az előjel szerint. Ennyi.</p>
  <span class="folio">28</span>
</section>

<section class="pg chap" data-name="2.2 · Fixpontok és stabilitás">
  <p class="kicker">2.2, fixpontok és stabilitás</p>
  <h2>Ami megáll, és ami meg is marad</h2>
  <p class="dropcap">Ahol a sebesség nulla, ott a rendszer nyugalomban marad. Ez a <i>fixpont</i>, jele $x^*,$ és $f(x^*)=0.$ A nyugalomból viszont kétféle van. A golyó a tál alján is áll, meg a gömb tetején is.</p>
  <figure class="fig">${negyfele}<figcaption>A nyilak a fixpont két oldalán döntenek. Félig teli jel: az egyik oldalról vonz, a másikról taszít.</figcaption></figure>
  <table class="mtab">
    <tr><th>Tőle balra</th><th>Tőle jobbra</th><th>A fixpont</th></tr>
    <tr><td>f pozitív</td><td>f negatív</td><td><b>stabil:</b> a kis zavar elhal</td></tr>
    <tr><td>f negatív</td><td>f pozitív</td><td><b>instabil:</b> a kis zavar megnő</td></tr>
    <tr><td>azonos előjel</td><td>azonos előjel</td><td><b>félig stabil:</b> az irány dönt</td></tr>
  </table>
  <p>A tartálynál a 2,25 méteres szint stabil. Ha belöttyintesz egy vödör vizet, a többlet lassan elfolyik. Ráadásul minden kezdőszintről ide jutunk, tehát <i>globálisan</i> is stabil. Ez ritkább, mint gondolnád. Hogy kicsit távolabb mi vár, azt a kis zavar nem mutatja meg, csak a teljes görbe.</p>
  <span class="folio">29</span>
</section>

<section class="pg chap" data-name="2.3 · Növekedés a határig">
  <p class="kicker">2.3, népesség</p>
  <h2>Hány hal fér el a tóban?</h2>
  <p class="dropcap">Telepíts 50 pontyot egy üres tóba. Ha évente 50 százalékos ütemben szaporodnának megállás nélkül, tíz év múlva több mint hétezer lenne belőlük. A tó azonban csak ezret tart el, és ahogy telik, egyre kevesebb az élelem.</p>
  <div class="formula">$$\dot N=rN\left(1-\frac NK\right),\qquad r=0{,}5,\quad K=1000$$</div>
  <figure class="fig">${pont}<figcaption>A szaporulat fordított parabola. A csúcsa félúton van, ezért a létszám görbéje S alakú.</figcaption></figure>
  <p>Két fixpont van. Az $N=0$ instabil, néhány hal már elindítja a növekedést. Az $N=K$ stabil, ide tart minden, ami nem nulláról indul. Az 50 pontyból 5,9 év alatt lesz 500, tíz év után 887.</p>
  <p>A szaporulat a félig telt tóban a legnagyobb, évi 125 hal. A tele tóból alig jön új.</p>
  <p class="takeaway"><b>Mennyire hihető?</b>Verhulst 1838-as modellje élesztőnél és baktériumnál jól bevált, a bonyolult életű rovaroknál nem. Karikatúra: a lényeget eltalálja, a részletekért ne kérd számon.</p>
  <span class="folio">30</span>
</section>

<section class="pg chap" data-name="2.3 · A küszöb">
  <p class="kicker">2.3, küszöb a tóban</p>
  <h2>Amikor a kevés már semmi</h2>
  <p class="dropcap">Sok állatnál a túl kis létszám is baj. Nem találnak párt, nem tudnak rajban védekezni. A létszámot a tó befogadóképességéhez mérjük, a küszöb legyen 30 százalék.</p>
  <div class="formula">$$\dot x=x\,(1-x)\,(x-0{,}3)$$</div>
  <figure class="fig">${kuszob}<figcaption>Balra a görbe, jobbra hét indítás. A 0,28-ról és a 0,32-ről induló tó sokáig alig különbözik.</figcaption></figure>
  <p>Most három fixpont van. A tele tó stabil, de az üres is az. Köztük a küszöb instabil, és ez a pont dönt mindenről. Ami alatta van, kihal, ami fölötte, megtelik.</p>
  <p>Ezért veszélyes a „kicsit többet halászunk”. A tele tó a kis zavart mindig kiheveri, egy nagyot viszont nem. Ha egyszer a küszöb alá kerül, hiába hagyják békén. A stabil itt csak <i>lokálisan</i> stabil.</p>
  <p class="takeaway"><b>A vízválasztó</b>Az instabil fixpontot a gyakorlatban sosem látod, mert semmi nem áll meg rajta. Attól még ő a határ.</p>
  <span class="folio">31</span>
</section>

<section class="pg chap" data-name="2.4 · Milyen gyorsan nyugszik meg?">
  <p class="kicker">2.4, lineáris stabilitásvizsgálat</p>
  <h2>Milyen gyorsan nyugszik meg?</h2>
  <p class="dropcap">A nyilak megmondják, visszatér-e a rendszer. Azt nem, hogy mennyi idő alatt. Ehhez a görbe meredeksége kell. Közelről minden sima görbe egyenes, a fixpontnál is.</p>
  <p>Legyen $\eta$ a kis eltérés a fixponttól. A sebessége elsőrendben az eltérés és a meredekség szorzata:</p>
  <div class="formula">$$\dot\eta\approx f'(x^*)\,\eta\quad\Longrightarrow\quad \eta(t)\approx\eta_0\,e^{f'(x^*)\,t}$$</div>
  <p>Negatív meredekségnél az eltérés elhal, pozitívnál nő. A $\tau=1/|f'(x^*)|$ az időállandó. Ennyi idő alatt csökken az eltérés az $e$-ed részére, 37 százalékra. Három időállandó után 5 százalék marad.</p>
  <p><b>Példa.</b> A tartálynál $f'(h)=-0{,}1/\sqrt h,$ a 2,25 méteres szinten ez $-1/15.$ Az időállandó tehát 15 perc. Ha 20 centit ráöntesz, negyedóra múlva a becslés szerint 7,4 centi marad belőle, a pontos számítás szerint 7,5.</p>
  <figure class="fig">${lassu}<figcaption>Mindkettő a nullához tart. Ahol a meredekség nulla, ott nincs időállandó, és a megnyugvás vontatott.</figcaption></figure>
  <p>Ha $f'(x^*)=0,$ a módszer nem mond semmit. Ilyenkor a görbe alakja dönt, tehát vissza a rajzhoz.</p>
  <span class="folio">32</span>
</section>

<section class="pg chap" data-name="2.5 · Mikor biztos a jövő?">
  <p class="kicker">2.5, létezés és egyértelműség</p>
  <h2>Mikor biztos a jövő?</h2>
  <p class="dropcap">Eddig szó nélkül elfogadtuk, hogy minden pontból pontosan egy út vezet tovább. Többnyire így is van. De ennek feltétele van.</p>
  <figure class="fig">${egyert}<figcaption>Balra három tartály, amely különböző időpontban ürült ki. Jobbra egy megoldás, amely t = 1-nél a végtelenbe szökik.</figcaption></figure>
  <p><b>Elveszett múlt.</b> Zárd el a csapot, és hagyd leürülni a tartályt: $\dot h=-c\sqrt h.$ Ha este üresen találod, nem tudod megmondani, mikor folyt ki belőle az utolsó csepp. Az üres állapotba sok múlt fut be. Az idő irányát megfordítva ez azt jelenti, hogy egy állapotból sok jövő indul. A gyökfüggvény a nullánál végtelenül meredek, ez okozza a bajt.</p>
  <p><b>Véget érő jövő.</b> Az $\dot x=x^2$ egyenletnél a növekedés önmagát gyorsítja. Az $x_0=1$ pontból induló megoldás $x=1/(1-t),$ és $t=1$-nél már nincs hol folytatni.</p>
  <p class="takeaway"><b>A biztosíték</b>Ha $f$ és a deriváltja is folytonos, minden pontból egyetlen megoldás indul. Azt a tétel nem ígéri, hogy örökké tart.</p>
  <span class="folio">33</span>
</section>

<section class="pg chap" data-name="2.6 · Miért nincs rezgés?">
  <p class="kicker">2.6, a rezgés lehetetlensége</p>
  <h2>A jó ajtó nem lendül vissza</h2>
  <p class="dropcap">Egyetlen változóval nem lehet rezegni. Tegyük fel, hogy mégis. Akkor a pont jobbra halad át egy helyen, később balra ugyanott. Azon a helyen viszont a járda sebessége egyetlen szám, nem lehet egyszer pozitív, máskor negatív.</p>
  <p>Ezért minden megoldás vagy végig nő, vagy végig csökken, vagy áll. Vagy fixponthoz tart, vagy minden határon túl szalad.</p>
  <figure class="fig">${ajto}<figcaption>Ugyanaz a rugó és fék, két különböző tömeg. A tehetetlenség hozza vissza a lengést.</figcaption></figure>
  <p>Az inga persze leng. Annak két változója van, hely és sebesség. Az automata ajtócsukóban az olaj fékje olyan erős, hogy a tehetetlenség alig számít. A mozgásegyenletből kiesik a gyorsulás, és egyváltozós rendszer marad:</p>
  <div class="formula">$$m\ddot x+b\,\dot x=F(x)\quad\xrightarrow{\;m\ddot x\,\approx\,0\;}\quad \dot x=\frac{F(x)}b$$</div>
  <p>Rugóerőnél, amikor $F=-kx,$ a határ pontosan megadható. Túllendülés csak akkor van, ha $4mk>b^2.$</p>
  <span class="folio">34</span>
</section>

<section class="pg chap" data-name="2.7 · Völgyek és gátak">
  <p class="kicker">2.7, potenciál</p>
  <h2>Völgyek és gátak</h2>
  <p class="dropcap">Ugyanaz az egyenlet tájként is lerajzolható. Olyan $V$ dombvonal kell, amelynek a lejtése adja a sebességet. A pont ezen csúszik lefelé, mint egy kavics a nedves agyagon. Lendülete nincs, csak iránya.</p>
  <div class="formula">$$f(x)=-\frac{dV}{dx}\quad\Longrightarrow\quad \frac{dV}{dt}=-f(x)^2\le 0$$</div>
  <figure class="fig">${taj}<figcaption>A küszöbös halastó tája. A völgyek a stabil, a dombtető az instabil fixpont.</figcaption></figure>
  <p>A jobb oldali képlet a láncszabályból jön, és azt mondja, hogy a magasság sosem nő. A pont mindig lefelé megy, és a völgy alján áll meg. A stabil fixpont völgy, az instabil dombtető.</p>
  <p>A táj többet mutat, mint a nyilak. Az is látszik rajta, mennyire <i>biztonságos</i> egy állapot az ismétlődő, véletlen zavarokkal szemben. A telített tó völgyéből a gát 0,037 magas, az üres tóéból csak 0,0038. A különbség körülbelül tízszeres. A tele tavat nehéz tönkretenni, az üreset jóval könnyebb újraéleszteni.</p>
  <p class="takeaway"><b>Melyiket használd?</b>Amelyik kényelmesebb. A sebességgörbe nullái a táj vízszintes pontjai, a tartalom ugyanaz.</p>
  <span class="folio">35</span>
</section>

<section class="pg chap" data-name="2.8 · Lépésről lépésre a géppel">
  <p class="kicker">2.8, számítógépes megoldás</p>
  <h2>Lépésről lépésre a géppel</h2>
  <p class="dropcap">A gép nem lát görbét, csak lépni tud. Megkérdezi, milyen gyors a járda a lába alatt, egy kis ideig így halad, aztán újra kérdez. Ez az <i>Euler-módszer</i>:</p>
  <div class="formula">$$x_{n+1}=x_n+f(x_n)\,\Delta t$$</div>
  <figure class="fig">${euler}<figcaption>Az ẋ = −x egyenlet x = 1-ről. Arany: a pontos megoldás. Vörös: az Euler-lépések. A jobb oldali kép függőlegesen összenyomott.</figcaption></figure>
  <p>Ha a lépés túl nagy, a gép átlép a fixponton, és ott is rezgést mutat, ahol nem lehet. A $\dot x=-x$ esetén 2 fölött már el is száll. Jobb, ha lépés közben többször kérdez. A negyedrendű Runge–Kutta-módszer négyszer teszi, és ezek súlyozott átlagával lép.</p>
  <table class="mtab">
    <tr><th>Lépésköz</th><th>Euler hibája</th><th>Runge–Kutta hibája</th></tr>
    <tr><td>0,5</td><td class="n">0,0135</td><td class="n">0,000058</td></tr>
    <tr><td>0,25</td><td class="n">0,0055</td><td class="n">0,0000037</td></tr>
    <tr><td>0,125</td><td class="n">0,0025</td><td class="n">0,00000024</td></tr>
  </table>
  <p>A táblázat az $\dot x=x(1-x)$ egyenletre készült, $x_0=0{,}1,$ $t=4.$ Fele akkora lépésközzel az Euler hibája nagyjából feleződik, a másiké tizenhatodára esik. A könyv ábráit is ez a módszer számolja. Ha egy szoftver rezgést mutat, először a lépésközt nézd meg, és csak utána a szerkezetet.</p>
  <span class="folio">36</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva">
  <p class="kicker">2. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Két görbe metszése.</b> Hol nyugszik meg az $\dot x=e^{-x}-x$ rendszer? A különbséget felesleges ábrázolni. Rajzold fel külön az $e^{-x}$ és az $x$ görbéjét. Az egyik végig csökken, a másik végig nő, tehát egyszer metszik egymást. A metszéspont $x^*\approx0{,}567.$ Tőle balra az $e^{-x}$ a nagyobb, a sebesség pozitív, jobbra negatív. Stabil. A meredekség −1,567, az időállandó 0,64.</li>
    <li><b>A küszöb ellenőrzése.</b> A tó egyenlete kifejtve $f(x)=-x^3+1{,}3x^2-0{,}3x,$ a deriváltja $-3x^2+2{,}6x-0{,}3.$ A három fixpontban $f'(0)=-0{,}3,$ $f'(0{,}3)=0{,}21$ és $f'(1)=-0{,}7.$ Tehát stabil, instabil, stabil. A tele tó több mint kétszer olyan gyorsan áll helyre, mint ahogy az üres tóból a néhány betévedt hal eltűnik.</li>
    <li><b>Ha a meredekség nulla.</b> Milyen az $\dot x=x^2$ fixpontja az origóban? A derivált ott 0, a lineáris vizsgálat nem dönt. A görbe viszont mindkét oldalon pozitív, balról érkezünk, jobbra távozunk. Félig stabil. A természetben ez ritka, mert a legkisebb eltolás is megszünteti vagy kettéválasztja. Erről szól a következő fejezet.</li>
  </ol>
  <p class="takeaway"><b>Sorrend</b>Előbb a rajz, aztán a derivált, végül a szám. Ha a rajz és a derivált ellentmond, valamelyik hibás.</p>
  <span class="folio">37</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 2. fejezet">
  <p class="kicker">2. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Olvasás.</b> Ahol $f$ pozitív, az $x$ nő, ahol negatív, csökken, ahol nulla, ott fixpont van.</li>
    <li><b>Stabilitás.</b> Csökkenő átmetszés stabil, növekvő instabil. Az instabil pont vízválasztó.</li>
    <li><b>Időállandó.</b> $\tau=1/|f'(x^*)|.$ Három időállandó után az eltérés 5 százaléka marad.</li>
    <li><b>Nincs rezgés.</b> Az egyenesen a pont nem fordulhat vissza, mert egy helyen csak egy sebesség van.</li>
    <li><b>Táj.</b> A potenciálon a pont mindig lefelé csúszik. A völgy stabil, a dombtető instabil.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A tartály csapját kétszer akkorára nyitod: $\dot h=0{,}6-0{,}2\sqrt h.$ Hányszorosára nő az egyensúlyi szint? Miért nem kétszeresére?</li>
      <li>A teli pontytóból évente 100 halat kifognak: $\dot N=0{,}5\,N(1-N/1000)-100.$ Hol lesznek a fixpontok, és mi történik évi 130 halnál?</li>
      <li>Rajzolj olyan görbét, amelynek két szomszédos fixpontja is stabil. Miért nem sikerül, ha a görbe folytonos?</li>
    </ol>
  </div>
  <span class="folio">38</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (2. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Itt te írod az egyenletet, rajzolva. Fogd meg a görbe valamelyik kerek fogantyúját, és húzd fel vagy le. A járda azonnal az új szabály szerint viszi a fénypontokat, és alul a táj is átalakul.</p>
  <ol class="steps">
    <li><b>Egy völgy.</b> Bárhonnan indulnak, a pontok ugyanoda érnek. Húzd meredekebbre a görbét a fixpontnál, és gyorsabban gyűlnek össze.</li>
    <li><b>Két völgy.</b> A középső, üres jel a vízválasztó. Nézd meg, melyik pont merre dől el tőle.</li>
    <li><b>Halastó.</b> A gát és a két völgy mélysége nem egyforma, ahogy a 35. lapon sem.</li>
    <li><b>Félig stabil.</b> Told meg egy hajszálnyit az eltolás csúszkáját. Az egyik irányban eltűnik a fixpont, a másikban kettő lesz belőle.</li>
    <li><b>Nincs megállás.</b> A görbe végig pozitív, minden pont jobbra tart. Hol lassulnak le mégis?</li>
  </ol>
  <p class="takeaway"><b>Próbáld meg elrontani</b>Rajzolj olyan görbét, amelytől a fénypontok ide-oda járnak. Nem fog menni, és a 34. lapból tudod, miért.</p>
  <span class="folio">39</span>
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
  <span class="folio">40</span>
</section>
`,2);
}
