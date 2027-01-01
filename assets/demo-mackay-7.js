'use strict';
/* III. kötet, 7. fejezet: A digitális szökőkút – LT (Luby-transzformáció) hámozásos dekóder páros Tanner-gráfon. */
KV.reg('mackay-g',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),dBtns=[...gy.querySelectorAll('[data-dist]')];
 const bAdd=$('[data-add]'),bStep=$('[data-step]'),bAll=$('[data-all]'),cK=$('[data-k=k]');

 let K=8,dist='soliton',mag=37,src=[],known=[],drops=[],lastSolved=-1;

 const rnd=()=>((mag=(mag*16807)%2147483647)/2147483647);

 function sampleDeg(){
  if(dist==='uniform'){
   /* szándékosan magasabb átlagos fokszám (3..5), hogy látszódjon a hullám elakadása */
   return Math.min(K,3+Math.floor(rnd()*3));
  }
  /* kis K-ra hangolt robusztus szoliton-jellegű eloszlás */
  const u=rnd();
  if(u<0.24)return 1;
  if(u<0.68)return 2;
  if(u<0.88)return Math.min(K,3);
  return Math.min(K,4);
 }

 function makeDrop(forceDeg){
  const d=forceDeg||sampleDeg();
  const idx=[...Array(K).keys()];
  for(let i=K-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}
  const orig=idx.slice(0,d).sort((a,b)=>a-b);
  let val=0;orig.forEach(i=>{val^=src[i]});
  /* ha már vannak ismert blokkok, azokat azonnal levonjuk a friss cseppből */
  let curVal=val;
  const rem=[];
  orig.forEach(i=>{if(known[i])curVal^=src[i];else rem.push(i)});
  drops.push({orig,rem,val:curVal,used:rem.length===0});
 }

 function peelOne(){
  const dIdx=drops.findIndex(d=>!d.used&&d.rem.length===1);
  if(dIdx<0)return false;
  const dr=drops[dIdx],sIdx=dr.rem[0];
  known[sIdx]=true;lastSolved=sIdx;dr.used=true;dr.rem=[];
  drops.forEach(d=>{
   const pos=d.rem.indexOf(sIdx);
   if(pos>=0){d.rem.splice(pos,1);d.val^=src[sIdx];if(d.rem.length===0)d.used=true}
  });
  return true;
 }

 function init(seedVal){
  mag=seedVal||37;
  src=[...Array(K)].map((_,i)=>(i*5+3)%2);
  known=Array(K).fill(false);
  drops=[];lastSolved=-1;
  const initDrops=K+3;
  for(let i=0;i<initDrops;i++)makeDrop(dist==='soliton'&&i<2?1:0);
  /* nyitáskor 3 hámozási lépés, hogy egyszerre látszódjon a megoldott rész és az aktív hullám */
  if(dist==='soliton'){for(let i=0;i<3;i++)peelOne()}
  frissit();
 }

 function frissit(){
  cK.value=String(K);
  $('[data-v=k]').textContent=`${K}`;
  const solved=known.filter(Boolean).length;
  const ripple=drops.filter(d=>!d.used&&d.rem.length===1).length;
  $('[data-dk]').textContent=`${K}`;
  $('[data-dn]').textContent=`${drops.length}`;
  $('[data-ds]').textContent=`${solved}/${K}`;
  $('[data-dr]').textContent=`${ripple}`;
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  c.fillStyle='rgba(8,11,20,.62)';c.fillRect(10,10,w-20,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,w-20,h-20);

  const xL=Math.round(w*.22),xR=Math.round(w*.78),topY=36,botY=h-22;
  const sY=i=>topY+(i+.5)*(botY-topY)/K;
  const nD=Math.max(1,drops.length);
  const dY=j=>topY+(j+.5)*(botY-topY)/nD;

  /* élek (aktív és elvágott) */
  drops.forEach((d,j)=>{
   const y2=dY(j);
   d.orig.forEach(i=>{
    const y1=sY(i),alive=d.rem.includes(i),isRip=alive&&d.rem.length===1;
    c.strokeStyle=isRip?'#ff6a50':alive?'rgba(92,184,190,.55)':'rgba(185,195,220,.14)';
    c.lineWidth=isRip?2.2:alive?1.3:.9;
    c.setLineDash(alive?[]:[3,3]);
    c.beginPath();c.moveTo(xL+15,y1);c.lineTo(xR-15,y2);c.stroke();
   });
  });
  c.setLineDash([]);

  /* bal oldal: forrásblokkok (körök) */
  for(let i=0;i<K;i++){
   const y=sY(i),ok=known[i],hl=i===lastSolved;
   c.fillStyle=ok?'rgba(58,42,11,.96)':'rgba(18,26,42,.95)';
   c.beginPath();c.arc(xL,y,13,0,Math.PI*2);c.fill();
   c.strokeStyle=hl?'#f6f1e7':ok?'#ffc24a':'rgba(185,195,220,.5)';
   c.lineWidth=hl?2.4:ok?2:1.3;c.stroke();
   c.font='600 10.5px "JetBrains Mono",monospace';
   c.fillStyle=ok?'#ffc24a':'#b9c3dc';c.textAlign='center';c.textBaseline='middle';
   c.fillText(ok?String(src[i]):'?',xL,y);c.textBaseline='alphabetic';
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='right';
   c.fillText(`s${i+1}`,xL-18,y+3);
  }

  /* jobb oldal: XOR-cseppek (négyzetek) */
  drops.forEach((d,j)=>{
   const y=dY(j),deg=d.rem.length,rip=!d.used&&deg===1;
   const szB=nD>13?14:18;
   c.fillStyle=rip?'rgba(90,26,20,.95)':d.used?'rgba(16,20,30,.7)':'rgba(18,30,48,.95)';
   c.fillRect(xR-szB/2,y-szB/2,szB,szB);
   c.strokeStyle=rip?'#ff6a50':d.used?'rgba(185,195,220,.25)':'#5cb8be';
   c.lineWidth=rip?2:1.3;c.strokeRect(xR-szB/2,y-szB/2,szB,szB);
   c.font='600 9.5px "JetBrains Mono",monospace';
   c.fillStyle=rip?'#ff6a50':d.used?'rgba(185,195,220,.4)':'#f6f1e7';
   c.textAlign='center';c.textBaseline='middle';
   c.fillText(d.used?'·':String(deg),xR,y);c.textBaseline='alphabetic';
   c.font='500 9px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText(`t${j+1}`,xR+szB/2+6,y+3);
  });

  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
  c.textAlign='center';c.fillText('FORRÁSBLOKKOK',xL,24);
  c.fillText('XOR-CSEPPEK (FOKSZÁM)',xR,24);
  c.fillStyle='#ffc24a';
  c.fillText(dist==='soliton'?'SZOLITON':'EGYENLETES (3–5)',w/2,24);
 }

 dBtns.forEach(b=>b.onclick=()=>{
  dist=b.dataset.dist;dBtns.forEach(q=>q.classList.toggle('on',q===b));
  init(dist==='soliton'?37:53);
 });
 bAdd.onclick=()=>{if(drops.length<18)makeDrop(0);frissit()};
 bStep.onclick=()=>{peelOne();frissit()};
 bAll.onclick=()=>{let g=0;while(peelOne()&&g<50)g++;frissit()};
 cK.oninput=()=>{K=+cK.value;init(dist==='soliton'?37:53)};

 KV.onResize(cv,rajz);init(37);
});
