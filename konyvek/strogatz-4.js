'use strict';
/* V. kötet (Strogatz), 4. fejezet: Áramlások a körön (mély, tanító változat, 20 lap: 77–96. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix,nyil,FOK}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
/* kör: a szög jobbról, az óramutatóval ellentétesen nő; nyilak a megadott szögeknél, iránnyal */
const kor=(cx,cy,r,ny=[],m=5)=>`<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:#a87420;stroke-width:2"/>`+ny.map(([a,d])=>{const x=cx+r*Math.cos(a),y=cy-r*Math.sin(a),q=a+PI/2*d,u=[Math.cos(q),-Math.sin(q)],v=[-u[1],u[0]];return`<path d="M${(x-u[0]*m+v[0]*m*.8).toFixed(1)} ${(y-u[1]*m+v[1]*m*.8).toFixed(1)}L${(x+u[0]*m).toFixed(1)} ${(y+u[1]*m).toFixed(1)}L${(x-u[0]*m-v[0]*m*.8).toFixed(1)} ${(y-u[1]*m-v[1]*m*.8).toFixed(1)}Z" fill="#3a2c1c"/>`}).join('');
const pont=(cx,cy,r,a,t)=>fix((cx+r*Math.cos(a)).toFixed(1),(cy-r*Math.sin(a)).toFixed(1),t);

/* 77. lap: nyitó */
const hajlit=svg('Balra az egyenes, amelyről a pont elfut, jobbra a kör, amelyen visszatér',`${doboz(14,219)}${doboz(247,219)}${cim(26,'AZ EGYENESEN ELMEGY')}${cim(259,'A KÖRÖN VISSZATÉR')}<path class="fax faxa" d="M30 84H222"/>${[60,105,150,195].map(x=>nyil(x,84,1)).join('')}<circle class="fdot" cx="38" cy="84" r="4.4"/>${kor(356,84,44,[[.4,1],[1.7,1],[3,1],[4.3,1],[5.5,1]])}<circle class="fdot" cx="400" cy="84" r="4.4"/>${fl(356,88,'θ','middle')}`);

