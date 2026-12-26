"""Așază magazinele, restaurantele și instituțiile reale pe fațade: data/locuri.json.
Surse: Overture Maps Places (CDLA-Permissive-2.0) și, dacă există, un fișier cu locuri verificate."""
import pyarrow.parquet as pq,shapely,math,json,re,sys,os
from shapely.geometry import Polygon,LineString,Point
from shapely.strtree import STRtree
D,OUT=sys.argv[1],sys.argv[2];VERIF=sys.argv[3] if len(sys.argv)>3 else ''
COS=math.cos(math.radians(43.9763));K=111320*COS;KY=111132
XZ=lambda lon,lat:((lon-25.3333)*K+300,-((lat-43.9763)*KY+750))
C=json.load(open(os.path.join(OUT,'oras.json')))
def ring(r):
    a=b=0;o=[]
    for i in range(0,len(r),2):a+=r[i];b+=r[i+1];o.append((a/10,-b/10))
    return o
# culoarea firmei pentru lanțurile cunoscute: fond, text
MARCI=[('penny','#c8102e','#ffd400'),('carrefour','#ffffff','#1e5ba8'),('kaufland','#e10915','#ffffff'),('lidl','#0050aa','#ffe500'),('profi','#d71920','#ffffff'),('mega image','#c8102e','#ffffff'),('pepco','#0a4ea2','#ffffff'),('jysk','#143c8a','#ffffff'),('altex','#e30613','#ffffff'),('deichmann','#00674f','#ffffff'),('ccc','#f58220','#ffffff'),('dm ','#ffffff','#c8102e'),('noriel','#e4002b','#ffffff'),('sinsay','#ffffff','#222222'),('takko','#e2001a','#ffffff'),('kik','#e30613','#ffffff'),('vodafone','#e60000','#ffffff'),('orange','#111111','#ff7900'),('telekom','#e20074','#ffffff'),('digi','#0a3d91','#ffffff'),('catena','#0a8a4a','#ffffff'),('dona','#00843d','#ffffff'),('sensiblu','#0065a4','#ffffff'),('help net','#00a0df','#ffffff'),('dr. max','#00843d','#ffffff'),('bcr','#0b5cab','#ffffff'),('brd','#1a1a1a','#e2001a'),('raiffeisen','#ffed00','#111111'),('banca transilvania','#ffffff','#1c3f94'),('ing','#ffffff','#ff6200'),('cec','#00693c','#ffffff'),('alpha bank','#0b2a5b','#ffffff'),('unicredit','#ffffff','#c8102e'),('superbet','#c8102e','#ffffff'),('fortuna','#ffd400','#111111'),('betano','#ff5a00','#ffffff'),('casa pariurilor','#1b3f8b','#ffd400'),('omv','#0b3d91','#ffffff'),('petrom','#0b3d91','#ffd400'),('mol','#d3112b','#ffffff'),('lukoil','#d3112b','#ffffff'),('rompetrol','#e2001a','#ffffff'),('animax','#f28c00','#ffffff'),('simigeria luca','#ffcc00','#7a1f12'),('5 to go','#111111','#ffffff'),('fan courier','#ffffff','#1a3f8f'),('cargus','#f39200','#ffffff'),('flanco','#ffd400','#c8102e'),('dedeman','#ff6a00','#1b3f8b'),('synevo','#ffffff','#0a5ca8'),('bardi','#c8102e','#ffffff'),('auto total','#0b3d91','#ffffff')]
PAL={'mancare':['#7a1f12','#c2501c','#1f1d1b','#2f5d3a','#8c1518'],'farmacie':['#0a7a46'],'haine':['#22242a','#7b2d52','#26334d','#8c1518'],'auto':['#1b3f7a','#22242a','#8c1518'],'casa':['#1f5f3a','#b5481a','#1b3f7a'],'frumusete':['#5b2a5f','#22242a','#a8386b'],'alt':['#1b3f7a','#8c1518','#1f5f3a','#22242a','#b5481a']}
CAT={}
for k,l in {'mancare':'restaurant food_and_beverage_store casual_eatery bar cafe coffee_shop fast_food_restaurant food_service lounge food_and_drink convenience_store superstore market farmers_market warehouse_club_store wholesaler alcoholic_beverage_venue winery dance_club','farmacie':'pharmacy_and_drug_store vision_or_eye_care_clinic diagnostics_imaging_or_lab_service','haine':'fashion_and_apparel_store second_hand_store shopping discount_store specialty_store','auto':'automotive_service vehicle_parts_store auto_dealer','casa':'hardware_home_and_garden_store building_or_construction_service','frumusete':'personal_or_beauty_service personal_care_and_beauty_store','alt':'gas_station electronics_store flowers_and_gifts_store bank_or_credit_union financial_service hotel casino gaming_venue animal_and_pet_store toys_and_games_store sporting_goods_store telecommunications_service printing_service travel_service laundry_service books_music_and_video_store shopping_mall movie_theater gym shipping_or_delivery_service'}.items():
    for c in l.split():CAT[c]=k
