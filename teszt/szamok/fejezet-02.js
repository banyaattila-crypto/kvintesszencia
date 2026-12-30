const rk=(f,x,dt,n)=>{const o=[x];for(let i=0;i<n;i++){const a=f(x),b=f(x+a*dt/2),c=f(x+b*dt/2),d=f(x+c*dt);x+=dt/6*(a+2*b+2*c+d);o.push(x)}return o};
const p=(...a)=>console.log(...a);
// tartály: 6 m³/h? h' = q - c√h, magasság m, idő perc
const tart=h=>.3-.2*Math.sqrt(h);const o=rk(tart,0,.001,120000);p('tartaly h*',(.3/.2)**2,"f'",-.2/2/1.5,'tau',1/(.2/3),'h(15)',o[15000].toFixed(3),'h(30)',o[30000].toFixed(3),'h(45)',o[45000].toFixed(3),'h(60)',o[60000].toFixed(3),'95%:',(o.findIndex(h=>h>=.95*2.25)*.001).toFixed(1));
// zavar: 2.25+0.2 -> 15 perc
const z=rk(tart,2.45,.001,60000);p('zavar 0.2 -> 15p',(z[15000]-2.25).toFixed(4),'45p',(z[45000]-2.25).toFixed(4),'lin',(.2/Math.E).toFixed(4),(.2*Math.exp(-3)).toFixed(4));
// ponty
const N=t=>1000/(1+19*Math.exp(-.5*t)),pn=rk(n=>.5*n*(1-n/1000),50,.001,20000);p('ponty felút',Math.log(19)/.5,'max',.5*1000/4,'N(5)',N(5).toFixed(1),pn[5000].toFixed(1),'N(10)',N(10).toFixed(1),'exp 10 ev',(50*Math.exp(5)).toFixed(0));
// küszöb: a=.3
const a=.3,f=x=>x*(1-x)*(x-a),df=x=>-3*x*x+2*(1+a)*x-a,V=x=>x**4/4-(1+a)*x**3/3+a*x*x/2;p("f'(0,a,1)",df(0),df(a),df(1),'V',V(0),V(a).toFixed(5),V(1).toFixed(5),'gátak',V(a).toFixed(5),(V(a)-V(1)).toFixed(5),((V(a)-V(1))/V(a)).toFixed(2));
for(const x0 of[.28,.32]){const q=rk(f,x0,.01,20000);p('kuszob',x0,'t=50',q[5000].toFixed(3),'t=100',q[10000].toFixed(3),'t=200',q[20000].toFixed(3))}
// köbös lassú
const k=rk(x=>-x*x*x,1,.001,100000);p('kobos t=10',k[10000].toFixed(4),1/Math.sqrt(21),'t=100',k[100000].toFixed(4),'exp10',Math.exp(-10));
// kiürülés: h'=-c√h, h0=1 c=.2 -> 2√h0/c
p('kiürül',2/.2);
// ajtó m x''+x'+x=0
const aj=m=>{let x=1,v=0,mi=1,dt=.0005;for(let t=0;t<40;t+=dt){v+=dt*(-v-x)/m;x+=dt*v;mi=Math.min(mi,x)}return mi};p('ajto min',[.05,.25,2].map(m=>m+':'+aj(m).toFixed(4)));
// Euler / javított / RK4 : x'=x(1-x), x0=.1, t=4
const g=x=>x*(1-x),pon=1/(1+9*Math.exp(-4));p('pontos',pon.toFixed(6));
for(const dt of[1,.5,.25,.125]){let e=.1,h=.1;const n=4/dt;for(let i=0;i<n;i++){e+=dt*g(e);const y=h+dt*g(h);h+=dt/2*(g(h)+g(y))}const r=rk(g,.1,dt,n).pop();p('dt',dt,Math.abs(e-pon).toExponential(2),Math.abs(h-pon).toExponential(2),Math.abs(r-pon).toExponential(2))}
for(const dt of[.5,1.5,2.5]){let x=1,o=[1];for(let i=0;i<6;i++){x+=dt*-x;o.push(x)}p('euler -x',dt,o.map(v=>v.toFixed(2)).join(' '))}
// feladatok
let x=.5;for(let i=0;i<60;i++)x-=(Math.exp(-x)-x)/(-Math.exp(-x)-1);p('e^-x=x',x.toFixed(4),"f'",(-Math.exp(-x)-1).toFixed(4),'tau',(1/(1+x)).toFixed(3));
