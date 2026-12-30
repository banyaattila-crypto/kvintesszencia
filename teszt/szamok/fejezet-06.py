import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq
V=lambda x,p:x**4/4-x*x/2+p*x
def fix(p):return sorted(r.real for r in np.roots([1,0,-1,p]) if abs(r.imag)<1e-9)
print('fixp p=.2',fix(.2))
pc=2/3/3**.5
def kusz(p,b,x0=None):
    xa,xs,xf=fix(p); x0=xf if x0 is None else x0
    def el(v):
        e=lambda t,s:s[0]-xs; e.terminal=True
        g=lambda t,s:s[1]; g.terminal=True; g.direction=1
        r=solve_ivp(lambda t,s:[s[1],s[0]-s[0]**3-p-b*s[1]],(0,200),[x0,-v],events=(e,g),rtol=1e-10,atol=1e-12)
        return len(r.t_events[0])>0
    a,c=1e-6,6
    for _ in range(50):
        m=(a+c)/2
        if el(m):c=m
        else:a=m
    return c
E,A,a,h,m=2.1e11,1e-3,2,.1,100
F=E*A*(h/a)**3;T=(m*h/F)**.5
print('F',F,'T',T,'f0 Hz',2**.5/T/2/np.pi,'pkr',pc,F*pc)
for q in(0,.5,.8,.95):
    p=q*pc;f=fix(p);v0=(2*(V(f[1],p)-V(f[2],p)))**.5
    print('teher',q,'p',round(p,4),'fix',np.round(f,3),'v energia',round(v0,4),'m/s',round(v0*h/T,3),'b=.1',round(kusz(p,.1),4),'b=.3',round(kusz(p,.3),4),'freq Hz',round((3*f[2]**2-1)**.5/T/2/np.pi,2))
g=lambda p:V(fix(p)[1],p)-V(1,p)
pd=brentq(g,.01,.3848);print('dinamikus p',pd,pd/pc,'kN',F*pd,'nyereg',fix(pd)[1])
print('b mellett hirtelen teher:')
for b in(.05,.1,.2,.4):
    def ug(p):
        r=solve_ivp(lambda t,s:[s[1],s[0]-s[0]**3-p-b*s[1]],(0,400),[1,0],rtol=1e-9,atol=1e-11);return r.y[0,-1]<0
    lo,hi=pd*.95,pc*1.01
    for _ in range(30):
        q=(lo+hi)/2
        if ug(q):hi=q
        else:lo=q
    print(b,hi,hi/pc)
# medencehatar tobbszoros valtas x=1-bol v fuggvenyeben
for b in(.05,.15):
    ki=[]
    for v in np.arange(0,2.51,.01):
        r=solve_ivp(lambda t,s:[s[1],s[0]-s[0]**3-b*s[1]],(0,300),[1,-v],rtol=1e-8,atol=1e-10);ki.append(int(r.y[0,-1]>0))
    print('b',b,'váltások v:',[round(i*.01,2) for i in range(1,len(ki)) if ki[i]!=ki[i-1]])
# legellenallas
c=.1
r=solve_ivp(lambda t,s:[s[1],-s[0]-c*s[1]*abs(s[1])],(0,400),[1,0],rtol=1e-10,atol=1e-12,dense_output=True)
t=np.linspace(0,400,400001);y=r.sol(t)[0];i=[k for k in range(1,len(t)-1) if y[k]>y[k-1] and y[k]>=y[k+1]]
A1=lambda t:1/(1+4*c*t/3/np.pi)
print('lég: csúcsok',[(round(t[k]/2/np.pi,2),round(y[k],3),round(A1(t[k]),3)) for k in i[:4]+[i[7],i[11],i[15],i[31]]],'fele',3*np.pi/4/c/2/np.pi)
# ponty/karasz
al,be,ro=1.5,1.25,.8
xk=(1-al)/(1-al*be);yk=(1-be)/(1-al*be)
J=lambda x,y:np.array([[1-2*x-al*y,-al*x],[-ro*be*y,ro*(1-2*y-be*x)]])
for q in((0,0),(1,0),(0,1),(xk,yk)):
    l,v=np.linalg.eig(J(*q));print('faj',np.round(q,3),np.round(l,3),np.round((v/v[0:1]).T if abs(v[0]).min()>1e-9 else v.T,3).tolist(),'tau',np.trace(J(*q)).round(3),'det',np.linalg.det(J(*q)).round(3))
fj=lambda t,s:[s[0]*(1-s[0]-al*s[1]),ro*s[1]*(1-s[1]-be*s[0])]
for q in((.1,.1),(.1,.05),(.1,.04),(.2,.1),(.3,.15),(.05,.05),(.5,.3),(.5,.2),(.6,.3)):
    r=solve_ivp(fj,(0,400),q,rtol=1e-9,atol=1e-12);print(q,np.round(r.y[:,-1],3))
def yh(x0):
    lo,hi=1e-6,2
    for _ in range(40):
        m=(lo+hi)/2;r=solve_ivp(fj,(0,600),(x0,m),rtol=1e-9,atol=1e-12)
        if r.y[0,-1]>r.y[1,-1]:lo=m
        else:hi=m
    return hi
print('határ y(x)',[(x,round(yh(x),4)) for x in(.05,.1,.2,.3,.5,.8)])
# inga csillapitassal: hany atfordulas
for b in(.1,):
    def n(v):
        r=solve_ivp(lambda t,s:[s[1],-np.sin(s[0])-b*s[1]],(0,400),[0,v],rtol=1e-9,atol=1e-11);return round(r.y[0,-1]/2/np.pi)
    print('inga',b,[(v,n(v)) for v in(1.9,2,2.2,2.5,3,3.5,4,5)])
    for k in range(1,5):
        lo,hi=1.5,8
        for _ in range(40):
            m_=(lo+hi)/2
            if n(m_)>=k:hi=m_
            else:lo=m_
        print(' küszöb',k,round(hi,3),'×√(g/L)=1m',round(hi*9.81**.5,2))
