// Ploaia de vară: fire de apă în jurul camerei și stropi pe asfalt.
import * as THREE from 'three';import {U} from './materiale.js';
export class Ploaie{
  constructor(scene,n){const N=n,P=new Float32Array(N*6),K=new Float32Array(N*2);for(let i=0;i<N;i++){const x=Math.random(),y=Math.random(),z=Math.random();P.set([x,y,z,x,y,z],i*6);K[i*2]=0;K[i*2+1]=1}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('k',new THREE.BufferAttribute(K,1));
    const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:U.uTimp,c:{value:new THREE.Vector3()}},vertexShader:`attribute float k;uniform float t;uniform vec3 c;varying float a;void main(){vec3 B=vec3(26.,15.,26.);float v=.85+.3*fract(position.x*91.7);vec3 p=position*B;p.y-=t*11.*v;p.x+=t*1.2;p=mod(p-c,B)-B*.5+c;p-=vec3(-.05,.52,0.)*v*k*vec3(1.,.8,1.);float d=distance(p,cameraPosition);a=(1.-k*.75)*smoothstep(13.,5.,d)*smoothstep(.25,1.4,d);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
      fragmentShader:'varying float a;void main(){gl_FragColor=vec4(vec3(.62,.67,.72),a*.34);}'});
    this.m=new THREE.LineSegments(g,m);this.m.frustumCulled=false;this.m.visible=false;this.m.renderOrder=20;scene.add(this.m);}
  pas(cam){const on=U.uPloaie.value>.5;this.m.visible=on;if(on)this.m.material.uniforms.c.value.copy(cam.position)}
}
