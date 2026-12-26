"""Adună fișele pe clădire (tools/fise/*.json) în data/fise.json, verificate față de hartă.  python3 tools/11_fise.py [alte foldere cu fișe]
Fișele cu încredere mică își păstrează culorile, dar nu schimbă felul clădirii și nici etajele cu mai mult de un nivel."""
import json,glob,math,os,sys,re
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));D=json.load(open(R+'/data/oras.json'));B=D['b'];C=[]
for b in B:
    x=y=0;X=[];Y=[]
    for k in range(0,len(b[5]),2):x+=b[5][k];y+=b[5][k+1];X.append(x/10);Y.append(-y/10)
    C.append((sum(X)/len(X),sum(Y)/len(Y)))
CH='c c2 mat soclu acop geam usa veranda balcon decor petice uz parter gard poarta et fel dungi acc bal pet car cap eav soc romb stilbal rul'.split();hx=re.compile('#[0-9a-fA-F]{6}$')
def bun(v):
    if isinstance(v,str):return not v.startswith('#') or bool(hx.match(v))
    return True
out={};S={};rau=[];n=0;fol=sys.argv[1:]+[R+'/tools/fise']
for fol in fol:
  for f in sorted(glob.glob(fol+'/*.json')):
    if 'padure' in f or f.endswith('proba_sonnet.json'):continue # zona Pădure are descrierile ei în src/scene
    d=json.load(open(f))
    if not isinstance(d,dict) or not isinstance(d.get('cladiri'),list):continue
    st=d.get('strada') or {}
    if isinstance(st,dict) and st.get('nume') in D['nm']:S[st['nume']]={k:st[k] for k in('copaci','masini','fire','asfalt') if k in st}
    for q in d['cladiri']:
        n+=1;i=q.get('id');p=q.get('p')
        if q.get('noua') or not p and i is None:continue
        if i is None or not 0<=i<len(B) or p and math.dist(C[i],p)>25:
            if not p:continue
            i=min(range(len(B)),key=lambda k:math.dist(C[k],p)+(6 if B[k][0]==7 else 0))
            if math.dist(C[i],p)>9:rau.append((os.path.basename(f),q.get('id'),p));continue
        e={k:q[k] for k in CH if q.get(k) not in(None,'','?',[],{}) and bun(q[k])}
        for k in('acop','geam','gard','balcon'):
            if k in e:
                if isinstance(e[k],str):e[k]={'tip':e[k]}
                if not isinstance(e[k],dict):e.pop(k);continue
                e[k]={a:v for a,v in e[k].items() if bun(v) and v is not None}
        if isinstance(e.get('petice'),list):e['pet']=[c for c in e.pop('petice') if hx.match(str(c))]
        if e.get('et') is not None:e['et']=int(max(1,min(12,e['et'])))
        if q.get('incredere')=='mica':
            e.pop('fel',None)
            if abs(e.get('et',B[i][2])-B[i][2])>1:e.pop('et',None)
        if B[i][0]==7:e.pop('et',None)
        out[i]={**out.get(i,{}),**e}
json.dump({'b':out,'s':S},open(R+'/data/fise.json','w'),ensure_ascii=False,separators=(',',':'))
print(f'{n} fișe citite, {len(out)} clădiri, {len(S)} străzi; nepotrivite: {len(rau)}',rau[:8])
