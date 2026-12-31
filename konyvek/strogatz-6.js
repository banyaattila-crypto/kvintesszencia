'use strict';
/* V. kötet, 6. fejezet: A fázissík. Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix,FOK}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const hegy=(px,py,a,b,m=4)=>{const n=Math.hypot(a,b)||1,u=a/n,v=-b/n;return`<path d="M${(px-u*m-v*m*.8).toFixed(1)} ${(py-v*m+u*m*.8).toFixed(1)}L${(px+u*m).toFixed(1)} ${(py+v*m).toFixed(1)}L${(px-u*m+v*m*.8).toFixed(1)} ${(py-v*m-u*m*.8).toFixed(1)}Z" fill="#3a2c1c"/>`};
/* nemlineáris fázissík egy dobozban; [xa,xb]×[ya,yb] a kivágás */
const lap=(x,y,w,h,xa,xb,ya,yb)=>{const X=a=>x+(a-xa)/(xb-xa)*w,Y=b=>y+h-(b-ya)/(yb-ya)*h,be=q=>q[0]>=xa&&q[0]<=xb&&q[1]>=ya&&q[1]<=yb;
 const rajz=(p,s,v,e='')=>{let d='',t=[];const zar=()=>{if(t.length>1)d+=ut(t,q=>X(q[0]),q=>Y(q[1]));t=[]};for(const q of p)be(q)?t.push(q):zar();zar();return d?vonal(d,s,v,e):''};
 const palya=(f,s,T,sz=A,v=1.4,o={})=>{const n=Math.ceil(T/.01),k=Math.max(1,n/260|0),el=o.hatra===0?[]:megold(q=>f(q).map(z=>-z),s,T/n,n,k),e=o.elore===0?[]:megold(f,s,T/n,n,k);const g=f(s);return rajz([...el.reverse(),...e.slice(el.length?1:0)],sz,v,o.stilus)+(o.nyil===0||!be(s)?'':hegy(X(s[0]),Y(s[1]),g[0]*w/(xb-xa),g[1]*h/(yb-ya)))};
 return{X,Y,rajz,palya,nyil:(f,q)=>{const g=f(q);return hegy(X(q[0]),Y(q[1]),g[0]*w/(xb-xa),g[1]*h/(yb-ya))},fix:(a,b,t,r)=>fix(X(a),Y(b),t,r),tg:`<path class="fax" d="M${x+3} ${Y(0)}H${x+w-3}M${X(0)} ${y+3}V${y+h-3}" style="opacity:.4"/>`}};
const iv=(b,p=0)=>s=>[s[1],s[0]-s[0]**3-p-b*s[1]],Vp=(x,p=0)=>x**4/4-x*x/2+p*x;
/* a nyereg határvonala: visszafelé a stabil irány mentén */
const hatar=(L,b,T=24,w=2)=>{const l=(-b-Math.sqrt(b*b+4))/2;return[1,-1].map(e=>L.palya(iv(b),[e*1e-3,e*l*1e-3],T,V,w,{elore:0,nyil:0})).join('')};

/* 125. lap */
const nyito=(()=>{const L=lap(247,26,219,116,-1.75,1.75,-1.25,1.25),r=(y,s,z)=>`<path d="M44 92L123 ${y}L202 92" style="fill:none;stroke:${z};stroke-width:3.4;stroke-linejoin:round;${s}"/>`;
 return svg('Balra lapos ív tömeggel a csúcsán, felső és átpattant helyzetben, jobbra a kitérés és a sebesség síkja a nyeregbe futó határgörbékkel',`${doboz(14,219)}${doboz(247,219)}${cim(26,'AZ ÍV')}${cim(259,'A TÉRKÉPE')}${r(120,'opacity:.45;'+SZ,'#8c1d1d')}${r(64,'','#856022')}<circle cx="44" cy="92" r="4" fill="#3a2c1c"/><circle cx="202" cy="92" r="4" fill="#3a2c1c"/><circle class="fimg" cx="123" cy="62" r="9"/><path class="fa1" d="M123 32V50"/>${fl(131,42,'lökés')}${fl(140,66,'+1')}${fl(140,130,'−1')}
 ${L.tg}${hatar(L,.15)}${L.palya(iv(.15),[1,-.78],30,A,1.5,{hatra:0})}${L.palya(iv(.15),[1,-.84],30,K,1.5,{hatra:0,nyil:0})}${L.fix(1,0,'be')}${L.fix(-1,0,'be')}${L.fix(0,0,'ki')}${fl(368,38,'v')}${ft(352,136,'0','end')}`)})();

/* 126. lap: nullvonalak */
const nullv=(()=>{const L=lap(14,8,452,134,-1.7,1.7,-1,1),f=iv(.6);let n='';for(let i=-7;i<=7;i++)for(let j=-3;j<=3;j++){const q=[i*.22,j*.28];if(Math.hypot(...f(q))>.05)n+=L.nyil(f,q).replace('#3a2c1c','#a87420')}
 return svg('A két nullvonal metszéspontjai a fixpontok, köztük nyilak mutatják az irányt',`${doboz(14,452,8,134)}${L.tg}${n}${L.rajz([[-1.7,0],[1.7,0]],K,2.2)}${L.rajz(sor(-1.7,1.7,160,x=>[x,(x-x**3)/.6]),V,2.2)}${L.fix(1,0,'be')}${L.fix(-1,0,'be')}${L.fix(0,0,'ki')}`)})();

