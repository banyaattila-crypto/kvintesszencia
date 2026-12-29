'use strict';
/* V. kötet, 1. fejezet: valódi és kis szögű inga közös fázissíkon. Időegység: √(L/g). */
KV.reg('strogatz-a',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),be={},ki={},chips=[...gy.querySelectorAll('.chip')];
 gy.querySelectorAll('input[data-k]').forEach(e=>be[e.dataset.k]=e);gy.querySelectorAll('[data-v]').forEach(e=>ki[e.dataset.v]=e);
 const NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,FOK=Math.PI/180,XM=4.4,VM=3.1,DT=.01;
 const ELO={nagy:[120,0,0],kis:[10,0,0],teto:[179,0,0],at:[0,2.3,0],csill:[160,0,.2]};
 const S={a:120,v:0,b:0};let ig=[0,0],li=[0,0],nyomI=[],nyomL=[],t=0,g=null,elozo=0,maradt=0;
 const sz=(v,n=2)=>v.toFixed(n).replace('.',',').replace('-','−');
 const fI=(x,v)=>-Math.sin(x)-S.b*v,fL=(x,v)=>-x-S.b*v;
 const lep=(s,f,h)=>{const[x,v]=s,a1=f(x,v),v2=v+h/2*a1,a2=f(x+h/2*v,v2),v3=v+h/2*a2,a3=f(x+h/2*v2,v3),v4=v+h*a3,a4=f(x+h*v3,v4);return[x+h/6*(v+2*v2+2*v3+v4),v+h/6*(a1+2*a2+2*a3+a4)]};
 const korbe=x=>x-2*Math.PI*Math.round(x/2/Math.PI);
 const agm=(a,b)=>{for(let i=0;i<30;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];return a};
 const energia=s=>(s[1]*s[1]/2+1-Math.cos(s[0]))/2;
 const periodus=()=>{if(S.b>0)return'csillapodik';const e=energia([S.a*FOK,S.v]);if(e<1e-9)return'nyugalom';if(e>1+1e-9)return'átfordul';if(e>1-1e-9)return'végtelen';return sz(1/agm(1,Math.sqrt(1-e)))};
 function indul(){ig=[S.a*FOK,S.v];li=ig.slice();nyomI=[ig.slice()];nyomL=[li.slice()];t=0;maradt=0;$('[data-t]').textContent=periodus();if(NYUGI)halad(4*Math.PI);kiir()}
 function kiir(){$('[data-e]').textContent=(e=>sz(e,Math.abs(e-1)<.005?4:2))(energia(ig));$('[data-h]').textContent=Math.abs(li[0]-ig[0])<36?Math.round(Math.abs(li[0]-ig[0])/FOK)+'°':'több mint 5 fordulat'}
 function halad(ido){maradt+=ido;let n=0;while(maradt>=DT){ig=lep(ig,fI,DT);li=lep(li,fL,DT);t+=DT;maradt-=DT;if(++n%4===0){nyomI.push(ig.slice());nyomL.push(li.slice())}}if(n&&n%4)nyomI.push(ig.slice()),nyomL.push(li.slice());const M=NYUGI?2000:900;if(nyomI.length>M){nyomI.splice(0,nyomI.length-M);nyomL.splice(0,nyomL.length-M)}}
 function szinkron(){be.a.value=S.a;be.v.value=S.v;be.b.value=S.b;ki.a.textContent=sz(S.a,0)+'°';ki.v.textContent=sz(S.v);ki.b.textContent=sz(S.b)}
 const allit=(u,nev)=>{Object.assign(S,u);chips.forEach(c=>c.classList.toggle('on',c.dataset.preset===nev));szinkron();indul()};
 chips.forEach(c=>c.onclick=()=>{const[a,v,b]=ELO[c.dataset.preset];allit({a,v,b},c.dataset.preset)});
 for(const k in be)be[k].oninput=()=>allit({[k]:+be[k].value});
 cv.style.cursor='crosshair';cv.addEventListener('click',e=>{if(!g)return;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*g.w,y=(e.clientY-r.top)/r.height*g.h;if(x<g.bal)return;const fok=Math.round(korbe((x-g.cx)/g.sx)/FOK);allit({a:Math.max(-179,Math.min(179,fok)),v:Math.max(-3,Math.min(3,Math.round((g.cy-y)/g.sy*20)/20))})});
 /* sodródó fénypontok */
 const N=KV.isMobile()?260:620,uj=()=>({x:(Math.random()*2-1)*XM,v:(Math.random()*2-1)*VM,e:Math.random()*160|0,p:[]}),por=[...Array(N)].map(uj);
 const sodor=n=>por.forEach((q,i)=>{for(let k=0;k<n;k++){q.p.push(q.x,q.v);if(q.p.length>22)q.p.splice(0,2);[q.x,q.v]=lep([q.x,q.v],fI,.03)}if(++q.e>190||Math.abs(q.x)>XM+.3||Math.abs(q.v)>VM+.3){por[i]=uj();por[i].e=0}});
 for(let i=0;i<11;i++)sodor(1);
 const vonal=(c,p,X,Y,szin,w,alfa=1,tord=false)=>{c.strokeStyle=szin;c.lineWidth=w;c.globalAlpha=alfa;c.beginPath();let e=null;for(const s of p){const x=tord?korbe(s[0]):s[0];if(e===null||(tord&&Math.abs(x-e)>3))c.moveTo(X(x),Y(s[1]));else c.lineTo(X(x),Y(s[1]));e=x}c.stroke();c.globalAlpha=1};
 function rajz(){
  const f=KV.fit(cv),c=f.ctx,w=f.w,h=f.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);
  const bal=Math.min(w*.3,h*.92),cx=bal+(w-bal)/2,cy=h/2,sx=(w-bal)/2/XM,sy=h/2/VM;g={w,h,bal,cx,cy,sx,sy};const X=x=>cx+x*sx,Y=v=>cy-v*sy;
  c.lineCap=c.lineJoin='round';c.save();c.beginPath();c.rect(bal,0,w-bal,h);c.clip();
  c.strokeStyle='rgba(150,168,210,.16)';c.lineWidth=1;c.beginPath();for(const k of[-180,-90,90,180]){c.moveTo(X(k*FOK),0);c.lineTo(X(k*FOK),h)}c.stroke();
  c.strokeStyle='rgba(222,228,242,.32)';c.beginPath();c.moveTo(bal,cy);c.lineTo(w,cy);c.moveTo(cx,0);c.lineTo(cx,h);c.stroke();
  /* a por: a lengő tartomány arany, az átforduló vöröses */
  for(const kint of[0,1])for(const ko of[0,1]){c.strokeStyle=kint?'#ff8a5c':'#d9b46a';c.globalAlpha=ko?.62:.24;c.lineWidth=ko?1.5:1;c.beginPath();for(const q of por){if((energia([q.x,q.v])>1?1:0)!==kint)continue;const p=q.p,m=p.length,a=ko?Math.max(0,m-10):0;if(m<4)continue;c.moveTo(X(p[a]),Y(p[a+1]));for(let i=a+2;i<m;i+=2)c.lineTo(X(p[i]),Y(p[i+1]))}c.stroke()}
  c.globalAlpha=1;
  if(S.b===0){for(const j of[1,-1])vonal(c,[...Array(91)].map((_,i)=>{const x=-XM+2*XM*i/90;return[x,j*2*Math.abs(Math.cos(x/2))]}),X,Y,'#ff6a50',1.6,.85)}
  vonal(c,nyomL,X,Y,'#7fb2ff',1.8,.8);vonal(c,nyomI,X,Y,'#f2a02e',2.6,1,true);
  const pont=(x,y,sz,r)=>{c.fillStyle=sz;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
  pont(X(li[0]),Y(li[1]),'#a9ccff',4.5);pont(X(korbe(ig[0])),Y(ig[1]),'#fff0c8',5.5);
  c.font='500 12px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='center';for(const[k,s]of[[-180,'−180°'],[0,'0°'],[180,'180°']])c.fillText(s,X(k*FOK)+(k?0:16),h-8);
  c.restore();
  /* a két inga */
  c.strokeStyle='rgba(222,228,242,.2)';c.lineWidth=1;c.beginPath();c.moveTo(bal,0);c.lineTo(bal,h);c.stroke();
  const ox=bal/2,oy=h/2,L=Math.min(bal*.38,h*.38),rud=(x,szin,r,alfa)=>{const px=ox+L*Math.sin(x),py=oy+L*Math.cos(x);c.globalAlpha=alfa;c.strokeStyle=szin;c.lineWidth=2.2;c.beginPath();c.moveTo(ox,oy);c.lineTo(px,py);c.stroke();pont(px,py,szin,r);c.globalAlpha=1};
  c.strokeStyle='rgba(222,228,242,.16)';c.setLineDash([2,5]);c.beginPath();c.arc(ox,oy,L,0,7);c.stroke();c.setLineDash([]);
  rud(li[0],'#7fb2ff',Math.max(6,L*.1),.72);rud(ig[0],'#f2a02e',Math.max(8,L*.14),1);pont(ox,oy,'#f6f1e7',3.5)}
 function kor(most){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden||cv.closest('.flap')){elozo=0;return}const d=elozo?Math.min(.05,(most-elozo)/1000):0;elozo=most;if(!NYUGI){halad(d*2.2);sodor(1);kiir()}rajz()}
 szinkron();indul();requestAnimationFrame(kor)});
