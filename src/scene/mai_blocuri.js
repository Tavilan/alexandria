// Strada 1 Mai dincolo de Dunării: blocurile 1324, 1326 și punctul termic 1327 (după poze_8802, 8810, 8809, 8813, 9056).
// cadru: o = [529.8, 608.65], az = 130.14 (u SE peste 1 Mai, v SW de-a lungul 1 Mai).
// ATENȚIE: laturile 0, 8, 9 ale blocului 1326 sunt deja stilizate în blocuri.js — nu le suprascriem aici.
import * as THREE from 'three';
import {S} from '../materiale.js';
import {latura} from '../fatade.js';
import {zidGol, geam, hex} from '../scena.js';
import {alea, dr} from './ghica.js';
import {lo} from './vedea.js';
import {V, T, m, lat} from './negru_voda.js';
import {cut3, pete} from './filipescu.js';
import {B} from './balcescu.js';

const O = [529.8, 608.65];
const AZ = 130.14;
const M = lo(O[0], O[1], AZ);
const V3 = (p, y) => new THREE.Vector3(p[0], y, p[1]);

const PT_COL = [0.68, 0.65, 0.58];      // tencuială gri-crem îmbătrânită (1327)
const PT_SOCLU = [0.38, 0.37, 0.34];    // soclu închis (1327)
const PT_TABLA = [0.27, 0.30, 0.32];    // tablă cutată parapet (1327)
const GRI_RAMA = '#5b6065';
const PVC_ALB = '#e6e8e6';
const MARO_USA = [0.28, 0.13, 0.08];
const CREM_COP = [0.76, 0.72, 0.64];
const ALB_MET = [0.84, 0.85, 0.84];
const ANEXA_ALB = (() => { const q = new THREE.Color('#7a8a98'); return [q.r, q.g, q.b]; })(); // anexă curte 1326 (gri-albastru ardezie)
const ANEXA_GRI = [0.58, 0.58, 0.56];   // anexă depozitare curte 1324
const CARAMIDA_C = [0.78, 0.42, 0.32];  // cărămidă roșu-maro (cu S.CARAMIDA)

// Punctul termic 1327 — amprenta exactă în lume:
// (506.5,580.2) -> (494.5,594.2) -> (499.0,598.1) -> (511.1,584.0)
const PT_PTS = [
  [506.5, 580.2], // P0: NV (u=-36.15, v=-6.73)
  [494.5, 594.2], // P1: SV (u=-36.30, v=11.71)
  [499.0, 598.1], // P2: SE (u=-30.35, v=11.79)
  [511.1, 584.0]  // P3: NE (u=-30.19, v=-6.79)
];

