// Reperele orașului, modelate după fotografii reale.
import * as THREE from 'three';import {S} from './materiale.js';import {Zidar,turla,cruce,patruApe,CUL} from './oras.js';
const V3=THREE.Vector3;
const ALB=[.97,.93,.82],ALBA=[.46,.55,.66],PIA=[.88,.84,.76];
// cadru local: a = în lungul axei, h = sus, b = lateral (dreapta, privind în lungul axei)
class Cadru{constructor(z,x,zz,ang){Object.assign(this,{z,x,zz,ang});this.C=Math.cos(ang);this.s=Math.sin(ang)}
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
function gara(z,det){const k=new Cadru(z,-332,543.6,.85);// clădire de cărămidă, un etaj, ferestre în arc, acoperiș în patru ape
  const c=[1.12,.95,.9];k.cut(0,.45,0,9.4,.45,7.2,S.BETON,[1.1,1.1,1.05]);k.cut(0,4.5,0,9.2,4.1,7,S.CARAMIDA,c,{f:[7,2,0,.3],farasus:1});k.cut(0,4.55,0,9.27,.1,7.07,S.PIATRA,PIA);const p=k.P(0,0,0);patruApe(z,{cx:p.x,cz:p.z,hx:9.2,hz:7,ang:k.ang},8.6,2.7,S.TABLA,[.45,.42,.4],1.1);
  k.cut(0,3.7,10.6,16,.22,3.4,S.BETON,[.62,.6,.57],{jos:1});for(let i=-3;i<=3;i++)k.cut(i*4.8,1.8,12.6,.28,1.8,.28,S.CARAMIDA,c);k.cut(0,.14,13,60,.14,3.6,S.DALE,[1,1,1])}
function casaMarin(z){const k=new Cadru(z,3.8,102.3,-.82);const c=[.80,.80,.80];k.cut(0,.5,0,8.2,.5,8,S.PIATRA,[.6,.58,.55]);k.cut(0,3,0,8,2.3,7.8,S.TENCUIALA,c,{f:[7,1,0,.55],farasus:1});const p=k.P(0,0,0);patruApe(z,{cx:p.x,cz:p.z,hx:8,hz:7.8,ang:k.ang},5.4,4.4,S.TIGLA2,[.6,.5,.48],1);
  k.fatada(arce(5.4,5.1,3,1.35,3.1,{y0:.9}),-8.7,.4,S.TENCUIALA,c);k.strung(-7.6,0,[[3.3,5.2],[3.2,5.6],[1.4,8.2],[.2,10.6],[0,10.9]],20,S.TIGLA2,[.62,.5,.48]);k.strung(-7.6,0,[[.16,10.7],[.2,11.1],[.05,11.7]],8,S.VOPSEA,[.7,.7,.7]);for(let i=0;i<3;i++)k.cut(-9.4-i*.35,.35-i*.12,0,.3,.35-i*.12,2.2,S.PIATRA,PIA)}
function sfApostoli(z){const k=new Cadru(z,-158.5,-303.8,.47);const c=[1.0,.86,.56];k.cut(0,5.4,0,11,5,5.4,S.TENCUIALA,c,{f:[7,1,0,.3],farasus:1});k.cut(0,10.5,0,11.4,.2,5.8,S.TENCUIALA,ALB);const p=k.P(0,0,0);patruApe(z,{cx:p.x,cz:p.z,hx:11,hz:5.4,ang:k.ang},10.7,2.4,S.TABLA,[1.1,1.15,1.2],.4);for(const [a,b,r,h] of[[9,3.6,1.5,4.4],[9,-3.6,1.5,4.4],[0,0,2.7,5.5],[-8,0,1.4,3]]){const q=k.P(a,0,b);turla(z,q.x,q.z,11,r,h,c,{cap:[.75,.78,.8],ang:k.ang+1.57})}k.fatada(arce(6,8.5,1,2.6,4.2),11,.7,S.TENCUIALA,c)}
function prefectura(z,det){const T=[.86,.84,.79];const k=new Cadru(z,-120,54.2,-.757);
  k.cut(0,.5,0,14.6,.5,14,S.PIATRA,[.6,.58,.55]);k.cut(0,10,0,14,9.6,13.6,S.PIATRA,T,{f:[8,5,0,.62]});for(let i=0;i<9;i++)for(const s of[-1,1])k.cut(-13+i*3.25,9.4,s*13.95,.28,9,.4,S.PIATRA,[.95,.93,.88]);for(let i=0;i<9;i++)for(const s of[-1,1])k.cut(s*14.3,9.4,-12.8+i*3.2,.4,9,.28,S.PIATRA,[.95,.93,.88]);
  k.cut(0,19.2,0,14.9,.5,14.5,S.PIATRA,T);k.cut(0,20.4,0,14.2,.8,13.8,S.PIATRA,T);// turnul în trepte
  k.cut(-9,16,-9,4.2,16,4.2,S.PIATRA,T,{f:[8,8,0,.6]});k.cut(-9,33.5,-9,3.4,1.5,3.4,S.PIATRA,T);k.cut(-5.5,13,-11,2.4,13,4.4,S.PIATRA,[.8,.78,.73]);k.cut(15.4,4.1,0,2.4,.25,6,S.PIATRA,T,{jos:1});for(const b of[-5,-1.7,1.7,5])k.cut(17.2,2.1,b,.3,2,.3,S.PIATRA,T)}
export function monument(z){const k=new Cadru(z,-108,8,-.757);{const p=k.P(0,0,0),r=[];for(let i=0;i<8;i++){const a=i/8*6.283+.39;r.push([p.x+13*Math.cos(a),p.z-13*Math.sin(a)])}z.plan([r],.19,S.MOZAIC,[1.08,1.02,.96]);for(let i=0;i<8;i++){const a=r[i],b=r[(i+1)%8];z.perete(a[0],a[1],b[0],b[1],0,.19,S.BETON,[1,1,1],[9,0,0,0])}}k.cut(0,.2,0,3.4,.2,3.4,S.PIATRA,PIA);k.cut(0,.55,0,2.6,.2,2.6,S.PIATRA,PIA);k.cut(0,1.3,0,1.7,.65,1.7,S.PIATRA,PIA);k.strung(0,0,[[1.6,1.9],[1.25,2.6],[1.05,5.1],[1.35,5.4],[1.35,5.75],[0,5.75]],4,S.PIATRA,[.98,.95,.88],{a0:Math.PI/4,fatetat:1});k.cut(-1.12,3.6,0,.07,.5,.6,S.VOPSEA,[.22,.2,.15])}
export function primarie(z,det){ // intrarea: scară, copertină, steaguri, ceas
  const k=new Cadru(z,-160,-103.8,Math.atan2(-.75,-.66));for(let i=0;i<5;i++)k.cut(3.3-i*.35,.08+i*.07,0,.4,.08+i*.07,5,S.PIATRA,PIA);k.cut(1.3,.4,0,1.5,.4,5,S.PIATRA,PIA);k.cut(1.9,4.4,0,2.1,.2,4.6,S.PIATRA,[.8,.78,.74],{jos:1});for(const b of[-4,4])k.cut(3.5,2.3,b,.22,2.1,.22,S.PIATRA,PIA);k.cut(.12,2.1,0,.1,1.5,1.6,S.VOPSEA,[.32,.18,.1])}
export const STRADA_SPEC=1;
export const SPECIALE={catedrala,gara,casa_marin:casaMarin,sf_apostoli:sfApostoli,prefectura};
export function repere(oras,scene,mat){const z=new Zidar(),d=new Zidar();for(const k in SPECIALE)SPECIALE[k](z,d);monument(z);primarie(z,d);const m=new THREE.Mesh(z.gata(),mat);m.castShadow=m.receiveShadow=true;scene.add(m);if(d.i.length){const e=new THREE.Mesh(d.gata(),mat);e.castShadow=e.receiveShadow=true;scene.add(e)}oras.speciale=SPECIALE;return m}
