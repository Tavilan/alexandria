// Strada București, după fotografii: podul cu trei arce de beton peste Vedea, podul vechi de fier din amonte, malurile.
// Albia și apa sunt în data/oras.json (tools/44_raul.py); aici sunt doar podurile și ce crește pe mal.
import {S} from '../materiale.js';import {latura} from '../fatade.js';import {alea,dr} from './ghica.js';import {V,m} from './negru_voda.js';import {lo} from './vedea.js';
import {pantaMal} from '../oras.js';import * as THREE from 'three';
const v3=(a,y,n,K)=>{const [x,z]=K.p(a,n);return new THREE.Vector3(x,y,z)};
// grindă înclinată în planul u-y al laturii: de la (u0,y0) la (u1,y1), grosime 2t, lățime 2l în jurul lui n
const oblica=(z,K,u0,y0,u1,y1,n,t,l,L,c)=>{const w=Math.hypot(u1-u0,y1-y0)||1,a=-(y1-y0)/w*t,b=(u1-u0)/w*t,P=(s,o,q)=>v3((s?u1:u0)+a*o,(s?y1:y0)+b*o,n+l*q,K);
  z.quad(P(0,-1,1),P(1,-1,1),P(1,1,1),P(0,1,1),L,c);z.quad(P(1,-1,-1),P(0,-1,-1),P(0,1,-1),P(1,1,-1),L,c);z.quad(P(0,1,1),P(1,1,1),P(1,1,-1),P(0,1,-1),L,c);z.quad(P(0,-1,-1),P(1,-1,-1),P(1,-1,1),P(0,-1,1),L,m(c,.8))};
// ================================================ podul de beton: trei arce, stâlpi subțiri între arc și tablier
const POD={o:[1355.3,-585.2],az:224.55},P=lo(...POD.o,POD.az),BET=[.90,.875,.81],NA=[-17,17.5,52,86.5];
const podArce={id:'bu_pod',...POD,goleste:[dr(-24,107,8.9,10.4),dr(-24,107,-10.4,-8.9)],garduri:[],
  anume({z}){const K=latura(P(0,0),P(1,0)),B=S.BETON,FUND=-11.5,c=(u,y,n,a,b,d,k=1)=>K.cut(z,u,y,n,a,b,d,B,m(BET,k),{jos:1});
    // marginile tablierului, pe toată lungimea, cu brâu ieșit
    for(const s of[-1,1]){c(41.5,-.42,s*8.35,65.5,.32,.16);c(41.5,-.80,s*8.1,65.5,.09,.25,.9)}c(41.5,-.95,0,65.5,.18,8.0,.82);
    const nerv=[-6.4,-2.2,2.2,6.4];
    for(let i=0;i<3;i++){const a=NA[i]+.35,b=NA[i+1]-.35,q=(a+b)/2,h=(b-a)/2,ya=u=>-1.55-7.6*((u-q)/h)**2,N=16;for(const n of nerv){for(let k=0;k<N;k++){const u=a+(b-a)*k/N,w=a+(b-a)*(k+1)/N;oblica(z,K,u,ya(u),w,ya(w),n,.36+.12*Math.abs((u+w)/2-q)/h,.55,B,BET)}}
      for(let j=0;j<8;j++)for(const s of[-1,1]){const u=q+s*(h-1.9-j*2.05);if(s*(u-q)<4.6)break;const y=ya(u);for(const n of nerv)c(u,(y-1.1)/2,n,.15,(-1.1-y)/2,.42,.97);c(u,-1.3,0,.17,.2,7,.86);}}
    for(const [i,u] of NA.entries()){for(const n of nerv)for(const s of i===0?[1]:i===3?[-1]:[-1,1])c(u+s*.0,-5.2,n,.2,4.1,.5);c(u,(FUND-8.7)/2,0,1.7,(-8.7-FUND)/2,7.6,.88);c(u,-8.75,0,2,.14,7.9,.94)}
    // capetele: stâlpi până în taluz
    for(const L of[[-19.4,-21.8],[89,91.5,94,96.5,99,101.5,104]])for(const u of L){for(const n of nerv)c(u,-6.2,n,.15,5.1,.42,.95);c(u,-1.3,0,.17,.2,7,.86)}
    for(const u of[-24,107])c(u,-3,0,.35,2.6,8.2,.8)}};
