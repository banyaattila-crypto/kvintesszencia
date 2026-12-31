'use strict';
/* V. kötet, 11. fejezet: Fraktálok. Az ábrák számolódnak; a part és a pálcák rögzített magú véletlensorból, a kísérlet is ezeket használja. */
const FRAKTAL=(()=>{
const vel=mag=>()=>(mag=mag*16807%2147483647)/2147483647;
/* véletlen oldalú Koch-szerű görbe D dimenzióval, a két vége (0,0) és (1,0) */
const part=(D,n,mag,veletlen=true)=>{const R=vel(mag),r=4**(-1/D),m=Math.sqrt(r*r-(.5-r)**2);let P=[[0,0],[1,0]];while(n--){const Q=[P[0]];for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],x=c-a,y=d-b,s=!veletlen||R()<.5?1:-1;Q.push([a+r*x,b+r*y],[a+x/2-s*m*y,b+y/2+s*m*x],[c-r*x,d-r*y],[c,d])}P=Q}return P};
const palcak=(db,h,mag)=>{const R=vel(mag);return[...Array(db)].map(()=>{const x=R(),y=R(),a=R()*Math.PI;return[[x,y],[x+h*Math.cos(a),y+h*Math.sin(a)]]})};
/* foglalt dobozok, ha az egységnégyzet oldala k-szor van felezve */
const dobozok=(utak,k)=>{const n=2**k,S=new Set;for(const P of utak)for(let i=1;i<P.length;i++){const[a,b]=P[i-1],[c,d]=P[i],m=Math.max(1,Math.ceil(Math.hypot(c-a,d-b)*Math.max(n*8,1500)));for(let j=0;j<m;j++){const x=a+(c-a)*j/m,y=b+(d-b)*j/m;if(x>=0&&y>=0&&x<1&&y<1)S.add(Math.floor(y*n)*n+Math.floor(x*n))}}return S};
const egyenes=q=>{const n=q.length,a=q.reduce((s,p)=>s+p[0],0)/n,b=q.reduce((s,p)=>s+p[1],0)/n,m=q.reduce((s,p)=>s+(p[0]-a)*(p[1]-b),0)/q.reduce((s,p)=>s+(p[0]-a)**2,0);return[m,b-m*a]};
return{vel,part,palcak,dobozok,egyenes}})();
{
const{megold,ut,V,A,K,vonal,doboz}=ABRA,{part,palcak,dobozok,egyenes,vel}=FRAKTAL,L2=Math.log2,vs=(v,n)=>v.toFixed(n).replace('.',',');
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,pt=(x,y,c='#8c1d1d',r=2.6)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${c}"/>`;
const teng=(x0,x1,y,y0,y1)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x0} ${y0}V${y1}"/>`;
const PART=part(1.25,6,11);
/* a part végiglépése e nyílású körzővel */
const korzo=(P,e)=>{let c=P[0],i=0;const o=[c];for(;;){let j=i+1;while(j<P.length&&Math.hypot(P[j][0]-c[0],P[j][1]-c[1])<e)j++;if(j>=P.length)return{o,m:Math.hypot(P.at(-1)[0]-c[0],P.at(-1)[1]-c[1])};const a=j-1===i?c:P[j-1],b=P[j],d=[b[0]-a[0],b[1]-a[1]],f=[a[0]-c[0],a[1]-c[1]],q=d[0]**2+d[1]**2,h=2*(f[0]*d[0]+f[1]*d[1]),g=f[0]**2+f[1]**2-e*e,t=(-h+Math.sqrt(Math.max(0,h*h-4*q*g)))/(2*q);c=[a[0]+t*d[0],a[1]+t*d[1]];i=j-1;o.push(c)}};

/* 205. lap */
const nyito=svg('Ugyanaz a part háromféle vonalzóval: 200 kilométeressel 1219, 50 kilométeressel 1627, 12,5 kilométeressel 2286 kilométer',[[.2,'VONALZÓ: 200 KM','1219 km'],[.05,'50 KM','1627 km'],[.0125,'12,5 KM','2286 km']].map(([e,c,h],i)=>{const x=14+155*i,X=q=>x+9+q[0]*124,Y=q=>96-q[1]*190*.72,k=korzo(PART,e);return doboz(x,142)+cim(x+8,c)+vonal(ut(PART,X,Y),K,.6,'opacity:.55')+vonal(ut([...k.o,PART.at(-1)],X,Y),V,i===2?1.2:1.7)+(i<2?k.o.map(q=>pt(X(q),Y(q),'#8c1d1d',i?1.5:2.4)).join(''):'')+`<text class="fl" x="${x+71}" y="134" text-anchor="middle">${h}</text>`}).join(''));

