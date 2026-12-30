import numpy as np
from scipy.optimize import brentq
f=lambda x,r:r*x*(1-x)
# szuperstabil R_n es bifurkaciok
def it(r,n,x=.5):
    d=1.
    for _ in range(n):d*=r*(1-2*x);x=r*x*(1-x)
    return x,d
R=[2,1+5**.5]
for n in range(2,9):
    g=R[-1]+(R[-1]-R[-2])/4.669;h=(R[-1]-R[-2])/40
    R.append(brentq(lambda r:it(r,2**n)[0]-.5,g-h,g+h,xtol=1e-15))
print('szuperstabil',R,[ (R[i]-R[i-1])/(R[i+1]-R[i]) for i in range(1,len(R)-1)])
def pont(r,n):
    x=.5
    for _ in range(200000//n):x=it(r,n,x)[0]
    for _ in range(30):
        y,d=it(r,n,x);x-=(y-x)/(d-1)
    return x
def szorzo(r,n):return it(r,n,pont(r,n))[1]
b=[3.]
for n in range(1,7):b.append(brentq(lambda r:szorzo(r,2**n)+1,R[n]+1e-9,R[n]+(R[n+1]-R[n])*.84 if n+1<len(R) else R[n]*1.001))
print('kettőződések',b,[(b[i]-b[i-1])/(b[i+1]-b[i]) for i in range(1,len(b)-1)])
print('végtelen',b[-1]+(b[-1]-b[-2])/3.669)
for r in(2.8,3.3,3.5,3.55,3.83,3.9):
    x=.1;[x:=f(x,r) for _ in range(5000)];print(r,[round(x:=f(x,r),3) for _ in range(8)])
def ly(r,N=200000):
    x=.3;s=0
    for i in range(N+1000):
        x=r*x*(1-x)
        if i>=1000:s+=np.log(abs(r*(1-2*x))+1e-300)
    return s/N
for r in(2.8,3.3,3.5,3.6,3.7,3.83,3.9,4):print('λ',r,round(ly(r),3))
print('ablak eleje',1+8**.5); 
for r in np.arange(3.84,3.8425,.0001):
    pass
g3=lambda r:it(r,3,(lambda x:[x:=f(x,r) for _ in range(30000)][-1])(.5))[1]
# szinusz lekepezes kettozodesei  x->r sin(pi x), 0<r<1
def its(r,n,x):
    d=1.
    for _ in range(n):d*=r*np.pi*np.cos(np.pi*x);x=r*np.sin(np.pi*x)
    return x,d
RS=[.5]
RS.append(brentq(lambda r:its(r,2,.5)[0]-.5,.7,.8))
for n in range(2,8):
    d=4 if n==2 else 4.669;g=RS[-1]+(RS[-1]-RS[-2])/d;h=(RS[-1]-RS[-2])/12
    if n==2:h=(RS[-1]-RS[-2])/9
    RS.append(brentq(lambda r:its(r,2**n,.5)[0]-.5,g-h,g+h,xtol=1e-15))
print('szinusz',RS,[ (RS[i]-RS[i-1])/(RS[i+1]-RS[i]) for i in range(1,len(RS)-1)])
# alfa: d_n = f^(2^(n-1))(1/2)-1/2
D=[it(R[n],2**(n-1))[0]-.5 for n in range(1,8)];print('alfa',[D[i]/D[i+1] for i in range(len(D)-1)])
x=.5;[x:=np.cos(x) for _ in range(200)];print('cos',x,np.sin(x),np.log(.01)/np.log(np.sin(x)))
x=.5;print([round(x:=np.cos(x),4) for _ in range(10)])
# to: 200 hal, K
for r in(1.5,2.8,3.3,3.5,3.9):
    x=.1;print('tó',r,[round(1000*(x:=f(x,r))) for _ in range(14)])
# kornyezo hiba r=3.9
x,y=.1,.1001;k=0
while abs(x-y)<.1:x,y=f(x,3.9),f(y,3.9);k+=1
print('szétválás évek',k,'ln/λ',np.log(.1/1e-4)/ly(3.9))
# szakaszossag r kicsivel 3.8284 alatt
for e in(1e-3,1e-4,1e-5):
    r=1+8**.5-e;x=.5;[x:=f(x,r) for _ in range(1000)];L=[];c=0
    for _ in range(400000):
        x0=x;x=it(r,3,x)[0]
        if abs(x-x0)<.02:c+=1
        else:
            if c>3:L.append(c)
            c=0
    print('szakasz',e,np.mean(L)*3,max(L)*3)
