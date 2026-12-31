'use strict';
/* V. kötet, 7. fejezet: Határciklusok. Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const hegy=(px,py,a,b,m=4)=>{const n=Math.hypot(a,b)||1,u=a/n,v=-b/n;return`<path d="M${(px-u*m-v*m*.8).toFixed(1)} ${(py-v*m+u*m*.8).toFixed(1)}L${(px+u*m).toFixed(1)} ${(py+v*m).toFixed(1)}L${(px-u*m+v*m*.8).toFixed(1)} ${(py-v*m-u*m*.8).toFixed(1)}Z" fill="#3a2c1c"/>`};
const lap=(x,y,w,h,xa,xb,ya,yb)=>{const X=a=>x+(a-xa)/(xb-xa)*w,Y=b=>y+h-(b-ya)/(yb-ya)*h,be=q=>q[0]>=xa&&q[0]<=xb&&q[1]>=ya&&q[1]<=yb;
 const rajz=(p,s,v=1.6,e='')=>{let d='',t=[];const zar=()=>{if(t.length>1)d+=ut(t,q=>X(q[0]),q=>Y(q[1]));t=[]};for(const q of p)be(q)?t.push(q):zar();zar();return d?vonal(d,s,v,e):''};
 const h1=(p,i)=>hegy(X(p[i][0]),Y(p[i][1]),(p[i+1][0]-p[i][0])*w/(xb-xa),(p[i+1][1]-p[i][1])*h/(yb-ya));
 return{X,Y,rajz,h1,fix:(a,b,t,r)=>fix(X(a),Y(b),t,r),tg:`<path class="fax" d="M${x+3} ${Y(0)}H${x+w-3}M${X(0)} ${y+3}V${y+h-3}" style="opacity:.4"/>`}};
/* szalagra tett test: tapadás és csúszás külön kezelve; vissza: [x, v, tapad] */
const fi=w=>.6+.4*Math.exp(-Math.abs(w)/.5);
const szalag=(S,x,v,T,z=.05,h=.005,k=4)=>{const o=[[x,v,0]];let t=Math.abs(v-S)<1e-9;for(let i=1;i*h<=T;i++){if(t){x+=S*h;v=S;if(Math.abs(x+2*z*S)>1){t=false;v=S-1e-7}}else{const s=Math.sign(S-v)||1,[p]=megold(q=>[q[1],-q[0]-2*z*q[1]+s*fi(S-q[1])],[x,v],h,1).slice(-1);if((S-p[1])*s<=0&&Math.abs(p[0]+2*z*S)<=1){t=true;x=p[0];v=S}else[x,v]=p}if(i%k===0)o.push([x,v,t?1:0])}return o};
const vdp=m=>s=>[s[1],-s[0]-m*(s[0]**2-1)*s[1]];
const rugo=(x0,x1,y,n=9)=>{let d=`M${x0} ${y}`;for(let i=0;i<=n;i++)d+=`L${(x0+(x1-x0)*(i+.5)/(n+1)).toFixed(1)} ${y+(i%2?6:-6)}`;return`<path d="${d}L${x1} ${y}" style="fill:none;stroke:#3a2c1c;stroke-width:1.5"/>`};

