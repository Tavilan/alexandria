// Strada din spatele blocului de pe Colfescu: blocul alb cu panouri roșii (7735), blocul bej din două corpuri (7729), clădirile renovate cu ferestre
// maro (7725), garajele cu azbociment, casa cu acoperiș înalt din colț (7733). Rama: s merge pe stradă spre sud-est, d crește spre garaje.
import {S} from '../materiale.js';
import {h,dr,sir} from './curte.js';import {cul} from './colt_br.js';import {buc,balc,USA} from './careu.js';
const V=S.VOPSEA,T=S.TENCUIALA,AL='#e2e5e5',MR='#3d2a26',O=[319.3,-119.5],Y=k=>1.8+k*2.75,Y9=k=>1.55+k*2.72,HB=15.3;
const pl=(a,b,y0,y1,c)=>[a,b,y0,y1,'ten',c],ros='#a4484a';
// ---- blocul alb: trei scări, fiecare oglindită în jurul casei scării
const COL=[[-10.3,-8.1],[-7.2,-5],[-3.9,-3.4],[-2.9,-1.8],[-.6,.5],[1.6,2.7],[3,3.45],[3.9,6.2],[7.1,9.9]];
const SC=[23.7,45.9,68.1],R=[[],[[0,2],[0,1],[3,3],[3,2],[5,2],[5,1],[7,3],[8,1]],[[0,1],[1,3],[3,3],[3,2],[3,1],[3,0],[5,4],[5,3],[5,2],[5,1],[7,3],[7,1],[8,4],[8,2]]];
const scari=(l)=>SC.flatMap((c,i)=>COL.flatMap(([a,b],j)=>sir(5,k=>j===4&&!k?null:[c+a,c+b,j===2||j===6?Y(k)+.45:Y(k),Y(k)+1.28,{c:cul(i*20+j+l,k),canat:b-a>2.4?4:b-a>2?3:b-a>.9?2:1}]).filter(Boolean)));
const FR=[...scari(0),...SC.map((c,i)=>[c-.75,c+.95,.55,2.85,USA(i?'#e4e6e6':'#7a2f2a',2,i?.75:.45),'u'])].filter(q=>q[0]>13&&q[1]<78.4);
const b7735=buc('sa',12.9,78.6,-12,-1.9,HB,'#dad9d3',{
  1:{u:FR,aer:[[31.3,4],[31.2,3],[64.4,4],[75,4],[74.9,1],[38.6,2]],p:[pl(12.9,24.6,0,HB-.05,'#d6d4c6'),pl(24.6,34.8,0,Y(4)-1.1,'#dcdad2'),pl(24.6,34.8,Y(4)-1.1,HB-.05,'#cfa088'),pl(34.8,57,0,HB-.05,'#dddddA'),pl(57,66.7,0,HB-.05,'#d2cfbc'),pl(66.7,71,0,Y(4)-.1,'#dad8cd'),pl(66.7,71,Y(4)-.1,HB-.05,'#c3cdce'),pl(71,78.6,0,HB-.05,'#e0e0de'),
      ...R.flatMap((L,i)=>L.map(([j,k])=>pl(SC[i]+COL[j][0]-.05,SC[i]+COL[j][1]+.05,k?Y(k)-1.42:.7,Y(k)-.04,ros)))],
    cut:[[34.8,7.6,.05,.05,7.5,.05,'tab','#8a8d8e'],[57,7.6,.05,.05,7.5,.05,'tab','#8a8d8e'],[78.45,7.6,.05,.05,7.5,.05,'tab','#8a8d8e'],...SC.map(c=>[c+.1,3.12,.6,1.6,.06,.6,'tab','#8d8a84'])]},
  3:{u:scari(7).map(q=>[91.5-q[1],91.5-q[0],...q.slice(2)]).filter(q=>q[0]>13&&q[1]<78.4),aer:[[31,3],[52,2]],p:[pl(12.9,30,0,HB-.05,'#cbccca'),pl(30,45,0,HB-.05,'#cdbf9e'),pl(45,78.6,0,HB-.05,'#c9c8c2')]}},
  {Y,soclu:'#9a968c',lat:{0:{per:['ten','#aeb2b5'],cutii:[[2.4,12.6,.012,2.2,2.3,.014,'ten','#b9bdbf'],[2.5,8.9,.012,2.3,1.2,.014,'ten','#a2a9ae'],[1.9,4.6,.012,1.8,1.6,.014,'ten','#a9aca9'],[7,1.9,.015,2.8,1.35,.016,'ten','#d6d6d2'],[4.75,8.5,.02,.03,6.7,.02,'ten','#8f9498'],[5.05,HB+.35,.3,5.4,.05,.3,'tab','#6a4a40']]},
    2:{per:['ten','#d5d4cf'],cutii:[[8,9,.012,1.9,1.35,.014,'ten',ros],[8,3.6,.012,1.9,1.35,.014,'ten',ros]]}}});
