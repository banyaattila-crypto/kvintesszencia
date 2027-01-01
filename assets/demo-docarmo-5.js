'use strict';
/* IV. kötet, 5. fejezet: Geodetikusok és görbület – Jacobi-egyenlet J'' + K J = 0, konjugált pont és geodetikus nyaláb. */
KV.reg('docarmo-e',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bAnim=$('[data-anim]'),cK=$('[data-k=k]'),cS=$('[data-k=s]');
 const sz=(v,n)=>{const s=Math.abs(v)<5e-4?0:v;return s.toFixed(n).replace('.',',').replace('-','−')};

 let Kval=1.00,sCur=2.40,anim=false,rafId=0;
 const sMax=4.20;

 function jacobi(K,s){
  if(K>1e-4){const w=Math.sqrt(K);return Math.sin(w*s)/w}
  if(K<-1e-4){const w=Math.sqrt(-K);return Math.sinh(w*s)/w}
  return s;
 }

 function syncButtons(){
  modes.forEach(b=>{
   const m=b.dataset.mode;
   const on=(m==='pos'&&Kval>0.05)||(m==='flat'&&Math.abs(Kval)<=0.05)||(m==='neg'&&Kval<-0.05);
   b.classList.toggle('on',on);
  });
 }

 function frissit(){
  cK.value=Kval.toFixed(2);cS.value=sCur.toFixed(2);
  syncButtons();
  const Js=jacobi(Kval,sCur);
  const conj=Kval>0.02?Math.PI/Math.sqrt(Kval):Infinity;
  $('[data-v=k]').textContent=sz(Kval,2);
  $('[data-v=s]').textContent=sz(sCur,2);
  $('[data-kv]').textContent=sz(Kval,2);
  $('[data-jv]').textContent=Math.abs(Js)<99?sz(Js,2):'>99';
  $('[data-cs]').textContent=Number.isFinite(conj)&&conj<99?sz(conj,2):'∞';
  $('[data-beh]').textContent=Kval>0.02?'fókuszál':Kval<-0.02?'exponenciális':'lineáris';
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const lw=Math.round(w*.46),rx0=lw+12,rw=w-rx0-12;
  const conj=Kval>0.02?Math.PI/Math.sqrt(Kval):Infinity;

  /* BAL PANEL: J(s) grafikon (J'' + K J = 0) */
  c.fillStyle='rgba(6,8,14,.62)';c.fillRect(10,10,lw-10,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,lw-10,h-20);

  const gx0=26,gw=lw-32,gy0=h*.66,yTop=36,yBot=h-28;
  const ySpan=Kval<-0.3?Math.min(18,Math.max(4.5,jacobi(Kval,3.4))):Kval<0.05?4.6:2.2;
  const Xs=s=>gx0+(s/sMax)*gw;
  const Yj=v=>gy0-(v/ySpan)*(gy0-yTop);

  c.save();c.beginPath();c.rect(11,11,lw-12,h-22);c.clip();
  /* zérus tengely */
  c.strokeStyle='rgba(222,228,242,.32)';c.lineWidth=1;
  c.beginPath();c.moveTo(gx0,gy0);c.lineTo(gx0+gw,gy0);c.stroke();
  /* euklideszi referencia J(s) = s (arany szaggatott) */
  c.strokeStyle='rgba(255,194,74,.38)';c.lineWidth=1.3;c.setLineDash([4,3]);
  c.beginPath();c.moveTo(Xs(0),Yj(0));c.lineTo(Xs(sMax),Yj(sMax));c.stroke();c.setLineDash([]);

  /* J(s) görbe */
  c.strokeStyle=Kval>0.02?'#ff6a50':Kval<-0.02?'#5cb8be':'#ffc24a';
  c.lineWidth=2.3;c.beginPath();
  for(let i=0;i<=90;i++){
   const s=sMax*i/90,y=Yj(jacobi(Kval,s));
   i?c.lineTo(Xs(s),y):c.moveTo(Xs(s),y);
  }
  c.stroke();

  /* konjugált pont jelölése (ha K > 0 és befér) */
  if(conj<=sMax){
   const cxp=Xs(conj);
   c.strokeStyle='rgba(255,194,74,.55)';c.lineWidth=1.1;c.setLineDash([3,3]);
   c.beginPath();c.moveTo(cxp,yTop);c.lineTo(cxp,yBot);c.stroke();c.setLineDash([]);
   c.fillStyle='#ffc24a';c.beginPath();c.arc(cxp,gy0,4.2,0,Math.PI*2);c.fill();
   c.font='500 9px "JetBrains Mono",monospace';c.textAlign='center';
   c.fillText('s*=π/√K',cxp,gy0+15);
  }

  /* aktuális s pont */
  const jNow=jacobi(Kval,sCur);
  const px=Xs(sCur),py=Yj(jNow);
  c.strokeStyle='rgba(246,241,231,.28)';c.lineWidth=1;
  c.beginPath();c.moveTo(px,gy0);c.lineTo(px,py);c.stroke();
  c.fillStyle='#f6f1e7';c.beginPath();c.arc(px,py,4.5,0,Math.PI*2);c.fill();
  c.restore();

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('JACOBI-MEZŐ J(s)',18,24);
  c.textAlign='right';c.fillText('s',gx0+gw,gy0-5);

  /* JOBB PANEL: Geodetikus nyaláb p-ből indulva */
  c.fillStyle='rgba(8,11,20,.68)';c.fillRect(rx0,10,rw,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,10,rw,h-20);

  const bx0=rx0+22,bw=rw-40,bcy=h*.54,byMax=(h-58)*.44;
  const Bx=s=>bx0+(s/sMax)*bw;
  /* normalizált transzverzális skála, hogy a nyaláb szépen kitöltse a panelt */
  const rawScale=Kval<-0.02?Math.min(10,jacobi(Kval,3.0)):Kval>0.02?Math.max(1.2,1/Math.sqrt(Kval)):3.2;
  const ySc=byMax/(0.30*rawScale);

  c.save();c.beginPath();c.rect(rx0+1,11,rw-2,h-22);c.clip();
  /* központi geodetikus */
  c.strokeStyle='rgba(246,241,231,.38)';c.lineWidth=1.2;c.setLineDash([4,3]);
  c.beginPath();c.moveTo(Bx(0),bcy);c.lineTo(Bx(sMax),bcy);c.stroke();c.setLineDash([]);

  /* 7 szomszédos geodetikus a nyalábban */
  const angs=[-0.27,-0.18,-0.09,0,0.09,0.18,0.27];
  angs.forEach((a,idx)=>{
   const col=idx===3?'#f6f1e7':Kval>0.02?'rgba(255,106,80,.78)':Kval<-0.02?'rgba(92,184,190,.82)':'rgba(255,194,74,.78)';
   c.strokeStyle=col;c.lineWidth=idx===3?1.6:1.7;c.beginPath();
   for(let i=0;i<=80;i++){
    const s=sMax*i/80,yy=bcy-a*jacobi(Kval,s)*ySc;
    i?c.lineTo(Bx(s),yy):c.moveTo(Bx(s),yy);
   }
   c.stroke();
  });

  /* aktuális hullámfront s = sCur */
  const xsNow=Bx(sCur);
  c.strokeStyle='#ffc24a';c.lineWidth=2.3;
  c.beginPath();
  c.moveTo(xsNow,bcy-(-0.27)*jNow*ySc);c.lineTo(xsNow,bcy-0.27*jNow*ySc);
  c.stroke();
  angs.forEach(a=>{
   c.fillStyle='#ffc24a';c.beginPath();c.arc(xsNow,bcy-a*jNow*ySc,2.8,0,Math.PI*2);c.fill();
  });

  /* konjugált fókuszpont a nyalábban */
  if(conj<=sMax){
   const fx=Bx(conj);
   c.fillStyle='#ff6a50';c.beginPath();c.arc(fx,bcy,5.2,0,Math.PI*2);c.fill();
   c.strokeStyle='#f6f1e7';c.lineWidth=1.4;c.stroke();
   c.font='500 9px "JetBrains Mono",monospace';c.fillStyle='#ffc24a';c.textAlign='center';
   c.fillText('konjugált pont',fx,bcy-32);
  }
  /* kezdőpont p */
  c.fillStyle='#f6f1e7';c.beginPath();c.arc(Bx(0),bcy,4.2,0,Math.PI*2);c.fill();
  c.font='600 10px "JetBrains Mono",monospace';c.textAlign='left';c.fillText('p',Bx(0)-10,bcy-8);
  c.restore();

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('GEODETIKUS NYALÁB (FÓKUSZ VS KÁOSZ)',rx0+8,24);
 }

 function tick(){
  if(!anim)return;
  sCur=sCur+0.028;
  if(sCur>sMax)sCur=0.10;
  frissit();
  rafId=requestAnimationFrame(tick);
 }

 modes.forEach(b=>b.onclick=()=>{
  const m=b.dataset.mode;
  Kval=m==='pos'?1.00:m==='flat'?0.00:-1.00;
  sCur=m==='pos'?2.40:m==='flat'?2.60:2.20;
  frissit();
 });
 bAnim.onclick=()=>{
  anim=!anim;bAnim.classList.toggle('on',anim);bAnim.textContent=anim?'Állj':'Indít';
  if(anim)tick();else cancelAnimationFrame(rafId);
 };
 cK.oninput=()=>{Kval=+cK.value;frissit()};
 cS.oninput=()=>{sCur=+cS.value;frissit()};
 KV.onResize(cv,rajz);frissit();
});