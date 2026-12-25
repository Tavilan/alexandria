// Reperele orașului, modelate după fotografii reale.
import * as THREE from 'three';import {S} from './materiale.js';import {Zidar,turla,cruce,patruApe,CUL} from './oras.js';
import {clopotnite} from './biserici.js';import {primaria,prefectura,finante} from './centru.js';
const V3=THREE.Vector3;
const ALB=[.97,.93,.82],ALBA=[.46,.55,.66],PIA=[.88,.84,.76];
// cadru local: a = în lungul axei, h = sus, b = lateral (dreapta, privind în lungul axei)
export class Cadru{constructor(z,x,zz,ang){Object.assign(this,{z,x,zz,ang});this.C=Math.cos(ang);this.s=Math.sin(ang)}
  P(a,h,b){return new V3(this.x+a*this.C+b*this.s,h,this.zz-a*this.s+b*this.C)}
  cut(a,h,b,ha,hh,hb,L,c,o){const p=this.P(a,h,b);this.z.cutie(p.x,p.y,p.z,this.ang,ha,hh,hb,L,c,o)}
  strung(a,b,pr,n,L,c,o={}){const p=this.P(a,0,b);this.z.strung(p.x,p.z,pr,n,L,c,{...o,a0:(o.a0||0)+this.ang})}
  // placă extrudată în planul lateral b–h (fațadă perpendiculară pe axă), la poziția a, cu grosime spre +a
  fatada(sh,a,gros,L,c,rot=0){const g=new THREE.ExtrudeGeometry(sh,{depth:gros,bevelEnabled:false,curveSegments:14}).toNonIndexed(),p=g.attributes.position;const q=i=>{const u=p.getX(i),h=p.getY(i),d=p.getZ(i);return rot?this.P(a+u,h,rot*d+rot*this._b):this.P(a+gros-d,h,u)};const uv=i=>[p.getX(i)+p.getZ(i),p.getY(i)];
    for(let i=0;i<p.count;i+=3){const o=rot<0?[i,i+2,i+1]:[i,i+1,i+2];const k=o.map(q);const w=o.map(uv);this.z.tri(k[0],k[1],k[2],L,c,w[0],w[1],w[2])}}
  lateral(sh,a,b,gros,L,c,semn){this._b=Math.abs(b)-gros;this.fatada(sh,a,gros,L,c,semn)}}
