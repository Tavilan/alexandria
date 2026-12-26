// Asfaltul umblat: o hartă din jurul jucătorului ține, pentru fiecare loc, drumul cel mai apropiat (cât de departe e axul, lățimea, direcția),
// iar shaderul pune după ea urmele de roți, praful de la margine, tăieturile și peticele așezate în lungul străzii.
import * as THREE from 'three';
const N=256,M=1.5,h=THREE.DataUtils.toHalfFloat,d=new Uint16Array(N*N*4);
export const DRUM={tDrum:{value:new THREE.DataTexture(d,N,N,THREE.RGBAFormat,THREE.HalfFloatType)},uDrum:{value:new THREE.Vector3(1e6,1e6,1/(N*M))}};
{const t=DRUM.tDrum.value;t.minFilter=t.magFilter=THREE.LinearFilter;t.needsUpdate=true}
const CEL=24,gr=new Map();let gata=false;
// doar străzile pe care merg mașini (clasele 0–7), tăiate în segmente drepte
export function pregatesteDrum(D,linie){const gd=new Map(),k=p=>p[0].toFixed(1)+','+p[1].toFixed(1),L=[];D.e.forEach((e,i)=>{if(e[2]>7)return;const p=linie(i);for(const q of[p[0],p.at(-1)])gd.set(k(q),(gd.get(k(q))||0)+1);L.push([e,p])});
  for(const [e,p] of L)for(let i=0;i+1<p.length;i++){let a=p[i],b=p[i+1];const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.05)continue;let n0=i===0&&gd.get(k(a))>2,n1=i+2===p.length&&gd.get(k(b))>2;if(b[0]<a[0]||b[0]===a[0]&&b[1]<a[1]){[a,b]=[b,a];[n0,n1]=[n1,n0]}
    const s={x:a[0],z:a[1],ux:(b[0]-a[0])/l,uz:(b[1]-a[1])/l,l,w:e[5]/10,n0,n1},R=s.w+3;for(let X=Math.floor((Math.min(a[0],b[0])-R)/CEL);X<=Math.floor((Math.max(a[0],b[0])+R)/CEL);X++)for(let Z=Math.floor((Math.min(a[1],b[1])-R)/CEL);Z<=Math.floor((Math.max(a[1],b[1])+R)/CEL);Z++){const q=X+','+Z;(gr.get(q)||gr.set(q,[]).get(q)).push(s)}}
  gata=true}
export function puneDrum(x,z){if(!gata)return;const u=DRUM.uDrum.value,cx=u.x+N*M/2,cz=u.y+N*M/2;if(Math.abs(x-cx)<48&&Math.abs(z-cz)<48)return;const ox=(Math.floor(x/M)-N/2)*M,oz=(Math.floor(z/M)-N/2)*M;d.fill(0);
  for(let Z=Math.floor(oz/CEL);Z<=Math.floor((oz+N*M)/CEL);Z++)for(let X=Math.floor(ox/CEL);X<=Math.floor((ox+N*M)/CEL);X++){const L=gr.get(X+','+Z);if(!L)continue;const i0=Math.max(0,Math.ceil((X*CEL-ox)/M-.5)),i1=Math.min(N,Math.ceil(((X+1)*CEL-ox)/M-.5)),j0=Math.max(0,Math.ceil((Z*CEL-oz)/M-.5)),j1=Math.min(N,Math.ceil(((Z+1)*CEL-oz)/M-.5));
    for(let j=j0;j<j1;j++)for(let i=i0;i<i1;i++){const px=ox+(i+.5)*M,pz=oz+(j+.5)*M;let b=1e9,S,T=0;for(const s of L){const t=(px-s.x)*s.ux+(pz-s.z)*s.uz,c=Math.max(0,Math.min(s.l,t)),e=Math.hypot(px-s.x-s.ux*c,pz-s.z-s.uz*c)-s.w*.5;if(e<b){b=e;S=s;T=t}}
      if(!S||b>S.w*.5+3)continue;const o=(px-S.x)*S.uz-(pz-S.z)*S.ux;let f=1;if(S.n0)f=Math.min(f,(T-S.w-1)/6);if(S.n1)f=Math.min(f,(S.l-T-S.w-1)/6);f=Math.max(0,f);if(T<3||T>S.l-3)f=Math.min(f,.6);const q=(j*N+i)*4;d[q]=h(o);d[q+1]=h(S.w);d[q+2]=h(S.uz);d[q+3]=h(f)}}
  u.x=ox;u.y=oz;DRUM.tDrum.value.needsUpdate=true}
