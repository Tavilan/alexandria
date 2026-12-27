// Biserica albă de pe bulevard, cu turnul în opt laturi, și ce e în jurul ei: gardul cu stâlpi albi, casa parohială, chioșcurile de lumânări;
// peste drum, frizeria „La Sorin”, vila albă, blocul gri cu dungi cărămizii (1342) și pavilionul alb cu capete roșii (1353).
import {S} from '../materiale.js';
import {h,dr,sir} from './curte.js';import {cul} from './colt_br.js';import {USA} from './careu.js';
const T=S.TENCUIALA,V=S.VOPSEA,AL='#e2e5e5',AB='#e6e6e1',MR='#5a4034',NG='#26292c',BJ='#cdbb95',RS='#8e3a42';
const ZID=9.6,CO=14,P0=[[0,-7.2],[0,7.2],[15.6,7.2],[17.8,9.3],[21.6,9.1],[26,5.8],[28.6,2.9],[29.4,-.6],[28.3,-4.4],[21.6,-9.4],[17.8,-9.6],[15.4,-7.2]];
const L=i=>{const a=P0[i],b=P0[(i+1)%P0.length];return Math.hypot(b[0]-a[0],b[1]-a[1])},cor=i=>[[L(i)/2,ZID-.95,.05,L(i)/2+.03,.06,.07,'ten',BJ],[L(i)/2,ZID-.2,.12,L(i)/2+.08,.14,.14,'ten',AB],[L(i)/2,.45,.05,L(i)/2+.04,.45,.07,'ten','#b9ab92']];
const pil=us=>us.flatMap(u=>[-.32,.32].flatMap(e=>[[u+e,4.9,.05,.17,4,.06,'ten',AB],[u+e-.2,4.9,.055,.025,4,.05,'ten',BJ],[u+e+.2,4.9,.055,.025,4,.05,'ten',BJ]]));
const fer=u=>[u-.62,u+.62,2,5.4,{c:'#4a342a',canat:2,arc:1,vit:1}];
const turn=(r)=>sir(8,i=>{const a=-(i+.5)*Math.PI/4;return[3.6+Math.cos(a)*r,Math.sin(a)*r]});
const baraca=(id,R,H,c,ac,goluri={},x={})=>({id,R,H,per:['ten',c],soclu:[.3,'#8f8578'],acop:[ac],lat:{0:{},1:{},2:{},3:{},...goluri},...x});
export const biserica_alba={id:'biserica_alba',o:[597.8,383.1],az:69,faraFise:1,inloc:[1267,1268,1269,1270],faraFirme:[],
  goleste:[dr(-14,31,-21,11.5)],sol:[{m:'beton',h:.14,p:dr(-14,-.2,-3.2,3.4),c:'#b9b3a8'},{m:'beton',h:.14,p:dr(-1.6,30.6,7.2,10.8),c:'#b9b3a8'},{m:'beton',h:.14,p:dr(-1.6,30.6,-11,-7.2),c:'#b9b3a8'}],linii:[],ziduri:[],garduri:[],
  pomi:[[2,-3.6,-6,74],[2,-2.6,8.6,72],[4,-6,9.6,110],[4,2,12.6,72],[4,12,13.2,70],[7,-7.6,-14,96],[2,-9.6,-10.6,46]],
  obiecte:[...sir(9,i=>['tufis',-12+i*1.3,-4,i*47,.4,.12]),['tufis',6,11.8,20,.9,.12],['tufis',-4,11.6,70,.8,.12]],
  cladiri:[{id:'ra',P:P0,H:ZID,per:['ten',AB],lat:{
      0:{goluri:[[6,8.4,.3,3.4,{c:'#4a2e22',canat:2,arc:1},'u'],[2,3.4,.3,3,{c:'#4a2e22',canat:1,arc:1},'u'],[11,12.4,.3,3,{c:'#4a2e22',canat:1,arc:1},'u']],cutii:[...cor(0),...pil([.6,4.6,9.8,13.8])]},
      1:{goluri:[fer(6.3),fer(11.7)],cutii:[...cor(1),...pil([.6,3.9,9,14.7]),[2.3,6.3,.02,.42,.16,.03,'vop','#3a3a38']]},11:{goluri:[fer(3.7),fer(9.1)],cutii:[...cor(11),...pil([.7,6.4,11.5,14.8])]},
      ...Object.fromEntries([2,3,4,5,6,7,8,9,10].map(i=>[i,{goluri:[3,4,6,8,9].includes(i)?[fer(L(i)/2)]:[],cutii:[...cor(i),...pil([.05])]}]))}},
    {id:'rt',sus:1,y0:11.5,P:turn(2.3),H:20.2,per:['ten',AB],lat:Object.fromEntries(sir(8,i=>[i,{goluri:[[.56,1.2,15.6,17.6,{c:'#5a5e62',canat:1,arc:1,vit:1}]],cutii:[[.88,18.75,.02,.24,.24,.03,'vop','#4a4e52'],[.88,18.75,.03,.14,.14,.03,'ten','#9fb0ba'],[.03,15.8,.03,.05,4.3,.05,'ten','#d5d5d0']]}]))},
    // chioșcurile de lumânări și casa parohială
    baraca('rk',[-7.4,-3.2,-9.8,-5.8],2.9,'#ddd2bc',{t:'4',mat:'tab',c:MR,h:1.7,ov:.6,pazie:'#3f2c24',sub:'#8a6a50'},{0:{goluri:[[.5,1.7,.7,2.4,{c:MR,canat:2,arc:1}],[2.2,3.4,.7,2.4,{c:MR,canat:2,arc:1}]]},1:{goluri:[[1.4,2.7,.2,2.4,{c:MR,canat:2,arc:1},'u']]}}),
    {id:'rk2',sus:1,y0:3.6,R:[-6.1,-4.5,-8.6,-7],H:5.8,per:['ten','#e2d9c6'],acop:[{t:'4',mat:'tab',c:'#6a3a34',h:1.1,ov:.4,pazie:'#3f2c24',sub:'#8a6a50'}],lat:Object.fromEntries([0,1,2,3].map(i=>[i,{goluri:[[.4,1.2,4.2,5.4,{c:'#3a2c26',canat:1,arc:1}]]}]))},
    baraca('rl',[-10.4,-6.4,3.2,6.8],2.9,'#ddd2bc',{t:'4',mat:'tab',c:MR,h:1.5,ov:.7,pazie:'#3f2c24',sub:'#8a6a50'},{0:{goluri:[[.4,1.7,.9,2.5,{c:MR,canat:2,arc:1}],[2,3.2,.9,2.5,{c:MR,canat:2,arc:1}]],cutii:[[1.8,.45,.03,1.8,.45,.03,'ten','#8a3f34']]},1:{goluri:[[.5,1.7,.9,2.5,{c:MR,canat:2,arc:1}],[2.2,3.4,.9,2.5,{c:MR,canat:2,arc:1}]],cutii:[[2,.45,.03,2,.45,.03,'ten','#8a3f34']]}}),
    baraca('rp',[9.2,23.8,-20.4,-13.8],3.3,'#ddd6c4',{t:'4',mat:'tab',c:'#5a4a44',h:2,ov:.5,pazie:'#3f2c24',sub:'#a08a70'},{1:{goluri:[[1.4,2.8,1,2.5,{c:MR,canat:2}],[5,6.1,.2,2.5,USA(MR,1,.3),'u'],[8,9.4,1,2.5,{c:MR,canat:2}],[11.4,12.8,1,2.5,{c:MR,canat:2}]]},0:{goluri:[[2,3.4,1,2.5,{c:MR,canat:2}]]}})],
  firme:[],
  anume({z,K,hex,V3}){const c=(s,y,d,hs,hy,hd,M,k)=>{const e=K.la(s,d);z.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,M,hex(k))},v=(s,d,y)=>V3(K.la(s,d),y),RF='#5c4238';
    // acoperișul: coamă dreaptă deasupra navei, evantai peste altar, streașină cu căpriori
    const n=P0.length,cx=12,af=P0.map(([s,d])=>{const l=Math.hypot(s-cx,d)||1;return s<.01?[-.55,Math.sign(d)*7.85]:s<16&&Math.abs(d)<7.3?[s,Math.sign(d)*7.85]:[s+(s-cx)/l*.65,d+d/l*.65]}),cm=P0.map(([s])=>Math.min(19.5,Math.max(-.55,s<.01?-.55:s)));
    for(let i=1;i<n;i++){const a=af[i],j=(i+1)%n,b=af[j],ra=v(cm[i],0,CO),rb=v(cm[j],0,CO),A=v(a[0],a[1],ZID+.05),B=v(b[0],b[1],ZID+.05);z.quad(A,B,rb,ra,S.TABLA,hex(RF));z.quad(B,A,ra,rb,S.TABLA,hex(MR));const l=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.max(2,Math.round(l/.55));for(let k=0;k<m;k++){const t=(k+.5)/m,s=a[0]+(b[0]-a[0])*t,d=a[1]+(b[1]-a[1])*t,q=Math.hypot(s-cx,d)||1;c(s-(Math.abs(d)>7&&s<16?0:(s-cx)/q*.3),ZID-.02,d-(Math.abs(d)>7&&s<16?Math.sign(d)*.3:d/q*.3),.05,.07,.05,T,'#6a4a3a')}}
    // frontonul alb cu cruce și pazia maro
    for(const s of[-.02,.3]){z.quad(v(s,-7.2,ZID),v(s,7.2,ZID),v(s,.02,CO-.12),v(s,-.02,CO-.12),T,hex(AB));z.quad(v(s,7.2,ZID),v(s,-7.2,ZID),v(s,-.02,CO-.12),v(s,.02,CO-.12),T,hex(AB))}
    for(let i=0;i<14;i++)for(const e of[-1,1]){const t=(i+.5)/14;c(-.5,ZID+.02+t*(CO-ZID),e*7.85*(1-t),.06,.17,.32,T,'#4a342a')}
    c(-.1,ZID+2.2,0,.05,.62,.07,T,'#6a5a4c');c(-.1,ZID+2.4,0,.05,.07,.3,T,'#6a5a4c');c(-.12,ZID+.12,0,.18,.1,7.3,T,'#4a342a');
    // medalioanele pictate de pe fațadă
    for(const [d,k]of[[-3.6,'#c98a3a'],[0,'#b8923f'],[3.6,'#c98a3a']]){c(-.04,5.9,d,.04,.62,.62,T,k);c(-.07,5.95,d,.04,.36,.26,T,'#8a4a34');c(-.1,6.2,d,.03,.16,.16,T,'#e0bd8c')}
    // streașina turnului, bulbul de tablă maro și crucea
    const q=K.la(3.6,0),b=hex('#4a332b');z.strung(q[0],q[1],[[2.35,20.05],[2.95,20.1],[2.95,20.25],[1.15,21.25]],8,S.TABLA,b,{fatetat:1});
    z.strung(q[0],q[1],[[1.1,21.1],[1.0,21.9],[1.35,22.1],[1.72,22.65],[1.72,23.1],[1.35,23.7],[.75,24.05],[.42,24.3],[.42,24.9],[.55,25],[.3,25.5],[.07,26.3],[0,26.4]],16,S.TABLA,b);
    c(3.6,27.1,0,.035,.85,.035,V,'#3a3230');c(3.6,27.35,0,.035,.04,.34,V,'#3a3230');
    for(let i=0;i<4;i++)c(-.5,(4-i)*.074,0,.5+i*.34,(4-i)*.074,1.9+i*.2,S.BETON,'#b5aea2');
    // felinarele din curte
    for(const [s,d]of[[-10.8,-3.6],[-3.4,4],[-3.4,-3.8]]){c(s,1.3,d,.035,1.3,.035,V,NG);c(s,2.75,d,.13,.17,.13,V,'#d9dcd4');c(s,2.96,d,.16,.04,.16,V,NG)}
  }};
