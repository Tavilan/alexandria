"""Strada Mihăiță Filipescu, după fotografii. Se rulează o dată, după 25_golesti.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă;
- pleacă și pomii care acoperă clădirea în lucru și benzinăria (LB), unde în poze e loc liber;
- gardurile din fișe care stau peste scenele străzii pleacă.
Rulare: python3 tools/26_filipescu.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'filipescu' in fac:raise SystemExit('făcut deja')
fac.append('filipescu');random.seed(26);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada Mihăiță Filipescu':
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
def d(p):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
LB=[(713,-398,-26,-6,13.8,29),(-193,621,-24,-4,2,16),(-193,621,8,11,-7,3)]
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
G='data/fise.json';f=json.load(open(G));f['s'].setdefault('Strada Mihăiță Filipescu',{})['copaci']={'fel':'pom','des':.65,'marime':'mici','varuiti':True}
ZO=[(-13, 416, -9, -3, 4, 9.1), (968, -791, 3.4, 20, -8, 15), (968, -791, -19, -3.2, -6, 9.4), (968, -791, -9, 0.6, 15.8, 30), (935, -703, 3.4, 17, -9, 14), (935, -703, -20, -3.2, -8, 17), (893, -609, 3.6, 16.8, -5, 33), (893, -609, -18, -3.4, 2, 27), (834, -535, 3, 16.4, -9, 34), (834, -535, -24, -3.2, -8.6, 21), (772, -467, 3.2, 13.2, -6, 22), (772, -467, -25, -3.2, -1, 33), (713, -398, 3, 34, -14, 16.6), (713, -398, -13.8, -3, -12, 14), (713, -398, -37, -6.4, 29.4, 44), (652, -330, 3.2, 19, -9, 30), (652, -330, -15.5, -3.2, -6, 27), (591, -261, 3, 30, -10, 30), (591, -261, -14.4, -3.2, -5, 27), (530, -192, 3, 15.2, -6, 21), (530, -192, -14.4, -3.2, -3, 19), (469, -124, 3, 13.9, -10, 30), (469, -124, -15, -3.2, -5, 21), (-13, 416, 7, 18.4, 7.4, 36), (-13, 416, -26, -0.6, 9, 24), (-70, 485, 4, 20.2, -9, 22), (-70, 485, -16, -2.6, -6, 23), (-131, 554, 4.8, 14.8, -10, 30), (-131, 554, -14, -2, -12, 20), (-193, 621, -40, -1.4, -39, 3.4), (-193, 621, -34, 48, 13.6, 24)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
