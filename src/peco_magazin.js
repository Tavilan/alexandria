// Benzinăria Rompetrol de pe strada București: magazinul „hei”, din tablă cutată închisă, cu portal alb spre stradă.
import {S} from './materiale.js';import {corp,latura} from './fatade.js';
const laturi=P=>P.map((p,i)=>latura(p,P[(i+1)%P.length]));
const contur=b=>{const P=[];let x=0,y=0;for(let k=0;k<b[5].length;k+=2){x+=b[5][k];y+=b[5][k+1];P.push([x/10,-y/10])}return P},NEGRU=[.085,.10,.135],V=S.VOPSEA;
const tabla=(z,det,P,H,portal)=>{laturi(P).forEach((K,i)=>{const {w}=K;K.pan(z,0,w,0,0,.35,S.BETON,[.5,.5,.5],[.5,.5,.5]);K.pan(z,0,w,0,.35,H,S.TABLA,NEGRU,NEGRU);for(let y=.55;y<H;y+=.24)K.cut(det,w/2,y,.012,w/2,.03,.014,V,NEGRU.map(v=>v*.62));K.cut(z,w/2,H+.06,-.06,w/2,.1,.14,V,[.05,.06,.075]);
    if(i===portal){const u=w/2,l=Math.min(3.1,w/2-.3);for(const s of[-1,1])K.cut(z,u+s*l,2.15,.35,.28,2.15,.4,V,[.90,.90,.88]);K.cut(z,u,4.1,.35,l+.28,.55,.4,V,[.90,.90,.88],{jos:1});K.pan(z,u-l,u+l,.05,.1,3.5,V,[1,1,1],[1,1,1],[3,1,0,.4]);for(let e=1;e<4;e++)K.cut(z,u-l+e*l/2,1.8,.08,.035,1.75,.04,V,[.06,.065,.07])}});z.plan([[...P].reverse()],H,S.BITUM,[1.1,1.1,1.1])};
corp[218]=(z,det,b)=>{const P=contur(b);let k=0,m=9e9;laturi(P).forEach((K,i)=>{const p=K.p(K.w/2,0);if(p[0]+p[1]<m){m=p[0]+p[1];k=i}});tabla(z,det,P,4.1,k)};
corp[204]=(z,det,b)=>tabla(z,det,contur(b),4.0,-1);
