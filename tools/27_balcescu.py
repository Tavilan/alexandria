"""Strada Nicolae Bălcescu, după fotografii. Se rulează o dată, după 26_filipescu.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă;
- pleacă și pomii din curțile goale din poze (LB): cele două case neterminate și locul de vânzare;
- gardurile din fișe care stau peste scenele străzii pleacă.
Rulare: python3 tools/27_balcescu.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'balcescu' in fac:raise SystemExit('făcut deja')
fac.append('balcescu');random.seed(27);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada Nicolae Bălcescu':
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
def d(p):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
LB=[(593,1113,8.6,22,-9,7),(531,1180,-19,-7.6,-6,11.6),(715,975,10.6,26,-3,17)]
def liber(t):
    for x,z,a,b,c,e in LB:
        X,Z=t[0]/10-x,-t[1]/10-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
T=[];n=s=0
for t in D['tr']:
    if liber(t):s+=1;continue
    if len(t)>5 and t[5]:T.append(t);continue
    k=d(t)
    if k<120 and t[2]==1:s+=1;continue
    if k<85:
        if t[2] in(0,3) and random.random()<.6:t[2]=random.choice((4,5,4,12))
        if t[3]>92:t[3]=random.randint(60,92);n+=1
    T.append(t)
D['tr']=T;print('pomi scoși',s,'micșorați',n)
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));f['s'].setdefault('Strada Nicolae Bălcescu',{})['copaci']={'fel':'pom','des':.65,'marime':'mici','varuiti':True}
ZO=[(1319, 288, -32.6, 4.0, 1.0, 26.0), (1319, 288, 10.2, 17.6, -2.0, 28.0), (1319, 288, 13.4, 36.6, 1.6, 4.6), (1267, 357, 2.0, 9.6, -9.0, 24.0), (1267, 357, -8.8, -2.0, -8.0, 24.0), (1203, 426, 2.0, 12.0, -9.0, 28.0), (1203, 426, -6.5, 0.4, -8.0, 24.0), (1142, 494, 2.0, 12.6, -9.0, 31.0), (1142, 494, -5.7, 0.8, -9.0, 30.0), (1083, 565, 2.0, 9.8, -9.0, 28.0), (1083, 565, -8.7, -2.0, -9.0, 26.0), (1023, 632, 2.0, 9.6, -9.0, 26.0), (1023, 632, -8.4, -2.0, -9.0, 24.0), (962, 702, 2.2, 14.2, -9.0, 30.0), (962, 702, -12.8, -2.0, -8.0, 30.0), (898, 771, 2.0, 11.0, -9.0, 22.0), (898, 771, -16.6, -2.0, -9.0, 24.0), (842, 840, -14.2, -3.8, 4.4, 26.0), (842, 840, -34.6, -10.4, 2.9, 8.6), (778, 907, 2.0, 9.7, -9.0, 24.0), (778, 907, -8.9, -2.0, -9.0, 24.0), (715, 975, 2.0, 11.0, -9.0, 28.0), (715, 975, -7.5, -2.0, -9.0, 29.0), (715, 975, 10.0, 26.6, -3.0, 17.0), (653, 1046, 2.0, 9.5, -9.0, 28.0), (653, 1046, -9.0, -2.0, -9.0, 28.0), (593, 1113, 2.0, 9.0, -9.0, 28.0), (593, 1113, -9.5, -2.0, -9.0, 26.0), (593, 1113, 8.0, 22.6, -9.0, 7.0), (531, 1180, 2.0, 10.1, -9.0, 26.0), (531, 1180, -8.3, -2.0, -9.0, 30.0), (531, 1180, -19.6, -7.0, -6.0, 11.6)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
