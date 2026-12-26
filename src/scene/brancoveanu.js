// Strada Constantin Brâncoveanu, pe porțiunea din centru, după fotografiile din 2026: blocurile cu magazine de lângă pietonală, hala pieței cu clubul
// pensionarilor, stația de taxi, parterul Las Vegas și clădirea neterminată cu geamuri verzi de la capăt.
// s merge pe stradă, dinspre Libertății spre strada din spate; d pozitiv e partea stației de taxi. Trei bucăți, ca fiecare să stea în dala ei.
import {S} from '../materiale.js';import '../desene_magazine.js';
const O=[318,284],V=S.VOPSEA,T=S.TENCUIALA,sir=(n,f)=>[...Array(n)].map((_,i)=>f(i)),J={jos:1};
// bucata mutată cu m pe stradă: originea ei și ajutoarele care primesc tot s de pe stradă
const buc=m=>({m,o:[O[0]-.6691*m,O[1]+.7431*m],cad:[-m,0,0],dr:(a,b,e,f)=>[[a-m,e],[b-m,e],[b-m,f],[a-m,f]],mu:L=>L.map(([t,s,...r])=>[t,s-m,...r]),li:L=>L.map(([a,b,c,d,...r])=>[a-m,b,c-m,d,...r])});
const unelte=({z,det,K,V3},m)=>{const p3=(s,d,y)=>V3(K.la(s-m,d),y);return{p3,c:(q,s,y,d,hs,hy,hd,L,k,u=0,o)=>{const p=K.la(s-m,d);q.cutie(p[0],y,p[1],K.ang(u),hs,hy,hd,L,k,o)},
  st:(q,s,d,P,n,L,k)=>{const p=K.la(s-m,d);q.strung(p[0],p[1],P,n,L,k)},dq:(A,B,C,D,L,k,j=k)=>{z.quad(A,B,C,D,L,k);z.quad(B,A,D,C,L,j)},
  // cabluri aeriene, cu săgeată, între două puncte
  fir:(A,B,sag,n=7,g=.014)=>{const P=t=>{const v=A.clone().lerp(B,t);v.y-=sag*4*t*(1-t);return v},k=[.03,.03,.032];for(let i=0;i<n;i++){const a=P(i/n),b=P((i+1)/n),e=v=>v.clone().setY(v.y+g*2);det.quad(a,b,e(b),e(a),V,k);det.quad(b,a,e(a),e(b),V,k)}}}};
// stâlpii de beton cu ghem de cabluri și firele dintre ei
const retea=(u,z4,S0,d,H=9.6)=>{const {z,det}=z4,{p3,c,st,fir}=u;for(const s of S0){st(z,s,d,[[.19,0],[.12,H]],8,S.BETON,[.78,.75,.69]);for(const y of[H-.5,H-1.3]){c(det,s,y,d,.05,.05,.75,V,[.2,.2,.21]);for(const e of[-.65,.65])c(det,s,y+.12,d+e,.035,.09,.035,V,[.08,.07,.06])}st(det,s,d+.22,[[.05,H-3.2],[.24,H-2.9],[.27,H-2.6],[.06,H-2.3]],8,V,[.05,.05,.055]);c(det,s+.8,H-1.7,d+.5,.4,.05,.09,V,[.55,.56,.57])}
  for(let i=0;i+1<S0.length;i++)for(const [y,e,g] of[[H-.35,-.65,.7],[H-.35,.65,.75],[H-1.15,-.65,.8],[H-1.15,.65,.7],[H-1.9,.1,1.0],[H-2.05,.15,1.15],[H-2.2,.2,.9],[H-2.35,.12,1.3],[H-2.5,.25,1.1],[H-2.6,.18,1.5]])fir(p3(S0[i],d+e,y),p3(S0[i+1],d+e,y),g)};
// copertină de pânză între s0 și s1, prinsă la d0 sus și ieșită până la d1
const panza=(u,s0,s1,d0,d1,y0,y1,k)=>{const {p3,dq}=u;dq(p3(s0,d1,y1),p3(s1,d1,y1),p3(s1,d0,y0),p3(s0,d0,y0),V,k,k.map(v=>v*.45));dq(p3(s0,d1,y1-.28),p3(s1,d1,y1-.28),p3(s1,d1,y1),p3(s0,d1,y1),V,k.map(v=>v*.85))};
const scr=(s,c,bg,k=.55,f)=>({s,c,bg,k,...(f?{f}:{})});

