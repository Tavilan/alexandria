// Capătul careului spre Colfescu: magazinul vechi cu etaj de pe colț (lipsea din hartă), turnul alb cu balcoane portocalii (7654)
// și clădirea joasă cu perete pictat și vitrine pe două niveluri. Aceeași ramă ca pompierii, cu originea mutată la s = 195.
import {S} from '../materiale.js';import {DESENE as D} from '../desene.js';
import {dr,sir} from './curte.js';import {cul} from './colt_br.js';import {muta} from './careu.js';
const V=S.VOPSEA,AL='#e6e8e8',ST='#aaa191',ST2='#b0a693',ALB='#cbcdcb',ALB2='#c8c1b4',POR='#a8603a',Y=k=>4.35+k*2.72,NG={c:'#26282a',canat:1};
const mic=(a,b,y0,y1,c='#d9dbda')=>[a,b,y0,y1,{c,canat:b-a>.8?2:1}];
// perete pictat: fond turcoaz, un profil cu pene și dâre de vopsea; desen propriu, în spiritul celui de pe strada reală
D.cs_mural=(x,w,h)=>{x.fillStyle='#2c5c60';x.fillRect(0,0,w,h);const H=i=>{const s=Math.sin(i*12.9898)*43758.5453;return s-Math.floor(s)},C=['#1b3f6e','#84282a','#9a5a30','#236a6a','#a88060','#47284a','#182844','#8f3644','#a88a3a','#2f6a4e'];
  for(let i=0;i<26;i++){x.fillStyle=['#27595e','#3f8488','#1f4a55'][i%3];x.beginPath();x.ellipse(H(i)*w,H(i+50)*h,.3+H(i+9)*.8,.08+H(i+3)*.2,-.6+H(i),0,7);x.fill()}
  const f=(p,c)=>{x.fillStyle=c;x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a*w,b*h):x.moveTo(a*w,b*h));x.closePath();x.fill()};
  f([[.3,.0],[.72,.0],[.8,.22],[.74,.4],[.6,.56],[.42,.6],[.3,.44],[.26,.2]],'#8f6248');f([[.3,.05],[.36,.24],[.31,.31],[.25,.33],[.3,.37],[.27,.42],[.33,.45],[.36,.55],[.5,.6],[.46,.3],[.5,.05]],'#a87c5c');f([[.36,.55],[.5,.6],[.6,.75],[.46,.8]],'#7d523c');
  x.strokeStyle='#22303a';x.lineWidth=.07;x.beginPath();x.moveTo(w*.34,h*.2);x.quadraticCurveTo(w*.4,h*.17,w*.46,h*.21);x.stroke();x.fillStyle='#1d2f4a';x.beginPath();x.ellipse(w*.4,h*.235,.22,.08,0,0,7);x.fill();
  for(let i=0;i<150;i++){const a=w*(.3+H(i)*.62),b=h*(-.02+H(i+20)*.62),l=.5+H(i+31)*1.3,g=.6+H(i+7)*1.4;x.save();x.translate(a,b);x.rotate(g);x.fillStyle=C[i%C.length];x.beginPath();x.ellipse(l/2,0,l/2,.07+H(i+2)*.1,0,0,7);x.fill();x.fillStyle='rgba(20,25,35,.35)';x.fillRect(0,-.012,l,.024);x.restore()}
  for(let i=0;i<60;i++){const a=w*(.14+H(i+80)*.7),b=h*(.45+H(i+61)*.25);x.fillStyle=C[(i*3)%C.length];x.fillRect(a,b,.07+H(i)*.16,h*(.12+H(i+44)*.34))}
  for(let i=0;i<22;i++){x.save();x.translate(w*H(i+110)*.5,h*(.72+H(i+13)*.26));x.rotate(-.7);x.fillStyle=['#2f6fc0','#5fb0b8','#1f4f9a','#8ac4c0'][i%4];x.fillRect(0,0,.4+H(i)*.9,.09);x.restore()}};
