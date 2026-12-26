// Copacii orașului, crescuți din cod: trunchi și crengi, coroane din mai mulți bulgări de frunziș, rămurele cu frunze modelate (tex/frunze).
// Fiecare rămurică e un cartonaș de patru vârfuri; lungimea normalei ține minte cât de adânc în coroană stă (umbra dinăuntru).
import * as THREE from 'three';
const V3=THREE.Vector3;
// H înălțimea, R raza coroanei, jos unde începe, n rămurele, m mărimea lor, bul bulgări, f forma pe înălțime (0 jos, 1 sus)
export const SPECII={
  // cei din locurile refăcute după fotografie: puiet cu frunza abia ieșită, paulownia în floare, pom golaș, arțar, stejar înalt și subțire, mesteacăn
  tanar:{tx:'tei',H:7.2,R:3.0,jos:2.2,n:2700,m:.10,bul:22,tr:.085,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.94+.05,.80)),.7)},
  paulownia:{tx:'prun',H:5.2,R:2.3,jos:1.9,n:1100,m:.26,bul:15,tr:.09,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.93+.05,.80)),.6)},
  golas:{tx:'prun',H:4.6,R:1.9,jos:1.3,n:130,m:.07,bul:20,tr:.075,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.93+.05,.95)),.7)},
  artar:{tx:'castan',H:11,R:3.7,jos:3.5,n:2600,m:.70,bul:26,tr:.17,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.94+.05,.80)),.58)},
  stejar:{tx:'nuc',H:16.5,R:3.7,jos:3.6,n:3200,m:.70,bul:32,tr:.32,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.94+.04,.92)),.55)},
  mesteacan:{tx:'salcie',H:12.5,R:3.1,jos:3.2,n:1300,m:1.0,bul:20,tr:.13,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.94+.05,.85)),.65)},
  tei:{tx:'tei',H:9.2,R:3.5,jos:2.7,n:2300,m:1.08,bul:26,tr:.21,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.94+.05,.80)),.62)},
  tei2:{tx:'tei',H:10.2,R:4.1,jos:2.7,n:2800,m:1.12,bul:30,tr:.25,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.94+.05,.72)),.58)},
  salcie:{tx:'salcie',H:8.8,R:4.0,jos:1.7,n:2300,m:1.15,bul:20,tr:.27,plang:1,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.92+.07,.72)),.5)},
  plop:{tx:'plop',H:16,R:3.6,jos:4.4,n:2900,m:1.20,bul:34,tr:.30,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.95+.04,.85)),.75)},
  pom:{tx:'prun',H:5,R:2.0,jos:1.75,n:850,m:.86,bul:13,tr:.10,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.93+.05,.85)),.6)},
  prun:{tx:'prunr',H:4.9,R:1.95,jos:1.75,n:900,m:.86,bul:13,tr:.10,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.93+.05,.85)),.6)},
  nuc:{tx:'nuc',H:11.4,R:5.6,jos:2.7,n:3500,m:1.25,bul:34,tr:.33,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.93+.05,.72)),.55)},
  castan:{tx:'castan',H:11.6,R:4.7,jos:2.7,n:3100,m:1.25,bul:32,tr:.30,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.94+.05,.75)),.6)},
  // tuia de pe centru: con des, plin până jos; cea subțire, coloană; pinul cu coroana spartă
  tuia:{tx:'salcie',H:7,R:2.0,jos:.12,n:3600,m:.44,bul:58,tr:.12,f:t=>2.3*Math.pow(t+.02,.42)*Math.pow(1-t,1.02)},
  tuiac:{tx:'salcie',H:5.6,R:.78,jos:.10,n:1500,m:.46,bul:30,tr:.07,f:t=>1.05*Math.pow(t+.02,.22)*Math.pow(1-t,.45)},
  pin:{tx:'salcie',H:6.8,R:2.6,jos:1.1,n:1700,m:.80,bul:18,tr:.15,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.93+.06,.70)),.6)},
  carpen:{tx:'carpen',H:7.6,R:1.15,jos:.25,n:1500,m:.78,bul:24,tr:.10,f:t=>Math.pow(Math.sin(Math.PI*Math.pow(t*.93+.06,.62)),.5)}};