function deseneazaPT1327(z, det) {
  const [P0, P1, P2, P3] = PT_PTS;
  const H = 3.5;
  const r = alea(1327);

  // Laturi văzute din afară:
  // L[0]: P0->P1 (NV spre e[921])
  // L[1]: P1->P2 (SV)
  // L[2]: P2->P3 (SE spre curtea 1326 — fața principală cu 2 ferestre și petic cărămidă)
  // L[3]: P3->P0 (NE spre Dunării)
  const L = [
    latura(P0, P1),
    latura(P1, P2),
    latura(P2, P3),
    latura(P3, P0)
  ];

  // 2 ferestre dreptunghiulare mici cu ramă gri pe latura SE (L[2])
  const geamSE = [
    [3.8, 5.2, 1.55, 2.55, {c: GRI_RAMA, canat: 2, ad: 0.16}],
    [9.4, 10.9, 1.55, 2.55, {c: GRI_RAMA, canat: 2, ad: 0.16}]
  ];

  for (let i = 0; i < 4; i++) {
    const K = L[i];
    const G = i === 2 ? geamSE : [];
    zidGol(z, K, 0, H, T, PT_COL, G);
    for (const g of G) geam(z, det, K, g, PT_COL);

    // Soclu închis la bază
    K.cut(z, K.w / 2, 0.24, 0.02, K.w / 2 + 0.02, 0.24, 0.04, T, PT_SOCLU);

    // Pete de tencuială îmbătrânită și umezeală
    pete(det, K, H - 0.15, PT_COL, r, i === 2 ? 120 : 85);

    // Brâu superior din beton
    K.cut(z, K.w / 2, H - 0.07, 0.04, K.w / 2 + 0.05, 0.07, 0.08, B, [0.52, 0.50, 0.46], {jos: 1});
  }

  // Acoperiș plat (terasă)
  z.plan([[P0, P1, P2, P3].reverse()], H, B, [0.38, 0.37, 0.35]);

  // Parapet curbat / în trepte din tablă cutată (S.TABLA) — vizibil clar în poza_8813
  const parap = (K, h0, h1, a0 = 0, a1 = K.w) => {
    const seg = Math.max(1, Math.round((a1 - a0) / 0.45));
    for (let i = 0; i < seg; i++) {
      const t = (i + 0.5) / seg;
      const u = a0 + (a1 - a0) * t;
      const w = (a1 - a0) / seg;
      const h = h0 + (h1 - h0) * Math.sin(t * Math.PI * 0.5);
      const col = m(PT_TABLA, i % 2 ? 0.88 : 1.06);
      K.cut(z, u, H + h / 2, 0.08, w / 2 + 0.01, h / 2, 0.045, S.TABLA, col);
    }
    // Șină de margine jos/sus
    K.cut(z, (a0 + a1) / 2, H + 0.05, 0.1, (a1 - a0) / 2 + 0.02, 0.04, 0.05, V, [0.20, 0.22, 0.24]);
  };
  parap(L[2], 0.38, 0.72, 0.2, L[2].w - 0.2);
  parap(L[3], 0.72, 0.68, 0, L[3].w);
  parap(L[0], 0.66, 0.36, 0.2, L[0].w - 0.2);
  parap(L[1], 0.34, 0.36, 0, L[1].w);

  // Petic de cărămidă decopertată (spalling) pe colțul superior al peretelui SE (poza_8813)
  L[2].cut(det, 6.2, 2.75, 0.022, 0.72, 0.38, 0.015, S.CARAMIDA, CARAMIDA_C);
  L[2].cut(det, 5.7, 2.38, 0.024, 0.28, 0.16, 0.014, S.CARAMIDA, m(CARAMIDA_C, 0.86));
  // Al doilea mic petic jos lângă colțul NE
  L[3].cut(det, 1.3, 0.85, 0.022, 0.42, 0.55, 0.018, S.CARAMIDA, m(CARAMIDA_C, 0.78));
  L[3].cut(z, 1.3, 0.65, 0.05, 0.32, 0.42, 0.04, V, [0.22, 0.18, 0.16]);

  // Burlan metalic subțire la colțul SE/NE
  L[2].cut(z, L[2].w - 0.12, H / 2, 0.09, 0.04, H / 2, 0.04, V, [0.34, 0.35, 0.36]);
}

// Scări și copertină de intrare bloc (1324 / 1326)
function intrareBloc(z, det, K, uCentru, {caramida = false, latUsa = 1.6} = {}) {
  if (caramida) {
    // Placare cu cărămidă roșu-maro în jurul intrării (poza_8810)
    K.cut(z, uCentru, 1.65, 0.04, 2.35, 1.65, 0.05, S.CARAMIDA, CARAMIDA_C);
    K.cut(z, uCentru, 3.25, 0.07, 2.4, 0.06, 0.08, B, CREM_COP);
  }
  // Ușă dublă maro
  K.cut(z, uCentru, 1.25, 0.09, latUsa / 2, 1.25, 0.05, V, MARO_USA);
  K.cut(z, uCentru, 1.25, 0.135, 0.018, 1.22, 0.02, V, m(MARO_USA, 0.55));
  // Supralumină geam închis deasupra ușii
  K.cut(z, uCentru, 2.28, 0.13, latUsa / 2 - 0.12, 0.18, 0.02, V, [0.09, 0.11, 0.13]);
  // Mânere metalice
  for (const s of [-0.08, 0.08]) {
    K.cut(det, uCentru + s, 1.05, 0.16, 0.02, 0.14, 0.025, V, [0.72, 0.68, 0.58]);
  }
  // Toc crem/alb
  for (const s of [-1, 1]) {
    K.cut(z, uCentru + s * (latUsa / 2 + 0.06), 1.32, 0.09, 0.06, 1.32, 0.06, T, CREM_COP);
  }
  // Copertină din beton deasupra intrării
  K.cut(z, uCentru, 2.86, 0.72, 1.35, 0.11, 0.72, B, CREM_COP, {jos: 1});
  K.cut(z, uCentru, 2.98, 0.74, 1.4, 0.04, 0.76, S.TABLA, [0.36, 0.34, 0.31]);
  // Trepte și platformă de beton
  K.cut(z, uCentru, 0.14, 0.65, 1.3, 0.14, 0.65, B, [0.64, 0.62, 0.58]);
  K.cut(z, uCentru, 0.07, 1.48, 1.25, 0.07, 0.24, B, [0.60, 0.58, 0.54]);
  // Balustrade joase metalice pe marginile treptelor
  for (const s of [-1.18, 1.18]) {
    K.cut(z, uCentru + s, 0.52, 1.32, 0.025, 0.38, 0.025, V, [0.22, 0.22, 0.24]);
    K.cut(z, uCentru + s, 0.62, 0.42, 0.025, 0.48, 0.025, V, [0.22, 0.22, 0.24]);
    K.cut(z, uCentru + s, 0.92, 0.88, 0.025, 0.025, 0.5, V, [0.22, 0.22, 0.24]);
  }
}