// ================================================================= hala pieței, stația de taxi, Las Vegas
const A=buc(-10),CR='#d8d0c0',AL='#e6e7e6',RS='#c0272d',NV='#242c44';
// literele TAXI pictate pe asfalt, citite dinspre stradă
const TAXI=(s,d)=>[[0,1,.5,1],[.25,1,.25,0],[.62,0,.87,1],[.87,1,1.12,0],[.72,.38,1.02,.38],[1.24,0,1.72,1],[1.24,1,1.72,0],[1.95,0,1.95,1]].map(([a,b,c,e])=>[s-a*.95,d+b*.95,s-c*.95,d+e*.95,.11,'#d5d4cd',.17]);
export const brancoveanu_a={id:'brancoveanu_a',o:A.o,az:222,inloc:[7792],faraFirme:['Q.NET ZONE'],
  goleste:[A.dr(-76,42,-13.4,-3.9),A.dr(-10,42,3.9,15),A.dr(-44,-20,3.9,20)],
  sol:[{m:'asfalt',h:.155,p:A.dr(-9,37,3.6,9.3)},{m:'pavele',h:.14,p:A.dr(-9,38,9.3,12.4)},{m:'asfalt',h:.155,p:A.dr(-74,38,-8.2,-3.6)},{m:'beton',h:.14,p:A.dr(-74,38,-11,-8.2)},{m:'pavele',h:.13,p:A.dr(-42,-20,3.8,13)}],
  linii:A.li([...sir(18,i=>[-8.6+i*2.6,4.1,-8.6+i*2.6,9.1,.12,'#d9d8d2',.165]),...sir(17,i=>i).filter(i=>i!==5&&i!==6).flatMap(i=>TAXI(-6.35+i*2.6,4.5)),...sir(22,i=>[-72+i*5.1,-8,-72+i*5.1,-3.9,.11,'#d9d8d2',.165])]),
  cladiri:[
    // șirul de magazine lipit de hală: parter cu uși albe, etaj cu ferestre late
    {id:'sir',cadru:A.cad,R:[-73.6,-30.8,-14,-10.85],H:7.4,per:['ten',CR],acop:[{t:'terasa',atic:.25,ac:'#8b8578'}],lat:{1:{goluri:sir(10,i=>.6+i*4.25).flatMap((u,i)=>[[u,u+3.2,4.9,6.4,{c:i%3===1?'#6b4a35':'#e4e6e8',canat:4,vit:1}],...(i%4===3?[[u+.2,u+1.9,.9,2.7,{c:AL,canat:2}],[u+2.1,u+3,.1,2.7,{c:AL,canat:1},'u']]:[[u,u+1.55,.15,2.75,{c:AL,canat:2,sus:.9},'u'],[u+1.7,u+3.25,.15,2.75,{c:AL,canat:2,sus:.9},'u']])]),
      cutii:[[21.4,4.3,.06,21.4,.14,.1,'bet','#b5ad9d'],...sir(11,i=>[Math.min(42.5,.3+i*4.25),1.6,.04,.24,1.6,.06,'car','#8d4a3a'])],aer:[[4.2,4.6],[12.6,4.6],[13.4,4.6],[25.4,4.6],[33.8,4.6]]}}},
    // corpul cu acoperiș boltit
    {id:'club',cadru:A.cad,R:[-30.8,-13.6,-42,-10.7],H:6.9,per:['ten',CR],acop:[],lat:{1:{goluri:[...sir(6,i=>[3.6+i*1.75,4.9+i*1.75,5.35,6.8,{c:'#39424d',canat:1,vit:1}]),[.6,3,.1,2.6,{c:'#4a3a30',canat:2,sem:.2},'u'],[3.8,16.4,.7,3.0,{c:'#3a3d40',canat:6,vit:1}]],cutii:[[8.6,4.35,.5,8.6,.13,.55,'bet','#a8a192'],[8.6,4.75,.2,8.6,.3,.22,'bet','#b9b2a3']]},
      2:{goluri:[[2.8,5.2,4.3,5.3,{c:'#6a625a',canat:3}],[6.6,7.8,4.3,5.3,{c:'#6a625a',canat:2}],[9.2,11,4.3,5.3,{c:'#6a625a',canat:3}],[11.4,12.6,.1,2.4,{c:'#4a4d50',canat:1,geam:0},'u'],[10.4,11,6,6.7,{c:'#6a625a'}],[13.4,14,5.9,6.7,{c:'#6a625a'}],[14.4,15,5.9,6.7,{c:'#6a625a'}]],aer:[[13.8,2.9]],cutii:[[4,3.6,.4,2.2,.05,.45,'vop','#6f655a'],[1,2,.1,.08,3.4,.08,'vop','#6b6860']]}}},
    // prăvăliile joase: cea bleumarin cu ramă galbenă, apoi cele cu geam alb sub streașina neagră
    {id:'navy',cadru:A.cad,R:[-8.4,-4.2,-20,-11.9],H:3.9,per:['ten',NV],acop:[{t:'terasa'}],lat:{1:{goluri:[[.5,3.7,.9,2.7,{c:'#c9a43c',canat:2,vit:1}]],cutii:[[2.1,3.05,.03,2.1,.07,.05,'vop','#c9a43c'],[2.1,.7,.03,2.1,.05,.05,'vop','#c9a43c'],[.08,1.9,.03,.08,1.9,.05,'vop','#c9a43c'],[4.1,1.9,.03,.08,1.9,.05,'vop','#c9a43c']]},0:{goluri:[[1,4,.9,2.7,{c:'#c9a43c',canat:2}]]}}},
    {id:'joase',cadru:A.cad,R:[-4.2,8.6,-20,-12.1],H:3.3,per:['ten','#d9d9d6'],acop:[{t:'terasa',atic:.35,am:'vop',ac:'#2b2b2d'}],lat:{1:{goluri:[[.2,1.3,.1,2.75,{c:AL,canat:1},'u'],[1.5,5.2,.45,2.75,{c:AL,canat:3,vit:1}],[5.5,7.2,.1,2.75,{c:AL,canat:2,sus:.6},'u'],[7.4,9.4,.6,2.75,{c:AL,canat:2,vit:1}],[9.6,10.6,.1,2.75,{c:AL,canat:1},'u'],[10.8,12.6,.6,2.75,{c:AL,canat:2,vit:1}]],cutii:[[6.4,2.95,.55,6.5,.05,.6,'vop','#2b2b2d']]}}},
    // parterul blocului: cadre roșii, Las Vegas, amanetul, intrarea albă
    {id:'vegas',cadru:A.cad,R:[9.0,33.9,-15,-13.1],H:6.7,per:['ten','#dfdcd4'],acop:[{t:'terasa'}],lat:{1:{goluri:[...sir(6,i=>[.5+i*4.15,3.6+i*4.15,5.0,6.45,{c:RS,canat:3,vit:1}]),[.5,2,1.0,3.7,{c:RS,canat:2,sus:.8},'u'],[2.4,5.6,1.4,3.7,{c:RS,canat:4,vit:1}],[6,9.6,1.4,3.7,{c:RS,canat:4,vit:1}],[13,14.2,1.0,3.3,{c:'#e0342f',canat:1,sem:.1},'u'],[19.6,20.9,1.0,3.4,{c:'#1c1d1f',canat:1,sem:.1},'u']],
      cutii:[[14.2,2.5,.05,3.9,1.6,.08,'vop','#26292c'],[18.4,2.5,.05,1.1,1.6,.09,'vop','#1f5a41'],[13,2.2,.14,.06,1.25,.05,'vop','#ff2a22'],[14.3,2.2,.14,.06,1.25,.05,'vop','#ff2a22'],[13.65,3.42,.14,.7,.06,.05,'vop','#ff2a22'],[21.9,2.4,.05,.9,1.5,.09,'vop','#1f4a38'],[16.8,4.3,.35,6.6,.5,.34,'vop','#17191b'],[5,4.3,.2,5.1,.42,.2,'ten','#ece9e2'],[13.4,.5,.55,11.3,.5,.56,'vop','#24304a'],[10.1,3.82,.4,.05,.6,.36,'vop',RS],[14.2,3.78,.7,3.9,.03,.03,'vop',RS],...sir(12,i=>[2.05+i*2.07,5.7,.03,.32,.8,.05,'car','#9b5a48'])],aer:[[7.8,4.9],[15.6,4.9]]}}},
    {id:'anexa',cadru:A.cad,R:[33.9,38.6,-22,-14.6],H:4.3,per:['ten','#d8d4ca'],acop:[{t:'terasa'}],lat:{1:{goluri:[[.4,2,.3,3.6,{c:AL,canat:2,sus:.8},'u'],[2.4,4.4,.8,3.6,{c:AL,canat:3}]]},2:{goluri:[[1,3,.8,3,{c:AL,canat:3}]]}}},
    // căsuța roz de pe colț și chioșcurile albe de la taxi
    {id:'anaid',cadru:A.cad,R:[-35.5,-28.5,13,19],H:3.7,per:['ten','#b9685c'],soclu:[.5,'#6f3a35','ten'],acop:[{t:'terasa',atic:.2,ac:'#a5574d'}],lat:{3:{goluri:[[1.1,1.9,1.1,2.6,{c:'#3a2a22'}],[2.7,4.1,.1,2.7,{c:'#3a2a22',canat:1,sus:.4},'u'],[4.9,5.7,1.1,2.6,{c:'#3a2a22'}]]}}},
    {id:'k1',cadru:A.cad,R:[16.6,20.2,11.2,13.4],H:2.7,per:['vop','#dfe1e0'],acop:[{t:'terasa'}],lat:{3:{goluri:[[.4,3.2,1.1,2.2,{c:'#9aa0a3',canat:3}]]}}},{id:'k2',cadru:A.cad,R:[8.6,12.6,11.2,13.4],H:2.6,per:['vop','#e6e7e4'],acop:[{t:'terasa'}],lat:{3:{goluri:[[.4,3.6,1,2.1,{c:'#c9cccc',canat:4,vit:1}]]}}}],
  ziduri:[],
  firme:[{pe:['club',1,10.1,3.05,.08],w:12.4,h:1.35,d:'club_pensionari'},{pe:['club',1,1.8,2.7,.08],w:2.5,h:1.3,d:'text',arg:scr('PRODUSE DIN CARNE','#f3e9e2','#b8423a',.2)},{pe:['sir',1,16,2.95,.12],w:4,h:.75,d:'text',arg:scr('MĂCELĂRIE','#f1ece6','#c2262b')},{pe:['sir',1,20.3,2.95,.12],w:3.6,h:.8,d:'text',arg:scr('APĂ · SUC · BERE','#f1f4f8','#2f6fae',.4)},{pe:['sir',1,11.6,2.95,.12],w:3.4,h:.7,d:'text',arg:scr('MIEZUL PÂINII','#f6e8c8','#5b7a35',.44)},
    {pe:['vegas',1,14.3,3.88,.71],w:5.2,h:.85,d:'las_vegas'},{pe:['vegas',1,20.7,3.86,.71],w:4.6,h:.9,d:'gmt'},{pe:['vegas',1,7.6,4,.42],w:2.2,h:.6,d:'text',arg:scr('PARIURI','#f4eeea','#b32a30')},{pe:['anexa',1,1.6,3.65,.05],w:2.2,h:.5,d:'text',arg:scr('NOTAR PUBLIC','#2b3a55','#eceae4',.4)},
    {pe:['anaid',3,3.4,2.85,.05],w:1.9,h:.5,d:'text',arg:scr('ANAID','#e3c58a','#3a2620')},{pe:['k2',3,2,2.2,.12],w:3.6,h:.42,d:'text',arg:scr('FLORICICA','#b8342f','#f2efe9')},
    {pct:[[-22.3+10,3.95],[-21.6+10,3.95]],w:.75,h:1.25,y:2.1,d:'semn_taxi',dublu:1},{pct:[[38.6+10,9.2],[38.6+10,8.5]],w:.7,h:.7,y:2.6,d:'semn_oprire'}],
  pomi:A.mu([[0,1,14.2,95],[0,6.4,15,140],[0,11,18,130],[0,17,19,140],[0,22.6,14.6,120],[13,28.6,14.4,135],[13,33.6,15,120],[0,38.6,13.4,85],[0,-5.4,13.6,110],[16,-23.8,8.2,95],[16,-28.4,9.6,80],[0,-38.6,7.6,70],[4,3.4,-10,62],[0,9.6,-9.4,68],[0,21,-9.6,34]]),
  obiecte:A.mu([...sir(17,i=>['logan',-7.3+i*2.6,6.7,i%5===2?91:-88,1,.12,['#cfd02c','#d8b52a','#e9eae6','#cfd02c','#d2cf35','#23365f'][i%6]]).filter((_,i)=>![5,6,11,15].includes(i)),
    ...sir(40,i=>[['duba','suv','break_','hatch','logan','sedan','suv','clio'][i*3%8],-70.6+i*2.7,-5.9,(i*5%7<4?88:-92),1,.12,['#e8e9e9','#1a1c1f','#9aa0a6','#23365f','#8d2328','#c9ccce','#2b2f36'][(i*5)%7]]).filter((_,i)=>i%6!==4&&i%9!==5),
    ['banca',26,11.4,0,1,.14],['banca',31.4,11.4,0,1,.14],['banca',14.6,11.8,0,1,.14],['banca',3,11.4,0,1,.14]]),
  anume(z4){const {z,det}=z4,m=A.m,u=unelte(z4,m),{c,p3,dq,st}=u,GP=[.115,.115,.12];
    // bolta clubului: fronton, tablă, muchie de beton
    {const a=-30.8,b=-13.6,ce=(a+b)/2,R=(b-a)/2,N=14,pt=(i,d,k=1,e=0)=>{const t=Math.PI-i/N*Math.PI;return p3(ce+Math.cos(t)*R*k,d,6.88+Math.pow(Math.sin(t),.85)*2.75*k+e)},K0=[.62,.58,.49];for(let i=0;i<N;i++){for(const [d,s] of[[-10.7,1],[-42,-1]]){const P=[p3(ce,d,6.88),pt(i,d),pt(i+1,d)];z.tri(P[0],P[1],P[2],T,K0,[0,0],[1,0],[0,1]);z.tri(P[0],P[2],P[1],T,K0,[0,0],[1,0],[0,1])}dq(pt(i,-10.3,1.03,.05),pt(i+1,-10.3,1.03,.05),pt(i+1,-42.2,1.03,.05),pt(i,-42.2,1.03,.05),S.TABLA,[.62,.6,.56],[.35,.33,.3]);dq(pt(i,-10.3,1.03,.05),pt(i+1,-10.3,1.03,.05),pt(i+1,-10.3,1,-.12),pt(i,-10.3,1,-.12),V,[.40,.38,.34])}}
    // copertinele cenușii ale magazinelor de lângă hală
    for(const i of[0,1,4,5,6,7,8])panza(u,-73.1+i*4.25,-69.6+i*4.25,-10.8,-9.3,3.85,3.05,GP);c(det,-32.6,2.95,-10.2,1.9,.05,.6,V,[.42,.03,.04]);
    // marfa scoasă pe trotuar: butoaie, găleți, cutii
    for(let i=0;i<16;i++){const s=-41.6+(i*37%11)*.42+(i>10?-16:0),d=-10.1+(i*13%7)*.12;c(det,s,.3+(i%3)*.28,d,.16+.03*(i%3),.16,.16,V,[[.75,.76,.74],[.12,.28,.55],[.16,.42,.18],[.62,.10,.08],[.7,.55,.2]][i%5],i*23)}
    // rampa și balustrada de la Las Vegas, scara, panta amanetului
    for(const y of[1.45,1.75,2.0])c(det,22.4,y,-11.95,5.6,.02,.02,V,[.72,.73,.74]);for(let i=0;i<8;i++)c(det,17+i*1.55,1.5,-11.95,.022,.5,.022,V,[.72,.73,.74]);for(let i=0;i<5;i++){c(z,29.4,(1-i*.19)/2,-11.9+i*.3,1.4,(1-i*.19)/2,.17,S.PIATRA,[.8,.78,.74]);c(z,9.9,(1-i*.19)/2,-12.9+i*.3,.8,(1-i*.19)/2,.17,S.PIATRA,[.8,.78,.74])}
    // coroanele de pe firme, bordura roșu cu alb, lămpile TAXI, semnul de staționare, panoul publicitar
    for(let i=0;i<30;i++)c(z,-8+i*1.5,.14,9.32,.74,.13,.09,S.BETON,i%2?[1.25,1.23,1.18]:[.95,.20,.16]);for(const i of[0,1,2,3,4,7,8,9,10,12,13,14,16])if(i%6!==5)c(det,-7.3+i*2.6,1.66,6.7,.2,.07,.09,V,[.95,.80,.12]);
    st(det,-22+.05,3.93,[[.035,0],[.035,3.4]],8,V,[.42,.22,.165]);st(det,38.6,8.85,[[.035,0],[.035,3.4]],8,V,[.6,.6,.6]);c(z,39.4,2.0,-10.6,.12,2,.2,V,[.10,.16,.32]);c(z,39.4,4.7,-10.6,.12,1.15,1.7,V,[.10,.16,.32]);c(z,39.4,4.7,-10.6,.14,1.02,1.56,V,[.80,.82,.83]);
    c(z,-24.6,.5,6.2,.45,.45,.45,S.BETON,[1.0,.62,.5]);c(z,37.4,.35,5.2,.9,.3,.5,S.BETON,[.9,.85,.76]);
    retea(u,z4,[-52,-8.9,37.4],-9.3);
    // casetele cu grătar de lângă taxi
    for(const [s,y] of[[18.4,2.85],[10.6,2.75]])c(z,s,y,12.2,2.15,.07,1.5,V,[.80,.81,.80],0,J)}};

