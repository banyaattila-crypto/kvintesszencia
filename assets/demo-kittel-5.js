'use strict';
/* Kísérlet: VII. kötet, 5. fejezet — A Fermi-gömb, a Fermi–Dirac-él és a Hall-effektus */
(function(){
const KV=window.KV;if(!KV)return;

function fnum(x,d){return x.toFixed(d).replace('.',',').replace('-','−');}

/* Kittel 6. fejezet 1. táblázat (n [10^28 m^-3], EF [eV], TF [K], vF [10^6 m/s], Z) */
const FEMEK={
 na:{nev:'Nátrium (Na)', n:2.65, ef:3.24, tf:37600,  vf:1.07, z:1},
 cu:{nev:'Réz (Cu)',     n:8.45, ef:7.02, tf:81500,  vf:1.57, z:1},
 al:{nev:'Alumínium (Al)',n:18.06,ef:11.65,tf:135200,vf:2.02, z:3},
 k: {nev:'Kálium (K)',   n:1.40, ef:2.12, tf:24600,  vf:0.86, z:1}
};

function fd(x,mu,t){
 if(t<=1e-4)return x<=mu?1:0;
 const z=(x-mu)/t;
 if(z>40)return 0;
 if(z<-40)return 1;
 return 1/(Math.exp(z)+1);
}

KV.reg('kittel-e',el=>{
 const cv=el.querySelector('canvas');if(!cv)return;
 const btns=[...el.querySelectorAll('.chip[data-fem]')];
 const cT=el.querySelector('input[data-k="tt"]');
 const cB=el.querySelector('input[data-k="bf"]');
 const vT=el.querySelector('[data-v="tt"]');
 const vB=el.querySelector('[data-v="bf"]');
 const outEF=el.querySelector('[data-ef]');
 const outVF=el.querySelector('[data-vf]');
 const outCel=el.querySelector('[data-cel]');
 const outVH=el.querySelector('[data-vh]');

 let key='cu';
 let tFrac=0.05;  /* T / T_F */
 let bFld=2.0;    /* B [T] */

 function rajz(){
  const {ctx,w,h}=KV.fit(cv);
  if(w<40||h<40)return;
  const m=FEMEK[key];

  ctx.fillStyle='#101218';ctx.fillRect(0,0,w,h);
  const split=Math.round(w*0.52);
  ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(split,14);ctx.lineTo(split,h-14);ctx.stroke();

  /* === BAL PANEL: D(eps) * f(eps) FERMI-DIRAC ÉL === */
  const lx0=34,lx1=split-16,ly0=34,ly1=h-38;
  const pw=lx1-lx0,ph=ly1-ly0;
  const eMax=1.55,dMax=Math.sqrt(eMax)*1.08;
  const tx=e=>lx0+(e/eMax)*pw;
  const ty=d=>ly1-(d/dMax)*ph;
  /* Sommerfeld kémiai potenciál eltolódás: mu/EF = 1 - (pi^2/12)*(T/TF)^2 */
  const mu=1-(Math.PI*Math.PI/12)*tFrac*tFrac;

  ctx.fillStyle='rgba(232,226,214,0.74)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('BETÖLTÖTT ÁLLAPOTSŰRŰSÉG D(ε)·f(ε)',14,18);

  /* kitöltött rész (arany) */
  ctx.fillStyle='rgba(229,184,92,0.28)';
  ctx.beginPath();ctx.moveTo(tx(0),ty(0));
  for(let i=0;i<=120;i++){
   const e=eMax*i/120,val=Math.sqrt(e)*fd(e,mu,tFrac);
   ctx.lineTo(tx(e),ty(val));
  }
  ctx.lineTo(tx(eMax),ty(0));ctx.closePath();ctx.fill();

  /* gerjesztett elektronok (E > EF, vörös) */
  if(tFrac>0.002){
   ctx.fillStyle='rgba(232,93,86,0.55)';
   ctx.beginPath();ctx.moveTo(tx(1),ty(0));
   for(let i=0;i<=50;i++){
    const e=1+(eMax-1)*i/50,val=Math.sqrt(e)*fd(e,mu,tFrac);
    ctx.lineTo(tx(e),ty(val));
   }
   ctx.lineTo(tx(eMax),ty(0));ctx.closePath();ctx.fill();

   /* kiürült helyek (E < EF, cián) */
   ctx.fillStyle='rgba(98,198,212,0.36)';
   ctx.beginPath();ctx.moveTo(tx(0),ty(0));
   for(let i=0;i<=80;i++){
    const e=i/80,val=Math.sqrt(e)*(1-fd(e,mu,tFrac));
    ctx.lineTo(tx(e),ty(Math.sqrt(e)));
   }
   for(let i=80;i>=0;i--){
    const e=i/80,val=Math.sqrt(e)*fd(e,mu,tFrac);
    ctx.lineTo(tx(e),ty(val));
   }
   ctx.closePath();ctx.fill();
  }

  /* tengelyek */
  ctx.strokeStyle='rgba(255,255,255,0.20)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(lx0,ly1);ctx.lineTo(lx1,ly1);ctx.moveTo(lx0,ly0);ctx.lineTo(lx0,ly1);ctx.stroke();

  /* teljes D(eps) ~ sqrt(eps) szaggatott burkoló */
  ctx.setLineDash([4,3]);ctx.strokeStyle='rgba(232,226,214,0.45)';ctx.lineWidth=1.4;
  ctx.beginPath();
  for(let i=0;i<=90;i++){const e=eMax*i/90;if(i===0)ctx.moveTo(tx(e),ty(Math.sqrt(e)));else ctx.lineTo(tx(e),ty(Math.sqrt(e)));}
  ctx.stroke();ctx.setLineDash([]);

  /* betöltött kontúr */
  ctx.strokeStyle='#e5b85c';ctx.lineWidth=2.2;
  ctx.beginPath();
  for(let i=0;i<=120;i++){
   const e=eMax*i/120,val=Math.sqrt(e)*fd(e,mu,tFrac);
   if(i===0)ctx.moveTo(tx(e),ty(val));else ctx.lineTo(tx(e),ty(val));
  }
  ctx.stroke();

  /* EF függőleges segédvonal */
  ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(232,93,86,0.65)';
  ctx.beginPath();ctx.moveTo(tx(1),ly0+4);ctx.lineTo(tx(1),ly1);ctx.stroke();ctx.setLineDash([]);

  ctx.fillStyle='rgba(232,226,214,0.65)';ctx.font='9.5px ui-monospace,monospace';
  ctx.textAlign='center';
  ctx.fillText('0',lx0,ly1+13);ctx.fillText('E_F',tx(1),ly1+13);ctx.fillText('1,5 E_F',tx(1.5),ly1+13);
  ctx.textAlign='left';
  ctx.fillStyle='#e5b85c';ctx.fillText('befagyott tenger',lx0+8,ly1-14);
  if(tFrac>0.005){
   ctx.fillStyle='#e85d56';ctx.fillText('±k_B T sáv',tx(1)+5,ly0+14);
  }else{
   ctx.fillStyle='rgba(232,226,214,0.6)';ctx.fillText('T = 0 K lépcső',tx(1)+5,ly0+14);
  }

  /* === JOBB PANEL: FENT FERMI-KÖR, LENT HALL-SÁV === */
  const rx0=split+14,rw=w-rx0-12,cx=rx0+rw*0.5;
  ctx.fillStyle='rgba(232,226,214,0.74)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('FERMI-KÖR ÉS HALL-SÁV',split+14,18);

  /* 1. Fermi-kör eltolódása */
  const cyF=Math.round(h*0.34),rF=Math.min(rw*0.24,h*0.18);
  ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(232,226,214,0.35)';ctx.lineWidth=1.2;
  ctx.beginPath();ctx.arc(cx-8,cyF,rF,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  ctx.fillStyle='rgba(229,184,92,0.16)';ctx.strokeStyle='#e5b85c';ctx.lineWidth=2.0;
  ctx.beginPath();ctx.arc(cx+6,cyF,rF,0,Math.PI*2);ctx.fill();ctx.stroke();
  /* delta k nyíl */
  ctx.strokeStyle='#e85d56';ctx.lineWidth=1.8;
  ctx.beginPath();ctx.moveTo(cx-8,cyF);ctx.lineTo(cx+6,cyF);ctx.stroke();
  ctx.fillStyle='rgba(232,226,214,0.66)';ctx.font='9px ui-monospace,monospace';ctx.textAlign='center';
  ctx.fillText('δk = −e E τ / ℏ',cx,cyF+rF+13);

  /* 2. Hall-sáv */
  const sx0=rx0+12,sx1=w-18,sy0=Math.round(h*0.64),sh=Math.min(54,Math.round(h*0.22));
  ctx.fillStyle='rgba(255,255,255,0.05)';ctx.strokeStyle='rgba(232,226,214,0.35)';ctx.lineWidth=1.3;
  ctx.fillRect(sx0,sy0,sx1-sx0,sh);ctx.strokeRect(sx0,sy0,sx1-sx0,sh);

  /* B mező jelek (⊗) */
  ctx.fillStyle='rgba(98,198,212,0.65)';ctx.font='10px ui-monospace,monospace';ctx.textAlign='center';
  for(let i=0;i<3;i++)ctx.fillText('⊗',sx0+(sx1-sx0)*(0.25+0.25*i),sy0+sh*0.5+4);

  /* eltérülő elektronpálya (B arányos ívelés) */
  const bend=Math.min(sh*0.36,bFld*sh*0.07);
  ctx.strokeStyle='#e5b85c';ctx.lineWidth=2.0;
  ctx.beginPath();ctx.moveTo(sx0+8,sy0+sh*0.5);
  ctx.quadraticCurveTo((sx0+sx1)*0.5,sy0+sh*0.5+bend*1.2,sx1-10,sy0+sh*0.5+bend);
  ctx.stroke();

  /* felhalmozódó töltések + / − */
  const nCh=Math.min(5,Math.round(bFld));
  ctx.font='bold 11px ui-monospace,monospace';
  for(let i=0;i<nCh;i++){
   const px=sx0+(sx1-sx0)*(i+1)/(nCh+1);
   ctx.fillStyle='#e85d56';ctx.fillText('+',px,sy0-4);
   ctx.fillStyle='#62c6d4';ctx.fillText('−',px,sy0+sh+12);
  }
  ctx.fillStyle='rgba(232,226,214,0.62)';ctx.font='9px ui-monospace,monospace';ctx.textAlign='center';
  ctx.fillText(`B = ${fnum(bFld,1)} T (⊗)  ·  ${m.nev}`,cx,h-10);

  /* kijelzők */
  const gamma=m.z*(Math.PI*Math.PI/2)*8.31446/m.tf; /* J/(mol K^2) */
  const cel300=gamma*300;
  /* Hall-feszültség I = 10 A, d = 0,10 mm mellett: V_H = I*B / (n*e*d) [uV] */
  const vh=(10*bFld)/(m.n*1e28*1.6021766e-19*1e-4)*1e6;
  if(vT)vT.textContent=fnum(tFrac,3);
  if(vB)vB.textContent=fnum(bFld,1)+' T';
  if(outEF)outEF.textContent=fnum(m.ef,2)+' eV';
  if(outVF)outVF.textContent=fnum(m.vf,2)+'·10⁶ m/s';
  if(outCel)outCel.textContent=fnum(cel300,2)+' J/molK';
  if(outVH)outVH.textContent=fnum(vh,1)+' μV';
 }

 btns.forEach(b=>b.onclick=()=>{
  key=b.dataset.fem;
  btns.forEach(q=>q.classList.toggle('on',q===b));
  rajz();
 });
 if(cT)cT.oninput=()=>{tFrac=+cT.value;rajz();};
 if(cB)cB.oninput=()=>{bFld=+cB.value;rajz();};

 if(cT)cT.value=tFrac.toFixed(3);
 if(cB)cB.value=bFld.toFixed(1);
 KV.onResize(cv,rajz);
 rajz();
});
})();
