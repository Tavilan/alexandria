// Fața spitalului: stația de taxi, chioșcul cu țiglă, gardurile și pomii de pe strada Libertății, pavilioanele de la Dunării.
// Cadrul privește spre nord: s = nord, d = est. Coordonatele se dau în metrii hărții, prin M.
import {S} from '../materiale.js';import '../spital.js';import '../desene_spital.js';import {sectiuni} from '../blocuri_fisa.js';
const O=[-1229,-1090],M=(x,z)=>[O[1]-z,x-O[0]],L=P=>P.map(p=>M(...p)),NEGRU={panou:'fier',arg:{sulite:1,volute:0,c:'#141517',pas:.14},h:1.9,pas:2.3};
const TX=[[-1262.5,-1084.6,12,'#f1f1ee'],[-1255.6,-1088.6,-4,'#f1f1ee'],[-1250.4,-1088.4,-6,'#17181a'],[-1247.3,-1088.2,-5,'#d3dc2a'],[-1244.2,-1088.0,-7,'#f0b21c'],[-1240.4,-1087.6,-4,'#5b5a58']];
// curtea de urgențe: gardul de beton de la Dunării, punctul dat prin t, în lungul lui, și n, spre stradă
const D0=[-1285.3,-1107.9],G=(t,n=0)=>[D0[0]+.764*t-.645*n,D0[1]+.645*t+.764*n],UPU=[...M(-1285.2,-1113.7),10.3],LUV=(u0,u1,y0,y1)=>[...Array(Math.round((y1-y0)/.16))].map((_,i)=>[(u0+u1)/2,y0+.08+i*.16,.03,(u1-u0)/2,.045,.035,'vop','#4a4e52']),NEG='#101214';
// mașinile de pe partea dinspre blocuri, parcate cu spatele la stradă
const zc=x=>-1069.3+(x+1188)*.065,RIND=[...Array(25)].map((_,i)=>[-1201+i*2.72,['logan','hatch','suv','sedan','logan','clio','break_','matiz','suv','sedan'][(i*7+i%3)%10],['#c9ccce','#e9eaea','#2b2e33','#8a8f94','#5d2026','#e9eaea','#3a4a63','#b9bcbe','#17181a','#7c776c'][(i*3)%10]]).filter((_,i)=>i%9!==5);
// blocul dintre Libertății și Dunării: fiecare și-a zugrăvit bucata lui, de la portocaliu la beton gol
const PIE='#dfc6aa',POR='#c98048',BTN='#a9a69c',CRE='#d8c39a',ROZ='#d8ab94',GLB='#d6b878',MOD=[['geam',3.1,{c:PIE}],['log',3.4,{c:POR,par:POR}],['log',3.4,{c:BTN,par:BTN}],['geam',2.7,{c:BTN}],['geam',2.9,{c:ROZ}],['ing',2.3,{c:ROZ}],['geam',2.7,{c:ROZ}],['log',3.4,{c:POR,par:POR}],['log',3.4,{c:BTN,par:BTN}],['geam',2.9,{c:CRE}],['geam',3.1,{c:BTN}],['log',3.4,{c:CRE,par:CRE}],['geam',2.9,{c:GLB}],['ing',2.3,{c:BTN}],['geam',2.7,{c:PIE}]],BLOC={c:CRE,fl:5,y0:1.1,streasina:'#4b3b35'};
const bucati=(w,k)=>{const L=[];let a=0;for(let i=k;a<w-1.5;i++){const e=MOD[i%MOD.length];L.push(e);a+=e[1]}return w<5?[['zid',w,{c:PIE}]]:w<16?[['ing',w/3,{c:PIE}],['log',w/3,{c:POR,par:POR}],['geam',w/3,{c:PIE}]]:L},fatadaBloc=k=>(z,det,K,H,sm)=>sectiuni(bucati(K.w,k),BLOC)(z,det,K,H,sm);
export const spital={id:'spital',o:O,az:0,laturi:{3497:Object.fromEntries([...Array(14)].map((_,k)=>[k,fatadaBloc(k===7?0:k*4+3)]))},
  harta(D){D.b[3497][6]=0;D.b[3497][7]=0},faraFirme:['VIS Nail Academy','Hey Doner','Dr.Max','Casa Pariurilor'],
  goleste:[L([[-1277,-1097],[-1277,-1087],[-1262,-1083.6],[-1236,-1084.6],[-1168.5,-1082],[-1168.5,-1093.7]]),L([[-1262,-1077.5],[-1208,-1074],[-1206,-1036],[-1216,-1034],[-1238,-1052]]),L([[-1207,-1073.4],[-1100,-1066.6],[-1100,-1058],[-1207,-1060]]),L([G(12,1.6),G(-36,1.6),[-1304,-1152],[-1266,-1152],[-1266,-1127],[-1273.5,-1124.5],[-1273,-1103]])],
  sol:[{m:'asfalt_vechi',h:.14,p:L([[-1272,-1086.4],[-1266,-1084.9],[-1238,-1083.9],[-1238,-1092.2],[-1257.4,-1092.4],[-1257.4,-1089],[-1270.4,-1089],[-1272,-1090]])},
    {m:'iarba',h:.15,bord:'#b8b2a6',p:L([[-1237.6,-1085.9],[-1172,-1082.3],[-1172,-1092.8],[-1237.6,-1096]])},{m:'pavele',h:.145,p:L([[-1243.4,-1064.5],[-1235,-1056.2],[-1229.5,-1068.5],[-1236,-1070.5]])},{m:'asfalt_vechi',h:.08,p:L([[-1206,-1073.2],[-1130,-1068.3],[-1130,-1062.6],[-1206,-1067.4]])},{m:'pamant',c:'#a5936c',h:.06,p:L([[-1206,-1067.4],[-1130,-1062.6],[-1130,-1058],[-1206,-1060]])},{m:'asfalt_vechi',h:.1,p:L([G(9,-.5),G(-20,-.5),[-1297,-1146],[-1266,-1146],[-1266,-1127],[-1273.5,-1124.5],[-1273,-1103]])}],
  linii:TX.slice(1).map(([x])=>{const a=M(x+1.55,-1086.6),b=M(x+1.55,-1091.6);return[...a,...b,.1,'#cfccc2',.15]}).concat([...Array(26)].map((_,i)=>{const x=-1202.4+i*2.72;return[...M(x+.5,zc(x)-2.5),...M(x-.5,zc(x)+2.5),.1,'#cfccc2',.09]})),
  cladiri:[
    {id:'chiosc',cadru:[...M(-1270.2,-1089.2),0],R:[0,4.6,0,12.6],H:2.95,per:['ten','#ecebe6'],soclu:[.35,'#8f8a82'],acop:[{t:'2',ax:'d',mat:'tig',c:'#7a3a2c',h:1.45,ov:.7,pazie:'#e6e4de',timpan:'#ecebe6'}],
      lat:{0:{goluri:[[1.2,2.5,1,2.3,{c:'#1c1d1f',canat:1}],[4.6,7.4,1.0,2.35,{c:'#2a1c14',canat:3,vit:1}],[9.4,10.6,.1,2.3,{c:'#e6e6e2',canat:1},'u']],cutii:[[6,.95,.25,1.7,.05,.25,'vop','#d8d6d0'],[12.4,1.5,.08,.05,1.4,.05,'vop','#7a3126']]},3:{goluri:[[1.4,2.9,1,2.3,{c:'#1c1d1f',canat:1}]]}}},
    // urgențele: cutie albă din panouri, cu obloane negre, copertină neagră și scara de pisică
    {id:'upu',cadru:UPU,R:[0,29,0,8.6],H:9.5,per:['ten','#e9ebeb'],soclu:[.5,'#8f9294'],acop:[{t:'terasa',atic:.5,ac:'#dfe2e2'}],lat:{
      0:{cutii:[[2.7,6.4,.0,1.95,.75,.03,'vop',NEG],...LUV(.8,4.6,5.7,7.1),[6.9,5,.0,.5,4.2,.04,'vop',NEG],[8.35,5,.0,.22,4.2,.04,'vop',NEG],[5.4,6.2,.5,.03,5.4,.03,'vop','#c9cccd'],[6.0,6.2,.5,.03,5.4,.03,'vop','#c9cccd'],...[...Array(22)].map((_,i)=>[5.7,1+i*.48,.5,.3,.015,.02,'vop','#c9cccd'])]},
      3:{cutii:[[26.7,6.6,0,1.65,.65,.03,'vop',NEG],...LUV(25.1,28.3,5.95,7.25),[20.8,6.6,0,3.1,.65,.03,'vop',NEG],...LUV(17.7,23.9,5.95,7.25),[11,6.9,0,.5,.35,.03,'vop',NEG],[7.5,6.9,0,.5,.35,.03,'vop',NEG],[4,5.2,0,1.2,1,.03,'vop',NEG],[16,4.5,1.7,3.1,.55,1.7,'vop','#24272a'],[13.1,2.1,1.7,.18,2.1,1.6,'vop','#33373a'],[18.9,2.1,3.1,.18,2.1,.2,'vop','#33373a'],[16,1.9,.02,2.2,1.6,.04,'vop',NEG]]},
      1:{cutii:[[8,6.4,0,2,.7,.03,'vop',NEG]]}}},
    {id:'acces',cadru:[...M(-1276.2,-1109.5),0],R:[0,13,0,4.6],H:3.3,per:['ten','#d6c6a4'],soclu:[.4,'#9a958a'],acop:[{t:'terasa',atic:.2,ac:'#cfc4ab'}],lat:{0:{goluri:[[1.2,3.4,.1,2.4,{c:'#e6e6e2',canat:2},'u']],cutii:[[2.3,2.9,1,2.2,.12,1,'vop','#2a2d30']]},3:{goluri:[[2,3.4,1,2.2],[5.6,7,1,2.2],[9.4,10.8,1,2.2]]}}},
    {id:'doner',cadru:[...M(-1242.5,-1063),39],R:[0,6.4,0,7.7],H:2.75,per:['vop','#c9982c'],soclu:[.5,'#3a3b3d'],acop:[{t:'terasa'}],
      lat:{0:{goluri:[[.25,2.6,.55,2.6,{c:'#c9982c',canat:2,vit:1}],[2.8,5.1,.55,2.6,{c:'#c9982c',canat:2,vit:1}],[5.3,7.45,.55,2.6,{c:'#c9982c',canat:2,vit:1}]]},1:{goluri:[[.25,3,.55,2.6,{c:'#c9982c',canat:2,vit:1}],[3.3,4.5,.1,2.5,{c:'#2a2b2d',canat:1},'u']]},3:{goluri:[[.3,3,.55,2.6,{c:'#c9982c',canat:2,vit:1}],[3.3,6.1,.55,2.6,{c:'#c9982c',canat:2,vit:1}]]}}}],
  garduri:[{p:L([G(-35),G(4.2)]),t:'fara'},{p:L([G(-35),[-1303,-1150]]),t:'scanduri',c:'#5a4636',h:1.8,sem:7},{...NEGRU,arg:{...NEGRU.arg,c:'#8b8f92'},p:L([G(4.2),G(11)])},{...NEGRU,p:L([[-1128,-1066.4],[-1101,-1064.6]]),soclu:[.5,'#9a968c','bet'],stalpi:[.2,2.2,'#a9a59a']},{...NEGRU,p:L([[-1257.4,-1092.6],[-1238,-1092.4]])},{...NEGRU,p:L([[-1237.8,-1090.6],[-1172.4,-1087.4]]),soclu:[.3,'#a9a49a','bet']},
    {...NEGRU,p:L([[-1172.4,-1087.4],[-1171.6,-1083.6]])},
    {p:L([[-1160.5,-1083.4],[-1097,-1079.9]]),t:'scanduri',c:'#6e3a26',h:1.75,soclu:[.45,'#dedbd3','bet'],stalpi:[.2,2.05,'#eceae4'],pas:2.7,sem:4}],
  // [specie, s, d, mărime %]: 2 brad, 3 plop, 6 prun roșu, 12 arțar, 0 tei
  pomi:[[8,-1296.6,-1125.5,215],[3,-1289,-1144,95],[0,-1276,-1101,40],[3,-1246.5,-1093.4,120],[3,-1242.8,-1093.3,105],[12,-1236,-1088.6,85],[0,-1231.5,-1092.6,95],[2,-1226,-1092.2,75],[6,-1217.6,-1088.4,95],[0,-1212.5,-1091.4,90],[2,-1206.4,-1091.2,110],[12,-1201,-1088,95],[6,-1196.5,-1090.6,80],[3,-1191.8,-1090.6,125],[3,-1188.6,-1090.3,110],[2,-1184.4,-1090.1,85],[0,-1179.4,-1086,75],[4,-1175.4,-1089.4,90]].map(([t,x,z,k])=>[t,...M(x,z),k]),
  obiecte:[...RIND.map(([x,t,c],i)=>[t,...M(x+1.36,zc(x)+.1),(i*5%7<4?0:180)+8,1,.08,c]),['duba',...M(-1280,-1109),-40,1,.1,'#ecedec'],['duba',...M(-1274.5,-1104),20,1,.1,'#e9eaea'],...TX.map(([x,z,u,c])=>['logan',...M(x,z),u+180,1,.14,c]),['cos_v',...M(-1239.4,-1091.4),0,1,.14]],
  firme:[...TX.slice(1,5).map(([x])=>({d:'taxi',pct:L([[x-1.05,-1085.9],[x+1.05,-1085.9]]),w:2.1,h:.75,y:.158,inc:-Math.PI/2})),
    {pe:['chiosc',0,6,1.05,.02],w:2.6,h:1.25,d:'patiserie'},{pe:['doner',0,2.6,2.98,.5],w:4.0,h:.8,d:'hey_doner'},{pe:['doner',1,3.4,3.0,.5],w:3.0,h:.62,d:'hey_doner'},{pe:['doner',0,6.7,2.8,.62],w:1.25,h:1.25,d:'hey_sigla'},
    {pct:L([[-1233.6,-1051.7],[-1230.6,-1050.5]]),h:.62,y:2.68,d:'dr_max'},{pct:L([[-1226.5,-1047.25],[-1222.9,-1045.85]]),h:.95,y:3.35,d:'casa_pariurilor'},
    {pct:L([[-1227.9,-1049.5],[-1226.4,-1048.9]]),h:1.95,y:.6,d:'sport',arg:{c:'#7d1622'}},{pct:L([[-1224.0,-1047.95],[-1220.0,-1046.4]]),h:1.95,y:.6,d:'sport',arg:{c:'#8fae1c'}},
    {pct:L([[-1218.2,-1098.0],[-1210.0,-1097.4]]),h:.42,y:3.05,d:'spital_poarta'}],
  anume({z,det,K}){const V=S.VOPSEA;
    // gardul de beton al curții de urgențe: plăci între stâlpi, pătate, și băncile roșii din fața lui
    {const a=Math.atan2(-.645,.764);for(let i=0;i<15;i++){const [x,q]=G(-35+(i+.5)*2.613),[X,Q]=G(-35+i*2.613),k=.86+((i*7)%5)*.07;z.cutie(x,.82,q,a,1.31,.82,.05,S.BETON,[1.12*k,1.0*k,.80*k]);z.cutie(x,1.68,q,a,1.31,.05,.09,S.BETON,[.95*k,.88*k,.74*k]);z.cutie(X,.92,Q,a,.09,.92,.1,S.BETON,[1.05,.98,.84]);for(const y of[.55,1.1])det.cutie(x,y,q,a,1.3,.012,.055,S.BETON,[.5,.47,.4])}
      for(const t of[-10.5,-29.5]){const [x,q]=G(t,1);for(let e=0;e<4;e++){const [u,v]=G(t,.85+e*.12);det.cutie(u,.46,v,a,.95,.02,.045,V,[.42,.035,.03]);const [b,c]=G(t,.72);if(e<3)det.cutie(b,.58+e*.13,c,a,.95,.045,.02,V,[.42,.035,.03])}for(const e of[-.7,.7]){const [u,v]=G(t+e,1);z.cutie(u,.23,v,a,.03,.23,.24,V,[.06,.06,.065])}}}
    // stâlpișorii galbeni de pe trotuarul blocului
    for(let i=0;i<22;i++){const t=i/21,x=-1241.8-13.4*t-1.6*Math.sin(t*3.14),q=-1029.6-14.8*t;z.strung(x,q,[[.045,.12],[.045,.85],[0,.9]],6,V,[.80,.42,.03])}
    // stâlpii porticului de la chioșc
    for(const d of[.1,4.4]){const [x,q]=K.la(M(-1270.2,-1089.2)[0]-1.2,M(-1270.2,-1089.2)[1]+d);z.cutie(x,1.45,q,0,.13,1.45,.13,V,[.05,.05,.055])}
    // lampa de pe taxiuri
    for(const [x,q,u] of TX.slice(0,5))det.cutie(x,1.66,q,K.ang(u),.10,.075,.27,V,[.95,.78,.10]);
    // copertina în dungi a chioșcului
    const c=[[.78,.06,.07],[.90,.72,.22],[.10,.22,.60],[.85,.82,.74]];for(let i=0;i<10;i++){const x0=-1266+i*.38;det.cutie(x0+.19,2.42,-1088.6,0,.19,.02,.62,V,c[i%4]);det.cutie(x0+.19,2.31,-1087.99,0,.19,.12,.015,V,c[i%4])}
    // aticul maro cu lamele de la Hey Doner
    const k=K.sub(...M(-1242.5,-1063),39);for(const [s,d,g,l] of[[-.2,3.85,0,4.2],[6.6,3.85,0,4.2],[3.2,-.2,90,3.6],[3.2,7.9,90,3.6]]){const [x,q]=k.la(s,d),a=k.ang(90+g);z.cutie(x,3.35,q,a,l,.6,.2,V,[.085,.045,.022],{jos:1});for(let y=2.85;y<3.95;y+=.12)det.cutie(x,y,q,a,l+.02,.02,.225,V,[.15,.08,.04])}
    // gardul scund de plasă de la bordură
    for(const [A,B] of[[[-1237,-1086.6],[-1173,-1083.1]]]){const w=Math.hypot(B[0]-A[0],B[1]-A[1]),a=Math.atan2(-(B[1]-A[1]),B[0]-A[0]),p=t=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t],n=Math.round(w/2.5);for(let i=0;i<=n;i++){const q=p(i/n);det.cutie(q[0],.6,q[1],a,.022,.5,.022,V,[.42,.44,.44])}const q=p(.5);for(const y of[.25,.45,.65,.85,1.05])det.cutie(q[0],y,q[1],a,w/2,.006,.006,V,[.55,.57,.57])}}};
