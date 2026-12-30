import numpy as np
from scipy.integrate import solve_ivp,quad
pi=np.pi
print('mutatok',720/11,'perc')
for a in(0,.5,.9,.99,.999):
    T=1/np.sqrt(1-a*a) if a else 1;N=quad(lambda t:1/(1-a*np.sin(t)),0,2*pi,limit=500,points=[pi/2])[0]/2/pi;ap=(pi*np.sqrt(2)/np.sqrt(1-a))/(2*pi) if a else 0;print('T/T0',a,round(T,3),round(N,3),'kozelites',round(ap,3))
a=.99;f=quad(lambda t:1/(1-a*np.sin(t)),pi/2-pi/6,pi/2+pi/6)[0]/(2*pi/np.sqrt(1-a*a));print('ido hanyad ±30° a=.99',f)
print('to becsles 700-300',2/np.sqrt(5*.0005)*np.arctan(200*np.sqrt(.0005/5)),'teljes',pi/np.sqrt(5*.0005))
for g in(1.01,1.1,1.5,3):print('inga atlag',g,round(np.sqrt(g*g-1),3),'arany',round(np.sqrt(g*g-1)/g,3))
w=2*pi/.9;A=.1*w
print('befogas periodus',2*pi/(w+A),2*pi/(w-A))
for T in(.85,.8,.95):
    O=2*pi/T;m=(O-w)/A;print('jel',T,'mu',round(m,3),'fok',round(np.degrees(np.arcsin(m)),1) if abs(m)<1 else '-','ido keses',round(np.arcsin(m)/O,3) if abs(m)<1 else '-','sodrodas',round(2*pi/np.sqrt((O-w)**2-A*A),1) if abs(m)>1 else '-')
# futók: 80 s és 90 s kör
w1,w2=2*pi/80,2*pi/90;print('lekorozes',1/(1/80-1/90),'kuszob K1+K2',w1-w2,'kozos kor K1=K2',2*pi/((w1+w2)/2))
K=.006;print('fazis K1=K2=.006',np.degrees(np.arcsin((w1-w2)/(2*K))),'szazalek K/w',K/w1)
# hídfok: Kuramoto Lorentz
for k in(1.1,1.5,2,4):print('r',k,round(np.sqrt(1-1/k),3))
# Gauss-kvantilis szimuláció
from scipy.stats import norm
n=150;s=1.;om=norm.ppf((np.arange(n)+.5)/n)*s;Kc=2*s*np.sqrt(2*pi)/pi;print('Kc gauss',Kc)
rng=np.random.default_rng(1)
for q in(.5,.9,1.1,1.25,1.6,2.5):
    th=rng.uniform(0,2*pi,n);dt=.02;R=[]
    for i in range(12000):
        z=np.exp(1j*th).mean();th=th+dt*(om+q*Kc*np.abs(z)*np.sin(np.angle(z)-th))
        if i>6000:R.append(abs(z))
    print('K/Kc',q,round(np.mean(R),3))
