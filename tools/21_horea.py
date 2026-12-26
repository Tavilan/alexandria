"""Strada Horea, Cloșca și Crișan, după fotografii. Se rulează o dată, după 20_mircea.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii și sunt mai ales nuci, cum se văd în poze;
- trei treceri de pietoni la intersecția cu Negru Vodă;
- gardurile și acoperișurile din colțul cu Unirii.
Rulare: python3 tools/21_horea.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'horea' in fac:raise SystemExit('făcut deja')
fac.append('horea');random.seed(21);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]].startswith('Strada Horea'):
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
def d(p):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
n=0
for t in D['tr']:
    if len(t)>5 and t[5] or d(t)>85:continue
    if t[2] in(0,1,3) and random.random()<.7:t[2]=5
    if t[3]>88:t[3]=random.randint(64,88);n+=1
print('pomi micșorați',n)
def pct(u,v,x,z):s,c=.7468,.665;return round((x+u*s-v*c)*10),round(-(z+u*c+v*s)*10)
c0=pct(1,1,-938,-419);D['x']=[q for q in D['x'] if math.hypot(q[0]-c0[0],q[1]-c0[1])>200]
for u,v,az in((-9.5,1.5,131.68),(11,1.5,131.68),(1,-8.5,221.68)):D['x'].append([*pct(u,v,-938,-419),round(math.radians(90-az),3),70])
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));b=f['b']
k=next(k for k in f['s'] if k.startswith('Strada Horea'));f['s'][k]['copaci']={'fel':'nuc','des':.7,'marime':'mici','varuiti':True}
b['4773'].update(acop={'tip':'4ape','mat':'tabla','c':'#8a4a30'},gard={'tip':'scanduri','c':'#9a3a26','h':1.4})
b['4450'].update(gard={'tip':'zid','c':'#c98c84','h':1.8})
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
# gardurile adăugate din fișe (cheia f) nu trec prin „goleste”, deci cele din dreptul scenelor pleacă de aici
f=json.load(open(G));ZO=[(-19,-1474,4,27,-14,14.6),(-19,-1474,-24,-5.4,-6,17),(-378,-1052,-13.9,-3.2,-7,15.5),(-439,-981,3.6,10.3,-6.4,21),(-627,-770,8.4,15.4,-10,24),(-627,-770,-9.9,-3.1,1.5,16),(-688,-700,-16.4,-3.2,-18.2,23),(-688,-700,4,15.2,-10,31),(-938,-419,3.8,28,7.4,20),(-938,-419,-24,-3.2,7.4,20),(-1064,-274,-9.4,-3.1,-4,16.4)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