// ---------------------------------------------------------------- partea de peste drum și gardul bisericii
const Y=k=>1.95+k*2.72,w=(u,l,k,o={})=>[u,u+l,Y(k),Y(k)+1.35,{c:cul(Math.round(u*2)+510,k),canat:l>1.8?3:l>1?2:1,...o}];
// o latură a blocului gri: coloane [poziție, lățime, panouri cărămizii]
const lat42=(rev)=>{const C=sir(5,i=>[[1+i*9.6,.9,0],[2.7+i*9.6,1.6,i%2?1:0],[5.2+i*9.6,2.2,1],[8.3+i*9.6,1.5,0]]).flat().filter(q=>q[0]+q[1]<47.6),m=(u,l)=>rev?48.2-u-l:u;return{goluri:[...C.flatMap(([u,l])=>sir(5,k=>k===0&&l===1.5&&u%3<1.5?[m(u,l),m(u,l)+l,.15,2.5,USA('#5a3a30',2,.5),'u']:w(m(u,l),l,k))),],
  cutii:[...C.flatMap(([u,l,r])=>r?sir(5,k=>[m(u,l)+l/2,Y(k)-.68,.02,l/2+.03,.62,.025,'ten',RS]):[]),[24.1,14.55,.04,24.1,.28,.05,'ten',RS],...sir(4,i=>[m(9.4+i*9.6,0),7.2,.02,.05,7.2,.03,'ten','#8a857b'])],aer:sir(9,i=>[m(4.4+i*5.1,0),Y(1+i%4)-.5])}};
