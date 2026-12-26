// Mașinile: caroseria e o suprafață netedă ridicată din curbe (profil, plan, secțiune), iar geamurile, farurile, rosturile
// și barele sunt desenate la scară pe o planșă de 2048×1024, câte un strat pentru fiecare model. Fără mărci.
import * as THREE from 'three';
export const N=2048,M=1024;
// curbă monotonă prin puncte [x,y,colț]
function curba(P){const n=P.length,d=[],t=[];for(let i=0;i<n-1;i++)d.push((P[i+1][1]-P[i][1])/(P[i+1][0]-P[i][0]||1e-6));for(let i=0;i<n;i++){const a=d[i-1],b=d[i];t.push(P[i][2]?[a??b,b??a]:a===undefined?[b,b]:b===undefined?[a,a]:a*b<=0?[0,0]:(m=>[m,m])(2*a*b/(a+b)))}
  return x=>{if(x<=P[0][0])return P[0][1];if(x>=P[n-1][0])return P[n-1][1];let i=0;while(x>P[i+1][0])i++;const h=P[i+1][0]-P[i][0],s=(x-P[i][0])/h,s2=s*s,s3=s2*s;return(2*s3-3*s2+1)*P[i][1]+(s3-2*s2+s)*h*t[i][1]+(-2*s3+3*s2)*P[i+1][1]+(s3-s2)*h*t[i+1][0]}}
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
// L lungime, w semilățime, ax osii, r roată, umar linia umărului, cab profilul cabinei, bot/coada retragerea feței pe înălțime, inc înclinarea geamurilor laterale
export const MODELE={
  logan:{L:4.25,w:.868,r:.302,ax:[.80,3.43],janta:'capac',umar:[[0,.66],[.10,.715],[.45,.80],[1.10,.905],[1.9,.945],[3.3,.99],[3.75,1.0],[4.10,.985],[4.25,.93]],cor:.05,
    cab:[[.98,.90,1],[1.30,1.10],[1.74,1.385],[2.02,1.475],[2.45,1.522],[2.9,1.495],[3.18,1.42],[3.46,1.22],[3.72,1.00,1]],inc:.36,Rl:.30,Rz:.17,bot:[[.18,.10],[.28,.03],[.42,0],[.52,.005],[.56,.03],[.72,.06]],coada:[[.18,.10],[.3,.02],[.45,0],[.55,.01],[.60,.04],[.95,.06]]},
  hatch:{L:4.20,w:.882,r:.316,ax:[.87,3.45],janta:'cinci',umar:[[0,.68],[.10,.74],[.45,.825],[1.12,.925],[1.9,.955],[3.3,1.0],[3.95,1.02],[4.2,.99]],cor:.05,
    cab:[[1.0,.92,1],[1.36,1.14],[1.80,1.38],[2.1,1.455],[2.55,1.482],[3.2,1.455],[3.62,1.385],[3.78,1.32],[4.10,1.00,1]],inc:.36,Rl:.34,Rz:.22,bot:[[.18,.10],[.28,.03],[.42,0],[.55,.02],[.74,.09]],coada:[[.18,.10],[.3,.03],[.46,0],[.6,.03],[1.0,.07]]},
  clio:{L:4.06,w:.866,r:.312,ax:[.84,3.43],janta:'zece',umar:[[0,.70],[.10,.765],[.45,.86],[1.0,.945],[1.9,.965],[3.0,1.03],[3.75,1.07],[4.06,1.03]],cor:.055,
    cab:[[.86,.94,1],[1.25,1.16],[1.72,1.375],[2.05,1.435],[2.4,1.448],[3.0,1.41],[3.5,1.335],[3.68,1.28],[3.98,1.05,1]],inc:.40,Rl:.38,Rz:.26,bot:[[.18,.11],[.28,.03],[.42,0],[.55,.02],[.76,.12]],coada:[[.18,.10],[.3,.03],[.46,0],[.62,.04],[1.03,.09]]},
  suv:{L:4.31,w:.90,r:.348,ax:[.82,3.49],janta:'cinci',umar:[[0,.84],[.08,.90],[.45,.975],[1.1,1.035],[1.9,1.055],[3.2,1.09],[4.0,1.10],[4.31,1.06]],cor:.05,plastic:1,
    cab:[[1.02,1.03,1],[1.36,1.25],[1.78,1.51],[2.1,1.605],[2.6,1.635],[3.3,1.61],[3.85,1.545],[3.98,1.49],[4.22,1.10,1]],inc:.33,Rl:.28,Rz:.17,bot:[[.22,.16],[.34,.05],[.50,0],[.66,.01],[.90,.06]],coada:[[.22,.14],[.36,.03],[.5,0],[.62,.03],[1.07,.06]],sina:1},
  suvm:{L:4.66,w:.935,r:.365,ax:[.84,3.71],janta:'cinci',umar:[[0,.80],[.10,.87],[.45,.965],[1.2,1.045],[2,1.06],[3.4,1.10],[4.3,1.11],[4.66,1.05]],cor:.06,plastic:.6,
    cab:[[1.12,1.04,1],[1.5,1.27],[1.95,1.51],[2.3,1.60],[2.8,1.632],[3.5,1.60],[4.05,1.52],[4.2,1.46],[4.55,1.10,1]],inc:.38,Rl:.38,Rz:.25,bot:[[.22,.14],[.34,.05],[.48,0],[.62,.0],[.86,.10]],coada:[[.22,.14],[.36,.03],[.5,0],[.66,.03],[1.08,.10]],sina:1},
  break_:{L:4.60,w:.893,r:.318,ax:[.92,3.58],janta:'cinci',umar:[[0,.68],[.10,.74],[.45,.83],[1.18,.925],[1.9,.955],[3.3,.995],[4.3,1.0],[4.6,.96]],cor:.05,
    cab:[[1.08,.92,1],[1.44,1.13],[1.88,1.37],[2.2,1.445],[2.7,1.47],[3.6,1.445],[4.08,1.385],[4.2,1.33],[4.48,1.0,1]],inc:.37,Rl:.34,Rz:.22,bot:[[.18,.10],[.28,.03],[.42,0],[.55,.02],[.74,.08]],coada:[[.18,.10],[.3,.03],[.46,0],[.6,.03],[.98,.07]],sina:1},
  sedan:{L:4.64,w:.886,r:.322,ax:[.90,3.60],janta:'cinci',umar:[[0,.68],[.10,.74],[.45,.83],[1.2,.925],[1.9,.95],[3.4,1.0],[4.0,1.03],[4.45,1.03],[4.64,.98]],cor:.045,
    cab:[[1.10,.92,1],[1.5,1.14],[1.95,1.36],[2.25,1.435],[2.65,1.458],[3.1,1.435],[3.42,1.365],[3.72,1.20],[4.04,1.03,1]],inc:.40,Rl:.34,Rz:.22,bot:[[.18,.10],[.28,.03],[.42,0],[.55,.02],[.74,.09]],coada:[[.18,.10],[.3,.03],[.46,0],[.6,.03],[1.0,.08]]},
  lux:{L:4.93,w:.935,r:.352,ax:[.86,3.83],janta:'sport',umar:[[0,.64],[.10,.71],[.45,.80],[1.35,.925],[2.1,.955],[3.6,1.0],[4.3,1.04],[4.78,1.045],[4.93,.99]],cor:.05,
    cab:[[1.28,.92,1],[1.70,1.15],[2.18,1.365],[2.5,1.435],[2.95,1.455],[3.45,1.425],[3.85,1.335],[4.2,1.18],[4.50,1.045,1]],inc:.44,Rl:.38,Rz:.25,bot:[[.16,.10],[.26,.02],[.40,0],[.55,.005],[.72,.06]],coada:[[.16,.10],[.3,.02],[.46,0],[.6,.03],[1.02,.09]]},
  coupe:{L:4.66,w:.93,r:.350,ax:[.82,3.63],janta:'sport',umar:[[0,.62],[.10,.69],[.45,.785],[1.35,.905],[2.1,.935],[3.4,.985],[4.0,1.02],[4.5,1.02],[4.66,.965]],cor:.05,usi:2,
    cab:[[1.26,.90,1],[1.68,1.12],[2.14,1.315],[2.45,1.375],[2.8,1.385],[3.2,1.35],[3.6,1.26],[3.95,1.13],[4.25,1.025,1]],inc:.46,Rl:.36,Rz:.24,bot:[[.15,.10],[.26,.02],[.38,0],[.52,.005],[.70,.06]],coada:[[.15,.10],[.3,.02],[.46,0],[.6,.03],[1.0,.08]]},
  c1310:{L:4.34,w:.818,r:.298,ax:[.80,3.24],janta:'tabla',umar:[[0,.70],[.06,.765],[.45,.80],[1.2,.865],[2,.885],[3.2,.90],[4.15,.885],[4.28,.86],[4.34,.80]],cor:.035,vechi:1,
    cab:[[1.16,.865,1],[1.45,1.10],[1.72,1.32,1],[2.0,1.395],[2.4,1.415],[2.8,1.395],[3.02,1.335,1],[3.40,.895,1]],inc:.24,Rl:.07,Rz:.045,bow:.03,bot:[[.18,.10],[.36,.02],[.5,.01],[.76,0]],coada:[[.18,.08],[.36,.01],[.5,0],[.86,.02]]},
  matiz:{L:3.50,w:.745,r:.268,ax:[.62,2.96],janta:'capac',umar:[[0,.68],[.08,.75],[.3,.83],[.85,.92],[1.6,.95],[2.7,.985],[3.3,.985],[3.5,.94]],cor:.06,
    cab:[[.72,.90,1],[1.05,1.16],[1.42,1.40],[1.75,1.475],[2.2,1.485],[2.85,1.45],[3.14,1.385],[3.24,1.32],[3.42,.97,1]],inc:.28,Rl:.32,Rz:.20,bot:[[.18,.09],[.28,.02],[.42,0],[.55,.02],[.75,.09]],coada:[[.18,.09],[.3,.02],[.46,0],[.6,.03],[.96,.06]]},
  furgon:{L:4.38,w:.90,r:.316,ax:[.86,3.67],janta:'capac',umar:[[0,.76],[.10,.83],[.4,.925],[.95,1.03],[1.8,1.055],[3.4,1.07],[4.38,1.07]],cor:.055,furg:1,
    cab:[[.80,1.0,1],[1.12,1.24],[1.60,1.60],[1.88,1.74],[2.3,1.805],[3.4,1.81],[4.12,1.785],[4.24,1.72],[4.34,1.10,1]],inc:.17,Rl:.30,Rz:.18,bot:[[.18,.10],[.3,.02],[.45,0],[.6,.015],[.82,.08]],coada:[[.18,.06],[.35,0],[.5,0],[1.07,.02]]},
  duba:{L:4.78,w:.952,r:.332,ax:[.86,3.96],janta:'capac',umar:[[0,.80],[.10,.88],[.35,.985],[.80,1.115],[1.6,1.15],[3.4,1.15],[4.78,1.15]],cor:.06,furg:1,
    cab:[[.62,1.09,1],[.95,1.36],[1.36,1.70],[1.62,1.86],[2.0,1.945],[3.2,1.965],[4.54,1.945],[4.66,1.88],[4.75,1.18,1]],inc:.13,Rl:.40,Rz:.27,bot:[[.18,.10],[.3,.02],[.45,0],[.62,.02],[.90,.13]],coada:[[.18,.05],[.35,0],[.5,0],[1.15,.015]]},
  camion:{L:5.35,Lc:2.02,w:.93,r:.325,ax:[.84,4.15],janta:'tabla',umar:[[0,.78],[.10,.86],[.35,.96],[.80,1.08],[1.5,1.10],[2.02,1.10]],cor:.06,furg:1,
    cab:[[.62,1.05,1],[.95,1.31],[1.36,1.64],[1.62,1.80],[1.8,1.85],[1.98,1.86],[2.0,1.86,1]],inc:.13,Rl:.38,Rz:.25,bot:[[.18,.10],[.3,.02],[.45,0],[.62,.02],[.90,.12]],coada:[[.18,0],[1.1,0]],cutie:1}};
