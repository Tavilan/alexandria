"""Strada Cuza Vodă, după fotografii. Se rulează o dată, după 17_ghica.py, și modifică data/oras.json:
- treceri de pietoni pe toate brațele, la intersecțiile unde se văd în poze (Colfescu, Filipescu, 1 Mai, Frații Golești, Agricultori);
- pomii de stradă devin mijlocii, cum sunt în poze;
- casa roz de la Filipescu (1525) are un singur nivel, iar casa veche de la 1 Mai rămâne cum era.
Rulare: python3 tools/18_cuza.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'cuza' in fac:raise SystemExit('făcut deja')
fac.append('cuza');random.seed(18);N=D['n'];nx=0
for i in(639,642,432,342,293):
    B=[]
    for e in D['e']:
        if i in e[:2] and e[2]<7:
            P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];P=P[::-1] if e[1]==i else P;B.append((P,e[5]))
    for P,w in B:
        a=math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0]);d=max(q[1] for q in B)+38;x,y=P[0][0]+math.cos(a)*d,P[0][1]+math.sin(a)*d
        if all(math.hypot(q[0]-x,q[1]-y)>50 for q in D['x']):D['x'].append([round(x),round(y),round(a,3),w*2]);nx+=1
S=[]
for e in D['e']:
    if D['nm'][e[3]]=='Strada Cuza Vodă':
        P=[N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]];S+=list(zip(P,P[1:]))
def dist(p):
    r=1e9
    for a,b in S:
        dx,dy=b[0]-a[0],b[1]-a[1];l=dx*dx+dy*dy or 1;t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l));r=min(r,math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1]))
    return r
nt=0
for t in D['tr']:
    if t[3]>92 and not(len(t)>5 and t[5]) and dist(t)<87:t[3]=random.randint(70,94);nt+=1
D['b'][1525][1]=36;D['b'][1525][2]=1
print('treceri',nx,'pomi micșorați',nt);json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
