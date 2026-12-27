"""Strada Mihail Kogălniceanu, de la Alexandru Ghica până la blocuri, după fotografii. Se rulează o dată, după 32_brancoveanu_vest.py, și modifică data/oras.json și data/fise.json:
- pomii care ar crește prin casele și copertina din scene pleacă (LB);
- gardurile din fișe care stau peste scenele străzii pleacă (ZO).
Rulare: python3 tools/33_kogalniceanu.py"""
import json
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'kogalniceanu' in fac:raise SystemExit('făcut deja')
fac.append('kogalniceanu')
LB=[(463,-599,-28,-4,11,21.5),(463,-599,-20,.8,-19.5,-7.4),(463,-599,12.6,33.4,9,22.4),(463,-599,13,24.4,24,31.4),(421,-544,12,30,-2.8,3.4),(421,-544,-31,-10,4,11),(378,-497,12.6,33,-5,2),(378,-497,12.6,31,8.4,13.6),(378,-497,-35,-9,14.4,21.4),(378,-497,-34,-13.5,-4,2.6),(338,-451,11,42,13.6,20),(338,-451,-31,-9,8.4,13.6),(338,-451,-34,-18.6,0,7),(297,-405,10.4,40,-1.2,4.2),(297,-405,-30,-9.4,10.7,17.6),(297,-405,-31,-11.4,-6.2,1.2),(252,-355,11.6,33,-2.2,4.6),(252,-355,12,32,15,22.8),(252,-355,-23,-8.4,13,23.4),(252,-355,-20,-8,5.6,11.8),(212,-310,-30,-18,-4.6,9.8),(166,-257,-30,-9.6,3.6,31)]
ZO=[(463,-599,-28,-1,7.4,12),(463,-599,8.6,34,8,24),(463,-599,-5,3,-14,-5.6),(421,-544,3.6,13,-9,27),(421,-544,-11.4,-3.6,-9,27),(378,-497,4,13.6,-9,28),(378,-497,-14,-3,-9,28),(338,-451,4,12,-9,28),(338,-451,-20,-3,-9,28),(297,-405,4,11.4,-9,28),(297,-405,-15,-3,-9,28),(252,-355,4.6,13,-9,27),(252,-355,-14,-2.4,-9,27),(212,-310,5,13.4,-9,13),(212,-310,-18,-2,-9,13),(166,-257,-32,-3,-6,26)]
def inz(X,Y,L):
    for x,z,a,b,c,e in L:
        u,v=(X-x)*.7468+(Y-z)*.665,-(X-x)*.665+(Y-z)*.7468
        if a<u<b and c<v<e:return True
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not inz(t[0]/10,-t[1]/10,LB)];print('pomi scoși',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));n=len(f['f']);f['f']=[q for q in f['f'] if not inz((q[0]+q[2])/20,-(q[1]+q[3])/20,ZO)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
