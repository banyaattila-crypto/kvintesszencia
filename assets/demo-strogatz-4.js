'use strict';
/* V. kötet, 4. fejezet: szentjánosbogarak. „Bogár és lámpa”: egy oszcillátor külső jellel; a többi: Kuramoto-modell. */
KV.reg('strogatz-d',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),tk=$('[data-k=k]'),ts=$('[data-k=s]'),chips=[...gy.querySelectorAll('[data-preset]')];
 const NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches,PI=Math.PI,W0=2*PI/1.6,N=KV.isMobile()?90:150,sz=(v,n=2)=>v.toFixed(n).replace('.',',').replace('-','−');
 const ELO={folott:[1,.4],alatt:[.45,.4],magany:[0,.4],egy:[.6,.35]};
 /* a normális eloszlás kvantilisei (Acklam-közelítés helyett felezés a hibafüggvénnyel) */
 const erf=x=>{const t=1/(1+.3275911*Math.abs(x)),y=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-x*x);return x<0?-y:y},Z=[...Array(N)].map((_,i)=>{const p=(i+.5)/N;let a=-5,b=5;for(let k=0;k<40;k++){const m=(a+b)/2;(1+erf(m/Math.SQRT2))/2<p?a=m:b=m}return a});
 for(let i=N-1;i>0;i--){const j=Math.random()*(i+1)|0;[Z[i],Z[j]]=[Z[j],Z[i]]}
 const hely=[...Array(N)].map((_,i)=>{const u=(i*.61803398875)%1,v=(i+.5)/N;return[.04+.92*u,.1+.8*v+.03*Math.sin(i*7)]});
 let mod='folott',S={k:1,s:.4},f=[],lampa=0,R=[],r=0,psi=0,ido=0,elozo=0;
 const egy=()=>mod==='egy',szor=()=>{f=[...Array(N)].map(()=>Math.random()*2*PI);R=[];lampa=0;if(egy())f[0]=2.6};
 const kszob=()=>2*S.s*Math.sqrt(2*PI)/PI;
 function kiir(){tk.value=S.k;ts.value=S.s;$('[data-v=k]').textContent=sz(S.k);$('[data-v=s]').textContent=sz(S.s);$('[data-nev]').textContent=egy()?'különbség':'szórás';$('[data-r1]').firstChild.textContent=egy()?'a bogár késése: ':'rend: ';$('[data-r2]').firstChild.textContent=egy()?'állapot: ':'küszöb: '}
 function mutat(){if(egy()){const d=Math.atan2(Math.sin(lampa-f[0]),Math.cos(lampa-f[0]))*180/PI;$('[data-r]').textContent=sz(Math.round(S.k>=S.s||d>=0?d:d+360)||0,0)+'°';$('[data-kr]').textContent=S.k>=S.s?'befogva':'sodródik'}else{$('[data-r]').textContent=sz(r);$('[data-kr]').textContent=sz(kszob())}}
 const valaszt=n=>{mod=n;[S.k,S.s]=ELO[n];chips.forEach(c=>c.classList.toggle('on',c.dataset.preset===n));if(n==='egy'||f.length===0||R.egy)szor();R.egy=n==='egy';kiir();if(NYUGI)halad(25)};
 chips.forEach(c=>c.onclick=()=>valaszt(c.dataset.preset));tk.oninput=()=>{S.k=+tk.value;kiir();if(NYUGI)halad(25)};ts.oninput=()=>{S.s=+ts.value;kiir();if(NYUGI)halad(25)};$('[data-szet]').onclick=()=>{const e=R.egy;szor();R.egy=e};
 function halad(d){const n=Math.max(1,Math.ceil(d/.02)),h=d/n;for(let q=n;q--;){if(egy()){lampa+=h*(W0+S.s);f[0]+=h*(W0+S.k*Math.sin(lampa-f[0]))}else{let c=0,s=0;for(const v of f){c+=Math.cos(v);s+=Math.sin(v)}r=Math.hypot(c,s)/N;psi=Math.atan2(s,c);for(let i=0;i<N;i++)f[i]+=h*(W0+S.s*Z[i]+S.k*r*Math.sin(psi-f[i]))}
   ido+=h;if(ido>.06){ido=0;R.push(egy()?lampa-f[0]:r);if(R.length>420){const e=R.egy;R.shift();R.egy=e}}}}
 const feny=v=>{const u=((v%(2*PI))+2*PI)%(2*PI),t=u/(2*PI);return Math.exp(-t*9)+(t>.96?(t-.96)/.04:0)*.9};
 /* előre rajzolt fényfolt, hogy a sok bogár se legyen lassú */
 const folt=s=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,s+'1)');g.addColorStop(.18,s+'.55)');g.addColorStop(1,s+'0)');x.fillStyle=g;x.fillRect(0,0,64,64);return c},AR=folt('rgba(255,214,110,'),KE=folt('rgba(130,180,255,');
 function rajz(){const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);const W=w*.58,H=h*.8;
  /* rét */
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1020');g.addColorStop(1,'#0c1712');c.fillStyle=g;c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(90,130,95,.32)';c.lineWidth=1.2;c.beginPath();for(let i=0;i<70;i++){const x=W*((i*.618)%1),b=H*(.05+.11*((i*.37)%1));c.moveTo(x,H);c.quadraticCurveTo(x+4,H-b*.6,x+((i%7)-3)*3,H-b)}c.stroke();
  const villan=(x,y,v,F,m)=>{const e=feny(v),q=m*(.5+e*1.5);c.globalAlpha=.1+.9*Math.min(1,e);c.drawImage(F,x-q,y-q,2*q,2*q)};c.globalCompositeOperation='lighter';
  if(egy()){villan(W*.32,H*.46,lampa,KE,h*.12);villan(W*.68,H*.46,f[0],AR,h*.12)}else for(let i=0;i<N;i++)villan(W*hely[i][0],H*hely[i][1],f[i],AR,Math.max(9,h*.034));
  c.globalAlpha=1;c.globalCompositeOperation='source-over';
  c.font='italic 500 15px "EB Garamond",serif';c.fillStyle='#b9c3dc';if(egy()){c.textAlign='center';c.fillText('lámpa',W*.32,H*.46+h*.15);c.fillText('bogár',W*.68,H*.46+h*.15)}
  /* kör: a tetején villannak */
  const cx=W+(w-W)/2,cy=H/2,q=Math.min((w-W)/2-16,H/2-22),P=(v,m=1)=>[cx+q*m*Math.sin(v),cy-q*m*Math.cos(v)];
  c.strokeStyle='rgba(222,228,242,.35)';c.lineWidth=1.3;c.beginPath();c.arc(cx,cy,q,0,7);c.stroke();c.fillStyle='rgba(255,226,140,.9)';c.beginPath();c.moveTo(cx,cy-q-4);c.lineTo(cx-5,cy-q-13);c.lineTo(cx+5,cy-q-13);c.fill();
  const pt=(v,s,m)=>{const[x,y]=P(v);c.fillStyle=s;c.beginPath();c.arc(x,y,m,0,7);c.fill()};
  if(egy()){for(const[v,s]of[[lampa,'#7fb2ff'],[f[0],'#ffc24a']]){c.strokeStyle=s;c.lineWidth=2.2;c.beginPath();c.moveTo(cx,cy);c.lineTo(...P(v,.94));c.stroke();pt(v,s,6)}}
  else{c.globalAlpha=.75;for(const v of f)pt(v,'#ffc24a',3.1);c.globalAlpha=1;const[x,y]=P(psi,r);c.strokeStyle='#ff6a50';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(cx,cy);c.lineTo(x,y);c.stroke();c.fillStyle='#ff6a50';c.beginPath();c.arc(x,y,4.5,0,7);c.fill()}
  /* történet */
  c.strokeStyle='rgba(222,228,242,.25)';c.lineWidth=1;c.beginPath();c.moveTo(0,H);c.lineTo(w,H);c.moveTo(W,0);c.lineTo(W,H);c.stroke();
  const Y=v=>h-7-v*(h-H-16),X=i=>12+(w-24)*i/420;c.strokeStyle=egy()?'#7fb2ff':'#ff6a50';c.lineWidth=2;c.beginPath();let e=null;R.forEach((v,i)=>{const u=egy()?((v%(2*PI))+2*PI)%(2*PI)/(2*PI):v;e===null||Math.abs(u-e)>.6?c.moveTo(X(i),Y(u)):c.lineTo(X(i),Y(u));e=u});c.stroke();
  c.textAlign='left';c.fillStyle='#b9c3dc';c.fillText(egy()?'a bogár késése egy körön belül':'rend',12,H+17)}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;if(!NYUGI)halad(d);mutat();rajz()}
 szor();valaszt('folott');requestAnimationFrame(kor)});
