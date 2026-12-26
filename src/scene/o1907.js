// Strada 1907, după fotografii: gardul de tablă și casa cu țiglă, gardul din plăci de beton, vila cu balcon, vila cu gard crem, atelierul cu ușă rulantă,
// gardul din cauciucuri și gardul înalt de tablă. Strada merge pe v, u e spre răsărit.
import {S} from '../materiale.js';import {corp,latura} from '../fatade.js';import {zidGol,geam} from '../scena.js';
import {loc,alea,dr,doua,V3,ANG,AZ} from './ghica.js';import {V,T,m,lat,ape,coama,casa,sir} from './negru_voda.js';import {cont,cutat,rulou} from './mircea.js';import {sipci,bare,lamele,st} from './horea.js';
const MA={c:'#4a2c24',canat:2},AL={c:'#ecebe6',canat:2},FI=[.045,.045,.05],P3=(Q,u,v,y)=>{const p=Q(u,v);return[p[0],y,p[1]]};
const pom=(L)=>L.map(([t,u,v,h])=>[t,u,v,h]);
// ================================================ gardul din plăci de beton cu arcade
const A1=loc(-324,-1384);
const placi={id:'o_placi',o:[-324,-1384],az:AZ,goleste:[dr(-10.6,-3.3,-11,11)],garduri:[],ziduri:[[-9.8,-9.6,-10,10]],sol:[{m:'asfalt_vechi',h:.12,c:'#a49e95',p:dr(-9.6,-7.2,-10.6,11)},{m:'pamant',h:.12,c:'#94806a',p:dr(-7.2,-3.8,-10.6,8)},{m:'asfalt_vechi',h:.12,c:'#a49e95',p:dr(-7.2,-3.8,8,11)}],pomi:pom([[4,-12.4,4,44],[4,-12,-7,58],[4,-5.6,-9.4,50]]),
  anume({z,det}){const c=[.62,.62,.60],K=latura(A1(-9.7,8),A1(-9.7,-10)),n=9,b=K.w/n,r=alea(2095);for(let i=0;i<=n;i++)st(z,K,Math.min(K.w-.08,Math.max(.08,i*b)),1.95,m(c,1.06),S.BETON,.08,c);
    for(let i=0;i<n;i++){for(let k=0;k<3;k++){const y=.05+k*.5;K.cut(z,(i+.5)*b,y+.25,0,b/2-.08,.245,.03,S.BETON,m(c,.88+r()*.14));
        // solzii de piatră turnați în placă
        for(let j=0;j<5;j++)for(let h=0;h<2;h++)K.cut(det,i*b+.28+j*.36+(h%2)*.14,y+.14+h*.22,.035,.15,.09,.012,S.BETON,m(c,.92+r()*.2))}
      // capul arcuit, cu evantai de goluri
      for(let j=0;j<12;j++){const f=(j+.5)/12,h=.18+.42*Math.sin(Math.PI*f);K.cut(z,i*b+.1+f*(b-.2),1.55+h/2,0,(b-.2)/24+.003,h/2,.03,S.BETON,m(c,1.02))}for(let j=0;j<7;j++){const a=(j+.5)/7*Math.PI;K.cut(det,(i+.5)*b-Math.cos(a)*.46,1.66+Math.sin(a)*.2,.02,.045,.07,.016,V,[.12,.13,.12]);}}
    sipci(z,latura(A1(-9.7,11),A1(-9.7,8.1)),0,2.9,.1,1.75,[.10,.06,.045],.14,.055)}};
