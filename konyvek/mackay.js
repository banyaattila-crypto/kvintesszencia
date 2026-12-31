'use strict';
/* III. kötet (MacKay): Üzenet a zajban, 1. fejezet: Információ, zaj és valószínűség (24 lap: 3–26. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{ut,V,A,K,vonal,doboz,sor,fix,nyil}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const comb=(n,k)=>{let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r};
const H2=p=>p<=0||p>=1?0:-(p*Math.log2(p)+(1-p)*Math.log2(1-p));

/* 3. lap: nyitó – adó, zajos vonal, vevő */
const nyito=svg('Bitfolyam halad át egy zajos csatornán, amely minden bitet f valószínűséggel átfordít',`${doboz(14,452,8,134)}<rect x="28" y="42" width="106" height="66" rx="4" class="fpanel"/><rect x="184" y="42" width="112" height="66" rx="4" style="fill:#8c1d1d;fill-opacity:.1;stroke:#8c1d1d;stroke-width:1.4"/><rect x="346" y="42" width="106" height="66" rx="4" class="fpanel"/><path class="fa2" d="M134 75H180"/><path class="fa1" d="M296 75H342"/>${cim(48,'ADÓ')}${cim(204,'ZAJOS CSATORNA')}${cim(372,'VEVŐ')}${fl(81,74,'1 0 1 1','middle')}${ft(81,94,'eredeti üzenet','middle')}${fl(240,70,'f = 0,1','middle')}${ft(240,92,'minden 10. bit fordul','middle')}${fl(399,74,'1 0 0 1','middle')}${ft(399,94,'3. bit megsérült','middle')}${ft(240,128,'Hogyan küldhető hibátlan üzenet egy megbízhatatlan csatornán?','middle')}`);

/* 4. lap: BSC diagram + binomiális eloszlás (N=10, f=0.1) */
const binom=(()=>{const b=sor(0,10,10,k=>[k,comb(10,k)*0.1**k*0.9**(10-k)]);
 const X=k=>268+k*17.8,Y=p=>130-p*210;
 const oszlop=b.map(([k,p])=>`<rect x="${(X(k)-5.5).toFixed(1)}" y="${Y(p).toFixed(1)}" width="11" height="${(130-Y(p)).toFixed(1)}" style="fill:${k>=2?'#8c1d1d':'#a87420'};fill-opacity:.78"/>`).join('');
 return svg('Balra a bináris szimmetrikus csatorna átmeneti rajza, jobbra a binomiális hibaeloszlás tíz bitre és f = 0,1-re',`${doboz(14,219)}${doboz(247,219)}${cim(26,'BINÁRIS CSATORNA')}${cim(259,'BINOMIÁLIS ELOSZLÁS (N = 10)')}<circle class="fdotg" cx="62" cy="54" r="4"/><circle class="fdotg" cx="62" cy="112" r="4"/><circle class="fdot" cx="182" cy="54" r="4"/><circle class="fdot" cx="182" cy="112" r="4"/><path class="fa2" d="M68 54H174"/><path class="fa2" d="M68 112H174"/><path class="fak" d="M68 57L174 109"/><path class="fak" d="M68 109L174 57"/>${fl(48,58,'0','end')}${fl(48,116,'1','end')}${fl(196,58,'0')}${fl(196,116,'1')}${ft(122,47,'1 − f','middle')}${ft(122,126,'1 − f','middle')}${fl(122,72,'f','middle')}
 ${teng(260,460,130,136,30,262)}${oszlop}${[0,1,2,4,6,8,10].map(k=>ft(X(k),141,k,'middle')).join('')}${ft(458,124,'r','end')}${fl(326,48,'0–1 hiba: 73,6%')}${fl(326,64,'≥2 hiba: 26,4%')}`)})();

/* 5. lap: ismétléses kódok R3 és R5 blokkhibája */
const ismetel=(()=>{const X=f=>52+f*960,Y=p=>132-p*280;
 const r1=sor(0,.4,80,f=>[f,f]),r3=sor(0,.4,80,f=>[f,3*f*f-2*f**3]),r5=sor(0,.4,80,f=>[f,10*f**3*(1-f)**2+5*f**4*(1-f)+f**5]);
 return svg('Egy bit hibavalószínűsége kódolatlanul, háromszoros és ötszörös ismétléssel a csatorna bithibájának függvényében',`${doboz(14,452,8,134)}${teng(46,458,132,138,16,52)}${vonal(ut(r1,q=>X(q[0]),q=>Y(q[1])),K,1.4,SZ)}${vonal(ut(r3,q=>X(q[0]),q=>Y(q[1])),A,2.2)}${vonal(ut(r5,q=>X(q[0]),q=>Y(q[1])),V,2.3)}${vonal(`M${X(.1)} 132V24`,K,.9,'stroke-dasharray:2 4')}<circle class="fdot" cx="${X(.1)}" cy="${Y(.028).toFixed(1)}" r="3.2"/><circle class="fdotg" cx="${X(.1)}" cy="${Y(.00856).toFixed(1)}" r="3.2"/>${fl(X(.28),Y(.28)-8,'kódolatlan (R = 1)','end')}${fl(X(.24),Y(.195),'R₃ (R = 1/3)','end')}${fl(X(.38),Y(.165),'R₅ (R = 1/5)','end')}${[.1,.2,.3,.4].map(v=>ft(X(v),142,String(v).replace('.',','),'middle')).join('')}${ft(46,Y(.3)+3,'0,3','end')}${ft(46,Y(.15)+3,'0,15','end')}${ft(458,126,'f','end')}${fl(58,24,'pB')}`)})();

/* 7. lap: Hamming (7,4) Venn-körök (s1..s4, p1..p3) */
const venn=(()=>{const cx=120,cy=74,R=31,d=18,C=[[cx-d*.86,cy-d*.48],[cx+d*.86,cy-d*.48],[cx,cy+d*.86]];
 const cx2=356,C2=[[cx2-d*.86,cy-d*.48],[cx2+d*.86,cy-d*.48],[cx2,cy+d*.86]];
 const pos=(x0)=>[[x0,cy-1],[x0,cy-14],[x0-14,cy+9],[x0+14,cy+9],[x0-29,cy-15],[x0+29,cy-15],[x0,cy+30]];
 const lbl=['s₁','s₂','s₃','s₄','p₁','p₂','p₃'],vals=['1','0','0*','1','0','0','1'];
 const korok=(cs,bad)=>cs.map(([x,y],i)=>`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R}" style="fill:${bad[i]?'#8c1d1d':'#a87420'};fill-opacity:${bad[i]?.14:.08};stroke:${bad[i]?'#8c1d1d':'#74531f'};stroke-width:${bad[i]?2.1:1.3}"/>`).join('');
 return svg('Balra a Hamming (7,4) kód négy adat- és három paritásbitje három körben, jobbra az s3 bit hibája az első és harmadik kört sérti meg',`${doboz(14,219)}${doboz(247,219)}${cim(26,'ADAT- ÉS PARITÁSBITEK')}${cim(259,'EGY HIBA HELYMEGHATÁROZÁSA')}${korok(C,[0,0,0])}${pos(cx).map(([x,y],i)=>fl(x.toFixed(1),(y+4).toFixed(1),lbl[i],'middle')).join('')}
 ${korok(C2,[1,0,1])}${pos(cx2).map(([x,y],i)=>fl(x.toFixed(1),(y+4).toFixed(1),vals[i],'middle')).join('')}${ft(356,138,'sérült: 1. és 3. kör → s₃ hibás','middle')}`)})();

/* 10. lap: Shannon-határ R vs f */
const shannonHat=(()=>{const X=f=>52+f*760,Y=r=>132-r*108;
 const hat=sor(0,.5,100,f=>[f,1-H2(f)]);
 const pts=[[.1,1,'kódolatlan',10,-4],[.1,1/3,'R₃',8,4],[.1,.2,'R₅',8,4],[.1,4/7,'H(7,4)',8,-4]];
 return svg('A Shannon-határ C = 1 − H2(f) a csatornazaj függvényében, a színezett területen létezik önkényesen megbízható kód',`${doboz(14,452,8,134)}<path d="${ut([[0,0],...hat],q=>X(q[0]),q=>Y(q[1]))}Z" class="fimg" style="opacity:.28;stroke:none"/>${teng(46,458,132,138,16,52)}${vonal(ut(hat,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(`M${X(.1)} 132V${Y(1)}`,K,.9,'stroke-dasharray:2 4')}${pts.map(([f,r,t,dx,dy])=>`<circle class="${r>1-H2(f)?'fdotg':'fdot'}" cx="${X(f)}" cy="${Y(r).toFixed(1)}" r="3.4"/>${ft(X(f)+dx,Y(r)+dy,t)}`).join('')}${fl(245,98,'elérhető (R < C)','middle')}${fl(352,44,'lehetetlen (R > C)','middle')}${[.1,.2,.3,.4,.5].map(v=>ft(X(v),142,String(v).replace('.',','),'middle')).join('')}${ft(46,Y(1)+3,'1','end')}${ft(46,Y(.5)+3,'0,5','end')}${ft(458,126,'f','end')}${fl(58,24,'R')}`)})();

