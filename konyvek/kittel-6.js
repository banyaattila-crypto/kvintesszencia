'use strict';
/* VII. kötet (Kittel), 6. fejezet: Energiasávok (123–146. lap) */
{
const {V,A,K,vonal,doboz}=ABRA;
const SZ='stroke-dasharray:4 3';
const colHex=c=>c===V?'#8c1d1d':c===A?'#856022':'#2a2218';
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Energiasávok és Bloch-függvény ábra">${doboz(8,w-16,4,h-8)}${body}</svg>`;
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

/* 124. lap: Szabad elektron parabola vs. tiltott sáv nyílása k = +-pi/a-nál */
const nfeResAbra=(()=>{
 /* bal: szabad parabola; jobb: sávrés k = +-pi/a-nál */
 const cx1=114,cx2=346,y0=116,w=88,h=82;
 let pFree='',pB1='',pB2L='',pB2R='';
 for(let i=-50;i<=50;i++){
  const f=i/32; /* -1.56..+1.56 */
  const x=cx1+f*w*0.56,y=y0-(f*f/2.5)*h;
  if(y>=26)pFree+=(pFree?'L':'M')+`${x.toFixed(1)} ${y.toFixed(1)}`;
 }
 /* jobb: 1. sáv (|f|<=1) és 2. sáv (1<=|f|<=1.45) */
 for(let i=-40;i<=40;i++){
  const f=i/40;
  const e=f*f-0.18*Math.pow(f,6);
  const x=cx2+f*w*0.56,y=y0-(e/2.5)*h;
  pB1+=(i===-40?'M':'L')+`${x.toFixed(1)} ${y.toFixed(1)}`;
 }
 for(let i=0;i<=24;i++){
  const f=1+0.46*i/24;
  const e=1.42+(f*f-1)+0.10*Math.exp(-4*(f-1));
  const y=y0-(e/2.5)*h;
  if(y>=26){
   pB2R+=(pB2R?'L':'M')+`${(cx2+f*w*0.56).toFixed(1)} ${y.toFixed(1)}`;
   pB2L+=(pB2L?'L':'M')+`${(cx2-f*w*0.56).toFixed(1)} ${y.toFixed(1)}`;
  }
 }
 const zb=w*0.56;
 const yLo=y0-(0.82/2.5)*h,yHi=y0-(1.52/2.5)*h;
 const b1=fc(24,16,'SZABAD ELEKTRON: ε = ℏ²k²/2m')
  +vonal(`M32 ${y0}H196M${cx1} 26V${y0+4}`,K,1.0)
  +`<path d="${pFree}" style="stroke:#856022;stroke-width:2.1;fill:none"/>`
  +ft(cx1,y0+14,'0','middle')+ft(cx1+zb,y0+14,'π/a','middle');
 const b2=fc(252,16,'TILTOTT SÁV NYÍLÁSA (E_g = 2|U₁|)')
  +`<rect x="${(cx2-zb-32).toFixed(1)}" y="${yHi.toFixed(1)}" width="${(2*zb+64).toFixed(1)}" height="${(yLo-yHi).toFixed(1)}" style="fill:rgba(140,29,29,.12)"/>`
  +vonal(`M260 ${y0}H432M${cx2} 26V${y0+4}`,K,1.0)
  +vonal(`M${(cx2-zb).toFixed(1)} 28V${y0}M${(cx2+zb).toFixed(1)} 28V${y0}`,A,1.1,SZ)
  +`<path d="${pB1}" style="stroke:#8c1d1d;stroke-width:2.3;fill:none"/>`
  +`<path d="${pB2R}" style="stroke:#8c1d1d;stroke-width:2.3;fill:none"/>`
  +`<path d="${pB2L}" style="stroke:#8c1d1d;stroke-width:2.3;fill:none"/>`
  +fl(cx2+zb+4,(yLo+yHi)/2+3,'E_g')
  +ft(cx2-zb,y0+14,'−π/a','middle')+ft(cx2,y0+14,'0','middle')+ft(cx2+zb,y0+14,'+π/a','middle');
 return svg(468,138,b1+b2);
})();

/* 125. lap: Két állóhullám |psi_+|^2 (ionokon) és |psi_-|^2 (közöttük) */
const allohullamAbra=(()=>{
 const x0=44,x1=424,yIon=106,yBase=86,amp=42;
 let pCos='',pSin='';
 for(let i=0;i<=120;i++){
  const f=i/120; /* 3 periódus */
  const x=x0+f*(x1-x0),ph=3*Math.PI*f;
  const yc=yBase-amp*Math.cos(ph)*Math.cos(ph);
  const ys=yBase-amp*Math.sin(ph)*Math.sin(ph);
  pCos+=(i?'L':'M')+`${x.toFixed(1)} ${yc.toFixed(1)}`;
  pSin+=(i?'L':'M')+`${x.toFixed(1)} ${ys.toFixed(1)}`;
 }
 let ions='';
 for(let k=0;k<=3;k++){
  const xi=x0+k*(x1-x0)/3;
  ions+=`<circle cx="${xi.toFixed(1)}" cy="${yIon}" r="6.5" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.6"/>`
       +ft(xi,yIon+3.5,'+','middle');
 }
 return svg(468,132,
  fc(22,16,'A SÁVRÉS FIZIKAI OKA: |ψ₊|² AZ IONOKON, |ψ₋|² KÖZÖTTÜK')
 +vonal(`M${x0} ${yBase}H${x1}`,K,1.0)
 +`<path d="${pSin}" style="stroke:#856022;stroke-width:1.9;stroke-dasharray:5 3;fill:none"/>`
 +`<path d="${pCos}" style="stroke:#8c1d1d;stroke-width:2.3;fill:none"/>`
 +ions
 +fl(36,34,'|ψ₊|² ∝ cos² (alacsonyabb E)')
 +fl(432,34,'|ψ₋|² ∝ sin² (magasabb E)','end')
 +ft(234,124,'pozitív iontörzsek: a vörös görbe ott sűrűsödik, ahol U(x) a legmélyebb','middle'));
})();

/* 127. lap: Bloch-függvény = periodikus u_k(x) * síkhullám e^{ikx} */
const blochAbra=(()=>{
 const x0=42,x1=426,y0=76;
 let pEnv='',pPsi='';
 for(let i=0;i<=160;i++){
  const f=i/160,x=x0+f*(x1-x0);
  const env=Math.cos(2*Math.PI*f*1.2);
  const u=0.55+0.45*Math.cos(2*Math.PI*f*6);
  const psi=env*u;
  pEnv+=(i?'L':'M')+`${x.toFixed(1)} ${(y0-env*34).toFixed(1)}`;
  pPsi+=(i?'L':'M')+`${x.toFixed(1)} ${(y0-psi*34).toFixed(1)}`;
 }
 let ions='';
 for(let k=0;k<=6;k++)ions+=pont(x0+k*(x1-x0)/6,y0,2.8,K);
 return svg(468,128,
  fc(22,16,'BLOCH-FÜGGVÉNY: ψ_k(x) = u_k(x) · exp(i k x)')
 +vonal(`M${x0} ${y0}H${x1}`,K,0.9)
 +`<path d="${pEnv}" style="stroke:#856022;stroke-width:1.4;stroke-dasharray:4 3;fill:none"/>`
 +`<path d="${pPsi}" style="stroke:#8c1d1d;stroke-width:2.2;fill:none"/>`
 +ions
 +fl(318,36,'burkoló: exp(i k x)')
 +fl(318,108,'valódi Re ψ_k(x)')
 +ft(234,120,'a rács ritmusát hordozó u_k(x) modulálja a hosszú hullámhosszú síkhullámot','middle'));
})();

/* 130. lap: Kronig-Penney f(Ka) = (P/Ka) sin(Ka) + cos(Ka) P = 3pi/2-re */
const kpAbra=(()=>{
 const x0=54,x1=426,y0=76,yLim=2.8,hHalf=46;
 const xMax=2.25*Math.PI;
 const tx=x=>x0+(x/xMax)*(x1-x0),ty=y=>y0-(y/yLim)*hHalf;
 const P=1.5*Math.PI;
 const kp=x=>x<1e-4?(P+1):(P*Math.sin(x)/x+Math.cos(x));
 let segs='';
 for(let i=1;i<=180;i++){
  const xa=xMax*(i-1)/180,xb=xMax*i/180,ya=kp(xa),yb=kp(xb);
  if(Math.abs(ya)>yLim+0.3&&Math.abs(yb)>yLim+0.3)continue;
  const ok=(Math.abs(ya)<=1.001&&Math.abs(yb)<=1.001);
  segs+=`<line x1="${tx(xa).toFixed(1)}" y1="${ty(Math.max(-yLim,Math.min(yLim,ya))).toFixed(1)}" x2="${tx(xb).toFixed(1)}" y2="${ty(Math.max(-yLim,Math.min(yLim,yb))).toFixed(1)}" style="stroke:${ok?'#8c1d1d':'#856022'};stroke-width:${ok?2.5:1.3};opacity:${ok?1:.55}"/>`;
 }
 return svg(468,140,
  fc(22,16,'KRONIG–PENNEY (P = 3π/2): MEGENGEDETT SÁVOK |f(Ka)| ≤ 1')
 +`<rect x="${x0}" y="${ty(1).toFixed(1)}" width="${x1-x0}" height="${(ty(-1)-ty(1)).toFixed(1)}" style="fill:rgba(133,96,34,.14)"/>`
 +vonal(`M${x0} ${y0}H${x1}M${x0} 28V122`,K,1.0)
 +vonal(`M${x0} ${ty(1).toFixed(1)}H${x1}M${x0} ${ty(-1).toFixed(1)}H${x1}`,A,1.0,SZ)
 +segs
 +ft(x0-6,ty(1)+3,'+1','end')+ft(x0-6,ty(-1)+3,'−1','end')
 +ft(tx(Math.PI),132,'π','middle')+ft(tx(1.5*Math.PI),132,'1,5 π','middle')+ft(tx(2*Math.PI),132,'2π','middle')
 +fl(tx(0.84*Math.PI),ty(1)-6,'1. sáv','middle')+fl(tx(1.75*Math.PI),ty(-1)+12,'2. sáv','middle')
 +ft(tx(1.25*Math.PI),ty(-1.8),'tiltott rés','middle'));
})();

/* 134. lap: 2x2 zónahatári sávszél és effektív tömeg (m*+ > 0, m*- < 0) */
const effTomegAbra=(()=>{
 const cx=234,y0=76;
 let pTop='',pBot='';
 for(let i=-40;i<=40;i++){
  const f=i/40; /* dk */
  const y1=y0-14-34*(Math.sqrt(0.16+f*f*1.4)-0.4);
  const y2=y0+14+34*(Math.sqrt(0.16+f*f*1.4)-0.4);
  const x=cx+f*130;
  pTop+=(i===-40?'M':'L')+`${x.toFixed(1)} ${y1.toFixed(1)}`;
  pBot+=(i===-40?'M':'L')+`${x.toFixed(1)} ${y2.toFixed(1)}`;
 }
 return svg(468,136,
  fc(22,16,'ZÓNAHATÁRI PARABOLÁK ÉS EFFEKTÍV TÖMEG: 1/m* = (1/ℏ²) d²ε/dk²')
 +`<rect x="90" y="${y0-14}" width="288" height="28" style="fill:rgba(140,29,29,.10)"/>`
 +vonal(`M${cx} 26V124`,A,1.1,SZ)
 +`<path d="${pTop}" style="stroke:#8c1d1d;stroke-width:2.3;fill:none"/>`
 +`<path d="${pBot}" style="stroke:#856022;stroke-width:2.3;fill:none"/>`
 +fl(cx+16,38,'felső sáv: m* > 0')
 +fl(cx+16,118,'alsó sáv: m* < 0')
 +ft(cx,y0+3,'E_g = 2|U_G|','middle')
 +ft(cx,132,'k = π/a','middle'));
})();

/* 137. lap: Fém, szigetelő és átfedő félfém sávkitöltése */
const femSzigAbra=(()=>{
 const box=(x,y,w,h,fill,str)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:${fill};stroke:${str};stroke-width:1.4"/>`;
 /* 1. Fém (Na): 1. sáv félig telt */
 const b1=fc(26,16,'FÉM (Na: 1 e⁻/cella)')
  +box(42,34,72,30,'none','#2a2218')
  +box(42,78,72,40,'none','#2a2218')
  +box(42,98,72,20,'rgba(140,29,29,.28)','#8c1d1d')
  +ft(78,132,'félig telt sáv','middle');
 /* 2. Szigetelő / félvezető (Si, C): telt + rés + üres */
 const b2=fc(162,16,'SZIGETELŐ / FÉLVEZ.')
  +box(186,34,72,30,'none','#2a2218')
  +box(186,78,72,40,'rgba(140,29,29,.28)','#8c1d1d')
  +ft(222,74,'E_g rés','middle')
  +ft(222,132,'telített sáv + rés','middle');
 /* 3. Kétvegyértékű fém (Mg, Be): átfedő sávok */
 const b3=fc(314,16,'ÁTFEDŐ FÉM (Mg, Be)')
  +box(324,42,40,46,'none','#2a2218')+box(324,66,40,22,'rgba(133,96,34,.28)','#856022')
  +box(366,58,40,60,'rgba(140,29,29,.25)','#8c1d1d')+box(366,58,40,14,'none','#2a2218')
  +vonal('M316 70H416',V,1.2,SZ)+fl(418,73,'E_F')
  +ft(366,132,'2 sáv átfed → fém','middle');
 return svg(468,140,b1+b2+b3);
})();

KV.lapok('kittel',String.raw`
<section class="pg chap" data-name="6. fejezet · Energiasávok">
  <p class="kicker">6. fejezet, energiasávok</p>
  <h2>Miért fém a nátrium, és miért szigetelő a gyémánt?</h2>
  <p class="dropcap">Az 5. fejezet végén három nagy kérdés maradt nyitva: miért léteznek egyáltalán szigetelők, miért van a fémek és a szigetelők fajlagos ellenállása között több mint $20$ nagyságrend különbség, és hogyan lehet pozitív a Hall-együttható alumíniumban? A válasz a kristályrács <b>periodikus potenciáljában</b> rejlik.</p>
  <p><b>A fő gondolat egy mondatban:</b> a szabad elektrongázban a $k$ hullámszámú elektronhullám szabadon terjedhet, energiája folytonosan nő ($\varepsilon=\hbar^2 k^2/2m$). A valódi kristályban viszont az iontörzsek periodikus rácsa <i>Bragg-visszaverődést</i> okoz az elektronhullámon, pontosan úgy, ahogy a 2. fejezetben a röntgensugáron. A Brillouin-zóna határai mentén a visszavert hullámok összeakadnak a haladó hullámmal, és <b>tiltott energiasávokat</b> nyitnak meg.</p>
  <p>Ahol egy sáv csak félig telt, az elektronok apró elektromos térrel is átléphetnek a szomszédos üres állapotba: ez a <b>fém</b>. Ahol a legfelső betöltött sáv teljesen telt, felette pedig széles tiltott sáv tátong, ott egyetlen elektron sem tud gyorsulni: ez a <b>szigetelő</b> (vagy keskeny résnél a <b>félvezető</b>).</p>
  <span class="folio">123</span>
</section>

<section class="pg chap" data-name="6-1 · A majdnem szabad elektronmodell">
  <p class="kicker">6-1, a tiltott sáv eredete</p>
  <h2>Bragg-visszaverődés a zónahatáron: hogyan nyílik ki a rés?</h2>
  <p class="dropcap">Vegyünk egy 1D kristályt $a$ rácsállandóval, és kapcsoljunk be egy gyenge periodikus potenciált: $U(x)=-2U_1\cos\left(\frac{2\pi x}{a}\right)$ (ahol $U_1\gt 0,$ tehát az iontörzseknél $x=0,a,2a,\dots$ negatív potenciálgödrök vannak).</p>
  <figure class="fig">${nfeResAbra}<figcaption>Balra: szabad elektron folytonos parabolája. Jobbra: a $k=\pm\pi/a$ zónahatáron a Bragg-visszaverődés kettéhasítja az energiát, és $E_g=2|U_1|$ tiltott sávot nyit.</figcaption></figure>
  <p><b>Mi történik pontosan $k=\pm\frac{\pi}{a}$-nál?</b> Itt az elektron hullámhossza $\lambda=2a,$ tehát pontosan teljesül a Bragg-feltétel ($k\to k-G=-\frac{\pi}{a}$). Egy jobbra haladó $e^{i\pi x/a}$ hullám folyamatosan visszaverődik balra haladó $e^{-i\pi x/a}$ hullámba és vissza. A sajátállapot már nem haladó hullám, hanem <b>két állóhullám</b>:</p>
  <div class="formula">$$\psi_+(x)=\sqrt{\frac{2}{L}}\cos\left(\frac{\pi x}{a}\right),\qquad \psi_-(x)=\sqrt{\frac{2}{L}}\sin\left(\frac{\pi x}{a}\right)$$</div>
  <p>Mindkét állóhullám ugyanakkora mozgási energiát hordoz ($E_0=\frac{\hbar^2(\pi/a)^2}{2m}$), a helyzeti energiájuk azonban <b>különböző</b> lesz.</p>
  <span class="folio">124</span>
</section>

<section class="pg chap" data-name="6-1 · A két állóhullám energiakülönbsége">
  <p class="kicker">6-1, a rés kiszámítása</p>
  <h2>Miért pontosan $E_g=2|U_1|$ a tiltott sáv szélessége?</h2>
  <p class="dropcap">Nézzük meg a két állóhullám $|\psi(x)|^2$ valószínűségi eloszlását az iontörzsekhez képest:</p>
  <figure class="fig">${allohullamAbra}<figcaption>A $|\psi_+|^2$ sűrűség pontosan a pozitív ionoknál tetőzik (energiát nyer), míg a $|\psi_-|^2$ az ionok között félúton (energiát veszít).</figcaption></figure>
  <p><b>Közvetlen integrálás egyetlen cellára ($0\le x\le a$):</b> a periodikus potenciál $U(x)=-2U_1\cos(2\pi x/a).$ Használjuk fel a $\cos^2\theta=\frac{1}{2}(1+\cos 2\theta)$ és $\sin^2\theta=\frac{1}{2}(1-\cos 2\theta)$ azonosságokat:</p>
  <div class="formula">$$\begin{aligned}\langle U\rangle_+&=\frac{2}{a}\int_0^a U(x)\cos^2\left(\frac{\pi x}{a}\right)dx=-U_1\\ \langle U\rangle_-&=\frac{2}{a}\int_0^a U(x)\sin^2\left(\frac{\pi x}{a}\right)dx=+U_1\end{aligned}$$</div>
  <p>Az eredetileg elfajult $E_0$ szint tehát pontosan két szintre hasad fel: $E_-=E_0-|U_1|$ és $E_+=E_0+|U_1|.$ A kettő közötti <b>tiltott energiasáv</b> szélessége pontosan a potenciál első Fourier-együtthatójának kétszerese:</p>
  <div class="formula">$$E_g=E_+ - E_-=2|U_1|$$</div>
  <p>Az első sáv tetején $\psi_+$ ül (alacsonyabb energia), a második sáv alján pedig $\psi_-$.</p>
  <span class="folio">125</span>
</section>

<section class="pg chap" data-name="6-1 · Kidolgozott feladatok">
  <p class="kicker">6-1, kidolgozott feladatok</p>
  <h2>Zónahatári energiák és sávrés számolása</h2>
  <ol class="steps">
    <li><b>Egy 1D kristály rácsállandója $a=3{,}00\;\text{\AA},$ a periodikus potenciál első Fourier-komponense $|U_1|=0{,}50\;\text{eV}.$ Számold ki a szabad elektron $E_0$ zónahatári energiáját, az első sáv tetejét, a második sáv alját és a tiltott sáv szélességét.</b>
      <br><i>1. lépés (zónahatári hullámszám):</i> $k_0=\frac{\pi}{a}=\frac{\pi}{3{,}00\times 10^{-10}}\approx 1{,}047\times 10^{10}\;\text{m}^{-1}.$
      <br><i>2. lépés ($E_0$ energia):</i> $E_0=\frac{\hbar^2 k_0^2}{2m}=\frac{(1{,}055\times 10^{-34})^2\cdot 1{,}097\times 10^{20}}{2\cdot 9{,}109\times 10^{-31}}\;\text{J}$ $\approx 6{,}69\times 10^{-19}\;\text{J}\approx 4{,}18\;\text{eV}.$
      <br><i>3. lépés (sávszélek és rés):</i> az első sáv teteje $E_-=E_0-|U_1|=4{,}18-0{,}50=3{,}68\;\text{eV},$ a második sáv alja $E_+=E_0+|U_1|=4{,}68\;\text{eV},$ a tiltott sáv $E_g=2|U_1|=1{,}00\;\text{eV}.$</li>
    <li><b>Igazold a 125. lap integrálját: miért tűnik el a konstans $\frac{1}{2}$ tag, és miért ad a $\cos^2(2\pi x/a)$ átlaga $\frac{1}{2}$-et?</b>
      <br><i>1. lépés:</i> $\int_0^a \cos(2\pi x/a)\,dx=0$ (egy teljes periódus átlaga nulla).
      <br><i>2. lépés:</i> $\frac{1}{a}\int_0^a \cos^2(2\pi x/a)\,dx=\frac{1}{2}.$ Így $\langle U\rangle_+=\frac{2}{a}\int_0^a (-2U_1\cos\frac{2\pi x}{a})\cdot\frac{1}{2}(1+\cos\frac{2\pi x}{a})\,dx=-2U_1\cdot\frac{1}{2}=-U_1.$</li>
  </ol>
  <span class="folio">126</span>
</section>

<section class="pg chap" data-name="6-2 · Bloch tétele">
  <p class="kicker">6-2, a kötet vezérképlete</p>
  <h2>Bloch tétele: az elektronhullám periodikus potenciálban</h2>
  <p class="dropcap">Most emeljük általános szintre a képet. Milyen alakú a Schrödinger-egyenlet <i>bármely</i> sajátfüggvénye egy tetszőleges, $\mathbf T$ rácsvektorokkal periodikus $U(\mathbf r+\mathbf T)=U(\mathbf r)$ kristálypotenciálban? A választ Felix Bloch (1928) adta meg; ez a kötet címlapján álló vezérképlet:</p>
  <div class="formula">$$\psi_{\mathbf k}(\mathbf r)=u_{\mathbf k}(\mathbf r)\,e^{i\mathbf k\cdot\mathbf r},\qquad u_{\mathbf k}(\mathbf r+\mathbf T)=u_{\mathbf k}(\mathbf r)$$</div>
  <figure class="fig">${blochAbra}<figcaption>A Bloch-hullám egy rácsperiodikus $u_{\mathbf k}(\mathbf r)$ függvény és egy $e^{i\mathbf k\cdot\mathbf r}$ síkhullám szorzata.</figcaption></figure>
  <p><b>Lépésről lépésre bizonyítás (1D gyűrűn, $N$ cella):</b></p>
  <ol class="steps">
    <li><b>Eltolási szimmetria:</b> mivel $U(x+a)=U(x),$ a $\psi(x+a)$ eltolt függvény ugyanazzal az energiával megoldása a Schrödinger-egyenletnek. Nem elfajult esetben tehát csak egy konstans szorzóban térhet el: $\psi(x+a)=c\,\psi(x).$</li>
    <li><b>Periodikus peremfeltétel:</b> $N$-szer eltolva visszaérünk a gyűrű elejére: $\psi(x+Na)=c^N\psi(x)=\psi(x)\implies c^N=1.$ A $c$ szorzó tehát egy $N$-edik egységgyök: $c=e^{i 2\pi s/N}=e^{ika},$ ahol $k=\frac{2\pi s}{Na}.$</li>
    <li><b>$u_k(x)$ definiálása:</b> legyen $u_k(x)=e^{-ikx}\psi(x).$ Ekkor $u_k(x+a)=e^{-ik(x+a)}e^{ika}\psi(x)=u_k(x),$ tehát $u_k$ pontosan rácsperiodikus.</li>
  </ol>
  <span class="folio">127</span>
</section>

<section class="pg chap" data-name="6-2 · Kristályimpulzus és zónasémák">
  <p class="kicker">6-2, a k hullámvektor jelentése</p>
  <h2>Kristályimpulzus és a három zónaséma</h2>
  <p class="dropcap">A Bloch-tétel egyik legszebb következménye, hogy a $\psi_{\mathbf k}(\mathbf r)$ valószínűségi sűrűsége $|\psi_{\mathbf k}(\mathbf r)|^2=|u_{\mathbf k}(\mathbf r)|^2$ <i>minden elemi cellában pontosan ugyanaz</i>: az elektron egyetlen atomhoz sincs hozzákötve, egyszerre van jelen a teljes kristályban.</p>
  <p><b>Mi a $\hbar\mathbf k$ kristályimpulzus?</b> Vigyázat: $\psi_{\mathbf k}$ <i>nem</i> sajátfüggvénye a $-i\hbar\nabla$ impulzusoperátornak (mert $u_{\mathbf k}(\mathbf r)$ is függ $\mathbf r$-től). A $\hbar\mathbf k$ tehát nem az elektron valódi mechanikai impulzusa, hanem az eltolási szimmetria kvantumszáma: ütközésekben (fotonnal, fononnal) egy $\hbar\mathbf G$ reciprokrács-vektor erejéig megmarad, külső $\mathbf E$ elektromos térben pedig $\hbar\dot{\mathbf k}=-e\mathbf E$ szerint változik.</p>
  <p><b>A három egyenértékű zónaséma:</b> mivel $e^{i(\mathbf k+\mathbf G)\cdot\mathbf r}=e^{i\mathbf G\cdot\mathbf r}e^{i\mathbf k\cdot\mathbf r},$ és $e^{i\mathbf G\cdot\mathbf r}$ maga is rácsperiodikus, egy $\mathbf k+\mathbf G$ állapot felírható $\mathbf k$-val is az 1. Brillouin-zónában. Így ugyanazt az $\varepsilon(\mathbf k)$ sávszerkezetet háromféleképpen szokás lerajzolni:</p>
  <ol class="steps">
    <li><b>Kiterjesztett zónaséma:</b> az 1. sáv $[-\pi/a, \pi/a]$-ban, a 2. sáv $[-2\pi/a,-\pi/a]$ és $[\pi/a,2\pi/a]$-ban (szépen látszik a szabad parabola szétnyílása).</li>
    <li><b>Redukált zónaséma:</b> minden sávot $\pm\mathbf G$-vel behajtunk az 1. Brillouin-zónába (ez a félvezetőfizika standard ábrája).</li>
    <li><b>Periodikus zónaséma:</b> minden sávot periodikusan megismétlünk az egész reciproktérben (ez kell a Fermi-felületekhez a 8. fejezetben).</li>
  </ol>
  <span class="folio">128</span>
</section>

<section class="pg chap" data-name="6-2 · Kidolgozott feladatok">
  <p class="kicker">6-2, kidolgozott feladatok</p>
  <h2>Bloch-függvény és zónabehajtás gyakorlása</h2>
  <ol class="steps">
    <li><b>Mutasd meg, hogy ha $\psi_k(x)=u_k(x)e^{ikx}$ Bloch-függvény, és $k'=k+G$ (ahol $G=\frac{2\pi m}{a},$ $m\in\mathbb Z$), akkor $\psi_k(x)$ felírható $k'$ hullámszámú Bloch-függvényként is.</b>
      <br><i>1. lépés (átírás):</i> $\psi_k(x)=u_k(x)e^{-iGx}\cdot e^{i(k+G)x}=\tilde u_{k'}(x)\,e^{ik'x},$ ahol $\tilde u_{k'}(x)=u_k(x)e^{-iGx}.$
      <br><i>2. lépés (periodicitás ellenőrzése):</i> $\tilde u_{k'}(x+a)=u_k(x+a)e^{-iG(x+a)}=u_k(x)e^{-iGx}e^{-i2\pi m}=\tilde u_{k'}(x).$ Tehát a $\mathbf k$ indexet elég mindig az 1. Brillouin-zónából választani, a különböző sávokat pedig egy $n=1,2,3,\dots$ sávindexszel megkülönböztetni ($\psi_{n,\mathbf k}$).</li>
    <li><b>Egy 1D üres rácsban ($U\equiv 0$, $a=3{,}00\;\text{\AA}$) a szabad elektron energiája $\varepsilon(k)=\frac{\hbar^2 k^2}{2m}.$ Mekkora energiájú a 2. és a 3. sáv $k=0$-nál a redukált zónasémában?</b>
      <br><i>1. lépés:</i> $k=0$-ba a $G_m=\frac{2\pi m}{a}$ pontok hajtódnak be ($m=\pm 1$ adja a 2. és 3. sáv találkozását).
      <br><i>2. lépés:</i> $\varepsilon(G_{\pm 1})=\frac{\hbar^2(2\pi/a)^2}{2m}=4\,E_0=4\cdot 4{,}18=16{,}7\;\text{eV}.$ A $k=0$ pontban tehát $4E_0$-nál két szabad sáv találkozik (egy apró $U_2$ potenciál azonnal felhasítja őket).</li>
  </ol>
  <span class="folio">129</span>
</section>

<section class="pg chap" data-name="6-3 · A Kronig–Penney-modell">
  <p class="kicker">6-3, egzakt megoldható modell</p>
  <h2>A Kronig–Penney-modell: sávok egyetlen egyenletből</h2>
  <p class="dropcap">A majdnem szabad elektronmodell csak gyenge potenciálra pontos. Létezik azonban egy egyszerű, <b>egzaktul megoldható</b> periodikus modell, amely a szabad elektrontól a szorosan kötött atomig mindent végigkövet: a <b>Kronig–Penney-modell</b> (1931).</p>
  <p>Helyettesítsük a kristály potenciálját $a$ távolságonként sorakozó, végtelen vékony és magas $\delta$-gátakkal (vagy $b\to 0,$ $U_0\to\infty$ négyszöggátakkal úgy, hogy $U_0 b$ véges maradjon). A gátak között a potenciál nulla, így az elektron hullámfüggvénye $\sin(Kx)$ és $\cos(Kx)$ kombinációja, ahol $K=\sqrt{2m\varepsilon}/\hbar.$ Összeillesztve a hullámfüggvényt és deriváltját a gátaknál a Bloch-feltétellel ($\psi(x+a)=e^{ika}\psi(x)$), egyetlen transzcendens egyenlet marad:</p>
  <div class="formula">$$\frac{P}{Ka}\sin(Ka)+\cos(Ka)=\cos(ka),\qquad P=\frac{m U_0 b a}{\hbar^2}$$</div>
  <figure class="fig">${kpAbra}<figcaption>Mivel a jobb oldalon álló $\cos(ka)$ csak $-1$ és $+1$ között lehet, a $K$-értékekből kizárólag a vörös szakaszok (megengedett sávok) valósulhatnak meg.</figcaption></figure>
  <p><b>Két határeset ellenőrzése:</b> ha $P\to 0$ (eltűnnek a gátak), $\cos(Ka)=\cos(ka)\implies K=k,$ visszakapjuk a szabad elektron paraboláját. Ha $P\to\infty$ (áthatolhatatlan falak), csak $\sin(Ka)=0\implies Ka=n\pi$ marad meg: ezek pontosan az 1D doboz diszkrét szintjei (100. lap).</p>
  <span class="folio">130</span>
</section>

<section class="pg chap" data-name="6-3 · A Kronig–Penney-sávok tulajdonságai">
  <p class="kicker">6-3, a sávok anatómiája</p>
  <h2>Hogyan nőnek a sávok, és hogyan szűkülnek a rések?</h2>
  <p class="dropcap">A 130. lap egyenletéből három általános törvényszerűség azonnal leolvasható:</p>
  <ol class="steps">
    <li><b>Sávszélesedés magasabb energián:</b> ahogy $Ka$ nő, a $\frac{P}{Ka}$ előtényező csökken, így a bal oldal egyre közelebb simul a puszta $\cos(Ka)$-hoz. Ezért a magasabb energiasávok egyre <b>szélesebbek</b>, a köztük lévő tiltott rések pedig egyre <b>keskenyebbek</b> lesznek (a nagy energiájú elektron alig érzi a rács gátjait).</li>
    <li><b>Pontosan ismert sávtetők:</b> $Ka=n\pi$-nél ($n=1,2,3,\dots$) $\sin(n\pi)=0,$ így a bal oldal pontosan $(-1)^n=\pm 1,$ függetlenül $P$ értékétől. Az $n$-edik megengedett sáv teteje tehát <i>mindig</i> $Ka=n\pi,$ azaz $\varepsilon=n^2 E_0.$</li>
    <li><b>A $P$ paraméter szerepe:</b> minél erősebb a rács potenciálja ($P$ nagy), annál keskenyebbek a megengedett sávok és annál szélesebbek a tiltott rések. Végtelen nagy $P$-nél a sávok éles atomi vonalakká zsugorodnak: amikor távoli atomokat közelítünk egymáshoz, a diszkrét atomi energiaszintek az átfedés miatt <i>kiszélesednek energiasávokká</i>.</li>
  </ol>
  <p>Ezzel két teljesen ellentétes irányból is ugyanoda jutottunk: a gyenge potenciálú szabad elektronoktól és az elszigetelt atomoktól is az energiasávok képéhez érünk el.</p>
  <span class="folio">131</span>
</section>

<section class="pg chap" data-name="6-3 · Kidolgozott feladatok">
  <p class="kicker">6-3, kidolgozott feladatok</p>
  <h2>A Kittel-féle $P=\frac{3\pi}{2}$ Kronig–Penney-kristály</h2>
  <ol class="steps">
    <li><b>Kittel 7. fejezetének 5. ábrája a $P=\frac{3\pi}{2}\approx 4{,}712$ esetet mutatja. Igazold analitikusan, hogy a 2. megengedett sáv alja pontosan $Ka=\frac{3\pi}{2},$ és számold ki az 1. tiltott sáv szélességét $E_0=\frac{\hbar^2(\pi/a)^2}{2m}$ egységben.</b>
      <br><i>1. lépés (1. sáv teteje):</i> a 131. lap szerint minden $P$-re pontosan $Ka=\pi,$ vagyis $\varepsilon_{1,\max}=1{,}000\,E_0.$
      <br><i>2. lépés (2. sáv alja):</i> keressük azt a $Ka\in(\pi,2\pi)$ gyököt, ahol $f(Ka)=-1.$ Próbáljuk ki $Ka=\frac{3\pi}{2}$-t:
      <br>$\frac{3\pi/2}{3\pi/2}\sin\left(\frac{3\pi}{2}\right)+\cos\left(\frac{3\pi}{2}\right)=1\cdot(-1)+0=-1.$
      <br>Ez pontosan teljesül. Így $\varepsilon_{2,\min}=\left(\frac{3/2}{1}\right)^2 E_0=2{,}250\,E_0.$
      <br><i>3. lépés (1. tiltott rés és 1. sáv alja):</i> a tiltott sáv pontosan $E_g=(2{,}250-1{,}000)E_0=1{,}250\,E_0.$ Numerikusan az 1. sáv alja $Ka\approx 0{,}716\,\pi$ ($\varepsilon_{1,\min}\approx 0{,}513\,E_0$), tehát az 1. sáv szélessége $0{,}487\,E_0.$</li>
    <li><b>Határozd meg az 1. sáv legalacsonyabb energiáját nagyon gyenge gátaknál ($P\ll 1$).</b>
      <br><i>Megoldás:</i> kis $x=Ka$-ra $\sin x/x\approx 1$ és $\cos x\approx 1-\frac{x^2}{2}.$ A $f(x)=+1$ feltétel $P+1-\frac{x^2}{2}=1\implies x^2\approx 2P,$ tehát $\varepsilon_{1,\min}\approx\frac{\hbar^2}{m a^2}P=\frac{U_0 b}{a}$ (pontosan a potenciál térbeli átlagértéke).</li>
  </ol>
  <span class="folio">132</span>
</section>

<section class="pg chap" data-name="6-4 · A központi egyenlet">
  <p class="kicker">6-4, általános periodikus potenciál</p>
  <h2>A központi egyenlet a Fourier-térben</h2>
  <p class="dropcap">Hogyan oldjuk meg a Schrödinger-egyenletet egy tetszőleges 1D vagy 3D kristályban? Használjuk a 2. fejezet Fourier-nyelvét (30. lap). Mivel $U(x)$ periodikus, felírható $U(x)=\sum_G U_G\,e^{iGx}$ alakban (ahol $G$ a reciprokrács vektorai). Írjuk fel a hullámfüggvényt is síkhullámok összegeként: $\psi(x)=\sum_k C(k)\,e^{ikx}.$</p>
  <p>Helyettesítsük be mindkettőt a $-\frac{\hbar^2}{2m}\psi''+U(x)\psi=\varepsilon\psi$ egyenletbe, és gyűjtsük össze az $e^{ikx}$ együtthatóit (jelölje $\lambda_k=\frac{\hbar^2 k^2}{2m}$ a szabad elektron energiáját):</p>
  <div class="formula">$$\left(\lambda_k-\varepsilon\right)C(k)+\sum_G U_G\,C(k-G)=0$$</div>
  <p>Ez a szilárdtestfizika híres <b>központi egyenlete</b>. Két hatalmas következménye van:</p>
  <ol class="steps">
    <li><b>Csak $\mathbf G$-vel eltolt komponensek csatolódnak:</b> egy adott $k$ együtthatója kizárólag a $k-G, k-2G,\dots$ hullámszámokkal keveredik. Így $\psi_k(x)=\sum_G C(k-G)e^{i(k-G)x}=e^{ikx}\sum_G C(k-G)e^{-iGx}$: ez egy csapásra újra igazolja a <b>Bloch-tételt</b>.</li>
    <li><b>Mikor nagy a keveredés?</b> Az egyenletből $C(k)=\frac{1}{\varepsilon-\lambda_k}\sum_G U_G C(k-G).$ Ha $\lambda_k$ messze van $\lambda_{k-G}$-től, a keveredés elhanyagolható. Ha viszont $\lambda_k\approx\lambda_{k-G}$ (azaz a Brillouin-zóna határán, $k\approx G/2$), a nevező majdnem nulla, és a két hullám teljes erővel összekeveredik.</li>
  </ol>
  <span class="folio">133</span>
</section>

<section class="pg chap" data-name="6-4 · A 2×2-es zónahatári megoldás és effektív tömeg">
  <p class="kicker">6-4, görbület a sávszélen</p>
  <h2>A $2\times 2$-es megoldás és az effektív tömeg születése</h2>
  <p class="dropcap">A $k=\frac{1}{2}G=\frac{\pi}{a}$ zónahatár közelében csak két domináns komponens marad a központi egyenletben: $C(k)$ és $C(k-G).$ Így egyetlen $2\times 2$-es mátrixegyenletet kapunk ($U=U_G$ valós):</p>
  <div class="formula">$$\begin{pmatrix}\lambda_k-\varepsilon & U \\ U & \lambda_{k-G}-\varepsilon\end{pmatrix}\begin{pmatrix}C(k)\\ C(k-G)\end{pmatrix}=0$$</div>
  <figure class="fig">${effTomegAbra}<figcaption>A zónahatárnál az alsó sáv lefelé hajlik ($m^*\lt 0$), a felső felfelé ($m^*\gt 0$): minél keskenyebb a tiltott sáv, annál élesebb a görbület és annál kisebb $|m^*|$.</figcaption></figure>
  <p>A determinánst nullává téve megkapjuk a két sáv pontos alakját a zónahatár környezetében ($\delta k=k-\frac{1}{2}G$, $E_0=\frac{\hbar^2(G/2)^2}{2m}$, $\delta E=\frac{\hbar^2\delta k^2}{2m}$):</p>
  <div class="formula">$$\varepsilon_\pm(\delta k)=E_0+\delta E\pm\sqrt{4E_0\,\delta E+U^2}$$</div>
  <p><b>Sorfejtés nagyon kicsi $\delta k$-ra ($\delta E\ll U^2/4E_0$):</b> $\sqrt{U^2+4E_0\delta E}\approx |U|+\frac{2E_0}{|U|}\delta E,$ tehát:</p>
  <div class="formula">$$\varepsilon_\pm(\delta k)\approx (E_0\pm |U|)+\frac{\hbar^2\delta k^2}{2m}\left(1\pm\frac{2E_0}{|U|}\right)$$</div>
  <p>Mivel a görbületből definiált <b>effektív tömeg</b> $\frac{1}{m^*}=\frac{1}{\hbar^2}\frac{d^2\varepsilon}{dk^2},$ a sávszélen $\frac{m^*_\pm}{m}=\left(1\pm\frac{2E_0}{|U|}\right)^{-1}.$ Kicsi $|U|$ (keskeny rés) esetén $|m^*|\ll m,$ és az alsó sáv tetején $m^*_-\lt 0$ (ebből születik a 7. fejezet pozitív töltésű <i>lyuka</i>).</p>
  <span class="folio">134</span>
</section>

<section class="pg chap" data-name="6-4 · Kidolgozott feladatok">
  <p class="kicker">6-4, kidolgozott feladatok</p>
  <h2>Effektív tömeg a sávszélen és üres SC rács</h2>
  <ol class="steps">
    <li><b>A 126. lap 1D kristályára ($a=3{,}00\;\text{\AA},$ $E_0=4{,}18\;\text{eV},$ $|U_1|=0{,}50\;\text{eV}$) számold ki az elektron $m^*_+/m$ effektív tömegét a 2. sáv alján és az $m^*_-/m$ effektív tömegét az 1. sáv tetején.</b>
      <br><i>1. lépés (arány):</i> $\frac{2E_0}{|U_1|}=\frac{2\cdot 4{,}178}{0{,}50}=16{,}71.$
      <br><i>2. lépés (2. sáv alja):</i> $\frac{m^*_+}{m}=\frac{1}{1+16{,}71}=\frac{1}{17{,}71}\approx +0{,}0565.$ Az elektron a sáv alján közel tizennyolcszor „könnyebben” gyorsul, mint vákuumban (valódi félvezetőkben, például $\text{GaAs}$-ban is $m^*\approx 0{,}067\,m$).
      <br><i>3. lépés (1. sáv teteje):</i> $\frac{m^*_-}{m}=\frac{1}{1-16{,}71}=-\frac{1}{15{,}71}\approx -0{,}0636.$ A negatív effektív tömeg azt jelenti, hogy a rács Bragg-visszaverődése erősebben fékezi vissza a hullámot, mint amennyire a külső erő előre tolja.</li>
    <li><b>Egy 3D egyszerű köbös (SC) üres rácsban ($U\to 0$) milyen degenerált szabad elektron sávok találkoznak a $k=(0,0,0)$ pontban az első nem nulla energiánál?</b>
      <br><i>Megoldás:</i> a legkisebb nem nulla reciprokrács-vektorok $\mathbf G=\frac{2\pi}{a}(\pm 1,0,0),$ $(0,\pm 1,0),$ $(0,0,\pm 1),$ összesen <b>6 darab</b> azonos hosszúságú vektor. Mind a 6 energiája $\varepsilon=\frac{\hbar^2(2\pi/a)^2}{2m}=4E_0,$ tehát $6$-szorosan elfajultak (ez az üres rács sávdiagramjának alapja).</li>
  </ol>
  <span class="folio">135</span>
</section>

<section class="pg chap" data-name="6-5 · Hány elektron fér egy sávba?">
  <p class="kicker">6-5, fém, szigetelő és félfém</p>
  <h2>A nagy számolás: pontosan $2N$ elektron egy sávban</h2>
  <p class="dropcap">Most már egyetlen egyszerű összeszámlálással meg tudjuk válaszolni a fejezet nyitókérdését. Hány elektron fér el egyetlen energiasávban egy $N$ primitív elemi cellából álló kristályban?</p>
  <p>A 4. fejezetben láttuk (77. lap), hogy periodikus peremfeltétellel az 1. Brillouin-zónában pontosan <b>$N$ darab</b> megengedett $\mathbf k$-pont van. Mivel a Pauli-elv szerint minden $\mathbf k$-állapotba két ellentétes spinű elektron ($\uparrow, \downarrow$) fér, <b>minden egyes energiasáv pontosan $2N$ elektront tud befogadni</b>.</p>
  <figure class="fig">${femSzigAbra}<figcaption>Egyvegyértékű elemnél az 1. sáv csak félig telik meg (fém). Páros elektronszámnál vagy telített sáv + rés (szigetelő), vagy 3D sávátfedés (fém) adódik.</figcaption></figure>
  <ol class="steps">
    <li><b>Egyvegyértékű elemek (Li, Na, K, Cu, Ag, Au):</b> $1$ atom/primitív cella, $1$ vegyértékelektron $\implies N$ elektron. Ez pontosan <b>félig</b> tölti meg a $2N$ férőhelyes sávot: <i>garantáltan fém</i>.</li>
    <li><b>Gyémánt és szilícium (C, Si, Ge):</b> $4$ vegyértékelektron/atom, ráadásul a gyémántrács primitív cellájában $2$ atom ül (16. lap) $\implies 8$ elektron/cella. Ez hiánytalanul megtölt pontosan $4$ sávot, felettük pedig tiltott sáv nyílik: <i>szigetelő vagy félvezető</i>.</li>
    <li><b>Kétvegyértékű fémek (Be, Mg, Ca, Zn):</b> $2$ elektron/cella pontosan megtöltené az 1. sávot; miért mégis fémek? Mert 3D-ben a 2. sáv alja egy másik kristályirányban mélyebbre nyúlik, mint az 1. sáv teteje: a két sáv <b>átfed</b>, így az elektronok átcsordulnak a 2. sávba, és mindkét sáv részben töltött marad.</li>
  </ol>
  <span class="folio">136</span>
</section>

<section class="pg chap" data-name="6-5 · Miért nem vezet áramot egy telített sáv?">
  <p class="kicker">6-5, szimmetria a k-térben</p>
  <h2>Miért pontosan nulla egy teljesen telt sáv árama?</h2>
  <p class="dropcap">Gyakori kérdés: ha egy teljesen telt sávban $2N$ elektron mozog $10^6\;\text{m/s}$ sebességgel, miért nem folyik belőle semmilyen elektromos áram, még erős külső feszültség rákapcsolásakor sem?</p>
  <ol class="steps">
    <li><b>Tükrözési szimmetria ($\varepsilon(\mathbf k)=\varepsilon(-\mathbf k)$):</b> időtükrözési szimmetria miatt minden $+\mathbf k$ állapothoz tartozik egy azonos energiájú $-\mathbf k$ állapot, amelynek a sebessége pontosan ellentétes ($\mathbf v(-\mathbf k)=-\mathbf v(\mathbf k)$). Egy telített sávban mindkettő foglalt, így az összáram $\sum_{\mathbf k}\mathbf v(\mathbf k)=\mathbf 0.$</li>
    <li><b>Külső elektromos térben:</b> az $\mathbf E$ tér minden elektront eltol $\delta\mathbf k=-e\mathbf E\tau/\hbar$-val. Ami a $+\pi/a$ zónahatáron „kiesik”, a periodicitás miatt pontosan a $-\pi/a$ oldalon „visszajön”. A telített sáv <i>továbbra is teljesen telített marad</i>, az összáram marad nulla (a zóna feletti tiltott sávon a hétköznapi feszültség nem tudja átemelni az elektronokat).</li>
    <li><b>A pozitív Hall-jel titka (híd a 7. fejezethez):</b> ha egy majdnem telített sávból hiányzik néhány elektron a sáv tetején, az egész telt sáv árama nulla lenne, ezért a maradék elektronok árama pontosan <i>mínusz egyszerese</i> a hiányzó elektronokénak. Mivel a sáv tetején $m^*\lt 0$ (134. lap), a két mínuszjel kiüti egymást: a hiány úgy mozog, mint egy $+e$ töltésű, $+|m^*|$ tömegű <b>lyuk</b>. Ez oldja meg az alumínium és a berillium pozitív Hall-együtthatóját.</li>
  </ol>
  <span class="folio">137</span>
</section>

<section class="pg chap" data-name="6-5 · Kidolgozott feladatok">
  <p class="kicker">6-5, kidolgozott feladatok</p>
  <h2>Sávkitöltés és a tiltott sávbeli evaneszcens hullám</h2>
  <ol class="steps">
    <li><b>A konyhasó ($\text{NaCl}$) primitív cellájában egy $\text{Na}$ ($1$ vegyértékelektron) és egy $\text{Cl}$ ($7$ vegyértékelektron) atom van. Fém vagy szigetelő a sávszámlálás szerint? Mi a helyzet a FCC alumíniummal ($1$ atom/primitív cella, $3$ vegyértékelektron)?</b>
      <br><i>1. lépés ($\text{NaCl}$):</i> összesen $1+7=8$ elektron/primitív cella (páros), amely hiánytalanul megtölt $4$ sávot; a nagy ionos potenciál széles tiltott sávot nyit $\implies$ kiváló <b>szigetelő</b> ($E_g\approx 8{,}5\;\text{eV}$).
      <br><i>2. lépés (Al):</i> $3$ elektron/primitív cella (páratlan): $1$ sáv megtelik ($2$ elektron), a maradék $1$ elektron félig tölti a következőt $\implies$ biztosan <b>fém</b> (ráadásul 3D-ben több sáv is átfed, és a 2. zónában lyukzsebek alakulnak ki).</li>
    <li><b>Mi történik, ha egy elektron energiája a tiltott sáv közepébe esik ($\varepsilon=E_0$)? Mutasd meg a 134. lap képletéből, hogy $k$ komplex lesz, és számold ki a lecsengési hosszt a 126. lap kristályára ($a=3{,}00\;\text{\AA},$ $E_0=4{,}18\;\text{eV},$ $|U_1|=0{,}50\;\text{eV}$).</b>
      <br><i>1. lépés (komplex $k$):</i> legyen $k=\frac{\pi}{a}+i\kappa.$ Ekkor $\delta E=-\frac{\hbar^2\kappa^2}{2m}\lt 0.$ A $\varepsilon=E_0$ középponthoz a négyzetgyök alatti kifejezés $4E_0\delta E+U^2=0\implies \frac{\hbar^2\kappa^2}{2m}=\frac{U^2}{4E_0},$ innen $\kappa=\frac{|U|}{2E_0}\frac{\pi}{a}.$
      <br><i>2. lépés (lecsengési hossz):</i> $\ell_{\text{dec}}=\frac{1}{\kappa}=\frac{2E_0}{|U|}\frac{a}{\pi}=\frac{2\cdot 4{,}178}{0{,}50}\cdot\frac{3{,}00}{\pi}\approx 16{,}0\;\text{\AA}$ (mindössze $5{,}3$ rácsállandó alatt $1/e$-edére hal el a hullám: ezért nem tud a tiltott sávbeli elektron behatolni a kristály belsejébe).</li>
  </ol>
  <span class="folio">138</span>
</section>

<section class="pg chap" data-name="6. fejezet · Együttes mélyítés">
  <p class="kicker">6. fejezet, elméleti összekapcsolás</p>
  <h2>Ugyanaz a fizika: röntgen, fonon és elektron</h2>
  <p class="dropcap">Álljunk meg egy pillanatra, és nézzük meg a 2., 4. és 6. fejezet közös mintázatát. Három teljesen különböző jelenség pontosan <i>ugyanannak az egyetlen elvnek</i> a három arca:</p>
  <ol class="steps">
    <li><b>2. fejezet (röntgendiffrakció):</b> a külső röntgenhullám a Brillouin-zóna határán ($\mathbf k\cdot\frac{\mathbf G}{2}=(\frac{G}{2})^2$) Bragg-visszaverődést szenved.</li>
    <li><b>4. fejezet (fononok):</b> a kristály saját atomrezgései a $K=\pm\pi/a$ zónahatáron állóhullámmá válnak ($v_g=0$), és kétatomos bázisnál <i>tiltott frekvenciarés</i> nyílik meg.</li>
    <li><b>6. fejezet (energiasávok):</b> a kristályban terjedő elektronhullám a $k=\pm\pi/a$ zónahatáron állóhullámmá válik ($\psi_+,\psi_-$), és <i>tiltott energiasáv</i> nyílik meg ($E_g=2|U_1|$).</li>
  </ol>
  <p><b>Felületi állapotok (Tamm- és Shockley-állapotok):</b> a 138. lapon látott komplex $k=\frac{\pi}{a}+i\kappa$ evaneszcens megoldások egy végtelen kristályban elszállnának az egyik irányba, ezért ott tiltottak. Egy <i>valódi kristály felületén</i> azonban befelé exponenciálisan lecsengenek, kifelé a vákuumban is lecsengenek: ott tehát létezhetnek a tiltott sáv belsejében is szigorúan a felszínhez kötött elektronállapotok (ezek a modern topologikus szigetelők előfutárai).</p>
  <span class="folio">139</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Átlátszóság és fotonikus kristályok">
  <p class="kicker">tudományos kitérő, optika és sávrés</p>
  <h2>Miért átlátszó a gyémánt, és miért fémfényű a szilícium?</h2>
  <p class="dropcap">A tiltott sáv szélessége közvetlenül látható szabad szemmel is: megmondja, hogy egy kristály <b>elnyeli vagy átengedi</b> a látható fényt.</p>
  <p>A látható fény fotonjainak energiája $E_{\text{fot}}=hc/\lambda\approx 1{,}7\text{–}3{,}1\;\text{eV}$ ($730\text{–}400\;\text{nm}$). Egy szigetelő vagy félvezető csak akkor tud elnyelni egy fotont, ha az át tud lökni egy elektront a telített vegyértéksávból a tiltott sávon át az üres vezetési sávba ($E_{\text{fot}}\ge E_g$):</p>
  <ol class="steps">
    <li><b>Gyémánt ($E_g\approx 5{,}5\;\text{eV}$):</b> elnyelési határa $\lambda=hc/E_g\approx 225\;\text{nm}$ (mély ultraibolya). Egyetlen látható foton sem elég erős, hogy átugorja az $5{,}5\;\text{eV}$-os rést, ezért a tiszta gyémánt (és a kvarc, $E_g\approx 9\;\text{eV}$) kristálytiszta, <i>átlátszó</i>.</li>
    <li><b>Szilícium ($E_g\approx 1{,}12\;\text{eV}$):</b> elnyelési határa $1107\;\text{nm}$ (közeli infravörös). A teljes látható spektrum fotonjai elnyelődnek benne, ezért a szilícium-ostya sötét, fémfényű és átlátszatlan (az infravörös kamerák lencséi viszont éppen szilíciumból készülnek, mert $1{,}2\;\mu\text{m}$ felett átlátszó).</li>
    <li><b>Fotonikus kristályok és pillangószárnyak:</b> ugyanez a Kronig–Penney-mechanizmus fényhullámokra is működik, ha $a\sim 300\;\text{nm}$ periódussal váltogatunk két törésmutatót: tiltott <i>optikai sáv</i> nyílik, amely $100\%$-osan visszaver egy adott színt (így készülnek a lézertükrök, és így ragyognak a trópusi Morpho-pillangók szárnyai pigment nélkül).</li>
  </ol>
  <span class="folio">140</span>
</section>

<section class="pg chap" data-name="6. fejezet · Összekötő feladat">
  <p class="kicker">6. fejezet, összekötő feladat</p>
  <h2>Egy 1D kristály teljes sávszerkezete négy szemmel</h2>
  <p class="dropcap">Vizsgáljunk egy 1D kristályt $a=3{,}50\;\text{\AA}$ rácsállandóval és $|U_1|=0{,}60\;\text{eV}$ első Fourier-potenciállal. Határozzuk meg az elektronikus, optikai és kvantummechanikai viselkedését négy lépésben.</p>
  <ol class="steps">
    <li><b>Sávhatárok és tiltott sáv (124–126. lap).</b> A zónahatári szabad elektron energia $E_0=\frac{\hbar^2(\pi/a)^2}{2m}\approx 3{,}07\;\text{eV}.$ A tiltott sáv $E_g=2|U_1|=1{,}20\;\text{eV}.$ Az 1. megengedett sáv $[0;\;2{,}47\;\text{eV}],$ a 2. sáv pedig $3{,}67\;\text{eV}$-nál indul.</li>
    <li><b>Fém vagy félvezető? (136. lap).</b> Ha atomonként $1$ vegyértékelektron van, az 1. sáv félig telik meg ($E_F\approx 0{,}77\;\text{eV}$) $\implies$ <b>fém</b>. Ha atomonként $2$ vegyértékelektron van, az 1. sáv pontosan megtelik, felette $1{,}20\;\text{eV}$ tiltott sáv van $\implies$ <b>félvezető</b>.</li>
    <li><b>Effektív tömegek a sávszéleken (134–135. lap).</b> $\frac{2E_0}{|U_1|}=\frac{6{,}14}{0{,}60}=10{,}23.$ Így a 2. sáv alján $m^*_+/m=(1+10{,}23)^{-1}\approx +0{,}089,$ az 1. sáv tetején pedig $m^*_-/m=(1-10{,}23)^{-1}\approx -0{,}108$ (lyuk effektív tömege $+0{,}108\,m$).</li>
    <li><b>Optikai határ és alagutazási hossz (138., 140. lap).</b> Az elnyelési határhullámhossz $\lambda=hc/E_g=1240/1{,}20\approx 1033\;\text{nm}$ (közeli infravörös). A rés közepén az evaneszcens lecsengési hossz $\ell_{\text{dec}}=\frac{2E_0}{|U_1|}\frac{a}{\pi}\approx 11{,}4\;\text{\AA}$ ($3{,}3$ rácsállandó).</li>
  </ol>
  <span class="folio">141</span>
</section>

<section class="pg chap" data-name="6. fejezet · Függelék: a szoros kötés közelítése">
  <p class="kicker">6. fejezet, a másik véglet</p>
  <h2>Szoros kötés (tight-binding): sávok elszigetelt atomokból</h2>
  <p class="dropcap">Ebben a fejezetben a szabad elektronok felől közelítettük meg a sávokat. Ugyanezt megtehetjük a másik irányból is: induljunk el $N$ távoli, azonos atomtól, amelyek mindegyikén ugyanaz az $E_a$ atomi energiaszint ül.</p>
  <p>Amikor az atomokat $a$ távolságra közelítjük egymáshoz, a szomszédos atompályák $\phi(x-sa)$ hullámfüggvényei kissé átfednek. A két szomszéd közötti ugrási (alagutazási) amplitúdót jelölje $-t$ ($t\gt 0$). Egy Bloch-összeggel ($\psi_k(x)=\sum_s e^{iksa}\phi(x-sa)$) kiszámolva a várható energiát, azonnal megkapjuk a <b>szoros kötés diszperzióját</b>:</p>
  <div class="formula">$$\varepsilon(k)=E_a-2t\cos(ka)$$</div>
  <ol class="steps">
    <li><b>Sávszélesség:</b> $\varepsilon(k)$ az $E_a-2t$ aljától ($k=0$) az $E_a+2t$ tetejéig ($k=\pm\pi/a$) fut, teljes szélessége tehát pontosan $W=4t$ (3D köbös rácsban $12t$). Minél nagyobb az atompályák átfedése ($t$), annál szélesebb a sáv.</li>
    <li><b>Effektív tömeg:</b> kis $k$-ra $\cos(ka)\approx 1-\frac{k^2 a^2}{2},$ tehát $\varepsilon(k)\approx (E_a-2t)+ta^2 k^2,$ innen $m^*=\frac{\hbar^2}{2ta^2}.$ Keskeny $d$- és $f$-sávokban (kicsi $t$) az effektív tömeg hatalmas: ez magyarázza a 107. lapon látott nagy $\gamma$-t az átmenetifémekben.</li>
  </ol>
  <span class="folio">142</span>
</section>

<section class="pg chap" data-name="6. fejezet · Összegzés">
  <p class="kicker">6. fejezet, összegzés</p>
  <h2>Az energiasávok eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben bekapcsoltuk a kristályrács periodikus potenciálját, és megértettük a fémek, félvezetők és szigetelők közötti alapvető különbséget.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td><b>Bloch-tétel</b></td><td>$\psi_{\mathbf k}=u_{\mathbf k}(\mathbf r)e^{i\mathbf k\cdot\mathbf r}$</td><td>rácsperiodikus $u_{\mathbf k}$</td></tr>
      <tr><td><b>Tiltott sáv</b></td><td>$E_g=2|U_G|$</td><td>Bragg-állóhullámok</td></tr>
      <tr><td><b>Kronig–Penney</b></td><td>$(P/Ka)\sin Ka+\cos Ka=\cos ka$</td><td>$|\text{LHS}|\le 1$: sávok</td></tr>
      <tr><td><b>Központi egy.</b></td><td>$(\lambda_k-\varepsilon)C_k+\sum_G U_G C_{k-G}=0$</td><td>$\mathbf G$-vel csatolt $k$-k</td></tr>
      <tr><td><b>Effektív tömeg</b></td><td>$m^*=\hbar^2/(d^2\varepsilon/dk^2)$</td><td>sávtetőn $m^*\lt 0$</td></tr>
      <tr><td><b>Sávkapacitás</b></td><td>$2N$ elektron / sáv</td><td>páratlan $Z$: fém</td></tr>
      <tr><td><b>Optikai határ</b></td><td>$\lambda_{\text{abs}}=hc/E_g$</td><td>$E_g\gt 3{,}1\;\text{eV}$: átlátszó</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> Most már megvan a sávrés és a sávszéli effektív tömeg. A 7. fejezetben ráközelítünk a modern technika alapköveire, a <i>félvezető kristályokra</i>: hogyan mozognak az elektronok és lyukak, mit csinál az adalékolás ($n$- és $p$-típus), és hogyan működik a $p\text{–}n$ átmenet?</p>
  <span class="folio">143</span>
</section>

<section class="pg chap" data-name="6. fejezet · Feladatbank">
  <p class="kicker">6. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Sávszélek $a=4{,}00\;\text{\AA}$-re.</b> Egy 1D kristály rácsállandója $a=4{,}00\;\text{\AA},$ $|U_1|=0{,}40\;\text{eV}.$ Számold ki $E_0$-t és az 1. tiltott sáv alsó és felső határát.
      <br><i>Ellenőrzés:</i> $E_0=2{,}35\;\text{eV},$ így $E_-=1{,}95\;\text{eV},$ $E_+=2{,}75\;\text{eV}$ ($E_g=0{,}80\;\text{eV}$).</li>
    <li><b>GaAs optikai határa.</b> A gallium-arzenid ($\text{GaAs}$) tiltott sávja $E_g=1{,}42\;\text{eV}.$ Mekkora hullámhossznál kezd elnyelni (és milyen színű fényt bocsát ki egy GaAs LED)?
      <br><i>Ellenőrzés:</i> $\lambda=1240/1{,}42\approx 873\;\text{nm}$ (közeli infravörös, pl. távirányítók).</li>
    <li><b>Kronig–Penney sávtető.</b> Igazold, hogy $Ka=2\pi$-nél a $\frac{P}{Ka}\sin(Ka)+\cos(Ka)=\cos(ka)$ egyenlet bármely $P\gt 0$ esetén teljesül, és melyik $k$-hoz tartozik.
      <br><i>Ellenőrzés:</i> $\sin(2\pi)=0,$ $\cos(2\pi)=+1=\cos(0),$ tehát a 2. sáv teteje mindig $k=0$-nál van ($\varepsilon=4E_0$).</li>
    <li><b>Telített sáv és $1$ hiány.</b> Egy $N=10^{22}$ cellás 1D kristályban hány elektron fér az 1. sávba, és miért lesz fém, ha egyetlen atomból $2$ helyett $1{,}99$ elektron jut a sávba?
      <br><i>Ellenőrzés:</i> $2\times 10^{22}$ elektron fér bele; $1{,}99N$ elektron $0{,}01N$ üres helyet (lyukat) hagy a sáv tetején, amely szabadon mozoghat.</li>
    <li><b>Gyenge gát ($P=0{,}1$).</b> A 132. lap közelítése szerint mekkora $Ka$ értéknél kezdődik az 1. sáv $P=0{,}1$-nél?
      <br><i>Ellenőrzés:</i> $(Ka)^2\approx 2P=0{,}20$ $\implies Ka\approx 0{,}447\;\text{rad}$ (pontos numerikus érték: $0{,}444$).</li>
  </ol>
  <span class="folio">144</span>
</section>

<section class="pg chap" data-name="Kísérlet · Kronig–Penney és energiasávok (útmutató)">
  <p class="kicker">6. fejezet, interaktív kísérlet</p>
  <h2>Nyisd ki és zárd be a tiltott sávokat</h2>
  <p class="dropcap">A szemközti labor élőben oldja meg a 130. lap Kronig–Penney-egyenletét. Balra a $\frac{P}{Ka}\sin(Ka)+\cos(Ka)$ görbe látszik: az arany szakaszok a $[-1,+1]$ sávon belüli <b>megengedett energiasávok</b>, a vörös kilengések pedig a <b>tiltott sávok</b>.</p>
  <p>Jobbra az ebből kiszámolt 1. és 2. energiasáv $\varepsilon(k)/E_0$ görbéje látszik a cián $E_F$ Fermi-szinttel, amelyet az egy elemi cellára jutó $Z$ elektronszám állít be.</p>
  <ol class="steps">
    <li><b>Szabad elektronból szigetelő:</b> kattints a <i>Szabad ($P=0$)</i> gombra, majd húzd felfelé a <i>potenciál $P$</i> csúszkát $0$-tól $8$-ig ($Z=2{,}0$ mellett). Figyeld meg, ahogy a folytonos parabola szétnyílik a $\pm\pi/a$ zónahatáron, a vörös tiltott sáv kiszélesedik, és a jelleg <i>fémből szigetelővé</i> vált.</li>
    <li><b>Kittel 5. ábrája:</b> kattints a <i>Kittel ($3\pi/2$)</i> gombra: az 1. rés pontosan $1{,}25\,E_0,$ az 1. sáv szélessége $0{,}49\,E_0$ (132. lap).</li>
    <li><b>Redukált vs. kiterjesztett zóna:</b> válts a két nézet között, és nézd meg, hogyan hajtódik be a 2. sáv a $[-\pi/a,+\pi/a]$ zónába.</li>
    <li><b>Elektronszám ($Z$):</b> állítsd $Z$-t $1{,}0$-re (alkálifém: félig telt 1. sáv), majd $2{,}0$-re (telített 1. sáv + rés) és $2{,}8$-ra (fém a 2. sávban).</li>
  </ol>
  <span class="folio">145</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Kronig–Penney és energiasávok">
  <div class="demo-head"><h3>Kronig–Penney és energiasávok</h3><span>Tiltott sávok és Fermi-szint</span></div>
  <div class="demo" data-demo="kittel-f">
    <div class="dcv"><canvas aria-label="Balra a Kronig-Penney függvény a [-1,+1] megengedett sávval, jobbra a kiszámolt E(k) energiasávok és a Fermi-szint"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Zónaséma és előbeállítás">
        <button class="chip on" type="button" data-view="red">Redukált</button>
        <button class="chip" type="button" data-view="ext">Kiterjesztett</button>
        <button class="chip" type="button" data-pre="free">Szabad (P=0)</button>
        <button class="chip" type="button" data-pre="kittel">Kittel (3π/2)</button>
      </div>
      <div class="rowc"><label for="kt6-p">potenciál P</label><input id="kt6-p" type="range" data-k="pp" min="0.0" max="10.0" step="0.1" value="4.7"><span class="val" data-v="pp">4,7</span></div>
      <div class="rowc"><label for="kt6-z">elektron/cella Z</label><input id="kt6-z" type="range" data-k="zz" min="0.5" max="3.5" step="0.1" value="2.0"><span class="val" data-v="zz">2,0</span></div>
      <div class="readout"><span>1. rés: <b data-gap>—</b></span><span>1. sáv: <b data-bw>—</b></span><span>E_F: <b data-ef>—</b></span><span>jelleg: <b data-tip>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Balra arany a megengedett [-1,+1] szakasz, vörös a tiltott rés; jobbra az E(k) sávok és a cián Fermi-szint.</p>
  <span class="folio">146</span>
</section>
`,6);
}
