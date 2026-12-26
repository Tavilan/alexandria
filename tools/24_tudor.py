"""Strada Tudor Vladimirescu, după fotografii. Se rulează o dată, după 23_creanga_1907.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă;
- treceri de pietoni la intersecții;
- blocul din colțul cu Libertății devine galben, iar mașinile de pe marginea parcării clădirii galbene pleacă;
- gardurile din fișe care stau peste scenele străzii pleacă.
Rulare: python3 tools/24_tudor.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'tudor' in fac:raise SystemExit('făcut deja')
fac.append('tudor');random.seed(24);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada Tudor Vladimirescu':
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
def pct(u,v,x,z):s,c=.7468,.665;return round((x+u*s-v*c)*10),round(-(z+u*c+v*s)*10)
for u,v,az,x,z in((.9,4,221.68,-245,-354),(.9,18.4,221.68,-245,-354),(-5.4,11.6,131.68,-245,-354),(7.4,11.8,131.68,-245,-354)):
    q=pct(u,v,x,z)
    if all(math.hypot(w[0]-q[0],w[1]-q[1])>60 for w in D['x']):D['x'].append([*q,round(math.radians(90-az),3),70])
def rel(p,x,z):
    X,Z=p[0]/10-x,-p[1]/10-z;return X*.7468+Z*.665,-X*.665+Z*.7468
def ocupat(p):
    u,v=rel(p,-305,-284)
    if 0<u<14 and -12<v<38:return True
    u,v=rel(p,-245,-354)
    return -10<u<-2 and -2<v<8
n=len(D['pk']);D['pk']=[p for p in D['pk'] if not ocupat(p)];print('mașini scoase',n-len(D['pk']))
def acopera(t):
    u,v=rel(t,-245,-354)
    return 3<u<30 and 2<v<24 or -10<u<-2 and -4<v<7
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not acopera(t)];print('pomi scoși din colțul cu Libertății',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));f['s'].setdefault('Strada Tudor Vladimirescu',{})['copaci']={'fel':'pom','des':.65,'marime':'mici','varuiti':True}
f['b']['6513'].update(c='#f2cc78',pet=['#f2cc78'])
ZO=[(187,-842,6,37,5,46),(187,-842,-25,-2.6,2.4,21),(127,-772,3,11.8,-9,16),(-56,-566,3,11,-9,16.4),(-56,-566,-13.3,-2.4,-9,11.6),(-122,-491,-12.4,-3,-8.4,16),(-183,-423,-20,-2.8,-13,16),(-305,-284,3.9,25,-11,37.6),(-245,-354,9,40.2,16,49),(-245,-354,-62,-4.6,17,31),(-245,-354,-27,-4.4,-13,5.8),(-428,-147,4.9,13,-4,22),(-490,-77,-17,-2,-6,17.6),(-670,129,3.4,12.6,-4,31)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
