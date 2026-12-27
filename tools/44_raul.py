"""Râul Vedea, după fotografiile de pe podul de pe București și de pe malul dinspre strada Mihăiță Filipescu: apa umple toată albia, iar drumul trece cu vreo 13 m deasupra ei.
Se rulează o dată, după 43_fabricii.py, și modifică data/oras.json:
  t[dală].mal   bucățile malului, triunghiuri și patrulatere [x,y,h, x,y,h, ...] în decimetri, y spre nord, h sub nivelul străzii
  t[dală].jos   oglinda apei, la JOS metri; `water` și `nisip` pleacă de acolo
  malz          marginea apei (linii), pe unde nu se mai poate merge
Rulare: python3 tools/44_raul.py (cere shapely)"""
import json,math
from shapely.geometry import Polygon,Point,LineString,MultiPolygon,box
from shapely.ops import unary_union,triangulate
from shapely.prepared import prep
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'raul' in fac:raise SystemExit('făcut deja')
fac.append('raul')
CS=200;JOS=-8.8
def dec(r):
    o=[];x=y=0
    for i in range(0,len(r),2):
        x,y=(r[0],r[1]) if i==0 else (x+r[i],y+r[i+1]);o.append((x/10,y/10))
    return o
def cod(P):
    a=b=0;o=[]
    P=[(round(x*10),round(y*10)) for x,y in P];P=[p for i,p in enumerate(P) if not i or p!=P[i-1]]
    for x,y in P:o+=[x-a,y-b];a,b=x,y
    return o
pol=lambda g:[a for a in getattr(g,'geoms',[g]) if a.geom_type=='Polygon' and a.area>.3]
pl=lambda p:Polygon(dec(p[0]),[dec(h) for h in p[1:]]).buffer(0)
def strat(*n):return unary_union([pl(p).buffer(.03) for v in D['t'].values() for m in n for p in v.get(m,[])])
N=strat('nisip');W=strat('water');W=unary_union([g for g in pol(W) if g.area>9000])
ALB=unary_union([N,W.buffer(9)]).buffer(14).buffer(-14).buffer(.1);ALB=max(pol(ALB),key=lambda g:g.area)
# lunca de lângă podul de fier: pășunea joasă ține până la poteca de pe dig
LUNCA=Polygon([(985,819),(990,811),(1131,608),(1152,586),(1212,565),(1262,590),(1060,860),(1015,858)])
FIER=LineString([(986,810),(1092,868)]).buffer(2.4,cap_style='flat') # podul vechi de fier
# drumul spre pod vine pe un dig; dincolo de capetele podului rămâne pământ sub el
A,E=(1355.3,585.2),(-.7015,-.7126) # y spre nord
ax=lambda t,o=0:(A[0]+E[0]*t-E[1]*o,A[1]+E[1]*t+E[0]*o)
dig=lambda a,b,w:Polygon([ax(a,-w),ax(b,-w),ax(b,w),ax(a,w)])
capete=unary_union([dig(-260,-24,9.6),dig(107,330,9.6)])
pas=unary_union([strat('ped','road','walk','track','bici','rail')]).difference(dig(-24,107,30)).difference(ALB.buffer(1)).difference(FIER.buffer(3).intersection(box(990,800,1100,900))).buffer(1.6)
case=unary_union([Polygon(dec(b[5])).buffer(4) for b in D['b'] if len(b[5])>5])
CR=unary_union([ALB.buffer(10),LUNCA]).difference(capete).difference(pas).difference(case).buffer(-1.5).buffer(1.5)
CR=max(pol(CR),key=lambda g:g.area)
AP=ALB.buffer(-3).difference(dig(-260,-10,16)).difference(dig(93,330,16)).buffer(-2).buffer(2);AP=max(pol(AP),key=lambda g:g.area)
CR=unary_union([CR,AP.buffer(.5)]);MAL=CR.difference(AP);marg,apa=CR.boundary,AP.boundary
r=lambda x,y:(lambda q:q-math.floor(q))(math.sin(round(x)*12.9898+round(y)*78.233)*43758.5453)
def h(x,y):
    p=Point(x,y);a=marg.distance(p);b=apa.distance(p) if not AP.contains(p) else 0
    if a<.06:return .03
    if b<.06:return JOS+.04
    l=min(11,.6*(a+b));v=-6.6*a/l if a<l else -6.6+(JOS+6.4)*(a-l)/(a+b-l)
    return min(.03,v+(r(x,y)-.5)*.5*min(1,a/3,b/3))
