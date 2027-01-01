'use strict';
/* VII. kötet (Kittel), 1. fejezet: A kristályrács és a síkok – 3D SC/BCC/FCC/Gyémánt elemi cella és (hkl) Miller-síkok. */
KV.reg('kittel-a',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bAnim=$('[data-anim]'),cPl=$('[data-k=pl]'),cYaw=$('[data-k=yaw]');
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');

 let mode='fcc',plIdx=2,yawFrac=0.18,anim=false,rafId=0;

 const planes=[
  {lbl:'(100)',h:1,k:0,l:0,poly:[[1,0,0],[1,1,0],[1,1,1],[1,0,1]],u:[0,1,0],v:[0,0,1],o:[1,0,0]},
  {lbl:'(110)',h:1,k:1,l:0,poly:[[1,0,0],[0,1,0],[0,1,1],[1,0,1]],u:[-Math.SQRT1_2,Math.SQRT1_2,0],v:[0,0,1],o:[1,0,0]},
  {lbl:'(111)',h:1,k:1,l:1,poly:[[1,0,0],[0,1,0],[0,0,1]],u:[-Math.SQRT1_2,Math.SQRT1_2,0],v:[-1/Math.sqrt(6),-1/Math.sqrt(6),2/Math.sqrt(6)],o:[1,0,0]},
  {lbl:'(210)',h:2,k:1,l:0,poly:[[0.5,0,0],[0,1,0],[0,1,1],[0.5,0,1]],u:[-1/Math.sqrt(5),2/Math.sqrt(5),0],v:[0,0,1],o:[0.5,0,0]}
 ];

 const info={
  sc:{n:1,coord:6,pf:'52,4%'},
  bcc:{n:2,coord:8,pf:'68,0%'},
  fcc:{n:4,coord:12,pf:'74,0%'},
  dia:{n:8,coord:4,pf:'34,0%'}
 };

 function atomsFor(m){
  const pts=[];
  /* 8 sarokpont */
  for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)for(let z=0;z<=1;z++)pts.push([x,y,z,0]);
  if(m==='bcc'){
   pts.push([0.5,0.5,0.5,1]);
  }else if(m==='fcc'||m==='dia'){
   /* 6 lapközéppont */
   pts.push([0.5,0.5,0,0],[0.5,0.5,1,0],[0.5,0,0.5,0],[0.5,1,0.5,0],[0,0.5,0.5,0],[1,0.5,0.5,0]);
  }
  if(m==='dia'){
   /* 4 belső tetraéderes atom (+1/4, +1/4, +1/4) */
   pts.push([0.25,0.25,0.25,1],[0.75,0.75,0.25,1],[0.75,0.25,0.75,1],[0.25,0.75,0.75,1]);
  }
  return pts;
 }

 function bondsFor(m,pts){
  if(m!=='dia'&&m!=='bcc')return[];
  const b=[],thr=m==='dia'?Math.sqrt(3)/4+0.03:Math.sqrt(3)/2+0.03;
  for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){
   const d=Math.hypot(pts[i][0]-pts[j][0],pts[i][1]-pts[j][1],pts[i][2]-pts[j][2]);
   if(Math.abs(d-thr)<0.06&&((m==='dia'&&pts[i][3]!==pts[j][3])||(m==='bcc'&&pts[i][3]!==pts[j][3])))b.push([i,j]);
  }
  return b;
 }

 function frissit(){
  cPl.value=plIdx;cYaw.value=yawFrac.toFixed(2);
  const pl=planes[plIdx],inf=info[mode];
  const dhkl=1/Math.hypot(pl.h,pl.k,pl.l);
  $('[data-v=pl]').textContent=pl.lbl;
  $('[data-v=yaw]').textContent=`${Math.round(yawFrac*360)}°`;
  $('[data-at]').textContent=String(inf.n);
  $('[data-co]').textContent=String(inf.coord);
  $('[data-pf]').textContent=inf.pf;
  $('[data-dh]').textContent=sz(dhkl,3);
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const lw=Math.round(w*.56),rx0=lw+12,rw=w-rx0-12;
  const pl=planes[plIdx],pts=atomsFor(mode),bonds=bondsFor(mode,pts);

  /* BAL PANEL: 3D elemi cella + (hkl) sík */
  c.fillStyle='rgba(8,11,20,.68)';c.fillRect(10,10,lw-10,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,lw-10,h-20);

  const cx=10+(lw-10)*.50,cy=h*.54,sc=Math.min(lw-36,h-48)*.54;
  const yaw=0.45+yawFrac*Math.PI*2,pitch=0.38;
  const cyw=Math.cos(yaw),syw=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const P=q=>{
   const x=q[0]-0.5,y=q[1]-0.5,z=q[2]-0.5;
   const x1=x*cyw-y*syw,y1=x*syw+y*cyw,z1=z;
   const y2=y1*cp-z1*sp,z2=y1*sp+z1*cp;
   const d=4.2/(4.2-y2*.42);
   return[cx+x1*sc*d,cy-z2*sc*d,y2];
  };

  /* kocka élei */
  const edges=[[0,1],[0,2],[0,4],[7,6],[7,5],[7,3],[1,3],[1,5],[2,3],[2,6],[4,5],[4,6]];
  const corners=[];for(let x=0;x<=1;x++)for(let y=0;y<=1;y++)for(let z=0;z<=1;z++)corners.push([x,y,z]);
  c.strokeStyle='rgba(222,228,242,.34)';c.lineWidth=1.2;
  edges.forEach(([i,j])=>{const a=P(corners[i]),b=P(corners[j]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});

  /* tengelyek jelölése */
  const pO=P([0,0,0]);
  [['a₁',[1.24,0,0]],['a₂',[0,1.24,0]],['a₃',[0,0,1.24]]].forEach(([lbl,pt])=>{
   const q=P(pt);
   c.strokeStyle='rgba(255,194,74,.45)';c.lineWidth=1.1;c.setLineDash([3,3]);
   c.beginPath();c.moveTo(pO[0],pO[1]);c.lineTo(q[0],q[1]);c.stroke();c.setLineDash([]);
   c.fillStyle='#ffc24a';c.font='500 9.5px "JetBrains Mono",monospace';c.textAlign='center';c.fillText(lbl,q[0],q[1]+3);
  });

  /* (hkl) sík félátlátszó kitöltése */
  const poly3=pl.poly.map(P);
  c.fillStyle='rgba(255,106,80,.22)';c.strokeStyle='#ff6a50';c.lineWidth=2.0;
  c.beginPath();poly3.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath();c.fill();c.stroke();

  /* kötéspálcák (BCC és Gyémánt) */
  if(bonds.length){
   c.strokeStyle='rgba(92,184,190,.55)';c.lineWidth=1.5;
   bonds.forEach(([i,j])=>{const a=P(pts[i]),b=P(pts[j]);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()});
  }

  /* atomok mélység szerint rendezve */
  const onPlane=q=>Math.abs(pl.h*q[0]+pl.k*q[1]+pl.l*q[2]-1)<1e-3;
  const projPts=pts.map(q=>({q,p:P(q),on:onPlane(q)})).sort((a,b)=>a.p[2]-b.p[2]);
  projPts.forEach(item=>{
   const r=mode==='dia'?5.2:6.2;
   const fill=item.q[3]===1?'#5cb8be':'#ffc24a';
   c.fillStyle=fill;c.beginPath();c.arc(item.p[0],item.p[1],r,0,Math.PI*2);c.fill();
   if(item.on){
    c.strokeStyle='#ff6a50';c.lineWidth=2.2;c.beginPath();c.arc(item.p[0],item.p[1],r+3,0,Math.PI*2);c.stroke();
   }else{
    c.strokeStyle='rgba(10,12,18,.65)';c.lineWidth=1.1;c.stroke();
   }
  });

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText(`3D CELLA · ${pl.lbl} SÍK`,18,24);

  /* JOBB PANEL: a (hkl) sík belső 2D metszete */
  c.fillStyle='rgba(6,8,14,.62)';c.fillRect(rx0,10,rw,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,10,rw,h-20);

  const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const to2D=q=>{const d=[q[0]-pl.o[0],q[1]-pl.o[1],q[2]-pl.o[2]];return[dot(d,pl.u),dot(d,pl.v)]};
  const p2=pl.poly.map(to2D);
  const xs=p2.map(q=>q[0]),ys=p2.map(q=>q[1]);
  const xMin=Math.min(...xs),xMax=Math.max(...xs),yMin=Math.min(...ys),yMax=Math.max(...ys);
  const span=Math.max(xMax-xMin,yMax-yMin)||1;
  const sc2=Math.min(rw-52,h-76)/span;
  const ox=rx0+rw/2-((xMin+xMax)/2)*sc2,oy=h*.54+((yMin+yMax)/2)*sc2;
  const X2=v=>ox+v*sc2,Y2=v=>oy-v*sc2;

  /* metszet poligon */
  c.fillStyle='rgba(255,106,80,.14)';c.strokeStyle='#ff6a50';c.lineWidth=1.8;
  c.beginPath();p2.forEach((q,i)=>i?c.lineTo(X2(q[0]),Y2(q[1])):c.moveTo(X2(q[0]),Y2(q[1])));c.closePath();c.fill();c.stroke();

  /* síkban fekvő atomok */
  const inPl=pts.filter(onPlane);
  inPl.forEach(q=>{
   const[u2,v2]=to2D(q);
   c.fillStyle=q[3]===1?'#5cb8be':'#ffc24a';
   c.beginPath();c.arc(X2(u2),Y2(v2),7.5,0,Math.PI*2);c.fill();
   c.strokeStyle='#f6f1e7';c.lineWidth=1.3;c.stroke();
  });

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText(`${pl.lbl} SÍK METSZETE`,rx0+8,24);
  c.fillStyle='#ffc24a';c.textAlign='center';
  c.fillText(`${inPl.length} rácspont a metszeten`,rx0+rw/2,h-15);
 }

 function tick(){
  if(!anim)return;
  yawFrac=(yawFrac+0.004)%1;
  frissit();
  rafId=requestAnimationFrame(tick);
 }

 modes.forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;modes.forEach(q=>q.classList.toggle('on',q===b));
  frissit();
 });
 bAnim.onclick=()=>{
  anim=!anim;bAnim.classList.toggle('on',anim);bAnim.textContent=anim?'Állj':'Forgat';
  if(anim)tick();else cancelAnimationFrame(rafId);
 };
 cPl.oninput=()=>{plIdx=+cPl.value;frissit()};
 cYaw.oninput=()=>{yawFrac=+cYaw.value;frissit()};
 KV.onResize(cv,rajz);frissit();
});