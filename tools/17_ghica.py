"""Pomii de pe strada Alexandru Ghica, după fotografii. Se rulează o dată, după 16_blocuri.py, și modifică data/oras.json:
- până la strada București: pomi mijlocii, amestecați, la 5–9 m unul de altul, în fâșia dintre bordură și trotuar;
- după strada București trotuarul e lipit de carosabil, deci acolo nu e niciun pom de stradă;
- în fața Sălii Polivalente rămâne liber.
Rulare: python3 tools/17_ghica.py   (cere shapely)"""
import json,math,random
from shapely.geometry import LineString,Polygon,Point
from shapely.strtree import STRtree
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'ghica' in fac:raise SystemExit('făcut deja')
fac.append('ghica');random.seed(17)
def pol(b):
    x=y=0;o=[]
    for k in range(0,len(b[5]),2):x+=b[5][k];y+=b[5][k+1];o.append((x/10,y/10))
    return Polygon(o).buffer(0)
def linie(e):
    a,b=D['n'][e[0]],D['n'][e[1]];return LineString([(q[0]/10,q[1]/10) for q in [a[:2]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[b[:2]]])
AX=[linie(e) for e in D['e']];AXT=STRtree(AX);ARB=STRtree([pol(b) for b in D['b']])
G=[i for i,e in enumerate(D['e']) if D['nm'][e[3]]=='Strada Alexandru Ghica'];GT=STRtree([AX[i] for i in G])
PORT=STRtree([Point((f[0]+f[2])/20,(f[1]+f[3])/20) for f in D['f'] if f[5]])
def verge(x,y):
    i=GT.nearest(Point(x,y));e=D['e'][G[i]];d=AX[G[i]].distance(Point(x,y));return e[5]/10<d<e[6]/10-.6
def liber(x,z):return 474<x<600 and (x-507)*-.665+(z+560)*.747>0   # fața Sălii Polivalente
scos=0;T=[]
for t in D['tr']:
    if verge(t[0]/10,t[1]/10) and not(len(t)>5 and t[5]) and (t[0]/10>985 or t[0]/10<900):scos+=1
    else:T.append(t)
D['tr']=T;MIX=[(0,74,96),(12,70,98),(12,62,84),(5,74,100),(5,66,88),(4,54,76),(4,60,82),(3,84,108),(0,62,82)];P=[(t[0]/10,t[1]/10) for t in T];n=0
for i in G:
    e,l=D['e'][i],AX[i]
    if l.length<14:continue
    w,lim=e[5]/10,e[6]/10
    if lim-w<2.4:continue
    for sg in(1,-1):
        k=random.uniform(4,10)
        while k<l.length-5:
            p,q=l.interpolate(k),l.interpolate(k+.5);k+=random.choice((4.6,5,5.6,6.5,7.5,11));m=math.hypot(q.x-p.x,q.y-p.y)
            if m<.1:continue
            d=(w+random.uniform(1.1,max(1.2,lim-w-2)))*sg;x,y=p.x-(q.y-p.y)/m*d,p.y+(q.x-p.x)/m*d;c=Point(x,y)
            if x>900 or liber(x,-y) or any(abs(a-x)<3.3 and abs(b-y)<3.3 for a,b in P) or len(ARB.query(c.buffer(1.2),predicate='intersects')) or len(PORT.query(c.buffer(2.3),predicate='intersects')):continue
            if any(AX[a].distance(c)<D['e'][a][5]/10+(1.0 if a in G else 2.4) for a in AXT.query(c.buffer(11)) if a!=i and D['e'][a][2]!=10):continue
            s,a,b=random.choice(MIX);D['tr'].append([round(x*10),round(y*10),s,random.randint(a,b)]);P.append((x,y));n+=1
# șirul des din dreptul casei cu gard alb (poza 4402), pe stânga cum mergi spre strada București
for k,(u,sp,m) in enumerate([(3.5,4,74),(7.2,12,80),(10.6,4,82),(14,5,78),(18.5,4,70)]):
    c=Point(-419+u*.747,1389-u*.665);i=GT.nearest(c);l=AX[G[i]];o=l.project(c);p,q=l.interpolate(o),l.interpolate(o+.5);m_=math.hypot(q.x-p.x,q.y-p.y);sg=1 if (q.x-p.x)*.747-(q.y-p.y)*.665>0 else -1
    d=(D['e'][G[i]][5]/10+1.7+(k%2)*.5)*sg;x,y=p.x-(q.y-p.y)/m_*d,p.y+(q.x-p.x)/m_*d
    if all(math.hypot(a-x,b-y)>2.6 for a,b in P):D['tr'].append([round(x*10),round(y*10),sp,m]);n+=1
print('scoși',scos,'puși',n)
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
