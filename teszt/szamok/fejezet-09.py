import numpy as np
from scipy.optimize import brentq
def F(S,s=10.,r=28.,b=8/3):
    x,y,z=S;return np.array([s*(y-x),x*(r-z)-y,x*y-b*z])
def rk(S,h,**k):
    a=F(S,**k);c=F(S+h/2*a,**k);d=F(S+h/2*c,**k);e=F(S+h*d,**k);return S+h/6*(a+2*c+2*d+e)
def lyap(n=300000,h=.005,**k):
    S=np.array([1.,1.2,20]);
    for _ in range(6000):S=rk(S,h,**k)
    D=S+np.array([1e-8,0,0]);L=0
    for i in range(n):
        S=rk(S,h,**k);D=rk(D,h,**k)
        if i%20==19:
            d=np.linalg.norm(D-S);L+=np.log(d/1e-8);D=S+(D-S)*1e-8/d
    return L/(n*h)
l=lyap();print('λ',l,'ln10/λ',np.log(10)/l,'ln2/λ',np.log(2)/l,'dim',2+l/(l+13.667))
for r in(14,17,20,25,28,35):print('kerék b=1 r',r,round(lyap(60000,r=float(r),b=1.),3))
rh=lambda s,b:s*(s+b+3)/(s-b-1);print('rH',rh(10,8/3),rh(10,1))
for r in(28,):print('C+',np.sqrt(8/3*27),'z',27)
# hiba növekedes: meddig marad 1 alatt x hibaja, atlag tobb inditasra
S=np.array([1.,1.2,20]);
for _ in range(4000):S=rk(S,.005)
st=[]
for i in range(40*400):
    S=rk(S,.005)
    if i%400==0:st.append(S.copy())
A=np.array(st).T
for d0 in(1e-1,1e-2,1e-3,1e-4,1e-6,1e-8,1e-12):
    P=A.copy();Q=A.copy();Q[0]+=d0;T=np.full(P.shape[1],np.nan)
    for i in range(14000):
        P=rk(P,.005);Q=rk(Q,.005);m=(np.abs(P[0]-Q[0])>5)&np.isnan(T);T[m]=(i+1)*.005
        if not np.isnan(T).any():break
    print('δ0',d0,'medián idő 5-ös eltérésig',np.median(T).round(1),np.percentile(T,[10,90]).round(1))
# lepeskoz
def traj(h,T,S0=(1.,1.,1.)):
    S=np.array(S0);o=[S];
    for i in range(round(T/h)):S=rk(S,h);o.append(S)
    return np.array(o)
ref=traj(.000625,40)
for h in(.01,.005,.0025,.00125):
    a=traj(h,40);k=round(h/.000625);e=np.abs(a[:,0]-ref[::k][:len(a),0]);i=np.argmax(e>1);print('h',h,'eltér t=',i*h if e.max()>1 else None)
for h in(.02,.01,.005,.0025):
    a=traj(h,2000)[int(50/h):];print('h',h,'<z>',a[:,2].mean().round(3),'szórás x',a[:,0].std().round(3),'z max',a[:,2].max().round(1),'x>0 arány',(a[:,0]>0).mean().round(3))
# lorenz map
a=traj(.0025,400)[20000:];z=a[:,2];i=[k for k in range(1,len(z)-1) if z[k]>z[k-1] and z[k]>=z[k+1]];m=z[i];print('zmax',m.min(),m.max(),len(m));
o=np.argsort(m[:-1]);X=m[:-1][o];Y=m[1:][o];c=X[np.argmax(Y)];print('csúcs',c);sl=np.abs(np.diff(Y)/np.diff(X));print('min meredekség',np.percentile(sl[np.isfinite(sl)],[1,5,50]))
for t in np.linspace(m.min()+.1,m.max()-.1,24):
    k=np.argmin(abs(X-t));print([round(float(X[k]),2),round(float(Y[k]),2)],end=',')
print()
# szinkron
P=ref[0]+np.array([5,5,20]);S=P.copy();y,zz=S[1]+10,S[2]-8;h=.002;e0=np.hypot(10,8);out=[]
for i in range(6000):
    f=lambda v,x:np.array([x*(28-v[1])-v[0],x*v[0]-8/3*v[1]]);x0=S[0];S2=rk(S,h);xm=(x0+S2[0])/2;v=np.array([y,zz]);k1=f(v,x0);k2=f(v+h/2*k1,xm);k3=f(v+h/2*k2,xm);k4=f(v+h*k3,S2[0]);y,zz=v+h/6*(k1+2*k2+2*k3+k4);S=S2
    if (i+1)%1000==0:out.append(((i+1)*h,np.hypot(y-S[1],zz-S[2])))
print('szinkron',e0,out)
