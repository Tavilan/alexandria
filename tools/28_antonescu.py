"""Strada Victor Antonescu, după fotografii. Se rulează o dată, după 27_balcescu.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă;
- pleacă și pomii din curțile goale din poze (LB): grădina, curtea vilei neterminate și cea a vilei cu boltă;
- gardurile din fișe care stau peste scenele străzii pleacă.
Rulare: python3 tools/28_antonescu.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'antonescu' in fac:raise SystemExit('făcut deja')
fac.append('antonescu');random.seed(28);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada Victor Antonescu':
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
def d(p):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
LB=[(1377,731,-17.8,-6.4,-2,18),(1270,853,10,24,-2,15),(1048,1103,-17.4,-8,-6,4.6)]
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
G='data/fise.json';f=json.load(open(G));f['s'].setdefault('Strada Victor Antonescu',{})['copaci']={'fel':'pom','des':.65,'marime':'mici','varuiti':True}
ZO=[(1540, 548, -24.6, -4.0, -5.0, 27.0), (1540, 548, 5.8, 15.6, 12.6, 27.0), (1484, 610, 2.0, 12.2, -9.0, 26.0), (1484, 610, -6.9, -2.0, -9.0, 26.0), (1430, 672, 2.0, 11.4, -9.0, 28.0), (1430, 672, -7.7, -2.0, -9.0, 28.0), (1377, 731, 2.0, 11.8, -9.0, 19.6), (1377, 731, -18.4, -0.8, -2.0, 19.4), (1325, 792, 2.0, 10.0, -9.0, 25.0), (1325, 792, -9.1, -2.0, -9.0, 24.0), (1270, 853, 2.0, 10.3, -9.0, 26.0), (1270, 853, -8.8, -2.0, -9.0, 24.0), (1270, 853, 9.4, 24.6, -2.0, 15.0), (1216, 914, 2.0, 9.7, -9.0, 28.0), (1216, 914, -9.3, -2.0, -9.0, 30.0), (1156, 978, 2.4, 18.6, -9.0, 30.0), (1156, 978, -12.0, -0.2, -9.0, 20.0), (1102, 1039, 2.0, 12.2, -9.0, 9.8), (1102, 1039, -6.8, -2.0, -9.0, 9.6), (1048, 1103, 2.0, 10.4, -9.0, 24.0), (1048, 1103, -8.6, -2.0, -9.0, 24.0), (1048, 1103, -18.0, -7.4, -6.0, 4.6), (994, 1164, 2.0, 10.5, -9.0, 28.0), (994, 1164, -8.5, -2.0, -9.0, 28.0), (940, 1224, 2.0, 11.3, -9.0, 28.0), (940, 1224, -7.7, -2.0, -9.0, 24.0), (886, 1284, 2.0, 12.4, -9.0, 26.0), (886, 1284, -6.6, -2.0, -9.0, 26.0), (834, 1347, 2.0, 10.2, -9.0, 26.0), (834, 1347, -8.7, -2.0, -9.0, 26.0), (781, 1408, 2.0, 10.1, -9.0, 24.0), (781, 1408, -9.1, -2.0, -9.0, 24.0), (726, 1469, 2.0, 11.5, -9.0, 6.0), (726, 1469, -16.6, -1.0, -9.0, 6.0), (726, 1469, 4.4, 24.6, 2.4, 6.0), (726, 1469, -30.6, 40.6, 16.6, 30.0)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