export const NUME=Object.keys(MODELE);
// ------------------------------------------------ geometria de bază
function forma(m){if(m.F)return m.F;const Lc=m.Lc||m.L,B0=m.bow??.10,B1=m.Lc?0:m.vechi?.015:.06,x0=B0,x1=Lc-B1,umar=curba(m.umar),cab=curba(m.cab),bot=curba(m.bot),coada=curba(m.coada),c0=m.cab[0][0],c1=m.cab.at(-1)[0],xm=(c0+c1)/2;
  // lățimea în plan: umflată la mijloc, cu colțuri rotunjite la capete
  const Rl=m.Rl,Rz=m.Rz,plan=curba([[0,m.w*(m.vechi?.965:.945)],[Lc*.22,m.w*.992],[Lc*.5,m.w],[Lc*.8,m.w*(m.furg?1:.985)],[Lc,m.w*(m.vechi?.95:m.furg?.985:.92)]]),
    col=(d,l,z)=>d<l?z*(1-Math.sqrt(Math.max(0,1-(1-d/l)**2))):0,lat=x=>plan(x)-col(x-x0,Rl,Rz)-(m.Lc?0:col(x1-x,m.furg?.12:Rl,m.furg?.07:Rz));
  const sect=curba(m.vechi?[[0,.94],[.06,.975],[.45,1,1],[.62,1.0,1],[.9,.985],[1,.955]]:[[0,.935],[.05,.965],[.28,.985],[.50,.998],[.66,1.004],[.80,.992],[.93,.968],[1,.935]]),jp=.20;
  const jos=x=>{let y=jp+.05*Math.max(0,1-Math.min(x-x0,m.Lc?9:x1-x)/.45)**2;for(const a of m.ax){const d=Math.abs(x-a),R=m.r+.055;if(d<R)y=Math.max(y,m.r+Math.sqrt(R*R-d*d))}return y};
  const semi=(x,y)=>{let u=0;for(const a of m.ax)u=Math.max(u,1-Math.abs(x-a)/(m.r+.24));u=u>0?u*u*(3-2*u):0;const k=cl((y-jp)/(umar(x)-jp),0,1);return lat(x)*sect(k)+u*(m.vechi?.006:.020)*cl(1.5-k*1.5,0,1)};
  const cz=m.furg?.16:.24,yc=(x,z)=>{const s=x+(x<xm?-1:m.furg?0:.6)*cz*z*z;return s<=c0||s>=c1?-1:cab(s)};
  const nas=(x,y,q)=>{const a=x-x0,b=x1-x,k=m.vechi?.12:.40;if(a<k){const f=(1-a/k)**2;return x+(bot(y)-B0*(1-q*q))*f}if(b<k&&!m.Lc){const f=(1-b/k)**2;return x-(coada(y)-B1*(1-q*q))*f}return x};
  // lungimea desfășurată pe acoperiș și pe colțuri
  const S=[0];const H=x=>Math.max(umar(x)+m.cor,yc(x,0));for(let i=1;i<=600;i++){const a=Lc*(i-1)/600,b=Lc*i/600;S.push(S[i-1]+Math.hypot(b-a,H(b)-H(a)))}const desf=x=>{const t=cl(x/Lc*600,0,600),i=Math.min(599,t|0);return lerp(S[i],S[i+1],t-i)};
  const colt=e=>{const w0=lat(e?x1:x0);let u=w0,x=0,p=w0;const T=[[0,w0]];while(u<1.24&&x<1){x+=.01;const w=lat(e?x1-x:x0+x);u+=Math.hypot(.01,w-p);p=w;T.push([x,u])}return{w0,T,X:x,u:d=>{const i=cl(d/.01,0,T.length-1.001),k=i|0;return lerp(T[k][1],T[k+1][1],i-k)}}};
  const F={Lc,x0,x1,umar,lat,jos,semi,yc,nas,desf,c0,c1,xm,SM:S[600],ca:colt(0),cb:colt(1),B0,B1};
  // jgheabul: unde se întâlnește geamul lateral cu acoperișul sau cu parbrizul
  F.jgheab=x=>{const yB=umar(x),wB=semi(x,yB);let z=wB-.022,y=yB;for(let i=0;i<7;i++){y=yc(x,z)-(m.furg?.035:.045);z=wB-.022-Math.max(0,y-yB)*m.inc}return y>yB+.004?[y,z,yB,wB]:[yB,wB,yB,wB]};
  // planșa: coordonate în metri → texel
  const ks=Math.min((N-8)/Lc,592/((m.furg?1.98:m.L>4.2&&m.w>.9?1.66:1.55)-.14));F.ks=ks;F.uvS=(x,y)=>[4+x*ks,596-(y-.14)*ks];const kf=[440/1.25,424/1.12];F.kf=kf;F.uvF=(u,y,e)=>[(e?440:0)+u*kf[0],1024-(y-.14)*kf[1]];const kt=[900/F.SM,424/.95];F.kt=kt;F.uvT=(s,z)=>[1148+s*kt[0],1024-z*kt[1]];
  F.uvR=[1012,732,124];F.uvN=[884,868,256,56];return m.F=F}
