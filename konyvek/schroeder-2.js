'use strict';
/* I. kötet, 2. fejezet: A második főtétel. Az ábrák a képletekből számolódnak. */
const EINST=(()=>{
 /* előre számolt ln(n!) tábla, hogy nagy N, q esetén se legyen túlcsordulás */
 const L=[0];
 const lnf=n=>{while(L.length<=n)L.push(L[L.length-1]+Math.log(L.length));return L[n]};
 const lnc=(n,k)=>k<0||k>n?-1e9:lnf(n)-lnf(k)-lnf(n-k);
 const lne=(N,q)=>lnc(q+N-1,q);
 return{lnf,lnc,lne};
})();
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA,{lnf,lnc,lne}=EINST;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;
const teng=(x0,x1,y,y0,y1)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x0} ${y0}V${y1}"/>`;

/* 17. lap: két összetett kocka és a 240+160 multiplicitás-csúcsa */
const nyito=(()=>{
 const lns=[...Array(101)].map((_,q)=>lne(240,q)+lne(160,100-q)),M=Math.max(...lns);
 const X=q=>226+q/100*224,Y=v=>128-v*84;
 const P=lns.map((x,q)=>[q,Math.exp(x-M)]);
 return svg('Balra két fémkocka 80 és 20 fokon, majd közös 50 fokon, visszafelé áthúzott nyíllal; jobbra az elérhető mikroállapotok éles csúcsa az egyensúlynál',
  `${doboz(14,178)}${doboz(202,264)}${cim(26,'A KÉT FÉMKOCKA')}${cim(214,'MIKROÁLLAPOTOK SZÁMA')}`+
  /* bal: két kocka előtt / után */
  `<rect x="30" y="38" width="38" height="32" rx="3" style="fill:#8c1d1d;fill-opacity:.22;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<rect x="68" y="38" width="38" height="32" rx="3" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.4"/>`+
  `${ft(49,58,'80°','middle')}${ft(87,58,'20°','middle')}`+
  `<path d="M114 54H132" style="stroke:#3a2c1c;stroke-width:1.6"/><path d="M127 50L133 54L127 58" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<rect x="138" y="38" width="44" height="32" rx="3" style="fill:#a87420;fill-opacity:.26;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `${ft(160,58,'50°','middle')}`+
  /* visszafelé áthúzva */
  `<path d="M148 98H66" style="stroke:#8c1d1d;stroke-width:1.5;stroke-dasharray:4 3"/><path d="M72 94L65 98L72 102" style="fill:none;stroke:#8c1d1d;stroke-width:1.5"/>`+
  `<path d="M100 90L114 106M114 90L100 106" style="stroke:#8c1d1d;stroke-width:2"/>`+
  `${ft(103,120,'energia maradna,','middle')}${ft(103,132,'mégsem történik','middle')}`+
  /* jobb: éles csúcs */
  `${teng(226,456,128,132,36)}`+
  `<path d="${ut(P,q=>X(q[0]),q=>Y(q[1]))}L${X(100).toFixed(1)} 128H${X(0).toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".14"/>`+
  `${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.1)}`+
  `${fl(380,62,'egyensúly')}${ft(X(60),139,'60','middle')}${ft(X(100),139,'100','end')}${ft(X(0),139,'0')}${ft(222,43,'Ω','end')}`)})();

/* 18. lap: 10 érme és 100 érme binomiális eloszlása */
const erme=(()=>{
 const c10=[...Array(11)].map((_,k)=>Math.round(Math.exp(lnc(10,k))));
 const b10=c10.map((v,k)=>{const x=42+k*15.5,h=v/252*84;return`<rect x="${x.toFixed(1)}" y="${(128-h).toFixed(1)}" width="11" height="${h.toFixed(1)}" fill="${k===5?'#8c1d1d':'#a87420'}" fill-opacity="${k===5?.82:.45}"/>`}).join('');
 const M=lnc(100,50),X2=k=>272+k/100*178,Y2=v=>128-v*86;
 const P100=[...Array(101)].map((_,k)=>[k,Math.exp(lnc(100,k)-M)]);
 const sav=P100.slice(40,61);
 return svg('Balra tíz érme fej-darabszámának multiplicitása, csúcsa 5-nél (252); jobbra száz érme eloszlása, a 40 és 60 közötti sávban van a lehetőségek 96,5 százaléka',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'10 ÉRME: 1024 ESET')}${cim(259,'100 ÉRME: 96,5% KÖZÉPEN')}`+
  `${teng(38,220,128,132,36)}${b10}`+
  `${ft(47,139,'0','middle')}${ft(125,139,'5','middle')}${ft(202,139,'10','middle')}${fl(136,52,'252')}`+
  `${teng(272,454,128,132,36)}`+
  `<path d="${ut(sav,q=>X2(q[0]),q=>Y2(q[1]))}L${X2(60).toFixed(1)} 128H${X2(40).toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".2"/>`+
  `${vonal(ut(P100,q=>X2(q[0]),q=>Y2(q[1])),V,2)}`+
  `${ft(X2(0),139,'0')}${ft(X2(50),139,'50','middle')}${ft(X2(100),139,'100','end')}${fl(378,58,'40–60')}`)})();