/* 11. lap: együttes és peremeloszlás (3×3 hőtérkép) */
const sokasag=(()=>{const M=[[0.24,0.08,0.04],[0.10,0.22,0.08],[0.02,0.06,0.16]];
 const rSum=M.map(r=>r.reduce((a,b)=>a+b,0)),cSum=[0,1,2].map(j=>M.reduce((a,r)=>a+r[j],0));
 let s='';
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const x=56+j*54,y=36+i*30;
  s+=`<rect x="${x}" y="${y}" width="50" height="26" rx="2" style="fill:#8c1d1d;fill-opacity:${(M[i][j]*2.6).toFixed(2)};stroke:#74531f;stroke-width:.8"/>${fl(x+25,y+17,M[i][j].toFixed(2).replace('.',','),'middle')}`;
 }
 const rBars=rSum.map((v,i)=>`<rect x="268" y="${39+i*30}" width="${(v*230).toFixed(1)}" height="20" rx="2" style="fill:#a87420;fill-opacity:.75"/>${fl((274+v*230).toFixed(1),53+i*30,'P(y'+(i+1)+') = '+v.toFixed(2).replace('.',','))}`).join('');
 return svg('Balra egy 3×3-as együttes eloszlás táblázata, jobbra a sorösszegekből adódó peremeloszlás',`${doboz(14,219)}${doboz(247,219)}${cim(26,'EGYÜTTES P(x, y)')}${cim(259,'PEREMELOSZLÁS P(y)')}${s}${[0,1,2].map(j=>ft(81+j*54,136,'x'+(j+1)+' ('+cSum[j].toFixed(2).replace('.',',')+')','middle')).join('')}${[0,1,2].map(i=>ft(48,53+i*30,'y'+(i+1),'end')).join('')}${rBars}${ft(268,136,'összegszabály: soronként összeadva')}`)})();

/* 12. lap: Bayes-tétel orvosi szűrés (10 000 emberből) */
const bayes=svg('Tízezer ember szűrése 0,1 százalékos előfordulás és 99 százalékos teszt mellett: 10 valódi pozitív, 100 hamis pozitív',`${doboz(14,452,8,134)}<rect x="28" y="32" width="128" height="36" rx="3" class="fpanel"/>${fl(92,48,'10 000 ember','middle')}${ft(92,62,'prior: 0,1% beteg','middle')}<path class="fa1" d="M156 44L204 34"/><path class="fa2" d="M156 58L204 94"/><rect x="208" y="18" width="112" height="38" rx="3" style="fill:#8c1d1d;fill-opacity:.13;stroke:#8c1d1d;stroke-width:1.4"/>${fl(264,34,'10 beteg','middle')}${ft(264,49,'9,9 pozitív','middle')}<rect x="208" y="76" width="112" height="44" rx="3" class="fpanel"/>${fl(264,94,'9990 egészséges','middle')}${ft(264,111,'99,9 hamis pozitív','middle')}<path class="fa1" d="M320 37L354 58"/><path class="fa2" d="M320 98L354 76"/><rect x="358" y="40" width="96" height="58" rx="3" style="fill:#a87420;fill-opacity:.15;stroke:#856022;stroke-width:1.5"/>${fl(406,61,'109,8 pozitív','middle')}${fl(406,78,'9,0% beteg','middle')}${ft(406,92,'9,9 / 109,8','middle')}${ft(240,134,'Az alacsony alapgyakoriság miatt tíz pozitív tesztből kilenc téves riasztás','middle')}`);

/* 14. lap: görbe érme poszteriorja (N=0, 3, 20) */
const erme=(()=>{const X=p=>52+p*396,Y=y=>132-y*19;
 const beta=(a,b)=>{let norm=0;const q=sor(0,1,120,p=>[p,p**a*(1-p)**b]);for(let i=1;i<q.length;i++)norm+=(q[i-1][1]+q[i][1])/2*(q[i][0]-q[i-1][0]);return q.map(([p,v])=>[p,v/norm])};
 const b0=beta(0,0),b3=beta(3,0),b20=beta(14,6);
 return svg('A görbe pénzérme p paraméterének poszterior sűrűsége 0, 3 és 20 dobás után',`${doboz(14,452,8,134)}${teng(46,458,132,138,16,52)}${vonal(ut(b0,q=>X(q[0]),q=>Y(q[1])),K,1.4,SZ)}${vonal(ut(b3,q=>X(q[0]),q=>Y(q[1])),A,2.1)}${vonal(ut(b20,q=>X(q[0]),q=>Y(q[1])),V,2.3)}${fl(116,Y(1)-7,'N = 0 (prior)')}${fl(X(.92),Y(3.4)-6,'3 fej / 3','end')}${fl(X(.67),Y(4.4)-6,'14 fej / 20','end')}${[0,.25,.5,.75,1].map(v=>ft(X(v),142,String(v).replace('.',','),'middle')).join('')}${ft(458,126,'p','end')}${fl(58,24,'P(p | D)')}`)})();

/* 15. lap: modellösszehasonlítás N=10 dobásnál (log10 Bayes-tényező) */
const modell=(()=>{const X=k=>56+k*38.5,Y=v=>96-v*36;
 const pts=sor(0,10,10,k=>[k,Math.log10(1024/(11*comb(10,k)))]);
 const bars=pts.map(([k,v])=>`<rect x="${(X(k)-9).toFixed(1)}" y="${(v>=0?Y(v):96).toFixed(1)}" width="18" height="${Math.abs(Y(v)-96).toFixed(1)}" rx="2" style="fill:${v>=0?'#8c1d1d':'#a87420'};fill-opacity:.78"/>`).join('');
 return svg('Tíz érmedobás Bayes-tényezője logaritmikus skálán: középen a szabályos modell győz, a széleken a görbe érme',`${doboz(14,452,8,134)}${teng(46,458,96,136,16,50)}${bars}${pts.map(([k])=>ft(X(k),142,k,'middle')).join('')}${fl(248,126,'H₀ (szabályos) erősebb','middle')}${fl(108,34,'H₁ (görbe) erősebb')}${fl(396,34,'H₁ erősebb','end')}${ft(46,Y(1)+3,'10×','end')}${ft(46,Y(2)+3,'100×','end')}${ft(46,99,'1×','end')}${ft(458,108,'fejek','end')}`)})();

/* 17. lap: h(p) és H2(p) */
const entropia=(()=>{const X1=p=>38+p*182,Y1=v=>130-v*17,h=sor(.016,1,90,p=>[p,-Math.log2(p)]);
 const X2=p=>270+p*182,Y2=v=>130-v*90,g=sor(0,1,100,p=>[p,H2(p)]);
 return svg('Balra a Shannon-információtartalom h(p) = log2(1/p), jobbra a bináris entrópia H2(p) csúcsa p = 0,5-nél',`${doboz(14,219)}${doboz(247,219)}${cim(26,'MEGLEPETÉS h(p)')}${cim(259,'BINÁRIS ENTRÓPIA H₂(p)')}${teng(30,226,130,136,28,38)}${vonal(ut(h,q=>X1(q[0]),q=>Y1(q[1])),V,2.2)}${[.25,.5,1].map(v=>ft(X1(v),141,String(v).replace('.',','),'middle')).join('')}${[2,4].map(v=>ft(34,Y1(v)+3,v,'end')).join('')}${fl(44,38,'bit')}${ft(224,124,'p','end')}
 ${teng(262,458,130,136,28,270)}${vonal(ut(g,q=>X2(q[0]),q=>Y2(q[1])),V,2.3)}${vonal(`M${X2(.5)} 130V${Y2(1)}`,K,.9,'stroke-dasharray:2 4')}<circle class="fdot" cx="${X2(.5)}" cy="${Y2(1)}" r="3.4"/>${[0,.5,1].map(v=>ft(X2(v),141,String(v).replace('.',','),'middle')).join('')}${ft(266,Y2(1)+3,'1','end')}${ft(266,Y2(.5)+3,'0,5','end')}${fl(276,38,'H₂')}${ft(456,124,'p','end')}`)})();

