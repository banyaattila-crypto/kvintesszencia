'use strict';
/* I. kötet, 1. fejezet: A dugattyú (ideális gáz, első főtétel, izotermikus és adiabatikus összenyomás, körfolyamat). */
KV.reg('schroeder-a',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),chips=[...gy.querySelectorAll('[data-mod]')];
 const cV=$('[data-k=V]'),cT=$('[data-k=T]'),cf=$('[data-k=f]'),NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sz=(v,n,pl=false)=>{const t=(Math.abs(v)<1e-9?0:v).toFixed(n).replace('.',',');return v<-1e-9?'−'+t.slice(1):(pl&&v>1e-9?'+'+t:t)};
 const V0=.5,P0=1,T0=293.15,PV0=50,FOK=[3,5,6],FNEV=['3 (He)','5 (N₂)','6 (CH₄)'];
 let mod='adi',Vcel=.2,Tcel=410,fi=1,faz=0,elozo=0;

 /* 36 gázrészecske determinisztikus indulással a dugattyú alatti térben (normalizált 0..1 koordinátákban) */
 const RESZ=(()=>{let m=19;const r=()=>(m=m*16807%2147483647)/2147483647;return[...Array(36)].map(()=>{const a=r()*Math.PI*2,sp=.55+.85*r();return{x:.08+.84*r(),y:.08+.84*r(),vx:Math.cos(a)*sp,vy:Math.sin(a)*sp}})})();

 const allapot=()=>{
  const f=FOK[fi],g=(f+2)/f;
  if(mod==='izo'){
   const V=Vcel,P=P0*V0/V,T=T0,W=PV0*Math.log(V0/V),Q=-W;
   return{V,P,T,Q,W,dU:0,f,g};
  }
  if(mod==='adi'){
   const V=Vcel,P=P0*(V0/V)**g,T=T0*(V0/V)**(g-1),dU=f/2*PV0*(T/T0-1);
   return{V,P,T,Q:0,W:dU,dU,f,g};
  }
  if(mod==='izov'){
   const V=V0,T=Tcel,P=P0*T/T0,dU=f/2*PV0*(T/T0-1);
   return{V,P,T,Q:dU,W:0,dU,f,g};
  }
  if(mod==='izop'){
   const P=P0,T=Tcel,V=V0*T/T0,dU=f/2*PV0*(T/T0-1),W=-P0*(V-V0)*100,Q=dU-W;
   return{V,P,T,Q,W,dU,f,g};
  }
  /* körfolyamat: 4 szakasz (V0->Vm izoterm T0, izochor T0->Th, Vm->V0 izoterm Th, izochor Th->T0) */
  const Vm=Math.min(Vcel,.42),Th=Math.max(Tcel,320),s=NYUGI?2.5:faz%4,k=s|0,u=s-k;
  let V,P,T;
  if(k===0){V=V0+(Vm-V0)*u;T=T0;P=P0*V0/V}
  else if(k===1){V=Vm;T=T0+(Th-T0)*u;P=P0*(V0/Vm)*(T/T0)}
  else if(k===2){V=Vm+(V0-Vm)*u;T=Th;P=P0*(V0/V)*(Th/T0)}
  else{V=V0;T=Th+(T0-Th)*u;P=P0*(T/T0)}
  const Wnet=PV0*(1-Th/T0)*Math.log(V0/Vm);
  return{V,P,T,Q:-Wnet,W:Wnet,dU:0,f,g,Vm,Th};
 };

 const frissit=()=>{
  const a=allapot();
  cV.value=Vcel;cT.value=Tcel;cf.value=fi;
  $('[data-v=V]').textContent=sz(mod==='kor'?a.Vm:Vcel,2)+' l';
  $('[data-v=T]').textContent=sz((mod==='kor'?a.Th:Tcel)-273.15,0)+' °C';
  $('[data-v=f]').textContent=FNEV[fi];
  cV.closest('.rowc').style.opacity=(mod==='izov'||mod==='izop')?.42:1;
  cT.closest('.rowc').style.opacity=(mod==='izo'||mod==='adi')?.42:1;
  chips.forEach(b=>b.classList.toggle('on',b.dataset.mod===mod));
  $('[data-t]').textContent=`${sz(a.T-273.15,0)} °C (${sz(a.T,0)} K)`;
  $('[data-p]').textContent=`${sz(a.P,2)} bar`;
  $('[data-q]').textContent=`${sz(a.Q,1,true)} J`;
  $('[data-w]').textContent=`${sz(a.W,1,true)} J`;
  $('[data-u]').textContent=`${sz(a.dU,1,true)} J`;
 };

 chips.forEach(b=>b.onclick=()=>{mod=b.dataset.mod;if(mod==='kor')faz=0;frissit();rajz()});
 cV.oninput=()=>{Vcel=+cV.value;if(mod==='izov'||mod==='izop')mod='adi';frissit();rajz()};
 cT.oninput=()=>{Tcel=+cT.value;if(mod==='izo'||mod==='adi')mod='izop';frissit();rajz()};
 cf.oninput=()=>{fi=+cf.value;frissit();rajz()};

 const szinT=T=>{const u=Math.max(0,Math.min(1,(T-240)/420));const r=Math.round(90+165*u),g=Math.round(150+44*(1-Math.abs(u-.45)*1.6)),b=Math.round(235-175*u);return`rgb(${r},${g},${b})`};

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';
  const a=allapot(),bw=Math.round(w*.34);
  const gx=bw+28,gy0=16,gw=w-gx-16,gh=h-44;
  const VM=1.08,PM=15.5,X=v=>gx+Math.min(1,v/VM)*gw,Y=p=>gy0+gh-Math.min(1,p/PM)*gh;

  /* bal oldal: dugattyús henger */
  const hx=18,hw=bw-28,hy0=26,hy1=h-24,hh=hy1-hy0;
  const fV=Math.max(.09,Math.min(1,a.V/VM)),terH=hh*fV,dugY=hy1-terH;
  /* gáztér és hőcsík */
  const ts=szinT(a.T);
  c.fillStyle=a.T>340?'rgba(160,55,35,.22)':a.T<275?'rgba(60,110,190,.2)':'rgba(155,120,55,.16)';
  c.fillRect(hx+2,dugY+8,hw-4,Math.max(2,terH-8));
  if(Math.abs(a.Q)>1){
   c.fillStyle=a.Q>0?'rgba(220,80,45,.55)':'rgba(80,145,230,.5)';
   c.fillRect(hx+6,hy1+3,hw-12,5);
  }
  /* részecskék a hengerben */
  c.fillStyle=ts;
  for(const q of RESZ){
   const px=hx+6+q.x*(hw-12),py=dugY+11+q.y*Math.max(6,terH-15);
   c.beginPath();c.arc(px,py,2.1,0,7);c.fill();
  }
  /* hengerfal és dugattyú */
  c.strokeStyle='rgba(222,228,242,.6)';c.lineWidth=2.5;
  c.beginPath();c.moveTo(hx,hy0);c.lineTo(hx,hy1);c.lineTo(hx+hw,hy1);c.lineTo(hx+hw,hy0);c.stroke();
  c.fillStyle='#c49538';c.fillRect(hx+1,dugY,hw-2,8);
  c.strokeStyle='rgba(222,228,242,.55)';c.lineWidth=3.5;
  c.beginPath();c.moveTo(hx+hw/2,dugY);c.lineTo(hx+hw/2,Math.max(8,dugY-18));c.stroke();
  c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='center';
  c.fillText(`${sz(a.V,2)} l`,hx+hw/2,hy1+19);

  /* jobb oldal: P-V diagram */
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(gx,gy0,gw,gh);
  c.strokeStyle='rgba(222,228,242,.12)';c.lineWidth=1;
  for(const p of[5,10,15]){const y=Y(p);c.beginPath();c.moveTo(gx,y);c.lineTo(gx+gw,y);c.stroke()}
  for(const v of[.2,.5,.8,1]){const x=X(v);c.beginPath();c.moveTo(x,gy0);c.lineTo(x,gy0+gh);c.stroke()}

  const utv=(pts,szin,lw,dash=[])=>{c.save();c.strokeStyle=szin;c.lineWidth=lw;c.setLineDash(dash);c.beginPath();pts.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.stroke();c.restore()};
  const kitolt=(pts,szin)=>{if(pts.length<2)return;c.fillStyle=szin;c.beginPath();pts.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.lineTo(X(pts[pts.length-1][0]),Y(0));c.lineTo(X(pts[0][0]),Y(0));c.closePath();c.fill()};
  const gIzo=(v1,v2,T=T0)=>[...Array(51)].map((_,i)=>{const v=v1+(v2-v1)*i/50;return[v,P0*(V0/v)*(T/T0)]});
  const gAdi=(v1,v2)=>[...Array(51)].map((_,i)=>{const v=v1+(v2-v1)*i/50;return[v,P0*(V0/v)**a.g]});

  c.save();c.beginPath();c.rect(gx,gy0,gw,gh);c.clip();
  if(mod==='izo'){
   utv(gAdi(.1,.8),'rgba(255,106,80,.35)',1.3,[4,4]);
   const p=gIzo(V0,a.V);kitolt(p,'rgba(210,155,55,.22)');utv(p,'#ffc24a',2.4);
  }else if(mod==='adi'){
   utv(gIzo(.1,.8),'rgba(255,194,74,.35)',1.3,[4,4]);
   const p=gAdi(V0,a.V);kitolt(p,'rgba(220,85,55,.22)');utv(p,'#ff6a50',2.4);
  }else if(mod==='izov'){
   utv([[V0,P0],[V0*a.T/T0,P0]],'rgba(255,194,74,.3)',1.3,[4,4]);
   utv([[V0,P0],[V0,a.P]],'#ff6a50',2.6);
  }else if(mod==='izop'){
   utv([[V0,P0],[V0,P0*a.T/T0]],'rgba(255,106,80,.3)',1.3,[4,4]);
   const p=[[V0,P0],[a.V,P0]];kitolt(p,'rgba(210,155,55,.22)');utv(p,'#ffc24a',2.6);
  }else{
   const a1=gIzo(V0,a.Vm,T0),a3=gIzo(a.Vm,V0,a.Th),hurok=[...a1,...a3];
   c.fillStyle='rgba(210,155,55,.2)';c.beginPath();hurok.forEach((q,i)=>i?c.lineTo(X(q[0]),Y(q[1])):c.moveTo(X(q[0]),Y(q[1])));c.closePath();c.fill();
   utv(a1,'#7aa8f8',2);utv([[a.Vm,P0*V0/a.Vm],[a.Vm,P0*(V0/a.Vm)*(a.Th/T0)]],'#ffc24a',2);
   utv(a3,'#ff6a50',2.2);utv([[V0,P0*a.Th/T0],[V0,P0]],'#b9c3dc',1.8);
  }
  c.restore();

  /* tengelyek és pontok */
  c.strokeStyle='rgba(222,228,242,.38)';c.lineWidth=1.2;c.strokeRect(gx,gy0,gw,gh);
  c.fillStyle='#b9c3dc';c.beginPath();c.arc(X(V0),Y(P0),3.5,0,7);c.fill();
  c.fillStyle=ts;c.beginPath();c.arc(X(a.V),Y(a.P),5.2,0,7);c.fill();
  c.strokeStyle='#f6f1e7';c.lineWidth=1.4;c.stroke();

  c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='right';
  for(const p of[0,5,10,15])c.fillText(String(p),gx-5,Y(p)+4);
  c.textAlign='center';for(const v of[.2,.5,.8])c.fillText(sz(v,1),X(v),gy0+gh+14);
  c.font='italic 500 13px "EB Garamond",serif';c.textAlign='left';c.fillText('P (bar)',gx+6,gy0+15);
  c.textAlign='right';c.fillText('V (l)',gx+gw-6,gy0+gh-6);
 }

 function kor(t){
  requestAnimationFrame(kor);
  if(!cv.isConnected||document.hidden){elozo=0;return}
  const dt=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;
  const a=allapot();
  if(!NYUGI){
   const sp=Math.sqrt(a.T/T0)*.55;
   for(const q of RESZ){
    q.x+=q.vx*sp*dt;q.y+=q.vy*sp*dt;
    if(q.x<0){q.x=-q.x;q.vx=Math.abs(q.vx)}else if(q.x>1){q.x=2-q.x;q.vx=-Math.abs(q.vx)}
    if(q.y<0){q.y=-q.y;q.vy=Math.abs(q.vy)}else if(q.y>1){q.y=2-q.y;q.vy=-Math.abs(q.vy)}
   }
   if(mod==='kor'){faz=(faz+dt*.45)%4;frissit()}
  }
  rajz();
 }
 KV.onResize(cv,rajz);frissit();rajz();requestAnimationFrame(kor);
});