/* 19. lap: Einstein-szilárdtest, N=4 oszcillátor elrendezései és Ω(4, q) */
const einstein=(()=>{
 const rekesz=(x0,y0,s)=>s.map((db,i)=>{
  const x=x0+i*35;
  const potty=[...Array(db)].map((_,j)=>`<circle cx="${x+14}" cy="${y0+30-j*8}" r="2.9" fill="#8c1d1d"/>`).join('');
  return`<rect x="${x}" y="${y0}" width="28" height="36" rx="3" style="fill:#a87420;fill-opacity:.1;stroke:#5f492a;stroke-width:1.1"/>${potty}`;
 }).join('');
 const q8=[...Array(9)].map((_,q)=>[q,Math.round(Math.exp(lne(4,q)))]);
 const X=q=>282+q/8*164,Y=v=>128-v/170*86;
 return svg('Balra négy oszcillátor négy energiaadagjának két lehetséges elrendezése, jobbra a lehetőségek száma 0-tól 8 adagig gyorsan emelkedik',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'N = 4, q = 4: KÉT PÉLDA A 35-BŐL')}${cim(259,'Ω(4, q) NÖVEKEDÉSE')}`+
  `${rekesz(26,38,[1,1,1,1])}${rekesz(26,88,[3,0,1,0])}`+
  `${ft(224,60,'1-1-1-1','end')}${ft(224,110,'3-0-1-0','end')}`+
  `${teng(282,454,128,132,36)}${vonal(ut(q8,q=>X(q[0]),q=>Y(q[1])),V,2)}`+
  `${q8.map(q=>`<circle cx="${X(q[0]).toFixed(1)}" cy="${Y(q[1]).toFixed(1)}" r="2.7" fill="#8c1d1d"/>`).join('')}`+
  `${ft(278,Y(165)+3,'165','end')}${ft(278,Y(35)+3,'35','end')}${fl(X(4)-10,Y(35)-10,'q=4: 35','end')}${ft(X(0),139,'0')}${ft(X(4),139,'4','middle')}${ft(X(8),139,'8','end')}`)})();

/* 20. lap: két kölcsönható kocka (4+4, q=6 és 240+160, q=100) */
const ketto=(()=>{
 const k6=[...Array(7)].map((_,q)=>Math.round(Math.exp(lne(4,q)+lne(4,6-q))));
 const b6=k6.map((v,q)=>{const x=46+q*24,h=v/400*84;return`<rect x="${x}" y="${(128-h).toFixed(1)}" width="16" height="${h.toFixed(1)}" fill="${q===3?'#8c1d1d':'#a87420'}" fill-opacity="${q===3?.82:.45}"/>`}).join('');
 const lns=[...Array(101)].map((_,q)=>lne(240,q)+lne(160,100-q)),M=Math.max(...lns);
 const X2=q=>274+q/100*174,Y2=v=>128-v*86;
 const P=lns.map((x,q)=>[q,Math.exp(x-M)]);
 return svg('Balra két négyoszcillátoros kocka 6 energiaadaggal (csúcs 3-nál: 400 eset), jobbra 240 és 160 oszcillátor 100 adaggal (éles csúcs 60-nál)',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'4 + 4 OSZCILLÁTOR, q = 6')}${cim(259,'240 + 160 OSZCILLÁTOR, q = 100')}`+
  `${teng(38,220,128,132,36)}${b6}`+
  `${ft(54,139,'0','middle')}${ft(126,139,'3','middle')}${ft(198,139,'6','middle')}${fl(140,48,'400')}${fl(44,104,'84')}`+
  `${teng(274,454,128,132,36)}`+
  `<path d="${ut(P,q=>X2(q[0]),q=>Y2(q[1]))}L${X2(100).toFixed(1)} 128H${X2(0).toFixed(1)}Z" fill="#8c1d1d" fill-opacity=".15"/>`+
  `${vonal(ut(P,q=>X2(q[0]),q=>Y2(q[1])),V,2.1)}`+
  `${ft(X2(0),139,'0')}${ft(X2(60),139,'60','middle')}${ft(X2(100),139,'100','end')}${fl(282,56,'qₐ = 60')}`)})();

