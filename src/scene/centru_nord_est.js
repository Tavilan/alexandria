// Centru Nord-Est (x = 4..215, z = -190..120) — 5 scene foto-potrivite:
// 1. cne_pietonal (poza_3173.jpg, poza_3179.jpg, b[7643], b[7645]): esplanada pietonală cu clădirea administrativă curbată, pergola de lemn, jardiniere triunghiulare, bănci și paviment mozaic
// 2. cne_ortodoxia (poza_3157.jpg, b[7653]): blocul roz-bej P+7 cu baza comercială vitrată albastră („ORTODOXIA”, „COAFURĂ COSMETICĂ”), parcare și copaci
// 3. cne_hotel (poza_3193.jpg, b[7682], b[7656]): clădirea crem-gălbuie P+7 cu zid de incintă cu arcade și copertină roșie („H P”), parcarea cu locuri trasate și pavilionul „WC PUBLIK”
// 4. cne_casa_alba (poza_8228.jpg, b[7651]): casa/spațiul comercial alb cu afișe la stradă, gard de tablă maro, copaci de toamnă și mașini parcate
// 5. cne_paza (b[7639], b[7640], b[7641]): pavilionul de legătură P+1 și chioșcurile mici dintre esplanada pietonală și parcarea hotelului
import {DESENE, txt} from '../desene.js';

const r_ = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };

// Proiectare din coordonatele jocului (x=est, z=sud) în cadrul local (az=0: s=nord, d=est)
const mkM = O => (x, z) => [O[1] - z, x - O[0]];

// ================================================ Desene / firme proprii (prefix cne_)
Object.assign(DESENE, {
  cne_ortodoxia(x, w, h) {
    r_(x, 0, 0, w, h, '#e8ebe8');
    x.strokeStyle = '#6c7a82'; x.lineWidth = h * .08;
    x.strokeRect(h * .04, h * .04, w - h * .08, h * .92);
    txt(x, 'ORTODOXIA', w * .5, h * .52, h * .52, '#3a4a54', {lat: w * .84});
  },
  cne_coafura(x, w, h) {
    r_(x, 0, 0, w, h, '#d8c2a8');
    r_(x, 0, 0, w, h * .14, '#8f4c36');
    r_(x, 0, h * .86, w, h * .14, '#8f4c36');
    txt(x, 'COAFURĂ COSMETICĂ', w * .5, h * .50, h * .40, '#6a281e', {lat: w * .88});
  },
  cne_outlet(x, w, h) {
    r_(x, 0, 0, w, h, '#22262b');
    r_(x, 0, h * .80, w, h * .20, '#c8422b');
    txt(x, 'OUTLET', w * .5, h * .44, h * .54, '#f4f2ec', {lat: w * .76});
  },
  cne_hp_gate(x, w, h) {
    r_(x, 0, 0, w, h, '#b84238');
    x.strokeStyle = '#8b2e26'; x.lineWidth = h * .06;
    x.strokeRect(h * .03, h * .03, w - h * .06, h * .94);
    for (let i = 1; i < 6; i++) {
      r_(x, w * i / 6, 0, Math.max(2, w * .01), h, '#99342c');
    }
    txt(x, 'H   P', w * .5, h * .52, h * .46, '#f4e6d2', {lat: w * .62});
  },
  cne_wc_publik(x, w, h) {
    r_(x, 0, 0, w, h, '#4c3a44');
    r_(x, 0, 0, w, h * .12, '#c86a5c');
    txt(x, 'WC PUBLIK', w * .5, h * .54, h * .56, '#f2eee8', {lat: w * .84});
  },
  cne_parcare_p(x, w, h) {
    r_(x, 0, 0, w, h, '#1d56a8');
    x.strokeStyle = '#f2f4f8'; x.lineWidth = h * .08;
    x.strokeRect(h * .04, h * .04, w - h * .08, h * .92);
    txt(x, 'P', w * .5, h * .44, h * .60, '#ffffff', {lat: w * .6});
    r_(x, w * .1, h * .76, w * .8, h * .16, '#f2f4f8');
    txt(x, 'CU PLATĂ', w * .5, h * .84, h * .12, '#1d56a8', {lat: w * .72});
  },
  cne_afis_casa(x, w, h) {
    r_(x, 0, 0, w, h, '#f2f0ec');
    x.strokeStyle = '#b4b8be'; x.lineWidth = h * .04;
    x.strokeRect(0, 0, w, h);
    r_(x, w * .08, h * .10, w * .84, h * .28, '#d43c32');
    txt(x, 'SERVICII', w * .5, h * .24, h * .18, '#ffffff', {lat: w * .7});
    r_(x, w * .14, h * .48, w * .30, h * .38, '#e8c456');
    r_(x, w * .56, h * .48, w * .30, h * .38, '#3f76b4');
  },
  cne_kiosk_sign(x, w, h) {
    r_(x, 0, 0, w, h, '#2c5a7a');
    r_(x, 0, h * .76, w, h * .24, '#e6b83e');
    txt(x, 'PRESĂ • TUTUN', w * .5, h * .40, h * .42, '#ffffff', {lat: w * .86});
  },
  cne_admin_plaque(x, w, h) {
    r_(x, 0, 0, w, h, '#e8e4da');
    x.strokeStyle = '#5a4e42'; x.lineWidth = h * .06;
    x.strokeRect(h * .03, h * .03, w - h * .06, h * .94);
    r_(x, 0, 0, w, h * .24, '#3c5a8a');
    txt(x, 'ALEXANDRIA', w * .5, h * .12, h * .14, '#ffffff', {lat: w * .75});
    txt(x, 'CENTRU CIVIC', w * .5, h * .56, h * .22, '#2b323a', {lat: w * .82});
    txt(x, 'BIROURI & SERVICII', w * .5, h * .80, h * .13, '#585c62', {lat: w * .78});
  },
});

