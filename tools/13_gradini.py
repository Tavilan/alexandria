"""Grădinile din fața blocurilor, după fotografii: trotuar pavat lipit de bordură, apoi gard viu și pomi deși până la fațadă.
Modifică data/oras.json pe loc; străzile făcute se țin minte în cheia `gradini`, deci a doua rulare nu schimbă nimic.
Rulare: python3 tools/13_gradini.py   (cere shapely)"""
import json,math,random,collections
from shapely.geometry import LineString,Polygon,Point,box
from shapely.ops import unary_union
from shapely.strtree import STRtree
F='data/oras.json';D=json.load(open(F));CS=200
# stradă, clase, lățimea trotuarului pavat (0 = rămâne cum e), până unde merge grădina, capetele pe x, speciile (indici din natura.js), adaos de mărime
STRAZI=[('Strada București',(0,),3.2,14.6,(540,1075),[0]*4+[12]*3+[5]*2+[6,6,4,4,14,15,2,3],0),('Strada București',(3,),0,13.4,(200,390),[14,14,14,0,12,5,6],22),
 ('Strada Dunării',(0,),5.5,18,(-1525,-430),[12]*5+[0]*3+[5,8,14,4,6,15],6),('Strada Dunării',(0,),5.5,18,(520,900),[0]*4+[12]*2+[5,5,8,4,6],0),('Strada Dunării',(0,),4.0,19,(1312,1372),[12]*3+[5,4,0],4)]
def dec(q):
    R=[]
    for r in q:
        x=y=0;o=[]
        for k in range(0,len(r),2):x+=r[k];y+=r[k+1];o.append((x/10,y/10))
        R.append(o)
    return Polygon(R[0],R[1:]).buffer(0)
def inel(c):
    o=[];px=py=0
    for x,y in list(c)[:-1]:X,Y=round(x*10),round(y*10);o+=[X-px,Y-py];px,py=X,Y
    return o
polys=lambda g:[] if g.is_empty else [g] if g.geom_type=='Polygon' else [p for q in getattr(g,'geoms',[]) for p in polys(q)]
enc=lambda g:[[inel(p.exterior.coords)]+[inel(h.coords) for h in p.interiors] for p in polys(g) if p.area>.25]
def linie(e):
    a,b=D['n'][e[0]],D['n'][e[1]];return LineString([(q[0]/10,q[1]/10) for q in [a]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[b]])