/* 21. lap: Stirling pontossága */
const stirling=(()=>{
 const X1=n=>44+n/40*170,Y1=v=>128-v/115*86;
 const ex=sor(1,40,39,n=>[n,lnf(Math.round(n))]),ap=sor(1,40,39,n=>[n,n*Math.log(n)-n]);
 const X2=n=>278+(n-5)/95*170,Y2=h=>128-h/16*86;
 const hib=sor(5,100,48,n=>{const k=Math.round(n),a=lnf(k),b=k*Math.log(k)-k;return[k,(a-b)/a*100]});
 return svg('Balra ln(N!) és az N ln N mínusz N közelítés együtt halad, jobbra a relatív hiba 100-nál már 0,9 százalék alá esik',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'ln(N!) ÉS A KÖZELÍTÉS')}${cim(259,'RELATÍV HIBA (%)')}`+
  `${teng(44,220,128,132,36)}${vonal(ut(ex,q=>X1(q[0]),q=>Y1(q[1])),V,2.1)}${vonal(ut(ap,q=>X1(q[0]),q=>Y1(q[1])),A,1.8,'stroke-dasharray:4 3')}`+
  `${fl(66,54,'pontos ln N!')}${fl(124,119,'N ln N − N')}${ft(216,139,'40','end')}${ft(44,139,'0')}`+
  `${teng(278,454,128,132,36)}${vonal(ut(hib,q=>X2(q[0]),q=>Y2(q[1])),V,2.1)}`+
  `<circle cx="${X2(100).toFixed(1)}" cy="${Y2(.89).toFixed(1)}" r="3" fill="#8c1d1d"/>`+
  `${ft(274,Y2(15)+3,'15%','end')}${ft(274,Y2(5)+3,'5%','end')}${fl(346,102,'N = 100: 0,89%')}${ft(X2(100),139,'100','end')}${ft(X2(5),139,'5')}`)})();

/* 22. lap: a csúcs élessége N = 20, 200, 2000 (q = 2N) */
const elesseg=(()=>{
 const X=u=>54+u*388,Y=v=>128-v*86;
 const gorbe=N=>{const q=2*N,M=2*lne(N,N);return sor(0,1,120,u=>{const qa=Math.round(u*q);return[qa/q,Math.exp(lne(N,qa)+lne(N,q-qa)-M)]})};
 return svg('Két egyforma kocka normalizált multiplicitása N = 20, 200 és 2000 oszcillátornál: tízszeres méretnél a csúcs gyök-tízszer keskenyebb',
  `${doboz(14,452)}${cim(26,'KÉT EGYFORMA KOCKA (q = 2N): A CSÚCS ÖSSZESZŰKÜL')}${teng(54,448,128,132,34)}`+
  `${vonal(ut(gorbe(20),q=>X(q[0]),q=>Y(q[1])),K,1.6)}${vonal(ut(gorbe(200),q=>X(q[0]),q=>Y(q[1])),A,2)}${vonal(ut(gorbe(2000),q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${fl(284,52,'N = 2000 (σ = 1,1%)')}${fl(306,80,'N = 200 (σ = 3,5%)')}${fl(328,108,'N = 20 (σ = 11%)')}`+
  `${ft(X(0),139,'0')}${ft(X(.5),139,'0,5 (fele-fele)','middle')}${ft(X(1),139,'1','end')}${ft(48,44,'Ω/Ωₘₐₓ','end')}`)})();

/* 23. lap: ideális gáz helytere (V -> 2V) és impulzusgömbje */
const fazis=(()=>{
 const p=[[52,66],[84,54],[72,98],[108,82],[64,114],[96,112]];
 return svg('Balra egy tartály térfogatának megduplázása minden részecskének kétszeres helyet ad, jobbra az adott energia az impulzustérben gömbhéjat jelöl ki',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'HELYTÉR: V → 2V AD 2ᴺ-SZEREST')}${cim(259,'IMPULZUSTÉR: p² = 2mU')}`+
  `<rect x="34" y="42" width="176" height="84" rx="3" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<path d="M122 42V126" style="stroke:#8c1d1d;stroke-width:1.5;stroke-dasharray:4 3"/>`+
  `${p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="3" fill="#8c1d1d"/>`).join('')}`+
  `${p.map(q=>`<circle cx="${q[0]+88}" cy="${q[1]}" r="3" style="fill:none;stroke:#a87420;stroke-width:1.2"/>`).join('')}`+
  `${ft(78,138,'eredeti V','middle')}${ft(166,138,'új hely: +V','middle')}`+
  /* jobb: impulzus kör */
  `<path class="fax faxa" d="M268 86H442"/><path class="fax faxa" d="M355 134V34"/>`+
  `<circle cx="355" cy="86" r="38" style="fill:#8c1d1d;fill-opacity:.1;stroke:#8c1d1d;stroke-width:2.2"/>`+
  `<path d="M355 86L382 59" style="stroke:#3a2c1c;stroke-width:1.4"/>`+
  `${fl(376,50,'r = √(2mU)')}${ft(440,81,'pₓ','end')}${ft(360,40,'pᵧ')}`)})();

/* 24. lap: Ω(qA) vs S(qA)/k = ln Ω(qA) ugyanarra a 240+160 rendszerre */
const entropia=(()=>{
 const sA=[...Array(101)].map((_,q)=>lne(240,q)),sB=[...Array(101)].map((_,q)=>lne(160,100-q)),sO=sA.map((v,i)=>v+sB[i]),M=Math.max(...sO);
 const X1=q=>42+q/100*174,Y1=v=>128-v*86;
 const X2=q=>274+q/100*174,Y2=v=>128-v/270*86;
 return svg('Balra a 240+160 rendszer tűhegyes multiplicitása, jobbra ugyanennek a logaritmusa (az entrópia), amely szép sima ív a két rész összegeként',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'MULTIPLICITÁS: Ω / Ωₘₐₓ')}${cim(259,'ENTRÓPIA: S / k = ln Ω')}`+
  `${teng(42,220,128,132,36)}${vonal(ut(sO.map((x,q)=>[q,Math.exp(x-M)]),q=>X1(q[0]),q=>Y1(q[1])),V,2.1)}`+
  `${ft(X1(0),139,'0')}${ft(X1(60),139,'60','middle')}${ft(X1(100),139,'100','end')}${fl(54,56,'tűhegyes')}`+
  `${teng(274,454,128,132,36)}`+
  `${vonal(ut(sA.map((v,q)=>[q,v]),q=>X2(q[0]),q=>Y2(q[1])),A,1.4,'stroke-dasharray:4 3')}`+
  `${vonal(ut(sB.map((v,q)=>[q,v]),q=>X2(q[0]),q=>Y2(q[1])),K,1.3,'stroke-dasharray:3 3')}`+
  `${vonal(ut(sO.map((v,q)=>[q,v]),q=>X2(q[0]),q=>Y2(q[1])),V,2.2)}`+
  `${fl(338,44,'S = Sₐ + Sᵦ')}${ft(448,108,'Sₐ','end')}${ft(280,104,'Sᵦ')}${ft(X2(60),139,'60','middle')}`)})();

