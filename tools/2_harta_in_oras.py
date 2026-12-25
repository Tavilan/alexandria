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
XB=(-2400,-2400,2400,1800);area=box(*XB);CS=200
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
ALEI=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'corecturi.json')))['alei'] # aleile din spatele blocurilor (presupuse)
_bl=unary_union([P(x['geometry']) for x in rd('building')]).buffer(1.6);_dr=unary_union([s[2] for s in seg if s[0] not in('footway','path','pedestrian','steps','cycleway')])
_n=0
for al,lg in ALEI:
    l=LineString([(q[0],-q[1]) for q in al])
    if l.distance(_dr)<4 or l.intersects(_bl) or not lg:continue
    seg.append(('service','',l,[0,1]));_n+=1
    m=LineString([(q[0],-q[1]) for q in lg])
    if m.length>1.5 and not m.intersects(_bl):seg.append(('service','',m,[0,1]))
print('alei adăugate',_n)
GARA=lambda a,b,c=math.cos(.85),s=math.sin(.85):(-332+a*c+b*s,-(543.6-a*s+b*c)) # reperul gării: a = spre oraș, b = de-a lungul liniei
linii_gara=[LineString([GARA(a-.8,-150+i*14),GARA(a+.8,170-i*12)]) for i,a in enumerate((-32,-37.5,-43))];rail+=linii_gara
# linia spre Roșiori urcă pe un taluz și trece peste Șoseaua de Centură pe un pod de beton
SUS=[];_z=box(-2235,200,-1815,300);_r=[]
for r in rail:
    q=r.intersection(_z)
    if q.length>300:SUS.append(q if q.geom_type=='LineString' else max(q.geoms,key=lambda g:g.length));d=r.difference(_z.buffer(-.01));_r+=[g for g in getattr(d,'geoms',[d]) if g.length>1]
    else:_r.append(r)
rail=_r
print('segmente',len(seg),'cale ferată',len(rail))
# capătul străzii Alexandru Ghica e drum de pământ, iar strada Vedea se îngustează între două ziduri la nr. 16
def taie(n,z,cls):
    o=[]
    for s in seg:
        if s[1]!=n or not s[2].intersects(z):o.append(s);continue
        for g,c in((s[2].difference(z),s[0]),(s[2].intersection(z),cls)):
            o+=[(c,n if c==s[0] else '',l,[0,1]) for l in getattr(g,'geoms',[g]) if l.length>2]
    return o
seg=taie('Strada Alexandru Ghica',box(-700,1640,-300,2000),'track');seg=taie('Strada Vedea',box(868,730,925,800),'service')
COLF=LineString([(160,12),(290,156)]) # Colfescu între blocuri: mașini în spic pe ambele părți
car=[s for s in seg if s[0] not in('pedestrian','footway','path','cycleway','steps','track')]
ped=[s for s in seg if s[0]=='pedestrian']
foot=[s for s in seg if s[0] in('footway','path','cycleway','steps')]
# lățimile reale: străzile mari după înfățișarea de pe teren, celelalte după distanța dintre fronturile de case
LAT={'Strada Turnu Măgurele':12.5,'Strada Dunării':13.5,'Strada București':13,'Strada Constantin Brâncoveanu':9,'Strada Alexandru Colfescu':9,'Strada Libertății':7.2,'Strada 1 Mai':7.5,'Strada Carpați':7.5,'Strada Ion Creangă':7.5,'Strada Turnu Măgurele':9}
mari=[s for s in seg if s[1]=='Strada Dunării' and s[0]=='primary']
def dubla(s): # sens separat: altă bucată aproape paralelă la mai puțin de 16 m
    m=s[2].interpolate(.5,True);return any(o is not s and 4<o[2].distance(m)<16 and 0<o[2].project(m)<o[2].length for o in mari)
BR=[P(x['geometry']) for x in rd('building')];BR=[g for g in BR if g.geom_type=='Polygon' and g.area>45];brt=STRtree(BR)
front={}
for c,n,l,_ in car:
    if c in('service','unknown'):continue
    k=4
    while k<l.length:
        a,b=l.interpolate(k),l.interpolate(min(l.length,k+.5));dx,dy=b.x-a.x,b.y-a.y;m=math.hypot(dx,dy)
        if m>.1:
            for sg in(1,-1):
                q=LineString([a,(a.x-dy/m*30*sg,a.y+dx/m*30*sg)]);h=[a.distance(q.intersection(BR[i])) for i in brt.query(q,predicate='intersects')];front.setdefault((n,c),[]).append(min(h) if h else 30)
        k+=5
def spreHan(s):return s[1]=='Strada Dunării' and s[2].interpolate(.5,True).x<-1640 # spre Nanov: o bandă pe sens, fără trotuar
def viilor(s):return s[0]=='unclassified' and not s[1] and s[2].distance(LineString([(-240,-705),(-143,-801),(17,-944),(303,-1261)]))<12 # strada Viilor, fără nume pe hartă
def margine(s): # cartierele de case de la periferie: fără trotuar, pământ până la asfalt
    m=s[2].interpolate(.5,True);return spreHan(s) or viilor(s) or s[1] in('Șoseaua Alexandria-Pitești','Șoseaua de Centură') and m.y>950 or s[0]=='primary' and not s[1] and math.hypot(m.x,m.y)>1800 or s[0] in('residential','unclassified','living_street') and math.hypot(m.x,m.y-100)>1330
def latime(s):
    if s[0]=='service' and s[2].distance(Point(890,765))<12:return 3.6
    if spreHan(s):return 7.6
    if s[1]=='Strada Dunării' and s[0]=='primary' and dubla(s):return 8
    if s[1] in LAT and s[0]!='pedestrian':return LAT[s[1]]
    return W.get(s[0],4)+(1 if s[0]=='residential' and s[1] else 0)
