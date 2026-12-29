'use strict';
/* V. kötet, 3. fejezet: Bifurkációk. Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix,nyil,FOK}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
/* egyensúlyi ág: p = [[paraméter, x, stabil?],…]; a stabil rész folytonos, az instabil szaggatott */
const ag=(p,X,Y,sz=V)=>{let o='',i=0;while(i<p.length-1){let j=i+1;while(j<p.length-1&&p[j][2]===p[i+1][2])j++;const q=p.slice(i,j+1);o+=vonal(ut(q,v=>X(v[0]),v=>Y(v[1])),p[i+1][2]?sz:K,p[i+1][2]?2.3:1.5,p[i+1][2]?'':SZ);i=j}return o};
/* rúd rugalmas csuklón, x0 a talppont, fi a dőlés fokban */
const rud=(x0,y0,L,fi,teher)=>{const x=x0+L*Math.sin(fi*FOK),y=y0-L*Math.cos(fi*FOK),t=teher;return`<path d="M${x0-16} ${y0+5}H${x0+16}" style="stroke:#3a2c1c;stroke-width:2.4"/><path d="M${x0} ${y0}L${x.toFixed(1)} ${y.toFixed(1)}" style="stroke:#856022;stroke-width:5;stroke-linecap:round"/><path d="M${x0+9} ${y0-1}a9 9 0 1 0 -7 7a6.5 6.5 0 1 0 -5 -9" style="fill:none;stroke:#8c1d1d;stroke-width:1.5"/>${t?`<path class="fa1" d="M${x.toFixed(1)} ${(y-t-3).toFixed(1)}V${(y-4).toFixed(1)}" style="stroke-width:${1+t/12}"/>`:''}`};

/* 29. lap */
const nyito=svg('Ugyanaz a rúd három teherrel: a kritikus teher alatt egyenes, fölötte oldalra dől',[[0,12,'KIS TEHER'],[0,22,'KRITIKUS TEHER'],[52,32,'NAGYOBB TEHER']].map(([f,t,c],i)=>{const x=14+155*i;return doboz(x,142)+cim(x+8,c)+(i===2?`<g style="opacity:.28">${rud(x+71,128,62,-f,0)}</g>`:'')+rud(x+71,128,62,f,t)}).join(''));

/* 30. lap: halászat */
const S=x=>x*(1-x);
const halasz=(()=>{const X=v=>32+v*176,Y=v=>112-v*250,g=(h,sz)=>vonal(ut(sor(0,1,80,x=>[x,S(x)-h]).filter(q=>Y(q[1])<140),q=>X(q[0]),q=>Y(q[1])),sz,1.9),r=.12,s=Math.sqrt(1-4*r),X2=h=>268+h*600,Y2=x=>132-x*88;
 const p=sor(0,1,100,x=>[S(x),x,x>.5]);
 return svg('Balra a tó sebességgörbéje növekvő halászattal lejjebb csúszik, jobbra a két fixpont összeér és eltűnik',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A GÖRBE LEJJEBB CSÚSZIK')}${cim(259,'BIFURKÁCIÓS DIAGRAM')}${teng(24,226,112,138,32,32)}${g(r,A)}${g(.25,V)}${g(.32,K)}${fix(X((1-s)/2),112,'ki')}${fix(X((1+s)/2),112,'be')}${fix(X(.5),112,'fel')}${fl(120,58,'60','middle')}${fl(120,104,'125','middle')}${fl(120,140,'160','middle')}${ft(226,106,'létszám','end')}
 ${teng(262,460,132,138,32,268)}${ag(p,X2,Y2)}${fix(X2(.25),Y2(.5),'fel')}${ft(X2(.25)-9,Y2(.5)+3,'125','end')}${ft(300,64,'stabil')}${ft(300,106,'instabil')}${ft(460,142,'halászat','end')}${fl(274,40,'N')}`)})();

/* 31. lap: a lassú összeomlás */
const omlik=(()=>{const f=h=>s=>[s[0]<=0?0:.5*s[0]*(1-s[0])-h],X=t=>50+t*6.4,Y=v=>130-v*100,g=(h,sz,w)=>{const q=[];megold(f(h),[1],.05,1240,8).some((s,i)=>{q.push([i*.4,Math.max(0,s[0])]);return s[0]<=0});return vonal(ut(q,v=>X(v[0]),v=>Y(v[1])),sz,w)};
 return svg('A halállomány az években: évi 100 halnál megáll 724-nél, évi 130-nál hosszú tétovázás után összeomlik, évi 150-nél hamarabb',`${doboz(14,452,8,134)}${teng(46,458,130,136,16,50)}${g(.1,A,2)}${g(.13,V,2.4)}${g(.15,K,1.7)}${vonal(`M50 ${Y(.5)}H446`,K,1,'stroke-dasharray:2 4')}${fl(440,Y(.724)-6,'évi 100','end')}${fl(332,122,'évi 130')}${fl(82,118,'évi 150')}${ft(46,Y(1)+3,'1000','end')}${ft(46,Y(.5)+3,'500','end')}${[20,40,60].map(t=>ft(X(t),140,t,'middle')).join('')}${ft(458,124,'év','end')}`)})();

/* 32. lap: átváltás */
const valt=(()=>{const Y=v=>120-v*52,X=r=>40+r*88,X2=r=>273+r*44;
 return svg('Balra a lézer fénye a pumpálás függvényében: a küszöbig nulla, utána egyenletesen nő. Jobbra a járvány: egyes reprodukciós szám fölött marad fenn',`${doboz(14,219)}${doboz(247,219)}${cim(26,'LÉZER')}${cim(259,'JÁRVÁNY')}${teng(32,226,120,138,32,40)}${ag(sor(0,1,10,r=>[r,0,true]),X,Y)}${ag(sor(1,2,10,r=>[r,0,false]),X,Y)}${ag(sor(1,2,10,r=>[r,1.3*(r-1),true]),X,Y)}${ft(X(1),134,'küszöb','middle')}${fl(48,42,'fény')}${ft(226,114,'pumpálás','end')}
 ${teng(265,460,120,138,32,273)}${ag(sor(0,1,10,r=>[r,0,true]),X2,Y)}${ag(sor(1,4,10,r=>[r,0,false]),X2,Y)}${ag(sor(1,4,80,r=>[r,1.5*(1-1/r),true]),X2,Y)}${ft(X2(1),134,'R = 1','middle')}${fl(281,42,'fertőzöttek')}${ft(460,114,'R','end')}`)})();

/* 33. lap: két nyomaték */
const ketnyom=(()=>{const X=x=>268+x*80,Y=v=>132-v*46,g=(l,sz,w)=>vonal(ut(sor(0,2.3,80,x=>[x,l*Math.sin(x)]),q=>X(q[0]),q=>Y(q[1])),sz,w);
 return svg('Balra a rugalmas csuklós rúd, jobbra a visszahúzó és a döntő nyomaték a szög függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A SZERKEZET')}${cim(259,'KÉT NYOMATÉK')}<path d="M110 128V44" style="stroke:#3a2c1c;stroke-width:1;stroke-dasharray:3 4"/>${rud(110,128,72,38,26)}<path d="M110 92A36 36 0 0 1 132 99" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/>${fl(119,84,'x')}${fl(163,52,'P')}${fl(142,108,'L')}${fl(74,122,'c')}
 ${teng(262,460,132,138,32,268)}${vonal(`M268 132L${X(2.1)} ${Y(2.1)}`,V,2)}${g(.7,K,1.4)}${g(1.5,A,2.2)}${fix(X(1.4957),Y(1.4957),'be')}${fix(268,132,'ki')}${fl(X(1.72)-6,50,'rugó','end')}${fl(460,88,'λ = 1,5','end')}${fl(440,122,'λ = 0,7','end')}${ft(460,142,'szög','end')}`)})();