// ================================================================= clădirea cu geamuri verzi, pompele funebre, magazinul de mobilă, parcarea de peste drum
const B=buc(146),GB='#a3a9af',VR='#d5dbdc',VG='#7f8f8c';
const verde=(u0,u1,y0,y1,n=3)=>[u0,u1,y0,y1,{c:'#c9cfd0',canat:n,ad:.22}];
export const brancoveanu_b={id:'brancoveanu_b',o:B.o,az:222,inloc:[7812,7813,7814],faraFirme:[],
  goleste:[B.dr(127,184,-13,-3.9),B.dr(127,163,-42,-11),B.dr(128,166,3.9,29)],
  sol:[{m:'asfalt',h:.155,p:B.dr(131,183,-8.4,-3.5)},{m:'pavele',h:.13,p:B.dr(131,183,-12,-8.4)},{m:'pavele',h:.14,p:B.dr(131,145,-24,-12)},{m:'asfalt_vechi',h:.12,p:B.dr(131,160,10.4,29)},{m:'iarba',h:.13,p:B.dr(130,166,5.6,10)}],
  linii:B.li([...sir(18,i=>[133+i*2.7,-8.2,133+i*2.7,-3.9,.11,'#d9d8d2',.165]),...sir(9,i=>[134+i*2.7,11,134+i*2.7,15.6,.1,'#cfcdc6',.14])]),
  cladiri:[
    {id:'arip',cadru:B.cad,R:[144.4,153.4,-25,-11.8],H:10.6,per:['ten',GB],acop:[],lat:{
      1:{goluri:[[1.0,8.0,.3,3.1,{c:'#b9bfc1',canat:4,vit:1}]],cutii:[[4.5,3.55,.35,4.7,.3,.4,'ten','#979da4'],[4.5,7.15,.04,2.7,.18,.06,'ten','#d7dadc'],[4.5,7.55,.05,2.6,.05,.08,'ten','#9ea4a9'],...[1.4,7.6].map(u=>[u,7.2,.1,.12,3.4,.12,'ten','#ced2d5']),...sir(7,i=>[2.2+i*.77,4.15,.14,.09,.33,.14,'ten','#d7dadc']),...sir(7,i=>[2.2+i*.77,10.75,.14,.09,.33,.14,'ten','#d7dadc']),...sir(7,i=>[2.2+i*.77,11.45,.1,.05,.3,.1,'ten','#d7dadc'])]},
      0:{goluri:[verde(.6,5.4,.3,3.1),verde(5.8,12.4,.3,3.1,4),...[4.1,7.7].flatMap(y=>[[7.6,12.0,y,y+2.5,{c:'#c9cfd0',canat:3,vit:1}],[1,5.6,y,y+2.5,{c:'#c9cfd0',canat:3,vit:1}]])],cutii:[[6.6,3.55,.6,6.8,.3,.6,'ten','#979da4'],[6.6,7.1,.45,6.8,.22,.45,'ten','#979da4']]},2:{goluri:sir(4,i=>[2+i*2.6,2.9+i*2.6]).flatMap(([a,b])=>[[a,b,4.6,5.6,{c:'#8aa0a3'}],[a,b,8,9,{c:'#8aa0a3'}]]),cutii:[[4,7,.03,.8,2.8,.04,'vop','#6f979b'],[8.4,7.8,.03,.6,2,.04,'vop','#6f979b']]}}},
    {id:'corp',cadru:B.cad,R:[140.6,153.4,-39.6,-25],H:10.8,per:['ten',GB],acop:[{t:'terasa',atic:.5,ac:'#979da4'}],lat:{1:{goluri:[.5,2.6].flatMap(u=>[4.1,7.7].map(y=>[u,u+1.8,y,y+2.5,{c:'#dfe2e2',canat:2,sus:.8}])).concat([[.5,4.4,.3,3.1,{c:'#b9bfc1',canat:3,vit:1}]]),cutii:[[2.4,3.55,.6,2.5,.3,.6,'ten','#979da4'],[2.4,7.1,.5,2.5,.22,.5,'ten','#979da4']]},0:{goluri:sir(4,i=>1+i*3.5).flatMap(u=>[.4,4.1,7.7].map(y=>[u,u+2.6,y,y+2.5,{c:'#c9cfd0',canat:3,vit:1}]))}}},
    // cutia de sticlă albicioasă de pe acoperiș
    {id:'sticla',cadru:B.cad,sus:1,y0:10.8,R:[142.6,152.4,-38,-27],H:14.6,per:['vop','#b9cdd1'],acop:[{t:'terasa'}],lat:Object.fromEntries([0,1,2,3].map(i=>[i,{cutii:[...sir(9,k=>[.15+k*1.2,12.7,.012,.02,1.9,.015,'vop','#e4e9ea']),...sir(4,k=>[4.9,11.2+k*.95,.012,4.9,.02,.015,'vop','#e4e9ea'])]}]))},
    // pompele funebre și corpul lipit
    {id:'funerare',cadru:B.cad,R:[153.5,161.5,-22,-11.4],H:3.9,per:['ten','#e2dfd8'],acop:[{t:'terasa'}],lat:{1:{goluri:[[.5,2.4,.1,2.4,{c:'#d9dbdb',canat:2,sem:.1},'u'],[2.9,6.8,.6,2.4,{c:'#d9dbdb',canat:3,vit:1}]],cutii:[[4,3.45,.05,4,.42,.06,'ten','#8c6a52'],[4,3.92,.25,4.1,.04,.35,'vop','#4a4038']],aer:[[7.2,3.1]]}}},
    {id:'vento',cadru:B.cad,R:[161.6,181.4,-33,-11.4],H:11.8,per:['ten','#a9b2bb'],acop:[{t:'terasa',atic:.2,am:'vop',ac:'#8f99a3'}],lat:{1:{goluri:[[1.2,9.2,4.9,6.9,{c:'#6c8198',canat:6,vit:1}],[1.2,9.2,8.3,10.3,{c:'#6c8198',canat:6,vit:1}],[10.6,18.8,4.9,6.9,{c:'#6c8198',canat:6,vit:1}],[10.6,18.8,8.3,10.3,{c:'#6c8198',canat:6,vit:1}],[.8,3.4,.1,2.9,{c:'#dfe1e2',canat:3,geam:0},'u'],[4.2,9.6,.3,2.9,{c:'#c9cdd0',canat:4,vit:1}],[10.4,12,.1,2.9,{c:'#c9cdd0',canat:2},'u'],[12.6,18.8,.3,2.9,{c:'#c9cdd0',canat:5,vit:1}]],cutii:[[9.9,3.6,.12,9.7,.5,.14,'vop','#e4e6e7'],[9.9,7.6,.02,9.9,.02,.02,'vop','#8791a0']]},0:{goluri:[[3,4,5,6.4,{c:'#6c8198'}]],cutii:[...sir(9,i=>[2.2+i*2.2,7.7,.015,.015,4,.012,'vop','#8b949e']),[1.4,4.2,.6,1.3,.06,.6,'bet','#a8adb1']]}}}],
  ziduri:[],
  firme:[{pe:['arip',1,4.5,5.65,.03],w:5.2,h:2.6,d:'medalion'},{pe:['arip',1,4.5,9.2,.03],w:5.2,h:2.6,d:'medalion'},{pe:['funerare',1,2.4,3.0,.14],w:4.4,h:.85,d:'funerare'},{pe:['vento',1,5.6,3.18,.28],w:7.6,h:.85,d:'vento'},{pe:['vento',1,15,3.18,.28],w:6,h:.85,d:'text',arg:scr('CANAPELE · DORMITOARE','#5a6470','#e4e6e7',.36)},{pe:['corp',0,7,3.2,.3],w:4.4,h:.7,d:'text',arg:scr('DE VÂNZARE / DE ÎNCHIRIAT','#c23a2a','#ece6d2',.34)},
    {pct:[[142.2-146,-8.9],[143.2-146,-8.9]],w:1,h:2,y:1.5,d:'text',arg:scr('ÎNCHIRIEZ','#c0392b','#f0eeea',.13)}],
  garduri:[{cadru:B.cad,p:[[132.5,-23],[132.5,-9.1],[153.2,-9.1]],t:'mesh',h:2.0,c:'#2c5a45'}],
  pomi:B.mu([[4,137.6,7.6,85],[0,142.6,7.8,72],[0,147.4,7.4,85],[4,152,8,78],[2,161,9,85],[2,165,12,95],[0,157.6,7.6,60],[0,139,-16.4,40],[0,131.4,24.6,110]]),
  obiecte:B.mu([...sir(17,i=>[['suv','sedan','hatch','break_','logan','duba','clio'][i*3%7],134.4+i*2.7,-6.1,(i*5%7<4?88:-92),1,.12,['#17181a','#23262b','#9aa0a6','#1c2740','#e8e9e9','#5d6468'][(i*5)%6]]).filter((_,i)=>i%6!==4),
    ...sir(9,i=>[['sedan','suv','logan','hatch','break_'][i*2%5],135.4+i*2.7,13.3,(i%3?90:-88),1,.12,['#23262b','#1f3f7d','#e6e7e7','#8d2328','#17181a'][(i*3)%5]]).filter((_,i)=>i!==4),...sir(6,i=>[['suv','hatch','sedan'][i%3],137+i*3.4,24.8,(i%2?90:-88),1,.12,['#17181a','#c9ccce','#23365f'][(i*2)%3]])]),
  anume(z4){const {z,det}=z4,u=unelte(z4,B.m),{c,p3,dq,st}=u,GR=[.38,.41,.44],VD=[.035,.30,.26],VC=[.10,.46,.43];
    // fațada dinspre stradă: panourile verzi cu medalionul alb, pe două niveluri
    for(const e of[-2.62,-1.3,1.3,2.62])for(const y of[5.65,9.2])c(det,148.9+e,y,-11.66,.06,1.35,.06,V,[.75,.78,.78]);
    // acoperișul în două ape, cu streșini late și fronton spre stradă
    {const m=148.9,p=3.9/4.5,X=5.7,Y=x=>14.5-Math.abs(x)*p,D0=-10.5,D1=-25.8,TI=[.13,.075,.055],AB=[.62,.64,.65];for(const e of[-1,1]){const q=(x,d,h=0)=>p3(m+e*x,d,Y(x)+h);dq(q(X,D0),q(0,D0),q(0,D1),q(X,D1),V,AB,AB);dq(q(X,D0,.3),q(0,D0,.3),q(0,D1,.3),q(X,D1,.3),S.TABLA,TI);dq(q(X,D0),q(0,D0),q(0,D0,.3),q(X,D0,.3),V,AB,AB);dq(q(X,D0),q(X,D1),q(X,D1,.3),q(X,D0,.3),V,AB,AB)}
      for(const d of[-11.8,-25]){const A=p3(144.4,d,10.55),B=p3(153.4,d,10.55),C=p3(m,d,14.5);z.tri(A,B,C,T,[.55,.57,.59],[0,0],[9,0],[4.5,4]);z.tri(B,A,C,T,[.55,.57,.59],[0,0],[9,0],[4.5,4])}}
    // tenta verde peste geamurile laturii și ale corpului din spate
    for(const [d0,d1] of[[-24.2,-19.8],[-18,-13]])for(const y of[4.1,7.7]){c(z,144.28,y+1.25,(d0+d1)/2,.03,1.22,(d1-d0)/2,V,VD);for(let i=0;i<=4;i++)c(det,144.24,y+1.25,d0+(d1-d0)*i/4,.04,1.25,.035,V,[.72,.75,.75]);for(const h of[.02,.85,2.48])c(det,144.24,y+h,(d0+d1)/2,.04,.035,(d1-d0)/2,V,[.72,.75,.75])}
    // pavilionul în opt laturi din stânga, cu brâie late cenușii și geam verde între ele
    {const cs=138.2,cd=-23.6,R=3.5,P=(i,r,y)=>{const a=(i+.5)/8*6.2832;return p3(cs+Math.cos(a)*r,cd+Math.sin(a)*r,y)};for(let i=0;i<8;i++){for(const [r,y0,y1,L,k] of[[R-.8,.1,3.1,V,[.07,.09,.09]],[R,3.1,4.6,T,GR],[R-.5,4.6,6.9,V,VD],[R,6.9,8.6,T,GR]])dq(P(i,r,y0),P(i+1,r,y0),P(i+1,r,y1),P(i,r,y1),L,k);for(const [y,k] of[[3.1,.55],[4.6,.9],[6.9,.55],[8.6,.8]]){const O_=p3(cs,cd,y),A=P(i,R,y),C=P(i+1,R,y);z.tri(O_,A,C,T,GR.map(v=>v*k),[0,0],[1,0],[0,1]);z.tri(O_,C,A,T,GR.map(v=>v*k),[0,0],[1,0],[0,1])}
      const e=P(i,R-.75,0);z.cutie(e.x,1.6,e.z,0,.14,1.6,.14,T,GR);const f=P(i,R-.47,0);det.cutie(f.x,5.75,f.z,0,.05,1.15,.05,V,[.7,.73,.73])}}
    // gardul de plasă verde din față: sârmele
    for(const [a,b,d] of[[132.5,153.2,-9.1]])for(let i=0;i<9;i++)c(det,(a+b)/2,.22+i*.22,d,(b-a)/2,.008,.008,V,[.05,.17,.12]);for(let s=132.6;s<153.2;s+=.16)c(det,s,1.05,-9.1,.006,.95,.006,V,[.05,.17,.12]);for(let i=0;i<9;i++)c(det,132.5,.22+i*.22,-16,.008,.008,6.9,V,[.05,.17,.12]);
    // lămpile cu globuri din curte
    for(const [s,d] of[[142,-12.6],[134.6,-14]]){st(det,s,d,[[.05,0],[.04,3.2]],8,V,[.08,.09,.09]);for(const e of[-.28,.28])st(det,s+e,d,[[.02,3.1],[.16,3.25],[.16,3.4],[0,3.52]],10,V,[.92,.92,.88])}
    retea(u,z4,[127.5,151,180],-9.6);
    // peste drum: zidul scund de beton cu plasă albă, bara roșie ruginită, zidul din plăci
    c(z,145.5,.45,10.2,15,.42,.12,S.BETON,[.95,.92,.85]);for(let i=0;i<13;i++){const s=131.7+i*2.36;c(det,s+1.18,1.75,10.2,1.12,.025,.025,V,[.86,.87,.86]);c(det,s+1.18,1.0,10.2,1.12,.025,.025,V,[.86,.87,.86]);for(let k=0;k<9;k++)c(det,s+.1+k*.27,1.38,10.2,.008,.36,.008,V,[.80,.81,.80]);c(det,s,1.4,10.2,.035,.55,.035,V,[.80,.81,.80])}
    for(const y of[.45,.8])c(det,142.8,y,5.4,11.6,.03,.03,V,[.42,.13,.09]);for(let i=0;i<9;i++)c(det,131.4+i*2.9,.42,5.4,.035,.42,.035,V,[.42,.13,.09]);
    for(let i=0;i<8;i++)c(z,130.4,1.1,11.6+i*2.2,.06,1.1,1.07,S.BETON,[.72,.66,.56]);for(let i=0;i<9;i++)c(z,130.4,1.15,10.5+i*2.2,.1,1.2,.08,S.BETON,[.85,.80,.70])}};

