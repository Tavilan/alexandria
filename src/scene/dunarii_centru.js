// Strada Dunării, în centru: blocurile P+10 cu magazine la parter, de la Libertății până la Telecom, după fotografiile din 2026.
// Toate cotele sunt citite pe fațadele aduse la plan drept cu lucru/drept.py: s merge pe stradă (azimut 132), d pozitiv e trotuarul blocurilor.
import {S} from '../materiale.js';import '../desene_magazine.js';
const O=[246,287],V=S.VOPSEA,T=S.TENCUIALA,AZ=132,sir=(n,f)=>[...Array(n)].map((_,i)=>f(i)),J={jos:1};
const h=(a,b=0)=>{const q=Math.sin(a*12.9898+b*78.233)*43758.5453;return q-Math.floor(q)};
const AL='#e8e9e8',MR='#5b4032',CAR='#b9846a',VIS='#a05a5e',RB='#94464a';
const FL=10,PAS=2.62;
// o bucată de stradă: secțiuni de fațadă, coloane de balcoane, parter, firme
function bucata({id,m,inloc=[],faraFirme=[],Y,H,sectiuni,balcoane=[],parter=[],piese=[],aer=[],cladiri=[],firme=[],spate=[],scari=[],rampe=[],semne=[],pomi=[],copertine=[],curat,goleste=[],in_plus,spD=31}){
  const cad=[-m,0,0],yf=k=>Y+k*PAS,C=[];
  for(const q of sectiuni){const {i,s0,s1,d,c,fer=[],dungi,capat=[]}=q,u=s=>s1-s,g=[],cu=[],ae=[];
    for(let k=0;k<FL;k++)for(const [s,w] of fer){const r=h(s,k);g.push([u(s)-w/2,u(s)+w/2,yf(k),yf(k)+1.36,{c:r<.14?MR:AL,canat:w>1.6?3:w>1?2:1,ad:.12}]);cu.push([u(s),yf(k)-.07,.03,w/2+.12,.05,.05,'bet',dungi?dungi(k)[0]:'#a8a498']);if(h(s+3,k*1.7)<.2)ae.push([Math.min(s1-s0-.6,u(s)+w/2+.55),yf(k)-.15])}
    if(dungi)for(let k=0;k<FL;k++){const [cc]=dungi(k);for(const e of[-.62,-.95])cu.push([(s1-s0)/2,yf(k)+e,.012,(s1-s0)/2,.05,.02,'ten',cc])}
    for(const [a,b,y0,y1,o,t] of parter)if((a+b)/2>s0&&(a+b)/2<s1&&!o?.la)g.push([u(b),u(a),y0,y1,o,t]);
    for(const [s,y,n,hs,...r] of piese)if(s>s0&&s<s1)cu.push([u(s),y,n,hs,...r]);
    for(const [s,y] of aer)if(s>s0&&s<s1)ae.push([u(s),y]);
    C.push({id:i,cadru:cad,R:[s0,s1,d,spD],H,per:['ten',c],acop:[{t:'terasa',atic:.55,am:'tab',ac:'#6b625a'}],lat:{0:capat[0]?{fara:1}:{},1:{fara:1},2:capat[1]?{fara:1}:{},3:{goluri:g.filter(q=>q[0]>=0&&q[1]<=s1-s0),cutii:cu,aer:ae}}})}
  // coloanele de balcoane închise, fiecare etaj cu parapetul și tâmplăria lui
  for(const {i,s0,s1,d,n=.95,c,par,de=0,car,y1=H-.35} of balcoane){const w=s1-s0,g=[],cu=[],la=[];for(let k=de;k<FL;k++){const r=h(s0+1,k),y=yf(k),des=r<.10;g.push([.09,w-.09,y-.18,y+1.42,{c:des?'#4a4038':r<.24?MR:AL,canat:des?1:Math.max(3,Math.round(w/.72)),ad:des?.5:.05,vit:des?0:1,sus:des?0:.42}]);la.push([.1,n-.06,y-.18,y+1.42,{c:r<.24?MR:AL,canat:1,ad:.05}]);
      const cp=par?par(k):null;if(cp)cu.push([w/2,y-.72,.02,w/2+.02,.46,.03,'ten',cp]);if(car)for(const e of[-.42,-.62,-.98,-1.12])cu.push([w/2,y+e,.045,w/2+.05,.05,.05,'ten',car(k)]);cu.push([w/2,y-1.18,.05,w/2+.05,.07,.06,'bet','#8f8a7e'])}
    C.push({id:i,cadru:cad,sus:1,y0:yf(de)-1.25,R:[s0,s1,d-n,d+.02],H:y1,per:['ten',c],acop:[{t:'terasa'}],lat:{0:{goluri:la},1:{fara:1},2:{goluri:la},3:{goluri:g,cutii:cu}}})}
  // aripile și spatele: doar gabaritul, pereții cu ferestre se pun mai jos
  spate.forEach(([a,b,e,f],i)=>C.push({id:id+'sp'+i,cadru:cad,R:[a,b,e,f],H,per:['ten','#b5ada0'],acop:[{t:'terasa',atic:.55,am:'tab',ac:'#6b625a'}],lat:{0:{fara:1},1:{fara:1},2:{fara:1},3:{fara:1}}}));
  C.push(...cladiri.map(q=>({cadru:cad,acop:[{t:'terasa'}],...q})));
  const dr=(a,b,e,f)=>[[a-m,e],[b-m,e],[b-m,f],[a-m,f]];
  return{id,o:[O[0]+.7431*m,O[1]+.6691*m],az:AZ,inloc,faraFirme,goleste:[dr(curat[0],curat[1],10.35,curat[2]||16.8),...goleste.map(q=>dr(...q))],sol:[],linii:[],garduri:[],ziduri:[],obiecte:[],
    pomi:pomi.map(([t,s,d,...r])=>[t,s-m,d,...r]),cladiri:C,
    firme:[...firme.map(([la,s,y,w,hh,d,arg,n=.12])=>{const q=C.find(c=>c.id===la);return{pe:[la,3,q.R[1]-s,y,n],w,h:hh,d,arg}})],
    anume(z4){const {z,det,K,V3}=z4,p3=(s,d,y)=>V3(K.la(s-m,d),y),c=(q,s,y,d,hs,hy,hd,L,k,u=0,o)=>{const p=K.la(s-m,d);q.cutie(p[0],y,p[1],K.ang(u),hs,hy,hd,L,k,o)};
      // pereții din spate și de la capete, cu ferestre desenate
      const per=(A,B,k=[.56,.53,.47],sm=.3)=>{const a=K.la(A[0]-m,A[1]),b=K.la(B[0]-m,B[1]);z.perete(a[0],a[1],b[0],b[1],0,Y-1.1,T,k.map(v=>v*.86));z.perete(a[0],a[1],b[0],b[1],Y-1.1,H,T,k,[2,FL,0,sm],0)};
      const cont=(a,b,e,f,L)=>{const P=[[a,e],[a,f],[b,f],[b,e]];for(const i of L)per(P[i],P[(i+1)%4],undefined,(i*.31+a*.013+9)%1)};for(const q of spate)cont(...q.slice(0,4),q[4]);
      // rombul, triunghiul și cercul din tencuială colorată
      for(const [f,s,y,d,r,k] of semne){const N=f==='o'?14:f==='r'?4:3,a0=f==='j'?-Math.PI/2:Math.PI/2,P=sir(N,i=>{const a=a0+i/N*6.2832;return p3(s+Math.cos(a)*r,d-.035,y+Math.sin(a)*r)}),Q=p3(s,d-.035,y);for(let i=0;i<N;i++){const B=P[i],E=P[(i+1)%N];z.tri(Q,B,E,T,k,[0,0],[1,0],[0,1]);z.tri(Q,E,B,T,k,[0,0],[1,0],[0,1])}}
      // scările cu trepte spre stradă, cu balustradă pe o parte sau pe amândouă
      for(const [s,w,hh,d,k=[.66,.64,.59],bal=1] of scari){const n=Math.max(2,Math.round(hh/.17));for(let i=0;i<n;i++){const y=hh*(n-i)/n;c(z,s,y/2,d-.25-i*.3,w/2,y/2,.17,S.PIATRA,k)}if(bal)for(const e of bal>1?[-1,1]:[1]){for(let i=0;i<=n;i+=2)c(det,s+e*w/2,hh*(n-i)/n+.45,d-.1-i*.3,.02,.45,.02,V,[.62,.63,.64]);for(let i=0;i<n;i++)c(det,s+e*w/2,hh*(n-i-.5)/n+.92,d-.25-i*.3,.022,.09,.16,V,[.62,.63,.64])}}
      // rampele cu parapet de beton, în trepte
      for(const [a,b,hh,d,k,tr=0] of rampe){const n=tr||1;for(let i=0;i<n;i++){const A=a+(b-a)*i/n/2,B=b-(b-a)*i/n/2,y=hh*(i+1)/n;c(z,(A+B)/2,y/2,d-1.5,(B-A)/2,y/2,.09,T,k);c(z,(A+B)/2,y+.03,d-1.5,(B-A)/2+.03,.035,.13,S.BETON,k.map(v=>v*.8))}c(z,(a+b)/2,.45,d-.75,(b-a)/2*.86,.45,.72,S.BETON,[.62,.6,.56])}
      for(const [a,b,d,y,k,n=.7] of copertine){c(z,(a+b)/2,y,d-n/2,(b-a)/2,.05,n/2,V,k,0,J)}
      // tabla streșinii și burlanele
      for(const q of sectiuni){c(z,(q.s0+q.s1)/2,H+.6,q.d+.1,(q.s1-q.s0)/2+.1,.05,.32,S.TABLA,[.16,.13,.11],0,J)}
      in_plus?.({...z4,c,p3})}}}