/* 25. lap: szabad tágulás és ΔS = R ln(V2/V1) */
const szabad=(()=>{
 const R=8.314463,X=r=>280+(r-1)/4*164,Y=s=>128-s/15*86;
 const P=sor(1,5,50,r=>[r,R*Math.log(r)]);
 const pts=[[48,58],[72,70],[56,94],[86,104],[64,114],[94,64],[80,86]];
 return svg('Balra egy tartályban a válaszfal átszakadása után a gáz szabadon kitölti a vákuumot, jobbra az entrópianövekedés 1 mol gáznál a térfogatarány függvényében',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'SZABAD TÁGULÁS: Q = 0, W = 0')}${cim(259,'ΔS = R ln(V₂/V₁)  (1 MOL)')}`+
  `<rect x="34" y="42" width="176" height="84" rx="3" style="fill:none;stroke:#3a2c1c;stroke-width:1.6"/>`+
  `<rect x="35" y="43" width="87" height="82" fill="#8c1d1d" fill-opacity=".1"/>`+
  `<path d="M122 42V72M122 96V126" style="stroke:#8c1d1d;stroke-width:2"/>`+
  `<path d="M110 84H148" style="stroke:#8c1d1d;stroke-width:1.8"/><path d="M142 79L150 84L142 89" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>`+
  `${pts.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="2.8" fill="#8c1d1d"/>`).join('')}`+
  `${ft(166,70,'vákuum','middle')}${ft(166,112,'ΔU = 0','middle')}`+
  `${teng(280,454,128,132,36)}${vonal(ut(P,q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  `${[2,3,4].map(r=>`<circle cx="${X(r).toFixed(1)}" cy="${Y(R*Math.log(r)).toFixed(1)}" r="3" fill="#8c1d1d"/>`).join('')}`+
  `${fl(X(2)+5,Y(5.76)+11,'2×: 5,8')}${fl(X(4)-16,Y(11.53)-9,'4×: 11,5 J/K','middle')}`+
  `${ft(X(1),139,'1')}${ft(X(2),139,'2','middle')}${ft(X(4),139,'4','middle')}${ft(X(5),139,'5','end')}${ft(276,42,'J/K','end')}`)})();

/* 26. lap: keveredési entrópia görbéje */
const kever=(()=>{
 const R=8.314463,X=x=>278+x*168,Y=s=>128-s/6.5*86;
 const P=sor(.005,.995,70,x=>[x,-R*(x*Math.log(x)+(1-x)*Math.log(1-x))]);
 const p1=[[46,56],[74,78],[54,104],[92,62],[84,108]],p2=[[144,62],[178,56],[154,96],[188,88],[168,112]];
 return svg('Balra két különböző gáz a válaszfal kihúzásakor összekeveredik, jobbra az 1 mol keverék keveredési entrópiája az arány függvényében, csúcsa 50–50 százaléknál',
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

/* 27. lap: reverzibilis vs irreverzibilis */
const irrev=(()=>{
 return svg('Balra kvázisztatikus, lassú összenyomás kétirányú nyíllal (entrópia nem nő), jobbra hirtelen tágulás és véges hőmérséklet-ugrás egyirányú nyíllal (entrópia születik)',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'VISSZAFORDÍTHATÓ: ΔS = 0')}${cim(259,'VISSZAFORDÍTHATATLAN: ΔS > 0')}`+
  /* bal: lassú dugattyú oda-vissza */
  `<path d="M48 48V122H106V48" style="fill:none;stroke:#3a2c1c;stroke-width:2"/><rect x="50" y="76" width="54" height="45" fill="#a87420" fill-opacity=".18"/><rect x="49" y="69" width="56" height="7" fill="#a87420"/>`+
  `<path d="M126 60V108" style="stroke:#a87420;stroke-width:2"/><path d="M121 66L126 58L131 66M121 102L126 110L131 102" style="fill:none;stroke:#a87420;stroke-width:2"/>`+
  `${fl(142,74,'apró lépés')}${fl(142,90,'nincs ugrás')}${fl(142,106,'határeset')}`+
  /* jobb: kétirányú nincs, csak előre */
  `<rect x="268" y="48" width="54" height="32" rx="3" style="fill:#8c1d1d;fill-opacity:.2;stroke:#8c1d1d;stroke-width:1.4"/>`+
  `<rect x="348" y="48" width="54" height="32" rx="3" style="fill:#a87420;fill-opacity:.18;stroke:#a87420;stroke-width:1.4"/>`+
  `<path d="M325 64H344" style="stroke:#8c1d1d;stroke-width:2"/><path d="M339 59L346 64L339 69" style="fill:none;stroke:#8c1d1d;stroke-width:2"/>`+
  `${ft(295,68,'meleg','middle')}${ft(375,68,'hideg','middle')}`+
  `${fl(268,104,'hirtelen tágulás, súrlódás,')}${fl(268,119,'hőáram véges ΔT-n: új S')}`)})();

/* 28. lap: mérnöki kitérő – fojtószelep és keveredés entrópiatermelése */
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
  <p class="dropcap">Tedd össze újra az 1. fejezet 80 °C-os és 20 °C-os fémkockáját. Hamarosan mindkettő 50 °C-os lesz. Az energiamegmaradás nem tiltaná, hogy a két langyos kockából az egyik magától visszamelegedjen, a másik meg lehűljön. Mégsem látod soha.</p>
  <figure class="fig">${nyito}<figcaption>Az energia egyformán megmaradna mindkét irányban. A különbség abban van, hányféleképpen osztható el.</figcaption></figure>
  <p>Nem egy rejtett erő tolja a hőt. Egyszerűen sokkal többféleképpen lehet elosztani az energiát egyenletesen, mint egy oldalra zsúfolva. Ha milliárdnyi atom van a kockában, ez a túlsúly olyan elsöprő, hogy a visszafordulásra sosem kerül sor.</p>
  <p>Ebben a fejezetben megszámoljuk a lehetőségeket: előbb érméken, aztán atomrácsokon és gázon. Ebből nő ki a fizika egyik legfontosabb mennyisége, az <i>entrópia</i>.</p>
  <span class="folio">17</span>
</section>

<section class="pg chap" data-name="2.1 · Mikroállapot és makroállapot">
  <p class="kicker">2.1, kétállapotú rendszerek</p>
  <h2>Mikroállapot és makroállapot</h2>
  <p class="dropcap">Dobj fel tíz pénzérmét. Ha minden egyes érméről felírod, fej-e vagy írás, egy <i>mikroállapotot</i> kapsz: összesen $2^{10}=1024$ van belőlük. Ha csak azt számolod meg, hány fej lett, az a <i>makroállapot</i>.</p>
  <div class="formula">$$\Omega(N,n)=\binom{N}{n}=\frac{N!}{n!\,(N-n)!}$$</div>
  <figure class="fig">${erme}<figcaption>Balra tíz, jobbra száz érme. Minél több érmét dobsz, annál szorosabban gyűlik össze minden a közepén.</figcaption></figure>
  <p>Az $\Omega(N,n)$ <i>multiplicitás</i> megmondja, hány mikroállapot tartozik egy makroállapothoz. Tíz érménél pontosan öt fejhez $\binom{10}{5}=252$ eset tartozik (24,6%), a tíz fejhez egyetlenegy (0,1%).</p>
  <p>Száz érménél összesen $1{,}27\times10^{30}$ mikroállapot van, és a 40–60 fej közötti sávban ül a 96,5%-uk. Ugyanez a képlet írja le a <i>kétállapotú paramágnest</i> is, ahol $N$ apró atomi mágnes csak felfelé vagy lefelé állhat.</p>
  <p class="takeaway"><b>Minden sorrend egyformán esélyes</b>Az öt fej nem azért gyakoribb, mert az érmék középre húznak, hanem mert 252-féleképpen jön ki, a tíz fej pedig csak egyféleképpen.</p>
  <span class="folio">18</span>
</section>

