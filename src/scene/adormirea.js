// Biserica Adormirea Maicii Domnului de la intersecția Libertății cu Agricultori: portalul cu fronton în acoladă, icoana din atic, turla mare îmbrăcată în tablă argintie,
// cele două turnulețe de pe colțuri, clopotnița cu cupolă, foișorul de agheasmă, anexa de la stradă și gardurile. Cotele sunt măsurate prin intersecție din patru fotografii.
// Rama străzii e cea din bulevard_est (s spre sud-est, d spre sud-vest); biserica are rama ei: a de la fațadă spre altar, b spre bulevard.
import {S} from '../materiale.js';import {corp,latura} from '../fatade.js';import {cruce} from '../oras.js';import {Cadru} from '../repere.js';import * as THREE from 'three';
import {dr} from './curte.js';import {muta} from './careu.js';
const O=[587.4,398.7],T=S.TENCUIALA,V=S.VOPSEA,TB=S.TABLA,V3=THREE.Vector3,W=(s,d)=>[O[0]+s*.7431-d*.6691,O[1]+s*.6691+d*.7431];
const AL=[.93,.93,.92],AU=[.82,.82,.81],ARG=[.80,.87,.96],AR2=[.66,.72,.80],PL=[.36,.40,.45],LE=[.30,.105,.045],GE=[.05,.06,.075],SO=[.11,.075,.07],MA=[.20,.065,.05],FI=[.03,.03,.034];
const ANG=.2548,C=Math.cos(ANG),SN=Math.sin(ANG),F0=W(636.7,-11.2),Q=(a,b)=>[F0[0]+a*C+b*SN,F0[1]-a*SN+b*C],P=(a,y,b)=>{const q=Q(a,b);return new V3(q[0],y,q[1])};
// patrulater întors mereu spre partea dată
const pat=(z,p,q,r,s,L,c,o)=>{const n=new V3().subVectors(q,p).cross(new V3().subVectors(s,p));n.dot(o)>0?z.quad(p,q,r,s,L,c):z.quad(s,r,q,p,L,c)},tri=(z,p,q,r,L,c,o)=>{const n=new V3().subVectors(q,p).cross(new V3().subVectors(r,p)),f=n.dot(o)>0?[p,q,r]:[r,q,p];z.tri(...f,L,c,...f.map(v=>[v.x+v.z,v.y]))};
const SUS=new V3(0,1,0),FATA=P(-1,0,0).sub(P(0,0,0));
// gol în arc pe un perete K: dreptunghi plus semicerc, la distanța n de zid
const arc=(z,K,u,w,y0,ys,n,L,c)=>{K.pan(z,u-w,u+w,n,y0,ys,L,c,c);const p=(t)=>new V3(K.p(u+Math.cos(t)*w,n)[0],ys+Math.sin(t)*w,K.p(u+Math.cos(t)*w,n)[1]),o=K.p(u,n),c0=new V3(o[0],ys,o[1]),N=14;for(let i=0;i<N;i++){const A=p(i/N*Math.PI),B=p((i+1)/N*Math.PI);z.tri(c0,A,B,L,c,[0,0],[.1,0],[0,.1])}};
const rama=(z,K,u,w,y0,ys,g,n,c,L=T)=>{for(const e of[-1,1])K.cut(z,u+e*(w+g/2),(y0+ys)/2,n,g/2,(ys-y0)/2,n+.02,L,c);const N=14;for(let i=0;i<N;i++){const t=(i+.5)/N*Math.PI,r=w+g/2,l=Math.PI*r/N/2+.02;bucata(z,K,u+Math.cos(t)*r,ys+Math.sin(t)*r,t+Math.PI/2,l,g/2,n+.02,L,c)}};
// bucată dreaptă rotită în planul peretelui (pentru arhivolte și frontoane)
const bucata=(z,K,u,y,t,l,g,n,L,c)=>{const cs=Math.cos(t),sn=Math.sin(t),p=(a,b,e)=>{const q=K.p(u+a*cs-b*sn,e);return new V3(q[0],y+a*sn+b*cs,q[1])},A=p(-l,-g,n),B=p(l,-g,n),D=p(l,g,n),E=p(-l,g,n),a=p(-l,-g,0),b=p(l,-g,0),d=p(l,g,0),e=p(-l,g,0),x=(m)=>[0,0,0,0];z.quad(A,B,D,E,L,c);z.quad(E,D,d,e,L,c);z.quad(a,b,B,A,L,c)};
const linie=(z,K,L,g,n,M,c)=>{for(let i=1;i<L.length;i++){const [a,b]=L[i-1],[u,v]=L[i],l=Math.hypot(u-a,v-b)/2+.02;const inv=u<a?Math.PI:0;bucata(z,K,(a+u)/2,(b+v)/2,Math.atan2(v-b,u-a)+inv,l,g,n,M,c)}};
const zid=(z,R,y0,y1,c=AL)=>{const L=[];for(let i=0;i<R.length;i++){const a=Q(...R[i]),b=Q(...R[(i+1)%R.length]);z.perete(a[0],a[1],b[0],b[1],y0,y1,T,c);L.push(latura(a,b))}return L};
const brau=(z,L,y,h,g,c=AL)=>{for(const K of L)K.cut(z,K.w/2,y,g/2,K.w/2+g*.7,h,g/2,T,c,{jos:1})},dinti=(z,L,y,c=AU)=>{for(const K of L){const n=Math.round(K.w/.32);for(let i=0;i<n;i++)K.cut(z,(i+.5)*K.w/n,y,.06,.07,.09,.07,T,c,{jos:1})}};
const dr4=(a0,a1,w)=>[[a0,-w],[a0,w],[a1,w],[a1,-w]];
const icoana=(z,K,u,y,w,h)=>{K.cut(z,u,y,.05,w+.09,h+.09,.06,T,AU);K.pan(z,u-w,u+w,.12,y-h,y+h,V,[.10,.13,.10],[.17,.20,.15]);for(let i=0;i<7;i++){const x=u-w*.8+i*w*.267;K.cut(z,x,y-h*.35,.125,.08,h*.42,.01,V,[[.32,.10,.07],[.08,.13,.24],[.30,.24,.10]][i%3]);K.cut(z,x,y+h*.2,.13,.06,.07,.01,V,[.45,.33,.12])}K.cut(z,u,y+h*.15,.135,.1,h*.62,.01,V,[.12,.10,.22])};
// geam înalt în arc, cu bare albe și chenar
const geam=(z,det,K,u,w,y0,ys)=>{arc(z,K,u,w,y0,ys,.012,V,GE);rama(z,K,u,w,y0,ys,.16,.05,AL);for(const x of[0,-w*.52,w*.52])K.cut(det,u+x,(y0+ys)/2+(x?.1:w*.45),.03,.022,(ys-y0)/2+(x?.2:w*.45),.015,V,[.8,.8,.8]);for(let y=y0;y<ys+.1;y+=.62)K.cut(det,u,y,.03,w,.022,.015,V,[.8,.8,.8]);K.cut(z,u,y0-.08,.08,w+.2,.06,.1,T,AL)};
const NAV=[[4.9,-5],[4.9,5],[8.6,5],[9.8,6.6],[13.4,6.6],[14.6,5],[18.2,5],[20.6,2.7],[20.6,-2.7],[18.2,-5],[14.6,-5],[13.4,-6.6],[9.8,-6.6],[8.6,-5]];
corp[9573]=(z,det)=>{const k=new Cadru(z,F0[0],F0[1],ANG);
  // naosul cu abside, altarul și acoperișul lor de tablă
  {const H=6.9,L=zid(z,NAV,0,H);brau(z,L,.32,.32,.1,SO);brau(z,L,H-.1,.13,.32);brau(z,L,H-.62,.05,.1);dinti(z,L,H-.34);
    for(const i of[1,3,5,7,9,11])geam(z,det,L[i],L[i].w/2,.46,2.3,4.5);for(const K of L)for(const u of[.13,K.w-.13])K.cut(z,u,3.5,.03,.13,2.9,.04,T,AL);
    const R=NAV.map(([a,b])=>{const n=Math.hypot(a-11,b)||1;return[a<5?a:a+(a-11)/n*.4,b+Math.sign(b)*.42]}),cm=([a])=>P(Math.min(16.6,Math.max(4.9,a)),H+1.75,0);
    for(let i=1;i<R.length;i++){const a=R[i],b=R[(i+1)%R.length],p=P(a[0],H,a[1]),q=P(b[0],H,b[1]),u=cm(b),v=cm(a);if(u.distanceTo(v)<.05)tri(z,p,q,u,TB,PL,SUS);else pat(z,p,q,u,v,TB,PL,SUS)}
    k.cut(17,H+1.5,1.2,.24,.75,.24,T,AU);k.cut(17,H+2.3,1.2,.32,.06,.32,TB,PL)}
  // corpul înalt al fațadei
  {const H=8.7,L=zid(z,dr4(0,5,5.25),0,H);brau(z,L,.32,.32,.12,SO);brau(z,L,H-.12,.16,.42);brau(z,L,H-.42,.08,.22);dinti(z,L,H-.62);brau(z,L,H-1.25,.07,.12);
    for(const K of L)for(const u of[.36,K.w-.36]){K.cut(z,u,4,.06,.34,3.4,.08,T,AL);K.cut(z,u,7.2,.09,.42,.1,.12,T,AL);K.cut(z,u,.85,.09,.42,.14,.12,T,AL)}
    z.plan([dr4(-.4,5.3,5.55).map(p=>Q(...p))],H+.05,TB,PL);
    for(const s of[-1,1])pat(z,P(-.3,H+.06,s*5.55),P(5.2,H+.06,s*5.55),P(5.2,H+1.15,s*2.2),P(-.3,H+1.15,s*2.2),TB,PL,SUS);
    // aticul cu fronton și icoana
    const a0=-.15,w=2.55,L2=zid(z,dr4(a0,5,w),H,10.2),K=L2[0];brau(z,[K],10.08,.1,.26);for(const u of[.22,K.w-.22])K.cut(z,u,9.4,.05,.2,.6,.07,T,AL);icoana(z,K,w,9.36,1.2,.5);
    const v=[P(a0,10.2,-w-.2),P(a0,10.2,w+.2),P(a0,11.05,0)];tri(z,...v,T,AL,FATA);linie(z,K,[[-.3,10.2],[w,11.15],[2*w+.3,10.2]],.1,.26,T,AL);
    for(const s of[-1,1])pat(z,P(a0-.28,10.25,s*(w+.3)),P(5,10.25,s*(w+.3)),P(5,11.2,0),P(a0-.28,11.2,0),TB,PL,SUS)}
  // portalul scos în față, cu ușa mare în arc
  {const a0=-2.35,w=3.3,H=6.3,L=zid(z,dr4(a0,.05,w),0,H).filter((_,i)=>i!==2),K=L[0];brau(z,L,.32,.32,.12,SO);brau(z,L,H-.1,.13,.34);dinti(z,L,H-.36);brau(z,L,H-.75,.05,.1);
    for(const E of L)for(const u of[.3,E.w-.3]){if(E.w<3&&u>1.5)continue;E.cut(z,u,3.1,.06,.27,2.5,.08,T,AL);E.cut(z,u,5.35,.09,.34,.09,.12,T,AL);E.cut(z,u,.85,.09,.34,.13,.12,T,AL)}
    for(const E of L.slice(1))geam(z,det,E,E.w/2,.34,2.5,3.9);
    // fronton în acoladă
    const U=w,AC=[[-.3,6.3],[.9,6.33],[1.45,6.52],[2,6.86],[2.5,7.16],[2.9,7.3],[3.3,7.66]],G=[...AC,...AC.slice(0,-1).reverse().map(([u,y])=>[2*U-u,y])],pt=([u,y],n)=>{const q=K.p(u,n);return new V3(q[0],y,q[1])};
    for(let i=1;i<G.length;i++)pat(z,pt([G[i-1][0],6.2],0),pt([G[i][0],6.2],0),pt(G[i],0),pt(G[i-1],0),T,AL,FATA);linie(z,K,G,.11,.34,T,AL);linie(z,K,G.map(([u,y])=>[u,y-.3]),.035,.1,T,AU);
    for(let i=1;i<G.length;i++)pat(z,pt([G[i-1][0],G[i-1][1]+.1],.34),pt([G[i][0],G[i][1]+.1],.34),pt([G[i][0],G[i][1]+.1],-2.4),pt([G[i-1][0],G[i-1][1]+.1],-2.4),TB,PL,SUS);
    for(const s of[-1,1])k.cut(-1.2,6.6,s*2.7,.5,.2,.42,TB,PL);
    // arhivolta triplă și ușa
    for(const [g,n,e] of[[.16,.16,0],[.14,.11,.18],[.12,.06,.34]])rama(z,K,U,1.24+e,.5,3.7,g,n,AL);for(const e of[-1,1])K.cut(z,U+e*1.5,3.72,.14,.36,.1,.18,T,AL);
    arc(z,K,U,1.24,.3,3.7,.02,V,LE);arc(z,K,U,1.02,3.05,3.72,.035,V,[.10,.10,.11]);for(let i=1;i<6;i++){const t=i/6*Math.PI;linie(z,K,[[U+Math.cos(t)*.35,3.72+Math.sin(t)*.35],[U+Math.cos(t)*1.04,3.72+Math.sin(t)*1.04]],.03,.06,V,LE)}rama(z,K,U,.33,3.7,3.72,.06,.05,LE,V);rama(z,K,U,1.02,3.05,3.72,.2,.06,LE,V);
    K.cut(z,U,3.02,.06,1.22,.1,.07,V,LE);K.cut(z,U,1.65,.05,.035,1.35,.05,V,[.18,.06,.025]);for(const e of[-1,1]){K.cut(z,U+e*.6,2.2,.045,.4,.55,.02,V,GE);for(const x of[-.14,.14])K.cut(det,U+e*.6+x,2.2,.07,.022,.55,.015,V,LE);K.cut(det,U+e*.6,2.2,.07,.4,.022,.015,V,LE);K.cut(z,U+e*.6,.95,.045,.4,.42,.03,V,[.36,.13,.055]);K.cut(det,U+e*.13,1.5,.1,.025,.16,.04,V,[.5,.38,.12])}
    K.cut(z,U+.45,1.5,.09,.16,.22,.012,V,[.7,.68,.55]);
    // sfinții pictați de o parte și de alta
    for(const e of[-1,1]){const u=U+e*2.25;arc(z,K,u,.36,2.05,3.75,.03,V,[.30,.36,.37]);rama(z,K,u,.36,2.05,3.75,.1,.05,AL);K.cut(z,u,2.85,.04,.19,.75,.012,V,e<0?[.32,.12,.09]:[.36,.29,.18]);K.cut(z,u,3.78,.045,.1,.12,.012,V,[.40,.24,.16]);arc(z,K,u,.17,3.72,3.76,.036,V,[.55,.40,.12]);K.cut(z,u,3.35,.05,.12,.16,.012,V,[.62,.58,.5]);K.cut(z,u,1.95,.08,.5,.06,.1,T,AL)}
    k.cut(a0-.7,.1,0,1,.1,2,S.PIATRA,[.6,.58,.55]);k.cut(a0-.4,.24,0,.7,.1,1.7,S.PIATRA,[.6,.58,.55]);
    for(const e of[-1,1])K.cut(z,U+e*1.95,3.3,.2,.07,.14,.09,V,FI);K.cut(z,U+2.95,3.4,.5,.02,.02,.4,V,[.5,.4,.2]);for(const [i,c] of[[0,[.02,.06,.30]],[1,[.55,.42,.03]],[2,[.42,.03,.04]]])K.cut(z,U+2.95,2.95,.55+i*.13,.012,.4,.065,V,c)}
  // turla mare: tambur cu opt fețe îmbrăcat în tablă, ferestre înguste, cupolă și lanternă
  {const a=2.7,r=2.42,Y=10,n=Math.PI/8,g=(p,L,c,o={})=>k.strung(a,0,p,8,L,c,{a0:n,fatetat:1,...o});k.cut(a,9.6,0,2.4,1,2.5,TB,AR2);
    g([[r+.12,Y],[r+.12,Y+.5],[r,Y+.62],[r,14.05]],TB,ARG);g([[r+.1,13.9],[r+.32,14.1],[r+.32,14.28],[r+.1,14.32]],TB,ARG);
    const ap=r*Math.cos(n);for(let i=0;i<8;i++){const t=i*Math.PI/4,A=Q(a+Math.cos(t)*ap,-Math.sin(t)*ap),tx=[-Math.sin(t),-Math.cos(t)],hw=r*Math.sin(n),p=e=>Q(a+Math.cos(t)*ap+tx[0]*e,-Math.sin(t)*ap+tx[1]*e);let K=latura(p(hw),p(-hw));const m=K.p(K.w/2,1),c=Q(a,0),b=K.p(K.w/2,0);if(Math.hypot(m[0]-c[0],m[1]-c[1])<Math.hypot(b[0]-c[0],b[1]-c[1]))K=latura(p(-hw),p(hw));
      arc(z,K,K.w/2,.27,11.4,12.9,.03,V,GE);rama(z,K,K.w/2,.27,11.4,12.9,.13,.05,[.68,.71,.75],TB);K.cut(z,K.w/2,12.2,.03,.27,.03,.02,V,[.5,.5,.5]);for(const u of[.05,K.w-.05])K.cut(z,u,12.3,.02,.1,1.7,.06,TB,[.60,.64,.70]);for(let y=10.9;y<13.8;y+=.58)K.cut(det,K.w/2,y,.004,K.w/2,.012,.008,V,[.3,.33,.38]);K.cut(z,K.w/2,13.55,.03,K.w/2,.05,.05,TB,[.6,.64,.7])}
    const cu=[];for(let i=0;i<=9;i++){const t=i/9*1.32;cu.push([.1+(r+.12)*Math.cos(t),14.3+2.45*Math.sin(t)])}k.strung(a,0,cu,24,TB,ARG);for(let i=0;i<16;i++)for(let j=0;j<8;j++){const t=i/16*6.2832,p=cu[j],q=cu[j+1],m=[(p[0]+q[0])/2+.01,(p[1]+q[1])/2];k.cut(a+Math.cos(t)*m[0],m[1],Math.sin(t)*m[0],.022,Math.abs(q[1]-p[1])/2+.01,.022,TB,AR2,{farasus:0})}
    g([[.92,16.6],[.92,16.75],[.66,16.8],[.66,17.7],[.86,17.75],[.86,17.88]],TB,[.58,.62,.68]);k.strung(a,0,[[.8,17.88],[.74,18.2],[.5,18.5],[.16,18.72],[.05,18.95]],16,TB,ARG);const p=Q(a,0);cruce(z,p[0],18.9,p[1],.85,ANG+1.57);
    for(const s of[-1,1]){const q=Q(a+.0,s*.42);z.cutie(q[0],20.1,q[1],ANG,.02,.08,.08,V,[1.2,.95,.35])}}
  // turnulețele de pe colțuri
  for(const s of[-1,1]){const a=.95,b=s*4.3;k.cut(a,8.95,b,.98,.25,.98,T,AL);k.strung(a,b,[[.86,9.2],[.86,9.4],[.74,9.45],[.74,10.35],[.95,10.45],[.95,10.6]],8,T,AL,{a0:Math.PI/8,fatetat:1});for(let i=0;i<8;i++){const t=i*Math.PI/4;k.cut(a+Math.cos(t)*.69,9.9,b+Math.sin(t)*.69,i%4?.07:.025,.3,i%4?.07:.12,T,AU)}k.strung(a,b,[[.98,10.6],[.94,10.95],[.7,11.35],[.36,11.6],[.12,11.75],[.05,12]],16,TB,ARG);const p=Q(a,b);cruce(z,p[0],11.9,p[1],.45,ANG+1.57)}
};
// ---------- curtea: clopotnița, foișorul, anexa, gardurile
const IN='#7e8790',inel=(q=>q.map(p=>W(...p)));
const curte={id:'adormirea',o:O,az:132,peDale:1,faraFise:1,inloc:[9572,9574],faraFirme:[],goleste:[dr(620.6,657,-44,-.2),dr(626,657,-.2,8.4)],harta(D){const R=[[-2.35,-3.5],[-2.35,3.5],[0,3.5],[0,5.25],[4.9,5.25],...NAV.slice(2,-1),[4.9,-5.25],[0,-5.25],[0,-3.5]].map(p=>Q(...p)).map(p=>[Math.round(p[0]*10),Math.round(-p[1]*10)]);D.b[9573][5]=R.flatMap((p,i)=>i?[p[0]-R[i-1][0],p[1]-R[i-1][1]]:p)},
  sol:[{m:'beton',h:.14,p:dr(622.6,625.2,-44,-.6),c:'#a9a498'},{m:'pamant',h:.13,p:dr(620.9,622.6,-44,-1),c:'#7d6f52'},{m:'beton',h:.14,p:[[622.6,-.6],[637,-.6],[641,1.4],[641,3.4],[632,7],[626.4,5.6],[623,2.4]],c:'#aaa396'},{m:'beton',h:.137,p:dr(641,657,1.2,3.6),c:'#a9a498'},{m:'iarba',h:.13,p:dr(641,657,3.6,8.2),c:'#5d6b3a'},
    {m:'beton',h:.15,p:[[628.2,-.8],[632.4,-.8],[637.6,-7],[634,-10.6],[631,-8]],c:'#a39c8f'},{m:'iarba',h:.13,p:[[625.6,-9],[625.6,-1],[628,-1],[631,-8.2],[629.8,-9.2]],c:'#56663a'},{m:'iarba',h:.13,p:[[632.8,-1],[657,-1],[657,-8],[643,-8],[638,-7]],c:'#56663a'},{m:'beton',h:.135,p:[[625.6,-15.2],[631,-15.2],[641,-30],[641,-43],[625.6,-43]],c:'#a39c8f'}],linii:[],ziduri:[[625.1,625.3,-43,-.9],[625.2,628,-1,-.8],[632.5,656.6,-1,-.8]],
  cladiri:[{id:'anexa',R:[625.4,629.6,-15.2,-10],H:2.6,per:['ten','#ecebe8'],acop:[{t:'terasa',atic:.02,am:'tab',ac:'#5a2f28'}],lat:{0:{goluri:[[1,1.35,1.75,2.05,{c:'#3a3c40',canat:1}],[3.9,4.25,1.75,2.05,{c:'#3a3c40',canat:1}]],cutii:[[2.6,2.62,.18,2.75,.05,.3,'tab','#5a2f28']]},1:{},2:{},3:{}}}],
  garduri:[],
  pomi:[[12,640,3,116],[12,641.4,-2.2,112],[0,649,3.8,96],[4,622.6,-4.4,46],[4,622.5,-9.6,66],[4,622.6,-20,40],[12,622.6,-30.5,70],[4,622.6,-36,60],[4,622.6,-41,72],[5,646.4,-5,96],[15,627,-3.4,30]],
  obiecte:[['tufis',629.6,-6.2,20,1.5,.13],['tufis_alb',626.8,-4.4,20,.8,.13],['tufis',626.6,-6.4,70,.9,.13],['tufis_alb',627.6,-7.8,40,.7,.13],['tufis',633.6,-2.4,10,.8,.13],['tufis',636,-2,50,.7,.13],['tufis_alb',637.8,-3.4,50,.8,.13],['tufis',626.4,-2,90,.7,.13],['tufis',645,-2.4,20,1,.13],['tufis_alb',650,-3,20,1,.13],['tufis',644.6,5.6,20,1.1,.13],['tufis',648,5.4,70,1,.13],['banca',637.4,2.2,0,1,.14],['banca',639.4,2.2,0,1,.14],['banca',629.6,-7.6,60,1,.14],['banca',633.8,-6.4,60,1,.14]],firme:[],
  anume({z,det}){const oct=(s,d)=>{const c=W(s,d);return new Cadru(z,c[0],c[1],-.8378)},n8=Math.PI/8,fete=(k,r,f)=>{const ap=r*Math.cos(n8),hw=r*Math.sin(n8);for(let i=0;i<8;i++){const t=i*Math.PI/4,p=e=>{const q=k.P(Math.cos(t)*ap-Math.sin(t)*e,0,Math.sin(t)*ap+Math.cos(t)*e);return[q.x,q.z]},K=latura(p(-hw),p(hw)),b=K.p(hw,1),o=Math.hypot(b[0]-k.x,b[1]-k.zz);f(o>ap?K:latura(p(hw),p(-hw)),i)}};
    // clopotnița: bază albă cu opt fețe, galerie cu arcade, cupolă cu nervuri
    {const k=oct(628.6,-18),r=2.3;k.strung(0,0,[[r,0],[r,3.4]],8,T,AL,{a0:n8,fatetat:1});k.strung(0,0,[[r+.1,.0],[r+.1,.5]],8,T,SO,{a0:n8,fatetat:1});k.strung(0,0,[[r,3.3],[r+.18,3.4],[r+.18,3.55],[r+.02,3.6],[r+.02,4.25],[r+.12,4.3],[r+.12,4.4],[0,4.4]],8,T,AL,{a0:n8,fatetat:1});
      fete(k,r,(K,i)=>{for(const u of[.02,K.w-.02])K.cut(z,u,5.15,-.16,.13,.78,.13,T,AL);const w=K.w/2-.14;for(let j=0;j<7;j++){const t=-1+(j+.5)*2/7,y=5.35+Math.sqrt(1-t*t)*.55;K.cut(z,K.w/2+t*w,(y+6.2)/2,-.14,w/7+.004,(6.2-y)/2,.1,T,AL,{jos:1})}K.cut(z,K.w/2,3.95,.04,w-.1,.2,.02,T,AU);if(i%2)return;arc(z,K,K.w/2,.42,.5,2.2,.02,V,i%4?GE:[.36,.12,.05]);rama(z,K,K.w/2,.42,.5,2.2,.1,.05,AL)});
      k.strung(0,0,[[r-.4,6.05],[r+.55,6.12],[r+.62,6.16],[r+.62,6.3]],8,V,MA,{a0:n8,fatetat:1});k.strung(0,0,[[r+.6,6.12],[0,6.0]],8,V,MA,{a0:n8});for(let i=0;i<24;i++){const t=i/24*6.2832;k.cut(Math.cos(t)*(r+.3),6.05,Math.sin(t)*(r+.3),.05,.05,.05,V,[.12,.04,.03])}
      const cu=[[r+.62,6.3],[r+.34,6.55],[r+.05,7],[r-.45,7.6],[r-1.1,8.1],[.55,8.4],[.2,8.55]],G=[.42,.50,.57];k.strung(0,0,cu,16,TB,G);for(let i=0;i<16;i++)for(let j=0;j<5;j++){const t=i/16*6.2832,e=.035,p=cu[j],q=cu[j+1],x=([r,y],f)=>k.P(Math.cos(t+f/r)*(r+.03),y+.03,Math.sin(t+f/r)*(r+.03));pat(z,x(p,-e),x(p,e),x(q,e),x(q,-e),TB,[.62,.72,.8],SUS)}k.strung(0,0,[[.3,8.4],[.3,8.75],[.38,8.8],[.2,9],[.05,9.15]],10,TB,G);cruce(z,k.x,9.05,k.zz,.5,ANG+1.57);
      k.strung(0,0,[[.42,5],[.4,5.1],[.27,5.4],[.2,5.7],[0,5.8]],14,V,[.30,.21,.09])}
    // foișorul de agheasmă, cu acoperiș ascuțit
    {const k=oct(643.6,-5.6),r=2.3;k.strung(0,0,[[r+.1,.1],[r+.1,.35],[0,.35]],8,S.PIATRA,[.6,.58,.55],{a0:n8,fatetat:1});fete(k,r,(K,i)=>{for(const u of[.02])K.cut(z,u,2,-.1,.1,1.7,.1,T,AL);if(i%4)K.cut(z,K.w/2,.75,-.1,K.w/2,.42,.06,T,AL);K.cut(z,K.w/2,3.45,-.1,K.w/2,.24,.09,T,AL,{jos:1});K.pan(z,.12,K.w-.12,-.1,i%4?1.2:.3,3.25,V,GE,GE);for(const x of[.12,K.w/2,K.w-.12])K.cut(z,x,2.1,-.08,.035,1.15,.04,V,[.8,.8,.78]);K.cut(z,K.w/2,2.6,-.08,K.w/2-.1,.035,.04,V,[.8,.8,.78]);if(i%4)K.cut(z,K.w/2,1.2,-.1,K.w/2,.05,.12,V,[.5,.36,.25])});
      k.strung(0,0,[[r+.55,3.62],[0,3.66]],8,V,MA,{a0:n8});k.strung(0,0,[[r+.6,3.6],[r+.6,3.74],[r-.4,4.55],[.75,5.4],[.1,6.05]],8,TB,[.85,.95,1.02],{a0:n8});cruce(z,k.x,6,k.zz,.32,ANG+1.57)}
    // gardurile de fier: soclu alb, bare negre, stâlpi zugrăviți în dungi
    const fier=(A,B,o={})=>{const K=latura(W(...A),W(...B)),y0=o.y0??.5,y1=1.85;if(!o.fara){K.cut(z,K.w/2,.24,0,K.w/2,.25,.12,T,AL);K.cut(z,K.w/2,.5,0,K.w/2,.02,.14,T,AU)}for(let u=.06;u<K.w;u+=.13)K.cut(det,u,(y0+y1)/2,0,.011,(y1-y0)/2+(o.fara?.06:0),.011,V,FI);for(const y of[y0+.12,y1-.18])K.cut(z,K.w/2,y,0,K.w/2,.022,.02,V,FI);for(let u=0;u<=K.w+.1;u+=K.w/Math.round(K.w/(o.p||2.6)||1)){K.cut(z,u,1.05,0,.04,1.05,.04,V,FI);if(o.st)K.cut(z,u,.62,-.35,.2,.62,.2,T,AL),K.cut(z,u,1.27,-.35,.24,.04,.24,T,AL),[.62,.86,1.08].forEach(y=>K.cut(z,u,y,-.35,.207,.05,.207,V,[.10,.10,.11]))}
      for(let u=.5;u<K.w-.3;u+=1.3)for(let i=0;i<8;i++){const t=i/8*6.2832;K.cut(det,u+Math.cos(t)*.17,1.15+Math.sin(t)*.17,0,.05,.05,.012,V,FI)}};
    fier([625.2,-9.9],[625.2,-.9],{st:1});fier([625.2,-.9],[628,-.9]);fier([628.1,-.9],[630.2,-.9],{fara:1,y0:.12,p:2});fier([630.25,-.9],[632.4,-.9],{fara:1,y0:.12,p:2});fier([632.5,-.9],[656.6,-.9],{st:1});fier([625.2,-16.9],[625.2,-15.3],{fara:1,y0:.12,p:1.5});fier([625.2,-27.8],[625.2,-24.4],{fara:1,y0:.12,p:1.7});
    // plăcile de beton dinspre strada laterală
    for(const [a,b] of[[-24.3,-17],[-43,-27.9]]){const K=latura(W(625.2,a),W(625.2,b)),n=Math.round(K.w/2),p=K.w/n;for(let i=0;i<=n;i++)K.cut(z,i*p,.98,0,.08,.98,.09,S.BETON,[.50,.49,.47]);for(let i=0;i<n;i++)for(let j=0;j<4;j++)K.cut(z,(i+.5)*p,.24+j*.45,0,p/2-.08,.215,.035,S.BETON,j%2?[.44,.44,.42]:[.48,.475,.455])}
  }};
export const adormirea=muta(640,curte);
