'use strict';
/* V. kötet, 11. fejezet: dobozszámláló. Az alakzat 1024 × 1024-es bittérkép, a durvább rácsok ebből összevonással készülnek. */
KV.reg('strogatz-k',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),chips=[...gy.querySelectorAll('[data-preset]')],M=1024,KM=8,{part,palcak,egyenes}=FRAKTAL;
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−'),be=k=>$(`[data-k=${k}]`);
 let alak='part',B=new Uint8Array(M*M),R=[],N=[],kosz=true,tart=null,g=null,utolso=[0,0];
 const kep=document.createElement('canvas');kep.width=kep.height=M;
 const pont=(x,y)=>{if(x>=0&&y>=0&&x<M&&y<M)B[y*M+x]=1};
 /* vonal egységnégyzetbeli pontok közt, y fölfelé nő */
 const huz=(a,b)=>{const x0=a[0]*M,y0=(1-a[1])*M,x1=b[0]*M,y1=(1-b[1])*M,n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*1.5));for(let i=0;i<=n;i++)pont(Math.floor(x0+(x1-x0)*i/n),Math.floor(y0+(y1-y0)*i/n))};
 const vonal=P=>{for(let i=1;i<P.length;i++)huz(P[i-1],P[i])};
 const RAJZ={
  part:()=>vonal(part(1.25,6,11).map(q=>[.03+q[0]*.94,.42+q[1]*.94])),
  koch:()=>vonal(part(Math.log(4)/Math.log(3),6,1,false).map(q=>[.01+q[0]*.98,.36+q[1]*.98])),
  szierp:()=>{for(let y=0;y<M;y++)for(let x=0;x<M;x++)if(!(x&(M-1-y)))B[y*M+x]=1},
  korong:()=>{for(let y=0;y<M;y++)for(let x=0;x<M;x++)if(Math.hypot(x+.5-M/2,y+.5-M/2)<M*.42)B[y*M+x]=1},
  palcak:()=>palcak(60,.06,5).forEach(([a,b])=>huz(a,b)),rajz:()=>{}};
 const PONTOS={part:'1,250',koch:'1,262',szierp:'1,585',korong:'2',palcak:'nincs',rajz:'?'};
 /* R[k]: foglaltság 2^k × 2^k rácson, N[k]: a foglaltak száma */
 function szamol(){let A=B,n=M;R=[];N=[];while(n>2){const m=n/2,C=new Uint8Array(m*m);for(let y=0;y<n;y++){const s=y*n,t=(y>>1)*m;for(let x=0;x<n;x++)if(A[s+x])C[t+(x>>1)]=1}A=C;n=m;const k=Math.log2(m);if(k<=KM){R[k]=C;let c=0;for(const v of C)c+=v;N[k]=c}}
  const c=kep.getContext('2d'),im=c.createImageData(M,M),p=im.data;const szin=i=>{p[4*i]=255;p[4*i+1]=194;p[4*i+2]=74;p[4*i+3]=255},vekony=alak!=='korong'&&alak!=='szierp';/* a vékony vonal a képen vastagabb, a számolásban nem */for(let i=0;i<B.length;i++)if(B[i]){szin(i);if(vekony){const x=i%M;if(x)szin(i-1);if(x<M-1)szin(i+1);if(i>=M)szin(i-M);if(i<M*M-M)szin(i+M)}}c.putImageData(im,0,0);kijelez()}
 const ertek=()=>({n:+be('n').value,a:+be('a').value,b:+be('b').value});
 const illesztes=()=>{const{a,b}=ertek(),q=[];for(let k=a;k<=b;k++)if(N[k])q.push([k,Math.log2(N[k])]);return q.length>1?egyenes(q):null};
 function kijelez(){const{n,a,b}=ertek(),e=illesztes();$('[data-v=n]').textContent=2**n;$('[data-v=a]').textContent=2**a;$('[data-v=b]').textContent=2**b;$('[data-n]').textContent=(N[n]||0).toLocaleString('hu-HU');$('[data-d]').textContent=e?sz(e[0],2):'—';$('[data-p]').textContent=PONTOS[alak];$('[data-t]').textContent=sz((b-a)*Math.log10(2),1)+' nagyságrend';kosz=true}
 const valt=k=>{alak=k;B=new Uint8Array(M*M);RAJZ[k]();chips.forEach(e=>e.classList.toggle('on',e.dataset.preset===k));cv.style.cursor=k==='rajz'?'crosshair':'';cv.style.touchAction=k==='rajz'?'none':'';szamol()};
 chips.forEach(e=>e.onclick=()=>valt(e.dataset.preset));be('n').oninput=kijelez;
 be('a').oninput=()=>{if(+be('b').value<=+be('a').value)be('b').value=+be('a').value+1;kijelez()};be('b').oninput=()=>{if(+be('a').value>=+be('b').value)be('a').value=+be('b').value-1;kijelez()};
 const hely=e=>{const q=cv.getBoundingClientRect();return g&&[((e.clientX-q.left)-g.x)/g.L,1-((e.clientY-q.top)-g.y)/g.L]},bent=p=>p&&p[0]>=0&&p[0]<1&&p[1]>0&&p[1]<=1;let ujra=false;
 cv.addEventListener('pointerdown',e=>{const p=hely(e);if(alak!=='rajz'||!bent(p))return;tart=p;huz(p,p);ujra=true;try{cv.setPointerCapture(e.pointerId)}catch{}});
 cv.addEventListener('pointermove',e=>{if(!tart)return;const p=hely(e);huz(tart,p);tart=p;ujra=true});
 for(const n of['pointerup','pointercancel'])cv.addEventListener(n,()=>{tart=null});
 function rajz(){const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<40||h<40)return;c.clearRect(0,0,w,h);c.lineJoin=c.lineCap='round';const{n,a,b}=ertek(),L=Math.min(w*.5-20,h-24),x=Math.max(12,(w*.5-L)/2),y=(h-L)/2,m=2**n,s=L/m;g={x,y,L};
  const ir=(t,p,q,z='#b9c3dc',al='left')=>{c.textAlign=al;c.fillStyle=z;c.fillText(t,p,q)};
  c.fillStyle='rgba(160,52,34,.5)';c.strokeStyle='rgba(255,106,80,.75)';c.lineWidth=1;c.beginPath();if(R[n])for(let i=0;i<m*m;i++)if(R[n][i])c.rect(x+(i%m)*s,y+Math.floor(i/m)*s,s,s);c.fill();if(s>5)c.stroke();
  c.globalAlpha=alak==='korong'?.3:1;c.drawImage(kep,x,y,L,L);c.globalAlpha=1;c.strokeStyle='rgba(222,228,242,.4)';c.strokeRect(x,y,L,L);
  if(alak==='rajz'&&!N[1]){c.font='italic 500 17px "EB Garamond",serif';ir('ide rajzolj',x+L/2,y+L/2,'#b9c3dc','center')}
  /* log–log ábra: vízszintesen a felezések, függőlegesen log₂ N */
  const X0=w*.5+34,X1=w-16,Y0=h-32,Y1=26,PX=q=>X0+(X1-X0)*(q-.5)/8,PY=q=>Y0-(Y0-Y1)*q/16.5;
  c.fillStyle='rgba(143,190,255,.1)';c.fillRect(PX(a-.25),Y1,PX(b+.25)-PX(a-.25),Y0-Y1);
  c.strokeStyle='rgba(222,228,242,.45)';c.lineWidth=1;c.beginPath();c.moveTo(X0,Y1);c.lineTo(X0,Y0);c.lineTo(X1,Y0);c.stroke();
  c.font='500 11px "JetBrains Mono",monospace';for(let q=1;q<=KM;q++)if(q%2===0||w>620)ir(2**q,PX(q),Y0+16,'#8f9bb8','center');for(const[q,t]of[[3.3219,'10'],[6.6439,'100'],[9.9658,'1000'],[13.2877,'10⁴']])ir(t,X0-5,PY(q)+4,'#8f9bb8','right');
  c.font='italic 500 14px "EB Garamond",serif';ir('foglalt doboz',X0+8,Y1+4);
  const e=illesztes();if(e){c.strokeStyle='#ff6a50';c.lineWidth=2;c.beginPath();c.moveTo(PX(a-.25),PY(e[0]*(a-.25)+e[1]));c.lineTo(PX(b+.25),PY(e[0]*(b+.25)+e[1]));c.stroke();c.font='italic 500 16px "EB Garamond",serif';ir('meredekség: '+sz(e[0],2),X1-4,Y0-12,'#ff9a86','right')}
  for(let q=1;q<=KM;q++)if(N[q]){c.fillStyle=q===n?'#fff0c8':q<a||q>b?'#6d7488':'#ffc24a';c.beginPath();c.arc(PX(q),PY(Math.log2(N[q])),q===n?6:4,0,7);c.fill()}}
 function kor(){requestAnimationFrame(kor);if(!cv.isConnected||document.hidden)return;if(ujra){ujra=false;szamol()}const q=[cv.clientWidth,cv.clientHeight];if(!kosz&&q[0]===utolso[0]&&q[1]===utolso[1])return;kosz=false;utolso=q;rajz()}
 valt('part');requestAnimationFrame(kor)});
