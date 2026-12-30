import numpy as np
from scipy.optimize import brentq
from scipy.special import ellipk
from scipy.integrate import solve_ivp
D=np.pi/180
print('rud szog:',{l:round(brentq(lambda x:l*np.sin(x)-x,1e-3,3)/D,1) for l in(1.01,1.05,1.1,1.5,2)})
for a in(10,20,40):
    k=np.sin(a/2*D);K=ellipk(k*k);print('elastica veg',a,'P/Pkr',round((2*K/np.pi)**2,4),'w/L',round(k/K,4))
t0=2*D
for l in(0,.5,.8,.9,1,1.1):
    x=brentq(lambda x:l*np.sin(x)-x+t0,1e-6,3);print('ferde 2°',l,round(x/D,2),'lin',round(2/(1-l),2) if l<1 else '-','tau',round(1/abs(l*np.cos(x)-1),2))
print('ferde 2 fold (masik ag)',min((( x+t0)/np.sin(x)) for x in np.linspace(.05,2,20000)))
r,Km=.5,1000
for h in(0,60,100,120,124):
    s=np.sqrt(1-4*h/(r*Km));print('to',h,'N*',round(500*(1+s)),round(500*(1-s)),'tau',round(1/(r*s),1))
ev=lambda t,y:y[0];ev.terminal=True
for h in(130,150):
    s=solve_ivp(lambda t,y:[r*y[0]*(1-y[0]/Km)-h],(0,500),[1000],events=ev,rtol=1e-10);y=s.sol
    s2=solve_ivp(lambda t,y:[r*y[0]*(1-y[0]/Km)-h],(0,500),[1000],events=ev,rtol=1e-10,max_step=.01);a=s2.t[np.argmax(s2.y[0]<700)];b=s2.t[np.argmax(s2.y[0]<300)];print('osszeomlas',h,round(s.t_events[0][0],1),'700-300 kozott',round(b-a,1))
pc=2/(3*3**.5);EA=210e3*1000
print('iv pc',pc,'P kN',pc*EA*.05**3/1000,'nyulas',(1-1/3)*.05**2/2,'fesz',210e3*(1-1/3)*.05**2/2)
f=lambda x:(x-x**3-pc);print('masik oldal x',brentq(f,-1.5,-1))
# pontos (nem lapos) rúdpár
a,h=2000,100;L0=np.hypot(a,h);y=np.linspace(0,h,100001);L=np.hypot(a,y);print('pontos P kN',max(2*EA*(L0-L)/L0*y/L)/1000)
print('szubkritikus fold -1/4, x=',.5**.5)
# hernyó
x=np.linspace(1.001,40,400000);rr=2*x**3/(1+x*x)**2;kk=2*x**3/(x*x-1)
for k in(10,):
    g=lambda x:2*x**3/(x*x-1)-k;x1=brentq(g,1.001,3**.5);x2=brentq(g,3**.5,40);R=lambda x:2*x**3/(1+x*x)**2;print('hernyo k=10: r',R(x1),R(x2),'x',x1,x2)
    for q in(.5,):print('r=.5 gyokok',np.roots([-q/k,q,-q/k-1,q]))
    r1=R(x1);print('ugras cel',np.roots([-r1/k,r1,-r1/k-1,r1]));r2=R(x2);print('vissza cel',np.roots([-r2/k,r2,-r2/k-1,r2]))
print('jarvany i*',{R:round(1-1/R,3) for R in(1.1,1.5,2,4)})
