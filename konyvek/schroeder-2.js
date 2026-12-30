'use strict';
/* I. kötet, 2. fejezet: A második főtétel (mély, tanító felépítés, 34 lap: 17–50. lap).
   Minden ábra a képletekből számolódik. */
const EINST=(()=>{
 const L=[0];
 const lnf=n=>{while(L.length<=n)L.push(L[L.length-1]+Math.log(L.length));return L[n]};
 const lnc=(n,k)=>k<0||k>n?-1e9:lnf(n)-lnf(k)-lnf(n-k);
 const lne=(N,q)=>lnc(q+N-1,q);
 return{lnf,lnc,lne};
})();
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA,{lnf,lnc,lne}=EINST,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const teng=(x0,x1,y,y0,y1)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x0} ${y0}V${y1}"/>`;

/* 35. lap: nyitó – két fémkocka + multiplicitási csúcs */
const nyito=(()=>{
 const lns=[...Array(101)].map((_,q)=>lne(240,q)+lne(160,100-q)),M=Math.max(...lns);
 const X=q=>226+q/100*224,Y=v=>128-v*84,P=lns.map((x,q)=>[q,Math.exp(x-M)]);
 return svg('Balra két fémkocka 80 és 20 fokon, majd közös 50 fokon, visszafelé áthúzott nyíllal; jobbra a mikroállapotok éles csúcsa az egyensúlynál',
  `${doboz(14,178)}${doboz(202,264)}${cim(26,'A KÉT FÉMKOCKA')}${cim(214,'MIKROÁLLAPOTOK SZÁMA')}`+
  `<rect x="30" y="38" width="38" height="32" rx="3" style="fill:#8c1d1d;fill-opacity:.22;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<rect x="68" y="38" width="38" height="32" rx="3" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.4"/>`+
  `${ft(49,58,'80°','middle')}${ft(87,58,'20°','middle')}`+
  `<path d="M114 54H132" style="stroke:#3a2c1c;stroke-width:1.6"/><path d="M127 50L133 54L127 58" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<rect x="138" y="38" width="44" height="32" rx="3" style="fill:#a87420;fill-opacity:.26;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `${ft(160,58,'50°','middle')}`+
  `<path d="M148 98H66" style="stroke:#8c1d1d;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M72 94L65 98L72 102" style="fill:none;stroke:#8c1d1d;stroke-width:1.5"/>`+
  `<path d="M100 90L114 106M114 90L100 106" style="stroke:#8c1d1d;stroke-width:2"/>`+
  `${ft(103,120,'energia maradna,','middle')}${ft(103,132,'mégsem történik','middle')}`+
  `${teng(226,456,128,132,36)}`+
  `<path d="${ut(P,q=>X(q[0]),q=>Y(q[1]))}L${X(100).toFixed(1)} 128H${X(0).toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".14"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.1)}`+
  `${fl(380,62,'egyensúly')}${ft(X(60),139,'60','middle')}${ft(X(100),139,'100','end')}${ft(X(0),139,'0')}${ft(222,43,'Ω','end')}`)})();

/* 36. lap: 3 érme minden mikroállapota (8 eset) és 4 makroállapot */
const haromErme=(()=>{
 const b=[[0,1,'ÍÍÍ'],[1,3,'FÍÍ, ÍFÍ, ÍÍF'],[2,3,'FFÍ, FÍF, ÍFF'],[3,1,'FFF']];
 const osz=b.map(([k,v])=>{const x=286+k*42,h=v/3*78;return`<rect x="${x}" y="${(126-h).toFixed(1)}" width="26" height="${h.toFixed(1)}" fill="${v===3?'#8c1d1d':'#a87420'}" fill-opacity="${v===3?.8:.45}"/>${ft(x+13,126-h-5,String(v),'middle')}${ft(x+13,138,k+' fej','middle')}`}).join('');
 const sorok=b.map(([k,v,s],i)=>`${fl(28,50+i*24,`${k} fej:`)}${ft(72,50+i*24,s)}${ft(224,50+i*24,`(${v})`,'end')}`).join('');
 return svg('Balra három érme mind a nyolc mikroállapota négy makroállapotba rendezve, jobbra ugyanez oszlopdiagramon: 1, 3, 3, 1',
  `${doboz(14,224)}${doboz(248,218)}${cim(26,'3 ÉRME: 8 MIKROÁLLAPOT')}${cim(260,'4 MAKROÁLLAPOT (Ω)')}`+
  `${sorok}${teng(272,456,126,130,36)}${osz}`)})();

/* 37. lap: binomiális levezetés – 10 érme pontos eloszlása */
const binom=(()=>{
 const c10=[...Array(11)].map((_,k)=>Math.round(Math.exp(lnc(10,k))));
 const b10=c10.map((v,k)=>{const x=52+k*36,h=v/252*84;return`<rect x="${x}" y="${(128-h).toFixed(1)}" width="22" height="${h.toFixed(1)}" fill="${k===5?'#8c1d1d':'#a87420'}" fill-opacity="${k===5?.82:.42}"/>${k===0||k===5||k===10?ft(x+11,128-h-4,String(v),'middle'):''}${ft(x+11,139,String(k),'middle')}`}).join('');
 return svg('Tíz érme pontos binomiális eloszlása 0-tól 10 fejig: a széleken 1, középen 5 fejnél 252 mikroállapot',
  `${doboz(14,452)}${cim(26,'10 ÉRME: ÖSSZESEN 2¹⁰ = 1024 MIKROÁLLAPOT')}${teng(42,454,128,132,34)}${b10}`+
  `${fl(288,52,'5 fej: 252 / 1024 = 24,6%')}${fl(288,68,'10 fej: 1 / 1024 = 0,1%')}`)})();

/* 38. lap: N = 10, 50, 100 érme közös arány-tengelyen + paramágnes */
const paramag=(()=>{
 const X=u=>204+u*248,Y=v=>128-v*84;
 const G=N=>{const M=lnc(N,N/2);return[...Array(N+1)].map((_,k)=>[k/N,Math.exp(lnc(N,k)-M)])};
 const nyilak=(x0,y0,s)=>s.map((f,i)=>{const x=x0+i*22;return f?`<path d="M${x} ${y0+16}V${y0}" style="stroke:#8c1d1d;stroke-width:1.8"/><path d="M${x-4} ${y0+5}L${x} ${y0-1}L${x+4} ${y0+5}" style="fill:none;stroke:#8c1d1d;stroke-width:1.6"/>`:`<path d="M${x} ${y0}V${y0+16}" style="stroke:#a87420;stroke-width:1.8"/><path d="M${x-4} ${y0+11}L${x} ${y0+17}L${x+4} ${y0+11}" style="fill:none;stroke:#a87420;stroke-width:1.6"/>`}).join('');
 return svg('Balra egy paramágnes elemi mágnesei felfelé vagy lefelé állva, jobbra 10, 50 és 100 kétállapotú egység csúcsának összeszűkülése',
  `${doboz(14,166)}${doboz(190,276)}${cim(26,'PARAMÁGNES')}${cim(202,'N = 10, 50, 100 ÖSSZEVETÉSE')}`+
  `${nyilak(34,46,[1,0,1,1,0,1])}${nyilak(34,82,[0,1,1,0,1,0])}`+
  `${ft(97,118,'minden atomi mágnes','middle')}${ft(97,131,'fel (+) vagy le (−)','middle')}`+
  `${teng(204,458,128,132,36)}`+
  `${vonal(ut(G(10),q=>X(q[0]),q=>Y(q[1])),K,1.5)}${vonal(ut(G(50),q=>X(q[0]),q=>Y(q[1])),A,1.9)}${vonal(ut(G(100),q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${fl(364,52,'N = 100 (96,5%)')}${fl(376,78,'N = 50 (88%)')}${fl(396,102,'N = 10 (66%)')}`+
  `${ft(X(0),139,'0')}${ft(X(.5),139,'0,5','middle')}${ft(X(1),139,'1','end')}`)})();

/* 40. lap: N=3, q=3 összes 10 mikroállapota kirajzolva */
const einstein33=(()=>{
 const esetek=[[3,0,0],[0,3,0],[0,0,3],[2,1,0],[2,0,1],[1,2,0],[0,2,1],[1,0,2],[0,1,2],[1,1,1]];
 const cella=(s,idx)=>{
  const col=idx%5,row=(idx/5)|0,x0=28+col*88,y0=34+row*54;
  const dobozok=s.map((db,i)=>{
   const x=x0+i*24,p=[...Array(db)].map((_,j)=>`<circle cx="${x+10}" cy="${y0+30-j*8}" r="2.6" fill="#8c1d1d"/>`).join('');
   return`<rect x="${x}" y="${y0}" width="20" height="36" rx="2" style="fill:#a87420;fill-opacity:.1;stroke:#5f492a;stroke-width:.95"/>${p}`;
  }).join('');
  return dobozok+ft(x0+34,y0+47,s.join('-'),'middle');
 };
 return svg('Három kvantumos oszcillátoron három energiaadag mind a tíz lehetséges elrendezése: 3-0-0, 2-1-0 és 1-1-1 típusok',
  `${doboz(14,452)}${cim(26,'N = 3 OSZCILLÁTOR, q = 3 ADAG: MIND A 10 MIKROÁLLAPOT')}${esetek.map(cella).join('')}`)})();

/* 41. lap: golyók és elválasztók + Ω(4, q) növekedése */
const golyok=(()=>{
 const sorRajz=(y,jel,txt)=>{
  let x=30,out='';
  for(const ch of jel){
   if(ch==='o')out+=`<circle cx="${x+7}" cy="${y}" r="5" fill="#8c1d1d"/>`;
   else out+=`<path d="M${x+7} ${y-9}V${y+9}" style="stroke:#3a2c1c;stroke-width:2.2"/>`;
   x+=19;
  }
  return out+fl(172,y+4,txt);
 };
 const q8=[...Array(9)].map((_,q)=>[q,Math.round(Math.exp(lne(4,q)))]);
 const X=q=>286+q/8*162,Y=v=>128-v/170*86;
 return svg('Balra a golyók és elválasztó falak megfeleltetése N = 4, q = 4 esetén, jobbra az Ω(4, q) gyors növekedése',
  `${doboz(14,224)}${doboz(248,218)}${cim(26,'GOLYÓK (q) ÉS FALAK (N−1)')}${cim(260,'Ω(4, q) NÖVEKEDÉSE')}`+
  `${sorRajz(52,'oo|o||o','2, 1, 0, 1')}${sorRajz(82,'o|o|o|o','1, 1, 1, 1')}${sorRajz(112,'ooo||o|','3, 0, 1, 0')}`+
  `${ft(126,136,'4 golyó + 3 fal = 7 hely → C(7, 4) = 35','middle')}`+
  `${teng(286,456,128,132,36)}${vonal(ut(q8,q=>X(q[0]),q=>Y(q[1])),V,2)}`+
  `${q8.map(q=>`<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="2.6" fill="#8c1d1d"/>`).join('')}`+
  `${ft(282,Y(165)+3,'165','end')}${ft(282,Y(35)+3,'35','end')}${fl(X(4)-8,Y(35)-10,'q=4: 35','end')}${ft(X(0),139,'0')}${ft(X(4),139,'4','middle')}${ft(X(8),139,'8','end')}`)})();

/* 42. lap: két 4-oszcillátoros kocka, q=6 */
const kocka44=(()=>{
 const k6=[...Array(7)].map((_,q)=>Math.round(Math.exp(lne(4,q)+lne(4,6-q))));
 const b=k6.map((v,q)=>{const x=72+q*52,h=v/400*84;return`<rect x="${x}" y="${(128-h).toFixed(1)}" width="30" height="${h.toFixed(1)}" fill="${q===3?'#8c1d1d':'#a87420'}" fill-opacity="${q===3?.82:.45}"/>${ft(x+15,128-h-4,String(v),'middle')}${ft(x+15,139,`${q} / ${6-q}`,'middle')}`}).join('');
 return svg('Két négyoszcillátoros kocka hat energiaadaggal: a szimmetrikus 3/3 felosztásnál 400, a széleken 84 mikroállapot van',
  `${doboz(14,452)}${cim(26,'KÉT 4-OSZCILLÁTOROS KOCKA (q = 6): ÖSSZESEN 1716 ESET')}${teng(48,452,128,132,34)}${b}`)})();

/* 43. lap: 240+160 aszimmetrikus: ΩA nő, ΩB csökken, szorzat éles csúcs 60-nál */
const aszim=(()=>{
 const sA=[...Array(101)].map((_,q)=>lne(240,q)),sB=[...Array(101)].map((_,q)=>lne(160,100-q)),sO=sA.map((v,i)=>v+sB[i]),M=Math.max(...sO);
 const X1=q=>42+q/100*174,Y1=v=>128-v/240*84;
 const X2=q=>274+q/100*174,Y2=v=>128-v*84;
 return svg('Balra ln ΩA növekszik és ln ΩB csökken qA függvényében, jobbra a szorzatuk éles csúcsot ad 60-nál',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'A KÉT RÉSZ LOGARITMUSA')}${cim(259,'A SZORZAT: Ωₐ · Ωᵦ')}`+
  `${teng(42,220,128,132,36)}`+
  `${vonal(ut(sA.map((v,q)=>[q,v]),q=>X1(q[0]),q=>Y1(q[1])),V,2)}${vonal(ut(sB.map((v,q)=>[q,v]),q=>X1(q[0]),q=>Y1(q[1])),A,2)}`+
  `${fl(158,64,'ln Ωₐ')}${fl(52,64,'ln Ωᵦ')}${ft(X1(0),139,'0')}${ft(X1(60),139,'60','middle')}${ft(X1(100),139,'100','end')}`+
  `${teng(274,454,128,132,36)}`+
  `<path d="${ut(sO.map((x,q)=>[q,Math.exp(x-M)]),q=>X2(q[0]),q=>Y2(q[1]))}L${X2(100).toFixed(1)} 128H${X2(0).toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".16"/>`+
  `${vonal(ut(sO.map((x,q)=>[q,Math.exp(x-M)]),q=>X2(q[0]),q=>Y2(q[1])),V,2.1)}`+
  `${fl(280,54,'qₐ = 60')}${fl(280,69,'(7,3%)')}${ft(X2(0),139,'0')}${ft(X2(60),139,'60','middle')}${ft(X2(100),139,'100','end')}`)})();

