// Strada Colfescu, de la magazinul roșu până la intersecție: blocul în L (7731) cu balcoane cu ornamente de cărămidă, corpul lui de colț cu fața piersică,
// casa cu etaj și magazin de la colț (5215), casele albe din curți și garajele din spatele blocului. Rama e cea din platani.js.
import {S} from '../materiale.js';
import {h,dr,sir} from './curte.js';import {cul} from './colt_br.js';import {buc,balc,USA} from './careu.js';
const V=S.VOPSEA,T=S.TENCUIALA,AL='#e2e5e5',O=[211.4,-239.7],Y=k=>2.45+k*2.72,TK=k=>k?Y(k)-1.05:0,HB=16;
const P=(a,b,k0,k1,c)=>[a,b,TK(k0),k1>3?HB-.05:TK(k1+1),'ten',c];
const w=(a,b,k,o={})=>[a,b,Y(k),Y(k)+1.36,{c:cul(Math.round(a*2)+90,k),canat:b-a>2.4?4:b-a>1.6?3:b-a>.9?2:1,...o}];
const col=(a,b,k0=0,o)=>sir(5-k0,j=>w(a,b,k0+j,o));
// ---- blocul lung: fața dinspre stradă
const F=[...col(-5.9,-4.7),...col(-3.6,-2),...col(-.8,.3),...col(7.1,8.3),...col(9.6,11.6),...col(12.8,14.8),...col(16.5,18.4),...col(22.5,23.4),...col(24.4,26.4),...col(27.2,28.4),...col(29.6,30.9),
  [1.5,3,1.1,3.5,USA('#e6e8e8',2,.8),'u'],[3.9,5.5,1.1,3.5,USA('#4a2c22',2,.1),'u'],[19.8,21.4,1.1,3.5,USA('#7a1f2a',2,.3),'u']];
// ---- fața din spate: perechi de balcoane cu câte o fereastră între ele
const SP=[...[[-4,-2],[5.3,7.4],[15.6,17.9],[25.4,27.7]].flatMap(([a,b])=>col(a,b)),...[[-7.6,-5.4],[-.8,1],[2.6,4.4],[8.6,10.4],[12.2,14],[22.4,24.2],[29,31]].map(([a,b])=>w(a,b,0)),[18.9,20.3,.15,2.4,USA('#3a3432',2,.3),'u'],
  ...[[-7.6,-5.4],[-.8,1.4],[2.6,4.4],[8.6,10.8],[12.2,14.4],[19,21],[22.2,24.2],[29,31.4]].flatMap(([a,b])=>col(a,b,1,{ad:.2}))];
// starea balcoanelor din spate, de la etajul unu la patru: litera e geamul (g), balcon deschis (o) sau închis cu panouri albe (p); apoi culoarea parapetului
const BAL=[[-8.2,-4.6,'gpog',['#b9ab93','#cfa677','#cfa677','#c3b69d']],[-1.2,1.9,'ogop',['#b5aa94','#c2ab88','#b4a994','#b7ac98']],[1.9,4.9,'oggo',['#b1a894','#b5aa94','#b4a994','#b7ac98']],[8,11.6,'ggog',['#aaa391','#b1a894','#b4a994','#b7ac98']],[11.6,15.1,'gogo',['#aaa391','#aaa697','#b4a994','#b7ac98']],
  [18.6,21.6,'gggo',['#b3a990','#8b8a86','#8b8a86','#b7ac98']],[21.6,24.7,'gogg',['#b9b092','#c6bb9c','#b5aa94','#b7ac98']],[28.2,32.4,'ogoo',['#b5aa94','#b9ae98','#b4a994','#b7ac98']]];