const t=(s,c,bg,k=.55,f)=>({s,c,bg,k,...(f?{f}:{})});
const G=(o={})=>({c:AL,canat:3,vit:1,...o}),U=(o={})=>({c:AL,canat:2,sus:.6,...o}),NG='#22262a';
// tiparul unui corp cu balcoane la capete: balcon, fereastră mică, două mari, una mică, balcon
const tipar=s=>[[s+6.2,1.15],[s+9.4,1.85],[s+12.5,1.85],[s+15.2,1.15]];
const cald=()=>[CAR],jos4=k=>[k<4?VIS:CAR];
const romb=(L,ds,kk=[.42,.10,.10])=>L.flatMap(([s,d,K])=>K.map(k=>['r',s,4.95+k*PAS-ds,d,.36,kk]));

// ===== blocul dinspre Libertății
export const dunarii_a=bucata({id:'dunarii_a',m:-64,inloc:[7798],Y:4.95,H:30.7,curat:[-93,-34.4],
  sectiuni:[{i:'a0',s0:-92.9,s1:-89.6,d:17.2,c:'#bfb9ad',capat:[1,0]},
    {i:'a',s0:-89.6,s1:-67.9,d:14.4,c:'#c9c4ba',fer:[[-83,.8],[-79,1.9],[-75.4,1.9],[-72.5,1.5]],dungi:cald},{i:'b',s0:-67.9,s1:-63.8,d:17.3,c:'#cfcabf',fer:[[-65.6,1.3]],dungi:cald},{i:'c',s0:-63.8,s1:-60.7,d:18.5,c:'#c9c4b8',fer:[[-62.3,1.3]],dungi:cald},
    {i:'d',s0:-60.7,s1:-40.6,d:15.8,c:'#d0cbc0',fer:tipar(-60.7),dungi:cald},{i:'e',s0:-40.6,s1:-34.4,d:18.3,c:'#cdc9bf',fer:[[-38.8,1.3],[-35.9,1.2]],dungi:cald}],
  balcoane:[{i:'ba1',s0:-90.4,s1:-84.6,d:14.4,c:'#a5968a',car:()=>'#7d4a3b',par:k=>h(k,5)<.5?'#a69c8c':'#8a6a58'},{i:'ba2',s0:-71,s1:-67.7,d:14.4,c:'#b3a58d',car:k=>k>6?'#8d4a40':'#8f6650',par:k=>['#b9b0a0','#c8c1b2','#8d4a45','#b3a78f'][Math.floor(h(k,2)*4)]},
    {i:'bd1',s0:-60.6,s1:-57.2,d:15.8,c:'#a88f7d',car:()=>'#8d4a40',par:k=>h(k,8)<.35?'#8d4a45':'#b8a68f'},{i:'bd2',s0:-43.8,s1:-40.7,d:15.8,c:'#a88f7d',car:()=>'#8d4a40',par:k=>h(k,9)<.4?'#c2b9aa':'#96584c'}],
  parter:[[-80.8,-78.7,2.1,3.35,G({canat:3})],[-77.2,-75.3,1.45,3.4,U({c:'#eceded'}),'u'],[-73.5,-71.7,1.2,3.1,G({c:'#d8dada',canat:4})],[-49.7,-48.1,2.0,3.1,G()],[-46.8,-45.3,2.0,3.1,G({canat:2})],[-55.2,-53.6,1.9,2.95,G({canat:2})],[-53,-50.8,1.35,3.2,{c:'#6b4226',canat:2,geam:.35,supr:.45},'u'],[-65.6,-64.6,2,3.2,G({canat:2,la:1})]],
  piese:[[-78,1.25,.02,10.1,.95,.03,'ten',RB],[-70,1,.02,.01,.01,.02,'ten',RB],[-49.6,1.2,.02,8.9,.75,.03,'ten',RB],[-51.9,.45,.03,8.7,.45,.04,'bet','#77746c']],
  aer:[[-81.6,2.1],[-56.8,2.0]],
  cladiri:[{id:'colt',R:[-89.6,-84.8,13.5,14.4],H:3.85,per:['vop','#e4e6e6'],soclu:[.95,'#8a857a','bet'],lat:{3:{goluri:[[.12,4.68,2,3.7,G({canat:6,vit:0,sem:.75})]]}}},
    {id:'sticla',R:[-71,-68,13.4,14.4],H:3.95,per:['vop','#d9dbda'],soclu:[.6,'#b68f8c','ten'],lat:{3:{goluri:[[.1,1.9,1.2,3.7,G({canat:3,sus:.9})],[1.95,2.9,.7,3.7,U({canat:1,sus:.9}),'u']]}}},
    {id:'frizerie',R:[-67.8,-63.8,13.9,17.4],H:4.3,per:['vop','#191b1e'],lat:{3:{goluri:[[.2,2.5,1.3,3.2,G({c:NG})],[2.6,3.6,.45,3.2,{c:NG,canat:1,geam:.8,supr:.4},'u']],cutii:[[1.35,.85,.03,1.1,.38,.02,'vop','#cfd6da']]}}},
    {id:'amanet',R:[-60.6,-57.2,14.85,15.8],H:3.8,per:['ten','#cfc8bb'],soclu:[.9,'#8a857a','bet'],lat:{3:{goluri:[[.2,1.1,1,3.4,U({canat:1}),'u']],cutii:[[2.5,2.1,.03,.85,1.15,.03,'vop','#dfe2e3']]}}},
    {id:'asig',R:[-40.5,-34.5,15.9,18.3],H:3.75,per:['ten','#c9c5ba'],soclu:[.9,'#7f7b72','bet'],lat:{3:{goluri:[[.2,2.6,2.0,3.5,G({canat:3})],[2.7,5.8,2.0,3.5,G({canat:4})]]}}}],
  firme:[['a',-76.2,3.86,3.1,.62,'text',t('AGENȚIE de TURISM','#f6e9ea','#c04a5c',.42)],['a',-72.7,3.7,2.1,.8,'text',t('TOPRO S.R.L.','#b3262c','#efefec',.42)],['frizerie',-65.8,3.78,3.9,.85,'text',t('DIAMONDS BARBERSHOP','#dfe6ea','#17191c',.34)],['frizerie',-67.6,1.85,.36,2.5,'text',t(' ','#c02830','#121315')],
    ['d',-55.3,3.2,4.3,.55,'text',t('Blue Air','#f1f5fa','#1f59b8',.72)],['d',-54.4,1.62,1.5,.5,'text',t('TRADUCERI','#b3262c','#efefec',.4)],['d',-52,3.86,1.3,.6,'text',t('BIROU NOTARIAL','#2f4f86','#eef0f0',.24)],['amanet',-58.1,3.2,1.4,.55,'text',t('AMANET','#f4eeee','#b7382f',.5)],
    ['asig',-37.9,1.42,3.2,.85,'text',t('FLEXCREDIT','#3d9a8f','#eef0ee',.45)],['asig',-35.5,1.4,1.9,.7,'text',t('ASIGURĂRI','#c02a2e','#f1efe9',.42)],['colt',-88.6,2.5,1.2,.5,'text',t('DE ÎNCHIRIAT','#2c2e30','#eceeee',.28)]],
  scari:[[-69,1.2,.62,13.4],[-65.8,2.6,.42,13.9,[.8,.76,.68],0],[-59.6,1.5,.95,14.85]],rampe:[[-81,-73.4,1.35,14.4,[.45,.44,.42],2],[-55.2,-49.4,1.7,15.8,[.86,.85,.82],2]],copertine:[[-71.2,-67.8,13.4,4.02,[.22,.14,.10]]],
  spD:28.1,spate:[[-92.8,-76.2,28.1,62,[0,1,2]],[-92.8,-34.4,17.2,28.1,[0]],[-76.2,-34.4,28,28.1,[1]]],
  pomi:[[7,-91.4,11,120],[0,-64,11.4,82],[0,-45.8,12.4,66],[0,-38,12.2,72],[0,-35.6,12,60]]});