// ================================================ gardul de tablă gri-albăstruie și casa cu olane
const A2=loc(-384,-1313),OL=[7.5,14,-20.2,1.1];
corp[4540]=(z,det)=>{const c=[.60,.55,.48];casa(z,det,A2,OL,2.7,c,[[],[],[],[[4,5.2,1,2.2,MA],[12,13.2,1,2.2,MA]]],{soclu:null,corn:null});coama(z,A2,OL,2.7,2.1,'v',[1.25,.62,.36],c,.45)};
const tabla={id:'o_tabla',o:[-384,-1313],az:AZ,goleste:[dr(1.7,7.2,-21,18)],garduri:[],harta(D){D.b[4540][5]=cont(A2,OL)},ziduri:[[6.7,6.9,-20,17]],sol:[{m:'asfalt_vechi',h:.12,c:'#8f8a83',p:dr(5.2,6.8,-20.6,17.6)}],pomi:pom([[4,4.5,3,72],[4,4.6,7,56],[11,4.5,10.4,50],[4,4.6,14.6,44],[4,4.5,-4,60],[4,4.6,-10.6,58],[5,4.5,-17,76]]),
  obiecte:[['tufis',4.4,1,10,.45,.02],['tufis',4.6,5.2,60,.4,.02],['tufis',4.4,12.4,90,.5,.02]],anume({z,det}){const K=latura(A2(6.8,17),A2(6.8,-20)),c=[.44,.53,.57];cutat(z,K,2.15,c,[],.16,.18);K.cut(z,K.w/2,.09,0,K.w/2,.09,.09,S.BETON,[.4,.38,.34]);for(let u=0;u<K.w;u+=2.6)K.cut(z,u,1.1,-.07,.04,1.1,.03,V,m(c,.7))}};
// ================================================ vila cu fronton, balcon și bovindou
const A3=loc(-757,-889),VB=[-26.7,-11,-.2,7];
corp[3259]=(z,det)=>{const c=[.66,.63,.58],OC=[.62,.42,.22],H=5.2,vf=3.2,L=casa(z,det,A3,VB,H,c,[sir(15.7,3.6,1.2,[[1,2.4],[3.8,5]],AL),[],sir(15.7,3.6,1.2,[[1,2.4],[3.8,5]],AL),[]],{soclu:[.5,m(c,.75)],corn:null}),F=L[3];
  // fața la stradă e chiar fața 3: fronton înalt, ușă de balcon, bovindou galben jos
  coama(z,A3,VB,H,vf,'u',[.42,.13,.11],c,.75,S.TIGLA2,[.3,.2,.17],[.42,.14,.12]);
  geam(z,det,F,[2.7,4.5,3.2,5.6,{c:'#7a5a40',canat:2,n:.06}],c);F.pan(z,2.7,4.5,.01,3.2,5.6,V,[.12,.10,.08],[.2,.17,.14],[6,1,0,.4]);
  const p=(u,n,y)=>V3(F.p(u,n),y),B=[[1.5,0],[2.2,1.15],[5,1.15],[5.7,0]];for(let i=0;i<3;i++){const K=latura(F.p(...B[i]),F.p(...B[i+1])),g=[[.22,K.w-.22,.7,2.35,{c:'#5a3c28',canat:i===1?3:1}]];zidGol(z,K,0,3,T,OC,g);geam(z,det,K,g[0],OC);K.cut(z,K.w/2,3.05,.05,K.w/2+.08,.12,.12,T,m(OC,1.1));for(let u=.05;u<K.w;u+=.13)K.cut(det,u,3.62,.08+Math.sin(u*48)*.01,.012,.42,.012,V,[.78,.78,.76]);K.cut(det,K.w/2,4.05,.08,K.w/2+.04,.025,.03,V,[.8,.8,.78])}
  z.quad(p(1.5,0,3.15),p(5.7,0,3.15),p(5,1.15,3.15),p(2.2,1.15,3.15),S.BETON,[.6,.58,.55]);z.quad(p(2.2,1.15,3.15),p(5,1.15,3.15),p(5.7,0,3.15),p(1.5,0,3.15),S.BETON,[.6,.58,.55]);
  // grinzile albe din fronton
  const n=.7;for(const [a,b,e,f] of[[1.9,6.5,5.3,6.5],[3.6,6.5,2.2,5.3+.5],[3.6,6.5,5,5.8],[3.6,6.5,3.6,8.1]]){const l=Math.hypot(e-a,f-b),N=Math.ceil(l/.12);for(let i=0;i<N;i++){const t=(i+.5)/N;F.cut(det,a+(e-a)*t,b+(f-b)*t,n,.07,.07,.05,V,[.78,.76,.72])}}};