// ================================================ Helpers pentru geometrie de fațadă
const geamGrid = (L, u0, u1, n, y0, y1, dy, r, opts = {c: '#4c5258'}) => {
  const g = [];
  const step = (u1 - u0) / n;
  const w = Math.min(1.65, step * .56);
  for (let i = 0; i < n; i++) {
    const uc = u0 + (i + .5) * step;
    for (let fl = 0; fl < r; fl++) {
      g.push([uc - w / 2, uc + w / 2, y0 + fl * dy, y1 + fl * dy, opts]);
    }
  }
  return g;
};

// ================================================ 1. cne_pietonal (poza_3173.jpg, poza_3179.jpg)
// Origine: o=[49.1, -68.9], az=0 (s=nord, d=est)
// Clădiri înlocuite: b[7643] (admin P+3), b[7645] (pavilion P)
const O1 = [49.1, -68.9], M1 = mkM(O1);
const cnePietonal = {
  id: 'cne_pietonal',
  o: O1,
  az: 0,
  inloc: [7643, 7645],
  goleste: [
    [[ -28, -46], [36, -46], [36, 18], [-28, 18]],
  ],
  sol: [
    // Esplanada pietonală din paviment mozaic deschis
    {m: 'pavele', h: .14, p: [[-24, -44], [32, -44], [32, 16], [-24, 16]], c: '#d8d4cc'},
    // Benzi geometrice roșiatice-bej pe aleea centrală
    {m: 'pavele', h: .15, p: [[-20, -4], [24, -4], [24, 4], [-20, 4]], c: '#c8b4aa'},
    {m: 'pavele', h: .155, p: [[-20, -1.6], [24, -1.6], [24, 1.6], [-20, 1.6]], c: '#e2ded6'},
    // Jardiniere triunghiulare/trapezoidale cu bordură alb-crem (ca în poza_3173)
    {m: 'pamant', h: .28, bord: '#dcd8cf', p: [[4, -13], [11, -13], [8, -6.5]]},
    {m: 'iarba', h: .29, p: [[4.6, -12.6], [10.4, -12.6], [7.9, -7.2]]},
    {m: 'pamant', h: .28, bord: '#dcd8cf', p: [[5, 6.5], [12, 6.5], [9, 12.5]]},
    {m: 'iarba', h: .29, p: [[5.6, 7.0], [11.4, 7.0], [8.9, 11.9]]},
    {m: 'pamant', h: .28, bord: '#dcd8cf', p: [[-10, -13], [-3, -13], [-6, -7]]},
    {m: 'iarba', h: .29, p: [[-9.4, -12.6], [-3.6, -12.6], [-6.1, -7.6]]},
  ],
  linii: [
    [-20, -4.1, 24, -4.1, .22, '#8f6b64', .16],
    [-20, 4.1, 24, 4.1, .22, '#8f6b64', .16],
    [-20, -1.65, 24, -1.65, .14, '#7d625a', .165],
    [-20, 1.65, 24, 1.65, .14, '#7d625a', .165],
  ],
  cladiri: [
    // b[7643]: clădire administrativă P+3, tencuială gri-bej, ferestre adâncite, cornișă proeminentă
    {
      id: 'cne_admin',
      P: [M1(54.9, -50.4), M1(31.5, -69.5), M1(22.1, -58.1), M1(45.5, -39.0)],
      H: 13.0,
      per: ['ten', '#c8beb0'],
      soclu: [.9, '#888078'],
      acop: [{t: 'terasa', c: '#7a7570', ov: .45}],
      lat: {
        0: {
          goluri: geamGrid(30, 2.0, 28.0, 7, 1.2, 2.8, 3.0, 4, {c: '#4c5860', ad: .28}),
          cutii: [
            // Copertină albă deasupra intrării principale
            [15.0, 3.4, 1.2, 3.4, .22, 1.2, 'ten', '#eceae4'],
            [12.0, 1.7, 2.2, .16, 1.7, .16, 'vop', '#dad8d2'],
            [18.0, 1.7, 2.2, .16, 1.7, .16, 'vop', '#dad8d2'],
          ],
        },
        1: {goluri: geamGrid(15, 1.5, 13.5, 4, 1.2, 2.8, 3.0, 4, {c: '#4c5860', ad: .25})},
        2: {goluri: geamGrid(30, 2.0, 28.0, 7, 1.2, 2.8, 3.0, 4, {c: '#4c5860', ad: .25})},
        3: {goluri: geamGrid(15, 1.5, 13.5, 4, 1.2, 2.8, 3.0, 4, {c: '#4c5860', ad: .25})},
      },
    },
    // b[7645]: pavilion comercial/anexă joasă lângă esplanadă
    {
      id: 'cne_admin_anex',
      P: [M1(24.0, -75.8), M1(14.2, -85.0), M1(6.8, -77.1), M1(13.9, -70.4)],
      H: 3.8,
      per: ['ten', '#d6c8b6'],
      soclu: [.5, '#7c746c'],
      acop: [{t: 'terasa', atic: .32, ac: '#7a5248'}],
      lat: {
        0: {goluri: [[2.0, 4.4, .8, 2.6, {c: '#4e5860', vit: 1}], [5.4, 7.8, .8, 2.6, {c: '#4e5860', vit: 1}], [8.8, 10.6, .1, 2.5, {c: '#5a3a2e'}, 'u']]},
        3: {goluri: [[1.6, 3.6, .9, 2.4, {c: '#4e5860'}], [4.8, 6.8, .9, 2.4, {c: '#4e5860'}]]},
      },
    },
    // Pergolă din lemn roșu-mahon cu bancă și jardinieră (vizibilă în stânga în poza_3173)
    {
      id: 'cne_pergola_base',
      R: [2.0, 5.2, -9.8, -8.4],
      H: .55,
      per: ['ten', '#a8423a'],
      acop: [{t: 'terasa'}],
    },
  ],
  garduri: [
    // Bordură metalică joasă pe marginea jardinierei de nord
    {p: [[4, -13], [11, -13]], t: 'mesh', h: .42, c: '#3a4a3a'},
    {p: [[5, 6.5], [12, 6.5]], t: 'mesh', h: .42, c: '#3a4a3a'},
  ],
  pomi: [
    [4, 7.5, -9.8, 125],
    [4, 8.6, 9.5, 130],
    [4, -6.5, -10.2, 118],
    [7, -14.0, 8.8, 120],
    [4, 15.5, 10.2, 110],
    [4, 18.0, -11.5, 105],
    [10, -18.5, -9.5, 95],
  ],
  obiecte: [
    // Bănci, coșuri, lămpi și tufe pe esplanadă
    ['banca', 3.6, -7.2, 90, 1.05, .02],
    ['banca', 9.2, 5.6, -90, 1.05, .02],
    ['banca', -6.8, 5.6, -90, 1.05, .02],
    ['banca', -12.5, -5.8, 90, 1.05, .02],
    ['cos', 11.4, 5.6, 0, 1, .02],
    ['cos', 1.8, -6.5, 0, 1, .02],
    ['lampa', 14.5, -5.2, -90, 1, .02],
    ['lampa', -4.5, 5.4, 90, 1, .02],
    ['lampa', -16.5, -5.2, -90, 1, .02],
    ['tufis', 6.2, -10.8, 25, .95, .14],
    ['tufis', 8.8, -11.2, 110, .85, .14],
    ['tufis', 7.2, 8.8, 45, .95, .14],
    ['tufis', 10.2, 9.8, 195, .85, .14],
    ['tufis_alb', -7.2, -10.6, 70, .9, .14],
    ['tufis', -5.4, -9.4, 210, .8, .14],
  ],
  firme: [
    {d: 'cne_admin_plaque', w: 2.2, h: 1.1, y: 4.5, pct: [[10.5, -14.2], [10.5, -16.4]]},
    {d: 'cne_outlet', w: 3.0, h: .85, y: 3.1, pct: [[14.5, 11.8], [14.5, 8.8]]},
  ],
  // Cadru suplimentar pentru pergola de lemn (4 stâlpi + grinzi sus)
  anume({z, det}) {
    if (!det) return;
    const S_ = {t: 'vop'};
    const W = [.30, .14, .10];
    for (const [s, d] of [[2.2, -9.6], [5.0, -9.6], [2.2, -7.8], [5.0, -7.8]]) {
      z.cutie(d, 1.35, -s, 0, .06, 1.35, .06, S_.t, W);
    }
    for (let i = 0; i < 6; i++) {
      z.cutie(-8.7, 2.74, -(2.1 + i * .62), 0, .98, .06, .04, S_.t, W);
    }
    z.cutie(-9.6, 2.66, -3.6, 0, .06, .07, 1.55, S_.t, W);
    z.cutie(-7.8, 2.66, -3.6, 0, .06, .07, 1.55, S_.t, W);
  },
};

