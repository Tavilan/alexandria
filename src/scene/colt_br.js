// Blocul din colțul Brâncoveanu cu Dunării: partea joasă, P+4, cu bovindou în colț și panouri de cărămidă, partea înaltă, P+7, cu balcoane rotunjite și brâie roz,
// aripa de cărămidă de pe Dunării. Aceeași ramă ca la strada Brâncoveanu; cotele sunt citite pe fațadele aduse la plan drept din fotografii.
import {S} from '../materiale.js';import {latura} from '../fatade.js';import '../desene_coltbr.js';
import {h,dr,lum,sir} from './curte.js';
const O=[422.3,170],AZ=42,T=S.TENCUIALA,V=S.VOPSEA,J={jos:1},AL='#e6e8e8',MR='#5a4030',ALB='#1f2f6a',GR='#bdb3a2',GRB='#c9c0b1',CAR=['car','#ffcfa6'],RZ='#d9a894',BT='#a39a8b',PAS=2.65,Y=k=>4.85+k*PAS;
export const cul=(a,k)=>{const r=h(a,k);return r<.12?MR:r<.2?'#3a4a72':AL};
// ferestrele unei coloane, etaj cu etaj; caramida = panoul din jurul lor
export const col=(u0,u1,n,k0=0,ad=.12)=>sir(n-k0,i=>[u0,u1,Y(i+k0),Y(i+k0)+1.28,{c:cul(u0,i+k0),canat:u1-u0>2?3:u1-u0>1.2?2:1,ad}]);
export const pan=(u0,u1,n,k0=0,m=CAR,y0=-.95,y1=1.42,g=.03)=>sir(n-k0,i=>[(u0+u1)/2,Y(i+k0)+(y0+y1)/2,.012,(u1-u0)/2,(y1-y0)/2,g,...m]);
const rame=(u0,u1,U0,U1,n,k0=0)=>[...pan(U0,u0-.02,n,k0),...pan(u1+.02,U1,n,k0),...pan(u0-.02,u1+.02,n,k0,CAR,-.95,-.04)];
export const braie=(w,n,c,u0=0)=>sir(n,i=>[(u0+w)/2,Y(i)-1.12,.03,(w-u0)/2,.10,.04,'ten',c]);
export const aer=(L,n)=>sir(n,i=>i).flatMap(i=>L.filter(([u,p])=>h(u,i+3)<p).map(([u])=>[u,Y(i)-.55]));
// o coloană de balcoane: P e conturul, fețele se închid cu geam; `des` lasă deschise unele etaje
export const stiva=(id,P,fete,n,c,des=.12,sus=1)=>{const p3=P.length>4||0,Q=P.length===4&&typeof P[0]==='number'?[[P[0],P[2]],[P[0],P[3]],[P[1],P[3]],[P[1],P[2]]]:P;return{id,sus:1,y0:3.72,P:Q,H:Y(n-1)+1.28+.75*sus,per:['ten',c],acop:[{t:'terasa',atic:.12,am:'ten',ac:c}],lat:Object.fromEntries(Q.map((a,i)=>{const b=Q[(i+1)%Q.length],w=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!fete.includes(i))return[i,{fara:1}];
  return[i,{goluri:sir(n,k=>{const o=typeof des==='function'?des(k,i):h(id.length+Q[0][0],k*1.7)<des,m=cul(Q[0][1],k);return[w<1?.03:.08,w-(w<1?.03:.08),Y(k)-.02,Y(k)+1.32,o?{c:'#6a5f52',canat:1,ad:.9,sem:.04}:{c:m,canat:Math.max(1,Math.round(w/.78)),ad:.05,sus:k%3?.0:.42}]}),cutii:sir(n,k=>[w/2,Y(k)-1.08,.02,w/2+.02,.07,.05,'bet','#958d80'])}]}))}};
