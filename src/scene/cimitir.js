// Cimitirul de la capătul străzii Libertății, după fotografii: zidul din plăci de beton, capelele familiilor, mormintele în rânduri; și insula cu pietriș de la Penny.
import {S} from '../materiale.js';import {corp} from '../fatade.js';import {patruApe,cruce,dreptunghi} from '../oras.js';
const O=[1690,1180],M=(x,z)=>[O[1]-z,x-O[0]],V=S.VOPSEA;
const HOTAR=[[1544.3,1168.3],[1646,1272.9],[1708.9,1268.6],[2000,1268.1],[2000,1074.7],[1977.6,1058.9],[1927.6,1018.9],[1812.2,901.6],[1788.1,978.3],[1841.3,1060],[1797.4,1090],[1763.6,1041.6],[1740.3,1027.3]];
const inP=(P,x,z)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++)if((P[i][1]>z)!==(P[j][1]>z)&&x<(P[j][0]-P[i][0])*(z-P[i][1])/(P[j][1]-P[i][1])+P[i][0])c=!c;return c};
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const contur=b=>{const P=[];let x=0,y=0;for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}return P};
const VAR=[[.93,.92,.88],[.90,.84,.70],[.86,.86,.86],[.80,.68,.52]],ACOP=[[S.TIGLA2,[.95,.55,.45]],[S.TIGLA2,[.62,.42,.34]],[S.TABLA,[.95,.96,.98]],[S.TIGLA2,[1.15,.42,.36]]];
// capela unei familii: corp mic tencuit, ușă în arc, acoperiș în patru ape și cruce
const capela=(z,det,b,i)=>{const R=dreptunghi(contur(b)),r=alea(i),H=2.5+r()*.7,c=VAR[r()*4|0],[L,ca]=ACOP[r()*4|0],C=Math.cos(R.ang),s=Math.sin(R.ang),hx=Math.min(R.hx,2.5),hz=Math.min(R.hz,2.2);
  z.cutie(R.cx,.15,R.cz,R.ang,hx+.35,.15,hz+.35,S.PIATRA,[.62,.6,.57]);z.cutie(R.cx,H/2+.2,R.cz,R.ang,hx,H/2,hz,S.TENCUIALA,c);patruApe(z,{cx:R.cx,cz:R.cz,hx,hz,ang:R.ang},H+.2,1.1+r()*.6,L,ca,.35);cruce(z,R.cx,H+1.6,R.cz,.55);
  const o=hz+.02,x=R.cx+o*s,q=R.cz+o*C;det.cutie(x,1.25,q,R.ang,.5,1.0,.03,V,[.20,.11,.06]);for(const e of[-1,1])det.cutie(x+e*hx*.68*C,1.6,q-e*hx*.68*s,R.ang,.2,.45,.02,V,[.05,.06,.08])};
let OCUPAT=[];
const ZD=(u,v)=>M(1545.5+u*.698-v*.716,1168.6+u*.716+v*.698),FASIE=[[32,.1],[144,.1],[144,1.0],[56,4.8],[32,5.3]].map(p=>ZD(...p)), // de-a lungul zidului, respectiv spre stradă; primii 32 m, cu intrarea, sunt în prelungire.js
  INTRARE=[[133.2,1,4],[143.4,-1.8,1.6],[137.1,7.6,1.3],[138,5.4,1.2],[138.9,3.1,1.2],[139.8,.8,1.2],[140.8,-1.6,1.2],[127,-2,3],[136.2,-1.4,1]].map(([s,d,r])=>[1431+.9455*s-.3256*d,1128+.3256*s+.9455*d,r]);
