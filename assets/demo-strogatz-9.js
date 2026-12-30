'use strict';
/* V. kötet, 9. fejezet: vízikerék. Lorenz-egyenletek, σ = 10, b = 1; a vödrök vize az első Fourier-tagokból rajzolva. */
KV.reg('strogatz-i',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),chips=[...gy.querySelectorAll('[data-preset]')],ib=$('[data-iker]'),cr=$('[data-k=r]'),ce=$('[data-k=e]'),NYUGI=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const sz=(v,n=1)=>v.toFixed(n).replace('.',',').replace('-','−'),fog=(v,a,b)=>Math.max(a,Math.min(b,v)),G=10,DT=.02;
 let r=28,e=3,A={s:[3,4,20],f:0,p:[]},B=null,ido=0,maradek=0,valt=0,elojel=0,egyutt=null,elozo=0,zm=1;
 const lep=(s,h)=>{const[x,y,z]=s,d=(x,y,z)=>[G*(y-x),x*(r-z)-y,x*y-z],a=d(x,y,z),b=d(x+h/2*a[0],y+h/2*a[1],z+h/2*a[2]),c=d(x+h/2*b[0],y+h/2*b[1],z+h/2*b[2]),q=d(x+h*c[0],y+h*c[1],z+h*c[2]);for(let i=0;i<3;i++)s[i]+=h/6*(a[i]+2*b[i]+2*c[i]+q[i])};
 const egy=()=>{for(const k of[A,B])if(k){for(let j=0;j<4;j++){lep(k.s,DT/4);k.f+=k.s[0]*DT/4}k.p.push(k.s.slice());if(k.p.length>1500)k.p.shift()}ido+=DT;const x=A.s[0],j=x>.3?1:x<-.3?-1:0;if(j&&j!==elojel){if(elojel)valt++;elojel=j}if(B&&egyutt===null&&Math.abs(A.s[0]-B.s[0])>5)egyutt=ido};
 const halad=d=>{maradek+=d;while(maradek>=DT){maradek-=DT;egy()}};
 const fej=()=>{$('[data-v=r]').textContent=sz(r);$('[data-v=e]').textContent=e<=4?sz(10**-e,e):'10'+'⁻'+'⁰¹²³⁴⁵⁶⁷⁸⁹'[e];cr.value=r;ce.value=e};
 const iker=be=>{ib.classList.toggle('on',be);ib.setAttribute('aria-pressed',String(be));if(be){B={s:[A.s[0]+10**-e,A.s[1],A.s[2]],f:A.f,p:[]};A.p=[];ido=0;valt=0;egyutt=null}else B=null;if(NYUGI)halad(28)};
 const jelol=n=>chips.forEach(q=>q.classList.toggle('on',q.dataset.preset===n));
 const indul=()=>{const j=Math.random()<.5?1:-1;A={s:[j*(1+Math.random()),j*1.5,Math.max(0,r-6)],f:0,p:[]};ido=valt=0;elojel=0;iker(false);if(NYUGI)halad(28)};
 chips.forEach(q=>q.onclick=()=>{r=+q.dataset.preset;jelol(q.dataset.preset);fej();indul()});ib.onclick=()=>iker(!B);
 cr.oninput=()=>{r=+cr.value;jelol('');fej();if(NYUGI)halad(28)};ce.oninput=()=>{e=+ce.value;fej();if(B)iker(true)};
 let mikor=0;function kijelez(t){if(t-mikor<200)return;mikor=t;const x=A.s[0];$('[data-i]').textContent=Math.abs(x)<.05?'áll':x>0?'jobbra':'balra';$('[data-n]').textContent=valt;$('[data-tt]').style.visibility=B?'':'hidden';$('[data-t]').textContent=B?egyutt===null?sz(ido)+' …':sz(egyutt):'—'}
 function rajz(t){const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round';const W=Math.round(w*.47),H=Math.round(h*.77),AR='#ffc24a',KE='#6fa8ff';
  const von=(q,z,l)=>{c.strokeStyle=z;c.lineWidth=l;c.beginPath();q.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.stroke()},pont=(a,b,q,z)=>{c.fillStyle=z;c.beginPath();c.arc(a,b,q,0,7);c.fill()},ir=(s,a,b,z='#b9c3dc',al='left')=>{c.textAlign=al;c.fillStyle=z;c.fillText(s,a,b)};c.font='italic 500 14px "EB Garamond",serif';
  const kerek=(q,cx,cy,R,z)=>{const vi=fog(r/28,0,1.6);if(vi>0)von([[cx,cy-R*1.42],[cx,cy-R*.98]],'#7fb4e8',1+vi*3);c.strokeStyle=z;c.lineWidth=2.4;c.beginPath();c.arc(cx,cy,R,0,7);c.stroke();for(let i=0;i<8;i++){const a=q.f+i*Math.PI/4,x=cx+R*Math.sin(a),y=cy-R*Math.cos(a),bw=R*.17,bh=R*.3,v=r<=0?.03:fog(.42+.62*(q.s[1]*Math.sin(a)+(r-q.s[2])*Math.cos(a))/r,.03,1)*fog(.35+r/20,0,1);c.globalAlpha=.4;von([[cx,cy],[x,y]],z,1);c.globalAlpha=1;c.fillStyle='#3f86c9';c.fillRect(x-bw,y+bh*(1-v),2*bw,bh*v);von([[x-bw,y],[x-bw,y+bh],[x+bw,y+bh],[x+bw,y]],i?'#dee4f2':'#ff6a50',1.5)}pont(cx,cy,4,z)};
  c.save();c.beginPath();c.rect(0,0,W,H);c.clip();if(B){const R=Math.min(W*.19,H*.29);kerek(A,W*.27,H*.55,R,AR);kerek(B,W*.74,H*.55,R,KE)}else kerek(A,W/2,H*.55,Math.min(W*.32,H*.33),AR);c.restore();
  /* pálya: a lépték lassan követi a kiterjedést */
  const cel=Math.max(3,Math.sqrt(Math.max(0,r-1))*2.6),zc=Math.max(2,r*1.75);zm+=(cel-zm)*(NYUGI?1:.05);const M=w-W,X=x=>W+M/2+x/zm*M*.46,Y=z=>H-14-z/zc*(H-28);c.save();c.beginPath();c.rect(W,0,M,H);c.clip();von([[X(0),0],[X(0),H]],'rgba(222,228,242,.22)',1);
  for(const[q,z]of[[A,AR],[B,KE]])if(q&&q.p.length>1){const o=q.p.map(a=>[X(a[0]),Y(a[2])]);c.globalAlpha=B?.3:.42;von(o,z,1);c.globalAlpha=1;von(o.slice(-70),z,2.2)}if(r>1)for(const j of[1,-1]){c.strokeStyle='#ff6a50';c.lineWidth=1.8;c.beginPath();c.arc(X(j*Math.sqrt(r-1)),Y(r-1),4,0,7);c.fillStyle=r<17.5?'#ff6a50':'#0b0d15';c.fill();c.stroke()}
  if(B)pont(X(B.s[0]),Y(B.s[2]),5,'#cfe0ff');pont(X(A.s[0]),Y(A.s[2]),5.5,'#fff0c8');ir('forgási sebesség',w-10,H-8,'#b9c3dc','right');ir('fenti vízhiány',W+10,18);c.restore();
  von([[W,0],[W,H]],'rgba(222,228,242,.25)',1);von([[0,H],[w,H]],'rgba(222,228,242,.25)',1);const o=(H+h)/2,am=(h-H)/2-5;von([[10,o],[w-10,o]],'rgba(222,228,242,.25)',1);for(const[q,z]of[[A,AR],[B,KE]])if(q&&q.p.length>1)von(q.p.map((a,i)=>[12+(w-24)*i/1500,o-fog(a[0]/zm,-1,1)*am]),z,1.5);ir('sebesség az időben',w-10,H+17,'#b9c3dc','right');kijelez(t)}
 function kor(t){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden){elozo=0;return}const d=elozo?Math.min(.05,(t-elozo)/1000):0;elozo=t;if(!NYUGI)halad(d);rajz(t)}
 fej();indul();requestAnimationFrame(kor)});
