// Zidul de piatră și șindrila din locurile refăcute: texturi calculate dinainte cu tools/10_piatra.py, cerute abia când te apropii.
import * as THREE from 'three';
const cere=(f,srgb)=>{const t=new THREE.Texture();t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;if(srgb)t.colorSpace=THREE.SRGBColorSpace;let n=0;const im=new Image();im.onload=()=>{t.image=im;t.needsUpdate=true};im.onerror=()=>{if(n++<5)setTimeout(()=>{im.src=f+'?'+n},300*2**n)};im.src=f;return t};
const pereche=(n,m)=>({map:cere(`tex/padure/${n}_d.webp`,1),nor:cere(`tex/padure/${n}_n.webp`),m});
// fel 1: lespezi mari cu rost lat de mortar; fel 2: bolovani mărunți, colțuroși, gri
export const texturaPiatra=fel=>fel===1?pereche('lespezi',2.9):pereche('bolovani',2.9);
export const texturaSindrila=()=>pereche('solzi',2.4);