const arce=(w,h,n,lat,nas,o={})=>{const s=new THREE.Shape([[-w/2,o.y0||0],[w/2,o.y0||0],[w/2,h],[-w/2,h]].map(p=>new THREE.Vector2(...p)));const pas=w/n;for(let i=0;i<n;i++){const c=-w/2+(i+.5)*pas,r=lat/2,p=new THREE.Path();const b=(o.y0||0)+(o.prag??.02);p.moveTo(c-r,b);p.lineTo(c+r,b);p.lineTo(c+r,nas);if(o.tri){for(let k=0;k<3;k++){const a0=c+r-k*2*r/3;p.absarc(a0-r/3,nas+(k===1?r*.55:0),r/3,0,Math.PI,false)}}else p.absarc(c,nas,r,0,Math.PI,false);p.lineTo(c-r,b);s.holes.push(p)}return s};
function banda(k,a0,a1,h,b,semn,c,pas=.55){const n=Math.round((a1-a0)/pas);for(let i=0;i<n;i++)k.cut(a0+(i+.5)*(a1-a0)/n,h,b+semn*.1,pas*.27,.2,.1,S.TENCUIALA,c,{farasus:0})}
function catedrala(z){const k=new Cadru(z,65.6,197.9,.077);
  // soclu și trepte
  k.cut(19,.35,0,20.2,.35,9.3,S.PIATRA,PIA);for(let i=0;i<4;i++)k.cut(-1.6+i*.35,.09+i*.09,0,.4,.09+i*.09,5.5,S.PIATRA,PIA);
  // pridvorul: trei arcade trilobate pe coloane
  k.fatada(arce(15.6,8.6,3,3.7,4.9,{y0:.7,tri:1}),0,.9,S.TENCUIALA,ALB);for(const s of[-1,1]){k.lateral((()=>{const q=arce(4.6,8.6,1,3,4.9,{y0:.7});return q})(),2.4,7.8,.7,S.TENCUIALA,ALB,s)}
  for(const b of[-7.4,-2.55,2.55,7.4])k.strung(.1,b,[[.62,.7],[.62,1.2],[.42,1.35],[.4,4.3],[.48,4.45],[.66,4.95],[.7,5.1]],16,S.TENCUIALA,[.92,.84,.68]);
  k.cut(5.3,4.9,0,.25,4.2,7.6,S.TENCUIALA,[.55,.42,.28]);k.cut(4.98,3,0,.08,2.3,1.25,S.VOPSEA,[.42,.24,.13]);for(const b of[-5,5])k.cut(5,3.6,b,.05,2.1,1.1,S.TENCUIALA,[.32,.36,.46]);
  k.cut(2.6,8.7,0,3,.12,7.9,S.TENCUIALA,ALB);
  // friza cu ornamente albastre-cenușii
  k.cut(2.6,10.2,0,2.75,1.5,7.75,S.TENCUIALA,ALB);for(const [h,c,p] of[[9.15,ALBA,.62],[9.9,ALBA,.5],[10.75,[.7,.72,.72],.62]]){for(let i=0,n=Math.round(15.4/p);i<n;i++)k.cut(-.2,h,-7.7+(i+.5)*15.4/n,.1,.22,p*.3,S.TENCUIALA,c);for(const s of[-1,1])banda(k,0,5.2,h,s*7.75,s,c,p)}
  k.cut(2.6,11.75,0,3.15,.14,8.2,S.TENCUIALA,ALBA);k.cut(2.6,12.05,0,3.4,.17,8.5,S.TENCUIALA,[.8,.8,.78]);
  // cele două turnuri de fațadă, cu ferestre gemene în arc
  for(const s of[-1,1]){const b=s*4.95,a=2.9;k.cut(a,16.6,b,2.75,4.4,2.75,S.TENCUIALA,ALB,{farasus:1});
    for(const [da,db,hx,hz] of[[-2.8,0,.05,1.6],[2.8,0,.05,1.6],[0,2.8,1.6,.05],[0,-2.8,1.6,.05]]){k.cut(a+da,16.7,b+db,hx+.0,2.2,hz,S.TENCUIALA,ALBA);for(const q of[-.62,.62]){const la=hx>1?q:0,lb=hz>1?q:0;const n=Math.sign(da+db);const oa=da?n*.06:0,ob=db?n*.06:0;k.cut(a+da+la+oa,16.4,b+db+lb+ob,hx>1?.42:.03,1.55,hz>1?.42:.03,S.VOPSEA,[.3,.1,.09]);k.strung(a+da+la+oa*.4,b+db+lb+ob*.4,[[.44,17.9],[.42,18.15],[.2,18.42],[0,18.5]],12,S.VOPSEA,[.3,.1,.09])}
      for(let i=0;i<7;i++){const t=-2.2+i*.733;k.cut(a+da+(hx>1?t:0),20.1,b+db+(hz>1?t:0),hx>1?.2:.1,.35,hz>1?.2:.1,S.TENCUIALA,ALBA)}}
    k.cut(a,21.05,b,3.05,.12,3.05,S.TENCUIALA,ALBA);k.cut(a,21.35,b,3.35,.18,3.35,S.TABLA,[.75,.7,.62]);
    const p=k.P(a,0,b);patruApe(z,{cx:p.x,cz:p.z,hx:3.1,hz:3.1,ang:k.ang},21.6,1.1,S.TABLA,[.95,1,1.05],.35);turla(z,p.x,p.z,22.3,1.35,2.6,ALB,{ang:k.ang+1.57})}
  k.cut(3.6,14.4,0,1.6,2.3,2.3,S.TENCUIALA,ALB);k.fatada(arce(4.4,16.8,3,.95,15.2,{y0:12.4,prag:.9}),1.85,.35,S.TENCUIALA,ALB);k.cut(3.4,17,0,1.9,.15,2.4,S.TENCUIALA,ALBA);
  // nava, transeptul, altarul
  const nav=(a,ha,hb,h)=>{k.cut(a,h/2+.4,0,ha,h/2-.3,hb,S.TENCUIALA,ALB,{fete:[[7,1,0,.45],0,[7,1,0,.45],0],farasus:1});for(const s of[-1,1]){for(const hh of[h-.7,h-1.7])banda(k,a-ha,a+ha,hh,s*hb,s,ALBA,.6);k.cut(a,h-1.2,s*(hb+.06),ha,.06,.12,S.TENCUIALA,ALBA)}k.cut(a,h+.2,0,ha+.45,.16,hb+.5,S.TENCUIALA,ALBA);const p=k.P(a,0,0);return p};
  nav(10.5,5.4,6.6,12.2);nav(20,5.2,8.6,13.2);nav(28.6,4.2,6.6,12.2);const pr=k.P(18.5,0,0);patruApe(z,{cx:pr.x,cz:pr.z,hx:15.2,hz:6.7,ang:k.ang},12.5,2.8,S.TABLA,[1,1.05,1.1],.3);{const p=k.P(20,0,0);patruApe(z,{cx:p.x,cz:p.z,hx:8.8,hz:5.3,ang:k.ang+Math.PI/2},13.5,2.4,S.TABLA,[1,1.05,1.1],.3)}
  const ab=(a,b,r,h)=>{k.strung(a,b,[[r,.6],[r,h]],16,S.TENCUIALA,ALB,{fatetat:1,f:[7,1,0,.45]});k.strung(a,b,[[r+.1,h-1.6],[r+.1,h-1.2]],16,S.TENCUIALA,ALBA);k.strung(a,b,[[r+.4,h],[r+.4,h+.3],[r*.55,h+1.7],[0,h+2.3]],16,S.TABLA,[1,1.05,1.1])};
  ab(33.2,0,5.4,11);ab(20,8.4,4,11.4);ab(20,-8.4,4,11.4);
  // turla Pantocratorului
  k.cut(20,16.2,0,5.4,1.7,5.4,S.TENCUIALA,ALB);k.cut(20,17.9,0,5.7,.16,5.7,S.TENCUIALA,ALBA);const c=k.P(20,0,0);z.strung(c.x,c.z,[[5.3,18],[5,19.2],[4.7,19.2]],8,S.TENCUIALA,ALB,{a0:Math.PI/8+k.ang});
  turla(z,c.x,c.z,19,4.5,11.2,ALB,{ang:k.ang+1.57,bulb:.78});for(let i=0;i<8;i++){const a=i/8*6.283+k.ang;for(let j=0;j<5;j++){const t=(j-2)*.62;const x=c.x+Math.cos(a)*4.25-Math.sin(a)*t,zz=c.z-Math.sin(a)*4.25-Math.cos(a)*t;z.cutie(x,29.3,zz,a,.09,.3,.17,S.TENCUIALA,ALBA)}
    const b=a+Math.PI/8;z.strung(c.x+Math.cos(b)*4.55,c.z-Math.sin(b)*4.55,[[.24,20],[.2,20.4],[.2,27.8],[.3,28.3]],8,S.PIATRA,PIA)}
  for(const [a,b] of[[12.5,3.6],[12.5,-3.6]]){const p=k.P(a,0,b);turla(z,p.x,p.z,13.6,1.25,3.6,ALB,{ang:k.ang+1.57})}
}
function gara(z,det,oras){const k=new Cadru(z,-332,543.6,.85);// clădire de cărămidă, un etaj, ferestre în arc, acoperiș în patru ape
  const c=[1.12,.95,.9],W=[1.15,1.14,1.1];k.cut(0,.45,0,9.45,.45,7.2,S.PIATRA,W);k.cut(0,4.5,0,9.2,4.1,7,S.CARAMIDA,c,{f:[4,2,0,.3],farasus:1});for(const a of[-7.4,7.4])k.cut(a,4.5,0,1.86,4.1,7.12,S.CARAMIDA,c,{f:[7,2,0,.3],farasus:1});k.cut(0,4.55,0,9.33,.1,7.2,S.PIATRA,W);k.cut(0,8.5,0,9.4,.14,7.22,S.PIATRA,W);
  // colțurile albe de piatră de la ferestre, burlanele, ușa mare spre oraș și coșurile
  for(const b of[-7.06,7.06])for(let i=-1;i<2;i++){const a=i*3.68;for(const y of b<0&&!i?[7.5]:[4,7.5])for(const e of[-.93,.93])k.cut(a+e,y,b,.17,.2,.07,S.PIATRA,W)}for(const a of[-9.3,9.3])for(const b of[-7.2,7.2])k.cut(a,4.3,b,.06,4.2,.06,S.VOPSEA,[.5,.5,.5]);
  k.cut(0,2,-7.1,1.35,1.75,.16,S.PIATRA,W);for(const e of[-.56,.56]){k.cut(e,1.75,-7.28,.52,1.45,.05,S.VOPSEA,[.95,.95,.93]);k.cut(e,2.3,-7.34,.36,.7,.02,S.VOPSEA,[.05,.06,.07])}for(let i=0;i<3;i++)k.cut(0,.12+i*.14,-8.2+i*.32,2,.12+i*.14,.3,S.PIATRA,W);
  const p=k.P(0,0,0);patruApe(z,{cx:p.x,cz:p.z,hx:9.2,hz:7,ang:k.ang},8.6,2.3,S.TABLA,[.45,.42,.4],.8);for(const [a,b] of[[-6,-3],[-6,3],[-1.5,-2.4],[2,2.4],[6,-3],[6,3]])k.cut(a,10.1,b,.32,1.1,.32,S.CARAMIDA,c);
  // peronul stă între clădire și linie, paralel cu șinele, cu copertina de beton pe stâlpi de cărămidă
  k.cut(-11.4,.16,17,1.75,.16,42,S.DALE,[1,1,1]);k.cut(-13.1,.17,17,.12,.17,42,S.BETON,[1.1,1.1,1.05]);k.cut(-11,3.7,5,2.2,.2,14,S.BETON,[.62,.6,.57],{jos:1});k.cut(-13.22,3.72,5,.05,.24,14.05,S.VOPSEA,[.86,.86,.83]);
  for(let i=0;i<6;i++)k.cut(-12,1.8,-7.5+i*5,.26,1.8,.26,S.CARAMIDA,c);for(const b of[22,31,40,49]){k.cut(-10.4,.62,b,.22,.04,.9,S.VOPSEA,[.32,.18,.1]);for(const e of[-.7,.7])k.cut(-10.4,.45,b+e,.18,.15,.05,S.VOPSEA,[.12,.12,.12])}
  // vagoanele de marfă uitate pe linia a doua
  for(let i=0;i<4;i++){const b=-34+i*13.6,a=-26.55+(b-4)*-.013,r=[[.30,.13,.08],[.24,.12,.09],[.34,.17,.09],[.2,.16,.13]][i];k.cut(a,1.12,b,1.35,.13,6.2,S.TABLA,[.13,.1,.09],{jos:1});for(const e of[-4.4,4.4]){k.cut(a,.8,b+e,.95,.2,1.35,S.VOPSEA,[.07,.06,.06],{jos:1});for(const f of[-.85,.85])for(const g of[-.78,.78])k.cut(a+g,.66,b+e+f,.05,.42,.42,S.VOPSEA,[.16,.12,.1])}
    const h=i===2?.75:1.3;k.cut(a,1.25+h,b,1.38,h,6.1,S.TABLA,r.map(v=>v*1.5));for(let j=-5;j<=5;j++)for(const g of[-1.4,1.4])k.cut(a+g,1.25+h,b+j*1.2,.04,h,.05,S.VOPSEA,r);if(i!==2){k.cut(a,1.25+2*h+.1,b,1.2,.1,6.15,S.TABLA,[.3,.27,.25]);for(const g of[-1.44,1.44])k.cut(a+g,2.45,b,.03,1.1,1.1,S.TABLA,r.map(v=>v*1.15))}for(const e of[-6.45,6.45])for(const g of[-.8,.8])k.cut(a+g,1.15,b+e,.16,.16,.25,S.VOPSEA,[.1,.09,.09]);
    const q=(x,y)=>{const p=k.P(x,0,y);return[p.x,p.z]};for(const [u,v] of[[[-1.4,-6.2],[1.4,-6.2]],[[1.4,-6.2],[1.4,6.2]],[[1.4,6.2],[-1.4,6.2]],[[-1.4,6.2],[-1.4,-6.2]]])oras.mu(q(a+u[0],b+u[1]),q(a+v[0],b+v[1]))}}