// ================================================================= parterele comerciale de lângă pietonală
const C_=buc(-122);
export const brancoveanu_c={id:'brancoveanu_c',o:C_.o,az:222,inloc:[],faraFirme:[],goleste:[C_.dr(-146,-105,3.4,11)],
  sol:[{m:'pavele',c:'#a8756a',h:.14,p:C_.dr(-146,-106,5.4,10.4)}],
  cladiri:[
    // blocul scund, P+4, lipit de turn: ferestre inegale pe tencuiala pătată
    {id:'scund',cadru:C_.cad,R:[-143.4,-124.4,11.1,28],H:16.2,per:['ten','#cdc1a6'],acop:[{t:'terasa',atic:.45,am:'tab',ac:'#5a4f45'}],lat:{3:{goluri:[0,1,2,3].flatMap(f=>{const y=5.0+f*2.78;return[[1,3.6],[5.2,6.4],[8,10.3],[11.9,13.1],[14.5,15.5]].map(([a,b],i)=>[a,b,y,y+1.35,{c:(f+i)%5===2?'#5b4032':'#e6e8e8',canat:i%2?2:3}])}),aer:[[4.6,8.2],[4.6,11],[4.7,13.6],[13.6,5.2],[13.7,13.5],[15.9,11]],cutii:[0,1,2,3].map(f=>[8.6,4.55+f*2.78,.012,8.6,.03,.012,'bet','#a99d86'])},
      0:{goluri:[0,1,2,3].flatMap(f=>[[3.4,5.2],[7,8.2],[10.5,12.8]].map(([a,b])=>[a,b,5+f*2.78,6.35+f*2.78,{c:'#e6e8e8',canat:2}]))}}},
    // Fast Food Dominic, măcelăria cu copertina Tuborg, bucătăria cenușie, „La Tene”; u merge dinspre pietonală înapoi
    {id:'vest',cadru:C_.cad,R:[-143.8,-107.2,9.2,11],H:4.0,per:['ten','#dcd6c9'],acop:[{t:'terasa'}],lat:{3:{goluri:[[.6,2.6,1,3.3,{c:AL,canat:2,vit:1}],[3.2,4.4,.9,3.2,{c:AL,canat:1},'u'],[6,9.4,1.1,3.0,{c:'#2a2c30',canat:3,vit:1}],[9.8,11.4,.5,3.0,{c:'#2a2c30',canat:2,sem:.2},'u'],[11.8,15.4,1.1,3.0,{c:'#2a2c30',canat:3,vit:1}],[21.2,22.8,.9,3.1,{c:'#7a4526',canat:2,sus:.6},'u'],[28.6,30.2,1.1,3.3,{c:'#e6e8e8',canat:2,vit:1}],[30.4,31.4,.9,3.3,{c:'#e6e8e8',canat:1,sus:.7},'u'],[32.4,34.2,1.2,3.0,{c:'#5b6064',canat:2,vit:1}],[34.5,36.2,1.2,3.0,{c:'#5b6064',canat:2,vit:1}]],
      cutii:[[10.6,4.7,.3,6.1,1.0,.32,'vop','#1b2a40'],[16.9,2.1,.05,.5,1.9,.07,'vop','#dcb53a'],[17,4.7,.31,.35,1.0,.33,'vop','#2f63ad'],[29.9,2.1,.12,1.8,2.1,.14,'ten','#8d9093'],[34.3,3.45,.1,1.9,.4,.12,'vop','#1d1f20'],[34.3,.75,.06,1.9,.4,.08,'ten','#8d9093'],[18.6,.35,.05,18.4,.35,.06,'bet','#a59d8f']].filter(q=>q[0]!==29.9),aer:[[26.6,.5],[33.2,4.1]]}}},
    // partea cealaltă: salonul roșu, scara blocului cu cărămidă, fast-foodul alb, cheile, Debites
    {id:'est',cadru:C_.cad,R:[-137.2,-104.6,-12,-9.9],H:3.7,per:['ten','#d9d3c8'],acop:[{t:'terasa'}],lat:{1:{goluri:[[.3,1.2,.1,2.7,{c:AL,canat:1},'u'],[3.4,5.2,.1,2.6,{c:'#ece9e2',canat:2,sus:.5},'u'],[6.4,9,1,2.9,{c:'#26282b',canat:3,vit:1}],[9.4,10.3,.6,2.8,{c:'#7a2a24',canat:1,geam:0},'u'],[10.8,13.6,1.1,2.9,{c:'#ece9e2',canat:3,vit:1}],[14,15.2,.6,2.8,{c:'#7a2a24',canat:1},'u'],[15.6,17.6,1.1,2.9,{c:'#ece9e2',canat:2,vit:1}],[18.2,19.2,.3,2.8,{c:AL,canat:1},'u'],[21.4,24.6,.4,2.8,{c:'#d9dcdc',canat:3,vit:1}],[25,26.2,.2,2.8,{c:AL,canat:1},'u'],[27,31.8,.4,2.8,{c:'#d9dcdc',canat:4,vit:1}]],
      cutii:[[1.6,1.85,.05,1.5,1.85,.03,'vop','#a5333a'],[3.1,1.85,.12,.18,1.85,.14,'car','#9b4a38'],[5.6,1.85,.12,.3,1.85,.14,'car','#9b4a38'],[8.1,1.85,.05,2.2,1.85,.03,'ten','#ece9e3'],[7.6,.62,.1,1.6,.34,.08,'vop','#1a1a1b'],[14,3.3,.1,3.8,.35,.12,'vop','#c2323a'],[19.8,1.85,.06,.9,1.85,.05,'vop','#2b57a8']].filter(q=>q[2]!==.05||q[0]<8&&0),aer:[[6.3,2.95]]}}}],
  firme:[{pct:C_.dr(-126,-134,7.06,7.06).slice(0,2),w:7,h:.26,y:2.79,d:'text',arg:scr('TUBORG · OPEN FOR MORE','#e8efe9','#1f7a55',.62)},{pe:['vest',3,9.4,3.78,.63],w:6,h:1.8,d:'dominic'},{pe:['vest',3,15.2,3.8,.64],w:2.4,h:1.8,d:'pepsi'},{pe:['vest',3,19.2,1.2,.05],w:3.4,h:1.9,d:'carne'},{pe:['vest',3,25.2,1.2,.05],w:4.2,h:1.9,d:'carne'},{pe:['vest',3,34.3,3.08,.24],w:3.6,h:.72,d:'text',arg:scr('LA TENE','#e9e4da','#1d1f20')},
    {pe:['est',1,1.9,1.2,.05],w:2.3,h:1.4,d:'text',arg:scr('SALON','#5b3a3a','#dcbfae',.3)},{pe:['est',1,7.7,.32,.2],w:3,h:.62,d:'text',arg:scr('Fast Food Dominic','#d9b56a','#171718',.42)},{pe:['est',1,11.6,3.0,.24],w:3.2,h:.62,d:'text',arg:scr('FLORĂRIE','#f6eeee','#c2323a')},{pe:['est',1,16,3.0,.24],w:3.4,h:.62,d:'text',arg:scr('COPIAT CHEI','#f6eeee','#c2323a')},{pe:['est',1,22.6,2.9,.06],w:4.6,h:.75,d:'text',arg:scr('REPARAȚII TELEFOANE','#f3f1ec','#2b57a8',.36)},{pe:['est',1,29.4,2.9,.06],w:4.6,h:.75,d:'text',arg:scr('ACCESORII GSM','#f6eeee','#c8262c',.45)}],
  pomi:[],linii:[],garduri:[],ziduri:[],obiecte:C_.mu([['suv',-126.4,4.6,2,1,.12,'#17181a'],['sedan',-139.4,4.5,181,1,.12,'#101216'],['sedan',-120.6,4.6,0,1,.12,'#e8e9e9'],['hatch',-114.9,4.6,1,1,.12,'#23262b'],['break_',-109.2,4.6,180,1,.12,'#c9ccce']]),
  anume(z4){const {z,det}=z4,u=unelte(z4,C_.m),{c,st}=u,V1=[.02,.30,.18];
    // copertina verde, copertina neagră cu dungi, scările cu covor verde
    panza(u,-136.2,-124.4,9.15,7.1,4.0,3.05,[.055,.40,.26]);panza(u,-124.2,-111.8,9.15,7.7,3.55,3.05,[.03,.03,.035]);
    for(const [s,w] of[[-129.2,1.5],[-141.7,1.3]])for(let i=0;i<5;i++){c(z,s,(.88-i*.17)/2,8.9-i*.3,w,(.88-i*.17)/2,.17,S.PIATRA,[.66,.63,.58]);c(det,s,.88-i*.17+.012,8.9-i*.3,w*.55,.012,.17,V,V1);c(det,s,(.88-i*.17)/2,8.72-i*.3,w*.55,(.88-i*.17)/2,.012,V,V1)}
    for(const e of[-1.4,1.4])c(det,-129.2+e,1.35,8.2,.02,.02,.9,V,[.7,.7,.7]);for(const [s,k] of[[-138.4,[.04,.16,.55]],[-139.3,[.05,.05,.055]]])c(z,s,.55,7.9,.25,.5,.25,V,k);
    // balcoanele în opt laturi din colț: parapet de beton și geamuri, jos unul deschis
    for(let f=0;f<4;f++){const y=4.2+f*2.78,s=-142.6,d=11.5,B=[.70,.64,.52];st(z,s,d,[[1.2,y],[2.25,y+.12],[2.25,y+1.25],[2.1,y+1.25]],8,T,B);if(f){st(z,s,d,[[2.12,y+1.25],[2.12,y+2.6]],8,V,[.12,.15,.17]);for(let k=0;k<8;k++){const a=k/8*6.2832;c(det,s+Math.cos(a)*2.13,y+1.92,d+Math.sin(a)*2.13,.05,.68,.05,V,[.8,.81,.8])}}else st(z,s,d,[[2.1,y+.2],[0,y+.2]],8,S.BETON,[.7,.68,.62])}st(z,-142.6,11.5,[[2.2,15.1],[2.5,15.2],[0,16.1]],8,S.TABLA,[.30,.27,.24]);
    c(z,-146.6,.5,6.2,.95,.48,.7,S.BETON,[.85,.42,.34]);c(z,-146.6,.98,6.2,.8,.02,.55,S.BETON,[.4,.3,.2]);
    // roata de reclamă rotundă și scările de pe partea cealaltă
    for(const s of[-122.6,-128])for(let i=0;i<4;i++)c(z,s,(.6-i*.14)/2,-9.6+i*.3,1.1,(.6-i*.14)/2,.17,S.PIATRA,[.72,.68,.62]);st(det,-129.6,-9.4,[[.0,2.7],[.42,2.75],[.42,2.85],[0,2.9]],14,V,[.8,.8,.8]);
    c(z,-110.4,1.6,5.6,.05,1.55,.75,V,[.10,.07,.20])}};