def limita(s): # jumătatea fâșiei publice, până la gard
    w=latime(s)/2
    if spreHan(s):return 9.5
    if s[1]=='Strada Dunării':return 12.6 if w>5 else w+5.5
    v=sorted(front.get((s[1],s[0]),[8]));f=v[len(v)//10] if s[1] else 6.8
    return max(w+2.2,min(9.6 if s[0]!='primary' else 13,f-.3))
buf=lambda s,e=0:s[2].buffer(latime(s)/2+e,cap_style='round',quad_segs=3)
road=unary_union([buf(s) for s in car]).buffer(1.5,quad_segs=2).buffer(-1.5,quad_segs=2)
track=unary_union([buf(s,1) for s in seg if s[0]=='track'])
pedA=unary_union([s[2].buffer(5.5,cap_style='flat') for s in ped]+[buf(s) for s in foot])
str_=[s for s in car if s[0] not in('service','unknown','trunk')]
PLIN={'Strada Dunării','Strada Constantin Brâncoveanu','Strada Alexandru Colfescu'} # trotuar pavat până la bordură
def inel(l,a,b):return l.buffer(b,cap_style='flat',quad_segs=3).difference(l.buffer(a,cap_style='flat',quad_segs=3))
def plin(s):return s[1] in PLIN or limita(s)-latime(s)/2<3.2
walk=unary_union([s[2].buffer(limita(s),cap_style='round',quad_segs=3) if plin(s) else inel(s[2],limita(s)-1.9,limita(s)-.2) for s in str_ if not margine(s)])
verge=unary_union([s[2].buffer(limita(s)-1,cap_style='flat',quad_segs=3) for s in str_ if not plin(s) and not margine(s)])
_cl=unary_union([s[2] for s in str_ if s[1]=='Strada Alexandru Colfescu']);_cl=_cl.intersection(COLF.buffer(30,cap_style='flat'));SPIC=_cl.buffer(9.4,cap_style='flat').difference(_cl.buffer(4.4))
walk=walk.difference(SPIC).union(_cl.buffer(11.2,cap_style='flat').difference(_cl.buffer(9.4,cap_style='flat')));verge=verge.difference(SPIC)
bici=unary_union([inel(s[2],8.05,9.75) for s in str_ if s[1]=='Strada Dunării' and latime(s)>12])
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
# clădirile din hartă care calcă pe carosabil se taie la marginea lui; anexele mici de pe alei dispar
AXE=[(s[2],latime(s)/2+.9,s[0]) for s in car];axt=STRtree([a[0] for a in AXE]);keep=[]
for x,g,c in B:
    A=g.area
    for j in axt.query(g.buffer(6)):
        l,w,k=AXE[j];alee=k in('service','unknown')
        if alee and A>160:continue
        q=l.buffer(1.7 if alee else w,cap_style='flat')
        if q.intersects(g):
            r=g.difference(q);g=max(polys(r),key=lambda v:v.area,default=Polygon()) if not r.is_empty else Polygon()
            if g.is_empty:break
    if g.is_empty or g.area<max(9,.35*A):continue
    keep.append([x,Polygon(g.exterior),g.centroid])
SCO=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'corecturi.json')))['scoase'];keep=[b for b in keep if not any(b[2].distance(Point(q[0],-q[1]))<5 for q in SCO)]
print('clădiri scoase de pe drum',len(B)-len(keep));B=keep
centru=[s[2] for s in seg if s[1] in('Strada Libertății','Strada Dunării')];cU=unary_union(centru)
name=lambda x:(x['names'] or {}).get('primary') or ''
SPEC=[('catedrala',(85,-196)),('primaria',(-148,121)),('prefectura',(-120,-54)),('gara',(-332,-544)),('casa_marin',(4,-102)),('finante',(-43,-80)),('casa_cultura',(1,28)),('piata',(411,-323)),('sf_apostoli',(-159,304)),('tineri',(215,-222)),('lipscani',(223,-133)),('muzeu',(-210,169)),('siloz_alb',(-612,-267)),('siloz_alb',(-625,-258)),('siloz_alb',(-638,-247)),
 # ieșirea spre Zimnicea
 ('complex_alb',(1414,-1794)),('hala_sali',(1612,-1826)),('hala_verde',(1521,-1475)),('grand',(1526,-1696)),('peco_petrom_sud',(1666,-2247))]
out=[];sp={}
def near(p):return min(range(len(B)),key=lambda i:B[i][2].distance(Point(p)))
for n,p in SPEC:sp[near(p)]=n
PL=[P(x['geometry']) for x in rd('place') if x['confidence']>.5];shopt=STRtree(PL);SPB={};AXP=LineString([(-109,216),(507,-339)])
FAT=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fatade.json')))['b'];fat={near((f['p'][0],-f['p'][1])):f for f in FAT}
for f in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'etaje.json')))['blocuri']: # etajele adunate bloc cu bloc
    q=((f['lon']-25.3333)*80112+300,(f['lat']-43.9763)*111132+750);i=near(q)
    if B[i][2].distance(Point(q))<12 and i not in fat and f['etaje']:fat[i]={'fl':f['etaje']}
for f in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'inaltimi_blocuri.json')))['b']: # au prioritate
    q=(f['p'][0],-f['p'][1]);i=near(q)
    if B[i][2].distance(Point(q))<9:fat[i]={**fat.get(i,{}),**f,'bloc':1}
    else:print('bloc negăsit',f)
JOS={}
for f in json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'joase.json')))['b']:
    q=(f['p'][0],-f['p'][1]);i=near(q)
    if B[i][2].distance(Point(q))>9:print('clădire joasă negăsită',f);continue
    fat.pop(i,None);JOS[i]=f
    if f['t'] in('piata_peco','scoala_veche','solar'):sp[i]=f['t']
for i,f in fat.items():
    if 'sp' in f:sp[i]=f['sp']
# case, școli și corpuri joase pe care harta le lasă fără tip (tools/corecturi.json)
axS=[s[2] for s in seg if s[0] not in('service','unknown','track','footway','path','cycleway','steps')];axSt=STRtree(axS);bT=STRtree([b[1] for b in B])
def fatade_strada(i,g): # care laturi ale unui bloc cu magazine dau spre stradă; celelalte au scări și apartamente la parter
    r=list(shapely.geometry.polygon.orient(g).exterior.coords);o=''
    for a,b in zip(r,r[1:]):
        w=math.dist(a,b);v='0'
        if w>.05:
            nx,ny=(b[1]-a[1])/w,-(b[0]-a[0])/w;m=((a[0]+b[0])/2,(a[1]+b[1])/2);L=LineString([(m[0]+nx*.4,m[1]+ny*.4),(m[0]+nx*32,m[1]+ny*32)]);h=[L.project(Point(q)) for j in axSt.query(L,predicate='intersects') for q in [L.intersection(axS[j]).centroid.coords[0]]]
            if h and not any(j!=i and L.intersects(B[j][1]) and L.project(L.intersection(B[j][1]).centroid)<min(h) for j in bT.query(L)):v='1'
        o+=v
    return o if '1' in o else '1'*len(o)