// ================================================ 2. cne_ortodoxia (poza_3157.jpg)
// Origine: o=[163.3, -15.2], az=0 (s=nord, d=est)
// Clădire înlocuită: b[7653] — bloc roz-bej P+7 cu baza comercială vitrată albastră
// Drum apropiat: e[1709] (189.0,-43.5)->(142.3,10.5), w=4.5m => clr >= 6.0m!
const O2 = [163.3, -15.2], M2 = mkM(O2);
const cneOrtodoxia = {
  id: 'cne_ortodoxia',
  o: O2,
  az: 0,
  inloc: [7653],
  goleste: [
    [[ -8, -56], [46, -56], [46, 8], [-8, 8]],
  ],
  sol: [
    // Trotuarul larg din fața spațiilor comerciale (safely NW of e[1709])
    {m: 'beton', h: .135, p: [[4, -40], [34, -40], [34, -14], [4, -14]], c: '#cbc6bc'},
    // Parcare/platformă asfaltată pentru mașini perpendiculare lângă drum
    {m: 'asfalt_vechi', h: .04, p: [[2, -26], [30, -26], [30, -4], [2, -4]]},
    // Spațiu verde și gard viu în jurul blocului
    {m: 'iarba', h: .16, bord: '#b8b2a6', p: [[12, -52], [32, -52], [32, -40], [12, -40]]},
  ],
  linii: [
    // Locuri de parcare perpendiculare pe platforma comercială
    [8, -11.5, 13, -11.5, .10, '#e8e6e0', .06],
    [8, -9.0, 13, -9.0, .10, '#e8e6e0', .06],
    [8, -6.5, 13, -6.5, .10, '#e8e6e0', .06],
    [15, -11.5, 20, -11.5, .10, '#e8e6e0', .06],
    [15, -9.0, 20, -9.0, .10, '#e8e6e0', .06],
  ],
  cladiri: [
    // Baza comercială vitrată albastră (P, H=4.6m) la strada din poza_3157
    {
      id: 'cne_orto_base',
      P: [M2(146.5, -24.5), M2(138.0, -34.0), M2(119.0, -17.0), M2(127.5, -7.5)],
      H: 4.8,
      per: ['ten', '#b8bab8'],
      soclu: [.4, '#5a6066'],
      acop: [{t: 'terasa', c: '#6e7276', ov: .25}],
      lat: {
        1: {goluri: geamGrid(24, 1.0, 23.0, 6, .5, 4.1, 4.0, 1, {c: '#355868', vit: 1, canat: 2})},
        2: {goluri: geamGrid(12, 1.0, 11.0, 3, .5, 4.1, 4.0, 1, {c: '#355868', vit: 1, canat: 2})},
      },
    },
    // Blocul roz-bej P+7 (retras în spate față de fațada vitrată)
    {
      id: 'cne_orto_bloc',
      P: [M2(158.0, -38.0), M2(142.0, -55.0), M2(111.0, -28.0), M2(127.0, -11.0)],
      H: 23.0,
      per: ['ten', '#d4b8b2'],
      soclu: [.8, '#8a7e7c'],
      acop: [{t: 'terasa', c: '#7a7674', ov: .35}],
      lat: {
        0: {goluri: geamGrid(22, 1.8, 20.2, 6, 5.8, 7.2, 2.8, 6, {c: '#465058', ad: .20})},
        1: {goluri: geamGrid(38, 2.0, 36.0, 10, 5.8, 7.2, 2.8, 6, {c: '#465058', ad: .20})},
        2: {goluri: geamGrid(22, 1.8, 20.2, 6, 5.8, 7.2, 2.8, 6, {c: '#465058', ad: .20})},
        3: {goluri: geamGrid(38, 2.0, 36.0, 10, 5.8, 7.2, 2.8, 6, {c: '#465058', ad: .20})},
      },
    },
    // Aripa laterală crem-roz P+4 (vizibilă în dreapta clădirii roz în poza_3157)
    {
      id: 'cne_orto_side',
      P: [M2(169.0, -40.5), M2(157.0, -54.0), M2(145.5, -43.5), M2(157.5, -30.0)],
      H: 15.6,
      per: ['ten', '#cec0bc'],
      soclu: [.7, '#7e7674'],
      acop: [{t: 'terasa', c: '#767270', ov: .3}],
      lat: {
        1: {goluri: geamGrid(17, 1.5, 15.5, 5, 1.2, 2.7, 2.9, 5, {c: '#464e56'})},
        2: {goluri: geamGrid(15, 1.5, 13.5, 4, 1.2, 2.7, 2.9, 5, {c: '#464e56'})},
      },
    },
  ],
  garduri: [
    // Gard viu/plasă joasă pe latura de nord-vest a spațiului verde
    {p: [[12, -52], [32, -52]], t: 'mesh', h: .9, c: '#485a48'},
  ],
  pomi: [
    [4, 24.0, -42.0, 145],
    [4, 16.5, -44.5, 135],
    [4, 30.0, -34.0, 130],
    [7, 6.0, -38.0, 120],
  ],
  obiecte: [
    // Mașini parcate pe apron (clear of e[1709]!)
    ['logan', 10.5, -10.2, 0, 1, .04, '#f0f0ec'],
    ['sedan', 10.5, -7.8, 0, 1, .04, '#c4c8cc'],
    ['hatch', 17.5, -10.2, 0, 1, .04, '#2f4b82'],
    ['suv', 17.5, -7.8, 0, 1, .04, '#1f2328'],
    ['clio', 24.0, -10.5, 180, 1, .04, '#b82a2a'],
    ['furgon', 25.5, -14.5, -90, 1, .04, '#ededeb'],
    ['stalp_l', 6.0, -13.5, 0],
    ['stalp_l', 22.0, -13.5, 0],
    ['tufis', 14.0, -41.5, 30, 1.1, .16],
    ['tufis', 18.0, -41.0, 120, 1.1, .16],
    ['tufis', 26.5, -41.5, 75, 1.0, .16],
    ['cos', 9.0, -15.2, 0, 1, .13],
  ],
  firme: [
    {d: 'cne_ortodoxia', w: 5.0, h: .88, y: 3.1, pct: [[12.2, -23.0], [15.5, -26.7]]},
    {d: 'cne_coafura', w: 4.8, h: .86, y: 3.1, pct: [[17.5, -29.0], [20.7, -32.6]]},
  ],
};