/* 18. lap: az entrópia felbonthatósága (döntési fa) */
const felbont=svg('Egy háromkibontású választás szétbontása két bináris döntésre: az entrópia összeadódik',`${doboz(14,452,8,134)}<circle class="fdotg" cx="52" cy="75" r="5"/><path class="fa2" d="M58 72L152 40"/><path class="fa1" d="M58 78L152 108"/><circle class="fdot" cx="158" cy="38" r="4.5"/><circle class="fdotg" cx="158" cy="110" r="4.5"/><path class="fa2" d="M164 107L254 82"/><path class="fa2" d="M164 113L254 128"/><circle class="fdot" cx="260" cy="80" r="4.5"/><circle class="fdot" cx="260" cy="129" r="4.5"/>${fl(98,46,'1/2','middle')}${fl(98,108,'1/2','middle')}${fl(170,42,'A (1/2)')}${fl(210,86,'1/2','middle')}${fl(210,132,'1/2','middle')}${fl(272,84,'B (1/4)')}${fl(272,133,'C (1/4)')}${fl(454,40,'H = H₂(1/2) + 0,5·H₂(1/2)','end')}${fl(454,58,'= 1 + 0,5 = 1,5 bit','end')}`);

/* 19. lap: Gibbs-egyenlőtlenség ln u <= u - 1 */
const gibbs=(()=>{const X=u=>54+u*120,Y=v=>94-v*36;
 const lnu=sor(.18,3.2,90,u=>[u,Math.log(u)]),lin=sor(.18,2.9,20,u=>[u,u-1]);
 return svg('A természetes logaritmus görbéje mindenütt az u − 1 érintőegyenes alatt fut, csak u = 1-nél ér össze vele',`${doboz(14,452,8,134)}${teng(44,456,94,136,16,54)}${vonal(ut(lin,q=>X(q[0]),q=>Y(q[1])),A,2,SZ)}${vonal(ut(lnu,q=>X(q[0]),q=>Y(q[1])),V,2.4)}<circle class="fdot" cx="${X(1)}" cy="${Y(0)}" r="3.6"/>${fl(X(2.2),Y(1.45),'u − 1')}${fl(X(2.5),Y(Math.log(2.5))+16,'ln u')}${[1,2,3].map(v=>ft(X(v),106,v,'middle')).join('')}${ft(454,88,'u','end')}${fl(184,126,'egyenlőség csak u = 1-nél')}`)})();

/* 21. lap: 64 + 8 SECDED ECC memóriaszó */
const ecc=svg('A 64 bites szervermemória-szó 8 többletbittel egészül ki: 7 Hamming-paritásbit és 1 összparitásbit (SECDED)',`${doboz(14,452,8,134)}<rect x="28" y="42" width="320" height="44" rx="3" style="fill:#a87420;fill-opacity:.2;stroke:#856022;stroke-width:1.5"/><rect x="352" y="42" width="66" height="44" rx="3" style="fill:#8c1d1d;fill-opacity:.18;stroke:#8c1d1d;stroke-width:1.5"/><rect x="422" y="42" width="30" height="44" rx="3" style="fill:#3a2c1c;fill-opacity:.16;stroke:#3a2c1c;stroke-width:1.5"/>${fl(188,68,'64 adatbit','middle')}${fl(385,68,'7 bit','middle')}${fl(437,68,'1','middle')}${ft(188,104,'hasznos adat (88,9%)','middle')}${ft(385,104,'Hamming','middle')}${ft(437,104,'össz','middle')}${ft(240,128,'1 hiba: szindróma ≠ 0, összparitás sérül → javítható · 2 hiba: ép → észlelhető','middle')}`);