/* 34. lap: villa */
const rl=x=>x/Math.sin(x),rs=(l,x)=>l*Math.cos(x)<1;
const villa=(()=>{const X=l=>32+l*92,Y=x=>84-x/FOK*.42,agp=j=>[[1,0,true],...sor(.02,1.9,90,x=>[rl(x),j*x,true])].filter(q=>q[0]<2.05),X2=x=>356+x*45,U=(l,m)=>vonal(ut(sor(-2.1,2.1,90,x=>[x,x*x/2-l*(1-Math.cos(x))]).filter(q=>m(q[1])>32),q=>X2(q[0]),q=>m(q[1])),l>1?V:A,2);
 return svg('Balra a villa alakú bifurkációs diagram, jobbra a potenciáltáj egyetlen völgye kettéválik',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A VILLA')}${cim(259,'A TÁJ')}${teng(26,228,84,138,32,32)}${ag(sor(0,1,10,l=>[l,0,true]),X,Y)}${ag(sor(1,2.05,10,l=>[l,0,false]),X,Y)}${ag(agp(1),X,Y)}${ag(agp(-1),X,Y)}${fl(X(1)-8,102,'λ = 1','end')}${ft(228,78,'teher','end')}${fl(38,42,'szög')}${ft(46,78,'egyenes')}${ft(226,64,'jobbra dőlt','end')}${ft(226,108,'balra dőlt','end')}
 ${U(.7,v=>92-v*42)}${U(1.8,v=>112-v*42)}${fl(356,84,'λ = 0,7','middle')}${fl(356,136,'λ = 1,8','middle')}`)})();

/* 35. lap: szubkritikus villa hiszterézissel */
const alatt=(()=>{const X=r=>302+r*560,Y=x=>78-x*50,g=j=>sor(0,1.17,120,x=>[x**4-x*x,j*x,x*x>.5]).filter(q=>q[0]<.25);
 return svg('Alulról induló villa: az instabil ágak visszahajlanak, és egy tartományban két állapot él egymás mellett',`${doboz(14,452,8,136)}${teng(28,458,78,138,18,302)}${ag(sor(-.48,0,8,r=>[r,0,true]),X,Y)}${ag(sor(0,.25,8,r=>[r,0,false]),X,Y)}${ag(g(1),X,Y)}${ag(g(-1),X,Y)}<path class="fak" d="M${X(0)+3} 74V${Y(1)+5}"/><path class="fak" d="M${X(-.25)-4} ${Y(.707)}V73"/>${nyil(X(-.1),78,1)}${nyil(X(.13),Y(1.06),1)}${nyil(X(-.08),Y(.956),-1)}${fl(X(0)+10,58,'ugrás ki')}${fl(X(-.25)-10,58,'ugrás vissza','end')}${ft(458,92,'teher','end')}${ft(X(0)+4,92,'kritikus')}${ft(X(-.25),92,'−1/4','middle')}`)})();

/* 36. lap: gyors átmenet, lassú csúszás */
const gyors=(()=>{const f=x=>1.5*Math.sin(x)-x,X=x=>240+x*80,Y=v=>78-v*62,e=.04,t=[[-.6,.8],[.35,-.75],[2.05,.75],[-2.05,-.6],[1,.85],[-1.7,.8]].map(q=>vonal(ut(megold(s=>[s[1],(f(s[0])-s[1])/e],q,.004,2400,8),s=>X(s[0]),s=>Y(s[1])),A,1.5)).join('');
 return svg('A sebesség és a szög síkján minden pálya függőlegesen rázuhan a görbére, majd azon lassan a fixpontig csúszik',`${doboz(14,452,8,136)}${teng(34,456,78,138,16,240)}${vonal(ut(sor(-2.25,2.25,120,x=>[x,f(x)]),q=>X(q[0]),q=>Y(q[1])).replace(/\s-?\d+\.\d(?=L|$)/g,m=>' '+Math.max(14,Math.min(138,+m)).toFixed(1)),V,2.2)}${t}${fix(X(1.4957),78,'be')}${fix(X(-1.4957),78,'be')}${fix(240,78,'ki')}${ft(456,92,'szög','end')}${fl(248,26,'sebesség')}`)})();

/* 37. lap: ferde rúd */
const ferde=(()=>{const X=l=>52+l*250,Y=x=>134-x/FOK*1.12,g=(d,sz)=>vonal(ut(sor(d*FOK,1.75,160,x=>[(x-d*FOK)/Math.sin(x),x]).filter(q=>q[0]<1.6&&Y(q[1])>14),q=>X(q[0]),q=>Y(q[1])),sz,2.1);
 return svg('A dőlés a teher függvényében tökéletes, két fokkal és tíz fokkal ferde rúdnál',`${doboz(14,452,8,136)}${teng(46,458,134,139,16,52)}${vonal(`M52 134H${X(1)}`,K,1.8,SZ)}${vonal(ut(sor(.001,1.75,90,x=>[rl(x),x]).filter(q=>Y(q[1])>14&&q[0]<1.6),q=>X(q[0]),q=>Y(q[1])),K,1.8,SZ)}${g(2,V)}${g(10,A)}${vonal(`M${X(1)} 134V20`,K,1,'stroke-dasharray:2 4')}${ft(X(1)+4,130,'P = Pkr')}${ft(458,128,'teher','end')}${fl(60,28,'szög')}${fl(X(.62),82,'10°-os ferdeség','middle')}${fl(X(.74),124,'2°','middle')}${fl(X(1.17),92,'tökéletes')}${ft(46,Y(45*FOK)+3,'45°','end')}${ft(46,Y(90*FOK)+3,'90°','end')}`)})();

/* 38. lap: átpattanó ív */
const ivp=x=>x-x*x*x;
const pattan=(()=>{const X=p=>356+p*190,Y=x=>84-x*36,p=sor(-1.28,1.28,160,x=>[ivp(x),x,3*x*x>1]).filter(q=>Math.abs(q[0])<.52),c=2/(3*Math.sqrt(3)),t=1/Math.sqrt(3),u=2/Math.sqrt(3);
 const iv=(y,s,sz)=>`<path d="M44 96L123 ${y}L202 96" style="fill:none;stroke:${sz};stroke-width:3.4;stroke-linejoin:round;${s}"/>`;
 return svg('Balra lapos rúdpár, amely teher alatt átpattan, jobbra a teher és a magasság S alakú görbéje az ugrásokkal',`${doboz(14,219)}${doboz(247,219)}${cim(26,'LAPOS ÍV')}${cim(259,'A TEHER HURKA')}${iv(68,'','#856022')}${iv(124,'opacity:.55;'+SZ,'#8c1d1d')}<path d="M36 104h16M194 104h16" style="stroke:#3a2c1c;stroke-width:2.4"/><circle cx="44" cy="96" r="4" fill="#3a2c1c"/><circle cx="202" cy="96" r="4" fill="#3a2c1c"/><path class="fa1" d="M123 36V62"/>${fl(131,46,'P')}${ft(82,96,'a','middle')}${ft(130,86,'h')}
 ${teng(255,462,84,138,32,356)}${ag(p,X,Y)}<path class="fak" d="M${X(c)} ${Y(t)+3}V${Y(-u)-5}"/><path class="fak" d="M${X(-c)} ${Y(-t)-3}V${Y(u)+5}"/>${ft(462,78,'teher','end')}${fl(362,40,'x')}${ft(X(c)-6,108,'átpattan','end')}${ft(X(-c)+6,64,'vissza')}`)})();

/* 39. lap: csúcs */
const csucs=(()=>{const X=r=>120+r*200,Y=h=>76-h*78,hc=r=>2*r/3*Math.sqrt(r/3),f=sor(0,1.55,80,r=>[r,hc(r)]).filter(q=>Y(q[1])>14),l=f.map(q=>[q[0],-q[1]]);
 return svg('A két csavar síkja: egy csúcsban összefutó két görbe között három, azokon kívül egy egyensúly van',`${doboz(14,452,8,136)}<path d="${ut([...f,...l.slice().reverse()],q=>X(q[0]),q=>Y(q[1]))}Z" class="fimg" style="opacity:.35;stroke:none"/>${teng(28,458,76,138,16,120)}${vonal(ut(f,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(l,q=>X(q[0]),q=>Y(q[1])),V,2.2)}<circle class="fdot" cx="120" cy="76" r="4"/>${fl(420,64,'három egyensúly','end')}${fl(196,32,'egy egyensúly')}${ft(458,90,'r: ívmagasság','end')}${ft(126,24,'h: teher')}${ft(112,90,'csúcs','end')}<path class="fak" d="M${X(.95)} 134V20"/>${ft(X(.95)-6,132,'ezen az úton pattan','end')}`)})();

/* 40. lap: hernyók */
const hernyo=(()=>{const k=10,X=x=>50+x*38,Y=v=>132-v*170,g=(r,sz,w,e)=>vonal(`M50 ${Y(r)}L${X(k)} 132`,sz,w,e),q=[[.6834,'be'],[2,'ki'],[7.3166,'be']];
 return svg('A madarak étvágyának görbéje és a szaporodás egyenese: három metszéspont, menedék, küszöb és járvány',`${doboz(14,452,8,136)}${teng(44,458,132,138,16,50)}${vonal(ut(sor(0,10.4,140,x=>[x,x/(1+x*x)]),v=>X(v[0]),v=>Y(v[1])),A,2.3)}${g(.5,V,2)}${g(.5595,K,1.2,SZ)}${g(.384,K,1.2,SZ)}${q.map(([x,t])=>fix(X(x),Y(x/(1+x*x)),t)).join('')}${fl(X(.6834)+2,Y(.466)-22,'menedék')}${fl(X(2)+8,Y(.4)-6,'küszöb')}${fl(X(7.3166),Y(.134)-10,'kitörés','middle')}${ft(120,126,'hernyók száma →')}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="3. fejezet · Bifurkációk">
  <p class="kicker">3. fejezet, bifurkációk</p>
  <h2>Egy csavar, amelyen minden múlik</h2>
  <p class="dropcap">Tegyél egy könyvet egy álló vonalzóra. Még egyet, és még egyet. Sokáig semmi sem történik, a vonalzó egyenes marad. Aztán egy újabb vékony füzet, és a vonalzó hirtelen kihajlik. A teher alig változott, a szerkezet viselkedése teljesen.</p>
  <figure class="fig">${nyito}<figcaption>Merev rúd, alul rugalmas csukló. A kritikus teher fölött már csak dőlve tud megállni, de hogy merre, azt egy lehelet dönti el.</figcaption></figure>
  <p>Eddig rögzített görbéket olvastunk. Most egy csavart is adunk melléjük, vagyis egy <i>paramétert</i>: terhet, halászatot, pumpálást. Ahogy tekerjük, a görbe elmozdul, és egyszer csak fixpontok tűnnek el, születnek, vagy szerepet cserélnek.</p>
  <div class="formula">$$\dot x=f(x,r)$$</div>
  <p>Ezt a fordulatot hívjuk <i>bifurkációnak</i>, azaz elágazásnak. A fejezet három alaptípust mutat be, és egy mérnöki kérdést jár körbe: miért nem figyelmeztet a baj?</p>
  <span class="folio">29</span>
</section>

<section class="pg chap" data-name="3.1 · Két fixpont összeér">
  <p class="kicker">3.1, nyereg–csomó bifurkáció</p>
  <h2>Mennyit szabad kihalászni?</h2>
  <p class="dropcap">Vissza a pontyos tóhoz, amely ezer halat tart el, és magától évi 50 százalékkal gyarapodna. Mostantól minden évben kifogunk belőle $H$ darabot, akármennyien vannak.</p>
  <div class="formula">$$\dot N=0{,}5\,N\left(1-\frac N{1000}\right)-H$$</div>
  <figure class="fig">${halasz}<figcaption>Balra évi 60, 125 és 160 hal. Jobbra ugyanez egy képen: folytonos a stabil, szaggatott az instabil egyensúly.</figcaption></figure>
  <p>A halászat lefelé tolja a parabolát. Két metszéspont közül a jobb oldali stabil, ez a tó állománya. A bal oldali a küszöb. Minél többet halászunk, annál közelebb kerülnek egymáshoz. Évi 125 halnál összeérnek, fölötte egyik sincs. Nincs hol megállni: a tó kiürül.</p>
  <p>A neve <i>nyereg–csomó bifurkáció</i>. Közelről mindig parabolát látunk, ezért az egyszerűsített alakja $\dot x=r-x^2.$</p>
  <p class="takeaway"><b>A csalóka rész</b>Évi 120 halnál még 600 hal él a tóban, szemre rendben van. Öttel több, és nincs többé egyensúly.</p>
  <span class="folio">30</span>
</section>

<section class="pg chap" data-name="3.1 · A baj előjele">
  <p class="kicker">3.1, a kritikus lelassulás</p>
  <h2>Van-e előjele az összeomlásnak?</h2>
  <p class="dropcap">Van, csak nem ott, ahol keresnéd. Nem a halak számát kell nézni, hanem azt, milyen gyorsan tér vissza az állomány egy kis zavar után.</p>
  <table class="mtab">
    <tr><th>Halászat, hal/év</th><th>Egyensúlyi állomány</th><th>Időállandó, év</th></tr>
    <tr><td>0</td><td class="n">1000</td><td class="n">2,0</td></tr>
    <tr><td>100</td><td class="n">724</td><td class="n">4,5</td></tr>
    <tr><td>120</td><td class="n">600</td><td class="n">10,0</td></tr>
    <tr><td>124</td><td class="n">545</td><td class="n">22,4</td></tr>
  </table>
  <p>Az állomány szelíden fogy, az időállandó viszont elszáll. A két fixpont közeledtével a görbe egyre laposabb a stabil pontnál, és a lapos görbe lassan húz vissza. Ez a <i>kritikus lelassulás</i>.</p>
  <figure class="fig">${omlik}<figcaption>Ezer halról indulva. Évi 100-nál megáll. Évi 130-nál a tó 55 év alatt ürül ki, és ebből 44 évet 700 és 300 között tölt.</figcaption></figure>
  <p>A határon túl még egy meglepetés vár. A fixpont eltűnt, de a helyén a görbe alig negatív, ezért a rendszer ott hosszan elidőz. Évtizedekig úgy tűnik, hogy csak lassú fogyásról van szó.</p>
  <p class="takeaway"><b>A tanulság</b>Ha egy rendszer egyre nehezebben heveri ki az apró zavarokat, közel járhat a határhoz, akármilyen jó az állapota.</p>
  <span class="folio">31</span>
</section>

<section class="pg chap" data-name="3.2–3.3 · Átváltás a küszöbön">
  <p class="kicker">3.2 és 3.3, transzkritikus bifurkáció</p>
  <h2>A lézer és a járvány közös képlete</h2>
  <p class="dropcap">Van, amikor a nulla mindig egyensúly. Ha nincs foton, nem lesz lézerfény, ha nincs beteg, nem lesz járvány. Ez a fixpont nem tűnhet el, de elveszítheti a stabilitását.</p>
  <figure class="fig">${valt}<figcaption>A küszöb alatt a nulla stabil. Fölötte instabil lesz, és egy új állapot veszi át a szerepét.</figcaption></figure>
  <p><b>Lézer.</b> Minden foton újabbakat vált ki a gerjesztett atomokból, közben sok kiszökik a tükrökön. Gyenge pumpálásnál a szökés győz. A küszöb fölött a sokszorozódás, és a lámpából lézer lesz. A fény saját magát fékezi, mert elhasználja a gerjesztést.</p>
  <p><b>Járvány.</b> Legyen $R$ az, hány embert fertőz meg egy beteg, amíg meggyógyul, és tegyük fel, hogy a betegség nem hagy védettséget. A betegek $i$ arányára, a gyógyulás idejével mérve:</p>
  <div class="formula">$$\frac{di}{d\tau}=(R-1)\,i-R\,i^2,\qquad i^*=1-\frac1R$$</div>
  <p>Ha $R<1,$ a járvány magától kihal. Ha $R=1{,}5,$ hosszú távon a népesség harmada beteg. A lézer egyenletének ugyanez az alakja, csak más betűkkel.</p>
  <p class="takeaway"><b>Átváltás, nem eltűnés</b>A két fixpont áthalad egymáson, és szerepet cserél. Az egyszerűsített alak: $\dot x=rx-x^2.$</p>
  <span class="folio">32</span>
</section>

<section class="pg chap" data-name="3.4 · A rúd egyenlete">
  <p class="kicker">3.4, a nyomott rúd</p>
  <h2>Két nyomaték párviadala</h2>
  <p class="dropcap">Vegyük a lehető legegyszerűbb nyomott szerkezetet: egy merev, $L$ hosszú rudat, alul $c$ merevségű rugalmas csuklóval, a tetején függőleges $P$ teherrel. Egyetlen szám írja le, a függőlegestől mért $x$ szög.</p>
  <figure class="fig">${ketnyom}<figcaption>Jobbra: a rugó egyenese és a teher szinuszgörbéje. Ahol metszik egymást, ott áll meg a rúd.</figcaption></figure>
  <p>Ha a rúd elmozdul, a rugó $c\,x$ nyomatékkal húzza vissza, a teher $PL\sin x$ nyomatékkal dönti tovább. Erős csillapításnál a szög sebessége a kettő különbségével arányos. Alkalmas időegységgel egyetlen paraméter marad:</p>
  <div class="formula">$$\dot x=\lambda\sin x-x,\qquad \lambda=\frac{PL}{c}=\frac{P}{P_{kr}}$$</div>
  <p>Az $x=0$ mindig egyensúly, a meredekség ott $\lambda-1.$ Ha $\lambda<1,$ a rugó az erősebb, és az egyenes állapot stabil. Ha $\lambda>1,$ a legkisebb kitérést is a teher nyeri meg. A kritikus teher tehát $P_{kr}=c/L.$</p>
  <p class="takeaway"><b>Mennyire valódi?</b>A folytonos rúdnál a rugó szerepét a hajlítási merevség veszi át. Két végén csuklós rúdra Euler képlete: $P_{kr}=\pi^2EI/L^2.$ Más a szám, de az elágazás típusa ugyanez.</p>
  <span class="folio">33</span>
</section>

<section class="pg chap" data-name="3.4 · A villa">
  <p class="kicker">3.4, villabifurkáció</p>
  <h2>Az egyenes út kettéágazik</h2>
  <p class="dropcap">A kritikus teher fölött az egyenes állapot nem szűnik meg, csak megállhatatlan lesz. Két oldalán egyszerre két új egyensúly születik: jobbra dőlt és balra dőlt. A rajz olyan, mint egy kétágú villa, és innen a neve is.</p>
  <figure class="fig">${villa}<figcaption>Jobbra a potenciáltáj: egy völgy, majd két völgy és köztük egy domb. A pont a dombról indul, és valamelyik völgybe gurul.</figcaption></figure>
  <table class="mtab">
    <tr><th>Teher, P / Pkr</th><th>1,01</th><th>1,05</th><th>1,10</th><th>1,50</th></tr>
    <tr><td>Dőlés</td><td class="n">14,0°</td><td class="n">30,8°</td><td class="n">42,9°</td><td class="n">85,7°</td></tr>
  </table>
  <p>A villa oldalra indul, függőleges érintővel. Egy százalék többletteher már 14 fokos dőlést okoz! A folytonos rúd sem kegyesebb. A rugalmas elmélet szerint a két végén csuklós rúdnál 1,5 százalék többlet elég ahhoz, hogy a közepe a hossz 11 százalékával kitérjen.</p>
  <p>A szerkezet szimmetrikus, a megoldás mégsem az. Az egyenlet nem tünteti ki sem a jobb, sem a bal oldalt, a rúdnak viszont választania kell. Ezt hívjuk <i>szimmetriasértésnek</i>. Az egyszerűsített alak: $\dot x=rx-x^3.$</p>
  <span class="folio">34</span>
</section>

<section class="pg chap" data-name="3.4 · A veszélyes villa">
  <p class="kicker">3.4, szubkritikus villabifurkáció</p>
  <h2>A jóindulatú és az alattomos</h2>
  <p class="dropcap">A mi rudunk jóindulatú: ha átlépi a határt, dől, de megáll. A nagy kitérés segít neki. Van, ahol éppen fordítva van: a nagyobb kitérés gyengít, és a szerkezet nem megáll, hanem elszalad.</p>
  <div class="formula">$$\dot x=rx+x^3-x^5$$</div>
  <figure class="fig">${alatt}<figcaption>Az ágak visszafelé indulnak, csak messze kint fordulnak meg. A nyilak a teher fel- és visszavételét követik.</figcaption></figure>
  <p>Az instabil ágak most a kritikus érték <i>alatt</i> vannak, és egyre szorosabbra zárják a biztonságos sávot. A −1/4 és a 0 között az egyenes állapot stabil ugyan, de egy nagyobb lökés átlendíti a küszöbön. A kritikus értéken pedig nem lassú dőlés jön, hanem ugrás.</p>
  <p>Visszafelé sem ugyanazon az úton jövünk. Hiába csökkented a terhet a kritikus alá, a rendszer kint marad, és csak −1/4-nél ugrik vissza. Ez a <i>hiszterézis</i>: a mai állapot a múlttól is függ.</p>
  <p class="takeaway"><b>Mérnökszemmel</b>A tengelyirányban nyomott vékony hengerhéj ilyen. Ezért tönkremegy jóval a számított kritikus teher alatt, és ezért kell a tervezésénél erősen csökkentett értékkel számolni.</p>
  <span class="folio">35</span>
</section>

<section class="pg chap" data-name="3.5 · Mikor hanyagolható el a tehetetlenség?">
  <p class="kicker">3.5, dimenziótlanítás</p>
  <h2>Mit jelent az, hogy „elég nagy”?</h2>
  <p class="dropcap">A rúdnál csendben elhagytuk a tehetetlenséget, mondván, hogy a csillapítás erős. De mihez képest erős? Egy newtonméter-másodperc se nem sok, se nem kevés. Csak azonos mértékegységű mennyiségeket lehet összemérni.</p>
  <p>A teljes egyenlet: $\Theta\ddot x+b\dot x=PL\sin x-c\,x,$ ahol $\Theta$ a tehetetlenségi nyomaték. Osszuk el $c$-vel, és mérjük az időt $T=b/c$ egységben:</p>
  <div class="formula">$$\varepsilon\,x''+x'=\lambda\sin x-x,\qquad \varepsilon=\frac{\Theta c}{b^2},\quad \lambda=\frac{PL}{c}$$</div>
  <p>Öt adatból kettő maradt. És megvan a válasz: a tehetetlenség akkor hanyagolható el, ha $\varepsilon\ll1,$ vagyis $b^2\gg\Theta c.$</p>
  <figure class="fig">${gyors}<figcaption>Hat indítás, ε = 0,04, λ = 1,5. Mindegyik szinte függőlegesen rázuhan a vörös görbére, és azon csúszik tovább.</figcaption></figure>
  <p>Marad egy zavaró kérdés. A teljes egyenletnek kezdeti sebesség is kell, az egyszerűsítettnek nem. Hová lett? A rajz megmutatja: a kezdeti sebességet a csillapítás egy pillanat alatt, nagyjából $\varepsilon$ idő alatt felemészti. Az egyszerűsített egyenlet csak ezután érvényes.</p>
  <p class="takeaway"><b>A módszer haszna</b>Kevesebb paraméter, kevesebb kísérlet. Két szerkezet, amelynek azonos az ε és a λ értéke, ugyanúgy viselkedik, bármekkora is.</p>
  <span class="folio">36</span>
</section>

<section class="pg chap" data-name="3.6 · A valódi rúd sosem egyenes">
  <p class="kicker">3.6, tökéletlen bifurkáció</p>
  <h2>A valódi rúd sosem egyenes</h2>
  <p class="dropcap">Tökéletesen egyenes rúd csak a papíron van. Legyen a rugó nyugalmi helyzete egy kicsit ferde, $x_0$ szögű. Ennyi elég, hogy a villa szétessen.</p>
  <div class="formula">$$\dot x=\lambda\sin x-(x-x_0)$$</div>
  <figure class="fig">${ferde}<figcaption>Nincs többé éles határ. A ferde rúd az első perctől dől, és a kritikus teher közelében felgyorsul.</figcaption></figure>
  <table class="mtab">
    <tr><th>Teher, P / Pkr</th><th>0</th><th>0,5</th><th>0,8</th><th>0,9</th></tr>
    <tr><td>Pontos szög</td><td class="n">2,0°</td><td class="n">4,0°</td><td class="n">9,8°</td><td class="n">17,5°</td></tr>
    <tr><td>Közelítés</td><td class="n">2,0°</td><td class="n">4,0°</td><td class="n">10,0°</td><td class="n">20,0°</td></tr>
  </table>
  <p>A közelítés kis szögre, $\sin x\approx x$ helyettesítéssel adódik: $x\approx x_0/(1-\lambda).$ A statikus ráismer: ez a másodrendű hatások nagyítótényezője, $1/(1-1/\alpha_{cr}),$ amelyet az EN 1993-1-1 5.2.2. szakasza is használ.</p>
  <p class="takeaway"><b>A tanulság</b>A kritikus teher a valóságban nem esemény, hanem egy szám, amelyhez közeledve a hibák felnagyítódnak. Fél teherig még csak kétszeresre, kilenctizednél már majdnem kilencszeresre.</p>
  <span class="folio">37</span>
</section>

<section class="pg chap" data-name="3.6 · Az átpattanó ív">
  <p class="kicker">3.6, ugrás és hiszterézis</p>
  <h2>Az átpattanó ív</h2>
  <p class="dropcap">Nyomd meg egy befőttesüveg domború fedelét! Enged egy kicsit, aztán egyszer csak átkattan. A legegyszerűbb ilyen szerkezet két lapos, egymásnak támaszkodó rúd.</p>
  <figure class="fig">${pattan}<figcaption>Az x a csúcs magassága az eredetihez mérve: +1 a terheletlen, −1 az átfordult állapot.</figcaption></figure>
  <p>Ahogy a csúcs süllyed, a rudak rövidülnek, és egyre nagyobb erővel feszülnek ellene. Közben viszont egyre laposabban is állnak, így egyre kevesebbet ér az erejük. Lapos ívnél a kettő együtt:</p>
  <div class="formula">$$\dot x=x-x^3-p,\qquad p=\frac{P}{EA\,(h/a)^3}$$</div>
  <p>Növeld a terhet! A felső ágon haladsz, amíg $p=0{,}385$-nél az egyensúly összeér az instabil ággal, és eltűnik. A csúcs átzuhan az alsó ágra. Ha most leveszed a terhet, nem jön vissza: felfelé kell húzni, ugyanekkora erővel.</p>
  <p><b>Példa.</b> Acél, $A=1000\ \mathrm{mm^2},$ $a=2$ m, $h=10$ cm. Az átpattanás ereje 10,1 kN, a rudakban ekkor 175 MPa a nyomófeszültség. Az acél még rugalmas, a szerkezet mégis átpattant. A számítás akkor igaz, ha a rudak közben maguk nem hajlanak ki.</p>
  <span class="folio">38</span>
</section>

<section class="pg chap" data-name="3.6 · Két csavar térképe">
  <p class="kicker">3.6, a csúcskatasztrófa</p>
  <h2>Két csavar térképe</h2>
  <p class="dropcap">Mi van, ha nemcsak a terhet, hanem az ív magasságát is változtatjuk? Két paraméter van, tehát térképet rajzolhatunk. Nem azt ábrázoljuk, hol áll a rendszer, hanem azt, <i>hány helyen</i> állhat meg.</p>
  <div class="formula">$$\dot x=h+rx-x^3$$</div>
  <figure class="fig">${csucs}<figcaption>A színezett sávban két stabil állapot van és köztük egy instabil. A két határvonal a csúcsban összesimul.</figcaption></figure>
  <p>A határ ott van, ahol két egyensúly éppen összeér, vagyis ahol $f$ és a deriváltja egyszerre nulla. A deriváltból $x^2=r/3,$ ezt visszahelyettesítve:</p>
  <div class="formula">$$h_c=\pm\frac{2r}3\sqrt{\frac r3}$$</div>
  <p>Kis $r$-nél, vagyis egészen lapos ívnél a teher folyamatosan nyomja át a csúcsot, nincs ugrás. Nagyobb $r$-nél a függőleges út keresztülvág a sávon, és a túlsó szélén jön a zuhanás. Az $r=1$ esetben $h_c=0{,}385,$ ez az előző lap értéke.</p>
  <p class="takeaway"><b>Egy kép, minden eset</b>A villa, a tökéletlen villa és az átpattanás ugyanennek a térképnek különböző útvonalai.</p>
  <span class="folio">39</span>
</section>

<section class="pg chap" data-name="3.7 · Az erdő és a hernyók">
  <p class="kicker">3.7, rovarjárvány</p>
  <h2>Az erdő és a hernyók</h2>
  <p class="dropcap">Kanada fenyveseiben van egy lepke, amelynek hernyója évekig alig látható, aztán egyszer csak letarolja az erdőt. Ludwig és munkatársai 1978-ban egyetlen egyenlettel magyarázták meg, miért ilyen hirtelen.</p>
  <figure class="fig">${hernyo}<figcaption>Egyenes: szaporodás fejenként. Görbe: a madarak pusztítása fejenként. A két szaggatott egyenes a két határhelyzet.</figcaption></figure>
  <p>Két hatás küzd. A hernyók szaporodnak, amíg van lomb. A madarak kevés hernyóval nem törődnek, soknál rákapnak, de egy idő után jóllaknak. Dimenziótlan alakban:</p>
  <div class="formula">$$x'=rx\left(1-\frac xk\right)-\frac{x^2}{1+x^2}$$</div>
  <p>Legyen $k=10.$ Ha $r=0{,}5,$ három egyensúly van: a madarak 0,68-nál kordában tartják a hernyókat, a 7,3 a kitörés szintje, köztük a 2 a küszöb. Ahogy az erdő nő, az $r$ lassan emelkedik. Amikor eléri a 0,56-ot, a menedék eltűnik, és a létszám 1,1-ről 7,7-re ugrik.</p>
  <p>Visszafelé nem elég 0,56 alá menni. A kitörés csak $r=0{,}38$ alatt szűnik meg. Ez ugyanaz a hiszterézis, mint az ívnél, csak itt a teher szerepét az erdő kora játssza.</p>
  <span class="folio">40</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (3. fejezet)">
  <p class="kicker">3. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Mennyire dől a rúd 10 százalék túlterhelésnél?</b> Az egyensúly feltétele $\lambda\sin x=x.$ Kis szögre $\sin x\approx x-x^3/6,$ ebből $x^2=6\,(1-1/\lambda).$ Ha $\lambda=1{,}1,$ akkor $x=0{,}739$ radián, azaz 42,3 fok. A pontos érték 42,9 fok. A közelítés tehát még itt is egy fokon belül jó.</li>
    <li><b>Kvóta vagy hajószám?</b> Szabályozhatjuk a halászatot úgy is, hogy nem a kifogott mennyiség rögzített, hanem a ráfordítás: mindig az állomány $e$ szerese a fogás évente. Az egyenlet $\dot N=0{,}5N(1-N/1000)-eN,$ az egyensúly $N^*=1000\,(1-2e).$ Ez nem omlik össze, csak $e=0{,}5$-nél folyamatosan fogy nullára: átváltás, nem eltűnés. A legnagyobb tartós fogás $e=0{,}25$-nél ugyanúgy évi 125 hal. A nyereség azonos, a kockázat nem.</li>
    <li><b>Lelassulás a villánál.</b> Milyen gyorsan heveri ki a zavart az $\dot x=rx-x^3$ rendszer a villa két oldalán? Az origóban a meredekség $r,$ tehát $r<0$ esetén $\tau=1/|r|.$ A két új egyensúly $\pm\sqrt r,$ ott a meredekség $r-3r=-2r,$ az időállandó $1/(2r).$ A határon mindkettő végtelen. A lelassulás itt is előjel.</li>
  </ol>
  <p class="takeaway"><b>Recept</b>Írd fel az $f=0$ és a $\partial f/\partial x=0$ feltételt együtt. A közös megoldás mindig egy bifurkációs pont jelöltje.</p>
  <span class="folio">41</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 3. fejezet">
  <p class="kicker">3. fejezet, összefoglaló</p>
  <h2>Amit ebből a fejezetből magaddal viszel</h2>
  <table class="mtab">
    <tr><th>Típus</th><th>Alak</th><th>Mi történik?</th><th>Példa</th></tr>
    <tr><td>nyereg–csomó</td><td>$r-x^2$</td><td>két fixpont összeér, eltűnik</td><td>halászat, ív</td></tr>
    <tr><td>transzkritikus</td><td>$rx-x^2$</td><td>szerepet cserélnek</td><td>lézer, járvány</td></tr>
    <tr><td>villa, szelíd</td><td>$rx-x^3$</td><td>egyből három, folytonosan</td><td>nyomott rúd</td></tr>
    <tr><td>villa, alattomos</td><td>$rx+x^3$</td><td>ugrás, hiszterézis</td><td>hengerhéj</td></tr>
  </table>
  <ul class="sumlist">
    <li><b>Előjel.</b> A határ közelében az időállandó megnő, a rendszer lassan heveri ki a zavart.</li>
    <li><b>Tökéletlenség.</b> A kis hiba elmossa az éles határt, és a kritikus érték közelében felnagyítódik.</li>
    <li><b>Hiszterézis.</b> Ahol két stabil állapot van, ott számít, melyik irányból jöttünk.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A kétfokos ferdeségű rudat a kritikus teher fölé terheled, majd átlököd a másik oldalra. Ott marad-e? Próbáld ki a kísérletben 1,05-ös és 1,3-es tehernél is!</li>
      <li>Kétszeres magasságú ív, minden más azonos. Hányszorosára nő az átpattanás ereje, és a feszültség?</li>
      <li>Milyen bifurkáció van az $\dot x=r+\cos x$ egyenletben, és melyik $r$ értékeknél?</li>
    </ol>
  </div>
  <span class="folio">42</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (3. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Hogyan olvasd a kísérletet?</h2>
  <p class="dropcap">Balra a szerkezet, jobbra a térképe. A teher csúszkáját te kezeled, a fénylő pont pedig megmutatja, hol tart a szerkezet az egyensúlyi ágakon. Folytonos vonal: stabil. Szaggatott: instabil. A halvány csík az eddigi útja.</p>
  <ol class="steps">
    <li><b>Tökéletes rúd.</b> Vidd a terhet 1,3 fölé! Merre dől? Kezdd újra: lehet, hogy most a másik oldalra.</li>
    <li><b>Lökd meg!</b> 1 alatt visszaáll. Közvetlenül 1 alatt is, de feltűnően lassan. Ez a kritikus lelassulás.</li>
    <li><b>Ferde rúd.</b> Már kis tehernél dől. Told 1,3-ra a terhet, lökd át a másik oldalra, aztán csökkentsd! Egyszer csak magától visszacsapódik.</li>
    <li><b>Átpattanó ív.</b> Kapcsold be az önműködő terhelést, és nézd, ahogy a pont hurkot rajzol. A hurok a hiszterézis.</li>
    <li><b>Lapos ív.</b> Csökkentsd a magasságot nullára! A kék görbe S alakja kisimul, és vele az ugrás is eltűnik: átléptél a 39. lap csúcsán. Ami vékony hurok marad, az csak a mozgás késése.</li>
  </ol>
  <p class="takeaway"><b>Figyeld az időállandót</b>Minden ugrás előtt megnő. Ha csak ezt az egy számot látnád, akkor is megjósolhatnád a bajt.</p>
  <span class="folio">43</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Terheld meg!">
  <div class="demo-head"><h3>Terheld meg!</h3><span>told a terhet, és lökd meg a szerkezetet</span></div>
  <div class="demo" data-demo="strogatz-c">
    <div class="dcv"><canvas aria-label="Balra a terhelt szerkezet, jobbra a bifurkációs diagram a pillanatnyi állapottal"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Szerkezet és műveletek">
        <button class="chip on" type="button" data-preset="rud">Tökéletes rúd</button>
        <button class="chip" type="button" data-preset="ferde">Ferde rúd</button>
        <button class="chip" type="button" data-preset="iv">Átpattanó ív</button>
        <button class="chip" type="button" data-lok>Lökés</button>
        <button class="chip" type="button" data-auto aria-pressed="false">Önműködő terhelés</button>
      </div>
      <div class="rowc"><label for="si-p">teher</label><input id="si-p" type="range" data-k="p" min="0" max="2" step="0.01" value="0.6"><span class="val" data-v="p">0,60</span></div>
      <div class="rowc"><label for="si-q" data-nev>ferdeség</label><input id="si-q" type="range" data-k="q" min="0" max="10" step="0.1" value="0"><span class="val" data-v="q">0,0°</span></div>
      <div class="readout"><span>állapot: <b data-x>—</b></span><span>stabil állapotok: <b data-n>—</b></span><span>időállandó: <b data-tau>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">A rúdnál a teher egysége a kritikus teher, az ívnél az előző lapok p értéke. Folytonos ág: stabil, szaggatott: instabil.</p>
  <span class="folio">44</span>
</section>
`,3);
}