const balcon={id:'o_balcon',o:[-757,-889],az:AZ,goleste:[dr(-10.8,-3.2,-9,16)],garduri:[],harta(D){D.b[3259][5]=cont(A3,VB)},ziduri:[[-8.8,-8.5,-8.6,6.2],[-8.8,-8.5,11,15.6]],sol:[{m:'pavele',h:.13,p:dr(-8.4,-3.6,6.6,10.8)},{m:'pavele',h:.13,p:dr(-11,-8.7,0,11)},{m:'asfalt_vechi',h:.12,c:'#a49e95',p:dr(-8.4,-7.1,-9,6.6)}],
  pomi:pom([[4,-5.4,2.2,36],[4,-6.6,13,40],[5,-10,-3.6,82],[4,-4.9,-5.6,62]]),obiecte:[['sedan',-5.6,8.6,95,1,.12,'#2b3f55'],['tufis',-5.3,2.2,30,1.2,.02],['tufis',-6.6,13,10,1.1,.02],['tufis',-9.6,3.6,40,1.1,.05]],
  anume({z,det}){const C=[.66,.56,.44],K=latura(A3(-8.6,6.2),A3(-8.6,.6)),n=2,b=K.w/n;K.cut(z,K.w/2,.4,0,K.w/2,.4,.13,S.BETON,[.80,.70,.58]);K.cut(z,K.w/2,.82,0,K.w/2,.04,.17,S.BETON,m(C,1.2));for(let i=0;i<=n;i++)st(z,K,Math.min(K.w-.2,Math.max(.2,i*b)),2,[.80,.70,.58],S.BETON,.19,m(C,1.25));for(let i=0;i<n;i++){bare(det,K,i*b+.4,(i+1)*b-.4,.86,1.85,FI,.1);K.cut(det,(i+.5)*b,1.3,0,b/2-.4,.05,.02,V,FI)}
    K.cut(z,4.6,1.55,.2,.3,.36,.12,V,[.8,.8,.78]);K.cut(det,4.6,.7,.24,.022,.5,.022,V,[.8,.5,.03]);const G=latura(A3(-8.6,11),A3(-8.6,6.4));st(z,G,.16,2,[.80,.70,.58],S.BETON,.17,m(C,1.25));bare(det,G,.35,1.4,.1,1.8,FI,.09);bare(det,G,1.5,4.55,.1,1.85,FI,.09);for(const y of[.6,1.2])G.cut(det,3,y,0,1.5,.02,.02,V,FI);
    cutat(z,latura(A3(-8.6,15.6),A3(-8.6,11.1)),1.8,[.26,.075,.05],[],.3);const R=latura(A3(-8.6,.4),A3(-8.6,-8.6));R.cut(z,R.w/2,.25,0,R.w/2,.25,.1,S.BETON,[.5,.48,.44]);cutat(z,R,1.55,[.30,.03,.045],[],.2,.5);for(let u=.05;u<R.w;u+=2.2)R.cut(z,u,1.05,.03,.04,.55,.03,V,[.2,.03,.04])}};
// ================================================ vila cu gardul crem
const A4=loc(-819,-821),VC=[-22.1,-12.6,14.5,28.9],W2=[-26.5,-16,-11.5,4];
corp[3223]=(z,det)=>{const c=[.80,.62,.52],BR=[.40,.32,.28],H=5.6,L=casa(z,det,A4,VC,H,c,[[[1.6,3,3.5,4.8,AL],[5.6,7,3.5,4.8,AL],[5.6,7,.9,2.3,AL]],[],[],[[8.6,9.9,3.4,4.8,AL],[12,13.2,3.4,4.8,AL],[6.4,7.3,3,5,AL],[8.6,9.9,.9,2.3,AL],[12,13.2,.9,2.3,AL]]],{soclu:[.5,[.45,.36,.3]],corn:null});coama(z,A4,VC,H,2.3,'v',BR,c,.8,S.TIGLA2,[.2,.15,.13],[.2,.13,.11]);
  // brațul cu fronton spre stradă
  const q=(u,v,y)=>V3(A4(u,v),y);for(const s of[-1,1])doua(z,q(-17.4,26+s*3.6,H-.2),q(-10.6,26+s*3.6,H-.2),q(-10.6,26,H+2.1),q(-17.4,26,H+2.1),S.TIGLA2,BR);const F=latura(A4(-11.4,29),A4(-11.4,23));casa(z,det,A4,[-13,-11.4,23,29],H,c,[[],[],[],[[2,4,3,5.1,{c:'#ecebe6',canat:3}]]],{soclu:null,corn:null,y0:2.9});for(let i=0;i<12;i++){const f=(i+.5)/12;F.pan(z,F.w*i/12,F.w*(i+1)/12,0,H,H+2*(1-Math.abs(2*f-1)),T,c,c)}
  // terasa cu geamlâc dedesubt și scara
  const B=[-11.4,-9.6,23,29],Z=lat(A4,B);for(const K of Z){K.pan(z,0,K.w,0,.9,2.6,V,[.5,.55,.58],[.6,.65,.68],[6,1,0,.4]);K.cut(z,K.w/2,.45,0,K.w/2,.45,.06,T,c);for(let u=0;u<=K.w+.01;u+=.9)K.cut(z,Math.min(u,K.w),1.75,.02,.04,.85,.04,V,[.78,.78,.76]);K.cut(z,K.w/2,2.75,0,K.w/2+.1,.14,.12,T,m(c,1.1));bare(det,K,0,K.w,2.95,3.95,[.32,.12,.08],.16)}z.plan([[A4(-11.4,23),A4(-9.6,23),A4(-9.6,29),A4(-11.4,29)]],2.9,S.BETON,[.7,.66,.6]);
  for(let i=0;i<11;i++)z.cutie(...P3(A4,-10.6,22.8-i*.29,1.35-i*.12),ANG,.5,1.38-i*.12,.15,S.BETON,[.66,.62,.56]);for(const s of[-.5,.5])for(let i=0;i<11;i++)det.cutie(...P3(A4,-10.6+s,22.8-i*.29,3.1-i*.24),ANG,.015,.45,.015,V,[.32,.12,.08])};
