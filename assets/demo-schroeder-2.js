'use strict';
/* I. kötet, 2. fejezet: A két kocka – két érintkező Einstein-szilárdtest véletlen energiaadag-cserével. */
KV.reg('schroeder-b',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),presets=[...gy.querySelectorAll('[data-preset]')];
 const bRes=$('[data-reset]'),bEnt=$('[data-ent]'),cA=$('[data-k=NA]'),cB=$('[data-k=NB]'),cq=$('[data-k=q]');
 const NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,{lne}=EINST;
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');
 const ELO={kicsi:[10,10,20],nagy:[80,80,100],aszim:[60,20,80]};
 let NA=80,NB=80,Q=100,ent=false,e=[],qA=0,lns=[],sA=[],sB=[],lnMax=0,qStar=0,sig=0,nyom=[],elozo=0;

 /* görbe és statisztika újraszámolása logaritmusban (nincs túlcsordulás) */
 function gorbe(){
  sA=[];sB=[];lns=[];lnMax=-1e9;qStar=0;
  for(let k=0;k<=Q;k++){
   const a=lne(NA,k),b=lne(NB,Q-k),s=a+b;
   sA.push(a);sB.push(b);lns.push(s);
   if(s>lnMax){lnMax=s;qStar=k}
  }
  let Z=0,m1=0,m2=0;
  for(let k=0;k<=Q;k++){const w=Math.exp(lns[k]-lnMax);Z+=w;m1+=w*k;m2+=w*k*k}
  const at=m1/Z;sig=Math.sqrt(Math.max(0,m2/Z-at*at));
 }

 function indit(egyoldalu=true){
  gorbe();
  const N=NA+NB;e=new Int32Array(N);nyom=[];
  if(NYUGI&&!egyoldalu){
   /* csökkentett mozgásnál a csúcsnál álljon */
   for(let k=0;k<qStar;k++)e[k%NA]++;
   for(let k=0;k<Q-qStar;k++)e[NA+(k%NB)]++;
   qA=qStar;
  }else{
   for(let k=0;k<Q;k++)e[k%NA]++;
   qA=Q;
  }
  nyom.push(qA);frissit();rajz();
 }

 const frissit=()=>{
  cA.value=NA;cB.value=NB;cq.value=Q;
  $('[data-v=NA]').textContent=String(NA);
  $('[data-v=NB]').textContent=String(NB);
  $('[data-v=q]').textContent=String(Q);
  $('[data-qab]').textContent=`${qA} / ${Q-qA}`;
  $('[data-cs]').textContent=`qₐ = ${qStar}`;
  $('[data-sk]').textContent=sz(lns[qA]||0,1);
  $('[data-sz]').textContent=`${sz(sig/Q*100,1)}%`;
 };

 const preset=(nev='')=>{
  presets.forEach(b=>b.classList.toggle('on',b.dataset.preset===nev));
  indit(!NYUGI);
 };

 presets.forEach(b=>b.onclick=()=>{const p=ELO[b.dataset.preset];NA=p[0];NB=p[1];Q=p[2];preset(b.dataset.preset)});
 bRes.onclick=()=>{indit(true)};
 bEnt.onclick=()=>{ent=!ent;bEnt.classList.toggle('on',ent);bEnt.setAttribute('aria-pressed',ent);rajz()};
 cA.oninput=()=>{NA=+cA.value;preset()};cB.oninput=()=>{NB=+cB.value;preset()};cq.oninput=()=>{Q=+cq.value;preset()};

 /* pontos részletes egyensúlyú véletlen energiaadag-csere */
 function lepesek(db){
  const N=NA+NB;
  for(let t=0;t<db;t++){
   const i=(Math.random()*N)|0;
   if(e[i]>0){
    const j=(Math.random()*N)|0;
    if(i!==j){
     e[i]--;e[j]++;
     if(i<NA&&j>=NA)qA--;else if(i>=NA&&j<NA)qA++;
    }
   }
  }
  nyom.push(qA);if(nyom.length>140)nyom.shift();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';
  const bw=Math.round(w*.34),gx=bw+24,gy0=16,gw=w-gx-16,gh=h-44;

  /* bal oldal: két oszcillátorrács egymás alatt (A fent, B lent) */
  const rx=14,rw=bw-22,rh=(h-46)/2;
  const racs=(y0,n,off,cim,qR)=>{
   c.fillStyle='rgba(10,13,22,.65)';c.fillRect(rx,y0,rw,rh);
   c.strokeStyle='rgba(222,228,242,.28)';c.lineWidth=1;c.strokeRect(rx,y0,rw,rh);
   const cols=Math.max(2,Math.ceil(Math.sqrt(n*rw/Math.max(20,rh-18)))),rows=Math.ceil(n/cols);
   const cw=(rw-12)/cols,ch=(rh-22)/rows,rad=Math.max(1.8,Math.min(cw,ch)*.36);
   for(let i=0;i<n;i++){
    const v=e[off+i],col=i%cols,row=(i/cols)|0;
    const px=rx+6+(col+.5)*cw,py=y0+18+(row+.5)*ch;
    const u=Math.min(1,v/Math.max(2,Q/(NA+NB)*2.8));
    c.fillStyle=v===0?'rgba(120,135,165,.22)':`rgb(${Math.round(165+90*u)},${Math.round(105+90*(1-u*.6))},${Math.round(45+30*(1-u))})`;
    c.beginPath();c.arc(px,py,rad*(v?1:.65),0,7);c.fill();
   }
   c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText(`${cim} (${n})`,rx+5,y0+12);c.textAlign='right';c.fillStyle='#ffc24a';
   c.fillText(`q=${qR}`,rx+rw-5,y0+12);
  };
  racs(14,NA,0,'A',qA);
  racs(14+rh+10,NB,NA,'B',Q-qA);
  c.strokeStyle='rgba(255,194,74,.45)';c.lineWidth=1.5;c.setLineDash([4,3]);
  c.beginPath();c.moveTo(rx+8,14+rh+5);c.lineTo(rx+rw-8,14+rh+5);c.stroke();c.setLineDash([]);

  /* jobb oldal: Ω/Ωmax vagy S/k görbe */
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(gx,gy0,gw,gh);
  const X=q=>gx+(q/Q)*gw;
  const sMax=Math.max(1,lnMax*1.08),Y=v=>gy0+gh-Math.max(0,Math.min(1,v))*gh;

  c.save();c.beginPath();c.rect(gx,gy0,gw,gh);c.clip();
  const von=(arr,fY,szin,lw,dash=[])=>{c.save();c.strokeStyle=szin;c.lineWidth=lw;c.setLineDash(dash);c.beginPath();for(let i=0;i<=Q;i++){const x=X(i),y=fY(arr[i]);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore()};
  if(ent){
   von(sA,v=>Y(v/sMax),'rgba(255,194,74,.5)',1.3,[4,3]);
   von(sB,v=>Y(v/sMax),'rgba(185,195,220,.45)',1.3,[3,3]);
   von(lns,v=>Y(v/sMax),'#ff6a50',2.4);
  }else{
   c.fillStyle='rgba(220,85,55,.22)';c.beginPath();c.moveTo(X(0),Y(0));
   for(let i=0;i<=Q;i++)c.lineTo(X(i),Y(Math.exp(lns[i]-lnMax)*.92));
   c.lineTo(X(Q),Y(0));c.closePath();c.fill();
   von(lns,v=>Y(Math.exp(v-lnMax)*.92),'#ff6a50',2.3);
  }
  /* időbeli nyom alul kis sávban */
  if(nyom.length>1){
   c.strokeStyle='rgba(255,194,74,.45)';c.lineWidth=1.2;c.beginPath();
   nyom.forEach((v,i)=>{const x=X(v),y=gy0+gh-4-(i/nyom.length)*16;i?c.lineTo(x,y):c.moveTo(x,y)});
   c.stroke();
  }
  /* aktuális qA függőleges jelölő + pont */
  const curY=ent?Y(lns[qA]/sMax):Y(Math.exp(lns[qA]-lnMax)*.92);
  c.strokeStyle='rgba(255,194,74,.65)';c.lineWidth=1.3;c.setLineDash([3,3]);
  c.beginPath();c.moveTo(X(qA),gy0+gh);c.lineTo(X(qA),curY);c.stroke();c.setLineDash([]);
  c.fillStyle='#ffc24a';c.beginPath();c.arc(X(qA),curY,5,0,7);c.fill();
  c.strokeStyle='#f6f1e7';c.lineWidth=1.3;c.stroke();
  c.restore();

  c.strokeStyle='rgba(222,228,242,.38)';c.lineWidth=1.2;c.strokeRect(gx,gy0,gw,gh);
  c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
  c.textAlign='left';c.fillText('0',gx,gy0+gh+14);
  c.textAlign='center';c.fillText(String(qStar),X(qStar),gy0+gh+14);
  c.textAlign='right';c.fillText(String(Q),gx+gw,gy0+gh+14);
  c.font='italic 500 13px "EB Garamond",serif';
  c.textAlign='left';c.fillText(ent?'S / k = ln Ω':'Ω / Ωₘₐₓ',gx+6,gy0+15);
  c.textAlign='right';c.fillText('qₐ',gx+gw-6,gy0+gh-6);
 }

 function kor(t){
  requestAnimationFrame(kor);
  if(!cv.isConnected||document.hidden){elozo=0;return}
  const dt=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;
  if(!NYUGI&&dt>0){lepesek(Math.max(8,Math.round((NA+NB)*1.4)));frissit()}
  rajz();
 }
 KV.onResize(cv,rajz);preset('nagy');requestAnimationFrame(kor);
});
