// Prelungirea Libertății, primii 90 de metri spre est: la stânga smochinul de la colț, ulucile, casa văruită, casa piersicie cu gard cu romburi,
// gardul verde și terenul gol cu dubele; la dreapta gardul verde, casa cu tablă vișinie, casa crem, magazia din plăci și cabana în A. După poze.
import * as THREE from 'three';import {S} from '../materiale.js';
import {dr,sir,h} from './curte.js';import {USA} from './careu.js';import {cz,g2,us,fi,sc,cut,pe,GR} from './bulevard_capat.js';
const T=S.TENCUIALA,V=S.VOPSEA,TB=S.TABLA,MR='#5a3a2c',AL='#e9e7e0',PE='#f0b48c',CR='#f0cf98',VE='#3f8a68',ULU=['#8f7a66','#a08c76','#7c6a58','#96836e','#857260'];
// casa piersicie are gardul din stâlpi rotunjiți și panouri cu romb alb: capetele panourilor
const ST=[24.5,26.6,28.5,30.6,32.2,33.6,37.8];
// zidul de beton de lângă cabană urmează curba drumului
const ZID=[[80,6.7],[84.6,7.8],[89.4,9.5]];
export const prelungire={id:'prelungire',o:[1431,1128],az:109,peDale:1,faraFise:1,inloc:[10028,10029,10030,10031,10034,10035,10043,10044,10036,10037,10038,10040,10010],faraFirme:[],
  goleste:[[[-7,-16],[-.4,-16],[-.4,-5.5],[-7,-7]],[[-.4,-5.5],[92,-1.9],[92,-20],[45,-22],[45,-11],[.5,-11]],dr(1,45,-26,-9),dr(-3.6,22,6,22),dr(20,92,5.4,24),[[-3.6,.9],[60,1],[92,3.8],[92,10],[-3.6,7]],[[5,-5.6],[92,-2.4],[92,-1.2],[5,-3.9]]],
  sol:[{m:'beton',h:.15,c:'#c4b9a6',bord:'#a8a296',p:[[1.6,-7.5],[.1,-6.6],[1.2,-5.7],[36,-5.3],[60,-4.8],[76,-4.1],[92,-2.4],[92,-4.8],[76,-6.5],[60,-7.3]]},{m:'pamant',h:.12,c:'#a89880',p:[[-.4,-9],[.4,-7.4],[45,-7.2],[45,-9]]},
    {m:'beton',h:.15,c:'#c4b9a6',bord:'#a8a296',p:[[-3.6,2.3],[20,2.1],[60,2.9],[76,3.7],[90,5.4],[90,9.2],[80,6.5],[66,7],[58,7.2],[36,6.8],[-3.6,6.6]]},{m:'pamant',h:.13,c:'#94886c',p:dr(-3.6,37,6.7,22)},
    {m:'pamant',h:.12,c:'#b5a68a',p:[[45.4,-7.3],[60,-7.3],[76,-6.5],[80,-6.3],[80,-9],[76,-22],[47,-26]]},{m:'pamant',h:.14,c:'#b3a274',p:[[59,-8.4],[73,-7.4],[73.4,-13],[66,-12]]},{m:'pamant',h:.13,c:'#b5a68a',p:[[53.4,7.3],[66,7.1],[79.6,6.6],[79,26],[53.4,24]]},{m:'beton',h:.16,c:'#a8a196',p:dr(65.6,69,7,10.2)},{m:'beton',h:.14,c:'#9c958a',p:[[76.6,-6.4],[80.2,-6.1],[80.4,-11],[76.6,-11]]}],
  linii:[],ziduri:[[14.3,20.2,-8.6,-8],[21.6,24.4,-8.5,-8.1],[38,47.6,7,7.4],[48.8,53,7.2,7.6]],
  garduri:[...ST.slice(0,-1).map((a,i)=>({p:[[a+.14,-8.1],[ST[i+1]-.14,-8.1]],h:1.78,panou:'fier',arg:{sulite:1,c:'#20382e',pas:.12},pas:i===5?1.96:ST[i+1]-a-.28,...(i===3||i===5?{}:{soclu:[.3,PE]})})),fi(20.35,21.5,-8.15,GR,2.05,{pas:1.15})],
  pomi:[[5,1.9,-8.7,54],[5,4.2,-9.8,44],[0,35.9,-6.4,96],[0,39.6,-5.9,84],[0,43.8,-5.7,104],[5,12.8,10.4,70],[4,17,18,60],[5,29,12,60],[4,26,9,38],[4,32.6,10.4,52],[4,-1,7.9,26],[5,61.2,11.4,104],[5,63.4,13.8,86],[4,57.8,9.2,52],[5,49.4,-10.6,42],[5,52.6,-10.4,48],[4,47.6,-9.4,30],[5,54.4,-12.6,52],[0,57,-24,70],[5,64,-26,74],[4,71,-22,46],[11,72.6,-12,44],[4,74.8,-9.6,40],[5,87.6,-10.6,54],[11,82,-17,50],[4,79.2,-15,36],[5,76.4,14,46],[4,88,12,40],[2,30,-34,86],[2,17,-36,64],[5,40,-15,66],[5,45,-18,60]],
  obiecte:[['sedan',21.4,-4.2,0,1,.02,'#1b2444'],['sedan',15.6,-4.3,0,1,.02,'#5a6a86'],['sedan',41,1,0,1,.02,'#3a3f46'],['hatch',60.4,5.4,0,1,.16,'#b9bdc0'],['furgon',54.8,-9.2,0,1,.12,'#f0f0ec'],['duba',68.4,-11,172,1,.12,'#efefeb'],['break_',72.2,-14.6,10,1,.12,'#2f4a7a'],
    ...sir(14,k=>['tufis',47+k*.62,-8.3-(k%3)*.7,k*50,1.15,.14]),...sir(20,k=>['tufis',7.8+k*.45,6.6,k*40,1.15,.1+(k%4)*.42]),...sir(9,k=>['tufis',20.6+k*.42,6.75,k*40,1,1+(k%2)*.35]),...[[70.8,-7.6],[72,-8],[73,-7.9],[73.6,-8.8],[62,-10]].map(([a,d],i)=>['tufis',a,d,i*50,.8,.14]),...[[73.4,5.6],[74.4,6],[79.4,6.2],[79,7.4],[64.8,9],[64,8.6]].map(([a,d],i)=>['tufis',a,d,i*50,.7,.14])],
  cladiri:[
    // stânga
    cz('ra',[3.8,10.8,-23.6,-14.6],2.7,'#e3d6c0',{mat:'tig',c:'#b5683f',h:1.5,ov:.6,pazie:'#5a4032'},{1:{goluri:[g2(1.6,3,.9,2.1),us(4.2,5.1,AL),g2(6,7.2,.9,2.1)]}}),
    {id:'rb',R:[14.3,20.2,-24,-8.2],H:2.35,per:['ten','#f1efe9'],soclu:[.3,'#cdbfa8'],acop:[{t:'4',mat:'tab',c:'#b5a88f',h:1.75,ov:.35,pazie:'#7d7a72',sub:'#8f8a80'}],lat:{1:{cutii:[[.9,1.75,.01,.09,.09,.01,'vop','#4a4642']]},0:{},2:{goluri:[g2(5,6.2,.8,1.9),us(8,8.9,MR)]}}},
    {id:'rc',R:[18.4,25,-40,-30],H:3,per:['ten','#c9c8c4'],soclu:[.3,'#a8a49c'],acop:[{t:'tesit',f:.03,ax:'d',mat:'tab',c:'#a8283a',h:2.6,ov:.5,pazie:'#8f2030'}],lat:{1:{cutii:sir(9,k=>[3.3,.4+k*.3,.01,3.3,.01,.006,'ten','#a9a8a2'])}}},
    {id:'rd',R:[21.8,28.4,-27,-12.6],H:3.3,per:['ten',PE],soclu:[.4,'#c98f6e'],acop:[{t:'4',mat:'tab',c:'#c43a4a',h:2.1,ov:.6,pazie:'#a82838',sub:'#e8dcc8',cosuri:[[22.6,-20,1.6,.25,'#b8a89a']]}],lat:{1:{goluri:[g2(3.9,5.2,.9,2.4)],cutii:[[.4,1.7,.09,.06,1.6,.06,'vop','#a82838'],[6.2,1.7,.09,.06,1.6,.06,'vop','#a82838']]},2:{goluri:[us(1.6,2.5,AL),g2(4,5.2,.9,2.4)]}}},
    {id:'re',R:[28.4,32,-27,-17],H:3.2,per:['ten',PE],soclu:[.4,'#c98f6e'],acop:[{t:'4',mat:'tab',c:'#c43a4a',h:1.2,ov:.5,pazie:'#a82838',sub:'#e8dcc8'}],lat:{1:{goluri:[g2(1.2,2.6,.9,2.4)]},2:{goluri:[g2(1.6,2.8,.9,2.4),g2(5,6.2,.9,2.4)]}}},
    {id:'rf',R:[43.6,46.6,-11.4,-8.8],H:2.3,per:['ten','#b8a890'],soclu:[.3,'#8f8474'],acop:[{t:'terasa',mat:'tab',c:'#a08a70'}],lat:{1:{cutii:[[1.5,1.3,.02,1.1,.42,.02,'vop','#6f9a84'],...sir(8,k=>[.5+k*.29,1.3,.045,.02,.42,.01,'vop','#a8c4b0']),[1.5,2.22,.1,1.6,.05,.16,'tab','#8a7a68']]}}},
    {id:'rg',R:[44,50,-24,-17],H:2.8,per:['ten','#e6e2d8'],soclu:[.3,'#a09a8e'],acop:[{t:'tesit',f:.03,ax:'d',mat:'tab',c:'#4a5a68',h:1.4,ov:.5,pazie:'#3a4650'}],lat:{1:{goluri:[g2(3.4,4.4,.3,2.2,'#7a3a2c')]}}},
    cz('rh',[82.6,95.4,-30,-20.6],2.8,'#e6cfa6',{mat:'tab',c:'#b8a88e',h:1.8,ov:.7,pazie:'#b0343a'},{1:{goluri:[g2(1.4,2.7,.9,2.2,MR),us(3.8,4.7,MR),g2(6,7.3,.9,2.2,MR),g2(9.4,10.7,.9,2.2,MR)]}}),
    // dreapta
    {id:'sa',R:[-5.2,1.8,10.2,21],H:3.1,per:['ten','#6fbf98'],soclu:[.4,'#8a9a8a'],acop:[{t:'4',mat:'tig',c:'#a8603e',h:1.8,ov:.7,pazie:'#5a5a48',sub:'#8a7a66'}],lat:{3:{cutii:[[3.5,2.75,.02,3.5,.32,.015,'ten','#eec4ac'],...[.12,6.88].map(u=>[u,1.6,.02,.14,1.5,.02,'ten','#eec4ac']),[3.5,2.4,.035,3.1,.02,.01,'ten','#e2b49c']]},0:{goluri:[g2(3,4.3,.9,2.2)]},2:{goluri:[us(4,4.9,MR)]}}},
    {id:'sb',R:[9,21.4,9.2,15.8],H:3,per:['ten','#e9e6de'],soclu:[.3,'#a8a298'],acop:[{t:'tesit',f:.03,ax:'s',mat:'tig',c:'#b83a34',h:2.3,ov:.45,pazie:'#7a5a48',sub:'#9a8468',cosuri:[[15.8,11.6,1.2,.26,'#b0604a']]}],lat:{3:{goluri:[g2(7.6,8.6,.9,2.2)],cutii:[[6.2,2.72,.02,6.2,.14,.02,'ten','#8f7a64'],...sir(6,k=>[6.2,.5+k*.36,.012,6.2,.012,.006,'ten','#c9c5ba']),[2.4,1.1,.015,2.2,.8,.008,'ten','#b9aa94']]},0:{cutii:sir(12,k=>[3.3,.3+k*.23,.012,3.3,.01,.006,'ten','#b5b2aa'])},2:{}}},
    {id:'sc',R:[37.2,46.6,10,18.6],H:3.2,per:['ten',CR],soclu:[.4,'#d9824e'],acop:[{t:'tesit',f:.03,ax:'s',mat:'tab',c:'#c9d0d6',h:2,ov:.5,pazie:'#5a6064',sub:'#a8a49a'}],lat:{3:{goluri:[],cutii:[[6,2.35,.16,.42,.3,.16,'vop','#ecebe6'],[5.9,2.35,.33,.24,.24,.01,'vop','#5a6064'],[9.2,1.6,.02,.16,1.6,.02,'ten','#d9824e']]},0:{goluri:[g2(1.6,2.8,.9,2.2,'#8a4a30'),g2(5.4,6.6,.9,2.2,'#8a4a30')]},2:{}}},
    {id:'sd',R:[43.4,47.6,7.15,10.4],H:2.6,per:['ten',CR],soclu:[.32,'#d9824e'],acop:[{t:'sopron',jos:3,h:.5,ov:.25,mat:'tab',c:'#c9d0d6',pazie:'#6a6e70'}],lat:{3:{},0:{},2:{}}},
    {id:'se',R:[48.8,53,7.3,17],H:2.6,per:['ten','#dcc6a2'],soclu:[.35,'#c0ad8e'],acop:[{t:'4',mat:'tab',c:'#8f8574',h:1.5,ov:.45,pazie:'#5a5248',sub:'#7a6a58'}],lat:{3:{cutii:[[2.1,2.5,.02,2.1,.1,.02,'ten','#a88f70']]},0:{},2:{goluri:[g2(3,4,.9,2)]}}},
    {id:'sf',R:[54.6,59,13,22],H:2.6,per:['ten','#d0b48e'],soclu:[.3,'#8a7a68'],acop:[{t:'tesit',f:.03,ax:'d',mat:'tab',c:'#a87a5a',h:1.2,ov:.6,pazie:'#7a4a38'}],lat:{3:{goluri:[g2(.7,1.6,.9,2,'#a83a34'),us(2,2.9,'#a83a34'),g2(3.2,4,.9,2,'#a83a34')]}}},
    // magazia cu etaj din plăci de lemn, jos cu carton gudronat
    {id:'sg',R:[65.4,72.4,10.2,25],H:4.5,per:['ten','#c2b090'],soclu:[.1,'#4a4540'],acop:[{t:'tesit',f:.03,ax:'d',mat:'tab',c:'#b9bec2',h:1.8,ov:.45,pazie:'#a8683a',sub:'#b98a5a'}],lat:Object.fromEntries([0,2,3].map(f=>[f,{cutii:[[f===3?3.5:7.4,1.35,.02,f===3?3.5:7.4,1.35,.02,'ten','#57504a'],...sir(f===3?12:20,k=>[.3+h(k,f)*(f===3?6.4:14),.2+h(k,f+4)*2.2,.045,.1+h(k,f+7)*.3,.06+h(k,f+9)*.14,.006,'ten',k%2?'#4a443f':'#665e56']),...sir(f===3?5:11,k=>[1.2+k*1.22,3.6,.012,.012,.9,.008,'ten','#9c8a6c'])]}]))},
    // cabana în A, cu învelitoarea până aproape de pământ
    {id:'sh',R:[78.8,87,12.2,27],H:1.4,per:['ten','#dcdcd6'],soclu:[.2,'#a09a90'],acop:[{t:'tesit',f:.03,ax:'d',mat:'tab',c:'#4e3f46',h:5.4,ov:.5,pazie:'#4a3a34',sub:'#b07a4a'}],lat:{3:{},0:{},2:{}}}],
  anume({z,det,K,hex}){const c=cut(z,K,hex),P=(a,b,e)=>{const q=K.la(a,b);return new THREE.Vector3(q[0],e,q[1])},
      st=(a,b,d1,d2=d1)=>pe(z,K,hex,[a,d1],[b,d2],1),dp=(a,b,d1,d2=d1)=>pe(z,K,hex,[b,d2],[a,d1],1),stalp=(a,d,H,r,k,q=0)=>{const e=K.la(a,d);z.strung(e[0],e[1],[[r,0],[r*.75,H]],8,V,hex(k));void q};
    // gard de uluci neregulate, cu traverse
    const uluci=(k,H,g=.02,P_=ULU,hl=.05)=>{for(const y of[.5,H*.78])k(k.w/2,y,-.05,k.w/2,.04,.025,V,'#5f5044');for(let u=.06,i=0;u<k.w-.04;i++){const l=hl+h(i,3)*.025,q=H*(.9+h(i,5)*.14);k(u,.06+q/2,0,l,q/2,.012,V,P_[(h(i,8)*P_.length)|0]);u+=l*2+g+h(i,6)*g}},
      stâlpBeton=(a,d,H,k='#b5aea0')=>{for(const e of[-.1,.1])c(a+e,H/2,d,.035,H/2,.11,V,k);for(let y=.5;y<H;y+=.62)c(a,y,d,.08,.09,.1,V,k);c(a,.6,d,.13,.6,.13,V,k)},banca=(k,u,w,col)=>{for(const n of[.3,.44,.58])k(u,.45,n,w,.02,.055,V,col);for(const e of[-.8,.8])k(u+e*w,.22,.44,.03,.22,.17,V,GR)},
      tomb=(s,d,k)=>{c(s,.55,d,.27,.46,.3,V,k);c(s,1.05,d,.3,.05,.34,V,k);c(s,.12,d-.28,.25,.1,.05,V,'#1b1c1e')};
    // ---------- stânga: ulucile de la colț, poarta roșcată, banca
    uluci(st(-.5,6.3,-9.1,-8.9),1.45);uluci(st(9.5,14.2,-8.7,-8.3),1.6);{const k=st(6.4,9.4,-8.9,-8.7);uluci(k,1.35,.045,['#a8604c','#b56c56','#9a5644'],.035);for(const u of[.03,k.w/2,k.w-.03])k(u,.75,.02,.05,.75,.04,V,'#8a4a3a')}
    banca(st(4,6.4,-8.7),1.2,.75,'#7a4436');tomb(6.6,-6.1,'#7a3f30');{const e=K.la(7.5,-6);z.strung(e[0],e[1],[[.05,0],[.3,.08],[.32,.3],[.08,.5],[.13,.56]],8,V,hex('#1a1b1e'))}
    stâlpBeton(9.9,-6.7,8.6);c(9.9,8.2,-6.7,.7,.04,.05,V,'#8a8478');
    // stâlpul strâmb din smochin, cu colacul de cablu
    {const a=P(1.4,-7.7,0),b=P(1.9,-7.9,8.4),k=hex('#5a4a3c');for(let i=0;i<8;i++){const p=a.clone().lerp(b,(i+.5)/8);z.cutie(p.x,p.y,p.z,.2,.11-i*.005,.56,.11-i*.005,V,k)}for(let i=0;i<12;i++){const g=i*.5236;c(1.75+Math.cos(g)*.32,5.6+Math.sin(g)*.32,-7.7,.09,.05,.06,V,'#17181a')}}
    // casa văruită: streașina de tablă ruginită, scăunelul, poarta cu clopote, zidul cu coamă de țiglă
    {const k=st(14.1,20.4,-8.2);for(let j=0;j<8;j++)k((j+.5)*k.w/8,2.42,.25,k.w/16+.01,.02,.34,TB,j>5?'#b0705a':j%3?'#b5bcc0':'#a3aaad');k(k.w/2,.2,.02,k.w/2-.1,.2,.02,T,'#d8c4a4');k(3.4,.3,.4,.4,.02,.14,V,'#8a6a4c');for(const e of[-.3,.3])k(3.4+e,.15,.4,.02,.15,.12,V,'#7a5c42')}
    {const k=st(20.35,21.5,-8.05);for(const [u,y] of[[.3,1.05],[.8,1.4]])for(let i=0;i<5;i++)k(u,y+.12-i*.05,.05,.025+i*.022,.027,.012,V,'#b8342c');k(.55,1.42,.05,.25,.015,.01,V,'#b8342c')}
    {const k=st(21.6,24.35,-8.3);k(k.w/2,1,0,k.w/2,1,.12,T,'#f4f3ef');for(let j=0;j<18;j++)k((j+.5)*k.w/18,2.05,.02,k.w/36-.008,.045,.19,V,j%2?'#d0704a':'#c2623e')}
    // gardul cu romburi
    for(const a of ST){c(a,.95,-8.1,.14,.95,.14,T,PE);c(a,1.93,-8.1,.1,.05,.1,T,'#e8a87e')}
    ST.slice(0,-1).forEach((a,i)=>{const n=i===5?2:1,L=(ST[i+1]-a-.28)/n;for(let q=0;q<n;q++){const k=st(a+.14+q*L,a+.14+(q+1)*L,-8.05),w=k.w,m=w/2;k(m,1,-.09,w/2-.02,.85,.005,V,i===3||i===5?'#1f4034':'#35463c');for(let j=0;j<12;j++){const x=(j+.5)/6-1,y=1.62+Math.cos(x*1.57)*.24;for(const e of[0,-.14])k(m+x*w/2,y+e,.02,w/24+.008,.014,.012,V,'#e4e6e2');k(m+x*w/2,y+.12,.01,.012,.07,.012,V,'#c9ccc8')}for(const y of[.42,.62])k(m,y,.02,w/2,.014,.012,V,'#e4e6e2');for(let j=0;j<8;j++)for(const sx of[-1,1])for(const sy of[-1,1]){const f=(j+.5)/8;k(m+sx*f*.25,1.12+sy*(1-f)*.29,.03,.022,.026,.01,V,'#eef0ec')}}});
    banca(st(28,30,-8),.9,.7,'#2a2a2c');banca(st(39,42,-7.9),1.2,.75,'#222325');
    // gardul verde-albăstrui, ros de vreme, și grămada de crengi
    {const VA=['#5f9a86','#6fa894','#568c7a','#7fae9a'];uluci(st(38,41.2,-8.4),1.75,.006,VA,.045);uluci(st(42.2,44.5,-8.4),1.75,.006,VA,.045);const k=st(41.25,42.15,-8.4);k(k.w/2,.9,.02,k.w/2,.85,.02,TB,'#5a9a86');k(k.w/2,1.2,.05,.3,.3,.01,V,'#8fbca8');uluci(st(46.8,48.4,-8.8),1.6,.01,VA,.045);for(let i=0;i<60;i++){const s=44.6+h(i,1)*2.4,y=.15+h(i,2)*.7*(1-Math.abs(s-45.8)/1.6);c(s,Math.max(.1,y),-7.9-h(i,3)*.9,.35+h(i,4)*.4,.012,.012,V,['#6a5644','#7d6650','#5a4a3c'][i%3],h(i,5)*180)}}
    // stâlpii pereche de lemn și stâlpul zăbrelit
    stalp(51.4,-7.4,8.4,.13,'#7a4a34');stalp(51.95,-7.4,8.2,.13,'#93643f');c(52.2,8,-7.4,.5,.05,.05,V,'#5a4636');stâlpBeton(67.6,-6.1,8.4);
    // camionul cu prelată albastră
    {const a=57.6,d=-15.6;c(a,2,d,2.7,1.15,1.15,V,'#4a6488',14);c(a,3.17,d,2.72,.03,1.17,V,'#5f7a9c',14);c(a,.75,d,2.7,.08,1,V,'#2a2c30',14);const f=14/57.3;const o=(u,n)=>[a+Math.cos(f)*u-Math.sin(f)*n,d-Math.sin(f)*u-Math.cos(f)*n];{const [x,w]=o(3.5,0);c(x,1.35,w,.85,.95,1.05,V,'#ecebe6',14);const [x2,w2]=o(4,0);c(x2,1.85,w2,.38,.35,.95,V,'#2a343c',14)}for(const [u,n] of[[-1.8,.95],[-1.8,-.95],[3.6,.95],[3.6,-.95]]){const [x,w]=o(u,n);for(let i=0;i<4;i++)c(x,.45,w,.42*Math.cos(i*.3927)+.02,.42*Math.sin(i*.3927+.39)+.02,.14,V,'#17181a',14)}for(let j=0;j<6;j++){const [x,w]=o(-2.4+j*.96,1.16);c(x,2,w,.015,1.1,.015,V,'#3a5272',14)}}
    // moloz și scânduri pe terenul gol
    for(let i=0;i<46;i++){const s=56+h(i,1)*16,d=-10-h(i,2)*9;c(s,.16,d,.06+h(i,3)*.2,.04+h(i,4)*.05,.05+h(i,5)*.14,T,['#b0684a','#c9a884','#a08a70','#8f7a62'][i%4],h(i,6)*90)}
    // curtea cu câinele: ulucile, poarta de plasă, tomberoanele
    uluci(st(73.8,76.4,-8.2,-8.1),1.5,.02,['#a3998a','#8f8576','#b0a696']);uluci(st(80.4,86.2,-8,-7.6),1.5,.012,['#b0a694','#9c9282','#c2b8a4','#8f8576']);{const k=st(76.5,80.3,-8.1,-8);for(const u of[0,k.w/2,k.w])k(u,.95,0,.025,.95,.025,V,'#8a4a34');for(const y of[.25,1.1,1.85])k(k.w/2,y,0,k.w/2,.012,.012,V,'#8a4a34');for(let u=.18;u<k.w;u+=.19)k(u,1.05,0,.004,.8,.004,V,'#9a9690')}
    tomb(74.6,-6.5,'#6a3a2e');tomb(76.6,-6.3,'#23302e');c(79.4,.4,-10.4,.4,.4,.3,V,'#c99a4a');c(79.4,.85,-10.4,.5,.05,.4,V,'#a87a3a');c(84.6,1.7,-10.4,1.8,.05,.9,TB,'#a8343c');for(const e of[-1.6,1.6])c(84.6+e,.85,-9.6,.05,.85,.05,V,'#6a5444');
    // ---------- dreapta: gardul verde cu volute, banca verde
    {const X=[-3.7,-2.2,.2,2.6,4.1,5.7,7.3];for(let i=0;i<X.length-1;i++){const k=dp(X[i],X[i+1],6.7),w=k.w,po=i>=4;k(w/2,.38,0,w/2-.05,.32,.02,V,po?'#4a9a76':'#3f8468');k(w/2,.38,.025,w/2-.16,.22,.006,V,'#58a482');for(let u=.1;u<w-.05;u+=.115)k(u,1.24,0,.037,.5,.012,V,VE);for(const y of[.76,1.68])k(w/2,y,.015,w/2,.02,.018,V,'#2f7456');k(0,.95,.02,.045,.95,.045,V,'#3a8262');k(w,.95,.02,.045,.95,.045,V,'#3a8262');for(let q=.25;q<w-.1;q+=.42)for(let j=0;j<6;j++){const g=j*.55;k(q+Math.cos(g)*.13,1.72+Math.sin(g)*.1,.02,.03,.012,.01,V,'#3a8262')}}k0(dp)}
    function k0(f){const k=f(2.6,4.8,6.55);for(const n of[.25,.4])k(1.1,.5,n,.95,.02,.06,V,'#3f9a5c');k(1.1,.85,.16,.95,.05,.02,V,'#3f9a5c');for(const u of[.3,1.9]){k(u,.25,.32,.03,.25,.14,V,'#2f7a48');k(u,.65,.16,.03,.25,.02,V,'#2f7a48')}}
    // ulucile sub iederă, stâlpul, poarta roșie, ulucile rare
    uluci(dp(7.4,16.4,6.65),1.6,.012);uluci(dp(16.4,24.1,6.65),1.65,.035);{const k=dp(24.2,25.7,6.7);k(k.w/2,.95,0,k.w/2,.9,.02,V,'#c2504a');for(const u of[.05,k.w-.05])k(u,1,.02,.05,1,.04,V,'#a03c38')}uluci(dp(25.8,32,6.7),1.6,.035,['#9a8a76','#8a7864','#7c5a4c','#a89884']);
    stâlpBeton(9.7,6.25,8.8);c(28.2,.42,6.45,.65,.3,.03,V,'#e4e6e6');c(27.2,.3,6.4,.25,.2,.04,V,'#c9826a');for(let i=0;i<9;i++)c(17+h(i,1)*13,.14,6.3+h(i,2)*.2,.08+h(i,3)*.1,.06,.08,T,'#c98a6a');
    // stâlpii portocalii și tabla neagră
    for(const a of[32.25,34.5,35.7]){c(a,1,6.75,.17,1,.2,T,'#dc8450');c(a,2.03,6.75,.23,.04,.26,T,'#c9704a')}for(const [a,b] of[[32.45,34.3],[34.7,35.5],[35.9,37.95]]){const k=dp(a,b,6.8);k(k.w/2,1,0,k.w/2,.95,.02,TB,'#2a2624');for(let u=.08;u<k.w;u+=.16)k(u,1,.025,.03,.95,.01,TB,'#3a3532')}
    {const k=dp(36.6,38,6.6);k(.5,1.15,.1,.32,.3,.1,V,'#ecebe4');k(.5,1.25,.21,.18,.08,.005,V,'#b8b4a8');k(.1,1.75,.05,.5,.02,.02,V,'#e0b83a')}
    // zidul crem cu brâie portocalii și coamă de olane
    {const k=dp(38,43.4,7.15);k(k.w/2,.95,0,k.w/2,.95,.12,T,CR);k(k.w/2,.16,.02,k.w/2,.16,.13,T,'#d9824e');for(const u of[.1,k.w*.53,k.w-.1])k(u,.95,.03,.12,.95,.12,T,'#dc8450');for(let j=0;j<30;j++)k((j+.5)*k.w/30,1.95,.02,k.w/60-.01,.045,.2,V,j%2?'#d08a60':'#c27a52');const q=dp(47.7,48.75,7.3);for(let u=.08;u<q.w;u+=.17)q(u,1.05,0,.075,1.02,.015,V,h(u*9|0,2)>.5?'#33443c':'#2a3832')}
    // casa cu perete orb: scândura de șezut, antena; gardul de dantelă de tablă
    {const k=dp(48.8,53,7.3);k(1.4,.42,.3,.7,.025,.14,V,'#8a7456');for(const e of[-.5,.5])k(1.4+e,.2,.3,.08,.2,.1,T,'#a8a090');for(let i=0;i<9;i++){const x=(i+.5)/4.5-1;k(1.6+x*.3,2.95,.25,.035,Math.sqrt(1-x*x)*.3,.012,V,'#9a9c98')}}
    {const k=dp(53.2,58.4,7.4);k(k.w/2,.25,0,k.w/2,.25,.1,T,'#7a5a4e');k(k.w/2,1.05,-.02,k.w/2,.55,.006,V,'#3a4048');for(let i=0;i*.17<k.w-.1;i++)for(let j=0;j<6;j++)if((i+j)%2)k(.1+i*.17,.6+j*.18,.01,.055,.06,.01,V,i<14?(i*j%5?'#2a2e36':'#3f5f94'):'#5a3a34');for(let u=0;u<=k.w+.01;u+=k.w/3)k(u,.85,.02,.04,.85,.04,V,'#4a3a38');for(let u=.05;u<2.9;u+=.2)k(u,1.95,-.3,.09,.35,.01,TB,'#c2c6c6')}
    // magazia: ferestrele de sus, ușa de garaj din tablă, molozul
    {const k=dp(65.4,72.4,10.2),w=k.w;for(const u of[w*.44,w*.62]){k(u,4.75,.03,.52,.5,.03,V,'#f0efea');k(u-.25,4.75,.065,.2,.42,.01,V,'#4a6a8a');k(u+.25,4.75,.065,.2,.42,.01,V,'#56789a')}k(w-1.75,1.25,.06,1.6,1.2,.03,TB,'#4a5a58');for(let u=w-3.3;u<w-.2;u+=.16)k(u,1.25,.1,.035,1.2,.012,TB,'#5f706e');for(let i=0;i<9;i++)k(w*.3+i*.16,.14,.7+h(i,2)*.4,.12,.1,.1,T,i%2?'#d8d4c8':'#b8b0a0')}
    stâlpRotund(71.8,4.7,8.6,.17,'#a89c86');stalp(79.2,5.9,8.4,.13,'#8a5a3c');
    function stâlpRotund(a,d,H,r,k){stalp(a,d,H,r,k);c(a,H-.4,d,.6,.05,.05,V,'#6a6458')}
    // zidul de beton de lângă cabană
    for(let i=0;i<2;i++){const k=dp(ZID[i][0],ZID[i+1][0],ZID[i][1],ZID[i+1][1]),w=k.w;k(w/2,.85,0,w/2,.85,.08,T,'#a39c90');for(let j=0;j<=3;j++)k(j*w/3,.9,.06,.09,.9,.06,T,'#b0a99c');k(w/2,1.35,.082,w/2,.3,.006,T,'#9a9387');for(let j=0;j<12;j++)k(.3+h(j,i)*(w-.6),.3+h(j,i+3)*.8,.083,.2+h(j,5)*.3,.05+h(j,6)*.12,.005,T,j%2?'#aaa397':'#999286')}
    // cabana: frontonul de scândură vișinie
    {const D=12.17,A=P(78.7,D,1.42),B=P(87.1,D,1.42),C=P(82.9,D,6.85),k=hex('#7a3a34');z.tri(B,A,C,V,k,[0,0],[8,0],[4,5]);const f=dp(78.7,87.1,12.1);for(let i=1;i<21;i++){const x=i/10.5-1,H=(1-Math.abs(x))*5.4;if(H>.25)f(f.w/2+x*f.w/2,1.42+H/2,0,.012,H/2,.01,V,'#5f2c28')}}
  }};
