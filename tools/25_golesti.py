"""Strada Frații Golești, după fotografii. Se rulează o dată, după 24_tudor.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă;
- gardurile din fișe care stau peste scenele străzii pleacă.
Rulare: python3 tools/25_golesti.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'golesti' in fac:raise SystemExit('făcut deja')
fac.append('golesti');random.seed(25);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada Frații Golești':
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
def d(p):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
T=[];n=s=0
for t in D['tr']:
    if len(t)>5 and t[5]:T.append(t);continue
    k=d(t)
    if k<120 and t[2]==1:s+=1;continue
    if k<85:
        if t[2] in(0,3) and random.random()<.6:t[2]=random.choice((4,5,4,12))
        if t[3]>92:t[3]=random.randint(60,92);n+=1
    T.append(t)
D['tr']=T;print('pomi scoși',s,'micșorați',n)
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));f['s'].setdefault('Strada Frații Golești',{})['copaci']={'fel':'pom','des':.65,'marime':'mici','varuiti':True}
ZO=[(1196,151,3.4,22,1,20),(1196,151,-24,-4,1,20),(1138,210,3,33,-9,15.4),(1084,271,3,30,-7,19),(1034,331,3,12.4,-9,18),(977,394,3,31,15,30),(977,394,6.6,14,-5,5),(925,452,3,13.4,-8,22),(925,452,-10.4,-3,-7,19),(646,757,-40,-1.6,.8,13),(646,757,9.8,21,-2.6,13),(599,818,3,30,-5,19),(599,818,-15.4,-3,-6,16),(493,936,3,11.4,-1,19),(328,1118,-24,34,14,56)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
