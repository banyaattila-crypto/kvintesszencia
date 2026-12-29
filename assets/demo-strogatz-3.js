'use strict';
/* V. kötet, 3. fejezet: terhelt szerkezet és élő bifurkációs diagram. */
KV.reg('strogatz-c',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),tp=$('[data-k=p]'),tq=$('[data-k=q]'),chips=[...gy.querySelectorAll('[data-preset]')],lok=$('[data-lok]'),aut=$('[data-auto]');
 const NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,FOK=Math.PI/180,sz=(v,n=2)=>v.toFixed(n).replace('.',',').replace('-','−');
 const MOD={rud:{iv:0,p:.6,q:0},ferde:{iv:0,p:.4,q:2},iv:{iv:1,p:0,q:1}};
 let m='rud',S={p:.6,q:0},x=.02,nyom=[],agak=[],stab=0,auto=0,t=0,elozo=0;
 const iv=()=>MOD[m].iv,f=x=>iv()?S.q*x-x*x*x-S.p:S.p*Math.sin(x)-(x-S.q*FOK),df=x=>iv()?S.q-3*x*x:S.p*Math.cos(x)-1;
 const TART=()=>iv()?[-.6,.6,1.35]:[0,2,2.2];
 function rajzolAgak(){agak=[];const[a,b,M]=TART(),tolt=p=>{let sor=[];for(const q of p){const be=q[0]>=a-.02&&q[0]<=b+.02;if(!be||(sor.length&&sor.at(-1)[2]!==q[2])){if(sor.length&&be)sor.push(q);if(sor.length>1)agak.push(sor);sor=be?[q]:[]}else sor.push(q)}if(sor.length>1)agak.push(sor)};
  const N=700;
  if(iv())tolt([...Array(N+1)].map((_,i)=>{const x=-M+2*M*i/N;return[S.q*x-x*x*x,x,3*x*x>S.q]}));
  else{const d=S.q*FOK;for(const j of[1,-1]){const p=[];for(let i=1;i<=N;i++){const x=j*M*i/N;const l=(x-d)/Math.sin(x);if(l<0)continue;p.push([l,x,l*Math.cos(x)<1])}tolt(p)}if(!d)tolt([...Array(41)].map((_,i)=>[i/20,0,i/20<=1]))}}
 function gyokok(){const[, ,M]=TART(),N=800;let n=0,e=f(-M-.4);for(let i=1;i<=N;i++){const u=f(-M-.4+(2*M+.8)*i/N);if(e>0&&u<=0)n++;e=u}stab=n}
 function kiir(){tp.value=S.p;$('[data-v=p]').textContent=sz(S.p);$('[data-v=q]').textContent=iv()?sz(S.q):sz(S.q,1)+'°'}
 function mutat(){$('[data-x]').textContent=iv()?sz(x):sz(Math.round(x/FOK)||0,0)+'°';$('[data-n]').textContent=stab;const d=df(x),v=Math.abs(f(x));$('[data-tau]').textContent=v>.02?'mozog':d>=-.01?'nagyon nagy':sz(1/-d,1)}
 function valaszt(n){m=n;const o=MOD[n];[tp.min,tp.max]=o.iv?[-.6,.6]:[0,2];[tq.min,tq.max,tq.step]=o.iv?[-.2,1.3,.05]:[0,10,.1];S={p:o.p,q:o.q};tq.value=o.q;$('[data-nev]').textContent=o.iv?'ívmagasság':'ferdeség';x=o.iv?1:o.q*FOK+.0005*(Math.random()-.5);nyom=[];chips.forEach(c=>c.classList.toggle('on',c.dataset.preset===n));rajzolAgak();gyokok();kiir();mutat();automata(0)}
 function automata(v){auto=v;aut.classList.toggle('on',!!v);aut.setAttribute('aria-pressed',!!v)}
 chips.forEach(c=>c.onclick=()=>valaszt(c.dataset.preset));
 tp.oninput=()=>{S.p=+tp.value;automata(0);gyokok();kiir();if(NYUGI)halad(30)};tq.oninput=()=>{S.q=+tq.value;nyom=[];rajzolAgak();gyokok();kiir();if(NYUGI)halad(30)};
 aut.onclick=()=>automata(auto?0:1);lok.onclick=()=>{const M=TART()[2],j=Math.abs(x)<.05?(Math.random()<.5?1:-1):-Math.sign(x);x=Math.max(-M,Math.min(M,iv()?-x*1.05:Math.abs(x)<.35?x+j*.7:-x));if(NYUGI)halad(30)};
 function halad(d){const[a,b]=TART();if(auto){S.p+=auto*d*(b-a)*.015;if(S.p>=b){S.p=b;auto=-1}else if(S.p<=a){S.p=a;auto=1}gyokok();kiir()}for(let i=Math.ceil(d/.02),h=d/i;i--;){const k=f(x),k2=f(x+h*k/2);x+=h*k2;if(!iv()&&S.q===0)x+=(Math.random()-.5)*4e-4}t+=d;nyom.push([S.p,x]);if(nyom.length>4200)nyom.shift()}
 function rajz(){const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';
  const W=w*.4,[a,b,M]=TART(),X=p=>W+22+(w-W-40)*(p-a)/(b-a),Y=v=>h/2-v*(h/2-18)/M;
  /* szerkezet */
  const pont=(x,y,r,s)=>{c.fillStyle=s;c.beginPath();c.arc(x,y,r,0,7);c.fill()},von=(p,s,l)=>{c.strokeStyle=s;c.lineWidth=l;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()};
  const nyil=(x,y,e)=>{if(Math.abs(e)<2)return;const j=Math.sign(e);von([[x,y-e],[x,y-6*j]],'#ff6a50',2+Math.abs(e)/22);c.fillStyle='#ff6a50';c.beginPath();c.moveTo(x,y);c.lineTo(x-6,y-11*j);c.lineTo(x+6,y-11*j);c.fill()};
  c.strokeStyle='rgba(222,228,242,.2)';c.lineWidth=1;c.beginPath();c.moveTo(W,0);c.lineTo(W,h);c.stroke();
  if(iv()){const a1=W*.4,H=Math.min(h*.2,W*.24),y0=h*.52,cx=W/2,cs=y0-x*H,T=S.p*Math.min(h*.36,120);
   c.setLineDash([3,5]);const r=Math.sqrt(Math.max(0,S.q));for(const j of[1,-1])von([[cx-a1,y0],[cx,y0-j*r*H],[cx+a1,y0]],'rgba(160,185,235,.35)',1.2);c.setLineDash([]);
   const fesz=Math.min(1,Math.abs(S.q-x*x)*1.2),s=`rgb(${242+13*fesz|0} ${175-85*fesz|0} ${70+5*fesz|0})`;von([[cx-a1,y0],[cx,cs],[cx+a1,y0]],s,5);for(const j of[1,-1]){pont(cx+j*a1,y0,5,'#f6f1e7');von([[cx+j*a1-12,y0+10],[cx+j*a1+12,y0+10]],'#b9c3dc',2)}pont(cx,cs,5.5,'#fff0c8');nyil(cx,cs-(T>0?9:-9),T)}
  else{const L=Math.min(h*.5,W*.42),cx=W/2,y0=h*.8,px=cx+L*Math.sin(x),py=y0-L*Math.cos(x);
   c.setLineDash([3,5]);von([[cx,y0],[cx,y0-L*1.12]],'rgba(160,185,235,.4)',1.2);c.setLineDash([]);
   von([[cx-26,y0+11],[cx+26,y0+11]],'#b9c3dc',2.5);const n=[];for(let i=0;i<=70;i++){const u=i/70,an=-Math.PI/2+u*(Math.PI*4+x*.9),r=5+u*13;n.push([cx+r*Math.cos(an),y0+r*Math.sin(an)])}von(n,'#ff6a50',1.8);
   von([[cx,y0],[px,py]],'#f2a02e',7);pont(cx,y0,5,'#f6f1e7');pont(px,py,6,'#fff0c8');nyil(px,py-9,S.p*Math.min(h*.13,48)+6*(S.p>0))}
  /* diagram */
  c.strokeStyle='rgba(150,168,210,.16)';c.lineWidth=1;c.beginPath();for(let i=0;i<=4;i++){const u=X(a+(b-a)*i/4);c.moveTo(u,10);c.lineTo(u,h-10)}c.stroke();von([[X(a),Y(0)],[X(b),Y(0)]],'rgba(222,228,242,.3)',1);
  for(const q of agak){c.setLineDash(q[1][2]?[]:[5,6]);von(q.map(v=>[X(v[0]),Y(v[1])]),q[1][2]?'#7fb2ff':'rgba(190,205,240,.7)',q[1][2]?2.6:1.5)}c.setLineDash([]);
  if(nyom.length>1){c.globalAlpha=.75;von(nyom.map(v=>[X(v[0]),Y(v[1])]),'#ffb84a',2);c.globalAlpha=1}
  c.setLineDash([2,6]);von([[X(S.p),10],[X(S.p),h-10]],'rgba(255,106,80,.6)',1);c.setLineDash([]);pont(X(S.p),Y(x),6.5,'#fff0c8');
  c.font='500 12px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='center';for(const u of iv()?[-.4,0,.4]:[0,1,2])c.fillText(sz(u,iv()&&u?1:0),X(u),h-6);c.font='italic 500 15px "EB Garamond",serif';c.textAlign='right';c.fillText('teher',w-14,Y(0)-7);c.textAlign='left';c.fillText(iv()?'magasság':'dőlés',W+12,20)}
 function kor(u){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(u-elozo)/1000):0;elozo=u;if(!NYUGI||auto)halad(d*(auto?2.2:2.6));mutat();rajz()}
 valaszt('rud');requestAnimationFrame(kor)});
