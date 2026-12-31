'use strict';
/* III. kötet, 4. fejezet: Üzenetek a rácson – Viterbi min–összeg üzenetátadás és korlátozott (RLL) csatornák. */
KV.reg('mackay-d',gy=>{
 const cv=gy.querySelector('canvas'),$=s=>gy.querySelector(s),modes=[...gy.querySelectorAll('[data-mode]')];
 const bUj=$('[data-uj]'),c1=$('[data-k=a]'),l1=$('[data-l1]'),rs=[...gy.querySelectorAll('.readout>span')];
 const sz=(v,n)=>v.toFixed(n).replace('.',',').replace('-','−');
 let mode='viterbi',step=5,Nlen=10,seed=17;

 /* determinisztikus PRNG a rács súlyaihoz */
 function genGrid(mag){
  let s=mag;
  const r=()=>((s=(s*16807)%2147483647)%9)+1;
  /* 6 oszlop: 0:[S], 1:[0,1,2], 2:[0,1,2], 3:[0,1,2], 4:[0,1,2], 5:[T] */
  const w0=[r(),r(),r()];
  const mid=[0,1,2].map(()=>[0,1,2].map(()=>[r(),r(),r()]));
  const w4=[r(),r(),r()];
  return{w0,mid,w4};
 }
 let G=genGrid(seed);

 function solveViterbi(){
  const cost=[[0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0]];
  const prev=[[0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0]];
  for(let j=0;j<3;j++){cost[1][j]=G.w0[j];prev[1][j]=0}
  for(let t=1;t<=3;t++){
   for(let j=0;j<3;j++){
    let best=1e9,bp=0;
    for(let i=0;i<3;i++){const v=cost[t][i]+G.mid[t-1][i][j];if(v<best){best=v;bp=i}}
    cost[t+1][j]=best;prev[t+1][j]=bp;
   }
  }
  let best=1e9,bp=0;
  for(let i=0;i<3;i++){const v=cost[4][i]+G.w4[i];if(v<best){best=v;bp=i}}
  cost[5][0]=best;prev[5][0]=bp;
  const path=[0,0,0,0,0,0];
  path[5]=0;path[4]=prev[5][0];
  for(let t=4;t>=2;t--)path[t-1]=prev[t][path[t]];
  path[0]=0;
  return{cost,prev,path};
 }

 /* RLL szavak száma átmeneti mátrixból */
 const RLL={
  rll11:{nev:'11 TILTOTT (FIBONACCI)',lam:(1+Math.sqrt(5))/2,M:[[1,1],[1,0]],st:['0','1']},
  rll111:{nev:'111 TILTOTT (TRIBONACCI)',lam:1.8392867552,M:[[1,1,0],[1,0,1],[1,0,0]],st:['0','1','11']},
  rll13:{nev:'RLL (1,3) KORLÁT',lam:1.4655712319,M:[[0,1,0,0],[1,0,1,0],[1,0,0,1],[1,0,0,0]],st:['1','10','100','1000']}
 };
 function rllCounts(key,maxN){
  const M=RLL[key].M,k=M.length;
  let v=Array(k).fill(1);
  /* N=1 esetén érvényes 1-bites szavak száma: rll11->2, rll111->2, rll13->2 (kezdő állapotokból 1 lépés vagy állapotösszeg) */
  /* MacKay konvenció: tetszőleges induló állapotból N-1 lépés, vagy üres szóból N bit */
  const out=[];
  if(key==='rll11'){let a=2,b=3;out.push(a,b);for(let i=3;i<=maxN;i++){const c=a+b;out.push(c);a=b;b=c}}
  else if(key==='rll111'){let a=2,b=4,c=7;out.push(a,b,c);for(let i=4;i<=maxN;i++){const d=a+b+c;out.push(d);a=b;b=c;c=d}}
  else{
   /* (1,3)-RLL: minden '1' után 1..3 '0'. Szabadon indulhat bármely állapotból */
   v=[1,0,0,0];/* indulás bármely állapotból: W_N = 1^T M^N 1 / norm helyett pontos számlálás */
   let dp=[1,1,1,1];
   for(let i=1;i<=maxN;i++){
    const ndp=Array(k).fill(0);
    for(let a=0;a<k;a++)for(let b=0;b<k;b++)if(M[a][b])ndp[b]+=dp[a];
    dp=ndp;out.push(dp.reduce((p,q)=>p+q,0));
   }
  }
  return out;
 }

 function frissit(){
  if(mode==='viterbi'){
   l1.textContent='lépés (t)';c1.min='0';c1.max='5';c1.step='1';c1.value=String(step);
   $('[data-v=a]').textContent=`${step} / 5`;
   const sol=solveViterbi();
   const ops=step===0?0:step===1?3:step<=4?3+(step-1)*9:33;
   rs[0].firstChild.nodeValue='lépés: ';rs[1].firstChild.nodeValue='min. költség: ';rs[2].firstChild.nodeValue='összeadás: ';rs[3].firstChild.nodeValue='összes út: ';
   $('[data-r1]').textContent=`${step}/5`;
   $('[data-r2]').textContent=step>=5?`${sol.cost[5][0]}`:'…';
   $('[data-r3]').textContent=`${ops}`;
   $('[data-r4]').textContent='81';
  }else{
   l1.textContent='szóhossz (N)';c1.min='2';c1.max='16';c1.step='1';c1.value=String(Nlen);
   $('[data-v=a]').textContent=`${Nlen}`;
   const cfg=RLL[mode],ws=rllCounts(mode,16),wn=ws[Nlen-1],rate=Math.log2(wn)/Nlen,C=Math.log2(cfg.lam);
   rs[0].firstChild.nodeValue='hossz N: ';rs[1].firstChild.nodeValue='szavak W: ';rs[2].firstChild.nodeValue='log₂W/N: ';rs[3].firstChild.nodeValue='C = log₂λ: ';
   $('[data-r1]').textContent=`${Nlen}`;
   $('[data-r2]').textContent=`${wn}`;
   $('[data-r3]').textContent=sz(rate,3);
   $('[data-r4]').textContent=`${sz(C,3)} bit`;
  }
  rajz();
 }

 function rajz(){
  const k=KV.fit(cv),c=k.ctx,w=k.w,h=k.h;if(w<60||h<60)return;
  c.clearRect(0,0,w,h);c.lineCap=c.lineJoin='round';

  if(mode==='viterbi'){
   const sol=solveViterbi();
   c.fillStyle='rgba(8,11,20,.62)';c.fillRect(10,10,w-20,h-20);
   c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,10,w-20,h-20);
   const padX=34,xs=[0,1,2,3,4,5].map(i=>padX+i*(w-2*padX)/5);
   const ys=[h*.24,h*.52,h*.80],ym=h*.52;
   const pos=(col,idx)=>col===0?[xs[0],ym]:col===5?[xs[5],ym]:[xs[col],ys[idx]];

   /* élek rajzolása */
   const drawEdge=(c0,i0,c1i,i1,wt)=>{
    const[x0,y0]=pos(c0,i0),[x1,y1]=pos(c1i,i1);
    const active=c1i<=step;
    const isWin=active&&sol.prev[c1i][i1]===i0;
    const isOpt=step>=5&&sol.path[c0]===i0&&sol.path[c1i]===i1;
    c.strokeStyle=isOpt?'#ffc24a':isWin?'#5cb8be':'rgba(185,195,220,.22)';
    c.lineWidth=isOpt?3.2:isWin?1.7:1;
    c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
    /* élsúly középtájon (enyhe eltolással, hogy ne fedjék egymást) */
    const t=i0===i1?.5:i0<i1?.34:.66;
    const mx=x0+(x1-x0)*t,my=y0+(y1-y0)*t-5;
    c.font=isOpt?'700 10px "JetBrains Mono",monospace':'500 9px "JetBrains Mono",monospace';
    c.fillStyle=isOpt?'#ffc24a':isWin?'#d8e8f0':'rgba(185,195,220,.55)';
    c.textAlign='center';c.fillText(String(wt),mx,my);
   };
   for(let j=0;j<3;j++)drawEdge(0,0,1,j,G.w0[j]);
   for(let t=1;t<=3;t++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)drawEdge(t,i,t+1,j,G.mid[t-1][i][j]);
   for(let i=0;i<3;i++)drawEdge(4,i,5,0,G.w4[i]);

   /* csúcsok */
   for(let col=0;col<=5;col++){
    const cnt=col===0||col===5?1:3;
    for(let i=0;i<cnt;i++){
     const[x,y]=pos(col,i);
     const reached=col<=step;
     const isOpt=step>=5&&sol.path[col]===i;
     c.fillStyle=isOpt?'#3a2a0b':reached?'rgba(18,30,48,.96)':'rgba(16,20,32,.9)';
     c.beginPath();c.arc(x,y,13,0,Math.PI*2);c.fill();
     c.strokeStyle=isOpt?'#ffc24a':reached?'#5cb8be':'rgba(185,195,220,.45)';
     c.lineWidth=isOpt?2.4:1.5;c.stroke();
     c.font='600 10.5px "JetBrains Mono",monospace';
     c.fillStyle=isOpt?'#ffc24a':'#f6f1e7';c.textAlign='center';c.textBaseline='middle';
     const txt=col===0?'S':reached?String(sol.cost[col][i]):col===5?'T':'·';
     c.fillText(txt,x,y);c.textBaseline='alphabetic';
    }
    c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='center';
    c.fillText(col===0?'S':col===5?'T':`t=${col}`,xs[col],25);
   }
  }else{
   /* RLL mód: balra állapotgráf, jobbra log2(W_N)/N konvergencia */
   const cfg=RLL[mode],ws=rllCounts(mode,16),C=Math.log2(cfg.lam);
   const lw=Math.round(w*.44),rx0=lw+14,rw=w-rx0-12;
   c.fillStyle='rgba(10,13,22,.65)';c.fillRect(10,12,lw-10,h-24);
   c.strokeStyle='rgba(222,228,242,.26)';c.lineWidth=1;c.strokeRect(10,12,lw-10,h-24);
   c.font='500 10px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='left';
   c.fillText(cfg.nev,18,28);

   /* állapotcsúcsok körben */
   const kSt=cfg.st.length,cx=10+(lw-10)/2,cy=h*.55,rad=kSt===2?lw*.22:Math.min(lw*.26,h*.24);
   const pts=cfg.st.map((_,i)=>{
    const ang=kSt===2?(i===0?Math.PI:0):-Math.PI/2+i*Math.PI*2/kSt;
    return[cx+rad*Math.cos(ang),cy+rad*Math.sin(ang)];
   });
   /* átmenet élek */
   for(let a=0;a<kSt;a++)for(let b=0;b<kSt;b++){
    if(!cfg.M[a][b])continue;
    const[x0,y0]=pts[a],[x1,y1]=pts[b];
    c.strokeStyle=b===0?'#5cb8be':'#ffc24a';c.lineWidth=1.7;
    if(a===b){
     c.beginPath();c.arc(x0-16,y0,13,0,Math.PI*2);c.stroke();
    }else{
     const dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy)||1,nx=-dy/len,ny=dx/len;
     const bend=cfg.M[b][a]?15:0;
     const mx=(x0+x1)/2+nx*bend,my=(y0+y1)/2+ny*bend;
     c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.stroke();
    }
   }
   pts.forEach(([x,y],i)=>{
    c.fillStyle='rgba(18,28,44,.96)';c.beginPath();c.arc(x,y,15,0,Math.PI*2);c.fill();
    c.strokeStyle='#f6f1e7';c.lineWidth=1.5;c.stroke();
    c.font='600 10px "JetBrains Mono",monospace';c.fillStyle='#f6f1e7';c.textAlign='center';c.textBaseline='middle';
    c.fillText(cfg.st[i],x,y);c.textBaseline='alphabetic';
   });
   c.font='500 9.5px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';c.textAlign='center';
   c.fillText(`λₘₐₓ = ${sz(cfg.lam,4)}`,cx,h-20);

   /* jobb oldal: log2(W_N)/N konvergencia */
   const gy0=12,gh=h-38;
   c.fillStyle='rgba(6,8,14,.55)';c.fillRect(rx0,gy0,rw,gh);
   c.strokeStyle='rgba(222,228,242,.30)';c.lineWidth=1;c.strokeRect(rx0,gy0,rw,gh);
   const X=n=>rx0+12+((n-2)/14)*(rw-24),Y=v=>gy0+gh-12-Math.max(0,Math.min(1,(v-.4)/.7))*(gh-30);
   /* kapacitás aszimptota */
   c.strokeStyle='rgba(255,194,74,.65)';c.lineWidth=1.2;c.setLineDash([4,3]);
   c.beginPath();c.moveTo(rx0+8,Y(C));c.lineTo(rx0+rw-8,Y(C));c.stroke();c.setLineDash([]);
   /* konvergencia görbe */
   c.strokeStyle='#ff6a50';c.lineWidth=2.2;c.beginPath();
   for(let n=2;n<=16;n++){const v=Math.log2(ws[n-1])/n;n===2?c.moveTo(X(n),Y(v)):c.lineTo(X(n),Y(v))}
   c.stroke();
   for(let n=2;n<=16;n++){
    const v=Math.log2(ws[n-1])/n,sel=n===Nlen;
    c.fillStyle=sel?'#ffc24a':'#ff6a50';c.beginPath();c.arc(X(n),Y(v),sel?5.5:2.5,0,Math.PI*2);c.fill();
    if(sel){c.strokeStyle='#f6f1e7';c.lineWidth=1.8;c.stroke()}
   }
   c.font='500 10px "JetBrains Mono",monospace';c.fillStyle='#b9c3dc';
   c.textAlign='left';c.fillText('log₂(Wₙ) / N',rx0+8,gy0+15);c.fillText('N=2',rx0+6,gy0+gh+13);
   c.textAlign='center';c.fillText('9',X(9),gy0+gh+13);
   c.textAlign='right';c.fillText('N=16',rx0+rw,gy0+gh+13);
   c.fillStyle='#ffc24a';c.fillText(`C = ${sz(C,3)} bit`,rx0+rw-8,gy0+15);
  }
 }

 modes.forEach(b=>b.onclick=()=>{
  mode=b.dataset.mode;modes.forEach(q=>q.classList.toggle('on',q===b));
  frissit();
 });
 bUj.onclick=()=>{
  if(mode!=='viterbi'){mode='viterbi';modes.forEach(q=>q.classList.toggle('on',q.dataset.mode==='viterbi'))}
  seed=(seed*31+7)%997+1;G=genGrid(seed);step=5;frissit();
 };
 c1.oninput=()=>{if(mode==='viterbi')step=+c1.value;else Nlen=+c1.value;frissit()};
 KV.onResize(cv,rajz);frissit();
});
