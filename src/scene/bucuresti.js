// Strada București, după fotografii: podul cu trei arce de beton peste Vedea, podul vechi de fier din amonte, malurile.
// Albia și apa sunt în data/oras.json (tools/44_raul.py); aici sunt doar podurile și ce crește pe mal.
import {S} from '../materiale.js';import {latura} from '../fatade.js';import {alea,dr} from './ghica.js';import {V,m} from './negru_voda.js';import {lo} from './vedea.js';
import {pantaMal} from '../oras.js';import * as THREE from 'three';
import '../desene_iesire.js';import {fete} from './iesire.js';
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
const MA_={o:[1121,-852],az:0},LOT=[[1330,-640,1100,-860,175,22,1.15],[1392,-560,1455,-420,55,18,1.05],[1228,-560,1050,-790,85,32,1.0],[1296,-500,1420,-360,45,16,1.05],[1030,-862,900,-960,85,20,1.2]]; // x0,z0,x1,z1, câte, împrăștiere, mărime
const maluri={id:'bu_mal',...MA_,goleste:[dr(-4,4,-4,4)],garduri:[],obiecte:[],pomi:[],
  harta(D){const r=alea(7922);for(const [x0,z0,x1,z1,n,l,k] of LOT)for(let i=0;i<n;i++){const t=r(),a=x0+(x1-x0)*t+(r()+r()-1)*l,b=z0+(z1-z0)*t+(r()+r()-1)*l,T=D.t[Math.floor(a/200)+','+Math.floor(-b/200)],h=T?.mal&&pantaMal(T,a,b);if(h===undefined||h<-8.4)continue;const m=k*(h<-7?1.2:2)*(.8+r()*1.3);this.obiecte.push(['tufis',-(b-MA_.o[1]),a-MA_.o[0],r()*360,m,h-.1*m,['#55723c','#668046','#8f9a5a','#6f8a4a','#a59a5e','#7d9450'][r()*6|0]])}
    const CR=[[1086,-852],[1106,-836],[1160,-797],[1206,-765],[1246,-730],[1300,-662],[1336,-618]];for(let i=0;i<CR.length-1;i++){const [a,b]=[CR[i],CR[i+1]],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let d=0;d<l;d+=6.5){if(r()<.3)continue;const x=a[0]+(b[0]-a[0])*d/l+r()*5-1,q=a[1]+(b[1]-a[1])*d/l-r()*5+1;if(Math.abs((x-1237)*.7+(q+768)*-.7)<9&&q>-768)continue;this.pomi.push([r()<.65?1:r()<.85?3:4,-(q-MA_.o[1]),x-MA_.o[0],48+r()*34])}}
    for(let i=0;i<20;i++){const t=r()*2-1,l=r()*22;this.pomi.push([17,-(-479+t*42+l*.5-MA_.o[1]),1505+t*28-l-MA_.o[0]+20,58+r()*44])}// pâlcul de pini din aval
    // sălcii și ulmi pe creasta dinspre drum
    for(const [x,q,f,g] of[[1107,-838,1,60],[1111,-833,1,72],[1098,-846,4,70],[1101,-851,4,58],[1231,-757,4,62],[1226,-752,4,74],[1252,-742,4,80],[1212,-776,4,48],[1338,-632,4,84],[1331,-641,4,60],[1352,-618,17,70],[1360,-622,17,88],[1349,-626,17,76],[1000,-838,1,96],[1008,-846,1,84],[996,-846,1,90],[995,-818,1,114],[1355,-610,1,68],[1310,-655,1,74],[1270,-695,1,82],[1220,-745,1,72],[1170,-795,1,86],[1125,-830,1,70]])this.pomi.push([f,-(q-MA_.o[1]),x-MA_.o[0],g])},
  ziduri:[],anume({z}){const c=[.70,.66,.60],B=S.BETON;for(const [x,q] of[[1107.7,-846.3],[1137.9,-832.2],[1168,-807],[1201,-784],[1236,-757],[1268,-738]])for(const s of[-2,2]){const X=x+s*.85,Z_=q+s*.55;z.strung(X,Z_,[[.42,-.6],[.42,3.1],[.38,3.2],[.27,3.21],[.17,14.5],[0,14.52]],10,B,c);}
    for(const [x,q] of[[1107.7,-846.3],[1137.9,-832.2],[1168,-807],[1201,-784],[1236,-757],[1268,-738]])z.cutie(x,13.4,q,Math.atan2(-.55,.85),3.6,.09,.09,S.VOPSEA,[.35,.35,.34])}};