def usa(i,g): # latura cu intrarea casei: lungă, liberă în față, de preferat spre stradă
    r=list(shapely.geometry.polygon.orient(g).exterior.coords);best=(0,-1)
    for k,(a,b) in enumerate(zip(r,r[1:])):
        w=math.dist(a,b)
        if w<4.5:continue
        nx,ny=(b[1]-a[1])/w,-(b[0]-a[0])/w;m=((a[0]+b[0])/2,(a[1]+b[1])/2);L=LineString([(m[0]+nx*.3,m[1]+ny*.3),(m[0]+nx*2.6,m[1]+ny*2.6)]).buffer(.8,cap_style='flat')
        if any(j!=i and L.intersects(B[j][1]) for j in bT.query(L)) or L.intersection(g).area>.2:continue
        S=LineString([m,(m[0]+nx*30,m[1]+ny*30)]);q=w*(1.35 if len(axSt.query(S,predicate='intersects')) else 1)
        if q>best[0]:best=(q,k)
    return best[1]
def usaGaraj(i,g): # latura lungă dinspre alee, cu loc de intrat cu mașina
    r=list(shapely.geometry.polygon.orient(g).exterior.coords);best=(1e9,-1);R=[(math.dist(a,b),k,a,b) for k,(a,b) in enumerate(zip(r,r[1:]))];lung=max(R)[0]
    for w,k,a,b in R:
        if w<lung*.6:continue
        nx,ny=(b[1]-a[1])/w,-(b[0]-a[0])/w;m=Point((a[0]+b[0])/2+nx*2,(a[1]+b[1])/2+ny*2);Z=LineString([a,b]).buffer(3,single_sided=False,cap_style='flat')
        q=m.distance(_dr)+(40 if any(j!=i and Z.intersects(B[j][1]) for j in bT.query(Z)) else 0)
        if q<best[0]:best=(q,k)
    return best[1]
PAR=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'partere_locuite.json'))) # parter cu apartamente
COR=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'corecturi.json')));COR['corecturi']+=COR.get('adaugate',[]);cort=STRtree([Point(q[0],-q[1]) for q in COR['corecturi']]);etajt=STRtree([Point(q[0],-q[1]) for q in COR['case_cu_etaj']]);_c=_g=0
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
    if fat.get(i,{}).get('bloc'):t=1
    if fat.get(i,{}).get('hala'):t=2
    cor=None
    if i not in sp and 'c' not in fat.get(i,{}):
        for j in cort.query(c.buffer(6)):
            q=COR['corecturi'][j]
            if c.distance(Point(q[0],-q[1]))<5:cor=q;_c+=1;t={'casa':0,'hala':2,'bloc':1,'biserica':4}.get(q[2],3)
    if 'c2' in fat.get(i,{}):t=3;cor=[0,0,'',fat[i]['fl']]
    if i in JOS and i not in sp:f=JOS[i];t={'hala':2,'sala':2,'ruginita':2,'casa':0,'crud':0,'public':3}[f['t']];cor=[0,0,'',f['fl']]
    gar=t in(0,7) and any(math.hypot(c.x-q[0],c.y+q[1])<4 for q in COR['garaje'])
    if gar:t=7;_g+=1
    if t==1:
        if not fl: fl=4
        H=(fl+1)*2.85+.9
    elif t==0:fl=min(2,cor[3]) if cor else 2 if len(etajt.query(c.buffer(4))) or A>85 and math.hypot(c.x+1462,c.y-1406)<250 else 1;H=fl*2.9+.5
    elif t==2:fl=1;H=6.6 if JOS.get(i,{}).get('t')=='sala' else 5.2 if i in JOS else 6+h*4 if A>400 else 4.5
    elif t==3:fl=cor[3] if cor else 2+(h>.5);H=fl*3.4+.8
    elif t==4:fl=1;H=9
    elif t==6:fl=1;H=28
    elif t==7:fl=1;H=2.35 if gar else 2.2+h*.7
    else:
        fl={'primaria':4,'prefectura':5,'casa_cultura':3,'piata':1,'tineri':2,'lipscani':2,'muzeu':2,'gara':2,'mall':3,'complex_alb':2,'inst':3,'tribuna':4,'spital':7,'banca_colt':3,'polivalenta':3,'sticla':3,'siloz':11,'telecom':4,'telecom_jos':2,'strand':2,'hotel':8}.get(sp[i],1);H=fl*3.6+1.2
    if t==7 and AXP.distance(c)<17:t=5;sp[i]='kiosc';fl=1;H=4
    shop=1 if t==1 and d<62 and (c.distance(Point(230,-90))<760 or shopt.query_nearest(c,max_distance=45).size) else 0
    if shop and i not in fat and any(math.hypot(c.x-q[0],c.y+q[1])<8 for q in PAR):shop=0
    f=fat.get(i,{});st=f.get('st',0);col=f.get('c',0)
    if t==1 and not col and AXP.distance(c)<75:f={**f,'fl':f.get('fl',fl)};col='#c3b8a2' # pe pietonală: beton bej, fără brâie
    if t==1 and 'fl' in f:fl=f['fl'];shop=f.get('s',shop);H=(fl+1+(shop==2))*2.85+.9
    out.append([t,ri(H),fl,shop,sp.get(i,0) or 0,ring(shapely.geometry.polygon.orient(g).exterior.coords)]+([st,col] if f and t==1 else [0,col,f['c2']] if t==3 and 'c2' in f else []))
    if i in JOS and t in(2,3):q=JOS[i];out[-1]=out[-1][:6]+[{'sala':1,'ruginita':2}.get(q['t'],0),q.get('c',0)]
    if t==1 and shop:out[-1]=(out[-1]+[0,0])[:8]+[fatade_strada(i,g)]
    if t==0:out[-1]=out[-1][:6]+[1 if JOS.get(i,{}).get('t')=='crud' else 0,0,usa(i,g)]
    if gar and t==7:out[-1]=(out[-1]+[0,0])[:8]+[usaGaraj(i,g)]
    if i in sp:SPB[sp[i]]=[round(c.x,1),round(c.y,1)]