/* 127. lap: tilos kereszteződés, bezárt pálya */
const zart=(()=>{const L=lap(247,26,219,116,-4.4,4.4,-3,3),f=s=>[s[1],-s[0]+.45*(1-s[0]**2)*s[1]],c=megold(f,[2,0],.01,8000,10).slice(-140);
 return svg('Balra két egymást metsző pálya áthúzva, jobbra zárt görbe, amelynek belsejéből a pálya nem jut ki',`${doboz(14,219)}${doboz(247,219)}${cim(26,'ILYEN NINCS')}${cim(259,'BEZÁRVA')}${vonal('M40 122C90 110 130 60 206 50',A,1.8)}${vonal('M40 46C90 56 130 110 206 120',A,1.8)}${hegy(78,107,1,.55)}${hegy(78,60,1,-.6)}<path d="M108 68l28 28m0-28l-28 28" style="stroke:#8c1d1d;stroke-width:3"/>
 ${L.palya(f,[.3,0],22,A,1.4,{hatra:0})}${L.rajz(c,V,2.6)}${L.fix(0,0,'ki')}${ft(458,48,'zárt pálya','end')}`)})();

/* 128. lap: három nagyítás */
const nagyit=svg('A két völgy közelében spirál, középen nyereg',[[-1,'x = −1','be'],[0,'x = 0','ki'],[1,'x = +1','be']].map(([c,t,q],i)=>{const x=14+155*i,L=lap(x,26,142,116,c-.306,c+.306,-.25,.25),f=iv(.3),l=[(-.3+Math.sqrt(4.09))/2,(-.3-Math.sqrt(4.09))/2];
 return doboz(x,142)+cim(x+8,t)+`<path class="fax" d="M${x+3} ${L.Y(0)}h136M${L.X(c)} 29v110" style="opacity:.4"/>`+(c?L.palya(f,[c+.23,0],26,A,1.5,{hatra:0})+L.palya(f,[c-.23,0],26,K,1.2,{hatra:0}):L.rajz([[-.25,-.25*l[0]],[.25,.25*l[0]]],V,2)+L.rajz([[-.25,-.25*l[1]],[.25,.25*l[1]]],K,2)+[[.13,0],[-.13,0],[0,.12],[0,-.12]].map(s=>L.palya(f,s,4)).join(''))+L.fix(c,0,q,3.6)}).join(''));

/* 129. lap: légellenállás */
const leg=(()=>{const X=n=>50+n*25,Y=v=>76-v*52,c=.1,p=megold(s=>[s[1],-s[0]-c*s[1]*Math.abs(s[1])],[1,0],.02,5027,5).map((s,i)=>[i*.1/2/PI,s[0]]),b=j=>vonal(ut(sor(0,16,100,n=>[n,j/(1+4*c*n*2*PI/3/PI)]),q=>X(q[0]),q=>Y(q[1])),V,1.6);
 return svg('Az inga lengése légellenállással: a burkoló lassan, de folyamatosan csökken, a lineáris jóslat vízszintes',`${doboz(14,452,8,134)}${teng(44,460,76,138,14,50)}${vonal(ut(p,q=>X(q[0]),q=>Y(q[1])),A,1.3)}${b(1)}${b(-1)}<path class="fak" d="M50 ${Y(1)}H452"/>${ft(446,34,'ezt mondja a lineáris vizsgálat','end')}${fl(300,56,'ez történik')}${[4,8,12,16].map(n=>ft(X(n),137,n,'middle')).join('')}${ft(452,122,'lengés','end')}`)})();

/* 116–103119103131. lap: ponty és kárász */
const ka=1.5,kb=1.25,kr=.8,faj=s=>[s[0]*(1-s[0]-ka*s[1]),kr*s[1]*(1-s[1]-kb*s[0])],mx=4/7,my=2/7;
const halak=(()=>{const L=lap(52,16,390,116,0,1.25,0,1.15),n=[];for(let i=1;i<=9;i++)for(let j=1;j<=6;j++){const q=[i*.13,j*.17];if(Math.hypot(...faj(q))>.03)n.push(L.nyil(faj,q).replace('#3a2c1c','#a87420'))}
 return svg('A két faj nullvonala két ferde egyenes, a metszéspontjuk az együttélés',`${doboz(14,452,8,134)}${teng(52,456,132,132,14,52)}${n.join('')}${L.rajz([[0,1/ka],[1,0]],V,2.2)}${L.rajz([[0,1],[1/kb,0]],K,2.2)}${L.fix(1,0,'be')}${L.fix(0,1,'be')}${L.fix(mx,my,'ki')}${L.fix(0,0,'ki')}${ft(456,126,'ponty','end')}${ft(60,22,'kárász')}`)})();
const vizv=(()=>{const L=lap(52,14,390,118,0,1.25,0,1.1),l=.124,d=[.411,-.924],e=[1,.811],n=1e-3;
 const nyers=[1,-1].map(j=>L.palya(faj,[mx+j*e[0]*n,my+j*e[1]*n],j>0?14:60,V,2.4,{elore:0,nyil:0})).join('');
 return svg('A nyeregből induló vörös határgörbe két részre osztja a síkot, felette a kárász, alatta a ponty győz',`${doboz(14,452,8,134)}${teng(52,456,132,132,12,52)}${[[.1,.1],[.1,.05],[.3,.3],[.3,.12],[.75,.6],[.9,.3],[1.15,.75],[.5,1]].map(s=>L.palya(faj,s,60,A,1.3,{hatra:0})).join('')}${nyers}${L.fix(1,0,'be')}${L.fix(0,1,'be')}${L.fix(mx,my,'ki')}${L.fix(0,0,'ki')}${ft(456,126,'ponty','end')}${ft(58,18,'kárász')}${fl(262,30,'a kárász marad')}${fl(456,98,'a ponty marad','end')}`)})();