function casaMarin(z){const k=new Cadru(z,3.8,102.3,-.82);const c=[.98,.80,.70];k.cut(0,.5,0,8.2,.5,8,S.PIATRA,[.6,.58,.55]);k.cut(0,3,0,8,2.3,7.8,S.TENCUIALA,c,{f:[7,1,0,.55],farasus:1});const p=k.P(0,0,0);patruApe(z,{cx:p.x,cz:p.z,hx:8,hz:7.8,ang:k.ang},5.4,6.6,S.TIGLA2,[1.05,.52,.42],1.1);
  k.fatada(arce(5.4,5.1,3,1.35,3.1,{y0:.9}),-8.7,.4,S.TENCUIALA,c);k.strung(-7.6,0,[[3.3,5.2],[3.2,5.6],[1.4,8.2],[.2,10.6],[.05,12.4],[0,12.5]],20,S.TIGLA2,[1.05,.52,.42]);k.strung(-7.6,0,[[.1,12.2],[.12,12.6],[.03,13.3]],8,S.VOPSEA,[.7,.7,.7]);for(let i=0;i<3;i++)k.cut(-9.4-i*.35,.35-i*.12,0,.3,.35-i*.12,2.2,S.PIATRA,PIA)}
function sfApostoli(z){const k=new Cadru(z,-158.5,-303.8,.47);const c=[1.0,.86,.56];k.cut(0,5.4,0,11,5,5.4,S.TENCUIALA,c,{f:[7,1,0,.3],farasus:1});k.cut(0,10.5,0,11.4,.2,5.8,S.TENCUIALA,ALB);const p=k.P(0,0,0);patruApe(z,{cx:p.x,cz:p.z,hx:11,hz:5.4,ang:k.ang},10.7,2.4,S.TABLA,[1.1,1.15,1.2],.4);for(const [a,b,r,h] of[[9,3.6,1.5,4.4],[9,-3.6,1.5,4.4],[0,0,2.7,5.5],[-8,0,1.4,3]]){const q=k.P(a,0,b);turla(z,q.x,q.z,11,r,h,c,{cap:[.75,.78,.8],ang:k.ang+1.57})}k.fatada(arce(6,8.5,1,2.6,4.2),11,.7,S.TENCUIALA,c)}
export function monument(z){const k=new Cadru(z,-108,8,-.757);{const p=k.P(0,0,0),r=[];for(let i=0;i<8;i++){const a=i/8*6.283+.39;r.push([p.x+13*Math.cos(a),p.z-13*Math.sin(a)])}z.plan([r],.19,S.MOZAIC,[1.08,1.02,.96]);for(let i=0;i<8;i++){const a=r[i],b=r[(i+1)%8];z.perete(a[0],a[1],b[0],b[1],0,.19,S.BETON,[1,1,1],[9,0,0,0])}}k.cut(0,.2,0,3.4,.2,3.4,S.PIATRA,PIA);k.cut(0,.55,0,2.6,.2,2.6,S.PIATRA,PIA);k.cut(0,1.3,0,1.7,.65,1.7,S.PIATRA,PIA);k.strung(0,0,[[1.6,1.9],[1.25,2.6],[1.05,5.1],[1.35,5.4],[1.35,5.75],[0,5.75]],4,S.PIATRA,[.98,.95,.88],{a0:Math.PI/4,fatetat:1});k.cut(-1.12,3.6,0,.07,.5,.6,S.VOPSEA,[.22,.2,.15])}
// totemul comun al magazinelor de la intrarea spre Kaufland; numele vin din data/locuri.json
function totem(z){const k=new Cadru(z,1150.6,-359.4,Math.atan2(-.697,.718));k.cut(0,5.6,0,2.75,5.6,.3,S.VOPSEA,[.55,.56,.58]);k.cut(0,.3,0,3.2,.3,.8,S.BETON,[.9,.88,.85]);k.cut(0,11.4,0,2.9,.22,.36,S.VOPSEA,[.25,.26,.28])}
// Stadionul Municipal, în șantier: tribuna nouă spre Ghica, cu grinzi în V și copertină în consolă
function tribuna(z,d){const k=new Cadru(z,571,-600,Math.atan2(-.657,.754)),q=new Cadru(d,571,-600,k.ang),bet=[1.0,.99,.95],plan=(pts,y,L,c)=>z.plan([pts.map(([a,b])=>{const p=k.P(a,0,b);return[p.x,p.z]}).reverse()],y,L,c);
  const oval=(hx,r)=>{const o=[];for(const [cx,a0] of[[hx,-Math.PI/2],[-hx,Math.PI/2]])for(let i=0;i<=14;i++){const a=a0+i/14*Math.PI;o.push([cx+Math.cos(a)*r,Math.sin(a)*r])}return o};
  // terenul e săpat: pământ, balast, moloz și materiale
  plan(oval(40,44),.075,S.PIETRIS,[.66,.55,.42]);plan(oval(30,17),.095,S.PIETRIS,[1.1,1.0,.84]);for(let i=0;i<9;i++){const a=-46+i*11.3,b=Math.sin(i*2.4)*24,p=k.P(a,0,b),r=2.2+i%3;z.strung(p.x,p.z,[[r,0],[r*.72,r*.28],[r*.3,r*.5],[0,r*.55]],11,i%3?S.PIETRIS:S.CURTE,i%3?[.95,.88,.76]:[.8,.6,.45])}
  for(const [a,b,q] of[[-30,22,0],[-26,24,1],[18,-20,0],[36,14,1]])for(let i=0;i<4;i++)q?k.cut(a,.12+i*.24,b,1.4,.1,1.1,S.CARAMIDA,[1.1,.9,.8]):k.cut(a+i%2*.3,.1+i*.18,b,3,.08,.5,S.BETON,[1,.98,.94]);k.cut(-8,1.25,30,3,1.25,1.2,S.TABLA,[.5,.62,.8]);k.cut(-1,1.25,30,3,1.25,1.2,S.TABLA,[1.2,1.2,1.2]);
  // două tribune noi pe schelet de beton, față în față; numai cea dinspre Ghica are copertina pusă
  for(const v of[1,-1]){const cut=(a,y,b,...r)=>k.cut(a,y,b*v,...r);for(let i=0;i<16;i++)cut(0,.7+i*.3,44.6+i*.78,38,.7+i*.3,.4,S.TENCUIALA,i%2?bet:[.94,.93,.89]);for(const y of v>0?[3.7,7.3,10.9]:[3.7,7.3])cut(0,y,57.6,38.4,.2,2.4,S.TENCUIALA,bet,{jos:1});
  const V=(a,h,b)=>k.P(a,h,b),grinda=(a0,h0,a1,h1,b,t=.28)=>{b*=v;const c=[[a0-t,h0],[a0+t,h0],[a1+t,h1],[a1-t,h1]],f=c.map(([a,h])=>V(a,h,b+t)),g=c.map(([a,h])=>V(a,h,b-t));z.quad(f[0],f[1],f[2],f[3],S.TENCUIALA,bet);z.quad(g[1],g[0],g[3],g[2],S.TENCUIALA,bet);z.quad(f[1],g[1],g[2],f[2],S.TENCUIALA,bet);z.quad(g[0],f[0],f[3],g[3],S.TENCUIALA,bet)};
  for(let i=-6;i<=6;i++){const a=i*6;for(const s of[-1,1]){grinda(a,0,a+s*2.6,7.2,59.8);if(v>0)grinda(a+s*2.6,7.4,a+s*2.6,13.4,59.8,.2)}const h=v>0?6.6:4.6;cut(a,h,55.6,.25,h,.3,S.TENCUIALA,bet)}for(const s of[-1,1])cut(s*38.2,3.6,52.5,.2,3.6,6,S.TENCUIALA,bet)}
  k.cut(0,13.9,52,39,.12,9.5,S.TABLA,[1.25,1.27,1.3],{jos:1});for(let i=-9;i<=9;i++){const a=i*4.2;k.cut(a,13.4,52,.07,.07,9.2,S.VOPSEA,[.75,.77,.8]);k.cut(a,12.6,54.5,.06,.06,6.4,S.VOPSEA,[.75,.77,.8]);for(let j=0;j<5;j++)k.cut(a,13,49.2+j*2.6,.05,.42,.05,S.VOPSEA,[.75,.77,.8])}
  // plasa verde de șantier, pe stâlpi de lemn
  k.cut(0,1.05,62.4,47,.95,.02,S.VOPSEA,[.03,.22,.09]);for(let i=0;i<=24;i++)k.cut(-47+i*3.92,1.1,62.5,.05,1.1,.05,S.VOPSEA,[.35,.24,.14]);
  // stâlpii de nocturnă
  for(const a of[-56,56])for(const b of[-46,46]){const p=k.P(a,0,b);z.strung(p.x,p.z,[[.35,0],[.22,24],[0,24.1]],10,S.VOPSEA,[.7,.72,.74]);k.cut(a,24.4,b,1.8,1,.2,S.VOPSEA,[.85,.86,.88])}}
