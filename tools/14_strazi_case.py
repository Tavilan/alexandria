"""Străzile de case și parterele blocurilor, după fotografii. Se rulează o dată, după 13_gradini.py, și modifică data/oras.json:
- pe străzile privite, pomii dintre bordură și trotuar se îndesesc cât arată fișa străzii (`copaci.des`), cu speciile amestecate;
- blocurile cu vitrine în hartă, dar fără niciun magazin cunoscut lângă ele, primesc parter locuit (în afara centrului).
Rulare: python3 tools/14_strazi_case.py   (cere shapely)"""
import json,math,random,collections,importlib.util
from shapely.geometry import LineString,Polygon,Point
from shapely.strtree import STRtree
F='data/oras.json';D=json.load(open(F));S=json.load(open('data/fise.json'))['s'];L=json.load(open('data/locuri.json'));fac=D.setdefault('gradini',[])
if 'case' in fac:raise SystemExit('făcut deja')
fac.append('case');random.seed(14)
def pol(b):
    x=y=0;o=[]
    for k in range(0,len(b[5]),2):x+=b[5][k];y+=b[5][k+1];o.append((x/10,y/10))
    return Polygon(o).buffer(0)
def linie(e):
    a,b=D['n'][e[0]],D['n'][e[1]];return LineString([(q[0]/10,q[1]/10) for q in [a]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[b]])
P=[pol(b) for b in D['b']];ARB=STRtree(P);AX=[linie(e) for e in D['e']];AXT=STRtree(AX)
n=0;loc=STRtree([Point(l[2],-l[3]) for l in L])
for b,p in zip(D['b'],P):
    c=p.centroid
    if b[0]!=1 or b[3]!=1 or math.hypot(c.x-170,c.y+30)<330 or len(loc.query(p.buffer(7),predicate='intersects')):continue
    b[3]=0;b[6]=0;del b[8:];n+=1
print('partere locuite',n)
T0=[Point(t[0]/10,t[1]/10) for t in D['tr']];GT=collections.defaultdict(list)
for p in T0:GT[(int(p.x//8),int(p.y//8))].append((p.x,p.y))
FEL={'tei':0,'nuc':5,'salcie':1,'plop':3,'visin':6,'salcam':4};MIX=[0,5,4,4,12,6,3,1];MAR={'mici':(55,86),'mari':(82,122),None:(65,105)}
Q=[Polygon([(f[0]/10,f[1]/10),(f[2]/10,f[3]/10),(f[2]/10,f[3]/10+.1)]).centroid for f in D['f'] if f[5]];PORT=STRtree(Q);n=0;mx=0
for e,l in zip(D['e'],AX):
    s=S.get(D['nm'][e[3]]) or {};s=s.get('copaci') or {};des=s.get('des')
    if e[2] not in(3,4) or not des or des<.25 or l.length<20:continue
    w,lim=e[5]/10,e[6]/10;fel=FEL.get(s.get('fel'),0);m0,m1=MAR.get(s.get('marime'),MAR[None])
    if lim-w<3:continue
    o=w+(lim-1.9-w)/2;pas=5.2/des
    for sg in(1,-1):
        k=random.uniform(6,6+pas)
        while k<l.length-7:
            p,q=l.interpolate(k),l.interpolate(k+.5);k+=pas*random.uniform(.8,1.25);m=math.hypot(q.x-p.x,q.y-p.y)
            if m<.1:continue
            d=(o+random.uniform(-.4,.4))*sg;c=Point(p.x-(q.y-p.y)/m*d,p.y+(q.x-p.x)/m*d)
            if any(math.hypot(a-c.x,b-c.y)<pas*.62 for i in(-1,0,1) for j in(-1,0,1) for a,b in GT[(int(c.x//8)+i,int(c.y//8)+j)]):continue
            if len(ARB.query(c.buffer(1.3),predicate='intersects')) or len(PORT.query(c.buffer(4.5),predicate='intersects')):continue
            if any(AX[a].distance(c)<D['e'][a][5]/10+(2.2 if D['e'][a][2]<7 else .9) for a in AXT.query(c.buffer(12)) if AX[a] is not l and D['e'][a][2]!=10) or l.distance(c)<w+.6:continue
            t=[round(c.x*10),round(c.y*10),fel if random.random()<.45 else random.choice(MIX),random.randint(m0,m1)];D['tr'].append(t);GT[(int(c.x//8),int(c.y//8))].append((c.x,c.y));n+=1
print('pomi puși pe străzile de case',n,'din',len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
