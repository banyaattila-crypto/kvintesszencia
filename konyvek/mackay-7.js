'use strict';
/* III. kötet (MacKay): Üzenet a zajban, 7. fejezet: Ritka gráfokon alapuló kódok (18 lap: 129–146. lap).
   Az ábrák az egyenletekből számolódnak (assets/abra.js). */
{
const{ut,V,A,K,vonal,doboz,sor}=ABRA;
const cim=(x,t)=>`<text class="flt" x="${x}" y="16">${t}</text>`,fl=(x,y,t,a='start')=>`<text class="fl" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`,ft=(x,y,t,a='start')=>`<text class="ft" x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const svg=(al,b,h=150)=>`<svg viewBox="0 0 480 ${h}" role="img" aria-label="${al}">${b}</svg>`,SZ='stroke-dasharray:5 3';
const teng=(x0,x1,y,y0,y1,x=x0)=>`<path class="fax faxa" d="M${x0} ${y}H${x1}"/><path class="fax faxa" d="M${x} ${y0}V${y1}"/>`;

/* 129. lap: nyitó – a könyv nagy ívének bezárása */
const korBezar=svg('Az első három fejezet csatornakapacitása és a 4–5. fejezet faktorgráfos üzenetátadása egyesül a 7. fejezet ritka gráfos kódjaiban',`${doboz(14,452,8,134)}<rect x="26" y="28" width="136" height="44" rx="4" style="fill:#a87420;fill-opacity:.13;stroke:#856022;stroke-width:1.3"/>${fl(94,48,'1–3. FEJEZET','middle')}${ft(94,64,'Shannon-határ (C)','middle')}<rect x="26" y="84" width="136" height="44" rx="4" style="fill:#a87420;fill-opacity:.13;stroke:#856022;stroke-width:1.3"/>${fl(94,104,'4–5. FEJEZET','middle')}${ft(94,120,'faktorgráf, üzenetek','middle')}<path class="fa2" d="M164 50L254 74"/><path class="fa2" d="M164 106L254 82"/><rect x="258" y="44" width="194" height="68" rx="4" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.6"/>${fl(355,70,'RITKA GRÁFOS KÓDOK','middle')}${ft(355,90,'LDPC, turbó, digitális szökőkút','middle')}${ft(355,105,'gyors dekódolás a fal közelében','middle')}`);

/* 130. lap: ritka H paritásmátrix + páros Tanner-gráf (6 bit, 3 paritás) */
const tanner=(()=>{const H=[[1,1,1,0,0,0],[0,0,1,1,1,0],[0,1,0,0,1,1]];
 const mat=H.map((r,i)=>r.map((v,j)=>`<rect x="${38+j*26}" y="${44+i*26}" width="24" height="24" style="fill:${v?'#8c1d1d':'#faf4e6'};fill-opacity:${v?.18:1};stroke:#856022;stroke-width:1"/>${fl(50+j*26,60+i*26,v,'middle')}`).join('')).join('');
 const bx=j=>272+j*34,cx=i=>306+i*52;
 const eds=H.flatMap((r,i)=>r.map((v,j)=>v?`<path d="M${bx(j)} 56L${cx(i)} 108" style="fill:none;stroke:#856022;stroke-width:1.3"/>`:'')).join('');
 const bN=[0,1,2,3,4,5].map(j=>`<circle cx="${bx(j)}" cy="56" r="11" style="fill:#faf4e6;stroke:#8c1d1d;stroke-width:1.5"/>${ft(bx(j),59,'x'+(j+1),'middle')}`).join('');
 const cN=[0,1,2].map(i=>`<rect x="${cx(i)-11}" y="97" width="22" height="22" rx="2" style="fill:#f7ebcf;stroke:#856022;stroke-width:1.5"/>${ft(cx(i),111,'c'+(i+1),'middle')}`).join('');
 return svg('Balra egy ritka 3x6-os paritásellenőrző mátrix, jobbra a hozzá tartozó páros Tanner-gráf bit- és paritáscsúcsokkal',`${doboz(14,219)}${doboz(247,219)}${cim(26,'RITKA H MÁTRIX')}${cim(259,'TANNER-GRÁF')}${mat}${ft(116,136,'kevés egyes, gyors számolás','middle')}${eds}${bN}${cN}${ft(356,136,'x: bitek, c: paritásellenőrzők','middle')}`)})();

/* 131. lap: LLR tanh-szabály paritáscsúcsban */
const llrAbra=(()=>{const X=q=>272+(q+4)*22,Y=v=>84-v*42;
 const g=sor(-4,4,80,q=>[q,Math.tanh(q/2)]);
 return svg('Balra egy paritáscsúcs üzenetátadása log-esélyhányadosokkal, jobbra a tanh(q/2) függvény görbéje',`${doboz(14,219)}${doboz(247,219)}${cim(26,'PARITÁS-ÜZENET (LLR)')}${cim(259,'TANH(q / 2)')}<path class="fa2" d="M56 54L108 78"/><path class="fa2" d="M56 112L108 88"/><path class="fak" d="M138 83H196"/><circle cx="44" cy="52" r="11" style="fill:#faf4e6;stroke:#856022;stroke-width:1.4"/>${ft(44,55,'x₁','middle')}<circle cx="44" cy="114" r="11" style="fill:#faf4e6;stroke:#856022;stroke-width:1.4"/>${ft(44,117,'x₂','middle')}<rect x="108" y="68" width="30" height="30" rx="2" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.6"/>${fl(123,87,'⊕','middle')}<circle cx="208" cy="83" r="11" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.6"/>${ft(208,86,'x₃','middle')}${ft(84,54,'+2,0','middle')}${ft(84,116,'−1,0','middle')}${fl(168,75,'−0,735','middle')}
 ${teng(262,458,84,132,32,X(0))}${vonal(ut(g,q=>X(q[0]),q=>Y(q[1])),V,2.3)}${ft(X(0)-5,Y(1)+3,'+1','end')}${ft(X(0)-5,Y(-1)+3,'−1','end')}${ft(458,79,'q','end')}`)})();

/* 132. lap: BEC hámozásos (peeling) dekóder két lépése */
const hamozas=svg('Törlő csatornán a hámozásos dekóder előbb a c1 paritásból kiszámolja x3-at, majd a megnyíló c2 paritásból x5-öt',`${doboz(14,219)}${doboz(247,219)}${cim(26,'1. LÉPÉS: c₁ MEGOLDJA x₃-AT')}${cim(259,'2. LÉPÉS: c₂ MEGOLDJA x₅-ÖT')}${[[46,60,'1',0],[98,60,'0',0],[150,60,'?',1],[202,60,'1',0]].map(([x,y,t,hl])=>`<circle cx="${x}" cy="${y}" r="12" style="fill:${hl?'#f7ebcf':'#faf4e6'};stroke:${hl?'#8c1d1d':'#856022'};stroke-width:${hl?2:1.3}"/>${fl(x,y+4,t,'middle')}`).join('')}<rect x="86" y="100" width="24" height="24" rx="2" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.5"/>${ft(98,116,'c₁','middle')}<path d="M46 72L90 100M98 72V100M150 72L106 100" style="fill:none;stroke:#8c1d1d;stroke-width:1.4"/>${ft(123,139,'x₃ = 1 ⊕ 0 = 1','middle')}
 ${[[280,60,'1',0],[332,60,'1',0],[384,60,'?',1],[436,60,'0',0]].map(([x,y,t,hl])=>`<circle cx="${x}" cy="${y}" r="12" style="fill:${hl?'#f7ebcf':'#faf4e6'};stroke:${hl?'#8c1d1d':'#856022'};stroke-width:${hl?2:1.3}"/>${fl(x,y+4,t,'middle')}`).join('')}<rect x="320" y="100" width="24" height="24" rx="2" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.5"/>${ft(332,116,'c₂','middle')}<path d="M280 72L324 100M332 72V100M384 72L340 100" style="fill:none;stroke:#8c1d1d;stroke-width:1.4"/>${ft(356,139,'x₅ = 1 ⊕ 1 = 0','middle')}`);

/* 134. lap: turbókódoló és iteratív külső üzenetcsere */
const turbo=svg('Balra a turbókódoló két konvolúciós egységgel és keverővel, jobbra a két dekóder külső üzenetcseréje',`${doboz(14,219)}${doboz(247,219)}${cim(26,'TURBÓKÓDOLÓ')}${cim(259,'ITERATÍV DEKÓDER')}<rect x="106" y="42" width="66" height="28" rx="3" style="fill:#a87420;fill-opacity:.14;stroke:#856022;stroke-width:1.3"/>${ft(139,60,'KÓDOLÓ 1','middle')}<rect x="44" y="88" width="44" height="26" rx="3" style="fill:#8c1d1d;fill-opacity:.14;stroke:#8c1d1d;stroke-width:1.3"/>${fl(66,105,'π','middle')}<rect x="106" y="88" width="66" height="28" rx="3" style="fill:#a87420;fill-opacity:.14;stroke:#856022;stroke-width:1.3"/>${ft(139,106,'KÓDOLÓ 2','middle')}<path class="fa2" d="M26 56H104"/><path class="fa2" d="M36 56V101H42"/><path class="fa2" d="M88 101H104"/><path class="fa2" d="M172 56H212"/><path class="fa2" d="M172 101H212"/>${ft(216,60,'p₁')}${ft(216,105,'p₂')}
 <rect x="266" y="64" width="68" height="36" rx="3" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.5"/>${ft(300,86,'DEKÓDER 1','middle')}<rect x="382" y="64" width="68" height="36" rx="3" style="fill:#f7ebcf;stroke:#8c1d1d;stroke-width:1.5"/>${ft(416,86,'DEKÓDER 2','middle')}<path class="fa2" d="M334 72Q358 44 380 72"/><path class="fak" d="M380 92Q358 120 334 92"/>${ft(358,48,'külső LLR (π)','middle')}${ft(358,124,'visszacsatolás (π⁻¹)','middle')}`);

/* 135. lap: Repeat-Accumulate kódoló lánca */
const raKod=svg('A Repeat–Accumulate kódoló három lépése: ismétlés, véletlen permutáció és futó XOR akkumulátor',`${doboz(14,452,8,134)}${[['ADAT','K bit',26],['ISMÉTLÉS','×q (pl. 3)',128],['KEVERŐ','permutáció π',236],['AKKUMULÁTOR','tᵢ = tᵢ₋₁ ⊕ uᵢ',344]].map(([c,t,x],i)=>`<rect x="${x}" y="42" width="${i===0?76:84}" height="56" rx="4" style="fill:${i===3?'#8c1d1d':'#a87420'};fill-opacity:${i===3?.14:.12};stroke:${i===3?'#8c1d1d':'#856022'};stroke-width:1.4"/>${fl(x+(i===0?38:42),65,c,'middle')}${ft(x+(i===0?38:42),84,t,'middle')}${i<3?`<path class="fa2" d="M${x+(i===0?76:84)} 70H${[126,234,342][i]}"/>`:''}`).join('')}${ft(240,126,'Lineáris idejű kódolás, faktorgráfos dekódolás a Shannon-határ közelében','middle')}`);

/* 137. lap: kupon-gyűjtő vs digitális szökőkút csomagszáma */
const kupon=(()=>{const X=k=>56+(k/1000)*384,Y=n=>130-(n/8000)*94;
 const cPts=sor(50,1000,60,k=>[k,k*(Math.log(k)+0.5772)]);
 const fPts=sor(50,1000,60,k=>[k,1.05*k]);
 return svg('Szükséges csomagszám a forrásblokkok K számának függvényében: kupon-gyűjtő (K ln K) szemben a digitális szökőkúttal (≈1,05 K)',`${doboz(14,452,8,134)}${teng(48,458,130,136,18,56)}${vonal(ut(cPts,q=>X(q[0]),q=>Y(q[1])),V,2.4)}${vonal(ut(fPts,q=>X(q[0]),q=>Y(q[1])),A,2.3)}${fl(X(650),Y(4600)-12,'kupon-gyűjtő: ~K ln K','end')}${fl(X(960),Y(1050)-10,'szökőkút: ~1,05 K','end')}${[0,250,500,750,1000].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(50,Y(7500)+3,'7500','end')}${ft(50,Y(3500)+3,'3500','end')}${ft(458,124,'K','end')}${fl(62,25,'csomagok')}`)})();

/* 138. lap: ideális szoliton fokszám-eloszlás (d=1..10) */
const szoliton=(()=>{const K0=100,vals=[1/K0];for(let d=2;d<=10;d++)vals.push(1/(d*(d-1)));
 const X=i=>66+i*38,Y=v=>128-v*170;
 return svg('Az ideális szoliton fokszám-eloszlás első tíz értéke: a kettes fokú cseppek teszik ki a felét, mellette hosszú farok biztosítja a teljes lefedést',`${doboz(14,452,8,134)}${teng(48,458,128,134,18,56)}${vals.map((v,i)=>`<rect x="${X(i)}" y="${Y(v).toFixed(1)}" width="24" height="${(128-Y(v)).toFixed(1)}" style="fill:${i===1?'#8c1d1d':'#a87420'};fill-opacity:${i===1?.26:.18};stroke:${i===1?'#8c1d1d':'#856022'};stroke-width:1.2"/>${ft(X(i)+12,140,i+1,'middle')}`).join('')}${fl(X(1)+12,Y(.5)-6,'50%','middle')}${fl(X(2)+12,Y(1/6)-6,'16,7%','middle')}${fl(X(6),64,'ρ(d) = 1 / [d(d−1)]')}${ft(50,Y(.5)+3,'0,5','end')}${ft(458,122,'d','end')}${fl(62,25,'ρ(d)')}`)})();

/* 140. lap: a Shannon-fal meghódítása (Eb/N0 dB skála R=1/2 BPSK-nál) */
const verseny=(()=>{const X=db=>62+((db+2)/14.5)*378;
 const pontok=[[9.6,'kódolatlan',44],[7.6,'Hamming',66],[4.5,'konvolúciós',88],[0.9,'turbókód',108],[0.2,'LDPC',124]];
 return svg('A kódcsaládok fejlődése az Eb/N0 decibelskálán R=1/2 sebességnél: a modern LDPC és turbókódok tized decibelre jutottak Shannon határához',`${doboz(14,452,8,134)}${vonal(`M${X(-1.59).toFixed(1)} 22V130`,K,1.1,SZ)}${vonal(`M${X(0.19).toFixed(1)} 22V130`,V,1.2,SZ)}${teng(48,458,130,136,18,X(0))}${pontok.map(([db,nev,y],i)=>`<line x1="${X(0.19).toFixed(1)}" y1="${y}" x2="${X(db).toFixed(1)}" y2="${y}" style="stroke:${i>=3?'#8c1d1d':'#856022'};stroke-width:2"/><circle class="${i>=3?'fdot':'fdotg'}" cx="${X(db).toFixed(1)}" cy="${y}" r="3.8"/>${fl(X(db)+7,y+4,nev)}`).join('')}${ft(X(-1.59),18,'−1,59','middle')}${ft(X(0.19)+4,26,'R=½ határ (0,19 dB)')}${[-2,0,2,4,6,8,10,12].map(v=>ft(X(v),141,v,'middle')).join('')}${ft(458,124,'Eb/N0 (dB)','end')}`)})();

KV.lapok('mackay',String.raw`
<section class="pg chap" data-name="7. fejezet · Ritka gráfokon alapuló kódok">
  <p class="kicker">7. fejezet, ritka gráfokon alapuló kódok</p>
  <h2>A kör bezárul: a Shannon-fal meghódítása</h2>
  <p class="dropcap">A 3. fejezetben Shannon bebizonyította, hogy $R\lt C$ sebességgel létezik önkényesen kis hibájú kód, de a bizonyítás véletlen kódkönyve dekódolhatatlan volt. Negyvenöt évig a mérnöki kódok több decibellel elmaradtak ettől a faltól.</p>
  <figure class="fig">${korBezar}<figcaption>A könyv utolsó fejezetében összeér a két nagy szál: az információelmélet határai és a faktorgráfos valószínűségi üzenetátadás.</figcaption></figure>
  <p>Az áttörést két gondolat találkozása hozta el: olyan lineáris kódokat építünk, amelyek paritásmátrixa majdnem csupa nulla (<i>ritka gráf</i>), a dekódolást pedig az 5. fejezet <i>összeg–szorzat</i> algoritmusára bízzuk.</p>
  <p>Ebben a záró fejezetben megismerjük a négy nagy ritka gráfos kódcsaládot: az LDPC (Gallager) kódokat, a konvolúciós és turbókódokat, a Repeat–Accumulate kódokat, végül a csomagvesztéses hálózatok digitális szökőkútját.</p>
  <span class="folio">129</span>
</section>

<section class="pg chap" data-name="47.1–47.2 · LDPC kódok és a Tanner-gráf">
  <p class="kicker">47.1–47.2, Gallager-kódok</p>
  <h2>Ritka paritásmátrix és páros gráf</h2>
  <p class="dropcap">Robert Gallager már $1962$-ben feltalálta az <i>alacsony sűrűségű paritásellenőrző</i> (LDPC) kódokat, de az akkori gépek még túl lassúak voltak hozzájuk. David MacKay és Radford Neal $1996$-ban fedezte fel újra őket.</p>
  <p>Egy $(j,k)$-szabályos LDPC kódot egy $M\times N$-es bináris $H$ mátrix határoz meg ($H\mathbf x=\mathbf 0\pmod 2$), amelyben minden oszlopban pontosan $j$ darab (pl. $j=3$), minden sorban pedig pontosan $k$ darab (pl. $k=6$) egyes áll, a többi nulla.</p>
  <figure class="fig">${tanner}<figcaption>A $H$ mátrix sorai a paritásellenőrzők ($c_m$), oszlopai a bitek ($x_n$). Egy él akkor köti össze őket, ha $H_{mn}=1.$</figcaption></figure>
  <p><b>Kódsebesség és ritkaság.</b> Mivel a mátrixban $Nj=Mk$ egyes van, a paritássorok aránya $M/N=j/k,$ így a kódsebesség:</p>
  <div class="formula">$$R\ge 1-\frac{M}{N}=1-\frac{j}{k}$$</div>
  <p>Ha $N=1000,$ $j=3,$ $k=6,$ akkor $R\ge 1/2,$ és a félmillió mátrixelemből mindössze $3000$ darab ($0{,}6\%$) egyes. Ez a ritkaság teszi a dekódolást lineáris idejűvé.</p>
  <span class="folio">130</span>
</section>

<section class="pg chap" data-name="47.3 · LDPC dekódolás összeg–szorzat algoritmussal">
  <p class="kicker">47.3, hurkos üzenetátadás</p>
  <h2>Szavazó bitek és paritáscsúcsok</h2>
  <p class="dropcap">Hogyan javítja ki a hibákat az LDPC dekóder? A 130. lap Tanner-gráfja pontosan egy <i>faktorgráf</i> (92. lap), amelyen az 5. fejezet összeg–szorzat algoritmusa fut, a kényelmes <i>log-esélyhányadosokkal</i> ($L_n=\ln\frac{P(x_n=0)}{P(x_n=1)}$):</p>
  <div class="formula">$$\begin{aligned}q_{n\to m}&=L_n+\sum_{m'\in\mathcal M(n)\setminus m} r_{m'\to n}\\ \tanh\!\left(\frac{r_{m\to n}}{2}\right)&=\prod_{n'\in\mathcal N(m)\setminus n}\tanh\!\left(\frac{q_{n'\to m}}{2}\right)\end{aligned}$$</div>
  <figure class="fig">${llrAbra}<figcaption>A paritáscsúcs csak akkor tud biztosat mondani $x_3$-ról, ha a többi szomszédja magabiztos: a $\tanh$-szorzatot mindig a leggyengébb láncszem korlátozza.</figcaption></figure>
  <p><b>A két szabály jelentése.</b> A bitcsúcs egyszerűen összeadja a csatorna saját $L_n$ bizalmát és a többi paritásellenőrző szavazatát. A paritáscsúcs pedig a többi bit előjelének szorzatából (páros paritás) mondja meg, $0$-nak vagy $1$-nek kell-e lennie $x_n$-nek, a magabiztosságát pedig a $\tanh$-szorzat adja.</p>
  <p>Bár a Tanner-gráfban vannak körök, nagy $N$-nél és ritka éleknél a körök hosszúak, így a „hurkos” üzenetátadás néhány tíz iteráció alatt beáll a pontos kódszóra.</p>
  <span class="folio">131</span>
</section>

<section class="pg chap" data-name="47.5–47.6 · BEC hámozás és szabálytalan LDPC">
  <p class="kicker">47.5–47.6, hámozás és optimalizálás</p>
  <h2>A hámozásos dekóder és a $0{,}0045\;\text{dB}$</h2>
  <p class="dropcap">A törlő csatornán (BEC, 51. lap) az LDPC üzenetátadás kristálytisztán leegyszerűsödik: itt minden bit vagy hibátlanul ismert, vagy törölt (<code>?</code>). A <i>hámozásos</i> (peeling) dekóder két soros:</p>
  <ol class="steps">
    <li>Keress olyan $c_m$ paritáscsúcsot, amelyhez pontosan <i>egy</i> törölt bit csatlakozik.</li>
    <li>Számold ki ezt a bitet a többi ismert szomszéd XOR-jából, majd töröld a gráfból az éleit, és ismételd.</li>
  </ol>
  <figure class="fig">${hamozas}<figcaption>Minden megoldott bit újabb paritáscsúcsokat nyit meg: dominószerű láncreakció tisztítja meg az egész blokkot lineáris időben.</figcaption></figure>
  <p><b>Miért jobbak a szabálytalan (irregular) kódok?</b> Ha minden bit azonos $j=3$ fokú, a dekódolás néha nehezen indul be. Ha viszont keverjük a nagy fokú (erősen védett, gyorsan javuló) és a kis fokú (a paritásokat könnyen felszabadító) biteket, a két csoport egymást húzza előre.</p>
  <p>A fokszám-eloszlás pontos optimalizálásával (sűrűségfejlődés) a szabálytalan LDPC kódok $2001$-ben $0{,}0045\;\text{dB}$-re közelítették meg a bináris Gauss-csatorna Shannon-határát.</p>
  <span class="folio">132</span>
</section>

<section class="pg chap" data-name="47 · Kidolgozott feladatok">
  <p class="kicker">47, kidolgozott feladatok</p>
  <h2>LDPC ritkaság, hámozás és LLR-üzenet</h2>
  <ol class="steps">
    <li><b>Egy $(j=3,\;k=6)$-szabályos LDPC kód blokkhossza $N=1000.$ Hány paritássor van $H$-ban, mennyi a kódsebesség alsó korlátja, és a mátrix elemeinek hány százaléka $1$-es?</b>
      <br><i>1. lépés (sorok és sebesség):</i> $M=Nj/k=1000\cdot 3/6=500,$ így $R\ge 1-500/1000=0{,}50.$
      <br><i>2. lépés (sűrűség):</i> A $500\times 1000=500\,000$ elemből összesen $Nj=3000$ darab $1$-es, ami mindössze $3000/500\,000=0{,}6\%.$</li>
    <li><b>A 130. lap $3\times 6$-os kódjában ($c_1: x_1\oplus x_2\oplus x_3=0,$ $c_2: x_3\oplus x_4\oplus x_5=0,$ $c_3: x_2\oplus x_5\oplus x_6=0$) a vett vektor $(1,0,?,1,?,0).$ Fejtsd vissza $x_3$-at és $x_5$-öt, majd számold ki a $q_1=+2{,}0,\;q_2=-1{,}0$ bejövő LLR-ekhez tartozó paritásüzenetet.</b>
      <br><i>1. lépés (BEC hámozás):</i> $c_1$-ben csak $x_3$ hiányzik: $x_3=1\oplus 0=1.$ Ezután $c_2$-ben már csak $x_5$ hiányzik: $x_5=1\oplus 1=0.$ Ellenőrzés $c_3$-mal: $0\oplus 0\oplus 0=0.$
      <br><i>2. lépés (LLR üzenet):</i> $\tanh(r/2)=\tanh(1{,}0)\cdot\tanh(-0{,}5)=0{,}7616\cdot(-0{,}4621)=-0{,}3519\implies r=2\operatorname{artanh}(-0{,}3519)=-0{,}735.$</li>
  </ol>
  <span class="folio">133</span>
</section>

<section class="pg chap" data-name="48 · Konvolúciós kódok és turbókódok">
  <p class="kicker">48, léptetőregiszter és turbó</p>
  <h2>Memóriás kódolók és a turbó-áttörés</h2>
  <p class="dropcap">A <i>konvolúciós kód</i> nem különálló blokkokra vágja az adatot, hanem folyamatosan tolja át egy $m$ bites léptetőregiszteren: minden új $x_t$ bithez a legutóbbi $m+1$ bit különböző XOR-kombinációit küldi ki. A $2^m$ belső állapot időbeli átmenetei pontosan a 4. fejezet <i>rácsgráfját</i> (trellis) adják, ezért a dekódolása Viterbi- vagy előre–hátra algoritmus.</p>
  <figure class="fig">${turbo}<figcaption>A turbókód két egyszerű konvolúciós kódolót köt párhuzamosan egy keverőn át. A két dekóder körbe-körbe cseréli a frissen szerzett bizonyosságokat.</figcaption></figure>
  <p><b>A turbókód ($1993$).</b> Claude Berrou és munkatársai sokkolták a kódelméletet: ugyanazt az adatfolyamot egyszer eredeti sorrendben, egyszer pedig egy véletlen $\pi$ keverőn átküldve kódolták két kis konvolúciós kódolóval.</p>
  <p>A vevőnél az $1$. dekóder kiszámolja, mit tudott meg a saját paritásaiból (<i>külső információ</i>), és átadja a $2$. dekódernek, amely új priorként használja fel, majd visszaküldi a sajátját. Ez a turbófeltöltőszerű visszacsatolás az $1990$-es években először jutott $1\;\text{dB}$-en belülre Shannon falához.</p>
  <span class="folio">134</span>
</section>

<section class="pg chap" data-name="49 · Repeat–Accumulate kódok">
  <p class="kicker">49, egyszerűség és erő</p>
  <h2>Három lépés Shannon közelébe: RA-kódok</h2>
  <p class="dropcap">Lehet-e még egyszerűbb a kódoló az LDPC mátrixszorzásánál és a turbókódnál is? A <i>Repeat–Accumulate</i> (ismételd és összegezd) kód mindössze három elemi műveletből áll:</p>
  <figure class="fig">${raKod}<figcaption>Bár a puszta ismétlés önmagában gyenge (1. fejezet), a véletlen keverő és a futó XOR akkumulátor együtt meglepően erős ritka gráfos kódot alkot.</figcaption></figure>
  <ol class="steps">
    <li><b>Ismétlés.</b> Minden adatbitet megismételsz $q$-szor (pl. $q=3$), így $K$ bitből $N=qK$ bit lesz.</li>
    <li><b>Keverés.</b> A $qK$ bitet összekevered egy rögzített véletlen $\pi$ permutációval ($\mathbf u$).</li>
    <li><b>Akkumulátor.</b> Kiszámolod a futó modulo-$2$ összeget:</li>
  </ol>
  <div class="formula">$$t_i=t_{i-1}\oplus u_i\qquad (t_0=0,\;i=1,\dots,N)$$</div>
  <p>A kódolás $O(N)$ idejű és pár sor kód. A dekódolás pedig egy ritka faktorgráfon (ismétlő csúcsok és $t_i\oplus t_{i-1}=u_i$ paritásellenőrzők között) futó összeg–szorzat algoritmus, amely messze túlszárnyalja a hagyományos kódokat.</p>
  <span class="folio">135</span>
</section>

<section class="pg chap" data-name="48–49 · Kidolgozott feladatok">
  <p class="kicker">48–49, kidolgozott feladatok</p>
  <h2>Repeat–Accumulate és konvolúciós kódolás</h2>
  <ol class="steps">
    <li><b>Kódold a <code>101</code> üzenetet $q=3$-as Repeat–Accumulate kóddal, ahol a keverő oszloponként olvassa ki a három másolatot ($\mathbf u=(1,0,1,\;1,0,1,\;1,0,1)$). Mennyi a kódsebesség?</b>
      <br><i>1. lépés (ismétlés és keverés):</i> $111\;000\;111\xrightarrow{\pi}\mathbf u=(1,0,1,1,0,1,1,0,1).$
      <br><i>2. lépés (futó XOR akkumulátor, $t_0=0$):</i> $t_1=1,$ $t_2=1\oplus 0=1,$ $t_3=1\oplus 1=0,$ $t_4=0\oplus 1=1,$ $t_5=1,$ $t_6=0,$ $t_7=1,$ $t_8=1,$ $t_9=0.$
      <br><i>3. lépés (eredmény):</i> A kódszó <code>110110110</code>, a kódsebesség $R=3/9=1/3.$</li>
    <li><b>Egy $m=2$ memóriájú konvolúciós kódoló generátorai $y_1=x_t\oplus s_1\oplus s_2$ és $y_2=x_t\oplus s_2.$ Hány állapota van, és mi a kimenete <code>00</code> állapotból a <code>101</code> bemenetre?</b>
      <br><i>1. lépés (állapotok és sebesség):</i> $2^m=4$ állapot (<code>00, 01, 10, 11</code>), bitenként $2$ kimenet ($R=1/2$).
      <br><i>2. lépés (lépések):</i> $x=1$ (<code>00→10</code>): $y=(1,1);$ $x=0$ (<code>10→01</code>): $y=(1,0);$ $x=1$ (<code>01→10</code>): $y=(0,0).$ Kimenet: <code>11 10 00</code>.</li>
  </ol>
  <span class="folio">136</span>
</section>

<section class="pg chap" data-name="50.1 · Digitális szökőkút és kupon-gyűjtő">
  <p class="kicker">50.1, sebesség nélküli kódolás</p>
  <h2>A digitális szökőkút elve</h2>
  <p class="dropcap">Tegyük fel, hogy egy $K=1000$ csomagra darabolt fájlt sugárzol százezer vevőnek egy csomagvesztéses hálózaton, visszajelzés nélkül. Ha csak ismételgeted a $K$ csomagot véletlenszerűen, minden vevő a <i>kupon-gyűjtő problémába</i> ütközik:</p>
  <div class="formula">$$\mathbb E[N_{\text{kupon}}]=K\sum_{k=1}^K \frac1k\approx K(\ln K+\gamma)$$</div>
  <figure class="fig">${kupon}<figcaption>Kupon-gyűjtéssel az utolsó néhány hiányzó csomagra végtelenül sokat kell várni ($7485$ csomag $K=1000$-nél). A digitális szökőkútnál bármely $\sim 1050$ csepp elég.</figcaption></figure>
  <p><b>A sebesség nélküli (rateless) megoldás.</b> A <i>digitális szökőkút</i> (Luby, Byers, Mitzenmacher) nem fix $R=K/N$ arányú blokkokat gyárt, hanem végtelen sok véletlen <i>cseppet</i> szór ki: minden csepp néhány véletlenül választott forrásblokk XOR-összege.</p>
  <p>Mint egy ivókútnál: nem számít, melyik cseppeket kapod el a vödrödbe, amint összegyűlt $K'=K(1+\epsilon)$ csepp (akár $5\%$ vagy $50\%$ a csomagvesztés), a teljes fájl pontosan visszaállítható.</p>
  <span class="folio">137</span>
</section>

<section class="pg chap" data-name="50.2–50.3 · LT-kódok és a szoliton-eloszlás">
  <p class="kicker">50.2–50.3, fokszám-tervezés</p>
  <h2>Luby-transzformáció és a szoliton-hullám</h2>
  <p class="dropcap">A <i>Luby-transzformáció</i> (LT) kód dekódere pontosan a 132. lap hámozásos algoritmusa: keress egy $1$-es fokú cseppet, olvasd le a forrásblokkját, vond ki (XOR) az összes többi szomszédos cseppből, és ismételd. Az $1$-es fokú cseppek halmazát <i>hullámnak</i> (ripple) hívjuk.</p>
  <figure class="fig">${szoliton}<figcaption>Ha minden csepp foka túl nagy, sosem indul el a hámozás; ha túl kicsi, sok blokk kimarad. A szoliton-eloszlás épp életben tartja az $1$-es fokú hullámot.</figcaption></figure>
  <p><b>Az ideális szoliton-eloszlás.</b> Michael Luby kiszámolta azt a fokszám-eloszlást, amelynél várhatóan pontosan $1$ aktív csepp van a hullámban minden egyes lépésben:</p>
  <div class="formula">$$\rho(1)=\frac1K,\qquad \rho(d)=\frac{1}{d(d-1)}\quad (d=2,\dots,K)$$</div>
  <p>A teleszkópos összeg pontosan $1$-re adódik, az átlagos fokszám pedig csak $\approx\ln K+\gamma$ ($K=1000$-nél mindössze $7{,}49$ XOR/csepp). A véletlen ingadozások ellen egy apró csúcsot adnak hozzá (<i>robusztus szoliton</i>), a <i>Raptor-kódok</i> pedig egy külső LDPC előkóddal már konstans átlagfokot és $O(K)$ időt érnek el.</p>
  <span class="folio">138</span>
</section>

<section class="pg chap" data-name="50 · Kidolgozott feladatok">
  <p class="kicker">50, kidolgozott feladatok</p>
  <h2>Kupon-gyűjtő és LT hámozás számokkal</h2>
  <ol class="steps">
    <li><b>Egy $K=1000$ csomagos fájlt sugárzunk visszajelzés nélkül. Hány csomagot kell átlagosan elfognia egy vevőnek véletlen ismétléssel (kupon-gyűjtő), illetve egy $5\%$ többletű digitális szökőkúttal?</b>
      <br><i>1. lépés (kupon-gyűjtő):</i> A $1000$-edik harmonikus szám $H_{1000}=\sum_{k=1}^{1000}\frac1k\approx\ln 1000+0{,}577=7{,}485,$ így átlagosan $1000\cdot 7{,}485\approx 7485$ csomag kell.
      <br><i>2. lépés (szökőkút):</i> $1{,}05\cdot 1000=1050$ csomag elegendő: több mint hétszeres megtakarítás.</li>
    <li><b>Négy bináris forrásblokk ($s_1,s_2,s_3,s_4$) LT-kódolásából négy csepp érkezett: $t_1=s_2=1,$ $t_2=s_1\oplus s_2=1,$ $t_3=s_1\oplus s_3\oplus s_4=0,$ $t_4=s_2\oplus s_4=0.$ Fejtsd vissza az összes blokkot hámozással.</b>
      <br><i>1. lépés ($t_1$ foka $1$):</i> Közvetlenül $s_2=1.$ Kivonjuk $t_2$-ből és $t_4$-ből: $t_2'=s_1=1\oplus 1=0,$ és $t_4'=s_4=0\oplus 1=1.$
      <br><i>2. lépés ($t_2'$ és $t_4'$ foka $1$):</i> Megvan $s_1=0$ és $s_4=1.$ Mindkettőt kivonjuk $t_3$-ból: $s_3=0\oplus 0\oplus 1=1.$ A teljes fájl: $(0,\;1,\;1,\;1).$</li>
  </ol>
  <span class="folio">139</span>
</section>

<section class="pg chap" data-name="47–50 · A Shannon-fal meghódítása">
  <p class="kicker">47–50, fél évszázad versenye</p>
  <h2>Ötven év a $-1{,}59\;\text{dB}$-es fal felé</h2>
  <p class="dropcap">Az 1. fejezetben láttuk Shannon $1948$-as ígéretét, a 3. fejezetben (59. lap) pedig kiszámoltuk a végtelen sávszélesség $-1{,}59\;\text{dB}$-es falát (és $R=1/2$ bináris BPSK jelre a $0{,}19\;\text{dB}$-es határt). A ritka gráfos kódok fél évszázad alatt teljesen bezárták a rést.</p>
  <figure class="fig">${verseny}<figcaption>$R=1/2$ sebességnél $10^{-5}$ bithibához szükséges jelenergia ($E_b/N_0$): a kódolatlan $9{,}6\;\text{dB}$-ről a szabálytalan LDPC tized decibelen belülre jutott a fizikai falhoz.</figcaption></figure>
  <p><b>Miért nem ment korábban?</b> A klasszikus algebrai kódok (Hamming, BCH, Reed–Solomon) merev, kemény döntésű algoritmusokkal dekódoltak, és a $d$ minimális távolságra optimalizáltak (4. fejezet, 70. lap). Ezzel elveszítették a csatorna puha valószínűségeit.</p>
  <p>A turbó-, LDPC- és RA-kódok mindhárom akadályt ledöntötték: (1) hosszú, véletlenszerű szerkezet, (2) puha LLR valószínűségek megőrzése, (3) lokális üzenetátadás ritka faktorgráfon. Ezzel az információelmélet elméleti határa mérnöki mindennappá vált.</p>
  <span class="folio">140</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · 5G, Wi-Fi, DVB-S2 és RaptorQ">
  <p class="kicker">mérnöki kitérő, modern szabványok</p>
  <h2>Hol dolgoznak ma a ritka gráfok?</h2>
  <p class="dropcap">Amikor telefonon videót nézel vagy Wi-Fi-n fájlt töltesz le, a háttérben másodpercenként több millió faktorgráfos üzenetátadás fut le szilíciumchipeken.</p>
  <p><b>LDPC minden rádióban.</b> A DVB-S2 műholdas televízió, a Wi-Fi 6/7 (IEEE 802.11ax/be), a $10\;\text{Gbit/s}$-os Ethernet és az 5G NR mobilhálózat adatcsatornái mind szabálytalan, hardverbarát (kvázi-ciklikus) LDPC kódokat használnak. A $3\text{G}$ és $4\text{G}$ (LTE) szabványokban a turbókódok uralkodtak, majd $5\text{G}$-ben a nagy adatsebességnél jobban párhuzamosítható LDPC vette át a stafétát.</p>
  <p><b>RaptorQ és csomagszintű védelem.</b> A digitális szökőkút leszármazottai (Raptor és RaptorQ, RFC 6330) élő mobilos műsorszórásban és műholdas fájlátvitelben védik az adatokat: a vevőnek nem kell visszakérnie az elveszett csomagokat, elég még néhány cseppet fognia.</p>
  <p class="takeaway"><b>A gyakorlat igazolása</b>Gallager $1962$-es, harminc évig elfeledett ötlete ma a bolygó vezeték nélküli adatforgalmának gerincét hordozza.</p>
  <span class="folio">141</span>
</section>

<section class="pg chap" data-name="Összekötő feladat · Műholdas fájlátvitel">
  <p class="kicker">7. fejezet, összekötő feladat</p>
  <h2>Egy műholdas adás négy eszközzel</h2>
  <p class="dropcap">Egy műholdról $K=500$ csomagos képfájlt sugárzunk sok földi állomásra, fizikai rétegen $(j=3,\;k=9)$-szabályos LDPC kóddal ($N=1800$). Számold ki a négy fő jellemzőt.</p>
  <ol class="steps">
    <li><b>LDPC mátrix és sűrűség (130. lap).</b> A paritássorok száma $M=1800\cdot 3/9=600,$ a kódsebesség $R=1-600/1800=2/3.$ A $600\times 1800$ elemből $3\cdot 1800=5400$ darab $1$-es, tehát a sűrűség mindössze $0{,}50\%.$</li>
    <li><b>Shannon-határ $R=2/3$-nál (59. lap).</b> Valós Gauss-csatornán $\eta=2R=4/3$ mellett $E_b/N_0\ge\frac{2^{4/3}-1}{4/3}=1{,}140,$ azaz $0{,}57\;\text{dB}.$ Az LDPC kód tized decibelekre megközelíti ezt.</li>
    <li><b>Szökőkút vs. kupon-gyűjtő (137. lap).</b> Csomagszinten véletlen ismétléssel átlagosan $500\,H_{500}\approx 3396$ csomag kellene minden vevőnek; egy $5\%$ többletű szökőkúttal $525$ csomag is elég (több mint hatszoros gyorsulás).</li>
    <li><b>Közös dekódolási elv.</b> Fizikai szinten az LDPC LLR üzenetátadása, csomagszinten az LT/Raptor hámozás ugyanazt a ritka páros gráfot használja.</li>
  </ol>
  <span class="folio">142</span>
</section>

<section class="pg chap" data-name="Áttekintő táblázat · 7. fejezet">
  <p class="kicker">7. fejezet, áttekintő</p>
  <h2>Ritka gráfos kódcsaládok</h2>
  <p class="dropcap">A négy modern hibajavító kódcsalád összehasonlítása egyetlen táblázatban.</p>
  <table class="mtab">
    <tr><th>Kódcsalád</th><th>Szerkezet</th><th>Dekóder / erősség</th></tr>
    <tr><td>LDPC</td><td>ritka $H$, Tanner-gráf</td><td>összeg–szorzat, 5G / Wi-Fi</td></tr>
    <tr><td>Turbókód</td><td>$2$ konvolúciós + keverő</td><td>külső LLR csere, 4G LTE</td></tr>
    <tr><td>RA-kód</td><td>ismétlés + $\pi$ + XOR</td><td>$O(N)$ kódolás, ritka gráf</td></tr>
    <tr><td>LT / Raptor</td><td>rateless XOR-cseppek</td><td>hámozás, szoliton-eloszlás</td></tr>
  </table>
  <p><b>A kötet íve (1–7. fejezet).</b> Egyetlen fogalommal indultunk: az információ annyit ér, amennyire meglep. Ebből nőtt ki a tömörítés ($L\ge H$), a zajos csatorna kapacitása ($R\lt C$), a Bayes-következtetés és Occam borotvája, a neurális hálók tanulása, végül a Shannon-határt elérő ritka gráfos kódok világa.</p>
  <span class="folio">143</span>
</section>

<section class="pg chap" data-name="Összefoglaló · 7. fejezet">
  <p class="kicker">7. fejezet, összefoglaló</p>
  <h2>Ami ebből megmarad</h2>
  <ul class="sumlist">
    <li><b>LDPC és Tanner-gráf.</b> A majdnem üres $H$ paritásmátrix páros gráfján az összeg–szorzat algoritmus (LLR-rel) lineáris időben dekódol; szabálytalan fokszámokkal tized decibelen belülre ér Shannon falához.</li>
    <li><b>Turbó- és RA-kódok.</b> Két egyszerű kódoló keverővel és iteratív üzenetcserével, illetve egyetlen ismétlés–keverés–akkumulátor lánc messze felülmúlja a klasszikus blokk-kódokat.</li>
    <li><b>Digitális szökőkút.</b> A sebesség nélküli LT/Raptor kódok a szoliton-eloszlással kikerülik a kupon-gyűjtő csapdát ($K\ln K$ helyett $\approx K$ csomag).</li>
    <li><b>Az egész kötet tanulsága.</b> A kódolás, a statisztikai következtetés és a gépi tanulás ugyanannak a valószínűségszámításnak és üzenetátadásnak a különböző arcai.</li>
  </ul>
  <div class="qs">
    <p class="qs-h">Gondold tovább</p>
    <ol>
      <li>Miért romlik az LDPC összeg–szorzat dekódere, ha a Tanner-gráf tele van $4$ hosszúságú rövid körökkel?</li>
      <li>Miért nem elég egy LT-kódban, ha minden egyes csepp foka fixen $d=3$?</li>
      <li>Mi a közös a 4. fejezet katonaszámlálásában, az 5. fejezet faktorgráfjában, a 6. fejezet visszaterjesztésében és a 7. fejezet LDPC-dekóderében?</li>
    </ol>
  </div>
  <span class="folio">144</span>
</section>

<section class="pg chap" data-name="Kísérlet · útmutató (7. fejezet)">
  <p class="kicker">kísérlet, útmutató</p>
  <h2>Mire figyelj a kísérletben?</h2>
  <p class="dropcap">Balra a $K$ ismeretlen forrásblokkot ($s_1\dots s_K$), jobbra a szökőkútból érkezett XOR-cseppeket ($t_1\dots t_N$) látod a páros Tanner-gráfon. A négyzetekben álló szám a még megmaradt fokszám; a vörös <code>1</code>-esek alkotják az aktív hullámot.</p>
  <ol class="steps">
    <li><b>Szoliton módban kattintgass az <i>1 hámozás</i> gombra.</b> Nézd meg, ahogy egy vörös <code>1</code>-es fokú csepp felszabadít egy forrásblokkot (arany kör), elvágja az összes szomszédos élét (szaggatott vonal), és ettől újabb cseppek foka esik le <code>1</code>-re.</li>
    <li><b>Kattints a <i>Végig hámoz</i> gombra.</b> Ha a hullám elakad, mielőtt minden blokk arany lenne, kérj még egy cseppet a <i>+1 csepp</i> gombbal, és folytasd a hámozást.</li>
    <li><b>Válts <i>Egyenletes (3–5)</i> módra,</b> és próbáld meg a <i>Végig hámoz</i> gombot: egyetlen <code>1</code>-es fokú csepp sincs (<code>hullám: 0</code>), ezért a dekóder meg sem tud mozdulni, hiába van sok csepp.</li>
    <li><b>Húzd fel a <i>blokkok (K)</i> csúszkát $12$-re,</b> és figyeld meg, hogy alig $K+3$ szoliton-cseppből is végigfut a dominó-hullám.</li>
  </ol>
  <p class="takeaway"><b>A hullám titka</b>A szökőkút nem csoda: a fokszám-eloszlás gondoskodik róla, hogy minden lehámozott blokk pontosan nyisson egy újabb ajtót.</p>
  <span class="folio">145</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A digitális szökőkút">
  <div class="demo-head"><h3>A digitális szökőkút</h3><span>LT hámozásos dekóder ritka Tanner-gráfon</span></div>
  <div class="demo" data-demo="mackay-g">
    <div class="dcv"><canvas aria-label="Páros Tanner-gráf bal oldalon forrásblokkokkal, jobb oldalon XOR-cseppekkel és élő hámozásos dekódolással"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Szökőkút vezérlés">
        <button class="chip on" type="button" data-dist="soliton">Szoliton</button>
        <button class="chip" type="button" data-dist="uniform">Egyenletes</button>
        <button class="chip" type="button" data-add>+1 csepp</button>
        <button class="chip" type="button" data-step>1 hámozás</button>
        <button class="chip" type="button" data-all>Végig hámoz</button>
      </div>
      <div class="rowc"><label for="mk7-k">blokkok (K)</label><input id="mk7-k" type="range" data-k="k" min="6" max="12" step="1" value="8"><span class="val" data-v="k">8</span></div>
      <div class="readout"><span>blokkok K: <b data-dk>—</b></span><span>cseppek: <b data-dn>—</b></span><span>megfejtve: <b data-ds>—</b></span><span>hullám: <b data-dr>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Az arany körök megfejtett blokkok, a vörös 1-es négyzetek az aktív hullám cseppei, a szaggatott élek már lehámozva.</p>
  <span class="folio">146</span>
</section>
`,7);
}