/* 132. lap: táj és szintvonalak */
const szintek=(()=>{const L=lap(247,26,219,116,-1.75,1.75,-1.25,1.25),X=x=>123+x*62,Y=v=>104-v*110,f=iv(0),n8=j=>sor(0,Math.SQRT2,90,x=>[x,j*Math.sqrt(Math.max(0,x*x-x**4/2))]);
 const s=sor(-1.72,1.72,120,x=>[x,Vp(x)]).filter(q=>Y(q[1])>30);
 return svg('Balra a két völgyű energiatáj, jobbra a szintvonalai: két gyűrűrendszer, köztük nyolcas alakú határ',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A TÁJ')}${cim(259,'A PÁLYÁK')}<path class="fak" d="M20 104H226"/>${vonal(ut(s,q=>X(q[0]),q=>Y(q[1])),A,2.2)}${fix(X(-1),Y(-.25),'be')}${fix(X(1),Y(-.25),'be')}${fix(X(0),Y(0),'ki')}${ft(123,94,'gát','middle')}${ft(X(0),124,'0,25','middle')}
 ${L.tg}${[[1.2,0],[1.33,0],[-1.2,0],[-1.33,0]].map(q=>L.palya(f,q,5.5,A,1.4,{hatra:0})).join('')}${L.palya(f,[1.55,0],9,K,1.4,{hatra:0})}${[1,-1].map(j=>L.rajz(n8(j),V,2.2)+L.rajz(n8(j).map(q=>[-q[0],q[1]]),V,2.2)).join('')}${L.fix(1,0,'be',3.4)}${L.fix(-1,0,'be',3.4)}${L.fix(0,0,'ki')}${fl(460,79,'x','end')}`)})();

/* 133. lap: hirtelen teher */
const hirtelen=svg('Két energiatáj: kisebb tehernél a gát magasabb az induló szintnél, nagyobbnál alacsonyabb',[[.198,'5,2 KN: VISSZATÉR'],[.35,'9,2 KN: ÁTPATTAN']].map(([p,c],i)=>{const x0=14+233*i,X=x=>x0+128+x*70,e=Vp(1,p),Y=v=>62-(v-e)*104,s=sor(-1.5,1.22,120,x=>[x,Vp(x,p)]).filter(q=>Y(q[1])>30&&Y(q[1])<140),r=[-1.2,.3,.8].map(z=>{for(let k=0;k<40;k++)z-=(z-z**3-p)/(1-3*z*z);return z}),bal=i?-1.5:s.find(q=>q[0]>r[1]&&q[1]<e)[0];
 return doboz(x0,219)+cim(x0+12,c)+`<path class="fak" d="M${X(i?s.find(q=>q[1]<e)[0]:bal)} 62H${X(1)}"/>`+vonal(ut(s,q=>X(q[0]),q=>Y(q[1])),A,2.2)+fix(X(r[1]),Y(Vp(r[1],p)),'ki')+fix(X(r[2]),Y(Vp(r[2],p)),'be')+`<circle cx="${X(1)}" cy="62" r="4.4" fill="#3a2c1c"/>`+ft(X(.62),46,'indulás','middle')}).join(''));

/* 134. lap: henger */
const henger=(()=>{const L=lap(14,26,219,116,-PI,PI,-3,3),f=s=>[s[1],-Math.sin(s[0])],cx=356,R=62,P=q=>[cx+R*Math.sin(q[0]),84-q[1]*17+R*.2*Math.cos(q[0])];
 const szint=(E,j)=>sor(-1,1,240,t=>{const m=E>=1?PI:Math.acos(-E),x=m*Math.sin(t*PI/2);return[x,j*Math.sqrt(Math.max(0,2*(E+Math.cos(x))))]});
 const ket=(p,s,w)=>{let o='',t=[],e=null;const z=()=>{if(t.length>1)o+=vonal(ut(t,q=>q[0],q=>q[1]),s,e?w:w*.7,e?'':'opacity:.4');};for(const q of p){const elol=Math.cos(q[0])>=0;if(elol!==e){z();t=t.length?[t.at(-1)]:[];e=elol}t.push(P(q))}z();return o};
 const lista=[[-.6,A,1.3],[.2,A,1.3],[1,V,2.2],[2,K,1.3]];
 return svg('Balra az inga kiterített fázissíkja, jobbra ugyanez egy hengerre tekerve, a két szél összeér',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KITERÍTVE')}${cim(259,'FELTEKERVE')}${L.tg}${lista.map(([E,s,w])=>[1,-1].map(j=>L.rajz(szint(E,j),s,w)).join('')).join('')}${L.fix(0,0,'be')}${L.fix(-3.12,0,'ki')}${L.fix(3.12,0,'ki')}
 <path class="fax" d="M${cx-R} 38V130M${cx+R} 38V130" style="opacity:.6"/><ellipse class="fax" cx="${cx}" cy="34" rx="${R}" ry="7" style="fill:none;opacity:.6"/>${lista.map(([E,s,w])=>[1,-1].map(j=>ket(szint(E,j),s,w)).join('')).join('')}${fix(...P([0,0]),'be')}${fix(...P([PI,0]),'ki',3.4)}${ft(428,100,'lent')}${ft(428,72,'fejjel lefelé'.slice(0,0))}`)})();