export const dunarii_b=bucata({id:'dunarii_b',m:5,Y:4.95,H:30.7,curat:[-34.4,44,15.6],
  sectiuni:[{i:'f',s0:-34.4,s1:-14.3,d:15.5,c:'#d2d0c8',fer:tipar(-34.4),dungi:jos4},{i:'g',s0:-14.3,s1:-8.1,d:18.2,c:'#cfcec8',fer:[[-12.5,1.25],[-9.8,1.2]],dungi:k=>[k<2?'#a9a498':CAR]},{i:'h',s0:-8.1,s1:12.1,d:15.3,c:'#d2d1cb',fer:tipar(-8.1),dungi:jos4},
    {i:'i',s0:12.1,s1:15.6,d:18.1,c:'#cfd0cc',fer:[[13.8,1.3]]},{i:'j',s0:15.6,s1:18.8,d:16.3,c:'#d0d2d0',fer:[[17.3,1.25]]},{i:'k',s0:18.8,s1:38.9,d:13.4,c:'#d3d5d3',fer:[[24.2,1.95],[27.6,1.8],[30.8,1.95],[34.2,.95]]},{i:'l',s0:38.9,s1:42.8,d:16.3,c:'#b8aa97',capat:[0,1]}],
  balcoane:[{i:'bf1',s0:-34.3,s1:-31,d:15.5,c:'#c6c1b4',par:k=>h(k,3)<.3?'#d9d8d2':'#bdb8ab'},{i:'bf2',s0:-17.6,s1:-14.4,d:15.5,c:'#c0b8a8',car:k=>k>4?'#93403c':'#a09a8d',par:k=>k>4?'#98524a':'#c4c0b4'},{i:'bh1',s0:-8.1,s1:-4.6,d:15.3,c:'#beb6a6',car:k=>k>3?'#8a4a40':'#a09a8d',par:k=>k>3?'#a98a78':'#c9c6bb'},{i:'bh2',s0:9,s1:12.1,d:15.3,c:'#c6c1b4',par:k=>h(k,4)<.25?'#96584c':'#c4c0b4'},{i:'bk',s0:18.8,s1:22.2,d:13.4,c:'#c9c5b9',par:k=>h(k,6)<.3?'#a89b86':'#c6c3b8'},
    {i:'bl',s0:36.4,s1:42.6,d:13.6,n:1.1,c:'#a2948a',car:()=>'#5f3a34',par:k=>k%3?'#b9ad9c':'#8d7f72'}],
  semne:[...romb([[-15.9,14.55,[1,2,4]],[-6.3,14.35,[1,3,4]],[10.6,14.35,[1,2,3,6,7,8]],[20.5,12.45,[1,2,3,4,6,7,8,9]]],.66),...sir(8,k=>['r',25.9,3.7+k*PAS+2.3,13.4,.33,[.44,.17,.15]]),...sir(8,k=>['r',29.2,3.4+k*PAS+2.3,13.4,.33,[.44,.17,.15]]),...sir(9,k=>['r',32.9,3.4+k*PAS+2.3,13.4,.33,[.44,.17,.15]]),['r',28.9,1.9,13.4,.34,[.44,.17,.15]],['r',32.6,1.8,13.4,.34,[.44,.17,.15]]],
  parter:[[-29,-27.6,2,3.1,G({canat:2})],[-25.7,-24.2,1.55,3,U({c:'#8b8f90'}),'u'],[-23.3,-21.3,1.8,3,G({c:'#4a4540',canat:5})],[-20.3,-19,1.8,3,G({c:'#4a4540',canat:3})],[-15.9,-14.8,1.9,3,G({c:'#4a4540',canat:3})],[-13.1,-11.9,1.9,3,G({c:'#4a4540',canat:2})],[-10.4,-9.1,1.9,3,{c:'#c02a33',canat:1,geam:0}],[-7.4,-5.6,1.15,3.2,{c:'#d33a42',canat:2,geam:.7},'u'],[-2.6,-1.7,1.9,3,{c:'#c02a33',canat:1}],[-.4,1.3,1.4,2.95,{c:'#6b4226',canat:2,geam:.3},'u'],[6.2,7.3,1.85,3,G({canat:2})],[23,25.1,1.9,3.1,G({c:'#7a7d7d'})],[26.5,27.9,1.3,3,U({c:'#8b8f90'}),'u'],[29.6,31.6,1.95,3.1,G()],[33.7,34.5,1.95,3.05,G({canat:1})]],
  piese:[[-30.2,1.9,.02,1.9,1.5,.03,'ten','#e9e9e6'],[-24.3,3.55,.03,10,.07,.05,'ten',VIS],[-24.3,4.3,.02,10,.05,.03,'ten',VIS],[-2.8,1.25,.02,4.9,.7,.03,'ten',RB],[2,3.6,.03,10,.08,.05,'ten',VIS],[4.7,1.9,.02,3.1,1.6,.03,'ten','#bfcad3'],[-.6,2.25,.03,.16,.9,.03,'car','#a8705c'],[1.5,2.25,.03,.16,.9,.03,'car','#a8705c'],[.45,3.12,.03,1.2,.14,.03,'car','#a8705c'],[2,2.55,.05,.42,.7,.02,'vop','#eceeef'],[27.2,.5,.03,8.3,.5,.04,'bet','#a39f94'],[-24,.45,.03,10,.45,.04,'bet','#8d897e']],
  aer:[[-20.8,2.9],[-4.3,2.1],[1.4,3.95],[2.7,3.75],[6.6,3.8],[7.6,3.8],[32.4,2.85],[33.4,2.85]],
  cladiri:[{id:'asi2',R:[-34.3,-31,14.55,15.5],H:3.75,per:['ten','#c9c6bd'],soclu:[.9,'#8d897e','bet'],lat:{3:{goluri:[[.4,1.4,1.1,3,U({canat:1}),'u'],[1.7,3,1.8,3,G({canat:2})]]}}},
    {id:'premium',R:[8.8,15.3,13.7,18],H:4.15,per:['ten','#b9c4cd'],lat:{3:{goluri:sir(5,i=>[.15+i*1.25,1.3+i*1.25,1.65,3.45,{c:'#dfe2e3',canat:1,vit:1}]),aer:[[1,1.35],[1,.65]]},2:{goluri:[[.6,3.4,1.6,3.4,G()]]},0:{goluri:[[.5,1.6,1.1,3.4,U({canat:1}),'u']]}}},
    {id:'digi',R:[15.6,22.2,12.4,16.4],H:4.05,per:['ten','#c6cad0'],soclu:[1.35,'#b3b6ba','ten'],lat:{3:{goluri:[[2.9,4.5,1.5,3.4,U({c:'#cfd3d6',canat:1}),'u']],cutii:[[1.4,2.5,.03,1.3,1,.02,'vop','#151b26'],[5.5,2.5,.03,.95,1,.02,'vop','#151b26']]},2:{goluri:[[.4,1.4,1.6,3.3,G({canat:1})]]}}},
    {id:'farma',R:[36.3,43.4,11.9,16.4],H:4.9,per:['vop','#e7ecea'],soclu:[1.15,'#9fa3a3','bet'],lat:{3:{goluri:[[.2,2.3,1.25,3.5,G({canat:2})],[2.4,4.1,1.25,3.5,G({canat:2})],[4.2,5.5,1.2,3.4,U({c:'#dfe3e2',canat:2}),'u'],[5.8,6.9,1.25,3.5,{c:'#2f7fa8',canat:1,geam:0}]],cutii:[[3.55,4.15,.12,3.5,.62,.12,'vop','#8fb8a6'],[3.55,3.58,.16,3.55,.05,.16,'vop','#e9eeec']]},2:{goluri:[[.3,4.1,1.25,3.5,G({canat:5})]]},0:{goluri:[]}}}],
  firme:[['f',-30.2,2.95,2.1,.6,'text',t('ASIGURĂRI IEFTINE','#2f5f9a','#dfe6ee',.36)],['f',-25.6,3.95,1.6,.85,'text',t('CREDITCOOP','#2f5f9a','#eef0f0',.28)],['g',-9.75,2.45,1.2,1.05,'text',t('iCredit','#f5eaea','#c02a33',.34)],['h',-2.15,2.45,.85,1.05,'text',t('iCredit','#f5eaea','#c02a33',.26)],['h',1.9,2.5,.9,1.3,'text',t('NOTAR','#2f4f86','#e9edf0',.2)],['h',3.6,2.75,1.9,1.1,'text',t('CABINETE MEDICALE','#3a5a8a','#dfe5ea',.17)],['h',5.3,2.4,1.2,1,'text',t('AMBULANȚĂ PRIVATĂ','#2f5f9a','#e4e9ee',.16)],
    ['premium',12,3.82,6.5,.72,'premium'],['digi',20.8,3.2,1,.38,'text',t('DIGI','#eef1f4','#1b4f9e',.7)],['digi',16.6,2.5,1.7,1.6,'digi'],['digi',20.8,2.3,2.4,1.3,'digi'],['k',27,3.75,1.35,.75,'text',t('C.A.R. ÎNVĂȚĂMÂNT','#2f4f86','#eef0f0',.17)],['farma',39.7,4.18,3.6,.62,'text',t('farma alex','#1f7a4d','#8fb8a6',.8),.26],['farma',42.6,4.2,.8,.8,'cruce_verde',undefined,.26]],
  scari:[[-32.4,1.3,1.05,14.55,undefined,2],[-6.5,2.6,1.1,14.4,[.86,.82,.76],2],[6.9,2.0,1.05,15.3,[.34,.25,.24],2],[18.6,2,1.4,12.4,undefined,2],[38.3,2,1.15,11.9,undefined,2]],rampe:[[-28,-23,1.4,15.5,[.86,.79,.74],2],[-2.2,3.4,1.4,15.3,[.86,.79,.77],2],[22.9,31.8,1.75,13.4,[.86,.78,.50],3]],
  spD:28.1,spate:[[27.9,42.8,28.1,62,[1,2,0]],[-34.4,42.8,28,28.1,[1]],[38.9,42.8,16.3,28.1,[2]]],pomi:[],
  in_plus({det,z,c}){// grădinița cu gard de plasă din fața ferestrelor cu grilaj
    for(let i=0;i<9;i++)c(det,-20.6+i*1.5,.5,13.1,.02,.5,.02,V,[.5,.51,.5]);for(const y of[.2,.55,.95])c(det,-14.6,y,13.1,6,.01,.01,V,[.5,.51,.5]);for(let i=0;i<26;i++)c(z,-20.4+h(i)*11.6,.25+h(i,2)*.2,13.6+h(i,3)*1.2,.28+h(i,4)*.2,.25+h(i,5)*.3,.25,T,[.05+h(i,6)*.05,.12+h(i,7)*.07,.035],i*31)}});

