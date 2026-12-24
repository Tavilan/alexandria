"""Transformă datele Overture/OpenStreetMap în data/oras.json (coordonate locale, decimetri, x=est, y=nord)."""
import pyarrow.parquet as pq,shapely,math,json,random,sys,os
from shapely.geometry import box,Point,LineString,Polygon
from shapely.ops import unary_union,substring
from shapely.strtree import STRtree
D=sys.argv[1];OUT=sys.argv[2];random.seed(7)
COS=math.cos(math.radians(43.9763));K=111320*COS;KY=111132
la0,lo0=43.9763-750/KY,25.3333-300/K
P=lambda g:shapely.transform(shapely.from_wkb(g),lambda a:(a-[lo0,la0])*[K,KY])
rd=lambda n:pq.read_table(f"{D}/{n}.parquet").to_pylist()
XB=(-2400,-1800,2400,1800);area=box(*XB);CS=200
def polys(g):
    if g.is_empty:return[]
    if g.geom_type=='Polygon':return[g]
    return[p for q in getattr(g,'geoms',[]) for p in polys(q)]
ri=lambda v:int(round(v*10))
def ring(c):
    c=list(c)[:-1];o=[];px=py=0
    for x,y in c:
        X,Y=ri(x),ri(y);o+=[X-px,Y-py];px,py=X,Y
    return o
enc=lambda p:[ring(p.exterior.coords)]+[ring(h.coords) for h in p.interiors]
# ---------- drumuri
W={'primary':10,'trunk':10,'secondary':8.5,'tertiary':7.5,'unclassified':6,'residential':6,'living_street':5,'service':4,'unknown':4,'track':3,'pedestrian':11,'footway':2.2,'path':1.5,'cycleway':2,'steps':2}
seg=[];rail=[]
for x in rd('segment'):
    g=P(x['geometry']).intersection(area)
    for l in ([g] if g.geom_type=='LineString' else getattr(g,'geoms',[])):
        if l.geom_type!='LineString' or l.length<2:continue
        if x['subtype']=='rail':rail.append(l);continue
        fl=[f for r in x['road_flags'] or [] for f in (r['values'] or [])]
        if 'is_tunnel' in fl:continue
        n=(x['names'] or {}).get('primary') or ''
        if n=='109':n=''
        full=P(x['geometry']);cs=sorted({round(c['at'],6) for c in x['connectors'] or []}|{0,1})
        seg.append((x['class'],n,l,cs if l.equals(full) else [0,1]))
print('segmente',len(seg),'cale ferată',len(rail))
car=[s for s in seg if s[0] not in('pedestrian','footway','path','cycleway','steps','track')]
ped=[s for s in seg if s[0]=='pedestrian']
foot=[s for s in seg if s[0] in('footway','path','cycleway','steps')]
buf=lambda s,e=0:s[2].buffer(W.get(s[0],4)/2+e,cap_style='round',quad_segs=3)
road=unary_union([buf(s) for s in car]).buffer(1.5,quad_segs=2).buffer(-1.5,quad_segs=2)
track=unary_union([buf(s) for s in seg if s[0]=='track'])
pedA=unary_union([s[2].buffer(5.5,cap_style='flat') for s in ped]+[buf(s) for s in foot])
walk=unary_union([buf(s,2.2) for s in car if s[0] not in('service','unknown','trunk')])
# ---------- clădiri
B=[]
for x in rd('building'):
    for g in polys(P(x['geometry'])):
        c=g.centroid
        if not(XB[0]+20<c.x<XB[2]-20 and XB[1]+20<c.y<XB[3]-20) or g.area<9:continue
        g=g.simplify(.35)
        if g.geom_type!='Polygon' or not g.is_valid:continue
        B.append([x,Polygon(g.exterior),c])
bt=STRtree([b[1] for b in B]);keep=[]
for i,b in enumerate(B): # scoate dublurile suprapuse între surse
    ok=True
    for j in bt.query(b[1]):
        if j!=i and b[1].intersection(B[j][1]).area>.4*b[1].area and (B[j][1].area,j)>(b[1].area,i):ok=False;break
    if ok:keep.append(b)
