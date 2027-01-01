'use strict';
/* III. kötet, 6. fejezet: A Hopfield-emlékezet – 7×7 pixeles asszociatív memória és Ljapunov-energia. */
KV.reg('mackay-f',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),pats=[...gy.querySelectorAll('[data-pat]')];
 const bNoise=$('[data-noise]'),bRec=$('[data-recall]'),cZ=$('[data-k=z]'),cK=$('[data-k=k]');
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');

 /* 8 db 7×7-es bináris minta (+1 / -1) */
 const RAW=[
  ['#.....#','#.....#','#.....#','#######','#.....#','#.....#','#.....#'], /* H */
  ['.#####.','#.....#','#.....#','#.....#','#.....#','#.....#','.#####.'], /* O */
  ['#.....#','.#...#.','..#.#..','...#...','..#.#..','.#...#.','#.....#'], /* X */
  ['...#...','...#...','...#...','#######','...#...','...#...','...#...'], /* + */
  ['#######','...#...','...#...','...#...','...#...','...#...','...#...'], /* T */
  ['#......','#......','#......','#......','#......','#......','#######'], /* L */
  ['#######','.....#.','....#..','...#...','..#....','.#.....','#######'], /* Z */
  ['.#.#.#.','#.#.#.#','.#.#.#.','#.#.#.#','.#.#.#.','#.#.#.#','.#.#.#.']  /* rács */
 ];
 const NEV=['H','O','X','+','T','L','Z','R'];
 const M=RAW.map(r=>r.join('').split('').map(c=>c==='#'?1:-1));
 const N=49;

 let K=3,zaj=20,akt=0,mag=29,W=[],x=M[0].slice(),eHist=[];
 let gridBox={x0:14,y0:26,cs:20};

 const rnd=()=>((mag=(mag*16807)%2147483647)/2147483647);

 function buildW(){
  W=Array.from({length:N},()=>Array(N).fill(0));
  for(let m=0;m<K;m++)for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(i!==j)W[i][j]+=M[m][i]*M[m][j];
 }
 function calcE(v){
  let s=0;for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)s+=W[i][j]*v[i]*v[j];
  return -s;
 }
 function overlap(v,mIdx){
  let s=0;for(let i=0;i<N;i++)s+=v[i]*M[mIdx][i];
  return s/N;
 }
 function addNoise(idx,seedVal){
  if(seedVal!==undefined)mag=seedVal;
  akt=idx;x=M[idx].slice();
  const nFlip=Math.round(N*zaj/100);
  const ord=[...Array(N).keys()];
  for(let i=N-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}
  for(let i=0;i<nFlip;i++)x[ord[i]]*=-1;
  eHist=[calcE(x)];
 }
 function recall(){
  eHist=[calcE(x)];
  for(let sweep=0;sweep<5;sweep++){
   let ch=0;
   for(let i=0;i<N;i++){
    let a=0;for(let j=0;j<N;j++)a+=W[i][j]*x[j];
    const nx=a>=0?1:-1;
    if(nx!==x[i]){x[i]=nx;ch++;eHist.push(calcE(x))}
   }
   if(!ch)break;
  }
  if(eHist.length<2)eHist.push(calcE(x));
 }

 function frissit(){
  cZ.value=String(zaj);cK.value=String(K);
  $('[data-v=z]').textContent=`${zaj}%`;
  $('[data-v=k]').textContent=`${K}`;
  const ov=Math.abs(overlap(x,akt))*100;
  $('[data-mk]').textContent=`${K}`;
  $('[data-en]').textContent=sz(calcE(x),0);
  $('[data-ov]').textContent=`${sz(ov,0)}%`;
  $('[data-lim]').textContent=`~${Math.round(0.138*N)}`;
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  const lw=Math.round(w*.44),rx0=lw+12,rw=w-rx0-12;
  /* BAL PANEL: 7×7 kattintható Hopfield-rács */
  c.fillStyle='rgba(8,11,20,.62)';c.fillRect(10,10,lw-10,h-20);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,lw-10,h-20);
  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('7×7 NEURON (KATTINTHATÓ)',18,24);

  const avail=Math.min(lw-32,h-56),cs=Math.floor(avail/7);
  const gx0=10+Math.round((lw-10-cs*7)/2),gy0=32+Math.round((h-48-cs*7)/2);
  gridBox={x0:gx0,y0:gy0,cs};
  for(let r=0;r<7;r++)for(let q=0;q<7;q++){
   const v=x[r*7+q],px=gx0+q*cs,py=gy0+r*cs;
   c.fillStyle=v>0?'#ffc24a':'rgba(24,32,50,.85)';
   c.fillRect(px+1,py+1,cs-2,cs-2);
   c.strokeStyle=v>0?'rgba(255,220,130,.85)':'rgba(185,195,220,.22)';
   c.lineWidth=1;c.strokeRect(px+1,py+1,cs-2,cs-2);
  }
  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='center';
  c.fillText(`cél emlék: ${NEV[akt]}`,10+(lw-10)/2,h-16);

  /* JOBB FENT: Ljapunov-energia E(t) görbe */
  const ey0=10,eh=Math.round((h-30)*.54);
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(rx0,ey0,rw,eh);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,ey0,rw,eh);
  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('LJAPUNOV-ENERGIA E(t)',rx0+8,ey0+14);

  const eMin=Math.min(...eHist)-40,eMax=Math.max(...eHist,0)+40;
  const Xe=i=>rx0+12+(i/Math.max(1,eHist.length-1))*(rw-24);
  const Ye=v=>ey0+eh-14-((v-eMin)/Math.max(1,eMax-eMin))*(eh-34);
  c.strokeStyle='#ff6a50';c.lineWidth=2.2;c.beginPath();
  eHist.forEach((v,i)=>{i?c.lineTo(Xe(i),Ye(v)):c.moveTo(Xe(i),Ye(v))});
  c.stroke();
  c.fillStyle='#ffc24a';c.beginPath();c.arc(Xe(eHist.length-1),Ye(eHist[eHist.length-1]),4,0,Math.PI*2);c.fill();
  c.textAlign='right';c.fillStyle='#ffc24a';
  c.fillText(`E = ${sz(eHist[eHist.length-1],0)}`,rx0+rw-8,ey0+14);

  /* JOBB LENT: emlék-átfedések */
  const oy0=ey0+eh+10,oh=h-oy0-10;
  c.fillStyle='rgba(6,8,14,.55)';c.fillRect(rx0,oy0,rw,oh);
  c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(rx0,oy0,rw,oh);
  c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
  c.fillText('ÁTFEDÉS AZ EMLÉKEKKEL',rx0+8,oy0+14);

  const showK=Math.min(K,4),barH=Math.max(10,Math.floor((oh-26)/showK)-4);
  for(let m=0;m<showK;m++){
   const ov=Math.abs(overlap(x,m)),by=oy0+22+m*(barH+4),bx=rx0+26,bw=rw-66;
   c.fillStyle='rgba(185,195,220,.12)';c.fillRect(bx,by,bw,barH);
   c.fillStyle=m===akt?'#ffc24a':'#5cb8be';c.fillRect(bx,by,bw*ov,barH);
   c.fillStyle='#f6f1e7';c.textAlign='left';c.fillText(NEV[m],rx0+10,by+barH-2);
   c.fillStyle='#b9c3dc';c.textAlign='right';c.fillText(`${Math.round(ov*100)}%`,rx0+rw-8,by+barH-2);
  }
 }

 cv.addEventListener('pointerdown',e=>{
  const r=cv.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;
  const col=Math.floor((px-gridBox.x0)/gridBox.cs),row=Math.floor((py-gridBox.y0)/gridBox.cs);
  if(col>=0&&col<7&&row>=0&&row<7){x[row*7+col]*=-1;eHist.push(calcE(x));frissit()}
 });

 pats.forEach(b=>b.onclick=()=>{
  pats.forEach(q=>q.classList.toggle('on',q===b));
  const idx=+b.dataset.pat;
  if(idx>=K){K=idx+1;buildW()}
  addNoise(idx,29+idx*11);recall();frissit();
 });
 bNoise.onclick=()=>{addNoise(akt,(mag*17+5)%997+1);frissit()};
 bRec.onclick=()=>{recall();frissit()};
 cZ.oninput=()=>{zaj=+cZ.value;addNoise(akt,29+akt*11);frissit()};
 cK.oninput=()=>{K=+cK.value;if(akt>=K)akt=0;buildW();addNoise(akt,29+akt*11);recall();frissit()};

 buildW();addNoise(0,29);recall();KV.onResize(cv,rajz);frissit();
});