/* 206. lap: hossz a vonalzó függvényében */
const vonalzo=(()=>{const E=[200,100,50,25,12.5,6.25],P7=part(1.25,7,11),q=E.map(e=>{const k=korzo(P7,e/1000);return[L2(e),L2(1000*((k.o.length-1)*e/1000+k.m))]}),[m,b]=egyenes(q),X=l=>40+(l-2.3)*31,Y=l=>124-(l-10)*48,U=l=>290+l*48,W=l=>120-l*98;return svg('Balra a mért hossz a vonalzó függvényében log–log ábrán, egyenes mentén; jobbra négy valódi part és határ egyenese',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A RAJZOLT PART')}${cim(259,'VALÓDI PARTOK')}${teng(34,224,128,130,30)}${vonal(`M${X(2.4)} ${Y(m*2.4+b)}L${X(7.9)} ${Y(m*7.9+b)}`,V,1.4)}${q.map(p=>pt(X(p[0]),Y(p[1]),'#3a2c1c',3)).join('')}${E.map((e,i)=>i%2?'':ft(X(L2(e)),138,String(e).replace('.',','),'middle')).join('')}${ft(150,42,'hossz','end')}${ft(222,122,'vonalzó, km','end')}${teng(284,457,128,130,30)}${[[1.25,'Nagy-Britannia, nyugat',V],[1.15,'német szárazföldi határ',A],[1.13,'Ausztrália',K],[1.02,'Dél-Afrika',K]].map(([D,n,s],i)=>{const y=3*(D-1);return vonal(`M${U(0)} ${W(y)}L${U(3)} ${W(0)}`,s,i<2?2.2:1.4)}).join('')}${ft(336,62,'Nagy-Britannia, nyugat')}${ft(296,109,'Dél-Afrika')}${ft(457,138,'hosszabb vonalzó','end')}`)})();

/* 207. lap: átlós eljárás */
const atlo=(()=>{const S=['0,41421','0,71828','0,57721','0,61803','0,73205'],uj=S.map((s,i)=>(+s[2+i]+1)%10);return svg('Öt szám egymás alatt, az átló számjegyei kiemelve; az új szám mindegyik jegyben eltér',`${doboz(14,452,8,134)}${S.map((s,i)=>`<text x="60" y="${34+i*21}" class="ft">${i+1}.</text>`+[...s].map((c,j)=>`${j-2===i?`<circle cx="${93+j*24}" cy="${30.5+i*21}" r="9" style="fill:none;stroke:#8c1d1d;stroke-width:1.5"/>`:''}<text x="${93+j*24}" y="${35+i*21}" class="fl" text-anchor="middle" style="font-size:13px${j-2===i?';fill:#8c1d1d;font-weight:700':''}">${c}</text>`).join('')+`<text x="${93+7*24}" y="${35+i*21}" class="fl" text-anchor="middle">…</text>`).join('')}<path class="fak" d="M276 76H306"/>${ft(318,52,'AZ ÚJ SZÁM')}<text x="318" y="82" class="fl" style="font-size:17px;fill:#8c1d1d">0,${uj.join('')}…</text>${ft(318,104,'egyik sorral sem egyezik')}`)})();

/* 208. lap: Cantor-halmaz */
const cantor=(()=>{let S=[[0,1]],d='';for(let n=0;n<6;n++){d+=S.map(([a,b])=>`<rect x="${(52+a*320).toFixed(2)}" y="${20+n*20}" width="${Math.max(.5,(b-a)*320).toFixed(2)}" height="11" fill="${n%2?'#a87420':'#8c1d1d'}"/>`).join('')+ft(44,29+n*20,String(n),'end')+ft(384,29+n*20,n?`${2**n} db, ${vs((2/3)**n,3)}`:'1 db, 1');S=S.flatMap(([a,b])=>[[a,a+(b-a)/3],[b-(b-a)/3,b]])}return svg('A Cantor-halmaz első hat lépése: minden szakasz középső harmada kiesik',`${doboz(14,452,8,134)}${d}`)})();

/* 209. lap: önhasonló alakzatok, részenként színezve */
const onhas=(()=>{const P=part(Math.log(4)/Math.log(3),5,1,false),X=q=>24+q[0]*200,Y=q=>108-q[1]*200,c=[V,A,K,V],n=P.length-1;let h='';const T=(x,y,s,k,z)=>{if(!k){h+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}l${(-s/2).toFixed(1)} ${(-s*.866).toFixed(1)}Z" fill="${z}"/>`;return}const q=s/2;T(x,y,q,k-1,z);T(x+q,y,q,k-1,z);T(x+q/2,y-q*.866,q,k-1,z)};[[0,0,'#8c1d1d'],[1,0,'#a87420'],[.5,1,'#3a2c1c']].forEach(([a,b,z])=>T(294+a*62,136-b*62*.866,62,4,z));return svg('A Koch-görbe négy harmadakkora másolatból, a Sierpiński-háromszög három feleakkorából áll',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KOCH: 4 DARAB, 1/3')}${cim(259,'SIERPIŃSKI: 3 DARAB, 1/2')}${[0,1,2,3].map(i=>vonal(ut(P.slice(i*n/4,(i+1)*n/4+1),X,Y),c[i],1.1)).join('')}${h}`)})();

/* 210. lap: dobozok a parton */
const DB=PART.map(q=>[.03+q[0]*.94,.42+q[1]*.94]);
const racs=svg('A part nyolcas, tizenhatos és harminckettes rácson; a foglalt dobozok kiszínezve',[3,4,5].map((k,i)=>{const n=2**k,x=14+155*i,s=126/n,B=dobozok([DB],k);let d='';for(const q of B){const a=q%n,b=Math.floor(q/n);d+=`M${(x+8+a*s).toFixed(2)} ${(150-b*s-s).toFixed(2)}h${s}v${s}h${-s}Z`}return doboz(x,142)+cim(x+8,`${n} × ${n}`)+`<path d="${d}" style="fill:#a87420;fill-opacity:.32;stroke:#8c1d1d;stroke-width:${i===2?.4:.7}"/>`+vonal(ut(DB,q=>x+8+q[0]*126,q=>150-q[1]*126),K,.8)+`<text class="fl" x="${x+71}" y="134" text-anchor="middle">${B.size} doboz</text>`}).join(''));

/* 211. lap: szórt pálcák */
const PAL=palcak(60,.06,5);
const csapda=(()=>{const q=[1,2,3,4,5,6,7,8,9].map(k=>[k,L2(dobozok(PAL,k).size)]),X=k=>262+k*20,Y=l=>138-l*9.6,f=(a,b,s)=>{const[m,c]=egyenes(q.slice(a-1,b));return vonal(`M${X(a-.5)} ${Y(m*(a-.5)+c)}L${X(b+.5)} ${Y(m*(b+.5)+c)}`,s,1.8)+`<text class="fl" x="${X((a+b)/2)+(a===1?-8:14)}" y="${Y(m*(a+b)/2+c)+(a===1?-8:14)}" text-anchor="${a===1?'end':'start'}">${vs(m,2)}</text>`};return svg('Balra hatvan véletlenül szórt pálca, jobbra a dobozszám log–log ábrán: két különböző szakaszra két különböző meredekség illeszthető',`${doboz(14,219)}${doboz(247,219)}${cim(26,'HATVAN PÁLCA')}${cim(259,'DOBOZSZÁM')}${PAL.filter(q=>q.every(p=>p[0]>0&&p[0]<1&&p[1]>0&&p[1]<1)).map(([a,b])=>`<path d="M${(22+a[0]*200).toFixed(1)} ${(138-a[1]*108).toFixed(1)}L${(22+b[0]*200).toFixed(1)} ${(138-b[1]*108).toFixed(1)}" style="stroke:#3a2c1c;stroke-width:1.4"/>`).join('')}${teng(262,460,139,140,30)}${f(1,5,V)}${f(4,8,A)}${q.map(p=>pt(X(p[0]),Y(p[1]),'#3a2c1c',2.8)).join('')}${ft(459,133,'kisebb doboz','end')}`)})();

/* 212. lap: önaffin törésvonal, H = 0,8 */
const tores=(()=>{const R=vel(29),g=()=>Math.sqrt(-2*Math.log(R()))*Math.cos(2*Math.PI*R());let q=[0,0],s=.11;for(let k=0;k<12;k++){const o=[];for(let i=0;i<q.length-1;i++)o.push(q[i],(q[i]+q[i+1])/2+s*g());o.push(q.at(-1));q=o;s*=2**-.8}const N=q.length-1,P=(a,b,x0)=>{const r=q.slice(a,b+1),k=203/(b-a),[m,c]=egyenes(r.map((v,i)=>[i,v]));return vonal('M'+r.map((v,i)=>`${(x0+8+i*k).toFixed(1)} ${(84-(v-(m*i+c))*N*k).toFixed(1)}`).join('L'),V,1.1)};const a=Math.round(N*.42),w=Math.round(N/10);return svg('Egy számolt törésvonal teljes hosszában és tízszeres nagyításban: közelről meredekebb',`${doboz(14,219)}${doboz(247,219)}${cim(26,'100 MM')}${cim(259,'10 MM, TÍZSZERES NAGYÍTÁS')}${P(0,N,14)}${P(a,a+w,247)}`)})();

/* 213. lap: korrelációs dimenzió a Lorenz-attraktoron */
const korr=(()=>{const N=2500,P=megold(([x,y,z])=>[10*(y-x),28*x-y-x*z,x*y-8/3*z],[1,1,20],.01,4000+N*25,25).slice(160,160+N),E=[-2,-1,0,1,2,3,4,5],C=E.map(()=>0);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){const d=(P[i][0]-P[j][0])**2+(P[i][1]-P[j][1])**2+(P[i][2]-P[j][2])**2;if(d<1024){const l=Math.max(0,Math.ceil(Math.log2(d)/2+2));if(l<8)C[l]++}}let s=0;const M=P.length*(P.length-1)/2,q=C.map((c,i)=>[E[i],L2((s+=c)/M)]),[m,b]=egyenes(q.slice(1,6)),X=e=>306+e*27,Y=l=>34-l*7.3,U=p=>123+p[0]*4.3,W=p=>140-p[2]*2.25,c=P[900];return svg('Balra a Lorenz-attraktor pontjai és egy gömb az egyikük körül, jobbra a gömbökben lévő párok aránya a sugár függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'2500 PONT, EGY GÖMB')}${cim(259,'PÁROK ARÁNYA')}${P.map(p=>`<circle cx="${U(p).toFixed(1)}" cy="${W(p).toFixed(1)}" r=".75" fill="#3a2c1c" opacity=".6"/>`).join('')}<circle cx="${U(c)}" cy="${W(c)}" r="15" style="fill:#8c1d1d;fill-opacity:.16;stroke:#8c1d1d;stroke-width:1.6"/>${pt(U(c),W(c),'#8c1d1d',2.4)}${teng(256,460,139,140,30)}${vonal(`M${X(-1.6)} ${Y(m*-1.6+b)}L${X(4)} ${Y(m*4+b)}`,V,1.7)}${q.map(p=>pt(X(p[0]),Y(p[1]),'#3a2c1c',2.8)).join('')}<text class="fl" x="${X(1.6)}" y="${Y(m*1+b)+14}" text-anchor="start">meredekség ${vs(m,2)}</text>${ft(459,133,'nagyobb sugár','end')}`)})();

/* 214. lap: az attraktor a káosz küszöbén, 2ⁿ fedő szakasszal */
const kuszob=(()=>{const r=3.569945671871,x=[.5];for(let i=0;i<140;i++)x.push(r*x[i]*(1-x[i]));const X=v=>52+(v-.34)*560;let d='';for(let n=0;n<6;n++){const m=2**n;for(let i=1;i<=m;i++){const a=Math.min(x[i],x[i+m]),b=Math.max(x[i],x[i+m]);d+=`<rect x="${X(a).toFixed(2)}" y="${20+n*20}" width="${Math.max(.5,X(b)-X(a)).toFixed(2)}" height="11" fill="${n%2?'#a87420':'#8c1d1d'}"/>`}d+=ft(44,29+n*20,String(n),'end')+ft(394,29+n*20,`${m} szakasz`)}return svg('A tó létszámának lehetséges értékei a káosz küszöbén, egyre több és egyre rövidebb szakasszal lefedve',`${doboz(14,452,8,134)}${d}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="11. fejezet · Fraktálok">
  <p class="kicker">11. fejezet, fraktálok</p>
  <h2>Milyen hosszú a part?</h2>
  <p class="dropcap">Adj ki egy partszakaszt két geodétának, egyiknek durva, másiknak finom térképpel. Két különböző hosszt hoznak vissza, és mindkettő jól mért.</p>
  <figure class="fig">${nyito}<figcaption>Kitalált part, a két vége közt légvonalban 1000 km. Csak a vonalzó változik.</figcaption></figure>
  <p>A körnél ez nem baj. Ha elég rövid húrokkal méred, a hossz beáll, és onnantól a finomítás nem ad hozzá semmit. A partnál minden rövidebb vonalzó újabb öblöket talál, és a hossz csak nő.</p>
  <p>Nem a mérés rossz, hanem a kérdés. A hossz itt nem a part tulajdonsága, hanem a parté és a vonalzóé együtt. Van viszont egy szám, amely tényleg a parté: az, hogy milyen gyorsan nő a hossz. Ebből lesz a <i>dimenzió</i>, és ezzel mérjük majd a következő fejezet attraktorait is.</p>
  <span class="folio">191</span>
</section>

<section class="pg chap" data-name="A vonalzó törvénye">
  <p class="kicker">bevezető példa, Richardson adatai</p>
  <h2>A vonalzó törvénye</h2>
  <p class="dropcap">Lewis Fry Richardson térképen, körzővel mérte végig több ország partját és határát. Log–log ábrán mindegyik egyenes lett. Az adatokat 1961-ben közölték, Mandelbrot 1967-ben adott nekik értelmet.</p>
  <div class="formula">$$L(\varepsilon)\propto\varepsilon^{\,1-d}$$</div>
  <figure class="fig">${vonalzo}<figcaption>Minél meredekebben esik az egyenes, annál csipkésebb a part. A bal oldali pontok lépcsőznek, mert a rajzolt part maga is lépcsőkben készült.</figcaption></figure>
  <table class="mtab">
    <tr><th>Part vagy határ</th><th>d</th><th>Hossz, tizedakkora vonalzóval</th></tr>
    <tr><td>Nagy-Britannia, nyugat</td><td class="n">1,25</td><td class="n">+78%</td></tr>
    <tr><td>német határ, 1899</td><td class="n">1,15</td><td class="n">+41%</td></tr>
    <tr><td>Ausztrália</td><td class="n">1,13</td><td class="n">+35%</td></tr>
    <tr><td>Dél-Afrika</td><td class="n">1,02</td><td class="n">+5%</td></tr>
  </table>
  <p class="takeaway"><b>Mire figyelj?</b>Két hossz csak akkor vethető össze, ha ugyanazzal a vonalzóval mérték. Ez a repedések összhosszára is áll: a felbontást mindig írd mellé.</p>
  <span class="folio">192</span>
</section>

<section class="pg chap" data-name="11.1 · Mennyi a végtelen?">
  <p class="kicker">11.1, megszámlálható és megszámlálhatatlan</p>
  <h2>Mennyi a végtelen?</h2>
  <p class="dropcap">A fraktálok végtelen sok pontból állnak, de nem mindegy, melyik végtelenből. Két halmaz akkor egyforma nagy, ha az elemeik párba állíthatók.</p>
  <p>Az egész számok sorba rakhatók: 0, 1, −1, 2, −2 és így tovább, mindegyik sorra kerül. A törtek is, csak ügyesebb sorrend kell. Ami így felsorolható, az <i>megszámlálható</i>.</p>
  <figure class="fig">${atlo}<figcaption>Cantor átlós eljárása. Az új szám az első sortól az első jegyben tér el, a másodiktól a másodikban.</figcaption></figure>
  <p>A 0 és 1 közti valós számok nem férnek bele a sorba. Mondja valaki, hogy megvan a teljes lista. Menj végig az átlón, növeld meg minden jegyét eggyel (a 9-ből 0 lesz), és kész egy szám, amely a lista egyik elemével sem egyezik. Nem kimaradt belőle valami, hanem bármilyen listából mindig kimarad.</p>
  <p class="takeaway"><b>Miért kell ez?</b>A következő lapon egy halmaz elveszíti a teljes hosszát, és közben ugyanannyi pontja marad, mint a szakasznak. Aki a pontokat számolja, és aki a hosszt méri, homlokegyenest mást mond róla.</p>
  <span class="folio">193</span>
</section>

<section class="pg chap" data-name="11.2 · A Cantor-halmaz">
  <p class="kicker">11.2, a Cantor-halmaz</p>
  <h2>Por, amely alig van</h2>
  <p class="dropcap">Vegyél egy szakaszt, vágd ki a középső harmadát. A maradék két darabból megint. És így tovább, a végtelenségig.</p>
  <figure class="fig">${cantor}<figcaption>Az első öt vágás. A számok: hány darab van, és mennyi az összes hosszuk.</figcaption></figure>
  <div class="formula">$$L_n=\left(\tfrac23\right)^n\to0$$</div>
  <p>Ami megmarad, annak a hossza nulla. Húsz lépés után az eredetinek csak három tízezrede van meg. Pedig pont bőven akad benne, és nemcsak a vágások végpontjai.</p>
  <p>Írd fel a számokat hármas számrendszerben. A középső harmad kivágása azt jelenti, hogy az adott jegy nem lehet 1. Marad tehát minden szám, amely csupa 0-ból és 2-ből felírható. Az $\tfrac14$ például $0{,}020202\ldots,$ végig benne marad, és sosem végpont. Az átlós eljárás itt is működik, 0-t cserélsz 2-re és viszont. A halmaz megszámlálhatatlan.</p>
  <p>A bal harmada háromszorosra nagyítva az egész halmaz. Ezt hívjuk <i>önhasonlónak</i>. Szigorúan csak a szerkesztett fraktálok ilyenek, a természetben és az attraktorokban csak közelítőleg teljesül.</p>
  <span class="folio">194</span>
</section>

<section class="pg chap" data-name="11.3 · Hány dimenziós?">
  <p class="kicker">11.3, önhasonló fraktálok</p>
  <h2>Hány dimenziós?</h2>
  <p class="dropcap">A négyzet kétszer akkora oldallal négyszer annyi, a kocka nyolcszor annyi. A kitevő maga a dimenzió. Ha egy alakzat $m$ darab, $r$-szer kisebb másolatból áll:</p>
  <div class="formula">$$m=r^d\qquad\Rightarrow\qquad d=\frac{\ln m}{\ln r}$$</div>
  <figure class="fig">${onhas}<figcaption>Minden szín egy kicsinyített másolat az egészről.</figcaption></figure>
  <table class="mtab">
    <tr><th>Alakzat</th><th>Másolat</th><th>Kicsinyítés</th><th>d</th></tr>
    <tr><td>Cantor-halmaz</td><td class="n">2</td><td class="n">3</td><td class="n">0,631</td></tr>
    <tr><td>Koch-görbe</td><td class="n">4</td><td class="n">3</td><td class="n">1,262</td></tr>
    <tr><td>Sierpiński-háromszög</td><td class="n">3</td><td class="n">2</td><td class="n">1,585</td></tr>
    <tr><td>Menger-szivacs</td><td class="n">20</td><td class="n">3</td><td class="n">2,727</td></tr>
  </table>
  <p>A Koch-görbe hossza lépésenként $\tfrac43$-szoros. Kezdd egyméteres szakasszal: 21 lépés után a darabok atomnyiak, a hossz 420 méter, és még mindig ráfér egy asztalra. Vonalnak túl sok, felületnek túl kevés. Az 1,26 pontosan ezt mondja.</p>
  <span class="folio">195</span>
</section>

<section class="pg chap" data-name="11.4 · Számold a dobozokat">
  <p class="kicker">11.4, dobozdimenzió</p>
  <h2>Számold a dobozokat</h2>
  <p class="dropcap">Ami nem pontos másolatokból áll, arra más eljárás kell. Tegyél rá négyzethálót, és számold meg, hány doboz foglalt. Aztán finomíts.</p>
  <div class="formula">$$N(\varepsilon)\propto\frac1{\varepsilon^{\,d}},\qquad d=\lim_{\varepsilon\to0}\frac{\ln N(\varepsilon)}{\ln(1/\varepsilon)}$$</div>
  <figure class="fig">${racs}<figcaption>A 191. lap partja. Sima görbénél minden felezés kétszer annyi dobozt adna, kitöltött foltnál négyszer annyit.</figcaption></figure>
  <p>A gyakorlatban határérték nincs, csak néhány mérés. Az $\ln N$ értékeket az $\ln(1/\varepsilon)$ függvényében ábrázolod, egyenest illesztesz rájuk, és a meredekség a dimenzió. Egyetlen rácsból ne számolj, mert a kezdeti szorzó is beleszól.</p>
  <p>A módszernek van két gyengéje. Finom rácshoz rengeteg pont kell, három dimenzióban még több. És csak azt nézi, foglalt-e a doboz, azt nem, hogy mennyire. A 0 és 1 közti törtekre 1-et ad, pedig azok megszámlálhatók, és hosszuk sincs.</p>
  <span class="folio">196</span>
</section>

<section class="pg chap" data-name="Minden egyenes, ha elég rövid">
  <p class="kicker">mérnöki kitérő, dimenzió mért adatból</p>
  <h2>Minden egyenes, ha elég rövid</h2>
  <p class="dropcap">Szórj szét hatvan egyforma pálcát véletlenszerűen. Nincs benne se önhasonlóság, se rejtett rend. Mérd meg a dimenzióját.</p>
  <figure class="fig">${csapda}<figcaption>Kétféle illesztés, mindkettő négy felezésen. A pontok egyikhez sem illeszkednek rosszul.</figcaption></figure>
  <p>Az első öt pontra 1,36 jön ki, 0,986-os korrelációval. Szép tört szám, mehetne a jelentésbe. Csakhogy arrébb tolva a tartományt már 0,88 az eredmény. Nagy dobozzal a síkot látod, kicsivel a pálcákat, és közte az ábra egyszerűen átkanyarodik. Ezt a kanyart méred.</p>
  <p>Nem elméleti veszély. Avnir és munkatársai 1998-ban a <i>Physical Review</i> folyóiratainak kísérleti fraktáljait nézték át: a tartomány átlagosan 1,3 nagyságrend volt, jellemzően 0,5 és 2 között. Mandelbrot vitába szállt velük, de a tanulság megmaradt.</p>
  <p class="takeaway"><b>Mielőtt leírod a számot</b>Hány nagyságrenden egyenes? Mi szab neki határt alul és fölül: szemcseméret, felbontás, próbatest? Mit mutat a meredekség, ha eltolod az illesztés tartományát? Ha változik, nem dimenziót mértél.</p>
  <span class="folio">197</span>
</section>

<section class="pg chap" data-name="A törésfelület">
  <p class="kicker">mérnöki kitérő, anyagvizsgálat</p>
  <h2>A törésfelület</h2>
  <p class="dropcap">Törj ketté egy próbatestet, és tapogasd végig a felületet. Az érdessége nem egyetlen szám: attól függ, mekkora szakaszon méred.</p>
  <div class="formula">$$\Delta h\propto(\Delta x)^{\zeta},\qquad\zeta\approx0{,}8$$</div>
  <figure class="fig">${tores}<figcaption>Számolt törésvonal, 0,8-es kitevővel. Mindkét képen egyforma a vízszintes és a függőleges lépték.</figcaption></figure>
  <p>Ha 1 mm-en 0,1 mm a jellemző szintkülönbség, akkor 100 mm-en 4 mm. Távolról tehát egyre laposabb: 10% helyett 4%. Ez nem önhasonló, hanem <i>önaffin</i>, a két irányban másképp kell nagyítani. Kicsiben $2-\zeta=1{,}2$ dimenziós a vonal, nagyban viszont sima egyenesnek látszik. Egyetlen dimenziót írni róla félrevezető.</p>
  <p>A 0,8 sokféle anyagon előkerült, fémen is, kövön is. Mandelbrot és társai 1984-ben azt írták, hogy a dimenzió a fém szívósságát méri. Egy 1998-as áttekintés szerint van mérés, amelyben a szívósság nő vele, van, amelyben csökken, és van, amely nem talált kapcsolatot.</p>
  <p class="takeaway"><b>Mit kezdj vele?</b>Leírásra jó, méretezésre nem. A törésfelület fraktáldimenziójából ne következtess szívósságra.</p>
  <span class="folio">198</span>
</section>

<section class="pg chap" data-name="11.5 · Számold a szomszédokat">
  <p class="kicker">11.5, korrelációs dimenzió</p>
  <h2>Számold a szomszédokat</h2>
  <p class="dropcap">Az attraktort nem látod egészben, csak pontokat kapsz róla, egyenként. Dobozok helyett ezért jobb a szomszédokat számolni. A pontpárok hányad része van <span style="white-space:nowrap">$\varepsilon$-nál</span> közelebb egymáshoz?</p>
  <div class="formula">$$C(\varepsilon)\propto\varepsilon^{\,d}$$</div>
  <figure class="fig">${korr}<figcaption>Jobbra egy pont egy sugár. A nagy sugaraknál ellaposodik, mert a gömb már az egész attraktort elnyeli.</figcaption></figure>
  <p>Vonalon kétszeres sugár kétszer annyi szomszéd, felületen négyszer annyi. Grassberger és Procaccia 1983-ban tizenötezer pontból 2,05-ot kapott a Lorenz-attraktorra, 0,01 hibával. Egy hajszállal több, mint felület. Ez a hajszál az a végtelen sok réteg, amelyről a 167. lapon volt szó.</p>
  <p>Van két tipikus hiba. Sűrűn mintavett jelnél a legközelebbi szomszéd ugyanannak a pályának az előző pontja, és ez lefelé húzza a meredekséget. Az időben szomszédos párokat hagyd ki. A másik: a kis sugaraknál alig marad pár, ott a zaj beszél. Itt is csak a középső szakasz számít.</p>
  <span class="folio">199</span>
</section>

<section class="pg chap" data-name="11.5 · A tó a küszöbön">
  <p class="kicker">11.5, egy fraktál a 10. fejezetből</p>
  <h2>A tó a küszöbön</h2>
  <p class="dropcap">Állítsd az évente ívó tavat pontosan oda, ahol a kettőződések elfogynak, <span style="white-space:nowrap">$r{=}3{,}56995$-re.</span> Milyen létszámok fordulnak elő?</p>
  <figure class="fig">${kuszob}<figcaption>Minden szinten kétszer annyi szakasz fedi az előforduló értékeket. A szélesség egyre kisebb, de nem egyforma arányban.</figcaption></figure>
  <p>Ez is Cantor-halmaz, csak nem mi vágtuk ki, hanem a tó rajzolta. Nem szabályos: egyes helyeken gyorsabban zsugorodik, máshol lassabban. Ezért a kétféle mérés sem ugyanazt adja:</p>
  <table class="mtab">
    <tr><th>Mit számol?</th><th>Mit néz?</th><th>Eredmény</th></tr>
    <tr><td>dobozdimenzió</td><td>hol járt a tó</td><td class="n">0,538</td></tr>
    <tr><td>korrelációs dimenzió</td><td>hol járt gyakran</td><td class="n">0,500</td></tr>
  </table>
  <p>A második sosem nagyobb az elsőnél. Ha a kettő eltér, a fraktál egyenetlen, és egyetlen szám nem írja le. Az ilyet <i>multifraktálnak</i> hívják.</p>
  <p class="takeaway"><b>Merre tovább?</b>Eddig kész alakzatokat mértünk. A 12. fejezet azt mutatja meg, hogyan gyártja őket egy mozgásegyenlet: nyújt, hajtogat, és elölről.</p>
  <span class="folio">200</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (11. fejezet)">
  <p class="kicker">11. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Milyen csipkés a határ?</b> Egy határvonal 20 km-es vonalzóval 480 km, 5 km-essel 620 km (példaadat). $1-d=\dfrac{\ln(620/480)}{\ln(5/20)}=-0{,}185,$ tehát $d=1{,}185.$ Ha a törvény addig érvényes, 1 km-es vonalzóval $620\cdot5^{0{,}185}=835$ km várható. Két pontból azonban hibát nem tudsz becsülni, mérj legalább ötöt.</li>
    <li><b>Ötödölő Cantor.</b> Oszd a szakaszt öt részre, dobd ki a másodikat és a negyediket, és ismételd. Három másolat marad, ötödakkorák: $d=\ln3/\ln5=0{,}683.$ A hossz lépésenként $\tfrac35$-szörös, tíz lépés után 0,6% van meg. Lépésenként tehát több hosszt dobsz ki, mint a harmadolásnál, a dimenzió mégis nagyobb, mert egy lépés itt ötödére finomít, nem harmadára.</li>
    <li><b>Hány pont kell?</b> Hatdimenziós attraktort gyanítasz. $n$ pontból kb. $n^2/2$ pár lesz, és tizedakkora sugárnál a párok $10^{-6}$ része marad. Hogy egyetlen pár maradjon, $n=\sqrt{2\cdot10^6}\approx1400$ pont kell. Két nagyságrendhez már 1,4 millió. Aki ezer pontból mér hatos dimenziót, az a pontjai számát mérte meg.</li>
  </ol>
  <p class="takeaway"><b>Közös bennük</b>A dimenzió mindig két arány logaritmusának hányadosa. Osztani könnyű. A nehéz rész az, hogy a kettő között ugyanaz a törvény legyen érvényes.</p>
  <span class="folio">201</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 11. fejezet">
  <p class="kicker">11. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Hossz.</b> Csipkés vonalnál a vonalzótól függ. A növekedés üteme az, ami a vonalé.</li>
    <li><b>Cantor.</b> Nulla hossz, megszámlálhatatlan sok pont. A kettő megfér egymással.</li>
    <li><b>Dimenzió.</b> Azt méri, hányszor több részlet jön elő, ha finomabban nézed. Lehet tört.</li>
    <li><b>Doboz.</b> Rács, számolás, log–log ábra, meredekség.</li>
    <li><b>Szomszédok.</b> Attraktornál ez a járható út, és a gyakran látogatott helyek többet számítanak.</li>
    <li><b>Tartomány.</b> Rövid szakaszon minden egyenes. A dimenzió mellé mindig írd oda, mettől meddig mérted.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Két Cantor-halmazt egymásra merőlegesen szorzol össze. Milyen alakzat lesz belőle, és mennyi a dimenziója?</li>
      <li>Egy repedéskép összhossza a nagyobb felbontású kamerával másfélszeres. Romlott a szerkezet?</li>
      <li>A Koch-hópehely kerülete végtelen. A területe is?</li>
    </ol>
  </div>
  <span class="folio">202</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (11. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra az alakzat és a rács, jobbra a dobozszám log–log ábrán. A felső csúszka a rácsot finomítja, a két alsó kijelöli, melyik pontokra illesztünk egyenest.</p>
  <ol class="steps">
    <li><b>Koch és Sierpiński.</b> Itt tudjuk a helyes választ. Nézd meg, mennyire találja el a mérés, és mennyit romlik, ha szűkíted a tartományt.</li>
    <li><b>Korong.</b> Nem jön ki pontosan 2. A szélén félig üres dobozok is foglaltnak számítanak, és ez durva rácsnál sokat torzít.</li>
    <li><b>Pálcák.</b> Told végig a tartományt balról jobbra. A mért szám végig vándorol. Ilyen az, aminek nincs dimenziója, csak meredeksége.</li>
    <li><b>Rajzolj.</b> Firkálj a négyzetbe. Előbb tippelj, aztán nézd meg a számot.</li>
  </ol>
  <p>A kép 1024 × 1024 képpontos, ezért a legfinomabb rácsnál egy doboz négy képpont széles. Ennél tovább finomítani nincs értelme, ott már a képpontokat mérnéd.</p>
  <p class="takeaway"><b>Olvasd a tartományt</b>A kijelző megmondja, hány nagyságrenden mértél. Egy alatt a dimenzió szót inkább ne írd le.</p>
  <span class="folio">203</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Dobozolj!">
  <div class="demo-head"><h3>Dobozolj!</h3><span>rács, számolás, meredekség</span></div>
  <div class="demo" data-demo="strogatz-k">
    <div class="dcv"><canvas aria-label="Alakzat négyzethálóval és a foglalt dobozok száma log–log ábrán"></canvas></div>
    <div class="demo-ctl">
      <div class="chips"><button class="chip on" type="button" data-preset="part">Part</button><button class="chip" type="button" data-preset="koch">Koch</button><button class="chip" type="button" data-preset="szierp">Sierpiński</button><button class="chip" type="button" data-preset="korong">Korong</button><button class="chip" type="button" data-preset="palcak">Pálcák</button><button class="chip" type="button" data-preset="rajz">Rajzolj!</button></div>
      <div class="rowc"><label for="k-n">rács</label><input id="k-n" type="range" min="1" max="8" step="1" value="4" data-k="n"><span class="val" data-v="n">16</span></div>
      <div class="rowc"><label for="k-a">mettől</label><input id="k-a" type="range" min="1" max="7" step="1" value="2" data-k="a"><span class="val" data-v="a">4</span></div>
      <div class="rowc"><label for="k-b">meddig</label><input id="k-b" type="range" min="2" max="8" step="1" value="8" data-k="b"><span class="val" data-v="b">256</span></div>
    </div>
    <div class="readout"><span>foglalt doboz: <b data-n></b></span><span>mért dimenzió: <b data-d></b></span><span>pontos: <b data-p></b></span><span>tartomány: <b data-t></b></span></div>
  </div>
  <p class="demo-note">A rács számai: hány doboz fér el egy oldal mentén.</p>
  <span class="folio">204</span>
</section>
`,11);
}