// ===== blocul dinspre Telecom: 130 m, trei bănci, băcănia, clinica
const GRI='#c6cacb',tri=(f,s,K,k)=>K.map(i=>[f,s,5.3+i*PAS-.62,17,.34,k]),RO=[.40,.13,.13],PO=[.66,.32,.18],GA=[.62,.50,.20];
export const dunarii_c=bucata({id:'dunarii_c',faraFirme:['Banca Transilvania', 'Farmacie Veterinara Optivet', 'Labormed', 'Restaurant Conciato Pizzeria', 'Gia Travel', 'metropolis'],m:98,inloc:[7815,7786],Y:5.3,H:31.6,curat:[64,132.2],
  sectiuni:[{i:'m',s0:67.5,s1:86.6,d:17,c:'#c9cdce',fer:[[72.2,1.7],[76,1.7],[84.7,1.3]],capat:[1,0]},{i:'n',s0:86.6,s1:102.8,d:17,c:'#a5a5a2',fer:[[88.9,1.9],[93.6,1.9]]},{i:'o',s0:102.8,s1:109.8,d:17,c:GRI,fer:[[104.4,1.8],[107.8,1.8]]},{i:'p',s0:109.8,s1:132.2,d:17,c:'#c8cccd',fer:[[111.8,1.8],[115.3,1.8],[125.8,1.9],[129.5,1.9]]}],
  balcoane:[{i:'bm0',s0:67.4,s1:70.4,d:17,c:'#b9b5ab',par:()=>'#c4c1b8'},{i:'bm',s0:80,s1:82.8,d:17,c:'#bdb9af',par:k=>h(k,1)<.3?'#cfccc3':'#bab6ac'},{i:'bn',s0:95.6,s1:102.6,d:17,n:1.05,c:'#5f3d38',par:()=>'#673f39'},{i:'bp1',s0:117.4,s1:121.6,d:17,n:1.05,c:'#c0bcb2',par:()=>'#c2beb4'},{i:'bp2',s0:121.6,s1:123.9,d:17,n:.6,c:'#c0bcb2',par:k=>k===6?'#cfae78':'#c2beb4'}],
  semne:[...tri('t',127.7,[1,2,3,4,5,6,7,8],PO)],
  parter:[[71.4,74,.75,3.35,G({c:NG,canat:3})],[75.5,77.4,.75,3.35,G({c:NG,canat:2})],[78.4,80.1,.75,3.35,G({c:NG,canat:2})],[80.4,82.4,.75,3.35,G({c:NG,canat:2})],[83.8,84.8,.75,3.3,{c:NG,canat:1,geam:.95},'u'],
    [87.4,89.9,1,3.35,G({c:NG,canat:2})],[90.2,95.3,1,3.35,G({c:NG,canat:5})],[95.9,97.7,.55,3.35,{c:NG,canat:2,geam:.9,supr:.8},'u'],[97.9,99.3,1,3.35,G({c:NG,canat:1})],[99.8,102.3,1,2.8,G({canat:2})],[102.9,104.8,1.0,2.95,G({canat:1})],[105,106.3,1,2.95,G({canat:1})],[106.7,108.1,.6,2.9,{c:'#3a3d3f',canat:1,geam:.95},'u'],
    [109.9,112.8,.9,2.95,G({canat:1})],[113.8,114.8,1.9,2.9,G({canat:1})],[115,116.2,.4,2.6,{c:'#3a3d3f',canat:1,geam:.95},'u'],[117.1,120.2,.75,2.95,G({canat:1})],[121.8,124,1,3.2,G({c:NG,canat:3})],[124.7,126.5,1,3.15,G({c:NG,canat:2})],[126.9,128.1,.7,3.15,G({canat:1})]],
  piese:[[70,.55,.03,2.5,.5,.03,'vop','#17181a'],[78.7,.4,.05,7.9,.3,.06,'vop','#8f9498'],...[74.7,77.9,80.25,83.1,85.6].map(s=>[s,2,.07,s>85?.75:.45,1.4,.08,'vop','#e6e8ea']),[93.1,.55,.05,6.4,.5,.06,'vop','#17181b'],[93.1,3.4,.05,6.4,.06,.08,'vop','#17181b'],[104.6,.65,.06,5,.35,.06,'ten','#c9ccce'],[104,1.0,.22,1.05,.08,.2,'ten','#dfe2e3'],[104,3.05,.22,1.05,.08,.2,'ten','#dfe2e3'],[115.6,.45,.05,5.7,.35,.06,'ten','#aab0b4'],...[113.3,116.7,120.8].map(s=>[s,1.9,.06,.4,1.5,.07,'ten','#c3c8cb']),[125.6,.75,.22,1.15,.12,.22,'ten','#d9dcdc'],[129.4,2,.12,.95,1.5,.13,'vop','#1b1d20'],[128.9,1.7,.26,.32,.65,.03,'vop','#b9bec2'],[129.9,1.7,.26,.32,.65,.03,'vop','#b9bec2']],
  aer:[[87.3,3.7],[87.5,.9],[109.2,2.75],[109.2,2.1],[131.3,2.7],[131.3,2.0]],
  firme:[['m',69.3,3.95,3.5,.95,'text',t('Amanet A.G.S. EXCHANGE','#e2d9b8','#17181a',.3),.95],['m',78.8,3.8,15,.72,'bt',undefined,.22],['n',93.1,3.85,12.6,.75,'text',t('BRÂNZETURI','#c8b98f','#1a1c1f',.5,'Georgia,serif'),.2],['n',99.8,3.85,.2,.7,'text',t(' ','#000','#1a1c1f'),.2],['o',106.1,3.6,6.4,.85,'text',t('OMNIASIG · Vienna Insurance Group','#1f7a4d','#eceeee',.34),.3],['p',111.4,1.75,1.3,.55,'text',t('DE ÎNCHIRIAT','#b3262c','#f0f1ef',.24)],['p',118.4,1.7,1.3,.55,'text',t('DE ÎNCHIRIAT','#b3262c','#f0f1ef',.24)],['p',126.1,3.42,8.9,.52,'bt',undefined,.2]],
  copertine:[[109.9,121.5,17,3.3,[.60,.62,.63],.3]],
  cladiri:[{id:'ags',R:[66,70.8,16,17],H:3.5,per:['ten','#cdb158'],soclu:[.8,'#17181a','vop'],lat:{3:{goluri:[[.3,1.3,1,3.1,{c:'#e9e9e6',canat:1,geam:0}],[1.6,2.6,1,3.1,{c:'#e9e9e6',canat:1}],[3,4.6,.9,3.1,G({c:NG,canat:2})]]}}}],
  scari:[[84.3,2.6,.6,17,[.52,.55,.58],1],[96.8,4,.4,17,[.58,.33,.24],0],[107.4,1.8,.5,17,undefined,1]],rampe:[],
  spD:27.9,
  spate:[[67.4,78,27.5,51,[0]],[67.4,82,50.95,65.5,[0]],[85.95,132.2,27.5,33,[]],[67.4,68,17,34,[0]]],
  pomi:[[7,73.4,10.8,84],[12,79.4,11,70],[7,89.3,10.6,62],[12,92.2,10.8,72],[7,101,10.8,66],[12,115.9,10.8,80],[0,127.9,11.4,34]],
  in_plus({det,c}){for(let i=0;i<34;i++)c(det,77.2+i*.18,1.1,15.4,.012,.42,.012,V,[.03,.03,.035]);for(const y of[.7,1.52])c(det,80.2,y,15.4,3.1,.025,.025,V,[.03,.03,.035])}});