/* 45. lap: ln N! mint téglalapok területe a ln x görbe alatt */
const lnTeglalap=(()=>{
 const X=x=>56+(x-.5)/8.2*388,Y=v=>128-v/2.35*86;
 const teg=[...Array(8)].map((_,i)=>{const k=i+1,y=Y(Math.log(k)),h=128-y;return`<rect x="${X(k-.5).toFixed(1)}" y="${y.toFixed(1)}" width="${(X(k+.5)-X(k-.5)).toFixed(1)}" height="${h.toFixed(1)}" style="fill:#a87420;fill-opacity:.22;stroke:#a87420;stroke-width:1.1"/>${ft(X(k),139,String(k),'middle')}`}).join('');
 const g=sor(.7,8.5,70,x=>[x,Math.log(x)]);
 return svg('Az ln(1) + ln(2) + ... + ln(8) összeg egységnyi széles téglalapok területeként, átfedve a sima ln x görbével',
  `${doboz(14,452)}${cim(26,'ln(N!) = ln 1 + ln 2 + … + ln N MINT TÉGLALAPOK TERÜLETE')}${teng(56,452,128,132,34)}`+
  `${teg}${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${fl(82,48,'sima görbe: y = ln x')}${fl(82,62,'téglalapok ≈ integrál')}${ft(50,Y(Math.log(8))+3,'ln 8','end')}${ft(50,Y(Math.log(2))+3,'ln 2','end')}`)})();

/* 46. lap: Stirling levezetés – csücskök és a két közelítés hibája */
const stirlingLev=(()=>{
 /* bal: balra/jobbra illesztett lépcsők vs ln x görbe (csücskök) */
 const X1=x=>42+(x-1)/5*172,Y1=v=>128-v/1.9*84;
 const csucs=[1,2,3,4,5].map(k=>{
  const a=X1(k),b=X1(k+1),yk=Y1(Math.log(k)),yk1=Y1(Math.log(k+1));
  return`<rect x="${a.toFixed(1)}" y="${yk1.toFixed(1)}" width="${(b-a).toFixed(1)}" height="${(128-yk1).toFixed(1)}" style="fill:#a87420;fill-opacity:.14;stroke:#a87420;stroke-width:.9"/>`+
   `<path d="M${a.toFixed(1)} ${yk.toFixed(1)}L${b.toFixed(1)} ${yk1.toFixed(1)}H${a.toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".28"/>`;
 }).join('');
 const g1=sor(1,6,50,x=>[x,Math.log(x)]);
 /* jobb: relatív hiba N=5..100 (egyszerű vs teljes Stirling) */
 const X2=n=>278+(n-5)/95*170,Y2=h=>128-h/16*84;
 const h1=sor(5,100,48,n=>{const k=Math.round(n),a=lnf(k);return[k,(a-(k*Math.log(k)-k))/a*100]});
 const h2=sor(5,100,48,n=>{const k=Math.round(n),a=lnf(k),b=k*Math.log(k)-k+.5*Math.log(2*PI*k);return[k,(1-Math.exp(b-a))*100]});
 return svg('Balra a téglalapok és az ln x görbe közti háromszög-csücskök adják a ½ ln N tagot, jobbra a két Stirling-közelítés relatív hibája',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'A HIÁNYZÓ HÁROMSZÖGEK')}${cim(259,'RELATÍV HIBA (%)')}`+
  `${teng(42,220,128,132,36)}${csucs}${vonal(ut(g1,q=>X1(q[0]),q=>Y1(q[1])),V,2)}`+
  `${fl(48,48,'vörös csücskök:')}${fl(48,61,'≈ ½ ln N')}${ft(X1(1),139,'1')}${ft(X1(6),139,'6','end')}`+
  `${teng(278,454,128,132,36)}${vonal(ut(h1,q=>X2(q[0]),q=>Y2(q[1])),A,1.9,'stroke-dasharray:4 3')}${vonal(ut(h2,q=>X2(q[0]),q=>Y2(q[1])),V,2.1)}`+
  `${fl(332,64,'N ln N − N (0,89%)')}${fl(338,110,'teljes N! (0,08%)')}${ft(274,Y2(15)+3,'15%','end')}${ft(X2(5),139,'5')}${ft(X2(100),139,'100','end')}`)})();

/* 47. lap: Einstein-szilárdtest pontos lnΩ/N vs nagy-q és kis-q határeset (N=50) */
const einstHatar=(()=>{
 const N=50,X=r=>56+(Math.log10(r)+1)/2*388,Y=v=>128-v/3.6*86;
 const ex=sor(0,1,70,u=>{const r=.1*100**u,q=Math.max(1,Math.round(r*N));return[q/N,lne(N,q)/N]});
 const nagy=sor(.45,10,45,r=>[r,Math.log(Math.E*r)]);
 const kis=sor(.1,.65,35,r=>[r,r*Math.log(Math.E/r)]);
 return svg('Egy 50 oszcillátoros Einstein-szilárdtest pontos ln Ω / N görbéje összevetve a kis-q (arany) és nagy-q (szaggatott) közelítéssel',
  `${doboz(14,452)}${cim(26,'EINSTEIN-SZILÁRDTEST (N = 50): PONTOS ÉS A KÉT HATÁRESET')}${teng(56,450,128,132,34)}`+
  `${vonal(ut(ex,q=>X(q[0]),q=>Y(q[1])),V,2.3)}`+
  `${vonal(ut(nagy,q=>X(q[0]),q=>Y(q[1])),K,1.6,'stroke-dasharray:5 3')}`+
  `${vonal(ut(kis,q=>X(q[0]),q=>Y(q[1])),A,1.8,'stroke-dasharray:4 3')}`+
  `${fl(296,60,'pontos ln Ω / N')}${fl(296,102,'nagy q: ln(e q / N)')}${fl(76,84,'kis q: (q/N) ln(e N / q)')}`+
  `${ft(X(.1),139,'q/N = 0,1')}${ft(X(1),139,'1','middle')}${ft(X(10),139,'10','end')}${ft(50,44,'ln Ω/N','end')}`)})();

/* 48. lap: a csúcs élessége N = 20, 200, 2000 (q = 2N) */
const elesseg=(()=>{
 const X=u=>54+u*388,Y=v=>128-v*86;
 const G=N=>{const q=2*N,M=2*lne(N,N);return sor(0,1,120,u=>{const qa=Math.round(u*q);return[qa/q,Math.exp(lne(N,qa)+lne(N,q-qa)-M)]})};
 return svg('Két egyforma kocka normalizált multiplicitása N = 20, 200 és 2000 oszcillátornál: a Gauss-csúcs relatív szélessége 1/√N-nel zsugorodik',
  `${doboz(14,452)}${cim(26,'KÉT EGYFORMA KOCKA (q = 2N): A GAUSS-CSÚCS ÖSSZESZŰKÜL')}${teng(54,448,128,132,34)}`+
  `${vonal(ut(G(20),q=>X(q[0]),q=>Y(q[1])),K,1.6)}${vonal(ut(G(200),q=>X(q[0]),q=>Y(q[1])),A,2)}${vonal(ut(G(2000),q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${fl(284,52,'N = 2000 (σ = 1,1%)')}${fl(306,80,'N = 200 (σ = 3,5%)')}${fl(328,108,'N = 20 (σ = 11%)')}`+
  `${ft(X(0),139,'0')}${ft(X(.5),139,'0,5 (fele-fele)','middle')}${ft(X(1),139,'1','end')}${ft(48,44,'Ω/Ωₘₐₓ','end')}`)})();

/* 49. lap: relatív szélesség log-log skálán N = 10..10^20 */
const skalar=(()=>{
 const X=e=>60+(e-1)/19*382,Y=y=>38+(-y)/11.5*88;
 const P=sor(1,20,38,e=>[e,-.5*e-Math.log10(Math.sqrt(8))]);
 const pontok=[1,2,4,10,20];
 return svg('A relatív energiaszórás logaritmikus skálán N = 10-től 10^20-ig: minden százszoros méretnövekedés tizedére vágja a kilengést',
  `${doboz(14,452)}${cim(26,'RELATÍV KILENGÉS (σ / q) NAGY MÉRETBEN (LOG–LOG)')}${teng(60,450,128,132,34)}`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${pontok.map(e=>{const y=-.5*e-Math.log10(Math.sqrt(8));return`<circle cx="${X(e).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.2" fill="#8c1d1d"/>`}).join('')}`+
  `${fl(108,47,'N = 100: 3,5%')}${fl(248,70,'N = 10¹⁰: 3,5·10⁻⁶')}${fl(292,122,'N = 10²⁰: 3,5·10⁻¹¹')}`+
  `${ft(54,Y(-1)+3,'10⁻¹','end')}${ft(54,Y(-6)+3,'10⁻⁶','end')}${ft(54,Y(-11)+3,'10⁻¹¹','end')}`+
  `${ft(X(1),139,'10¹')}${ft(X(10),139,'10¹⁰','middle')}${ft(X(20),139,'10²⁰','end')}`)})();

/* 51. lap: 1D fázissík cellái (Δx · Δp = h) */
const faziscell=(()=>{
 const racs=[...Array(6)].map((_,i)=>`<path class="fgl" d="M${56+i*30} 38V126"/>`).join('')+[...Array(5)].map((_,j)=>`<path class="fgl" d="M56 ${38+j*22}H206"/>`).join('');
 const p=[[71,71],[101,49],[131,93],[161,71],[191,115],[101,115]];
 return svg('Balra egy részecske fázissíkja h területű kvantumcellákra osztva, jobbra egy dobozban a térfogat megduplázása minden részecskének kétszer annyi cellát ad',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'FÁZISTÉR CELLÁI (Δx·Δp = h)')}${cim(259,'3D DOBOZ: V → 2V AD 2ᴺ-SZEREST')}`+
  `${racs}<rect x="86" y="60" width="30" height="22" style="fill:#8c1d1d;fill-opacity:.22;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `${teng(56,216,126,130,34)}${p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="2.8" fill="#8c1d1d"/>`).join('')}`+
  `${fl(122,74,'1 cella = h')}${ft(50,42,'p','end')}${ft(214,138,'x','end')}`+
  `<rect x="268" y="42" width="176" height="84" rx="3" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<path d="M356 42V126" style="stroke:#8c1d1d;stroke-width:1.5;stroke-dasharray:4 3"/>`+
  `${[[286,66],[318,54],[306,98],[342,82],[298,114],[330,112]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="2.9" fill="#8c1d1d"/><circle cx="${q[0]+88}" cy="${q[1]}" r="2.9" style="fill:none;stroke:#a87420;stroke-width:1.2"/>`).join('')}`+
  `${ft(312,138,'eredeti V','middle')}${ft(400,138,'új hely: +V','middle')}`)})();

/* 52. lap: d=2 kör és d=3 gömb az impulzustérben */
const impGomb=(()=>{
 return svg('Balra két impulzus-összetevőnél a rögzített energia kört, jobbra háromnál gömbhéjat jelöl ki r = √(2mU) sugárral',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'d = 2: KÖRVONAL (2πr)')}${cim(259,'d = 3: GÖMBHÉJ (4πr²)')}`+
  `<path class="fax faxa" d="M36 86H210"/><path class="fax faxa" d="M123 134V34"/>`+
  `<circle cx="123" cy="86" r="36" style="fill:#8c1d1d;fill-opacity:.1;stroke:#8c1d1d;stroke-width:2.2"/>`+
  `<path d="M123 86L149 60" style="stroke:#3a2c1c;stroke-width:1.4"/>`+
  `${fl(152,56,'r = √(2mU)')}${ft(208,81,'pₓ','end')}${ft(128,40,'pᵧ')}`+
  `<path class="fax faxa" d="M276 86H442"/><path class="fax faxa" d="M356 134V34"/>`+
  `<circle cx="356" cy="86" r="38" style="fill:#8c1d1d;fill-opacity:.1;stroke:#8c1d1d;stroke-width:2"/>`+
  `<ellipse cx="356" cy="86" rx="38" ry="13" style="fill:none;stroke:#a87420;stroke-width:1.4;stroke-dasharray:4 3"/>`+
  `${fl(384,52,'A₃ = 4πr²')}${fl(362,126,'3N: ∝ U^(3N/2)')}`)})();

