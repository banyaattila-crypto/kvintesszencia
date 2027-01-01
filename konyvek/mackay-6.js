'use strict';
/* III. kötet (MacKay): Üzenet a zajban, 6. fejezet: Neurális hálózatok (20 lap: 109–128. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const sig=a=>1/(1+Math.exp(-a));

/* 109. lap: nyitó – a fejezet három pillére */
const hid6=svg('A neurális hálózatok három fő családja: az egyetlen osztályozó neuron, a Hopfield- és Boltzmann-memória, valamint a többrétegű hálók és Gauss-folyamatok',`${doboz(14,452,8,134)}${[['EGY NEURON','Cover: 2 bit/súly',28],['HOPFIELD','emlék = attraktor',176],['MÉLY HÁLÓ / GP','visszaterjesztés',324]].map(([c,t,x],i)=>`<rect x="${x}" y="38" width="128" height="62" rx="4" style="fill:${i===1?'#8c1d1d':'#a87420'};fill-opacity:${i===1?.14:.12};stroke:${i===1?'#8c1d1d':'#856022'};stroke-width:1.4"/>${fl(x+64,64,c,'middle')}${ft(x+64,84,t,'middle')}${i<2?`<path class="fa2" d="M${x+128} 69H${x+146}"/>`:''}`).join('')}${ft(240,126,'Közös alap: minden súlytanulás valószínűségi következtetés (5. fejezet)','middle')}`);

/* 110. lap: egyetlen neuron és szigmoid */
const neuron=(()=>{const X=a=>272+(a+5)*17.5,Y=y=>128-y*88;
 const g=sor(-5,5,80,a=>[a,sig(a)]);
 return svg('Balra egy kétbemenetű neuron felépítése, jobbra a szigmoid aktivációs függvény görbéje',`${doboz(14,219)}${doboz(247,219)}${cim(26,'EGYETLEN NEURON')}${cim(259,'SZIGMOID σ(a)')}${[[46,52,'x₁','w₁'],[46,84,'x₂','w₂'],[46,116,'1','b']].map(([x,y,lbl,w])=>`<circle cx="${x}" cy="${y}" r="11" style="fill:#faf4e6;stroke:#856022;stroke-width:1.3"/>${fl(x,y+4,lbl,'middle')}<path class="fa2" d="M58 ${y}L126 84"/>${ft(88,(y+84)/2-4,w,'middle')}`).join('')}<circle cx="144" cy="84" r="17" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.6"/>${fl(144,88,'Σ','middle')}<path class="fa2" d="M161 84H198"/>${fl(208,88,'y')}${ft(144,116,'a = wᵀx + b','middle')}
 ${teng(262,458,128,134,28,X(0))}${vonal(`M266 ${Y(1)}H454`,K,.8,SZ)}${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${ft(X(0)-5,Y(1)+3,'1','end')}${ft(X(0)-5,Y(.5)+3,'0,5','end')}${ft(458,123,'a','end')}${fl(X(0)+6,36,'σ(a)')}`)})();

/* 111. lap: ÉS (elválasztható) vs XOR (elválaszthatatlan) */
const xorAbra=svg('Balra a lineárisan elválasztható ÉS kapu egyetlen döntési egyenessel, jobbra a kizáró VAGY (XOR), amelyet egyenes nem tud szétválasztani',`${doboz(14,219)}${doboz(247,219)}${cim(26,'ÉS (ELVÁLASZTHATÓ)')}${cim(259,'XOR (NEM LINEÁRIS)')}${teng(44,200,122,128,34,54)}<path d="M98 38L192 114" style="fill:none;stroke:#8c1d1d;stroke-width:2"/>${[[54,122,0],[162,122,0],[54,54,0],[162,54,1]].map(([x,y,on])=>`<circle cx="${x}" cy="${y}" r="5.5" style="fill:${on?'#8c1d1d':'#faf4e6'};stroke:${on?'#8c1d1d':'#856022'};stroke-width:1.8"/>`).join('')}${ft(162,138,'x₁','middle')}${ft(42,58,'x₂','end')}
 ${teng(277,433,122,128,34,287)}${[[287,122,0],[395,122,1],[287,54,1],[395,54,0]].map(([x,y,on])=>`<circle cx="${x}" cy="${y}" r="5.5" style="fill:${on?'#8c1d1d':'#faf4e6'};stroke:${on?'#8c1d1d':'#856022'};stroke-width:1.8"/>`).join('')}<path d="M298 112L384 64" style="fill:none;stroke:#856022;stroke-width:1.2;stroke-dasharray:4 3"/>${ft(341,46,'nincs egyenes','middle')}${ft(395,138,'x₁','middle')}`);