// ================================================ 3. cne_hotel (poza_3193.jpg)
// Origine: o=[119.3, 81.0], az=0 (s=nord, d=est)
// Clădiri înlocuite: b[7682] (Hotel P+7 crem-gălbui), b[7656] (WC PUBLIK)
// Drum apropiat: e[1744] (144.6,105.7)->(97.5,62.3), w=2.0m => clr >= 3.5m!
const O3 = [119.3, 81.0], M3 = mkM(O3);
const cneHotel = {
  id: 'cne_hotel',
  o: O3,
  az: 0,
  inloc: [7682, 7656],
  goleste: [
    [[ -26, -24], [32, -24], [32, 46], [-26, 46]],
  ],
  sol: [
    // Parcare asfaltată în fața zidului cu arcade (SW side clear of e[1744])
    {m: 'asfalt_vechi', h: .04, p: [[-18, 12], [22, 12], [22, 44], [-18, 44]]},
    // Trotuar/insulă verde în jurul pavilionului WC PUBLIK
    {m: 'iarba', h: .15, bord: '#b8b2a6', p: [[-24, -22], [-4, -22], [-4, -6], [-24, -6]]},
  ],
  linii: [
    // Locuri de parcare trasate oblic/perpendicular lângă zidul hotelului
    [-4, 15.0, 2, 15.0, .10, '#e6e4de', .06],
    [-4, 18.0, 2, 18.0, .10, '#e6e4de', .06],
    [-4, 21.0, 2, 21.0, .10, '#e6e4de', .06],
    [-4, 24.0, 2, 24.0, .10, '#e6e4de', .06],
    [-4, 27.0, 2, 27.0, .10, '#e6e4de', .06],
  ],
  cladiri: [
    // b[7682]: Hotel crem-gălbui P+7 cu ferestre pătrate dese și rame albe
    {
      id: 'cne_hotel_main',
      P: [M3(134.7, 55.3), M3(125.6, 65.5), M3(151.7, 88.6), M3(160.8, 78.3)],
      H: 25.0,
      per: ['ten', '#ebd9b4'],
      soclu: [1.0, '#b8946e'],
      acop: [{t: 'terasa', c: '#a68258', ov: .35}],
      lat: {
        0: {goluri: geamGrid(13, 1.5, 11.5, 3, 5.2, 6.7, 3.0, 6, {c: '#4e5458'})},
        1: {goluri: geamGrid(32, 2.0, 30.0, 8, 5.2, 6.7, 3.0, 6, {c: '#4e5458'})},
        2: {goluri: geamGrid(13, 1.5, 11.5, 3, 5.2, 6.7, 3.0, 6, {c: '#4e5458'})},
        3: {goluri: geamGrid(32, 2.0, 30.0, 8, 5.2, 6.7, 3.0, 6, {c: '#4e5458'})},
      },
    },
    // Corpul scund/anexă din curtea hotelului lângă zidul de incintă
    {
      id: 'cne_hotel_anex',
      R: [6.0, 14.5, 12.0, 17.5],
      H: 4.4,
      per: ['ten', '#dfca9e'],
      soclu: [.4, '#9a7a5c'],
      acop: [{t: '4', mat: 'tab', c: '#9e3c32', h: 1.5, ov: .3}],
      lat: {
        3: {goluri: [[1.2, 3.4, 1.0, 2.6, {c: '#485058'}], [4.8, 7.0, 1.0, 2.6, {c: '#485058'}]]},
      },
    },
    // b[7656]: Pavilionul roșiatic-teracotă „WC PUBLIK” de peste parcare
    {
      id: 'cne_wc',
      P: [M3(114.4, 93.5), M3(107.7, 89.2), M3(104.1, 94.7), M3(110.8, 99.0)],
      H: 3.1,
      per: ['ten', '#b85a4c'],
      soclu: [.45, '#7e3c34'],
      acop: [{t: 'terasa', c: '#8f4438', ov: .25}],
      lat: {
        0: {goluri: [[1.0, 2.0, .05, 2.1, {c: '#5a3a30'}, 'u'], [3.3, 4.6, 1.1, 1.9, {c: '#eceae4'}], [5.8, 6.8, .05, 2.1, {c: '#5a3a30'}, 'u']]},
        2: {goluri: [[2.5, 4.5, 1.3, 1.9, {c: '#eceae4'}]]},
      },
    },
  ],
  garduri: [
    // Zidul crem cu copertină teracotă al curții hotelului (paralel cu latura SW, clear of e[1744])
    {p: [[18.0, 11.2], [2.5, 11.2]], t: 'zid', h: 2.35, c: '#dfd2b4', cap: '#9a4438', soclu: [.4, '#8c6a52']},
    // Poarta roșie „H P”
    {p: [[2.5, 11.2], [-2.5, 11.2]], t: 'scanduri', h: 2.35, c: '#b84238', soclu: [.15, '#7c322b']},
    {p: [[-2.5, 11.2], [-14.0, 11.2]], t: 'zid', h: 2.35, c: '#dfd2b4', cap: '#9a4438', soclu: [.4, '#8c6a52']},
    // Gard metalic jos pe marginea spațiului verde lângă WC PUBLIK
    {p: [[-22, -7.0], [-5, -7.0]], t: 'mesh', h: 1.0, c: '#2e3438'},
  ],
  pomi: [
    [4, -18.0, -14.0, 140],
    [4, -12.0, -18.5, 130],
    [4, -6.5, -13.0, 118],
    [4, 21.0, 22.0, 125],
    [4, 25.0, 32.0, 132],
    [4, -14.0, 38.0, 120],
  ],
  obiecte: [
    // Mașini parcate (ca în poza_3193: berlină neagră, dubă albă, argintiu/gri hatchback)
    ['lux', -5.5, 16.5, 0, 1, .04, '#1b1e24'],
    ['duba', 1.5, 16.5, 0, 1, .04, '#f0f0ec'],
    ['hatch', -1.5, 22.5, 180, 1, .04, '#c4c8cc'],
    ['sedan', -1.5, 25.5, 180, 1, .04, '#7d858c'],
    ['logan', 12.0, 28.0, -90, 1, .04, '#e6c838'],
    // Mobilier urban și stâlpi
    ['banca', -10.5, -8.5, 0, 1, .14],
    ['cos', -12.5, -8.5, 0, 1, .14],
    ['lampa', 8.0, 13.0, 90, 1, .04],
    ['lampa', -10.0, 15.8, 90, 1, .04],
    ['stalp_b', -18.0, -6.2, 0],
    ['tufis', -15.5, -10.0, 40, 1.0, .15],
    ['tufis', -8.0, -11.5, 150, .95, .15],
  ],
  firme: [
    {d: 'cne_hp_gate', w: 4.8, h: 2.1, y: 1.25, pct: [[2.4, 11.1], [-2.4, 11.1]]},
    {d: 'cne_wc_publik', w: 2.4, h: .42, y: 2.65, pct: [[-9.8, -11.8], [-12.2, -11.8]]},
    {d: 'cne_parcare_p', w: .85, h: 1.15, y: 2.35, pct: [[0.5, 10.6], [1.35, 10.6]]},
  ],
};

