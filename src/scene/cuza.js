// Strada Cuza Vodă, după fotografii: terasa cu pergolă, clădirea galbenă și cea veche cu gratii de la Brâncoveanu, casa cu turnulețe, vila albă, vila cu arcade, casa din colțul cu 1 Decembrie.
import {S} from '../materiale.js';import {corp,latura,aer} from '../fatade.js';import {zidGol,geam} from '../scena.js';import {patruApe} from '../oras.js';import {DESENE,txt} from '../desene.js';
import {loc,alea,inel,dr,doua,timpan,V3,ANG,AZ} from './ghica.js';
const V=S.VOPSEA,T=S.TENCUIALA,m=(c,k)=>c.map(v=>v*k),sc=(z,p,y,h,r,c,n=12)=>z.strung(p[0],p[1],[[r*1.35,y],[r*1.35,y+.12],[r,y+.16],[r*.9,y+h-.16],[r*1.35,y+h-.1],[r*1.35,y+h]],n,V,c);
// dreptunghi în cadrul străzii, pentru acoperișurile din oras.js: a..b de-a lungul străzii, c..d în adâncime
const R=(Q,a,b,c,d,pe)=>{const p=Q((a+b)/2,(c+d)/2);return pe?{cx:p[0],cz:p[1],hx:(d-c)/2,hz:(b-a)/2,ang:ANG+Math.PI/2}:{cx:p[0],cz:p[1],hx:(b-a)/2,hz:(d-c)/2,ang:ANG}};
// laturile unui dreptunghi, văzute din afară: 0 spre strada din dreapta lui v mic, apoi în ordine
const lat=(Q,a,b,c,d)=>[latura(Q(b,c),Q(a,c)),latura(Q(a,c),Q(a,d)),latura(Q(a,d),Q(b,d)),latura(Q(b,d),Q(b,c))];
const simplu=(z,K,H,c,s)=>{K.pan(z,0,K.w,0,0,H,T,m(c,.88),c);if(s)K.pan(z,0,K.w,.03,0,s[0],T,s[1],s[1])};
// ------------------------------------------------ terasa restaurantului, la Horea
const A=loc(-489.2,-916.8),LE=[.20,.065,.03];
corp[6125]=(z,det)=>{const AL=[.80,.78,.72],H=2.95,[F0,,,]=lat(A,3,20,-25,-8),SP=latura(A(3,-8),A(20,-8)),G=[[1.4,3.1,.9,2.2,{c:'#5a2a18',canat:2}],[4.6,5.7,.05,2.25,{c:'#4a2216',canat:1}],[7,8.8,.9,2.2,{c:'#5a2a18',canat:2}],[10.4,12.2,.9,2.2,{c:'#5a2a18',canat:2}],[13.8,15.4,.9,2.2,{c:'#5a2a18',canat:2}]];
  zidGol(z,SP,0,H,T,AL,G);for(const g of G)geam(z,det,SP,g,AL);simplu(z,F0,H,AL,[1.1,[.42,.42,.41]]);simplu(z,latura(A(20,-8),A(20,-25)),H,AL,[1.1,[.42,.42,.41]]);const L=latura(A(3,-25),A(3,-8));simplu(z,L,H,AL,[1.1,[.42,.42,.41]]);L.cut(z,14,1.05,.02,.45,1.0,.03,V,[.42,.40,.37]);L.cut(det,10.5,2.45,.02,.22,.14,.03,V,[.05,.05,.05]);
  // frontonul îmbrăcat în scândură, peste mijlocul fațadei
  patruApe(z,R(A,3,20,-25,-8),H,1.9,S.TIGLA2,[.62,.52,.46],.6);const K=latura(A(6.5,-7.2),A(14.5,-7.2));timpan(z,K,2.95,1.6,V,[.46,.20,.07]);for(let i=1;i<7;i++)K.cut(det,K.w/2,2.95+i*.22,.012,K.w/2*(1-i*.22/1.6),.01,.012,V,[.25,.10,.04]);
  const q=(u,v,y)=>V3(A(u,v),y),C=[.62,.50,.44];doua(z,q(6,-6.8,2.85),q(10.5,-6.8,4.65),q(10.5,-13,4.65),q(6,-13,2.85),S.TIGLA2,C,[.30,.13,.06]);doua(z,q(10.5,-6.8,4.65),q(15,-6.8,2.85),q(15,-13,2.85),q(10.5,-13,4.65),S.TIGLA2,C,[.30,.13,.06]);
  // pergola: stâlpi, grinzi, căpriori
  const P=latura(A(2.6,-4.9),A(19.8,-4.9)),D=[.10,.045,.025];for(const u of[.1,3.2,6.4,9.0,12.2,15.6,17.1])for(const n of[0]){P.cut(z,u,1.35,n,.075,1.35,.075,V,LE);P.cut(det,u,.12,n,.11,.12,.11,S.BETON,[.5,.5,.48])}P.cut(z,P.w/2,2.72,0,P.w/2+.3,.10,.06,V,LE);P.cut(z,P.w/2,2.9,-1.5,P.w/2+.2,.025,1.9,V,[.30,.12,.05],{jos:1});for(let u=0;u<=P.w;u+=.62)P.cut(det,u,2.82,-1.35,.035,.07,1.75,V,LE);
  // balustradele de fier forjat cu jardiniere; intrarea rămâne deschisă între 6,4 și 9
  const r=alea(1106);for(const [a,b] of[[3.2,6.4],[9,12.2],[12.2,15.6],[15.6,17.1]]){for(const y of[.18,1.02])P.cut(z,(a+b)/2,y,0,(b-a)/2,.025,.025,V,D);for(let u=a+.12;u<b;u+=.13)P.cut(det,u,.6,0,.008,.42,.008,V,D);for(let u=a+.3;u<b-.2;u+=.5)for(const s of[-1,1])P.cut(det,u+s*.07,.62,.012,.055,.06,.006,V,D);P.cut(z,(a+b)/2,1.12,.05,(b-a)/2-.12,.09,.11,V,[.24,.09,.04]);for(let u=a+.2;u<b-.15;u+=.16){const p=P.p(u,.05+(r()-.5)*.1);det.strung(p[0],p[1],[[0,1.18],[.10+r()*.05,1.26+r()*.05],[.07,1.38+r()*.1],[0,1.44+r()*.1]],5,V,r()<.25?[.55,.05,.06]:[.05+r()*.05,.16+r()*.08,.04])}}
  P.cut(z,1.65,1.1,0,1.5,1.05,.03,V,[.07,.05,.045]);for(let u=.25;u<3.1;u+=.2)P.cut(det,u,1.1,.035,.012,1,.012,V,[.16,.12,.09]);
  // covorul roșu și mesele înalte
  z.quad(q(9,-3.9,.17),q(11.7,-3.9,.17),q(11.7,-7.9,.17),q(9,-7.9,.17),V,[.50,.03,.035]);z.quad(q(11.7,-3.9,.17),q(9,-3.9,.17),q(9,-7.9,.17),q(11.7,-7.9,.17),V,[.50,.03,.035]);for(const [u,v] of[[7.4,-6.3],[13.2,-6.3]])z.strung(...A(u,v),[[.28,.16],[.10,.55],[.10,.8],[.33,1.1],[.33,1.14],[0,1.15]],12,V,[.03,.03,.035])};
