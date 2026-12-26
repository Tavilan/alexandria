"""Golurile din șirul de garduri: harta sărea peste orice bucată de 11–17 m care atingea o casă. Aici se închide curtea de lângă casa
aflată chiar la stradă, numai unde fișa casei spune că are gard. Se rulează după 11_fise.py; scrie cheia „f” din data/fise.json."""
import json,os,random
from shapely.geometry import LineString,Point,Polygon
from shapely.ops import unary_union,substring
from shapely.strtree import STRtree
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));D=json.load(open(R+'/data/oras.json'));J=json.load(open(R+'/data/fise.json'));random.seed(12)
def inel(b):
    x=y=0;P=[]
    for k in range(0,len(b[5]),2):x+=b[5][k];y+=b[5][k+1];P.append((x/10,y/10))
    p=Polygon(P);return p if p.is_valid else p.buffer(0)
G=[inel(b) for b in D['b']];FEL={'casa':0,'bloc':1,'hala':2,'institutie':3};fel=[FEL.get(J['b'].get(str(i),{}).get('fel'),b[0]) for i,b in enumerate(D['b'])]
linii=[]
for e in D['e']:
    p=[D['n'][e[0]]]+[e[4][k:k+2] for k in range(0,len(e[4]),2)]+[D['n'][e[1]]];linii.append(LineString([(a/10,b/10) for a,b in p]))
drum=[l.buffer(e[5]/10+1.2) for l,e in zip(linii,D['e'])]
nu=unary_union(drum+[g.buffer(6) for g,t in zip(G,fel) if t in(1,3,4,5)]+[Point(g[0]/10,g[1]/10).buffer(4) for g in D['pk']]+[Point(l[4],-l[5]).buffer(7) for l in json.load(open(R+'/data/locuri.json'))]) # și nimic în fața firmelor
G0=STRtree(G);gard=[LineString([(f[0]/10,f[1]/10),(f[2]/10,f[3]/10)]).buffer(.9,cap_style='flat') for f in D['f']];GT=STRtree(gard)
case=[G[i] for i,b in enumerate(D['b']) if fel[i]==0 and J['b'].get(str(i),{}).get('gard',{}).get('tip','fara')!='fara'];CT=STRtree(case);out=[];lung=0
for e,l in zip(D['e'],linii):
    if e[2] not in(2,3,4,5,6) or e[6]-e[5]<20:continue
    for s in(1,-1):
        o=l.offset_curve(s*e[6]/10);z=o.buffer(3)
        o=o.difference(unary_union([nu.intersection(z)]+[G[k].buffer(.12) for k in G0.query(z)]+[gard[k] for k in GT.query(z)]))
        for q in([o] if o.geom_type=='LineString' else getattr(o,'geoms',[])):
            if q.length<1.6 or q.geom_type!='LineString':continue
            n=max(1,round(q.length/14))
            for k in range(n):
                u=substring(q,k*q.length/n,(k+1)*q.length/n);m=u.interpolate(.5,normalized=True)
                if not len(CT.query(m.buffer(u.length/2+5),predicate='intersects')):continue # o casă descrisă, chiar lângă
                a,b=u.coords[0],u.coords[-1];w=LineString([a,b])
                if len(G0.query(w,predicate='intersects')):continue
                r=[round(v*10) for v in(*a,*b)]
                out.append(r+[random.choice([7,7,2,5,1,4]),1 if u.length>5 and random.random()<.7 else 0]);lung+=w.length
J['f']=out;json.dump(J,open(R+'/data/fise.json','w'),ensure_ascii=False,separators=(',',':'));print(len(out),'garduri noi,',round(lung),'m')