// poarta de pe Dunării, spre blocurile I: două capete rotunjite, cărămizii, în oglindă
function poarta(z){const H=23.7,R=[.38,.145,.08],n=16;for(const [x,q,a] of[[-485.2,-407.2,0],[-525.6,-368.8,.4]]){z.strung(x,q,[[5.4,0],[5.4,3.9]],n,S.PIATRA,[.62,.6,.57],{fatetat:1,a0:a});z.strung(x,q,[[5.4,3.9],[5.4,H]],n,S.TENCUIALA,R,{fatetat:1,f:[2,7,0,.37],a0:a});for(let e=1;e<7;e++)z.strung(x,q,[[5.4,3.72+e*2.85],[5.52,3.74+e*2.85],[5.52,3.98+e*2.85],[5.4,4+e*2.85]],n,S.TENCUIALA,ALB,{a0:a});z.strung(x,q,[[5.4,H],[5.75,H+.05],[5.75,H+.75],[5.3,H+.75],[5.3,H+.2],[0,H+.2]],n,S.TENCUIALA,ALB,{a0:a})}}
// pod: trotuar îngust, parapet metalic gri, glisieră și borduri roșu cu alb
function pod(z,d,r,w,oras){const P=[];for(let i=0;i<r.length;i+=2)P.push([r[i]/10,-r[i+1]/10]);const gri=[.72,.74,.75];for(let i=0;i<P.length-1;i++){const [a,b]=[P[i],P[i+1]],n=Math.hypot(b[0]-a[0],b[1]-a[1]);if(n<.5)continue;const ux=(b[0]-a[0])/n,uz=(b[1]-a[1])/n,ang=Math.atan2(-uz,ux);for(const s of[1,-1]){const la=(q,o)=>[a[0]+ux*q-uz*o*s,a[1]+uz*q+ux*o*s],m=o=>la(n/2,o);let p=m(w+.95);z.cutie(p[0],-.1,p[1],ang,n/2,.28,.95,S.BETON,[.92,.9,.86]);p=m(w+1.82);z.cutie(p[0],1.28,p[1],ang,n/2,.05,.06,S.VOPSEA,gri);z.cutie(p[0],.42,p[1],ang,n/2,.03,.03,S.VOPSEA,gri);
    p=m(w+.28);z.cutie(p[0],.78,p[1],ang,n/2,.15,.03,S.TABLA,[1.1,1.1,1.1]);for(let q=.1;q<n;q+=.5){const t=la(q,w+1.82);d.cutie(t[0],.84,t[1],ang,.014,.42,.014,S.VOPSEA,gri)}for(let q=0;q<n;q+=2){let t=la(q,w+1.82);z.cutie(t[0],.74,t[1],ang,.045,.56,.045,S.VOPSEA,gri);t=la(q,w+.34);z.cutie(t[0],.48,t[1],ang,.05,.4,.05,S.VOPSEA,[.5,.5,.5])}for(let q=0;q<n;q+=1){const t=la(Math.min(n-.25,q+.5),w+.06);d.cutie(t[0],.1,t[1],ang,.5,.1,.07,S.VOPSEA,(q%2)?[1,1,1]:[.55,.05,.04])}const A=la(0,w+1.75),B=la(n,w+1.75);oras.mu(A,B)}
    let p=[a[0]+ux*n/2,a[1]+uz*n/2];z.cutie(p[0],-.55,p[1],ang,n/2,.5,w+1.9,S.BETON,[.8,.78,.74],{sus:S.ASFALT,csus:[.9,.9,.9]});}}
