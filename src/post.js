// Lanțul de imagine: ocluzie ambientală, strălucire, raze de soare, gradare de film, antialiasing.
import * as THREE from 'three';import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';import {N8AOPass} from '../vendor/N8AO.js';import {U} from './materiale.js';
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
export class Post{constructor(r,scene,cam,q){this.r=r;this.cam=cam;const rt=new THREE.WebGLRenderTarget(4,4,{type:THREE.HalfFloatType});this.c=new EffectComposer(r,rt);
  if(q.ao){this.ao=new N8AOPass(scene,cam,4,4);Object.assign(this.ao.configuration,{aoRadius:2.6,distanceFalloff:1,intensity:3.1,color:new THREE.Color(0,0,0),halfRes:true,depthAwareUpsampling:true,gammaCorrection:false,transparencyAware:false});this.ao.autoDetectTransparency=false;this.ao.setQualityMode(q.ao);this.c.addPass(this.ao)}else this.c.addPass(new RenderPass(scene,cam));
  if(q.bloom){this.b=new UnrealBloomPass(new THREE.Vector2(256,256),.22,.75,1.15);/* sclipirile de soare pe vopsea au valori uriașe și lăsau pătrate în halou */{const h=this.b.materialHighPassFilter;h.fragmentShader=h.fragmentShader.replace(/vec4 texel = texture2D\([^;]+;/,'$& texel.rgb=min(texel.rgb,vec3(5.));');h.needsUpdate=true}this.c.addPass(this.b)}
  this.g=new ShaderPass({uniforms:{tDiffuse:{value:null},exp:{value:1},s:{value:new THREE.Vector3()},raze:{value:0},no:{value:0},t:U.uTimp,cald:{value:0},v:{value:1},fl:{value:0}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
   fragmentShader:`uniform sampler2D tDiffuse;uniform float exp,raze,no,t,cald,v,fl;uniform vec3 s;varying vec2 u;
   vec3 agx(vec3 c){mat3 A=mat3(.856627153315983,.137318972929847,.11189821299995,.0951212405381588,.761241990602591,.0767994186031903,.0482516061458583,.101439036467562,.811302368396859);mat3 B=mat3(1.1271005818144368,-.1413297634984383,-.14132976349843826,-.11060664309660323,1.157823702216272,-.11060664309660294,-.016493938717834573,-.016493938717834257,1.2519364065950405);
    const mat3 I=mat3(.6274,.0691,.0164,.3293,.9195,.0880,.0433,.0113,.8956);const mat3 O=mat3(1.6605,-.1246,-.0182,-.5876,1.1329,-.1006,-.0728,-.0083,1.1187);c=A*(I*c);c=clamp((log2(max(c,1e-10))+12.47393)/(4.026069+12.47393),0.,1.);vec3 x=c,x2=x*x,x4=x2*x2;c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;
    // gradare: contrast și saturație de film
    float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.22));c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.22);c=B*c;c=pow(max(c,0.),vec3(2.2));return clamp(O*c,0.,1.);}
   float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
   void main(){vec3 c=texture2D(tDiffuse,u).rgb;
    if(raze>.01&&s.z>0.){vec2 d=(s.xy-u)/12.;vec2 p=u+d*h(u+fract(t));vec3 a=vec3(0);float w=1.;for(int i=0;i<12;i++){vec3 q=texture2D(tDiffuse,p).rgb;float b=dot(q,vec3(.3,.5,.2));a+=min(q,vec3(6.))*smoothstep(.9,2.6,b)*w;w*=.89;p+=d;}c+=a*.0128*raze*(1.-smoothstep(.0,1.3,length(s.xy-u)));}
    c*=exp;
    // noaptea ochiul vede culorile doar unde e lumină; în întuneric rămân griul și albastrul
    if(no>.5){float l=dot(c,vec3(.25,.6,.15));c=mix(vec3(.74,.92,1.42)*l*.8,c,.16+.84*smoothstep(.05,.55,max(l,max(c.r,c.b)*.8)));}
    c=agx(c);c=mix(c,c*vec3(1.05,1.0,.93)+vec3(.0,.002,.008)*(1.-c),cald);vec2 q=u-.5;c*=1.-dot(q,q)*.42*v;c+=(h(u*913.+t)-.5)*.008;c=mix(c,vec3(1),fl);
    gl_FragColor=vec4(mix(c*12.92,1.055*pow(max(c,0.),vec3(1./2.4))-.055,step(.0031308,c)),1.);}`});this.c.addPass(this.g);if(q.smaa){this.aa=new ShaderPass({uniforms:{tDiffuse:{value:null},r:{value:new THREE.Vector2(1,1)}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:FXAA});this.c.addPass(this.aa)}this.v=new THREE.Vector3()}
  marime(w,h,pr){this.c.setPixelRatio(pr);this.c.setSize(w,h);this.b?.setSize(w*pr*.28,h*pr*.28);this.aa?.uniforms.r.value.set(1/Math.floor(w*pr),1/Math.floor(h*pr))}
  deseneaza(o){const u=this.g.uniforms;this.r.toneMapping=THREE.NoToneMapping;u.exp.value=(o?.exp??1)*1.18;u.cald.value=o?.cald??.6;u.no.value=U.uNoapte.value;u.t.value=U.uTimp.value;this.v.copy(U.uSoare.value).multiplyScalar(1000).add(this.cam.position).project(this.cam);const f=new THREE.Vector3();this.cam.getWorldDirection(f);const d=f.dot(U.uSoare.value);u.s.value.set(this.v.x*.5+.5,this.v.y*.5+.5,d);u.raze.value=Math.max(0,d)*(U.uNoapte.value>.6?0:1);this.c.render()}}
