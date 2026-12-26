"""Strada Agricultori, după fotografii. Se rulează o dată, după 21_horea.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă, iar pe drumul de câmp de la capăt nu mai e niciun pom;
- treceri de pietoni la intersecția cu Libertății;
- gardurile din fișe care stau peste scenele străzii pleacă.
Rulare: python3 tools/22_agricultori.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'agricultori' in fac:raise SystemExit('făcut deja')
fac.append('agricultori');random.seed(22);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada Agricultori':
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
    if k<250 and -t[1]>14150 or k<120 and t[2]==1:s+=1;continue
    if k<85:
        if t[2] in(0,3) and random.random()<.5:t[2]=random.choice((4,4,5))
        if t[3]>88:t[3]=random.randint(60,88);n+=1
    T.append(t)
D['tr']=T;print('pomi scoși',s,'micșorați',n)
def pct(u,v,x,z):s,c=.7468,.665;return round((x+u*s-v*c)*10),round(-(z+u*c+v*s)*10)
for u,v,az in((10.5,18.2,131.68),(-10.5,18.2,131.68),(0,28.4,221.68)):
    q=pct(u,v,1051,808)
    if all(math.hypot(w[0]-q[0],w[1]-q[1])>60 for w in D['x']):D['x'].append([*q,round(math.radians(90-az),3),70])
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));f['s']['Strada Agricultori']['copaci']={'fel':'pom','des':.7,'marime':'mici','varuiti':True}
ZO=[(1428,387,-32,-3.2,2,29),(1241,599,-10.9,-3.3,-9,25),(1051,808,3.4,30,-20,15),(1051,808,-9.6,-3.4,-10,13.6),(988,881,3.4,18.2,-15,34),(988,881,-9.2,-3.2,-5,30),(924,953,3.3,19.4,-5.9,16),(801,1091,-23,-3.2,-7,21),(738,1165,3.2,32,-8,14.5),(613,1305,-7.6,-2.6,-10,13),(554,1376,-30,-3.4,-6,30),(554,1376,3.4,9,-8,24)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