// Dedeman, dincolo de marginea hărții, pe DN6: siluetă care închide drumul
function dedeman(z){const k=new Cadru(z,2560,-1650,.77),AL=[.10,.24,.58];k.cut(0,-.1,14,230,.1,150,S.IARBA,[.95,.92,.8]);k.cut(0,-.045,62,150,.09,24,S.ASFALT2,[1,1,1]);k.cut(-40,.02,96,260,.05,5.2,S.ASFALT,[1,1,1]);k.cut(0,5.2,0,62,5.2,34,S.TABLA,AL.map(v=>v*1.8),{sus:S.BITUM});k.cut(0,8.6,34.2,62.2,.42,.15,S.VOPSEA,[.62,.05,.04]);k.cut(-62.2,8.6,0,.15,.42,34.2,S.VOPSEA,[.62,.05,.04]);k.cut(-20,3.2,35.4,13,3.2,1.4,S.VOPSEA,[.10,.14,.18]);k.cut(-20,6.7,35.6,13.6,.4,1.8,S.TABLA,[.9,.92,.95]);k.cut(-62.4,4.2,14,.2,3,9,S.VOPSEA,[.10,.14,.18])}
// garajele de tablă dintre blocurile 1600
function garaje(z,d,oras){const k=new Cadru(z,722.5,599,Math.atan2(.766,.643)),C=[[.42,.05,.035],[.36,.12,.05],[.34,.35,.36],[.30,.16,.09],[.45,.06,.04],[.12,.2,.14],[.32,.13,.07]];for(let i=0;i<7;i++){const a=-9+i*3.02,h=1.12+(i%3)*.05,r=C[i];k.cut(a,h,0,1.49,h,2.75,S.TABLA,r.map(v=>v*1.7+.05));k.cut(a,h*2+.05,0,1.56,.05,2.95,S.TABLA,i%2?[.62,.3,.18]:[.75,.76,.76]);for(const s of[-1,1]){k.cut(a+s*.7,h-.06,2.8,.67,h-.12,.03,S.TABLA,r.map(v=>v*2.2));k.cut(a+s*.12,h,2.86,.025,.1,.02,S.VOPSEA,[.1,.1,.1])}for(const y of[.35,1.7])k.cut(a,y,2.84,1.38,.03,.015,S.VOPSEA,r.map(v=>v*.7))}
  const p=(a,b)=>{const q=k.P(a,0,b);return[q.x,q.z]},A=p(-10.6,2.9),B=p(10.7,2.9),D=p(10.7,-2.9),E=p(-10.6,-2.9);oras.mu(A,B);oras.mu(B,D);oras.mu(D,E);oras.mu(E,A);z.plan([[p(-11,2.9),p(11.2,2.9),p(11.2,7.4),p(-11,7.4)].reverse()],.045,S.PIETRIS,[.8,.72,.6])}