// ================================================ 4. cne_casa_alba (poza_8228.jpg)
// Origine: o=[97.1, -178.8], az=0 (s=nord, d=est)
// Clădire înlocuită: b[7651] — casă/spațiu comercial alb P+1 cu afișe la stradă
// Drumuri apropiate: e[1550] w=3.5m, e[1551] w=3.5m, e[1543] w=2.0m
const O4 = [97.1, -178.8], M4 = mkM(O4);
const cneCasaAlba = {
  id: 'cne_casa_alba',
  o: O4,
  az: 0,
  inloc: [7651],
  goleste: [
    [[ -8, -26], [18, -26], [18, -4], [-8, -4]],
  ],
  sol: [
    // Trotuarul betonat din fața casei albe (retras de drumul e[1550]/[1551])
    {m: 'beton', h: .135, p: [[-2, -22], [14, -22], [14, -8], [-2, -8]], c: '#cbc6bc'},
    // Curtea pietruită în spatele gardului maro
    {m: 'pietris', h: .14, p: [[8, -24], [16, -24], [16, -12], [8, -12]], c: '#b8b0a4'},
  ],
  cladiri: [
    // b[7651]: casa/spațiul comercial alb P+1 cu ferestre simple și uși vitrate
    {
      id: 'cne_alba_main',
      P: [M4(82.4, -187.7), M4(77.3, -182.2), M4(82.9, -177.1), M4(88.0, -182.5)],
      H: 6.4,
      per: ['ten', '#e6e8ec'],
      soclu: [.45, '#b6b8bc'],
      acop: [{t: 'terasa', c: '#b8bcc2', ov: .25}],
      lat: {
        0: {goluri: [[1.2, 3.0, .1, 2.3, {c: '#8a9298', vit: 1}, 'u'], [4.0, 5.8, .9, 2.2, {c: '#c8ccd0'}], [1.4, 3.1, 3.6, 5.0, {c: '#c0c4ca'}], [4.2, 5.9, 3.6, 5.0, {c: '#c0c4ca'}]]},
        1: {goluri: [[1.5, 3.3, .9, 2.2, {c: '#c8ccd0'}], [4.2, 6.0, .9, 2.2, {c: '#c8ccd0'}], [1.5, 3.3, 3.6, 5.0, {c: '#c0c4ca'}], [4.2, 6.0, 3.6, 5.0, {c: '#c0c4ca'}]]},
        2: {goluri: [[2.0, 4.0, 3.6, 5.0, {c: '#c0c4ca'}]]},
        3: {goluri: [[2.0, 4.0, 3.6, 5.0, {c: '#c0c4ca'}]]},
      },
    },
  ],
  garduri: [
    // Gard de tablă maro închis în continuarea casei albe (ca în poza_8228)
    {p: [[10.5, -13.5], [16.5, -13.5]], t: 'scanduri', h: 1.95, c: '#4c3e34', soclu: [.25, '#8c8882']},
    {p: [[16.5, -13.5], [16.5, -22.5]], t: 'scanduri', h: 1.95, c: '#4c3e34', soclu: [.25, '#8c8882']},
  ],
  pomi: [
    // Copaci mari verzi și cu frunziș de toamnă (ca în poza_8228)
    [4, 15.0, -10.5, 138],
    [7, 13.5, -22.0, 145],
    [4, -4.5, -21.0, 135],
    [4, -6.0, -11.5, 128],
  ],
  obiecte: [
    // Mașini parcate pe marginea platformei (clear of roads!)
    ['hatch', 2.0, -10.5, 0, 1, .04, '#c82e2c'],
    ['suv', -1.5, -11.5, 90, 1, .04, '#6a7076'],
    ['furgon', 0.5, -16.5, 0, 1, .04, '#f0f0ec'],
    ['clio', -4.2, -14.8, 0, 1, .04, '#3a6eb8'],
    ['sedan', -4.2, -18.2, 0, 1, .04, '#a8b0b8'],
    ['stalp_b', 11.2, -10.8, 0],
    ['pubela', 12.2, -14.5, 0, 1, .14],
    ['tufis', 9.0, -21.0, 45, 1.0, .14],
    ['tufis', -3.0, -20.5, 135, 1.0, .14],
  ],
  firme: [
    {d: 'cne_afis_casa', w: 1.4, h: 1.5, y: 1.55, pct: [[3.4, -10.2], [4.8, -10.2]]},
  ],
};

