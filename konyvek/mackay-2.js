'use strict';
/* III. kötet (MacKay): Üzenet a zajban, 2. fejezet: Adattömörítés (20 lap: 27–46. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{ut,V,A,K,vonal,doboz,sor,fix}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;
const H2=p=>p<=0||p>=1?0:-(p*Math.log2(p)+(1-p)*Math.log2(1-p));

/* 27. lap: nyitó – miért zsugorítható egy fájl? */
const nyito=svg('Nyers, ismétlődő bitfolyamból a tömörítő rövidebb bitfolyamot készít, de a Shannon-entrópia alá nem mehet',`${doboz(14,452,8,134)}<rect x="28" y="38" width="134" height="62" rx="4" class="fpanel"/><rect x="196" y="38" width="88" height="62" rx="4" style="fill:#a87420;fill-opacity:.14;stroke:#856022;stroke-width:1.4"/><rect x="318" y="38" width="134" height="62" rx="4" style="fill:#8c1d1d;fill-opacity:.11;stroke:#8c1d1d;stroke-width:1.4"/><path class="fa2" d="M162 69H192"/><path class="fa1" d="M284 69H314"/>${cim(46,'NYERS ADAT')}${cim(208,'TÖMÖRÍTŐ')}${cim(344,'KÓDSZÓ')}${fl(95,68,'0001000000…','middle')}${ft(95,88,'1000 bit (p₁ = 0,1)','middle')}${fl(240,72,'H₂ = 0,469','middle')}${fl(385,68,'469 bit','middle')}${ft(385,88,'veszteségmentes határ','middle')}${ft(240,126,'Meddig tömöríthető egy forrás, és hogyan érhető el ez a határ a gyakorlatban?','middle')}`);

/* 28. lap: 12 golyó és kétkarú mérleg (6 vs 6, 4 vs 4, 3 vs 3 entrópiája) */
const merleg=(()=>{const X=k=>280+k*32,Y=h=>130-h*54;
 const pts=[[6,1.0],[5,1.4834],[4,Math.log2(3)],[3,1.5],[2,1.2516]];
 const bars=pts.map(([k,h])=>`<rect x="${(272+(6-k)*36).toFixed(1)}" y="${Y(h).toFixed(1)}" width="22" height="${(130-Y(h)).toFixed(1)}" rx="2" style="fill:${k===4?'#8c1d1d':'#a87420'};fill-opacity:.78"/>${ft((283+(6-k)*36).toFixed(1),141,k+'–'+k,'middle')}`).join('');
 return svg('Balra a kétkarú mérleg négy-négy golyóval, jobbra az első mérés információtartalma a serpenyőkbe tett golyók számának függvényében',`${doboz(14,219)}${doboz(247,219)}${cim(26,'NÉGY A NÉGY ELLEN')}${cim(259,'ELSŐ MÉRÉS ENTRÓPIÁJA')}<path d="M123 122V56M58 66L188 66M106 122H140" style="stroke:#3a2c1c;stroke-width:2"/><path d="M44 86H74M172 86H202M58 66L48 86M58 66L68 86M188 66L178 86M188 66L198 86" style="stroke:#74531f;stroke-width:1.2"/>${[49,56,63,70].map(x=>`<circle cx="${x}" cy="81" r="3" fill="#8c1d1d"/>`).join('')}${[177,184,191,198].map(x=>`<circle cx="${x}" cy="81" r="3" fill="#8c1d1d"/>`).join('')}${[104,116,128,140].map(x=>`<circle cx="${x}" cy="112" r="3" fill="#a87420"/>`).join('')}${ft(123,46,'bal · egyensúly · jobb','middle')}${ft(123,134,'8 · 8 · 8 maradék eset','middle')}
 ${teng(260,458,130,136,30,264)}${bars}${vonal(`M264 ${Y(Math.log2(3)).toFixed(1)}H452`,K,1,SZ)}${ft(452,Y(Math.log2(3))-5,'1,585 bit','end')}${ft(260,Y(1)+3,'1','end')}`)})();

/* 29. lap: lényegi bittartalom H_delta(X^N)/N a blokkhossz függvényében */
const lenyeg=(()=>{const X=d=>56+d*380,Y=v=>132-v*96;
 /* N=10, N=100, N=1000 közelítő küszöbgörbék p1=0.1-re */
 const g=(N,sz,w)=>{const q=sor(.01,.99,90,d=>{const z=(d<.5?-1:1)*Math.sqrt(-2*Math.log(2*Math.min(d,1-d)));return[d,Math.max(0,Math.min(1,H2(.1)-.28*z/Math.sqrt(N)))]});return vonal(ut(q,p=>X(p[0]),p=>Y(p[1])),sz,w)};
 return svg('A tömörített bithossz a megengedett hibavalószínűség függvényében: nagy N-nél éles lépcsővé laposodik a H2(0,1) = 0,469 érték körül',`${doboz(14,452,8,134)}${teng(48,458,132,138,16,56)}${vonal(`M56 ${Y(H2(.1)).toFixed(1)}H448`,K,1,SZ)}${g(10,K,1.4)}${g(60,A,1.9)}${g(1000,V,2.4)}${fl(116,Y(.78),'N = 10')}${fl(148,Y(.62),'N = 60')}${fl(326,Y(.469)-10,'N = 1000 → H₂ = 0,469')}${[0,.25,.5,.75,1].map(v=>ft(X(v),142,String(v).replace('.',','),'middle')).join('')}${ft(48,Y(1)+3,'1','end')}${ft(48,Y(.5)+3,'0,5','end')}${ft(458,126,'δ','end')}${fl(62,24,'Hδ / N')}`)})();

/* 30. lap: tipikus halmaz sávja (N=1000, p1=0.1) */
const tipikus=(()=>{const X=r=>54+r*1.9,Y=v=>130-v*92,mu=100,sig=Math.sqrt(90);
 const g=sor(40,170,120,r=>[r,Math.exp(-.5*((r-mu)/sig)**2)]);
 const sav=sor(80,120,40,r=>[r,Math.exp(-.5*((r-mu)/sig)**2)]);
 return svg('Ezer elfogult bitben az egyesek száma szűk sávban, száz körül összpontosul: ez a tipikus halmaz',`${doboz(14,452,8,134)}<path d="M${X(80).toFixed(1)} 130L${ut(sav,q=>X(q[0]),q=>Y(q[1])).slice(1)}L${X(120).toFixed(1)} 130Z" class="fimg" style="opacity:.38;stroke:none"/>${teng(46,458,130,136,16,54)}${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.3)}${vonal(`M${X(100)} 130V26`,K,1,SZ)}${fl(X(100),24,'tipikus halmaz (~2⁴⁶⁹ sorozat)','middle')}${fl(456,64,'többi: elhanyagolható','end')}${[50,100,150,200].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(458,124,'r (egyesek)','end')}`)})();

