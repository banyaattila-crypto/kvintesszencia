'use strict';
/* V. kötet (Strogatz), 3. fejezet: Bifurkációk (mély, tanító változat, 24 lap: 53–76. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix,nyil,FOK}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
/* egyensúlyi ág: p = [[paraméter, x, stabil?],…]; a stabil rész folytonos, az instabil szaggatott */
const ag=(p,X,Y,sz=V)=>{let o='',i=0;while(i<p.length-1){let j=i+1;while(j<p.length-1&&p[j][2]===p[i+1][2])j++;const q=p.slice(i,j+1);o+=vonal(ut(q,v=>X(v[0]),v=>Y(v[1])),p[i+1][2]?sz:K,p[i+1][2]?2.3:1.5,p[i+1][2]?'':SZ);i=j}return o};
/* rúd rugalmas csuklón, x0 a talppont, fi a dőlés fokban */
const rud=(x0,y0,L,fi,teher)=>{const x=x0+L*Math.sin(fi*FOK),y=y0-L*Math.cos(fi*FOK),t=teher;return`<path d="M${x0-16} ${y0+5}H${x0+16}" style="stroke:#3a2c1c;stroke-width:2.4"/><path d="M${x0} ${y0}L${x.toFixed(1)} ${y.toFixed(1)}" style="stroke:#856022;stroke-width:5;stroke-linecap:round"/><path d="M${x0+9} ${y0-1}a9 9 0 1 0 -7 7a6.5 6.5 0 1 0 -5 -9" style="fill:none;stroke:#8c1d1d;stroke-width:1.5"/>${t?`<path class="fa1" d="M${x.toFixed(1)} ${(y-t-3).toFixed(1)}V${(y-4).toFixed(1)}" style="stroke-width:${1+t/12}"/>`:''}`};

/* 53. lap: nyitó */
const nyito=svg('Ugyanaz a rúd három teherrel: a kritikus teher alatt egyenes, fölötte oldalra dől',[[0,12,'KIS TEHER'],[0,22,'KRITIKUS TEHER'],[52,32,'NAGYOBB TEHER']].map(([f,t,c],i)=>{const x=14+155*i;return doboz(x,142)+cim(x+8,c)+(i===2?`<g style="opacity:.28">${rud(x+71,128,62,-f,0)}</g>`:'')+rud(x+71,128,62,f,t)}).join(''));

/* 54. lap: halászat és nyereg–csomó */
const S=x=>x*(1-x);
const halasz=(()=>{const X=v=>32+v*176,Y=v=>112-v*250,g=(h,sz)=>vonal(ut(sor(0,1,80,x=>[x,S(x)-h]).filter(q=>Y(q[1])<140),q=>X(q[0]),q=>Y(q[1])),sz,1.9),r=.12,s=Math.sqrt(1-4*r),X2=h=>268+h*600,Y2=x=>132-x*88;
 const p=sor(0,1,100,x=>[S(x),x,x>.5]);
 return svg('Balra a tó sebességgörbéje növekvő halászattal lejjebb csúszik, jobbra a két fixpont összeér és eltűnik',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A GÖRBE LEJJEBB CSÚSZIK')}${cim(259,'BIFURKÁCIÓS DIAGRAM')}${teng(24,226,112,138,32,32)}${g(r,A)}${g(.25,V)}${g(.32,K)}${fix(X((1-s)/2),112,'ki')}${fix(X((1+s)/2),112,'be')}${fix(X(.5),112,'fel')}${fl(120,58,'60','middle')}${fl(120,104,'125','middle')}${fl(120,140,'160','middle')}${ft(226,106,'létszám','end')}
 ${teng(262,460,132,138,32,268)}${ag(p,X2,Y2)}${fix(X2(.25),Y2(.5),'fel')}${ft(X2(.25)-9,Y2(.5)+3,'125','end')}${ft(300,64,'stabil')}${ft(300,106,'instabil')}${ft(460,142,'halászat','end')}${fl(274,40,'N')}`)})();

/* 55. lap: a lassú összeomlás */
const omlik=(()=>{const f=h=>s=>[s[0]<=0?0:.5*s[0]*(1-s[0])-h],X=t=>50+t*6.4,Y=v=>130-v*100,g=(h,sz,w)=>{const q=[];megold(f(h),[1],.05,1240,8).some((s,i)=>{q.push([i*.4,Math.max(0,s[0])]);return s[0]<=0});return vonal(ut(q,v=>X(v[0]),v=>Y(v[1])),sz,w)};
 return svg('A halállomány az években: évi 100 halnál megáll 724-nél, évi 130-nál hosszú tétovázás után összeomlik, évi 150-nél hamarabb',`${doboz(14,452,8,134)}${teng(46,458,130,136,16,50)}${g(.1,A,2)}${g(.13,V,2.4)}${g(.15,K,1.7)}${vonal(`M50 ${Y(.5)}H446`,K,1,'stroke-dasharray:2 4')}${fl(440,Y(.724)-6,'évi 100','end')}${fl(332,122,'évi 130')}${fl(82,118,'évi 150')}${ft(46,Y(1)+3,'1000','end')}${ft(46,Y(.5)+3,'500','end')}${[20,40,60].map(t=>ft(X(t),140,t,'middle')).join('')}${ft(458,124,'év','end')}`)})();

/* 57. lap: transzkritikus normálalak és SIS-járvány */
const valt=(()=>{const X1=r=>124+r*78,Y1=x=>84-x*42,X2=r=>273+r*44,Y2=v=>120-v*56;
 return svg('Balra a transzkritikus normálalak két egyenes ága szerepet cserél a nullában. Jobbra a SIS-járvány egyes reprodukciós szám fölött marad fenn',`${doboz(14,219)}${doboz(247,219)}${cim(26,'NORMÁLALAK')}${cim(259,'SIS-JÁRVÁNY')}${teng(24,226,84,138,32,124)}${ag(sor(-1.1,0,10,r=>[r,0,true]),X1,Y1)}${ag(sor(0,1.15,10,r=>[r,0,false]),X1,Y1)}${ag(sor(-1.1,0,10,r=>[r,r,false]),X1,Y1)}${ag(sor(0,1.15,10,r=>[r,r,true]),X1,Y1)}${fix(124,84,'fel')}${fl(130,42,'x*')}${ft(224,96,'r','end')}${ft(190,46,'x* = r','end')}${ft(46,78,'stabil')}${ft(184,78,'instabil','middle')}
 ${teng(265,460,120,138,32,273)}${ag(sor(0,1,10,r=>[r,0,true]),X2,Y2)}${ag(sor(1,4,10,r=>[r,0,false]),X2,Y2)}${ag(sor(1,4,80,r=>[r,1.25*(1-1/r),true]),X2,Y2)}${ft(X2(1),134,'R = 1','middle')}${fl(281,42,'i*')}${ft(460,114,'R','end')}${ft(446,56,'1 − 1/R','end')}`)})();

/* 58. lap: lézerküszöb */
const lezer=(()=>{const X1=n=>38+n*70,Y1=v=>100-v*46,f=(mu,n)=>mu*n-0.5*n*n;
 const g=(mu,sz,w)=>vonal(ut(sor(0,2.5,80,n=>[n,f(mu,n)]).filter(q=>Y1(q[1])<138&&Y1(q[1])>32),q=>X1(q[0]),q=>Y1(q[1])),sz,w);
 const X2=r=>273+r*86,Y2=v=>124-v*66;
 return svg('Balra a fotonszám változási sebessége a küszöb alatt és fölött, jobbra a lézer kimeneti fénye a pumpálás függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'FOTONOK SEBESSÉGE')}${cim(259,'LÉZERKÜSZÖB')}${teng(26,226,100,138,32,38)}${g(-.5,K,1.6)}${g(.9,V,2.1)}${fix(38,100,'ki')}${fix(X1(1.8),100,'be')}${fl(44,42,"n'")}${ft(224,94,'n','end')}${fl(116,66,'N₀ > Nₖ','middle')}${fl(146,132,'N₀ < Nₖ','middle')}
 ${teng(265,460,124,138,32,273)}${ag(sor(0,1,10,r=>[r,0,true]),X2,Y2)}${ag(sor(1,2.05,10,r=>[r,0,false]),X2,Y2)}${ag(sor(1,2.05,10,r=>[r,1.15*(r-1),true]),X2,Y2)}${ft(X2(1),136,'Nₖ = k/G','middle')}${fl(280,42,'n*')}${ft(458,118,'N₀','end')}${fl(406,54,'lézerfény','end')}`)})();

