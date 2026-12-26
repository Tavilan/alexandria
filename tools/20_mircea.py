"""Strada Mircea cel Bătrân și strada Viitorului, după fotografii. Se rulează o dată, după 19_negru_voda.py, și modifică data/oras.json și data/fise.json:
- pomii de stradă devin mijlocii, sălciile de lângă trotuar pleacă, iar pe porțiunea industrială și lângă calea ferată rămân puțini;
- gardurile dinspre calea ferată dispar, acolo e câmp;
- trecere de pietoni pe Viitorului, la centrala termică;
- blocul 6384 are nouă niveluri; câteva culori de case.
Rulare: python3 tools/20_mircea.py"""
import json,math,random
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'mircea' in fac:raise SystemExit('făcut deja')
fac.append('mircea');random.seed(20);N=D['n']
def lant(e):return [N[e[0]][:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[N[e[1]][:2]]
S={n:[] for n in('Strada Mircea cel Bătrân','Strada Viitorului')}
for e in D['e']:
    if D['nm'][e[3]] in S:P=lant(e);S[D['nm'][e[3]]]+=list(zip(P,P[1:]))
def aproape(p,L):
    r=(1e9,0)
    for a,b in L:
        dx,dy=b[0]-a[0],b[1]-a[1];l=dx*dx+dy*dy or 1;t=max(0,min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/l));d=math.hypot(a[0]+t*dx-p[0],a[1]+t*dy-p[1])
        if d<r[0]:s=(dx*(p[1]-a[1])-dy*(p[0]-a[0]))*(1 if dx>0 else -1);r=(d,1 if s<0 else -1)
    return r
M,Vi=S['Strada Mircea cel Bătrân'],S['Strada Viitorului'];T=[];ns=nm=0
for t in D['tr']:
    if len(t)>5 and t[5]:T.append(t);continue
    a,b=aproape(t,M),aproape(t,Vi);d=min(a[0],b[0])
    if d<90:
        sud=a[0]<90 and a[1]>0 and t[0]<-7800;vest=b[0]<90 and t[0]<-10000
        if t[2]==1 or (sud and random.random()<.85) or (vest and random.random()<.8) or (b[0]<90 and random.random()<.22):ns+=1;continue
        if t[3]>90:t[3]=random.randint(62,92);nm+=1
    T.append(t)
T=[t for t in T if math.hypot(t[0]/10+68,-t[1]/10+1129)>15]
D['tr']=T;n0=len(D['f']);G=[]
for f in D['f']:
    p=((f[0]+f[2])/2,(f[1]+f[3])/2);a=aproape(p,M)
    if a[0]<130 and a[1]>0 and -12600<p[0]<-7800:continue
    G.append(f)
D['f']=G
def pct(u,v,x,z):s,c=.7468,.665;return round((x+u*s-v*c)*10),round(-(z+u*c+v*s)*10)
x,y=pct(1.6,-19,-691,-430)
if all(math.hypot(q[0]-x,q[1]-y)>60 for q in D['x']):D['x'].append([x,y,round(math.radians(90-41.68),3),70])
D['b'][6384][1]=272;D['b'][6384][2]=8
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
P='data/fise.json';f=json.load(open(P));b=f['b']
b['6384'].update(et=8,c='#d6c6ae',cap='car',bal='#b4583c')
b['2632'].update(c='#e4e2dc',acop={'tip':'fronton','mat':'tabla_tigla','c':'#c02a30'},gard={'tip':'fara'})
b['2631'].update(gard={'tip':'fara'});b['7195'].update(c='#f0e8cc',gard={'tip':'scanduri','c':'#2e2622','h':1.5,'stalpi':'#8a857c'})
b['7189'].update(c='#ece4d2',acop={'tip':'2ape','mat':'tigla','c':'#5e4034'});b['8302'].update(c='#b99a92')
b['4858'].update(c='#c4704e',gard={'tip':'scanduri','c':'#5e5038','h':1.8});b['6060'].update(c='#d29a58',gard={'tip':'fara'});b['6061']['gard']={'tip':'fara'}
for i in('4904','4906'):b[i]['gard']={'tip':'fara'}
json.dump(f,open(P,'w'),ensure_ascii=False,separators=(',',':'))
print('pomi scoși',ns,'micșorați',nm,'garduri scoase',n0-len(G))

fs=json.load(open('data/fise.json'))
fs['s']['Strada Mircea cel Bătrân']['copaci'].update(fel='nuc',marime='mici')
if 'copaci' in fs['s'].get('Strada Viitorului',{}):fs['s']['Strada Viitorului']['copaci']['marime']='mici'
json.dump(fs,open('data/fise.json','w'),separators=(',',':'),ensure_ascii=False)