export const SPECIALE={catedrala,gara,poarta,totem,tribuna,garaje,clopotnite,dedeman,casa_marin:casaMarin,sf_apostoli:sfApostoli,prefectura,primaria,finante};
export function repere(oras,scene,mat){const z=new Zidar(),d=new Zidar();for(const k in SPECIALE)SPECIALE[k](z,d,oras);for(const [r,w] of oras.D.pod||[])pod(z,d,r,w/10,oras);monument(z);
  // turnul rotund, cărămiziu, din fața blocului de lângă Crinul Vechi și castelul de apă de la gară
  {const c=[.62,.26,.18];z.strung(212.7,53.7,[[2.7,.1],[2.7,2.9]],20,S.CARAMIDA,[1.2,.72,.62]);z.strung(212.7,53.7,[[2.62,2.9],[2.62,3.9]],20,S.VOPSEA,[.10,.30,.20]);z.strung(212.7,53.7,[[2.75,3.9],[2.75,9.2],[2.5,9.2],[2.5,8.9],[0,8.9]],20,S.TENCUIALA,c);
   z.strung(-389,461,[[3.1,0],[2.9,9]],14,S.CARAMIDA,[1.15,.8,.7],{fatetat:1});z.strung(-389,461,[[3.5,9],[3.7,14],[.3,17.2],[0,17.4]],14,S.CARAMIDA,[1.05,.72,.62],{fatetat:1})}
  const m=new THREE.Mesh(z.gata(),mat);m.castShadow=m.receiveShadow=true;scene.add(m);if(d.i.length){const e=new THREE.Mesh(d.gata(),mat);e.castShadow=e.receiveShadow=true;scene.add(e)}oras.speciale=SPECIALE;return m}
