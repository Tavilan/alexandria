// Materialul orașului: o singură suprafață PBR cu 18 straturi fotografiate, ferestre cu adâncime reală,
// camere vizibile prin geam (interior mapping), bălți și ceață atmosferică. Un singur draw call pe dală.
import * as THREE from 'three';import {FIGURI,RAZA_DISC,texDesene} from './pavaj.js';import {CSMShader} from 'three/addons/csm/CSMShader.js';
export const S={ASFALT:0,PAVELE:1,GRANIT:2,IARBA:3,CURTE:4,TENCUIALA:5,BETON:6,CARAMIDA:7,TIGLA:8,TABLA:9,BITUM:10,PIETRIS:11,PIATRA:12,VOPSEA:13,FRUNZE:14,ASFALT2:15,DALE:16,TIGLA2:17,MOZAIC:18};
const SCALE=[3.2,1.7,2.6,2.4,4,3,3.2,1.5,2.2,2.4,4,2,2.6,2.2,2.6,4,2.4,2.4,3.4];
export const U={tDesen:{value:null},uTimp:{value:0},uCadru:{value:0},uMed:{value:[...Array(19)].map(()=>new THREE.Vector3(.2,.2,.2))},uNoapte:{value:0},uUd:{value:.35},uPloaie:{value:0},uSoare:{value:new THREE.Vector3(0,1,0)},uCeataSoare:{value:new THREE.Color(1,.8,.6)},uAmbient:{value:new THREE.Color(.5,.55,.6)},tVis:{value:null},tInt:{value:null},uVis:{value:new THREE.Vector4(0,0,0,0)},uSolLum:{value:new THREE.Color(0,0,0)},uFel:{value:new THREE.Vector4(0,0,0,0)},tFel:{value:null},uFar:{value:[...Array(5)].map(()=>new THREE.Vector4())},uFarD:{value:[...Array(5)].map(()=>new THREE.Vector3(0,0,1))}};
// Felinarele: o hartă din jurul jucătorului ține, la fiecare 3 m, cele mai puternice trei lămpi. Orice suprafață le citește și e luminată de ele,
// oricâte ar fi pe stradă, cu trei citiri de textură pe pixel.
export const FEL_N=256,FEL_M=3;
const NL=3,felD=new Float32Array(FEL_N*FEL_N*NL*4),felR=new Float32Array(FEL_N*FEL_N*NL);U.tFel.value=new THREE.DataTexture(felD,FEL_N,FEL_N*NL,THREE.RGBAFormat,THREE.FloatType);
// felul lămpii: 1 stradală cu sodiu, 2 glob cald, 3 stradală alb rece, 4 glob alb rece
export function puneFelinare(L,cx,cz){const N=FEL_N,NN=N*N,m=FEL_M,ox=(Math.floor(cx/m)-N/2)*m,oz=(Math.floor(cz/m)-N/2)*m,R=27;felD.fill(0);felR.fill(0);
  for(const [x,y,z,t] of L){const I=t%2?520:60,i0=Math.max(0,Math.floor((x-R-ox)/m)),i1=Math.min(N-1,Math.ceil((x+R-ox)/m)),j0=Math.max(0,Math.floor((z-R-oz)/m)),j1=Math.min(N-1,Math.ceil((z+R-oz)/m));
    for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const D=(ox+(i+.5)*m-x)**2+(oz+(j+.5)*m-z)**2+y*y*.6;if(D>R*R)continue;const e=I*(1-D/(R*R))**2/(D+1.5),k=j*N+i;let q=0;while(q<NL&&felR[k+q*NN]>=e)q++;if(q===NL)continue;
      for(let p=NL-1;p>q;p--){const a=k+p*NN,b=a-NN;felR[a]=felR[b];felD.copyWithin(a*4,b*4,b*4+4)}const a=k+q*NN;felR[a]=e;felD[a*4]=x;felD[a*4+1]=y;felD[a*4+2]=z;felD[a*4+3]=t}}
  U.uFel.value.set(ox,oz,1/(N*m),1);U.tFel.value.needsUpdate=true}
export async function incarcaStraturi(size,progress){
  const N=SCALE.length,D=new Uint8Array(size*size*4*N),M=new Uint8Array(size*size*4*N);
  const cv=document.createElement('canvas');cv.width=cv.height=size;const cx=cv.getContext('2d',{willReadFrequently:true});
  const get=async f=>{for(let k=0;;k++)try{return await createImageBitmap(await (await fetch(f,k?{cache:'reload'}:{})).blob(),{colorSpaceConversion:'none'})}catch(e){if(k>4)throw e;await new Promise(q=>setTimeout(q,300*2**k))}};
  const im=await Promise.all([...Array(N*2)].map(async(_,i)=>{const b=await get(`tex/${size<=512?'m/':''}${i<N?'d':'n'}${String(i%N).padStart(2,'0')}.webp`);progress?.();return b}));
  im.forEach((b,i)=>{cx.drawImage(b,0,0,size,size);b.close();(i<N?D:M).set(cx.getImageData(0,0,size,size).data,(i%N)*size*size*4)});
  // culoarea medie a fiecărui strat, ca materialul să n-o mai citească din textură la fiecare pixel
  const li=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4;for(let k=0;k<N;k++){const m=[0,0,0];let n=0;for(let i=k*size*size*4,e=i+size*size*4;i<e;i+=4*61,n++)for(let c=0;c<3;c++)m[c]+=li(D[i+c]);U.uMed.value[k].set(...m.map(v=>v/n))}
  const mk=(d,srgb)=>{const t=new THREE.DataArrayTexture(d,size,size,N);t.format=THREE.RGBAFormat;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;return t};
  return{d:mk(D,true),n:mk(M,false)};
}
// zgomotul vine din două texturi calculate la pornire: o citire în loc de zeci de operații pe pixel
function texZgomot(){const N=256,h=new Uint8Array(N*N);let s=123457;for(let i=0;i<N*N;i++){s=Math.imul(s,1664525)+1013904223>>>0;h[i]=s>>>24}
  const M=1024,P=64,f=new Uint8Array(M*M),v=(x,y,per,o)=>{const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),w=b*b*(3-2*b),g=(m,n)=>h[((n%per)+o&255)*N+((m%per)+o*3&255)];return(g(i,j)*(1-u)+g(i+1,j)*u)*(1-w)+(g(i,j+1)*(1-u)+g(i+1,j+1)*u)*w};
  for(let y=0;y<M;y++)for(let x=0;x<M;x++){const p=x/M*P,q=y/M*P;f[y*M+x]=v(p,q,P,0)*.5+v(p*2,q*2,P*2,71)*.27+v(p*4,q*4,P*4,37)*.15+v(p*8,q*8,P*4,113)*.08}
  const mk=(d,n,mip)=>{const t=new THREE.DataTexture(d,n,n,THREE.RedFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=mip?THREE.LinearMipmapLinearFilter:THREE.LinearFilter;t.generateMipmaps=mip;t.needsUpdate=true;return t};return[mk(h,N,false),mk(f,M,true)]}