const runde=(id,l,a,b,d,e,st,c)=>[...st].flatMap((q,i)=>q==='o'?[]:[balc(id+(i+1),l,a,b,d,e,i+1,i+1,()=>c[i],{Y})]);
const b7731=[
  buc('na',-6.8,32.5,-143,-124.4,HB,'#aaa498',{
    1:{u:F,aer:[[8.9,3],[15.6,1],[26.9,2],[-1.4,4]],p:[P(-6.8,7,0,4,'#a7a59e'),P(7,18.6,0,4,'#aea699'),P(18.6,32.5,0,1,'#a89f90'),P(18.6,32.5,2,4,'#b0a99c')],cut:[[6.6,8,.05,.05,8,.05,'tab','#7f8486'],[18.5,8,.05,.05,8,.05,'tab','#7f8486'],...sir(4,k=>[12.9,Y(k+1)-1.06,.02,19.6,.05,.03,'ten','#918c82'])]},
    3:{u:SP,aer:[[-2.9,2],[-1.6,2],[7.9,4],[26.6,3],[26.2,1]],p:[P(-6.8,4.9,0,1,'#b7a684'),P(-6.8,4.9,2,2,'#c4a87f'),P(-6.8,4.9,3,4,'#b9ad98'),P(4.9,18.2,0,4,'#b1a894'),P(18.2,22.2,1,3,'#8f8e89'),P(22.2,32.5,0,2,'#c3b998'),P(22.2,32.5,3,4,'#b8ad97')]}},
    {Y,soclu:'#8d8779',lat:{2:{per:['ten','#aca596'],goluri:[...sir(4,k=>[3,4.6,Y(k+1),Y(k+1)+1.3,{c:AL,canat:2}]),...sir(4,k=>[12.8,14.4,Y(k+1),Y(k+1)+1.3,{c:AL,canat:2}])],cutii:sir(4,k=>[9.3,Y(k+1)-1.06,.02,9.3,.05,.03,'ten','#918c82'])}}}),
  // corpul de colț: zidul gri spre stradă, colțul retras cu bovindouri, aripa piersică dinspre strada laterală
  buc('nb',-18.2,-6.8,-142,-124.3,HB+.3,'#9fa1a0',{1:{u:[...col(-16.3,-15.4),...col(-12.7,-11.1),w(-10.4,-7.7,0)],p:[P(-18.2,-6.8,0,4,'#a1a3a2')],cut:[[-6.95,8,.02,.16,7.9,.03,'ten','#3c3a37']],aer:[[-13.4,3]]},3:{}},{Y,soclu:'#86837b',lat:{0:{per:['ten','#9c9e9d'],goluri:sir(5,k=>[17,17.35,Y(k)+.5,Y(k)+.9,{c:'#8d9290',canat:1}])}}}),
  buc('nc',-22.2,-18.1,-142,-125.7,HB-.2,'#a5a5a2',{1:{u:sir(5,k=>[-21.9,-19.2,Y(k)-(k?.1:.1),Y(k)+1.42,{c:cul(5,k),canat:4}]),p:[P(-22.2,-18.1,0,4,'#a6a7a5')],cut:sir(5,k=>[-20.5,Y(k)-.6,.07,1.65,.46,.06,'ten',k>2?'#8d8a84':'#a9a9a6'])},3:{}},{Y,soclu:'#86837b',lat:{0:{per:['ten','#d6bd9f'],
    goluri:[...sir(5,k=>[14.1,16.1,Y(k)-.1,Y(k)+1.42,{c:cul(5,k),canat:3}]),...sir(5,k=>[12.3,13.1,Y(k),Y(k)+1.3,{c:cul(2,k),canat:1}]),...sir(5,k=>[8.1,10.6,Y(k),Y(k)+1.36,{c:cul(3,k),canat:3}]),...sir(5,k=>[5.7,6.7,Y(k),Y(k)+1.36,{c:cul(8,k),canat:2}]),[.1,1.5,.9,3.4,USA('#7a2f2a',2,.35),'u'],...sir(4,k=>[1.2,3.6,Y(k+1),Y(k+1)+1.36,{c:cul(4,k),canat:3}])],
    cutii:[[15.1,8,.012,1.25,7.95,.014,'ten','#a5a6a4'],[13.4,8,.01,.5,7.95,.012,'ten','#b5b3ad'],...sir(5,k=>[15.1,Y(k)-.6,.07,1.2,.46,.06,'ten',k>2?'#8d8a84':'#a9a9a6']),...sir(4,k=>[6.4,Y(k+1)-1.06,.03,6.5,.17,.04,'ten','#a5694a']),[6.4,.65,.03,6.5,.55,.03,'ten','#9b978d'],[4.6,2.2,.12,.12,.35,.1,'ten','#d8c23a']],aer:[[5,5.2],[11.3,8]]}}}),
  buc('nd',-22.2,-8.3,-156.5,-142,HB,'#cfc0a4',{1:{},3:{p:[P(-22.2,-8.3,0,0,'#d5cbbb'),P(-22.2,-8.3,1,4,'#c0b195')],u:sir(5,k=>w(-20.6,-20,k)).concat(sir(4,k=>w(-12,-11.2,k+1)))}},{Y,soclu:'#8d877b',lat:{
    0:{per:['ten','#dfc6a6'],goluri:[...sir(5,k=>[4.1,4.9,Y(k),Y(k)+1.36,{c:cul(6,k),canat:1}]),...sir(5,k=>[8.2,9.3,Y(k),Y(k)+1.36,{c:cul(7,k),canat:2}]),...sir(5,k=>[10.3,12.8,Y(k),Y(k)+1.36,{c:cul(9,k),canat:3}]),...sir(5,k=>[.6,2.8,Y(k),Y(k)+1.36,{c:cul(11,k),canat:3}])],
      cutii:[...sir(4,k=>[10.3,Y(k+1)-1.06,.03,4.2,.17,.04,'ten','#a5694a']),[3.05,1.75,.02,3.05,.5,.03,'ten','#a5694a'],...sir(4,k=>[3.05,Y(k+1)-.85,.03,3.05,.42,.04,'ten','#a9663f']),[7.3,.65,.03,7.2,.55,.03,'ten','#9b978d']],aer:[[13.3,4.2],[9.8,7]]},
    2:{per:['ten','#cabb9e'],goluri:[...sir(5,k=>[4.8,5.8,Y(k),Y(k)+1.36,{c:k?AL:'#8d9290',canat:k?1:4}]),...sir(5,k=>[7,9.1,Y(k),Y(k)+1.36,{c:k?AL:'#8d9290',canat:k?2:7}]),w(12,13.4,0)],cutii:[[7.25,.95+.6,.012,7.2,1.1,.014,'ten','#dccfbd'],[7.25,Y(1)-1,.03,7.2,.06,.04,'ten','#a39a88']],aer:[[6.3,2.2],[6.4,4.9]]}}}),
  ...BAL.flatMap(([a,b,st,c],i)=>runde('nr'+i,3,a,b,-143,1.05,st,c)),
  // balcoanele dinspre stradă, deasupra intrărilor, și cele de la colț
  ...runde('ns0',1,1.3,4.1,-124.4,.95,'gogg',['#a7a298','#a39e95','#a7a298','#9d998f']),...runde('ns1',1,4.1,6.9,-124.4,.95,'ggog',['#a7a298','#a39e95','#a7a298','#9d998f']),...runde('ns2',1,19,22,-124.4,.95,'ggog',['#a89f90','#a59c8e','#a89f90','#a09789']),
  ...runde('ns3',1,-10.6,-7.4,-124.3,.95,'gogp',['#a2a3a1','#a9a9a6','#a3a4a2','#8f8e8a']),...runde('nw0',2,-8.3,-142.2,-145.8,1,'gggg',['#cdbfa4','#c9bb9f','#cdbfa4','#bfb196']),...runde('nw1',2,-8.3,-153.2,-156,1,'gogp',['#cda97c','#c9bb9f','#a8a69f','#c39f73']),
  ...runde('nn0',0,-22.2,-137.6,-142.9,.9,'gogg',['#a5694a','#a5694a','#b98a68','#a5694a'])];
