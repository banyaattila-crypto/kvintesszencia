'use strict';
/* V. kötet, 5. fejezet: nyom–determináns térkép és élő fázissík. Mátrix: [[0,1],[−Δ,τ]], τ = −c. */
KV.reg('strogatz-e',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),td=$('[data-k=d]'),tc=$('[data-k=c]'),chips=[...gy.querySelectorAll('[data-preset]')];
 const NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,sz=(v,n=2)=>v.toFixed(n).replace('.',',').replace('-','−'),fog=(v,a,b)=>Math.max(a,Math.min(b,v));
 const ELO={spiral:[2,.3],centrum:[2,0],krit:[2.25,3],tul:[1,3.6],nyereg:[-1,.3],beleng:[2,-.25]},R=2.4;
 let S={d:2,c:.3},x=[1.8,0],nyom=[],tort=[],ido=0,var_=0,g=null,huz=false,elozo=0;
 const f=(a,b)=>[b,-S.d*a-S.c*b];
 /* pontos lépés helyett RK4, kis lépésközzel */
 const lep=(q,h)=>{const[a,b]=q,k=f(a,b),l=f(a+h/2*k[0],b+h/2*k[1]),m=f(a+h/2*l[0],b+h/2*l[1]),n=f(a+h*m[0],b+h*m[1]);return[a+h/6*(k[0]+2*l[0]+2*m[0]+n[0]),b+h/6*(k[1]+2*l[1]+2*m[1]+n[1])]};
 const gyok=()=>{const t=-S.c,D=t*t-4*S.d;return D>=0?{v:[(t+Math.sqrt(D))/2,(t-Math.sqrt(D))/2]}:{k:[t/2,Math.sqrt(-D)/2]}};
 const tipus=()=>{const t=-S.c,D=t*t-4*S.d;if(Math.abs(S.d)<.026)return'elfogyott a merevség';if(S.d<0)return'nyereg';if(Math.abs(t)<.026)return'centrum';const e=t<0?'stabil ':'instabil ';return Math.abs(D)<.12?e+'elfajult csomó':e+(D<0?'spirál':'csomó')};
 const indul=(a=1.8,b=0)=>{x=[a,b];nyom=[];tort=[];ido=0;var_=0;if(NYUGI)halad(16)};
 function kiir(){td.value=S.d;tc.value=S.c;$('[data-v=d]').textContent=sz(S.d);$('[data-v=c]').textContent=sz(S.c);$('[data-tip]').textContent=tipus();const l=gyok();$('[data-l]').textContent=l.v?sz(l.v[0])+'; '+sz(l.v[1]):sz(l.k[0])+' ± '+sz(l.k[1])+'i';$('[data-z]').textContent=S.d>.026?sz(S.c/2/Math.sqrt(S.d)):'—'}
 const allit=(d,c,n='')=>{S={d:fog(d,-2,4),c:fog(c,-4,4)};chips.forEach(e=>e.classList.toggle('on',e.dataset.preset===n));kiir()};
 chips.forEach(e=>e.onclick=()=>{allit(...ELO[e.dataset.preset],e.dataset.preset);e.dataset.preset==='nyereg'?indul(.06,0):e.dataset.preset==='beleng'?indul(.25,0):indul()});
 td.oninput=()=>{allit(+td.value,S.c);if(NYUGI)indul()};tc.oninput=()=>{allit(S.d,+tc.value);if(NYUGI)indul()};
 const N=KV.isMobile()?200:460,uj=()=>({q:[(Math.random()*2-1)*R*1.5,(Math.random()*2-1)*R],k:Math.random()*130|0,p:[]});let por=[...Array(N)].map(uj);
 const sodor=()=>{for(let i=0;i<por.length;i++){const s=por[i];s.p.push(...s.q);if(s.p.length>18)s.p.splice(0,2);s.q=lep(s.q,.022);if(++s.k>150||Math.abs(s.q[0])>R*1.8||Math.abs(s.q[1])>R*1.3)por[i]={...uj(),k:0}}};
 function halad(d){const n=Math.max(1,Math.ceil(d/.01));for(let i=n;i--;){x=lep(x,d/n);ido+=d/n;if(ido>.03){ido=0;nyom.push(x);tort.push(x[0]);if(nyom.length>700)nyom.shift();if(tort.length>520)tort.shift()}if(Math.hypot(...x)>R*2.2){if(NYUGI)return;var_+=d/n;if(var_>1.2)return indul(S.d<0?(Math.random()<.5?-.06:.06):.2);x=nyom.at(-1)||x;return}}if(!NYUGI&&Math.hypot(...x)<.012){var_+=d;if(var_>1.4)indul(S.d<0?.06:1.8)}}
 const hol=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*g.w,(e.clientY-r.top)/r.height*g.h]};
 cv.style.touchAction='none';cv.style.cursor='crosshair';
 cv.addEventListener('pointerdown',e=>{if(!g)return;const[a,b]=hol(e);if(b>g.H)return;e.preventDefault();if(a<g.W){huz=true;cv.setPointerCapture(e.pointerId);mozdit(a,b)}else indul((a-g.cx)/g.k,(g.cy-b)/g.k)});
 const mozdit=(a,b)=>{const r=v=>Math.round(v*20)/20;let c=r(-(g.ty0-b)/g.tk);if(Math.abs(c)<.08)c=0;allit(r((a-g.tx0)/g.tm),c)};
 cv.addEventListener('pointermove',e=>{if(huz&&g)mozdit(...hol(e))});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{if(huz&&NYUGI)indul();huz=false});
 function rajz(){const u=KV.fit(cv),c=u.ctx,w=u.w,h=u.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round';const W=w*.38,H=h*.8;
  const von=(p,s,l)=>{c.strokeStyle=s;c.lineWidth=l;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()},pont=(a,b,r,s)=>{c.fillStyle=s;c.beginPath();c.arc(a,b,r,0,7);c.fill()},ir=(t,a,b,s='#b9c3dc',al='center')=>{c.textAlign=al;c.fillStyle=s;c.fillText(t,a,b)};
  /* térkép: x = Δ, y = τ */
  const tm=(W-20)/6.3,tx0=10+tm*2.1,ty0=H/2,tk=(H-24)/8.4,TX=d=>tx0+d*tm,TY=t=>ty0-t*tk;
  c.font='italic 500 14px "EB Garamond",serif';c.save();c.beginPath();c.rect(0,0,W,H);c.clip();c.fillStyle='rgba(255,106,80,.09)';c.fillRect(0,0,tx0,H);c.fillRect(tx0,0,W,ty0);c.fillStyle='rgba(90,140,230,.10)';c.fillRect(tx0,ty0,W,H);
  const par=[...Array(61)].map((_,i)=>{const t=-4.4+8.8*i/60;return[TX(t*t/4),TY(t)]});c.fillStyle='rgba(255,194,74,.12)';c.beginPath();par.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.lineTo(W+60,TY(4.4));c.lineTo(W+60,TY(-4.4));c.fill();von(par,'#ffb84a',1.6);
  von([[0,ty0],[W,ty0]],'rgba(222,228,242,.4)',1);von([[tx0,0],[tx0,H]],'rgba(222,228,242,.4)',1);
  ir('nyereg',tx0/2,ty0-10);ir('leng',TX(2.6),TY(-1.3));ir('belengés',TX(2.6),TY(1.5));ir('nem leng',TX(1.15),TY(-3.5));ir('merevség',W-6,ty0+15,'#8f9bb8','right');
  const px=TX(S.d),py=TY(-S.c);c.strokeStyle='rgba(255,240,200,.5)';c.lineWidth=1.5;c.beginPath();c.arc(px,py,huz?15:12,0,7);c.stroke();pont(px,py,6.5,'#fff0c8');c.restore();
  /* fázissík */
  const cx=W+(w-W)/2,cy=H/2,k=Math.min((w-W)/2/(R*1.25),(H/2-6)/R),X=a=>cx+a*k,Y=b=>cy-b*k;g={w,h,W,H,tx0,ty0,tm,tk,cx,cy,k};
  c.save();c.beginPath();c.rect(W,0,w-W,H);c.clip();von([[W,cy],[w,cy]],'rgba(222,228,242,.28)',1);von([[cx,0],[cx,H]],'rgba(222,228,242,.28)',1);
  for(const e of[0,1]){c.strokeStyle='#8fb0ee';c.globalAlpha=e?.55:.2;c.lineWidth=e?1.4:1;c.beginPath();for(const s of por){const p=s.p,m=p.length,a=e?Math.max(0,m-8):0;if(m<4)continue;c.moveTo(X(p[a]),Y(p[a+1]));for(let i=a+2;i<m;i+=2)c.lineTo(X(p[i]),Y(p[i+1]))}c.stroke()}c.globalAlpha=1;
  const l=gyok();if(l.v)l.v.forEach(v=>{const m=9/Math.hypot(1,v);von([[X(-m),Y(-m*v)],[X(m),Y(m*v)]],v>0?'#ff6a50':'#e8ecf7',v>0?2:1.5)});
  if(nyom.length>1)von(nyom.map(q=>[X(q[0]),Y(q[1])]),'#f2a02e',2.6);pont(X(x[0]),Y(x[1]),5.5,'#fff0c8');
  c.beginPath();c.arc(cx,cy,4.6,0,7);c.fillStyle=S.d>0&&S.c>=0?'#ff6a50':'#0b0d15';c.fill();c.strokeStyle='#ff6a50';c.lineWidth=2;c.stroke();ir('kitérés',w-10,cy+16,'#b9c3dc','right');ir('sebesség',cx+8,18,'#b9c3dc','left');c.restore();
  von([[W,0],[W,H]],'rgba(222,228,242,.25)',1);von([[0,H],[w,H]],'rgba(222,228,242,.25)',1);
  /* idősor */
  const m=(H+h)/2,q=(h-H)/2-5;von([[10,m],[w-10,m]],'rgba(222,228,242,.22)',1);if(tort.length>1)von(tort.map((v,i)=>[12+(w-24)*i/520,m-fog(v/R,-1,1)*q]),'#f2a02e',2);ir('kitérés az időben',w-10,H+17,'#b9c3dc','right')}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;if(!NYUGI){halad(d*1.5);sodor()}rajz()}
 if(NYUGI)for(let i=0;i<9;i++)sodor();allit(...ELO.spiral,'spiral');indul();requestAnimationFrame(kor)});
