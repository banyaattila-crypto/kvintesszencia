'use strict';
/* VII. kötet (Kittel), 2. fejezet: Az Ewald-gömb és a Brillouin-zóna – 2D reciprokrács, Ewald-kör és kioltási spektrum. */
KV.reg('kittel-b',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bAnim=$('[data-anim]'),cLam=$('[data-k=lam]'),cPhi=$('[data-k=phi]');
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');

 let mode='sq',lam=0.78,phiDeg=37,anim=false,rafId=0;

 /* 2D reciprokrács bázisvektorok (2pi/a egységben) */
 function basis(m){
  if(m==='sq')return[[1,0],[0,1]];
  if(m==='rect')return[[1,0],[0,1.45]];
  /* hatszögletű rács reciproka is hatszögletű (60 fokos bázis) */
  return[[1,0],[0.5,Math.sqrt(3)/2]];
 }

 /* 1. Brillouin-zóna csúcsai (2pi/a egységben) */
 function bzPoly(m){
  if(m==='sq')return[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];
  if(m==='rect')return[[-.5,-.725],[.5,-.725],[.5,.725],[-.5,.725]];
  /* szabályos hatszög: b=1, beírt kör 0.5 -> csúcs távolság 1/sqrt(3) */
  const R=1/Math.sqrt(3),pts=[];
  for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;pts.push([R*Math.cos(a),R*Math.sin(a)])}
  return pts;
 }

 function findHits(){
  const[b1,b2]=basis(mode),kRad=1/lam,phi=phiDeg*Math.PI/180;
  const kx=kRad*Math.cos(phi),ky=kRad*Math.sin(phi);
  /* Ewald-kör középpontja C = (-kx, -ky), sugara kRad */
  const hits=[];
  for(let h=-4;h<=4;h++)for(let k=-4;k<=4;k++){
   if(h===0&&k===0)continue;
   const gx=h*b1[0]+k*b2[0],gy_=h*b1[1]+k*b2[1];
   const dist=Math.hypot(gx+kx,gy_+ky);
   const err=Math.abs(dist-kRad);
   if(err<0.11){
    const G=Math.hypot(gx,gy_);
    const sTh=Math.min(1,G/(2*kRad));
    hits.push({h,k,gx,gy:gy_,err,th:Math.asin(sTh)*180/Math.PI});
   }
  }
  hits.sort((a,b)=>a.err-b.err);
  return{kx,ky,kRad,hits};
 }

 function frissit(){
  cLam.value=lam.toFixed(2);cPhi.value=Math.round(phiDeg);
  const{kRad,hits}=findHits();
  const maxS2=Math.floor((2/lam)**2);
  $('[data-v=lam]').textContent=sz(lam,2);
  $('[data-v=phi]').textContent=`${Math.round(phiDeg)}°`;
  $('[data-kr]').textContent=sz(kRad,2);
  $('[data-ms]').textContent=String(maxS2);
  if(hits.length){
   const b=hits[0];
   $('[data-hit]').textContent=`(${b.h},${b.k})`;
   $('[data-th]').textContent=sz(b.th,1)+'°';
  }else{
   $('[data-hit]').textContent='nincs';
   $('[data-th]').textContent='—';
  }
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const lw=Math.round(w*.56),rx0=lw+12,rw=w-rx0-12;
  const[b1,b2]=basis(mode),{kx,ky,kRad,hits}=findHits();

  /* BAL PANEL: 2D reciprokrács + 1. Brillouin-zóna + Ewald-kör */
  c.fillStyle='rgba(8,11,20,.68)';c.fillRect(10,10,lw-10,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,lw-10,h-20);

  const ox=10+(lw-10)*.52,oy=h*.54,sc=Math.min(lw-30,h-48)/6.2;
  const X=x=>ox+x*sc,Y=y=>oy-y*sc;

  c.save();c.beginPath();c.rect(11,11,lw-12,h-22);c.clip();

  /* 1. Brillouin-zóna (arany kitöltés) */
  const bz=bzPoly(mode);
  c.fillStyle='rgba(255,194,74,.18)';c.strokeStyle='#ffc24a';c.lineWidth=1.8;
  c.beginPath();bz.forEach((p,i)=>i?c.lineTo(X(p[0]),Y(p[1])):c.moveTo(X(p[0]),Y(p[1])));c.closePath();c.fill();c.stroke();

  /* Ewald-kör (középpont C = (-kx, -ky), sugár kRad) */
  const cxE=X(-kx),cyE=Y(-ky);
  c.strokeStyle='rgba(92,184,190,.82)';c.lineWidth=1.8;
  c.beginPath();c.arc(cxE,cyE,kRad*sc,0,Math.PI*2);c.stroke();
  /* beeső k vektor: C -> O */
  c.strokeStyle='#ffc24a';c.lineWidth=2.0;
  c.beginPath();c.moveTo(cxE,cyE);c.lineTo(X(0),Y(0));c.stroke();
  c.fillStyle='#5cb8be';c.beginPath();c.arc(cxE,cyE,3.2,0,Math.PI*2);c.fill();

  /* reciprokrács pontjai */
  for(let hi=-4;hi<=4;hi++)for(let ki=-4;ki<=4;ki++){
   const gx=hi*b1[0]+ki*b2[0],gy_=hi*b1[1]+ki*b2[1];
   const px=X(gx),py=Y(gy_);
   c.fillStyle=(hi===0&&ki===0)?'#f6f1e7':'rgba(222,228,242,.55)';
   c.beginPath();c.arc(px,py,(hi===0&&ki===0)?4.2:2.8,0,Math.PI*2);c.fill();
  }

  /* eltalált Bragg-csúcsok: szórt k' és G vektor felvillantása */
  hits.forEach(ht=>{
   const px=X(ht.gx),py=Y(ht.gy);
   c.strokeStyle='#ff6a50';c.lineWidth=2.2;
   c.beginPath();c.moveTo(cxE,cyE);c.lineTo(px,py);c.stroke();
   c.strokeStyle='rgba(255,106,80,.65)';c.lineWidth=1.6;c.setLineDash([4,3]);
   c.beginPath();c.moveTo(X(0),Y(0));c.lineTo(px,py);c.stroke();c.setLineDash([]);
   c.fillStyle='#ff6a50';c.beginPath();c.arc(px,py,5.8,0,Math.PI*2);c.fill();
   c.strokeStyle='#f6f1e7';c.lineWidth=1.3;c.stroke();
  });
  c.restore();

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('EWALD-KÖR ÉS 1. BRILLOUIN-ZÓNA',18,24);

  /* JOBB PANEL: Köbös kioltási spektrumok (h²+k²+l² <= 16) + Ewald-határ */
  c.fillStyle='rgba(6,8,14,.62)';c.fillRect(rx0,10,rw,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,10,rw,h-20);

  const rows=[
   {nm:'SC',s2:[1,2,3,4,5,6,8,9,10,11,12,13,14,16],col:'#b9c3dc'},
   {nm:'BCC',s2:[2,4,6,8,10,12,14,16],col:'#ffc24a'},
   {nm:'FCC',s2:[3,4,8,11,12,16],col:'#5cb8be'},
   {nm:'Gyém.',s2:[3,8,11,16],col:'#ff6a50'}
  ];
  const sx0=rx0+42,sw=rw-54,maxAxis=17,cut=(2/lam)**2;
  const Xx=v=>sx0+(Math.min(maxAxis,v)/maxAxis)*sw;

  /* Ewald-vágási határ (2a/λ)² */
  const xCut=Xx(cut);
  c.fillStyle='rgba(255,194,74,.10)';c.fillRect(sx0,32,xCut-sx0,h-64);
  c.strokeStyle='#ffc24a';c.lineWidth=1.5;c.setLineDash([4,3]);
  c.beginPath();c.moveTo(xCut,32);c.lineTo(xCut,h-32);c.stroke();c.setLineDash([]);

  const rowH=(h-72)/4;
  rows.forEach((r,idx)=>{
   const yB=44+idx*rowH+rowH*.62;
   c.strokeStyle='rgba(222,228,242,.20)';c.lineWidth=1;
   c.beginPath();c.moveTo(sx0,yB);c.lineTo(sx0+sw,yB);c.stroke();
   c.font='500 9px "JetBrains Mono",monospace';c.fillStyle=r.col;c.textAlign='right';
   c.fillText(r.nm,sx0-6,yB-2);
   r.s2.forEach(v=>{
    const px=Xx(v),vis=v<=cut;
    c.strokeStyle=vis?r.col:'rgba(185,195,220,.22)';c.lineWidth=vis?2.4:1.3;
    c.beginPath();c.moveTo(px,yB);c.lineTo(px,yB-rowH*.52);c.stroke();
   });
  });

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('KIOLTÁSOK: h²+k²+l²',rx0+8,24);
  c.fillStyle='#ffc24a';c.textAlign='center';
  c.fillText('határ (2a/λ)²',Math.min(rx0+rw-42,Math.max(sx0+36,xCut)),h-15);
 }

 function tick(){
  if(!anim)return;
  phiDeg=(phiDeg+0.6)%360;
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
 cLam.oninput=()=>{lam=+cLam.value;frissit()};
 cPhi.oninput=()=>{phiDeg=+cPhi.value;frissit()};
 KV.onResize(cv,rajz);frissit();
});