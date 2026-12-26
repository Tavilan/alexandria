// Bisericile de cartier: fiecare după cum arată în realitate, nu după un tipar.
import * as THREE from 'three';import {S} from './materiale.js';import {turla,cruce,patruApe} from './oras.js';import {Cadru} from './repere.js';
const ALB=[1.0,.97,.90],ROSU=[.50,.17,.10],GRI=[.30,.32,.35],ARG=[1.05,1.1,1.18],V3=THREE.Vector3;
// n: nume, c: centrul, ziduri, brâie, acoperiș, turle [a,b,rază,înălțime,tip], culoarea chenarului
const B=[
  {n:'andrei',c:[-624.5,-176.3],h:6.2,zid:ALB,br:[.86,.84,.78],ac:GRI,ri:3.4,turle:[[0,0,1.75,6.4,'con']],brat:3.1},
  {n:'nicolae',c:[-504.4,-605.1],h:6.4,zid:ALB,br:ROSU,ac:[.62,.65,.68],ri:3.1,turle:[[2.6,0,2.1,4.6,'bulb']],pridvor:1,icoana:1},
  {n:'santier',c:[-1150.8,-1028.5]},
  {n:'libertatii',c:[616,375.7],h:6.8,zid:ALB,br:ALB,ac:GRI,ri:4.2,turle:[[-11.6,0,1.35,9.5,'mic']]},
  {n:'harul',c:[474.3,-329.4]},
  {n:'adormirea',c:[1078.4,813.8],h:6.6,zid:[.94,.93,.90],br:[.78,.77,.74],ac:ARG,ri:2.7,turle:[[1,0,2.9,4.8,'arg'],[-8.2,-3.6,.95,2.8,'arg'],[-8.2,3.6,.95,2.8,'arg']],pridvor:1},
  {n:'alta',c:[-1263.7,-1166.4],h:5,zid:ALB,br:[.80,.74,.58],ac:[.75,.42,.32],ri:2.2,turle:[[0,0,1.2,3.2,'arg']]}];
