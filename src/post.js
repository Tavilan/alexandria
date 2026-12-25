// Lanțul de imagine: ocluzie ambientală, strălucire, raze de soare, gradare de film, antialiasing.
import * as THREE from 'three';import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';import {N8AOPass} from '../vendor/N8AO.js';import {U} from './materiale.js';import {Pass,FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
// netezirea muchiilor într-o singură trecere: găsește muchia, îi caută capetele și amestecă pe lungimea ei (după FXAA 3.11, NVIDIA)
const FXAA=`uniform sampler2D tDiffuse;uniform vec2 r;varying vec2 u;
#define L(o) dot(textureLod(tDiffuse,u+(o)*r,0.).rgb,vec3(.299,.587,.114))
#define LP(p) dot(textureLod(tDiffuse,p,0.).rgb,vec3(.299,.587,.114))
void main(){vec3 c=textureLod(tDiffuse,u,0.).rgb;gl_FragColor=vec4(c,1.);float m=dot(c,vec3(.299,.587,.114)),d=L(vec2(0,-1)),s=L(vec2(0,1)),l=L(vec2(-1,0)),e=L(vec2(1,0));
  float mn=min(m,min(min(d,s),min(l,e))),mx=max(m,max(max(d,s),max(l,e))),ra=mx-mn;if(ra<max(.035,mx*.10))return;
  float dl=L(vec2(-1,-1)),sr=L(vec2(1,1)),sl=L(vec2(-1,1)),dr=L(vec2(1,-1)),ds=d+s,le=l+e;
  float eh=abs(-2.*l+dl+sl)+abs(-2.*m+ds)*2.+abs(-2.*e+dr+sr),ev=abs(-2.*s+sl+sr)+abs(-2.*m+le)*2.+abs(-2.*d+dl+dr);bool oz=eh>=ev;
  float a=oz?d:l,b=oz?s:e,ga=a-m,gb=b-m;bool pr=abs(ga)>=abs(gb);float gr=.25*max(abs(ga),abs(gb)),pas=oz?r.y:r.x,med;if(pr){pas=-pas;med=.5*(a+m);}else med=.5*(b+m);
  vec2 q=u;if(oz)q.y+=pas*.5;else q.x+=pas*.5;vec2 of=oz?vec2(r.x,0.):vec2(0.,r.y),p1=q-of,p2=q+of;float e1=LP(p1)-med,e2=LP(p2)-med;bool g1=abs(e1)>=gr,g2=abs(e2)>=gr;
  for(int i=0;i<8;i++){if(g1&&g2)break;float k=i<2?1.:i<4?1.5:i<6?2.:4.;if(!g1){p1-=of*k;e1=LP(p1)-med;g1=abs(e1)>=gr;}if(!g2){p2+=of*k;e2=LP(p2)-med;g2=abs(e2)>=gr;}}
  float d1=oz?u.x-p1.x:u.y-p1.y,d2=oz?p2.x-u.x:p2.y-u.y;bool dd=d1<d2;float po=-min(d1,d2)/(d1+d2)+.5;bool mic=m<med;float fo=(((dd?e1:e2)<0.)!=mic)?po:0.;
  float me=(2.*(ds+le)+dl+dr+sl+sr)/12.,s1=clamp(abs(me-m)/ra,0.,1.),s2=(-2.*s1+3.)*s1*s1;fo=max(fo,s2*s2*.6);vec2 f=u;if(oz)f.y+=fo*pas;else f.x+=fo*pas;gl_FragColor=vec4(textureLod(tDiffuse,f,0.).rgb,1.);}`;
