'use strict';
/* V. kötet, 4. fejezet: Áramlások a körön. Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{megold,ut,V,A,K,vonal,doboz,sor,fix,nyil,FOK}=ABRA,PI=Math.PI;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
/* kör: a szög jobbról, az óramutatóval ellentétesen nő; nyilak a megadott szögeknél, iránnyal */
const kor=(cx,cy,r,ny=[],m=5)=>`<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:#a87420;stroke-width:2"/>`+ny.map(([a,d])=>{const x=cx+r*Math.cos(a),y=cy-r*Math.sin(a),q=a+PI/2*d,u=[Math.cos(q),-Math.sin(q)],v=[-u[1],u[0]];return`<path d="M${(x-u[0]*m+v[0]*m*.8).toFixed(1)} ${(y-u[1]*m+v[1]*m*.8).toFixed(1)}L${(x+u[0]*m).toFixed(1)} ${(y+u[1]*m).toFixed(1)}L${(x-u[0]*m-v[0]*m*.8).toFixed(1)} ${(y-u[1]*m-v[1]*m*.8).toFixed(1)}Z" fill="#3a2c1c"/>`}).join('');
const pont=(cx,cy,r,a,t)=>fix((cx+r*Math.cos(a)).toFixed(1),(cy-r*Math.sin(a)).toFixed(1),t);

/* 45. lap */
const hajlit=svg('Balra az egyenes, amelyről a pont elfut, jobbra a kör, amelyen visszatér',`${doboz(14,219)}${doboz(247,219)}${cim(26,'AZ EGYENESEN ELMEGY')}${cim(259,'A KÖRÖN VISSZATÉR')}<path class="fax faxa" d="M30 84H222"/>${[60,105,150,195].map(x=>nyil(x,84,1)).join('')}<circle class="fdot" cx="38" cy="84" r="4.4"/>${kor(356,84,44,[[.4,1],[1.7,1],[3,1],[4.3,1],[5.5,1]])}<circle class="fdot" cx="400" cy="84" r="4.4"/>${fl(356,88,'θ','middle')}`);

/* 46. lap: iránytű */
const tu=(()=>{const X=t=>30+(t+PI)*30.5,f=t=>-Math.sin(t);
 return svg('Az iránytű sebességgörbéje és ugyanaz körre rajzolva: észak stabil, dél instabil',`${doboz(14,219)}${doboz(247,219)}${cim(26,'KITERÍTVE')}${cim(259,'KÖRÖN')}<path class="fax faxa" d="M24 84H228"/>${vonal(ut(sor(-PI,PI,80,t=>[t,f(t)]),q=>X(q[0]),q=>84-q[1]*36),A,2)}${nyil(X(-1.6),84,1)}${nyil(X(1.6),84,-1)}${fix(X(0),84,'be')}${fix(X(-PI),84,'ki')}${fix(X(PI),84,'ki')}${ft(X(0)+7,76,'észak')}${ft(X(-PI)+4,102,'dél')}${ft(X(PI)-2,74,'dél','end')}
 <g transform="rotate(-90 356 84)">${kor(356,84,42,[[.8,-1],[2.2,-1],[-.8,1],[-2.2,1]])}${pont(356,84,42,0,'be')}${pont(356,84,42,PI,'ki')}</g><path d="M340 108L366 66" style="stroke:#8c1d1d;stroke-width:3;stroke-linecap:round"/><circle cx="353" cy="87" r="3" fill="#3a2c1c"/>${ft(366,40,'észak')}${ft(366,134,'dél')}`)})();

/* 47. lap: lebegés */
const lebeg=(()=>{const X=t=>50+t*200,p=sor(0,2,1000,t=>[t,Math.cos(2*PI*22*t)+Math.cos(2*PI*20*t)]);
 return svg('Két egymáshoz közeli hang összege lüktet',`${doboz(14,452,8,134)}<path class="fax faxa" d="M44 76H458"/>${vonal(ut(p,q=>X(q[0]),q=>76-q[1]*26),A,1)}${vonal(ut(sor(0,2,120,t=>[t,Math.abs(2*Math.cos(2*PI*t))]),q=>X(q[0]),q=>76-q[1]*26),V,1.8)}${[.5,1,1.5,2].map(t=>ft(X(t),139,t===2?'2 mp':String(t).replace('.',','),'middle')).join('')}`)})();