export function biserica(z,det,P,ed,R,seed){
  const o=B.find(q=>Math.hypot(q.c[0]-R.cx,q.c[1]-R.cz)<12)||{...B[6],turle:[[R.hx*.1,0,1.7,4.2,'arg']]};
  let ang=R.ang;if(Math.cos(ang)<0)ang+=Math.PI;const k=new Cadru(z,R.cx,R.cz,ang),A=[];
  const loc=p=>{const x=p[0]-R.cx,y=p[1]-R.cz;return[x*k.C-y*k.s,x*k.s+y*k.C]};for(const p of P)A.push(loc(p)[0]);
  const a0=Math.min(...A),a1=Math.max(...A),brau=(y,hy,g,c,L=S.TENCUIALA)=>ed((a,q)=>{const w=Math.hypot(q[0]-a[0],q[1]-a[1]);if(w>.4)z.cutie((a[0]+q[0])/2,y,(a[1]+q[1])/2,Math.atan2(-(q[1]-a[1]),q[0]-a[0]),w/2+g*.9,hy,g,L,c,{jos:1})});
  // acoperiș: fiecare muchie urcă la coamă
  const invelis=(H,ri,c,r0,r1,L=S.TABLA)=>{const cm=p=>{const t=Math.min(r1,Math.max(r0,loc(p)[0]));return k.P(t,H+ri,0)},af=p=>{const l=loc(p),d=Math.hypot(...l)||1;return k.P(l[0]*(1+.42/d),H-.08,l[1]*(1+.42/d))};ed((a,q)=>{const p=af(a),s=af(q),u=cm(q),v=cm(a),w=p.distanceTo(s);if(u.distanceTo(v)<.05){const f=loc(a)[0]<r0+.6&&loc(q)[0]<r0+.6;z.tri(p,s,u,f?S.TENCUIALA:L,f?o.zid:c,[0,0],[w,0],[w/2,p.distanceTo(u)])}else z.quad(p,s,u,v,L,c)})};
  if(o.n==='santier'){const CR=[.92,.52,.40],BT=[.60,.59,.56],gol=[.035,.032,.03];
    ed((a,q)=>{const w=Math.hypot(q[0]-a[0],q[1]-a[1]),u=[(q[0]-a[0])/w,(q[1]-a[1])/w],n=[-u[1],u[0]],an=Math.atan2(-u[1],u[0]),bx=(t,y,e,hw,hy,hn,L,c,x)=>z.cutie(a[0]+u[0]*t+n[0]*e,y,a[1]+u[1]*t+n[1]*e,an,hw,hy,hn,L,c,x);
      z.perete(a[0],a[1],q[0],q[1],0,9.4,S.CARAMIDA,CR);for(const y of[.35,4.5,9.2])bx(w/2,y,.05,w/2+.06,y<1?.35:.24,.12,S.BETON,BT);const m=Math.max(1,Math.round(w/3.6));for(let j=0;j<=m;j++)bx(Math.min(w-.12,Math.max(.12,j*w/m)),4.7,.06,.19,4.7,.13,S.BETON,BT);
      if(w>2.4)for(let j=0;j<m;j++)for(const [y,h] of[[.9,2.1],[5.3,2.3]]){const t=(j+.5)*w/m,r=Math.min(.78,w/m*.28);bx(t,y+h/2,.02,r,h/2,.03,S.TENCUIALA,gol);for(let e=0;e<5;e++){const c0=Math.cos(e/5*1.45),h0=Math.sin((e+.5)/5*1.5)*r;bx(t,y+h+h0,.02,r*c0,r*.11,.03,S.TENCUIALA,gol)}bx(t,y-.08,.08,r+.12,.07,.1,S.BETON,BT)}});
    z.plan([P],9.4,S.BETON,BT);const cup=(b,r,h)=>{k.strung(-b,.6,[[r,9.4],[r,9.4+h]],16,S.CARAMIDA,CR);k.strung(-b,.6,[[r+.16,9.4+h],[r+.16,9.4+h+.35]],16,S.BETON,BT);for(let i=0;i<8;i++){const t=i/8*6.283;k.strung(-b+Math.cos(t)*(r-.05),.6+Math.sin(t)*(r-.05),[[.34,9.8],[.34,9.4+h-.45],[0,9.4+h-.15]],8,S.TENCUIALA,gol)}const pr=[];for(let i=0;i<=8;i++){const t=i/8*Math.PI/2;pr.push([(r+.1)*Math.cos(t),9.75+h+r*.72*Math.sin(t)])}k.strung(-b,.6,pr,22,S.BETON,[.66,.65,.62])};
    cup(1.2,4.3,2.6);cup(-9.4,3.5,2.1);for(let i=0;i<9;i++){const p=k.P(-14.6+(i%2)*.2,0,-3+i*.8);det.cutie(p.x,9.4+.45,p.z,i,.012,.5,.012,S.VOPSEA,[.32,.15,.08])}
    // schelă din lemn pe o latură, palet cu cărămizi
    {const b=-10.7;for(let i=0;i<5;i++)for(const d of[0,1.1])k.cut(2.4+i*2.5,4.2,b-d,.05,4.2,.05,S.VOPSEA,[.62,.5,.36]);for(const y of[2.2,4.4,6.6])k.cut(7.4,y,b-.55,5.1,.03,.6,S.VOPSEA,[.66,.54,.4],{jos:1})}
    for(const [a,b] of[[17.6,-6],[18,-2.4]])k.cut(a,.5,b,.6,.5,.5,S.CARAMIDA,CR);return}
  if(o.n==='harul'){const CR=[1.0,.90,.70],H=3.7;ed((a,q,i)=>{const w=Math.hypot(q[0]-a[0],q[1]-a[1]);z.perete(a[0],a[1],q[0],q[1],0,.55,S.PIATRA,[.6,.57,.53]);z.perete(a[0],a[1],q[0],q[1],.55,H,S.TENCUIALA,CR,[w>2?1:0,1,0,.31],0);for(const p of[a,q])z.cutie(p[0],H/2,p[1],Math.atan2(-(q[1]-a[1]),q[0]-a[0]),.24,H/2,.24,S.TENCUIALA,ROSU)});brau(H-.14,.14,.12,ROSU);brau(.62,.07,.09,ROSU);
    for(const [x,hx,b,hb] of[[1,10.7,-3.3,2.9],[-4.9,6.7,3.2,3]]){const p=k.P(x,0,b);patruApe(z,{cx:p.x,cz:p.z,hx,hz:hb+.1,ang},H,2,S.TABLA,[.55,.57,.6],.4)}k.cut(-11.95,2.65,.4,.05,.38,1.7,S.TENCUIALA,[.95,.94,.9]);k.cut(-12.02,2.65,.4,.02,.3,1.55,S.VOPSEA,[.16,.10,.08]);k.cut(-12.02,2.65,.4,.03,.22,1.4,S.TENCUIALA,[.95,.94,.9]);return}
  const H=o.h;ed((a,q)=>{z.perete(a[0],a[1],q[0],q[1],0,.75,S.PIATRA,[.66,.63,.58]);z.perete(a[0],a[1],q[0],q[1],.75,H,S.TENCUIALA,o.zid,[7,1,0,seed],.0)});
  brau(.8,.08,.1,o.br);brau(H-1,.09,.07,o.br);brau(H-.12,.17,.2,o.br===ROSU?ROSU:ALB);if(o.br===ROSU)brau(H-1.45,.05,.05,ROSU);
  // stâlpii de colț
  ed((a,q)=>{z.cutie(a[0],H/2,a[1],Math.atan2(-(q[1]-a[1]),q[0]-a[0]),.2,H/2,.2,S.TENCUIALA,o.br===ROSU?ROSU:o.zid)});
  invelis(H,o.ri,o.ac,a0,a1-R.hz*.95);
  if(o.brat)for(const s of[1,-1]){const b=s*(R.hz-.6),h=o.brat,Y=H+.05;const p=(x,y,t)=>k.P(x,y,t),e=s*(R.hz+.45),v=[p(-h,Y,e),p(h,Y,e),p(0,Y+2.1,e)];s>0?z.tri(v[0],v[1],v[2],S.TENCUIALA,ALB,[0,0],[2*h,0],[h,2.1]):z.tri(v[1],v[0],v[2],S.TENCUIALA,ALB,[0,0],[2*h,0],[h,2.1]);const w=p(0,Y+2.1,s*1.2),l=p(-h,Y,s*1.2),r=p(h,Y,s*1.2);if(s>0){z.quad(v[1],r,w,v[2],S.TABLA,o.ac);z.quad(l,v[0],v[2],w,S.TABLA,o.ac)}else{z.quad(r,v[1],v[2],w,S.TABLA,o.ac);z.quad(v[0],l,w,v[2],S.TABLA,o.ac)}}
  // intrarea: treaptă, ușă de lemn în arc, eventual pridvor cu fronton
  {const pr=o.pridvor?2.6:.0,X=a0-pr;k.cut(X-.6,.1,0,1,.1,2.3,S.PIATRA,[.75,.72,.66]);k.cut(X-.2,.22,0,.7,.1,1.9,S.PIATRA,[.75,.72,.66]);
    if(pr){for(const b of[-2.1,2.1])k.strung(X+.35,b,[[.3,0],[.3,.5],[.2,.6],[.2,2.9],[.32,3.1],[.32,3.3]],14,S.TENCUIALA,o.zid);k.cut(a0-pr/2,3.5,0,pr/2+.1,.22,2.5,S.TENCUIALA,o.zid,{jos:1});k.cut(a0-pr/2,3.76,0,pr/2+.2,.06,2.6,S.TENCUIALA,o.br);
      const f=[k.P(X-.1,3.8,-2.6),k.P(X-.1,3.8,2.6),k.P(X-.1,5.2,0)],g=[k.P(a0,3.8,-2.6),k.P(a0,3.8,2.6),k.P(a0,5.2,0)];z.tri(f[0],f[1],f[2],S.TENCUIALA,o.icoana?[.95,.62,.16]:o.zid,[0,0],[5.2,0],[2.6,1.4]);z.quad(f[1],g[1],g[2],f[2],S.TABLA,o.ac);z.quad(g[0],f[0],f[2],g[2],S.TABLA,o.ac);
      if(o.icoana){k.strung(X-.16,0,[[.0,4.0],[.34,4.02],[.34,4.55],[0,4.75]],12,S.TENCUIALA,[.42,.10,.08]);for(const b of[-.8,.8])k.cut(X-.14,4.22,b,.02,.2,.13,S.TENCUIALA,[.14,.22,.42])}}
    k.cut(a0-.05,1.35,0,.06,1.3,.95,S.VOPSEA,[.42,.24,.13]);k.cut(a0-.03,1.5,0,.05,1.6,1.15,S.TENCUIALA,o.br);k.cut(a0-.13,1.35,0,.02,1.25,.02,S.VOPSEA,[.1,.05,.03]);for(const b of[-.45,.45])k.cut(a0-.12,1.7,b,.02,.3,.28,S.VOPSEA,[.30,.16,.08])}
  for(const [a,b,r,h,t] of o.turle){const p=k.P(a,0,b);let y=H+Math.max(.6,o.ri*(1-Math.abs(b)/(R.hz+.4)))-1.1;
    if(t==='mic'){k.cut(a,(H+3)/2,0,1.75,(H+3)/2,1.75,S.TENCUIALA,o.zid);y=H+2.8;turla(z,p.x,p.z,y,r,h-3,o.zid,{ang:ang+1.57,bulb:1.05,cap:[.13,.13,.15]});continue}
    if(t==='con'){const br=.16;z.strung(p.x,p.z,[[r*1.3,y],[r*1.3,y+.9],[r,y+1.05],[r,y+h],[r*1.22,y+h+.1],[r*1.22,y+h+.35]],8,S.TENCUIALA,[.93,.93,.92],{fatetat:1,a0:ang+Math.PI/8,f:[7,1,0,.4],fj:2});
      for(let i=0;i<8;i++){const g=ang+Math.PI/8+i*Math.PI/4;z.cutie(p.x+Math.cos(g)*r*.98,y+h/2+.5,p.z-Math.sin(g)*r*.98,g,br*.6,h/2-.5,br*.6,S.TENCUIALA,ALB)}
      const T=y+h+.35;z.strung(p.x,p.z,[[r*1.35,T],[r*.55,T+1.0],[.12,T+1.75],[.05,T+2.1]],8,S.TABLA,o.ac,{a0:ang+Math.PI/8});cruce(z,p.x,T+2,p.z,.8,ang+1.57);continue}
    turla(z,p.x,p.z,y,r,h,t==='arg'&&r>2?[.80,.82,.85]:o.zid,{ang:ang+1.57,bulb:t==='bulb'?1:.9,cap:t==='arg'?[.80,.84,.9]:[.42,.44,.47]})}
}
// clopotnițele separate, lângă porți
export function clopotnite(z,d,oras){
  const una=(x,zz,ang,o)=>{const k=new Cadru(z,x,zz,ang),w=o.w,h=o.h,H=o.H;
    if(o.jos){k.cut(0,h/2,0,w,h/2,w,S.TENCUIALA,ALB);k.cut(0,.35,0,w+.08,.35,w+.08,S.PIATRA,[.66,.63,.58]);k.cut(-w-.02,1.2,0,.05,1.05,.5,S.VOPSEA,[.36,.2,.11]);if(o.placa)k.cut(-w-.03,2.75,0,.03,.3,.7,S.PIATRA,[1.05,1.03,.98])}
    else{for(const a of[-1,1])for(const b of[-1,1])k.cut(a*(w-.26),h/2,b*(w-.26),.26,h/2,.26,S.TENCUIALA,ALB);k.cut(0,.1,0,w+.3,.1,w+.3,S.PIATRA,[.75,.72,.66])}
    k.cut(0,h+.09,0,w+.16,.1,w+.16,S.TENCUIALA,o.br,{jos:1});for(const a of[-1,1])for(const b of[-1,1])k.cut(a*(w-.27),(h+H)/2,b*(w-.27),.27,(H-h)/2,.27,S.TENCUIALA,ALB);
    // arcadele deschise: buiandrug din trepte de arc
    const arc=(y0,y1)=>{const L=w-.54;for(const s of[-1,1])for(const r of[0,1])for(let i=0;i<7;i++){const t=-1+(i+.5)*2/7,g=Math.sqrt(1-t*t)*L,b=y1-.25-L+g,m=(b+y1)/2;if(r)k.cut(t*L,m,s*(w-.14),L/7+.004,(y1-b)/2,.12,S.TENCUIALA,ALB,{jos:1});else k.cut(s*(w-.14),m,t*L,.12,(y1-b)/2,L/7+.004,S.TENCUIALA,ALB,{jos:1})}};arc(h,H);if(!o.jos)arc(0,h);
    if(o.dungi)for(let y=.9;y<H-.2;y+=.62)if(Math.abs(y-h)>.25)for(const a of[-1,1])for(const b of[-1,1])o.jos&&y<h?k.cut(0,y,0,w+.02,.09,w+.02,S.TENCUIALA,ROSU):k.cut(a*(w-.27),y,b*(w-.27),.285,.09,.285,S.TENCUIALA,ROSU);
    k.cut(0,H+.12,0,w+.3,.13,w+.3,S.TENCUIALA,o.br,{jos:1});k.strung(0,0,[[.42,H-1.15],[.4,H-1.05],[.27,H-.7],[.2,H-.35],[0,H-.25]],16,S.VOPSEA,[.34,.24,.10]);k.cut(0,H-.18,0,w-.3,.06,.06,S.VOPSEA,[.4,.28,.18]);
    let T;if(o.ac==='ape'){patruApe(z,{cx:x,cz:zz,hx:w+.01,hz:w,ang},H+.25,1.7,S.TABLA,o.c,.55);T=H+1.9}else{const pr=o.ac==='clopot'?[[w*1.5,H+.2],[w*1.12,H+.6],[w*.86,H+1.3],[w*.62,H+2],[w*.25,H+2.6],[.06,H+3]]:[[w*1.4,H+.2],[w*1.3,H+.75],[w*1.02,H+1.3],[w*.6,H+1.7],[.06,H+1.95]];z.strung(x,zz,pr,o.ac==='clopot'?4:20,S.TABLA,o.c,{a0:ang+Math.PI/4,fatetat:o.ac==='clopot'?1:0});T=pr.at(-1)[1]-.05}cruce(z,x,T,zz,.6,ang+1.57);
    const q=[[-w,w],[w,w],[w,-w],[-w,-w]].map(([a,b])=>{const p=k.P(a,0,b);return[p.x,p.z]});for(let i=0;i<4;i++)oras.mu(q[i],q[(i+1)%4])};
  una(-631.4,-187.5,.187,{w:1.6,h:3.9,H:6.9,jos:1,placa:1,br:ALB,ac:'ape',c:GRI});
  una(-521.1,-603.3,.426,{w:1.55,h:3.7,H:7,jos:1,dungi:1,br:ROSU,ac:'clopot',c:[.46,.27,.17]});
  una(1058.5,806.5,.255,{w:1.7,h:3.6,H:4.9,br:[.78,.77,.74],ac:'rotund',c:ARG});
}
