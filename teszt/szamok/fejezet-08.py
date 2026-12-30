import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq
A1,A3,A5,A7=2.69,168,6270,59900
g=lambda z:.75*A3/A1*z-.625*A5/A1*z**2+35/64*A7/A1*z**3
zz=np.roots([3*35/64*A7/A1,-2*.625*A5/A1,.75*A3/A1]);print('hajtások z',zz,[ (1/(1-g(z)),z**.5/(1-g(z))) for z in zz])
def agak(u):
    r=np.roots([35/64*A7/A1,-.625*A5/A1,.75*A3/A1,-(1-1/u)]);return sorted(float(np.sqrt(x.real)*u) for x in r if abs(x.imag)<1e-9 and x.real>0)
for u in(1.02,1.05,1.1,1.2,1.3,1.5,1.7,1.8,1.9,2,2.5,3):print(u,np.round(agak(u),4))
eps=.08
def F(u):return lambda t,s:[s[1],-s[0]+eps*((u-1)*s[1]-A3/A1*s[1]**3/u+A5/A1*s[1]**5/u**3-A7/A1*s[1]**7/u**5)]
def amp(u,a0):
    r=solve_ivp(F(u),(0,1500),[a0,0],rtol=1e-8,atol=1e-10,t_eval=np.linspace(1480,1500,4000));return np.abs(r.y[0]).max()
for u,a0 in((.9,.3),(1.1,.02),(1.5,.02),(1.5,.8),(1.9,.02),(1.8,.02),(1.26,.6),(1.22,.6),(2.5,.02)):print('ODE',u,a0,round(amp(u,a0),4))
h,m,f,z,rho=.1,11.9,2,.003,1.25;w=2*np.pi*f;U0=4*m*z*w/(rho*h*A1)
print('U0',U0,U0*3.6,'EN aG=10',4*m*z*w/(rho*h*10),'egység cm',U0/w*100,'red. seb',U0/f/h,'örvény St .12',f*h/.12)
u1,u2=sorted(1/(1-g(z_)) for z_ in zz);print('u',u1,u2,'m/s',u1*U0,u2*U0,'cm',[round(a*U0/w*100,1) for a in agak(u2-1e-6)],[round(a*U0/w*100,1) for a in agak(u1+1e-6)],[ (u,[round(a*U0/w*100,1) for a in agak(u)]) for u in(1.1,1.5,2)])
# motoros inga
al=.3
def forog(I,v0):
    r=solve_ivp(lambda t,s:[s[1],I-np.sin(s[0])-al*s[1]],(0,400),[0,v0],rtol=1e-8,atol=1e-10);return (r.y[0,-1]-np.interp(300,r.t,r.y[0]))/100
lo,hi=.1,.9
for _ in range(30):
    q=(lo+hi)/2
    if forog(q,I0:=q/al+1)>.05:hi=q
    else:lo=q
print('inga Ic',hi,4*al/np.pi)
for I in(.4,.5,.8,1.05,1.2):print(I,'gyors',round(forog(I,I/al+1),3),'állóról',round(forog(I,0),3),I/al)
# homoklin periodus
for d in(1e-1,1e-2,1e-3,1e-4):print(d,'T',round(2*np.pi/forog(hi+d,5),2))
# Lengyel
a=10
for b in(4,3.4,3,2):
    r=solve_ivp(lambda t,s:[a-s[0]-4*s[0]*s[1]/(1+s[0]**2),b*s[0]*(1-s[1]/(1+s[0]**2))],(0,200),[2.2,5],rtol=1e-9,atol=1e-10,events=lambda t,s:s[0]-2);print('b',b,'x',r.y[0][r.t>150].min().round(2),r.y[0][r.t>150].max().round(2),'T',np.diff(r.t_events[0])[-2:].sum().round(2) if len(r.t_events[0])>3 else 0)
# atlo szorzo
for z_ in(.05,.1):print('szorzó',np.exp(-2*np.pi*z_))
