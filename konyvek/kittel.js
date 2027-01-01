'use strict';
/* VII. kötet (Kittel): A kristály belseje, 1. fejezet: Kristályszerkezet (3–26. lap) */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA;
const T=Math.PI*2,SZ='stroke-dasharray:5 3';
const colHex=s=>s===V?'#8c1d1d':s===A?'#a87420':'#3a2c1c';
const svg=(w,h,b)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Kristálytani ábra">${doboz(8,w-16,4,h-8)}${b}</svg>`;
const gorbe=(f,a,b,n,s,w=1.7,e='')=>vonal(ut(sor(a,b,n,f),q=>q[0],q=>q[1]),s,w,e);
const pont=(x,y,r=3.5,s=V)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" fill="${colHex(s)}"/>`;
const nyil=(x1,y1,x2,y2,s=V,w=1.8)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,ah=6.5,aw=3.2,bx=x2-ux*ah,by=y2-uy*ah;return vonal(`M${(+x1).toFixed(1)} ${(+y1).toFixed(1)}L${(+x2).toFixed(1)} ${(+y2).toFixed(1)}`,s,w)+`<polygon points="${(+x2).toFixed(1)},${(+y2).toFixed(1)} ${(bx-uy*aw).toFixed(1)},${(by+ux*aw).toFixed(1)} ${(bx+uy*aw).toFixed(1)},${(by-ux*aw).toFixed(1)}" fill="${colHex(s)}"/>`};
const ft=(x,y,t,a='start')=>`<text class="ft" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}">${t}</text>`;
const fl=(x,y,t,a='start')=>`<text class="fl" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${a}">${t}</text>`;
const fc=(x,y,t)=>`<text class="flt" x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}">${t}</text>`;

/* 3. lap: Rács + Bázis = Kristályszerkezet */
const racsBazis=(()=>{
 /* 1. Rács (3x3 pont) */
 let r='';
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)r+=pont(38+i*32+j*8,108-j*28,3.2,K);
 r+=nyil(38,108,70,108,V,1.7)+fl(54,122,'a₁','middle');
 r+=nyil(38,108,46,80,A,1.7)+fl(28,94,'a₂','end');
 /* 2. Bázis (2 különböző atom) */
 const b=pont(214,84,6.5,V)+pont(236,68,4.6,A)+vonal('M214 84L236 68',K,1.4)+ft(225,112,'2 atomos bázis','middle');
 /* 3. Kristály (minden rácsponton a bázis) */
 let kr='';
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const x=316+i*38+j*10,y=112-j*28;
  kr+=vonal(`M${x} ${y}L${x+14} ${y-10}`,K,1.0)+pont(x,y,4.6,V)+pont(x+14,y-10,3.2,A);
 }
 return svg(468,144,
  `${fc(26,18,'RÁCS (PONTOS TÉR)')}${fc(192,18,'BÁZIS')}${fc(310,18,'KRISTÁLYSZERKEZET')}`
 +r+fl(160,82,'+','middle')+b+fl(280,82,'=','middle')+kr);
})();

/* 4. lap: Primitív cella vs Wigner-Seitz cella (2D hatszögletű/ferde rács) */
const wignerSeitz=(()=>{
 /* bal: primitív cella + alternatív (azonos területű) cella */
 let p1='';
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)p1+=pont(40+i*38+j*14,114-j*30,3.1,K);
 p1+=`<polygon points="40,114 78,114 92,84 54,84" style="fill:rgba(140,29,29,.16);stroke:#8c1d1d;stroke-width:1.6"/>`;
 p1+=`<polygon points="78,114 116,114 168,84 130,84" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.5;stroke-dasharray:4 3"/>`;
 p1+=ft(112,136,'mindkettő 1 rácspont, azonos terület','middle');
 /* jobb: Wigner-Seitz cella 6 szomszéd felezőmerőlegeseiből (hatszögletű rács) */
 const cx=356,cy=78,R=42;
 let ws=pont(cx,cy,3.8,V);
 const hex=[];
 for(let k=0;k<6;k++){
  const a=k*Math.PI/3;
  const nx=cx+R*Math.cos(a),ny=cy+R*Math.sin(a);
  ws+=pont(nx,ny,3.0,K)+vonal(`M${cx} ${cy}L${nx.toFixed(1)} ${ny.toFixed(1)}`,K,.7,SZ);
  const a2=a+Math.PI/6,rw=R/Math.sqrt(3);
  hex.push(`${(cx+rw*Math.cos(a2)).toFixed(1)},${(cy+rw*Math.sin(a2)).toFixed(1)}`);
 }
 ws+=`<polygon points="${hex.join(' ')}" style="fill:rgba(140,29,29,.18);stroke:#8c1d1d;stroke-width:1.9"/>`;
 ws+=ft(cx,136,'felezőmerőlegesek legkisebb cellája','middle');
 return svg(468,148,`${fc(24,16,'PRIMITÍV CELLÁK (1 PONT / CELLA)')}${fc(256,16,'WIGNER–SEITZ-CELLA')}`+p1+ws);
})();

/* 5. lap: Krisztallográfiai korlátozás bizonyítása (a vektor elforgatása +-phi szöggel) */
const korlatozas=(()=>{
 const b1=fc(24,16,'MIÉRT 2 cos ϑ ∈ ℤ?')
  +vonal('M54 96H202',K,1.1,SZ)
  +pont(78,96,3.8,V)+pont(178,96,3.8,V)
  +nyil(78,96,178,96,K,1.7)+fl(128,112,'a','middle')
  /* elforgatott vektorok: phi = 60 fok -> felső szakasz hossza a - 2a cos 60° = 0 (72 foknál nem egész) */
  +nyil(78,96,112,48,V,1.9)+nyil(178,96,144,48,V,1.9)
  +pont(112,48,3.6,A)+pont(144,48,3.6,A)
  +vonal('M112 48H144',A,2.0)+fl(128,40,'b = m·a','middle')
  +fl(96,86,'ϑ')+fl(154,86,'ϑ')
  +ft(128,136,'a − 2a cos ϑ = m·a  ⇒  2 cos ϑ ∈ ℤ','middle');
 /* jobb: ötszög nem csempéz hézagmentesen */
 const poly=(cx,cy,r,rot)=>{
  const pts=[];for(let i=0;i<5;i++){const a=rot+i*T/5;pts.push(`${(cx+r*Math.cos(a)).toFixed(1)},${(cy+r*Math.sin(a)).toFixed(1)}`)}
  return`<polygon points="${pts.join(' ')}" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.5"/>`;
 };
 const b2=fc(264,16,'ÖTSZÖG (72°): MARAD HÉZAG')
  +poly(322,82,28,-Math.PI/2)+poly(372,82,28,Math.PI/2-Math.PI/5)+poly(347,48,28,Math.PI/2)
  +ft(352,136,'2 cos 72° = 0,618 ∉ ℤ','middle');
 return svg(468,148,b1+b2);
})();

/* 7. lap: Az 5 kétdimenziós Bravais-rács */
const bravais2D=(()=>{
 const cell=(x0,ttl,pts,polyPts)=>{
  let s=`${fc(x0,16,ttl)}<polygon points="${polyPts}" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.4"/>`;
  pts.forEach(q=>s+=pont(q[0],q[1],3.4,V));
  return s;
 };
 const c1=cell(18,'FERDE',[[26,104],[66,104],[40,56],[80,56]],'26,104 66,104 80,56 40,56')+ft(53,132,'a≠b, γ≠90°','middle');
 const c2=cell(104,'TÉGLALAP',[[110,104],[164,104],[110,60],[164,60]],'110,104 164,104 164,60 110,60')+ft(137,132,'a≠b, 90°','middle');
 const c3=cell(194,'CENTRÁLT',[[202,104],[256,104],[202,60],[256,60],[229,82]],'202,104 256,104 256,60 202,60')+ft(229,132,'középponttal','middle');
 const c4=cell(288,'NÉGYZET',[[296,104],[342,104],[296,58],[342,58]],'296,104 342,104 342,58 296,58')+ft(319,132,'a=b, 90°','middle');
 const c5=cell(376,'HATSZÖG',[[386,104],[428,104],[407,68],[449,68]],'386,104 428,104 449,68 407,68')+ft(417,132,'a=b, 120°','middle');
 return svg(468,144,c1+c2+c3+c4+c5);
})();