FARA=re.compile(r'\b(vis nail|hairby|pentru ma[sș]ina ta|lash\w*|\w*lashes|nails|logan|office|artificii|dr|doctor|avocat|notar|cabinet|p\.?f\.?a|executor|psiholog|medic|partid|psd|pnl|usr)\b',re.I)
L=[]
for x in pq.read_table(f'{D}/place.parquet').to_pylist():
    c=x['basic_category'];n=(x['names'] or {}).get('primary') or ''
    if c not in CAT or x['confidence']<.45 or FARA.search(n) or x['operating_status'] in('permanently_closed','closed'):continue
    g=shapely.from_wkb(x['geometry']);X,Z=XZ(g.x,g.y);a=((x['addresses'] or [{}])[0] or {}).get('freeform') or ''
    L.append(dict(n=n,c=CAT[c],k=c,x=X,z=Z,conf=x['confidence'],a=a))
# pozițiile imprecise, îndreptate după adresă
FIX={'Penny Libertății':(200,96)}
if VERIF and os.path.exists(VERIF):
    V=json.load(open(VERIF));V=V.get('locuri',V) if isinstance(V,dict) else V
    norm=lambda s:re.sub(r'[^a-z0-9]','',s.lower().translate(str.maketrans('ăâîșşțţé','aaisstte')))
    for v in V:
        if not v.get('lat') or v.get('stare')!='confirmat' or v.get('pozitie_gresita') or v.get('cat') not in CAT:continue
        X,Z=XZ(v['lon'],v['lat']);q=norm(v['nume']);L=[o for o in L if not(math.hypot(o['x']-X,o['z']-Z)<70 and (norm(o['n'])[:6]==q[:6]))]
        if str(v.get('confirmat')).lower()=='inchis' or v.get('inchis') is True or v.get('stare')=='inchis':continue
        ct=str(v.get('categorie') or '').lower();cc='mancare' if re.search('restaur|bar|cafe|cofet|aliment|super|patis|fast|pizz|mag.*mixt',ct) else 'farmacie' if 'farm' in ct else 'haine' if re.search('hain|imbrac|incal|modă|moda',ct) else 'auto' if 'auto' in ct else 'alt'
        cc=CAT[v['cat']];ct=v['cat']
        L.append(dict(n=v['nume'],c=cc,k=ct,x=X,z=Z,conf=2,a=v.get('adresa') or '',bg=v.get('culoare_firma'),fg=v.get('culoare_text')))
# pereții pe care pot sta firme
B=[];W=[]
road=[]
for e in C['e']:
    if e[2]>10:continue
    p=[C['n'][e[0]]]+[e[4][i:i+2] for i in range(0,len(e[4]),2)]+[C['n'][e[1]]];road.append(LineString([(q[0]/10,-q[1]/10) for q in p]))