<section class="pg chap" data-name="2.2 · Az Einstein-féle szilárdtest">
  <p class="kicker">2.2, az Einstein-modell</p>
  <h2>Energiaadagok a rácsban</h2>
  <p class="dropcap">Egy szilárd test atomjai a helyük körül rezegnek, mint apró rugók. A kvantummechanika szerint egy oszcillátor energiája csak egész adagokban nőhet. Az <i>Einstein-modellben</i> $N$ egyforma oszcillátoron osztunk szét $q$ egyforma energiaadagot.</p>
  <div class="formula">$$\Omega(N,q)=\binom{q+N-1}{q}=\frac{(q+N-1)!}{q!\,(N-1)!}$$</div>
  <figure class="fig">${einstein}<figcaption>Balra négy oszcillátor négy energiaadagjából kettő a 35 elrendezés közül. Jobbra a lehetőségek száma q-val gyorsan nő.</figcaption></figure>
  <p>Honnan jön a képlet? Képzelj el $q$ golyót és közéjük $N-1$ elválasztó falat. Együtt $q+N-1$ helyet foglalnak el; amelyik $q$ helyre golyót teszel, a többire fal kerül. Négy oszcillátoron négy adag így $\binom{7}{4}=35$-féleképpen osztható el.</p>
  <p>Amint növeled a számokat, a multiplicitás elszabadul. Tíz oszcillátoron tíz energiaadag már $\binom{19}{10}=92\,378$ mikroállapotot ad. Egy valódi fémkockában pedig $10^{23}$ nagyságrendű az oszcillátorok száma.</p>
  <p class="takeaway"><b>A képlet egyszerű, a szám óriási</b>Az Einstein-modell három oszcillátort számol atomonként, mégis pontosan megmutatja, hogyan robban meg a lehetőségek száma.</p>
  <span class="folio">19</span>
</section>

<section class="pg chap" data-name="2.3 · Két test találkozása">
  <p class="kicker">2.3, kölcsönható rendszerek</p>
  <h2>Két test találkozása</h2>
  <p class="dropcap">Érints össze két Einstein-kockát, $A$-t és $B$-t, úgy, hogy az energia szabadon járhasson köztük, az összenergia $q$ pedig maradjon állandó. Ha $A$-ban $q_A$ adag van, $B$-ben $q-q_A$, és minden kombináció párba állítható.</p>
  <div class="formula">$$\Omega_{\text{össz}}(q_A)=\Omega_A(N_A,q_A)\cdot\Omega_B(N_B,q-q_A)$$</div>
  <figure class="fig">${ketto}<figcaption>Balra két apró kocka: még a szélső (6, 0) sem ritka. Jobbra négyszáz oszcillátornál már szinte minden a 60–40 aránynál tömörül.</figcaption></figure>
  <p>A statisztikus mechanika <i>alaptétele</i> szerint egy elszigetelt rendszerben hosszú távon minden hozzáférhető mikroállapot egyformán valószínű. Két 4 oszcillátoros kockánál $q=6$-tal az összes 1716 esetből 400 jut a fele-fele állapotra (23,3%), és még 84 az egyoldalúra (4,9%).</p>
  <p>De növeld a méretet $N_A=240$, $N_B=160$ oszcillátorra $q=100$-zal. A csúcs $q_A=60$-nál van (az atomok 60%-a az energia 60%-át kapja). Ez a makroállapot $10^{18}$-szor több mikroállapotból áll, mint a $(100,0)$: az esélye az utóbbinak $5{,}8\times10^{-20}$.</p>
  <p class="takeaway"><b>Így születik az irány</b>Ha minden energia az $A$ kockából indul, a véletlen cserék elsodorják a csúcs felé. Vissza már sosem talál.</p>
  <span class="folio">20</span>
</section>

<section class="pg chap" data-name="2.4 · Nagy számok és Stirling képlete">
  <p class="kicker">2.4, nagy rendszerek</p>
  <h2>Nagy számok és Stirling képlete</h2>
  <p class="dropcap">Egy valódi fémkockában $N\approx10^{23}$. Itt már nem lehet faktoriálist számolni — még a logaritmusa is hatalmas. Szerencsére nagy $N$-re pontosan működik Stirling közelítése.</p>
  <div class="formula">$$N!\approx N^N e^{-N}\sqrt{2\pi N},\qquad \ln N!\approx N\ln N - N$$</div>
  <figure class="fig">${stirling}<figcaption>Balra a pontos ln(N!) és az egyszerűbb N ln N − N képlet. Jobbra a relatív hiba: N = 100-nál már egy százalék alatt jár.</figcaption></figure>
  <p>Tíznél a teljes képlet $3\,598\,696$-ot ad a $3\,628\,800$ helyett, a hiba 0,83%. Ha csak a logaritmus kell, a $\sqrt{2\pi N}$ tag el is hagyható: $N=100$-nál $\ln 100!=363{,}74$, míg $100\ln 100-100=360{,}52$ (0,89% eltérés), $N=10^{23}$-nál az eltérés már kimutathatatlan.</p>
  <p>Ezzel a nagy Einstein-szilárdtest multiplicitása $q\gg N$ esetén egyetlen rövid alakba omlik össze: $\Omega(N,q)\approx(eq/N)^N$. Ha $N=10^{23}$ és $q=10^{25}$, akkor $\ln\Omega\approx5{,}61\times10^{23}$.</p>
  <p class="takeaway"><b>A nagy számok furcsa számtana</b>Egy $10^{23}$ nagyságrendű számhoz hozzáadni egy $100$-ast semmit sem változtat rajta. A logaritmusnál ugyanezért tűnnek el az apró szorzók.</p>
  <span class="folio">21</span>
</section>

<section class="pg chap" data-name="2.4 · Miért borotvaéles a csúcs?">
  <p class="kicker">2.4, a csúcs élessége</p>
  <h2>Miért borotvaéles a csúcs?</h2>
  <p class="dropcap">Két apró kocka között az energia láthatóan ide-oda lötyög. Egy fémkocka hőmérséklete viszont sziklaszilárd. Hogyan lesz a véletlenből biztos törvény?</p>
  <figure class="fig">${elesseg}<figcaption>Két egyforma kocka, q = 2N energiaadaggal. Tízszer több oszcillátor gyök-tízszeresére szűkíti a csúcsot.</figcaption></figure>
  <div class="formula">$$\Omega_{\text{össz}}(q_A)\approx\Omega_{\max}\,e^{-(q_A-q_A^*)^2/(2\sigma^2)},\qquad \frac{\sigma}{q}\propto\frac{1}{\sqrt N}$$</div>
  <p>A csúcs közelében a multiplicitás Gauss-görbe. Két egyforma, $N$ oszcillátoros kockánál $q=2N$ energiaadaggal a szórás éppen $\sigma\approx\sqrt N$, az egész energiához viszonyított relatív szélesség tehát $1/(2\sqrt N)$.</p>
  <p>Nézd meg számokkal: $N=20$-nál a szórás a teljes energia 11%-a, $N=200$-nál 3,5%-a, $N=2000$-nél 1,1%-a. Ha $N=10^{20}$, a relatív szélesség $5\times10^{-11}$, húszmilliárdod rész. Egy ilyen kilengést semmilyen hőmérő nem mér ki.</p>
  <p class="takeaway"><b>A statisztika itt bizonyossággá válik</b>A második főtétel nem azért teljesül, mert a kivétel lehetetlen, hanem mert nagy N-nél a csúcs szélessége zéróhoz tart.</p>
  <span class="folio">22</span>
