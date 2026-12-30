'use strict';
/* V. kötet, 8. fejezet: négyzetes szelvény galoppozása. u = szél / határsebesség,
   Y'' + Y = ε[(u−1)Y' − A3/A1 Y'³/u + A5/A1 Y'⁵/u³ − A7/A1 Y'⁷/u⁵] (Parkinson–Smith, 1964). */
KV.reg('strogatz-h',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),csu=$('[data-k=u]'),chips=[...gy.querySelectorAll('[data-preset]')],au=$('[data-auto]'),NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sz=(v,n=2)=>v.toFixed(n).replace('.',',').replace('-','−'),fog=(v,a,b)=>Math.max(a,Math.min(b,v)),EPS=.09,B3=168/2.69,B5=6270/2.69,B7=59900/2.69,U0=5.337,CM=42.47,UA=.5,UB=2.6,AM=.85;
 const GZ=z=>.75*B3*z-.625*B5*z*z+35/64*B7*z*z*z,ag=(a,b)=>[...Array(61)].map((_,i)=>{const s=Math.sqrt(a)+(Math.sqrt(b)-Math.sqrt(a))*i/60,u=1/(1-GZ(s*s));return[u,s*u]}),AG=[ag(0,.0223273),ag(.0223273,.0574247),ag(.0574247,.0805)];
 let u=1.2,y=.01,v=0,auto=0,p=[],ny=[],ido=0,elozo=0,szel=0,am=.01;
 const f=(a,b)=>-a+EPS*((u-1)*b-B3*b**3/u+B5*b**5/u**3-B7*b**7/u**5);
 const lep=h=>{const a=f(y,v),v2=v+h/2*a,b=f(y+h/2*v,v2),v3=v+h/2*b,c=f(y+h/2*v2,v3),v4=v+h*c,d=f(y+h*v3,v4);y+=h/6*(v+2*v2+2*v3+v4);v+=h/6*(a+2*b+2*c+d);const r=Math.hypot(y,v);if(r>1.4){y*=1.4/r;v*=1.4/r}if(r<.002){y=.002;v=0}};
 const halad=d=>{const n=Math.max(1,Math.ceil(d/.03));for(let i=n;i--;){lep(d/n);am+=(Math.hypot(y,v)-am)*Math.min(1,d/n*.25);ido+=d/n;if(ido>=.2){ido=0;p.push(y);if(p.length>1100)p.shift();const l=ny.at(-1);if(!l||Math.hypot(l[0]-u,(l[1]-am)*3)>.012){ny.push([u,am]);if(ny.length>900)ny.shift()}}}};
 const kiir=()=>{csu.value=u;$('[data-v=u]').textContent=sz(u);$('[data-m]').textContent=sz(u*U0,1)+' m/s'};
 const jelol=n=>chips.forEach(e=>e.classList.toggle('on',e.dataset.preset===n)),kapcs=j=>{auto=j;au.classList.toggle('on',!!j);au.setAttribute('aria-pressed',String(!!j))};
 const lok=a=>{y=a;v=0;am=a;p=[];ny=[];if(NYUGI)halad(250)};
 chips.forEach(e=>e.onclick=()=>{kapcs(0);u=+e.dataset.preset;jelol(e.dataset.preset);kiir();lok(u<1?.4:.02)});
 gy.querySelectorAll('[data-lok]').forEach(e=>e.onclick=()=>lok(e.dataset.lok==='kis'?.03:.7));
 csu.oninput=()=>{kapcs(0);u=+csu.value;jelol('');kiir();if(NYUGI)halad(250)};
 au.onclick=()=>{if(auto)return kapcs(0);kapcs(1);jelol('');ny=[];if(u>2.2)auto=-1};
 let mikor=0;function allapot(t){if(t-mikor<250)return;mikor=t;$('[data-c]').textContent=sz(am*CM,1)+' cm';const jo=u<=1?0:null;let c=0;if(u>1){const k=AG[0].concat(AG[2]).filter(q=>Math.abs(q[1]-am)<.02&&Math.abs(q[0]-u)<.08);c=k.length}$('[data-a]').textContent=u<=1?(am<.02?'nyugalomban':'elhal'):c?(am>.285?'felső ág':'alsó ág'):'beáll'}
 function rajz(t){const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round';const W=Math.round(w*.4),H=Math.round(h*.76);
  const von=(q,z,l)=>{c.strokeStyle=z;c.lineWidth=l;c.beginPath();q.forEach((r,i)=>i?c.lineTo(...r):c.moveTo(...r));c.stroke()},ir=(s,a,b,z='#b9c3dc',al='left')=>{c.textAlign=al;c.fillStyle=z;c.fillText(s,a,b)};c.font='italic 500 14px "EB Garamond",serif';
  /* szelvény és szél */
  c.save();c.beginPath();c.rect(0,0,W,H);c.clip();const M=Math.min(H*.42,W*.75),kx=W*.6,ky=H/2+y*M,b=Math.min(W*.24,50);
  for(let i=0;i<13;i++){const y0=(i+.5)*H/13,x0=((i*97+szel*W*.5)%(W+60))-60,l=16+u*14,pts=[];for(let j=0;j<=8;j++){const x=x0+l*j/8,d=(x-kx)/b,e=y0-ky,s=Math.exp(-d*d*.7)*Math.exp(-e*e/(b*b*1.6))*b*.55;pts.push([x,y0+(e>=0?s:-s)])}c.globalAlpha=.55;von(pts,'#8fb0ee',1.4)}c.globalAlpha=1;
  c.setLineDash([4,5]);c.strokeStyle='rgba(185,195,220,.35)';c.lineWidth=1.2;c.strokeRect(kx-b/2,H/2-b/2,b,b);c.setLineDash([]);for(const j of[1,-1])von([[kx-b*.8,H/2+j*am*M],[kx+b*.8,H/2+j*am*M]],'rgba(255,106,80,.75)',1.4);c.strokeStyle='#ffc24a';c.lineWidth=5;c.beginPath();c.roundRect(kx-b/2+2,ky-b/2+2,b-4,b-4,5);c.stroke();ir('szél →',12,H-12);c.restore();
  /* válaszgörbe */
  const X0=W+34,X=a=>X0+(a-UA)/(UB-UA)*(w-X0-14),Y=a=>H-24-a/AM*(H-44);von([[X0,14],[X0,H-24],[w-8,H-24]],'rgba(222,228,242,.4)',1);von([[X(UA),Y(0)],[X(1),Y(0)]],'#ff6a50',2.2);c.setLineDash([5,5]);von([[X(1),Y(0)],[X(UB),Y(0)]],'rgba(255,106,80,.7)',1.2);von(AG[1].map(q=>[X(q[0]),Y(q[1])]),'rgba(255,106,80,.8)',1.4);c.setLineDash([]);for(const i of[0,2])von(AG[i].filter(q=>q[0]<=UB).map(q=>[X(q[0]),Y(q[1])]),'#ff6a50',2.2);
  if(ny.length>1)von(ny.map(q=>[X(q[0]),Y(Math.min(q[1],AM))]),'rgba(255,194,74,.8)',1.8);c.fillStyle='#fff0c8';c.beginPath();c.arc(X(u),Y(Math.min(am,AM)),6,0,7);c.fill();ir('kilengés',X0+8,24);ir('szél / határ',w-10,H-32,'#b9c3dc','right');c.font='500 12px "JetBrains Mono",monospace';for(const q of[1,1.5,2])ir(sz(q,q%1?1:0),X(q),H-9,'#8f9bb8','center');c.font='italic 500 14px "EB Garamond",serif';
  von([[W,0],[W,H]],'rgba(222,228,242,.25)',1);von([[0,H],[w,H]],'rgba(222,228,242,.25)',1);const o=(H+h)/2,q=(h-H)/2-5;if(p.length>1)von(p.map((r,i)=>[12+(w-24)*i/1100,o+fog(r/.8,-1,1)*q]),'#ffc24a',1.3);ir('mozgás az időben',w-10,H+17,'#b9c3dc','right');allapot(t)}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;if(!NYUGI){szel+=d*u;halad(d*(auto?26:12));if(auto){u=fog(u+auto*d*.042,.8,2.4);if(u>=2.4)auto=-1;if(u<=.8)auto=1;kiir()}}rajz(t)}
 kiir();lok(.02);requestAnimationFrame(kor)});
