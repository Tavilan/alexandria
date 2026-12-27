// Semne și plăcuțe pentru 1 Mai dincolo de Dunării (blocurile 1324, 1326 și punct termic 1327).
import {DESENE, txt} from './desene.js';

const r = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };

Object.assign(DESENE, {
  // Plăcuța albastră de utilități de pe punctul termic 1327
  mai_pt_plac(x, w, h) {
    r(x, 0, 0, w, h, '#22488e');
    x.strokeStyle = '#e8ecf2';
    x.lineWidth = Math.max(2, h * 0.06);
    x.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12);
    txt(x, 'PT 4', w * 0.5, h * 0.34, h * 0.36, '#f2f5f9', {lat: w * 0.72});
    r(x, w * 0.14, h * 0.58, w * 0.72, h * 0.05, '#c9d6ea');
    txt(x, 'TERMO', w * 0.5, h * 0.78, h * 0.2, '#e2e9f4', {lat: w * 0.72});
  },

  // Plăcuța alb-roșie de pe parterul blocului 1324 spre 1 Mai
  mai_1324_plac(x, w, h) {
    r(x, 0, 0, w, h, '#ecebe7');
    x.strokeStyle = '#b42c2a';
    x.lineWidth = Math.max(2, h * 0.06);
    x.strokeRect(h * 0.05, h * 0.05, w - h * 0.1, h - h * 0.1);
    r(x, h * 0.05, h * 0.05, w - h * 0.1, h * 0.28, '#b42c2a');
    txt(x, 'SCARA A', w * 0.5, h * 0.2, h * 0.19, '#f6f4f0', {lat: w * 0.76});
    txt(x, 'BL. 1324', w * 0.5, h * 0.56, h * 0.24, '#24262a', {lat: w * 0.78});
    txt(x, 'STR. 1 MAI', w * 0.5, h * 0.82, h * 0.14, '#55585e', {lat: w * 0.74});
  },

  // Firma albastră de la spațiul comercial din colțul cu Dunării (bloc 1324)
  mai_1324_firma(x, w, h) {
    r(x, 0, 0, w, h, '#f0f1ee');
    r(x, 0, h * 0.12, w, h * 0.76, '#1f4f96');
    r(x, 0, h * 0.82, w, h * 0.06, '#3e78c8');
    txt(x, 'BIROU • SERVICII', w * 0.5, h * 0.44, h * 0.36, '#f4f6fa', {lat: w * 0.86});
    txt(x, 'L - V: 08:30 - 17:00', w * 0.5, h * 0.7, h * 0.15, '#dbe6f5', {lat: w * 0.68});
  },

  // Anunț mic alb-roșu lângă grilajul ferestrei de la parterul blocului 1324
  mai_1324_afis(x, w, h) {
    r(x, 0, 0, w, h, '#e9e8e3');
    x.strokeStyle = '#9c2d2a';
    x.lineWidth = Math.max(2, w * 0.05);
    x.strokeRect(w * 0.05, w * 0.05, w * 0.9, h - w * 0.1);
    r(x, w * 0.12, h * 0.12, w * 0.76, h * 0.18, '#a82c28');
    for (let i = 0; i < 4; i++) {
      r(x, w * 0.14, h * (0.4 + i * 0.12), w * (0.72 - (i % 2) * 0.14), h * 0.05, '#3b3e42');
    }
  }
});
