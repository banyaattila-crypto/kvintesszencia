'use strict';
/* VII. kötet (Kittel), 4. fejezet: Fononok – rácsrezgések és hőtani tulajdonságok (75–98. lap) */
{
const {V,A,K,vonal,doboz}=ABRA;
const SZ='stroke-dasharray:4 3';
const colHex=c=>c===V?'#8c1d1d':c===A?'#856022':'#2a2218';
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Fonon és hőtani tulajdonság ábra">${doboz(8,w-16,4,h-8)}${body}</svg>`;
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

/* 75. lap: Egyatomos 1D atomlánc rugókkal (u_{s-1}, u_s, u_{s+1}) */
const lanc1D=(()=>{
 const y=64,xs=[82,162,242,322,402],us=[-10,8,14,-6,-12];
 let b=fc(22,16,'EGYATOMOS 1D LÁNC: M · ü_s = C (u_{s+1} + u_{s−1} − 2 u_s)');
 b+=vonal('M38 64H436',K,1.0,SZ);
 for(let i=0;i<xs.length;i++){
  const x0=xs[i],x1=x0+us[i];
  b+=vonal(`M${x0} ${y-18}V${y+18}`,K,0.9,SZ);
  if(i<xs.length-1){
   const nx=xs[i+1]+us[i+1];
   /* cikk-cakk rugó */
   let sp=`M${x1+8} ${y}`;
   for(let k=1;k<=5;k++){
    const sx=x1+8+(nx-x1-16)*k/6,sy=y+(k%2?5:-5);
    sp+=`L${sx.toFixed(1)} ${sy.toFixed(1)}`;
   }
   sp+=`L${nx-8} ${y}`;
   b+=`<path d="${sp}" style="stroke:#856022;stroke-width:1.4;fill:none"/>`;
  }
  b+=`<circle cx="${x1}" cy="${y}" r="8" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.8"/>`;
  b+=ft(x0,y+30,`s${i===2?'':(i<2?`−${2-i}`:`+${i-2}`)}`,'middle');
 }
 b+=nyil(xs[2],y-22,xs[2]+us[2],y-22,V,1.7)+fl(xs[2]+7,y-27,'u_s','middle');
 b+=vonal(`M${xs[0]} ${y+42}H${xs[1]}`,A,1.2)+ft((xs[0]+xs[1])/2,y+53,'a','middle');
 b+=ft(285,116,'egyensúlyi helyek: szaggatott; elmozdulás: u_s','middle');
 return svg(468,128,b);
})();

/* 76. lap: Egyatomos diszperzió omega(K) = omega_max |sin(Ka/2)| és 1. Brillouin-zóna */
const disp1D=(()=>{
 const cx=234,y0=114,w=160,h=76;
 let p='',pExt='';
 for(let i=-120;i<=120;i++){
  const f=i/80; /* f = K / (pi/a), -1.5..+1.5 */
  const x=cx+f*(w*0.66),y=y0-Math.abs(Math.sin(f*Math.PI/2))*h;
  if(Math.abs(f)<=1.001)p+=(p?'L':'M')+`${x.toFixed(1)} ${y.toFixed(1)}`;
  pExt+=(pExt?'L':'M')+`${x.toFixed(1)} ${y.toFixed(1)}`;
 }
 const zb=w*0.66;
 return svg(468,144,
  fc(22,16,'EGYATOMOS DISZPERZIÓ: ω(K) = √(4C/M) |sin(Ka/2)|')
 +`<rect x="${(cx-zb).toFixed(1)}" y="28" width="${(2*zb).toFixed(1)}" height="${(y0-28).toFixed(1)}" style="fill:rgba(133,96,34,.08)"/>`
 +vonal(`M46 ${y0}H422M${cx} 24V${y0+8}`,K,1.1)
 +vonal(`M${(cx-zb).toFixed(1)} 28V${y0}M${(cx+zb).toFixed(1)} 28V${y0}`,A,1.3,SZ)
 /* hosszúhullámú érintő ω = v K */
 +vonal(`M${cx} ${y0}L${(cx+zb*0.64).toFixed(1)} ${(y0-h).toFixed(1)}`,A,1.4,SZ)
 +`<path d="${pExt}" style="stroke:#2a2218;stroke-width:1.1;stroke-dasharray:3 3;fill:none;opacity:.55"/>`
 +`<path d="${p}" style="stroke:#8c1d1d;stroke-width:2.4;fill:none"/>`
 +ft(cx-zb,y0+14,'−π/a','middle')+ft(cx,y0+14,'0','middle')+ft(cx+zb,y0+14,'+π/a','middle')
 +fl(cx+18,62,'ω = v K')
 +ft(cx+zb+10,44,'v_g = 0')+ft(cx+zb+10,56,'állóhullám')
 +ft(cx,136,'1. Brillouin-zóna: minden fizikai rezgés itt benne van','middle'));
})();

/* 79. lap: Kétatomos diszperzió (akusztikus + optikai ág és tiltott rés) */
const disp2D=(()=>{
 const x0=74,x1=264,y0=122,y1=30;
 const M1=2.5,M2=1.0,wMax=Math.sqrt(2*(1/M1+1/M2));
 const tx=f=>x0+f*(x1-x0),ty=om=>y0-(om/(wMax*1.06))*(y0-y1);
 let pAc='',pOp='';
 for(let i=0;i<=80;i++){
  const f=i/80,s=Math.sin(f*Math.PI/2),b=1/M1+1/M2,d=Math.sqrt(Math.max(0,b*b-4*s*s/(M1*M2)));
  pAc+=(i?'L':'M')+`${tx(f).toFixed(1)} ${ty(Math.sqrt(b-d)).toFixed(1)}`;
  pOp+=(i?'L':'M')+`${tx(f).toFixed(1)} ${ty(Math.sqrt(b+d)).toFixed(1)}`;
 }
 const yAcTop=ty(Math.sqrt(2/M1)),yOpBot=ty(Math.sqrt(2/M2));
 /* jobb oldal: akusztikus (azonos fázis) vs optikai (ellenfázis) */
 const rx=294;
 const b2=fc(rx,16,'MOZGÁSKÉP (K ≈ 0)')
  +ft(rx,42,'OPTIKAI (ellenfázis):')
  +pont(rx+28,58,6,A)+nyil(rx+28,58,rx+50,58,A,1.7)
  +pont(rx+98,58,4.2,V)+nyil(rx+98,58,rx+74,58,V,1.7)
  +ft(rx,88,'AKUSZTIKUS (azonos fázis):')
  +pont(rx+28,104,6,A)+nyil(rx+28,104,rx+52,104,A,1.7)
  +pont(rx+84,104,4.2,V)+nyil(rx+84,104,rx+108,104,V,1.7);
 return svg(468,144,
  fc(22,16,'KÉTATOMOS LÁNC (M₁ > M₂)')
 +`<rect x="${x0}" y="${yOpBot.toFixed(1)}" width="${x1-x0}" height="${(yAcTop-yOpBot).toFixed(1)}" style="fill:rgba(140,29,29,.10)"/>`
 +vonal(`M${x0} ${y0}H${x1}M${x0} ${y1}V${y0}`,K,1.1)
 +vonal(`M${x1} ${y1}V${y0}`,A,1.2,SZ)
 +`<path d="${pAc}" style="stroke:#856022;stroke-width:2.3;fill:none"/>`
 +`<path d="${pOp}" style="stroke:#8c1d1d;stroke-width:2.3;fill:none"/>`
 +fl(x0+106,y1+10,'optikai ág')
 +fl(x0+74,y0-10,'akusztikus ág')
 +ft((x0+x1)/2,(yAcTop+yOpBot)/2+3,'tiltott rés','middle')
 +ft(x0,y0+13,'0','middle')+ft(x1,y0+13,'π/a','middle')
 +ft(x0-6,yAcTop+3,'√(2C/M₁)','end')+ft(x0-6,yOpBot+3,'√(2C/M₂)','end')
 +b2);
})();

/* 81. lap: Rugalmatlan neutronszórás (fonon keltése) */
const neutronAbra=(()=>{
 return svg(468,128,
  fc(22,16,'RUGALMATLAN NEUTRONSZÓRÁS: k′ = k − K + G')
 +`<rect x="176" y="42" width="104" height="42" rx="5" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.5"/>`
 +ft(228,67,'kristály','middle')
 +nyil(34,63,168,63,K,2.1)+fl(98,53,'beeső neutron (E_i, k)','middle')
 +nyil(286,54,414,38,V,2.1)+fl(352,31,'szórt (E_f, k′)','middle')
 +nyil(286,72,402,84,A,1.8)+fl(350,97,'keltett fonon (ℏω, K)','middle')
 +ft(234,117,'E_i − E_f = ℏω(K)  →  közvetlen ω(K) mérés','middle'));
})();

/* 84. lap: Debye és Einstein fajhőgörbe + Dulong-Petit */
const debyeAbra=(()=>{
 const x0=54,x1=426,y0=120,y1=26;
 const tx=t=>x0+(t/1.8)*(x1-x0),ty=c=>y0-(c/1.12)*(y0-y1);
 function deb(t){
  if(t<=0.01)return 0;
  const xD=1/t;
  if(xD>50)return (4*Math.pow(Math.PI,4)/5)*t*t*t;
  let s=0,N=60,dx=xD/N;
  for(let i=1;i<=N;i++){const x=(i-0.5)*dx,ex=Math.exp(x),d=ex-1;if(isFinite(ex))s+=(x*x*x*x*ex)/(d*d);}
  return Math.min(1,3*t*t*t*s*dx);
 }
 function ein(t){
  if(t<=0.02)return 0;
  const x=0.75/t,ex=Math.exp(x);
  return isFinite(ex)?(x*x*ex)/((ex-1)*(ex-1)):0;
 }
 let pD='',pE='';
 for(let i=0;i<=90;i++){
  const t=1.8*i/90;
  pD+=(i?'L':'M')+`${tx(t).toFixed(1)} ${ty(deb(t)).toFixed(1)}`;
  pE+=(i?'L':'M')+`${tx(t).toFixed(1)} ${ty(ein(t)).toFixed(1)}`;
 }
 return svg(468,144,
  fc(22,16,'DEBYE- ÉS EINSTEIN-FAJHŐ: C_V(T) / (3Nk_B)')
 +vonal(`M${x0} ${y0}H${x1}M${x0} ${y1}V${y0}`,K,1.1)
 +vonal(`M${x0} ${ty(1).toFixed(1)}H${x1}`,K,1.1,SZ)+ft(x1-4,ty(1)-5,'Dulong–Petit: 3Nk_B','end')
 +`<path d="${pE}" style="stroke:#856022;stroke-width:1.6;stroke-dasharray:5 3;fill:none"/>`
 +`<path d="${pD}" style="stroke:#8c1d1d;stroke-width:2.4;fill:none"/>`
 +pont(tx(300/2230),ty(deb(300/2230)),3.4,V)+ft(tx(300/2230)+6,ty(deb(300/2230))+8,'C (300 K)')
 +pont(tx(300/645),ty(deb(300/645)),3.4,V)+ft(tx(300/645)+8,ty(deb(300/645))+12,'Si (300 K)')
 +pont(tx(300/343),ty(deb(300/343)),3.4,V)+ft(tx(300/343),ty(deb(300/343))-10,'Cu (300 K)','middle')
 +fl(tx(0.06),ty(0.84),'Debye (~T³)')
 +fl(tx(0.95),ty(0.55),'Einstein (szaggatott)')
 +ft(x0,y0+14,'0','middle')+ft(tx(0.5),y0+14,'0,5 Θ_D','middle')+ft(tx(1.0),y0+14,'1,0 Θ_D','middle')+ft(tx(1.5),y0+14,'1,5 Θ_D','middle')
 +ft(x0-6,ty(1)+3,'1,0','end')+ft(x0-6,ty(0.5)+3,'0,5','end'));
})();

/* 88. lap: Harmonikus vs. anharmonikus potenciál (hőtágulás oka) */
const anharmAbra=(()=>{
 const cx=234,y0=114;
 let pH='',pA='';
 for(let i=-50;i<=65;i++){
  const u=i/50; /* elmozdulás */
  const x=cx+u*110;
  const yh=y0-68*u*u;
  const ya=y0-68*(u*u-0.42*u*u*u+0.08*u*u*u*u);
  if(yh>=26)pH+=(pH?'L':'M')+`${x.toFixed(1)} ${yh.toFixed(1)}`;
  if(ya>=26)pA+=(pA?'L':'M')+`${x.toFixed(1)} ${ya.toFixed(1)}`;
 }
 return svg(468,136,
  fc(22,16,'HŐTÁGULÁS: ASZIMMETRIKUS POTENCIÁLGÖDÖR U(x) = cx² − gx³')
 +vonal(`M${cx} 26V${y0+4}`,K,1.0,SZ)
 +`<path d="${pH}" style="stroke:#2a2218;stroke-width:1.4;stroke-dasharray:4 3;fill:none;opacity:.65"/>`
 +`<path d="${pA}" style="stroke:#8c1d1d;stroke-width:2.3;fill:none"/>`
 /* energiaszintek és középpont-eltolódás */
 +vonal('M162 84H332',A,1.4)+pont(247,84,3.4,A)
 +vonal('M140 56H374',V,1.4)+pont(257,56,3.6,V)
 +fl(262,51,'⟨x⟩ > 0')
 +ft(114,42,'harmonikus','end')+ft(366,42,'anharmonikus')
 +ft(cx,128,'magasabb energián az átlagos távolság jobbra tolódik: hőtágulás','middle'));
})();

/* 89. lap: Normál (N) vs. Umklapp (U) fonon-ütközés az 1. Brillouin-zónában */
const umklappAbra=(()=>{
 /* bal: Normál (zónán belül marad) */
 const cx1=114,cy=76,s=46;
 const b1=fc(24,16,'NORMÁL (N): K₁ + K₂ = K₃')
  +`<rect x="${cx1-s}" y="${cy-s}" width="${2*s}" height="${2*s}" style="fill:rgba(133,96,34,.10);stroke:#856022;stroke-width:1.4"/>`
  +nyil(cx1,cy,cx1+24,cy-18,K,1.8)+fl(cx1+8,cy-16,'K₁')
  +nyil(cx1+24,cy-18,cx1+36,cy+10,A,1.8)+fl(cx1+34,cy-4,'K₂')
  +nyil(cx1,cy,cx1+36,cy+10,V,2.1)+fl(cx1+18,cy+22,'K₃')
  +ft(cx1,136,'impulzus előre marad: nincs hőellenállás','middle');
 /* jobb: Umklapp (kilóg a zónából -> G visszahozza ellenkező irányba!) */
 const cx2=332;
 const b2=fc(248,16,'UMKLAPP (U): K₁ + K₂ = K₃ + G')
  +`<rect x="${cx2-s}" y="${cy-s}" width="${2*s}" height="${2*s}" style="fill:rgba(133,96,34,.10);stroke:#856022;stroke-width:1.4"/>`
  +nyil(cx2,cy,cx2+36,cy-22,K,1.8)+fl(cx2+12,cy-20,'K₁')
  +nyil(cx2+36,cy-22,cx2+66,cy-8,A,1.8)+fl(cx2+54,cy-20,'K₂')
  +nyil(cx2+66,cy-8,cx2-26,cy-8,K,1.4)+fl(cx2+6,cy-1,'−G','middle')
  +nyil(cx2,cy,cx2-26,cy-8,V,2.2)+fl(cx2-30,cy+12,'K₃','end')
  +ft(cx2+14,136,'K₃ visszafordul: ez adja a hőellenállást','middle');
 return svg(468,146,b1+b2);
})();

/* 90. lap: Szigetelő kristály hővezetése kappa(T) */
const kappaAbra=(()=>{
 const x0=54,x1=426,y0=116,y1=28;
 /* sima harang: balra T^3 (fal-szórás), csúcs ~0,22-nél, jobbra 1/T (Umklapp) */
 let pPure='',pImp='';
 for(let i=1;i<=100;i++){
  const t=i/100;
  const x=x0+t*(x1-x0);
  const kP=1/(0.0085/(t*t*t)+5.2*t);
  const kI=1/(0.0085/(t*t*t)+1.35+5.2*t);
  pPure+=(i===1?'M':'L')+`${x.toFixed(1)} ${(y0-kP*136).toFixed(1)}`;
  pImp+=(i===1?'M':'L')+`${x.toFixed(1)} ${(y0-kI*136).toFixed(1)}`;
 }
 return svg(468,140,
  fc(22,16,'SZIGETELŐ KRISTÁLY HŐVEZETÉSE κ(T)')
 +vonal(`M${x0} ${y0}H${x1}M${x0} ${y1}V${y0}`,K,1.1)
 +`<path d="${pImp}" style="stroke:#856022;stroke-width:1.6;stroke-dasharray:5 3;fill:none"/>`
 +`<path d="${pPure}" style="stroke:#8c1d1d;stroke-width:2.4;fill:none"/>`
 +fl(194,44,'tiszta kristály (nagy csúcs)')
 +fl(216,104,'izotóp / szennyezés csökkenti')
 +ft(88,108,'κ ∝ T³','middle')+ft(88,96,'fal-szórás','middle')
 +ft(366,74,'κ ∝ 1/T','middle')+ft(366,62,'Umklapp','middle')
 +ft(240,132,'hőmérséklet T →','middle'));
})();

KV.lapok('kittel',String.raw`
<section class="pg chap" data-name="4. fejezet · Fononok (rácsrezgések és hőtani tulajdonságok)">
  <p class="kicker">4. fejezet, rácsrezgések</p>
  <h2>Mi történik, ha a hang hullámhossza eléri az atomokat?</h2>
  <p class="dropcap">A 3. fejezetben a kristályt folytonos rugalmas közegként kezeltük, és a hangsebesség állandó maradt ($\omega=vK$). Ez tökéletes, amíg a hullámhossz sok ezer atomtávolságnyi. De mi történik, ha $\lambda$ lecsökken egészen a $2a$ rácsállandó közelébe?</p>
  <figure class="fig">${lanc1D}<figcaption>Azonos $M$ tömegű atomok $a$ távolságú lánca, szomszédos atomok között $C$ erőállandójú rugókkal.</figcaption></figure>
  <p><b>Az egyatomos lánc mozgásegyenlete:</b> jelölje $u_s(t)$ az $s$-edik atom (vagy 3D-ben egy egész $(hkl)$ atomsík) elmozdulását az egyensúlyi helyétől. Csak a legközelebbi szomszédok ($s-1$ és $s+1$) Hooke-erejét megtartva az $s$-edik atomra ható eredő erő:</p>
  <div class="formula">$$\begin{aligned}M\,\frac{d^2 u_s}{dt^2}&=C\,(u_{s+1}-u_s)-C\,(u_s-u_{s-1})\\&=C\,(u_{s+1}+u_{s-1}-2u_s)\end{aligned}$$</div>
  <p>Mivel a rendszer minden atomnál azonos (eltolás-invariáns), keressünk $K$ hullámszámú, $\omega$ körfrekvenciájú haladó hullámot: $u_s(t)=u\,e^{i(sKa-\omega t)}.$ Ez azt jelenti, hogy a szomszédos atomok elmozdulása egyszerűen $e^{\pm iKa}$ fázisszorzóval tér el: $u_{s\pm 1}=u_s\,e^{\pm iKa}.$</p>
  <span class="folio">75</span>
</section>

<section class="pg chap" data-name="4-1 · Diszperziós reláció és az 1. Brillouin-zóna">
  <p class="kicker">4-1, egyatomos bázis</p>
  <h2>A diszperziós görbe és a Brillouin-zóna visszatérése</h2>
  <p class="dropcap">Helyettesítsük be $u_s(t)=u\,e^{i(sKa-\omega t)}$-t a 75. lap mozgásegyenletébe. Az idő szerinti kétszeri deriválás $-\omega^2$-et hoz le, a jobb oldalon pedig kiemelhető $u_s$:</p>
  <div class="formula">$$\begin{aligned}-M\omega^2&=C\left(e^{iKa}+e^{-iKa}-2\right)\\&=2C(\cos Ka-1)=-4C\sin^2\left(\frac{Ka}{2}\right)\end{aligned}$$</div>
  <p>Gyököt vonva megkapjuk a diszkrét kristályrács <b>diszperziós relációját</b>:</p>
  <div class="formula">$$\omega(K)=\sqrt{\frac{4C}{M}}\left|\sin\left(\frac{Ka}{2}\right)\right|$$</div>
  <figure class="fig">${disp1D}<figcaption>Kis $K$-nál a görbe egyenes ($\omega=vK$, a 3. fejezet hangja), a $\pm\pi/a$ zónahatáron viszont vízszintessé laposodik.</figcaption></figure>
  <p><b>Miért elég a $K\in[-\pi/a,\;+\pi/a]$ tartomány (1. Brillouin-zóna)?</b> Növeljük meg $K$-t egy $G=2\pi/a$ reciprokrács-vektorral: $K'=K+\frac{2\pi}{a}.$ Ekkor az $s$-edik atom fázisa:</p>
  <p>$e^{i s K' a}=e^{i s K a}\cdot e^{i 2\pi s}=e^{i s K a}\cdot 1,$ mert $s$ egész szám. Az atomok pontosan <i>ugyanúgy mozognak</i>, hiszen két atom között nincs semmi, ami rezeghetne. Minden fizikailag különböző rezgés az <b>első Brillouin-zónában</b> lakik, amelyet a 2. fejezetben már megismertünk.</p>
  <span class="folio">76</span>
</section>

<section class="pg chap" data-name="4-1 · Csoportsebesség és állóhullám a zónahatáron">
  <p class="kicker">4-1, terjedés és visszaverődés</p>
  <h2>Csoportsebesség és Bragg-állóhullám a rácsban</h2>
  <p class="dropcap">A hullámcsomag energiáját nem a $v_p=\omega/K$ fázissebesség, hanem a <b>csoportsebesség</b> viszi tovább:</p>
  <div class="formula">$$v_g=\frac{d\omega}{dK}=a\sqrt{\frac{C}{M}}\,\cos\left(\frac{Ka}{2}\right)$$</div>
  <p>Nézzük meg a két szélső határesetet:</p>
  <ol class="steps">
    <li><b>Hosszú hullámhossz ($Ka\ll 1$):</b> $\sin(Ka/2)\approx Ka/2$ és $\cos(Ka/2)\approx 1.$ Ekkor $\omega=v_s K,$ ahol $v_s=a\sqrt{C/M}$ a hullámhossztól független hangsebesség (ez pontosan a 3. fejezet folytonos rugalmas határa).</li>
    <li><b>A Brillouin-zóna határa ($K=\pm\pi/a$, azaz $\lambda=2a$):</b> itt $\cos(\pi/2)=0,$ tehát <b>$v_g=0$</b>. A hullám nem terjed tovább. Ha beírjuk $K=\pi/a$-t az elmozdulásba: $u_s=u\,e^{is\pi}=(-1)^s u.$ A szomszédos atomok pontosan ellenfázisban rezegnek helyben: ez egy <i>állóhullám</i>. Nem véletlen: $\lambda=2a$ pontosan a $2a\sin 90^\circ=1\cdot\lambda$ Bragg-visszaverődési feltétel (27., 37. lap).</li>
  </ol>
  <p><b>Hány rezgési módusa van egy $N$ atomos kristálynak?</b> Periodikus peremfeltétellel ($u_{s+N}=u_s$) az engedélyezett $K$-értékek $K=\frac{2\pi n}{Na},$ ahol $n$ pontosan $N$ darab értéket vesz fel a $[-\pi/a, +\pi/a]$ zónában. Három dimenzióban minden $K$-hoz 3 polarizáció (1 longitudinális + 2 transzverzális) tartozik, összesen $3N$ független normálmódus.</p>
  <span class="folio">77</span>
</section>

<section class="pg chap" data-name="4-1 · Kidolgozott feladatok">
  <p class="kicker">4-1, kidolgozott feladatok</p>
  <h2>Rézlánc maximális frekvenciája és zónába hajtás</h2>
  <ol class="steps">
    <li><b>Modellezzük a réz $[100]$ irányú longitudinális rezgését egy 1D láncban: atomtávolság $a=2{,}56\;\text{\AA},$ hangsebesség $v_s=4335\;\text{m/s}$ (67. lap), atomtömeg $M=63{,}55\;\text{u}=1{,}055\times 10^{-25}\;\text{kg}.$ Határozd meg a $C$ rugóállandót, a maximális $f_{\max}$ frekvenciát, egy ilyen fonon $\hbar\omega_{\max}$ energiáját és a $K=\pi/(2a)$-hoz tartozó csoportsebességet.</b>
      <br><i>1. lépés (rugóállandó):</i> $v_s=a\sqrt{C/M}\implies C=M(v_s/a)^2=1{,}055\times 10^{-25}\cdot(4335/2{,}56\times 10^{-10})^2\approx 30{,}3\;\text{N/m}.$
      <br><i>2. lépés (maximális frekvencia):</i> $\omega_{\max}=2\sqrt{C/M}=2v_s/a\approx 3{,}39\times 10^{13}\;\text{rad/s},$ tehát $f_{\max}=\omega_{\max}/(2\pi)\approx 5{,}39\;\text{THz}$ (ez a távoli infravörös tartomány).
      <br><i>3. lépés (fononenergia):</i> $\hbar\omega_{\max}=1{,}055\times 10^{-34}\cdot 3{,}39\times 10^{13}\;\text{J}\approx 22{,}3\;\text{meV}$ (éppen szobahőmérsékleti $k_B T\approx 25\;\text{meV}$ nagyságrendű).
      <br><i>4. lépés (csoportsebesség):</i> $K=\pi/(2a)$-nál $v_g=v_s\cos(\pi/4)=4335/\sqrt{2}\approx 3065\;\text{m/s}.$</li>
    <li><b>Egy 1D láncban valaki $K=\frac{3\pi}{2a}$ hullámszámú hullámot ír fel. Melyik 1. Brillouin-zónabeli hullámszám írja le ugyanezt az atommozgást?</b>
      <br><i>Megoldás:</i> vonjunk le egy $G=\frac{2\pi}{a}$ reciprokrács-vektort: $K'=K-\frac{2\pi}{a}=-\frac{\pi}{2a}.$ Mivel $e^{is(3\pi/2)}=e^{-is(\pi/2)},$ a két hullám atomonként azonos, csak a hullám valójában balra (negatív irányba) halad.</li>
  </ol>
  <span class="folio">78</span>
</section>

<section class="pg chap" data-name="4-2 · Kétatomos bázis: akusztikus és optikai ág">
  <p class="kicker">4-2, kétatomos elemi cella</p>
  <h2>Két különböző tömeg: megszületik az optikai ág</h2>
  <p class="dropcap">A legtöbb kristály (NaCl, KBr, Si, gyémánt) primitív cellájában legalább <b>két atom</b> ül. Vegyünk egy 1D láncot váltakozó $M_1$ és $M_2$ tömegekkel ($M_1\gt M_2$), az ismétlődő cella hossza legyen $a$ (a szomszédos atomok távja $a/2$, rugóállandó $C$). Jelölje $u_s$ az $M_1$, $v_s$ az $M_2$ atom elmozdulását az $s$-edik cellában:</p>
  <div class="formula">$$\begin{aligned}M_1\,\ddot u_s&=C\,(v_s+v_{s-1}-2u_s)\\ M_2\,\ddot v_s&=C\,(u_{s+1}+u_s-2v_s)\end{aligned}$$</div>
  <figure class="fig">${disp2D}<figcaption>Két különböző tömegnél a diszperziós görbe két ágra hasad, köztük tiltott frekvenciaréssel.</figcaption></figure>
  <p>Beírva a $u_s=u\,e^{i(sKa-\omega t)},$ $v_s=v\,e^{i(sKa-\omega t)}$ próbahullámot, két lineáris egyenletet kapunk $(u,v)$-re. Ennek csak akkor van nem nulla megoldása, ha a $2\times 2$-es determináns eltűnik:</p>
  <div class="formula">$$\omega_\pm^2(K)=C\left(\frac{1}{M_1}+\frac{1}{M_2}\right)\pm C\sqrt{\left(\frac{1}{M_1}+\frac{1}{M_2}\right)^2-\frac{4\sin^2(Ka/2)}{M_1 M_2}}$$</div>
  <p>A mínusz előjel adja az alsó <b>akusztikus ágat</b> ($\omega\to 0$ ha $K\to 0$), a plusz előjel pedig a felső <b>optikai ágat</b>. 3D-ben egy $p$ atomos primitív bázisnak mindig $3$ akusztikus és $3p-3$ optikai ága van.</p>
  <span class="folio">79</span>
</section>

<section class="pg chap" data-name="4-2 · Tiltott frekvenciarés és mozgásformák">
  <p class="kicker">4-2, a két ág fizikája</p>
  <h2>Miért hívják optikainak, és mi történik a résben?</h2>
  <p class="dropcap">Nézzük meg a 79. lap megoldásának két kitüntetett pontját: a zónaközepet ($K\to 0$) és a zónahatárt ($K=\pi/a$).</p>
  <ol class="steps">
    <li><b>Zónaközép ($K\to 0$, $\sin(Ka/2)\approx 0$):</b>
      <br>– <i>Akusztikus ág:</i> $\omega_-\to 0,$ az amplitúdóarány $u/v\to +1.$ A két atom <b>együtt, azonos fázisban</b> mozog, mint egy közönséges hanghullámban.
      <br>– <i>Optikai ág:</i> $\omega_+(0)=\sqrt{2C\left(\frac{1}{M_1}+\frac{1}{M_2}\right)},$ az amplitúdóarány pedig $\frac{u}{v}=-\frac{M_2}{M_1}.$ A két atom <b>ellenfázisban</b> rezeg úgy, hogy a cella tömegközéppontja egy helyben marad. Ha az egyik ion pozitív, a másik negatív (mint a $\text{NaCl}$-ben), ez az ellenfázisú rezgés erős oszcilláló elektromos dipólust kelt, amely közvetlenül elnyeli az infravörös fényt: innen ered az <i>optikai ág</i> név.</li>
    <li><b>Zónahatár ($K=\pi/a$, $\sin(\pi/2)=1$):</b> a négyzetgyök alatt teljes négyzet alakul ki: $\left(\frac{1}{M_1}-\frac{1}{M_2}\right)^2.$ Így a két frekvencia pontosan szétválik:
      <div class="formula">$$\omega_{\text{ak}}(\pi/a)=\sqrt{\frac{2C}{M_1}},\qquad \omega_{\text{opt}}(\pi/a)=\sqrt{\frac{2C}{M_2}}$$</div>
      Az akusztikus csúcson <i>csak a nehezebb</i> $M_1$ atomok rezegnek (a könnyűek állnak); az optikai alján <i>csak a könnyebb</i> $M_2$ atomok rezegnek. A két frekvencia között <b>tiltott frekvenciarés</b> nyílik: ilyen frekvenciájú hullám nem tud áthaladni a kristályon, hanem exponenciálisan lecseng. Ha $M_1=M_2,$ a rés bezárul.</li>
  </ol>
  <span class="folio">80</span>
</section>

<section class="pg chap" data-name="4-2 · Fononok, kvázi-impulzus és neutronszórás">
  <p class="kicker">4-2, a rácsrezgés kvantálása</p>
  <h2>A fonon és a rugalmatlan neutronszórás</h2>
  <p class="dropcap">A kvantummechanikában egy $\omega$ körfrekvenciájú normálmódus pontosan ugyanúgy viselkedik, mint egy harmonikus oszcillátor: energiája csak diszkrét lépésekben változhat:</p>
  <div class="formula">$$E_n=\left(n+\frac{1}{2}\right)\hbar\omega,\qquad n=0,1,2,\dots$$</div>
  <p>Egyetlen $\hbar\omega$ energiakvantumot <b>fononnak</b> nevezünk (a fény fotonjának kristálybeli párja). A $n$ egész szám azt mondja meg, hány fonon van jelen abban a rezgési módusban.</p>
  <p><b>Kvázi-impulzus ($\hbar\mathbf K$):</b> egy $K\ne 0$ fonon <i>nem</i> hordoz valódi mechanikai impulzust (mivel $\sum u_s=0,$ a kristály tömegközéppontja egy helyben marad). Mégis úgy viselkedik minden ütközésben, mintha $\hbar\mathbf K$ impulzusa lenne, egészen egy tetszőleges $\hbar\mathbf G$ reciprokrács-vektor erejéig.</p>
  <figure class="fig">${neutronAbra}<figcaption>Egy termikus neutron energiája ($36\;\text{meV}$) éppen összemérhető a fononokéval ($5\text{–}40\;\text{meV}$): a szórásból közvetlenül kirajzolható a teljes $\omega(\mathbf K)$ görbe.</figcaption></figure>
  <p><b>Rugalmatlan neutronszórás:</b> a 28. lapon láttuk, hogy a termikus neutron energiája tökéletesen illik a fononokhoz (a röntgenfoton $8000\;\text{eV}$-ja mellett egy $20\;\text{meV}$-es eltérés szinte mérhetetlen). A neutron egy fonon keltésekor vagy elnyelésekor két megmaradási törvényt teljesít:</p>
  <div class="formula">$$\mathbf k+\mathbf G=\mathbf k'\pm\mathbf K,\qquad \frac{\hbar^2 k^2}{2m_n}=\frac{\hbar^2 k'^2}{2m_n}\pm\hbar\omega(\mathbf K)$$</div>
  <span class="folio">81</span>
</section>

<section class="pg chap" data-name="4-2 · Kidolgozott feladatok">
  <p class="kicker">4-2, kidolgozott feladatok</p>
  <h2>KBr tiltott frekvenciarése és neutronszórás</h2>
  <ol class="steps">
    <li><b>A kálium-bromid ($\text{KBr}$) két ionjának tömege $M_{\text{Br}}=79{,}90\;\text{u}$ és $M_{\text{K}}=39{,}10\;\text{u}.$ Ha a $[111]$ irányú zónahatáron az akusztikus ág csúcsa $f_{\text{ak}}(\pi/a)=2{,}80\;\text{THz},$ hol kezdődik az optikai ág a zónahatáron, és mekkora az optikai csúcs $K=0$-nál?</b>
      <br><i>1. lépés (rés-arány):</i> a 80. lap képletéből $\frac{f_{\text{opt}}(\pi/a)}{f_{\text{ak}}(\pi/a)}=\sqrt{\frac{M_1}{M_2}}=\sqrt{\frac{79{,}90}{39{,}10}}\approx 1{,}430.$
      <br><i>2. lépés (optikai alja):</i> $f_{\text{opt}}(\pi/a)=2{,}80\cdot 1{,}430\approx 4{,}00\;\text{THz}.$ A $2{,}80\text{–}4{,}00\;\text{THz}$ sávban tiltott rés nyílik.
      <br><i>3. lépés (optikai csúcs $K=0$-nál):</i> $\frac{f_{\text{opt}}(0)}{f_{\text{ak}}(\pi/a)}=\sqrt{\frac{M_1+M_2}{M_2}}=\sqrt{\frac{119{,}0}{39{,}10}}\approx 1{,}745,$ innen $f_{\text{opt}}(0)=2{,}80\cdot 1{,}745\approx 4{,}89\;\text{THz}.$ (Összehasonlításként a $\text{NaCl}$-ben $M_{\text{Cl}}/M_{\text{Na}}=35{,}45/22{,}99,$ a rés-arány kisebb: $1{,}242.$)</li>
    <li><b>Egy $\lambda=1{,}50\;\text{\AA}$ ($E_i=36{,}4\;\text{meV}$) beeső neutron egyetlen $10{,}0\;\text{meV}$ energiájú fonont kelt a kristályban. Mekkora lesz a szórt neutron energiája és $k_f$ hullámszáma?</b>
      <br><i>1. lépés (energia):</i> $E_f=E_i-\hbar\omega=36{,}4-10{,}0=26{,}4\;\text{meV}.$
      <br><i>2. lépés (hullámszámok):</i> $k_i=\frac{2\pi}{1{,}50}=4{,}19\;\text{\AA}^{-1}.$ Mivel $k\propto\sqrt{E},$ a szórt hullámszám $k_f=4{,}19\sqrt{\frac{26{,}4}{36{,}4}}\approx 3{,}57\;\text{\AA}^{-1}.$ A $\mathbf k-\mathbf k'$ különbségből azonnal kiolvasható a fonon $\mathbf K$ hullámvektora.</li>
  </ol>
  <span class="folio">82</span>
</section>

<section class="pg chap" data-name="4-3 · Dulong–Petit, Planck-eloszlás és állapotsűrűség">
  <p class="kicker">4-3, fonon-fajhő</p>
  <h2>Miért nem érvényes a Dulong–Petit-törvény hidegben?</h2>
  <p class="dropcap">A klasszikus ekvipartíció szerint egy $N$ atomos kristály $3N$ oszcillátorának mindegyike átlagosan $k_B T$ energiát hordoz ($U=3Nk_B T$). Ebből a moláris fajhő állandó lenne: $C_V=3N_A k_B=3R\approx 24{,}94\;\text{J/(mol}\cdot\text{K)}$ (Dulong–Petit-törvény). Szobahőmérsékleten sok fémre ez valóban teljesül, de alacsony hőmérsékleten minden szilárd test fajhője <b>nullához tart</b>, a gyémánté pedig már $300\;\text{K}$-en is mindössze negyedakkora.</p>
  <p><b>A kvantumos magyarázat (Planck-eloszlás):</b> $T$ hőmérsékleten egy $\omega$ frekvenciájú módusban a fononok átlagos száma a Bose–Einstein- (Planck-) eloszlás szerint:</p>
  <div class="formula">$$\langle n(\omega)\rangle=\frac{1}{e^{\hbar\omega/(k_B T)}-1}$$</div>
  <p>Ha $k_B T\ll\hbar\omega,$ a nevező exponenciálisan elszáll: a magas frekvenciájú rezgések <i>befagynak</i>, mert a hőmozgás nem tud egyetlen $\hbar\omega$ kvantumot sem kifizetni.</p>
  <p><b>Állapotsűrűség $D(\omega)$ három dimenzióban:</b> a kristály teljes rezgési energiája $U=\sum_{\mathbf K,p}\langle n\rangle\hbar\omega=\int D(\omega)\langle n(\omega)\rangle\hbar\omega\,d\omega.$ Egy $L^3=V$ térfogatú kockában periodikus peremfeltétellel az engedélyezett $\mathbf K$-pontok $(2\pi/L)^3$ térfogatonként ülnek, így a $\mathbf K$-tér sűrűsége $\frac{V}{(2\pi)^3}.$ Egy $K$ sugarú gömbbe $N(K)=\frac{V}{(2\pi)^3}\cdot\frac{4\pi}{3}K^3$ módus esik egyetlen polarizációra. Lineáris $\omega=vK$ diszperziónál ($K=\omega/v$) deriválva $\omega$ szerint:</p>
  <div class="formula">$$D(\omega)=\frac{dN}{d\omega}=\frac{V\,\omega^2}{2\pi^2 v^3}\qquad (\text{egyetlen polarizációra})$$</div>
  <span class="folio">83</span>
</section>

<section class="pg chap" data-name="4-3 · Az Einstein- és a Debye-modell">
  <p class="kicker">4-3, két klasszikus modell</p>
  <h2>Einstein egyetlen frekvenciája és Debye spektruma</h2>
  <p class="dropcap">Hogyan számoljuk ki az $U(T)$ integrált zárt alakban? Két történelmi közelítés oldotta meg a problémát:</p>
  <figure class="fig">${debyeAbra}<figcaption>Az Einstein-modell (szaggatott) alacsony $T$-n túl gyorsan esik; a Debye-modell (vörös) pontosan kiadja a mért $T^3$-os törvényt.</figcaption></figure>
  <ol class="steps">
    <li><b>Einstein-modell (1907):</b> tegyük fel, hogy mind a $3N$ oszcillátor ugyanazzal a $\omega_E$ frekvenciával rezeg ($D(\omega)=3N\delta(\omega-\omega_E)$, $\Theta_E=\hbar\omega_E/k_B$). Ekkor $U=3N\frac{\hbar\omega_E}{e^{\Theta_E/T}-1},$ amelyet $T$ szerint deriválva:
      <div class="formula">$$C_V^{\text{E}}=3Nk_B\left(\frac{\Theta_E}{T}\right)^2\frac{e^{\Theta_E/T}}{\left(e^{\Theta_E/T}-1\right)^2}$$</div>
      Ez megmagyarázta a gyémánt szobahőmérsékleti esését ($\Theta_E\approx 1320\;\text{K}$), de nagyon hidegben $e^{-\Theta_E/T}$-nel túl gyorsan tűnik el, mert kihagyja a hosszúhullámú hanghullámokat.</li>
    <li><b>Debye-modell (1912):</b> tartsuk meg a pontos $D(\omega)=\frac{3V\omega^2}{2\pi^2 v_s^3}$ hanghullám-állapotsűrűséget (3 polarizációval), és vágjuk el egy $\omega_D$ <b>Debye-frekvenciánál</b> úgy, hogy a módusok összszáma pontosan $3N$ maradjon:
      <div class="formula">$$\int_0^{\omega_D}\frac{3V\omega^2}{2\pi^2 v_s^3}\,d\omega=3N \implies \omega_D=v_s\left(\frac{6\pi^2 N}{V}\right)^{1/3},\qquad \Theta_D=\frac{\hbar\omega_D}{k_B}$$</div></li>
  </ol>
  <span class="folio">84</span>
</section>

<section class="pg chap" data-name="4-3 · A Debye T³-törvény és a Debye-hőmérséklet">
  <p class="kicker">4-3, az alacsony hőmérsékleti törvény</p>
  <h2>A Debye $T^3$-törvény levezetése és jelentése</h2>
  <p class="dropcap">Írjuk be a 84. lap Debye-állapotsűrűségét az $U(T)$ energiaintegrálba, és vezessük be a dimenziótlan $x=\frac{\hbar\omega}{k_B T}$ változót ($x_D=\frac{\Theta_D}{T}$). Kiemelve a $T$-től függő tényezőket:</p>
  <div class="formula">$$U(T)=9Nk_B T\left(\frac{T}{\Theta_D}\right)^3\int_0^{x_D}\frac{x^3}{e^x-1}\,dx$$</div>
  <p><b>Alacsony hőmérséklet ($T\ll\Theta_D$, tehát $x_D\to\infty$):</b> a felső integrálási határ végtelenbe tolható, és az integrál pontos értéke $\int_0^\infty\frac{x^3}{e^x-1}\,dx=\frac{\pi^4}{15}.$ Ekkor $U\propto T^4,$ amelyet $T$ szerint deriválva megkapjuk a híres <b>Debye $T^3$-törvényt</b>:</p>
  <div class="formula">$$C_V=\frac{12\pi^4}{5}\,Nk_B\left(\frac{T}{\Theta_D}\right)^3\approx 234\,Nk_B\left(\frac{T}{\Theta_D}\right)^3$$</div>
  <p><b>Szemléletes kép (miért éppen $T^3$?):</b> $T$ hőmérsékleten csak azok a módusok gerjesztődnek, amelyekre $\hbar v_s K\lesssim k_B T.$ Ezek a $K$-térben egy $K_T\propto T$ sugarú kis gömböt töltenek ki a $K_D$ sugarú Debye-gömb belsejében. Térfogatarányuk $(K_T/K_D)^3=(T/\Theta_D)^3,$ és mindegyik $\sim k_B T$ energiát kap $\implies U\propto T\cdot T^3=T^4\implies C_V\propto T^3.$ Magas hőmérsékleten ($T\gg\Theta_D$) $x\ll 1,$ így $e^x-1\approx x,$ és visszakapjuk a $3Nk_B$ Dulong–Petit-törvényt.</p>
  <table class="mtab">
    <thead><tr><th>Kristály</th><th>$\Theta_D$ (K)</th><th>$C_V$ ($300\;\text{K}$, J/mol·K)</th><th>Jelleg</th></tr></thead>
    <tbody>
      <tr><td><b>Argon (Ar)</b></td><td>$92$</td><td>(gáz $300\;\text{K}$-en)</td><td>gyenge kötés</td></tr>
      <tr><td><b>Ólom (Pb)</b></td><td>$105$</td><td>$24{,}8$ ($99\%$ DP)</td><td>nehéz, lágy fém</td></tr>
      <tr><td><b>Réz (Cu)</b></td><td>$343$</td><td>$23{,}4$ ($94\%$ DP)</td><td>átlagos fém</td></tr>
      <tr><td><b>Szilícium (Si)</b></td><td>$645$</td><td>$20{,}0$ ($80\%$ DP)</td><td>merev kovalens</td></tr>
      <tr><td><b>Gyémánt (C)</b></td><td>$2230$</td><td>$\sim 6{,}1$ ($24\%$ DP)</td><td>könnyű, extrém merev</td></tr>
    </tbody>
  </table>
  <span class="folio">85</span>
</section>

<section class="pg chap" data-name="4-3 · Valódi állapotsűrűség és Van Hove-csúcsok">
  <p class="kicker">4-3, túl a Debye-közelítésen</p>
  <h2>Mit hagy ki a Debye-modell? A Van Hove-szingularitások</h2>
  <p class="dropcap">A Debye-modell a teljes Brillouin-zónát egyetlen gömbbel, a görbült $\omega(\mathbf K)$ ágakat pedig egyenesekkel helyettesíti. Alacsony hőmérsékleten ($T\lt\Theta_D/50$) ez tökéletes, mert ott csak a kis $K$-jú, valóban lineáris hanghullámok szólalnak meg. Magasabb frekvenciákon viszont megjelenik a valódi rács ujjlenyomata.</p>
  <p><b>Általános 3D állapotsűrűség:</b> két közeli állandó frekvenciájú felület ($\omega$ és $\omega+d\omega$) közötti $\mathbf K$-tér héj vastagsága $dK_\perp=\frac{d\omega}{|\nabla_{\mathbf K}\omega|}=\frac{d\omega}{v_g},$ ezért a valódi állapotsűrűség:</p>
  <div class="formula">$$D(\omega)=\frac{V}{(2\pi)^3}\int_{\omega(\mathbf K)=\text{áll.}}\frac{dS_\omega}{v_g(\mathbf K)}$$</div>
  <p>Ahol a diszperziós görbe ellaposodik (például a Brillouin-zóna határán vagy nyeregpontokban), a $v_g=|\nabla_{\mathbf K}\omega|$ csoportsebesség <b>nullává válik</b>. Ezeken a frekvenciákon az állapotsűrűségben éles törések és csúcsok jelennek meg: ezek a <b>Van Hove-szingularitások</b>.</p>
  <p><b>Összehasonlítás a gyakorlatban:</b></p>
  <ol class="steps">
    <li><b>Alacsony $T$ ($T\ll\Theta_D$):</b> csak a zónaközép számít, $D(\omega)\propto\omega^2$ egzakt, és a $T^3$-törvény szilárd argonra ($\Theta_D=92{,}0\;\text{K}$) ezrelékes pontossággal teljesül.</li>
    <li><b>Közepes $T$:</b> az optikai ágakat gyakran egy külön Einstein-taggal, az akusztikusakat Debye-taggal illesztik (ezért esik szét a gyémánt $0\;\text{K}$-es $\Theta_D=2230\;\text{K}$-ja és a szobahőmérsékleti $\Theta_E=1320\;\text{K}$).</li>
  </ol>
  <span class="folio">86</span>
</section>

<section class="pg chap" data-name="4-3 · Kidolgozott feladatok">
  <p class="kicker">4-3, kidolgozott feladatok</p>
  <h2>Gyémánt fajhője és réz Debye-hőmérséklete</h2>
  <ol class="steps">
    <li><b>Számold ki a gyémánt szobahőmérsékleti ($300\;\text{K}$) moláris fajhőjét Einstein $\Theta_E=1320\;\text{K}$ paraméterével, és hasonlítsd össze az ólommal ($\Theta_D=105\;\text{K}$).</b>
      <br><i>1. lépés (gyémánt):</i> $x=\frac{\Theta_E}{T}=\frac{1320}{300}=4{,}40.$ Ekkor $e^{4{,}40}\approx 81{,}45,$ és $\frac{x^2 e^x}{(e^x-1)^2}=\frac{19{,}36\cdot 81{,}45}{(80{,}45)^2}\approx 0{,}2437.$
      <br><i>2. lépés (moláris $C_V$):</i> $C_V=3R\cdot 0{,}2437=24{,}94\cdot 0{,}2437\approx 6{,}08\;\text{J/(mol}\cdot\text{K)}$ (kiváló egyezés a méréssel).
      <br><i>3. lépés (ólom):</i> $300\;\text{K}$-en $T/\Theta_D=2{,}86\gg 1,$ szinte minden módus teljesen gerjesztett, $C_V\approx 24{,}79\;\text{J/(mol}\cdot\text{K)}$ ($99{,}4\%$ Dulong–Petit). A szénatom könnyű és a kötése extrém merev, ezért a rezgéseinek nagy része még szobahőmérsékleten is kvantumosan be van fagyva.</li>
    <li><b>Becsüld meg a réz $\Theta_D$ Debye-hőmérsékletét pusztán a rácsállandójából ($a=3{,}61\;\text{\AA}$, FCC) és az átlagos hangsebességéből ($v_L\approx 4700\;\text{m/s},$ $v_T\approx 2260\;\text{m/s}$).</b>
      <br><i>1. lépés (atomsűrűség):</i> FCC-ben $4$ atom van egy kockában, így $n=N/V=4/(3{,}61\times 10^{-10})^3\approx 8{,}50\times 10^{28}\;\text{m}^{-3}.$
      <br><i>2. lépés (átlagos hangsebesség):</i> a 3 polarizáció köbös harmonikus átlaga $\frac{3}{v_s^3}=\frac{1}{v_L^3}+\frac{2}{v_T^3}\implies v_s\approx 2541\;\text{m/s}.$
      <br><i>3. lépés (Debye-hőmérséklet):</i> $K_D=(6\pi^2 n)^{1/3}\approx 1{,}71\times 10^{10}\;\text{m}^{-1},$ innen $\Theta_D=\frac{\hbar v_s K_D}{k_B}\approx 333\;\text{K}$ (a kalorimetriával mért érték $343\;\text{K}$: $3\%$-on belüli egyezés).</li>
  </ol>
  <span class="folio">87</span>
</section>

<section class="pg chap" data-name="4-4 · Anharmonicitás és hőtágulás">
  <p class="kicker">4-4, túl a harmonikus közelítésen</p>
  <h2>Miért tágul ki egy kristály, ha melegítjük?</h2>
  <p class="dropcap">Ha a kristály atomjai szigorúan harmonikus ($U(x)=cx^2$) rugókon ülnének, két abszurd következmény adódna: egyáltalán <b>nem lenne hőtágulás</b>, és a fononok sosem ütköznének egymással (a hővezetési tényező végtelen volna). A valódi potenciálgödör azonban <i>aszimmetrikus</i> (53. lap: balra meredek Pauli-fal, jobbra lankás vonzás).</p>
  <figure class="fig">${anharmAbra}<figcaption>Szimmetrikus $cx^2$ gödörben $\langle x\rangle\equiv 0$ minden hőmérsékleten; a $-gx^3$ anharmonikus tag magasabb energián jobbra tolja az átlagos helyet.</figcaption></figure>
  <p><b>A hőtágulás levezetése Boltzmann-átlagolással:</b> fejtsük sorba a potenciált az egyensúlyi helyzet körül harmadrendig: $U(x)=cx^2-gx^3-fx^4$ ($g\gt 0$). Klasszikusan $T$ hőmérsékleten a termikus átlagos elmozdulás:</p>
  <div class="formula">$$\langle x\rangle=\frac{\int_{-\infty}^\infty x\,e^{-U(x)/(k_B T)}\,dx}{\int_{-\infty}^\infty e^{-U(x)/(k_B T)}\,dx}$$</div>
  <p>Kis anharmonicitásnál bontsuk ki az exponenciális nem-harmonikus részét első rendig: $e^{(gx^3+fx^4)/(k_B T)}\approx 1+\frac{gx^3}{k_B T}+\frac{fx^4}{k_B T}.$ A számlálóban a páratlan integranduszok ($x\cdot 1$ és $x\cdot x^4$) pontosan eltűnnek, csak a páros $x\cdot gx^3=gx^4$ marad meg. A Gauss-integrálok ($\int x^4 e^{-\beta cx^2}dx / \int e^{-\beta cx^2}dx = \frac{3}{4(\beta c)^2}$) hányadosából:</p>
  <div class="formula">$$\langle x\rangle\approx\frac{3g}{4c^2}\,k_B T$$</div>
  <p>A hőtágulás tehát közvetlenül arányos a $g$ aszimmetriával és $T$-vel (alacsony $T$-n, ahol a fononok befagynak, a hőtágulási együttható is nullához tart, akárcsak $C_V$).</p>
  <span class="folio">88</span>
</section>

<section class="pg chap" data-name="4-4 · Fonon-hővezetés: Normál vs. Umklapp">
  <p class="kicker">4-4, hőellenállás szigetelőkben</p>
  <h2>Miért csak az Umklapp-ütközés fékezi a hőáramot?</h2>
  <p class="dropcap">Elektromos szigetelőkben (kvarc, konyhasó, zafír, gyémánt) nincsenek szabad elektronok: a hőt kizárólag a fononok szállítják. A gázkinetikai elmélet analógiájára (Schroeder, I. kötet) a hővezetési tényező:</p>
  <div class="formula">$$\kappa=\frac{1}{3}\,C_{\text{vol}}\,v_s\,\ell$$</div>
  <p>ahol $C_{\text{vol}}$ a térfogati fajhő ($\text{J/(m}^3\cdot\text{K)}$), $v_s$ a hangsebesség, $\ell$ pedig a fonon átlagos szabad úthossza két irányváltó ütközés között.</p>
  <figure class="fig">${umklappAbra}<figcaption>Balra: normál ütközésnél a teljes kvázi-impulzus előre mutat. Jobbra: Umklappnál a $\mathbf K_1+\mathbf K_2$ kilóg a zónából, a $-\mathbf G$ visszavetítés pedig visszafordítja a hőáramot.</figcaption></figure>
  <p><b>A nagy meglepetés (Peierls, 1929):</b> az anharmonikus $-gx^3$ tag háromfononos ütközéseket enged meg ($\mathbf K_1+\mathbf K_2=\mathbf K_3+\mathbf G$). Két alapvetően különböző eset létezik:</p>
  <ol class="steps">
    <li><b>Normál folyamat ($N$, $\mathbf G=\mathbf 0$):</b> $\mathbf K_1+\mathbf K_2=\mathbf K_3.$ Az össz-kvázi-impulzus változatlanul előre mutat, a fonongáz tovább sodródik a hideg vég felé. Önmagában <b>egyáltalán nem okoz hőellenállást</b>.</li>
    <li><b>Átbillenési folyamat (Umklapp, $U$, $\mathbf G\ne\mathbf 0$):</b> ha $\mathbf K_1$ és $\mathbf K_2$ elég nagyok (nagyjából $\ge\frac{\pi}{2a}$), összegük kilép az 1. Brillouin-zónából. Egy $\mathbf G$ reciprokrács-vektorral visszahajtva $\mathbf K_3$ az <i>ellenkező irányba</i> fordul: ez töri meg a hőáramot, és adja a valódi hőellenállást.</li>
  </ol>
  <span class="folio">89</span>
</section>

<section class="pg chap" data-name="4-4 · A hővezetés hőmérsékletfüggése">
  <p class="kicker">4-4, a κ(T) görbe három szakasza</p>
  <h2>Miért ugrik meg a zafír hővezetése $-240\,{}^\circ\text{C}$-on?</h2>
  <p class="dropcap">Ha megmérjük egy tiszta szigetelő egykristály (például szintetikus zafír vagy nátrium-fluorid) $\kappa(T)$ hővezetését az abszolút nullától szobahőmérsékletig, drámai, magas hegycsúcsot látunk:</p>
  <figure class="fig">${kappaAbra}<figcaption>Tiszta egykristályban $20\text{–}30\;\text{K}$ körül óriási csúcs alakul ki; az izotóptömeg-eltérések erősen levágják a csúcsot.</figcaption></figure>
  <ol class="steps">
    <li><b>Magas hőmérséklet ($T\gtrsim\Theta_D$):</b> a fajhő állandó ($C_{\text{vol}}\approx\text{áll.}$), az Umklapp-ütközéshez szükséges nagy $K$-jú fononok száma viszont $T$-vel arányosan nő ($\langle n\rangle\approx k_B T/\hbar\omega$). Ezért $\ell\propto 1/T,$ tehát <b>$\kappa\propto 1/T$</b>.</li>
    <li><b>Közepes–alacsony hőmérséklet (befagyó Umklapp):</b> amint $T$ jóval $\Theta_D$ alá esik, a $\ge\frac{1}{2}G$ hullámszámú fononok száma exponenciálisan eltűnik ($\propto e^{-\Theta_D/(2T)}$). Az $\ell$ szabad úthossz milliméteresre nő, és $\kappa(T)$ hatalmasat emelkedik: a szintetikus zafír $30\;\text{K}$-en eléri a $\sim 20\,000\;\text{W/(m}\cdot\text{K)}$-t (kétszerese a réz csúcsának).</li>
    <li><b>Nagyon alacsony hőmérséklet ($T\to 0$):</b> az $\ell$ eléri a kristálydarab $D$ fizikai átmérőjét (fal-szórás, Casimir-határ). Ekkor $\ell\approx D$ állandó, így $\kappa\approx\frac{1}{3}C_{\text{vol}}v_s D\propto C_{\text{vol}}\propto T^3.$</li>
  </ol>
  <p><b>Izotóphatás:</b> a természetes germániumban öt izotóp ($^{70}\text{Ge}\text{–}^{76}\text{Ge}$) keveredik. A tömegingadozás szórja a fononokat: $96\%$-os izotóptiszta $^{74}\text{Ge}$-ban a $\kappa(T)$ csúcsa a háromszorosára ugrik.</p>
  <span class="folio">90</span>
</section>

<section class="pg chap" data-name="4-4 · Kidolgozott feladatok">
  <p class="kicker">4-4, kidolgozott feladatok</p>
  <h2>Fonon szabad úthossz kvarcban és gyémántban</h2>
  <ol class="steps">
    <li><b>Kittel 5. fejezetének 2. táblázata szerint a kvarc ($v_s\approx 5000\;\text{m/s}$) térfogati fajhője $0\,{}^\circ\text{C}$-on $C_{\text{vol}}=2{,}00\times 10^6\;\text{J/(m}^3\cdot\text{K)},$ hővezetése $\kappa=13\;\text{W/(m}\cdot\text{K)};$ $-190\,{}^\circ\text{C}$-on $C_{\text{vol}}=0{,}55\times 10^6,$ $\kappa=50\;\text{W/(m}\cdot\text{K)}.$ Számold ki mindkét hőmérsékleten a fonon átlagos szabad úthosszát.</b>
      <br><i>1. lépés ($0\,{}^\circ\text{C}$):</i> $\ell=\frac{3\kappa}{C_{\text{vol}}v_s}=\frac{3\cdot 13}{2{,}00\times 10^6\cdot 5000}=3{,}9\times 10^{-9}\;\text{m}=39\;\text{\AA}$ (mindössze $\sim 8$ elemi cella).
      <br><i>2. lépés ($-190\,{}^\circ\text{C}$):</i> $\ell=\frac{3\cdot 50}{0{,}55\times 10^6\cdot 5000}=5{,}45\times 10^{-8}\;\text{m}\approx 545\;\text{\AA}.$ Lehűtve több mint tízszeresére nőtt a szabad úthossz, mert befagytak az Umklapp-ütközések.</li>
    <li><b>Miért vezeti a hőt szobahőmérsékleten ötször jobban a gyémánt ($\kappa\approx 2000\;\text{W/(m}\cdot\text{K)}$), mint a réz ($\sim 400\;\text{W/(m}\cdot\text{K)}$), miközben elektromos szigetelő? Becsüld meg $\ell$-t gyémántban ($C_{\text{vol}}\approx 1{,}78\times 10^6\;\text{J/(m}^3\cdot\text{K)},$ $v_s\approx 13\,800\;\text{m/s}$).</b>
      <br><i>1. lépés (szabad úthossz):</i> $\ell=\frac{3\cdot 2000}{1{,}78\times 10^6\cdot 13\,800}\approx 244\;\text{nm}$ ($2440\;\text{\AA}$: hatvanszorosa a kvarcénak).
      <br><i>2. lépés (fizikai ok):</i> a gyémánt hatalmas $\Theta_D\approx 2230\;\text{K}$ hőmérséklete miatt $300\;\text{K}$ neki még <i>mélyhűtött</i> állapot ($T/\Theta_D\approx 0{,}13$), így az Umklapp-szórás erősen el van nyomva, a hangsebessége pedig hatalmas.</li>
  </ol>
  <span class="folio">91</span>
</section>

<section class="pg chap" data-name="4. fejezet · Együttes mélyítés">
  <p class="kicker">4. fejezet, elméleti összekapcsolás</p>
  <h2>Ahol a fononok minden mást befolyásolnak</h2>
  <p class="dropcap">A rácsrezgések nem elszigetelt mellékszereplők: az egész hátralévő szilárdtestfizikát átszövik.</p>
  <ol class="steps">
    <li><b>Röntgendiffrakció melegben (Debye–Waller-tényező):</b> a 2. fejezetben merev, mozdulatlan atomokra vezettük le a Bragg-csúcsokat. Melegítéskor az atomok $\langle u^2\rangle\propto T$ szórással rezegnek az egyensúlyi helyük körül. Meglepő módon ez <i>nem szélesíti ki</i> a Bragg-csúcsot, hanem az intenzitását csökkenti a $e^{-\frac{1}{3}G^2\langle u^2\rangle}$ Debye–Waller-tényezővel (a nagy $G$-jű, nagy szögű csúcsok halványulnak először).</li>
    <li><b>Fémek ellenállása (5. fejezet előretekintés):</b> egy tökéletes, $0\;\text{K}$-es kristályban az elektronhullám ellenállás nélkül haladna át. Szobahőmérsékleten éppen a fononok szórják az elektronokat: innen ered a fémek $R\propto T$ elektromos ellenállása.</li>
    <li><b>Szupravezetés (9. fejezet előretekintés):</b> alacsony hőmérsékleten egy elhaladó elektron finoman eltorzítja a pozitív ionrácsot (virtuális fonont bocsát ki), amelyet egy második elektron elnyel. Ez a fonon-közvetített vonzás köti össze a Cooper-párokat: ezért van, hogy sok jó szobahőmérsékleti vezető (réz, arany) <i>nem</i> szupravezető, mert gyenge az elektron–fonon csatolásuk.</li>
  </ol>
  <span class="folio">92</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Hőelvezetés és termoelektromosság">
  <p class="kicker">tudományos kitérő, fononmérnökség</p>
  <h2>Hűtőborda gyémántból és fonon-üveg termoelektromosság</h2>
  <p class="dropcap">A modern anyagtudományban a fononokat két ellentétes irányba is tervezik: hol minél nagyobb, hol minél kisebb $\kappa$ a cél.</p>
  <p class="subh">1. Maximális hővezetés: izotóptiszta gyémánt</p>
  <p>Nagy teljesítményű lézerdiódák és mikrochipek alatt a szilícium vagy a réz hőelvezetése már szűk keresztmetszet. A 90. lapon látott izotóphatás miatt a $99{,}9\%$-os $^{12}\text{C}$-ből növesztett szintetikus gyémánt szobahőmérsékleti hővezetése meghaladja a $3000\;\text{W/(m}\cdot\text{K)}$-t, miközben elektromosan tökéletesen szigeteli a chipet a hűtőbordától.</p>
  <p class="subh">2. Minimális hővezetés: „fonon-üveg, elektron-kristály”</p>
  <p>A hőből közvetlenül áramot termelő termoelektromos generátorok (például az űrszondák radioizotópos áramforrásai) jósági tényezője $ZT=\frac{S^2\sigma T}{\kappa_{\text{el}}+\kappa_{\text{fon}}}.$ Olyan anyag kell, amely jól vezeti az áramot ($\sigma$ nagy), de <i>rosszul</i> a fonon-hőt ($\kappa_{\text{fon}}$ kicsi). A trükk a ketrecszerkezetű kristályokba (szkutteruditok, klatrátok) zárt nehéz „csörgő” atomok és a nanoszemcsés határok beépítése: ezek szétverik az akusztikus fononokat ($\ell$ lecsökken néhány nanométerre), miközben az elektronokat alig zavarják.</p>
  <p><b>Raman-spektroszkópia:</b> lézerfény szórásával a $K\approx 0$ optikai fononok energiája közvetlenül mérhető: egy félvezető-ostyában a szilícium optikai vonalának apró eltolódása azonnal megmutatja a helyi mechanikai feszültséget.</p>
  <span class="folio">93</span>
</section>

<section class="pg chap" data-name="4. fejezet · Összekötő feladat">
  <p class="kicker">4. fejezet, összekötő feladat</p>
  <h2>A szilíciumkristály fononjai négy szemmel</h2>
  <p class="dropcap">Kössük össze a 3. fejezet rugalmas adatait a 4. fejezet fononjaival a szilíciumon ($a=5{,}430\;\text{\AA},$ gyémántrács $8$ atommal a kockában, $\rho=2329\;\text{kg/m}^3,$ $[100]$ hangsebességek $v_L=8442\;\text{m/s},$ $v_T=5846\;\text{m/s},$ mért $\Theta_D=645\;\text{K},$ szobahőmérsékleti hővezetés $\kappa=148\;\text{W/(m}\cdot\text{K)}$).</p>
  <ol class="steps">
    <li><b>Debye-hőmérséklet hangsebességből (84., 87. lap).</b> Az atomsűrűség $n=8/(5{,}430\times 10^{-10})^3\approx 5{,}00\times 10^{28}\;\text{m}^{-3},$ innen $K_D=(6\pi^2 n)^{1/3}\approx 1{,}44\times 10^{10}\;\text{m}^{-1}.$ Az átlagos hangsebesség $\frac{3}{v_s^3}=\frac{1}{8442^3}+\frac{2}{5846^3}\implies v_s\approx 6358\;\text{m/s}.$ Innen $\Theta_D=\frac{\hbar v_s K_D}{k_B}\approx 697\;\text{K}$ (közel a mért $645\;\text{K}$-hez).</li>
    <li><b>Fajhő $300\;\text{K}$-en és $20\;\text{K}$-en (85. lap).</b> A pontos Debye-integrál $\Theta_D=645\;\text{K}$-nel $300\;\text{K}$-en $C_V\approx 20{,}01\;\text{J/(mol}\cdot\text{K)}$ ($80\%$ Dulong–Petit). $20\;\text{K}$-en már a $T^3$-törvény él: $C_V\approx 1944\cdot(20/645)^3\approx 0{,}058\;\text{J/(mol}\cdot\text{K)}$ (háromszáznegyvenedrésze).</li>
    <li><b>Térfogati fajhő (89. lap).</b> A moláris tömeg $28{,}09\;\text{g/mol},$ tehát $1\;\text{m}^3$-ben $82\,925\;\text{mol}$ Si van: $C_{\text{vol}}=20{,}01\cdot 82\,925\approx 1{,}66\times 10^6\;\text{J/(m}^3\cdot\text{K)}.$</li>
    <li><b>Fonon szabad úthossz (89., 91. lap).</b> $\ell=\frac{3\kappa}{C_{\text{vol}}v_s}=\frac{3\cdot 148}{1{,}66\times 10^6\cdot 6358}\approx 42\;\text{nm}$ (közel $80$ rácsállandó szobahőmérsékleten).</li>
  </ol>
  <span class="folio">94</span>
</section>

<section class="pg chap" data-name="4. fejezet · Összegzés">
  <p class="kicker">4. fejezet, összegzés</p>
  <h2>A fononok eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben kvantáltuk a kristályrács rezgéseit, és megmagyaráztuk a szilárd testek fajhőjét, hőtágulását és hővezetését.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td><b>Diszperzió</b></td><td>$\omega_0\,|\sin(Ka/2)|$</td><td>$v_g=0$ a $\pm\pi/a$ határon</td></tr>
      <tr><td><b>Kétatomos</b></td><td>akuszt. + optikai ág</td><td>$M_1\ne M_2$: tiltott rés</td></tr>
      <tr><td><b>Fonon</b></td><td>$E_n=(n+\frac{1}{2})\hbar\omega$</td><td>kvázi-impulzus $\hbar\mathbf K$</td></tr>
      <tr><td><b>Planck</b></td><td>$(e^{\hbar\omega/k_B T}-1)^{-1}$</td><td>hidegben a nagy $\omega$ befagy</td></tr>
      <tr><td><b>Debye $T^3$</b></td><td>$\frac{12\pi^4}{5}Nk_B(T/\Theta_D)^3$</td><td>alacsony $T$ törvény</td></tr>
      <tr><td><b>Hőtágulás</b></td><td>$\langle x\rangle=\frac{3g}{4c^2}k_B T$</td><td>$-gx^3$ aszimmetria</td></tr>
      <tr><td><b>Hővezetés</b></td><td>$\kappa=\frac{1}{3}C_{\text{vol}}v_s\ell$</td><td>Umklapp ($\mathbf G\ne\mathbf 0$) fékez</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> A rács atomjait és rezgéseit már értjük. Az 5. fejezetben jönnek a főszereplők, amelyek a fémeket fémekké teszik: <i>hogyan viselkedik a szabad elektronok Fermi-gáza, miért nem járul hozzá majdnem semmit a szobahőmérsékleti fajhőhöz, és mi az a Fermi-energia?</i></p>
  <span class="folio">95</span>
</section>

<section class="pg chap" data-name="4. fejezet · Feladatbank">
  <p class="kicker">4. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Szilárd argon $4\;\text{K}$-en.</b> A szilárd argon Debye-hőmérséklete $\Theta_D=92{,}0\;\text{K}.$ Számold ki a moláris fajhőjét $T=4{,}0\;\text{K}$-en a Debye $T^3$-törvénnyel.
      <br><i>Ellenőrzés:</i> $C_V\approx 1944\cdot(4{,}0/92{,}0)^3$ $\approx 0{,}160\;\text{J/(mol}\cdot\text{K)}.$</li>
    <li><b>Négyszeres tömegarány.</b> Egy 1D kétatomos láncban $M_1=4M_2.$ Mekkora az $\omega_{\text{opt}}(\pi/a)/\omega_{\text{ak}}(\pi/a)$ és az $\omega_{\text{opt}}(0)/\omega_{\text{ak}}(\pi/a)$ frekvenciaarány?
      <br><i>Ellenőrzés:</i> $\sqrt{4}=2{,}00,$ illetve $\sqrt{5}\approx 2{,}24.$</li>
    <li><b>1D Umklapp küszöb.</b> Két azonos hullámszámú fonon ($K_1=K_2\gt 0$) egy 1D láncban összeütközik. Mekkora a legkisebb $K_1,$ amelynél a $K_1+K_2$ összeg kilép az 1. Brillouin-zónából?
      <br><i>Ellenőrzés:</i> $2K_1\gt\pi/a$ $\implies K_1\gt\pi/(2a)$ (a zóna fele).</li>
    <li><b>Konyhasó szabad úthossza.</b> $0\,{}^\circ\text{C}$-on a $\text{NaCl}$ adatai $C_{\text{vol}}=1{,}88\times 10^6\;\text{J/(m}^3\cdot\text{K)},$ $\kappa=7\;\text{W/(m}\cdot\text{K)},$ $v_s\approx 5000\;\text{m/s}.$ Mekkora $\ell$?
      <br><i>Ellenőrzés:</i> $\ell=3\cdot 7/(1{,}88\times 10^6\cdot 5000)$ $\approx 22\;\text{\AA}$ (mindössze $4$ rácsállandó).</li>
    <li><b>1D Debye-hullámszám.</b> Mutasd meg, hogy egy $L=Na$ hosszú 1D láncban az $N$ darab $K$ módus pontosan a $K_D=\pi/a$ határig tölti ki az állapotsűrűséget.
      <br><i>Ellenőrzés:</i> $2\cdot\frac{L}{2\pi}K_D=N\implies K_D=\frac{\pi N}{L}=\frac{\pi}{a}.$</li>
  </ol>
  <span class="folio">96</span>
</section>

<section class="pg chap" data-name="Kísérlet · Fononok és fajhő (útmutató)">
  <p class="kicker">4. fejezet, interaktív kísérlet</p>
  <h2>Nézd meg a kétatomos lánc rezgését és a Debye-görbét</h2>
  <p class="dropcap">A szemközti labor bal oldala összeköti a diszperziós görbét az atomok valódi mozgásával. Felül az <b>akusztikus</b> (arany) és az <b>optikai</b> (vörös) ág látszik a vörös árnyékolású tiltott frekvenciaréssel; alul pedig maga a 1D atomlánc rezeg az éppen kiválasztott $K$ hullámszámhoz tartozó pontos fázissal.</p>
  <p>Jobbra a pontosan integrált Debye- (arany) és Einstein- (szaggatott cián) moláris fajhőgörbe látszik a $T/\Theta_D$ skálán, rajta a gyémánt, a szilícium és a réz szobahőmérsékleti ($300\;\text{K}$) pontjaival.</p>
  <ol class="steps">
    <li><b>Akusztikus vs. optikai módus:</b> kapcsold be a <i>Mozgat</i> gombot, és válts <i>Akusztikus</i> és <i>Optikai</i> között kis $Ka/\pi$ ($0{,}25$) mellett. Akusztikus módban a nagy és kis atomok együtt ringanak; optikai módban azonnal egymással szembe rezegnek.</li>
    <li><b>Állóhullám a zónahatáron:</b> húzd a $Ka/\pi$ csúszkát $1{,}00$-re. A $v_g/v_s$ csoportsebesség nullára esik, és az akusztikus ágon csak a nehéz (arany), az optikain csak a könnyű (cián) atomok mozognak.</li>
    <li><b>Rés bezárása:</b> válts <i>Egyatomos</i> módra ($M_1=M_2$): a két ág összeér, a tiltott rés eltűnik.</li>
    <li><b>Debye $T^3$ és Dulong–Petit:</b> húzd a $T/\Theta_D$ csúszkát $0{,}15$-től $1{,}80$-ig, és figyeld meg, hol tér el leginkább az Einstein-görbe a Debye-féle $T^3$-törvénytől.</li>
  </ol>
  <span class="folio">97</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Fononok és fajhő">
  <div class="demo-head"><h3>Fononok és fajhő</h3><span>Kétatomos lánc és Debye-görbe</span></div>
  <div class="demo" data-demo="kittel-d">
    <div class="dcv"><canvas aria-label="Balra 1D kétatomos lánc diszperziós görbéje és animált atomlánca, jobbra a Debye- és Einstein-fajhőgörbe"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Fonon módus kiválasztása">
        <button class="chip on" type="button" data-mode="ac">Akusztikus</button>
        <button class="chip" type="button" data-mode="opt">Optikai</button>
        <button class="chip" type="button" data-mode="mono">Egyatomos</button>
        <button class="chip" type="button" data-anim>Mozgat</button>
      </div>
      <div class="rowc"><label for="kt4-k">hullámszám Ka/π</label><input id="kt4-k" type="range" data-k="ka" min="0.05" max="1.00" step="0.01" value="0.42"><span class="val" data-v="ka">0,42</span></div>
      <div class="rowc"><label for="kt4-t">hőmérséklet T/Θ_D</label><input id="kt4-t" type="range" data-k="tt" min="0.04" max="2.00" step="0.02" value="0.45"><span class="val" data-v="tt">0,45</span></div>
      <div class="readout"><span>ω/ω₀: <b data-w>—</b></span><span>v_g/v_s: <b data-vg>—</b></span><span>Debye C_V: <b data-cv>—</b></span><span>módus: <b data-mod>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Balra arany az akusztikus, vörös az optikai ág és alul a rezgő lánc; jobbra arany a Debye-, cián az Einstein-fajhő.</p>
  <span class="folio">98</span>
</section>
`,4);
}