/* 48. lap: egyenetlen forgás */
const egyen=(()=>{const X=t=>28+t*31,g=(a,sz,w)=>vonal(ut(sor(0,2*PI,90,t=>[t,1-a*Math.sin(t)]),q=>X(q[0]),q=>114-q[1]*36),sz,w),c=(cx,a,t)=>{const N=a<1?28:0;let s=kor(cx,84,28,a<1?[[PI*1.5,1]]:[[PI*1.5,1],[PI*.1,1]],4.5);if(N){const T=2*PI/Math.sqrt(1-a*a),q=megold(s=>[1-a*Math.sin(s[0])],[-PI/2],T/1400,1400,50);s+=q.slice(0,-1).map(v=>`<circle cx="${(cx+28*Math.cos(v[0])).toFixed(1)}" cy="${(84-28*Math.sin(v[0])).toFixed(1)}" r="2.1" fill="#8c1d1d"/>`).join('')}else{const u=Math.asin(1/a);s+=pont(cx,84,28,u,'be')+pont(cx,84,28,PI-u,'ki')}return s+fl(cx,134,t,'middle')};
 return svg('Balra a sebesség a szög függvényében három a értékre, jobbra a pont helyei egyenlő időközönként',`${doboz(14,219)}${doboz(247,219)}${cim(26,'SEBESSÉG')}${cim(259,'EGYENLŐ IDŐKÖZÖK')}${teng(22,228,114,138,32,28)}${g(.5,A,1.8)}${g(.95,V,2.2)}${g(1.3,K,1.5)}${fl(172,136,'θ')}${ft(X(PI/2),139,'90°','middle')}${ft(34,46,'a/ω: 0,5; 0,95; 1,3')}${c(286,.5,'0,5')}${c(357,.95,'0,95')}${c(428,1.3,'1,3')}`)})();

/* 49. lap: szűk keresztmetszet */
const szuk=(()=>{const a=.99,T=2*PI/Math.sqrt(1-a*a),p=megold(s=>[1-a*Math.sin(s[0])],[PI/2-2.6],T*2.55/4000,4000,8),X=i=>52+396*i/(p.length-1),Y=v=>134-(v+1.1)*6.6;
 return svg('A szög lépcsőzve nő: hosszú várakozás, gyors fordulat, újabb várakozás',`${doboz(14,452,8,134)}${teng(46,458,134,139,16,52)}${vonal('M'+p.map((s,i)=>`${X(i).toFixed(1)} ${Y(s[0]).toFixed(1)}`).join('L'),V,2.2)}${[0,1,2].map(k=>vonal(`M52 ${Y(PI/2+2*PI*k)}H452`,K,.9,'stroke-dasharray:2 4')).join('')}${ft(46,Y(PI/2)+3,'90°','end')}${ft(46,Y(PI/2+2*PI)+3,'450°','end')}${ft(46,Y(PI/2+4*PI)+3,'810°','end')}${fl(118,Y(PI/2)-8,'várakozás','middle')}${fl(292,Y(PI/2+2*PI)-8,'várakozás','middle')}${ft(222,96,'gyors kör')}${ft(458,128,'idő','end')}${fl(58,24,'θ')}`)})();

