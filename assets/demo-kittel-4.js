'use strict';
/* Kísérlet: VII. kötet, 4. fejezet — Kétatomos fonondiszperzió és Debye-fajhő */
(function(){
const KV=window.KV;if(!KV)return;

function fnum(x,d){return x.toFixed(d).replace('.',',').replace('-','−');}

/* Pontos normalizált Debye C_V / (3 N k_B) numerikus integrálással */
function debyeNorm(t){
 if(t<=0.002)return 0;
 const xD=1/t;
 if(xD>60)return (4*Math.pow(Math.PI,4)/5)*t*t*t;
 const N=90,dx=xD/N;
 let s=0;
 for(let i=1;i<=N;i++){
  const x=(i-0.5)*dx,ex=Math.exp(x),d=ex-1;
  if(d>1e-12&&isFinite(ex))s+=(x*x*x*x*ex)/(d*d);
 }
 return Math.min(1,3*t*t*t*s*dx);
}

/* Normalizált Einstein C_V / (3 N k_B) Theta_E = 0,75 Theta_D paraméterrel */
function einsteinNorm(t){
 if(t<=0.005)return 0;
 const x=0.75/t;
 if(x>60)return 0;
 const ex=Math.exp(x);
 return (x*x*ex)/((ex-1)*(ex-1));
}

/* Kétatomos 1D lánc (C=1, M2=1, M1=ratio) frekvenciái és amplitúdóaránya */
function diat(ka,ratio,opt){
 const s=Math.sin(ka*0.5);
 const b=1/ratio+1;
 const disc=Math.sqrt(Math.max(0,b*b-4*s*s/ratio));
 const w2=opt?(b+disc):(b-disc);
 const w=Math.sqrt(Math.max(0,w2));
 /* sajátvektor u1/u2 arány: (2 - ratio*w^2) u1 = 2 cos(ka/2) u2 */
 const num=2*Math.cos(ka*0.5),den=2-ratio*w2;
 let amp=Math.abs(den)>1e-5?num/den:(opt?-1:1);
 if(Math.abs(amp)>2.5)amp=Math.sign(amp)*2.5;
 return {w,amp};
}

KV.reg('kittel-d',el=>{
 const cv=el.querySelector('canvas');if(!cv)return;
 const bModes=[...el.querySelectorAll('.chip[data-mode]')];
 const bAnim=el.querySelector('.chip[data-anim]');
 const cK=el.querySelector('input[data-k="ka"]');
 const cT=el.querySelector('input[data-k="tt"]');
 const vK=el.querySelector('[data-v="ka"]');
 const vT=el.querySelector('[data-v="tt"]');
 const outW=el.querySelector('[data-w]');
 const outVg=el.querySelector('[data-vg]');
 const outCv=el.querySelector('[data-cv]');
 const outM=el.querySelector('[data-mod]');

 let mode='ac';   /* 'ac' | 'opt' | 'mono' */
 let kaFrac=0.42; /* Ka / pi */
 let tFrac=0.45;  /* T / Theta_D */
 let anim=false,phase=0,rafId=0;

 /* előre kiszámolt Debye/Einstein görbe pontjai */
 const curveT=[],curveD=[],curveE=[];
 for(let i=0;i<=120;i++){
  const t=2.0*i/120;
  curveT.push(t);curveD.push(debyeNorm(t));curveE.push(einsteinNorm(t));
 }

 function rajz(){
  const {ctx,w,h}=KV.fit(cv);
  if(w<40||h<40)return;

  const ratio=(mode==='mono')?1.0:2.5;
  const isOpt=(mode==='opt');
  const ka=kaFrac*Math.PI;
  const wMax=Math.sqrt(2*(1/ratio+1)); /* optikai csúcs K=0-nál */
  const vs=Math.sqrt(2/(ratio+1));     /* hosszúhullámú sebesség a=1 egységben */

  ctx.fillStyle='#101218';ctx.fillRect(0,0,w,h);
  const split=Math.round(w*0.52);
  ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(split,14);ctx.lineTo(split,h-14);ctx.stroke();

  /* === BAL FELSŐ: DISZPERZIÓS GÖRBE omega(K) === */
  const lx0=38,lx1=split-16,ly0=30,ly1=Math.round(h*0.64);
  const pw=lx1-lx0,ph=ly1-ly0;
  const tx=f=>lx0+f*pw;
  const ty=om=>ly1-(om/(wMax*1.08))*ph;

  ctx.fillStyle='rgba(232,226,214,0.74)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('FONON-DISZPERZIÓ ω(K) ÉS 1D LÁNC',14,18);

  /* tiltott frekvenciarés sávja kétatomos esetben */
  if(ratio>1.01){
   const wAcTop=Math.sqrt(2/ratio),wOptBot=Math.sqrt(2);
   ctx.fillStyle='rgba(232,93,86,0.10)';
   ctx.fillRect(lx0,ty(wOptBot),pw,ty(wAcTop)-ty(wOptBot));
   ctx.fillStyle='rgba(232,93,86,0.62)';ctx.font='9px ui-monospace,monospace';ctx.textAlign='right';
   ctx.fillText('tiltott rés',lx1-4,(ty(wOptBot)+ty(wAcTop))*0.5+3);
  }

  /* tengelyek és zónahatár */
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(lx0,ly1);ctx.lineTo(lx1,ly1);ctx.moveTo(lx0,ly0);ctx.lineTo(lx0,ly1);ctx.stroke();
  ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(255,255,255,0.22)';
  ctx.beginPath();ctx.moveTo(lx1,ly0);ctx.lineTo(lx1,ly1);ctx.stroke();ctx.setLineDash([]);

  /* akusztikus és optikai görbe */
  function drawBranch(opt,col){
   ctx.strokeStyle=col;ctx.lineWidth=2.2;ctx.beginPath();
   for(let i=0;i<=80;i++){
    const f=i/80,om=diat(f*Math.PI,ratio,opt).w;
    if(i===0)ctx.moveTo(tx(f),ty(om));else ctx.lineTo(tx(f),ty(om));
   }
   ctx.stroke();
  }
  drawBranch(false,'#e5b85c');
  drawBranch(true,'#e85d56');

  /* aktuális K pont + csoportsebesség érintő */
  const cur=diat(ka,ratio,isOpt);
  const dk=0.01;
  const vg=(diat(Math.min(Math.PI,ka+dk),ratio,isOpt).w-diat(Math.max(0,ka-dk),ratio,isOpt).w)/(Math.min(Math.PI,ka+dk)-Math.max(0,ka-dk));
  const px=tx(kaFrac),py=ty(cur.w);
  ctx.fillStyle=isOpt?'#e85d56':'#e5b85c';
  ctx.beginPath();ctx.arc(px,py,5,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke();

  ctx.fillStyle='rgba(232,226,214,0.62)';ctx.font='9.5px ui-monospace,monospace';
  ctx.textAlign='center';
  ctx.fillText('0',lx0,ly1+12);ctx.fillText('π/2a',tx(0.5),ly1+12);ctx.fillText('π/a',lx1,ly1+12);
  ctx.textAlign='left';ctx.fillStyle='#e5b85c';ctx.fillText('akuszt.',lx0+5,ly1-6);
  ctx.fillStyle='#e85d56';ctx.fillText('optikai',lx0+5,ty(wMax)+12);

  /* === BAL ALSÓ: ÉLŐ 1D ATOMLÁNC === */
  const cyCh=Math.round(h*0.84);
  const nPairs=6,xStart=24,xEnd=split-22,cellW=(xEnd-xStart)/nPairs;
  const ampScale=Math.min(10,cellW*0.24);
  const uNorm=1/Math.max(1,Math.abs(cur.amp));
  const pos=[];
  for(let s=0;s<nPairs;s++){
   const x1Base=xStart+(s+0.25)*cellW;
   const x2Base=xStart+(s+0.75)*cellW;
   const u1=ampScale*uNorm*cur.amp*Math.sin(s*ka-phase);
   const u2=ampScale*uNorm*Math.sin((s+0.5)*ka-phase);
   pos.push({x:x1Base+u1,big:true},{x:x2Base+u2,big:false});
  }
  ctx.strokeStyle='rgba(255,255,255,0.28)';ctx.lineWidth=1.4;
  ctx.beginPath();
  pos.forEach((p,i)=>{if(i===0)ctx.moveTo(p.x,cyCh);else ctx.lineTo(p.x,cyCh);});
  ctx.stroke();
  pos.forEach(p=>{
   const r=(mode==='mono')?5.2:(p.big?6.4:4.2);
   ctx.fillStyle=(mode==='mono')?'#e5b85c':(p.big?'#e5b85c':'#62c6d4');
   ctx.beginPath();ctx.arc(p.x,cyCh,r,0,Math.PI*2);ctx.fill();
  });
  ctx.fillStyle='rgba(232,226,214,0.56)';ctx.font='9px ui-monospace,monospace';ctx.textAlign='center';
  ctx.fillText(mode==='mono'?'egyatomos lánc (M₁ = M₂)':(isOpt?'optikai: szomszédok ellenfázisban':'akusztikus: szomszédok azonos fázisban'),(xStart+xEnd)*0.5,h-10);

  /* === JOBB PANEL: DEBYE ÉS EINSTEIN FAJHŐ C_V(T)/(3Nk_B) === */
  const rx0=split+38,rx1=w-16,ry0=34,ry1=h-38;
  const rw=rx1-rx0,rh=ry1-ry0;
  const rx=t=>rx0+(t/2.0)*rw;
  const ry=c=>ry1-(c/1.12)*rh;

  ctx.fillStyle='rgba(232,226,214,0.74)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('FAJHŐ C_V(T) / (3Nk_B)',split+14,18);

  /* tengelyek és Dulong-Petit 1,00 határ */
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(rx0,ry1);ctx.lineTo(rx1,ry1);ctx.moveTo(rx0,ry0);ctx.lineTo(rx0,ry1);ctx.stroke();
  ctx.setLineDash([4,3]);ctx.strokeStyle='rgba(255,255,255,0.28)';
  ctx.beginPath();ctx.moveTo(rx0,ry(1));ctx.lineTo(rx1,ry(1));ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='rgba(232,226,214,0.55)';ctx.font='9px ui-monospace,monospace';ctx.textAlign='right';
  ctx.fillText('Dulong–Petit (1,0)',rx1-2,ry(1)-5);

  /* Einstein görbe (cián szaggatott) */
  ctx.setLineDash([4,3]);ctx.strokeStyle='#62c6d4';ctx.lineWidth=1.5;ctx.beginPath();
  curveT.forEach((t,i)=>{if(i===0)ctx.moveTo(rx(t),ry(curveE[i]));else ctx.lineTo(rx(t),ry(curveE[i]));});
  ctx.stroke();ctx.setLineDash([]);

  /* Debye görbe (arany) */
  ctx.strokeStyle='#e5b85c';ctx.lineWidth=2.3;ctx.beginPath();
  curveT.forEach((t,i)=>{if(i===0)ctx.moveTo(rx(t),ry(curveD[i]));else ctx.lineTo(rx(t),ry(curveD[i]));});
  ctx.stroke();

  /* 300 K referenciapontok (Gyémánt 0,135, Si 0,465, Cu 0,875) */
  [['C',300/2230],['Si',300/645],['Cu',300/343]].forEach(([lbl,tr])=>{
   const cxp=rx(tr),cyp=ry(debyeNorm(tr));
   ctx.fillStyle='rgba(232,226,214,0.65)';
   ctx.beginPath();ctx.arc(cxp,cyp,2.8,0,Math.PI*2);ctx.fill();
   ctx.font='9px ui-monospace,monospace';ctx.textAlign='center';
   ctx.fillText(lbl,cxp,cyp-8);
  });

  /* Aktuális T/Theta_D pont */
  const cvNow=debyeNorm(tFrac);
  const mx=rx(tFrac),my=ry(cvNow);
  ctx.setLineDash([2,3]);ctx.strokeStyle='rgba(232,93,86,0.5)';
  ctx.beginPath();ctx.moveTo(mx,ry1);ctx.lineTo(mx,my);ctx.moveTo(rx0,my);ctx.lineTo(mx,my);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#e85d56';ctx.beginPath();ctx.arc(mx,my,5,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke();

  ctx.fillStyle='rgba(232,226,214,0.62)';ctx.font='9.5px ui-monospace,monospace';ctx.textAlign='center';
  ctx.fillText('0',rx0,ry1+13);ctx.fillText('0,5',rx(0.5),ry1+13);ctx.fillText('1,0',rx(1.0),ry1+13);ctx.fillText('2,0 Θ_D',rx(2.0)-8,ry1+13);
  ctx.textAlign='right';ctx.fillText('0',rx0-6,ry1+3);ctx.fillText('0,5',rx0-6,ry(0.5)+3);ctx.fillText('1,0',rx0-6,ry(1.0)+3);
  ctx.textAlign='left';ctx.fillStyle='#e5b85c';ctx.fillText('Debye (T³)',rx(0.95),ry(0.32));
  ctx.fillStyle='#62c6d4';ctx.fillText('Einstein',rx(0.95),ry(0.18));

  /* kijelzők */
  if(vK)vK.textContent=fnum(kaFrac,2);
  if(vT)vT.textContent=fnum(tFrac,2);
  if(outW)outW.textContent=fnum(cur.w/wMax,2);
  if(outVg)outVg.textContent=fnum(Math.abs(vg)/vs,2);
  if(outCv)outCv.textContent=fnum(cvNow*24.94,1)+' J/molK';
  if(outM)outM.textContent=(kaFrac>0.97?'állóhullám':(isOpt?'optikai':'akusztikus'));
 }

 function tick(){
  if(!anim)return;
  const ratio=(mode==='mono')?1.0:2.5;
  const om=diat(kaFrac*Math.PI,ratio,mode==='opt').w;
  phase=(phase+0.07*Math.max(0.25,om))%(Math.PI*2);
  rajz();
  rafId=requestAnimationFrame(tick);
 }

 bModes.forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;
  bModes.forEach(q=>q.classList.toggle('on',q===b));
  rajz();
 });
 if(bAnim)bAnim.onclick=()=>{
  anim=!anim;bAnim.classList.toggle('on',anim);
  if(anim)tick();else cancelAnimationFrame(rafId);
 };
 if(cK)cK.oninput=()=>{kaFrac=+cK.value;rajz();};
 if(cT)cT.oninput=()=>{tFrac=+cT.value;rajz();};

 if(cK)cK.value=kaFrac.toFixed(2);
 if(cT)cT.value=tFrac.toFixed(2);
 KV.onResize(cv,rajz);
 rajz();
});
})();