const NOISE=`
uniform sampler2D tZ,tF;
float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(tZ,(i+f+.5)/256.,0.).r;}
// spărturi de marmură: celule neregulate, cu distanța până la rost
vec2 h22(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
vec4 spart(vec2 x){vec2 n=floor(x),f=fract(x),mg=vec2(0),mr=vec2(0);float md=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(i,j),r=g+h22(n+g)*.9+.05-f;float d=dot(r,r);if(d<md){md=d;mr=r;mg=g;}}
  md=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=mg+vec2(i,j),r=g+h22(n+g)*.9+.05-f;if(dot(mr-r,mr-r)>1e-4)md=min(md,dot(.5*(mr+r),normalize(r-mr)));}return vec4(md,h22(n+mg),1.);}
float fbm(vec2 p){return texture(tF,p/64.).r;}`;
// Umbra soarelui: opt citiri pe un disc rotit altfel la fiecare pixel și cadru (netezirea temporală le adună), în loc de șaisprezece citiri fixe.
{const c='shadowmap_pars_fragment',t=THREE.ShaderChunk[c],a=t.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),b=t.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )',a);if(a<0||b<0)throw Error('umbre');
THREE.ShaderChunk[c]='uniform float uCadru;\n'+t.slice(0,a)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
 vec2 tx=shadowRadius*1.9/shadowMapSize;float an=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uCadru,vec2(.06711056,.00583715))));shadow=0.;
 for(int i=0;i<8;i++){float r=sqrt((float(i)+.5)*.125),q=float(i)*2.3999632+an;shadow+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(q),sin(q))*r*tx,shadowCoord.z);}shadow*=.125;
 `+t.slice(b);
// Cele trei lumini ale cascadei sunt același soare: umbrele se amestecă întâi, iar lumina se socotește o singură dată, și deloc pe fețele întoarse de la soare.
const k='lights_fragment_begin',l=CSMShader[k],i=l.indexOf('#pragma unroll_loop_start',l.indexOf('defined( CSM_FADE )')),j=l.indexOf('#elif defined (USE_SHADOWMAP)',i);if(i<0||j<0)throw Error('cascade');
CSMShader[k]=l.slice(0,i)+`getDirectionalLightInfo(directionalLights[0],directLight);float sSo=1.;bool sP=true;
 if(receiveShadow&&dot(geometryNormal,directLight.direction)>0.){
 #pragma unroll_loop_start
 for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
  cascade=CSM_cascades[ i ];cascadeCenter=(cascade.x+cascade.y)*.5;closestEdge=linearDepth<cascadeCenter?cascade.x:cascade.y;margin=.25*closestEdge*closestEdge;csmx=cascade.x-margin*.5;csmy=cascade.y+margin*.5;
  if(linearDepth>=csmx&&linearDepth<csmy){float ra=clamp(min(linearDepth-csmx,csmy-linearDepth)/max(margin,1e-6),0.,1.);directionalLightShadow=directionalLightShadows[ i ];
   float s1=getShadow(directionalShadowMap[ i ],directionalLightShadow.shadowMapSize,directionalLightShadow.shadowIntensity,directionalLightShadow.shadowBias,directionalLightShadow.shadowRadius,vDirectionalShadowCoord[ i ]);
   if(UNROLLED_LOOP_INDEX==CSM_CASCADES-1&&linearDepth>cascadeCenter)s1=mix(1.,s1,ra);sSo=sP?s1:mix(sSo,s1,ra);sP=false;}
 }
 #pragma unroll_loop_end
 }
 directLight.color*=sSo;RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);
 `+l.slice(j)}
// ceață atmosferică: mai deasă jos, aprinsă spre soare
THREE.ShaderChunk.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vFogW;\n#endif';
THREE.ShaderChunk.fog_vertex='#ifdef USE_FOG\n{vec4 fw=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nfw=instanceMatrix*fw;\n#endif\nvFogW=(modelMatrix*fw).xyz;}\n#endif';
THREE.ShaderChunk.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;varying vec3 vFogW;uniform float fogDensity;uniform vec3 uSoare;uniform vec3 uCeataSoare;uniform vec4 uFel;uniform vec4 uFar[5];uniform vec3 uFarD[5];uniform highp sampler2D tFel;uniform sampler2D tVis,tInt;uniform vec4 uVis;uniform vec3 uSolLum;\n#endif';
// lumina felinarelor și a farului, adunată după soare, cu aceeași formulă de material
THREE.ShaderChunk.lights_fragment_end+=`
// lumina din umbră: cât cer se vede de aici, plus soarele întors de pe stradă și de pe pereți (src/lumina.js)
#if defined(USE_FOG)&&defined(RE_Direct)
if(uVis.w>.5){vec3 vn=inverseTransformDirection(geometryNormal,viewMatrix);vec2 vu=(vFogW.xz+vn.xz*2.2-uVis.xy)*uVis.z;vec2 vm=smoothstep(vec2(.5),vec2(.42),abs(vu-.5));float vk=vm.x*vm.y;
 vec4 q=textureLod(tVis,vu,0.);vec3 b=textureLod(tInt,vu,0.).rgb;float y=vFogW.y,ce=y<4.?mix(q.x,q.y,clamp((y-1.)/3.,0.,1.)):y<9.?mix(q.y,q.z,(y-4.)/5.):y<18.?mix(q.z,q.w,(y-9.)/9.):mix(q.w,1.,clamp((y-18.)/22.,0.,1.));
 ce=mix(.8,ce,vk);float cu=mix(1.,ce,.93);reflectedLight.indirectDiffuse*=cu;reflectedLight.indirectSpecular*=mix(.30,1.,smoothstep(.1,.75,ce));
 float jos=clamp(.5-.5*vn.y,0.,1.),lat=1.-abs(vn.y),sus=exp(-max(0.,y-2.)*.055);vec3 int_=(b.r*(jos*.85+.10)*sus*mix(vec3(.30,.275,.235),vec3(.13,.17,.05),b.b*.6)+b.g*(lat*.5+.35*max(0.,vn.y)+.2)*vec3(.50,.45,.37));
 reflectedLight.indirectDiffuse+=int_*vk*uSolLum*diffuseColor.rgb*RECIPROCAL_PI;}