/* 32. lap: bináris kódfa és Kraft-egyenlőtlenség */
const kodfa=svg('Teljes bináris fa három szinttel: egy rövidebb kódszó kiválasztása lefoglalja az alatta lévő egész részfát',`${doboz(14,452,8,134)}<path d="M226 24L122 60M226 24L330 60M330 60L278 96M330 60L382 96M382 96L356 128M382 96L408 128" style="stroke:#74531f;stroke-width:1.5"/><path d="M122 60L78 96M122 60L166 96M78 96L58 128M78 96L98 128M166 96L146 128M166 96L186 128" style="stroke:#3a2c1c;stroke-width:1;opacity:.25;stroke-dasharray:3 3"/><circle class="fdotg" cx="226" cy="24" r="4"/><circle class="fdot" cx="122" cy="60" r="4.5"/><circle class="fdotg" cx="330" cy="60" r="4"/><circle class="fdot" cx="278" cy="96" r="4.5"/><circle class="fdotg" cx="382" cy="96" r="4"/><circle class="fdot" cx="356" cy="128" r="4.5"/><circle class="fdot" cx="408" cy="128" r="4.5"/>${fl(112,54,'A: 0 (súly 1/2)','end')}${fl(268,92,'B: 10 (1/4)','end')}${fl(346,132,'C: 110','end')}${fl(416,132,'D: 111')}${ft(122,122,'tiltott részfa','middle')}${ft(170,38,'0')}${ft(282,38,'1')}${ft(300,74,'0')}${ft(360,74,'1')}`);

/* 34. lap: Huffman-fa P=(0.40, 0.25, 0.20, 0.10, 0.05) */
const huffman=svg('Huffman-kódfa öt szimbólumra: a két legkisebb valószínűséget mindig összevonjuk',`${doboz(14,452,8,134)}<path d="M56 30H148M56 54H148M56 78H148M56 102H148M56 126H148" style="stroke:#74531f;stroke-width:1;opacity:.25"/><path d="M148 102L210 114L148 126M148 78L276 96L210 114M148 54L344 75L276 96M148 30L416 52L344 75" style="fill:none;stroke:#8c1d1d;stroke-width:1.8"/>${[['A (0,40) · 0',30],['B (0,25) · 10',54],['C (0,20) · 110',78],['D (0,10) · 1110',102],['E (0,05) · 1111',126]].map(([t,y])=>`<circle class="fdot" cx="148" cy="${y}" r="3.6"/>${fl(140,y+4,t,'end')}`).join('')}${[[210,114,'0,15'],[276,96,'0,35'],[344,75,'0,60'],[416,52,'1,00']].map(([x,y,t])=>`<circle class="fdotg" cx="${x}" cy="${y}" r="4"/>${fl(x+8,y+4,t)}`).join('')}${ft(326,130,'H = 2,04 bit · L = 2,10 bit')}`);

/* 36. lap: aritmetikai kódolás 'aba' (P(a)=0.7, P(b)=0.3) */
const aritmetika=(()=>{const row=(y,l,r,lbl,lo,hi)=>{const bx=82,bw=284,cut=bx+bw*.7;return`<rect x="${bx}" y="${y}" width="${(bw*.7).toFixed(1)}" height="18" style="fill:#a87420;fill-opacity:.22;stroke:#856022;stroke-width:1.1"/><rect x="${cut.toFixed(1)}" y="${y}" width="${(bw*.3).toFixed(1)}" height="18" style="fill:#8c1d1d;fill-opacity:.18;stroke:#8c1d1d;stroke-width:1.1"/><rect x="${(bx+l*bw).toFixed(1)}" y="${y}" width="${((r-l)*bw).toFixed(1)}" height="18" style="fill:none;stroke:#8c1d1d;stroke-width:2.3"/>${fl(74,y+13,lbl,'end')}${ft(bx+bw*.35,y+12,'a (0,7)','middle')}${ft(bx+bw*.85,y+12,'b (0,3)','middle')}${ft(373,y+12,`[${lo}; ${hi})`)}`};
 return svg('Az aritmetikai kódolás minden új betűnél a valószínűségek arányában szűkíti a [0, 1) intervallumot',`${doboz(14,452,8,134)}${row(22,0,.7,'1. a','0,00','0,70')}${row(60,.7,1,'2. ab','0,49','0,70')}${row(98,0,.7,'3. aba','0,49','0,637')}<path d="M82 40L82 60M280.8 40L366 60M280.8 78L82 98M366 78L366 98" style="stroke:#74531f;stroke-width:1;stroke-dasharray:3 2"/>${ft(240,134,'Végső szélesség: 0,7 · 0,3 · 0,7 = 0,147 → egyetlen bináris tört elég','middle')}`)})();

/* 37. lap: Lempel–Ziv szótárépítés */
const lz=svg('Lempel–Ziv szótáras tömörítés: minden új szakasz egy korábbi szótári bejegyzésből és egy új betűből áll',`${doboz(14,452,8,134)}${[['1','A','(0, A)'],['2','B','(0, B)'],['3','AB','(1, B)'],['4','ABA','(3, A)'],['5','BA','(2, A)']].map(([i,s,k],idx)=>{const x=26+idx*86;return`<rect x="${x}" y="40" width="78" height="62" rx="3" class="fpanel"/>${ft(x+39,53,'#'+i,'middle')}${fl(x+39,73,s,'middle')}${ft(x+39,92,k,'middle')}`}).join('')}${fl(240,28,'Bemenet:  A | B | AB | ABA | BA','middle')}${ft(240,126,'Hosszú, ismétlődő adatnál egyre hosszabb szakaszok kerülnek egyetlen mutatóba','middle')}`);

/* 38. lap: egész számok kódjai (sima vs Elias-gamma) */
const egesz=svg('Egész számok Elias-gamma kódja: k − 1 darab nulla előre megmondja a bináris számjegy hosszát',`${doboz(14,452,8,134)}<rect x="28" y="34" width="194" height="80" rx="3" class="fpanel"/><rect x="242" y="34" width="210" height="80" rx="3" style="fill:#a87420;fill-opacity:.1;stroke:#856022;stroke-width:1.3"/>${cim(42,'SIMA BINÁRIS (KÉTÉRTELMŰ)')}${cim(258,'ELIAS-GAMMA (ÖNHATÁROLÓ)')}${fl(125,66,'5 + 5 → 101 | 101','middle')}${fl(125,88,'45   → 101101','middle')}${ft(125,106,'összefolyik, nem bontható szét','middle')}${fl(347,60,'5  →  00 · 101','middle')}${fl(347,80,'13 → 000 · 1101','middle')}${ft(347,104,'hossz: 2⌊log₂ n⌋ + 1 bit','middle')}${ft(240,132,'Az előnullák száma pontosan jelzi, hány további bitet kell még beolvasni','middle')}`);