const crem={id:'o_crem',o:[-819,-821],az:AZ,goleste:[dr(-11,-3.2,-18,33.8)],garduri:[],harta(D){D.b[3223][5]=cont(A4,[-22.1,-9.6,14.5,28.9])},ziduri:[[-8.6,-8.4,-17.6,15.3],[-8.6,-8.4,20,33.6]],sol:[{m:'beton',h:.125,c:'#bcb5aa',p:dr(-8.4,-6.4,-17.8,33.6)},{m:'asfalt_vechi',h:.12,c:'#b0a99f',p:dr(-6.4,-3.7,15.8,19.6)}],
  pomi:pom([[4,-11,6.6,50],[4,-10.6,9.6,46],[4,-11.4,12.6,52],[4,-11,2.4,54],[4,-11.6,-2.6,50],[4,-10.8,-7.6,56],[4,-11.4,-13,52]]),obiecte:[['tufis',-5.2,13,10,.4,.02],['tufis',-5.4,9,60,.35,.02],['duba',-5.6,30,90,1,.08,'#e6e8ea']],
  anume({z,det}){const c=[.80,.72,.48],zid=(a,b)=>{const K=latura(A4(-8.5,a),A4(-8.5,b));K.cut(z,K.w/2,.85,-.03,K.w/2,.85,.09,T,c);for(let u=.15;u<K.w+.2;u+=2.5)K.cut(z,Math.min(K.w-.15,u),.87,.03,.13,.87,.1,T,m(c,1.05));K.cut(z,K.w/2,.1,.03,K.w/2,.1,.1,T,m(c,.7));K.cut(z,K.w/2,1.75,0,K.w/2+.03,.05,.2,S.TIGLA2,[.85,.42,.34]);for(let u=.12;u<K.w;u+=.24)K.cut(det,u,1.79,.1,.09,.035,.14,V,[.36,.13,.08])};zid(33.6,20);zid(15.3,-17.6);
    const G=latura(A4(-8.5,20),A4(-8.5,15.3));lamele(z,G,.05,1.2,.08,1.7,[.13,.09,.09],.14);lamele(z,G,1.25,4.65,.08,1.7,[.13,.09,.09],.14)}};
