'use strict';
/* V. kötet (Strogatz), 1. fejezet: Áttekintés (mély, tanító változat, 24 lap: 3–26. lap).
   Az ábrák görbéi betöltéskor számolódnak; független számítások: teszt/szamok/fejezet-01.py. */
{
const{megold,ut,idosor,V,A,K,vonal,doboz,sor,FOK}=ABRA,PI=Math.PI;
const inga=s=>[s[1],-Math.sin(s[0])],rugo=s=>[s[1],-s[0]];
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`;
const ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`;

/* 3. lap: három sors */
const sors=(()=>{
 const a=megold(s=>[s[1],-Math.sin(s[0])-.28*s[1]],[2.4,0],.05,640,4),b=megold(s=>[s[1],1.6*(1-s[0]*s[0])*s[1]-s[0]],[.1,0],.02,2200,10),c=megold(([x,y,z])=>[10*(y-x),28*x-y-x*z,x*y-8/3*z],[1,1,20],.005,4400,12);
 return svg('Három idősor: egy elhaló lengés, egy beálló ritmus és a Lorenz-rendszer szabálytalan jele',
  `${doboz(14,142)}${doboz(169,142)}${doboz(324,142)}${cim(22,'MEGNYUGSZIK')}${cim(177,'ISMÉTLŐDIK')}${cim(332,'NEM ISMÉTLŐDIK')}`+
  `<path class="fax" d="M22 84H148M177 84H303M332 84H458" style="opacity:.45"/>`+
  `${vonal(idosor(a,0,22,126,84,20),A)}${vonal(idosor(b,0,177,126,84,21),A)}${vonal(idosor(c,0,332,126,84,2.4),V)}`)})();

/* 5. lap: csillapított lengő */
const lengo=(()=>{let r='M40 84h16';for(let i=0;i<9;i++)r+=`l5 ${i%2?22:-22}l5 ${i%2?-22:22}`;r+='h18';
 return svg('Rugóra és csillapítóra kötött tömeg, mellette az állapot két száma',
  `${doboz(14,266)}${doboz(294,172)}${cim(26,'A TEST')}${cim(306,'AZ ÁLLAPOTA')}`+
  `<path d="M40 44V132" style="stroke:#3a2c1c;stroke-width:3"/><path d="M40 52l-9 8M40 68l-9 8M40 84l-9 8M40 100l-9 8M40 116l-9 8" style="stroke:#3a2c1c;stroke-width:1"/>`+
  `<path d="${r.replace('M40 84','M40 72').replace(/22/g,'10')}" style="fill:none;stroke:#8a6424;stroke-width:1.6;stroke-linejoin:round"/>`+
  `<path d="M40 112H90M90 104V120M84 100H122V124H84M96 112H164" style="fill:none;stroke:#48351f;stroke-width:1.5"/><rect class="fimg" x="164" y="56" width="52" height="72" rx="2"/>`+
  `${fl(190,96,'m','middle')}${fl(100,54,'k','middle')}${fl(130,136,'b','middle')}<path class="fa1" d="M190 42H250"/>${fl(256,46,'x')}`+
  `${fl(308,62,'x₁ = hol van')}${fl(308,82,'x₂ = merre tart,')}${fl(308,96,'     milyen gyorsan')}<path class="fak" d="M308 114H444"/>${ft(308,132,'ebből a kettőből megvan a jövő')}`)})();

/* 6. lap: idősor és pálya ugyanarról */
const palya=(()=>{const p=megold(s=>[s[1],-s[0]-.16*s[1]],[1,0],.05,520,2),a=p[0],b=p[26];
 const X=s=>356+58*s[0],Y=s=>84-46*s[1],i1=22+226*26/(p.length-1);
 return svg('Balra a kitérés és a sebesség az idő függvényében, jobbra ugyanaz a mozgás spirál alakú pályaként a fázissíkon',
  `${doboz(14,242)}${doboz(270,196)}${cim(26,'KÉT GÖRBE AZ IDŐBEN')}${cim(282,'EGY PÁLYA A FÁZISSÍKON')}`+
  `<path class="fax faxa" d="M22 84H250"/><path class="fax faxa" d="M282 84H456M356 138V32"/>`+
  `${vonal(idosor(p,0,22,226,84,46),A)}${vonal(idosor(p,1,22,226,84,46),K,1.2,'stroke-dasharray:4 3')}`+
  `${vonal(ut(p,X,Y),V,1.8)}<circle class="fdotg" cx="${X(a)}" cy="${Y(a)}" r="3.4"/><circle class="fdot" cx="${X(b)}" cy="${Y(b)}" r="3.4"/>`+
  `<path class="fg" d="M${i1} 32V138" style="stroke-dasharray:2 3;stroke:#8c1d1d;stroke-width:1"/><circle class="fdot" cx="${i1}" cy="${84-46*b[0]}" r="2.8"/><circle class="fdot" cx="${i1}" cy="${84-46*b[1]}" r="2.8"/>`+
  `${fl(40,42,'x₁')}${fl(62,134,'x₂')}${fl(452,98,'x₁','end')}${fl(362,40,'x₂')}${ft(420,78,'kezdet')}`)})();

/* 7. lap: dimenziómentes csillapítás 3 esete (zeta = 0,2; 1,0; 2,0) */
const csill3=(()=>{
 const f=z=>s=>[s[1],-2*z*s[1]-s[0]];
 const p1=megold(f(.2),[1,0],.05,280,1),p2=megold(f(1),[1,0],.05,280,1),p3=megold(f(2),[1,0],.05,280,1);
 const X=s=>354+76*s[0],Y=s=>84-54*s[1];
 return svg('Három csillapítási eset dimenziómentes időben: alulcsillapított lengés, kritikus megállás és túlcsillapított lassú visszatérés',
  `${doboz(14,224)}${doboz(252,214)}${cim(26,'KITÉRÉS x(τ)')}${cim(264,'PÁLYÁK A FÁZISSÍKON')}`+
  `<path class="fax faxa" d="M24 92H232"/><path class="fax faxa" d="M30 136V32"/>`+
  `${vonal(idosor(p3,0,30,196,92,48),K,1.4,'stroke-dasharray:4 3')}`+
  `${vonal(idosor(p2,0,30,196,92,48),A,1.9)}`+
  `${vonal(idosor(p1,0,30,196,92,48),V,1.8)}`+
  `${ft(226,104,'τ','end')}${ft(122,52,'ζ = 2')}${ft(122,74,'ζ = 1')}${fl(104,126,'ζ = 0,2')}`+
  `<path class="fax faxa" d="M262 84H458"/><path class="fax faxa" d="M354 136V32"/>`+
  `${vonal(ut(p3,X,Y),K,1.4,'stroke-dasharray:4 3')}`+
  `${vonal(ut(p2,X,Y),A,1.9)}`+
  `${vonal(ut(p1,X,Y),V,1.8)}`+
  `<circle cx="${X([1,0])}" cy="${Y([1,0])}" r="3.2" fill="#3a2c1c"/>`+
  `${ft(454,96,'x','end')}${ft(360,40,'x\'')}${ft(432,76,'kezdet','end')}`)})();

/* 9. lap: potenciálgödör és energiaszintek a fázissíkon */
const potgodor=(()=>{
 const X1=t=>123+t*26,Y1=u=>130-u*30;
 const uG=sor(-3.6,3.6,120,t=>[t,1-Math.cos(t)]);
 const X2=t=>356+t*24,Y2=v=>84-v*20;
 /* E=0.8 zárt, E=2 szeparatrix, E=2.8 átfordulás */
 const th0=Math.acos(1-0.8);
 const z1=sor(-th0,th0,60,t=>[t,Math.sqrt(Math.max(0,2*(0.8-1+Math.cos(t))))]);
 const z2=sor(th0,-th0,60,t=>[t,-Math.sqrt(Math.max(0,2*(0.8-1+Math.cos(t))))]);
 const s1=sor(-3.6,3.6,90,t=>[t,2*Math.abs(Math.cos(t/2))]);
 const s2=sor(-3.6,3.6,90,t=>[t,-2*Math.abs(Math.cos(t/2))]);
 const a1=sor(-3.6,3.6,90,t=>[t,Math.sqrt(2*(2.8-1+Math.cos(t)))]);
 return svg('Balra az inga potenciálgödre három energiaszinttel, jobbra ugyanez a három szint a fázissíkon',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'POTENCIÁLGÖDÖR U(θ)')}${cim(259,'ENERGIAVONALAK')}`+
  `<path class="fax faxa" d="M24 130H224"/><path class="fax faxa" d="M123 136V32"/>`+
  `${vonal(ut(uG,q=>X1(q[0]),q=>Y1(q[1])),K,1.7)}`+
  `<path d="M${X1(-th0).toFixed(1)} ${Y1(0.8).toFixed(1)}H${X1(th0).toFixed(1)}" style="stroke:#a87420;stroke-width:1.8"/>`+
  `<path d="M28 ${Y1(2).toFixed(1)}H220" style="stroke:#8c1d1d;stroke-width:1.6;stroke-dasharray:4 3"/>`+
  `<path d="M28 ${Y1(2.8).toFixed(1)}H220" style="stroke:#5f492a;stroke-width:1.3;stroke-dasharray:2 2"/>`+
  `${ft(30,Y1(2.8)+11,'E = 2,8')}${fl(220,Y1(2)-5,'E = 2','end')}${ft(123,Y1(0.8)-4,'E = 0,8','middle')}${ft(X1(PI),140,'π','middle')}${ft(X1(-PI),140,'−π','middle')}`+
  /* jobb */
  `<path class="fax faxa" d="M256 84H458"/><path class="fax faxa" d="M356 136V32"/>`+
  `${vonal(ut(a1,q=>X2(q[0]),q=>Y2(q[1])),K,1.4)}`+
  `${vonal(ut(s1,q=>X2(q[0]),q=>Y2(q[1])),V,1.8)}${vonal(ut(s2,q=>X2(q[0]),q=>Y2(q[1])),V,1.8)}`+
  `${vonal(ut([...z1,...z2],q=>X2(q[0]),q=>Y2(q[1])),A,2)}`+
  `${ft(454,96,'θ','end')}${ft(362,38,'θ\'')}${ft(264,46,'E = 2,8')}${fl(264,132,'E = 2')}`)})();

/* 10. lap: az inga teljes fázisképe */
const fazis=(()=>{const X=s=>240+s[0]*47,Y=s=>94-s[1]*27,be=s=>Math.abs(s[0])<=4.72,q=[];
 const rajz=(s0,szin,w,n=1400)=>{let sz=[];for(const s of megold(inga,s0,.02,n,3)){if(be(s))sz.push(s);else{if(sz.length>1)q.push(vonal(ut(sz,X,Y),szin,w));sz=[]}}if(sz.length>1)q.push(vonal(ut(sz,X,Y),szin,w))};
 for(const a of[25,60,95,130,160])rajz([a*FOK,0],A,1.25,1150);
 for(const c of[-2,2])for(const a of[130,160])rajz([Math.sign(c)*(2*PI-a*FOK),0],A,1.05,1150);
 for(const v of[2.25,2.7]){rajz([-4.7,Math.sqrt(v*v-2*(1-Math.cos(4.7)))],K,1.2);rajz([4.7,-Math.sqrt(v*v-2*(1-Math.cos(4.7)))],K,1.2)}
 const h=[...Array(121)].map((_,i)=>-4.7+9.4*i/120),sep=j=>h.map(x=>[x,j*2*Math.abs(Math.cos(x/2))]);
 q.push(vonal(ut(sep(1),X,Y),V,2.1),vonal(ut(sep(-1),X,Y),V,2.1));
 const ny=(x,y,d)=>`<path d="M${x-4*d} ${y-3.4}L${x+4*d} ${y}L${x-4*d} ${y+3.4}Z" fill="#3a2c1c"/>`;
 return `<svg viewBox="0 0 480 186" style="max-height:224px" role="img" aria-label="Az inga fázisképe: zárt görbék a lengések, hullámzó vonalak az átfordulások, köztük a vörös szeparatrix">
 ${doboz(14,452,6,172)}<path class="fax" d="M20 94H460M240 12V172" style="opacity:.5"/>${q.join('')}
 ${ny(240,Y([0,2.25]),1)}${ny(240,Y([0,-2.25]),-1)}${ny(240,Y([0,2*Math.sin(47.5*FOK)]),1)}${ny(240,Y([0,-2*Math.sin(47.5*FOK)]),-1)}
 <circle class="fdotg" cx="240" cy="94" r="4"/><circle class="fdot" cx="${X([-PI])}" cy="94" r="4"/><circle class="fdot" cx="${X([PI])}" cy="94" r="4"/>
 ${fl(X([PI]),114,'π','middle')}${fl(X([-PI]),114,'−π','middle')}${fl(456,88,'θ','end')}${fl(247,22,'θ\'')}
 ${fl(66,24,'átfordulás')}${fl(254,98,'lengés')}</svg>`})();

/* 12. lap: valódi, kis szögű és másodrendű lengésidő */
const agm=(a,b)=>{for(let i=0;i<30;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];return a},arany=f=>1/agm(1,Math.cos(f*FOK/2));
const ido=(()=>{const X=f=>52+f*2.18,Y=v=>132-(v-1)*46,g=[...Array(172)].map((_,i)=>[i,arany(i)]),g2=[...Array(172)].map((_,i)=>[i,1+(i*FOK)**2/16]);
 return svg('A valódi lengésidő, a másodrendű 1 + A²/16 közelítés és a kis szögű érték a kitérés függvényében',
  `${doboz(14,452,8,134)}<path class="fgl" d="M52 109H444M52 86H444M52 63H444M52 40H444"/><path class="fax faxa" d="M52 132H452M52 136V18"/>`+
  `${vonal('M52 132H444',K,1.3,'stroke-dasharray:5 4')}`+
  `${vonal(ut(g2,q=>X(q[0]),q=>Y(q[1])),A,1.6,'stroke-dasharray:5 3')}`+
  `${vonal(ut(g.filter(q=>Y(q[1])>18),q=>X(q[0]),q=>Y(q[1])),V,2.2)}`+
  [[45,'1,04'],[90,'1,18'],[120,'1,37'],[150,'1,76']].map(([f,s])=>`<circle class="fdot" cx="${X(f)}" cy="${Y(arany(f))}" r="3.4"/>${fl(X(f)-7,Y(arany(f))-7,s,'end')}${ft(X(f),141,f+'°','middle')}`).join('')+
  `${ft(46,135,'1','end')}${ft(46,89,'2','end')}${ft(46,43,'3','end')}${fl(62,26,'T / T₀')}${ft(444,Y(1+(165*FOK)**2/16)-6,'1 + A²/16','end')}${ft(446,126,'legnagyobb kitérés','end')}`)})();

/* 13. lap: csillapított inga fázisképe (b = 0,25) */
const csillInga=(()=>{
 const f=s=>[s[1],-Math.sin(s[0])-.25*s[1]];
 const X=s=>156+s[0]*34,Y=s=>84-s[1]*22;
 const be=s=>s[0]>=-3.8&&s[0]<=8.6&&Math.abs(s[1])<=2.6;
 const q=[];
 const rajz=(s0,szin,w)=>{let sz=[];for(const s of megold(f,s0,.025,1100,2)){if(be(s))sz.push(s);else{if(sz.length>1)q.push(vonal(ut(sz,X,Y),szin,w));sz=[]}}if(sz.length>1)q.push(vonal(ut(sz,X,Y),szin,w))};
 for(const s0 of[[2.6,0],[-2.8,0],[-3.6,1.6],[-3.6,2.1]])rajz(s0,A,1.5);
 for(const s0 of[[-3.6,2.5],[2.9,0.7]])rajz(s0,V,1.8);
 return svg('Csillapított inga fázisképe: a pályák két szomszédos nyugalmi pont, a 0 és a 2π köré csavarodnak be',
  `${doboz(14,452,8,134)}<path class="fax faxa" d="M26 84H456"/><path class="fax faxa" d="M156 136V18"/>${q.join('')}`+
  `<circle cx="${X([0,0])}" cy="84" r="4" fill="#8c1d1d"/><circle cx="${X([2*PI,0])}" cy="84" r="4" fill="#8c1d1d"/>`+
  `<circle cx="${X([PI,0])}" cy="84" r="3.8" style="fill:#fbf7ec;stroke:#8c1d1d;stroke-width:1.6"/><circle cx="${X([-PI,0])}" cy="84" r="3.8" style="fill:#fbf7ec;stroke:#8c1d1d;stroke-width:1.6"/>`+
  `${ft(X([0,0])+6,97,'0')}${ft(X([PI,0]),98,'π','middle')}${ft(X([2*PI,0])+6,97,'2π')}${ft(X([-PI,0]),98,'−π','middle')}${fl(452,78,'θ','end')}${fl(162,26,'θ\'')}`)})();

/* 15. lap: szuperpozíció */
const osszeg=(()=>{const n=1257,dt=.01,k=8,el=(f,a)=>megold(f,[a*FOK,0],dt,n,k);
 const panel=(f,x0,c)=>{const p=el(f,40),q=el(f,80),r=el(f,120),s=p.map((v,i)=>[v[0]+q[i][0]]);
  return `${doboz(x0,219)}${cim(x0+12,c)}<path class="fax" d="M${x0+8} 84H${x0+211}" style="opacity:.5"/>${vonal(idosor(r,0,x0+8,203,84,23),A,3.4,'opacity:.75')}${vonal(idosor(s,0,x0+8,203,84,23),V,1.5,'stroke-dasharray:5 3')}`};
 return svg('A rugónál az összegzett és a valódi mozgás egybeesik, az ingánál elválik',`${panel(rugo,14,'RUGÓ · AZ ÖSSZEG IGAZ')}${panel(inga,247,'INGA · AZ ÖSSZEG HAMIS')}`)})();

/* 16. lap: mérnöki kitérő P-Delta konzol + felerősítési görbe */
const pdelta=(()=>{
 const X=r=>276+r*166,Y=a=>132-(a-1)*18;
 const g=sor(0,0.83,70,r=>[r,1/(1-r)]);
 return svg('Balra rugós befogású nyomott konzolrúd vízszintes F és függőleges N erővel, jobbra az 1 / (1 − N/Nkr) felerősítési görbe',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'NYOMOTT KONZOLRÚD')}${cim(259,'FELERŐSÍTÉS Δ / Δ₀')}`+
  /* bal: alap, függőleges segéd, elhajlott rúd, N és F nyilak */
  `<path d="M58 128H162" style="stroke:#3a2c1c;stroke-width:2.4"/>`+
  `<path d="M110 128V44" style="stroke:#5f492a;stroke-width:1.1;stroke-dasharray:3 3"/>`+
  `<path d="M110 128L142 50" style="stroke:#8c1d1d;stroke-width:3;stroke-linecap:round"/>`+
  `<circle cx="110" cy="128" r="5" style="fill:#fbf7ec;stroke:#a87420;stroke-width:2"/>`+
  `<path class="fa1" d="M142 32V48"/><path class="fa2" d="M116 50H138"/>`+
  `<path d="M110 92A36 36 0 0 1 124 95" style="fill:none;stroke:#3a2c1c;stroke-width:1.1"/>`+
  `${fl(148,40,'N')}${fl(116,44,'F')}${fl(122,86,'θ')}${ft(148,74,'Δ = L sin θ')}${ft(88,122,'c','end')}`+
  /* jobb: 1/(1-r) görbe */
  `<path class="fax faxa" d="M266 132H456"/><path class="fax faxa" d="M276 136V34"/>`+
  `<path d="M${X(1).toFixed(1)} 34V132" style="stroke:#3a2c1c;stroke-width:1.2;stroke-dasharray:3 3"/>`+
  `${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2)}`+
  `<circle cx="${X(0.5)}" cy="${Y(2)}" r="3.2" fill="#a87420"/><circle cx="${X(0.75)}" cy="${Y(4)}" r="3.2" fill="#8c1d1d"/>`+
  `${ft(X(0.5)-6,Y(2)-6,'2×','end')}${ft(X(0.75)-6,Y(4)-4,'4×','end')}${ft(X(0.5),141,'0,5','middle')}${ft(X(1),141,'Nkr','middle')}${ft(270,135,'1','end')}`)})();

