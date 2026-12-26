// Fațade de bloc descrise pe bucăți, de la stânga la dreapta: [fel, lățime, opțiuni]. Etajele se repetă de la y0 în sus.
import * as THREE from 'three';import {S} from './materiale.js';import {gol,balcon,aer,antena} from './fatade.js';
const cul=new Map(),hex=h=>{if(typeof h!=='string')return h;let c=cul.get(h);if(!c){const q=new THREE.Color(h);cul.set(h,c=[q.r,q.g,q.b])}return c},m=(c,k)=>c.map(v=>v*k);
const alea=n=>{let a=(n*2654435761)>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
export const sectiuni=(L,O)=>(z,det,K,H,sm)=>{const r=alea(sm*13+5),fl=O.fl,y0=O.y0??4,fh=(H-y0-.25)/fl,sc=K.w/L.reduce((s,e)=>s+e[1],0),alb=()=>r()<.8?.33+r()*.6:r()*.28;if(O.jos)O.jos(z,det,K,y0,r);else K.pan(z,0,K.w,0,0,y0,S.BETON,[.9,.88,.84]);let u=0;
  const geam=(g0,g1,a,b,n,c)=>{const v=alb();gol(z,det,K,g0,g1,a,b,n,c,()=>v,{ad:.16});const t=v>.3?[.80,.80,.78]:[.33,.20,.12],k=g1-g0>1.9?3:g1-g0>1?2:1;for(let i=0;i<=k;i++)K.cut(det,Math.min(g1-.03,Math.max(g0+.03,g0+(g1-g0)*i/k)),(a+b)/2,n-.13,.035,(b-a)/2,.02,S.VOPSEA,t);for(const y of[a+.03,b-.03])K.cut(det,(g0+g1)/2,y,n-.13,(g1-g0)/2,.035,.02,S.VOPSEA,t)};
  for(const [t,w0,o={}] of L){const w=w0*sc,u1=u+w,mij=u+w/2,c=hex(o.c||O.c),brk=(o.c?o:O).car,Lz=brk?S.CARAMIDA:S.TENCUIALA,cc=brk?hex(brk):c,ro=hex(o.rosu||O.rosu||'#8e3a3c');
    if(t==='zid')K.pan(z,u,u1,0,y0,H,Lz,m(cc,.86),cc);
    else if(t==='balc'||t==='log'){K.pan(z,u,u1,-.02,y0,H,S.TENCUIALA,m(c,.66),m(c,.72));const P={c,par:o.par?hex(o.par):undefined,dungi:t==='balc'&&O.dungi?ro:undefined,inchis:t==='log'?.97:.88};if(P.dungi)P.par=m(c,1.04);
        for(let f=0;f<fl;f++){const y=y0+f*fh;if(t==='log'||w<4)balcon(z,det,K,mij,w/2-.12,y,fh,0,{...P,par:P.par||(r()<.45?m(c,.9+r()*.2):undefined)},r,o.tr);else{balcon(z,det,K,u+w*.27,w*.25,y,fh,0,P,r,1);balcon(z,det,K,u+w*.76,w*.23,y,fh,0,P,r,0)}}
        for(const e of[u,u1])K.cut(z,e,(y0+H)/2,.3,.07,(H-y0)/2,.32,S.TENCUIALA,m(c,.93),{farasus:1})}
    else{const lat=t==='lat'?Math.min(2.35,w-.5):t==='ing'?.95:1.32,gh=t==='ing'?1.25:1.4,sb=.88,g0=mij-lat/2,g1=mij+lat/2;K.pan(z,u,g0,0,y0,H,Lz,m(cc,.86),cc);K.pan(z,g1,u1,0,y0,H,Lz,m(cc,.86),cc);for(let f=0;f<=fl;f++){const a=f?y0+(f-1)*fh+sb+gh:y0,b=f<fl?y0+f*fh+sb:H;K.pan(z,g0,g1,0,a,b,Lz,cc,cc);if(f===fl)continue;geam(g0,g1,b,b+gh,0,cc);if(t==='rosu'&&f)K.pan(z,g0-.04,g1+.04,.025,b-fh+gh+.08,b-.03,S.TENCUIALA,m(ro,.85),ro);
          const e=r();if(e<.26)aer(z,det,K,g1+.42<u1?g1+.5:g0-.1,b-.35+r()*.5,.02,r);else if(e<.31)antena(det,K,g0-.05,b+.2,0,r);if(r()<.35)for(const q of[g0-.02,g1-.1])K.pan(det,q,q+.12,.03,b-.7,b-.03,S.TENCUIALA,m(c,.92),m(c,.6));if(t==='lat'&&r()<.6)K.cut(det,mij+(r()-.5)*.4,b-.16,.03,lat/2*(.7+r()*.3),.05+r()*.07,.015,S.TENCUIALA,[.74,.73,.70])}}
    // rosturile dintre panouri și centurile albe, unde sunt
    for(let f=1;f<=fl;f++)K.cut(det,mij,y0+f*fh,.002,w/2,O.centuri?.13:.013,O.centuri?.03:.006,S.TENCUIALA,O.centuri?hex(O.centuri):m(c,.55));K.cut(det,u,(y0+H)/2,.003,.012,(H-y0)/2,.007,S.VOPSEA,m(c,.45));
    // pete de apă, urcate din rosturi
    for(let q=0;q<w*.8;q++){const a=u+r()*(w-.3),f=1+(r()*fl|0),h=.5+r()*1.4;if(t==='balc'||t==='log')break;K.pan(det,a,a+.08+r()*.22,.028,y0+f*fh-h,y0+f*fh,S.TENCUIALA,m(c,.97),m(c,.72))}u=u1}
  K.pan(z,0,K.w,.03,H-.02,H+.8,S.TENCUIALA,m(hex(O.c),.85),m(hex(O.c),.62));if(O.streasina)K.cut(z,K.w/2,H+.95,.45,K.w/2+.5,.13,.75,S.VOPSEA,hex(O.streasina),{jos:1});else K.cut(z,K.w/2,H+.82,-.02,K.w/2+.05,.03,.2,S.TABLA,[.6,.58,.55])};