// ================================================ atelierul cu ușă rulantă
const A5=loc(-1122,-476),AT=[-21,-8.2,-4,6.2];
corp[2755]=(z,det)=>{const c=[.76,.755,.76],VI=[.26,.07,.17],H=4.3,L=casa(z,det,A5,AT,H,c,[sir(12.8,4,1.2,[[1.6,2.8]],AL),[],[],[[1.3,5.9,.05,3.3,{c:'#3a2030',canat:1}],[7.6,8.7,.1,3.2,{c:'#24262a',canat:1}]]],{soclu:null,corn:null}),K=L[3];
  // golul atelierului, cu ruloul strâns sus și rafturi
  K.pan(z,1.3,5.9,-.13,.05,3.3,V,[.03,.028,.03],[.09,.075,.07]);rulou(z,K,[1.3,5.9,2.3,3.3],VI);const r=alea(4963);for(let i=0;i<16;i++){const u=1.6+r()*4,y=.2+(i%4)*.52;K.cut(z,u,y,-.05,.16+r()*.22,.2,.05,V,m([.42,.28,.16],.5+r()*.7))}for(const u of[1.22,5.98])K.cut(z,u,1.7,.02,.1,1.7,.05,V,m(VI,.7));K.cut(z,3.6,3.42,.03,2.45,.13,.06,V,VI);
  K.cut(z,K.w/2,H-.12,.5,K.w/2+.4,.14,.06,V,VI);coama(z,A5,AT,H,1.9,'v',[.30,.32,.50],c,.55,S.TIGLA2,[.3,.1,.2],VI);K.cut(det,.12,2.1,.08,.05,2.1,.05,V,VI)};
const atelier={id:'o_atelier',o:[-1122,-476],az:AZ,goleste:[dr(-8.1,-3.1,-8,11)],garduri:[],harta(D){D.b[2755][5]=cont(A5,AT)},ziduri:[[-8.1,-7.9,6.3,10.8]],sol:[{m:'pavele',h:.13,p:dr(-8.2,-3.4,-6,6.4)}],pomi:pom([[11,-5.6,5.4,98],[5,-5.4,9.6,70],[5,-5.6,-7.4,82]]),obiecte:[['duba',-5.7,-2.6,92,1,.13,'#eceeef'],['suv',-5.9,7.8,92,1,.08,'#e8eaea']],
  anume({z}){const K=latura(A5(-8,10.8),A5(-8,6.3));K.cut(z,K.w/2,.25,0,K.w/2,.25,.1,S.BETON,[.5,.45,.4]);cutat(z,K,1.6,[.22,.10,.09],[],.25,.5)}};
// ================================================ gardul din cauciucuri și gardul înalt de tablă
const A6=loc(-1061,-549);
const cauciuc={id:'o_cauciuc',o:[-1061,-549],az:AZ,goleste:[dr(-17,-3.1,-23,13.8),dr(8.8,25.4,21.4,25.8)],garduri:[],ziduri:[[-5.6,-5.4,-22,12],[-16,-5.4,11.9,12.1],[9.8,24.6,24.2,24.8]],sol:[{m:'pamant',h:.12,c:'#8b7a60',p:dr(-5.3,-3.6,-22,2)},{m:'asfalt_vechi',h:.12,c:'#8f8a83',p:dr(-5.3,-3.6,2,12.6)}],pomi:pom([[12,-4.4,9.4,58],[4,-4.4,-14,58],[4,14,28.2,50]]),
  obiecte:[['duba',-4.3,.6,90,1,.1,'#eef0f0'],['tufis',-4.6,1,10,.4,.02],['tufis',-4.4,-4.6,60,.45,.02]],
  anume({z,det}){const K=latura(A6(-5.5,12),A6(-5.5,-22));cutat(z,K,2.3,[.065,.085,.10],[],.16);cutat(z,latura(A6(-16,12),A6(-5.5,12)),2.3,[.065,.085,.10],[],.16);for(let u=0;u<K.w;u+=2.5)K.cut(z,u,1.2,-.07,.04,1.2,.04,V,[.04,.05,.055]);
    // cauciucuri în picioare, pe trei rânduri decalate
    const R=.3,N=12,E=latura(A6(24.6,24.4),A6(9.8,24.4)),r=alea(5010);for(const F of[latura(A6(9.8,24.4),A6(24.6,24.4)),E])for(let j=0;j<3;j++)for(let u=R+(j%2)*R;u<F.w-R+.05;u+=R*2){const y=R+j*R*1.74,k=.026+r()*.02;for(let i=0;i<N;i++){const a=i/N*6.283,b=(i+1)/N*6.283,p=(t,s,n)=>V3(F.p(u+Math.cos(t)*s,n),y+Math.sin(t)*s);z.quad(p(a,.17,.09),p(a,R,.07),p(b,R,.07),p(b,.17,.09),V,[k,k,k*1.05]);if(i<N/2&&F!==E)z.quad(p(a,R,.07),p(a,R,-.07),p(b,R,-.07),p(b,R,.07),V,[k*1.6,k*1.6,k*1.6])}}}};
export const o1907=[placi,tabla,balcon,crem,atelier,cauciuc];
