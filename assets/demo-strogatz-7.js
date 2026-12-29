'use strict';
/* V. kötet, 7. fejezet: tapadva csúszás. Csúszás: ẍ = −x − 2ζẋ + sgn(S−ẋ)φ(S−ẋ); tapadás külön állapot. */
KV.reg('strogatz-g',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),chips=[...gy.querySelectorAll('[data-preset]')],NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sz=(v,n=2)=>v.toFixed(n).replace('.',',').replace('-','−'),fog=(v,a,b)=>Math.max(a,Math.min(b,v)),C=.5,DT=.05;let YB=.75,XA=-.11,XB=1.31;
 const ELO={nyik:[.15,.05,.6],gyors:[.7,.05,.6],ket:[1.3,.05,.6],olaj:[.4,.05,.95]};
 let S=.15,Z=.05,Q=.6,x=.9,v=0,tapad=false,ut=0,p=[],ido=0,g=null,elozo=0;
 const fi=w=>Q+(1-Q)*Math.exp(-Math.abs(w)/C);
 const lep=h=>{ut+=S*h;if(tapad){x+=S*h;v=S;if(Math.abs(x+2*Z*S)>1){tapad=false;v=S-Math.sign(x)*1e-7}return}
  const s=Math.sign(S-v)||1,f=(a,b)=>-a-2*Z*b+s*fi(S-b),a=f(x,v),v2=v+h/2*a,b=f(x+h/2*v,v2),v3=v+h/2*b,c=f(x+h/2*v2,v3),v4=v+h*c,d=f(x+h*v3,v4),X=x+h/6*(v+2*v2+2*v3+v4),U=v+h/6*(a+2*b+2*c+d);x=X;if((S-U)*s<=0&&Math.abs(X+2*Z*S)<=1){tapad=true;v=S}else v=U};
 const halad=d=>{const n=Math.max(1,Math.ceil(d/.005));for(let i=n;i--;){lep(d/n);ido+=d/n;if(ido>=DT){ido-=DT;p.push([x,v,tapad]);if(p.length>1400)p.shift()}}};
 const hatar=()=>{const q=(1-Q)/C;return Z<=0?(Q<1?Infinity:0):q<=2*Z+1e-9?0:C*Math.log(q/2/Z)};
 function kiir(){for(const[k,w]of[['s',S],['z',Z],['k',Q]]){$(`[data-k=${k}]`).value=w;$(`[data-v=${k}]`).textContent=sz(w)}const h=hatar();$('[data-h]').textContent=h===Infinity?'nincs, mindig instabil':h?sz(h):'nincs, mindig stabil'}
 const jelol=n=>chips.forEach(e=>e.classList.toggle('on',e.dataset.preset===n));
 const indul=(a,b)=>{x=a;v=b;tapad=Math.abs(b-S)<1e-6&&Math.abs(a+2*Z*S)<=1;p=[[x,v,tapad]];ido=0;if(NYUGI)halad(60)};
 const kis=()=>indul(fi(S)+.05,0),nagy=()=>indul(1-2*Z*S-.02,S);
 chips.forEach(e=>e.onclick=()=>{[S,Z,Q]=ELO[e.dataset.preset];jelol(e.dataset.preset);kiir();e.dataset.preset==='olaj'?nagy():kis()});
 gy.querySelectorAll('[data-lok]').forEach(e=>e.onclick=()=>e.dataset.lok==='kis'?kis():nagy());
 for(const k of['s','z','k'])$(`[data-k=${k}]`).oninput=e=>{const w=+e.target.value;if(k==='s'){S=w;tapad=false;v=Math.min(v,S-1e-7)}else if(k==='z')Z=w;else Q=w;jelol('');kiir();if(NYUGI)kis()};
 cv.style.cursor='crosshair';cv.addEventListener('pointerdown',e=>{if(!g)return;const r=cv.getBoundingClientRect(),a=(e.clientX-r.left)/r.width*g.w,b=(e.clientY-r.top)/r.height*g.h;if(a<g.W||b>g.H)return;indul(XA+(a-g.W)/(g.w-g.W)*(XB-XA),(1-2*b/g.H)*YB)});
 let mikor=0;function allapot(t){if(t-mikor<250)return;mikor=t;const u=p.slice(-300);let a=1e9,b=-1e9,n=0;for(const q of u){a=Math.min(a,q[0]);b=Math.max(b,q[0]);n+=q[2]}const k=(b-a)/2,el=p.slice(-600,-300);let c=1e9,d=-1e9;for(const q of el){c=Math.min(c,q[0]);d=Math.max(d,q[0])}const e=(d-c)/2;$('[data-r]').textContent=u.length<130?'—':sz(k);$('[data-a]').textContent=u.length<130?'indul':k<.02?'egyenletesen csúszik':n?'tapad és csúszik':el.length>200&&k<e*.99?'elcsendesedik':'erősödik'}
 function rajz(t){const cel=fog(.6+1.05*S,.7,2.1);YB+=(cel-YB)*(NYUGI?1:.06);XA=.6-YB*.95;XB=.6+YB*.95;const u=KV.fit(cv),c=u.ctx,w=u.w,h=u.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round';const W=Math.round(w*.46),H=Math.round(h*.74),M=w-W;g={w,h,W,H};
  const von=(q,z,l)=>{c.strokeStyle=z;c.lineWidth=l;c.beginPath();q.forEach((r,i)=>i?c.lineTo(...r):c.moveTo(...r));c.stroke()},pont=(a,b,r,z)=>{c.fillStyle=z;c.beginPath();c.arc(a,b,r,0,7);c.fill()},ir=(s,a,b,z='#b9c3dc',al='left')=>{c.textAlign=al;c.fillStyle=z;c.fillText(s,a,b)};c.font='italic 500 14px "EB Garamond",serif';
  /* szerkezet */
  c.save();c.beginPath();c.rect(0,0,W,H);c.clip();const sy=H*.62,m=W/7.2,kx=W*.42,bx=kx+x*m,bw=Math.min(m*1.1,46),bh=bw*.72,R=9,x0=16,x1=W-14;
  c.strokeStyle='#8f9bb8';c.lineWidth=3;c.beginPath();c.moveTo(x0+R,sy);c.lineTo(x1-R,sy);c.arc(x1-R,sy+R,R,-Math.PI/2,Math.PI/2);c.lineTo(x0+R,sy+2*R);c.arc(x0+R,sy+R,R,Math.PI/2,Math.PI*1.5);c.stroke();
  const l=22,o=(ut*m)%l;for(let a=x0+R+o;a<x1-R;a+=l)von([[a,sy-1],[a-6,sy+6]],'#dee4f2',1.6);for(const a of[x0+R,x1-R]){pont(a,sy+R,3,'#8f9bb8')}
  von([[x0-6,sy-bh*2],[x0-6,sy-3]],'#dee4f2',3);const ry=sy-bh/2-1,re=bx-bw/2,q=[[x0-6,ry]];for(let i=0;i<=14;i++)q.push([x0+2+(re-x0-6)*(i+.5)/15,ry+(i%2?6:-6)]);q.push([re,ry]);von(q,'#b9c3dc',1.6);
  c.fillStyle=tapad?'#d8432f':'#ffc24a';c.beginPath();c.roundRect(bx-bw/2,sy-bh-2,bw,bh,4);c.fill();ir(tapad?'tapad':'csúszik',bx,sy-bh-12,tapad?'#ff8a72':'#ffd98a','center');ir('szalag →',W-14,sy+2*R+20,'#8f9bb8','right');c.restore();
  /* fázissík */
  const AX=a=>W+(a-XA)/(XB-XA)*M,AY=b=>(1-b/YB)/2*H;c.save();c.beginPath();c.rect(W,0,M,H);c.clip();von([[W,H/2],[w,H/2]],'rgba(222,228,242,.28)',1);von([[AX(0),0],[AX(0),H]],'rgba(222,228,242,.28)',1);c.setLineDash([5,5]);von([[W,AY(S)],[w,AY(S)]],'rgba(255,138,114,.7)',1.3);c.setLineDash([]);
  const f=p.slice(-900);if(f.length>1){c.globalAlpha=.35;von(f.map(r=>[AX(r[0]),AY(r[1])]),'#8fb0ee',1.2);c.globalAlpha=1;von(f.slice(-150).map(r=>[AX(r[0]),AY(r[1])]),'#ffc24a',2.3)}
  const st=S>hatar();c.beginPath();c.arc(AX(fi(S)),H/2,4.6,0,7);c.fillStyle=st?'#ff6a50':'#0b0d15';c.fill();c.strokeStyle='#ff6a50';c.lineWidth=2;c.stroke();pont(AX(x),AY(v),5.5,'#fff0c8');ir('helyzet',w-10,H/2+17,'#d5dcee','right');ir('sebesség',AX(0)+7,H-10,'#d5dcee');c.restore();
  von([[W,0],[W,H]],'rgba(222,228,242,.25)',1);von([[0,H],[w,H]],'rgba(222,228,242,.25)',1);
  const lo=(H+h)/2,am=(h-H)/2-6,n=1400,j=p.slice(-n);if(j.length>1)von(j.map((r,i)=>[12+(w-24)*i/n,lo-fog((r[0]-.6)/(YB*.8),-1,1)*am]),'#ffc24a',1.6);ir('helyzet az időben',w-10,H+17,'#b9c3dc','right');allapot(t)}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;if(!NYUGI)halad(d*4);rajz(t)}
 kiir();kis();requestAnimationFrame(kor)});