export const PARS=`uniform sampler2D tDrum;uniform vec3 uDrum;`;
// g locul din lume; alb culoarea, rg asprimea, nxy înclinarea; u0/u1 straturile de uzură din tN
export const ASFALT=`{vec2 g=vW.xz;float ap=smoothstep(60.,14.,dist);
  vec4 dr=vec4(0.);{vec2 du=(g-uDrum.xy)*uDrum.z;if(du.x>0.&&du.y>0.&&du.x<1.&&du.y<1.)dr=textureLod(tDrum,du,0.);}
  float o=dr.x,hw=dr.y,pe=smoothstep(.05,.5,dr.w)*smoothstep(1.2,1.9,hw)*smoothstep(hw+.4,hw-.1,abs(o)),drept=step(.97,dr.w)*pe;vec2 dd=vec2(sqrt(max(0.,1.-dr.z*dr.z)),dr.z);float lung=dot(g,dd);
  vec2 gu=mat2(.94,.342,-.342,.94)*g;vec3 u0=texture(tN,vec3(gu/13.,19.)).rgb,u1=texture(tN,vec3(gu/14.,20.)).rgb;float n1=vn(g*3.1),n2=vn(g*11.),mare=fbm(g*.055+21.);alb*=.87+.22*u0.b;
  // bitum turnat peste asfaltul vechi: pete închise, cu marginea zdrențuită, unde trec mașinile
  {float p=u0.b+(n1-.5)*.10+(n2-.5)*.12,pr=mix(.86,.60,smoothstep(.40,.62,mare+.10*pe));float k=smoothstep(pr-.03,pr+.07,p);alb*=mix(vec3(1.),vec3(.60,.605,.63),k*(.72+.28*n2));rg=mix(rg,rg*.86,k);}
  // urmele de roți: două făgașe pe fiecare bandă, mai lustruite, și dâra de ulei dintre ele
  if(pe>0.){float vz=vn(vec2(lung*.18,o*.5+9.)),ban=hw<2.7?0.:max(1.6,hw*.5),x=abs(o)-ban+(mare-.5)*.6,t=abs(abs(x)-.76),fa=exp(-t*t*9.)*pe*(.55+.75*vz),ul=exp(-x*x*7.)*pe*(.3+.7*vz);
    alb*=1.-.33*fa-.20*ul;rg*=1.-.16*fa;nxy*=1.-.35*fa;
    // praf și nisip strâns la margine, unde nu calcă nimeni
    float ma=smoothstep(2.2,2.6,hw)*smoothstep(.75,.0,hw-abs(o)+(n1-.5)*.7+(vz-.5)*.6+(n2-.5)*.3);alb=mix(alb,vec3(.34,.29,.225)*(.75+.5*n2),ma*.42*smoothstep(.0,.6,dr.w));rg=mix(rg,1.,ma*.6);}
  // petice dreptunghiulare și tăieturi pentru țevi, puse în lungul străzii
  float pet=0.,rost=0.,ton=.6;
  if(drept>.5){float c=floor(lung/17.),h=h12(vec2(c,floor(dr.z*50.)+floor(hw*7.)));
    if(h>.52){float h1=fract(h*37.),h2=fract(h*91.),h3=fract(h*173.),x=lung-(c+.5)*17.;vec2 q,hs;if(h1<.34){q=vec2(x,o-(h2<.45?0.:(h2-.72)*2.*hw));hs=vec2(.35+.35*h3,h2<.45?hw+1.:hw*.55);}else{q=vec2(x-(h2-.5)*4.,o-(h3-.5)*1.3*hw);hs=vec2(.8+4.6*h2*h3,.45+.85*fract(h*311.));}
      float d=max(abs(q.x)-hs.x,abs(q.y)-hs.y)+.05*(n2-.5);pet=smoothstep(.015,-.015,d);rost=smoothstep(.05,.015,abs(d))*(.45+.55*n1);ton=mix(.52,.86,fract(h*57.));}}
  else if(pe<.02){vec2 ce=floor(g/16.),q=fract(g/16.)-.5;float h=h12(ce+3.);if(h>.80){float an=floor(fract(h*40.)*2.)*1.5708+.3;q=mat2(cos(an),-sin(an),sin(an),cos(an))*q*16.;vec2 hs=vec2(.8+2.6*fract(h*17.),.6+1.2*fract(h*31.));float d=max(abs(q.x)-hs.x,abs(q.y)-hs.y)+.05*(n2-.5);pet=smoothstep(.015,-.015,d);rost=smoothstep(.05,.015,abs(d))*(.45+.55*n1);ton=mix(.55,.85,fract(h*57.));}}
  if(pet>0.){vec3 fi=textureGrad(tD,vec3(uv*1.6+.3,vL),gx*1.6,gy*1.6).rgb*vC;alb=mix(alb,fi*ton*vec3(.97,.98,1.02)*(.88+.24*n1),pet*.92);nxy=mix(nxy,(textureGrad(tN,vec3(uv*1.6+.3,vL),gx*1.6,gy*1.6).xy*2.-1.)*1.3,pet);}
  // fisurile: linia ascuțită aproape, umbra ei medie departe; cele largi au buza prăfuită
  {float viu=1.-pet*.85,k=smoothstep(.34,.52,mare+(n1-.5)*.08);float f=u0.r+(n2-.5)*.06;float li=mix(u0.r*.55,smoothstep(.74,.93,f),ap)*k*viu,bz=smoothstep(.22,.6,f)*(1.-smoothstep(.6,.8,f))*k*viu*ap;
    float cz=smoothstep(.60,.70,fbm(g*.13+51.)+.07*pe+(n1-.5)*.10)*viu,cr=mix(u0.g*.22,smoothstep(.70,.95,u0.g+(n2-.5)*.22)*smoothstep(.20,.55,n1+.25*n2),ap)*cz;
    alb*=1.+.10*bz;alb*=1.-.70*max(li,cr*.62);alb*=1.-.10*cz;rg=mix(rg,1.,max(li,cr));
    alb*=1.-.55*smoothstep(.3,.8,u1.b)*(1.-pet)*ap*(.4+.6*cz);}
  alb*=1.-.55*rost;
  // cauciuc lăsat la întoarceri, în parcări și piațete, și picături de ulei
  {float loc=(1.-pe)*smoothstep(.40,.50,mac+.02);alb*=1.-.58*smoothstep(.08,.65,u1.r*(.8+.4*n2))*loc;float ul=smoothstep(.05,.6,u1.g)*(1.-.5*pe);alb*=1.-.50*ul;rg=mix(rg,.55,ul*.6);}
  float b=0.;if(uUd>.45||uPloaie>0.)b=smoothstep(.56,.70,fbm(g*.21+13.)+.10*n1-(1.-uUd)*.34);float um=max(uUd*smoothstep(.2,.7,mare)*.7,uPloaie*.62);
  alb*=mix(1.,.5,max(b,um));rg=mix(mix(rg,.45,um),.035,b);ns=mix(1.,.04,b);}`;
