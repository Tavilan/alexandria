// Iteratia 3 — Strada Libertatii NV (x = -1239 .. -400), refacuta dupa fotografii:
// 1. lv1 (x=-1215, z=-1078, az=94): cladirea alba lunga cu benzi de geamuri (b3863) si pavilionul gri cu terasa vitrata (b3862)
// 2. lv2 (x=-1052, z=-1058.5, az=132): blocurile P+4 piersica/bej (b3329, b3332) si casele cu gard de lemn/fier de peste drum (b3886, b3887, b3889, b3890)
// 3. lv3 (x=-844.9, z=-875.6, az=132): vila crem P+1 cu soclu de piatra (b3229) si casele parter gri/bej cu garduri de metal (b3233, b3239, b3240, b3231, b3232)
// 4. lv4 (x=-505, z=-572.5, az=132): casa alba de colt cu acoperis de tigla rosie (b6393), blocul crem din spate (b6389) si gardul lung gri-masliniu cu pomi varuiti (NE)
import {S} from '../materiale.js';

const T = S.TENCUIALA;
const V = S.VOPSEA;
const B = S.BETON;

const dr = (a, b, e, f) => [[a, e], [b, e], [b, f], [a, f]];
const sir = (n, f) => [...Array(n)].map((_, i) => f(i));

// Fereastra rapida: [u0, u1, y0, y1, {c, canat, ...}]
const fer = (u0, u1, y0, y1, c = '#2b2e31', canat, extra = {}) => [
  u0, u1, y0, y1,
  {c, canat: canat ?? (u1 - u0 > 2.4 ? 4 : u1 - u0 > 1.7 ? 3 : u1 - u0 > 0.9 ? 2 : 1), ...extra},
];

// Usa simpla
const usa = (u0, u1, y0, y1, c = '#5a3a2c', canat = 1, geam = 0.45) => [
  u0, u1, y0, y1,
  {c, canat, geam, ad: 0.14},
  'u',
];

// Coloana de ferestre pe k etaje
const colF = (n, yBase, pas, u0, u1, h = 1.32, c = '#2b2e31', canat) =>
  sir(n, k => fer(u0, u1, yBase + k * pas, yBase + k * pas + h, c, canat));

// Helper pentru gard cu stalpi de beton si panouri verticale de metal in anume()
function gardMetal(z, det, K, hex, s0, s1, d, pas, h, cStalp, cPanou, cSoclu, cuVars) {
  const n = Math.max(1, Math.round((s1 - s0) / pas));
  const l = (s1 - s0) / n;
  const ang = K.ang(0);
  const put = (q, s, y, dd, hs, hy, hd, M, col) => {
    const p = K.la(s, dd);
    q.cutie(p[0], y, p[1], ang, hs, hy, hd, M, hex(col));
  };
  for (let i = 0; i <= n; i++) {
    const s = s0 + i * l;
    put(z, s, h / 2 + 0.08, d, 0.14, h / 2 + 0.08, 0.14, T, cStalp);
    put(z, s, h + 0.19, d, 0.17, 0.04, 0.17, B, cStalp);
    if (i === n) break;
    const sm = s + l / 2;
    const hSoc = 0.36;
    put(z, sm, hSoc / 2, d, l / 2 - 0.12, hSoc / 2, 0.1, B, cSoclu);
    // traverse orizontale
    put(det, sm, hSoc + 0.18, d, l / 2 - 0.12, 0.025, 0.03, V, cPanou);
    put(det, sm, h - 0.08, d, l / 2 - 0.12, 0.025, 0.03, V, cPanou);
    // sipci verticale
    const nr = Math.max(4, Math.floor((l - 0.3) / 0.19));
    for (let j = 0; j < nr; j++) {
      const su = s + 0.2 + (j + 0.5) * (l - 0.4) / nr;
      put(det, su, (hSoc + h) / 2, d, 0.022, (h - hSoc) / 2 - 0.02, 0.015, V, cPanou);
    }
    if (cuVars) {
      put(z, sm, hSoc + 0.02, d, l / 2 - 0.1, 0.025, 0.12, B, cSoclu);
    }
  }
}

// Poarta metalica dubla cu stalpi grosi
function poarta(z, det, K, hex, s0, s1, d, h, cStalp, cFier) {
  const ang = K.ang(0);
  const put = (q, s, y, dd, hs, hy, hd, M, col) => {
    const p = K.la(s, dd);
    q.cutie(p[0], y, p[1], ang, hs, hy, hd, M, hex(col));
  };
  for (const s of [s0, s1]) {
    put(z, s, h / 2 + 0.1, d, 0.2, h / 2 + 0.1, 0.2, T, cStalp);
    put(z, s, h + 0.23, d, 0.24, 0.05, 0.24, B, cStalp);
  }
  const w = s1 - s0;
  const sm = (s0 + s1) / 2;
  put(z, sm, h / 2, d, w / 2 - 0.18, h / 2 - 0.05, 0.03, V, cFier);
  put(det, sm, h / 2, d + 0.035, 0.025, h / 2 - 0.04, 0.02, V, '#1b1d1f');
  put(det, sm, h + 0.01, d, w / 2 - 0.18, 0.03, 0.04, V, '#1b1d1f');
}