// Fereastră pătrată de parter cu grilaj metalic alb (bloc 1324, poza_8802)
function fereastraGrilaj(z, det, K, uCentru, yCentru = 1.62, w = 1.36, h = 1.18) {
  // Cadru PVC alb
  K.cut(z, uCentru, yCentru, 0.07, w / 2 + 0.06, h / 2 + 0.06, 0.05, V, ALB_MET);
  // Sticlă întunecată
  K.cut(z, uCentru, yCentru, 0.1, w / 2 - 0.04, h / 2 - 0.04, 0.025, V, [0.06, 0.08, 0.10]);
  // Montant central vertical
  K.cut(det, uCentru, yCentru, 0.115, 0.025, h / 2 - 0.04, 0.02, V, ALB_MET);
  // Glaf de beton
  K.cut(z, uCentru, yCentru - h / 2 - 0.08, 0.12, w / 2 + 0.12, 0.04, 0.1, B, [0.68, 0.66, 0.62]);
  // Grilaj metalic alb exterior (bare orizontale + verticale + romburi discrete)
  const gZ = 0.15;
  for (let i = -2; i <= 2; i++) {
    K.cut(det, uCentru + i * (w / 5.2), yCentru, gZ, 0.014, h / 2 + 0.02, 0.014, V, ALB_MET);
  }
  for (let j = -1; j <= 1; j++) {
    K.cut(det, uCentru, yCentru + j * (h / 3.4), gZ, w / 2 + 0.02, 0.014, 0.014, V, ALB_MET);
  }
  for (const s of [-1, 1]) {
    K.cut(det, uCentru, yCentru + s * (h / 2 + 0.02), gZ, w / 2 + 0.04, 0.018, 0.018, V, ALB_MET);
    K.cut(det, uCentru + s * (w / 2 + 0.02), yCentru, gZ, 0.018, h / 2 + 0.04, 0.018, V, ALB_MET);
  }
}

// Gard jos metalic „plăsuță” de-a lungul străzii 1 Mai cu pauze pentru intrări
const gardPlasuta = (u, segmente) => {
  const out = [];
  for (const [a, b] of segmente) {
    const pas = 2.6;
    for (let v = a; v < b - 0.6; v += pas) {
      out.push(['plasuta', u, v + Math.min(pas, b - v) / 2, 90, Math.min(1, (b - v) / pas), 0.14]);
    }
  }
  return out;
};