/* 135. lap: átfordulások */
const atfordul=(()=>{const L=lap(14,8,452,134,-2.4,7.6*PI,-2.3,3.9),f=s=>[s[1],-Math.sin(s[0])-.1*s[1]];
 return svg('Csillapított inga különböző indulósebességekkel: a pályák más és más völgyben állnak meg',`${doboz(14,452,8,134)}<path class="fax" d="M17 ${L.Y(0)}H463" style="opacity:.5"/>${[[2,A],[2.5,V],[3,K],[3.5,A]].map(([v,s])=>L.palya(f,[0,v],70,s,1.6,{hatra:0,nyil:0})).join('')}${[0,1,2,3].map(k=>L.fix(2*PI*k,0,'be')+ft(L.X(2*PI*k),137,k?k+'×':'0','middle')).join('')}${[0,1,2,3].map(k=>L.fix(PI+2*PI*k,0,'ki',3.4)).join('')}${ft(460,137,'átfordulás','end')}${[2,2.5,3,3.5].map(v=>ft(L.X(0)-5,L.Y(v)+3,String(v).replace('.',','),'end')).join('')}`)})();

/* 136. lap: index */
const index=svg('Három zárt görbe a rajta lévő nyilakkal: csomó körül plusz egy, nyereg körül mínusz egy, fixpont nélkül nulla fordulat',[['+1',q=>[-q[0],-q[1]],'be'],['−1',q=>[q[0],-q[1]],'ki'],['0',q=>[1,.35*q[0]],0]].map(([c,f,t],i)=>{const x0=14+155*i,cx=x0+71,cy=84;let o=doboz(x0,142)+cim(x0+8,`INDEX ${c}`)+`<circle cx="${cx}" cy="${cy}" r="36" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>`;for(let k=0;k<12;k++){const a=k*PI/6,q=[Math.cos(a),Math.sin(a)],g=f(q),n=Math.hypot(...g),u=g[0]/n,v=-g[1]/n,px=cx+36*q[0],py=cy-36*q[1];o+=`<path d="M${(px-u*3).toFixed(1)} ${(py-v*3).toFixed(1)}L${(px+u*9).toFixed(1)} ${(py+v*9).toFixed(1)}" style="stroke:#a87420;stroke-width:1.6"/>`+hegy(px+u*9,py+v*9,u,-v,3.2)}return o+(t?fix(cx,cy,t):'')}).join(''));

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="6. fejezet · A fázissík">
  <p class="kicker">6. fejezet, a fázissík</p>
  <h2>Visszajön, vagy átpattan?</h2>
  <p class="dropcap">A 66. lap íve a teher alatt pattant át. Most nem terheljük, csak meglökjük. Kis lökésnél leng néhányat, és visszaáll. Nagyobbnál átpattan. A kettő között egyetlen sebesség a határ.</p>
  <figure class="fig">${nyito}<figcaption>Két indítás ugyanonnan, 0,78 és 0,84 sebességgel. A világos visszatér, a sötét átpattan. A vörös görbe választja el őket.</figcaption></figure>
  <p>Az 5. fejezet eszközei itt csak félig elegek. Megmondják, mi történik a fixpontok közvetlen közelében. Azt nem, hogy honnan melyikhez jutsz. Ehhez az egész sík kell.</p>
  <p>Képlettel ezt az egyenletet már nem érdemes megoldani. Rajzolni viszont lehet, és ha van két-három jó fogásod, meglepően kevés számolás elég hozzá.</p>
  <span class="folio">111</span>
</section>

<section class="pg chap" data-name="6.1 · Hogyan készül a térkép?">
  <p class="kicker">6.1, fázisportré</p>
  <h2>Hogyan készül a térkép?</h2>
  <p class="dropcap">Az ív egyenletébe visszakerül a tehetetlenség, és teszünk mellé egy kevés csillapítást. A csúcs magassága $x,$ a sebessége $v.$</p>
  <div class="formula">$$\dot x=v,\qquad \dot v=x-x^3-p-b\,v$$</div>
  <ol class="steps">
    <li><b>Nullvonalak.</b> Ahol $\dot x=0,$ ott a nyíl függőleges. Ahol $\dot v=0,$ ott vízszintes. Ez két görbe.</li>
    <li><b>Fixpontok.</b> A két görbe metszéspontjai. Itt áll meg a rendszer.</li>
    <li><b>Irányok.</b> A nullvonalak részekre vágják a síkot. Részenként elég egyetlen nyilat kiszámolni, a többi előjele ugyanaz.</li>
  </ol>
  <figure class="fig">${nullv}<figcaption>Fekete: v = 0. Vörös: v = (x − x³)/b. Terhelés nélkül, b = 0,6.</figcaption></figure>
  <p>Terheletlenül három fixpont van, a −1, a 0 és az 1. A két szélső az ív két nyugalmi alakja, a középső a kilapított helyzet. Hogy melyik milyen, azt a nyilakból már sejted. A 114. lapon kiszámoljuk.</p>
  <span class="folio">112</span>
</section>