const gard=(a,b,d,pas,r=[])=>({a,b,d,pas,r});
export const bulevard_sud={id:'bulevard_sud',o:[587.4,398.7],az:132,peDale:1,faraFise:1,inloc:[1271,1342,1345,1350,1351,1353,1354],faraFirme:[],
  goleste:[dr(-28,26,-4,20.4),dr(17,27,-19,1),dr(-42,-25,28.8,93),dr(-68,-37.5,18.6,47),dr(-37.4,-28.5,20.6,28.7),dr(-21.6,-3,26,56),dr(-27,-3,56,81)],
  sol:[{m:'pavele',h:.13,p:dr(-28,26,.4,3.2),c:'#a39c92'},{m:'beton',h:.14,p:dr(-14.8,-11,-6,.6),c:'#b9b3a8'},{m:'asfalt_vechi',h:.1,p:dr(-58,-38,37,46),c:'#8d8a84'}],linii:[],ziduri:[],
  garduri:[{p:[[-27.8,0],[-14.8,0]],t:'placi',h:1.9},{p:[[-11,0],[25,0]],t:'placi',h:1.9},{p:[[-64,21.4],[-44,21.4]],t:'placi',h:1.8},{p:[[-44,21.8],[-36,21.8]],t:'scanduri',h:1.9,c:'#2f6b4c',sem:4},{p:[[-64,21.4],[-64,37.6]],t:'placi',h:1.8},{p:[[-20.4,27],[-20.4,54]],t:'placi',h:1.3},{p:[[-23.6,71],[-23.6,79]],t:'scanduri',h:1.5,c:'#5a3a30',sem:9}],
  pomi:[[5,-8,-2.3,122],[0,-24.6,-2.4,86],[7,-61,19.6,66],[7,-56.6,19.6,70],[7,-52.2,19.6,68],[7,-47.8,19.6,72],[0,-20.6,-3,60],[4,1.6,-2.6,72],[4,8.4,-3,78],[4,14,-3.2,70],[0,-46,41,42],[4,-41.6,50,90],[4,-42,66,110],[4,-41.6,82,84],[15,-34.6,30.6,34]],
  obiecte:[...sir(12,i=>['tufis',-27+i*4.4,-1.3,i*47,.6,.12]),...sir(10,i=>['tufis',-41.2,47+i*4.6,i*53,.7,.12]),...sir(6,i=>['tufis',-19.7,29+i*4.6,i*61,.5,.12]),['sedan',-22.2,36,90,1,.1,'#e8eaea'],['hatch',-22.3,43.5,90,1,.1,'#23407a'],['logan',-22.2,50,90,1,.1,'#23262a'],['break_',-54,43,20,1,.1,'#c9cdd0'],['logan',-50.6,43,18,1,.1,'#e8eaea'],['hatch',-47.4,43,22,1,.1,'#1d2024']],
  cladiri:[
    {id:'sa',R:[-40.1,-27,43.4,91.6],H:14.9,per:['ten','#b5b0a5'],soclu:[.5,'#8a857b'],acop:[{t:'4',mat:'tab',c:'#8fa3ad',h:4.4,ov:.1,pazie:RS,sub:'#b5b0a5'}],lat:{0:lat42(0),2:lat42(1),1:{},3:{cutii:[[.2,7.4,.03,.2,7.4,.04,'ten',RS],[12.9,7.4,.03,.2,7.4,.04,'ten',RS],[6.55,14.6,.03,6.55,.25,.05,'ten',RS]],aer:[[7.6,6]]}}},
    // pavilionul alb cu lamele și capete roșii
    {id:'sb',R:[-61.8,-42,25.9,36.6],H:8.3,per:['ten','#e2e2de'],soclu:[.3,'#8a857b'],acop:[{t:'terasa',atic:.15,am:'ten',ac:'#6a3a34'}],lat:{0:{per:['ten','#a8404a'],cutii:[[2.2,4.1,.05,.05,4.1,.05,'tab','#5a2f30'],[8.6,4.1,.05,.05,4.1,.05,'tab','#5a2f30']]},2:{per:['ten','#a8404a']},
      1:{goluri:sir(11,i=>[[.35+i*1.38,1.3+i*1.38,1.1,2.95,{c:'#4a5a78',canat:2}],[.35+i*1.38,1.3+i*1.38,4.4,7,{c:'#4a5a78',canat:2,sus:.8}]]).flat(),cutii:[...sir(12,i=>[.15+i*1.38,3.9,.28,.07,3.7,.28,'ten','#eeeeea']),[7.7,7.75,.4,7.75,.4,.42,'ten','#eeeeea'],[17.7,4.15,.04,2.1,4.15,.05,'ten','#a8404a'],[4.4,4,.6,.05,3.8,.05,'tab','#3a3034'],[12.7,4,.6,.05,3.8,.05,'tab','#3a3034']],aer:[[3.4,3.6],[10.4,3.5]]},
      3:{goluri:sir(6,i=>[[2+i*2.8,3+i*2.8,1.6,2.6,{c:AL,canat:2}],[2+i*2.8,3+i*2.8,4.9,5.9,{c:AL,canat:2}]]).flat(),cutii:[[1,4.15,.04,1,4.15,.05,'ten','#a8404a'],[19,4.15,.04,.8,4.15,.05,'ten','#a8404a']]}}},
    // frizeria
    {id:'sc',R:[-35.6,-31.3,22.4,25.2],y0:0,H:3.3,per:['ten','#c5c2b8'],soclu:[.55,'#8a857b'],acop:[{t:'sopron',jos:3,h:.25,ov:.35,mat:'tab',c:'#5a4038',pazie:'#4a342c'}],lat:{0:{},1:{},2:{},3:{goluri:[[.2,1.2,.6,2.8,USA('#dfe2e0',1,.6),'u'],[1.75,2.85,1.6,2.65,{c:'#5a5650',canat:1}]],cutii:[[2.3,2.95,.12,.62,.22,.12,'tab','#8a4038']]}}},
    // vila albă cu balcoane
    {id:'sd',R:[-18.5,-9.4,28.4,54],H:6.6,per:['ten','#d5d4d2'],soclu:[.3,'#9a958c'],acop:[{t:'4',mat:'tab',c:'#4a4442',h:2.6,ov:.55,pazie:'#3a302c',sub:'#b5aca0'}],lat:{
      0:{goluri:[1.4,4.6,18.2,22].flatMap((u,i)=>[[u,u+(i%2?1:1.9),1.1,2.4,{c:AL,canat:2}],[u,u+(i%2?1:1.9),4.2,5.5,{c:AL,canat:2}]]).concat([[8.4,10.2,.5,2.6,{c:AL,canat:2}],[8.4,10.2,3.6,5.6,{c:AL,canat:2},'u'],[13.6,15.4,3.6,5.6,{c:AL,canat:2},'u'],[13.6,15.4,.5,2.6,{c:AL,canat:2}]]),cutii:[[7.2,3.3,.06,.06,3.3,.06,'tab','#4a3a34'],[17,3.3,.06,.06,3.3,.06,'tab','#4a3a34']],aer:[[6.4,2.3]]},
      3:{goluri:[[1.4,2.8,1.1,2.4,{c:AL,canat:2}],[5.6,7,1.1,2.4,{c:AL,canat:2}],[1.4,2.8,4.2,5.5,{c:AL,canat:2}],[5.6,7,4.2,5.5,{c:AL,canat:2}]]},1:{},2:{goluri:[3,8,13,18].map(u=>[u,u+1.4,4.2,5.5,{c:AL,canat:2}])}}},
    {id:'se',sus:1,y0:6.6,R:[-17,-15.2,36.4,38.4],H:8.3,per:['ten','#6a625c'],acop:[{t:'2',ax:'s',mat:'tab',c:'#4a4442',h:.6,ov:.2,timpan:'#6a625c',pazie:'#3a302c'}],lat:{0:{goluri:[[.4,1.6,7,8.1,{c:AL,canat:2}]]}}},
    // casa cu turnulețe din capătul străzii
    {id:'sf',R:[-22,-4.5,71,79.4],H:5.6,per:['ten','#d3c193'],soclu:[.4,'#8a7a60'],acop:[{t:'4',mat:'tab',c:'#a9aeb0',h:2,ov:.5,pazie:'#6a5a44',sub:'#b5a684'}],lat:{0:{goluri:[[1,2.4,1,2.5,{c:MR,canat:2}],[5.4,6.8,1,2.5,{c:MR,canat:2}],[1,2.4,3.8,5,{c:MR,canat:2}],[5.4,6.8,3.8,5,{c:MR,canat:2}]]},1:{},2:{},3:{goluri:[[2,3.4,3.8,5,{c:MR,canat:2}],[7,8.4,3.8,5,{c:MR,canat:2}],[12,13.4,3.8,5,{c:MR,canat:2}]]}}},
    {id:'sg',R:[-23.8,-19,60.4,69.6],H:2.5,per:['ten','#6a4a3a'],acop:[{t:'sopron',jos:0,h:.8,ov:.3,mat:'tab',c:'#7a5a4a',pazie:'#4a342c'}],lat:{0:{},1:{},2:{},3:{}}},
    // șopronul gri din parcare și casa cu olane cenușii de lângă curtea bisericii
    {id:'sh',R:[-66.3,-58,38.4,45.8],H:2.9,per:['ten','#8d8a84'],acop:[{t:'sopron',jos:1,h:.9,ov:.25,mat:'tab',c:'#5a3f36',pazie:'#4a342c'}],lat:{0:{},1:{goluri:[[1,3.6,.1,2.4,{c:'#4a3f4a',canat:2}],[4.4,7,.1,2.4,{c:'#4a3f4a',canat:2}]]},2:{},3:{}}},
    {id:'si',R:[18.5,25.3,-17.9,-1.2],H:3,per:['ten','#dcdad2'],soclu:[.3,'#8a857b'],acop:[{t:'4',mat:'tab',c:'#6f7378',h:1.6,ov:.45,pazie:'#4a4442',sub:'#b5aca0'}],lat:{1:{goluri:[[2,3.3,1,2.3,{c:MR,canat:2}]]},0:{goluri:[2,5.4,8.8,12.2].map(u=>[u,u+1.3,1,2.3,{c:MR,canat:2}])},2:{},3:{}}}],
  firme:[{pct:[[-34.1,22.33],[-35.5,22.33]],y:2.05,w:1.4,h:1.05,d:'firma',arg:{bg:'#23384a',L:[['La Sorin',.5,.3,.34,'#e8dcc0',.8,{f:'carte',it:1}]],P:[['o',.5,.72,.2,'#c9a07a'],['r',.3,.52,.4,.12,'#1a1c1e']]}},{pct:[[-34.1,22.33],[-35.5,22.33]],y:.95,w:1.4,h:1.02,d:'firma',arg:{bg:'#dcdad2',L:[['FRIZERIE LA SORIN',.5,.2,.2,'#a83a30',.92,{f:'gros'}]],P:[['r',.16,.62,.68,.1,'#b8784a'],['r',.2,.44,.5,.1,'#3a3230']]}},
    {pct:[[-32.75,22.33],[-33.15,22.33]],y:.8,w:.42,h:1.5,d:'firma',arg:{bg:'#e2e0d8',L:sir(6,i=>['BARBER'[i],.5,.1+i*.16,.13,i%2?'#a83a30':'#23384a',.7,{f:'gros'}]),P:[]}}],
  anume({z,K,hex}){const c=(s,y,d,hs,hy,hd,M,k)=>{const e=K.la(s,d);z.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,M,hex(k))};
    // gard cu stâlpi și fier: arcuit la biserică, drept la pavilion
    const fier=(a,b,d,n,x)=>{const p=(b-a)/n;for(let i=0;i<=n;i++){const s=a+i*p;c(s,x.h/2,d,.19,x.h/2,.19,T,x.c);c(s,x.h+.05,d,.25,.05,.25,T,x.cap);if(i===n)break;const m=s+p/2,W=p/2-.19;c(m,.3,d,W,.3,.11,T,x.c);if(x.br)c(m,.63,d,W,.035,.15,T,x.br);c(m,.85,d,W,.02,.02,V,NG);c(m,1.45,d,W,.02,.02,V,NG);const N=Math.round(W*2/.15);for(let j=0;j<N;j++){const t=(j+.5)/N*2-1,top=x.arc?x.h-.28+.36*Math.sqrt(1-t*t*.96):x.h-.1;c(m+t*W,(.65+top)/2,d,.011,(top-.65)/2,.011,V,NG);if(x.arc)c(m+t*W,top-.18,d,.08,.02,.02,V,NG)}}};
    const B={h:2.15,c:'#e4e4e0',cap:'#9a5240',br:'#9a5240',arc:1},G={h:1.85,c:'#9a948a',cap:'#8a847a'};fier(-27.8,-14.8,0,5,B);fier(-11,25,0,13,B);
    // poarta
    for(const s of[-14.8,-11]){c(s,1.3,0,.26,1.3,.26,T,'#e4e4e0');c(s,2.66,0,.34,.07,.34,T,'#9a5240')}for(let i=0;i<22;i++)c(-14.4+i*.145,1.25,0,.011,1.1,.011,V,NG);for(const y of[.3,1.3,2.2])c(-12.9,y,0,1.6,.022,.022,V,NG);
    fier(-64,-44,21.4,8,G);
    {const n=6,p=16.2/n;for(let i=0;i<=n;i++){const d=21.4+i*p;c(-64,.95,d,.2,.95,.2,T,'#9a948a');if(i<n){for(const y of[.5,1.6])c(-64,y,d+p/2,.02,.02,p/2,V,'#2a2024');for(let j=0;j<17;j++)c(-64,.95,d+.25+j*(p-.4)/17,.012,.8,.012,V,'#2a2024')}}}
    // gardul de beton al vilei
    {const n=13,p=27/n;for(let i=0;i<=n;i++){const d=27+i*p;c(-20.4,.75,d,.07,.75,.07,T,'#a8a298');if(i<n)c(-20.4,.62,d+p/2,.03,.6,p/2-.07,T,'#b9b3a8')}}
    // balcoanele vilei, cu balustradă
    for(const d of[37.7,42.9]){c(-19.1,3.5,d,.62,.07,1.5,T,'#c5c1b8');for(let i=0;i<13;i++)c(-19.68,4,d-1.45+i*.242,.015,.45,.015,V,'#8a8d90');c(-19.68,4.45,d,.025,.025,1.5,V,'#8a8d90')}
    // turnulețele casei, treapta frizeriei, tufa agățată de gard, stâlpul de lemn
    for(const s of[-20,-14.5]){const e=K.la(s,72.6);z.strung(e[0],e[1],[[.95,5.6],[.95,6.6],[1.2,6.65],[.5,7.4],[.42,8],[.12,8.5],[0,9.1]],8,S.TABLA,hex('#a9aeb0'),{fatetat:1})}
    c(-31.8,.13,21.9,.75,.13,.5,S.BETON,'#a8a298');c(-31.8,.36,22.15,.65,.12,.28,S.BETON,'#a8a298');c(-19.6,4,25.4,.13,4,.13,T,'#5a4a3f');c(-6.6,4,1.2,.13,4,.13,T,'#5a4a3f');
  }};
