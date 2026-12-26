"""Strada Ion Creangă și strada 1907, după fotografii. Se rulează o dată, după 22_agricultori.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii (arțari, pomi, nuci), sălciile pleacă;
- pomii de pe pista de biciclete pleacă;
- treceri de pietoni la intersecțiile din poze;
- gardurile din fișe care stau peste scenele celor două străzi pleacă.
Rulare: python3 tools/23_creanga_1907.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'creanga_1907' in fac:raise SystemExit('făcut deja')
fac.append('creanga_1907');random.seed(23);N=D['n']
def linii(nume):
    L=[]
    for e in D['e']:
        if D['nm'][e[3]]==nume:
            P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
    return L
def d(p,L):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
C=linii('Strada Ion Creangă');O=linii('Strada 1907');T=[];n=s=0
def centru(t):x,z=t[0]/10,-t[1]/10;return 60<x<460 and -60<z<460
for t in D['tr']:
    if len(t)>5 and t[5] or centru(t):T.append(t);continue
    c,o=d(t,C),d(t,O)
    if min(c,o)<110 and t[2]==1:s+=1;continue
    if c<85:
        if t[2] in(0,3) and random.random()<.55:t[2]=random.choice((12,4,5,12))
        if t[3]>84:t[3]=random.randint(56,84);n+=1
    elif o<85:
        if t[2] in(0,3) and random.random()<.75:t[2]=random.choice((5,5,4))
        if t[3]>86:t[3]=random.randint(56,86);n+=1
    T.append(t)
D['tr']=T;print('pomi scoși',s,'micșorați',n)
def pct(u,v,x,z):s,c=.7468,.665;return round((x+u*s-v*c)*10),round(-(z+u*c+v*s)*10)
for u,v,az,x,z in((0,8.6,221.68,-1061,-549),(0,27.2,221.68,-1061,-549),(0,19,221.68,-48,-287),(0,28.6,221.68,-363,72),(0,14.6,221.68,-363,72)):
    q=pct(u,v,x,z)
    if all(math.hypot(w[0]-q[0],w[1]-q[1])>60 for w in D['x']):D['x'].append([*q,round(math.radians(90-az),3),70])
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));f['s']['Strada Ion Creangă']['copaci']={'fel':'artar','des':.6,'marime':'mici','varuiti':False};f['s']['Strada 1907']['copaci']={'fel':'nuc','des':.6,'marime':'mici','varuiti':True}
ZO=[(329,-710,3.6,11.6,3,24),(-48,-287,-9.4,-2.8,-27,21),(-175,-143,-9.6,-2.6,-16,28),(-297,-3,3.9,38,-7,85),(-363,72,-26,-3.4,-26,19),(-363,72,3.9,12,-20,16),
 (-757,-889,-11,-3.2,-9,16),(-819,-821,-12.4,-3.2,-20,36),(-1122,-476,-8.4,-3.2,-8,11),(-1061,-549,-20,-3,-23,13.6),(-1061,-549,9,25,21,26),(-324,-1384,-11.5,-3.2,-12,12),(-384,-1313,4,8,-21,18)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