<section class="pg chap" data-name="6.2 · Miért nem keresztezhetik egymást?">
  <p class="kicker">6.2, létezés és egyértelműség</p>
  <h2>A pályák falak</h2>
  <p class="dropcap">Ha a jobb oldal sima, minden pontból egyetlen út vezet tovább. Ezt a 39. lapon egy változóra láttuk, kettőre is igaz. A síkon viszont sokkal több következik belőle.</p>
  <figure class="fig">${zart}<figcaption>Jobbra a belülről induló pálya örökre bent marad. Ráadásul most éppen a zárt görbéhez simul.</figcaption></figure>
  <p>Egy pályán nem lehet átmenni. Ha van egy zárt pálya, akkor ami belül indult, az belül is marad. Ha a bent lévő egyetlen fixpont taszítja, akkor nincs hol megállnia, és végül egy zárt pályához kell simulnia. Ez a Poincaré–Bendixson-tétel, a 7. fejezetben még előkerül.</p>
  <p>Ezért nincs káosz a síkban. Nincs hová gabalyodni.</p>
  <p class="takeaway"><b>Gyakorlati haszna</b>Ha ismered a nyeregbe futó pályát, két részre vágtad a síkot, és tudod, hogy ezen semmi nem jut át. Két ilyen görbe többet ér száz szimulációnál.</p>
  <span class="folio">113</span>
</section>

<section class="pg chap" data-name="6.3 · Nagyíts rá a fixpontra">
  <p class="kicker">6.3, linearizálás</p>
  <h2>Nagyíts rá a fixpontra</h2>
  <p class="dropcap">Közelről minden sima görbe egyenes, és minden sima áramlás lineáris. A mátrixot a parciális deriváltak adják. Ez a Jacobi-mátrix, az ívnél:</p>
  <div class="formula">$$J=\begin{pmatrix}0&1\\1-3x^2&-b\end{pmatrix},\qquad \Delta=3x^2-1,\quad \tau=-b$$</div>
  <figure class="fig">${nagyit}<figcaption>A 112. lap három fixpontja nagyítva, b = 0,3. A középső nyereg, a két szélső stabil spirál.</figcaption></figure>
  <p>Az $x=0$ pontban $\Delta=-1,$ ez nyereg. Az $x=\pm1$ pontban $\Delta=2,$ és kis csillapításnál spirál. A 104. lap térképe most kapott értelmet.</p>
  <p><b>Számokkal.</b> A 66. lap acélívének csúcsára teszünk 100 kg tömeget, a rudakét elhanyagoljuk. Az időegység $\sqrt{ma^3/(EAh^2)}=0{,}0195$ s, a körfrekvencia ebben az egységben $\sqrt{3x^2-1}.$</p>
  <table class="mtab">
    <tr><th>Teher, P / Pkr</th><th>0</th><th>0,5</th><th>0,8</th><th>0,95</th></tr>
    <tr><td>Sajátfrekvencia, Hz</td><td class="n">11,5</td><td class="n">9,5</td><td class="n">7,3</td><td class="n">5,1</td></tr>
  </table>
  <p>A teherrel lágyul az ív, és a sajátfrekvencia a határon nullára esik. Ez roncsolás nélkül is mérhető.</p>
  <span class="folio">114</span>
</section>

<section class="pg chap" data-name="6.3 · Mikor csal a nagyító?">
  <p class="kicker">6.3, a határesetek</p>
  <h2>Mikor csal a nagyító?</h2>
  <p class="dropcap">Csomó, spirál, nyereg: ezeknél a lineáris kép típusa a valódi rendszerre is igaz. A centrumnál nem. A 105. lapon láttad, milyen vékony vonalon ül.</p>
  <p>Példa a légellenállás. Ez a sebesség négyzetével nő, ezért kis kitérésnél elsőrendben nulla:</p>
  <div class="formula">$$\ddot x+c\,\dot x|\dot x|+x=0$$</div>
  <figure class="fig">${leg}<figcaption>c = 0,1, egységnyi kitérésről. A vörös burkoló közelítő képlet, a lengés a pontos számítás.</figcaption></figure>
  <p>A linearizálás szerint ez centrum, örökké leng. Valójában lassan elhal. Kis $c$ esetén a kitérés jó közelítéssel:</p>
  <div class="formula">$$A(t)=\frac{A_0}{1+\dfrac{4\,c\,A_0}{3\pi}\,t}$$</div>
  <p>Az első felezéshez 3,75 lengés kell, a következőhöz már 7,5, az utánihoz 15. Ezt felezési idővel leírni nem lehet. Ha egy mért lecsengés vége feltűnően elnyúlik, gyanakodj ilyesmire, és ne számolj belőle egyetlen $\zeta$ értéket.</p>
  <span class="folio">115</span>
</section>

<section class="pg chap" data-name="6.4 · Ponty és kárász">
  <p class="kicker">6.4, versengő fajok</p>
  <h2>Ponty és kárász</h2>
  <p class="dropcap">Strogatznál nyulak és birkák legelnek egy réten. Mi maradjunk a tónál. Kerül bele kárász is, és ugyanazt eszi, mint a ponty. Mindkét létszámot ahhoz mérjük, amennyit a tó egyedül abból a fajból eltartana.</p>
  <div class="formula">$$\begin{aligned}\dot x&=x\,(1-x-1{,}5\,y)\\ \dot y&=0{,}8\,y\,(1-y-1{,}25\,x)\end{aligned}$$</div>
  <figure class="fig">${halak}<figcaption>Vízszintesen a ponty, függőlegesen a kárász. A vörös egyenesen a ponty, a feketén a kárász létszáma áll.</figcaption></figure>
  <p>Az 1,5 és az 1,25 azt jelenti, hogy a másik faj jobban zavar, mint a saját fajtárs. Az együtthatók kitaláltak, a szerkezet a lényeg.</p>
  <table class="mtab">
    <tr><th>Fixpont</th><th>Sajátértékek</th><th>Típus</th></tr>
    <tr><td>üres tó (0; 0)</td><td class="n">1; 0,8</td><td>instabil csomó</td></tr>
    <tr><td>csak ponty (1; 0)</td><td class="n">−1; −0,2</td><td>stabil csomó</td></tr>
    <tr><td>csak kárász (0; 1)</td><td class="n">−0,8; −0,5</td><td>stabil csomó</td></tr>
    <tr><td>együtt (0,57; 0,29)</td><td class="n">−0,92; 0,12</td><td>nyereg</td></tr>
  </table>
  <p>Létezik olyan arány, amelynél megvannak egymás mellett. Csak éppen nyereg, vagyis magától sosem marad fenn.</p>
  <span class="folio">116</span>