class Plasa{constructor(){this.p=[];this.u=[];this.c=[];this.k=[];this.s=[]}// p poziție, u uv, c culoare, k cod material (sau −1: din planșă), s: −1 fața de jos
  q(a,b,c,d,ua,ub,uc,ud,inv){const A=[[a,ua],[b,ub],[c,uc],[a,ua],[c,uc],[d,ud]];if(inv){[A[1],A[2]]=[A[2],A[1]];[A[4],A[5]]=[A[5],A[4]]}for(const [v,u] of A){this.p.push(...v);this.u.push(u[0]/N,u[1]/M);this.c.push(1,1,1);this.k.push(-1)}}
  f(a,b,c,d,col,cod,inv){const A=[a,b,c,a,c,d];if(inv){[A[1],A[2]]=[A[2],A[1]];[A[4],A[5]]=[A[5],A[4]]}for(const v of A){this.p.push(...v);this.u.push(0,0);this.c.push(...col);this.k.push(cod)}}
  cutie(x,y,z,hx,hy,hz,c,cod){const P=(a,b,d)=>[x+a*hx,y+b*hy,z+d*hz];for(const q of[[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]],[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]],[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]])this.f(...q.map(v=>P(...v)),c,cod)}}
export const inaltimeNr=(n,e)=>{const m=MODELE[n];return e?m.furg?.62:m.vechi?.50:m.umar.length>8?.74:.72:.40};
const VOP=1,MAT=.66,LUC=.33,GEAM=0,NEGRU=[.016,.016,.017];
// niv: 0 de aproape, 2 mediu, 1 departe, 3 foarte departe
export function construieste(nume,niv=0){const m=MODELE[nume],F=forma(m),V=new Plasa(),{Lc,x0,x1,umar,semi,jos,yc,nas,desf,ca,cb}=F,g=[0,2,1,3][niv]??0/* 0..3, tot mai rar */;
  const st=new Set([x0,x1]);const ns=[52,26,13,7][g];for(let i=1;i<ns;i++)st.add(lerp(x0,x1,i/ns));for(let i=1;i<=[8,5,3,1][g];i++){const d=.40*(i/[8,5,3,1][g])**1.6;st.add(x0+d);if(!m.Lc)st.add(x1-d)}
  for(const a of m.ax)if(a<Lc)for(let i=-8;i<=8;i+=[1,2,4,8][g])st.add(a+(m.r+.055)*Math.sin(i/8*Math.PI/2)*(Math.abs(i)===8?1.001:1));if(g<3)for(const c of m.cab)st.add(c[0]);else for(const i of[0,3,5,m.cab.length-1])st.add(m.cab[Math.min(i,m.cab.length-1)][0]);
  // parbrizul e bombat: și marginea lui are nevoie de secțiuni dese
  if(g<2)for(let i=1;i<10;i++){st.add(F.c0+i*.055);if(!m.Lc)st.add(F.c1-i*.05)}
  const xa=x0+ca.X,xb=x1-cb.X;if(g<3){st.add(xa);if(!m.Lc)st.add(xb)}const prag=[.006,.02,.05,.16][g],X=[...st].filter(x=>x>=x0&&x<=x1).sort((a,b)=>a-b).filter((x,i,A)=>!i||x-A[i-1]>prag||x===x1||x===xa||x===xb);
  const kj=[[0,.05,.16,.28,.40,.52,.62,.72,.82,.92,1],[0,.08,.3,.55,.8,.93,1],[0,.4,.8,1],[0,1]][g],qs=[[1,.97,.88,.72,.5,.25,0],[1,.94,.7,.35,0],[1,.6,0],[1,0]][g],ks=[[.0,.33,.66,1],[0,.5,1],[0,1],[0,1]][g],nj=kj.length,nk=ks.length;
  // o secțiune: [y, z, q] de jos până în ax; q = poziția pe lățime, pentru bombarea botului
  const sec=x=>{const yB=umar(x),b=Math.min(jos(x),yB-.06),R=[];for(const k of kj){const y=lerp(b,yB,k);R.push([y,semi(x,y),1])}const [yG,zG]=F.jgheab(x);for(let i=1;i<nk;i++)R.push([lerp(yB,yG,ks[i]),yG>yB+.004?lerp(R[nj-1][1]-.022,zG,ks[i]):zG,1]);
    for(let i=1;i<qs.length;i++){const q=qs[i],z=zG*q,hc=umar(x)+m.cor*(1-Math.abs(q)**(m.vechi?6:3.2)),c=yc(x,z)-(m.furg?.035:.045)*q**4;R.push([Math.max(hc,c),z,q])}return R};
  const Q=X.map(sec),v=(i,j,s)=>{const [y,z,q]=Q[i][j];return[nas(X[i],y,q),y,s*z]},nt=nj-1+nk-1;
  for(let i=0;i<X.length-1;i++)for(let j=0;j<Q[i].length-1;j++)for(const s of[1,-1]){const P=[v(i,j,s),v(i+1,j,s),v(i+1,j+1,s),v(i,j+1,s)],xm=(X[i]+X[i+1])/2,I=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]];let U;
    if(j<nj-1&&xm<xa&&g<3)U=I.map(([a,b])=>F.uvF(ca.u(X[a]-x0),Q[a][b][0],0));else if(j<nj-1&&xm>xb&&!m.Lc&&g<3)U=I.map(([a,b])=>F.uvF(cb.u(x1-X[a]),Q[a][b][0],1));else if(j<nt)U=P.map(p=>F.uvS(p[0],p[1]));else U=I.map(([a,b])=>F.uvT(desf(X[a]),Q[a][b][1]));
    V.q(...P,...U,s<0)}
  // capetele: fața și spatele, prinse exact de prima și ultima secțiune
  for(const e of[0,1]){const i=e?X.length-1:0,S=Q[i],w0=(e?cb:ca).w0,qr=[...qs].reverse(),T=qs.map((_,k)=>S[nt+k]).reverse();const P=(r,c)=>{const [yr,zr]=S[r],q=qr[c],t=cl((yr-S[0][0])/(S[nj-1][0]-S[0][0]),0,1)**3,y=yr+(T[c][0]-S[nj-1][0])*t;return[nas(e?x1:x0,y,q),y,zr*q]};
    for(let r=0;r<nj-1;r++)for(let c=0;c<qr.length-1;c++)for(const s of[1,-1]){const A=[P(r,c),P(r,c+1),P(r+1,c+1),P(r+1,c)].map(p=>[p[0],p[1],p[2]*s]),U=A.map((p,k)=>F.uvF(qr[c+(k===1||k===2?1:0)]*w0,p[1],e));if(m.Lc&&e)V.f(...A,NEGRU,MAT,s>0);else V.q(...A,...U,(s>0)!==(e===0))}
    if(m.Lc&&e){const L=S.slice(nj-1);for(let k=0;k<L.length-1;k++)for(const s of[1,-1])V.f([x1,L[k][0],0],[x1,L[k][0],s*L[k][1]],[x1,L[k+1][0],s*L[k+1][1]],[x1,L[k+1][0],0],[1,1,1],VOP,s>0)}}
  const D=V,L=m.L;
  // podeaua și aripile interioare
  D.f([x0+.1,.21,-m.w*.8],[x0+.1,.21,m.w*.8],[x1-.05,.21,m.w*.8],[x1-.05,.21,-m.w*.8],NEGRU,MAT,true);
  if(g<3)for(const a of m.ax)if(a<Lc)for(const s of[1,-1]){const n=[14,8,5][g],R=m.r+.055;for(let k=0;k<n;k++){const t=k/n*Math.PI,u=(k+1)/n*Math.PI,W=semi(a,m.r+R*.8)*.975,P=(t,z)=>[a+Math.cos(t)*R,Math.max(m.r+Math.sin(t)*R,.2),s*z];D.f(P(t,W),P(u,W),P(u,W-.34),P(t,W-.34),[.009,.009,.009],MAT,s<0)}
    // buza aripii, întoarsă înăuntru
    if(g===0)for(let k=0;k<n;k++){const t=k/n*Math.PI,u=(k+1)/n*Math.PI,E=(t,r,o)=>{const x=a+Math.cos(t)*r,y=Math.max(m.r+Math.sin(t)*r,.205);return[x,y,s*(semi(x,y)+o)]},pl=m.plastic,c=pl?[.028,.028,.03]:[1,1,1],r1=pl?.055:.014;D.f(E(t,R+r1,.001),E(u,R+r1,.001),E(u,R,.010),E(t,R,.010),c,pl?MAT:VOP,s>0);D.f(E(t,R,.010),E(u,R,.010),E(u,R-.004,-.05),E(t,R-.004,-.05),c.map(v=>v*.5),pl?MAT:VOP,s>0)}}
  // roțile: anvelopă strunjită și janta desenată pe planșă
  const roata=(a,s,W,dub)=>{const n=[28,16,9,6][g],r=m.r,z0=s*W,PR=g>1?[[.66,0],[.97,-.012],[1,-.05],[1,-.19]]:[[.665,-.004],[.70,.004],[.84,.010],[.95,.002],[.99,-.018],[1,-.04],[1,-.17],[.95,-.2]],P=(t,k)=>[a+Math.cos(t)*r*PR[k][0],r+Math.sin(t)*r*PR[k][0],z0+s*PR[k][1]],[cx,cy,cr]=F.uvR,UR=(t,q)=>[cx+Math.cos(t)*cr*q,cy-Math.sin(t)*cr*q],C=(t,q,o)=>[a+Math.cos(t)*r*.665*q,r+Math.sin(t)*r*.665*q,z0+s*o];
    for(let i=0;i<n;i++){const t=i/n*6.28319,u=(i+1)/n*6.28319;for(let k=0;k<PR.length-1;k++)D.f(P(t,k),P(u,k),P(u,k+1),P(t,k+1),k<2&&g<2?[.026,.026,.027]:[.018,.018,.019],MAT,s>0);
      if(g<3){D.q(C(t,1,-.004),C(u,1,-.004),C(u,.9,-.022),C(t,.9,-.022),UR(t,1),UR(u,1),UR(u,.9),UR(t,.9),s<0);D.q(C(t,.9,-.022),C(u,.9,-.022),C(u,0,-.006),C(t,0,-.006),UR(t,.9),UR(u,.9),UR(u,0),UR(t,0),s<0)}else D.f(C(t,1,0),C(u,1,0),C(u,0,0),C(t,0,0),[.22,.22,.23],LUC,s<0)}};
  for(const a of m.ax)for(const s of[1,-1])roata(a,s,(a<Lc?semi(a,m.r+.3):.90)-.028);
  // oglinzile
  const ou=(x,y,z,rx,ry,rz,c,cod)=>{const n=[12,8,5,3][g],k=[6,4,3,2][g],sg=v=>Math.sign(v)*Math.abs(v)**.62,P=(i,j)=>{const a=i/n*6.28319,b=-Math.PI/2+j/k*Math.PI;return[x+rx*sg(Math.cos(a))*sg(Math.cos(b)),y+ry*sg(Math.sin(b)),z+rz*sg(Math.sin(a))*sg(Math.cos(b))]};for(let i=0;i<n;i++)for(let j=0;j<k;j++)D.f(P(i+1,j),P(i,j),P(i,j+1),P(i+1,j+1),c,cod)};
  if(g<3)for(const s of[1,-1]){const ox=F.c0+(m.furg?.52:m.vechi?.30:.56),oy=umar(ox)+(m.furg?.20:.075),oz=semi(ox,umar(ox))-.02,al=m.furg?.14:.066;ou(ox,oy,s*(oz+.125),.06,al,.095,m.vechi||m.plastic===1||m.furg?[.03,.03,.032]:[1,1,1],m.vechi||m.plastic===1||m.furg?MAT:VOP);if(g<2){D.cutie(ox+.057,oy,s*(oz+.125),.004,al*.78,.075,[.10,.12,.14],LUC);D.cutie(ox+.0,oy-al*.8,s*(oz+.035),.035,.014,.055,NEGRU,MAT)}}
  // barele de pe acoperiș, antena, eșapamentul
  if(m.sina&&g<2)for(const s of[1,-1]){const a=F.c0+1.05,b=F.c1-.55,k=6;for(let i=0;i<k;i++){const A=lerp(a,b,i/k),B=lerp(a,b,(i+1)/k),ga=F.jgheab(A),gb=F.jgheab(B),h=x=>x<=a+1e-3||x>=b-1e-3?0:.045,p=(x,G,dy,dz)=>[x,G[0]+.012+h(x)+dy,s*(G[1]-.05+dz)];for(const [d1,e1,d2,e2] of[[0,.012,.022,.012],[.022,.012,.022,-.012],[.022,-.012,0,-.012]])D.f(p(A,ga,d1,e1),p(B,gb,d1,e1),p(B,gb,d2,e2),p(A,ga,d2,e2),m.plastic===1?[.03,.03,.03]:[.42,.43,.45],m.plastic===1?MAT:LUC,s<0)}}
  if(g===0){const ax=m.furg?F.c0+1.2:F.c1-(m.umar.length>8?1.15:.75);D.cutie(ax,yc(ax,0)+.05,0,.012,.05,.006,NEGRU,MAT);if(!m.Lc)D.cutie(L-.07,.235,.42,.05,.022,.03,[.25,.25,.25],LUC)}
  // cutia de marfă
  if(m.cutie){const a=Lc+.10,b=L,h0=.86,h1=2.72,W=.98;D.cutie((a+b)/2,(h0+h1)/2,0,(b-a)/2,(h1-h0)/2,W,[.80,.80,.78],LUC*2);D.cutie((a+b)/2,h0+.02,0,(b-a)/2+.012,.05,W+.012,[.30,.31,.32],LUC);D.cutie((a+b)/2,h1-.02,0,(b-a)/2+.010,.03,W+.010,[.45,.46,.47],LUC);for(const x of[a,b])for(const s of[1,-1])D.cutie(x,(h0+h1)/2,s*W,.025,(h1-h0)/2,.02,[.45,.46,.47],LUC);
    D.cutie((Lc+L)/2-.1,.62,0,(L-Lc)/2,.09,.36,NEGRU,MAT);if(g<2){for(const s of[1,-1]){D.cutie(3.05,.52,s*.80,.62,.14,.02,[.05,.05,.052],MAT);D.cutie(m.ax[1]+.42,.52,s*.80,.015,.18,.13,NEGRU,MAT);D.cutie(L-.02,.60,s*.72,.03,.05,.13,[.35,.02,.015],LUC)}D.cutie(L-.03,.46,0,.03,.05,.9,[.5,.5,.5],MAT)}}
  // numerele
  if(g<3)for(const e of[0,1]){const y=inaltimeNr(nume,e),x=e?L+(m.Lc?.005:0):0,s=e?1:-1,xx=e?(m.Lc?L:nas(x1,y,0)):nas(x0,y,0),[ux,uy,uw,uh]=F.uvN,o=s*.012;const A=[[xx+o,y-.057,-.26*s],[xx+o,y-.057,.26*s],[xx+o,y+.057,.26*s],[xx+o,y+.057,-.26*s]];D.q(...A,[ux+uw,uy+uh],[ux,uy+uh],[ux,uy],[ux+uw,uy],true);if(g<2)D.cutie(xx+s*.004,y,0,.006,.062,.265,NEGRU,MAT)}
  const G=new THREE.BufferGeometry(),n=V.k.length,lay=NUME.indexOf(nume),uv=new Float32Array(n*3);for(let i=0;i<n;i++){uv[i*3]=V.u[i*2];uv[i*3+1]=V.u[i*2+1];uv[i*3+2]=V.k[i]<0?lay:-1}G.setAttribute('position',new THREE.Float32BufferAttribute(V.p,3));G.setAttribute('aT',new THREE.BufferAttribute(uv,3));const c4=new Float32Array(n*4);for(let i=0;i<n;i++){c4[i*4]=V.c[i*3];c4[i*4+1]=V.c[i*3+1];c4[i*4+2]=V.c[i*3+2];c4[i*4+3]=V.k[i]}G.setAttribute('aC4',new THREE.BufferAttribute(c4,4));
  neted(G,m.vechi?.55:.72);G.translate(-L/2,0,0);G.computeBoundingSphere();return[G]}
