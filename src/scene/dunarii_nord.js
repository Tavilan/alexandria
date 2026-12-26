// Strada Dunării dinspre Roșiori, după fotografii: locul de joacă, panourile de reclamă, chioșcul roșu și pergola de la scara blocului.
// t = de-a lungul străzii spre centru, d = de la ax spre nord-est.
import {S} from '../materiale.js';import '../desene_dunarii.js';
const V=S.VOPSEA,O=[-600,-490],A0=[-500,-382],E=[.745,.666],W=(t,d)=>[A0[0]+E[0]*t+E[1]*d,A0[1]+E[1]*t-E[0]*d],T=(t,d)=>{const p=W(t,d);return[O[1]-p[1],p[0]-O[0]]},AN=Math.atan2(-E[1],E[0]);
const drept=(t,d,a,b)=>[T(t-a,d-b),T(t+a,d-b),T(t+a,d+b),T(t-a,d+b)],JOC=[-138.5,19];
// panourile: [t, d, unghiul față de ax]
const PAN=[[36.3,18,-.32],[36,-13,.35]],capete=([t,d,u],l)=>{const c=Math.cos(u)*l/2,s=Math.sin(u)*l/2;return[T(t-c,d-s),T(t+c,d+s)]};
export const dunariiNord={id:'dunarii_nord',o:O,az:0,goleste:[drept(...JOC,5.2,4),drept(36.3,15,3.2,4.2),drept(36,-13,3.4,3.4),drept(55,-20.5,11.5,2.2),drept(45,15,1.6,1.6)],
  sol:[{m:'beton',h:.14,c:'#6b4540',p:drept(...JOC,5,3.8)}],
  garduri:[{t:'nimic',p:[...drept(45,15,1.15,1),T(43.85,14)]}],
  firme:[...PAN.flatMap((p,i)=>[-1,1].map(s=>{const q=capete([p[0]-Math.sin(p[2])*.075*s,p[1]+Math.cos(p[2])*.075*s,p[2]],4);return{pct:s>0?q.reverse():q,w:4,h:3,y:2.75,d:i?'reclama_dun':'panou_alb'}})),
    {pct:[T(54.4,-20.42),T(44.8,-20.42)],w:9.6,h:1,y:3.0,d:'dona'},{pct:[T(44.72,-20.5),T(44.72,-24.5)],w:4,h:1,y:3.0,d:'dona'},{pct:[T(65.5,-20.42),T(55,-20.42)],w:10.5,h:.8,y:3.1,d:'agentie'}],
  anume({z,det}){const c=(q,t,y,d,ht,hy,hd,L,k,u=0)=>{const p=W(t,d);q.cutie(p[0],y,p[1],AN+u,ht,hy,hd,L,k)};
    for(const [t,d,u] of PAN){c(z,t,1.35,d,.35,1.35,.28,S.BETON,[.9,.89,.86],u);c(z,t,4.25,d,2.12,1.62,.05,V,[.62,.63,.62],u)}
    // farmacia Dona din colțul blocului și agenția neagră de lângă ea
    c(z,49.6,1.95,-22.4,4.85,1.95,1.9,S.TENCUIALA,[.42,.44,.46]);c(z,60.2,2,-22.4,5.6,2,1.9,S.TABLA,[.045,.045,.05]);for(let i=0;i<5;i++){c(z,45.9+i*1.85,1.65,-20.46,.84,1.15,.03,V,[.07,.11,.12]);c(det,45.9+i*1.85+.92,1.65,-20.42,.04,1.2,.03,V,[.5,.52,.54])}c(det,48,.55,-19.2,3,.03,.03,V,[.12,.12,.13]);c(det,48,.95,-19.2,3,.03,.03,V,[.12,.12,.13]);
    for(const [t,k] of[[56.8,[.80,.52,.02]],[59.6,[.55,.03,.03]],[62.4,[.80,.52,.02]],[64.6,[.05,.05,.06]]])c(z,t,1.7,-20.46,1.05,1.2,.03,V,k);
    // chioșcul cu oblon
    c(z,45,1.3,15,1.1,1.3,1,V,[.30,.04,.04]);c(z,45,2.72,15,1.3,.16,1.25,V,[.42,.05,.05]);c(det,45,1.35,13.98,.92,.95,.03,S.TABLA,[.55,.55,.56]);for(let i=0;i<9;i++)c(det,45,.5+i*.2,13.94,.9,.012,.012,V,[.2,.2,.21]);
    // trenulețul de joacă: roți, cazan galben, cabină cu acoperiș, tobogan
    {const [t,d]=JOC,R=[.62,.06,.05],G=[.85,.55,.03],VE=[.12,.45,.10],AL=[.05,.16,.55];c(z,t-.4,.75,d,1.9,.1,.55,V,R);for(const x of[-1.8,-.8,.3,1.3])for(const s of[-1,1]){const p=W(t+x,d+s*.62);det.cutie(p[0],.42,p[1],AN,.30,.30,.05,V,G);det.cutie(p[0],.42,p[1],AN,.38,.16,.05,V,G);det.cutie(p[0],.42,p[1],AN,.16,.38,.05,V,G);det.cutie(p[0],.42,p[1],AN,.1,.1,.07,V,R)}
      for(const [a,b] of[[.5,.22],[.38,.38],[.22,.5]])c(z,t-1.3,1.4,d,1,a,b,V,G);c(z,t-2.35,1.4,d,.06,.56,.56,V,R);c(z,t-1.9,2.15,d,.12,.3,.12,V,VE);for(const x of[.1,1.5])for(const s of[-1,1])c(z,t+x,1.6,d+s*.6,.05,1.6,.05,V,VE);c(z,t+.8,1.25,d,.75,.06,.62,V,AL);c(z,t+.8,3.2,d,.95,.07,.8,V,VE);for(const s of[-1,1])c(z,t+.8,1.75,d+s*.6,.7,.4,.03,V,s>0?R:G);
      for(let i=0;i<8;i++){const f=i/7;c(z,t+1.6+f*2,1.25-f*1.05,d,.17,.04,.3,V,R);for(const s of[-1,1])c(det,t+1.6+f*2,1.4-f*1.05,d+s*.3,.17,.11,.02,V,AL)}
      for(const [x,y] of[[-3.6,2.4],[3.9,-2.3]]){c(z,t+x,.5,d+y,.05,.5,.05,V,AL);c(z,t+x,.85,d+y,.55,.09,.14,V,y>0?R:G);c(det,t+x-.4,1.1,d+y,.1,.16,.12,V,VE)}
      for(const [a,b,e,f] of[[-5,-3.8,5,-3.8],[-5,-3.8,-5,3.8],[5,-3.8,5,3.8]]){const l=Math.hypot(e-a,f-b),n=Math.round(l/2);for(let i=0;i<=n;i++)c(z,t+a+(e-a)*i/n,.6,d+b+(f-b)*i/n,.035,.6,.035,V,[.8,.8,.78]);for(const y of[.35,.75,1.1])c(det,t+(a+e)/2,y,d+(b+f)/2,a===e?.012:l/2,.012,a===e?l/2:.012,V,[.5,.52,.51])}}
    // pergola de lemn de la intrare
    {const t=-324.3,L=[.20,.07,.04];for(const s of[-1,1])for(const d of[14,16.4]){c(z,t+s*1.35,1.25,d,.07,1.25,.07,S.VOPSEA,L);c(det,t+s*1.05,2.25,d,.32,.05,.05,V,L,s*.0)}for(const s of[-1,1]){c(z,t+s*1.35,2.5,15.2,.07,.08,1.6,V,L);for(const y of[.5,.9,1.3])c(det,t+s*1.35,y,15.2,.03,.03,1.2,V,L)}for(let i=0;i<8;i++)c(det,t,2.63,13.8+i*.4,1.75,.05,.04,V,L)}}};