B=keep
centru=[s[2] for s in seg if s[1] in('Strada Libertății','Strada Dunării')];cU=unary_union(centru)
name=lambda x:(x['names'] or {}).get('primary') or ''
SPEC=[('catedrala',(85,-196)),('primaria',(-148,121)),('prefectura',(-120,-54)),('gara',(-332,-544)),('casa_marin',(4,-102)),('finante',(-43,-80)),('casa_cultura',(1,28)),('piata',(411,-323)),('sf_apostoli',(-159,304)),('tineri',(215,-222)),('lipscani',(223,-133)),('muzeu',(-210,169))]
out=[];sp={}
def near(p):return min(range(len(B)),key=lambda i:B[i][2].distance(Point(p)))
for n,p in SPEC:sp[near(p)]=n
SPB={}
for i,(x,g,c) in enumerate(B):
    A=g.area;mr=g.minimum_rotated_rectangle;mc=list(mr.exterior.coords)
    a,b=sorted((math.dist(mc[0],mc[1]),math.dist(mc[1],mc[2])));cl=x['class'];nm=name(x);osm=x['sources'][0]['dataset']=='OpenStreetMap'
    d=cU.distance(c);h=random.random();fl=x['num_floors']
    if i in sp:t=5
    elif cl in('religious','chapel') or nm.startswith('Biserica'):t=4
    elif cl=='silo':t=6
    elif cl=='industrial' or (A>1500 and a>25 and cl!='apartments'):t=2;
    elif cl=='apartments' or nm.startswith('Bl') or (osm and cl is None and A>200 and 9<a<34 and b>17 and (Point(200,-100).distance(c)<900 or A>330)):t=1
    elif cl in('school','government','hospital','public','commercial','retail','train_station','supermarket','kindergarten') or (nm and A>150):t=3
    elif A<34 or (not osm and A<60):t=7
    else:t=0
    if t==1:
        if not fl: fl=4 if h<.72 or d>260 else random.choice([6,7,8])
        H=(fl+1)*2.85+.9
    elif t==0:fl=2 if (h<.17 and A>70) else 1;H=fl*2.9+.5
    elif t==2:fl=1;H=6+h*4 if A>400 else 4.5
    elif t==3:fl=2+(h>.5);H=fl*3.4+.8
    elif t==4:fl=1;H=9
    elif t==6:fl=1;H=28
    elif t==7:fl=1;H=2.2+h*.7
    else:
        fl={'primaria':4,'prefectura':5,'casa_cultura':3,'piata':1,'tineri':2,'lipscani':2,'muzeu':2,'gara':2}.get(sp[i],1);H=fl*3.6+1.2
    shop=1 if t==1 and d<62 else 0
    out.append([t,ri(H),fl,shop,sp.get(i,0) or 0,ring(shapely.geometry.polygon.orient(g).exterior.coords)])
    if i in sp:SPB[sp[i]]=[round(c.x,1),round(c.y,1)]
print('clădiri',len(out),{t:sum(o[0]==t for o in out) for t in range(8)},SPB)
bU=[b[1] for b in B];bt=STRtree(bU)
apron=unary_union([b[1].buffer(4.5,join_style='mitre') for b,o in zip(B,out) if o[3] or o[0]==5])
shops=unary_union([b[1].buffer(7,join_style='mitre') for b,o in zip(B,out) if o[4]=='primaria'])
pedA=pedA.union(apron).union(shops)
# ---------- sol, fără suprapuneri (fiecare strat scade straturile de deasupra)
LU=rd('land_use');parks=[];forest=[];pitch=[];farm=[];cem=[]
for x in LU:
    for g in polys(P(x['geometry']).intersection(area)):
        c=x['class']
        if c in('park','grass','garden','meadow','flowerbed','playground'):parks.append(g)
        elif c in('pitch','stadium'):pitch.append(g)
        elif c=='pedestrian':pedA=pedA.union(g)
        elif c in('farmland','vineyard'):farm.append(g)
        elif c=='cemetery':cem.append(g)
woods=[g for x in rd('land') if x['class'] in('wood','forest') for g in polys(P(x['geometry']).intersection(area))]
water=[]
for x in rd('water'):
    g=P(x['geometry']).buffer(0) if 'olygon' in P(x['geometry']).geom_type else P(x['geometry']).buffer(9 if x['class']=='river' else 2)
    if x['class']!='wastewater':water+=polys(g.intersection(area))
U=lambda l:unary_union([g.buffer(0) for g in l])
railA=U([r.buffer(2.3,cap_style='flat') for r in rail])
wat=U(water).difference(road);pk=[('road',road),('rail',railA),('walk',walk),('ped',pedA),('water',wat),('track',track),('pitch',U(pitch)),('park',U(parks+cem)),('wood',U(woods)),('farm',U(farm))]
acc=None;L=[]
for n,g in pk:
    g=g.intersection(area).buffer(0);r=g if acc is None else g.difference(acc);acc=g if acc is None else acc.union(g);L.append((n,r.simplify(.08)))