#endif
#if defined(USE_FOG)&&defined(RE_Direct)
if(uFel.w>.01){vec2 fu=(vFogW.xz-uFel.xy)*uFel.z;IncidentLight fL;fL.visible=true;
 if(fu.x>0.&&fu.y>0.&&fu.x<1.&&fu.y<1.)for(int k=0;k<3;k++){vec4 q=textureLod(tFel,vec2(fu.x,(fu.y+float(k))/3.),0.);if(q.w<.5)break;
  vec3 l=q.xyz-vFogW;float d=length(l);l/=d;float r=clamp(1.-pow(d/27.,2.),0.,1.);r*=r;
  bool st=q.w<1.5||abs(q.w-3.)<.5;float e=st?520.*smoothstep(-.02,.55,l.y):60.;
  fL.color=(q.w>2.5?vec3(.80,.93,1.):st?vec3(1.,.66,.34):vec3(1.,.80,.55))*e*r/(d*d+1.5)*uFel.w;
  fL.direction=normalize((viewMatrix*vec4(l,0.)).xyz);RE_Direct(fL,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}
 for(int k=0;k<5;k++){if(uFar[k].w<.01)continue;vec3 l=uFar[k].xyz-vFogW;float d=length(l);if(d>48.)continue;l/=d;float c=dot(-l,uFarD[k]);if(c<.55)continue;
  fL.color=(k==0?vec3(1.,.86,.62):vec3(1.,.95,.86))*uFar[k].w*(smoothstep(.80,.985,c)*420.+smoothstep(.55,.9,c)*30.)*clamp(1.-d/48.,0.,1.)/(d*d+14.);
  fL.direction=normalize((viewMatrix*vec4(l,0.)).xyz);RE_Direct(fL,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);}}
#endif`;
THREE.ShaderChunk.fog_fragment=`#ifdef USE_FOG
{vec3 r=vFogW-cameraPosition;float d=length(r);vec3 v=r/max(d,.001);float hf=exp(-max(0.,min(vFogW.y,cameraPosition.y))*.012);
float f=1.-exp(-pow(d*fogDensity,1.35)*hf);float s=max(0.,dot(v,uSoare));vec3 c=fogColor+uCeataSoare*(pow(s,6.)*.55+pow(s,40.)*.6);
gl_FragColor.rgb=mix(gl_FragColor.rgb,c,clamp(f,0.,1.));}
#endif`;
// strada oglindită în geamuri și în vopsea: case, blocuri și copaci peste marginea cerului, asfalt sub ea
export const OGLINDA=`
float oh(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float on(float x,float s){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(oh(vec2(i,s)),oh(vec2(i+1.,s)),f);}
vec3 oglinda(vec3 R,vec3 P,vec3 cer,float asp){
  float e=R.y/max(length(R.xz),1e-3),zi=1.-uNoapte*.96;vec2 d=normalize(R.xz+1e-4);float a=atan(d.y,d.x)*7.+dot(P.xz,vec2(-d.y,d.x))*.045;
  float ce=floor(a),fr=fract(a),r=oh(vec2(ce,3.));float bl=step(.42,r),hb=mix(.10+.10*r,.20+.34*fract(r*7.3),step(.66,r))-.004*asp;
  float hc=.10+.13*on(a*2.1,7.)+.04*on(a*7.,5.)+.010*on(a*19.,9.);float m=.012+asp*.10;
  float so=.45+.55*max(0.,-dot(d,normalize(uSoare.xz+1e-4)));vec3 lum=uAmbient*zi+vec3(.004);
  vec3 zid=mix(vec3(.50,.45,.37),mix(vec3(.60,.58,.54),vec3(.44,.27,.19),step(.6,fract(r*19.))),step(.3,fract(r*11.)))*so*1.15;
  vec2 g=vec2(fr*(5.+floor(r*4.)),e*26.);vec2 q=abs(fract(g)-.5);zid=mix(zid,vec3(.07,.085,.10),smoothstep(.30,.24,max(q.x,q.y))*step(.03,e)*(1.-smoothstep(.0,.25,asp)));
  vec3 c=cer;c=mix(c,zid*lum,bl*smoothstep(hb+m,hb-m,e)*smoothstep(0.,.02+m*.3,fr)*smoothstep(1.,.98-m*.3,fr));
  c=mix(c,mix(vec3(.030,.048,.016),vec3(.10,.145,.045),on(a*7.,floor(e*13.))*so)*lum,smoothstep(hc+m,hc-m,e)*step(.28,on(a*.9,2.)));
  return mix(c,vec3(.17,.165,.155)*lum,smoothstep(.012+m,-.02-m,e));}`;
export const OGLINDESTE=(cond,cc)=>`#include <lights_fragment_maps>
#if defined(USE_ENVMAP)
if(${cond}){vec3 oP=cameraPosition+inverseTransformDirection(-vViewPosition,viewMatrix),oR=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);radiance=oglinda(oR,oP,radiance,material.roughness);
${cc?`#ifdef USE_CLEARCOAT
oR=inverseTransformDirection(reflect(-geometryViewDir,geometryClearcoatNormal),viewMatrix);clearcoatRadiance=oglinda(oR,oP,clearcoatRadiance,.24);
#endif
`:''}}
#endif`;
export function cuCeata(sh){sh.uniforms.uSoare=U.uSoare;sh.uniforms.uCeataSoare=U.uCeataSoare;for(const k of['uCadru','uFel','tFel','uFar','uFarD','tVis','tInt','uVis','uSolLum'])sh.uniforms[k]=U[k]}
export function materialSimplu(m,csm){ // atașează umbrele în cascadă și ceața la un material obișnuit
  if(m.userData.gata)return m;m.userData.gata=1;csm?.setupMaterial(m);const f=m.onBeforeCompile;m.onBeforeCompile=function(s,r){f?.call(this,s,r);cuCeata(s);if(m.userData.oglinda){s.uniforms.uNoapte=U.uNoapte;s.uniforms.uAmbient=U.uAmbient;s.fragmentShader=s.fragmentShader.replace('#include <lights_fragment_maps>',OGLINDESTE('true',true)).replace('void main() {','uniform float uNoapte;uniform vec3 uAmbient;'+OGLINDA+'\nvoid main() {')}m.userData.extra?.(s)};
  m.customProgramCacheKey=()=>'simplu'+(m.userData.oglinda?'o':'')+(m.userData.cheie||'');return m}
let zg;
export function materialOras(tex,csm,bare=false){
  const [tZ,tF]=zg??=texZgomot();U.tDesen.value??=texDesene();const m=new THREE.MeshStandardMaterial({roughness:1,metalness:0,envMapIntensity:1,side:bare?THREE.DoubleSide:THREE.FrontSide});
  csm.setupMaterial(m);const f=m.onBeforeCompile;
  m.onBeforeCompile=function(s,r){f.call(this,s,r);cuCeata(s);
    Object.assign(s.uniforms,{tDesen:U.tDesen,tD:{value:tex.d},tN:{value:tex.n},tZ:{value:tZ},tF:{value:tF},uMed:U.uMed,uTimp:U.uTimp,uNoapte:U.uNoapte,uUd:U.uUd,uPloaie:U.uPloaie,uAmbient:U.uAmbient});
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
attribute vec2 aUv;attribute float aL;attribute vec3 aC;attribute vec4 aF;varying vec2 vU;varying vec3 vC;varying vec4 vF;varying float vL;varying vec3 vW;varying vec3 vNW;flat varying float vS;`)
     .replace('#include <begin_vertex>',`#include <begin_vertex>
vU=aUv;vC=aC;vF=aF;vL=aL;vW=(modelMatrix*vec4(position,1.)).xyz;vNW=normal;vS=aF.w;`);
    s.fragmentShader=s.fragmentShader.replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nif(vL>2.5&&vL<4.5||abs(vL-14.)<.5){material.specularColor*=.15;}if(gM>.5){material.specularColor=vec3(.11);}').replace('#include <common>',`#include <common>
precision highp sampler2DArray;
const vec4 FG[${FIGURI.length}]=vec4[${FIGURI.length}](${FIGURI.map(f=>`vec4(${f.map(v=>v.toFixed(1)).join(',')})`).join(',')});uniform sampler2D tDesen;
uniform sampler2DArray tD,tN;uniform vec3 uMed[19];uniform float uTimp,uNoapte,uUd,uPloaie;uniform vec3 uAmbient;
varying vec2 vU;varying vec3 vC;varying vec4 vF;varying float vL;varying vec3 vW;varying vec3 vNW;flat varying float vS;
const float SC[19]=float[19](${SCALE.map(v=>v.toFixed(2)).join(',')});${NOISE}
vec3 gN;float gR;vec3 gE;float gM;
// cameră văzută prin geam: rază într-o cutie
vec3 camera(vec2 q,vec3 d,vec2 mn,vec2 mx,float id,out float lum){
  vec3 p=vec3(q,0.);float D=3.6+h12(vec2(id,2.))*1.4;vec3 iv=1./(d+1e-5);
  float tx=((d.x>0.?mx.x:mn.x)-p.x)*iv.x,ty=((d.y>0.?mx.y:mn.y)-p.y)*iv.y,tz=D*iv.z;float t=min(tx,min(ty,tz));vec3 h=p+d*t;
  vec3 per=mix(vec3(.72,.66,.55),mix(vec3(.55,.66,.62),vec3(.78,.6,.5),h12(vec2(id,5.))),h12(vec2(id,4.)));vec3 c=per;
  if(ty<=tx&&ty<=tz)c=d.y>0.?vec3(.8):vec3(.32,.2,.12);
  else if(tz<=tx){vec2 k=vec2((h.x-mn.x)/(mx.x-mn.x),(h.y-mn.y)/(mx.y-mn.y));float w=h12(vec2(id,9.));
    if(k.y<.62&&abs(k.x-.3-.4*w)<.24)c=mix(vec3(.24,.13,.07),vec3(.35,.22,.12),step(.03,abs(fract(k.x*4.)-.5)));
    else if(abs(k.x-.75+.4*w)<.1&&abs(k.y-.68)<.1)c=vec3(.65,.5,.2);}
  float fall=1./(1.+h.z*.35);lum=fall;return c*fall;}
void oras(inout vec3 alb){
  int L=int(vL+.5);float sc=SC[L];vec2 uv=vU/sc;float tip=floor(vF.x+.5);
  vec3 N=normalize(vNW),V=normalize(cameraPosition-vW);
  vec3 dpx=dFdx(vW),dpy=dFdy(vW);vec2 dux=dFdx(vU),duy=dFdy(vU);
  vec3 T=normalize(cross(dpy,N)*dux.x+cross(N,dpx)*duy.x+1e-6),B=normalize(cross(dpy,N)*dux.y+cross(N,dpx)*duy.y+1e-6);
  if(dot(N,vec3(0,1,0))<.01&&abs(N.y)<.3){T=normalize(cross(vec3(0,1,0),N));B=cross(N,T);}
  float dist=length(cameraPosition-vW);
  // relief: raza coboară în rosturile pavajului, cărămizii, țiglei și pietrișului
  vec2 gx=dFdx(uv),gy=dFdy(uv);float adR=L==1?.030:L==2?.014:L==7?.022:L==11?.055:L==12?.026:L==8||L==17?.075:0.;float cav=1.;
  if(adR>0.&&dist<16.){float kf=smoothstep(16.,9.,dist);vec3 vt=vec3(dot(V,T),dot(V,B),max(.28,dot(V,N)));vec2 pas=-vt.xy/vt.z*adR*kf/sc/9.;float lum0=max(.02,dot(uMed[L],vec3(.33)));
    #define ADH(q) (1.-clamp(dot(textureGrad(tD,vec3(q,vL),gx,gy).rgb,vec3(.33))/lum0*.62,0.,1.))
    vec2 q=uv;float h=ADH(q),pr=h,ad0=0.;for(int i=0;i<9;i++){if(ad0>=h)break;pr=h-ad0;q+=pas;ad0+=1./9.;h=ADH(q);}float dp=ad0-h;q-=pas*clamp(dp/(dp+max(pr,1e-3)),0.,1.);uv=q;cav=mix(1.,1.12-.62*ADH(q),kf);}
  vec4 t=textureGrad(tD,vec3(uv,vL),gx,gy);vec3 nr=textureGrad(tN,vec3(uv,vL),gx,gy).xyz;t.rgb*=cav;
  // granulație fină când ești aproape: aceeași textură, la altă scară, doar ca variație
  if(dist<11.&&L!=13&&L!=14&&L!=16&&L!=18){float kd=smoothstep(11.,3.5,dist);vec2 ud=(abs(N.y)<.3?uv*vec2(5.3,4.7):mat2(.86,.5,-.5,.86)*uv*5.7)+.37;vec3 md=max(uMed[L],.02);float vd=dot(texture(tD,vec3(ud,vL)).rgb,vec3(.33))/dot(md,vec3(.33));t.rgb*=mix(1.,clamp(vd,.55,1.5),.55*kd);nr.xy=mix(nr.xy,nr.xy+(texture(tN,vec3(ud,vL)).xy-.5)*.75,kd);}
  bool sol=N.y>.8&&L!=8&&L!=9&&L!=10&&L!=17;
  if(sol&&L!=16&&dist>9.){ // a doua scară rupe repetiția vizibilă de la distanță
    float k=smoothstep(9.,45.,dist)*.55;mat2 r=mat2(.8,.6,-.6,.8);t.rgb=mix(t.rgb,texture(tD,vec3(r*uv*.37,vL)).rgb,k);}
  if(L==16&&sol){ // pietonala veche: medalioane octogonale din marmură spartă, brâu roșcat, beton turnat pe margini
    vec2 g=vW.xz-vec2(-109.4,-216.2);float s=dot(g,vec2(.7431,.6692)),q=dot(g,vec2(-.6692,.7431));bool ax=s>-4.&&s<834.&&abs(q)<30.;
    vec4 be=texture(tD,vec3(vW.xz/3.7,15.))*1.5;vec3 ben=texture(tN,vec3(vW.xz/3.7,15.)).xyz;vec2 ro=vec2(abs(fract(s/3.05)-.5),abs(fract(q/3.05+.5)-.5))*3.05;float rost=smoothstep(1.512,1.50,max(ro.x,ro.y));float ton=h12(floor(vec2(s/3.05,q/3.05+.5)));
    t.rgb=mix(vec3(.05),be.rgb*(.60+.18*ton),rost);nr=ben;
    #define LIN(e,g) smoothstep(.02,-.02,abs(e)-(g))
    if(ax&&(abs(q)<10.2||abs(s-487.)<8.&&q>0.&&q<16.)){float moz=0.,ros=0.,ngr=0.,roz=0.,brun=0.,k=0.,din=1e3;vec2 w=vec2(1e3);
      // între figuri, pe porțiunile dinspre Crinuri și piață, covorul alb merge mai departe
      bool alb=s>378.&&s<641.||s>662.&&s<820.;if(alb){moz=smoothstep(.02,-.02,abs(q)-7.4);ros=LIN(abs(q)-7.2,.17);}
      for(int i=0;i<${FIGURI.length};i++){vec4 F=FG[i];if(F.x-F.y-.6>s)break;vec2 v=vec2(s-F.x,q),a=abs(v);if(a.x>F.y+.6||a.y>F.z+.6&&F.w!=12.)continue;w=v;k=F.w;if(k==12.)w.y-=9.;float te=k==4.?.2:F.z*.62,d=max(max(a.x-F.y,a.y-F.z),(a.x-F.y+a.y-F.z+te)*.7071),rr=length(w);din=d;
        float in_=smoothstep(.02,-.02,d);moz=max(moz,in_);ros=max(ros*(1.-in_),LIN(d+.22,.19));
        if(k==1.){ngr=max(LIN(d+.95,.17),LIN(d+1.6,.17));}
        else if(k==2.)ros=max(ros,in_*LIN(a.y-F.z*.36,.15));
        else if(k==5.){ros=max(ros,in_*max(LIN(a.y-F.z*.42,.14)*step(a.x,F.y*.45),LIN(a.x*.5-a.y*.87-F.y*.12,.14)*step(F.y*.3,a.x)));}
        else if(k==4.){ros*=1.-in_*.999;roz=.55*in_;vec2 c=abs(fract(w/6.6+.5)-.5)*6.6;ngr=in_*max(LIN(3.3-max(c.x,c.y),.15),LIN(d+.2,.17));}
        else if(k==6.)ros=max(ros,LIN(rr-4.6,.2));
        else if(k==7.)ros=max(ros,LIN(rr-F.z*.55,.22));
        else if(k==3.){ngr=max(LIN(rr-3.0,.24),step(rr,1.1));ros=max(ros,LIN(rr-4.4,.17));}
        else if(k==8.){float o=max(max(a.x,a.y),(a.x+a.y)*.7071);ngr=LIN(o-3.3,.24);}
        else if(k==9.){float o=max(max(a.x,a.y),(a.x+a.y)*.7071);ros=max(ros,LIN(o-3.0,.2));}
        else if(k==10.){float o=max(max(a.x*.62,a.y),(a.x*.62+a.y)*.72);brun=step(o,4.4);ros=max(ros,LIN(o-4.6,.2));ngr=step(rr,1.55);if(rr<1.75)brun=0.;}
        else if(k==11.){brun=step(rr,2.3);ngr=LIN(rr-2.55,.27);}
        else if(k==12.){moz=max(moz,step(rr,6.75));ros=max(ros*step(6.6,rr),max(LIN(rr-6.55,.19),LIN(rr-4.7,.15)));}
        break;}
      if(moz>0.){float br=clamp(max(max(ros,ngr),brun*.8),0.,1.),fin=step(.5,br);float dc=mix(4.9,8.8,fin);vec2 pc=vW.xz*dc+vn(vW.xz*1.1)*.5;float fw=max(length(dFdx(vW.xz)),length(dFdy(vW.xz)))*dc,av=smoothstep(.45,1.3,fw);
        // spărturile: cele mai multe albe-crem, câteva roz sau piersică, rar câte una cenușie
        vec3 mo;float ro2=0.;vec3 med=vec3(.475,.452,.415);med=mix(med,vec3(.43,.335,.29),roz);med=mix(med,vec3(.245,.115,.088),clamp(ros,0.,1.));med=mix(med,vec3(.10,.115,.122),clamp(ngr,0.,1.)*(1.-ros));med=mix(med,vec3(.175,.088,.066),brun);
        if(av<1.){vec4 sp=spart(pc);float c0=sp.y,c1=sp.z;float l=.024+.018*c1;ro2=smoothstep(l+fw*.5,l-fw*.5,sp.x);vec3 al=c0<.87-roz*.55?mix(vec3(.50,.485,.45),vec3(.64,.615,.565),c1):c0<.95?mix(vec3(.54,.375,.29),vec3(.60,.46,.36),c1):c0<.98?vec3(.52,.44,.33):vec3(.30,.31,.31);
          al=mix(al,mix(vec3(.21,.095,.075),vec3(.40,.235,.185),c0*.6+c1*.4),clamp(ros,0.,1.));al=mix(al,mix(vec3(.07,.082,.09),vec3(.155,.17,.178),c0),clamp(ngr,0.,1.)*(1.-ros));al=mix(al,mix(vec3(.15,.062,.045),vec3(.30,.15,.11),c0*.5+c1*.5),brun);
          al*=.80+.34*c1;{vec2 um=mat2(cos(c0*40.),-sin(c0*40.),sin(c0*40.),cos(c0*40.))*vW.xz*.55+c1*9.;vec3 pm=textureGrad(tD,vec3(um,12.),dFdx(vW.xz)*.55,dFdy(vW.xz)*.55).rgb/uMed[12];al*=mix(vec3(1.),clamp(pm,.35,1.7),.85);}al*=.80+.2*smoothstep(.0,.13,sp.x);float gol=smoothstep(.52,.70,vn(vW.xz*.55+3.));mo=mix(al,mix(vec3(.27,.26,.238),vec3(.062,.058,.05),gol),ro2);mo=mix(mo,med,av);}else mo=med;
        float ros1=fbm(vW.xz*.42);mo*=(.46+.40*ros1)*(.86+.28*vn(vW.xz*.23+40.));
        // desenele din bucăți
        if((k==8.||k==9.)&&max(abs(w.x),abs(w.y))<2.){vec2 du=vec2(w.x,-w.y)/4.+.5;vec4 de=textureGrad(tDesen,vec2(du.x*.5+(k==9.?.5:0.),du.y),vec2(dFdx(w.x)*.125,dFdx(-w.y)*.25),vec2(dFdy(w.x)*.125,dFdy(-w.y)*.25));mo=mix(mo,de.rgb*(.46+.30*ros1),de.a);ro2*=1.-de.a;}
        // rostul drept de pe ax și rosturile de lucru, la distanțe inegale
        float ax_=smoothstep(.022+fw*.06,.008,abs(q+.02*sin(s*.7)))*step(.5,abs(k-8.))*step(.5,abs(k-9.));float tr=abs(fract(s/9.7)-.5)*9.7;ax_=max(ax_,smoothstep(.016+fw*.06,.004,tr)*.8*step(din,1e2));mo*=1.-.62*ax_;
        // petice de ciment turnate peste găuri, unele cu spărturi rare înfipte în ele
        vec2 pg=floor(vW.xz/6.5),pf2=fract(vW.xz/6.5)-.5;float ph=h12(pg+11.);if(ph>.80&&k!=8.&&k!=9.){vec2 o=pf2-(vec2(fract(ph*37.),fract(ph*91.))-.5)*.5;float an=atan(o.y,o.x),rz=(.35+1.0*fract(ph*53.))*(1.+.22*sin(an*3.+ph*40.)+.13*sin(an*7.+ph*90.)),dp=length(o)*6.5-rz-.05*vn(vW.xz*9.);float ip=smoothstep(.03,-.03,dp);vec3 ci=vec3(.20,.195,.18)*(.78+.44*vn(vW.xz*5.));if(fract(ph*71.)>.5){vec4 sq=spart(vW.xz*4.2+7.);ci=mix(ci,vec3(.36,.35,.32)*(.8+.3*sq.y),step(.24,sq.x)*step(.45,sq.z));}ci*=1.-.45*smoothstep(-.05,.0,dp);mo=mix(mo,ci,ip);ro2=mix(ro2,.8,ip);}
        t.rgb=mix(t.rgb,mo,moz);nr=mix(nr,vec3(.5+(vn(vW.xz*31.)-.5)*.05,.5+(vn(vW.xz*31.+9.)-.5)*.05,mix(.56,.94,max(ro2,av*.45))),moz);}
    }
    // crăpături și petice de ciment
    float pc=h12(floor(vW.xz/vec2(7.,5.)));vec2 pf=fract(vW.xz/vec2(7.,5.))-.5;if(ax&&pc>.88)t.rgb*=mix(1.,.72,smoothstep(.02,-.02,length(pf*vec2(7.,5.))-1.1-.35*sin(atan(pf.y,pf.x)*5.+pc*40.)));
  }
  alb=t.rgb*vC;vec2 nxy=nr.xy*2.-1.;float rg=nr.z;float met=0.;vec3 em=vec3(0);float ns=1.;
  if(L==3||L==4||L==14){rg=1.;}
  float mac=fbm(vW.xz*.045+vW.y*.03);
  if(sol){alb*=.78+.44*mac;
    if(L==0||L==15){ // asfalt: petice, fisuri, bălți
      vec2 g=vW.xz;{vec3 md=uMed[L]*vC;float lm=dot(alb,vec3(.33))/max(.01,dot(md,vec3(.33))*(.78+.44*mac));alb*=lm<.72?mix(.72,.60,smoothstep(.72,.2,lm))/max(lm,.08):1.;}
      {vec2 ce=floor(g/13.),q=fract(g/13.)-.5;float h=h12(ce+3.);if(h>.62){float an=h*40.;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q*13.;vec2 hs=vec2(.6+2.2*fract(h*17.),.5+1.3*fract(h*31.));float d=max(abs(q.x)-hs.x,abs(q.y)-hs.y);d+=.03*vn(g*7.);if(d<.06){float inp=smoothstep(.02,-.02,d);vec3 fi=textureGrad(tD,vec3(uv*1.7+.3,vL),gx*1.7,gy*1.7).rgb;alb=mix(alb,fi*vec3(.50,.50,.52)*vC*(.85+.3*vn(g*3.)),inp*.85);alb*=1.-.55*smoothstep(.055,.03,abs(d+.02))*step(.3,vn(g*2.));}}}
      float cr=abs(vn(g*.55+vn(g*1.7)*1.2)-.5);alb*=mix(1.,mix(.55,1.,smoothstep(.0,.014,cr+.012*vn(g*6.))),smoothstep(.35,.65,vn(g*.09+5.)));
      alb*=.86+.28*fbm(g*.6);
      float b=smoothstep(.56,.70,fbm(g*.21+13.)+.10*vn(g*2.3)-(1.-uUd)*.34);float um=max(uUd*smoothstep(.2,.7,fbm(g*.08))*.7,uPloaie*.62);
      alb*=mix(1.,.5,max(b,um));rg=mix(mix(rg,.45,um),.035,b);ns=mix(1.,.04,b);
    }else if(L==1||L==2||L==16){float um=max(uUd*smoothstep(.35,.75,fbm(vW.xz*.12+4.)),uPloaie*(.7+.3*vn(vW.xz*.6)));alb*=mix(1.,.62,um);rg=mix(rg,mix(.32,.14,uPloaie),um*.85);
      alb*=.9+.2*vn(vW.xz*1.3);}
    else if(L==11&&vW.y<.01){float ie=smoothstep(.47,.60,fbm(vW.xz*.05)+.12*vn(vW.xz*.9));alb=mix(alb*(.8+.4*vn(vW.xz*.4)),texture(tD,vec3(vU/2.4,3.)).rgb*vec3(1.0,.92,.70),ie*.9);}
    else if(L==4){float ie=vF.x>12.5?0.:smoothstep(.42,.62,fbm(vW.xz*.16));alb=mix(alb,texture(tD,vec3(vU/2.4,3.)).rgb*vec3(.95,.95,.8),ie);}
    else if(L==3){vec2 pg=vW.xz-vec2(-109.4,-216.2);float ps=dot(pg,vec2(.7431,.6692)),pq=abs(dot(pg,vec2(-.6692,.7431)));if(ps>-4.&&ps<834.&&pq<19.)alb=mix(alb,texture(tD,vec3(vU/4.,4.)).rgb*vec3(.72,.64,.50),.62*smoothstep(19.,17.,pq)*smoothstep(.42,.62,fbm(vW.xz*.35)+.06));alb=mix(vec3(dot(alb,vec3(.3,.6,.1))),alb,.72);alb*=mix(vec3(.88,.86,.58),vec3(.60,.76,.46),fbm(vW.xz*.09)*1.15)*(.62+.5*vn(vW.xz*2.1));}
  }else if(tip<.5||abs(N.y)>.3){alb*=.84+.32*mac;}
  if(abs(N.y)<.3){ // pereți: praf jos, prelingeri sus
    float y=vU.y;float st=fbm(vec2(vU.x*1.6+vS*37.,y*.16));alb*=mix(vec3(.72,.67,.6),vec3(1),smoothstep(.0,1.1,y+st*.7-.25));
    alb*=1.-.26*smoothstep(.5,.85,st)*(L==7?.4:1.);
  }
  gN=N;
  if(tip>8.5&&tip<9.5){float k=step(.5,fract(vU.x*.8));float uz=smoothstep(.35,.62,fbm(vU*vec2(3.,5.)+vW.xz));alb=mix(mix(vec3(.78,.76,.72),vec3(.55,.09,.07),k),alb*.8,uz*.75);}
  else if(tip>10.5&&tip<11.5){ // gard din scânduri verticale, distanțate cam cât un deget
    float x=vU.x/.128,f=abs(fract(x)-.5)*.128,aa=max(fwidth(vU.x),.0015);float gap=smoothstep(.0525-aa*.5,.0525+aa*.5,f)*smoothstep(.09,.02,aa);float id=h12(vec2(floor(x),floor(vS*97.)));
    vec3 lm=textureGrad(tD,vec3(vU.y*.42+id*3.,vU.x*.42,13.),vec2(dFdx(vU.y),dFdx(vU.x))*.42,vec2(dFdy(vU.y),dFdy(vU.x))*.42).rgb;alb=vC*(.84+.32*id)*(.72+.42*lm.g/.55)*mix(1.,.86,smoothstep(.09,.03,aa)*0.+smoothstep(.02,.09,aa));
    alb*=mix(1.,.10,gap);nxy=vec2(sign(fract(x)-.5)*smoothstep(.040,.052,f)*.55,0.);rg=.62;alb*=mix(.62,1.,smoothstep(.0,.28,vU.y));}
  else if(tip>.5&&abs(N.y)<.3){
    float W=vF.z,seed=vS,pet=step(1.5,seed);seed-=2.*pet;float fl=floor(vF.y+.5),stil=floor(fl/32.);fl-=stil*32.;vec2 p=vU;vec3 Vt=vec3(dot(V,T),dot(V,B),max(.03,dot(V,N)));vec2 par=-Vt.xy/Vt.z;
    float bay=3.1,fh=2.85,y0=1.05,ww=1.45,wh=1.4,sill=.85,arc=0.,ad=.16;
    if(tip<1.5){bay=2.9;fh=2.9;y0=.45;ww=1.15;wh=1.35;sill=.8;}          // 1 casă
    else if(tip<2.5){}                                                      // 2 bloc
    else if(tip<3.5){bay=3.4;fh=3.3;y0=.0;ww=3.0;wh=2.55;sill=.28;ad=.25;}  // 3 vitrină
    else if(tip<4.5){bay=3.2;fh=3.5;y0=.9;ww=1.5;wh=2.;sill=.8;ad=.25;}     // 4 instituție
    else if(tip<5.5){bay=4.5;fh=4.;y0=1.6;ww=3.6;wh=1.1;sill=1.2;}          // 5 hală
    else if(tip<6.5){bay=vF.z<1.7?vF.z:.78;fh=1.35;y0=.0;ww=.7;wh=1.3;sill=.02;ad=.05;}   // 6 balcon închis cu termopan
    else if(tip<7.5){bay=2.7;fh=4.2;y0=1.1;ww=1.1;wh=2.2;sill=1.;arc=1.;ad=.28;} // 7 arc (gară, biserici, case vechi)
    else if(tip>9.5){bay=1.85;fh=3.4;y0=1.45;ww=1.5;wh=1.62;sill=.95;ad=.14;} // 10 primăria: benzi și montanți turcoaz
    else {bay=1.6;fh=3.5;y0=.6;ww=1.3;wh=2.5;sill=.5;ad=.45;}               // 8 ritm vertical (prefectura)
    float nb=max(1.,floor((W-(tip>5.5&&tip<6.5?.05:.5))/bay+.35));float bw=W/nb;if(tip>2.5&&tip<3.5||tip>5.5&&tip<6.5)ww=bw-(tip<3.5?.35:.07);
    float ci=floor(p.x/bw),fi=floor((p.y-y0)/fh);vec2 c=vec2((ci+.5)*bw,y0+fi*fh+sill+wh*.5);
    bool ok=fi>=0.&&fi<fl&&W>bw*.6&&W>1.3;float id=h12(vec2(ci*7.3+seed*91.,fi*3.1+seed*17.));
    if(tip<1.5&&id<.12)ok=false;
    if(pet>.5&&tip>1.5&&tip<2.5&&fi>=0.&&fi<fl){ // fiecare apartament și-a izolat bucata lui
      float ap=2.+step(.55,fract(seed*7.7)),of=floor(seed*5.),ai=floor((ci+of)/ap);float h=h12(vec2(ai*5.3+seed*61.,fi*2.9+seed*23.)),u=h12(vec2(ai*3.1+seed*19.,floor(fi*.5)*4.7+seed*41.));
      float da=step(h,.27)+step(.90,u)*step(.27,h);
      if(da>.5){float h2=u>.90?u*10.-9.:h/.27,g=fract(h2*6.99);h2=floor(h2*6.99);vec3 pc=h2<.5?vec3(.80,.79,.75):h2<1.5?vec3(.78,.72,.58):h2<2.5?vec3(.72,.55,.25):h2<3.5?vec3(.58,.585,.58):h2<4.5?vec3(.60,.32,.19):h2<5.5?vec3(.74,.62,.44):vec3(.70,.70,.66);
        float x0=(ai*ap-of)*bw,xm=min(p.x-max(x0,0.),min(x0+ap*bw,W)-p.x),yy=p.y-y0-fi*fh;float gr=texture(tD,vec3(vU/1.7,1.)).g;alb=pc*(.86+.16*g)*(.90+.12*gr)*(1.-.10*fbm(vec2(p.x*1.1,p.y*.22)+seed*9.));
        alb*=mix(.62,1.,smoothstep(.0,.035,xm));alb*=mix(.66,1.,smoothstep(.0,.03,yy));alb*=mix(.80,1.,smoothstep(fh,fh-.05,yy));stil=0.;}}
    if(stil>.5&&tip<2.5&&fi>=0.&&fi<fl){ // blocuri: centuri și parapete colorate între etaje
      float yy=p.y-y0-fi*fh;vec3 rosu=stil>2.5?vec3(.58,.24,.13):vec3(.42,.20,.14);
      if(stil<1.5){float k=smoothstep(.06,.08,yy)*smoothstep(.84,.82,yy);alb=mix(alb,texture(tD,vec3(vU/1.5,7.)).rgb*vec3(1.05,.8,.72),k*.9);}
      else if(stil>6.5&&stil<7.5){ // pietonala: coloane de panouri cărămizii, de sus până jos, printre panouri bej
        float cap=step(nb-1.5,ci)+step(ci,.5),col=step(mod(ci+floor(seed*7.),3.),.5);vec2 qq=abs(p-c);float k=smoothstep(bw*.5-.03,bw*.5-.05,qq.x)*smoothstep(-.02,.02,max(qq.x-ww*.5-.12,qq.y-wh*.5-.12));alb=mix(alb,mix(vec3(.34,.145,.085),vec3(.27,.075,.058),step(.5,cap)*step(.5,seed))*(.75+.5*t.g),k*max(col,step(1.5,cap)*0.)*.94);
        float rx=abs(fract(p.x/bw+.5)-.5)*bw;alb*=mix(.72,1.,smoothstep(0.,.022,rx));}
      else if(stil>7.5){float rx=abs(fract(p.x/bw+.5)-.5)*bw;alb=mix(alb,vec3(.56,.27,.19),smoothstep(.09,.07,rx)*.85);}
      else if(stil<2.5||stil>5.5){float k=max(smoothstep(.0,.02,yy)*smoothstep(.13,.11,yy),smoothstep(.62,.64,yy)*smoothstep(.79,.77,yy));alb=mix(alb,alb*vec3(.70,.47,.40),k*.85);}
      else if(stil<3.5){float k=smoothstep(.02,.04,yy)*smoothstep(.86,.84,yy);alb=mix(alb,rosu*(.7+.6*t.g),k*.92);}
      else if(stil>4.5){float k=smoothstep(.02,.04,yy)*smoothstep(.86,.84,yy)*step(.5,h12(vec2(ci,seed*31.)));alb=mix(alb,mix(vec3(.10,.24,.52),vec3(.80,.60,.12),step(.55,h12(vec2(ci*1.7,seed*11.)))),k*.88);}
      else{vec2 qq=p-c;float k=smoothstep(.17,.15,max(abs(qq.x)-ww*.5,abs(qq.y)-wh*.5));alb=mix(alb,vec3(.8),k*.8);}
    }
    vec2 q=p-c,hf=vec2(ww,wh)*.5;
    float inn=max(abs(q.x)-hf.x,abs(q.y)-hf.y);if(arc>.5&&q.y>hf.y-hf.x)inn=length(vec2(q.x,q.y-(hf.y-hf.x)))-hf.x;
    if(ok){
      // ancadrament
      if(tip<1.5||arc>.5||tip>3.5&&tip<4.5){float a=smoothstep(.17,.16,inn);alb=mix(alb,mix(vec3(.86,.84,.78),alb*1.25,step(.5,fract(seed*7.))),a*step(0.,inn));}
      if(q.y<-hf.y&&q.y>-hf.y-.07&&abs(q.x)<hf.x+.09){alb=vec3(.72,.71,.68);} 
      else if(q.y<-hf.y-.07&&abs(q.x)<hf.x+.05)alb*=mix(.72,1.,clamp((-hf.y-.07-q.y)*1.6,0.,1.));
      if(tip>1.5&&tip<2.5&&dist<120.){float jy=abs(fract((p.y-y0)/fh)-.0);alb*=mix(.7,1.,smoothstep(0.,.012,min(jy,1.-jy)));}
      if(inn<0.){
        vec2 g=q+par*ad;float gi=max(abs(g.x)-hf.x,abs(g.y)-hf.y);if(arc>.5&&g.y>hf.y-hf.x)gi=length(vec2(g.x,g.y-(hf.y-hf.x)))-hf.x;
        if(gi>0.){ // glaful, cu umbră de contact
          vec2 o=abs(g)-hf;bool side=o.x>o.y;gN=side?-sign(g.x)*T:-sign(g.y)*B;alb=vC*t.rgb*.8;nxy=vec2(0);rg=.9;
        }else{
          float fr=.055;vec2 a=abs(g);float npan=tip>2.5&&tip<3.5?2.:(tip>5.5&&tip<6.5?(ww>1.1?2.:1.):(ww>1.3?2.:1.));
          float m=abs(fract((g.x+hf.x)/ww*npan+.5)-.5)*ww/npan;float cad=min(-gi,m);if(npan<1.5)cad=-gi;
          if(tip>6.5&&tip<7.5||tip>3.5&&tip<4.5)cad=min(cad,abs(g.y-hf.y*.35));
          bool lemn=fract(id*5.3)<.38&&tip<2.5;vec3 fc=lemn?vec3(.33,.2,.11):(fract(seed*13.)<.3?vec3(.25,.14,.08):vec3(.86));if(tip>2.5&&tip<3.5||tip>7.5)fc=tip>9.5?vec3(.30,.62,.57):(stil>.5&&tip<3.5?vec3(.74,.74,.72):vec3(.12,.12,.13));
          float w=smoothstep(fr+.004,fr-.004,cad);
          vec3 dr=vec3(par,1.);dr=normalize(dr);float lum;vec3 inr=vec3(.22,.19,.15);lum=.45;if(dist<110.)inr=camera(g,dr,vec2(-bw*.5,-hf.y-sill*.95),vec2(bw*.5,hf.y+.45),id*97.,lum);
          float per=fract(id*17.7);bool shop=tip>2.5&&tip<3.5;bool casa=tip<1.5||tip>3.5&&tip<4.5;float apr=shop?0.:step(1.-(casa?.30:.40),fract(id*41.3))*step(.5,uNoapte);float lmp=1.;if(apr>.5&&tip<9.5)per*=.78;
          if(tip>9.5){vec2 cg=g+par*.12;if(per<.8&&cg.y>hf.y*(per*2.4-1.))inr=mix(vec3(.62,.07,.08),vec3(.82,.8,.76),step(.5,fract(cg.x*4.6)))*(.78+.22*step(.12,fract(cg.x*9.2)));}
          else if(!shop&&per<.72){vec2 cg=g+par*.12;float open=per<.3?.0:.25+.5*fract(id*31.);float x=abs(cg.x)/hf.x;
            if(x>open){float pl=.8+.2*sin(cg.x*46.+sin(cg.y*3.)*1.5);inr=mix(vec3(.75,.73,.68),vec3(.8,.7,.55),fract(id*11.))*pl*.75;if(apr>.5){vec3 pz=per<.3?mix(vec3(.80,.62,.40),vec3(.62,.60,.58),step(.5,fract(id*29.)))*(per<.12?.42:.8):vec3(.72);vec2 bec=vec2(cg.x-(fract(id*7.1)-.5)*ww*.6,cg.y-hf.y*.7);lmp=.30+1.1*exp(-dot(bec,bec)*1.1);inr=pz*(.62+.38*pl)*(.9+.1*step(.12,fract((cg.y+hf.y)*(per<.3?.0:9.))));}}
            else if(per<.5)inr=mix(inr,vec3(.8),.35);}
          else if(!shop&&per>.9&&tip<2.5){inr=vec3(.55,.52,.47)*(.8+.2*step(.2,fract(g.y*18.)));w=max(w,0.);}
          if(shop){float mg=h12(vec2(floor(ci/2.)*3.7+seed*53.,seed*29.)),fe=fract(id*61.7);vec2 cg=g+par*.8;
            if(mg<.17){float pr=floor(cg.y*2.4);float r=h12(vec2(floor(cg.x*(5.+3.*h12(vec2(pr,id)))),pr)+id*9.);float raft=step(.12,fract(cg.y*2.4))*step(fract(cg.y*2.4),.35+.6*fract(r*5.3));vec3 mk=pow(vec3(.2+.75*r,.15+.7*fract(r*7.),.1+.7*fract(r*13.)),vec3(1.7));mk=mix(vec3(dot(mk,vec3(.33))),mk,.55);if(cg.y<.45)inr=mix(vec3(.05,.045,.04),mk,raft);}
            else if(mg<.36){float l=abs(fract(p.y*9.)-.5);inr=vec3(.50,.51,.52)*(.72+.5*l);w=max(w,.0);}
            else if(mg<.58){float pl=h12(floor(vec2(g.x*2.2,g.y*1.5)+id*40.));vec2 pp=fract(vec2(g.x*2.2,g.y*1.5)+id*40.);float on=step(.45,pl)*step(.07,pp.x)*step(pp.x,.93)*step(.07,pp.y)*step(pp.y,.93);vec3 af=pl<.62?vec3(.80,.79,.74):pl<.76?vec3(.62,.12,.08):pl<.9?vec3(.75,.58,.12):vec3(.10,.22,.45);af=mix(af,vec3(.12),step(.55,h12(floor(vec2(g.x*22.,g.y*17.))))*step(.3,pp.y)*step(pp.y,.75)*.6);inr=mix(inr*.6,af,on);}
            else if(mg<.76){inr=mix(vec3(.62,.64,.63),vec3(.70,.70,.66),vn(g*3.));vec3 fol=fe<.3?vec3(.48,.07,.07):fe<.6?vec3(.07,.17,.40):vec3(.06,.30,.17);float by=abs(g.y+.1);inr=mix(inr,fol,.9*(1.-smoothstep(.22,.225,by)));inr=mix(inr,vec3(.75),.8*(smoothstep(.255,.26,by)-smoothstep(.275,.28,by)));}
            else{vec2 mq=vec2(fract(cg.x*1.1+id)-.5,cg.y+.35);float man=smoothstep(.03,.0,max(abs(mq.x)-.13+.05*sin(mq.y*5.),abs(mq.y)-.72));vec3 hai=pow(vec3(.25+.6*fe,.2+.5*fract(fe*7.),.2+.55*fract(fe*13.)),vec3(1.6));inr=mix(inr*.75,hai,man*.9);}}
          float lit=step(1.-(shop?.30:.42),shop?h12(vec2(floor(ci/3.)+seed*37.,seed*71.)):0.)*uNoapte;if(!shop)lit=max(apr*uNoapte,step(.6,fract(id*41.3))*uNoapte*step(uNoapte,.5));lit*=shop?1.:lmp*(.45+.75*fract(id*53.1));if(!shop&&fract(id*67.)<.07)lit*=.55+.3*sin(uTimp*2.3+id*40.)*sin(uTimp*5.1);if(shop)lit=max(lit,.10*uNoapte);vec3 lc=mix(vec3(1.,.66,.34),vec3(.75,.88,1.),step(.72,fract(id*23.)));if(shop)lc=vec3(1.,.93,.82);else if(fract(id*67.)<.07)lc=vec3(.45,.62,1.);
          em=inr*(uAmbient*(shop?.09:.05)*(1.-uNoapte*.9)+lit*lc*(shop?1.25:1.35)*(.35+lum))*(1.-w);
          alb=mix(vec3(.012,.016,.018),fc,w);rg=mix(.045,.45,w);nxy=vec2(0);if(w<.5)nxy=(vec2(vn(p*1.3+seed*9.),vn(p*1.3+31.))-.5)*.022;ns=1.;met=0.;gM=1.-w;
        }
      }
    }
  }
  if(uPloaie>.5&&sol&&dist<26.){ // stropii fac cercuri pe apă
    vec2 rp=vec2(0);for(int k=0;k<2;k++){vec2 g=vW.xz*(k==0?3.1:4.3)+float(k)*7.3,c=floor(g),f=fract(g)-.5;float h=h12(c+float(k)*13.),q=fract(uTimp*(1.1+.5*h)+h*7.);vec2 d=f-(vec2(h12(c+5.),h12(c+9.))-.5)*.4;float l=length(d);rp+=d/max(l,.02)*sin((l-q*.42)*46.)*smoothstep(.10,.0,abs(l-q*.42))*(1.-q)*smoothstep(.5,.4,l);}
    gN+=(T*rp.x+B*rp.y)*.22*smoothstep(.5,.12,rg)*smoothstep(26.,10.,dist);}
  gN=normalize(gN+(T*nxy.x+B*nxy.y)*ns*(1.-smoothstep(60.,160.,dist)));gR=clamp(rg,.03,1.);gE=em;
}`)
     .replace('#include <map_fragment>','gM=0.;oras(diffuseColor.rgb);'+(bare?`{vec2 b=vU;float x=abs(fract(b.x/.13)-.5)*.13,y=b.y;bool on=x<.011||abs(y-.35)<.022||abs(y-1.35)<.022||(y>1.05&&y<1.14&&abs(fract(b.x/.26)-.5)<.4);if(!on||y>1.55-.12*abs(sin(b.x*1.2)))discard;diffuseColor.rgb=vC*.25;gR=.55;}`:''))
     .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;')
     .replace('#include <normal_fragment_maps>',`normal=normalize((viewMatrix*vec4(gl_FrontFacing?gN:-gN,0.)).xyz);`)
     .replace('void main() {',OGLINDA+'\nvoid main() {').replace('#include <lights_fragment_maps>',OGLINDESTE('gM>.5',false))
     .replace('#include <emissivemap_fragment>','totalEmissiveRadiance=gE;');
  };
  m.customProgramCacheKey=()=>'oras'+bare;return m;
}