</section>

<section class="pg chap" data-name="6.4 · Hol a vízválasztó?">
  <p class="kicker">6.4, vonzási tartomány</p>
  <h2>Hol a vízválasztó?</h2>
  <p class="dropcap">Az egyik faj tehát kihal. Hogy melyik, azt az induló létszám dönti el, és a határ a nyeregbe futó pálya.</p>
  <figure class="fig">${vizv}<figcaption>Ugyanaz a tó, nyolc különböző telepítés. A vörös görbe az origóból indul, és a nyeregbe tart.</figcaption></figure>
  <p>Ami a görbe fölött indul, abból kárászos tó lesz, ami alatta, abból pontyos. A két oldal neve <i>vonzási tartomány</i>, a határé <i>szeparátrix</i>.</p>
  <table class="mtab">
    <tr><th>Ponty induláskor</th><th>Legfeljebb ennyi kárász fér mellé</th></tr>
    <tr><td>0,05</td><td class="n">0,039</td></tr>
    <tr><td>0,10</td><td class="n">0,069</td></tr>
    <tr><td>0,30</td><td class="n">0,168</td></tr>
    <tr><td>0,50</td><td class="n">0,256</td></tr>
  </table>
  <p>A határ közelében minden lassú. A két faj sokáig látszólag megvan egymás mellett, aztán az egyik eltűnik. Aki közben méri őket, joggal hiszi, hogy egyensúlyt lát.</p>
  <p class="takeaway"><b>Hogyan számolod ki?</b>A nyeregből indulsz, a stabil sajátirányban, és visszafelé járatod az időt. A befutó pályát előre nem lehet eltalálni, visszafelé viszont magától adódik.</p>
  <span class="folio">117</span>
</section>

<section class="pg chap" data-name="6.5 · Energia, mint magassági térkép">
  <p class="kicker">6.5, konzervatív rendszerek</p>
  <h2>Szintvonalak</h2>
  <p class="dropcap">Csillapítás nélkül nem kell pályát számolni. Az energia végig ugyanannyi, tehát a pályák az energia szintvonalai. Az ívnél:</p>
  <div class="formula">$$E=\frac{v^2}2+V(x),\qquad V(x)=\frac{x^4}4-\frac{x^2}2+p\,x$$</div>
  <figure class="fig">${szintek}<figcaption>Terheletlen ív. A nyolcas a gát magasságához tartozó szintvonal, belül leng, kívül oda-vissza pattog.</figcaption></figure>
  <p>A két völgy most centrum, és ezúttal valódi. Az energiának ott minimuma van, a szintvonal pedig a minimum körül zárt. Vonzó fixpont viszont nem létezhet, mert oda minden energiaszintről érkeznének.</p>
  <p>Az átpattanáshoz szükséges sebesség egy sor: $v^2/2$ legyen legalább a gát magassága.</p>
  <table class="mtab">
    <tr><th>Teher, P / Pkr</th><th>0</th><th>0,5</th><th>0,8</th><th>0,95</th></tr>
    <tr><td>Küszöbsebesség, m/s</td><td class="n">3,6</td><td class="n">2,1</td><td class="n">1,1</td><td class="n">0,4</td></tr>
  </table>
  <p>Ez a 114. lap 100 kilós íve. A 80 százalékig kihasznált szerkezet papíron rendben van, de egy 1,1 m/s-os lökés átviszi. A tömeg súlya a $P$-be tartozik, a 0-s oszlop tehát elvi.</p>
  <span class="folio">118</span>
</section>

<section class="pg chap" data-name="6.5 · A hirtelen rátett teher">
  <p class="kicker">6.5, mérnöki kitérő</p>
  <h2>A hirtelen rátett teher</h2>
  <p class="dropcap">A 66. lapon 10,1 kN volt az átpattanás ereje, lassan növelt teherrel. Most tedd rá az egészet egyszerre.</p>
  <p>Az ív ilyenkor még a régi alakjában van, a táj viszont már az új. A csúcs elindul lefelé, túllendül az egyensúlyán, és ha a gát alacsonyabb, mint ahonnan indult, átmegy rajta.</p>
  <figure class="fig">${hirtelen}<figcaption>Csillapítás nélkül a csúcs az induló szintig juthat fel. Balra ez kevés, jobbra elég.</figcaption></figure>
  <p>A határ pontosan kijön, a levezetés a 123. lapon van:</p>
  <div class="formula">$$p_{din}=\frac8{27}=0{,}296,\qquad \frac{p_{din}}{p_{kr}}=\frac{4\sqrt3}9=0{,}77$$</div>
  <p>Tehát 10,1 kN helyett 7,8 kN elég, csillapítás nélkül. A csillapítás segít, de nem ment meg. Ha $b=0{,}1,$ ami terheletlen ívnél 3,5 százalékos csillapítás, az arány 0,81.</p>
  <p class="takeaway"><b>Mérnökszemmel</b>A kétszeres dinamikus tényező a lineáris rendszer szabálya. Átpattanásnál nem a feszültség duplázódik, hanem a teherbírás csökken, itt 23 százalékkal. Az arány csak erre a lapos kétrudas ívre érvényes, más szerkezetre újra kell számolni.</p>
  <span class="folio">119</span>
