'use strict';
/* IV. kötet, 3. fejezet: A hajlás mátrixa – főgörbületek, Gauss- és középgörbület, Dupin-indikátrix és 3D főmetszetek. */
KV.reg('docarmo-c',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bAnim=$('[data-anim]'),cU=$('[data-k=u]'),cV=$('[data-k=v]');
 const sz=(v,n)=>{const s=Math.abs(v)<5e-4?0:v;return s.toFixed(n).replace('.',',').replace('-','−')};

 let mode='torus',uFrac=0.12,vFrac=0.22,yaw=0.62,anim=false,rafId=0;

 const ranges={
  torus:{u0:0,u1:Math.PI*2,v0:0,v1:Math.PI*2},
  saddle:{u0:-1.15,u1:1.15,v0:-1.15,v1:1.15},
  catenoid:{u0:-1.15,u1:1.15,v0:0,v1:Math.PI*2},
  cylinder:{u0:0,u1:Math.PI*2,v0:-1.15,v1:1.15}
 };

 function surf(u,v){
  if(mode==='torus'){
   const R=1.28,r=0.50,q=R+r*Math.cos(u);
   return[q*Math.cos(v),q*Math.sin(v),r*Math.sin(u)];
  }
  if(mode==='saddle'){
   return[u,v,0.52*(u*u-v*v)];
  }
  if(mode==='catenoid'){
   const a=0.72,c=a*Math.cosh(u);
   return[c*Math.cos(v),c*Math.sin(v),a*u];
  }
  /* henger */
  const R=0.95;
  return[R*Math.cos(u),R*Math.sin(u),v];
 }

 function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
 function norm(a){const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]}
 function add(a,b,s=1){return[a[0]+b[0]*s,a[1]+b[1]*s,a[2]+b[2]*s]}

 function shape(u,v){
  const h=1e-4,p=surf(u,v);
  const pu1=surf(u+h,v),pu0=surf(u-h,v),pv1=surf(u,v+h),pv0=surf(u,v-h);
  const xu=[(pu1[0]-pu0[0])/(2*h),(pu1[1]-pu0[1])/(2*h),(pu1[2]-pu0[2])/(2*h)];
  const xv=[(pv1[0]-pv0[0])/(2*h),(pv1[1]-pv0[1])/(2*h),(pv1[2]-pv0[2])/(2*h)];
  const xuu=[(pu1[0]-2*p[0]+pu0[0])/(h*h),(pu1[1]-2*p[1]+pu0[1])/(h*h),(pu1[2]-2*p[2]+pu0[2])/(h*h)];
  const xvv=[(pv1[0]-2*p[0]+pv0[0])/(h*h),(pv1[1]-2*p[1]+pv0[1])/(h*h),(pv1[2]-2*p[2]+pv0[2])/(h*h)];
  const p11=surf(u+h,v+h),p10=surf(u+h,v-h),p01=surf(u-h,v+h),p00=surf(u-h,v-h);
  const xuv=[(p11[0]-p10[0]-p01[0]+p00[0])/(4*h*h),(p11[1]-p10[1]-p01[1]+p00[1])/(4*h*h),(p11[2]-p10[2]-p01[2]+p00[2])/(4*h*h)];
  const E=dot(xu,xu),F=dot(xu,xv),G=dot(xv,xv);
  const cr=[xu[1]*xv[2]-xu[2]*xv[1],xu[2]*xv[0]-xu[0]*xv[2],xu[0]*xv[1]-xu[1]*xv[0]];
  const N=norm(cr);
  const e=dot(N,xuu),f=dot(N,xuv),g=dot(N,xvv);
  const detI=Math.max(1e-9,E*G-F*F);
  /* Weingarten mátrix A = I^{-1} II = [[a11, a12], [a21, a22]] */
  const a11=(G*e-F*f)/detI,a12=(G*f-F*g)/detI,a21=(-F*e+E*f)/detI,a22=(-F*f+E*g)/detI;
  const K=(e*g-f*f)/detI,H=0.5*(a11+a22);
  const disc=Math.sqrt(Math.max(0,H*H-K));
  const k1=H+disc,k2=H-disc;
  /* sajátirányok (u', v') -> 3D egységvektorok e1, e2 */
  let w1;
  if(Math.abs(a12)>1e-6)w1=[a12,k1-a11];
  else if(Math.abs(a21)>1e-6)w1=[k1-a22,a21];
  else w1=Math.abs(a11-k1)<Math.abs(a22-k1)?[1,0]:[0,1];
  const e1=norm([w1[0]*xu[0]+w1[1]*xv[0],w1[0]*xu[1]+w1[1]*xv[1],w1[0]*xu[2]+w1[1]*xv[2]]);
  /* e2 = N x e1 garantáltan ortonormált T_p(S)-ben */
  const e2=norm([N[1]*e1[2]-N[2]*e1[1],N[2]*e1[0]-N[0]*e1[2],N[0]*e1[1]-N[1]*e1[0]]);
  return{p,N,e1,e2,k1,k2,K,H};
 }

 function uv(){
  const rg=ranges[mode];
  return[rg.u0+uFrac*(rg.u1-rg.u0),rg.v0+vFrac*(rg.v1-rg.v0)];
 }

 function frissit(){
  cU.value=uFrac.toFixed(2);cV.value=vFrac.toFixed(2);
  const[u,v]=uv(),st=shape(u,v);
  $('[data-v=u]').textContent=sz(u,2);
  $('[data-v=v]').textContent=sz(v,2);
  $('[data-k1]').textContent=sz(st.k1,2);
  $('[data-k2]').textContent=sz(st.k2,2);
  $('[data-kg]').textContent=sz(st.K,2);
  $('[data-hm]').textContent=sz(st.H,2);
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const lw=Math.round(w*.40),rx0=lw+12,rw=w-rx0-12;
  const rg=ranges[mode],[uCur,vCur]=uv(),st=shape(uCur,vCur);

  /* BAL PANEL: Dupin-indikátrix (k1 x^2 + k2 y^2 = +-1) és főirányok */
  c.fillStyle='rgba(6,8,14,.62)';c.fillRect(10,10,lw-10,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,lw-10,h-20);

  const dcx=10+(lw-10)/2,dcy=h*.54,rad=Math.min(lw-38,h-66)*.44;
  c.save();c.beginPath();c.rect(11,11,lw-12,h-22);c.clip();
  /* koordinátatengelyek: e1 (arany), e2 (cián) */
  c.strokeStyle='rgba(255,194,74,.55)';c.lineWidth=1.3;
  c.beginPath();c.moveTo(dcx-rad*1.1,dcy);c.lineTo(dcx+rad*1.1,dcy);c.stroke();
  c.strokeStyle='rgba(92,184,190,.55)';c.lineWidth=1.3;
  c.beginPath();c.moveTo(dcx,dcy-rad*1.1);c.lineTo(dcx,dcy+rad*1.1);c.stroke();

  const kMax=Math.max(0.4,Math.abs(st.k1),Math.abs(st.k2));
  const scD=rad*0.72*Math.sqrt(kMax);
  const epsK=0.025;
  let tipus='PARABOLIKUS (K = 0)';

  if(st.K>epsK){
   tipus='ELLIPTIKUS (K > 0)';
   const rx=scD/Math.sqrt(Math.abs(st.k1)),ry=scD/Math.sqrt(Math.abs(st.k2));
   c.fillStyle='rgba(255,194,74,.16)';c.strokeStyle='#ffc24a';c.lineWidth=2.1;
   c.beginPath();c.ellipse(dcx,dcy,Math.min(rad*1.05,rx),Math.min(rad*1.05,ry),0,0,Math.PI*2);c.fill();c.stroke();
  }else if(st.K<-epsK){
   tipus='HIPERBOLIKUS (K < 0)';
   const a=scD/Math.sqrt(Math.abs(st.k1)),b=scD/Math.sqrt(Math.abs(st.k2));
   /* aszimptotikus egyenesek (vörös szaggatott) */
   const sl=b/a;
   c.strokeStyle='rgba(255,106,80,.78)';c.lineWidth=1.4;c.setLineDash([4,3]);
   c.beginPath();
   c.moveTo(dcx-rad*1.2,dcy-rad*1.2*sl);c.lineTo(dcx+rad*1.2,dcy+rad*1.2*sl);
   c.moveTo(dcx-rad*1.2,dcy+rad*1.2*sl);c.lineTo(dcx+rad*1.2,dcy-rad*1.2*sl);
   c.stroke();c.setLineDash([]);
   /* +1 hiperbola ágak (arany, e1 irány) */
   c.strokeStyle='#ffc24a';c.lineWidth=2;
   [-1,1].forEach(sg=>{
    c.beginPath();
    for(let i=-24;i<=24;i++){const t=i*.08,x=dcx+sg*a*Math.cosh(t),y=dcy-b*Math.sinh(t);i===-24?c.moveTo(x,y):c.lineTo(x,y)}
    c.stroke();
   });
   /* -1 konjugált hiperbola ágak (cián, e2 irány) */
   c.strokeStyle='#5cb8be';c.lineWidth=2;
   [-1,1].forEach(sg=>{
    c.beginPath();
    for(let i=-24;i<=24;i++){const t=i*.08,x=dcx+a*Math.sinh(t),y=dcy-sg*b*Math.cosh(t);i===-24?c.moveTo(x,y):c.lineTo(x,y)}
    c.stroke();
   });
  }else{
   /* parabolikus: két párhuzamos egyenes */
   const d=scD/Math.sqrt(Math.max(0.2,Math.abs(st.k1),Math.abs(st.k2)));
   c.strokeStyle='#ffc24a';c.lineWidth=2.1;
   if(Math.abs(st.k1)>=Math.abs(st.k2)){
    c.beginPath();c.moveTo(dcx-d,dcy-rad);c.lineTo(dcx-d,dcy+rad);c.moveTo(dcx+d,dcy-rad);c.lineTo(dcx+d,dcy+rad);c.stroke();
   }else{
    c.beginPath();c.moveTo(dcx-rad,dcy-d);c.lineTo(dcx+rad,dcy-d);c.moveTo(dcx-rad,dcy+d);c.lineTo(dcx+rad,dcy+d);c.stroke();
   }
  }
  c.fillStyle='#f6f1e7';c.beginPath();c.arc(dcx,dcy,3.5,0,Math.PI*2);c.fill();
  c.restore();

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('DUPIN-INDIKÁTRIX',18,24);
  c.fillStyle='#ffc24a';c.textAlign='right';c.fillText('e₁',dcx+rad*1.05,dcy-5);
  c.fillStyle='#5cb8be';c.textAlign='left';c.fillText('e₂',dcx+6,dcy-rad*.92);
  c.fillStyle=st.K>epsK?'#ffc24a':st.K<-epsK?'#ff6a50':'#5cb8be';
  c.textAlign='center';c.fillText(tipus,dcx,h-15);

  /* JOBB PANEL: 3D felület + két főmetszet íve + N */
  c.fillStyle='rgba(8,11,20,.68)';c.fillRect(rx0,10,rw,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,10,rw,h-20);

  const cx=rx0+rw*.50,cy=h*.52,sc=Math.min(rw,h)*.27;
  const cyw=Math.cos(yaw),syw=Math.sin(yaw),pitch=0.45,cp=Math.cos(pitch),sp=Math.sin(pitch);
  const P=q=>{
   const x1=q[0]*cyw-q[1]*syw,y1=q[0]*syw+q[1]*cyw,z1=q[2];
   const y2=y1*cp-z1*sp,z2=y1*sp+z1*cp;
   const d=4.8/(4.8-y2*.36);
   return[cx+x1*sc*d,cy-z2*sc*d];
  };

  c.save();c.beginPath();c.rect(rx0+1,11,rw-2,h-22);c.clip();

  /* drótháló */
  const nu=10,nv=16;
  c.strokeStyle='rgba(222,228,242,.20)';c.lineWidth=1;
  for(let i=0;i<=nu;i++){
   const u=rg.u0+(rg.u1-rg.u0)*i/nu;
   c.beginPath();
   for(let j=0;j<=36;j++){const v=rg.v0+(rg.v1-rg.v0)*j/36,pt=P(surf(u,v));j?c.lineTo(pt[0],pt[1]):c.moveTo(pt[0],pt[1])}
   c.stroke();
  }
  for(let j=0;j<=nv;j++){
   const v=rg.v0+(rg.v1-rg.v0)*j/nv;
   c.beginPath();
   for(let i=0;i<=28;i++){const u=rg.u0+(rg.u1-rg.u0)*i/28,pt=P(surf(u,v));i?c.lineTo(pt[0],pt[1]):c.moveTo(pt[0],pt[1])}
   c.stroke();
  }

  /* két főmetszet másodrendű simulóíve: p + s*e_i + 0.5*k_i*s^2*N */
  const drawArc=(dir,kap,col)=>{
   c.strokeStyle=col;c.lineWidth=2.6;c.beginPath();
   for(let i=-14;i<=14;i++){
    const s=i*0.038;
    const q=add(add(st.p,dir,s),st.N,0.5*kap*s*s);
    const pt=P(q);
    i===-14?c.moveTo(pt[0],pt[1]):c.lineTo(pt[0],pt[1]);
   }
   c.stroke();
  };
  drawArc(st.e1,st.k1,'#ffc24a');
  drawArc(st.e2,st.k2,'#5cb8be');

  /* egységnormális N (vörös) */
  const p0=P(st.p),pn=P(add(st.p,st.N,0.72));
  c.strokeStyle='#ff6a50';c.lineWidth=2.3;c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(pn[0],pn[1]);c.stroke();
  c.fillStyle='#ff6a50';c.font='600 10.5px "JetBrains Mono",monospace';c.textAlign='center';
  c.fillText('N',pn[0]+(pn[0]>=p0[0]?9:-9),pn[1]+(pn[1]>=p0[1]?10:-5));

  c.fillStyle='#f6f1e7';c.beginPath();c.arc(p0[0],p0[1],4.2,0,Math.PI*2);c.fill();
  c.restore();

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('3D FELÜLET · FŐMETSZETEK (k₁, k₂) ÉS N',rx0+8,24);
 }

 function tick(){
  if(!anim)return;
  yaw=(yaw+0.012)%(Math.PI*2);
  rajz();
  rafId=requestAnimationFrame(tick);
 }

 modes.forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;modes.forEach(q=>q.classList.toggle('on',q===b));
  uFrac=mode==='torus'?0.12:mode==='saddle'?0.50:mode==='catenoid'?0.50:0.25;
  vFrac=mode==='saddle'?0.50:0.22;
  frissit();
 });
 bAnim.onclick=()=>{
  anim=!anim;bAnim.classList.toggle('on',anim);bAnim.textContent=anim?'Állj':'Forgat';
  if(anim)tick();else cancelAnimationFrame(rafId);
 };
 cU.oninput=()=>{uFrac=+cU.value;frissit()};
 cV.oninput=()=>{vFrac=+cV.value;frissit()};
 KV.onResize(cv,rajz);frissit();
});