// Construiește orașul din data/oras.json, dală cu dală (200 m), pe măsură ce te apropii.
import * as THREE from 'three';
import {S} from './materiale.js';import {special,DESCHIS,legaBloc} from './special.js';
export const rnd=s=>{let a=s*2654435761>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const V3=THREE.Vector3;
export class Zidar{ // acumulator de geometrie
  constructor(){this.p=[];this.n=[];this.u=[];this.l=[];this.c=[];this.f=[];this.i=[];this.k=0}
  v(x,y,z,nx,ny,nz,u,v,L,c,f){this.p.push(x,y,z);this.n.push(nx,ny,nz);this.u.push(u,v);this.l.push(L);this.c.push(c[0],c[1],c[2]);this.f.push(f[0],f[1],f[2],f[3]);return this.k++}
  // perete vertical de la (x0,z0) la (x1,z1), văzut din exterior stânga→dreapta
  perete(x0,z0,x1,z1,y0,y1,L,c,f=[0,0,0,0],v0=0,u0=0){const dx=x1-x0,dz=z1-z0,w=Math.hypot(dx,dz);if(w<.02)return;const nx=-dz/w,nz=dx/w;f=[f[0],f[1],w,f[3]];
    const a=this.v(x0,y0,z0,nx,0,nz,u0,v0,L,c,f),b=this.v(x1,y0,z1,nx,0,nz,u0+w,v0,L,c,f),d=this.v(x1,y1,z1,nx,0,nz,u0+w,v0+y1-y0,L,c,f),e=this.v(x0,y1,z0,nx,0,nz,u0,v0+y1-y0,L,c,f);this.i.push(a,b,d,a,d,e)}
  tri(a,b,c,L,col,ua,ub,uc,f=[0,0,0,0]){const n=new V3().subVectors(b,a).cross(new V3().subVectors(c,a)).normalize();const q=[a,b,c].map((p,i)=>this.v(p.x,p.y,p.z,n.x,n.y,n.z,[ua,ub,uc][i][0],[ua,ub,uc][i][1],L,col,f));this.i.push(...q)}
  // patrulater oarecare; u de-a lungul lui ab, v spre d
  quad(a,b,c,d,L,col,f=[0,0,0,0]){const e=new V3().subVectors(b,a).normalize(),n=new V3().subVectors(b,a).cross(new V3().subVectors(d,a)).normalize(),g=new V3().crossVectors(n,e);
    const uv=p=>{const q=new V3().subVectors(p,a);return[q.dot(e),q.dot(g)]};const w=[a,b,c,d].map(p=>{const q=uv(p);return this.v(p.x,p.y,p.z,n.x,n.y,n.z,q[0],q[1],L,col,f)});this.i.push(w[0],w[1],w[2],w[0],w[2],w[3])}
  // cutie orientată: centru, axe, semidimensiuni
  cutie(cx,cy,cz,ang,hx,hy,hz,L,c,o={}){const C=Math.cos(ang),s=Math.sin(ang);const P=(a,b,d)=>[cx+a*C+d*s,cy+b,cz-a*s+d*C];
    const q=[[-hx,hz],[hx,hz],[hx,-hz],[-hx,-hz]].map(([a,d])=>P(a,0,d));const F=o.f||[0,0,0,0];
    for(let i=0;i<4;i++){if(o.fara?.includes(i))continue;const a=q[i],b=q[(i+1)%4];this.perete(a[0],a[2],b[0],b[2],cy-hy,cy+hy,o.L?.[i]??L,c,o.fete?(o.fete[i]||[0,0,0,0]):F)}
    const p=(i,y)=>new V3(q[i][0],y,q[i][2]);if(!o.farasus)this.quad(p(0,cy+hy),p(1,cy+hy),p(2,cy+hy),p(3,cy+hy),o.sus??L,o.csus||c);if(o.jos)this.quad(p(3,cy-hy),p(2,cy-hy),p(1,cy-hy),p(0,cy-hy),L,c)}
  // corp de rotație (turle, coloane, cupole): profil [[rază,y],...]
  strung(cx,cz,prof,seg,L,c,o={}){const A0=o.a0||0;for(let j=0;j<prof.length-1;j++){const [r0,y0,LL,cc]=prof[j],[r1,y1]=prof[j+1];const l=LL??L,co=cc||c;
      const ny=(r0-r1),nl=Math.hypot(ny,y1-y0)||1;let row=[];for(let i=0;i<seg;i++){const a=A0+i/seg*6.28318,b=A0+(i+1)/seg*6.28318;
        if(o.fatetat){const f=o.f&&j===(o.fj??0)?o.f:[0,0,0,0];if(Math.abs(r0-r1)<.02){this.perete(cx+Math.cos(a)*r0,cz-Math.sin(a)*r0,cx+Math.cos(b)*r0,cz-Math.sin(b)*r0,y0,y1,l,co,f);continue}}
        const w=[[a,r0,y0],[b,r0,y0],[b,r1,y1],[a,r1,y1]].map(([t,r,y])=>{const fa=o.fatetat?(a+b)/2:t;return this.v(cx+Math.cos(t)*r,y,cz-Math.sin(t)*r,Math.cos(fa)*(y1-y0)/nl,ny/nl,-Math.sin(fa)*(y1-y0)/nl,t*Math.max(r0,r1,.3),y,l,co,[0,0,0,0])});
        this.i.push(w[0],w[1],w[2],w[0],w[2],w[3])}}}
  // poligon orizontal (inele [[x,z],...])
  plan(rings,y,L,c,f=[0,0,0,0]){const sh=rings.map(r=>r.map(p=>new THREE.Vector2(p[0],-p[1])));let t;try{t=THREE.ShapeUtils.triangulateShape(sh[0],sh.slice(1))}catch{return}const b=this.k;for(const r of rings)for(const p of r)this.v(p[0],y,p[1],0,1,0,p[0],p[1],L,c,f);
    const all=sh.flat();for(const q of t){const [A,B,C]=q.map(i=>all[i]);const s=(B.x-A.x)*(C.y-A.y)-(B.y-A.y)*(C.x-A.x);s>0?this.i.push(b+q[0],b+q[1],b+q[2]):this.i.push(b+q[0],b+q[2],b+q[1])}}
  gata(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('aUv',new THREE.Float32BufferAttribute(this.u,2));g.setAttribute('aL',new THREE.Float32BufferAttribute(this.l,1));g.setAttribute('aC',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('aF',new THREE.Float32BufferAttribute(this.f,4));g.setIndex(this.i);g.computeBoundingSphere();return g}
}
export function desf(a){let x=0,y=0;const o=[];for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o.push([x/10,-y/10])}return o} // delta dm → [x,z] m
export function hex(h){const c=new THREE.Color(h);return[c.r,c.g,c.b]}
export const CUL={casa:['#e4e3de','#d9a24e','#c9c4ba','#e8ddc4','#cfcac0','#d39a80','#b9b4aa','#e3c98a','#c4bcae','#f0e8da'].map(hex),bloc:['#cfc8b8','#cfc8b8','#cfc8b8','#dccfa8','#dccfa8','#dccfa8','#e9e4d8','#e9e4d8','#d8be84','#b9b2a6'].map(hex),reab:['#d9c288','#d3b07c','#c9c3b4','#d6cba6','#cf9f7c'].map(hex),
  tabla:['#8f9496','#9a5a3b','#7a2f25','#8a8f92','#7d3026','#8e8a84'].map(hex),tigla:['#ffffff','#e8d0c0','#c9b0a0','#ffd9c4'].map(hex),gard:['#6b6f6b','#5a3a2a','#3b4f3f','#8c8a82','#40464d','#7a5a3a'].map(hex),alb:[1,1,1]};
// acoperiș în patru ape pe dreptunghiul minim
export function dreptunghi(P){let best=null;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<1)continue;const ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l;let m=[1e9,-1e9,1e9,-1e9];for(const p of P){const s=p[0]*ux+p[1]*uz,t=-p[0]*uz+p[1]*ux;m=[Math.min(m[0],s),Math.max(m[1],s),Math.min(m[2],t),Math.max(m[3],t)]}const A=(m[1]-m[0])*(m[3]-m[2]);if(!best||A<best.A)best={A,ux,uz,m}}
  if(!best)return null;let {ux,uz,m,A}=best,hx=(m[1]-m[0])/2,hz=(m[3]-m[2])/2;const s=(m[0]+m[1])/2,t=(m[2]+m[3])/2,cx=s*ux-t*uz,cz=s*uz+t*ux;let ang=Math.atan2(-uz,ux);if(hz>hx){[hx,hz]=[hz,hx];ang+=Math.PI/2}return{cx,cz,hx,hz,ang,A}}