// ================================================ Dacia Eurocar Alexandria (b[198]): showroom cu perete cortină de sticlă, acoperiș curbat metalic,
// aripă Centru de Daune, hală service spate, totem DC, 3 catarge, tuia și mașini de expoziție
const DA_O=[1095.2,-367.1],DA_M=(x,z)=>[DA_O[1]-z,x-DA_O[0]];
// cadru local al showroom-ului: axa u = SE (fața spre Strada București / intrare), v = SW
const DA_U=[.7071,.7071],DA_V=[-.7071,.7071],DA_W=(a,b)=>[DA_O[0]+DA_U[0]*a+DA_V[0]*b,DA_O[1]+DA_U[1]*a+DA_V[1]*b];
const DA_S=(a,b)=>DA_M(...DA_W(a,b));
const buDacia={id:'bu_dacia',o:DA_O,az:0,inloc:[198],faraFirme:['Dacia Eurocar Service'],
  goleste:[
    // amprenta halei și showroom-ului + curtea din față (fără drumul de acces e[418] și e[416])
    [[1028,-387],[1046,-370],[1088,-358],[1106,-375],[1119,-415],[1087,-446],[1036,-395]].map(p=>DA_M(...p))
  ],
  sol:[
    {m:'beton',h:.055,c:'#c9c6be',p:[DA_S(-4,-2),DA_S(9,-2),DA_S(9,24),DA_S(-4,24)]},
    {m:'iarba',h:.06,p:[DA_S(1,-4.5),DA_S(5.2,-4.5),DA_S(5.2,-1.2),DA_S(1,-1.2)]}
  ],
  linii:[
    ...Array.from({length:6},(_,i)=>[...DA_S(4.6,-0.5+i*2.9),...DA_S(8.4,-0.5+i*2.9),.11,'#ebeae4',.062])
  ],
  garduri:[],
  pomi:[
    // tuia conice lângă showroom (poza_7972, poza_7973)
    [16,...DA_M(1089.5,-355.5),84],
    [16,...DA_M(1086.2,-358.8),94],
    [16,...DA_M(1082.8,-362.2),88],
    [16,...DA_M(1099.2,-369.5),76],
    [16,...DA_M(1095.8,-372.8),86],
    // salcia din spatele colțului stâng al showroom-ului
    [1,...DA_M(1078.5,-372.5),104]
  ],
  obiecte:[
    // mașini Dacia de expoziție în fața showroom-ului (cu fața spre drum, aliniate side-by-side)
    ['suvm',...DA_M(1083.8,-346.2),135,1,.06,'#b4aa8e'],
    ['suv',...DA_M(1086.8,-349.2),135,1,.06,'#ecece8'],
    ['clio',...DA_M(1089.8,-352.2),135,1,.06,'#52565a'],
    ['hatch',...DA_M(1094.2,-356.6),135,1,.06,'#bfc4c8'],
    ['logan',...DA_M(1097.2,-359.6),135,1,.06,'#ecece8'],
    ['sedan',...DA_M(1100.2,-362.6),135,1,.06,'#284a7a'],
    ['suv',...DA_M(1074.5,-355.2),135,1,.05,'#7a1e22'],
    ['clio',...DA_M(1077.5,-358.2),135,1,.05,'#d4d6d8'],
    ['hatch',...DA_M(1068.5,-359.5),135,1,.05,'#3f4448'],
    ['sedan',...DA_M(1071.5,-362.5),135,1,.05,'#b8bec2'],
    ['logan',...DA_M(1063.5,-364.2),135,1,.05,'#e8e9e5'],
    ['suvm',...DA_M(1066.5,-367.2),135,1,.05,'#4b5358']
  ],
  firme:[
    // fascia principală showroom: EUROCAR (stânga) + DACIA (dreapta)
    {pct:[DA_S(.6,22.4),DA_S(.6,10.2)],w:12.2,h:1.85,y:4.35,d:'dacia_eurocar'},
    {pct:[DA_S(.6,10.2),DA_S(.6,1.2)],w:9.0,h:1.85,y:4.35,d:'dacia_firma'},
    // aripa Centru de Daune
    {pct:[DA_M(1053.5,-371.0),DA_M(1065.5,-382.5)],w:16.5,h:1.1,y:4.1,d:'dacia_daune'},
    // totemul DC la intrarea laterală
    ...fete([{pct:[DA_M(1107.8,-364.6),DA_M(1109.0,-363.4)],w:1.65,h:4.8,y:.3,d:'dacia_totem',dublu:1}])
  ],
  ziduri:[],
  anume({z,det}){
    const an=Math.atan2(-DA_U[1],DA_U[0]);
    const anV=Math.atan2(-DA_V[1],DA_V[0]);
    const K=latura(DA_W(0,22.8),DA_W(0,.8)); // fața SE a showroom-ului (u_loc 0..22)
    // 1. Showroom pavilion: soclu, perete cortină de sticlă, montanți aluminiu, fascia albă și acoperiș curbat metalic
    const cxW=DA_W(-9.2,11.8);
    z.cutie(cxW[0],.12,cxW[1],an,9.4,.12,11.4,S.BETON,[.78,.77,.74]);
    // corpul interior retras în spatele geamului
    const ci=DA_W(-10.0,11.8);
    z.cutie(ci[0],2.25,ci[1],an,8.4,2.1,10.3,S.VOPSEA,[.14,.16,.18],{jos:1});
    // perete cortină de sticlă închisă pe fața SE
    K.pan(z,.4,21.6,.05,.18,4.35,S.VOPSEA,[.045,.075,.105],[.065,.105,.135]);
    // montanți verticali și traverse orizontale de aluminiu
    for(let u=.4;u<=21.61;u+=1.77)K.cut(det,u,2.26,.11,.045,2.12,.06,S.VOPSEA,[.68,.70,.72]);
    for(const y of[.22,1.65,2.95,4.32])K.cut(det,11,y,.11,10.6,.045,.06,S.VOPSEA,[.68,.70,.72]);
    // uși duble centrale din sticlă cu ramă albă
    K.cut(det,11,1.35,.15,1.25,1.15,.08,S.VOPSEA,[.80,.82,.82]);
    K.cut(det,11,1.35,.18,1.08,1.05,.05,S.VOPSEA,[.03,.05,.075]);
    K.cut(det,11,1.35,.21,.035,1.05,.03,S.VOPSEA,[.82,.84,.84]);
    // colțurile de sticlă pe laterale (NE și SW)
    for(const [p0,p1] of[[DA_W(0,.8),DA_W(-14,.8)],[DA_W(-14,22.8),DA_W(0,22.8)]]){
      const KL=latura(p0,p1);
      KL.pan(z,.3,KL.w-.3,.04,.18,4.35,S.VOPSEA,[.045,.075,.105],[.065,.105,.135]);
      for(let u=.3;u<=KL.w-.25;u+=2.2)KL.cut(det,u,2.26,.09,.045,2.12,.05,S.VOPSEA,[.68,.70,.72]);
      KL.cut(z,KL.w/2,5.25,.05,KL.w/2,.95,.2,S.TENCUIALA,[.90,.91,.89]);
    }
    // fascia principală deasupra sticlei
    const cf=DA_W(.1,11.8);
    z.cutie(cf[0],5.28,cf[1],an,.35,.95,11.3,S.TENCUIALA,[.92,.93,.91]);
    // acoperișul curbat metalic caracteristic Dacia Eurocar (ieșit 2.6m în față)
    const seg=12,arcY=t=>6.35+1.25*(1-t*t),pR=(a,b,y)=>{const q=DA_W(a,b);return new THREE.Vector3(q[0],y,q[1])};
    for(let i=0;i<seg;i++){
      const t0=-1+2*i/seg,t1=-1+2*(i+1)/seg,b0=11.8+t0*12.8,b1=11.8+t1*12.8,y0=arcY(t0),y1=arcY(t1);
      const A0=pR(2.7,b0,y0),A1=pR(2.7,b1,y1),B1=pR(-18.8,b1,y1),B0=pR(-18.8,b0,y0);
      z.quad(A0,A1,B1,B0,S.TABLA,[.92,.94,.95]);
      // intrados închis
      const d=.22;
      z.quad(pR(2.7,b1,y1-d),pR(2.7,b0,y0-d),pR(-18.8,b0,y0-d),pR(-18.8,b1,y1-d),S.VOPSEA,[.34,.36,.38]);
      // margine frontală metalică
      z.quad(pR(2.7,b0,y0-d),pR(2.7,b1,y1-d),A1,A0,S.TABLA,[.68,.70,.72]);
      // margine spate
      z.quad(B1,pR(-18.8,b1,y1-d),pR(-18.8,b0,y0-d),B0,S.TABLA,[.64,.66,.68]);
    }
    // 2. Aripa Centru de Daune (spre SW)
    const cd=[1054.5,-380.2];
    z.cutie(cd[0],2.7,cd[1],anV,11.5,2.7,7.5,S.TABLA,[.84,.86,.86],{sus:S.BITUM});
    const Kd=latura([1047.5,-372.0],[1066.5,-389.0]);
    Kd.pan(z,1.5,Kd.w-1.5,.08,2.2,3.4,S.VOPSEA,[.08,.11,.13],[.08,.11,.13]);
    for(const u of[3.2,8.5,13.8])Kd.cut(z,u,1.6,.09,1.8,1.55,.06,S.TABLA,[.55,.58,.60]);
    // 3. Hala service din spate (amprenta b[198] NV)
    const ch=[1090.5,-415.0];
    z.cutie(ch[0],3.7,ch[1],an,19.5,3.7,18.5,S.TABLA,[.82,.84,.85],{sus:S.BITUM});
    // 4. Totem DC (suport metalic închis, mutat lateral pe marginea aleii)
    z.cutie(1108.4,2.7,-364.0,an,.025,2.7,.85,S.VOPSEA,[.18,.20,.19]);
    // 5. Trei catarge argintii cu steaguri lângă accesul de service
    for(let i=0;i<3;i++){
      const fx=1079.5+i*2.8,fz=-360.8-i*2.6;
      z.strung(fx,fz,[[.06,0],[.035,8.5]],8,S.VOPSEA,[.84,.86,.88]);
      det.cutie(fx+.42,6.9,fz,an,.4,1.35,.015,S.VOPSEA,i===1?[.90,.91,.89]:[.22,.26,.24]);
    }
  }};

