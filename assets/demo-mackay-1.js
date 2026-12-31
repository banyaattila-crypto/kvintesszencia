'use strict';
/* III. kötet, 1. fejezet: A zajos vonal – kódolatlan, R3 ismétlés és Hamming (7,4) összehasonlítása. */
KV.reg('mackay-a',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bUj=$('[data-uj]'),bSok=$('[data-sok]'),cf=$('[data-k=f]'),cu=$('[data-k=u]');
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');
 /* Hamming (7,4) generátor- és paritásmátrix (MacKay 1.2) */
 const H=[[1,1,1,0,1,0,0],[1,1,0,1,0,1,0],[1,0,1,1,0,0,1]];
 const SZIND={'000':-1,'111':0,'110':1,'101':2,'011':3,'100':4,'010':5,'001':6};
 let mode='h74',f=0.10,uVal=11,tx=[],rx=[],errMask=[],dec=[],syn='000',fixIdx=-1,ok=true,mert=0,hitBoxes=[];

 const bits4=n=>[(n>>3)&1,(n>>2)&1,(n>>1)&1,n&1];
 const encH74=s=>[s[0],s[1],s[2],s[3],(s[0]+s[1]+s[2])&1,(s[0]+s[1]+s[3])&1,(s[0]+s[2]+s[3])&1];
 const decH74=r=>{
  const z=H.map(row=>row.reduce((a,v,i)=>a+v*r[i],0)&1),ks=z.join(''),idx=SZIND[ks];
  const c=r.slice();if(idx>=0)c[idx]^=1;
  return{d:c.slice(0,4),syn:ks,idx};
 };
 const pbTheo=(m,p)=>{
  if(m==='unc')return 1-Math.pow(1-p,4);
  if(m==='r3'){const p1=3*p*p-2*p*p*p;return 1-Math.pow(1-p1,4)}
  return 1-Math.pow(1-p,7)-7*p*Math.pow(1-p,6);
 };

 function dekodol(){
  const s=bits4(uVal);
  if(mode==='h74'){
   const res=decH74(rx);dec=res.d;syn=res.syn;fixIdx=res.idx;
  }else if(mode==='r3'){
   dec=[0,1,2,3].map(i=>(rx[3*i]+rx[3*i+1]+rx[3*i+2])>=2?1:0);syn='—';fixIdx=-1;
  }else{
   dec=rx.slice(0,4);syn='—';fixIdx=-1;
  }
  ok=s.every((v,i)=>v===dec[i]);
 }

 function simSok(){
  let hiba=0;const N=1000,s=bits4(uVal);
  for(let k=0;k<N;k++){
   if(mode==='h74'){
    const t=encH74(s),r=t.map(b=>Math.random()<f?b^1:b),d=decH74(r).d;
    if(s.some((v,i)=>v!==d[i]))hiba++;
   }else if(mode==='r3'){
    let rossz=false;
    for(let i=0;i<4;i++){
     let db=0;for(let j=0;j<3;j++)if(Math.random()<f)db++;
     if(db>=2)rossz=true;
    }
    if(rossz)hiba++;
   }else{
    if([0,1,2,3].some(()=>Math.random()<f))hiba++;
   }
  }
  mert=hiba/N;
 }

 function kuld(egyHiba=false){
  const s=bits4(uVal);
  tx=mode==='h74'?encH74(s):mode==='r3'?s.flatMap(b=>[b,b,b]):s.slice();
  if(egyHiba&&mode==='h74'&&f>0){
   errMask=tx.map((_,i)=>i===2?1:0);
  }else{
   errMask=tx.map(()=>Math.random()<f?1:0);
  }
  rx=tx.map((b,i)=>b^errMask[i]);
  dekodol();simSok();frissit();rajz();
 }

 function frissit(){
  cf.value=f.toFixed(2);cu.value=String(uVal);
  $('[data-v=f]').textContent=sz(f,2);
  $('[data-v=u]').textContent=bits4(uVal).join('');
  $('[data-r]').textContent=mode==='h74'?'4/7':mode==='r3'?'1/3':'1';
  const errDb=errMask.reduce((a,b)=>a+b,0);
  if(mode==='h74'){
   $('[data-sz]').textContent=fixIdx<0?'000 (ép)':`${syn} → ${fixIdx+1}.`;
  }else{
   $('[data-sz]').textContent=`${errDb} fordult`;
  }
  $('[data-pb]').textContent=`${sz(pbTheo(mode,f)*100,1)}%`;
  $('[data-m]').textContent=`${sz(mert*100,1)}%`;
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';hitBoxes=[];
  const lw=Math.round(w*.47),rx0=lw+14,rw=w-rx0-12;

  /* bal oldal: kódolás képe (kattintható bitekkel) */
  c.fillStyle='rgba(10,13,22,.65)';c.fillRect(10,12,lw-10,h-24);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,12,lw-10,h-24);
  const cx=10+(lw-10)/2,cy=12+(h-24)/2+6;

  c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText(mode==='h74'?'VENN-KÖRÖK (KATTINTS EGY BITRE)':mode==='r3'?'ISMÉTLÉS R₃ (4×3 BIT)':'KÓDOLATLAN 4 BIT',18,28);

  if(mode==='h74'){
   const R=Math.min(lw*.26,h*.30),d=R*.64;
   const C=[[cx-d*.86,cy-d*.48],[cx+d*.86,cy-d*.48],[cx,cy+d*.86]];
   const zBits=syn.split('').map(Number);
   C.forEach(([x,y],i)=>{
    const bad=zBits[i]===1;
    c.fillStyle=bad?'rgba(225,70,50,.15)':'rgba(45,125,130,.12)';
    c.strokeStyle=bad?'#ff6a50':'rgba(185,195,220,.45)';
    c.lineWidth=bad?2:1.2;c.beginPath();c.arc(x,y,R,0,Math.PI*2);c.fill();c.stroke();
   });
   /* 7 bit koordinátái és felirat-irányai a 3 kör metszéstartományaiban */
   const pos=[
    [cx,cy+d*.05,0,17],        /* s1: mindhárom körben */
    [cx,cy-d*.62,0,-17],       /* s2: C1∩C2 */
    [cx-d*.56,cy+d*.36,-17,0], /* s3: C1∩C3 */
    [cx+d*.56,cy+d*.36,17,0],  /* s4: C2∩C3 */
    [cx-d*1.12,cy-d*.68,0,17], /* p1: csak C1 */
    [cx+d*1.12,cy-d*.68,0,17], /* p2: csak C2 */
    [cx,cy+d*1.14,0,17]        /* p3: csak C3 */
   ];
   pos.forEach(([x,y,lx,ly],i)=>{
    const flipped=errMask[i]===1,picked=fixIdx===i,rad=11;
    hitBoxes.push({x,y,r:rad+4,i});
    c.fillStyle=i<4?'rgba(22,30,46,.92)':'rgba(32,26,18,.92)';
    c.beginPath();c.arc(x,y,rad,0,Math.PI*2);c.fill();
    c.strokeStyle=picked?'#ffc24a':flipped?'#ff6a50':'rgba(185,195,220,.5)';
    c.lineWidth=picked||flipped?2.2:1.1;c.stroke();
    c.font='600 11px "JetBrains Mono",monospace';c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=flipped?'#ff6a50':picked?'#ffc24a':'#f6f1e7';
    c.fillText(String(rx[i]),x,y);
    c.font='500 8.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
    c.fillText(i<4?`s${i+1}`:`p${i-3}`,x+lx,y+ly);
   });
   c.textBaseline='alphabetic';
  }else if(mode==='r3'){
   const gw=(lw-34)/4,gy0=cy-24;
   for(let i=0;i<4;i++){
    const bx=22+i*gw+gw/2;
    const sum=rx[3*i]+rx[3*i+1]+rx[3*i+2],maj=sum>=2?1:0,jo=maj===bits4(uVal)[i];
    c.fillStyle=jo?'rgba(45,125,130,.14)':'rgba(225,70,50,.18)';
    c.strokeStyle=jo?'rgba(185,195,220,.35)':'#ff6a50';
    c.lineWidth=1.2;c.strokeRect(bx-20,gy0-22,40,86);c.fillRect(bx-20,gy0-22,40,86);
    for(let j=0;j<3;j++){
     const idx=3*i+j,y=gy0-4+j*24,flp=errMask[idx]===1;
     hitBoxes.push({x:bx,y,r:11,i:idx});
     c.fillStyle='rgba(14,18,30,.9)';c.beginPath();c.arc(bx,y,9.5,0,Math.PI*2);c.fill();
     c.strokeStyle=flp?'#ff6a50':'rgba(185,195,220,.45)';c.lineWidth=flp?2:1;c.stroke();
     c.font='600 11px "JetBrains Mono",monospace';c.textAlign='center';c.textBaseline='middle';
     c.fillStyle=flp?'#ff6a50':'#f6f1e7';c.fillText(String(rx[idx]),bx,y);
    }
    c.font='600 11px "JetBrains Mono",monospace';c.fillStyle=jo?'#ffc24a':'#ff6a50';
    c.fillText(`→ ${maj}`,bx,gy0+76);
   }
   c.textBaseline='alphabetic';
  }else{
   const gw=(lw-44)/4;
   for(let i=0;i<4;i++){
    const bx=28+i*gw+gw/2,flp=errMask[i]===1;
    hitBoxes.push({x:bx,y:cy,r:18,i});
    c.fillStyle='rgba(18,24,38,.9)';c.beginPath();c.arc(bx,cy,16,0,Math.PI*2);c.fill();
    c.strokeStyle=flp?'#ff6a50':'#ffc24a';c.lineWidth=2;c.stroke();
    c.font='600 14px "JetBrains Mono",monospace';c.textAlign='center';c.textBaseline='middle';
    c.fillStyle=flp?'#ff6a50':'#f6f1e7';c.fillText(String(rx[i]),bx,cy);
    c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
    c.fillText(`s${i+1}`,bx,cy+26);
   }
   c.textBaseline='alphabetic';
  }

  /* jobb felső: küldött -> dekódolt összegzés */
  const topH=60,gy0=12+topH+10,gh=h-gy0-28;
  c.fillStyle='rgba(10,13,22,.65)';c.fillRect(rx0,12,rw,topH);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,12,rw,topH);
  const sStr=bits4(uVal).join(' '),dStr=dec.join(' '),errDb=errMask.reduce((a,b)=>a+b,0);
  c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText(`küldött:   ${sStr}`,rx0+10,32);
  c.fillStyle=ok?'#ffc24a':'#ff6a50';
  c.fillText(`dekódolt:  ${dStr}`,rx0+10,50);
  c.textAlign='right';c.fillStyle=ok?'#8fd3d8':'#ff6a50';
  c.fillText(ok?(errDb?'javítva':'hibátlan'):'blokkhiba',rx0+rw-10,41);

  /* jobb alsó: blokkhiba-görbék p_B(f) */
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(rx0,gy0,rw,gh);
  const X=p=>rx0+6+(p/.35)*(rw-14),Y=v=>gy0+gh-8-Math.min(1,Math.max(0,v))*(gh-22);
  const rajzGorbe=(m,szin,lw2,dash=[])=>{
   c.save();c.strokeStyle=szin;c.lineWidth=lw2;c.setLineDash(dash);c.beginPath();
   for(let i=0;i<=70;i++){const p=i*.005,x=X(p),y=Y(pbTheo(m,p));i?c.lineTo(x,y):c.moveTo(x,y)}
   c.stroke();c.restore();
  };
  rajzGorbe('unc','rgba(185,195,220,.45)',mode==='unc'?2.4:1.2,[3,3]);
  rajzGorbe('r3','rgba(255,194,74,.75)',mode==='r3'?2.4:1.2);
  rajzGorbe('h74','#ff6a50',mode==='h74'?2.5:1.3);

  /* függőleges jelölő az aktuális f értéken + elméleti és mért pont */
  c.strokeStyle='rgba(255,194,74,.45)';c.lineWidth=1;c.setLineDash([3,3]);
  c.beginPath();c.moveTo(X(f),gy0+4);c.lineTo(X(f),gy0+gh-4);c.stroke();c.setLineDash([]);
  const pyT=Y(pbTheo(mode,f)),pyM=Y(mert);
  c.fillStyle='#ffc24a';c.beginPath();c.arc(X(f),pyT,4.5,0,Math.PI*2);c.fill();
  c.strokeStyle='#f6f1e7';c.lineWidth=1.5;c.beginPath();c.arc(X(f),pyM,7,0,Math.PI*2);c.stroke();

  c.strokeStyle='rgba(222,228,242,.34)';c.lineWidth=1;c.strokeRect(rx0,gy0,rw,gh);
  c.font='500 10px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
  c.textAlign='left';c.fillText('pB(f)',rx0+6,gy0+13);c.fillText('0',rx0+4,gy0+gh+13);
  c.textAlign='center';c.fillText('0,15',X(.15),gy0+gh+13);
  c.textAlign='right';c.fillText('f = 0,35',rx0+rw,gy0+gh+13);
  c.fillStyle='#ff6a50';c.fillText('H(7,4)',rx0+rw-6,gy0+13);
  c.fillStyle='#ffc24a';c.fillText('R₃',rx0+rw-52,gy0+13);
 }

 cv.onclick=e=>{
  const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  const hit=hitBoxes.find(b=>Math.hypot(x-b.x,y-b.y)<=b.r);
  if(hit){rx[hit.i]^=1;errMask[hit.i]^=1;dekodol();frissit();rajz()}
 };
 modes.forEach(b=>b.onclick=()=>{mode=b.dataset.mode;modes.forEach(q=>q.classList.toggle('on',q===b));kuld(mode==='h74')});
 bUj.onclick=()=>kuld(false);
 bSok.onclick=()=>{simSok();frissit();rajz()};
 cf.oninput=()=>{f=+cf.value;kuld(false)};
 cu.oninput=()=>{uVal=+cu.value;kuld(false)};
 KV.onResize(cv,rajz);kuld(true);
});