export function creste(nume){const S=SPECII[nume];let u=nume.split('').reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0||1;const r=()=>{u=Math.imul(u^u>>>15,u|1);u^=u+Math.imul(u^u>>>7,u|61);return((u^u>>>14)>>>0)/4294967296};for(let i=0;i<8;i++)r();
  const P=[],N=[],T=[],I=[];const tub=(pc,r0,r1,seg)=>{const c=new THREE.CatmullRomCurve3(pc),n=Math.max(2,pc.length*2),b=P.length/3;let L=0,pp=null;const x=new V3(1,0,0),A=new V3(),B=new V3();for(let i=0;i<=n;i++){const t=i/n,p=c.getPoint(t),d=c.getTangent(t);if(pp)L+=p.distanceTo(pp);pp=p;A.crossVectors(d,Math.abs(d.x)>.9?new V3(0,0,1):x).normalize();B.crossVectors(d,A);const w=(r0+(r1-r0)*Math.pow(t,.8))*(r0===S.tr&&t<.16?1+(.16-t)*(.16-t)*26:1);for(let j=0;j<=seg;j++){const a=j/seg*6.28318,cx=Math.cos(a),sx=Math.sin(a),k=w*(1+(seg>7?.09*Math.sin(a*3+t*4)+.05*Math.sin(a*5-t*7):0));P.push(p.x+(A.x*cx+B.x*sx)*k,p.y+(A.y*cx+B.y*sx)*k,p.z+(A.z*cx+B.z*sx)*k);N.push(A.x*cx+B.x*sx,A.y*cx+B.y*sx,A.z*cx+B.z*sx);T.push(j/seg*Math.max(1,Math.round(r0*7)),L*.42);if(i<n&&j<seg){const q=b+i*(seg+1)+j;I.push(q,q+seg+1,q+1,q+1,q+seg+1,q+seg+2)}}}};
  const raza=y=>{const t=(y-S.jos)/(S.H-S.jos);return t<=0||t>=1?0:S.R*S.f(t)},ax=[];{let x=0,z=0;for(let i=0;i<=7;i++){ax.push(new V3(x,i/7*S.H*.86,z));x+=(r()-.5)*S.R*.10;z+=(r()-.5)*S.R*.10}}
  const axa=new THREE.CatmullRomCurve3(ax);tub(ax,S.tr,S.tr*.16,10);
  // bulgării de frunziș: întâi răspândiți, apoi legați de trunchi cu câte o creangă
  // coroana nu e o minge: pe unele direcții crengile ies mai mult, pe altele rămân goluri prin care se vede cerul
  const f1=r()*6.28,f2=r()*6.28,NB=Math.round(S.bul*1.35),bul=[];for(let i=0,k=0;i<NB&&k<2600;k++){const y=S.jos+(S.H-S.jos)*(.04+.93*r()),a=r()*6.283,R=raza(y)*(S.jos<1?1:.88+.17*Math.sin(a*2+f1+y*.55)+.10*Math.sin(a*3+f2-y*.9)),q=(.36+.52*Math.sqrt(r()))*R,ro=Math.min(R*.55,S.R*(.17+.13*r())),p=new V3(Math.cos(a)*q,Math.max(S.jos+ro*.55,Math.min(S.H-ro*.8,y)),Math.sin(a)*q);if(bul.some(b=>b.p.distanceTo(p)<(b.ro+ro)*(k<1300?.80:.55)))continue;bul.push({p,ro,k:.86+.28*r()});i++}
  for(const b of bul){const h=Math.max(S.jos*.72,Math.min(S.H*.80,b.p.y-(.35+.5*r())*Math.hypot(b.p.x,b.p.z)-.2)),o=axa.getPoint(Math.min(.98,h/(S.H*.86))),m=o.clone().lerp(b.p,.5);m.y-=.12*o.distanceTo(b.p);m.x+=(r()-.5)*.3;m.z+=(r()-.5)*.3;const rr=S.tr*(.42-.24*h/S.H);tub([o,m,b.p],rr,rr*.3,6);for(let i=0;i<4;i++){const d=new V3(r()-.5,r()*.8-.2,r()-.5).normalize().multiplyScalar(b.ro*.8);tub([b.p.clone().lerp(m,.3*r()),b.p.clone().addScaledVector(d,.5),b.p.clone().add(d)],rr*.34,rr*.10,4)}}
  const g=(P,N,T,I)=>{const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(P,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));o.setAttribute('uv',new THREE.Float32BufferAttribute(T,2));o.setIndex(I);return o};const lemn=g(P,N,T,I);
  const p=[],n=[],t=[],ix=[],sum=bul.reduce((a,b)=>a+b.ro*b.ro,0),mij=new V3(0,S.jos+(S.H-S.jos)*.42,0),d=new V3(),v=new V3(),lat=new V3(),nr=new V3(),q=new V3(),no=new V3(),C=[];
  for(const b of bul){const k=Math.round(S.n*(S.m>=.7&&S.jos>1?.70:1)*b.ro*b.ro/sum);for(let i=0;i<k;i++){do d.set(r()*2-1,r()*2-1,r()*2-1);while(d.lengthSq()>1||d.lengthSq()<.01);d.normalize();const e=.38+.70*Math.sqrt(r());q.copy(d);q.y*=.80;q.multiplyScalar(b.ro*e*.88).add(b.p);if(q.y<S.jos-.1)q.y=S.jos-.1+r()*.35;
      // rămurica pornește din bulgăre spre afară și atârnă puțin
      if(S.plang)v.set(d.x*.45,-1.1+Math.max(0,d.y)*.9,d.z*.45);else v.copy(d).multiplyScalar(.9);v.x+=(r()-.5)*.9;v.y+=(r()-.5)*.8+(S.plang?0:.10);v.z+=(r()-.5)*.9;v.normalize();lat.set(r()-.5,r()-.5,r()-.5).addScaledVector(d,.0).cross(v).normalize();nr.crossVectors(lat,v);const m=S.m*(S.m>=.7?.90:1)*(.66+.56*r()),w=m*(S.plang?.75:1),y0=S.jos<1?.05:S.jos-.35;
      const E=Math.min(1,Math.max(0,Math.hypot((q.x)/(raza(q.y)||S.R*.3),(q.z)/(raza(q.y)||S.R*.3)))),adanc=Math.max(E,(q.y-S.jos)/(S.H-S.jos)*1.06),ao=(.46+.54*THREE.MathUtils.smoothstep(adanc,.30,.98))*(.72+.28*THREE.MathUtils.smoothstep(e,.5,.95))*(.80+.20*d.y)*b.k;
      C.push([q.x,q.y,q.z]);const vr=r()<.5?0:.5,B=p.length/3;for(const [a,h] of[[-.5,0],[.5,0],[.5,1],[-.5,1]]){const X=q.x+lat.x*a*w+v.x*(h-.45)*m,Y=Math.max(y0,q.y+lat.y*a*w+v.y*(h-.45)*m),Z=q.z+lat.z*a*w+v.z*(h-.45)*m;p.push(X,Y,Z);no.set(X-b.p.x,(Y-b.p.y)*1.1,Z-b.p.z).normalize().multiplyScalar(.75).add(q.clone().sub(mij).normalize().multiplyScalar(.55));no.y+=.12;no.normalize().multiplyScalar(Math.max(.16,Math.min(1,ao)));n.push(no.x,no.y,no.z);t.push(vr+(a+.5)*.5,h)}ix.push(B,B+1,B+2,B,B+2,B+3)}}
  // cartonașele se amestecă, ca varianta rară de la distanță să rămână uniformă
  const K=p.length/12,o=[...Array(K).keys()];for(let i=K-1;i>0;i--){const j=r()*(i+1)|0;[o[i],o[j]]=[o[j],o[i]]}const p2=[],n2=[],t2=[];for(const i of o){p2.push(...p.slice(i*12,i*12+12));n2.push(...n.slice(i*12,i*12+12));t2.push(...t.slice(i*8,i*8+8))}
  return[lemn,g(p2,n2,t2,ix)]}