L.append(('ground',area.difference(acc)))
tiles={}
for n,g in L:
    shapely.prepare(g)
    for i in range(XB[0]//CS,XB[2]//CS):
        for j in range(XB[1]//CS,XB[3]//CS):
            q=polys(shapely.intersection(g,box(i*CS,j*CS,(i+1)*CS,(j+1)*CS)))
            q=[enc(p) for p in q if p.area>.25]
            if q:tiles.setdefault(f"{i},{j}",{})[n]=q
print('dale',len(tiles))
# ---------- garduri
houses=[b for b,o in zip(bU,out) if o[0]==0];ht=STRtree(houses)
block=unary_union([b.buffer(6) for b,o in zip(bU,out) if o[0] in(1,3,5)])
noF=unary_union([road.buffer(2.6),block,pedA.buffer(2),U(parks+pitch+cem).buffer(1),wat]);shapely.prepare(noF)
F=[]
for c,n,l,_ in car:
    if c in('service','unknown','trunk','primary') and c!='primary':continue
    for s in(1,-1):
        o=l.offset_curve(s*(W[c]/2+3.0)).difference(noF)
        for q in ([o] if o.geom_type=='LineString' else getattr(o,'geoms',[])):
            if q.length<5:continue
            k=0
            while k<q.length-3:
                e=min(q.length,k+random.uniform(11,17));u=substring(q,k,e);m=u.interpolate(.5,True)
                if len(ht.query(m.buffer(24),predicate='intersects')) and not len(bt.query(u.buffer(.15),predicate='intersects')):
                    a,b=u.coords[0],u.coords[-1];F.append([ri(a[0]),ri(a[1]),ri(b[0]),ri(b[1]),random.randrange(6),1 if random.random()<.8 else 0])
                k=e
print('garduri',len(F))
# ---------- copaci: 0 tei/arțar 1 salcie 2 brad 3 plop 4 pom 5 nuc
T=[];tree_no=unary_union([road.buffer(.7),railA.buffer(2),wat]);shapely.prepare(tree_no)
def tr(x,y,k,s,r=1.6):
    p=Point(x,y)
    if not area.contains(p) or shapely.intersects(tree_no,p) or len(bt.query(p.buffer(r),predicate='intersects')):return
    T.append([ri(x),ri(y),k,int(s*100)])
wd={'Strada Libertății','Strada Dunării'}
for c,n,l,_ in car:
    if c in('service','unknown','trunk'):continue
    k=random.uniform(3,9)
    while k<l.length-4:
        p=l.interpolate(k);q=l.interpolate(k+.5);dx,dy=q.x-p.x,q.y-p.y;m=math.hypot(dx,dy) or 1;o=W[c]/2+1.35
        for s in(1,-1):
            if random.random()<(.75 if c in('primary','secondary') else .5):tr(p.x-dy/m*o*s,p.y+dx/m*o*s,random.choices([0,1,3,5,4],[6,.5 if n not in wd else 1.3,1,2,2])[0],random.uniform(.6,1.15),1.2)
        k+=random.uniform(8,15)
def fill(gs,den,kinds,rmin):
    for g in gs:
        a=g.bounds;n=int(g.area/den)
        for _ in range(n):
            x,y=random.uniform(a[0],a[2]),random.uniform(a[1],a[3])
            if g.contains(Point(x,y)) and not pedA.contains(Point(x,y)):tr(x,y,random.choice(kinds),random.uniform(.7,1.35),rmin)
shapely.prepare(pedA)
fill([g for g in parks if g.area<30000],75,[0,0,2,2,1,5],2.5);fill([g for g in parks if g.area>=30000],70,[0,0,3,5,0],2)
fill(woods,150,[0,3,0,5],2);fill(cem,220,[2,0],1)
for h in houses:
    if random.random()<.75:
        c=h.centroid;a=random.uniform(0,6.3);r=random.uniform(9,17);tr(c.x+r*math.cos(a),c.y+r*math.sin(a),random.choice([4,4,4,5,0]),random.uniform(.55,.95))
for b,o in zip(bU,out):
    if o[0]==1:
        for _ in range(3):
            c=b.exterior.interpolate(random.random(),True);a=random.uniform(0,6.3);tr(c.x+6*math.cos(a),c.y+6*math.sin(a),random.choice([0,2,5,3]),random.uniform(.6,1.1),2.5)
print('copaci',len(T))
# ---------- graf rutier
N={};NL=[];E=[];names=[''];
def node(p):
    k=(round(p[0]),round(p[1]))
    if k not in N:N[k]=len(NL);NL.append([ri(p[0]),ri(p[1])])
    return N[k]
CL=['primary','trunk','secondary','tertiary','residential','unclassified','living_street','service','unknown','track','pedestrian','footway']
for c,n,l,cs in seg:
    if n not in names:names.append(n)
    for a,b in zip(cs,cs[1:]):
        u=substring(l,a,b,True)
        if u.geom_type!='LineString' or u.length<.5:continue
        q=list(u.simplify(.2).coords);E.append([node(q[0]),node(q[-1]),CL.index(c) if c in CL else 11,names.index(n),[ri(v) for p in q[1:-1] for v in p]])
X=[]
cr=[P(x['geometry']) for x in rd('infrastructure') if x['class']=='crossing']
ct=STRtree([s[2] for s in car])
for p in cr:
    if p.geom_type!='Point' or not area.contains(p):continue
    i=ct.nearest(p);c,n,l,_=car[i]
    if l.distance(p)>2 or c=='service':continue
    k=l.project(p);a,b=l.interpolate(max(0,k-1)),l.interpolate(min(l.length,k+1));X.append([ri(p.x),ri(p.y),round(math.atan2(b.y-a.y,b.x-a.x),3),ri(W[c])])
json.dump(dict(b=out,t=tiles,f=F,tr=T,n=NL,e=E,nm=names,x=X,sp=SPB,rail=[[ri(v) for p in r.coords for v in p] for r in rail]),open(OUT,'w'),separators=(',',':'),ensure_ascii=False)
print('noduri',len(NL),'muchii',len(E),'treceri',len(X),os.path.getsize(OUT)//1024,'KB')