print('garaje',_g);print('corectate',_c,'din',len(COR['corecturi']));print('clădiri',len(out),{t:sum(o[0]==t for o in out) for t in range(8)},SPB)
bU=[b[1] for b in B];bt=STRtree(bU)
apron=unary_union([b[1].buffer(4.5,join_style='mitre') for b,o in zip(B,out) if o[3] or o[0]==5 and not str(o[4]).startswith(('peco','hala'))])
shops=unary_union([b[1].buffer(7,join_style='mitre') for b,o in zip(B,out) if o[4] in('primaria','casa_cultura')]+[b[1].buffer(13,join_style='mitre') for b,o in zip(B,out) if o[4] in('mall','hotel')])
pedA=pedA.union(apron).union(shops)
# ---------- sol, fără suprapuneri (fiecare strat scade straturile de deasupra)
LU=rd('land_use');parks=[];forest=[];pitch=[];farm=[];cem=[]
for x in LU:
    for g in polys(P(x['geometry']).intersection(area)):
        c=x['class']
        if c in('park','grass','garden','meadow','flowerbed','playground'):(farm if g.centroid.y>1480 and -700<g.centroid.x<100 and g.area>1500 else parks).append(g) # la marginea de nord e câmp, nu parc
        elif c in('pitch','stadium'):pitch.append(g)
        elif c=='pedestrian':pedA=pedA.union(g)
        elif c in('farmland','vineyard'):farm.append(g)
        elif c=='cemetery':cem.append(g)
parks.append(Polygon([(-131,66),(-92,110),(-70,92),(-36,128),(14,96),(-34,44),(-62,8)])) # Parcul Central, lipsă din hartă
woods=[g for x in rd('land') if x['class'] in('wood','forest') for g in polys(P(x['geometry']).intersection(area))]
water=[];albie=[] # Vedea: curs îngust după axul din hartă; restul albiei e nisip și prundiș
for x in rd('water'):
    g=P(x['geometry']);pol='olygon' in g.geom_type
    if x['class']=='river' and pol:albie+=polys(g.buffer(0).intersection(area));continue
    g=g.buffer(0) if pol else g.intersection(area.buffer(300)).buffer(13 if x['class']=='river' else 2)
    if x['class']!='wastewater':water+=polys(g.intersection(area))
U=lambda l:unary_union([g.buffer(0) for g in l])
blocU=unary_union([b[1].buffer(17) for b,o in zip(B,out) if o[0]==1]);gaz=blocU
parc=[box(1396,-1548,1432,-1512),box(1506,-1735,1520,-1690),Polygon([GARA(7.4,-20),GARA(20,-20),GARA(20,20),GARA(7.4,20)])] # curtea benzinăriei Petromar și fața restaurantului Grand
for x in rd('infrastructure'):
    if x['class'] in('parking','parking_space'):
        g=P(x['geometry']);parc+=polys(g.intersection(area))
for b,o in zip(B,out):
    if o[0]==1 and '#f1efe8' in o:parc.append(b[1].buffer(15,join_style='mitre')) # ANL: parcare deschisă, fără gard
    if str(o[4]).startswith(('peco','hala')):parc.append(b[1].buffer(26 if o[4][0]=='p' else 34,join_style='mitre'))
parc+=polys(SPIC.difference(unary_union([b[1].buffer(1.2) for b in B])))
# între blocuri: aleea e asfalt lat, cu mașini pe ambele părți; iarba rămâne o fâșie lângă bloc
_bl=[b[1] for b,o in zip(B,out) if o[0]==1 and '#f1efe8' not in o];_blU=unary_union(_bl);_curte=unary_union([g.buffer(25,quad_segs=2) for g in _bl]);_altB=unary_union([b[1].buffer(1.3) for b,o in zip(B,out) if o[0]!=1 and b[1].distance(_curte)<2])
alei_b=[]
for s in car:
    if s[0] in('service','unknown') and s[2].intersects(_curte):alei_b+=[g for g in getattr(s[2].intersection(_curte),'geoms',[s[2].intersection(_curte)]) if g.geom_type=='LineString' and g.length>9]
_strazi=unary_union([s[2].buffer(limita(s)+.3,cap_style='flat') for s in str_])
CURTE=unary_union([l.buffer(7.4,cap_style='flat') for l in alei_b]).difference(unary_union([_blU.buffer(3.6,join_style='mitre'),_altB,U(parks+pitch),_strazi,pedA])).buffer(-1.1).buffer(1.1)
CURTE=unary_union([g for g in polys(CURTE) if g.area>60]);print('asfalt între blocuri',int(CURTE.area))
road=road.union(CURTE.difference(walk)).union(U(parc).difference(walk).difference(verge)).buffer(0)
# peticele de trotuar rămase în mijlocul intersecțiilor devin asfalt
_n=0;_r=[]
for g in polys(road):
    h=[i for i in g.interiors if Polygon(i).area>=70];_n+=len(g.interiors)-len(h);_r.append(Polygon(g.exterior,h))
road=unary_union(_r).buffer(0);print('petice umplute',_n)
wat0=U(water+albie)
# locuri de parcare: rânduri față în față, de-a lungul laturii lungi
PK=[]
def parcari():
    lib=U(parc).difference(walk).difference(verge).difference(unary_union([b.buffer(1.5) for b in bU])).difference(unary_union([s[2].buffer(4.2) for s in car if s[0]!='service']))
    for g in polys(lib.buffer(0)):
        if g.area<260:continue
        m=list(g.minimum_rotated_rectangle.exterior.coords);a,b=(m[0],m[1]) if math.dist(m[0],m[1])>math.dist(m[1],m[2]) else (m[1],m[2]);c=m[2] if a==m[0] else m[3]
        L=math.dist(a,b);ux,uy=(b[0]-a[0])/L,(b[1]-a[1])/L;W=math.dist(b,c);vx,vy=(c[0]-b[0])/W,(c[1]-b[1])/W;shapely.prepare(g)
        w=3.0
        while w<W-2.4:
            for rw in(0,5.1):
                for i in range(int(L/2.55)):
                    s_=1.3+i*2.55
                    if i%14==13:continue
                    x,y=a[0]+ux*s_+vx*(w+rw),a[1]+uy*s_+vy*(w+rw)
                    if shapely.contains(g,Point(x,y).buffer(2.3)):PK.append([ri(x),ri(y),round(math.atan2(vy,vx)+(math.pi if rw else 0),2)])
            w+=16.6