// ================================================ Parcarea de peste drum de Kaufland (t=-16..76, o=22..50)
// + Arcada curbată de la intrarea în Retail Park Kaufland (e[306]/e[302], t=76..101, o=-35.1)
const PK_A0=[1142.1,-369.3],PK_E=[.7015,-.7126];
const PK_W=(t,o)=>[PK_A0[0]+PK_E[0]*t+PK_E[1]*o,PK_A0[1]+PK_E[1]*t-PK_E[0]*o];
const PK_O=[1182,-409],PK_M=(x,z)=>[PK_O[1]-z,x-PK_O[0]],PK_T=(t,o)=>PK_M(...PK_W(t,o));
const pkBanda=(a,b,o0,o1)=>[PK_T(a,o0),PK_T(b,o0),PK_T(b,o1),PK_T(a,o1)];
const CAR_M=['logan','hatch','clio','suv','suvm','break_','sedan','coupe','matiz','furgon'];
const CAR_C=['#dcded9','#c4c8cc','#2f343a','#6d7378','#8e1e22','#1f3f6c','#181a1d','#b4a98f','#3d5d4c','#e8e6e0'];
const pkObj=[];
{const r=alea(4526);
  // 3 rânduri de mașini parcate (sigur în spatele drumului de serviciu e[446] de la o=17.2)
  for(const [rowO,ang] of[[22.6,135],[34.2,-45],[45.4,135]]){
    for(let t=-12;t<=62;t+=2.85){
      if(r()<.20)continue; // goluri firești
      const w=PK_W(t+(r()-.5)*.22,rowO+(r()-.5)*.25);
      const md=CAR_M[r()*CAR_M.length|0];
      const cc=CAR_C[r()*CAR_C.length|0];
      pkObj.push([md,...PK_M(...w),ang+(r()<.12?180:0)+(r()-.5)*4,1,.05,cc]);
    }
  }
  // la capătul de nord-est: camion alb, break roșu și dubă albă (poza_6741)
  pkObj.push(['camion',...PK_T(66.5,24.5),45,1,.05,'#ecece8']);
  pkObj.push(['break_',...PK_T(73.0,22.0),135,1,.05,'#b82220']);
  pkObj.push(['duba',...PK_T(72.0,32.5),-45,1,.05,'#eaeae6']);
}
const pkLinii=[];
for(const rowO of[22.6,34.2,45.4])for(let t=-13.5;t<=63;t+=2.85){
  pkLinii.push([...PK_T(t,rowO-2.3),...PK_T(t,rowO+2.3),.10,'#e8e6df',.058]);
}
const buParcare={id:'bu_parcare',o:PK_O,az:0,
  goleste:[pkBanda(-16,76,11.5,56)],
  sol:[
    // pista de biciclete între parapetul de pe București (o=7.5) și drumul e[446] (o=15.2)
    {m:'asfalt',h:.04,c:'#6e6e72',p:pkBanda(-14,74,11.8,13.8)},
    {m:'asfalt',h:.046,c:'#2e8b57',p:pkBanda(44,48,11.8,13.8)},
    // platforma mare de parcare de peste drum de Kaufland
    {m:'asfalt_vechi',h:.05,c:'#8e8a84',p:pkBanda(-16,76,19.6,53.5)}
  ],
  linii:pkLinii,
  garduri:[],
  pomi:[[4,...PK_T(24,10.5),72],[4,...PK_T(52,10.5),68]],
  obiecte:pkObj,
  firme:[
    // două panouri publicitare la marginea parcării (poza_6745, poza_6743)
    ...fete([{pct:[PK_T(20,10.2),PK_T(26,10.2)],w:6.0,h:3.0,y:3.2,d:'panou_summer',dublu:1}]),
    ...fete([{pct:[PK_T(38,10.2),PK_T(44,10.2)],w:6.0,h:3.0,y:3.2,d:'panou_digi',dublu:1}]),
    // panourile de pe arcada curbată de la intrarea în Retail Park Kaufland (poza_7317, poza_7332)
    {pct:[PK_T(76.6,-35.1),PK_T(100.4,-35.1)],w:23.8,h:1.25,y:5.05,d:'arc_kauf_in'},
    {pct:[PK_T(100.4,-35.1),PK_T(76.6,-35.1)],w:23.8,h:1.25,y:5.05,d:'arc_kauf_out'}
  ],
  ziduri:[],
  anume({z,det}){
    const an=Math.atan2(-PK_E[1],PK_E[0]);
    // stâlpii panourilor publicitare de la marginea parcării
    for(const t of[23,41]){
      const p=PK_W(t,10.2);
      z.cutie(p[0],2.1,p[1],an,.14,2.1,.14,S.VOPSEA,[.22,.23,.24]);
      z.cutie(p[0],4.7,p[1],an,3.05,1.55,.022,S.VOPSEA,[.25,.26,.28]);
    }
    // Arcada curbată de la intrarea în Retail Park Kaufland (peste e[306] la t=80.5 și e[302] la t=96.8)
    // Stâlpii stau la t=76.0 și t=101.0 (deschidere 25m, complet în afara benzilor carosabile)
    const oA=-35.1,tL=76.0,tR=101.0,tM=(tL+tR)/2,hw=(tR-tL)/2;
    for(const t of[tL,tR]){
      const p=PK_W(t,oA);
      z.cutie(p[0],2.35,p[1],an,.22,2.35,.22,S.VOPSEA,[.24,.26,.28]);
    }
    const seg=12,yArc=u=>4.65+1.15*(1-u*u);
    for(let i=0;i<seg;i++){
      const u0=-1+2*i/seg,u1=-1+2*(i+1)/seg,t0=tM+u0*hw,t1=tM+u1*hw,y0=yArc(u0),y1=yArc(u1);
      const p0=PK_W(t0,oA),p1=PK_W(t1,oA),tm=(t0+t1)/2,ym=(y0+y1)/2,pm=PK_W(tm,oA);
      z.cutie(pm[0],ym,pm[1],an,Math.hypot(p1[0]-p0[0],p1[1]-p0[1])/2+.05,.18,.18,S.VOPSEA,[.22,.24,.26]);
    }
    // două limitatoare de înălțime suspendate alb/roșu la y=3.2m (peste limita de 2.3m a robotului)
    for(const t of[80.5,96.8]){
      const p=PK_W(t,oA);
      det.cutie(p[0],3.25,p[1],an,2.1,.16,.05,S.VOPSEA,[.84,.16,.14]);
      for(const dx of[-1.2,0,1.2]){
        const ps=PK_W(t+dx,oA);
        det.cutie(ps[0],3.25,ps[1],an+.2,.28,.16,.06,S.VOPSEA,[.92,.92,.90]);
      }
      for(const dx of[-1.6,1.6]){
        const pt=PK_W(t+dx,oA);
        det.cutie(pt[0],4.3,pt[1],an,.025,.95,.025,S.VOPSEA,[.55,.57,.58]);
      }
    }
  }};

