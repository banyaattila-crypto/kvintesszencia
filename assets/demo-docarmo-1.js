'use strict';
/* IV. kötet, 1. fejezet: A mozgó keret – Frenet-triéder, simulókör, görbület és csavarodás. */
KV.reg('docarmo-a',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bAnim=$('[data-anim]'),cT=$('[data-k=t]'),cP=$('[data-k=p]'),lP=$('[data-lp]');
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');

 let mode='ell',tFrac=0.14,par=0.62,anim=false,rafId=0;

 /* Fresnel-integrál numerikusan klotoidhoz (c = par*2.2) */
 function klotPt(s,c){
  const N=Math.max(12,Math.round(Math.abs(s)*40)),h=s/N;
  let x=0,y=0;
  for(let i=0;i<N;i++){
   const u=(i+.5)*h,ang=.5*c*u*u;
   x+=Math.cos(ang)*h;y+=Math.sin(ang)*h;
  }
  return[x,y];
 }

 /* görbék: {pt(u), tVec(u), nVec(u), kappa(u), tau(u), sVal(u), uMax} */
 function evalCurve(u){
  if(mode==='ell'){
   const a=1.45,b=Math.max(0.45,a*par),c=Math.cos(u),s=Math.sin(u);
   const x=a*c,y=b*s,dx=-a*s,dy=b*c,ddx=-a*c,ddy=-b*s;
   const sp=Math.hypot(dx,dy),kap=(dx*ddy-dy*ddx)/(sp*sp*sp);
   const tx=dx/sp,ty=dy/sp,nx=-ty*(kap>=0?1:-1),ny=tx*(kap>=0?1:-1);
   /* ívhossz 0..u numerikusan */
   let sl=0;const M=40;for(let i=0;i<M;i++){const v=(i+.5)*u/M;sl+=Math.hypot(-a*Math.sin(v),b*Math.cos(v))*(u/M)}
   return{x,y,tx,ty,nx,ny,kap:Math.abs(kap),tau:0,s:sl};
  }
  if(mode==='klot'){
   const c=0.5+par*2.0,sLen=u,ang=.5*c*sLen*sLen;
   const[x,y]=klotPt(sLen,c);
   const tx=Math.cos(ang),ty=Math.sin(ang),nx=-ty,ny=tx;
   return{x,y,tx,ty,nx,ny,kap:Math.abs(c*sLen),tau:0,s:sLen};
  }
  if(mode==='rose'){
   const amp=0.12+par*0.35,r=1+amp*Math.cos(3*u),dr=-3*amp*Math.sin(3*u),ddr=-9*amp*Math.cos(3*u);
   const c=Math.cos(u),s=Math.sin(u);
   const x=r*c,y=r*s,dx=dr*c-r*s,dy=dr*s+r*c,ddx=(ddr-r)*c-2*dr*s,ddy=(ddr-r)*s+2*dr*c;
   const sp=Math.hypot(dx,dy),kap=(dx*ddy-dy*ddx)/(sp*sp*sp);
   const tx=dx/sp,ty=dy/sp,sgn=kap>=0?1:-1;
   let sl=0;const M=40;for(let i=0;i<M;i++){const v=(i+.5)*u/M,rv=1+amp*Math.cos(3*v),drv=-3*amp*Math.sin(3*v);sl+=Math.hypot(drv,rv)*(u/M)}
   return{x,y,tx,ty,nx:-ty*sgn,ny:tx*sgn,kap:Math.abs(kap),tau:0,s:sl};
  }
  /* 3D csavarvonal: a=1.0, b=par*1.4 */
  const a=1.0,b=par*1.4,sp=Math.hypot(a,b),c=Math.cos(u),s=Math.sin(u);
  return{
   x:a*c,y:a*s,z:b*u,
   t:[(-a*s)/sp,(a*c)/sp,b/sp],
   n:[-c,-s,0],
   bVec:[(b*s)/sp,(-b*c)/sp,a/sp],
   kap:a/(a*a+b*b),tau:b/(a*a+b*b),s:sp*u
  };
 }

 function uMax(){return mode==='klot'?2.8:mode==='helix'?4*Math.PI:2*Math.PI}

 function frissit(){
  cT.value=tFrac.toFixed(2);cP.value=par.toFixed(2);
  lP.textContent=mode==='ell'?'arány b/a':mode==='klot'?'meredekség c':mode==='helix'?'emelkedés b':'hullám c';
  $('[data-v=t]').textContent=`${Math.round(tFrac*100)}%`;
  $('[data-v=p]').textContent=sz(mode==='helix'?par*1.4:par,2);
  const st=evalCurve(tFrac*uMax());
  const R=st.kap>1e-4?1/st.kap:Infinity;
  $('[data-kap]').textContent=sz(st.kap,2);
  $('[data-rad]').textContent=Number.isFinite(R)&&R<99?sz(R,2):'∞';
  $('[data-tau]').textContent=sz(st.tau,2);
  $('[data-arc]').textContent=sz(st.s,2);
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const lw=Math.round(w*.56),rx0=lw+12,rw=w-rx0-12;
  c.fillStyle='rgba(8,11,20,.65)';c.fillRect(10,10,lw-10,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,lw-10,h-20);

  const uCur=tFrac*uMax(),st=evalCurve(uCur);

  if(mode==='helix'){
   /* 3D izometrikus vetítés */
   const cx=10+(lw-10)/2,cy=h*.78,sc=Math.min(lw*.22,h*.19);
   const P=(x,y,z)=>[cx+sc*(x*.88-y*.48),cy-sc*(z*.30+x*.22+y*.38)];
   /* tengely */
   const[ax0,ay0]=P(0,0,0),[ax1,ay1]=P(0,0,par*1.4*4*Math.PI+1.2);
   c.strokeStyle='rgba(185,195,220,.22)';c.lineWidth=1;c.setLineDash([3,3]);
   c.beginPath();c.moveTo(ax0,ay0);c.lineTo(ax1,ay1);c.stroke();c.setLineDash([]);
   /* csavarvonal */
   c.strokeStyle='rgba(246,241,231,.75)';c.lineWidth=2;c.beginPath();
   for(let i=0;i<=160;i++){const u=4*Math.PI*i/160,q=evalCurve(u),[px,py]=P(q.x,q.y,q.z);i?c.lineTo(px,py):c.moveTo(px,py)}
   c.stroke();
   /* Frenet triéder (t arany, n cián, b vörös) */
   const[px,py]=P(st.x,st.y,st.z);
   const vec=(v,col,lbl)=>{
    const[qx,qy]=P(st.x+v[0]*.9,st.y+v[1]*.9,st.z+v[2]*.9);
    c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();c.moveTo(px,py);c.lineTo(qx,qy);c.stroke();
    c.fillStyle=col;c.font='600 11px "JetBrains Mono",monospace';c.textAlign='center';c.fillText(lbl,qx+7,qy-4);
   };
   vec(st.t,'#ffc24a','t');vec(st.n,'#5cb8be','n');vec(st.bVec,'#ff6a50','b');
   c.fillStyle='#f6f1e7';c.beginPath();c.arc(px,py,4.5,0,Math.PI*2);c.fill();
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText('3D FRENET-TRIÉDER (t, n, b)',18,24);
  }else{
   /* 2D síkgörbe + simulókör + (t, n) keret */
   const sc=mode==='klot'?Math.min(lw,h)*.34:Math.min(lw-36,h-44)/3.6;
   const cx=mode==='klot'?36:10+(lw-10)/2,cy=mode==='klot'?h-42:h*.52;
   const X=x=>cx+x*sc,Y=y=>cy-y*sc;
   /* görbe */
   c.strokeStyle='rgba(246,241,231,.82)';c.lineWidth=2;c.beginPath();
   const Np=140,um=uMax();
   for(let i=0;i<=Np;i++){const q=evalCurve(um*i/Np);i?c.lineTo(X(q.x),Y(q.y)):c.moveTo(X(q.x),Y(q.y))}
   c.stroke();
   /* simulókör (vörös) */
   if(st.kap>0.06){
    const R=1/st.kap,ox=st.x+R*st.nx,oy=st.y+R*st.ny;
    c.save();c.beginPath();c.rect(11,11,lw-12,h-22);c.clip();
    c.strokeStyle='rgba(255,106,80,.72)';c.lineWidth=1.6;c.setLineDash([4,3]);
    c.beginPath();c.arc(X(ox),Y(oy),R*sc,0,Math.PI*2);c.stroke();c.setLineDash([]);
    c.strokeStyle='rgba(255,106,80,.38)';c.lineWidth=1;c.beginPath();c.moveTo(X(st.x),Y(st.y));c.lineTo(X(ox),Y(oy));c.stroke();
    c.fillStyle='#ff6a50';c.beginPath();c.arc(X(ox),Y(oy),3,0,Math.PI*2);c.fill();
    c.restore();
   }
   /* t (arany) és n (cián) */
   const Lvec=0.65;
   const drawV=(vx,vy,col,lbl)=>{
    const ex=X(st.x+vx*Lvec),ey=Y(st.y+vy*Lvec);
    c.strokeStyle=col;c.lineWidth=2.3;c.beginPath();c.moveTo(X(st.x),Y(st.y));c.lineTo(ex,ey);c.stroke();
    c.fillStyle=col;c.font='600 11px "JetBrains Mono",monospace';c.textAlign='center';c.fillText(lbl,ex+6,ey-4);
   };
   drawV(st.tx,st.ty,'#ffc24a','t');drawV(st.nx,st.ny,'#5cb8be','n');
   c.fillStyle='#f6f1e7';c.beginPath();c.arc(X(st.x),Y(st.y),4.5,0,Math.PI*2);c.fill();
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText('SIMULÓKÖR ÉS (t, n) KERET',18,24);
  }

  /* JOBB PANEL: görbületi görbe κ(t) vagy csavarvonal κ(b), τ(b) */
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(rx0,10,rw,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,10,rw,h-20);
  const gx=rx0+10,gw=rw-20,gy=h-28,gh=h-56;

  if(mode==='helix'){
   const Xb=b=>gx+(b/1.6)*gw,Yv=v=>gy-Math.min(1,v/1.1)*gh;
   c.strokeStyle='#ff6a50';c.lineWidth=2.1;c.beginPath();
   for(let i=0;i<=60;i++){const b=1.6*i/60,v=1/(1+b*b);i?c.lineTo(Xb(b),Yv(v)):c.moveTo(Xb(b),Yv(v))}
   c.stroke();
   c.strokeStyle='#ffc24a';c.lineWidth=2.1;c.beginPath();
   for(let i=0;i<=60;i++){const b=1.6*i/60,v=b/(1+b*b);i?c.lineTo(Xb(b),Yv(v)):c.moveTo(Xb(b),Yv(v))}
   c.stroke();
   const bCur=par*1.4;
   c.fillStyle='#ff6a50';c.beginPath();c.arc(Xb(bCur),Yv(st.kap),4.5,0,Math.PI*2);c.fill();
   c.fillStyle='#ffc24a';c.beginPath();c.arc(Xb(bCur),Yv(st.tau),4.5,0,Math.PI*2);c.fill();
   c.font='500 9.5px "JetBrains Mono",monospace';
   c.fillStyle='#ff6a50';c.textAlign='left';c.fillText('κ(b)',rx0+8,24);
   c.fillStyle='#ffc24a';c.textAlign='right';c.fillText('τ(b)',rx0+rw-8,24);
   c.fillStyle='#b9c3dc';c.textAlign='center';c.fillText('emelkedés b',rx0+rw/2,h-14);
  }else{
   const Np=80,um=uMax(),ks=[];
   for(let i=0;i<=Np;i++)ks.push(evalCurve(um*i/Np).kap);
   const kMax=Math.max(1.2,...ks)*1.12;
   const Xu=f=>gx+f*gw,Yk=v=>gy-(v/kMax)*gh;
   c.strokeStyle='#ff6a50';c.lineWidth=2.2;c.beginPath();
   ks.forEach((v,i)=>{const px=Xu(i/Np),py=Yk(v);i?c.lineTo(px,py):c.moveTo(px,py)});
   c.stroke();
   /* ellipszis 4 csúcsának jelölése */
   if(mode==='ell'){
    [0,.25,.5,.75].forEach(f=>{const q=evalCurve(f*um);c.fillStyle='#ffc24a';c.beginPath();c.arc(Xu(f),Yk(q.kap),3.5,0,Math.PI*2);c.fill()});
   }
   c.fillStyle='#f6f1e7';c.beginPath();c.arc(Xu(tFrac),Yk(st.kap),5,0,Math.PI*2);c.fill();
   c.strokeStyle='#ff6a50';c.lineWidth=1.8;c.stroke();
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
   c.textAlign='left';c.fillText('GÖRBÜLET κ(t)',rx0+8,24);
   c.textAlign='center';c.fillText(mode==='ell'?'4 arany csúcs':'pozíció t',rx0+rw/2,h-14);
  }
 }

 function tick(){
  if(!anim)return;
  tFrac=(tFrac+0.004)%1;
  frissit();
  rafId=requestAnimationFrame(tick);
 }

 modes.forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;modes.forEach(q=>q.classList.toggle('on',q===b));
  tFrac=mode==='klot'?0.55:0.14;
  par=mode==='ell'?0.62:mode==='helix'?0.55:0.50;
  frissit();
 });
 bAnim.onclick=()=>{
  anim=!anim;bAnim.classList.toggle('on',anim);bAnim.textContent=anim?'Állj':'Mozgat';
  if(anim)tick();else cancelAnimationFrame(rafId);
 };
 cT.oninput=()=>{tFrac=+cT.value;frissit()};
 cP.oninput=()=>{par=+cP.value;frissit()};
 KV.onResize(cv,rajz);frissit();
});