/* 53. lap: két kölcsönható gáz közös mozgó fallal (NA=60, NB=40) */
const ketGaz=(()=>{
 const X=v=>240+v*210,Y=w=>128-w*84;
 const lns=sor(.05,.95,90,v=>[v,60*Math.log(v)+40*Math.log(1-v)]),M=Math.max(...lns.map(q=>q[1]));
 const P=lns.map(([v,x])=>[v,Math.exp(x-M)]);
 return svg('Balra két gáztartály mozgó dugattyúval elválasztva (60 és 40 molekula), jobbra a multiplicitás éles csúcsa 60–40 százalékos térfogatnál',
  `${doboz(14,196)}${doboz(220,246)}${cim(26,'KÉT GÁZ, MOZGÓ FAL')}${cim(232,'Ω_A · Ω_B (Vₐ / V_össz)')}`+
  `<rect x="28" y="48" width="168" height="72" rx="3" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<rect x="29" y="49" width="100" height="70" fill="#8c1d1d" fill-opacity=".12"/>`+
  `<rect x="129" y="49" width="66" height="70" fill="#a87420" fill-opacity=".12"/>`+
  `<rect x="126" y="48" width="5" height="72" fill="#3a2c1c"/>`+
  `${fl(78,80,'Nₐ = 60','middle')}${ft(78,96,'60% V','middle')}${fl(162,80,'Nᵦ = 40','middle')}${ft(162,96,'40% V','middle')}`+
  `${teng(240,456,128,132,36)}`+
  `<path d="${ut(P,q=>X(q[0]),q=>Y(q[1]))}L${X(.95).toFixed(1)} 128H${X(.05).toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".16"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.1)}`+
  `${fl(248,54,'csúcs: 0,60')}${ft(X(0),139,'0')}${ft(X(.6),139,'0,6','middle')}${ft(X(1),139,'1','end')}`)})();

/* 55. lap: Ω/Ωmax vs S/k = ln Ω */
const entropia=(()=>{
 const sA=[...Array(101)].map((_,q)=>lne(240,q)),sB=[...Array(101)].map((_,q)=>lne(160,100-q)),sO=sA.map((v,i)=>v+sB[i]),M=Math.max(...sO);
 const X1=q=>42+q/100*174,Y1=v=>128-v*86,X2=q=>274+q/100*174,Y2=v=>128-v/270*86;
 return svg('Balra a 240+160 rendszer tűhegyes multiplicitása, jobbra ugyanennek a logaritmusa (az entrópia), amely szép sima ív a két rész összegeként',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'MULTIPLICITÁS: Ω / Ωₘₐₓ')}${cim(259,'ENTRÓPIA: S / k = ln Ω')}`+
  `${teng(42,220,128,132,36)}${vonal(ut(sO.map((x,q)=>[q,Math.exp(x-M)]),q=>X1(q[0]),q=>Y1(q[1])),V,2.1)}`+
  `${ft(X1(0),139,'0')}${ft(X1(60),139,'60','middle')}${ft(X1(100),139,'100','end')}${fl(54,56,'tűhegyes')}`+
  `${teng(274,454,128,132,36)}`+
  `${vonal(ut(sA.map((v,q)=>[q,v]),q=>X2(q[0]),q=>Y2(q[1])),A,1.4,'stroke-dasharray:4 3')}`+
  `${vonal(ut(sB.map((v,q)=>[q,v]),q=>X2(q[0]),q=>Y2(q[1])),K,1.3,'stroke-dasharray:3 3')}`+
  `${vonal(ut(sO.map((v,q)=>[q,v]),q=>X2(q[0]),q=>Y2(q[1])),V,2.2)}`+
  `${fl(338,44,'S = Sₐ + Sᵦ')}${ft(448,108,'Sₐ','end')}${ft(280,104,'Sᵦ')}${ft(X2(60),139,'60','middle')}`)})();

/* 56. lap: zúzott jég vs víz + hűtőszekrény mérlege */
const rendetlen=(()=>{
 return svg('Balra a zúzott jég és a folyékony víz összehasonlítása (a víz entrópiája nagyobb), jobbra egy hűtőgép: belül csökken, kint több nő, az összeg pozitív',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'LÁTSZAT ÉS VALÓSÁG')}${cim(259,'HELYI CSÖKKENÉS: HŰTŐGÉP')}`+
  `<rect x="30" y="42" width="76" height="62" rx="3" style="fill:#a87420;fill-opacity:.14;stroke:#5f492a;stroke-width:1.2"/>`+
  `<path d="M40 94L52 68L68 88L78 58L96 94Z" style="fill:none;stroke:#3a2c1c;stroke-width:1.3"/>`+
  `<rect x="136" y="42" width="76" height="62" rx="3" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.3"/>`+
  `<path d="M142 66Q158 60 174 66T206 66" style="fill:none;stroke:#8c1d1d;stroke-width:1.6"/>`+
  `${ft(68,118,'zúzott jég','middle')}${ft(68,131,'kisebb S','middle')}${ft(174,118,'folyékony víz','middle')}${ft(174,131,'nagyobb S','middle')}`+
  `${fl(121,76,'<','middle')}`+
  /* jobb: hűtő */
  `<rect x="272" y="44" width="66" height="58" rx="3" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.4"/>`+
  `<rect x="380" y="44" width="68" height="58" rx="3" style="fill:#8c1d1d;fill-opacity:.16;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<path d="M342 73H374" style="stroke:#8c1d1d;stroke-width:2"/><path d="M368 68L376 73L368 78" style="fill:none;stroke:#8c1d1d;stroke-width:2"/>`+
  `${ft(305,68,'hűtőtér','middle')}${ft(305,84,'ΔS < 0','middle')}${ft(414,68,'konyha','middle')}${ft(414,84,'ΔS > 0','middle')}`+
  `${fl(358,125,'összesen: ΔS > 0','middle')}`)})();

/* 58. lap: Sackur-Tetrode (He, Ne, Ar) és szabad tágulás ΔS(V2/V1) */
const szabad=(()=>{
 const R=8.314463,X=r=>280+(r-1)/4*164,Y=s=>128-s/15*86;
 const P=sor(1,5,50,r=>[r,R*Math.log(r)]);
 const sav=(x,v,nev,sz)=>{const h=v/170*82;return`<rect x="${x}" y="${(128-h).toFixed(1)}" width="40" height="${h.toFixed(1)}" style="fill:${sz};fill-opacity:.24;stroke:${sz};stroke-width:1.3"/>${ft(x+20,128-h-4,v.toFixed(1).replace('.',','),'middle')}${ft(x+20,139,nev,'middle')}`};
 return svg('Balra 1 mol hélium, neon és argon entrópiája 20 fokon és 1 bar nyomáson, jobbra az entrópianövekedés szabad táguláskor a térfogatarány függvényében',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'1 MOL NEMESGÁZ S-JE (J/K)')}${cim(259,'SZABAD TÁGULÁS: ΔS = R ln(V₂/V₁)')}`+
  `${sav(38,125.8,'He (4)','#a87420')}${sav(98,146.0,'Ne (20)','#8c1d1d')}${sav(158,154.5,'Ar (40)','#3a2c1c')}`+
  `${teng(280,454,128,132,36)}${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${[2,3,4].map(r=>`<circle cx="${X(r).toFixed(1)}" cy="${Y(R*Math.log(r)).toFixed(1)}" r="3" fill="#8c1d1d"/>`).join('')}`+
  `${fl(X(2)+6,Y(5.76)+11,'2×: 5,8')}${fl(X(4)-16,Y(11.53)-9,'4×: 11,5 J/K','middle')}`+
  `${ft(X(1),139,'1')}${ft(X(2),139,'2','middle')}${ft(X(4),139,'4','middle')}${ft(X(5),139,'5','end')}${ft(276,42,'J/K','end')}`)})();

/* 59. lap: keveredési entrópia görbéje */
const kever=(()=>{
 const R=8.314463,X=x=>278+x*168,Y=s=>128-s/6.5*86;
 const P=sor(.005,.995,70,x=>[x,-R*(x*Math.log(x)+(1-x)*Math.log(1-x))]);
 const p1=[[46,56],[74,78],[54,104],[92,62],[84,108]],p2=[[144,62],[178,56],[154,96],[188,88],[168,112]];
 return svg('Balra két különböző gáz a válaszfal kihúzásakor összekeveredik, jobbra 1 mol keverék entrópiája az arány függvényében',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'KÉT KÜLÖNBÖZŐ GÁZ')}${cim(259,'KEVEREDÉSI ENTRÓPIA (1 MOL)')}`+
  `<rect x="34" y="42" width="176" height="84" rx="3" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<path d="M122 42V126" style="stroke:#5f492a;stroke-width:1.4;stroke-dasharray:4 3"/>`+
  `${p1.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="3.2" fill="#8c1d1d"/>`).join('')}`+
  `${p2.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="3.2" fill="#a87420"/>`).join('')}`+
  `${ft(78,138,'argon','middle')}${ft(166,138,'neon','middle')}`+
  `${teng(278,454,128,132,36)}${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `<circle cx="${X(.5).toFixed(1)}" cy="${Y(R*Math.log(2)).toFixed(1)}" r="3.2" fill="#8c1d1d"/>`+
  `<circle cx="${X(.21).toFixed(1)}" cy="${Y(4.27).toFixed(1)}" r="3.2" fill="#a87420"/>`+
  `${fl(X(.5),Y(5.76)-8,'50%: 5,76 J/K','middle')}${fl(X(.21)+8,Y(4.27)+12,'21%: 4,27')}`+
  `${ft(X(0),139,'0')}${ft(X(.5),139,'0,5','middle')}${ft(X(1),139,'1','end')}`)})();

/* 60. lap: Gibbs-paradoxon – extenzív S(2N) vs hibás görbe (1/N! nélkül) */
const gibbs=(()=>{
 const X=n=>278+(n-.5)/2.5*168,Y=s=>128-s/3.6*86;
 const jo=sor(.5,3,40,n=>[n,n]),rossz=sor(.5,3,40,n=>[n,n+n*Math.log(n)*.25]);
 return svg('Balra két azonos argontartály összenyitása (ΔS = 0), jobbra az 1/N! osztóval lineárisan nő az entrópia, nélküle hibásan fölé hajlik',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'AZONOS GÁZ: ΔS = 0')}${cim(259,'S(N): 1/N! OSZTÓVAL ÉS NÉLKÜLE')}`+
  `<rect x="34" y="42" width="176" height="84" rx="3" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<path d="M122 42V126" style="stroke:#5f492a;stroke-width:1.4;stroke-dasharray:4 3"/>`+
  `${[[48,58],[74,80],[58,106],[96,64],[86,110],[146,62],[178,56],[154,96],[188,88],[168,112]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="3.1" fill="#8c1d1d"/>`).join('')}`+
  `${ft(78,138,'argon','middle')}${ft(166,138,'argon','middle')}`+
  `${teng(278,454,128,132,36)}`+
  `${vonal(ut(rossz,q=>X(q[0]),q=>Y(q[1])),A,1.8,'stroke-dasharray:4 3')}${vonal(ut(jo,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${fl(296,52,'1/N! nélkül (hibás)')}${fl(338,104,'1/N!-sal: S ∝ N')}`+
  `${ft(X(1),139,'N','middle')}${ft(X(2),139,'2N','middle')}${ft(X(3),139,'3N','end')}`)})();

/* 61. lap: reverzibilis vs irreverzibilis */
const irrev=(()=>{
 return svg('Balra kvázisztatikus, lassú összenyomás kétirányú nyíllal (ΔS = 0), jobbra hirtelen tágulás és véges hőmérséklet-ugrás egyirányú nyíllal (ΔS > 0)',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'VISSZAFORDÍTHATÓ: ΔS = 0')}${cim(259,'VISSZAFORDÍTHATATLAN: ΔS > 0')}`+
  `<path d="M48 48V122H106V48" style="fill:none;stroke:#3a2c1c;stroke-width:2"/><rect x="50" y="76" width="54" height="45" fill="#a87420" fill-opacity=".18"/><rect x="49" y="69" width="56" height="7" fill="#a87420"/>`+
  `<path d="M126 60V108" style="stroke:#a87420;stroke-width:2"/><path d="M121 66L126 58L131 66M121 102L126 110L131 102" style="fill:none;stroke:#a87420;stroke-width:2"/>`+
  `${fl(142,74,'apró lépés')}${fl(142,90,'nincs ugrás')}${fl(142,106,'határeset')}`+
  `<rect x="268" y="48" width="54" height="32" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<rect x="348" y="48" width="54" height="32" rx="3" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.4"/>`+
  `<path d="M325 64H344" style="stroke:#8c1d1d;stroke-width:2"/><path d="M339 59L346 64L339 69" style="fill:none;stroke:#8c1d1d;stroke-width:2"/>`+
  `${ft(295,68,'meleg','middle')}${ft(375,68,'hideg','middle')}`+
  `${fl(268,104,'hirtelen tágulás, súrlódás,')}${fl(268,119,'hőáram véges ΔT-n: új S')}`)})();