/* 40. lap: DEFLATE (ZIP / PNG) csővezeték */
const deflate=svg('A DEFLATE algoritmus két lépésben tömörít: előbb LZ77 eltünteti az ismétléseket, majd Huffman-kód tömöríti a maradékot',`${doboz(14,452,8,134)}<rect x="24" y="42" width="108" height="58" rx="3" class="fpanel"/><rect x="156" y="42" width="132" height="58" rx="3" style="fill:#a87420;fill-opacity:.14;stroke:#856022;stroke-width:1.4"/><rect x="312" y="42" width="144" height="58" rx="3" style="fill:#8c1d1d;fill-opacity:.11;stroke:#8c1d1d;stroke-width:1.4"/><path class="fa2" d="M132 71H152"/><path class="fa1" d="M288 71H308"/>${cim(34,'BEMENET / PNG')}${cim(174,'1. LÉPÉS: LZ77')}${cim(326,'2. LÉPÉS: HUFFMAN')}${fl(78,68,'szöveg / kép','middle')}${ft(78,86,'(PNG: sor-előrejelző)','middle')}${fl(222,68,'(távolság, hossz)','middle')}${ft(222,86,'32 KiB csúszóablak','middle')}${fl(384,68,'változó bithossz','middle')}${ft(384,86,'gyakori jelek rövidülnek','middle')}${ft(240,126,'A ZIP, a gzip és a PNG ugyanerre a kétlépéses DEFLATE magra épül','middle')}`);

