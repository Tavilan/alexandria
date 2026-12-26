// Cerul: fotografii HDR reale (Poly Haven), soarele găsit în imagine, lumina de mediu cu reflexie de la sol.
import * as THREE from 'three';import {HDRLoader} from 'three/addons/loaders/HDRLoader.js';import {U} from './materiale.js';
// rot e ales ca soarele să stea ca în realitate: dimineața la răsărit, ziua spre sud, seara la apus (x e estul, z e sudul)
export const ORE={
  dimineata:{f:'dupa',rot:.82,sol:[1,.86,.66],put:7.2,elev:.42,amb:1.0,ceata:[.70,.78,.90],dens:.00055,glow:[.42,.27,.12],exp:1.3,ud:.55,noapte:0},
  zi:{f:'zi',rot:-1.145,sol:[1,.93,.80],put:8.3,elev:.95,amb:1.15,ceata:[.66,.78,.92],dens:.0005,glow:[.2,.16,.1],exp:1.08,ud:.12,noapte:0},
  apus:{f:'apus',rot:-2.32,sol:[1,.58,.28],put:8.0,elev:.17,amb:.95,ceata:[.80,.62,.56],dens:.00105,glow:[1.0,.46,.16],exp:1.15,ud:.35,noapte:.35},
  ploaie:{f:'dupa',rot:2.2,sol:[.86,.92,1],put:.7,elev:.9,amb:1.25,k:.55,gri:.85,ceata:[.50,.55,.60],dens:.0019,glow:[.0,.0,.0],exp:2.0,ud:1,noapte:0,ploaie:1},
  noapte:{f:'noapte',rot:0,sol:[.55,.68,1],put:.6,elev:.8,amb:4.2,k:.026,ceata:[.026,.036,.062],dens:.0009,glow:[.006,.009,.016],exp:2.1,ud:.7,noapte:1}};
export class Cer{
  constructor(r,scene,csm){Object.assign(this,{r,scene,csm});this.g=new THREE.SphereGeometry(4000,48,24);this.mat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{t:{value:null},rot:{value:0},k:{value:1},fc:{value:new THREE.Color()},gl:{value:new THREE.Color()},s:U.uSoare,des:{value:0}},vertexShader:'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w*.99999;}',
    fragmentShader:`uniform sampler2D t;uniform float rot,k,des;uniform vec3 fc,gl,s;varying vec3 v;void main(){vec3 d=normalize(v);float e=max(d.y,.004);vec2 u=vec2(fract((atan(d.z,d.x)+rot)/6.2831853+.5),acos(clamp(e,-1.,1.))/3.14159265);
    vec3 c=min(textureLod(t,vec2(u.x,1.-u.y),0.).rgb,vec3(60.))*k;c=mix(c,vec3(dot(c,vec3(.25,.6,.15)))*mix(vec3(1.02,1.,.97),vec3(.93,1.,1.10),step(.7,des)),des);float so=max(0.,dot(d,s));vec3 f=fc+gl*(pow(so,6.)*.55+pow(so,40.)*.6);float h=exp(-max(0.,d.y)*13.);gl_FragColor=vec4(mix(c,f,h*.92),1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`});this.m=new THREE.Mesh(this.g,this.mat);this.m.frustumCulled=false;this.m.renderOrder=-10;scene.add(this.m);this.p=new THREE.PMREMGenerator(r);this.cache={}}
  async pregateste(n){const o=ORE[n];return this.cache[o.f]??=new HDRLoader().setDataType(THREE.HalfFloatType).loadAsync(`cer/${o.f}.hdr`).then(t=>{t.wrapS=THREE.RepeatWrapping;t.minFilter=THREE.LinearFilter;t.generateMipmaps=false;const {data,width:w,height:h}=t.image;let b=-1,bi=0;for(let i=0;i<data.length;i+=4){const l=THREE.DataUtils.fromHalfFloat(data[i])+THREE.DataUtils.fromHalfFloat(data[i+1]);if(l>b){b=l;bi=i/4}}t.userData={u:(bi%w+.5)/w,v:(Math.floor(bi/w)+.5)/h};return t})}
  async pune(n){const o=ORE[n],t=await this.pregateste(n);this.ora=n;this.o=o;this.mat.uniforms.t.value=t;this.mat.uniforms.rot.value=o.rot;this.mat.uniforms.k.value=o.k||1;const az=(t.userData.u-.5)*6.2831853-o.rot;let el=(.5-t.userData.v)*Math.PI;el=Math.abs(el);if(el<.12)el=o.elev;if(n==='noapte')el=o.elev;
    U.uSoare.value.set(Math.cos(az)*Math.cos(el),Math.sin(el),Math.sin(az)*Math.cos(el)).normalize();U.uNoapte.value=o.noapte;U.uUd.value=o.ud;U.uCeataSoare.value.setRGB(...o.glow);this.mat.uniforms.fc.value.setRGB(...o.ceata);this.mat.uniforms.gl.value.setRGB(...o.glow);
    this.scene.fog.color.setRGB(...o.ceata);this.scene.fog.density=o.dens;
    const s=new THREE.Scene(),m=this.m.clone();m.material=this.mat;s.add(m);const sol=new THREE.Mesh(new THREE.CircleGeometry(3000,32),new THREE.MeshBasicMaterial({color:new THREE.Color(...o.ceata).multiply(new THREE.Color(.50,.43,.34))}));sol.rotation.x=-Math.PI/2;sol.position.y=-6;s.add(sol);const tm=this.r.toneMapping;this.r.toneMapping=THREE.NoToneMapping;
    this.mat.uniforms.des.value=n==='zi'||n==='dimineata'?.5:o.gri||.15;const e=this.p.fromScene(s,0,.1,9000).texture;this.mat.uniforms.des.value=o.gri||0;U.uPloaie.value=o.ploaie||0;this.r.toneMapping=tm;this.env?.dispose();this.env=e;this.scene.environment=e;this.scene.environmentIntensity=o.amb;U.uAmbient.value.setRGB(...o.ceata).multiplyScalar(1.5);
    this.peOra?.();this.csm.lightDirection.copy(U.uSoare.value).negate();for(const l of this.csm.lights){l.color.setRGB(...o.sol);l.intensity=o.put}this.r.toneMappingExposure=o.exp}
}