export const cimitir={id:'cimitir',o:O,az:0,
  harta(D){OCUPAT=[...INTRARE];D.b.forEach((b,i)=>{const P=contur(b),x=P.reduce((a,p)=>a+p[0],0)/P.length,z=P.reduce((a,p)=>a+p[1],0)/P.length;if(!inP(HOTAR,x,z))return;OCUPAT.push([x,z,3.6]);if(b[0]===7)corp[i]=(m,d,q,k)=>capela(m,d,q,k)});for(const t of D.tr)if(inP(HOTAR,t[0]/10,-t[1]/10))OCUPAT.push([t[0]/10,-t[1]/10,1.1])},
  // între zid și asfalt e pământ bătătorit, cu mașini trase
  goleste:[FASIE],sol:[{m:'pamant',h:.12,c:'#8f887c',p:FASIE}],
  obiecte:[['hatch',64,2.6,1],['sedan',88,2.1,1],['logan',118,1.7,-1]].map(([t,u,v,s])=>[t,...ZD(u,v),s>0?45.7:225.7,1,.02]),
  pomi:[],
  garduri:[{t:'nimic',p:[M(1567.8,1191.5),M(1646.3,1272)]}],
  anume({z,det}){const A=[1545.5,1168.6],B=[1646.3,1272],w=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/w,uz=(B[1]-A[1])/w,an=Math.atan2(-uz,ux),n=Math.round(w/2.1),l=w/n,r=alea(41);
    for(let i=Math.round(32/l);i<=n;i++){const x=A[0]+ux*l*i,q=A[1]+uz*l*i;z.cutie(x,1.06,q,an,.075,1.06,.085,S.BETON,[.64,.62,.57]);if(i===n)break;const k=.92+r()*.14;z.cutie(x+ux*l/2,.98,q+uz*l/2,an,l/2-.05,.98,.03,S.BETON,[.5*k,.5*k,.48*k]);for(const y of[.49,.98,1.47])det.cutie(x+ux*l/2,y,q+uz*l/2,an,l/2-.05,.012,.034,V,[.24,.23,.21])}
    // morminte: lespede cu ramă și cruce sau piatră, pe rânduri paralele cu zidul, cu alei din loc în loc
    const g=new Map();for(const o of OCUPAT){const k=Math.floor(o[0]/8)+','+Math.floor(o[1]/8);(g.get(k)||g.set(k,[]).get(k)).push(o)}const liber=(x,q)=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(const o of g.get(Math.floor(x/8)+a+','+(Math.floor(q/8)+b))||[])if(Math.hypot(o[0]-x,o[1]-q)<o[2]+.9)return false;return true};
    const PI=[[.80,.79,.76],[.16,.16,.17],[.58,.56,.53],[.90,.89,.86],[.33,.30,.29]],nx=uz,nz=-ux;
    for(let i=1;i<200;i++){if(i%14===0)continue;for(let j=1;j<140;j++){if(j%11===0)continue;const r=alea(i*733+j*17),u=i*2.55+(r()-.5)*.3,v=j*3.5+(r()-.5)*.3,x=A[0]+ux*u+nx*v,q=A[1]+uz*u+nz*v;if(r()<.3||!inP(HOTAR,x+nx*2,q+nz*2)||!inP(HOTAR,x-nx*2,q-nz*2)||!liber(x,q))continue;const c=PI[r()*5|0],t=r();
      z.cutie(x,.17,q,an,.62,.17,1.12,S.PIATRA,c);det.cutie(x,.355,q,an,.48,.02,.95,V,t<.5?[.13,.09,.06]:c.map(e=>e*.9));const X=x+nx*1.0,Q=q+nz*1.0;if(t<.62){z.cutie(X,.95,Q,an,.065,.62,.05,V,c);z.cutie(X,1.18,Q,an,.33,.065,.05,V,c)}else z.cutie(X,.72,Q,an,.42,.42,.07,S.PIATRA,c)}}}};
// insula triunghiulară dintre Libertății și Dunării: pietriș deschis cu tufe rare, fără pom
const P0=[1298,1226],N=(x,z)=>[P0[1]-z,x-P0[0]],INS=[[1303.2,1221.2],[1301.9,1236.6],[1289.4,1227.2]];
export const insula={id:'insula_penny',o:P0,az:0,goleste:[[[1304.6,1219.4],[1303.4,1239],[1287.4,1227.4]].map(p=>N(...p))],sol:[{m:'pietris',h:.17,c:'#c9c0c0',bord:'#b8b4ac',p:INS.map(p=>N(...p))}],
  obiecte:[[1299,1226,.35],[1296,1228,.3],[1301,1231,.35],[1293.5,1227.6,.25]].map(([x,z,k],i)=>['tufa',...N(x,z),i*70,k,.15]),anume(){}};