KV.lapok('mackay',String.raw`
<section class="pg chap" data-name="2. fejezet · Adattömörítés">
  <p class="kicker">2. fejezet, adattömörítés</p>
  <h2>Mennyire zsugorítható egy fájl?</h2>
  <p class="dropcap">Ha egy szövegfájlt becsomagolsz ZIP-be, a mérete gyakran negyedére csökken. Ha ugyanazt a ZIP fájlt még egyszer becsomagolod, nem lesz kisebb, sőt pár bájttal nagyobb lesz. Hol van a határ, amelyen túl már semmilyen trükk nem segít?</p>
  <figure class="fig">${nyito}<figcaption>Ezer elfogult bit ($p_1=0{,}1$) valódi információtartalma mindössze 469 bit. A többi 531 bit puszta fölösleg.</figcaption></figure>
  <p>Az előző fejezetben bevezettük a $H(X)$ Shannon-entrópiát mint átlagos meglepetést. Most kiderül, miért ez a szám az adattömörítés pontos fizikai határa: ennyi bitre <i>minden</i> független forrás zsugorítható, és ennyinél kevesebbre veszteségmentesen <i>egyetlen</i> algoritmus sem képes.</p>
  <p>A 12 golyó mérlegétől indulva eljutunk Shannon forráskódolási tételéig, a Kraft-egyenlőtlenségig, a Huffman-kódig, az aritmetikai kódolásig, a Lempel–Ziv szótárakig és a ZIP/PNG belsejéig.</p>
  <span class="folio">27</span>
</section>

<section class="pg chap" data-name="4.1 · A 12 golyó és a mérleg">
  <p class="kicker">4.1, információ mérése</p>
  <h2>Tizenkét golyó, három mérés</h2>
  <p class="dropcap">Tizenkét egyforma golyó közül tizenegy azonos súlyú, egy pedig könnyebb vagy nehezebb a többinél. Kétkarú mérleggel hány mérés elég ahhoz, hogy biztosan megtaláld a hibás golyót és azt is, merre tér el?</p>
  <figure class="fig">${merleg}<figcaption>Négy a négy ellen mérésnél mindhárom kimenet (bal, egyensúly, jobb) pontosan nyolc esetet hagy meg.</figcaption></figure>
  <p>Összesen $12\cdot 2=24$ egyformán valószínű eset van, tehát a kezdeti bizonytalanság $\log_2 24=4{,}585\;\text{bit}.$ Egyetlen mérésnek három lehetséges eredménye van (balra billen, egyensúly, jobbra billen), ezért mérésenként <i>legfeljebb</i> $\log_2 3=1{,}585\;\text{bit}$ információt nyerhetünk.</p>
  <div class="formula">$$3\log_2 3=\log_2 27=4{,}755\;\text{bit}\gt \log_2 24=4{,}585\;\text{bit}$$</div>
  <p>Három mérés tehát elvben elég, de csak akkor, ha nem pazarolsz biteket. Ha hatot mérsz hat ellen, az egyensúly kizárt ($0$ esély), így csak $H_2(1/2)=1$ bitet kapsz, marad $12$ eset, amelyet két további mérés ($3^2=9$) már nem tud szétválasztani. A <b>4 vs. 4</b> mérés pontosan $8\text{–}8\text{–}8$ arányban oszt, elérve a maximális $1{,}585$ bitet.</p>
  <span class="folio">28</span>
</section>

<section class="pg chap" data-name="4.2–4.3 · Lényegi bittartalom">
  <p class="kicker">4.2–4.3, veszteséges tömörítés és határérték</p>
  <h2>Mennyi hely kell, ha apró hiba belefér?</h2>
  <p class="dropcap">Tegyük fel, hogy egy forrás $N$ független bitet bocsát ki, amelyek $p_1=0{,}1$ valószínűséggel $1$-esek. Hogyan mérjük meg az információtartalmát közvetlenül tömörítéssel?</p>
  <p>Engedjünk meg egy apró $\delta\gt 0$ hibavalószínűséget: a legritkább kimeneteket (összesen legfeljebb $\delta$ valószínűséggel) egyszerűen eldobhatjuk, és csak a maradék legvalószínűbb $S_\delta$ halmaz elemeit sorszámozzuk be. A szükséges bitek száma a <i>lényegi bittartalom</i>:</p>
  <div class="formula">$$H_\delta(X)=\log_2 |S_\delta|$$</div>
  <figure class="fig">${lenyeg}<figcaption>Kis blokknál ($N=10$) erősen számít, mekkora $\delta$ hibát engedünk meg. Ezer bitnél már mindegy: a görbe szinte függőlegesen ráfekszik a $0{,}469$-es szintre.</figcaption></figure>
  <p>Egyetlen bitre $H_\delta$ még esetlen. De ha $N=1000$ bitet veszünk együtt, éles átmenet történik: akár $\delta=10^{-6}$-ot, akár $\delta=0{,}5$-öt választasz, a szükséges bithossz szinte pontosan $NH_2(0{,}1)=469$ bit lesz ($0{,}469$ bit/szimbólum). A fennmaradó $531$ bit nélkülözhető.</p>
  <span class="folio">29</span>
</section>

<section class="pg chap" data-name="4.4 · A tipikus halmaz és a forráskódolási tétel">
  <p class="kicker">4.4, tipikusság</p>
  <h2>A tipikus halmaz és Shannon tétele</h2>
  <p class="dropcap">Miért vált $H_\delta(X^N)/N$ éles lépcsővé nagy $N$-nél? A nagy számok törvénye miatt. Egy $N$ elemű független $\mathbf x=(x_1,\dots,x_N)$ sorozat meglepetése az egyes betűk meglepetésének összege:</p>
  <div class="formula">$$\frac1N\log_2\frac1{P(\mathbf x)}=\frac1N\sum_{n=1}^{N}\log_2\frac1{p(x_n)}\longrightarrow H(X)$$</div>
  <figure class="fig">${tipikus}<figcaption>Ezer $p_1=0{,}1$-es bitből szinte biztosan $100\pm 20$ lesz egyes. A tipikus sorozatok egy apró részhalmazban hordozzák a valószínűség közel 100%-át.</figcaption></figure>
  <p>Azokat a sorozatokat, amelyekre $\bigl|\frac1N\log_2(1/P(\mathbf x))-H(X)\bigr|\lt\beta,$ <i>tipikus halmaznak</i> ($T_{N\beta}$) nevezzük. Mivel minden elemének valószínűsége $\approx 2^{-NH(X)},$ és az összvalószínűségük $\approx 1,$ a tipikus halmaz mérete szükségszerűen:</p>
  <div class="formula">$$|T_{N\beta}|\approx 2^{NH(X)}$$</div>
  <p><b>Shannon forráskódolási tétele.</b> $N$ független $X$ változó megbízhatóan tömöríthető $NH(X)$ bitbe (mert elég megszámozni $T_{N\beta}$ elemeit), és ennél lényegesen kevesebb bitbe nem tömöríthető anélkül, hogy a hibavalószínűség $1$-hez ne tartana.</p>
  <span class="folio">30</span>
</section>

<section class="pg chap" data-name="4.1–4.4 · Kidolgozott feladatok">
  <p class="kicker">4.1–4.4, kidolgozott feladatok</p>
  <h2>Mérleg-entrópia és a csupa nulla paradoxona</h2>
  <ol class="steps">
    <li><b>A 12 golyónál számold ki a 3 vs. 3 és az 5 vs. 5 első mérés információtartalmát, és vesd össze a 4 vs. 4-gyel.</b>
      <br><i>1. lépés (3 vs. 3):</i> A 24 esetből 6 billenti balra, 6 jobbra és 12 hagyja egyensúlyban ($p=(1/4,\;1/4,\;1/2)$). Az entrópia $H=\frac14\cdot 2+\frac14\cdot 2+\frac12\cdot 1=1{,}500\;\text{bit}.$ (Egyensúly esetén 12 eset marad, ami 2 méréssel már nem oldható meg.)
      <br><i>2. lépés (5 vs. 5):</i> A kimenetek aránya $(10/24,\;10/24,\;4/24),$ entrópiája $H=1{,}483\;\text{bit}.$
      <br><i>3. lépés (4 vs. 4):</i> Egyenletes $(1/3,\;1/3,\;1/3)$ eloszlás, $H=\log_2 3=1{,}585\;\text{bit},$ csak ez hagy minden ágon legfeljebb $8\le 9$ esetet.</li>
    <li><b>Ezer $p_1=0{,}1$-es bitnél mi a valószínűsége a <i>legvalószínűbb</i> (csupa 0) sorozatnak, és mi egyetlen <i>tipikus</i> (100 egyes) sorozatnak?</b>
      <br><i>1. lépés (csupa 0):</i> $P(00\dots 0)=0{,}9^{1000}\approx 1{,}75\cdot 10^{-46}.$
      <br><i>2. lépés (egy tipikus sorozat):</i> $P(\mathbf x_{\text{tip}})\approx 2^{-469}\approx 6{,}6\cdot 10^{-142}.$
      <br><i>3. lépés (paradoxon feloldása):</i> A csupa nulla $10^{95}$-szer valószínűbb, mint <i>egy</i> tipikus sorozat, de belőle csak 1 darab van, míg tipikus sorozatból $2^{469}\approx 10^{141}$ darab, ezért együtt mégis a tipikusak viszik el a valószínűség szinte 100%-át.</li>
  </ol>
  <span class="folio">31</span>
</section>

<section class="pg chap" data-name="5.1–5.2 · Prefix kódok és Kraft-egyenlőtlenség">
  <p class="kicker">5.1–5.2, szimbólumkódok</p>
  <h2>Mikor olvasható vissza egy kód?</h2>
  <p class="dropcap">A gyakorlatban nem akarunk ezer bitet megvárni. Egy <i>szimbólumkód</i> minden egyes $a_i$ betűhöz rögtön hozzárendel egy $\ell_i$ hosszú bináris $c(a_i)$ kódszót. Hogyan garantálható, hogy az egymás után írt kódszavak ne folyjanak össze?</p>
  <p>A legegyszerűbb és leggyorsabb feltétel a <i>prefixmentesség</i> (azonnali kód): egyetlen kódszó sem lehet egy másik eleje. Ez pontosan azt jelenti, hogy egy bináris fában minden kódszó levélcsúcs, alatta nincs továbbágazás.</p>
  <figure class="fig">${kodfa}<figcaption>Az $A=0$ kódszó ($1$ bit) lefoglalja a fa teljes bal felét ($2^{-1}=1/2$ részt), így a maradék kódszavaknak a jobb félben kell elférniük.</figcaption></figure>
  <p><b>A Kraft–McMillan-egyenlőtlenség.</b> Ha a fa mélysége $\ell_{\max},$ akkor egy $\ell_i$ mélységű kódszó pontosan $2^{\ell_{\max}-\ell_i}$ levelet foglal le a teljes $2^{\ell_{\max}}$ levélből. Mivel a lefoglalt részfák nem fedhetik át egymást, összegezve és $2^{\ell_{\max}}$-nal osztva:</p>
  <div class="formula">$$\sum_{i=1}^{I} 2^{-\ell_i}\le 1$$</div>
  <p>McMillan megmutatta, hogy ugyanez a korlát <i>minden</i> egyértelműen dekódolható kódra igaz, nem csak a prefixmentesekre. Minden bithossznak költségkerete van: egy rövid szó sok hosszú helyét veszi el.</p>
  <span class="folio">32</span>
</section>

<section class="pg chap" data-name="5.3 · Az átlagos kódszóhossz határai">
  <p class="kicker">5.3, optimális szimbólumkódok</p>
  <h2>Miért nem lehet rövidebb az entrópiánál?</h2>
  <p class="dropcap">A kódszóhosszak átlaga $L=\sum_i p_i\ell_i.$ Most közvetlenül bebizonyítjuk az 1. fejezet Gibbs-egyenlőtlenségéből, hogy egyetlen egyértelműen dekódolható kód sem verheti meg a $H(X)$ entrópiát.</p>
  <p><b>Alsó korlát ($L\ge H(X)$).</b> Definiáljuk a bithosszakból a $Z=\sum_j 2^{-\ell_j}\le 1$ összeget és a $q_i=2^{-\ell_i}/Z$ valószínűségi eloszlást (amelyre $\ell_i=\log_2\frac1{q_i}+\log_2\frac1Z$). Ezt behelyettesítve:</p>
  <div class="formula">$$\begin{aligned}L-H(X)&=\sum_i p_i\ell_i-\sum_i p_i\log_2\frac1{p_i}\\ &=\sum_i p_i\log_2\frac{p_i}{q_i}+\log_2\frac1Z=D_{\mathrm{KL}}(P\parallel Q)+\log_2\frac1Z\ge 0\end{aligned}$$</div>
  <p>Mindkét tag nem negatív: $D_{\mathrm{KL}}\ge 0$ (Gibbs, 19. lap), és $Z\le 1$ (Kraft, 32. lap), így $\log_2(1/Z)\ge 0.$ Egyenlőség pontosan akkor áll fenn, ha $\ell_i=\log_2(1/p_i)$ minden betűre egész szám.</p>
  <p><b>Felső korlát (Shannon-kód).</b> Ha egyszerűen felfelé kerekítjük az ideális hosszt, $\ell_i=\lceil\log_2(1/p_i)\rceil,$ akkor $2^{-\ell_i}\le p_i,$ tehát a Kraft-összeg $\le 1,$ létezik prefix kód, és mivel $\ell_i\lt \log_2(1/p_i)+1,$ az átlaghosszra:</p>
  <div class="formula">$$H(X)\le L\lt H(X)+1$$</div>
  <span class="folio">33</span>
</section>

<section class="pg chap" data-name="5.4–5.6 · A Huffman-kód és korlátai">
  <p class="kicker">5.4–5.6, Huffman-kódolás</p>
  <h2>A legjobb szimbólumkód és három korlátja</h2>
  <p class="dropcap">David Huffman 1952-ben, egyetemi házi feladatként találta meg azt az eljárást, amely <i>minden</i> lehetséges eloszlásra a létező legrövidebb átlaghosszú prefix kódot építi fel.</p>
  <p><b>Az algoritmus.</b> Válaszd ki a két legkisebb valószínűségű jelet, kösd össze őket egy új közös csúcsba (amelynek súlya a kettő összege), és ismételd, amíg egyetlen gyökér marad. Az ágakra írt $0$ és $1$ számjegyek kiadják az optimális kódszavakat.</p>
  <figure class="fig">${huffman}<figcaption>A $P=(0{,}40;\;0{,}25;\;0{,}20;\;0{,}10;\;0{,}05)$ forrásra $H=2{,}04$ bit, a Huffman-kód $L=2{,}10$ bit (Kraft-összeg $=1$).</figcaption></figure>
  <p><b>Három korlát, amelyet a Huffman nem tud átlépni:</b></p>
  <ol class="steps">
    <li><b>Egész bithosszak.</b> A leggyakoribb jel is legalább $1$ bitet kap. Ha $p_1=0{,}01,$ akkor $H_2(0{,}01)=0{,}081\;\text{bit},$ a Huffman viszont $1{,}00$ bitet használ, ami több mint tizenkétszeres pazarlás.</li>
    <li><b>Rögzített modell.</b> Ha a statisztika menet közben változik, újra kell építeni a fát.</li>
    <li><b>Blokkosítási robbanás.</b> Ha $N$ betűt egybeveszünk, a kódtábla mérete $|\mathcal A|^N$ szerint nő, hamar kezelhetetlenné válik.</li>
  </ol>
  <span class="folio">34</span>
</section>

<section class="pg chap" data-name="5.1–5.6 · Kidolgozott feladatok">
  <p class="kicker">5.1–5.6, kidolgozott feladatok</p>
  <h2>Huffman-fa és blokkosítás számokkal</h2>
  <ol class="steps">
    <li><b>Építs Huffman-kódot a $P=(0{,}45;\;0{,}25;\;0{,}15;\;0{,}10;\;0{,}05)$ forrásra, ellenőrizd a Kraft-összeget, és vesd össze $L$-et $H$-val.</b>
      <br><i>1. lépés (összevonások):</i> $0{,}10+0{,}05=0{,}15;$ majd $0{,}15+0{,}15=0{,}30;$ majd $0{,}25+0{,}30=0{,}55;$ végül $0{,}45+0{,}55=1{,}00.$
      <br><i>2. lépés (hosszak és Kraft):</i> A hosszak $(1,2,3,4,4),$ a Kraft-összeg $\frac12+\frac14+\frac18+\frac1{16}+\frac1{16}=1.$
      <br><i>3. lépés (átlaghossz vs. entrópia):</i> $L=0{,}45\cdot 1+0{,}25\cdot 2+0{,}15\cdot 3+0{,}15\cdot 4=2{,}00\;\text{bit},$ míg $H=1{,}977\;\text{bit},$ mindössze $1{,}2\%$ a többlet.</li>
    <li><b>Tömörítsd az elfogult $p_1=0{,}1$ bitforrást ($H_2=0{,}469$ bit) Huffman-kóddal egyesével, kettesével és hármasával.</b>
      <br><i>1. lépés (1-esével):</i> Két jelhez $(1,1)$ bit kell, $L_1=1{,}000\;\text{bit/jel}.$
      <br><i>2. lépés (2-es blokkok):</i> Esélyek $(0{,}81;\;0{,}09;\;0{,}09;\;0{,}01),$ hosszak $(1,2,3,3).$ A blokk átlaga $0{,}81\cdot 1+0{,}09\cdot 2+0{,}10\cdot 3=1{,}29\;\text{bit},$ tehát $L_2=1{,}29/2=0{,}645\;\text{bit/jel}.$
      <br><i>3. lépés (3-as blokkok):</i> A nyolc blokk ($0{,}729;$ háromszor $0{,}081;$ háromszor $0{,}009;$ $0{,}001$) Huffman-átlaga $1{,}598\;\text{bit},$ tehát $L_3=1{,}598/3=0{,}533\;\text{bit/jel},$ már közel a $0{,}469$-es határhoz.</li>
  </ol>
  <span class="folio">35</span>
</section>

<section class="pg chap" data-name="6.1–6.2 · Folyamkódok és aritmetikai kódolás">
  <p class="kicker">6.1–6.2, aritmetikai kódolás</p>
  <h2>Hogyan szűnik meg az egész bit korlátja?</h2>
  <p class="dropcap">A Huffman-kód azért veszített jeleként akár egy egész bitet, mert minden betűnek saját, egész számú kódszót kellett adnia. Az <i>aritmetikai kódolás</i> nem betűnként kódol, hanem az egész üzenetet egyetlen valós intervallummá zsugorítja a $[0,1)$ szakaszon.</p>
  <figure class="fig">${aritmetika}<figcaption>Az $aba$ sorozat ($P(a)=0{,}7,\;P(b)=0{,}3$) sorban a $[0;\;0{,}7)$, $[0{,}49;\;0{,}70)$, majd $[0{,}49;\;0{,}637)$ szakaszra szűkül.</figcaption></figure>
  <p>Minden új betűnél az aktuális $[u,v)$ intervallumot a betűk valószínűségeinek arányában felosztjuk, és a beérkezett betű alintervallumával lépünk tovább. $N$ betű után a megmaradt szakasz szélessége pontosan az egész üzenet valószínűsége:</p>
  <div class="formula">$$v-u=P(x_1,x_2,\dots,x_N)$$</div>
  <p>Bármely bináris tört, amelynek saját $[k/2^\ell,(k+1)/2^\ell)$ cellája belefér $[u,v)$-be, egyértelműen azonosítja a teljes üzenetet. Ehhez legfeljebb $\lceil\log_2(1/P)\rceil+1$ bit kell az <i>egész</i> fájlra, így egy betűre vetítve a többletköltség $2/N$-hez tart.</p>
  <p><b>Szétválik a modell és a kódoló.</b> Mivel a felosztási arányok lépésről lépésre frissülhetnek, az aritmetikai kódolás gond nélkül használhatja az 1. fejezet adaptív Laplace-szabályát anélkül, hogy kódtáblát kellene küldeni.</p>
  <span class="folio">36</span>
</section>

<section class="pg chap" data-name="6.4 · Lempel–Ziv szótáras tömörítés">
  <p class="kicker">6.4, Lempel–Ziv kódolás</p>
  <h2>Tömörítés valószínűségi modell nélkül</h2>
  <p class="dropcap">Mi van akkor, ha előre nem ismerjük a forrás valószínűségeit, sőt a karakterek erősen függenek egymástól (mint a természetes nyelvben vagy egy programkódban)? Abraham Lempel és Jacob Ziv 1977–78-ban univerzális megoldást adott.</p>
  <figure class="fig">${lz}<figcaption>LZ78 példa: minden új szótári elem egy korábbi elem sorszámából és egyetlen új karakterből áll. A dekóder pontosan ugyanezt a szótárt építi fel.</figcaption></figure>
  <p>A két fő változat ugyanarra az alapötletre épül:</p>
  <ul class="sumlist">
    <li><b>LZ78 (szótáras).</b> A kódoló addig olvassa a bemenetet, amíg olyan legrövidebb részsztringet talál, amely még nincs a szótárban; kiírja az előtag sorszámát és az új betűt, majd felveszi a szótárba.</li>
    <li><b>LZ77 (csúszóablakos).</b> Külön szótár helyett a legutóbbi néhány kilobájt szövegben keres ismétlődést, és egyetlen <i>(távolság, hossz)</i> párral helyettesíti a visszatérő szakaszt.</li>
  </ul>
  <p>A módszer <i>univerzális</i>: elegendően hosszú, stacionárius adatfolyamon az LZ-kódok átlagos bithossza előzetes modell nélkül is a forrás valódi entrópia-rátájához tart. Rövid fájlokon azonban lassabban tanul, mint egy célzott statisztikai modell.</p>
  <span class="folio">37</span>
</section>

<section class="pg chap" data-name="7 · Egész számok önhatároló kódjai">
  <p class="kicker">7. fejezet, egész számok kódolása</p>
  <h2>Hogyan küldj el egy tetszőleges egészet?</h2>
  <p class="dropcap">Az LZ-mutatók és a fájlméretek nem egy rögzített négybetűs ábécéből jönnek, hanem tetszőleges $n\ge 1$ pozitív egészek. Ha egyszerűen egymás mögé írjuk a kettes számrendszerbeli alakjukat, a határok eltűnnek: az $5$ ($101$) kétszer leírva $101101,$ ami pontosan a $45$ bináris alakja.</p>
  <figure class="fig">${egesz}<figcaption>Az Elias-gamma kód a valódi bitek elé annyi nullát tesz, amennyi a hossza mínusz egy. Így a dekóder pontosan tudja, hol a vége.</figcaption></figure>
  <p><b>Unáris kód.</b> Az $n$ szám kódja $n-1$ darab $0$ és egy lezáró $1$ (pl. $4\to 0001$). Prefixmentes, de $n$ bitet fogyaszt, ezért nagy számokra pazarló.</p>
  <p><b>Elias-gamma kód.</b> Előbb elküldjük a bináris $b(n)$ szó $k=\lfloor\log_2 n\rfloor+1$ hosszát unárisan ($k-1$ darab nulla), majd magát $b(n)$-t (amely mindig $1$-gyel kezdődik, tehát az egyben az unáris kód lezárója is):</p>
  <div class="formula">$$\ell_\gamma(n)=2\lfloor\log_2 n\rfloor+1$$</div>
  <p>Ez már prefixmentes minden $n\ge 1$ egészre, és a hossza logaritmikusan nő: $n=1000$-hez mindössze $19$ bit kell az unáris $1000$ helyett.</p>
  <span class="folio">38</span>
</section>

<section class="pg chap" data-name="6–7 · Kidolgozott feladatok">
  <p class="kicker">6–7, kidolgozott feladatok</p>
  <h2>Aritmetikai intervallum és Elias-gamma</h2>
  <ol class="steps">
    <li><b>Kódold aritmetikai kódolással az $aab$ sorozatot $P(a)=0{,}7,\;P(b)=0{,}3$ mellett, és válassz ki egy érvényes bináris kódszót.</b>
      <br><i>1. lépés (intervallumok):</i> Indulás $[0;\;1).$ Az első $a$ után $[0;\;0{,}70).$ A második $a$ után $[0;\;0{,}49).$ A harmadik $b$ az alsó $70\%$ fölötti rész: $[0{,}49\cdot 0{,}7;\;0{,}49)=[0{,}343;\;0{,}490).$
      <br><i>2. lépés (ideális bithossz):</i> A szélesség $0{,}147,$ ennek információtartalma $\log_2(1/0{,}147)=2{,}77\;\text{bit}.$
      <br><i>3. lépés (bináris cella):</i> A $4$ bites <code>0110</code> kódszó a $[6/16;\;7/16)=[0{,}375;\;0{,}4375)$ tartományt jelöli, amely teljes egészében benne van $[0{,}343;\;0{,}490)$-ben, tehát a <code>0110</code> egyértelműen visszafejti az $aab$ sorozatot.</li>
    <li><b>Írd fel $n=13$ Elias-gamma kódját, és fejtsd vissza a <code>00101</code> bitfolyamot.</b>
      <br><i>1. lépés ($n=13$ kódolása):</i> Binárisan $13=1101_2$ ($4$ bit, tehát $3$ előnulla kell). Az Elias-gamma kód <code>0001101</code> ($7$ bit: $2\cdot 3+1=7$).
      <br><i>2. lépés (<code>00101</code> visszafejtése):</i> Két kezdő nulla áll az első $1$-es előtt, tehát a szám $2+1=3$ bit hosszú az első $1$-estől számítva. Kiolvasva: $101_2=5.$</li>
  </ol>
  <span class="folio">39</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · DEFLATE (ZIP és PNG)">
  <p class="kicker">mérnöki kitérő, DEFLATE (RFC 1951)</p>
  <h2>Hogyan tömörít a ZIP és a PNG?</h2>
  <p class="dropcap">A hétköznapokban használt ZIP, gzip és PNG fájlok mélyén ugyanaz a nyílt szabványú (RFC 1951) tömörítőmag dolgozik: a <b>DEFLATE</b>. Nem választ a Lempel–Ziv és a Huffman között, hanem egymás után kapcsolja őket.</p>
  <figure class="fig">${deflate}<figcaption>Az LZ77 a hosszabb ismétlődéseket szűri ki, a dinamikus Huffman pedig a megmaradó betűk és hosszak eltérő gyakoriságát használja ki.</figcaption></figure>
  <p><b>1. lépés: LZ77 csúszóablak.</b> A kódoló a legutóbbi $32\;\text{KiB}$ adatban keres legalább $3$ bájtos ismétlődéseket. Ha talál, egy <i>(távolság, hossz)</i> párral váltja ki őket.</p>
  <p><b>2. lépés: Dinamikus Huffman-kód.</b> A visszamaradt nyers bájtok, a hosszok és a távolságok erősen egyenlőtlen eloszlásúak, ezért blokkonként külön Huffman-fa tömöríti őket, közelítve az entrópiát.</p>
  <p><b>PNG-trükk képekhez.</b> Fényképeken és rajzokon a szomszédos képpontok színe hasonló, ezért a PNG a DEFLATE <i>előtt</i> soronkénti előrejelzőt (pl. kivonja a bal vagy felső szomszédot) alkalmaz. A kis különbségek sok nullát adnak, így drasztikusan csökken az entrópia.</p>
  <p class="takeaway"><b>A két lépés ereje</b>A prediktor csökkenti a forrás entrópiáját, a kódoló pedig eléri azt. A legtöbb modern tömörítő erre a szétválasztásra épül.</p>
  <span class="folio">40</span>
</section>

<section class="pg chap" data-name="Mérnöki feladatok · Skatulyaelv és DEFLATE">
  <p class="kicker">mérnöki kitérő, kidolgozott feladatok</p>
  <h2>Miért nem létezik minden fájlt tömörítő program?</h2>
  <ol class="steps">
    <li><b>Bizonyítsd be, hogy egyetlen veszteségmentes tömörítő sem képes <i>minden</i> $1000$ bites fájlt legalább $1$ bittel rövidebbre tömöríteni, és becsüld meg, hány fájl rövidülhet legalább $10$ bittel.</b>
      <br><i>1. lépés (skatulyaelv):</i> Pontosan $2^{1000}$ különböző $1000$ bites fájl létezik. Az összes $999$ bites vagy annál rövidebb kódszó száma $1+2+4+\dots+2^{999}=2^{1000}-1.$ Mivel eggyel kevesebb rövid kódszó van, mint bemenet, a veszteségmentes leképezés nem lehet egy-egy értelmű: ha valami rövidül, másnak hosszabbodnia kell.
      <br><i>2. lépés ($10$ bites nyereség):</i> A legfeljebb $990$ bites kódszavak száma $2^{991}-1$ (kisebb, mint $2^{1000}/512$). Így az összes lehetséges $1000$ bites fájl kevesebb mint $0{,}2\%$-a rövidíthető $10$ bittel; a tömörítés csak azért működik, mert a valódi adat erősen strukturált.</li>
    <li><b>Miért lesz kissé nagyobb egy már tömörített ZIP fájl, ha újra tömöríted?</b>
      <br><i>1. lépés (entrópia):</i> Az első tömörítés eltávolította az ismétlődéseket, a kimenet bitjei közel egyenletesek ($H\approx 1$ bit/bit).
      <br><i>2. lépés (fejléc):</i> A második tömörítés már nem talál megtakarítást, a kötelező fájlfejléc és blokkjelölők viszont néhány tíz bájttal megnövelik a méretet.</li>
  </ol>
  <span class="folio">41</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Négybetűs forrás">
  <p class="kicker">2. fejezet, összekötő feladat</p>
  <h2>Egy forrás négy nézőpontból</h2>
  <p class="dropcap">Tekintsük az $A,B,C,D$ négybetűs forrást a $P=(0{,}50;\;0{,}25;\;0{,}15;\;0{,}10)$ eloszlással. Számoljuk végig rajta a fejezet összes eszközét.</p>
  <ol class="steps">
    <li><b>Shannon-entrópia (alsó határ).</b> $H(X)=0{,}5\cdot 1+0{,}25\cdot 2+0{,}15\log_2\frac1{0{,}15}+0{,}10\log_2 10=0{,}500+0{,}500+0{,}4105+0{,}3322=1{,}743\;\text{bit}.$ (Fix kóddal $2{,}00\;\text{bit}$ kellene.)</li>
    <li><b>Huffman-kód és Kraft-ellenőrzés.</b> Összevonások: $C+D=0{,}25,$ majd $B+(CD)=0{,}50,$ végül $A+(BCD)=1{,}00.$ A kódszavak $A=0,$ $B=10,$ $C=110,$ $D=111;$ hosszak $(1,2,3,3).$ Kraft-összeg: $\frac12+\frac14+\frac18+\frac18=1.$</li>
    <li><b>Átlaghossz és hatásfok.</b> $L=0{,}50\cdot 1+0{,}25\cdot 2+0{,}25\cdot 3=1{,}750\;\text{bit}.$ A hatásfok $H/L=1{,}743/1{,}750=99{,}6\%,$ szinte tökéletes.</li>
    <li><b>Aritmetikai intervallum az $AC$ szóra.</b> Az alapszakaszok: $A=[0;\;0{,}50),$ $B=[0{,}50;\;0{,}75),$ $C=[0{,}75;\;0{,}90),$ $D=[0{,}90;\;1).$ Az $A$ után $[0;\;0{,}50)$ marad, ezen belül a $C$ a $[0{,}375;\;0{,}450)$ szakasz, amelynek szélessége pontosan $P(A)P(C)=0{,}075.$</li>
  </ol>
  <span class="folio">42</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 2. fejezet">
  <p class="kicker">2. fejezet, áttekintő</p>
  <h2>A tömörítési eljárások összehasonlítása</h2>
  <p class="dropcap">A fejezet végére összeállt a teljes eszköztár: az elvi határtól a napi használatú fájltömörítőkig. A táblázat kiemeli az egyes módszerek erősségét és korlátját.</p>
  <table class="mtab">
    <tr><th>Módszer</th><th>Átlaghossz / határ</th><th>Mikor érdemes használni?</th></tr>
    <tr><td>Tipikus halmaz</td><td>$NH(X)$ bit ($N\to\infty$)</td><td>elvi bizonyítás, Shannon-tétel</td></tr>
    <tr><td>Shannon-kód</td><td>$H\le L\lt H+1$</td><td>egyszerű felső korlát ($\lceil-\log_2 p_i\rceil$)</td></tr>
    <tr><td>Huffman</td><td>legjobb szimbólumkód</td><td>gyors, egész bithossz elég ($p_{\max}$ nem túl nagy)</td></tr>
    <tr><td>Aritmetikai</td><td>$H+2/N$ bit/jel</td><td>erősen elfogult vagy adaptív forrásoknál</td></tr>
    <tr><td>Lempel–Ziv</td><td>$\to H$ (modell nélkül)</td><td>ismétlődő, ismeretlen statisztikájú adatokra</td></tr>
    <tr><td>Elias-gamma</td><td>$2\lfloor\log_2 n\rfloor+1$</td><td>tetszőleges pozitív egészek önhatároló kódja</td></tr>
    <tr><td>DEFLATE</td><td>LZ77 + Huffman</td><td>ZIP, gzip, PNG szabványos tömörítése</td></tr>
  </table>
  <p><b>Mi jön ezután?</b> Most, hogy a forrás fölöslegét eltüntettük, a 3. fejezetben visszatérünk a zajos csatornához, és bebizonyítjuk Shannon második nagy tételét: a zajos csatorna kódolási tételét.</p>
  <span class="folio">43</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 2. fejezet">
  <p class="kicker">2. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>Tipikusság és Shannon-határ.</b> Nagy $N$-nél a valószínűség szinte egésze a $\approx 2^{NH(X)}$ méretű tipikus halmazban tömörül; ezért pontosan $H(X)$ bit/jel a veszteségmentes tömörítés határa.</li>
    <li><b>Kraft és Gibbs együtt.</b> Minden egyértelműen dekódolható kódra $\sum 2^{-\ell_i}\le 1,$ amiből a Gibbs-egyenlőtlenséggel azonnal következik $L\ge H(X).$</li>
    <li><b>Huffman vs. aritmetikai.</b> A Huffman a legjobb szimbólumkód, de egész bithosszakhoz kötött. Az aritmetikai kódolás egész üzeneteket képez le intervallumokra, és szétválasztja a modellt a kódolótól.</li>
    <li><b>Skatulyaelv.</b> Minden fájl nem rövidülhet egyszerre; a tömörítés kizárólag a valódi adatok alacsony entrópiáját és ismétlődéseit használja ki.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Létezik-e olyan bináris prefix kód, amelynek kódszóhosszai $(1,\;2,\;2,\;3)?$ Ellenőrizd a Kraft-összeggel.</li>
      <li>Hogyan változik a 35. lap $P=(0{,}45;\;0{,}25;\;0{,}15;\;0{,}10;\;0{,}05)$ forrásának Huffman-fája, ha az első két valószínűség $(0{,}35;\;0{,}35)$ lesz?</li>
      <li>Miért működik jól a PNG szűrője egy kék égboltot ábrázoló képen, és miért nem segít fehér zajon?</li>
    </ol>
  </div>
  <span class="folio">44</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (2. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a négy szimbólum ($A,B,C,D$) aktuális Huffman-kódfáját látod, jobbra felül az aritmetikai kódolás négy lépcsős intervallum-szűkítését, alul pedig a Shannon-entrópia ($H$) és a Huffman-átlaghossz ($L$) élő összehasonlítását.</p>
  <ol class="steps">
    <li><b>Kezdd az Egyenletes gombbal.</b> Minden betű $0{,}25$ esélyű, a fa szimmetrikus, minden kódszó $2$ bites, és $H=L=2{,}00$ bit (100% hatásfok).</li>
    <li><b>Válts Lépcsős módra</b> ($0{,}50;\;0{,}25;\;0{,}15;\;0{,}10$). Ez a 42. lap összekötő feladata: a fa ferde lesz, a kódszavak $0, 10, 110, 111,$ a hatásfok $99{,}6\%.$</li>
    <li><b>Told fel $p(A)$-t egészen $0{,}94$-re</b> (vagy nyomd meg az <i>Extrém</i> gombot). Figyeld az alsó sávokat: a zöldes $H(X)$ $0{,}5$ bit alá esik, a vörös Huffman-átlaghossz viszont elakad $1$ bit fölött.</li>
    <li><b>Nézd az aritmetikai intervallumot</b> extrém $p(A)$-nál és válts a <i>Szó: AAAA</i> mintára. Négy egymás utáni $A$ szélessége még mindig nagy ($0{,}91^4\approx 0{,}69$), így az ideális hossza kevesebb mint $1$ bit a teljes négybetűs szóra, míg a Huffman $4$ bitet kér érte.</li>
    <li><b>Figyeld a Kraft-összeget.</b> Bárhogy húzod a csúszkákat, a Huffman-fa teljes bináris fa marad, ezért $\sum 2^{-\ell_i}$ minden esetben pontosan $1{,}00.$</li>
  </ol>
  <p class="takeaway"><b>A szemléletes különbség</b>A Huffman $1$ bitnél rövidebb szimbólumkódot nem adhat; az aritmetikai kódolás egyetlen intervallumban összegzi a kis meglepetéseket.</p>
  <span class="folio">45</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A tömörítőgép">
  <div class="demo-head"><h3>A tömörítőgép</h3><span>húzd az eloszlást, és figyeld a fát az entrópia mellett</span></div>
  <div class="demo" data-demo="mackay-b">
    <div class="dcv"><canvas aria-label="Balra az élőben épülő Huffman-kódfa, jobbra az aritmetikai intervallum-szűkítés és a Shannon-entrópia összehasonlítása"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Forrásprofilok és mintaszó">
        <button class="chip" type="button" data-preset="egyen">Egyenletes</button>
        <button class="chip on" type="button" data-preset="lepcs">Lépcsős</button>
        <button class="chip" type="button" data-preset="elfog">Elfogult</button>
        <button class="chip" type="button" data-preset="ext">Extrém</button>
        <button class="chip" type="button" data-msg>Szó: ABAC</button>
      </div>
      <div class="rowc"><label for="mk2-pa">p(A)</label><input id="mk2-pa" type="range" data-k="pa" min="0.10" max="0.94" step="0.01" value="0.50"><span class="val" data-v="pa">0,50</span></div>
      <div class="rowc"><label for="mk2-f">ferdeség</label><input id="mk2-f" type="range" data-k="ferde" min="0" max="1" step="0.05" value="0.40"><span class="val" data-v="ferde">0,40</span></div>
      <div class="readout"><span>H(X): <b data-h>—</b></span><span>Huffman: <b data-l>—</b></span><span>hatásfok: <b data-eta>—</b></span><span>Kraft: <b data-kr>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">A p(A) csúszka a leggyakoribb betű valószínűségét, a ferdeség a B, C, D arányát állítja. A Kraft-összeg mindig 1,00.</p>
  <span class="folio">46</span>
</section>
`,2);
}
