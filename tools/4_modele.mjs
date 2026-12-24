import {NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS,EXTMeshoptCompression} from '@gltf-transform/extensions';
import {dedup,prune,resample,textureCompress,simplify,weld,join,flatten,quantize,meshopt} from '@gltf-transform/functions';
import {MeshoptSimplifier,MeshoptEncoder} from 'meshoptimizer';import sharp from 'sharp';import fs from 'fs';import path from 'path';import {execSync} from 'child_process';
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder});await MeshoptEncoder.ready;await MeshoptSimplifier.ready;
const OUT='/home/user/alexandria/models/';fs.mkdirSync(OUT,{recursive:true});
const R='/home/user/w/assets_raw/rb/Assets/';
// ---- oameni
const seen=fs.readdirSync('../glb').filter(f=>/^(Male|Female|Business|Construction|Police)/.test(f));
const tga=(f,o,fmt,size)=>execSync(`python3 -c "from PIL import Image;im=Image.open('${f}');im=im.convert('RGBA' if im.mode=='RGBA' and '${fmt}'=='webp' else 'RGB').resize((${size},${size}),Image.LANCZOS);im.save('${o}',quality=88)"`);
for(const f of seen){const n=f.replace('.glb','');const dir=execSync(`find ${R}Avatars -name ${n} -type d`).toString().trim()+'/Textures/';
 const d=await io.read('../glb/'+f),r=d.getRoot();
 for(const m of r.listMaterials()){const nm=m.getName();const tf=fs.readdirSync(dir).find(x=>x.startsWith(nm+'_color')||x.toLowerCase().startsWith(nm.toLowerCase()+'_color'));
  if(!tf){console.log('fără textură',n,nm);continue}
  const op=/opacity/.test(nm),o='/tmp/x.'+(op?'webp':'jpg');tga(dir+tf,o,op?'webp':'jpg',op?512:1024);
  const t=d.createTexture(nm).setImage(fs.readFileSync(o)).setMimeType(op?'image/webp':'image/jpeg');
  m.setBaseColorTexture(t).setBaseColorFactor([1,1,1,1]).setMetallicFactor(0).setRoughnessFactor(op?.6:/head/.test(nm)?.55:.85).setNormalTexture(null).setOcclusionTexture(null).setMetallicRoughnessTexture(null).setEmissiveTexture(null).setEmissiveFactor([0,0,0]);
  if(op)m.setAlphaMode('MASK').setAlphaCutoff(.35).setDoubleSided(true)}
 await d.transform(dedup(),prune(),weld(),simplify({simplifier:MeshoptSimplifier,ratio:.6,error:.002}),textureCompress({encoder:sharp,targetFormat:'webp',quality:82}),meshopt({encoder:MeshoptEncoder,level:'medium'}));
 await io.write(OUT+'om_'+n.toLowerCase()+'.glb',d)}
// ---- animații: un singur fișier, doar rotații + bazin
const A=await io.read('../glb/m_idle_neutral_01.glb');
const list=fs.readdirSync('../glb').filter(f=>/^[mf]_/.test(f));const {Document}=await import('@gltf-transform/core');
const N=new Document();const buf=N.createBuffer(),sc=N.createScene();const nodes={};
for(const f of list){const d=await io.read('../glb/'+f);const a=d.getRoot().listAnimations()[0];const c=N.createAnimation(f.replace(/(_0\d)?\.glb$/,''));
 for(const ch of a.listChannels()){const bn=ch.getTargetNode()?.getName(),p=ch.getTargetPath();if(!bn||!bn.startsWith('Bip01')||p==='scale'||/Nub|Finger[1-4]\d|Footsteps|Mouth|Lip|Cheek|Brow|Tongue|Masseter|Caninus|Nose|Blink|Eye/i.test(bn))continue;if(p==='translation'&&bn!=='Bip01')continue;
  const s=ch.getSampler(),t=s.getInput().getArray(),v=s.getOutput().getArray();const w=v.length/t.length;
  let end=t.length;while(end>1&&t[end-1]>8)end--;const st=[];const step=Math.max(1,Math.round(end/Math.max(1,t[end-1]*20)));for(let i=0;i<end;i+=step)st.push(i);if(st.at(-1)!==end-1)st.push(end-1);
  const T=new Float32Array(st.map(i=>t[i])),V=new Float32Array(st.length*w);st.forEach((i,k)=>{for(let j=0;j<w;j++)V[k*w+j]=v[i*w+j]});
  nodes[bn]??=(()=>{const n=N.createNode(bn);sc.addChild(n);return n})();
  const S=N.createAnimationSampler().setInput(N.createAccessor().setArray(T).setBuffer(buf)).setOutput(N.createAccessor().setType(w===4?'VEC4':'VEC3').setArray(V).setBuffer(buf)).setInterpolation('LINEAR');
  c.addSampler(S).addChannel(N.createAnimationChannel().setTargetNode(nodes[bn]).setTargetPath(p).setSampler(S))}}
await N.transform(resample({tolerance:1e-4}),dedup(),meshopt({encoder:MeshoptEncoder,level:'medium'}));await io.write(OUT+'animatii.glb',N);
// ---- câinele
{const d=await io.read('../glb/Dog_GermanShepard_01.glb');const m=d.getRoot().listMaterials()[0];tga(R+'Animals/Dog_GermanShepard_01/Textures/shepherd_dog_color.tga','/tmp/x.jpg','jpg',512);m.setBaseColorTexture(d.createTexture('d').setImage(fs.readFileSync('/tmp/x.jpg')).setMimeType('image/jpeg')).setBaseColorFactor([1,1,1,1]).setMetallicFactor(0).setRoughnessFactor(.9);
await d.transform(prune(),textureCompress({encoder:sharp,targetFormat:'webp'}),meshopt({encoder:MeshoptEncoder}));await io.write(OUT+'caine.glb',d)}
// ---- obiecte
const C='/home/user/w/cc0/m/';for(const n of fs.readdirSync(C)){const g=fs.readdirSync(C+n+'/1k').find(x=>x.endsWith('.gltf'));if(!g)continue;
 try{const d=await io.read(C+n+'/1k/'+g);const tri=()=>d.getRoot().listMeshes().flatMap(m=>m.listPrimitives()).reduce((s,p)=>s+(p.getIndices()?.getCount()??p.getAttribute('POSITION').getCount())/3,0);const t0=tri();const cap=/shrub|grass/.test(n)?6000:5000;
 await d.transform(dedup(),flatten(),join(),weld(),...(t0>cap&&!/shrub|grass/.test(n)?[simplify({simplifier:MeshoptSimplifier,ratio:cap/t0,error:.02})]:[]),prune(),textureCompress({encoder:sharp,targetFormat:'webp',resize:[512,512],quality:80}),meshopt({encoder:MeshoptEncoder}));
 await io.write(OUT+n.toLowerCase()+'.glb',d);console.log(n,t0,tri(),d.getRoot().listMeshes().map(m=>m.getName()).join(','))}catch(e){console.log(n,'EROARE',e.message)}}
