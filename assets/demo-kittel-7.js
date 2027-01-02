'use strict';
/* Kísérlet: VII. kötet, 7. fejezet — Félvezető sávdiagram, Fermi-szint és adalékolás */
(function(){
const KV=window.KV;if(!KV)return;

const KB_EV=8.617333262e-5; /* eV / K */
const E_Q=1.602176634e-19;
const N0_300=2.509e19;      /* cm^-3 (m*=m, 300 K) */

/* Kittel 8. fejezet 1., 3., 5. táblázat adatai */
const ANYAG={
 si:  {nev:'Si',   eg:1.11, mc:1.08, mv:0.56, ed:0.045, mue:1350, muh:480},
 ge:  {nev:'Ge',   eg:0.66, mc:0.56, mv:0.37, ed:0.012, mue:3600, muh:1800},
 gaas:{nev:'GaAs', eg:1.43, mc:0.066,mv:0.50, ed:0.006, mue:8000, muh:300}
};

function fnum(x,d){return x.toFixed(d).replace('.',',').replace('-','−');}
function fsci(x){
 if(x<=0||!isFinite(x))return '0';
 let e=Math.floor(Math.log10(x)),m=x/Math.pow(10,e);
 if(m>=9.95){m=1;e+=1;}
 return fnum(m,1)+'·10^'+e;
}

/* Egzakt töltéssemlegesség: n(mu) = p(mu) + Nd+ (Ev = 0, Ec = eg) */
function solveCarrier(m,T,Nd){
 const kT=KB_EV*T;
 const tf=Math.pow(T/300,1.5);
 const Nc=N0_300*Math.pow(m.mc,1.5)*tf;
 const Nv=N0_300*Math.pow(m.mv,1.5)*tf;
 const ni=Math.sqrt(Nc*Nv)*Math.exp(-m.eg/(2*kT));
 if(Nd<=0){
  const mu=0.5*m.eg+0.75*kT*Math.log(m.mv/m.mc);
  return {n:ni,p:ni,mu,Nc,Nv,ni};
 }
 /* felezéses keresés mu-re [-0.1, eg + 0.1] között */
 let lo=0.05*m.eg,hi=m.eg+0.05;
 const Ed=m.eg-m.ed;
 for(let i=0;i<44;i++){
  const mid=0.5*(lo+hi);
  const n=Nc*Math.exp(Math.max(-60,(mid-m.eg)/kT));
  const p=Nv*Math.exp(Math.max(-60,-mid/kT));
  const ex=Math.exp(Math.max(-60,Math.min(60,(mid-Ed)/kT)));
  const ndp=Nd/(1+2*ex);
  if(n>p+ndp)hi=mid;else lo=mid;
 }
 const mu=0.5*(lo+hi);
 const n=Nc*Math.exp(Math.max(-60,(mu-m.eg)/kT));
 const p=Nv*Math.exp(Math.max(-60,-mu/kT));
 return {n,p,mu,Nc,Nv,ni};
}

KV.reg('kittel-g',el=>{
 const cv=el.querySelector('canvas');if(!cv)return;
 const bMats=[...el.querySelectorAll('.chip[data-mat]')];
 const bPure=el.querySelector('.chip[data-pure]');
 const cT=el.querySelector('input[data-k="tt"]');
 const cD=el.querySelector('input[data-k="nd"]');
 const vT=el.querySelector('[data-v="tt"]');
 const vD=el.querySelector('[data-v="nd"]');
 const outN=el.querySelector('[data-n]');
 const outP=el.querySelector('[data-p]');
 const outMu=el.querySelector('[data-mu]');
 const outSig=el.querySelector('[data-sig]');

 let key='si',pure=false,T=300,logNd=16.0;

 function rajz(){
  const {ctx,w,h}=KV.fit(cv);
  if(w<40||h<40)return;
  const m=ANYAG[key];
  const Nd=pure?0:Math.pow(10,logNd);
  const cur=solveCarrier(m,T,Nd);

  ctx.fillStyle='#101218';ctx.fillRect(0,0,w,h);
  const split=Math.round(w*0.44);
  ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(split,14);ctx.lineTo(split,h-14);ctx.stroke();

  /* === BAL PANEL: ENERGIASÁV-DIAGRAM === */
  const bx0=24,bx1=split-18,by0=36,by1=h-36;
  const bh=by1-by0;
  /* E skála: -0.35..1.85 eV (Ev=0 mindig alul, Ec=eg feljebb) */
  const eLo=-0.32,eHi=1.82;
  const ey=e=>by1-((e-eLo)/(eHi-eLo))*bh;
  const yEv=ey(0),yEc=ey(m.eg),yMu=ey(cur.mu);

  ctx.fillStyle='rgba(232,226,214,0.74)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText(`SÁVDIAGRAM: ${m.nev} (E_g = ${fnum(m.eg,2)} eV)`,14,18);

  /* vezetési sáv (felül arany) és vegyértéksáv (alul kékes) */
  ctx.fillStyle='rgba(229,184,92,0.16)';ctx.fillRect(bx0,by0,bx1-bx0,Math.max(8,yEc-by0));
  ctx.fillStyle='rgba(98,198,212,0.16)';ctx.fillRect(bx0,yEv,bx1-bx0,Math.max(8,by1-yEv));
  ctx.strokeStyle='#e5b85c';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(bx0,yEc);ctx.lineTo(bx1,yEc);ctx.stroke();
  ctx.strokeStyle='#62c6d4';ctx.lineWidth=1.8;ctx.beginPath();ctx.moveTo(bx0,yEv);ctx.lineTo(bx1,yEv);ctx.stroke();

  /* donor szint (ha adalékolt) */
  if(!pure){
   const yEd=ey(m.eg-m.ed);
   ctx.setLineDash([2,3]);ctx.strokeStyle='rgba(232,93,86,0.75)';ctx.lineWidth=1.2;
   ctx.beginPath();ctx.moveTo(bx0+8,yEd);ctx.lineTo(bx1-8,yEd);ctx.stroke();ctx.setLineDash([]);
   ctx.fillStyle='rgba(232,93,86,0.85)';ctx.font='9px ui-monospace,monospace';ctx.textAlign='right';
   ctx.fillText('E_d',bx1-2,yEd-3);
  }

  /* Fermi-szint mu(T) */
  ctx.setLineDash([5,3]);ctx.strokeStyle='#62c6d4';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.moveTo(bx0,yMu);ctx.lineTo(bx1,yMu);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='#62c6d4';ctx.font='9.5px ui-monospace,monospace';ctx.textAlign='left';
  ctx.fillText('μ(T)',bx0+3,yMu-4);

  /* arányos elektron- és lyukpöttyök */
  const nDots=Math.max(0,Math.min(10,Math.round((Math.log10(Math.max(1,cur.n))-9)*1.1)));
  const pDots=Math.max(0,Math.min(10,Math.round((Math.log10(Math.max(1,cur.p))-9)*1.1)));
  for(let i=0;i<nDots;i++){
   const px=bx0+14+(bx1-bx0-28)*((i+0.5)/Math.max(1,nDots));
   const py=yEc-8-(i%2)*9;
   ctx.fillStyle='#e5b85c';ctx.beginPath();ctx.arc(px,py,3.3,0,Math.PI*2);ctx.fill();
  }
  for(let i=0;i<pDots;i++){
   const px=bx0+14+(bx1-bx0-28)*((i+0.5)/Math.max(1,pDots));
   const py=yEv+9+(i%2)*9;
   ctx.strokeStyle='#e85d56';ctx.lineWidth=1.6;ctx.beginPath();ctx.arc(px,py,3.3,0,Math.PI*2);ctx.stroke();
  }

  ctx.fillStyle='rgba(232,226,214,0.68)';ctx.font='9.5px ui-monospace,monospace';ctx.textAlign='left';
  ctx.fillText('E_c',bx0+2,yEc+11);ctx.fillText('E_v',bx0+2,yEv-4);
  ctx.fillStyle='rgba(232,226,214,0.58)';ctx.font='9px ui-monospace,monospace';ctx.textAlign='center';
  ctx.fillText(pure?'tiszta (sajátvezetés)':'n-típus (donor adalék)',(bx0+bx1)*0.5,h-12);

  /* === JOBB PANEL: log10 n(T) és log10 p(T) === */
  const rx0=split+38,rx1=w-16,ry0=34,ry1=h-36;
  const rw=rx1-rx0,rh=ry1-ry0;
  const tMin=80,tMax=800,lMin=6,lMax=19;
  const rx=t=>rx0+((t-tMin)/(tMax-tMin))*rw;
  const ry=lg=>ry1-((lg-lMin)/(lMax-lMin))*rh;

  ctx.fillStyle='rgba(232,226,214,0.74)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('KONCENTRÁCIÓ log₁₀ n, p (cm⁻³)',split+14,18);

  /* tengelyek és Nd plató vonal */
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(rx0,ry1);ctx.lineTo(rx1,ry1);ctx.moveTo(rx0,ry0);ctx.lineTo(rx0,ry1);ctx.stroke();
  if(!pure){
   const yNd=ry(logNd);
   ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(255,255,255,0.22)';
   ctx.beginPath();ctx.moveTo(rx0,yNd);ctx.lineTo(rx1,yNd);ctx.stroke();ctx.setLineDash([]);
  }

  /* n(T) és p(T) görbék */
  const pN=[],pP=[];
  for(let i=0;i<=72;i++){
   const tt=tMin+(tMax-tMin)*i/72;
   const s=solveCarrier(m,tt,Nd);
   pN.push([tt,Math.log10(Math.max(1e-2,s.n))]);
   pP.push([tt,Math.log10(Math.max(1e-2,s.p))]);
  }
  function drawLog(arr,col,dash){
   if(dash)ctx.setLineDash([4,3]);
   ctx.strokeStyle=col;ctx.lineWidth=2.1;ctx.beginPath();
   let st=false;
   arr.forEach(([tt,lg])=>{
    if(lg<lMin-0.2){st=false;return;}
    const x=rx(tt),y=ry(Math.min(lMax,lg));
    if(!st){ctx.moveTo(x,y);st=true;}else ctx.lineTo(x,y);
   });
   ctx.stroke();ctx.setLineDash([]);
  }
  drawLog(pP,'#e85d56',true);
  drawLog(pN,'#e5b85c',false);

  /* aktuális T függőleges jelző + pont */
  const xCur=rx(T);
  ctx.setLineDash([2,3]);ctx.strokeStyle='rgba(98,198,212,0.55)';
  ctx.beginPath();ctx.moveTo(xCur,ry0);ctx.lineTo(xCur,ry1);ctx.stroke();ctx.setLineDash([]);
  const lCur=Math.log10(Math.max(1,cur.n));
  if(lCur>=lMin){
   ctx.fillStyle='#e5b85c';ctx.beginPath();ctx.arc(xCur,ry(Math.min(lMax,lCur)),4.8,0,Math.PI*2);ctx.fill();
   ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke();
  }

  ctx.fillStyle='rgba(232,226,214,0.62)';ctx.font='9.5px ui-monospace,monospace';
  ctx.textAlign='center';
  ctx.fillText('100',rx(100),ry1+13);ctx.fillText('300 K',rx(300),ry1+13);ctx.fillText('600',rx(600),ry1+13);ctx.fillText('800 K',rx(800)-6,ry1+13);
  ctx.textAlign='right';
  ctx.fillText('10⁸',rx0-5,ry(8)+3);ctx.fillText('10¹²',rx0-5,ry(12)+3);ctx.fillText('10¹⁶',rx0-5,ry(16)+3);
  ctx.textAlign='left';
  ctx.fillStyle='#e5b85c';ctx.fillText('n (e⁻)',rx0+6,ry0+12);
  ctx.fillStyle='#e85d56';ctx.fillText('p (lyuk)',rx0+6,ry0+25);

  /* kijelzők */
  const sig=E_Q*(cur.n*m.mue+cur.p*m.muh); /* S/cm */
  if(vT)vT.textContent=Math.round(T)+' K';
  if(vD)vD.textContent=pure?'0':'10^'+fnum(logNd,1);
  if(outN)outN.textContent=fsci(cur.n);
  if(outP)outP.textContent=fsci(cur.p);
  if(outMu)outMu.textContent=fnum(m.eg-cur.mu,2)+' eV';
  if(outSig)outSig.textContent=(sig>=0.1?fnum(sig,2):fsci(sig))+' S/cm';
 }

 bMats.forEach(b=>b.onclick=()=>{
  key=b.dataset.mat;bMats.forEach(q=>q.classList.toggle('on',q===b));rajz();
 });
 if(bPure)bPure.onclick=()=>{pure=!pure;bPure.classList.toggle('on',pure);rajz();};
 if(cT)cT.oninput=()=>{T=+cT.value;rajz();};
 if(cD)cD.oninput=()=>{logNd=+cD.value;rajz();};

 if(cT)cT.value=String(T);
 if(cD)cD.value=logNd.toFixed(1);
 KV.onResize(cv,rajz);
 rajz();
});
})();