const bloc1Mai = {
  id: 'mai_blocuri',
  o: O,
  az: AZ,
  inloc: [1327],

  // Zone golite strict în afara carosabilului 1 Mai (e[858]: u in [-3.8, 3.8])
  goleste: [
    dr(3.8, 22.0, -32.0, 30.0),    // trotuar/grădini față 1324
    dr(-21.0, -3.8, -32.0, 24.0),  // trotuar/grădini față 1326
    dr(-37.5, -20.5, -12.0, 16.0)  // curte NV în jurul punctului termic 1327
  ],

  // Coliziuni doar pe amprenta 1327 și anexele din curte (strict off e[921], e[846])
  ziduri: [
    [-36.2, -30.2, -6.8, 11.8],   // punct termic 1327
    [-24.4, -19.7, -3.5, 5.5],    // anexă gri-albastră 1326
    [20.1, 23.6, 4.0, 12.5]       // anexă gri depozitare 1324
  ],

  sol: [
    // Trotuare față 1324 și 1326
    {m: 'beton', h: 0.142, c: '#c8c4bc', p: dr(3.8, 5.9, -24.0, 28.0)},
    {m: 'beton', h: 0.142, c: '#c8c4bc', p: dr(-5.9, -3.8, -24.0, 22.0)},
    // Fâșii de grădină în spatele gardului plăsuță
    {m: 'iarba', h: 0.135, p: dr(5.9, 8.2, -11.8, 24.0)},
    {m: 'iarba', h: 0.135, p: dr(-8.8, -5.9, -11.5, 22.0)},
    // Curtea / parcarea din jurul 1327 (strict în afara e[921])
    {m: 'asfalt_vechi', h: 0.138, c: '#96938c', p: dr(-37.2, -20.2, -12.0, 15.5)},
    // Curte mică spre 1324 (vest de e[846])
    {m: 'asfalt_vechi', h: 0.138, c: '#9c9890', p: dr(19.8, 25.0, -4.0, 20.0)},
    // Platforme intrări comerciale la colțul cu Dunării
    {m: 'beton', h: 0.145, c: '#d0ccc4', p: dr(3.8, 8.2, -18.2, -11.8)},
    {m: 'beton', h: 0.145, c: '#d0ccc4', p: dr(-8.9, -3.8, -18.2, -11.5)}
  ],

  // Marcaje albe de parcare în curtea 1327 și lângă marginea 1 Mai
  linii: [
    // Locuri de parcare în fața laturii SE a punctului termic 1327
    [-29.2, -11.0, -24.5, -11.0, 0.12, '#d8d6cf', 0.144],
    [-29.2, -8.3, -24.5, -8.3, 0.12, '#d8d6cf', 0.144],
    [-29.2, -5.6, -24.5, -5.6, 0.12, '#d8d6cf', 0.144],
    [-29.2, 6.8, -24.5, 6.8, 0.12, '#d8d6cf', 0.144],
    [-29.2, 9.5, -24.5, 9.5, 0.12, '#d8d6cf', 0.144],
    [-29.2, 12.2, -24.5, 12.2, 0.12, '#d8d6cf', 0.144],
    // Accente roșu/alb la bordura curții 1324 spre colțul cu 1325 (strict vest de e[846])
    [24.2, 13.0, 24.2, 14.2, 0.22, '#b82e2a', 0.152],
    [24.2, 14.2, 24.2, 15.4, 0.22, '#d9d6ce', 0.152],
    [24.2, 15.4, 24.2, 16.6, 0.22, '#b82e2a', 0.152],
    [24.2, 16.6, 24.2, 17.8, 0.22, '#d9d6ce', 0.152],
    [24.2, 17.8, 24.2, 19.0, 0.22, '#b82e2a', 0.152]
  ],

  firme: [
    // Plăcuța albastră de utilități de pe punctul termic 1327 (colțul SE jos, poza_8813)
    {pct: [[-30.22, 10.6], [-30.22, 9.95]], w: 0.65, h: 0.44, y: 1.05, d: 'mai_pt_plac'},
    // Plăcuța alb-roșie de pe blocul 1324 spre 1 Mai
    {pct: [[7.82, -5.6], [7.84, -6.28]], w: 0.68, h: 0.56, y: 1.95, d: 'mai_1324_plac'},
    // Anunț mic alb-roșu lângă grilajul ferestrei de la blocul 1324 (poza_8802)
    {pct: [[7.65, 3.6], [7.67, 3.15]], w: 0.45, h: 0.58, y: 1.72, d: 'mai_1324_afis'},
    // Firma albastră de la spațiul comercial din colțul cu Dunării (bloc 1324, poza_8809)
    {pct: [[8.15, -12.6], [8.22, -16.6]], w: 4.0, h: 0.62, y: 3.15, d: 'mai_1324_firma'}
  ],

  // 0 tei, 12 arțar, 8 carpen, 4 pom
  pomi: [
    // Copaci maturi în colțurile dinspre Dunării (poza_8809)
    [0, 6.2, -19.8, 122],
    [12, -6.6, -21.2, 118],
    [4, 6.8, -11.4, 72],
    // Pomi în curtea 1326 / 1327 (poza_8813)
    [12, -26.8, -1.5, 96],
    [0, -25.4, 5.2, 110],
    [4, -30.5, 13.8, 86],
    // Pomi de-a lungul grădinilor 1324 și 1326
    [4, 6.8, 10.6, 84],
    [4, 6.6, 19.5, 92],
    [4, -7.2, 8.8, 86],
    [8, -7.5, 16.5, 96],
    // Curtea 1324
    [12, 22.8, -6.2, 104]
  ],

  obiecte: [
    // Garduri joase metalice „plăsuță” de-a lungul ambelor părți ale Str. 1 Mai
    ...gardPlasuta(5.95, [[-11.8, -9.8], [-5.4, 24.0]]),
    ...gardPlasuta(-5.95, [[-11.5, -2.5], [1.8, 22.0]]),

    // Tufe dese în spatele gardurilor plăsuță
    ['tufis', 6.55, -10.8, 20, 0.95, 0.13],
    ['tufis', 6.75, -4.4, 80, 1.05, 0.13],
    ['tufis', 6.65, -2.2, 150, 0.92, 0.13],
    ['tufis_alb', 6.95, 0.2, 40, 0.88, 0.13],
    ['tufis', 6.7, 2.8, 200, 0.98, 0.13],
    ['tufis', 6.8, 6.2, 110, 1.08, 0.13],
    ['tufis', 6.65, 8.4, 60, 0.92, 0.13],
    ['tufis', 6.75, 13.8, 170, 1.0, 0.13],
    ['tufis', 6.8, 17.0, 20, 0.95, 0.13],
    ['tufis', -6.65, -10.0, 35, 0.95, 0.13],
    ['tufis', -6.8, -7.2, 120, 1.02, 0.13],
    ['tufis_alb', -6.65, -4.4, 240, 0.88, 0.13],
    ['tufis', -6.75, 3.2, 65, 0.96, 0.13],
    ['tufis', -6.85, 6.0, 190, 1.05, 0.13],
    ['tufis', -6.7, 12.2, 95, 0.92, 0.13],
    ['tufis', -6.8, 14.8, 15, 0.98, 0.13],
    // Tufe în curtea anexei gri-albastre 1326
    ['tufis', -23.6, 5.9, 50, 0.95, 0.13],
    ['tufis', -21.8, 6.2, 140, 0.9, 0.13],

    // Mașini parcate paralel pe marginea trotuarului 1 Mai (strict în afara e[858]: |u| > 3.8)
    ['hatch', 4.75, -13.5, 90, 1, 0.13, '#e8e9e6'],
    ['sedan', 4.75, -3.2, 90, 1, 0.13, '#8f9296'],
    ['clio', 4.75, 8.8, 90, 1, 0.13, '#b8bcbf'],
    ['suvm', -4.75, -14.2, -90, 1, 0.13, '#383c42'],
    ['logan', -4.75, -5.8, -90, 1, 0.13, '#c9cbcb'],
    ['hatch', -4.75, 6.4, -90, 1, 0.13, '#2d4060'],

    // Mașini parcate în curtea punctului termic 1327 (strict în afara e[921])
    ['sedan', -27.0, -9.6, 0, 1, 0.13, '#171a1e'],
    ['hatch', -27.0, -6.9, 0, 1, 0.13, '#aeb4ba'],
    ['break_', -27.0, 8.1, 0, 1, 0.13, '#2e4a3d'],
    ['clio', -27.0, 10.8, 0, 1, 0.13, '#b42c28'],

    // Stâlpi subțiri de iluminat stradal (stalp_b)
    ['stalp_b', 4.35, -19.2, 0, 1, 0.13],
    ['stalp_b', 4.35, 16.5, 0, 1, 0.13],
    ['stalp_b', -4.35, -10.8, 180, 1, 0.13],
    ['stalp_b', -25.2, 13.8, 90, 1, 0.13],

    // Coș de gunoi și pubelă discretă în curte
    ['cos', 4.5, -11.9, 0, 1, 0.13],
    ['pubela', 22.8, 11.4, 90, 1, 0.13]
  ],

  anume({z, det}) {
    // 1. Punct termic 1327 (amprenta exactă în lume)
    deseneazaPT1327(z, det);

    // 2. Blocul 1324 — fața spre 1 Mai (face 0: [8.3, -17.92] -> [6.7, 43.47], normală spre -u)
    const K1324 = latura(M(8.2, -17.8), M(6.75, 43.4));
    // Intrarea principală cu placare cărămidă roșu-maro, ușă dublă maro, copertină și trepte (poza_8810)
    intrareBloc(z, det, K1324, 10.2, {caramida: true, latUsa: 1.75});

    // Bandă cărămidă expusă la parter + 2 ferestre pătrate cu grilaj metalic alb (poza_8802)
    K1324.cut(z, 17.8, 1.45, 0.035, 4.9, 1.45, 0.045, S.CARAMIDA, CARAMIDA_C);
    K1324.cut(z, 17.8, 0.25, 0.06, 4.95, 0.25, 0.05, B, [0.44, 0.43, 0.40]);
    fereastraGrilaj(z, det, K1324, 15.6, 1.65, 1.38, 1.18);
    fereastraGrilaj(z, det, K1324, 19.6, 1.65, 1.38, 1.18);

    // Intrarea comercială cu vitrină din colțul cu Dunării (bloc 1324, poza_8809)
    const uCom = 3.2;
    K1324.cut(z, uCom, 1.55, 0.04, 2.25, 1.55, 0.05, T, [0.76, 0.77, 0.75]);
    // Vitrina și ușa vitrată cu tâmplărie albă/închisă
    K1324.cut(z, uCom, 1.42, 0.09, 1.85, 1.18, 0.04, V, [0.08, 0.10, 0.12]);
    for (const u of [uCom - 1.85, uCom - 0.65, uCom + 0.65, uCom + 1.85]) {
      K1324.cut(z, u, 1.42, 0.12, 0.04, 1.2, 0.03, V, ALB_MET);
    }
    K1324.cut(z, uCom, 2.6, 0.12, 1.89, 0.04, 0.03, V, ALB_MET);
    K1324.cut(z, uCom, 0.26, 0.12, 1.89, 0.04, 0.03, V, ALB_MET);
    // Scări de beton + balustrade albe metalice
    K1324.cut(z, uCom, 0.22, 0.72, 2.15, 0.22, 0.72, B, [0.66, 0.65, 0.62]);
    K1324.cut(z, uCom, 0.11, 1.58, 2.05, 0.11, 0.25, B, [0.62, 0.60, 0.58]);
    for (const s of [-1.95, 1.95]) {
      K1324.cut(z, uCom + s, 0.9, 1.38, 0.025, 0.45, 0.025, V, ALB_MET);
      K1324.cut(z, uCom + s, 0.9, 0.35, 0.025, 0.55, 0.025, V, ALB_MET);
      K1324.cut(z, uCom + s, 1.36, 0.86, 0.025, 0.025, 0.55, V, ALB_MET);
      K1324.cut(z, uCom + s, 0.96, 0.86, 0.018, 0.018, 0.52, V, ALB_MET);
    }
    // Copertină subțire deasupra intrării comerciale
    K1324.cut(z, uCom, 2.86, 0.62, 2.25, 0.06, 0.65, V, [0.22, 0.30, 0.42], {jos: 1});

    // Anexă gri mică de depozitare pe latura din curte a blocului 1324 (u: 20.1..23.6, v: 4.0..12.5)
    const R24 = [20.1, 23.6, 4.0, 12.5];
    const L24 = lat(M, R24);
    for (let i = 0; i < 4; i++) {
      const K = L24[i];
      zidGol(z, K, 0, 2.9, T, ANEXA_GRI, []);
      K.cut(z, K.w / 2, 0.18, 0.02, K.w / 2, 0.18, 0.03, B, [0.42, 0.41, 0.39]);
      K.cut(z, K.w / 2, 2.94, 0.08, K.w / 2 + 0.08, 0.06, 0.12, S.TABLA, [0.34, 0.35, 0.36], {jos: 1});
    }
    // Ușă metalică simplă pe fața spre curte (L24[3])
    L24[3].cut(z, 2.4, 1.05, 0.04, 0.52, 1.05, 0.04, V, [0.26, 0.28, 0.30]);
    z.plan([[[R24[0], R24[2]], [R24[1], R24[2]], [R24[1], R24[3]], [R24[0], R24[3]]].map(p => M(...p)).reverse()], 2.94, B, [0.44, 0.43, 0.41]);

    // 3. Blocul 1326 — fața spre 1 Mai (face 6: [-8.35, 21.89] -> [-9.04, -7.62], normală spre +u)
    const K1326 = latura(M(-8.35, 21.8), M(-9.04, -7.6));
    // Intrare bloc cu ușă maro, copertină de beton și trepte (poza_8810)
    intrareBloc(z, det, K1326, 22.2, {caramida: false, latUsa: 1.68});

    // Intrare comercială la colțul cu Dunării (face 7: [-9.04, -7.62] -> [-8.21, -19.04], poza_8809)
    const K1326c = latura(M(-9.04, -7.62), M(-8.21, -19.04));
    const uC6 = 5.4;
    K1326c.cut(z, uC6, 1.48, 0.04, 1.9, 1.48, 0.04, T, [0.80, 0.79, 0.76]);
    K1326c.cut(z, uC6, 1.38, 0.08, 1.45, 1.15, 0.035, V, [0.09, 0.11, 0.13]);
    for (const u of [uC6 - 1.45, uC6 - 0.15, uC6 + 0.55, uC6 + 1.45]) {
      K1326c.cut(z, u, 1.38, 0.11, 0.045, 1.18, 0.03, V, ALB_MET);
    }
    K1326c.cut(z, uC6, 2.55, 0.11, 1.5, 0.04, 0.03, V, ALB_MET);
    K1326c.cut(z, uC6, 2.75, 0.55, 1.95, 0.09, 0.58, B, CREM_COP, {jos: 1});
    K1326c.cut(z, uC6, 0.14, 0.58, 1.8, 0.14, 0.58, B, [0.64, 0.62, 0.59]);
    K1326c.cut(z, uC6, 0.07, 1.28, 1.72, 0.07, 0.22, B, [0.58, 0.56, 0.53]);

    // 4. Anexa joasă gri-albastră (ardezie #7a8a98) din curte între 1326 și 1327 (poza_8813)
    const R26 = [-24.4, -19.7, -3.5, 5.5];
    const L26 = lat(M, R26);
    const G26 = [
      [[1.5, 2.7, 1.1, 2.1, {c: PVC_ALB, canat: 2, ad: 0.16}]], // latura -v (spre NW)
      [
        [1.1, 2.1, 0.1, 2.1, {c: '#3c434a', canat: 1, ad: 0.16}], // ușă mică metalică
        [4.6, 5.9, 1.1, 2.15, {c: PVC_ALB, canat: 2, ad: 0.16}]  // fereastră PVC albă
      ],
      [[1.4, 2.5, 1.1, 2.1, {c: PVC_ALB, canat: 1, ad: 0.16}]],
      []
    ];
    for (let i = 0; i < 4; i++) {
      const K = L26[i];
      zidGol(z, K, 0, 3.2, T, ANEXA_ALB, G26[i]);
      for (const g of G26[i]) geam(z, det, K, g, ANEXA_ALB);
      K.cut(z, K.w / 2, 0.22, 0.02, K.w / 2 + 0.02, 0.22, 0.03, B, [0.38, 0.40, 0.42]);
      K.cut(z, K.w / 2, 3.22, 0.08, K.w / 2 + 0.08, 0.07, 0.12, S.TABLA, [0.28, 0.30, 0.33], {jos: 1});
    }
    // Treaptă mică și unitate AC pe anexa gri-albastră
    L26[1].cut(z, 1.6, 0.08, 0.35, 0.65, 0.08, 0.35, B, [0.58, 0.58, 0.56]);
    L26[1].cut(z, 3.4, 2.35, 0.18, 0.36, 0.25, 0.16, V, [0.78, 0.79, 0.78]);
    z.plan([[[R26[0], R26[2]], [R26[1], R26[2]], [R26[1], R26[3]], [R26[0], R26[3]]].map(p => M(...p)).reverse()], 3.25, B, [0.38, 0.40, 0.42]);
  }
};

export const maiBlocuri = [bloc1Mai];
