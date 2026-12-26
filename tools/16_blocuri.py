"""Grădinile din jurul blocurilor de cartier, după fotografii: pomi lângă fațade și gard viu sau plasă joasă spre alee.
Se rulează o dată, după 15_dunarii.py; modifică data/oras.json. Ocolește centrul, drumurile, aleile, trotuarele, parcările, vitrinele și intrările.
Rulare: python3 tools/16_blocuri.py   (cere shapely)"""
import json,math,random,collections
from shapely.geometry import LineString,Polygon,Point
from shapely.strtree import STRtree
F='data/oras.json';D=json.load(open(F));FI=json.load(open('data/fise.json'))['b'];fac=D.setdefault('gradini',[])
if 'blocuri' in fac:raise SystemExit('făcut deja')
fac.append('blocuri');random.seed(16)
def dec(r):
    x=y=0;o=[]
    for k in range(0,len(r),2):x+=r[k];y+=r[k+1];o.append((x/10,y/10))
    return o
def linie(e):
    a,b=D['n'][e[0]],D['n'][e[1]];return LineString([(q[0]/10,q[1]/10) for q in [a]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[b]])
CL=[Polygon(dec(b[5])).buffer(0) for b in D['b']];ARB=STRtree(CL);AX=[linie(e) for e in D['e']];AXT=STRtree(AX)
TARE=[Polygon(dec(q[0]),[dec(r) for r in q[1:]]).buffer(0) for T in D['t'].values() for n in('road','walk','ped','bici','vit','rail') for q in T.get(n,[]) if n!='rail' or isinstance(q,list)];TT=STRtree(TARE)
PK=STRtree([Point(p[0]/10,p[1]/10) for p in D['pk']]+[Point(p[0]/10,p[1]/10) for p in D['cp']])
G=collections.defaultdict(list)
def pune(x,y):G[(int(x//6),int(y//6))].append((x,y))
for t in D['tr']:pune(t[0]/10,t[1]/10)
H=collections.defaultdict(int)
for g in D['gv']:H[(g[0]//30,g[1]//30)]+=1
def aproape(x,y,r):return any(math.hypot(a-x,b-y)<r for i in(-1,0,1) for j in(-1,0,1) for a,b in G[(int(x//6)+i,int(y//6)+j)])
def liber(p,rz,rd,rp):
    if len(TT.query(p,predicate='intersects')) or len(PK.query(p.buffer(rp),predicate='intersects')) or len(ARB.query(p.buffer(rz),predicate='intersects')):return False
    return not any(D['e'][a][2]!=10 and AX[a].distance(p)<D['e'][a][5]/10+rd for a in AXT.query(p.buffer(12)))
SP=[0]*4+[12]*4+[5]*2+[4]*3+[6]*2+[14,14,2,15,1,8];n=h=0
for i,b in enumerate(D['b']):
    if not(b[0]==1 or FI.get(str(i),{}).get('fel')=='bloc') or isinstance(b[4],str):continue
    c=CL[i].centroid
    if c.x>-330 and c.x<420 and c.y>-420 and c.y<330 and math.hypot(c.x-60,c.y+60)<420:continue # centrul are grădinile lui
    P=dec(b[5]);A=sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P,P[1:]+P[:1]));sens=1 if A<0 else -1;vit=b[8] if len(b)>8 and isinstance(b[8],str) else ''
    for k,(p,q) in enumerate(zip(P,P[1:]+P[:1])):
        w=math.dist(p,q)
        if w<7 or(k<len(vit) and vit[k]=='1'):continue
        ux,uy=(q[0]-p[0])/w,(q[1]-p[1])/w;nx,ny=-uy*sens,ux*sens;u=random.uniform(1.5,5)
        while u<w-1:
            d=random.uniform(2.7,4.4);x,y=p[0]+ux*u+nx*d,p[1]+uy*u+ny*d;u+=random.uniform(5,8.5)
            if random.random()<.13 or aproape(x,y,3.9) or not liber(Point(x,y),1.7,1.4,3.3):continue
            D['tr'].append([round(x*10),round(y*10),random.choice(SP),random.randint(52,108),0,1]);pune(x,y);n+=1
        u=1.6;tine=0;fel=0;gol=0
        while u<w-1.4: # gardul grădinii, cu goluri la scări
            if tine<=0:fel=random.random()<.45;tine=random.randint(3,8);gol=1
            tine-=1;x,y=p[0]+ux*u+nx*5.4,p[1]+uy*u+ny*5.4;u+=2.95
            if gol or random.random()<.08:gol=0;continue
            if H[(round(x*10)//30,round(y*10)//30)] or not liber(Point(x,y),2.2,.7,3.0):continue
            D['gv'].append([round(x*10),round(y*10),round(math.atan2(uy,ux),2)]+([1] if fel else []));H[(round(x*10)//30,round(y*10)//30)]+=1;h+=1
print('pomi',n,'garduri',h,'pomi în total',len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