/* 18. lap: hajtott inga, két majdnem azonos kezdet */
const hajtott=(()=>{const f=(s,t)=>[s[1],-Math.sin(s[0])-.5*s[1]+1.15*Math.cos(2/3*t)],p=megold(f,[.2,0],.01,9000,30),q=megold(f,[.201,0],.01,9000,30),X=i=>52+400*i/(p.length-1),y=v=>84-v*12;
 const Y=v=>Math.max(30,Math.min(138,y(v)));
 return svg('Két hajtott inga kitérése: sokáig együtt haladnak, majd elválnak',
  `${doboz(14,452)}${cim(26,'KÉT INGA, KEZDETBEN 0,001 RADIÁN ELTÉRÉS')}<path class="fax faxa" d="M52 84H460"/><path class="fax faxa" d="M52 138V32"/>`+
  `${vonal('M'+q.map((s,i)=>`${X(i).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),A,2.6)}${vonal('M'+p.map((s,i)=>`${X(i).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),V,1.5)}`+
  `<path d="M${X(52/.3)} 32V138" style="stroke:#3a2c1c;stroke-width:1;stroke-dasharray:2 3"/>${ft(X(52/.3)-6,136,'itt válnak el','end')}${fl(58,40,'θ')}${ft(456,98,'idő','end')}`)})();

/* 19. lap: diszkrét 1D káosz (logisztikus) és előrejelzési horizont */
const diszkret=(()=>{
 const s1=[.2],s2=[.201];
 for(let i=0;i<14;i++){s1.push(4*s1[i]*(1-s1[i]));s2.push(4*s2[i]*(1-s2[i]))}
 const X1=i=>32+i*13.2,Y1=v=>132-v*90;
 /* jobb: exponenciális hiba delta0=1e-3 és 1e-4, lambda=0.2, a=0.1 -> t=23 és 34.5 */
 const X2=t=>274+t*4.3,Y2=v=>132-v*760;
 const e1=sor(0,25,50,t=>[t,1e-3*Math.exp(.2*t)]),e2=sor(0,36.5,60,t=>[t,1e-4*Math.exp(.2*t)]);
 return svg('Balra az egydimenziós logisztikus leképezés két közeli indítása 14 lépésen át, jobbra az exponenciális hibanövekedés és a tízszer pontosabb mérés horizontja',
  `${doboz(14,219)}${doboz(247,219)}${cim(26,'DISZKRÉT 1D: xₙ₊₁ = 4xₙ(1 − xₙ)')}${cim(259,'ELŐREJELZÉSI HORIZONT')}`+
  `<path class="fax faxa" d="M26 132H224"/><path class="fax faxa" d="M32 136V34"/>`+
  `${vonal(ut(s2.map((v,i)=>[i,v]),q=>X1(q[0]),q=>Y1(q[1])),A,1.8)}`+
  `${vonal(ut(s1.map((v,i)=>[i,v]),q=>X1(q[0]),q=>Y1(q[1])),V,1.5,'stroke-dasharray:4 2')}`+
  `${ft(220,126,'n','end')}${ft(38,42,'xₙ')}`+
  `<path class="fax faxa" d="M264 132H456"/><path class="fax faxa" d="M274 136V34"/>`+
  `<path d="M274 ${Y2(.1).toFixed(1)}H452" style="stroke:#5f492a;stroke-width:1.2;stroke-dasharray:4 3"/>`+
  `${vonal(ut(e1.filter(q=>q[1]<=.118),q=>X2(q[0]),q=>Y2(q[1])),V,2)}`+
  `${vonal(ut(e2.filter(q=>q[1]<=.118),q=>X2(q[0]),q=>Y2(q[1])),A,1.8)}`+
  `<circle cx="${X2(23.03).toFixed(1)}" cy="${Y2(.1).toFixed(1)}" r="3.2" fill="#8c1d1d"/>`+
  `<circle cx="${X2(34.54).toFixed(1)}" cy="${Y2(.1).toFixed(1)}" r="3.2" fill="#a87420"/>`+
  `${ft(280,Y2(.1)-4,'tűrés a = 0,1')}${ft(X2(23.03),141,'23 s','middle')}${ft(X2(34.54),141,'34,5 s','middle')}${ft(452,126,'t','end')}`)})();

const sarkany=SARKANY.svg('').replace('<svg','<svg style="width:100%;height:auto;max-height:82px;display:block;margin:2px auto 4px;color:#8c1d1d"');

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="1. fejezet · Ami mozog, annak alakja van">
  <p class="kicker">1. fejezet, áttekintés</p>
  <h2>Ami mozog, annak alakja van</h2>
  <p class="dropcap">Inga, szív, nyúlpopuláció, légkör. Négy külön tudomány, és mind ugyanazt kérdezi. Ha tudom, milyen most, meg tudom-e mondani, mi lesz belőle? Ezzel foglalkozik a <i>dinamika</i>.</p>
  <figure class="fig">${sors}<figcaption>Csillapított inga, önfenntartó rezgés és a Lorenz-egyenletek első változója. Mindhárom görbe az egyenletéből számolva.</figcaption></figure>
  <p>A lehetséges sorsok száma kicsi. A rendszer elcsendesedik, beáll egy ritmusra, vagy egyikre sem hajlandó. Az utóbbi a káosz. Nincs benne véletlen, mégsem ismétli önmagát.</p>
  <p>Strogatz képekkel tanítja ezt, és igaza van. A legtöbb ilyen egyenletet úgysem tudjuk képlettel megoldani. Azt viszont le lehet olvasni róla, <i>merre visz</i>. Ebben a fejezetben az alapfogalmakat építjük fel: az állapotot, a fázisteret, az inga energiáját és azt, ahol a lineáris gondolkodás elromlik.</p>
  <span class="folio">3</span>
</section>

<section class="pg chap" data-name="1.1 · Háromszáz év egy lapon">
  <p class="kicker">1.1, a dinamika rövid története</p>
  <h2>Háromszáz év egy lapon</h2>
  <p class="dropcap">Newton két égitest mozgását képlettel írta le. Háromra ez nem sikerült, sem neki, sem az utódainak. Kétszáz évig próbálták, aztán Poincaré más kérdést tett fel.</p>
  <table class="mtab">
    <tr><th>Mikor</th><th>Ki</th><th>Mi változott</th></tr>
    <tr><td>1666</td><td>Newton</td><td>A mozgás differenciálegyenlet, a bolygópálya a megoldása.</td></tr>
    <tr><td>1890-es évek</td><td>Poincaré</td><td>Számolás helyett geometria: a pálya alakja beszél. Elsőként botlik káoszba.</td></tr>
    <tr><td>1920–1960</td><td>van der Pol, Kolmogorov, Arnold, Moser</td><td>Nemlineáris rezgések a rádióban és a radarban; mélyebb mechanika.</td></tr>
    <tr><td>1963</td><td>Lorenz</td><td>Három egyenlet a légkörről, és egy pálya, amely sosem zárul be.</td></tr>
    <tr><td>1970-es évek</td><td>Ruelle, Takens, May, Feigenbaum</td><td>Örvénylés, állatpopulációk, és közös törvény a káoszhoz vezető úton.</td></tr>
    <tr><td>1970-es évek</td><td>Mandelbrot, Winfree</td><td>A fraktálok nyelve; a szív és a napi ritmus geometriája.</td></tr>
  </table>
  <p class="takeaway"><b>A fordulat</b>Newton menetrendet írt az égnek, Poincaré térképet. A térképről nem olvasod le az érkezés percét, csak azt, hová vezet egyáltalán út. Sokszor ez a fontosabb.</p>
  <span class="folio">4</span>
</section>

<section class="pg chap" data-name="1.2 · Az állapot">
  <p class="kicker">1.2, az állapot</p>
  <h2>Mennyi tudás kell a jövőhöz?</h2>
  <p class="dropcap">Egy rugóra kötött testről nem elég tudni, hol van. Ugyanazon a helyen járhat kifelé is, befelé is, tehát a sebessége is kell. A kettő együtt az <i>állapot</i>, vagyis a legkevesebb szám, amelyből a folytatás már következik.</p>
  <figure class="fig">${lengo}<figcaption>Tömeg, rugó és csillapító. Egy test, két szám.</figcaption></figure>
  <p>A mozgásegyenlet másodrendű: $m\ddot x+b\dot x+kx=0.$ Ha az állapot két számát külön elnevezzük, $x_1=x$ és $x_2=\dot x,$ akkor az $\dot x_1=\dot x=x_2$ és $\dot x_2=\ddot x$ helyettesítéssel egyetlen másodrendű egyenletből két elsőrendű lesz:</p>
  <div class="formula">$$\dot x_1=x_2,\qquad \dot x_2=-\frac{k}{m}\,x_1-\frac{b}{m}\,x_2$$</div>
  <p>Bármely $n$-edrendű vagy többtestes rendszer átírható ilyen <i>elsőrendű alakba</i>. A jobb oldal minden pillanatban megmondja, merre és milyen gyorsan változik az állapot:</p>
  <div class="formula">$$\dot x_i=f_i(x_1,\dots,x_n),\qquad i=1,\dots,n$$</div>
  <p class="takeaway"><b>Dimenzió</b>Az $n$ a rendszer dimenziója. Ennyi számot kell most megmérned ahhoz, hogy a jövő meg legyen határozva.</p>
  <span class="folio">5</span>
</section>

<section class="pg chap" data-name="1.2 · A fázistér">
  <p class="kicker">1.2, a fázistér</p>
  <h2>A mozgásból rajz lesz</h2>
  <p class="dropcap">Két szám egy pont a síkon. Ha a test mozog, a pont is vándorol, és nyomot hagy. A nyom a <i>pálya</i>, a sík a <i>fázissík</i>. Több változónál fázistérnek hívjuk.</p>
  <figure class="fig">${palya}<figcaption>Csillapított rugó. Balra két görbe az időben, jobbra ugyanez egyetlen spirál. A vörös pontok ugyanahhoz a pillanathoz tartoznak.</figcaption></figure>
  <p>A fázissík nem az a tér, amelyben a test mozog. Vízszintesen a hely van rajta, függőlegesen a sebesség. A spirál azt jelenti, hogy a lengés egyre kisebb, és a pont az origóba, a nyugalomba tart.</p>
  <p>Az egyenlet minden $(x_1,x_2)$ ponthoz hozzárendel egy $(\dot x_1,\dot x_2)$ sebességvektort. Ezek együtt alkotják a <i>vektormezőt</i>. A pálya minden pontban érinti az ottani nyilat.</p>
  <p><b>Miért nem metszhetik egymást a pályák?</b> Ha két pálya keresztezné egymást egy pontban, onnan két különböző jövő indulna ugyanabból az állapotból. Sima $f_i$ függvényeknél viszont a kezdőállapot egyértelműen meghatározza a folytatást.</p>
  <p class="takeaway"><b>Visszafelé is működik</b>Ha elég nyilat felrajzolsz a fázissíkra, a pályát szemmel is végigköveted, képlet nélkül.</p>
  <span class="folio">6</span>
</section>

<section class="pg chap" data-name="1.2 · Dimenziómentesítés">
  <p class="kicker">1.2, a lényeg kiemelése</p>
  <h2>Dimenziómentesítés: három szám helyett egy</h2>
  <p class="dropcap">Az $m\ddot x+b\dot x+kx=0$ egyenletben három paraméter van: $m,$ $b$ és $k.$ Valójában a mozgás alakja egyetlen arányszámtól függ. Ezt a természetes időegység választása mutatja meg.</p>
  <p>Osztás $m$-mel: $\ddot x+(b/m)\dot x+(k/m)x=0.$ A $k/m$ mértékegysége $1/\text{s}^2,$ tehát $\omega_0=\sqrt{k/m}$ a saját körfrekvencia. Vezess be új, mértékegység nélküli időt: $\tau=\omega_0 t.$ A láncszabály szerint $\frac{d}{dt}=\omega_0\frac{d}{d\tau}$ és $\frac{d^2}{dt^2}=\omega_0^2\frac{d^2}{d\tau^2}.$ Behelyettesítve és $\omega_0^2$-tel elosztva:</p>
  <div class="formula">$$x''+2\zeta\,x'+x=0,\qquad \zeta=\frac{b}{2\sqrt{km}}$$</div>
  <figure class="fig">${csill3}<figcaption>Ugyanaz a kezdet ($x=1,\;x'=0$) három $\zeta$ értékkel. Vörös: alulcsillapított ($\zeta=0{,}2$). Arany: kritikus ($\zeta=1$). Szaggatott: túlcsillapított ($\zeta=2$).</figcaption></figure>
  <p>A <i>csillapítási tényező</i> ($\zeta$) egymaga dönt a mozgás jellegéről. Ha $\zeta\lt 1,$ a rendszer ide-oda lengve hal el. Ha $\zeta=1,$ túllendülés nélkül, a lehető leggyorsabban áll meg. Ha $\zeta\gt 1,$ lassan, lengés nélkül kúszik vissza.</p>
  <p class="takeaway"><b>Miért éri meg átírni?</b>Három paraméter helyett egyetlen számot kell vizsgálnod. A $2\;\text{kg}$-os laboratóriumi rugó és a kétezer tonnás híd ugyanazon a görbén él, ha a $\zeta$-juk azonos.</p>
  <span class="folio">7</span>
</section>

<section class="pg chap" data-name="1.2 · Lépésenként megoldott feladatok (1. blokk)">
  <p class="kicker">1.2, kidolgozott feladatok</p>
  <h2>Két feladat: dimenzió és dimenziómentesítés</h2>
  <p class="dropcap">Gyakoroljuk az elsőrendű alakra hozást, a dimenzió leolvasását és a fázissík sebességvektorának kiszámítását.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Írd át elsőrendű rendszerré a $\frac{d^3x}{dt^3}+2\ddot x+x^2=0$ egyenletet, és add meg a dimenzióját. Hány dimenziós egy síkban mozgó kettős inga?
      <br><i>1. lépés (állapotváltozók):</i> Harmadrendű egyenlethez három szám kell: $x_1=x,$ $x_2=\dot x,$ $x_3=\ddot x.$
      <br><i>2. lépés (elsőrendű rendszer):</i> $\dot x_1=x_2,$ $\dot x_2=x_3,$ és az eredeti egyenletből $\dot x_3=-2x_3-x_1^2.$ A dimenzió <b>$n=3,$</b> és az $x_1^2$ tag miatt nemlineáris.
      <br><i>3. lépés (kettős inga):</i> Két független szög ($\theta_1,\theta_2$) és két szögsebesség ($\dot\theta_1,\dot\theta_2$) adja meg az állapotot, tehát <b>$n=4.$</b></li>
    <li><b>2. feladat.</b> Egy lengő adatai: $m=2\;\text{kg},$ $k=50\;\text{N/m},$ $b=4\;\text{N}\cdot\text{s/m}.$ Számold ki $\omega_0$-t, $T_0$-t és $\zeta$-t, majd add meg a fázissík irányvektorát az $x=0{,}1\;\text{m},$ $v=-0{,}5\;\text{m/s}$ állapotban.
      <br><i>1. lépés ($\omega_0$ és $T_0$):</i> $\omega_0=\sqrt{k/m}=\sqrt{50/2}=$ <b>$5\;\text{rad/s}.$</b> A csillapítatlan lengésidő $T_0=2\pi/5\approx$ <b>$1{,}26\;\text{s}.$</b>
      <br><i>2. lépés ($\zeta$):</i> $\zeta=\frac{4}{2\sqrt{50\cdot 2}}=\frac{4}{20}=$ <b>$0{,}2.$</b> Mivel $\zeta\lt 1,$ alulcsillapított.
      <br><i>3. lépés (irányvektor):</i> $\dot x_1=v=-0{,}5\;\text{m/s},$ és $\dot x_2=-\frac{50}{2}(0{,}1)-\frac{4}{2}(-0{,}5)=-2{,}5+1{,}0=-1{,}5\;\text{m/s}^2.$ Az irányvektor <b>$(-0{,}5;\;-1{,}5).$</b></li>
  </ol>
  <span class="folio">8</span>
</section>

<section class="pg chap" data-name="1.2 · Az inga energiája">
  <p class="kicker">1.2, az inga energiája</p>
  <h2>A megmaradó energia rajzolja a pályát</h2>
  <p class="dropcap">A súrlódásmentes inga mozgásegyenletét nem tudjuk szinusszal és koszinusszal megoldani. Egy dolgot mégis pontosan megad: az összenergia végig állandó, és ez kirajzolja az összes pályát.</p>
  <p>A tömegre ható forgatónyomaték $-mgL\sin\theta,$ a tehetetlenségi nyomaték $mL^2,$ tehát $mL^2\ddot\theta=-mgL\sin\theta.$ Az előző lap trükkjével ($\tau=\sqrt{g/L}\,t$) a paraméterek eltűnnek: $\ddot\theta+\sin\theta=0.$ Szorozd meg mindkét oldalt $\dot\theta$-val:</p>
  <div class="formula">$$\dot\theta\,\ddot\theta+\dot\theta\sin\theta=\frac{d}{d\tau}\left(\frac{1}{2}\dot\theta^2+1-\cos\theta\right)=0$$</div>
  <p>A zárójelben a dimenziómentes energia áll: $E=\frac{1}{2}\dot\theta^2+(1-\cos\theta)=\text{áll.}$ Az első tag a mozgási energia, az $U(\theta)=1-\cos\theta$ a helyzeti energia (az alján $0,$ a tetőn, $\theta=\pm\pi$-nél $2$).</p>
  <figure class="fig">${potgodor}<figcaption>Balra a potenciálgödör három energiaszinttel. Jobbra ugyanez a három szint görbéje a fázissíkon.</figcaption></figure>
  <p>Minden pálya egy állandó $E$ szintvonalon fut: $\dot\theta=\pm\sqrt{2(E-1+\cos\theta)}.$ Ha $E\lt 2,$ a gyökjel alatt a kifejezés két fordulópontban nulla lesz, az inga nem jut át a tetőn. Ha $E\gt 2,$ $\dot\theta$ sosem válik nullává, az inga körbeforog.</p>
  <span class="folio">9</span>
</section>

<section class="pg chap" data-name="1.2 · Az inga teljes képe">
  <p class="kicker">1.2, az inga fázisképe</p>
  <h2>Az inga minden mozgása egyszerre</h2>
  <p class="dropcap">Az előző lap energiavonalai együtt kiadják az inga teljes fázisképét. Egyetlen ábrán látszik az összes lehetséges mozgás, a legkisebb rezdüléstől az átfordulásig.</p>
  <figure class="fig">${fazis}<figcaption>Vízszintesen a szög, függőlegesen a szögsebesség. Arany: lengés. Barna: átfordulás. Vörös: a szeparatrix ($E=2$).</figcaption></figure>
  <p><b>A határgörbe (szeparatrix) képlete.</b> Pontosan a tető energiájánál ($E=2$) a mozgási energia egyenlete $\frac{1}{2}\dot\theta^2=1+\cos\theta.$ A félszög-azonosság szerint $1+\cos\theta=2\cos^2(\theta/2),$ innen négyzetgyököt vonva megvan a vörös görbe pontos egyenlete:</p>
  <div class="formula">$$\dot\theta=\pm 2\cos\frac{\theta}{2}$$</div>
  <p>Az alsó pontban ($\theta=0$) a kritikus sebesség $\dot\theta_{\text{kr}}=2$ (mértékegységgel $2\sqrt{g/L}$). Ennél kisebb lökéssel az inga leng, nagyobbal átfordul. A vörös görbén indulva pontosan a tetőig emelkedne, de végtelen ideig tartana odaérnie.</p>
  <p>Középen a nyugvó inga áll (<i>centrum</i>), a $\pm\pi$ pontokban a fejjel lefelé egyensúlyozó (<i>nyeregpont</i>). Mindkettő egyensúly, de az első köré zárt gyűrűk rajzolódnak, a másodikról a legkisebb lökés is elsodorja a rendszert.</p>
  <span class="folio">10</span>
</section>

<section class="pg chap" data-name="1.2 · A pontos lengésidő levezetése">
  <p class="kicker">1.2, a pontos lengésidő</p>
  <h2>Hogyan függ a lengésidő a kitéréstől?</h2>
  <p class="dropcap">Az iskolai $T_0=2\pi\sqrt{L/g}$ képlet nem függ a kitéréstől, mert $\sin\theta$ helyett $\theta$-t ír. A 9. lap energiamegmaradásából viszont levezethető a pontos lengésidő és az első javító tag is.</p>
  <p>Ha az inga nyugalomban indul $A$ szögből, az energiája $E=1-\cos A.$ Ebből a sebesség $\frac{d\theta}{d\tau}=\sqrt{2(\cos\theta-\cos A)}.$ A negyedperiódus ideje a $\theta=0$ és $\theta=A$ közötti integrál, ezért egy teljes dimenziómentes periódus:</p>
  <div class="formula">$$T_{\tau}=4\int_0^A\frac{d\theta}{\sqrt{2(\cos\theta-\cos A)}}$$</div>
  <p>Írd át félszögekre a $\cos\theta=1-2\sin^2(\theta/2)$ azonossággal: $\cos\theta-\cos A=2\bigl(\sin^2\tfrac{A}{2}-\sin^2\tfrac{\theta}{2}\bigr).$ Legyen $k=\sin\tfrac{A}{2},$ és vezess be új változót: $\sin\tfrac{\theta}{2}=k\sin\phi.$ Miközben $\theta$ eljut $0$-tól $A$-ig, $\phi$ pontosan $0$-tól $\pi/2$-ig fut, és a $T_0=2\pi$ értékkel osztva kapjuk:</p>
  <div class="formula">$$\frac{T}{T_0}=\frac{2}{\pi}\int_0^{\pi/2}\frac{d\phi}{\sqrt{1-k^2\sin^2\phi}}$$</div>
  <p><b>Az első javítás.</b> Kis $k$-ra $(1-k^2\sin^2\phi)^{-1/2}\approx 1+\frac{1}{2}k^2\sin^2\phi.$ Mivel $\sin^2\phi$ átlaga $[0,\pi/2]$-n pontosan $1/2,$ az integrál $1+\frac{1}{4}k^2$ lesz. Mivel $k=\sin(A/2)\approx A/2,$ kapjuk a híres korrekciót (ahol $A$ radiánban van):</p>
  <div class="formula">$$\frac{T}{T_0}\approx 1+\frac{A^2}{16}$$</div>
  <span class="folio">11</span>
</section>

<section class="pg chap" data-name="1.2 · Mennyit ér a kis szög?">
  <p class="kicker">1.2, a kis szögű közelítés határai</p>
  <h2>Mennyit ér a kis szög?</h2>
  <p class="dropcap">Az előző lap integrálját elemi függvénnyel nem lehet kiértékelni, de Gauss felfedezett hozzá egy háromlépéses számsort, amely tizedesjegyekre pontosan megadja az értékét.</p>
  <figure class="fig">${ido}<figcaption>Vörös: valódi lengésidő. Arany szaggatott: az $1+A^2/16$ közelítés. Fekete szaggatott: a kis szögű jóslat.</figcaption></figure>
  <div class="formula">$$\frac{T}{T_0}=\frac{1}{\operatorname{agm}\bigl(1,\cos\tfrac{A}{2}\bigr)}$$</div>
  <p>Az $\operatorname{agm}$ a számtani–mértani közép: $a_{n+1}=(a_n+b_n)/2,$ $b_{n+1}=\sqrt{a_n b_n}.$ Például $A=90^\circ$-ra $a_0=1$ és $b_0=\cos 45^\circ=0{,}70711.$ Első lépés: $0{,}85355$ és $0{,}84090.$ Második: $0{,}84723$ és $0{,}84720.$ Harmadik: $0{,}84721,$ ennek reciproka $1{,}18034.$</p>
  <table class="mtab">
    <tr><th>Kitérés</th><th>T / T₀</th><th>Mit jelent?</th></tr>
    <tr><td>10°</td><td class="n">1,0019</td><td>Egy ingaóra naponta 2,7 percet késne.</td></tr>
    <tr><td>90°</td><td class="n">1,1803</td><td>18 százalék eltérés, $1+A^2/16$ már csak $1{,}154.$</td></tr>
    <tr><td>179°</td><td class="n">3,9011</td><td>Az inga szinte megáll a tetőn.</td></tr>
  </table>
  <p>A lengésidő hibája még csak pontatlanság. Nagyobb baj, hogy a kis szögű modell az átfordulást egyáltalán nem ismeri.</p>
  <span class="folio">12</span>
</section>

<section class="pg chap" data-name="1.2 · Csillapított inga">
  <p class="kicker">1.2, csillapított inga</p>
  <h2>Hogyan fogy el az energia?</h2>
  <p class="dropcap">Valódi ingán a levegő és a csapágy fékez. Ezzel az egyenlet $\ddot\theta+b\dot\theta+\sin\theta=0$ lesz ($b\gt 0$), és a zárt pályák azonnal eltűnnek.</p>
  <p>Nézd meg, hogyan változik az előzőleg bevezetett $E=\frac{1}{2}\dot\theta^2+(1-\cos\theta)$ energia az időben. Deriváld $\tau$ szerint, majd írd be $\ddot\theta=-b\dot\theta-\sin\theta$-t:</p>
  <div class="formula">$$\frac{dE}{d\tau}=\dot\theta\,\ddot\theta+\dot\theta\sin\theta=\dot\theta(-b\dot\theta-\sin\theta)+\dot\theta\sin\theta=-b\dot\theta^2\le 0$$</div>
  <figure class="fig">${csillInga}<figcaption>Csillapított inga ($b=0{,}25$). A teli pontok a stabil nyugvó állapotok ($0, 2\pi$), az üresek az instabil tetőpontok ($\pm\pi$).</figcaption></figure>
  <p>Az energia minden olyan pillanatban csökken, amikor az inga mozog ($\dot\theta\ne 0$), és csak az egyensúlyi pontokban áll meg a csökkenése. Zárt görbe tehát nem létezhet, mert egy kör után vissza kellene térni ugyanarra az energiára.</p>
  <p>Az ábrán látszik a következmény: a középpontok körüli gyűrűkből befelé futó spirálok lesznek, a szeparatrix pedig felnyílik. A fázissík sávokra bomlik aszerint, hányszor fordul át az inga, mielőtt az egyik nyugalmi állapotba bespirálozik.</p>
  <p class="takeaway"><b>Az energia mint iránytű</b>Még akkor is látod a végállapotot, ha az egyenlet nem oldható meg képlettel: a csökkenő $E$ lefelé tereli a pályát a gödör aljára.</p>
  <span class="folio">13</span>
</section>

<section class="pg chap" data-name="1.2 · Lépésenként megoldott feladatok (2. blokk)">
  <p class="kicker">1.2, kidolgozott feladatok</p>
  <h2>Két feladat: lengésidő és átfordulás</h2>
  <p class="dropcap">Vessük össze a három lengésidő-képletet $60^\circ$-on, majd számoljuk ki kétféleképpen, mekkora lökés fordítja át az ingát.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Egy $L=1{,}0\;\text{m}$ hosszú inga ($g=9{,}81\;\text{m/s}^2$) $A=60^\circ$ kitéréssel indul nyugalomban. Számold ki a lengésidőt kis szögű közelítéssel, az $1+A^2/16$ javítással és pontos AGM-mel.
      <br><i>1. lépés (kis szögű):</i> $T_0=2\pi\sqrt{1{,}0/9{,}81}\approx$ <b>$2{,}006\;\text{s}.$</b>
      <br><i>2. lépés (másodrendű javítás):</i> $A=\pi/3\approx 1{,}0472\;\text{rad}.$ Így $1+A^2/16=1+1{,}0966/16\approx 1{,}0685,$ ebből $T\approx 2{,}006\cdot 1{,}0685\approx$ <b>$2{,}144\;\text{s}.$</b>
      <br><i>3. lépés (pontos AGM):</i> $a_0=1,$ $b_0=\cos 30^\circ\approx 0{,}86603.$ Egy lépés után $a_1=0{,}93301,$ $b_1=0{,}93060;$ a másodikban már $0{,}93181.$ Így $T/T_0=1/0{,}93181\approx 1{,}0732,$ és $T\approx$ <b>$2{,}153\;\text{s}$</b> ($7{,}3\%$ eltérés $T_0$-tól).</li>
    <li><b>2. feladat.</b> A dimenziómentes, súrlódásmentes ingát $\theta_0=60^\circ$ szögből lökjük meg. Mekkora $\dot\theta_0$ kell az átforduláshoz?
      <br><i>1. lépés (energiából):</i> Az átforduláshoz $E\gt 2$ kell. Behelyettesítve $\frac{1}{2}\dot\theta_0^2+(1-\cos 60^\circ)\gt 2.$ Mivel $\cos 60^\circ=0{,}5,$ kapjuk: $\frac{1}{2}\dot\theta_0^2+0{,}5\gt 2\implies\dot\theta_0^2\gt 3,$ tehát <b>$\dot\theta_0\gt\sqrt{3}\approx 1{,}732.$</b>
      <br><i>2. lépés (szeparatrix-próba):</i> A 10. lap képletével $\dot\theta=2\cos(\theta_0/2)=2\cos 30^\circ=2\cdot\frac{\sqrt{3}}{2}=\sqrt{3}.$ A két út azonos.</li>
  </ol>
  <span class="folio">14</span>
</section>

<section class="pg chap" data-name="1.2 · Ahol az összeadás elromlik">
  <p class="kicker">1.2, linearitás és szuperpozíció</p>
  <h2>Ahol az összeadás elromlik</h2>
  <p class="dropcap">Egy rendszer <i>lineáris</i>, ha a jobb oldalon a változók és deriváltjaik csak első hatványon, számmal vagy az idő függvényével szorozva állnak. Ha két változó összeszorzódik, vagy valamelyik négyzeten, gyök alatt vagy szinuszban szerepel (például $x^2$ vagy $\sin\theta$), akkor a rendszer nemlineáris.</p>
  <p>A lineáris rendszerek legfontosabb tulajdonsága a <i>szuperpozíció</i>: ha $x(t)$ és $y(t)$ két megoldás, akkor bármely $c_1 x(t)+c_2 y(t)$ kombinációjuk is megoldás. Erre épül a rezgések felbontása sajátmódusokra és a hang bontása tiszta szinuszokra.</p>
  <figure class="fig">${osszeg}<figcaption>Arany: indítás $120^\circ$-ról. Vörös szaggatott: a $40^\circ$-os és $80^\circ$-os indítás összege két $T_0$ idő alatt.</figcaption></figure>
  <p>Miért romlik el ez az ingánál? Mert $\sin(\theta_1+\theta_2)\ne\sin\theta_1+\sin\theta_2.$ A rugónál a $40^\circ$-os és a $80^\circ$-os megoldás összege pontosan fedi a $120^\circ$-os indítást. Az ingánál a két görbe hamar elcsúszik egymástól (mert a nagyobb kitérésnek hosszabb a lengésideje), és két periódus alatt a legnagyobb eltérés eléri a $181^\circ$-ot.</p>
  <p class="takeaway"><b>Miért nehezebb a nemlineáris világ?</b>Mert nem szedhető szét független darabokra. A részek megváltoztatják egymás viselkedését, ezért egyszerre kell őket kezelni.</p>
  <span class="folio">15</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Másodrendű hatás nyomott rúdon">
  <p class="kicker">mérnöki kitérő, P–Δ hatás</p>
  <h2>Miért nem adhatók össze a kitérések egy nyomott rúdon?</h2>
  <p class="dropcap">A tartószerkezetek elsőrendű számításában a terheket külön megoldod, majd a kitéréseket összeadod. Ha viszont egy oszlopot egyszerre nyomnak felülről és tolnak oldalról, a szuperpozíció elromlik.</p>
  <figure class="fig">${pdelta}<figcaption>Balra merev, $L$ hosszú rúd alján $c$ csavarórugóval. Jobbra a kitérés felerősödése, ahogy a nyomóerő közelíti $N_{\text{kr}}$-t.</figcaption></figure>
  <p>Ha a rúd $\theta$ szöggel elhajlik, a teteje $\Delta=L\sin\theta$ karral kikerül a tengelyből. Ezen a karon a függőleges $N$ nyomóerő is elfordító nyomatékot ad ($NL\sin\theta$), amely segít a vízszintes $F$ erőnek. Az egyensúly:</p>
  <div class="formula">$$c\theta=FL\cos\theta+NL\sin\theta\;\approx\;FL+NL\theta\;\implies\;\theta\approx\frac{\theta_0}{1-N/N_{\text{kr}}}$$</div>
  <p>Itt $\theta_0=FL/c$ a nyomóerő nélküli kitérés, $N_{\text{kr}}=c/L$ pedig a kihajlási (kritikus) teher. Mivel az $N\theta$ tagban a teher és az elmozdulás összeszorzódik, a válasz a teherpárban nemlineáris: $N=0{,}5\,N_{\text{kr}}$-nél a kitérés megduplázódik, $N=0{,}75\,N_{\text{kr}}$-nél megnégyszereződik, $N_{\text{kr}}$-nél pedig a rúd kihajlik.</p>
  <p class="takeaway"><b>Méretezési szabály</b>Másodrendű ($P\text{–}\Delta$) számításnál mindig az együtt ható terheket add össze előbb, és az összegzett teherre számold ki a kitérést. A külön számolt elmozdulások összege alábecsüli a valóságot.</p>
  <span class="folio">16</span>
</section>

<section class="pg chap" data-name="1.2 · Lépésenként megoldott feladatok (3. blokk)">
  <p class="kicker">1.2, kidolgozott feladatok</p>
  <h2>Két feladat: linearitás és nyomott oszlop</h2>
  <p class="dropcap">Előbb három egyenleten próbáljuk ki a szuperpozíciót, aztán egy konkrét nyomott oszlopon nézzük meg a másodrendű felerősödést.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Döntsd el, melyik egyenlet lineáris: (a) $\dot x=-3x+\cos t,$ (b) $\dot x=x(1-x),$ (c) $\ddot x+\omega^2 x+\alpha x^3=0$ ($\alpha\ne 0$).
      <br><i>1. lépés (a):</i> Az $x$ és $\dot x$ csak első hatványon áll; a $\cos t$ nem $x$-től, csak az időtől függ. Az egyenlet <b>lineáris</b> (inhomogén).
      <br><i>2. lépés (b):</i> Kifejtve $\dot x=x-x^2.$ Az $x^2$ miatt <b>nemlineáris.</b> Ha $x$ megoldás, $2x$ behelyettesítve $2x-4x^2$-et ad a $2(x-x^2)$ helyett.
      <br><i>3. lépés (c):</i> Az $\alpha x^3$ miatt <b>nemlineáris.</b> Ha $x$ megoldás, $2x$ a köbös tagban $8\alpha x^3$-t ad $2\alpha x^3$ helyett.</li>
    <li><b>2. feladat.</b> Egy oszlop kritikus terhe $N_{\text{kr}}=200\;\text{kN}.$ Egy vízszintes erő $N=0$ mellett $\Delta_0=4{,}0\;\text{mm}$ csúcselmozdulást okoz. Mennyi az elmozdulás $N_1=100\;\text{kN}$ és $N_2=150\;\text{kN}$ mellett? Mi történik, ha két azonos $(F,N_1)$ terhet összeadsz?
      <br><i>1. lépés ($N_1=100\;\text{kN}$):</i> $N_1/N_{\text{kr}}=0{,}5,$ tehát $\Delta_1=\frac{4{,}0}{1-0{,}5}=$ <b>$8{,}0\;\text{mm}$</b> (kétszeres erősítés).
      <br><i>2. lépés ($N_2=150\;\text{kN}$):</i> $N_2/N_{\text{kr}}=0{,}75,$ így $\Delta_2=\frac{4{,}0}{1-0{,}75}=$ <b>$16{,}0\;\text{mm}$</b> (négyszeres erősítés).
      <br><i>3. lépés (két teher együtt):</i> A szuperpozíció $2\cdot 8{,}0=16{,}0\;\text{mm}$-t jósolna, de az összegzett nyomóerő $2N_1=200\;\text{kN}=N_{\text{kr}},$ a nevező nullává válik: az oszlop <b>kihajlik.</b></li>
  </ol>
  <span class="folio">17</span>
</section>

<section class="pg chap" data-name="1.2 · Az idő mint harmadik irány">
  <p class="kicker">1.2, időfüggő rendszerek</p>
  <h2>Az idő mint harmadik irány</h2>
  <p class="dropcap">Ha kívülről lökdösik az ingát, a jövője attól is függ, hol tart éppen a külső erő. Két szám ehhez már kevés. A harmadik állapotváltozó maga az idő, $x_3=t.$</p>
  <div class="formula">$$\begin{aligned}\dot x_1&=x_2,\qquad \dot x_3=1\\ \dot x_2&=-\sin x_1-b\,x_2+F\cos(\omega x_3)\end{aligned}$$</div>
  <p>Az új $\dot x_3=1$ egyenlet csak annyit mond, hogy az idő egyenletesen telik. Mégis fontos: a rendszer így <i>autonóm</i> lesz (a jobb oldal már nem függ külön a $t$-től), a pályák egy mozdulatlan háromdimenziós fázistérbe kerülnek, és megint igaz, hogy nem metszhetik egymást.</p>
  <figure class="fig">${hajtott}<figcaption>Hajtott, csillapított inga ($b=0{,}5,$ $F=1{,}15,$ $\omega=2/3$). A két indítás csak $0{,}001$ radiánban tér el.</figcaption></figure>
  <p>Síkban ($n=2$) egy zárt pálya elválasztja a belsejét a külsejétől, ezért a pályák elállják egymás útját, és nincs hely a káosznak. Három dimenzióban a pályák kikerülhetik egymást. Az ábrán a két inga nagyjából nyolc kis szögű periódusig ($t\approx 52$) együtt jár, aztán teljesen elválnak.</p>
  <p class="takeaway"><b>Mennyi kell a káoszhoz?</b>Folytonos időben legalább három változó és valamilyen nemlinearitás. Ennyi már elég lehet a kiszámíthatatlan mozgáshoz.</p>
  <span class="folio">18</span>
</section>

<section class="pg chap" data-name="1.2 · Diszkrét idő és az előrejelzési horizont">
  <p class="kicker">1.2, különbségegyenletek és érzékenység</p>
  <h2>Ugrások és az előrejelzés határa</h2>
  <p class="dropcap">Nem minden rendszer halad folytonosan. Ha csak évente számolsz meg egy halállományt, vagy ütemenként nézel rá egy gépre, differenciálegyenlet helyett <i>leképezést</i> kapsz: $x_{n+1}=f(x_n).$</p>
  <figure class="fig">${diszkret}<figcaption>Balra $x_{n+1}=4x_n(1-x_n)$ két indítása ($0{,}200$ és $0{,}201$). Jobbra az exponenciális hibanövekedés két mérési pontossággal.</figcaption></figure>
  <p>Diszkrét időben a pontok ugranak, ezért egyetlen változóval ($n=1$) is kialakulhat káosz: a logisztikus sorozat két szomszédos indítása tíz lépés után teljesen külön úton jár. Erről a 10. fejezet szól részletesen.</p>
  <p><b>Mennyi időre látsz előre káoszban?</b> Ha két közeli indítás $\delta_0$ eltérése exponenciálisan nő, $\delta(t)\approx\delta_0 e^{\lambda t}$ (ahol $\lambda\gt 0$ a Ljapunov-kitevő), akkor a hiba akkor éri el az $a$ tűréshatárt, amikor $\delta_0 e^{\lambda t}=a.$ Logaritmust véve megvan az <i>előrejelzési horizont</i>:</p>
  <div class="formula">$$t_{\text{hor}}=\frac{1}{\lambda}\ln\frac{a}{\delta_0}$$</div>
  <p>A képlet kijózanító. Ha tízszer pontosabban méred meg a kezdőállapotot ($\delta_0\to\delta_0/10$), az előrejelzés nem tízszer hosszabb lesz, hanem csak egy állandó $\frac{\ln 10}{\lambda}$ idővel tolódik ki.</p>
  <span class="folio">19</span>
</section>

<section class="pg chap" data-name="1.2 · Lépésenként megoldott feladatok (4. blokk)">
  <p class="kicker">1.2, kidolgozott feladatok</p>
  <h2>Két feladat: autonóm alak és horizont</h2>
  <p class="dropcap">Alakítsunk át egy gerjesztett nemlineáris rezgőt autonóm rendszerré, majd számoljuk ki, mennyit ér a tízszer pontosabb mérés egy kaotikus rendszerben.</p>
  <ol class="steps">
    <li><b>1. feladat.</b> Írd át autonóm, elsőrendű rendszerré a gerjesztett Duffing-egyenletet: $\ddot x+0{,}2\dot x-x+x^3=0{,}3\cos(1{,}2t).$ Hány dimenziós, és felléphet-e benne káosz?
      <br><i>1. lépés (változók):</i> Legyen $x_1=x,$ $x_2=\dot x,$ és a külső időfüggés miatt $x_3=t.$
      <br><i>2. lépés (egyenletek):</i> $\dot x_1=x_2,$ $\dot x_2=-0{,}2x_2+x_1-x_1^3+0{,}3\cos(1{,}2x_3),$ $\dot x_3=1.$
      <br><i>3. lépés (értékelés):</i> A dimenzió <b>$n=3,$</b> és az $x_1^3$ meg a $\cos(1{,}2x_3)$ miatt nemlineáris. A káosz feltételei ($n\ge 3$ és nemlinearitás) adottak (a 12. fejezetben ez lesz a rázott lemez).</li>
    <li><b>2. feladat.</b> Egy kaotikus rendszerben $\lambda=0{,}20\;\text{s}^{-1},$ a tűréshatár $a=0{,}1.$ Mennyi az előrejelzési horizont $\delta_0=10^{-3}$ és $\delta_0=10^{-4}$ mérési hiba mellett?
      <br><i>1. lépés ($\delta_0=10^{-3}$):</i> $t_1=\frac{1}{0{,}20}\ln\frac{0{,}1}{10^{-3}}=5\ln 100\approx 5\cdot 4{,}605=$ <b>$23{,}0\;\text{s}.$</b>
      <br><i>2. lépés ($\delta_0=10^{-4}$):</i> $t_2=\frac{1}{0{,}20}\ln\frac{0{,}1}{10^{-4}}=5\ln 1000\approx 5\cdot 6{,}908=$ <b>$34{,}5\;\text{s}.$</b>
      <br><i>3. lépés (nyereség):</i> A tízszeres pontosság $t_2-t_1=\frac{\ln 10}{0{,}20}\approx$ <b>$11{,}5\;\text{s}$</b> többletidőt ad.</li>
  </ol>
  <span class="folio">20</span>
</section>

<section class="pg chap" data-name="1.3 · A dinamika térképe">
  <p class="kicker">1.3, a dinamika térképe</p>
  <h2>A dinamika térképe</h2>
  <p class="dropcap">Strogatz egyetlen táblára rendezi az egész tárgyat. Lefelé az számít, hány szám az állapot, oldalra az, hogy a részek összeadhatók-e. Rövidítve így néz ki.</p>
  <table class="mtab terkep">
    <tr><th>Változók</th><th>Lineáris</th><th>Nemlineáris</th></tr>
    <tr><td>n = 1</td><td>növekedés, bomlás, RC-kör</td><td>telítődő populáció, átbillenés</td></tr>
    <tr><td>n = 2</td><td>rugó, RLC-rezgőkör</td><td>inga, szívritmus, határciklus</td></tr>
    <tr><td>n ≥ 3</td><td>többtömegű lengők, épületrezgés</td><td><b>káosz:</b> Lorenz, három égitest</td></tr>
    <tr><td>n ≫ 1</td><td>kristályrács rezgései</td><td>ideghálózat, szinkronizáló lézerek</td></tr>
    <tr><td>folytonos</td><td>hullám, hővezetés, kvantummechanika</td><td>örvénylés, általános relativitás, élet</td></tr>
  </table>
  <p>Folytonos időben egyetlen változóval nincs rezgés, mert az egyenesen a pont nem fordulhat vissza. Kettővel már lehet ritmus, hárommal káosz is. A mérnöki képzés nagy része a bal oldali oszlopban zajlik. A szerkezetek nem mindig maradnak ott.</p>
  <figure class="fig hatar">${sarkany}<figcaption>A régi térképek szélére szörnyeket rajzoltak. A jobb alsó sarok ma is ilyen vidék.</figcaption></figure>
  <p class="takeaway"><b>Merre megyünk?</b>A nemlineáris oszlopon lefelé. Előbb az egyenes, aztán a sík, végül a három dimenzió és a káosz.</p>
  <span class="folio">21</span>
</section>

<section class="pg chap" data-name="1. fejezet · Összekötő feladat">
  <p class="kicker">1. fejezet, összekötő feladat</p>
  <h2>Egyetlen inga, a fejezet minden eszközével</h2>
  <p class="dropcap">Foglaljuk össze a fejezet eszközeit egyetlen konkrét szerkezeten: egy $L=2{,}45\;\text{m}$ hosszú ($g=9{,}80\;\text{m/s}^2$), gyengén csillapított ($b=0{,}10$ dimenziómentesen) ingát $\theta_0=90^\circ$ szögből engedünk el nyugalomban.</p>
  <ol class="steps">
    <li><b>1. Időskála és kis szögű periódus.</b> $\omega_0=\sqrt{g/L}=\sqrt{9{,}80/2{,}45}=\sqrt{4}=$ <b>$2{,}0\;\text{rad/s}.$</b> A kis szögű lengésidő $T_0=2\pi/\omega_0=\pi\approx$ <b>$3{,}142\;\text{s}.$</b></li>
    <li><b>2. Kezdőenergia és mozgástípus.</b> Dimenziómentesen $E_0=\frac{1}{2}\cdot 0^2+(1-\cos 90^\circ)=$ <b>$1{,}0.$</b> Mivel $E_0\lt 2,$ az inga a szeparatrixon belül van: lengeni fog, átfordulni nem tud.</li>
    <li><b>3. Fázissík-irányvektor a rajtnál.</b> A $(\pi/2,\;0)$ pontban $\dot\theta=0$ és $\ddot\theta=-\sin(\pi/2)-0{,}10\cdot 0=-1.$ Az irányvektor <b>$(0,\;-1),$</b> a pálya függőlegesen lefelé indul.</li>
    <li><b>4. Valódi lengésidő csillapítás nélkül.</b> A 12. lap AGM-értékével $90^\circ$-on $T=1{,}1803\,T_0\approx$ <b>$3{,}708\;\text{s},$</b> vagyis $0{,}57\;\text{s}$-mal több, mint a kis szögű becslés.</li>
    <li><b>5. Energiafogyás az első áthaladáskor.</b> A fordulópontban $\dot\theta=0,$ ezért $dE/d\tau=0.$ Amikor az inga először áthalad az alján ($\theta=0$), ha a kis csillapítás még alig vett el az energiából, $|\dot\theta|\approx\sqrt{2E_0}=\sqrt{2}\approx 1{,}414.$ Ott a pillanatnyi veszteség $dE/d\tau=-b\dot\theta^2\approx-0{,}10\cdot 2=$ <b>$-0{,}20.$</b></li>
  </ol>
  <span class="folio">22</span>
</section>

<section class="pg chap" data-name="1. fejezet · Áttekintő">
  <p class="kicker">1. fejezet, áttekintő</p>
  <h2>Az alapfogalmak egy lapon</h2>
  <p class="dropcap">Minden következő fejezet ugyanebből a szótárból dolgozik. Ha új differenciálegyenletet kapsz, ezek az első lépések.</p>
  <table class="mtab">
    <tr><th>Fogalom</th><th>Képlet / szabály</th><th>Mit mond meg</th></tr>
    <tr><td>Elsőrendű alak</td><td>$\dot x_i=f_i(x_1,\dots,x_n)$</td><td>állapot és $n$ dimenzió</td></tr>
    <tr><td>Dimenziómentesítés</td><td>$\tau=\omega_0 t,\; \zeta=\frac{b}{2\sqrt{km}}$</td><td>felesleges paraméterek eltűnnek</td></tr>
    <tr><td>Energia (inga)</td><td>$E=\frac{1}{2}\dot\theta^2+1-\cos\theta$</td><td>$E\lt 2$ lengés, $E\gt 2$ átfordulás</td></tr>
    <tr><td>Szeparatrix</td><td>$\dot\theta=\pm 2\cos(\theta/2)$</td><td>határ a két mozgás között</td></tr>
    <tr><td>Pontos lengésidő</td><td>$T/T_0=1/\operatorname{agm}(1,\cos\frac{A}{2})$</td><td>kis szögön $1+A^2/16$ javítás</td></tr>
    <tr><td>Csillapítás</td><td>$dE/d\tau=-b\dot\theta^2\le 0$</td><td>nincs zárt pálya, spirál a gödörbe</td></tr>
    <tr><td>Szuperpozíció</td><td>csak lineáris rendszerben</td><td>$P\text{–}\Delta$-nál terheket adj össze</td></tr>
    <tr><td>Horizont</td><td>$t_{\text{hor}}=\frac{1}{\lambda}\ln(a/\delta_0)$</td><td>káoszban logaritmikus a nyereség</td></tr>
  </table>
  <p class="takeaway"><b>A következő lépés</b>Most már megvan a közös nyelv. A 2. fejezet a legegyszerűbb esettel, az egydimenziós egyenes áramlásaival indul.</p>
  <span class="folio">23</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 1. fejezet">
  <p class="kicker">1. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Állapot.</b> A legkevesebb szám, amelyből a jövő már következik. Az ingánál kettő, a szög és a szögsebesség.</li>
    <li><b>Fázistér.</b> Az állapotok tere. A mozgás itt pálya, és két pálya nem metszi egymást.</li>
    <li><b>Dimenziómentesítés.</b> A természetes időegység kiemeli az egyetlen lényeges arányszámot.</li>
    <li><b>Energia és szeparatrix.</b> A megmaradó energia képlet nélkül is kirajzolja az inga összes pályáját.</li>
    <li><b>Nemlineáris.</b> A részek hatnak egymásra, a szuperpozíció elromlik.</li>
    <li><b>Dimenzió.</b> Folytonos időben $n=1$-nél nincs rezgés, $n=2$-nél nincs káosz, $n\ge 3$-nál már lehet.</li>
    <li><b>Horizont.</b> Káoszban a tízszer pontosabb mérés csak állandó időt nyer.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Egy pohár forró tea hűl a szobában. Hány szám az állapota, és lehet-e benne lengés?</li>
      <li>Az inga fázisképén a zárt görbék az óramutató járása szerint futnak. Miért? A felső félsíkon $\dot\theta$ előjele elárulja.</li>
      <li>Írd át elsőrendű rendszerré: $\ddot x=-x^3.$ Lineáris vagy nemlineáris? Hány dimenziós?</li>
    </ol>
  </div>
  <span class="folio">24</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Két inga indul ugyanabból az állapotból. Az arany a valódi, a kék az iskolai, kis szögű. A háttérben fénypontok sodródnak az inga fázissíkján, arra, amerre az egyenlet viszi őket.</p>
  <ol class="steps">
    <li><b>Kis lengés.</b> Tíz fokról a két inga együtt jár. Ezért hiszünk a közelítésnek.</li>
    <li><b>Nagy lengés.</b> $120^\circ$-ról a kék siet. Az arany pálya nem kör, inkább szem alakú.</li>
    <li><b>Majdnem a tetőn.</b> $179^\circ$-ról az arany sokáig alig mozdul. A pályája a határgörbéhez simul.</li>
    <li><b>Átfordulás.</b> Az arany körbeforog, a kék csak nagyobbat leng. Ezt a mozgást a közelítés nem ismeri.</li>
    <li><b>Csillapítás.</b> A gyűrűkből spirál lesz, és mindkét inga a középpontba tart.</li>
  </ol>
  <p>A képre kattintva az inga onnan indul, ahová böktél. Vízszintesen a szöget, függőlegesen a szögsebességet választod, ennek egysége $\sqrt{g/L}.$</p>
  <p class="takeaway"><b>Figyeld az energiát</b>Csillapítás nélkül a tetőhöz viszonyított energia ($E/2$) dönt. $1$ alatt leng, $1$ fölött átfordul, $1$-nél a határon jár.</p>
  <span class="folio">25</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Az inga két arca">
  <div class="demo-head"><h3>Az inga két arca</h3><span>kattints a képre, vagy húzd a csúszkákat</span></div>
  <div class="demo" data-demo="strogatz-a">
    <div class="dcv"><canvas aria-label="Az inga fázissíkja: sodródó fénypontok, a valódi és a közelítő pálya, mellette a két inga"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész indítások">
        <button class="chip on" type="button" data-preset="nagy">Nagy lengés</button>
        <button class="chip" type="button" data-preset="kis">Kis lengés</button>
        <button class="chip" type="button" data-preset="teto">Majdnem a tetőn</button>
        <button class="chip" type="button" data-preset="at">Átfordulás</button>
        <button class="chip" type="button" data-preset="csill">Csillapítás</button>
      </div>
      <div class="rowc"><label for="sg-a">szög</label><input id="sg-a" type="range" data-k="a" min="-179" max="179" step="1" value="120"><span class="val" data-v="a">120°</span></div>
      <div class="rowc"><label for="sg-v">sebesség</label><input id="sg-v" type="range" data-k="v" min="-3" max="3" step="0.05" value="0"><span class="val" data-v="v">0,00</span></div>
      <div class="rowc"><label for="sg-b">csillapítás</label><input id="sg-b" type="range" data-k="b" min="0" max="0.6" step="0.02" value="0"><span class="val" data-v="b">0,00</span></div>
      <div class="readout"><span>energia a tetőhöz mérve: <b data-e>—</b></span><span>T / T₀: <b data-t>—</b></span><span>a kék tévedése: <b data-h>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Arany: valódi inga. Kék: kis szögű közelítés. Vörös: a határ a lengés és az átfordulás között.</p>
  <span class="folio">26</span>
</section>
`,1);
}
