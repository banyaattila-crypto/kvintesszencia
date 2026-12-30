import numpy as np
from scipy.linalg import expm
pi=np.pi
H=15;T=.075*H**.75;print('T1',T,'w',2*pi/T)
for z in(.02,.05,.1,.2):
    r=np.exp(-2*pi*z/np.sqrt(1-z*z));print('zeta',z,'egy lengés',round(r,3),'10 után',round(r**10,4),'felezés lengés',round(np.log(.5)/np.log(r),1),'Td/T',round(1/np.sqrt(1-z*z),4))
def x(z,t):
    A=np.array([[0,1],[-1,-2*z]]);return np.array([ (expm(A*s)@[1,0])[0] for s in t])
t=np.linspace(0,60,12001)
for z in(.05,.3,.69,.7,1,2,5):
    q=x(z,t);i=np.where(abs(q)>.05)[0].max();print('zeta',z,'5% ido*w',round(t[min(i+1,len(t)-1)],2),'min',round(q.min(),3))
print('szobak',[ (s,round(10*np.exp(-s)+10*np.exp(-3*s),2),round(10*np.exp(-s)-10*np.exp(-3*s),2)) for s in(0,np.log(3)/2,1,2,3)])
for z in(1,2,5):print('tulcsill sajat',z,-z+np.sqrt(z*z-1),-z-np.sqrt(z*z-1))
# egyensúlyozott seprű: L=1.2 m, rúd: w^2=1.5 g/L
w=np.sqrt(1.5*9.81/1.2);print('sepru w',w,'ketszerezodes',np.log(2)/w,'1 fok->10 fok',np.arccosh(10)/w)
# boltok
for a,b in((1,.6),(1,1.2)):
    A=np.array([[-a,b],[b,-a]]);print('bolt',a,b,np.linalg.eigvals(A))
# feladatok
for M in([[1,2],[2,-2]],[[-1,2],[-2,-1]],[[-3,1],[0,-1]]):
    M=np.array(M,float);print(M.tolist(),'tau',np.trace(M),'D',np.linalg.det(M),np.linalg.eigvals(M),np.linalg.eig(M)[1].T.tolist())
# lengéscsillapító: m=350 kg, k=20 kN/m
m,k=350,20000;w=np.sqrt(k/m);print('auto w',w,'f',w/2/pi,'c krit',2*np.sqrt(k*m),'c .3',.6*np.sqrt(k*m))
