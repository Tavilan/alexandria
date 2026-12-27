// Blocul din colțul pietonalei cu strada de la CEC: turnul P+7 cu loteria în colțul teșit, coloanele de balcoane rotunjite cu romburi cărămizii,
// intrarea și Germino la mijloc, aripa P+6 cu „La doi pași” la parter. Rama e aceeași ca în libertatii_nord.js; cotele sunt citite din fotografii.
import {S} from '../materiale.js';
import {h,dr,sir} from './curte.js';import {cul} from './colt_br.js';import {USA} from './careu.js';
const T=S.TENCUIALA,V=S.VOPSEA,Y=k=>5.65+k*2.7,BT='#aaa396',BT2='#a39b8d',VS='#83434a',AL='#e4e6e6',NG='#2b2e31',GR='#6f7478',CAR=['car','#e0b094'];
const w=(a,b,n,o={},k0=0)=>sir(n-k0,i=>[a,b,Y(i+k0),Y(i+k0)+1.3,{c:cul(Math.round(a*3)+40,i+k0),canat:b-a>3?5:b-a>2.2?3:b-a>1?2:1,...o}]);
const brau=(a,b,n)=>sir(n,i=>[(a+b)/2,Y(i)+1.72,.02,(b-a)/2,.21,.02,'ten',VS]),panou=(a,b,ks,m=['ten',VS])=>ks.map(k=>[(a+b)/2,Y(k)-.72,.03,(b-a)/2,.62,.03,...m]);
// balcoane suprapuse cu colț rotunjit: un contur pentru fiecare etaj, ca parapetul de beton să iasă din dreptul geamului
const stiva=(id,P,fete,n,desc={})=>sir(n,k=>({id:id+k,sus:1,y0:Y(k)-1.32,P,H:Y(k)+1.38,per:['ten',k%2?BT:BT2],acop:[{t:'terasa',atic:k===n-1?.75:.02,am:'ten',ac:BT2}],lat:Object.fromEntries(P.map((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!fete.includes(i))return[i,{fara:1}];const g=l<1.6?.02:.06;
  return[i,{goluri:[[g,l-g,Y(k)-.02,Y(k)+1.3,(desc[i]||[]).includes(k)?{c:'#6a5f52',canat:Math.max(1,Math.round(l/2.5)),ad:.9}:{c:cul(P[0][1]+i,k),canat:Math.max(1,Math.round(l/.8)),ad:.06}]],cutii:[[l/2,Y(k)-1.27,.02,l/2+.02,.06,.04,'ten','#958b7d'],...(l>3?[.28,.86].map(q=>[l*q,Y(k)-.66,.012,.27,.27,.014,'ten','#8a4a42']):[])]}]}))}));
