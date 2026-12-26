// Mașinile: numerele, culorile și materialul; forma lor e în caroserie.js, iar desenul în planse.js
import * as THREE from 'three';
import {construieste as caroserie,MODELE,NUME,inaltimeNr} from './caroserie.js';
export {MODELE,NUME,inaltimeNr};export const construieste=caroserie;
// un singur material pentru toate mașinile: planșa dă culoarea, iar alfa ei spune din ce e făcut punctul
export function materialeMasina(simplu,tex){const v=new THREE.MeshPhysicalMaterial({color:0xffffff,roughness:.42,metalness:.35,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.0});v.userData.oglinda=1;v.userData.cheie='masina2';
  v.userData.extra=s=>{s.uniforms.uAuto={value:tex};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aT;attribute vec4 aC4;varying vec3 vAT;varying vec4 vAC;varying vec3 vAV;').replace('#include <color_vertex>',`vAT=aT;vAC=aC4;vAV=vec3(1.);
#ifdef USE_INSTANCING_COLOR
vAV=instanceColor.xyz;
#endif`);
    s.fragmentShader=s.fragmentShader.replace('void main() {','uniform mediump sampler2DArray uAuto;varying vec3 vAT;varying vec4 vAC;varying vec3 vAV;\nvoid main() {float aCod;').replace('#include <color_fragment>',`{vec4 aS=texture(uAuto,vec3(vAT.xy,max(0.,floor(vAT.z+.5))));if(vAT.z<-.5)aS=vAC;aCod=aS.a;float aV=smoothstep(.675,.74,aCod);diffuseColor.rgb*=aS.rgb*mix(vec3(1.),vAV,aV);}`)
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nif(aCod<.17){roughnessFactor=.045;metalnessFactor=0.;}else if(aCod<.5){roughnessFactor=.20;metalnessFactor=.55;}else if(aCod<.70){roughnessFactor=.62;metalnessFactor=0.;}').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nif(aCod<.70)material.clearcoat=0.;')};
  return[simplu(v)]}
export function numar(t){const c=document.createElement('canvas');c.width=416;c.height=92;const x=c.getContext('2d');x.fillStyle='#f4f4f0';x.fillRect(0,0,416,92);x.fillStyle='#1238a0';x.fillRect(0,0,40,92);x.fillStyle='#fff';x.font='bold 24px Arial';x.fillText('RO',4,80);x.fillStyle='#111';x.font='bold 74px "Arial Narrow",Arial';x.textAlign='center';x.fillText(t,226,73,350);const k=new THREE.CanvasTexture(c);k.colorSpace=THREE.SRGBColorSpace;k.anisotropy=8;return k}
export const VOPSELE=['#8d9296','#e2e2dd','#2e3033','#a9adaf','#26365a','#dad9d3','#5e6367','#8f9a86','#c4c7c9','#e6e5df','#3a3d41','#7a1f1c','#7c8184','#33507a','#1d1f22','#9c9071'].map(c=>new THREE.Color(c));