b7735.acop=[{t:'2',ax:'s',mat:'tab',c:'#6d6a66',h:1.5,ov:.45,timpan:'#6f93b5',pazie:'#4a3630'}];
// ---- blocul bej: două corpuri legate printr-un miez retras
const w9=(a,b,k)=>[a,b,Y9(k),Y9(k)+1.35,{c:cul(Math.round(a*2)+40,k),canat:b-a>2?3:2}],BJ='#b9a07a',LN='#cfc7b4';
const FD=[[23.9,25.6],[27.1,28.5],[32.7,34],[35,37.2]],lat9=(sens,d0,d1)=>FD.flatMap(([a,b])=>sir(5,k=>{const [u,v]=sens?[d1-b,d1-a]:[a-d0,b-d0];return[u,v,Y9(k),Y9(k)+1.35,{c:cul(a+k,k),canat:2}]}));
const bal9=(id,l,a,b,d,st,c)=>[...st].flatMap((q,i)=>q==='o'?[]:[balc(id+(i+1),l,a,b,d,1,i+1,i+1,()=>c,{Y:Y9})]);
const B9=[['tb',2,26,21.4,23.8,'gggg'],['tc',2,26,29.2,32.4,'ogoo'],['td',2,26,38.6,42,'gogg'],['te',0,9.5,21.9,24.2,'gogg'],['tf',0,9.5,29.2,32.4,'goog']];
const b7729=[
  buc('sb',19,26,21.3,44,14.9,BJ,{1:{u:[...sir(5,k=>w9(20.4,22,k)),...sir(5,k=>w9(23.4,25,k))]},3:{p:[pl(19,26,0,3.7,LN),pl(19,26,13.3,14.85,LN),...[6.3,9,11.8].map(y=>pl(19,26,y-.1,y+.1,LN))]}},{Y:Y9,soclu:'#8d877b',lat:{2:{per:['ten',BJ],goluri:[...lat9(1,21.3,44),...[[21.8,23.4],[29.7,31.8],[39.2,41.4]].flatMap(([a,b])=>sir(5,k=>[44-b,44-a,Y9(k),Y9(k)+1.35,{c:cul(a,k),canat:3,ad:.2}]))],cutii:[[11.35,14.2,.012,11.3,.65,.014,'ten',LN]],aer:[[17.7,12.7],[14.6,7.5]]},0:{per:['ten','#a8a294']}}}),
  buc('sc',9.5,16.6,21.8,44,14.7,'#d5d3cd',{1:{u:[...sir(5,k=>w9(10.4,12,k)),...sir(5,k=>w9(13.6,15.2,k))]},3:{p:[pl(9.5,16.6,0,2.8,'#cbb99a'),pl(9.5,16.6,2.8,9.1,'#dddcd8'),pl(9.5,16.6,9.1,11.4,'#b3a78f'),pl(9.5,16.6,11.4,14.6,'#cfcdc7')]}},{Y:Y9,soclu:'#8d877b',lat:{0:{per:['ten','#cbc6b8'],goluri:lat9(0,21.8,44)}}}),
  buc('sd',16.5,19.1,24,43,14.5,'#b5b1a7',{1:{},3:{u:[...sir(5,k=>[16.8,17.6,Y9(k),Y9(k)+1.35,{c:cul(3,k),canat:1}]),...sir(5,k=>[17.8,18.9,Y9(k),Y9(k)+1.35,{c:cul(4,k),canat:2}])],cut:sir(4,k=>[17.8,Y9(k+1)-.6,.1,1.2,.42,.08,'ten',k%2?'#8f8b82':'#bdb9b0'])}},{Y:Y9,soclu:'#8d877b'}),
  ...B9.flatMap(([id,l,p,a,b,st],i)=>bal9(id,l,p,a,b,st,i===1?'#a9a59a':'#bcb7aa'))];
