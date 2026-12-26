// Semnele de la ieșirea spre București: totemurile magazinelor și benzinăria.
import {DESENE,txt} from './desene.js';
const r=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},cerc=(x,a,b,R,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,R,0,7);x.fill()};
const lidl=(x,w,h)=>{r(x,0,0,w,h,'#17408f');cerc(x,w/2,h/2,w*.44,'#d8231f');cerc(x,w/2,h/2,w*.415,'#f7d11e');txt(x,'LiDL',w/2,h/2,h*.2,'#17408f',{lat:w*.74})};
const kauf=(x,a,b,q)=>{const c='#d7141a',g=q*.07;r(x,a,b,q*.36,q*.46,c);r(x,a,b+q*.54,q*.36,q*.46,c);x.fillStyle=c;for(const P of[[[.44,.46],[.44,.22],[.7,0],[1,0],[.55,.46]],[[.44,.54],[.55,.54],[1,1],[.7,1],[.44,.76]]]){x.beginPath();P.forEach(([u,v],i)=>x[i?'lineTo':'moveTo'](a+u*q,b+v*q));x.fill()}};
Object.assign(DESENE,{lidl,
  penny_t(x,w,h){r(x,0,0,w,h,'#c4161d');txt(x,'PENNY',w*.48,h*.5,h*.17,'#fff',{it:1,lat:w*.78});cerc(x,w*.915,h*.56,w*.03,'#f6c40f')},
  altex_t(x,w,h){r(x,0,0,w,h,'#c9252b');r(x,w*.045,h*.08,w*.91,h*.84,'#f3c316');txt(x,'ALTEX',w/2,h*.5,h*.27,'#c9252b',{lat:w*.8})},
  jysk_t(x,w,h){r(x,0,0,w,h,'#1c3f8c');txt(x,'JYSK',w*.6,h*.52,h*.46,'#fff',{lat:w*.68});x.strokeStyle='#fff';x.lineWidth=w*.02;x.beginPath();x.arc(w*.13,h*.28,w*.055,2.6,6.6);x.bezierCurveTo(w*.2,h*.55,w*.05,h*.55,w*.07,h*.95);x.stroke()},
  kaufland_t(x,w,h){r(x,0,0,w,h,'#f4f3f0');x.strokeStyle='#d7141a';x.lineWidth=w*.035;x.strokeRect(w*.05,h*.045,w*.9,h*.91);kauf(x,w*.33,h*.16,w*.36);txt(x,'Kaufland',w/2,h*.74,h*.14,'#d7141a',{lat:w*.74})},
  kaufland_p(x,w,h){r(x,0,0,w,h,'#2b2d2f');r(x,w*.25,h*.05,w*.5,h*.17,'#d7141a');txt(x,'IEFTIN',w/2,h*.135,h*.1,'#fff');r(x,w*.3,h*.24,w*.4,h*.13,'#d7141a');txt(x,'ȘI BUN',w/2,h*.305,h*.08,'#fff');r(x,0,h*.41,w,h*.03,'#55585a');txt(x,'PROGRAM MAGAZIN',w/2,h*.55,h*.06,'#fff',{lat:w*.8});txt(x,'L-S: 7.00 - 22.30',w/2,h*.71,h*.09,'#fff',{lat:w*.88});txt(x,'D: 8.00 - 20.30',w/2,h*.86,h*.09,'#fff',{lat:w*.8})},
  cub_magazine(x,w,h){r(x,0,0,w,h*.31,'#187a4d');txt(x,'DEICHMANN',w/2,h*.155,h*.15,'#fff',{lat:w*.86});r(x,0,h*.33,w,h*.33,'#1f56b5');txt(x,'pepco',w/2,h*.48,h*.2,'#fff',{lat:w*.7});r(x,0,h*.68,w,h*.32,'#e3cfa6');txt(x,'TAKKO',w/2,h*.82,h*.15,'#3b3733',{lat:w*.6});txt(x,'FASHION',w/2,h*.94,h*.05,'#3b3733',{lat:w*.4})},
  hei(x,w,h){txt(x,'hei',w*.45,h*.56,h*.6,'#e8702a',{});x.fillStyle='#6fae3a';x.beginPath();x.ellipse(w*.8,h*.3,h*.28,h*.13,-.7,0,7);x.fill()},
  rompetrol_t(x,w,h){r(x,0,0,w,h,'#23272f');r(x,0,0,w,h*.30,'#f3f2ee');for(let i=0;i<12;i++){const a=i/12*6.283;cerc(x,w/2+Math.cos(a)*w*.24,h*.125+Math.sin(a)*w*.24,w*.085,i%2?'#d9241c':'#ec6a1e')}cerc(x,w/2,h*.125,w*.2,'#f6c21c');cerc(x,w/2,h*.125,w*.1,'#d9241c');txt(x,'rompetrol',w/2,h*.255,h*.024,'#c8231c',{lat:w*.8});txt(x,'hei',w*.42,h*.37,h*.045,'#fff');r(x,w*.62,h*.35,w*.12,h*.018,'#6fae3a');
    ['8,16','8,42','8,57','8,96','4,83'].forEach((s,i)=>{r(x,w*.1,h*(.44+i*.085),w*.8,h*.065,'#14171c');txt(x,s,w*.62,h*(.473+i*.085),h*.034,'#ff5a2a',{f:'ar'})});r(x,w*.1,h*.88,w*.8,h*.05,'#3a3f48')}});
