'use strict';
/* A hét kötet adatai. alak: a porfelhő alakja a ter.js-ben; tema: a forráskönyv fejezetei magyarul.
   kesz: a megírt fejezetek [cím, kezdő terjedelem]. */
const TEX=String.raw;
const KONYVEK=[
{id:'schroeder',alak:1,cim:'A rend ára',targy:'Termikus fizika',szerzo:'Daniel V. Schroeder',eredeti:'An Introduction to Thermal Physics',forras:'Addison Wesley Longman, 2000',gerinc:'#a8501c',
 eq:TEX`S=k\,\ln\Omega`,felirat:'Szétterjedő szemcsék: a szórás az idő gyökével nő',
 lead:'Miért hűl ki a kávé, és miért nem melegszik vissza magától? A hőtan mögött számolás áll: a világ abba az állapotba jut, amelyik a legtöbbféleképpen valósulhat meg.',
 mondat:'A rendezetlenség nem erő. Egyszerűen sokkal többféle.',cimkek:['Entrópia','Hőmérséklet','Szabadenergia','Boltzmann-tényező','Kvantumstatisztika'],
 tema:['Energia a hőfizikában','A második főtétel','Kölcsönhatások és következmények','Hőerőgépek és hűtőgépek','Szabadenergia és kémiai termodinamika','Boltzmann-statisztika','Kvantumstatisztika','Kölcsönható részecskék rendszerei'],kesz:[['Energia a hőfizikában',1],['A második főtétel',17],['Kölcsönhatások és következmények',34]],lapszam:102},
{id:'strang',alak:2,cim:'A tér nyelve',targy:'Lineáris algebra',szerzo:'Gilbert Strang',eredeti:'Introduction to Linear Algebra',forras:'5. kiadás, Wellesley–Cambridge Press, 2016',gerinc:'#8c1d1d',
 eq:TEX`A\,v=\lambda\,v`,felirat:'Három forgó kör összege, egyre több felhanggal',
 lead:'Négy szám, amely elmozdítja az egész síkot. A mátrix nem táblázat, hanem mozgás, és minden mozgásnak vannak irányai, amelyek megmaradnak.',
 mondat:'A linearitás nem egyszerűsítés, hanem a világ egyik legfontosabb szimmetriája.',cimkek:['Mátrixok','Sajátvektorok','Alterek','Ortogonalitás','Determináns'],
 leiras:'A lineáris algebra mátrixokról, vektorokról, alterekről és sajátértékekről szól. Strang könyve nemcsak bizonyít, hanem meg is mutat: minden fogalomhoz rajz, példa és magyarázat tartozik. Ez a kötet négy csúcsát járja be.',
 lapszam:112,kesz:[['A mátrix mint mozgás',1],['A sajátvektorok',15],['A négy altér',29],['Az ortogonalitás',43]]},
{id:'mackay',alak:3,cim:'Üzenet a zajban',targy:'Információelmélet',szerzo:'David J. C. MacKay',eredeti:'Information Theory, Inference, and Learning Algorithms',forras:'Cambridge University Press, 2003',gerinc:'#1f4a4d',
 eq:TEX`H(X)=\sum_x p(x)\,\log_2\frac1{p(x)}`,felirat:'340 lehetséges út az adótól a vevőig; a fényes szál a legkedvezőbb',
 lead:'Zajos vonalon is küldhető hibátlan üzenet, ha elég ügyesen kódolunk. Ugyanaz a gondolat tömöríti a fájlt, javítja a hibát és tanul az adatokból.',
 mondat:'Az információ annyit ér, amennyire meglep.',cimkek:['Entrópia','Tömörítés','Zajos csatorna','Bayes-következtetés','Neurális hálózatok'],
 tema:['Információ, zaj és valószínűség','Adattömörítés','Zajos csatornák kódolása','További témák az információelméletből','Valószínűség és következtetés','Neurális hálózatok','Ritka gráfokon alapuló kódok'],kesz:[['Információ, zaj és valószínűség',1],['Adattömörítés',13],['Zajos csatornák kódolása',23],['További témák az információelméletből',33],['Valószínűség és következtetés',43],['Neurális hálózatok',54],['Ritka gráfokon alapuló kódok',64]],lapszam:146},
{id:'docarmo',alak:4,cim:'A hajló tér',targy:'Differenciálgeometria',szerzo:'Manfredo P. do Carmo',eredeti:'Differential Geometry of Curves and Surfaces',forras:'2. átdolgozott kiadás, Dover, 2016',gerinc:'#27406f',
 eq:TEX`\int_S K\,dA=2\pi\,\chi(S)`,felirat:'Hajló felület csúccsal és gödörrel: a csúcsnál pozitív, a lejtőn negatív a görbület',
 lead:'Honnan tudná egy hangya, hogy gömbön él, ha sosem hagyhatja el a felületet? Megméri egy háromszög szögeit. A görbület belülről is látszik.',
 mondat:'A felület mindent tud a saját alakjáról.',cimkek:['Görbék','Gauss-görbület','Geodetikusok','Gauss–Bonnet-tétel','Párhuzamos eltolás'],
 tema:['Görbék','Reguláris felületek','A Gauss-leképezés geometriája','A felületek belső geometriája','Globális differenciálgeometria'],kesz:[['Görbék',1],['Reguláris felületek',11],['A Gauss-leképezés geometriája',23],['A felületek belső geometriája',35],['Globális differenciálgeometria',48]],lapszam:120},
{id:'strogatz',alak:5,cim:'A káosz rendje',targy:'Nemlineáris dinamika',szerzo:'Steven H. Strogatz',eredeti:'Nonlinear Dynamics and Chaos',forras:'2. kiadás, a megoldáskötettel',gerinc:'#4a2160',
 eq:TEX`\dot x=\sigma(y-x),\quad \dot y=rx-y-xz,\quad \dot z=xy-bz`,felirat:'A Lorenz-attraktor: 65 536 kiszámolt pont egyetlen pályán',
 lead:'Három rövid egyenlet, és a jövő kiszámíthatatlanná válik. A képletek mégis elárulják, hol van nyugalom, hol születik ritmus, és hol kezdődik a káosz.',
 mondat:'Ami nem jósolható meg, annak is lehet alakja.',cimkek:['Fixpontok','Bifurkációk','Fázissík','Határciklusok','Fraktálok'],
 tema:['Áttekintés','Áramlások az egyenesen','Bifurkációk','Áramlások a körön','Lineáris rendszerek','A fázissík','Határciklusok','Bifurkációk két dimenzióban','A Lorenz-egyenletek','Egydimenziós leképezések','Fraktálok','Különös attraktorok'],kesz:[['Áttekintés',1],['Áramlások az egyenesen',13],['Bifurkációk',26],['Áramlások a körön',38],['Lineáris rendszerek',48],['A fázissík',55],['Határciklusok',63],['Bifurkációk a síkon',71],['A Lorenz-egyenletek',79],['Egydimenziós leképezések',87],['Fraktálok',95],['Különös attraktorok',102]],lapszam:220},
{id:'carter',alak:6,cim:'A szimmetria arca',targy:'Csoportelmélet',szerzo:'Nathan Carter',eredeti:'Visual Group Theory',forras:'Mathematical Association of America',gerinc:'#6d5410',
 eq:TEX`|G|=[G:H]\cdot|H|`,felirat:'Forgó gyűrűk: elforgatva is önmaguk maradnak',
 lead:'Egy kocka, egy kristály és egy bűvös kocka ugyanazt a kérdést teszi fel: hányféleképpen lehet elmozdítani úgy, hogy ne változzon? A válasz mindig egy csoport.',
 mondat:'A szimmetria az, amit megtehetsz úgy, hogy senki ne vegye észre.',cimkek:['Cayley-diagram','Részcsoportok','Faktorcsoport','Homomorfizmus','Galois-elmélet'],
 tema:['Mi az a csoport?','Hogyan néznek ki a csoportok?','Miért érdemes csoportokat tanulni?','Végre algebra','Öt család','Részcsoportok','Szorzatok és faktorok','A homomorfizmusok ereje','Sylow-elmélet','Galois-elmélet']},
{id:'kittel',alak:7,cim:'A kristály belseje',targy:'Szilárdtestfizika',szerzo:'Charles Kittel',eredeti:'Introduction to Solid State Physics',forras:'nemzetközi (Global) kiadás',gerinc:'#173f5f',
 eq:TEX`\psi_{\mathbf k}(\mathbf r)=u_{\mathbf k}(\mathbf r)\,e^{i\mathbf k\cdot\mathbf r}`,felirat:'A hidrogénatom 5f állapota, |ψ|² szerint mintavételezve',
 lead:'Miért vezet a réz, miért nem az üveg, és miért éppen annyira a szilícium? Az atomok rácsba rendeződnek, az elektron pedig hullámként járja be a rácsot.',
 mondat:'Az anyag tulajdonságai a rács ritmusában vannak megírva.',cimkek:['Kristályrács','Reciprokrács','Fononok','Energiasávok','Szupravezetés'],
 tema:['Kristályszerkezet','Hullámelhajlás és reciprokrács','Kristálykötés és rugalmas állandók','Fononok','A szabad elektronok Fermi-gáza','Energiasávok','Félvezető kristályok','Fermi-felületek és fémek','Szupravezetés','Mágneses jelenségek'],kesz:[['Kristályszerkezet',1],['Hullámelhajlás és reciprokrács',13],['Kristálykötés és rugalmas állandók',25],['Fononok',37],['A szabad elektronok Fermi-gáza',49],['Energiasávok',61],['Félvezető kristályok',73]],lapszam:170}];