rt=STRtree(road);polys=[Polygon(ring(b[5])) for b in C['b']];bt=STRtree(polys)
for i,b in enumerate(C['b']):
    if b[0] not in(0,1,2,3) and b[4] not in('mall','banca_colt','rosu','hotel_jos','lipscani','tineri','piata') and not str(b[4]).startswith('hala'):continue
    r=ring(b[5])
    for k,(a,q) in enumerate(zip(r,r[1:]+r[:1])):
        w=math.dist(a,q)
        if w<3.2:continue
        ux,uz=(q[0]-a[0])/w,(q[1]-a[1])/w;nx,nz=-uz,ux;m=Point((a[0]+q[0])/2+nx*1.2,(a[1]+q[1])/2+nz*1.2)
        if any(polys[j].contains(m) for j in bt.query(m)):continue
        s=rt.query_nearest(m)[0];d=road[s].distance(m)
        W.append(dict(k=k,spate=len(b)>8 and b[0]==1 and b[8][k]=='0',a=a,q=q,w=w,u=(ux,uz),nn=(nx,nz),b=i,d=d,l=LineString([a,q]),used=[]))
wt=STRtree([w['l'] for w in W])
def acoperit(w,s,lat): # altă clădire la mai puțin de 5 m în fața firmei
    n=0
    for f in(-.4,0,.4):
        x,z=w['a'][0]+w['u'][0]*(s+f*lat),w['a'][1]+w['u'][1]*(s+f*lat);l=LineString([(x+w['nn'][0]*.3,z+w['nn'][1]*.3),(x+w['nn'][0]*5,z+w['nn'][1]*5)])
        n+=any(polys[j].intersects(l) for j in bt.query(l))
    return n>1
L.sort(key=lambda o:-o['conf']);O=[];vaz=set();pierdut=0
def cur(n):
    n=re.sub(r'\b(s\.?r\.?l\.?|s\.?a\.?)\b\.?','',n,flags=re.I);n=re.sub(r'[-–,|]?\s*(Alexandria|Teleorman|ALEXANDRIA)\b.*$','',n) if len(n)>16 else n
    n=re.sub(r'\s+',' ',n).strip(' -–,|.');return n if len(n)<=30 else n[:30].rsplit(' ',1)[0]
for o in L:
    n=cur(o['n']);k=(n.lower(),round(o['x']/40),round(o['z']/40))
    if not n or k in vaz or not(-2300<o['x']<2300 and -1700<o['z']<2300):continue
    vaz.add(k);p=Point(o['x'],o['z']);mare=any(C['b'][W[j]['b']][0]==2 or str(C['b'][W[j]['b']][4]).startswith('hala') for j in wt.query(p.buffer(1)))
    best=None
    for j in wt.query(p.buffer(45)):
        w=W[j];d=w['l'].distance(p);cost=d+max(0,w['d']-9)*.7+(6 if w['w']<5 else 0)+(0 if C['b'][w['b']][3] else 5)+(12 if w['spate'] else 0)
        lat=min(w['w']-.6,max(2.6,min(7,1.6+len(n)*.3)));s0=w['l'].project(p);ok=None
        for ds in [0]+[v*t for t in range(1,40) for v in(1,-1)]:
            s=min(w['w']-lat/2-.3,max(lat/2+.3,s0+ds))
            if all(abs(s-u)>(lat+v)/2+.25 for u,v in w['used']) and not acoperit(w,s,lat):ok=(s,abs(s-s0));break
        if ok and (best is None or cost+ok[1]*.5<best[0]):best=(cost+ok[1]*.5,w,ok[0],lat)
    if not best:pierdut+=1;continue
    _,w,s,lat=best;w['used'].append((s,lat));b=C['b'][w['b']];cx,cz=w['a'][0]+w['u'][0]*s,w['a'][1]+w['u'][1]*s
    bg,fg=o.get('bg'),o.get('fg');ln=' '+n.lower()+' '
    if not bg:
        for m,bb,f in MARCI:
            if re.search(r'(^|\W)'+re.escape(m.strip())+r'(\W|$)',ln):bg,fg=bb,f;break
    if not bg:
        q=PAL[o['c']];bg=q[sum(map(ord,n))%len(q)];fg='#f7f3e8'
    fg=fg or '#ffffff'
    O.append([n,o['c'],round(cx+w['nn'][0]*3,1),round(cz+w['nn'][1]*3,1),round(cx,2),round(cz,2),round(w['u'][0],4),round(w['u'][1],4),round(lat,1),bg,fg,1 if b[3] and not w['spate'] or b[4] in('mall','rosu','banca_colt') else 0,b[1]/10,2 if b[4] in('mall','banca_colt') else 1 if b[0]==2 and b[1]>65 or str(b[4]).startswith('hala') else 0])
