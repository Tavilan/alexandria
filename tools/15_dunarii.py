"""Strada Dunării, în afara centrului, după fotografii. Se rulează o dată, după 13_gradini.py și 14_strazi_case.py; modifică data/oras.json și data/fise.json:
- între case (x 900-1300) teii mari de la bordură devin pomi tineri și rari;
- blocul P+4 de lângă Libertății, care pe hartă era o clădire joasă (10057);
- platanii și plopii de la bordură spre ieșire și pomii deși de la capătul dinspre Roșiori.
Rulare: python3 tools/15_dunarii.py   (cere shapely)"""
import json,math,random
from shapely.geometry import LineString,Polygon,Point
from shapely.ops import unary_union
from shapely.strtree import STRtree
F='data/oras.json';G='data/fise.json';D=json.load(open(F));B=json.load(open(G));fac=D.setdefault('gradini',[])
if 'dunarii' in fac:raise SystemExit('făcut deja')
fac.append('dunarii');random.seed(15)
def linie(e):
    a,b=D['n'][e[0]],D['n'][e[1]];return LineString([(q[0]/10,q[1]/10) for q in [a]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[b]])
def pol(b):
    x=y=0;o=[]
    for k in range(0,len(b[5]),2):x+=b[5][k];y+=b[5][k+1];o.append((x/10,y/10))
    return Polygon(o)
DU=[(e,linie(e)) for e in D['e'] if D['nm'][e[3]]=='Strada Dunării' and e[5]==68];ax=unary_union([l for _,l in DU]);W=6.8
# blocul lipsă: fața spre stradă de la (1312,1303) la (1333,1358), adânc de 12 m
a,b=(1312,1303),(1333,1358);n=math.dist(a,b);nx,nz=-(b[1]-a[1])/n*12,(b[0]-a[0])/n*12
R=[(p[0],-p[1]) for p in(a,b,(b[0]+nx,b[1]+nz),(a[0]+nx,a[1]+nz))]
semn=lambda P:sum(p[0]*q[1]-q[0]*p[1] for p,q in zip(P,P[1:]+P[:1]))>0
if semn(R)!=semn(list(pol(D['b'][1274]).exterior.coords)[:-1]):R=R[::-1]
o=[];px=py=0
for x,y in R:X,Y=round(x*10),round(y*10);o+=[X-px,Y-py];px,py=X,Y
q=D['b'][10057];q[0:6]=[1,152,4,0,0,o];B['b']['10057']={'c':'#b9b3a6','et':4,'fel':'bloc','pet':['#e6e2d8','#c9c2b2'],'soc':'#8f8a80'}
CL=[pol(b).buffer(0) for b in D['b']];ARB=STRtree(CL);T=[]
alt=unary_union([linie(e).buffer(e[5]/10+(2.5 if e[2]<7 else .8)) for e in D['e'] if D['nm'][e[3]]!='Strada Dunării' and e[2]!=10 and linie(e).distance(ax)<30])
for t in D['tr']:
    p=Point(t[0]/10,t[1]/10)
    if CL[10057].buffer(1).contains(p):continue
    if (-1525<p.x<-430 or 520<p.x<900) and W<ax.distance(p)<W+5.4:continue # trotuarul lat rămâne liber, pomii stau în grădini
    if 905<p.x<1300 and ax.distance(p)<11.5:
        if random.random()<.45:continue
        t=[*t[:2],random.choice([9,9,11,4,10]),random.randint(42,60)]
    T.append(t)
# în fața blocului nu sunt garduri de curte, numai grădină
fata=LineString([(x,-y) for x,y in(a,b)]).buffer(17,cap_style='flat');D['f']=[f for f in D['f'] if not fata.intersects(LineString([(f[0]/10,f[1]/10),(f[2]/10,f[3]/10)]))]
D['tr']=T;n0=len(T)
def rand(xa,xb,parte,d,pas,sp,m0,m1): # parte: 1 = spre nord-est, -1 = spre sud-vest
    for e,l in DU:
        k=random.uniform(0,pas)
        while k<l.length:
            p,q=l.interpolate(k),l.interpolate(min(l.length,k+.3));k+=pas*random.uniform(.85,1.2);m=math.hypot(q.x-p.x,q.y-p.y)
            if m<.05 or not xa<p.x<xb:continue
            ux,uy=(q.x-p.x)/m,(q.y-p.y)/m
            if ux<0:ux,uy=-ux,-uy
            f=d+random.uniform(-.4,.4);c=Point(p.x-uy*f*parte,p.y+ux*f*parte)
            if alt.contains(c) or ax.distance(c)<W+1 or len(ARB.query(c.buffer(1.5),predicate='intersects')) or any(abs(t[0]/10-c.x)<2.6 and abs(t[1]/10-c.y)<2.6 for t in D['tr'][-400:]):continue
            D['tr'].append([round(c.x*10),round(c.y*10),random.choice(sp),random.randint(m0,m1),0,1])
rand(-1525,-1350,-1,W+5.6,5.5,[12,12,12,0,8],85,120);rand(-1525,-1350,-1,W+9.5,6.5,[12,12,5,4,8],80,120)
rand(1300,1366,-1,W+6.2,5.6,[12,12,4,5,0,1],80,115);rand(1300,1366,-1,W+9.6,6.4,[12,5,4,6],70,105)
rand(-1185,-1108,1,W+7,3.4,[15,15,17,2,5],80,120);rand(-1185,-1108,1,W+10,4.6,[15,17,5,2],90,125)
rand(1318,1350,1,W+4.6,8,[3],120,150);rand(1372,1500,1,W+4.2,7.5,[12,12,12,0,5],85,115);rand(1366,1384,-1,W+5.4,6,[12],95,120)
for e,l in DU: # gardul de plasă cu stâlpi albi de la grădinița cu brazi
    k=1.3
    while k<l.length-1.3:
        p,q=l.interpolate(k-.4),l.interpolate(k+.4);k+=2.6;m=math.hypot(q.x-p.x,q.y-p.y)
        if m<.1 or not -1185<p.x<-1108:continue
        ux,uy=(q.x-p.x)/m,(q.y-p.y)/m
        if ux<0:ux,uy=-ux,-uy
        c=Point((p.x+q.x)/2-uy*(W+5.9),(p.y+q.y)/2+ux*(W+5.9))
        if not alt.contains(c):D['gv'].append([round(c.x*10),round(c.y*10),round(math.atan2(uy,ux),2),1])
b=D['b'][1324]
if len(b)>8:b[8]='100000010' # capătul dinspre Libertății are apartamente la parter
print('pomi puși',len(D['tr'])-n0)
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False);json.dump(B,open(G,'w'),separators=(',',':'),ensure_ascii=False)
