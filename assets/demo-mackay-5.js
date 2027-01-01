'use strict';
/* III. kötet, 5. fejezet: A mintavevő bolyongása – Metropolis–Hastings MCMC kétcsúcsú cél-eloszláson. */
KV.reg('mackay-e',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),presets=[...gy.querySelectorAll('[data-preset]')];
 const bAdd=$('[data-add]'),bRes=$('[data-reset]'),cSig=$('[data-k=sig]'),cDist=$('[data-k=d]');
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');

 let sig=1.8,dist=2.2,mag=42,cur=0,acc=0,tot=0,pts=[];
 const W1=0.35,W2=0.65,S0=0.65;

 /* determinisztikus PRNG + Box-Muller normál mintavétel */
 const rnd=()=>((mag=(mag*16807)%2147483647)/2147483647);
 const gauss=()=>{const u=Math.max(1e-7,rnd()),v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
 const pStar=x=>W1*Math.exp(-.5*((x+dist)/S0)**2)+W2*Math.exp(-.5*((x-dist)/S0)**2);
 const pDens=x=>pStar(x)/(S0*Math.sqrt(2*Math.PI));

 function runSteps(n){
  for(let i=0;i<n;i++){
   const prop=cur+sig*gauss();
   const ratio=pStar(prop)/Math.max(1e-30,pStar(cur));
   tot++;
   if(ratio>=1||rnd()<ratio){cur=prop;acc++}
   pts.push(cur);
  }
  if(pts.length>4000)pts=pts.slice(-4000);
 }
 function reset(mSeed=7){
  mag=mSeed;cur=-dist;acc=0;tot=0;pts=[];
  runSteps(500);frissit();
 }

 function frissit(){
  cSig.value=sig.toFixed(1);cDist.value=dist.toFixed(1);
  $('[data-v=sig]').textContent=sz(sig,1);
  $('[data-v=d]').textContent=sz(dist,1);
  const est=pts.length?pts.reduce((a,b)=>a+b,0)/pts.length:0;
  const exact=(W2-W1)*dist;
  const rate=tot?100*acc/tot:0;
  $('[data-n]').textContent=`${tot}`;
  $('[data-acc]').textContent=`${sz(rate,0)}%`;
  $('[data-est]').textContent=sz(est,2);
  $('[data-ex]').textContent=sz(exact,2);
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const padL=14,padR=14,gw=w-padL-padR;
  const topY=10,topH=Math.round(h*.58),botY=topY+topH+10,botH=h-botY-10;
  const xMin=-5.5,xMax=5.5,X=x=>padL+((x-xMin)/(xMax-xMin))*gw;

  /* FELSŐ PANEL: cél-eloszlás + hisztogram */
  c.fillStyle='rgba(8,11,20,.62)';c.fillRect(padL,topY,gw,topH);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(padL,topY,gw,topH);

  const bins=44,bw=(xMax-xMin)/bins,cnt=Array(bins).fill(0);
  pts.forEach(v=>{const i=Math.floor((v-xMin)/bw);if(i>=0&&i<bins)cnt[i]++});
  const maxD=Math.max(pDens(dist),pDens(-dist),0.45)*1.22;
  const Yd=d=>topY+topH-16-(Math.min(d,maxD)/maxD)*(topH-34);

  /* hisztogram oszlopok */
  if(pts.length){
   for(let i=0;i<bins;i++){
    const dens=cnt[i]/(pts.length*bw);
    if(dens<=0)continue;
    const bx=X(xMin+i*bw),bx2=X(xMin+(i+1)*bw),by=Yd(dens),y0=topY+topH-16;
    c.fillStyle='rgba(255,106,80,.36)';c.fillRect(bx+1,by,Math.max(1,bx2-bx-2),y0-by);
    c.strokeStyle='rgba(255,106,80,.75)';c.lineWidth=.8;c.strokeRect(bx+1,by,Math.max(1,bx2-bx-2),y0-by);
   }
  }
  /* cél-sűrűség görbe */
  c.strokeStyle='#ffc24a';c.lineWidth=2.3;c.beginPath();
  for(let i=0;i<=120;i++){
   const x=xMin+(xMax-xMin)*i/120,y=Yd(pDens(x));
   i?c.lineTo(X(x),y):c.moveTo(X(x),y);
  }
  c.stroke();

  /* pontos és becsült átlag jelölése */
  const exact=(W2-W1)*dist,est=pts.length?pts.reduce((a,b)=>a+b,0)/pts.length:0;
  c.strokeStyle='rgba(255,194,74,.6)';c.lineWidth=1.1;c.setLineDash([4,3]);
  c.beginPath();c.moveTo(X(exact),topY+18);c.lineTo(X(exact),topY+topH-16);c.stroke();
  c.strokeStyle='#5cb8be';c.setLineDash([2,2]);
  c.beginPath();c.moveTo(X(est),topY+18);c.lineTo(X(est),topY+topH-16);c.stroke();c.setLineDash([]);

  /* aktuális bolyongó pontja */
  const cx=X(Math.max(xMin,Math.min(xMax,cur)));
  c.fillStyle='#f6f1e7';c.beginPath();c.arc(cx,topY+topH-16,4.5,0,Math.PI*2);c.fill();

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
  c.textAlign='left';c.fillText('CÉL P(x) ÉS HISZTOGRAM',padL+8,topY+14);
  c.textAlign='right';c.fillStyle='#ffc24a';c.fillText('arany: pontos',padL+gw-8,topY+14);
  c.fillStyle='#b9c3dc';c.textAlign='center';
  [-4,-2,0,2,4].forEach(v=>c.fillText(String(v).replace('-','−'),X(v),topY+topH-4));

  /* ALSÓ PANEL: bolyongási pálya (utolsó 260 minta) */
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(padL,botY,gw,botH);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(padL,botY,gw,botH);
  const tail=pts.slice(-260);
  const Yt=v=>botY+botH-8-((Math.max(xMin,Math.min(xMax,v))-xMin)/(xMax-xMin))*(botH-22);
  /* két csúcs vízszintes vezetővonala */
  c.strokeStyle='rgba(255,194,74,.25)';c.lineWidth=1;c.setLineDash([3,3]);
  c.beginPath();c.moveTo(padL+4,Yt(dist));c.lineTo(padL+gw-4,Yt(dist));c.moveTo(padL+4,Yt(-dist));c.lineTo(padL+gw-4,Yt(-dist));c.stroke();c.setLineDash([]);
  if(tail.length>1){
   c.strokeStyle='#5cb8be';c.lineWidth=1.4;c.beginPath();
   tail.forEach((v,i)=>{const tx=padL+6+(i/(tail.length-1))*(gw-12),ty=Yt(v);i?c.lineTo(tx,ty):c.moveTo(tx,ty)});
   c.stroke();
  }
  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('BOLYONGÁSI PÁLYA x(t) (UTOLSÓ 260 LÉPÉS)',padL+8,botY+13);
 }

 presets.forEach(b=>b.onclick=()=>{
  presets.forEach(q=>q.classList.toggle('on',q===b));
  const p=b.dataset.preset;
  sig=p==='small'?0.2:p==='big'?9.0:1.8;
  reset(7);
 });
 bAdd.onclick=()=>{runSteps(200);frissit()};
 bRes.onclick=()=>{reset((mag*13+19)%997+1)};
 cSig.oninput=()=>{sig=+cSig.value;presets.forEach(q=>q.classList.remove('on'));reset(7)};
 cDist.oninput=()=>{dist=+cDist.value;reset(7)};
 KV.onResize(cv,rajz);reset(7);
});