// materialul frunzelor: umbra din coroană, relieful rămuricii și lumina care trece prin frunză
const PARS=THREE.ShaderChunk.lights_physical_pars_fragment;const inl=PARS.replace('reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );','reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );{float bk=clamp(dot(-geometryNormal,directLight.direction)*.75+.25,0.,1.),pr=pow(clamp(dot(-geometryViewDir,directLight.direction),0.,1.),4.);reflectedLight.directDiffuse+=directLight.color*BRDF_Lambert(material.diffuseColor*vec3(1.12,1.18,.42))*(bk*.55+pr*.65)*vAo;}');
if(inl===PARS)throw new Error('frunze: formula luminii s-a schimbat');
// frunzele mici se topesc în mipmap-uri: alfa crește cu nivelul citit, ca o coroană rară să rămână la fel de plină și de departe
export const ACOPERIRE=`#include <map_fragment>
{vec2 tz=vec2(textureSize(map,0)),qa=dFdx(vMapUv)*tz,qb=dFdy(vMapUv)*tz;diffuseColor.a*=1.+.13*clamp(.5*log2(max(dot(qa,qa),dot(qb,qb))),0.,5.);diffuseColor.rgb*=vec3(.50,.52,.64);}`;
export function shaderFrunze(s,tn){s.uniforms.tFn={value:tn};
  s.vertexShader='varying float vAo;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvAo=clamp(length(objectNormal),0.,1.);objectNormal=normalize(objectNormal);');
  s.fragmentShader='varying float vAo;uniform sampler2D tFn;\n'+s.fragmentShader.replace('#include <normal_fragment_begin>',`vec3 normal=normalize(vNormal);{vec3 nt=texture2D(tFn,vMapUv).xyz*2.-1.;vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vMapUv),s1=dFdy(vMapUv);vec3 G=normalize(cross(q0,q1)),a=cross(q1,G),b=cross(G,q0);vec3 Tx=a*s0.x+b*s1.x,By=a*s0.y+b*s1.y;float iv=inversesqrt(max(max(dot(Tx,Tx),dot(By,By)),1e-12));float sf=dot(G,normal)<0.?-1.:1.;normal=normalize(normal*.95+(Tx*nt.x+By*nt.y)*iv*1.5+G*sf*.35);float mu=abs(dot(G,normalize(vViewPosition)));float pr0=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(mu<.31+.08*pr0)discard;}vec3 nonPerturbedNormal=normal;float faceDirection=1.;`)
   .replace('#include <lights_physical_pars_fragment>',inl).replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.specularColor*=.45;')
   .replace('#include <map_fragment>',ACOPERIRE).replace('vec3 totalDiffuse =','reflectedLight.indirectDiffuse*=vAo;reflectedLight.indirectSpecular*=vAo*vAo;reflectedLight.directDiffuse*=mix(.6,1.,vAo);reflectedLight.directSpecular*=vAo;\nvec3 totalDiffuse =')}