/* 60. lap: két nyomaték */
const ketnyom=(()=>{const X=x=>268+x*80,Y=v=>132-v*46,g=(l,sz,w)=>vonal(ut(sor(0,2.3,80,x=>[x,l*Math.sin(x)]),q=>X(q[0]),q=>Y(q[1])),sz,w);
 return svg('Balra a rugalmas csuklós rúd, jobbra a visszahúzó és a döntő nyomaték a szög függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A SZERKEZET')}${cim(259,'KÉT NYOMATÉK')}<path d="M110 128V44" style="stroke:#3a2c1c;stroke-width:1;stroke-dasharray:3 4"/>${rud(110,128,72,38,26)}<path d="M110 92A36 36 0 0 1 132 99" style="fill:none;stroke:#3a2c1c;stroke-width:1.2"/>${fl(119,84,'x')}${fl(163,52,'P')}${fl(142,108,'L')}${fl(74,122,'c')}
 ${teng(262,460,132,138,32,268)}${vonal(`M268 132L${X(2.1)} ${Y(2.1)}`,V,2)}${g(.7,K,1.4)}${g(1.5,A,2.2)}${fix(X(1.4957),Y(1.4957),'be')}${fix(268,132,'ki')}${fl(X(1.72)-6,50,'rugó','end')}${fl(460,88,'λ = 1,5','end')}${fl(440,122,'λ = 0,7','end')}${ft(460,142,'szög','end')}`)})();

/* 61. lap: szuperkritikus villa */
const rl=x=>x/Math.sin(x);
const villa=(()=>{const X=l=>32+l*92,Y=x=>84-x/FOK*.42,agp=j=>[[1,0,true],...sor(.02,1.9,90,x=>[rl(x),j*x,true])].filter(q=>q[0]<2.05),X2=x=>356+x*45,U=(l,m)=>vonal(ut(sor(-2.1,2.1,90,x=>[x,x*x/2-l*(1-Math.cos(x))]).filter(q=>m(q[1])>32),q=>X2(q[0]),q=>m(q[1])),l>1?V:A,2);
 return svg('Balra a villa alakú bifurkációs diagram, jobbra a potenciáltáj egyetlen völgye kettéválik',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A VILLA')}${cim(259,'A TÁJ')}${teng(26,228,84,138,32,32)}${ag(sor(0,1,10,l=>[l,0,true]),X,Y)}${ag(sor(1,2.05,10,l=>[l,0,false]),X,Y)}${ag(agp(1),X,Y)}${ag(agp(-1),X,Y)}${fl(X(1)-8,102,'λ = 1','end')}${ft(228,78,'teher','end')}${fl(38,42,'szög')}${ft(46,78,'egyenes')}${ft(226,64,'jobbra dőlt','end')}${ft(226,108,'balra dőlt','end')}
 ${U(.7,v=>92-v*42)}${U(1.8,v=>112-v*42)}${fl(356,84,'λ = 0,7','middle')}${fl(356,136,'λ = 1,8','middle')}`)})();

/* 62. lap: szubkritikus villa hiszterézissel */
const alatt=(()=>{const X=r=>302+r*560,Y=x=>78-x*50,g=j=>sor(0,1.17,120,x=>[x**4-x*x,j*x,x*x>.5]).filter(q=>q[0]<.25);
 return svg('Alulról induló villa: az instabil ágak visszahajlanak, és egy tartományban két állapot él egymás mellett',`${doboz(14,452,8,136)}${teng(28,458,78,138,18,302)}${ag(sor(-.48,0,8,r=>[r,0,true]),X,Y)}${ag(sor(0,.25,8,r=>[r,0,false]),X,Y)}${ag(g(1),X,Y)}${ag(g(-1),X,Y)}<path class="fak" d="M${X(0)+3} 74V${Y(1)+5}"/><path class="fak" d="M${X(-.25)-4} ${Y(.707)}V73"/>${nyil(X(-.1),78,1)}${nyil(X(.13),Y(1.06),1)}${nyil(X(-.08),Y(.956),-1)}${fl(X(0)+10,58,'ugrás ki')}${fl(X(-.25)-10,58,'ugrás vissza','end')}${ft(458,92,'teher','end')}${ft(X(0)+4,92,'kritikus')}${ft(X(-.25),92,'−1/4','middle')}`)})();

/* 63. lap: gyors átmenet, lassú csúszás */
const gyors=(()=>{const f=x=>1.5*Math.sin(x)-x,X=x=>240+x*80,Y=v=>78-v*62,e=.04,t=[[-.6,.8],[.35,-.75],[2.05,.75],[-2.05,-.6],[1,.85],[-1.7,.8]].map(q=>vonal(ut(megold(s=>[s[1],(f(s[0])-s[1])/e],q,.004,2400,8),s=>X(s[0]),s=>Y(s[1])),A,1.5)).join('');
 return svg('A sebesség és a szög síkján minden pálya függőlegesen rázuhan a görbére, majd azon lassan a fixpontig csúszik',`${doboz(14,452,8,136)}${teng(34,456,78,138,16,240)}${vonal(ut(sor(-2.25,2.25,120,x=>[x,f(x)]),q=>X(q[0]),q=>Y(q[1])).replace(/\s-?\d+\.\d(?=L|$)/g,m=>' '+Math.max(14,Math.min(138,+m)).toFixed(1)),V,2.2)}${t}${fix(X(1.4957),78,'be')}${fix(X(-1.4957),78,'be')}${fix(240,78,'ki')}${ft(456,92,'szög','end')}${fl(248,26,'sebesség')}`)})();

/* 65. lap: ferde rúd */
const ferde=(()=>{const X=l=>52+l*250,Y=x=>134-x/FOK*1.12,g=(d,sz)=>vonal(ut(sor(d*FOK,1.75,160,x=>[(x-d*FOK)/Math.sin(x),x]).filter(q=>q[0]<1.6&&Y(q[1])>14),q=>X(q[0]),q=>Y(q[1])),sz,2.1);
 return svg('A dőlés a teher függvényében tökéletes, két fokkal és tíz fokkal ferde rúdnál',`${doboz(14,452,8,136)}${teng(46,458,134,139,16,52)}${vonal(`M52 134H${X(1)}`,K,1.8,SZ)}${vonal(ut(sor(.001,1.75,90,x=>[rl(x),x]).filter(q=>Y(q[1])>14&&q[0]<1.6),q=>X(q[0]),q=>Y(q[1])),K,1.8,SZ)}${g(2,V)}${g(10,A)}${vonal(`M${X(1)} 134V20`,K,1,'stroke-dasharray:2 4')}${ft(X(1)+4,130,'P = Pkr')}${ft(458,128,'teher','end')}${fl(60,28,'szög')}${fl(X(.62),82,'10°-os ferdeség','middle')}${fl(X(.74),124,'2°','middle')}${fl(X(1.17),92,'tökéletes')}${ft(46,Y(45*FOK)+3,'45°','end')}${ft(46,Y(90*FOK)+3,'90°','end')}`)})();

/* 66. lap: átpattanó ív */
const ivp=x=>x-x*x*x;
const pattan=(()=>{const X=p=>356+p*190,Y=x=>84-x*36,p=sor(-1.28,1.28,160,x=>[ivp(x),x,3*x*x>1]).filter(q=>Math.abs(q[0])<.52),c=2/(3*Math.sqrt(3)),t=1/Math.sqrt(3),u=2/Math.sqrt(3);
 const iv=(y,s,sz)=>`<path d="M44 96L123 ${y}L202 96" style="fill:none;stroke:${sz};stroke-width:3.4;stroke-linejoin:round;${s}"/>`;
 return svg('Balra lapos rúdpár, amely teher alatt átpattan, jobbra a teher és a magasság S alakú görbéje az ugrásokkal',`${doboz(14,219)}${doboz(247,219)}${cim(26,'LAPOS ÍV')}${cim(259,'A TEHER HURKA')}${iv(68,'','#856022')}${iv(124,'opacity:.55;'+SZ,'#8c1d1d')}<path d="M36 104h16M194 104h16" style="stroke:#3a2c1c;stroke-width:2.4"/><circle cx="44" cy="96" r="4" fill="#3a2c1c"/><circle cx="202" cy="96" r="4" fill="#3a2c1c"/><path class="fa1" d="M123 36V62"/>${fl(131,46,'P')}${ft(82,96,'a','middle')}${ft(130,86,'h')}
 ${teng(255,462,84,138,32,356)}${ag(p,X,Y)}<path class="fak" d="M${X(c)} ${Y(t)+3}V${Y(-u)-5}"/><path class="fak" d="M${X(-c)} ${Y(-t)-3}V${Y(u)+5}"/>${ft(462,78,'teher','end')}${fl(362,40,'x')}${ft(X(c)-6,108,'átpattan','end')}${ft(X(-c)+6,64,'vissza')}`)})();

