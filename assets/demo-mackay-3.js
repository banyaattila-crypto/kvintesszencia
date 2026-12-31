'use strict';
/* III. kötet, 3. fejezet: A csatorna határa – BSC, BEC, Z-csatorna és Gauss-csatorna kapacitása. */
KV.reg('mackay-c',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bOpt=$('[data-opt]'),c1=$('[data-k=a]'),c2=$('[data-k=b]'),l1=$('[data-l1]'),l2=$('[data-l2]'),rs=[...gy.querySelectorAll('.readout>span')];
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');
 const H2=p=>p<=1e-9||p>=1-1e-9?0:-(p*Math.log2(p)+(1-p)*Math.log2(1-p));
 let mode='bsc',f=0.15,p1=0.50,snr=3.0,W=10;

 function miVal(m,p,q){
  if(m==='bsc'){const py=p*(1-q)+(1-p)*q;return Math.max(0,H2(py)-H2(q))}
  if(m==='bec'){return (1-q)*H2(p)}
  if(m==='z'){const py1=p*(1-q);return Math.max(0,H2(py1)-p*H2(q))}
  return 0.5*Math.log2(1+snr);
 }
 function optP(m,q){
  if(m==='bsc'||m==='bec')return 0.5;
  if(m==='z'){
   if(q<=1e-5)return 0.5;
   if(q>=1-1e-5)return 0.5;
   const py=1/(1+Math.pow(2,H2(q)/(1-q)));
   return Math.min(0.99,Math.max(0.01,py/(1-q)));
  }
  return 0.5;
 }

 function frissit(){
  if(mode==='gauss'){
   l1.textContent='SNR';c1.min='0';c1.max='15';c1.step='0.2';c1.value=snr.toFixed(1);
   l2.textContent='sáv W';c2.min='1';c2.max='20';c2.step='1';c2.value=String(W);
   $('[data-v=a]').textContent=sz(snr,1);
   $('[data-v=b]').textContent=`${W} MHz`;
   const C=0.5*Math.log2(1+snr),CW=W*Math.log2(1+snr);
   rs[0].firstChild.nodeValue='SNR: ';rs[1].firstChild.nodeValue='sáv: ';rs[2].firstChild.nodeValue='C(W): ';rs[3].firstChild.nodeValue='C: ';
   $('[data-hx]').textContent=snr<1e-3?'−∞ dB':`${sz(10*Math.log10(snr),1)} dB`;
   $('[data-hxy]').textContent=`${W} MHz`;
   $('[data-mi]').textContent=`${sz(CW,1)} Mb/s`;
   $('[data-cap]').textContent=`${sz(C,2)} bit`;
  }else{
   l1.textContent='zaj (f)';c1.min='0';c1.max='0.80';c1.step='0.01';c1.value=f.toFixed(2);
   l2.textContent='bemenet p₁';c2.min='0.01';c2.max='0.99';c2.step='0.01';c2.value=p1.toFixed(2);
   $('[data-v=a]').textContent=sz(f,2);
   $('[data-v=b]').textContent=sz(p1,2);
   const hx=H2(p1),mi=miVal(mode,p1,f),hxy=Math.max(0,hx-mi),pStar=optP(mode,f),C=miVal(mode,pStar,f);
   rs[0].firstChild.nodeValue='H(X): ';rs[1].firstChild.nodeValue='H(X|Y): ';rs[2].firstChild.nodeValue='I(X;Y): ';rs[3].firstChild.nodeValue='C: ';
   $('[data-hx]').textContent=`${sz(hx,2)}`;
   $('[data-hxy]').textContent=`${sz(hxy,2)}`;
   $('[data-mi]').textContent=`${sz(mi,3)}`;
   $('[data-cap]').textContent=`${sz(C,3)} bit`;
  }
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';
  const lw=Math.round(w*.45),rx0=lw+14,rw=w-rx0-12;

  /* bal oldal: csatorna képe */
  c.fillStyle='rgba(10,13,22,.65)';c.fillRect(10,12,lw-10,h-24);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,12,lw-10,h-24);
  c.font='500 10.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText(mode==='bsc'?'BSC (BITFORDÍTÓ)':mode==='bec'?'BEC (TÖRLŐ)':mode==='z'?'Z-CSATORNA':'GAUSS-CSATORNA',18,28);

  if(mode==='gauss'){
   /* két eltolt Gauss-harang (+A és -A), sigma=1 */
   const gx=20,gw=lw-30,gy=h-32,gh=h-76,A=Math.sqrt(snr);
   const X=u=>gx+((u+5)/10)*gw,Y=v=>gy-v*gh*2.1;
   c.strokeStyle='rgba(222,228,242,.28)';c.lineWidth=1;c.beginPath();c.moveTo(gx,gy);c.lineTo(gx+gw,gy);c.stroke();
   const bell=(mu,szin,fill)=>{
    c.fillStyle=fill;c.beginPath();c.moveTo(X(-5),gy);
    for(let i=0;i<=80;i++){const u=-5+i*.125,v=Math.exp(-.5*(u-mu)*(u-mu))/Math.sqrt(2*Math.PI);c.lineTo(X(u),Y(v))}
    c.lineTo(X(5),gy);c.closePath();c.fill();
    c.strokeStyle=szin;c.lineWidth=2;c.beginPath();
    for(let i=0;i<=80;i++){const u=-5+i*.125,v=Math.exp(-.5*(u-mu)*(u-mu))/Math.sqrt(2*Math.PI);i?c.lineTo(X(u),Y(v)):c.moveTo(X(u),Y(v))}
    c.stroke();
   };
   bell(-A,'#5cb8be','rgba(92,184,190,.18)');
   bell(A,'#ff6a50','rgba(255,106,80,.18)');
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='center';
   c.fillText(`−√SNR`,X(Math.max(-4.2,-A)),gy+14);c.fillText(`+√SNR`,X(Math.min(4.2,A)),gy+14);
  }else{
   const xL=56,xR=lw-42,y0=64,y1=h-54,ym=(y0+y1)/2;
   const nyil=(xa,ya,xb,yb,val,szin,dash=[])=>{
    if(val<1e-4)return;
    c.save();c.strokeStyle=szin;c.lineWidth=1.2+val*2;c.setLineDash(dash);
    c.beginPath();c.moveTo(xa+10,ya);c.lineTo(xb-10,yb);c.stroke();c.restore();
   };
   const nod=(x,y,t,col)=>{
    c.fillStyle='rgba(20,28,44,.95)';c.beginPath();c.arc(x,y,11,0,Math.PI*2);c.fill();
    c.strokeStyle=col;c.lineWidth=1.8;c.stroke();
    c.font='600 11px "JetBrains Mono",monospace';c.fillStyle='#f6f1e7';c.textAlign='center';c.textBaseline='middle';
    c.fillText(t,x,y);c.textBaseline='alphabetic';
   };
   if(mode==='bsc'){
    nyil(xL,y0,xR,y0,1-f,'#ffc24a');nyil(xL,y1,xR,y1,1-f,'#ffc24a');
    nyil(xL,y0,xR,y1,f,'#ff6a50',[4,3]);nyil(xL,y1,xR,y0,f,'#ff6a50',[4,3]);
    nod(xR,y0,'0','#ffc24a');nod(xR,y1,'1','#ffc24a');
   }else if(mode==='bec'){
    nyil(xL,y0,xR,y0,1-f,'#ffc24a');nyil(xL,y1,xR,y1,1-f,'#ffc24a');
    nyil(xL,y0,xR,ym,f,'#ff6a50',[4,3]);nyil(xL,y1,xR,ym,f,'#ff6a50',[4,3]);
    nod(xR,y0,'0','#ffc24a');nod(xR,ym,'?','#ff6a50');nod(xR,y1,'1','#ffc24a');
   }else{
    nyil(xL,y0,xR,y0,1,'#5cb8be');nyil(xL,y1,xR,y1,1-f,'#ffc24a');
    nyil(xL,y1,xR,y0,f,'#ff6a50',[4,3]);
    nod(xR,y0,'0','#ffc24a');nod(xR,y1,'1','#ffc24a');
   }
   nod(xL,y0,'0','#5cb8be');nod(xL,y1,'1','#5cb8be');
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='right';
   c.fillText(sz(1-p1,2),xL-15,y0+4);c.fillText(sz(p1,2),xL-15,y1+4);
   c.textAlign='center';c.fillStyle='#ffc24a';c.fillText(`1−f = ${sz(1-f,2)}`,(xL+xR)/2,y0-12);
   c.fillStyle='#ff6a50';c.fillText(`f = ${sz(f,2)}`,(xL+xR)/2,y1+22);
  }

  /* jobb oldal: I(X;Y) görbe (vagy Shannon-Hartley görbe Gauss-módban) */
  const gy0=12,gh=h-38;
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(rx0,gy0,rw,gh);
  c.strokeStyle='rgba(222,228,242,.30)';c.lineWidth=1;c.strokeRect(rx0,gy0,rw,gh);

  if(mode==='gauss'){
   const X=s=>rx0+8+(s/15)*(rw-16),Y=v=>gy0+gh-10-(v/2.2)*(gh-26);
   c.strokeStyle='#ff6a50';c.lineWidth=2.4;c.beginPath();
   for(let i=0;i<=75;i++){const s=i*.2,v=0.5*Math.log2(1+s);i?c.lineTo(X(s),Y(v)):c.moveTo(X(s),Y(v))}
   c.stroke();
   const cur=0.5*Math.log2(1+snr);
   c.strokeStyle='rgba(255,194,74,.45)';c.lineWidth=1;c.setLineDash([3,3]);
   c.beginPath();c.moveTo(X(snr),gy0+gh-10);c.lineTo(X(snr),Y(cur));c.lineTo(rx0+8,Y(cur));c.stroke();c.setLineDash([]);
   c.fillStyle='#ffc24a';c.beginPath();c.arc(X(snr),Y(cur),5,0,Math.PI*2);c.fill();
   c.font='500 10px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
   c.textAlign='left';c.fillText('C = ½ log₂(1+SNR)',rx0+8,gy0+15);c.fillText('0',rx0+4,gy0+gh+13);
   c.textAlign='center';c.fillText('7,5',X(7.5),gy0+gh+13);
   c.textAlign='right';c.fillText('SNR = 15',rx0+rw,gy0+gh+13);
  }else{
   const pStar=optP(mode,f),C=miVal(mode,pStar,f),cur=miVal(mode,p1,f);
   const X=p=>rx0+8+p*(rw-16),Y=v=>gy0+gh-10-Math.min(1,v)*(gh-28);
   c.fillStyle='rgba(255,106,80,.14)';c.beginPath();c.moveTo(X(0),Y(0));
   for(let i=0;i<=80;i++){const p=i/80;c.lineTo(X(p),Y(miVal(mode,p,f)))}
   c.lineTo(X(1),Y(0));c.closePath();c.fill();
   c.strokeStyle='#ff6a50';c.lineWidth=2.4;c.beginPath();
   for(let i=0;i<=80;i++){const p=i/80;i?c.lineTo(X(p),Y(miVal(mode,p,f))):c.moveTo(X(p),Y(miVal(mode,p,f)))}
   c.stroke();
   /* kapacitáscsúcs (arany pont) és aktuális p1 (fehér gyűrű) */
   c.strokeStyle='rgba(255,194,74,.45)';c.lineWidth=1;c.setLineDash([3,3]);
   c.beginPath();c.moveTo(rx0+8,Y(C));c.lineTo(rx0+rw-8,Y(C));c.moveTo(X(pStar),Y(0));c.lineTo(X(pStar),Y(C));c.stroke();c.setLineDash([]);
   c.fillStyle='#ffc24a';c.beginPath();c.arc(X(pStar),Y(C),4.5,0,Math.PI*2);c.fill();
   c.strokeStyle='#f6f1e7';c.lineWidth=2;c.beginPath();c.arc(X(p1),Y(cur),6.5,0,Math.PI*2);c.stroke();
   c.font='500 10px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
   c.textAlign='left';c.fillText('I(X;Y) (bit)',rx0+8,gy0+15);c.fillText('0',rx0+4,gy0+gh+13);
   c.textAlign='center';c.fillText(`p₁* = ${sz(pStar,2)}`,X(.5),gy0+gh+13);
   c.textAlign='right';c.fillText('p₁ = 1',rx0+rw,gy0+gh+13);
   c.fillStyle='#ffc24a';c.fillText(`C = ${sz(C,3)}`,rx0+rw-8,gy0+15);
  }
 }

 modes.forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;modes.forEach(q=>q.classList.toggle('on',q===b));
  if(mode==='z'&&f<0.2)f=0.50;
  if(mode==='bsc'&&f>0.45)f=0.15;
  frissit();
 });
 bOpt.onclick=()=>{if(mode!=='gauss'){p1=optP(mode,f);frissit()}else{snr=10;W=20;frissit()}};
 c1.oninput=()=>{if(mode==='gauss')snr=+c1.value;else f=+c1.value;frissit()};
 c2.oninput=()=>{if(mode==='gauss')W=+c2.value;else p1=+c2.value;frissit()};
 KV.onResize(cv,rajz);frissit();
});
