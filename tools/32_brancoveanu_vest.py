"""Strada Constantin Brâncoveanu, de la Negru Vodă până la calea ferată, după fotografii. Se rulează o dată, după 31_brancoveanu_est.py, și modifică data/oras.json și data/fise.json:
- pomii care ar crește prin inspectorat, prin vulcanizare, prin hala de lângă barieră și prin curtea cu bare pleacă (LB);
- gardurile din fișe care stau peste scenele străzii pleacă (ZO).
Rulare: python3 tools/32_brancoveanu_vest.py"""
import json
F='data/oras.json';D=json.load(open(F));fac=D.setdefault('gradini',[])
if 'brancoveanu_vest' in fac:raise SystemExit('făcut deja')
fac.append('brancoveanu_vest')
LB=[(126,501,10,25,-9,20.6),(126,501,-27.8,-7,-3.6,21.7),(88,543,12.8,24,.6,11),(8,635,14,34,10,20),(8,635,-34,-12,-6,12),(-34,679,14,30,0,7),(-34,679,-30,-14,3.6,10.4),(-73,726,-31,-5,16.6,30),(-112,771,-24,-5,-4,28),(-112,771,14.6,60,2.6,28)]
ZO=[(126,501,4,31,-9,22),(126,501,-19,-4,-9,22),(88,543,4,14,-9,27),(88,543,-12,-3,-9,27),(8,635,4,14,-9,27),(8,635,-13,-4,-9,27),(-34,679,6,13.4,-9,28),(-34,679,-17,-1.5,-9,28),(-73,726,4,14,-9,8.4),(-73,726,-13.4,-4,-9,8.4),(-112,771,2.4,15,-4,27),(-112,771,-24,-5,-4,28)]
def inz(X,Y,L):
    for x,z,a,b,c,e in L:
        u,v=(X-x)*.7468+(Y-z)*.665,-(X-x)*.665+(Y-z)*.7468
        if a<u<b and c<v<e:return True
n=len(D['tr']);D['tr']=[t for t in D['tr'] if not inz(t[0]/10,-t[1]/10,LB)];print('pomi scoși',n-len(D['tr']))
json.dump(D,open(F,'w'),separators=(',',':'),ensure_ascii=False)
G='data/fise.json';f=json.load(open(G));n=len(f['f']);f['f']=[q for q in f['f'] if not inz((q[0]+q[2])/20,-(q[1]+q[3])/20,ZO)];print('garduri din fișe scoase',n-len(f['f']))
json.dump(f,open(G,'w'),separators=(',',':'),ensure_ascii=False)
