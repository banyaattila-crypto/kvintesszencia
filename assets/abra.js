'use strict';
/* Közös rajzoló segédek a számolt ábrákhoz. */
const ABRA=(()=>{
/* negyedrendű Runge–Kutta-lépés, n lépés, minden k-adik pontot tart meg */
const megold=(f,s,dt,n,k=1)=>{const o=[s.slice()];let t=0;for(let i=1;i<=n;i++){const a=f(s,t),b=f(s.map((v,j)=>v+a[j]*dt/2),t+dt/2),c=f(s.map((v,j)=>v+b[j]*dt/2),t+dt/2),d=f(s.map((v,j)=>v+c[j]*dt),t+dt);s=s.map((v,j)=>v+dt/6*(a[j]+2*b[j]+2*c[j]+d[j]));t+=dt;if(i%k===0)o.push(s)}return o};
const ut=(p,X,Y)=>'M'+p.map(q=>`${X(q).toFixed(1)} ${Y(q).toFixed(1)}`).join('L');
/* idősor: az i-edik változó az idő függvényében, a doboz bal szélétől */
const idosor=(p,i,x0,w,y0,m)=>'M'+p.map((s,j)=>`${(x0+w*j/(p.length-1)).toFixed(1)} ${(y0-m*s[i]).toFixed(1)}`).join('L');
const V='stroke:#8c1d1d',A='stroke:#a87420',K='stroke:#3a2c1c',vonal=(d,szin,w=1.7,e='')=>`<path d="${d}" style="fill:none;${szin};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round;${e}"/>`;
const doboz=(x,w,y=26,h=116)=>`<rect class="fpanel" x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`;
const sor=(a,b,n,f)=>[...Array(n+1)].map((_,i)=>f(a+(b-a)*i/n));
/* fixpont jele: be = vonzó (teli), ki = taszító (üres), fel = félig stabil */
const fix=(x,y,t,r=4.2)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${t==='be'?'#8c1d1d':'#fbf7ec'};stroke:#8c1d1d;stroke-width:1.7"/>`+(t==='fel'?`<path d="M${x} ${y-r}A${r} ${r} 0 0 0 ${x} ${y+r}Z" fill="#8c1d1d"/>`:'');
const nyil=(x,y,d,m=5)=>(x=+x,y=+y,`<path d="M${x-m*d} ${y-m*.8}L${x+m*d} ${y}L${x-m*d} ${y+m*.8}Z" fill="#3a2c1c"/>`);
return{megold,ut,idosor,V,A,K,vonal,doboz,sor,fix,nyil,FOK:Math.PI/180}})();
