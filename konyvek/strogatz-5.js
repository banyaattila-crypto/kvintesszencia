'use strict';
/* V. kötet, 5. fejezet: Lineáris rendszerek. Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix,nyil,FOK}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
/* fázissík: M = [a,b,c,d]; a pályák oda-vissza integrálva, a dobozra vágva, középen nyíllal */
const sik=({M:[a,b,c,d],x,y,w,h,R,ind,T=8,sz=A,egy=[],t='be'})=>{const cx=x+w/2,cy=y+h/2,k=Math.min(w,h)/2/R,X=p=>cx+p[0]*k,Y=p=>cy-p[1]*k,f=e=>s=>[e*(a*s[0]+b*s[1]),e*(c*s[0]+d*s[1])],be=p=>Math.abs(X(p)-cx)<w/2-2&&Math.abs(Y(p)-cy)<h/2-2;
 let o=`<path class="fax" d="M${x+3} ${cy}H${x+w-3}M${cx} ${y+3}V${y+h-3}" style="opacity:.4"/>`;for(const[u,s2]of egy){const m=Math.min(w/2/Math.max(1e-6,Math.abs(u[0])),h/2/Math.max(1e-6,Math.abs(u[1])))*.94;o+=vonal(`M${cx-u[0]*m} ${cy+u[1]*m}L${cx+u[0]*m} ${cy-u[1]*m}`,s2||V,2)}
 for(const s of ind){const e=[megold(f(1),s,T/800,800,2),megold(f(-1),s,T/800,800,2)].map(q=>{const r=[];for(const p of q){if(!be(p))break;r.push(p)}return r}),q=[...e[1].reverse(),...e[0].slice(1)];if(q.length<3)continue;o+=vonal(ut(q,X,Y),sz,1.4);const p=s,v=f(1)(p),n=Math.hypot(...v)||1,u=[v[0]/n,-v[1]/n],m=[-u[1],u[0]],px=X(p),py=Y(p);if(be(p))o+=`<path d="M${(px-u[0]*4+m[0]*3.4).toFixed(1)} ${(py-u[1]*4+m[1]*3.4).toFixed(1)}L${(px+u[0]*4.5).toFixed(1)} ${(py+u[1]*4.5).toFixed(1)}L${(px-u[0]*4-m[0]*3.4).toFixed(1)} ${(py-u[1]*4-m[1]*3.4).toFixed(1)}Z" fill="#3a2c1c"/>`}
 return o+fix(cx,cy,t,3.6)};
const korul=(r,n,e=0)=>[...Array(n)].map((_,i)=>[r*Math.cos(e+2*PI*i/n),r*Math.sin(e+2*PI*i/n)]);
const lenges=(z,T,n)=>megold(s=>[s[1],-s[0]-2*z*s[1]],[1,0],T/n,n,Math.max(1,n/240|0));

/* 111. lap: épület és a fázissíkja */
const haz=(()=>{const h=(x,e,o)=>{let s='';for(let i=0;i<=5;i++){const y=128-i*17,q=e*(i/5)**1.3;s+=`<path d="M${x+q} ${y}H${x+58+q}" style="stroke:#856022;stroke-width:${i?3:2};opacity:${o}"/>`;if(i){const r=e*((i-1)/5)**1.3;s+=`<path d="M${x+q+2} ${y}L${x+r+2} ${y+17}M${x+56+q} ${y}L${x+56+r} ${y+17}M${x+29+q} ${y}L${x+29+r} ${y+17}" style="stroke:#3a2c1c;stroke-width:1.4;opacity:${o}"/>`}}return s};
 return svg('Balra öt szintes vázépület kilendülve, jobbra ugyanez a mozgás a kitérés és a sebesség síkján, befelé tartó spirálként',`${doboz(14,219)}${doboz(247,219)}${cim(26,'AMIT LÁTSZ')}${cim(259,'AMIT AZ EGYENLET LÁT')}<path d="M62 130H188" style="stroke:#3a2c1c;stroke-width:2.4"/>${h(94,-13,.25)}${h(94,18,1)}<path class="fa1" d="M176 34H204"/>${fl(208,38,'x')}
 ${sik({M:[0,1,-1,-.16],x:247,y:26,w:219,h:116,R:1.15,ind:[[.98,0]],T:40,sz:V})}${fl(458,79,'x','end')}${fl(362,38,'v')}`)})();

/* 112. lap: rugó, ellipszisek */
const rugo=svg('Csillapítatlan rugó: a pályák egymásba rajzolt zárt görbék',`${doboz(14,219)}${doboz(247,219)}${cim(26,'NYILAK')}${cim(259,'PÁLYÁK')}${(()=>{let s='<path class="fax" d="M20 84H227M123 32V136" style="opacity:.4"/>';for(let i=-4;i<=4;i++)for(let j=-2;j<=2;j++){if(!i&&!j)continue;const x=123+i*23,y=84-j*22,a=j*22,b=-i*23,n=Math.hypot(a,b),l=4+n*.09;s+=`<path d="M${(x-a/n*l).toFixed(1)} ${(y+b/n*l).toFixed(1)}L${(x+a/n*l).toFixed(1)} ${(y-b/n*l).toFixed(1)}" style="stroke:#a87420;stroke-width:1.3"/><circle cx="${(x+a/n*l).toFixed(1)}" cy="${(y-b/n*l).toFixed(1)}" r="1.7" fill="#3a2c1c"/>`}return s})()}${sik({M:[0,1,-1,0],x:247,y:26,w:219,h:116,R:1.15,ind:[[0,.35],[0,.68],[0,1.02]],T:3.3})}${fl(458,79,'x','end')}${fl(350,38,'v','end')}`);

