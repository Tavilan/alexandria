// Semnele de la capătul dinspre sud al străzii Dunării: benzinăria Petromar, vulcanizarea și spălătoria.
import {DESENE,txt} from './desene.js';
const r=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},G='#f0b323',A='#1f3fa0',R='#d8261c';
const flacara=(x,a,b,h)=>{for(const [k,c] of[[1,R],[.62,'#f08a1c']]){x.fillStyle=c;x.beginPath();x.moveTo(a+h*.08,b-h*.5*k);x.bezierCurveTo(a+h*.45*k,b-h*.05,a+h*.4*k,b+h*.42,a,b+h*.45);x.bezierCurveTo(a-h*.45*k,b+h*.4,a-h*.32*k,b-h*.02,a+h*.08,b-h*.5*k);x.fill()}};
const dunga=(x,w,h)=>{r(x,0,0,w,h,G);r(x,0,h*.76,w,h*.24,A)};
Object.assign(DESENE,{
  petromar(x,w,h){dunga(x,w,h);flacara(x,w*.2,h*.4,h*.72);txt(x,'petromar',w*.56,h*.4,h*.42,A,{it:1,lat:w*.6})},
  petromar_r(x,w,h){dunga(x,w,h);txt(x,'BENZINĂRIE',w*.3,h*.4,h*.4,A,{lat:w*.36});txt(x,'ROMÂNEASCĂ',w*.7,h*.4,h*.4,R,{lat:w*.38})},
  petromar_t(x,w,h){r(x,0,0,w,h,G);r(x,0,h*.24,w,h*.54,A);flacara(x,w/2,h*.12,h*.17);['9,16','8,85','9,04','4,45'].forEach((s,i)=>{r(x,w*.12,h*(.27+i*.12),w*.76,h*.095,'#14171c');txt(x,s,w*.56,h*(.318+i*.12),h*.055,'#ff5a2a')})},
  itp(x,w,h){r(x,0,0,w,h,G);x.lineWidth=h*.05;txt(x,'ITP - SERVICE - VULCANIZARE',w/2+h*.03,h*.54,h*.52,A,{lat:w*.9});txt(x,'ITP - SERVICE - VULCANIZARE',w/2,h*.5,h*.52,'#f4f2ea',{lat:w*.9})},
  spalatorie(x,w,h){r(x,0,0,w,h,'#9db23f');r(x,w*.03,h*.14,w*.2,h*.36,'#f2efe2');txt(x,'10 m',w*.13,h*.32,h*.2,R);txt(x,'SPĂLĂTORIE AUTO',w*.62,h*.26,h*.17,'#fff',{lat:w*.6});txt(x,'SELF-SERVICE',w*.62,h*.5,h*.17,'#fff',{lat:w*.5});for(let i=0;i<4;i++)r(x,w*(.34+i*.155),h*.68,w*.12,h*.18,'#e9ecd4')},
  reclama_dun(x,w,h){const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#3a49b8');g.addColorStop(1,'#7a3f9e');x.fillStyle=g;x.fillRect(0,0,w,h);txt(x,'INTERNET DE CARTIER',w/2,h*.24,h*.1,'#fff',{lat:w*.8});txt(x,'merge și când plouă*',w/2,h*.4,h*.07,'#ffd95a',{it:1,lat:w*.6});x.fillStyle='#f2a03a';x.beginPath();x.arc(w*.5,h*.68,h*.15,0,7);x.fill();txt(x,'*uneori',w*.86,h*.92,h*.05,'#fff')},
  dona(x,w,h){r(x,0,0,w,h,'#1f8f93');txt(x,'DONA',w*.46,h*.5,h*.55,'#fff',{lat:w*.4});x.strokeStyle='#fff';x.lineWidth=h*.07;x.beginPath();x.arc(w*.5+h*1.05,h*.5,h*.27,0,7);x.stroke();r(x,h*.2,h*.42,h*.5,h*.16,'#c9ecc0');r(x,h*.37,h*.25,h*.16,h*.5,'#c9ecc0')},
  agentie(x,w,h){r(x,0,0,w,h,'#16161a');r(x,w*.02,h*.1,h*.9,h*.8,'#c4161d');txt(x,'CASA',w*.02+h*.45,h*.5,h*.26,'#f6c21c');txt(x,'AGENȚIE DE PARIURI',w*.6,h*.5,h*.4,'#f6c21c',{lat:w*.6})},
  panou_alb(x,w,h){r(x,0,0,w,h,'#dfe3e6')}});
