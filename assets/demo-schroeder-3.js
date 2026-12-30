'use strict';
/* I. kötet, 3. fejezet: A paramágnes – S(U) görbe mozgó érintővel (1/T), negatív hőmérséklet, Schottky-púp és Curie-törvény. */
KV.reg('schroeder-c',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),presets=[...gy.querySelectorAll('[data-preset]')];
 const bNez=$('[data-nezet]'),ce=$('[data-k=e]'),cB=$('[data-k=B]'),cN=$('[data-k=N]');
 const NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,{S:pS,xT,M:pM,C:pC}=PARAMAG;
 const sz=(v,n,pl=false)=>{const t=(Math.abs(v)<1e-9?0:v).toFixed(n).replace('.',',');return v<-1e-9?'−'+t.slice(1):(pl&&v>1e-9?'+'+t:t)};
 const ELO={hideg:[-.86,2,64],kozep:[-.5,2,64],vegt:[0,2,64],neg:[.5,2,64]};
 let e=-.5,B=2,N=64,nezet=false,spin=[],elozo=0,acc=0;

 function ujSpin(){
  const nUp=Math.round(((1-e)/2)*N);
  spin=new Int8Array(N);
  for(let i=0;i<nUp;i++)spin[i]=1;
  for(let i=nUp;i<N;i++)spin[i]=-1;
  /* determinisztikus keverés, hogy elszórtan álljanak a rácsban */
  let m=31;
  for(let i=N-1;i>0;i--){m=m*16807%2147483647;const j=m%(i+1);const t=spin[i];spin[i]=spin[j];spin[j]=t}
 }

 const frissit=()=>{
  const u=(1-e)/2,x=xT(u),cV=pC(x),nUp=Math.round(u*N);
  ce.value=e;cB.value=B;cN.value=N;
  $('[data-v=e]').textContent=sz(e,2);
  $('[data-v=B]').textContent=sz(B,1)+' T';
  $('[data-v=N]').textContent=String(N);
  $('[data-up]').textContent=`${nUp}/${N} (${Math.round(u*100)}%)`;
  $('[data-t]').textContent=Math.abs(x)<1e-3?'±∞ K':`${sz(B/x,2)} K`;
  $('[data-m]').textContent=sz(-e,2,true);
  $('[data-c]').textContent=sz(cV,2);
 };

 const allit=(nev='')=>{
  presets.forEach(b=>b.classList.toggle('on',b.dataset.preset===nev));
  ujSpin();frissit();rajz();
 };

 presets.forEach(b=>b.onclick=()=>{const p=ELO[b.dataset.preset];e=p[0];B=p[1];N=p[2];allit(b.dataset.preset)});
 bNez.onclick=()=>{nezet=!nezet;bNez.classList.toggle('on',nezet);bNez.setAttribute('aria-pressed',nezet);rajz()};
 ce.oninput=()=>{e=+ce.value;allit()};
 cB.oninput=()=>{B=+cB.value;presets.forEach(b=>b.classList.remove('on'));frissit();rajz()};
 cN.oninput=()=>{N=+cN.value;allit()};

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';
  const bw=Math.round(w*.36),gx=bw+24,gy0=16,gw=w-gx-16,gh=h-44;
  const u=(1-e)/2,x=xT(u),sVal=pS(u);

  /* bal oldal: dipólusok rácsa */
  const rx=14,rw=bw-22,ry=16,rh=h-44;
  c.fillStyle='rgba(10,13,22,.65)';c.fillRect(rx,ry,rw,rh);
  c.strokeStyle='rgba(222,228,242,.28)';c.lineWidth=1;c.strokeRect(rx,ry,rw,rh);
  const cols=Math.max(4,Math.round(Math.sqrt(N*rw/Math.max(40,rh)))),rows=Math.ceil(N/cols);
  const cw=(rw-12)/cols,ch=(rh-12)/rows,len=Math.max(4,Math.min(cw,ch)*.36);
  for(let i=0;i<N;i++){
   const col=i%cols,row=(i/cols)|0,px=rx+6+(col+.5)*cw,py=ry+6+(row+.5)*ch,up=spin[i]>0;
   c.strokeStyle=up?'#ffc24a':'#6f9ef6';c.lineWidth=1.7;
   c.beginPath();c.moveTo(px,py+(up?len:-len));c.lineTo(px,py+(up?-len:len));c.stroke();
   c.beginPath();
   if(up){c.moveTo(px-len*.45,py-len*.35);c.lineTo(px,py-len);c.lineTo(px+len*.45,py-len*.35)}
   else{c.moveTo(px-len*.45,py+len*.35);c.lineTo(px,py+len);c.lineTo(px+len*.45,py+len*.35)}
   c.stroke();
  }
  c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='center';
  c.fillText(`B = ${sz(B,1)} T ↑`,rx+rw/2,ry+rh+14);

  /* jobb oldal: S(U) érintővel vagy C(T) & M(T) */
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(gx,gy0,gw,gh);
  c.save();c.beginPath();c.rect(gx,gy0,gw,gh);c.clip();

  if(!nezet){
   const X=ev=>gx+((ev+1)/2)*gw,Y=sv=>gy0+gh-(sv/.8)*gh;
   c.strokeStyle='rgba(222,228,242,.2)';c.lineWidth=1;c.setLineDash([3,3]);
   c.beginPath();c.moveTo(X(0),gy0);c.lineTo(X(0),gy0+gh);c.stroke();c.setLineDash([]);
   /* S(e) görbe */
   c.fillStyle='rgba(220,85,55,.18)';c.beginPath();c.moveTo(X(-1),Y(0));
   for(let i=0;i<=80;i++){const ev=-.995+1.99*i/80;c.lineTo(X(ev),Y(pS((1-ev)/2)))}
   c.lineTo(X(1),Y(0));c.closePath();c.fill();
   c.strokeStyle='#ff6a50';c.lineWidth=2.4;c.beginPath();
   for(let i=0;i<=80;i++){const ev=-.995+1.99*i/80,sv=pS((1-ev)/2);i?c.lineTo(X(ev),Y(sv)):c.moveTo(X(ev),Y(sv))}
   c.stroke();
   /* mozgó érintő: d(S/Nk)/de = -x (mert de = -2du, dS/du = ln((1-u)/u) = -2x => dS/de = x! Ellenőrzés: e<0 -> u>0.5 -> x>0 -> S nő e-vel -> meredekség = +x!) */
   const de=.38;
   c.strokeStyle='#ffc24a';c.lineWidth=2;
   c.beginPath();c.moveTo(X(e-de),Y(sVal-x*de));c.lineTo(X(e+de),Y(sVal+x*de));c.stroke();
   c.fillStyle=x<0?'#6f9ef6':'#ffc24a';
   c.beginPath();c.arc(X(e),Y(sVal),5.5,0,7);c.fill();
   c.strokeStyle='#f6f1e7';c.lineWidth=1.4;c.stroke();
  }else{
   const TM=6,X=T=>gx+(T/TM)*gw,Y=v=>gy0+gh-v*gh*.92;
   /* M(T) arany, C(T) vörös */
   const von=(f,szin,lw)=>{c.strokeStyle=szin;c.lineWidth=lw;c.beginPath();for(let i=1;i<=80;i++){const T=TM*i/80,v=f(T);i===1?c.moveTo(X(T),Y(v)):c.lineTo(X(T),Y(v))}c.stroke()};
   von(T=>pM(B/T),'#ffc24a',2);
   von(T=>pC(B/T),'#ff6a50',2.4);
   const Tcur=x>1e-3?B/x:-1;
   if(Tcur>0&&Tcur<=TM){
    c.strokeStyle='rgba(246,241,231,.6)';c.lineWidth=1.2;c.setLineDash([3,3]);
    c.beginPath();c.moveTo(X(Tcur),gy0);c.lineTo(X(Tcur),gy0+gh);c.stroke();c.setLineDash([]);
    c.fillStyle='#ff6a50';c.beginPath();c.arc(X(Tcur),Y(pC(B/Tcur)),4.8,0,7);c.fill();
    c.fillStyle='#ffc24a';c.beginPath();c.arc(X(Tcur),Y(pM(B/Tcur)),4.8,0,7);c.fill();
   }else{
    c.font='500 12px "JetBrains Mono",monospace';c.fillStyle='#6f9ef6';c.textAlign='right';
    c.fillText(x<-1e-3?'T < 0 (a +∞-en túl)':'T = ±∞',gx+gw-8,gy0+28);
   }
  }
  c.restore();

  c.strokeStyle='rgba(222,228,242,.38)';c.lineWidth=1.2;c.strokeRect(gx,gy0,gw,gh);
  c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
  if(!nezet){
   c.textAlign='left';c.fillText('−1',gx,gy0+gh+14);
   c.textAlign='center';c.fillText('0 (T=±∞)',gx+gw/2,gy0+gh+14);
   c.textAlign='right';c.fillText('+1',gx+gw,gy0+gh+14);
   c.font='italic 500 13px "EB Garamond",serif';
   c.textAlign='left';c.fillText('S / (Nk), érintő = 1/T',gx+6,gy0+15);
   c.textAlign='right';c.fillText('U / (NμB)',gx+gw-6,gy0+gh-6);
  }else{
   c.textAlign='left';c.fillText('0 K',gx,gy0+gh+14);
   c.textAlign='center';c.fillText('3 K',gx+gw/2,gy0+gh+14);
   c.textAlign='right';c.fillText('6 K',gx+gw,gy0+gh+14);
   c.font='italic 500 13px "EB Garamond",serif';
   c.textAlign='left';c.fillText('M/Mₘₐₓ (arany), C/Nk (vörös)',gx+6,gy0+15);
   c.textAlign='right';c.fillText('T (K)',gx+gw-6,gy0+gh-6);
  }
 }

 function kor(t){
  requestAnimationFrame(kor);
  if(!cv.isConnected||document.hidden){elozo=0;return}
  const dt=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;
  if(!NYUGI&&dt>0){
   acc+=dt;
   if(acc>.14){
    acc=0;
    /* két véletlen dipólus helycseréje: az összenergia és N_up pontosan megmarad, de a rács él */
    const i=(Math.random()*N)|0,j=(Math.random()*N)|0;
    if(spin[i]!==spin[j]){const q=spin[i];spin[i]=spin[j];spin[j]=q;rajz()}
   }
  }
 }
 KV.onResize(cv,rajz);allit('kozep');requestAnimationFrame(kor);
});