// =========================================================================
// 1. lv1 — Strada Libertatii Vest (poza_0727.jpg)
// o=[-1215, -1078], az=94° (spre est).
// Drumul e1155/e1156 la d=0; aleea e1162 la d=-16..-17; aleea e1147 la s=50.3.
// Stanga (d<0, nord): cladirea alba lunga cu 5 etaje si benzi de geamuri (b3863)
// Dreapta (d>0, sud): pavilionul comercial gri cu terasa vitrata si AC-uri (b3862)
// =========================================================================
const lv1 = {
  id: 'libertatii_vest_1',
  o: [-1215, -1078],
  az: 94,
  faraFise: 1,
  inloc: [3862, 3863, 3865],
  goleste: [
    dr(-59, 30, -50, -9.5),   // cladirea alba + curte + gard (evita strada e1155 la d=0)
    dr(-22, 6, 9.5, 34),      // pavilionul gri + parcare sud
    dr(41, 49.5, -16, -7.8),  // anexa mica est (b3865), evitand aleea e1147 la s=50.3
  ],
  sol: [
    {m: 'pamant', h: 0.12, c: '#a8966e', p: dr(-58, 30, -14.5, -7.8)},
    {m: 'beton', h: 0.12, c: '#b8b5ad', p: dr(-22, 6, 9.6, 12.6)},
    {m: 'asfalt_vechi', h: 0.08, c: '#7a7874', p: dr(-22, 6, 7.0, 9.8)},
  ],
  cladiri: [
    // Cladirea alba / crem cu 6 niveluri si benzi orizontale de geam (b3863)
    {
      id: 'lv1_spital',
      R: [-56, 25, -47, -24],
      H: 20.5,
      per: ['ten', '#e6e2d5'],
      soclu: [1.4, '#8b887e', 'bet'],
      acop: [{t: 'terasa', atic: 0.7, am: 'ten', ac: '#d8d4c6'}],
      lat: {
        // fatada de vest (s=-56)
        0: {
          goluri: [
            ...sir(5, k => fer(2, 21, 3.0 + k * 3.3, 4.7 + k * 3.3, '#2d3236', 8)),
          ],
        },
        // fatada principala spre Strada Libertatii (d=-24, latura 1: (-56,-24) -> (25,-24))
        1: {
          goluri: [
            ...sir(5, k => fer(2.5, 78.5, 3.0 + k * 3.3, 4.65 + k * 3.3, '#283036', 24)),
            usa(38, 43, 0.05, 2.8, '#363b3e', 3, 0.8),
          ],
          cutii: [
            // stalpi verticali intre tronsoanele ferestrelor
            ...sir(8, i => [10 + i * 9, 10.2, 0.14, 0.25, 10.2, 0.16, 'ten', '#eae6d9']),
            // cornisa superioara
            [40.5, 19.8, 0.18, 40.5, 0.28, 0.22, 'ten', '#dcd8cb'],
            [40.5, 2.6, 0.12, 40.5, 0.2, 0.14, 'ten', '#dcd8cb'],
          ],
        },
        // fatada de est (s=25)
        2: {
          goluri: [
            ...sir(5, k => fer(2, 21, 3.0 + k * 3.3, 4.7 + k * 3.3, '#2d3236', 8)),
          ],
        },
        // fatada de nord (spate)
        3: {
          goluri: [
            ...sir(5, k => fer(4, 77, 3.0 + k * 3.3, 4.65 + k * 3.3, '#2d3236', 18)),
          ],
        },
      },
    },
    // Pavilionul comercial gri cu terasa vitrata (b3862)
    {
      id: 'lv1_cafe',
      R: [-17.8, 2.4, 11.4, 24.6],
      H: 3.4,
      per: ['ten', '#5c5e61'],
      soclu: [0.3, '#3c3e40', 'bet'],
      acop: [{t: 'terasa', atic: 0.45, am: 'vop', ac: '#3e4144'}],
      lat: {
        // fatada de vest (spre masina albastra din poza)
        0: {
          goluri: [
            fer(2.2, 11.0, 0.85, 2.7, '#1f2326', 4, {vit: 1}),
          ],
        },
        // latura din spate (d=24.6)
        1: {
          goluri: [
            fer(2, 10, 1.1, 2.5, '#25292d', 4),
            usa(14, 16, 0.05, 2.3, '#2d3135', 1, 0.3),
          ],
        },
        // fatada de est (spre camera)
        2: {
          goluri: [
            fer(1.2, 12.0, 0.7, 2.7, '#1f2326', 5, {vit: 1}),
          ],
        },
        // fatada spre Strada Libertatii (d=11.4)
        3: {
          goluri: [
            fer(0.9, 6.2, 0.75, 2.65, '#1d2226', 3, {vit: 1}),
            usa(6.7, 8.6, 0.05, 2.65, '#262b2f', 2, 0.78),
            fer(9.1, 14.2, 0.75, 2.65, '#1d2226', 3, {vit: 1}),
            fer(15.2, 19.1, 0.75, 2.65, '#1d2226', 2, {vit: 1}),
          ],
          cutii: [
            // copertina / bandou metalic negru peste terasa
            [10.1, 3.05, 0.55, 10.1, 0.14, 0.6, 'vop', '#25282c'],
            // stalpi subtiri negri ai terasei
            [0.6, 1.5, 1.05, 0.06, 1.5, 0.06, 'vop', '#222528'],
            [6.4, 1.5, 1.05, 0.06, 1.5, 0.06, 'vop', '#222528'],
            [14.7, 1.5, 1.05, 0.06, 1.5, 0.06, 'vop', '#222528'],
            [19.6, 1.5, 1.05, 0.06, 1.5, 0.06, 'vop', '#222528'],
          ],
        },
      },
    },
    // Corp anex cu acoperis in doua ape brun in spatele pavilionului gri
    {
      id: 'lv1_anexa_s',
      R: [-15.2, -3.5, 24.6, 31.4],
      H: 3.7,
      per: ['ten', '#6f6c68'],
      acop: [{t: '4', mat: 'tab', c: '#6e3d34', h: 1.9, ov: 0.4, pazie: '#4d2b24'}],
      lat: {
        1: {goluri: [fer(2, 5, 1.2, 2.4, '#2a2e30', 2)]},
        3: {fara: 1},
      },
    },
    // Anexa mica de pe coltul nord-est (b3865)
    {
      id: 'lv1_chiosc_e',
      R: [41.8, 46.6, -13.2, -7.8],
      H: 2.9,
      per: ['ten', '#d9d6cc'],
      soclu: [0.3, '#8a867e', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#5d5f62', h: 1.1, ov: 0.35}],
      lat: {
        1: {goluri: [usa(1.2, 2.3, 0.05, 2.2, '#4a3c34', 1, 0.4), fer(3.1, 4.6, 1.1, 2.2, '#e2e5e6', 2)]},
      },
    },
  ],
  garduri: [
    // gard plasa jos spre strada in fata peluzei
    {p: [[-54, -9.2], [28, -9.2]], h: 1.2, t: 'mesh', c: '#7a7e7b'},
  ],
  pomi: [
    [3, -46, -13.0, 125],
    [14, -34, -12.8, 118],
    [3, -18, -12.4, 134],
    [12, -2, -13.2, 110],
    [3, 14, -12.8, 128],
    [14, 28, -12.5, 112],
    [15, 34, -11.5, 102],
  ],
  obiecte: [
    // masini parcate strict in afara carosabilului (d=0, latime 3.6m)
    ['sedan', -18.5, -7.2, 2, 1, 0.02, '#e9ecee'],
    ['hatch', -10.5, -7.2, 4, 1, 0.02, '#f0f2f2'],
    ['sedan', 2.0, -7.2, 0, 1, 0.02, '#c8ccd0'],
    ['hatch', 10.5, -7.2, 2, 1, 0.02, '#b3282a'],
    ['suv', -14.2, 7.6, 180, 1, 0.02, '#e6e8ea'],
    ['furgon', -8.0, 7.8, 180, 1, 0.02, '#eceeee'],
    ['logan', -2.0, 7.6, 180, 1, 0.02, '#a9adb2'],
    ['suvm', 4.5, 8.2, 110, 1, 0.02, '#24416e'],
    ['break_', 9.5, 8.6, 105, 1, 0.02, '#26292e'],
    ['sedan', 14.5, 8.8, 105, 1, 0.02, '#b8a992'],
    // detalii pe trotuar
    ['cos', -15.5, 10.4, 0, 1, 0.12],
    ['pubela', 3.4, 12.2, 0, 1, 0.12],
    ['stalp_b', -28, -8.5, 0, 1, 0.02],
    ['stalp_b', 18, -8.5, 0, 1, 0.02],
  ],
  anume({z, det, K, hex}) {
    // Gard negru de fier forjat cu soclu in jurul cladirii albe (d=-20.5)
    gardMetal(z, det, K, hex, -56, 26, -20.5, 2.8, 1.9, '#6a6860', '#202224', '#7a766e', false);
    // Unitati AC pe acoperisul pavilionului gri (b3862)
    const ang = K.ang(0);
    for (let i = 0; i < 4; i++) {
      const p = K.la(-13 + i * 4.2, 13.0);
      det.cutie(p[0], 3.85, p[1], ang, 0.42, 0.32, 0.22, V, hex('#d9dcde'));
      det.cutie(p[0], 3.85, p[1] - 0.23, ang, 0.24, 0.22, 0.015, V, hex('#2e3236'));
    }
    // Unitate AC pe peretele estic al pavilionului
    const pa = K.la(-17.95, 16.5);
    det.cutie(pa[0], 2.2, pa[1], ang, 0.18, 0.32, 0.42, V, hex('#e2e4e6'));
  },
};

// =========================================================================
// 2. lv2 — Curba Libertatii cu blocuri P+4 si case (poza_3358.jpg)
// o=[-1052, -1058.5], az=132° (spre sud-est).
// e1126 intra pe (-24.7, 10.0) -> (-8.8, 2.4) -> (1.7, -0.4) -> (12.1, -1.6) -> (41.4, -1.6).
// Dreapta (d>0, SW): blocuri P+4 piersica/bej (b3332, b3329) cu balcoane si panou portocaliu-rosu
// Stanga (d<0, NE): case parter/P+1 (b3886, b3887, b3889, b3890) cu acoperisuri de tigla
// =========================================================================
const lv2 = {
  id: 'libertatii_vest_2',
  o: [-1052, -1058.5],
  az: 132,
  faraFise: 1,
  inloc: [3329, 3332, 3886, 3887, 3889, 3890],
  goleste: [
    dr(-14, 34, 11.8, 38),    // blocurile SW
    dr(-15, 36, -34, -8.5),   // casele NE
  ],
  sol: [
    {m: 'beton', h: 0.12, c: '#c4c0b6', p: dr(-13, 33, 10.2, 13.0)},
    {m: 'pamant', h: 0.1, c: '#8d916e', p: dr(-14, 35, -10.2, -7.8)},
  ],
  cladiri: [
    // Bloc P+4 piersica/bej (b3332)
    {
      id: 'lv2_bloc1',
      R: [-11.5, 9.8, 21.4, 35.6],
      H: 15.2,
      per: ['ten', '#d5baa0'],
      soclu: [1.1, '#8c8378', 'bet'],
      acop: [{t: 'terasa', atic: 0.4, am: 'ten', ac: '#c4a98f'}],
      lat: {
        // fatada NW
        0: {
          goluri: [
            ...colF(5, 1.8, 2.78, 2.2, 3.8, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 6.2, 7.8, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 10.2, 11.8, 1.32, '#e2e5e5', 2),
          ],
        },
        // fatada spate
        1: {
          goluri: [
            ...colF(5, 1.8, 2.78, 3.0, 4.8, 1.32, '#cfd3d4', 2),
            ...colF(5, 1.8, 2.78, 9.5, 11.3, 1.32, '#cfd3d4', 2),
            ...colF(5, 1.8, 2.78, 16.0, 17.8, 1.32, '#cfd3d4', 2),
          ],
        },
        // fatada SE
        2: {
          goluri: [
            ...colF(5, 1.8, 2.78, 2.6, 4.4, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 8.6, 10.4, 1.32, '#e2e5e5', 2),
          ],
        },
        // fatada spre Strada Libertatii (d=21.4)
        3: {
          goluri: [
            ...colF(5, 1.8, 2.78, 2.0, 3.9, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 6.0, 8.2, 1.32, '#e2e5e5', 3),
            ...colF(5, 1.8, 2.78, 10.5, 12.1, 1.32, '#3a3430', 2),
            ...colF(5, 1.8, 2.78, 14.0, 16.1, 1.32, '#e2e5e5', 3),
            ...colF(5, 1.8, 2.78, 17.6, 19.4, 1.32, '#e2e5e5', 2),
          ],
          cutii: [
            // balcoane inchise albe de pe fatada
            ...sir(4, k => [18.5, 4.8 + k * 2.78, 0.55, 1.8, 1.3, 0.6, 'ten', '#dcdbd5']),
            ...sir(4, k => [7.1, 4.8 + k * 2.78, 0.5, 1.5, 1.3, 0.55, 'ten', '#cbb096']),
          ],
        },
      },
    },
    // Bloc P+4 crem/portocaliu-rosu (b3329)
    {
      id: 'lv2_bloc2',
      R: [11.6, 32.0, 13.0, 28.6],
      H: 15.2,
      per: ['ten', '#d8d4c8'],
      soclu: [1.1, '#8c8378', 'bet'],
      acop: [{t: 'terasa', atic: 0.4, am: 'ten', ac: '#bdb9ad'}],
      lat: {
        0: {
          goluri: [
            ...colF(5, 1.8, 2.78, 2.2, 4.0, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 7.6, 9.6, 1.32, '#e2e5e5', 3),
            ...colF(5, 1.8, 2.78, 11.4, 13.0, 1.32, '#e2e5e5', 2),
          ],
        },
        1: {
          goluri: [
            ...colF(5, 1.8, 2.78, 3.0, 4.8, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 10.0, 11.8, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 16.2, 18.0, 1.32, '#e2e5e5', 2),
          ],
        },
        2: {
          goluri: [
            ...colF(5, 1.8, 2.78, 3.0, 5.0, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 9.2, 11.2, 1.32, '#e2e5e5', 2),
          ],
        },
        3: {
          goluri: [
            ...colF(5, 1.8, 2.78, 1.8, 3.6, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 5.8, 7.9, 1.32, '#e2e5e5', 3),
            ...colF(5, 1.8, 2.78, 11.2, 13.1, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.78, 15.6, 17.6, 1.32, '#e2e5e5', 3),
          ],
          cutii: [
            // banda portocaliu-rosie vizibila in poza_3358.jpg
            [9.5, 4.4, 0.08, 2.2, 1.35, 0.08, 'ten', '#c45a3d'],
            [9.5, 7.2, 0.08, 2.2, 1.35, 0.08, 'ten', '#e0ded6'],
            // balcoane inchise
            ...sir(4, k => [16.6, 4.8 + k * 2.78, 0.55, 1.8, 1.3, 0.6, 'ten', '#dcdbd5']),
          ],
        },
      },
    },
    // Casa crem P+1 cu acoperis rosu (b3886)
    {
      id: 'lv2_casa1',
      R: [-13.6, -6.4, -29.0, -10.4],
      H: 5.8,
      per: ['ten', '#dfd6b8'],
      soclu: [0.55, '#9d8f78', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#9e4436', h: 2.2, ov: 0.5, pazie: '#5a3228'}],
      lat: {
        1: {
          goluri: [
            fer(1.4, 3.0, 1.1, 2.4, '#e2e5e5', 2),
            fer(4.4, 6.0, 1.1, 2.4, '#e2e5e5', 2),
            fer(1.4, 3.0, 3.7, 5.0, '#e2e5e5', 2),
            fer(4.4, 6.0, 3.7, 5.0, '#e2e5e5', 2),
          ],
        },
      },
    },
    // Casa parter mica cu acoperis de tigla in patru ape (b3887)
    {
      id: 'lv2_casa2',
      R: [-3.0, 5.2, -23.0, -10.6],
      H: 3.3,
      per: ['ten', '#d9ceb0'],
      soclu: [0.45, '#8a7e6e', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#8a523c', h: 1.7, ov: 0.45, pazie: '#4a3228'}],
      lat: {
        1: {
          goluri: [
            fer(1.2, 2.6, 1.1, 2.3, '#5a3c2e', 2),
            usa(3.4, 4.5, 0.05, 2.25, '#5a3c2e', 1, 0.35),
            fer(5.3, 6.7, 1.1, 2.3, '#5a3c2e', 2),
          ],
        },
      },
    },
    // Cladire/magazin cu timpan caramiziu si banda albastra jos (b3889)
    {
      id: 'lv2_magazin',
      R: [12.8, 24.8, -22.8, -10.2],
      H: 4.9,
      per: ['ten', '#e2dfd8'],
      soclu: [1.3, '#3b5a7a', 'ten'],
      acop: [{t: '2', ax: 'd', mat: 'tab', c: '#7a3c36', h: 2.6, ov: 0.5, timpan: '#8d443c', pazie: '#4a2824'}],
      lat: {
        0: {
          goluri: [
            usa(1.8, 3.0, 0.05, 2.3, '#e2e5e5', 1, 0.7),
            fer(4.0, 6.8, 0.9, 2.3, '#e2e5e5', 3, {vit: 1}),
            fer(8.2, 10.6, 0.9, 2.3, '#e2e5e5', 2, {vit: 1}),
          ],
        },
        1: {
          goluri: [
            fer(1.5, 4.0, 0.9, 2.3, '#e2e5e5', 3, {vit: 1}),
            usa(5.0, 6.5, 0.05, 2.3, '#e2e5e5', 2, 0.75),
            fer(7.5, 10.4, 0.9, 2.3, '#e2e5e5', 3, {vit: 1}),
          ],
          cutii: [
            [6.0, 2.75, 0.55, 6.0, 0.09, 0.6, 'vop', '#3b5a7a'],
          ],
        },
      },
    },
    // Casa mica de la est (b3890)
    {
      id: 'lv2_casa3',
      R: [28.0, 34.6, -24.0, -10.4],
      H: 3.3,
      per: ['ten', '#d5cfbf'],
      soclu: [0.4, '#837d72', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#5c4e46', h: 1.6, ov: 0.4}],
      lat: {
        1: {goluri: [fer(1.2, 2.8, 1.0, 2.2, '#e2e5e5', 2), usa(3.8, 4.9, 0.05, 2.2, '#5a3a2a', 1)]},
      },
    },
  ],
  garduri: [
    // gard de lemn inchis in fata casei b3887
    {p: [[-4, -8.8], [12.4, -8.8]], h: 1.6, t: 'scanduri', c: '#56392d', sem: 9},
  ],
  pomi: [
    [3, 10.8, 13.8, 130],
    [12, 13.6, 11.4, 108],
    [15, 7.6, 11.0, 96],
    [0, -9.8, 14.2, 104],
    [14, 10.2, -10.5, 112],
    [12, 26.2, -9.6, 102],
  ],
  obiecte: [
    // masini parcate strict in afara drumului curb (e1126 la d≈0..-1.6)
    ['suv', -10.2, 11.8, 118, 1, 0.02, '#f0f2f2'],
    ['sedan', 2.0, 11.2, 92, 1, 0.02, '#62676b'],
    ['hatch', 17.5, 10.8, 90, 1, 0.02, '#9ea3a8'],
    ['sedan', 27.0, 10.8, 90, 1, 0.02, '#3d4248'],
    ['hatch', 10.5, -7.8, 180, 1, 0.02, '#7d858c'],
    ['furgon', 22.8, -7.4, 180, 1, 0.02, '#eceeee'],
    ['logan', 19.0, -7.4, 180, 1, 0.02, '#b32a2c'],
    ['tufis', 14.2, 12.2, 20, 0.9, 0.12],
    ['tufis', 18.0, 12.2, 65, 0.85, 0.12],
    ['tufis_alb', 21.5, 12.2, 110, 0.8, 0.12],
    ['pubela', 8.8, -8.2, 0, 1, 0.12],
    ['stalp_b', 25.4, -7.8, 0, 1, 0.02],
  ],
  anume({z, det, K, hex}) {
    // Poarta de fier maro in fata b3886
    poarta(z, det, K, hex, -13.6, -9.2, -8.8, 1.85, '#c9b998', '#523228');
    // Gard scund verde/metalic in jurul blocului piersica
    gardMetal(z, det, K, hex, -10.5, 8.8, 18.8, 3.0, 1.0, '#b5aa98', '#4f5a52', '#8f8a80', false);
  },
};

// =========================================================================
// 3. lv3 — Zona vile si case (poza_1034.jpg)
// o=[-844.9, -875.6], az=132° (spre sud-est).
// e1244/e1243 drept la d=0.0..0.7; aleea e1245 la s=0.0..0.7 spre d>0 (lasam spatiu s=-4..5).
// Cand privesti spre NV (poza_1034.jpg):
//   Stanga (d>0, SW): vila crem P+1 cu soclu de piatra (b3229), case P+1 (b3228, b3227, b3301)
//   Dreapta (d<0, NE): casa gri-alba parter cu acoperis tabla (b3233), case parter (b3239, b3240, b3232, b3231)
// =========================================================================
const lv3 = {
  id: 'libertatii_vest_3',
  o: [-844.9, -875.6],
  az: 132,
  faraFise: 1,
  inloc: [3227, 3228, 3229, 3231, 3232, 3233, 3239, 3240, 3301],
  goleste: [
    dr(-32, -4.2, 9.2, 39),   // SW vest de aleea e1245
    dr(5.5, 25.5, 9.2, 32),   // SW est de aleea e1245
    dr(-31, 34, -36, -8.2),   // NE
  ],
  sol: [
    {m: 'beton', h: 0.12, c: '#c6c3bb', p: dr(-31, -4.2, 8.2, 10.6)},
    {m: 'beton', h: 0.12, c: '#c6c3bb', p: dr(5.5, 25, 8.2, 10.6)},
    {m: 'beton', h: 0.12, c: '#c6c3bb', p: dr(-30, 33, -10.4, -7.8)},
  ],
  cladiri: [
    // Vila crem P+1 cu soclu gri de piatra si logie la etaj (b3229)
    {
      id: 'lv3_vila',
      R: [-10.8, -4.0, 10.8, 25.4],
      H: 6.4,
      per: ['ten', '#dfd2b2'],
      soclu: [0.85, '#6e6c6a', 'pia'],
      acop: [{t: '4', mat: 'tig', c: '#7a523e', h: 2.4, ov: 0.55, pazie: '#4a3228'}],
      lat: {
        0: {
          goluri: [
            fer(2.4, 4.4, 1.3, 2.7, '#342c26', 2),
            fer(8.2, 10.2, 1.3, 2.7, '#342c26', 2),
            fer(2.4, 4.4, 4.1, 5.5, '#342c26', 2),
            fer(8.2, 10.2, 4.1, 5.5, '#342c26', 2),
          ],
        },
        // fatada spre Strada Libertatii (d=10.8)
        3: {
          goluri: [
            fer(1.2, 3.0, 1.2, 2.8, '#282522', 2),
            usa(3.8, 5.4, 0.05, 2.7, '#4a3428', 2, 0.55),
            fer(1.2, 3.0, 3.8, 5.6, '#282522', 2),
            usa(3.8, 5.4, 3.55, 5.65, '#342822', 2, 0.65),
          ],
          cutii: [
            // coloane si placa de balcon in fata logiei
            [3.4, 3.45, 0.55, 3.2, 0.14, 0.6, 'ten', '#eae0c4'],
            [0.6, 1.7, 0.95, 0.18, 1.7, 0.18, 'ten', '#eae0c4'],
            [6.2, 1.7, 0.95, 0.18, 1.7, 0.18, 'ten', '#eae0c4'],
            [0.6, 4.9, 0.95, 0.18, 1.5, 0.18, 'ten', '#eae0c4'],
            [6.2, 4.9, 0.95, 0.18, 1.5, 0.18, 'ten', '#eae0c4'],
          ],
        },
      },
    },
    // Case P+1 SW (b3228, b3227, b3301)
    {
      id: 'lv3_sw1',
      R: [9.8, 15.6, 11.2, 24.8],
      H: 6.0,
      per: ['ten', '#d6c8ac'],
      soclu: [0.55, '#867e72', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#864e3a', h: 2.0, ov: 0.45}],
      lat: {
        3: {goluri: [fer(1.2, 2.7, 1.2, 2.5, '#e2e5e5', 2), fer(3.4, 4.9, 1.2, 2.5, '#e2e5e5', 2), fer(1.2, 2.7, 3.9, 5.2, '#e2e5e5', 2), fer(3.4, 4.9, 3.9, 5.2, '#e2e5e5', 2)]},
      },
    },
    {
      id: 'lv3_sw2',
      R: [18.0, 23.8, 11.4, 28.0],
      H: 5.9,
      per: ['ten', '#cfc8ba'],
      soclu: [0.5, '#7e786e', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#5c4c44', h: 1.9, ov: 0.45}],
      lat: {
        3: {goluri: [fer(1.3, 2.8, 1.2, 2.5, '#4e3c30', 2), fer(3.5, 5.0, 3.9, 5.2, '#4e3c30', 2)]},
      },
    },
    {
      id: 'lv3_sw3',
      R: [-29.6, -22.2, 11.6, 30.0],
      H: 5.8,
      per: ['ten', '#d8ba8a'],
      soclu: [0.6, '#8f7d64', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#8c4434', h: 2.1, ov: 0.5}],
      lat: {
        3: {goluri: [fer(1.5, 3.1, 1.2, 2.6, '#e2e5e5', 2), fer(4.4, 6.0, 1.2, 2.6, '#e2e5e5', 2), fer(1.5, 3.1, 3.8, 5.1, '#e2e5e5', 2), fer(4.4, 6.0, 3.8, 5.1, '#e2e5e5', 2)]},
      },
    },
    // Casa gri-alba parter din dreapta pozei (b3233)
    {
      id: 'lv3_ne_gri',
      R: [0.2, 8.2, -29.0, -10.2],
      H: 3.4,
      per: ['ten', '#c8cac6'],
      soclu: [0.45, '#7f817d', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#a2a6a8', h: 1.5, ov: 0.45, pazie: '#6d7072'}],
      lat: {
        1: {
          goluri: [
            fer(1.2, 2.6, 1.1, 2.4, '#e4e6e6', 2),
            usa(3.4, 4.6, 0.05, 2.3, '#52565a', 1, 0.4),
            fer(5.3, 6.8, 1.1, 2.4, '#e4e6e6', 2),
          ],
        },
      },
    },
    // Casele vecine NE (b3239, b3240, b3232, b3231)
    {
      id: 'lv3_ne1',
      R: [13.8, 22.2, -28.0, -11.0],
      H: 3.3,
      per: ['ten', '#d9d4c4'],
      soclu: [0.4, '#888276', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#7a4838', h: 1.7, ov: 0.4}],
      lat: {
        1: {goluri: [fer(1.5, 3.0, 1.1, 2.3, '#523c30', 2), fer(5.2, 6.7, 1.1, 2.3, '#523c30', 2)]},
      },
    },
    {
      id: 'lv3_ne2',
      R: [24.6, 32.6, -27.5, -10.2],
      H: 3.4,
      per: ['ten', '#e0dac8'],
      soclu: [0.4, '#8a8478', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#6e5246', h: 1.6, ov: 0.4}],
      lat: {
        1: {goluri: [fer(1.4, 3.0, 1.1, 2.4, '#e2e5e5', 2), usa(3.8, 4.9, 0.05, 2.3, '#5a3a2c', 1)]},
      },
    },
    {
      id: 'lv3_ne3',
      R: [-19.8, -12.8, -30.0, -12.8],
      H: 3.3,
      per: ['ten', '#cbbd9c'],
      soclu: [0.45, '#7a7062', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#864a38', h: 1.6, ov: 0.4}],
      lat: {
        1: {goluri: [fer(1.4, 2.9, 1.1, 2.3, '#e2e5e5', 2), fer(4.2, 5.7, 1.1, 2.3, '#e2e5e5', 2)]},
      },
    },
    {
      id: 'lv3_ne4',
      R: [-28.8, -21.8, -32.0, -13.0],
      H: 3.4,
      per: ['ten', '#d5d2c8'],
      soclu: [0.4, '#827e76', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#5a504a', h: 1.5, ov: 0.4}],
      lat: {
        1: {goluri: [fer(1.4, 2.9, 1.1, 2.3, '#e2e5e5', 2), fer(4.1, 5.6, 1.1, 2.3, '#e2e5e5', 2)]},
      },
    },
  ],
  garduri: [],
  pomi: [
    [3, -15.5, 9.2, 124],
    [14, 7.2, 9.2, 118],
    [4, 24.5, 9.4, 102],
    [12, -10.8, -9.2, 126],
    [15, 11.4, -9.4, 104],
    [3, 23.0, -9.0, 118],
    [14, -22.5, -9.2, 112],
  ],
  obiecte: [
    // masini parcate strict in afara carosabilului (d=0) si aleei e1245 (s=0)
    ['break_', -13.0, 7.0, 0, 1, 0.02, '#1c1f24'],
    ['logan', -18.5, -6.8, 180, 1, 0.02, '#a9adb2'],
    ['sedan', 14.5, -6.8, 180, 1, 0.02, '#244a9e'],
    ['hatch', 20.5, 6.8, 0, 1, 0.02, '#e2e5e6'],
    ['tufis', -14.2, -8.8, 15, 0.85, 0.12],
    ['tufis', 9.2, -8.8, 55, 0.8, 0.12],
    ['banca', 2.6, -8.0, 180, 1, 0.12],
    ['stalp_b', -25.0, -8.0, 0, 1, 0.02],
    ['stalp_b', 18.0, 8.0, 0, 1, 0.02],
  ],
  anume({z, det, K, hex}) {
    // Gardurile cu stalpi de beton si metal ale vilei si caselor SW (lasand liber s=-4..5 pentru aleea e1245)
    gardMetal(z, det, K, hex, -30.5, -11.2, 8.8, 2.6, 1.7, '#bdb8ac', '#232629', '#8a867e', false);
    poarta(z, det, K, hex, -11.0, -7.0, 8.8, 1.8, '#bdb8ac', '#232629');
    gardMetal(z, det, K, hex, 6.0, 24.5, 8.8, 2.6, 1.65, '#c2beb4', '#383b3f', '#8e8a82', false);
    // Garduri NE (stanga-dreapta portii gri)
    gardMetal(z, det, K, hex, -29.5, -1.5, -8.4, 2.5, 1.65, '#c6c6c0', '#6d7578', '#969690', false);
    poarta(z, det, K, hex, -1.2, 2.8, -8.4, 1.75, '#c6c6c0', '#586064');
    gardMetal(z, det, K, hex, 3.0, 32.5, -8.4, 2.6, 1.65, '#c6c6c0', '#6c685e', '#92908a', false);
  },
};

// =========================================================================
// 4. lv4 — Capatul estic al segmentului NV (poza_3268.jpg)
// o=[-505, -572.5], az=132° (spre sud-est).
// e1498 drept la d=0.0; Strada Viitorului la s=-45.0 (evitam complet!).
// Stanga in poza_3268 (d>0, SW): casa alba de colt cu acoperis rosu (b6393), casa crem (b6390) si blocul P+4 crem (b6389)
// Dreapta in poza_3268 (d<0, NE): gardul lung gri-masliniu cu stalpi de beton si pomi cu trunchi varuit; case joase in spate
// =========================================================================
const lv4 = {
  id: 'libertatii_vest_4',
  o: [-505, -572.5],
  az: 132,
  faraFise: 1,
  inloc: [6363, 6365, 6367, 6368, 6389, 6390, 6392, 6393],
  goleste: [
    dr(-32, 34, 8.2, 44),    // SW
    dr(-32, 34, -36, -8.2),   // NE
  ],
  sol: [
    {m: 'pamant', h: 0.12, c: '#c4a878', p: dr(-32, 34, -8.6, -5.8)},
    {m: 'beton', h: 0.12, c: '#c8c6be', p: dr(-31, 32, 7.6, 10.6)},
  ],
  cladiri: [
    // Casa alba de colt cu acoperis de tigla rosie (b6393)
    {
      id: 'lv4_colt_sw',
      R: [-12.6, -5.6, 8.8, 22.0],
      H: 3.5,
      per: ['ten', '#dcdcd2'],
      soclu: [0.45, '#8a8882', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#a44830', h: 1.9, ov: 0.5, pazie: '#5a3228'}],
      lat: {
        0: {
          goluri: [
            fer(2.0, 3.6, 1.0, 2.3, '#e6e8e8', 2),
            usa(5.0, 6.2, 0.05, 2.25, '#2b2e31', 1, 0.65),
          ],
        },
        3: {
          goluri: [
            fer(1.2, 2.8, 1.0, 2.3, '#e6e8e8', 2),
            usa(3.4, 4.6, 0.05, 2.3, '#2b2e31', 1, 0.65),
            fer(5.1, 6.2, 1.1, 2.3, '#e6e8e8', 1),
          ],
        },
      },
    },
    // Casa crem vecina (b6390)
    {
      id: 'lv4_sw2',
      R: [0.8, 8.2, 9.0, 25.4],
      H: 4.8,
      per: ['ten', '#dcd4c0'],
      soclu: [0.5, '#888076', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#7a4a3a', h: 2.0, ov: 0.45}],
      lat: {
        3: {
          goluri: [
            fer(1.3, 2.9, 1.1, 2.4, '#e2e5e5', 2),
            fer(4.4, 6.0, 1.1, 2.4, '#e2e5e5', 2),
            fer(2.8, 4.6, 3.2, 4.4, '#e2e5e5', 2),
          ],
        },
      },
    },
    // Blocul P+4 crem/bej din spatele caselor SW (b6389)
    {
      id: 'lv4_bloc',
      R: [11.0, 30.8, 13.0, 41.0],
      H: 15.0,
      per: ['ten', '#dcd8ca'],
      soclu: [0.9, '#88857c', 'bet'],
      acop: [{t: 'terasa', atic: 0.45, am: 'ten', ac: '#c4c0b4'}],
      lat: {
        0: {
          goluri: [
            ...colF(5, 1.8, 2.75, 2.5, 4.3, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.75, 8.5, 10.3, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.75, 15.5, 17.3, 1.32, '#e2e5e5', 2),
          ],
        },
        3: {
          goluri: [
            ...colF(5, 1.8, 2.75, 2.4, 4.2, 1.32, '#e2e5e5', 2),
            ...colF(5, 1.8, 2.75, 7.6, 9.8, 1.32, '#e2e5e5', 3),
            ...colF(5, 1.8, 2.75, 13.6, 15.6, 1.32, '#e2e5e5', 2),
          ],
        },
      },
    },
    // Casa mica vest (b6392)
    {
      id: 'lv4_sw_v',
      R: [-30.8, -23.8, 11.6, 24.4],
      H: 3.4,
      per: ['ten', '#d5c6b0'],
      soclu: [0.4, '#83786a', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#864838', h: 1.7, ov: 0.4}],
      lat: {3: {goluri: [fer(1.4, 3.0, 1.1, 2.3, '#e2e5e5', 2)]}},
    },
    // Casele albe/crem NE din spatele gardului lung gri-masliniu
    {
      id: 'lv4_ne1',
      R: [-7.2, 1.8, -29.0, -12.6],
      H: 3.6,
      per: ['ten', '#dfddd2'],
      soclu: [0.4, '#8a8880', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#6e6a62', h: 1.7, ov: 0.4}],
      lat: {1: {goluri: [fer(1.6, 3.2, 1.1, 2.4, '#e2e5e5', 2), fer(5.2, 6.8, 1.1, 2.4, '#e2e5e5', 2)]}},
    },
    {
      id: 'lv4_ne2',
      R: [4.6, 10.2, -26.5, -10.8],
      H: 3.4,
      per: ['ten', '#e0dfc4'],
      soclu: [0.4, '#88867c', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#6c6860', h: 1.6, ov: 0.4}],
      lat: {1: {goluri: [fer(1.4, 3.0, 1.1, 2.3, '#e2e5e5', 2)]}},
    },
    {
      id: 'lv4_ne3',
      R: [13.8, 20.4, -30.0, -14.4],
      H: 3.5,
      per: ['ten', '#d8d5ca'],
      soclu: [0.4, '#86847c', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#7a4a3a', h: 1.7, ov: 0.4}],
      lat: {1: {goluri: [fer(1.5, 3.1, 1.1, 2.3, '#e2e5e5', 2)]}},
    },
    {
      id: 'lv4_ne4',
      R: [22.9, 31.6, -24.8, -12.4],
      H: 3.4,
      per: ['ten', '#d5d2c6'],
      soclu: [0.4, '#84827a', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#625e56', h: 1.6, ov: 0.4}],
      lat: {1: {goluri: [fer(1.6, 3.2, 1.1, 2.3, '#e2e5e5', 2), fer(5.2, 6.8, 1.1, 2.3, '#e2e5e5', 2)]}},
    },
  ],
  garduri: [],
  pomi: [
    // randul de pomi cu trunchi varuit de-a lungul gardului NE
    [3, -22.0, -6.8, 108],
    [14, -14.5, -6.8, 114],
    [3, -6.5, -6.8, 104],
    [12, 2.5, -6.8, 112],
    [3, 12.0, -6.8, 118],
    [14, 21.5, -6.8, 110],
    // pomi mari SW in jurul casei albe de colt
    [3, -13.2, 7.6, 134],
    [12, -2.2, 8.2, 122],
    [3, 14.2, 8.8, 128],
    [14, 25.0, 9.0, 116],
  ],
  obiecte: [
    ['hatch', -19.5, -6.2, 180, 1, 0.02, '#e6e8ea'],
    ['sedan', -3.0, 6.6, 0, 1, 0.02, '#2d3238'],
    ['logan', 16.5, -6.2, 180, 1, 0.02, '#b8bcc0'],
    ['tufis', -10.8, 8.2, 30, 0.9, 0.12],
    ['tufis', -8.0, 8.2, 75, 0.85, 0.12],
    ['tufis', -1.8, 8.4, 120, 0.8, 0.12],
    ['gardviu', -19.2, 8.6, 0, 1, 0.12],
    ['stalp_b', -15.6, 7.8, 0, 1, 0.02],
    ['stalp_b', 8.0, -6.2, 0, 1, 0.02],
  ],
  anume({z, det, K, hex}) {
    // Gardul lung gri-masliniu cu stalpi de beton de pe partea NE
    gardMetal(z, det, K, hex, -30, 32, -8.6, 2.7, 1.85, '#c4c0b4', '#6d6b52', '#9e9a8e', true);
    // Poarta de fier forjat cu stalpi de piatra pe partea SW langa casa alba
    poarta(z, det, K, hex, -5.4, -1.2, 8.6, 1.85, '#9d988c', '#2b2d2e');
    // Unitate AC pe peretele casei de colt
    const ang = K.ang(0);
    const pa = K.la(-5.5, 11.4);
    det.cutie(pa[0], 2.25, pa[1], ang, 0.16, 0.28, 0.38, V, hex('#e4e6e6'));
    // Var alb pe baza trunchiurilor pomilor NE
    for (const s of [-22.0, -14.5, -6.5, 2.5, 12.0, 21.5]) {
      const pt = K.la(s, -6.8);
      det.strung(pt[0], pt[1], [[0.23, 0.0], [0.21, 0.95], [0.0, 0.96]], 8, V, hex('#e2e2dc'));
    }
  },
};

export const libertatiiVest = [lv2, lv3, lv4]; // lv1 omis: 3863/3862/3865 sunt deja în spital.js
