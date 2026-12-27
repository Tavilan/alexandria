// Peste drum de Loterie: blocul-turn cu plopi (1352), cu tâmplăria neagră în capăt, chioșcul cu patiserie și clădirea galbenă P+2 (1356) cu piese auto și amanet.
// Rama merge pe lungul blocului: s de la bulevard spre sud-est, d crește spre parcarea cu plopi. Cotele sunt citite din fotografii.
import {S} from '../materiale.js';
import {h,dr,sir} from './curte.js';import {cul} from './colt_br.js';import {buc,balc,USA} from './careu.js';
const T=S.TENCUIALA,V=S.VOPSEA,Y=k=>2.45+k*2.72,B1='#cbbfa7',B2='#d6ccb6',B3='#bfb296',OR='#c4783f',AL='#e2e5e5',NG='#2b2e31',N=11,NT=12;
const pl=(a,b,y0,y1,c)=>[a,b,y0,y1,'ten',c],w=(a,b,n=N,k0=0)=>sir(n-k0,i=>[a,b,Y(k0+i),Y(k0+i)+1.32,{c:cul(Math.round(a*2)+230,k0+i),canat:b-a>1.8?3:b-a>1.25?2:1}]);
// petice de panouri mari, bej deschis și bej închis, ca pe pereții de beton
const pet=(a,b,n)=>sir(Math.ceil(n/3),i=>pl(a,b,Y(i*3)-1,Math.min(Y(i*3+3)-1,Y(n-1)+2.3),[B1,B2,B3,'#cfc4ae'][Math.floor(h(a,i)*4)]));
const oran=(a,b)=>[pl(a,b,0,Y(5)-1,OR),pl(a,b,Y(2)-1,Y(3)-1,'#b9703c')];
const corp=(id,a,b,n,W,p,x={})=>buc(id,a,b,-5.4,5.4,Y(n-1)+2.4,B1,{1:{u:[...W.flatMap(([q,r])=>w(q,r,n)),...(x.u||[])],p:[...pet(a,b,n),...p],aer:x.aer||[]},3:{u:W.flatMap(([q,r])=>w(q,r,n)),p:[...pet(a,b,n),pl(a,b,0,Y(0)+1.7,'#a39a88')],aer:[[W[0][0]-.3,3],[W[0][0]-.3,7]]}},{Y,cap:B2,soclu:'#8f897b',ac:{t:'terasa',atic:.25,am:'ten',ac:'#6f6a60'},lat:x.lat||{}});
// coloane de balcoane: g închis cu geam, o deschis
const col=(id,l,a,b,d,e,st,c)=>[...st].flatMap((q,i)=>q==='o'?[]:[balc(id+(i+1)+'_',l,a,b,d,e,i+1,i+1,()=>typeof c==='function'?c(i+1):c,{Y})]);
const ST=[['pa',1,21.3,24.2,5.4,'gggoggggggog'],['pb',1,25.5,28.4,5.4,'gggggggggggg'],['pc',1,49,51.7,5.4,'gggggggggggo'],['pd',1,51.8,54.4,5.4,'ooggggogggoo'],['pe',3,21.3,24.2,-5.4,'ggoggggoggg'],['pf',3,25.5,28.4,-5.4,'gogggggggog'],['pg',3,49,51.7,-5.4,'ggggogggogg'],['ph',3,51.8,54.4,-5.4,'gggoggggggg'],['pi',0,12.3,2.8,-.3,'ggggggggog'],['pj',0,12.3,-.3,-3.4,'gogggggggo']];
const PC=(id)=>k=>id==='pd'&&k<5?OR:id==='pc'&&k<3?'#c9a878':h(id.charCodeAt(1),k)<.3?'#dcd5c4':h(id.charCodeAt(1),k)<.55?'#b4aa95':'#c8bca3';
const f=(P,Q,y,ww,hh,bg,L,D=[])=>({pct:[P,Q],y,w:ww,h:hh,d:'firma',arg:{bg,L,P:D}});
// clădirea galbenă
const GA='#d6bb80',GG='#a89c84',Z=k=>1.15+k*2.95,gw=(a,b,k,o={})=>[a,b,Z(k),Z(k)+1.35,{c:cul(Math.round(a*2)+310,k),canat:b-a>1.8?3:2,...o}];
const lat1356=[18,22.4,26.8,31.2,35.6,40,44.4,48.8,53.2,57.6,62].flatMap((a,i)=>sir(3,k=>i%3===1&&k===0?[a,a+1.2,.15,2.4,USA('#6a4a35',1,.3),'u']:gw(a,a+(i%2?2.4:1.5),k)));
export const colt_plopi={id:'colt_plopi',o:[522.1,325.3],az:132,peDale:1,faraFise:1,inloc:[1352,1356],faraFirme:['Open ForMore','Open forMore','Open Fornetti','Loteria Română'],
  goleste:[dr(3.6,66,-7.5,18.4),dr(3.6,16,-19,-7.5),dr(6.4,68,-40.4,-25.4)],
  sol:[{m:'pamant',h:.13,p:dr(7.6,12.3,-7,8.6),c:'#6f7355'},{m:'pamant',h:.13,p:dr(12.3,64,6.4,10.2),c:'#6f7355'},...[27.6,51.6].map(s=>({m:'beton',h:.15,p:dr(s-1.6,s+1.6,5.4,11)})),{m:'beton',h:.14,p:dr(6.6,16.6,-40.4,-25.4),c:'#a8a196'},{m:'pamant',h:.155,p:dr(10.4,16.4,-34,-27),c:'#77704f'}],linii:[],ziduri:[],
  garduri:[{p:[[7.5,-1.6],[7.5,8.6]],h:1.1,t:'mesh',c:'#5f6a66'},{p:[[7.5,-6.8],[7.5,-1.8]],h:1,t:'mesh',c:'#23272a'},{p:[[7.5,8.7],[25.6,10.3]],h:1,t:'mesh',c:'#5f6a66'},{p:[[29.4,10.3],[49.6,10.3]],h:1,t:'mesh',c:'#5f6a66'},{p:[[53.6,10.3],[64,10.3]],h:1,t:'mesh',c:'#5f6a66'}],
  pomi:[[18,9.6,7,96],[18,10,1.2,66],[18,10.4,-.8,62],[18,10,-6.6,104],[18,9.4,10.6,78],[0,15.6,9.4,112],[18,24,8.6,98],[18,31.4,8.4,92],[18,34.6,8.6,78],[18,40,8.8,102],[18,43.8,8.6,94],[4,37.6,8.8,70],[18,57.6,8.8,108],[18,64,8.8,102],[13,12,-30.6,58],[0,9.2,-29.4,56]],
  obiecte:[...sir(5,i=>['tufis',9+i*.1,7.6-i*1.9,i*47,.6,.12]),...sir(24,i=>['tufis',13.6+i*2.1,9.6,i*61,.55,.12]).filter(t=>Math.abs(t[1]-27.6)>2&&Math.abs(t[1]-51.6)>2),['tufis',11.4,-33,20,.5,.12],['tufis',12.6,-28,70,.45,.12]],
  cladiri:[
    corp('pA',12.3,20,N,[[14.1,15.8],[17.7,19.4]],[],{aer:[[19.6,9],[14,4]],lat:{0:{per:['ten',B2],goluri:[[.6,2,.3,2.8,USA('#17191b',2,.7),'u'],[2.5,5,.5,2.8,{c:'#17191b',canat:3,vit:1}],[5.6,8,.5,2.8,{c:'#17191b',canat:3,vit:1}],[8.7,10.1,.4,2.8,{c:'#e8e8e4',canat:3,vit:1}]],cutii:[[5.4,1.6,.01,5.35,1.58,.01,'ten','#1e2022'],[5.4,(Y(5)+3.2)/2,.008,5.35,(Y(5)-3.4)/2,.01,'ten','#a9a08d']]}}}),
    corp('pB',20,31.9,NT,[[20.3,21.2],[29.4,30.6]],[],{u:[[26.6,28.6,.2,2.5,USA('#7a4a35',2,.35),'u']],aer:[[21.6,2]]}),
    corp('pC',31.9,45,N,[[33.1,34.6],[36.2,37.8],[40,41.6],[43.4,44.7]],[pl(39,45,0,Y(1)-1,OR),pl(35,39,Y(1)-1,Y(4)-1,'#c9b98e')],{aer:[[35.2,9],[38.4,6],[35.2,2]]}),
    corp('pD',45,56.9,NT,[[46.4,47.7],[55.3,56.5]],[pl(45,49,0,Y(1)-1,OR),pl(45,52,Y(1)-1,Y(5)-1,'#d6c79a'),...oran(51.7,56.9)],{u:[[50.4,53,.2,2.5,USA('#4a3226',3,.4),'u']],aer:[[48.1,6],[48.1,9]]}),
    corp('pE',56.9,63.8,N,[[58.9,60.5],[61.7,63.3]],oran(56.9,63.8),{aer:[[61.1,3]]}),
    // camerele de pe acoperiș, peste coloanele de balcoane
    ...[[21.3,28.4],[49,54.4]].map(([a,b],i)=>({id:'pr'+i,sus:1,y0:Y(NT)-.6,R:[a,b,-6,6.2],H:Y(NT)+2,per:['ten',B2],acop:[{t:'terasa',atic:.2,am:'ten',ac:'#6f6a60'}],lat:{0:{},2:{},1:{goluri:[[.4,2.6,Y(NT)-.1,Y(NT)+1.3,{c:'#5f6f6a',canat:3}],[b-a-2.7,b-a-.4,Y(NT)-.1,Y(NT)+1.3,{c:AL,canat:3}]]},3:{goluri:[[.4,2.6,Y(NT)-.1,Y(NT)+1.3,{c:AL,canat:3}]]}}})),
    ...ST.flatMap(([id,l,a,b,d,st])=>col(id,l,a,b,d,.95,st,PC(id))),
    // chioșcul alb cu copertină verde
    {id:'pk',R:[11.6,14.6,-16.8,-8.7],H:3.1,per:['ten','#e4e6e3'],soclu:[.35,'#2f7a4a'],acop:[{t:'terasa',atic:.12,am:'ten',ac:'#5a4a3a'}],lat:{1:{},2:{},3:{},0:{goluri:[[.3,1.9,1.35,2.5,{c:AL,canat:2,vit:1}],[2.1,3.3,1.35,2.5,{c:AL,canat:1,vit:1}],[3.6,5.6,.5,2.4,{c:'#8a4a2a',canat:4,vit:1}],[5.8,6.5,.4,2.4,USA(AL,1,.6),'u'],[6.6,7.3,.45,2.3,{c:'#b3342a',canat:1}]]}}},
    // clădirea galbenă P+2
    {id:'py',R:[16.3,67,-38.8,-26.6],H:9.4,per:['ten',GA],soclu:[.3,'#a89060'],acop:[{t:'2',ax:'s',mat:'tab',c:'#6a5a50',h:1.3,ov:.45,pazie:'#5a4a3c',sub:'#b9a888',timpan:GG}],lat:{
      0:{goluri:[[2.95,4,.6,2.75,USA(AL,1,.75),'u'],[2.2,2.85,1.4,2.7,{c:AL,canat:1}],[9.05,9.95,.55,2.75,USA(AL,1,.75),'u'],[8.1,8.95,1.25,2.65,{c:AL,canat:1}],gw(2.4,4.1,1,{c:AL}),gw(2.4,4.1,2,{c:'#7a5a3a'})],
        cutii:[[6.1,7.75,.03,6.12,1.5,.03,'ten',GG],...[1,2].flatMap(k=>[5.6,7].flatMap(u=>sir(4,i=>[u-.13+(i%2)*.28,Z(k)+.75+Math.floor(i/2)*.28,.05,.1,.1,.03,'ten','#4a4238'])))],aer:[[7.4,3]]},
      1:{goluri:lat1356.map(([a,b,...r])=>[a-16.3,b-16.3,...r]),cutii:[[25.35,7.75,.03,25.3,1.5,.03,'ten',GG]]},3:{goluri:lat1356.map(([a,b,...r])=>[67-b,67-a,...r]),cutii:[[25.35,7.75,.03,25.3,1.5,.03,'ten',GG]]},2:{}}},
    ...[24.6,37.8,51].flatMap((a,i)=>[1,3].flatMap(l=>[1,2].map(k=>({id:'pz'+i+l+k,sus:1,y0:Z(k)-1,R:l===1?[a,a+3.4,-26.65,-25.6]:[a,a+3.4,-39.8,-38.75],H:Z(k)+1.55,per:['ten',k===2?'#b5aa92':GA],acop:[{t:'terasa',atic:.02,am:'ten',ac:'#6a5a50'}],lat:Object.fromEntries([0,1,2,3].map(j=>[j,j===(l+2)%4?{fara:1}:{goluri:[[.07,j%2?3.33:.98,Z(k)-.1,Z(k)+1.35,{c:cul(a+l,k),canat:j%2?4:1}]]}]))}))))],
  firme:[f([11.05,-16.6],[11.05,-9.1],2.62,7.5,.62,'#1f8a5a',[['OPEN FOR MORE',.68,.5,.5,'#eef2ee',.45,{f:'gros',it:1}],['Fornetti',.2,.5,.62,'#eef2ee',.24,{f:'carte',it:1}]]),
    f([12.22,3.3],[12.22,4.9],2.2,1.6,1.1,'#17181a',[['RECLAME',.5,.62,.34,'#d8342a',.86,{f:'gros'}]]),f([12.2,-3.2],[12.2,2.6],2.75,5.8,.5,'#17181a',[['TÂMPLĂRIE  ·  FERESTRE  ·  UȘI',.5,.52,.56,'#e4e4e0',.9,{f:'gros'}]]),
    f([16.2,-32.4],[16.2,-30],3.25,2.4,.75,'#eceae4',[['PIESE AUTO IMPORT',.5,.3,.36,'#b3282a',.92,{f:'gros'}]],sir(7,i=>['o',.1+i*.13,.72,.13,['#3a5aa0','#8a8d90','#c23030'][i%3]])),f([16.2,-36.4],[16.2,-34.8],3.2,1.6,.4,'#4f9a4a',[],[['r',.24,.24,.42,.14,'#dfe8d8'],['r',.24,.56,.6,.14,'#dfe8d8']]),
    f([16.2,-27.35],[16.2,-26.75],1.5,.6,2.5,'#e6d23a',sir(6,i=>['AMANET'[i],.5,.1+i*.16,.14,'#c23030',.7,{f:'gros'}])),f([10.55,-30],[10.55,-28.6],.45,1.4,1.9,'#23409a',['PIESE','AUTO','IMPORT','TOATE','MĂRCILE'].map((t,i)=>[t,.5,.13+i*.185,.14,'#eef0f4',.86,{f:'gros'}]))],
  anume({z,K,hex}){const c=(s,y,d,hs,hy,hd,M,k)=>{const e=K.la(s,d);z.cutie(e[0],y,e[1],K.ang(0),hs,hy,hd,M,hex(k))};
    // balcoanele deschise: parapet și placă
    for(const [id,l,a,b,d,st] of ST)[...st].forEach((q,i)=>{if(q!=='o')return;const y=Y(i+1),k=PC(id)(i+1);if(l===0){const m=(b+d)/2,W=Math.abs(b-d)/2;c(a-.48,y-1.12,m,.48,.08,W,T,k);c(a-.9,y-.6,m,.05,.45,W,T,k);for(const e of[-1,1])c(a-.48,y-.6,m+e*(W-.05),.46,.45,.05,T,k)}else{const e=l===1?1:-1,m=(a+b)/2,W=(b-a)/2;c(m,y-1.12,d+e*.48,W,.08,.48,T,k);c(m,y-.6,d+e*.9,W,.45,.05,T,k);for(const g of[-1,1])c(m+g*(W-.05),y-.6,d+e*.48,.05,.45,.46,T,k)}});
    // dungile cărămizii din parapete
    for(const [id,l,a,b,d,st] of ST)if(l!==3)[...st].forEach((q,i)=>{if(h(id.charCodeAt(1),i+20)>.55)return;const y=Y(i+1)-.62;if(l===0)c(a-.965,y,(b+d)/2,.012,.14,Math.abs(b-d)*.4,T,'#8f4a38');else c((a+b)/2,y,d+.965,(b-a)*.36,.14,.012,T,'#7a4236')});
    // copertinele intrărilor, treptele, băncile, panoul albastru
    for(const s of[27.6,51.6]){c(s,2.85,6.3,1.7,.08,.95,T,'#8b8074');c(s-1.5,1.4,7,.08,1.4,.08,T,'#7a5140');c(s+1.5,1.4,7,.08,1.4,.08,T,'#7a5140');c(s,.12,6.2,1.5,.12,.8,S.BETON,'#a89c8c')}
    for(const [s,d]of[[30.6,7],[48.2,7],[55,7]]){for(let i=0;i<4;i++)c(s,.5,d-.2+i*.12,.85,.018,.048,T,'#a8402f');for(const u of[-.7,.7])c(s+u,.32,d,.04,.3,.2,T,'#5a2a26')}
    c(10.6,1.3,-29.3,.03,1.05,.72,V,'#23409a');c(15.7,.2,-29,.55,.2,.8,S.BETON,'#9a8f84');c(15.7,.3,-35.7,.55,.3,.9,S.BETON,'#9a8f84');
  }};
