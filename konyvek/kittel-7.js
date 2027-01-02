'use strict';
/* VII. kötet (Kittel), 7. fejezet: Félvezető kristályok (147–170. lap) */
{
const {V,A,K,vonal,doboz}=ABRA;
const SZ='stroke-dasharray:4 3';
const colHex=c=>c===V?'#8c1d1d':c===A?'#856022':'#2a2218';
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Félvezető kristályok ábra">${doboz(8,w-16,4,h-8)}${body}</svg>`;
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

/* 148. lap: Direkt (GaAs) vs. indirekt (Si, Ge) tiltott sáv */
const dirIndirAbra=(()=>{
 function par(cx,y0,a,w){
  let d='';
  for(let i=-24;i<=24;i++){const dx=w*i/24;d+=(i===-24?'M':'L')+`${(cx+dx).toFixed(1)} ${(y0+a*dx*dx).toFixed(1)}`;}
  return d;
 }
 /* bal: direkt (k=0-nál mindkét szélsőérték) */
 const cx1=114;
 const b1=fc(26,16,'DIREKT SÁVRÉS (GaAs, InSb)')
  +vonal(`M40 116H190M${cx1} 26V120`,K,0.9,SZ)
  +`<path d="${par(cx1,58,-0.012,48)}" style="stroke:#8c1d1d;stroke-width:2.2;fill:none"/>`
  +`<path d="${par(cx1,92,0.010,50)}" style="stroke:#856022;stroke-width:2.2;fill:none"/>`
  +nyil(cx1,92,cx1,59,V,2.0)+fl(cx1+8,78,'foton (ℏω)')
  +ft(cx1,132,'Δk ≈ 0: hatékony fényemisszió','middle');
 /* jobb: indirekt (vezetési minimum eltolva k_0-ra) */
 const cx2=314,cx3=376;
 const b2=fc(252,16,'INDIREKT SÁVRÉS (Si, Ge)')
  +vonal(`M260 116H430M${cx2} 26V120`,K,0.9,SZ)
  +`<path d="${par(cx3,56,-0.013,44)}" style="stroke:#8c1d1d;stroke-width:2.2;fill:none"/>`
  +`<path d="${par(cx2,92,0.010,48)}" style="stroke:#856022;stroke-width:2.2;fill:none"/>`
  +nyil(cx2,92,cx2,62,V,1.8)+nyil(cx2,62,cx3,57,A,1.9)
  +fl(cx2-4,78,'ℏω','end')+fl((cx2+cx3)/2,48,'fonon (K)','middle')
  +ft(345,132,'fonon kell a k-megmaradáshoz','middle');
 return svg(468,142,b1+b2);
})();

/* 152. lap: Elektron és lyuk mozgása elektromos és mágneses térben */
const lyukAbra=(()=>{
 const cx1=114,cx2=346;
 /* bal: majdnem telt vegyértéksáv egyetlen üres hellyel (lyukkal) */
 let pts='';
 for(let i=-4;i<=4;i++){
  const x=cx1+i*18,y=54+0.008*(i*18)*(i*18);
  if(i===2){
   pts+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.8" style="fill:#f7efe0;stroke:#8c1d1d;stroke-width:2.0"/>`;
  }else{
   pts+=pont(x,y,3.5,A);
  }
 }
 const b1=fc(22,16,'LYUK A VEGYÉRTÉKSÁVBAN')
  +vonal(`M32 106H196M${cx1} 32V112`,K,0.9,SZ)
  +pts+fl(cx1+46,52,'lyuk (+e)')
  +ft(cx1,126,'k_h = −k_e,  m_h = −m_e > 0','middle');
 /* jobb: ciklotron-pályák B térben (ellentétes forgás!) */
 const b2=fc(252,16,'CIKLOTRON-PÁLYÁK (B ⊗)')
  +`<circle cx="${cx2-34}" cy="74" r="24" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.8"/>`
  +nyil(cx2-34,50,cx2-22,52,A,1.8)+ft(cx2-34,78,'e⁻','middle')
  +`<circle cx="${cx2+34}" cy="74" r="24" style="fill:rgba(140,29,29,.12);stroke:#8c1d1d;stroke-width:1.8"/>`
  +nyil(cx2+34,50,cx2+22,52,V,1.8)+ft(cx2+34,78,'h⁺','middle')
  +ft(cx2,126,'ω_c = e B / m* (közvetlen m* mérés)','middle');
 return svg(468,138,b1+b2);
})();

/* 155. lap: Sajátvezetésű félvezető D(E), f(E) és töltéshordozó-eloszlás */
const intrinsicAbra=(()=>{
 const x0=56,x1=210,yEc=46,yEv=98,yMu=72;
 const b1=fc(22,16,'SAJÁTVEZETÉSŰ SÁVDIAGRAM')
  +`<rect x="${x0}" y="26" width="${x1-x0}" height="${yEc-26}" style="fill:rgba(133,96,34,.16);stroke:#856022;stroke-width:1.2"/>`
  +`<rect x="${x0}" y="${yEv}" width="${x1-x0}" height="24" style="fill:rgba(140,29,29,.16);stroke:#8c1d1d;stroke-width:1.2"/>`
  +vonal(`M${x0} ${yMu}H${x1}`,V,1.3,SZ)
  +ft(x0-6,yEc+3,'E_c','end')+ft(x0-6,yMu+3,'μ','end')+ft(x0-6,yEv+3,'E_v','end')
  +pont(92,38,3.2,A)+pont(134,36,3.2,A)+pont(174,38,3.2,A)
  +`<circle cx="92" cy="108" r="3.4" style="fill:#f7efe0;stroke:#8c1d1d;stroke-width:1.6"/>`
  +`<circle cx="134" cy="110" r="3.4" style="fill:#f7efe0;stroke:#8c1d1d;stroke-width:1.6"/>`
  +`<circle cx="174" cy="108" r="3.4" style="fill:#f7efe0;stroke:#8c1d1d;stroke-width:1.6"/>`
  +ft(133,64,'E_g (n = p = n_i)','middle');
 /* jobb: f(E) Boltzmann-farok */
 const rx0=276,rx1=424;
 let pF='';
 for(let i=0;i<=60;i++){
  const y=28+92*i/60;
  const f=1/(Math.exp((yMu-y)/10)+1);
  pF+=(i?'L':'M')+`${(rx0+f*(rx1-rx0)).toFixed(1)} ${y.toFixed(1)}`;
 }
 const b2=fc(264,16,'FERMI–DIRAC FAROK f(ε)')
  +vonal(`M${rx0} 26V122M${rx0} ${yMu}H${rx1}`,K,0.9,SZ)
  +`<path d="${pF}" style="stroke:#8c1d1d;stroke-width:2.1;fill:none"/>`
  +ft(rx0,132,'0','middle')+ft(rx1,132,'1','middle')+fl(rx0+12,42,'e⁻ farok')+fl(rx0+12,114,'1 − f (lyuk)');
 return svg(468,140,b1+b2);
})();

/* 159. lap: Foszfor donor (5 vegyértékelektron) és Bór akceptor (3) a Si rácsban */
const adalekAbra=(()=>{
 /* bal: Si + P donor */
 const cx1=114,cy=72,d=34;
 const b1=fc(22,16,'DONOR (P, As: n-TÍPUS)')
  +vonal(`M${cx1-d} ${cy}H${cx1+d}M${cx1} ${cy-d}V${cy+d}`,K,1.4)
  +pont(cx1-d,cy,5,K)+pont(cx1+d,cy,5,K)+pont(cx1,cy-d,5,K)+pont(cx1,cy+d,5,K)
  +`<circle cx="${cx1}" cy="${cy}" r="10" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.6"/>`
  +fl(cx1,cy+4,'P⁺','middle')
  +`<circle cx="${cx1}" cy="${cy}" r="26" style="fill:none;stroke:#856022;stroke-width:1.2;stroke-dasharray:3 3"/>`
  +pont(cx1+19,cy-18,3.6,V)+fl(cx1+26,cy-20,'5. e⁻')
  +ft(cx1,126,'lazán kötött (E_d ≈ 45 meV)','middle');
 /* jobb: Si + B akceptor */
 const cx2=346;
 const b2=fc(254,16,'AKCEPTOR (B, Al: p-TÍPUS)')
  +vonal(`M${cx2-d} ${cy}H${cx2+d}M${cx2} ${cy-d}V${cy+d}`,K,1.4)
  +pont(cx2-d,cy,5,K)+pont(cx2+d,cy,5,K)+pont(cx2,cy-d,5,K)+pont(cx2,cy+d,5,K)
  +`<circle cx="${cx2}" cy="${cy}" r="10" style="fill:rgba(133,96,34,.22);stroke:#856022;stroke-width:1.6"/>`
  +fl(cx2,cy+4,'B⁻','middle')
  +`<circle cx="${cx2+18}" cy="${cy-18}" r="4.5" style="fill:#f7efe0;stroke:#8c1d1d;stroke-width:1.8"/>`
  +fl(cx2+26,cy-16,'lyuk')
  +ft(cx2,126,'elektront vesz fel (E_a ≈ 45 meV)','middle');
 return svg(468,136,b1+b2);
})();

/* 161. lap: Hőmérsékleti tartományok (kifagyás -> plató -> sajátvezetés) */
const platoAbra=(()=>{
 const x0=56,x1=426,y0=114,y1=28;
 /* x tengely: T (balról jobbra), y: log10 n */
 let p='';
 for(let i=0;i<=90;i++){
  const f=i/90;
  let y;
  if(f<0.22)y=0.10+0.48*Math.pow(f/0.22,0.55);
  else if(f<0.68)y=0.58+0.02*(f-0.22);
  else y=0.59+0.38*Math.pow((f-0.68)/0.32,1.5);
  p+=(i?'L':'M')+`${(x0+f*(x1-x0)).toFixed(1)} ${(y0-y*(y0-y1)).toFixed(1)}`;
 }
 const xA=x0+0.22*(x1-x0),xB=x0+0.68*(x1-x0);
 return svg(468,138,
  fc(22,16,'ADALÉKOLT FÉLVEZETŐ: log₁₀ n(T) HÁROM TARTOMÁNYA')
 +vonal(`M${x0} ${y0}H${x1}M${x0} ${y1}V${y0}`,K,1.1)
 +vonal(`M${xA.toFixed(1)} ${y1}V${y0}M${xB.toFixed(1)} ${y1}V${y0}`,A,1.1,SZ)
 +`<path d="${p}" style="stroke:#8c1d1d;stroke-width:2.4;fill:none"/>`
 +ft((x0+xA)/2,44,'kifagyás','middle')+ft((xA+xB)/2,44,'plató: n ≈ N_d','middle')+ft(xB+42,42,'sajátvezetés','middle')
 +ft((xA+xB)/2,57,'(üzemi tartomány, 300 K)','middle')
 +ft(x0-6,y0-0.58*(y0-y1)+3,'N_d','end')
 +ft(240,130,'hőmérséklet T →','middle'));
})();

/* 164. lap: p-n átmenet kiürített rétege és potenciálgátja */
const pnAbra=(()=>{
 const x0=44,x1=424,xm=234,w=46;
 return svg(468,134,
  fc(22,16,'p–n ÁTMENET: KIÜRÍTETT RÉTEG ÉS BEÉPÍTETT V₀ GÁT')
 +`<rect x="${x0}" y="38" width="${xm-x0}" height="52" style="fill:rgba(140,29,29,.10);stroke:#8c1d1d;stroke-width:1.4"/>`
 +`<rect x="${xm}" y="38" width="${x1-xm}" height="52" style="fill:rgba(133,96,34,.10);stroke:#856022;stroke-width:1.4"/>`
 +`<rect x="${xm-w}" y="38" width="${2*w}" height="52" style="fill:rgba(42,34,24,.10);stroke:#2a2218;stroke-width:1.2;stroke-dasharray:4 3"/>`
 +fl(116,68,'p-régió (lyukak)','middle')+fl(352,68,'n-régió (e⁻)','middle')
 +ft(xm-22,58,'−  −','middle')+ft(xm-22,76,'−  −','middle')
 +ft(xm+22,58,'+  +','middle')+ft(xm+22,76,'+  +','middle')
 +nyil(xm+26,104,xm-26,104,V,1.8)+fl(xm,118,'beépített E tér (V₀ ≈ 0,7 V Si-ben)','middle'));
})();

KV.lapok('kittel',String.raw`
<section class="pg chap" data-name="7. fejezet · Félvezető kristályok">
  <p class="kicker">7. fejezet, félvezetők</p>
  <h2>Mi teszi a szilíciumot a modern világ alapanyagává?</h2>
  <p class="dropcap">A 6. fejezetben láttuk, hogy egy telített vegyértéksáv felett nyíló tiltott sáv ($E_g$) választja el a vezetőket a szigetelőktől. A <b>félvezetők</b> nem egy teljesen új anyagfajta, hanem olyan szigetelők, amelyek tiltott sávja elég keskeny ($E_g\approx 0{,}2\text{–}3\;\text{eV}$) ahhoz, hogy szobahőmérsékleten vagy apró adalékolással tömegesen jussanak át elektronok a vezetési sávba.</p>
  <p><b>Két döntő különbség a fémekhez képest:</b></p>
  <ol class="steps">
    <li><b>Hőmérsékletfüggés:</b> a fémek ellenállása melegítésre <i>nő</i> (több fonon), a tiszta félvezetőké viszont exponenciálisan <i>csökken</i> (robbanásszerűen nő a töltéshordozók száma).</li>
    <li><b>Vezetőképesség hangolhatósága:</b> ha szilíciumba egymillió atomonként egyetlen foszfor- vagy bóratomot teszünk, a vezetőképessége akár <b>milliószorosára</b> ugrik, és szabadon választhatunk negatív ($n$-típus) vagy pozitív ($p$-típus) töltéshordozók között.</li>
  </ol>
  <p>Ez a pontosan szabályozható, kétféle előjelű vezetés tette lehetővé a diódát, a tranzisztort, a napelemet és a mikroprocesszort.</p>
  <span class="folio">147</span>
</section>

<section class="pg chap" data-name="7-1 · Direkt és indirekt tiltott sáv">
  <p class="kicker">7-1, optikai elnyelés és emisszió</p>
  <h2>Direkt és indirekt sávrés: miért GaAs-ból készül a LED?</h2>
  <p class="dropcap">A tiltott sáv szélességét legpontosabban <i>optikai elnyeléssel</i> mérik: addig növelik a beeső fény $\hbar\omega$ fotonenergiáját, amíg a kristály hirtelen átlátszatlanná nem válik. De két alapvetően eltérő eset létezik attól függően, hogy a vezetési sáv alja és a vegyértéksáv teteje <i>ugyanazon</i> a $\mathbf k$ ponton ül-e:</p>
  <figure class="fig">${dirIndirAbra}<figcaption>Balra: direkt átmenetnél a foton egyedül átlöki az elektront. Jobbra: indirekt sávrésnél egy fononnak is segítenie kell a $\mathbf k$ eltolásában.</figcaption></figure>
  <ol class="steps">
    <li><b>Direkt sávrés ($\text{GaAs}, \text{InP}, \text{InSb}, \text{CdS}$):</b> mindkét sávszél $\mathbf k=\mathbf 0$-nál van. Mivel a látható/infravörös foton hullámszáma elhanyagolható a Brillouin-zónához képest ($k_{\text{fot}}\ll\pi/a$), a foton egyetlen lépésben, merőlegesen felugrik: $\hbar\omega=E_g.$ Fordítva is villámgyors: elektron és lyuk egyesülésekor hatékonyan <b>fényt bocsát ki</b> (LED, lézerdióda).</li>
    <li><b>Indirekt sávrés ($\text{Si}, \text{Ge}$, gyémánt):</b> a vegyértéksáv teteje $\mathbf k=\mathbf 0$-nál, a vezetési sáv alja viszont a zóna belsejében vagy szélén ül. Egy foton önmagában nem tudja megváltoztatni $\mathbf k$-t: egy $\mathbf K$ hullámvektorú <b>fonon</b> egyidejű keltése vagy elnyelése kell ($\hbar\omega=E_g\pm\hbar\Omega$). Ez sokkal ritkább, ezért a szilíciumból nem lehet hatékony lézert készíteni.</li>
  </ol>
  <span class="folio">148</span>
</section>

<section class="pg chap" data-name="7-1 · Félvezetők tiltott sávjai (Kittel 1. táblázat)">
  <p class="kicker">7-1, kísérleti adatok</p>
  <h2>A legfontosabb félvezetők tiltott sávjai</h2>
  <p class="dropcap">Kittel 8. fejezetének 1. táblázatából összegyűjtöttük a legfontosabb kristályok sávrését $0\;\text{K}$-en és $300\;\text{K}$-en:</p>
  <table class="mtab">
    <thead><tr><th>Kristály</th><th>Típus</th><th>$E_g$ ($0\;\text{K}$, eV)</th><th>$E_g$ ($300\;\text{K}$, eV)</th></tr></thead>
    <tbody>
      <tr><td><b>Gyémánt (C)</b></td><td>indirekt</td><td>$5{,}4$</td><td>$5{,}5$</td></tr>
      <tr><td><b>CdS</b></td><td>direkt</td><td>$2{,}58$</td><td>$2{,}42$</td></tr>
      <tr><td><b>GaAs</b></td><td>direkt</td><td>$1{,}52$</td><td>$1{,}43$</td></tr>
      <tr><td><b>InP</b></td><td>direkt</td><td>$1{,}42$</td><td>$1{,}27$</td></tr>
      <tr><td><b>Szilícium (Si)</b></td><td>indirekt</td><td>$1{,}17$</td><td>$1{,}11$</td></tr>
      <tr><td><b>Germánium (Ge)</b></td><td>indirekt</td><td>$0{,}744$</td><td>$0{,}66$</td></tr>
      <tr><td><b>InSb</b></td><td>direkt</td><td>$0{,}23$</td><td>$0{,}17$</td></tr>
    </tbody>
  </table>
  <p><b>Miért csökken $E_g$ melegítéskor?</b> Minden fenti kristályban a $300\;\text{K}$-es sávrés kisebb, mint a $0\;\text{K}$-es. Két ok együtt hat: a hőtágulás kissé megnöveli az atomtávolságot (gyengül a kötések átfedése), a rácsfononok pedig átlagosan összébb nyomják a sávszéleket.</p>
  <span class="folio">149</span>
</section>

<section class="pg chap" data-name="7-1 · Kidolgozott feladatok">
  <p class="kicker">7-1, kidolgozott feladatok</p>
  <h2>Optikai határok és effektív tömeg skálázása</h2>
  <ol class="steps">
    <li><b>Számold ki a $300\;\text{K}$-es optikai elnyelési határhullámhosszt ($\lambda=hc/E_g$) szilíciumra ($1{,}11\;\text{eV}$), germániumra ($0{,}66\;\text{eV}$), $\text{GaAs}$-ra ($1{,}43\;\text{eV}$) és $\text{CdS}$-re ($2{,}42\;\text{eV}$). Melyik látszik sárgás–narancs színűnek?</b>
      <br><i>1. lépés (képlet):</i> $hc\approx 1240\;\text{eV}\cdot\text{nm}.$
      <br><i>2. lépés (értékek):</i> $\text{Si}: 1240/1{,}11\approx 1117\;\text{nm}$ (közeli IR), $\text{Ge}: 1879\;\text{nm}$ (IR), $\text{GaAs}: 867\;\text{nm}$ (közeli IR), $\text{CdS}: 1240/2{,}42\approx 512\;\text{nm}$ (zöld határ).
      <br><i>3. lépés (szín):</i> a $\text{CdS}$ elnyeli a kék és ibolya fényt ($\lambda\lt 512\;\text{nm}$), de átereszti a sárgát és vöröset: ezért jellegzetes élénksárga kristály.</li>
    <li><b>A 6. fejezetben láttuk, hogy keskeny résnél $m^*\propto E_g.$ Ellenőrizd ezt Kittel 2. táblázatán $\text{InSb}$ ($E_g=0{,}23\;\text{eV},$ $m_e=0{,}015\,m$) és $\text{GaAs}$ ($E_g=1{,}52\;\text{eV},$ $m_e=0{,}066\,m$) elektronjaira.</b>
      <br><i>Megoldás:</i> $\text{InSb}$-re $\frac{m_e/m}{E_g}=\frac{0{,}015}{0{,}23}\approx 0{,}065\;\text{eV}^{-1};$ $\text{GaAs}$-ra $\frac{0{,}066}{1{,}52}\approx 0{,}043\;\text{eV}^{-1}.$ A keskenyebb rés valóban drámaian kisebb effektív tömeget és ezért hatalmas mozgékonyságot ad.</li>
  </ol>
  <span class="folio">150</span>
</section>

<section class="pg chap" data-name="7-2 · Mozgásegyenletek és az effektív tömeg">
  <p class="kicker">7-2, dinamika a sávban</p>
  <h2>Hogyan gyorsul egy elektron a kristályrácsban?</h2>
  <p class="dropcap">Hogyan mozog egy Bloch-elektron külső $\mathbf E$ és $\mathbf B$ térben? Egy szűk hullámcsomag csoportsebessége a sáv $\varepsilon(\mathbf k)$ görbéjének meredeksége:</p>
  <div class="formula">$$\mathbf v_g=\frac{1}{\hbar}\nabla_{\mathbf k}\varepsilon(\mathbf k)$$</div>
  <p>Ha $\mathbf F$ külső erő hat rá, a $dt$ idő alatt végzett munka $\delta\varepsilon=\mathbf F\cdot\mathbf v_g\,dt=\frac{1}{\hbar}\nabla_{\mathbf k}\varepsilon\cdot\hbar d\mathbf k,$ innen a <b>félklasszikus mozgásegyenlet</b>:</p>
  <div class="formula">$$\hbar\,\frac{d\mathbf k}{dt}=\mathbf F_{\text{külső}}=-e\left(\mathbf E+\mathbf v_g\times\mathbf B\right)$$</div>
  <p><b>Miért jelenik meg az effektív tömeg?</b> Számoljuk ki a $\frac{dv_g}{dt}$ gyorsulást 1D-ben a láncszabállyal:</p>
  <div class="formula">$$\frac{dv_g}{dt}=\frac{1}{\hbar}\frac{d^2\varepsilon}{dk^2}\frac{dk}{dt}=\left(\frac{1}{\hbar^2}\frac{d^2\varepsilon}{dk^2}\right)F \implies \frac{1}{m^*}=\frac{1}{\hbar^2}\frac{d^2\varepsilon}{dk^2}$$</div>
  <p>Az $m^*$ tehát egyáltalán nem az elektron „valódi tömegének megváltozása”, hanem rövidítés arra, hogyan adódik össze a külső erő és a <i>rács belső Bragg-ereje</i>. 3D anizotrop sávban ez egy $3\times 3$-as tenzor: $\left(\frac{1}{m^*}\right)_{ij}=\frac{1}{\hbar^2}\frac{\partial^2\varepsilon}{\partial k_i\partial k_j}.$</p>
  <span class="folio">151</span>
</section>

<section class="pg chap" data-name="7-2 · A lyuk fizikája és a ciklotron-rezonancia">
  <p class="kicker">7-2, lyukak és kísérleti mérés</p>
  <h2>A lyuk szabályai és a ciklotron-rezonancia</h2>
  <p class="dropcap">A vegyértéksáv tetején a görbület negatív ($m_e\lt 0$). Sokkal kényelmesebb egyetlen hiányzó elektront egy <b>pozitív töltésű lyukként</b> ($h^+$) kezelni, amelynek öt egzakt szabálya van:</p>
  <figure class="fig">${lyukAbra}<figcaption>Balra: a majdnem telt sávban egyetlen üres hely úgy mozog, mint egy $+e$ töltésű, $+|m_e|$ tömegű részecske. Jobbra: $B$ térben az elektron és a lyuk ellentétes irányba kering.</figcaption></figure>
  <ol class="steps">
    <li><b>Öt lyukszabály:</b> (1) hullámvektor $\mathbf k_h=-\mathbf k_e$ (mert a telt sáv össz-$\mathbf k$-ja nulla); (2) energia $\varepsilon_h(\mathbf k_h)=-\varepsilon_e(\mathbf k_e)$ (lefelé a sávban a lyuk energiája <i>nő</i>); (3) sebesség $\mathbf v_h=\mathbf v_e$; (4) effektív tömeg $m_h=-m_e\gt 0$; (5) töltés $+e$, mozgásegyenlete $\hbar\dot{\mathbf k}_h=+e(\mathbf E+\mathbf v_h\times\mathbf B).$</li>
    <li><b>Ciklotron-rezonancia (az $m^*$ közvetlen mérése):</b> egy $B$ mágneses térben a töltéshordozó körbe kering az $\omega_c=\frac{eB}{m^*}$ ciklotron-frekvenciával. Ha mikrohullámú mezőt sugárzunk a $4\;\text{K}$-es kristályra, éles elnyelési csúcs jelenik meg pontosan $\omega=\omega_c$-nél: ebből $m^*$ három-négy jegyre kiolvasható.</li>
    <li><b>Anizotrop ellipszoidok (Si, Ge):</b> a germánium vezetési sávja $4$ darab $\langle 111\rangle$ tengelyű ellipszoidból áll ($m_l=1{,}59\,m,$ $m_t=0{,}082\,m$). A $B$ tér $\theta$ szögét forgatva $\frac{1}{m_c^2}=\frac{\cos^2\theta}{m_t^2}+\frac{\sin^2\theta}{m_t m_l}$ szerint változik a rezonancia: így térképezték fel a sávok 3D alakját.</li>
  </ol>
  <span class="folio">152</span>
</section>

<section class="pg chap" data-name="7-2 · Kidolgozott feladatok">
  <p class="kicker">7-2, kidolgozott feladatok</p>
  <h2>Ciklotron-frekvenciák GaAs-ban és germániumban</h2>
  <ol class="steps">
    <li><b>A $\text{GaAs}$ vezetési elektronjának effektív tömege $m^*=0{,}066\,m$ (Kittel 2. táblázat). Mekkora $f_c=\frac{eB}{2\pi m^*}$ mikrohullámú frekvencián lép fel ciklotron-rezonancia $B=0{,}20\;\text{T}$ mágneses térben?</b>
      <br><i>1. lépés (szabad elektron $1\;\text{T}$-ban):</i> $f_0=\frac{e\cdot 1\;\text{T}}{2\pi m_e}=\frac{1{,}602\times 10^{-19}}{2\pi\cdot 9{,}109\times 10^{-31}}$ $\approx 27{,}99\;\text{GHz/T}.$
      <br><i>2. lépés (GaAs):</i> $f_c=27{,}99\cdot\frac{0{,}20}{0{,}066}\approx 84{,}8\;\text{GHz}$ (milliméteres hullámsáv). Mivel $m^*$ nagyon kicsi, már szerény mágneses térben is magas a rezonanciafrekvencia.</li>
    <li><b>A germánium egyik $\langle 111\rangle$ völgyének hosszanti tömege $m_l=1{,}59\,m,$ keresztirányú tömege $m_t=0{,}082\,m.$ Mekkora a mért $m_c$ ciklotron-tömeg, ha a $B$ tér párhuzamos a tengellyel ($\theta=0^\circ$), illetve ha merőleges rá ($\theta=90^\circ$)?</b>
      <br><i>1. lépés ($\theta=0^\circ$):</i> $\frac{1}{m_c^2}=\frac{1}{m_t^2}\implies m_c=m_t=0{,}082\,m$ (az elektron a szűk keresztmetszetben kering).
      <br><i>2. lépés ($\theta=90^\circ$):</i> $\frac{1}{m_c^2}=\frac{1}{m_t m_l}\implies m_c=\sqrt{m_t m_l}=\sqrt{0{,}082\cdot 1{,}59}\,m\approx 0{,}361\,m$ (több mint négyszer nehezebbnek látszik).</li>
  </ol>
  <span class="folio">153</span>
</section>

<section class="pg chap" data-name="7-3 · Sajátvezetés és tömeghatás-törvény">
  <p class="kicker">7-3, tiszta félvezető statisztikája</p>
  <h2>Elektron- és lyukkoncentráció: a tömeghatás-törvény</h2>
  <p class="dropcap">Hány vezetési elektron ($n$) és lyuk ($p$) van egy tiszta (sajátvezetésű) félvezetőben $T$ hőmérsékleten? Ha a $\mu$ Fermi-szint több $k_B T$-vel a vezetési sáv $E_c$ alja alatt és a vegyértéksáv $E_v$ teteje felett ül (nem elfajult félvezető), a Fermi–Dirac-eloszlás egyszerű Boltzmann-farokká válik:</p>
  <figure class="fig">${intrinsicAbra}<figcaption>Mivel $E_c-\mu\gg k_B T,$ a vezetési sáv alján $f(\varepsilon)\approx e^{-(\varepsilon-\mu)/k_B T},$ a vegyértéksáv tetején pedig $1-f(\varepsilon)\approx e^{-(\mu-\varepsilon)/k_B T}.$</figcaption></figure>
  <p><b>Pontos integrálás 3D állapotsűrűséggel:</b> beírva $D_e(\varepsilon)=\frac{1}{2\pi^2}\left(\frac{2m_e}{\hbar^2}\right)^{3/2}(\varepsilon-E_c)^{1/2}$-t az $n=\int_{E_c}^\infty D_e(\varepsilon)f(\varepsilon)\,d\varepsilon$ integrálba (felhasználva, hogy $\int_0^\infty u^{1/2}e^{-u}du=\frac{\sqrt\pi}{2}$):</p>
  <div class="formula">$$n=N_c\,e^{-(E_c-\mu)/(k_B T)},\qquad p=N_v\,e^{-(\mu-E_v)/(k_B T)}$$</div>
  <p>ahol $N_c=2\left(\frac{m_e k_B T}{2\pi\hbar^2}\right)^{3/2}$ és $N_v=2\left(\frac{m_h k_B T}{2\pi\hbar^2}\right)^{3/2}$ az effektív állapotsűrűség ($m^*=m, 300\;\text{K}$ esetén $2{,}51\times 10^{19}\;\text{cm}^{-3}$). Most szorozzuk össze $n$-et és $p$-t: <b>a $\mu$ kémiai potenciál pontosan kiesik</b>:</p>
  <div class="formula">$$n\cdot p=n_i^2=N_c N_v\,e^{-E_g/(k_B T)}$$</div>
  <p>Ez a félvezetőfizika alapköve, a <b>tömeghatás-törvény</b>: <i>adalékolt</i> kristályban is szigorúan igaz marad, amíg nem elfajult a félvezető.</p>
  <span class="folio">154</span>
</section>

<section class="pg chap" data-name="7-3 · Sajátvezetésű Fermi-szint és mozgékonyság">
  <p class="kicker">7-3, vezetés kétféle hordozóval</p>
  <h2>Hol áll $\mu$, és mit mér a mozgékonyság?</h2>
  <p class="dropcap">Tiszta félvezetőben minden gerjesztett elektron pontosan egy lyukat hagy maga után, tehát $n=p=n_i.$ A 154. lap két egyenletét egyenlővé téve és logaritmust véve megkapjuk a sajátvezetésű Fermi-szint pontos helyét:</p>
  <div class="formula">$$\mu_i=\frac{E_c+E_v}{2}+\frac{3}{4}\,k_B T\ln\left(\frac{m_h}{m_e}\right)$$</div>
  <p>Abszolút nulla fokon $\mu_i$ pontosan a tiltott sáv közepén ül; szobahőmérsékleten kissé eltolódik a kisebb effektív tömegű sáv felé (de csak néhány századvoltnyit).</p>
  <p><b>Mozgékonyság ($\mu_e, \mu_h$) és vezetőképesség:</b> mivel az elektronok és a lyukak ellentétes irányba sodródnak, az áramaik <i>összeadódnak</i>. A $\mu_e=\frac{e\tau_e}{m_e}$ és $\mu_h=\frac{e\tau_h}{m_h}$ mozgékonyságokkal ($\mathbf v_d=\pm\mu\mathbf E$):</p>
  <div class="formula">$$\sigma=e\left(n\mu_e+p\mu_h\right)$$</div>
  <table class="mtab">
    <thead><tr><th>Kristály ($300\;\text{K}$)</th><th>$\mu_e$ ($\text{cm}^2/\text{V}\cdot\text{s}$)</th><th>$\mu_h$ ($\text{cm}^2/\text{V}\cdot\text{s}$)</th><th>$E_g$ (eV)</th></tr></thead>
    <tbody>
      <tr><td><b>Szilícium (Si)</b></td><td>$1350$</td><td>$480$</td><td>$1{,}11$</td></tr>
      <tr><td><b>Germánium (Ge)</b></td><td>$3600$</td><td>$1800$</td><td>$0{,}66$</td></tr>
      <tr><td><b>GaAs</b></td><td>$8000$</td><td>$300$</td><td>$1{,}43$</td></tr>
      <tr><td><b>InAs</b></td><td>$30\,000$</td><td>$450$</td><td>$0{,}36$</td></tr>
    </tbody>
  </table>
  <p>Figyeld meg Kittel 3. táblázatán: a kis effektív tömegű $\text{GaAs}$ elektronmozgékonysága hatszorosa a szilíciuménak (ezért készülnek belőle a leggyorsabb mikrohullámú erősítők).</p>
  <span class="folio">155</span>
</section>

<section class="pg chap" data-name="7-3 · Kidolgozott feladatok">
  <p class="kicker">7-3, kidolgozott feladatok</p>
  <h2>Szilícium vs. germánium sajátvezetése</h2>
  <ol class="steps">
    <li><b>Számold ki a tiszta szilícium ($E_g=1{,}11\;\text{eV},$ $N_c=2{,}82\times 10^{19},$ $N_v=1{,}05\times 10^{19}\;\text{cm}^{-3}$) $n_i$ koncentrációját $300\;\text{K}$-en és $400\;\text{K}$-en, majd hasonlítsd össze a germániummal ($E_g=0{,}66\;\text{eV},$ $N_c=1{,}05\times 10^{19},$ $N_v=5{,}65\times 10^{18}\;\text{cm}^{-3}$).</b>
      <br><i>1. lépés (Si, $300\;\text{K}$):</i> $k_B T=0{,}02585\;\text{eV},$ így $\frac{E_g}{2k_B T}=\frac{1{,}11}{0{,}0517}=21{,}47.$ Innen $e^{-21{,}47}\approx 4{,}74\times 10^{-10},$ és $n_i=\sqrt{2{,}82\cdot 1{,}05}\times 10^{19}\cdot 4{,}74\times 10^{-10}$ $\approx 8{,}2\times 10^9\;\text{cm}^{-3}$ (mindössze egyetlen szabad elektron jut $6\times 10^{12}$ szilíciumatomra).
      <br><i>2. lépés (Si, $400\;\text{K}$):</i> $k_B T=0{,}03447\;\text{eV},$ a $T^{3/2}$ szorzó $(400/300)^{3/2}=1{,}54,$ az exponenciális pedig $e^{-16{,}10}\approx 1{,}02\times 10^{-7}.$ Így $n_i(400\;\text{K})\approx 2{,}7\times 10^{12}\;\text{cm}^{-3}$: mindössze $100\;\text{K}$ melegítés több mint <b>háromszázszorosára</b> növelte $n_i$-t.
      <br><i>3. lépés (Ge, $300\;\text{K}$):</i> $\frac{E_g}{2k_B T}=12{,}77\implies n_i\approx 2{,}2\times 10^{13}\;\text{cm}^{-3}$ (kétezer-hétszázszorosa a szilíciuménak: ezért melegednek el sokkal hamarabb a germánium-tranzisztorok).</li>
    <li><b>Mekkora a tiszta germánium vezetőképessége és fajlagos ellenállása $300\;\text{K}$-en?</b>
      <br><i>Megoldás:</i> $\sigma_i=e n_i(\mu_e+\mu_h)=1{,}602\times 10^{-19}\cdot 2{,}20\times 10^{13}\cdot(3600+1800)\approx 0{,}019\;\text{S/cm},$ azaz $\rho_i\approx 52{,}5\;\Omega\cdot\text{cm}$ (a tiszta Si $\sim 4\times 10^5\;\Omega\cdot\text{cm}$ értékével szemben).</li>
  </ol>
  <span class="folio">156</span>
</section>

<section class="pg chap" data-name="7-4 · Adalékolás: donorok és akceptorok">
  <p class="kicker">7-4, szennyezéses vezetés</p>
  <h2>Donorok és akceptorok: a hidrogénatom a kristályban</h2>
  <p class="dropcap">A tiszta szilícium alig vezet ($n_i\sim 10^{10}\;\text{cm}^{-3}$). Helyettesítsünk most egymillió Si-atomból egyetlen egyet egy ötvegyértékű <b>foszfor- ($\text{P}$) vagy arzén- ($\text{As}$)</b> atommal (donor), vagy egy háromvegyértékű <b>bór- ($\text{B}$)</b> atommal (akceptor):</p>
  <figure class="fig">${adalekAbra}<figcaption>Balra: a foszfor 5. elektronja nem kell a 4 kovalens kötéshez, lazán kering a $\text{P}^+$ ion körül. Jobbra: a bór 3 elektronjához hiányzik egy kötőelektron (lyuk).</figcaption></figure>
  <p><b>A kristálybeli hidrogénatom-modell:</b> a foszfor 5. elektronját a $+e$ töltésű $\text{P}^+$ törzs vonzza, de két tényező gyökeresen átalakítja a Bohr-atomot: (1) a szilícium dielektromos állandója $\varepsilon_r=11{,}7$ (Kittel 4. táblázat) leárnyékolja a Coulomb-vonzást; (2) az elektron $m^*\approx 0{,}20\,m$ effektív tömeggel mozog. A szabad hidrogén $13{,}6\;\text{eV}$-os kötési energiája és $a_0=0{,}529\;\text{\AA}$ Bohr-sugara így átalakul:</p>
  <div class="formula">$$E_d=\frac{m^*}{m\,\varepsilon_r^2}\cdot 13{,}6\;\text{eV},\qquad a_B^*=\frac{\varepsilon_r m}{m^*}\,a_0$$</div>
  <p>Szilíciumban $E_d\sim 20\text{–}45\;\text{meV}$ (mért értékek Kittel 5–6. táblázatából: $\text{P}: 45,$ $\text{As}: 49,$ $\text{Sb}: 39,$ $\text{B}: 45\;\text{meV}$), $a_B^*\approx 31\;\text{\AA}$ (több száz szilíciumatomot átölel a pálya). Germániumban ($\varepsilon_r=15{,}8$) $E_d\approx 10\text{–}13\;\text{meV}$ és $a_B^*\approx 80\;\text{\AA}.$</p>
  <span class="folio">157</span>
</section>

<section class="pg chap" data-name="7-4 · A három hőmérsékleti tartomány">
  <p class="kicker">7-4, kifagyás, plató, sajátvezetés</p>
  <h2>Hogyan viselkedik az adalékolt félvezető $0\;\text{K}$-től $800\;\text{K}$-ig?</h2>
  <p class="dropcap">Mivel a donorok $E_d\approx 45\;\text{meV}$ ionizációs energiája alig nagyobb a szobahőmérsékleti $k_B T\approx 26\;\text{meV}$-nél, $300\;\text{K}$-en szinte minden donor leadja az elektronját a vezetési sávba. Ha végigkövetjük $n(T)$-t a hőmérséklet függvényében, három éles tartományt látunk:</p>
  <figure class="fig">${platoAbra}<figcaption>Az elektronikus alkatrészek a középső plató-tartományban működnek, ahol $n\approx N_d$ állandó és független a hőmérséklettől.</figcaption></figure>
  <ol class="steps">
    <li><b>Kifagyási tartomány ($T\lt 100\;\text{K}$):</b> $k_B T\ll E_d,$ az elektronok visszafagynak a donoratomokra, $n\propto e^{-E_d/(2k_B T)}.$ A Fermi-szint $\mu$ a vezetési sáv és a donor szint közé mászik fel.</li>
    <li><b>Kimerülési (plató) tartomány ($150\text{–}500\;\text{K}$ Si-ben):</b> minden donor ionizált, de a sajátvezetés még elhanyagolható ($n_i\ll N_d$). Így <b>$n\approx N_d$</b> állandó, a tömeghatás-törvény miatt pedig a kisebbségi lyukak száma elenyésző: $p=n_i^2/N_d.$</li>
    <li><b>Sajátvezetési tartomány ($T\gt 550\;\text{K}$):</b> $n_i(T)$ túlnövi $N_d$-t, az elektronok és lyukak tömegesen szakadnak fel a vegyértéksávból, az adalékolás elveszti hatását, és a chip működésképtelenné válik.</li>
  </ol>
  <span class="folio">158</span>
</section>

<section class="pg chap" data-name="7-4 · Kidolgozott feladatok">
  <p class="kicker">7-4, kidolgozott feladatok</p>
  <h2>Hidrogén-modell és donorok átfedése</h2>
  <ol class="steps">
    <li><b>Ellenőrizd a hidrogén-modell $E_d$ és $a_B^*$ becslését szilíciumra ($\varepsilon_r=11{,}7,$ $m^*\approx 0{,}20\,m$) és germániumra ($\varepsilon_r=15{,}8,$ $m^*\approx 0{,}10\,m$).</b>
      <br><i>1. lépés (Si):</i> $E_d=\frac{0{,}20}{11{,}7^2}\cdot 13{,}61\;\text{eV}=\frac{0{,}20}{136{,}9}\cdot 13{,}61\approx 19{,}9\;\text{meV}$ (a mért $39\text{–}49\;\text{meV}$ kicsit nagyobb, mert a donor magjához közel gyengül az árnyékolás). Sugár: $a_B^*=\frac{11{,}7}{0{,}20}\cdot 0{,}529\approx 31{,}0\;\text{\AA}.$
      <br><i>2. lépés (Ge):</i> $E_d=\frac{0{,}10}{15{,}8^2}\cdot 13{,}61\approx 5{,}45\;\text{meV}$ (mért: $9{,}6\text{–}12{,}7\;\text{meV}$), sugár $a_B^*=\frac{15{,}8}{0{,}10}\cdot 0{,}529\approx 83{,}6\;\text{\AA}$ (több ezer Ge-atomot fog át).</li>
    <li><b>Milyen nagy $N_d$ donorkoncentrációnál érnek össze a szomszédos donorok $a_B^*\approx 31\;\text{\AA}$ sugarú pályái szilíciumban (fémesedés / Mott-átmenet)?</b>
      <br><i>Megoldás:</i> a pályák akkor fednek át erősen, amikor a donorok átlagos távolsága $d\approx 2a_B^*\approx 6{,}2\;\text{nm}.$ Ekkor $N_d\sim 1/d^3\approx 4\times 10^{18}\;\text{cm}^{-3}$ (már $10^4$ Si-atomonként egyetlen donor elég, hogy a félvezető <i>fémmé</i> alakuljon át).</li>
  </ol>
  <span class="folio">159</span>
</section>

<section class="pg chap" data-name="7-5 · Termoelektromosság, félfémek, szuperrácsok">
  <p class="kicker">7-5, további jelenségek</p>
  <h2>Termoelektromos hatás, félfémek és kvantumkutak</h2>
  <p class="dropcap">A félvezetők különleges sávszerkezete három fontos fizikai és technológiai alkalmazáshoz vezet:</p>
  <ol class="steps">
    <li><b>Óriási termoelektromos (Seebeck–Peltier) hatás:</b> ha egy félvezető egyik végét melegítjük, a meleg oldalról a hideg felé diffundáló elektronok minden részecskénként $(E_c-\mu)$ energiát visznek magukkal. A kialakuló termofeszültség együtthatója $Q\approx -\frac{E_c-\mu}{eT}$ ($n$-típusban negatív, $p$-típusban pozitív). Mivel $E_c-\mu\gg k_B T,$ $Q$ akár <b>százszor nagyobb</b>, mint a fémekben: ezért félvezetőkből (pl. $\text{Bi}_2\text{Te}_3$) készülnek a Peltier-hűtők és űrszondák termoelektromos generátorai (93. lap).</li>
    <li><b>Félfémek ($\text{Bi}, \text{Sb}, \text{As}$):</b> itt a vegyértéksáv teteje és a vezetési sáv alja egy egészen picit átfed (pár tíz meV-vel). Így $0\;\text{K}$-en is van néhány $10^{17}\text{–}10^{19}\;\text{cm}^{-3}$ elektron és lyuk (századrésze a fémekének), ami hatalmas Hall-együtthatót okoz (Kittel 6. fejezet, 4. táblázat: bizmut).</li>
    <li><b>Szuperrácsok és kvantumkutak:</b> ha atomi pontossággal váltogatva növesztünk vékony $\text{GaAs}$ ($E_g=1{,}43\;\text{eV}$) és $\text{Al}_x\text{Ga}_{1-x}\text{As}$ ($E_g\approx 2{,}0\;\text{eV}$) rétegeket, mesterséges 1D potenciálkutakat (<i>kvantumkutakat</i>) és mesterséges Kronig–Penney-szuperrácsot hozunk létre. Ezzel a mérnök tetszés szerint megtervezheti a lézer hullámhosszát.</li>
  </ol>
  <span class="folio">160</span>
</section>

<section class="pg chap" data-name="7. fejezet · Együttes mélyítés: a p–n átmenet">
  <p class="kicker">7. fejezet, elméleti összekapcsolás</p>
  <h2>A $p\text{–}n$ átmenet: hogyan lesz a két félvezetőből dióda?</h2>
  <p class="dropcap">Most jön a csúcspont: illesszünk össze egyetlen egykristályban egy bórral adalékolt $p$-régiót és egy foszforral adalékolt $n$-régiót.</p>
  <figure class="fig">${pnAbra}<figcaption>Az átmenetnél az elektronok és lyukak átdiffundálnak és rekombinálódnak, maguk mögött hagyva a helyhez kötött $+$/$-$ ionok kiürített rétegét.</figcaption></figure>
  <ol class="steps">
    <li><b>Egyensúly és beépített gát ($V_0$):</b> termikus egyensúlyban a $\mu$ Fermi-szintnek a teljes kristályban <i>vízszintesnek</i> kell lennie. Mivel az $n$-oldalon $\mu$ közel van $E_c$-hez, a $p$-oldalon pedig $E_v$-hez, a sávok a határon elhajlanak, és kialakul a beépített potenciálgát:
      <div class="formula">$$e V_0=k_B T\ln\left(\frac{N_d N_a}{n_i^2}\right)$$</div>
      Szilíciumban ($N_d=N_a=10^{16}\;\text{cm}^{-3},$ $300\;\text{K}$) ez pontosan $V_0\approx 0{,}72\;\text{V}$: innen származik a szilíciumdióda híres $0{,}7\;\text{V}$-os nyitófeszültsége.</li>
    <li><b>Egyenirányítás:</b> nyitóirányú feszültséggel ($p$ pozitív) csökkentjük a gátat ($V_0-V$), az áram exponenciálisan megindul ($I=I_0(e^{eV/k_B T}-1)$). Záróirányban megemeljük a gátat, és az áram elzáródik.</li>
  </ol>
  <span class="folio">161</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · 9N szilícium, napelem, MOSFET">
  <p class="kicker">tudományos kitérő, mikroelektronika</p>
  <h2>A 9N tisztaság, a napelem és a MOSFET</h2>
  <p class="dropcap">A 158. lapon láttuk, hogy már $10^{16}\;\text{cm}^{-3}$ adalék (5 millió Si-atomonként 1 foszforatom) teljesen meghatározza a szilícium vezetőképességét. Ahhoz, hogy ez kontrollálható legyen, a kiindulási szilícium egykristálynak <b>99,9999999% (9N)</b> tisztaságúnak kell lennie: egymilliárd szilíciumatomra legfeljebb egyetlen idegen atom juthat. Ezt a <i>Czochralski-féle</i> és <i>zónás olvasztásos</i> kristálynövesztéssel érik el.</p>
  <p class="subh">Napelem és LED: ugyanaz a $p\text{–}n$ átmenet két irányban</p>
  <p>A <b>napelem</b> egy hatalmas felületű $p\text{–}n$ átmenet: a beérkező napfoton ($E_{\text{fot}}\ge 1{,}11\;\text{eV}$) elektron–lyuk párt kelt, a beépített $E$ tér pedig azonnal szétválasztja őket (az elektront az $n$-oldalra, a lyukat a $p$-oldalra söpri), így feszültség és áram születik. A <b>LED</b> pontosan ennek a fordítottja: nyitóirányú árammal belökjük az elektronokat és lyukakat egy direkt sávrésű ($\text{GaAs}, \text{InGaN}$) átmenetbe, ahol fotont kibocsátva egyesülnek.</p>
  <p class="subh">A MOSFET kapcsoló</p>
  <p>A számítógéped processzorában lévő több milliárd tranzisztor (MOSFET) egy vékony $\text{SiO}_2$ szigetelőn keresztül elektromos térrel húzza el a Fermi-szintet a szilícium felszínén: egyetlen voltnyi kapufeszültség $p$-típusú szigetelőből vezető $n$-csatornát nyit meg, nanoszekundumnál gyorsabban.</p>
  <span class="folio">162</span>
</section>

<section class="pg chap" data-name="7. fejezet · Összekötő feladat">
  <p class="kicker">7. fejezet, összekötő feladat</p>
  <h2>Adalékolt szilíciumlapka négy szemmel</h2>
  <p class="dropcap">Adalékoljunk tiszta szilíciumot ($300\;\text{K},$ $E_g=1{,}11\;\text{eV},$ $N_c=2{,}82\times 10^{19}\;\text{cm}^{-3},$ $n_i=8{,}2\times 10^9\;\text{cm}^{-3},$ $\mu_e=1350\;\text{cm}^2/(\text{V}\cdot\text{s})$) foszforral $N_d=1{,}0\times 10^{16}\;\text{cm}^{-3}$ koncentrációban. Számoljuk ki minden kulcsadatát négy lépésben.</p>
  <ol class="steps">
    <li><b>Elektron- és lyukkoncentráció (154., 158. lap).</b> $300\;\text{K}$-en a plató-tartományban vagyunk, tehát $n\approx N_d=1{,}0\times 10^{16}\;\text{cm}^{-3}.$ A tömeghatás-törvényből a kisebbségi lyukak száma $p=\frac{n_i^2}{n}=\frac{(8{,}2\times 10^9)^2}{1{,}0\times 10^{16}}\approx 6{,}7\times 10^3\;\text{cm}^{-3}$ ($12$ nagyságrenddel elnyomva).</li>
    <li><b>Fermi-szint helyzete (154. lap).</b> $n=N_c e^{-(E_c-\mu)/k_B T}$ egyenletből $E_c-\mu=k_B T\ln\left(\frac{N_c}{N_d}\right)=0{,}02585\cdot\ln(2820)\approx 0{,}205\;\text{eV}.$ A Fermi-szint a tiltott sáv közepéről ($0{,}55\;\text{eV}$) egészen közel ugrott a vezetési sávhoz.</li>
    <li><b>Vezetőképesség-ugrás (155. lap).</b> $\sigma\approx e n\mu_e=1{,}602\times 10^{-19}\cdot 10^{16}\cdot 1350\approx 2{,}16\;\text{S/cm}$ ($\rho=0{,}462\;\Omega\cdot\text{cm}$). A tiszta Si $\sigma_i\approx 2{,}4\times 10^{-6}\;\text{S/cm}$ értékéhez képest a vezetőképesség közel <b>egymilliószorosára</b> nőtt.</li>
    <li><b>Hall-együttható (111. lap).</b> $R_H=-\frac{1}{ne}\approx -6{,}24\times 10^{-4}\;\text{m}^3/\text{C}$ (több mint nyolcmilliószor nagyobb, mint a rézé: ideális Hall-szenzor).</li>
  </ol>
  <span class="folio">163</span>
</section>

<section class="pg chap" data-name="7. fejezet · Függelék: kompenzált félvezetők">
  <p class="kicker">7. fejezet, ráadás mélyítés</p>
  <h2>Kompenzált félvezetők és töltéssemlegesség</h2>
  <p class="dropcap">Mi történik, ha egy szilíciumkristályban egyszerre vannak donorok ($N_d$) és akceptorok ($N_a$) is? A valóságban minden félvezető tartalmaz valamennyi nem kívánt ellen-adalékot is.</p>
  <p>A teljes kristály elektromosan semleges, tehát a negatív és pozitív töltések összege pontosan megegyezik:</p>
  <div class="formula">$$n+N_a^-=p+N_d^+$$</div>
  <ol class="steps">
    <li><b>Kompenzáció:</b> ha $N_d\gt N_a,$ a donorok elektronjai először az alacsonyabb energiájú akceptor-lyukakat töltik be ($N_a$ darab elektron „eltűnik” az akceptorokon). A vezetési sávba így csak a különbség jut: <b>$n\approx N_d-N_a$</b>.</li>
    <li><b>Így készül a $p\text{–}n$ átmenet a gyárban:</b> egy enyhén $p$-típusú szilícium-ostyába ($N_a=10^{15}\;\text{cm}^{-3}$) a felszínen nagy dózisú foszfort ($N_d=10^{18}\;\text{cm}^{-3}$) lőnek be (ionimplantáció). Ahol $N_d\gt N_a,$ a kristály átfordul $n$-típusúvá, és pontosan az $N_d=N_a$ síkon megszületik a $p\text{–}n$ átmenet.</li>
  </ol>
  <span class="folio">164</span>
</section>

<section class="pg chap" data-name="7. fejezet · Függelék: diffúzió és Einstein-reláció">
  <p class="kicker">7. fejezet, transzport-összekapcsolás</p>
  <h2>Sodródás, diffúzió és az Einstein-reláció</h2>
  <p class="dropcap">A félvezetőkben az áram két teljesen különböző forrásból származhat: az elektromos tér okozta <b>sodródásból</b> ($j_{\text{sod}}=e n\mu_e E$) és a koncentráció-különbség miatti <b>diffúzióból</b> ($j_{\text{diff}}=e D_e\frac{dn}{dx}$).</p>
  <p><b>Egy gyönyörű kapcsolat egyensúlyban:</b> egy $p\text{–}n$ átmenetben (161. lap) árammentes egyensúlyban a két áram pontról pontra pontosan kiüti egymást: $e n\mu_e E + e D_e\frac{dn}{dx}=0.$ Mivel Boltzmann-eloszlásban $n(x)\propto e^{e\phi(x)/(k_B T)},$ deriválva $\frac{dn}{dx}=n\frac{e}{k_B T}\frac{d\phi}{dx}=-\frac{e}{k_B T}n E.$ Beírva az egyensúlyi egyenletbe $n$ és $E$ azonnal kiesik:</p>
  <div class="formula">$$\frac{D_e}{\mu_e}=\frac{k_B T}{e}\approx 25{,}85\;\text{mV}\qquad (300\;\text{K-en})$$</div>
  <p>Ez az <b>Einstein-reláció</b>: minél nagyobb egy hordozó $\mu$ mozgékonysága, annál gyorsabban is diffundál (ugyanazok a fonon-ütközések fékezik mindkettőt). Szilícium elektronokra ($\mu_e=1350\;\text{cm}^2/(\text{V}\cdot\text{s})$) azonnal kapjuk: $D_e\approx 34{,}9\;\text{cm}^2/\text{s}.$</p>
  <span class="folio">165</span>
</section>

<section class="pg chap" data-name="7. fejezet · Függelék: sávok és LED színek">
  <p class="kicker">7. fejezet, optoelektronika</p>
  <h2>Hogyan hangolják a LED színét a kékig?</h2>
  <p class="dropcap">A 148. lapon láttuk, hogy a LED színe közvetlenül a direkt tiltott sáv szélességétől függ ($\lambda=hc/E_g$). Hogyan kapunk vörös, zöld, kék és fehér fényt?</p>
  <ol class="steps">
    <li><b>Sávrés-mérnökség ötvözéssel:</b> a $\text{GaAs}$ ($1{,}43\;\text{eV}$, infravörös) és a $\text{GaP}$ ($2{,}25\;\text{eV}$) keverésével ($\text{GaAs}_{1-x}\text{P}_x$) az $x$ arányt állítva folytonosan hangolható a vörös és borostyán LED-ek színe.</li>
    <li><b>A kék LED áttörése ($\text{GaN}$ / $\text{InGaN}$, 1990-es évek):</b> a kék fényhez $E_g\approx 2{,}7\text{–}3{,}0\;\text{eV}$ direkt sávrés kell. A gallium-nitrid ($\text{GaN}, E_g\approx 3{,}4\;\text{eV}$) és az $\text{In}_x\text{Ga}_{1-x}\text{N}$ kvantumkutak $p$-típusú adalékolásának megoldása (Akasaki, Amano, Nakamura, 2014-es Nobel-díj) tette lehetővé a kék LED-et, és vele a sárga fényporral kombinált energiatakarékos fehér világítást.</li>
  </ol>
  <span class="folio">166</span>
</section>

<section class="pg chap" data-name="7. fejezet · Összegzés">
  <p class="kicker">7. fejezet, összegzés</p>
  <h2>A félvezetők eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben láttuk, hogyan ad a szűk tiltott sáv, a lyuk és az adalékolás páratlanul hangolható elektromos és optikai tulajdonságokat.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td><b>Direkt / ind.</b></td><td>$\hbar\omega=E_g$ vs. $E_g\pm\hbar\Omega$</td><td>GaAs: LED; Si: fonon kell</td></tr>
      <tr><td><b>Lyuk ($h^+$)</b></td><td>$\mathbf k_h=-\mathbf k_e,\;m_h\gt 0$</td><td>töltés $+e$, sáv tetején</td></tr>
      <tr><td><b>Ciklotron</b></td><td>$\omega_c=eB/m^*$</td><td>közvetlen $m^*$ mérés</td></tr>
      <tr><td><b>Tömeghatás</b></td><td>$np=n_i^2=N_c N_v e^{-E_g/k_B T}$</td><td>$\mu$-től független</td></tr>
      <tr><td><b>Mozgékonyság</b></td><td>$\sigma=e(n\mu_e+p\mu_h)$</td><td>$\mu=e\tau/m^*$</td></tr>
      <tr><td><b>Donor modell</b></td><td>$E_d=\frac{m^*}{m\varepsilon_r^2}\cdot 13{,}6\;\text{eV}$</td><td>Si: $45\;\text{meV}$, $a_B^*\approx 31\;\text{\AA}$</td></tr>
      <tr><td><b>$p\text{–}n$ gát</b></td><td>$eV_0=k_B T\ln(N_d N_a/n_i^2)$</td><td>Si-ben $V_0\approx 0{,}7\;\text{V}$</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> A félvezetőkben csak a sávszélek körüli kis zsebeket láttuk. A 8. fejezetben visszatérünk a fémekhez, és megnézzük, milyen csodálatos 3D alakzatokká (<i>Fermi-felületekké</i>) formálja a Brillouin-zóna a fémek elektrontengerét.</p>
  <span class="folio">167</span>
</section>

<section class="pg chap" data-name="7. fejezet · Feladatbank">
  <p class="kicker">7. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>$\text{InSb}$ ciklotron-rezonanciája.</b> Az $\text{InSb}$ elektronjának effektív tömege $m^*=0{,}015\,m.$ Mekkora $f_c$ frekvencián rezonál $B=0{,}10\;\text{T}$ térben?
      <br><i>Ellenőrzés:</i> $f_c=27{,}99\cdot(0{,}10/0{,}015)\approx 186{,}6\;\text{GHz}.$</li>
    <li><b>Sajátvezetésű $\mu_i$ eltolódása $\text{GaAs}$-ban.</b> Számold ki $\text{GaAs}$-ra ($m_e=0{,}066\,m,$ $m_h=0{,}50\,m$) a $\frac{3}{4}k_B T\ln(m_h/m_e)$ eltolódást a sávközéptől $300\;\text{K}$-en.
      <br><i>Ellenőrzés:</i> $0{,}75\cdot 25{,}85\cdot\ln(7{,}58)\approx +39{,}3\;\text{meV}$ (a könnyű vezetési sáv felé).</li>
    <li><b>$p$-típusú szilícium.</b> Ha szilíciumba $N_a=10^{15}\;\text{cm}^{-3}$ bórt teszünk $300\;\text{K}$-en ($n_i=8{,}2\times 10^9\;\text{cm}^{-3}$), mennyi lesz $p$ és $n$?
      <br><i>Ellenőrzés:</i> $p\approx 10^{15}\;\text{cm}^{-3},$ $n=n_i^2/p\approx 6{,}7\times 10^4\;\text{cm}^{-3}.$</li>
    <li><b>$\text{InSb}$ infravörös detektor.</b> Mekkora a leghosszabb hullámhossz, amelyet egy $300\;\text{K}$-es $\text{InSb}$ kristály ($E_g=0{,}17\;\text{eV}$) még el tud nyelni?
      <br><i>Ellenőrzés:</i> $\lambda=1240/0{,}17\approx 7{,}3\;\mu\text{m}$ (hőkamerák közép-infravörös tartománya).</li>
    <li><b>Kétféle hordozó Hall-jele.</b> Miért lehet egy tiszta, sajátvezetésű szilícium Hall-együtthatója mégis negatív, holott $n=p$?
      <br><i>Ellenőrzés:</i> $R_H\propto p\mu_h^2-n\mu_e^2;$ mivel $\mu_e=1350\gt\mu_h=480,$ a gyorsabb elektronok dominálnak.</li>
  </ol>
  <span class="folio">168</span>
</section>

<section class="pg chap" data-name="Kísérlet · Félvezető és adalékolás (útmutató)">
  <p class="kicker">7. fejezet, interaktív kísérlet</p>
  <h2>Állítsd a hőmérsékletet és az adalékolást élőben</h2>
  <p class="dropcap">A szemközti labor minden egyes mozdulatnál pontosan megoldja a töltéssemlegességi egyenletet ($n=p+N_d^+$). Balra a kiválasztott félvezető energiasávja látszik a vörös szaggatott $E_d$ donorszinttel, a mozgó cián $\mu(T)$ Fermi-szinttel, valamint az arányos elektron- (arany) és lyuk- (vörös) pöttyökkel.</p>
  <p>Jobbra a logaritmikus $\log_{10} n(T)$ (arany) és $\log_{10} p(T)$ (vörös szaggatott) görbe látszik $80\;\text{K}$-től $800\;\text{K}$-ig.</p>
  <ol class="steps">
    <li><b>A három tartomány:</b> alapállapotban ($n$-típusú $\text{Si}$, $N_d=10^{16}\;\text{cm}^{-3}$) húzd a $T$ csúszkát $80\;\text{K}$-ről $800\;\text{K}$-ig. Figyeld meg a kifagyást, a széles $10^{16}$ platót, majd $550\;\text{K}$ felett a sajátvezetés áttörését, miközben $\mu(T)$ lesüllyed a sáv közepére.</li>
    <li><b>Szilícium vs. germánium:</b> válts <i>Ge</i> módra ($E_g=0{,}66\;\text{eV}$): nézd meg, mennyivel alacsonyabb hőmérsékleten ($350\;\text{K}$ körül) omlik össze a plató.</li>
    <li><b>Tiszta vs. adalékolt:</b> kapcsold be a <i>Tiszta</i> gombot $300\;\text{K}$-en, és nézd meg a vezetőképesség milliószoros ugrását.</li>
  </ol>
  <span class="folio">169</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Félvezető és adalékolás">
  <div class="demo-head"><h3>Félvezető és adalékolás</h3><span>Sávdiagram, μ(T) és n(T) görbe</span></div>
  <div class="demo" data-demo="kittel-g">
    <div class="dcv"><canvas aria-label="Balra félvezető energiasáv-diagram mozgó Fermi-szinttel, jobbra a logaritmikus elektron- és lyukkoncentráció a hőmérséklet függvényében"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Félvezető kiválasztása">
        <button class="chip on" type="button" data-mat="si">Si</button>
        <button class="chip" type="button" data-mat="ge">Ge</button>
        <button class="chip" type="button" data-mat="gaas">GaAs</button>
        <button class="chip" type="button" data-pure>Tiszta</button>
      </div>
      <div class="rowc"><label for="kt7-t">hőmérséklet T</label><input id="kt7-t" type="range" data-k="tt" min="80" max="800" step="10" value="300"><span class="val" data-v="tt">300 K</span></div>
      <div class="rowc"><label for="kt7-d">donor log₁₀ N_d</label><input id="kt7-d" type="range" data-k="nd" min="13.0" max="18.0" step="0.2" value="16.0"><span class="val" data-v="nd">10^16,0</span></div>
      <div class="readout"><span>n: <b data-n>—</b></span><span>p: <b data-p>—</b></span><span>E_c−μ: <b data-mu>—</b></span><span>σ: <b data-sig>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Balra arany az elektron, vörös karika a lyuk, cián a Fermi-szint; jobbra log₁₀ n(T) és log₁₀ p(T).</p>
  <span class="folio">170</span>
</section>
`,7);
}