const terasa={id:'cuza_terasa',o:[-489.2,-916.8],az:AZ,goleste:[dr(-1.2,20.5,-26,-2.2)],
  sol:[{m:'asfalt_vechi',h:.13,c:'#b9ae9c',p:dr(-1.2,20.5,-8,-2.1)},{m:'asfalt_vechi',h:.12,c:'#a59f94',p:dr(-1.2,3,-26,-8)}],garduri:[],
  pomi:[[15,1.4,-13.5,54],[15,19.6,-3.6,38],[4,.2,-23,88]],
  anume({z}){// stâlpul vopsit în spirală alb-roz
    const p=A(1.8,-3.3),n=22;for(let i=0;i<n;i++){const y=.35+i*.16;for(let k=0;k<4;k++){const a=(i*.42+k*1.571),c=k%2?[.62,.30,.34]:[.80,.79,.77];z.cutie(p[0]+Math.cos(a)*.055,y,p[1]-Math.sin(a)*.055,a,.10,.082,.10,V,c)}}z.strung(...p,[[.42,.12],[.36,.3],[.15,.36],[.14,3.9],[.10,8.6]],10,S.BETON,[1.05,1,.95])}};
// ------------------------------------------------ Brâncoveanu: clădirea galbenă și cea veche cu gratii albe
const B=loc(561,30);
corp[1384]=(z,det)=>{const [a,b,c,d]=[-3.2,22.5,10.6,23],GA=[.80,.64,.33],BR=[.62,.36,.13],H=5.7,Ls=lat(B,a,b,c,d);
  Ls.forEach((K,i)=>{const n=Math.max(1,Math.round(K.w/3.35)),bw=K.w/n,G=[];if(i<2||i===3)for(let j=0;j<n;j++)G.push([(j+.5)*bw-.52,(j+.5)*bw+.52,1.75,3.75,{c:'#5b2a18',canat:2,sus:.62,f:.06}]);zidGol(z,K,0,H,T,GA,G);for(const g of G){geam(z,det,K,g,GA);const u=(g[0]+g[1])/2;K.cut(det,u,1.62,.06,.72,.06,.1,T,BR);K.cut(det,u,3.93,.04,.68,.05,.06,T,m(GA,1.1))}
    K.cut(z,K.w/2,.5,.03,K.w/2+.03,.5,.05,S.PIATRA,[1.05,.86,.62]);K.cut(z,K.w/2,1.08,.05,K.w/2+.05,.09,.07,T,BR);K.cut(det,K.w/2,1.27,.03,K.w/2+.03,.04,.04,T,BR);for(const [y,h,e] of[[4.62,.05,.06],[5.32,.10,.16],[5.55,.13,.30]])K.cut(z,K.w/2,y,e/2,K.w/2+e,h,e/2+.03,T,y>5?m(GA,1.05):BR,{jos:1});for(const u of[.35,K.w-.35])K.cut(z,u,2.9,.03,.33,1.75,.05,T,m(GA,1.06));K.cut(det,K.w-.75,2.8,.1,.05,2.7,.05,V,[.30,.14,.08])});
  patruApe(z,R(B,a,b,c,d),H,1.9,S.TIGLA2,[.75,.55,.45],.35)};
