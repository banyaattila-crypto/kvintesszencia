'use strict';
/* IV. kötet, 2. fejezet: Az első alapforma – (u,v) paramétersík, 3D felület, metrikus ellipszis és (x_u, x_v, N) keret. */
KV.reg('docarmo-b',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bAnim=$('[data-anim]'),cU=$('[data-k=u]'),cV=$('[data-k=v]');
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');

 let mode='sphere',uFrac=0.32,vFrac=0.28,yaw=0.58,anim=false,rafId=0;

 const ranges={
  sphere:{u0:0.30,u1:Math.PI-0.30,v0:0,v1:Math.PI*2,du:.22,dv:.22},
  torus:{u0:0,u1:Math.PI*2,v0:0,v1:Math.PI*2,du:.32,dv:.32},
  helicoid:{u0:-1.15,u1:1.15,v0:-2.1,v1:2.1,du:.22,dv:.22},
  mobius:{u0:-0.45,u1:0.45,v0:0,v1:Math.PI*2,du:.16,dv:.30}
 };

 function surf(u,v){
  if(mode==='sphere'){
   const R=1.35,s=Math.sin(u),c=Math.cos(u);
   return[R*s*Math.cos(v),R*s*Math.sin(v),R*c];
  }
  if(mode==='torus'){
   const R=1.25,r=0.52,q=R+r*Math.cos(u);
   return[q*Math.cos(v),q*Math.sin(v),r*Math.sin(u)];
  }
  if(mode==='helicoid'){
   const a=0.68;
   return[u*Math.cos(v),u*Math.sin(v),a*v*0.55];
  }
  /* Möbius-szalag */
  const R=1.28,h=v/2,q=R+u*Math.cos(h);
  return[q*Math.cos(v),q*Math.sin(v),u*Math.sin(h)];
 }

 function metric(u,v){
  const e=1e-4,p=surf(u,v),pu1=surf(u+e,v),pu0=surf(u-e,v),pv1=surf(u,v+e),pv0=surf(u,v-e);
  const xu=[(pu1[0]-pu0[0])/(2*e),(pu1[1]-pu0[1])/(2*e),(pu1[2]-pu0[2])/(2*e)];
  const xv=[(pv1[0]-pv0[0])/(2*e),(pv1[1]-pv0[1])/(2*e),(pv1[2]-pv0[2])/(2*e)];
  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const E=dot(xu,xu),F=dot(xu,xv),G=dot(xv,xv);
  const cr=[xu[1]*xv[2]-xu[2]*xv[1],xu[2]*xv[0]-xu[0]*xv[2],xu[0]*xv[1]-xu[1]*xv[0]];
  const cn=Math.hypot(cr[0],cr[1],cr[2])||1;
  const N=[cr[0]/cn,cr[1]/cn,cr[2]/cn];
  const det=Math.sqrt(Math.max(0,E*G-F*F));
  /* A paramétersík w1=(1,0) és w2=(1,1) vektorai közti 45 fokos szög képe a felületen */
  const I1=E,I2=E+2*F+G,I12=E+F;
  const cAng=Math.max(-1,Math.min(1,I12/Math.sqrt(Math.max(1e-9,I1*I2))));
  const deg=Math.acos(cAng)*180/Math.PI;
  return{p,xu,xv,N,E,F,G,det,deg};
 }

 function uv(){
  const rg=ranges[mode];
  return[rg.u0+uFrac*(rg.u1-rg.u0),rg.v0+vFrac*(rg.v1-rg.v0)];
 }

 function frissit(){
  cU.value=uFrac.toFixed(2);cV.value=vFrac.toFixed(2);
  const[u,v]=uv(),m=metric(u,v);
  $('[data-v=u]').textContent=sz(u,2);
  $('[data-v=v]').textContent=sz(v,2);
  $('[data-e]').textContent=sz(m.E,2);
  $('[data-g]').textContent=sz(m.G,2);
  $('[data-det]').textContent=sz(m.det,2);
  $('[data-ang]').textContent=sz(m.deg,1)+'°';
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const lw=Math.round(w*.37),rx0=lw+12,rw=w-rx0-12;
  const rg=ranges[mode],[uCur,vCur]=uv(),m=metric(uCur,vCur);

  /* BAL PANEL: (u,v) paramétersík */
  c.fillStyle='rgba(6,8,14,.62)';c.fillRect(10,10,lw-10,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,lw-10,h-20);
  const px0=24,py0=34,pw=lw-38,ph=h-56;
  const U2x=u=>px0+((u-rg.u0)/(rg.u1-rg.u0))*pw;
  const V2y=v=>py0+ph-((v-rg.v0)/(rg.v1-rg.v0))*ph;

  /* rács */
  c.strokeStyle='rgba(185,195,220,.16)';c.lineWidth=1;
  for(let i=0;i<=4;i++){
   const gx=px0+pw*i/4,gy=py0+ph*i/4;
   c.beginPath();c.moveTo(gx,py0);c.lineTo(gx,py0+ph);c.stroke();
   c.beginPath();c.moveTo(px0,gy);c.lineTo(px0+pw,gy);c.stroke();
  }
  const ux=U2x(uCur),vy=V2y(vCur);
  /* koordinátavonalak az aktuális pontban */
  c.strokeStyle='rgba(255,194,74,.38)';c.lineWidth=1.2;
  c.beginPath();c.moveTo(px0,vy);c.lineTo(px0+pw,vy);c.stroke();
  c.strokeStyle='rgba(92,184,190,.38)';
  c.beginPath();c.moveTo(ux,py0);c.lineTo(ux,py0+ph);c.stroke();
  /* egységkör (u,v)-ben + w1=(1,0) és w2=(1,1) */
  const rad=Math.min(pw,ph)*.14;
  c.fillStyle='rgba(255,106,80,.18)';c.strokeStyle='#ff6a50';c.lineWidth=1.6;
  c.beginPath();c.arc(ux,vy,rad,0,Math.PI*2);c.fill();c.stroke();
  c.strokeStyle='#ffc24a';c.lineWidth=2;
  c.beginPath();c.moveTo(ux,vy);c.lineTo(ux+rad,vy);c.stroke();
  c.strokeStyle='#5cb8be';c.lineWidth=2;
  c.beginPath();c.moveTo(ux,vy);c.lineTo(ux+rad*.71,vy-rad*.71);c.stroke();
  c.fillStyle='#f6f1e7';c.beginPath();c.arc(ux,vy,3.8,0,Math.PI*2);c.fill();

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('TÉRKÉP (u, v)',18,24);
  c.textAlign='right';c.fillText('45°',ux+rad+14,vy-rad*.5);

  /* JOBB PANEL: 3D felület + metrikus ellipszis + (x_u, x_v, N) */
  c.fillStyle='rgba(8,11,20,.68)';c.fillRect(rx0,10,rw,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,10,rw,h-20);

  const cx=rx0+rw*.50,cy=h*.52,sc=Math.min(rw,h)*.27;
  const cyw=Math.cos(yaw),syw=Math.sin(yaw),pitch=0.44,cp=Math.cos(pitch),sp=Math.sin(pitch);
  const P=q=>{
   const x1=q[0]*cyw-q[1]*syw,y1=q[0]*syw+q[1]*cyw,z1=q[2];
   const y2=y1*cp-z1*sp,z2=y1*sp+z1*cp;
   const d=4.8/(4.8-y2*.38);
   return[cx+x1*sc*d,cy-z2*sc*d];
  };

  c.save();c.beginPath();c.rect(rx0+1,11,rw-2,h-22);c.clip();

  /* 3D drótháló */
  const nu=mode==='mobius'?7:10,nv=16;
  c.strokeStyle='rgba(222,228,242,.20)';c.lineWidth=1;
  for(let i=0;i<=nu;i++){
   const u=rg.u0+(rg.u1-rg.u0)*i/nu;
   c.beginPath();
   for(let j=0;j<=40;j++){const v=rg.v0+(rg.v1-rg.v0)*j/40,pt=P(surf(u,v));j?c.lineTo(pt[0],pt[1]):c.moveTo(pt[0],pt[1])}
   c.stroke();
  }
  for(let j=0;j<=nv;j++){
   const v=rg.v0+(rg.v1-rg.v0)*j/nv;
   c.beginPath();
   for(let i=0;i<=32;i++){const u=rg.u0+(rg.u1-rg.u0)*i/32,pt=P(surf(u,v));i?c.lineTo(pt[0],pt[1]):c.moveTo(pt[0],pt[1])}
   c.stroke();
  }

  /* kiemelt koordinátavonalak p-n át */
  c.strokeStyle='rgba(255,194,74,.55)';c.lineWidth=1.5;c.beginPath();
  for(let i=0;i<=36;i++){const u=rg.u0+(rg.u1-rg.u0)*i/36,pt=P(surf(u,vCur));i?c.lineTo(pt[0],pt[1]):c.moveTo(pt[0],pt[1])}
  c.stroke();
  c.strokeStyle='rgba(92,184,190,.55)';c.lineWidth=1.5;c.beginPath();
  for(let j=0;j<=44;j++){const v=rg.v0+(rg.v1-rg.v0)*j/44,pt=P(surf(uCur,v));j?c.lineTo(pt[0],pt[1]):c.moveTo(pt[0],pt[1])}
  c.stroke();

  /* metrikus ellipszis a felületen (a bal oldali kis kör képe) */
  const dr=0.22;
  c.fillStyle='rgba(255,106,80,.28)';c.strokeStyle='#ff6a50';c.lineWidth=1.9;c.beginPath();
  for(let i=0;i<=32;i++){
   const a=Math.PI*2*i/32;
   const pt=P(surf(uCur+dr*Math.cos(a),vCur+dr*Math.sin(a)));
   i?c.lineTo(pt[0],pt[1]):c.moveTo(pt[0],pt[1]);
  }
  c.closePath();c.fill();c.stroke();

  /* helyi bázis: x_u (arany), x_v (cián), egységnormális N (vörös) */
  const p0=P(m.p);
  const drawV=(vec,scale,col,lbl)=>{
   const q=P([m.p[0]+vec[0]*scale,m.p[1]+vec[1]*scale,m.p[2]+vec[2]*scale]);
   c.strokeStyle=col;c.lineWidth=2.3;c.beginPath();c.moveTo(p0[0],p0[1]);c.lineTo(q[0],q[1]);c.stroke();
   c.fillStyle=col;c.font='600 10.5px "JetBrains Mono",monospace';c.textAlign='center';
   c.fillText(lbl,q[0]+(q[0]>=p0[0]?9:-9),q[1]+(q[1]>=p0[1]?10:-5));
  };
  const sT=0.45;
  drawV(m.xu,sT,'#ffc24a','x_u');
  drawV(m.xv,sT,'#5cb8be','x_v');
  drawV(m.N,0.72,'#ff6a50','N');

  c.fillStyle='#f6f1e7';c.beginPath();c.arc(p0[0],p0[1],4.2,0,Math.PI*2);c.fill();
  c.restore();

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('3D FELÜLET · METRIKUS ELLIPSZIS ÉS (x_u, x_v, N)',rx0+8,24);
 }

 function tick(){
  if(!anim)return;
  yaw=(yaw+0.012)%(Math.PI*2);
  rajz();
  rafId=requestAnimationFrame(tick);
 }

 modes.forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;modes.forEach(q=>q.classList.toggle('on',q===b));
  uFrac=mode==='mobius'?0.50:mode==='helicoid'?0.72:0.32;
  vFrac=mode==='mobius'?0.00:0.28;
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