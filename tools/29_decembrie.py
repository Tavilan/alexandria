"""Strada 1 Decembrie, jumătatea de la câmp până la blocuri, după fotografii. Se rulează o dată, după 28_antonescu.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă;
- pleacă și pomii din curțile unde stau casa din spatele ulucilor, bolta de viță și garajul (LB);
- gardurile din fișe care stau peste scenele străzii pleacă.
Rulare: python3 tools/29_decembrie.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'decembrie' in fac:raise SystemExit('făcut deja')
fac.append('decembrie');random.seed(29);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada 1 Decembrie':
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
def d(p):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
LB=[(179,-1116,-20,-9.6,-9,13),(88,-1016,-13,-7,-1,6.2),(-210,-684,-24,-7,3,20)]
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
G='data/fise.json';f=json.load(open(G));f['s'].setdefault('Strada 1 Decembrie',{})['copaci']={'fel':'pom','des':.65,'marime':'mici','varuiti':True}
ZO=[(179, -1116, 3.5, 12.6, -9.0, 30.0), (179, -1116, -10.6, -2.3, -9.0, 34.0), (134, -1070, 4.0, 10.9, -9.0, 26.0), (134, -1070, -8.7, -1.8, -9.0, 24.0), (134, -1070, 9.4, 19.6, 8.0, 17.0), (88, -1016, 3.9, 9.5, -9.0, 26.0), (88, -1016, -7.6, -1.9, -9.0, 26.0), (45, -974, 7.0, 14.4, 6.6, 30.0), (45, -974, -32.6, 1.2, 6.4, 30.0), (4, -923, 3.8, 10.8, -9.0, 30.0), (4, -923, -8.9, -2.0, -9.0, 24.0), (-37, -878, 4.4, 11.4, -9.0, 26.0), (-37, -878, -8.3, -1.4, -9.0, 26.0), (-77, -832, 3.6, 10.6, -9.0, 30.0), (-77, -832, -9.2, -2.2, -9.0, 26.0), (-125, -778, 3.4, 10.4, -9.0, 28.0), (-125, -778, -9.3, -2.4, -9.0, 26.0), (-167, -732, 4.1, 11.1, -9.0, 30.0), (-167, -732, -8.7, -1.7, -9.0, 28.0), (-210, -684, 4.1, 11.1, -9.0, 8.4), (-210, -684, -8.3, -1.7, -9.0, 6.0), (-210, -684, -27.6, -3.4, 19.6, 22.6), (-256, -635, 6.0, 12.9, -9.0, 26.0), (-256, -635, -6.6, 0.2, -9.0, 26.0), (-295, -589, 4.9, 11.9, -9.0, 30.0), (-295, -589, -7.8, -0.9, -9.0, 30.0), (-336, -543, 5.2, 12.2, -9.0, 34.0), (-336, -543, -7.6, -0.6, -9.0, 26.0), (-377, -499, 6.8, 13.7, -9.0, 19.0), (-377, -499, -5.9, 1.0, -9.0, 19.0), (-416, -451, 3.8, 14.6, -9.0, 32.0), (-416, -451, -14.6, -1.8, -10.0, 34.0)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
