// Blocul cu Mobila (7649), fața dinspre pietonală: galeria albă pe stâlpi cu vitrine pe două niveluri, capătul deschis cu scara și pilonul de cărămidă,
// etajele cu colțul rotunjit, panourile vișinii și de cărămidă. Aceeași ramă ca Burnas; cotele sunt citite din fotografiile din 2012.
import {S} from '../materiale.js';import '../desene_carpati.js';
import {dr,lum,sir} from './curte.js';import {cul} from './colt_br.js';import {rotund,arc} from './burnas.js';
const O=[-10.5,-221.5],AZ=132,V=S.VOPSEA,BG='#b9b19f',CRM='#cfc5ab',ALB='#c6c3b9',ALB2='#9d998e',AL='#e6e8e8',ROS='#74262f',CAR=['car','#ffdcb8'],RM='#aeb3b6',D=60;
const ST=[11.6,18.7,25.3,31.7,38.1,44.5,50.9,57.3,63.7,70.5];
const Y1=k=>10.7+k*2.72,Y2=k=>8.75+k*2.68;
// o porțiune de etaje: W ferestre, P panouri, B balcoane închise [s, s, etaj, etaj]
const etaj=(id,s0,s1,d,y0,H,c,Y,W,P=[],o={})=>({id,sus:1,y0,R:[s0,s1,45,d],H,per:['ten',c],acop:[o.ac||{t:'sopron',jos:1,h:.8,ov:.55,mat:'tab',c:'#4d4038',pazie:'#3a2f28'}],lat:{3:{fara:1},0:o.st?{goluri:[2.2,4.6].flatMap(u=>sir(5,k=>[u,u+1.2,Y(k),Y(k)+1.2,{c:cul(u,k),canat:2}]))}:{},2:{},1:{
  goluri:W.flatMap(([a,b,k0,k1,n=2])=>sir(k1-k0+1,j=>[a-s0,b-s0,Y(k0+j),Y(k0+j)+1.25,{c:cul(a,k0+j),canat:n}])),
  cutii:[...P.flatMap(([a,b,k0,k1,q,e0=-.72,e1=1.45])=>sir(k1-k0+1,j=>[(a+b)/2-s0,Y(k0+j)+(e0+e1)/2,.012,(b-a)/2,(e1-e0)/2,.02,...(q||CAR)])),...(o.brau?sir(o.brau,k=>[(s1-s0)/2,Y(k)-.98,.02,(s1-s0)/2,.2,.025,'ten',o.cb||'#c9c1ae']):[])],aer:(o.aer||[]).map(([s,k,e=-.5])=>[s-s0,Y(k)+e])}}});