// ---- clădirile renovate: tencuială bej, soclu și ancadramente maro, țiglă metalică maro
const BE='#d8cdbf',TM='#4e3b36',anc=(u,y,a,b)=>[[u-a-.1,y,.05,.13,b+.22,.05,'ten',MR],[u+a+.1,y,.05,.13,b+.22,.05,'ten',MR],[u,y+b+.1,.05,a+.2,.13,.05,'ten',MR],[u,y-b-.1,.06,a+.2,.13,.06,'ten',MR]];
const FM=[56.6,59.7,63,66.1,68.6,71.3,73.4],so=[.8,MR,'ten'];
const reno=[
  {id:'se',R:[55.2,74.8,19.3,38],H:5.1,per:['ten',BE],soclu:so,acop:[{t:'2',ax:'s',mat:'tab',c:TM,h:3.4,ov:.55,timpan:BE,pazie:MR,sub:'#4a3630'}],lat:{0:{},1:{goluri:sir(6,i=>[2+i*3,3.2+i*3,1.4,3.8,{c:MR,canat:2}])},2:{},3:{goluri:FM.map(c=>[74.8-c-.6,74.8-c+.6,1.4,3.9,{c:MR,canat:2,sus:.7}]),cutii:[...FM.flatMap(c=>anc(74.8-c,2.65,.6,1.25)),[9.8,4.95,.06,9.8,.16,.06,'ten',MR]],aer:[[16.6,3.6],[7.4,3.6],[4.9,3.5]]}}},
  {id:'sf',R:[51.4,55.3,18.9,30],H:5.7,per:['ten',BE],soclu:so,acop:[{t:'4',mat:'tab',c:TM,h:1.5,ov:.35,pazie:MR,sub:'#4a3630'}],lat:{0:{},1:{fara:1},2:{},3:{goluri:[[1.6,2.85,1.35,3.95,{c:MR,canat:2,sus:.7}]],cutii:anc(2.22,2.65,.62,1.3),aer:[[.6,3.5]]}}},
  {id:'sg',R:[47.6,51.5,20,34],H:5.1,per:['ten',BE],soclu:so,acop:[{t:'2',ax:'s',mat:'tab',c:TM,h:2.8,ov:.45,timpan:BE,pazie:MR,sub:'#4a3630'}],lat:{0:{},1:{},2:{fara:1},3:{goluri:[[1.6,2.7,1.4,3.6,{c:MR,canat:2,sus:.6}]],cutii:anc(2.15,2.5,.55,1.1)}}},
  {id:'sh',R:[39,47.7,18,31],H:3.8,per:['ten',BE],soclu:[.35,MR,'ten'],acop:[{t:'2',ax:'s',mat:'tab',c:TM,h:2.6,ov:.55,timpan:BE,pazie:MR,sub:'#4a3630'}],lat:{0:{},1:{},2:{},3:{goluri:[[.7,2.7,1.1,2.55,{c:MR,canat:2}],[3.9,5.7,1.1,2.55,{c:MR,canat:2}],[7.1,8,.15,2.4,USA('#5a3a2c',1,.1),'u']],cutii:[...anc(1.7,1.82,1,.72),...anc(4.8,1.82,.9,.72)],aer:[[4.4,3.1],[.3,3.1]]}}},
  {id:'si',R:[35.7,39.1,18,26],H:2.75,per:['ten',BE],soclu:[.3,MR,'ten'],acop:[{t:'sopron',jos:3,h:1.3,ov:.4,mat:'tab',c:TM,pazie:MR}],lat:{0:{},1:{},2:{fara:1},3:{goluri:[[.35,1.25,1.35,2.3,{c:MR,canat:1}]],cutii:anc(.8,1.82,.45,.47)}}},
  ...[[57,60.2],[63.4,67.4]].map(([a,b],i)=>({id:'sj'+i,R:[a,b,17,19.4],H:1.65,per:['ten',BE],soclu:[.25,MR,'ten'],acop:[{t:'sopron',jos:3,h:.75,ov:.35,mat:'tab',c:TM,pazie:MR}],lat:{0:{},1:{fara:1},2:{},3:{goluri:[[.4,1.8,1.05,1.4,{c:MR,canat:1}]]}}}))];
