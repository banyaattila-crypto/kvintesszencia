'use strict';
/* IV. kötet, 4. fejezet: A hangya és a nyíl – párhuzamos eltolás, geodetikus háromszög és Foucault-inga gömbön. */
KV.reg('docarmo-d',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bAnim=$('[data-anim]'),cP=$('[data-k=p]'),cT=$('[data-k=t]'),lP=$('[data-lp]'),lT=$('[data-lt]');
 const sz=(v,n)=>{const s=Math.abs(v)<5e-4?0:v;return s.toFixed(n).replace('.',',').replace('-','−')};

 let mode='par',pFrac=0.60,tFrac=0.75,anim=false,rafId=0;

 /* 3D vetítés rögzített kellemes nézőpontból */
 function proj3(q,cx,cy,sc,yaw=0.52,pitch=0.42){
  const cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const x1=q[0]*cyw-q[1]*syw,y1=q[0]*syw+q[1]*cyw,z1=q[2];
  const y2=y1*cp-z1*sp,z2=y1*sp+z1*cp;
  const d=5.2/(5.2-y2*.34);
  return[cx+x1*sc*d,cy-z2*sc*d,y2];
 }
 const sph=(th,ph)=>[Math.sin(th)*Math.cos(ph),Math.sin(th)*Math.sin(ph),Math.cos(th)];
 const eTh=(th,ph)=>[Math.cos(th)*Math.cos(ph),Math.cos(th)*Math.sin(ph),-Math.sin(th)];
 const ePh=(th,ph)=>[-Math.sin(ph),Math.cos(ph),0];
 const add=(a,b,s=1)=>[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s];
 const norm=a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]};

 function params(){
  if(mode==='par'){
   /* colatitude theta0: 15..90 fok (pFrac=0.60 -> pontosan 60 fok -> Delta phi = 180 fok!) */
   const thDeg=15+pFrac*75,th=thDeg*Math.PI/180;
   const phi=tFrac*Math.PI*2;
   const holRad=2*Math.PI*(1-Math.cos(th));
   const kg=Math.cos(th)/Math.sin(th);
   return{thDeg,th,phi,holRad,holDeg:holRad*180/Math.PI,kg};
  }
  if(mode==='tri'){
   /* A = Északi-sark, B = (th1, 0), C = (th1, dPhi) */
   const dPhiDeg=25+pFrac*125,dPhi=dPhiDeg*Math.PI/180;
   const th1Deg=30+tFrac*60,th1=th1Deg*Math.PI/180;
   /* gömbi koszinusztétel a BC oldalra: cos a = cos^2 th1 + sin^2 th1 cos dPhi */
   const cosA=Math.cos(th1)**2+(Math.sin(th1)**2)*Math.cos(dPhi);
   const a=Math.acos(Math.max(-1,Math.min(1,cosA)));
   /* B és C szöge egyenlő (egyenlő szárú gömbháromszög): cos B = (cos th1 - cos th1 cos a)/(sin th1 sin a) */
   const sinDen=Math.max(1e-7,Math.sin(th1)*Math.sin(a));
   const cosB=(Math.cos(th1)*(1-Math.cos(a)))/sinDen;
   const B=Math.acos(Math.max(-1,Math.min(1,cosB)));
   const sumRad=dPhi+2*B,excRad=Math.max(0,sumRad-Math.PI);
   return{dPhiDeg,dPhi,th1Deg,th1,B,sumDeg:sumRad*180/Math.PI,excRad,excDeg:excRad*180/Math.PI};
  }
  /* Foucault-inga: szélesség lambda 0..90 fok (alap Budapest 47,5 fok), idő 0..24 óra */
  const lamDeg=pFrac*90,lam=lamDeg*Math.PI/180;
  const hrs=tFrac*24;
  const turnDay=360*Math.sin(lam),turnNow=15*hrs*Math.sin(lam);
  const perH=Math.sin(lam)>0.02?24/Math.sin(lam):Infinity;
  return{lamDeg,lam,th:Math.PI/2-lam,hrs,turnDay,turnNow,perH,capRad:2*Math.PI*(1-Math.sin(lam))};
 }

 function frissit(){
  cP.value=pFrac.toFixed(2);cT.value=tFrac.toFixed(2);
  const st=params();
  if(mode==='par'){
   lP.textContent='pólustáv θ₀';lT.textContent='körút (t)';
   $('[data-v=p]').textContent=`${Math.round(st.thDeg)}°`;
   $('[data-v=t]').textContent=`${Math.round(tFrac*100)}%`;
   $('[data-l1]').textContent='holonómia Δφ:';$('[data-r1]').textContent=sz(st.holDeg,1)+'°';
   $('[data-l2]').textContent='∬K dA:';$('[data-r2]').textContent=sz(st.holRad,2);
   $('[data-l3]').textContent='geod. k_g:';$('[data-r3]').textContent=sz(st.kg,2);
   $('[data-l4]').textContent='aktuális szög:';$('[data-r4]').textContent=sz(st.holDeg*tFrac,1)+'°';
  }else if(mode==='tri'){
   lP.textContent='csúcsszög α';lT.textContent='szárhossz θ₁';
   $('[data-v=p]').textContent=`${Math.round(st.dPhiDeg)}°`;
   $('[data-v=t]').textContent=`${Math.round(st.th1Deg)}°`;
   $('[data-l1]').textContent='szögösszeg:';$('[data-r1]').textContent=sz(st.sumDeg,1)+'°';
   $('[data-l2]').textContent='többlet:';$('[data-r2]').textContent=sz(st.excDeg,1)+'°';
   $('[data-l3]').textContent='∬K dA (ter.):';$('[data-r3]').textContent=sz(st.excRad,2);
   $('[data-l4]').textContent='alapszög β:';$('[data-r4]').textContent=sz(st.B*180/Math.PI,1)+'°';
  }else{
   lP.textContent='szélesség λ';lT.textContent='eltelt idő';
   $('[data-v=p]').textContent=sz(st.lamDeg,1)+'°';
   $('[data-v=t]').textContent=sz(st.hrs,1)+' ó';
   $('[data-l1]').textContent='elfordulás:';$('[data-r1]').textContent=sz(st.turnNow,1)+'°';
   $('[data-l2]').textContent='napi szög:';$('[data-r2]').textContent=sz(st.turnDay,1)+'°';
   $('[data-l3]').textContent='teljes kör:';$('[data-r3]').textContent=Number.isFinite(st.perH)&&st.perH<200?sz(st.perH,1)+' ó':'∞';
   $('[data-l4]').textContent='süveg ∬K dA:';$('[data-r4]').textContent=sz(2*Math.PI*Math.sin(st.lam),2);
  }
  rajz();
 }

 function drawSphereBase(c,cx,cy,sc,yaw){
  /* külső körvonal */
  c.fillStyle='rgba(20,28,46,.38)';c.strokeStyle='rgba(222,228,242,.38)';c.lineWidth=1.4;
  c.beginPath();c.arc(cx,cy,sc*1.02,0,Math.PI*2);c.fill();c.stroke();
  /* szélességi és hosszúsági háló */
  c.strokeStyle='rgba(185,195,220,.16)';c.lineWidth=1;
  for(let k=1;k<6;k++){
   const th=Math.PI*k/6;
   c.beginPath();
   for(let i=0;i<=48;i++){const p=proj3(sph(th,Math.PI*2*i/48),cx,cy,sc,yaw);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}
   c.stroke();
  }
  for(let k=0;k<6;k++){
   const ph=Math.PI*k/3;
   c.beginPath();
   for(let i=0;i<=32;i++){const p=proj3(sph(Math.PI*i/32,ph),cx,cy,sc,yaw);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}
   c.stroke();
  }
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const lw=Math.round(w*.40),rx0=lw+12,rw=w-rx0-12;
  const st=params();

  /* BAL PANEL */
  c.fillStyle='rgba(6,8,14,.62)';c.fillRect(10,10,lw-10,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,lw-10,h-20);
  const dcx=10+(lw-10)/2,dcy=h*.54,rad=Math.min(lw-38,h-66)*.44;

  /* JOBB PANEL */
  c.fillStyle='rgba(8,11,20,.68)';c.fillRect(rx0,10,rw,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,10,rw,h-20);
  const cx=rx0+rw*.50,cy=h*.53,sc=Math.min(rw,h)*.37;

  if(mode==='par'){
   /* BAL: Iránytű / holonómia szög a körút során */
   c.strokeStyle='rgba(222,228,242,.25)';c.lineWidth=1.2;
   c.beginPath();c.arc(dcx,dcy,rad,0,Math.PI*2);c.stroke();
   /* szög-szelet (holonómia) */
   const aCur=st.holRad*tFrac;
   c.fillStyle='rgba(255,106,80,.22)';
   c.beginPath();c.moveTo(dcx,dcy);c.arc(dcx,dcy,rad*.82,-Math.PI/2,-Math.PI/2+aCur,false);c.closePath();c.fill();
   /* kezdő irány (arany szaggatott) */
   c.strokeStyle='#ffc24a';c.lineWidth=2;c.setLineDash([4,3]);
   c.beginPath();c.moveTo(dcx,dcy);c.lineTo(dcx,dcy-rad*.88);c.stroke();c.setLineDash([]);
   /* eltolt nyíl (vörös) */
   const ax=dcx+Math.sin(aCur)*rad*.88,ay=dcy-Math.cos(aCur)*rad*.88;
   c.strokeStyle='#ff6a50';c.lineWidth=2.6;
   c.beginPath();c.moveTo(dcx,dcy);c.lineTo(ax,ay);c.stroke();
   c.fillStyle='#f6f1e7';c.beginPath();c.arc(dcx,dcy,3.5,0,Math.PI*2);c.fill();
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText('BELSŐ IRÁNYTŰ (Δφ)',18,24);
   c.fillStyle='#ff6a50';c.textAlign='center';c.fillText(`Δφ = ${sz(st.holDeg*tFrac,1)}°`,dcx,h-15);

   /* JOBB: 3D gömb + szélességi kör + párhuzamosan eltolt nyíl */
   drawSphereBase(c,cx,cy,sc,0.48);
   /* bezárt süveg jelzése vékony sávokkal */
   c.strokeStyle='rgba(255,194,74,.20)';c.lineWidth=1;
   for(let k=1;k<=4;k++){
    const thk=st.th*k/5;
    c.beginPath();
    for(let i=0;i<=40;i++){const p=proj3(sph(thk,Math.PI*2*i/40),cx,cy,sc,0.48);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}
    c.stroke();
   }
   /* maga a szélességi kör (arany) */
   c.strokeStyle='#ffc24a';c.lineWidth=2.1;c.beginPath();
   for(let i=0;i<=56;i++){const p=proj3(sph(st.th,Math.PI*2*i/56),cx,cy,sc,0.48);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}
   c.stroke();
   /* eltolt érintővektor mentén több fázisban (halványan), majd az aktuális (erősen) */
   const drawArr=(phVal,col,lwv)=>{
    const pt=sph(st.th,phVal),et=eTh(st.th,phVal),ep=ePh(st.th,phVal);
    /* párhuzamos eltolás egyenlete: alpha(phi) = -phi * cos(theta0) a meridiánhoz képest */
    const ang=-phVal*Math.cos(st.th);
    const dir=add(add([0,0,0],et,Math.cos(ang)),ep,Math.sin(ang));
    const p0=proj3(pt,cx,cy,sc,0.48),p1=proj3(add(pt,dir,0.46),cx,cy,sc,0.48);
    c.strokeStyle=col;c.lineWidth=lwv;c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(p1[0],p1[1]);c.stroke();
    return p0;
   };
   drawArr(0,'rgba(255,194,74,.75)',2.0);
   const steps=Math.max(1,Math.floor(tFrac*12));
   for(let i=1;i<steps;i++)drawArr(st.phi*i/steps,'rgba(92,184,190,.42)',1.4);
   const pCur=drawArr(st.phi,'#ff6a50',2.8);
   c.fillStyle='#f6f1e7';c.beginPath();c.arc(pCur[0],pCur[1],4.2,0,Math.PI*2);c.fill();
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText('PÁRHUZAMOS ELTOLÁS A GÖMBÖN',rx0+8,24);

  }else if(mode==='tri'){
   /* BAL: Szögtöbblet mérő */
   const barW=lw-52,bx=26,by=h*.44,bh=22;
   const frac180=180/360,fracSum=Math.min(1,st.sumDeg/360);
   c.fillStyle='rgba(222,228,242,.12)';c.fillRect(bx,by,barW,bh);
   c.fillStyle='rgba(92,184,190,.55)';c.fillRect(bx,by,barW*frac180,bh);
   c.fillStyle='rgba(255,106,80,.78)';c.fillRect(bx+barW*frac180,by,barW*(fracSum-frac180),bh);
   c.strokeStyle='#f6f1e7';c.lineWidth=1.4;c.beginPath();c.moveTo(bx+barW*frac180,by-6);c.lineTo(bx+barW*frac180,by+bh+6);c.stroke();
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText('SZÖGÖSSZEG (α + β + γ)',18,24);
   c.fillStyle='#5cb8be';c.textAlign='center';c.fillText('180° (sík)',bx+barW*frac180,by-12);
   c.fillStyle='#ff6a50';c.fillText(`+${sz(st.excDeg,1)}° többlet`,dcx,by+bh+22);
   c.fillStyle='#ffc24a';c.fillText(`α=${Math.round(st.dPhiDeg)}°  β=γ=${sz(st.B*180/Math.PI,1)}°`,dcx,h-18);

   /* JOBB: 3D gömb + valódi főkör-háromszög A-B-C */
   drawSphereBase(c,cx,cy,sc,0.35);
   const A=[0,0,1],B=sph(st.th1,0),C=sph(st.th1,st.dPhi);
   /* slerp két gömbpont között (valódi főkör!) */
   const slerp=(p,q,n)=>{
    const dp=Math.max(-1,Math.min(1,p[0]*q[0]+p[1]*q[1]+p[2]*q[2])),om=Math.acos(dp);
    const pts=[];
    for(let i=0;i<=n;i++){
     const t=i/n;
     let r;
     if(om<1e-4)r=p;
     else{const s1=Math.sin((1-t)*om)/Math.sin(om),s2=Math.sin(t*om)/Math.sin(om);r=[p[0]*s1+q[0]*s2,p[1]*s1+q[1]*s2,p[2]*s1+q[2]*s2]}
     pts.push(proj3(r,cx,cy,sc,0.35));
    }
    return pts;
   };
   const e1=slerp(A,B,20),e2=slerp(B,C,24),e3=slerp(C,A,20);
   const poly=[...e1,...e2,...e3];
   c.fillStyle='rgba(255,194,74,.24)';c.strokeStyle='#ff6a50';c.lineWidth=2.4;
   c.beginPath();poly.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();c.stroke();
   [A,B,C].forEach(v=>{const p=proj3(v,cx,cy,sc,0.35);c.fillStyle='#f6f1e7';c.beginPath();c.arc(p[0],p[1],4,0,Math.PI*2);c.fill()});
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText('GEODETIKUS HÁROMSZÖG (∬K dA)',rx0+8,24);

  }else{
   /* BAL: Foucault-inga padló-órája */
   c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1.2;
   c.beginPath();c.arc(dcx,dcy,rad,0,Math.PI*2);c.stroke();
   for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    c.beginPath();c.moveTo(dcx+Math.cos(a)*rad*.9,dcy+Math.sin(a)*rad*.9);c.lineTo(dcx+Math.cos(a)*rad,dcy+Math.sin(a)*rad);c.stroke();
   }
   const ang=st.turnNow*Math.PI/180;
   c.fillStyle='rgba(255,106,80,.18)';
   c.beginPath();c.moveTo(dcx,dcy);c.arc(dcx,dcy,rad*.78,-Math.PI/2,-Math.PI/2+Math.min(Math.PI*2,ang),false);c.closePath();c.fill();
   /* 0 óra sík (arany szaggatott) */
   c.strokeStyle='#ffc24a';c.lineWidth=1.6;c.setLineDash([4,3]);
   c.beginPath();c.moveTo(dcx,dcy-rad*.88);c.lineTo(dcx,dcy+rad*.88);c.stroke();c.setLineDash([]);
   /* aktuális lengéssík (vörös) */
   const dx=Math.sin(ang)*rad*.88,dy=-Math.cos(ang)*rad*.88;
   c.strokeStyle='#ff6a50';c.lineWidth=2.6;
   c.beginPath();c.moveTo(dcx-dx,dcy-dy);c.lineTo(dcx+dx,dcy+dy);c.stroke();
   c.fillStyle='#f6f1e7';c.beginPath();c.arc(dcx,dcy,3.5,0,Math.PI*2);c.fill();
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText('INGA LENGÉSSÍKJA',18,24);
   c.fillStyle='#ffc24a';c.textAlign='center';c.fillText(`λ=${sz(st.lamDeg,1)}° (${sz(st.hrs,1)} ó)`,dcx,h-15);

   /* JOBB: 3D Föld + szélességi kör + elforduló lengéssík */
   const phRot=tFrac*Math.PI*2;
   drawSphereBase(c,cx,cy,sc,0.48+phRot*.25);
   c.strokeStyle='#ffc24a';c.lineWidth=2;c.beginPath();
   for(let i=0;i<=56;i++){const p=proj3(sph(st.th,Math.PI*2*i/56),cx,cy,sc,0.48+phRot*.25);i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}
   c.stroke();
   const pt=sph(st.th,phRot),et=eTh(st.th,phRot),ep=ePh(st.th,phRot);
   const aPl=-phRot*Math.sin(st.lam);
   const dir=add(add([0,0,0],et,Math.cos(aPl)),ep,Math.sin(aPl));
   const p0=proj3(pt,cx,cy,sc,0.48+phRot*.25);
   const pA=proj3(add(pt,dir,0.42),cx,cy,sc,0.48+phRot*.25),pB=proj3(add(pt,dir,-0.42),cx,cy,sc,0.48+phRot*.25);
   c.strokeStyle='#ff6a50';c.lineWidth=2.8;c.beginPath();c.moveTo(pB[0],pB[1]);c.lineTo(pA[0],pA[1]);c.stroke();
   c.fillStyle='#f6f1e7';c.beginPath();c.arc(p0[0],p0[1],4.2,0,Math.PI*2);c.fill();
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText('FOUCAULT-INGA · FÖLD FORGÁSA',rx0+8,24);
  }
 }

 function tick(){
  if(!anim)return;
  tFrac=(tFrac+0.0045)%1;
  frissit();
  rafId=requestAnimationFrame(tick);
 }

 modes.forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;modes.forEach(q=>q.classList.toggle('on',q===b));
  if(mode==='par'){pFrac=0.60;tFrac=0.75}
  else if(mode==='tri'){pFrac=0.52;tFrac=1.00}
  else{pFrac=47.5/90;tFrac=0.50}
  frissit();
 });
 bAnim.onclick=()=>{
  anim=!anim;bAnim.classList.toggle('on',anim);bAnim.textContent=anim?'Állj':'Indít';
  if(anim)tick();else cancelAnimationFrame(rafId);
 };
 cP.oninput=()=>{pFrac=+cP.value;frissit()};
 cT.oninput=()=>{tFrac=+cT.value;frissit()};
 KV.onResize(cv,rajz);frissit();
});