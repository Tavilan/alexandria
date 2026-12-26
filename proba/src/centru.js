// Clădirile publice de pe strada Dunării, așa cum arată în 2026: Primăria, Prefectura, Finanțele.
import * as THREE from 'three';import {S} from './materiale.js';import {Cadru} from './repere.js';
const V3=THREE.Vector3,PIA=[.88,.84,.76];
const semn=pts=>{let A=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];A+=p[0]*q[1]-q[0]*p[1]});return A>0?1:-1};
// clădire pe conturul real: pereți cu același material pe toate laturile
function contur(z,pts,y0,y1,L,c,f,o={}){const P=semn(pts)>0?[...pts].reverse():pts;P.forEach((p,i)=>{const q=P[(i+1)%P.length];z.perete(p[0],p[1],q[0],q[1],y0,y1,L,c,f?[f[0],f[1],0,f[2]]:[0,0,0,0])});if(o.sus)z.plan([P],y1,o.sus,o.csus||c);return P}
const umflat=(pts,d)=>{const s=semn(pts),n=pts.length;return pts.map((p,i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],lu=Math.hypot(...u),lv=Math.hypot(...v);const n1=[u[1]/lu*s,-u[0]/lu*s],n2=[v[1]/lv*s,-v[0]/lv*s],k=1+n1[0]*n2[0]+n1[1]*n2[1];return[p[0]+(n1[0]+n2[0])*d/k,p[1]+(n1[1]+n2[1])*d/k]})};
export const INTRARE=[-164.2,-107.5];
export function primaria(z){ // trei niveluri peste demisol: benzi albe, montanți turcoaz, streașină subțire
  const R=[[-139,-153],[-172,-115],[-147,-93],[-139,-102],[-150,-112],[-124,-141]],AL=[1.12,1.14,1.12];contur(z,R,0,12.6,S.TENCUIALA,[.42,.82,.77],[10,3,.35]);
  for(const [a,b] of[[1.02,2.38],[4.08,5.78],[7.48,9.18],[10.88,12.6]]){const Q=contur(z,umflat(R,.24),a,b,S.TENCUIALA,AL);z.plan([Q],b,S.TENCUIALA,AL)}
  contur(z,umflat(R,.3),0,1.02,S.PIATRA,[.8,.8,.78]);const F=umflat(R,1.5);contur(z,F,12.62,12.92,S.VOPSEA,[.24,.28,.29],null,{sus:S.BITUM,csus:[.8,.8,.8]});
  for(const t of THREE.ShapeUtils.triangulateShape(F.map(p=>new THREE.Vector2(...p)),[])){const [a,b,c]=t.map(i=>new V3(F[i][0],12.62,F[i][1])),n=new V3().subVectors(b,a).cross(new V3().subVectors(c,a)).y,q=n<0?[a,b,c]:[a,c,b];z.tri(...q,S.TENCUIALA,[.8,.82,.82],...q.map(p=>[p.x,p.z]))}
  // intrarea: scară lată albă, copertină, uși de sticlă, catarge cu steaguri
  const W=[1.15,1.13,1.08],k=new Cadru(z,...INTRARE,Math.atan2(-.75,-.66));for(let i=0;i<5;i++)k.cut(3.3-i*.35,.08+i*.07,0,.4,.08+i*.07,5,S.TENCUIALA,W);k.cut(1.3,.4,0,1.5,.4,5,S.DALE,W);k.cut(1.9,4.05,0,2.1,.17,5.2,S.TENCUIALA,W,{jos:1});for(const b of[-4.6,4.6])k.cut(3.6,2.05,b,.12,1.95,.12,S.TENCUIALA,W);
  k.cut(.3,2.35,0,.12,1.55,3.6,S.TENCUIALA,W);for(const b of[-1.7,1.7]){k.cut(.42,2.1,b,.05,1.25,1.3,S.VOPSEA,[.07,.09,.1]);for(const q of[-1.28,0,1.28])k.cut(.47,2.1,b+q,.03,1.25,.045,S.VOPSEA,[.9,.9,.9]);for(const h of[.88,3.33])k.cut(.47,h,b,.03,.045,1.3,S.VOPSEA,[.9,.9,.9]);for(const q of[-.14,.14])k.cut(.52,1.95,b+q,.03,.3,.02,S.VOPSEA,[.6,.6,.6])}
  const RO=[[.05,.14,.75],[1.6,1.1,.04],[1.15,.05,.08]],EU=[[.04,.13,.7],[.04,.13,.7],[.04,.13,.7]];
  const steag=(a,b,h,c,m=1)=>{k.strung(a,b,[[.055,0],[.035,h],[.07,h+.02],[0,h+.12]],8,S.VOPSEA,[.92,.92,.92]);for(let i=0;i<6;i++){const w=.27*m,f=t=>Math.sin(t*1.25+b)*.13*m*Math.min(1,t/2),A=k.P(a+f(i),h-1.15*m-.05*i,b+.05+i*w),B=k.P(a+f(i+1),h-1.15*m-.05*(i+1),b+.05+(i+1)*w),up=new V3(0,1.1*m,0),A2=A.clone().add(up),B2=B.clone().add(up);z.quad(A,B,B2,A2,S.TENCUIALA,c[i/2|0]);z.quad(B,A,A2,B2,S.TENCUIALA,c[i/2|0])}};
  for(let i=0;i<8;i++)steag(9.4,i*2.4-19.5,7.4,i%2?EU:RO);{const p=k.P(2.6,0,0);z.strung(p.x,p.z,[[.04,4.2],[.03,6.4],[0,6.5]],8,S.VOPSEA,[.92,.92,.92]);for(let i=0;i<3;i++){const A=k.P(2.6+.05*i,5.3,.04+i*.42),B=k.P(2.65+.05*i,5.25,.04+(i+1)*.42),u=new V3(0,.95,0),A2=A.clone().add(u),B2=B.clone().add(u);z.quad(A,B,B2,A2,S.TENCUIALA,RO[i]);z.quad(B,A,A2,B2,S.TENCUIALA,RO[i])}}}
