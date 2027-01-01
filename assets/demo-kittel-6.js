'use strict';
/* Kísérlet: VII. kötet, 6. fejezet — A Kronig–Penney-modell és az energiasávok */
(function(){
const KV=window.KV;if(!KV)return;

function fnum(x,d){return x.toFixed(d).replace('.',',').replace('-','−');}
function kp(x,P){return x<1e-5?(P+1):(P*Math.sin(x)/x+Math.cos(x));}

/* Pontos sáv-számítás az 1. és 2. sávra */
function solveBands(P){
 const bands=[[],[]]; /* mindegyik: {ka [0..pi], e [(x/pi)^2]} */
 const N=400;
 for(let b=0;b<2;b++){
  const x0=b*Math.PI+1e-4,x1=(b+1)*Math.PI-1e-4;
  for(let i=0;i<=N;i++){
   const x=x0+(x1-x0)*i/N;
   const y=kp(x,P);
   if(y>=-1&&y<=1){
    const ka=Math.acos(Math.max(-1,Math.min(1,y)));
    /* 1. sáv: ka 0->pi növekszik; 2. sáv: ka pi->0 csökken */
    bands[b].push({ka,e:(x/Math.PI)*(x/Math.PI)});
   }
  }
  bands[b].sort((a,c)=>a.ka-c.ka);
 }
 return bands;
}

KV.reg('kittel-f',el=>{
 const cv=el.querySelector('canvas');if(!cv)return;
 const bRed=el.querySelector('[data-view="red"]');
 const bExt=el.querySelector('[data-view="ext"]');
 const bFree=el.querySelector('[data-pre="free"]');
 const bKit=el.querySelector('[data-pre="kittel"]');
 const cP=el.querySelector('input[data-k="pp"]');
 const cZ=el.querySelector('input[data-k="zz"]');
 const vP=el.querySelector('[data-v="pp"]');
 const vZ=el.querySelector('[data-v="zz"]');
 const outGap=el.querySelector('[data-gap]');
 const outW=el.querySelector('[data-bw]');
 const outEF=el.querySelector('[data-ef]');
 const outTip=el.querySelector('[data-tip]');

 let view='red'; /* 'red' | 'ext' */
 let P=4.7;
 let Z=2.0;

 function rajz(){
  const {ctx,w,h}=KV.fit(cv);
  if(w<40||h<40)return;

  const bands=solveBands(P);
  const b1=bands[0],b2=bands[1];
  const e1bot=b1.length?b1[0].e:0,e1top=b1.length?b1[b1.length-1].e:1;
  const e2bot=b2.length?b2[b2.length-1].e:1,e2top=b2.length?b2[0].e:4;
  const gap1=Math.max(0,e2bot-e1top);
  const bw1=Math.max(0,e1top-e1bot);

  /* Fermi-szint E_F meghatározása Z (0..4 elektron/cella) alapján */
  let ef=0,isIns=false;
  if(Z<=2.0-1e-3){
   const frac=Z/2.0;
   const idx=Math.min(b1.length-1,Math.floor(frac*(b1.length-1)));
   ef=b1.length?b1[idx].e:0;
  }else if(Math.abs(Z-2.0)<0.06){
   ef=0.5*(e1top+e2bot);
   isIns=(gap1>0.03);
  }else{
   const frac=Math.min(1,(Z-2.0)/2.0);
   /* 2. sáv a zónahatártól (ka=pi, legalja) töltődik ka=0 felé */
   const idx=Math.max(0,b2.length-1-Math.floor(frac*(b2.length-1)));
   ef=b2.length?b2[idx].e:e2bot;
  }

  ctx.fillStyle='#101218';ctx.fillRect(0,0,w,h);
  const split=Math.round(w*0.50);
  ctx.strokeStyle='rgba(255,255,255,0.12)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(split,14);ctx.lineTo(split,h-14);ctx.stroke();

  /* === BAL PANEL: KRONIG-PENNEY f(Ka) === */
  const lx0=36,lx1=split-14,ly0=34,ly1=h-36;
  const pw=lx1-lx0,ph=ly1-ly0;
  const xMax=2.3*Math.PI,yLim=3.2;
  const tx=x=>lx0+(x/xMax)*pw;
  const ty=y=>ly1-((y+yLim)/(2*yLim))*ph;

  ctx.fillStyle='rgba(232,226,214,0.74)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText('KRONIG–PENNEY: (P/Ka)sin + cos',14,18);

  /* [-1, +1] megengedett sáv */
  ctx.fillStyle='rgba(98,198,212,0.12)';
  ctx.fillRect(lx0,ty(1),pw,ty(-1)-ty(1));
  ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(98,198,212,0.45)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(lx0,ty(1));ctx.lineTo(lx1,ty(1));ctx.moveTo(lx0,ty(-1));ctx.lineTo(lx1,ty(-1));ctx.stroke();
  ctx.setLineDash([]);

  /* tengelyek */
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(lx0,ty(0));ctx.lineTo(lx1,ty(0));ctx.moveTo(lx0,ly0);ctx.lineTo(lx0,ly1);ctx.stroke();

  /* f(x) görbe szakaszolva (bent arany, kint vörös) */
  const steps=260;
  for(let i=1;i<=steps;i++){
   const xa=xMax*(i-1)/steps,xb=xMax*i/steps;
   const ya=kp(xa,P),yb=kp(xb,P);
   if(Math.abs(ya)>yLim+0.5&&Math.abs(yb)>yLim+0.5)continue;
   const inBand=(Math.abs(ya)<=1.001&&Math.abs(yb)<=1.001);
   ctx.strokeStyle=inBand?'#e5b85c':'rgba(232,93,86,0.75)';
   ctx.lineWidth=inBand?2.6:1.5;
   ctx.beginPath();
   ctx.moveTo(tx(xa),ty(Math.max(-yLim,Math.min(yLim,ya))));
   ctx.lineTo(tx(xb),ty(Math.max(-yLim,Math.min(yLim,yb))));
   ctx.stroke();
  }

  ctx.fillStyle='rgba(232,226,214,0.62)';ctx.font='9.5px ui-monospace,monospace';
  ctx.textAlign='center';
  ctx.fillText('0',lx0,ly1+13);ctx.fillText('π',tx(Math.PI),ly1+13);ctx.fillText('2π',tx(2*Math.PI),ly1+13);
  ctx.textAlign='right';
  ctx.fillText('+1',lx0-5,ty(1)+3);ctx.fillText('−1',lx0-5,ty(-1)+3);

  /* === JOBB PANEL: ENERGIASÁVOK E(k)/E0 === */
  const rx0=split+36,rx1=w-16,ry0=34,ry1=h-36;
  const rw=rx1-rx0,rh=ry1-ry0;
  const kLim=(view==='red')?Math.PI:2*Math.PI;
  const eMax=4.4;
  const rx=k=>rx0+((k+kLim)/(2*kLim))*rw;
  const ry=e=>ry1-(e/eMax)*rh;

  ctx.fillStyle='rgba(232,226,214,0.74)';ctx.font='600 10px ui-monospace,monospace';
  ctx.textAlign='left';ctx.fillText(view==='red'?'REDUKÁLT ZÓNA E(k) / E₀':'KITERJESZTETT ZÓNA E(k) / E₀',split+14,18);

  /* tiltott rés árnyékolása */
  if(gap1>0.02){
   ctx.fillStyle='rgba(232,93,86,0.14)';
   ctx.fillRect(rx0,ry(e2bot),rw,ry(e1top)-ry(e2bot));
   ctx.fillStyle='rgba(232,93,86,0.75)';ctx.font='9px ui-monospace,monospace';ctx.textAlign='right';
   ctx.fillText('tiltott sáv',rx1-4,ry(e2bot)+13);
  }

  /* tengelyek és zónahatárok */
  ctx.strokeStyle='rgba(255,255,255,0.18)';ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(rx0,ry1);ctx.lineTo(rx1,ry1);ctx.moveTo(rx(0),ry0);ctx.lineTo(rx(0),ry1);ctx.stroke();
  ctx.setLineDash([3,3]);ctx.strokeStyle='rgba(255,255,255,0.20)';
  [-Math.PI,Math.PI].forEach(kb=>{
   if(Math.abs(kb)<=kLim+0.01){ctx.beginPath();ctx.moveTo(rx(kb),ry0);ctx.lineTo(rx(kb),ry1);ctx.stroke();}
  });
  ctx.setLineDash([]);

  /* sávgörbék rajzolása (betöltött szakasz fényes arany, üres halványabb) */
  function drawBand(arr,isSec){
   [-1,1].forEach(sgn=>{
    ctx.beginPath();
    let started=false;
    arr.forEach((pt,i)=>{
     let k=pt.ka;
     if(view==='ext'&&isSec)k=2*Math.PI-pt.ka;
     k*=sgn;
     const x=rx(k),y=ry(Math.min(eMax,pt.e));
     if(!started){ctx.moveTo(x,y);started=true;}else ctx.lineTo(x,y);
    });
    ctx.strokeStyle='#e5b85c';ctx.lineWidth=2.3;ctx.stroke();
   });
  }
  drawBand(b1,false);
  drawBand(b2,true);

  /* Fermi-szint E_F vonal */
  ctx.setLineDash([4,3]);ctx.strokeStyle='#62c6d4';ctx.lineWidth=1.6;
  ctx.beginPath();ctx.moveTo(rx0,ry(Math.min(eMax,ef)));ctx.lineTo(rx1,ry(Math.min(eMax,ef)));ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle='#62c6d4';ctx.font='9.5px ui-monospace,monospace';ctx.textAlign='left';
  ctx.fillText('E_F',rx0+4,ry(Math.min(eMax,ef))-4);

  ctx.fillStyle='rgba(232,226,214,0.62)';ctx.font='9.5px ui-monospace,monospace';
  ctx.textAlign='center';
  if(view==='red'){
   ctx.fillText('−π/a',rx(-Math.PI),ry1+13);ctx.fillText('0',rx(0),ry1+13);ctx.fillText('+π/a',rx(Math.PI),ry1+13);
  }else{
   ctx.fillText('−2π/a',rx(-2*Math.PI)+6,ry1+13);ctx.fillText('0',rx(0),ry1+13);ctx.fillText('+2π/a',rx(2*Math.PI)-6,ry1+13);
  }
  ctx.textAlign='right';
  ctx.fillText('0',rx0-5,ry(0)+3);ctx.fillText('1',rx0-5,ry(1)+3);ctx.fillText('4',rx0-5,ry(4)+3);

  /* kijelzők */
  if(vP)vP.textContent=fnum(P,1);
  if(vZ)vZ.textContent=fnum(Z,1);
  if(outGap)outGap.textContent=fnum(gap1,2)+' E₀';
  if(outW)outW.textContent=fnum(bw1,2)+' E₀';
  if(outEF)outEF.textContent=fnum(ef,2)+' E₀';
  if(outTip)outTip.textContent=isIns?'szigetelő':'fém';
 }

 if(bRed)bRed.onclick=()=>{view='red';bRed.classList.add('on');if(bExt)bExt.classList.remove('on');rajz();};
 if(bExt)bExt.onclick=()=>{view='ext';bExt.classList.add('on');if(bRed)bRed.classList.remove('on');rajz();};
 if(bFree)bFree.onclick=()=>{P=0.0;if(cP)cP.value='0.0';rajz();};
 if(bKit)bKit.onclick=()=>{P=4.71;if(cP)cP.value='4.7';rajz();};
 if(cP)cP.oninput=()=>{P=+cP.value;rajz();};
 if(cZ)cZ.oninput=()=>{Z=+cZ.value;rajz();};

 if(cP)cP.value=P.toFixed(1);
 if(cZ)cZ.value=Z.toFixed(1);
 KV.onResize(cv,rajz);
 rajz();
});
})();