// ================================================ 5. cne_paza (legătură pietonală)
// Origine: o=[68.3, 18.6], az=0 (s=nord, d=est)
// Clădiri înlocuite: b[7639] (pavilion P+1), b[7640] & b[7641] (chioșcuri mici)
// Drum apropiat: e[1699] dmin=13.8m => spațiu amplu!
const O5 = [68.3, 18.6], M5 = mkM(O5);
const cnePaza = {
  id: 'cne_paza',
  o: O5,
  az: 0,
  inloc: [7639, 7640, 7641],
  goleste: [
    [[ -14, -16], [20, -16], [20, 14], [-14, 14]],
  ],
  sol: [
    {m: 'pavele', h: .14, p: [[-12, -14], [18, -14], [18, 12], [-12, 12]], c: '#d0ccc4'},
    {m: 'iarba', h: .16, bord: '#b8b2a6', p: [[-10, 4], [-2, 4], [-2, 10], [-10, 10]]},
    {m: 'iarba', h: .16, bord: '#b8b2a6', p: [[8, -12], [16, -12], [16, -6], [8, -6]]},
  ],
  cladiri: [
    // b[7639]: pavilion P+1 crem-ocru cu streașină maro
    {
      id: 'cne_paza_pav',
      P: [M5(69.3, 10.1), M5(59.8, 19.0), M5(67.4, 27.1), M5(76.9, 18.2)],
      H: 6.4,
      per: ['ten', '#e0d2b4'],
      soclu: [.55, '#8c7e6c'],
      acop: [{t: 'terasa', atic: .38, ac: '#6e4234'}],
      lat: {
        0: {goluri: geamGrid(12, 1.5, 10.5, 3, 1.0, 2.5, 2.8, 2, {c: '#465056'})},
        1: {goluri: geamGrid(12, 1.5, 10.5, 3, 1.0, 2.5, 2.8, 2, {c: '#465056'})},
        2: {goluri: geamGrid(12, 1.5, 10.5, 3, 1.0, 2.5, 2.8, 2, {c: '#465056'})},
        3: {goluri: geamGrid(12, 1.5, 10.5, 3, 1.0, 2.5, 2.8, 2, {c: '#465056'})},
      },
    },
    // b[7640]: chioșc mic presă/servicii
    {
      id: 'cne_kiosk_1',
      P: [M5(63.0, 4.6), M5(66.4, 7.6), M5(68.4, 5.2), M5(65.1, 2.3)],
      H: 2.9,
      per: ['ten', '#c8d2d8'],
      soclu: [.3, '#6c747a'],
      acop: [{t: 'terasa', c: '#486070', ov: .25}],
      lat: {
        0: {goluri: [[.6, 3.2, .9, 2.2, {c: '#2e4e62', vit: 1}]]},
        2: {goluri: [[.6, 2.0, .1, 2.1, {c: '#485056'}, 'u']]},
      },
    },
    // b[7641]: chioșc/anexă de serviciu adiacentă
    {
      id: 'cne_kiosk_2',
      P: [M5(56.9, 8.6), M5(60.5, 12.3), M5(65.5, 7.5), M5(61.9, 3.8)],
      H: 2.9,
      per: ['ten', '#d8cfc0'],
      soclu: [.3, '#787068'],
      acop: [{t: 'terasa', c: '#5c5854', ov: .25}],
      lat: {
        1: {goluri: [[.8, 3.2, .9, 2.2, {c: '#46525c', vit: 1}]]},
      },
    },
  ],
  garduri: [
    {p: [[-10, 10], [-2, 10]], t: 'mesh', h: .85, c: '#3c4c3c'},
    {p: [[8, -12], [16, -12]], t: 'mesh', h: .85, c: '#3c4c3c'},
  ],
  pomi: [
    [4, -6.0, 7.0, 128],
    [4, 12.0, -9.0, 122],
    [7, 15.0, 8.5, 118],
    // removed tree [4, -9.5, -10.5, 115] (on cl7 road at 57.8, 28.1)
  ],
  obiecte: [
    ['banca', 2.0, 6.2, 180, 1, .14],
    ['banca', 6.5, 6.2, 180, 1, .14],
    ['cos', 4.2, 6.2, 0, 1, .14],
    ['lampa', 0.0, 10.2, 90, 1, .14],
    ['lampa', 14.0, -5.2, -90, 1, .14],
    ['tufis', -4.5, 6.5, 20, .95, .16],
    ['tufis', -7.5, 8.2, 130, .9, .16],
    ['tufis_alb', 10.5, -8.5, 85, .9, .16],
  ],
  firme: [
    {d: 'cne_kiosk_sign', w: 2.6, h: .48, y: 2.45, pct: [[13.2, -2.0], [13.2, -4.6]]},
  ],
};

export const centruNordEst = [
  cnePietonal,
  cneOrtodoxia,
  cneHotel,
  cneCasaAlba,
  cnePaza,
];