corp[1385]=(z,det)=>{const [a,b,c,d]=[-1.8,25.9,-16.6,-5.6],AL=[.72,.68,.58],OR=[.62,.27,.07],H=4.7,F=latura(B(a,d),B(b,d)),L=latura(B(a,c),B(a,d)),D=latura(B(b,d),B(b,c));
  const G=[[1.1,3.5,1.55,3.75],[6.2,7.9,1.6,3.6],[10,11.6,1.6,3.6],[14,15.6,1.6,3.6],[18,19.6,1.6,3.6],[22.6,23.7,.1,2.6]].map((g,i)=>[...g,{c:i===5?'#6a4a35':'#a9a49a',canat:i===5?1:3}]);
  zidGol(z,F,0,H,T,AL,G);for(const g of G){geam(z,det,F,g,AL);if(g[2]<1)continue;for(let u=g[0]+.02;u<=g[1];u+=.16)F.cut(det,u,(g[2]+g[3])/2,.09,.019,(g[3]-g[2])/2+.05,.014,V,[.85,.84,.78]);for(let y=g[2];y<=g[3]+.05;y+=.17)F.cut(det,(g[0]+g[1])/2,y,.10,(g[1]-g[0])/2+.05,.019,.014,V,[.85,.84,.78]);F.cut(z,(g[0]+g[1])/2,g[2]-.1,.05,(g[1]-g[0])/2+.15,.07,.09,T,m(AL,1.05))}
  const g2=[3,6,9].map(u=>[u-.6,u+.6,1.6,3.4,{c:'#a9a49a',canat:2}]);for(const K of[L,D]){zidGol(z,K,0,H,T,AL,g2);for(const g of g2)geam(z,det,K,g,AL)}simplu(z,latura(B(b,c),B(a,c)),H,AL);
  const r=alea(776);for(const K of[F,L,D]){K.cut(z,K.w/2,.55,.03,K.w/2+.03,.55,.06,T,OR);for(let i=0;i<K.w*1.3;i++)K.cut(det,r()*(K.w-.8)+.4,.15+r()*.85,.092,.15+r()*.3,.06+r()*.13,.006,T,r()<.5?[.70,.52,.36]:[.44,.17,.05]);K.cut(z,K.w/2,1.16,.04,K.w/2+.04,.06,.08,T,m(AL,1.05));K.cut(z,K.w/2,4.5,.1,K.w/2+.1,.10,.14,T,m(AL,1.04),{jos:1});K.cut(det,K.w/2,4.1,.03,K.w/2,.03,.04,T,[.50,.26,.14])}aer(z,det,F,20.6,2.6,.02,r);
  patruApe(z,R(B,a,b,c,d),H,2.0,S.TIGLA2,[.62,.50,.42],.5)};
const brancoveanu={id:'cuza_brancoveanu',o:[561,30],az:AZ,goleste:[dr(-4.2,26.6,-22,-4.3),dr(-4.2,26,7.2,23)],
  harta(D){D.b[1384][5]=inel([[-3.2,10.6],[22.5,10.6],[22.5,23],[-3.2,23]].map(p=>B(...p)));D.b[1384][2]=1;D.b[1385][5]=inel([[-1.8,-16.6],[25.9,-16.6],[25.9,-5.6],[-1.8,-5.6]].map(p=>B(...p)));const x=D.b[1383],Q=[[23.4,20.5],[33,20.5],[33,39],[23.4,39]];x[5]=inel(Q.map(p=>B(...p)))},
  sol:[],garduri:[{t:'zid',c:'#c9b58a',h:2.1,p:[[22.5,11],[26,11]]}],pomi:[[0,1.5,5.2,88],[12,8.2,4.9,92],[0,15.8,5.1,96],[0,22,4.8,90],[5,4.5,-4.2,86],[12,17,-4.2,72]],obiecte:[],
  anume({z,det}){for(const [u,v] of[[-3.6,-3],[-3.4,-1.6],[-3.4,1.6],[-3.6,3]]){const p=B(u,v);z.strung(...p,[[.12,.02],[.12,.06],[.045,.08],[.045,.32,V,[.75,.08,.04]],[.045,.42,V,[.9,.9,.88]],[.045,.52,V,[.75,.08,.04]],[.045,.78],[0,.8]],8,V,[.75,.08,.04])}}};
