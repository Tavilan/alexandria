// Tura de noapte: din centru până în parcarea de sus de la Pădure și înapoi, printre mașinile de lux care fac același lucru.
// Cum se leagă în joc: vezi COORDONARE.md, „Tura de noapte: liniile de legat”.
import * as THREE from 'three';
import {$,el} from './ui.js';import {CS} from './oras.js';import {U} from './materiale.js';import {MODELE} from './masini.js';import {sol as solScena,scena} from './scena.js';
import {TRASEU,PARCATE,GRUPURI,ECHIPE,BOXE,PIESE,TINTA,DEPARTE,PLECARE,la,aduna} from './tura_date.js';

const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),wait=ms=>new Promise(r=>setTimeout(r,ms));
const LUX=['lux','coupe','suvm','sedan'];
const VOPSELE=['#0b0c0f','#e9e9e6','#14233f','#6d1013','#4b4f55','#1b1c1f','#9a9fa4','#0f2e27','#24262b','#c9c4b6'];
const NEON=[[.10,.35,1],[.75,.08,.95],[.05,.9,.45],[1,.12,.10]];
const CAT={inalt:{oameni:18,stau:999},mediu:{oameni:11,stau:130},mic:{oameni:5,stau:70}},MERG=3;
const DE_ZI=['logan','hatch','clio','suv','break_'],ZIUA=8;
const ALEGE=[['Berlina neagră, să fie serios',{m:'lux',c:'#0b0c0f'}],['Coupe-ul roșu, să se vadă',{m:'coupe',c:'#7d1114'}],['SUV-ul alb, să încapă toți',{m:'suvm',c:'#ecece8'}]];

// ------------------------------------------------ traseul: puncte la fiecare metru, cu direcție, înălțime și viteză
function deseneaza(P,pas=1){const R=[];let rest=0;for(let i=0;i<P.length-1;i++){const [a,b]=[P[i],P[i+1]],L=Math.hypot(b[0]-a[0],b[1]-a[1]);let u=rest;for(;u<L;u+=pas)R.push([a[0]+(b[0]-a[0])*u/L,a[1]+(b[1]-a[1])*u/L]);rest=u-L}return R}
function netezeste(P,r,inchis){const n=P.length;return P.map((p,i)=>{const k=inchis?r:Math.min(r,i,n-1-i);let x=0,z=0;for(let j=-k;j<=k;j++){const q=P[(i+j+n)%n];x+=q[0];z+=q[1]}return[x/(2*k+1),z/(2*k+1)]})}
// mută linia spre dreapta mersului; o(i) spune cu cât
function banda(P,o){return P.map((p,i)=>{const a=P[Math.max(0,i-2)],b=P[Math.min(P.length-1,i+2)],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=o(i);return[p[0]-(b[1]-a[1])/L*k,p[1]+(b[0]-a[0])/L*k]})}
export function facTraseul(drum,T=TRASEU){
  // axul din harta orașului, tăiat unde încep benzile desenate de la Pădure
  let ax=netezeste(deseneaza(drum),5);const d0=T.dus[0],i0=T.intors.at(-1),m=[(d0[0]+i0[0])/2,(d0[1]+i0[1])/2];let k=0,bd=1e9;ax.forEach((p,i)=>{const d=Math.hypot(p[0]-m[0],p[1]-m[1]);if(d<bd){bd=d;k=i}});ax=ax.slice(0,Math.max(2,k-6));
  const n=ax.length,o=i=>i<45?4.6-2.95*i/45:1.65,dus=banda(ax,o),intors=banda(ax.slice().reverse(),i=>o(n-1-i));
  // capătul din oraș se închide cu un semicerc
  const a=intors.at(-1),b=dus[0],c=[(a[0]+b[0])/2,(a[1]+b[1])/2],r=Math.hypot(a[0]-b[0],a[1]-b[1])/2,w=Math.atan2(a[1]-c[1],a[0]-c[0]),cap=[];for(let i=1;i<10;i++){const t=w-Math.PI*i/10;cap.push([c[0]+Math.cos(t)*r,c[1]+Math.sin(t)*r])}
  const P=netezeste(deseneaza([...dus,...T.dus,...T.intors,...intors,...cap,dus[0]]),3,true),N=P.length,q=i=>P[(i+N)%N];
  const A=new Float32Array(N),V=new Float32Array(N),Y=new Float32Array(N);
  for(let i=0;i<N;i++){const p=q(i-2),s=q(i+2);A[i]=Math.atan2(s[1]-p[1],-(s[0]-p[0]));Y[i]=solScena(...P[i])??0}
  const sus=P.findIndex(p=>Math.hypot(p[0]-d0[0],p[1]-d0[1])<2.5);
  for(let i=0;i<N;i++){let d=A[(i+4)%N]-A[(i-4+N)%N];d=Math.abs(Math.atan2(Math.sin(d),Math.cos(d)));const R=8/Math.max(d,1e-3),e=Math.hypot(P[i][0]-571,P[i][1]+965);V[i]=Math.min(Math.sqrt(2.1*R),e<34?4.6:e<215?7.4:11.8)}
  for(let k=0;k<2;k++)for(let i=N-1;i>=0;i--)V[i]=Math.min(V[i],Math.sqrt(V[(i+1)%N]**2+2*1.8));
  const Yn=Y.map((_,i)=>{let s=0;for(let j=-2;j<=2;j++)s+=Y[(i+j+N)%N];return s/5});
  const gr=new Map();P.forEach((p,i)=>{const k=Math.floor(p[0]/6)+','+Math.floor(p[1]/6);(gr.get(k)||gr.set(k,[]).get(k)).push(i)});
  return{P,A,V,Y:Yn,N,sus,gr,
    pune(t){const i=Math.floor(t.s)%N,j=(i+1)%N,f=t.s-Math.floor(t.s);let d=A[j]-A[i];d=Math.atan2(Math.sin(d),Math.cos(d));t.x=P[i][0]+(P[j][0]-P[i][0])*f;t.z=P[i][1]+(P[j][1]-P[i][1])*f;t.a=A[i]+d*f;t.y=Yn[i]+(Yn[j]-Yn[i])*f}}}