/* 141. lap */
const nyito=(()=>{const p=szalag(.15,.7,0,60,.05,.005,8),X=t=>262+t*3.25,Y=x=>132-(x-.35)*125,q=p.map((s,i)=>[i*.04,s[0]]);
 return svg('Balra szalagra tett, rugóval tartott test, jobbra a helyzete az időben: lassú emelkedés, gyors visszaesés',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A SZERKEZET')}${cim(259,'A TEST HELYZETE')}<path d="M34 60V112" style="stroke:#3a2c1c;stroke-width:3"/>${rugo(34,112,88)}<rect class="fimg" x="112" y="72" width="42" height="32" rx="3"/><path d="M44 106H212A9 9 0 0 1 212 124H52A9 9 0 0 1 52 106" style="fill:none;stroke:#856022;stroke-width:3"/><circle cx="53" cy="115" r="5" fill="#3a2c1c"/><circle cx="211" cy="115" r="5" fill="#3a2c1c"/><path class="fa1" d="M168 96H204"/>${fl(174,88,'szalag')}${ft(72,72,'rugó','middle')}
 ${teng(256,462,136,140,32,262)}${vonal(ut(q,s=>X(s[0]),s=>Y(s[1])),V,1.9)}${ft(462,130,'idő','end')}`)})();

/* 142. lap: centrum és határciklus */
const ket=(()=>{const L=lap(14,26,219,116,-3.6,3.6,-3,3),M=lap(247,26,219,116,-3.6,3.6,-3,3),f=vdp(.35),c=megold(f,[2,0],.01,6000,8).slice(-82),k=r=>sor(0,2*PI,70,a=>[r*Math.cos(a),-r*Math.sin(a)]),b=megold(f,[.3,0],.01,2600,8),d=megold(f,[3.3,1.2],.01,1500,8);
 return svg('Balra egymásba rajzolt zárt görbék, jobbra egyetlen vörös zárt görbe, amelyre kívülről és belülről is rásimulnak a pályák',`${doboz(14,219)}${doboz(247,219)}${cim(26,'CENTRUM')}${cim(259,'HATÁRCIKLUS')}${L.tg}${[.9,1.7,2.5].map(r=>L.rajz(k(r),A,1.5)+L.h1(k(r),17)).join('')}${L.fix(0,0,'be')}${M.tg}${M.rajz(b,A,1.3)}${M.rajz(d,K,1.3)}${M.rajz(c,V,2.8)}${M.h1(b,40)}${M.h1(d,6)}${M.fix(0,0,'ki')}`)})();

/* 143. lap: súrlódás */
const surl=(()=>{const X=w=>62+w*128,Y=f=>132-f*100;return svg('A súrlódási erő a relatív sebesség függvényében: nullánál a legnagyobb, onnan csökken',`${doboz(14,452,8,134)}${teng(56,458,132,138,14,62)}${vonal(ut(sor(0,2.9,90,w=>[w,fi(w)]),q=>X(q[0]),q=>Y(q[1])),V,2.4)}<path d="M62 ${Y(1)}V132" style="stroke:#8c1d1d;stroke-width:2.4"/><path class="fak" d="M62 ${Y(.6)}H452"/>${ft(70,28,'tapadás: legfeljebb 1')}${ft(450,Y(.6)+13,'csúszás, nagy sebességnél: 0,6','end')}${ft(458,126,'csúszási sebesség','end')}<path d="M${X(.15)} ${Y(fi(.15))+0}L${X(.75)} ${Y(fi(.15)-.6*.4/.5*Math.exp(-.3))}" style="stroke:#3a2c1c;stroke-width:1.4;stroke-dasharray:4 3"/>${fl(X(.42),Y(.88),'lejt: gyorsabban csúszva kevesebb')}`)})();

/* 144. lap: a ciklus a síkon */
const sikon=(()=>{const S=.4,L=lap(14,8,452,134,-.35,1.75,-.85,.62),p=szalag(S,1-.04,S,60,.05,.005,4),c=p.slice(-360),b=szalag(S,fi(S)+.02,0,60,.05,.005,4),t=c.filter(q=>q[2]),x0=Math.min(...t.map(q=>q[0])),x1=Math.max(...t.map(q=>q[0]));
 return svg('A tapadva csúszás zárt pályája: felül vízszintes szakasz a szalag sebességénél, alatta nagy ív',`${doboz(14,452,8,134)}<path class="fax" d="M17 ${L.Y(0)}H463" style="opacity:.5"/><path class="fak" d="M20 ${L.Y(S)}H460"/>${L.rajz(b,A,1.2)}${L.rajz(c,V,2.6)}${hegy(L.X((x0+x1)/2),L.Y(S),1,0,5)}${L.fix(fi(S),0,'ki')}${ft(L.X((x0+x1)/2),L.Y(S)-6,'tapad','middle')}${fl(L.X(1.02),L.Y(-.66),'csúszik')}${ft(458,L.Y(S)-6,'a szalag sebessége','end')}${ft(458,L.Y(0)+12,'helyzet','end')}`)})();

/* 145. lap: hiszterézis */
const hiszt=(()=>{const X=v=>58+v*196,Y=a=>130-a*66,Vk=.5*Math.log(8),st=[[.02,.07],[.05,.133],[.1,.229],[.2,.376],[.4,.596],[.6,.78],[.8,.95],[1,1.114],[1.2,1.276],[1.4,1.437],[1.5,1.517],[1.645,1.635]];
 const G=(a,v)=>{let s=0;for(let i=0;i<400;i++){const q=Math.sin(2*PI*i/400);s+=fi(v-a*q)*q}return s/400-.05*a},inst=[[Vk,0]];for(let v=1.05;v<1.64;v+=.03){let a=.01,b=v-1e-6;for(let i=0;i<30;i++){const m=(a+b)/2;G(m,v)<0?a=m:b=m}inst.push([v,(a+b)/2])}inst.push([1.645,1.635]);
 return svg('A kilengés a szalag sebességének függvényében: a rángatás ága túlnyúlik a határsebességen, és hirtelen szakad meg',`${doboz(14,452,8,134)}${teng(52,460,130,138,14,58)}<path d="M${X(Vk)} 130V16H${X(1.645)}V130Z" class="fimg" style="opacity:.25;stroke:none"/>${vonal(ut(st,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(ut(inst,q=>X(q[0]),q=>Y(q[1])),V,1.4,'stroke-dasharray:5 3')}${vonal(`M${X(0)} 130H${X(Vk)}`,V,1.4,'stroke-dasharray:5 3')}${vonal(`M${X(Vk)} 130H456`,V,2.4)}<path class="fak" d="M${X(1.645)} ${Y(1.55)}V122"/><path class="fak" d="M${X(Vk)} 122V${Y(1.06)}"/>${ft(X(.42),Y(.85),'rángat','end')}${ft(456,122,'csúszik','end')}${ft(X(Vk)-4,122,'1,04','end')}${ft(X(1.645)+5,60,'1,65')}${ft(64,22,'kilengés')}${ft(330,141,'a szalag sebessége','end')}`)})();

/* 146. lap: zsugorodó folt */
const folt=(()=>{const b=.35,L=lap(14,8,452,134,-4.4,4.4,-1.35,1.35),f=s=>[s[1],-s[0]-b*s[1]],n=[0,1.1,2.4,4.4];const kezd=sor(0,2*PI,40,a=>[.98+.3*Math.cos(a),.3*Math.sin(a)]);
 return svg('Négy pillanatfelvétel egy fázissíkbeli foltról: forog, és egyre kisebb lesz',`${doboz(14,452,8,134)}${n.map((t,i)=>{const M=lap(18+112*i,20,108,108,-1.4,1.4,-1.4,1.4),p=kezd.map(q=>t?megold(f,q,t/60,60,60).at(-1):q);return M.tg+`<path d="${ut(p,q=>M.X(q[0]),q=>M.Y(q[1]))}Z" class="fimg"/>`+ft(72+112*i,136,`terület: ${(Math.exp(-b*t)*100).toFixed(0)}%`,'middle')}).join('')}`)})();

/* 147. lap: gyűrű */
const gyuru=(()=>{const L=lap(128,8,224,134,-2.2,2.2,-1.32,1.32),f=s=>{const r2=s[0]**2+s[1]**2,g=1-r2-.8*s[0]*s[1]/r2;return[s[0]*g-s[1],s[1]*g+s[0]]},k=r=>sor(0,2*PI,60,a=>[r*Math.cos(a),r*Math.sin(a)]),nyi=(r,m)=>sor(0,2*PI,14,a=>a).slice(1).map(a=>{const q=[r*Math.cos(a),r*Math.sin(a)],g=f(q);return hegy(L.X(q[0]),L.Y(q[1]),g[0],g[1],3.6)}).join(''),c=megold(f,[1,0],.01,3000,8).slice(-80);
 return svg('Gyűrű alakú tartomány, a peremén minden nyíl befelé mutat, benne zárt pálya',`${doboz(14,452,8,134)}<path d="${ut(k(1.25),q=>L.X(q[0]),q=>L.Y(q[1]))}Z ${ut(k(.7).reverse(),q=>L.X(q[0]),q=>L.Y(q[1]))}Z" class="fimg" style="opacity:.35;stroke:none"/>${L.rajz(k(1.25),K,1.3)}${L.rajz(k(.7),K,1.3)}${nyi(1.25)}${nyi(.7)}${L.rajz(c,V,2.6)}${L.fix(0,0,'ki')}${ft(26,40,'kívülről befelé')}${ft(454,40,'belülről kifelé','end')}${ft(454,112,'a ciklus csak','end')}${ft(454,124,'a gyűrűben lehet','end')}`)})();

/* 148. lap: van der Pol három hajtással */
const harom=svg('A van der Pol-egyenlet határciklusa gyenge, közepes és erős hajtással',[[.1,'μ = 0,1',2.7],[1,'μ = 1',3.4],[5,'μ = 5',9]].map(([m,c,h],i)=>{const x=14+155*i,L=lap(x,26,142,116,-2.7,2.7,-h,h),n=m>2?4e4:12000,p=megold(vdp(m),[2,0],m>2?.0015:.01,n,m>2?10:6).slice(m>2?-790:-116);return doboz(x,142)+cim(x+8,c)+L.tg+L.rajz(p,V,2.2)+L.h1(p,20)+L.fix(0,0,'ki',3.6)}).join(''));

/* 149. lap: relaxáció */
const relax=(()=>{const m=10,L=lap(14,26,219,116,-2.6,2.6,-1.15,1.15),f=s=>[m*(s[1]-s[0]**3/3+s[0]),-s[0]/m],p=megold(f,[2,.6667],.002,2e4,12),c=p.slice(-800),t=megold(f,[2,.6667],.002,24000,20).map((s,i)=>[i*.04,s[0]]);
 return svg('Balra a ciklus két lassú szakasza a vörös görbe mentén és két ugrás, jobbra ugyanez időben',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KÉT LASSÚ, KÉT GYORS')}${cim(259,'AZ IDŐBEN, μ = 10')}${L.tg}${L.rajz(sor(-2.5,2.5,120,x=>[x,x**3/3-x]),V,1.4,'stroke-dasharray:5 3')}${L.rajz(c,A,2.4)}${hegy(L.X(0),L.Y(.667)-1,1,0,5)}${hegy(L.X(0),L.Y(-.667)+1,-1,0,5)}${hegy(L.X(1.62),L.Y(-.2),-.7,-1,4.5)}${hegy(L.X(-1.62),L.Y(.2),.7,1,4.5)}
 <path class="fax" d="M250 84H463" style="opacity:.5"/>${vonal(ut(t,q=>254+q[0]*4.3,q=>84-q[1]*24),A,2)}${ft(460,138,'idő','end')}`)})();

/* 150. lap: energiamérleg */
const merleg=(()=>{const X=a=>56+a*140,Y=w=>84-w*20,w=a=>PI*a*a*(1-a*a/4);
 return svg('Egy kör alatt nyert energia a lengés nagyságának függvényében: kettőnél metszi a nullát',`${doboz(14,452,8,134)}${teng(50,456,84,138,14,56)}${vonal(ut(sor(0,2.42,90,a=>[a,w(a)]).filter(q=>Y(q[1])<139),q=>X(q[0]),q=>Y(q[1])),V,2.3)}${fix(X(2),84,'be')}${fix(X(0),84,'ki')}${hegy(X(.9),84,1,0,5)}${hegy(X(1.5),84,1,0,5)}${hegy(X(2.45),84,-1,0,5)}${ft(64,24,'egy kör alatt nyert energia')}${ft(X(1.4),50,'nyer','middle')}${ft(X(2.4),112,'veszít')}${ft(X(2)-8,98,'2','end')}${ft(456,78,'lengés nagysága','end')}`)})();

/* 151. lap: beállás */
const beall=(()=>{const X=n=>50+n*20,Y=x=>76-x*25,ut2=a0=>megold(vdp(.1),[a0,0],.02,6283,5).map((s,i)=>[i*.1/2/PI,s[0]]),bur=a0=>[1,-1].map(j=>vonal(ut(sor(0,20,120,n=>[n,j*2/Math.sqrt(1+(4/a0/a0-1)*Math.exp(-.2*PI*n))]),q=>X(q[0]),q=>Y(q[1])),V,1.6)).join('');
 return svg('Kis zavarból induló rezgés: tíz lengés alatt felnő, aztán állandó nagyságú',`${doboz(14,452,8,134)}${teng(44,460,76,138,14,50)}${vonal(ut(ut2(.1),q=>X(q[0]),q=>Y(q[1])),A,1.1)}${bur(.1)}${[5,10,15,20].map(n=>ft(X(n)-(n===20?6:0),137,n,'middle')).join('')}${ft(456,122,'lengés','end')}${fl(66,34,'x')}`)})();

/* 152. lap: híd metszete */
const hid=(()=>{const m=(x,a,s)=>`<g transform="translate(${x} 78) rotate(${a})" style="opacity:${s}"><path d="M-46 -12V12M46 -12V12M-46 0H46" style="stroke:#856022;stroke-width:4;fill:none"/></g>`,X=v=>262+v*13,Y=d=>92-d*9;
 return svg('Balra elcsavarodó hídmetszet szélben, jobbra az eredő csillapítás a szélsebesség függvényében: egy ponton negatívvá válik',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A PÁLYA METSZETE')}${cim(259,'EREDŐ CSILLAPÍTÁS')}${m(136,-15,.3)}${m(136,15,.95)}<path class="fa1" d="M24 58H62"/><path class="fa1" d="M24 78H62"/><path class="fa1" d="M24 98H62"/>${ft(24,46,'szél')}<path class="fak" d="M190 62A58 58 0 0 1 190 98"/>
 ${teng(256,462,92,138,32,262)}${vonal(`M262 ${Y(4)}L${X(14)} ${Y(-3.6)}`,V,2.3)}${ft(300,46,'elnyel')}${ft(414,136,'táplál','end')}${ft(462,86,'szélsebesség','end')}<circle cx="${X(7.37)}" cy="92" r="4" class="fdot"/>`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="7. fejezet · Határciklusok">
  <p class="kicker">7. fejezet, határciklusok</p>
  <h2>Miért nyikorog az ajtó?</h2>
  <p class="dropcap">Senki nem rángatja. Egyenletesen húzod, mégis rezeg, és mindig ugyanazon a hangon. A pánt megtapad, a tolásod felfeszíti, elenged, megint megtapad. Másodpercenként több százszor.</p>
  <figure class="fig">${nyito}<figcaption>Ugyanaz a jelenség tisztán. A szalag viszi magával a testet, amíg a rugó le nem tépi róla.</figcaption></figure>
  <p>Így szól a hegedűhúr a vonó alatt, így csikorog a fék, és így rángat a rosszul kent szán a szerszámgépben. Az energiát egyenletesen kapja, és ritmusban adja le.</p>
  <p>Az eddigi rezgéseink vagy elhaltak, vagy annyira lengtek, amennyire meglöktük őket. Ez más. A kilengés nagysága a szerkezeté, és nem a lökésé. A fejezet erről szól: mi tartja fenn, és mi szab neki határt.</p>
  <span class="folio">127</span>
</section>

<section class="pg chap" data-name="7.1 · Kétféle zárt pálya">
  <p class="kicker">7.0 és 7.1, a határciklus</p>
  <h2>Kétféle zárt pálya</h2>
  <p class="dropcap">Zárt pályát már láttunk, a csillapítatlan rugóét. Abból végtelen sok volt, egyik a másikban. A <i>határciklus</i> magányos: a közvetlen közelében nincs másik zárt pálya.</p>
  <figure class="fig">${ket}<figcaption>Jobbra két indítás, egy belülről, egy kívülről. Mindkettő a vörös görbén köt ki.</figcaption></figure>
  <p>Ha a szomszédos pályák rásimulnak, a ciklus stabil. Ha eltávolodnak tőle, instabil. Stabil határciklus csak nemlineáris rendszerben van. Lineárisnál, ha $\mathbf x(t)$ megoldás, a kétszerese is az, tehát a zárt pálya sosem lehet magányos.</p>
  <p>Az ingaóra jó példa rá. A súrlódás minden lengésnél elvesz egy keveset, a járat minden lengésnél pótolja. Ha túl nagyot lökesz rajta, többet veszít, mint amennyit kap. Ha túl kicsit, kevesebbet. Néhány perc múlva megint ugyanúgy jár. Egy csillapítatlan inga erre nem volna képes, minden koccanást megőrizne.</p>
  <p class="takeaway"><b>Mit jelent ez mérésnél?</b>Ha egy rezgés zavarás után mindig ugyanakkorára áll vissza, két lehetőség van. Vagy kívülről ütemezi valami, vagy önmagát gerjeszti. Ha külső ütemet nem találsz, a másodikat keresd.</p>
  <span class="folio">128</span>
</section>

<section class="pg chap" data-name="7.1 · A súrlódás mint motor">
  <p class="kicker">7.1, a tapadva csúszás</p>
  <h2>A súrlódás mint motor</h2>
  <p class="dropcap">A súrlódás fékez, ezt tanultuk. Mozgó szalagon viszont a testet előre is viheti. Ami igazán számít, az a görbe lejtése.</p>
  <figure class="fig">${surl}<figcaption>A súrlódási erő a tapadási határhoz mérve. Számpélda, nem mért anyagjellemző.</figcaption></figure>
  <p>Ha a test a szalaggal egy irányba lendül, a relatív sebesség csökken, és a súrlódás erősebben húzza. Ha visszafelé, akkor gyengébben. Vagyis mindig úgy változik, hogy a mozgást segítse. Ez negatív csillapítás, ugyanaz, mint a 90. lapon.</p>
  <p>Legyen $S$ a szalag sebessége, $\varphi$ a fenti görbe. Az időt a rugó és a tömeg sajátidejéhez, a hosszt a tapadási határon mért megnyúláshoz mérjük:</p>
  <div class="formula">$$\ddot x+2\zeta\dot x+x=\varphi(S-\dot x),\qquad \varphi(w)=0{,}6+0{,}4\,e^{-w/0{,}5}$$</div>
  <p>Ez csúszás közben igaz, amíg $\dot x\lt S.$ Tapadáskor az egyenlet mást mond: $\dot x=S,$ és ez addig tart, amíg a rugó és a csillapító ereje együtt el nem éri az 1-et.</p>
  <p class="takeaway"><b>Programozásnál figyelj</b>A tapadást külön állapotként kell kezelni. Ha csak előjelet váltó erőt írsz be, a program a nulla körül remegni kezd, és olyan rezgést mutat, amilyen nincs.</p>
  <span class="folio">129</span>
</section>

<section class="pg chap" data-name="7.1 · Felhúz, elenged">
  <p class="kicker">7.1, a ciklus a fázissíkon</p>
  <h2>Felhúz, elenged</h2>
  <p class="dropcap">A fázissíkon a ciklus lapos tetejű. A teteje a tapadás, ott a test a szalag sebességével halad. Aztán leszakad, és egy nagy ívben visszacsapódik.</p>
  <figure class="fig">${sikon}<figcaption>S = 0,4, ζ = 0,05. A világos pálya az egyensúly mellől indul, és kifelé csavarodik.</figcaption></figure>
  <p>Egyensúly is van, $x^*=\varphi(S).$ A test ott állna, alatta csúszna a szalag. Csakhogy instabil, tehát a legkisebb zavar kiviszi belőle.</p>
  <table class="mtab">
    <tr><th>A szalag sebessége</th><th>0,1</th><th>0,2</th><th>0,4</th><th>0,8</th></tr>
    <tr><td>Kilengés</td><td class="n">0,23</td><td class="n">0,38</td><td class="n">0,60</td><td class="n">0,95</td></tr>
    <tr><td>Egy kör ideje</td><td class="n">8,4</td><td class="n">7,6</td><td class="n">6,9</td><td class="n">6,4</td></tr>
    <tr><td>Ebből tapad</td><td class="n">43%</td><td class="n">36%</td><td class="n">27%</td><td class="n">15%</td></tr>
  </table>
  <p>Lassú szalagnál a kör közel fele várakozás, közben a rugó lassan feszül. Gyorsnál alig tapad, és a körülfordulás ideje közelít a szabad lengéshez, ami itt $2\pi=6{,}28.$ Ezért egyre tisztább és egyre erősebb a hang, ha gyorsabban húzod. Egy darabig.</p>
  <span class="folio">130</span>
</section>

<section class="pg chap" data-name="7.1 · Mikor hallgat el?">
  <p class="kicker">mérnöki kitérő, a rángató szán</p>
  <h2>Mikor hallgat el?</h2>
  <p class="dropcap">Az egyensúly akkor stabil, ha a valódi csillapítás nagyobb, mint amennyit a súrlódás lejtése elvesz belőle.</p>
  <div class="formula">$$2\zeta>|\varphi'(S)|\quad\Longrightarrow\quad S_h=0{,}5\,\ln\frac{0{,}8}{2\zeta}$$</div>
  <figure class="fig">${hiszt}<figcaption>ζ = 0,05. Folytonos: stabil. Szaggatott: instabil. A satírozott sávban mindkét állapot lehetséges.</figcaption></figure>
  <p>Ha $\zeta=0{,}05,$ a határ 1,04. A rángatás viszont 1,65-ig fennmarad, ha már elindult. A sávban a kis zavar elhal, a nagy ciklussá nő. Ezért lehet, hogy ugyanaz a gép ugyanazzal a beállítással egyik nap csendes, másnap nem.</p>
  <p><b>Számokkal.</b> Egy 200 kg-os szán, 2 MN/m merevségű előtolás, 2000 N leszorítás, 0,2 tapadási tényező. A sajátfrekvencia 16 Hz, a sebesség egysége 20 mm/s. Lassítva 21 mm/s-nál kezd rángatni, gyorsítva csak 33 mm/s-nál hagyja abba.</p>
  <p class="takeaway"><b>Mit lehet tenni?</b>Több csillapítás: $\zeta=0{,}1$ mellett a határ 0,69-re csökken, 0,4 fölött nincs is. Vagy laposabb súrlódási görbe, erre való a kenés. A nagyobb leszorítás ront rajta.</p>
  <span class="folio">131</span>
</section>

<section class="pg chap" data-name="7.2 · Ahol biztosan nincs">
  <p class="kicker">7.2, zárt pályák kizárása</p>
  <h2>Ahol biztosan nincs</h2>
  <p class="dropcap">Néha azt kell bizonyítani, hogy egy szerkezet magától nem kezdhet rezegni. Van rá egy egyszerű eljárás. Nem egy pontot figyelünk, hanem egy egész foltot a fázissíkon.</p>
  <figure class="fig">${folt}<figcaption>Csillapított rugó, b = 0,35. A folt minden pontja egy lehetséges indítás.</figcaption></figure>
  <p>A folt területe olyan ütemben változik, amilyen az áramlás <i>divergenciája</i>, vagyis a két parciális derivált összege. A csillapított ívnél:</p>
  <div class="formula">$$\frac{\partial}{\partial x}(v)+\frac{\partial}{\partial v}\bigl(x-x^3-p-b\,v\bigr)=-b$$</div>
  <p>Negatív, mindenhol. Ha volna zárt pálya, a belsejéből semmi nem léphetne ki és semmi nem jöhetne be, tehát a területe állandó maradna. Közben zsugorodnia kellene. Ez ellentmondás, zárt pálya nincs. Ez a <i>Bendixson-feltétel</i>.</p>
  <p>A 6. fejezet csillapított íve tehát akárhogyan is lökdösöd, a végén megáll. A szalagos testnél a divergencia $-2\zeta-\varphi'(S-\dot x),$ és ez lehet pozitív is. Ott a tétel nem mond semmit, mint láttuk, joggal.</p>
  <span class="folio">132</span>
</section>

<section class="pg chap" data-name="7.3 · Ahol biztosan van">
  <p class="kicker">7.3, Poincaré–Bendixson-tétel</p>
  <h2>Ahol biztosan van</h2>
  <p class="dropcap">A fordítottja nehezebb: megmutatni, hogy van ciklus, úgy, hogy az egyenletet nem oldottuk meg. Ehhez csapdát kell építeni.</p>
  <figure class="fig">${gyuru}<figcaption>A peremeken minden nyíl a gyűrűbe mutat. A vörös görbét számítógép rajzolta, a létezéséhez nem kellett.</figcaption></figure>
  <p>Keress egy gyűrűt, amelynek mindkét peremén befelé visznek a nyilak, és nincs benne fixpont. Ami egyszer belépett, nem jön ki, és megállni sem tud. A 113. lapról tudjuk, mi marad neki: zárt pályához simul. A gyűrűben tehát van legalább egy.</p>
  <p><b>Példa.</b> Polárkoordinátákban:</p>
  <div class="formula">$$\dot r=r\,(1-r^2-0{,}4\sin2\theta),\qquad \dot\theta=1$$</div>
  <p>A szinusz −1 és 1 között mozog. Ha $r^2\lt0{,}6,$ a sugár biztosan nő, ha $r^2>1{,}4,$ biztosan csökken. A ciklus tehát 0,77 és 1,18 közötti sugaraknál jár. Két egyenlőtlenségbe került.</p>
  <p class="takeaway"><b>A feltétel, amit sokan elfelejtenek</b>Mindez a síkra igaz. Három változónál a pálya kikerülheti önmagát, és a csapdában káosz is lakhat.</p>
  <span class="folio">133</span>
</section>

<section class="pg chap" data-name="7.4 · A rádiócső egyenlete">
  <p class="kicker">7.4, Liénard-rendszerek</p>
  <h2>A rádiócső egyenlete</h2>
  <p class="dropcap">Az 1920-as években Balthasar van der Pol elektroncsöves áramköröket vizsgált. Talált egy egyenletet, amelyből a gyenge zümmögés és a szaggatott kattogás is kijön, egyetlen szám állításával.</p>
  <div class="formula">$$\ddot x+\mu\,(x^2-1)\,\dot x+x=0$$</div>
  <p>A csillapítás a kitéréstől függ. Ha $|x|\lt1,$ negatív, tehát táplál. Ha $|x|>1,$ pozitív, tehát fékez. Kicsiben növekszik, nagyban csökken, valahol a kettő között megállapodik.</p>
  <figure class="fig">${harom}<figcaption>Vízszintesen a kitérés, függőlegesen a sebesség, képenként más léptékben. A kitérés közben alig változik.</figcaption></figure>
  <table class="mtab">
    <tr><th>μ</th><th>0,1</th><th>1</th><th>5</th><th>10</th></tr>
    <tr><td>Legnagyobb kitérés</td><td class="n">2,00</td><td class="n">2,01</td><td class="n">2,02</td><td class="n">2,01</td></tr>
    <tr><td>Egy kör ideje</td><td class="n">6,29</td><td class="n">6,66</td><td class="n">11,6</td><td class="n">19,1</td></tr>
  </table>
  <p>Liénard tétele általánosabban is kimondja. Páratlan visszatérítő erő, középen negatív, kijjebb tartósan pozitív csillapítás, és pontosan egy határciklus van, az is stabil. Két lap múlva kiszámoljuk, miért éppen 2 a nagysága.</p>
  <span class="folio">134</span>
</section>

<section class="pg chap" data-name="7.5 · Lassan telik, gyorsan ürül">
  <p class="kicker">7.5, relaxációs rezgés</p>
  <h2>Lassan telik, gyorsan ürül</h2>
  <p class="dropcap">Az önműködő öblítőtartály percekig telik. Aztán beindul a szivornya, és pillanatok alatt leüríti. A két ütemnek semmi köze egymáshoz. Ilyen a rezgés erős hajtásnál.</p>
  <figure class="fig">${relax}<figcaption>Balra a függőleges tengelyen segédváltozó. A pálya a szaggatott görbén kúszik, a végén átugrik a másik ágra.</figcaption></figure>
  <p>Az ügyes lépés a változó megválasztása. A sebesség helyett legyen $w=\dot x/\mu+x^3/3-x.$ Ekkor</p>
  <div class="formula">$$\dot x=\mu\,\bigl(w-\tfrac{x^3}3+x\bigr),\qquad \dot w=-\frac x\mu$$</div>
  <p>Ha $\mu$ nagy, az $x$ gyors, a $w$ lassú. A pont a köbös görbére zuhan, és ott kúszik, amíg a görbe vissza nem fordul. Ott elfogy alóla az út. Ez a 66. lap ugrása, csak most senki nem állítja a terhet, a rendszer saját maga teszi.</p>
  <p>A kör ideje szinte teljesen a két kúszás:</p>
  <div class="formula">$$T\approx(3-2\ln2)\,\mu=1{,}61\,\mu$$</div>
  <p>Ha $\mu=50,$ ez 80,7, a pontos érték 82,5. Ha $\mu=10,$ akkor 16,1 a 19,1 helyett, itt még 15 százalék a hiba. Nagy $\mu$ kell hozzá.</p>
  <span class="folio">135</span>
</section>

<section class="pg chap" data-name="7.6 · Az energiamérleg">
  <p class="kicker">7.6, gyengén nemlineáris rezgés</p>
  <h2>Az energiamérleg</h2>
  <p class="dropcap">Gyenge hajtásnál a mozgás majdnem tiszta szinusz. Csak a nagyságát nem tudjuk. Ehhez elég megnézni, mennyi energiát nyer vagy veszít egy kör alatt.</p>
  <p>Legyen $x=a\cos t.$ A hajtás munkája egy kör alatt:</p>
  <div class="formula">$$W=\mu\int_0^{2\pi}(1-x^2)\,\dot x^2\,dt=\mu\pi a^2\Bigl(1-\frac{a^2}4\Bigr)$$</div>
  <figure class="fig">${merleg}<figcaption>Ugyanolyan ábra, mint a 2. fejezetben: ahol a görbe csökkenve metszi a tengelyt, ott stabil.</figcaption></figure>
  <p>Állandósult rezgésnél $W=0,$ ebből $a=2.$ Kisebb lengésnél nyer, nagyobbnál veszít, tehát stabil is. Két sor, és mindkét kérdésre válaszolt.</p>
  <p>A kör ideje első rendben nem változik, másodrendben $T\approx2\pi(1+\mu^2/16).$ Ha $\mu=1,$ ez 6,68, a pontos 6,66. Meglepően sokáig jó.</p>
  <p class="takeaway"><b>Máshol is használható</b>Ha ismered a csillapítás alakját, integráld egy körre, és keresd a nulláját. Így becsülhető előre egy öngerjesztett rezgés nagysága. A feltétel, hogy egy kör alatt kevés energia cseréljen gazdát.</p>
  <span class="folio">136</span>
</section>

<section class="pg chap" data-name="7.6 · Mennyi idő, amíg beáll?">
  <p class="kicker">7.6, két időskála</p>
  <h2>Mennyi idő, amíg beáll?</h2>
  <p class="dropcap">Két óra jár egyszerre. A gyors a lengéseket számolja, a lassú azt, hogyan változik a nagyságuk. Az előző lap mérlegéből a lassúra külön egyenlet adódik:</p>
  <div class="formula">$$\dot a=\frac{\mu a}2\Bigl(1-\frac{a^2}4\Bigr)\quad\Longrightarrow\quad a(t)=\frac2{\sqrt{1+\bigl(\tfrac4{a_0^2}-1\bigr)e^{-\mu t}}}$$</div>
  <figure class="fig">${beall}<figcaption>μ = 0,1, 0,1 nagyságú zavarból indulva. Világos: pontos számítás. Vörös: a képlet.</figcaption></figure>
  <table class="mtab">
    <tr><th>Lengések száma</th><th>5</th><th>8</th><th>10</th><th>15</th></tr>
    <tr><td>Pontos</td><td class="n">0,47</td><td class="n">1,05</td><td class="n">1,51</td><td class="n">1,97</td></tr>
    <tr><td>Képlet</td><td class="n">0,47</td><td class="n">1,05</td><td class="n">1,51</td><td class="n">1,97</td></tr>
  </table>
  <p>Egy kétváltozós rezgésből egyváltozós feladat lett, S alakú felfutással, mint a pontyoknál a 32. lapon.</p>
  <p>Az eleje a veszélyes. Az első öt lengés alatt a kilengés még a végső negyedét sem éri el, és könnyű legyinteni rá. További öt múlva már a háromnegyedénél jár. Az öngerjesztett rezgés sokáig ártalmatlannak látszik, aztán hirtelen nem.</p>
  <span class="folio">137</span>
</section>

<section class="pg chap" data-name="Tacoma: nem rezonancia volt">
  <p class="kicker">mérnöki kitérő, a Tacoma-híd</p>
  <h2>Nem rezonancia volt</h2>
  <p class="dropcap">A Tacoma-szoros négy hónapos függőhídja 1940. november 7-én, 68 km/h-s szélben leszakadt. Film is készült róla. Sok tankönyv azóta is a rezonancia példájaként mutatja.</p>
  <p>Rezonanciához olyan erő kell, amely a híd ütemében lüktet. A jelölt a pályáról leváló örvénysor volt, de annak a számított üteme másodpercenként 1, a csavaró lengésé pedig 0,2 körül volt. Ötszörös a különbség.</p>
  <figure class="fig">${hid}<figcaption>Elvi ábra. Jobbra egy határsebesség fölött a szél több energiát ad, mint amennyit a szerkezet elnyel.</figcaption></figure>
  <p>A szél egyenletesen fújt. A lüktetést maga a híd csinálta. Ahogy a pálya elcsavarodott, megváltozott az áramlás körülötte, és a légerő a csavarodás ütemében segítette a mozgást. Ez negatív csillapítás, szakszóval <i>flatter</i>. Ugyanaz, mint az ajtónál, csak súrlódás helyett széllel.</p>
  <p>A részletekről ma is vitáznak, például hogy pontosan mi indította el a csavaró lengést. Abban viszont, hogy a mozgás önmagát gerjesztette, a szakirodalom nagyrészt egyetért.</p>
  <p class="takeaway"><b>Miért számít a különbség?</b>Rezonancia ellen el lehet hangolni a szerkezetet. Öngerjesztés ellen ez magában kevés, ott csillapítás, csavarómerevség és jó keresztmetszet kell. Billah és Scanlan, <i>American Journal of Physics</i>, 1991.</p>
  <span class="folio">138</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (7. fejezet)">
  <p class="kicker">7. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Milyen sebesség alatt rángat a szán?</b> A 131. lap adataival a megnyúlás a tapadási határon $0{,}2\cdot2000/(2\cdot10^6)=0{,}2$ mm. A körfrekvencia $\sqrt{2\cdot10^6/200}=100$ 1/s, tehát a sebesség egysége 20 mm/s. A határ $0{,}5\ln(0{,}8/0{,}1)=1{,}04,$ azaz 20,8 mm/s. Kétszeres csillapítással $0{,}5\ln4=0{,}69,$ azaz 13,9 mm/s.</li>
    <li><b>Honnan jön az 1,61?</b> Kúszás közben $w=x^3/3-x,$ ezért $\dot w=(x^2-1)\,\dot x.$ Ez egyenlő $-x/\mu$-vel, tehát $dt=-\mu\,\dfrac{x^2-1}x\,dx.$ Az $x$ 2-ről 1-re csökken, ott fordul vissza a görbe. Az integrál $\mu\,(\tfrac32-\ln2).$ Két ilyen szakasz van, összesen $\mu\,(3-2\ln2)=1{,}614\,\mu.$</li>
    <li><b>Másfajta csillapítás.</b> Mekkora a kilengés, ha a fék a sebességtől függ: $\ddot x+\mu\,(|\dot x|-1)\,\dot x+x=0,$ kis $\mu$ mellett? Egy körre $\int\dot x^2dt=\pi a^2,$ és $\int|\dot x|^3dt=\tfrac83a^3.$ A mérleg $\pi a^2=\tfrac83a^3,$ ebből $a=\tfrac{3\pi}8=1{,}18.$ Kisebb lengésnél a hajtás győz, nagyobbnál a fék, tehát stabil.</li>
  </ol>
  <p class="takeaway"><b>Melyiket mikor?</b>Gyenge hajtásnál energiamérleg. Erősnél a lassú szakaszok ideje. A kettő között számítógép, de az eredményt a két szélső esethez érdemes mérni.</p>
  <span class="folio">139</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 7. fejezet">
  <p class="kicker">7. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Határciklus.</b> Magányos zárt pálya. A nagyságát a rendszer adja, nem az indítás.</li>
    <li><b>Hajtás.</b> Az energia egyenletesen érkezik, és a mozgás maga osztja be ütemekre. Negatív csillapítás kicsiben, pozitív nagyban.</li>
    <li><b>Kizárás.</b> Ha a divergencia mindenhol negatív, nincs zárt pálya.</li>
    <li><b>Bizonyítás.</b> Gyűrű, befelé mutató nyilakkal, fixpont nélkül. Csak síkban érvényes.</li>
    <li><b>Relaxáció.</b> Lassú felhúzás, gyors kisülés. Az időt a lassú szakasz adja.</li>
    <li><b>Rezonancia vagy öngerjesztés?</b> Az elsőt kívülről ütemezik, a másodikat a mozgás maga. Más ellenük a védekezés.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A 138. lap hídja és a 90. lap hídja is negatív csillapítástól lengett. Mi pótolta az energiát az egyiknél, és mi a másiknál?</li>
      <li>Van-e zárt pályája az $\ddot x+\dot x+x^3=0$ egyenletnek? Számold ki a divergenciát.</li>
      <li>A nyikorgó ajtót olajozás helyett gyorsabban is húzhatod. Mikor segít ez, és mikor nem? A 131. lap ábrája elég hozzá.</li>
    </ol>
  </div>
  <span class="folio">140</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (7. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a szalag és a test, jobbra a fázissík, alul a test helyzete az időben. A test vörös, amikor tapad, és sárga, amikor csúszik.</p>
  <ol class="steps">
    <li><b>Nyikorgás.</b> Lassú szalag. Hosszan tapad, aztán visszacsapódik. Alul fűrészfogak.</li>
    <li><b>Gyors szalag.</b> A tapadás rövidül, a rezgés egyre szebb szinusz, és egyre nagyobb.</li>
    <li><b>Két kimenet.</b> A sebesség 1,3, vagyis a 131. lap satírozott sávja. Nyomd meg felváltva a kis és a nagy lökést, és várj egy kicsit. Ugyanaz a gép, két különböző vége.</li>
    <li><b>Oda és vissza.</b> Nagy lökés után, 1,3-nál rángat. Gyorsíts 1,8-ra, várd meg, amíg elcsendesedik, és menj vissza 1,3-ra. A beállítás ugyanaz, a test mégis nyugodt.</li>
    <li><b>Olajozva.</b> A csúszó súrlódás alig kisebb a tapadónál. Nincs mi hajtsa, elcsendesedik.</li>
  </ol>
  <p>A fázissíkra kattintva a test onnan indul. A szaggatott vonal a szalag sebessége, ezen fut a tapadás.</p>
  <p class="takeaway"><b>Mérd meg</b>Húzd a csillapítást 0,05-ről 0,1-re, és nézd a határsebességet. Az első feladat két számát látod.</p>
  <span class="folio">141</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A nyikorgó szalag">
  <div class="demo-head"><h3>A nyikorgó szalag</h3><span>állítsd a sebességet, vagy lökd meg</span></div>
  <div class="demo" data-demo="strogatz-g">
    <div class="dcv"><canvas aria-label="Balra mozgó szalagon rugóval tartott test, jobbra a fázissík, alul a test helyzete az időben"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész esetek és lökések">
        <button class="chip on" type="button" data-preset="nyik">Nyikorgás</button>
        <button class="chip" type="button" data-preset="gyors">Gyors szalag</button>
        <button class="chip" type="button" data-preset="ket">Két kimenet</button>
        <button class="chip" type="button" data-preset="olaj">Olajozva</button>
        <button class="chip" type="button" data-lok="kis">Kis lökés</button>
        <button class="chip" type="button" data-lok="nagy">Nagy lökés</button>
      </div>
      <div class="rowc"><label for="so-s">szalag</label><input id="so-s" type="range" data-k="s" min="0.05" max="2" step="0.01" value="0.15"><span class="val" data-v="s">0,15</span></div>
      <div class="rowc"><label for="so-z">csillapítás</label><input id="so-z" type="range" data-k="z" min="0" max="0.5" step="0.01" value="0.05"><span class="val" data-v="z">0,05</span></div>
      <div class="rowc"><label for="so-k">csúszó súrlódás</label><input id="so-k" type="range" data-k="k" min="0.3" max="1" step="0.01" value="0.6"><span class="val" data-v="k">0,60</span></div>
      <div class="readout"><span><b data-a>—</b></span><span>kilengés: <b data-r>—</b></span><span>határsebesség: <b data-h>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">A csúszó súrlódás a tapadóhoz mérve, nagy sebességnél. A határsebesség alatt az egyenletes csúszás instabil.</p>
  <span class="folio">142</span>
</section>
`,7);
}