/* 50. lap: motoros inga */
const motor=(()=>{const X=g=>272+g*60,Y=v=>132-v*32,f=sor(1,3,80,g=>[g,Math.sqrt(g*g-1)]),a=38*FOK,cx=118,cy=72,L=44,px=cx+L*Math.sin(a),py=cy+L*Math.cos(a);
 return svg('Balra motorral forgatott inga, jobbra az átlagos fordulatszám a nyomaték függvényében: a kritikus értékig nulla',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A SZERKEZET')}${cim(259,'ÁTLAGOS FORDULAT')}<path d="M${cx} ${cy}V136" style="stroke:#3a2c1c;stroke-width:1;stroke-dasharray:3 4"/><path d="M${cx} ${cy}L${px} ${py}" style="stroke:#856022;stroke-width:4;stroke-linecap:round"/><circle class="fimg" cx="${px}" cy="${py}" r="9"/><circle cx="${cx}" cy="${cy}" r="5" fill="#3a2c1c"/><path class="fa1" d="M${cx-20} ${cy+10}A22 22 0 1 1 ${cx+22} ${cy+3}"/>${fl(cx+30,cy-14,'M')}${fl(px+13,py+4,'mg')}${fl(cx+4,cy+34,'θ')}
 ${teng(266,460,132,138,32,272)}${vonal(`M272 132H${X(1)}`,V,2.4)}${vonal(ut(f,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(`M272 132L${X(3)} ${Y(3)}`,K,1.2,SZ)}${ft(X(1),143,'1','middle')}${ft(X(2),143,'2','middle')}${ft(460,126,'γ','end')}${ft(342,62,'súly nélkül')}`)})();

/* 51. lap: bogár és lámpa */
const bogar=(()=>{const p=(x0,m,c,ny)=>{const X=f=>x0+12+(f+PI)*18.4,Y=v=>86-v*20,u=Math.abs(m)<1?Math.asin(m):null;return`${doboz(x0,142)}${cim(x0+8,c)}<path class="fax faxa" d="M${x0+8} 86H${x0+136}"/>${vonal(ut(sor(-PI,PI,70,f=>[f,m-Math.sin(f)]),q=>X(q[0]),q=>Y(q[1])),A,2)}${ny.map(([a,d])=>nyil(X(a),86,d)).join('')}${u===null?'':fix(X(u).toFixed(1),86,'be')+fix(X(PI-u).toFixed(1),86,'ki')}`};
 return svg('A fáziskülönbség sebessége: azonos ütemnél együtt villannak, kis eltérésnél állandó késés, nagynál sodródás',p(14,0,'EGYÜTT',[[-1.5,1],[1.5,-1]])+p(169,.588,'KÉSÉSSEL',[[-1.5,1],[1.6,-1]])+p(324,1.25,'SODRÓDIK',[[-1.5,1],[0,1],[2.3,1]]))})();

/* 52. lap: futók */
const futok=(()=>{const w1=2*PI/80,w2=2*PI/90,X=t=>50+t*.198,Y=v=>132-v*7.4,g=(k,sz,w)=>vonal(ut(megold(s=>[w1-w2-2*k*Math.sin(s[0])],[0],1,2000,8).map((s,i)=>[i*8,s[0]]).filter(q=>Y(q[1])>14),q=>X(q[0]),q=>Y(q[1])),sz,w);
 return svg('A két futó közti szög az időben: csatolás nélkül egyenletesen nő, gyenge csatolásnál lépcsőzve, erősnél állandó marad',`${doboz(14,452,8,134)}${teng(44,458,132,138,16,50)}${g(0,K,1.5)}${g(.0038,A,2)}${g(.006,V,2.4)}${vonal(`M50 ${Y(2*PI)}H448`,K,.9,'stroke-dasharray:2 4')}${ft(44,Y(2*PI)+3,'1 kör','end')}${fl(216,40,'nem figyelnek')}${fl(446,52,'kicsit figyelnek','end')}${fl(446,117,'eléggé figyelnek','end')}${ft(X(720),141,'12','middle')}${ft(X(1440),141,'24','middle')}${ft(458,128,'perc','end')}`,)})();

/* 53. lap: híd */
const hid=(()=>{const X=n=>270+n*.62,Y=v=>112-v*70,rez=(z,sz,y0,m)=>vonal(ut(sor(0,1,260,t=>[t,Math.exp(z*t)*Math.sin(2*PI*9*t)]),q=>30+q[0]*188,q=>y0-m*q[1]),sz,1.5);
 return svg('Balra a híd rezgése kevés és sok gyalogossal, jobbra a maradék csillapítás a létszám függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'A HÍD KITÉRÉSE')}${cim(259,'MARADÉK CSILLAPÍTÁS')}<path class="fax" d="M26 58H222M26 110H222" style="opacity:.4"/>${rez(-3,A,58,18)}${rez(2.7,V,110,1.6)}${ft(222,40,'100 gyalogos','end')}${ft(30,94,'200 gyalogos')}
 ${teng(264,460,112,138,32,270)}${vonal(`M270 ${Y(1)}L${X(160)} 112`,A,2.3)}${vonal(`M${X(160)} 112L${X(215)} ${Y(1-215/160)}`,V,2.3)}${fix(X(160).toFixed(1),112,'fel')}${ft(X(160),102,'160','middle')}${ft(460,126,'létszám','end')}${ft(300,56,'lecseng')}${ft(X(172),138,'megnő','end')}`)})();

/* 54. lap: sokaság; Lorentz-eloszlású ütemek kvantilisei, N = 60 */
const sokan=(()=>{const N=60,w=[...Array(N)].map((_,i)=>Math.tan(PI*((i+.5)/N-.5))*.5),fut=k=>{let t=w.map((_,i)=>(i*2.399)%(2*PI));for(let s=0;s<900;s++){let c=0,d=0;for(const v of t){c+=Math.cos(v);d+=Math.sin(v)}c/=N;d/=N;t=t.map((v,i)=>v+.05*(w[i]+k*(d*Math.cos(v)-c*Math.sin(v))))}let c=0,d=0;for(const v of t){c+=Math.cos(v);d+=Math.sin(v)}return{t,c:c/N,d:d/N}};
 const kr=(cx,k,s)=>{const q=fut(k),e=Math.atan2(q.d,q.c),r=Math.hypot(q.c,q.d);return`<circle cx="${cx}" cy="78" r="27" style="fill:none;stroke:#a87420;stroke-width:1.2"/>${q.t.map(v=>`<circle cx="${(cx+27*Math.cos(v-e+PI/2)).toFixed(1)}" cy="${(78-27*Math.sin(v-e+PI/2)).toFixed(1)}" r="2.2" fill="#8c1d1d" fill-opacity=".75"/>`).join('')}<path class="fak" d="M${cx} 78V${(78-27*r).toFixed(1)}" style="stroke-dasharray:none"/>${fl(cx,128,s,'middle')}`};
 const X=k=>272+k*44,Y=r=>132-r*88;
 return svg('Balra három pillanatkép a körön, jobbra a rend mértéke a csatolás függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'HATVAN BOGÁR FÁZISA')}${cim(259,'REND')}${kr(50,.5,'0,5×')}${kr(123,1.3,'1,3×')}${kr(196,3,'3×')}
 ${teng(266,460,132,138,32,272)}${vonal(`M272 132H${X(1)}`,V,2.4)}${vonal(ut(sor(1,4.1,100,k=>[k,Math.sqrt(1-1/k)]),q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(`M${X(1)} 132H${X(4.1)}`,K,1.4,SZ)}${ft(X(1),141,'küszöb','middle')}${fl(278,42,'r')}${ft(460,126,'csatolás','end')}`)})();

KV.lapok('strogatz',String.raw`
<section class="pg chap" data-name="4. fejezet · Áramlások a körön">
  <p class="kicker">4. fejezet, áramlások a körön</p>
  <h2>A kör visszavezet</h2>
  <p class="dropcap">Az egyenesen nem lehetett rezegni, mert a pont sosem fordul vissza. De mi van, ha nem is kell visszafordulnia? Hajlítsd össze az egyenest gyűrűvé, és a pont előre haladva is hazaér.</p>
  <figure class="fig">${hajlit}<figcaption>Mindkét helyen végig jobbra, illetve körbe tart az út. A különbség a tér alakja.</figcaption></figure>
  <p>Az állapot most egy szög, a szokásos jele $\theta.$ Szög írja le az óramutatót, a szívverés pillanatnyi szakaszát, a Hold fázisát és azt is, hol jár egy futó a körpályán.</p>
  <div class="formula">$$\dot\theta=f(\theta)$$</div>
  <p>Ezzel az egyetlen változóval már van ritmus. A fejezet kérdése pedig az, amelyre két ritmus találkozásakor választ várunk: mikor igazodnak egymáshoz, és mikor csúsznak el örökre?</p>
  <span class="folio">45</span>
</section>

<section class="pg chap" data-name="4.1 · Mi fér el egy körön?">
  <p class="kicker">4.1, vektormező a körön</p>
  <h2>Mi fér el egy körön?</h2>
  <p class="dropcap">Tegyél egy iránytűt sűrű olajba, és mérd a tű szögét északtól! Minél inkább keresztben áll, annál erősebben fordítja a mágneses tér. Erős csillapításnál, alkalmas időegységgel:</p>
  <div class="formula">$$\dot\theta=-\sin\theta$$</div>
  <figure class="fig">${tu}<figcaption>Észak stabil, dél instabil. A kiterített rajz két szélén ugyanaz a pont áll.</figcaption></figure>
  <p>A két dél a bal oldali rajzon egyetlen irány. Ezért jobb a kör: ott nem kell külön észben tartani, hogy a szélek össze vannak varrva.</p>
  <p>Nem minden egyenlet rajzolható körre. A $\dot\theta=\theta$ például nem: a 0 és a 360 fok ugyanaz az irány, a képlet mégis két különböző sebességet adna rá. A szabály egyszerű. Egy teljes kör után $f$-nek ugyanazt kell mondania:</p>
  <div class="formula">$$f(\theta+2\pi)=f(\theta)$$</div>
  <p class="takeaway"><b>Fixpont vagy forgás</b>A körön két sors van. Ha van stabil fixpont, a pont megáll. Ha $f$ sehol sem nulla, örökké körbejár. A kettő egyszerre nem fordul elő.</p>
  <span class="folio">46</span>
</section>

<section class="pg chap" data-name="4.2 · Egyenletes körbejárás">
  <p class="kicker">4.2, egyenletes oszcillátor</p>
  <h2>Mikor találkoznak a mutatók?</h2>
  <p class="dropcap">A legegyszerűbb ritmus az állandó sebességű forgás, $\dot\theta=\omega.$ Egy kör ideje $T=2\pi/\omega.$ Az érdekesség ott kezdődik, ahol kettő van belőle.</p>
  <p>Délben a kis- és a nagymutató fedi egymást. Mikor fedi legközelebb? Ne a két mutatót nézd, hanem a köztük lévő szöget! Ez is egyenletesen nő, a két szögsebesség különbségével, és akkor telik le, amikor egy teljes kört megtett:</p>
  <div class="formula">$$\dot\varphi=\omega_1-\omega_2,\qquad \frac1{T_{tal}}=\frac1{T_1}-\frac1{T_2}$$</div>
  <p>A két mutatóra $1/60-1/720=11/720,$ tehát 65,5 percenként találkoznak. A számolás bármely két ritmusra jó. Két gitárhúr, az egyik 440, a másik 442 rezgés másodpercenként: a kettő együtt másodpercenként kétszer erősödik fel. A hangoló ezt a lüktetést, a <i>lebegést</i> hallgatja, és addig húz a kulcson, amíg el nem tűnik.</p>
  <figure class="fig">${lebeg}<figcaption>Két rezgés összege, az ábrán 22 és 20 rezgés másodpercenként. Vörös: a hangerő burkolója.</figcaption></figure>
  <p class="takeaway"><b>A fogás</b>Két ritmus helyett egyetlen számot figyelünk, a <i>fáziskülönbséget</i>. A fejezet hátralévő része erre épül.</p>
  <span class="folio">47</span>
</section>

<section class="pg chap" data-name="4.3 · Aki nem egyenletesen forog">
  <p class="kicker">4.3, egyenetlen oszcillátor</p>
  <h2>Aki nem egyenletesen forog</h2>
  <p class="dropcap">Forgass meg egy kereket, amelyre féloldalt nehezéket kötöttek! Az egyik oldalon a súly segít, a másikon fékez. A kör ugyanaz, a tempó nem.</p>
  <div class="formula">$$\dot\theta=\omega-a\sin\theta$$</div>
  <figure class="fig">${egyen}<figcaption>Jobbra a pontok egyenlő időközönként készült pillanatfelvételek. Ahol sűrűn állnak, ott lassú.</figcaption></figure>
  <p>Az $\omega$ az átlagos hajtás, az $a$ az egyenetlenség. A legnehezebb pont 90 foknál van, ott a sebesség csak $\omega-a.$ Ha $a$ eléri az $\omega$-t, a görbe hozzáér a tengelyhez, és a forgás megáll. Ez nyereg–csomó bifurkáció, csak most a körön. A körülfordulás ideje:</p>
  <div class="formula">$$T=\frac{2\pi}{\sqrt{\omega^2-a^2}}$$</div>
  <table class="mtab">
    <tr><th>a / ω</th><th>0,5</th><th>0,9</th><th>0,99</th><th>0,999</th></tr>
    <tr><td>Hányszorosára nő?</td><td class="n">1,15</td><td class="n">2,29</td><td class="n">7,09</td><td class="n">22,4</td></tr>
  </table>
  <p>Félig még alig érezni. Az utolsó egy százalék viszont mindent elront.</p>
  <span class="folio">48</span>
</section>

<section class="pg chap" data-name="4.3 · A szellem a szűkületben">
  <p class="kicker">4.3, szűk keresztmetszet</p>
  <h2>A szellem a szűkületben</h2>
  <p class="dropcap">Nézd meg, mivel tölti az idejét a pont, ha $a$ már majdnem akkora, mint $\omega.$ Nem lassan forog, hanem áll, áll, áll, aztán hirtelen körbefut.</p>
  <figure class="fig">${szuk}<figcaption>a/ω = 0,99. A kör egyhatodán, a 90 fok körüli 60 fokos szakaszon megy el az idő 84 százaléka.</figcaption></figure>
  <p>Fixpont nincs, a nyoma mégis érezhető. Ott lassul le a pont, ahol egy hajszállal nagyobb $a$ esetén megállna. A fixpont kísértetének is szokták hívni.</p>
  <p>Mennyi ideig tart az átjutás? A szűkületben minden görbe parabola: $\dot x=r+cx^2,$ ahol $r$ a legkisebb sebesség, $c$ a görbület. A két végtelen közötti út ideje:</p>
  <div class="formula">$$T\approx\int_{-\infty}^{\infty}\frac{dx}{r+cx^2}=\frac{\pi}{\sqrt{rc}}$$</div>
  <p><b>Ellenőrizzük a halastavon!</b> A 31. lapon évi 130 halnál 44 évig tartott, amíg az állomány 700-ról 300-ra fogyott. Ott $r=5$ hal évente, $c=0{,}0005.$ A képlet a teljes átjutásra 63 évet ad, a 700 és 300 közötti részre 44-et. Egyezik.</p>
  <p class="takeaway"><b>Négyzetgyökös törvény</b>Ha négyszer közelebb mész a határhoz, a várakozás kétszeresére nő, mindegy, halról, kerékről vagy áramkörről van szó.</p>
  <span class="folio">49</span>
</section>

<section class="pg chap" data-name="4.4 és 4.6 · Az inga és a szupravezető">
  <p class="kicker">4.4 és 4.6, egy egyenlet, két szerkezet</p>
  <h2>Az inga és a szupravezető</h2>
  <p class="dropcap">Szerelj egy ingát motor tengelyére, amely állandó $M$ nyomatékkal forgatja, és legyen erős a csillapítás. </p>
  <div class="formula">$$\theta'=\gamma-\sin\theta,\qquad \gamma=\frac{M}{mgL}$$</div>
  <figure class="fig">${motor}<figcaption>Ha γ kisebb 1-nél, az inga megáll ferdén. Fölötte forog, eleinte akadozva, aztán egyre egyenletesebben.</figcaption></figure>
  <p>Az átlagos fordulat az előző lapok képletéből $\sqrt{\gamma^2-1}.$ Tíz százalékkal a határ fölött még csak 0,46, pedig a súly nélküli motor 1,1-gyel forogna.</p>
  <p>És most cseréld ki a szavakat! Két szupravezető közé tegyél vékony szigetelőt. Az elektronpárok átjutnak rajta, és erős csillapításnál az átkelés ugyanezt az egyenletet követi. Ez a <i>Josephson-átmenet</i>:</p>
  <table class="mtab">
    <tr><th>Inga</th><th>Josephson-átmenet</th></tr>
    <tr><td>a motor nyomatéka</td><td>a rákapcsolt áram</td></tr>
    <tr><td>a legnagyobb súlynyomaték</td><td>a kritikus áram</td></tr>
    <tr><td>a forgás sebessége</td><td>a feszültség</td></tr>
  </table>
  <p>A kritikus áram alatt az inga áll, tehát feszültség nélkül folyik áram. Fölötte forog, másodpercenként nagyjából százmilliárdszor.</p>
  <span class="folio">50</span>
</section>

<section class="pg chap" data-name="4.5 · A bogár és a lámpa">
  <p class="kicker">4.5, szentjánosbogarak</p>
  <h2>A bogár és a lámpa</h2>
  <p class="dropcap">Délkelet-Ázsiában vannak fák, amelyeken éjszaka több ezer szentjánosbogár villan fel egyszerre. Nincs karmester. Hogy megértsük, kezdjük egyetlen bogárral, akinek egy lámpa villog.</p>
  <p>A bogár saját üteme $\omega,$ a lámpáé $\Omega.$ Ha a lámpa előbb villan, a bogár siet, ha később, lassít, legfeljebb $A$ mértékben. A lámpa előnye, a $\varphi$ fáziskülönbség így változik:</p>
  <div class="formula">$$\dot\varphi=\Omega-\omega-A\sin\varphi$$</div>
  <figure class="fig">${bogar}<figcaption>Ugyanaz az egyenlet, mint az ingáé. A fixpont itt azt jelenti: beállt az ütem.</figcaption></figure>
  <p>Ha $|\Omega-\omega|\lt A,$ van stabil fixpont, a bogár <i>befogja</i> a lámpa ütemét. Nem villan egyszerre vele, hanem mindig ugyanannyival marad le:</p>
  <div class="formula">$$\sin\varphi^*=\frac{\Omega-\omega}{A}$$</div>
  <p><b>Példa.</b> Egy bogár 0,9 másodpercenként villan, és legfeljebb 10 százalékot tud igazítani a tempóján. Akkor a 0,82 és 1,00 másodperc közötti ütemeket fogja be. Ha a lámpa 0,85-ös, a bogár 36 fokkal, 0,085 másodperccel jár mögötte. A 0,80-as lámpát már nem éri el: 12 másodpercenként egy teljes villanással lemarad.</p>
  <span class="folio">51</span>
</section>

<section class="pg chap" data-name="4.5 · Két futó">
  <p class="kicker">4.5, kölcsönös igazodás</p>
  <h2>Két futó, akik beszélgetni szeretnének</h2>
  <p class="dropcap">A lámpa nem figyel a bogárra. Két futó viszont egymásra figyel. Az egyik 80, a másik 90 másodperc alatt fut le egy kört. Magukban 12 percenként lekörözné a gyorsabb a lassabbat.</p>
  <p>Ha beszélgetnének, a gyorsabb lassít, a lassabb rákapcsol. Mindkettő a kettejük közti szög szerint:</p>
  <div class="formula">$$\begin{aligned}\dot\theta_1&=\omega_1-K_1\sin(\theta_1-\theta_2)\\ \dot\theta_2&=\omega_2+K_2\sin(\theta_1-\theta_2)\end{aligned}$$</div>
  <p>Vond ki egymásból a kettőt, és megint a jól ismert egyenlet áll előtted, csak az igazodás most összeadódik:</p>
  <div class="formula">$$\dot\varphi=(\omega_1-\omega_2)-(K_1+K_2)\sin\varphi$$</div>
  <figure class="fig">${futok}<figcaption>A gyorsabb előnye. Ha nem figyelnek eléggé, sokáig úgy tűnik, összeáll, aztán megint elszakadnak.</figcaption></figure>
  <p>A közös futás feltétele tehát $K_1+K_2>\omega_1-\omega_2.$ Mindegy, melyikük enged többet, csak együtt legyen elég. Az eredő tempó viszont függ tőle. Ha egyformán engednek, a közös kör 84,7 másodperces lesz. Aki kevésbé enged, annak a tempójához kerülnek közelebb.</p>
  <span class="folio">52</span>
</section>

<section class="pg chap" data-name="Egy szép történet, amely nem igaz">
  <p class="kicker">mérnöki kitérő, a Millennium híd</p>
  <h2>Egy szép történet, amely nem igaz</h2>
  <p class="dropcap">2000. június 10-én megnyílt Londonban a Millennium gyalogoshíd. Ahogy megtelt, oldalirányban lengeni kezdett, az emberek a korlátba kapaszkodtak. Két nap múlva lezárták, és csak 2002 februárjában nyílt meg újra.</p>
  <p>A népszerű magyarázat ide kívánkozik: a gyalogosok, mint a szentjánosbogarak, összehangolták a lépésüket, és közösen meglökték a hidat. Sok könyv így tanítja. A mérések viszont nem ezt mutatják.</p>
  <figure class="fig">${hid}<figcaption>Elvi ábra. Minden gyalogos levesz egy keveset a híd csillapításából. Amikor elfogy, a kis lengés magától megnő.</figcaption></figure>
  <p>Aki oldalra mozgó hídon lépked, az egyensúlyáért küzd, és közben átlagosan energiát ad a hídnak, akkor is, ha a saját ütemében megy. Olyan, mintha mindenki $\bar c$ mennyiségű <i>negatív csillapítást</i> vinne magával:</p>
  <div class="formula">$$c_{ered}=c_{hid}-N\,\bar c\quad\Longrightarrow\quad N_{kr}=\frac{c_{hid}}{\bar c}$$</div>
  <p>Londonban ez nagyjából 160 ember volt. A lépések összehangolódása, ha volt is, csak utána jött: következmény, nem ok. A megoldás ennek megfelelően nem a gyalogosokat szabályozta, hanem csillapítókat kapott a híd.</p>
  <p class="takeaway"><b>A tanulság</b>Attól, hogy egy egyenlet szépen illik egy jelenségre, még nem az magyarázza. Belykh és társai, <i>Nature Communications</i>, 2021.</p>
  <span class="folio">53</span>
</section>

<section class="pg chap" data-name="Kitekintés · Egy egész rét">
  <p class="kicker">kitekintés, a könyv 4. fejezetén túl</p>
  <h2>Egy egész rét</h2>
  <p class="dropcap">Mi történik, ha nem kettő, hanem sok bogár figyel mindenki másra? Kuramoto Josiki 1975-ben talált rá olyan modellt, amely papíron is megoldható.</p>
  <div class="formula">$$\dot\theta_i=\omega_i+\frac KN\sum_{j=1}^{N}\sin(\theta_j-\theta_i)$$</div>
  <p>A rendet egyetlen szám méri. Tegyél minden bogarat a körre a fázisa szerint, és keresd meg a súlypontjukat! Ha szétszórva állnak, a súlypont a középpontban van, $r=0.$ Ha egy kupacban, a kör szélén, $r=1.$</p>
  <figure class="fig">${sokan}<figcaption>Balra: a csatolás a küszöbhöz mérve. A nyíl a súlypont. Jobbra a rend, végtelen sok bogárra számolva.</figcaption></figure>
  <p>Gyenge csatolásnál nem kicsi rend van, hanem semmilyen. Egy küszöbnél aztán megjelenik egy mag, amely együtt villog, és egyre többeket ránt magával. Az ábra eloszlására, a széles szélű Lorentz-görbére pontos képlet is van: $r=\sqrt{1-K_{kr}/K}.$</p>
  <p class="takeaway"><b>Ismerős?</b>A 3. fejezet villája: alatta csak a nulla, fölötte megszületik az új állapot. Itt nem egy szerkezet hajlik ki, hanem egy tömeg.</p>
  <span class="folio">54</span>
</section>

<section class="pg chap" data-name="Három feladat, végigszámolva (4. fejezet)">
  <p class="kicker">4. fejezet, kidolgozott feladatok</p>
  <h2>Három feladat, végigszámolva</h2>
  <ol class="steps">
    <li><b>Mekkora motor kell?</b> Egy 0,5 méteres karon 2 kilogrammos súlyt kell lassan körbeforgatni. A legnagyobb súlynyomaték $mgL=2\cdot9{,}81\cdot0{,}5=9{,}81$ Nm. Ennél kisebb nyomatékkal a kar megáll. Ha 10 százalék tartalékot adunk, 10,8 Nm, a kar forog, de az átlagos fordulata csak $0{,}458/1{,}1=42$ százaléka annak, amit a motor súly nélkül adna. Kétszeres nyomatéknál ez már 87 százalék.</li>
    <li><b>Kinek a tempója győz?</b> A két futónál összeálláskor $\sin\varphi^*=(\omega_1-\omega_2)/(K_1+K_2).$ Ezt az első egyenletbe írva a közös szögsebesség $\dfrac{K_2\omega_1+K_1\omega_2}{K_1+K_2}.$ Ha a gyorsabb nem enged, $K_1=0,$ akkor $\omega_1$ marad: a lassabbnak kell felzárkóznia. Ez a bogár és a lámpa esete.</li>
    <li><b>Milyen közel kell menni?</b> Mérés szerint egy szűkületen 10 óra az átjutás, és a paraméter 0,04-re van a határtól. Mikor lesz 40 óra? A várakozás a távolság négyzetgyökével fordítottan arányos, tehát a négyszereséhez tizenhatod akkora távolság kell: 0,0025.</li>
  </ol>
  <p class="takeaway"><b>Mérésnél fordítva is jó</b>Két átjutási időből kiszámolható, hol van a határ, anélkül hogy átlépnéd. Ez a kritikus lelassulás párja a túloldalon.</p>
  <span class="folio">55</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 4. fejezet">
  <p class="kicker">4. fejezet, összefoglaló</p>
  <h2>Amit ebből a fejezetből magaddal viszel</h2>
  <ul class="sumlist">
    <li><b>Kör.</b> Egyetlen szög is adhat ritmust, mert a pont előre haladva visszaér.</li>
    <li><b>Egy egyenlet.</b> $\dot\theta=\omega-a\sin\theta$ írja le a féloldalas kereket, a motoros ingát, a Josephson-átmenetet és a bogarat.</li>
    <li><b>Szűkület.</b> Az eltűnt fixpont helyén a rendszer elidőz. Az idő $1/\sqrt{\text{távolság}}$ szerint nő.</li>
    <li><b>Befogás.</b> Két ritmus akkor áll össze, ha az igazodás nagyobb, mint a tempók különbsége. Marad egy állandó késés.</li>
    <li><b>Óvatosság.</b> A szinkron néha ok, néha következmény. A híd lengését nem ez indította el.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Hányszor fedi egymást a kis- és a nagymutató egy nap alatt? Miért nem huszonnégyszer?</li>
      <li>A befogott bogár 36 fokkal késik. Mekkora lesz a késés, ha a lámpa üteme éppen a befogási tartomány szélén van?</li>
      <li>Rajzold körre a $\dot\theta=\sin2\theta$ egyenletet! Hány fixpont van, és melyik stabil?</li>
    </ol>
  </div>
  <span class="folio">56</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (4. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Hogyan olvasd a kísérletet?</h2>
  <p class="dropcap">Balra egy éjszakai rét, jobbra ugyanazok a bogarak a körön, a fázisuk szerint. Aki a kör tetején jár, éppen felvillan. A nyíl a súlypont: minél hosszabb, annál nagyobb a rend. Alul a rend története látszik.</p>
  <ol class="steps">
    <li><b>Bogár és lámpa.</b> Az 51. lap. A lámpa kék, a bogár arany. Növeld a tempókülönbséget! Amíg kisebb a csatolásnál, csak a késés nő. Fölötte a bogár elszakad, és újra meg újra lemarad.</li>
    <li><b>Magányosak.</b> Csatolás nélkül mindenki a maga ütemében villog. A rend apró és ingadozó, de sosem nő meg.</li>
    <li><b>Küszöb alatt, küszöb fölött.</b> Lépj át az egyikből a másikba, és várj néhány másodpercet! Előbb egy kis csoport áll össze, aztán a rét nagy része.</li>
    <li><b>Szórás.</b> Növeld a tempók szórását! A küszöb vele arányosan feljebb kerül, és a rend széteshet.</li>
    <li><b>Szétzavarás.</b> Mindenki véletlen fázisba kerül. A küszöb fölött a rend magától visszatér.</li>
  </ol>
  <p class="takeaway"><b>Mi tartozik a könyvhöz?</b>A „Bogár és lámpa” a fejezet egyenlete. A többi gomb a Kuramoto-modell, vagyis kitekintés. Az 53. lap hídja egyik sem.</p>
  <span class="folio">57</span>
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
  <span class="folio">58</span>
</section>
`,4);
}
