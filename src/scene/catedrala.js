// Parcul Catedralei: gardul negru cu greci pe zid alb, pomii, monumentul, aleile. Cadrul urmează străzile: s = spre pridvor și altar, d = spre strada din spate.
import {S} from '../materiale.js';import {latura} from '../fatade.js';
const AZ=132.2,O=[41,154],NG=[.028,.030,.032],ALB=[.97,.97,.95];
// punctele se dau în coordonatele străzilor (e în lungul lor, f de-a curmezișul)
const M=(e,f)=>{const x=.7403*e-.6716*f,z=.6723*e+.7409*f,A=AZ*Math.PI/180,dx=x-O[0],dz=z-O[1];return[dx*Math.sin(A)-dz*Math.cos(A),dx*Math.cos(A)+dz*Math.sin(A)]},L=P=>P.map(p=>M(...p));
const GARD=[[[215.5,68],[215.5,62],[122.5,62],[122.5,82]],[[122.5,86],[122.5,107],[163.5,107]],[[169,107],[178.5,107]],[[184,107],[216,107]]];
// gardul negru cu greci, pe zid scund alb; W duce un punct al scenei în lume
export const gardGrec=(z,W,PP,wall=ALB)=>{const V=S.VOPSEA;
    for(const P of PP)for(let i=0;i+1<P.length;i++){const G=latura(W(...P[i]),W(...P[i+1])),{w}=G,n=Math.max(1,Math.round(w/1.68)),l=w/n,y0=.52;
      G.cut(z,w/2,.26,0,w/2+.12,.26,.13,S.TENCUIALA,wall);G.cut(z,w/2,.54,0,w/2+.16,.03,.17,S.TENCUIALA,wall);
      // bară: două fețe și muchia de sus, fără capete
      const b=(u,y,hu,hy)=>{for(const s of[1,-1]){const p=(a,c)=>{const q=G.p(u+a,s*.017);return[q[0],c]};const A=G.p(u-s*hu,s*.017),B=G.p(u+s*hu,s*.017);z.perete(A[0],A[1],B[0],B[1],y-hy,y+hy,V,NG)}};
      for(let k=0;k<n;k++){const o=k*l,q=l/8,g=.021;for(let j=0;j<8;j++){const u=o+(j+.5)*q,mij=j===3||j===4;b(u,y0+(mij?.2:.62),g,mij?.2:.60);if(mij)b(u,y0+1.06,g,.17)}
        for(const j of[0,2,4,6])b(o+(j+1)*q,j%4?y0+1.22:y0+1.12,q/2+g,g);for(const j of[1,5])b(o+(j+1)*q,y0+.05,q/2+g,g);b(o+4*q,y0+.42,q*.5+g,g);b(o+4*q,y0+.88,q*.5+g,g);b(o+4*q,y0+.62,q*1.5,g);b(o+4*q,y0+.74,q*1.5,g);for(const y of[.22])b(o+l/2,y0+y,l/2,g*.8)}
      for(let k=0;k<=n;k+=3)G.cut(z,k*l,.95,0,.045,.92,.045,V,NG)}};
export const catedralaParc={id:'catedrala_parc',o:O,az:AZ,goleste:[L([[118,58],[216.5,58],[216.5,118.3],[118,118.3]])],
  sol:[...[[[163.7,107],[163.7,99],[176,99],[176,82.5],[122.5,82.5],[122.5,85.5],[173,85.5],[173,96],[160.7,96],[160.7,107]]].map(p=>({m:'pavele',h:.12,p:L(p)})),{m:'pavele',h:.125,p:L([[176,72],[182,72],[182,109],[178,109],[178,104],[173,104],[173,80]])}],
  // [specie, e, f, mărime %]
  pomi:[[13,128,67,95],[8,137,66.5,100],[12,145,67,105],[0,153,66.5,92],[7,160.5,67.5,85],[17,173.5,67.5,125],[13,182.5,66,112],[17,190,67.5,92],[13,199.5,66,128],[1,209,67,80],
    [0,127,74,105],[7,128.5,93,95],[4,127.5,100.5,110],[11,126.5,104.5,190],[17,135,102.5,110],[12,141.5,104,120],[7,148.5,103,88],[6,155.5,104,120],[16,159.5,104.6,92],[1,152,94.5,62],[7,143,92,92],[12,139,78,96],[8,149,76,90],[0,158,78,82],[14,133,79,84],[7,167.5,91,78],
    [16,171.6,105.4,100],[6,175.6,104.8,105],[16,187.5,104.6,96],[17,191.6,103.4,56],[11,196.5,104,200],[11,206.5,104.2,210],[6,212,104,110],
    [16,157.5,111,128],[6,162,111.4,96],[16,167.3,111.6,104],[6,172.5,111.2,104],[16,176,111.5,120],[16,186,111.4,132],[6,189.6,111.5,96],[16,193.5,111.3,112],[6,199,111.6,82]].map(([t,e,f,k])=>[t,...M(e,f),k]),
  obiecte:[[141,83.5,0],[150,84.8,180],[158,83.4,0],[166.5,84.7,180]].map(([e,f,u])=>['banca',...M(e,f),u+90,1,.1]).concat([[145.5,84.9],[163,84.9]].map(([e,f])=>['cos',...M(e,f),0,1,.1])),
  garduri:GARD.map(p=>({p:L(p),t:'fara'})),
  anume({z,det,K}){const W=(e,f)=>K.la(...M(e,f));
    gardGrec(z,W,GARD);
    // stâlpii porților
    for(const [e,f] of[[163.5,107],[169,107],[178.5,107],[184,107],[122.5,82],[122.5,86]]){const [x,y]=W(e,f);z.cutie(x,.95,y,-.74,.24,.95,.24,S.TENCUIALA,ALB);z.cutie(x,1.95,y,-.74,.31,.06,.31,S.TENCUIALA,ALB)}
    // monumentul din colțul dinspre centru: soclu în trepte și statuia de piatră
    {const [x,y]=W(133.5,86.5),P=[.66,.64,.58];for(const [h,l,c] of[[.15,1.5,.9],[.4,1.1,.95],[1.35,.62,1],[2.0,.72,1.05]])z.cutie(x,h,y,-.74,l,h>1.9?.08:h>1?.7:.15,l,S.PIATRA,P.map(v=>v*c));z.strung(x,y,[[.40,2.08],[.36,2.5],[.27,3.0],[.33,3.35],[.30,3.55],[.12,3.68],[.10,3.75],[.16,3.86],[.165,4.0],[.10,4.12],[0,4.15]],12,S.PIATRA,P);for(const e of[-1,1])z.cutie(x+e*.24,3.0,y+e*.22,-.74,.08,.42,.1,S.PIATRA,P)}}};