/* átjárók: [egyik, másik kötet sorszáma, cím, képlet, szöveg] */
const ATJAROK=[
[0,2,'Ugyanaz az entrópia',TEX`S=-k\sum_i p_i\ln p_i\quad\longleftrightarrow\quad H=-\sum_i p_i\log_2p_i`,'A gőzgép és a fájltömörítő képlete csak egy állandóban és a logaritmus alapjában tér el. A bit és a joule/kelvin ugyanazt méri: hány lehetőség maradt nyitva.'],
[1,4,'Sajátérték dönt a sorsról',TEX`\dot x=A\,x`,'Fixpont közelében minden nemlineáris rendszer majdnem lineáris. Ha a sajátértékek valós része negatív, a zavar elhal, ha van köztük pozitív, elszabadul.'],
[1,3,'A felület mátrixa',TEX`dN_p(v)=-k\,v`,'A felület hajlását egy szimmetrikus lineáris leképezés írja le. Sajátértékei a főgörbületek, sajátvektorai a legjobban és a legkevésbé hajló irányok.'],
[1,5,'A csoport, amely mátrix lett',TEX`\varrho(gh)=\varrho(g)\,\varrho(h)`,'Minden szimmetria leírható forgatások és tükrözések mátrixaival. A csoport szorzása mátrixszorzássá válik, a szimmetria pedig számolhatóvá.'],
[1,6,'Energia mint sajátérték',TEX`H\psi=E\,\psi`,'A kristály elektronjainak megengedett energiái egy operátor sajátértékei. A sávszerkezet egyetlen nagy sajátérték-feladat megoldása.'],
[5,6,'Miért nincs ötszögletű kristály?',TEX`2\cos\vartheta\in\mathbb Z`,'A rács önmagába forgatásának mátrixa egész számokból áll, ezért a nyoma is egész. Ez csak a 60, 90, 120, 180 és 360 fokos forgatást engedi meg.'],
[3,4,'Görbület és káosz',TEX`J''+K\,J=0`,'Két szomszédos geodetikus távolságát a görbület vezérli. Ahol K negatív, a távolság exponenciálisan nő: a hajló felületen való egyenes futás is lehet kaotikus.'],
[0,6,'Mennyi elektron fér el?',TEX`\langle n\rangle=\frac1{e^{(\varepsilon-\mu)/kT}+1}`,'A hőfizika mondja meg, hogyan töltik be az elektronok a sávokat. Ettől lesz egy kristály fém, szigetelő vagy félvezető.'],
[2,4,'Emlékezés mint attraktor',TEX`x_i\leftarrow\operatorname{sgn}\sum_jw_{ij}\,x_j`,'A Hopfield-hálózat minden emléke egy nyugalmi pont. A hiányos kép úgy gurul bele a teljesbe, ahogy a golyó a völgybe.']];
/* arany rajz a borítóra: ugyanaz az alak, mint a porfelhőé */
const EMBLEMA=(()=>{const T=Math.PI*2,pl=(p,w=1,o=1)=>`<path stroke-width="${w}" opacity="${o}" d="M${p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')}"/>`,seq=(n,f)=>[...Array(n+1)].map((_,i)=>f(i/n));let mag=7;const R=()=>(mag=(mag*16807)%2147483647)/2147483647;
const f={
 1:()=>{mag=7;return[...Array(520)].map(()=>{const r=30*Math.sqrt(-2*Math.log(1-R()*.985)),a=R()*T;return r>92?'':`<circle cx="${(r*Math.cos(a)).toFixed(1)}" cy="${(r*Math.sin(a)).toFixed(1)}" r="${(1.5-r/110).toFixed(2)}" fill="currentColor" stroke="none"/>`}).join('')},
 2:()=>[0,.2,.4,.6,.8,1].map((k,i)=>pl(seq(300,t=>{const a=t*T;return[48*Math.cos(a)+k*24*Math.cos(-4*a)+k*k*9*Math.cos(11*a),48*Math.sin(a)+k*24*Math.sin(-4*a)+k*k*9*Math.sin(11*a)]}),i>4?1.6:.8,.45+.55*k)).join(''),
 3:()=>{mag=11;return[...Array(17)].map((_,i)=>{const s=(i-8)*7,b=(R()-.5)*20;return pl(seq(50,t=>[-88+176*t,-12+30*Math.sin(Math.PI*t)+s*Math.sin(Math.PI*t)+b*Math.sin(T*t)]),i===8?2.6:.8,i===8?1:.65)}).join('')+'<circle cx="-88" cy="-12" r="4" fill="currentColor"/><circle cx="88" cy="-12" r="4" fill="currentColor"/>'},
 4:()=>{const z=(x,y)=>38/Math.sqrt((x-.45)**2+y*y+.12)-38/Math.sqrt((x+.45)**2+y*y+.12),P=(x,y)=>[62*x+26*y,30*y-18*x*.35-z(x,y)*.52+4];return[...Array(15)].map((_,i)=>{const v=-1+i/7;return pl(seq(46,t=>P(-1.15+2.3*t,v)),.9)+pl(seq(40,t=>P(1.15*v,-1+2*t)),.9)}).join('')},
 5:()=>{let s=[1,1,20];const p=[],h=.008;for(let i=0;i<3600;i++){const[x,y,z]=s,k=[10*(y-x),x*(28-z)-y,x*y-8/3*z],m=[x+h/2*k[0],y+h/2*k[1],z+h/2*k[2]],q=[10*(m[1]-m[0]),m[0]*(28-m[2])-m[1],m[0]*m[1]-8/3*m[2]];s=[x+h*q[0],y+h*q[1],z+h*q[2]];if(i>500&&i%2===0)p.push([s[0]*4.5,-(s[2]-25)*3.5])}return pl(p,.75)},
 6:()=>[...Array(9)].map((_,i)=>{const a=i*Math.PI/9;return pl(seq(80,t=>{const x=88*Math.cos(t*T),y=27*Math.sin(t*T);return[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]}),1)}).join('')+'<circle r="9" fill="currentColor"/>',
 7:()=>[.35,.55,.75,1].map(k=>pl(seq(160,t=>{const a=t*T,r=88*k*Math.pow(Math.abs(Math.cos(2*a)),.75);return[r*Math.cos(a+Math.PI/4),r*Math.sin(a+Math.PI/4)]}),k===1?1.6:.8,k)).join('')+[...Array(7)].map((_,i)=>[...Array(7)].map((_,j)=>Math.hypot(i-3,j-3)>3.3?'':`<circle cx="${(i-3)*27}" cy="${(j-3)*27}" r="1.5" fill="currentColor" stroke="none" opacity=".7"/>`).join('')).join('')};
return n=>`<svg class="emblema" viewBox="-108 -108 216 216" fill="none" stroke="currentColor" stroke-linejoin="round" aria-hidden="true"><circle r="104" stroke-width="1"/><circle r="99" stroke-width="1" stroke-dasharray="1.5 6"/>${f[n]()}</svg>`})();