/* 78. lap: iránytű */
const tu=(()=>{const X=t=>30+(t+PI)*30.5,f=t=>-Math.sin(t);
 return svg('Az iránytű sebességgörbéje és ugyanaz körre rajzolva: észak stabil, dél instabil',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KITERÍTVE')}${cim(259,'KÖRÖN')}<path class="fax faxa" d="M24 84H228"/>${vonal(ut(sor(-PI,PI,80,t=>[t,f(t)]),q=>X(q[0]),q=>84-q[1]*36),A,2)}${nyil(X(-1.6),84,1)}${nyil(X(1.6),84,-1)}${fix(X(0),84,'be')}${fix(X(-PI),84,'ki')}${fix(X(PI),84,'ki')}${ft(X(0)+7,76,'észak')}${ft(X(-PI)+4,102,'dél')}${ft(X(PI)-2,74,'dél','end')}
 <g transform="rotate(-90 356 84)">${kor(356,84,42,[[.8,-1],[2.2,-1],[-.8,1],[-2.2,1]])}${pont(356,84,42,0,'be')}${pont(356,84,42,PI,'ki')}</g><path d="M340 108L366 66" style="stroke:#8c1d1d;stroke-width:3;stroke-linecap:round"/><circle cx="353" cy="87" r="3" fill="#3a2c1c"/>${ft(366,40,'észak')}${ft(366,134,'dél')}`)})();

/* 79. lap: lebegés */
const lebeg=(()=>{const X=t=>50+t*200,p=sor(0,2,1000,t=>[t,Math.cos(2*PI*22*t)+Math.cos(2*PI*20*t)]);
 return svg('Két egymáshoz közeli hang összege lüktet',`${doboz(14,452,8,134)}<path class="fax faxa" d="M44 76H458"/>${vonal(ut(p,q=>X(q[0]),q=>76-q[1]*26),A,1)}${vonal(ut(sor(0,2,120,t=>[t,Math.abs(2*Math.cos(2*PI*t))]),q=>X(q[0]),q=>76-q[1]*26),V,1.8)}${[.5,1,1.5,2].map(t=>ft(X(t),139,t===2?'2 mp':String(t).replace('.',','),'middle')).join('')}`)})();

/* 81. lap: egyenetlen forgás */
const egyen=(()=>{const X=t=>28+t*31,g=(a,sz,w)=>vonal(ut(sor(0,2*PI,90,t=>[t,1-a*Math.sin(t)]),q=>X(q[0]),q=>114-q[1]*36),sz,w),c=(cx,a,t)=>{const N=a<1?28:0;let s=kor(cx,84,28,a<1?[[PI*1.5,1]]:[[PI*1.5,1],[PI*.1,1]],4.5);if(N){const T=2*PI/Math.sqrt(1-a*a),q=megold(s=>[1-a*Math.sin(s[0])],[-PI/2],T/1400,1400,50);s+=q.slice(0,-1).map(v=>`<circle cx="${(cx+28*Math.cos(v[0])).toFixed(1)}" cy="${(84-28*Math.sin(v[0])).toFixed(1)}" r="2.1" fill="#8c1d1d"/>`).join('')}else{const u=Math.asin(1/a);s+=pont(cx,84,28,u,'be')+pont(cx,84,28,PI-u,'ki')}return s+fl(cx,134,t,'middle')};
 return svg('Balra a sebesség a szög függvényében három a értékre, jobbra a pont helyei egyenlő időközönként',`${doboz(14,219)}${doboz(247,219)}${cim(26,'SEBESSÉG')}${cim(259,'EGYENLŐ IDŐKÖZÖK')}${teng(22,228,114,138,32,28)}${g(.5,A,1.8)}${g(.95,V,2.2)}${g(1.3,K,1.5)}${fl(172,136,'θ')}${ft(X(PI/2),139,'90°','middle')}${ft(34,46,'a/ω: 0,5; 0,95; 1,3')}${c(286,.5,'0,5')}${c(357,.95,'0,95')}${c(428,1.3,'1,3')}`)})();

/* 82. lap: szűk keresztmetszet */
const szuk=(()=>{const a=.99,T=2*PI/Math.sqrt(1-a*a),p=megold(s=>[1-a*Math.sin(s[0])],[PI/2-2.6],T*2.55/4000,4000,8),X=i=>52+396*i/(p.length-1),Y=v=>134-(v+1.1)*6.6;
 return svg('A szög lépcsőzve nő: hosszú várakozás, gyors fordulat, újabb várakozás',`${doboz(14,452,8,134)}${teng(46,458,134,139,16,52)}${vonal('M'+p.map((s,i)=>`${X(i).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),V,2.2)}${[0,1,2].map(k=>vonal(`M52 ${Y(PI/2+2*PI*k)}H452`,K,.9,'stroke-dasharray:2 4')).join('')}${ft(46,Y(PI/2)+3,'90°','end')}${ft(46,Y(PI/2+2*PI)+3,'450°','end')}${ft(46,Y(PI/2+4*PI)+3,'810°','end')}${fl(118,Y(PI/2)-8,'várakozás','middle')}${fl(292,Y(PI/2+2*PI)-8,'várakozás','middle')}${ft(222,96,'gyors kör')}${ft(458,128,'idő','end')}${fl(58,24,'θ')}`)})();

/* 84. lap: motoros inga */
const motor=(()=>{const X=g=>272+g*60,Y=v=>132-v*32,f=sor(1,3,80,g=>[g,Math.sqrt(g*g-1)]),a=38*FOK,cx=118,cy=72,L=44,px=cx+L*Math.sin(a),py=cy+L*Math.cos(a);
 return svg('Balra motorral forgatott inga, jobbra az átlagos fordulatszám a nyomaték függvényében: a kritikus értékig nulla',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A SZERKEZET')}${cim(259,'ÁTLAGOS FORDULAT')}<path d="M${cx} ${cy}V136" style="stroke:#3a2c1c;stroke-width:1;stroke-dasharray:3 4"/><path d="M${cx} ${cy}L${px} ${py}" style="stroke:#856022;stroke-width:4;stroke-linecap:round"/><circle class="fimg" cx="${px}" cy="${py}" r="9"/><circle cx="${cx}" cy="${cy}" r="5" fill="#3a2c1c"/><path class="fa1" d="M${cx-20} ${cy+10}A22 22 0 1 1 ${cx+22} ${cy+3}"/>${fl(cx+30,cy-14,'M')}${fl(px+13,py+4,'mg')}${fl(cx+4,cy+34,'θ')}
 ${teng(266,460,132,138,32,272)}${vonal(`M272 132H${X(1)}`,V,2.4)}${vonal(ut(f,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(`M272 132L${X(3)} ${Y(3)}`,K,1.2,SZ)}${ft(X(1),143,'1','middle')}${ft(X(2),143,'2','middle')}${ft(460,126,'γ','end')}${ft(342,62,'súly nélkül')}`)})();

/* 85. lap: Josephson RCSJ-kapcsolás és I-V karakterisztika */
const josephson=(()=>{const X=i=>272+i*66,Y=v=>130-v*34,iv=sor(1,2.65,90,i=>[i,Math.sqrt(i*i-1)]);
 const wire='fill:none;stroke:#3a2c1c;stroke-width:1.6';
 return svg('Balra a Josephson-átmenet párhuzamos RCSJ-helyettesítő áramköre, jobbra az átlagos feszültség a rákapcsolt áram függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'RCSJ-KAPCSOLÁS')}${cim(259,'I–V KARAKTERISZTIKA')}<path d="M26 48H188M26 120H188M68 48V120M128 48V67M128 101V120M188 48V77M188 91V120" style="${wire}"/><path d="M60 76L76 92M76 76L60 92" style="stroke:#8c1d1d;stroke-width:2.3"/><rect x="120" y="67" width="16" height="34" style="fill:#fbf7ec;stroke:#856022;stroke-width:1.8"/><path d="M174 77H202M174 91H202" style="stroke:#3a2c1c;stroke-width:2.2"/><path class="fa1" d="M24 48H52"/>${fl(36,41,'I','middle')}${ft(68,133,'Iₖ sin φ','middle')}${ft(140,87,'R')}${ft(206,87,'C')}${ft(202,60,'+V')}${ft(202,115,'−')}
 ${teng(264,458,130,136,30,272)}${vonal(`M272 130H${X(1)}`,V,2.4)}${vonal(ut(iv,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(`M272 130L${X(2.65)} ${Y(2.65)}`,K,1.2,SZ)}${ft(X(1),141,'Iₖ','middle')}${ft(X(2),141,'2 Iₖ','middle')}${ft(456,124,'I','end')}${fl(278,40,'⟨V⟩')}${ft(360,54,'ohmos')}${ft(318,126,'⟨V⟩ = 0','middle')}`)})();

/* 87. lap: bogár és lámpa */
const bogar=(()=>{const p=(x0,m,c,ny)=>{const X=f=>x0+12+(f+PI)*18.4,Y=v=>86-v*20,u=Math.abs(m)<1?Math.asin(m):null;return`${doboz(x0,142)}${cim(x0+8,c)}<path class="fax faxa" d="M${x0+8} 86H${x0+136}"/>${vonal(ut(sor(-PI,PI,70,f=>[f,m-Math.sin(f)]),q=>X(q[0]),q=>Y(q[1])),A,2)}${ny.map(([a,d])=>nyil(X(a),86,d)).join('')}${u===null?'':fix(X(u).toFixed(1),86,'be')+fix(X(PI-u).toFixed(1),86,'ki')}`};
 return svg('A fáziskülönbség sebessége: azonos ütemnél együtt villannak, kis eltérésnél állandó késés, nagynál sodródás',p(14,0,'EGYÜTT',[[-1.5,1],[1.5,-1]])+p(169,.588,'KÉSÉSSEL',[[-1.5,1],[1.6,-1]])+p(324,1.25,'SODRÓDIK',[[-1.5,1],[0,1],[2.3,1]]))})();

/* 88. lap: futók */
const futok=(()=>{const w1=2*PI/80,w2=2*PI/90,X=t=>50+t*.198,Y=v=>132-v*7.4,g=(k,sz,w)=>vonal(ut(megold(s=>[w1-w2-2*k*Math.sin(s[0])],[0],1,2000,8).map((s,i)=>[i*8,s[0]]).filter(q=>Y(q[1])>14),q=>X(q[0]),q=>Y(q[1])),sz,w);
 return svg('A két futó közti szög az időben: csatolás nélkül egyenletesen nő, gyenge csatolásnál lépcsőzve, erősnél állandó marad',`${doboz(14,452,8,134)}${teng(44,458,132,138,16,50)}${g(0,K,1.5)}${g(.0038,A,2)}${g(.006,V,2.4)}${vonal(`M50 ${Y(2*PI)}H448`,K,.9,'stroke-dasharray:2 4')}${ft(44,Y(2*PI)+3,'1 kör','end')}${fl(216,40,'nem figyelnek')}${fl(446,52,'kicsit figyelnek','end')}${fl(446,117,'eléggé figyelnek','end')}${ft(X(720),141,'12','middle')}${ft(X(1440),141,'24','middle')}${ft(458,128,'perc','end')}`)})();

/* 90. lap: híd */
const hid=(()=>{const X=n=>270+n*.62,Y=v=>112-v*70,rez=(z,sz,y0,m)=>vonal(ut(sor(0,1,260,t=>[t,Math.exp(z*t)*Math.sin(2*PI*9*t)]),q=>30+q[0]*188,q=>y0-m*q[1]),sz,1.5);
 return svg('Balra a híd rezgése kevés és sok gyalogossal, jobbra a maradék csillapítás a létszám függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A HÍD KITÉRÉSE')}${cim(259,'MARADÉK CSILLAPÍTÁS')}<path class="fax" d="M26 58H222M26 110H222" style="opacity:.4"/>${rez(-3,A,58,18)}${rez(2.7,V,110,1.6)}${ft(222,40,'100 gyalogos','end')}${ft(30,94,'200 gyalogos')}
 ${teng(264,460,112,138,32,270)}${vonal(`M270 ${Y(1)}L${X(160)} 112`,A,2.3)}${vonal(`M${X(160)} 112L${X(215)} ${Y(1-215/160)}`,V,2.3)}${fix(X(160).toFixed(1),112,'fel')}${ft(X(160),102,'160','middle')}${ft(460,126,'létszám','end')}${ft(300,56,'lecseng')}${ft(X(172),138,'megnő','end')}`)})();

/* 91. lap: sokaság; Lorentz-eloszlású ütemek kvantilisei, N = 60 */
const sokan=(()=>{const N=60,w=[...Array(N)].map((_,i)=>Math.tan(PI*((i+.5)/N-.5))*.5),fut=k=>{let t=w.map((_,i)=>(i*2.399)%(2*PI));for(let s=0;s<900;s++){let c=0,d=0;for(const v of t){c+=Math.cos(v);d+=Math.sin(v)}c/=N;d/=N;t=t.map((v,i)=>v+.05*(w[i]+k*(d*Math.cos(v)-c*Math.sin(v))))}let c=0,d=0;for(const v of t){c+=Math.cos(v);d+=Math.sin(v)}return{t,c:c/N,d:d/N}};
 const kr=(cx,k,s)=>{const q=fut(k),e=Math.atan2(q.d,q.c),r=Math.hypot(q.c,q.d);return`<circle cx="${cx}" cy="78" r="27" style="fill:none;stroke:#a87420;stroke-width:1.2"/>${q.t.map(v=>`<circle cx="${(cx+27*Math.cos(v-e+PI/2)).toFixed(1)}" cy="${(78-27*Math.sin(v-e+PI/2)).toFixed(1)}" r="2.2" fill="#8c1d1d" fill-opacity=".75"/>`).join('')}<path class="fak" d="M${cx} 78V${(78-27*r).toFixed(1)}" style="stroke-dasharray:none"/>${fl(cx,128,s,'middle')}`};
 const X=k=>272+k*44,Y=r=>132-r*88;
 return svg('Balra három pillanatkép a körön, jobbra a rend mértéke a csatolás függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'HATVAN BOGÁR FÁZISA')}${cim(259,'REND')}${kr(50,.5,'0,5×')}${kr(123,1.3,'1,3×')}${kr(196,3,'3×')}
 ${teng(266,460,132,138,32,272)}${vonal(`M272 132H${X(1)}`,V,2.4)}${vonal(ut(sor(1,4.1,100,k=>[k,Math.sqrt(1-1/k)]),q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(`M${X(1)} 132H${X(4.1)}`,K,1.4,SZ)}${ft(X(1),141,'küszöb','middle')}${fl(278,42,'r')}${ft(460,126,'csatolás','end')}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="4. fejezet · Áramlások a körön">
  <p class="kicker">4. fejezet, áramlások a körön</p>
  <h2>A kör visszavezet</h2>
  <p class="dropcap">Az egyenesen nem lehetett rezegni, mert a pont sosem fordul vissza. Hajlítsd össze az egyenest gyűrűvé, és nem is kell visszafordulnia. Előre haladva is hazaér.</p>
  <figure class="fig">${hajlit}<figcaption>A pont mindkét rajzon végig előre halad. Csak az állapottér alakja más.</figcaption></figure>
  <p>Az állapot most egy szög, a szokásos jele $\theta.$ Szög írja le az óramutatót, a szívverés fázisát, a szupravezető átmenet hullámfüggvényét és egy futó helyét a körpályán.</p>
  <div class="formula">$$\dot\theta=f(\theta)$$</div>
  <p>A körön egyetlen változóval megjelenik a periódus és a ritmus. Ebben a fejezetben megvizsgáljuk az egyenletes és egyenetlen forgást, levezetjük a periódusidő pontos integrálját és a szűk keresztmetszetet, összekötjük a motoros ingát a Josephson-átmenettel, majd a bogarak, futók és a Kuramoto-modell összehangolódását is végigszámoljuk.</p>
  <span class="folio">77</span>
</section>

<section class="pg chap" data-name="4.1 · Mi fér el egy körön?">
  <p class="kicker">4.1, vektormező a körön</p>
  <h2>Mi fér el egy körön?</h2>
  <p class="dropcap">Tegyél egy iránytűt sűrű olajba, és mérd a tű szögét északtól. Minél inkább keresztben áll, annál erősebben forgatja vissza a mágneses tér. Erős csillapításnál, alkalmas időegységgel:</p>
  <div class="formula">$$\dot\theta=-\sin\theta$$</div>
  <figure class="fig">${tu}<figcaption>Észak stabil, dél instabil. A kiterített rajz két szélén ugyanaz a pont áll.</figcaption></figure>
  <p>A kiterített rajzon a $-\pi$ és a $+\pi$ ugyanaz az irány, a körön ez magától teljesül. Nem minden egyenlet fér azonban körre: a $\dot\theta=\theta$ képlet a $0$ és a $2\pi$ szögre más-más sebességet adna. Ahhoz, hogy a vektormező egyértelmű legyen, periodikusnak kell lennie:</p>
  <div class="formula">$$f(\theta+2\pi)=f(\theta)$$</div>
  <p><b>Két sors és a párosság szabálya.</b> Ha $f$ sehol sem nulla, a pont megállás nélkül körbejár. Ha $f$ egyszerre keresztezi a tengelyt, folytonossága és periodicitása miatt ahányszor felülről alulra vált, annyiszor vissza is kell térnie. A nem elfajult fixpontok száma ezért a körön mindig páros, és a stabilak váltakoznak az instabilakkal.</p>
  <span class="folio">78</span>
</section>

<section class="pg chap" data-name="4.2 · Egyenletes körbejárás és lebegés">
  <p class="kicker">4.2, egyenletes oszcillátor</p>
  <h2>Mikor találkoznak a mutatók?</h2>
  <p class="dropcap">A legegyszerűbb ritmus az állandó szögsebességű forgás, $\dot\theta=\omega,$ amelynek periódusa $T=2\pi/\omega.$ Két független oszcillátor együtt már érdekesebb: hogyan változik a köztük lévő $\varphi=\theta_1-\theta_2$ szög?</p>
  <p>A két egyenletet kivonva $\dot\varphi=\omega_1-\omega_2.$ A mutatók akkor fedik egymást újra, amikor a fáziskülönbség egy teljes $2\pi$ kört megtett, tehát $T_{\text{tal}}=2\pi/|\omega_1-\omega_2|.$ Periódusidőkkel:</p>
  <div class="formula">$$\frac1{T_{\text{tal}}}=\left|\frac1{T_1}-\frac1{T_2}\right|$$</div>
  <p>Az óramutatókra $T_1=60$ és $T_2=720$ perc, így $1/T_{\text{tal}}=11/720,$ vagyis $65{,}45$ percenként találkoznak. Ugyanez az elv jelenik meg akusztikában is: két közeli frekvencia ($\cos\omega_1 t+\cos\omega_2 t=2\cos\frac{\omega_1-\omega_2}{2}t\cos\frac{\omega_1+\omega_2}{2}t$) amplitúdója $|\omega_1-\omega_2|/(2\pi)$ ütemben lüktet.</p>
  <figure class="fig">${lebeg}<figcaption>Két rezgés összege, 22 és 20 rezgés másodpercenként. A vörös burkoló másodpercenként kétszer ér csúcsra.</figcaption></figure>
  <p class="takeaway"><b>A fogás</b>Két külön ritmus helyett egyetlen változót, a <i>fáziskülönbséget</i> figyeljük. A fejezet hátralévő része erre épül.</p>
  <span class="folio">79</span>
</section>

<section class="pg chap" data-name="4.1–4.2 · Kidolgozott feladatok">
  <p class="kicker">4.1–4.2, kidolgozott feladatok</p>
  <h2>Fixpontok a körön és találkozó mutatók</h2>
  <ol class="steps">
    <li><b>Vizsgáld meg a $\dot\theta=\sin 2\theta$ rendszert a körön. Hány fixpontja van, és melyik stabil?</b>
      <br><i>1. lépés (periodicitás és zérushelyek):</i> Mivel $\sin(2(\theta+2\pi))=\sin 2\theta,$ az egyenlet jól definiált a körön. A $\sin 2\theta=0$ egyenlet gyökei a $[0,2\pi)$ szakaszon $\theta^*=0,\;\pi/2,\;\pi$ és $3\pi/2$ (négy fixpont, páros szám).
      <br><i>2. lépés (stabilitás deriválttal):</i> $f'(\theta)=2\cos 2\theta.$ Behelyettesítve: $f'(0)=+2$ (instabil), $f'(\pi/2)=-2$ (stabil), $f'(\pi)=+2$ (instabil), $f'(3\pi/2)=-2$ (stabil).
      <br><i>3. lépés (értelmezés):</i> A stabil és instabil pontok váltakoznak a körön; minden nem fixpontból induló pálya a $90^\circ$-os vagy a $270^\circ$-os irányba tart.</li>
    <li><b>Hányszor fedi egymást a kis- és a nagymutató egy nap alatt, és milyen gyakran előzi meg a másodpercmutató a percmutatót?</b>
      <br><i>1. lépés (óra- és percmutató):</i> A 79. lap képletével $T_{\text{tal}}=720/11\approx 65{,}45$ perc. Egy 24 órás ($1440$ perces) nap alatt $1440/(720/11)=22$ találkozás történik (nem 24, mert közben a kismutató is két teljes kört megtesz).
      <br><i>2. lépés (perc- és másodpercmutató):</i> Itt $T_1=60\;\text{s}$ és $T_2=3600\;\text{s}.$ Ezzel $1/T_{\text{tal}}=1/60-1/3600=59/3600,$ amiből $T_{\text{tal}}=3600/59\approx 61{,}02\;\text{s}.$</li>
  </ol>
  <span class="folio">80</span>
</section>

<section class="pg chap" data-name="4.3 · Egyenetlen oszcillátor és periódusidő">
  <p class="kicker">4.3, egyenetlen oszcillátor</p>
  <h2>Aki nem egyenletesen forog</h2>
  <p class="dropcap">Köss egy kerék szélére nehezéket, és hajtsd állandó $\omega\gt0$ ütemmel. Az egyik félkörön a súly segít, a másikon fékez:</p>
  <div class="formula">$$\dot\theta=\omega-a\sin\theta$$</div>
  <figure class="fig">${egyen}<figcaption>Jobbra egyenlő időközönként készült pillanatfelvételek. Ahol sűrűn állnak a pontok, ott a leglassabb a forgás.</figcaption></figure>
  <p>A leglassabb pont $\theta=\pi/2$-nél van ($\dot\theta=\omega-a$). Ha $a\lt\omega,$ a pont folyamatosan forog; $a=\omega$-nál a görbe érinti a tengelyt, és nyereg–csomó bifurkációval két fixpont születik, amelyek megállítják a kereket.</p>
  <p><b>A periódusidő levezetése ($a\lt\omega$).</b> A $dt=d\theta/(\omega-a\sin\theta)$ integrált $u=\tan(\theta/2)$ helyettesítéssel ($\sin\theta=\frac{2u}{1+u^2},\;d\theta=\frac{2\,du}{1+u^2}$) racionális függvényre hozzuk, majd teljes négyzetté egészítjük ki:</p>
  <div class="formula">$$T=\int_{-\infty}^{\infty}\frac{2\,du}{\omega u^2-2au+\omega}=\frac{2\pi}{\sqrt{\omega^2-a^2}}$$</div>
  <table class="mtab">
    <tr><th>$a/\omega$</th><th>0,5</th><th>0,9</th><th>0,99</th><th>0,999</th></tr>
    <tr><td>$T/T_0$</td><td class="n">1,15</td><td class="n">2,29</td><td class="n">7,09</td><td class="n">22,4</td></tr>
  </table>
  <span class="folio">81</span>
</section>

<section class="pg chap" data-name="4.3 · A szűk keresztmetszet">
  <p class="kicker">4.3, szűk keresztmetszet</p>
  <h2>A szellem a szűkületben</h2>
  <p class="dropcap">Amikor $a$ megközelíti $\omega$-t, a periódusidő elszáll. Hol veszíti el az időt a rendszer? Szinte teljes egészében a $\theta=\pi/2$ szűkületben: ott elidőzik, majd gyorsan végigfut a kör többi részén.</p>
  <figure class="fig">${szuk}<figcaption>a/ω = 0,99. A 90° körüli ±30°-os szakaszon, vagyis a kör egyhatodán telik el az idő 83,5 százaléka.</figcaption></figure>
  <p><b>Közelítés a szűkületnél.</b> Írjuk $\theta=\pi/2+\phi$ alakban, ahol $\phi$ kicsi. Ekkor $\sin\theta=\cos\phi\approx 1-\tfrac12\phi^2,$ így:</p>
  <div class="formula">$$\dot\phi\approx(\omega-a)+\frac a2\phi^2$$</div>
  <p>Ez pontosan az 55. lap palacknyak-egyenlete $r=\omega-a$ és $c=a/2$ állandókkal. A szűkület átjutási ideje $\phi\in(-\infty,\infty)$-re:</p>
  <div class="formula">$$T_{\text{szűk}}=\int_{-\infty}^{\infty}\frac{d\phi}{r+c\phi^2}=\frac{\pi}{\sqrt{rc}}\approx\frac{\pi\sqrt2}{\sqrt{\omega(\omega-a)}}$$</div>
  <p>A pontos $T=2\pi/\sqrt{(\omega+a)(\omega-a)}$ képlet $a\to\omega$ határesetben ugyanezt adja ($a/\omega=0{,}99$-nél $7{,}07$ vs. $7{,}09$). Az 55. lap halastavánál ($r=5,\;c=0{,}0005$) ugyanez a képlet $62{,}8$ évet ad a teljes útra, és $44{,}3$-at a $700$–$300$ szakaszra.</p>
  <span class="folio">82</span>
</section>

<section class="pg chap" data-name="4.3 · Kidolgozott feladatok">
  <p class="kicker">4.3, kidolgozott feladatok</p>
  <h2>A határ megtalálása mérésből és egy koszinuszos kör</h2>
  <ol class="steps">
    <li><b>Egy szűkület átjutási ideje $10$ óra, amikor a paraméter $0{,}04$-re van a határtól. Mikor lesz $40$ óra, és hogyan találjuk meg az ismeretlen $p_c$ határt két mérésből?</b>
      <br><i>1. lépés (skálatörvény):</i> Mivel $T\propto 1/\sqrt{p-p_c},$ a négyszeres várakozási időhöz $4^2=16$-od akkora távolság tartozik: $0{,}04/16=0{,}0025.$
      <br><i>2. lépés (ismeretlen határ):</i> Tegyük fel, hogy $p_1=1{,}08$-nál $T_1=10$ óra, $p_2=1{,}02$-nél pedig $T_2=20$ óra. A négyzetek aránya $\frac{p_1-p_c}{p_2-p_c}=\left(\frac{T_2}{T_1}\right)^2=4.$
      <br><i>3. lépés (megoldás):</i> $1{,}08-p_c=4(1{,}02-p_c)\implies 3p_c=3{,}00\implies p_c=1{,}00.$ A határ így még a túloldal elérése előtt kiszámítható.</li>
    <li><b>Határozd meg a $\dot\theta=\mu+\cos\theta$ ($\mu\gt0$) egyenlet bifurkációját és periódusát $\mu=1{,}25$ esetén.</b>
      <br><i>1. lépés (bifurkáció):</i> A minimum $\theta=\pi$-nél van, ott $\dot\theta=\mu-1.$ Ha $\mu\lt1,$ két fixpont áll a körön; $\mu_c=1$-nél nyereg–csomó bifurkációval eltűnnek, és forgás indul.
      <br><i>2. lépés (eltolás és periódus):</i> A $\theta=\psi-\pi/2$ eltolással $\cos\theta=\sin\psi,$ így a 81. lap képlete közvetlenül alkalmazható ($a=1$): $T=\frac{2\pi}{\sqrt{\mu^2-1}}.$ Ha $\mu=1{,}25,$ akkor $\sqrt{1{,}5625-1}=0{,}75,$ tehát $T=\frac{2\pi}{0{,}75}=\frac{8\pi}{3}\approx 8{,}38.$</li>
  </ol>
  <span class="folio">83</span>
</section>

<section class="pg chap" data-name="4.4 · A motoros inga">
  <p class="kicker">4.4, túlicsillapított inga</p>
  <h2>Állandó nyomatékkal hajtott inga</h2>
  <p class="dropcap">Szerelj egy $m$ tömegű, $L$ karú ingát olyan motor tengelyére, amely állandó $M$ nyomatékkal forgatja, miközben a közeg $b\dot\theta$ nyomatékkal fékezi:</p>
  <div class="formula">$$mL^2\ddot\theta+b\dot\theta+mgL\sin\theta=M$$</div>
  <figure class="fig">${motor}<figcaption>Ha γ kisebb 1-nél, az inga ferdén megáll. Fölötte forog, eleinte akadozva, majd egyre egyenletesebben.</figcaption></figure>
  <p><b>Dimenziótlanítás.</b> A 63. lap módszerével osszuk el az egyenletet a $mgL$ legnagyobb súlynyomatékkal, és válasszuk a $T_0=b/(mgL)$ időskálát. Ha a tehetetlenség elhanyagolható ($b^2\gg m^2gL^3$), az elsőrendű egyenlet marad:</p>
  <div class="formula">$$\theta'=\gamma-\sin\theta,\qquad \gamma=\frac{M}{mgL}$$</div>
  <p>Ha $\gamma\lt1,$ az inga megáll a $\theta^*=\arcsin\gamma$ stabil szögben. Ha $\gamma\gt1,$ körbeforog, periódusa a 81. lap szerint $T=2\pi/\sqrt{\gamma^2-1}.$ Az átlagos dimenziótlan szögsebesség tehát:</p>
  <div class="formula">$$\langle\theta'\rangle=\frac{2\pi}{T}=\sqrt{\gamma^2-1}$$</div>
  <p>Tíz százalék többletnyomatéknál ($\gamma=1{,}1$) ez még csak $0{,}458,$ szemben a súly nélküli $1{,}1$-gyel.</p>
  <span class="folio">84</span>
</section>

<section class="pg chap" data-name="4.6 · Szupravezető Josephson-átmenet">
  <p class="kicker">4.6, Josephson-átmenet</p>
  <h2>Ugyanaz az egyenlet elektronpárokkal</h2>
  <p class="dropcap">Két szupravezető közé vékony szigetelő réteget téve az elektronpárok alagúteffektussal átjutnak rajta. A két oldal kvantummechanikai fáziskülönbsége $\phi;$ Josephson két alapegyenlete $I_s=I_c\sin\phi$ és $V=\frac{\hbar}{2e}\,\dot\phi.$</p>
  <p>Valódi átmenetben a szuperárammal párhuzamosan ohmos $R$ ellenállás és $C$ kapacitás is folyik (RCSJ-modell). A teljes áram $I=I_c\sin\phi+V/R+C\dot V,$ amelybe $V$-t beírva pontosan a motoros inga egyenletét kapjuk:</p>
  <div class="formula">$$\frac{\hbar C}{2e}\ddot\phi+\frac{\hbar}{2eR}\dot\phi+I_c\sin\phi=I$$</div>
  <figure class="fig">${josephson}<figcaption>Balra a párhuzamos RCSJ-helyettesítés. Jobbra az átlagos feszültség erős csillapításnál ($C\to0$): a kritikus áramig nulla.</figcaption></figure>
  <p>A megfeleltetés pontos: az $I$ áram a motor $M$ nyomatéka, $I_c$ a legnagyobb súlynyomaték, $V$ pedig a szögsebesség. Erős csillapításnál ($C$ elhanyagolható) a 84. lap eredményéből azonnal adódik az időátlagolt $I\text{–}V$ görbe:</p>
  <div class="formula">$$\langle V\rangle=I_c R\sqrt{(I/I_c)^2-1}\qquad (I\gt I_c)$$</div>
  <span class="folio">85</span>
</section>

<section class="pg chap" data-name="4.4 és 4.6 · Kidolgozott feladatok">
  <p class="kicker">4.4 és 4.6, kidolgozott feladatok</p>
  <h2>Nyomaték, feszültség és gigahertzes frekvencia</h2>
  <ol class="steps">
    <li><b>Egy $L=0{,}5\;\text{m}$ hosszú karon $m=2\;\text{kg}$ tömeget kell lassan körbeforgatni. Mekkora a kritikus nyomaték, és mennyi a fordulatszám $10$ százalék, illetve kétszeres tartalékkal?</b>
      <br><i>1. lépés (kritikus nyomaték):</i> $M_{\text{kr}}=mgL=2\cdot 9{,}81\cdot 0{,}5=9{,}81\;\text{Nm}.$ Ennél kisebb nyomatékkal a kar ferdén megáll.
      <br><i>2. lépés ($10\%$ tartalék):</i> $M=10{,}8\;\text{Nm},$ azaz $\gamma=1{,}1.$ Az átlagos szögsebesség a súly nélküli $\gamma$-hoz képest $\frac{\sqrt{\gamma^2-1}}{\gamma}=\frac{0{,}458}{1{,}1}=0{,}417,$ tehát csak a $42$ százaléka.
      <br><i>3. lépés (kétszeres nyomaték):</i> $\gamma=2$ esetén az arány $\frac{\sqrt{4-1}}{2}=\frac{\sqrt3}{2}\approx 0{,}866,$ vagyis már $87$ százalék.</li>
    <li><b>Egy erősen csillapított Josephson-átmenet adatai $I_c=1{,}0\;\text{mA}$ és $R=1{,}0\;\Omega.$ Mekkora az átlagos feszültség és a rezgés frekvenciája $I=1{,}25\;\text{mA}$ áramnál?</b>
      <br><i>1. lépés (átlagos feszültség):</i> A 85. lap képletével $I/I_c=1{,}25,$ így $\sqrt{1{,}25^2-1}=\sqrt{0{,}5625}=0{,}75.$ Ezzel $\langle V\rangle=1{,}0\;\text{mV}\cdot 0{,}75=0{,}75\;\text{mV}.$
      <br><i>2. lépés (frekvencia):</i> A Josephson-állandó $K_J=2e/h\approx 483{,}6\;\text{GHz/mV}$ (az SI alapállandókból). Mivel $f=\langle\dot\phi\rangle/(2\pi)=K_J\langle V\rangle,$ a frekvencia $f=483{,}6\cdot 0{,}75\approx 362{,}7\;\text{GHz}.$</li>
  </ol>
  <span class="folio">86</span>
</section>

<section class="pg chap" data-name="4.5 · A bogár és a lámpa">
  <p class="kicker">4.5, szentjánosbogarak</p>
  <h2>A bogár és a villogó lámpa</h2>
  <p class="dropcap">Délkelet-Ázsia egyes folyópartjain több ezer szentjánosbogár villan fel egyszerre karmester nélkül. Kezdjük egyetlen bogárral, amelynek egy periodikus lámpa villog.</p>
  <p>A bogár saját fázisa $\theta$ ($\dot\theta=\omega$), a lámpáé $\Theta$ ($\dot\Theta=\Omega$). Ha a lámpa előrébb jár, a bogár gyorsít, ha hátrébb, lassít: $\dot\theta=\omega+A\sin(\Theta-\theta).$ A $\varphi=\Theta-\theta$ fáziskülönbség egyenlete:</p>
  <div class="formula">$$\dot\varphi=\Omega-\omega-A\sin\varphi$$</div>
  <figure class="fig">${bogar}<figcaption>Ugyanaz az egyenlet, mint a motoros ingáé. A stabil fixpont itt fázisrögzítést, vagyis közös ütemet jelent.</figcaption></figure>
  <p><b>Befogási sáv és fáziskésés.</b> Stabil fixpont akkor létezik, ha $|\Omega-\omega|\lt A,$ ekkor a bogár <i>befogja</i> a lámpa ritmusát. Azonos ütemben villannak, de a bogár állandó szöggel lemarad (vagy siet):</p>
  <div class="formula">$$\sin\varphi^*=\frac{\Omega-\omega}{A},\qquad -\frac{\pi}{2}\lt\varphi^*\lt\frac{\pi}{2}$$</div>
  <p>A sáv szélén ($\varphi^*=\pm 90^\circ$) nyereg–csomó bifurkációval megszűnik a befogás. Afölött a fázis sodródik, és a bogár $T_{\text{sodr}}=\frac{2\pi}{\sqrt{(\Omega-\omega)^2-A^2}}$ időnként egy teljes villanással lemarad.</p>
  <span class="folio">87</span>
</section>

<section class="pg chap" data-name="4.5 · Két kölcsönösen csatolt futó">
  <p class="kicker">4.5, kölcsönös igazodás</p>
  <h2>Két futó, akik együtt akarnak haladni</h2>
  <p class="dropcap">A lámpa nem figyel a bogárra. Két futó viszont kölcsönösen alkalmazkodik egymáshoz: az egyik $80,$ a másik $90$ másodperc alatt fut egy kört. Magukban $12$ percenként lekörözné a gyorsabb a lassabbat.</p>
  <p>Ha együtt maradnának, a gyorsabb lassít, a lassabb gyorsít a kettejük közti $\varphi=\theta_1-\theta_2$ szög szerint:</p>
  <div class="formula">$$\begin{aligned}\dot\theta_1&=\omega_1-K_1\sin(\theta_1-\theta_2),\\ \dot\theta_2&=\omega_2+K_2\sin(\theta_1-\theta_2)\end{aligned}$$</div>
  <p>A két egyenletet kivonva a csatolások összeadódnak:</p>
  <div class="formula">$$\dot\varphi=(\omega_1-\omega_2)-(K_1+K_2)\sin\varphi$$</div>
  <figure class="fig">${futok}<figcaption>A gyorsabb előnye az időben. Gyenge figyelésnél lépcsőzve elszakadnak, elégségesnél állandó távolságra beállnak.</figcaption></figure>
  <p><b>A közös tempó levezetése.</b> Befogáskor $\sin\varphi^*=(\omega_1-\omega_2)/(K_1+K_2).$ Ezt az első egyenletbe visszaírva megkapjuk a közös szögsebességet:</p>
  <div class="formula">$$\omega^*=\frac{K_2\omega_1+K_1\omega_2}{K_1+K_2}$$</div>
  <p>Egyforma engedékenységnél ($K_1=K_2$) a számtani közép adódik ($84{,}7\;\text{s}$-os kör). Ha $K_1=0,$ visszakapjuk a lámpa és a bogár esetét.</p>
  <span class="folio">88</span>
</section>

<section class="pg chap" data-name="4.5 · Kidolgozott feladatok">
  <p class="kicker">4.5, kidolgozott feladatok</p>
  <h2>Befogási sáv, fáziskésés és közös köridő</h2>
  <ol class="steps">
    <li><b>Egy szentjánosbogár $0{,}9\;\text{s}$-onként villan, és legfeljebb $10$ százalékot tud igazítani a szögsebességén ($A=0{,}1\,\omega$). Melyik lámpákat fogja be, mennyit késik $0{,}85\;\text{s}$-os lámpánál, és hogyan sodródik $0{,}80\;\text{s}$-osnál?</b>
      <br><i>1. lépés (befogási sáv):</i> A határok $\Omega=\omega\pm 0{,}1\,\omega,$ tehát $T_{\min}=0{,}9/1{,}1=0{,}818\;\text{s}$ és $T_{\max}=0{,}9/0{,}9=1{,}000\;\text{s}.$
      <br><i>2. lépés ($T_L=0{,}85\;\text{s}$):</i> $\Omega/\omega=0{,}9/0{,}85,$ így $\sin\varphi^*=\frac{0{,}9/0{,}85-1}{0{,}1}=0{,}5882.$ Ebből $\varphi^*=36{,}0^\circ,$ ami $0{,}085\;\text{s}$ állandó késés.
      <br><i>3. lépés ($T_L=0{,}80\;\text{s}$):</i> Itt $\Omega-\omega=0{,}125\,\omega\gt A.$ Mivel $\sqrt{0{,}125^2-0{,}1^2}=0{,}075,$ a sodródási periódus $T_{\text{sodr}}=0{,}9/0{,}075=12{,}0\;\text{s}$ pontosan.</li>
    <li><b>A 88. lap két futójánál ($80\;\text{s}$ és $90\;\text{s}$) a gyorsabb kevésbé enged: $K_1=0{,}003\;\text{s}^{-1},$ a lassabb jobban igyekszik: $K_2=0{,}009\;\text{s}^{-1}.$ Együtt tudnak-e futni, és mennyi lesz a közös köridő?</b>
      <br><i>1. lépés (befogási próba):</i> $\omega_1-\omega_2=2\pi(1/80-1/90)=0{,}00873\;\text{s}^{-1},$ míg $K_1+K_2=0{,}012\;\text{s}^{-1}\gt 0{,}00873.$ Együtt maradnak, $\sin\varphi^*=0{,}727,$ azaz $\varphi^*=46{,}7^\circ.$
      <br><i>2. lépés (közös köridő):</i> $\omega^*=\frac{3\omega_1+1\omega_2}{4},$ amelyből $T^*=2\pi/\omega^*=82{,}3\;\text{s},$ közelebb a makacsabb gyors futóhoz.</li>
  </ol>
  <span class="folio">89</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · A Millennium híd">
  <p class="kicker">mérnöki kitérő, a Millennium híd</p>
  <h2>Egy szép történet, amely nem igaz</h2>
  <p class="dropcap">2000. június 10-én megnyílt Londonban a Millennium gyalogoshíd. Ahogy megtelt, oldalirányban lengeni kezdett, a gyalogosok a korlátba kapaszkodtak. Két nap múlva lezárták, és csak 2002 februárjában nyitották meg újra.</p>
  <p>A népszerű magyarázat kézenfekvőnek látszott: a gyalogosok a szentjánosbogarakhoz hasonlóan összehangolták a lépésüket, és közösen gerjesztették a hidat. A későbbi mérések és elemzések más képet mutatnak.</p>
  <figure class="fig">${hid}<figcaption>Elvi ábra. Minden gyalogos levesz egy keveset a híd csillapításából. Amikor az elfogy, a kis lengés magától megnő.</figcaption></figure>
  <p>Aki oldalra mozgó hídon sétál, az egyensúlyáért igazít a lépésén, és közben átlagosan energiát ad át a hídnak akkor is, ha a saját ütemében halad. Ez úgy hat, mintha mindenki $\bar c$ <i>negatív csillapítást</i> vinne a rendszerbe:</p>
  <div class="formula">$$c_{\text{ered}}=c_{\text{híd}}-N\,\bar c\implies N_{\text{kr}}=\frac{c_{\text{híd}}}{\bar c}$$</div>
  <p>Londonban a határ nagyjából $160$ gyalogos volt. A lépések részleges összehangolódása, ha meg is jelent, csak a már megnőtt lengés következménye volt. A megoldás is ebből következett: a híd kapott csillapítókat.</p>
  <p class="takeaway"><b>Óvatosan az analógiákkal</b>Attól, hogy egy egyenlet illik egy történetre, még nem biztos, hogy az indította el a jelenséget (Belykh és mtsai., <i>Nature Communications</i>, 2021).</p>
  <span class="folio">90</span>
</section>

<section class="pg chap" data-name="Kitekintés · Kuramoto-modell">
  <p class="kicker">kitekintés, a 4. fejezeten túl</p>
  <h2>Egy egész rét: a Kuramoto-modell</h2>
  <p class="dropcap">Mi történik, ha két futó helyett $N$ oszcillátor figyel egymásra? Kuramoto Josiki 1975-ben olyan modellt írt fel, amely nagy $N$-re papíron is megoldható:</p>
  <div class="formula">$$\dot\theta_i=\omega_i+\frac KN\sum_{j=1}^{N}\sin(\theta_j-\theta_i)$$</div>
  <p><b>A rendparaméter és az átlagmező.</b> Tegyük minden oszcillátor fázisát az egységkörre, és vegyük a komplex súlypontjukat:</p>
  <div class="formula">$$re^{i\psi}=\frac1N\sum_{j=1}^{N}e^{i\theta_j}\implies \dot\theta_i=\omega_i+Kr\sin(\psi-\theta_i)$$</div>
  <p>Ha szét vannak szórva, a súlypont a középpontban áll ($r=0$); ha együtt villognak, $r\approx 1.$ Az átlagmezős alakban minden bogár csak a közös $\psi$ fázishoz igazodik, $Kr$ erővel.</p>
  <figure class="fig">${sokan}<figcaption>Balra a csatolás a küszöbhöz mérve (a nyíl a súlypont). Jobbra a rend végtelen sok, Lorentz-eloszlású bogárra.</figcaption></figure>
  <p>A $K_{\text{kr}}$ küszöb alatt csak az $r=0$ létezik. Fölötte szuperkritikus villabifurkációval összeáll egy mag; Lorentz-eloszlású sajátfrekvenciákra pontosan $r=\sqrt{1-K_{\text{kr}}/K}$ ($K=1{,}25\,K_{\text{kr}}$-nél $0{,}45,$ négyszeresnél $0{,}87$).</p>
  <span class="folio">91</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Csatolás és rend">
  <p class="kicker">4. fejezet, összekötő feladat</p>
  <h2>Két csatolt oszcillátor és négy bogár rendje</h2>
  <p class="dropcap">Két oszcillátor fáziskülönbségét a $\dot\varphi=0{,}2-K\sin\varphi$ egyenlet írja le (idő másodpercben), külön pedig egy négytagú csapat pillanatnyi fázisait is kiértékeljük.</p>
  <ol class="steps">
    <li><b>Befogási küszöb és fázisrögzítés ($K=0{,}25$).</b> A küszöb $K_c=0{,}2.$ Mivel $K=0{,}25\gt 0{,}2,$ van stabil fixpont: $\sin\varphi^*=0{,}2/0{,}25=0{,}8,$ így $\varphi^*=53{,}1^\circ$ ($\cos\varphi^*=0{,}6$). A stabilitás meredeksége $f'(\varphi^*)=-K\cos\varphi^*=-0{,}15,$ a visszatérési időállandó pedig $\tau=1/0{,}15=6{,}67\;\text{s}.$</li>
    <li><b>Sodródás a küszöb alatt ($K=0{,}16$).</b> Most $K\lt 0{,}2,$ nincs fixpont. A 81. lap képletével a sodródás periódusa $T=\frac{2\pi}{\sqrt{0{,}2^2-0{,}16^2}}=\frac{2\pi}{0{,}12}\approx 52{,}4\;\text{s}.$ A legnagyobb részét a $\varphi=90^\circ$ körüli szűkületben tölti.</li>
    <li><b>Rendparaméter négy bogárra.</b> Álljon négy bogár a $\theta=0,\;0,\;\pi/2$ és $-\pi/2$ szögekben. A komplex átlag $z=\frac14(1+1+i-i)=\frac12,$ tehát a rend $r=0{,}5,$ az átlagos fázis $\psi=0.$ Egyenletes elosztásnál ($0,\;\pi/2,\;\pi,\;3\pi/2$) viszont $z=0,$ vagyis $r=0.$</li>
  </ol>
  <p class="takeaway"><b>Egy közös minta</b>A befogási küszöb, a szűk keresztmetszet és az átlagmezős rend mind ugyanarra a szinuszos köregyenletre támaszkodik.</p>
  <span class="folio">92</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 4. fejezet">
  <p class="kicker">4. fejezet, áttekintő</p>
  <h2>A körön futó rendszerek összehasonlítása</h2>
  <p class="dropcap">A fejezet különböző fizikai és biológiai példái szinte kivétel nélkül ugyanarra az egyenletre vezetnek. A táblázat összefoglalja a változókat és a küszöb jelentését.</p>
  <table class="mtab">
    <tr><th>Rendszer</th><th>Egyenlet</th><th>Küszöb és két állapot</th></tr>
    <tr><td>Iránytű</td><td>$\dot\theta=-\sin\theta$</td><td>nincs hajtás; észak stabil, dél instabil</td></tr>
    <tr><td>Óramutatók</td><td>$\dot\varphi=\omega_1-\omega_2$</td><td>nincs csatolás; egyenletes lebegés, $T_{\text{tal}}$</td></tr>
    <tr><td>Motoros inga</td><td>$\theta'=\gamma-\sin\theta$</td><td>$\gamma=1$: ferdén állás vs. egyenetlen forgás</td></tr>
    <tr><td>Josephson</td><td>$\phi'=I/I_c-\sin\phi$</td><td>$I=I_c$: nulla feszültség vs. $\langle V\rangle\propto\sqrt{I^2-I_c^2}$</td></tr>
    <tr><td>Bogár–lámpa</td><td>$\dot\varphi=\Omega-\omega-A\sin\varphi$</td><td>$|\Omega-\omega|=A$: fázisrögzítés vs. sodródás</td></tr>
    <tr><td>Kuramoto</td><td>$\dot\theta_i=\omega_i+Kr\sin(\psi-\theta_i)$</td><td>$K=K_{\text{kr}}$: szétziláltság ($r=0$) vs. közös mag</td></tr>
  </table>
  <p><b>A közös kulcs.</b> Amikor a szinuszos görbe elválik a tengelytől, a megszűnt fixpont helyén marad egy szűk keresztmetszet, amely minden fenti rendszerben $1/\sqrt{\text{távolság}}$ skálázódású lassulást okoz.</p>
  <span class="folio">93</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 4. fejezet">
  <p class="kicker">4. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Kör és periodicitás.</b> A körön egyetlen változóval is létezik periodikus mozgás, ha $f(\theta+2\pi)=f(\theta)$ és nincs zérushely. A nem elfajult fixpontok száma mindig páros.</li>
    <li><b>Egyetlen alapképlet.</b> A $\dot\theta=\omega-a\sin\theta$ egyenlet írja le a féloldalas kereket, a túlicsillapított motoros ingát, a Josephson-átmenetet és a befogott bogarat is.</li>
    <li><b>Periódus és szűkület.</b> A pontos köridő $T=2\pi/\sqrt{\omega^2-a^2}.$ A küszöb közelében az idő nagy része a szűkületben telik el, $1/\sqrt{\omega-a}$ skálázódással.</li>
    <li><b>Fázisrögzítés és óvatosság.</b> Két ritmus akkor áll össze, ha a csatolás nagyobb a tempók különbségénél; a szinkron azonban néha csak következmény (mint a Millennium hídon).</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>A befogott bogár $36^\circ$-kal késik $0{,}85\;\text{s}$-os lámpánál. Mekkora a késés pontosan a befogási tartomány szélén?</li>
      <li>Miért lesz $I\gg I_c$ esetén a Josephson-átmenet $I\text{–}V$ görbéje majdnem egyenes, és mi a meredeksége?</li>
      <li>Milyen $f(\theta)$ függvénynek van a körön pontosan egy, félig stabil fixpontja?</li>
    </ol>
  </div>
  <span class="folio">94</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (4. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra egy éjszakai rét, jobbra ugyanazok a bogarak a körön, a fázisuk szerint. Amelyik a kör tetején jár, éppen felvillan. A nyíl a súlypont, a hossza a rend. Alul a rend időbeli története látszik.</p>
  <ol class="steps">
    <li><b>Bogár és lámpa.</b> A 87. lap. A lámpa kék, a bogár arany. Növeld a tempókülönbséget. Amíg kisebb a csatolásnál, csak a késés nő. Fölötte a bogár elszakad, és újra meg újra lemarad.</li>
    <li><b>Magányosak.</b> Csatolás nélkül mindegyik a maga ütemében villog. A rend apró és ingadozó, de sosem nő meg.</li>
    <li><b>Küszöb alatt, küszöb fölött.</b> Lépj át az egyikből a másikba, és várj néhány másodpercet. Előbb egy kis csoport áll össze, aztán a rét nagy része.</li>
    <li><b>Szórás.</b> Növeld a tempók szórását. A küszöb vele arányosan feljebb kerül, és a rend széteshet.</li>
    <li><b>Szétzavarás.</b> Minden bogár véletlen fázisba kerül. A küszöb fölött a rend magától visszatér.</li>
  </ol>
  <p class="takeaway"><b>Mi tartozik a könyvhöz?</b>A „Bogár és lámpa” a fejezet egyenlete. A többi gomb a Kuramoto-modell, vagyis kitekintés. A 90. lap hídja egyik sem.</p>
  <span class="folio">95</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Az összehangolódó rét">
  <div class="demo-head"><h3>Az összehangolódó rét</h3><span>told a csatolást, és várj egy kicsit</span></div>
  <div class="demo" data-demo="strogatz-d">
    <div class="dcv"><canvas aria-label="Balra villogó szentjánosbogarak éjszakai réten, jobbra a fázisuk a körön, alul a rend időbeli alakulása"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kész helyzetek">
        <button class="chip on" type="button" data-preset="folott">Küszöb fölött</button>
        <button class="chip" type="button" data-preset="alatt">Küszöb alatt</button>
        <button class="chip" type="button" data-preset="magany">Magányosak</button>
        <button class="chip" type="button" data-preset="egy">Bogár és lámpa</button>
        <button class="chip" type="button" data-szet>Szétzavarás</button>
      </div>
      <div class="rowc"><label for="sk-k">csatolás</label><input id="sk-k" type="range" data-k="k" min="0" max="2" step="0.02" value="1"><span class="val" data-v="k">1,00</span></div>
      <div class="rowc"><label for="sk-s" data-nev>szórás</label><input id="sk-s" type="range" data-k="s" min="0.1" max="1" step="0.02" value="0.4"><span class="val" data-v="s">0,40</span></div>
      <div class="readout"><span data-r1>rend: <b data-r>—</b></span><span data-r2>küszöb: <b data-kr>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">A csatolás és a szórás egysége radián másodpercenként. A bogarak átlagosan 1,6 másodpercenként villannak.</p>
  <span class="folio">96</span>
</section>
`,4);
}
