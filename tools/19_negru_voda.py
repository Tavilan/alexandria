"""Strada Negru Vodă și strada Turnu Măgurele, după fotografii. Se rulează o dată, după 18_cuza.py, și modifică data/oras.json și data/fise.json:
- treceri de pietoni la Turnu Măgurele, Tudor Vladimirescu, Agricultori și Muncitori;
- pomii de pe Negru Vodă devin mijlocii, cum sunt în poze;
- două clădiri marcate cu trei etaje (3533, 3550) sunt de fapt șoproane joase, iar magazinul albastru (7843) are un nivel.
Rulare: python3 tools/19_negru_voda.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'negru_voda' in fac:raise SystemExit('făcut deja')
fac.append('negru_voda');random.seed(19);N=D['n'];nx=0
def lant(e):return [N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]]
strazi={}
for e in D['e']:
    for i in e[:2]:strazi.setdefault(i,set()).add(D['nm'][e[3]])
for i,s in strazi.items():
    if 'Strada Negru Vodă' not in s or not s&{'Strada Turnu Măgurele','Strada Tudor Vladimirescu','Strada Agricultori','Strada Muncitori'}:continue
    B=[]
    for e in D['e']:
        if i in e[:2] and e[2]<7:P=lant(e);B.append((P[::-1] if e[1]==i else P,e[5]))
    for P,w in B:
        a=math.atan2(P[1][1]-P[0][1],P[1][0]-P[0][0]);d=max(q[1] for q in B)+38;x,y=P[0][0]+math.cos(a)*d,P[0][1]+math.sin(a)*d
        if all(math.hypot(q[0]-x,q[1]-y)>50 for q in D['x']):D['x'].append([round(x),round(y),round(a,3),w*2]);nx+=1
S=[];[S.extend(zip(P,P[1:])) for P in (lant(e) for e in D['e'] if D['nm'][e[3]]=='Strada Negru Vodă')]
def dist(p):
    r=1e9
    for a,b in S:
        dx,dy=b[0]-a[0],b[1]-a[1];l=dx*dx+dy*dy or 1;t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l));r=min(r,math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1]))
    return r
nt=0
for t in D['tr']:
    if t[3]>96 and not(len(t)>5 and t[5]) and not(600<t[0]<4600 and -4600<t[1]<600) and dist(t)<87:t[3]=random.randint(74,98);nt+=1
for i in(3533,3550):D['b'][i][0]=0;D['b'][i][1]=34;D['b'][i][2]=1
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
P='data/fise.json';T=open(P).read();f=json.loads(T);b=f['b']
b['3533']={'c':'#c8c2b6','mat':'tencuiala','acop':{'tip':'2ape','mat':'tabla','c':'#8f8a84'},'geam':{'n':3,'tip':'pvc','c':'#e0e0e0'},'gard':{'tip':'fara'},'et':1}
b['3550']={'c':'#d8d2c6','mat':'tencuiala','acop':{'tip':'4ape','mat':'tabla_tigla','c':'#8a5a44'},'geam':{'n':2,'tip':'pvc','c':'#5a3828'},'gard':{'tip':'fara'},'et':1}
if '3532' in b:b['3532']['gard']={'tip':'tabla','c':'#33241f','h':2.0}
if '3549' in b:b['3549']['gard']={'tip':'fara'}
json.dump(f,open(P,'w'),ensure_ascii=False,separators=(',',':') if '": ' not in T[:400] else (', ',': '))
print('treceri',nx,'pomi micșorați',nt)
