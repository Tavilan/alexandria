// Condusul mașinii: două osii, cauciucuri care prind cât pot și apoi alunecă, cutie automată și caroserie care se lasă în viraje.
import {MODELE} from './masini.js';import {U} from './materiale.js';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),apr=(v,t,k)=>v+(t-v)*Math.min(1,k);
// acc: plecarea de pe loc (m/s²), vm: viteza maximă (m/s), g: aderența, sp: tracțiune spate (derapează din accelerație), ton: înălțimea motorului
const FIRE={logan:{acc:4.6,vm:44,g:.92},hatch:{acc:5.4,vm:50,g:.98},clio:{acc:5,vm:47,g:.96},suv:{acc:4.8,vm:46,g:.90},suvm:{acc:7.6,vm:62,g:1.02,ton:.72},break_:{acc:5.4,vm:52,g:.97},sedan:{acc:6.2,vm:56,g:1,ton:.9},lux:{acc:8.6,vm:69,g:1.08,sp:1,ton:.66},coupe:{acc:9.2,vm:69,g:1.1,sp:1,ton:.7},c1310:{acc:3.6,vm:38,g:.80,ton:1.1},matiz:{acc:4,vm:39,g:.86,ton:1.25},furgon:{acc:4.2,vm:42,g:.86},duba:{acc:3.8,vm:40,g:.82},camion:{acc:2.8,vm:33,g:.74,ton:.8}};
const TREPTE=[0,9,17,27,39,53];
export const date=n=>FIRE[n]||FIRE.logan;
// un pas de fizică; dx: volan (−1 stânga … 1 dreapta), dy: gaz sau frână, fr: frâna de mână. Întoarce tăria loviturii
export function conduce(m,dt,dx,dy,fr,oras,obst){const F=date(m.n),D=MODELE[m.n]||MODELE.logan,l=(D.ax[1]-D.ax[0])/2,G=9.81*F.g*(U.uPloaie.value>.5?.72:1);m.u??=m.v||0;m.s??=0;m.r??=0;m.st??=0;let lov=0;const n=Math.max(1,Math.ceil(dt/.0085)),h=dt/n;const inainte=m.u;
  for(let i=0;i<n;i++){const vv=Math.abs(m.u),lim=Math.min(.60,Math.atan(2*l*G*1.12/Math.max(9,vv*vv))+.035);// volanul urmează mâna, iar când spatele fuge contravirează singur puțin
    const al=vv>4?Math.atan2(m.s,vv):0,tinta=cl(-dx*lim*(m.u<-.3?1:1)+al*.55,-.64,.64);m.st=apr(m.st,tinta,h*(dx?6.5:9));
    let ax=0;if(dy>0)ax=m.u<-.4?11:dy*F.acc*(1-(vv/F.vm)**1.7);else if(dy<0)ax=m.u>.4?-10.5*F.g*-dy:-3.2*-dy*(1-cl(vv/7,0,1));ax-=Math.sign(m.u)*Math.min(vv/h,.16+.00042*vv*vv*F.acc/F.vm*60*.2+(dy?0:.55));if(fr)ax-=Math.sign(m.u)*Math.min(vv/h,5.2);
    if(vv<2.2){// la viteză mică roțile doar rulează
      m.u+=ax*h;m.s=apr(m.s,0,h*12);m.r=m.u*Math.tan(m.st)/(2*l)}
    else{const sg=Math.sign(m.u),af=Math.atan2(m.s+l*m.r,vv)-m.st*sg,ar=Math.atan2(m.s-l*m.r,vv),tr=F.sp&&dy>0&&m.u>0?cl(1-(ax/G)*.62*Math.min(1,18/vv),.45,1):1,pf=.5*G,ps=.5*G*(fr?.42:1.06)*tr,ff=-pf*Math.tanh(9.5*af),fs=-ps*Math.tanh(11*ar);m.u+=(ax-Math.sin(m.st)*ff*.5+m.r*m.s*.6)*h;m.s+=(ff+fs-m.r*m.u)*h;m.r+=(l*ff-l*fs)/(l*l*1.05)*h;m.r*=Math.exp(-h*(fr?.5:1.1));m.s*=Math.exp(-h*.35)}
    m.a+=m.r*h;const fx=-Math.cos(m.a),fz=Math.sin(m.a),lx=Math.sin(m.a),lz=Math.cos(m.a);let vx=fx*m.u+lx*m.s,vz=fz*m.u+lz*m.s;m.x+=vx*h;m.z+=vz*h;
    // trei cercuri pe lungimea mașinii: zid, mașini parcate, oameni și obiecte
    const R=D.w,K=D.L/2-R;for(const k of[K,0,-K]){let X=m.x+fx*k,Z=m.z+fz*k,nx=0,nz=0;const q=oras.ciocnire(X,Z,R);if(q[2]){nx=q[0]-X;nz=q[1]-Z}else{const w=oras.ciocnireMasini(X,Z,R*.9);if(w[2]){nx=w[0]-X;nz=w[1]-Z}}for(const b of obst||[]){if(b===m)continue;const ex=X-b.x,ez=Z-b.z,d=Math.hypot(ex,ez),r=R+b.r;if(d<r&&d>.01){nx+=ex/d*(r-d);nz+=ez/d*(r-d);b.lov?.(m.u)}}
      const a=Math.hypot(nx,nz);if(a>1e-5){m.x+=nx;m.z+=nz;nx/=a;nz/=a;const vn=vx*nx+vz*nz;if(vn<0){lov=Math.max(lov,-vn);const J=-vn*1.18;vx+=nx*J;vz+=nz*J;const tx=-nz,tz=nx,vt=vx*tx+vz*tz;vx-=tx*vt*.06;vz-=tz*vt*.06;m.r+=(fx*nz-fz*nx)*k*J*-.22;m.u=vx*fx+vz*fz;m.s=vx*lx+vz*lz}}}}
  if(Math.abs(m.u)<.05&&!dy){m.u=0;m.s=0;m.r=0}m.v=m.u;m.dr=cl((Math.abs(m.s)-1.1)/3,0,1);m.frana=dy<0&&m.u>.3||fr;m.gaz=Math.max(0,dy);
  // turația, pe trepte
  let t=1;while(t<TREPTE.length-1&&Math.abs(m.u)>TREPTE[t]*F.vm/56)t++;const a0=TREPTE[t-1]*F.vm/56,a1=TREPTE[t]*F.vm/56;m.tr=m.u<-.2?-1:t;m.rpm=apr(m.rpm??.2,Math.max(.16+m.gaz*.05,(t>1?.42:.18)+(t>1?.55:.80)*cl((Math.abs(m.u)-a0)/(a1-a0),0,1)),dt*9);
  // caroseria: se ridică la plecare, se lasă la frână, se înclină în afara curbei
  const ac=cl((m.u-inainte)/Math.max(dt,.001),-11,9);m.pit=apr(m.pit??0,ac*.0032,dt*6);m.rul=apr(m.rul??0,cl(m.r*m.u,-11,11)*.0046,dt*6);return lov}