const wA=19.0,A5=s=>-14.6-s,B6=s=>-33.6-s,W1=d=>d-14.4,W2=d=>d-28.6,NA=4,NB=7,ND=6;
const ALM={c:'#dcdfe0'};
export const colt_br={id:'colt_br',o:O,az:AZ,faraFise:1,inloc:[7774,7775,7776],faraFirme:[],
  goleste:[dr(-34,-7,9.2,28.2),dr(-54.4,-34,10.2,54.2),dr(-15,-5.6,16,52),dr(-14.6,-2,2.1,16)],
  sol:[{m:'pavele',h:.13,c:'#d3aea0',p:dr(-15.4,-6.4,3.9,15.4)},{m:'beton',h:.14,p:dr(-14.6,-13.2,15,27.6),c:'#a7a095'},{m:'iarba',h:.13,p:dr(-13.2,-9.6,15.4,30)},{m:'pavele',h:.13,p:dr(-34,-14.6,8.6,9.9)},{m:'asfalt',h:.05,p:dr(-36,-14.6,27.6,54),c:'#8b8890'}],linii:[],garduri:[],ziduri:[],
  pomi:[[12,-10.6,17.6,150],[12,-10.2,24.8,166],[12,-10,32.6,170],[12,-10.3,40.4,158],[12,-10,48,150],[4,-13.6,29.6,90]],
  obiecte:[['hatch',-10.6,12.6,42,1,.14,'#17181b'],['break_',-9.4,9.8,60,1,.14,'#eceded'],...sir(4,i=>['hatch',-18,33+i*3,90,1,.05,['#b8262e','#17181b','#7d8488','#e6e7e7'][i]]),...sir(6,i=>['tufis',-12.6+h(i,2)*1.4,16+i*1.7,i*50,.7+h(i,1)*.5,.12])],
  cladiri:[
    // partea joasă
    {id:'cA',P:[[-33.6,9.9],[-33.6,22.3],[-28.3,22.3],[-28.3,27.6],[-14.6,27.6],[-14.6,9.9]],H:15.75,per:['ten',GR],acop:[{t:'terasa',atic:.05,am:'ten',ac:GR}],lat:{
      5:{goluri:[...col(A5(-29.15),A5(-32.1),NA).map(g=>[Math.min(g[0],g[1]),Math.max(g[0],g[1]),g[2],g[3],{c:cul(3,g[2]|0),canat:3,ad:.12}]),...col(A5(-26.95),A5(-28.05),NA),...col(A5(-20.3),A5(-21.4),NA),
          [A5(-22.75),A5(-25.75),1.55,3.2,{...ALM,canat:3}],[A5(-26.2),A5(-27.7),.75,2.9,{...ALM,canat:2},'u'],[A5(-27.75),A5(-28.55),1.35,2.9,{...ALM,canat:1}],[A5(-29.6),A5(-32.6),1.5,2.9,{...ALM,canat:3}],[A5(-20.2),A5(-21.7),.55,3.05,{c:'#dcd8cc',canat:2},'u']],
        cutii:[...rame(A5(-26.95),A5(-28.05),A5(-25.9),A5(-29),NA),...pan(A5(-20.3),A5(-21.4),NA,0,CAR,-1.0,-.05),...braie(wA,NA,'#c9beac'),[A5(-22.3),1.75,.12,.42,1.75,.16,'car','#ff9a86'],[A5(-19.75),1.75,.12,.42,1.75,.16,'car','#ff9a86'],[A5(-28.85),1.75,.05,.28,1.75,.07,'car','#c07a68'],[A5(-17),1.7,.03,2.4,1.7,.05,'ten','#b04448'],[A5(-24.3),.7,.03,1.6,.7,.05,'ten','#d9d5cc'],[A5(-31.3),.7,.03,2.3,.7,.05,'ten','#cfcac0'],[9.5,3.62,.05,9.5,.05,.10,'bet','#8f887b']],
        aer:[...aer([[A5(-25.95)-.5,0],[A5(-28.6),.3],[A5(-19.9)-.05,.8],[A5(-31.6),.35]],NA),[A5(-22.4),3.05]]},
      4:{goluri:[...sir(NA,k=>[1.1,3.9,Y(k),Y(k)+1.3,{c:k===1?'#6a5f52':AL,canat:k===1?1:4,ad:k===1?.9:.1}]),...col(5.4,6.3,NA),...col(9.8,11,NA),...[[1.5,2.9],[4.9,6.2],[11,12]].map(([a,b])=>[a,b,1.7,2.95,{c:AL,canat:2}]),[7.6,9.3,.7,3,{c:'#8a8378',canat:2},'u'],[16.0,17.2,.35,2.9,{c:AL,canat:1},'u']],
        cutii:[...pan(.02,.42,NA),...rame(5.4,6.3,4.1,7.2,NA),...rame(9.8,11,8.8,12,NA),...pan(1.1,3.9,NA,0,['ten','#b7b09f'],-1.0,-.06),...braie(17.7,NA,'#c9beac'),...sir(13,i=>.5+i*.24).flatMap(y=>{const G=[[1.5,2.9,1.7,2.95],[4.9,6.2,1.7,2.95],[7.6,9.3,.7,3],[11,12,1.7,2.95]].filter(g=>y+.1>g[2]-.06&&y-.1<g[3]+.06),P=[.1,...G.flatMap(g=>[g[0]-.08,g[1]+.08]),13.1],o=[];for(let i=0;i<P.length;i+=2)o.push([(P[i]+P[i+1])/2,y,.02,(P[i+1]-P[i])/2,.10,.03,'ten','#ddd3b6']);return o})],aer:aer([[4.7,.4],[7.6,.4]],NA)},
      1:{goluri:col(1.5,3,NA)},3:{goluri:[...col(1.5,3,NA),...col(6,7.4,NA),...col(10,11.4,NA)],cutii:pan(4,5.4,NA)},2:{goluri:col(1.5,3,NA)}}},
    {id:'cAc',R:[-22.3,-19.1,9.75,14],sus:1,y0:15.4,H:17.1,per:['ten',GR],acop:[{t:'sopron',jos:3,h:.5,ov:.3,mat:'tab',c:'#6a5348',pazie:'#4a342a'}],lat:{3:{cutii:sir(9,i=>[.25+i*.34,16.75,.05,.05,.3,.05,'vop','#4a3226'])}}},
    stiva('cA1',[-25.9,-22.9,8.9,10],[0,2,3],NA,GRB,.0),
    stiva('cA2',[[-19.3,8.8],[-19.3,10.5],[-16,14.9],[-13.7,14.9],[-13.7,11.2],[-16.1,8.8]],[0,2,3,4,5],NA,GRB,.0),
    // partea înaltă
    {id:'cB',P:[[-50.1,10.9],[-53.8,14.4],[-53.8,28.6],[-38,28.6],[-38,22.3],[-33.6,22.3],[-33.6,10.9]],H:23.5,per:['ten',GRB],acop:[{t:'terasa',atic:.45,am:'ten',ac:GR}],lat:{
      0:{goluri:[...col(.5,4.4,NB).map(g=>[...g.slice(0,4),{c:cul(9,g[2]|0),canat:4,ad:.12}]),[.3,2.6,.45,3.1,{...ALM,canat:2}],[2.8,4.7,.45,3.1,{...ALM,canat:2},'u']],cutii:[[.12,13.6,.03,.14,9.9,.05,'ten',RZ],[4.98,13.6,.03,.14,9.9,.05,'ten',RZ]]},
      1:{goluri:[...col(2.9,4.1,NB),...col(11.4,13,NB),[.5,3.6,.5,3.1,{...ALM,canat:3}],[11.2,13.9,.4,3,{...ALM,canat:3},'u'],[5,10.4,.7,3,{...ALM,canat:5}]],cutii:[...braie(4.2,NB,RZ),...rame(11.4,13,10.75,14.2,NB)],aer:aer([[2.3,.5],[10.9,.25]],NB)},
      2:{goluri:[...col(2,3.4,NB),...col(7,8.4,NB),...col(12,13.4,NB)],cutii:pan(4.5,6,NB)},3:{fara:1},4:{goluri:col(1.2,2.8,NB)},5:{cutii:sir(NB,i=>[5.7,Y(i)-1.12,.02,5.7,.04,.03,'ten','#a89f90'])},
      6:{goluri:[...col(.3,1.75,NB)],cutii:[...pan(1.85,2.35,NB,3),...pan(.02,.24,NB,3),...pan(.24,1.8,NB,0,['ten','#b9b09f'],-.95,-.06),...braie(16.5,NB,RZ,12.4)],aer:aer([[13,.8],[14.1,.45]],NB)}}},
    {id:'cBp',R:[-50.1,-33.6,10.45,11.2],H:3.62,per:['vop','#d3d6d8'],soclu:[.55,'#b9b7b0','ten'],acop:[{t:'terasa',atic:.12,am:'vop',ac:'#3a6a94'}],lat:{3:{goluri:[[6.65,8.05,.35,2.6,{...ALM,canat:2},'u']]}}},
    stiva('cB1',[-40,-36.9,9.45,11],[2,3],NB,GR,.0),
    stiva('cB2',[[-44.7,9.2],[-45.35,9.4],[-45.75,9.85],[-45.9,10.5],[-45.9,11],[-40,11],[-40,9.2]],[0,1,2,3,6],NB,GRB,.0),
    stiva('cW1',[[-55.3,19.9],[-55.3,25.2],[-53.7,25.2],[-53.7,18.6],[-54.5,18.75],[-55.1,19.2]],[0,1,3,4,5],NB,GRB,.3),
    // aripa de cărămidă
    {id:'cC',R:[-53.8,-36,28.6,53.6],H:20.9,per:['ten',GRB],acop:[{t:'terasa',atic:.05,am:'ten',ac:GR}],lat:{
      0:{goluri:[...col(.6,3.2,ND),...col(4.1,5.8,ND),...col(7.1,8.8,ND),...col(18.8,20.4,ND),[.3,6.8,.5,3,{...ALM,canat:6}],[7.1,8.6,.35,3,{...ALM,canat:2},'u'],[9,12.2,.7,3,{...ALM,canat:3}],[13,17.6,.5,3,{...ALM,canat:4}],[19.6,21.2,.35,3,{...ALM,canat:2},'u'],[21.5,24.4,.7,3,{...ALM,canat:3}]],
        cutii:[...pan(.02,.55,ND),...pan(3.25,4.05,ND),...pan(5.85,7.05,ND),...rame(18.8,20.4,18.6,23.5,ND),...[[.6,3.2],[4.1,5.8],[7.1,8.8]].flatMap(([a,b])=>pan(a,b,ND,0,['ten','#aea595'],-.95,-.06)),[12.5,.25,.05,12.5,.25,.07,'ten','#c9a79a'],[12.5,3.42,.05,12.5,.16,.08,'ten','#cdb9ae']],aer:aer([[3.6,.35],[6.5,.45],[18.3,.5]],ND)},
      1:{cutii:pan(12.5,17.6,ND),goluri:col(4,5.6,ND)},2:{goluri:[...sir(5,i=>i).flatMap(i=>col(2+i*4.8,3.7+i*4.8,ND)),...sir(5,i=>[2+i*4.8,3.6+i*4.8,.4,2.8,{c:'#c9ccce',canat:2,geam:i%2},i%2?'g':'u'])],cutii:sir(4,i=>i).flatMap(i=>pan(4.2+i*4.8,5.6+i*4.8,ND)),aer:aer([[4,.5],[13.6,.5]],ND)},3:{fara:1}}},
    stiva('cC1',[-55.1,-53.7,37.5,40.9],[0,1,3],ND,GR,.45),stiva('cC2',[-55.1,-53.7,41.6,47.3],[0,1,3],ND,GR,.35),
    {id:'cC3',sus:1,y0:4,P:[[-54.6,52.6],[-54.75,53.4],[-54.4,54.1],[-53.7,54.4],[-52,54.4],[-52,52.6]],H:19.6,per:['ten',GR],acop:[{t:'terasa'}],lat:Object.fromEntries([0,1,2,3].map(i=>[i,{goluri:sir(ND,k=>[.04,i===3?1.6:.68,Y(k),Y(k)+1.3,{c:AL,canat:1,ad:.05}])}]).concat([[4,{fara:1}],[5,{}]]))}],
  fire:[...[[8.3,0],[8.1,.3],[7.9,-.2],[7.6,.1],[7.3,0]].map(([y,e],i)=>[[-15.9,9.4+e-1.8,y+2],[-66,7.6+e,y+.6],.8+i*.15])],
  firme:[{pe:['cBp',3,3.0,.35,.03],w:5.95,h:3.2,d:'cb_betmen'},{pe:['cBp',3,7.35,2.65,.03],w:1.4,h:.8,d:'cb_firma',arg:{t:'Rivera',f:'#d8cdc0',c:'#8a3a3e'}},{pe:['cBp',3,6.36,.6,.03],w:.5,h:2.9,d:'cb_vitrina',arg:{m:1}},{pe:['cBp',3,8.85,.6,.03],w:1.5,h:2.9,d:'cb_vitrina',arg:{m:1,c:['#c79a9a','#d9c3bd','#b8506a']}},{pe:['cBp',3,11.2,.6,.03],w:3.0,h:2.9,d:'cb_vitrina',arg:{m:3,c:['#b03034','#2f4a96','#3a3a44','#a8763a']}},{pe:['cBp',3,14.65,.35,.03],w:3.6,h:3.2,d:'cb_gsm',arg:{n:3,t:'REPARAȚII TELEFOANE'}},
    {pe:['cB',0,2.55,3.1,.05],w:4.9,h:.62,d:'cb_firma',arg:{t:'ACCESORII GSM',f:'#c42c2e',c:'#f4d84a'}},
    {pe:['cA',5,A5(-29.35),3.0,.12],w:3.6,h:.5,d:'cb_copiat'},{pe:['cA',5,A5(-32.4),3.02,.12],w:2.4,h:.45,d:'cb_ana'},{pe:['cA',5,A5(-31.3),.62,.10],w:2.9,h:.72,d:'cb_tutun'},{pe:['cA',5,A5(-27.7),.45,.10],w:2.0,h:.72,d:'cb_key'},{pe:['cA',5,A5(-24.35),.25,.10],w:2.8,h:1.15,d:'cb_negru'},{pe:['cA',5,A5(-17.8),1.6,.10],w:1.8,h:1.15,d:'cb_salon'},{pct:[[-23.6,8.5],[-23.6,9.15]],y:3.0,w:.65,h:.65,d:'cb_ceas',dublu:1}],
  anume({z,det,K,V3}){const p=(s,d,y)=>V3(K.la(s,d),y),c=(q,s,y,d,hs,hy,hd,L,k,u=0,o)=>{const e=K.la(s,d);q.cutie(e[0],y,e[1],K.ang(u),hs,hy,hd,L,k,o)};
    // streașina de țiglă de pe marginea terasei
    const tg=lum('#6f473c',1.1),coama=(L,y)=>{for(let i=0;i+1<L.length;i++){const [a,b]=[L[i],L[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l,(b[0]-a[0])/l],o=(q,k,v)=>p(q[0]+n[0]*k,q[1]+n[1]*k,v),A=o(a,.45,y-.12),B=o(b,.45,y-.12),C=o(b,-.55,y+.5),D=o(a,-.55,y+.5);z.quad(A,B,C,D,S.TIGLA_V,tg);z.quad(B,A,D,C,V,[.12,.08,.06]);const g=v=>v.clone().setY(v.y-.14);z.quad(g(A),g(B),B,A,V,[.13,.09,.07]);z.quad(B,A,g(A),g(B),V,[.13,.09,.07])}};
    const inv=L=>[...L].reverse();
    for(const [L,y] of[[[[-14.6,27.6],[-14.6,14.9]],15.85],[[[-13.7,14.9],[-13.7,11.2],[-16.1,8.8],[-19.2,8.8]],14.98],[[[-22.3,9.9],[-33.6,9.9]],15.85],[[[-53.8,28.7],[-53.8,37.4]],21],[[[-55.1,37.4],[-55.1,47.4]],20.35],[[[-53.8,47.4],[-53.8,53.7],[-36,53.7]],21]]){const a=L[0],b=L[1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],n=[-(b[1]-a[1]),b[0]-a[0]],cx=L[0][0]>-34?-24:-44,cd=L[0][0]>-34?18:40;coama(n[0]*(m[0]-cx)+n[1]*(m[1]-cd)>0?L:inv(L),y)}
    // trepte la scară și la magazine, balustradele, soclul de pe latura străzii
    const B=[.86,.82,.74];for(let i=0;i<3;i++){c(z,-20.95,.42-i*.14-.03,9.5-i*.32,1.1,.1,.18,S.BETON,B);c(z,-7.35-33.6,.3-i*.12,10.1-i*.32,1.0,.08,.18,S.BETON,B)}for(let i=0;i<4;i++)c(z,-26.9,.62-i*.15,9.5-i*.3,.9,.09,.17,S.BETON,B);
    for(const s of[-26.05,-27.75]){c(det,s,1.05,9,.02,.5,.02,V,[.55,.56,.57]);c(det,s,1.5,9.4,.02,.02,.5,V,[.55,.56,.57])}
    c(z,-14.0,.42,19.2,.6,.42,3.4,S.BETON,[.9,.86,.78]);for(let i=0;i<=16;i++)c(det,-13.42,1.3,15.9+i*.41,.014,.48,.014,V,[.62,.6,.55]);c(z,-13.42,1.78,19.2,.02,.02,3.35,V,[.62,.6,.55]);
    // florile de la intrare, jardinierele cărămizii din colț
    for(let i=0;i<4;i++){const q=K.la(-26.3-i*.62,9.62);det.bila?.(q[0],2.6,q[1],.18,V,lum('#c8323a',1));c(det,-26.3-i*.62,2.62,9.62,.15,.16,.13,V,lum(['#c8323a','#c8323a','#d9583a','#e6d7cf'][i],1),i*23);c(det,-26.3-i*.62,2.42,9.62,.13,.07,.11,V,lum('#3f6a34',1))}
    for(const [s,d,l] of[[-10.4,7.6,.9],[-8.6,9.4,.55]]){c(z,s,.42,d,l,.42,.4,T,lum('#94483a',1.1));c(z,s,.85,d,l-.08,.02,.32,S.CURTE,[.8,.7,.5])}
    c(z,-23.9,3.75,9.25,.3,.02,.02,V,[.05,.05,.05])}};