// balcon închis, puțin ieșit din fațadă
const balc=(id,a,b,d,Y,k0,k1,c,o={})=>{const t=o.t??0,P=t?[[a,d-.1],[a+t,d+1.2],[b-t,d+1.2],[b,d-.1]]:[[a,d-.1],[a,d+.55],[b,d+.55],[b,d-.1]];return{id,sus:1,y0:Y(k0)-1.15,P,H:Y(k1)+(o.sus??1.9),per:['ten',c],acop:[o.ac||{t:'terasa',atic:.08,am:'tab',ac:'#4a3e36'}],lat:Object.fromEntries(P.map((p,i)=>{const q=P[(i+1)%4],w=Math.hypot(q[0]-p[0],q[1]-p[1]);return[i,i===3?{fara:1}:{goluri:sir(k1-k0+1,j=>o.gol?.includes(k0+j)?[.06,w-.06,Y(k0+j)-.05,Y(k0+j)+1.35,{ad:.8,c:'#3a2a20'},'gol']:[.06,w-.06,Y(k0+j)-.02,Y(k0+j)+1.25,{c:cul(a,k0+j),canat:Math.max(1,Math.round(w/.8))}]),cutii:sir(k1-k0+1,j=>[w/2,Y(k0+j)-1.05,.015,w/2+.02,.06,.04,'ten','#a59b88'])}]}))}};
const R3=[[67.1,68.4],[69.9,71.2],[77.9,79.2],[80.7,82],[84.5,85.6],[89.9,91.3],[93.1,94.5]],C3=[[68.4,69.9],[76.1,77.9],[79.2,80.7],[82,84.5],[91.3,93.1],[94.5,96]];
const R4=[97.7,100.6,106,109,112.6,118.4,121.4,125,128.4],C4=[[96.4,97.7],[99,100.6],[104.4,106],[107.3,109],[110.3,112.6],[116.8,118.4],[119.7,121.4],[122.7,125],[126.3,128.4]];
const G1={c:'#7c4c1c',canat:1};
const mob=(s,t,lat=1)=>({pct:[[s-lat*.62,D+.13],[s+lat*.62,D+.13]],y:4.75,w:1.24*lat,h:1.5,d:'firma',arg:{L:[[t,.5,.38,.72,'#d2602c',t==='I'?.3:.86,{f:'gros'}],[{M:'LIVRARE',O:'FĂRĂ',B:'DOBÂNDĂ',I:'ÎN RATE',L:'FĂRĂ',A:'DOBÂNDĂ'}[t],.5,.9,.15,'#c2562a',.8]]}});
export const venus_fata={id:'venus_fata',o:O,az:AZ,peDale:1,faraFise:1,inloc:[],faraFirme:[],goleste:[dr(4,84,46,62.6)],
  sol:[{m:'beton',h:.14,p:dr(4,84,47,62.6),c:'#bcb8ae'}],linii:[],garduri:[],ziduri:[],pomi:[],obiecte:[['tufis',9.4,60.5,0,.8,.14]],
  cladiri:[
    // miezul galeriei, în spatele vitrinelor
    {id:'nG',R:[18.7,67.3,44,D-.25],H:3.95,per:['ten','#6a6964'],acop:[{t:'terasa',atic:.02,am:'ten',ac:ALB}],lat:{0:{per:['ten','#8d8b84']},1:{per:['ten',ALB],goluri:ST.slice(1,9).map((a,i)=>[a+.35-18.7,(i===7?67.2:ST[i+2]-.35)-18.7,.25,3.15,{c:RM,canat:i===7?3:4,vit:1}])},2:{per:['ten',ALB2]},3:{fara:1}}},
    {id:'nS',R:[31.7,67.3,44,D-.25],sus:1,y0:3.95,H:6.7,per:['ten',ALB],acop:[{t:'terasa',atic:.02,am:'ten',ac:ALB}],lat:{0:{per:CAR},2:{},3:{fara:1},1:{goluri:ST.slice(3,9).map((a,i)=>[a+.35-31.7,(i===5?67.2:ST[i+4]-.35)-31.7,4.1,6.6,{c:RM,canat:i===5?3:4,vit:1}])}}},
    // loggiile dinspre Burnas: perete de cărămidă și geam închis
    {id:'nL',R:[9.6,31.7,44,56.6],sus:1,y0:3.9,H:6.7,per:['ten','#4a443c'],acop:[{t:'terasa',atic:.02,am:'ten',ac:ALB}],lat:{0:{per:['ten',ALB],goluri:sir(3,i=>[.4+i*4,4+i*4,4.4,6.3,{c:'#5a3a2a',canat:4}])},1:{goluri:[[4.2,14.6,4.1,6.3,{c:'#2c2826',canat:9}],[19.6,21.6,4,6.2,{c:'#2c2826',canat:2}]],cutii:[[1.4,5.2,.01,1.4,1.4,.04,...CAR],[17,5.2,.01,2.4,1.4,.04,...CAR]],aer:[[16.4,5.9],[21,6.0]]},2:{fara:1},3:{fara:1}}},
    {id:'nJ',R:[9.6,18.7,44,56.6],H:3.9,per:['ten',ALB],acop:[{t:'terasa',atic:.02,am:'ten',ac:ALB}],lat:{0:{goluri:sir(3,i=>[.5+i*4,3.9+i*4,.3,3,{c:AL,canat:4,vit:1}])},1:{per:['ten','#5a564e'],goluri:[[.3,3,.2,3,{c:AL,canat:3},'u'],[3.6,8.8,.3,3,{c:RM,canat:5,vit:1}]]},2:{fara:1},3:{fara:1}}},
    // sub capătul deschis: pereții retrași și ușa albastră
    {id:'nU',R:[67.3,81,44,54],H:6.7,per:['ten','#5c564e'],acop:[{t:'terasa',atic:.02,am:'ten',ac:ALB}],lat:{0:{fara:1},1:{goluri:[[4.2,9,.4,3,{c:'#3a3b3d',canat:5,vit:1}],[2.2,8.8,4.3,6.2,{c:'#3a3b3d',canat:7}]],cutii:[[1,3.3,.01,1,3.3,.05,'car','#d08a6a']]},2:{per:CAR},3:{fara:1}}},
    {id:'nV',R:[68.4,69.8,54,55.2],H:3,per:['vop','#2c6cae'],acop:[{t:'terasa',atic:.02,am:'vop',ac:'#2c6cae'}],lat:{0:{},1:{goluri:[[.25,1.15,.15,2.2,{c:'#cfdbe6',canat:1},'u']]},2:{},3:{fara:1}}},
    // etajele, prima parte: loggii rotunjite, panouri vișinii, loggii închise
    etaj('n1',11.2,37.3,52.3,8,24.6,BG,Y1,[[13.6,15,4,4],[17.6,18.9,4,4],[21,22,0,4],[25.4,26.8,0,4],[28.6,30,0,4]],[[22.1,23,0,4,CAR],[23,24.9,0,4,['ten',ROS],-.9,1.6],[27,28.4,0,4,['ten',ROS],-.05,1.3]],{ac:{t:'terasa',atic:.12,am:'ten',ac:'#a89f8f'},brau:5,st:1,aer:[[30.4,4]]}),
    balc('n1b',32,36.6,52.2,Y1,0,4,BG,{sus:2.6,ac:{t:'terasa',atic:.1,am:'ten',ac:'#a89f8f'}}),
    {id:'n1c',R:[11.3,18.2,46,51.6],sus:1,y0:22,H:26.4,per:CAR,acop:[{t:'terasa',atic:.12,am:'ten',ac:'#6a4a3a'}],lat:{0:{goluri:[[2,2.6,23.6,24.8,{c:'#3a3b3d',canat:1}]]},1:{},2:{},3:{}}},
    // partea ieșită în față, cu bovindouri teșite sub acoperiș de tablă
    etaj('n2',37.3,66.4,55,7.8,22.2,CRM,Y1,[[39.1,40.4,0,3],[46,47.2,0,3],[47.8,49.1,0,3],[52.8,53.8,0,3],[55.2,56.6,0,3],[62.5,63.8,0,3]],[[49.2,52.7,2,3],[49.2,52.7,0,0],[49.2,52.7,1,1,['ten',ROS],-1.0,1.5]],{aer:[[56.9,0],[56,2,-.6]]}),
    balc('n2b',41.4,45.5,55,Y1,0,3,CRM,{t:.9,gol:[2],sus:1.9}),balc('n2c',57.6,61.6,55,Y1,0,3,CRM,{t:.9,sus:3.6}),
    // spre Colfescu: panouri de cărămidă între ferestre
    etaj('n3',66.4,96.4,51.2,7.8,25.4,BG,Y2,R3.map(([a,b])=>[a,b,0,5]),C3.map(([a,b])=>[a,b,0,5]),{brau:6,aer:[[85.9,4],[92,4],[85.9,3],[69.6,0],[89.6,2]]}),
    balc('n3b',71.9,75.1,51.2,Y2,0,5,BG,{sus:2.5}),balc('n3c',86,89.4,51.2,Y2,0,5,BG,{gol:[1],sus:3}),
    etaj('n4',96.4,131,51.2,7.8,22.8,BG,Y2,R4.map(a=>[a,a+1.3,0,4]),C4.map(([a,b])=>[a,b,0,4]),{brau:5,aer:[[101.8,3],[114,2],[122.6,1]]}),
    balc('n4b',102.4,104.4,51.2,Y2,0,4,BG,{sus:2.3}),balc('n4c',114,116.7,51.2,Y2,0,4,BG,{sus:2.3,gol:[2]}),
    // pilonul de cărămidă și pereții lui
    {id:'nP',R:[76.6,79.2,57.2,61.4],H:6.7,per:CAR,acop:[{t:'terasa'}],lat:{0:{},1:{},2:{},3:{}}},
    // chioșcul de lemn cu geam din fața pilonului
    {id:'nK',R:[77.9,80.5,65.5,68.1],H:2.4,per:['vop','#6b4218'],acop:[{t:'terasa',atic:.05,am:'tab',ac:'#2c2622'}],lat:{0:{goluri:[[.12,1.26,.15,1.12,G1],[1.34,2.48,.15,1.12,G1],[.12,1.26,1.2,2.1,G1],[1.34,2.48,1.2,2.1,G1]]},1:{goluri:[[.35,2.25,.08,2.05,{c:'#7c4c1c',canat:2,geam:.75},'u'],[.35,2.25,2.1,2.32,G1]],cutii:[[1.55,1.45,.05,.13,.18,.01,'vop','#d9dcda']]},2:{goluri:sir(2,i=>[.12+i*1.22,1.26+i*1.22,.15,2.1,G1]),cutii:sir(8,i=>[1.3,.4+i*.24,.03,1.15,.03,.03,'vop','#8a5a28'])},3:{goluri:[[.12,2.48,.15,2.1,{...G1,canat:3}]]}}}],
  firme:[...[['M',39.4],['O',41.1],['B',42.7],['I',44],['L',45.8],['A',47.6],['M',56.2],['O',58.4],['B',60],['I',61.4],['L',62.8],['A',65]].map(([t,s])=>mob(s,t)),
    ...[[25.65,31.35],[38.45,44.15],[44.85,50.5],[57.6,63.3]].map(([a,b])=>({pct:[[a,D+.02],[b,D+.02]],y:1.1,w:b-a,h:1.1,d:'cp_hartii'})),
    {pct:[[40.2,D+1.98],[47.8,D+1.98]],y:6.95,w:7.6,h:1.05,d:'venus'},{pct:[[20.2,62.3],[22.6,62.3]],y:4.1,w:2.4,h:1.0,d:'firma',arg:{bg:'#d5d8d2',P:[['r',0,.55,1,.45,'#1f7a4a']],L:[['OMINA ART',.5,.28,.28,'#5a6a64',.8],['Souvenirs',.5,.77,.3,'#d5d8d2',.72,{f:'carte',it:1}]]}},
    {pct:[[24.8,62.0],[25.4,62.0]],y:5.3,w:.6,h:.95,d:'firma',arg:{bg:'#d08a1c',L:[['BANCOMAT',.5,.5,.12,'#3a2210',.8]]}},{pct:[[15.2,60.95],[18.2,60.95]],y:3.45,w:3,h:.6,d:'firma',arg:{bg:'#1f3f8f',P:[['r',.06,.3,.1,.4,'#d5dae4']],L:[['ASIGURĂRI',.68,.5,.36,'#d5dae4',.5]]}},
    {pct:[[10,56.72],[12.2,56.72]],y:4.2,w:2.1,h:2.4,d:'firma',arg:{bg:'#cfd3cf',P:[['r',0,.5,1,.1,'#a83a3e'],['f',.5,.88,.1,'#2f7a4a']],L:[['FARMACIE',.5,.2,.09,'#4a7a5a',.7],['NATURISTĂ',.5,.34,.08,'#4a7a5a',.6],['ceaiuri · uleiuri',.5,.7,.05,'#a83a3e',.7]]}},
    {pct:[[74.6,61.4],[76.4,61.4]],y:4.9,w:1.8,h:.7,d:'firma',arg:{bg:'#1d2022',m:'#9a4a3c',L:[['MOBILA',.5,.5,.5,'#b9bdc0',.8]]}},
    {pct:[[76.9,63.76],[80,63.58]],y:7.55,w:2.9,h:.75,d:'firma',arg:{bg:'#a88420',L:[['MOBILĂ · DORMITOARE',.5,.33,.28,'#3a2c10',.85],['LA COMANDĂ',.5,.7,.24,'#3a2c10',.5]]}},
    // ușile albe duble din vitrine
    ...[33.4,47.6].map(s=>({pct:[[s,D+.03],[s+1.7,D+.03]],y:.25,w:1.7,h:2.5,d:'firma',arg:{bg:'#39464c',m:'#d5d8d8',P:[['r',.47,0,.06,1,'#d5d8d8'],['r',0,.8,1,.05,'#d5d8d8'],['r',.62,.3,.22,.16,'#c9cccc']],L:[]}}))],
  anume(ctx){const {z,det,K,V3}=ctx,A=lum(ALB,1.05),A2=lum(ALB2,1),NG=lum('#26272a',1),BT=lum('#a39c8d',1.05),BT2=lum('#837c70',1),p=(s,d,y)=>V3(K.la(s,d),y),J={jos:1};
    const c=(q,s,y,d,hs,hy,hd,L,k,u=0,o)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(u),hs,hy,hd,L,k,o)},Q=(a,b,e,f,L,k)=>{z.quad(a,b,e,f,L,k);z.quad(f,e,b,a,L,k)};
    // stâlpii pătrați, brâul dintre niveluri, placa de sus
    for(const s of ST){c(z,s,3.35,60.75,.32,3.3,.42,S.TENCUIALA,A);c(det,s,.35,60.75,.335,.3,.435,S.BETON,A2)}
    c(z,49.4,3.65,60.3,18,.38,.5,S.TENCUIALA,A,0,J);c(z,44.9,.12,60.4,26.2,.12,.75,S.BETON,lum('#b9b4a9',1.05));
    c(z,42.1,7.4,56.6,31.5,.72,5.1,S.TENCUIALA,A,0,J);c(det,42.1,8.15,56.6,31.55,.05,5.15,V,lum('#4a443c',1));c(z,10.4,7.4,53,1,.72,8,S.TENCUIALA,A,0,J);
    for(let s=14;s<73;s+=6.35){c(det,s,7.4,61.71,.012,.7,.01,V,A2);c(det,s+2.1,7.25,61.72,.5,.25,.01,S.TENCUIALA,A2)}
    // balcoanele frânte dintre stâlpi, cu brațele ridicate la mijloc
    for(const [a,b] of[[19.1,24.9],[25.7,31.3]]){const m=(a+b)/2,f=62.1,b0=60.9,L=[[a,b0,4.05,4.75],[a+.5,b0+.35,3.75,5.1],[a+.9,f-.3,3.65,5.1],[a+1.1,f-.2,3.6,4.45],[m,f,3.3,4.45],[b-1.1,f-.2,3.6,4.45],[b-.9,f-.3,3.65,5.1],[b-.5,b0+.35,3.75,5.1],[b,b0,4.05,4.75]];for(let i=0;i+1<L.length;i++){const u=L[i],w=L[i+1];Q(p(u[0],u[1],u[2]),p(w[0],w[1],w[2]),p(w[0],w[1],w[3]),p(u[0],u[1],u[3]),S.TENCUIALA,A);Q(p(u[0],b0-.8,4),p(w[0],b0-.8,4),p(w[0],w[1],w[2]),p(u[0],u[1],u[2]),S.TENCUIALA,A2)}
      for(const e of[-.2,.2])c(z,m+e,4.75,f+.02,.1,.62,.14,S.TENCUIALA,A);c(det,m,4.95,f-.12,(b-a)/2-1.1,.03,.03,V,NG);for(let s=a+1.1;s<b-1;s+=.16)c(det,s,4.7,f-.14,.008,.25,.008,V,NG);c(z,m,3.95,58.8,(b-a)/2+.3,.1,2.2,S.BETON,A2,0,J)}
    // scara de la capătul dinspre Burnas, cu podest și parapet plin
    c(z,15.1,4.25,60.6,3.3,.42,.14,S.TENCUIALA,A);c(z,15.1,3.85,58.6,3.4,.12,2.1,S.BETON,A2,0,J);{const N=16;for(let i=0;i<N;i++){const s=18.2-(i+.5)*.33,y=3.8-(i+1)*.135;c(z,s,y,59.4,.17,.08,.75,S.BETON,BT,0,J);if(i%2===0)c(det,s,y+.55,60.2,.012,.5,.012,V,NG)}
      Q(p(18.3,60.2,3.1),p(13,60.2,1.0),p(13,60.2,1.75),p(18.3,60.2,3.9),S.TENCUIALA,A);c(z,11.4,1.35,59.4,1.65,.42,.95,S.TENCUIALA,A);c(z,11.4,.7,59.4,.5,.6,.5,S.BETON,A2)}
    // capătul spre Colfescu: placa în consolă, frântă, și podestul de sub ea
    const F=[[73.4,61.7],[76.6,63.7],[80.2,63.5],[81,62.6],[81,54.6],[73.4,54.6]],inel=(P,y0,y1,g,L,k,k2)=>{const M=[77.4,58.6],n=P.length;P.forEach((a,i)=>{const b=P[(i+1)%n],r=e=>[M[0]+(e[0]-M[0])*g,M[1]+(e[1]-M[1])*g],ra=r(a),rb=r(b),ym=y0+(y1-y0)*.35;Q(p(...a,ym),p(...b,ym),p(...b,y1),p(...a,y1),L,k);Q(p(...ra,y0),p(...rb,y0),p(...b,ym),p(...a,ym),L,k);const t=(y,e,f,kk)=>{z.tri(p(...e,y),p(...f,y),p(...M,y),L,kk,[0,0],[1,0],[0,1]);z.tri(p(...f,y),p(...e,y),p(...M,y),L,kk,[0,0],[1,0],[0,1])};t(y1,a,b,k2);t(y0,ra,rb,k2)})};
    inel(F,6.5,8.75,.86,S.TENCUIALA,BT,BT2);
    const G=[[70.8,61.1],[74.6,61.1],[76.4,63.1],[80,62.9],[80.7,62.2],[80.7,57]];for(let i=0;i+1<G.length;i++){const [a,b]=[G[i],G[i+1]];Q(p(...a,2.95),p(...b,2.95),p(...b,4.1),p(...a,4.1),S.TENCUIALA,A);Q(p(...a,4.16),p(...b,4.16),p(...b,4.24),p(...a,4.24),V,NG);const n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.8);for(let k=0;k<=n;k++)c(det,a[0]+(b[0]-a[0])*k/n,4.15,a[1]+(b[1]-a[1])*k/n,.02,.08,.02,V,NG)}
    {const M=[76.5,58.6];for(const y of[2.95,3.15])for(let i=0;i+1<G.length;i++){z.tri(p(...G[i],y),p(...G[i+1],y),p(...M,y),S.BETON,A2,[0,0],[1,0],[0,1]);z.tri(p(...G[i+1],y),p(...G[i],y),p(...M,y),S.BETON,A2,[0,0],[1,0],[0,1])}c(z,73.8,3.05,58,3,.1,3.1,S.BETON,A2,0,J)}
    c(z,69,4.5,60.9,1.2,.35,.12,S.TENCUIALA,A);c(det,69,5,60.9,1.2,.03,.03,V,NG);c(z,69,3.95,58.6,1.7,.12,2.2,S.BETON,A2,0,J);
    for(let i=0;i<13;i++)c(z,72.3+i*.3,.24+i*.21,57,.17,.12,1.1,S.BETON,BT,0,J);Q(p(72.1,58.1,.2),p(76.2,58.1,2.7),p(76.2,58.1,3.5),p(72.1,58.1,1.0),S.TENCUIALA,A);
    for(let i=0;i<14;i++)c(z,80.2,3-i*.21,56.6-i*.3,.8,.12,.17,S.BETON,BT,0,J);
    // loggiile rotunjite de la colț
    const P=[[10.8,46],...arc(180,90,[14,50.6],3.2,8),[20.5,53.8],[20.5,52.2]];rotund(ctx,P,[8.2,...sir(4,k=>Y1(k)+1.25)].map((y,i)=>[y,i<4?Y1(i):20.7]).concat([]),BG);
    c(z,15.6,20.85,49.6,4.8,.06,2.6,V,lum('#8d8577',1))}};