/* 63. lap: mérnöki kitérő – fojtószelep és keveredés entrópiatermelése */
const mernok=(()=>{
 const R=8.314463,X=r=>56+(r-1)/5*230,Y=s=>128-s/16*86;
 const P=sor(1,6,50,r=>[r,R*Math.log(r)]);
 const sav=(x,v,sz,t)=>{const h=v/16*86;return`<rect x="${x}" y="${(128-h).toFixed(1)}" width="34" height="${h.toFixed(1)}" style="fill:${sz};fill-opacity:.25;stroke:${sz};stroke-width:1.3"/>${ft(x+17,128-h-5,v.toFixed(1).replace('.',','),'middle')}${ft(x+17,139,t,'middle')}`};
 return svg('Balra egy fojtószelepen átengedett 1 mol gáz entrópiatermelése a nyomásarány függvényében (5-szörösnél 13,4 J/K), jobbra összevetés a keveredési entrópiákkal',
  `${doboz(14,288)}${doboz(312,154)}${cim(26,'FOJTÓSZELEP (1 MOL): ΔS = R ln(P₁/P₂)')}${cim(324,'ÖSSZEVETÉS (J/K)')}`+
  `${teng(56,294,128,132,36)}${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `<circle cx="${X(5).toFixed(1)}" cy="${Y(R*Math.log(5)).toFixed(1)}" r="3.4" fill="#8c1d1d"/>`+
  `${fl(X(5)-8,Y(13.38)-8,'5 → 1 bar: 13,4','end')}`+
  `${ft(52,Y(15)+3,'15','end')}${ft(52,Y(5)+3,'5','end')}${ft(X(1),139,'1')}${ft(X(3),139,'3','middle')}${ft(X(5),139,'5','middle')}${ft(X(6),139,'6','end')}`+
  `${sav(332,4.27,'#a87420','levegő')}${sav(374,11.53,'#8c1d1d','1+1 mol')}${sav(416,13.38,'#3a2c1c','fojtás')}`)})();

KV.lapok('schroeder',String.raw`
<section class="pg chap" data-name="2. fejezet · A második főtétel">
  <p class="kicker">2. fejezet, a második főtétel</p>
  <h2>Miért nem melegszik vissza a kocka?</h2>
  <p class="dropcap">Tedd össze újra az 1. fejezet 80 °C-os és 20 °C-os fémkockáját. Hamarosan mindkettő 50 °C-os lesz. Az energiamegmaradás nem tiltaná, hogy a két langyos kockából az egyik magától visszamelegedjen, a másik meg lehűljön. Mégsem történik meg soha.</p>
  <figure class="fig">${nyito}<figcaption>Az energia mindkét irányban megmaradna. A különbség abban van, hányféleképpen osztható el.</figcaption></figure>
  <p>Nem egy rejtett erő tolja a hőt. Egyszerűen sokkal többféleképpen osztható el az energia egyenletesen, mint egy oldalra zsúfolva. Ha milliárdnyi atom van a kockában, ez a túlsúly elsöprő.</p>
  <p>Ebben a fejezetben az alapoktól építjük fel a választ: érméktől és atomrácsoktól Stirling képletén át az ideális gázig és az <i>entrópiáig</i>. Minden blokkot levezetésekkel és lépésenként megoldott feladatokkal zárunk.</p>
  <span class="folio">35</span>
</section>

<section class="pg chap" data-name="2.1 · Mikroállapot és makroállapot">
  <p class="kicker">2.1, kétállapotú rendszerek</p>
  <h2>Mikroállapot és makroállapot</h2>
  <p class="dropcap">Kezdjük a legegyszerűbb rendszerrel: dobj fel három pénzérmét, és sorban jegyezd fel, melyik lett fej (F) vagy írás (Í). Mindegyik pontos sorrend — például FÍF — egyetlen <i>mikroállapot</i>. Három érménél $2\cdot2\cdot2=2^3=8$ van belőlük.</p>
  <figure class="fig">${haromErme}<figcaption>Mind a nyolc sorrend egyformán esélyes, de a „két fej” három sorrendet fog össze, a „három fej” csak egyet.</figcaption></figure>
  <p>Ha nem érdekel, pontosan melyik érme lett fej, csak az, hogy <i>hány</i> fej esett ki, akkor egy <i>makroállapotot</i> adtál meg. A három érmének négy makroállapota van: 0, 1, 2 vagy 3 fej.</p>
  <p>Egy makroállapothoz tartozó mikroállapotok számát <i>multiplicitásnak</i> hívjuk, és $\Omega$-val jelöljük. Ha a pénzérmék szabályosak, mind a 8 mikroállapot $1/8$ eséllyel jön ki. A „két fej” mégis háromszor gyakoribb a „három fejnél”, mert $\Omega(3,2)=3$, míg $\Omega(3,3)=1$.</p>
  <p class="takeaway"><b>Ez az egész fejezet magja</b>A természet nem „akarja” a középső állapotot: egyszerűen a legtöbb mikroállapot oda tartozik.</p>
  <span class="folio">36</span>
</section>

<section class="pg chap" data-name="2.1 · Honnan jön a binomiális képlet?">
  <p class="kicker">2.1, a képlet levezetése</p>
  <h2>Honnan jön a binomiális képlet?</h2>
  <p class="dropcap">Tíz érménél már $2^{10}=1024$ sorrend van — ezt nem írod ki egyesével. Vezessük le, hányféleképpen választhatsz ki $N$ érméből pontosan $n$ darabot, amelyik fej legyen.</p>
  <p>Gondolkodj lépésenként. Az első fej helyét $N$-féleképpen választhatod ki. A másodikét a maradék $N-1$ helyről, a harmadikét $N-2$-ről, egészen az $n$-edikig, amelynek $N-n+1$ hely marad. Ez együtt $N(N-1)\cdots(N-n+1)=N!/(N-n)!$ sorrend.</p>
  <p>De így túl sokat számoltunk: ha az 1., 4., 7. érme lett fej, az ugyanaz a mikroállapot, mint ha 7., 1., 4. sorrendben választottuk volna ki őket. Mivel $n$ kiválasztott érme $n!$-féleképpen rendezhető sorba, elosztunk $n!$-sal:</p>
  <div class="formula">$$\Omega(N,n)=\binom{N}{n}=\frac{N!}{n!\,(N-n)!}$$</div>
  <figure class="fig">${binom}<figcaption>Tíz érme pontos eloszlása. Öt fejnél 252/1024 = 24,6%, tíz fejnél 1/1024 ≈ 0,1% az esély.</figcaption></figure>
  <p class="takeaway"><b>Ellenőrizd kis számon</b>$N=3, n=2$ esetén $3!/(2!\cdot1!)=6/2=3$, pont amit az előző lapon kézzel megszámoltunk.</p>
  <span class="folio">37</span>
</section>

<section class="pg chap" data-name="2.1 · A kétállapotú paramágnes">
  <p class="kicker">2.1, fizikai modell</p>
  <h2>A kétállapotú paramágnes</h2>
  <p class="dropcap">Az érmedobás nem játék: pontosan ugyanez a matematika írja le a <i>kétállapotú paramágnest</i>. Egy ilyen kristályban $N$ parányi atomi mágnes (dipólus) ül a rácsban, és mágneses térben mindegyik csak két irányba állhat: a térrel egyezően (fel) vagy ellentétesen (le).</p>
  <figure class="fig">${paramag}<figcaption>Ahogy N nő 10-ről 100-ra, a 40–60% közötti sávban lévő esetek aránya 65,6%-ról 96,5%-ra ugrik.</figcaption></figure>
  <p>Ha ismered a mágneses mezőt és az atomok összes mágneses energiáját, pontosan tudod, hány dipólus áll felfelé ($N_\uparrow$) és hány lefelé ($N_\downarrow=N-N_\uparrow$). A multiplicitás tehát ugyanaz a binomiális együttható: $\Omega(N,N_\uparrow)=\binom{N}{N_\uparrow}$.</p>
  <p>Nézd meg az ábrán, mi történik, ha növeled $N$-et. Tíz egységnél a 40–60% közötti sáv (4–6 fel) az esetek 65,6%-át fedi le. Ötvennél már a 88,1%-át. Száznál a $1{,}27\times10^{30}$ mikroállapot 96,5%-a ül a 40–60 közti tartományban.</p>
  <p class="takeaway"><b>Két fontos megfigyelés</b>A csúcs arányban egyre keskenyebb lesz, miközben a mikroállapotok száma exponenciálisan ($2^N$) robban.</p>
  <span class="folio">38</span>
</section>

<section class="pg chap" data-name="2.1 · Lépésenként megoldott feladatok">
  <p class="kicker">2.1, kidolgozott feladatok</p>
  <h2>Kétállapotú rendszerek: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Hat érme minden makroállapota és a szélső esély.</b><br>
      <i>1. lépés (összes mikroállapot):</i> minden érme 2-féle lehet, együtt $2^6=64$.<br>
      <i>2. lépés (multiplicitások):</i> $\Omega(6,0)=1$, $\Omega(6,1)=6$, $\Omega(6,2)=\frac{6\cdot5}{2}=15$, $\Omega(6,3)=\frac{6\cdot5\cdot4}{3\cdot2\cdot1}=20$, majd szimmetria miatt $15, 6, 1$. Ellenőrzés: $1+6+15+20+15+6+1=64$.<br>
      <i>3. lépés (legalább 5 fej):</i> az 5 és 6 fej összege $6+1=7$ eset, az esély $7/64=10{,}9\%$.</li>
    <li><b>Tizenkét atomi mágnes: egyensúly kontra teljes beállás.</b><br>
      <i>1. lépés (összes eset):</i> $2^{12}=4096$ mikroállapot.<br>
      <i>2. lépés (fele-fele, 6 fel):</i> $\Omega(12,6)=\frac{12!}{6!\,6!}=\frac{12\cdot11\cdot10\cdot9\cdot8\cdot7}{720}=924$, esélye $924/4096=22{,}6\%$.<br>
      <i>3. lépés (mind a 12 fel):</i> $\Omega(12,12)=1$. A fele-fele állapot pontosan $924$-szer gyakoribb.</li>
  </ol>
  <p class="takeaway"><b>Ellenőrzési szokás</b>Mindig add össze a kiszámolt $\Omega(N,n)$ értékeket: ha kijön $2^N$, egyetlen esetet sem hagytál ki.</p>
  <span class="folio">39</span>
</section>

<section class="pg chap" data-name="2.2 · Kvantumos oszcillátorok a rácsban">
  <p class="kicker">2.2, az Einstein-féle szilárdtest</p>
  <h2>Kvantumos oszcillátorok a rácsban</h2>
  <p class="dropcap">A két fémkockánkban nem érmék vannak, hanem atomok, amelyek a rácspontjuk körül rezegnek. Három dimenzióban minden atom három egymásra merőleges irányban (x, y, z) rezeghet, ezért $N_{\text{atom}}$ atomot $N=3N_{\text{atom}}$ független rugóként, vagyis <i>oszcillátorként</i> modellezünk.</p>
  <figure class="fig">${einstein33}<figcaption>Három oszcillátoron három energiaadag: háromféle eloszlás (3-0-0, 2-1-0, 1-1-1), összesen pontosan 10 mikroállapot.</figcaption></figure>
  <p>A kvantummechanika szerint egy rugó energiája nem vehet fel tetszőleges értéket: csak egyenlő lépcsőkben, egész <i>energiaadagokban</i> ($\varepsilon$) nőhet. Az <i>Einstein-modell</i> minden oszcillátort azonosnak vesz, így az összenergia egyszerűen $q$ darab egyforma adag.</p>
  <p>Nézd meg a fenti ábrát $N=3$ oszcillátorra és $q=3$ adagra. Háromféle mintázat létezik: minden egy helyen (3 eset), kettő-egy-nulla (6 eset), és egy-egy-egy (1 eset). Együtt pontosan $3+6+1=10$ mikroállapot.</p>
  <p class="takeaway"><b>Mi változott az érmékhez képest?</b>Egy érme csak 0 vagy 1 lehetett; egy oszcillátorba viszont $0, 1, 2, \dots, q$ adag is befér.</p>
  <span class="folio">40</span>
</section>

<section class="pg chap" data-name="2.2 · A golyók és elválasztók levezetése">
  <p class="kicker">2.2, a multiplicitás levezetése</p>
  <h2>A golyók és elválasztók trükkje</h2>
  <p class="dropcap">Hogyan számoljuk meg $\Omega(N,q)$-t tetszőleges $N$ oszcillátorra és $q$ adagra? Képzeld el, hogy a $q$ energiaadagot $q$ piros golyóként egymás mellé teszed, és $N-1$ elválasztó fallal $N$ rekeszre osztod őket.</p>
  <figure class="fig">${golyok}<figcaption>Balra három különböző 7-jeles sorozat (4 golyó + 3 fal). Jobbra Ω(4, q) már q = 8-nál eléri a 165-öt.</figcaption></figure>
  <p>Minden golyó-és-fal sorozat pontosan egyetlen mikroállapotot jelent, és fordítva: az első fal előtti golyók az 1. oszcillátorba, az első és második fal köztiek a 2.-ba kerülnek, és így tovább. Összesen $q+(N-1)$ jelet írtunk egymás mellé, amelyből $q$ darab golyó, a maradék $N-1$ fal.</p>
  <p>De hányféleképpen választhatod ki a $q+N-1$ helyből azt a $q$-t, ahová golyó kerül? Ezt már a 37. lapon levezettük — pontosan a binomiális együttható:</p>
  <div class="formula">$$\Omega(N,q)=\binom{q+N-1}{q}=\frac{(q+N-1)!}{q!\,(N-1)!}$$</div>
  <p>Ellenőrzés: $N=3, q=3$-nál $\binom{5}{3}=10$, egyezik az előző lappal. $N=4, q=4$-nél $\binom{7}{4}=35$; $N=10, q=10$-nél már $\binom{19}{10}=92\,378$.</p>
  <span class="folio">41</span>
</section>

<section class="pg chap" data-name="2.3 · Két kölcsönható szilárdtest">
  <p class="kicker">2.3, kölcsönható rendszerek</p>
  <h2>Amikor két kocka összeér</h2>
  <p class="dropcap">Most érints össze két Einstein-kockát, $A$-t és $B$-t. Az energia szabadon átléphet köztük, de külvilág nincs, tehát az összenergia $q=q_A+q_B$ állandó. Ha $A$-ban $q_A$ adag van, akkor $B$-ben $q-q_A$.</p>
  <div class="formula">$$\Omega_{\text{össz}}(q_A)=\Omega_A(N_A,q_A)\cdot\Omega_B(N_B,q-q_A)$$</div>
  <figure class="fig">${kocka44}<figcaption>Két 4-oszcillátoros kocka 6 adaggal. Összesen 1716 mikroállapotból 400 (23,3%) jut a fele-fele megoszlásra.</figcaption></figure>
  <p>Miért szorozzuk össze a két számot? Mert $A$ minden egyes mikroállapotához $B$ bármelyik mikroállapota társulhat. Nézd meg $N_A=4, N_B=4, q=6$ esetét: ha $q_A=3$, akkor $\Omega_A=\binom{6}{3}=20$ és $\Omega_B=\binom{6}{3}=20$, együtt $20\cdot20=400$. Ha $q_A=6, q_B=0$, akkor $\Omega_A=\binom{9}{6}=84$, $\Omega_B=1$, együtt csak $84$.</p>
  <p>Itt lép be a statisztikus mechanika <i>alaptétele</i>: egy elszigetelt rendszerben hosszú távon minden hozzáférhető mikroállapot egyformán valószínű. Ezért a két kis kockánál a $(3,3)$ esélye $400/1716=23{,}3\%$, a $(6,0)$-é pedig $84/1716=4{,}9\%$.</p>
  <p class="takeaway"><b>Összegellenőrzés</b>A hét makroállapot összege $84+224+350+400+350+224+84=1716=\binom{6+8-1}{6}$, vagyis a két kocka egyben.</p>
  <span class="folio">42</span>
</section>

<section class="pg chap" data-name="2.3 · Aszimmetrikus kockák és az egyensúly">
  <p class="kicker">2.3, nagyobb rendszerek</p>
  <h2>Aszimmetrikus kockák: hol a csúcs?</h2>
  <p class="dropcap">Mi történik, ha a két kocka nem egyforma? Legyen $A$-ban $N_A=240$, $B$-ben $N_B=160$ oszcillátor, és osztozzanak $q=100$ energiaadagon. Hogyan oszlik el az energia egyensúlyban?</p>
  <figure class="fig">${aszim}<figcaption>Balra ΩA meredeken nő, ΩB meredeken csökken. Jobbra a szorzatuk tűhegyes csúcsot ad 60-nál.</figcaption></figure>
  <p>Ahogy növeled $q_A$-t, az $A$ kocka lehetőségei ($\Omega_A$) rohamosan nőnek, közben viszont $B$ veszít energiát, így $\Omega_B$ zuhan. A kettő szorzata pontosan ott a legnagyobb, ahol az egyik százalékos növekedése kiegyenlíti a másik százalékos csökkenését.</p>
  <p>Ez $q_A=60, q_B=40$-nél következik be: $A$-ban van az oszcillátorok 60%-a, és egyensúlyban az energia 60%-át kapja meg. Vagyis oszcillátoronként mindkét kockában ugyanannyi energia jut — ez a <i>termikus egyensúly</i> mikroszkopikus képe.</p>
  <p>És a számok már 400 oszcillátornál is megdöbbentőek: a $(60,40)$ makroállapot $10^{18}$-szor több mikroállapotból áll, mint az egyoldalú $(100,0)$. Ha minden energia $A$-ból indul, a véletlen cserék pillanatok alatt a csúcsba sodorják — vissza már gyakorlatilag soha nem jut.</p>
  <p class="takeaway"><b>Az egyensúly definíciója</b>Két érintkező test ott áll meg, ahol a szorzat $\Omega_A\Omega_B$ a legnagyobb.</p>
  <span class="folio">43</span>
</section>

<section class="pg chap" data-name="2.3 · Lépésenként megoldott feladatok">
  <p class="kicker">2.2–2.3, kidolgozott feladatok</p>
  <h2>Einstein-kockák: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Két eltérő kis kocka: $N_A=3, N_B=2, q=4$.</b><br>
      <i>1. lépés (összes eset):</i> együtt $N=5$ oszcillátor, $\Omega(5,4)=\binom{4+5-1}{4}=\binom{8}{4}=70$.<br>
      <i>2. lépés (egyedi képletek):</i> $\Omega_A(3,q_A)=\binom{q_A+2}{q_A}=\frac{(q_A+2)(q_A+1)}{2}$, és $\Omega_B(2,q_B)=\binom{q_B+1}{q_B}=q_B+1$.<br>
      <i>3. lépés (minden $q_A=0\dots4$ sorban):</i>
      $(0,4)\to 1\cdot5=5$; $(1,3)\to 3\cdot4=12$; $(2,2)\to 6\cdot3=18$; $(3,1)\to 10\cdot2=20$; $(4,0)\to 15\cdot1=15$.<br>
      <i>4. lépés (ellenőrzés és eredmény):</i> $5+12+18+20+15=70$. A legvalószínűbb a $(3,1)$ (28,6%), négyszer gyakoribb a $(0,4)$-nél (7,1%).</li>
    <li><b>Hol van a csúcs $N_A=60, N_B=20, q=80$ esetén?</b><br>
      <i>1. lépés (arányos becslés):</i> $A$-ban az oszcillátorok $60/80=3/4$-e van, így $q_A\approx 60$ környékét várjuk.<br>
      <i>2. lépés (pontos számolás):</i> az $N-1$ miatt a pontos maximum $\frac{59}{78}\cdot80=60{,}5\to q_A=61$ (esélye 7,3%). A $(80,0)$ induláshoz képest a csúcs $e^{12{,}76}\approx 3{,}5\times10^5$-ször gyakoribb.</li>
  </ol>
  <p class="takeaway"><b>Kis N-nél látszik az N−1</b>A pontos csúcs az $N_A-1$ és $N_B-1$ arányát követi; nagy rendszernél a $-1$ elhanyagolható.</p>
  <span class="folio">44</span>
</section>

<section class="pg chap" data-name="2.4 · Miért akad el a számológép?">
  <p class="kicker">2.4, nagy számok</p>
  <h2>Miért akad el a számológép?</h2>
  <p class="dropcap">Egy valódi fémkockában $N\approx10^{23}$ oszcillátor rezeg. Ha ezt beírod a $\binom{q+N-1}{q}$ képletbe, semmilyen számológép nem bírja ki: már $171!$ túlcsordul. A fizikus itt három teljesen különböző nagyságrendet különít el.</p>
  <table class="mtab">
    <tr><th>Kategória</th><th>Méret</th><th>Ha szorzod / növeled</th></tr>
    <tr><td>normál</td><td>$1\text{–}1000$</td><td>minden változás számít</td></tr>
    <tr><td>nagy</td><td>$10^{23}$</td><td>$+1$ eltűnik, $\times 2$ még számít</td></tr>
    <tr><td>nagyon nagy</td><td>$10^{10^{23}}$</td><td>még $\times 10^{23}$ sem látszik</td></tr>
  </table>
  <figure class="fig">${lnTeglalap}<figcaption>A trükk: a szorzatból logaritmussal összeg lesz, az összeg pedig téglalapok területe az y = ln x görbe alatt.</figcaption></figure>
  <p>A faktoriális szorzat: $N!=1\cdot2\cdot3\cdots N$. Hogy ne kelljen elképesztően nagy számokkal szorozni, vegyük a természetes logaritmusát — a szorzatból egyszerű összeg lesz:</p>
  <div class="formula">$$\ln N! = \ln 1 + \ln 2 + \ln 3 + \cdots + \ln N = \sum_{k=1}^{N}\ln k$$</div>
  <p class="takeaway"><b>A következő lépés kulcsa</b>A fenti ábrán a téglalapok összterülete majdnem megegyezik a $\ln x$ görbe alatti területtel — azt pedig már integrálni tudjuk.</p>
  <span class="folio">45</span>
</section>

<section class="pg chap" data-name="2.4 · Stirling képletének levezetése">
  <p class="kicker">2.4, Stirling képlete</p>
  <h2>Stirling képletének levezetése</h2>
  <p class="dropcap">Közelítsük az előző lap összegét integrállal: $\ln N!=\sum_{k=1}^{N}\ln k\approx\int_1^N\ln x\,dx$. Számoljuk ki ezt az integrált parciális integrálással ($u=\ln x$, $dv=dx$, így $du=\frac1x dx$, $v=x$):</p>
  <div class="formula">$$\int_1^N \ln x\,dx = \bigl[x\ln x - x\bigr]_1^N = N\ln N - N + 1$$</div>
  <figure class="fig">${stirlingLev}<figcaption>Balra a téglalapok túllógó háromszögei adják a ½ ln N korrekciót. Jobbra a hiba 100-nál már 1% alatt van.</figcaption></figure>
  <p>Honnan jön a hiányzó különbség? Nézd meg a bal oldali ábrát! Minden $[k, k+1]$ lépésnél a felső téglalap egy kis háromszöggel a $\ln x$ görbe fölé nyúlik. A háromszög alapja $1$, magassága $\ln(k+1)-\ln k$, területe a fele. Összeadva $k=1$-től $N-1$-ig a tagok teleszkopikusan kiejtik egymást, és marad $\tfrac12\ln N$!</p>
  <p>Ha a görbe hajlását is pontosan figyelembe vesszük, az $+1$ helyére $\tfrac12\ln(2\pi)\approx0{,}919$ kerül. Visszaemelve $e$ hatványára megkapjuk <i>Stirling képletét</i>:</p>
  <div class="formula">$$\ln N!\approx N\ln N - N + \frac{1}{2}\ln(2\pi N),\qquad N!\approx N^N e^{-N}\sqrt{2\pi N}$$</div>
  <p class="takeaway"><b>Melyik alak kell?</b>Ha magát $N!$-t keresed, kell a $\sqrt{2\pi N}$ (már $N=10$-nél 0,83% a hiba). Ha csak $\ln N!$ kell $N=10^{23}$-ra, elég az $N\ln N-N$.</p>
  <span class="folio">46</span>
</section>

<section class="pg chap" data-name="2.4 · Stirling a nagy Einstein-szilárdtesten">
  <p class="kicker">2.4, alkalmazás</p>
  <h2>A nagy Einstein-szilárdtest képlete</h2>
  <p class="dropcap">Most alkalmazzuk Stirling képletét a 41. lap $\Omega(N,q)=\frac{(q+N-1)!}{q!(N-1)!}$ formulájára. Nagy $N, q$ esetén a $-1$ elhanyagolható; vegyük a logaritmust, és írjuk be $\ln M!\approx M\ln M-M$-et mindhárom faktoriálisba:</p>
  <div class="formula">$$\begin{aligned}\ln\Omega &\approx (q+N)\ln(q+N)-(q+N)-(q\ln q-q)\\ &\quad -(N\ln N-N) = (q+N)\ln(q+N)-q\ln q-N\ln N\end{aligned}$$</div>
  <p>A lineáris $-q-N+q+N$ tagok pontosan kiesnek! Nézzük meg a <b>magas hőmérsékletű ($q\gg N$)</b> esetet. Emeljük ki $q$-t az első logaritmusból: $\ln(q+N)=\ln q+\ln(1+N/q)$. Mivel $N/q$ kicsi, $\ln(1+N/q)\approx N/q$:</p>
  <div class="formula">$$\begin{aligned}\ln\Omega &\approx (q+N)\left(\ln q+\frac{N}{q}\right)-q\ln q-N\ln N\\ &\approx N\ln\frac{q}{N}+N = N\ln\frac{eq}{N}\end{aligned}$$</div>
  <figure class="fig">${einstHatar}<figcaption>N = 50 oszcillátorra a pontos görbe, mellette a kis-q és a nagy-q határeset: saját tartományában mindkettő simul rá.</figcaption></figure>
  <p>Így $q\gg N$-nél $\Omega(N,q)\approx(eq/N)^N$. Mivel a fenti képlet szimmetrikus $q$-ban és $N$-ben, <b>alacsony energián ($q\ll N$)</b> csak fel kell cserélni a két betűt: $\Omega(N,q)\approx(eN/q)^q$.</p>
  <span class="folio">47</span>
</section>

<section class="pg chap" data-name="2.4 · Miért borotvaéles a csúcs?">
  <p class="kicker">2.4, a Gauss-csúcs levezetése</p>
  <h2>Miért borotvaéles a csúcs?</h2>
  <p class="dropcap">Vegyünk két egyforma, nagy Einstein-kockát ($N_A=N_B=N$, $q\gg N$), és nézzük meg, mennyire esik le $\Omega_{\text{össz}}$, ha az energia $x$-szel elmozdul a fele-fele egyensúlytól: $q_A=q/2+x$ és $q_B=q/2-x$.</p>
  <p>Írjuk be az előző lap képletét a szorzatba, és vegyük a logaritmusát: $\ln\Omega_{\text{össz}}=N\ln\frac{eq_A}{N}+N\ln\frac{eq_B}{N}$. Emeljük ki mindkettőből $q/2$-t, és jelöljük a relatív eltérést $u=2x/q$-val:</p>
  <div class="formula">$$\begin{aligned}\ln\Omega_{\text{össz}} &= \ln\Omega_{\max}+N\bigl[\ln(1+u)+\ln(1-u)\bigr]\\ &= \ln\Omega_{\max}+N\ln(1-u^2)\end{aligned}$$</div>
  <p>Kis $u$-ra $\ln(1-u^2)\approx -u^2=-4x^2/q^2$. Visszaemelve $e$ hatványára <i>Gauss-görbét</i> kapunk:</p>
  <div class="formula">$$\Omega_{\text{össz}}(x)\approx\Omega_{\max}\,e^{-4Nx^2/q^2},\qquad \sigma=\frac{q}{\sqrt{8N}},\qquad \frac{\sigma}{q}\propto\frac{1}{\sqrt N}$$</div>
  <figure class="fig">${elesseg}<figcaption>Pontos multiplicitás q = 2N esetén. Tízszeres méretnél a csúcs gyök-tízszer keskenyebb lesz.</figcaption></figure>
  <p class="takeaway"><b>A levezetés jutalma</b>Az $x^2$ előtti szorzóban ott áll az $N$: minél több atom van, annál meredekebben szakad le a görbe a csúcstól.</p>
  <span class="folio">48</span>
</section>

<section class="pg chap" data-name="2.4 · Mit jelent 1/√N a valódi világban?">
  <p class="kicker">2.4, nagyságrendek</p>
  <h2>Amikor a véletlen törvénnyé válik</h2>
  <p class="dropcap">Az előző lapon levezettük, hogy a relatív energiaszórás $1/\sqrt N$-nel csökken. De mekkora ez a szám valójában egy apró rácstól egy valódi fémkockáig?</p>
  <figure class="fig">${skalar}<figcaption>Minden százszoros méretnövekedés pontosan tizedére vágja a relatív kilengést (σ/q, q ≫ N esetben).</figcaption></figure>
  <table class="mtab">
    <tr><th>Oszcillátorok ($N$)</th><th>Relatív szórás ($\sigma/q$)</th><th>1%-os kilengés súlya ($\Omega/\Omega_{\max}$)</th></tr>
    <tr><td>$10$</td><td class="n">11,2%</td><td class="n">$0{,}996$ (mindennapos)</td></tr>
    <tr><td>$100$</td><td class="n">3,5%</td><td class="n">$0{,}96$ (gyakori)</td></tr>
    <tr><td>$10^4$</td><td class="n">0,35%</td><td class="n">$e^{-4}\approx 0{,}018$ (ritka)</td></tr>
    <tr><td>$10^{10}$</td><td class="n">$3{,}5\times10^{-6}$</td><td class="n">$e^{-4\cdot10^6}$ (reménytelen)</td></tr>
    <tr><td>$10^{20}$</td><td class="n">$3{,}5\times10^{-11}$</td><td class="n">$e^{-4\cdot10^{16}}$ (soha)</td></tr>
  </table>
  <p>Látod a fordulatot? Tíz atomnál az energia vadul lötyög. Tízezernél egy 1%-os kilengés még megfigyelhető. Egy valódi fémkockában ($N\sim10^{20}$–$10^{23}$) viszont már a harmincmilliárdod résznyi eltérés is elképzelhetetlenül ritka.</p>
  <p class="takeaway"><b>Ezért működik a termodinamika</b>A második főtétel statisztikai állítás, de nagy $N$-nél a csúcs olyan vékony, hogy a kivétel sosem fordul elő.</p>
  <span class="folio">49</span>
</section>

<section class="pg chap" data-name="2.4 · Lépésenként megoldott feladatok">
  <p class="kicker">2.4, kidolgozott feladatok</p>
  <h2>Stirling és nagy kockák: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Mennyire pontos Stirling képlete $20!$-ra?</b><br>
      <i>1. lépés (behelyettesítés):</i> $20!\approx 20^{20}\,e^{-20}\,\sqrt{2\pi\cdot20}$.<br>
      <i>2. lépés (külön tényezők):</i> $20^{20}=1{,}0486\times10^{26}$, $e^{-20}=2{,}0612\times10^{-9}$, $\sqrt{40\pi}=11{,}210$.<br>
      <i>3. lépés (szorzás és összevetés):</i> a szorzat $2{,}4228\times10^{18}$. A pontos érték $20!=2{,}4329\times10^{18}$ — a relatív hiba már 20-nál is csak $0{,}42\%$!</li>
    <li><b>Egy nagy Einstein-kocka ($N=10^{23}, q=10^{25}$) multiplicitása és kilengése.</b><br>
      <i>1. lépés (ellenőrzés):</i> $q/N=100\gg 1$, tehát a 47. lap nagy energiás képlete alkalmazható.<br>
      <i>2. lépés ($\ln\Omega$):</i> $\ln\Omega\approx N\ln(eq/N)=10^{23}\cdot\ln(100\,e)=10^{23}\cdot(4{,}605+1)=5{,}605\times10^{23}$.<br>
      <i>3. lépés (relatív szórás két ilyen kocka között):</i> $\sigma/q=1/\sqrt{8\cdot10^{23}}=1{,}12\times10^{-12}$, vagyis alig egy billiomod rész.</li>
  </ol>
  <p class="takeaway"><b>Mikor elég az egyszerű alak?</b>A 2. feladatban $\ln\Omega\sim10^{23}$; a $\frac12\ln(2\pi N)\approx27$ tag ehhez képest huszonegy tizedesjeggyel arrébb van.</p>
  <span class="folio">50</span>
</section>

<section class="pg chap" data-name="2.5 · A fázistér és a kvantumcella">
  <p class="kicker">2.5, az ideális gáz</p>
  <h2>Fázistér: számolás folytonos térben</h2>
  <p class="dropcap">A szilárd test atomjai rácspontokon ültek, az energiaadagok egészek voltak. De egy gáz molekulája szabadon repked a $V$ térfogatú dobozban, tetszőleges helyen és sebességgel. Hogyan lesz ebből megszámolható $\Omega$?</p>
  <figure class="fig">${faziscell}<figcaption>Balra egy 1D részecske fázissíkja h területű cellákra osztva. Jobbra 3D-ben a kétszeres térfogat 2ᴺ-szeresére növeli a helyeket.</figcaption></figure>
  <p>A kulcs a <i>fázistér</i>. Egy egydimenziós részecske állapotát két szám adja meg: a helye ($x$) és a lendülete ($p=mv$). A klasszikus fizikában a pontok száma végtelen lenne, de a kvantummechanika (állóhullámok egy dobozban, illetve a határozatlansági reláció) egyetlen állapotnak $\Delta x\,\Delta p=h$ területű cellát jelöl ki, ahol $h=6{,}626\times10^{-34}\;\text{J}\cdot\text{s}$ a Planck-állandó.</p>
  <p>Három dimenzióban minden irányra jut egy $h$, így egy molekula cellamérete $h^3$. A lehetséges állapotok száma tehát a rendelkezésre álló helytér ($V$) és impulzustér ($V_p$) szorzata osztva $h^3$-nal:</p>
  <div class="formula">$$\Omega_1 = \frac{V\cdot V_p}{h^3},\qquad N\text{ részecskére: }\Omega\propto \frac{V^N\,V_p(N)}{h^{3N}}$$</div>
  <p class="takeaway"><b>A térfogat hatása azonnal látszik</b>Ha a dobozt megduplázod, mind az $N$ molekula kétszer annyi helycellát kap: $100$ részecskénél ez $2^{100}\approx1{,}27\times10^{30}$-szoros növekedés.</p>
  <span class="folio">51</span>
</section>

<section class="pg chap" data-name="2.5 · A 3N-dimenziós impulzusgömb">
  <p class="kicker">2.5, az impulzustér</p>
  <h2>A 3N-dimenziós impulzusgömb</h2>
  <p class="dropcap">A helytér egyszerű volt ($V^N$). De mekkora az impulzustér ($V_p$), ha a gáz összes mozgási energiája rögzített $U$? Írjuk fel az energiát az $N$ egyatomos molekula $3N$ lendület-összetevőjével:</p>
  <div class="formula">$$U = \sum_{i=1}^{3N}\frac{p_i^2}{2m} \quad\Longrightarrow\quad p_1^2+p_2^2+\cdots+p_{3N}^2 = 2mU$$</div>
  <figure class="fig">${impGomb}<figcaption>Balra d = 2 esetén a képlet kört ad, jobbra d = 3-nál gömbhéjat. 3N dimenzióban ugyanennek a sugara r = √(2mU).</figcaption></figure>
  <p>Ez egy $d=3N$ dimenziós gömb egyenlete, amelynek a sugara $r=\sqrt{2mU}$. Mivel az energia csak egy nagyon vékony héjon belül rögzített, a megengedett lendületállapotok ezen a gömbfelületen ülnek.</p>
  <p>Egy $d$ dimenziós, $r$ sugarú gömb felülete $A_d=\frac{2\pi^{d/2}}{(d/2-1)!}\,r^{d-1}$. Ellenőrizd ismert esetekben: $d=2$-re $\frac{2\pi^1}{0!}r=2\pi r$ (kör kerülete); $d=3$-ra $\frac{2\pi^{3/2}}{(1/2)!}r^2=4\pi r^2$ (mert $(1/2)!=\sqrt\pi/2$, gömb felszíne)!</p>
  <p>Beírva $d=3N$-et és $r=\sqrt{2mU}$-t (és nagy $N$-nél a $-1$-et elhagyva), az impulzustér pontosan $U^{3N/2}$-vel arányos: minden energia-növelés a $3N/2$-edik hatványon tágítja az impulzusgömböt.</p>
  <span class="folio">52</span>
</section>

<section class="pg chap" data-name="2.5 · Az 1/N! osztó és két kölcsönható gáz">
  <p class="kicker">2.5, a teljes gázképlet</p>
  <h2>Azonos molekulák és két gáz egyensúlya</h2>
  <p class="dropcap">Egy fontos tényező még hiányzik. Ha két azonos héliumatom helyét és sebességét felcseréled, az pontosan ugyanaz a fizikai mikroállapot. Mivel $N$ azonos részecske $N!$-féleképpen cserélhető fel, az eddigi eredményt el kell osztanunk $N!$-sal.</p>
  <div class="formula">$$\Omega(N,V,U)=\frac{1}{N!}\,\frac{V^N}{h^{3N}}\,\frac{\pi^{3N/2}}{(3N/2)!}\,(2mU)^{3N/2}$$</div>
  <figure class="fig">${ketGaz}<figcaption>Két gáz mozgó dugattyúval (60 és 40 molekula): a multiplicitás csúcsa pontosan 60–40%-os térfogatnál áll be.</figcaption></figure>
  <p>Ez az egyatomos ideális gáz teljes multiplicitása. Látod benne a négy építőelemet? $1/N!$ az azonosságért, $V^N/h^{3N}$ a helycellákért, a $\pi$-s tört a $3N$-dimenziós gömbért, $(2mU)^{3N/2}$ pedig az energiáért.</p>
  <p>Mi történik, ha két gáztartályt ($N_A, N_B$) egy szabadon mozgó dugattyú választ el, közös $V_{\text{össz}}=V_A+V_B$ térfogattal? A szorzatban a térfogatfüggés $V_A^{N_A} V_B^{N_B}$, amely éles csúcsot ad $V_A/N_A=V_B/N_B$-nél — vagyis amikor a két oldalon egyenlő a sűrűség (és azonos $T$-nél a nyomás)!</p>
  <p class="takeaway"><b>A képlet ereje</b>Ugyanaz a multiplicitás-elv adja meg a hőmérséklet-kiegyenlítődést ($U$) és a nyomás-kiegyenlítődést <span style="white-space:nowrap">($V$)</span> is.</p>
  <span class="folio">53</span>
</section>

<section class="pg chap" data-name="2.5 · Lépésenként megoldott feladatok">
  <p class="kicker">2.5, kidolgozott feladatok</p>
  <h2>Ideális gáz multiplicitása: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>Egy $N=100$ molekulás gáz térfogata duplázódik ($2V$), energiája $1{,}5$-szeresére nő ($1{,}5U$). Hányszorosára nő $\Omega$?</b><br>
      <i>1. lépés (arány felírása):</i> az 53. lap képletéből $N, m, h$ kiesik, csak a térfogat- és energiatag marad: $\frac{\Omega_2}{\Omega_1}=\left(\frac{V_2}{V_1}\right)^N\left(\frac{U_2}{U_1}\right)^{3N/2}$.<br>
      <i>2. lépés (behelyettesítés $N=100$-zal):</i> $2^{100}\cdot 1{,}5^{150}$.<br>
      <i>3. lépés (kiszámolás):</i> $2^{100}=1{,}268\times10^{30}$ és $1{,}5^{150}=2{,}592\times10^{26}$. A szorzat $3{,}29\times10^{56}$-szoros növekedés!</li>
    <li><b>Két gáz mozgó fallal ($N_A=60, N_B=40$, $V_{\text{össz}}=10\;\text{l}$). Hol maximális $\Omega_A\Omega_B$?</b><br>
      <i>1. lépés (logaritmus):</i> könnyebb $\ln(V_A^{N_A}(V_{\text{össz}}-V_A)^{N_B})=N_A\ln V_A+N_B\ln(V_{\text{össz}}-V_A)$ maximumát keresni.<br>
      <i>2. lépés (deriválás $V_A$ szerint, $=0$):</i> $\frac{N_A}{V_A}-\frac{N_B}{V_{\text{össz}}-V_A}=0\;\Rightarrow\;\frac{N_A}{V_A}=\frac{N_B}{V_B}$.<br>
      <i>3. lépés (behelyettesítés):</i> $V_A=10\cdot\frac{60}{100}=6{,}0\;\text{l}$, és $V_B=4{,}0\;\text{l}$.</li>
  </ol>
  <p class="takeaway"><b>Aránynál kiesik a bonyolult eleje</b>Amikor két állapotot vetsz össze, szinte mindig elég a $V^N U^{3N/2}$ arányt figyelni.</p>
  <span class="folio">54</span>
</section>

<section class="pg chap" data-name="2.6 · Az entrópia definíciója">
  <p class="kicker">2.6, az entrópia</p>
  <h2>Miért pont a logaritmus?</h2>
  <p class="dropcap">Az eddigi számolásokban folyton felbukkant egy gond: $\Omega$ kezelhetetlenül nagy ($10^{10^{23}}$), és két rendszernél összeszorzódik. Ha vesszük a természetes logaritmusát és megszorozzuk a Boltzmann-állandóval ($k$), minden kisimul. Ez az <i>entrópia</i>.</p>
  <div class="formula">$$S \equiv k\ln\Omega,\qquad S_{\text{össz}} = k\ln(\Omega_A\Omega_B) = S_A + S_B$$</div>
  <figure class="fig">${entropia}<figcaption>Ugyanaz a 240+160 oszcillátoros rendszer. A logaritmus kisimítja a tűhegyes csúcsot, de a maximum helye változatlan.</figcaption></figure>
  <p>Három előny egy lépésben. Első: az összetett rendszer entrópiája egyszerűen a részek összege. Második: a számok hétköznapi méretűek lesznek — az 50. lap $N=10^{23}, q=10^{25}$ Einstein-kockájánál $S=1{,}381\times10^{-23}\cdot5{,}605\times10^{23}=7{,}74\;\text{J/K}$. Összevetésül egy 52 lapos kártyapakli megkeverése ($\ln 52!=156{,}4$) csak $2{,}16\times10^{-21}\;\text{J/K}$.</p>
  <p>Harmadik: a logaritmus szigorúan növekvő függvény, tehát a legnagyobb $\Omega$ egyben a legnagyobb $S$. Innen kapja rövid alakját a <i>második főtétel</i>: egy elszigetelt rendszer entrópiája nem csökken.</p>
  <p class="takeaway"><b>A lapos görbe ne tévesszen meg</b>A jobb oldali ív szelídnek látszik, de ha $S$ akár $100k$-val kisebb a csúcsnál, az $e^{-100}\approx10^{-43}$-szoros esélyt jelent.</p>
  <span class="folio">55</span>
</section>

<section class="pg chap" data-name="2.6 · Mit jelent a „rendetlenség”?">
  <p class="kicker">2.6, gyakori tévhitek</p>
  <h2>Mit jelent — és mit nem — a „rendetlenség”?</h2>
  <p class="dropcap">Gyakran hallani, hogy az entrópia „a rendetlenség mértéke”. Ez képszerű, de könnyen félrevisz, mert az emberi szem a nagy formákat látja, az entrópia viszont a mikroszkopikus elrendezések számát méri.</p>
  <figure class="fig">${rendetlen}<figcaption>Balra a zúzott jég szemre kuszább, mégis kisebb az entrópiája. Jobbra a hűtőgép helyben csökkenti S-t, de kint többet termel.</figcaption></figure>
  <p>Tegyél egy pohárba zúzott jeget, mellé egy másikba ugyanannyi vizet. Szemre a jégdarabok kupaca rendetlenebb, a nyugodt víz „rendezett”. A valóság pontosan fordított: a jégben az atomok rácsba vannak zárva, a folyékony vízben szabadon mozognak és fordulnak, így a víznek sokkal több mikroállapota, tehát nagyobb entrópiája van.</p>
  <p>A másik gyakori félreértés: „semmiben sem csökkenhet az entrópia”. Dehogynem — egy hűtőgép belsejében vagy egy fagyó vízcseppben csökken az entrópia, mert a rendszer <i>nem elszigetelt</i>. A hűtő hátulján kiadott hő viszont több entrópiát teremt a konyhában, mint amennyit bent elvett, így az összeg ($\Delta S_{\text{össz}}$) pozitív marad.</p>
  <p class="takeaway"><b>Pontosabb szó</b>Ha bizonytalan vagy, „rendetlenség” helyett mindig arra gondolj: hányféleképpen rendezhető el az energia és az anyag.</p>
  <span class="folio">56</span>
</section>

<section class="pg chap" data-name="2.6 · A Sackur–Tetrode-egyenlet levezetése">
  <p class="kicker">2.6, levezetés</p>
  <h2>A Sackur–Tetrode-egyenlet levezetése</h2>
  <p class="dropcap">Vezessük le az egyatomos ideális gáz pontos entrópiáját az 53. lap multiplicitásából: $\Omega=\frac{1}{N!}\frac{V^N}{h^{3N}}\frac{\pi^{3N/2}}{(3N/2)!}(2mU)^{3N/2}$. Vegyük a logaritmusát, és írjuk szét szorzatból összegre:</p>
  <p><b>1. lépés (Stirling a két faktoriálisra):</b> $\ln N!\approx N\ln N-N$ és $\ln(3N/2)!\approx \frac{3N}{2}\ln\frac{3N}{2}-\frac{3N}{2}$. Mivel mindkettő a nevezőben áll, előjelet váltanak, így a lineáris tagok összege $+N+\frac{3}{2}N=+\frac{5}{2}N$!</p>
  <p><b>2. lépés (minden más egyetlen logaritmusba):</b> minden maradék tagnak $N$ az együtthatója: $N\ln V - N\ln N + \frac{3N}{2}\ln(2\pi m U) - 3N\ln h - \frac{3N}{2}\ln\frac{3N}{2}$. Összevonva és $k$-val szorozva megkapjuk a <i>Sackur–Tetrode-egyenletet</i>:</p>
  <div class="formula">$$S = Nk\left[\ln\left(\frac{V}{N}\left(\frac{4\pi m U}{3 N h^2}\right)^{3/2}\right)+\frac{5}{2}\right]$$</div>
  <p><b>Hol érvényes?</b> Egyatomos, ritka, elég meleg ideális gázra. Ha $U\to 0$ (abszolút nulla közelében), a logaritmus belseje 1 alá esne és $S$ negatívvá válna — ez jelzi, hogy ott már elromlik a klasszikus közelítés, és kvantumstatisztika kell (7. fejezet).</p>
  <p class="takeaway"><b>A +5/2 eredete</b>Nem misztikus állandó: $+1$ az $1/N!$ osztóból, $+3/2$ pedig az impulzusgömb $(3N/2)!$ nevezőjéből jött.</p>
  <span class="folio">57</span>
</section>

<section class="pg chap" data-name="2.6 · Nemesgázok és a szabad tágulás">
  <p class="kicker">2.6, a képlet használata</p>
  <h2>Nemesgázok és a szabad tágulás</h2>
  <p class="dropcap">Nézzük meg, mit ad a Sackur–Tetrode-egyenlet valódi gázokra 20 °C-on (293,15 K) és 1 bar nyomáson ($V=0{,}02437\;\text{m}^3$, $U=\tfrac32 RT=3656\;\text{J}$ egy mólra). Miért nő az entrópia a héliumtól az argonig?</p>
  <figure class="fig">${szabad}<figcaption>Balra a nehezebb atom nagyobb impulzusgömböt kap, ezért nagyobb az entrópiája. Jobbra ΔS a térfogataránnyal.</figcaption></figure>
  <p>A képletben a tömeg ($m$) a számlálóban áll: a tízszer nehezebb argonatom ugyanakkora energiával nagyobb lendületű ($p=\sqrt{2mU}$), ezért több lendületcellát ér el. Így 1 mol hélium $125{,}8$, neon $146{,}0$, argon $154{,}5\;\text{J/K}$.</p>
  <p>Most szakíts át egy válaszfalat, hogy a gáz vákuumba táguljon $V_1$-ről $V_2$-re. Nincs fal, amit toljon ($W=0$), nincs hőközlés ($Q=0$), tehát $U$ és $N$ változatlan. Ha kivonod $S(V_1)$-et $S(V_2)$-ből, a Sackur–Tetrode-képlet összes többi tagja kiesik:</p>
  <div class="formula">$$\Delta S = S(V_2)-S(V_1) = Nk\ln\frac{V_2}{V_1} = nR\ln\frac{V_2}{V_1}$$</div>
  <p class="takeaway"><b>Új entrópia hő nélkül</b>1 mol gáz kétszeres térfogatra tágulva $R\ln 2=5{,}76\;\text{J/K}$, négyszeresre $11{,}53\;\text{J/K}$ entrópiát termel.</p>
  <span class="folio">58</span>
</section>

<section class="pg chap" data-name="2.6 · A keveredési entrópia levezetése">
  <p class="kicker">2.6, keveredés</p>
  <h2>Keveredési entrópia: levezetés</h2>
  <p class="dropcap">Két kamrában, azonos hőmérsékleten és nyomáson két különböző gáz ül: balra $N_A$ molekula ($V_A$ térfogatban), jobbra $N_B$ molekula ($V_B$-ben). Húzd ki a válaszfalat. Mi történik az entrópiával?</p>
  <figure class="fig">${kever}<figcaption>Balra argon és neon összekeveredik. Jobbra 1 mol keverék entrópiája: 50–50%-nál csúcs (5,76 J/K), levegőnél 4,27 J/K.</figcaption></figure>
  <p>Ideális gázban a molekulák nem hatnak egymásra, így a válaszfal eltűnése pontosan olyan, mintha mindkét gáz külön-külön szabadon tágulna a teljes $V=V_A+V_B$ térfogatra. Alkalmazzuk mindkettőre az előző lap képletét, és adjuk össze:</p>
  <div class="formula">$$\Delta S_{\text{kev}} = N_A k\ln\frac{V_A+V_B}{V_A} + N_B k\ln\frac{V_A+V_B}{V_B}$$</div>
  <p>Mivel a nyomás és a hőmérséklet azonos volt, a térfogatok aránya megegyezik a mólarányokkal: $V_A/V=x$ és $V_B/V=1-x$. Átfordítva a törteket ($\ln(1/x)=-\ln x$) megkapjuk az általános képletet; $1+1\;\text{mol}$ esetén ez $2R\ln 2=11{,}53\;\text{J/K}$:</p>
  <div class="formula">$$\Delta S_{\text{kev}} = -nR\bigl[x\ln x + (1-x)\ln(1-x)\bigr]$$</div>
  <span class="folio">59</span>
</section>

<section class="pg chap" data-name="2.6 · A Gibbs-paradoxon">
  <p class="kicker">2.6, a Gibbs-paradoxon</p>
  <h2>Miért volt életbevágó az 1/N!?</h2>
  <p class="dropcap">Most ismételd meg az előző kísérletet úgy, hogy a válaszfal mindkét oldalán <i>ugyanolyan</i> gáz van: balra 1 mol argon, jobbra 1 mol argon, azonos $T$-n és $P$-n. Húzd ki a falat. Fizikailag semmi sem történt, tehát $\Delta S=0$ kell legyen.</p>
  <figure class="fig">${gibbs}<figcaption>Azonos gáznál az 1/N! osztó biztosítja, hogy kétszer annyi gáz pontosan kétszer akkora entrópiájú legyen (extenzív).</figcaption></figure>
  <p>Ellenőrizzük az 57. lap Sackur–Tetrode-képletével! A fal kihúzása után a rendszer egyszerre $2N$ molekula, $2V$ térfogatban, $2U$ energiával. Nézd meg a logaritmus belsejét: a $\frac{2V}{2N}=\frac{V}{N}$ és a $\frac{2U}{2N}=\frac{U}{N}$ hányadosban minden 2-es kiesik! Így $S(2N,2V,2U)=2S(N,V,U)$, tehát $\Delta S=2S-2S=0$.</p>
  <p>De mi lett volna, ha az 53. lapon elhagytuk volna az $1/N!$ osztót? Akkor a logaritmusban $V/N$ helyett sima $V$ állt volna, így $S(2N,2V,2U)-2S(N,V,U)=+2Nk\ln 2$ jött volna ki — mintha egy puszta válaszfal betolása csökkenthetné az entrópiát! Ez a híres <i>Gibbs-paradoxon</i>.</p>
  <p class="takeaway"><b>Kvantumfizika a hőtanban</b>Az $1/N!$ nem ügyeskedés: a természetben az azonos részecskék valóban megkülönböztethetetlenek.</p>
  <span class="folio">60</span>
</section>

<section class="pg chap" data-name="2.6 · Visszafordítható és visszafordíthatatlan">
  <p class="kicker">2.6, a folyamatok iránya</p>
  <h2>Visszafordítható és visszafordíthatatlan</h2>
  <p class="dropcap">A második főtétel két éles csoportra osztja a folyamatokat. Ha a folyamat során új entrópia keletkezik ($\Delta S_{\text{össz}}\gt0$), akkor magától nem tud visszafelé lejátszódni: <i>irreverzibilis</i>. Ha az összentrópia változatlan ($\Delta S_{\text{össz}}=0$), akkor <i>reverzibilis</i>.</p>
  <figure class="fig">${irrev}<figcaption>Balra végtelenül lassú, súrlódásmentes mozgás (ideális határ). Jobbra valódi folyamatok: itt mindig születik új entrópia.</figcaption></figure>
  <p>Lassú, egyensúlyi állapotokon át vezető, súrlódásmentes összenyomásnál nem keletkezik új entrópia. Amint viszont hirtelen nyitsz ki egy szelepet (szabad tágulás), súrlódással kevered a gázt, vagy véges hőmérséklet-ugráson át vezetsz hőt, a folyamat visszafordíthatatlanná válik.</p>
  <p>James Clerk Maxwell 1867-ben elképzelt egy parányi lényt (<i>Maxwell démona</i>), amely csak a gyors molekulákat engedi át egy ajtón, így hűtené az egyik oldalt a másik rovására. Miért nem sérti ez a második főtételt? Mert a démonnak mérnie, tárolnia, majd törölnie kell az adatot a memóriájából — és az információ törlése legalább annyi entrópiát termel, mint amennyit az ajtóval megspórolna.</p>
  <p class="takeaway"><b>Mire jó a reverzibilis határeset?</b>A valóságban minden irreverzibilis, de a reverzibilis folyamat adja meg a legjobb elérhető teljesítményt.</p>
  <span class="folio">61</span>
</section>

<section class="pg chap" data-name="2.6 · Lépésenként megoldott feladatok">
  <p class="kicker">2.6, kidolgozott feladatok</p>
  <h2>Entrópia és keveredés: lépésről lépésre</h2>
  <ol class="steps">
    <li><b>1 mol neon ($M=20{,}18\;\text{g/mol}$) entrópiája 20 °C-on, 1 bar-on, majd 4× szabad tágulása.</b><br>
      <i>1. lépés (egy atomra jutó adatok):</i> $m=M/N_A=3{,}351\times10^{-26}\;\text{kg}$, $V/N=kT/P=4{,}047\times10^{-26}\;\text{m}^3$, $U/N=\frac32 kT=6{,}071\times10^{-21}\;\text{J}$.<br>
      <i>2. lépés (Sackur–Tetrode belseje):</i> $\frac{4\pi m(U/N)}{3h^2}=1{,}941\times10^{21}\;\text{m}^{-2}$, ennek $3/2$-edik hatványa $8{,}55\times10^{31}\;\text{m}^{-3}$, szorozva $V/N$-nel: $3{,}46\times10^6$.<br>
      <i>3. lépés (entrópia és tágulás):</i> $S_0=R\cdot(\ln(3{,}46\times10^6)+2{,}5)=8{,}314\cdot17{,}56=146{,}0\;\text{J/K}$. Négyszeres szabad tágulásnál $\Delta S=R\ln 4=11{,}53\;\text{J/K}$, így a végérték $157{,}5\;\text{J/K}$.</li>
    <li><b>1 mol levegő-arányú keverék (79% $\text{N}_2$, 21% $\text{O}_2$) keveredési entrópiája.</b><br>
      <i>1. lépés (behelyettesítés az 59. lap képletébe):</i> $x=0{,}21$, $1-x=0{,}79$, $n=1\;\text{mol}$.<br>
      <i>2. lépés (logaritmusok):</i> $0{,}21\ln 0{,}21=-0{,}3277$ és $0{,}79\ln 0{,}79=-0{,}1862$; összegük $-0{,}5139$.<br>
      <i>3. lépés (szorzás $R$-rel):</i> $\Delta S_{\text{kev}}=-8{,}314\cdot(-0{,}5139)=4{,}27\;\text{J/K}$.</li>
  </ol>
  <p class="takeaway"><b>Számolási tipp</b>A Sackur–Tetrode-képletben mindig $V/N$ és $U/N$ alakban számolj — így $10^{23}$-as számok helyett kezelhető mennyiségeket kapsz.</p>
  <span class="folio">62</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Hol születik entrópia?">
  <p class="kicker">2.6, mérnöki kitérő</p>
  <h2>Hol születik entrópia a gépekben?</h2>
  <p class="dropcap">A tervező számára az új entrópia nem elvont szám, hanem elveszett munkalehetőség. Mindenütt ott keletkezik, ahol egy különbséget (nyomást, hőmérsékletet, összetételt) hagysz munka nélkül kiegyenlítődni.</p>
  <figure class="fig">${mernok}<figcaption>Balra egy fojtószelepen 1 mol gáz nyomásesésének entrópiája. Jobbra összehasonlítás a keveredési entrópiákkal.</figcaption></figure>
  <table class="mtab">
    <tr><th>Hol történik?</th><th>Mi vész el?</th><th>Számolt ΔS (1 mol)</th></tr>
    <tr><td>fojtószelep (5 → 1 bar)</td><td>a gáz munka nélkül tágul</td><td class="n">13,4 J/K</td></tr>
    <tr><td>két gáz keveredése (1+1)</td><td>a szétválasztásnak ára lesz</td><td class="n">11,5 J/K</td></tr>
    <tr><td>levegő (79% / 21%)</td><td>ennyit kell elvenni szétválasztáskor</td><td class="n">4,27 J/K</td></tr>
  </table>
  <p>Ha egy nagy nyomású gázvezetéken fojtószeleppel ejted le a nyomást 5 bar-ról 1 bar-ra, az ideális gáz energiája nem változik, de $R\ln 5=13{,}38\;\text{J/K}$ entrópia születik mólonként. Ha ugyanezt a nyomásesést egy turbinára (expanderre) engeded, hasznos munkát kapsz helyette.</p>
  <p class="takeaway"><b>A veszteség térképe</b>Gyenge hatásfokú gépnél keresd a nagy ugrásokat: fojtószelepet, felesleges keverést és túl nagy $\Delta T$-jű hőcserélőt.</p>
  <span class="folio">63</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Kidolgozott feladat">
  <p class="kicker">2.6, mérnöki feladat</p>
  <h2>Két üzem entrópia-mérlege</h2>
  <ol class="steps">
    <li><b>Gázvezeték fojtószelepe: $\dot n=10\;\text{mol/s}$ ideális gáz, 5 bar → 1 bar.</b><br>
      <i>1. lépés (egy mól entrópiatermelése):</i> a hőmérséklet nagyjából változatlan, így a térfogatarány $V_2/V_1=P_1/P_2=5$. Egy mólra $\Delta S=R\ln 5=8{,}314\cdot1{,}6094=13{,}38\;\text{J/K}$.<br>
      <i>2. lépés (másodpercenkénti entrópiatermelés):</i> $\dot S=\dot n\,\Delta S=10\cdot13{,}38=133{,}8\;\text{W/K}$.<br>
      <i>3. lépés (mit mond ez?):</i> minden egyes másodpercben ennyi entrópia keletkezik munka nélkül; a 3. fejezetben megmutatjuk, hogy $T$-vel szorozva ez közvetlenül wattban elveszett teljesítményt jelent.</li>
    <li><b>Légelválasztó üzem: $\dot n=50\;\text{mol/s}$ levegő (79% $\text{N}_2$, 21% $\text{O}_2$) szétválasztása.</b><br>
      <i>1. lépés (egy mól szétválasztása):</i> a 62. lap alapján a keverék entrópiája $4{,}27\;\text{J/K}$-nel nagyobb a tiszta gázokénál, tehát mólonként ennyit kell elvenni tőle.<br>
      <i>2. lépés (teljes üzem):</i> $\dot S_{\min}=50\cdot4{,}27=213{,}7\;\text{W/K}$. A második főtétel miatt legalább ennyi entrópiát le kell adni a környezetbe — ennél kevesebb veszteséggel semmilyen eljárás sem tudja szétválasztani a levegőt.</li>
  </ol>
  <p class="takeaway"><b>Az alsó korlát ereje</b>A második főtétel még a gép tervrajza előtt megmondja, mi az a fizikai határ, amely alá nem lehet menni.</p>
  <span class="folio">64</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · A két kocka egyben">
  <p class="kicker">2. fejezet, összekötő feladat</p>
  <h2>A fejezet eszközei egyetlen feladatban</h2>
  <p class="dropcap">Tegyünk össze két egyforma, $N_A=N_B=100$ oszcillátoros Einstein-kockát, $q=100$ energiaadaggal, amelyek eleinte mind $A$-ban vannak. Számoljuk ki lépésről lépésre, mennyi entrópia születik, mire beáll a fele-fele egyensúly — előbb pontosan, aztán Stirlinggel!</p>
  <ol class="steps">
    <li><b>Kezdőállapot $(100, 0)$:</b> $B$-ben nincs energia ($\Omega_B=1$), $A$-ban $\Omega_A=\binom{199}{100}$. Logaritmusa pontosan $\ln\Omega_{\text{kezd}}=135{,}06$. Stirlinggel ($\ln\Omega\approx 200\ln 200-100\ln 100-100\ln 100=200\ln 2$): $138{,}63$.</li>
    <li><b>Egyensúly $(50, 50)$:</b> mindkét kockában $\binom{149}{50}$ eset van, összesen $\ln\Omega_{\text{vég}}=2\ln\binom{149}{50}=184{,}79$. Stirlinggel ($2\cdot[150\ln 150-50\ln 50-100\ln 100]$): $190{,}95$.</li>
    <li><b>Az entrópia növekedése:</b> pontosan $\Delta S/k=184{,}79-135{,}06=49{,}73$ (Stirlinggel $52{,}32$, alig 5% eltérés már $N=100$-nál is!). Visszaemelve $e$ hatványára: $e^{49{,}73}\approx 4\times10^{21}$-szer több mikroállapot tartozik az egyensúlyhoz, mint a kezdőállapothoz.</li>
  </ol>
  <p class="takeaway"><b>Így zárul a kör</b>A 35. lap kérdésére itt a számolt válasz: már száz-száz oszcillátornál is $4\times10^{21}$-szer esélyesebb az egyensúly, mint a kezdőállapot.</p>
  <span class="folio">65</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 2. fejezet">
  <p class="kicker">2. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Multiplicitás.</b> $\Omega$ a makroállapothoz tartozó mikroállapotok száma. Kölcsönható rendszernél $\Omega_{\text{össz}}=\Omega_A\Omega_B$.</li>
    <li><b>Alaptétel.</b> Elszigetelt rendszerben minden hozzáférhető mikroállapot egyformán valószínű.</li>
    <li><b>Stirling és a csúcs élessége.</b> $\ln N!\approx N\ln N-N$; két nagy testnél a relatív szórás $1/\sqrt N$-nel zsugorodik.</li>
    <li><b>Ideális gáz.</b> Helytér ($V^N$), $3N$-D impulzusgömb ($U^{3N/2}$) és megkülönböztethetetlenség ($1/N!$).</li>
    <li><b>Entrópia és 2. főtétel.</b> $S=k\ln\Omega$, összeadódik ($S_A+S_B$), elszigetelt rendszerben nem csökken.</li>
    <li><b>Sackur–Tetrode és keveredés.</b> Hő nélkül is születik entrópia: $\Delta S=Nk\ln(V_2/V_1)$ és $-nR[x\ln x+(1-x)\ln(1-x)]$.</li>
    <li><b>Irreverzibilitás.</b> Ahol új entrópia születik (fojtás, keveredés, véges $\Delta T$), elveszett munkalehetőség marad.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A 46. lapon miért pont $\tfrac12\ln N$ jött ki a téglalapok fölötti háromszögek összegére?</li>
      <li>Miért omlana össze a Gibbs-paradoxon nélkül a 60. lap $S(2N,2V,2U)=2S(N,V,U)$ egyenlősége?</li>
      <li>Ha egy fojtószelep előtt kétszeres helyett nyolcszoros a nyomásarány, hányszorosára nő az entrópiatermelés?</li>
    </ol>
  </div>
  <span class="folio">66</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (2. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra két érintkező Einstein-kocka, $A$ és $B$. Minden pötty egy oszcillátor, minél fényesebb, annál több energiaadag ül benne. A gép minden pillanatban véletlenül átdob egy adagot egyikről a másikra.</p>
  <ol class="steps">
    <li><b>Indulj egy oldalról.</b> Kattints a <i>Minden az A-ban</i> gombra. A véletlen ugrálások hamar elsodorják a rendszert a jobb oldali görbe csúcsa felé, és többé nem tér vissza a szélére.</li>
    <li><b>Kicsi kontra nagy.</b> Válts a <i>Kicsi (10+10)</i> és a <i>Nagy (80+80)</i> között. A kicsinél a jelölő láthatóan ide-oda lötyög; a nagynál a csúcs összeszűkül, a szórás töredékére esik.</li>
    <li><b>Aszimmetrikus kockák.</b> A <i>60+20</i> gombbal $A$-ban háromszor annyi oszcillátor van, ezért az egyensúlyi csúcs $q_A=61$-nél áll be (a 44. lapon kiszámolt $N-1$ hatás miatt!).</li>
    <li><b>Kapcsold át entrópiára.</b> Az <i>Entrópia (ln Ω)</i> gomb ugyanannak a görbének a logaritmusát mutatja: a tűhegyes csúcs szelíd dombbá simul, de a pont ugyanúgy a tetején marad.</li>
  </ol>
  <p class="takeaway"><b>Semmi csalás nincs a szimulációban</b>A program nem tud a második főtételről: csak véletlen oszcillátor-párokat sorsol, a kiegyenlítődés magától jön ki.</p>
  <span class="folio">67</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A két kocka">
  <div class="demo-head"><h3>A két kocka</h3><span>energiaadagok véletlen cseréje</span></div>
  <div class="demo" data-demo="schroeder-b">
    <div class="dcv"><canvas aria-label="Két érintkező Einstein-szilárdtest energiaadagokkal és élő multiplicitás- vagy entrópiagörbe"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész beállítások">
        <button class="chip" type="button" data-preset="kicsi">Kicsi (10+10)</button>
        <button class="chip on" type="button" data-preset="nagy">Nagy (80+80)</button>
        <button class="chip" type="button" data-preset="aszim">60+20</button>
        <button class="chip" type="button" data-reset>Minden az A-ban</button>
        <button class="chip" type="button" data-ent aria-pressed="false">Entrópia (ln Ω)</button>
      </div>
      <div class="rowc"><label for="s2-a">A atomjai</label><input id="s2-a" type="range" min="4" max="100" step="2" value="80" data-k="NA"><span class="val" data-v="NA">80</span></div>
      <div class="rowc"><label for="s2-b">B atomjai</label><input id="s2-b" type="range" min="4" max="100" step="2" value="80" data-k="NB"><span class="val" data-v="NB">80</span></div>
      <div class="rowc"><label for="s2-q">adagok</label><input id="s2-q" type="range" min="10" max="160" step="2" value="100" data-k="q"><span class="val" data-v="q">100</span></div>
    </div>
    <div class="readout"><span>qₐ / qᵦ: <b data-qab></b></span><span>csúcs: <b data-cs></b></span><span>S / k: <b data-sk></b></span><span>szórás: <b data-sz></b></span></div>
  </div>
  <p class="demo-note">A két rács közti véletlen energiaadag-cserék nyoma élőben a jobb oldali görbén.</p>
  <span class="folio">68</span>
</section>
`,2);
}