const f=(P,Q,y,ww,hh,bg,L,D=[])=>({pct:[P,Q],y,w:ww,h:hh,d:'firma',arg:{bg,L,P:D}}),puncte=(n,s)=>sir(n,i=>['o',.14+h(i,s)*.72,.36+h(i,s+7)*.4,.05+h(i,s+3)*.05,['#d8692f','#c23f36','#e0b04a','#7a9a3f','#8a4a2f','#efe6d2'][i%6]]);
const afis=(a,b,t,s,bg='#666b70')=>f([a,-14.93],[b,-14.93],.42,b-a,2.6,bg,[[t,.5,.15,.1,'#e0793f',.7,{f:'gros'}]],[...puncte(16,s)]);
const LDP=(P,Q,l)=>f(P,Q,3.42,l,.62,'#e9ece6',[['La doi pași',.5,.42,.62,'#7fae3a',.34,{f:'gros'}]],[]);
export const colt_doipasi={id:'colt_doipasi',o:[568.3,274],az:42,faraFise:1,inloc:[],faraFirme:['La doi paşi'],
  goleste:[dr(-77.5,-33.6,-35,-9),dr(-33.6,-26,-23,-8.4)],sol:[{m:'beton',h:.14,p:dr(-70,-33.8,-15.4,-10.2),c:'#b5aea2'}],linii:[],ziduri:[],garduri:[],
  pomi:[[15,-56.4,-10.6,32],[15,-44.9,-11.6,36],[15,-43.7,-11.4,30],[16,-41.2,-11.4,40],[15,-37.6,-11.8,34],[15,-52.6,-10.4,18]],
  obiecte:[...sir(5,i=>['tufis',-33+i*1.2,-13,i*47,.5,.12]),...sir(8,i=>['tufis',-69+i*1.5,-9.9,i*47,.34,.12]),...sir(9,i=>['tufis',-55+i*1.4,-9.9,i*47,.34,.12])],
  cladiri:[
    // parterele
    {id:'ma',P:[[-76.8,-34.4],[-76.8,-20.5],[-72.3,-15.6],[-64.7,-15.4],[-64.7,-34.4]],H:4.4,per:['car','#c98a6a'],soclu:[.15,'#8f897b'],acop:[{t:'terasa',atic:.02,am:'ten',ac:BT2}],lat:{0:{per:['ten','#5ea83c'],goluri:[[.6,3.4,.7,3.1,{c:'#e8ecec',canat:3,vit:1}],[3.8,5.6,.15,3.1,USA('#e8ecec',2,.85),'u'],[6,9.4,.7,3.1,{c:'#e8ecec',canat:4,vit:1}],[10.4,13.6,.7,3.2,{c:AL,canat:3,vit:1}]]},
      1:{goluri:[[.3,1.7,.75,3.3,{c:AL,canat:1,vit:1}],[1.9,4,.1,3.3,USA(AL,2,.75),'u'],[4.2,6.2,.75,3.3,{c:AL,canat:2,vit:1}]]},2:{goluri:[[.4,2.9,.75,3.3,{c:AL,canat:2,vit:1}]],cutii:[[5.5,2.2,.03,2.05,2.2,.03,'ten',BT],[4.4,1.6,.16,.28,.4,.14,'vop','#b9bcba'],[5.2,2.3,.1,.2,.3,.1,'vop','#c5c7c5'],[1.65,2,.04,.55,.75,.012,'ten','#4a8a4a'],[2.2,1.6,.05,.4,.55,.012,'ten','#c04a38'],[1.9,2.6,.055,.4,.35,.012,'ten','#e0b03a']]},3:{fara:1},4:{fara:1}}},
    {id:'mb',R:[-64.7,-54.6,-34.4,-15.9],H:4.3,per:['ten',BT],soclu:[.2,'#8f897b'],acop:[{t:'terasa',atic:.02,am:'ten',ac:BT2}],lat:{0:{fara:1},2:{fara:1},3:{},1:{goluri:[[.9,2.9,.15,3.1,USA('#5a2f28',2,.35),'u'],[4.7,8,.8,3.05,{c:'#d9b14a',canat:4,vit:1}],[8.4,9.8,.15,3.05,USA(AL,2,.85),'u']],cutii:[[8.3,.4,.03,3.75,.38,.03,'ten','#5a636e'],[4.55,1.7,.05,.09,1.7,.05,'ten','#d9a13a'],[9.95,1.7,.05,.09,1.7,.05,'ten','#d9a13a'],[4.2,.7,.2,.42,.32,.17,'vop','#dcdedc'],[2,3.35,.5,1.5,.06,.5,'ten','#8b8377']]}}},
    {id:'mc',P:[[-54.6,-34.4],[-54.6,-15],[-38.3,-15],[-35.8,-19.4],[-35.8,-34.4]],H:4.4,per:['ten',GR],soclu:[.2,'#5d6165'],acop:[{t:'terasa',atic:.15,am:'ten',ac:'#2f3235'}],lat:{0:{fara:1},4:{fara:1},
      1:{goluri:[[8.3,10.4,.12,2.9,USA('#1d1f22',2,.85),'u'],[11,11.8,1.3,2.4,{c:AL,canat:1}]],cutii:[[8.15,4.18,.05,8.15,.2,.06,'ten','#2f3235'],[14.9,1.75,.012,1.35,1.7,.014,'ten','#d5d7d8'],[14.4,1.3,.05,.32,.5,.06,'vop','#2a2d30'],[14.4,2.25,.05,.5,.16,.06,'vop','#dcdedf']]},
      2:{per:['ten','#cfd2d4'],cutii:[[2.5,4.18,.05,2.55,.2,.06,'ten','#2f3235'],[2.5,1.7,.02,.04,1.65,.03,'vop','#8a8d90']]},
      3:{per:['ten','#a99c86'],goluri:[[1.4,2.9,.15,2.9,USA('#8a7a4a',2,.6),'u'],[4,7,.8,2.9,{c:'#8a7a4a',canat:4,vit:1}],[8,11,.8,2.9,{c:AL,canat:3,vit:1}],[12.5,14,.15,2.9,USA('#5a2f28',2,.4),'u']]}}},
    // etajele turnului
    {id:'md',sus:1,y0:4.3,P:[[-76.6,-34.4],[-76.6,-20.6],[-72.2,-15.8],[-64.7,-15.6],[-64.7,-34.4]],H:24.4,per:['ten',BT],acop:[{t:'terasa',atic:.15,am:'ten',ac:'#8f8779'}],lat:{0:{cutii:[...brau(8.6,13.8,6)],goluri:[]},1:{goluri:w(.9,5.6,7,{ad:.2}).map((g,k)=>k===1?[...g.slice(0,4),{c:'#5f564b',canat:3,ad:.9}]:g)},2:{cutii:sir(5,i=>[3.75,Y(i+1)-1.1,.006,3.7,.015,.008,'ten','#9a9082'])},3:{fara:1},4:{goluri:[1.5,5,8.6].flatMap(u=>w(u,u+1.4,7))}}},
    {id:'me',sus:1,y0:4.2,R:[-64.7,-54.6,-34.4,-16.6],H:24.4,per:['ten',BT],acop:[{t:'terasa',atic:.15,am:'ten',ac:'#8f8779'}],lat:{0:{fara:1},2:{per:['ten','#a99f90']},3:{goluri:[1.5,5,8].flatMap(u=>w(u,u+1.4,7))},
      1:{goluri:[...w(.08,.62,7,{canat:1}),...w(6.75,8.7,7,{canat:2})],cutii:[...panou(0,.68,sir(7,k=>k)),...panou(6.6,8.85,[3,4,5,6]),...sir(3,k=>[[6.65,Y(k)+.35,.02,.09,1.32,.03,...CAR],[8.98,Y(k)+.35,.03,.14,1.32,.03,...CAR]]).flat()],aer:[[7.4,Y(1)+2],[7.2,Y(5)-.55]]}}},
    // etajele aripii
    {id:'mf',sus:1,y0:4.3,P:[[-54.6,-34.4],[-54.6,-16.2],[-41.7,-16.2],[-38.4,-15.5],[-36,-19.5],[-36,-34.4]],H:21.8,per:['ten',BT],acop:[{t:'terasa',atic:.15,am:'ten',ac:'#8f8779'}],lat:{0:{fara:1},1:{goluri:w(.55,2.2,6),cutii:panou(.4,2.35,sir(6,k=>k)),aer:[[1.7,Y(0)-.5],[1.8,Y(3)-.5]]},
      2:{cutii:[...brau(0,3.37,6),[1.68,5.7,.03,1.6,1.2,.03,...CAR]]},3:{goluri:w(.8,3.9,6,{ad:.2}).map((g,k)=>k===0?[...g.slice(0,4),{c:'#5f564b',canat:2,ad:.9}]:g),aer:[[4.1,Y(1)+.4]]},
      4:{goluri:[...w(1,1.9,6),...w(12.6,14,6)],cutii:[...panou(.7,2.3,sir(6,k=>k)),[.32,5.7,.03,.3,1.2,.03,...CAR]],aer:[[1.2,Y(0)-.5],[1.4,Y(2)-.5]]},5:{goluri:[2,6,10,14].flatMap(u=>w(u,u+1.4,6))}}},
    // coloanele de balcoane
    ...stiva('mg',[[-64,-16.7],[-64,-15.5],[-63.3,-14.75],[-58.9,-14.75],[-58.2,-15.3],[-58.2,-16.7]],[0,1,2,3,4],7,{2:[1]}),
    ...stiva('mh',[[-51.9,-16.3],[-51.9,-14.9],[-43.6,-14.9],[-42.4,-15.3],[-41.8,-16.2],[-41.8,-16.3]],[0,1,2,3],6),
    ...stiva('mi',[[-36.1,-22],[-35.1,-22.3],[-34.5,-23.2],[-34.5,-30],[-36.1,-30]],[0,1,2,3],6,{2:[2]}),
    ...stiva('mj',[[-76.5,-33.8],[-78,-33.8],[-78,-28.4],[-77.5,-27.3],[-76.5,-26.9]],[0,1,2,3],7,{1:[1]})],
  firme:[f([-59.9,-15.78],[-56.4,-15.78],3.2,3.5,.78,'#e6e9e6',[['Germino',.5,.54,.85,'#2f6b4c',.62,{f:'carte',it:1}]]),LDP([-54.4,-14.9],[-46.6,-14.9],7.8),LDP([-46.5,-14.9],[-38.4,-14.9],8.1),LDP([-38.2,-14.98],[-35.76,-19.27],4.9),
    f([-75.3,-18.72],[-73.7,-16.98],3.42,2.4,.7,'#eef0f0',[['Loteria Română',.45,.52,.5,'#2a3a6a',.76,{f:'gros'}]],[['o',.9,.42,.3,'#3f9a4a'],['o',.9,.66,.3,'#d8692f']]),
    afis(-54.2,-51.7,'Raftul de pofte',3),afis(-51.6,-49.1,'Coșul zilnic',11),afis(-49,-46.7,'Prospețime',19),f([-38.12,-15.12],[-37,-17.1],.42,2.2,2.6,'#d5d7d8',[['Raftul de pofte',.5,.14,.09,'#6a4a9a',.7,{f:'gros'}]],puncte(14,5)),f([-36.95,-17.2],[-35.85,-19.15],.42,2.2,2.6,'#d5d7d8',[['Coșul zilnic',.5,.14,.09,'#d8692f',.7,{f:'gros'}]],puncte(14,23))],
  anume({z,K,hex}){const c=(s,y,d,hs,hy,hd,M,k,a=0)=>{const e=K.la(s,d);z.cutie(e[0],y,e[1],K.ang(0)+a,hs,hy,hd,M,hex(k))};
    // panoul mare de reclamă, pe picior, copertina neagră a intrării, lada de înghețată, frigiderul și casetele cu numele băncii și al magazinului
    c(-47.6,1.6,-9.8,.13,1.6,.13,T,'#4a6470');c(-47.6,4.7,-9.8,1.9,1.35,.18,T,'#2f4a50',.9);c(-47.6,4.7,-9.8,1.78,1.22,.2,T,'#5f9a3a',.9);c(-47.6,4.9,-9.8,1.3,.42,.21,T,'#e8e4d8',.9);
    c(-45.2,3.08,-14.4,1.6,.12,.6,T,'#1d1f22');c(-42.2,.5,-14.5,.9,.45,.35,V,'#2a3f8a');c(-43.6,1,-14.6,.32,.95,.32,V,'#8f9698');c(-38.9,3.45,-14.55,.05,.5,.36,V,'#c23030');c(-54.8,3.4,-14.6,.06,.65,.4,T,'#e8ebe8');c(-54.8,3.35,-14.6,.065,.3,.3,T,'#7fae3a');
    for(const [a,b]of[[-70,-57.4],[-55.6,-42.4]])for(const d of[-9.4,-10.6])c((a+b)/2,.16,d,(b-a)/2,.14,.09,S.BETON,'#c5bfb2')}};