const DES=[...BAL.map(b=>[3,-143,1.05,...b]),[1,-124.4,.95,1.3,4.1,'gogg',['#a7a298','#a39e95']],[1,-124.4,.95,4.1,6.9,'ggog',['','','#a7a298']],[1,-124.4,.95,19,22,'ggog',['','','#a89f90']],[1,-124.3,.95,-10.6,-7.4,'gogp',['','#a9a9a6']]];
const PL={c:'#eceeed',canat:3,vit:1};
const case_=[
  // casa cu magazin de la colț: parterul cu vitrine și soclu de piatră, etajul cu balcon închis de un parapet alb
  {id:'ne',R:[-26,-16,-101.8,-88],H:3.1,per:['ten','#cfcec9'],soclu:[.85,'#8f8c86'],acop:[{t:'sopron',jos:3,h:.7,ov:.55,mat:'tab',c:'#b9bdbf',pazie:'#6a3a34'}],lat:{0:{goluri:[[1,3.4,1,2.5,PL]]},1:{},2:{goluri:[[3,4.2,1.1,2.4,{c:AL,canat:2}]]},3:{goluri:[]}}},
  {id:'nf',R:[-26,-16,-102.8,-101.7],H:2.75,per:['ten','#d3d2cd'],soclu:[.85,'#7d7a74'],acop:[{t:'sopron',jos:3,h:.2,ov:.45,mat:'tab',c:'#b9bdbf',pazie:'#6a3a34'}],lat:{0:{goluri:[]},1:{fara:1},2:{},3:{goluri:[[.4,2.9,.9,2.6,PL],[3.2,4.3,.15,2.6,USA('#4a4a48',1,.85),'u'],[4.5,6.6,.9,2.6,PL],[7,9.6,.9,2.6,PL]]}}},
  {id:'ng',sus:1,y0:3.1,R:[-25.6,-16,-101.4,-88],H:6.1,per:['ten','#c6c6c2'],acop:[{t:'4',mat:'tab',c:'#c3c7c8',h:1.7,ov:.75,pazie:'#7a4a40',sub:'#cfcbc2'}],lat:{0:{goluri:[[2,3.6,3.9,5.3,{c:AL,canat:2}],[8,9.6,3.9,5.3,{c:AL,canat:2}]]},1:{goluri:[[2,3.6,3.9,5.3,{c:AL,canat:2}]]},2:{goluri:[[9,10,4,5.2,{c:AL,canat:2}]]},3:{goluri:[[.7,2.5,3.95,5.3,{c:AL,canat:2}],[3.2,9.3,4.05,5.75,{ad:1.5,adanc:1.5},'gol']],cutii:[[6.25,3.6,.7,3.1,.5,.06,'ten','#dcdcd8'],[6.25,5.95,.45,3.3,.05,.45,'tab','#b9bdbf']]}}},
  // clădirea albă din spate, cu perete aproape orb; casele albe din curți
  {id:'nh',R:[-14.4,-9.6,-97,-84],H:5.4,per:['ten','#dcdbd6'],soclu:[.4,'#a7a49c'],acop:[{t:'2',ax:'d',mat:'tab',c:'#a9adaf',h:1.1,ov:.35,timpan:'#d8d7d2',pazie:'#7a7a78'}],lat:{0:{},1:{},2:{goluri:[[7,7.8,1.5,2.3,{c:AL,canat:1}],[10,10.8,3.9,4.9,{c:'#5a3a2c',canat:1}]]},3:{goluri:[[1.2,2,1.5,2.4,{c:AL,canat:1}],[3,4,1.4,2.7,{c:'#5a3a2c',canat:2}]]}}},
  {id:'ni',R:[-3.6,7.2,-98.6,-89.4],H:3.3,per:['ten','#d9d3c6'],soclu:[.5,'#8f8a80'],acop:[{t:'4',mat:'tig',c:'#9a6a50',h:2,ov:.5,pazie:'#7a4a3a',sub:'#cfcabf'}],lat:{0:{},1:{},2:{goluri:[[2,3.4,1.2,2.5,{c:AL,canat:2}]]},3:{goluri:[[1.2,2.8,1.2,2.5,{c:AL,canat:2}],[4.4,5.4,.4,2.5,USA('#6a4030',1,.4),'u'],[7.4,9,1.2,2.5,{c:AL,canat:2}]],aer:[[3.6,2.3]]}}},
  {id:'nj',R:[9,20,-98.4,-91],H:5.6,per:['ten','#dddcd6'],soclu:[.5,'#8f8a80'],acop:[{t:'4',mat:'tab',c:'#9da1a2',h:1.5,ov:.5,pazie:'#7a7a78',sub:'#cfcabf'}],lat:{0:{goluri:[[2,3.4,1.2,2.6,{c:AL,canat:2}]]},1:{},2:{},3:{goluri:[[1.2,2.9,1.2,2.6,{c:AL,canat:2}],[5,6,.4,2.6,USA('#5a3a2c',1,.4),'u'],[8,9.7,1.2,2.6,{c:AL,canat:2}],[1.2,2.9,3.9,5.2,{c:AL,canat:2}],[4.6,6.4,3.9,5.2,{c:AL,canat:3}],[8,9.7,3.9,5.2,{c:AL,canat:2}]]}}},
  // garajele cu azbociment din spatele blocului
  {id:'nk',R:[33,35.2,-161,-146],H:2.3,per:['ten','#8f8a80'],acop:[{t:'sopron',jos:0,h:.35,ov:.25,mat:'tab',c:'#8d8a82',pazie:'#6a655c'}],lat:{0:{goluri:[[.4,2.8,.05,2,USA('#b0603c',2,.02),'u'],[3.2,5.6,.05,2,USA('#6a3a30',2,.02),'u'],[9.6,12,.05,2,USA('#8a2f2c',2,.02),'u'],[12.4,14.6,.05,2,USA('#7a8084',2,.02),'u']]},1:{},2:{},3:{}}}];