</section>

<section class="pg chap" data-name="2.5 · Az ideális gáz multiplicitása">
  <p class="kicker">2.5, az ideális gáz</p>
  <h2>Hely és lendület a gázban</h2>
  <p class="dropcap">A gáz molekulái nem ülnek rácspontokon: szabadon repkednek egy $V$ térfogatú dobozban, összesen $U$ mozgási energiával. Hogyan számolod meg egy folytonosan mozgó gáz mikroállapotait?</p>
  <figure class="fig">${fazis}<figcaption>Balra a helytér: kétszeres térfogat részecskénként kétszeres, együtt 2ᴺ-szeres lehetőséget ad. Jobbra az energia az impulzusgömb sugarát adja meg.</figcaption></figure>
  <div class="formula">$$\Omega(N,V,U)=\frac{1}{N!}\,\frac{V^N}{h^{3N}}\,\frac{\pi^{3N/2}}{(3N/2)!}\,(2mU)^{3N/2}$$</div>
  <p>Két dolog számít. A helytér minden molekulának a $V$ térfogattal arányos számú helyet ad, $N$ molekulánál ez $V^N$. Ha megduplázod a dobozt, $100$ részecskénél $2^{100}\approx1{,}27\times10^{30}$-szorosára ugrik a multiplicitás.</p>
  <p>A másik a lendület: a $3N$ impulzus-összetevő négyzetösszege rögzített ($2mU$), tehát egy $3N$ dimenziós gömb felületén ülnek, amelynek a területe $U^{3N/2}$-vel arányos. A Planck-állandó ($h$) teszi dimenziótalanná, az $1/N!$ pedig azért kell, mert az azonos molekulák fölcserélése nem új állapot.</p>
  <p class="takeaway"><b>Ugyanaz a logika, más képlet</b>Ha két gáz érintkezik, az összmultiplicitás megint éles csúcsot ad — és a térfogatnövelés önmagában is növeli $\Omega$-t.</p>
  <span class="folio">23</span>
</section>

<section class="pg chap" data-name="2.6 · Az entrópia">
  <p class="kicker">2.6, az entrópia</p>
  <h2>A lehetőségek logaritmusa</h2>
  <p class="dropcap">A multiplicitások kényelmetlenül nagy számok, és összetett rendszernél összeszorzódnak. Vegyük a természetes logaritmusukat, és szorozzuk meg a Boltzmann-állandóval: ezt a mennyiséget hívjuk <i>entrópiának</i>.</p>
  <div class="formula">$$S=k\ln\Omega,\qquad S_{\text{össz}}=S_A+S_B$$</div>
  <figure class="fig">${entropia}<figcaption>Ugyanaz a 240+160 oszcillátoros rendszer. A logaritmus kisimítja a csúcsot, de a maximum pontosan ugyanott marad.</figcaption></figure>
  <p>Két előny egy csapásra: a kezelhetetlen számok hétköznapi méretűek lesznek, az összetett rendszer entrópiája pedig egyszerűen a részek összege. Az $N=10^{23}, q=10^{25}$ Einstein-kockánál $S=7{,}74\;\text{J/K}$. Összevetésül: egy 52 lapos kártyapakli megkeverése ($\ln 52!=156{,}4$) csak $2{,}16\times10^{-21}\;\text{J/K}$.</p>
  <p>Mivel a logaritmus szigorúan nő, a legvalószínűbb makroállapot egyben a legnagyobb entrópiájú. A <i>második főtétel</i> így rövid: egy elszigetelt rendszer entrópiája nem csökken. Vigyázz a „rendetlenség” szóval: egy pohár zúzott jég kusza látvány, mégis kisebb az entrópiája, mint ugyanennyi folyékony víznek, mert a vízben több a mikroszkopikus elrendezés.</p>
  <p class="takeaway"><b>A lapos görbe ne tévesszen meg</b>Az $S(q_A)$ íve szelídnek látszik, de a csúcstól távol egy apró $\Delta S$ is elképzelhetetlenül ritka mikroállapot-arányt takar.</p>
  <span class="folio">24</span>
</section>

<section class="pg chap" data-name="2.6 · A gáz entrópiája és a szabad tágulás">
  <p class="kicker">2.6, a Sackur–Tetrode-egyenlet</p>
  <h2>Szabad tágulás vákuumba</h2>
  <p class="dropcap">Ha az ideális gáz multiplicitásának veszed a logaritmusát, és alkalmazod Stirling képletét, megkapod az egyatomos gáz pontos entrópiáját, a <i>Sackur–Tetrode-egyenletet</i>.</p>
  <div class="formula">$$S=Nk\left[\ln\left(\frac{V}{N}\left(\frac{4\pi mU}{3Nh^2}\right)^{3/2}\right)+\frac{5}{2}\right],\qquad \Delta S=Nk\ln\frac{V_2}{V_1}$$</div>
  <figure class="fig">${szabad}<figcaption>Balra szabad tágulás: nincs hő, nincs munka, az energia marad, mégis új entrópia születik. Jobbra ΔS az 1 mol gáz térfogatarányával.</figcaption></figure>
  <p>Szobahőn (20 °C) és 1 bar nyomáson ($V=0{,}0244\;\text{m}^3$, $U=3656\;\text{J}$) egy mól hélium entrópiája $125{,}8\;\text{J/K}$, a tízszer nehezebb argoné $154{,}5\;\text{J/K}$ — a nagyobb tömeg nagyobb impulzusgömböt ad. A képlet csak ritka, elég meleg gázra érvényes: abszolút nulla közelében kvantumhatások veszik át az uralmat.</p>
  <p>Most szakíts át egy válaszfalat, hogy a gáz vákuumba táguljon. Nem tol semmit ($W=0$), hőt sem kap ($Q=0$), tehát $\Delta U=0$. Mégis nő az entrópiája: egy mól gáznál kétszeres térfogatra $\Delta S=R\ln 2=5{,}76\;\text{J/K}$, négyszeresre $11{,}53\;\text{J/K}$.</p>
  <p class="takeaway"><b>Az entrópia hő nélkül is nőhet</b>Szabad tágulásnál sehonnan sem jött be entrópia — a helyben megnőtt térfogat hozta létre.</p>
  <span class="folio">25</span>
