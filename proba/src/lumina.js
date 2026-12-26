// Lumina din oraș: cât cer se vede din fiecare loc și cât soare se întoarce de pe stradă și de pe pereți.
// Clădirile și coroanele din jurul jucătorului se desenează văzute de sus, ca hartă de înălțimi; placa video plimbă raze prin ea
// și scrie două hărți mici, pe care le citesc apoi toate materialele. Se refac doar când te-ai mutat destul sau când se schimbă ora.
import * as THREE from 'three';import {U} from './materiale.js';import {CS} from './oras.js';
const N=320,M=1.5,HM=64; // celule, metri pe celulă, înălțimea maximă
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const COMUN=`precision highp float;varying vec2 u;uniform sampler2D tH;uniform vec3 s;
vec2 hh(vec2 p){vec4 t=textureLod(tH,p,0.);return t.rg*${HM}.;}
const float PX=1./${(N*M).toFixed(1)};`;
// 1. soarele la sol: raza urcă spre soare prin harta de înălțimi
const SOARE=COMUN+`void main(){float l=length(s.xz),tn=s.y/max(l,1e-3);vec2 d=s.xz/max(l,1e-3);float b=1.,c=0.,r=.8;for(int i=0;i<34;i++){float y=r*tn;if(y>${HM}.)break;vec2 h=hh(u+d*r*PX);b=min(b,smoothstep(1.2,-.4,h.x-y));if(y>2.2&&y<h.y)c+=min(1.,r*.09)*.8;r+=.9+r*.075;}
  gl_FragColor=vec4(b*mix(1.,.16,min(1.,c)),0.,0.,1.);}`;
// 2. cerul văzut de la patru înălțimi și lumina întoarsă: r = de pe sol, g = de pe pereți, b = umbra coroanei
const CER=`layout(location=1) out highp vec4 g1;\n`+COMUN+`uniform sampler2D tS;uniform float sus;
void main(){vec4 hc=vec4(1.,4.,9.,18.),vis=vec4(0.);float so=0.,pe=0.,w0=0.;vec2 h0=hh(u);vec2 ds=normalize(s.xz+1e-4);
  for(int k=0;k<20;k++){float a=(float(k)+.5)*.314159;vec2 d=vec2(cos(a),sin(a));vec4 tb=vec4(0.),tc=vec4(0.);float r=1.1,liber=1.,afara=step(h0.x,1.);float tr=1.;
    for(int i=0;i<15;i++){vec2 p=u+d*r*PX;vec2 h=hh(p);float plin=step(1.,h.x);if(afara<.5){if(plin<.5)afara=1.;}else{tb=max(tb,(vec4(h.x)-hc)/r);tc=max(tc,(vec4(h.y)-hc)/r*step(hc,vec4(h.y)));
        float w=1./(1.+r*.16);if(tr>.02){float lit=textureLod(tS,p,0.).r;if(plin<.5){so+=lit*w*tr;w0+=w;}else{float sp=textureLod(tS,u+d*max(r-2.5,0.)*PX,0.).r;pe+=sp*max(0.,-dot(d,ds))*tr*min(1.,h.x/r)*1.4;w0+=w;tr=0.;}}else w0+=w;}
      r+=1.1+r*.26;}
    vec4 cb=1./(1.+max(tb,0.)*max(tb,0.)),cc=1./(1.+max(tc,0.)*max(tc,0.));vis+=cb-.45*max(vec4(0.),cb-cc);}
  vis/=20.;vis=mix(vis,vis*.62,step(hc,vec4(h0.y))*step(h0.x,1.));gl_FragColor=vis;g1=vec4(so/max(w0,.01),clamp(pe/20.*2.2,0.,1.),h0.y>1.&&h0.x<1.?1.:0.,1.);}`;
