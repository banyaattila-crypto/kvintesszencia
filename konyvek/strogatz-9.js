'use strict';
/* V. kötet, 9. fejezet: A Lorenz-egyenletek. Az ábrák az egyenletekből számolódnak. */
{
const{ut,V,A,K,vonal,doboz,sor,fix}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
/* gyors RK4 a Lorenz-egyenletekre: helyben lép az s tömbön */
const lep=(s,h,r=28,b=8/3,g=10)=>{let[x,y,z]=s;const a1=g*(y-x),a2=x*(r-z)-y,a3=x*y-b*z,H=h/2;let X=x+H*a1,Y=y+H*a2,Z=z+H*a3;const b1=g*(Y-X),b2=X*(r-Z)-Y,b3=X*Y-b*Z;X=x+H*b1;Y=y+H*b2;Z=z+H*b3;const c1=g*(Y-X),c2=X*(r-Z)-Y,c3=X*Y-b*Z;X=x+h*c1;Y=y+h*c2;Z=z+h*c3;s[0]=x+h/6*(a1+2*b1+2*c1+g*(Y-X));s[1]=y+h/6*(a2+2*b2+2*c2+X*(r-Z)-Y);s[2]=z+h/6*(a3+2*b3+2*c3+X*Y-b*Z)};
const palya=(s,T,{h=.005,k=4,r=28,b=8/3,el=0}={})=>{s=s.slice();for(let i=0;i<el/h;i++)lep(s,h,r,b);const o=[s.slice()],n=Math.round(T/h);for(let i=1;i<=n;i++){lep(s,h,r,b);if(i%k===0)o.push(s.slice())}return o};
const idos=(p,x0,w,y0,m,i=0)=>'M'+p.map((s,j)=>`${(x0+w*j/(p.length-1)).toFixed(1)} ${(y0-m*s[i]).toFixed(1)}`).join('L');
/* vízikerék: a vödrök vize az első Fourier-tagokból */
const kerek=(cx,cy,R,s,r,f0=.2,n=8)=>{let o=`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:#856022;stroke-width:2.4"/><circle cx="${cx}" cy="${cy}" r="3.5" fill="#3a2c1c"/>`;for(let i=0;i<n;i++){const t=f0+2*PI*i/n,x=cx+R*Math.sin(t),y=cy-R*Math.cos(t),v=Math.max(.04,Math.min(1,.42+.62*(s[1]*Math.sin(t)+(r-s[2])*Math.cos(t))/r)),w=R*.17,h=R*.3;o+=`<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" style="stroke:#856022;stroke-width:1;opacity:.5"/><path d="M${(x-w).toFixed(1)} ${(y+h*(1-v)).toFixed(1)}H${(x+w).toFixed(1)}V${(y+h).toFixed(1)}H${(x-w).toFixed(1)}Z" fill="#7da7c4"/><path d="M${(x-w).toFixed(1)} ${y.toFixed(1)}V${(y+h).toFixed(1)}H${(x+w).toFixed(1)}V${y.toFixed(1)}" style="fill:none;stroke:#3a2c1c;stroke-width:1.3"/>`}return o};
const csap=(x,y)=>`<path d="M${x} ${y}V${y+16}" style="stroke:#7da7c4;stroke-width:4;stroke-linecap:round"/>`;

/* 145. lap */
const nyito=(()=>{const p=palya([3,4,20],22,{b:1,el:18,k:5});return svg('Balra lyukas vödrökkel szerelt vízikerék, jobbra a forgási sebessége: rendszertelenül vált irányt',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A KERÉK')}${cim(259,'A FORGÁS SEBESSÉGE')}${csap(123,30)}${kerek(123,90,38,[4,6,16],28)}${ft(133,40,'csap')}<path class="fax" d="M250 84H463" style="opacity:.6"/>${vonal(idos(p,253,208,84,3.6),V,1.6)}${ft(254,38,'jobbra')}${ft(254,138,'balra')}${ft(462,138,'idő','end')}`)})();

/* 146. lap: két nyomaték */
const ketszam=svg('Balra oldalirányú víztöbblet, amely forgat; jobbra fenti víztöbblet, amely még nem forgat',[['OLDALT TÖBB: FORGAT',[0,20,28],0],['FENT TÖBB: MÉG NEM',[0,0,6],1]].map(([c,s,i])=>{const x=14+233*i,cx=x+109;return doboz(x,219)+cim(x+12,c)+kerek(cx,84,38,s,28,0)+(i?`<path class="fak" d="M${cx} 82V50"/>`+ft(cx+7,68,'b₁'):`<path class="fak" d="M${cx+3} 84H${cx+32}"/>`+ft(cx+14,79,'a₁')+`<path class="fa1" d="M${cx+66} 62Q${cx+76} 84 ${cx+66} 106"/>`)}).join(''));

/* 147. lap: három vízhozam */
const harom=svg('A kerék sebessége három vízhozamnál: megáll, egyenletesen forog, rendszertelenül vált irányt',[[.7,'KEVÉS VÍZ',9],[9,'KÖZEPES',4.6],[28,'SOK',2.9]].map(([r,c,m],i)=>{const x=14+155*i,p=palya([2,1,.5],20,{b:1,r,k:8});return doboz(x,142)+cim(x+8,`${c}: r = ${String(r).replace('.',',')}`)+`<path class="fax" d="M${x+3} 84h136" style="opacity:.5"/>`+vonal(idos(p,x+4,134,84,m),i===2?V:A,1.7)}).join(''));

/* 148. lap: zsugorodó felhő */
const felho=(()=>{let u=7;const rnd=()=>(u=u*16807%2147483647)/2147483647,P=[];while(P.length<420){const q=[rnd()*2-1,rnd()*2-1,rnd()*2-1];if(q[0]**2+q[1]**2+q[2]**2<1)P.push([q[0]*14,q[1]*18,25+q[2]*17])}
 return svg('Egy gömb alakú felhő pontjai: fél időegység alatt vékony lapra kerülnek',[[0,'t = 0','térfogat: 100%'],[.1,'t = 0,1','25%'],[.5,'t = 0,5','0,1%']].map(([t,c,f],i)=>{const x=14+155*i,Q=P.map(q=>{const s=q.slice();for(let k=0;k<t/.005-1e-9;k++)lep(s,.005);return s});return doboz(x,142)+cim(x+8,c)+Q.map(q=>[x+71+q[0]*2.4,132-q[2]*2.05]).filter(q=>q[1]>28&&q[1]<140&&q[0]>x+3&&q[0]<x+139).map(q=>`<circle cx="${q[0].toFixed(1)}" cy="${q[1].toFixed(1)}" r="1.1" fill="${i===2?'#8c1d1d':'#a87420'}"/>`).join('')+ft(x+137,38,f,'end')}).join(''))})();

/* 149. lap: bifurkációs diagram */
const agak=(()=>{const X=r=>54+r*11.6,Y=x=>76-x*6.1,c=(a,b)=>sor(a,b,50,r=>[r,Math.sqrt(8/3*(r-1))]),n=j=>q=>[q[0],j*q[1]];
 return svg('A nyugalom r = 1-nél elveszti a stabilitását, két forgás születik, 24,74-nél ezek is instabillá válnak',`${doboz(14,452,8,134)}${teng(48,460,76,138,14,54)}<path d="M${X(24.74)} 12H452V138H${X(24.74)}Z" class="fimg" style="opacity:.25;stroke:none"/>${vonal(`M54 76H${X(1)}`,V,2.6)}${vonal(`M${X(1)} 76H452`,V,1.3,SZ)}${[1,-1].map(j=>vonal(ut(c(1,24.74).map(n(j)),q=>X(q[0]),q=>Y(q[1])),V,2.4)+vonal(ut(c(24.74,34).map(n(j)),q=>X(q[0]),q=>Y(q[1])),V,1.3,SZ)).join('')}${ft(X(9),32,'forgás jobbra')}${ft(X(9),128,'forgás balra')}${ft(X(1)+3,90,'1')}${ft(X(24.74)-4,90,'24,74','end')}${ft(446,60,'káosz','end')}${ft(456,90,'r','end')}${ft(62,24,'x')}`)})();

/* 150. lap: pillangó */
const pillango=(()=>{const p=palya([1,1.2,20],34,{el:20,k:4}),t=palya([1,1.2,20],22,{el:20,k:6});return svg('Balra a Lorenz-attraktor oldalnézetben, jobbra az x változó az időben',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A PÁLYA (x, z)')}${cim(259,'x AZ IDŐBEN')}${vonal(ut(p,q=>123+q[0]*4.6,q=>140-q[2]*2.3),A,.8)}${[1,-1].map(j=>fix(123+j*8.485*4.6,140-27*2.3,'ki',3)).join('')}<path class="fax" d="M250 84H463" style="opacity:.5"/>${vonal(idos(t,253,208,84,2.7),V,1.4)}${ft(462,138,'idő','end')}`)})();

/* 151. lap: hiba növekedése */
const hiba=(()=>{const a=[1,1.2,20];for(let i=0;i<4400;i++)lep(a,.005);const b=[a[0]+1e-6,a[1],a[2]],q=[];for(let i=0;i<=5600;i++){if(i%14===0)q.push([i*.005,Math.log10(Math.max(1e-9,Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])))]);lep(a,.005);lep(b,.005)}const X=t=>58+t*14,Y=l=>34-l*14;
 return svg('Két közeli indítás távolsága logaritmikus léptékben: átlagosan egyenes mentén nő, aztán telítődik',`${doboz(14,452,8,134)}${teng(52,460,134,138,14,58)}${vonal(ut(q.filter(s=>Y(s[1])<134),s=>X(s[0]),s=>Y(s[1])),V,1.6)}${vonal(`M${X(0)} ${Y(-6)}L${X(17.7)} ${Y(-6+.9113*17.7/Math.LN10)}`,K,1.4,SZ)}${[-6,-4,-2,0].map(l=>ft(54,Y(l)+3,['egymilliomod','tízezred','század','1'][(l+6)/2].replace('egymilliomod','10⁻⁶').replace('tízezred','10⁻⁴').replace('század','10⁻²'),'end')).join('')}${fl(170,120,'meredekség: 0,91')}${ft(456,58,'itt már nincs mit','end')}${ft(456,70,'összehasonlítani','end')}${ft(456,130,'idő','end')}`)})();

/* 152. lap: lépésköz */
const lepes=(()=>{const f=h=>palya([1,1,1],30,{h,k:Math.round(.05/h)}),a=f(.01),b=f(.005),X=j=>50+j*.05*13.5,Y=x=>75-x*2.9,g=(p,s,w,e='')=>vonal('M'+p.map((q,j)=>`${X(j).toFixed(1)} ${Y(q[0]).toFixed(1)}`).join('L'),s,w,e);
 return svg('Ugyanaz a feladat két lépésközzel: körülbelül 18 időegységig fedik egymást, utána semmi közük egymáshoz',`${doboz(14,452,8,134)}<path class="fax" d="M46 75H460" style="opacity:.5"/><path class="fak" d="M${50+18.5*13.5} 138V14"/>${g(a,A,2.4)}${g(b,V,1.2)}${[10,20,30].map(t=>ft(Math.min(452,50+t*13.5),138,t,t===30?'end':'middle')).join('')}${ft(50+18.5*13.5-6,22,'azonos','end')}${ft(50+18.5*13.5+6,22,'két külön történet')}`)})();

/* 153. lap: szétterülő csepp */
const csepp=(()=>{let u=11;const rnd=()=>(u=u*16807%2147483647)/2147483647-.5,s0=[1,1.2,20];for(let i=0;i<4000;i++)lep(s0,.005);const P=[...Array(520)].map(()=>[s0[0]+rnd()*.4,s0[1]+rnd()*.4,s0[2]+rnd()*.4]),bg=vonal(ut(palya(s0,16,{k:6}),q=>q[0]*2.75,q=>-q[2]*2.05),A,.5,'opacity:.35');let volt=0;
 return svg('Egy apró cseppnyi indítás szétterül az egész attraktoron',[[1,'t = 1'],[4,'t = 4'],[12,'t = 12']].map(([t,c],i)=>{const x=14+155*i;for(;volt<t/.005;volt++)for(const q of P)lep(q,.005);return doboz(x,142)+cim(x+8,c)+`<g transform="translate(${x+71} 137)">${bg}</g>`+P.map(q=>`<circle cx="${(x+71+q[0]*2.75).toFixed(1)}" cy="${(137-q[2]*2.05).toFixed(1)}" r="1.2" fill="#8c1d1d"/>`).join('')}).join(''))})();

/* 154. lap: Lorenz-leképezés */
const lekep=(()=>{const s=[1,1.2,20],m=[];for(let i=0;i<5000;i++)lep(s,.005);let z1=0,z2=0;for(let i=0;i<62000;i++){z1=z2;z2=s[2];lep(s,.005);if(z2>z1&&z2>=s[2])m.push(z2)}const X=z=>300+(z-30)*8.6,Y=z=>136-(z-30)*6.1,p=palya([1,1.2,20],8,{el:20,k:3}),mx=[];p.forEach((q,i)=>{if(i&&p[i+1]&&q[2]>p[i-1][2]&&q[2]>=p[i+1][2])mx.push([i,q[2]])});
 return svg('Balra a z változó csúcsai, jobbra a következő csúcs az előző függvényében: egyetlen hegyes görbe',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A CSÚCSOK')}${cim(259,'KÖVETKEZŐ / MOSTANI')}${vonal(idos(p,18,211,142,2.3,2),A,1.5)}${mx.map(([i,z])=>`<circle cx="${(18+211*i/(p.length-1)).toFixed(1)}" cy="${(142-2.3*z).toFixed(1)}" r="3" fill="#8c1d1d"/>`).join('')}<path class="fax" d="M${X(30)} ${Y(30)}L${X(46)} ${Y(46)}" style="opacity:.6"/>${m.slice(1).map((z,i)=>`<circle cx="${X(m[i]).toFixed(1)}" cy="${Y(z).toFixed(1)}" r="1.4" fill="#8c1d1d"/>`).join('')}${ft(256,Y(30)+3,'30')}${ft(256,Y(45)+3,'45')}${ft(462,136,'mostani','end')}`)})();

/* 155. lap: az r tengelye */
const tengely=(()=>{const X=r=>40+r*13.2;return svg('Az r tengelye szakaszokra osztva: nyugalom, forgás, átmeneti káosz, kettős viselkedés, káosz',`${doboz(14,452,8,134)}${[[0,1,'#e9dcc0'],[1,13.926,'#dcbf86'],[13.926,24.06,'#c99a86'],[24.06,24.74,'#3a2c1c'],[24.74,31,'#8c1d1d']].map(([a,b,s])=>`<rect x="${X(a)}" y="58" width="${X(b)-X(a)}" height="30" fill="${s}"/>`).join('')}${ft(X(.5),50,'áll','middle')}${ft(X(7.4),77,'egyenletes forgás','middle')}${ft(X(19),71,'káosszal kezd,','middle')}${ft(X(19),82,'aztán beáll','middle')}<text class="ft" x="${X(27.9)}" y="77" text-anchor="middle" style="fill:#fbf7ec">káosz</text>${[[1,'1'],[13.926,'13,93'],[24.06,'24,06'],[24.74,'24,74']].map(([r,t],i)=>`<path class="fax" d="M${X(r)} 88V${i===2?108:98}"/>`+ft(X(r)+(i===2?-3:i===3?3:0),i===2?118:108,t,i===2?'end':i===3?'start':'middle')).join('')}<path class="fak" d="M${X(24.4)} 30V55"/>${ft(X(24.4),24,'mindkettő lehetséges','middle')}${ft(456,132,'r','end')}`)})();

/* 156. lap: szinkron */
const szinkron=(()=>{const s=[1,1.2,20];for(let i=0;i<4000;i++)lep(s,.005);let y=s[1]+14,z=s[2]-12;const a=[],b=[],h=.002;for(let i=0;i<=3500;i++){if(i%10===0){a.push(s[2]);b.push(z)}const x0=s[0];lep(s,h);const xm=(x0+s[0])/2,f=(q,w,x)=>[x*(28-w)-q,x*q-8/3*w],k=f(y,z,x0),l=f(y+h/2*k[0],z+h/2*k[1],xm),m=f(y+h/2*l[0],z+h/2*l[1],xm),n=f(y+h*m[0],z+h*m[1],s[0]);y+=h/6*(k[0]+2*l[0]+2*m[0]+n[0]);z+=h/6*(k[1]+2*l[1]+2*m[1]+n[1])}const g=(q,c,w)=>vonal('M'+q.map((v,j)=>`${(50+j*402/(q.length-1)).toFixed(1)} ${(138-v*2.25).toFixed(1)}`).join('L'),c,w);
 return svg('Két Lorenz-rendszer z változója: a második csak az első x jelét kapja, és két időegység alatt rááll',`${doboz(14,452,8,134)}${g(a,A,3)}${g(b,V,1.4)}${ft(456,136,'idő','end')}${ft(22,24,'z')}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="9. fejezet · A Lorenz-egyenletek">
  <p class="kicker">9. fejezet, a Lorenz-egyenletek</p>
  <h2>A kerék, amely nem dönt</h2>
  <p class="dropcap">Végy egy kereket, akassz rá vödröket, és mindegyiknek lyukaszd ki az alját. Fölé egy csap. Ha a csapot éppen csak megnyitod, a felső vödörből elszivárog a víz, és nem történik semmi. Ha jobban, a kerék elindul, és egyenletesen forog. Ha még jobban, megbolondul.</p>
  <figure class="fig">${nyito}<figcaption>Nagy vízhozamnál a kerék hol jobbra, hol balra forog. A váltásokban nincs ismétlődés.</figcaption></figure>
  <p>Nincs benne véletlen. A csap egyenletesen folyik, a vödrök egyformák, a szél nem fúj. Mégsem tudod megmondani, merre forog majd öt perc múlva.</p>
  <p>Edward Lorenz 1963-ban a légkör egy leegyszerűsített modelljében talált erre a viselkedésre. A kereket később Willem Malkus építette meg hozzá, és kiderült, hogy ugyanaz az egyenlet írja le. Itt a kerékkel kezdünk, mert azt látni lehet.</p>
  <span class="folio">145</span>
</section>

<section class="pg chap" data-name="9.1 · Három szám elég">
  <p class="kicker">9.1, a vízikerék</p>
  <h2>Három szám elég</h2>
  <p class="dropcap">Nyolc vödör, nyolc vízszint, meg a forgás. Ez kilenc szám volna. Folytonos peremmel számolva viszont a mozgáshoz három is elég, és ez nem közelítés.</p>
  <figure class="fig">${ketszam}<figcaption>Két kérdés a víz eloszlásáról: mennyivel van több jobbra, és mennyivel fent.</figcaption></figure>
  <p>A kereket csak az oldalsó többlet forgatja, legyen ez $a_1.$ A fenti többlet, $b_1,$ magában nem forgat, de amint a kerék elfordul, oldalsóvá válik. A harmadik szám a szögsebesség, $\omega.$ A finomabb részletek nem hatnak vissza a forgásra.</p>
  <div class="formula">$$\begin{aligned}\dot a_1&=\omega\,b_1-K a_1\\ \dot b_1&=-\omega\,a_1-K b_1+q_1\\ I\dot\omega&=-\nu\,\omega+\pi g R\,a_1\end{aligned}$$</div>
  <p>A $K$ a szivárgás üteme, $q_1$ a beömlés fenti többlete, $\nu$ a csapágy fékezése, $I$ a tehetetlenség. Az első két sorban az $\omega$-s tag csak annyi, hogy a víz körbemegy a kerékkel. Két szorzat van benne összesen. Ez minden nemlinearitás, ami a káoszhoz kell.</p>
  <span class="folio">146</span>
</section>

<section class="pg chap" data-name="9.1 · Ugyanaz az egyenlet">
  <p class="kicker">9.1, a Lorenz-egyenletek</p>
  <h2>Ugyanaz az egyenlet</h2>
  <p class="dropcap">Mérjük az időt a kiszivárgás idejéhez, és válasszunk kényelmes egységeket. A hat adatból kettő marad, és Lorenz egyenletei állnak elő:</p>
  <div class="formula">$$\dot x=\sigma(y-x),\quad \dot y=r\,x-y-x\,z,\quad \dot z=x\,y-b\,z$$</div>
  <table class="mtab">
    <tr><th></th><th>A keréknél</th><th>Lorenznél</th></tr>
    <tr><td>x</td><td>a forgás sebessége</td><td>az áramlás sebessége</td></tr>
    <tr><td>y</td><td>oldalsó víztöbblet</td><td>vízszintes hőfokkülönbség</td></tr>
    <tr><td>z</td><td>mennyivel kevesebb víz van fent, mint állva volna</td><td>a függőleges hőfokeloszlás torzulása</td></tr>
    <tr><td>r</td><td>vízhozam a fékezéshez és a szivárgáshoz mérve</td><td>fűtés a fékező hatásokhoz mérve</td></tr>
  </table>
  <figure class="fig">${harom}<figcaption>A kerék sebessége, σ = 10, b = 1.</figcaption></figure>
  <p>A keréknél $\sigma=\nu/(KI),$ $r=\pi gRq_1/(K^2\nu),$ és $b=1.$ Lorenz $\sigma=10$ és $b=8/3$ értékkel számolt. A viselkedés mindkettőnél ugyanaz, csak a határok esnek máshová. A következő lapokon Lorenz számait használjuk, a kísérletben a kerékét.</p>
  <span class="folio">147</span>
</section>

<section class="pg chap" data-name="9.2 · Amit számítógép nélkül is tudunk">
  <p class="kicker">9.2, egyszerű tulajdonságok</p>
  <h2>Amit számítógép nélkül is tudunk</h2>
  <p class="dropcap">Mielőtt bármit futtatnál, három dolog papíron is kijön.</p>
  <p><b>Tükrös.</b> Ha $x$ és $y$ előjelét egyszerre megfordítod, az egyenlet nem változik. A keréknek mindegy a jobb és a bal.</p>
  <p><b>Korlátos.</b> Van egy nagy ellipszoid, amelybe minden pálya belép, és nem jön ki belőle. A kerék nem pörög fel a végtelenbe.</p>
  <p><b>Zsugorodik.</b> A 118. lap foltja itt térbeli felhő, a térfogata $\nabla\cdot\mathbf f$ ütemben változik:</p>
  <div class="formula">$$\nabla\cdot\mathbf f=-\sigma-1-b=-13{,}67\;\Rightarrow\; V(t)=V_0\,e^{-13{,}67\,t}$$</div>
  <figure class="fig">${felho}<figcaption>420 különböző indítás oldalnézetben. Fél időegység után a felhő már szinte lap.</figcaption></figure>
  <p>Egy időegység alatt a térfogat az egymilliomodára csökken. Hosszú idő után tehát minden egy nulla térfogatú halmazon mozog.</p>
  <p>A síkon ez azt jelentette, hogy pont vagy zárt görbe marad. Itt egyik sem. Ez a fejezet legfurcsább ténye, a 153. lapon térünk vissza rá.</p>
  <span class="folio">148</span>
</section>

<section class="pg chap" data-name="9.2 · Hogyan fogy el a rend?">
  <p class="kicker">9.2, fixpontok</p>
  <h2>Hogyan fogy el a rend?</h2>
  <p class="dropcap">Tekerjük fel lassan az $r$-t. Eleinte minden ismerős.</p>
  <figure class="fig">${agak}<figcaption>σ = 10, b = 8/3. Folytonos: stabil. A satírozott részen egyetlen fixpont sem stabil.</figcaption></figure>
  <p>Ha $r\lt1,$ a kerék áll. $r=1$-nél villa, mint az 58. lap rúdjánál: az állás instabil lesz, és megjelenik két forgás, jobbra és balra,</p>
  <div class="formula">$$x=y=\pm\sqrt{b\,(r-1)},\qquad z=r-1$$</div>
  <p>Ezek is elromlanak egyszer, mégpedig Hopf-bifurkációval:</p>
  <div class="formula">$$r_H=\frac{\sigma\,(\sigma+b+3)}{\sigma-b-1}=24{,}74$$</div>
  <p>A keréknél, ahol $b=1,$ ez 17,5. A 133. lap alapján rögtön kérdezd meg, szelíd-e. Nem az, veszélyes. A határon túl nincs a közelben stabil kis rezgés, amely átvenné a szerepet. A pálya kénytelen messzire menni.</p>
  <p>Csakhogy nincs hová. Fixpont nincs, a végtelen tiltott, stabil ciklust pedig ebben a tartományban nem találunk. A maradék lehetőségnek akkoriban neve sem volt.</p>
  <span class="folio">149</span>
</section>

<section class="pg chap" data-name="9.3 · A pillangó">
  <p class="kicker">9.3, a különös attraktor</p>
  <h2>A pillangó</h2>
  <p class="dropcap">Legyen $r=28.$ A pálya kifelé csavarodik az egyik instabil forgás körül, amíg túl messze nem kerül, aztán átcsap a másik oldalra. Ott megint.</p>
  <figure class="fig">${pillango}<figcaption>A két üres kör a két instabil egyenletes forgás. A pálya soha nem metszi önmagát, a kereszteződések csak a vetület miatt látszanak.</figcaption></figure>
  <p>Hányat fordul egy-egy oldalon? Egyet, hármat, tizennégyet. A sorozat úgy fest, mint a pénzfeldobás, pedig minden lépése kényszerű.</p>
  <p>Bárhonnan indulsz, ugyanez az alakzat rajzolódik ki. Ezért <i>attraktor</i>. Azért hívják különösnek, mert rajta a szomszédos pályák nem maradnak szomszédok.</p>
  <p class="takeaway"><b>Mit jelent a káosz?</b>Három dolgot egyszerre. A mozgás hosszú távon sem áll be ismétlődésre. A szabálya teljesen meghatározott, véletlen nélkül. És a közeli indítások gyorsan eltávolodnak. Ha bármelyik hiányzik, mást látsz: zajt, kváziperiodikus mozgást vagy egyszerű instabilitást.</p>
  <span class="folio">150</span>
</section>

<section class="pg chap" data-name="9.3 · Mennyire látunk előre?">
  <p class="kicker">9.3, érzékenység és Ljapunov-kitevő</p>
  <h2>Mennyire látunk előre?</h2>
  <p class="dropcap">Lorenz 1961-ben meg akart ismételni egy számítást. Időt spórolt: a kinyomtatott 0,506-ot gépelte be a gépben tárolt 0,506127 helyett. Az eredmény egy darabig egyezett, aztán semmi köze nem volt az előzőhöz.</p>
  <figure class="fig">${hiba}<figcaption>Két pálya távolsága, egymilliomod kezdeti eltéréssel. A függőleges lépték logaritmikus, az egyenes tehát exponenciális növekedés.</figcaption></figure>
  <div class="formula">$$\delta(t)\approx\delta_0\,e^{\lambda t},\qquad \lambda=0{,}91,\qquad t_h\approx\frac1\lambda\ln\frac{\text{tűrés}}{\delta_0}$$</div>
  <p>A $\lambda$ a <i>Ljapunov-kitevő</i>. A hiba 0,76 időegységenként megduplázódik. Az előrejelzés ideje a pontosságnak csak a logaritmusával nő:</p>
  <table class="mtab">
    <tr><th>Kezdeti hiba</th><th>0,1</th><th>0,01</th><th>10⁻⁴</th><th>10⁻⁸</th><th>10⁻¹²</th></tr>
    <tr><td>Meddig használható?</td><td class="n">4,4</td><td class="n">7,1</td><td class="n">12</td><td class="n">22</td><td class="n">32</td></tr>
  </table>
  <p>Minden újabb tizedesjegy átlagosan 2,5 időegységet ér. A századik is ennyit. Ezért nem lesz jobb műszerből száznapos időjárás-előrejelzés.</p>
  <span class="folio">151</span>
</section>

<section class="pg chap" data-name="Mit higgy el egy szimulációnak?">
  <p class="kicker">mérnöki kitérő, számítási hiba</p>
  <h2>Mit higgy el egy szimulációnak?</h2>
  <p class="dropcap">Rendes feladatnál felezed a lépésközt, és ha az eredmény nem változik, elfogadod. Próbáld meg ugyanezt itt.</p>
  <figure class="fig">${lepes}<figcaption>Azonos egyenlet, azonos indítás, negyedrendű Runge–Kutta-módszer. Világos: 0,01-es lépésköz. Vörös: 0,005.</figcaption></figure>
  <p>A felezett lépésköz ennél a módszernél nagyjából tizenhatod akkora hibát ad. Ez kétszeres munka, és $\ln16/0{,}91\approx3$ időegységnyi haszon. Duplapontos számokkal kb. 40 időegység után semmilyen lépésköz nem segít, mert ott már a gép kerekítése dönt.</p>
  <p>Akkor mindennek vége? Nem. Nézd meg, mi nem változik:</p>
  <table class="mtab">
    <tr><th>Lépésköz</th><th>0,02</th><th>0,01</th><th>0,005</th><th>0,0025</th></tr>
    <tr><td>z átlaga</td><td class="n">23,50</td><td class="n">23,54</td><td class="n">23,53</td><td class="n">23,53</td></tr>
    <tr><td>x szórása</td><td class="n">7,92</td><td class="n">7,92</td><td class="n">7,92</td><td class="n">7,92</td></tr>
  </table>
  <p>A pálya pillanatnyi helye elveszett, az átlagok, szórások, gyakoriságok viszont megbízhatók.</p>
  <p class="takeaway"><b>Mérnökszemmel</b>Kaotikus rendszernél ne azt kérdezd a programtól, hol lesz a szerkezet a 300. másodpercben. Azt kérdezd, mekkora a szélső kilengés, milyen gyakori, és mennyit szór. Ehhez több futás kell, különböző indításokkal.</p>
  <span class="folio">152</span>
</section>

<section class="pg chap" data-name="9.3 · Nyújtás és hajtogatás">
  <p class="kicker">9.3, az attraktor szerkezete</p>
  <h2>Nyújtás és hajtogatás</h2>
  <p class="dropcap">Két állítás ütközik. A térfogat gyorsan nullára zsugorodik, a közeli pontok mégis eltávolodnak. Hogyan fér meg a kettő?</p>
  <figure class="fig">${csepp}<figcaption>520 indítás egy 0,4 oldalú kockából. Eleinte egyetlen pontnak látszanak, tizenkét időegység múlva az egész attraktoron szétszóródnak.</figcaption></figure>
  <p>Úgy, ahogy a leveles tésztánál. Az egyik irányban nyújtod, a másikban vékonyodik, és hogy el ne fogyjon az asztal, visszahajtod. Aztán elölről. Két szomszédos morzsa néhány hajtás után bárhol lehet, a tészta közben mégis egyre több és egyre vékonyabb rétegből áll.</p>
  <p>A Lorenz-attraktor ezért nem felület, bár annak látszik. Végtelen sok, egymáshoz szorosan simuló réteg. A dimenziója nagyjából 2,06, tehát egy hajszállal több egy lapnál. Hogyan lehet valami két egész hatszázad dimenziós, az a 11. fejezet tárgya.</p>
  <p class="takeaway"><b>Miért kell hozzá három változó?</b>Síkban nincs hová visszahajtani. A pályáknak át kellene menniük egymáson.</p>
  <span class="folio">153</span>
</section>

<section class="pg chap" data-name="9.4 · Rend a rendetlenségben">
  <p class="kicker">9.4, a Lorenz-leképezés</p>
  <h2>Rend a rendetlenségben</h2>
  <p class="dropcap">A 140. lapon villanófényben néztük a mozgást. Lorenz valami hasonlót tett: csak a $z$ csúcsait jegyezte fel, és ábrázolta a következőt az előző függvényében.</p>
  <figure class="fig">${lekep}<figcaption>Jobbra több száz egymás utáni csúcs. Nem ráillesztett görbe, ezek a mért pontok.</figcaption></figure>
  <p>Zajból pontfelhő lenne. Itt egyetlen hegyes vonal van. Ha most 35 a csúcs, a következő 36 lesz, ha 41, akkor 37 és 38 között. Egy lépésre a káosz tökéletesen megjósolható.</p>
  <p>Hosszabb távon azért nem, mert a görbe mindenhol meredekebb 45 foknál, a bal szélén csak alig, a csúcsnál nagyon. Ha a meredekség 1-nél nagyobb, minden lépés növeli a hibát. Ugyanezért nincs stabil ismétlődés sem: a 140. lap szabálya szerint ahhoz 1-nél kisebb szorzó kellene.</p>
  <p class="takeaway"><b>Mérésnél kipróbálható</b>Ha egy jel rendetlen, ábrázold a csúcsait így. Pontfelhő: valószínűleg zaj. Vonal: egyszerű szabály van mögötte, és érdemes megkeresni.</p>
  <span class="folio">154</span>
</section>

<section class="pg chap" data-name="9.5 · Végig az r tengelyén">
  <p class="kicker">9.5, a paraméterek tere</p>
  <h2>Végig az r tengelyén</h2>
  <p class="dropcap">Ne csak a 28-at nézzük. A rend és a káosz határa nem éles vonal, hanem sáv.</p>
  <figure class="fig">${tengely}<figcaption>σ = 10, b = 8/3. A keskeny fekete sávban az indítás dönti el, hogy egyenletes forgás vagy káosz lesz.</figcaption></figure>
  <p><b>13,93.</b> A két forgás körül instabil ciklusok születnek, a 136. lap homoklin módján. Kívülről semmi nem látszik belőle.</p>
  <p><b>13,93 és 24,06 között.</b> <i>Átmeneti káosz</i>. A kerék sokáig összevissza forog, aztán egyszer csak beáll egyenletesre, és úgy is marad. Hogy mikor, az az indításon múlik, és nem jósolható.</p>
  <p><b>24,06 és 24,74 között.</b> Mindkettő stabil, a káosz is, a forgás is. Hiszterézis, mint a szélcsatornában.</p>
  <p>Fölötte káosz, de nem végig. Nagy $r$-nél közbeékelődnek szabályos sávok, és $r=313$ fölött megint tiszta ciklus van. Több hajtás tehát nem mindig több rendetlenség.</p>
  <p class="takeaway"><b>Tanulság üzemben</b>Az átmeneti káosz a kellemetlen fajta. Egy próbaüzem végén a gép szépen beállt, és ebből semmi nem következik a következő indításra.</p>
  <span class="folio">155</span>
</section>

<section class="pg chap" data-name="9.6 · Két káosz egy ütemben">
  <p class="kicker">9.6, szinkronizáció</p>
  <h2>Két káosz egy ütemben</h2>
  <p class="dropcap">Két azonos kaotikus rendszer sosem marad együtt, ezt most láttuk. Hacsak az egyik nem súg a másiknak.</p>
  <p>Az első legyen egy teljes Lorenz-rendszer. A második ugyanaz, de a saját $x$ változója helyett az elsőét kapja. A többit maga számolja, akármilyen rossz kezdőértékről:</p>
  <div class="formula">$$\dot y_2=r\,x_1-y_2-x_1z_2,\qquad \dot z_2=x_1y_2-b\,z_2$$</div>
  <figure class="fig">${szinkron}<figcaption>Világos: az első z változója. Vörös: a másodiké, amely csak az első x jelét ismeri.</figcaption></figure>
  <p>Két időegység alatt ráállt. A bizonyítás két sor. A hibákra, $e_y=y_2-y_1$ és $e_z=z_2-z_1,$ a kereszttagok kiesnek:</p>
  <div class="formula">$$\frac{d}{dt}\,\frac{e_y^2+e_z^2}2=-e_y^2-b\,e_z^2$$</div>
  <p>Ez mindig fogy, bármit csinál is közben az $x_1.$ Pecora és Carroll 1990-ben írta le a jelenséget, és rögtön felmerült, hogy titkosításra is jó: a káosz elfedi az üzenetet, a vevő pedig kivonja. Működik, de ne bízz rá jelszót, a módszert hamar megtörték.</p>
  <p>Mérnöknek más miatt érdekes. Ez egy <i>megfigyelő</i>: egyetlen mért jelből, a modell ismeretében, visszakapod a nem mért mennyiségeket.</p>
  <span class="folio">156</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (9. fejezet)">
  <p class="kicker">9. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Mikor indul el a kerék?</b> Álló helyzet körül $x$ és $y$ kicsi, a szorzatok elhagyhatók: $\dot x=\sigma(y-x),$ $\dot y=rx-y.$ A nyom $-\sigma-1,$ a determináns $\sigma(1-r).$ Ha $r\lt1,$ stabil. Ha $r>1,$ nyereg, a kerék elindul. A keréknél $r=\pi gRq_1/(K^2\nu),$ tehát a kétszer akkora lyuk, vagyis kétszeres $K$ négyszer annyi vizet kíván.</li>
    <li><b>Mennyit ér egy jobb mérés?</b> A kerék kitevője $r=28$-nál 0,54. Ezred pontossággal mérsz, és 5-ös eltérésig hiszel a jóslatnak. $t_h=\ln(5/0{,}001)/0{,}54=15{,}8$ időegység. Milliomod pontossággal 28,6. Ezerszer jobb műszer, és nem egészen kétszer akkora előrelátás.</li>
    <li><b>Káosz vagy zaj?</b> Egy rezgésmérő 200 egymás utáni csúcsot adott. A következő–mostani ábrán a pontok egy vonalra esnek, a vonal meredeksége átlagosan 1,8. Mennyivel nő a hiba tíz csúcs alatt? $1{,}8^{10}\approx357$-szeresére. Két csúcsra jó a jóslat, tízre már csak akkor, ha a mérésed három tizedesre pontos.</li>
  </ol>
  <p class="takeaway"><b>Sorrend</b>Előbb, ami papíron kijön: szimmetria, zsugorodás, fixpontok. Aztán a kitevő, mert abból tudod, meddig szabad a futásnak hinni.</p>
  <span class="folio">157</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 9. fejezet">
  <p class="kicker">9. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Káosz.</b> Ismétlődés nélküli, teljesen meghatározott mozgás, amelyben a kis hibák gyorsan nőnek.</li>
    <li><b>Zsugorodás.</b> A térfogat eltűnik, a mozgás mégsem áll le. Ami marad, az a különös attraktor.</li>
    <li><b>Előrelátás.</b> Tízszer pontosabb adat mindig ugyanannyi időt ad hozzá.</li>
    <li><b>Átlagok.</b> A pálya nem jósolható, a statisztikája igen.</li>
    <li><b>Leképezés.</b> A rendetlen jel csúcsai mögött egyszerű görbe állhat.</li>
    <li><b>Nyújtás és hajtogatás.</b> Ez a káosz gépezete. Három változó kell hozzá.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A kerék csapját félreállítod, nem pontosan felülről folyik. Melyik papíron kijött tulajdonság vész el?</li>
      <li>Egy számítás a 0,01-es és a 0,005-ös lépésközzel is ugyanazt adja a 15. időegységig. Mit mondhatsz a 25. időegységről?</li>
      <li>Miért nem segít a szinkronizáción, ha az első rendszer $z$ jelét küldöd át az $x$ helyett? Gondolj a tükrözésre.</li>
    </ol>
  </div>
  <span class="folio">158</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (9. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a kerék, a vödrökben a víz a számítás szerint. Jobbra ugyanennek a pályája, vízszintesen a forgás sebessége, függőlegesen a fenti vízhiány. Alul a sebesség az időben.</p>
  <ol class="steps">
    <li><b>Kevés víz.</b> A kerék megáll. A víz ott szivárog el, ahová befolyik.</li>
    <li><b>Egyenletes.</b> Merre indul, az a véletlenszerű első lökésen múlik, utána tartja.</li>
    <li><b>Kaotikus.</b> Nézd a vödröket váltás előtt: a túl gyors keréken nem jut idő megtelni, a túloldal nehezebb lesz, és visszafordul.</li>
    <li><b>Ikerkerék.</b> Megjelenik egy második, kék kerék, ezrednyi eltéréssel. Sokáig ugyanazt csinálják. Számold meg, hány irányváltásig.</li>
    <li><b>Kisebb eltérés.</b> Állítsd tízszer kisebbre, és indítsd újra az ikret. Néhány másodpercet nyersz, nem többet.</li>
  </ol>
  <p>Az ikerkeréknél a kijelző az időt is írja, ameddig a kettő együtt forgott. Egy időegység itt nagyjából egy másodperc.</p>
  <p class="takeaway"><b>Próbáld ki kis víznél is</b>r = 10 mellett az iker nem távolodik el, hanem hozzásimul az elsőhöz. Az érzékenység a káoszé, nem a keréké.</p>
  <span class="folio">159</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A vízikerék">
  <div class="demo-head"><h3>A vízikerék</h3><span>nyisd a csapot, aztán indíts ikerkereket</span></div>
  <div class="demo" data-demo="strogatz-i">
    <div class="dcv"><canvas aria-label="Balra forgó vízikerék vödrökkel, jobbra a mozgás pályája, alul a forgás sebessége az időben, kérésre egy második kerékkel"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész esetek">
        <button class="chip" type="button" data-preset="0.7">Kevés víz</button>
        <button class="chip" type="button" data-preset="10">Egyenletes</button>
        <button class="chip on" type="button" data-preset="28">Kaotikus</button>
        <button class="chip" type="button" data-iker aria-pressed="false">Ikerkerék</button>
      </div>
      <div class="rowc"><label for="sr-r">vízhozam, r</label><input id="sr-r" type="range" data-k="r" min="0" max="45" step="0.1" value="28"><span class="val" data-v="r">28,0</span></div>
      <div class="rowc"><label for="sr-e">eltérés</label><input id="sr-e" type="range" data-k="e" min="1" max="8" step="1" value="3"><span class="val" data-v="e">0,001</span></div>
      <div class="readout"><span>irány: <b data-i>—</b></span><span>irányváltás: <b data-n>—</b></span><span data-tt>együtt: <b data-t>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">σ = 10, b = 1. A határok: 1-nél elindul, 17,5-nél az egyenletes forgás is instabil lesz.</p>
  <span class="folio">160</span>
</section>
`,9);
}