</section>

<section class="pg chap" data-name="2.6 · Keveredés és a Gibbs-paradoxon">
  <p class="kicker">2.6, keveredési entrópia</p>
  <h2>Keveredés és a Gibbs-paradoxon</h2>
  <p class="dropcap">Két kamrában, azonos nyomáson és hőmérsékleten két különböző gáz ül: balra egy mól argon, jobbra egy mól neon. Húzd ki a válaszfalat. Mindkét gáz kétszeres térfogatba terül szét, mintha a másik ott sem lenne.</p>
  <figure class="fig">${kever}<figcaption>Balra két különböző gáz összekeveredik. Jobbra egy mól keverék keveredési entrópiája: 50–50%-nál a legnagyobb, levegő-aránynál 4,27 J/K.</figcaption></figure>
  <div class="formula">$$\Delta S_{\text{kev}}=2Nk\ln 2,\quad -nR\bigl[x\ln x+(1-x)\ln(1-x)\bigr]$$</div>
  <p>Egy plusz egy mól különböző gáz összekeveredése $2R\ln 2=11{,}53\;\text{J/K}$ entrópiát teremt. Ha az arány nem fele-fele — például egy mól levegő-szerű keverék 79% nitrogénből és 21% oxigénből —, az általános képlet $4{,}27\;\text{J/K}$-t ad.</p>
  <p>És ha mindkét oldalon argon volt? Akkor a fal kihúzásával semmi sem változik, $\Delta S=0$. A Sackur–Tetrode-képlet ezt pontosan visszaadja, mégpedig a $V/N$ hányados miatt, amely a 23. lap $1/N!$ osztójából jött. Ha a molekulák megkülönböztethetők lennének, már egy válaszfal betolása is csökkentené az entrópiát: ez a <i>Gibbs-paradoxon</i>.</p>
  <p class="takeaway"><b>A kvantumos azonosság nyoma</b>A gázmolekulák valóban megkülönböztethetetlenek — nélküle a keveredés képlete ellentmondana a második főtételnek.</p>
  <span class="folio">26</span>
</section>