export class Lumina{
  constructor(r,oras,nat,csm){Object.assign(this,{r,oras,nat,csm});const c=this.cv=document.createElement('canvas');c.width=c.height=N;this.x=c.getContext('2d',{willReadFrequently:true});this.h=new THREE.DataTexture(new Uint8Array(N*N*4),N,N);this.h.magFilter=this.h.minFilter=THREE.LinearFilter;
    const o={depthBuffer:false,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter};this.rs=new THREE.WebGLRenderTarget(N,N,o);this.rc=new THREE.WebGLRenderTarget(N,N,{...o,count:2});
    this.ms=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:SOARE,uniforms:{tH:{value:this.h},s:U.uSoare},depthTest:false,depthWrite:false});
    this.mc=new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:CER.replace('layout(location=1) out highp vec4 g1;','layout(location=1) out highp vec4 g1;'),uniforms:{tH:{value:this.h},tS:{value:this.rs.texture},s:U.uSoare},depthTest:false,depthWrite:false});
    this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.ms);this.q.frustumCulled=false;this.sc=new THREE.Scene();this.sc.add(this.q);this.cam=new THREE.Camera();U.tVis.value=this.rc.textures[0];U.tInt.value=this.rc.textures[1]}
  harta(cx,cz){const {x}=this,D=this.oras.D,ox=this.ox=(Math.round(cx/M)-N/2)*M,oz=this.oz=(Math.round(cz/M)-N/2)*M;x.globalCompositeOperation='source-over';x.fillStyle='#000';x.fillRect(0,0,N,N);x.globalCompositeOperation='lighten';
    const X=v=>(v-ox)/M,Y=v=>(v-oz)/M,c0=Math.floor(ox/CS)-1,c1=Math.floor((ox+N*M)/CS)+1,r0=Math.floor(-(oz+N*M)/CS)-1,r1=Math.floor(-oz/CS)+1,hx=h=>Math.max(0,Math.min(255,Math.round(h/HM*255)));
    for(let i=c0;i<=c1;i++)for(let j=r0;j<=r1;j++){const k=i+','+j,o=this.oras.per.get(k);if(o)for(const q of o.b||[]){const b=D.b[q],P=b[5];x.fillStyle=`rgb(${hx(b[1]/10+(b[0]===0?1.2:.4))},0,0)`;x.beginPath();let a=0,e=0;for(let n=0;n<P.length;n+=2){a+=P[n];e+=P[n+1];n?x.lineTo(X(a/10),Y(-e/10)):x.moveTo(X(a/10),Y(-e/10))}x.fill()}
      for(const t of this.nat.per?.get(k)||[]){const T=this.nat.tipuri[t.n];if(!T)continue;x.fillStyle=`rgb(0,${hx(T.H*t.s*.9)},0)`;x.beginPath();x.arc(X(t.x),Y(t.z),Math.max(1,T.W*.40*t.s/M),0,7);x.fill()}}
    this.h.image.data.set(x.getImageData(0,0,N,N).data);this.h.needsUpdate=true}
  // plin: și harta de înălțimi, nu doar soarele
  reface(cx,cz){this.harta(cx,cz);const r=this.r,t=r.getRenderTarget(),e=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;const tm=r.toneMapping;r.toneMapping=THREE.NoToneMapping;this.q.material=this.ms;r.setRenderTarget(this.rs);r.render(this.sc,this.cam);this.q.material=this.mc;r.setRenderTarget(this.rc);r.render(this.sc,this.cam);r.setRenderTarget(t);r.toneMapping=tm;r.shadowMap.autoUpdate=e;U.uVis.value.set(this.ox,this.oz,1/(N*M),1);this.cx=cx;this.cz=cz;this.sch=false;
    const l=this.csm.lights[0];U.uSolLum.value.copy(l.color).multiplyScalar(l.intensity*Math.max(.05,U.uSoare.value.y))}
  pas(cx,cz){if(this.sch!==false||Math.hypot(cx-this.cx,cz-this.cz)>45||this.nr!==this.oras.per.size&&(this.astept=(this.astept||0)+1)>40){this.astept=0;this.nr=this.oras.per.size;this.reface(cx,cz)}}
}
