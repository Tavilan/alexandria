"""Strada 1 Decembrie, jumătatea de la blocuri până la Mircea cel Bătrân, după fotografii. Se rulează o dată, după 29_decembrie.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile pleacă;
- pleacă și pomii din curțile unde stau biserica și magazinul alb (LB);
- gardurile din fișe care stau peste scenele străzii pleacă.
- culorile blocurilor de la Dunării și de la biserică (cărămidă la colțuri, balcoane) sunt cele din poze.
Rulare: python3 tools/30_decembrie2.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'decembrie2' in fac:raise SystemExit('făcut deja')
fac.append('decembrie2');random.seed(30);N=D['n'];L=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada 1 Decembrie 1918':
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];L+=list(zip(P,P[1:]))
def d(p):
    r=1e9
    for a,b in L:
        x,y=b[0]-a[0],b[1]-a[1];l=x*x+y*y or 1;t=max(0,min(1,((p[0]-a[0])*x+(p[1]-a[1])*y)/l));r=min(r,math.hypot(a[0]+t*x-p[0],a[1]+t*y-p[1]))
    return r
LB=[(-614,-225,8.6,38,20.5,52),(-614,-225,-17,-9.4,-5,6)]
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
G='data/fise.json';f=json.load(open(G));f['s'].setdefault('Strada 1 Decembrie 1918',{})['copaci']={'fel':'pom','des':.65,'marime':'mici','varuiti':True}
ZO=[(-455, -404, 2.8, 20.0, -9.0, 28.0), (-455, -404, -19.0, -4.2, -9.0, 28.0), (-491, -377, 12.4, 27.8, 13.6, 38.0), (-491, -377, -19.0, 4.8, 13.6, 38.0), (-532, -324, 8.2, 23.4, -9.0, 30.0), (-532, -324, -20.6, 1.2, -9.0, 7.0), (-532, -324, -34.0, 1.2, 14.2, 22.0), (-532, -324, -20.6, 1.2, 14.2, 40.0), (-532, -324, -34.0, 1.2, 7.0, 14.2), (-571, -278, 6.9, 21.0, -9.0, 13.5), (-571, -278, 6.9, 34.0, 21.6, 30.0), (-571, -278, -7.0, -0.2, -9.0, 30.0), (-571, -278, -34.0, -6.0, -1.0, 15.0), (-614, -225, 4.0, 17.6, -9.0, 7.6), (-614, -225, 4.1, 40.0, 16.0, 48.0), (-614, -225, -9.8, -3.0, -9.0, 26.0), (-614, -225, -17.0, -8.0, -6.0, 6.0), (-654, -179, 3.4, 12.6, -9.0, 7.0), (-654, -179, 3.4, 20.0, 14.0, 34.0), (-654, -179, -22.0, -3.6, -9.0, 7.0), (-654, -179, -31.0, -3.6, 14.4, 21.0), (-697, -136, 7.0, 13.7, -9.0, 30.0), (-697, -136, -6.9, 0.0, -9.0, 28.0), (-736, -90, 5.7, 12.4, -9.0, 30.0), (-736, -90, -8.0, -1.3, -9.0, 28.0), (-776, -44, 5.6, 12.0, -9.0, 30.0), (-776, -44, -8.3, -1.4, -9.0, 28.0), (-816, 1, 6.4, 12.9, -9.0, 30.0), (-816, 1, -7.7, -0.6, -9.0, 28.0), (-856, 48, 5.7, 26.0, -9.0, 10.2), (-856, 48, -24.0, -1.3, -9.0, 10.4)]
def iese(q):
    for x,z,a,b,c,e in ZO:
        X,Z=(q[0]+q[2])/20-x,-(q[1]+q[3])/20-z;u,v=X*.7468+Z*.665,-X*.665+Z*.7468
        if a<u<b and c<v<e:return True
for i,q in {'6521':dict(pet=['#a8694e'],bal='#c9c2b6'),'6378':dict(pet=['#a8694e'],cap='car'),'6493':dict(pet=['#b0694a','#d9d2c4'],cap='car',dungi='#d9d2c4',bal='#c8c0b2'),'6489':dict(c='#d2cdc2',pet=['#b5653f'],bal='#b5653f',dungi='#c98a62'),'6487':dict(c='#e6d6a4'),'6425':dict(bal='#c9743f',c='#e8e2d6')}.items():f['b'][i].update(q)
n=len(f['f']);f['f']=[q for q in f['f'] if not iese(q)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