// ------------------------------------------------ Frații Golești: casa cu turnulețe roșii și vila albă
const C=loc(954,387),RT=[1.7,.24,.18],CRE=[.80,.66,.50];
const turn=(z,det,Q,u,v,r,H,h,n=4)=>{const p=Q(u,v);z.strung(...p,[[r,0],[r,H]],n===4?4:14,T,CRE,n===4?{fatetat:1,a0:ANG+Math.PI/4}:{});z.strung(...p,[[r+.42,H-.08],[r*.62,H+h*.32],[.03,H+h]],n,S.TIGLA2,RT,{fatetat:1,a0:ANG+Math.PI/4});z.strung(...p,[[r+.42,H-.2],[r+.42,H-.08]],n,V,[.45,.10,.07],{fatetat:1,a0:ANG+Math.PI/4})};
corp[1094]=(z,det)=>{const [a,b,c,d]=[3,13.2,-22.9,-8.6],H=3.35,Ls=[latura(C(a,d),C(b,d)),latura(C(b,d),C(b,c)),latura(C(b,c),C(a,c)),latura(C(a,c),C(a,d))];
  Ls.forEach((K,i)=>{const G=[];if(i!==2)for(let u=1.7;u<K.w-1.2;u+=2.9)G.push([u-.55,u+.55,.75,2.45,{c:'#5a2a1c',canat:2,arc:1,arcL:T}]);zidGol(z,K,0,H,T,CRE,G);for(const g of G)geam(z,det,K,g,CRE);K.cut(z,K.w/2,.3,.03,K.w/2+.03,.3,.05,S.PIATRA,[.9,.72,.55]);K.cut(z,K.w/2,H-.12,.1,K.w/2+.1,.12,.12,T,m(CRE,1.1),{jos:1})});
  patruApe(z,R(C,a,b,c,d,1),H,2.0,S.TIGLA2,RT,.5);turn(z,det,C,5.6,-9.4,1.7,3.7,3.5);turn(z,det,C,12.2,-9.6,1.0,3.6,2.4);turn(z,det,C,3.2,-14.8,1.7,3.7,3.1,10);const F=Ls[0];for(const u of[7.9,9.6])sc(z,F.p(u,1.1),.1,3.0,.15,[.86,.80,.70]);F.cut(z,8.75,3.3,.7,1.5,.14,.8,T,m(CRE,1.08),{jos:1})};
corp[1092]=(z,det)=>{const [a,b,c,d]=[-13.2,2.9,-23,-16],H=3.35,K=latura(C(a,d),C(b,d)),G=[[1.4,2.5,.75,2.4],[4.2,5.3,.05,2.4],[7,8.1,.75,2.4],[9.6,10.7,.75,2.4]].map(g=>[...g,{c:'#5a2a1c',canat:2,arc:1,arcL:T}]);zidGol(z,K,0,H,T,CRE,G);for(const g of G)geam(z,det,K,g,CRE);for(const Q of[latura(C(b,d),C(b,c)),latura(C(b,c),C(a,c)),latura(C(a,c),C(a,d))])simplu(z,Q,H,CRE);patruApe(z,R(C,a,b,c,d),H,1.8,S.TIGLA2,RT,.5);turn(z,det,C,-11.4,-15.6,2.0,3.9,3.6,10)};
corp[1087]=(z,det)=>{const [a,b,c,d]=[1,11.7,14.6,27.6],AL=[.90,.89,.86],NE={c:'#17181b'},H=6.9,NG=[.05,.052,.06],Ls=lat(C,a,b,c,d);
  Ls.forEach((K,i)=>{const w=K.w,G=i===0?[[.8,1.5,.9,2.7,NE],[.8,1.5,4.2,6,NE],[4.1,6.6,.1,2.8,{...NE,canat:3}],[4.3,6.4,3.7,6.0,{...NE,canat:2}],[8,10,.9,2.5,NE],[8,10,4.2,5.9,NE]]:[[2,3.6,.9,2.5,NE],[2,3.6,4.2,5.9,NE],[8,9.6,.9,2.5,NE],[8,9.6,4.2,5.9,NE]].filter(g=>g[1]<w-.5);zidGol(z,K,0,H,T,AL,G);for(const g of G)geam(z,det,K,g,AL);K.cut(z,w/2,.25,.03,w/2+.03,.25,.05,T,[.5,.5,.48]);K.cut(z,w/2,3.45,.03,w/2+.03,.06,.05,T,AL);K.cut(z,w/2,H-.1,.12,w/2+.12,.14,.14,T,AL,{jos:1});for(const u of[.18,w-.18])for(let y=.6;y<H-.4;y+=.52)K.cut(det,u,y,.03,.2,.22,.05,T,AL)});
  patruApe(z,R(C,a,b,c,d),H,2.0,S.TIGLA2,[.14,.24,.28],.55);const F=Ls[0];// porticul cu coloane pe două niveluri, balconul negru și aticul
  F.cut(z,5.35,3.32,.85,1.95,.14,.85,T,AL,{jos:1});F.cut(z,5.35,6.95,.75,2.2,.35,.95,T,AL,{jos:1});F.cut(z,5.35,7.95,-.2,1.95,.7,.5,T,AL);F.cut(z,5.35,8.7,-.15,2.1,.08,.62,T,AL,{jos:1});for(const u of[3.75,6.95])for(const [y,h] of[[.1,3.1],[3.46,3.15]])F.cut(z,u,y+h/2,1.4,.17,h/2,.17,T,AL);F.cut(z,5.35,3.95,1.52,1.5,.42,.02,V,[.03,.035,.05]);F.cut(det,5.35,4.4,1.52,1.55,.03,.04,V,NG);for(let k=0;k<3;k++)F.cut(z,5.35,.08+k*.08,2.1-k*.35,1.9,.08+k*.08,.3,S.DALE,[1,1,1])};
