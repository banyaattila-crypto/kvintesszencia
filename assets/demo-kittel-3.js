/* Kísérlet: VII. kötet, 3. fejezet — Kötési potenciál és kristályhangok */
(function(){
const KV=window.KV;if(!KV)return;

/* Kittel 3. fejezet (7., 11. és 12. táblázat) mért adatai */
const ANYAG={
 nacl:{nev:'NaCl (ionos)',tip:'bm',rhoR:0.1138,c11:48.7,c12:12.4,c44:12.6,den:2165},
 w:   {nev:'Volfrám (W)', tip:'lj',rhoR:0.10,  c11:532.6,c12:204.9,c44:163.1,den:19317},
 cu:  {nev:'Réz (Cu)',    tip:'lj',rhoR:0.10,  c11:168.4,c12:121.4,c44:75.4, den:8960},
 dia: {nev:'Gyémánt (C)', tip:'lj',rhoR:0.10,  c11:1076, c12:125,  c44:576,  den:3515}
};

function pot(m,rr){
 /* Normalizált potenciál u(rr) ahol u(1) = -1, u'(1) = 0; és erő f = -du/drr */
 if(m.tip==='bm'){
  const p=m.rhoR;
  /* U(r) = (1/(1-p)) * [ p * exp((1-r)/p) - 1/r ] */
  const ex=Math.exp((1-rr)/p);
  const u=(p*ex-1/rr)/(1-p);
  const dudr=(-ex+1/(rr*rr))/(1-p);
  return {u,f:-dudr};
 }
 /* Lennard-Jones 12-6 (egyensúly r = 1): U(r) = r^-12 - 2 r^-6 */
 const r6=Math.pow(rr,-6),r12=r6*r6;
 const u=r12-2*r6;
 const dudr=-12*r12/rr+12*r6/rr;
 return {u,f:-dudr};
}

function christoffel(c11,c12,c44,den,phi){
 const nx=Math.cos(phi),ny=Math.sin(phi);
 const gxx=c11*nx*nx+c44*ny*ny;
 const gyy=c44*nx*nx+c11*ny*ny;
 const gxy=(c12+c44)*nx*ny;
 const tr=gxx+gyy;
 const disc=Math.sqrt((gxx-gyy)*(gxx-gyy)+4*gxy*gxy);
 const vL=Math.sqrt(Math.max(0.1,0.5*(tr+disc))*1e9/den);
 const vT2=Math.sqrt(Math.max(0.1,0.5*(tr-disc))*1e9/den);
 const vT1=Math.sqrt(Math.max(0.1,c44)*1e9/den);
 return [vL,vT1,vT2];
}

function fnum(x,d){return x.toFixed(d).replace('.',',').replace('-','−');}

KV.reg('kittel-c',el=>{
 const cv=el.querySelector('canvas');if(!cv)return;
 const btns=[...el.querySelectorAll('.chip[data-mat]')];
 const cR=el.querySelector('input[data-k="rr"]');
 const cA=el.querySelector('input[data-k="an"]');
 const vR=el.querySelector('[data-v="rr"]');
 const vA=el.querySelector('[data-v="an"]');
 const outU=el.querySelector('[data-u]');
 const outF=el.querySelector('[data-f]');
 const outVL=el.querySelector('[data-vl]');
 const outVT=el.querySelector('[data-vt]');

 let matKey='cu';
 let rr=1.12;
 let anis=2*ANYAG[matKey].c44/(ANYAG[matKey].c11-ANYAG[matKey].c12);

 function rajz(){
  const {ctx,w,h}=KV.fit(cv);
  if(w<40||h<40)return;
  const m=ANYAG[matKey];
  const c44eff=0.5*anis*(m.c11-m.c12);

  /* sötét labor háttér */
  ctx.fillStyle='#101218';ctx.fillRect(0,0,w,h);
  const split=Math.round(w*0.50);
  ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(split,14);ctx.lineTo(split,h-14);ctx.stroke();

  /* === BAL PANEL: KÖTÉSI POTENCIÁL U(R) === */
  const lx0=42,lx1=split-18,ly0=34,ly1=h-38;
  const pw=lx1-lx0,ph=ly1-ly0;
  const rMin=0.78,rMax=2.05,uMin=-1.28,uMax=1.15;
  const tx=r=>lx0+((r-rMin)/(rMax-rMin))*pw;
  const ty=u=>ly1-((u-uMin)/(uMax-uMin))*ph;

  ctx.fillStyle='rgba(232,226,214,0.72)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('KÖTÉSI POTENCIÁL U(R) / |U₀|',14,18);

  /* tengelyek */
  const y0=ty(0);
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(lx0,y0);ctx.lineTo(lx1,y0);ctx.moveTo(lx0,ly0);ctx.lineTo(lx0,ly1);ctx.stroke();

  /* R0 segédvonal */
  const xEq=tx(1),yEq=ty(-1);
  ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(220,175,90,0.45)';
  ctx.beginPath();ctx.moveTo(xEq,y0);ctx.lineTo(xEq,yEq);ctx.moveTo(lx0,yEq);ctx.lineTo(xEq,yEq);ctx.stroke();
  ctx.setLineDash([]);

  /* U(R) görbe */
  ctx.strokeStyle='#e5b85c';ctx.lineWidth=2.3;
  ctx.beginPath();
  let started=false;
  for(let i=0;i<=160;i++){
   const r=rMin+(rMax-rMin)*i/160;
   const u=pot(m,r).u;
   if(u>uMax+0.15)continue;
   const x=tx(r),y=ty(Math.min(uMax,u));
   if(!started){ctx.moveTo(x,y);started=true;}else ctx.lineTo(x,y);
  }
  ctx.stroke();

  /* Aktuális pont + erővektor */
  const cur=pot(m,rr);
  const px=tx(rr),py=ty(Math.max(uMin,Math.min(uMax,cur.u)));
  /* erőnyíl (vízszintes, F > 0 taszít jobbra, F < 0 vonz balra) */
  const fClamped=Math.max(-1.6,Math.min(1.6,cur.f*0.32));
  const fx=px+fClamped*42;
  if(Math.abs(fx-px)>3){
   ctx.strokeStyle=cur.f>0?'#e85d56':'#62c6d4';ctx.lineWidth=2.4;
   ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(fx,py);ctx.stroke();
   const sgn=fx>px?1:-1;
   ctx.fillStyle=ctx.strokeStyle;
   ctx.beginPath();ctx.moveTo(fx,py);ctx.lineTo(fx-sgn*7,py-4);ctx.lineTo(fx-sgn*7,py+4);ctx.closePath();ctx.fill();
  }
  ctx.fillStyle='#e85d56';
  ctx.beginPath();ctx.arc(px,py,5,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#fff';ctx.lineWidth=1.2;ctx.stroke();

  /* feliratok a bal panelen */
  ctx.fillStyle='rgba(232,226,214,0.65)';ctx.font='10px ui-monospace,monospace';
  ctx.textAlign='center';
  ctx.fillText('R₀',xEq,ly1+14);
  ctx.fillText('1,5 R₀',tx(1.5),ly1+14);
  ctx.fillText('2,0 R₀',tx(2.0),ly1+14);
  ctx.textAlign='right';
  ctx.fillText('0',lx0-6,y0+3);
  ctx.fillText('−1',lx0-6,yEq+3);
  ctx.textAlign='left';
  ctx.fillStyle='rgba(232,93,86,0.85)';ctx.fillText('taszítás',lx0+5,ly0+11);
  ctx.fillStyle='rgba(98,198,212,0.85)';ctx.fillText('vonzás',tx(1.42),y0+16);
  ctx.fillStyle='rgba(232,226,214,0.58)';
  ctx.fillText(m.tip==='bm'?'Born–Mayer (ionos)':'Lennard–Jones (12–6)',lx0+4,ly1-6);

  /* === JOBB PANEL: (001) HANGSEBESSÉG-POLÁRDIAGRAM === */
  const rx0=split+14,rw=w-rx0-12;
  const cx=rx0+rw*0.5,cy=h*0.54;
  const Rmax=Math.max(16,Math.min(rw-36,h-64)*0.40);

  ctx.fillStyle='rgba(232,226,214,0.72)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('HANGSEBESSÉGEK A (001) SÍKBAN',split+14,18);

  /* max skála a görbékhez */
  let vmax=1;
  const ptsL=[],ptsT1=[],ptsT2=[];
  const N=180;
  for(let i=0;i<=N;i++){
   const phi=2*Math.PI*i/N;
   const [vL,vT1,vT2]=christoffel(m.c11,m.c12,c44eff,m.den,phi);
   if(vL>vmax)vmax=vL;
   ptsL.push([phi,vL]);ptsT1.push([phi,vT1]);ptsT2.push([phi,vT2]);
  }
  const sc=Rmax/(vmax*1.06);

  /* poláris segédkörök és [100]/[110] tengelyek */
  ctx.strokeStyle='rgba(255,255,255,0.10)';ctx.lineWidth=1;
  [0.5,1.0].forEach(f=>{
   ctx.beginPath();ctx.arc(cx,cy,Rmax*f,0,Math.PI*2);ctx.stroke();
  });
  ctx.beginPath();
  ctx.moveTo(cx-Rmax*1.06,cy);ctx.lineTo(cx+Rmax*1.06,cy);
  ctx.moveTo(cx,cy-Rmax*1.06);ctx.lineTo(cx,cy+Rmax*1.06);
  const d45=Rmax*0.75;
  ctx.moveTo(cx-d45,cy-d45);ctx.lineTo(cx+d45,cy+d45);
  ctx.moveTo(cx-d45,cy+d45);ctx.lineTo(cx+d45,cy-d45);
  ctx.stroke();

  function drawPolar(arr,col,lw){
   ctx.strokeStyle=col;ctx.lineWidth=lw;
   ctx.beginPath();
   arr.forEach(([phi,v],i)=>{
    const x=cx+Math.cos(phi)*v*sc,y=cy-Math.sin(phi)*v*sc;
    if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
   });
   ctx.closePath();ctx.stroke();
  }
  drawPolar(ptsL,'#e5b85c',2.2);
  drawPolar(ptsT1,'#62c6d4',1.8);
  drawPolar(ptsT2,'#e85d56',2.0);

  /* irány- és módusfeliratok */
  ctx.fillStyle='rgba(232,226,214,0.68)';ctx.font='10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('[100]',cx+Rmax+4,cy+3);
  ctx.textAlign='center';ctx.fillText('[010]',cx,cy-Rmax-5);
  ctx.textAlign='left';ctx.fillText('[110]',cx+d45+3,cy-d45-2);

  /* jelmagyarázat lent */
  ctx.font='10px ui-monospace,monospace';ctx.textAlign='center';
  const lyLeg=h-12;
  ctx.fillStyle='#e5b85c';ctx.fillText('v_L',cx-66,lyLeg);
  ctx.fillStyle='#62c6d4';ctx.fillText('v_T1 [001]',cx-4,lyLeg);
  ctx.fillStyle='#e85d56';ctx.fillText('v_T2 síkbeli',cx+66,lyLeg);

  /* kijelzők frissítése */
  const [vL100]=christoffel(m.c11,m.c12,c44eff,m.den,0);
  const [vL110,vT110,vT2110]=christoffel(m.c11,m.c12,c44eff,m.den,Math.PI/4);
  if(vR)vR.textContent=fnum(rr,2);
  if(vA)vA.textContent=fnum(anis,2);
  if(outU)outU.textContent=fnum(cur.u,2);
  if(outF)outF.textContent=(cur.f>0.02?'taszít':cur.f<-0.02?'vonz':'egyensúly');
  if(outVL)outVL.textContent=Math.round(vL100)+'/'+Math.round(vL110)+' m/s';
  if(outVT)outVT.textContent=Math.round(vT110)+'/'+Math.round(vT2110)+' m/s';
 }

 btns.forEach(b=>b.onclick=()=>{
  matKey=b.dataset.mat;
  btns.forEach(q=>q.classList.toggle('on',q===b));
  const m=ANYAG[matKey];
  anis=Math.min(3.6,Math.max(0.4,2*m.c44/(m.c11-m.c12)));
  if(cA)cA.value=anis.toFixed(2);
  rajz();
 });
 if(cR)cR.oninput=()=>{rr=+cR.value;rajz();};
 if(cA)cA.oninput=()=>{anis=+cA.value;rajz();};

 if(cR)cR.value=rr.toFixed(2);
 if(cA)cA.value=anis.toFixed(2);
 KV.onResize(cv,rajz);
 rajz();
});
})();