/* 113. lap: csomó és nyereg */
const kettes=svg('Balra csomó: a pályák előbb a gyors, aztán a lassú irány mentén érkeznek. Jobbra nyereg: az egyik irányból bejönnek, a másikon kiszaladnak',`${doboz(14,219)}${doboz(247,219)}${cim(26,'CSOMÓ')}${cim(259,'NYEREG')}${sik({M:[-1,0,0,-4],x:14,y:26,w:219,h:116,R:1,ind:[[1.2,.3],[-1.2,.3],[1.2,-.3],[-1.2,-.3],[.6,.3],[-.6,.3],[.6,-.3],[-.6,-.3]],egy:[[[1,0],V]]})}${sik({M:[1,0,0,-1],x:247,y:26,w:219,h:116,R:1,ind:[[.5,.5],[-.5,.5],[.5,-.5],[-.5,-.5],[.3,.3],[-.3,.3],[.3,-.3],[-.3,-.3]],egy:[[[1,0],V],[[0,1],K]],t:'ki'})}${ft(224,79,'lassú','end')}${ft(119,40,'gyors','end')}`);

/* 114. lap: két szoba */
const szoba=(()=>{const X=t=>266+t*58,Y=v=>132-v*4.6,s=1/Math.SQRT2;
 return svg('Balra a két szoba fázissíkja a két sajátiránnyal, jobbra a hőmérsékletek az időben',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A KÉT SZOBA SÍKJA')}${cim(259,'HŐFOK AZ IDŐBEN')}${sik({M:[-2,1,1,-2],x:14,y:26,w:219,h:116,R:1.1,ind:[[.6,.05],[.05,.6],[-.6,-.05],[-.05,-.6],[1.1,.3],[-1.1,-.3]],egy:[[[s,s],V],[[s,-s],K]]})}${fl(182,42,'(1, 1)')}${fl(182,134,'(1, −1)')}
 ${teng(260,460,132,138,32,266)}${vonal(ut(sor(0,3.1,80,t=>[t,10*Math.exp(-t)+10*Math.exp(-3*t)]),q=>X(q[0]),q=>Y(q[1])),V,2.2)}${vonal(ut(sor(0,3.1,80,t=>[t,10*Math.exp(-t)-10*Math.exp(-3*t)]),q=>X(q[0]),q=>Y(q[1])),A,2.2)}${fl(296,70,'fűtött')}${fl(284,126,'hideg')}${ft(460,126,'idő','end')}${ft(262,Y(20)+3,'20°','end')}`)})();

/* 115. lap: lecsengés */
const cseng=(()=>{const w=2*PI/.57,X=t=>50+t*68,Y=v=>78-v*54,p=sor(0,5.8,900,t=>[t,Math.exp(-.05*w*t)*Math.cos(w*t)]),b=j=>vonal(ut(sor(0,5.8,80,t=>[t,j*Math.exp(-.05*w*t)]),q=>X(q[0]),q=>Y(q[1])),K,1.2,SZ);
 return svg('Az épület kitérése 5 százalékos csillapítással: tíz lengés alatt majdnem teljesen elhal',`${doboz(14,452,8,134)}${teng(44,458,78,138,16,50)}${b(1)}${b(-1)}${vonal(ut(p,q=>X(q[0]),q=>Y(q[1])),V,1.8)}${[1,2,3,4,5].map(t=>`<path class="fax" d="M${X(t)} 75v6"/>`+ft(X(t),137,t,'middle')).join('')}${ft(458,137,'mp','end')}${fl(58,24,'kitérés')}${fl(250,36,'e^(−ζωt)')}`.replace('e^(−ζωt)','burkoló'))})();

/* 116. lap: csillapítások */
const fek=(()=>{const T=14,X=i=>52+396*i/240,Y=v=>94-v*74,g=(z,sz,w,e='')=>vonal('M'+lenges(z,T,2400).map((s,i)=>`${X(i).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),sz,w,e),mut=(z,t,x,y)=>{const px=52+396*t/T,py=Y(lenges(z,t,600).at(-1)[0]);return`<path class="fax" d="M${x} ${y}L${px} ${py}"/><circle cx="${px}" cy="${py}" r="2.6" fill="#3a2c1c"/>`};
 return svg('Visszatérés négy csillapítással: a kicsi leng, a 0,7 alig lendül túl, a kritikus nem lendül túl, a nagy lomha',`${doboz(14,452,8,134)}<path d="M52 ${Y(.05)}H448V${Y(-.05)}H52Z" style="fill:#a87420;opacity:.18"/>${teng(46,458,94,138,16,52)}${g(.2,K,1.3)}${g(3,A,1.8)}${g(1,'stroke:#856022',2,SZ)}${g(.7,V,2.4)}${fl(250,50,'ζ = 3')}${mut(3,5.6,246,47)}${fl(170,132,'ζ = 0,2')}${fl(200,28,'ζ = 1')}${mut(1,3,196,28)}${fl(72,124,'0,7','middle')}${mut(.7,1.9,77,113)}${ft(458,132,'idő','end')}`)})();