export function patruApe(z,R,y,inalt,L,c,ov=.45,fronton=0){const hx=R.hx+ov,hz=R.hz+ov,C=Math.cos(R.ang),s=Math.sin(R.ang);const P=(a,b,d)=>new V3(R.cx+a*C+d*s,y+b,R.cz-a*s+d*C);const r=Math.max(0,hx-hz*(fronton?0:1));const yj=-.12;
  const a=P(-hx,yj,hz),b=P(hx,yj,hz),d=P(hx,yj,-hz),e=P(-hx,yj,-hz),m=P(-r,inalt,0),n=P(r,inalt,0);z.quad(a,b,n,m,L,c);z.quad(d,e,m,n,L,c);
  if(fronton){}else{z.tri(b,d,n,L,c,[0,0],[hz*2,0],[hz,hz*1.2]);z.tri(e,a,m,L,c,[0,0],[hz*2,0],[hz,hz*1.2])}
  // streașină
  const q=[a,b,d,e];for(let i=0;i<4;i++){const p=q[i],w=q[(i+1)%4];z.perete(p.x,p.z,w.x,w.z,p.y-.16,p.y,S.VOPSEA,[.32,.27,.23])}z.quad(...[e,d,b,a].map(p=>new V3(p.x,p.y-.16,p.z)),S.VOPSEA,[.55,.52,.47])}