D.cs_banda=(x,w,h)=>{x.fillStyle='#a5742f';x.fillRect(0,0,w,h);x.font=`700 ${h*.8}px sans-serif`;x.textBaseline='middle';[['N',.08,'#4a5a4a'],['CH',.2,'#3a4a42'],['I',.33,'#6a4a2a'],['A',.42,'#4a5a4a']].forEach(([t,u,c])=>{x.fillStyle=c;x.fillText(t,w*u,h*.52)});x.fillStyle='rgba(150,60,30,.55)';x.fillText('DE  VÂNZARE',w*.52,h*.52,w*.4)};
const vit=(s0,s1,n)=>[s0,s1,2.05,4.5,{c:'#33241d',canat:n,sus:.62}];
const E1=183,E2=196.2; // corpul din dreapta
export const careu_sud=muta(195,{id:'careu_sud',o:[-10.5,-221.5],az:132,peDale:1,faraFise:1,harta(D){D.n[1522]=[1451,748];D.n[1523]=[1238,944]},inloc:[7654],faraFirme:[],goleste:[dr(165,217,1.5,17),dr(217,236,1.5,9),dr(203,226,3,24),dr(180,216,16,33)],
  sol:[{m:'asfalt_vechi',h:.13,p:dr(166.4,196.2,3.7,9.4),c:'#98938b'},{m:'asfalt_vechi',h:.14,p:dr(196.2,204,3.7,16.5),c:'#8a857d'},{m:'asfalt_vechi',h:.14,p:[[204,3.7],[210,3.7],[210,8.4],[204,14.4]],c:'#8a857d'},{m:'asfalt_vechi',h:.13,p:[[210,3.7],[219,3.7],[230,16],[224,22],[213,12.4],[210,8.4]],c:'#8d8880'},{m:'asfalt_vechi',h:.13,p:dr(180,212,27,31),c:'#8d8880'}],linii:[],ziduri:[],garduri:[],
  pomi:[[4,206.9,8.3,82]],
  obiecte:[['suv',202.6,11.4,90,1,.14,'#15161a'],['suvm',217.4,8.6,-45,1,.13,'#b4b7ba'],['suv',188.4,3.2,0,1,.03,'#3a2c22'],['suv',181.6,3.1,0,1,.03,'#1f4f9a'],['logan',172.6,3.2,180,1,.03,'#1f3a7a'],['tufis',171.4,8.7,0,.4,.1]],
  cladiri:[
    // magazinul vechi: colț teșit cu portic, vitrine vopsite pe geam, etaj cu ferestre mici
    {id:'ma',P:[[166,13],[166,24],[E1,24],[E1,9.3],[170.4,9.3]],H:9.2,per:['ten',ST],acop:[{t:'terasa',atic:.12,am:'tab',ac:'#6a5a4e'}],lat:{
      0:{goluri:[...[1.6,4.6,7.6].map(u=>mic(u,u+1.1,6.5,7.6)),...[1.4,4.4,7.4].map(u=>mic(u,u+1.1,2.6,3.6,'#5a4a3a'))],cutii:[[5.5,1.2,.01,5.5,1.2,.012,'ten','#8f887a'],[5.5,2.05,.06,5.5,.035,.035,'vop','#c9c2a8'],[5.5,1.8,.06,5.5,.03,.03,'vop','#b8b19c'],[5.5,5,.03,5.5,.09,.05,'ten','#8a8070']],aer:[[2.2,5.9],[5.2,5.9]]},
      1:{fara:1},2:{fara:1},
      3:{goluri:[[.5,5.9,1.75,4.6,{ad:2.6,c:'#8f887c'},'gol'],vit(6.4,11,5),vit(11.35,12.2,1),mic(1.4,3.1,6.9,7.7),mic(4.3,5.4,6.9,7.7),mic(7,8,6.9,7.7),mic(9.8,10.2,6.8,7.75),mic(11.7,12.1,6.8,7.75)],
        cutii:[[3.2,4.85,.1,3.1,.25,.12,'ten','#cfccc4'],[.25,3.1,.1,.25,1.5,.12,'ten','#cfccc4'],[6.1,3.1,.1,.25,1.5,.12,'ten','#cfccc4'],[9.4,5.1,.05,3.2,.05,.07,'ten','#7d7464'],[9.4,1.85,.18,3.2,.09,.2,'bet','#8f887a'],[9.4,.9,.04,3.2,.88,.05,'ten','#938a7a'],[3.2,.85,.3,3.2,.85,.32,'ten','#c4c0b6']],aer:[[6.4,6.2],[8.6,6.3]]},
      4:{goluri:[[.3,3.7,1.5,4.6,{ad:1.6,c:'#7d7668'},'gol'],mic(.9,1.3,6.8,7.75),mic(2.6,3,6.8,7.75),mic(4.3,4.7,6.8,7.75)],cutii:[[2.87,5.05,.04,2.87,.08,.06,'ten','#7d7464'],[4.6,1,.01,1.1,1,.012,'ten','#8f887a']]}}},
    {id:'mb',R:[E1,E2,9.3,16.6],H:9.1,per:['ten',ST2],acop:[{t:'terasa',atic:.12,am:'tab',ac:'#6a5a4e'}],lat:{0:{},1:{fara:1},2:{per:['ten',ALB2],goluri:[mic(4.6,5.8,6,7.7,'#4a3f38'),mic(2.4,3.1,5.6,7,'#4a3f38'),mic(.6,1.2,5.2,6.6,'#4a3f38'),...sir(4,i=>[4.4-i*.95,4.9-i*.95,3.2,3.7,NG])]},
      3:{goluri:[mic(3.5,4.6,6.3,7.6,'#4a3f38'),mic(6.8,7.9,6.3,7.6,'#4a3f38'),[6.2,7.9,2,4.3,{c:'#1f1c1a',canat:2,geam:.05},'u'],[3.6,4.5,2,4.1,{c:'#1f1c1a',canat:1,geam:.05},'u']],cutii:[[5.4,4.35,.01,.85,.18,.012,'ten','#cbc9c2'],[11.7,3.4,.01,.6,.5,.012,'ten','#cbc9c2'],[4.8,6.8,.012,4,1.9,.014,'ten','#a39780'],[6.6,4.9,.02,6.6,.04,.03,'ten','#857b68']]}}},
    {id:'mc',R:[182.6,187.4,11.6,17.4],sus:1,y0:8.8,H:12.2,per:['ten','#a0958a'],acop:[{t:'terasa',atic:.12,am:'tab',ac:'#6a5a4e'}],lat:{0:{goluri:[mic(2,3,10.4,11.2,'#4a3f38')]},1:{},2:{},3:{}}},
    // rampa de piatră din fața ușilor de depozit
    {id:'mr',R:[E1-.2,E2,7.4,9.35],H:1.95,per:['bet','#a89f8e'],acop:[{t:'terasa',atic:.05,am:'bet',ac:'#8f887a'}],lat:{0:{},1:{fara:1},2:{},3:{cutii:sir(4,i=>[6.6,.25+i*.45,.01,6.6,.015,.012,'ten','#6f6a60']).concat(sir(16,i=>[.4+i*.83,.7+(i%3)*.45,.01,.012,.2,.012,'ten','#6f6a60']))}}},
    // turnul alb
    {id:'tu',R:[182.5,210.2,16.5,28],H:26.2,per:['ten',ALB],soclu:[6.6,'#b9ad98','ten'],acop:[{t:'terasa',atic:.25,am:'ten',ac:'#b9bbb9'}],lat:{
      3:{goluri:sir(8,k=>[[8,9.4],[10.2,11.7],[18,19.2],[20.6,21.8]].map(([a,b])=>[a,b,Y(k),Y(k)+1.25,{c:cul(a,k),canat:2}])).flat().concat([[7,8.6,.2,2.9,{c:'#4a4d50',canat:2,geam:.05},'u'],mic(7,8.4,4.4,5.6,'#4a3f38')].slice(0,1)),aer:[[7.4,Y(5)-.4],[9.9,Y(2)-.4],[19.8,Y(6)-.4],[17.5,Y(3)-.4],[22.2,Y(4)-.4]]},
      1:{goluri:sir(8,k=>[2,6.4,10.8,15.6,20,24.4].map(a=>[a,a+1.5,Y(k),Y(k)+1.25,{c:cul(a,k),canat:3}])).flat(),aer:[[4,Y(3)-.4],[13,Y(5)-.4]]},
      0:{goluri:sir(8,k=>[[3,4.2],[7.4,8.6]].map(([a,b])=>[a,b,Y(k),Y(k)+1.25,{c:cul(a+3,k),canat:2}])).flat()},2:{goluri:sir(8,k=>[[2.6,3.8],[7.2,8.4]].map(([a,b])=>[a,b,Y(k),Y(k)+1.25,{c:cul(a+5,k),canat:2}])).flat()}}},
    {id:'ts',R:[199.9,203.1,15.4,18],sus:1,y0:3.2,H:28.6,per:['ten','#c4c6c4'],acop:[{t:'terasa',atic:.2,am:'ten',ac:'#a9aba9'}],lat:{0:{},1:{},2:{},3:{goluri:sir(9,k=>[.7,2.5,Y(k)-1.5,Y(k)-.35,{c:AL,canat:3}])}}},
    ...[[185.8,190.2],[203.8,208.4]].map(([a,b],i)=>({id:'to'+i,sus:1,y0:Y(1)-1.25,R:[a,b,15.2,16.6],H:26.4,per:['ten',POR],acop:[{t:'terasa',atic:.1,am:'ten',ac:'#8a5236'}],lat:Object.fromEntries([0,1,2,3].map(l=>{const w=l%2?b-a:1.4;return[l,l===1?{fara:1}:{goluri:sir(7,k=>[.08,w-.08,Y(k+1)-.05,Y(k+1)+1.35,{c:cul(a+l,k),canat:l===3?5:1}])}]}))})),
    ...[[184.6,189.4],[203,207.8]].map(([a,b],i)=>({id:'tp'+i,sus:1,y0:Y(1)-1.25,R:[a,b,27.9,29.2],H:26.4,per:['ten',POR],acop:[{t:'terasa',atic:.1,am:'ten',ac:'#8a5236'}],lat:Object.fromEntries([0,1,2,3].map(l=>{const w=l%2?b-a:1.3;return[l,l===3?{fara:1}:{goluri:sir(7,k=>[.08,w-.08,Y(k+1)-.05,Y(k+1)+1.35,{c:cul(a+l,k),canat:l===1?5:1}])}]}))})),
    // intrarea albă a turnului
    {id:'ti',R:[197.2,201.8,12.8,16.6],H:3.35,per:['ten','#d3d5d5'],acop:[{t:'terasa',atic:.45,am:'ten',ac:'#d3d5d5'}],lat:{0:{},1:{fara:1},2:{},3:{goluri:[[.3,1.9,.1,2.75,{ad:2.2,c:'#6a6a66'},'gol'],[2.5,3.4,.1,2,{c:'#4d5054',canat:1,geam:.05},'u']],cutii:[[2.2,2.5,.02,.3,.2,.02,'vop','#2f5fa8'],[2.2,2.1,.02,.18,.12,.02,'vop','#1f3f7a']]}}},
    // clădirea joasă cu peretele pictat
    {id:'mu',P:[[203.1,15.1],[204,16.6],[210,16.6],[212,26],[222,21.5],[213.1,12.4],[209.8,8.4]],H:8.7,per:['ten',ALB2],acop:[{t:'terasa',atic:.1,am:'ten',ac:'#8f887c'}],lat:{0:{},1:{fara:1},2:{},3:{},5:{cutii:[[2.4,4.2,.03,.02,2.6,.03,'vop','#1f2022'],[1.6,6.8,.03,.02,.9,.03,'vop','#1f2022'],[2,5.9,.03,.42,.02,.03,'vop','#1f2022']]},6:{per:['ten','#3a6f72']},
      4:{goluri:[[.4,11.6,4.5,7.1,{c:'#2a2826',canat:9,sus:.6,vit:1}],[7.6,11.6,.4,3.1,{c:'#1f2022',canat:5,sus:.6,vit:1}],[.4,4.4,.4,3.1,{c:'#1f2022',canat:5,sus:.6,vit:1}],[5.2,6.8,.3,2.6,{c:'#2a2826',canat:2,geam:.5},'u']],cutii:[[6.1,8.15,.7,6.4,.42,.75,'ten','#b5ad9f'],[4.6,3.95,.5,4.3,.2,.55,'ten','#bdb6a8'],[4.6,4.35,.98,4.3,.25,.05,'ten','#bdb6a8']]}}}],
  firme:[{pct:[[209.72,8.32],[203.02,15.02]],y:.1,w:9.4,h:8.55,d:'cs_mural'},
    {pct:[[176,9.2],[170.8,9.2]],y:4.6,w:5.2,h:.42,d:'cs_banda'},
    {pct:[[181,9.23],[179.1,9.23]],y:5.35,w:1.9,h:1,d:'firma',arg:{bg:'#a83238',L:[['SPAȚIU DE',.5,.25,.2,'#e2dedb',.7],['ÎNCHIRIAT / VÂNZARE',.5,.55,.2,'#e2dedb',.92]],P:[]}}],
  anume({z,K,hex}){const c=(s,y,d,hs,hy,hd,L,k,u=0)=>{const e=K.la(s,d);z.cutie(e[0],y,e[1],K.ang(u),hs,hy,hd,L,hex(k))};
    // ușa albă din portic, treptele cu balustradă și treptele de sub colțul teșit
    c(179.8,3.2,11.86,2.7,1.42,.03,S.TENCUIALA,'#b5afa1');c(180.2,2.85,11.8,.85,1.1,.04,V,'#c9c4b4');for(const e of[-.42,.42])c(180.2+e,3.2,11.75,.3,.6,.03,V,'#5a6468');c(180.2,2.85,11.74,.02,1.1,.02,V,'#8f8a7c');
    for(let i=0;i<9;i++)c(176.2-i*.3,.85-i*.095,8.4,.15,.85-i*.095,.75,S.BETON,'#a39c90');for(let i=0;i<3;i++)c(173.8+i*1.2,1.5+i*.35,7.65,.02,.45,.02,V,'#2c3f6a');
    for(let i=0;i<5;i++){const e=1-i*.0;c(167.5-i*.22,.65-i*.13,10.3-i*.26,1.1,.65-i*.13,.16,S.BETON,'#a39c90',-40)}
    c(169.85,3.05,11.7,1.75,1.5,.03,S.TENCUIALA,'#a59d8f',-40);c(170.5,2.7,11.03,.5,1.1,.05,V,'#43281f',-40);c(170.46,3.2,10.98,.36,.3,.05,V,'#6f7d80',-40);c(169.05,2.9,12.22,.55,.5,.04,V,'#cfcdc6',-40);
    c(200.7,1.45,14.95,.78,1.33,.03,S.TENCUIALA,'#a8a69c');c(200.5,1.25,14.9,.5,1.1,.03,V,'#4a4038');c(200.5,1.6,14.87,.34,.5,.02,V,'#6f7f80');
    // locurile de parcare, banca de lângă pictură și stâlpii portocalii
    for(const s of[197.4,199.9,203.9])c(s,.15,8.6,.06,.006,2.6,V,'#d9d9d6');c(201.9,.15,8.6,.06,.006,2.6,V,'#d9d9d6');
    c(205.6,.5,11.5,.85,.03,.22,V,'#4a2c24',-45);c(205.8,.82,11.75,.85,.16,.03,V,'#4a2c24',-45);
    for(const [s,d]of[[207.4,4.2],[209.2,4],[211,4.1],[212.6,4.8],[214,3.6],[167.6,5.4],[168.8,4.4]]){c(s,.42,d,.05,.42,.05,V,'#b8381f');for(const y of[.4,.62])c(s,y,d,.053,.05,.053,V,'#d9d9d6')}
    for(let i=0;i<14;i++)c(196.6+i*.95,.12,4.6,.45,.1,.08,S.BETON,i%2?'#8a2f28':'#b9b5ac')}});
