'use strict';
/* V. kötet, 12. fejezet: rázott lemez két mágnes között. A mozgás, a metszet és a vonzási kép ugyanazt a lépést használja (LEMEZ). */
KV.reg('strogatz-l',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),chips=[...gy.querySelectorAll('[data-preset]')],cF=$('[data-k=F]'),cd=$('[data-k=d]'),bv=$('[data-vonz]'),bi=$('[data-iker]'),NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,{N,H,lepes,utem}=LEMEZ;
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−'),XM=2,YM=1.7,ELO={gyenge:[.18,.25,[-1,0]],atmenet:[.25,.25,[.2,.1]],kaosz:[.4,.25,[0,0]],atlendul:[.6,.25,[0,0]]};
 let F=.4,d=.25,ind=[0,0],s=[0,0],s2=[0,0],i=0,mar=0,jel=[],jel2=[],vonz=false,iker=false,g=null,elozo=0,rend=false,villan=0;
 const P=document.createElement('canvas'),B=document.createElement('canvas'),BW=132,BH=112;B.width=BW;B.height=BH;let metsz=null,pontok=[],bi_=0,sorr=null;
 const ujjel=()=>{s=[...ind];s2=[ind[0]+.001,ind[1]];i=0;mar=0;jel=[s[0]];jel2=[s2[0]];villan=0};
 /* 400 ütem előre: beáll-e, mikor, és mekkora a kitevő */
 function itelet(){const q=[...ind],o=[],e=1e-7;let S=0,n=0,u=[1,0];/* a szomszéd pálya eltérését ütemenként visszakicsinyítjük, az irányát megtartjuk */for(let k=0;k<400;k++){const r=[q[0]+e*u[0],q[1]+e*u[1]];utem(q,F,d);utem(r,F,d);const a=(r[0]-q[0])/e,b=(r[1]-q[1])/e,h=Math.hypot(a,b)||1e-300;u=[a/h,b/h];if(k>=100){S+=Math.log(h);n++}o.push([...q])}
  const v=o[399];let p=0;for(let k=1;k<=12&&!p;k++)if(Math.hypot(o[399-k][0]-v[0],o[399-k][1]-v[1])<1e-4)p=k;rend=p>0;let lo=9,hi=-9;const r=[...q];for(let k=0;k<Math.max(1,p)*N;k++){lepes(r,k%N,F,d);lo=Math.min(lo,r[0]);hi=Math.max(hi,r[0])}
  let mi;if(p){let b=399;while(b>0&&Math.abs(o[b-1][0]-o[399-((399-b+1)%p)][0])<.05)b--;mi=hi-lo<.01&&Math.abs(hi)<.05?'a púp tetején áll, instabilan':(lo>0?'jobb mágnes':hi<0?'bal mágnes':'ütemesen átlendül')+(p>1?`, ${p} ütemes`:'')+`, ${b} ütem után`}else mi=S/n>.05?'kaotikus':'400 ütem alatt nem dőlt el';
  $('[data-s]').textContent=mi;$('[data-l]').textContent=sz(S/n,2);metsz=[...q];pontok=rend?o.slice(400-p):[]}
 const ujkep=()=>{P.width=P.width;bi_=0;const c=B.getContext('2d');c.clearRect(0,0,BW,BH)};
 const ment=n=>{cF.value=F;cd.value=d;$('[data-v=F]').textContent=sz(F,2);$('[data-v=d]').textContent=sz(d,2);chips.forEach(e=>e.classList.toggle('on',e.dataset.preset===n))};
 const allit=(n='')=>{ment(n);ujjel();itelet();ujkep()};
 chips.forEach(e=>e.onclick=()=>{const q=ELO[e.dataset.preset];F=q[0];d=q[1];ind=[...q[2]];allit(e.dataset.preset)});
 cF.oninput=()=>{F=+cF.value;allit()};cd.oninput=()=>{d=+cd.value;allit()};
 const kapcs=(b,v)=>{b.classList.toggle('on',v);b.setAttribute('aria-pressed',v)};bv.onclick=()=>{vonz=!vonz;kapcs(bv,vonz)};bi.onclick=()=>{iker=!iker;kapcs(bi,iker);ujjel()};
 cv.addEventListener('pointerdown',e=>{if(!g)return;const q=cv.getBoundingClientRect(),a=(e.clientX-q.left-g.x)/g.w,b=(e.clientY-q.top-g.y)/g.h;if(a<0||a>1||b<0||b>1)return;let X=a,Y=b;if(vonz){X=(Math.floor(a*BW)+.5)/BW;Y=(Math.floor(b*BH)+.5)/BH}ind=[(X*2-1)*XM,(1-2*Y)*YM];ujjel();itelet();if(!vonz)ujkep()});
 /* vonzási kép: véletlen sorrendben, képkockánként korlátozott idővel */
 const SZIN={j:[255,194,74],b:[96,136,226],a:[214,78,52],n:[58,64,82]};
 function vonzas(ms){if(bi_>=BW*BH)return;if(!sorr){sorr=[...Array(BW*BH).keys()];let m=7;for(let k=sorr.length-1;k>0;k--){m=m*16807%2147483647;const j=m%(k+1);[sorr[k],sorr[j]]=[sorr[j],sorr[k]]}}const c=B.getContext('2d'),veg=performance.now()+ms;do{const k=sorr[bi_++],q=[(((k%BW)+.5)/BW*2-1)*XM,(1-2*((k/BW|0)+.5)/BH)*YM];utem(q,F,d,40);const x=q[0],y=q[1];let lo=9,hi=-9;for(let u=0;u<N;u++){lepes(q,u,F,d);if(q[0]<lo)lo=q[0];if(q[0]>hi)hi=q[0]}const t=Math.hypot(q[0]-x,q[1]-y)>.05?'n':lo>0?'j':hi<0?'b':'a';c.fillStyle=`rgb(${SZIN[t]})`;c.fillRect(k%BW,k/BW|0,1,1)}while(bi_<BW*BH&&performance.now()<veg)}
 function metszet(ms){if(rend||!metsz)return;const c=P.getContext('2d'),veg=performance.now()+ms;c.fillStyle='rgba(255,194,74,.8)';let k=0;do{utem(metsz,F,d);c.fillRect((metsz[0]/XM+1)/2*P.width,(1-metsz[1]/YM)/2*P.height,1.6,1.6);k++}while(k<400&&performance.now()<veg)}
 let db=0;
 function rajz(){const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';const M=Math.round(h*.7),bw=Math.round(w*.38);g={x:bw+12,y:12,w:w-bw-24,h:M-22};const pw=Math.round(g.w*2),ph=Math.round(g.h*2);if(P.width!==pw||P.height!==ph){P.width=pw;P.height=ph;db=0}
  const von=(q,z,l)=>{c.strokeStyle=z;c.lineWidth=l;c.beginPath();q.forEach((a,j)=>j?c.lineTo(...a):c.moveTo(...a));c.stroke()},ir=(t,a,b,z='#b9c3dc',al='left')=>{c.textAlign=al;c.fillStyle=z;c.fillText(t,a,b)};
  /* a keret együtt mozog a rázással */
  const cx=bw/2+Math.cos((i+mar)*H)*F*bw*.09,sk=bw*.17,f0=22,f1=M-26,R=bw*.36;c.strokeStyle='rgba(222,228,242,.55)';c.lineWidth=3;c.strokeRect(cx-R,f0,2*R,f1-f0);c.fillStyle='rgba(96,136,226,.75)';c.fillRect(cx-sk-13,f1-11,26,11);c.fillStyle='rgba(224,164,52,.75)';c.fillRect(cx+sk-13,f1-11,26,11);
  const lemez=(x,z,l)=>{c.strokeStyle=z;c.lineWidth=l;c.beginPath();c.moveTo(cx,f0);c.bezierCurveTo(cx,f0+(f1-f0)*.4,cx+x*sk*.35,f0+(f1-f0)*.66,cx+x*sk,f1-20);c.stroke()};if(iker)lemez(s2[0],'rgba(143,190,255,.8)',3);lemez(s[0],'#ff6a50',5);
  /* metszet vagy vonzási kép */
  c.fillStyle='rgba(6,8,14,.6)';c.fillRect(g.x,g.y,g.w,g.h);c.save();c.beginPath();c.rect(g.x,g.y,g.w,g.h);c.clip();const PX=q=>g.x+(q[0]/XM+1)/2*g.w,PY=q=>g.y+(1-q[1]/YM)/2*g.h,pont=(q,r,z)=>{c.fillStyle=z;c.beginPath();c.arc(PX(q),PY(q),r,0,7);c.fill()};
  if(vonz){vonzas(NYUGI?20:8);c.imageSmoothingEnabled=false;c.globalAlpha=.62;c.drawImage(B,g.x,g.y,g.w,g.h);c.globalAlpha=1;c.strokeStyle='#fff';c.lineWidth=1.6;c.beginPath();c.arc(PX(ind),PY(ind),6,0,7);c.stroke()}
  else{if(!rend&&db<400){metszet(5);db++}c.drawImage(P,g.x,g.y,g.w,g.h);pontok.forEach(q=>pont(q,5,'#ffc24a'));if(villan>0&&jel.p)pont(jel.p,7*villan+2,'rgba(255,240,200,.95)')}
  c.restore();c.strokeStyle='rgba(222,228,242,.3)';c.lineWidth=1;c.strokeRect(g.x,g.y,g.w,g.h);c.font='italic 500 14px "EB Garamond",serif';if(!vonz){ir('sebesség',g.x+8,g.y+16);ir('kitérés',g.x+g.w-8,g.y+g.h-8,'#b9c3dc','right')}
  /* idősor: az utolsó 14 ütem */
  const y0=(M+h)/2+2,ys=(h-M)*.2,L=14*N/2,X=j=>14+(w-28)*j/L,e=Math.max(0,jel.length-L-1);von([[0,M],[w,M]],'rgba(222,228,242,.25)',1);for(const q of[1,-1])von([[14,y0-q*ys],[w-14,y0-q*ys]],q>0?'rgba(255,194,74,.3)':'rgba(120,160,240,.35)',1);
  if(iker)von(jel2.slice(e).map((v,j)=>[X(j),y0-v*ys]),'rgba(143,190,255,.8)',1.4);von(jel.slice(e).map((v,j)=>[X(j),y0-v*ys]),'#ff6a50',1.8)}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const dt=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;mar+=dt*(NYUGI?.25:1)*N;villan=Math.max(0,villan-dt*2);while(mar>=1){mar--;lepes(s,i,F,d);lepes(s2,i,F,d);i++;if(i%2===0){jel.push(s[0]);jel2.push(s2[0]);if(jel.length>800){const p=jel.p;jel=jel.slice(-400);jel.p=p;jel2=jel2.slice(-400)}}if(i>=N){i=0;villan=1;jel.p=[...s]}}rajz()}
 allit('kaosz');requestAnimationFrame(kor);
 for(const e of[...chips,cF,cd])e.addEventListener(e.type==='range'?'input':'click',()=>{db=0});cv.addEventListener('pointerdown',()=>{if(!vonz)db=0})});
