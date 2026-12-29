'use strict';
/* A sárkány egyetlen leírásból készül: ugyanebből lesz az arany vonalrajz (SVG) és a részecskefelhő alakja. */
const SARKANY=(()=>{
const P2=Math.PI*2,sm=(x,a,b)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const kozep=u=>[-3.15+5.55*u,.66*Math.sin(P2*1.32*u+.5)*(1-.32*u)+.62*sm(u,.72,1)-.12];
const sugar=u=>.028+.21*Math.pow(Math.sin(Math.PI*Math.min(1,u*.9+.03)),.85)*(1-.12*u);
const norm=u=>{const a=kozep(u-.004),b=kozep(u+.004),d=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/d,(b[0]-a[0])/d]};
const hat=(u,v)=>{const c=kozep(u),n=norm(u),r=sugar(u);return[c[0]+n[0]*r*v,c[1]+n[1]*r*v]};
/* a fej saját koordinátái: x előre, y felfelé */
const H=kozep(1),FI=-.12,K=.98,fej=(x,y)=>[H[0]+K*(x*Math.cos(FI)-y*Math.sin(FI)),H[1]+K*(x*Math.sin(FI)+y*Math.cos(FI))];
const bez=(p,n=22)=>[...Array(n+1)].map((_,i)=>{let q=p.map(a=>[...a]);const t=i/n;while(q.length>1)q=q.slice(1).map((b,k)=>[q[k][0]+(b[0]-q[k][0])*t,q[k][1]+(b[1]-q[k][1])*t]);return q[0]});
const F=(p,n)=>bez(p.map(a=>fej(...a)),n);
const vonal=()=>{const L=[],seq=(n,f)=>[...Array(n+1)].map((_,i)=>f(i/n));
 L.push({p:seq(120,t=>hat(t*.985,1)),w:2.4},{p:seq(120,t=>hat(t*.985,-1)),w:2.4},{p:seq(110,t=>hat(.04+t*.93,-.45)),w:1});
 for(let i=1;i<40;i++){const u=.05+i*.0232;L.push({p:bez([hat(u,.92),hat(u-.012,.25),hat(u+.012,-.45)],8),w:.8})}
 for(let i=1;i<30;i++){const u=.04+i*.031,a=hat(u,1),b=hat(u+.017,1),n=norm(u),h=sugar(u)*.85+.02;L.push({p:[a,[a[0]+n[0]*h-.07,a[1]+n[1]*h],b],w:1.3})}
 for(const[u,s,e]of[[.27,1,1],[.4,-1,.86],[.66,1,1],[.78,-1,.86]]){const a=hat(u,-.7),k=[a[0]+.2*s*e,a[1]-.3*e],f=[k[0]-.13*e,k[1]-.27*e];L.push({p:bez([hat(u-.03,-.6),[a[0]-.02,a[1]-.24*e],k],10),w:2},{p:bez([hat(u+.03,-.8),[a[0]+.2*e,a[1]-.12*e],k],10),w:2},{p:[k,f],w:2.6});for(let c=0;c<4;c++){const q=-2.75+c*.62;L.push({p:bez([f,[f[0]+.14*e*Math.cos(q),f[1]+.14*e*Math.sin(q)],[f[0]+.2*e*Math.cos(q)+.03,f[1]+.2*e*Math.sin(q)-.06]],8),w:1.6})}}
 for(let i=0;i<6;i++){const a=kozep(0),q=2.35+i*.36;L.push({p:bez([a,[a[0]+.3*Math.cos(q),a[1]+.3*Math.sin(q)],[a[0]+.62*Math.cos(q+.35),a[1]+.55*Math.sin(q+.35)]],14),w:1.4})}
 /* koponya, állkapocs, orr */
 L.push({p:[...F([[-.16,.2],[.0,.36],[.16,.32],[.26,.2]]),...F([[.26,.2],[.42,.12],[.52,.2],[.6,.22]]),...F([[.6,.22],[.74,.22],[.74,.06],[.62,.03]]),...F([[.62,.03],[.45,-.02],[.3,.05],[.1,-.05]])],w:2.6});
 L.push({p:[...F([[.1,-.05],[.3,-.06],[.42,-.13],[.56,-.13]]),...F([[.56,-.13],[.6,-.24],[.4,-.27],[.22,-.24]]),...F([[.22,-.24],[.04,-.22],[-.06,-.2],[-.16,-.2]])],w:2.4});
 for(const x of[.2,.3,.4,.5]){L.push({p:[fej(x,.02),fej(x+.025,-.05),fej(x+.05,.02)],w:1})}
 L.push({p:F([[.1,.2],[.17,.27],[.26,.24],[.3,.17]]),w:1.8},{p:F([[.12,.17],[.19,.12],[.25,.13],[.3,.17]]),w:1.4},{p:F([[.62,.17],[.66,.18],[.68,.14],[.64,.13]]),w:1.2});
 for(const o of[0,.12]){L.push({p:F([[o-.02,.31],[-.12+o,.62],[-.42+o,.72],[-.78+o,.98]]),w:2.3},{p:F([[-.3+o,.63],[-.3+o,.8],[-.36+o,.9],[-.32+o,1.04]]),w:1.7},{p:F([[-.52+o,.79],[-.66+o,.76],[-.78+o,.74],[-.92+o,.8]]),w:1.5})}
 for(const s of[1,-1])L.push({p:F([[.64,.08],[1.05,.2+.12*s],[1.12,-.35+.1*s],[1.55,-.1+.38*s]],30),w:1.5});
 for(let i=0;i<8;i++){const y=.24-i*.065;L.push({p:F([[-.12,y],[-.38,y+.16-.02*i],[-.52,y-.12],[-.95+.05*(i%3),y+.12-.09*i]],18),w:1.3})}
 for(let i=0;i<4;i++)L.push({p:F([[.36-.1*i,-.26],[.34-.1*i,-.42],[.2-.1*i,-.46],[.14-.11*i,-.66+.03*i]],12),w:1.2});
 return L};
const szem=fej(.21,.185);
return{
 /* vonalrajz; a szemet és a színt a stíluslap adja */
 svg:(cls='')=>`<svg class="sarkany ${cls}" viewBox="-405 -232 815 402" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${vonal().map(l=>`<path pathLength="1" stroke-width="${l.w}" d="M${l.p.map(q=>(q[0]*100).toFixed(1)+' '+(-q[1]*100).toFixed(1)).join('L')}"/>`).join('')}<circle cx="${szem[0]*100}" cy="${-szem[1]*100}" r="3.4" fill="currentColor" stroke="none"/></svg>`,
 pontok(n){const o=[],L=vonal(),D=L.map(l=>l.p.reduce((s,q,i)=>i?s+Math.hypot(q[0]-l.p[i-1][0],q[1]-l.p[i-1][1]):0,0)*(.6+l.w*.25)),S=D.reduce((a,b)=>a+b,0),test=Math.floor(n*.42);
  while(o.length<test){const u=Math.random();if(Math.random()>sugar(u)/.24)continue;const v=Math.sin((Math.random()-.5)*Math.PI),p=hat(u,v);o.push([p[0],p[1],sugar(u)*Math.sqrt(Math.max(0,1-v*v))*(Math.random()<.5?-1:1),0])}
  while(o.length<n-180){let r=Math.random()*S,i=0;while(r>D[i]&&i<L.length-1)r-=D[i++];const p=L[i].p,k=Math.random()*(p.length-1),j=Math.floor(k),f=k-j;o.push([p[j][0]+(p[j+1][0]-p[j][0])*f,p[j][1]+(p[j+1][1]-p[j][1])*f,(Math.random()-.5)*.05,1])}
  while(o.length<n)o.push([szem[0]+(Math.random()-.5)*.035,szem[1]+(Math.random()-.5)*.03,.06,2]);return o}}})();