KV.lapok('mackay',String.raw`
<section class="pg chap" data-name="1. fejezet · Információ, zaj és valószínűség">
  <p class="kicker">1. fejezet, információ, zaj és valószínűség</p>
  <h2>Zajos vonalon hibátlanul</h2>
  <p class="dropcap">Minden jel út közben sérül. A merevlemez mágneses tartományai átbillennek, a rádióhullámot hőzaj keveri meg, a sejtosztódáskor a DNS-ben másolási hibák jelennek meg. A kérdés egyszerű: küldhető-e mégis hibátlan üzenet egy zajos csatornán?</p>
  <figure class="fig">${nyito}<figcaption>Ha minden tizedik bit elromlik, egy négyszáz bites üzenetben átlagosan negyven hiba keletkezik.</figcaption></figure>
  <p>A kézenfekvő válasz az, hogy javítsuk a hardvert: erősebb adó, jobb szigetelés, hidegebb erősítő. Ez drága, és egy ponton túl a fizika határt szab neki. Claude Shannon 1948-ban más utat mutatott: a hibát magával a kódolással, matematikával is el lehet tüntetni.</p>
  <p>Ebben a fejezetben felépítjük a teljes kötet közös nyelvét. Megnézzük az ismétléses és a Hamming-kódot, levezetjük a Bayes-tételt és a görbe pénzérme tanulságát, majd definiáljuk a Shannon-entrópiát és bizonyítjuk a Gibbs-egyenlőtlenséget.</p>
  <span class="folio">3</span>
</section>

<section class="pg chap" data-name="1.1 · Zajos csatorna és binomiális eloszlás">
  <p class="kicker">1.1, a bináris szimmetrikus csatorna</p>
  <h2>Hány bit romlik el?</h2>
  <p class="dropcap">A legegyszerűbb zajmodell a <i>bináris szimmetrikus csatorna</i> (BSC). Bemenete $0$ vagy $1;$ minden bit a többitől függetlenül $f$ valószínűséggel átfordul, és $1-f$ valószínűséggel érintetlenül érkezik meg.</p>
  <figure class="fig">${binom}<figcaption>Balra a csatorna átmeneti valószínűségei. Jobbra $N=10$ bit és $f=0{,}1$ esetén az elromlott bitek $r$ számának eloszlása.</figcaption></figure>
  <p>Ha $N$ bitet küldünk át, annak valószínűsége, hogy pontosan $r$ bit fordul át, a binomiális eloszlás:</p>
  <div class="formula">$$P(r\mid f,N)=\binom{N}{r}f^r(1-f)^{N-r}$$</div>
  <p>A hibák várható száma $\mathbb E[r]=Nf,$ szórása $\sigma=\sqrt{Nf(1-f)}.$ Például $N=10$ és $f=0{,}1$ esetén átlagosan $1{,}0$ bit sérül ($\sigma=0{,}95$). Annak az esélye, hogy minden bit hibátlanul átér, $0{,}9^{10}=34{,}9\%;$ pontosan egy hiba $38{,}7\%,$ kettő vagy több hiba pedig $26{,}4\%$ eséllyel fordul elő.</p>
  <p>Nagy $N$-nél a binomiális együtthatót a Stirling-közelítéssel ($n!\approx n^n e^{-n}$, lásd az I. kötet 2. fejezetét) lehet kezelni: $\ln\binom{N}{r}\approx N H_2(r/N)\ln 2.$</p>
  <span class="folio">4</span>
</section>

<section class="pg chap" data-name="1.1 · Ismétléses kódok">
  <p class="kicker">1.1, ismétléses kódok</p>
  <h2>Ha mindent háromszor mondasz</h2>
  <p class="dropcap">A legegyszerűbb védekezés az ismétlés. Az $R_3$ kód minden $0$-t $000$-ként, minden $1$-et $111$-ként küld el. A vevő többségi szavazással dönt: ha egy bit elromlik, a másik kettő kijavítja.</p>
  <figure class="fig">${ismetel}<figcaption>Az $R_3$ és $R_5$ kód hibaaránya a csatornazaj függvényében. Kicsi $f$-nél látványosan javít, $f=0{,}5$-nél már nem segít.</figcaption></figure>
  <p>Hiba akkor marad, ha három bitből kettő vagy mindhárom átfordul. A binomiális képlettel:</p>
  <div class="formula">$$p_B(R_3)=3f^2(1-f)+f^3=3f^2-2f^3$$</div>
  <table class="mtab">
    <tr><th>Kód</th><th>Sebesség, $R$</th><th>$p_B$ ($f=0{,}1$)</th><th>$p_B$ ($f=0{,}01$)</th></tr>
    <tr><td>Kódolatlan</td><td class="n">1,00</td><td class="n">10,0%</td><td class="n">1,00%</td></tr>
    <tr><td>$R_3$ (3×)</td><td class="n">0,33</td><td class="n">2,80%</td><td class="n">0,030%</td></tr>
    <tr><td>$R_5$ (5×)</td><td class="n">0,20</td><td class="n">0,86%</td><td class="n">0,0010%</td></tr>
  </table>
  <p>Az $R_3$ kód $f=0{,}1$-nél közel negyedére csökkenti a bithibát, de magas árat fizet: a csatorna adatsebessége harmadára esik ($R=1/3$). Ha még kisebb hibát akarunk, egyre többet kell ismételni, miközben a hasznos sebesség a nullához tart.</p>
  <span class="folio">5</span>
</section>

<section class="pg chap" data-name="1.1 · Kidolgozott feladatok">
  <p class="kicker">1.1, kidolgozott feladatok</p>
  <h2>Hány ismétlés kell egy merevlemezhez?</h2>
  <ol class="steps">
    <li><b>Egy $f=0{,}1$-es zajos csatornán $p_B\le 10^{-15}$ bithibát szeretnénk (egy gigabájtos fájlhoz). Hány páratlan ismétlés ($R_N$) szükséges?</b>
      <br><i>1. lépés (Stirling-felső becslés):</i> A többségi hiba $N$ bitnél a $k\ge (N+1)/2$ hibák összege. A legfőbb tag $k\approx N/2$-nél $\binom{N}{N/2}f^{N/2}(1-f)^{N/2}\approx \bigl(2\sqrt{f(1-f)}\bigr)^N.$
      <br><i>2. lépés (behelyettesítés):</i> Itt $2\sqrt{0{,}1\cdot 0{,}9}=0{,}6.$ A $0{,}6^N\le 10^{-15}$ feltételből $N\ge \frac{-15\ln 10}{\ln 0{,}6}\approx 67{,}6.$
      <br><i>3. lépés (pontos binomiális összeg):</i> A pontos $\sum_{k=(N+1)/2}^N \binom{N}{k}0{,}1^k 0{,}9^{N-k}$ összeg $N=61$-nél még $1{,}10\cdot 10^{-15},$ végül $N=63$-nál esik a határ alá ($3{,}90\cdot 10^{-16}$). A hasznos kódsebesség mindössze $R=1/63\approx 1{,}6\%.$</li>
    <li><b>Számold ki az $R_5$ kód pontos hibáját $f=0{,}1$-re, és hasonlítsd össze $R_3$-mal.</b>
      <br><i>1. lépés (hibaesetek):</i> Öt bitből $3,$ $4$ vagy $5$ hiba rontja el a többséget: $p_B(R_5)=\binom53 f^3(1-f)^2+\binom54 f^4(1-f)+f^5.$
      <br><i>2. lépés (számítás):</i> $10\cdot 0{,}001\cdot 0{,}81+5\cdot 0{,}0001\cdot 0{,}9+0{,}00001=0{,}0081+0{,}00045+0{,}00001=0{,}00856,$ azaz $0{,}86\%$ (szemben $R_3$ $2{,}80\%$-ával).</li>
  </ol>
  <span class="folio">6</span>
</section>

<section class="pg chap" data-name="1.2 · A Hamming (7,4)-es kód geometriája">
  <p class="kicker">1.2, a Hamming (7,4)-es kód</p>
  <h2>Három kör, amely elárulja a hibás bitet</h2>
  <p class="dropcap">Az ismétlés azért pazarló, mert minden bitet külön-külön véd. Richard Hamming 1950-ben egyetlen ötlettel átírta a játékszabályokat: több adatbitet <i>közös</i> paritásbitekkel védünk.</p>
  <figure class="fig">${venn}<figcaption>Mindhárom körben páros kell legyen az egyesek száma. Ha egyetlen bit átfordul, a megsérült körök metszete pontosan kijelöli.</figcaption></figure>
  <p>Vegyünk négy adatbitet ($s_1,s_2,s_3,s_4$), és írjuk be őket három metsző kör négy belső tartományába. A három külső tartományba három paritásbit ($p_1,p_2,p_3$) kerül úgy, hogy minden körben a négy bit összege páros legyen (modulo 2 összeadással, XOR-ral):</p>
  <div class="formula">$$p_1=s_1\oplus s_2\oplus s_3,\quad p_2=s_1\oplus s_2\oplus s_4,\quad p_3=s_1\oplus s_3\oplus s_4$$</div>
  <p>Így $4$ adatbit helyett $7$ bitet küldünk el ($\mathbf t=(s_1,s_2,s_3,s_4,p_1,p_2,p_3)$), a kódsebesség $R=4/7\approx 0{,}571.$ Ha a csatornán <i>bármelyik egyetlen bit</i> (adat vagy paritás) átfordul, a három kör ellenőrzése egyedi mintázatot ad: a $7$ nem üres részhalmaz pontosan a $7$ bithez tartozik.</p>
  <p>Ha egyik kör sem sérül, $0$ hiba történt (vagy legalább $3$). Ha kettőnél nem kevesebb bit romlik el, a dekóder félrejavít.</p>
  <span class="folio">7</span>
</section>

<section class="pg chap" data-name="1.2 · Paritásmátrix és szindróma-dekódolás">
  <p class="kicker">1.2, mátrixos leírás és blokkhiba</p>
  <h2>A paritásmátrix és a szindróma</h2>
  <p class="dropcap">A Venn-körök pontosan leírhatók kettes számrendszerbeli (modulo 2) mátrixszorzással. A négy adatbitből a $\mathbf t=\mathbf s G\pmod 2$ művelet állítja elő a hétbites kódszót, ahol $G=[I_4\mid P]:$</p>
  <div class="formula">$$\begin{aligned}G&=\begin{pmatrix}1&0&0&0&1&1&1\\0&1&0&0&1&1&0\\0&0&1&0&1&0&1\\0&0&0&1&0&1&1\end{pmatrix},\\ H&=\begin{pmatrix}1&1&1&0&1&0&0\\1&1&0&1&0&1&0\\1&0&1&1&0&0&1\end{pmatrix}\end{aligned}$$</div>
  <p>Minden érvényes kódszóra $H\mathbf t^T=\mathbf 0\pmod 2,$ mert $H G^T\equiv 0.$ Ha a csatorna hozzáad egy $\mathbf n$ hibavektort ($\mathbf r=\mathbf t\oplus\mathbf n$), a vevő kiszámolja a hárombites <i>szindrómát</i>:</p>
  <div class="formula">$$\mathbf z=H\mathbf r^T=H(\mathbf t\oplus\mathbf n)^T=H\mathbf n^T\pmod 2$$</div>
  <p>A szindróma csak a hibától függ, az üzenettől nem. Ha csak a $j$-edik bit hibás, akkor $\mathbf z$ pontosan a $H$ mátrix $j$-edik oszlopa. Mivel $H$ hét oszlopa mind különböző és nem nulla, a hiba helye azonnal leolvasható.</p>
  <p><b>Blokkhiba.</b> A Hamming (7,4) akkor rontja el a $4$ bites blokkot, ha a $7$ bitből legalább kettő elromlik:</p>
  <div class="formula">$$p_B=1-(1-f)^7-7f(1-f)^6\approx 21f^2$$</div>
  <p>Ha $f=0{,}1,$ a blokkhiba $15{,}0\%$ (kódolatlan $4$ bitnél $34{,}4\%$); $f=0{,}01$-nél már csak $0{,}20\%$ ($3{,}94\%$ helyett).</p>
  <span class="folio">8</span>
</section>

<section class="pg chap" data-name="1.2 · Kidolgozott feladatok">
  <p class="kicker">1.2, kidolgozott feladatok</p>
  <h2>Kódolás, szindróma és kódok összevetése</h2>
  <ol class="steps">
    <li><b>Kódold az $\mathbf s=(1,0,1,1)$ szót Hamming (7,4)-gyel, fordítsd át a 3. bitet, és keresd meg a hibát a szindrómából.</b>
      <br><i>1. lépés (paritásbitek):</i> A 7. lap képleteivel $p_1=1\oplus 0\oplus 1=0,$ $p_2=1\oplus 0\oplus 1=0,$ $p_3=1\oplus 1\oplus 1=1.$ Az elküldött kódszó tehát $\mathbf t=(1,0,1,1,0,0,1).$
      <br><i>2. lépés (sérült szó és szindróma):</i> A 3. bit átfordulása után $\mathbf r=(1,0,0,1,0,0,1).$ Szorozzunk $H$-val modulo 2: $z_1=1\oplus 0\oplus 0\oplus 0=1,$ $z_2=1\oplus 0\oplus 1\oplus 0=0,$ $z_3=1\oplus 0\oplus 1\oplus 1=1.$
      <br><i>3. lépés (javítás):</i> A $\mathbf z=(1,0,1)^T$ vektor pontosan $H$ harmadik oszlopa. A vevő visszafordítja a 3. bitet, és hiba nélkül visszakapja az $(1,0,1,1)$ üzenetet.</li>
    <li><b>Hasonlítsd össze $f=0{,}01$-nél a $4$ bites blokk hibáját kódolatlanul, $R_3$-mal és Hamming (7,4)-gyel.</b>
      <br><i>1. lépés (kódolatlan):</i> $1-0{,}99^4=0{,}0394$ ($3{,}94\%$, $R=1$).
      <br><i>2. lépés ($R_3$ négy bitre):</i> Egy bit hibája $0{,}000298,$ négy bité $1-(1-0{,}000298)^4=0{,}00119$ ($0{,}12\%$, $R=0{,}33$).
      <br><i>3. lépés (Hamming (7,4)):</i> $1-0{,}99^7-7\cdot 0{,}01\cdot 0{,}99^6=0{,}00203$ ($0{,}20\%$, $R=0{,}57$). A Hamming közel kétszer gyorsabb az $R_3$-nál, miközben hússzorosára javítja a megbízhatóságot.</li>
  </ol>
  <span class="folio">9</span>
</section>

<section class="pg chap" data-name="1.3 · Mit ígér Shannon?">
  <p class="kicker">1.3, a legjobb kódok határa</p>
  <h2>Nem kell feláldozni a sebességet</h2>
  <p class="dropcap">Az ismétléses kódok alapján könnyű lenne azt hinni, hogy a nulla hiba ára a nulla adatsebesség. Shannon 1948-ban megmutatta, hogy ez tévedés: létezik egy éles, pozitív határsebesség, a csatorna $C$ <i>kapacitása</i>.</p>
  <figure class="fig">${shannonHat}<figcaption>Minden $R\lt C(f)$ pont elérhető tetszőlegesen kicsi hibával, ha elég hosszú blokkokat kódolunk. Fölötte semmilyen kód nem segít.</figcaption></figure>
  <p>A bináris szimmetrikus csatorna kapacitása a fejezet második felében bevezetendő bináris entrópiával írható fel:</p>
  <div class="formula">$$C(f)=1-H_2(f)=1+f\log_2 f+(1-f)\log_2(1-f)$$</div>
  <p>Ha $f=0{,}1,$ akkor $C=0{,}531\;\text{bit/használat}.$ Ez azt jelenti, hogy ezen a zajos vonalon elvben több mint fél bitnyi <i>teljesen hibátlan</i> adat vihető át csatornahasználatonként (szemben $R_{63}$ $1{,}6\%$-os sebességével). Ha $f=0{,}05,$ a határ $0{,}714;$ ha $f=0{,}01,$ már $0{,}919.$ A Hamming (7,4) $f=0{,}1$-nél a kapacitás fölött van ($0{,}571\gt 0{,}531$), ezért ott nem is érhet el tetszőlegesen kis hibát.</p>
  <p class="takeaway"><b>A nagy ígéret</b>Nem a zaj szabja meg, hogy elkerülhetetlenek-e a hibák, hanem azt, hogy mekkora legnagyobb sebességgel küldhetünk hibátlan üzenetet.</p>
  <span class="folio">10</span>
</section>

<section class="pg chap" data-name="2.1–2.2 · Sokaságok és a két alapszabály">
  <p class="kicker">2.1–2.2, valószínűség és sokaságok</p>
  <h2>Minden következtetés két szabálya</h2>
  <p class="dropcap">A dekódolás valójában következtetés: látjuk a zajos $\mathbf r$ üzenetet, és ebből próbáljuk kitalálni a rejtett $\mathbf s$ forrást. Ehhez pontos valószínűségi nyelvre van szükség.</p>
  <p>Egy $X$ <i>sokaság</i> (ensemble) három dologból áll: egy $x$ kimenetből, a lehetséges értékek $\mathcal A_X=\{a_1,\dots,a_I\}$ ábécéjéből és a hozzájuk tartozó $P_X=\{p_1,\dots,p_I\}$ valószínűségekből ($p_i\ge 0,$ $\sum p_i=1$).</p>
  <figure class="fig">${sokasag}<figcaption>Két változó együttes eloszlásából az összegszabály adja a peremeloszlásokat (sor- és oszlopösszegek).</figcaption></figure>
  <p>Két (vagy több) változó kapcsolatát mindössze két alapvető azonosság irányítja:</p>
  <div class="formula">$$\begin{aligned}P(x)&=\sum_{y\in\mathcal A_Y} P(x,y)&\;&\text{(összegszabály)}\\ P(x,y)&=P(x\mid y)\,P(y)=P(y\mid x)\,P(x)&&\text{(szorzatszabály)}\end{aligned}$$</div>
  <p>Két változó akkor <i>független</i>, ha $P(x,y)=P(x)P(y),$ vagyis az egyik ismerete semmit nem változtat a másik valószínűségén. Minden bonyolultabb valószínűségi eljárás, a Hamming-dekódertől a neurális hálózatokig, e két szabály ismételt alkalmazása.</p>
  <span class="folio">11</span>
</section>

<section class="pg chap" data-name="2.3 · Előre- és inverz valószínűség: Bayes-tétel">
  <p class="kicker">2.3, Bayes-tétel</p>
  <h2>A következtetés iránya fordított</h2>
  <p class="dropcap">Az <i>előre valószínűség</i> ismert okból számol megfigyelést: ha ismerjük $f$-et, megadjuk a hibák esélyét. A valóságban azonban fordítva áll a kérdés: az adatot látjuk, és a rejtett okra vagyunk kíváncsiak. Ezt adja meg a szorzatszabály átrendezésével a <i>Bayes-tétel</i>:</p>
  <div class="formula">$$P(h\mid d)=\frac{P(d\mid h)\,P(h)}{P(d)},\qquad P(d)=\sum_{h'} P(d\mid h')\,P(h')$$</div>
  <p>Itt $P(h)$ a <i>prior</i> (előzetes tudás), $P(d\mid h)$ a <i>likelihood</i> (mennyire illik az adat a feltevéshez), $P(h\mid d)$ pedig a <i>poszterior</i> (frissített valószínűség).</p>
  <figure class="fig">${bayes}<figcaption>Tízezer vizsgált emberből mindössze tíz beteg. A 99%-os pontosságú teszt mégis száz egészségesnél ad téves pozitív jelet.</figcaption></figure>
  <p><b>Számokkal (orvosi szűrés).</b> Egy ritka betegség előfordulása $P(B)=0{,}001.$ A teszt érzékenysége $P(+\mid B)=0{,}99,$ hamis pozitív rátája $P(+\mid \bar B)=0{,}01.$ Egy pozitív eredmény után a betegség valószínűsége:</p>
  <div class="formula">$$P(B\mid +)=\frac{0{,}99\cdot 0{,}001}{0{,}99\cdot 0{,}001+0{,}01\cdot 0{,}999}=\frac{0{,}00099}{0{,}01098}\approx 9{,}0\%$$</div>
  <p>A prior elhanyagolása (alaparány-tévedés) több mint tízszeres tévedéshez vezetne.</p>
  <span class="folio">12</span>
</section>

<section class="pg chap" data-name="2.3 · Kidolgozott feladatok">
  <p class="kicker">2.3, kidolgozott feladatok</p>
  <h2>Inverz valószínűség és egymást követő mérések</h2>
  <ol class="steps">
    <li><b>Két egyforma dobozból véletlenszerűen választunk egyet. Az $A$ dobozban 3 piros és 1 kék golyó, a $B$-ben 1 piros és 3 kék van. Pirosat húztunk. Mi a valószínűsége, hogy az $A$ dobozból húztunk?</b>
      <br><i>1. lépés (prior és likelihood):</i> $P(A)=P(B)=1/2.$ A piros húzás esélye $P(\text{piros}\mid A)=3/4,$ illetve $P(\text{piros}\mid B)=1/4.$
      <br><i>2. lépés (nevező, összegszabály):</i> $P(\text{piros})=\frac12\cdot\frac34+\frac12\cdot\frac14=\frac12.$
      <br><i>3. lépés (Bayes-tétel):</i> $P(A\mid\text{piros})=\frac{(3/4)\cdot(1/2)}{1/2}=\frac34=75\%.$</li>
    <li><b>A 12. lap betegénél elvégeznek egy második, az elsőtől független, ugyancsak $99\%$-os tesztet, és ez is pozitív lesz. Mennyi most a betegség valószínűsége?</b>
      <br><i>1. lépés (az előző poszterior az új prior):</i> $P_1(B)=0{,}09016,$ tehát $P_1(\bar B)=0{,}90984.$
      <br><i>2. lépés (új Bayes-frissítés):</i>
      <br>$P(B\mid ++)=\frac{0{,}99\cdot 0{,}09016}{0{,}99\cdot 0{,}09016+0{,}01\cdot 0{,}90984}=\frac{0{,}08926}{0{,}09836}\approx 90{,}8\%.$
      <br><i>3. lépés (tanulság):</i> Az első teszt $0{,}1\%$-ról $9{,}0\%$-ra, a második már $90{,}8\%$-ra emeli az esélyt; a Bayes-tétel sorozatos adatokra lépésenként pontosan ugyanazt adja, mint egyszerre.</li>
  </ol>
  <span class="folio">13</span>
</section>

<section class="pg chap" data-name="3.2 · A görbe pénzérme és Laplace szabálya">
  <p class="kicker">3.2, paraméterbecslés Bayes-szel</p>
  <h2>A görbe pénzérme</h2>
  <p class="dropcap">Képzelj el egy elhajlított pénzérmét, amelynek ismeretlen $p\in[0,1]$ a fej-valószínűsége. Feldobjuk $N$-szer, és $F_a$ fejet, valamint $F_b=N-F_a$ írást kapunk. Mit mondhatunk $p$-ről és a következő dobásról?</p>
  <p>Ha előzetesen minden $p$ értéket egyformán lehetségesnek tartunk ($P(p)=1$ a $[0,1]$ szakaszon), a megfigyelt sorozat likelihoodja $p^{F_a}(1-p)^{F_b}.$ A nevező az Euler-féle Béta-integrál ($\int_0^1 p^{F_a}(1-p)^{F_b}\,dp=\frac{F_a!\,F_b!}{(N+1)!}$), így a pontos poszterior sűrűség:</p>
  <div class="formula">$$P(p\mid F_a,F_b)=\frac{(N+1)!}{F_a!\,F_b!}\,p^{F_a}(1-p)^{F_b}$$</div>
  <figure class="fig">${erme}<figcaption>Ahogy gyűlnek a dobások, a poszterior eloszlás egyre keskenyebb csúcsba húzódik össze a mért arány körül.</figcaption></figure>
  <p><b>A következő dobás jóslata (Laplace utódlási szabálya).</b> Hogy a következő dobás fej legyen, integrálni kell $p$-t a poszterior szerint:</p>
  <div class="formula">$$P(\text{fej}\mid F_a,F_b)=\int_0^1 p\,P(p\mid F_a,F_b)\,dp=\frac{F_a+1}{N+2}$$</div>
  <p>A puszta gyakoriság ($F_a/N$) $3$ fej után $100\%$-ot jósolna, kizárva az írást. A Bayes-féle eredmény ($4/5=80\%$) automatikusan megőrzi a bizonytalanságot, és nagy $N$-nél magától $F_a/N$-hez tart.</p>
  <span class="folio">14</span>
</section>

<section class="pg chap" data-name="3.3–3.4 · Modellösszehasonlítás és bizonyíték">
  <p class="kicker">3.3–3.4, modellösszehasonlítás</p>
  <h2>Szabályos vagy görbe az érme?</h2>
  <p class="dropcap">Két egész modellt is összevethetünk a Bayes-tétellel: $H_0$ szerint az érme szabályos ($p=1/2$), $H_1$ szerint görbe (egyenletes $p\in[0,1]$ priorral). Egy $F_a$ fejet tartalmazó $N$-es sorozat evidenciája:</p>
  <div class="formula">$$P(D\mid H_0)=2^{-N},\qquad P(D\mid H_1)=\frac{F_a!\,F_b!}{(N+1)!}$$</div>
  <figure class="fig">${modell}<figcaption>Tíz dobásnál $F_a=3\dots 7$ között a $H_0$ szabályos modell győz, pedig $H_1$ rugalmasabb. Csak szélsőséges eredménynél nyer $H_1$.</figcaption></figure>
  <p>A két evidencia hányadosa a <i>Bayes-tényező</i>:</p>
  <div class="formula">$$\frac{P(D\mid H_1)}{P(D\mid H_0)}=\frac{2^N}{(N+1)\binom{N}{F_a}}$$</div>
  <p>Tíz dobásból öt fejnél $H_1$ a legjobb $p=0{,}5$ értékkel ugyanazt a likelihoodot éri el, mint $H_0,$ mégis veszít ($0{,}37$-szeres szorzóval). Miért? Mert $H_1$ szétteríti a valószínűségét minden $p$-re, így bünteti a fölösleges szabadsági fokot. Ez az <i>Occam-borotva</i> kvantitatív gyökere, amelyet az 5. fejezetben bontunk ki.</p>
  <span class="folio">15</span>
</section>

<section class="pg chap" data-name="3.2–3.3 · Kidolgozott feladatok">
  <p class="kicker">3.2–3.3, kidolgozott feladatok</p>
  <h2>Laplace-jóslat és Bayes-tényező számokkal</h2>
  <ol class="steps">
    <li><b>Egy ismeretlen érmét háromszor dobunk fel, és mindháromszor fej jön ki ($N=3,\;F_a=3$). Mennyi a poszterior valószínűsége, hogy a negyedik dobás is fej lesz?</b>
      <br><i>1. lépés (poszterior sűrűség):</i> A 14. lap képletével $P(p\mid 3,0)=\frac{4!}{3!\,0!}p^3=4p^3.$
      <br><i>2. lépés (integrálás):</i> $P(\text{4. fej})=\int_0^1 p\cdot 4p^3\,dp=4\left[\frac{p^5}{5}\right]_0^1=\frac45=0{,}80.$
      <br><i>3. lépés (ellenőrzés Laplace-szabállyal):</i> $\frac{F_a+1}{N+2}=\frac{3+1}{3+2}=\frac45=80\%.$ Még három sorozatban kapott fej után is $20\%$ esély marad az írásra.</li>
    <li><b>Tíz dobásból (a) $9$ fej, illetve (b) $5$ fej jött ki. Mekkora a $H_1$ (görbe) és a $H_0$ (szabályos) modell Bayes-tényezője?</b>
      <br><i>1. lépés ($F_a=9$):</i> Mivel $2^{10}=1024$ és $\binom{10}{9}=10,$ a 15. lap képletével $\text{BF}=\frac{1024}{11\cdot 10}=\frac{1024}{110}\approx 9{,}31.$ Az adat több mint kilencszeresére erősíti a görbe érme hipotézisét ($10$ fejnél már $93{,}1$-szeresre).
      <br><i>2. lépés ($F_a=5$):</i> Itt $\binom{10}{5}=252,$ tehát $\text{BF}=\frac{1024}{11\cdot 252}=\frac{1024}{2772}\approx 0{,}369.$ Ez közel $2{,}7$-szeres bizonyíték a <i>szabályos</i> $H_0$ modell mellett.</li>
  </ol>
  <span class="folio">16</span>
</section>

<section class="pg chap" data-name="2.4 · A meglepetés és a Shannon-entrópia">
  <p class="kicker">2.4, Shannon-információ és entrópia</p>
  <h2>Hány bit egy meglepetés?</h2>
  <p class="dropcap">Hogyan mérjük számmal, mennyi információt hordoz egy $p$ valószínűségű esemény? Két természetes kívánalmunk van: ami biztos ($p=1$), az nulla meglepetést ad, két független esemény ($p_1 p_2$) együttes információja pedig legyen a két információ összege.</p>
  <p>Az egyetlen folytonos függvény, amely a szorzást összeadásra váltja ($h(p_1 p_2)=h(p_1)+h(p_2)$), a logaritmus. Kettes alapú logaritmussal az egység a <i>bit</i>:</p>
  <div class="formula">$$h(x)=\log_2\frac1{p(x)},\qquad H(X)=\sum_{i} p_i\log_2\frac1{p_i}$$</div>
  <figure class="fig">${entropia}<figcaption>Balra: minél ritkább egy esemény, annál nagyobb a meglepetése. Jobbra: két kimenetnél $p=0{,}5$-nél legnagyobb a bizonytalanság.</figcaption></figure>
  <p>A $H(X)$ <i>Shannon-entrópia</i> az átlagos meglepetés (megállapodással $0\log_2 0=0$). Két kimenetre a bináris entrópia $H_2(p)=p\log_2\frac1p+(1-p)\log_2\frac1{1-p}.$ Ha $p=0{,}5,$ akkor $H_2(0{,}5)=1$ bit; ha $p=0{,}25,$ akkor $0{,}811$ bit; ha $p=0{,}1,$ már csak $0{,}469$ bit.</p>
  <p>Így már érthető a 10. lap $C=1-H_2(f)$ csatornakapacitása is: az $1$ bit nyers átvitelből pontosan a zaj $H_2(f)$ bizonytalansága vész el.</p>
  <span class="folio">17</span>
</section>

<section class="pg chap" data-name="2.4–2.5 · Az entrópia korlátai és felbonthatósága">
  <p class="kicker">2.4–2.5, az entrópia tulajdonságai</p>
  <h2>Korlátok, felbonthatóság és a hőtan</h2>
  <p class="dropcap">Az entrópia sosem negatív, mert $0\le p_i\le 1\implies \log_2(1/p_i)\ge 0.$ Mikor nulla, és mikor a legnagyobb? Nulla pontosan akkor, ha egyetlen kimenet biztos ($p_k=1$). A felső korlátot az egyenletes eloszlás éri el:</p>
  <div class="formula">$$0\le H(X)\le \log_2 |\mathcal A_X|$$</div>
  <p><b>Felbonthatóság.</b> Ha egy választást két lépcsőre bontunk, a teljes bizonytalanság az első döntés entrópiája plusz a második lépés súlyozott entrópiája:</p>
  <figure class="fig">${felbont}<figcaption>Először eldöntjük, hogy $A$ vagy $\{B,C\}$ következik ($1$ bit); csak az esetek felében kell tovább kérdezni ($0{,}5\cdot 1$ bit).</figcaption></figure>
  <div class="formula">$$H(p_1,p_2,p_3)=H_2(p_1)+(1-p_1)\,H_2\!\left(\frac{p_2}{1-p_1}\right)$$</div>
  <p>A tulajdonság azonnal kijön a logaritmus azonosságából, és azt mutatja meg, hogy a kérdések átlagos száma nem függ attól, milyen csoportosításban tesszük fel őket.</p>
  <p><b>Híd a hőtani entrópiához.</b> Az I. kötetben (<i>A rend ára</i>) a Boltzmann-entrópia $S=k\ln\Omega,$ amely egyenlő valószínűségű mikroállapotokra $p_i=1/\Omega$ mellett pontosan $S=-k\sum p_i\ln p_i.$ A bit és a joule/kelvin csak egy szorzóban és a logaritmus alapjában tér el.</p>
  <span class="folio">18</span>
</section>

<section class="pg chap" data-name="2.6–2.7 · Relatív entrópia, Jensen és Gibbs">
  <p class="kicker">2.6–2.7, relatív entrópia és bizonyítások</p>
  <h2>Mennyit veszítünk egy rossz modellel?</h2>
  <p class="dropcap">Mi történik, ha egy forrás valódi eloszlása $P,$ mi viszont tévesen a $Q$ eloszlásra építjük a kódunkat? A többletköltséget a <i>relatív entrópia</i> (Kullback–Leibler-divergencia) méri:</p>
  <div class="formula">$$D_{\mathrm{KL}}(P\parallel Q)=\sum_i P_i\log_2\frac{P_i}{Q_i}$$</div>
  <figure class="fig">${gibbs}<figcaption>A $\ln u\le u-1$ egyenlőtlenség geometriai jelentése: a logaritmus görbéje konkáv, így az $u=1$-beli érintője alatta marad.</figcaption></figure>
  <p><b>A Gibbs-egyenlőtlenség bizonyítása ($D_{\mathrm{KL}}(P\parallel Q)\ge 0$).</b> Áttérve természetes logaritmusra és felhasználva a $\ln u\le u-1$ ($u\gt 0$) egyenlőtlenséget az $u=Q_i/P_i$ hányadosra:</p>
  <div class="formula">$$\begin{aligned}-\ln 2\cdot D_{\mathrm{KL}}(P\parallel Q)&=\sum_i P_i\ln\frac{Q_i}{P_i}\\ &\le \sum_i P_i\left(\frac{Q_i}{P_i}-1\right)=\sum_i Q_i-\sum_i P_i=0\end{aligned}$$</div>
  <p>Mivel $\ln u=u-1$ csak $u=1$-nél teljesül, $D_{\mathrm{KL}}=0$ pontosan akkor, ha $P=Q.$ Innen következik a 18. lap $H(X)\le\log_2 |\mathcal A|$ korlátja is ($Q_i=1/|\mathcal A|$ választással). Általánosabban minden konvex $f$-re igaz a <i>Jensen-egyenlőtlenség</i>: $\mathbb E[f(X)]\ge f(\mathbb E[X]).$</p>
  <span class="folio">19</span>
</section>

<section class="pg chap" data-name="2.4–2.7 · Kidolgozott feladatok">
  <p class="kicker">2.4–2.7, kidolgozott feladatok</p>
  <h2>Entrópia felbontása és a KL-divergencia aszimmetriája</h2>
  <ol class="steps">
    <li><b>Számold ki a $P=(1/2,\;1/4,\;1/8,\;1/8)$ négyelemű forrás entrópiáját közvetlenül, majd a felbonthatósági szabállyal is.</b>
      <br><i>1. lépés (közvetlen képlet):</i> Az egyes kimenetek meglepetése $1,$ $2,$ $3$ és $3$ bit. A súlyozott átlag $H=\frac12\cdot 1+\frac14\cdot 2+\frac18\cdot 3+\frac18\cdot 3=0{,}5+0{,}5+0{,}375+0{,}375=1{,}75\;\text{bit}.$
      <br><i>2. lépés (lépcsős bontás):</i> Először $1/2$ vs. $1/2$ ($1$ bit); az alsó ágon $1/2$ vs. $1/2$ ($\frac12\cdot 1$ bit); a legalsó ágon megint $1/2$ vs. $1/2$ ($\frac14\cdot 1$ bit). Összesen $1+0{,}5+0{,}25=1{,}75\;\text{bit},$ pontosan ugyanannyi.</li>
    <li><b>Legyen $P=(0{,}5;\;0{,}5)$ és $Q=(0{,}25;\;0{,}75).$ Számold ki $D_{\mathrm{KL}}(P\parallel Q)$-t és $D_{\mathrm{KL}}(Q\parallel P)$-t is.</b>
      <br><i>1. lépés ($P\parallel Q$):</i> $0{,}5\log_2\frac{0{,}5}{0{,}25}+0{,}5\log_2\frac{0{,}5}{0{,}75}=0{,}5\cdot 1+0{,}5\cdot(-0{,}5850)=0{,}208\;\text{bit}.$
      <br><i>2. lépés ($Q\parallel P$):</i> $0{,}25\log_2\frac{0{,}25}{0{,}5}+0{,}75\log_2\frac{0{,}75}{0{,}5}=0{,}25\cdot(-1)+0{,}75\cdot 0{,}5850=0{,}189\;\text{bit}.$
      <br><i>3. lépés (tanulság):</i> Mindkettő pozitív, de nem egyenlők: a relatív entrópia nem szimmetrikus távolság.</li>
  </ol>
  <span class="folio">20</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · ECC szervermemória">
  <p class="kicker">mérnöki kitérő, ECC és SECDED</p>
  <h2>Hogyan marad hibátlan a szervermemória?</h2>
  <p class="dropcap">Adatközpontok memóriamoduljaiban kozmikus sugárzás és háttérsugárzás időről időre átbillent egy-egy bitet. A Hamming (7,4) $75\%$-os többletbit-igénye ($3/4$) túl nagy lenne, de nagyobb szóméretnél a paritásbitek aránya drámaian leesik.</p>
  <p><b>Hány paritásbit kell $k$ adatbithez?</b> Az $r$ paritásbit $2^r-1$ nem nulla szindrómát ad, amelynek le kell fednie az összes $k+r$ bithelyet:</p>
  <div class="formula">$$2^r-1\ge k+r$$</div>
  <figure class="fig">${ecc}<figcaption>Egy 64 bites memóriaszóhoz mindössze 7 Hamming- és 1 összparitásbit kell: 12,5% többletköltséggel egybites javítást és kétbites észlelést kapunk.</figcaption></figure>
  <p>Egy $k=64$ bites szónál $r=6$ még kevés ($63\lt 70$), de $r=7$ bőven elég ($127\ge 71$). Ha hozzáteszünk még egyetlen globális paritásbitet ($64+8=72$ bit, többletköltség $8/64=12{,}5\%$), megkapjuk a szerverekben használt <i>SECDED</i> kódot (egy hiba javítása, két hiba biztos észlelése).</p>
  <p><b>Számokkal (példaadat).</b> Ha egyetlen bit sérülésének esélye egy ciklusban $f=10^{-6},$ a védtelen $64$ bites szó hibája $6{,}4\cdot 10^{-5}.$ A $72$ bites SECDED-del két hiba kell a tévesztéshez, ennek esélye $\approx\binom{72}{2}f^2=2{,}56\cdot 10^{-9},$ vagyis huszonötezerszeres a biztonságnövekedés.</p>
  <span class="folio">21</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Egy csatorna, négy nézőpont">
  <p class="kicker">1. fejezet, összekötő feladat</p>
  <h2>Egyetlen zajos vonal négy kérdése</h2>
  <p class="dropcap">Adott egy $f=0{,}05$ bithibájú bináris szimmetrikus csatorna. Végezzük el rajta egyszerre a fejezet mind a négy vizsgálatát.</p>
  <ol class="steps">
    <li><b>Kódolatlan négybites blokk.</b> Annak esélye, hogy mind a négy bit ép marad, $0{,}95^4=0{,}8145,$ tehát a blokkhiba $p_B=1-0{,}8145=18{,}55\%.$</li>
    <li><b>Hamming (7,4) védelem.</b> A 8. lap képletével $p_B=1-0{,}95^7-7\cdot 0{,}05\cdot 0{,}95^6=1-0{,}6983-0{,}2573=4{,}44\%.$ A hiba negyedére csökken $R=4/7=0{,}571$ sebesség mellett.</li>
    <li><b>Bayes-következtetés egyetlen bitre.</b> A forrás ritkán küld egyest: $P(x=1)=0{,}20,$ és $y=1$ érkezett meg. Mennyi $P(x=1\mid y=1)?$ A nevező $P(y=1)=0{,}95\cdot 0{,}20+0{,}05\cdot 0{,}80=0{,}19+0{,}04=0{,}23.$ A Bayes-tétellel $P(x=1\mid y=1)=0{,}19/0{,}23=82{,}6\%$ (kisebb, mint $95\%,$ a ritka prior miatt).</li>
    <li><b>A Shannon-határ.</b> A 10. és 17. lap szerint $H_2(0{,}05)=0{,}2864\;\text{bit},$ ezért a csatornakapacitás $C=1-0{,}2864=0{,}714\;\text{bit/használat}.$ A Hamming (7,4) $0{,}571$-es sebessége itt már a kapacitás alatt marad, tehát hosszú blokkokkal elvben hibamentesen is túlszárnyalható.</li>
  </ol>
  <span class="folio">22</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 1. fejezet">
  <p class="kicker">1. fejezet, áttekintő</p>
  <h2>A fejezet alapfogalmai és képletei</h2>
  <p class="dropcap">Az első fejezet három pillért fektetett le: a hibajavító kódolást, a Bayes-következtetést és az információ mérését. A táblázat összefoglalja a kulcsösszefüggéseket.</p>
  <table class="mtab">
    <tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr>
    <tr><td>Binomiális</td><td>$\binom{N}{r}f^r(1-f)^{N-r}$</td><td>$r$ bithiba esélye $N$ biten</td></tr>
    <tr><td>Hamming</td><td>$\mathbf z=H\mathbf r^T\pmod 2$</td><td>$1$ hiba javítása, $R=4/7$</td></tr>
    <tr><td>Kapacitás</td><td>$C=1-H_2(f)$</td><td>hibamentes sebességhatár</td></tr>
    <tr><td>Bayes</td><td>$P(h\mid d)=\frac{P(d\mid h)P(h)}{P(d)}$</td><td>tudás frissítése adatból</td></tr>
    <tr><td>Laplace</td><td>$(F_a+1)/(N+2)$</td><td>következő fej jóslata</td></tr>
    <tr><td>Entrópia</td><td>$\sum p_i\log_2(1/p_i)$</td><td>átlagos meglepetés (bit)</td></tr>
    <tr><td>KL-div.</td><td>$\sum P_i\log_2(P_i/Q_i)\ge 0$</td><td>rossz modell többletköltsége</td></tr>
  </table>
  <p><b>Hová tartunk?</b> A következő fejezetben megmutatjuk, hogy a $H(X)$ entrópia nemcsak egy szép fogalom, hanem pontosan megadja az adattömörítés alsó határát is.</p>
  <span class="folio">23</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 1. fejezet">
  <p class="kicker">1. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Kódolás zaj ellen.</b> A közös paritásbitek (Hamming (7,4), SECDED) sokkal hatékonyabbak az ismétlésnél. Shannon szerint a $C=1-H_2(f)$ határ alatt elvben hibátlan átvitel lehetséges.</li>
    <li><b>Két szabály elég.</b> Minden valószínűségi következtetés az összeg- és a szorzatszabályból (és a belőlük adódó Bayes-tételből) következik. A prior elhanyagolása súlyos torzításhoz vezet.</li>
    <li><b>Automatikus Occam-borotva.</b> A Bayes-tényező már a görbe pénzérménél is bünteti a fölöslegesen rugalmas modellt, ha az adatot az egyszerűbb is jól magyarázza.</li>
    <li><b>Entrópia és Gibbs.</b> A meglepetés $\log_2(1/p),$ átlaga a $H(X)$ entrópia, és a $\ln u\le u-1$ egyenlőtlenségből azonnal következik, hogy $D_{\mathrm{KL}}(P\parallel Q)\ge 0.$</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A Hamming (7,4) dekóderében egyszerre két bit fordul át. Miért ront el a dekóder még egy harmadik bitet is a javítás során?</li>
      <li>Hány paritásbit kell egy $128$ bites memóriaszó egybites javításához ($2^r-1\ge k+r$)?</li>
      <li>Egy négyoldalú cinkelt dobókocka esélyei $(0{,}4;\;0{,}3;\;0{,}2;\;0{,}1).$ Kisebb vagy nagyobb az entrópiája $2$ bitnél, és miért?</li>
    </ol>
  </div>
  <span class="folio">24</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (1. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a csatornán átért biteket látod (Hamming-módban a három Venn-körben), jobbra felül a küldött és dekódolt szót, alul pedig a három kód elméleti blokkhiba-görbéjét az $f$ bithiba függvényében.</p>
  <ol class="steps">
    <li><b>Kattints egyetlen bitre</b> a Venn-körökben. A körök színe megmutatja, mely paritásfeltételek sérültek, az arany gyűrű pedig pontosan kijelöli és visszajavítja a hibás bitet.</li>
    <li><b>Kattints egy második bitre is.</b> Nézd meg, mi történik: a szindróma most egy <i>harmadik</i>, ép bitet jelöl ki, ezért a dekódolt 4 bites szó hibás lesz.</li>
    <li><b>Válts $R_3$ és kódolatlan módra</b> ugyanolyan $f=0{,}10$ mellett, és figyeld a kódsebesség és a blokkhiba cseréjét a görbéken.</li>
    <li><b>Told le a bithibát $f=0{,}02$-re,</b> majd nyomd meg az <i>1000 próba</i> gombot. A fehér kör (mért arány) ráül az arany pontra (elméleti görbe), és a kódolt görbék látványosan leszakadnak a kódolatlantól.</li>
    <li><b>Told fel $f=0{,}35$-re.</b> Nagy zajnál már a Hamming (7,4) is romlik: több mint egy hiba esik a hét bitre, és a dekóder sokszor ront a helyzeten.</li>
  </ol>
  <p class="takeaway"><b>A görbék tanulsága</b>A vörös Hamming-görbe majdnem kétszer gyorsabb az $R_3$-nál, és kis zajnál töredékére vágja a kódolatlan hibát.</p>
  <span class="folio">25</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A zajos vonal">
  <div class="demo-head"><h3>A zajos vonal</h3><span>kattints a bitekre, és mérd le a hibajavítást</span></div>
  <div class="demo" data-demo="mackay-a">
    <div class="dcv"><canvas aria-label="Balra a Hamming (7,4) Venn-körei vagy ismétléses bitek kattintható bitfordítással, jobbra a dekódolás és a blokkhiba görbéi"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kódolás és próba">
        <button class="chip on" type="button" data-mode="h74">Hamming (7,4)</button>
        <button class="chip" type="button" data-mode="r3">Ismétlés R₃</button>
        <button class="chip" type="button" data-mode="unc">Kódolatlan</button>
        <button class="chip" type="button" data-uj>Új üzenet</button>
        <button class="chip" type="button" data-sok>1000 próba</button>
      </div>
      <div class="rowc"><label for="mk-f">bithiba</label><input id="mk-f" type="range" data-k="f" min="0" max="0.35" step="0.01" value="0.10"><span class="val" data-v="f">0,10</span></div>
      <div class="rowc"><label for="mk-u">üzenet</label><input id="mk-u" type="range" data-k="u" min="0" max="15" step="1" value="11"><span class="val" data-v="u">1011</span></div>
      <div class="readout"><span>sebesség: <b data-r>—</b></span><span>szindróma: <b data-sz>—</b></span><span>elm.: <b data-pb>—</b></span><span>mért: <b data-m>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Kattints bármelyik vett bitre a kézi átfordításhoz. A fehér gyűrű az ezer véletlen blokk mért hibája, az arany pont az elméleti érték.</p>
  <span class="folio">26</span>
</section>
`,1);
}