# panoul albastru de deasupra ușii gării
O.append(['ALEXANDRIA','semn',-325,535.6,-326.98,537.89,-.7513,-.66,2.5,'#1c3f8f','#ffffff',1,6.75,1,4.75,.6])
O.append(['ALEXANDRIA','semn',-343,556,-340.75,553.56,.7513,.66,2.6,'#1c3f8f','#ffffff',1,6.8,1,3.95,.62]) # al doilea, pe marginea copertinei
for t in(1,-1):O.append(['PENNY','semn',1332,1176,round(1332+math.sin(2.64)*.33*t,2),round(1176+math.cos(2.64)*.33*t,2),round(math.cos(2.64)*t,3),round(-math.sin(2.64)*t,3),5,'#cd1719','#ffffff',1,19.7,1]) # totemul roșu de la intersecția Meșteșugarilor
for i,(n,bg,fg) in enumerate((('JYSK','#143c8a','#ffffff'),('ALTEX','#e2001a','#ffe100'),('PENNY','#cd1719','#ffd500'),('LIDL','#0050aa','#ffe500'))): # totemul de la Kaufland, pe ambele fețe
    for t in(1,-1):O.append([n,'semn',1150.6,-359.4,round(1150.63-.697*.32*t,2),round(-359.44+.718*.32*t,2),.718*t,.697*t,3,bg,fg,1,5.4+i*2.1,1])
# firmele de pe chioșcuri (src/repere.js, chioscuri): centru, jumătate de adâncime, azimutul feței
O=[l for l in O if l[0] not in('Antonis Non-Stop','5 To Go')]
for n,c,x,z,d,A,l,bg,fg in(('Antonis Non-Stop','mancare',684,170,2.1,312,6.4,'#C8202F','#FFFFFF'),('5 To Go','mancare',-258.6,-179.2,1.85,222,2.6,'#FFFFFF','#1A1A1A'),('Open Fornetti','mancare',541,322,2.1,312,6,'#1f7a3a','#FFFFFF'),('Fast-food','mancare',-1317,-831,2.1,123,3.4,'#C8202F','#FFFFFF')):
    s,k=math.sin(math.radians(A)),-math.cos(math.radians(A));O.append([n,c,round(x+s*(d+3),1),round(z+k*(d+3),1),round(x+s*d,2),round(z+k*d,2),round(k,4),round(-s,4),l,bg,fg,1,3.5,0])
O.append(['GRAND','semn',1505,1704,1514.6,1701,.353,.936,5,'#7c1f16','#ffe9c0',1,7.9,1]) # panoul de pe acoperișul restaurantului
O.append(['PETROMAR','semn',1428,1531,1411.6,1531.2,.342,.94,3,'#ffffff','#1b2f6e',1,8.2,1])
O.append(['WinMarkt','semn',252,125,252,136.5,-1,0,6.5,'#1d4f9e','#ffffff',1,13.4,1])
json.dump(O,open(os.path.join(OUT,'locuri.json'),'w'),ensure_ascii=False,separators=(',',':'));print('locuri',len(O),'fără perete',pierdut)