CLAD=[dec([b[5]]) for b in D['b']];ARB=STRtree(CLAD);random.seed(13);BLOC={i for i,f in json.load(open('data/fise.json'))['b'].items() if f.get('fel')=='bloc'};facute=D.setdefault('gradini',[])
for nume,cl,pav,cap,(xa,xb),SPECII,plus in STRAZI:
    cheie=f'{nume}/{cl[0]}'+(f'/{xa}' if nume=='Strada Dunării' else '')
    if cheie in facute:continue
    facute.append(cheie);zona=box(xa,-2400,xb,2400);E=[e for e in D['e'] if D['nm'][e[3]]==nume and e[2] in cl and linie(e).intersects(zona)];w=E[0][5]/10 if len(E[0])>5 else 6.5
    ax=unary_union([linie(e) for e in E]).intersection(zona);alt=[linie(e).buffer(e[5]/10+(3.5 if e[2]<7 else .3 if e[2]==11 else 1)) for e in D['e'] if D['nm'][e[3]]!=nume and e[2]!=10 and linie(e).distance(ax)<30];alt=unary_union(alt)
    if pav:
        tot=ax.buffer(cap,cap_style='flat');tare=ax.buffer(w+pav,cap_style='flat').difference(ax.buffer(w-.3))
        x0,y0,x1,y1=tot.bounds
        for i in range(math.floor(x0/CS),math.floor(x1/CS)+1):
            for j in range(math.floor(y0/CS),math.floor(y1/CS)+1):
                T=D['t'].get(f'{i},{j}')
                if not T:continue
                L={n:unary_union([dec(q) for q in T.get(n,[])]) for n in('road','ped','walk','verge','ground','park')};dala=box(i*CS,j*CS,(i+1)*CS,(j+1)*CS)
                liber=L['walk'].union(L['verge']).union(L['ground']).union(L['park']).intersection(tot) # doar ce nu e drum
                nou=liber.intersection(tare).buffer(0);verde=liber.intersection(tot.difference(ax.buffer(w+pav,cap_style='flat'))).difference(alt.intersection(L['walk'])).buffer(0)
                L['walk']=L['walk'].difference(verde).union(nou)
                for n in('verge','ground','park'):L[n]=L[n].difference(nou).difference(verde)
                L['verge']=L['verge'].union(verde)
                for n in('walk','verge','ground','park'):
                    q=enc(L[n].intersection(dala).buffer(0).simplify(.05))
                    if q:T[n]=q
                    else:T.pop(n,None)
    # pomii de pe trotuar pleacă; în grădină vin des, pe două rânduri, fără să intre în ziduri, drumuri sau alei
    a0=w+(pav or 4.9)
    zid=lambda p,r:len(ARB.query(p.buffer(r),predicate='intersects'))>0
    bloc=lambda p:any(D['b'][k][0]==1 or str(k) in BLOC for k in ARB.query(p.buffer(24 if nume=='Strada Dunării' else 13),predicate='intersects'))
    strada=ax.buffer(a0-.1) ;n0=len(D['tr']);pr=ax.buffer(cap+.5);D['tr']=[t for t in D['tr'] if not(pr.contains(Point(t[0]/10,t[1]/10)) and bloc(Point(t[0]/10,t[1]/10)))];n1=len(D['tr']);gv=0
    for g in getattr(ax,'geoms',[ax]):
        for sg in(1,-1):
            for rand,(o,pas) in enumerate(((a0+1.5,5.2),(a0+3.9,6.4))):
                k=random.uniform(1,4)
                while k<g.length:
                    p,q=g.interpolate(k),g.interpolate(min(g.length,k+.5));k+=pas*random.uniform(.75,1.3);m=math.hypot(q.x-p.x,q.y-p.y)
                    if m<.1:continue
                    d=(o+random.uniform(-.5,.5))*sg;c=Point(p.x-(q.y-p.y)/m*d,p.y+(q.x-p.x)/m*d)
                    if random.random()<.1 or alt.contains(c) or strada.contains(c) or not bloc(c) or zid(c,1.5):continue
                    D['tr'].append([round(c.x*10),round(c.y*10),random.choice(SPECII),plus+(random.randint(62,104) if rand==0 else random.randint(75,118)),0,1])
            k=1.5;rupt=0;fel=0;tine=0
            while k<g.length-1.5: # gardul viu de la marginea trotuarului, cu întreruperi
                p,q=g.interpolate(k-.4),g.interpolate(k+.4);m=math.hypot(q.x-p.x,q.y-p.y);c0=g.interpolate(k);k+=2.95
                if m<.1:continue
                if tine<=0:fel=int(nume=='Strada Dunării' and random.random()<.62);tine=random.randint(3,9) # plasă joasă sau gard viu, pe bucăți
                tine-=1
                rupt=rupt-1 if rupt>0 else (random.randint(1,4) if random.random()<.12 else 0)
                d=(a0+.45)*sg;c=Point(c0.x-(q.y-p.y)/m*d,c0.y+(q.x-p.x)/m*d)
                if rupt or alt.contains(c) or strada.contains(c) or not bloc(c) or zid(c,1.2):continue
                D['gv'].append([round(c.x*10),round(c.y*10),round(math.atan2(q.y-p.y,q.x-p.x),2)]+([1] if fel else []));gv+=1
    print(cheie,'pomi scoși',n0-n1,'puși',len(D['tr'])-n1,'gard viu',gv)
# la benzinăria Rompetrol, pe partea dinspre sud-est, bordura e liberă: numai iarbă scundă și totemul
if 'rompetrol' not in facute:
    facute.append('rompetrol');ax=unary_union([linie(e) for e in D['e'] if D['nm'][e[3]]=='Strada București' and e[2]==0]).buffer(13);D['tr']=[t for t in D['tr'] if not(1058<t[0]/10<1172 and t[1]/10<(t[0]/10)*1.0157-790.7 and ax.contains(Point(t[0]/10,t[1]/10)))]
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