// ================================================ podul vechi de fier: tablă ruginită, traverse ieșite în afară și grinzi cu zăbrele rotunjite de o parte și de alta
const VE={o:[989.6,-812],az:61.4},Z=lo(...VE.o,VE.az),FI=[.60,.62,.64],NT=2.75,LS=17.4,NS=6,LU=LS*NS;
const podFier={id:'bu_fier',...VE,goleste:[dr(-.4,LU+3,-1.9,1.9),dr(-15,-.5,-3,6.5)],garduri:[],sol:[{m:'beton',h:.16,c:'#7a5f50',p:dr(-.4,LU+3,-1.55,1.55)}],ziduri:[[0,LU,-1.7,-1.7],[0,LU,1.7,1.7]],
  anume({z,det}){const K=latura(Z(0,0),Z(1,0)),V_=S.VOPSEA,Y0=-.62,H=u=>{const t=Math.abs(u-LS/2)/(LS/2);return t>.99?.25:2.6*(1-t**2.4)+.1};
    K.cut(z,LU/2,.0,0,LU/2+.3,.12,1.6,V_,[.24,.17,.13],{jos:1});for(const n of[-1.25,-.62,.62,1.25])K.cut(det,LU/2,.18,n,LU/2,.025,.05,V_,[.20,.13,.10]);
    for(let u=1.6;u<LU;u+=1.9)K.cut(det,u,.172,0,.012,.008,1.55,V_,[.16,.11,.09]);
    for(const n of[-1.62,1.62])K.cut(z,LU/2,-.3,n,LU/2,.2,.05,V_,m(FI,.5));
    for(let s=0;s<NS;s++){const U=s*LS,n8=8,p=LS/n8;for(const n of[-NT,NT]){K.cut(z,U+LS/2,Y0,n,LS/2,.09,.13,V_,FI,{jos:1});
        for(let i=0;i<n8;i++){const a=i*p,b=a+p,ya=Y0+H(a),yb=Y0+H(b);oblica(z,K,U+a,ya,U+b,yb,n,.09,.14,V_,m(FI,1.08));if(i)for(const e of[-.07,.07])K.cut(z,U+a,(Y0+ya)/2,n+e,.045,H(a)/2,.022,V_,FI);
          if(i>0&&i<n8-1){const [x0,y0,x1,y1]=i<n8/2?[a,Y0+H(a),b,Y0]:[a,Y0,b,Y0+H(b)];oblica(z,K,U+x0,y0,U+x1,y1,n,.045,.05,V_,m(FI,.92))}}}
      for(let i=0;i<=n8;i++){const u=U+i*p;K.cut(z,u,-.5,0,.07,.2,NT+.1,V_,m(FI,.48));for(const y of[-.31,-.69])K.cut(det,u,y,0,.11,.015,NT+.1,V_,m(FI,.6));
        for(const n of[-1.66,1.66]){K.cut(z,u,.62,n,.04,.5,.04,V_,[.55,.53,.48]);}}
      // picioarele din apă
      if(s)for(const n of[-2.3,2.3])K.cut(z,U,-6,n,.6,5.15,.75,S.BETON,[.62,.59,.53]);if(s)K.cut(z,U,-1.05,0,.7,.28,3.3,S.BETON,[.66,.63,.57])}
    for(const n of[-1.66,1.66])for(const y of[.62,1.1])K.cut(z,LU/2,y,n,LU/2,.045,.03,V_,[.56,.54,.49]);
    for(const u of[-.6,LU+.8])K.cut(z,u,-2.6,0,.7,2.55,3.4,S.BETON,[.60,.57,.51]);
    z.strung(...Z(-.9,-.1),[[.11,.0],[.11,.72],[.13,.73],[.13,.8],[0,.8]],8,V_,[.22,.10,.07]);
    // stâlpul înnegrit cu scripete și plăcuța albă, goală
    {const [x,q]=Z(2.6,3.4);z.strung(x,q,[[.09,-2],[.075,5.4],[0,5.42]],8,V_,[.10,.07,.06]);z.strung(x,q,[[.16,5.0],[.16,5.3],[0,5.32]],10,V_,[.40,.30,.10])}
    {const [x,q]=Z(-.4,-2.1);z.strung(x,q,[[.035,0],[.035,2.35]],6,V_,FI);const T=latura(Z(-.45,-2.55),Z(-.45,-1.65));T.cut(z,.45,2.6,0,.45,.3,.015,V_,[.80,.80,.77])}}};
