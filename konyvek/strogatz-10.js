'use strict';
/* V. kötet, 10. fejezet: Egydimenziós leképezések. Az ábrák az egyenletekből számolódnak. */
{
const{ut,V,A,K,vonal,doboz,sor,fix}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const lg=r=>x=>r*x*(1-x),sorozat=(f,x,n)=>{const o=[x];while(n--)o.push(x=f(x));return o};
const pontok=(o,X,Y,s=V,r=2.1)=>vonal('M'+o.map((v,i)=>`${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join('L'),s,1)+o.map((v,i)=>`<circle cx="${X(i).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="${r}" fill="#3a2c1c"/>`).join('');
/* pókháló: f görbéje, az átló és a lépcső */
const halo=(f,x0,n,X,Y,a=0,b=1,ki=0)=>{let x=x0,d='';for(let i=0;i<n;i++){const y=f(x);if(i>=ki)d+=`${d?'L':'M'}${X(x).toFixed(1)} ${(i===ki&&!ki?Y(a):Y(x)).toFixed(1)}L${X(x).toFixed(1)} ${Y(y).toFixed(1)}L${X(y).toFixed(1)} ${Y(y).toFixed(1)}`;x=y}return`<path class="fax" d="M${X(a)} ${Y(a)}L${X(b)} ${Y(b)}" style="opacity:.6"/>`+vonal(ut(sor(a,b,80,t=>[t,f(t)]),q=>X(q[0]),q=>Y(q[1])),V,2.2)+`<path d="${d}" style="fill:none;stroke:#3a2c1c;stroke-width:1"/>`};

/* 161. lap */
const nyito=svg('A tó létszáma három szaporodási ütemnél: beáll, kétévente váltakozik, kiszámíthatatlan',[[2.8,'SZELÍD: BEÁLL'],[3.3,'ERŐSEBB: PÁROS'],[3.9,'MÉG ERŐSEBB']].map(([r,c],i)=>{const x=14+155*i;return doboz(x,142)+cim(x+8,c)+pontok(sorozat(lg(r),.1,24),j=>x+9+j*5.1,v=>136-v*102,i===2?V:A,1.7)}).join(''));

/* 162. lap: pókháló */
const poko=(()=>{const X=x=>64+x*122,Y=y=>139-y*108,o=sorozat(Math.cos,.2,14);return svg('Balra a koszinusz pókhálója a 0,739-es fixpont körül, jobbra ugyanez a sorozat',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A PÓKHÁLÓ')}${cim(259,'A KIJELZŐ')}${halo(Math.cos,.2,9,X,Y)}${fix(X(.73909),Y(.73909),'be')}${ft(58,46,'cos x','end')}${ft(X(.3)+5,Y(.3)+8,'y = x')}${teng(256,462,139,140,32,262)}<path class="fak" d="M262 ${139-.739*100}H460"/>${pontok(o,i=>266+i*13.5,v=>139-v*100)}${ft(460,56,'0,739','end')}`)})();

/* 163. lap: négy meredekség */
const negy=svg('Pókháló négy meredekségnél: 0,6 lépcső befelé, −0,7 spirál befelé, −1,2 spirál kifelé, 1,3 lépcső kifelé',[[.6,'0,6'],[-.7,'−0,7'],[-1.2,'−1,2'],[1.3,'1,3']].map(([m,c],i)=>{const x=14+116*i,X=q=>x+52+q*42,Y=q=>84-q*48,f=q=>m*q,s=Math.abs(m)>1?.22:.95;let q=s,d=`M${X(q)} ${Y(q)}`;for(let k=0;k<(Math.abs(m)>1?(m>0?5:7):10);k++){const y=f(q);d+=`L${X(q).toFixed(1)} ${Y(y).toFixed(1)}L${X(y).toFixed(1)} ${Y(y).toFixed(1)}`;q=y}return doboz(x,104)+cim(x+8,c)+`<path class="fax" d="M${X(-1.1)} ${Y(-1.1)}L${X(1.1)} ${Y(1.1)}" style="opacity:.6"/>`+vonal(`M${X(-Math.min(1.1,1.12/Math.abs(m)))} ${Y(-m*Math.min(1.1,1.12/Math.abs(m)))}L${X(Math.min(1.1,1.12/Math.abs(m)))} ${Y(m*Math.min(1.1,1.12/Math.abs(m)))}`,V,2.2)+`<path d="${d}" style="fill:none;stroke:#3a2c1c;stroke-width:1"/>`+fix(X(0),Y(0),Math.abs(m)<1?'be':'ki',3.6)}).join(''));

/* 164. lap: pókhálók */
const haromhalo=svg('A tó pókhálója három ütemnél: egy pont, kettős hurok, kusza háló',[[2.8,'r = 2,8'],[3.3,'r = 3,3'],[3.9,'r = 3,9']].map(([r,c],i)=>{const x=14+155*i,X=q=>x+17+q*108,Y=q=>138-q*108;return doboz(x,142)+cim(x+8,c)+halo(lg(r),.12,i===2?46:i?40:34,X,Y,0,1,i===1?20:0)}).join(''));

/* 165. lap: a fa */
const faut=(r0,r1,X,Y,o,n,v0=0,v1=1)=>{let d='';for(let i=0;i<=o;i++){const r=r0+(r1-r0)*i/o,f=lg(r),L=new Set;let x=.5;for(let k=0;k<900;k++)x=f(x);for(let k=0;k<n;k++){x=f(x);if(x>=v0&&x<=v1)L.add(Math.round(Y(x)*2)/2)}for(const y of L)d+=`M${X(r).toFixed(1)} ${y}h.8`}return`<path d="${d}" style="fill:none;stroke:#8c1d1d;stroke-width:.7"/>`};
const fa=(()=>{const X=r=>50+(r-2.6)*284,Y=x=>134-x*122;return svg('A tó hosszú távú létszáma a szaporodási ütem függvényében: ágak kettőződnek, majd káoszba sűrűsödnek',`${doboz(14,452,8,134)}${teng(44,460,136,138,12,50)}${faut(2.6,4,X,Y,440,70)}${[3,3.449,3.57].map((r,i)=>`<path class="fak" d="M${X(r)} 138V124" style="marker-end:none"/>`+ft(X(r),i%2?118:118,['3','3,45','3,57'][i],'middle')).join('')}${ft(60,22,'létszám')}${ft(460,130,'r','end')}`)})();

/* 166. lap: f² */
const ketto=svg('A kétlépéses szabály görbéje 3 alatt egyszer, 3 fölött háromszor metszi az átlót',[[2.7,'r = 2,7'],[3,'r = 3'],[3.35,'r = 3,35']].map(([r,c],i)=>{const x=14+155*i,X=q=>x+17+q*108,Y=q=>138-q*108,f=lg(r),g=q=>f(f(q)),k=1-1/r,D=Math.sqrt(Math.max(0,(r-3)*(r+1)));return doboz(x,142)+cim(x+8,c)+`<path class="fax" d="M${X(0)} ${Y(0)}L${X(1)} ${Y(1)}" style="opacity:.6"/>`+vonal(ut(sor(0,1,90,t=>[t,g(t)]),q=>X(q[0]),q=>Y(q[1])),V,2.2)+fix(X(k),Y(k),i===2?'ki':i===1?'fel':'be',3.6)+(i===2?[1,-1].map(j=>{const p=(r+1+j*D)/(2*r);return fix(X(p),Y(p),'be',3.6)}).join(''):'')}).join(''));

/* 167. lap: szabályozó */
const szab=svg('A szabályozott érték négy erősítésnél: lassan beáll, gyorsan beáll, billeg, összevissza ugrál',[[.4,'0,4'],[1,'1'],[2.2,'2,2'],[2.8,'2,8']].map(([g,c],i)=>{const x=14+116*i,f=q=>q*(1+g*(1-q));return doboz(x,104)+cim(x+8,`ERŐSÍTÉS: ${c}`)+`<path class="fak" d="M${x+5} ${136-72}h94" style="marker-end:none"/>`+pontok(sorozat(f,.35,16),j=>x+8+j*5.5,v=>136-v*72,i>1?V:A,1.7)}).join(''));

/* 168. lap: ablak és szakaszosság */
const ablak=(()=>{const X=r=>24+(r-3.8)*2900,Y=x=>138-x*106,o=sorozat(lg(1+Math.sqrt(8)-1e-4),.5,1400).slice(700,850);return svg('Balra a hármas ablak a fában, jobbra az ablak előtti jel: hosszú, majdnem hármas szakaszok, köztük kitörések',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A HÁRMAS ABLAK')}${cim(259,'KÖZVETLENÜL ELŐTTE')}${faut(3.8,3.868,X,Y,210,110)}${ft(X(3.835),Y(.7),'3 pont','middle')}${o.map((v,i)=>`<circle cx="${(253+i*1.38).toFixed(1)}" cy="${(136-v*100).toFixed(1)}" r="1.3" fill="#8c1d1d"/>`).join('')}`)})();

/* 169. lap: Ljapunov-kitevő */
const ljap=(()=>{const X=r=>54+(r-2.9)*362,Y=l=>62-l*52,q=sor(2.9,4,640,r=>{const f=lg(r);let x=.4,s=0;for(let i=0;i<300;i++)x=f(x);for(let i=0;i<900;i++){x=f(x);s+=Math.log(Math.abs(r*(1-2*x))+1e-12)}return[r,Math.max(-1.42,s/900)]});return svg('A Ljapunov-kitevő a szaporodási ütem függvényében: 3,57 alatt negatív, fölötte pozitív, benyúló negatív tüskékkel',`${doboz(14,452,8,134)}${teng(48,460,62,138,12,54)}${vonal(ut(q,s=>X(s[0]),s=>Y(s[1])),V,1.1)}${ft(60,24,'kitevő')}${ft(60,56,'káosz')}${ft(60,76,'rend')}${ft(X(3.57),56,'3,57','end')}${ft(X(3.835)+3,118,'3,83')}${ft(452,136,'r','end')}`)})();

/* 170. lap: két fa */
const ketfa=(()=>{const F=(x0,c,g,r0,r1)=>{let d='';const Y=x=>136-x*104;for(let i=0;i<=210;i++){const r=r0+(r1-r0)*i/210,L=new Set;let x=.5;for(let k=0;k<600;k++)x=g(r,x);for(let k=0;k<50;k++){x=g(r,x);L.add(Math.round(Y(x)*2)/2)}for(const y of L)d+=`M${(x0+6+i*.985).toFixed(1)} ${y}h.8`}return doboz(x0,219)+cim(x0+12,c)+`<path d="${d}" style="fill:none;stroke:#8c1d1d;stroke-width:.7"/>`};return svg('Két különböző szabály fája: a parabola és a szinusz ugyanazt az elágazó mintát adja',F(14,'PARABOLA',(r,x)=>r*x*(1-x),2.8,4)+F(247,'SZINUSZ',(r,x)=>r*Math.sin(PI*x),.68,1))})();

/* 171. lap: mérések */
const meres=(()=>{const X=v=>150+(v-3)*122;return svg('Hat mérés hibasávval: mindegyik a 4,669-es érték közelében',`${doboz(14,452,8,134)}<path d="M${X(4.669)} 14V126" style="stroke:#8c1d1d;stroke-width:2"/>${[['higany',4.4,.1],['víz',4.3,.8],['dióda (1981)',4.5,.6],['dióda (1982)',4.3,.1],['tranzisztor',4.7,.3],['Josephson-modell',4.5,.3]].map(([n,m,h],i)=>{const y=25+i*18;return ft(140,y+3,n,'end')+`<path d="M${X(m-h)} ${y}H${X(m+h)}M${X(m-h)} ${y-4}v8M${X(m+h)} ${y-4}v8" style="stroke:#3a2c1c;stroke-width:1.3"/><circle cx="${X(m)}" cy="${y}" r="3.2" fill="#a87420"/>`}).join('')}${[3.5,4,4.5,5].map(v=>ft(X(v),138,String(v).replace('.',','),'middle')).join('')}${ft(X(4.669)+6,22,'4,669')}`)})();

/* 172. lap: renormálás */
const renorm=(()=>{const R1=1+Math.sqrt(5),R0=2,f=lg(R1),g=x=>f(f(x)),al=-(R0/4-.5+(f(.5)-.5))/(g(.5)-.5||1),X=x=>28+x*108*1.8,Y=y=>138-y*106,a=.5,b=1-1/R1,h=Math.abs(b-a)*1,U=x=>356+x*148,W=y=>42-y*196;
 /* mindkét görbe a fél körül: f(R0) és az átméretezett f²(R1), f⁴(R2) */
 const R2=3.4985616993277,f2=lg(R2),g4=x=>f2(f2(f2(f2(x)))),d1=f(.5)-.5,d2=f2(f2(.5))-.5,c0=x=>lg(R0)(.5+x)-.5,s1=1/(1-1/R1-.5),k0=1/.5;
 const n0=sor(-.68,.68,60,x=>[x,(lg(R0)(.5+x*.5)-.5)/.5*1]),wid1=.5/2.6547,wid2=wid1/2.5318,n1=sor(-.68,.68,60,x=>[x,-(g(.5-x*wid1)-.5)/wid1]),n2=sor(-.68,.68,60,x=>[x,(g4(.5+x*wid2)-.5)/wid2]);
 return svg('Balra az f és f² görbéje, középen egy kis négyzetben lekicsinyített parabola; jobbra három egymás utáni nagyítás majdnem fedi egymást',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KÉT LÉPÉS: f²')}${cim(259,'NAGYÍTVA, MEGFORDÍTVA')}<path class="fax" d="M${X(0)} ${Y(0)}L${X(1)} ${Y(1)}" style="opacity:.5"/>${vonal(ut(sor(0,1,80,x=>[x,f(x)]),q=>X(q[0]),q=>Y(q[1])),K,1.2,SZ)}${vonal(ut(sor(0,1,120,x=>[x,g(x)]),q=>X(q[0]),q=>Y(q[1])),V,2.2)}<rect x="${X(.5-.1910)}" y="${Y(.691)}" width="${X(.691)-X(.309)}" height="${Y(.309)-Y(.691)}" style="fill:#a87420;fill-opacity:.16;stroke:#3a2c1c;stroke-width:1.1"/><path class="fax" d="M252 42H462M356 30V138" style="opacity:.4"/>${[[n0,A,3.4],[n1,V,2],[n2,K,1]].map(([n,s,w])=>vonal(ut(n.filter(q=>q[1]>-.48),q=>U(q[0]),q=>W(q[1])),s,w)).join('')}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="10. fejezet · Egydimenziós leképezések">
  <p class="kicker">10. fejezet, egydimenziós leképezések</p>
  <h2>A tó, amely évente egyszer számol</h2>
  <p class="dropcap">A 32. lap pontyai folyamatosan szaporodtak. A valódi ponty évente egyszer ívik. A jövő évi létszám az ideiből következik, és közben nincs semmi, ami finoman igazítana rajta. Ez apró különbségnek látszik.</p>
  <figure class="fig">${nyito}<figcaption>Ugyanaz a tó, ugyanaz a szabály, háromféle szaporodási ütem. Minden pont egy év.</figcaption></figure>
  <p>Az egyenes vonalon mozgó pont nem tudott rezegni, erről szólt a 40. lap. Itt tud, mert lépked, és lépve át lehet ugrani a célon. Aki túllépett, visszafordul, és megint túllép. Ebből lesz előbb kétéves ütem, aztán négyéves, végül káosz.</p>
  <p>Az előző fejezet végén a Lorenz-rendszerből egyetlen görbe maradt, amelyet ismételgetni kellett. Most csak ezt az ismételgetést nézzük. A legegyszerűbb káosz, amit ismerünk, egy zsebszámológépen is elfér.</p>
  <span class="folio">161</span>
</section>

<section class="pg chap" data-name="10.1 · A pókháló">
  <p class="kicker">10.1, fixpont és pókháló</p>
  <h2>A pókháló</h2>
  <p class="dropcap">Vegyél elő egy számológépet, állítsd radiánra, üss be bármit, és nyomkodd a koszinusz gombot. Tizenöt nyomás után már alig változik: 0,739.</p>
  <div class="formula">$$x_{n+1}=f(x_n)$$</div>
  <figure class="fig">${poko}<figcaption>Függőlegesen a görbéig, vízszintesen az átlóig, és elölről.</figcaption></figure>
  <p>A rajz szabálya egyszerű. A görbe megmondja a következő értéket, az átló visszaviszi a vízszintes tengelyre, hogy abból induljon az újabb lépés. A neve <i>pókháló</i>. Ahol a görbe metszi az átlót, ott $f(x)=x,$ tehát ha odaérsz, ott maradsz. Ez a fixpont.</p>
  <p>Az áramlásoknál a görbe nulláit kerestük, itt az átlóval való metszéspontokat. A többi rajzos fogás ugyanúgy működik.</p>
  <p class="takeaway"><b>Mire való?</b>Mindenre, ami lépésekben halad: évenkénti létszám, kamat, havi készlet, mintavételes szabályozó, és minden számítás, amelyet addig ismételsz, amíg be nem áll.</p>
  <span class="folio">162</span>
</section>

<section class="pg chap" data-name="10.1 · Mikor áll be?">
  <p class="kicker">10.1, stabilitás</p>
  <h2>Mikor áll be?</h2>
  <p class="dropcap">A fixpont közelében a görbe egyenes, és egyetlen szám dönt: a meredeksége. Az eltérés lépésenként ennyiszeresére változik.</p>
  <div class="formula">$$\eta_{n+1}=f'(x^*)\,\eta_n\qquad\text{stabil, ha}\quad|f'(x^*)|\lt1$$</div>
  <figure class="fig">${negy}<figcaption>Pozitív meredekségnél lépcső, negatívnál spirál. Az első kettő befelé tart, a másik kettő kifelé.</figcaption></figure>
  <p>Az áramlásoknál elég volt az előjel. Itt a nagyság is számít, és a negatív meredekség külön eset: minden lépésben a túloldalra kerülsz. A koszinusznál −0,67, ezért közeledik billegve, és 12 lépés kell, amíg az eltérés a századára csökken.</p>
  <p><b>Ismerős példa.</b> A másodrendű elmozdulást sokszor ismétléssel számoljuk: $x_{n+1}=x_0+\dfrac P{P_{kr}}\,x_n.$ A meredekség maga a kihasználtság. Ha $P/P_{kr}=0{,}5,$ a hiba lépésenként feleződik. Ha 0,9, akkor 44 lépés kell egy század pontossághoz. Ha 1, sosem áll be. A lassú iteráció itt nem a program hibája, hanem a szerkezet üzenete.</p>
  <span class="folio">163</span>
</section>

<section class="pg chap" data-name="10.2 · A tó pókhálója">
  <p class="kicker">10.2, a logisztikus leképezés</p>
  <h2>A tó pókhálója</h2>
  <p class="dropcap">Mérjük a létszámot ahhoz a legnagyobbhoz, amelynél a tó összeomlik. Kevés halnál a szaporodás $r$-szeres, sok halnál az élelem fogy el:</p>
  <div class="formula">$$x_{n+1}=r\,x_n\,(1-x_n),\qquad 0\le r\le4$$</div>
  <figure class="fig">${haromhalo}<figcaption>Ugyanaz a parabola egyre magasabbra húzva. A középső képen csak a beállt állapot látszik, egy négyszögletes hurok.</figcaption></figure>
  <table class="mtab">
    <tr><th>r</th><th>Mi történik hosszú távon?</th><th>Létszám ezer férőhelynél</th></tr>
    <tr><td>1 alatt</td><td>kihal</td><td class="n">0</td></tr>
    <tr><td>2,8</td><td>beáll</td><td class="n">643</td></tr>
    <tr><td>3,3</td><td>kétévente ismétlődik</td><td class="n">824, 479</td></tr>
    <tr><td>3,5</td><td>négyévente</td><td class="n">875, 383, 827, 501</td></tr>
    <tr><td>3,9</td><td>soha</td><td class="n">nincs mit leírni</td></tr>
  </table>
  <p>Robert May biológus 1976-ban azzal a kéréssel írt erről a képletről, hogy tanítsák minden diáknak. Aki sokáig csak lineáris feladatot látott, nem hiszi el, hogy ilyen egyszerű szabályból rendetlenség lehet. Aki egyszer végigszámolta, többé nem keres minden ingadozás mögött külső okot.</p>
  <span class="folio">164</span>
</section>

<section class="pg chap" data-name="10.2 · A fa">
  <p class="kicker">10.2, a pályadiagram</p>
  <h2>A fa</h2>
  <p class="dropcap">Számoljuk végig minden $r$-re. Dobjuk el az első évszázadokat, és csak azt ábrázoljuk, ami utána megmarad.</p>
  <figure class="fig">${fa}<figcaption>Egy függőleges metszet egyetlen tó sorsa. Egy pont: állandó létszám. Két pont: kétéves ütem. Sáv: káosz.</figcaption></figure>
  <p>3-nál az egyetlen ág kettéválik. 3,449-nél a kettőből négy lesz, 3,544-nél nyolc, 3,564-nél tizenhat. A szakaszok egyre rövidebbek, és 3,570-nél elfogynak. Addigra végtelen sok kettőződés zajlott le. Ez a <i>perióduskettőződés</i> útja, a káosz egyik főbejárata.</p>
  <p>Azon túl sávok vannak, és bennük üres függőleges csíkok, ahol a rend visszatér. A legszélesebb 3,83 körül kezdődik.</p>
  <p>Az egész ábra egyetlen sornyi képletből áll. Ha jobban megnézed, a kis ágak végén ugyanez a fa van, kicsiben. A kísérletben bele is nagyíthatsz.</p>
  <span class="folio">165</span>
</section>

<section class="pg chap" data-name="10.3 · Miért pont 3-nál?">
  <p class="kicker">10.3, a perióduskettőződés</p>
  <h2>Miért pont 3-nál?</h2>
  <p class="dropcap">A fixpont $x^*=1-1/r,$ a meredekség ott $2-r.$ Ez akkor éri el a −1-et, ha $r=3.$ Tovább nem kell keresni.</p>
  <p>Azt viszont, hogy utána éppen kétéves ütem jön, a két lépés szabálya mutatja meg. Ami kétévente ismétlődik, az az $f(f(x))$ fixpontja:</p>
  <figure class="fig">${ketto}<figcaption>Az f² görbéje. 3-nál érinti az átlót, fölötte két új metszéspont születik a régi két oldalán.</figcaption></figure>
  <p>Ez az 58. lap villája, csak a két ága nem két külön állapot, hanem egyetlen ütem két fele. A tó nem választ közülük, felváltva látogatja őket. A két létszám képlettel is megvan:</p>
  <div class="formula">$$x_\pm=\frac{r+1\pm\sqrt{(r-3)(r+1)}}{2r}$$</div>
  <p>A kétéves ütem szorzója a két meredekség szorzata, $4+2r-r^2.$ Ez $r=1+\sqrt6=3{,}449$-nél lesz −1, és kezdődik elölről: most az $f^2$ fixpontjai kettőződnek. A −1-es átlépés neve <i>átbillenéses</i> bifurkáció.</p>
  <span class="folio">166</span>
</section>

<section class="pg chap" data-name="A túlbuzgó szabályozó">
  <p class="kicker">mérnöki kitérő, mintavételes szabályozás</p>
  <h2>A túlbuzgó szabályozó</h2>
  <p class="dropcap">Egy szabályozó óránként megméri az értéket, és az eltéréssel arányosan módosít a beállításon. Legyen 1 a kívánt érték, $g$ az erősítés:</p>
  <div class="formula">$$x_{n+1}=x_n\bigl(1+g\,(1-x_n)\bigr)$$</div>
  <figure class="fig">${szab}<figcaption>Szaggatott: a kívánt érték. A mérés pontos, a gép hibátlan, zaj nincs.</figcaption></figure>
  <p>A meredekség a kívánt értéknél $1-g.$ Ha $g=1,$ nulla, ez a leggyorsabb. 1 és 2 között billegve áll be. 2 fölött nem áll be többé, 2,57 fölött kaotikusan ugrál. Ez pontosan a tó képlete, $r=1+g$ helyettesítéssel.</p>
  <p>A kezelő ilyenkor rendszerint a mérőt gyanúsítja, vagy külső zavart keres. Pedig csak túl sokat javít túl ritkán.</p>
  <p class="takeaway"><b>Mennyi a tartalék?</b>Ha a leggyorsabb beállást választod, $g=1,$ és a berendezés kétszer olyan érzékeny, mint hitted, már a határon vagy. Fele erősítéssel négyszeres tévedést is elbír. Ezért lomhábbak a jól beállított szabályozók, mint amilyenek lehetnének. Vagy mérj gyakrabban, mert a két mérés közti idő is erősít.</p>
  <span class="folio">167</span>
</section>

<section class="pg chap" data-name="10.4 · Rend a káosz közepén">
  <p class="kicker">10.4, periodikus ablakok</p>
  <h2>Rend a káosz közepén</h2>
  <p class="dropcap">A tó 3,8284 és 3,8415 között háromévente ismétli önmagát. Előtte káosz, utána a hármas ütem is kettőződni kezd: hat, tizenkettő, és megint káosz.</p>
  <figure class="fig">${ablak}<figcaption>Jobbra 150 egymás utáni év, egy tízezreddel az ablak alatt. A három vízszintes sor a készülő hármas ütem.</figcaption></figure>
  <p>Az ablak eleje, $1+\sqrt8,$ nyereg–csomó bifurkáció: az $f^3$ görbéje hozzáér az átlóhoz. Közvetlenül előtte még csak majdnem éri el, és a szűk résen lassan csúszik át a rendszer. A 73. lap szelleme ez. A nyugodt szakaszok hossza is az ottani törvényt követi:</p>
  <table class="mtab">
    <tr><th>Távolság az ablaktól</th><th>0,001</th><th>0,0001</th><th>0,00001</th></tr>
    <tr><td>Nyugodt szakasz, év</td><td class="n">22</td><td class="n">71</td><td class="n">218</td></tr>
  </table>
  <p>Tízszer közelebb, $\sqrt{10}\approx3{,}2$-szer hosszabb. Ez a <i>szakaszosság</i>: hosszú rend, váratlan kitörésekkel. A gép hónapokig hibátlan, aztán néha egy napra megbolondul.</p>
  <p>A hármas ütemnek van még egy nevezetessége. Ha egy folytonos görbénél létezik, akkor létezik minden más hosszúságú ütem is, bár instabilan. Li és Yorke cikke 1975-ben erről kapta a címét: a hármas periódus káoszt jelent. Sarkovszkij már 1964-ben többet bizonyított, csak nem figyelt rá senki.</p>
  <span class="folio">168</span>
</section>

<section class="pg chap" data-name="10.5 · Hány évre látunk előre?">
  <p class="kicker">10.5, Ljapunov-kitevő</p>
  <h2>Hány évre látunk előre?</h2>
  <p class="dropcap">Leképezésnél a Ljapunov-kitevőhöz nem kell két pálya. A hiba lépésenként a meredekséggel szorzódik, tehát a kitevő a meredekségek logaritmusának átlaga:</p>
  <div class="formula">$$\lambda=\lim_{n\to\infty}\frac1n\sum_{i=0}^{n-1}\ln|f'(x_i)|$$</div>
  <figure class="fig">${ljap}<figcaption>Nulla fölött káosz, alatta rend. Minden benyúló tüske egy ablak, a legtöbb túl keskeny ahhoz, hogy látszódjon.</figcaption></figure>
  <p>A kettőződéseknél a görbe alulról érinti a nullát. Ott a rendszer éppen a határon van, és végtelen lassan heveri ki a zavart.</p>
  <p><b>Számokkal.</b> Ha $r=3{,}9,$ a kitevő 0,50. Két azonos tó, az egyikben ezer férőhelyre 100 hal, a másikban 100,1. A becslés szerint $\ln(0{,}1/0{,}0001)/0{,}50\approx14$ év múlva tér el a létszám száz hallal. Végigszámolva is a tizennegyedik évben.</p>
  <p>$r=4$-nél a kitevő pontosan $\ln2,$ a hiba évente duplázódik. Kettes számrendszerben minden lépés elhasznál egy jegyet a kezdőértékből. A duplapontos szám 53 jegyű, tehát 53 lépés után a gép már csak a saját kerekítését számolja.</p>
  <span class="folio">169</span>
</section>

<section class="pg chap" data-name="10.6 · Mindig ugyanaz a szám">
  <p class="kicker">10.6, univerzalitás</p>
  <h2>Mindig ugyanaz a szám</h2>
  <p class="dropcap">A kettőződések egyre sűrűbben jönnek. Mitchell Feigenbaum 1975-ben megnézte, milyen arányban. Egy zsebszámológépe volt hozzá, és talán éppen ez segített: olyan lassan számolt, hogy volt ideje megsejteni a következő értéket.</p>
  <table class="mtab">
    <tr><th>Ütem</th><th>Itt születik, r</th><th>Az előző két szakasz aránya</th></tr>
    <tr><td>2</td><td class="n">3,000000</td><td></td></tr>
    <tr><td>4</td><td class="n">3,449490</td><td></td></tr>
    <tr><td>8</td><td class="n">3,544090</td><td class="n">4,751</td></tr>
    <tr><td>16</td><td class="n">3,564407</td><td class="n">4,656</td></tr>
    <tr><td>32</td><td class="n">3,568759</td><td class="n">4,668</td></tr>
    <tr><td>64</td><td class="n">3,569692</td><td class="n">4,669</td></tr>
  </table>
  <figure class="fig">${ketfa}<figcaption>A parabola helyett szinusz. Más képlet, más határok, ugyanaz a fa.</figcaption></figure>
  <p>Aztán kipróbálta egy másik görbével, és ugyanazt a 4,669-et kapta. A szinusznál a számok 4,56, 4,65, 4,664, 4,668. Nem számít, milyen a szabály, elég, hogy egyetlen sima púpja legyen, amely a tetején parabola alakú.</p>
  <div class="formula">$$\delta=4{,}669201\ldots$$</div>
  <p>Olyan állandó, mint a $\pi.$ A kör minden méretben ugyanazt az arányt adja, a káoszhoz vezető út is.</p>
  <span class="folio">170</span>
</section>

<section class="pg chap" data-name="10.6 · Megmérték">
  <p class="kicker">10.6, kísérletek</p>
  <h2>Megmérték</h2>
  <p class="dropcap">Egy tétel a parabolákról még matematika. Feigenbaum állandója attól lett fizika, hogy higanyban, vízben és áramkörökben is előkerült.</p>
  <figure class="fig">${meres}<figcaption>Az állandó mért értéke, a szerzők hibasávjával. Az első kettő folyadék, a többi elektronika.</figcaption></figure>
  <p>Libchaber és munkatársai egy kis doboz folyékony higanyt melegítettek alulról. A folyadék hengerekben kezdett forogni, a hengerek hullámozni. A melegítést óvatosan növelve a hőmérséklet üteme kétszereződött, aztán megint, összesen négyszer. Az arányra 4,4 jött ki, 0,1 hibával.</p>
  <p>Higanyban atomok milliárdjai mozognak, és nincs benne se ponty, se parabola. A 154. lap magyarázza meg, miért sikerült mégis: erős csillapításnál a mozgás csúcsai egyetlen púpos görbére esnek. A púp pedig púp.</p>
  <p>Pontosabb azért nincs, mert minden kettőződéshez ötször finomabban kell állítani a melegítést, és a zaj közben elmossa a hosszú ütemeket. Ötnél több lépést alig tudott valaki mérni. A hibasávok nem mind érik el a 4,669-et, és ezen nincs mit szépíteni: az első néhány arány az elméletben is eltér a határértéktől.</p>
  <span class="folio">171</span>
</section>

<section class="pg chap" data-name="10.7 · Miért nem függ a képlettől?">
  <p class="kicker">10.7, renormálás</p>
  <h2>Miért nem függ a képlettől?</h2>
  <p class="dropcap">Szemléletes érvet adok, bizonyítást nem. A teljes bizonyítás nehéz, és az 1980-as évekig váratott magára.</p>
  <figure class="fig">${renorm}<figcaption>Balra a kétéves ütem görbéi. Jobbra: a világos az eredeti púp, a vörös az f² kinagyítva, a fekete az f⁴ még jobban. Alig térnek el.</figcaption></figure>
  <p>Nézd meg a bal oldali négyzetet. Az $f^2$ közepe ugyanolyan púp, mint az $f,$ csak kisebb és fejjel lefelé van. Ha kinagyítod és megfordítod, majdnem visszakapod az eredetit. Tehát ami az $f$-fel egyszer megtörtént, az az $f^2$-tel is megtörténik, aztán az $f^4$-nel. Ez a fa ismétlődése.</p>
  <p>Minden ilyen művelet közben a görbe egyéni vonásai kopnak. Ami a nagyítás alatt megmarad, az csak a púp teteje, és az minden sima görbénél parabola. A végén egyetlen közös alak marad, bárhonnan indultál. Az állandók ennek az alaknak a tulajdonságai:</p>
  <div class="formula">$$\delta=4{,}669\ \text{(a paraméterben)},\;\;\alpha=2{,}503\ \text{(a létszámban)}$$</div>
  <p class="takeaway"><b>Hol láttunk már ilyet?</b>A 3. fejezet óta ezt csináljuk. Közelről minden villa ugyanaz a villa. Itt a „közelről” végtelen sokszor egymás után van.</p>
  <span class="folio">172</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (10. fejezet)">
  <p class="kicker">10. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Meddig él a kétéves ütem?</b> A két létszám összege $x_++x_-=(r+1)/r,$ a szorzata $(r+1)/r^2.$ A két lépés szorzója $r^2(1-2x_+)(1-2x_-)=r^2-2r(r+1)+4(r+1)=4+2r-r^2.$ Stabil, amíg ez −1 fölött van: $r^2-2r-5\lt0,$ tehát $r\lt1+\sqrt6=3{,}449.$ Az ütem a kedvező esetben a leggyorsabban áll be: a szorzó $r=1+\sqrt5=3{,}236$-nál nulla.</li>
    <li><b>Hol lesz a káosz?</b> Egy berendezésen három kettőződést mértél, 3,000, 3,449 és 3,544 beállításnál. A szakaszok innen kb. 4,669-ed részükre csökkennek, a mértani sor összege $(3{,}544-3{,}449)/3{,}669=0{,}026.$ A káosz tehát 3,570-nél várható. Nem kell odamenni, hogy tudd.</li>
    <li><b>Hány lépés egy iteráció?</b> Másodrendű számításnál $P/P_{kr}=0{,}7.$ Ezred pontosság kell. $0{,}7^n\lt0{,}001,$ ebből $n>\ln0{,}001/\ln0{,}7=19{,}4,$ vagyis 20 lépés. A határértéket viszont azonnal felírhatod: $x=x_0/(1-0{,}7)=3{,}33\,x_0.$ Ez a 61. lap nagyítótényezője.</li>
  </ol>
  <p class="takeaway"><b>Közös bennük</b>Mindhárom egyetlen meredekségről szól. Lépésenként ismételt számításnál mindig ezt keresd először.</p>
  <span class="folio">173</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 10. fejezet">
  <p class="kicker">10. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Lépés.</b> Aki lépked, átugorhatja a célt. Ezért egyetlen változó is elég a rezgéshez, sőt a káoszhoz.</li>
    <li><b>Meredekség.</b> A fixpont stabil, ha a meredekség nagysága 1-nél kisebb. A −1 a kettőződés határa.</li>
    <li><b>Fa.</b> 1, 2, 4, 8 és végül káosz. Benne ablakok, ahol a rend visszatér.</li>
    <li><b>Szakaszosság.</b> Ablak előtt hosszú nyugalom, ritka kitörésekkel.</li>
    <li><b>4,669.</b> A kettőződések aránya nem a képlettől függ, csak attól, hogy egy sima púpja van.</li>
    <li><b>Túlszabályozás.</b> Ha sokat javítasz ritkán, te magad csinálod az ingadozást.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Számológépen a négyzetgyök gombot nyomkodod. Hová tart, és miért nem a másik fixpontba?</li>
      <li>A tóból minden évben kihalászod az állomány tizedét. Mekkora $r$-nél kezd most kettőződni?</li>
      <li>Egy gép néhány hetente egy órára megbolondul, egyébként tökéletes. Melyik lap jut eszedbe, és mit mérnél?</li>
    </ol>
  </div>
  <span class="folio">174</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (10. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a fa, jobbra a pókháló, alul a tó létszáma évről évre. A függőleges vonal mutatja, melyik $r$-nél jársz. A fára kattintva másikat választasz.</p>
  <ol class="steps">
    <li><b>Haladj végig</b> a kész eseteken balról jobbra. Figyeld, hogyan lesz a pókháló egy pontjából négyszög, aztán kettős négyszög, végül kusza háló.</li>
    <li><b>Hármas.</b> A háló hirtelen kitisztul, a káosz közepén.</li>
    <li><b>Merülj.</b> A kép a fa közepére nagyít, a paraméterben 4,669-szeresen, a létszámban 2,503-szorosan. Ugyanazt a fát látod, fejjel lefelé.</li>
    <li><b>Megint.</b> És megint. Hat merülés után a vízszintes tengely tízezerszer finomabb, a kép ugyanaz. Ez a 172. lap, bizonyítás nélkül, de szemmel.</li>
  </ol>
  <p>Merülés után a fa néhány másodpercig sűrűsödik, mert ilyenkor sok évet kell végigszámolni ahhoz, hogy elég pont essen a kis ablakba.</p>
  <p class="takeaway"><b>Olvasd a kitevőt</b>Negatív: rend. Pozitív: káosz. Nulla körül: éppen valamelyik határon állsz, és minden lassan áll be.</p>
  <span class="folio">175</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A fa, amelybe bele lehet menni">
  <div class="demo-head"><h3>A fa</h3><span>kattints rá, vagy merülj bele</span></div>
  <div class="demo" data-demo="strogatz-j">
    <div class="dcv"><canvas aria-label="Balra a logisztikus leképezés nagyítható pályadiagramja, jobbra a pókháló a kiválasztott paraméternél, alul a létszám évről évre"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész esetek és nagyítás">
        <button class="chip" type="button" data-preset="2.8">Beáll</button>
        <button class="chip" type="button" data-preset="3.3">Kétéves</button>
        <button class="chip" type="button" data-preset="3.5">Négyéves</button>
        <button class="chip on" type="button" data-preset="3.9">Káosz</button>
        <button class="chip" type="button" data-preset="3.835">Hármas</button>
        <button class="chip" type="button" data-le>Merülj</button>
        <button class="chip" type="button" data-fel disabled>Vissza</button>
      </div>
      <div class="rowc"><label for="st-r">szaporodás, r</label><input id="st-r" type="range" data-k="r" min="1" max="4" step="0.001" value="3.9"><span class="val" data-v="r">3,900</span></div>
      <div class="readout"><span>ütem: <b data-u>—</b></span><span>kitevő: <b data-l>—</b></span><span>nagyítás: <b data-n>1×</b></span></div>
    </div>
  </div>
  <p class="demo-note">A nagyítás a vízszintes tengelyen értendő. Minden merülés 4,669-szeres.</p>
  <span class="folio">176</span>
</section>
`,10);
}
