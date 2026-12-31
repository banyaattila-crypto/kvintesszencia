'use strict';
/* III. kötet, 2. fejezet: A tömörítőgép – élő Huffman-fa és aritmetikai intervallum-szűkítés. */
KV.reg('mackay-b',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),presets=[...gy.querySelectorAll('[data-preset]')];
 const bMsg=$('[data-msg]'),cPa=$('[data-k=pa]'),cF=$('[data-k=ferde]');
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');
 const NEV=['A','B','C','D'];
 const MSGS=['ABAC','AAAA','BCAD','AABA'];
 const ELO={egyen:[.25,0],lepcs:[.50,.40],elfog:[.70,.45],ext:[.91,.65]};
 let pA=.50,ferde=.40,mi=0,probs=[.5,.25,.15,.1],codes=['0','10','110','111'],root=null;

 function szamolProbs(){
  const rem=1-pA;
  /* B, C, D arányai a ferdeség függvényében (0: egyenlő, 0,40: 25/15/10 arány) */
  const r=1+ferde*1.5;
  const w=[r*r,r,1],sw=w[0]+w[1]+w[2];
  probs=[pA,rem*w[0]/sw,rem*w[1]/sw,rem*w[2]/sw];
 }

 function epitHuffman(){
  let nodes=probs.map((p,i)=>({p,id:i,nev:NEV[i],l:null,r:null}));
  let nextId=4;
  while(nodes.length>1){
   nodes.sort((a,b)=>a.p-b.p||a.id-b.id);
   const a=nodes.shift(),b=nodes.shift();
   const bal=b.id<a.id?b:a,jobb=bal===b?a:b;
   nodes.push({p:a.p+b.p,id:nextId++,nev:null,l:bal,r:jobb});
  }
  root=nodes[0];codes=['','','',''];
  const jar=(nd,c)=>{
   if(!nd)return;
   if(nd.nev!==null){codes[nd.id]=c||'0';return}
   jar(nd.l,c+'0');jar(nd.r,c+'1');
  };
  jar(root,'');
 }

 const ent=()=>probs.reduce((s,p)=>p>0?s-p*Math.log2(p):s,0);
 const avgL=()=>probs.reduce((s,p,i)=>s+p*codes[i].length,0);
 const kraft=()=>codes.reduce((s,c)=>s+Math.pow(2,-c.length),0);

 function frissit(){
  szamolProbs();epitHuffman();
  cPa.value=pA.toFixed(2);cF.value=ferde.toFixed(2);
  $('[data-v=pa]').textContent=sz(pA,2);
  $('[data-v=ferde]').textContent=sz(ferde,2);
  const H=ent(),L=avgL(),eta=L>0?H/L*100:100;
  $('[data-h]').textContent=`${sz(H,2)} bit`;
  $('[data-l]').textContent=`${sz(L,2)} bit`;
  $('[data-eta]').textContent=`${sz(eta,1)}%`;
  $('[data-kr]').textContent=sz(kraft(),2);
  bMsg.textContent=`Szó: ${MSGS[mi]}`;
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';
  const lw=Math.round(w*.47),rx0=lw+14,rw=w-rx0-12;

  /* bal oldal: élő Huffman-kódfa */
  c.fillStyle='rgba(10,13,22,.65)';c.fillRect(10,12,lw-10,h-24);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,12,lw-10,h-24);
  c.font='500 11px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('HUFFMAN-KÓDFA',18,28);

  const depth=nd=>nd&&nd.nev===null?1+Math.max(depth(nd.l),depth(nd.r)):0;
  const maxD=Math.max(1,depth(root));
  const yTop=48,yBot=h-42,dy=(yBot-yTop)/maxD;
  const drawNode=(nd,x0,x1,d)=>{
   const x=(x0+x1)/2,y=yTop+d*dy;
   if(nd.nev===null){
    const xm=(x0+x1)/2;
    const lx=(x0+xm)/2,rx=(xm+x1)/2,ny=y+dy;
    c.strokeStyle='rgba(185,195,220,.45)';c.lineWidth=1.4;
    c.beginPath();c.moveTo(x,y);c.lineTo(lx,ny);c.moveTo(x,y);c.lineTo(rx,ny);c.stroke();
    c.font='600 10px "JetBrains Mono",monospace';c.fillStyle='#ffc24a';c.textAlign='center';
    c.fillText('0',(x+lx)/2-7,(y+ny)/2);c.fillText('1',(x+rx)/2+7,(y+ny)/2);
    drawNode(nd.l,x0,xm,d+1);drawNode(nd.r,xm,x1,d+1);
    c.fillStyle='rgba(20,28,44,.95)';c.beginPath();c.arc(x,y,11,0,Math.PI*2);c.fill();
    c.strokeStyle='rgba(185,195,220,.55)';c.lineWidth=1.2;c.stroke();
    c.font='500 9px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textBaseline='middle';
    c.fillText(sz(nd.p,2),x,y);c.textBaseline='alphabetic';
   }else{
    c.fillStyle='rgba(36,24,18,.95)';c.beginPath();c.arc(x,y,12,0,Math.PI*2);c.fill();
    c.strokeStyle=nd.id===0?'#ff6a50':'#ffc24a';c.lineWidth=2;c.stroke();
    c.font='600 11px "JetBrains Mono",monospace';c.fillStyle='#f6f1e7';c.textAlign='center';c.textBaseline='middle';
    c.fillText(nd.nev,x,y);c.textBaseline='alphabetic';
    c.font='600 10px "JetBrains Mono",monospace';c.fillStyle='#ffc24a';
    c.fillText(codes[nd.id],x,y+22);
    c.font='500 8.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
    c.fillText(sz(nd.p,2),x,y+32);
   }
  };
  drawNode(root,16,lw-6,0);

  /* jobb felső: aritmetikai kódolás 4 lépcsős intervallum-szűkítése */
  const topH=Math.round((h-34)*.62),gy0=12+topH+10,gh=h-gy0-12;
  c.fillStyle='rgba(10,13,22,.65)';c.fillRect(rx0,12,rw,topH);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,12,rw,topH);
  const msg=MSGS[mi];
  c.font='500 10.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText(`ARITMETIKAI INTERVALLUM (${msg})`,rx0+8,27);

  const bx=rx0+10,bw=rw-20,barH=14,stepY=(topH-52)/4;
  const cols=['rgba(255,106,80,.42)','rgba(255,194,74,.38)','rgba(110,185,190,.38)','rgba(185,195,220,.30)'];
  let lo=0,hi=1;
  for(let s=0;s<4;s++){
   const y=36+s*stepY,idx=NEV.indexOf(msg[s]),wInt=hi-lo;
   let acc=0,sel0=0,sel1=0;
   for(let j=0;j<4;j++){
    const x0=bx+acc*bw,ww=probs[j]*bw;
    c.fillStyle=cols[j];c.fillRect(x0,y,ww,barH);
    if(j===idx){sel0=x0;sel1=x0+ww}
    c.strokeStyle='rgba(222,228,242,.28)';c.lineWidth=.8;c.strokeRect(x0,y,ww,barH);
    if(ww>16){c.font='600 9px "JetBrains Mono",monospace';c.fillStyle='#f6f1e7';c.textAlign='center';c.fillText(NEV[j],x0+ww/2,y+10.5)}
    acc+=probs[j];
   }
   c.strokeStyle='#ffc24a';c.lineWidth=2;c.strokeRect(sel0,y,sel1-sel0,barH);
   if(s<3){
    c.strokeStyle='rgba(255,194,74,.35)';c.lineWidth=1;c.setLineDash([2,2]);
    c.beginPath();c.moveTo(sel0,y+barH);c.lineTo(bx,y+stepY);c.moveTo(sel1,y+barH);c.lineTo(bx+bw,y+stepY);c.stroke();c.setLineDash([]);
   }
   let cum=0;for(let j=0;j<idx;j++)cum+=probs[j];
   lo=lo+wInt*cum;hi=lo+wInt*probs[idx];
  }
  const ideal=-Math.log2(Math.max(1e-9,hi-lo));
  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#ffc24a';c.textAlign='left';
  c.fillText(`[${sz(lo,3)}; ${sz(hi,3)})  ideális: ${sz(ideal,2)} bit`,rx0+8,12+topH-7);

  /* jobb alsó: H(X) vs L_Huffman vs 2 bit összehasonlító sáv */
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(rx0,gy0,rw,gh);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,gy0,rw,gh);
  const H=ent(),L=avgL(),sx=rx0+70,sw=rw-84,bh=13;
  const sor=(lbl,val,y,szin)=>{
   c.font='500 10px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='right';c.fillText(lbl,sx-8,y+10);
   c.fillStyle=szin;c.fillRect(sx,y,Math.max(2,Math.min(1,val/2.2)*sw),bh);
   c.fillStyle='#f6f1e7';c.textAlign='left';c.fillText(sz(val,2),sx+Math.min(1,val/2.2)*sw+5,y+10);
  };
  const midY=gy0+Math.max(8,(gh-52)/2);
  sor('H(X)',H,midY,'#5cb8be');
  sor('Huffman',L,midY+19,'#ff6a50');
  sor('Fix 2 bit',2,midY+38,'rgba(185,195,220,.45)');
 }

 presets.forEach(b=>b.onclick=()=>{const p=ELO[b.dataset.preset];pA=p[0];ferde=p[1];presets.forEach(q=>q.classList.toggle('on',q===b));frissit()});
 bMsg.onclick=()=>{mi=(mi+1)%MSGS.length;frissit()};
 cPa.oninput=()=>{pA=+cPa.value;presets.forEach(q=>q.classList.remove('on'));frissit()};
 cF.oninput=()=>{ferde=+cF.value;presets.forEach(q=>q.classList.remove('on'));frissit()};
 KV.onResize(cv,rajz);frissit();
});