FEL=['nisip','water','ground','park','wood','farm','verge','walk','ped','pitch','track','road']
xm,ym,xM,yM=CR.bounds;PC=prep(CR);nr=0;sters=0
poduri=[Point(1320,551),Point(1045,840)]
sub=dig(-24,107,40) # sub pod dispar trotuarul și marginea, nu drumul
for i in range(math.floor(xm/CS),math.floor(xM/CS)+1):
    for j in range(math.floor(ym/CS),math.floor(yM/CS)+1):
        C=box(i*CS,j*CS,i*CS+CS,j*CS+CS)
        if not PC.intersects(C):continue
        T=D['t'].setdefault('%d,%d'%(i,j),{})
        for f in FEL:
            if f not in T:continue
            o=[]
            for p in T[f]:
                g=pl(p)
                if not g.intersects(CR):o.append(p);continue
                q=g.difference(CR)
                if f=='road':q=unary_union([q,g.intersection(sub)])
                o+=[[cod(a.exterior.coords[:-1])]+[cod(h_.coords[:-1]) for h_ in a.interiors] for a in pol(q) if a.area>.5]
            if o:T[f]=o
            else:del T[f]
        g=AP.buffer(.7).intersection(C)
        if g.area>.5:T['jos']=[[cod(a.exterior.coords[:-1])]+[cod(q.coords[:-1]) for q in a.interiors] for a in pol(g)]
        m=MAL.intersection(C)
        if m.area<.5:continue
        d=min(p.distance(Point(i*CS+100,j*CS+100)) for p in poduri);P=5 if d<290 else 10;L=[]
        K=int(CS/P)
        for a in range(K):
            for b in range(K):
                c=m.intersection(box(i*CS+a*P,j*CS+b*P,i*CS+a*P+P,j*CS+b*P+P))
                for g in pol(c):
                    g=g.simplify(.12)
                    if g.area<.05:continue
                    q=[t for t in triangulate(g) if g.contains(t.representative_point())] if not(len(g.exterior.coords)==4) else [g]
                    for t in q:
                        t=Polygon(t.exterior.coords[::1 if t.exterior.is_ccw else -1]);L.append([v for x,y in t.exterior.coords[:-1] for v in(round(x*10),round(y*10),round(h(x,y)*10))]);nr+=1
        T['mal']=L
Z=[]
for g in pol(AP.buffer(1.2)):
    for ri in [g.exterior]+list(g.interiors):
        l=LineString(ri.simplify(.8).coords).difference(dig(-30,112,8.6)).difference(FIER) # pe sub poduri malul nu oprește pe nimeni de sus
        for q in getattr(l,'geoms',[l]):Z.append(cod(q.coords))
D['malz']=Z
# ce creștea în albie pleacă
CB=prep(CR.buffer(-.6));n=len(D['tr']);D['tr']=[t for t in D['tr'] if not CB.contains(Point(t[0]/10,t[1]/10))]
for k in('f','x','pk','gp','gv','cp','fe'):
    a=len(D[k]);D[k]=[f for f in D[k] if not CB.contains(Point((f[0]+f[2])/20,(f[1]+f[3])/20) if k=='f' else Point(f[0]/10,f[1]/10))];print(k,a-len(D[k]),end=' ')
json.dump(D,open(F,'w'),ensure_ascii=False,separators=(',',':'));print('\nmal',nr,'apă',round(AP.area),'pomi',n-len(D['tr']))
