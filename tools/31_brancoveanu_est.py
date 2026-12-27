"""Strada Constantin Brâncoveanu, de la Ciocan până la Cuza Vodă, după fotografii. Se rulează o dată, după 30_decembrie2.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă;
- pleacă și pomii din curțile unde stau peretele stropit, garajele, magazia și vila neterminată (LB);
- gardurile din fișe care stau peste scenele străzii pleacă.
Rulare: python3 tools/31_brancoveanu_est.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'brancoveanu_est' in fac:raise SystemExit('făcut deja')
fac.append('brancoveanu_est');random.seed(31);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada Constantin Brâncoveanu':
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
def d(p):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
LB=[(826,-291,-14.5,-8.6,-14,11),(624,-60,-14,-9.2,3,7),(583,-14,-20.6,-9,8.9,16),(583,-14,-29,-11,-6,5),(867,-337,-15,-6.6,1,5.2),(909,-381,-12.4,-8,4.6,10.2)]
def liber(t):
    for x,z,a,b,c,e in LB:
        X,Z=t[0]/10-x,-t[1]/10-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
T=[];n=s=0
for t in D['tr']:
    if liber(t):s+=1;continue
    if len(t)>5 and t[5]:T.append(t);continue
    k=d(t) if t[0]>5400 and -t[1]<300 else 1e9
    if k<120 and t[2]==1:s+=1;continue
    if k<85:
        if t[2] in(0,3) and random.random()<.6:t[2]=random.choice((4,5,4,12))
        if t[3]>92:t[3]=random.randint(60,92);n+=1
    T.append(t)
D['tr']=T;print('pomi scoși',s,'micșorați',n)
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));ZO=[(988, -474, 7.5, 12.1, -9.0, 30.0), (988, -474, -30.0, -0.1, 10.0, 17.4), (988, -474, -36.0, -0.1, -9.0, 2.9), (948, -427, 5.7, 11.0, -9.0, 30.0), (948, -427, -8.3, -1.3, -9.0, 28.0), (948, -427, -14.0, -7.0, -6.0, 18.0), (909, -381, 3.9, 13.2, -9.0, 28.0), (909, -381, 9.0, 18.0, -9.0, 28.0), (909, -381, -9.2, -3.1, -9.0, 28.0), (867, -337, 5.6, 10.8, -9.0, 30.0), (867, -337, -7.1, -1.4, -9.0, 28.0), (867, -337, -18.0, -6.0, 1.0, 11.4), (826, -291, 5.5, 12.0, -9.0, 13.6), (826, -291, -24.0, -1.5, -9.0, 13.6), (788, -244, 3.2, 10.9, -9.0, 30.0), (788, -244, -10.4, -3.8, -9.0, 28.0), (747, -197, 3.5, 10.8, -9.0, 30.0), (747, -197, -10.4, -3.5, -9.0, 28.0), (706, -151, 4.2, 10.6, -9.0, 30.0), (706, -151, -9.8, -2.8, -9.0, 28.0), (665, -105, 4.5, 9.8, -9.0, 30.0), (665, -105, -15.0, -2.0, -9.0, 28.0), (624, -60, 5.5, 10.1, -9.0, 30.0), (624, -60, -9.8, -1.5, -9.0, 28.0), (583, -14, 5.9, 11.1, -9.0, 24.0), (583, -14, -9.4, -1.1, -9.0, 24.0), (583, -14, -22.0, -8.0, 4.6, 18.0), (547, 29, -10.0, -2.7, -4.8, 24.0)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