const gd=(s,n,a,b)=>s.filter(t=>!(t[1]>a&&t[1]<b));
export const colfescu_nord={id:'colfescu_nord',o:O,az:222,peDale:1,faraFise:1,inloc:[7731,5215,7701,7696],faraFirme:['Salon de infrumusetare'],goleste:[dr(-24.5,33.6,-149.5,-120.6),dr(-24.5,-8,-161,-142),dr(-27,20.8,-106,-88)],
  sol:[{m:'pamant',h:.13,p:dr(-23,32.6,-124.3,-120.9),c:'#7c725f'},{m:'beton',h:.15,p:dr(1,7.2,-124.4,-119.6)},{m:'beton',h:.15,p:dr(18.8,22.2,-124.4,-119.6)},{m:'pamant',h:.13,p:dr(-8,32.8,-148.6,-143),c:'#6f7355'},{m:'beton',h:.15,p:dr(18.4,20.8,-149,-143)},{m:'beton',h:.15,p:dr(-26,-16,-105,-102.8)}],linii:[],ziduri:[],
  garduri:[{p:[[-22.8,-121],[.8,-121]],h:.8,t:'mesh',c:'#8d9290'},{p:[[7.4,-121],[18.6,-121]],h:.8,t:'mesh',c:'#8d9290'},{p:[[22.4,-121],[32.6,-121]],h:.8,t:'mesh',c:'#8d9290'},
    {p:[[-4.9,-102.4],[7.4,-102.4]],h:1.75,t:'scanduri',c:'#41664c',sem:7},{p:[[-13.6,-102.4],[-4.9,-102.4]],h:1.45,t:'scanduri',c:'#7a6248',sem:9},{p:[[-15.9,-102.4],[-13.7,-102.4]],h:1.9,t:'scanduri',c:'#26282a',sem:3},{p:[[7.4,-102.4],[16.4,-102.4]],h:1.7,t:'mesh',c:'#22262a'},
    {p:[[-26,-88],[-26,-79]],h:1.7,t:'scanduri',c:'#4a3026',sem:5}],
  pomi:[[12,-10.6,-104.9,132],[5,1.4,-99.8,124],[5,6.2,-100.4,104],[4,-7.4,-99.6,96],[0,12.4,-104.8,128],[0,17.6,-105,118],[1,-22.6,-104.6,36],[4,-19.6,-104.4,62],
    [8,17.4,-118.9,136],[0,22.9,-119.9,118],[8,25.9,-118.9,132],[0,10.2,-119,130],[8,-4.4,-119.1,130],[0,8,-122.6,104],[15,-11.2,-122.6,96],[9,-15.6,-122.5,112],[0,-20.6,-122.4,100],[8,31,-119.2,124],[0,-.6,-119.2,122],
    [4,31.2,-145.8,120],[4,13.4,-146.6,128],[0,9,-146.6,112],[11,3.4,-146.4,104],[4,16.6,-147,104],[12,-25.8,-131.6,116],[9,-25.8,-138.4,120],[13,-25.8,-145.2,122],[4,-25.8,-152,112]],
  obiecte:[...gd(sir(58,i=>['tufis',-22+i*.94,-121.7,i*47,.72,.12]),0,.4,7.7).filter(t=>t[1]<18.4||t[1]>22.6),...sir(42,i=>['tufis',-7+i*.94,-148.2,i*53,1.35,.12]).filter(t=>t[1]<18.2||t[1]>21),...sir(5,i=>['tufis',-7+i*1.3,-145.4,i*71,1.05,.12]),...sir(5,i=>['tufis',-24.6+i*1.9,-104.6,i*61,.8,.12]).filter(t=>t[1]<-20.4),['banca',-24.6,-142.8,-90,1,.14],['banca',-24.6,-137,-90,1,.14]],
  cladiri:[...b7731,...case_],
  firme:[{pct:[[-16.8,-103.34],[-19,-103.34]],y:2.72,w:2.2,h:.3,d:'firma',arg:{bg:'#a8386b',L:[['Salon de înfrumusețare',.5,.52,.66,'#f7f3e8',.92,{f:'carte'}]],P:[]}}],
  anume(ctx){const {z,K,hex}=ctx,c=(s,y,d,hs,hy,hd,M,k)=>{const e=K.la(s,d);z.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,M,hex(k))};
    // balcoanele deschise și ornamentele de cărămidă din parapete
    for(const [l,d,e,a,b,st,k]of DES){const g=l===1?1:-1;[...st].forEach((q,i)=>{const y=Y(i+1),f=d+g*e,m=(a+b)/2,W=(b-a)/2;if(q==='o'){const C=k[i]||'#a9a498';c(m,y-1.12,d+g*e/2,W,.08,e/2,T,C);c(m,y-.6,f-g*.05,W,.46,.05,T,C);for(const s of[a+.05,b-.05])c(s,y-.6,d+g*e/2,.05,.46,e/2,T,C);c(m,y-.12,f-g*.05,W+.02,.03,.07,T,'#8b8377')}
      if(l===3)for(const u of[-.55,0,.55])c(m+u*W,y-.62,f+g*.02,.13,.13,.025,T,'#7a3f30')})}
    // trepte, copertine și balustrade la intrări
    for(const [s,W]of[[4.1,2.8],[20.5,1.5]]){for(let i=0;i<6;i++)c(s,(i+1)*.09,-124.4+(6-i)*.2,W,(i+1)*.09,(6-i)*.2,S.BETON,'#a49d90');for(const e of[-1,1]){c(s+e*W,1.2,-123.2,.02,.02,1.1,V,'#b59a3a');c(s+e*W,.7,-122.2,.02,.5,.02,V,'#b59a3a')}}
    c(-22.8,.1,-141.2,.6,.1,1,S.BETON,'#a49d90');c(19.6,2.75,-143.6,1,.05,.6,S.TABLA,'#7a7a78');
    // soclul de piatră al casei de la colț, stâlpii albi cu poarta de fier, plăcuțele albastre, țărușii alb-roșii
    for(let i=0;i<46;i++)c(-25.8+h(i,1)*9.5,.12+h(i,2)*.62,-102.83,.08+h(i,3)*.12,.06+h(i,4)*.07,.03,S.BETON,h(i,5)>.5?'#6a6762':'#a9a69e');
    for(const s of[16.6,18.2,20.6])c(s,.85,-102.4,.16,.85,.16,T,'#dcdbd5');c(17.4,.8,-102.4,.62,.75,.025,V,'#2a2e32');
    for(const s of[-9.8,5.2]){c(s,.4,-120.4,.02,.4,.02,V,'#6a6e70');c(s,.85,-120.38,.2,.13,.015,V,'#2c4f9c')}
    for(let i=0;i<5;i++){const s=-14.5-i*1.5;for(let j=0;j<4;j++)c(s,.1+j*.2,-117.2,.045,.1,.045,V,j%2?'#e8e8e6':'#c23a2c')}
    c(-24.8,4.3,-105.4,.11,4.3,.11,S.BETON,'#a9a69e');c(4.6,3.2,-147.6,.05,3.2,.05,V,'#3f7a74');c(22.4,3.1,-149,.04,3.1,.04,V,'#a9a69e')}};