// ================================================ malurile: tufe dese și sălcii pe malul dinspre sat, mai rare pe izlaz; stâlpii perechi ai liniei electrice
const MA_={o:[1121,-852],az:0},LOT=[[1330,-640,1100,-860,130,26,1],[1392,-560,1455,-420,34,20,.9],[1228,-560,1050,-790,46,46,.8],[1296,-500,1420,-360,26,18,.9],[1030,-862,900,-960,60,22,1.1]]; // x0,z0,x1,z1, câte, împrăștiere, mărime
const maluri={id:'bu_mal',...MA_,goleste:[dr(-4,4,-4,4)],garduri:[],obiecte:[],pomi:[],
  harta(D){const r=alea(7922);for(const [x0,z0,x1,z1,n,l,k] of LOT)for(let i=0;i<n;i++){const t=r(),a=x0+(x1-x0)*t+(r()+r()-1)*l,b=z0+(z1-z0)*t+(r()+r()-1)*l,T=D.t[Math.floor(a/200)+','+Math.floor(-b/200)],h=T?.mal&&pantaMal(T,a,b);if(h===undefined||h<-8.4)continue;const m=k*(h<-7?1.2:2)*(.8+r()*1.3);this.obiecte.push(['tufis',-(b-MA_.o[1]),a-MA_.o[0],r()*360,m,h-.1*m,['#8f9a5a','#6f8a4a','#a59a5e','#7d9450'][r()*4|0]])}
    const CR=[[1086,-852],[1106,-836],[1160,-797],[1206,-765],[1246,-730],[1300,-662],[1336,-618]];for(let i=0;i<CR.length-1;i++){const [a,b]=[CR[i],CR[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<l;d+=6.5){if(r()<.3)continue;const x=a[0]+(b[0]-a[0])*d/l+r()*5-1,q=a[1]+(b[1]-a[1])*d/l-r()*5+1;if(Math.abs((x-1237)*.7+(q+768)*-.7)<9&&q>-768)continue;this.pomi.push([r()<.2?1:4,-(q-MA_.o[1]),x-MA_.o[0],30+r()*40])}}
    for(let i=0;i<20;i++){const t=r()*2-1,l=r()*22;this.pomi.push([17,-(-479+t*42+l*.5-MA_.o[1]),1505+t*28-l-MA_.o[0]+20,58+r()*44])}// pâlcul de pini din aval
    // sălcii și ulmi pe creasta dinspre drum
    for(const [x,q,f,g] of[[1107,-838,1,60],[1111,-833,1,72],[1098,-846,4,70],[1101,-851,4,58],[1231,-757,4,62],[1226,-752,4,74],[1252,-742,4,80],[1212,-776,4,48],[1338,-632,4,84],[1331,-641,4,60],[1352,-618,17,70],[1360,-622,17,88],[1349,-626,17,76],[1000,-838,1,96],[1008,-846,1,84],[996,-846,1,90]])this.pomi.push([f,-(q-MA_.o[1]),x-MA_.o[0],g])},
  ziduri:[],anume({z}){const c=[.70,.66,.60],B=S.BETON;for(const [x,q] of[[1107.7,-846.3],[1137.9,-832.2],[1168,-807],[1201,-784],[1236,-757],[1268,-738]])for(const s of[-2,2]){const X=x+s*.85,Z_=q+s*.55;z.strung(X,Z_,[[.42,-.6],[.42,3.1],[.38,3.2],[.27,3.21],[.17,14.5],[0,14.52]],10,B,c);}
    for(const [x,q] of[[1107.7,-846.3],[1137.9,-832.2],[1168,-807],[1201,-784],[1236,-757],[1268,-738]])z.cutie(x,13.4,q,Math.atan2(-.55,.85),3.6,.09,.09,S.VOPSEA,[.35,.35,.34])}};
export const bucuresti=[podArce,podFier,maluri];