// cât de repede merge o mașină care are ceva în față, la `liber` metri
export const vitezaLibera=liber=>Math.max(0,(liber-2.2)*.85);

function pata(f){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),d=x.createImageData(64,64);for(let i=0;i<64;i++)for(let j=0;j<64;j++){const v=cl(f((j+.5)/64,(i+.5)/64),0,1)*255;d.data.set([v,v,v,255],(i*64+j)*4)}x.putImageData(d,0,0);return new THREE.CanvasTexture(c)}

export class Tura{
  constructor(J){this.J=J;this.merge=false;this.auto=[];this.parcate=[];this.tineri=[];this.obst=[];this.ture=0;this.vazute=new Map();this.stau=[];this.aprinse=[];this.grupuri=[];this.echipe=[];
    const {scene}=J,q=this.cat=CAT[document.body.dataset.grafica]||CAT.inalt,max=80;
    const inst=(g,m,n)=>{const i=new THREE.InstancedMesh(g,m,n);i.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);i.frustumCulled=false;i.visible=false;i.count=0;scene.add(i);return i};
    const adun=t=>new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-4});
    const jos=(w,h)=>new THREE.PlaneGeometry(w,h).rotateX(-Math.PI/2);
    // lumina de pe asfalt, pentru mașinile care nu prind unul dintre cele patru faruri adevărate; fața mașinii e spre −x
    this.pete=inst(jos(1,1).translate(-.5,0,0),adun(pata((u,v)=>{const d=1-u,w=.16+.36*d,l=(v-.5)/w;return Math.exp(-l*l*2.2)*Math.min(1,d*9)*(1-d)**1.6})),max);
    this.neon=inst(jos(1,1),adun(pata((u,v)=>{const x=Math.max(0,Math.abs(u-.5)*2-.62)/.38,y=Math.max(0,Math.abs(v-.5)*2-.42)/.58;return Math.max(0,1-Math.hypot(x,y))**2.4})),max);
    this.buton=el('button','','Tura de noapte');this.buton.id='bTura';this.buton.hidden=true;$('nav').append(this.buton);this.buton.onclick=()=>{this.buton.blur();this.merge?this.opreste():this.porneste()};
    addEventListener('keydown',e=>{if(e.repeat||!this.merge||J.ui.inDialog||J.juc.blocat)return;if(e.code==='KeyH')this.claxon();if(e.code==='KeyR'&&this.laVolan()){this.radio=!this.radio;J.ui.toast(this.radio?'Muzica e pornită':'Muzica e oprită')}});
    this.M=new THREE.Matrix4();this.q=new THREE.Quaternion();this.u=new THREE.Vector3(0,1,0);this.p=new THREE.Vector3();this.sc=new THREE.Vector3();this.c=new THREE.Color()}
  laVolan(){return!!this.masina&&this.J.juc.masina===this.masina}

  // ---------------------------------------------- pornirea și oprirea
  async porneste(alegere){const {J}=this,{ui,joc,juc:j,cer}=J;if(this.merge||!J.pornit||joc.ocupat||ui.inDialog||ui.hartaDeschisa)return;if(joc.tur)joc.turGata('Tur oprit');if(j.masina)j.coboara();
    this.salvat={tg:joc.tg,t:$('#mis b').textContent,s:$('#mis span').textContent,ora:cer.ora};
    await joc.f(async()=>{const v=alegere||await ui.vorbeste([['Rareș','Ești prin centru? Hai la Pădure, e plin sus.'],{cine:'Rareș',text:'Cu ce vii?',alege:ALEGE}]);
      await ui.negru('Noaptea, pe Dunării',async()=>{await cer.pune('noapte');await this.pregateste();await this.asazaMasina(v)})});
    this.merge=true;this.ti=0;this.ture=0;this.radio=true;this.piesa=0;this.buton.textContent='Oprește tura';j.yaw=this.masina.a+Math.PI/2;this.etapa('urca')}
  // o singură dată, la încărcare: traseul, locurile de parcare, cele trei mașini care fac ocolul
  pregateste(){return this.pr??=(async()=>{const {J}=this,j=J.juc,locuri=await fetch('data/padure_tura.json').then(r=>r.json()).then(d=>d.parcare).catch(()=>[]);this.tr=facTraseul(J.drum(...DEPARTE,...TRASEU.dus[0]));
      const incape=(x,z,a)=>this.incape(x,z,a),sus=PARCATE.map(p=>({...p,x:la(p.s,p.d)[0],z:la(p.s,p.d)[1]})).filter(p=>incape(p.x,p.z,p.a)),A=aduna(locuri,incape,this.cat.stau);let lum=0;
      const T=[...sus,...A.masini].map(p=>({t:p.m,x:p.x,z:p.z,a:p.a,s:1,h:solScena(p.x,p.z)??0,c:new THREE.Color(p.c),lot:1,tura:1,aprins:!!p.lum&&lum++<10,neon:p.neon?NEON[p.neon-1]:null}));
      this.stau=T.filter(o=>!o.aprins);this.neoane=T.filter(o=>o.neon);this.aprinse=T.filter(o=>o.aprins).map(o=>({vie:1,m:o.t,cul:o.c,x:o.x,z:o.z,a:o.a,y:o.h,neon:o.neon,v:0}));
      const rar=A.masini.slice(0,ZIUA).map((p,i)=>({t:DE_ZI[i%5],x:p.x,z:p.z,a:p.a,s:1,h:solScena(p.x,p.z)??0,c:new THREE.Color(VOPSELE[(i*3+4)%10]),lot:1,tura:1}));
      this.stari={zi:rar,apus:this.stau.filter((_,i)=>i%5<2),noapte:this.stau};
      this.grupuri=[...GRUPURI.map(g=>({...g,x:la(g.s,g.d)[0],z:la(g.s,g.d)[1]})),...A.grupuri];
      this.auto=[...Array(MERG)].map((_,i)=>({vie:1,m:LUX[i%4],cul:new THREE.Color(VOPSELE[(i*7+2)%VOPSELE.length]),s:0,v:0,k:.9+i*.09,neon:i===1?NEON[0]:null,x:1e9,z:1e9,a:0,y:0,pauza:i*4}));
      // ciocniri: la volan mașinile aprinse le știe deja jocul (masiniVii); pe jos și pe moped le citește de aici, ca și oamenii
      for(const t of[...this.aprinse,...this.auto])for(const e of[-1.25,1.25])this.obst.push({get x(){return t.x-Math.cos(t.a)*e},get z(){return t.z+Math.sin(t.a)*e},get r(){return j.masina||t.gol?-9:.93}});
      this.gata=true})()}
  // noaptea parcările sunt pline, la apus se umplu, ziua rămân câteva mașini. Le ține strada, ca pe orice mașină parcată: desen, umbre, ciocniri
  aseaza(){const {str,oras,cer,juc:j}=this.J,ora=cer.ora==='noapte'?'noapte':cer.ora==='apus'?'apus':'zi';
    if(ora!==this.ora){this.ora=ora;this.pe=new Map();for(const o of this.stari[ora]){const k=Math.floor(o.x/CS)+','+Math.floor(-o.z/CS);(this.pe.get(k)||this.pe.set(k,[]).get(k)).push(o)}this.puse=new Map();for(const t of this.aprinse)t.gol=ora!=='noapte';this.J.masiniVii=[...(ora==='noapte'?this.aprinse:[]),...this.auto];
      for(const [k,L] of str.pe)if(!this.pe.has(k)&&L.some(o=>o.tura))this.scoate(k,L);if(ora!=='noapte')for(const e of this.echipe){e.g=null;for(const o of e.o){o.g.visible=false;o.x=o.z=1e6}}else this.nou=true}
    for(const [k,M] of this.pe){const L=str.pe.get(k);if(!L||this.puse.get(k)===L)continue;this.puse.set(k,L);this.scoate(k,L);const G=oras.grM??=new Map(),cm=str.cm.get(k)||str.cm.set(k,[]).get(k);
      for(const o of M){if(L.some(p=>MODELE[p.t]&&Math.hypot(p.x-o.x,p.z-o.z)<2.1))continue;L.push(o);const q=Math.floor(o.x/12)+','+Math.floor(o.z/12),v=[o.x,o.z,Math.cos(o.a),Math.sin(o.a),MODELE[o.t].L/2];(G.get(q)||G.set(q,[]).get(q)).push(v);v.tura=1;cm.push([q,v])}str.sch=1}
    if(!j.obst.includes(this.obst[0]))j.obst=[...j.obst.filter(o=>!this.obst.includes(o)),...this.obst]}
  scoate(k,L){const {str,oras}=this.J;for(let i=L.length-1;i>=0;i--)if(L[i].tura)L.splice(i,1);const C=str.cm.get(k)||[];for(let i=C.length-1;i>=0;i--){const [q,v]=C[i];if(!v.tura)continue;const g=oras.grM.get(q),n=g?g.indexOf(v):-1;if(n>=0)g.splice(n,1);C.splice(i,1)}str.sch=1}
  // un loc e bun dacă mașina nu stă pe bandă și nu dă peste ce e pus deja acolo
  incape(x,z,a){const c=Math.cos(a),s=Math.sin(a),lat=(X,Z)=>Math.hypot(Math.max(0,Math.abs((X-x)*c-(Z-z)*s)-2.45),Math.max(0,Math.abs((X-x)*s+(Z-z)*c)-.94));for(const p of this.tr.P)if(Math.abs(p[0]-x)<5&&Math.abs(p[1]-z)<5&&lat(p[0],p[1])<1.75)return false;
    for(const L of scena.mob.values())for(const o of L)if(Math.abs(o.x-x)<6&&Math.abs(o.z-z)<6&&lat(o.x,o.z)<(MODELE[o.t]?1.6:.35))return false;
    for(const [A,B] of scena.mu){const ex=B[0]-A[0],ez=B[1]-A[1],n=Math.max(1,Math.ceil(Math.hypot(ex,ez)));if(Math.hypot(A[0]-x,A[1]-z)>n+6)continue;for(let i=0;i<=n;i++)if(lat(A[0]+ex*i/n,A[1]+ez*i/n)<.15)return false}return true}
  async asazaMasina({m,c}){const {J}=this,{juc:j,oras,Q}=J,[X,Z]=PLECARE;j.x=X;j.z=Z;oras.ux=null;while(oras.actualizeaza(X,Z,Q.vedere,30))await wait(0);
    this.vazute.clear();this.elibereaza(true);
    // primul loc liber de lângă bordură, în sensul de mers
    const {P,A,N}=this.tr;let k=0,bd=1e9;for(let i=0;i<this.tr.sus;i++){const d=Math.hypot(P[i][0]-X,P[i][1]-Z);if(d<bd){bd=d;k=i}}
    let loc=null;for(let i=0;i<70&&!loc;i++)for(const l of[3.4,2.6,1.8,.9,0]){const n=(k+i)%N,a=A[n],x=P[n][0]+Math.sin(a)*l*-1,z=P[n][1]-Math.cos(a)*l;if([1.7,0,-1.7].every(e=>{const x1=x-Math.cos(a)*e,z1=z+Math.sin(a)*e;return!oras.ciocnire(x1,z1,1.05)[2]&&!oras.ciocnireMasini(x1,z1,1.05)[2]})){loc=[x,z,a];break}}
    const [x,z,a]=loc||[P[k][0],P[k][1],A[k]];if(this.masina){J.scene.remove(this.masina.g);j.masini=j.masini.filter(q=>q!==this.masina)}
    this.masina=j.faMasina(m,c,x,z,a,'TR 07 TUR');j.masini.push(this.masina);
    for(const s of[1,-1]){const px=x+Math.sin(a)*2*s,pz=z+Math.cos(a)*2*s;if(s<0||!oras.ciocnire(px,pz,.4)[2]){j.x=px;j.z=pz;break}}j.om.x=j.x;j.om.z=j.z;j.a=j.om.a=Math.atan2(x-j.x,z-j.z);this.acasa=[P[k][0],P[k][1]]}
  // la finalul unei piese începe următoarea
  urmatoarea(){this.piesa=(this.piesa+1)%PIESE.length}
  async opreste(){const {J}=this,{joc,ui,juc:j,cer}=J,S=this.salvat;if(!this.merge||joc.ocupat||ui.inDialog)return;this.merge=false;this.buton.textContent='Tura de noapte';const tace=()=>{if(!this.merge)J.sunet.manea('masina',null,0)};tace();setTimeout(tace,1600);
    joc.tinta(S.tg?.p||null,S.t,S.s,S.tg?.f,S.tg?.txt);if(!S.t)ui.misiune('','');
    // în poveste, ora contează; după ea, noaptea rămâne
    if(!joc.liber&&S.ora!=='noapte')await ui.negru('',()=>cer.pune(S.ora));ui.toast('Gata tura',this.ture?`${this.ture===1?'O tură făcută':this.ture+' ture făcute'} în noaptea asta.`:'Pădurea rămâne acolo.')}

  // ---------------------------------------------- etapele: urcă, spre Pădure, înapoi în oraș
  etapa(e){const {joc}=this.J,sus=la(...TINTA);this.et=e;
    if(e==='urca')joc.tinta([this.masina.x,this.masina.z],'Tura de noapte','Urcă la volan');
    if(e==='dus')joc.tinta(sus,this.ture?'Încă o tură':'Hai la Pădure','Pe Ion Creangă, apoi până în parcarea de sus');
    if(e==='intors')joc.tinta(this.acasa,'Înapoi în oraș','Pe același drum. Poți să stai cât vrei în parcare')}
  etape(){const {J}=this,{juc:j,ui}=J,d=p=>Math.hypot(p[0]-j.x,p[1]-j.z);
    if(this.et==='urca'){if(this.laVolan()){this.t0=performance.now();this.etapa('dus');ui.toast('Dă-i bătaie',ui.touch?'Joystick pentru gaz și direcție.':'H claxonează, R oprește muzica.')}}
    else if(this.et==='dus'){if(d(la(...TINTA))<13){this.etapa('intors');ui.toast('Ai ajuns sus',this.ture?'Te știe toată parcarea.':'Ocolește rândul din mijloc și ieși pe partea cealaltă.');this.saluta(60)}}
    else if(this.et==='intors'&&d(this.acasa)<15){this.ture++;const m=(performance.now()-this.t0)/60000;this.t0=performance.now();ui.toast(this.ture===1?'Prima tură, făcută':`${this.ture} ture`,`În ${Math.max(1,Math.round(m))} min. Întoarce și mai dă una.`);this.etapa('dus')}}

  // ---------------------------------------------- tinerii
  // se fac câte unul, abia când te apropii prima oară noaptea, ca să nu sacadeze jocul
  faOm(){if(this.tineri.length>=this.cat.oameni)return true;let n=this.tineri.length;const i=ECHIPE.findIndex(L=>n<L.length||(n-=L.length,false));if(i<0)return true;const e=this.echipe[i]??=({g:null,o:[]}),o=this.J.oameni.om(ECHIPE[i][n],1e6,1e6,0,'idle_neutral');o.liber=true;o.g.visible=false;o.tt=2+Math.random()*7;e.o.push(o);this.tineri.push(o);this.obst.push({get x(){return o.x},get z(){return o.z},r:.3});this.J.juc.obst.push(this.obst.at(-1));return false}
  // fiecare echipă stă la unul dintre grupurile apropiate; se mută doar când nu se vede nici plecarea, nici sosirea
  imparte(){const j=this.J.juc,c=this.J.cam,m=c.matrixWorld.elements,d=g=>Math.hypot(g.x-j.x,g.z-j.z),vede=g=>{const x=g.x-c.position.x,z=g.z-c.position.z,l=Math.hypot(x,z);return l<8||l<140&&-x*m[8]-z*m[10]>.45*l},G=[...this.grupuri].sort((a,b)=>d(a)-d(b)),vor=G.slice(0,this.echipe.length);
    const libere=this.echipe.filter(e=>!e.g||!vor.includes(e.g)&&(d(e.g)>120||!vede(e.g)));for(const g of vor){if(!libere.length)break;if(this.echipe.some(e=>e.g===g))continue;if(d(g)<70&&vede(g)&&!this.nou)continue;const e=libere.shift();e.g=g;e.o.forEach((o,k)=>{const w=k/e.o.length*6.283+g.rot,R=g.r*(1+((k*7)%3-1)*.08);o.x=g.x+Math.sin(w)*R;o.z=g.z+Math.cos(w)*R;o.a=Math.atan2(g.x-o.x,g.z-o.z);o.a0=o.a;o.sal=0;o.y=solScena(o.x,o.z)??this.J.sol(o.x,o.z);o.baza=k%2?'gestic_talk_neutral':'idle_neutral';o.joaca(o.baza,0);this.J.oameni.asaza(o)})}this.nou=false}
  saluta(R){const j=this.J.juc,L=this.tineri.filter(o=>o.f==='m'&&!(o.sal>0)&&Math.hypot(o.x-j.x,o.z-j.z)<R);for(const o of L.slice(0,4)){o.sal=2.6+Math.random();o.joaca('wave',.25)}}
  oameniPas(dt){const j=this.J.juc,cam=this.J.cam.position;if(this.ora!=='noapte')return;if(Math.hypot(j.x-520,j.z+870)>420){if(this.vad){this.vad=0;for(const o of this.tineri)o.g.visible=false}return}this.vad=1;if(!this.faOm()){this.nou=true;return}this.kd=(this.kd||0)+1;if((this.ti=(this.ti||0)-dt)<0){this.ti=.5;this.imparte()}
    this.tineri.forEach((o,i)=>{const d=Math.hypot(o.x-cam.x,o.z-cam.z);o.g.visible=d<130;if(d>=130)return;
      if(o.sal>0){o.sal-=dt;let e=Math.atan2(j.x-o.x,j.z-o.z)-o.a;e=Math.atan2(Math.sin(e),Math.cos(e));o.a+=e*Math.min(1,dt*5);if(o.sal<=0){o.a=o.a0;o.joaca(o.baza,.4)}this.J.oameni.asaza(o)}
      else if((o.tt-=dt)<0){o.tt=5+Math.random()*8;o.baza=(o.f==='f'?['idle_neutral','gestic_talk_neutral','gestic_shrug']:['idle_neutral','gestic_talk_neutral','gestic_talk_excited','cell_phone_talk'])[Math.random()*(o.f==='f'?3:4)|0];o.joaca(o.baza,.4)}
      // de departe se mișcă la al treilea cadru, pe rând
      if(d<32)o.mx.update(dt);else if((this.kd+i)%3===0)o.mx.update(dt*3)})}
  claxon(){if(!this.laVolan()||performance.now()-(this.cx||0)<350)return;const {juc:j,sunet}=this.J;this.cx=performance.now();sunet.o('claxon_scurt',.4,1);this.saluta(28);
    // răspunde cea mai apropiată mașină: claxon și un flash
    const t=this.auto.filter(t=>Math.hypot(t.x-j.x,t.z-j.z)<45&&!(t.fl>0)).sort((a,b)=>Math.hypot(a.x-j.x,a.z-j.z)-Math.hypot(b.x-j.x,b.z-j.z))[0];if(t){t.fl=.75;setTimeout(()=>sunet.o('claxon_scurt',.22,.88),380)}}

  // ---------------------------------------------- mașinile care dau ture
  // fac ocolul întreg, de la capătul din oraș până sus și înapoi; după fiecare se opresc o vreme, deci pe drum sunt între zero și trei
  repune(t){const {tr}=this,{juc:j,cam}=this.J,e=cam.matrixWorld.elements;for(let k=0;k<12;k++){const s=this.pornite?Math.random()*55:Math.random()*tr.N,p=tr.P[s|0],dx=p[0]-j.x,dz=p[1]-j.z,d=Math.hypot(dx,dz);if(d<(-dx*e[8]-dz*e[10]>0?130:60))continue;if(this.auto.some(o=>o!==t&&o.x<1e8&&Math.min(Math.abs(o.s-s),tr.N-Math.abs(o.s-s))<25))continue;t.s=s;t.v=tr.V[s|0]*t.k;t.st=0;t.tura=false;tr.pune(t);return}t.pauza=3}
  // străzile sunt înguste: mașinile parcate care intră pe bandă urcă cu două roți pe trotuar, cât să se poată trece
  elibereaza(plec){const {str}=this.J,{P,A,gr}=this.tr;for(const [k,L] of str.pe){if(this.vazute.get(k)===L)continue;this.vazute.set(k,L);let sch=false;
      for(const o of L){const w=MODELE[o.t]?.w||(o.t==='husa'?.9:0);if(!w)continue;if(o.tura)continue;if(plec&&Math.hypot(o.x-PLECARE[0],o.z-PLECARE[1])<17){for(const [,v] of str.cm?.get(k)||[])if(v[0]===o.x&&v[1]===o.z)v[0]=v[1]=1e7;o.x=o.z=1e7;sch=true;continue}if(Math.hypot(o.x-571,o.z+965)<34)continue;const cx=Math.floor(o.x/6),cz=Math.floor(o.z/6);let b=-1,bd=9;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of gr.get((cx+i)+','+(cz+j))||[]){const d=(P[q][0]-o.x)**2+(P[q][1]-o.z)**2;if(d<bd){bd=d;b=q}}if(b<0)continue;
        const nx=Math.sin(A[b]),nz=Math.cos(A[b]),l=(o.x-P[b][0])*nx+(o.z-P[b][1])*nz,lip=.95+w+.25-Math.abs(l);if(lip<=0||Math.abs(Math.sin(o.a-A[b]))>.5)continue;
        const sg=Math.sign(l)||1,x0=o.x,z0=o.z;o.x+=nx*sg*lip;o.z+=nz*sg*lip;o.h=(o.h||0)+.05;sch=true;for(const [,v] of str.cm?.get(k)||[])if(v[0]===x0&&v[1]===z0){v[0]=o.x;v[1]=o.z}}
      if(sch)str.sch=1}for(const k of this.vazute.keys())if(!str.pe.has(k))this.vazute.delete(k)}
  masiniPas(dt){const {tr,J}=this,j=J.juc,N=tr.N,L=this.auto;for(const t of L)if(t.x>1e8&&(t.pauza-=dt)<0)this.repune(t);if(!this.pornite&&L.every(t=>t.x<1e8||t.pauza>0))this.pornite=(this.t1=(this.t1||0)+dt)>12;
    const R=L.filter(t=>t.x<1e8).sort((a,b)=>a.s-b.s),jl=j.masina?2.4:j.pe?1:.4;
    R.forEach((t,i)=>{const lu=MODELE[t.m].L/2,fx=-Math.cos(t.a),fz=Math.sin(t.a);let lim=tr.V[t.s|0]*t.k,jos=false;
      if(R.length>1){const o=R[(i+1)%R.length];lim=Math.min(lim,vitezaLibera((o.s-t.s+N)%N-lu-MODELE[o.m].L/2))}
      const vede=(x,z,l,lat)=>{const ex=x-t.x,ez=z-t.z,f=ex*fx+ez*fz;if(f>0&&f<20&&Math.abs(ex*fz-ez*fx)<lat){const v=vitezaLibera(f-lu-l);if(v<lim){lim=v;return f<9}}return false};
      jos=vede(j.x,j.z,jl,j.masina||j.pe?1.95:1.4);
      // două mașini care se așteaptă una pe alta: după câteva secunde trece pe lângă, apoi merge oricum
      const rabd=t.rabd>0?0:t.st>10?(t.rabd=5,0):t.st>4?1.2:1.8;t.rabd=Math.max(0,(t.rabd||0)-dt);if(rabd)for(const o of J.trafic)if(o.p&&o.x<1e8)vede(o.x,o.z,2.2,rabd);for(const o of j.masini||[])if(o!==j.masina)vede(o.x,o.z,2.3,1.75);
      if(jos&&t.v<.4&&(t.cx=(t.cx??3)-dt)<0){t.cx=6+Math.random()*6;t.fl=.6;J.sunet.o('claxon_scurt',.25,.85+Math.random()*.25)}
      const v0=t.v;t.v=Math.max(0,t.v+cl(lim-t.v,-7*dt,2.3*dt));t.fr=(t.fr||0)+((t.v<v0-.6*dt||t.v<.2?1:0)-(t.fr||0))*Math.min(1,dt*9);t.frana=t.fr>.5;t.fl=Math.max(0,(t.fl||0)-dt);t.stins=t.fl>0&&Math.sin(t.fl*26)>0});
    for(const t of R){const s0=t.s;t.s=(t.s+t.v*dt)%N;tr.pune(t);t.st=t.v<.2?(t.st||0)+dt:0;
      // gata ocolul, sau blocat de mult: iese doar când nu ești prin preajmă
      if(t.s<s0)t.tura=true;const d=Math.hypot(t.x-j.x,t.z-j.z);if(d>150&&(t.tura&&t.s<250||t.st>30)){t.x=t.z=1e9;t.pauza=Math.random()*200}else if(t.s>250&&t.s<300)t.tura=false}}

  // ---------------------------------------------- luminile: mașinile și farurile le desenează jocul; aici pata de pe asfalt și neonul de sub praguri
  lumini(dt){const {M,q,u,p,sc,c}=this,cp=this.J.cam.position,on=U.uNoapte.value>.3;let np=0,nn=0;
    if(on)for(const t of[...this.J.masiniVii,...(this.ora==='noapte'?this.neoane:[])]){if(t.x>1e8)continue;const d=Math.hypot(t.x-cp.x,t.z-cp.z);if(d>260)continue;const D=MODELE[t.m||t.t],y=t.y??t.h,fx=-Math.cos(t.a),fz=Math.sin(t.a),x=t.x+fx*D.L/2,z=t.z+fz*D.L/2;q.setFromAxisAngle(u,t.a);
      // cine are far adevărat nu mai are nevoie de pată; trecerea e lină
      let far=!t.vie;for(let i=1;i<5;i++){const f=U.uFar.value[i];if(f.w>0&&Math.abs(f.x-x)+Math.abs(f.z-z)<1.5)far=true}t.pk=(t.pk??0)+((far||t.stins?0:1)-(t.pk??0))*Math.min(1,dt*6);
      const k=t.pk*.17*Math.min(1,(260-d)/60);if(k>.004){this.pete.setMatrixAt(np,M.compose(p.set(x,y+.035,z),q,sc.set(15,1,8)));this.pete.setColorAt(np++,c.setRGB(k,k*.93,k*.8))}
      if(t.neon&&d<150){this.neon.setMatrixAt(nn,M.compose(p.set(t.x,y+.03,t.z),q,sc.set(D.L+2.2,1,D.w*2+2.4)));this.neon.setColorAt(nn++,c.setRGB(...t.neon).multiplyScalar(.7))}}
    for(const [i,k] of[[this.pete,np],[this.neon,nn]]){i.count=k;i.visible=k>0;if(k){i.instanceMatrix.needsUpdate=true;i.instanceColor.needsUpdate=true}}}

  // ---------------------------------------------- sunetul: boxa din parcare, muzica din mașina ta, motoarele, lumea
  sunetPas(dt){const {J}=this,{juc:j,sunet:S,ui}=J,mic=ui.inDialog||J.joc.ocupat?.22:1,v=this.laVolan();let ap=0;
    const canta=this.ora==='noapte';BOXE.forEach((b,i)=>{const k=canta?Math.max(0,1-Math.hypot(b.p[0]-j.x,b.p[1]-j.z)/80):0;ap=Math.max(ap,k);if(k>0)b.t=3;else if(!((b.t=(b.t||0)-dt)>0))return;S.manea('tura'+i,k>0?b.n:null,k*k*.75*mic*(v?.7:1),1)});if(this.merge)S.manea('masina',PIESE[this.piesa],v&&this.radio?.34*mic*(1-.8*ap):0);
    const g=!canta?99:this.echipe.reduce((m,e)=>e.g?Math.min(m,Math.hypot(e.g.x-j.x,e.g.z-j.z)):m,99),l=Math.max(0,1-g/30);if(l>0)S.bucla('multime_bucla',l*.42);
    let b=null,bd=38;for(const t of this.auto){const e=Math.hypot(t.x-j.x,t.z-j.z);if(e<bd){bd=e;b=t}}if(b||this.mot)S.bucla('motor_ralanti_bucla',b?.22*(1-bd/38)**2:0,b?.85+b.v*.06:1);this.mot=!!b}

  pas(dt){const {J}=this,{joc,ui}=J;this.buton.hidden=!J.pornit||!!joc.tur;if(!this.gata){this.pregateste();return}if((this.te=(this.te||0)-dt)<0){this.te=.3;this.aseaza();this.elibereaza()}
    this.masiniPas(dt);this.oameniPas(dt);this.lumini(dt);this.sunetPas(dt);if(!this.merge)return;if(!joc.ocupat&&!ui.inDialog)this.etape();
    if(this.et==='urca'&&joc.tg){joc.tg.p=[this.masina.x,this.masina.z]}}
}