export const dunarii_d=bucata({id:'dunarii_d',m:165,Y:5.3,H:31.6,curat:[132.2,199],
  sectiuni:[{i:'q',s0:132.2,s1:154.3,d:17,c:'#c3c6c5',fer:[[133.2,1.6],[137,1.8],[148,1.9],[151.5,1.9]]},{i:'r',s0:154.3,s1:173.6,d:17,c:'#bfc2c1',fer:[[155.6,1.9],[159.1,1.9],[169.4,1.8],[172.6,1.6]]},{i:'t',s0:173.6,s1:197.4,d:17,c:'#b9bdbd',fer:[[176,1.9],[179.6,1.9],[191.4,1.9],[194.4,1.3]],capat:[0,1]}],
  balcoane:[{i:'bq',s0:139.1,s1:143.2,d:17,n:1.1,c:'#b7b2a6',par:()=>'#b9b4a8'},{i:'bq2',s0:143.2,s1:146,d:17,n:.6,c:'#b7b2a6',par:()=>'#b9b4a8'},{i:'br',s0:162.4,s1:167.4,d:17,n:1.1,c:'#b7b2a6',par:k=>h(k,7)<.2?'#c9c6bd':'#b9b4a8'},{i:'bt0',s0:181.6,s1:185.4,d:17,n:.6,c:'#aea99d',par:()=>'#b0ab9f'},{i:'bt1',s0:185.4,s1:189.7,d:17,n:1.1,c:'#aea99d',par:k=>k===0?'#d3a389':'#b0ab9f'}],
  semne:[...tri('j',135.1,[1,2,3,4,5,6,7,8],RO),...tri('j',149.8,[1,2,3,4,5,6,7,8],RO),...tri('t',153.6,[1,2,4,5,7],RO),...tri('j',157.4,[2,3,4,5,6,7,8],RO),...tri('j',171.1,[1,2,3,4,6,7,8],GA),...tri('o',177.8,[1,2,3,4,5,7,8],[.42,.20,.14]),...tri('o',193,[2,3,4,5,7,8],[.42,.20,.14]),...tri('r',174.1,[1,2,3,4,6,7],GA),
    ...[[141.2,15.9,RO],[164.9,15.9,GA],[183.5,16.4,[.42,.18,.13]],[187.6,15.9,[.42,.18,.13]]].flatMap(([s,d,k])=>sir(9,i=>['r',s,5.3+i*PAS-.68,d-.03,.36,k]))],
  parter:[[132.3,133.4,.75,2.8,U({canat:1}),'u'],[133.9,135.7,1.1,3,G({canat:1})],[136.1,138,1,3,G({canat:2})],[138.4,139.5,1.1,3,G({canat:1})],[139.8,141.4,1,3,G({canat:1})],[141.7,142.8,1.1,3,G({canat:1})],[143.8,145.2,.9,2.9,G({canat:1})],[145.6,146.9,.8,2.95,G({c:'#d7dadb',canat:1})],[147.1,148.7,.45,2.95,{c:'#2a3136',canat:2,geam:.85,supr:.9},'u'],[148.9,150.1,.8,2.95,G({c:'#d7dadb',canat:1})],[150.6,152.3,.85,2.95,G({c:NG,canat:1})],[154.6,156,.85,2.95,G({c:NG,canat:1})],[156.4,157.7,.8,2.95,G({c:'#d7dadb',canat:1})],[157.8,159.7,.45,2.95,{c:'#2a3136',canat:2,geam:.85,supr:.9},'u'],[159.9,161,.8,2.95,G({c:'#d7dadb',canat:1})],[161.4,163.2,.85,2.95,G({c:NG,canat:1})],
    [164.4,166.6,.8,3.1,G({c:'#b9b6ac',canat:1})],[166.9,168.1,1,3.1,G({c:'#b9b6ac',canat:1})],[168.3,170.2,.5,3.1,{c:'#a9adad',canat:2,geam:.6,supr:.9},'u'],[171.3,173.5,.5,3,{c:'#2b2422',canat:3,geam:.6,supr:.5},'u'],[174.7,177.2,.9,3.05,G({c:'#8f979c',canat:1,sem:.35})],[178.1,181,.5,3.05,{c:'#2b2f33',canat:4,geam:.95},'u'],[181.4,183.6,.9,3.05,G({c:'#8f979c',canat:1,sem:.35})],[184.8,186.1,.9,3.05,G({c:'#8f979c',canat:1})],[186.9,189.4,.9,3.05,G({c:'#8f979c',canat:1,sem:.35})],[189.9,190.9,.5,3.05,{c:'#2b2f33',canat:1,geam:.95},'u'],[191.1,192.8,.9,3.05,G({c:'#8f979c',canat:1})],[193.4,194.8,.9,3.05,G({c:'#8f979c',canat:1})]],
  piese:[[138.2,.65,.05,5.9,.35,.06,'ten','#d3d5d5'],...[135.9,138.2,139.65,141.55].map(s=>[s,2,.08,.16,1.1,.09,'vop','#e6e8ea']),[137.1,.95,.24,1.2,.1,.22,'ten','#dfe1e1'],[140.6,.95,.24,1,.1,.22,'ten','#dfe1e1'],[140.9,1.75,.12,.35,.45,.06,'vop','#17191c'],[134.4,2.1,.03,.4,.6,.02,'vop','#e3e6e8'],
    [153.8,.6,.05,9.7,.3,.06,'ten','#d9dbdb'],...[145.4,150.35,152.45,154.4,156.2,161.2,163.4].map(s=>[s,1.95,.16,.14,1.2,.17,'vop','#eceeef']),...[151.45,155.3,162.3].map(s=>[s,.8,.2,1,.1,.18,'vop','#eceeef']),[153.4,1.9,.04,.85,1.2,.04,'ten','#dddfdf'],
    [168.8,.5,.04,4.7,.35,.05,'bet','#a29d92'],[172.4,3.4,.05,1.2,.35,.05,'car','#a5724f'],[165.7,3.45,.04,1.6,.35,.05,'ten','#b6b1a5'],...[174.1,177.65,181.2,184.2,186.5,189.65,193.1,195.9].map((s,i)=>[s,1.95,.12,i===7?1:.35,1.5,.13,'vop','#4b5157']),[184.8,.65,.08,11,.25,.09,'ten','#c9cbcb'],[184.8,3.32,.42,11.3,.045,.03,'vop','#2b48c8']],
  aer:[[143.3,2.9],[143.3,2.25]],
  firme:[['q',132.7,3.3,1.6,.5,'text',t(' ','#fff','#1f47b8'),.25],['q',135.9,3.3,4.6,.55,'patria',undefined,.25],['q',149.4,3.34,9.4,.78,'bacania',undefined,.3],['r',158.8,3.34,8.8,.78,'bacania',undefined,.3],...[[148,3,1],[151.4,1.7,3]].map(([s,w,k])=>['q',s,2.55,w,.75,'carne',undefined,-.02]),...[[155.3,1.4],[158.7,4.2],[162.3,1.8]].map(([s,w])=>['r',s,2.55,w,.75,'carne',undefined,-.02]),
    ['r',169.4,3.5,3.2,.7,'text',t('MAGAZIN','#b3262c','#ecebe6',.6),.16],['t',185.1,3.62,22.6,.72,'smart',undefined,.42],...[176,182.5,188.1].map(s=>['t',s,1.9,.75,.75,'inima',undefined,-.06])],
  copertine:[[173.6,196.9,17,4.02,[.42,.45,.48],.45],[173.6,196.9,17,3.24,[.42,.45,.48],.45]],
  cladiri:[{id:'vet',R:[197.5,206.5,18.4,27],H:4.1,per:['ten','#2740a8'],lat:{3:{goluri:[[.5,2.6,.4,2.9,{c:'#9aa6c8',canat:2,geam:.8},'u'],[3.4,5.4,1.1,2.9,G({c:'#9aa6c8',canat:2})],[6.2,8.4,1.1,2.9,G({c:'#9aa6c8',canat:3})]]}}}],
  scari:[[148,4.6,.4,17,[.58,.40,.30],0],[158.8,4.6,.4,17,[.58,.40,.30],1],[132.9,1.5,.65,17,undefined,0],[179.6,3.6,.42,17,[.76,.75,.72],0],[190.5,1.6,.42,17,[.76,.75,.72],0]],rampe:[],
  spate:[[132.2,197.4,31,33,[]],[196.8,197.4,17,34,[2]]],
  pomi:[[0,133,11,58],[7,142,10.7,64],[12,144.6,10.9,70],[7,157.4,10.7,62],[12,160.7,10.9,72]],
  in_plus({det,c}){for(const [a,b] of[[133.6,138.4],[143.8,146]])for(const y of[.75,1.15])c(det,(a+b)/2,y,15.6,(b-a)/2,.02,.02,V,[.6,.61,.62]);for(const s of[133.6,136,138.4,143.8,146])c(det,s,.6,15.6,.02,.6,.02,V,[.6,.61,.62])}});
dunarii_d.firme.push({pe:['vet',3,4.5,3.55,.1],w:8.6,h:.8,d:'text',arg:t('FARMACIE VETERINARĂ','#2f56b8','#cfd9e4',.6)});