<section class="pg chap" data-name="2.6 · Visszafordítható és visszafordíthatatlan">
  <p class="kicker">2.6, a folyamatok iránya</p>
  <h2>Visszafordítható és visszafordíthatatlan</h2>
  <p class="dropcap">Ha egy folyamat új entrópiát teremt, nem tud magától visszafelé lejátszódni, mert az csökkentené a világegyetem összentrópiáját. Az ilyen folyamat <i>irreverzibilis</i>. Ha az összentrópia nem változik, <i>reverzibilis</i>.</p>
  <figure class="fig">${irrev}<figcaption>Balra végtelenül lassú, súrlódásmentes mozgás (ideális határ). Jobbra valódi folyamatok: itt mindig születik entrópia.</figcaption></figure>
  <p>Lassú, egyensúlyon át vezető összenyomásnál a molekulák együtt alkalmazkodnak a fal mozgásához, nem születik új entrópia. Ha hirtelen rántod ki a falat (szabad tágulás), vagy súrlódással kevered a gázt, a visszafordíthatóság elvész.</p>
  <p>Ugyanígy a hőátadás is irreverzibilis két különböző hőmérsékletű test között: minél nagyobb a különbség, annál több entrópia keletkezik. „Reverzibilis hőátadás” csak határesetben van, amikor a két test majdnem egyforma meleg.</p>
  <p>James Clerk Maxwell 1867-ben elképzelt egy parányi lényt (<i>Maxwell démona</i>), amely csak a gyors molekulákat engedi át egy ajtón, így hűtené az egyik oldalt a másik rovására. Ma már tudjuk: a démonnak mérnie, tárolnia és törölnie kell az adatot, és ez legalább annyi entrópiát termel, mint amennyit megnyerne.</p>
  <p class="takeaway"><b>A gyakorlatban minden visszafordíthatatlan</b>A reverzibilis folyamat ideális határ, amely megmutatja a lehető legjobb eredményt — és hogy mennyit vesztettünk hozzá képest.</p>
  <span class="folio">27</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Hol születik entrópia?">
  <p class="kicker">2.6, mérnöki kitérő</p>
  <h2>Hol születik entrópia a gépekben?</h2>
  <p class="dropcap">A tervező számára az új entrópia nem elvont fogalom, hanem elveszett munkalehetőség. Mindenütt ott keletkezik, ahol egy különbséget hagysz „csak úgy” kiegyenlítődni, anélkül hogy munkát kérnél tőle.</p>
  <figure class="fig">${mernok}<figcaption>Balra egy fojtószelepen 1 mol gáz nyomásesésének entrópiája. Jobbra összehasonlítás a keveredési entrópiákkal.</figcaption></figure>
  <table class="mtab">
    <tr><th>Hol történik?</th><th>Mi vész el?</th><th>Számolt ΔS (1 mol)</th></tr>
    <tr><td>fojtószelep (5 → 1 bar)</td><td>a gáz munka nélkül tágul</td><td class="n">13,4 J/K</td></tr>
    <tr><td>két gáz keveredése (1+1)</td><td>a szétválasztásnak ára lesz</td><td class="n">11,5 J/K</td></tr>
    <tr><td>levegő (79% / 21%)</td><td>ennyit kell elvenni szétválasztáskor</td><td class="n">4,27 J/K</td></tr>
  </table>
  <p>Ha egy nagy nyomású gázvezetéken szeleppel ejted le a nyomást 5 bar-ról 1 bar-ra, az ideális gáz energiája nem változik, de $R\ln 5=13{,}38\;\text{J/K}$ entrópia születik mólonként. Ugyanebből a nyomásesésből egy turbina munkát termelt volna.</p>
  <p>A levegő szétválasztásánál vagy a víz sótalanításánál fordított a helyzet: a keverék entrópiáját csökkented, tehát legalább ennyi entrópiát le kell adnod a környezetnek. Hogy ez pontosan hány joule munkát jelent, azt a 3. fejezet hőmérséklet-képlete adja meg.</p>
  <p class="takeaway"><b>A veszteség diagnosztikája</b>Ha egy berendezés gyenge hatásfokú, keresd a nagy ugrásokat: fojtást, keveredést és túl nagy hőmérséklet-különbségű hőcserélőt.</p>
  <span class="folio">28</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (2. fejezet)">
  <p class="kicker">2. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Két kicsi Einstein-kocka.</b> $N_A=4$, $N_B=4$, $q=6$. Egy kockára $\Omega(4,q)=\binom{q+3}{q}$: rendre $1, 4, 10, 20, 35, 56, 84$. A fele-fele állapot $(3,3)$: $20\cdot20=400$. A szélső $(6,0)$: $84\cdot1=84$. Az összes mikroállapot $\Omega(8,6)=\binom{13}{6}=1716$. A fele-fele arány $400/1716=23{,}3\%$, a szélső $4{,}9\%$.</li>
    <li><b>Neon entrópiája és szabad tágulása.</b> $1\;\text{mol}$ neon ($M=20{,}18\;\text{g/mol}$) 20 °C-on és 1 bar-on ($V=0{,}02437\;\text{m}^3$, $U=3656\;\text{J}$). A Sackur–Tetrode-képlet logaritmusa $\ln(3{,}46\times10^6)=15{,}06$, így $S=8{,}314\cdot(15{,}06+2{,}5)=146{,}0\;\text{J/K}$. Ha vákuumba négyszeres térfogatra tágul, $\Delta S=R\ln 4=11{,}53\;\text{J/K}$, a végérték $157{,}5\;\text{J/K}$.</li>
    <li><b>Keveredési entrópia.</b> $1\;\text{mol}$ nitrogén és $1\;\text{mol}$ oxigén összekeverve: $\Delta S=2R\ln 2=11{,}53\;\text{J/K}$. Ha csak $0{,}79\;\text{mol}$ nitrogént és $0{,}21\;\text{mol}$ oxigént keversz össze (összesen $1\;\text{mol}$), akkor $\Delta S=-8{,}314\cdot(0{,}79\ln0{,}79+0{,}21\ln0{,}21)=4{,}27\;\text{J/K}$.</li>
  </ol>
  <p class="takeaway"><b>Közös bennük</b>Mindhárom feladat egyetlen kérdésre fordul vissza: hányszorosára nőtt a hozzáférhető mikroállapotok száma?</p>
  <span class="folio">29</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 2. fejezet">
  <p class="kicker">2. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Multiplicitás.</b> $\Omega$ a makroállapothoz tartozó mikroállapotok száma. Kölcsönható rendszernél $\Omega_{\text{össz}}=\Omega_A\Omega_B$.</li>
    <li><b>Alaptétel.</b> Elszigetelt rendszerben minden hozzáférhető mikroállapot egyformán valószínű.</li>
    <li><b>Éles csúcs.</b> A relatív kilengés $1/\sqrt N$-nel csökken, makroszkopikus testnél mérhetetlen.</li>
    <li><b>Entrópia.</b> $S=k\ln\Omega$. Összeadódik: $S_{\text{össz}}=S_A+S_B$.</li>
    <li><b>Második főtétel.</b> Elszigetelt rendszer entrópiája nem csökken: a rendszer a legnagyobb $\Omega$ felé sodródik.</li>
    <li><b>Szabad tágulás és keveredés.</b> Hő nélkül is születik entrópia: $\Delta S=Nk\ln(V_2/V_1)$ és $2Nk\ln 2$.</li>
    <li><b>Irreverzibilitás.</b> Ahol új entrópia születik (fojtás, keveredés, véges $\Delta T$), a folyamat nem fordul meg.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Ha a hűtőszekrény belsejében csökken az entrópia, miért nem sérti ez a második főtételt?</li>
      <li>Miért nagyobb 1 mol argon entrópiája, mint 1 mol héliumé ugyanazon a hőmérsékleten és nyomáson?</li>
      <li>Két azonos hőmérsékletű, ugyanolyan nyomású levegőtartályt összenyitsz. Mennyivel nő az entrópia?</li>
    </ol>
  </div>
  <span class="folio">30</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (2. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra két érintkező Einstein-kocka, $A$ és $B$. Minden pötty egy oszcillátor, minél fényesebb, annál több energiaadag ül benne. A gép minden pillanatban véletlenül átdob egy adagot egyikről a másikra.</p>
  <ol class="steps">
    <li><b>Indulj egy oldalról.</b> Kattints a <i>Minden az A-ban</i> gombra. A véletlen ugrálások hamar elsodorják a rendszert a jobb oldali görbe csúcsa felé, és többé nem tér vissza a szélére.</li>
    <li><b>Kicsi kontra nagy.</b> Válts a <i>Kicsi (10+10)</i> és a <i>Nagy (80+80)</i> között. A kicsinél a jelölő láthatóan ide-oda lötyög; a nagynál a csúcs összeszűkül, a szórás töredékére esik.</li>
    <li><b>Aszimmetrikus kockák.</b> A <i>60+20</i> gombbal $A$-ban háromszor annyi oszcillátor van, ezért az egyensúlyi csúcs az energia háromnegyedénél áll be.</li>
    <li><b>Kapcsold át entrópiára.</b> Az <i>Entrópia (ln Ω)</i> gomb ugyanannak a görbének a logaritmusát mutatja: a tűhegyes csúcs szelíd dombbá simul, de a pont ugyanúgy a tetején marad.</li>
  </ol>
  <p class="takeaway"><b>Semmi csalás nincs a szimulációban</b>A program nem tud a második főtételről: csak véletlen oszcillátor-párokat sorsol, a kiegyenlítődés magától jön ki.</p>
  <span class="folio">31</span>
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
  <span class="folio">32</span>
</section>
`,2);
}
