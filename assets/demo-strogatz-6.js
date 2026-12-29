'use strict';
/* V. kötet, 6. fejezet: az ív vonzási tartományai. ẍ = x − x³ − p − bẋ, a teher a statikus határhoz (2/√27) mérve. */
KV.reg('strogatz-f',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),tp=$('[data-k=p]'),tb=$('[data-k=b]'),chips=[...gy.querySelectorAll('[data-preset]')];
 const NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,sz=(v,n=2)=>v.toFixed(n).replace('.',',').replace('-','−'),fog=(v,a,b)=>Math.max(a,Math.min(b,v)),PK=2/Math.sqrt(27),XM=2,VM=1.7,H=.05;
 const ELO={kis:[0,.15,-.78],nagy:[0,.15,-.84],gyenge:[0,.04,-1.3],nulla:[0,0,-.9],teher:[.5,.1,-.4],hirtelen:[.8,.02,null]};
 let P=0,B=.15,FX=[-1,0,1],EN=0,s=[1,0],nyom=[],tort=[],g=null,elozo=0,kesz=null,ido=0;
 const V=x=>x*x*x*x/4-x*x/2+P*x,E=(x,v)=>v*v/2+V(x);
 /* egy RK4-lépés; X és U a kimenet, hogy a sűrű számolás ne foglaljon memóriát */
 let X=0,U=0;const lep=(x,v,h)=>{const a=x-x*x*x-P-B*v,x2=x+h/2*v,v2=v+h/2*a,b=x2-x2*x2*x2-P-B*v2,x3=x+h/2*v2,v3=v+h/2*b,c=x3-x3*x3*x3-P-B*v3,x4=x+h*v3,v4=v+h*c,d=x4-x4*x4*x4-P-B*v4;X=x+h/6*(v+2*v2+2*v3+v4);U=v+h/6*(a+2*b+2*c+d)};
 /* a sors akkor dőlt el, amikor az energia a gát alá esik */
 const sors=(x,v)=>{if(FX.length<3)return-1;if(!B)return 0;for(let i=0;i<20000;i++){if(E(x,v)<EN)return x>FX[1]?1:-1;lep(x,v,H);x=X;v=U}return 0};
 const gyokok=()=>{const c=P/PK;if(c>=1)return[-2/Math.sqrt(3)*Math.cosh(Math.acosh(c)/3)];const f=Math.acos(-c)/3;return[0,1,2].map(k=>2/Math.sqrt(3)*Math.cos(f-2*Math.PI*k/3)).sort((a,b)=>a-b)};
 const kuszob=()=>{if(FX.length<3)return null;if(!B)return Math.sqrt(2*(EN-V(FX[2])));let a=0,c=4;for(let i=0;i<22;i++){const m=(a+c)/2;let x=FX[2],v=-m,at=false;for(let j=0;j<4000;j++){lep(x,v,.02);x=X;v=U;if(x<FX[1]){at=true;break}if(v>0)break}at?c=m:a=m}return c};
 /* fokozatosan finomodó színezés, képkockánként korlátozott idővel */
 const T={v:document.createElement('canvas'),bl:0,i:0,w:0,h:0};
 const ujra=()=>{T.bl=16;T.i=0};
 function szinez(ms){if(!B){if(T.w)T.v.getContext('2d').clearRect(0,0,T.w,T.h);return}const c=T.v.getContext('2d'),veg=performance.now()+ms;while(T.bl>=2){const nx=Math.ceil(T.w/T.bl),ny=Math.ceil(T.h/T.bl);while(T.i<nx*ny){const i=T.i%nx,j=T.i/nx|0,q=sors(((i+.5)*T.bl/T.w*2-1)*XM,(1-(j+.5)*T.bl/T.h*2)*VM);c.fillStyle=q>0?'#33250f':q<0?'#101d3b':'#0f121b';c.fillRect(i*T.bl,j*T.bl,T.bl,T.bl);T.i++;if((T.i&7)===0&&performance.now()>veg)return}T.bl/=2;T.i=0}}
 function kiir(){tp.value=P/PK;tb.value=B;$('[data-v=p]').textContent=sz(P/PK);$('[data-v=b]').textContent=sz(B);const k=kuszob();$('[data-kv]').textContent=k===null?'nincs mit kiütni':sz(k,3)}
 const itel=()=>{const q=sors(...s);$('[data-s]').textContent=q>0?'visszatér':q<0?'átpattan':E(...s)>EN?'oda-vissza pattog':s[0]>FX[1]?'fent leng tovább':'lent leng tovább'};
 function allit(p,b,n=''){P=p*PK;B=b;FX=gyokok();EN=FX.length<3?-1e9:V(FX[1]);chips.forEach(e=>e.classList.toggle('on',e.dataset.preset===n));kiir();ujra()}
 const indul=(x,v)=>{s=[x,v];nyom=[[x,v]];tort=[x];ido=0;itel();if(NYUGI)halad(30)};
 chips.forEach(e=>e.onclick=()=>{const[p,b,v]=ELO[e.dataset.preset];allit(p,b,e.dataset.preset);v===null?indul(1,0):indul(FX.at(-1),v)});
 tp.oninput=()=>{allit(+tp.value,B);itel();if(NYUGI)indul(...s)};tb.oninput=()=>{allit(P/PK,+tb.value);itel();if(NYUGI)indul(...s)};
 function halad(d){const n=Math.max(1,Math.ceil(d/.02));for(let i=n;i--;){lep(s[0],s[1],d/n);s=[X,U];ido+=d/n;if(ido>.05){ido=0;nyom.push(s);tort.push(s[0]);if(nyom.length>900)nyom.shift();if(tort.length>1100)tort.shift()}}}
 cv.style.cursor='crosshair';cv.addEventListener('pointerdown',e=>{if(!g)return;const r=cv.getBoundingClientRect(),a=(e.clientX-r.left)/r.width*g.w,b=(e.clientY-r.top)/r.height*g.h;if(a<g.W||b>g.H)return;indul(((a-g.W)/(g.w-g.W)*2-1)*XM,(1-b/g.H*2)*VM)});
 function rajz(){const u=KV.fit(cv),c=u.ctx,w=u.w,h=u.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round';const W=Math.round(w*.34),H=Math.round(h*.8),M=w-W;g={w,h,W,H};
  if(T.w!==M||T.h!==H){T.w=T.v.width=M;T.h=T.v.height=H;ujra()}szinez(NYUGI?60:7);
  const von=(p,z,l)=>{c.strokeStyle=z;c.lineWidth=l;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()},pont=(a,b,r,z)=>{c.fillStyle=z;c.beginPath();c.arc(a,b,r,0,7);c.fill()},ir=(t,a,b,z='#b9c3dc',al='left')=>{c.textAlign=al;c.fillStyle=z;c.fillText(t,a,b)};c.font='italic 500 14px "EB Garamond",serif';
  const AX=x=>W+(x/XM+1)/2*M,AY=v=>(1-v/VM)/2*H;
  c.save();c.beginPath();c.rect(W,0,M,H);c.clip();c.shadowBlur=0;c.drawImage(T.v,W,0,M,H);von([[W,H/2],[w,H/2]],'rgba(222,228,242,.28)',1);von([[AX(0),0],[AX(0),H]],'rgba(222,228,242,.28)',1);
  if(!B&&FX.length>2){for(const e of[EN,EN+.25,EN+.7,(V(FX[2])+EN)/2,(V(FX[0])+EN)/2])for(const j of[1,-1]){let q=[],el=-1;const fordulo=(a,b)=>{for(let n=0;n<30;n++){const m=(a+b)/2;V(m)>e?a=m:b=m}return[AX((a+b)/2),AY(0)]};for(let i=0;i<=200;i++){const x=(i/100-1)*XM,k=2*(e-V(x)),d=XM/100;if(k>=0){if(el<0&&i)q.push(fordulo(x-d,x));q.push([AX(x),AY(j*Math.sqrt(k))])}else if(el>=0&&i)q.push(fordulo(x,x-d));el=k;if((k<0||i===200)&&q.length){von(q,e===EN?'#ff6a50':'rgba(143,176,238,.45)',e===EN?1.8:1);q=[]}}}}
  if(nyom.length>1)von(nyom.map(q=>[AX(q[0]),AY(q[1])]),'#ffc24a',2);pont(AX(s[0]),AY(s[1]),5.5,'#fff0c8');
  FX.forEach((x,i)=>{const ny=FX.length>2&&i===1;c.beginPath();c.arc(AX(x),H/2,4.6,0,7);c.fillStyle=ny?'#0b0d15':'#ff6a50';c.fill();c.strokeStyle='#ff6a50';c.lineWidth=2;c.stroke()});
  ir('magasság',w-10,H/2+17,'#d5dcee','right');ir('sebesség',AX(0)+8,18,'#d5dcee');c.restore();
  /* az ív */
  const kx=W/2,ky=H*.52,f=Math.min(W*.42,150),m=Math.min(H*.2,f*.55),y=x=>ky-x*m;c.save();c.beginPath();c.rect(0,0,W,H);c.clip();for(const x of FX.length>2?[FX[0],FX[2]]:[FX[0]]){c.setLineDash([4,5]);von([[kx-f,ky],[kx,y(x)],[kx+f,ky]],'rgba(185,195,220,.35)',1.3);c.setLineDash([])}
  von([[kx-f,ky],[kx,y(s[0])],[kx+f,ky]],'#ffc24a',4);pont(kx-f,ky,4,'#dee4f2');pont(kx+f,ky,4,'#dee4f2');pont(kx,y(s[0]),9,'#fff0c8');if(P>0){const l=18+P/PK*30,t=y(s[0])-13;von([[kx,t-l],[kx,t]],'#ff6a50',2.4);von([[kx-5,t-7],[kx,t],[kx+5,t-7]],'#ff6a50',2.4)}ir(s[0]>(FX[1]??0)?'fent':'lent',12,H-12);c.restore();
  von([[W,0],[W,H]],'rgba(222,228,242,.25)',1);von([[0,H],[w,H]],'rgba(222,228,242,.25)',1);const o=(H+h)/2,q=(h-H)/2-5;von([[10,o],[w-10,o]],'rgba(222,228,242,.22)',1);if(tort.length>1)von(tort.map((v,i)=>[12+(w-24)*i/1100,o-fog(v/1.6,-1,1)*q]),'#ffc24a',1.8);ir('magasság az időben',w-10,H+17,'#b9c3dc','right')}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;if(!NYUGI)halad(d*2.2);rajz()}
 allit(...ELO.kis.slice(0,2),'kis');indul(1,-.78);requestAnimationFrame(kor)});