/* 67. lap: csúcs */
const csucs=(()=>{const X=r=>120+r*200,Y=h=>76-h*78,hc=r=>2*r/3*Math.sqrt(r/3),f=sor(0,1.55,80,r=>[r,hc(r)]).filter(q=>Y(q[1])>14),l=f.map(q=>[q[0],-q[1]]);
 return svg('A két csavar síkja: egy csúcsban összefutó két görbe között három, azokon kívül egy egyensúly van',`${doboz(14,452,8,136)}<path d="${ut([...f,...l.slice().reverse()],q=>X(q[0]),q=>Y(q[1]))}Z" class="fimg" style="opacity:.35;stroke:none"/>${teng(28,458,76,138,16,120)}${vonal(ut(f,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(l,q=>X(q[0]),q=>Y(q[1])),V,2.2)}<circle class="fdot" cx="120" cy="76" r="4"/>${fl(420,64,'három egyensúly','end')}${fl(196,32,'egy egyensúly')}${ft(458,90,'r: ívmagasság','end')}${ft(126,24,'h: teher')}${ft(112,90,'csúcs','end')}<path class="fak" d="M${X(.95)} 134V20"/>${ft(X(.95)-6,132,'ezen az úton pattan','end')}`)})();

/* 69. lap: hernyók */
const hernyo=(()=>{const k=10,X=x=>50+x*38,Y=v=>132-v*170,g=(r,sz,w,e)=>vonal(`M50 ${Y(r)}L${X(k)} 132`,sz,w,e),q=[[.6834,'be'],[2,'ki'],[7.3166,'be']];
 return svg('A madarak étvágyának görbéje és a szaporodás egyenese: három metszéspont, menedék, küszöb és járvány',`${doboz(14,452,8,136)}${teng(44,458,132,138,16,50)}${vonal(ut(sor(0,10.4,140,x=>[x,x/(1+x*x)]),v=>X(v[0]),v=>Y(v[1])),A,2.3)}${g(.5,V,2)}${g(.5595,K,1.2,SZ)}${g(.384,K,1.2,SZ)}${q.map(([x,t])=>fix(X(x),Y(x/(1+x*x)),t)).join('')}${fl(X(.6834)+2,Y(.466)-22,'menedék')}${fl(X(2)+8,Y(.4)-6,'küszöb')}${fl(X(7.3166),Y(.134)-10,'kitörés','middle')}${ft(120,126,'hernyók száma →')}`)})();