function neted(g,ung){g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,h=new Map(),k=i=>`${Math.round(p.getX(i)*700)},${Math.round(p.getY(i)*700)},${Math.round(p.getZ(i)*700)}`;const A=[];for(let i=0;i<p.count;i+=3){const a=[p.getX(i+1)-p.getX(i),p.getY(i+1)-p.getY(i),p.getZ(i+1)-p.getZ(i)],b=[p.getX(i+2)-p.getX(i),p.getY(i+2)-p.getY(i),p.getZ(i+2)-p.getZ(i)],s=Math.hypot(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]);A.push(s,s,s)}
  for(let i=0;i<p.count;i++){const q=k(i);(h.get(q)||h.set(q,[]).get(q)).push(i)}const N=n.array.slice(),c=Math.cos(ung);for(const L of h.values())for(const i of L){let x=0,y=0,z=0;for(const j of L)if(A[j]>1e-9&&(A[i]<1e-9||N[i*3]*N[j*3]+N[i*3+1]*N[j*3+1]+N[i*3+2]*N[j*3+2]>c)){x+=N[j*3]*A[j];y+=N[j*3+1]*A[j];z+=N[j*3+2]*A[j]}const l=Math.hypot(x,y,z);if(l>1e-12)n.setXYZ(i,x/l,y/l,z/l)}}
export{forma,lerp,cl,VOP,MAT,LUC,GEAM};
