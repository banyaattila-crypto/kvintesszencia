const rk=(f,s,dt,n)=>{const o=[s.slice()];let t=0;for(let i=0;i<n;i++){const a=f(s,t),b=f(s.map((v,j)=>v+a[j]*dt/2),t+dt/2),c=f(s.map((v,j)=>v+b[j]*dt/2),t+dt/2),d=f(s.map((v,j)=>v+c[j]*dt),t+dt);s=s.map((v,j)=>v+dt/6*(a[j]+2*b[j]+2*c[j]+d[j]));t+=dt;o.push(s)}return o};
const D=Math.PI/180,inga=s=>[s[1],-Math.sin(s[0])];
const agm=(a,b)=>{for(let i=0;i<40;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];return a};
for(const A of[5,10,20,30,45,60,90,120,150,170,179]){const T=1/agm(1,Math.cos(A*D/2));
 // ellenőrzés integrálással: negyedperiódus
 let o=rk(inga,[A*D,0],.001,40000),i=o.findIndex(s=>s[0]<=0),q=(i-1+o[i-1][0]/(o[i-1][0]-o[i][0]))*.001;console.log(A,T.toFixed(5),(4*q/2/Math.PI).toFixed(5),'perc/nap',((T-1)*1440).toFixed(2))}
// szuperpozíció
for(const[a,b]of[[50,100],[40,80],[60,60],[5,5]]){const n=12600,p=rk(inga,[a*D,0],.001,n),q=rk(inga,[b*D,0],.001,n),r=rk(inga,[(a+b)*D,0],.001,n);let m=0,mi=0;p.forEach((s,i)=>{const e=Math.abs(s[0]+q[i][0]-r[i][0])/D;if(e>m){m=e;mi=i}});console.log('szup',a,b,'max',m.toFixed(1),'fok t/T0',(mi*.001/2/Math.PI).toFixed(2),'T0-nál',((p[6283][0]+q[6283][0])/D).toFixed(1),(r[6283][0]/D).toFixed(1))}
// hajtott inga
for(const g of[1.15,1.2,1.5]){for(const dt of[.01,.002]){const f=(s,t)=>[s[1],-Math.sin(s[0])-.5*s[1]+g*Math.cos(2/3*t)],N=Math.round(120/dt),p=rk(f,[.2,0],dt,N),q=rk(f,[.201,0],dt,N);const k=p.findIndex((s,i)=>Math.abs(s[0]-q[i][0])>1);console.log('hajt',g,dt,'t>1rad',(k*dt).toFixed(1),[20,40,60,80,100].map(t=>(p[Math.round(t/dt)][0]-q[Math.round(t/dt)][0]).toFixed(3)).join(' '),'x(50)',p[Math.round(50/dt)][0].toFixed(3))}}