/* 70. lap: a hernyójárvány paraméteres csúcsgörbéje (r, k) síkon */
const hernyoCsucs=(()=>{const X=r=>50+r*490,Y=k=>134-k*7.2;
 const R=x=>2*x**3/(1+x*x)**2,Kk=x=>2*x**3/(x*x-1),s3=Math.sqrt(3);
 const jobb=sor(1.078,s3,70,x=>[R(x),Kk(x)]),bal=sor(s3,7.8,90,x=>[R(x),Kk(x)]);
 const ek=[...jobb,...bal.slice(1)];
 return svg('A hernyómodell stabilitási térképe az r és k síkon: a csúcs ékén belül kettős egyensúly van, kívül csak menedék vagy kitörés',`${doboz(14,452,8,136)}<path d="${ut(ek,q=>X(q[0]),q=>Y(q[1]))}Z" class="fimg" style="opacity:.35;stroke:none"/>${teng(44,458,134,138,16,50)}${vonal(ut(jobb,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(bal,q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(`M50 ${Y(10)}H${X(.76)}`,K,1.1,SZ)}<circle class="fdot" cx="${X(R(s3)).toFixed(1)}" cy="${Y(Kk(s3)).toFixed(1)}" r="3.6"/><circle class="fdot" cx="${X(.384).toFixed(1)}" cy="${Y(10).toFixed(1)}" r="2.8"/><circle class="fdot" cx="${X(.5595).toFixed(1)}" cy="${Y(10).toFixed(1)}" r="2.8"/>${fl(116,74,'menedék')}${fl(288,42,'kettős','middle')}${fl(396,78,'kitörés')}${fl(X(R(s3))+2,Y(Kk(s3))+15,'csúcs (0,65; 5,20)','middle')}${ft(46,Y(10)+3,'10','end')}${ft(46,Y(5)+3,'5','end')}${ft(X(.384),142,'0,38','middle')}${ft(X(.56),142,'0,56','middle')}${ft(456,128,'r','end')}${fl(58,24,'k')}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="3. fejezet · Bifurkációk">
  <p class="kicker">3. fejezet, bifurkációk</p>
  <h2>Egy csavar, amelyen minden múlik</h2>
  <p class="dropcap">Állíts fel egy vonalzót, és tegyél a tetejére egy könyvet. Még egyet, és még egyet. Sokáig semmi sem történik. Aztán jön egy vékony füzet, és a vonalzó kihajlik. A teher alig változott, a szerkezet viselkedése teljesen.</p>
  <figure class="fig">${nyito}<figcaption>Merev rúd, alul rugalmas csukló. A kritikus teher fölött már csak dőlve tud megállni. Hogy merre, az egy leheleten múlik.</figcaption></figure>
  <p>Eddig rögzített görbéket olvastunk. Most egy csavart is adunk melléjük, egy <i>paramétert</i>. Lehet teher, halászat vagy pumpálás. Ahogy tekerjük, a görbe elmozdul, és egyszer csak fixpontok születnek, eltűnnek, vagy szerepet cserélnek.</p>
  <div class="formula">$$\dot x=f(x,r)$$</div>
  <p>Ez a <i>bifurkáció</i>, magyarul elágazás. Ebben a fejezetben végigmegyünk az egyváltozós rendszerek három alaptípusán, levezetjük a normálalakjukat és az összeomlás előjelét, megnézzük a tökéletlenségek és a két paraméter hatását, majd a végén egy acélíven és egy erdei rovarjárványon is végigszámoljuk őket.</p>
  <span class="folio">53</span>
</section>

<section class="pg chap" data-name="3.1 · Nyereg–csomó és normálalak">
  <p class="kicker">3.1, nyereg–csomó bifurkáció</p>
  <h2>Mennyit szabad kihalászni?</h2>
  <p class="dropcap">Vissza a pontyos tóhoz, amely ezer halat tart el, és magától évi 50 százalékkal gyarapodna. Mostantól minden évben kifogunk belőle $H$ darabot, akármennyien vannak.</p>
  <div class="formula">$$\dot N=0{,}5\,N\left(1-\frac N{1000}\right)-H$$</div>
  <figure class="fig">${halasz}<figcaption>Balra évi 60, 125 és 160 hal. Jobbra ugyanez egy képen: folytonos a stabil, szaggatott az instabil egyensúly.</figcaption></figure>
  <p>A halászat lefelé tolja a parabolát. A jobb oldali metszéspont stabil, ez a tó állománya, a bal oldali a küszöb. A két gyök $N^*=500\,(1\pm\sqrt{1-H/125}).$ Évi 125 halnál a kettő összeér $N=500$-nál, afölött egyik sincs, és a tó kiürül.</p>
  <p><b>Miért mindig parabola?</b> Ha $f(x,r)$ az $(x^*,r_c)$ pontban érinti a tengelyt, ott $f=0$ és $f_x=0$ is teljesül. Taylor-sorral az első nem nulla tagok:</p>
  <div class="formula">$$\dot x\approx f_r\,(r-r_c)+\tfrac12 f_{xx}\,(x-x^*)^2$$</div>
  <p>Eltolással és átméretezéssel ebből mindig a <i>nyereg–csomó normálalakja</i> adódik: $\dot x=r-x^2$ (vagy $r+x^2$). Évi 120 halnál még 600 hal él a tóban, szemre minden rendben; öttel több még éppen elmegy, afölött nincs egyensúly.</p>
  <span class="folio">54</span>
</section>

<section class="pg chap" data-name="3.1 · Kritikus lelassulás és palacknyak">
  <p class="kicker">3.1, a kritikus lelassulás</p>
  <h2>A baj előjele és a palacknyak</h2>
  <p class="dropcap">A halak száma önmagában keveset árul el. Azt érdemes figyelni, mennyi idő alatt tér vissza az állomány egy kis zavar után. A stabil pontban a meredekség $f'(N^*)=-0{,}5\sqrt{1-H/125},$ az időállandó pedig $\tau=1/|f'(N^*)|.$</p>
  <table class="mtab">
    <tr><th>Halászat, hal/év</th><th>Egyensúly, $N^*$</th><th>Időállandó, év</th></tr>
    <tr><td>0</td><td class="n">1000</td><td class="n">2,0</td></tr>
    <tr><td>100</td><td class="n">724</td><td class="n">4,5</td></tr>
    <tr><td>120</td><td class="n">600</td><td class="n">10,0</td></tr>
    <tr><td>124</td><td class="n">545</td><td class="n">22,4</td></tr>
  </table>
  <p>A határ közelében a görbe laposodik, és a visszatérés ideje elszáll. Ez a <i>kritikus lelassulás</i>. A határon túl sem borul minden azonnal: a régi fixpont helyén a sebesség alig negatív, ezért a rendszer ott hosszan elidőz.</p>
  <figure class="fig">${omlik}<figcaption>Ezer halról indulva. Évi 100-nál megáll. Évi 130-nál 54,9 év alatt ürül ki, ebből 44,3 évet 700 és 300 között tölt.</figcaption></figure>
  <p><b>A palacknyak ideje.</b> Az $\dot x=-a-x^2$ ($a\gt0$) egyenletben a $-\infty$ és $+\infty$ közötti átjutás ideje pontosan kiszámítható:</p>
  <div class="formula">$$T=\int_{-\infty}^{\infty}\frac{dx}{a+x^2}=\frac{\pi}{\sqrt{a}}$$</div>
  <p>A várakozás tehát $1/\sqrt{a}$ szerint skálázódik: ha negyedére csökkented a túllépést, a szellem körüli tétovázás kétszeresére nyúlik.</p>
  <span class="folio">55</span>
</section>

<section class="pg chap" data-name="3.1 · Kidolgozott feladatok">
  <p class="kicker">3.1, kidolgozott feladatok</p>
  <h2>Nyereg–csomó és palacknyak számokkal</h2>
  <ol class="steps">
    <li><b>Keresd meg az $\dot x=r+x-\ln(1+x)$ rendszer nyereg–csomó bifurkációját ($x\gt-1$).</b>
      <br><i>1. lépés (érintés feltétele):</i> Bifurkációban $f(x,r)=0$ és $f_x(x,r)=0$ egyszerre áll fenn. A derivált: $f_x=1-\frac1{1+x}=0,$ amiből $1+x=1,$ vagyis $x^*=0.$
      <br><i>2. lépés (kritikus paraméter):</i> Visszahelyettesítve $f(0,r_c)=r_c+0-\ln 1=0,$ tehát $r_c=0.$
      <br><i>3. lépés (második derivált és normálalak):</i> Mivel $f_{xx}(x)=\frac1{(1+x)^2},$ a kritikus pontban $f_{xx}(0)=1\gt0.$ A Taylor-sor első tagjai tehát $\dot x\approx r+\tfrac12 x^2.$ Ha $r\lt0,$ két fixpont van (a bal oldali stabil, a jobb oldali instabil), $r=0$-nál összeérnek, $r\gt0$-ra eltűnnek.</li>
    <li><b>Mennyi időt tölt a palacknyakban az $\dot x=-a-x^2$ rendszer $a=0{,}04$ és $a=0{,}01$ esetén?</b>
      <br><i>1. lépés (képlet):</i> A teljes áthaladási idő $T=\pi/\sqrt{a}.$
      <br><i>2. lépés (behelyettesítés):</i> Ha $a=0{,}04,$ akkor $\sqrt{a}=0{,}2,$ így $T=\pi/0{,}2\approx 15{,}71.$ Ha $a=0{,}01,$ akkor $\sqrt{a}=0{,}1,$ és $T=\pi/0{,}1\approx 31{,}42.$
      <br><i>3. lépés (ellenőrzés a tavon):</i> Az 55. lap tavánál $H=130$ esetén $\dot N=-5-0{,}0005\,(N-500)^2.$ Átskálázva $T_\infty=\pi/\sqrt{5\cdot 0{,}0005}=62{,}8$ év a teljes tartományra; a véges $[0,1000]$ szakaszon a pontos integrál $54{,}9$ évet ad, amelynek négyötöde a palacknyakban telik el.</li>
  </ol>
  <p class="takeaway"><b>Recept</b>Bifurkációt keresel? Írd fel együtt az $f=0$ és az $f_x=0$ egyenletet, majd nézd meg a második derivált előjelét.</p>
  <span class="folio">56</span>
</section>

<section class="pg chap" data-name="3.2 · Transzkritikus bifurkáció és járvány">
  <p class="kicker">3.2, transzkritikus bifurkáció</p>
  <h2>Szerepcsere a küszöbön</h2>
  <p class="dropcap">Vannak rendszerek, amelyekben a nulla minden paraméternél egyensúly marad. Beteg nélkül nincs járvány, foton nélkül nincs indukált sugárzás. Ez a fixpont nem tűnhet el, de átadhatja a stabilitását egy másiknak.</p>
  <div class="formula">$$\dot x=rx-x^2=x(r-x)$$</div>
  <figure class="fig">${valt}<figcaption>Balra: $r=0$-nál a két ág keresztezi egymást, és stabilitást cserél. Jobbra: SIS-járvány az $R$ reprodukciós szám függvényében.</figcaption></figure>
  <p>A két fixpont minden $r$-nél $x_1^*=0$ és $x_2^*=r.$ A derivált $f'(x)=r-2x,$ ezért $f'(0)=r$ és $f'(r)=-r.$ Amikor $r\lt0,$ a nulla stabil, az $x^*=r$ instabil. Amikor $r\gt0,$ a szerepek megfordulnak: a nulla instabil lesz, és a pozitív ág válik stabillá.</p>
  <p><b>SIS-járvány.</b> Ha a gyógyulás nem hagy védettséget, a fertőzöttek $i$ aránya a $\beta i(1-i)$ fertőződés és a $\gamma i$ gyógyulás különbségével változik. A gyógyulási idővel ($\tau=\gamma t$) és az $R=\beta/\gamma$ reprodukciós számmal:</p>
  <div class="formula">$$\frac{di}{d\tau}=(R-1)\,i-R\,i^2,\qquad i^*=1-\frac1R$$</div>
  <p>Ha $R\lt1,$ a fertőzés kihal. Ha $R=1{,}5,$ hosszú távon a népesség harmada, ha $R=2{,}5,$ a 60 százaléka beteg. A küszöb $R=1,$ ahol a nulla és az endémiás egyensúly szerepet cserél.</p>
  <span class="folio">57</span>
</section>

<section class="pg chap" data-name="3.3 · Lézerküszöb levezetése">
  <p class="kicker">3.3, a lézerküszöb</p>
  <h2>Mikor lesz a lámpából lézer?</h2>
  <p class="dropcap">A lézer csövében gerjesztett atomok és két tükör között pattogó fotonok élnek együtt. Legyen $n$ a fotonok, $N$ a gerjesztett atomok száma. Az indukált kibocsátás $GnN$ új fotont szül, a tükrökön való veszteség $-kn$ fotont visz el, így $\dot n=GnN-kn.$</p>
  <p>A gerjesztett atomok száma csökken, amint a fény kimeríti a pumpálást. A legegyszerűbb visszacsatolás $N(t)=N_0-\alpha n,$ ahol $N_0$ a külső pumpálás, $\alpha\gt0$ a kimerülés mértéke. Behelyettesítve egyetlen egyváltozós egyenletet kapunk:</p>
  <div class="formula">$$\dot n=(GN_0-k)\,n-\alpha G\,n^2$$</div>
  <figure class="fig">${lezer}<figcaption>Balra: $N_0\lt N_k$ esetén csak a nulla stabil; fölötte új stabil egyensúly jelenik meg. Jobbra: a fényerő a pumpálás függvényében.</figcaption></figure>
  <p>Ez pontosan a transzkritikus normálalak, csak fizikai okból $n\ge0$ jöhet szóba. A kritikus pumpálás $N_k=k/G.$ Alatta $n^*=0$ stabil: a cső csak gyenge lámpaként dereng. Fölötte a nulla instabil lesz, és beáll a stabil lézerállapot:</p>
  <div class="formula">$$n^*=\frac{GN_0-k}{\alpha G}=\frac{N_0-N_k}{\alpha}$$</div>
  <p>A lézer fénye tehát nem ugrásszerűen, hanem éles töréssel, arányosan indul meg a küszöb fölött.</p>
  <span class="folio">58</span>
</section>

<section class="pg chap" data-name="3.2–3.3 · Kidolgozott feladatok">
  <p class="kicker">3.2–3.3, kidolgozott feladatok</p>
  <h2>Kvóta, ráfordítás és egy nemlineáris csere</h2>
  <ol class="steps">
    <li><b>Kvóta vagy ráfordítás?</b> Az 54. lap tavában a rögzített darabszámú halászat helyett rögzítsük a hajók számát, így évente az állomány $e$ szeresét fogjuk ki.
      <br><i>1. lépés (egyenlet és fixpontok):</i> $\dot N=0{,}5\,N(1-N/1000)-eN=(0{,}5-e)\,N-0{,}0005\,N^2.$ A két egyensúly $N_1^*=0$ és $N_2^*=1000\,(1-2e).$
      <br><i>2. lépés (bifurkáció):</i> Az $e_c=0{,}5$ értéknél transzkritikus csere történik. E fölött a halállomány nem szakad le hirtelen, hanem folyamatosan nullára fogy.
      <br><i>3. lépés (legnagyobb tartós fogás):</i> Az éves fogás $Y(e)=eN_2^*=1000\,e(1-2e),$ amelynek maximuma $e=0{,}25$-nél van: $Y_{\max}=125$ hal/év. A hozam ugyanannyi, mint kvótánál, de a hirtelen összeomlás eltűnt.</li>
    <li><b>Határozd meg az $\dot x=rx-\ln(1+x)$ rendszer bifurkációját ($x\gt-1$).</b>
      <br><i>1. lépés (a nulla stabilitása):</i> Mivel $f(0,r)=0$ minden $r$-re, a nulla mindig fixpont. A derivált $f_x(x)=r-\frac1{1+x},$ így $f_x(0)=r-1.$ A csere tehát $r_c=1$-nél van.
      <br><i>2. lépés (közelítés a küszöbnél):</i> Kis $x$-re $\ln(1+x)\approx x-\tfrac12 x^2,$ ezért $\dot x\approx(r-1)\,x+\tfrac12 x^2.$ A második fixpont közelítőleg $x^*\approx 2(1-r).$
      <br><i>3. lépés (számpróba):</i> Ha $r=1{,}2,$ a nem nulla fixpont $x^*=-0{,}314$ (stabil, a nulla instabil). Ha $r=0{,}8,$ akkor $x^*=0{,}539$ (instabil, a nulla stabil).</li>
  </ol>
  <span class="folio">59</span>
</section>

<section class="pg chap" data-name="3.4 · A nyomott rúd egyenlete">
  <p class="kicker">3.4, a nyomott rúd</p>
  <h2>Két nyomaték párviadala</h2>
  <p class="dropcap">A legegyszerűbb nyomott szerkezet egy merev, $L$ hosszú rúd, alul $c$ merevségű rugalmas csuklóval, a tetején függőleges $P$ teherrel. Helyzetét egyetlen szög, a függőlegestől mért $x$ írja le.</p>
  <figure class="fig">${ketnyom}<figcaption>Jobbra: a rugó egyenese és a teher szinuszgörbéje. Ahol metszik egymást, ott áll meg a rúd.</figcaption></figure>
  <p>Ha a rúd kitér, a rugó $cx$ nyomatékkal húzza vissza, a teher $PL\sin x$ nyomatékkal dönti tovább. Erős csillapításnál a szög sebessége a kettő különbségével arányos. A $b/c$ időegységgel egyetlen dimenziótlan paraméter marad:</p>
  <div class="formula">$$\dot x=\lambda\sin x-x,\qquad \lambda=\frac{PL}{c}=\frac{P}{P_{kr}}$$</div>
  <p>Az $x=0$ mindig egyensúly, a meredekség ott $f'(0)=\lambda-1.$ Ha $\lambda\lt1,$ a rugó győz, és a függőleges helyzet stabil. Ha $\lambda\gt1,$ a legkisebb kitérést is a teher növeli tovább. A kritikus teher $P_{kr}=c/L.$</p>
  <p><b>Közelítés a kihajlás elején.</b> Kis szögre $\sin x\approx x-x^3/6,$ amiből:</p>
  <div class="formula">$$\dot x\approx(\lambda-1)\,x-\frac{\lambda}{6}\,x^3\implies x^*\approx\pm\sqrt{6\left(1-\frac1\lambda\right)}$$</div>
  <p>Folytonos, két végén csuklós rúdnál Euler képlete $P_{kr}=\pi^2EI/L^2.$ Más a képlet, az elágazás típusa ugyanez.</p>
  <span class="folio">60</span>
</section>

<section class="pg chap" data-name="3.4 · Szuperkritikus villa és potenciál">
  <p class="kicker">3.4, szuperkritikus villabifurkáció</p>
  <h2>Az egyenes út kettéágazik</h2>
  <p class="dropcap">A kritikus teher fölött az egyenes állapot megmarad, de instabillá válik. Két oldalán szimmetrikusan két új, stabil egyensúly jelenik meg, egy jobbra és egy balra dőlt. A diagram háromágú villára hasonlít.</p>
  <figure class="fig">${villa}<figcaption>Jobbra a potenciáltáj $V(x)=\tfrac12 x^2-\lambda(1-\cos x)$: egyetlen völgy, majd két völgy és köztük egy domb.</figcaption></figure>
  <table class="mtab">
    <tr><th>Teher, $P/P_{kr}$</th><th>1,01</th><th>1,05</th><th>1,10</th><th>1,50</th></tr>
    <tr><td>Dőlés</td><td class="n">14,0°</td><td class="n">30,8°</td><td class="n">42,9°</td><td class="n">85,7°</td></tr>
  </table>
  <p>A villa két ága függőleges érintővel indul, mert $x^*\propto\sqrt{\lambda-1}.$ Egy százalék többletteher már 14 fokos dőlést ad. A rugalmas elmélet szerint folytonos, csuklós rúdnál 1,5 százalék többletteher elég ahhoz, hogy a közepe a hossz 11 százalékával kitérjen.</p>
  <p><b>Szimmetriasértés és időállandó.</b> A normálalak $\dot x=rx-x^3,$ potenciálja $V(x)=-\tfrac12 rx^2+\tfrac14 x^4.$ Az egyenlet páratlan, a rúd mégis választ a két völgy közül. A visszatérési időállandó $r\lt0$ esetén $\tau=1/|r|,$ míg $r\gt0$ esetén az új ágakon $f'(\pm\sqrt r)=-2r,$ vagyis $\tau=1/(2r).$ A határon mindkettő végtelenre nő.</p>
  <span class="folio">61</span>
</section>

<section class="pg chap" data-name="3.4 · Szubkritikus villa és hiszterézis">
  <p class="kicker">3.4, szubkritikus villabifurkáció</p>
  <h2>A jóindulatú és az alattomos</h2>
  <p class="dropcap">A csuklós rúd jóindulatú: a köbös tag negatív, ezért a nagy kitérés fékezi a dőlést. Ha a köbös tag pozitív, a kitérés gyengíti a szerkezetet, és csak egy magasabb rendű stabilizáló tag tudja megfogni messze kint:</p>
  <div class="formula">$$\dot x=rx+x^3-x^5$$</div>
  <figure class="fig">${alatt}<figcaption>Az instabil ágak visszafelé indulnak, majd $r_s=-1/4$-nél fordulnak meg. A nyilak a terhelés és tehermentesítés útját mutatják.</figcaption></figure>
  <p><b>A fordulópont levezetése.</b> A nem nulla egyensúlyok az $x^4-x^2-r=0$ egyenletből adódnak:</p>
  <div class="formula">$$x^2=\frac{1\pm\sqrt{1+4r}}{2}$$</div>
  <p>Valós gyök csak $1+4r\ge0,$ vagyis $r\ge r_s=-1/4$ esetén létezik. Pontosan $r_s=-1/4$-nél két nyereg–csomó fordulópont jelenik meg $x_s=\pm\sqrt{1/2}\approx\pm0{,}707$-nél. A belső ($-$) ágak instabilak, a külső ($+$) ágak stabilak.</p>
  <p>A $[-1/4,0]$ sávban az egyenes állapot stabil, de egy nagyobb lökés átlendíti az instabil ágon. A nullánál hirtelen ugrás következik $x=\pm1$-re. Visszafelé a rendszer csak $r=-1/4$-nél ugrik vissza. Ez a <i>hiszterézis</i>: a jelenlegi állapot a múltbeli útvonaltól is függ. A tengelyirányban nyomott vékony hengerhéj ilyen, ezért jóval az elméleti kritikus teher alatt tönkremehet.</p>
  <span class="folio">62</span>
</section>

<section class="pg chap" data-name="3.5 · Dimenziótlanítás és gyors–lassú átmenet">
  <p class="kicker">3.5, dimenziótlanítás</p>
  <h2>Mikor hanyagolható el a tehetetlenség?</h2>
  <p class="dropcap">A rúdnál szó nélkül elhagytuk a gyorsulást, mondván, hogy a csillapítás erős. Egy newtonméter-másodperc azonban önmagában se nem sok, se nem kevés. Csak azonos mértékegységű mennyiségeket lehet összemérni.</p>
  <p>A teljes mozgásegyenlet $\Theta\ddot x+b\dot x=PL\sin x-cx,$ ahol $\Theta$ a tehetetlenségi nyomaték. Osszuk el $c$-vel, és vezessük be a dimenziótlan $\tau=t/T$ időt a $T=b/c$ időskálával (vessző a $\tau$ szerinti derivált):</p>
  <div class="formula">$$\varepsilon\,x''+x'=\lambda\sin x-x,\qquad \varepsilon=\frac{\Theta c}{b^2},\quad \lambda=\frac{PL}{c}$$</div>
  <p>Öt paraméterből kettő maradt, és pontos feltételt kaptunk: a tehetetlenség akkor kicsi, ha $\varepsilon\ll1,$ vagyis $b^2\gg\Theta c.$</p>
  <figure class="fig">${gyors}<figcaption>Hat indítás $\varepsilon=0{,}04$ és $\lambda=1{,}5$ mellett. Minden pálya szinte függőlegesen rázuhan a vörös görbére, majd azon csúszik a fixpontig.</figcaption></figure>
  <p>A teljes egyenletnek kezdeti sebesség is kell, az elsőrendűnek nem. A képen látszik, hová tűnik: az $x''\approx(f(x)-x')/\varepsilon$ gyors szakaszban a csillapítás nagyjából $\varepsilon$ idő alatt felemészti a kezdeti sebességet, és a pálya ráül az $x'=f(x)$ lassú görbére. Két szerkezet, amelynek azonos az $\varepsilon$ és a $\lambda$ száma, mérettől függetlenül ugyanúgy viselkedik.</p>
  <span class="folio">63</span>
</section>

<section class="pg chap" data-name="3.4–3.5 · Kidolgozott feladatok">
  <p class="kicker">3.4–3.5, kidolgozott feladatok</p>
  <h2>Kihajlási szög, időállandó és hiszterézissáv</h2>
  <ol class="steps">
    <li><b>Mennyire dől a csuklós rúd 10 százalék túlterhelésnél, és hogyan viselkedik a villa időállandója?</b>
      <br><i>1. lépés (köbös közelítés):</i> A 60. lap képletével $\lambda=1{,}1$ esetén $x^*\approx\sqrt{6(1-1/1{,}1)}=\sqrt{6/11}\approx 0{,}7385$ radián, vagyis $42{,}3^\circ.$ A pontos $\lambda\sin x=x$ gyök $42{,}9^\circ,$ a közelítés még ekkora szögnél is egy fokon belül marad.
      <br><i>2. lépés (időállandók aránya):</i> Az $\dot x=rx-x^3$ normálalakban azonos $|r|$ távolságra a küszöbtől alul $\tau_-=1/|r|,$ fölül pedig $\tau_+=1/(2r).$ A kettéágazás után tehát kétszer gyorsabban áll vissza a rendszer, mint ugyanolyan messze a küszöb alatt.</li>
    <li><b>Igazold a szubkritikus $\dot x=rx+x^3-x^5$ rendszer fordulópontját közvetlen deriválással.</b>
      <br><i>1. lépés (a két feltétel):</i> Az $x\ne0$ ágon $r+x^2-x^4=0,$ vagyis $r=x^4-x^2.$ A nyereg–csomó fordulópontban az $r(x)$ függvénynek szélsőértéke van, tehát $dr/dx=4x^3-2x=0.$
      <br><i>2. lépés (megoldás):</i> Az $x\ne0$ gyök $x_s^2=1/2,$ tehát $x_s=\pm\sqrt{1/2}\approx\pm0{,}707.$ Visszahelyettesítve $r_s=(1/2)^2-1/2=-1/4.$
      <br><i>3. lépés (ugrás nagysága):</i> Amikor $r$ eléri a nullát, a rendszer az $x=0$ ágról az $x^4-x^2=0$ külső ágára, $x=\pm1$-re ugrik. Visszafelé $r=-1/4$-nél $x_s=\pm0{,}707$-ről esik vissza nullára.</li>
  </ol>
  <span class="folio">64</span>
</section>

<section class="pg chap" data-name="3.6 · Ferde rúd és nagyítótényező">
  <p class="kicker">3.6, tökéletlen bifurkáció</p>
  <h2>A valódi rúd sosem egyenes</h2>
  <p class="dropcap">Tökéletesen egyenes rúd csak a papíron van. Ha a rugó nyugalmi helyzete már terhelés nélkül is ferde egy kis $x_0$ szöggel, az egyenlet egyetlen taggal kiegészül, a szimmetrikus villa pedig szétesik:</p>
  <div class="formula">$$\dot x=\lambda\sin x-(x-x_0)$$</div>
  <figure class="fig">${ferde}<figcaption>Nincs többé éles küszöb. A ferde rúd az első perctől dől, és a kritikus teher közelében meredeken felgyorsul.</figcaption></figure>
  <table class="mtab">
    <tr><th>Teher, $P/P_{kr}$</th><th>0</th><th>0,5</th><th>0,8</th><th>0,9</th></tr>
    <tr><td>Pontos szög</td><td class="n">2,0°</td><td class="n">4,0°</td><td class="n">9,8°</td><td class="n">17,5°</td></tr>
    <tr><td>Közelítés</td><td class="n">2,0°</td><td class="n">4,0°</td><td class="n">10,0°</td><td class="n">20,0°</td></tr>
  </table>
  <p><b>A nagyítótényező levezetése.</b> Kis szögre $\sin x\approx x,$ így az egyensúly $\lambda x-(x-x_0)=0,$ amiből:</p>
  <div class="formula">$$x\approx\frac{x_0}{1-\lambda}=\frac{x_0}{1-P/P_{kr}}$$</div>
  <p>Statikusnak ismerős ez a képlet: pontosan ez a másodrendű hatások $1/(1-1/\alpha_{cr})$ nagyítótényezője, amelyet az EN 1993-1-1 5.2.2. szakasza is használ. Fél tehernél kétszeresre, kilenctizednél majdnem kilencszeresre nagyítja a kezdeti ferdeséget; $\lambda=1$-nél ez a $2^\circ$-os rúd már $34{,}2^\circ$-ban dől.</p>
  <span class="folio">65</span>
</section>

<section class="pg chap" data-name="3.6 · Az átpattanó acélív">
  <p class="kicker">3.6, ugrás és hiszterézis</p>
  <h2>Az átpattanó ív</h2>
  <p class="dropcap">Nyomd meg egy befőttesüveg domború fedelét. Eleinte enged egy kicsit, aztán hirtelen átkattan. A legegyszerűbb ilyen szerkezet két lapos, egymásnak támaszkodó rugalmas rúd, $a$ félnyílással és $h\ll a$ magassággal.</p>
  <figure class="fig">${pattan}<figcaption>Az $x$ a csúcs magassága az eredetihez mérve: $+1$ a terheletlen, $-1$ az átfordult állapot.</figcaption></figure>
  <p>Ahogy a csúcs $y=xh$ magasságra süllyed, a rudak $\Delta L\approx\frac{h^2-y^2}{2a}$ értékkel rövidülnek, a bennük ébredő nyomóerő $N=EA\,\frac{\Delta L}{a},$ ennek függőleges összetevője pedig $2N\frac{y}{a}.$ Lapos ívnél az egyensúly és a mozgás:</p>
  <div class="formula">$$\dot x=x-x^3-p,\qquad p=\frac{P}{EA\,(h/a)^3}$$</div>
  <p>Az $x-x^3$ görbe szélsőértéke $1-3x^2=0$-nál, vagyis $x=\pm 1/\sqrt3$-nál van, ott a kritikus terhelés $p_c=\frac{2}{3\sqrt3}\approx 0{,}385.$ Fölötte a felső ág eltűnik, a csúcs átzuhan az alsó ágra ($x=-2/\sqrt3$). Tehermentesítéskor nem ugrik vissza, felfelé kell húzni.</p>
  <p><b>Számokkal.</b> Acél ($E=210\;\text{GPa}$), $A=1000\;\text{mm}^2,$ $a=2\;\text{m},$ $h=10\;\text{cm}.$ Az átpattanás ereje $P_c=10{,}1\;\text{kN},$ a rudakban ekkor a nyomófeszültség $\sigma=\frac{E}{2}(1-x^2)(h/a)^2=175\;\text{MPa}.$ Az acél még rugalmas, a szerkezet mégis átpattant (feltéve, hogy a rudak maguk nem hajlanak ki).</p>
  <span class="folio">66</span>
</section>

<section class="pg chap" data-name="3.6 · A csúcskatasztrófa">
  <p class="kicker">3.6, a csúcskatasztrófa</p>
  <h2>Két csavar térképe</h2>
  <p class="dropcap">Változtassuk a teher mellett a másik paramétert, a rúd terhelését vagy az ív magasságát is. Két paraméterrel már síkbeli térképet rajzolhatunk arról, <i>hány egyensúlyi állapota</i> van a rendszernek:</p>
  <div class="formula">$$\dot x=h+rx-x^3$$</div>
  <figure class="fig">${csucs}<figcaption>A színezett ékben három egyensúly van (két stabil és köztük egy instabil), kívül csak egy. A két határvonal a csúcsban ér össze.</figcaption></figure>
  <p><b>A határvonal levezetése.</b> A régiók határán két egyensúly összeér, így egyszerre teljesül $f(x)=h+rx-x^3=0$ és $f'(x)=r-3x^2=0.$ Az utóbbiból $x=\pm\sqrt{r/3},$ amelyet visszahelyettesítve megkapjuk a csúcsgörbe pontos képletét ($r\ge0$):</p>
  <div class="formula">$$h_c(r)=\pm\frac{2r}{3}\sqrt{\frac r3}$$</div>
  <p>Ha $r\lt0,$ minden $h$-hoz egyetlen egyensúly tartozik, ugrás nincs. Ha $r\gt0,$ a függőleges terhelési út átvág az éken, és a túlsó határon átpattanás történik. Az $r=1$ eset $h_c=0{,}385,$ pontosan a 66. lap értéke. A villa, a ferde rúd és az átpattanó ív ugyanannak a csúcstérképnek három útvonala.</p>
  <span class="folio">67</span>
</section>

<section class="pg chap" data-name="3.6 · Kidolgozott feladatok">
  <p class="kicker">3.6, kidolgozott feladatok</p>
  <h2>Skálázás az íven és egy csúcsgörbe-próba</h2>
  <ol class="steps">
    <li><b>Kétszeres magasságú acélív.</b> A 66. lap ívében emeljük $h=10\;\text{cm}$-ről $20\;\text{cm}$-re a csúcs magasságát, minden más maradjon változatlan. Hányszorosára nő az átpattanás ereje és a feszültség?
      <br><i>1. lépés (erő skálázása):</i> Mivel $P_c=p_c\,EA\,(h/a)^3,$ a magasság harmadik hatványa szerepel. Kétszeres $h$ esetén $2^3=8$-szoros erő kell: $P_c=8\cdot 10{,}1=80{,}8\;\text{kN}.$
      <br><i>2. lépés (feszültség skálázása):</i> A nyomófeszültség $\sigma=\frac{E}{2}(1-x^2)(h/a)^2,$ itt a második hatvány áll. Kétszeres $h$ esetén $2^2=4$-szeres lesz: $\sigma=4\cdot 175=700\;\text{MPa}.$
      <br><i>3. lépés (mérnöki következtetés):</i> A $700\;\text{MPa}$ már jóval meghaladja a szerkezeti acél folyáshatárát, így a magasabb ív már az átpattanás előtt képlékenyen tönkremegy.</li>
    <li><b>Számold ki a csúcsgörbe határait az $\dot x=h+3x-x^3$ rendszerben, és keresd meg az ugrás végpontját.</b>
      <br><i>1. lépés (határérték):</i> Itt $r=3,$ így $x_c=\pm\sqrt{3/3}=\pm1,$ és $h_c=\pm\frac{2\cdot 3}{3}\sqrt{1}=\pm2.$ A három egyensúly a $-2\lt h\lt2$ sávban létezik.
      <br><i>2. lépés (ugrás célja):</i> Ha $h$ alulról átlépi a $+2$-t, az $x=-1$ alsó stabil ág megszűnik. Az új egyensúly a $2+3x-x^3=0$ másik gyöke. Mivel $(x+1)^2(2-x)=2+3x-x^3,$ a rendszer $x=-1$-ről $x=+2$-re ugrik.</li>
  </ol>
  <span class="folio">68</span>
</section>

<section class="pg chap" data-name="3.7 · Hernyójárvány modellje">
  <p class="kicker">3.7, rovarjárvány</p>
  <h2>Az erdő és a hernyók</h2>
  <p class="dropcap">Kanada fenyveseiben él egy lepke, amelynek hernyója évekig alig látható, aztán hirtelen letarolja az erdőt. Ludwig és munkatársai 1978-ban megmutatták, hogy egyetlen egyváltozós egyenlet megmagyarázza a kitörést és a hiszterézist.</p>
  <figure class="fig">${hernyo}<figcaption>Egyenes: az egy főre jutó szaporodás. Görbe: a madarak egy főre jutó pusztítása. A két szaggatott egyenes a két határhelyzet.</figcaption></figure>
  <p>A hernyók logisztikusan szaporodnak. A madarak kevés hernyóval nem törődnek, nagyobb sűrűségnél rákapnak, majd jóllaknak (telítődő $x^2/(1+x^2)$ tag). Dimenziótlan alakban:</p>
  <div class="formula">$$x'=rx\left(1-\frac xk\right)-\frac{x^2}{1+x^2}$$</div>
  <p>Az $x=0$ mindig instabil. A többi egyensúlyt az $x$-szel való osztás után egy egyenes és egy púpos görbe metszése adja:</p>
  <div class="formula">$$r\left(1-\frac xk\right)=\frac{x}{1+x^2}$$</div>
  <p>Legyen $k=10$ és $r=0{,}5.$ Három pozitív egyensúly adódik: a madarak $x_1^*=0{,}68$-nál kordában tartják a hernyókat (menedék), $x_2^*=2{,}0$ az instabil küszöb, $x_3^*=7{,}32$ pedig a járványos kitörés szintje.</p>
  <span class="folio">69</span>
</section>

<section class="pg chap" data-name="3.7 · A hernyójárvány csúcsgörbéje">
  <p class="kicker">3.7, paraméteres stabilitási térkép</p>
  <h2>A kitörés határvonala paraméteresen</h2>
  <p class="dropcap">Miközben az erdő lassan megnő, a lombozat és vele együtt $r$ és $k$ is változik. Hol szűnik meg a menedék, és hol omlik össze a kitörés? A határvonalon a 69. lap egyenese éppen érinti a görbét, vagyis az értékük és a meredekségük is megegyezik:</p>
  <div class="formula">$$\begin{aligned}r\left(1-\frac xk\right)&=\frac{x}{1+x^2},\\ -\frac rk&=\frac{1-x^2}{(1+x^2)^2}\end{aligned}$$</div>
  <p>Ebből $r$-t és $k$-t nem kell bonyolultan gyökökkel kifejezni: az érintési $x$ pontot választhatjuk paraméternek ($x\gt1$):</p>
  <div class="formula">$$r(x)=\frac{2x^3}{(1+x^2)^2},\qquad k(x)=\frac{2x^3}{x^2-1}$$</div>
  <figure class="fig">${hernyoCsucs}<figcaption>A két határág az x = √3 pontban találkozik. A szaggatott k = 10 egyenesnél az ugrás r = 0,56-nál, a visszaesés r = 0,38-nál történik.</figcaption></figure>
  <p>Ha $k=10,$ a jobb oldali határ $x=1{,}14$-nél és $r=0{,}56$-nál van: itt a menedék eltűnik, a létszám $1{,}14$-ről $7{,}72$-re ugrik. A kitörés viszont csak akkor ér véget, ha az erdő leromlásával $r$ egészen $0{,}38$-ig csökken ($x=4{,}78$), ekkor esik vissza $0{,}44$-re. A csúcs $k\lt 5{,}20$-nál eltűnik: fiatal erdőben nincs járványos ugrás.</p>
  <span class="folio">70</span>
</section>

<section class="pg chap" data-name="3.7 · Kidolgozott feladatok">
  <p class="kicker">3.7, kidolgozott feladatok</p>
  <h2>A csúcspont és egy periodikus egyenlet</h2>
  <ol class="steps">
    <li><b>Ellenőrizd a hernyómodell csúcsgörbéjét $x=2$-nél, és keresd meg a csúcspont pontos koordinátáit.</b>
      <br><i>1. lépés (egy pont a határon):</i> Behelyettesítve $x=2$-t a 70. lap képletébe: $r(2)=\frac{2\cdot 8}{(1+4)^2}=\frac{16}{25}=0{,}64,$ és $k(2)=\frac{2\cdot 8}{4-1}=\frac{16}{3}\approx 5{,}33.$
      <br><i>2. lépés (a csúcs feltétele):</i> A csúcsban mindkét paraméter egyidejűleg megfordul, tehát $dk/dx=0.$ Deriválva: $k'(x)=\frac{6x^2(x^2-1)-2x^3\cdot 2x}{(x^2-1)^2}=\frac{2x^2(x^2-3)}{(x^2-1)^2}=0.$
      <br><i>3. lépés (csúcs koordinátái):</i> Az $x\gt1$ megoldás $x=\sqrt3.$ Ekkor $k_{\min}=3\sqrt3\approx 5{,}20$ és $r_c=\frac{3\sqrt3}{8}\approx 0{,}650.$ Ennél kisebb $k$-nál az egyensúly egyértelmű.</li>
    <li><b>Milyen bifurkációi vannak az $\dot x=r+\cos x$ egyenletnek, és hol?</b>
      <br><i>1. lépés (érintés):</i> $f(x)=r+\cos x=0$ és $f'(x)=-\sin x=0.$ A szinusz az $x_n=n\pi$ pontokban nulla ($n\in\mathbb Z$).
      <br><i>2. lépés (kritikus értékek):</i> Páros $n$-re $\cos(n\pi)=+1,$ tehát $r_c=-1;$ páratlan $n$-re $\cos(n\pi)=-1,$ tehát $r_c=+1.$
      <br><i>3. lépés (típus):</i> A második derivált $f''(n\pi)=-\cos(n\pi)=\mp 1\ne0,$ így $r=-1$-nél és $r=+1$-nél egyszerre végtelen sok nyereg–csomó bifurkáció zajlik le.</li>
  </ol>
  <span class="folio">71</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Egy egyenlet, három út">
  <p class="kicker">3. fejezet, összekötő feladat</p>
  <h2>Három útvonal ugyanazon a térképen</h2>
  <p class="dropcap">Tekintsük a csúcskatasztrófa $\dot x=h+rx-x^3$ egyenletét a 67. lap térképén. Vizsgáljunk meg rajta három konkrét útvonalat, hogy lássuk, miként rendeződik egyetlen rendszerbe az egész fejezet.</p>
  <ol class="steps">
    <li><b>1. út: $h=0,$ az $r$ növekszik $-1$-től $+3$-ig.</b> Az egyenlet $\dot x=rx-x^3.$ Ez a tökéletes szuperkritikus villa: $r=0$-ig csak $x^*=0$ létezik, $r=0$-nál stabilitást veszít, és $r=3$-nál $x^*=\pm\sqrt3\approx\pm1{,}73$-nál áll a két stabil ág, $\tau=1/6$ időállandóval.</li>
    <li><b>2. út: $r=3$ rögzített, a $h$ végigmegy $-3$-tól $+3$-ig és vissza.</b> A 68. lap szerint a határok $h_c=\pm2$-nél vannak. Felfelé $h=+2$-nél a rendszer $x=-1$-ről $x=+2$-re ugrik; visszafelé csak $h=-2$-nél ugrik vissza $x=+1$-ről $x=-2$-re. Ez a nyereg–csomók által keretezett hiszterézishurok.</li>
    <li><b>3. út: $r=-1$ rögzített, a $h$ megy $0$-tól $+2$-ig.</b> Itt a térkép ékén kívül járunk: $f'(x)=-1-3x^2\le -1\lt0$ mindenütt. Nincs bifurkáció és nincs ugrás. Ha $h=2,$ az egyetlen gyök $x^*=1$ (mert $2-1-1=0$), az időállandó pedig $\tau=1/|-1-3|=0{,}25.$</li>
  </ol>
  <p class="takeaway"><b>A tanulság</b>Az, hogy egy rendszer simán alkalmazkodik, kettéágazik vagy hirtelen átpattan, sokszor ugyanannak a modellnek két különböző paraméterútvonala.</p>
  <span class="folio">72</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 3. fejezet">
  <p class="kicker">3. fejezet, áttekintő</p>
  <h2>A bifurkációk összehasonlítása</h2>
  <p class="dropcap">Az egyváltozós rendszerek elágazásai néhány alaptípusra vezethetők vissza. A táblázat összefoglalja a normálalakot, a fixpontok sorsát és a fejezet fizikai példáit.</p>
  <table class="mtab">
    <tr><th>Típus és alak</th><th>Mi történik a küszöbön?</th><th>Példa</th></tr>
    <tr><td>Nyereg–csomó<br>$\dot x=r-x^2$</td><td>két fixpont összeér és eltűnik; utána $1/\sqrt a$ palacknyak</td><td>halászat, átpattanó ív</td></tr>
    <tr><td>Transzkritikus<br>$\dot x=rx-x^2$</td><td>két fixpont áthalad egymáson és stabilitást cserél</td><td>lézerküszöb, SIS-járvány</td></tr>
    <tr><td>Szuperkritikus villa<br>$\dot x=rx-x^3$</td><td>egy stabil ágból két új stabil és egy instabil lesz</td><td>nyomott rúd</td></tr>
    <tr><td>Szubkritikus villa<br>$\dot x=rx+x^3-x^5$</td><td>instabil ágak visszahajlanak; ugrás és hiszterézis</td><td>vékony hengerhéj</td></tr>
    <tr><td>Tökéletlen villa<br>$\dot x=h+rx-x^3$</td><td>a kis $h$ elmossa a küszöböt; két paraméterrel csúcs</td><td>ferde rúd, hernyójárvány</td></tr>
  </table>
  <p><b>Hogyan ismerd fel őket?</b> Mindegyiknél $f(x^*,r_c)=0$ és $f_x(x^*,r_c)=0$ áll fenn a határpontban. A különbséget az adja, hogy melyik következő parciális derivált ($f_r,$ $f_{xx},$ $f_{xxx}$) nem nulla, és van-e szimmetria vagy rögzített nulla egyensúly.</p>
  <span class="folio">73</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 3. fejezet">
  <p class="kicker">3. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Bifurkáció és normálalak.</b> Egy paraméter sima változása átalakíthatja a fixpontok számát és stabilitását. A kritikus pont közelében a bonyolult egyenlet egyszerű polinomra egyszerűsödik.</li>
    <li><b>Kritikus lelassulás.</b> A küszöb felé közeledve $|f'(x^*)|\to0,$ ezért az időállandó elszáll. A határon túl a megszűnt fixpont helyén $1/\sqrt a$ ideig tartó palacknyak marad.</li>
    <li><b>Dimenziótlanítás.</b> A paraméterek mértékegység nélküli kombinációi döntik el, mi hanyagolható el: a tehetetlenség például akkor, ha $\varepsilon=\Theta c/b^2\ll1.$</li>
    <li><b>Tökéletlenség és hiszterézis.</b> A kis kezdeti hiba a küszöb közelében $1/(1-\lambda)$ arányban felnagyítódik. Két stabil ág között pedig az útvonal iránya is számít.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A kétfokos ferdeségű rudat a kritikus teher fölé terheled, majd átlököd a másik oldalra. Ott marad-e? A kísérletben 1,05-ös és 1,3-es tehernél is kipróbálhatod.</li>
      <li>A 66. lap acélívénél a félnyílást ($a$) megduplázod, a magasság ($h$) marad. Hányszorosára változik az átpattanás ereje?</li>
      <li>Milyen típusú bifurkáció zajlik az $\dot x=rx-\sin x$ egyenletben $r=1$-nél, és merre hajlanak az ágai?</li>
    </ol>
  </div>
  <span class="folio">74</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (3. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a szerkezet, jobbra a bifurkációs térképe. A teher csúszkáját te kezeled, a fénylő pont mutatja, hol tart a szerkezet az egyensúlyi ágakon. A folytonos vonal stabil, a szaggatott instabil. A halvány csík az eddigi útja.</p>
  <ol class="steps">
    <li><b>Tökéletes rúd.</b> Vidd a terhet 1,3 fölé, és nézd meg, merre dől. Kezdd újra. Lehet, hogy most a másik oldalra.</li>
    <li><b>Lökd meg.</b> 1 alatt visszaáll. Közvetlenül 1 alatt is, de feltűnően lassan. Ez a kritikus lelassulás.</li>
    <li><b>Ferde rúd.</b> Már kis tehernél dől. Told 1,3-ra a terhet, lökd át a másik oldalra, aztán csökkentsd. Egyszer csak magától visszacsapódik.</li>
    <li><b>Átpattanó ív.</b> Kapcsold be az önműködő terhelést, és nézd, ahogy a pont hurkot rajzol. A hurok a hiszterézis.</li>
    <li><b>Lapos ív.</b> Csökkentsd a magasságot nullára. A kék görbe S alakja kisimul, és az ugrás is eltűnik, mert átléptél a 67. lap csúcsán. A maradék vékony hurok csak a mozgás késése.</li>
  </ol>
  <p class="takeaway"><b>Figyeld az időállandót</b>Minden ugrás előtt megnő. Ha csak ezt az egy számot látnád, abból is gyanakodhatnál.</p>
  <span class="folio">75</span>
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
  <span class="folio">76</span>
</section>
`,3);
}
