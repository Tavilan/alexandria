// Clădirea Finanțelor de pe strada Dunării, așa cum arată în 2026. Primăria și Prefectura sunt în scene/civic.js.
import * as THREE from 'three';import {S} from './materiale.js';import {Cadru} from './repere.js';import {aripa} from './repere_oras.js';
const V3=THREE.Vector3,PIA=[.88,.84,.76];
const semn=pts=>{let A=0;pts.forEach((p,i)=>{const q=pts[(i+1)%pts.length];A+=p[0]*q[1]-q[0]*p[1]});return A>0?1:-1};
// clădire pe conturul real: pereți cu același material pe toate laturile
function contur(z,pts,y0,y1,L,c,f,o={}){const P=semn(pts)>0?[...pts].reverse():pts;P.forEach((p,i)=>{const q=P[(i+1)%P.length];z.perete(p[0],p[1],q[0],q[1],y0,y1,L,c,f?[f[0],f[1],0,f[2]]:[0,0,0,0])});if(o.sus)z.plan([P],y1,o.sus,o.csus||c);return P}
const umflat=(pts,d)=>{const s=semn(pts),n=pts.length;return pts.map((p,i)=>{const a=pts[(i+n-1)%n],b=pts[(i+1)%n],u=[p[0]-a[0],p[1]-a[1]],v=[b[0]-p[0],b[1]-p[1]],lu=Math.hypot(...u),lv=Math.hypot(...v);const n1=[u[1]/lu*s,-u[0]/lu*s],n2=[v[1]/lv*s,-v[0]/lv*s],k=1+n1[0]*n2[0]+n1[1]*n2[1];return[p[0]+(n1[0]+n2[0])*d/k,p[1]+(n1[1]+n2[1])*d/k]})};
export function finante(z){ // travertin: turn la colț cu fereastră-grilă, aripi cu pilaștri
  const R=[[-51,66],[-74,91],[-69,96],[-72,100],[-68,103],[-63,104],[-39,77],[-9,104],[-2,98],[-8,92],[-4,88],[-29,64],[-31,66],[-36,63],[-37,59],[-40,56],[-46,56],[-48,60],[-48,64]],T=[1.12,1.08,1.0];
  const LUNGI=[[-51,66,-74,91],[-39,77,-63,104],[-9,104,-39,77],[-4,88,-29,64]],lung=(p,q)=>LUNGI.some(e=>e[0]===p[0]&&e[1]===p[1]&&e[2]===q[0]&&e[3]===q[1]||e[2]===p[0]&&e[3]===p[1]&&e[0]===q[0]&&e[1]===q[1]);{const Q=semn(R)>0?[...R].reverse():R;Q.forEach((p,i)=>{const q=Q[(i+1)%Q.length];lung(p,q)?aripa(z,z,p,q,15.4,T):z.perete(p[0],p[1],q[0],q[1],0,15.4,S.PIATRA,T,[8,4,0,.62])})}contur(z,umflat(R,.3),14.6,16.2,S.PIATRA,T,null,{sus:S.BITUM,csus:[.8,.8,.8]});
  const k=new Cadru(z,-42.5,63.5,-.757);k.cut(0,11.5,0,6,11.5,6,S.PIATRA,T);for(const [a,b,x,y] of[[-6.05,0,.08,2.2],[0,-6.05,2.2,.08],[6.05,0,.08,2.2],[0,6.05,2.2,.08]]){k.cut(a,11,b,x,8.5,y,S.VOPSEA,[.10,.09,.08]);for(let i=-3;i<=3;i++)k.cut(a*1.012+(x>1?i*.6:0),11,b*1.012+(y>1?i*.6:0),x>1?.07:.1,8.5,y>1?.07:.1,S.PIATRA,T);for(let h=3.4;h<19.5;h+=1.6)k.cut(a*1.01,h,b*1.01,x,.07,y,S.PIATRA,T)}
  for(const [a,b] of[[-5,-5],[5,-5],[5,5],[-5,5]])k.cut(a,24.6,b,1,1.6,1,S.PIATRA,T);k.cut(0,26.6,0,6,.5,6,S.PIATRA,T,{jos:1});}
