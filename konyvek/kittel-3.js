'use strict';
/* VII. kötet (Kittel), 3. fejezet: Kristálykötés és rugalmas állandók (51–74. lap) */
{
const {V,A,K,vonal,doboz}=ABRA;
const SZ='stroke-dasharray:4 3';
const colHex=c=>c===V?'#8c1d1d':c===A?'#856022':'#2a2218';
const svg=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Kristálykötés és rugalmasság ábra">${doboz(8,w-16,4,h-8)}${body}</svg>`;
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

/* 51. lap: A négy fő kristálykötés képe (van der Waals, ionos, kovalens, fémes) */
const kotestipusAbra=(()=>{
 const s1=fc(18,16,'VAN DER WAALS')
  +`<circle cx="44" cy="64" r="15" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.4"/>`
  +`<circle cx="88" cy="64" r="15" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.4"/>`
  +pont(44,64,2.8,K)+pont(88,64,2.8,K)
  +ft(36,68,'−')+ft(50,68,'+')+ft(80,68,'−')+ft(94,68,'+')
  +ft(66,102,'Ar: 0,08 eV','middle');
 const s2=fc(142,16,'IONOS')
  +`<circle cx="158" cy="64" r="11" style="fill:rgba(140,29,29,.18);stroke:#8c1d1d;stroke-width:1.4"/>`
  +`<circle cx="196" cy="64" r="16" style="fill:rgba(42,34,24,.12);stroke:#2a2218;stroke-width:1.4"/>`
  +fl(158,68,'+','middle')+fl(196,68,'−','middle')
  +ft(177,102,'NaCl: 7,9 eV','middle');
 const s3=fc(256,16,'KOVALENS')
  +`<line x1="274" y1="64" x2="314" y2="64" style="stroke:#8c1d1d;stroke-width:4.5;stroke-linecap:round;opacity:.35"/>`
  +pont(274,64,5,K)+pont(314,64,5,K)+pont(291,64,2.2,V)+pont(297,64,2.2,V)
  +ft(294,102,'C, Si: irányított','middle');
 const s4=fc(368,16,'FÉMES')
  +`<rect x="358" y="34" width="94" height="54" rx="8" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.2"/>`
  +pont(378,52,4.5,V)+pont(405,52,4.5,V)+pont(432,52,4.5,V)
  +pont(378,72,4.5,V)+pont(405,72,4.5,V)+pont(432,72,4.5,V)
  +ft(405,102,'elektrontenger','middle');
 return svg(468,116,s1+s2+s3+s4);
})();

/* 52. lap: Két csatolt dipólus-oszcillátor (London-erő) */
const dipolusAbra=(()=>{
 const y=68;
 let b=fc(22,16,'KÉT CSATOLT KVANTUM-DIPÓLUS (TÁVOLSÁG: R)');
 b+=`<circle cx="116" cy="${y}" r="24" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.5;stroke-dasharray:4 3"/>`;
 b+=`<circle cx="332" cy="${y}" r="24" style="fill:rgba(133,96,34,.12);stroke:#856022;stroke-width:1.5;stroke-dasharray:4 3"/>`;
 b+=pont(116,y,4.5,K)+fl(116,y-10,'+q','middle');
 b+=pont(332,y,4.5,K)+fl(332,y-10,'+q','middle');
 /* kitérített elektronok x1 és x2 */
 b+=pont(148,y,3.8,V)+fl(148,y-9,'−q','middle');
 b+=pont(364,y,3.8,V)+fl(364,y-9,'−q','middle');
 b+=nyil(116,y+16,148,y+16,V,1.6)+fl(132,y+30,'x₁','middle');
 b+=nyil(332,y+16,364,y+16,V,1.6)+fl(348,y+30,'x₂','middle');
 b+=vonal(`M116 ${y-34}H332`,K,1.3,SZ)+fl(224,y-39,'R','middle');
 b+=ft(224,116,'azonos fázisban a két dipólus vonzza egymást: ΔU ∝ −1 / R⁶','middle');
 return svg(468,128,b);
})();

/* 53. lap: Lennard-Jones potenciál U(R) és erő F(R) */
const ljAbra=(()=>{
 const x0=52,x1=430,y0=22,y1=132;
 const rMin=0.92,rMax=2.25,uMin=-1.22,uMax=1.05;
 const tx=r=>x0+(r-rMin)/(rMax-rMin)*(x1-x0);
 const ty=u=>y1-(u-uMin)/(uMax-uMin)*(y1-y0);
 let pU='',pF='';
 for(let i=0;i<=120;i++){
  const r=rMin+(rMax-rMin)*i/120;
  const x=1/r,u=4*(Math.pow(x,12)-Math.pow(x,6));
  const f=24*(2*Math.pow(x,13)-Math.pow(x,7))*0.18;
  if(u<=uMax+0.02)pU+=(pU?'L':'M')+`${tx(r).toFixed(1)} ${ty(Math.min(uMax,u)).toFixed(1)}`;
  if(Math.abs(f)<=1.02)pF+=(pF?'L':'M')+`${tx(r).toFixed(1)} ${ty(f).toFixed(1)}`;
 }
 const rEq=Math.pow(2,1/6);
 return svg(468,154,
  fc(22,15,'LENNARD–JONES-POTENCIÁL U(R) ÉS ERŐ F(R) = −dU/dR')
 +vonal(`M${x0} ${ty(0).toFixed(1)}H${x1}`,K,1.1)
 +vonal(`M${x0} ${y0}V${y1}`,K,1.1)
 +vonal(`M${tx(1).toFixed(1)} ${ty(0).toFixed(1)}V${y1}`,K,1.0,SZ)+ft(tx(0.97).toFixed(1),y1+13,'σ','end')
 +vonal(`M${tx(rEq).toFixed(1)} ${ty(0).toFixed(1)}V${ty(-1).toFixed(1)}`,A,1.2,SZ)+ft(tx(1.22).toFixed(1),y1+13,'R₀ = 1,122 σ','middle')
 +`<path d="${pU}" style="stroke:#8c1d1d;stroke-width:2.3;fill:none"/>`
 +`<path d="${pF}" style="stroke:#856022;stroke-width:1.5;stroke-dasharray:5 3;fill:none"/>`
 +pont(tx(rEq),ty(-1),3.8,V)
 +fl(tx(1.52),ty(-0.72),'U(R) potenciál')
 +fl(tx(1.62),ty(0.28),'F(R) erő (szaggatott)')
 +ft(x0-6,ty(0)+3,'0','end')+ft(x0-6,ty(-1)+3,'−ε','end')
 +ft(tx(0.99),y0+14,'Pauli-taszítás')
 +ft(tx(1.88),ty(-0.30),'−1/R⁶ vonzás'));
})();

/* 56. lap: 1D váltakozó ionlánc a Madelung-állandóhoz */
const madelungAbra=(()=>{
 const cx=234,y=64,sp=50;
 let b=fc(20,16,'1D IONLÁNC: α = 2 (1 − 1/2 + 1/3 − 1/4 + ...) = 2 ln 2');
 b+=vonal('M28 64H440',K,1.1);
 for(let n=-3;n<=3;n++){
  const x=cx+n*sp,pos=(n%2===0);
  b+=`<circle cx="${x}" cy="${y}" r="${n===0?11:8.5}" style="fill:${pos?'rgba(140,29,29,.22)':'rgba(42,34,24,.14)'};stroke:${pos?'#8c1d1d':'#2a2218'};stroke-width:${n===0?2.1:1.4}"/>`;
  b+=fl(x,y+4,pos?'+':'−','middle');
  if(n!==0)b+=ft(x,y+26,`${Math.abs(n)}R`,'middle');
 }
 b+=ft(cx,y-18,'origó','middle');
 b+=ft(cx+sp,y-16,'−1/R','middle')+ft(cx+2*sp,y-16,'+1/2R','middle')+ft(cx+3*sp,y-16,'−1/3R','middle');
 b+=ft(cx,114,'páronként jobbra és balra szimmetrikus: a 2-es szorzó innen jön','middle');
 return svg(468,126,b);
})();

/* 59. lap: Kötésirányítottság és ionsugár-küszöb */
const kotesHasonlitAbra=(()=>{
 /* bal: sp3 tetraéder (kovalens, irányított) */
 const b1=fc(18,16,'KOVALENS (sp³ TETRAÉDER)')
  +vonal('M108 72L108 36M108 72L74 96M108 72L142 96M108 72L126 84',V,2.4)
  +pont(108,72,5.2,K)+pont(108,36,4.2,V)+pont(74,96,4.2,V)+pont(142,96,4.2,V)+pont(126,84,3.8,A)
  +ft(108,118,'109,5° irányított elektronpár','middle');
 /* jobb: 6-os koordináció oktaéder határa r+/r- = sqrt(2)-1 */
 const cx=346,cy=68,R=21,r=8.7;
 const b2=fc(236,16,'OKTAÉDER HATÁR: r₊/r₋ = √2 − 1')
  +`<circle cx="${cx-R}" cy="${cy-R}" r="${R}" style="fill:rgba(42,34,24,.10);stroke:#2a2218;stroke-width:1.3"/>`
  +`<circle cx="${cx+R}" cy="${cy-R}" r="${R}" style="fill:rgba(42,34,24,.10);stroke:#2a2218;stroke-width:1.3"/>`
  +`<circle cx="${cx-R}" cy="${cy+R}" r="${R}" style="fill:rgba(42,34,24,.10);stroke:#2a2218;stroke-width:1.3"/>`
  +`<circle cx="${cx+R}" cy="${cy+R}" r="${R}" style="fill:rgba(42,34,24,.10);stroke:#2a2218;stroke-width:1.3"/>`
  +`<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:rgba(140,29,29,.28);stroke:#8c1d1d;stroke-width:1.6"/>`
  +ft(cx,118,'ha r₊ kisebb, az anionok összeérnek','middle');
 return svg(468,128,b1+b2);
})();

/* 61. lap: Alakváltozás (nyírás) és feszültségkomponensek szimmetriája */
const feszultsegAbra=(()=>{
 /* bal: tiszta nyírás e_xy */
 const b1=fc(18,16,'NYÍRÁSI ALAKVÁLTOZÁS (eₓᵧ)')
  +`<rect x="52" y="42" width="70" height="70" style="fill:none;stroke:#2a2218;stroke-width:1.2;stroke-dasharray:4 3"/>`
  +`<polygon points="52,112 122,98 136,28 66,42" style="fill:rgba(133,96,34,.18);stroke:#856022;stroke-width:1.8"/>`
  +ft(140,66,'x′, y′','start')+ft(94,132,'szögtorzulás: γ = eₓᵧ','middle');
 /* jobb: Y_x = X_y forgatónyomaték-egyensúly */
 const x=292,y=40,s=68;
 const b2=fc(256,16,'NYÍRÓFESZÜLTSÉG: Yₓ = Xᵧ')
  +`<rect x="${x}" y="${y}" width="${s}" height="${s}" style="fill:rgba(140,29,29,.10);stroke:#8c1d1d;stroke-width:1.6"/>`
  +nyil(x+s+8,y+s-8,x+s+8,y+8,V,1.8)+fl(x+s+15,y+38,'Yₓ')
  +nyil(x-8,y+8,x-8,y+s-8,V,1.8)
  +nyil(x+8,y-8,x+s-8,y-8,A,1.8)+fl(x+34,y-14,'Xᵧ','middle')
  +nyil(x+s-8,y+s+8,x+8,y+s+8,A,1.8)
  +ft(x+s/2,132,'forgatásmentes egyensúly','middle');
 return svg(468,142,b1+b2);
})();

/* 65. lap: Térfogatelem erőegyensúlya a hullámegyenlethez */
const kockaHullamAbra=(()=>{
 const x=154,y=36,w=120,h=68;
 return svg(468,136,
  fc(22,16,'ERŐEGYENSÚLY EGY Δx · Δy · Δz TÉRFOGATELEMEN')
 +`<rect x="${x}" y="${y}" width="${w}" height="${h}" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.8"/>`
 +nyil(x-12,y+h/2,x-64,y+h/2,K,2.0)+fl(x-68,y+h/2-8,'−Xₓ(x)','end')
 +nyil(x+w+12,y+h/2,x+w+76,y+h/2,V,2.2)+fl(x+w+80,y+h/2-8,'+Xₓ(x+Δx)')
 +ft(x+w/2,y+h/2+4,'tömeg: ρ Δx Δy Δz','middle')
 +ft(234,124,'eredő erő x-irányban = (∂Xₓ/∂x + ∂Xᵧ/∂y + ∂X_z/∂z) ΔV = ρ ΔV · ∂²u/∂t²','middle'));
})();

/* 66. lap: Hangsebesség-polárdiagram (W izotrop vs. Cu anizotrop a (001) síkban) */
const polarHangAbra=(()=>{
 function polPath(cx,cy,c11,c12,c44,rho,sc,mode){
  let d='';
  for(let i=0;i<=120;i++){
   const p=2*Math.PI*i/120,nx=Math.cos(p),ny=Math.sin(p);
   const gxx=c11*nx*nx+c44*ny*ny,gyy=c44*nx*nx+c11*ny*ny,gxy=(c12+c44)*nx*ny;
   const tr=gxx+gyy,disc=Math.sqrt((gxx-gyy)*(gxx-gyy)+4*gxy*gxy);
   const lam=mode===0?0.5*(tr+disc):mode===1?c44:0.5*(tr-disc);
   const v=Math.sqrt(lam*1e9/rho)*sc;
   d+=(i?'L':'M')+`${(cx+nx*v).toFixed(1)} ${(cy-ny*v).toFixed(1)}`;
  }
  return d+'Z';
 }
 /* bal: Volfrám (A = 1,00 -> körök!) */
 const cx1=114,cy=80,sc1=46/5400;
 const b1=fc(26,16,'VOLFRÁM: A = 1,00 (IZOTROP)')
  +vonal(`M${cx1-54} ${cy}H${cx1+54}M${cx1} ${cy-54}V${cy+54}`,K,0.8,SZ)
  +`<path d="${polPath(cx1,cy,532.6,204.9,163.1,19317,sc1,0)}" style="stroke:#856022;stroke-width:2.0;fill:rgba(133,96,34,.08)"/>`
  +`<path d="${polPath(cx1,cy,532.6,204.9,163.1,19317,sc1,2)}" style="stroke:#8c1d1d;stroke-width:1.8;fill:none"/>`
  +ft(cx1+56,cy+3,'[100]')+ft(cx1,cy+66,'v_L és v_T minden irányban állandó','middle');
 /* jobb: Réz (A = 3,21 -> négyágú virág!) */
 const cx2=346,sc2=46/5100;
 const b2=fc(256,16,'RÉZ: A = 3,21 (ERŐSEN ANIZOTROP)')
  +vonal(`M${cx2-54} ${cy}H${cx2+54}M${cx2} ${cy-54}V${cy+54}`,K,0.8,SZ)
  +`<path d="${polPath(cx2,cy,168.4,121.4,75.4,8960,sc2,0)}" style="stroke:#856022;stroke-width:2.0;fill:rgba(133,96,34,.08)"/>`
  +`<path d="${polPath(cx2,cy,168.4,121.4,75.4,8960,sc2,1)}" style="stroke:#2a2218;stroke-width:1.4;stroke-dasharray:3 2;fill:none"/>`
  +`<path d="${polPath(cx2,cy,168.4,121.4,75.4,8960,sc2,2)}" style="stroke:#8c1d1d;stroke-width:1.9;fill:none"/>`
  +ft(cx2+56,cy+3,'[100]')+ft(cx2+36,cy-36,'[110]')
  +ft(cx2,cy+66,'[110]-ben a két transzverzális felhasad','middle');
 return svg(468,154,b1+b2);
})();

/* 69. lap: Ultrahangos visszhang-mérés (pulse-echo) */
const visszhangAbra=(()=>{
 return svg(468,128,
  fc(22,16,'ULTRAHANGOS VISSZHANG-MÉRÉS (PULSE–ECHO)')
 +`<rect x="34" y="42" width="22" height="52" style="fill:rgba(140,29,29,.22);stroke:#8c1d1d;stroke-width:1.5"/>`
 +`<rect x="56" y="34" width="132" height="68" style="fill:rgba(133,96,34,.14);stroke:#856022;stroke-width:1.6"/>`
 +nyil(66,58,176,58,V,1.7)+nyil(176,78,66,78,A,1.7)
 +ft(122,52,'oda (L)','middle')+ft(122,92,'vissza (L)','middle')
 +ft(45,112,'piezo','middle')+ft(122,112,'egykristály','middle')
 /* jobb: oszcilloszkóp impulzusok */
 +vonal('M232 96H442',K,1.2)+vonal('M232 34V96',K,1.2)
 +vonal('M248 96V42M248 42L254 96M314 96V54M314 54L320 96M380 96V68M380 68L386 96',V,2.0)
 +vonal('M248 36H314',A,1.3,SZ)+fl(281,31,'Δt = 2L / v','middle')
 +ft(337,114,'v = 2L / Δt → Cᵢⱼ = ρ v²','middle'));
})();

KV.lapok('kittel',String.raw`
<section class="pg chap" data-name="3. fejezet · Kristálykötés és rugalmas állandók">
  <p class="kicker">3. fejezet, kristálykötés</p>
  <h2>Mi tartja össze a kristályt?</h2>
  <p class="dropcap">Az 1. és 2. fejezetben feltérképeztük az atomok helyét, most pedig az erőket keressük. Meglepő módon az egész szilárdtestfizikában <i>egyetlen</i> alapvető kölcsönhatás tart össze minden kristályt: a negatív elektronok és a pozitív atommagok <b>elektrosztatikus vonzása</b>. A mágneses erők csak apró korrekciót adnak, a gravitáció pedig teljesen elhanyagolható.</p>
  <figure class="fig">${kotestipusAbra}<figcaption>Ugyanaz a Coulomb-erő négy egészen eltérő eloszlást hoz létre a külső elektronok viselkedésétől függően.</figcaption></figure>
  <p><b>Két pontos energiadefiníció:</b></p>
  <ol class="steps">
    <li><b>Kohéziós energia:</b> az a munka, amely ahhoz kell, hogy a kristályt nyugvó, végtelen távoli <i>semleges atomokra</i> szedjük szét. A nemesgázoknál apró ($\text{Ar}: 0{,}080\;\text{eV/atom}$), a kovalens kristályoknál és átmenetifémeknél viszont több elektronvolt.</li>
    <li><b>Rácsenergia (ionkristályoknál):</b> a szétbontási munka különálló, szabad <i>ionokra</i> ($\text{NaCl}$-nél $7{,}9\;\text{eV}$ ionpáronként).</li>
  </ol>
  <p>Minél mélyebb ez az energiaszint, annál magasabb az olvadáspont és annál merevebb a kristály. Kezdjük a legegyszerűbb esettel: a teljesen zárt héjú nemesgázokkal.</p>
  <span class="folio">51</span>
</section>

<section class="pg chap" data-name="3-1 · Van der Waals-vonzás és Pauli-taszítás">
  <p class="kicker">3-1, nemesgáz-kristályok</p>
  <h2>Miért vonzza egymást két semleges argonatom?</h2>
  <p class="dropcap">A nemesgáz-atomok (Ne, Ar, Kr, Xe) külső elektronhéja gömbszimmetrikus és teljesen zárt: átlagos dipólusmomentumuk pontosan nulla. Klasszikusan semmilyen erő nem hatna köztük. Mégis megfagynak FCC kristállyá. Honnan jön a vonzás?</p>
  <figure class="fig">${dipolusAbra}<figcaption>Két semleges atom elektronfelhője nullpont-rezgést végez: az azonos fázisú rezgés energiát nyer, és $1/R^6$-os vonzást kelt.</figcaption></figure>
  <p><b>A London-féle van der Waals-erő levezetése két csatolt oszcillátorral:</b> képzelj el két azonos, $R$ távolságban lévő 1D harmonikus dipólust ($x_1, x_2$ elektronkitéréssel, $C$ rugóállandóval, $\omega_0=\sqrt{C/m}$ sajátfrekvenciával). A két $p_1=qx_1$ és $p_2=qx_2$ dipólus közötti elektrosztatikus energia $R\gg x_1,x_2$ esetén $H_1\approx -\frac{2q^2 x_1 x_2}{4\pi\varepsilon_0 R^3}.$</p>
  <p>Vezessük be a szimmetrikus $x_s=\frac{x_1+x_2}{\sqrt 2}$ és antiszimmetrikus $x_a=\frac{x_1-x_2}{\sqrt 2}$ normálkoordinátákat. Ekkor a csatolás szétválik két független oszcillátorra, amelyek frekvenciái:</p>
  <div class="formula">$$\omega_\pm=\omega_0\sqrt{1\pm \alpha},\qquad \alpha=\frac{2q^2}{4\pi\varepsilon_0 C R^3}$$</div>
  <p>A két oszcillátor kvantummechanikai nullpont-energiájának összege $\frac{1}{2}\hbar(\omega_+ +\omega_-).$ Sorba fejtve $\sqrt{1\pm\alpha}\approx 1\pm\frac{1}{2}\alpha-\frac{1}{8}\alpha^2$ alakban, az első rendű tag kiesik, a másodrendű viszont <b>negatív marad</b>:</p>
  <div class="formula">$$\Delta U=\frac{1}{2}\hbar(\omega_+ +\omega_- -2\omega_0)\approx -\frac{1}{8}\hbar\omega_0\,\alpha^2=-\frac{A}{R^6}$$</div>
  <p><b>Rövid távon:</b> amikor az elektronfelhők átfednek, a <i>Pauli-féle kizárási elv</i> miatt az azonos spinű elektronoknak magasabb energiájú állapotba kell ugraniuk. Ez falmeredekségű taszítást kelt, amelyet empirikusan $B/R^{12}$ taggal modellezünk.</p>
  <span class="folio">52</span>
</section>

<section class="pg chap" data-name="3-1 · A Lennard–Jones-potenciál és az FCC rács">
  <p class="kicker">3-1, egyensúly és merevség</p>
  <h2>A Lennard–Jones-potenciál kristályban</h2>
  <p class="dropcap">A $1/R^{12}$ taszítást és a $-1/R^6$ vonzást egyetlen kétparaméteres görbe egyesíti: ez a <b>Lennard–Jones-potenciál</b> két $R$ távolságú atom között:</p>
  <div class="formula">$$U(R)=4\varepsilon\left[\left(\frac{\sigma}{R}\right)^{12}-\left(\frac{\sigma}{R}\right)^6\right]$$</div>
  <figure class="fig">${ljAbra}<figcaption>Egyetlen atompárnál $U(\sigma)=0,$ a minimum $R_{\text{pár}}=2^{1/6}\sigma\approx 1{,}122\,\sigma$ helyen van ($-\varepsilon$ mélységgel).</figcaption></figure>
  <p><b>Átmenet atompárról teljes FCC kristályra:</b> egy $N$ atomos kristályban minden $i$ atomot összegezünk az összes $j\ne i$ szomszéddal (a $\frac{1}{2}$ szorzó kivédi a kettős számolást). Ha a legközelebbi szomszédtávolság $R$, és a többi atom $p_{ij}R$ távolságra ül, akkor:</p>
  <div class="formula">$$U_{\text{tot}}(R)=2N\varepsilon\left[A_{12}\left(\frac{\sigma}{R}\right)^{12}-A_6\left(\frac{\sigma}{R}\right)^6\right]$$</div>
  <p>FCC rácsban a 12 legközelebbi szomszéd és a távolabbi héjak összege $A_{12}=\sum p_{ij}^{-12}=12{,}1319$ és $A_6=\sum p_{ij}^{-6}=14{,}4539.$ A $dU_{\text{tot}}/dR=0$ minimumfeltételből:</p>
  <ol class="steps">
    <li><b>Egyensúlyi távolság:</b> $\frac{R_0}{\sigma}=\left(\frac{2A_{12}}{A_6}\right)^{1/6}\approx 1{,}0902.$ Ez <i>univerzális</i> minden FCC nemesgázra (kicsit szorosabb az egyetlen pár $1{,}122\,\sigma$-jánál).</li>
    <li><b>Klasszikus kohéziós energia:</b> behelyettesítve $R_0$-t, $U_{\text{tot}}(R_0)/N=-2\varepsilon\frac{A_6^2}{4A_{12}}\approx -8{,}61\,\varepsilon.$</li>
    <li><b>Térfogati rugalmassági modulus:</b> $B=V\frac{d^2U}{dV^2},$ ahol FCC-ben az egy atomra jutó térfogat $V/N=R^3/\sqrt{2}.$</li>
  </ol>
  <span class="folio">53</span>
</section>

<section class="pg chap" data-name="3-1 · Kidolgozott feladatok">
  <p class="kicker">3-1, kidolgozott feladatok</p>
  <h2>Argon kristály paraméterei gázfázisú adatokból</h2>
  <ol class="steps">
    <li><b>Gázfázisú szórásból az argon Lennard–Jones-paraméterei $\varepsilon=1{,}67\times 10^{-21}\;\text{J}$ ($10{,}42\;\text{meV}$) és $\sigma=3{,}40\;\text{\AA}.$ Számold ki az FCC argonkristály egyensúlyi $R_0$ távolságát, klasszikus kohéziós energiáját és $B$ térfogati modulusát.</b>
      <br><i>1. lépés (távolság):</i> $R_0=1{,}0902\,\sigma=1{,}0902\cdot 3{,}40=3{,}707\;\text{\AA}.$ (A $0\;\text{K}$-ra extrapolált mért érték $3{,}76\;\text{\AA}:$ az apró tágulást a kvantumos nullpont-mozgás okozza.)
      <br><i>2. lépés (kohéziós energia):</i> $u_0=-8{,}610\,\varepsilon=-8{,}610\cdot 10{,}42\;\text{meV}=-0{,}0897\;\text{eV/atom}$ ($-8{,}66\;\text{kJ/mol}$). Az argon nullpont-energiája nagyjából $10\%$-kal csökkenti a kötést, így jutunk el a mért $0{,}080\;\text{eV/atom}$ ($7{,}74\;\text{kJ/mol}$) érték közelébe.
      <br><i>3. lépés (térfogati modulus):</i> $v(R)=R^3/\sqrt{2}$ miatt $\frac{dv}{dR}=\frac{3R^2}{\sqrt 2},$ és az egyensúlyban ($\frac{du}{dR}=0$) a láncszabály szerint $B=\frac{v_0}{(dv/dR)^2}\frac{d^2u}{dR^2}=\frac{\sqrt 2}{9R_0}\frac{d^2u}{dR^2}.$ Kétszer deriválva $u(R)$-t: $\frac{d^2u}{dR^2}=\frac{2\varepsilon}{R_0^2}\big[156 A_{12}(\sigma/R_0)^{12}-42 A_6(\sigma/R_0)^6\big].$ Behelyettesítve $\sigma/R_0=0{,}9173$: $B\approx 3{,}19\;\text{GPa}$ (lágy kristály, az acélhoz képest ötvenedakkora).</li>
    <li><b>Miért húzódik össze egy FCC kristály $1{,}090\,\sigma$-ra, miközben egy elszigetelt atompár egyensúlya $1{,}122\,\sigma$?</b>
      <br><i>1. lépés (szomszédok):</i> a $1/R^{12}$ taszítás szinte kizárólag a 12 legközelebbi szomszédtól jön ($A_{12}=12{,}13\approx 12$).
      <br><i>2. lépés (távolabbi vonzás):</i> a $-1/R^6$ vonzás viszont lassabban cseng le, így a második és harmadik szomszédhéj is érezhetően befelé húzza az atomot ($A_6=14{,}45\gt 12$). Ez a többletvonzás mintegy $3\%$-kal szorosabbra húzza a kristályt.</li>
  </ol>
  <span class="folio">54</span>
</section>

<section class="pg chap" data-name="3-2 · Ionos kristályok és a Born–Mayer-potenciál">
  <p class="kicker">3-2, ionos kristályok</p>
  <h2>Hogyan stabilizálja a rács a konyhasót?</h2>
  <p class="dropcap">Első pillantásra ellentmondásnak tűnik, hogy a nátrium átadja elektronját a klórnak. A nátrium ionizációs energiája $5{,}14\;\text{eV},$ a klór elektronaffinitása viszont csak $3{,}61\;\text{eV}.$ Két végtelen távoli semleges atomból $\text{Na}^+$ és $\text{Cl}^-$ iont készíteni tehát $5{,}14-3{,}61=1{,}53\;\text{eV}$ energiabefektetésbe kerül.</p>
  <p><b>Miért jön létre mégis azonnal a kristály?</b> Amint a töltött ionok egymás közelébe kerülnek, a hatalmas, hosszú hatótávú Coulomb-vonzás sokszorosan visszafizeti a $1{,}53\;\text{eV}$ költséget: a $\text{NaCl}$ rácsban egy ionpárra $-7{,}91\;\text{eV}$ rácsenergia jut, így a semleges atomokhoz képest $7{,}91-1{,}53=6{,}38\;\text{eV}$ tiszta nyereséggel (mért érték: $6{,}4\;\text{eV}$) áll össze a sókristály.</p>
  <p><b>A Born–Mayer-modell:</b> egy ionos kristályban az $i$ és $j$ ion közötti energia két részből áll: a rövid hatótávú, exponenciális Pauli-taszításból (csak a $z$ legközelebbi szomszédnál számít) és az összes ionpár közötti $\pm\frac{q^2}{4\pi\varepsilon_0 r_{ij}}$ Coulomb-kölcsönhatásból. $N$ darab ionpár teljes energiája:</p>
  <div class="formula">$$U_{\text{tot}}(R)=N\left(z\lambda\,e^{-R/\rho}-\frac{\alpha\,q^2}{4\pi\varepsilon_0 R}\right)$$</div>
  <p>Itt $R$ a legközelebbi szomszédok távolsága, $\lambda$ és $\rho$ a taszítás erőssége és hatótávja ($\rho\approx 0{,}3\;\text{\AA}$), $\alpha$ pedig a puszta geometriától függő <b>Madelung-állandó</b>:</p>
  <div class="formula">$$\alpha=\sum_{j\ne i}\frac{\pm 1}{p_{ij}},\qquad r_{ij}=p_{ij}\,R$$</div>
  <p>A plusz jel az ellentétes (vonzó), a mínusz jel az azonos töltésű (taszító) szomszédhoz tartozik. Mivel az $1/R$ lassan cseng le, a Madelung-összeg kiszámítása külön figyelmet kíván.</p>
  <span class="folio">55</span>
</section>

<section class="pg chap" data-name="3-2 · A Madelung-állandó levezetése">
  <p class="kicker">3-2, a rács geometriája</p>
  <h2>A Madelung-állandó 1D-ben és 3D-ben</h2>
  <p class="dropcap">Kezdjük egydimenziós, váltakozó $+q, -q$ ionlánccal ($R$ szomszédtávolság). Üljünk rá egy pozitív referencia-ionra, és haladjunk kifelé párban jobbra és balra:</p>
  <figure class="fig">${madelungAbra}<figcaption>1D ionláncban az $n$-edik szomszédpár távolsága $nR,$ előjele $(-1)^{n-1}$ (vonzás pozitívként számolva $\alpha$-ban).</figcaption></figure>
  <p><b>Pontos 1D levezetés:</b> az $1R$ távolságban lévő két negatív szomszéd $+2/1$-et ad, a $2R$-re lévő két pozitív $-2/2$-t, a $3R$-re lévő két negatív $+2/3$-ot, és így tovább:</p>
  <div class="formula">$$\alpha_{\text{1D}}=2\left(1-\frac{1}{2}+\frac{1}{3}-\frac{1}{4}+\dots\right)=2\ln(1+1)=2\ln 2\approx 1{,}3863$$</div>
  <p>Itt felhasználtuk a $\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\dots$ Taylor-sort $x=1$-ben.</p>
  <p><b>Mi a csapda 3D-ben?</b> Három dimenzióban a gömbhéjakon lévő ionok száma $R^2$-tel nő, a potenciál pedig csak $1/R$-rel csökken: ha gömbhéjanként összegeznénk, a részletösszegek nem konvergálnának, hanem ide-oda ugrálnának. A fizikai megoldás az <i>Evjen-módszer</i>: mindig elektromosan <b>semleges kockacellákkal</b> bővítjük az összeget (a lapon ülő ionok $\frac{1}{2}$, az élen ülők $\frac{1}{4}$, a sarkon ülők $\frac{1}{8}$ súllyal számítanak). Így már az első kockából 1% alatti hibával kijön a pontos érték:</p>
  <table class="mtab">
    <thead><tr><th>Szerkezet</th><th>Koordináció $z$</th><th>Madelung-állandó $\alpha$</th></tr></thead>
    <tbody>
      <tr><td><b>ZnS (cinkblende)</b></td><td>4</td><td>$1{,}6381$</td></tr>
      <tr><td><b>NaCl (konyhasó)</b></td><td>6</td><td>$1{,}7476$</td></tr>
      <tr><td><b>CsCl (cézium-klorid)</b></td><td>8</td><td>$1{,}7627$</td></tr>
    </tbody>
  </table>
  <span class="folio">56</span>
</section>

<section class="pg chap" data-name="3-2 · Egyensúlyi energia és kompresszibilitás">
  <p class="kicker">3-2, Born–Mayer egyensúly</p>
  <h2>Hogyan mérjük meg a taszítás $\rho$ hatótávját?</h2>
  <p class="dropcap">A Born–Mayer-képletben két ismeretlen taszítási paraméter szerepel ($\lambda$ és $\rho$). Mindkettőt kiejthetjük vagy megmérhetjük két kísérleti adatból: a röntgendiffrakcióval mért $R_0$ rácsállandóból és a $B$ térfogati modulusból.</p>
  <ol class="steps">
    <li><b>1. lépés ($\lambda$ kiejtése az egyensúlyból):</b> az egyensúlyi $R_0$ távolságban az energia minimális, tehát $\left.\frac{dU_{\text{tot}}}{dR}\right|_{R_0}=0:$
      <br>$-\frac{z\lambda}{\rho}e^{-R_0/\rho}+\frac{\alpha q^2}{4\pi\varepsilon_0 R_0^2}=0 \implies z\lambda\,e^{-R_0/\rho}=\frac{\rho}{R_0}\cdot\frac{\alpha q^2}{4\pi\varepsilon_0 R_0}.$</li>
    <li><b>2. lépés (egyensúlyi rácsenergia):</b> ezt visszaírva $U_{\text{tot}}(R_0)$-ba, eltűnik $z\lambda$, és megkapjuk a klasszikus Born–Mayer rácsenergia-képletet:
      <div class="formula">$$U_{\text{tot}}(R_0)=-\frac{N\alpha q^2}{4\pi\varepsilon_0 R_0}\left(1-\frac{\rho}{R_0}\right)$$</div>
      Mivel $\rho\approx 0{,}3\;\text{\AA}$ és $R_0\approx 3\;\text{\AA},$ a $\rho/R_0$ hányados nagyjából $0{,}10$: a Pauli-taszítás tehát a Coulomb-energia mindössze <b>10%-át</b> eszi meg, mégis ez akadályozza meg a kristály összeomlását.</li>
    <li><b>3. lépés ($\rho$ meghatározása a $B$ modulusból):</b> NaCl-szerkezetben egy $a=2R$ oldalú konvencionális kockában $4$ ionpár van, így $V=2NR^3.$ Innen $\frac{dV}{dR}=6NR^2,$ és $B=V\frac{d^2U}{dV^2}=\frac{1}{18NR_0}\left.\frac{d^2U_{\text{tot}}}{dR^2}\right|_{R_0}.$ Kétszer deriválva és behelyettesítve $z\lambda e^{-R_0/\rho}$-t:
      <div class="formula">$$B=\frac{\alpha q^2}{4\pi\varepsilon_0\cdot 18 R_0^4}\left(\frac{R_0}{\rho}-2\right)$$</div>
      Ha ismerjük $R_0$-t és $B$-t, egyetlen egyenletből megkapjuk $\rho$-t, abból pedig $U_{\text{tot}}(R_0)$-t.</li>
  </ol>
  <span class="folio">57</span>
</section>

<section class="pg chap" data-name="3-2 · Kidolgozott feladatok">
  <p class="kicker">3-2, kidolgozott feladatok</p>
  <h2>KCl rácsenergiája és nyomás alatti átalakulás</h2>
  <ol class="steps">
    <li><b>A kálium-klorid ($\text{KCl}$, NaCl-szerkezet) legközelebbi szomszédtávolsága $R_0=3{,}147\;\text{\AA},$ taszítási paramétere $\rho=0{,}326\;\text{\AA}.$ Számold ki egy ionpár Madelung-energiáját, teljes Born–Mayer rácsenergiáját (eV-ban és kJ/mol-ban) és $B$ térfogati modulusát.</b>
      <br><i>1. lépés (Madelung-tag):</i> a konstans $\frac{e^2}{4\pi\varepsilon_0}=14{,}40\;\text{eV}\cdot\text{\AA}.$ Így $u_{\text{Mad}}=-\frac{1{,}7476\cdot 14{,}40}{3{,}147}\approx -8{,}00\;\text{eV}.$
      <br><i>2. lépés (taszítási korrekció):</i> $\frac{\rho}{R_0}=\frac{0{,}326}{3{,}147}\approx 0{,}1036.$ Tehát $u_{\text{tot}}=-8{,}00\cdot(1-0{,}1036)\approx -7{,}17\;\text{eV}$ ionpáronként ($-692\;\text{kJ/mol};$ a mért rácsenergia $7{,}19\;\text{eV}$ körüli).
      <br><i>3. lépés (térfogati modulus):</i> $\frac{R_0}{\rho}-2=9{,}653-2=7{,}653.$ SI-ben $R_0=3{,}147\times 10^{-10}\;\text{m},$ így $B=\frac{1{,}7476\cdot 2{,}307\times 10^{-28}}{18\cdot (3{,}147\times 10^{-10})^4}\cdot 7{,}653\approx 17{,}5\;\text{GPa}$ (mért érték: $17{,}4\;\text{GPa}$).</li>
    <li><b>Miért nem minden alkáli-halogenid veszi fel a $\text{CsCl}$ szerkezetet, holott $\alpha_{\text{CsCl}}=1{,}7627$ nagyobb, mint $\alpha_{\text{NaCl}}=1{,}7476$?</b>
      <br><i>1. lépés (kicsi nyereség):</i> a Madelung-állandó előnye mindössze $0{,}86\%.$
      <br><i>2. lépés (taszítási ár):</i> $\text{CsCl}$-ben $z=8$ közeli szomszéd taszítja egymást a $\text{NaCl}$ $z=6$-ja helyett, ami a nagyobb taszítás miatt kissé megnöveli $R_0$-t, könnyen elvitte volna a $0{,}86\%$ előnyt.
      <br><i>3. lépés (nagy nyomás):</i> nagy nyomáson viszont a $p\Delta V$ térfogati munka a sűrűbben pakolt 8-as koordináció felé billenti a mérleget: a KCl és a NaCl is $\text{CsCl}$-szerkezetbe ugrik át kellően nagy nyomáson.</li>
  </ol>
  <span class="folio">58</span>
</section>

<section class="pg chap" data-name="3-3 · Kovalens, fémes és hidrogénkötés">
  <p class="kicker">3-3, további kötéstípusok</p>
  <h2>Kovalens háló, fémes tenger és hidrogénkötés</h2>
  <p class="dropcap">Nem minden kristály magyarázható gömbszimmetrikus párerőkkel. A periódusos rendszer közepe és a könnyű elemek három egészen eltérő kvantummechanikai stratégiát használnak.</p>
  <figure class="fig">${kotesHasonlitAbra}<figcaption>Balra: a kovalens kötés szigorú $109{,}5^\circ$-os tetraéderes irányokat rögzít. Jobbra: ionkristályban a méretarány szabja meg a koordinációt.</figcaption></figure>
  <ol class="steps">
    <li><b>Kovalens kötés (C, Si, Ge):</b> két szomszédos atom két ellentétes spinű vegyértékelektront oszt meg közös, a két mag <i>közé</i> összpontosuló molekulapályán. A négy $sp^3$ hibridpálya $109{,}5^\circ$-os tetraéderes irányokba mutat: ezért van a gyémántnak és a szilíciumnak mindössze $z=4$ szomszédja és $34\%$-os nyitott térkitöltése (16. lap). A szög elhajlítása sok energiába kerül, ezért a kovalens kristályok rendkívül kemények, de ridegek.</li>
    <li><b>Fémes kötés (Cu, Al, W, Na):</b> a vegyértékelektronok leszakadnak az egyes atomokról, és közös, a teljes kristályon szétterülő <i>elektrongázt</i> alkotnak. Kvantummechanikailag a delokalizáció megnöveli az elektron hullámhosszát, így csökkenti a mozgási energiáját ($p^2/2m$). Mivel ez a kötés nem irányított, a fémek sűrűn pakolnak (FCC, HCP, BCC), és az atomsíkok törés nélkül el tudnak csúszni egymáson (képlékenység).</li>
    <li><b>Hidrogénkötés (jég, $\text{HF}_2^-$, fehérjék):</b> a csupasz proton olyan apró, hogy két erősen elektronegatív atom ($\text{O}, \text{F}, \text{N}$) közé ékelődve mindössze $z=2$ szomszédot köt össze. A jégben ez nyitott, $4$-es koordinációjú hálót hoz létre, amely ritkább a folyékony víznél: ezért úszik a jég a vízen.</li>
  </ol>
  <span class="folio">59</span>
</section>

<section class="pg chap" data-name="3-3 · Atomi és ionsugarak">
  <p class="kicker">3-3, geometriai méretek</p>
  <h2>Atomi sugarak és a $r_+/r_-$ koordinációs küszöb</h2>
  <p class="dropcap">Bár az elektronfelhőnek nincs éles széle, a kísérlet azt mutatja, hogy az azonos kötéstípusú kristályokban az atomtávolság jó közelítéssel két állandó sugár összege (additivitás). A gyémántban $d_{\text{C–C}}=1{,}54\;\text{\AA},$ tehát $r_{\text{C}}=0{,}77\;\text{\AA};$ szilíciumban $d_{\text{Si–Si}}=2{,}35\;\text{\AA},$ így $r_{\text{Si}}=1{,}17\;\text{\AA}.$ A szilícium-karbid ($\text{SiC}$) mért kötéstávja $1{,}89\;\text{\AA},$ szinte pontosan $0{,}77+1{,}17=1{,}94\;\text{\AA}.$</p>
  <p><b>Kation és anion méretkülönbsége:</b> ha egy fématom lead egy elektront ($\text{Na}\to\text{Na}^+$), elveszíti a külső héját, és a mag erősebben összehúzza a maradékot (kicsi kation). Ha egy halogén felvesz egy elektront ($\text{Cl}\to\text{Cl}^-$), a többlet-elektron taszítása felfújja a felhőt (nagy anion).</p>
  <p><b>Geometriai koordinációs küszöbök:</b> keménygömb-modellben a kis $r_+$ kationnak érintenie kell a körülötte ülő $r_-$ anionokat anélkül, hogy az anionok egymásba nyomódnának. Ebből három tiszta geometriai határ adódik:</p>
  <ol class="steps">
    <li><b>8-as koordináció (CsCl kocka):</b> a kocka éle legalább $2r_-$, testátlója $2(r_+ + r_-)=\sqrt{3}\,a\ge 2\sqrt{3}\,r_-,$ innen $\frac{r_+}{r_-}\ge \sqrt{3}-1\approx 0{,}732.$</li>
    <li><b>6-os koordináció (NaCl oktaéder):</b> a négyzetlap éle $\ge 2r_-$, átlója $2(r_+ + r_-)=\sqrt{2}\cdot 2r_-,$ innen $\frac{r_+}{r_-}\ge \sqrt{2}-1\approx 0{,}414.$</li>
    <li><b>4-es koordináció (ZnS tetraéder):</b> egy $b$ élű kocka ellentétes csúcsain ülő anionok távolsága $b\sqrt{2}\ge 2r_-,$ a testközépig mért táv $\frac{\sqrt{3}}{2}b=r_+ + r_-,$ innen $\frac{r_+}{r_-}\ge \sqrt{\frac{3}{2}}-1\approx 0{,}225.$</li>
  </ol>
  <p>Ha a kation kisebb egy küszöbnél, már „lötyögne” a résben, ezért a kristály alacsonyabb koordinációs számú rácsba vált.</p>
  <span class="folio">60</span>
</section>

<section class="pg chap" data-name="3-4 · Rugalmas alakváltozás és feszültség">
  <p class="kicker">3-4, folytonos rugalmasságtan</p>
  <h2>Alakváltozási és feszültségi tenzor az alapoktól</h2>
  <p class="dropcap">Ha egy kristályra külső erőt fejtünk ki, vagy hanghullám halad át rajta, a távolságok kismértékben megváltoznak. Hosszú hullámhosszakon ($\lambda\gg a$) a kristályt folytonos rugalmas közegként kezelhetjük, de a belső <i>kristályszimmetriája</i> megmarad a merevségi állandókban.</p>
  <figure class="fig">${feszultsegAbra}<figcaption>Balra: az $e_{xy}$ nyírás elfordítja a derékszöget. Jobbra: ha $Y_x\ne X_y$ lenne, egy apró kocka végtelen szöggyorsulással pörögni kezdene.</figcaption></figure>
  <p><b>Alakváltozás (strain):</b> jelölje $\mathbf u(\mathbf r)=(u,v,w)$ a kristály $\mathbf r=(x,y,z)$ pontjának elmozdulását. Kis torzulásoknál hat független alakváltozási komponens írja le teljes egészében a helyi nyúlást és szögváltozást:</p>
  <div class="formula">$$\begin{aligned}e_{xx}&=\frac{\partial u}{\partial x},\quad e_{yy}=\frac{\partial v}{\partial y},\quad e_{zz}=\frac{\partial w}{\partial z}\\ e_{xy}&=\frac{\partial u}{\partial y}+\frac{\partial v}{\partial x},\quad e_{yz}=\frac{\partial v}{\partial z}+\frac{\partial w}{\partial y},\quad e_{zx}=\frac{\partial w}{\partial x}+\frac{\partial u}{\partial z}\end{aligned}$$</div>
  <p>Az első három a tengelyirányú relatív nyúlás; összegük, $\delta=e_{xx}+e_{yy}+e_{zz}=\frac{\Delta V}{V},$ a relatív <b>térfogatváltozás (dilatáció)</b>. A másik három a tengelypárok derékszögének eltorzulása (nyírás).</p>
  <p><b>Feszültség (stress):</b> az egységnyi felületre ható erő. A $X_y$ jelölésben a nagybetű ($X$) az erő irányát, az alsó index ($y$) pedig annak a lapnak a normálisát jelenti, amelyre az erő hat. Egy $\Delta x\Delta y\Delta z$ kocka nyugalmi forgatónyomaték-egyensúlya azonnal megköveteli, hogy $Y_x=X_y,$ $Z_y=Y_z,$ $X_z=Z_x,$ így a $9$ feszültségkomponensből is csak <b>6 független</b> marad.</p>
  <span class="folio">61</span>
</section>

<section class="pg chap" data-name="3-4 · Hooke-törvény és a köbös szimmetria">
  <p class="kicker">3-4, a szimmetria ereje</p>
  <h2>Hogyan lesz 36 merevségi állandóból mindössze 3?</h2>
  <p class="dropcap">Kis deformációkra minden feszültségkomponens lineáris függvénye a hat alakváltozásnak (általánosított Hooke-törvény). A $6\times 6$-os $C_{\alpha\beta}$ <b>rugalmas merevségi mátrixnak</b> (Voigt-indexelés: $1\to xx,$ $2\to yy,$ $3\to zz,$ $4\to yz,$ $5\to zx,$ $6\to xy$) elvileg $36$ eleme lenne. Lépésről lépésre csökkentsük le ezt egy köbös kristályban:</p>
  <ol class="steps">
    <li><b>36 $\longrightarrow$ 21 (energiasűrűség):</b> a rugalmas energiasűrűség $u=\frac{1}{2}\sum_{\alpha,\beta} C_{\alpha\beta} e_\alpha e_\beta,$ ahonnan $\sigma_\alpha=\frac{\partial u}{\partial e_\alpha}.$ Mivel a parciális deriválás sorrendje felcserélhető ($\frac{\partial^2 u}{\partial e_\alpha\partial e_\beta}=\frac{\partial^2 u}{\partial e_\beta\partial e_\alpha}$), a mátrix szimmetrikus: $C_{\alpha\beta}=C_{\beta\alpha}.$ Egy $6\times 6$-os szimmetrikus mátrixban $\frac{6\cdot 7}{2}=21$ független szám van.</li>
    <li><b>21 $\longrightarrow$ 9 (tükrözések):</b> köbös kristályban az $x\to -x$ tükrözés megfordítja $e_{xy}$ és $e_{zx}$ előjelét, de nem változtatja meg $e_{xx}, e_{yy}, e_{zz}, e_{yz}$-t. Mivel az $u$ energia nem változhat, minden páratlan előjelváltású vegyes szorzat ($e_{xx}e_{xy}$, $e_{yz}e_{xy}$ stb.) együtthatójának <b>nullának</b> kell lennie.</li>
    <li><b>9 $\longrightarrow$ 3 ($[111]$ háromfogású forgatás):</b> a kocka testátlója körüli $120^\circ$-os forgatás ciklikusan felcseréli a tengelyeket ($x\to y\to z\to x$). Ezért $e_{xx}^2, e_{yy}^2, e_{zz}^2$ együtthatói azonosak ($C_{11}$), a három vegyes nyúlásé azonos ($C_{12}$), és a három nyírásé is azonos ($C_{44}$).</li>
  </ol>
  <p>A teljes köbös energiasűrűség így mindössze <b>három állandóból</b> ($C_{11}, C_{12}, C_{44}$) épül fel:</p>
  <div class="formula">$$\begin{aligned}u&=\tfrac{1}{2}C_{11}(e_{xx}^2+e_{yy}^2+e_{zz}^2)+C_{12}(e_{xx}e_{yy}+e_{yy}e_{zz}+e_{zz}e_{xx})\\&\quad+\tfrac{1}{2}C_{44}(e_{xy}^2+e_{yz}^2+e_{zx}^2)\end{aligned}$$</div>
  <p>A feszültségek ennek egyszerű deriváltjai: $X_x=C_{11}e_{xx}+C_{12}(e_{yy}+e_{zz})$ és $X_y=C_{44}e_{xy}$ (ciklikusan $y, z$-re is).</p>
  <span class="folio">62</span>
</section>

<section class="pg chap" data-name="3-4 · Térfogati modulus, anizotrópia, stabilitás">
  <p class="kicker">3-4, fizikai jelentés</p>
  <h2>Térfogati modulus, Zener-anizotrópia és stabilitás</h2>
  <p class="dropcap">Mit mér pontosan a három $C_{11}, C_{12}, C_{44}$ szám? Nézzük meg három tiszta deformáción:</p>
  <ol class="steps">
    <li><b>Egyenletes összenyomás (hidrosztatikus nyomás):</b> ekkor $e_{xx}=e_{yy}=e_{zz}=\frac{1}{3}\delta,$ a nyírások nullák. Beírva a 62. lap képletébe: $u=\frac{1}{2}\cdot\frac{C_{11}+2C_{12}}{3}\,\delta^2.$ Mivel definíció szerint $u=\frac{1}{2}B\delta^2,$ a <b>térfogati modulus</b> pontosan:
      <div class="formula">$$B=\frac{C_{11}+2C_{12}}{3}$$</div></li>
    <li><b>Kétféle nyírás és a Zener-anizotrópia ($A$):</b> a kocka lapjával párhuzamos nyírás ($e_{xy}$) merevsége $C_{44}.$ Ha viszont $x$-irányban megnyújtjuk, $y$-ban ugyanannyival összenyomjuk ($e_{xx}=-e_{yy}=\epsilon$), ez egy $45^\circ$-kal elforgatott nyírás, amelynek energiája $u=(C_{11}-C_{12})\epsilon^2,$ hatásos nyírási modulusa tehát $\frac{1}{2}(C_{11}-C_{12}).$ Izotrop testben a két nyírási merevség egyenlő lenne; arányuk a <b>Zener-anizotrópia</b>:
      <div class="formula">$$A=\frac{2\,C_{44}}{C_{11}-C_{12}}$$</div>
      Ha $A=1,$ a kristály rugalmasan izotrop; ha $A\ne 1,$ az iránytól függ a merevsége.</li>
    <li><b>Born-stabilitási feltételek:</b> egy kristály csak akkor stabil, ha <i>bármilyen</i> kis deformáció növeli a belső energiáját ($u\gt 0$). A fenti három független alakváltozási módus pozitivitása adja a három híres feltételt:
      <br>$C_{11}+2C_{12}\gt 0,\quad C_{11}-C_{12}\gt 0,\quad C_{44}\gt 0.$</li>
  </ol>
  <p>Ha hőmérséklet vagy nyomás hatására ezek egyike nullához tart, a kristályrács <i>szerkezeti fázisátalakuláson</i> megy keresztül.</p>
  <span class="folio">63</span>
</section>

<section class="pg chap" data-name="3-4 · Kidolgozott feladatok">
  <p class="kicker">3-4, kidolgozott feladatok</p>
  <h2>Volfrám és réz összehasonlítása, Young-modulus</h2>
  <ol class="steps">
    <li><b>Kittel táblázata szerint a volfrám ($0\;\text{K}$) állandói $C_{11}=532{,}6,$ $C_{12}=204{,}9,$ $C_{44}=163{,}1\;\text{GPa};$ a rézé ($300\;\text{K}$) $C_{11}=168{,}4,$ $C_{12}=121{,}4,$ $C_{44}=75{,}4\;\text{GPa}.$ Számold ki mindkettőre a $B$ térfogati modulust, a Zener-anizotrópiát és a $[100]$ irányú $E_{[100]}$ Young-modulust.</b>
      <br><i>1. lépés (volfrám):</i> $B_{\text{W}}=\frac{532{,}6+2\cdot 204{,}9}{3}=314{,}1\;\text{GPa}.$ Anizotrópia: $A_{\text{W}}=\frac{2\cdot 163{,}1}{532{,}6-204{,}9}=\frac{326{,}2}{327{,}7}\approx 1{,}00.$ A volfrám a természet egyik legizotropabb köbös fémkristálya.
      <br><i>2. lépés (réz):</i> $B_{\text{Cu}}=\frac{168{,}4+2\cdot 121{,}4}{3}=137{,}1\;\text{GPa}.$ Anizotrópia: $A_{\text{Cu}}=\frac{2\cdot 75{,}4}{168{,}4-121{,}4}=\frac{150{,}8}{47{,}0}\approx 3{,}21.$ A réz egykristály erősen irányfüggő: a kockaéle mentén sokkal lágyabb, mint a testátlója mentén.
      <br><i>3. lépés (Young-modulus $[100]$-ban):</i> tiszta tengelyirányú húzásnál $X_x\ne 0,$ de $Y_y=Z_z=0.$ A 62. lap képletéből $0=C_{11}e_{yy}+C_{12}(e_{xx}+e_{yy}),$ tehát $e_{yy}=e_{zz}=-\frac{C_{12}}{C_{11}+C_{12}}e_{xx}$ (ez a Poisson-hatás). Visszaírva $X_x$-be:
      <br>$E_{[100]}=\frac{X_x}{e_{xx}}=\frac{(C_{11}-C_{12})(C_{11}+2C_{12})}{C_{11}+C_{12}}.$
      <br>Volfrámra $E_{[100]}=418{,}7\;\text{GPa},$ rézre mindössze $66{,}7\;\text{GPa}$ (a polikristályos réz átlaga $\sim 120\;\text{GPa}$ a sok irány átlagolása miatt).</li>
    <li><b>Ellenőrizd a Born-feltételeket a konyhasóra ($C_{11}=48{,}7,$ $C_{12}=12{,}4,$ $C_{44}=12{,}6\;\text{GPa}$), és határozd meg $A$-t.</b>
      <br><i>Megoldás:</i> $C_{11}+2C_{12}=73{,}5\gt 0,$ $C_{11}-C_{12}=36{,}3\gt 0,$ $C_{44}=12{,}6\gt 0$ (stabil). Anizotrópia: $A=\frac{25{,}2}{36{,}3}\approx 0{,}69\lt 1,$ pontosan ellentétes jellegű, mint a rézé ($A\gt 1$).</li>
  </ol>
  <span class="folio">64</span>
</section>

<section class="pg chap" data-name="3-5 · Rugalmas hullámok köbös kristályban">
  <p class="kicker">3-5, akusztikus hullámok</p>
  <h2>A rugalmas hullámegyenlet levezetése</h2>
  <p class="dropcap">Most eresszünk el egy kis zavarást a kristályban, és írjuk fel Newton második törvényét egy $\Delta x\,\Delta y\,\Delta z$ térfogatelemre. Ha a jobb oldali ($x+\Delta x$) lapon a húzófeszültség $X_x(x+\Delta x),$ a bal oldalin pedig $-X_x(x),$ akkor a különbségük $\frac{\partial X_x}{\partial x}\Delta x$ (szorozva a $\Delta y\,\Delta z$ lapfelülettel).</p>
  <figure class="fig">${kockaHullamAbra}<figcaption>A szemközti lapokon lévő feszültségek különbsége gyorsítja a $\rho\,\Delta V$ tömegű kristályelemet.</figcaption></figure>
  <p>Ugyanígy a felső–alsó és elülső–hátsó lapok $X_y$ és $X_z$ nyírófeszültségei is gyorsítják a kockát $x$-irányban. Elosztva a $\Delta V=\Delta x\Delta y\Delta z$ térfogattal:</p>
  <div class="formula">$$\rho\,\frac{\partial^2 u}{\partial t^2}=\frac{\partial X_x}{\partial x}+\frac{\partial X_y}{\partial y}+\frac{\partial X_z}{\partial z}$$</div>
  <p>Írjuk be a 62. lap köbös Hooke-törvényét ($X_x=C_{11}\frac{\partial u}{\partial x}+C_{12}(\frac{\partial v}{\partial y}+\frac{\partial w}{\partial z})$, $X_y=C_{44}(\frac{\partial u}{\partial y}+\frac{\partial v}{\partial x})$, $X_z=C_{44}(\frac{\partial u}{\partial z}+\frac{\partial w}{\partial x})$), és rendezzük össze a másodrendű deriváltakat:</p>
  <div class="formula">$$\begin{aligned}\rho\,\frac{\partial^2 u}{\partial t^2}&=C_{11}\frac{\partial^2 u}{\partial x^2}+C_{44}\left(\frac{\partial^2 u}{\partial y^2}+\frac{\partial^2 u}{\partial z^2}\right)\\&\quad+(C_{12}+C_{44})\left(\frac{\partial^2 v}{\partial x\partial y}+\frac{\partial^2 w}{\partial x\partial z}\right)\end{aligned}$$</div>
  <p>Az $y$- és $z$-irányú elmozdulásokra ($v, w$) a $x\to y\to z$ ciklikus cserével pontosan ugyanez a két csatolt egyenlet adódik. Ez a rendszer írja le a hang terjedését bármely irányban egy köbös kristályban.</p>
  <span class="folio">65</span>
</section>

<section class="pg chap" data-name="3-5 · Hangsebességek a főirányokban">
  <p class="kicker">3-5, [100], [110] és [111]</p>
  <h2>Longitudinális és transzverzális hangsebességek</h2>
  <p class="dropcap">Keressünk $(u,v,w)=(u_0,v_0,w_0)\,e^{i(\mathbf K\cdot\mathbf r-\omega t)}$ síkhullám-megoldásokat. Általános $\mathbf K$ irányban három független módus van, de a polarizációjuk nem szigorúan párhuzamos vagy merőleges $\mathbf K$-ra. A három főirányban ($[100], [110], [111]$) viszont szétválnak <b>egy tiszta longitudinális</b> ($v_L$) és <b>két tiszta transzverzális</b> ($v_{T1}, v_{T2}$) hullámra:</p>
  <figure class="fig">${polarHangAbra}<figcaption>A $(001)$ sík hangsebességei polárdiagramban. Volfrámnál ($A=1{,}00$) körök, réznél ($A=3{,}21$) látványos irányfüggés jelenik meg.</figcaption></figure>
  <ol class="steps">
    <li><b>$[100]$ irány ($\mathbf K=(K,0,0)$):</b> a 65. lap egyenletében csak $\frac{\partial^2}{\partial x^2}\to -K^2$ marad meg. Longitudinális ($u_0\ne 0$): $\rho\omega^2=C_{11}K^2\implies v_L=\sqrt{C_{11}/\rho}.$ Transzverzális ($v_0$ vagy $w_0$): $\rho\omega^2=C_{44}K^2\implies v_{T1}=v_{T2}=\sqrt{C_{44}/\rho}.$</li>
    <li><b>$[110]$ irány ($\mathbf K=\frac{K}{\sqrt 2}(1,1,0)$):</b> a $z$-polarizált transzverzális ($w_0$) független: $v_{T1}=\sqrt{C_{44}/\rho}.$ Az $x,y$ síkban az $u_0=v_0$ (longitudinális) és $u_0=-v_0$ (transzverzális) szimmetrikus/antiszimmetrikus kombinációk adnak tiszta módusokat:</li>
  </ol>
  <table class="mtab">
    <thead><tr><th>Irány</th><th>Long. $\rho v_L^2$</th><th>Transzv. $\rho v_{T1}^2$</th><th>Transzv. $\rho v_{T2}^2$</th></tr></thead>
    <tbody>
      <tr><td><b>$[100]$</b></td><td>$C_{11}$</td><td>$C_{44}$</td><td>$C_{44}$</td></tr>
      <tr><td><b>$[110]$</b></td><td>$\frac{1}{2}(C_{11}+C_{12}+2C_{44})$</td><td>$C_{44}$</td><td>$\frac{1}{2}(C_{11}-C_{12})$</td></tr>
      <tr><td><b>$[111]$</b></td><td>$\frac{1}{3}(C_{11}+2C_{12}+4C_{44})$</td><td>$\frac{1}{3}(C_{11}-C_{12}+C_{44})$</td><td>$\frac{1}{3}(C_{11}-C_{12}+C_{44})$</td></tr>
    </tbody>
  </table>
  <span class="folio">66</span>
</section>

<section class="pg chap" data-name="3-5 · Kidolgozott feladatok">
  <p class="kicker">3-5, kidolgozott feladatok</p>
  <h2>Hangsebességek szilíciumban és rézben</h2>
  <ol class="steps">
    <li><b>Számold ki a hangsebességeket szilíciumban ($C_{11}=166{,}0,$ $C_{12}=63{,}9,$ $C_{44}=79{,}6\;\text{GPa},$ $\rho=2329\;\text{kg/m}^3$) és rézben ($168{,}4,\;121{,}4,\;75{,}4\;\text{GPa},$ $\rho=8960\;\text{kg/m}^3$) a $[100]$ és $[110]$ irányokban.</b>
      <br><i>1. lépés (Si $[100]$):</i> $v_L=\sqrt{\frac{166{,}0\times 10^9}{2329}}\approx 8442\;\text{m/s},$ $v_T=\sqrt{\frac{79{,}6\times 10^9}{2329}}\approx 5846\;\text{m/s}.$
      <br><i>2. lépés (Si $[110]$):</i> $\rho v_L^2=\frac{166{,}0+63{,}9+159{,}2}{2}=194{,}55\;\text{GPa}\implies v_L\approx 9140\;\text{m/s}.$ A két transzverzális: $v_{T1}=5846\;\text{m/s}$ ($C_{44}$-gyel) és $v_{T2}=\sqrt{\frac{51{,}05\times 10^9}{2329}}\approx 4682\;\text{m/s}.$
      <br><i>3. lépés (Cu $[100]$ és $[110]$):</i> $[100]$-ban $v_L=4335\;\text{m/s},$ $v_T=2901\;\text{m/s}.$ $[110]$-ban $v_L=4959\;\text{m/s},$ $v_{T1}=2901\;\text{m/s},$ míg a síkbeli nyíróhullám $v_{T2}=\sqrt{\frac{23{,}5\times 10^9}{8960}}\approx 1619\;\text{m/s}.$ Az erős anizotrópia ($A=3{,}21$) miatt a két transzverzális hang közel kétszeres sebességkülönbséggel halad ugyanabban az irányban.</li>
    <li><b>Hogyan kapja meg egy kísérleti fizikus mindhárom $C_{11}, C_{12}, C_{44}$ állandót csupán három hangsebesség-mérésből?</b>
      <br><i>1. lépés:</i> $[100]$ irányban megméri $v_L$-t és $v_T$-t $\implies C_{11}=\rho v_L^2,$ $C_{44}=\rho v_T^2.$
      <br><i>2. lépés:</i> $[110]$ irányban megméri a lassú $v_{T2}$-t $\implies \frac{1}{2}(C_{11}-C_{12})=\rho v_{T2}^2,$ innen $C_{12}=C_{11}-2\rho v_{T2}^2.$ Egyetlen vágott egykristályból tehát a teljes merevségi tenzor meghatározható.</li>
  </ol>
  <span class="folio">67</span>
</section>

<section class="pg chap" data-name="3. fejezet · Együttes mélyítés">
  <p class="kicker">3. fejezet, elméleti összekapcsolás</p>
  <h2>Hol ér véget a folytonos rugalmasságtan?</h2>
  <p class="dropcap">Két lényeges kérdés köt át innen a következő fejezetekbe és a valódi anyagok mechanikájába:</p>
  <ol class="steps">
    <li><b>Híd a 4. fejezet fononjaihoz:</b> a 65. lap hullámegyenlete $\omega=vK$ lineáris diszperziót ad, tehát a hangsebesség nem függ a hullámhossztól. Ez pontosan addig igaz, amíg a hullámhossz sokkal nagyobb a rácsállandónál ($\lambda\gg a,$ azaz $K\ll \pi/a,$ a Brillouin-zóna közepe). Amint $\lambda$ megközelíti a $2a$-t, az atomok diszkrét elrendezése érvényesül, a görbe ellaposodik, és a Brillouin-zóna határán állóhullám alakul ki: ott kezdődik a 4. fejezet.</li>
    <li><b>Miért sokkal kisebb a valódi fémek szilárdsága az elméletinél?</b> Ha egy tökéletes kristályban egyszerre csúsztatunk el egy egész atomsíkot egy rácsállandónyival, a maximális elméleti nyírófeszültség nagyságrendileg $\tau_{\text{elm}}\approx C_{44}/(2\pi).$ Rézre ez $\sim 12\;\text{GPa}$ lenne, a tiszta egykristályos réz azonban már néhány $\text{MPa}$-nál (ezredrészénél) képlékenyen megfolyik. Az ok az 1. fejezetben említett <i>diszlokáció</i>: a kristály nem egyszerre szakítja el az egész sík kötéseit, hanem egyetlen vonalhiba vándorol végig rajta, mint egy ránc a szőnyegen.</li>
  </ol>
  <p>A rugalmas állandók ($C_{ij}$) mégis hibátlanul leírják a kis deformációkat és a hanghullámokat, mert a kis rezgések nem mozdítják ki maradandóan a diszlokációkat.</p>
  <span class="folio">68</span>
</section>

<section class="pg chap" data-name="Mérnöki kitérő · Ultrahang, kvarc, gyémánt">
  <p class="kicker">tudományos kitérő, kristályakusztika</p>
  <h2>Ultrahangos mérés, kvarcóra és a gyémánt</h2>
  <p class="dropcap">A 67. lapon látott $C_{ij}=\rho v^2$ kapcsolat nem elméleti játék, hanem a szilárdtestfizika egyik legpontosabb mérési módszere: az <b>ultrahangos visszhang-technika (pulse–echo)</b>.</p>
  <figure class="fig">${visszhangAbra}<figcaption>Egy $10\text{–}100\;\text{MHz}$-es piezoelektromos adó rövid hangimpulzust küld a párhuzamosra csiszolt kristályba, és méri a visszhangok $\Delta t=2L/v$ időközét.</figcaption></figure>
  <p>Egy néhány milliméteres kristályban az oda-vissza futási idő néhány mikroszekundum, amelyet nanoszekundumos pontossággal mérnek. A $C_{ij}$ állandók így 4 értékes jegyre ismertek $4\;\text{K}$-től szobahőmérsékletig.</p>
  <p class="subh">Kvarcrezonátorok és gyémánt</p>
  <p>A karórákban és számítógépekben lévő $32\,768\;\text{Hz}$-es kvarckristály saját rugalmas állóhullám-rezgése adja az órajelet: a speciális vágási szög gondoskodik róla, hogy a hőmérséklet-függés szobahőmérsékleten szinte nulla legyen. A spektrum másik végén a <b>gyémánt</b> áll: rövid, merev $sp^3$ kötései miatt $C_{11}=1076\;\text{GPa}$ ($B=442\;\text{GPa}$), kis sűrűségével ($\rho=3515\;\text{kg/m}^3$) párosulva a longitudinális hangsebesség $[100]$-ban $17{,}5\;\text{km/s},$ $[111]$-ben pedig $18{,}6\;\text{km/s}$ (ötvenötszöröse a levegőbeli hangsebességnek).</p>
  <span class="folio">69</span>
</section>

<section class="pg chap" data-name="3. fejezet · Összekötő feladat">
  <p class="kicker">3. fejezet, összekötő feladat</p>
  <h2>Konyhasó (NaCl) a kötéstől a hangsebességig négy szemmel</h2>
  <p class="dropcap">Kössük össze a fejezet két felét egyetlen kristályon. A $\text{NaCl}$-ről ismerjük a mikroszkopikus adatait ($R_0=2{,}820\;\text{\AA},$ $\rho_{\text{BM}}=0{,}321\;\text{\AA},$ $\alpha=1{,}7476$) és a makroszkopikus rugalmas állandóit ($C_{11}=48{,}7,$ $C_{12}=12{,}4,$ $C_{44}=12{,}6\;\text{GPa},$ sűrűség $\rho=2165\;\text{kg/m}^3$). Ellenőrizzük a kettő összhangját négy lépésben.</p>
  <ol class="steps">
    <li><b>Born–Mayer rácsenergia (55., 57. lap).</b> A Madelung-tag $u_{\text{Mad}}=-\frac{1{,}7476\cdot 14{,}40}{2{,}820}\approx -8{,}92\;\text{eV}.$ Mivel $\rho_{\text{BM}}/R_0=0{,}1138,$ a teljes rácsenergia $u_{\text{tot}}=-8{,}92\cdot(1-0{,}1138)\approx -7{,}91\;\text{eV}$ ($-763\;\text{kJ/mol}$). Semleges atomokhoz viszonyítva $7{,}91-5{,}14+3{,}61=6{,}38\;\text{eV}.$</li>
    <li><b>Két független út a térfogati modulusra (57., 63. lap).</b> A mikroszkopikus Born–Mayer-képletből ($\frac{R_0}{\rho_{\text{BM}}}-2=6{,}785$): $B_{\text{BM}}\approx 24{,}0\;\text{GPa}.$ A makroszkopikus rugalmas állandókból: $B_{\text{rug}}=\frac{48{,}7+2\cdot 12{,}4}{3}=24{,}5\;\text{GPa}.$ A két egészen eltérő világ $2\%$-on belül egyezik.</li>
    <li><b>Zener-anizotrópia (63., 64. lap).</b> $A=\frac{2\cdot 12{,}6}{48{,}7-12{,}4}\approx 0{,}69\lt 1.$ A rézzel ellentétben a konyhasó a $[100]$ kockaél irányában merevebb, mint $[110]$-ben.</li>
    <li><b>Hangsebességek (66. lap).</b> $[100]$-ban $v_L=\sqrt{48{,}7\times 10^9/2165}\approx 4743\;\text{m/s},$ $v_T\approx 2412\;\text{m/s}.$ $[110]$-ben $v_L$ lecsökken $4464\;\text{m/s}$-ra, a két transzverzális pedig $2412\;\text{m/s}$ és $2895\;\text{m/s}$ lesz.</li>
  </ol>
  <span class="folio">70</span>
</section>

<section class="pg chap" data-name="3. fejezet · Összegzés">
  <p class="kicker">3. fejezet, összegzés</p>
  <h2>A kristálykötés és rugalmasság eszköztára</h2>
  <p class="dropcap">Ebben a fejezetben összekapcsoltuk az atomok közötti kvantum- és Coulomb-erőket a makroszkopikus merevséggel és a hanghullámokkal.</p>
  <table class="mtab">
    <thead><tr><th>Fogalom</th><th>Képlet</th><th>Jelentés</th></tr></thead>
    <tbody>
      <tr><td><b>Lennard–Jones</b></td><td>$4\varepsilon[(\sigma/R)^{12}-(\sigma/R)^6]$</td><td>Nemesgáz: $R_0=1{,}090\sigma$ (FCC)</td></tr>
      <tr><td><b>Born–Mayer</b></td><td>$U_0=-\frac{N\alpha q^2}{4\pi\varepsilon_0 R_0}(1-\frac{\rho}{R_0})$</td><td>Ionos rács: Pauli $\sim 10\%$ ár</td></tr>
      <tr><td><b>Madelung $\alpha$</b></td><td>1D: $2\ln 2$; NaCl: $1{,}7476$</td><td>Tiszta geometriai Coulomb-összeg</td></tr>
      <tr><td><b>Köbös $C_{ij}$</b></td><td>$C_{11}, C_{12}, C_{44}$ ($36\to 3$)</td><td>Szimmetria redukálja a tenzort</td></tr>
      <tr><td><b>Térfogati $B$</b></td><td>$B=\frac{1}{3}(C_{11}+2C_{12})$</td><td>Hidrosztatikus összenyomhatóság</td></tr>
      <tr><td><b>Anizotrópia $A$</b></td><td>$A=2C_{44}/(C_{11}-C_{12})$</td><td>$A=1$: izotrop (W); Cu: $3{,}21$</td></tr>
      <tr><td><b>Hang $[100]$</b></td><td>$v_L=\sqrt{C_{11}/\rho},\;v_T=\sqrt{C_{44}/\rho}$</td><td>Hosszúhullámú fonon-határ</td></tr>
    </tbody>
  </table>
  <p><b>Merre tovább?</b> Most, hogy ismerjük a kötőerőket és a hosszúhullámú hangot, a 4. fejezetben belelépünk a rácsba: <i>hogyan rezegnek maguk a diszkrét atomok, miért születnek meg a fononok, és hogyan magyarázzák a szilárd testek fajhőjét?</i></p>
  <span class="folio">71</span>
</section>

<section class="pg chap" data-name="3. fejezet · Feladatbank">
  <p class="kicker">3. fejezet, gyakorlás</p>
  <h2>Önálló feladatok</h2>
  <ol class="steps">
    <li><b>Kripton (FCC) kötése.</b> A kripton Lennard–Jones-paraméterei $\varepsilon=2{,}25\times 10^{-21}\;\text{J}$ és $\sigma=3{,}65\;\text{\AA}.$ Számold ki az egyensúlyi $R_0$ távolságot és a klasszikus kohéziós energiát (eV/atom).
      <br><i>Ellenőrzés:</i> $R_0=1{,}0902\,\sigma\approx 3{,}98\;\text{\AA},$ $u_0=-8{,}610\,\varepsilon\approx -0{,}121\;\text{eV/atom}.$</li>
    <li><b>1D Madelung-konvergencia.</b> Hasonlítsd össze az $\alpha_{\text{1D}}=2(1-\frac{1}{2}+\frac{1}{3}-\dots)$ sor első 3 tagjának összegét a pontos $2\ln 2$ értékkel.
      <br><i>Ellenőrzés:</i> $2\cdot\frac{5}{6}=1{,}667$ vs. $1{,}386$ ($20\%$ hiba még a 3. tagnál is: ezért kell az Evjen-módszer).</li>
    <li><b>CsCl vs. NaCl előny.</b> Hány százalékkal nagyobb a CsCl Madelung-állandója ($1{,}7627$) a NaCl-énél ($1{,}7476$)?
      <br><i>Ellenőrzés:</i> $1{,}7627/1{,}7476-1\approx +0{,}86\%.$</li>
    <li><b>Alumínium anizotrópiája.</b> Szobahőmérsékleten az alumínium állandói $C_{11}=106{,}8,$ $C_{12}=60{,}7,$ $C_{44}=28{,}2\;\text{GPa}.$ Számold ki $B$-t és a Zener-anizotrópiát.
      <br><i>Ellenőrzés:</i> $B=76{,}1\;\text{GPa},$ $A=1{,}22$ (enyhén anizotrop).</li>
    <li><b>Ultrahangos visszhang idő.</b> Mennyi idő telik el két egymást követő visszhang között egy $L=10{,}0\;\text{mm}$ vastag szilíciumkristályon $[100]$ longitudinális hullámmal ($v_L=8442\;\text{m/s}$)?
      <br><i>Ellenőrzés:</i> $\Delta t=2L/v_L=0{,}020/8442\approx 2{,}37\;\mu\text{s}.$</li>
  </ol>
  <span class="folio">72</span>
</section>

<section class="pg chap" data-name="Kísérlet · Kötési görbe és kristályhangok (útmutató)">
  <p class="kicker">3. fejezet, interaktív kísérlet</p>
  <h2>Húzd meg a kötést, és figyeld a kristály hangját</h2>
  <p class="dropcap">A szemközti labor két összetartozó képet mutat egymás mellett. Balra a normalizált $U(R)/|U_0|$ kötési potenciálgödör látszik: a vörös pontot a <i>távolság</i> csúszkával tologathatod, a rajta lévő nyíl pedig a visszatérítő $F=-dU/dR$ erőt jelzi (vörös: taszítás, cián: vonzás).</p>
  <p>Jobbra a választott köbös kristály három akusztikus hangsebesség-módusa látszik polárdiagramban a $(001)$ síkban: arany a longitudinális ($v_L$), cián a $[001]$ polarizált transzverzális ($v_{T1}$), vörös pedig a síkbeli transzverzális ($v_{T2}$).</p>
  <ol class="steps">
    <li><b>Aszimmetrikus potenciálfal:</b> húzd az $R/R_0$ csúszkát $0{,}90$-re, majd $1{,}30$-ra. Figyeld meg, mennyivel meredekebb a Pauli-taszítás fala balra, mint a vonzás lejtője jobbra (ebből születik majd a hőtágulás is).</li>
    <li><b>Izotrop vs. anizotrop kristály:</b> válts sorban <i>Volfrám</i> ($A=1{,}00$), <i>Réz</i> ($A=3{,}21$) és <i>NaCl</i> ($A=0{,}69$) között. Nézd meg, hogyan simul körökké a volfrám, és hogyan fordul el $45^\circ$-kal a csúcs a NaCl és a réz között.</li>
    <li><b>Anizotrópia csúszka:</b> húzd végig az $A$ csúszkát $0{,}45$-től $3{,}50$-ig, és figyeld meg az $A=1{,}00$ átmeneti pontot, ahol $v_{T1}$ és $v_{T2}$ összeér.</li>
  </ol>
  <span class="folio">73</span>
</section>

<section class="pg demo-page" data-name="Kísérlet · Kötési görbe és kristályhangok">
  <div class="demo-head"><h3>Kötés és kristályhangok</h3><span>Potenciálgödör és (001) sebességek</span></div>
  <div class="demo" data-demo="kittel-c">
    <div class="dcv"><canvas aria-label="Balra normalizált kötési potenciál mozgatható atompárral, jobbra a köbös kristály (001) síkbeli hangsebesség-polárdiagramja"></canvas></div>
    <div class="demo-ctl">
      <div class="chips" role="group" aria-label="Kristály kiválasztása">
        <button class="chip" type="button" data-mat="nacl">NaCl</button>
        <button class="chip" type="button" data-mat="w">Volfrám</button>
        <button class="chip on" type="button" data-mat="cu">Réz</button>
        <button class="chip" type="button" data-mat="dia">Gyémánt</button>
      </div>
      <div class="rowc"><label for="kt3-r">távolság R/R₀</label><input id="kt3-r" type="range" data-k="rr" min="0.84" max="1.85" step="0.02" value="1.12"><span class="val" data-v="rr">1,12</span></div>
      <div class="rowc"><label for="kt3-a">anizotrópia A</label><input id="kt3-a" type="range" data-k="an" min="0.45" max="3.50" step="0.05" value="3.21"><span class="val" data-v="an">3,21</span></div>
      <div class="readout"><span>U/|U₀|: <b data-u>—</b></span><span>erő: <b data-f>—</b></span><span>v_L: <b data-vl>—</b></span><span>v_T [110]: <b data-vt>—</b></span></div>
    </div>
  </div>
  <p class="demo-note">Balra arany az U(R) görbe és a vörös/cián erőnyíl; jobbra arany v_L, cián v_T1, vörös v_T2 a (001) síkban.</p>
  <span class="folio">74</span>
</section>
`,3);
}
