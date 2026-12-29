'use strict';
/* V. kötet, 2. fejezet: húzható sebességgörbe, áramló pontok az egyenesen, alattuk a potenciál. */
KV.reg('strogatz-b',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),chips=[...gy.querySelectorAll('.chip')],be=$('[data-k=c]'),te=$('[data-k=s]');
 const NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,XM=3,FM=2,M=9,HX=[...Array(M)].map((_,i)=>-XM+2*XM*i/(M-1)),G=600;
 const ELO={ket:x=>.6*x-.1407*x*x*x,egy:x=>-.62*x,to:x=>-.115*(x+2.4)*(x+1.2)*(x-2),fel:x=>.26*x*x,nincs:x=>.32+.2*x*x*.8};
 const sz=(v,n=2)=>v.toFixed(n).replace('.',',').replace('-','−'),fog=(v,a,b)=>Math.max(a,Math.min(b,v));
 let y=HX.map(ELO.ket),c2=[],fx=[],V=[],vlo=0,vhi=1,g=null,huz=-1,fole=-1,elozo=0;const S={c:0,s:1};
 /* természetes köbös spline a fogantyúkon át */
 const spline=()=>{const h=HX[1]-HX[0],n=M-1,a=Array(M).fill(0),d=Array(M).fill(0);c2=Array(M).fill(0);for(let i=1;i<n;i++){const r=6*(y[i+1]-2*y[i]+y[i-1])/h/h,p=4-a[i-1];a[i]=1/p;d[i]=(r-d[i-1])/p}for(let i=n-1;i>0;i--)c2[i]=d[i]-a[i]*c2[i+1]};
 const f=x=>{const h=HX[1]-HX[0],xx=fog(x,-XM,XM),i=Math.min(M-2,Math.max(0,Math.floor((xx+XM)/h))),b=(xx-HX[i])/h,a=1-b;return a*y[i]+b*y[i+1]+((a*a*a-a)*c2[i]+(b*b*b-b)*c2[i+1])*h*h/6+S.c};
 const df=x=>(f(x+1e-4)-f(x-1e-4))/2e-4;
 function szamol(){spline();fx=[];const X=i=>-XM+2*XM*i/G;let e=f(-XM);V=[0];
  for(let i=1;i<=G;i++){const u=f(X(i));V.push(V[i-1]-(u+e)/2*2*XM/G);
   if(e===0&&i===1)fx.push({x:-XM,t:u<0?'be':'ki'});
   else if(e*u<0||u===0){let a=X(i-1),b=X(i);if(u!==0)for(let k=0;k<40;k++){const m=(a+b)/2;f(m)*e>0?a=m:b=m}else a=b;const bal=f(a-.012),jobb=f(a+.012);fx.push({x:a,t:bal>0&&jobb<0?'be':bal<0&&jobb>0?'ki':'fel'});if(u===0){e=jobb;continue}}
   else if(i<G){const w=f(X(i+1));if(Math.abs(u)<2e-3&&Math.abs(u)<=Math.abs(e)&&Math.abs(u)<=Math.abs(w)&&u*w>0)fx.push({x:X(i),t:u>0?'fel':'felb'})}
   e=u}
  fx=fx.filter((q,i)=>!i||q.x-fx[i-1].x>.02);vlo=Math.min(...V);vhi=Math.max(...V);
  const B=fx.filter(q=>q.t==='be'),K=fx.filter(q=>q.t!=='be');$('[data-be]').textContent=B.length?B.map(q=>sz(q.x)).join('; '):'nincs';$('[data-ki]').textContent=K.length?K.map(q=>sz(q.x)+(q.t==='ki'?'':' (félig)')).join('; '):'nincs';
  const m=B.map(q=>Math.abs(df(q.x)));$('[data-tau]').textContent=B.length?(Math.min(...m)<.02?'nagyon nagy':sz(1/Math.min(...m))):'—'}
 const kiir=()=>{be.value=S.c;te.value=S.s;$('[data-v=c]').textContent=sz(S.c);$('[data-v=s]').textContent=sz(S.s,1)};
 const jel=n=>chips.forEach(c=>c.classList.toggle('on',c.dataset.preset===n));
 chips.forEach(c=>c.onclick=()=>{y=HX.map(x=>fog(ELO[c.dataset.preset](x),-FM,FM));S.c=0;jel(c.dataset.preset);kiir();szamol();szor()});
 be.oninput=()=>{S.c=+be.value;kiir();szamol()};te.oninput=()=>{S.s=+te.value;kiir()};
 /* pontok */
 const N=KV.isMobile()?110:220,uj=()=>({x:(Math.random()*2-1)*XM,k:Math.random()*320|0,j:Math.random()*2-1,p:[]});let por=[];const szor=()=>{por=[...Array(N)].map(uj)};
 const lep=dt=>{for(let i=0;i<por.length;i++){const q=por[i];q.p.push(q.x);if(q.p.length>14)q.p.shift();const a=f(q.x),b=f(q.x+a*dt/2),c=f(q.x+b*dt/2),d=f(q.x+c*dt);q.x+=dt/6*(a+2*b+2*c+d);if(++q.k>420||Math.abs(q.x)>XM+.1)por[i]={...uj(),k:0}}};
 /* húzás */
 const hol=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*g.w,(e.clientY-r.top)/r.height*g.h]};
 const melyik=(px,py)=>{let j=-1,m=26;HX.forEach((x,i)=>{const d=Math.hypot(g.X(x)-px,g.F(f(x))-py);if(d<m){m=d;j=i}});return j};
 cv.style.touchAction='none';
 cv.addEventListener('pointerdown',e=>{if(!g)return;huz=melyik(...hol(e));if(huz>=0){cv.setPointerCapture(e.pointerId);e.preventDefault();jel('')}});
 cv.addEventListener('pointermove',e=>{if(!g)return;const[px,py]=hol(e);if(huz>=0){y[huz]=fog((g.y0-py)/g.m-S.c,-FM-1,FM+1);szamol()}else fole=melyik(px,py);cv.style.cursor=huz>=0?'grabbing':fole>=0?'grab':'default'});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>huz=-1);
 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);
  const H1=h*.6,y0=H1/2+4,m=(H1/2-12)/FM,X=x=>w/2+x*(w/2-14)/XM,F=v=>y0-fog(v,-FM*1.05,FM*1.05)*m,L=h*.69,T0=h*.77,T1=h-12;g={w,h,X,F,y0,m};
  c.lineJoin=c.lineCap='round';const xs=[...Array(161)].map((_,i)=>-XM+2*XM*i/160);
  c.strokeStyle='rgba(150,168,210,.14)';c.lineWidth=1;c.beginPath();for(let i=-3;i<=3;i++){c.moveTo(X(i),6);c.lineTo(X(i),h-6)}c.stroke();
  /* a terület előjel szerint */
  for(const[e,s]of[[1,'rgba(255,184,70,.16)'],[-1,'rgba(110,165,255,.17)']]){c.fillStyle=s;c.beginPath();c.moveTo(X(-XM),y0);xs.forEach(x=>{const v=f(x);c.lineTo(X(x),v*e>0?F(v):y0)});c.lineTo(X(XM),y0);c.fill()}
  c.strokeStyle='rgba(222,228,242,.5)';c.beginPath();c.moveTo(X(-XM),y0);c.lineTo(X(XM),y0);c.stroke();
  c.strokeStyle='#f2a02e';c.lineWidth=2.6;c.beginPath();xs.forEach((x,i)=>i?c.lineTo(X(x),F(f(x))):c.moveTo(X(x),F(f(x))));c.stroke();
  HX.forEach((x,i)=>{c.beginPath();c.arc(X(x),F(f(x)),i===huz||i===fole?8.5:6.5,0,7);c.fillStyle='#11141f';c.fill();c.strokeStyle='#ffe2a8';c.lineWidth=2;c.stroke()});
  /* az egyenes: áramló pontok */
  c.strokeStyle='rgba(222,228,242,.35)';c.lineWidth=1;c.beginPath();c.moveTo(X(-XM),L);c.lineTo(X(XM),L);c.stroke();
  const sav=h*.032;for(const e of[1,-1]){c.strokeStyle=e>0?'#ffb84a':'#7fb2ff';c.globalAlpha=.85;c.lineWidth=2.1;c.beginPath();for(const q of por){if((f(q.x)>=0?1:-1)!==e||!q.p.length)continue;const Y=L+q.j*sav;c.moveTo(X(q.p[0]),Y);c.lineTo(X(q.x)+.1,Y)}c.stroke()}c.globalAlpha=1;
  /* a táj */
  const E=Math.max(.35,vhi-vlo),P=x=>{const t=fog((x+XM)/(2*XM)*G,0,G-1e-6),i=t|0;return V[i]+(V[i+1]-V[i])*(t-i)},Q=v=>T1-(v-vlo)/E*(T1-T0);
  c.fillStyle='rgba(70,92,150,.34)';c.beginPath();c.moveTo(X(-XM),h);xs.forEach(x=>c.lineTo(X(x),Q(P(x))));c.lineTo(X(XM),h);c.fill();
  c.strokeStyle='#9fb4e6';c.lineWidth=2;c.beginPath();xs.forEach((x,i)=>i?c.lineTo(X(x),Q(P(x))):c.moveTo(X(x),Q(P(x))));c.stroke();
  c.fillStyle='#ffd98a';for(let i=0;i<por.length;i+=5){const x=fog(por[i].x,-XM,XM);c.beginPath();c.arc(X(x),Q(P(x))-3.5,2.6,0,7);c.fill()}
  /* fixpontok mindhárom képen */
  for(const q of fx){const a=X(q.x);c.strokeStyle='rgba(255,106,80,.45)';c.lineWidth=1;c.setLineDash([2,5]);c.beginPath();c.moveTo(a,y0);c.lineTo(a,Q(P(q.x)));c.stroke();c.setLineDash([]);
   for(const b of[y0,L]){c.beginPath();c.arc(a,b,5.6,0,7);c.fillStyle=q.t==='be'?'#ff6a50':'#0b0d15';c.fill();c.strokeStyle='#ff6a50';c.lineWidth=2;c.stroke();if(q.t[0]==='f'){c.beginPath();c.arc(a,b,5.6,Math.PI/2,Math.PI*1.5,q.t==='felb');c.fillStyle='#ff6a50';c.fill()}}}
  c.font='italic 500 15px "EB Garamond",serif';c.fillStyle='#b9c3dc';c.textAlign='center';c.fillText('sebesség',w/2,20);c.textAlign='left';c.fillText('az egyenes',12,L-sav-7);c.textAlign='right';c.fillText('táj',w-12,h-10)}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;if(!NYUGI)lep(d*S.s);rajz()}
 kiir();szamol();szor();if(NYUGI)for(let i=0;i<14;i++)lep(.04);requestAnimationFrame(kor)});
