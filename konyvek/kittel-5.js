'use strict';
/* VII. kötet (Kittel), 5. fejezet: A szabad elektronok Fermi-gáza (99–122. lap) */
{
const {V,A,K,vonal,doboz}=ABRA;
const SZ='stroke-dasharray:4 3';
const colHex=c=>c===V?'#8c1d1d':c===A?'#856022':'#2a2218';
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Szabad elektronok Fermi-gáza ábra">${doboz(8,w-16,4,h-8)}${body}</svg>`;
const pont=(x,y,r=3.2,c=V)=>`<circle cx="${(+x).toFixed(1)}" cy="${(+y).toFixed(1)}" r="${r}" style="fill:${colHex(c)}"/>`;
const nyil=(x1,y1,x2,y2,c=V,w=1.8)=>{
 const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L;
 const hx=x2-ux*6,hy=y2-uy*6,px=-uy*3,py=ux*3;
 return `<path d="M${(+x1).toFixed(1)} ${(+y1).toFixed(1)}L${(+x2).toFixed(1)} ${(+y2).toFixed(1)}" style="stroke:${colHex(c)};stroke-width:${w};fill:none"/>`
       +`<polygon points="${(+x2).toFixed(1)},${(+y2).toFixed(1)} ${(hx+px).toFixed(1)},${(hy+py).toFixed(1)} ${(hx-px).toFixed(1)},${(hy-py).toFixed(1)}" style="fill:${colHex(c)}"/>`;
};
const ft=(x,y,t,an='start')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${an}" class="ft">${t}</text>`;
const fl=(x,y,t,an='start')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${an}" class="fl">${t}</text>`;
const fc=(x,y,t,an='start')=>`<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${an}" class="flt">${t}</text>`;

/* 100. lap: 1D potenciáldoboz energiaszintjei és Pauli-feltöltés (↑↓) */
const doboz1D=(()=>{
 const x0=64,x1=210,yB=118,yT=30;
 let b=fc(22,16,'1D POTENCIÁLDOBOZ (E_n ∝ n²)')
  +vonal(`M${x0} ${yT}V${yB}H${x1}V${yT}`,K,1.8);
 const lvls=[[1,106],[2,88],[3,62],[4,36]];
 lvls.forEach(([n,y])=>{
  b+=vonal(`M${x0+4} ${y}H${x1-4}`,n<=3?V:K,n<=3?1.6:1.0,n===4?SZ:'');
  b+=ft(x0-6,y+3,`n=${n}`,'end');
  if(n<=3){
   b+=fl(x0+56,y-3,'↑  ↓','middle');
  }else{
   b+=ft(x0+72,y-4,'üres (T = 0 K)','middle');
  }
 });
 b+=fl(x1+8,65,'E_F');
 /* jobb oldal: n=1,2,3 állóhullámok */
 const rx0=286,rx1=430;
 b+=fc(268,16,'ÁLLÓHULLÁMOK: sin(nπx/L)');
 [[1,106],[2,76],[3,46]].forEach(([n,y])=>{
  b+=vonal(`M${rx0} ${y}H${rx1}`,K,0.8,SZ);
  let p='';
  for(let i=0;i<=50;i++){
   const f=i/50,x=rx0+f*(rx1-rx0),yy=y-11*Math.sin(n*Math.PI*f);
   p+=(i?'L':'M')+`${x.toFixed(1)} ${yy.toFixed(1)}`;
  }
  b+=`<path d="${p}" style="stroke:${n===3?'#8c1d1d':'#856022'};stroke-width:1.7;fill:none"/>`;
  b+=ft(rx0-6,y+3,`n=${n}`,'end');
 });
 b+=ft(137,132,'minden szintre max. 2 elektron (↑↓)','middle');
 b+=ft(358,132,'0 ≤ x ≤ L','middle');
 return svg(468,142,b);
})();

/* 101. lap: Fermi-Dirac eloszlás T=0 és T>0 mellett */
const fdAbra=(()=>{
 const x0=54,x1=426,y0=116,y1=28;
 const tx=e=>x0+(e/2.0)*(x1-x0),ty=f=>y0-f*(y0-y1);
 let p1='',p2='';
 for(let i=0;i<=100;i++){
  const e=2.0*i/100;
  const f1=1/(Math.exp((e-1)/0.08)+1);
  const f2=1/(Math.exp((e-0.96)/0.22)+1);
  p1+=(i?'L':'M')+`${tx(e).toFixed(1)} ${ty(f1).toFixed(1)}`;
  p2+=(i?'L':'M')+`${tx(e).toFixed(1)} ${ty(f2).toFixed(1)}`;
 }
 return svg(468,142,
  fc(22,16,'FERMI–DIRAC-ELOSZLÁS: f(ε) = 1 / [exp((ε − μ)/k_B T) + 1]')
 +vonal(`M${x0} ${y0}H${x1}M${x0} ${y1}V${y0}`,K,1.1)
 /* T=0 lépcső */
 +vonal(`M${x0} ${ty(1).toFixed(1)}H${tx(1).toFixed(1)}V${y0}`,K,2.0)
 +`<path d="${p1}" style="stroke:#8c1d1d;stroke-width:2.1;fill:none"/>`
 +`<path d="${p2}" style="stroke:#856022;stroke-width:1.6;stroke-dasharray:5 3;fill:none"/>`
 +pont(tx(1),ty(0.5),3.5,V)
 +vonal(`M${tx(1).toFixed(1)} ${y1}V${y0}`,V,0.9,SZ)
 +ft(x0-6,ty(1)+3,'1','end')+ft(x0-6,ty(0.5)+3,'0,5','end')+ft(x0-6,y0+3,'0','end')
 +ft(x0,y0+14,'0','middle')+ft(tx(1),y0+14,'E_F','middle')+ft(tx(1.8),y0+14,'ε →','middle')
 +fl(tx(0.08),ty(0.76),'T = 0 K (éles lépcső)')
 +fl(tx(1.16),ty(0.70),'k_B T ≪ E_F (vörös)')
 +fl(tx(1.36),ty(0.34),'magas T (szaggatott)'));
})();

/* 103. lap: 3D Fermi-gömb a k-térben (2D metszet) és állapotsűrűség D(E) */
const fermiGombAbra=(()=>{
 /* bal: 2D k-tér rácspontok és Fermi-kör */
 const cx=116,cy=72,R=39,sp=12;
 let pts='';
 for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
  const x=cx+i*sp,y=cy+j*sp,inside=Math.hypot(i*sp,j*sp)<=R+0.5;
  if(Math.hypot(i*sp,j*sp)<=49)pts+=pont(x,y,inside?2.4:1.4,inside?V:K);
 }
 const b1=fc(22,16,'FERMI-GÖMB A k-TÉRBEN')
  +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.8"/>`
  +pts+nyil(cx,cy,cx+R*0.72,cy-R*0.69,A,1.8)+fl(cx+R*0.78+4,cy-R*0.72,'k_F')
  +ft(cx,138,'minden pont: 2 spinállapot','middle');
 /* jobb: 3D D(E) ~ sqrt(E) betöltve E_F-ig */
 const rx0=254,rx1=438,ry0=118,ry1=32;
 const tx=e=>rx0+(e/1.5)*(rx1-rx0),ty=d=>ry0-(d/1.3)*(ry0-ry1);
 let fillP=`M${rx0} ${ry0}`,envP='';
 for(let i=0;i<=60;i++){
  const e=1.5*i/60,x=tx(e),y=ty(Math.sqrt(e));
  envP+=(i?'L':'M')+`${x.toFixed(1)} ${y.toFixed(1)}`;
  if(e<=1.005)fillP+=`L${x.toFixed(1)} ${y.toFixed(1)}`;
 }
 fillP+=`L${tx(1).toFixed(1)} ${ry0}Z`;
 const b2=fc(248,16,'3D ÁLLAPOTSŰRŰSÉG: D(ε) ∝ √ε')
  +`<path d="${fillP}" style="fill:rgba(133,96,34,.22);stroke:none"/>`
  +`<path d="${envP}" style="stroke:#8c1d1d;stroke-width:2.0;fill:none"/>`
  +vonal(`M${rx0} ${ry0}H${rx1}M${rx0} ${ry1}V${ry0}`,K,1.1)
  +vonal(`M${tx(1).toFixed(1)} ${ty(1).toFixed(1)}V${ry0}`,V,1.4,SZ)
  +ft(tx(1),ry0+13,'E_F','middle')+ft(tx(0.5),ry0-14,'betöltve (T=0)','middle')
  +ft(tx(1.26),ty(1.18),'üres','middle');
 return svg(468,146,b1+b2);
})();

