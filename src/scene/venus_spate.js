// Spatele blocului cu Mobila (7649), spre parcarea de pe Carpați: aripa dinspre Burnas, treptele de balcoane, casele scărilor, turnurile cu ieșind de beton
// și clădirea joasă cu China Mega Shop și Profi. Rama e cea de la pompieri; cotele sunt citite din fotografiile din parcare.
import {S} from '../materiale.js';import '../desene_carpati.js';
import {dr,lum,sir} from './curte.js';import {cul} from './colt_br.js';
const O=[-10.5,-221.5],AZ=132,Y=k=>6.3+k*2.65,CR='#f4eddb',GB='#d9cfbe',BR='#b5ac9f',ALB='#ebe7de',BAZA='#f0ede6',MOV='#d9c4ae',MOV2='#aca095',AL='#e6e8e8',V=S.VOPSEA;
const acop={t:'sopron',jos:3,h:1.6,ov:.35,mat:'tab',c:'#5a4d44',pazie:'#4a3a32'},terasa={t:'terasa',atic:.12,am:'ten',ac:'#9b9388'};
// o porțiune de fațadă spre parcare: F ferestre [s, s, etaj, etaj, canaturi], B brâie mai închise la fiecare etaj
const buc=(id,s0,s1,d0,d1,H,c,F,o={})=>({id,...(o.y0?{sus:1,y0:o.y0}:{}),R:[s0,s1,d0,d1],H,per:['ten',c],...(o.y0?{}:{soclu:[o.baza??4.6,o.cb||BAZA,'ten']}),acop:[o.ac||terasa],lat:{0:{},2:{},1:{fara:1},...(o.lat||{}),3:{
  goluri:[...F.flatMap(([a,b,k0,k1,n,dy=0,hh=1.2])=>sir(k1-k0+1,j=>[s1-b,s1-a,Y(k0+j)+dy,Y(k0+j)+dy+hh,{c:cul(a,k0+j),canat:n||2}])),...(o.g||[]).map(([a,b,...r])=>[s1-b,s1-a,...r])],
  cutii:[...(o.B?sir(Math.floor((H-7.9)/2.65)+1,k=>[(s1-s0)/2,7.95+k*2.65,.015,(s1-s0)/2,.2,.02,'ten',BR]):[]),...(o.par||[]).flatMap(([a,b,k0,k1,cc])=>sir(k1-k0+1,j=>[s1-(a+b)/2,Y(k0+j)-.6,.02,(b-a)/2,.55,.03,'ten',cc])),...(o.cut||[])],aer:(o.aer||[]).map(([s,k,dy=-.45])=>[s1-s,Y(k)+dy])}}});
const mic=(a,b,y)=>[a,b,y,y+.5,{c:'#3a3630',canat:1}];
// clădirea joasă: tencuială mov-bej, dungă închisă sub atic, brâu cu țevi la jumătate
const jos=(id,s0,s1,H,g,o={})=>({id,R:[s0,s1,31,36.6],H,per:['ten',MOV],acop:[{t:'terasa',atic:.1,am:'ten',ac:'#8b8179'}],lat:{0:{},1:{fara:1},2:{},...(o.lat||{}),3:{goluri:g.map(([a,b,...r])=>[s1-b,s1-a,...r]),cutii:[[(s1-s0)/2,H-1.1,.01,(s1-s0)/2,.3,.012,'ten',MOV2],[(s1-s0)/2,4.05,.03,(s1-s0)/2,.09,.05,'ten','#8f867d'],[(s1-s0)/2,4.3,.12,(s1-s0)/2,.03,.03,'vop','#c9a84a'],[(s1-s0)/2,3.8,.12,(s1-s0)/2,.015,.015,'vop','#26272a'],...(o.cut||[])]}}});
const T=(id,s,H)=>[ // casa scării ieșită în afară, cu ferestre mici, și placa de beton din vârf
  buc(id,s-2.1,s+2.1,33.6,45,H,'#d3ccbf',[[s-.6,s+.7,1,7,2,-.2,.55]],{B:1,ac:terasa}),
  {id:id+'b',sus:1,y0:H-1.2,R:[s-1.5,s+1.5,29.2,35.4],H:H+1.6,per:['bet','#a9a59c'],acop:[{t:'terasa',atic:.05,am:'bet',ac:'#8f8b83'}],lat:{0:{},1:{},2:{},3:{}}}];