</section>

<section class="pg chap" data-name="6.6–6.7 · Az inga hengeren">
  <p class="kicker">6.6 és 6.7, az inga</p>
  <h2>Az inga hengeren</h2>
  <p class="dropcap">A 10. lapon már láttad az inga teljes képét. Most már meg is tudod mondani, miért olyan. Lent $\Delta=1,$ az centrum. Fejjel lefelé $\Delta=-1,$ az nyereg.</p>
  <div class="formula">$$E=\frac{v^2}2-\cos\theta$$</div>
  <figure class="fig">${henger}<figcaption>A bal és a jobb szél ugyanaz a helyzet. Hengerre tekerve a két szélső nyereg egyetlen pont lesz, hátul.</figcaption></figure>
  <p>Az állapot egy szög és egy sebesség. A szög körbeér, a sebesség nem, ezért a természetes helye a henger. Az átforduló pályák is zártak rajta, csak a hengert kerülik meg.</p>
  <p>Az inga egyenlete visszafelé is ugyanaz: ha filmre veszed és fordítva játszod le, senki nem veszi észre. Ez az <i>időtükrözési szimmetria</i>, és elég ahhoz, hogy a lineáris centrum valódi centrum maradjon. Energia sem kell hozzá.</p>
  <p>Légellenállással a film már árulkodik. Ezért nem maradt meg a centrum a 115. lapon.</p>
  <span class="folio">120</span>
</section>

<section class="pg chap" data-name="6.7 · Hányszor fordul át?">
  <p class="kicker">6.7, csillapított inga</p>
  <h2>Hányszor fordul át?</h2>
  <p class="dropcap">Lökd meg a lógó ingát, és számold az átfordulásokat. Kevés csillapítással a válasz szakaszonként ugrik.</p>
  <figure class="fig">${atfordul}<figcaption>Kiterítve, b = 0,1. Mind a négy ugyanonnan indul, csak más sebességgel, és négy különböző völgyben áll meg.</figcaption></figure>
  <table class="mtab">
    <tr><th>Átfordulás</th><th>Indulósebesség, √(g/L)</th><th>1 méteres ingánál, m/s</th></tr>
    <tr><td>csillapítás nélkül</td><td class="n">2,00</td><td class="n">6,3</td></tr>
    <tr><td>legalább 1</td><td class="n">2,20</td><td class="n">6,9</td></tr>
    <tr><td>legalább 2</td><td class="n">2,71</td><td class="n">8,5</td></tr>
    <tr><td>legalább 3</td><td class="n">3,26</td><td class="n">10,2</td></tr>
  </table>
  <p>A küszöbök között sávok vannak. Egy sávon belül a sebesség pontos értéke mindegy, a határon viszont ezredrész is számít. A szeparátrix itt minden nyeregből visszafelé kígyózik, és felszeleteli a síkot.</p>
  <p>Ugyanez történik az ívnél. Ha gyenge a csillapítás, a nagy lökés átviszi, a még nagyobb vissza is hozza, a következő megint átviszi. Ezt a kísérletben ki is színezzük.</p>
  <span class="folio">121</span>
</section>