const golesti={id:'cuza_golesti',o:[954,387],az:AZ,goleste:[dr(-13.3,14.2,-24,-3),dr(-1.6,15.5,3,14)],
  sol:[{m:'pavele',h:.12,p:dr(-13,3,-16,-9)}],
  garduri:[{p:[[-13,-8.6],[2.9,-8.6]],panou:'fier',arg:{sulite:1,volute:1,c:'#17181a',pas:.13},h:1.9,pas:2.6,soclu:[.7,'#b89a78','pia']},{t:'mesh',c:'#17181a',h:1.9,p:[[-13,-8.6],[2.9,-8.6]]},{t:'nimic',p:[[-1,8.6],[14.6,8.6]]}],
  pomi:[[14,1.5,-5.2,58],[4,-7,-5.4,44],[4,14.8,5.2,60]],
  obiecte:[...Array.from({length:9},(_,i)=>['tufis',-9+i*1.9,-6.4+(i%3)*.8,i*50,.8+(i*7%4)*.14]),...[1,3.6,5,6.6,9.4,12.4].map((u,i)=>['tufis',u,6.6-(i%2)*.7,i*40,.65+(i%3)*.14])],
  anume({z,det}){const P=latura(C(-13,-8.6),C(2.9,-8.6));for(let u=0;u<=P.w;u+=2.65)P.cut(z,u,1.05,0,.24,1.05,.24,S.PIATRA,[1.0,.80,.60]);
    const F=latura(C(14.6,8.6),C(-1,8.6)),AL=[.88,.88,.86],NG=[.035,.037,.042],st=[0,3.2,4.7,9.2,12.4,15.6];for(const u of st)F.cut(z,u,1.05,0,.2,1.05,.2,T,AL),F.cut(det,u,2.13,0,.24,.04,.24,T,AL);st.slice(1).forEach((b,i)=>{const a=st[i],g=i===1||i===2;if(!g)F.cut(z,(a+b)/2,.4,0,(b-a)/2,.4,.12,T,AL);for(let y=g?.2:.95;y<1.95;y+=.17)F.cut(z,(a+b)/2,y,0,(b-a)/2-.2,.065,.015,V,NG)})}};
// ------------------------------------------------ vila cu arcade, două corpuri gemene
const E=loc(1086,505);
const arcade=(a,b,c,d)=>(z,det)=>{const AL=[.84,.80,.72],LM={c:'#5a2a16',canat:2,arc:1,arcL:T},H=6.7,F=latura(E(a,d),E(b,d)),{w}=F,d2=d-1.7,I=latura(E(a,d2),E(b,d2));
  const G=[];for(const y of[.35,3.75])for(const u of[w*.22,w*.5,w*.78])G.push([u-(u===w*.5?.85:.6),u+(u===w*.5?.85:.6),y,y+2.3,LM]);zidGol(z,I,0,H,T,AL,G);for(const g of G)geam(z,det,I,g,AL);
  for(const K of[latura(E(b,d2),E(b,c)),latura(E(b,c),E(a,c)),latura(E(a,c),E(a,d2))]){const g=K.w>9?[3,7,11,15].filter(u=>u<K.w-1.5).flatMap(u=>[.9,4.3].map(y=>[u-.6,u+.6,y,y+1.5,{c:'#5a2a16',canat:2}])):[];zidGol(z,K,0,H,T,AL,g);for(const q of g)geam(z,det,K,q,AL)}
  // logiile: arce pline deasupra, coloane rotunde și balustradă cu stâlpișori
  for(const y0 of[.25,3.55]){const n=3,bw=w/n,yc=y0+2.05,top=y0+3.15;for(let j=0;j<n;j++){const k=10,r=bw/2-.18,um=(j+.5)*bw;for(let i=0;i<k*2;i++){const x0=-r+r*i/k,x1=x0+r/k,xm=(x0+x1)/2,y=yc+Math.sqrt(Math.max(0,1-xm*xm/r/r))*.8;F.cut(z,um+xm,(y+top)/2,-.12,r/k/2+.005,(top-y)/2,.12,T,AL,{jos:1})}}
    for(let j=0;j<=n;j++){const u=Math.min(w-.18,Math.max(.18,j*bw));F.cut(z,u,(yc+top)/2,-.12,.19,(top-yc)/2,.13,T,AL);sc(z,F.p(u,-.12),y0,yc-y0+.02,.13,m(AL,1.05))}F.cut(z,w/2,y0-.1,-.8,w/2+.08,.12,.95,T,m(AL,1.04),{jos:1});F.cut(z,w/2,y0+.86,-.12,w/2,.05,.09,T,AL);for(let u=.35;u<w-.2;u+=.24)det.strung(...F.p(u,-.12),[[.04,y0],[.065,y0+.25],[.03,y0+.55],[.05,y0+.82]],6,V,AL)}
  F.cut(z,w/2,H+.05,-.8,w/2+.15,.12,1.0,T,AL,{jos:1});patruApe(z,R(E,a,b,c,d,1),H+.1,2.6,S.TIGLA2,[1.5,.23,.18],.45);// lucarna din mansardă
  const p=E((a+b)/2,d-1.6);z.cutie(p[0],H+1.0,p[1],ANG,1.0,.95,1.2,T,AL);patruApe(z,{cx:p[0],cz:p[1],hx:1.3,hz:1.1,ang:ANG+Math.PI/2},H+1.95,.9,S.TIGLA2,[1.5,.23,.18],.25,1);F.cut(z,w/2,H+1.05,-.38,.5,.62,.03,V,[.05,.06,.07])};
