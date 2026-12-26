// Blocul de peste drum, din colțul Brâncoveanu cu pietonala: turnul P+8 cu loteria la parter, brâiele de cărămidă din colțul teșit și Fast Food Dominic sub balcoane,
// partea joasă P+4 cu carmangeria, bucătăria cenușie și „La Tene” sub bovindou. Aceeași ramă ca la strada Brâncoveanu; cotele sunt citite din fotografii.
import {S} from '../materiale.js';import {latura} from '../fatade.js';import '../desene_coltbr.js';
import {h,dr,lum,sir} from './curte.js';import {cul,col,pan,braie,aer,stiva} from './colt_br.js';
const O=[422.3,170],AZ=42,T=S.TENCUIALA,V=S.VOPSEA,AL='#e6e8e8',ALM={c:'#dcdfe0'},MZ={c:'#26282c'},CR='#d2c6ae',CR2='#cabda3',LIN='#e3dac6',CAR=['car','#ffcfa6'],NT=8,NJ=4,Y=k=>4.85+k*2.65;
const gol=L=>(k,i)=>i===L.f&&L.k.includes(k);
export const colt_dom={id:'colt_dom',o:O,az:AZ,faraFise:1,inloc:[],faraFirme:[],
  goleste:[dr(-49.4,-9,-33,-9.2)],sol:[{m:'pavele',h:.135,c:'#a8756a',p:dr(-48,-9,-10.9,-8.2)}],linii:[],garduri:[],ziduri:[],pomi:[],obiecte:[],
  cladiri:[
    {id:'dT',P:[[-47.6,-32.5],[-47.6,-14.4],[-44.5,-10.9],[-29.2,-10.9],[-29.2,-32.5]],H:26.2,per:['ten',CR],acop:[{t:'terasa',atic:.4,am:'ten',ac:CR2}],lat:{
      0:{goluri:[...sir(4,i=>[1+i*2.9,3.4+i*2.9,.5,3.2,{...ALM,canat:2}]),[12.8,14.4,.3,3.1,{...ALM,canat:2},'u'],[14.9,17.6,.7,3.1,{...ALM,canat:2}]],cutii:[...braie(18,NT,LIN,12.6),[9,.25,.05,9,.25,.06,'ten','#d9d7d0']],aer:aer([[13.6,.45],[16.4,.5]],NT)},
      1:{goluri:sir(NT,k=>k).flatMap(k=>[.75,1.85,2.95].map(u=>[u,u+1.02,Y(k),Y(k)+1.28,{c:cul(u,k),canat:1}])),cutii:[...pan(.7,4.05,NT,0,CAR,-1.02,-.06),...braie(4.6,NT,LIN),[2.33,3.5,.35,2.4,.09,.4,'vop','#e6e8e9'],[2.33,.4,.07,2.33,.4,.1,'ten','#e4e7e9']]},
      2:{goluri:[...col(3.2,5.1,NT),[4.9,6.7,.65,3.1,{...ALM,canat:2},'u'],[7.4,9.6,1.0,2.95,{...MZ,canat:2,vit:1}],[9.8,11.4,.6,2.95,{...MZ,canat:2},'u'],[11.6,13.4,1.0,2.95,{...MZ,canat:2,vit:1}]],
        cutii:[...braie(5.3,NT,LIN),[2.3,3.35,.1,2.1,.06,.16,'bet','#9a9184'],[1.7,1.9,.02,.9,.55,.02,'ten','#b8ae9b'],[2.9,2.0,.09,.26,.24,.09,'vop','#b9bcba'],[3.4,2.75,.02,.24,.13,.015,'vop','#2f5fa8'],[4.15,2.75,.02,.24,.13,.015,'vop','#5a3a2c'],[7.1,1.8,.06,.22,1.75,.07,'vop','#17191c'],[7.0,1.9,.3,.05,1.8,.3,'vop','#e0b42e'],[14.2,1.8,.06,.7,1.3,.07,'vop','#e0b42e'],[11,.4,.05,4,.4,.06,'ten','#dcd9d1']],aer:aer([[2.65,.8]],NT)},
      3:{cutii:sir(4,i=>[9,18+i*2.65,.012,9,.05,.012,'ten','#b9ad96'])},4:{fara:1}}},
    // coloanele de balcoane: una spre stradă, sub care e firma, două spre pietonală
    stiva('dF',[[-39.2,-11],[-37.9,-9.45],[-29.35,-9.45],[-29.35,-11]],[0,1,2],NT,CR,gol({f:1,k:[0,1,3]})),
    stiva('dW1',[-49,-47.5,-33.2,-25.6],[0,1,3],NT-1,CR2,gol({f:0,k:[1,2,3,6]})),
    stiva('dW2',[[-49,-25.2],[-49,-20.6],[-48.5,-19.9],[-47.5,-19.7],[-47.5,-25.2]],[0,1,2,4],NT,CR2,gol({f:0,k:[1,2,7]})),
    // partea joasă
    {id:'dJ',R:[-29.2,-11.3,-24,-10.9],H:15.75,per:['ten','#d9ceb8'],acop:[{t:'terasa',atic:.08,am:'ten',ac:CR2}],lat:{
      1:{goluri:[...col(.3,2.5,NJ),...col(4,5,NJ),...col(7.2,9.2,NJ),...col(10.9,11.9,NJ),...col(13.6,14.3,NJ),[4.1,5.5,.9,3.05,{c:'#7a4526',canat:2,sus:.6},'u']],
        cutii:[...braie(13,NJ,'#e6decc'),[6.6,.45,.05,6.5,.45,.06,'ten','#c8bda9'],[13.05,3.75,.2,2,.07,.3,'bet','#8d8a82']],aer:[...aer([[5.5,.85],[12.35,.7],[6.4,.2]],NJ),[8.6,.55]]},
      0:{fara:1},2:{goluri:[]},3:{fara:1}}},
    {id:'dK',R:[-18.6,-15.4,-11.3,-10.55],H:3.6,per:['ten','#a3a5a6'],acop:[{t:'terasa'}],lat:{1:{goluri:[[.45,1.6,1.15,3.2,{...ALM,canat:1}],[1.7,2.6,.95,3.2,{...ALM,canat:1,sus:.7},'u']]}}},
    {id:'dS',R:[-19.6,-15.8,-15,-11.05],sus:1,y0:15.4,H:16.5,per:['ten',CR2],acop:[{t:'terasa',atic:.06,am:'ten',ac:'#6f5448'}],lat:{}},
    stiva('dB',[[-14.3,-11],[-14.3,-9.5],[-11.7,-9.5],[-9.2,-13],[-9.2,-14.9],[-11.3,-14.9]],[0,1,2,3,4],NJ,'#cfc5b1',(k,i)=>k===0&&i<4)],
  firme:[{pe:['dT',1,2.33,.62,.09],w:4.4,h:2.85,d:'cb_loto'},{pct:[[-37.85,-9.28],[-29.3,-9.28]],y:3.62,w:8.55,h:1.6,d:'cb_dominic'},{pct:[[-39.3,-6.72],[-34.6,-6.72]],y:2.8,w:4.6,h:.3,d:'cb_marchiza'},{pct:[[-34.4,-6.72],[-29.5,-6.72]],y:2.8,w:4.7,h:.3,d:'cb_marchiza'},
    {pct:[[-37.4,-7.12],[-36.4,-7.12]],y:.15,w:1.0,h:3.0,d:'cb_steag'},{pe:['dJ',1,2.05,.95,.09],w:3.5,h:2.0,d:'cb_carne',arg:{n:2}},{pe:['dJ',1,7.9,.95,.09],w:4.4,h:2.0,d:'cb_carne',arg:{n:3}},{pe:['dJ',1,15.7,.75,.05],w:2.9,h:2.75,d:'cb_latene'},{pct:[[-11.55,-10.45],[-10.35,-12.3]],y:2.85,w:2.2,h:.72,d:'cb_lt'},{pe:['dW2',0,2.3,3.95,.03],w:2.4,h:.5,d:'cb_firma',arg:{t:'OPTICA',f:'#cabda3',c:'#4a4238'}}],
  anume({z,det,K,V3}){const c=(q,s,y,d,hs,hy,hd,L,k,u=0,o)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(u),hs,hy,hd,L,k,o)},F=(a,b)=>latura(K.la(...a),K.la(...b));
    // panourile firmei, întoarse și pe latura teșită; consola neagră de sub ele
    c(z,-33.6,4.42,-9.45,4.3,.82,.14,V,lum('#23282f',1.1));{const q=F([-39.35,-11],[-37.95,-9.3]);q.cut(z,q.w/2,4.42,.05,q.w/2,.82,.06,V,lum('#24427a',1.1))}
    // rufele de la primul balcon
    ['#3a3f52','#e8e8e6','#5a3a4a','#e4e4e2','#2c3a6a','#30406f','#27407e','#c4342e'].forEach((k,i)=>c(det,-33.4+i*.48,5.6-(i%3)*.04,-9.36,.2,.24+(i%3)*.04,.012,V,lum(k,1.1)));c(det,-33.6,5.88,-9.36,4.1,.006,.006,V,[.6,.6,.6]);
    // treptele de la scară și de la fast-food, mesele de afară
    const B=[.84,.8,.72];for(let i=0;i<4;i++)c(z,-38.7,.55-i*.14,-10.6+i*.32,1.3+i*.1,.08,.18,S.BETON,B);for(let i=0;i<3;i++)c(z,-33.9,.5-i*.15,-9.4+i*.32,1.1,.08,.18,S.BETON,B);
    for(const [s,d] of[[-35.9,-7.7],[-31.2,-7.9]]){c(z,s,.72,d,.36,.015,.36,V,[.05,.05,.055]);c(det,s,.36,d,.02,.36,.02,V,[.06,.06,.06]);for(const e of[-.62,.62]){c(det,s+e,.46,d,.19,.012,.19,V,[.05,.05,.055]);c(det,s+e*1.3,.7,d,.012,.24,.18,V,[.05,.05,.055]);for(const f of[-.15,.15])c(det,s+e,.23,d+f,.012,.23,.012,V,[.06,.06,.06])}}
    // „La Tene”: pereții cenușii, ușa din colț, treptele cu covor verde, mesele înalte albastre
    {const q=F([-11.6,-10.6],[-10.4,-12.5]),G=lum('#a3a5a6',1.1);q.cut(z,q.w/2,1.95,-.05,q.w/2,1.95,.06,T,G);q.pan(z,.35,1.75,.03,.75,2.75,V,[.10,.16,.03],[.20,.30,.05]);for(const u of[.35,1.05,1.75])q.cut(det,u,1.75,.04,.035,1.0,.03,V,[.85,.86,.87]);
      for(let i=0;i<5;i++){const n=.35+i*.33,y=.68-i*.14;q.cut(z,1.1,y/2,n,1.3+i*.12,y/2,.18,S.BETON,B);q.cut(det,1.1,y+.012,n,.55,.012,.17,V,[.03,.24,.07]);q.cut(det,1.1,y-.06,n+.178,.55,.07,.008,V,[.03,.24,.07])}}
    for(const [s,k] of[[-13.6,'#2f6fb0'],[-12.6,'#2346a8']]){const e=K.la(s,-9.2);z.strung(e[0],e[1],[[.24,.1],[.13,.25],[.13,1.0],[.2,1.1]],12,V,lum(k,1.1));z.strung(e[0],e[1],[[.42,1.1],[.42,1.14],[0,1.15]],14,V,[.6,.42,.3])}
    // marginea de țiglă a părții joase
    {const tg=lum('#6f473c',1.1),p=(s,d,y)=>V3(K.la(s,d),y);for(const [a,b,y] of[[[-29.2,-10.9],[-19.7,-10.9],15.85],[[-14.4,-9.45],[-11.7,-9.45],14.98],[[-11.7,-9.45],[-9.15,-13],14.98],[[-9.15,-13],[-9.15,-15],14.98]]){const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l,(b[0]-a[0])/l],o=(q,k,v)=>p(q[0]+n[0]*k,q[1]+n[1]*k,v),A=o(a,.2,y-.05),C=o(b,.2,y-.05),D=o(b,-.12,y+.16),E=o(a,-.12,y+.16);z.quad(A,C,D,E,S.TIGLA_V,tg);z.quad(C,A,E,D,V,[.12,.08,.06]);const g=v=>v.clone().setY(v.y-.14);z.quad(g(A),g(C),C,A,V,[.13,.09,.07]);z.quad(C,A,g(A),g(C),V,[.13,.09,.07])}}}};