export function prefectura(z){ // bloc compact: ultimul etaj iese în consolă, ca o ladă pe un soclu mai mic
  const T=[1.06,1.02,.94],k=new Cadru(z,-120,54.2,-.757);k.cut(0,.8,0,12.6,.8,12.3,S.PIATRA,[.62,.6,.56]);k.cut(0,5.2,0,12.2,4.4,11.9,S.PIATRA,T,{f:[4,2,0,.62]});for(let i=0;i<7;i++)for(const s of[-1,1]){k.cut(-12.2+i*4.07,5.1,s*12,.3,3.6,.25,S.PIATRA,T);k.cut(s*12.3,5.1,-11.9+i*3.97,.25,3.6,.3,S.PIATRA,T)}
  k.cut(0,11.3,0,14.4,1.9,14,S.PIATRA,T,{f:[8,1,0,.4],jos:1});k.cut(0,13.9,0,14.8,.75,14.4,S.TENCUIALA,[1.12,1.11,1.07],{jos:1});k.cut(-12.9,3.9,0,2.2,.18,4,S.TENCUIALA,[1.1,1.1,1.06],{jos:1});for(let i=0;i<5;i++)k.cut(-13.2-i*.35,.62-i*.14,0,.9,.62-i*.14,4,S.PIATRA,PIA)}
export function finante(z){ // travertin: turn la colț cu fereastră-grilă, aripi cu pilaștri
  const R=[[-51,66],[-74,91],[-69,96],[-72,100],[-68,103],[-63,104],[-39,77],[-9,104],[-2,98],[-8,92],[-4,88],[-29,64],[-31,66],[-36,63],[-37,59],[-40,56],[-46,56],[-48,60],[-48,64]],T=[.86,.84,.79];
  contur(z,umflat(R,.25),0,1,S.PIATRA,[.6,.58,.55]);contur(z,R,0,15.4,S.PIATRA,T,[8,4,.62]);contur(z,umflat(R,.3),14.6,16.2,S.PIATRA,T,null,{sus:S.BITUM,csus:[.8,.8,.8]});
  const k=new Cadru(z,-42.5,63.5,-.757);k.cut(0,11.5,0,6,11.5,6,S.PIATRA,T);for(const [a,b,x,y] of[[-6.05,0,.08,2.2],[0,-6.05,2.2,.08],[6.05,0,.08,2.2],[0,6.05,2.2,.08]]){k.cut(a,11,b,x,8.5,y,S.VOPSEA,[.10,.09,.08]);for(let i=-3;i<=3;i++)k.cut(a*1.012+(x>1?i*.6:0),11,b*1.012+(y>1?i*.6:0),x>1?.07:.1,8.5,y>1?.07:.1,S.PIATRA,T);for(let h=3.4;h<19.5;h+=1.6)k.cut(a*1.01,h,b*1.01,x,.07,y,S.PIATRA,T)}
  for(const [a,b] of[[-5,-5],[5,-5],[5,5],[-5,5]])k.cut(a,24.6,b,1,1.6,1,S.PIATRA,T);k.cut(0,26.6,0,6,.5,6,S.PIATRA,T,{jos:1});
  for(const e of[[-51,66,-74,91],[-39,77,-63,104],[-9,104,-39,77],[-4,88,-29,64]]){const w=Math.hypot(e[2]-e[0],e[3]-e[1]);for(let i=1;i<9;i++){const t=i/9;z.cutie(e[0]+(e[2]-e[0])*t,8,e[1]+(e[3]-e[1])*t,Math.atan2(-(e[3]-e[1]),e[2]-e[0]),.3,7,.45,S.PIATRA,[.95,.93,.88])}}}