// Netezire temporală: fiecare cadru e mutat cu o fracțiune de pixel, iar istoria se aduce la zi după adâncime și mișcarea camerei.
// Istoria care nu se mai potrivește cu vecinii ei (ceva a trecut prin față) se taie, deci nu rămân dâre.
const HAL=[...Array(8)].map((_,i)=>[2,3].map(b=>{let f=1,r=0,n=i+1;while(n){f/=b;r+=f*(n%b);n=n/b|0}return r-.5}));
class Temporal extends Pass{
  constructor(cam,adancime){super();this.cam=cam;this.ad=adancime;const o={type:THREE.HalfFloatType,depthBuffer:false};this.a=new THREE.WebGLRenderTarget(4,4,o);this.b=new THREE.WebGLRenderTarget(4,4,o);this.vp=new THREE.Matrix4();this.k=0;this.nou=1;
    this.m=new THREE.ShaderMaterial({uniforms:{c:{value:null},h:{value:null},d:{value:null},r:{value:new THREE.Vector2()},inv:{value:new THREE.Matrix4()},pv:{value:new THREE.Matrix4()},nou:{value:1},pj:{value:new THREE.Vector4()},pm:{value:new THREE.Vector3()}},depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`uniform sampler2D c,h,d;uniform vec2 r;uniform mat4 inv,pv;uniform float nou;uniform vec4 pj;uniform vec3 pm;varying vec2 u;
      vec3 t(vec3 x){return x/(1.+max(x.r,max(x.g,x.b)));}vec3 ti(vec3 x){return x/max(1e-4,1.-max(x.r,max(x.g,x.b)));}
      vec3 y(vec3 c){return vec3(dot(c,vec3(.25,.5,.25)),dot(c,vec3(.5,0.,-.5)),dot(c,vec3(-.25,.5,-.25)));}vec3 yi(vec3 c){return vec3(c.x+c.y-c.z,c.x+c.z,c.x-c.y-c.z);}
      vec3 C(vec2 p){return y(t(max(textureLod(c,p,0.).rgb,0.)));}vec3 H(vec2 p){return t(max(textureLod(h,p,0.).rgb,0.));}
      vec3 cub(vec2 p){vec2 s=p/r,q=floor(s-.5)+.5,f=s-q,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,a=(q-1.)*r,b=(q+2.)*r,m=(q+w2/w)*r;
        vec4 o=vec4(H(vec2(m.x,a.y)),1.)*w.x*w0.y+vec4(H(vec2(a.x,m.y)),1.)*w0.x*w.y+vec4(H(m),1.)*w.x*w.y+vec4(H(vec2(b.x,m.y)),1.)*w3.x*w.y+vec4(H(vec2(m.x,b.y)),1.)*w.x*w3.y;return max(o.rgb/o.a,0.);}
      void main(){vec3 m=C(u);gl_FragColor=vec4(ti(clamp(yi(m),0.,.9999)),1.);if(nou>.5)return;
        vec3 s=m,s2=m*m,mn=m,mx=m;for(int i=0;i<9;i++){if(i==4)continue;vec3 v=C(u+vec2(i%3-1,i/3-1)*r);s+=v;s2+=v*v;mn=min(mn,v);mx=max(mx,v);}s/=9.;vec3 e=sqrt(max(s2/9.-s*s,0.))*1.6;mn=max(mn,s-e);mx=min(mx,s+e);
        vec2 o=vec2(0);float z=textureLod(d,u,0.).r;for(int i=0;i<4;i++){vec2 k=vec2(i%2*2-1,i/2*2-1)*r;float q=textureLod(d,u+k,0.).r;if(q<z){z=q;o=k;}}
        vec4 w=inv*vec4((u+o)*2.-1.,z*2.-1.,1.);w/=w.w;if(pj.w>0.&&length(w.xz-pj.xz)<pj.w&&w.y>pj.y+.10&&w.y<pj.y+2.1)w.xyz-=pm;vec4 p=pv*vec4(w.xyz,1.);vec2 q=p.xy/p.w*.5+.5-o;if(p.w<=0.||q.x<0.||q.y<0.||q.x>1.||q.y>1.)return;
        vec3 is=y(cub(q)),ce=(mn+mx)*.5,ex=(mx-mn)*.5+1e-4,di=is-ce,un=abs(di/ex);float mu=max(un.x,max(un.y,un.z));if(mu>1.)is=ce+di/mu;
        float a=mix(.075,.16,clamp(length((q-u)/r)*.05,0.,1.));gl_FragColor=vec4(ti(clamp(yi(mix(is,m,a)),0.,.9999)),1.);}`});this.q=new FullScreenQuad(this.m)}
  setSize(w,h){this.a.setSize(w,h);this.b.setSize(w,h);this.w=w;this.h=h;this.m.uniforms.r.value.set(1/w,1/h);this.nou=1}
  // înainte de desenare: camera se mută cu o fracțiune de pixel
  muta(){const c=this.cam;c.updateMatrixWorld();this.P0=c.projectionMatrix.clone();const [x,y]=HAL[this.k=(this.k+1)%8];c.projectionMatrix.elements[8]+=2*x/this.w;c.projectionMatrix.elements[9]+=2*y/this.h;c.projectionMatrixInverse.copy(c.projectionMatrix).invert()}
  gata(){this.cam.projectionMatrix.copy(this.P0);this.cam.projectionMatrixInverse.copy(this.P0).invert()}
  render(r,out,inp){const u=this.m.uniforms,c=this.cam,vp=new THREE.Matrix4().multiplyMatrices(this.P0,c.matrixWorldInverse);u.c.value=inp.texture;u.h.value=this.b.texture;u.d.value=this.ad();u.inv.value.copy(vp).invert();u.pv.value.copy(this.vp);u.nou.value=this.nou;this.nou=0;this.vp.copy(vp);r.setRenderTarget(this.a);this.q.render(r);[this.a,this.b]=[this.b,this.a];
    this.cp??=new FullScreenQuad(new THREE.ShaderMaterial({uniforms:{c:{value:null}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'uniform sampler2D c;varying vec2 u;void main(){gl_FragColor=texture2D(c,u);}',depthTest:false,depthWrite:false}));this.cp.material.uniforms.c.value=this.b.texture;r.setRenderTarget(out);this.cp.render(r)}
}
export class Post{constructor(r,scene,cam,q){this.r=r;this.cam=cam;const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType});this.c=new EffectComposer(r,rt);
  if(q.ao){this.ao=new N8AOPass(scene,cam,4,4);Object.assign(this.ao.configuration,{aoRadius:2.6,distanceFalloff:1,intensity:3.1,color:new THREE.Color(0,0,0),halfRes:true,depthAwareUpsampling:true,gammaCorrection:false,transparencyAware:false});this.ao.autoDetectTransparency=false;this.ao.setQualityMode(q.ao);this.c.addPass(this.ao);if(q.taa){Object.assign(this.ao.configuration,{aoSamples:6,denoiseSamples:3});this.ta=new Temporal(cam,()=>this.ao.beautyRenderTarget.depthTexture);this.c.addPass(this.ta)}}else this.c.addPass(new RenderPass(scene,cam));
  if(q.bloom){this.b=new UnrealBloomPass(new THREE.Vector2(256,256),.22,.75,1.15);/* sclipirile de soare pe vopsea au valori uriașe și lăsau pătrate în halou */{const h=this.b.materialHighPassFilter;h.fragmentShader=h.fragmentShader.replace(/vec4 texel = texture2D\([^;]+;/,'$& texel.rgb=min(texel.rgb,vec3(5.));');h.needsUpdate=true}this.c.addPass(this.b)}
  this.g=new ShaderPass({uniforms:{tDiffuse:{value:null},cl:{value:q.taa?.09:0},exp:{value:1},s:{value:new THREE.Vector3()},raze:{value:0},no:{value:0},t:U.uTimp,cald:{value:0},v:{value:1},fl:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D tDiffuse;uniform float cl,exp,raze,no,t,cald,v,fl;uniform vec3 s;varying vec2 u;
   vec3 agx(vec3 c){mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);mat3 B=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
    const mat3 I=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956);const mat3 O=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);c=A*(I*c);c=clamp((log2(max(c,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 x=c,x2=x*x,x4=x2*x2;c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;
    // gradare: contrast și saturație de film
    float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.16));c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.14);c=B*c;c=pow(max(c,0.),vec3(2.2));return clamp(O*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec3 c=texture2D(tDiffuse,u).rgb;if(cl>0.){vec2 px=1./vec2(textureSize(tDiffuse,0));vec3 a=texture2D(tDiffuse,u+vec2(px.x,0.)).rgb,b=texture2D(tDiffuse,u-vec2(px.x,0.)).rgb,d=texture2D(tDiffuse,u+vec2(0.,px.y)).rgb,e=texture2D(tDiffuse,u-vec2(0.,px.y)).rgb;vec3 mn=min(c,min(min(a,b),min(d,e))),mx=max(c,max(max(a,b),max(d,e)));c=clamp(c+(c*4.-a-b-d-e)*cl,mn,mx);}
    if(raze>.01&&s.z>0.){vec2 d=(s.xy-u)/12.;vec2 p=u+d*h(u+fract(t));vec3 a=vec3(0);float w=1.;for(int i=0;i<12;i++){vec3 q=texture2D(tDiffuse,p).rgb;float b=dot(q,vec3(.3,.5,.2));a+=min(q,vec3(6.))*smoothstep(.9,2.6,b)*w;w*=.89;p+=d;}c+=a*.0075*raze*(1.-smoothstep(.0,1.3,length(s.xy-u)));}
    c*=exp;
    // noaptea ochiul vede culorile doar unde e lumină; în întuneric rămân griul și albastrul
    if(no>.5){float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(.74,.92,1.42)*l*.8,c,.16+.84*smoothstep(.05,.55,max(l,max(c.r,c.b)*.8)));}
    c=agx(c);c=mix(c,c*vec3(1.05,1.0,.93)+vec3(.0,.002,.008)*(1.-c),cald);vec2 q=u-.5;c*=1.-dot(q,q)*.24*v;c+=(h(u*913.+t)-.5)*.008;c=mix(c,vec3(1),fl);
    gl_FragColor=vec4(mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)),1.);}`});this.c.addPass(this.g);if(q.smaa&&!q.taa){this.aa=new ShaderPass({uniforms:{tDiffuse:{value:null},r:{value:new THREE.Vector2(1,1)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:FXAA});this.c.addPass(this.aa)}this.v=new THREE.Vector3()}
  marime(w,h,pr){this.c.setPixelRatio(pr);this.c.setSize(w,h);this.b?.setSize(w*pr*.28,h*pr*.28);this.aa?.uniforms.r.value.set(1/Math.floor(w*pr),1/Math.floor(h*pr))}
  deseneaza(o){const u=this.g.uniforms;this.r.toneMapping=THREE.NoToneMapping;u.exp.value=(o?.exp??1)*1.12;u.cald.value=o?.cald??.6;u.no.value=U.uNoapte.value;u.t.value=U.uTimp.value;this.v.copy(U.uSoare.value).multiplyScalar(1000).add(this.cam.position).project(this.cam);const f=new THREE.Vector3();this.cam.getWorldDirection(f);const d=f.dot(U.uSoare.value);u.s.value.set(this.v.x*.5+.5,this.v.y*.5+.5,d);u.raze.value=Math.max(0,d)*(U.uNoapte.value>.6?0:1);const T=this.ta;if(T){const j=o?.erou;if(j){const p=T.m.uniforms.pj.value,m=T.m.uniforms.pm.value;m.set(j.x-p.x,j.y-p.y,j.z-p.z);if(m.lengthSq()>9)m.set(0,0,0);p.set(j.x,j.y,j.z,1.35)}T.muta()}this.c.render();T?.gata()}}