/* 108. lap: Fém fajhője alacsony T-n: C/T = gamma + A T^2 egyenes */
const fajhoFemAbra=(()=>{
 const x0=64,x1=424,y0=114,y1=30;
 return svg(468,138,
  fc(22,16,'ALACSONY HŐMÉRSÉKLETI FÉMFAJHŐ: C / T = γ + A T²')
 +vonal(`M${x0} ${y0}H${x1}M${x0} ${y1}V${y0}`,K,1.1)
 /* egyenes: metszéspont gamma (y=82), meredekség A */
 +vonal(`M${x0} 82L${x1-20} 36`,V,2.4)
 +vonal(`M${x0} 82H${x1-40}`,A,1.2,SZ)
 +pont(x0,82,4.0,V)+pont(144,72,3.0,K)+pont(224,62,3.0,K)+pont(304,52,3.0,K)+pont(384,41,3.0,K)
 +ft(x0-6,85,'γ','end')
 +fl(128,96,'elektron-rész (γ: tengelymetszet)')
 +fl(148,46,'fonon-rész (A: meredekség)')
 +ft(244,130,'T² →','middle'));
})();

/* 111. lap: A Fermi-gömb eltolódása E elektromos térben */
const eltolasAbra=(()=>{
 const cx=176,cy=76,R=42,dx=16;
 return svg(468,138,
  fc(22,16,'ÁRAMVEZETÉS: A FERMI-GÖMB ELTOLÓDÁSA δk = −e E τ / ℏ')
 +vonal(`M64 ${cy}H296M${cx} 26V124`,K,0.9,SZ)
 +`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:none;stroke:#2a2218;stroke-width:1.4;stroke-dasharray:4 3"/>`
 +`<circle cx="${cx+dx}" cy="${cy}" r="${R}" style="fill:rgba(133,96,34,.16);stroke:#8c1d1d;stroke-width:2.0"/>`
 +nyil(cx,cy,cx+dx,cy,V,2.0)+fl(cx+dx/2,cy-10,'δk','middle')
 +nyil(418,66,340,66,K,2.0)+fl(379,56,'E tér (balra)','middle')
 +ft(379,86,'csak a Fermi-felszín','middle')
 +ft(379,99,'elektronjai szóródnak','middle')
 +ft(cx,132,'egyensúly (szaggatott) → eltolt gömb (vörös)','middle'));
})();

/* 114. lap: Hall-effektus geometriája (I, B, E_H) */
const hallAbra=(()=>{
 const x0=84,x1=354,y0=46,y1=96;
 return svg(468,138,
  fc(22,16,'HALL-EFFEKTUS: LORENTZ-ERŐ ÉS KERESZTIRÁNYÚ E_H MEZŐ')
 +`<rect x="${x0}" y="${y0}" width="${x1-x0}" height="${y1-y0}" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.6"/>`
 +nyil(30,71,78,71,K,2.0)+fl(54,62,'I (áram)','middle')
 /* elektronok balra mennek, B befelé (⊗) -> Lorentz-erő lefelé! */
 +`<path d="M336 71 Q220 74 102 88" style="stroke:#8c1d1d;stroke-width:2.1;fill:none"/>`
 +nyil(120,86,100,88,V,2.1)+fl(224,66,'elektronok (v_d balra)','middle')
 /* töltések felül/alul */
 +fl(136,41,'+   +   +   +   +','start')
 +fl(136,110,'−   −   −   −   −','start')
 +nyil(382,52,382,92,A,2.0)+fl(392,75,'E_H')
 +ft(418,46,'B ⊗','middle')+ft(418,58,'(befelé)','middle')
 +ft(234,129,'stacionárius állapotban: e E_H = e v_d B  →  R_H = −1 / (n e)','middle'));
})();