const aria=P=>{let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}return Math.abs(a/2)};
export function plat(z,det,P,H,L,c,par=.7,cp){z.plan([P],H,S.BITUM,[1.3,1.3,1.3]);if(par){for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];z.perete(a[0],a[1],b[0],b[1],H,H+par,L,c);z.perete(b[0],b[1],a[0],a[1],H,H+par,L,cp||c)}}}
export function cladire(z,det,b,i,firme,ridicat=0){if(typeof b[4]==='string'&&special(z,det,b,i))return;if(ridicat){const a=[z,det].map(q=>q.p.length);cladire(z,det,b,i,firme);[z,det].forEach((q,k)=>{for(let n=a[k]+1;n<q.p.length;n+=3)q.p[n]+=ridicat});return}const [t,H0,fl,shop,,ring,stil=0,cul=0]=b;const P=desf(ring);if(P.length<3)return;const r=rnd(i+11),H=H0/10,pick=a=>a[r()*a.length|0],seed=r();const ed=f=>{for(let k=0;k<P.length;k++)f(P[k],P[(k+1)%P.length],k)};const A=aria(P);
  if(t===0){const R=dreptunghi(P),c=pick(CUL.casa),br=r()<.07,L=br?S.CARAMIDA:S.TENCUIALA,cc=br?[1,1,1]:c;ed((a,q)=>{z.perete(a[0],a[1],q[0],q[1],.0,.45,S.BETON,[.75,.72,.68]);z.perete(a[0],a[1],q[0],q[1],.45,H,L,cc,[1,fl,0,seed],.45)});
    const tb=r()<.72,LL=tb?S.TABLA:r()<.75?S.TIGLA:S.TIGLA2,rc=tb?pick(CUL.tabla).map(v=>v*1.7):pick(CUL.tigla);if(R&&R.A/A<1.45){patruApe(z,R,H,Math.min(3.4,R.hz*(.55+r()*.3)),LL,rc);if(r()<.8){const k=(r()-.5)*R.hx,C=Math.cos(R.ang),s=Math.sin(R.ang);det.cutie(R.cx+k*C+.7*s,H+1.6,R.cz-k*s+.7*C,R.ang,.3,1.5,.3,S.CARAMIDA,[.9,.85,.8])}}else{z.plan([P],H,tb?S.TABLA:S.TIGLA,rc)}
  }else if(t===1){const r0=r(),re=cul?stil===4:r0<.3,c=cul?hex(cul).map(v=>v*1.12):re?pick(CUL.reab):pick(CUL.bloc),SF=(cul?stil:stil||(re?(r0<.15?4:0):r0<.5?1:r0<.62?3:0))*32,L=re||cul||r()<.65?S.TENCUIALA:S.BETON,c2=re?c.map(v=>v*1.08):c.map(v=>v*.92),mod=stil===5,acc=mod?[[.10,.24,.52],[.80,.60,.12],[.12,.28,.56],[.85,.66,.16]][r()*4|0]:re?[[.85,.38,.12],[.2,.45,.35],[.55,.12,.1],[.95,.7,.2]][r()*4|0]:c2;const y0=shop?(shop===2?6.6:3.7):.95;
    ed((a,q,k)=>{const w=Math.hypot(q[0]-a[0],q[1]-a[1]);if(shop){z.perete(a[0],a[1],q[0],q[1],0,3.7,S.PIATRA,[.62,.6,.57],[w>4?3:0,1,0,seed]);if(shop===2){const u=[(q[0]-a[0])/w,(q[1]-a[1])/w],m=[-u[1]*1.6,u[0]*1.6];z.perete(a[0],a[1],q[0],q[1],3.7,6.6,L,c.map(v=>v*.95),[w>4?10:0,1,0,seed]);if(w>6)z.cutie((a[0]+q[0])/2+m[0]*.5,3.62,(a[1]+q[1])/2+m[1]*.5,Math.atan2(-u[1],u[0]),w/2,.16,.8,S.BETON,c,{jos:1});if(stil===7&&w>9){const A=Math.atan2(-u[1],u[0]),X=(a[0]+q[0])/2,Z=(a[1]+q[1])/2,o=[-u[1],u[0]],B=[1.08,1.05,.97];z.cutie(X+o[0]*1.5,6.75,Z+o[1]*1.5,A,w/2,.2,1.5,S.TENCUIALA,B,{jos:1});z.cutie(X+o[0]*2.95,7.35,Z+o[1]*2.95,A,w/2,.5,.08,S.TENCUIALA,B);const n=Math.max(2,Math.round(w/5));for(let j=0;j<=n;j++){const t=.3+j*(w-.6)/n;z.cutie(a[0]+u[0]*t+o[0]*2.6,3.35,a[1]+u[1]*t+o[1]*2.6,A,.26,3.35,.26,S.TENCUIALA,B,{farasus:1})}}}}else z.perete(a[0],a[1],q[0],q[1],0,.95,S.BETON,[.55,.54,.52]);
      z.perete(a[0],a[1],q[0],q[1],y0,H,L,c,[w>5?2:0,fl+SF,0,seed],0);
      // balcoane reale: coloane, fiecare închis altfel
      if(w>9){const n=Math.max(1,Math.floor((w-.5)/3.1+.35)),bw=w/n,ux=(q[0]-a[0])/w,uz=(q[1]-a[1])/w,nx=-uz,nz=ux,ang=Math.atan2(-uz,ux);
        for(let j=0;j<n;j++){const m=(j+k*2+i)%4;if(m!==1&&!(n<4&&j===0))continue;const cx=a[0]+ux*(j+.5)*bw+nx*.62,cz=a[1]+uz*(j+.5)*bw+nz*.62;
          for(let e=shop?0:1;e<fl+(shop?0:0);e++){const y=y0+1.05+e*2.85-.1,h=r(),pc=mod?[[.10,.24,.52],[.80,.60,.12]][(j+e)%2]:h<.5?c2:pick(re?[acc,c2]:h<.62?[[.50,.21,.12],[.60,.32,.16]]:[[.55,.55,.52],[.55,.42,.32],[.62,.6,.56],[.42,.46,.5]]);const hw=bw*.5-.06;if(y+2.6>H)continue;if(stil===6){const X=cx+nx*.615,Z=cz+nz*.615,v=(p,q)=>new V3(X+ux*p,y+.6+q,Z+uz*p);det.quad(v(-.8,0),v(0,-.42),v(.8,0),v(0,.42),S.VOPSEA,[.33,.05,.04])}
            z.cutie(cx,y+.06,cz,ang,hw,.07,.62,S.BETON,[.7,.68,.65],{jos:1});
            if(h<.84){z.cutie(cx,y+.6,cz,ang,hw,.5,.6,h<.1?S.TABLA:L,pc,{farasus:1});const g=[6,1,0,h];z.cutie(cx,y+1.86,cz,ang,hw,.76,.6,S.VOPSEA,[1.2,1.2,1.2],{f:[6,1,0,h*.99],sus:S.BETON})}
            else{z.cutie(cx,y+.62,cz,ang,hw,.5,.6,h<.85?L:S.TABLA,pc,{farasus:1});if(h>.9){for(let rr=0;rr<3;rr++)det.cutie(cx+ux*(rr-1)*.6+nx*.75,y+.95,cz+uz*(rr-1)*.6+nz*.75,ang,.22,.32,.015,S.TENCUIALA,[[.8,.2,.2],[.9,.9,.95],[.2,.35,.7],[.9,.8,.3]][(h*97+rr)%4|0])}}
          }}
        // aparate de aer condiționat, unde le-a prins inspirația
        for(let j=0;j<w/7;j++){const s=r()*w,e=1+(r()*(fl-1)|0),y=y0+e*2.85+.35;if(y<H-1)det.cutie(a[0]+ux*s+nx*.2,y,a[1]+uz*s+nz*.2,ang,.42,.29,.17,S.VOPSEA,[1.45,1.45,1.42])}}});
    const R=dreptunghi(P);if(mod&&R){z.plan([P],H,S.BITUM,[1,1,1]);patruApe(z,R,H,2.1,S.TABLA,hex('#8a4632').map(v=>v*1.7),.5)}else{plat(z,det,P,H,L,c,.8);if(R&&r()<.4){const k=(r()-.5)*R.hx;patruApe(z,{...R,cx:R.cx+k*Math.cos(R.ang),cz:R.cz-k*Math.sin(R.ang),hx:Math.min(R.hx*.45,9),hz:R.hz*.92},H+.5,1,S.TABLA,(r()<.5?hex('#7d8286'):hex('#7a4a36')).map(v=>v*1.7),.1,1)}}if(R&&!mod)for(let k=0;k<Math.max(1,R.hx/11|0);k++){const s=-R.hx*.7+k*21+3;if(Math.abs(s)>R.hx-2)break;const x=R.cx+s*Math.cos(R.ang),zz=R.cz-s*Math.sin(R.ang);z.cutie(x,H+1.4,zz,R.ang,2.2,1.4,1.7,L,c.map(v=>v*.92),{sus:S.BITUM});det.cutie(x,H+4.6,zz,R.ang,.03,1.9,.03,S.VOPSEA,[.4,.4,.4]);det.cutie(x,H+6,zz,R.ang+.6,.9,.02,.02,S.VOPSEA,[.5,.5,.5])}
  }else if(t===2){const c=pick([[.8,.79,.74],[.62,.68,.72],[.78,.7,.58]]),L=r()<.5?S.BETON:S.TABLA;ed((a,q)=>z.perete(a[0],a[1],q[0],q[1],0,H,L,L===S.TABLA?c.map(v=>v*1.6):c,[5,1,0,seed]));plat(z,det,P,H,S.VOPSEA,[.7,.7,.7],.35)
  }else if(t===7){const c=pick(CUL.casa).map(v=>v*.8);ed((a,q)=>z.perete(a[0],a[1],q[0],q[1],0,H,r()<.4?S.CARAMIDA:S.TENCUIALA,c));const R=dreptunghi(P);if(R)patruApe(z,R,H,.35,S.TABLA,pick(CUL.tabla).map(v=>v*1.6),.2)
  }else if(t===4){const R=dreptunghi(P);ed((a,q)=>z.perete(a[0],a[1],q[0],q[1],0,7.5,S.TENCUIALA,[.93,.88,.76],[7,1,0,seed]));if(R){patruApe(z,R,7.5,2.6,S.TABLA,[.8,.85,.9],.4);const C=Math.cos(R.ang),s=Math.sin(R.ang);turla(z,R.cx+R.hx*.1*C,R.cz-R.hx*.1*s,8,2.3,5,[.93,.88,.76]);turla(z,R.cx-R.hx*.75*C,R.cz+R.hx*.75*s,8,1.3,3.4,[.93,.88,.76])}
  }else if(t===6){const R=dreptunghi(P);z.strung(R.cx,R.cz,[[R.hz,0],[R.hz,H],[0,H+3]],24,S.BETON,[.8,.8,.78])
  }else{const c=pick([[.86,.82,.72],[.9,.86,.8],[.78,.74,.68]]);ed((a,q)=>{z.perete(a[0],a[1],q[0],q[1],0,.6,S.PIATRA,[.5,.48,.45]);z.perete(a[0],a[1],q[0],q[1],.6,H,S.TENCUIALA,c,[4,fl,0,seed],.0)});const R=dreptunghi(P);if(R&&R.A/A<1.2&&A<1400)patruApe(z,R,H,Math.min(4,R.hz*.6),S.TIGLA,CUL.alb);else plat(z,det,P,H,S.TENCUIALA,c,.7)}
}
export function turla(z,x,zz,y,r,h,c,o={}){const n=o.n||8,cap=o.cap||[.62,.68,.74];z.strung(x,zz,[[r*1.15,y],[r*1.15,y+.4],[r,y+.4],[r,y+h],[r*1.22,y+h+.15],[r*1.22,y+h+.45]],n,S.TENCUIALA,c,{fatetat:1,a0:Math.PI/n,f:[7,1,0,.4],fj:2});
  const R=r*1.1,b=y+h+.45,pr=[];for(let i=0;i<=9;i++){const t=i/9*Math.PI/2;pr.push([R*Math.cos(t)*(1+.06*Math.sin(t*2)),b+R*(o.bulb||.85)*Math.sin(t)])}z.strung(x,zz,pr,20,S.TABLA,cap.map(v=>v*1.5));const T=b+R*(o.bulb||.85);z.strung(x,zz,[[.16,T-.1],[.22,T+.25],[.05,T+.5],[.04,T+.6]],8,S.VOPSEA,[1.4,1.1,.4]);cruce(z,x,T+.5,zz,Math.max(.7,r*.42),o.ang||0)}