corp[630]=arcade(.4,7.9,-31.8,-12.2);corp[631]=arcade(9.1,16.8,-33.6,-12);
const vila={id:'cuza_vila',o:[1086,505],az:AZ,goleste:[dr(-2.6,20.4,-12,-3.2)],sol:[{m:'asfalt_vechi',h:.12,c:'#b8b0a2',p:dr(-2.6,20.4,-11.9,-8.3)},{m:'asfalt_vechi',h:.13,c:'#c4bcae',p:dr(15,20.4,-8.3,-3.6)}],garduri:[{t:'nimic',p:[[-2.4,-8.2],[20.4,-8.2]]}],
  pomi:[[9,3.6,-5.1,64],[4,-2,-4.9,66],[12,24,-4.9,78]],obiecte:[['duba',17.8,-5.4,86,.92,.02,'#c3beb2']],
  anume({z,det}){const F=latura(E(-2.4,-8.2),E(20.4,-8.2)),RO=[.27,.085,.05];F.cut(z,7.4,.28,0,7.4,.28,.2,S.PIATRA,[.95,.93,.9]);for(let u=.1;u<14.8;u+=.115)F.cut(det,u,1.22,0,.042,.66,.012,V,m(RO,.85+(u*37%1)*.3));for(const y of[.75,1.65])F.cut(z,7.4,y,-.04,7.4,.035,.02,V,m(RO,.7));F.cut(z,7.4,1.86,0,7.4,.02,.03,V,m(RO,.8));for(const u of[14.9,17.3,18.0,20.8,22.7])F.cut(z,u,1.1,0,.2,1.1,.2,T,[.72,.69,.62]);for(const [a,b] of[[15.1,17.1],[18.2,20.6],[21,22.5]])for(let y=.3;y<2.05;y+=.16)F.cut(z,(a+b)/2,y,0,(b-a)/2,.068,.015,V,[.085,.055,.055])}};
// ------------------------------------------------ colțul cu 1 Decembrie: casa albă în L și vila crem
const D1=loc(-220,-671),D2=(p,q)=>D1(q+1.2,37.9-p);// casa e desenată cu fața în jos pe v; D2 o întoarce spre 1 Decembrie
corp[5947]=(z,det)=>{const [a,b,c,d]=[13.5,26.7,12.4,24],AL=[.86,.86,.84],H=3.2,h=2.3,NE={c:'#1b1c1f'},TG=[.85,.50,.42],q=(u,v,y)=>V3(D2(u,v),y),L=latura(D2(a,c),D2(a,d)),F=latura(D2(b,c),D2(a,c)),X=latura(D2(b,d),D2(b,c));
  // capătul spre colț: perete alb cu două ferestre triunghiulare sub coamă
  const gl=[[2.2,3.1,.9,2.2,{c:'#e6e6e2',canat:1}]];zidGol(z,L,0,H,T,AL,gl);for(const g of gl)geam(z,det,L,g,AL);timpan(z,L,H,h,T,AL);timpan(z,X,H,h,T,AL);simplu(z,X,H,AL);simplu(z,latura(D2(a,d),D2(b,d)),H,AL);for(const s of[-1,1])for(let i=0;i<5;i++)X.cut(det,X.w/2+s*(.35+i*.2),H+.62+(.55-i*.11)/2,.012,.1,(.55-i*.11)/2,.012,V,[.05,.06,.07]);
  const G=[[1,2.4,.9,2.3,NE],[4.0,5.0,.1,2.4,NE],[6,7.6,.9,2.3,NE],[9.6,11.4,.1,2.4,{...NE,canat:2}]];zidGol(z,F,0,H,T,AL,G);for(const g of G)geam(z,det,F,g,AL);
  const mv=(c+d)/2,o=.5,e=H-.12;doua(z,q(a-o,c-2.3,e-.25),q(b+o,c-2.3,e-.25),q(b+o,mv,H+h),q(a-o,mv,H+h),S.TIGLA2,TG,[.7,.7,.68]);doua(z,q(b+o,d+o,e),q(a-o,d+o,e),q(a-o,mv,H+h),q(b+o,mv,H+h),S.TIGLA2,TG,[.7,.7,.68]);
  // frontonul dinspre stradă, peste terasa cu stâlpi
  const u0=18.6,u1=24.2,um=(u0+u1)/2,Q=latura(D2(u1,c-2.4),D2(u0,c-2.4));timpan(z,Q,2.95,1.75,T,AL);Q.cut(z,Q.w/2,3.6,.02,.7,.5,.02,V,[.2,.21,.22]);for(const [p,s] of[[u0-.45,1],[u1+.45,-1]])doua(z,q(p,c-2.9,2.85),q(um,c-2.9,4.85),q(um,mv,4.85),q(p,mv,2.85),S.TIGLA2,TG,[.7,.7,.68]);
  for(const u of[14,16.4,18.8,21.4,24,26.4]){const p=D2(u,c-2.0);z.cutie(p[0],1.45,p[1],ANG,.16,1.45,.16,T,AL)}const P=latura(D2(b,c-2),D2(a,c-2));P.cut(z,P.w/2,2.8,0,P.w/2,.14,.14,T,AL,{jos:1});z.quad(q(a,c-2.2,.22),q(b,c-2.2,.22),q(b,c,.22),q(a,c,.22),S.DALE,[1,1,1]);z.quad(q(b,c-2.2,.22),q(a,c-2.2,.22),q(a,c,.22),q(b,c,.22),S.DALE,[1,1,1])};