<section class="pg chap" data-name="6.8 · Az index">
  <p class="kicker">6.8, index</p>
  <h2>Amit a nyilak körbejárása elárul</h2>
  <p class="dropcap">Rajzolj egy zárt görbét a síkra úgy, hogy ne menjen át fixponton. Járd körbe az óramutatóval ellentétesen, és számold, hányat fordul közben a nyíl. Ez az <i>index</i>.</p>
  <figure class="fig">${index}<figcaption>Csomónál a nyíl veled együtt fordul egyet. Nyeregnél egyet, de visszafelé. Fixpont nélkül csak ingadozik.</figcaption></figure>
  <p>Csomó, spirál és centrum indexe +1, a nyeregé −1. Ha több fixpontot kerülsz meg, összeadódnak.</p>
  <p>Mire jó ez? Egy zárt pályán a nyíl végig érintő, tehát pontosan egyet fordul. Ebből következik, hogy <b>zárt pálya belsejében mindig van fixpont, és az indexeik összege 1</b>. Az ívet kívülről megkerülő pályánál ez $1-1+1=1.$ Stimmel.</p>
  <p>A tónál viszont az együttélés pontja nyereg, egyedül −1. A többi fixpont a tengelyeken ül, a tengelyek pedig pályák, azokon egy ciklus nem mehet át. Ponty és kárász létszáma ebben a modellben tehát nem hullámozhat örökké. Egyetlen integrál nélkül kijött.</p>
  <span class="folio">122</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (6. fejezet)">
  <p class="kicker">6. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Mi van az együttélés pontjában?</b> A nullvonalak: $x+1{,}5y=1$ és $1{,}25x+y=1.$ Ebből $x=4/7,$ $y=2/7.$ A Jacobi-mátrix itt $\begin{pmatrix}-x&-1{,}5x\\-y&-0{,}8y\end{pmatrix},$ mert $0{,}8\cdot1{,}25=1.$ A determináns $0{,}8xy-1{,}5xy=-0{,}7xy=-0{,}114.$ Negatív, tehát nyereg. A nyomot meg se kell nézni.</li>
    <li><b>Honnan jön a 8/27?</b> Az ív $x=1$-ről, nyugalomból indul. Éppen akkor jut át, ha $V(x_s)=V(1),$ ahol $x_s$ a nyereg, tehát $p=x_s-x_s^3.$ Rendezve $\tfrac14(1-x_s^2)^2=p\,(1-x_s).$ A $p$ helyére $x_s(1-x_s)(1+x_s)$ kerül, és egyszerűsítés után $1+x_s=4x_s.$ Innen $x_s=\tfrac13,$ és $p=\tfrac13-\tfrac1{27}=\tfrac8{27}.$</li>
    <li><b>Mekkora sebesség kell terheletlenül?</b> A gát magassága $V(0)-V(1)=\tfrac14,$ ezért $v=\sqrt{2\cdot\tfrac14}=0{,}707.$ A sebesség egysége $h/T=0{,}1/0{,}0195=5{,}12$ m/s, tehát 3,6 m/s. Ha $b=0{,}1,$ számítógéppel 0,769 jön ki, vagyis 3,9 m/s. A csillapítás itt 9 százalékot ér.</li>
  </ol>
  <p class="takeaway"><b>Sorrend</b>Fixpontok, Jacobi-mátrix, a nyeregből visszafelé a szeparátrix. A többi pályát már szabad kézzel is be tudod rajzolni.</p>
  <span class="folio">123</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 6. fejezet">
  <p class="kicker">6. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Nullvonal.</b> Ahol az egyik sebesség nulla. A nullvonalak metszéspontja fixpont.</li>
    <li><b>Linearizálás.</b> Csomónál, spirálnál és nyeregnél megbízható. Centrumnál nem.</li>
    <li><b>Szeparátrix.</b> A nyeregbe futó pálya. Ez választja szét a sorsokat, és visszafelé számolva kapod meg.</li>
    <li><b>Energia.</b> Ha megmarad, a pályák a szintvonalai, és vonzó fixpont nincs.</li>
    <li><b>Index.</b> Zárt pálya belsejében az indexek összege 1. Nyereg köré önmagában nem fér ciklus.</li>
    <li><b>Teher és lökés.</b> A statikai tartalék és a lökéssel szembeni tartalék két különböző szám.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A tóban a ponty 0,3, a kárász 0,2. Ki marad meg? A 117. lap táblázata elég hozzá.</li>
      <li>Miért nem lehet egy zárt pálya belsejében pontosan két fixpont, ha egyik sem elfajult?</li>
      <li>Az ív csúcsán a tömeget megnégyszerezed. Hogyan változik a sajátfrekvencia, a küszöbsebesség és a 7,8 kN?</li>
    </ol>
  </div>
  <span class="folio">124</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (6. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Jobbra az ív fázissíkja. Minden pontjáról kiszámoljuk, hová jut, és aszerint színezzük. A sárgás részről visszatér a felső helyzetbe, a kékről átpattan. A szín először durva, aztán finomodik.</p>
  <ol class="steps">
    <li><b>Kis lökés, nagy lökés.</b> A két indítás között alig van különbség. Nézd meg, hogyan esnek a határ két oldalára.</li>
    <li><b>Kattints a síkra.</b> Onnan indul az ív. Vízszintesen a helyét, függőlegesen a sebességét választod.</li>
    <li><b>Gyenge fék.</b> A két szín csíkokban csavarodik egymásba. Kifelé egyre vékonyabbak, ott már a kattintásod pontatlansága dönt.</li>
    <li><b>Fék nélkül.</b> Nincs szín, mert nincs hová megérkezni. A pálya szintvonal.</li>
    <li><b>Terhelt ív.</b> A sárga tartomány összemegy. A nyugalmi alak ugyanolyan stabil, mint volt, csak könnyebb kiütni belőle.</li>
    <li><b>Hirtelen teher.</b> A kritikus teher 80 százaléka, nyugalomból indítva. Átpattan, pedig statikailag megfelel.</li>
  </ol>
  <p>A küszöbsebesség kijelzője azt mutatja, a nyugalmi helyzetből mekkora lökés kell. Húzd a terhet 1 felé, és nézd, hogyan fogy el.</p>
  <span class="folio">125</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Lökd meg az ívet">
  <div class="demo-head"><h3>Lökd meg az ívet</h3><span>kattints a színes síkra</span></div>
  <div class="demo" data-demo="strogatz-f">
    <div class="dcv"><canvas aria-label="Balra a mozgó ív, jobbra a fázissík a két vonzási tartomány színeivel, alul a csúcs magassága az időben"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész esetek">
        <button class="chip on" type="button" data-preset="kis">Kis lökés</button>
        <button class="chip" type="button" data-preset="nagy">Nagy lökés</button>
        <button class="chip" type="button" data-preset="gyenge">Gyenge fék</button>
        <button class="chip" type="button" data-preset="nulla">Fék nélkül</button>
        <button class="chip" type="button" data-preset="teher">Terhelt ív</button>
        <button class="chip" type="button" data-preset="hirtelen">Hirtelen teher</button>
      </div>
      <div class="rowc"><label for="sn-p">teher</label><input id="sn-p" type="range" data-k="p" min="0" max="1.1" step="0.01" value="0"><span class="val" data-v="p">0,00</span></div>
      <div class="rowc"><label for="sn-b">csillapítás</label><input id="sn-b" type="range" data-k="b" min="0" max="0.6" step="0.01" value="0.15"><span class="val" data-v="b">0,15</span></div>
      <div class="readout"><span>ez a lökés: <b data-s>—</b></span><span>küszöbsebesség: <b data-kv>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">A teher a statikus határhoz mérve. A küszöb a felső nyugalmi helyzetből, lefelé lökve értendő.</p>
  <span class="folio">126</span>
</section>
`,6);
}