/* 117. lap: seprű */
const sepru=(()=>{const a=9*FOK,cx=118,L=86,l=PI/4;
 return svg('Balra ujjhegyen egyensúlyozott seprű, jobbra a fázissíkja: nyereg, két különleges iránnyal',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A SEPRŰ')}${cim(259,'A SÍKJA')}<path d="M${cx} 134V40" style="stroke:#3a2c1c;stroke-width:1;stroke-dasharray:3 4"/><path d="M${cx} 134L${cx+L*Math.sin(a)} ${134-L*Math.cos(a)}" style="stroke:#856022;stroke-width:4;stroke-linecap:round"/><path d="M${cx+L*Math.sin(a)-9} ${134-L*Math.cos(a)-2}l3 -13h16l5 15z" class="fimg"/><circle cx="${cx}" cy="134" r="4" fill="#3a2c1c"/>${fl(cx+5,70,'x')}
 ${sik({M:[0,1,1,0],x:247,y:26,w:219,h:116,R:1.05,ind:[[.45,0],[-.45,0],[0,.45],[0,-.45],[.8,0],[-.8,0],[0,.8],[0,-.8]],egy:[[[1,1],V],[[1,-1],K]],t:'ki'})}${ft(463,42,'eldől','end')}${ft(253,42,'megáll')}${fl(458,79,'x','end')}${fl(361,53,'v')}`)})();

/* 118. lap: térkép */
const terkep=(()=>{const X=d=>150+d*58,Y=t=>95-t*17,p=sor(-4.4,4.4,90,t=>[t*t/4,t]);
 const mini=(x,y,M,ind,t,egy=[],T=6)=>`<g><circle cx="${x+17}" cy="${y+17}" r="18" fill="#fbf7ec" stroke="#a87420" stroke-width=".8"/>${sik({M,x,y,w:34,h:34,R:1.15,ind,t,egy,T}).replace(/r="3.6"/g,'r="2"')}</g>`;
 return svg('A nyom és a determináns térképe: balra a nyergek, jobbra a parabola két oldalán csomók és spirálok, a tengelyen a centrumok',`${doboz(14,452,8,174)}<path d="M20 12H150V178H20Z" style="fill:#3a2c1c;opacity:.07"/><path d="${ut(p,q=>X(q[0]),q=>Y(q[1]))}Z" class="fimg" style="opacity:.28;stroke:none"/>${teng(22,460,95,180,12,150)}${vonal(ut(p,q=>X(q[0]),q=>Y(q[1])),V,2)}
 ${mini(66,78,[1,0,0,-1],[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]],'ki',[[[1,0],V],[[0,1],K]])}${mini(330,122,[-.25,1,-1,-.25],[[.8,0]],'be',[],14)}${mini(330,34,[.25,1,-1,.25],[[.4,0]],'ki',[],14)}${mini(392,78,[0,1,-1,0],[[0,.45],[0,.9]],'be',[],3.3)}${mini(168,140,[-1,0,0,-3],[[.6,.4],[-.6,.4],[.6,-.4],[-.6,-.4]],'be')}${mini(168,16,[1,0,0,3],[[.4,.3],[-.4,.3],[.4,-.3],[-.4,-.3]],'ki')}
 ${fl(83,136,'nyereg','middle')}${ft(208,174,'stabil csomó')}${ft(208,24,'instabil csomó')}${ft(370,152,'stabil spirál')}${ft(370,44,'instabil spirál')}${ft(386,91,'centrum','end')}${fl(458,110,'Δ','end')}${fl(156,20,'τ')}${ft(262,76,'τ² = 4Δ','middle')}`,190)})();

/* 119. lap: centrum törékenysége */
const toro=svg('Ugyanaz a rezgés egy kevés fékkel, fék nélkül és egy kevés hajtással',[[-.12,'KEVÉS FÉK','be'],[0,'SEMMI','be'],[.12,'KEVÉS HAJTÁS','ki']].map(([e,c,t],i)=>doboz(14+155*i,142)+cim(22+155*i,c)+sik({M:[0,1,-1,e],x:14+155*i,y:26,w:142,h:116,R:1.1,ind:e?[[e<0?1:.12,0]]:[[0,.35],[0,.68],[0,1]],T:e?38:3.3,sz:i===1?A:V,t})).join(''));

/* 120. lap: két bolt */
const bolt=svg('Két bolt árának eltérése: óvatos versenytársaknál visszatér a normál árra, hevesebbeknél elszalad',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A KÖLTSÉG AZ ERŐSEBB')}${cim(259,'A MÁSIK ÁRA AZ ERŐSEBB')}${sik({M:[-1,.6,.6,-1],x:14,y:26,w:219,h:116,R:1.1,ind:[[.75,-.1],[-.75,.1],[-.1,.75],[.1,-.75],[1.4,.4],[-1.4,-.4]],egy:[[[1,1],V],[[1,-1],K]]})}${sik({M:[-1,1.2,1.2,-1],x:247,y:26,w:219,h:116,R:1.1,ind:[[.55,-.25],[.25,-.55],[-.55,.25],[-.25,.55],[.95,-.75],[-.95,.75]],egy:[[[1,1],V],[[1,-1],K]],t:'ki'})}${ft(228,94,'A ára','end')}${ft(119,138,'B ára','end')}${ft(424,54,'drágul')}${ft(290,117,'árháború','end')}`);

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="5. fejezet · Lineáris rendszerek">
  <p class="kicker">5. fejezet, lineáris rendszerek</p>
  <h2>Két szám, egy épület</h2>
  <p class="dropcap">Lökj meg egy ötszintes vázépületet. Leng néhányat, aztán megáll. Hogy pontosan mit fog csinálni, ahhoz két számot kell ismerned: hol van most a teteje, és milyen gyorsan mozog.</p>
  <figure class="fig">${haz}<figcaption>Jobbra ugyanaz a lengés. Minden pont egy pillanat, a vízszintes tengelyen a kitérés, a függőlegesen a sebesség.</figcaption></figure>
  <p>Eddig egy változónk volt, és a pont egy vonalon mozgott. Mostantól kettő van, tehát síkon mozog. Kevés változás, nagy következmény: a síkon ki lehet kerülni egymást, körbe lehet járni, és el lehet menni valami mellett.</p>
  <p>Először a lineáris eset jön. Unalmasnak hangzik, de megéri. Egyensúlyi helyzet közvetlen közelében szinte minden szerkezet lineárisan viselkedik, vagyis amit itt megtanulsz, azt a 6. fejezettől folyamatosan használni fogod.</p>
  <span class="folio">97</span>
</section>

<section class="pg chap" data-name="5.1 · A rugó mint mátrix">
  <p class="kicker">5.1, a fázissík</p>
  <h2>A rugó mint mátrix</h2>
  <p class="dropcap">Kezdjük csillapítás nélkül. A tömeget a rugó húzza vissza, más erő nincs: $\ddot x=-\omega^2x,$ ahol $\omega^2=k/m.$ Vezessük be a sebességet külön változónak, ahogy az 5. lapon.</p>
  <div class="formula">$$\begin{pmatrix}\dot x\\ \dot v\end{pmatrix}=\begin{pmatrix}0&1\\ -\omega^2&0\end{pmatrix}\begin{pmatrix}x\\ v\end{pmatrix}$$</div>
  <figure class="fig">${rugo}<figcaption>Balra: minden pontból egy nyíl mutatja, merre tovább. Jobbra: a nyilakat követve zárt görbék jönnek ki.</figcaption></figure>
  <p>Az egyenletet meg sem oldottuk, a rajz mégis kész. Zárt görbe: a mozgás ismétli önmagát. Ez az $\omega^2x^2+v^2$ állandósága, vagyis az energiamegmaradás.</p>
  <p>Az ilyen fixpont neve <i>centrum</i>. Se nem vonz, se nem taszít. Ha meglököd, a lengés pontosan akkora marad, amekkorára meglökted.</p>
  <p>Általában négy szám ír le egy ilyen rendszert, $\dot{\mathbf x}=A\mathbf x.$ A fejezet hátralévő része arról szól, hogy ebből a négyből valójában kettő számít.</p>
  <span class="folio">98</span>
</section>

<section class="pg chap" data-name="5.1 · Csomó és nyereg">
  <p class="kicker">5.1, két független irány</p>
  <h2>Csomó és nyereg</h2>
  <p class="dropcap">A legkönnyebb eset az, amikor a két változó nem tud egymásról.</p>
  <div class="formula">$$\begin{aligned}\dot x&=\lambda_1x&\quad&\Longrightarrow&\quad x&=x_0e^{\lambda_1t}\\ \dot y&=\lambda_2y&&\Longrightarrow& y&=y_0e^{\lambda_2t}\end{aligned}$$</div>
  <figure class="fig">${kettes}<figcaption>Balra λ = −1 és −4. Jobbra λ = 1 és −1.</figcaption></figure>
  <p><b>Csomó.</b> Mindkét $\lambda$ negatív, minden lecseng. De nem egyszerre. A gyors irány hamar elfogy, onnantól a pálya a lassú tengelyhez simulva érkezik. Mérésnél ez azt jelenti, hogy a végén már csak a lassú tag látszik, a gyorsról nem marad nyom.</p>
  <p><b>Nyereg.</b> Az egyik irány befelé visz, a másik kifelé. Elvben van két út, amely pontosan a fixpontba fut be. Gyakorlatban nincs: egy hajszálnyi eltérés, és a pálya elkanyarodik.</p>
  <p>Ha a két $\lambda$ egyenlő, a pályák egyenesek, a fixpont neve csillag. Ha az egyik nulla, az egész tengely fixpontokból áll. Ezek határesetek, tervezni nem érdemes rájuk.</p>
  <span class="folio">99</span>
</section>

<section class="pg chap" data-name="5.2 · Ahol a sajátvektor dolgozik">
  <p class="kicker">5.2, sajátirányok</p>
  <h2>Ahol a sajátvektor dolgozik</h2>
  <p class="dropcap">Két szomszédos szoba, a fűtés leállt, kint fagypont. Mindkettő hűl kifelé, és a közös falon át egymásnak is ad hőt. Azonos falakkal, alkalmas időegységgel:</p>
  <div class="formula">$$\begin{aligned}\dot x&=-x+(y-x)\\ \dot y&=-y+(x-y)\end{aligned}\qquad A=\begin{pmatrix}-2&1\\1&-2\end{pmatrix}$$</div>
  <p>Itt már össze vannak kötve a változók. Van viszont két irány, amelyben mégis úgy viselkednek, mintha egyetlen szám lennének. Ezek a sajátvektorok, $A\mathbf v=\lambda\mathbf v.$ Ha a pont egy ilyen egyenesről indul, azon is marad:</p>
  <div class="formula">$$\mathbf x(t)=c_1e^{-t}\begin{pmatrix}1\\1\end{pmatrix}+c_2e^{-3t}\begin{pmatrix}1\\-1\end{pmatrix}$$</div>
  <figure class="fig">${szoba}<figcaption>Kezdetben az egyik szoba 20 fokos, a másik 0. A hideg szoba 3,85 fokig melegszik, aztán együtt hűlnek ki.</figcaption></figure>
  <p>Mindkettőnek van fizikai jelentése. Az (1, 1) a közös hőfok, ez lassan hűl. Az (1, −1) a különbség, ez háromszor gyorsabban tűnik el, mert a közös falon át is fogy, mindkét oldalról. A sajátvektor megmondta, mit érdemes külön mérni.</p>
  <p>Hogy a sajátértéket hogyan kell kiszámolni, az <a href="#strang-8">A tér nyelve 15. lapján</a> van. Itt az derül ki, mire való.</p>
  <span class="folio">100</span>
</section>

<section class="pg chap" data-name="5.2 · Spirál">
  <p class="kicker">5.2, komplex sajátértékek</p>
  <h2>Mitől leng, és meddig?</h2>
  <p class="dropcap">Tegyünk csillapítást az épületbe. A $\zeta$ a csillapítási arány, 1-nél szűnik meg a lengés.</p>
  <div class="formula">$$\ddot x+2\zeta\omega\dot x+\omega^2x=0,\quad \lambda=-\zeta\omega\pm i\,\omega\sqrt{1-\zeta^2}$$</div>
  <p>Ha $\zeta<1,$ a sajátérték komplex. Ez elsőre misztikus, pedig csak két adat egy számba írva: a valós rész a lecsengés, a képzetes rész a körfrekvencia. A fázissíkon spirál lesz belőle.</p>
  <figure class="fig">${cseng}<figcaption>15 méter magas vasbeton váz, T = 0,57 s, ζ = 5%.</figcaption></figure>
  <p><b>Számokkal.</b> Vasbeton keretre az EN 1998-1 4.3.3.2.2 közelítése $T_1=0{,}075\,H^{3/4}.$ Ha $H=15$ m, akkor $T_1=0{,}57$ s, és $\omega=11$ 1/s. A szabvány 5 százalékos csillapításból indul ki.</p>
  <table class="mtab">
    <tr><th>Csillapítás</th><th>Egy lengés után marad</th><th>Tíz lengés után</th></tr>
    <tr><td>2%</td><td class="n">88%</td><td class="n">28%</td></tr>
    <tr><td>5%</td><td class="n">73%</td><td class="n">4%</td></tr>
    <tr><td>10%</td><td class="n">53%</td><td class="n">0,2%</td></tr>
  </table>
  <p>A lengésidőt közben a csillapítás alig érinti, 5 százaléknál 1,3 ezreléket nyújt rajta. Ezért lehet a kettőt külön kezelni.</p>
  <span class="folio">101</span>
</section>

<section class="pg chap" data-name="5.2 · Mennyi fék kell?">
  <p class="kicker">5.2, kritikus csillapítás</p>
  <h2>Mennyi fék kell?</h2>
  <p class="dropcap">Több csillapítás, gyorsabb megnyugvás. Egy ideig igaz. Aztán megfordul.</p>
  <figure class="fig">${fek}<figcaption>Ugyanaz a rendszer négyféle fékkel. A sáv a kezdeti kitérés 5 százaléka.</figcaption></figure>
  <table class="mtab">
    <tr><th>ζ</th><th>Mikor marad az 5%-os sávban?</th><th>Fixpont</th></tr>
    <tr><td>0,3</td><td class="n">10,1 / ω</td><td>spirál</td></tr>
    <tr><td>0,7</td><td class="n">2,9 / ω</td><td>spirál</td></tr>
    <tr><td>1</td><td class="n">4,7 / ω</td><td>elfajult csomó</td></tr>
    <tr><td>2</td><td class="n">11,5 / ω</td><td>csomó</td></tr>
  </table>
  <p>Ha $\zeta>1,$ a két sajátérték valós, a lassabbik $-\omega\,(\zeta-\sqrt{\zeta^2-1}).$ Ez a $\zeta$ növelésével a nullához közeledik. A túlfékezett ajtó azért csukódik olyan kínosan lassan, mert az olaj nem a lengést fogja, hanem magát az ajtót.</p>
  <p>Sokan a kritikus csillapítást tartják a legjobbnak. Csak akkor az, ha a túllendülés tilos. Ha 4,6 százalék belefér, a 0,7 sokkal gyorsabb, ezért ezt az értéket szeretik a mérőműszerekben.</p>
  <p>Pont $\zeta=1$-nél a két sajátirány egybeesik, csak egy marad. Ugyanez az eset a nyírás <a href="#strang-8">A tér nyelve 16. lapján</a>.</p>
  <span class="folio">102</span>
</section>

<section class="pg chap" data-name="5.2 · A seprű az ujjad hegyén">
  <p class="kicker">5.2, nyeregpont</p>
  <h2>A seprű az ujjad hegyén</h2>
  <p class="dropcap">Állíts egy 1,2 méteres seprűnyelet az ujjadra, és ne mozdítsd a kezed. Eldől. Kis szögre az egyenlete csak egy előjelben tér el a rugóétól:</p>
  <div class="formula">$$\ddot x=+\omega^2x,\qquad \omega^2=\frac{3g}{2L},\qquad \lambda=\pm\,\omega$$</div>
  <figure class="fig">${sepru}<figcaption>Vörös egyenes: ezen távolodik. Fekete: aki pontosan ezen indul, az éppen a függőlegesben áll meg.</figcaption></figure>
  <p>Egy pozitív és egy negatív sajátérték, tehát nyereg. A fekete egyenes azt a lökést jelenti, amellyel a seprű éppen feláll a csúcsra. Létezik, ki is számolható, de még senki nem találta el.</p>
  <p>Az $\omega=3{,}5$ 1/s. A dőlés 0,2 másodpercenként megduplázódik, 1 fokból 0,85 másodperc alatt 10 fok lesz. Az ember reakcióideje szintén 0,2 másodperc körül van, ezért a seprűt még el lehet egyensúlyozni, a ceruzát már nem. A ceruza hétszer rövidebb, ott $\sqrt7\approx2{,}6$-szor kevesebb idő jut.</p>
  <p>A 60. lap nyomott rúdja a kritikus teher fölött ugyanilyen nyereg, ha a tehetetlenségét is figyelembe vesszük. A kidőlő zsaluoszlopot is ezért kell az első pillanatban megfogni. Később már nem ugyanakkora erő kell hozzá.</p>
  <span class="folio">103</span>
</section>

<section class="pg chap" data-name="5.2 · Az egész fejezet egy rajzon">
  <p class="kicker">5.2, osztályozás</p>
  <h2>Az egész fejezet egy rajzon</h2>
  <p class="dropcap">Négy szám van a mátrixban, de a sajátértékekhez kettő elég. A $\tau=a+d$ nyom és a $\Delta=ad-bc$ determináns.</p>
  <div class="formula">$$\lambda=\frac{\tau\pm\sqrt{\tau^2-4\Delta}}2,\quad \begin{aligned}\lambda_1+\lambda_2&=\tau\\ \lambda_1\lambda_2&=\Delta\end{aligned}$$</div>
  <figure class="fig">${terkep}<figcaption>Vízszintesen a determináns, függőlegesen a nyom. A satírozott részen komplexek a sajátértékek, ott leng.</figcaption></figure>
  <p>Így olvasd, ebben a sorrendben:</p>
  <ol class="steps">
    <li><b>Δ negatív?</b> Nyereg. Kész, a nyomot meg se nézd.</li>
    <li><b>τ negatív?</b> Ha igen, stabil. Ha pozitív, instabil.</li>
    <li><b>Leng?</b> Ha $\tau^2<4\Delta,$ akkor igen, spirál. Különben csomó.</li>
  </ol>
  <p>Szerkezetnél $\Delta=\omega^2$ és $\tau=-2\zeta\omega.$ A merevség a vízszintes tengely, a csillapítás a függőleges. Ha elfogy a merevség, balra esel ki a nyeregbe, az a kihajlás. Ha elfogy a csillapítás, felfelé, az a belengés. A 90. lap hídja felfelé ment el.</p>
  <span class="folio">104</span>
</section>

<section class="pg chap" data-name="5.2 · Mit jelent a stabil?">
  <p class="kicker">5.1 és 5.2, a stabilitás szavai</p>
  <h2>Mit jelent a „stabil”?</h2>
  <p class="dropcap">Kétféle dolgot szoktunk érteni rajta, és érdemes szétválasztani.</p>
  <p><b>Közel marad.</b> Ha kicsit lököm meg, sosem megy messzire. Ez a Ljapunov-féle stabilitás.</p>
  <p><b>Vissza is jön.</b> Idővel a zavar eltűnik. Ez a vonzó fixpont.</p>
  <p>A csillapítatlan rugó az első értelemben stabil, a másodikban nem: a lengés nem nő, de nem is múlik el. Ha egy fixpont mindkettőt tudja, aszimptotikusan stabil. Mérnökként ezt kérjük, amikor simán stabilt mondunk.</p>
  <figure class="fig">${toro}<figcaption>Középen a tankönyvi centrum. Bármelyik oldalra egy leheletnyi eltérés, és már spirál.</figcaption></figure>
  <p>A térképen a centrum egyetlen vonal. Terület nincs mögötte, ezért valódi szerkezetben nem is fogsz találni: valamennyi súrlódás mindig van. A nyereg, a csomó és a spirál viszont egész tartományt foglal el. Ott a mátrix elemeit el lehet mérni két százalékkal, a válasz ugyanaz marad.</p>
  <p class="takeaway"><b>Amit érdemes megkérdezni</b>Nemcsak azt, hogy stabil-e, hanem azt is, milyen messze van a legközelebbi határ. A tartalékot ott kell keresni.</p>
  <span class="folio">105</span>
</section>

<section class="pg chap" data-name="5.3 · Két bolt egymással szemben">
  <p class="kicker">5.3, kölcsönhatások</p>
  <h2>Két bolt egymással szemben</h2>
  <p class="dropcap">Strogatz ezen a ponton Rómeó és Júlia szerelmét írja fel mátrixszal. Szellemes, de maradjunk a főutcán. Két bolt van egymással szemben, és mindkettő figyeli a másik árcéduláit.</p>
  <p>Legyen $x$ és $y$ az, mennyivel térnek el a normál ártól. A költség visszahúz a normál felé, ennek erőssége $a.$ A szomszéd ára maga után húz, ennek erőssége $b.$</p>
  <div class="formula">$$\begin{aligned}\dot x&=-ax+by\\ \dot y&=bx-ay\end{aligned}\qquad \begin{aligned}\lambda_1&=b-a\\ \lambda_2&=-(a+b)\end{aligned}$$</div>
  <figure class="fig">${bolt}<figcaption>Balra a = 1, b = 0,6. Jobbra a = 1, b = 1,2. A vörös irányban a két ár együtt mozog.</figcaption></figure>
  <p>A $\lambda_2$ mindig negatív: a két ár mindenképpen összezárul. A kérdés az, hová mennek együtt. Ha $a>b,$ visszatérnek a normál árra. Ha $b>a,$ akkor nyereg van, és együtt szaladnak el. Hogy fel vagy le, azt az első ármódosítás dönti el. Lefelé ez az árháború, és nem kell hozzá rosszindulat, elég, hogy mindkettő kicsit jobban figyeli a másikat, mint a saját könyvelését.</p>
  <p>A modell persze csak a kezdetet írja le. Elszaladó árnál a feltevés, hogy a húzás arányos, hamar megdől. Hogy mi lesz utána, az már nemlineáris kérdés.</p>
  <span class="folio">106</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (5. fejezet)">
  <p class="kicker">5. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Lengéscsillapító.</b> Egy autó egyik kerekére 350 kg jut, a rugó 20 kN/m. Mekkora csillapítás kell $\zeta=0{,}3$-hoz? $\omega=\sqrt{20000/350}=7{,}56$ 1/s, azaz 1,2 Hz. A csillapítás $c=2\zeta\sqrt{km}=0{,}6\cdot\sqrt{20000\cdot350}=1590$ Ns/m. Kritikushoz 5290 kellene, de azzal minden úthibát a gerinceden éreznél.</li>
    <li><b>Mátrixból rajz.</b> $A=\begin{pmatrix}1&2\\2&-2\end{pmatrix}.$ Itt $\tau=-1$ és $\Delta=-6,$ tehát nyereg. A sajátértékek 2 és −3. A 2-höz tartozó irány (2, 1), ezen fut ki, a −3-hoz (1, −2), ezen jön be. Két egyenes, négy hiperbolaszerű pálya a negyedekbe, és kész a rajz.</li>
    <li><b>Melyik irányba forog?</b> $A=\begin{pmatrix}-1&2\\-2&-1\end{pmatrix},$ $\tau=-2,$ $\Delta=5,$ stabil spirál, $\lambda=-1\pm2i.$ A forgásirányhoz elég egyetlen nyíl. Az (1, 0) pontban a sebesség a mátrix első oszlopa, (−1, −2), vagyis lefelé visz. Az óramutató járása szerint forog.</li>
  </ol>
  <p>A harmadik fogását érdemes megjegyezni. A mátrix első oszlopa mindig az (1, 0) pontból induló nyíl. Ugyanezt mondja <a href="#strang-3">A tér nyelve 5. lapja</a>, csak ott pontokról van szó, itt sebességről.</p>
  <span class="folio">107</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 5. fejezet">
  <p class="kicker">5. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <table class="mtab">
    <tr><th>Fixpont</th><th>Mikor?</th><th>Hol láttad?</th></tr>
    <tr><td>nyereg</td><td>$\Delta<0$</td><td>seprű, árháború</td></tr>
    <tr><td>stabil csomó</td><td>$\Delta>0,\ \tau<0,\ \tau^2>4\Delta$</td><td>két szoba, túlfékezett ajtó</td></tr>
    <tr><td>stabil spirál</td><td>$\Delta>0,\ \tau<0,\ \tau^2<4\Delta$</td><td>lengő épület</td></tr>
    <tr><td>centrum</td><td>$\Delta>0,\ \tau=0$</td><td>csillapítatlan rugó, papíron</td></tr>
  </table>
  <ul class="sumlist">
    <li><b>Sajátvektor.</b> Az az irány, amelyben két összekötött változó egynek látszik.</li>
    <li><b>Sajátérték.</b> A valós része a lecsengés, a képzetes része a lengés.</li>
    <li><b>Lassú irány.</b> Hosszú idő után mindig ez látszik. A gyorsat már csak az elején lehet mérni.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Egy épületben 1 centis kitérés 3 lengés alatt 4 milliméterre csökken. Mekkora a csillapítása?</li>
      <li>A két szoba közé jobb hőszigetelés kerül. Melyik sajátérték változik, és melyik nem?</li>
      <li>Mi történik a két bolttal, ha az egyik figyeli a másikat, de a másik nem figyel vissza?</li>
    </ol>
  </div>
  <span class="folio">108</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (5. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Bal oldalt a 104. lap térképe van. Fogd meg rajta a pontot, és húzd. Jobb oldalt a fázissík azonnal átrendeződik, alul pedig az látszik, mit csinál közben az épület teteje.</p>
  <ol class="steps">
    <li><b>Indulj a centrumból,</b> és húzd a pontot egy kicsit lefelé. A zárt görbék kinyílnak, befelé tartó spirál lesz belőlük.</li>
    <li><b>Húzd tovább lefelé,</b> át a parabolán. A lengés megszűnik. Ha még lejjebb mész, a visszatérés lassul, nem gyorsul. Erről szólt a 102. lap.</li>
    <li><b>Menj balra,</b> amíg elfogy a merevség. A tengelyen a visszahúzó erő nulla, túl rajta már eldől.</li>
    <li><b>Menj fel</b> a vízszintes tengely fölé. Merevség van, a csillapítás negatív, a lengés magától nő.</li>
    <li><b>Kattints a fázissíkra,</b> onnan indul az új mozgás. A nyeregnél próbálj a fehér egyenesre találni.</li>
  </ol>
  <p>A kísérlet mátrixa $\begin{pmatrix}0&1\\-\Delta&\tau\end{pmatrix},$ vagyis egy lengő szerkezet, $\Delta$ merevséggel és $-\tau$ csillapítással. Más mátrixnál a kép ferdébb vagy laposabb lehet, a típusa ugyanaz.</p>
  <span class="folio">109</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Merevség és csillapítás">
  <div class="demo-head"><h3>Merevség és csillapítás</h3><span>húzd a pontot a térképen</span></div>
  <div class="demo" data-demo="strogatz-e">
    <div class="dcv"><canvas aria-label="Balra a nyom és a determináns térképe húzható ponttal, jobbra a fázissík áramlása, alul a kitérés az időben"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész esetek">
        <button class="chip on" type="button" data-preset="spiral">Lengő épület</button>
        <button class="chip" type="button" data-preset="centrum">Centrum</button>
        <button class="chip" type="button" data-preset="krit">Kritikus</button>
        <button class="chip" type="button" data-preset="tul">Túlfékezett</button>
        <button class="chip" type="button" data-preset="nyereg">Nyereg</button>
        <button class="chip" type="button" data-preset="beleng">Belengés</button>
      </div>
      <div class="rowc"><label for="sm-d">merevség</label><input id="sm-d" type="range" data-k="d" min="-2" max="4" step="0.05" value="2"><span class="val" data-v="d">2,00</span></div>
      <div class="rowc"><label for="sm-c">csillapítás</label><input id="sm-c" type="range" data-k="c" min="-4" max="4" step="0.05" value="0.3"><span class="val" data-v="c">0,30</span></div>
      <div class="readout"><span><b data-tip>—</b></span><span>λ: <b data-l>—</b></span><span>ζ: <b data-z>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Merevség: Δ. Csillapítás: −τ. A negatív csillapítás energiát ad a szerkezetnek.</p>
  <span class="folio">110</span>
</section>
`,5);
}
