import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq
kap,c,z=.6,.5,.05
phi=lambda w:kap+(1-kap)*np.exp(-abs(w)/c)
Vc=c*np.log((1-kap)/(2*z*c));print('Vc',Vc)
def sim(V,x0,v0,T=400,h=.002,rec=False):
    x,v=x0,v0;st=abs(v-V)<1e-12;R=[]
    f=lambda x,v:-x-2*z*v+np.sign(V-v)*phi(V-v)
    n=int(T/h);
    for i in range(n):
        if st:
            x+=V*h;v=V
            if abs(x+2*z*V)>1:st=False;v=V-1e-9
        else:
            s=np.sign(V-v)
            g=lambda x,v:-x-2*z*v+s*phi(V-v)
            k1=(v,g(x,v));k2=(v+h/2*k1[1],g(x+h/2*k1[0],v+h/2*k1[1]));k3=(v+h/2*k2[1],g(x+h/2*k2[0],v+h/2*k2[1]));k4=(v+h*k3[1],g(x+h*k3[0],v+h*k3[1]))
            xn=x+h/6*(k1[0]+2*k2[0]+2*k3[0]+k4[0]);vn=v+h/6*(k1[1]+2*k2[1]+2*k3[1]+k4[1])
            if (V-vn)*s<=0:
                if abs(xn+2*z*V)<=1:st=True;x,v=xn,V
                else:x,v=xn,vn
            else:x,v=xn,vn
        if rec:R.append((x,v,st))
    return R if rec else (x,v,st)
def jell(V,x0,v0):
    R=np.array(sim(V,x0,v0,160,.004,True),float);R=R[len(R)*5//8:]
    amp=(R[:,0].max()-R[:,0].min())/2;s=R[:,2];up=np.where((s[1:]==1)&(s[:-1]==0))[0]
    T=np.diff(up).mean()*.004 if len(up)>2 else 0
    return round(amp,3),round(T,2),round(s.mean(),2),round(R[:,0].max(),3),round(R[:,0].min(),3)
for V in(.05,.1,.2,.4,.6,.8,1,1.03,1.06,1.1,1.2,1.3,1.4,1.5,1.7):
    e=phi(V)-2*z*V;print('V',V,'x*',round(e,3),'kis zavar',jell(V,e+.01,0),'nagy',jell(V,1-2*z*V,V))
lo,hi=1.05,3
for _ in range(9):
    m=(lo+hi)/2
    if jell(m,1-2*z*m,m)[0]>.1:lo=m
    else:hi=m
print('ciklus megszűnik V=',lo)
m,k,N,mu=200,2e6,2000,.2
xs=mu*N/k;w=(k/m)**.5;print('szán xs mm',xs*1e3,'f',w/2/np.pi,'v egység mm/s',xs*w*1e3,'Vc mm/s',Vc*xs*w*1e3,'fel',lo*xs*w*1e3)
def vdp(mu):
    f=lambda t,s:[s[1],-s[0]-mu*(s[0]**2-1)*s[1]];e=lambda t,s:s[0];e.direction=1
    r=solve_ivp(f,(0,60*max(1,mu)+100),[2,0],events=e,rtol=1e-9,atol=1e-11,method='LSODA',max_step=.05 if mu<20 else 1);q=r.t_events[0];n=len(r.t)//2
    return np.diff(q)[-1],np.abs(r.y[0][n:]).max()
for mu_ in(.1,.5,1,2,5,10,50):
    T,a=vdp(mu_);print('vdP',mu_,'T',round(T,3),'a',round(a,4),'2pi(1+mu2/16)',round(2*np.pi*(1+mu_**2/16),3),'1.614mu',round((3-2*np.log(2))*mu_,2),'jav',round((3-2*np.log(2))*mu_+7.014*mu_**(-1/3),2))
a0=.1;mu_=.1
r=solve_ivp(lambda t,s:[s[1],-s[0]-mu_*(s[0]**2-1)*s[1]],(0,120),[a0,0],rtol=1e-9,atol=1e-11,dense_output=True)
for n in(5,8,10,15):
    t=2*np.pi*n;q=np.linspace(t-3.2,t+3.2,4001);print('beáll',n,round(r.sol(q)[0].max(),3),round(2/(1+(4/a0**2-1)*np.exp(-mu_*t))**.5,3))
print('90% ciklusban',np.log((4/a0**2-1)/(1/.81-1))/mu_/2/np.pi)