export function cruce(z,x,y,zz,h,ang=0){const c=[1.5,1.2,.45];z.cutie(x,y+h,zz,ang,.05*h,h,.05*h,S.VOPSEA,c);z.cutie(x,y+h*1.3,zz,ang,h*.5,.05*h,.05*h,S.VOPSEA,c)}
// ---------------------------------------------------------------- dale
const SOL={road:[0,S.ASFALT,[.92,.92,.94]],walk:[.13,S.PAVELE,[1,.98,.96]],ped:[.13,S.DALE,[1,.985,.95]],park:[.1,S.IARBA,[1,1,1]],verge:[.1,S.IARBA,[1.05,.98,.86]],bici:[.131,S.ASFALT,[.66,.66,.68]],ground:[.03,S.CURTE,[1,1,.95]],wood:[.05,S.FRUNZE,[1.1,1.15,.9]],farm:[.05,S.CURTE,[.9,.9,.7]],track:[.02,S.PIETRIS,[.75,.72,.68]],pitch:[.06,S.IARBA,[.85,1.05,.8]],rail:[.18,S.PIETRIS,[.62,.6,.6]]};
export const CS=200;
legaBloc((z,det,b,i,h)=>cladire(z,det,b,i,null,h));
export class Oras{
  constructor(D,scene,mat,matB,ap){this.D=D;this.scene=scene;this.mat=mat;this.matB=matB;this.ap=ap;this.dale=new Map();this.per=new Map();const add=(x,y,k,v)=>{const q=Math.floor(x/CS/10)+','+Math.floor(y/CS/10);let o=this.per.get(q);if(!o)this.per.set(q,o={b:[],f:[],tr:[],x:[],pk:[]});o[k].push(v)};
    D.b.forEach((b,i)=>{let sx=0,sy=0,x=0,y=0;const r=b[5];for(let k=0;k<r.length;k+=2){x+=r[k];y+=r[k+1];sx+=x;sy+=y}const n=r.length/2;add(sx/n,sy/n,'b',i)});
    for(const f of D.f)add((f[0]+f[2])/2,(f[1]+f[3])/2,'f',f);for(const x of D.x)add(x[0],x[1],'x',x);for(const t of D.tr)add(t[0],t[1],'tr',t);for(const p of D.pk||[])add(p[0],p[1],'pk',p);this.coada=[];
    // coliziuni: muchii într-o grilă de 12 m
    this.gr=new Map();this.G=12;const mu=(a,b)=>{const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/6)||1;let l='';for(let i=0;i<=n;i++){const k=Math.floor((a[0]+(b[0]-a[0])*i/n)/12)+','+Math.floor((a[1]+(b[1]-a[1])*i/n)/12);if(k!==l){let g=this.gr.get(k);if(!g)this.gr.set(k,g=[]);g.push([a[0],a[1],b[0],b[1]]);l=k}}};this.mu=mu;
    D.b.forEach(b=>{if(DESCHIS(b[4]))return;const P=desf(b[5]);P.forEach((p,i)=>mu(p,P[(i+1)%P.length]))});for(const f of D.f)mu([f[0]/10,-f[1]/10],[f[2]/10,-f[3]/10])}
  ciocnire(x,z,r){let h=false;for(let it=0;it<3;it++){const kx=Math.floor(x/12),kz=Math.floor(z/12);let mv=false;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const e of this.gr.get((kx+i)+','+(kz+j))||[]){const dx=e[2]-e[0],dz=e[3]-e[1],t=Math.max(0,Math.min(1,((x-e[0])*dx+(z-e[1])*dz)/(dx*dx+dz*dz||1))),ox=x-e[0]-dx*t,oz=z-e[1]-dz*t,d=Math.hypot(ox,oz);if(d<r&&d>1e-4){x+=ox/d*(r-d);z+=oz/d*(r-d);mv=h=true}}if(!mv)break}return[x,z,h]}
  liber(x,z,r){return !this.ciocnire(x,z,r)[2]}
  raza(x,z,dx,dz,L){let best=L;const n=Math.ceil(L/6);const vaz=new Set();for(let s=0;s<=n;s++){const kx=Math.floor((x+dx*L*s/n)/12),kz=Math.floor((z+dz*L*s/n)/12);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++){const k=(kx+i)+','+(kz+j);if(vaz.has(k))continue;vaz.add(k);for(const e of this.gr.get(k)||[]){const ex=e[2]-e[0],ez=e[3]-e[1],den=dx*ez-dz*ex;if(Math.abs(den)<1e-6)continue;const t=((e[0]-x)*ez-(e[1]-z)*ex)/den,u=((e[0]-x)*dz-(e[1]-z)*dx)/den;if(t>0&&t<best&&u>=0&&u<=1)best=t}}}return best}
  dala(k){const [i,j]=k.split(',').map(Number),T=this.D.t[k];const z=new Zidar(),det=new Zidar(),bar=new Zidar(),firme=[];const o=this.per.get(k)||{b:[],f:[],tr:[],x:[],pk:[]};
    if(T)for(const n in T){if(n==='water')continue;const [y,L,c]=SOL[n]||SOL.ground;const rosu=(a)=>Math.hypot(a[0]-120,a[1]-20)<480&&Math.abs((a[0]+150)*.671-(a[1]+68)*.742)>9;for(const p of T[n]){const R=p.map(desf);z.plan(R,y,L,c);
      if(n==='walk'||n==='ped'||n==='park'||n==='verge')for(const r of R)for(let q=0;q<r.length;q++){const a=r[q],b=r[(q+1)%r.length],x0=i*CS,z0=-j*CS;const lim=(v,w)=>Math.abs(v)<.06&&Math.abs(w)<.06;if(lim(a[0]-x0,b[0]-x0)||lim(a[0]-x0-CS,b[0]-x0-CS)||lim(a[1]-z0,b[1]-z0)||lim(a[1]-z0+CS,b[1]-z0+CS))continue;z.perete(b[0],b[1],a[0],a[1],-.04,y,S.BETON,[.62,.61,.58],(n==='walk'||n==='verge')&&rosu(a)?[9,0,0,0]:[0,0,0,0])}}}
    for(const b of o.b)if(!this.D.b[b][4]||!this.speciale?.[this.D.b[b][4]])cladire(z,det,this.D.b[b],b,firme);
    for(const f of o.f){const a=[f[0]/10,-f[1]/10],b=[f[2]/10,-f[3]/10],w=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/w,uz=(b[1]-a[1])/w,ang=Math.atan2(-uz,ux),r=rnd(f[0]*31+f[1]),c=CUL.gard[r()*6|0],cx=(a[0]+b[0])/2,cz=(a[1]+b[1])/2;const t=f[4];const g=f[5]?1.3:0;const st=(s,h=2)=>z.cutie(a[0]+ux*s,h/2,a[1]+uz*s,ang,.17,h/2,.17,t===2?S.CARAMIDA:S.BETON,[.95,.93,.9]);
      if(t===2||t===5){z.cutie(cx,.25,cz,ang,w/2,.25,.1,S.BETON,[.85,.83,.8]);for(let s=0;s<w;s+=2.9)st(s,2.05);bar.perete(a[0],a[1],b[0],b[1],.5,2.05,S.VOPSEA,t===2?[.35,.35,.36]:[.5,.42,.35])}
      else{const L=t===1?S.TABLA:t===0?S.BETON:t===3?S.VOPSEA:S.TENCUIALA,cc=t===1?c.map(v=>v*1.5):t===0?[1,.98,.94]:t===3?c.map(v=>v*1.3):CUL.casa[r()*10|0];z.cutie(cx,.9,cz,ang,w/2,.9,t===4?.12:.05,L,cc,{sus:S.BETON,csus:[.9,.88,.84]});for(let s=0;s<w;s+=3.2)st(s,1.95)}
      if(g){const s=w*.45,c2=CUL.gard[r()*6|0].map(v=>v*1.4);z.cutie(a[0]+ux*s,1.02,a[1]+uz*s,ang,1.6,1.02,.09,S.TABLA,c2)}}
    const m=[];const mk=(g,mat,cast)=>{if(!g.i.length)return;const e=new THREE.Mesh(g.gata(),mat);e.castShadow=cast;e.receiveShadow=true;e.matrixAutoUpdate=false;this.scene.add(e);m.push(e);return e};
    mk(z,this.mat,true);const d=mk(det,this.mat,true),bb=mk(bar,this.matB,true);
    const W=new Zidar();if(T?.water)for(const p of T.water)W.plan(p.map(desf),-.25,0,[1,1,1]);if(W.i.length){const e=new THREE.Mesh(W.gata(),this.ap);e.receiveShadow=true;this.scene.add(e);m.push(e)}
    for(const x of [d,bb])if(x)x.userData.aproape=true;
    this.laDala?.(k,o,firme,m);return{m,firme,cx:(i+.5)*CS,cz:-(j+.5)*CS}}
  actualizeaza(x,z,R,buget=5){const t0=performance.now();if(!this.ux||Math.hypot(x-this.ux,z-this.uz)>25||!this.coada){this.ux=x;this.uz=z;const c=[];for(let i=Math.floor((x-R)/CS);i<=Math.floor((x+R)/CS);i++)for(let j=Math.floor((-z-R)/CS);j<=Math.floor((-z+R)/CS);j++){const k=i+','+j;if(!this.D.t[k])continue;const d=Math.hypot((i+.5)*CS-x,-(j+.5)*CS-z);if(d<R+70&&!this.dale.has(k))c.push([d,k])}c.sort((a,b)=>a[0]-b[0]);this.coada=c;
      for(const [k,d] of this.dale){const e=Math.hypot(d.cx-x,d.cz-z);if(e>R+450){for(const m of d.m){this.scene.remove(m);m.geometry.dispose()}this.dale.delete(k);this.stergeDala?.(k)}else for(const m of d.m)if(m.userData.aproape)m.visible=e<330}}
    while(this.coada.length&&performance.now()-t0<buget){const k=this.coada.shift()[1];this.dale.set(k,this.dala(k))}return this.coada.length}
}