/* 9. lap: A 3 köbös Bravais-rács: SC, BCC, FCC (3D kocka izometrikusan) */
const kobos3=(()=>{
 const cube=(cx,cy,s,extra,ttl,sub)=>{
  const P=(x,y,z)=>[cx+(x-.5)*s+(y-.5)*s*.42,cy-(z-.5)*s-(y-.5)*s*.34];
  const E=[[0,0,0,1,0,0],[0,0,0,0,1,0],[0,0,0,0,0,1],[1,0,0,1,1,0],[1,0,0,1,0,1],[0,1,0,1,1,0],[0,1,0,0,1,1],[0,0,1,1,0,1],[0,0,1,0,1,1],[1,1,1,0,1,1],[1,1,1,1,0,1],[1,1,1,1,1,0]];
  let out=fc(cx-52,16,ttl);
  E.forEach(e=>{const a=P(e[0],e[1],e[2]),b=P(e[3],e[4],e[5]);out+=vonal(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`,K,1.0)});
  for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)for(let z=0;z<=1;z++){const p=P(x,y,z);out+=pont(p[0],p[1],3.6,V)}
  extra.forEach(q=>{const p=P(q[0],q[1],q[2]);out+=pont(p[0],p[1],4.2,A)});
  return out+ft(cx,138,sub,'middle');
 };
 return svg(468,148,
  cube(84,78,52,[],'SC (1 ATOM)','52,4% · z = 6')
 +cube(234,78,52,[[.5,.5,.5]],'BCC (2 ATOM)','68,0% · z = 8')
 +cube(384,78,52,[[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5]],'FCC (4 ATOM)','74,0% · z = 12'));
})();

/* 11. lap: Miller-indexek: (100), (110), (111) síkok kockában */
const miller3=(()=>{
 const planeCube=(cx,cy,s,poly3,ttl,sub)=>{
  const P=(x,y,z)=>[cx+(x-.5)*s+(y-.5)*s*.42,cy-(z-.5)*s-(y-.5)*s*.34];
  const E=[[0,0,0,1,0,0],[0,0,0,0,1,0],[0,0,0,0,0,1],[1,0,0,1,1,0],[1,0,0,1,0,1],[0,1,0,1,1,0],[0,1,0,0,1,1],[0,0,1,1,0,1],[0,0,1,0,1,1],[1,1,1,0,1,1],[1,1,1,1,0,1],[1,1,1,1,1,0]];
  let out=fc(cx-46,16,ttl);
  E.forEach(e=>{const a=P(e[0],e[1],e[2]),b=P(e[3],e[4],e[5]);out+=vonal(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`,K,1.0)});
  const pts=poly3.map(q=>{const p=P(q[0],q[1],q[2]);return`${p[0].toFixed(1)},${p[1].toFixed(1)}`}).join(' ');
  out+=`<polygon points="${pts}" style="fill:rgba(140,29,29,.26);stroke:#8c1d1d;stroke-width:1.9"/>`;
  return out+ft(cx,138,sub,'middle');
 };
 return svg(468,148,
  planeCube(84,78,52,[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],'(100) SÍK','d = a')
 +planeCube(234,78,52,[[1,0,0],[0,1,0],[0,1,1],[1,0,1]],'(110) SÍK','d = a/√2')
 +planeCube(384,78,52,[[1,0,0],[0,1,0],[0,0,1]],'(111) SÍK','d = a/√3'));
})();

/* 12. lap: Síktávolság d_hkl geometriája 2D-ben (h,k) = (2,1) */
const siktav=(()=>{
 const x0=56,y0=116,a=68;
 /* (210) sík: x/(a/2) + y/a = 1 -> (a/2, 0) és (0, a); következő párhuzamos: (a, 0)-tól (0.4a, 1.2a)-ig */
 const x1=x0+a/2,y1=y0-a;
 const fx=x0+0.4*a,fy=y0-0.2*a;
 return svg(468,146,
  `${fc(24,16,'A SÍKTÁVOLSÁG LEVEZETÉSE (210) PÉLDÁN')}`
 +vonal(`M${x0} ${y0}H${x0+a+46}M${x0} ${y0}V26`,K,1.1)
 +vonal(`M${x1} ${y0}L${x0} ${y1}`,V,2.2)
 +vonal(`M${x0+a} ${y0}L${(x0+a*.4).toFixed(1)} ${(y0-a*1.2).toFixed(1)}`,V,1.2,SZ)
 +nyil(x0,y0,fx,fy,A,2.1)+fl(fx+8,fy+4,'d₂₁₀')
 +pont(x1,y0,3.5,V)+ft(x1,y0+14,'a/2','middle')
 +pont(x0,y1,3.5,V)+ft(x0-8,y1+4,'a','end')
 +fl(212,56,'n̂ = (h, k, l) / √(h²+k²+l²)')
 +fl(212,82,'metszet: r = (a/h, 0, 0)')
 +fl(212,108,'d = r · n̂ = a / √(h²+k²+l²)')
 +ft(x0+a+44,y0+14,'x','end')+ft(x0-8,32,'y','end'));
})();

/* 15. lap: HCP (ABAB) vs FCC (ABCABC) rétegezés és tetraéder magasság */
const hcpAbra=(()=>{
 /* bal: A réteg 3 gömb (alapháromszög) + B gömb felette */
 const cx=116,cy=96,r=22;
 const a1=[cx-r,cy+12],a2=[cx+r,cy+12],a3=[cx,cy-26];
 const b1=fc(22,16,'A-RÉTEG ÉS B-MÉLYEDÉS')
  +`<circle cx="${a1[0]}" cy="${a1[1]}" r="${r}" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.4"/>`
  +`<circle cx="${a2[0]}" cy="${a2[1]}" r="${r}" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.4"/>`
  +`<circle cx="${a3[0]}" cy="${a3[1]}" r="${r}" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.4"/>`
  +`<circle cx="${cx}" cy="${cy-1}" r="${r}" style="fill:rgba(140,29,29,.20);stroke:#8c1d1d;stroke-width:1.8;stroke-dasharray:4 3"/>`
  +fl(cx,cy+3,'B','middle')+ft(a1[0],a1[1]+4,'A','middle')+ft(a2[0],a2[1]+4,'A','middle')
  +ft(cx,138,'c/2 = a·√(2/3) ⇒ c/a = 1,633','middle');
 /* jobb: ABAB (HCP) vs ABCABC (FCC) rétegséma */
 const b2=fc(256,16,'RÉTEGSORREND: HCP VS FCC')
  +vonal('M272 114H338M272 86H338M272 58H338M272 30H338',K,.8,SZ)
  +pont(286,114,4.5,A)+pont(320,114,4.5,A)+ft(264,118,'A','end')
  +pont(303,86,4.5,V)+ft(264,90,'B','end')
  +pont(286,58,4.5,A)+pont(320,58,4.5,A)+ft(264,62,'A','end')
  +pont(303,30,4.5,V)+ft(264,34,'B','end')
  +ft(303,138,'HCP (ABAB)','middle')
  /* FCC */
  +vonal('M378 114H446M378 86H446M378 58H446M378 30H446',K,.8,SZ)
  +pont(390,114,4.5,A)+ft(372,118,'A','end')
  +pont(412,86,4.5,V)+ft(372,90,'B','end')
  +pont(434,58,4.5,K)+ft(372,62,'C','end')
  +pont(390,30,4.5,A)+ft(372,34,'A','end')
  +ft(412,138,'FCC (ABCABC)','middle');
 return svg(468,148,b1+b2);
})();