const colt={id:'cuza_1dec',o:[-220,-671],az:AZ,goleste:[dr(4.6,28,1.4,11.2),dr(4.6,14.5,11,25.5)],harta(D){D.b[5947][5]=inel([[13.5,10.2],[26.7,10.2],[26.7,24],[13.5,24]].map(p=>D2(...p)))},
  sol:[{m:'asfalt_vechi',h:.13,c:'#c9c2b4',p:dr(11,27.5,4.4,11.3)},{m:'asfalt_vechi',h:.13,c:'#bdb5a6',p:dr(17,23,1.2,4.4)},{m:'iarba',h:.12,p:dr(5,10.4,8,25)}],
  garduri:[{t:'nimic',p:[[8.8,10],[8.8,24.4]]}],pomi:[[5,25.6,2.6,74],[4,6.6,21,66]],obiecte:[['duba',23.4,8.2,6,1,.02,'#1d2126']],
  anume({z}){const AL=[.86,.86,.84],F=latura(D2(27.8,7.6),D2(13.4,7.6)),{w}=F;F.cut(z,2.2,.95,0,2.2,.95,.1,T,AL);const L=latura(D2(27.8,10),D2(27.8,7.6));L.cut(z,1.2,.95,-.1,1.2,.95,.1,T,AL);for(let u=4.6;u<w-1;u+=2.08){F.cut(z,u,1.05,0,.2,1.05,.2,T,AL);F.cut(z,u+1.04,.35,0,1.04,.35,.1,T,AL);for(let y=.85;y<1.8;y+=.19)F.cut(z,u+1.04,y,0,.86,.07,.015,V,[.04,.042,.05])}}};
// ------------------------------------------------ blocul cu calcan bej de 8 etaje (poza_7183) și parcarea acoperită
const F1=loc(709,189);
corp[1412]=(z,det)=>{const [a,b,c,d]=[-13.9,13.95,-5.9,5.95],H=26.6,CR=[.84,.80,.70],SO=[.74,.70,.60],BR=[.78,.74,.64],UM=[.66,.62,.52],Ls=lat(F1,a,b,c,d);
  const fY=[3.55,6.45,9.35,12.25,15.15,18.05,20.95,23.6];
  // calcanele (Ls[3] spre alee / poza_7183, Ls[1] spre vest): tencuială bej cu panou central retras, brâie și cornișă în trepte
  for(const K of[Ls[3],Ls[1]]){const w=K.w;
    K.pan(z,0,w,0,0,H,T,m(CR,.92),CR);
    // soclul și brâul de la parter
    K.pan(z,0,w,.04,0,3.55,T,m(SO,.94),SO);
    K.cut(z,w/2,3.56,.08,w/2+.08,.10,.10,T,m(CR,1.04),{jos:1});
    // panoul central retras și pilaștrii groși de pe margini (fără să iasă pe drum)
    K.cut(z,.72,13.2,.09,.72,9.6,.10,T,BR);
    K.cut(z,w-1.25,13.2,.09,1.25,9.6,.10,T,BR);
    K.pan(z,1.44,w-2.5,.02,3.7,22.8,T,m(CR,.93),m(CR,.98));
    // brâie orizontale subțiri pe fiecare nivel
    for(const y of fY)K.cut(det,w/2,y,.055,w/2+.03,.06,.05,T,m(CR,1.04));
    // mici pete/dâre de murdărie și goluri tehnice pe pilastrul drept (după poza_7183)
    K.pan(det,2.1,w-3.2,.03,10.2,13.4,T,m(UM,.95),m(CR,.96));
    for(const [u,y,hu] of[[w-1.45,15.6,.12],[w-1.65,19.2,.18],[w-1.55,21.0,.14]])K.cut(det,u,y,.195,hu,.07,.015,V,[.18,.15,.12]);
    // cabluri subțiri orizontale pe fața calcanului
    for(const y of[3.85,14.2,14.55])K.cut(det,w/2,y,.19,w/2,.015,.012,V,[.18,.18,.19]);
    // cornișa în trepte din partea superioară (23.6m .. 26.6m)
    K.cut(z,w/2,23.95,.14,w/2+.10,.45,.15,T,m(CR,1.02),{jos:1});
    K.cut(z,w/2,25.25,.20,w/2+.14,.75,.21,T,m(CR,1.04),{jos:1});
    K.cut(z,w/2,26.38,.26,w/2+.18,.26,.27,T,m(CR,1.06),{jos:1});
    // mică fantă/fereastră sub cornișă pe colțul stâng
    K.cut(det,1.1,25.55,.41,.65,.18,.02,V,[.18,.17,.16]);
    // plăcuță albă la colțul din stânga sus al parterului (vizibilă în poza_7183)
    if(K===Ls[3])K.cut(det,.85,3.15,.09,.48,.18,.012,V,[.88,.88,.86]);
  }
  // fațadele lungi cu ferestre (Ls[0] spre Cuza Vodă, Ls[2] spre curte/nord)
  for(const K of[Ls[0],Ls[2]]){const w=K.w,n=8,bw=w/n,G=[];
    for(let j=0;j<n;j++){const um=(j+.5)*bw;
      // parter: ferestre mici sau uși de scară pe spate
      if(K===Ls[2]&&(j===2||j===5))G.push([um-.65,um+.65,.05,2.45,{c:'#4a4339',canat:2}]);
      else G.push([um-.72,um+.72,1.1,2.6,{c:'#e8e6e0',canat:2}]);
      // 7 etaje superioare (8 niveluri total)
      for(let e=0;e<7;e++){const y0=4.25+e*2.82;G.push([um-.75,um+.75,y0,y0+1.55,{c:e%3===1?'#dfd9cc':'#eceae4',canat:2}])}}
    zidGol(z,K,0,H,T,CR,G);for(const g of G)geam(z,det,K,g,CR);
    // soclu, brâie orizontale, pilaștri și cornișă în trepte
    K.pan(z,0,w,.03,0,3.55,T,m(SO,.92),SO);
    for(const y of fY)K.cut(det,w/2,y,.05,w/2+.04,.06,.05,T,m(CR,1.03));
    for(let j=0;j<=n;j+=2){const u=Math.min(w-.22,Math.max(.22,j*bw));K.cut(z,u,13.6,.04,.18,9.9,.05,T,BR)}
    K.cut(z,w/2,23.95,.14,w/2+.10,.45,.15,T,m(CR,1.02),{jos:1});
    K.cut(z,w/2,25.25,.20,w/2+.14,.75,.21,T,m(CR,1.04),{jos:1});
    K.cut(z,w/2,26.38,.26,w/2+.18,.26,.27,T,m(CR,1.06),{jos:1});
  }
  // placa acoperișului
  z.plan([[F1(a,c),F1(a,d),F1(b,d),F1(b,c)]],H,S.ASFALT,[.28,.28,.27])};