KV.lapok('kittel',String.raw`
<section class="pg chap" data-name="5. fejezet · A szabad elektronok Fermi-gáza">
  <p class="kicker">5. fejezet, fémek elektronjai</p>
  <h2>Hogyan lehet „szabad” egy elektron a sűrű kristályban?</h2>
  <p class="dropcap">A nátriumatomnak egyetlen külső $3s$ vegyértékelektronja van. Amikor $10^{22}$ nátriumatom fémkristállyá áll össze, ezek a külső elektronok leszakadnak a saját atomjukról, és közös <b>vezetési elektrongázként</b> járják be az egész kristályt. A megmaradó pozitív $\text{Na}^+$ iontörzsek a rácsban maradnak.</p>
  <p><b>A nagy meglepetés (Sommerfeld-modell):</b> a legegyszerűbb modellben teljesen elhanyagoljuk mind az iontörzsek periodikus rácsát, mind az elektronok közötti Coulomb-taszítást. Csupán két kvantummechanikai törvényt tartunk meg: a <i>hullámtermészetet</i> (Schrödinger-egyenlet) és a <b>Pauli-féle kizárási elvet</b> (egyetlen kvantumállapotban legfeljebb egy elektron ülhet).</p>
  <p><b>Miért működik ez mégis elképesztően jól?</b></p>
  <ol class="steps">
    <li><b>Elektron–ion szórás:</b> egy tökéletes periodikus rácsban a kvantummechanikai elektronhullám <i>szóródás nélkül</i> áthalad (6. fejezet Bloch-tétele), ahogy a fény is átmegy a tiszta üvegen.</li>
    <li><b>Elektron–elektron ütközés:</b> a Pauli-elv miatt a mélyen lévő elektronoknak egyszerűen <i>nincs hová</i> szóródniuk, mert minden közeli állapot foglalt.</li>
  </ol>
  <p>Ezzel a két alapelvvel a szabad elektronok Fermi-gáza egy csapásra megmagyarázza a fémek fajhőjét, Ohm törvényét, a Hall-effektust és a Wiedemann–Franz-törvényt.</p>
  <span class="folio">99</span>
</section>

<section class="pg chap" data-name="5-1 · Energiaszintek 1D potenciáldobozban">
  <p class="kicker">5-1, egy dimenzió az alapoktól</p>
  <h2>Szabad elektron egy 1D dobozban és a Fermi-szint</h2>
  <p class="dropcap">Kezdjük egy $L$ hosszúságú, végtelen falú egydimenziós potenciáldobozzal ($0\le x\le L$), amelyben a potenciál nulla. Egy $m$ tömegű elektron időfüggetlen Schrödinger-egyenlete:</p>
  <div class="formula">$$-\frac{\hbar^2}{2m}\,\frac{d^2\psi_n}{dx^2}=\varepsilon_n\,\psi_n(x),\qquad \psi_n(0)=\psi_n(L)=0$$</div>
  <figure class="fig">${doboz1D}<figcaption>Minden $n$ állóhullám-pályán két ellentétes spinű elektron ($\uparrow,\downarrow$) fér el: $N$ elektron az $n_F=N/2$ szintig tölti meg a dobozt.</figcaption></figure>
  <p>A falakon eltűnő megoldások a $\psi_n(x)=\sqrt{\frac{2}{L}}\sin\left(\frac{n\pi x}{L}\right)$ állóhullámok ($n=1,2,3,\dots$), amelyek pontos energiája:</p>
  <div class="formula">$$\varepsilon_n=\frac{\hbar^2}{2m}\left(\frac{n\pi}{L}\right)^2$$</div>
  <p><b>Töltsünk be $N$ elektront $T=0\;\text{K}$-en:</b> a Pauli-elv szerint minden $n$ pályára legfeljebb <b>2 elektron</b> fér el (egy fel- és egy le-spinnel). Az alapállapotban alulról felfelé sorban megtöltjük az első $n_F=N/2$ szintet. A legmagasabb betöltött szint energiája a <b>Fermi-energia ($E_F$)</b>:</p>
  <div class="formula">$$E_F=\frac{\hbar^2}{2m}\left(\frac{N\pi}{2L}\right)^2$$</div>
  <p>Fontos észrevenni: a Fermi-energia csak az $N/L$ elektronsűrűségtől függ, és még az abszolút nulla fokon is hatalmas mozgási energiát kényszerít a legfelső elektronokra.</p>
  <span class="folio">100</span>
</section>

<section class="pg chap" data-name="5-1 · A Fermi–Dirac-eloszlás hőmérsékletfüggése">
  <p class="kicker">5-1, véges hőmérséklet</p>
  <h2>Mit csinál a melegítés a Fermi-tengerrel?</h2>
  <p class="dropcap">Abszolút nulla fokon ($T=0\;\text{K}$) a betöltöttség éles lépcsőfüggvény: $E_F$ alatt minden állapot $100\%$-osan foglalt, $E_F$ felett minden állapot teljesen üres. Hogyan változik ez $T\gt 0$ hőmérsékleten? A kvantumstatisztika (Schroeder, I. kötet) adja a <b>Fermi–Dirac-eloszlást</b>:</p>
  <div class="formula">$$f(\varepsilon)=\frac{1}{e^{(\varepsilon-\mu)/(k_B T)}+1}$$</div>
  <figure class="fig">${fdAbra}<figcaption>Még melegítéskor is csak a Fermi-szint körüli keskeny, néhány $k_B T$ széles sáv puhul fel; a mélyen fekvő elektronok mozdulatlanul befagyva maradnak.</figcaption></figure>
  <p><b>A $\mu$ kémiai potenciál jelentése:</b> $\varepsilon=\mu$ esetén a nevező $e^0+1=2,$ tehát $f(\mu)=\frac{1}{2}$ <i>minden</i> hőmérsékleten. Abszolút nullán $\mu(0)=E_F,$ szobahőmérsékleten pedig a fémekben $\mu(T)\approx E_F$ néhány százezredrésznyi eltéréssel.</p>
  <ol class="steps">
    <li><b>Mélyen a tenger alatt ($E_F-\varepsilon\gg k_B T$):</b> az exponenciális szinte nulla, így $f(\varepsilon)\approx 1.$ Ezek az elektronok <i>nem tudnak</i> $k_B T$ hőenergiát felvenni, mert a felettük lévő szintek már mind foglaltak.</li>
    <li><b>A Fermi-él közelében ($|\varepsilon-E_F|\lesssim 2k_B T$):</b> itt vannak üres állapotok elérhető közelségben. Csak ez a vékony felszíni réteg vesz részt a fajhőben és a szóródásban.</li>
    <li><b>Magasan felette ($\varepsilon-E_F\gg k_B T$):</b> az $+1$ elhanyagolható, és visszakapjuk a klasszikus Boltzmann-farkat: $f(\varepsilon)\approx e^{-(\varepsilon-\mu)/(k_B T)}.$</li>
  </ol>
  <span class="folio">101</span>
</section>

<section class="pg chap" data-name="5-1 · Kidolgozott feladatok">
  <p class="kicker">5-1, kidolgozott feladatok</p>
  <h2>1D kvantumdrót Fermi-energiája és Fermi-él</h2>
  <ol class="steps">
    <li><b>Egy $L=1{,}00\;\text{nm}$ hosszú 1D potenciáldobozban $N=10$ szabad elektron található $T=0\;\text{K}$-en. Határozd meg az alapállapot $\varepsilon_1$ energiáját és a rendszer $E_F$ Fermi-energiáját eV-ban.</b>
      <br><i>1. lépés ($\varepsilon_1$):</i> $\varepsilon_1=\frac{\hbar^2\pi^2}{2m L^2}=\frac{(1{,}055\times 10^{-34})^2\cdot 9{,}870}{2\cdot 9{,}109\times 10^{-31}\cdot 10^{-18}}\;\text{J}\approx 6{,}02\times 10^{-20}\;\text{J}\approx 0{,}376\;\text{eV}.$
      <br><i>2. lépés (Pauli-feltöltés):</i> $10$ elektron a két spin miatt pontosan az első $n_F=10/2=5$ energiaszintet tölti meg ($n=1,2,3,4,5$).
      <br><i>3. lépés ($E_F$):</i> $E_F=\varepsilon_5=5^2\,\varepsilon_1=25\cdot 0{,}376\approx 9{,}40\;\text{eV}.$ (Már egyetlen nanométeres dobozban is elektronvoltos nagyságrend adódik: ugyanez a skála jelenik meg a valódi fémekben is.)</li>
    <li><b>Mekkora a $f(\varepsilon)$ betöltöttségi valószínűség $\varepsilon=\mu+2k_B T$-nél és $\varepsilon=\mu-2k_B T$-nél? Igazold a részecske–lyuk szimmetriát.</b>
      <br><i>1. lépés:</i> $\varepsilon=\mu+2k_B T$-nél $f=\frac{1}{e^2+1}=\frac{1}{8{,}389}\approx 0{,}119$ ($11{,}9\%$).
      <br><i>2. lépés:</i> $\varepsilon=\mu-2k_B T$-nél $f=\frac{1}{e^{-2}+1}=\frac{e^2}{1+e^2}\approx 0{,}881$ ($88{,}1\%$).
      <br><i>3. lépés (szimmetria):</i> $f(\mu+\Delta)+f(\mu-\Delta)=\frac{1}{e^x+1}+\frac{1}{e^{-x}+1}=\frac{1}{e^x+1}+\frac{e^x}{1+e^x}=1.$ Pontosan annyi állapot ürül ki $\mu$ alatt, amennyi megtelik $\mu$ felett.</li>
  </ol>
  <span class="folio">102</span>
</section>

<section class="pg chap" data-name="5-2 · A 3D szabad elektrongáz és a Fermi-gömb">
  <p class="kicker">5-2, három dimenzió</p>
  <h2>A 3D Fermi-gömb és az állapotsűrűség levezetése</h2>
  <p class="dropcap">Lépjünk át egy $L$ élű ($V=L^3$) fémkockába. A falhatások helyett használjunk <i>periodikus peremfeltételt</i> ($\psi(x+L,y,z)=\psi(x,y,z)$ stb.), amely haladó síkhullámokat ad: $\psi_{\mathbf k}(\mathbf r)=V^{-1/2}e^{i\mathbf k\cdot\mathbf r},$ ahol a megengedett hullámvektorok $k_x,k_y,k_z=\frac{2\pi}{L}\cdot(\text{egész}),$ energiájuk pedig $\varepsilon_{\mathbf k}=\frac{\hbar^2 k^2}{2m}.$</p>
  <figure class="fig">${fermiGombAbra}<figcaption>Balra: $T=0\;\text{K}$-en a betöltött $\mathbf k$-pontok egy $k_F$ sugarú gömböt töltenek ki. Jobbra: 3D-ben $D(\varepsilon)$ négyzetgyökösen nő az energiával.</figcaption></figure>
  <p><b>A Fermi-gömb sugara ($k_F$):</b> a $\mathbf k$-térben minden állapot egy $(2\pi/L)^3$ térfogatú cellát foglal el. A $k_F$ sugarú gömb térfogata $\frac{4\pi}{3}k_F^3;$ megszorozva a $2$-es spinfaktorral pontosan $N$ elektron fér bele:</p>
  <div class="formula">$$N=2\cdot\frac{\frac{4\pi}{3}k_F^3}{(2\pi/L)^3}=\frac{V}{3\pi^2}\,k_F^3 \implies k_F=\left(3\pi^2 n\right)^{1/3}\qquad \left(n=\frac{N}{V}\right)$$</div>
  <p>Innen azonnal adódik a <b>Fermi-energia</b>, a <b>Fermi-sebesség</b> és a <b>Fermi-hőmérséklet</b>:</p>
  <div class="formula">$$E_F=\frac{\hbar^2}{2m}\left(3\pi^2 n\right)^{2/3},\qquad v_F=\frac{\hbar k_F}{m},\qquad T_F=\frac{E_F}{k_B}$$</div>
  <p><b>3D állapotsűrűség $D(\varepsilon)$:</b> írjuk fel $N(\varepsilon)$-t $\varepsilon$ függvényében: $N(\varepsilon)=\frac{V}{3\pi^2}\left(\frac{2m\varepsilon}{\hbar^2}\right)^{3/2}.$ Deriválva $\varepsilon$ szerint:</p>
  <div class="formula">$$D(\varepsilon)=\frac{dN}{d\varepsilon}=\frac{V}{2\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\varepsilon^{1/2}=\frac{3N}{2E_F}\left(\frac{\varepsilon}{E_F}\right)^{1/2}$$</div>
  <span class="folio">103</span>
</section>

<section class="pg chap" data-name="5-2 · Valódi fémek Fermi-paraméterei">
  <p class="kicker">5-2, nagyságrendek a természetben</p>
  <h2>Milyen forró és gyors a fémek „hideg” elektrongáza?</h2>
  <p class="dropcap">Helyettesítsük be a valódi fémek $n$ elektronsűrűségét a 103. lap képleteibe (Kittel 6. fejezet, 1. táblázat). Az eredmények első látásra döbbenetesek:</p>
  <table class="mtab">
    <thead><tr><th>Fém ($Z$)</th><th>$n$ ($10^{28}\;\text{m}^{-3}$)</th><th>$E_F$ (eV)</th><th>$v_F$ ($10^6\;\text{m/s}$)</th><th>$T_F$ (K)</th></tr></thead>
    <tbody>
      <tr><td><b>K (1)</b></td><td>$1{,}40$</td><td>$2{,}12$</td><td>$0{,}86$</td><td>$24\,600$</td></tr>
      <tr><td><b>Na (1)</b></td><td>$2{,}65$</td><td>$3{,}24$</td><td>$1{,}07$</td><td>$37\,600$</td></tr>
      <tr><td><b>Li (1)</b></td><td>$4{,}70$</td><td>$4{,}75$</td><td>$1{,}29$</td><td>$55\,100$</td></tr>
      <tr><td><b>Ag (1)</b></td><td>$5{,}85$</td><td>$5{,}50$</td><td>$1{,}39$</td><td>$63\,800$</td></tr>
      <tr><td><b>Cu (1)</b></td><td>$8{,}45$</td><td>$7{,}02$</td><td>$1{,}57$</td><td>$81\,500$</td></tr>
      <tr><td><b>Al (3)</b></td><td>$18{,}06$</td><td>$11{,}65$</td><td>$2{,}02$</td><td>$135\,200$</td></tr>
    </tbody>
  </table>
  <p><b>Három tanulság a táblázatból:</b></p>
  <ol class="steps">
    <li><b>Relativisztikushoz közeli sebesség:</b> a rézben a Fermi-felszínen mozgó elektronok $1{,}57\times 10^6\;\text{m/s}$ sebességgel száguldanak (a fénysebesség $0{,}5\%$-a) még abszolút nulla fokon is.</li>
    <li><b>Szobahőmérséklet = mélyhűtés:</b> a réz Fermi-hőmérséklete $T_F=81\,500\;\text{K}$ (tizenötszöröse a Nap felszínének). Ehhez képest a $300\;\text{K}$ szobahőmérséklet mindössze $T/T_F\approx 0{,}0037$: az elektrongáz teljesen <i>elfajult</i> (kvantumos) állapotban van.</li>
    <li><b>Óriási Fermi-nyomás:</b> a $T=0$ elektrongáz teljes mozgási energiája $U_0=\int_0^{E_F}\varepsilon D(\varepsilon)\,d\varepsilon=\frac{3}{5}N E_F.$ Mivel $E_F\propto V^{-2/3},$ a kvantumos nyomás $P=-\frac{\partial U_0}{\partial V}=\frac{2}{5}n E_F:$ ez magyarázza, miért olyan nehezen összenyomhatók a fémek (és ugyanez tartja meg a fehér törpecsillagokat is a gravitációs összeomlással szemben).</li>
  </ol>
  <span class="folio">104</span>
</section>

<section class="pg chap" data-name="5-2 · Kidolgozott feladatok">
  <p class="kicker">5-2, kidolgozott feladatok</p>
  <h2>A réz Fermi-gömbje és kvantumos nyomása</h2>
  <ol class="steps">
    <li><b>A réz FCC kristály rácsállandója $a=3{,}61\;\text{\AA}$ (egy cellában $4$ atom, atomonként $1$ vezetési elektron, így $n=8{,}45\times 10^{28}\;\text{m}^{-3}$). Számold ki lépésről lépésre a réz $k_F,$ $v_F,$ $E_F,$ $T_F$ értékeit és a $P=\frac{2}{5}n E_F$ Fermi-nyomását.</b>
      <br><i>1. lépés ($k_F$):</i> $k_F=(3\pi^2\cdot 8{,}45\times 10^{28})^{1/3}$ $=(2{,}502\times 10^{30})^{1/3}\approx 1{,}36\times 10^{10}\;\text{m}^{-1}=1{,}36\;\text{\AA}^{-1}.$
      <br><i>2. lépés ($v_F$):</i> $v_F=\frac{\hbar k_F}{m}=\frac{1{,}055\times 10^{-34}\cdot 1{,}36\times 10^{10}}{9{,}109\times 10^{-31}}$ $\approx 1{,}57\times 10^6\;\text{m/s}.$
      <br><i>3. lépés ($E_F$ és $T_F$):</i> $E_F=\frac{1}{2}m v_F^2\approx 1{,}125\times 10^{-18}\;\text{J}\approx 7{,}02\;\text{eV}.$ Innen $T_F=E_F/k_B\approx 81\,500\;\text{K}.$
      <br><i>4. lépés (Fermi-nyomás):</i> $P=\frac{2}{5}n E_F=0{,}4\cdot 8{,}45\times 10^{28}\cdot 1{,}125\times 10^{-18}$ $\approx 38{,}0\;\text{GPa}$ (közel $375\,000$ atmoszféra belső kvantumnyomás, amelyet az iontörzsek Coulomb-vonzása egyensúlyoz ki).</li>
    <li><b>Igazold közvetlen integrálással, hogy $T=0\;\text{K}$-en egy elektron átlagos mozgási energiája pontosan $\frac{3}{5}E_F,$ nem pedig $\frac{1}{2}E_F.$</b>
      <br><i>Megoldás:</i> a 103. lapról $D(\varepsilon)=\frac{3N}{2E_F^{3/2}}\varepsilon^{1/2}.$ Így $U_0=\int_0^{E_F}\varepsilon D(\varepsilon)\,d\varepsilon=\frac{3N}{2E_F^{3/2}}\int_0^{E_F}\varepsilon^{3/2}\,d\varepsilon=\frac{3N}{2E_F^{3/2}}\cdot\frac{2}{5}E_F^{5/2}=\frac{3}{5}N E_F.$ A nagyobb energián sűrűbb $D(\varepsilon)\propto\sqrt{\varepsilon}$ állapotok felhúzzák az átlagot $0{,}5$-ről $0{,}6$-ra.</li>
  </ol>
  <span class="folio">105</span>
</section>

<section class="pg chap" data-name="5-3 · A fémek elektronfajhőjének rejtélye">
  <p class="kicker">5-3, a nagy klasszikus kudarc</p>
  <h2>Miért nem adnak $\frac{3}{2}Nk_B$ fajhőt a fém elektronjai?</h2>
  <p class="dropcap">A 20. század elején a klasszikus fizika súlyos ellentmondásba ütközött. Ha egy fémben atomonként van egy szabad elektron, akkor a klasszikus ekvipartíció szerint ezeknek $\frac{3}{2}Nk_B$ fajhőt kellene hozzáadniuk a rács $3Nk_B$ fajhőjéhez, összesen $4{,}5\,Nk_B$-t. A kísérlet viszont $300\;\text{K}$-en szinte pontosan $3Nk_B$-t mért: az elektronok mintha <i>láthatatlanok</i> lettek volna a kaloriméter számára.</p>
  <p><b>Sommerfeld kvantumos megoldása (szemléletes levezetés):</b> a 101. lapon láttuk, hogy $T$ hőmérsékleten csak a Fermi-szint alatti $\sim k_B T$ vastag héjban ülő elektronok tudnak a felette lévő üres szintekre felugrani. Hány ilyen aktív elektron van?</p>
  <ol class="steps">
    <li><b>Aktív töredék:</b> nagyjából $N_{\text{akt}}\approx N\cdot\frac{T}{T_F}.$ (Rézben $300\;\text{K}$-en ez az elektronok mindössze $0{,}37\%$-a.)</li>
    <li><b>Energiaemelkedés:</b> mindegyik aktív elektron nagyságrendileg $k_B T$ energiát vesz fel, tehát $\Delta U\approx N_{\text{akt}}\,k_B T=N k_B\frac{T^2}{T_F}.$</li>
    <li><b>Elektronfajhő:</b> $T$ szerint deriválva $C_{\text{el}}\sim N k_B\frac{T}{T_F}.$ A pontos Sommerfeld-sorfejtés a $\frac{\pi^2}{2}$ numerikus szorzót adja meg:</li>
  </ol>
  <div class="formula">$$C_{\text{el}}=\frac{\pi^2}{2}\,Nk_B\,\frac{T}{T_F}=\frac{\pi^2}{3}\,D(E_F)\,k_B^2 T=\gamma\,T$$</div>
  <p>Mivel $T/T_F\approx 10^{-2}\text{–}10^{-3},$ a szobahőmérsékleti elektronfajhő századrésze a klasszikusnak: a rejtély egyetlen sorban megoldódott.</p>
  <span class="folio">106</span>
</section>

<section class="pg chap" data-name="5-3 · A teljes fémfajhő: γT + AT³">
  <p class="kicker">5-3, alacsony hőmérsékleti próba</p>
  <h2>Amikor az elektronok mégis legyőzik a fononokat</h2>
  <p class="dropcap">Alacsony hőmérsékleten ($T\ll\Theta_D$) a 4. fejezetben levezetett fonon-fajhő $T^3$-nel zuhan, míg az elektronfajhő csak $T$-vel lineárisan csökken. A kettő összege:</p>
  <div class="formula">$$C_V(T)=\gamma\,T+A\,T^3 \implies \frac{C_V(T)}{T}=\gamma+A\,T^2$$</div>
  <figure class="fig">${fajhoFemAbra}<figcaption>Ha a mért $C_V/T$ értékeket $T^2$ függvényében ábrázoljuk, egyenes kapunk: a tengelymetszet közvetlenül megadja $\gamma$-t (azaz $D(E_F)$-et), a meredekség pedig $\Theta_D$-t.</figcaption></figure>
  <p><b>A termikus effektív tömeg ($m^*/m$):</b> ha összehasonlítjuk a kísérletileg mért $\gamma_{\text{mért}}$ tengelymetszetet a szabad elektronmodell $\gamma_{\text{szab}}=\frac{\pi^2 R}{2 T_F}$ jóslatával, nagyságrendben remek az egyezés, de az arányuk, $\frac{m^*}{m}=\frac{\gamma_{\text{mért}}}{\gamma_{\text{szab}}},$ gyakran eltér $1$-től:</p>
  <ol class="steps">
    <li><b>Egyszerű fémek ($\text{Na}, \text{K}, \text{Cu}, \text{Al}$):</b> $m^*/m\approx 1{,}2\text{–}1{,}5.$ Az apró növekedést a periodikus kristálypotenciál (sávszerkezet) és az elektron–fonon kölcsönhatás okozza (az elektron „magával vonszol” egy fononfelhőt).</li>
    <li><b>Átmenetifémek ($\text{Fe}, \text{Ni}, \text{Pt}$):</b> itt a keskeny $d$-sávban nagyon nagy az $D(E_F)$ állapotsűrűség, ezért $\gamma$ akár $5\text{–}10$-szerese is lehet a szabad elektron értéknek.</li>
  </ol>
  <span class="folio">107</span>
</section>

<section class="pg chap" data-name="5-3 · Kidolgozott feladatok">
  <p class="kicker">5-3, kidolgozott feladatok</p>
  <h2>Réz elektron- és fonon-fajhője $300\;\text{K}$-en és $1\;\text{K}$-en</h2>
  <ol class="steps">
    <li><b>A réz szabad elektron Fermi-hőmérséklete $T_F=81\,500\;\text{K},$ Debye-hőmérséklete $\Theta_D=343\;\text{K}$ (85. lap). Számold ki a szabad elektron $\gamma$ együtthatóját, hasonlítsd össze $C_{\text{el}}$-t és $C_{\text{fon}}$-t $300\;\text{K}$-en és $1\;\text{K}$-en, majd keresd meg, hány kelvinen egyenlő a kettő.</b>
      <br><i>1. lépés ($\gamma$):</i> $\gamma=\frac{\pi^2 R}{2 T_F}=\frac{9{,}870\cdot 8{,}314}{2\cdot 81\,500}\approx 5{,}04\times 10^{-4}\;\text{J/(mol}\cdot\text{K}^2)=0{,}504\;\text{mJ/(mol}\cdot\text{K}^2).$
      <br><i>2. lépés ($300\;\text{K}$):</i> $C_{\text{el}}=0{,}504\times 10^{-3}\cdot 300\approx 0{,}151\;\text{J/(mol}\cdot\text{K)},$ míg $C_{\text{fon}}\approx 23{,}4\;\text{J/(mol}\cdot\text{K)}.$ Az elektronok mindössze $0{,}65\%$-ot adnak hozzá.
      <br><i>3. lépés ($1\;\text{K}$):</i> $C_{\text{el}}=0{,}504\;\text{mJ/(mol}\cdot\text{K)},$ míg a Debye $T^3$-törvényből $C_{\text{fon}}=1944\cdot(1/343)^3\approx 0{,}048\;\text{mJ/(mol}\cdot\text{K)}.$ $1\;\text{K}$-en az elektronok már <b>tízszer</b> nagyobb fajhőt adnak, mint a rács.
      <br><i>4. lépés (keresztezési pont):</i> $\gamma T=AT^3\implies T=\sqrt{\gamma/A}=\sqrt{0{,}504/0{,}048}\approx 3{,}23\;\text{K}$ (folyékony hélium tartománya).</li>
    <li><b>Miért nem változtatja meg számottevően $\mu(T)$ értékét a $300\;\text{K}$-es melegítés rézben?</b>
      <br><i>Megoldás:</i> a Sommerfeld-sorfejtés szerint $\mu(T)\approx E_F\left[1-\frac{\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right].$ Rézre $T/T_F=0{,}00368,$ négyzete $1{,}35\times 10^{-5},$ így $\mu$ eltolódása mindössze $0{,}001\%$.</li>
  </ol>
  <span class="folio">108</span>
</section>

<section class="pg chap" data-name="5-4 · Elektromos vezetés és Ohm törvénye">
  <p class="kicker">5-4, transzport fémekben</p>
  <h2>Ohm törvénye és a Fermi-gömb eltolódása</h2>
  <p class="dropcap">Kapcsoljunk egy állandó $\mathbf E$ elektromos teret a fémre. Egy vezetési elektron $\mathbf k$ hullámvektorára a kvantummechanikai erőegyenlet $\hbar\frac{d\mathbf k}{dt}=-e\mathbf E.$ Ha nem volnának ütközések, a teljes Fermi-gömb egyenletesen gyorsulna a $\mathbf k$-térben. A fononokkal és rácshibákkal való ütközések (átlagos szabadidő $\tau$) azonban egy állandó eltolódásnál megállítják:</p>
  <figure class="fig">${eltolasAbra}<figcaption>Az egész Fermi-gömb egy parányi $\delta\mathbf k=-e\mathbf E\tau/\hbar$ vektorral tolódik el: a nagy többség továbbra is kiejti egymást, az áramot a megmaradó felszíni félhold viszi.</figcaption></figure>
  <p><b>A vezetőképesség levezetése:</b> stacionárius állapotban $\delta\mathbf k=-\frac{e\mathbf E\tau}{\hbar},$ így az átlagos <b>sodródási sebesség</b> $\mathbf v_d=\frac{\hbar\delta\mathbf k}{m}=-\frac{e\tau}{m}\mathbf E.$ Az áramsűrűség $\mathbf j=n(-e)\mathbf v_d:$ innen azonnal megkapjuk <b>Ohm törvényét</b> ($\mathbf j=\sigma\mathbf E$):</p>
  <div class="formula">$$\sigma=\frac{n e^2 \tau}{m},\qquad \rho=\frac{1}{\sigma}=\frac{m}{n e^2 \tau}$$</div>
  <p><b>Két kulcsfontosságú felismerés:</b></p>
  <ol class="steps">
    <li><b>Sodródási vs. Fermi-sebesség:</b> a képlet formálisan megegyezik a klasszikus Drude-képlettel, de fizikailag <i>teljesen más</i>: az áramot valójában a $v_F\sim 10^6\;\text{m/s}$ sebességű felszíni elektronok csekély egyensúlytalansága adja, míg a $v_d$ sodródási átlag $1\;\text{A/mm}^2$-nél alig $0{,}07\;\text{mm/s}$.</li>
    <li><b>Átlagos szabad úthossz:</b> mivel a szóródás kizárólag a Fermi-felszínen történhet, a szabad úthossz $\ell=v_F\tau$ (nem pedig a sokkal kisebb termikus sebesség $\times\tau$).</li>
  </ol>
  <span class="folio">109</span>
</section>

<section class="pg chap" data-name="5-4 · Matthiessen-szabály és szabad úthossz">
  <p class="kicker">5-4, ellenállás forrásai</p>
  <h2>Fononszórás, szennyezések és Matthiessen szabálya</h2>
  <p class="dropcap">Mi határozza meg a $\tau$ ütközési időt egy valódi fémben? Ha az elektronok két független mechanizmussal ütköznek (a hőmozgást végző <b>rácsfononokkal</b> ($1/\tau_L$) és a statikus <b>szennyezésatomokkal, rácshibákkal</b> ($1/\tau_i$)), akkor az ütközési ráták egyszerűen összeadódnak:</p>
  <div class="formula">$$\frac{1}{\tau}=\frac{1}{\tau_L(T)}+\frac{1}{\tau_i} \implies \rho(T)=\rho_L(T)+\rho_i$$</div>
  <p>Ez a <b>Matthiessen-szabály</b>, amely két jól elkülönülő szakaszt ad a fémek ellenállásgörbéjén:</p>
  <ol class="steps">
    <li><b>Szobahőmérséklet ($T\gtrsim\Theta_D$):</b> a fononok száma arányos $T$-vel, ezért a szórási ráta $1/\tau_L\propto T,$ tehát a fémek ellenállása lineárisan nő a hőmérséklettel ($\rho_L\propto T$).</li>
    <li><b>Folyékony hélium ($T\to 0$):</b> a fononok befagynak ($\rho_L\propto T^5\to 0$), és csak a hőmérséklet-független $\rho_i$ <b>maradékellenállás</b> marad meg. Minél tisztább a fém, annál kisebb $\rho_i$: a $\text{RRR}=\rho(300\;\text{K})/\rho(4\;\text{K})$ maradékellenállás-arány a fém tisztaságának fő mérőszáma (ultra-tiszta káliumban és rézben eléri a $10^4$-et, ahol $\ell$ már milliméteres).</li>
  </ol>
  <p><b>Számolási példa (réz $300\;\text{K}$-en):</b> a réz fajlagos ellenállása $\rho=1{,}70\times 10^{-8}\;\Omega\cdot\text{m},$ $n=8{,}45\times 10^{28}\;\text{m}^{-3}.$ Innen $\tau=\frac{m}{n e^2\rho}\approx 2{,}47\times 10^{-14}\;\text{s},$ a szabad úthossz pedig $\ell=v_F\tau=1{,}57\times 10^6\cdot 2{,}47\times 10^{-14}\approx 38{,}8\;\text{nm}$: több mint <b>száz rácsállandó</b> anélkül, hogy az elektron egyetlen atomnak is nekiütközne.</p>
  <span class="folio">110</span>
</section>

<section class="pg chap" data-name="5-5 · A Hall-effektus levezetése">
  <p class="kicker">5-5, mágneses térben</p>
  <h2>A Hall-effektus: töltéssűrűség és előjel mérése</h2>
  <p class="dropcap">Az ellenállásból önmagában csak az $n\tau$ szorzat látszik, az $n$ töltéshordozó-sűrűség és a töltés <i>előjele</i> nem. Ezt a kettőt egyszerre méri meg a <b>Hall-effektus</b> (1879).</p>
  <figure class="fig">${hallAbra}<figcaption>Mágneses térben a Lorentz-erő az egyik élre tereli az elektronokat, amíg a kialakuló $E_H$ keresztirányú mező pontosan ki nem egyenlíti.</figcaption></figure>
  <p><b>Pontos levezetés:</b> folyjon $j_x$ áram $x$-irányban (a negatív elektronok $-x$ felé sodródnak $v_x=-j_x/(ne)$ sebességgel), és kapcsoljunk $B_z$ mágneses teret $z$-irányban. A Lorentz-erő $\mathbf F=-e(\mathbf E+\mathbf v\times\mathbf B).$ Stacionárius állapotban $y$-irányba nem folyhat áram ($v_y=0$), tehát az $y$-irányú eredő erő nulla:</p>
  <div class="formula">$$-e(E_y-v_x B_z)=0 \implies E_y=v_x B_z=-\frac{1}{ne}\,j_x B_z$$</div>
  <p>A <b>Hall-együttható</b> definíciója $R_H=\frac{E_y}{j_x B_z},$ amely szabad elektronokra tisztán a sűrűség reciproka:</p>
  <div class="formula">$$R_H=-\frac{1}{n e},\qquad V_H=\frac{|R_H|\,I B}{d}=\frac{I B}{n e d}$$</div>
  <p><b>A nagy meglepetés (Kittel 6. fejezet, 4. táblázat):</b> az alkálifémekre ($\text{Na}, \text{K}$) a képlet $1\%$-on belül tökéletes (1 elektron/atom, negatív $R_H$). A berillium, az alumínium és az indium Hall-együtthatója viszont <b>pozitív</b> (Al: pontosan mintha atomonként $1$ pozitív töltéshordozó lenne). Ezt a szabad elektrongáz nem tudja megmagyarázni: a megoldást a 6. fejezet <i>energiasávjai és lyukai</i> adják meg.</p>
  <span class="folio">111</span>
</section>

<section class="pg chap" data-name="5-5 · A Wiedemann–Franz-törvény">
  <p class="kicker">5-5, hővezetés fémekben</p>
  <h2>A Wiedemann–Franz-törvény és a Lorenz-szám</h2>
  <p class="dropcap">Miért jó hővezető szinte minden jó elektromos vezető fém? Mert mind az elektromos töltést, mind a hőenergiát <b>ugyanazok a Fermi-felszíni elektronok</b> szállítják.</p>
  <p>Írjuk be a gázkinetikai $\kappa=\frac{1}{3}C_{\text{vol}}v_F\ell$ képletbe az 106. lapon levezetett elektronfajhőt ($C_{\text{vol}}=\frac{\pi^2}{2}nk_B\frac{T}{T_F}=\frac{\pi^2 n k_B^2 T}{m v_F^2}$, felhasználva, hogy $k_B T_F=\frac{1}{2}m v_F^2$) és $\ell=v_F\tau$-t:</p>
  <div class="formula">$$\kappa_{\text{el}}=\frac{1}{3}\cdot\frac{\pi^2 n k_B^2 T}{m v_F^2}\cdot v_F\cdot(v_F\tau)=\frac{\pi^2 n k_B^2 T \tau}{3 m}$$</div>
  <p>Most osszuk el $\kappa_{\text{el}}$-t a 109. lapon kapott $\sigma=\frac{ne^2\tau}{m}$ elektromos vezetőképességgel. <b>Minden anyagspecifikus paraméter ($n, m, \tau$) egyszerre kiesik:</b></p>
  <div class="formula">$$\frac{\kappa}{\sigma T}=L=\frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2\approx 2{,}443\times 10^{-8}\;\text{W}\cdot\Omega/\text{K}^2$$</div>
  <p>Ez a <b>Wiedemann–Franz-törvény</b>, $L$ pedig az egyetemes <b>Lorenz-szám</b>. Kittel 5. táblázata szerint $0\,{}^\circ\text{C}$-on szinte minden fémre remekül teljesül: ezüst $2{,}31,$ arany $2{,}35,$ réz $2{,}23,$ ólom $2{,}47\times 10^{-8}\;\text{W}\cdot\Omega/\text{K}^2.$ (Közepes–alacsony hőmérsékleten $L$ lecsökken, mert a kis szögű fononszórás jobban fékezi a hőáramot, mint az elektromos áramot.)</p>
  <span class="folio">112</span>
</section>

<section class="pg chap" data-name="5-5 · Kidolgozott feladatok">
  <p class="kicker">5-5, kidolgozott feladatok</p>
  <h2>Hall-feszültség és hővezetés kiszámítása rézre</h2>
  <ol class="steps">
    <li><b>Egy $d=0{,}10\;\text{mm}$ vastag rézszalagon ($n=8{,}45\times 10^{28}\;\text{m}^{-3}$) $I=10\;\text{A}$ áram folyik $B=1{,}0\;\text{T}$ merőleges mágneses térben. Mekkora $R_H$ és a szalag két széle között mérhető $V_H$ Hall-feszültség?</b>
      <br><i>1. lépés (Hall-együttható):</i> $R_H=-\frac{1}{ne}=-\frac{1}{8{,}45\times 10^{28}\cdot 1{,}602\times 10^{-19}}$ $\approx -7{,}39\times 10^{-11}\;\text{m}^3/\text{C}.$
      <br><i>2. lépés (Hall-feszültség):</i> $V_H=\frac{|R_H| I B}{d}=\frac{7{,}39\times 10^{-11}\cdot 10\cdot 1{,}0}{1{,}0\times 10^{-4}}$ $\approx 7{,}39\;\mu\text{V}.$
      <br><i>Megjegyzés:</i> a fémek hatalmas $n$ sűrűsége miatt a Hall-feszültség alig néhány mikrovolt, ezért készítik a kereskedelmi Hall-szenzorokat nem rézből, hanem milliószor kisebb $n$-ű félvezetőkből (7. fejezet).</li>
    <li><b>Számold ki a réz $300\;\text{K}$-es elektronos hővezetési tényezőjét a Wiedemann–Franz-törvényből ($\rho=1{,}70\times 10^{-8}\;\Omega\cdot\text{m}$), és vesd össze a $400\;\text{W/(m}\cdot\text{K)}$ mért értékkel.</b>
      <br><i>1. lépés (vezetőképesség):</i> $\sigma=1/\rho=5{,}88\times 10^7\;\text{S/m}.$
      <br><i>2. lépés (hővezetés):</i> $\kappa=L\sigma T=2{,}443\times 10^{-8}\cdot 5{,}88\times 10^7\cdot 300\approx 431\;\text{W/(m}\cdot\text{K)}.$
      <br><i>3. lépés (összehasonlítás):</i> $8\%$-on belül egyezik a mért $\sim 400\;\text{W/(m}\cdot\text{K)}$ értékkel (a réz $0\,{}^\circ\text{C}$-os mért Lorenz-száma $2{,}23\times 10^{-8}$). A fémek hővezetésének több mint $95\%$-át az elektronok adják, nem a fononok.</li>
  </ol>
  <span class="folio">113</span>
</section>

<section class="pg chap" data-name="5. fejezet · Együttes mélyítés">
  <p class="kicker">5. fejezet, elméleti összekapcsolás</p>
  <h2>Hol törik meg a szabad elektronmodell?</h2>
  <p class="dropcap">A szabad elektronok Fermi-gáza káprázatosan sokat megmagyarázott a fémekről. Ugyanilyen fontos azonban pontosan látni azt a három alapvető kérdést, amelyre <b>nem tud válaszolni</b>, mert pontosan ezek nyitják meg a 6. fejezetet:</p>
  <ol class="steps">
    <li><b>Miért léteznek szigetelők és félvezetők?</b> A szabad elektronmodellben minden atomnak vannak vegyértékelektronjai, tehát <i>minden</i> kristálynak fémnek kellene lennie. A gyémántban több elektron/$\text{cm}^3$ van, mint a nátriumban, mégis az egyik legjobb szigetelő, a nátrium pedig fém.</li>
    <li><b>Miért pozitív a Hall-együttható alumíniumban és berilliumban?</b> Egy szabad elektrongázban $R_H=-1/(ne)$ csakis negatív lehet. A pozitív $R_H$ azt jelzi, hogy bizonyos elektronok mintha pozitív töltéssel (<i>lyukként</i>) mozognának.</li>
    <li><b>Miért nem mindig $1$ a termikus effektív tömeg, és miért tér el $\sigma$ a kristályirányoktól?</b> A szabad Fermi-felület tökéletes gömb, a valódi fémeké viszont a Brillouin-zóna határaihoz közel eltorzul és feldarabolódik.</li>
  </ol>
  <p>Mindhárom rejtélynek <i>egyetlen</i> közös gyökere van: még nem kapcsoltuk be a kristályrács <b>periodikus potenciálját</b>. Amint a 6. fejezetben megengedjük az elektronhullámnak a Bragg-visszaverődést a Brillouin-zóna határán, megnyílnak a tiltott energiasávok.</p>
  <span class="folio">114</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Sodródási sebesség, Hall-szenzorok">
  <p class="kicker">tudományos kitérő, fémek a gyakorlatban</p>
  <h2>Csigalassú elektronok, villámgyors jel és Hall-szenzorok</h2>
  <p class="dropcap">Ha felkapcsolod a villanykapcsolót, a lámpa azonnal kigyullad, holott a 109. lapon láttuk, hogy a rézvezetékben $1\;\text{A/mm}^2$ áramsűrűségnél az elektronok $v_d$ sodródási sebessége mindössze $0{,}074\;\text{mm/s}$ (több mint három óra alatt tenne meg egyetlen métert).</p>
  <p><b>Hogyan lehetséges ez?</b> A vezeték színültig tele van elektronokkal, mint egy vízzel telt kerti tömlő. Amikor megnyitod a csapot, nem az első vízcsepp ér el a cső végére, hanem a nyomáshullám (az elektromos vezetékben az elektromágneses tér) terjed a fénysebesség jelentős hányadával, és egyszerre lök egyet minden elektronon a vezeték teljes hosszában.</p>
  <p class="subh">Hall-szenzorok és érintésmentes mérés</p>
  <p>A 111. lapon levezetett $V_H=I B/(ned)$ elven működik ma már szinte minden okostelefon elektronikus iránytűje, az elektromos autók árammérője és a kefe nélküli motorok fordulatszám-érzékelője. Félvezető lapkában (ahol $n$ a rézhez képest $10^6$-szor kisebb) már néhány millitesla mágneses tér is könnyen mérhető millivoltos Hall-feszültséget kelt.</p>
  <p class="subh">Miért rézből és alumíniumból készülnek a vezetékek?</p>
  <p>Az ezüst kicsivel jobban vezet, mint a réz, de túl drága. Az alumínium fajlagos ellenállása nagyobb, mint a rézé, sűrűsége viszont harmadakkora: egységnyi tömegre vetítve jobb vezető, ezért a nagyfeszültségű távvezetékek alumíniumból, az épületek és chipek vezetékei pedig rézből készülnek.</p>
  <span class="folio">115</span>
</section>

<section class="pg chap" data-name="5. fejezet · Összekötő feladat">
  <p class="kicker">5. fejezet, összekötő feladat</p>
  <h2>A nátriumfém négy szemmel</h2>
  <p class="dropcap">A nátrium ($\text{Na}$) a természet „tankönyvi” szabad elektrongáza: BCC kristály, elektronsűrűsége $n=2{,}65\times 10^{28}\;\text{m}^{-3},$ fajlagos ellenállása szobahőmérsékleten $\rho=4{,}77\times 10^{-8}\;\Omega\cdot\text{m}.$ Járjuk végig rajta az egész fejezet eszköztárát négy lépésben.</p>
  <ol class="steps">
    <li><b>Fermi-gömb és nyomás (103–104. lap).</b> $k_F=(3\pi^2 n)^{1/3}\approx 0{,}92\;\text{\AA}^{-1},$ innen $v_F=\hbar k_F/m\approx 1{,}07\times 10^6\;\text{m/s},$ $E_F\approx 3{,}24\;\text{eV},$ $T_F\approx 37\,600\;\text{K}.$ A kvantumos Fermi-nyomás $P=\frac{2}{5}n E_F\approx 5{,}5\;\text{GPa}$ (jól magyarázza, miért puhább a nátrium a réznél, ahol $P=38\;\text{GPa}$).</li>
    <li><b>Elektronfajhő (106. lap).</b> $\gamma=\frac{\pi^2 R}{2 T_F}\approx 1{,}09\;\text{mJ/(mol}\cdot\text{K}^2).$ Szobahőmérsékleten $C_{\text{el}}\approx 0{,}33\;\text{J/(mol}\cdot\text{K)}$ (még mindig csak alig több mint $1\%$-a a $3R$ rácsfajhőnek).</li>
    <li><b>Ütközési idő és szabad úthossz (109–110. lap).</b> $\tau=\frac{m}{n e^2\rho}\approx 2{,}81\times 10^{-14}\;\text{s},$ innen $\ell=v_F\tau\approx 30{,}0\;\text{nm}$ (több mint $70$ nátrium-rácsállandó $300\;\text{K}$-en).</li>
    <li><b>Hall-együttható és hővezetés (111–112. lap).</b> $R_H=-\frac{1}{ne}\approx -2{,}36\times 10^{-10}\;\text{m}^3/\text{C}$ ($1\%$-on belül egyezik a $4\;\text{K}$-es helikonhullámos méréssel). A Wiedemann–Franz-törvényből $\kappa=L T/\rho\approx 154\;\text{W/(m}\cdot\text{K)}.$</li>
  </ol>
  <span class="folio">116</span>
</section>

<section class="pg chap" data-name="5-5 · Függelék: a 3D Fermi-nyomás és kompresszibilitás">
  <p class="kicker">5. fejezet, ráadás levezetés</p>
  <h2>Hogyan adja a Fermi-gáz a fémek térfogati modulusát?</h2>
  <p class="dropcap">A 3. fejezetben megmértük a fémek $B$ térfogati rugalmassági modulusát (63. lap), most pedig láthatjuk, hogy a puszta Pauli-elv önmagában megadja a nagyságrendjét.</p>
  <ol class="steps">
    <li><b>1. lépés (energiatérfogat-függés):</b> a 105. lapon láttuk, hogy $T=0\;\text{K}$-en a $N$ szabad elektron teljes mozgási energiája $U_0=\frac{3}{5}N E_F.$ Mivel $E_F\propto n^{2/3}=(N/V)^{2/3},$ az energia térfogatfüggése $U_0=C_0\,V^{-2/3}.$</li>
    <li><b>2. lépés (Fermi-nyomás):</b> deriválva a térfogat szerint:
      <div class="formula">$$P=-\frac{\partial U_0}{\partial V}=\frac{2}{3}\frac{U_0}{V}=\frac{2}{5}n E_F$$</div></li>
    <li><b>3. lépés (térfogati modulus):</b> $B=-V\frac{\partial P}{\partial V}=V\frac{\partial^2 U_0}{\partial V^2}=\frac{5}{3}P=\frac{2}{3}n E_F.$</li>
  </ol>
  <p><b>Próbáljuk ki káliumra és nátriumra:</b> káliumnál $P=1{,}9\;\text{GPa}\implies B_{\text{Fermi}}=\frac{5}{3}\cdot 1{,}9\approx 3{,}2\;\text{GPa}$ (a mért $B\approx 3{,}7\;\text{GPa}$); nátriumnál $P=5{,}5\;\text{GPa}\implies B_{\text{Fermi}}\approx 9{,}2\;\text{GPa}$ (mért $B\approx 6{,}6\;\text{GPa}$). Egy fém rugalmas ellenállásának jelentős részét nem „rugócskák”, hanem a <i>Pauli-féle kizárási elv</i> adja.</p>
  <span class="folio">117</span>
</section>

<section class="pg chap" data-name="5. fejezet · Függelék: Sommerfeld-bővítés és kémiai potenciál">
  <p class="kicker">5. fejezet, matematikai mélyítés</p>
  <h2>Miért csökken $\mu(T)$ a hőmérséklettel 3D-ben?</h2>
  <p class="dropcap">A 101. lapon azt mondtuk, hogy $f(\mu)=\frac{1}{2}$ minden hőmérsékleten, és $\mu(0)=E_F.$ De vajon $T\gt 0$-nál $\mu(T)$ pontosan $E_F$-en marad, felfelé mozdul, vagy lefelé?</p>
  <ol class="steps">
    <li><b>1. lépés (részecskeszám-megmaradás):</b> a fémben lévő elektronok $N$ száma nem változik melegítéskor: $N=\int_0^\infty D(\varepsilon)f(\varepsilon,T)\,d\varepsilon=\int_0^{E_F} D(\varepsilon)\,d\varepsilon.$</li>
    <li><b>2. lépés (aszimmetria az állapotsűrűségben):</b> három dimenzióban $D(\varepsilon)\propto\sqrt{\varepsilon}$ <i>növekvő</i> függvény. Ha $\mu$ pontosan $E_F$-en maradna, akkor a $f(\varepsilon)$ szimmetrikus elkenődése (102. lap) miatt az $E_F$ feletti nagyobb $D(\varepsilon)$ sávba <i>több</i> elektron kerülne, mint amennyi az alatti kisebb $D(\varepsilon)$ sávból kiürülne, így megsérülne a részecskeszám-megmaradás.</li>
    <li><b>3. lépés (lefelé tolódó $\mu$):</b> ahhoz, hogy a két terület egyenlő maradjon, a $\mu(T)$ kémiai potenciálnak kismértékben <b>lefelé</b> kell csúsznia:
      <div class="formula">$$\mu(T)\approx E_F\left[1-\frac{\pi^2}{12}\left(\frac{T}{T_F}\right)^2\right]$$</div></li>
  </ol>
  <p>Ez a szép $T^2$-es eltolódás a 122. lap laborjában is látható, ha a $T/T_F$ csúszkát egészen $0{,}20$-ig felhúzod.</p>
  <span class="folio">118</span>
</section>

<section class="pg chap" data-name="5. fejezet · Összegzés">
  <p class="kicker">5. fejezet, összegzés</p>
  <h2>A szabad elektronok eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben megmutattuk, hogyan uralja a Pauli-kizárási elv a fémek minden termikus és elektromos tulajdonságát.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td><b>Fermi-hullámsz.</b></td><td>$k_F=(3\pi^2 n)^{1/3}$</td><td>$T=0$ gömb sugara</td></tr>
      <tr><td><b>Fermi-energia</b></td><td>$E_F=\frac{\hbar^2 k_F^2}{2m}$</td><td>$2\text{–}12\;\text{eV}$ ($T_F\sim 10^5\;\text{K}$)</td></tr>
      <tr><td><b>Állapotsűrűség</b></td><td>$\frac{3N}{2E_F}\sqrt{\varepsilon/E_F}$</td><td>3D-ben $\propto\sqrt{\varepsilon}$</td></tr>
      <tr><td><b>Fermi–Dirac</b></td><td>$(e^{(\varepsilon-\mu)/k_B T}+1)^{-1}$</td><td>csak $\pm k_B T$ aktív</td></tr>
      <tr><td><b>Elektronfajhő</b></td><td>$C_{\text{el}}=\frac{\pi^2}{2}Nk_B\frac{T}{T_F}$</td><td>$1\;\text{K}$-en dominál ($\gamma T$)</td></tr>
      <tr><td><b>Vezetés</b></td><td>$\sigma=\frac{ne^2\tau}{m},\;\ell=v_F\tau$</td><td>$\rho=\rho_L(T)+\rho_i$</td></tr>
      <tr><td><b>Hall &amp; W–F</b></td><td>$R_H=-\frac{1}{ne},\;\frac{\kappa}{\sigma T}=L$</td><td>$L=\frac{\pi^2}{3}(k_B/e)^2$</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> A szabad elektronmodell a fémeknél működik, de nem látja a szigetelőket, a félvezetőket és a pozitív Hall-jelet. A 6. fejezetben bekapcsoljuk a rács periodikus potenciálját, és megszületnek az <i>energiasávok</i>.</p>
  <span class="folio">119</span>
</section>

<section class="pg chap" data-name="5. fejezet · Feladatbank">
  <p class="kicker">5. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Fermi-hullámhossz káliumban.</b> Mutasd meg, hogy a Fermi-energiájú elektron de Broglie-hullámhossza $\lambda_F=\left(\frac{8\pi}{3n}\right)^{1/3},$ és számold ki káliumra ($n=1{,}40\times 10^{28}\;\text{m}^{-3}$).
      <br><i>Ellenőrzés:</i> $\lambda_F=2\pi/k_F$ $=(8\pi/(3n))^{1/3}\approx 8{,}43\;\text{\AA}.$</li>
    <li><b>Ezüst Hall-együtthatója.</b> Az ezüst elektronsűrűsége $n=5{,}85\times 10^{28}\;\text{m}^{-3}.$ Mekkora a szabad elektron $R_H$ együtthatója SI egységben?
      <br><i>Ellenőrzés:</i> $R_H=-1/(ne)$ $\approx -1{,}07\times 10^{-10}\;\text{m}^3/\text{C}.$</li>
    <li><b>Alumínium vs. kálium Fermi-nyomás.</b> Mivel $P\propto n^{5/3},$ hányszor nagyobb a $3$-vegyértékű alumínium ($n=18{,}06\times 10^{28}$) Fermi-nyomása a káliuménál ($1{,}40\times 10^{28}$)?
      <br><i>Ellenőrzés:</i> $(18{,}06/1{,}40)^{5/3}\approx 71$-szeres ($135\;\text{GPa}$ vs. $1{,}9\;\text{GPa}$).</li>
    <li><b>Sodródási sebesség nátriumban.</b> Mekkora $v_d$ nátriumban ($n=2{,}65\times 10^{28}\;\text{m}^{-3}$) $j=1{,}0\;\text{A/mm}^2=10^6\;\text{A/m}^2$ áramsűrűségnél?
      <br><i>Ellenőrzés:</i> $v_d=j/(ne)\approx 0{,}236\;\text{mm/s}.$</li>
    <li><b>2D állapotsűrűség (grafén / kvantumkút).</b> Mutasd meg, hogy egy $A$ területű 2D szabad elektrongázban $D_{\text{2D}}(\varepsilon)=\frac{m A}{\pi\hbar^2}$ <i>független az energiától</i>.
      <br><i>Ellenőrzés:</i> $N(k)=2\cdot\frac{\pi k^2}{(2\pi)^2/A}=\frac{A m}{\pi\hbar^2}\varepsilon$ $\implies \frac{dN}{d\varepsilon}=\text{állandó}.$</li>
  </ol>
  <span class="folio">120</span>
</section>

<section class="pg chap" data-name="Kísérlet · A Fermi-gömb és a Hall-effektus (útmutató)">
  <p class="kicker">5. fejezet, interaktív kísérlet</p>
  <h2>Melegítsd fel a Fermi-tengert, és kapcsold be a mágneses teret</h2>
  <p class="dropcap">A szemközti labor bal oldala a 3D betöltött $D(\varepsilon)\cdot f(\varepsilon)$ állapotsűrűséget mutatja: az arany terület a befagyott Fermi-tenger, a cián a kiürült helyek $E_F$ alatt, a vörös pedig az $E_F$ fölé gerjesztett elektronok.</p>
  <p>Jobbra felül a 2D Fermi-kör $\delta\mathbf k=-e\mathbf E\tau/\hbar$ eltolódása látszik, alul pedig a Hall-sáv, amelyben a befelé mutató $B$ mágneses tér eltéríti a sodródó elektronokat, és keresztirányú $+ / -$ feszültséget épít fel.</p>
  <ol class="steps">
    <li><b>A befagyott Fermi-tenger:</b> húzd a $T/T_F$ csúszkát $0{,}000$-ra (éles lépcső), majd lassan növeld $0{,}150$-ig. Nézd meg, hogy a valós $300\;\text{K}$ ($T/T_F\approx 0{,}004$ rézre) mennyire közel van a tökéletes $T=0$ lépcsőhöz: ezért apró a szobahőmérsékleti elektronfajhő.</li>
    <li><b>Fémek összehasonlítása:</b> válts sorban <i>Kálium</i>, <i>Nátrium</i>, <i>Réz</i> és <i>Alumínium</i> között. Figyeld meg, hogyan nő $E_F$ ($2{,}12\to 11{,}65\;\text{eV}$) és $v_F,$ miközben a Hall-feszültség $V_H\propto 1/n$ éppen csökken.</li>
    <li><b>Mágneses tér hatása:</b> állítsd a $B$ csúszkát $0{,}0\;\text{T}$-ról $5{,}0\;\text{T}$-ra, és figyeld meg az elektronpálya görbülését és a $V_H$ lineáris növekedését.</li>
  </ol>
  <span class="folio">121</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · A Fermi-gömb és a Hall-effektus">
  <div class="demo-head"><h3>Fermi-gömb és Hall-effektus</h3><span>Fermi–Dirac-él és Hall-sáv</span></div>
  <div class="demo" data-demo="kittel-e">
    <div class="dcv"><canvas aria-label="Balra 3D betöltött állapotsűrűség a Fermi-Dirac éllel, jobbra a Fermi-kör eltolódása és a Hall-sáv"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Fém kiválasztása">
        <button class="chip" type="button" data-fem="k">Kálium</button>
        <button class="chip" type="button" data-fem="na">Nátrium</button>
        <button class="chip on" type="button" data-fem="cu">Réz</button>
        <button class="chip" type="button" data-fem="al">Alumínium</button>
      </div>
      <div class="rowc"><label for="kt5-t">hőmérséklet T/T_F</label><input id="kt5-t" type="range" data-k="tt" min="0.000" max="0.200" step="0.005" value="0.050"><span class="val" data-v="tt">0,050</span></div>
      <div class="rowc"><label for="kt5-b">mágneses tér B</label><input id="kt5-b" type="range" data-k="bf" min="0.0" max="5.0" step="0.2" value="2.0"><span class="val" data-v="bf">2,0 T</span></div>
      <div class="readout"><span>E_F: <b data-ef>—</b></span><span>v_F: <b data-vf>—</b></span><span>C_el: <b data-cel>—</b></span><span>V_H: <b data-vh>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Balra arany a betöltött tenger, vörös/cián a ±k_B T aktív sáv; jobbra a Fermi-kör eltolódása és a Hall-sáv.</p>
  <span class="folio">122</span>
</section>
`,5);
}