export const venus_spate={id:'venus_spate',o:O,az:AZ,peDale:1,faraFise:1,inloc:[],faraFirme:[],goleste:[dr(12.5,109,29,41.5),dr(24.5,58,36.5,42),dr(50,62,13,30),dr(60,131,24.2,42)],
  sol:[{m:'asfalt_vechi',h:.15,p:dr(24.2,58,29,42),c:'#8d8881'},{m:'asfalt_vechi',h:.15,p:dr(58,112,27.5,31),c:'#8d8881'},{m:'asfalt_vechi',h:.15,p:dr(108,131,31,41.5),c:'#8d8881'}],linii:[],garduri:[],ziduri:[],pomi:[],
  obiecte:[...[['sedan',33.5,'#1b1c20'],['suv',36.4,'#e6e8e8'],['logan',39.4,'#25262b'],['hatch',42.3,'#3a3b40'],['sedan',45.2,'#8a8d90'],['break_',48.1,'#17181b'],['clio',57,'#1d3a36']].map(([t,s,c],i)=>[t,s,34.4+(i%3)*.15,i%2?90:-90,1,.15,c]),...[['hatch',66.2,'#25489a'],['clio',71.6,'#c9cbcd'],['logan',77.6,'#dfe1e2'],['sedan',88,'#8f9499'],['duba',94.6,'#eceded'],['suv',103,'#202227']].map(([t,s,c],i)=>[t,s,29.5,i%2?0:180,1,.15,c])],
  cladiri:[
    // aripa dinspre Burnas: calcan cu fâșii de tablă, bază galbenă, balcoane teșite spre parcare
    buc('vA',13.7,24.2,30.5,45,24,'#cfc6b3',[],{g:[mic(18.4,18.9,10.4),mic(18.4,18.9,13.1),mic(18.4,18.9,15.8),mic(18.4,18.9,18.5),mic(18.4,18.9,21.2)],cut:[[7.9,16.4,.015,2.6,5.4,.02,'ten','#a39b90'],...sir(4,k=>[7.9,12.7+k*2.65,.03,2.6,.28,.02,'ten','#d6cdba']),[5.25,9.2,.02,5.25,1.7,.03,'ten','#dccb94'],[5.25,7.3,.02,5.25,.06,.05,'ten','#8f867b']],ac:{...acop,h:1.2},
      lat:{0:{goluri:sir(5,i=>2+i*2.8).flatMap(u=>sir(6,k=>[u,u+1.3,Y(k),Y(k)+1.2,{c:cul(u,k),canat:2}]))},2:{goluri:[[11,12.2],[12.9,13.8]].flatMap(([a,b])=>sir(6,k=>[a,b,Y(k),Y(k)+1.2,{c:cul(a,k),canat:2}])),aer:[[10.6,Y(4)],[10.6,Y(2)]]}}}),
    {id:'vB',sus:1,y0:8,P:[[24.1,40.4],[26.4,39.2],[26.4,34.6],[24.1,33.4]],H:23.6,per:['ten',CR],acop:[terasa],lat:{0:{goluri:[1,3,4,5].map(k=>[.2,2.4,Y(k)-.05,Y(k)+1.25,{c:cul(2,k),canat:2}])},1:{goluri:[1,2,3,4,5].map(k=>[.1,4.5,Y(k)-.05,Y(k)+1.25,{c:cul(k,k),canat:k===4?3:4}]),aer:[[2.2,Y(2)-.5]]},2:{},3:{fara:1}}},
    // colțul retras, cu intrarea acoperită
    buc('vC',24.2,31.3,42.2,46,23.4,GB,[[25.6,27.4,0,5,3],[29.3,29.8,1,5,1,.3,.6]],{B:1}),
    {id:'vCt',R:[28,31.2,43.5,47],sus:1,y0:23,H:26.4,per:['ten','#a7a39b'],acop:[terasa],lat:{0:{},1:{},2:{},3:{}}},
    {id:'vCi',R:[27.4,31.4,38.2,42.4],H:3.3,per:['ten',BAZA],acop:[{t:'sopron',jos:3,h:.7,ov:.3,mat:'tab',c:'#4a3a30',pazie:'#3a2c24'}],lat:{3:{goluri:[[.7,2.4,.2,2.4,{c:'#d9dbdb',canat:2},'u']]}}},
    // blocul ieșit în afară, cu loggii închise pe colț de la etajul al doilea în sus
    buc('vD',31.3,38.5,40.5,46,25.6,CR,[[32.6,33.7,1,6,1,.15],[35.3,37.4,0,1,3]],{g:[mic(32.2,32.6,7),mic(33,33.4,7),mic(32,32.4,3.6),mic(33,33.4,3.6),[36,37.4,.6,2.6,{c:'#8f9294',canat:2}]],aer:[[32.9,5],[32.9,4],[37.6,1]],cut:[[3.6,7.75,.02,3.6,.05,.05,'ten','#9d9486']],lat:{0:{},2:{aer:[[3.2,9]]}}}),
    {id:'vDb',sus:1,y0:Y(2)-1.35,R:[34.6,38.75,39.3,42],H:25.4,per:['ten',CR],acop:[terasa],lat:{0:{},1:{fara:1},3:{goluri:sir(5,j=>[.2,j?3.95:2.6,Y(2+j)-.05,Y(2+j)+1.2,{c:cul(j,3),canat:j?5:3}]),cutii:sir(5,j=>[2.07,Y(2+j)-1.2,.015,2.07,.05,.02,'ten','#a89f8f'])},2:{goluri:sir(4,j=>[.3,2.3,Y(3+j)-.05,Y(3+j)+1.2,{c:AL,canat:2}])}}},
    // treapta îngustă, apoi blocul cu loggii
    buc('vE',38.5,41.2,42.4,46,22.6,CR,[[39.2,40.4,1,5,2]],{g:[mic(38.9,39.3,7),mic(39.7,40.1,7),mic(40.5,40.9,7),mic(38.9,39.3,3.6),mic(39.7,40.1,3.6),mic(40.5,40.9,3.6)],aer:[[40.7,2],[39.6,5]],ac:{...acop,h:1.6}}),
    buc('vF',41.2,49,41.7,46,23,CR,[[46.6,47.9,0,5,2],[42.7,44.6,0,1,3]],{aer:[[47.2,5],[47.3,4],[43.6,1]],cut:[[2.4,7.7,.02,2.4,.06,.05,'ten','#9d9486'],[5.4,2.1,.02,.7,1.1,.02,'vop','#cfcdc6']],g:[[45.5,46.4,1.2,2.5,{c:'#3a3b3d',canat:2}]],ac:acop}),
    {id:'vFb',sus:1,y0:Y(2)-1.4,R:[41.1,45.6,40.6,42],H:23,per:['ten',CR],acop:[{...acop,h:.3}],lat:{0:{},1:{fara:1},2:{},3:{goluri:sir(4,j=>[.3,4.1,Y(2+j)-.05,Y(2+j)+1.3,{c:j?AL:'#3a2824',canat:j?5:3}]),cutii:[[2.25,Y(3)-.7,.02,2.25,.55,.02,'ten','#d8d0bd'],[2.25,Y(2)-1.32,.02,2.25,.08,.03,'ten','#7d7468']]}}},
    // calcanul cu dungi, casa scării retrasă, coloana subțire
    buc('vG',49,51.8,41.7,46,25.4,'#cdc4b4',[],{B:1,cut:[[1.3,14,.05,.03,10,.03,'tab','#6f6b64']]}),
    buc('vH',51.8,55.2,43.9,46.5,22.9,'#cbbda6',[[52.3,54.5,0,5,3,-.1,1.1]],{B:1,cut:sir(6,k=>[1.8,Y(k)-.45,.015,1.1,.28,.012,'ten','#6f675c'])}),
    {id:'vHi',R:[49.6,55.2,40,44],H:4.7,per:['ten',BAZA],acop:[{t:'terasa',atic:.12,am:'ten',ac:'#4b4844'}],lat:{0:{},1:{fara:1},2:{},3:{per:['ten',BAZA],goluri:[[.4,2.5,.15,3.6,{ad:1.6},'gol']],cutii:[[1.45,3.95,.04,1.3,.3,.06,'ten','#a8644c'],[.3,1.9,.04,.12,1.8,.06,'ten','#a8644c']]}}},
    buc('vI',55.2,58.6,41.6,46,25,CR,[[56.3,57.5,0,6,2]],{g:[[56.1,57.6,2.1,3.3,{c:'#4a4038',canat:3}]],cut:[[1.7,22.8,.015,1.7,2.1,.02,'ten','#a9a088'],[1.7,20.2,.02,1.7,.45,.02,'ten','#8a7a4a'],[3.1,4,.08,.04,4,.04,'vop','#c9a84a']],aer:[[56.3,0,-2]]}),
    buc('vJ',58.6,63.2,41.4,46,23,CR,[[59,62.6,1,5,4]],{par:[[58.8,63.1,1,4,'#ddd4bd'],[58.8,63.1,5,5,'#a08a52']],ac:acop,aer:[[59.6,4],[59.6,5]]}),
    buc('vK',63.2,65.9,42.2,46,22.2,GB,[[64.2,65.5,1,5,2]],{ac:{...acop,h:1.7}}),
    // partea de deasupra magazinului: calcan spre alee, balcoane vechi, perete alb, bovindou
    buc('vL',65.9,72.1,36.2,46,23.2,'#bdb8ad',[[66.4,69,0,5,4],[70.8,71.4,0,5,1]],{par:[[66,72,0,1,ALB]],aer:[[67,5],[71,2,0]],ac:{...acop,h:2.2},lat:{0:{per:['ten','#b8b0a0'],cutii:[[4.9,11.6,.015,4.9,3.4,.02,'ten',ALB]]}}}),
    buc('vM',72.1,80,36.2,46,22.8,ALB,[[73.1,74.3,0,5,2],[75.8,77.1,0,5,2],[78.6,79.4,0,5,1]],{aer:[[77.5,5],[77.6,2]],ac:{...acop,h:2.2,c:'#6f7d8a'}}),
    {id:'vN',sus:1,y0:8,P:[[86.2,36.5],[85,34.6],[81.4,34.6],[80,36.5]],H:23.6,per:['ten',ALB],acop:[terasa],lat:Object.fromEntries([[0,2.2],[1,3.4],[2,2]].map(([l,w])=>[l,{goluri:sir(6,k=>[.12,w,Y(k),Y(k)+1.25,{c:cul(l,k),canat:l===1?4:2}])}]).concat([[3,{fara:1}]]))},
    buc('vO',80,89,36.4,46,23.2,ALB,[],{B:1}),
    ...T('vP',91,27.6),
    buc('vQ',93.1,105,36.4,46,23.2,'#dcd4c4',[[94,95.2,0,5,2],[97.6,98.8,0,5,2],[101.4,102.8,0,5,2]],{B:1,aer:[[96,4],[100,2]],ac:{...acop,h:1.4}}),
    ...T('vR',107,27.2),
    // spre Colfescu: alb cu benzi vișinii, garajul roșu și trecerea
    buc('vS',109.1,131,41,45.5,23.6,ALB,[[110.4,112.6,1,5,3],[114.4,115.8,0,5,2],[118,119.4,0,5,2],[121.6,123,0,5,2],[125.2,126.6,0,5,2],[128.6,129.8,0,5,2]],{baza:4.4,cb:'#cbbfae',ac:{...acop,h:1},cut:[1,3,5].flatMap(k=>[[8,Y(k)+.6,.012,8,.62,.015,'ten','#9a3a44']]),g:[[118.6,125,.2,3.5,{c:'#7a2a24',canat:4,geam:.8}],[113.2,115.6,1.8,3.4,{c:'#5a7a68',canat:4}],[109.6,112.4,.15,3.5,{ad:2.4},'gol']],aer:[[117,2],[124,4]]}),
    // clădirea joasă din spate
    jos('wA',58,83,8.8,[[59.4,61.6,2.3,3.4,{c:AL,canat:4}],[63.8,65.2,2.3,3.4,{c:'#d9c9b0',canat:2}],[67.6,69,2.3,3.4,{c:AL,canat:2}],[72.7,74,.15,2.3,{c:'#2a2624',canat:1,geam:.9},'u'],[74.6,76.7,2.3,3.4,{c:AL,canat:3}],[79,82.7,2.2,3.4,{c:'#8a6a4a',canat:4}],[67.8,69.2,5.9,7.2,{c:AL,canat:2}],[73.4,76.8,6,7.2,{c:AL,canat:4}],[79,82.7,6,7.2,{c:AL,canat:5}]],{lat:{0:{goluri:[[3.6,4.1,1.8,2.7,{c:'#3a3630',canat:1}],[5,5.4,5,6.6,{c:'#3a3630',canat:1}]],cutii:[[2.8,2,.012,2.8,2,.015,'ten',BAZA],[2.8,4.05,.06,2.8,.16,.09,'ten','#8f867d']]}},cut:[[24.7,2.1,.1,.03,2.1,.03,'vop','#c9a84a'],[13.4,6.2,.04,.03,2.2,.03,'tab','#7d766e'],[12.7,5.6,.04,.7,.025,.03,'tab','#7d766e']]}),
    jos('wB',83,90,12,[mic(88.6,89.8,3.1),mic(88.6,89.8,4.7),mic(88.6,89.8,6.1),mic(88.6,89.8,9.4),mic(83.6,84.6,9.6),[84,85.8,.2,2.5,{c:'#4a3028',canat:2,geam:.7},'u']],{cut:[[2.2,1.6,.15,.35,.7,.15,'vop','#dcdcd6']]}),
    {id:'wBa',sus:1,y0:3.2,R:[78.6,86.4,29.4,31.1],H:3.5,per:['ten','#8f867d'],acop:[{t:'sopron',jos:3,h:.9,ov:.2,mat:'tab',c:'#8f979c',pazie:'#5a4a3e'}],lat:{0:{},1:{fara:1},2:{},3:{}}},
    jos('wC',90,101.6,9.2,[[90.8,95.2,6.4,7.7,{c:'#3a3f45',canat:6}],[96.6,100.8,6.4,7.7,{c:'#3a3f45',canat:6}],[90.6,95.2,3.0,3.9,{c:'#3a3f45',canat:6}],[98.4,99.7,.15,2.5,{c:'#25262b',canat:1,geam:.92},'u']]),
    jos('wD',101.6,108.4,12,[mic(102.1,103.2,3.1),mic(102.1,103.2,4.7),mic(102.1,103.2,6.1),mic(102.1,103.2,9.4),[104.6,106.8,.2,2.6,{c:'#3f2a24',canat:2},'u']],{cut:[[2.7,3.1,.45,1.5,.14,.5,'bet','#a39d92'],[5.2,1.9,.2,.04,1.9,.04,'vop','#c9a84a'],[4.6,3.7,.2,.65,.04,.04,'vop','#c9a84a'],[4.9,1.1,.12,.25,.35,.12,'vop','#d6d4cc'],[1.1,1.9,.03,.5,.33,.02,'vop','#2f5fa8']]})],
  firme:[{pe:['wA',3,20.1,5.35,.06],w:8,h:3.3,d:'cp_china'},{pe:['wA',0,2.75,4.6,.06],w:5.2,h:3.9,d:'cp_profi'},{pe:['wA',3,6.6,.9,.03],w:3.4,h:1.2,d:'cp_nuparcati'},{pe:['wC',3,4.6,1.1,.03],w:3.6,h:1.2,d:'cp_nuparcati'},{pe:['wA',3,2.5,.4,.03],w:4.6,h:1.4,d:'cp_graf'}],
  anume({z,K}){const c=(s,y,d,hs,hy,hd,L,k)=>{const e=K.la(s,d);z.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,L,k)};
    c(58.6,9.4,36.2,.06,1.1,4.6,V,lum('#1f4a2a',1.1));c(53.8,1.7,43.2,1,1.6,.05,V,[.05,.045,.045]);
    for(const [a,b] of[[24.2,31],[31.3,49]])c((a+b)/2,4.75,a<30?42.1:40.3+(a>30?.1:0),(b-a)/2,.02,.02,V,lum('#2a2a2c',1))}};