/* 113. lap: Cover-tétel görbéi (K=3, 10, 40) */
const cover=(()=>{const comb=(n,k)=>{if(k<0||k>n)return 0;let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r};
 const frac=(N,K)=>{let s=0;for(let k=0;k<Math.min(K,N);k++)s+=comb(N-1,k);return Math.min(1,2*s/(2**N))};
 const X=r=>56+(r/3.5)*384,Y=p=>130-p*96;
 const mk=K=>{const pts=[];for(let N=1;N<=Math.round(3.5*K);N++)pts.push([N/K,frac(N,K)]);return pts};
 return svg('Cover tétele: az elválasztható címkézések aránya N/K függvényében K=3, 10 és 40 súly esetén, a kapacitás éles határa N = 2K',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(`M${X(2).toFixed(1)} 130V22`,K,1,SZ)}${vonal(ut(mk(3),q=>X(q[0]),q=>Y(q[1])),K,1.4)}${vonal(ut(mk(10),q=>X(q[0]),q=>Y(q[1])),A,2.0)}${vonal(ut(mk(40),q=>X(q[0]),q=>Y(q[1])),V,2.4)}${fl(X(2)+8,42,'határ: N = 2K (2 bit/súly)')}${fl(X(1.35),84,'K = 40','middle')}${[0,1,2,3].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(50,Y(1)+3,'1','end')}${ft(50,Y(.5)+3,'0,5','end')}${ft(458,141,'N / K','end')}${fl(62,25,'T / 2ᴺ')}`)})();

/* 114. lap: MAP (éles) vs Bayes-peremezett (lágyuló) döntési határ */
const bayesHat=svg('Balra az egyetlen MAP súlyvektor éles döntési sávja, jobbra a Bayes-peremezett jóslat, amely az adatoktól távol ellágyul',`${doboz(14,219)}${doboz(247,219)}${cim(26,'MAP (EGYETLEN w)')}${cim(259,'BAYES-PEREMEZÉS')}<path d="M52 126L194 34" style="fill:none;stroke:#8c1d1d;stroke-width:2"/><path d="M40 116L182 24M64 136L206 44" style="fill:none;stroke:#8c1d1d;stroke-width:1;stroke-dasharray:3 2"/>${[[100,66,0],[114,54,0],[136,102,1],[150,90,1]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4" style="fill:${c?'#8c1d1d':'#856022'}"/>`).join('')}${ft(123,141,'távol is ugyanolyan biztos','middle')}
 <path d="M285 126L427 34" style="fill:none;stroke:#8c1d1d;stroke-width:2"/><path d="M262 96Q356 76 410 26M308 136Q364 88 446 66" style="fill:none;stroke:#856022;stroke-width:1.4;stroke-dasharray:4 2"/>${[[333,66,0],[347,54,0],[369,102,1],[383,90,1]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="4" style="fill:${c?'#8c1d1d':'#856022'}"/>`).join('')}${ft(356,141,'távol ellágyul a bizonytalanság','middle')}`);

/* 116. lap: Hopfield energiatáj két völggyel */
const hopfield=(()=>{const X=x=>56+x*368,Y=e=>122-e*78;
 const V2=x=>.62-.34*Math.exp(-(((x-.26)/.13)**2))-.38*Math.exp(-(((x-.74)/.14)**2))+.18*(x-.5)**2;
 const pts=sor(.03,.97,100,x=>[x,V2(x)]);
 return svg('A Hopfield-hálózat energiafelülete két mély völggyel (tárolt emlékek): a sérült állapot minden frissítéssel lefelé gurul',`${doboz(14,452,8,134)}${vonal(ut(pts,q=>X(q[0]),q=>Y(q[1])),V,2.4)}<circle class="fdot" cx="${X(.39).toFixed(1)}" cy="${(Y(V2(.39))-5).toFixed(1)}" r="4.5"/><path class="fa2" d="M${X(.38).toFixed(1)} ${(Y(V2(.39))-12).toFixed(1)}Q${X(.32).toFixed(1)} ${(Y(V2(.34))-12).toFixed(1)} ${X(.28).toFixed(1)} ${(Y(V2(.28))-8).toFixed(1)}"/>${fl(X(.26),126,'emlék 1','middle')}${fl(X(.74),126,'emlék 2','middle')}${fl(X(.50),40,'sérült bemenet → lejtőn gurul','middle')}${ft(240,138,'Minden aszinkron lépésben ΔE = −Δxᵢ · aᵢ ≤ 0','middle')}`)})();

/* 117. lap: Hopfield bithiba K/N függvényében és 0,138 határ */
const hopKap=(()=>{const erfc=z=>{const t=1/(1+.3275911*Math.abs(z)),p=t*(.254829592+t*(-.284496736+t*(1.421413741+t*(-1.453152027+t*1.061405429))));return p*Math.exp(-z*z)};
 const X=r=>56+(r/.30)*384,Y=p=>130-(p/.12)*94;
 const pts=sor(.01,.30,80,r=>[r,.5*erfc(Math.sqrt(1/r)/Math.SQRT2)]);
 return svg('Egyetlen frissítési lépés bithibája a K/N terhelés függvényében, és a 0,138-as kollektív összeomlási határ',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(`M${X(.138).toFixed(1)} 130V22`,K,1.1,SZ)}${vonal(ut(pts,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${fl(X(.138)+6,38,'összeomlás: K / N ≈ 0,138')}${[0,.05,.1,.138,.2,.3].map(v=>ft(X(v),141,String(v).replace('.',','),'middle')).join('')}${ft(50,Y(.1)+3,'10%','end')}${ft(50,Y(.05)+3,'5%','end')}${ft(458,124,'K / N','end')}${fl(62,25,'bithiba')}`)})();

/* 118. lap: Boltzmann-gép hőmérséklet hatása */
const boltz=(()=>{const X=x=>56+x*384,Y=v=>130-v*92;
 const E=x=>.8-1.4*Math.exp(-(((x-.30)/.11)**2))-1.6*Math.exp(-(((x-.70)/.12)**2));
 const mk=T=>{const raw=sor(.02,.98,90,x=>[x,Math.exp(-E(x)/T)]);const m=Math.max(...raw.map(q=>q[1]));return raw.map(([x,v])=>[x,v/m])};
 return svg('Boltzmann-eloszlás alacsony és magas hőmérsékleten: alacsony T-nél a mélyebb völgyben ragad, magas T-nél átjárja az állapotokat',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(mk(.25),q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(ut(mk(1.5),q=>X(q[0]),q=>Y(q[1])),A,2.1,SZ)}${fl(X(.70),32,'alacsony T (éles csúcs)','middle')}${fl(X(.50),72,'magas T (szétterül)','middle')}${ft(458,124,'állapot x','end')}${fl(62,25,'P(x) ∝ e^(−E/T)')}`)})();

/* 120. lap: 2-2-1 XOR többrétegű hálózat és visszaterjesztés */
const mlp=svg('Két rejtett neuronból álló többrétegű hálózat az XOR megoldására, alul a visszafelé terjedő hibajellel',`${doboz(14,452,8,134)}${[[96,48,224,48],[96,48,224,96],[96,96,224,48],[96,96,224,96],[224,48,364,72],[224,96,364,72]].map(([x0,y0,x1,y1])=>`<path d="M${x0+15} ${y0}L${x1-15} ${y1}" style="fill:none;stroke:#856022;stroke-width:1.4"/>`).join('')}${[[96,48,'x₁'],[96,96,'x₂']].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="14" style="fill:#faf4e6;stroke:#856022;stroke-width:1.5"/>${fl(x,y+4,t,'middle')}`).join('')}${[[224,48,'h₁'],[224,96,'h₂']].map(([x,y,t])=>`<circle cx="${x}" cy="${y}" r="14" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.6"/>${fl(x,y+4,t,'middle')}`).join('')}<circle cx="364" cy="72" r="15" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.8"/>${fl(364,76,'y','middle')}<path class="fak" d="M348 118H116"/>${fl(232,134,'visszaterjesztés (δ): láncszabály jobbról balra','middle')}${ft(224,24,'rejtett réteg','middle')}`);

/* 121. lap: Gauss-folyamat 4 ponton bizonytalansági sávval */
const gpAbra=(()=>{const X=x=>56+x*384,Y=y=>130-y*92;
 const mu=x=>.52+.24*Math.sin(7.2*x-1.2);
 const xs=[.14,.34,.62,.86],pts=xs.map(x=>[x,mu(x)]);
 const sd=x=>{const d=Math.min(...xs.map(px=>Math.abs(x-px)));return .015+.22*(1-Math.exp(-((d/.12)**2)))};
 const up=sor(.02,.98,90,x=>[x,Math.min(.98,mu(x)+sd(x))]);
 const lo=sor(.98,.02,90,x=>[x,Math.max(.02,mu(x)-sd(x))]);
 const mid=sor(.02,.98,90,x=>[x,mu(x)]);
 return svg('Egydimenziós Gauss-folyamat négy mérési ponton: a pontoknál a bizonytalansági sáv összeszűkül, közöttük kiszélesedik',`${doboz(14,452,8,134)}<path d="${ut([...up,...lo],q=>X(q[0]),q=>Y(q[1]))}Z" style="fill:#a87420;fill-opacity:.18;stroke:none"/>${teng(48,458,130,136,18,56)}${vonal(ut(mid,q=>X(q[0]),q=>Y(q[1])),V,2.3)}${pts.map(([x,y])=>`<circle class="fdot" cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.8"/>`).join('')}${fl(X(.48),34,'±2σ sáv az adatok között','middle')}${ft(458,124,'x','end')}${fl(62,25,'f(x)')}`)})();

KV.lapok('mackay',String.raw`
<section class="pg chap" data-name="6. fejezet · Neurális hálózatok">
  <p class="kicker">6. fejezet, neurális hálózatok</p>
  <h2>Tanuló gépek és asszociatív memóriák</h2>
  <p class="dropcap">Az 5. fejezetben megismertük, hogyan következtetünk adatokból egy modell paramétereire. A neurális hálózatok ugyanennek a problémának rugalmas, sokparaméteres gépei: egyszerű, összekapcsolt egységekből építenek fel osztályozókat, függvényközelítőket és tartalomcímzett memóriákat.</p>
  <figure class="fig">${hid6}<figcaption>Három nézőpont ugyanarról a világból: döntési határ, energiavölgy és függvényeloszlás.</figcaption></figure>
  <p>Először az egyetlen neuront vizsgáljuk meg alapoktól: hogyan tanul gradiens-ereszkedéssel, mi a pontos információkapacitása (Cover tétele: $2$ bit/súly), és hogyan válik a súlycsillapítás Bayes-priorrá.</p>
  <p>Ezután felépítjük a Hopfield-féle asszociatív memóriát és sztochasztikus rokonát, a Boltzmann-gépet, majd a többrétegű hálók hibavisszaterjesztésétől eljutunk a végtelen széles hálók határértékéig: a Gauss-folyamatokig.</p>
  <span class="folio">109</span>
</section>

<section class="pg chap" data-name="39.1–39.2 · Az egyetlen neuron mint osztályozó">
  <p class="kicker">39.1–39.2, az egyetlen neuron</p>
  <h2>Vonal a térben, esély a kimeneten</h2>
  <p class="dropcap">Egyetlen mesterséges neuron az $\mathbf x=(x_1,\dots,x_I)$ bemenetek súlyozott összegéből képezi az <i>aktivációt</i>, majd a sima <i>szigmoid</i> függvénnyel $(0,1)$ közötti valószínűséggé alakítja:</p>
  <div class="formula">$$a=\sum_{i=1}^I w_i x_i + b,\qquad y(\mathbf x)=\sigma(a)=\frac{1}{1+e^{-a}}$$</div>
  <figure class="fig">${neuron}<figcaption>Az $a=0$ egyenes (általában hipersík) a $y=0{,}5$ döntési határ; a $\mathbf w$ vektor merőleges rá, a hossza pedig az átmenet meredekségét szabja meg.</figcaption></figure>
  <p>Ha a valódi osztálycímke $t_n\in\{0,1\},$ és a neuron $y_n=P(t_n=1\mid\mathbf x^{(n)},\mathbf w)$ esélyt jósol, akkor a negatív log-likelihood pontosan a <i>keresztentrópia</i> hibafüggvény (vö. 2. fejezet):</p>
  <div class="formula">$$G(\mathbf w)=-\sum_{n=1}^N \Bigl[t_n\ln y_n + (1-t_n)\ln(1-y_n)\Bigr]$$</div>
  <p>Ha a neuron biztosan téved ($t_n=1$, $y_n\to 0$), a büntetés végtelenbe nő; ha pontosan jósol, a hiba nulla.</p>
  <span class="folio">110</span>
</section>

<section class="pg chap" data-name="39.3–39.4 · Tanulás, XOR és súlycsillapítás">
  <p class="kicker">39.3–39.4, gradiens és korlátok</p>
  <h2>Gradiens-ereszkedés és a lineáris fal</h2>
  <p class="dropcap">Hogyan hangoljuk a $\mathbf w$ súlyokat, hogy $G(\mathbf w)$ csökkenjen? A szigmoid deriváltja $\sigma'(a)=y(1-y),$ ami pontosan kiejti a keresztentrópia nevezőjét, így a parciális derivált meglepően egyszerű:</p>
  <div class="formula">$$\frac{\partial G}{\partial w_i}=\sum_{n=1}^N (y_n-t_n)\,x_i^{(n)}$$</div>
  <p>Minden tanulási lépésben a hiba $(y_n-t_n)$ irányával ellentétesen mozdítjuk a súlyokat: $\Delta w_i=-\eta\,\frac{\partial G}{\partial w_i}.$</p>
  <figure class="fig">${xorAbra}<figcaption>Egyetlen neuron csak síkkal vágható ketté: az ÉS kaput könnyen megtanulja, az XOR négy sarkát azonban semmilyen egyenessel nem tudja elválasztani.</figcaption></figure>
  <p><b>Túltanulás és súlycsillapítás.</b> Ha az adatok lineárisan elválaszthatók, a keresztentrópia minimumában $\|\mathbf w\|\to\infty,$ mert a neuron végtelenül meredek falat akar húzni. Ennek ellenszere a <i>súlycsillapítás</i> (regularizáció):</p>
  <div class="formula">$$M(\mathbf w)=G(\mathbf w)+\frac{\alpha}{2}\sum_i w_i^2$$</div>
  <p>A plusz tag minden lépésben kissé a nulla felé húzza a súlyokat, és fékezi a túlmagabiztos illeszkedést.</p>
  <span class="folio">111</span>
</section>

<section class="pg chap" data-name="39 · Kidolgozott feladatok">
  <p class="kicker">39, kidolgozott feladatok</p>
  <h2>Egy neuron lépése és az XOR cáfolata</h2>
  <ol class="steps">
    <li><b>Egy 2D neuron súlyai $\mathbf w=(1,\;-1),$ $b=0.$ Két adatpont: $\mathbf x^{(1)}=(2,\;1),$ $t_1=1$ és $\mathbf x^{(2)}=(0,\;1),$ $t_2=0.$ Számold ki a kimeneteket, a keresztentrópiát, a gradienst és $\eta=1$ lépés után az új súlyokat.</b>
      <br><i>1. lépés (kimenetek):</i> $a_1=2-1=1\implies y_1=\sigma(1)=0{,}7311.$ $a_2=0-1=-1\implies y_2=\sigma(-1)=0{,}2689.$
      <br><i>2. lépés (hiba és gradiens):</i> $G=-\ln(0{,}7311)-\ln(1-0{,}2689)=0{,}6265.$ A gradiens: $\frac{\partial G}{\partial w_1}=(0{,}7311-1)\cdot 2+(0{,}2689-0)\cdot 0=-0{,}5379;$ $\frac{\partial G}{\partial w_2}=(-0{,}2689)\cdot 1+0{,}2689\cdot 1=0;$ $\frac{\partial G}{\partial b}=0.$
      <br><i>3. lépés (frissítés):</i> $\eta=1$-gyel $w_1^{\text{új}}=1-(-0{,}5379)=1{,}54,$ $w_2^{\text{új}}=-1{,}00,$ $b^{\text{új}}=0.$</li>
    <li><b>Bizonyítsd be, hogy egyetlen küszöbneuron ($w_1 x_1+w_2 x_2+b\gt 0$) nem valósíthatja meg az XOR kaput.</b>
      <br><i>1. lépés (négy feltétel):</i> $(0,0)\to 0\implies b\le 0;$ $(1,1)\to 0\implies w_1+w_2+b\le 0;$ $(1,0)\to 1\implies w_1+b\gt 0;$ $(0,1)\to 1\implies w_2+b\gt 0.$
      <br><i>2. lépés (ellentmondás):</i> Az utóbbi kettő összege $w_1+w_2+2b\gt 0,$ az első kettő összege viszont $w_1+w_2+2b\le 0:$ lehetetlen.</li>
  </ol>
  <span class="folio">112</span>
</section>

<section class="pg chap" data-name="40 · Egyetlen neuron kapacitása (Cover tétele)">
  <p class="kicker">40, információkapacitás</p>
  <h2>Cover tétele: két bit súlyonként</h2>
  <p class="dropcap">Hány véletlenszerűen címkézett adatpontot képes hibátlanul megjegyezni egy $K$ súlyú (pl. $K-1$ bemenet + $1$ eltolás) küszöbneuron? A $2^N$ lehetséges bináris címkézésből pontosan $T(N,K)$ darab választható el hipersíkkal:</p>
  <div class="formula">$$T(N,K)=2\sum_{k=0}^{K-1}\binom{N-1}{k}$$</div>
  <figure class="fig">${cover}<figcaption>Nagy $K$-nál az elválaszthatóság esélye lépcsőfüggvénnyé élesedik: $N\lt 2K$-nál majdnem minden címkézés megtanulható, $N\gt 2K$-nál szinte egyik sem.</figcaption></figure>
  <p><b>A $N=2K$ szimmetria.</b> Ha $N=2K,$ a Pascal-háromszög $(2K-1)$-edik sorának pontosan a felét összegezzük ($\sum_{k=0}^{K-1}\binom{2K-1}{k}=2^{2K-2}$), tehát $T(2K,K)/2^{2K}=1/2$ minden $K$-ra pontosan.</p>
  <p>Nagy $K$ esetén a binomiális eloszlás a közepére összpontosul, így éles fázisátmenet alakul ki $N=2K$-nál. Információelméleti nyelven egyetlen neuron kapacitása pontról pontra pontosan <i>$2$ bit súlyonként</i>: ha egy feladatban $N\lt 2K$ pontod van, a sikeres tanulás még semmit nem mond az általánosításról.</p>
  <span class="folio">113</span>
</section>

<section class="pg chap" data-name="41 · A tanulás mint Bayes-következtetés">
  <p class="kicker">41, Bayes-féle neurális hálók</p>
  <h2>A súlycsillapítás igazi arca</h2>
  <p class="dropcap">A 111. lapon bevezettük az $M(\mathbf w)=G(\mathbf w)+\frac{\alpha}{2}\|\mathbf w\|^2$ regularizált hibát. Az 5. fejezet után azonnal felismerjük, mi ez valójában: a súlyok log-poszteriorjának ellentettje egy nulla közepű, $\sigma_w^2=1/\alpha$ varianciájú Gauss-priorral:</p>
  <div class="formula">$$P(\mathbf w\mid D,\alpha)\propto P(D\mid\mathbf w)\,P(\mathbf w\mid\alpha)=\exp\!\bigl(-G(\mathbf w)-\tfrac{\alpha}{2}\|\mathbf w\|^2\bigr)$$</div>
  <figure class="fig">${bayesHat}<figcaption>Ha csak a legvalószínűbb $\mathbf w_{\text{MP}}$ súlyt használjuk, az adatoktól messze is túl magabiztos a jóslat. A poszterioron való peremezés automatikusan jelzi a bizonytalanságot.</figcaption></figure>
  <p><b>MAP helyett peremezés.</b> Az $M(\mathbf w)$ minimalizálása csak egyetlen csúcsértéket ($\mathbf w_{\text{MP}}$) ad. A valódi Bayes-előrejelzés minden valószínű súlyvektor jóslatát átlagolja:</p>
  <div class="formula">$$P(t=1\mid\mathbf x,D)=\int \sigma(\mathbf w^T\mathbf x+b)\,P(\mathbf w\mid D)\,d\mathbf w$$</div>
  <p>Ahol sok adat van, a poszterior szűk, így a jóslat éles marad. Ahol viszont nincsenek tanulópontok, a sokféle még megengedett döntési egyenes kioltja egymást, és az előrejelzés óvatosan $0{,}5$ felé lágyul.</p>
  <span class="folio">114</span>
</section>

<section class="pg chap" data-name="40–41 · Kidolgozott feladatok">
  <p class="kicker">40–41, kidolgozott feladatok</p>
  <h2>Cover-határ és regularizált egyensúly</h2>
  <ol class="steps">
    <li><b>Egy 2D neuronnak $K=3$ paramétere van ($w_1,w_2,b$). Számold ki Cover képletével a $T(N,3)/2^N$ elválaszthatósági arányt $N=3,\;4,\;5,\;6,\;7$ általános helyzetű pontra.</b>
      <br><i>1. lépés ($N=3,4,5$):</i> $N=3$: $2(1+2+1)=8\to 8/8=1{,}000.$ $N=4$: $2(1+3+3)=14\to 14/16=0{,}875.$ $N=5$: $2(1+4+6)=22\to 22/32=0{,}688.$
      <br><i>2. lépés ($N=6=2K$ és $N=7$):</i> $N=6$: $2(1+5+10)=32\to 32/64=0{,}500$ (pontosan a fele). $N=7$: $2(1+6+15)=44\to 44/128=0{,}344.$</li>
    <li><b>Egy egydimenziós súly hibafüggvénye $G(w)=\frac12(w-4)^2,$ a súlycsillapítás $\alpha=1.$ Mi a ML és a MAP becslés, és mekkora prior szórásnak felel meg $\alpha=1$?</b>
      <br><i>1. lépés (ML és MAP):</i> $G'(w)=w-4=0\implies w_{\text{ML}}=4.$ A regularizált $M(w)=\frac12(w-4)^2+\frac12 w^2$ deriváltja $(w-4)+w=0\implies w_{\text{MP}}=2{,}0.$
      <br><i>2. lépés (prior szórás):</i> Mivel $\frac{\alpha}{2}w^2=\frac{w^2}{2\sigma_w^2},$ az $\alpha=1$ pontosan $\sigma_w=1/\sqrt\alpha=1{,}0$ szórású Gauss-priort jelent.</li>
  </ol>
  <span class="folio">115</span>
</section>

<section class="pg chap" data-name="42.1–42.4 · A Hopfield-hálózat">
  <p class="kicker">42.1–42.4, asszociatív memória</p>
  <h2>Emlékezés mint attraktor</h2>
  <p class="dropcap">Hogyan tároljunk $K$ darab $N$ bites emléket ($\mathbf x^{(m)}\in\{-1,+1\}^N$) úgy, hogy egy zajos vagy hiányos töredékből magától előugorjon a teljes kép? A <i>Hopfield-hálózat</i> $N$ kölcsönösen összekötött bináris neuronból áll, szimmetrikus <i>Hebb-súlyokkal</i> ($w_{ii}=0$):</p>
  <div class="formula">$$w_{ij}=\sum_{m=1}^K x_i^{(m)} x_j^{(m)}\qquad (i\ne j)$$</div>
  <p>Visszahíváskor egyenként (aszinkron módon) frissítjük a neuronokat a szomszédok szavazata szerint: $a_i=\sum_j w_{ij} x_j,$ és $x_i\leftarrow\operatorname{sgn}(a_i).$</p>
  <figure class="fig">${hopfield}<figcaption>Minden tárolt emlék egy energiavölgy alján ül. A sérült minta beleesik a legközelebbi völgy vonzási tartományába, és hibátlanul visszagurul az emlékbe.</figcaption></figure>
  <p><b>A Ljapunov-energiafüggvény.</b> Definiáljuk a hálózat energiáját:</p>
  <div class="formula">$$E(\mathbf x)=-\frac12\sum_{i,j} w_{ij} x_i x_j$$</div>
  <p>Ha az $i$-edik neuron értéke $\Delta x_i$-vel változik ($-1\to +1$ csak $a_i\gt 0$-nál, $+1\to -1$ csak $a_i\lt 0$-nál), akkor $\Delta E=-\Delta x_i\,a_i\lt 0.$ Mivel az állapotok száma véges, a hálózat nem körözhet örökké: garantáltan megáll egy lokális energia-minimumban (attraktorban, vö. V. kötet).</p>
  <span class="folio">116</span>
</section>

<section class="pg chap" data-name="42.7 · A Hopfield-hálózat kapacitása">
  <p class="kicker">42.7, memóriakapacitás</p>
  <h2>Hány emlék fér el összeomlás nélkül?</h2>
  <p class="dropcap">Ha túl sok emléket adunk össze a Hebb-szabállyal, a különböző minták összevesznek a súlyokon, és a völgyek összemosódnak. Tegyük fel, hogy $K$ független, véletlen $\pm 1$ emléket tárolunk $N$ neuronon, és elindítjuk a hálózatot az $1$. emlékből ($\mathbf x=\mathbf x^{(1)}$).</p>
  <p>Az $i$-edik neuron aktivációja két részre bomlik: a kívánt <i>jelre</i> és a többi $K-1$ emlék <i>keresztzajára</i>:</p>
  <div class="formula">$$a_i=(N-1)\,x_i^{(1)}+\underbrace{\sum_{m=2}^K x_i^{(m)}\sum_{j\ne i} x_j^{(m)}x_j^{(1)}}_{\text{zaj }\sim\;\mathcal N(0,\,(K-1)(N-1))}$$</div>
  <figure class="fig">${hopKap}<figcaption>Amíg $K/N\lt 0{,}138,$ a hálózat stabilan megtartja az emlékeket (legfeljebb $1\text{–}2\%$ bithibával). A küszöb felett a memória hirtelen összeomlik.</figcaption></figure>
  <p>Egyetlen bit akkor fordul el tévesen, ha a zaj nagyobb a jelnél, ennek esélye $\Phi\!\bigl(-\sqrt{N/K}\bigr).$ Ha $K=0{,}10\,N,$ ez még alig $0{,}08\%.$ Ám az elromlott bitek a következő lépésben tovább rontják a többieket; a statisztikus fizika (Amit–Gutfreund–Sompolinsky) pontos eredménye, hogy az éles összeomlási határ:</p>
  <div class="formula">$$K_{\max}\approx 0{,}138\,N$$</div>
  <p>Ha a legkisebb bithibát sem tűrjük meg ($p_b\ll 1/N$), akkor még szigorúbb a korlát: $K\lesssim N/(4\ln N).$</p>
  <span class="folio">117</span>
</section>

<section class="pg chap" data-name="43 · A Boltzmann-gép">
  <p class="kicker">43, sztochasztikus hálózatok</p>
  <h2>Hőmérséklet a hálózatban: a Boltzmann-gép</h2>
  <p class="dropcap">A Hopfield-hálózat determinisztikus: ha beleesik egy hamis, sekély mellékvölgybe, örökre ott ragad. A <i>Boltzmann-gép</i> úgy szabadítja ki, hogy hőmérsékletet ($T$) ad a frissítéshez: az $i$-edik neuron nem éles lépcsővel, hanem szigmoid eséllyel kapcsol be:</p>
  <div class="formula">$$P(x_i=+1\mid\mathbf x_{-i})=\frac{1}{1+\exp(-2a_i/T)}$$</div>
  <figure class="fig">${boltz}<figcaption>Alacsony hőmérsékleten ($T\to 0$) visszakapjuk a Hopfield-szabályt; mérsékelt hőmérsékleten a hálózat átugorhatja az energiagátakat és eléri a globális egyensúlyt.</figcaption></figure>
  <p>Ez pontosan az 5. fejezet (98. lap) <i>Gibbs-mintavétele</i>, amelynek stacionárius eloszlása az I. kötetből (Schroeder) ismert <i>Boltzmann-eloszlás</i>: $P(\mathbf x)=\frac1Z e^{-E(\mathbf x)/T}.$</p>
  <p><b>Ébren–alvó tanulás.</b> Ha a hálózatnak rejtett neuronjai is vannak, és egy adott adat-eloszlást akar megtanulni, a log-likelihood gradiense két egyszerű átlag különbsége:</p>
  <div class="formula">$$\frac{\partial\ln P}{\partial w_{ij}}\propto \langle x_i x_j\rangle_{\text{adat}}-\langle x_i x_j\rangle_{\text{modell}}$$</div>
  <p>Előbb rögzítjük az adatot („ébren” fázis), majd szabadon hagyjuk álmodni a hálózatot („alvó” fázis), és a kettő korrelációjának különbségével hangoljuk a súlyokat.</p>
  <span class="folio">118</span>
</section>

<section class="pg chap" data-name="42 · Kidolgozott feladatok">
  <p class="kicker">42, kidolgozott feladatok</p>
  <h2>Hopfield-energia és memóriakorlát</h2>
  <ol class="steps">
    <li><b>Egy $4$ neuronos Hopfield-hálózat az $\mathbf x^{(1)}=(+1,+1,-1,-1)$ emléket tárolja. Add meg a $W$ súlymátrixot, számold ki a hibás $\mathbf x=(-1,+1,-1,-1)$ állapot energiáját, és kövesd az $1$. neuron javítását.</b>
      <br><i>1. lépés (Hebb-súlyok):</i> $w_{ij}=x_i^{(1)}x_j^{(1)}$ ($w_{ii}=0$): $w_{12}=w_{34}=+1,$ minden kereszt-súly ($1\text{–}3,1\text{–}4,2\text{–}3,2\text{–}4$) $-1.$
      <br><i>2. lépés (hiba és frissítés):</i> A sérült $\mathbf x$-ben $a_1=w_{12}(+1)+w_{13}(-1)+w_{14}(-1)=1+1+1=+3\gt 0,$ tehát $x_1$ átbillen $-1\to +1$-re ($\Delta x_1=+2$), és visszaáll az emlék.
      <br><i>3. lépés (energiacsökkenés):</i> A hibás állapotban $E=0,$ a kijavított emlékben $E=-6.$ A képlet igazolja: $\Delta E=-\Delta x_1\,a_1=-2\cdot 3=-6.$</li>
    <li><b>Egy $N=1000$ neuronos Hopfield-hálózat hány véletlen emléket tud tárolni (a) a $0{,}138\,N$ összeomlási határig, illetve (b) hibamentesen ($N/(4\ln N)$)? Mekkora a kezdeti bithiba $K=100$ emléknél?</b>
      <br><i>1. lépés (korlátok):</i> Összeomlási határ $K_{\max}\approx 0{,}138\cdot 1000=138$ emlék; hibamentes korlát $1000/(4\ln 1000)\approx 36$ emlék.
      <br><i>2. lépés (bithiba $K=100$-nál):</i> $\Phi(-\sqrt{1000/100})=\Phi(-3{,}162)\approx 0{,}078\%,$ azaz ezerből átlagosan kevesebb mint egy bit hibázik.</li>
  </ol>
  <span class="folio">119</span>
</section>

<section class="pg chap" data-name="44 · Többrétegű hálók és visszaterjesztés">
  <p class="kicker">44, mélyebb architektúrák</p>
  <h2>Rejtett rétegek és a hibavisszaterjesztés</h2>
  <p class="dropcap">A 111. lapon láttuk, hogy egyetlen neuron nem bír az XOR kapuval. Mihelyt egy <i>rejtett réteget</i> iktatunk be a bemenet és a kimenet közé, a hálózat előbb új, nemlineáris jellemzőket képez, amelyeken a kimeneti neuron már könnyedén húz egyenest.</p>
  <figure class="fig">${mlp}<figcaption>Előre irányban az aktivációk futnak a bemenettől a kimenetig; hátrafelé a láncszabály szétosztja a hibát az összes köztes súly között.</figcaption></figure>
  <p><b>A visszaterjesztés (backpropagation).</b> Honnan tudja egy rejtett $j$ neuron, merre mozdítsa a súlyait, ha nincs közvetlen céltáblája? A kimeneti réteg $\delta_k=\frac{\partial E}{\partial a_k}$ hibajelét egyszerűen visszaküldjük a súlyokon a láncszabállyal:</p>
  <div class="formula">$$\delta_j=\phi'(a_j)\sum_k w_{kj}\,\delta_k,\qquad \frac{\partial E}{\partial w_{ji}}=\delta_j\,x_i$$</div>
  <p>Ez pontosan a 4. fejezet üzenetátadásának differenciálható változata: egyetlen előre és egyetlen hátra futással <i>minden</i> súly pontos deriváltja kiszámolható, függetlenül attól, hogy tíz vagy tízmilliárd súly van a hálózatban.</p>
  <span class="folio">120</span>
</section>

<section class="pg chap" data-name="45 · Gauss-folyamatok">
  <p class="kicker">45, végtelen széles hálók</p>
  <h2>Amikor a rejtett réteg végtelen széles lesz</h2>
  <p class="dropcap">Mi történik egy egy rejtett rétegű Bayes-neurális hálóval (Gauss-priorral a súlyokon), ha a rejtett neuronok számát $H\to\infty$-be növeljük? Radford Neal és David MacKay felismerése szerint a kimenet a centrális határeloszlás miatt <i>Gauss-folyamattá</i> válik.</p>
  <figure class="fig">${gpAbra}<figcaption>A Gauss-folyamat közvetlenül függvények felett ad valószínűségi eloszlást: a mért pontoknál összezsugorodik a sáv, az ismeretlen közökben kinyílik.</figcaption></figure>
  <p><b>Paraméterek helyett kovariancia-mag.</b> Nem kell többé millió súlyt tárolni: a modellt egyetlen $k(x,x')$ <i>kovariancia-függvény</i> írja le (pl. négyzetes exponenciális $k(x,x')=\exp(-\frac{(x-x')^2}{2\ell^2})$), amely megmondja, mennyire mozog együtt a függvény két közeli pontban.</p>
  <p>Az $N$ mérési pont $C_{nm}=k(x_n,x_m)+\sigma_n^2\delta_{nm}$ kovarianciamátrixából egy új $x^*$ pontra zárt képlettel adódik a pontos Bayes-átlag és bizonytalanság:</p>
  <div class="formula">$$\hat y(x^*)=\mathbf k^T C^{-1}\mathbf t,\qquad \sigma^2(x^*)=k(x^*,x^*)-\mathbf k^T C^{-1}\mathbf k$$</div>
  <p>Nincs lokális minimum, nincs súly-túltanulás: cserébe a $C^{-1}$ inverz $O(N^3)$ műveletet kér, így közepes adathalmazokon páratlanul pontos.</p>
  <span class="folio">121</span>
</section>

<section class="pg chap" data-name="44–45 · Kidolgozott feladatok">
  <p class="kicker">44–45, kidolgozott feladatok</p>
  <h2>XOR háló és egy visszaterjesztési lépés</h2>
  <ol class="steps">
    <li><b>Ellenőrizd a $2$ rejtett lépcsőneuronnal felépített XOR háló működését minden bemenetre: $h_1=\Theta(x_1+x_2-0{,}5)$ (VAGY), $h_2=\Theta(x_1+x_2-1{,}5)$ (ÉS), $y=\Theta(h_1-2h_2-0{,}5).$</b>
      <br><i>1. lépés ($(0,0)$ és $(1,1)$):</i> $(0,0)\implies h_1=0,h_2=0\implies y=\Theta(-0{,}5)=0.$ $(1,1)\implies h_1=1,h_2=1\implies y=\Theta(1-2-0{,}5)=0.$
      <br><i>2. lépés ($(1,0)$ és $(0,1)$):</i> Mindkettőnél $x_1+x_2=1,$ így $h_1=1,h_2=0\implies y=\Theta(1-0-0{,}5)=1.$ A négy kimenet pontosan $0,1,1,0.$</li>
    <li><b>Egy 1–1–1 hálóban $x=2,$ $w_1=0{,}5,$ rejtett $h=\sigma(w_1 x),$ kimenet $y=w_2 h$ ($w_2=1$), cél $t=1,$ hiba $E=\frac12(y-t)^2.$ Számold ki $\frac{\partial E}{\partial w_2}$-t és $\frac{\partial E}{\partial w_1}$-et visszaterjesztéssel.</b>
      <br><i>1. lépés (előre):</i> $a_1=0{,}5\cdot 2=1\implies h=\sigma(1)=0{,}7311,$ $y=0{,}7311,$ $E=\frac12(0{,}7311-1)^2=0{,}0362.$
      <br><i>2. lépés (vissza):</i> $\delta_2=y-t=-0{,}2689\implies \frac{\partial E}{\partial w_2}=\delta_2 h=-0{,}1966.$ A rejtett hibajel $\delta_1=h(1-h)\,w_2\,\delta_2=0{,}1966\cdot(-0{,}2689)=-0{,}0529,$ így $\frac{\partial E}{\partial w_1}=\delta_1 x=-0{,}1058.$</li>
  </ol>
  <span class="folio">122</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Modern Hopfield és Transformer">
  <p class="kicker">mérnöki kitérő, modern mély tanulás</p>
  <h2>A Hopfield-hálótól a figyelem-rétegig</h2>
  <p class="dropcap">MacKay könyve két évtizeddel a nagy nyelvi modellek előtt jelent meg, a fejezet két alapötlete mégis változatlanul ott dobog a mai AI-rendszerek közepében.</p>
  <p><b>Modern Hopfield-hálók és a Transformer-figyelem.</b> A klasszikus Hopfield-hálózat négyzetes energiája csak $0{,}138\,N$ emléket bír el. Ha az energiában a skalárszorzatokat exponenciálisan súlyozzuk (folytonos állapotú modern Hopfield-háló), a kapacitás exponenciálisan nő, az egylépéses frissítési szabálya pedig pontosan a Transformer architektúra <i>softmax-figyelem</i> (attention) képlete: a lekérdezés úgy húzza elő a tárolt kulcs–érték memóriát, ahogy a sérült kép találja meg az energiavölgyet.</p>
  <p><b>Súlycsillapítás a nagy modellekben.</b> A 114. lapon levezetett Gauss-prior ($\frac{\alpha}{2}\|\mathbf w\|^2$) ma <i>weight decay</i> (pl. AdamW) néven szinte minden mély tanulási tréning alapbeállítása: a paraméterek növekedését fékezve tartja kordában a túltanulást.</p>
  <p class="takeaway"><b>Régi matematika, mai motor</b>A keresztentrópia, a visszaterjesztés, a súlycsillapítás és az asszociatív memória egyetlen, harminc éve töretlen vonalon jutott el a mai mély hálókig.</p>
  <span class="folio">123</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Egy 8 bites felismerő négy nézőpontból">
  <p class="kicker">6. fejezet, összekötő feladat</p>
  <h2>Négy kérdés egy kis neurális rendszerről</h2>
  <p class="dropcap">Egy $8$ bináris bemenetű egyszerű felismerőt és egy $8\times 8$-as ($N=64$) memóriahálót tervezünk. Számold ki a fejezet négy kulcsértékét.</p>
  <ol class="steps">
    <li><b>Cover-kapacitás (113. lap).</b> Egyetlen $8$ bemenetű neuronnak az eltolással együtt $K=9$ paramétere van. Hány véletlenül címkézett mintát tud $50\%$ eséllyel hibátlanul szétválasztani? Pontosan $N=2K=18$ mintát.</li>
    <li><b>Bayes-prior (114. lap).</b> Ha $\alpha=0{,}25$ súlycsillapítást állítunk be a tanításhoz, mekkora $\sigma_w$ szórású Gauss-priornak felel ez meg? Mivel $\sigma_w=1/\sqrt\alpha,$ a prior szórása $\sigma_w=1/\sqrt{0{,}25}=2{,}0.$</li>
    <li><b>Hopfield-kapacitás (117. lap).</b> Egy $8\times 8$-as ($N=64$ neuronos) Hopfield-rács legfeljebb hány véletlen képet bír el összeomlás nélkül? $K_{\max}\approx 0{,}138\cdot 64\approx 8{,}8,$ tehát legfeljebb $8\text{–}9$ képet.</li>
    <li><b>Nemlinearitás (120. lap).</b> Ha a $8$ bemenet paritását (páros vagy páratlan sok $1$-es) kell felismerni, elég-e az egyetlen neuron? Nem: a paritás az XOR általánosítása, ezért mindenképp rejtett rétegre van szükség.</li>
  </ol>
  <span class="folio">124</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 6. fejezet">
  <p class="kicker">6. fejezet, áttekintő</p>
  <h2>A neurális hálózatok törvényei</h2>
  <p class="dropcap">Az egyetlen neurontól a végtelen széles Gauss-folyamatig tartó ív összefoglalása.</p>
  <table class="mtab">
    <tr><th>Modell</th><th>Kulcsképlet</th><th>Fő korlát / elv</th></tr>
    <tr><td>Egy neuron</td><td>$y=\sigma(\mathbf w^T\mathbf x+b)$</td><td>lineáris határ, nincs XOR</td></tr>
    <tr><td>Cover-tétel</td><td>$N_{\max}=2K$</td><td>$2$ bit/súly kapacitás</td></tr>
    <tr><td>Bayes-tanulás</td><td>$G(\mathbf w)+\frac{\alpha}{2}\|\mathbf w\|^2$</td><td>súlycsillapítás = prior</td></tr>
    <tr><td>Hopfield</td><td>$E=-\frac12\sum w_{ij}x_i x_j$</td><td>attraktor, $K\lesssim 0{,}138N$</td></tr>
    <tr><td>Visszaterjesztés</td><td>$\delta_j=\phi'(a_j)\sum w_{kj}\delta_k$</td><td>láncszabály visszafelé</td></tr>
    <tr><td>Gauss-folyamat</td><td>$\hat y=\mathbf k^T C^{-1}\mathbf t$</td><td>$H\to\infty$ zárt alak</td></tr>
  </table>
  <p><b>Hová tovább?</b> A záró, 7. fejezetben összefonódik az egész könyv: a 4. és 5. fejezet faktorgráfos üzenetátadásával felépítjük a Shannon-határt megközelítő <i>ritka gráfos kódokat</i> (LDPC, turbó és digitális szökőkút).</p>
  <span class="folio">125</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 6. fejezet">
  <p class="kicker">6. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Egyetlen neuron és Cover-határ.</b> A keresztentrópia gradiense egyszerű, de egyetlen neuron csak lineárisan választhat el, és kapacitása $2$ bit/súly.</li>
    <li><b>Tanulás mint következtetés.</b> A súlycsillapítás Gauss-prior; a peremezés az adatoktól távol ellágyítja a túl magabiztos döntési határt.</li>
    <li><b>Hopfield és Boltzmann.</b> A Hebb-súlyokkal a hálózat energiája monoton csökken a tárolt emlékek felé ($K_{\max}\approx 0{,}138\,N$); hőmérséklettel a Boltzmann-gép sztochasztikusan járja be a völgyeket.</li>
    <li><b>Mély hálók és Gauss-folyamatok.</b> A rejtett rétegek megoldják az XOR-t, a visszaterjesztés hatékonyan számol gradienst, a végtelen széles határérték pedig zárt alakú Gauss-folyamatot ad.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Miért nő meg drasztikusan a túltanulás veszélye, ha $K=100$ súlyú neuront csak $N=50$ adatponton tanítasz?</li>
      <li>A Hopfield-hálózatban miért szükséges a szimmetria ($w_{ij}=w_{ji}$) és a nulla főátló ($w_{ii}=0$) az energia szigorú csökkenéséhez?</li>
      <li>Miért mondjuk, hogy a Gauss-folyamat „tudja, mit nem tud”?</li>
    </ol>
  </div>
  <span class="folio">126</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (6. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra egy $7\times 7$-es ($N=49$ neuronos) Hopfield-rácsot látsz, amelynek bármely pixelére rákattinthatsz. Jobbra fent a Ljapunov-energia $E(t)$ esése, alatta pedig a tárolt emlékekhez mért átfedés látszik.</p>
  <ol class="steps">
    <li><b>Kattints a <i>Zaj hozzáad</i>, majd a <i>Helyreállít</i> gombra</b> $K=3$ emlék (<code>H</code>, <code>O</code>, <code>X</code>) és $20\%$ zaj mellett. A sérült betű néhány aszinkron frissítés alatt visszaugrik a hibátlan emlékbe, miközben az energia $E(t)$ monoton zuhan.</li>
    <li><b>Kattintgass bele a pixelekbe kézzel is,</b> torzíts el egy egész sort vagy sarkot, majd indítsd el a helyreállítást: a hálózat a legközelebbi völgybe gurul.</li>
    <li><b>Told fel a <i>zajszint</i> csúszkát $40\text{–}45\%$-ra.</b> Ha túl sok bit fordul át, a minta átbillenhet egy másik emlék (vagy annak negatívja) völgyébe.</li>
    <li><b>Növeld a <i>tárolt emlékek (K)</i> csúszkát $3$-ról $7\text{–}8$-ra.</b> A $0{,}138\cdot 49\approx 7$ kapacitáshatár közelében a völgyek összemosódnak, és a hálózat már nem találja meg tisztán az eredeti betűt.</li>
  </ol>
  <p class="takeaway"><b>Látható energia</b>A jobb felső görbe sosem emelkedhet helyreállítás közben: minden egyes bitfordítás pontosan lejjebb tolja a rendszert az energiatájon.</p>
  <span class="folio">127</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A Hopfield-emlékezet">
  <div class="demo-head"><h3>A Hopfield-emlékezet</h3><span>7×7 asszociatív memória és Ljapunov-energia</span></div>
  <div class="demo" data-demo="mackay-f">
    <div class="dcv"><canvas aria-label="Balra 7x7 kattintható Hopfield-rács, jobbra az E(t) Ljapunov-energia görbe és a tárolt emlékekkel való átfedések"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Hopfield minták és műveletek">
        <button class="chip on" type="button" data-pat="0">Minta: H</button>
        <button class="chip" type="button" data-pat="1">Minta: O</button>
        <button class="chip" type="button" data-pat="2">Minta: X</button>
        <button class="chip" type="button" data-noise>Zaj hozzáad</button>
        <button class="chip" type="button" data-recall>Helyreállít</button>
      </div>
      <div class="rowc"><label for="mk6-z">zajszint</label><input id="mk6-z" type="range" data-k="z" min="0" max="45" step="5" value="20"><span class="val" data-v="z">20%</span></div>
      <div class="rowc"><label for="mk6-k">tárolt emlékek (K)</label><input id="mk6-k" type="range" data-k="k" min="1" max="8" step="1" value="3"><span class="val" data-v="k">3</span></div>
      <div class="readout"><span>emlékek K: <b data-mk>—</b></span><span>energia E: <b data-en>—</b></span><span>átfedés: <b data-ov>—</b></span><span>határ: <b data-lim>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Kattints bármely pixelre a rácsban a kézi torzításhoz, majd nézd meg, hogyan csökken E(t) helyreállításkor.</p>
  <span class="folio">128</span>
</section>
`,6);
}