// ---- garajele: șirul lung și cel din capăt; casele de lângă ele
const usi=(L,c0)=>L.map(([u,v,c])=>[c0-v,c0-u,.05,1.98,USA(c,2,.02),'u']);
const gar=[
  {id:'sk',R:[4.6,31.6,12.7,18],H:2.2,per:['ten','#8d8982'],acop:[{t:'sopron',jos:3,h:.4,ov:.25,mat:'tab',c:'#85837d',pazie:'#5f5b54'}],lat:{0:{per:['ten','#a39d92']},1:{},2:{per:['ten','#8f8a80']},3:{goluri:usi([[28.6,31.3,'#8f9698'],[25.8,28.3,'#8a4a36'],[23.1,25.5,'#55382e'],[20.4,22.8,'#7a4238'],[17.7,20.1,'#80463a'],[15,17.4,'#a9aaa6'],[12.3,14.7,'#8d9499'],[9.6,12,'#7c4439'],[7.2,9.3,'#7f8a90']],31.6)}}},
  {id:'sl',R:[-9,-1.4,12.3,17],H:2.15,per:['ten','#99948a'],acop:[{t:'sopron',jos:3,h:.35,ov:.25,mat:'tab',c:'#938d82',pazie:'#5f5b54'}],lat:{0:{},1:{},2:{},3:{goluri:usi([[-4,-1.7,'#5d3a30'],[-6.4,-4.3,'#a5a198'],[-8.7,-6.7,'#8a4a3e']],-1.4)}}},
  {id:'sm',R:[-1.4,2.4,12.1,17],H:2.5,per:['ten','#7f929e'],acop:[{t:'sopron',jos:3,h:.3,ov:.2,mat:'tab',c:'#a08a78',pazie:'#7f8a90'}],lat:{0:{},1:{},2:{per:['tab','#8d9fa9']},3:{goluri:[[.5,3.3,.05,1.98,USA('#bb5a34',2,.02),'u'],[.5,3.3,2.05,2.4,{c:'#a34c2c',canat:9}]]}}},
  {id:'sn',R:[7.4,12.2,-10.6,-5.8],H:2.15,per:['ten','#9c5638'],acop:[{t:'sopron',jos:0,h:.2,ov:.2,mat:'tab',c:'#8d8a82',pazie:'#7a4a36'}],lat:{0:{goluri:[[.3,2.2,.05,1.9,USA('#a35a3a',2,.02),'u'],[2.6,4.5,.05,1.9,USA('#a35a3a',2,.02),'u']]},1:{},2:{},3:{}}},
  {id:'so',R:[-14.6,-9.4,18,26],H:3.3,per:['ten','#dedcd6'],soclu:[.3,'#8f8a80'],acop:[{t:'2',ax:'d',mat:'tab',c:'#6a3f34',h:1.7,ov:.4,timpan:'#dedcd6',pazie:'#5a3228'}],lat:{0:{},1:{},2:{per:['ten','#a5a197']},3:{goluri:[[2.1,3.2,2,2.9,{c:'#6a4a3a',canat:2}]]}}},
  {id:'sp',R:[-9.4,1,18.6,24],H:2.9,per:['ten','#cfc9bb'],soclu:[.3,'#8f8a80'],acop:[{t:'2',ax:'s',mat:'tig',c:'#b0785a',h:1.8,ov:.45,timpan:'#cfc9bb',pazie:'#6a4a3a'}],lat:{0:{},1:{goluri:[[1.5,2.9,1,2.3,{c:AL,canat:2}],[6,7.4,1,2.3,{c:AL,canat:2}]]},2:{},3:{}}},
  // casa bej cu acoperiș înalt, maro, și magazia de tablă mov
  {id:'sq',R:[5.6,16.6,-40,-21.4],H:4.3,per:['ten','#d6cba9'],soclu:[.5,'#8a4a3a'],acop:[{t:'4',mat:'tab',c:'#3b2b2a',h:3.7,ov:.6,pazie:'#3a2422',sub:'#8a6a54'}],lat:{0:{goluri:[2,6,10,14].map(u=>[u,u+1.5,1.3,3,{c:'#e4e2da',canat:2}])},1:{goluri:[2,5,8.2].map(u=>[u,u+1.1,.9,3.2,{c:'#7a4a36',canat:2}])},2:{goluri:[3,8,13].map(u=>[u,u+1.5,1.3,3,{c:'#e4e2da',canat:2}])},3:{goluri:[2,6].map(u=>[u,u+1.5,1.3,3,{c:'#e4e2da',canat:2}])}}},
  {id:'sr',R:[3,12.2,-16.4,-12.6],H:2.5,per:['tab','#6a4038'],acop:[{t:'2',ax:'s',mat:'tab',c:'#4a2b3c',h:.8,ov:.3,timpan:'#4a2b3c',pazie:'#3a2230'}],lat:{0:{goluri:[[.6,3.2,.05,2.2,USA('#46283a',2,.02),'u']]},1:{},2:{},3:{}}}];