// ================================================ Panourile publicitare de lângă (990, -209) (poza_6457)
const BP_O=[990,-209],BP_M=(x,z)=>[BP_O[1]-z,x-BP_O[0]];
const buPanouri={id:'bu_panouri',o:BP_O,az:0,goleste:[],garduri:[],
  firme:[
    // panou albastru DIGI pe colțul NV (poza_6457)
    ...fete([{pct:[BP_M(976.5,-211.0),BP_M(972.3,-206.8)],w:5.9,h:2.9,y:3.3,d:'panou_digi',dublu:1}]),
    // panou alb pe colțul SE
    ...fete([{pct:[BP_M(1006.0,-204.5),BP_M(1010.2,-200.3)],w:5.9,h:2.9,y:3.3,d:'panou_summer',dublu:1}])
  ],
  ziduri:[],
  anume({z}){
    const an=Math.atan2(-1,1);
    for(const [x,q] of[[974.4,-208.9],[1008.1,-202.4]]){
      z.cutie(x,2.0,q,an,.18,2.0,.18,S.VOPSEA,[.22,.23,.25]);
      z.cutie(x,4.75,q,an,3.0,1.5,.022,S.VOPSEA,[.24,.25,.27]);
    }
  }};

export const bucuresti=[podArce,podFier,maluri,buDacia,buParcare,buPanouri];
