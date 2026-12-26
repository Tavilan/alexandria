// Firmele și marcajele din fața spitalului.
import {DESENE,txt} from './desene.js';
const r=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},cerc=(x,a,b,R,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,R,0,7);x.fill()};
Object.assign(DESENE,{
  hey_doner(x,w,h){txt(x,'Hey Doner',w/2,h/2,h*.62,'#f0a63a',{f:'carte',lat:w*.94,ctr:'#5a3312',cg:.03})},
  hey_sigla(x,w,h){cerc(x,w/2,h/2,h*.49,'#5b3416');cerc(x,w/2,h/2,h*.44,'#e98b2c');txt(x,'Hey',w/2,h*.34,h*.17,'#fff4dc',{f:'carte'});r(x,w*.40,h*.46,w*.2,h*.36,'#7a4422');for(let i=0;i<4;i++)r(x,w*(.36+i%2*.02),h*(.48+i*.08),w*.27,h*.04,'#c97a36')},
  dr_max(x,w,h){r(x,0,0,w,h,'#f2f4f0');txt(x,'Dr.Max',w*.44,h*.52,h*.46,'#1f9a3c',{lat:w*.66});r(x,w*.85,h*.22,h*.13,h*.45,'#d8232a');r(x,w*.85-h*.16,h*.38,h*.45,h*.13,'#d8232a')},
  casa_pariurilor(x,w,h){r(x,0,0,w,h,'#a3141f');cerc(x,h*.6,h*.5,h*.34,'#f0c419');txt(x,'cp',h*.6,h*.5,h*.26,'#a3141f',{f:'gros'});txt(x,'CASA',w*.62,h*.38,h*.38,'#fff',{f:'gros',lat:w*.52});txt(x,'pariurilor',w*.62,h*.76,h*.18,'#f0c419',{lat:w*.5})},
  sport(x,w,h,a){r(x,0,0,w,h,a.c);const t=[['#f0c419',.3],['#16181a',.62],['#e8e4d8',.86]];for(const [c,u] of t){cerc(x,w*u,h*.30,h*.09,c);x.fillStyle=c;x.beginPath();x.moveTo(w*u-h*.12,h*.42);x.lineTo(w*u+h*.14,h*.40);x.lineTo(w*u+h*.20,h);x.lineTo(w*u-h*.16,h);x.fill()}cerc(x,w*.47,h*.18,h*.08,'#fff')},
  taxi(x,w,h){txt(x,'TAXI',w/2,h/2,h*.8,'rgba(226,224,214,.86)',{lat:w*.95,b:0})},
  patiserie(x,w,h){r(x,0,0,w,h,'#4a2c1a');txt(x,'PATISERIE',w/2,h*.2,h*.14,'#f3d9a0',{f:'carte'});for(let i=0;i<5;i++){x.fillStyle=['#d9973f','#c9802f'][i%2];x.beginPath();x.ellipse(w*(.14+i*.18),h*(.62+i%2*.1),w*.085,h*.13,.4,0,7);x.fill()}},
  pensii(x,w,h){r(x,0,0,w,h,'#1c4a9e');txt(x,'CASA JUDEȚEANĂ DE PENSII',w/2,h*.36,h*.24,'#fff',{lat:w*.9});txt(x,'TELEORMAN',w/2,h*.72,h*.24,'#fff',{lat:w*.42})},
  spital_poarta(x,w,h){txt(x,'SPITALUL JUDEȚEAN DE URGENȚĂ ALEXANDRIA',w/2,h/2,h*.6,'#b3202a',{lat:w*.96})}});