export const spate_colfescu={id:'spate_colfescu',o:O,az:132,peDale:1,faraFise:1,inloc:[7735,7729,7725,7734,7733,7730],faraFirme:[],goleste:[dr(12.4,79.4,-2.2,5.8),dr(4,76,11.6,20.5),dr(-15,33,10,46),dr(2.4,18,-42,-5.6)],
  sol:[{m:'asfalt_vechi',h:.1,p:dr(-6,12.9,-11.5,6),c:'#8d8a84'},{m:'pietris',h:.1,p:dr(14,78.6,2,5.8),c:'#a39a88'},{m:'pamant',h:.13,p:dr(12.9,78.6,-1.9,2),c:'#6f7355'},...SC.map(c=>({m:'beton',h:.15,p:dr(c-1.6,c+1.8,-1.9,2)})),{m:'beton',h:.12,p:dr(32,74.6,11.7,19.4),c:'#c9c5bb'},{m:'pamant',h:.13,p:dr(4.6,32,18,21.4),c:'#6f7355'}],linii:[],ziduri:[],
  garduri:[{p:[[31.9,12.6],[31.9,18],[35.7,18]],h:1.9,t:'placi'},{p:[[1.6,-27],[1.6,-12.6]],h:1.7,t:'placi'},{p:[[74.8,19],[74.8,13.6],[95,13.6]],h:1.6,t:'scanduri',c:'#93372a',sem:5},{p:[[79.3,-4],[79.3,6.2]],h:2,t:'zid',c:'#b5626a',cap:'#8a4a40'},{p:[[79.3,6.2],[95,6.2]],h:2,t:'zid',c:'#d5d2cb',cap:'#8a4a40'},
    {p:[[47.9,1.9],[66,1.9]],h:.8,t:'mesh',c:'#5f6a62'},{p:[[70.2,1.9],[78.4,1.9]],h:.8,t:'mesh',c:'#5f6a62'}],
  pomi:[[15,17.6,2.6,138],[8,14.6,.6,120],[13,26.2,.7,108],[8,32.2,.6,122],[8,37.6,.8,128],[0,41.4,.4,96],[8,49.4,.7,112],[8,54,.6,122],[12,58.8,.6,92],[4,62.2,.8,80],[7,65,.6,78],[7,72.8,.6,84],[12,77,.9,104],
    [1,79,16.6,100],[1,86.5,16.4,92],[5,6.4,18.9,132],[15,14.4,19.9,122],[4,21.6,19.6,84],[4,29.6,20,92],[4,31,26,104],[4,31.4,33,112],[15,3.8,-23.4,78],[15,4,-26,92],[15,3.4,-20.6,60],[4,13.8,-15.2,116],[4,3.6,-17.4,78]],
  obiecte:[...sir(64,i=>['tufis',13.6+i*.98,1.5-h(i,3)*.5,i*47,1.25,.12]).filter(t=>!SC.some(c=>Math.abs(t[1]-c)<2.3)&&t[1]<63),...sir(8,i=>['tufis',70.8+i*1,1.2,i*47,.7,.12]),...sir(9,i=>['tufis',20+i*1.3,19.2,i*61,1.2,.12]),
    ['sedan',20.8,4.6,72,1,.1,'#b3241f'],['sedan',28.6,4.5,96,1,.1,'#17181b'],['hatch',39.6,4.4,74,1,.1,'#17181b'],['hatch',52.4,4.3,0,1,.1,'#1f2c5c'],['sedan',56,4.3,0,1,.1,'#d9dadb'],['break_',61.6,4.4,40,1,.1,'#b3b8bb'],['sedan',72.4,4.4,30,1,.1,'#4a3a32'],['hatch',76.2,4.4,30,1,.1,'#1c2450'],['banca',70.6,3,90,1,.14],['banca',26,1.6,90,1,.14]],
  cladiri:[b7735,...b7729,...reno,...gar],firme:[],
  anume(ctx){const {z,K,hex}=ctx,c=(s,y,d,hs,hy,hd,M,k)=>{const e=K.la(s,d);z.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,M,hex(k))};
    for(let i=0;i<4;i++)c(9.6,.108,-3.6+i*2.5,2.4,.006,.05,V,'#d9d9d4');
    // trepte la scări
    for(const q of SC)for(let i=0;i<4;i++)c(q+.1,(i+1)*.07,-1.9+(4-i)*.17,1.4,(i+1)*.07,(4-i)*.17,S.BETON,'#a49d90');
    // gardul gri din lamele orizontale și cel din panouri de beton
    for(let i=0;i<10;i++){c(31.9,.18+i*.19,15.3,.025,.085,2.7,T,'#4a4d52');c(33.8,.18+i*.19,18,1.9,.085,.025,T,'#55525a')}for(const [s,d]of[[31.9,12.6],[31.9,15.3],[31.9,18],[35.6,18]])c(s,1,d,.05,1,.05,V,'#33363a');
    for(let i=0;i<7;i++){c(1.6,.85,-26+i*2.06,.05,.8,.96,S.BETON,'#a8a49a');c(1.6,.95,-27+i*2.06,.09,.95,.09,S.BETON,'#b5b1a6')}
    // parcarea clădirii renovate: dungi albe, dispozitive de blocare galbene, țăruși
    for(let i=0;i<16;i++){const s=34+i*2.6;c(s,.125,14.2,.05,.006,2.3,V,'#d9d9d4');if(i<15){c(s+1.3,.17,12.3,.22,.03,.05,V,'#8a7a30');c(s+1.1,.32,12.3,.02,.16,.02,V,'#b59a2c');c(s+1.5,.32,12.3,.02,.16,.02,V,'#b59a2c');c(s+1.3,.48,12.3,.22,.02,.02,V,'#b59a2c')}}
    // balcoanele deschise ale blocului bej
    for(const [,l,p,a,b,st]of B9){const g=l===2?1:-1;[...st].forEach((q,i)=>{if(q!=='o')return;const y=Y9(i+1),m=(a+b)/2,W=(b-a)/2,k='#b3aea2';c(p+g*.5,y-1.12,m,.5,.08,W,T,k);c(p+g*.96,y-.6,m,.05,.46,W,T,k);for(const d of[a+.05,b-.05])c(p+g*.5,y-.6,d,.5,.46,.05,T,k);c(p+g*.96,y-.12,m,.07,.03,W+.02,T,'#8b8377')})}
    // stâlpul ruginit și felinarul
    c(79,3.6,4.9,.05,3.6,.05,V,'#8a5a44');c(16.4,3.4,4.6,.05,3.4,.05,V,'#a9a69e');c(16.4,6.8,5.2,.04,.03,.6,V,'#a9a69e');c(16.4,6.75,5.8,.09,.05,.22,V,'#8d9094')}};