/* 16. lap: CsCl (SC + 2 atom) vs NaCl (FCC + 2 atom, 1 lap vetülete) */
const ionRacs=(()=>{
 /* bal: CsCl kocka (8 sarok Cl arany, 1 testközép Cs vörös) */
 const P=(cx,cy,s,x,y,z)=>[cx+(x-.5)*s+(y-.5)*s*.42,cy-(z-.5)*s-(y-.5)*s*.34];
 const E=[[0,0,0,1,0,0],[0,0,0,0,1,0],[0,0,0,0,0,1],[1,0,0,1,1,0],[1,0,0,1,0,1],[0,1,0,1,1,0],[0,1,0,0,1,1],[0,0,1,1,0,1],[0,0,1,0,1,1],[1,1,1,0,1,1],[1,1,1,1,0,1],[1,1,1,1,1,0]];
 let cs=fc(24,16,'CsCl: SC RÁCS + 2 ATOM');
 E.forEach(e=>{const a=P(108,78,56,e[0],e[1],e[2]),b=P(108,78,56,e[3],e[4],e[5]);cs+=vonal(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`,K,1.0)});
 for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)for(let z=0;z<=1;z++){const p=P(108,78,56,x,y,z);cs+=pont(p[0],p[1],4.2,A)}
 const mid=P(108,78,56,.5,.5,.5);cs+=pont(mid[0],mid[1],5.8,V)+ft(108,138,'nem BCC: eltérő ionok (a=4,11 Å)','middle');
 /* jobb: NaCl (100) lapja: 3x3 sakktábla */
 let na=fc(256,16,'NaCl (100) LAPJA: FCC + 2 ATOM');
 na+=vonal('M296 42H416M296 80H416M296 118H416M296 42V118M356 42V118M416 42V118',K,.9);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const isCl=(i+j)%2===0;
  na+=pont(296+i*60,42+j*38,isCl?6.0:4.0,isCl?A:V);
 }
 na+=ft(356,138,'váltakozó Na⁺ és Cl⁻ (a=5,63 Å)','middle');
 return svg(468,148,cs+na);
})();

/* 17. lap: Gyémánt szerkezet (001) vetülete magasságokkal (0, 1/4, 1/2, 3/4) + tetraéder */
const gyemantAbra=(()=>{
 /* bal: 2D vetület (Kittel Fig. 22) */
 const x0=54,y0=34,s=88;
 let b1=fc(22,16,'GYÉMÁNT (001) VETÜLETE')
  +`<rect x="${x0}" y="${y0}" width="${s}" height="${s}" style="fill:rgba(133,96,34,.07);stroke:#241c14;stroke-width:1.4"/>`;
 /* kötések a 4 belső atomhoz */
 const inner=[[0.25,0.25,'1/4'],[0.75,0.75,'1/4'],[0.75,0.25,'3/4'],[0.25,0.75,'3/4']];
 const links=[[[0,0],[.25,.25]],[[.5,0],[.25,.25]],[[0,.5],[.25,.25]],[[.5,.5],[.25,.25]],
  [[1,1],[.75,.75]],[[.5,1],[.75,.75]],[[1,.5],[.75,.75]],[[.5,.5],[.75,.75]],
  [[1,0],[.75,.25]],[[.5,0],[.75,.25]],[[1,.5],[.75,.25]],[[.5,.5],[.75,.25]],
  [[0,1],[.25,.75]],[[.5,1],[.25,.75]],[[0,.5],[.25,.75]],[[.5,.5],[.25,.75]]];
 links.forEach(([p,q])=>b1+=vonal(`M${(x0+p[0]*s).toFixed(1)} ${(y0+p[1]*s).toFixed(1)}L${(x0+q[0]*s).toFixed(1)} ${(y0+q[1]*s).toFixed(1)}`,K,.9));
 /* külső FCC pontok (0 és 1/2) */
 [[0,0],[1,0],[0,1],[1,1],[.5,.5]].forEach(([u,v])=>b1+=pont(x0+u*s,y0+v*s,4.2,A));
 [[.5,0],[.5,1],[0,.5],[1,.5]].forEach(([u,v])=>b1+=pont(x0+u*s,y0+v*s,4.2,K));
 inner.forEach(([u,v,lbl])=>b1+=pont(x0+u*s,y0+v*s,4.8,V)+ft(x0+u*s+7,y0+v*s+3,lbl));
 b1+=ft(98,138,'magasság: 0, 1/4, 1/2, 3/4','middle');
 /* jobb: tetraéder 109,47 fok */
 const cx=344,cy=80;
 const t1=[cx,cy-42],t2=[cx-40,cy+24],t3=[cx+40,cy+24],t4=[cx+14,cy+4];
 const b2=fc(256,16,'TETRAÉDERES KÖTÉS (109,47°)')
  +vonal(`M${t1}L${t2}L${t3}Z`,K,.9,SZ)
  +[t1,t2,t3,t4].map(q=>vonal(`M${cx} ${cy}L${q[0]} ${q[1]}`,V,2.0)+pont(q[0],q[1],4.2,A)).join('')
  +pont(cx,cy,5.0,V)+fl(cx+10,cy-18,'109,47°')
  +ft(cx,138,'d = a√3/4 · kitöltés 34,0%','middle');
 return svg(468,148,b1+b2);
})();

/* 21. lap: Mérnöki kitérő: Si hasadási sík (111) és fémek csúszási síkjai */
const ostyaAbra=(()=>{
 const b1=fc(24,16,'SZILÍCIUM-OSTYA ÉS [110] LAPOLÁS')
  +`<circle cx="114" cy="80" r="42" style="fill:rgba(133,96,34,.12);stroke:#241c14;stroke-width:1.6"/>`
  +vonal('M92 116H136',V,2.6)+fl(114,132,'[110] tájoló lap','middle')
  +vonal('M84 52H144M84 80H144M84 106H144M84 52V106M114 52V106M144 52V106',K,.8);
 const b2=fc(258,16,'CSÚSZÁS FCC (111) SÍKON')
  +vonal('M276 92H432',V,1.8,SZ)
  +nyil(304,76,386,76,V,2.1)+nyil(386,108,304,108,A,2.1)
  +[288,314,340,366,392,418].map(x=>pont(x,64,5,A)+pont(x,118,5,K)).join('')
  +ft(354,138,'12 csúszási rendszer → képlékeny réz','middle');
 return svg(468,148,b1+b2);
})();

KV.lapok('kittel',String.raw`
<section class="pg chap" data-name="1. fejezet · Kristályszerkezet">
  <p class="kicker">1. fejezet, kristályszerkezet</p>
  <h2>A rács ritmusa, amelyből az anyag felépül</h2>
  <p class="dropcap">Miért törik a konyhasó mindig derékszögű kockákra, miért kemény a gyémánt, és miért hajlítható meg könnyedén a rézhuzal? A szilárdtestfizika válasza az atomok térbeli rendjével kezdődik: a kristályokban az atomok végtelenbe ismétlődő, szabályos térbeli hálót alkotnak.</p>
  <figure class="fig">${racsBazis}<figcaption>A kristálytan alapképlete: a <i>rács</i> tisztán matematikai ponthalmaz, a <i>bázis</i> az egyetlen rácspontra tűzött atomcsoport; a kettő együtt adja a valódi kristályt.</figcaption></figure>
  <p>Formálisan egy háromdimenziós <i>Bravais-rács</i> minden pontja elérhető három nem egysíkú $\mathbf a_1,\mathbf a_2,\mathbf a_3$ <i>primitív eltolásvektor</i> egész számú lineáris kombinációjaként:</p>
  <div class="formula">$$\mathbf T=u_1\mathbf a_1+u_2\mathbf a_2+u_3\mathbf a_3,\qquad u_1,u_2,u_3\in\mathbb Z$$</div>
  <p>Ha a rács minden pontjához odatesszük ugyanazt az $s$ atomból álló <i>bázist</i> ($\mathbf r_j=x_j\mathbf a_1+y_j\mathbf a_2+z_j\mathbf a_3$), megkapjuk a kristályt. A bázis állhat egyetlen atomból (réz, vas), két atomból (NaCl, szilícium), de fehérjekristályokban akár több ezer atomból is.</p>
  <span class="folio">3</span>
</section>

<section class="pg chap" data-name="1-1 · Primitív cella és Wigner–Seitz-cella">
  <p class="kicker">1-1, a legkisebb építőkocka</p>
  <h2>Primitív elemi cella és a Wigner–Seitz-szerkesztés</h2>
  <p class="dropcap">Ha a kristályt ismétlődő téglákból akarjuk összerakni, az $\mathbf a_1,\mathbf a_2,\mathbf a_3$ vektorok által kifeszített paralelepipedont nevezzük <i>elemi cellának</i>. A cella pontosan akkor <i>primitív</i>, ha térfogata a lehető legkisebb, azaz összesen <i>egyetlen</i> rácspontot tartalmaz (a 8 sarokpont mindegyike $8$ szomszédos cellához tartozik, így $8\cdot\frac{1}{8}=1$):</p>
  <div class="formula">$$V_c=|\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)|$$</div>
  <figure class="fig">${wignerSeitz}<figcaption>Balra: ugyanarra a rácsra végtelen sok eltérő alakú primitív cella választható, de a területük (térfogatuk) mindig azonos. Jobbra: a Wigner–Seitz-cella a rács teljes szimmetriáját megőrzi.</figcaption></figure>
  <p><b>Primitív kontra konvencionális cella.</b> Gyakran kényelmesebb egy nagyobb, derékszögű <i>konvencionális</i> kockacellát választani (például a BCC $2$ és az FCC $4$ rácspontos kockáját), mert azonnal látszik rajta a köbös szimmetria, még akkor is, ha nem primitív.</p>
  <p><b>A Wigner–Seitz-cella szerkesztése (3 lépésben):</b> (1) válassz egy rácspontot, és kösd össze a legközelebbi szomszédaival; (2) mindegyik összekötő szakasz felezőpontjába állíts rá merőleges síkot; (3) az így bezárt legkisebb térfogatú test pontosan $1$ rácspontot foglal magában, és pontosan ugyanaz a térfogata ($V_c$), mint bármely primitív cellának. A 2. fejezetben ugyanezzel a szerkesztéssel születik meg az első Brillouin-zóna.</p>
  <span class="folio">4</span>
</section>

<section class="pg chap" data-name="1-1 · A krisztallográfiai korlátozás tétele">
  <p class="kicker">1-1, szimmetria és periodicitás</p>
  <h2>Miért nem létezik ötszögletű periodikus kristály?</h2>
  <p class="dropcap">A természet tele van ötszögletű virágokkal és tengeri csillagokkal, mégsem nő egyetlen szabályos, periodikus kristály sem $5$-fogású ($72^\circ$-os) forgásszimmetriával. Miért? A választ egy háromsoros geometriai bizonyítás adja meg (átjáró a II. és VI. kötethez).</p>
  <figure class="fig">${korlatozas}<figcaption>Balra: ha egy rácsot $\pm\vartheta$ szöggel elforgatva önmagába viszünk, a felső rácspontok távolságának is a legrövidebb $a$ rácsvektor egész többszörösének kell lennie. Jobbra: szabályos ötszögekkel hézagmentesen nem lehet kicsempézni a síkot.</figcaption></figure>
  <p><b>Lépésenkénti bizonyítás:</b> vegyünk két szomszédos rácspontot a legrövidebb $a$ távolságra egymástól. Tegyük fel, hogy a rács minden pontja körül $\vartheta=2\pi/n$ szöggel elforgatva is önmagába megy át. Forgassuk el a bal oldali $\mathbf a$ vektort $+\vartheta$-val, a jobb oldalit $-\vartheta$-val: a két végpont is rácspont lesz.</p>
  <p>Az e két felső rácspont közötti távolság $b=a-2a\cos\vartheta.$ Mivel mindkettő rácspont az $a$-val párhuzamos egyenesen, $b$-nek az $a$ egész számú többszörösének kell lennie ($b=m\cdot a,\;m\in\mathbb Z$):</p>
  <div class="formula">$$a-2a\cos\vartheta=m\,a\implies 2\cos\vartheta=1-m\in\mathbb Z$$</div>
  <p>Mivel $|\cos\vartheta|\le 1,$ a $2\cos\vartheta$ egész érték csak $-2,\;-1,\;0,\;1,\;2$ lehet. Ezek pontosan a $\vartheta=180^\circ,\;120^\circ,\;90^\circ,\;60^\circ,\;360^\circ$ forgatások, vagyis kizárólag az <b>$n=1,\;2,\;3,\;4,\;6$-fogású</b> forgástengelyek engedélyezettek. Az $n=5$-nél $2\cos 72^\circ\approx 0{,}618\notin\mathbb Z.$</p>
  <span class="folio">5</span>
</section>

<section class="pg chap" data-name="1-1 · Kidolgozott feladatok">
  <p class="kicker">1-1, kidolgozott feladatok</p>
  <h2>Primitív cellák területe és a szimmetriateszt</h2>
  <ol class="steps">
    <li><b>Egy 2D rács primitív vektorai $\mathbf a_1=(3,0)$ és $\mathbf a_2=(1,2).$ Számold ki a primitív cella területét, majd ellenőrizd, hogy $\mathbf a_1'=\mathbf a_1+\mathbf a_2$ és $\mathbf a_2'=\mathbf a_1+2\mathbf a_2$ ugyancsak primitív vektorpár-e.</b>
      <br><i>1. lépés (terület):</i> a 2D keresztszorzat (determináns) szerint $A_c=|\det\bigl(\begin{smallmatrix}3 & 1\\ 0 & 2\end{smallmatrix}\bigr)|=|3\cdot 2-1\cdot 0|=6.$
      <br><i>2. lépés (új vektorok):</i> $\mathbf a_1'=(4,2),$ $\mathbf a_2'=(5,4).$ Az új cella területe $A_c'=|4\cdot 4-2\cdot 5|=|16-10|=6=A_c.$
      <br><i>3. lépés (következtetés):</i> mivel az átmeneti mátrix $\bigl(\begin{smallmatrix}1 & 1\\ 1 & 2\end{smallmatrix}\bigr)$ egész elemű és determinánsa $+1,$ pontosan ugyanazt a rácsot feszíti ki és primitív.</li>
    <li><b>Ellenőrizd a $2\cos(360^\circ/n)\in\mathbb Z$ feltételt minden $n=1\dots 8$ forgásszimmetriára.</b>
      <br><i>Kiértékelés:</i>
      $n=1$: $2\cos 360^\circ=2\in\mathbb Z;$
      $n=2$: $2\cos 180^\circ=-2\in\mathbb Z;$
      $n=3$: $2\cos 120^\circ=-1\in\mathbb Z;$
      $n=4$: $2\cos 90^\circ=0\in\mathbb Z;$
      $n=5$: $2\cos 72^\circ\approx 0{,}618\notin\mathbb Z$ (tilos);
      $n=6$: $2\cos 60^\circ=1\in\mathbb Z;$
      $n=7$: $2\cos 51{,}4^\circ\approx 1{,}247\notin\mathbb Z$ (tilos);
      $n=8$: $2\cos 45^\circ=\sqrt 2\approx 1{,}414\notin\mathbb Z$ (tilos).
      <br><i>Összegzés:</i> pontosan az $n\in\{1,2,3,4,6\}$ forgástengelyek létezhetnek.</li>
  </ol>
  <span class="folio">6</span>
</section>

<section class="pg chap" data-name="1-2 · Az 5 kétdimenziós Bravais-rács">
  <p class="kicker">1-2, rácsok osztályozása</p>
  <h2>Hány különböző rács létezik a síkban?</h2>
  <p class="dropcap">Ha a kristályrácsokat a szimmetriáik alapján csoportosítjuk, nem végtelen sok alapformát kapunk: a síkban pontosan <b>5 Bravais-rács</b> létezik (egy általános és négy különleges szimmetriájú eset).</p>
  <figure class="fig">${bravais2D}<figcaption>Az öt kétdimenziós Bravais-rács: a ferde rács az általános eset; a négyzet, a téglalap, a centrált téglalap és a hatszögletű rács speciális szimmetriákat ad hozzá.</figcaption></figure>
  <ol class="steps">
    <li><b>Ferde rács (általános):</b> $|\mathbf a_1|\ne|\mathbf a_2|,$ $\gamma\ne 90^\circ.$ Csak $1$- és $2$-fogású forgásszimmetriája van.</li>
    <li><b>Téglalap és centrált téglalap:</b> $\gamma=90^\circ,$ $a_1\ne a_2,$ tükörszimmetria a tengelyekre. A centrált téglalap kétféleképp is leírható: derékszögű, $2$ pontos konvencionális cellával vagy rombusz alakú primitív cellával.</li>
    <li><b>Négyzetrács:</b> $a_1=a_2,\;\gamma=90^\circ$ ($4$-fogású forgástengely). Miért nincs külön „centrált négyzetrács”? Mert ha egy négyzet közepébe rácspontot teszel, $45^\circ$-kal elforgatva pontosan egy $a/\sqrt 2$ oldalú közönséges négyzetrácsot kapsz.</li>
    <li><b>Hatszögletű (hexagonális) rács:</b> $a_1=a_2,\;\gamma=120^\circ$ ($6$-fogású szimmetria).</li>
  </ol>
  <span class="folio">7</span>
</section>

<section class="pg chap" data-name="1-2 · A 7 kristályrendszer és 14 3D Bravais-rács">
  <p class="kicker">1-2, térbeli rácsok</p>
  <h2>A hét kristályrendszer és a 14 Bravais-rács</h2>
  <p class="dropcap">Három dimenzióban a pontszimmetriák hét <i>kristályrendszerbe</i> rendezik a lehetséges elemi cellákat (a tengelyhosszak $a_1,a_2,a_3$ és a bezárt $\alpha,\beta,\gamma$ szögek alapján). Ha megvizsgáljuk, melyekbe tehető újabb szimmetriát nem rontó rácspont (testközép I, lapközép F vagy alapközép C), pontosan <b>14 térbeli Bravais-rács</b> adódik.</p>
  <table class="mtab">
    <thead><tr><th>Rendszer</th><th>Rácsok</th><th>Tengelyek és szögek</th></tr></thead>
    <tbody>
      <tr><td>Triklin</td><td>1 (P)</td><td>$a_1\ne a_2\ne a_3,$ $\alpha\ne\beta\ne\gamma$</td></tr>
      <tr><td>Monoklin</td><td>2 (P, C)</td><td>$a_1\ne a_2\ne a_3,$ $\alpha=\gamma=90^\circ\ne\beta$</td></tr>
      <tr><td>Ortorombos</td><td>4 (P, C, I, F)</td><td>$a_1\ne a_2\ne a_3,$ $\alpha=\beta=\gamma=90^\circ$</td></tr>
      <tr><td>Tetragonális</td><td>2 (P, I)</td><td>$a_1=a_2\ne a_3,$ $\alpha=\beta=\gamma=90^\circ$</td></tr>
      <tr><td>Köbös</td><td>3 (SC, BCC, FCC)</td><td>$a_1=a_2=a_3,$ $\alpha=\beta=\gamma=90^\circ$</td></tr>
      <tr><td>Trigonális</td><td>1 (P)</td><td>$a_1=a_2=a_3,$ $\alpha=\beta=\gamma\lt 120^\circ$</td></tr>
      <tr><td>Hexagonális</td><td>1 (P)</td><td>$a_1=a_2\ne a_3,$ $\alpha=\beta=90^\circ,\;\gamma=120^\circ$</td></tr>
    </tbody>
  </table>
  <p>A fémek, az ionkristályok és a félvezetők túlnyomó többsége a legmagasabb szimmetriájú <b>köbös</b> és <b>hexagonális</b> rendszerekben kristályosodik: ezért a következő két lapon a három köbös rácsot számoljuk végig alapoktól.</p>
  <span class="folio">8</span>
</section>

<section class="pg chap" data-name="1-2 · A három köbös rács és a térkitöltés">
  <p class="kicker">1-2, SC, BCC és FCC</p>
  <h2>A három köbös rács és a gömbök térkitöltése</h2>
  <p class="dropcap">Képzeljünk el kemény, egyforma $r$ sugarú atomgömböket, amelyek a legközelebbi szomszédaikkal érintkeznek. Mennyi teret töltenek ki a kockából (<i>térkitöltési tényező</i>, $f=\frac{N\cdot\frac{4}{3}\pi r^3}{a^3}$), és hány legközelebbi szomszédja (<i>koordinációs száma</i>, $z$) van egy atomnak?</p>
  <figure class="fig">${kobos3}<figcaption>Az egyszerű köbös (SC), tércentrált köbös (BCC) és lapcentrált köbös (FCC) konvencionális cellák. A lapközéppontokban elhelyezkedő atomok egyenként fél-fél atommal számítanak a kockába.</figcaption></figure>
  <ol class="steps">
    <li><b>SC (egyszerű köbös):</b> $N=8\cdot\frac{1}{8}=1$ atom/cella, $z=6.$ A gömbök a kocka éle mentén érintkeznek: $2r=a\implies r=a/2.$ Térkitöltés: $f=\frac{\frac{4}{3}\pi(a/2)^3}{a^3}=\frac{\pi}{6}\approx 52{,}4\%.$ (Ritka, egyetlen elem: a polónium.)</li>
    <li><b>BCC (tércentrált köbös):</b> $N=8\cdot\frac{1}{8}+1=2$ atom/cella, $z=8.$ A gömbök a <i>testátló</i> ($a\sqrt 3$) mentén érintkeznek: $4r=a\sqrt 3\implies r=\frac{\sqrt 3}{4}a.$ Térkitöltés: $f=\frac{2\cdot\frac{4}{3}\pi(\sqrt 3/4)^3}{1}=\frac{\pi\sqrt 3}{8}\approx 68{,}0\%$ (pl. vas, króm, volfrám).</li>
    <li><b>FCC (lapcentrált köbös):</b> $N=8\cdot\frac{1}{8}+6\cdot\frac{1}{2}=4$ atom/cella, $z=12.$ A gömbök a <i>lapátló</i> ($a\sqrt 2$) mentén érintkeznek: $4r=a\sqrt 2\implies r=\frac{\sqrt 2}{4}a.$ Térkitöltés: $f=\frac{4\cdot\frac{4}{3}\pi(\sqrt 2/4)^3}{1}=\frac{\pi\sqrt 2}{6}\approx 74{,}0\%$ (pl. réz, alumínium, arany).</li>
  </ol>
  <span class="folio">9</span>
</section>

<section class="pg chap" data-name="1-2 · Kidolgozott feladatok">
  <p class="kicker">1-2, kidolgozott feladatok</p>
  <h2>BCC és FCC primitív cellák térfogata</h2>
  <ol class="steps">
    <li><b>Írd fel a BCC rács primitív eltolásvektorait a kocka közepéből a sarkok felé mutatva, és számold ki a primitív cella térfogatát vegyes szorzattal.</b>
      <br><i>1. lépés (primitív vektorok):</i> a $(0,0,0)$ pontból a szomszédos testközéppontokba vezető három vektor: $\mathbf a_1=\frac{a}{2}(-1,1,1),$ $\mathbf a_2=\frac{a}{2}(1,-1,1),$ $\mathbf a_3=\frac{a}{2}(1,1,-1).$
      <br><i>2. lépés (keresztszorzat):</i> $\mathbf a_2\times\mathbf a_3=\frac{a^2}{4}\bigl((1-1),\;(1+1),\;(1+1)\bigr)=\frac{a^2}{4}(0,2,2).$
      <br><i>3. lépés (térfogat):</i> $V_c=|\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)|=\frac{a^3}{8}|0+2+2|=\frac{a^3}{2}.$ Valóban fele a konvencionális $a^3$ kockának, mert abban $2$ rácspont van.</li>
    <li><b>Ugyanezt végezd el az FCC rácsra, és igazold, hogy a legközelebbi szomszédtávolság $d=a/\sqrt 2.$</b>
      <br><i>1. lépés (primitív vektorok):</i> a sarokpontból a három szomszédos lapközépbe vezető vektorok: $\mathbf a_1=\frac{a}{2}(0,1,1),$ $\mathbf a_2=\frac{a}{2}(1,0,1),$ $\mathbf a_3=\frac{a}{2}(1,1,0).$
      <br><i>2. lépés (távolság):</i> mindhárom hossza $\|\mathbf a_1\|=\frac{a}{2}\sqrt{0+1+1}=\frac{a\sqrt 2}{2}=\frac{a}{\sqrt 2}\approx 0{,}707\,a.$
      <br><i>3. lépés (térfogat):</i> $\mathbf a_2\times\mathbf a_3=\frac{a^2}{4}(-1,1,1),$ innen $V_c=\frac{a^3}{8}|0+1+1|=\frac{a^3}{4}$ (a konvencionális kockában $4$ rácspont van).</li>
  </ol>
  <span class="folio">10</span>
</section>

<section class="pg chap" data-name="1-3 · Kristálysíkok és Miller-indexek">
  <p class="kicker">1-3, síkok és irányok jelölése</p>
  <h2>Miller-indexek $(hkl)$: hogyan adunk nevet egy síknak?</h2>
  <p class="dropcap">Amikor röntgensugár verődik vissza egy kristályról (2. fejezet), vagy egy kristály kettéhasad, párhuzamos atomi síkok egész családja játszik szerepet. A síkok tájolását három kis egész számmal, a <i>Miller-indexekkel</i> $(hkl)$ adjuk meg.</p>
  <figure class="fig">${miller3}<figcaption>A három legfontosabb köbös kristálysík: a $(100)$ kockalap, a $(110)$ lapátlósík és a $(111)$ háromszögletű sík (ez az FCC legsűrűbben pakolt síkja).</figcaption></figure>
  <p><b>A $(hkl)$ meghatározása pontosan 3 lépésben:</b></p>
  <ol class="steps">
    <li><b>Tengelymetszetek:</b> olvasd le, hol metszi a sík az $\mathbf a_1,\mathbf a_2,\mathbf a_3$ tengelyeket (a rácsállandók egységeiben). Ha a sík párhuzamos egy tengellyel, a metszet $\infty.$</li>
    <li><b>Reciprokok:</b> vedd a három szám reciprokát ($1/\infty=0$).</li>
    <li><b>Egésszé alakítás:</b> szorozd meg a legkisebb pozitív egésszel, amely mindhárom törtet eltünteti, és írd zárójelbe: $(hkl).$ Negatív tengelymetszetnél felülvonást írunk: $(\bar 1 0 0).$</li>
  </ol>
  <p><b>Példa:</b> ha a sík metszetei $(2,\;3,\;\infty),$ a reciprokok $(\frac{1}{2},\;\frac{1}{3},\;0),$ hattal szorozva $(320).$ A szimmetriával ekvivalens síkcsaládot kapcsos zárójellel jelöljük ($\{100\}$ a kocka mind a 6 lapja), a rácsirányt pedig szögletessel: $[hkl]=h\mathbf a_1+k\mathbf a_2+l\mathbf a_3.$</p>
  <span class="folio">11</span>
</section>

<section class="pg chap" data-name="1-3 · Síktávolság és síkok hajlásszöge">
  <p class="kicker">1-3, pontos vektoros képletek</p>
  <h2>Szomszédos $(hkl)$ síkok távolsága és szöge</h2>
  <p class="dropcap">Két alapvető geometriai kérdésre lesz szükségünk a röntgendiffrakcióhoz: milyen messze vannak egymástól a szomszédos $(hkl)$ síkok ($d_{hkl}$), és mekkora szöget zár be két különböző sík?</p>
  <figure class="fig">${siktav}<figcaption>Az origón átmenő és az ahhoz legközelebbi $(hkl)$ sík távolságát úgy kapjuk meg, hogy bármely tengelymetszetet rávetítünk a sík $\hat{\mathbf n}$ egységnormálisára.</figcaption></figure>
  <p><b>Levezetés lépésről lépésre (ortogonális tengelyek $a_1,a_2,a_3$):</b> a tengelyeket $\frac{a_1}{h},$ $\frac{a_2}{k},$ $\frac{a_3}{l}$ pontokban metsző sík egyenlete $\frac{x}{a_1/h}+\frac{y}{a_2/k}+\frac{z}{a_3/l}=1,$ azaz $\frac{h}{a_1}x+\frac{k}{a_2}y+\frac{l}{a_3}z=1.$ A síkra merőleges normálvektor tehát $\mathbf n=(\frac{h}{a_1},\;\frac{k}{a_2},\;\frac{l}{a_3}).$ Mivel az origó és az $\mathbf n\cdot\mathbf r=1$ sík távolsága $1/\|\mathbf n\|,$ azonnal kapjuk:</p>
  <div class="formula">$$\begin{aligned}d_{hkl}&=\frac{1}{\sqrt{(h/a_1)^2+(k/a_2)^2+(l/a_3)^2}}\\ \xrightarrow{\text{köbös}}\quad d_{hkl}&=\frac{a}{\sqrt{h^2+k^2+l^2}}\end{aligned}$$</div>
  <p><b>Köbös rácsban extra ajándék:</b> mivel $a_1=a_2=a_3=a,$ a $(hkl)$ sík normálvektora pontosan a $[hkl]$ rácsirány. Ezért két sík ($(h_1k_1l_1)$ és $(h_2k_2l_2)$) hajlásszöge egyszerűen a két normálvektor szöge:</p>
  <div class="formula">$$\cos\varphi=\frac{h_1h_2+k_1k_2+l_1l_2}{\sqrt{h_1^2+k_1^2+l_1^2}\sqrt{h_2^2+k_2^2+l_2^2}}$$</div>
  <span class="folio">12</span>
</section>

<section class="pg chap" data-name="1-3 · Kidolgozott feladatok">
  <p class="kicker">1-3, kidolgozott feladatok</p>
  <h2>FCC síksűrűségek és kristálysíkok hajlásszöge</h2>
  <ol class="steps">
    <li><b>Számold ki egy $a$ rácsállandójú FCC kristály $(100),$ $(110)$ és $(111)$ síkjainak felületi atomsűrűségét (atom/$a^2$), és rendezd őket sűrűség szerint.</b>
      <br><i>1. $(100)$ sík (terület $a^2$):</i> $4$ sarokatom ($\frac{1}{4}$-ed résszel) + $1$ lapközép = $2$ atom $\implies \rho_{100}=\frac{2}{a^2}=2{,}00\,a^{-2}.$
      <br><i>2. $(110)$ sík (téglalap $a\times a\sqrt 2$):</i> $4$ sarok ($\frac{1}{4}$) + $2$ élközép ($\frac{1}{2}$) = $2$ atom $\implies \rho_{110}=\frac{2}{a^2\sqrt 2}=\frac{\sqrt 2}{a^2}\approx 1{,}414\,a^{-2}.$
      <br><i>3. $(111)$ sík (egyenlő oldalú háromszög $a\sqrt 2$ oldallal):</i> területe $\frac{\sqrt 3}{4}(a\sqrt 2)^2=\frac{\sqrt 3}{2}a^2.$ Atomok: $3$ sarok ($\frac{1}{6}$, mert $60^\circ/360^\circ$) + $3$ oldalfelező ($\frac{1}{2}$) = $2$ atom $\implies \rho_{111}=\frac{2}{(\sqrt 3/2)a^2}=\frac{4}{\sqrt 3}\,a^{-2}\approx 2{,}309\,a^{-2}.$
      <br><i>Sorrend:</i> $\rho_{111}\gt\rho_{100}\gt\rho_{110}.$ A $(111)$ a legsűrűbb sík.</li>
    <li><b>Mekkora szöget zár be köbös kristályban a $(111)$ sík a $(100)$ és a $(110)$ síkkal?</b>
      <br><i>1. $(111)$ és $(100)$:</i> $\cos\varphi_1=\frac{1\cdot 1+0+0}{\sqrt 3\cdot 1}=\frac{1}{\sqrt 3}\implies \varphi_1\approx 54{,}74^\circ.$
      <br><i>2. $(111)$ és $(110)$:</i> $\cos\varphi_2=\frac{1\cdot 1+1\cdot 1+0}{\sqrt 3\cdot\sqrt 2}=\frac{2}{\sqrt 6}=\sqrt{\frac{2}{3}}\implies \varphi_2\approx 35{,}26^\circ$ (és valóban $54{,}74^\circ+35{,}26^\circ=90^\circ$).</li>
  </ol>
  <span class="folio">13</span>
</section>

<section class="pg chap" data-name="1-4 · Hexagonális legsűrűbb illeszkedés (HCP)">
  <p class="kicker">1-4, rétegezés és az ideális c/a</p>
  <h2>HCP és FCC: két módja a gömbök legsűrűbb pakolásának</h2>
  <p class="dropcap">Hogyan tudsz azonos méretű narancsokat a lehető legsűrűbben egymásra halmozni? Az első síkban (<i>A</i> réteg) minden gömböt $6$ másik vesz körül (hatszögletű háló). A második réteget (<i>B</i>) az <i>A</i> réteg mélyedéseibe helyezed. A harmadik rétegnél viszont <i>két</i> egyenrangú választásod van:</p>
  <figure class="fig">${hcpAbra}<figcaption>Ha a harmadik réteg pontosan az első fölé kerül ($ABAB\dots$), HCP szerkezetet kapsz; ha a még üres $C$ mélyedésekbe rakod ($ABCABC\dots$), az pontosan az FCC szerkezet a $(111)$ sík irányából nézve.</figcaption></figure>
  <p>Mindkét szerkezetben minden atomnak pontosan $z=12$ legközelebbi szomszédja van ($6$ saját síkjában, $3$ alatta, $3$ felette), és mindkettő eléri a háromdimenziós gömbpakolás abszolút maximumát: $f=\frac{\pi\sqrt 2}{6}\approx 74{,}05\%$ (Kepler sejtése).</p>
  <p><b>Az ideális $c/a$ arány (HCP):</b> az <i>A</i> réteg három érintkező gömbje és a felettük ülő <i>B</i> gömb egy $a$ élű szabályos tetraédert alkot. Az alapháromszög súlypontjának távolsága a csúcstól $R_b=\frac{a}{\sqrt 3}.$ Pitagorasz-tétellel a <i>B</i> réteg magassága ($c/2$):</p>
  <div class="formula">$$\frac{c}{2}=\sqrt{a^2-\left(\frac{a}{\sqrt 3}\right)^2}=a\sqrt{\frac{2}{3}}\implies \frac{c}{a}=\sqrt{\frac{8}{3}}\approx 1{,}633$$</div>
  <p>A magnézium ($c/a\approx 1{,}62$) és a kobalt szinte pontosan követi az ideális értéket, míg a cinknél ($c/a\approx 1{,}86$) a rétegek kissé megnyúltak.</p>
  <span class="folio">14</span>
</section>

<section class="pg chap" data-name="1-4 · Ionkristályok: NaCl és CsCl">
  <p class="kicker">1-4, kétatomos bázis a gyakorlatban</p>
  <h2>Konyhasó (NaCl) és cézium-klorid (CsCl): miért nem BCC a CsCl?</h2>
  <p class="dropcap">Itt látszik meg igazán, miért volt létfontosságú a 3. lapon szétválasztani a <i>rácsot</i> és a <i>bázist</i>. A két legismertebb ionkristály, a $\text{CsCl}$ és az $\text{NaCl}$ első ránézésre megtévesztő lehet.</p>
  <figure class="fig">${ionRacs}<figcaption>Balra: a CsCl-ben a sarokponton $\text{Cl}^-$, a testközépen viszont $\text{Cs}^+$ ül: a két hely nem ekvivalens, tehát a rács egyszerű köbös (SC) kétatomos bázissal. Jobbra: az NaCl egy $(100)$ lapja.</figcaption></figure>
  <ol class="steps">
    <li><b>Cézium-klorid ($\text{CsCl}$, $a=4{,}11\;\text{\AA}$):</b> a kocka sarkain $\text{Cl}^-$ ionok, a testközépen egy $\text{Cs}^+$ ion ül. Miért <i>nem</i> BCC Bravais-rács ez? Mert a Bravais-rács definíciója szerint minden rácspont környezete azonos; itt a $(0,0,0)$-ból a $(\frac{1}{2},\frac{1}{2},\frac{1}{2})$ eltolás $\text{Cl}^-$-t $\text{Cs}^+$-ba vinne, ami más atom. Tehát a rács <b>SC</b>, a bázis pedig $\text{Cl}^-(0,0,0)$ és $\text{Cs}^+(\frac{1}{2},\frac{1}{2},\frac{1}{2}).$ Egy cellában $1$ db $\text{CsCl}$ egység van, minden ionnak $8$ ellentétes szomszédja van $\frac{\sqrt 3}{2}a\approx 3{,}559\;\text{\AA}$ távolságra.</li>
    <li><b>Konyhasó ($\text{NaCl}$, $a=5{,}63\;\text{\AA}$):</b> a rács <b>FCC</b>, a bázis pedig $\text{Cl}^-(0,0,0)$ és $\text{Na}^+(\frac{1}{2},0,0)$ (vagy ekvivalensen $(\frac{1}{2},\frac{1}{2},\frac{1}{2})$). Így a konvencionális kockában $4$ db $\text{NaCl}$ molekulaegység ($4\;\text{Na}^+$ és $4\;\text{Cl}^-$) található, minden ionnak $6$ legközelebbi ellentétes szomszédja van $a/2=2{,}815\;\text{\AA}$ távolságban.</li>
  </ol>
  <span class="folio">15</span>
</section>

<section class="pg chap" data-name="1-4 · A gyémánt- és a cinkblende-szerkezet">
  <p class="kicker">1-4, félvezetők rácsa</p>
  <h2>Gyémánt és ZnS: nyitott, merev tetraéderháló</h2>
  <p class="dropcap">A szén (gyémánt), a szilícium ($a=5{,}430\;\text{\AA}$) és a germánium ($a=5{,}658\;\text{\AA}$) nem tömör fémrácsban, hanem a jóval szellősebb <i>gyémánt-szerkezetben</i> kristályosodik, mert négy irányított kovalens kötést alakítanak ki.</p>
  <figure class="fig">${gyemantAbra}<figcaption>Balra: a gyémánt elemi cellájának $(001)$ vetülete (a számok a $z$-magasságok az $a$ egységében). Jobbra: minden atom pontosan $4$ szomszédhoz kötődik $109{,}47^\circ$-os tetraéderes szögben.</figcaption></figure>
  <p><b>Felépítés:</b> a térbeli Bravais-rács <b>FCC</b>, a bázis pedig <i>két azonos atom</i> a $(0,0,0)$ és a $(\frac{1}{4},\frac{1}{4},\frac{1}{4})$ pozícióban. Ekvivalensen: két egymásba csúsztatott FCC rács, ahol a másodikat a testátló negyedével toltuk el. A konvencionális kockában $2\cdot 4=8$ atom van.</p>
  <p><b>Miért csak $34{,}0\%$ a térkitöltése?</b> Mert minden atomnak csak $z=4$ legközelebbi szomszédja van $d=\frac{\sqrt 3}{4}a$ távolságban (a gyémántnál $a=3{,}567\;\text{\AA}\implies d=1{,}545\;\text{\AA}$; szilíciumnál $2{,}351\;\text{\AA}$). Az üres terek miatt a félvezetőkbe könnyen juttathatók be adalékatomok.</p>
  <p><b>Cinkblende (ZnS, GaAs, SiC):</b> ha a $(0,0,0)$ FCC alrácsra cinket, a $(\frac{1}{4},\frac{1}{4},\frac{1}{4})$ alrácsra ként teszünk ($a=5{,}41\;\text{\AA}$), eltűnik az inverziós szimmetria ($\mathbf r\mapsto -\mathbf r$): ettől válnak ezek a félvezetők piezoelektromossá és optikailag aktívvá.</p>
  <span class="folio">16</span>
</section>

<section class="pg chap" data-name="1-4 · Kidolgozott feladatok">
  <p class="kicker">1-4, kidolgozott feladatok</p>
  <h2>Tetraéderes szög, gyémánt térkitöltése és HCP</h2>
  <ol class="steps">
    <li><b>Számold ki a gyémánt tetraéderes kötési szögét, a szilícium ($a=5{,}430\;\text{\AA}$) $\text{Si–Si}$ kötéstávolságát és a gyémánt-szerkezet pontos térkitöltési tényezőjét.</b>
      <br><i>1. lépés (kötési szög):</i> a $(\frac{1}{4},\frac{1}{4},\frac{1}{4})$ atom négy szomszédja a $(0,0,0),$ $(\frac{1}{2},\frac{1}{2},0),$ $(\frac{1}{2},0,\frac{1}{2})$ és $(0,\frac{1}{2},\frac{1}{2})$ pontokban van. Két kötésvektor a középpontból: $\mathbf v_1=\frac{a}{4}(-1,-1,-1)$ és $\mathbf v_2=\frac{a}{4}(1,1,-1).$ Skalárszorzatuk:
      $\cos\theta=\frac{(-1)(1)+(-1)(1)+(-1)(-1)}{\sqrt 3\cdot\sqrt 3}=-\frac{1}{3}\implies \theta\approx 109{,}47^\circ.$
      <br><i>2. lépés (kötéstáv):</i> $d=\|\mathbf v_1\|=\frac{\sqrt 3}{4}a.$ Szilíciumra $d=\frac{\sqrt 3}{4}\cdot 5{,}430\approx 2{,}351\;\text{\AA}.$
      <br><i>3. lépés (térkitöltés):</i> $r=d/2=\frac{\sqrt 3}{8}a,$ és $8$ atom van a kockában: $f=8\cdot\frac{4}{3}\pi\left(\frac{\sqrt 3}{8}\right)^3=\frac{\pi\sqrt 3}{16}\approx 0{,}3401$ ($34{,}0\%$).</li>
    <li><b>Igazold, hogy az ideális HCP szerkezet térkitöltési tényezője pontosan megegyezik az FCC $74{,}05\%$-ával.</b>
      <br><i>1. lépés (elemi cella):</i> a HCP primitív cella alapja $60^\circ$-os, $a$ oldalú rombusz (területe $a^2\sin 60^\circ=\frac{\sqrt 3}{2}a^2$), magassága $c=a\sqrt{8/3},$ így $V_c=\frac{\sqrt 3}{2}\sqrt{\frac{8}{3}}a^3=\sqrt 2\,a^3.$
      <br><i>2. lépés (térkitöltés):</i> a cellában $2$ atom van (az <i>A</i> és a <i>B</i> rétegből $1$-$1$), $r=a/2:$ $f=\frac{2\cdot\frac{4}{3}\pi(a/2)^3}{\sqrt 2\,a^3}=\frac{\pi}{3\sqrt 2}=\frac{\pi\sqrt 2}{6}\approx 0{,}7405.$</li>
  </ol>
  <span class="folio">17</span>
</section>

<section class="pg chap" data-name="1-5–1-6 · Közvetlen atomi képalkotás és nemideális kristályok">
  <p class="kicker">1-5–1-6, valóságos kristályok</p>
  <h2>Hogyan látjuk az atomokat, és mi van a tökéletes rácson túl?</h2>
  <p class="dropcap">A 2. fejezetben megismerjük a röntgendiffrakciót, amely a kristály egész térfogatából átlagolva méri meg a rácsállandókat. Ma azonban már közvetlenül, egyetlen atom pontosságával is „lefényképezhetjük” a kristály felszínét és metszetét.</p>
  <ol class="steps">
    <li><b>Transzmissziós elektronmikroszkóp (TEM) és pásztázó alagútmikroszkóp (STM):</b> a nagy energiájú elektronok hullámhossza sokkal kisebb az angströmnél, így áthatolva egy vékony mintán megmutatják az atomoszlopok vetületét. Az STM tűje kvantummechanikai alagútárammal tapogatja le a felszíni atomok elrendezését.</li>
    <li><b>Rácshibák és ötvözetek (nemideális szerkezet):</b> a valódi kristály soha nem hibátlan. A <i>rendezetlen ötvözetben</i> két fém atomjai véletlenszerűen osztoznak a rácspontokon (pl. sárgaréz magas hőmérsékleten), míg a <i>rendezett ötvözetben</i> külön alrácsokra állnak be. A <i>politipizmus</i> (pl. $\text{ZnS}$ és $\text{SiC}$) azt jelenti, hogy ugyanaz a vegyület az $A,B,C$ rétegek tucatnyi eltérő ismétlődési mintájában képes kristályosodni.</li>
    <li><b>Kvázikristályok:</b> az 5. lapon láttuk, hogy <i>periodikus</i> rácsban tilos az $5$-fogású szimmetria. Az 1984-ben felfedezett kvázikristályok (Al–Mn ötvözet) mégis éles, $10$-fogású diffrakciós képet adnak: hosszú távú tájolási rendjük van (mint a Penrose-csempézésnek), de eltolási periodicitásuk nincs. Így nem sértik a korlátozási tételt, hanem kikerülik.</li>
  </ol>
  <span class="folio">18</span>
</section>

<section class="pg chap" data-name="1-1–1-6 · A rács és a szimmetria mélyítése">
  <p class="kicker">1. fejezet, elméleti összefoglaló</p>
  <h2>Négy gyakori félreértés, amelyet érdemes rögtön tisztázni</h2>
  <p class="dropcap">A szilárdtestfizika elején négy ponton szoktak elcsúszni a számolások. Nézzük át őket röviden, hogy a 2. fejezet reciprokrácsa és diffrakciója szilárd alapra épüljön.</p>
  <ol class="steps">
    <li><b>„A gyémánt külön Bravais-rács?”</b> Nem: a 14 Bravais-rács listájában nincs gyémántrács. A gyémánt <i>FCC Bravais-rács + 2 azonos atomos bázis</i>. Ugyanígy a HCP is egyszerű hexagonális Bravais-rács + 2 atomos bázis, a $\text{CsCl}$ pedig SC Bravais-rács + 2 különböző ionos bázis.</li>
    <li><b>„Minden primitív cellának azonos az alakja?”</b> Nem: csak a <i>térfogata</i> ($V_c$) és az egy cellára jutó rácspontok száma ($1$) azonos. A Wigner–Seitz-cella azért kitüntetett, mert egyedül ez őrzi meg a rács teljes pontszimmetriáját.</li>
    <li><b>„A $[hkl]$ irány mindig merőleges a $(hkl)$ síkra?”</b> Csak <i>köbös</i> kristályban ($a_1=a_2=a_3,\;90^\circ$). Általános (például monoklin vagy hexagonális) rácsban a $(hkl)$ síkra merőleges irányt már a 2. fejezet <i>reciprokrács-vektora</i> ($\mathbf G_{hkl}=h\mathbf b_1+k\mathbf b_2+l\mathbf b_3$) adja meg.</li>
    <li><b>„Egy konvencionális cellában a sarkok egész atomnak számítanak?”</b> Soha: a 3D rácsban minden sarokpont $8$ cella között oszlik meg ($\frac{1}{8}$), minden élpont $4$ cella között ($\frac{1}{4}$), minden lappont $2$ cella között ($\frac{1}{2}$), és csak a cella belsejében lévő atom ér $1$-et.</li>
  </ol>
  <span class="folio">19</span>
</section>

<section class="pg chap" data-name="1-1–1-6 · További kidolgozott feladatok">
  <p class="kicker">1. fejezet, számolási gyakorlat</p>
  <h2>Atomsűrűség és síkindexek átszámítása</h2>
  <ol class="steps">
    <li><b>Számold ki a gyémánt ($\text{C}$, $a=3{,}567\;\text{\AA}$) és a konyhasó ($\text{NaCl}$, $a=5{,}63\;\text{\AA}$) elemi cellájának térfogatát és az atomok (illetve ionpárok) térfogati koncentrációját ($\text{cm}^{-3}$-ben).</b>
      <br><i>1. lépés (gyémánt):</i> $a=3{,}567\times 10^{-8}\;\text{cm},$ így $V=a^3\approx 4{,}538\times 10^{-23}\;\text{cm}^3.$ Mivel $8$ szénatom van a kockában, $n_{\text{C}}=\frac{8}{4{,}538\times 10^{-23}}\approx 1{,}76\times 10^{23}\;\text{cm}^{-3}$ (rendkívül sűrű szénkötés-hálózat).
      <br><i>2. lépés (NaCl):</i> $a=5{,}63\times 10^{-8}\;\text{cm},$ $V=a^3\approx 1{,}785\times 10^{-22}\;\text{cm}^3.$ A kockában $4$ db $\text{NaCl}$ egység van, így $n_{\text{NaCl}}=\frac{4}{1{,}785\times 10^{-22}}\approx 2{,}24\times 10^{22}\;\text{cm}^{-3}.$</li>
    <li><b>Egy köbös kristály síkja az $x$-tengelyt $a/2$-nél, az $y$-tengelyt $-a$-nál metszi, a $z$-tengellyel pedig párhuzamos. Határozd meg a Miller-indexeit és a síktávolságát.</b>
      <br><i>1. lépés (metszetek):</i> $(\frac{1}{2},\;-1,\;\infty).$
      <br><i>2. lépés (reciprokok):</i> $(2,\;-1,\;0).$ Már egészek, tehát a sík jele $(2\bar 1 0).$
      <br><i>3. lépés (síktávolság):</i> $d_{2\bar 1 0}=\frac{a}{\sqrt{2^2+(-1)^2+0^2}}=\frac{a}{\sqrt 5}\approx 0{,}447\,a.$</li>
  </ol>
  <span class="folio">20</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Szilícium-ostyák és fémek alakíthatósága">
  <p class="kicker">Mérnöki kitérő, kristálysíkok az iparban</p>
  <h2>Miért lapolt a szilícium-ostya, és miért nyúlik a réz?</h2>
  <p class="dropcap">A Miller-indexek és a síksűrűségek nem elméleti díszletek: a félvezetőgyártásban és a kohászatban nap mint nap közvetlenül rájuk támaszkodnak.</p>
  <figure class="fig">${ostyaAbra}<figcaption>Balra: a mikrochipek szilícium-ostyáját pontosan $(100)$ síkban szeletelik, a szélén lévő $[110]$ egyenes lapolás pedig megmutatja a kristály hasadási irányát. Jobbra: fémekben a képlékeny alakváltozás a legsűrűbb síkok elcsúszásával történik.</figcaption></figure>
  <p><b>Szilícium-ostyák hasítása:</b> a gyémántrácsú szilíciumot egykristályként húzzák ki, majd $(100)$ sík mentén korongokra vágják. Mivel a $(110)$ és $(111)$ síkok mentén kevesebb kovalens kötést kell elszakítani, ha a korongot a $[110]$ irányban megkarcolják és meghajlítják, a kristály hajszálpontosan derékszögű, tükörsima téglalapokra (chipekre) pattan szét.</p>
  <p><b>Miért képlékeny a réz (FCC), és miért ridegebb a cink (HCP)?</b> A fémek alakváltozásakor az atomrétegek a legsűrűbb kristálysíkok mentén csúsznak el egymáson. Az FCC rézben $4$ egymással nem párhuzamos $\{111\}$ sűrű sík van, mindegyiken $3$ sűrű irány, összesen $12$ független csúszási rendszer, így bármilyen irányú húzásra könnyedén enged. A HCP cinkben csak egyetlen sűrű alapsík ($(0001)$) van, $3$ irányban: ezért sokkal nehezebben hajlítható hidegen.</p>
  <span class="folio">21</span>
</section>

<section class="pg chap" data-name="1. fejezet · Összekötő feladat">
  <p class="kicker">1. fejezet, összekötő feladat</p>
  <h2>A szilíciumkristály négy szemmel</h2>
  <p class="dropcap">Tekintsük a mikroelektronika alapkövét, a szilícium egykristályt ($a=5{,}430\;\text{\AA}$). Foglaljuk össze rajta a fejezet négy fő eszközét egyetlen összefüggő számításban.</p>
  <ol class="steps">
    <li><b>Rács és bázis (3., 16. lap).</b> A Bravais-rács <i>FCC</i>, a kétatomos bázis $\text{Si}(0,0,0)$ és $\text{Si}(\frac{1}{4},\frac{1}{4},\frac{1}{4}).$ A primitív cella térfogata $V_p=a^3/4$ ($2$ atom), a konvencionális kockáé $a^3$ ($8$ atom).</li>
    <li><b>Atomkoncentráció (9., 20. lap).</b> Egy konvencionális kocka térfogata $(5{,}430\times 10^{-8}\;\text{cm})^3\approx 1{,}601\times 10^{-22}\;\text{cm}^3.$ A térfogati koncentráció $n=\frac{8}{1{,}601\times 10^{-22}}\approx 5{,}00\times 10^{22}\;\text{atom/cm}^3.$</li>
    <li><b>Kötéstávolság és térkitöltés (17. lap).</b> Minden szilíciumatomnak $4$ szomszédja van $d=\frac{\sqrt 3}{4}a\approx 2{,}351\;\text{\AA}$ távolságban, $109{,}47^\circ$-os tetraéderes szögben. A keménygömb-térkitöltés $f=\frac{\pi\sqrt 3}{16}\approx 34{,}0\%.$</li>
    <li><b>Miller-síkok (12. lap).</b> A $(100)$ síktávolság $d_{100}=5{,}430\;\text{\AA},$ a $(110)$ távolság $d_{110}=\frac{5{,}430}{\sqrt 2}\approx 3{,}840\;\text{\AA},$ míg a $(111)$ síkok távolsága $d_{111}=\frac{5{,}430}{\sqrt 3}\approx 3{,}135\;\text{\AA}.$</li>
  </ol>
  <span class="folio">22</span>
</section>

<section class="pg chap" data-name="1. fejezet · Összegzés">
  <p class="kicker">1. fejezet, összegzés</p>
  <h2>A kristályszerkezet eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben megismertük a szilárdtestek geometriai nyelvét. Az alábbi táblázat összefoglalja a hét alapkövet, amelyre a 2. fejezet diffrakciója és reciprokrácsa épül.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet / adat</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td>Kristály</td><td>rács ($\mathbf T=\sum u_i\mathbf a_i$) + bázis</td><td>Periodikus pontrendszer + atomcsoport</td></tr>
      <tr><td>Primitív cella</td><td>$V_c=|\mathbf a_1\cdot(\mathbf a_2\times\mathbf a_3)|$</td><td>1 rácspont; Wigner–Seitz szimmetrikus</td></tr>
      <tr><td>Korlátozás</td><td>$2\cos\vartheta\in\mathbb Z$</td><td>Csak $1,2,3,4,6$-fogású tengely</td></tr>
      <tr><td>Köbös rácsok</td><td>SC $52{,}4\%,$ BCC $68{,}0\%,$ FCC $74{,}0\%$</td><td>Atom/cella: $1,\;2,\;4$; szomszéd: $6,8,12$</td></tr>
      <tr><td>Miller-sík</td><td>$(hkl),$ $d_{hkl}=\frac{a}{\sqrt{h^2+k^2+l^2}}$</td><td>Tengelymetszetek reciprokai</td></tr>
      <tr><td>HCP</td><td>$ABAB\dots,$ $c/a=\sqrt{8/3}\approx 1{,}633$</td><td>$74{,}0\%$ térkitöltés, $z=12$</td></tr>
      <tr><td>Gyémánt</td><td>FCC + 2 atom, $109{,}47^\circ,$ $34{,}0\%$</td><td>C, Si, Ge; ZnS-nél nincs inverzió</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> Honnan tudjuk valójában, hogy a szilícium rácsállandója $5{,}430\;\text{\AA},$ a konyhasóé pedig $5{,}63\;\text{\AA}$? A 2. fejezetben röntgenhullámokat bocsátunk a kristályra, és a visszavert sugárzás mintázatából megszületik a <i>reciprokrács</i> és a <i>Brillouin-zóna</i>.</p>
  <span class="folio">23</span>
</section>

<section class="pg chap" data-name="1. fejezet · Feladatbank">
  <p class="kicker">1. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>BCC szomszédtávolság.</b> Mennyi a legközelebbi szomszédtávolság egy $a=2{,}87\;\text{\AA}$ rácsállandójú BCC vasrácsban?
      <br><i>Ellenőrzés:</i> $d=\frac{\sqrt 3}{2}a\approx 2{,}485\;\text{\AA}.$</li>
    <li><b>Miller-indexek leolvasása.</b> Egy kristálysík metszetei az $(\mathbf a_1,\mathbf a_2,\mathbf a_3)$ tengelyeken $(3,\;2,\;6).$ Mi a sík $(hkl)$ jele?
      <br><i>Ellenőrzés:</i> reciprokok $(\frac{1}{3},\frac{1}{2},\frac{1}{6}),$ hattal szorozva $(231).$</li>
    <li><b>Síkszög köbös rácsban.</b> Mekkora szöget zár be a $(110)$ és a $(101)$ kristálysík egy köbös rácsban?
      <br><i>Ellenőrzés:</i> $\cos\varphi=\frac{1+0+0}{\sqrt 2\cdot\sqrt 2}=\frac{1}{2}\implies \varphi=60{,}0^\circ.$</li>
    <li><b>Germánium kötéstávolsága.</b> A germánium gyémántszerkezetű, $a=5{,}658\;\text{\AA}.$ Számold ki a $\text{Ge–Ge}$ kötéstávolságot és a $d_{111}$ síktávolságot.
      <br><i>Ellenőrzés:</i> $d=\frac{\sqrt 3}{4}a\approx 2{,}450\;\text{\AA};$ $d_{111}=\frac{a}{\sqrt 3}\approx 3{,}267\;\text{\AA}.$</li>
    <li><b>NaCl és CsCl iontávolsága.</b> Miért kisebb a legközelebbi ellentétes ionok távolsága az $\text{NaCl}$-ben ($a=5{,}63\;\text{\AA}$), mint a kisebb kockaélű $\text{CsCl}$-ben ($a=4{,}11\;\text{\AA}$)?
      <br><i>Ellenőrzés:</i> $\text{NaCl}$-ben az él fele ($a/2=2{,}815\;\text{\AA}$), $\text{CsCl}$-ben a testátló fele ($\frac{\sqrt 3}{2}a=3{,}559\;\text{\AA}$).</li>
  </ol>
  <span class="folio">24</span>
</section>

<section class="pg chap" data-name="Kísérlet · A kristályrács és a síkok (útmutató)">
  <p class="kicker">1. fejezet, interaktív kísérlet</p>
  <h2>Forgasd meg a cellát, és vágd el $(hkl)$ síkokkal</h2>
  <p class="dropcap">A szemközti laborban a négy legfontosabb köbös kristályszerkezetet (<i>SC</i>, <i>BCC</i>, <i>FCC</i>, <i>Gyémánt</i>) vizsgálhatod meg három dimenzióban. Balra a teljes elemi cellát látod a kiválasztott vörös $(hkl)$ Miller-síkkal (a síkba eső atomokat vörös gyűrű emeli ki), jobbra pedig pontosan ugyanannak a síknak a síkbeli metszetét.</p>
  <ol class="steps">
    <li><b>FCC és a $(111)$ sík:</b> alapállapotban az FCC cellát látod a $(111)$ háromszögletű síkkal. Számold meg a jobb oldali metszeten a $6$ rácspontot ($3$ sarok + $3$ oldalfelező): pontosan a legsűrűbb hatszögletű réteg egy darabja.</li>
    <li><b>Válts síkot a csúszkával:</b> nézd végig az FCC-ben a $(100),$ $(110),$ $(111)$ és $(210)$ síkokat. Figyeld meg a kijelzőn, hogyan csökken a $d_{hkl}/a$ síktávolság ($1{,}000 \to 0{,}707 \to 0{,}577 \to 0{,}447$), amint nagyobb indexeket választasz.</li>
    <li><b>BCC kontra SC:</b> válts BCC módra és nézd meg a $(110)$ átlós síkot: a jobb oldali metszeten megjelenik a cián testközépponti atom is, amely a $(100)$ síkon egyáltalán nem látszott.</li>
    <li><b>Gyémánt:</b> kapcsold be a <i>Gyémánt</i> és a <i>Forgat</i> gombot. A négy cián belső atom a négy tetraéderes kötéssel jól mutatja, miért olyan szellős a $34{,}0\%$-os térkitöltés.</li>
  </ol>
  <span class="folio">25</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A kristályrács és a síkok">
  <div class="demo-head"><h3>A kristályrács és a síkok</h3><span>SC, BCC, FCC, Gyémánt és (hkl) síkok</span></div>
  <div class="demo" data-demo="kittel-a">
    <div class="dcv"><canvas aria-label="Balra 3D forgatható köbös elemi cella a kiválasztott Miller-síkkal, jobbra a sík 2D atommetszete"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kristályszerkezet kiválasztása">
        <button class="chip" type="button" data-mode="sc">SC</button>
        <button class="chip" type="button" data-mode="bcc">BCC</button>
        <button class="chip on" type="button" data-mode="fcc">FCC</button>
        <button class="chip" type="button" data-mode="dia">Gyémánt</button>
        <button class="chip" type="button" data-anim>Forgat</button>
      </div>
      <div class="rowc"><label for="kt1-pl">Miller-sík</label><input id="kt1-pl" type="range" data-k="pl" min="0" max="3" step="1" value="2"><span class="val" data-v="pl">(111)</span></div>
      <div class="rowc"><label for="kt1-y">nézet</label><input id="kt1-y" type="range" data-k="yaw" min="0" max="1" step="0.01" value="0.18"><span class="val" data-v="yaw">65°</span></div>
      <div class="readout"><span>atom/cella: <b data-at>—</b></span><span>szomszéd: <b data-co>—</b></span><span>kitöltés: <b data-pf>—</b></span><span>d_hkl / a: <b data-dh>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany a főrács atomja, cián a testközép vagy tetraéderes bázisatom, vörös gyűrű a kiválasztott (hkl) síkba eső atom.</p>
  <span class="folio">26</span>
</section>
`,1);
}
