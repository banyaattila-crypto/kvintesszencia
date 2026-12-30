'use strict';
/* V. kötet, 10. fejezet: x → r·x·(1−x). Nagyítható pályadiagram sűrűségtérképpel, pókháló, idősor. */
KV.reg('strogatz-j',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),chips=[...gy.querySelectorAll('[data-preset]')],cr=$('[data-k=r]'),le=$('[data-le]'),fel=$('[data-fel]'),NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−'),RV=3.569945671871,DE=4.669201609,AL=2.502907875,MAXM=8;
 let r=3.9,m=0,o=[],lat=0,g=null,elozo=0,ab=null,nez={a:2.6,b:4,c:0,d:1};
 /* a sűrűség gyűjtője: oszloponként egy pálya, képkockánként korlátozott idővel folytatva */
 const S={w:0,h:0,t:null,x:null,kesz:0,i:0,kor:0,max:1,cv:document.createElement('canvas')};
 const ablak=m=>{if(!m)return{a:2.6,b:4,c:0,d:1};const q=DE**-m,p=AL**-m;return{a:RV-.62*q,b:RV+.43*q,c:.5-.5*p,d:.5+.5*p}};
 const ujra=()=>{if(!S.w)return;S.t=new Float32Array(S.w*S.h);S.x=new Float64Array(S.w).fill(.5);S.i=0;S.kor=0;S.kesz=0};
 function gyujt(ms){if(!S.t||S.kesz)return false;const veg=performance.now()+ms,{a,b,c,d}=nez,kell=700+(2<<Math.min(12,m+3)),N=400;do{const i=S.i,q=a+(b-a)*(i+.5)/S.w;let x=S.x[i];if(S.kor===0)for(let k=0;k<kell;k++)x=q*x*(1-x);const f=S.h/(d-c);for(let k=0;k<N;k++){x=q*x*(1-x);const j=(d-x)*f|0;if(x>c&&x<d)S.t[j*S.w+i]++}S.x[i]=x;if(++S.i>=S.w){S.i=0;S.kor++;if(S.kor>=(m<3?12:16+m*6)){S.kesz=1;break}}}while(performance.now()<veg);return true}
 function fest(){const c=S.cv.getContext('2d'),im=c.createImageData(S.w,S.h),p=im.data,n=Math.max(1,S.kor)*400;for(let i=0;i<S.w;i++){for(let j=0;j<S.h;j++){const v=S.t[j*S.w+i];if(!v)continue;const e=Math.min(1,.28+Math.log1p(v/n*S.h*1.2)*.32),k=4*(j*S.w+i);p[k]=255;p[k+1]=150+60*e;p[k+2]=70+60*e;p[k+3]=255*e}}c.putImageData(im,0,0)}
 const elemez=()=>{let x=.3123,s=0;for(let i=0;i<6000;i++)x=r*x*(1-x);const x0=x;let u=0;for(let i=1;i<=64;i++){x=r*x*(1-x);if(Math.abs(x-x0)<1e-6){u=i;break}}x=x0;for(let i=0;i<4000;i++){s+=Math.log(Math.abs(r*(1-2*x))+1e-300);x=r*x*(1-x)}const l=s/4000;$('[data-u]').textContent=r<=1?'kihal':Math.abs(l)<.003?'a határon, lassan áll be':u===1?'állandó':u?u+' éves':l>0?'nincs, kaotikus':'nagyon hosszú';$('[data-l]').textContent=l<-5?'−∞ felé':sz(l,2)};
 const sor=()=>{o=[.1];for(let i=0;i<70;i++)o.push(r*o[i]*(1-o[i]));lat=NYUGI?70:0};
 const allit=(q,n='')=>{r=Math.max(1,Math.min(4,q));cr.value=r;$('[data-v=r]').textContent=sz(r,m>1?Math.min(8,3+m):3);chips.forEach(e=>e.classList.toggle('on',e.dataset.preset===n));elemez();sor()};
 const merul=k=>{m=Math.max(0,Math.min(MAXM,k));ab=ablak(m);if(NYUGI)nez=ab,ab=null;le.disabled=m>=MAXM;fel.disabled=!m;const q=DE**m;$('[data-n]').textContent=(q<100?sz(q,q<10&&m?1:0):Math.round(q).toLocaleString('hu-HU'))+'×';const w=ablak(m);if(m&&(r<w.a||r>w.b))allit(RV+.33*DE**-m);else $('[data-v=r]').textContent=sz(r,m>1?Math.min(8,3+m):3);ujra()};
 chips.forEach(e=>e.onclick=()=>{if(m)merul(0);allit(+e.dataset.preset,e.dataset.preset)});le.onclick=()=>merul(m+1);fel.onclick=()=>merul(m-1);cr.oninput=()=>{const q=+cr.value,w=ablak(m);if(m&&(q<w.a||q>w.b))merul(0);allit(q)};
 cv.style.cursor='crosshair';cv.addEventListener('pointerdown',e=>{if(!g)return;const q=cv.getBoundingClientRect(),a=(e.clientX-q.left)/q.width*g.w,b=(e.clientY-q.top)/q.height*g.h;if(a>g.W||b>g.H)return;allit(nez.a+(nez.b-nez.a)*a/g.W)});
 let festve=0;function rajz(t){const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round';const W=Math.round(w*.62),H=Math.round(h*.74);g={w,h,W,H};
  if(S.w!==W||S.h!==H){S.w=S.cv.width=W;S.h=S.cv.height=H;ujra()}
  if(ab){const v=.14;for(const q of['a','b','c','d'])nez[q]+=(ab[q]-nez[q])*v;if(Math.abs(nez.b-nez.a-(ab.b-ab.a))<.012*(ab.b-ab.a)){nez={...ab};ab=null;ujra()}else{ujra()}}
  if(gyujt(NYUGI?400:ab?9:7)&&(t-festve>90||S.kesz||ab)){fest();festve=t}
  const von=(q,z,l)=>{c.strokeStyle=z;c.lineWidth=l;c.beginPath();q.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.stroke()},pont=(a,b,q,z)=>{c.fillStyle=z;c.beginPath();c.arc(a,b,q,0,7);c.fill()},ir=(s,a,b,z='#b9c3dc',al='left')=>{c.textAlign=al;c.fillStyle=z;c.fillText(s,a,b)};
  c.drawImage(S.cv,0,0,W,H);c.font='italic 500 14px "EB Garamond",serif';const X=(r-nez.a)/(nez.b-nez.a)*W;if(X>=0&&X<=W){von([[X,0],[X,H]],'rgba(143,190,255,.85)',1.4)}ir('létszám',10,18);c.font='500 11px "JetBrains Mono",monospace';const n=m?Math.min(9,m+3):1;ir(sz(nez.a,n),8,H-8,'#8f9bb8');ir(sz(nez.b,n),W-8,H-8,'#8f9bb8','right');
  /* pókháló */
  const L=Math.min(w-W-24,H-34),x0=W+(w-W-L)/2,y0=(H+L)/2+4,PX=x=>x0+x*L,PY=y=>y0-y*L;c.strokeStyle='rgba(222,228,242,.25)';c.lineWidth=1;c.strokeRect(x0,y0-L,L,L);von([[PX(0),PY(0)],[PX(1),PY(1)]],'rgba(222,228,242,.45)',1);von([...Array(61)].map((_,i)=>[PX(i/60),PY(r*i/60*(1-i/60))]),'#ff6a50',2);
  const j=Math.floor(lat),q=[[PX(o[0]),PY(0)]];for(let i=0;i<j&&i<70;i++)q.push([PX(o[i]),PY(o[i+1])],[PX(o[i+1]),PY(o[i+1])]);c.globalAlpha=.5;von(q,'#ffc24a',1);c.globalAlpha=1;von(q.slice(-13),'#ffc24a',1.7);pont(...q.at(-1),4,'#fff0c8');c.font='italic 500 14px "EB Garamond",serif';ir('idén → jövőre',x0+L/2,y0-L-8,'#b9c3dc','center');
  von([[W,0],[W,H]],'rgba(222,228,242,.25)',1);von([[0,H],[w,H]],'rgba(222,228,242,.25)',1);const p=o.slice(0,j+1).map((v,i)=>[14+(w-28)*i/70,h-8-v*(h-H-20)]);von(p,'rgba(255,194,74,.55)',1.1);p.forEach(a=>pont(...a,2.3,'#ffc24a'));ir('létszám évről évre',w-10,H+16,'#b9c3dc','right')}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;lat=Math.min(70,lat+d*9);rajz(t)}
 allit(3.9,'3.9');requestAnimationFrame(kor)});
