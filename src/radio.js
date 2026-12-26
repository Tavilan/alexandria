// Vedea FM (se spune „VÉdea”): postul de radio al orașului. Programul curge și când nu-l asculți: dacă dai drumul la radio, intri la mijlocul a ceea ce e pe post.
import {PROGRAM} from './radio_program.js';
export const POST='Vedea FM';
const TOTAL=PROGRAM.reduce((s,p)=>s+p[2],0);
// ce e pe post acum: [numărul din program, secunda din el]
export const pePost=(t=Date.now()/1000)=>{let r=t%TOTAL,i=0;while(r>=PROGRAM[i][2]){r-=PROGRAM[i][2];i=(i+1)%PROGRAM.length}return[i,r]};
export class Radio{
  constructor(sunet){this.s=sunet;this.i=-1;this.v=0}
  get titlu(){return PROGRAM[this.i]?.[1]||''}
  // lanțul de sunet se face o singură dată; fișierele se cer abia când se aude ceva
  lant(){if(this.a)return true;const S=this.s,c=S.c;if(!c)return false;const a=this.a=new Audio();a.preload='none';const n=c.createMediaElementSource(a),hp=this.hp=c.createBiquadFilter(),lp=this.lp=c.createBiquadFilter(),k=c.createDynamicsCompressor(),g=this.g=c.createGain();hp.type='highpass';lp.type='lowpass';g.gain.value=0;n.connect(hp).connect(lp).connect(k).connect(g).connect(S.m);
    a.onended=()=>this.pune((this.i+1)%PROGRAM.length,0);
    // un fișier care lipsește sau nu vine de pe net nu oprește postul
    a.onerror=()=>{if(this.i<0||!a.getAttribute('src'))return;clearTimeout(this.te);this.te=setTimeout(()=>this.canta&&this.pune((this.i+1)%PROGRAM.length,0),1500)};return true}
  pune(i,de){const a=this.a;this.i=i;a.src=`sunete/${PROGRAM[i][0]}.m4a`;a.onloadedmetadata=()=>{if(de>1&&de<a.duration-1)a.currentTime=de};if(this.canta)this.play()}
  play(){this.a.play().catch(e=>{if(e.name==='NotAllowedError')this.canta=false})}
  // se cheamă la fiecare cadru; boxa: 1 = casetofonul de pe moped, 0 = boxele din mașină
  pas(v,boxa=0){const S=this.s;if(!S.c||(!this.a&&v<.004))return;if(!this.lant())return;const t=S.c.currentTime;this.g.gain.setTargetAtTime(v,t,.18);if(this.b!==boxa){this.b=boxa;this.hp.frequency.value=boxa?160:55;this.lp.frequency.value=boxa?7000:14000}
    if(v>.004){this.t0=0;if(!this.canta&&t-(this.tp??-9)>1){this.tp=t;this.canta=true;const[i,r]=pePost();this.pune(i,r)}}
    else if(this.canta){this.t0||=t;if(t-this.t0>1.2){this.a.pause();this.canta=false}}}
  // buletinele din poveste, citite de comentatori
  buletin(n){const S=this.s;if(!S.c)return;const b=this.bul??=(()=>{const a=new Audio(),g=S.c.createGain();g.gain.value=.8;S.c.createMediaElementSource(a).connect(g).connect(S.m);a.onended=a.onerror=()=>this.vorbeste=false;return a})();b.src=`sunete/radio/${n}.m4a`;this.vorbeste=true;b.play().catch(()=>this.vorbeste=false)}}