parcari()
PK=[p for p in PK if not SPIC.contains(Point(p[0]/10,p[1]/10))];_bz=unary_union([b[1].buffer(.8) for b in B if b[1].distance(COLF)<30]);_cz=unary_union([s[2] for s in car if s[1]!='Strada Alexandru Colfescu' and s[2].distance(COLF)<30]).buffer(4.5)
for g in getattr(_cl,'geoms',[_cl]):
    k=3
    while k<g.length-3:
        p,q=g.interpolate(k),g.interpolate(k+.5);dx,dy=(q.x-p.x)*2,(q.y-p.y)*2
        for sd in(1,-1):
            a=math.atan2(dy,dx)+sd*math.radians(52);x,y=p.x-dy*7*sd,p.y+dx*7*sd;c=Point(x,y)
            if not _bz.intersects(c.buffer(2)) and not _cz.contains(c):PK.append([ri(x),ri(y),round(a,2)])
        k+=3.3
from shapely.affinity import rotate as _rot,translate as _tr
_ocu={}
def _loc(x,y,a,cont,d=2.35): # un loc de parcare încape și nu calcă altul
    if any(math.hypot(x-u,y-v)<d for i in(-1,0,1) for j in(-1,0,1) for u,v in _ocu.get((int(x//6)+i,int(y//6)+j),())):return False
    m=box(-2.2,-1,2.2,1);return cont.contains(_tr(_rot(m,a,origin=(0,0),use_radians=True),x,y))
for p in PK:_ocu.setdefault((int(p[0]/10//6),int(p[1]/10//6)),[]).append((p[0]/10,p[1]/10))
shapely.prepare(CURTE);_at=STRtree(alei_b);CP=[];_n0=len(PK)
for q_,l in enumerate(alei_b):
    for sd in(1,-1):
        k=1.6;rand=[]
        while k<l.length-1.4:
            p,q=l.interpolate(k),l.interpolate(min(l.length,k+.4));dx,dy=q.x-p.x,q.y-p.y;m=math.hypot(dx,dy) or 1;dx/=m;dy/=m;x,y=p.x-dy*4.95*sd,p.y+dx*4.95*sd;a=math.atan2(dx*sd,-dy*sd)
            ok=_loc(x,y,a,CURTE) and all(j==q_ or alei_b[j].distance(Point(x,y))>4 for j in _at.query(Point(x,y).buffer(4)))
            if ok:PK.append([ri(x),ri(y),round(a+math.pi,2),1]);_ocu.setdefault((int(x//6),int(y//6)),[]).append((x,y));rand.append((x,y,a))
            if (not ok or k+2.55>=l.length-1.4) and rand:
                if len(rand)>=5 and (random.random()<.11 or min(math.hypot(rand[0][0]-u,rand[0][1]-v) for u,v in((777,-111),(925,60)))<22):CP+=[[ri(u),ri(v),round(w,2)] for u,v,w in rand]
                rand=[]
            k+=2.55 if ok else .8
print('locuri de parcare',len(PK),'din care între blocuri',len(PK)-_n0,'copertine',len(CP))
# gard viu pe marginea asfaltului
GV=[];_btr=STRtree(_bl);_alt=[b[1] for b,o in zip(B,out) if o[0]!=1];_alttr=STRtree(_alt);[shapely.prepare(g) for g in(road,walk,pedA)]
def _db(c):return min((_bl[i].distance(c) for i in _btr.query(c.buffer(6))),default=99)
for g in polys(CURTE.buffer(.75)):
    k=1.5
    while k<g.exterior.length-3:
        p,q=g.exterior.interpolate(k-.4),g.exterior.interpolate(k+.4);c=Point((p.x+q.x)/2,(p.y+q.y)/2);f=[g.exterior.interpolate(k-1.4),g.exterior.interpolate(k+1.4)]
        if 1.5<_db(c)<5 and random.random()<.62 and all(not road.contains(v) and not walk.contains(v) and not pedA.contains(v) and not len(_alttr.query(v.buffer(1.6),predicate='intersects')) for v in f+[c]) and math.dist(f[0].coords[0],f[1].coords[0])>2.7:GV.append([ri(c.x),ri(c.y),round(math.atan2(q.y-p.y,q.x-p.x),2)])
        k+=3.05
print('gard viu',len(GV))
# ---------- garduri
houses=[b for b,o in zip(bU,out) if o[0]==0];ht=STRtree(houses)
block=unary_union([b.buffer(6) for b,o in zip(bU,out) if o[0] in(1,3,5)])
noF=unary_union([road.buffer(1.2),block,pedA.buffer(2),U(parks+pitch+cem).buffer(1),wat0,unary_union(rail).buffer(5),Polygon([GARA(5,-24),GARA(24,-24),GARA(24,22),GARA(5,22)])]);shapely.prepare(noF)
F=[];drv=[]
for c,n,l,_ in car:
    if c in('service','unknown','trunk','primary') and c!='primary':continue
    for s in(1,-1):
        sg=(c,n,l,_);o=l.offset_curve(s*limita(sg)).difference(noF)
        for q in ([o] if o.geom_type=='LineString' else getattr(o,'geoms',[])):
            if q.length<5:continue
            k=0
            while k<q.length-3:
                e=min(q.length,k+random.uniform(11,17));u=substring(q,k,e);m=u.interpolate(.5,True)
                if len(ht.query(m.buffer(24),predicate='intersects')) and not len(bt.query(u.buffer(.15),predicate='intersects')):
                    a,b=u.coords[0],u.coords[-1];poarta=random.random()<.8;F.append([ri(a[0]),ri(a[1]),ri(b[0]),ri(b[1]),0 if margine(sg) and random.random()<.22 else random.choices([7,2,5,1,4,3,0],[46,12,11,12,12,5,2])[0],1 if poarta else 0])
                    if poarta:
                        t=.45;px,py=a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t;ax=l.interpolate(l.project(Point(px,py)));drv.append(LineString([(px,py),(ax.x,ax.y)]).buffer(1.55,cap_style='flat'))
                k=e
pub=[b for b,o in zip(bU,out) if o[0] in(3,4) or o[4] in('catedrala','sf_apostoli','primaria','prefectura','casa_cultura')];put=STRtree(pub)
for f in F: # la biserici, școli și instituții gardul e transparent: soclu alb și bare negre
    if len(put.query(Point((f[0]+f[2])/20,(f[1]+f[3])/20).buffer(26),predicate='intersects')):f[4]=6
F=[f for f in F if math.hypot((f[0]+f[2])/20+354,(f[1]+f[3])/20+91)>10 and math.hypot((f[0]+f[2])/20-949,(f[1]+f[3])/20+873)>40] # aici e zidul pictat al Colegiului Pedagogic
for f in F: # la ștrand, plasă transparentă
    if math.hypot((f[0]+f[2])/20-728,(f[1]+f[3])/20-690)<62:f[4]=6;f[5]=0
print('garduri',len(F))
railA=U([r.buffer(1.45 if r in linii_gara else 2.3,cap_style='flat') for r in rail])
# ---------- grădinile din spatele caselor: straturi de legume, boltă de viță, pomi
GP=[];pomi=[];axc=[s[2] for s in car if s[0]!='service'];axct=STRtree(axc);ocup={}
from shapely.affinity import rotate,translate
opr=unary_union([noF,walk,railA.buffer(2),U(woods) if 'woods' in globals() else Polygon()]);shapely.prepare(opr)
for h in houses:
    if h.area<45:continue
    c=h.centroid;l=axc[axct.nearest(c)];a=l.interpolate(l.project(c));m=c.distance(a)
    if not 4<m<70:continue
    ux,uy=(c.x-a.x)/m,(c.y-a.y)/m;ad=max((x-c.x)*ux+(y-c.y)*uy for x,y in h.exterior.coords);k=0
    for dist in(ad+9.5,ad+22,ad+34):
        x,y=c.x+ux*dist,c.y+uy*dist;r=rotate(shapely.box(x-5,y-3.2,x+5,y+3.2),math.degrees(math.atan2(uy,ux)));q=(round(x/20),round(y/20))
        if any(math.hypot(x-p[0],y-p[1])<12 for i in(-1,0,1) for j in(-1,0,1) for p in ocup.get((q[0]+i,q[1]+j),[])):break
        if len(bt.query(r.buffer(.8),predicate='intersects')) or shapely.intersects(opr,r) or not area.contains(r):break
        ocup.setdefault(q,[]).append((x,y))
        if random.random()<.62:GP.append([ri(x),ri(y),round(math.atan2(uy,ux),2),1 if k==0 and random.random()<.6 else 0])
        for _ in range(random.choice([1,2,3])):
            s=random.choice((1,-1))*random.uniform(4.6,8);t=random.uniform(-6,6);pomi.append((x+ux*t-uy*s,y+uy*t+ux*s))
        k+=1
print('grădini',len(GP),'pomi',len(pomi))
wat=U(water).difference(road);pk=[('road',road),('rail',railA),('bici',bici.difference(pedA.buffer(-1))),('ped',pedA),('walk',walk.union(U(drv))),('water',wat),('track',track),('nisip',U(albie)),('pitch',U(pitch)),('park',U(parks+cem)),('wood',U(woods)),('verge',verge.union(gaz)),('farm',U(farm))]
# podurile: porțiunile de drum mare de deasupra albiei
POD=[]
for c,n,l,_ in car:
    if c not in('primary','trunk','secondary','tertiary'):continue
    for g in getattr(l.intersection(U(albie).buffer(4)),'geoms',[l.intersection(U(albie).buffer(4))]):
        if g.geom_type=='LineString' and g.length>20:POD.append([[ri(v) for p in g.coords for v in p],ri(latime((c,n,l,_))/2)])
print('poduri',[(len(p[0])//2,p[1]) for p in POD])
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
# ---------- copaci: 0 tei/arțar 1 salcie 2 brad 3 plop 4 pom 5 nuc
_n={}
for c_,n_,l_,cs_ in car:
    if c_ in('service','unknown'):continue
    for a_ in cs_:
        q=l_.interpolate(a_,True);k_=(round(q.x),round(q.y));_n[k_]=_n.get(k_,0)+(1 if a_ in(0,1) else 2)
_fp=[s[2] for s in seg if s[0] in('footway','path','pedestrian') and s[2].distance(Point(-60,65))<120]
COLT=unary_union([Point(k_).buffer(12) for k_,v in _n.items() if v>=3]) # la colțuri se vede intersecția
_rb1=road.buffer(1);shapely.prepare(_rb1);DESCHIS=unary_union([s[2] for s in car if spreHan(s) or s[1]=='Strada Cartier Nou' or viilor(s) or s[1]=='Șoseaua Alexandria-Pitești' or s[1]=='Strada Turnu Măgurele' and s[2].interpolate(.5,True).x<-1480]).buffer(15) # ieșirile din oraș n-au copaci la drum
T=[];STAD=U([P(x['geometry']) for x in LU if x['class']=='stadium']);tree_no=unary_union([STAD]+[r.buffer(11) for r in SUS]+[box(1360,1288,1412,1336),box(1428,1283,1444,1299),COLT,DESCHIS,unary_union([s[2] for s in car if s[1]=='Strada Dunării']).intersection(box(1300,-2400,1800,-1560)).buffer(14),road.buffer(.7),railA.buffer(2),wat]+[LineString([(p[0][i]/10,p[0][i+1]/10) for i in range(0,len(p[0]),2)]).buffer(p[1]/10+4,cap_style='flat') for p in POD]);shapely.prepare(tree_no)
for c_,n_,l_,_ in car: # spre Turnu Măgurele, pe dreapta, perete continuu de salcâmi
    if n_!='Strada Turnu Măgurele' or l_.interpolate(.5,True).x>-1480:continue
    k_=0
    while k_<l_.length:
        p_,q_=l_.interpolate(k_),l_.interpolate(min(l_.length,k_+.5));dx,dy=q_.x-p_.x,q_.y-p_.y;m_=math.hypot(dx,dy) or 1;s_=1 if dx/m_*1>0 else -1;o_=11.5+random.uniform(-1,2.2);T_=(p_.x-dy/m_*o_*s_,p_.y+dx/m_*o_*s_)
        if not _rb1.contains(Point(T_)) and not len(bt.query(Point(T_).buffer(3),predicate='intersects')):T.append([ri(T_[0]),ri(T_[1]),random.choice([5,5,4,0]),random.randint(62,105)])
        k_+=random.uniform(3.2,5.5)
polys_l=lambda g:[g] if g.geom_type=='LineString' else [x for x in getattr(g,'geoms',[]) if x.geom_type=='LineString']
VAR=0 # 1 = trunchi văruit
def tr(x,y,k,s,r=1.6):
    p=Point(x,y)
    if any(math.hypot(x-a,-y-b)<6.5 for a,b in((214.5,84.5),(-72,-181),(655,646),(-1186,-985),(262,112))):return
    if not area.contains(p) or shapely.intersects(tree_no,p) or len(bt.query(p.buffer(r),predicate='intersects')):return
    T.append([ri(x),ri(y),k,int(s*100)]+([1] if VAR else []))
wd={'Strada Libertății','Strada Dunării'}
VARUITE={'Strada Dunării','Strada București','Strada Libertății','Strada Horea, Cloşca şi Crişan','Strada Confederației','Strada Carpați','Strada Ion Creangă','Strada Meșteșugarilor'} # bulevardele și cam una din cinci străzi de case
for c,n,l,_ in car:
    if c in('service','unknown','trunk'):continue
    VAR=n in VARUITE;k=random.uniform(3,9)
    while k<l.length-4:
        p=l.interpolate(k);q=l.interpolate(k+.5);dx,dy=q.x-p.x,q.y-p.y;m=math.hypot(dx,dy) or 1;sg=(c,n,l,_);w=latime(sg)/2;o=(w+(limita(sg)-1.9-w)/2) if not plin(sg) else limita(sg)-.7
        batran=n in('Strada Dunării','Strada București') and c!='tertiary'
        for s in(1,-1):
            if batran: # arbori bătrâni, chiar la bordură
                if random.random()<.8:tr(p.x-dy/m*(w+1.15)*s,p.y+dx/m*(w+1.15)*s,random.choice([0,0,0,0,5]),random.uniform(.95,1.3),1.2)
            elif n=='Strada Victor Antonescu': # pomi în grădinițele de la bordură
                if random.random()<.7:tr(p.x-dy/m*o*s,p.y+dx/m*o*s,random.choice([4,4,4,6]),random.uniform(.55,.85),1.2)
            elif n=='Strada Frații Golești': # front continuu de arbori mari
                if random.random()<.93:tr(p.x-dy/m*o*s,p.y+dx/m*o*s,random.choice([0,0,5]),random.uniform(1.0,1.35),1.2)
            elif random.random()<(.75 if c in('primary','secondary') else .6):tr(p.x-dy/m*o*s,p.y+dx/m*o*s,random.choices([0,1,3,5,4],[6,.5 if n not in wd else 1.3,.6,3.4,1.4])[0],random.uniform(.8,1.3) if n not in wd else random.uniform(.6,1.15),1.2)
        k+=random.uniform(6.5,8.5) if n in('Strada Victor Antonescu','Strada Frații Golești') else random.uniform(8,12) if batran else random.uniform(8,15)
def fill(gs,den,kinds,rmin):
    for g in gs:
        a=g.bounds;n=int(g.area/den)
        for _ in range(n):
            x,y=random.uniform(a[0],a[2]),random.uniform(a[1],a[3])
            if g.contains(Point(x,y)) and not pedA.contains(Point(x,y)):tr(x,y,random.choice(kinds),random.uniform(.7,1.35),rmin)
for c,n,l,_ in car: # Carpați, la Liceul Cuza: rând dublu de tei
    if n!='Strada Carpați' or l.distance(Point(345,-108))>60:continue
    k=2
    while k<l.length:
        p,q=l.interpolate(k),l.interpolate(k+.5);dx,dy=q.x-p.x,q.y-p.y;m=math.hypot(dx,dy) or 1;w=limita((c,n,l,_));k+=5.5
        if math.hypot(p.x-345,p.y+108)<75:
            for sd in(1,-1):
                for o in(w-.8,w+4):tr(p.x-dy/m*o*sd,p.y+dx/m*o*sd,0,random.uniform(.95,1.2),1.6)
VAR=0;shapely.prepare(pedA)
for l in polys_l(_cl): # Colfescu: arbori mari între mașini, coroanele se ating peste stradă
    k=5
    while k<l.length-3:
        p,q=l.interpolate(k),l.interpolate(k+.5);dx,dy=q.x-p.x,q.y-p.y;m=math.hypot(dx,dy) or 1;k+=random.uniform(8,11)
        for sd in(1,-1):
            q=Point(p.x-dy/m*9.9*sd,p.y+dx/m*9.9*sd) # stau între mașini, deci nu trec prin filtrele obișnuite
            if not COLT.contains(q) and not len(bt.query(q.buffer(1.7),predicate='intersects')):T.append([ri(q.x),ri(q.y),random.choice([0,0,5]),random.randint(108,132)])
for i_ in range(5):tr(552+i_*3.6*.67,-(334-i_*3.6*.74),3,1.5,1) # plopii înalți din spatele patiseriei
VAR=1;fill([g for g in parks if g.area<30000],75,[0,0,2,2,1,5],2.5);fill([g for g in parks if g.area>=30000],70,[0,0,3,5,0],2)
VAR=0;fill(woods,150,[0,3,0,5],2);fill(cem,220,[2,0],1)
for h in houses:
    for _ in range(random.choice([0,1,1,2])):
        c=h.centroid;a=random.uniform(0,6.3);r=random.uniform(8,24);tr(c.x+r*math.cos(a),c.y+r*math.sin(a),random.choice([4,4,4,4,5,6]),random.uniform(.4,.8))
_cb=CURTE.buffer(2.6);shapely.prepare(_cb)
for b,o in zip(bU,out): # copaci în fâșia dintre bloc și alee
    if o[0]!=1:continue
    e=b.buffer(2.35).exterior;k=random.uniform(1,5)
    while k<e.length:
        c=e.interpolate(k);k+=random.uniform(6,9)
        if _cb.contains(c) and random.random()<.75:tr(c.x,c.y,random.choice([0,0,5,4,3,1]),random.uniform(.55,.95),2)
for b,o in zip(bU,out):
    if o[0]==1:
        for _ in range(3):
            c=b.exterior.interpolate(random.random(),True);a=random.uniform(0,6.3);tr(c.x+6*math.cos(a),c.y+6*math.sin(a),random.choice([0,2,5,3]),random.uniform(.6,1.1),2.5)
fill([g for g in polys(U(albie).difference(U(water).buffer(5)).difference(road.buffer(9)))],150,[1,1,3,4,4,4,4],1);wat=U(water)
for x,y in pomi:tr(x,y,random.choice([4,4,4,4,5,6]),random.uniform(.75,1.25),1.2)
# Parcul Central: spre Dunării un zid de carpeni înalți, fără brazi; felinare la 22 m pe alei
_pc=Polygon([(-131,66),(-92,110),(-70,92),(-36,128),(14,96),(-34,44),(-62,8)]);shapely.prepare(_pc);T=[t for t in T if not(t[2]==2 and _pc.contains(Point(t[0]/10,t[1]/10)))]
_ml=LineString([(-131,66),(-62,8)]);_mf=_ml.buffer(8.5);T=[t for t in T if not(_mf.contains(Point(t[0]/10,t[1]/10)) and _pc.contains(Point(t[0]/10,t[1]/10)))]
for o_ in(2.6,5.4):
    k=2+o_*.4
    while k<_ml.length-2:
        p=_ml.interpolate(k);x,y=p.x+.644*o_,p.y+.766*o_;c=Point(x,y);k+=random.uniform(2.3,2.9)
        if not pedA.contains(c) and _rb1.disjoint(c) and not any(f_.distance(c)<1.7 for f_ in _fp) and not len(bt.query(c.buffer(1),predicate='intersects')):T.append([ri(x),ri(y),8,random.randint(88,108)])
# pietonala veche: castani, pruni roșii și conifere de o parte și de alta
T=[t for t in T if AXP.distance(Point(t[0]/10,t[1]/10))>15] # doar cei puși aici, mici și rari, ca să se vadă fațadele
s=5
while s<826:
    for q in(1,-1):
        o=random.uniform(9,11.5);k=random.choice([7,7,0,6,6,2]);tr(-109.4+.7431*s+.6692*o*q,216.2-.6692*s+.7431*o*q,k,random.uniform(.42,.58) if k in(7,0) else random.uniform(.6,.85),2.2)
    s+=random.uniform(10,15)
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
        q=list(u.simplify(.2).coords);sg=(c,n,l,cs);pt=sg in str_;E.append([node(q[0]),node(q[-1]),CL.index(c) if c in CL else 11,names.index(n),[ri(v) for p in q[1:-1] for v in p],ri(latime(sg)/2),ri(limita(sg)) if pt else ri(latime(sg)/2+1)])
X=[]
cr=[P(x['geometry']) for x in rd('infrastructure') if x['class']=='crossing']
ct=STRtree([s[2] for s in car])
for p in cr:
    if p.geom_type!='Point' or not area.contains(p):continue
    i=ct.nearest(p);c,n,l,_=car[i]
    if l.distance(p)>2 or c=='service':continue
    k=l.project(p);a,b=l.interpolate(max(0,k-1)),l.interpolate(min(l.length,k+1));X.append([ri(p.x),ri(p.y),round(math.atan2(b.y-a.y,b.x-a.x),3),ri(latime(car[i]))])
# felinarele de pe aleile parcurilor
FE=[];_pk=unary_union(parks);shapely.prepare(_pk)
for s_ in foot:
    l=s_[2]
    if s_[0]!='footway' or l.length<14:continue
    k=random.uniform(3,9);sd=1
    while k<l.length:
        p,q=l.interpolate(k),l.interpolate(min(l.length,k+.4));dx,dy=q.x-p.x,q.y-p.y;m=math.hypot(dx,dy) or 1;x,y=p.x-dy/m*1.7*sd,p.y+dx/m*1.7*sd;k+=21;sd=-sd;c=Point(x,y)
        if _pk.contains(c) and not pedA.contains(c) and road.distance(c)>1.5 and not len(bt.query(c.buffer(1),predicate='intersects')) and all(math.hypot(x*10-f[0],y*10-f[1])>120 for f in FE):FE.append([ri(x),ri(y)])
for s_ in seg:
    l=s_[2]
    if s_[0] not in('footway','pedestrian','path') or not _pc.intersects(l):continue
    k=6
    while k<l.length:
        p,q=l.interpolate(k),l.interpolate(min(l.length,k+.4));dx,dy=q.x-p.x,q.y-p.y;m=math.hypot(dx,dy) or 1;w_=W.get(s_[0],3)/2+.7;x,y=p.x-dy/m*w_,p.y+dx/m*w_;k+=22
        if _pc.contains(Point(x,y)) and all(math.hypot(x*10-f[0],y*10-f[1])>150 for f in FE):FE.append([ri(x),ri(y),1])
FE+=[[-120,1090],[-340,1200,2]]
print('felinare de parc',len(FE))
_zc=LineString([(1748,-1804),(1816,-1775)]) # Cartier Nou: zidul vechi, căzut pe alocuri
for f in F:
    if _zc.distance(Point((f[0]+f[2])/20,(f[1]+f[3])/20))<5:f[4]=8;f[5]=0
json.dump(dict(fe=FE,b=out,t=tiles,f=F,tr=T,n=NL,e=E,nm=names,x=X,sp=SPB,pk=PK,gp=GP,gv=GV,cp=CP,pod=POD,sus=[[ri(v) for v in p] for p in SUS[0].coords],rail=[[ri(v) for p in r.coords for v in p] for r in rail]),open(OUT,'w'),separators=(',',':'),ensure_ascii=False)
print('noduri',len(NL),'muchii',len(E),'treceri',len(X),os.path.getsize(OUT)//1024,'KB')
