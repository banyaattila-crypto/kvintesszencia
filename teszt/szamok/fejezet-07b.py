exec(open(__file__.replace('07b','07')).read().split("for V in(.05")[0])
for V in(1.08,1.15,1.25,1.35,1.45,1.55,1.63):
    e=phi(V);lo,hi=.01,2.2
    for _ in range(9):
        m=(lo+hi)/2;R=np.array(sim(V,e+m,0,130,.005,True),float);R=R[len(R)*3//4:]
        big=R[:,2].max()>0
        if big:hi=m
        else:lo=m
    print(V,round((lo+hi)/2,3),flush=True)