const cuzaTurn={id:'cuza_turn',o:[709,189],az:AZ,
  goleste:[dr(19.2,24.8,-7.0,6.6),dr(11.5,14.5,-10.5,-6.2)],
  sol:[{m:'asfalt_vechi',h:.12,c:'#a49c8e',p:dr(19.4,24.6,-6.9,6.5)}],
  garduri:[],
  // salcia plângătoare ([1]) în spatele colțului blocului b[1412], strict în afara carosabilului
  pomi:[[1,12.8,-8.5,92]],
  // mașini parcate sub copertină (strict la u=21.9, departe de axul e[612] de la u≈16.3) și lângă colțul blocului
  obiecte:[
    ['sedan',21.9,-5.2,90,.96,.02,'#2a3338'],
    ['coupe',21.9,-1.8,90,.95,.02,'#23262b'],
    ['sedan',21.9,1.6,90,.96,.02,'#1e2329'],
    ['suvm',21.9,4.9,90,.95,.02,'#dcdad3'],
    ['suvm',10.6,-8.0,0,.95,.02,'#9ea3a8']
  ],
  anume({z,det}){
    // copertina joasă din tablă ondulată pe stâlpi subțiri de oțel, peste drum de calcanul blocului b[1412]
    // strict la u=19.6..24.4, v=-6.8..6.2 (>=3.15m distanță față de axul e[612])
    const u0=19.6,u1=24.4,v0=-6.8,v1=6.2,yF=2.25,yB=2.65,OT=[.48,.49,.50],TB=[.76,.77,.76],q=(u,v,y)=>V3(F1(u,v),y);
    doua(z,q(u0,v0,yF),q(u0,v1,yF),q(u1,v1,yB),q(u1,v0,yB),S.TABLA,TB,[.36,.36,.35]);
    // bordura de tablă și grinzile perimetrale
    const F=latura(F1(u0,v1),F1(u0,v0)),B2=latura(F1(u1,v0),F1(u1,v1));
    F.cut(z,F.w/2,yF-.04,0,F.w/2+.08,.06,.04,V,OT);
    B2.cut(z,B2.w/2,yB-.04,0,B2.w/2+.08,.06,.04,V,OT);
    for(const u of[u0+.1,u1-.1])for(const v of[-6.6,-3.3,0,3.3,6.0]){
      const y=u<21?yF:yB;z.strung(...F1(u,v),[[.042,.1],[.042,y-.03]],6,V,OT);
      if(u<21)det.cutie(F1(u,v)[0],.14,F1(u,v)[1],ANG,.075,.06,.075,S.BETON,[.56,.54,.50]);
    }
    // traverse între stâlpii față și spate + contravântuiri la capete
    for(const v of[-6.6,-3.3,0,3.3,6.0]){
      const T2=latura(F1(u0+.1,v),F1(u1-.1,v));
      T2.cut(det,T2.w/2,(yF+yB)/2-.06,0,T2.w/2,.035,.035,V,OT);
    }
    // peretele de tablă ondulată din spatele parcării (curtea casei b[959])
    B2.pan(z,0,B2.w,-.05,.12,2.15,S.TABLA,[.62,.64,.65],[.58,.60,.62]);
    // contravântuiri ușoare pe primul și ultimul câmp al fațadei
    for(const [va,vb] of[[-6.6,-3.3],[3.3,6.0]]){
      const S2=latura(F1(u0+.1,va),F1(u0+.1,vb));
      for(const s of[-1,1])S2.cut(det,S2.w/2,yF-.45,0,.02,.48,.02,V,OT);
    }
  }};
export const cuza=[terasa,brancoveanu,golesti,vila,colt,cuzaTurn];
