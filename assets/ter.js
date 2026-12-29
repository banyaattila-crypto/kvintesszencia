'use strict';
/* Porfelhő: egyetlen részecskehalmaz, amely mind a hét könyv alakját felveszi; a 8-as alak a sárkány, amely könyvnyitáskor áll össze.
   WebGL2, additív pontok lebegőpontos képbe, kettős Kawase-fényudvar, tónusleképezés. */
const TER=(()=>{
const VS=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
layout(location=0) in vec4 r;
uniform float uT,uM,uAsp,uPx,uGain,uYaw,uPit,uZ;uniform int uA,uB;uniform vec2 uO,uMo;uniform sampler2D uTex;
out vec3 vC;out float vS;
const float PI=3.14159265,TAU=6.2831853;
const vec3 RED=vec3(1.,.2,.09),BLU=vec3(.12,.36,1.),GOL=vec3(1.,.6,.16),WHI=vec3(1.,.93,.84);
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
vec3 gauss(vec4 q){float a=sqrt(-2.*log(1.-q.x*.9999)),b=sqrt(-2.*log(1.-q.y*.9999));return vec3(a*cos(TAU*q.z),a*sin(TAU*q.z),b*cos(TAU*q.w));}
vec4 tx(int i,int row){return texelFetch(uTex,ivec2(i&511,(i>>9)+row),0);}
vec3 shape(int s,out vec3 c,out float w){
 vec4 q=vec4(h1(r.x*91.+r.y),h1(r.y*77.+r.z),h1(r.z*53.+r.w),h1(r.w*37.+r.x));vec3 g=gauss(q);w=1.;float t=uT;
 if(s==0){float u=r.x,x=(u-.5)*7.,A=1.45*exp(-u*1.05),f=x*3.3+t*1.5;
  if(r.y<.7){float d=r.z<.86?.022:.13;c=mix(WHI,GOL,u);w=r.z<.86?1.5:.5;return vec3(x,A*sin(f),A*cos(f))+g*d;}
  if(r.y<.85){c=BLU;w=1.2;return vec3(x,A*sin(f),-1.9)+g*vec3(.012,.012,.012);}
  c=RED;w=1.2;return vec3(x,-1.75,A*cos(f))+g*.012;}
 if(s==1){float f=fract(r.x+t*.045),S=.05+1.25*sqrt(f);c=f<.25?mix(WHI,GOL,f*4.):f<.6?mix(GOL,RED,(f-.25)/.35):mix(RED,BLU,(f-.6)/.4);w=.35+1.4*(1.-f)*smoothstep(0.,.04,f);float n=length(g);return g*S*(1.+.12*sin(n*9.-t));}
 if(s==2){float th=r.x*TAU,k=floor(r.y*22.)/21.,p1=-4.*th+t*.35,p2=11.*th-t*.6;vec2 p=1.35*vec2(cos(th),sin(th))+k*.68*vec2(cos(p1),sin(p1))+k*k*.26*vec2(cos(p2),sin(p2));
  c=k<.5?mix(BLU,RED,k*2.):mix(RED,GOL,k*2.-1.);w=.8+.8*step(.95,k);return vec3(p,(k-.5)*1.5+.28*k*sin(5.*th+t*.5))+g*.008;}
 if(s==3){float id=floor(r.y*340.),amp=pow(h1(id+3.),1.7)*1.6;float u=fract(r.x+t*(.02+.05*h1(id+9.)));vec2 d=vec2(0.);for(int k=1;k<4;k++){float a=(h1(id*7.+float(k))-.5)*2.,b=(h1(id*11.+float(k)*3.)-.5)*2.;d+=amp*vec2(a,b)*sin(float(k)*PI*u)/float(k);}
  if(r.z<.05){c=WHI;w=2.;return vec3(r.w<.5?-3.:3.,.45,0.)+g*.06;}
  c=amp<.12?mix(WHI,GOL,amp*8.):mix(RED,BLU,clamp(amp*1.1,0.,1.));w=amp<.12?.62:.85;return vec3((u-.5)*6.,.45-.9*sin(PI*u)+d.x,d.y)+g*.007;}
 if(s==4){vec2 p=(r.xy-.5)*vec2(5.8,4.6);if(r.z<.5)p.x=floor(p.x*7.+.5)/7.;else p.y=floor(p.y*7.+.5)/7.;float a=t*.12;vec2 A=1.25*vec2(cos(a),sin(a));float v=1./sqrt(dot(p-A,p-A)+.075)-1./sqrt(dot(p+A,p+A)+.075);
  c=mix(vec3(.3,.33,.42),v>0.?mix(RED,GOL,clamp(v*.3,0.,1.)):BLU,clamp(abs(v)*1.1,0.,1.));w=.45+.7*clamp(abs(v),0.,1.8);return vec3(p.x,v*.5,p.y)+g*.006;}
 if(s==5){float f=r.x*65000.+t*34.;f=mod(f,65000.);int i=int(f);vec4 a=tx(i,0),b=tx(i+1,0);vec3 p=mix(a.xyz,b.xyz,fract(f));p=vec3(.7*p.x+.71*p.z,p.y,-.71*p.x+.7*p.z)*1.12;float hd=pow(fract(f/1300.-t*.12),14.);
  c=mix(mix(BLU,RED,smoothstep(-.5,.5,p.x)),GOL,smoothstep(.2,1.3,p.y)*.55);c=mix(c,WHI,hd);w=.75+hd*2.6;return p+g*(r.y<.9?.007:.05);}
 if(s==6){if(r.z<.1){vec3 n=normalize(g);c=mix(WHI,GOL,.55);w=1.4;return n*.36*(1.+.05*sin(n.x*9.+t*2.));}
  if(r.z<.2){float id=floor(r.w*5.),R=2.1+.24*id,a=r.x*TAU+t*2.2*pow(R,-1.5),i=.5+.55*id,o=id*1.3;vec3 p=vec3(R*cos(a),0.,R*sin(a));p=vec3(p.x,p.z*sin(i),p.z*cos(i));p=vec3(p.x*cos(o)-p.z*sin(o),p.y,p.x*sin(o)+p.z*cos(o));c=mix(RED,GOL,pow(fract(r.x),6.));w=.35+2.5*pow(r.x,9.);return p+g*.008;}
  float R=.62+floor(r.x*46.)/46.*2.6,a=r.y*TAU+t*1.5*pow(R,-1.5);c=R<1.4?mix(GOL,WHI,(R-.62)/.8):mix(WHI,BLU,clamp((R-1.4)/1.1,0.,1.));w=.65+.55*sin(floor(r.x*46.)*2.4);return vec3(R*cos(a),0.,R*sin(a))+g*vec3(.012,.012,.012);}
 if(s==8){vec4 a=tx(int(r.x*24575.),256);float wv=.1*sin(a.x*1.5-t*2.1);c=a.w<.5?mix(RED,GOL,clamp(.35+a.z*2.2+.35*q.y,0.,1.)):a.w<1.5?mix(GOL,WHI,.45):WHI;w=a.w<.5?.62:a.w<1.5?1.35:3.;return vec3(a.x,a.y+wv,a.z+.25*sin(a.x*.9+t*.6))+g*(a.w<.5?.012:.007);}
 int i=int(r.x*65535.);vec4 a=tx(i,128);float o=t*.14;c=a.w>0.?mix(RED,GOL,.25*q.y):BLU;w=.95;vec3 p=a.xyz*(1.+.02*sin(t*1.3+a.w));return vec3(p.x*cos(o)-p.z*sin(o),p.y,p.x*sin(o)+p.z*cos(o));}
void main(){vec3 ca,cb;float wa,wb;vec3 a=shape(uA,ca,wa),b=a;float m=0.;cb=ca;wb=wa;
 if(uM>0.){b=shape(uB,cb,wb);m=clamp(uM*1.7-r.w*.7,0.,1.);m=m*m*(3.-2.*m);}
 vec3 p=mix(a,b,m);float k=4.*m*(1.-m);p+=k*.55*vec3(sin(p.y*2.3+uT+r.x*3.),sin(p.z*2.1+uT*1.1+r.y*3.),sin(p.x*2.6-uT+r.z*3.));
 float cy=cos(uYaw),sy=sin(uYaw),cp=cos(uPit),sp=sin(uPit);p=vec3(p.x*cy-p.z*sy,p.y,p.x*sy+p.z*cy);p=vec3(p.x,p.y*cp-p.z*sp,p.y*sp+p.z*cp);
 float d=uZ-p.z;vec2 s=p.xy*2.05/d;vec2 mm=(uMo-uO)*vec2(uAsp,1.);vec2 e=s-mm;float l=length(e);s+=e/(l+.02)*.13*exp(-l*l*22.);
 gl_Position=vec4(s/vec2(uAsp,1.)+uO,0.,1.);if(d<.4)gl_Position=vec4(9.);
 float coc=abs(d-uZ+.4)*.62;coc=max(0.,coc-.35);float px=uPx*(1.15+1.1*r.z*r.z)*6./d+coc*uPx*2.1;gl_PointSize=max(px,1.);
 float ar=max(1.,px*px/(uPx*uPx*2.6));vC=mix(ca,cb,m)*mix(wa,wb,m)*uGain/ar*(1.+k*.5);vS=px;}`;
const FS=`#version 300 es
precision highp float;in vec3 vC;in float vS;out vec4 o;void main(){float d=length(gl_PointCoord-.5)*2.;float a=vS<2.2?1.:smoothstep(1.,.55,d);o=vec4(vC*a,1.);}`;
const QV=`#version 300 es
out vec2 u;void main(){u=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(u*2.-1.,0.,1.);}`;
const DN=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D a;uniform vec2 h;out vec4 o;void main(){vec3 c=texture(a,u).rgb*4.;c+=texture(a,u-h).rgb+texture(a,u+h).rgb+texture(a,u+vec2(h.x,-h.y)).rgb+texture(a,u-vec2(h.x,-h.y)).rgb;o=vec4(min(c/8.,vec3(40.)),1.);}`;
const UP=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D a;uniform vec2 h;out vec4 o;void main(){vec3 c=texture(a,u+vec2(-h.x*2.,0.)).rgb+texture(a,u+vec2(h.x*2.,0.)).rgb+texture(a,u+vec2(0.,h.y*2.)).rgb+texture(a,u-vec2(0.,h.y*2.)).rgb+2.*(texture(a,u+vec2(-h.x,h.y)).rgb+texture(a,u+h).rgb+texture(a,u+vec2(h.x,-h.y)).rgb+texture(a,u-h).rgb);o=vec4(c/12.,1.);}`;
const CO=`#version 300 es
precision highp float;in vec2 u;uniform sampler2D a,b;uniform float t,dim;out vec4 o;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}
void main(){vec2 q=u-.5;float r2=dot(q,q);vec3 s=vec3(texture(a,u+q*r2*.012).r,texture(a,u).g,texture(a,u-q*r2*.012).b);vec3 c=s+texture(b,u).rgb*.62;c=1.-exp(-c*1.25);c=pow(c,vec3(.88));c*=(1.-r2*.75)*dim;c+=vec3(.011,.012,.018);c+=(n(gl_FragCoord.xy)-.5)*.022;o=vec4(c,1.);}`;
let gl,cv,P={},L={},fb=[],N=0,draw=0,W=0,H=0,asp=1,ok=false,T=0,last=0,A=5,B=5,M=0,want=5,yaw=.4,mx=0,my=0,sx=0,sy=0,ox=0,oy=0,gx=0,gy=0,dim=1,gdim=1,zoom=7.4,on=true,slow=0,frames=0,scale=1,gyors=2.1;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
const target=(w,h)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,w,h,0,gl.RGBA,gl.HALF_FLOAT,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}};
/* számolt pontok: Lorenz-pálya és az 5f hidrogénállapot (n=5, l=3, m=2) mintavétele a |ψ|² sűrűségből */
const table=()=>{const D=new Float32Array(512*304*4);let s=[1,1,20];const f=v=>[10*(v[1]-v[0]),v[0]*(28-v[2])-v[1],v[0]*v[1]-8/3*v[2]],st=()=>{const h=.006,a=f(s),b=f(s.map((v,i)=>v+h/2*a[i])),c=f(s.map((v,i)=>v+h/2*b[i])),d=f(s.map((v,i)=>v+h*c[i]));s=s.map((v,i)=>v+h/6*(a[i]+2*b[i]+2*c[i]+d[i]))};for(let i=0;i<2000;i++)st();
 for(let i=0;i<65536;i++){st();D.set([s[0]/10.5,(s[2]-25)/11.5,s[1]/14,1],i*4)}
 const cdf=(g,a,b,n=2000)=>{const c=[0];for(let i=0;i<n;i++)c.push(c[i]+g(a+(b-a)*(i+.5)/n));return()=>{const u=Math.random()*c[n];let l=0,h=n;while(h-l>1){const m=(l+h)>>1;c[m]<=u?l=m:h=m}return a+(b-a)*(l+Math.random())/n}};
 const Rr=r=>r**3*(1-r/20)*Math.exp(-r/5),rs=cdf(r=>(r*Rr(r))**2,0,62),cs=cdf(x=>((1-x*x)*x)**2,-1,1),ph=cdf(p=>Math.cos(2*p)**2,0,Math.PI*2);
 for(let i=0;i<65536;i++){const r=rs(),x=cs(),p=ph(),q=Math.sqrt(1-x*x),k=r/17.5;D.set([k*q*Math.cos(p),k*x,k*q*Math.sin(p),Math.sign((1-r/20)*x*Math.cos(2*p))],(65536+i)*4)}SARKANY.pontok(24576).forEach((q,i)=>D.set(q,(131072+i)*4));return D};
function size(){const d=Math.min(devicePixelRatio||1,1.5)*scale;const w=Math.max(2,Math.round(innerWidth*d)),h=Math.max(2,Math.round(innerHeight*d));if(w===W&&h===H)return;W=w;H=h;asp=w/h;cv.width=w;cv.height=h;fb.forEach(f=>{gl.deleteTexture(f.t);gl.deleteFramebuffer(f.f)});fb=[target(w,h)];let a=w,b=h;for(let i=0;i<6;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);fb.push(target(a,b))}}
function pass(p,src,dst,ext){gl.useProgram(p.p);gl.bindFramebuffer(gl.FRAMEBUFFER,dst?dst.f:null);gl.viewport(0,0,dst?dst.w:W,dst?dst.h:H);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,src.t);if(p.u.a)gl.uniform1i(p.u.a,0);if(p.u.h)gl.uniform2f(p.u.h,.5/src.w,.5/src.h);ext&&ext(p.u);gl.drawArrays(gl.TRIANGLES,0,3)}
function frame(now){if(!ok)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;if(!still)T+=dt;
 if(M>0){M+=dt/(B!==want?.7:gyors);if(M>=1||still){A=B;M=0}}if(M===0&&A!==want){B=want;M=still?0:.0001;if(still)A=B}
 const e=still?1:1-Math.exp(-dt*3.2);sx+=(mx-sx)*e;sy+=(my-sy)*e;ox+=(gx-ox)*e;oy+=(gy-oy)*e;dim+=(gdim-dim)*e;
 size();gl.bindFramebuffer(gl.FRAMEBUFFER,fb[0].f);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
 const p=P.pt,u=p.u,px=Math.max(1,H/900),z=zoom*(asp<.8?1.5:1);gl.useProgram(p.p);gl.bindVertexArray(L.va);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,L.tex);gl.uniform1i(u.uTex,0);
 gl.uniform1f(u.uT,T);gl.uniform1f(u.uM,M);gl.uniform1i(u.uA,A);gl.uniform1i(u.uB,B);gl.uniform1f(u.uAsp,asp);gl.uniform1f(u.uPx,px);gl.uniform1f(u.uGain,.3*110000/draw*(W*H)/(1440*900*Math.max(1,px*px))*(asp<.8?1.5:1));
 gl.uniform1f(u.uYaw,.35*Math.sin(T*.11)+.15+sx*.35);gl.uniform1f(u.uPit,.3+sy*-.22);gl.uniform1f(u.uZ,z);gl.uniform2f(u.uO,ox,oy);gl.uniform2f(u.uMo,sx,sy);gl.drawArrays(gl.POINTS,0,draw);gl.disable(gl.BLEND);gl.bindVertexArray(L.ea);
 for(let i=0;i<6;i++)pass(P.dn,fb[i],fb[i+1]);for(let i=6;i>1;i--){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);pass(P.up,fb[i],fb[i-1]);gl.disable(gl.BLEND)}
 pass(P.co,fb[0],null,u=>{gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,fb[1].t);gl.uniform1i(u.b,1);gl.uniform1f(u.t,(T*7)%10);gl.uniform1f(u.dim,dim)});
 /* ha a gép nem bírja, kevesebb pont és kisebb felbontás */
 if(++frames>40&&dt>0){slow=slow*.95+dt*.05;if(slow>.030&&frames%45===0){if(draw>30000)draw=Math.round(draw*.72);else if(scale>.6)scale*=.85}}}
const api={ok:()=>ok,shape(i){want=i;if(still&&ok)requestAnimationFrame(frame)},now:()=>B,tempo(v){gyors=v},offset(x,y){gx=x;gy=y},dim(d){gdim=d},zoom(z){zoom=z},active(v){on=v},
 init(c){cv=c;try{gl=c.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl||!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float')))throw Error('nincs WebGL2 lebegőpontos kép');gl.getExtension('OES_texture_float_linear');
  P.pt=prog(VS,FS);P.dn=prog(QV,DN);P.up=prog(QV,UP);P.co=prog(QV,CO);N=draw=innerWidth<800?45000:110000;const R=new Float32Array(N*4);for(let i=0;i<R.length;i++)R[i]=Math.random();
  L.va=gl.createVertexArray();L.ea=gl.createVertexArray();gl.bindVertexArray(L.va);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,R,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,4,gl.FLOAT,false,0,0);
  L.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,L.tex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA32F,512,304,0,gl.RGBA,gl.FLOAT,table());gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  size();ok=true;A=1;B=1;want=5}catch(e){console.warn('A porfelhő nem indult el:',e.message);c.classList.add('nogl');return}
  c.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false;c.classList.add('nogl')});
  addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX/innerWidth*2-1;my=1-e.clientY/innerHeight*2},{passive:true});
  if(still){const g=()=>{for(let i=0;i<3;i++)frame(1)};g();addEventListener('resize',g);return}
  const loop=t=>{if(on&&!document.hidden)frame(t);else last=t;requestAnimationFrame(loop)};requestAnimationFrame(loop)}};
return api})();
