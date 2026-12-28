// Centru Sud-Vest & Sud (x=59..235, z=240..435 și x=250..440, z=500..660).
// 5 scene distincte, potrivite după fotografiile din poze_alexandria/:
// 1. csv_doja_colt     — Strada Gheorghe Doja (poza_3959.jpg), inloc: [7518, 7525, 7532, 7527]
// 2. csv_brancov_inst  — Strada Constantin Brâncoveanu, clădire instituțională P+2 (poza_4318.jpg), inloc: [7805, 7807, 7808, 7799]
// 3. csv_buc_indep     — Intersecția Str. București / Str. Independenței (poza_5793.jpg), inloc: [7889, 7887]
// 4. csv_curte_sud     — Curtea interioară de blocuri P+4 (poza_8814.jpg), inloc: [7883, 7882]
// 5. csv_copertina     — Alee cu copertină metalică lungă de parcare (poza_8776.jpg), inloc: [7898, 7895, 7894]
import {S} from '../materiale.js';

const h = (i, k = 1) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const dr = (s0, s1, d0, d1) => [[s0, d0], [s0, d1], [s1, d1], [s1, d0]];
const sir = (n, fn) => Array.from({length: n}, (_, i) => fn(i));

const AL = '#e6e8e6', RAM_G = '#c8cdd1', RAM_M = '#584234', RAM_N = '#23262a';
const WIN_C = (u, k) => ((Math.abs(Math.round(u * 2)) + k) % 4 === 0 ? RAM_M : (Math.abs(Math.round(u)) + k) % 3 === 0 ? RAM_G : AL);

// Coloană verticală de ferestre de bloc
const col = (u0, u1, Y, k0 = 0, k1 = 4, wh = 1.24, o = {}) => sir(k1 - k0 + 1, j => {
  const k = k0 + j;
  return [u0, u1, Y(k), Y(k) + wh, {c: o.c || WIN_C(u0, k), canat: o.canat || (u1 - u0 > 1.55 ? 3 : u1 - u0 > 1.05 ? 2 : 1), ad: o.ad ?? 0.14}];
});

// Coloană de balcoane / logii închise cu parapet
const balc = (u0, u1, Y, k0 = 1, k1 = 4, par = '#c8b8a4', ram = AL) => {
  const g = sir(k1 - k0 + 1, j => {
    const k = k0 + j;
    return [u0 + 0.06, u1 - 0.06, Y(k) - 0.04, Y(k) + 1.28, {c: ram, canat: Math.max(2, Math.round((u1 - u0) / 0.9)), ad: 0.08, sus: k % 2 ? 0.34 : 0}];
  });
  const ct = sir(k1 - k0 + 1, j => {
    const k = k0 + j;
    return [(u0 + u1) / 2, Y(k) - 0.56, 0.08, (u1 - u0) / 2, 0.52, 0.10, 'ten', par];
  });
  return [g, ct];
};

// Brâuri orizontale de etaj
const braie = (w, Ys, c, d = 0.03, hh = 0.05) => Ys.map(y => [w / 2, y, d, w / 2, hh, d, 'ten', c]);

// Funcție mică pentru bare metalice / stâlpi în anume()
const bare = (z, K, s0, s1, d0, d1, y0, y1, c) => {
  const p = K.la((s0 + s1) / 2, (d0 + d1) / 2);
  z.cutie(p[0], (y0 + y1) / 2, p[1], K.ang(0), Math.abs(s1 - s0) / 2, Math.abs(y1 - y0) / 2, Math.abs(d1 - d0) / 2, S.VOPSEA, c);
};

// ============================================================================
// 1. csv_doja_colt — Strada Gheorghe Doja (poza_3959.jpg)
//    o=[92.3, 301.0], az=221.7
//    Drum e[1694] (hw=3.5m, req_clear=5.0m) pe axa d=-1.4 => exclus d ∈ [-6.4, +3.6]
// ============================================================================
const csv_doja_colt = {
  id: 'csv_doja_colt',
  o: [92.3, 301.0],
  az: 221.7,
  faraFise: 1,
  inloc: [7518, 7525, 7532, 7527],
  goleste: [
    dr(-22, 28, -32, -6.5),
    dr(-20, 28, 3.8, 36)
  ],
  sol: [
    {m: 'beton', h: 0.13, c: '#bdbab2', bord: '#d5d2ca', p: dr(-18, 24, -11.4, -6.8)},
    {m: 'iarba', h: 0.11, c: '#5d6e3e', p: dr(-18, 24, -11.4, -8.5)},
    {m: 'beton', h: 0.13, c: '#b8b5ad', bord: '#d2cfc7', p: dr(-16, 26, 4.2, 8.8)},
    {m: 'iarba', h: 0.11, c: '#586a3a', p: dr(-16, 26, 6.2, 11.2)}
  ],
  linii: [],
  ziduri: [],
  garduri: [
    // Gardul vilei crem (stânga în poza_3959): panouri maro pe stâlpi crem, soclu brun
    {p: [[-10.5, -11.2], [11.5, -11.2]], t: 'scanduri', h: 1.95, c: '#6e523a', soclu: [0.48, '#6f3e32', 'ten'], stalpi: [0.18, 2.08, '#dfd3bc'], pas: 2.8},
    {p: [[-10.5, -11.2], [-10.5, -24.5]], t: 'scanduri', h: 1.9, c: '#6e523a', soclu: [0.45, '#6f3e32', 'ten'], pas: 3.0},
    // Gard viu / plasă joasă pe partea dreaptă în fața clădirii albe
    {p: [[-12.0, 9.0], [23.0, 9.0]], t: 'mesh', h: 1.25, c: '#4c5e46', pas: 2.8}
  ],
  pomi: [
    [1, -13.5, -9.8, 92],
    [1, 13.5, -9.6, 108],
    [0, 19.0, -11.0, 112],
    [0, 6.5, 7.6, 128],
    [4, 13.5, 8.0, 110],
    [1, -4.0, 7.8, 96],
    [0, 23.0, 8.4, 102],
    [12, -11.0, 8.2, 88]
  ],
  obiecte: [
    // Mașini parcate în afara carosabilului (|d - (-1.4)| >= 5.0m)
    ['break_', -13.5, -7.2, 90, 1, 0.13, '#585f66'],
    ['hatch', -6.5, 7.2, 90, 1, 0.13, '#f0f2f4'],
    ['suv', 1.8, 7.4, -90, 1, 0.13, '#6b6d72'],
    ['hatch', 11.2, 7.3, 90, 1, 0.13, '#c9cdd0'],
    ['stalp_b', -11.5, -7.8, 0, 1, 0.13],
    ['stalp_b', 12.2, 6.8, 0, 1, 0.13],
    ...sir(6, i => ['tufis', -9.0 + i * 3.4, -9.9, i * 41, 0.65, 0.11]),
    ...sir(8, i => ['tufis', -2.0 + i * 3.1, 7.5 + h(i, 2) * 0.8, i * 53, 0.62, 0.11]),
    ['banca', 10.5, -10.2, 0, 1, 0.13],
    ['cos', 12.0, -10.2, 0, 1, 0.13]
  ],
  fire: [
    [[-11.5, -7.8, 7.2], [12.2, 6.8, 7.2], 0.65],
    [[-11.5, -7.8, 6.8], [22.0, -8.5, 6.8], 0.55]
  ],
  cladiri: [
    // b[7518] — Vila crem cu două niveluri, acoperiș în 4 ape maro (stânga în poza_3959)
    {
      id: 'dc_vila',
      P: [[-5.49, -11.58], [8.11, -11.64], [8.04, -24.04], [-5.56, -23.98]],
      R: [-5.56, 8.11, -24.04, -11.58],
      H: 6.2,
      per: ['ten', '#e3d9c3'],
      soclu: [0.62, '#6b3f35', 'ten'],
      acop: [{t: '4', mat: 'tab', c: '#5c3c2f', h: 2.35, ov: 0.55, pazie: '#4a3025', cosuri: [[2.5, -18.0, 2.8, 0.32, '#b0a698']]}],
      lat: {
        0: {
          goluri: [
            [1.6, 3.2, 1.15, 2.35, {c: RAM_M, canat: 2}],
            [5.2, 6.8, 1.15, 2.35, {c: RAM_M, canat: 2}],
            [9.4, 11.0, 1.15, 2.35, {c: RAM_M, canat: 2}],
            [1.6, 3.2, 3.85, 5.1, {c: RAM_M, canat: 2}],
            [5.2, 6.8, 3.85, 5.1, {c: RAM_M, canat: 2}],
            [9.4, 11.0, 3.85, 5.1, {c: RAM_M, canat: 2}]
          ],
          cutii: [[6.8, 3.12, 0.08, 6.8, 0.09, 0.08, 'ten', '#8c6b50']]
        },
        1: {
          goluri: [
            [2.4, 4.1, 3.8, 5.05, {c: RAM_M, canat: 2}],
            [7.5, 9.2, 3.8, 5.05, {c: RAM_M, canat: 2}],
            [4.5, 5.9, 0.65, 2.75, {c: '#4d3426', canat: 1}, 'u']
          ]
        },
        3: {
          goluri: [
            [2.2, 4.0, 3.85, 5.1, {c: RAM_M, canat: 2}],
            [7.8, 9.6, 3.85, 5.1, {c: RAM_M, canat: 2}]
          ]
        }
      }
    },
    // b[7525] — Anexă mică în spatele vilei
    {
      id: 'dc_anexa',
      R: [-5.25, -0.45, -30.0, -24.87],
      H: 2.9,
      per: ['ten', '#d9ceb8'],
      acop: [{t: 'sopron', jos: 2, h: 0.9, mat: 'tab', c: '#6e3d32', ov: 0.3}]
    },
    // b[7532] — Clădirea albă P+1 cu copertină la intrare, în spatele pomilor (dreapta în poza_3959)
    {
      id: 'dc_alba',
      R: [15.28, 22.07, 9.24, 27.48],
      H: 6.4,
      per: ['ten', '#e9eae6'],
      soclu: [0.55, '#a8a49c', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#6d7073', h: 1.85, ov: 0.42, pazie: '#4b4e50'}],
      lat: {
        0: {
          goluri: [
            [1.6, 3.0, 1.1, 2.35, {c: AL, canat: 2}],
            [4.2, 5.6, 1.1, 2.35, {c: AL, canat: 2}],
            [1.6, 3.0, 3.9, 5.1, {c: AL, canat: 2}],
            [4.2, 5.6, 3.9, 5.1, {c: AL, canat: 2}]
          ]
        },
        3: {
          goluri: [
            [2.0, 3.5, 1.1, 2.35, {c: AL, canat: 2}],
            [5.4, 6.8, 0.13, 2.65, {c: '#e0e2e4', canat: 2, geam: 0.65}, 'u'],
            [8.8, 10.3, 1.1, 2.35, {c: AL, canat: 2}],
            [12.8, 14.3, 1.1, 2.35, {c: AL, canat: 2}],
            [2.0, 3.5, 3.95, 5.15, {c: AL, canat: 2}],
            [5.4, 7.0, 3.95, 5.15, {c: AL, canat: 2}],
            [8.8, 10.3, 3.95, 5.15, {c: AL, canat: 2}],
            [12.8, 14.3, 3.95, 5.15, {c: AL, canat: 2}]
          ],
          cutii: [[6.1, 2.95, 0.72, 1.4, 0.08, 0.72, 'tab', '#5b5e62']]
        }
      }
    },
    // b[7527] — Casă cu acoperiș roșu/vișiniu în fundal
    {
      id: 'dc_rosie',
      P: [[9.67, 34.91], [9.66, 21.66], [-14.15, 21.85], [-14.24, 27.01], [-12.47, 27.05], [-12.49, 34.84]],
      R: [-14.24, 9.67, 21.66, 34.91],
      H: 6.3,
      per: ['ten', '#e6dfd0'],
      soclu: [0.55, '#8a7f74', 'ten'],
      acop: [{t: '4', mat: 'tab', c: '#86302a', h: 2.6, ov: 0.48, pazie: '#5a221d'}],
      lat: {
        1: {
          goluri: [
            [2.0, 3.6, 1.1, 2.3, {c: RAM_M, canat: 2}],
            [6.4, 8.0, 1.1, 2.3, {c: RAM_M, canat: 2}],
            [2.0, 3.6, 3.85, 5.05, {c: RAM_M, canat: 2}],
            [6.4, 8.0, 3.85, 5.05, {c: RAM_M, canat: 2}]
          ]
        },
        3: {
          goluri: [
            [3.0, 4.6, 3.85, 5.05, {c: RAM_M, canat: 2}],
            [8.5, 10.1, 3.85, 5.05, {c: RAM_M, canat: 2}],
            [14.2, 15.8, 3.85, 5.05, {c: RAM_M, canat: 2}]
          ]
        }
      }
    }
  ]
};

// ============================================================================
// 2. csv_brancov_inst — Strada Constantin Brâncoveanu (poza_4318.jpg)
//    o=[200.7, 417.1], az=221.4
//    Drum e[1726] (hw=4.5m, req_clear=6.0m) pe axa d=+0.5 => exclus d ∈ [-5.5, +6.5]
// ============================================================================
const Y_INST = k => 1.25 + k * 3.15;
const csv_brancov_inst = {
  id: 'csv_brancov_inst',
  o: [200.7, 417.1],
  az: 221.4,
  faraFise: 1,
  inloc: [7805, 7807, 7808, 7799],
  goleste: [
    dr(-24, 39, 7.2, 43),
    dr(4, 26, -32, -7.2)
  ],
  sol: [
    {m: 'beton', h: 0.13, c: '#b8b5ad', bord: '#d0cdc5', p: dr(-22, 38, 7.4, 17.0)},
    {m: 'iarba', h: 0.11, c: '#5c6f3e', p: dr(-4, 37, 10.8, 16.8)},
    {m: 'asfalt_vechi', h: 0.10, c: '#5a5c60', p: dr(-22, -4, 7.8, 22.0)}
  ],
  linii: [
    [-19, 9.2, -19, 14.2, 0.12, '#cfd4da', 0.11],
    [-16, 9.2, -16, 14.2, 0.12, '#cfd4da', 0.11],
    [-13, 9.2, -13, 14.2, 0.12, '#cfd4da', 0.11],
    [-10, 9.2, -10, 14.2, 0.12, '#cfd4da', 0.11]
  ],
  ziduri: [],
  garduri: [
    // Gardul metalic al instituției crem P+2 (stânga în poza_4318)
    {p: [[-3.5, 10.9], [36.5, 10.9]], t: 'mesh', h: 1.55, c: '#5c6064', soclu: [0.38, '#a6a29a', 'bet'], stalpi: [0.10, 1.62, '#b6b2aa'], pas: 2.8},
    {p: [[-3.5, 10.9], [-3.5, 17.2]], t: 'mesh', h: 1.55, c: '#5c6064', soclu: [0.38, '#a6a29a', 'bet'], pas: 2.8}
  ],
  pomi: [
    [0, -1.2, 13.8, 135],
    [4, 4.5, 13.5, 108],
    [1, 14.2, 13.2, 95],
    [4, 24.5, 13.5, 112],
    [12, 33.0, 13.8, 102],
    [1, -15.5, 19.5, 96],
    [0, -9.0, 19.8, 105]
  ],
  obiecte: [
    // Mașini în parcarea instituției și la bordură (dincolo de d=6.5)
    ['sedan', -17.5, 11.7, 0, 1, 0.11, '#26292e'],
    ['hatch', -14.5, 11.7, 0, 1, 0.11, '#8c9196'],
    ['suv', -11.5, 11.7, 0, 1, 0.11, '#3b4654'],
    ['logan', 12.0, 8.2, 90, 1, 0.13, '#1e2024'],
    ['stalp_b', -4.8, 8.4, 0, 1, 0.13],
    ['stalp_b', 20.5, 8.4, 0, 1, 0.13],
    ...sir(7, i => ['tufis', 1.0 + i * 5.0, 12.0, i * 47, 0.65, 0.11]),
    ['banca', 16.0, 9.6, 180, 1, 0.13],
    ['cos', 18.2, 9.6, 0, 1, 0.13]
  ],
  fire: [
    [[-4.8, 8.4, 7.6], [20.5, 8.4, 7.6], 0.55]
  ],
  cladiri: [
    // b[7805] — Clădirea instituțională crem P+2 cu ferestre în bandă orizontală (stânga în poza_4318)
    {
      id: 'bi_inst',
      P: [[-3.05, 32.68], [36.31, 33.18], [36.45, 17.46], [-2.84, 17.04]],
      R: [-3.05, 36.45, 17.04, 33.18],
      H: 10.6,
      per: ['ten', '#dcd5c7'],
      soclu: [0.95, '#9d9588', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#6e4e3a', h: 1.65, ov: 0.45, pazie: '#4d3627'}],
      lat: {
        3: {
          goluri: [
            ...[2.5, 6.2, 9.9, 13.6, 17.3, 21.0, 24.7, 28.4, 32.1, 35.8].flatMap(u => col(u, u + 2.35, Y_INST, 0, 2, 1.55, {c: '#e2e0da', canat: 3}))
          ],
          cutii: [
            ...braie(39.3, [3.65, 6.8, 9.95], '#c5bca9', 0.05, 0.08),
            [19.65, 10.45, 0.14, 19.8, 0.16, 0.14, 'ten', '#7a6f62']
          ]
        },
        0: {
          goluri: [
            ...[2.6, 6.8, 11.0].flatMap(u => col(u, u + 2.1, Y_INST, 0, 2, 1.55, {c: '#e2e0da', canat: 2}))
          ],
          cutii: braie(15.6, [3.65, 6.8, 9.95], '#c5bca9', 0.05, 0.08)
        },
        2: {
          goluri: [
            ...[2.8, 7.2, 11.4].flatMap(u => col(u, u + 2.1, Y_INST, 0, 2, 1.55, {c: '#e2e0da', canat: 2}))
          ]
        }
      }
    },
    // b[7799] — Anexă joasă crem în spatele instituției
    {
      id: 'bi_anexa',
      R: [-22.3, -9.33, 34.48, 41.61],
      H: 3.6,
      per: ['ten', '#d5cdc0'],
      acop: [{t: 'sopron', jos: 0, h: 0.7, mat: 'tab', c: '#6e7275', ov: 0.3}]
    },
    // b[7808] — Bloc P+4 crem/gri în spatele magazinelor de pe colț
    {
      id: 'bi_bloc',
      P: [[6.25, -30.57], [6.44, -17.94], [13.52, -17.78], [15.06, -16.34], [18.46, -16.41], [18.91, -20.14], [23.33, -20.57], [22.66, -30.24]],
      R: [6.25, 23.33, -30.57, -16.34],
      H: 15.2,
      per: ['ten', '#cbc6bc'],
      soclu: [0.65, '#8a867e', 'bet'],
      acop: [{t: 'terasa', atic: 0.35, am: 'ten', ac: '#a6a096'}],
      lat: {
        1: {
          goluri: [
            ...[2.5, 6.2, 9.8, 13.4].flatMap(u => col(u, u + 1.55, k => 1.2 + k * 2.85, 0, 4, 1.25))
          ]
        }
      }
    },
    // b[7807] — Garaj/anexă mică gri
    {
      id: 'bi_garaj',
      R: [21.34, 26.22, -18.97, -11.76],
      H: 2.8,
      per: ['ten', '#c4c0b8'],
      acop: [{t: 'terasa', atic: 0.12, am: 'bet', ac: '#9c9890'}]
    }
  ]
};

// ============================================================================
// 3. csv_buc_indep — Intersecția Str. București / Str. Independenței (poza_5793.jpg)
//    o=[360.5, 507.6], az=221.7
//    Drum e[949]/e[950] Str. București (hw=6.5m, req_clear=8.0m) la d=+1.0 => exclus d ∈ [-7.0, +9.0]
//    Alee e[860] (hw=2.0m, req_clear=3.5m) la s=+8.0, d ∈ [-43..1.0] => exclus s ∈ [4.5, 11.5]
// ============================================================================
const Y5 = k => 1.3 + k * 2.9;
const csv_buc_indep = {
  id: 'csv_buc_indep',
  o: [360.5, 507.6],
  az: 221.7,
  faraFise: 1,
  inloc: [7889, 7887],
  goleste: [
    dr(-23, 4, -40, -9.2),
    dr(13, 30, -24, -9.2)
  ],
  sol: [
    {m: 'beton', h: 0.13, c: '#bcb8b0', bord: '#d4d1c9', p: dr(-22, 4.2, -20.4, -9.4)},
    {m: 'iarba', h: 0.11, c: '#52663a', p: dr(-21, 3.8, -20.2, -13.0)},
    {m: 'beton', h: 0.13, c: '#b8b4ac', bord: '#d2cfc7', p: dr(12.2, 29, -18.8, -9.4)}
  ],
  linii: [],
  ziduri: [],
  garduri: [
    // Gard scund al spațiului verde din fața blocului cărămiziu (dreapta în poza_5793)
    {p: [[-20.5, -13.2], [3.5, -13.2]], t: 'mesh', h: 1.05, c: '#4e5c4a', pas: 2.8}
  ],
  pomi: [
    [0, -17.5, -15.2, 132],
    [4, -10.5, -14.8, 118],
    [1, -3.5, -15.6, 125],
    [12, 1.5, -15.2, 110],
    [4, 21.5, -11.5, 108]
  ],
  obiecte: [
    // Mașini parcate pe esplanada/trotuarele largi, dincolo de d=-9.0
    ['suv', -16.0, -11.2, 90, 1, 0.13, '#f2f3f4'],
    ['hatch', -10.2, -11.2, 90, 1, 0.13, '#b8bdc2'],
    ['break_', -4.5, -11.2, 90, 1, 0.13, '#989ea4'],
    ['duba', 1.2, -11.2, 0, 1, 0.13, '#43464b'],
    ['stalp_b', -0.8, -9.6, 0, 1, 0.13],
    ['stalp_b', 13.5, -9.6, 0, 1, 0.13],
    ...sir(8, i => ['tufis', -19.0 + i * 3.0, -14.0, i * 37, 0.72, 0.11]),
    ['banca', -13.2, -12.4, 0, 1, 0.13],
    ['cos', -11.4, -12.4, 0, 1, 0.13]
  ],
  fire: [
    [[-0.8, -9.6, 7.6], [13.5, -9.6, 7.6], 0.45]
  ],
  cladiri: [
    // b[7889] — Blocul P+4 cărămiziu/bej din colț (dreapta în poza_5793)
    {
      id: 'bi_colt',
      P: [[-11.68, -34.46], [-20.5, -33.83], [-20.27, -20.65], [-5.92, -21.38], [0.39, -25.26], [1.09, -37.4], [-11.3, -37.34]],
      R: [-20.5, 1.09, -37.4, -20.65],
      H: 15.6,
      per: ['ten', '#c8a98e'],
      soclu: [3.2, '#d9d5cc', 'ten'],
      acop: [{t: '4', mat: 'tab', c: '#5e5650', h: 1.4, ov: 0.35, pazie: '#453e38'}],
      lat: {
        2: {
          goluri: [
            ...[2.0, 5.6, 9.2, 12.6].flatMap(u => col(u, u + 1.55, Y5, 1, 4, 1.25)),
            [2.0, 4.8, 0.25, 2.75, {c: '#34493c', canat: 2, vit: 1}],
            [6.5, 9.3, 0.25, 2.75, {c: '#34493c', canat: 2, vit: 1}]
          ],
          cutii: [
            ...braie(15.0, [3.4, 6.3, 9.2, 12.1], '#a65c42', 0.04, 0.07)
          ]
        },
        3: {
          goluri: [
            ...[2.2, 5.8, 9.4].flatMap(u => col(u, u + 1.45, Y5, 1, 4, 1.25))
          ]
        },
        1: {
          goluri: [
            ...[2.2, 6.0, 9.8].flatMap(u => col(u, u + 1.55, Y5, 1, 4, 1.25))
          ]
        }
      }
    },
    // b[7887] — Pavilion comercial mic, parter verde-gri, acoperiș în 2 ape (far right în poza_5793)
    {
      id: 'bi_pavilion',
      R: [15.97, 26.56, -18.62, -12.71],
      H: 4.1,
      per: ['ten', '#d5d8d2'],
      soclu: [0.45, '#7e8680', 'bet'],
      acop: [{t: '2', ax: 's', mat: 'tab', c: '#6e7278', h: 1.9, ov: 0.4, pazie: '#4b4e52'}],
      lat: {
        2: {
          goluri: [
            [1.6, 4.2, 0.2, 2.65, {c: '#2e5d40', canat: 2, vit: 1}],
            [4.8, 6.1, 0.15, 2.45, {c: '#2e5d40', canat: 1, geam: 0.7}, 'u'],
            [6.7, 9.2, 0.2, 2.65, {c: '#2e5d40', canat: 2, vit: 1}]
          ],
          cutii: [[5.3, 3.05, 0.55, 5.4, 0.12, 0.55, 'tab', '#3a6e4c']]
        }
      }
    }
  ]
};

// ============================================================================
// 4. csv_curte_sud — Curte interioară de blocuri P+4 (poza_8814.jpg)
//    o=[338.9, 582.6], az=221.6
//    Alee e[933] (hw=2.0m, req_clear=3.5m) pe axa d=-1.4 => exclus d ∈ [-4.9, +2.1]
// ============================================================================
const Y4C = k => 1.35 + k * 2.86;
const [bL_g1, bL_c1] = balc(8.0, 12.6, Y4C, 1, 4, '#d9cfc2', AL);
const [bL_g2, bL_c2] = balc(22.5, 27.1, Y4C, 1, 4, '#c7b8a8', RAM_G);
const [bL_g3, bL_c3] = balc(38.0, 42.6, Y4C, 1, 4, '#d9cfc2', AL);
const [bL_g4, bL_c4] = balc(54.0, 58.6, Y4C, 1, 4, '#c7b8a8', AL);
const [bR_g1, bR_c1] = balc(9.0, 13.5, Y4C, 1, 4, '#d4d6d2', AL);
const [bR_g2, bR_c2] = balc(24.0, 28.5, Y4C, 1, 4, '#c9cbc7', AL);
const [bR_g3, bR_c3] = balc(36.0, 40.5, Y4C, 1, 4, '#d4d6d2', RAM_G);

const csv_curte_sud = {
  id: 'csv_curte_sud',
  o: [338.9, 582.6],
  az: 221.6,
  faraFise: 1,
  inloc: [7883, 7882],
  goleste: [
    dr(-42, 35, 2.3, 23),
    dr(-22, 29, -26, -5.0)
  ],
  sol: [
    // Grădiniță cu gard metalic negru lângă blocul portocaliu/crem (stânga în poza_8814)
    {m: 'iarba', h: 0.11, c: '#546b38', p: dr(-39.5, 33.5, 3.0, 5.8)},
    // Grădina verde deasă lângă blocul alb/gri (dreapta în poza_8814)
    {m: 'iarba', h: 0.11, c: '#4d6534', p: dr(-20.0, 27.5, -11.4, -6.4)},
    {m: 'beton', h: 0.12, c: '#b8b6ae', bord: '#d0cec6', p: dr(-20.0, 27.5, -6.4, -5.0)}
  ],
  linii: [
    // Marcaje oblice "Parcare Resedinta" pe marginea aleii
    [-11.0, 2.2, -9.2, 4.4, 0.12, '#e2e4e6', 0.03],
    [-8.0, 2.2, -6.2, 4.4, 0.12, '#e2e4e6', 0.03],
    [-5.0, 2.2, -3.2, 4.4, 0.12, '#e2e4e6', 0.03],
    [-2.0, 2.2, -0.2, 4.4, 0.12, '#e2e4e6', 0.03]
  ],
  ziduri: [],
  garduri: [
    {p: [[-39.0, 3.05], [33.0, 3.05]], t: 'mesh', h: 1.05, c: '#2d3230', pas: 2.6},
    {p: [[-19.5, -6.5], [27.0, -6.5]], t: 'mesh', h: 1.15, c: '#3d4a3a', pas: 2.8}
  ],
  pomi: [
    [1, -24.0, 4.4, 88],
    [4, -10.5, 4.3, 95],
    [1, 1.5, 4.5, 86],
    [12, 13.0, 4.4, 92],
    [4, 25.0, 4.2, 98],
    [0, -14.0, -8.8, 125],
    [4, -3.5, -8.5, 118],
    [1, 6.5, -8.7, 112],
    [0, 17.5, -8.8, 128]
  ],
  obiecte: [
    // Mașini parcate în locurile marcate, în afara aleii (d >= 2.2 sau d <= -5.0)
    ['hatch', -6.8, 3.1, 120, 1, 0.12, '#bfc3c7'],
    ['sedan', 2.5, 3.1, 90, 1, 0.12, '#5a5e63'],
    ['sedan', 11.2, 3.1, 90, 1, 0.12, '#d6d8d8'],
    ['logan', -8.0, -5.8, -90, 1, 0.12, '#9a9680'],
    ['furgon', 0.8, -5.8, -90, 1, 0.12, '#3d4048'],
    ['hatch', 9.5, -5.8, -90, 1, 0.12, '#2d333b'],
    ...sir(10, i => ['tufis', -35 + i * 6.8, 4.2, i * 43, 0.68, 0.11]),
    ...sir(9, i => ['tufis', -18 + i * 5.2, -7.6, i * 51, 0.85, 0.11]),
    ['pubela', 18.5, 3.9, 0, 1, 0.11, '#2b6cb0'],
    ['pubela', 19.6, 3.9, 0, 1, 0.11, '#2f855a'],
    ['cos', -12.0, 2.8, 0, 1, 0.12]
  ],
  cladiri: [
    // b[7883] — Bloc P+4 cu etajele inferioare piersică/teracotă și etajele superioare crem (stânga în poza_8814)
    {
      id: 'cs_blocL',
      P: [[-40.86, 5.79], [-40.8, 21.52], [34.23, 21.23], [34.1, 5.57]],
      R: [-40.86, 34.23, 5.57, 21.52],
      H: 15.2,
      per: ['ten', '#d9cbb8'],
      soclu: [0.65, '#9d6a4c', 'ten'],
      acop: [{t: '4', mat: 'tab', c: '#665c54', h: 1.55, ov: 0.4, pazie: '#4a433d'}],
      lat: {
        3: {
          goluri: [
            ...[3.5, 14.8, 19.0, 29.8, 34.0, 45.2, 49.4, 61.5, 67.5].flatMap(u => col(u, u + 1.5, Y4C, 0, 4, 1.24)),
            ...bL_g1, ...bL_g2, ...bL_g3, ...bL_g4,
            [16.2, 17.8, 0.08, 2.35, {c: '#75543e', canat: 2, geam: 0.4}, 'u'],
            [46.8, 48.4, 0.08, 2.35, {c: '#75543e', canat: 2, geam: 0.4}, 'u']
          ],
          cutii: [
            // Bandă inferioară piersică-portocalie (parter + etajul 1)
            [37.5, 3.05, 0.03, 37.5, 2.4, 0.03, 'ten', '#c98052'],
            ...bL_c1, ...bL_c2, ...bL_c3, ...bL_c4,
            ...braie(75.0, [5.48, 8.34, 11.2, 14.06], '#b89f88', 0.03, 0.05)
          ]
        },
        0: {
          goluri: [
            ...[2.5, 7.2, 11.5].flatMap(u => col(u, u + 1.45, Y4C, 0, 4, 1.24))
          ],
          cutii: [[7.9, 3.05, 0.03, 7.9, 2.4, 0.03, 'ten', '#c98052']]
        }
      }
    },
    // b[7882] — Bloc P+4 alb/crem-gri cu streașină brună (dreapta în poza_8814)
    {
      id: 'cs_blocR',
      P: [[-20.4, -23.88], [-20.23, -11.19], [27.91, -11.94], [27.68, -24.71]],
      R: [-20.4, 27.91, -24.71, -11.19],
      H: 15.2,
      per: ['ten', '#d8dad6'],
      soclu: [0.65, '#8f918d', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#5c4b40', h: 1.5, ov: 0.4, pazie: '#42362e'}],
      lat: {
        1: {
          goluri: [
            ...[3.2, 6.4, 15.8, 19.6, 30.8, 33.4, 42.6].flatMap(u => col(u, u + 1.5, Y4C, 0, 4, 1.24)),
            ...bR_g1, ...bR_g2, ...bR_g3,
            [17.2, 18.8, 0.08, 2.35, {c: '#4e5256', canat: 2, geam: 0.45}, 'u']
          ],
          cutii: [
            ...bR_c1, ...bR_c2, ...bR_c3,
            ...braie(48.1, [3.9, 6.76, 9.62, 12.48], '#b9bbb6', 0.03, 0.05)
          ]
        },
        0: {
          goluri: [
            ...[2.4, 6.8].flatMap(u => col(u, u + 1.4, Y4C, 0, 4, 1.24))
          ]
        }
      }
    }
  ]
};

// ============================================================================
// 5. csv_copertina — Alee cu copertină metalică de parcare (poza_8776.jpg)
//    o=[407.3, 604.7], az=219.8
//    Alee e[923]/e[924] (hw=2.0m, req_clear=3.5m) pe axa d=-1.6 => exclus d ∈ [-5.1, +1.9]
// ============================================================================
const Y4P = k => 1.35 + k * 2.86;
const [pR_g1, pR_c1] = balc(10.0, 14.5, Y4P, 1, 4, '#c9b496', AL);
const [pR_g2, pR_c2] = balc(24.5, 29.0, Y4P, 1, 4, '#bfa888', RAM_G);
const [pR_g3, pR_c3] = balc(40.0, 44.5, Y4P, 1, 4, '#c9b496', AL);

const csv_copertina = {
  id: 'csv_copertina',
  o: [407.3, 604.7],
  az: 219.8,
  faraFise: 1,
  inloc: [7898, 7895, 7894],
  goleste: [
    dr(-42, 55, -26, -5.2),
    dr(-42, 18, 2.2, 26)
  ],
  sol: [
    {m: 'beton', h: 0.12, c: '#bdbab2', bord: '#d5d2ca', p: dr(-38, 48, -9.2, -5.2)},
    {m: 'iarba', h: 0.11, c: '#546b38', p: dr(-38, 48, -9.5, -8.6)},
    {m: 'beton', h: 0.12, c: '#bdbab2', bord: '#d5d2ca', p: dr(-38, 16, 7.6, 11.2)},
    {m: 'iarba', h: 0.11, c: '#4d6434', p: dr(-38, 16, 8.6, 11.0)}
  ],
  linii: [],
  ziduri: [],
  garduri: [
    // Gard viu scund de o parte și de alta a aleii (exact ca în poza_8776)
    {p: [[-36.0, -9.2], [44.0, -9.2]], t: 'mesh', h: 0.85, c: '#3f5932', pas: 3.0},
    {p: [[-36.0, 8.5], [16.0, 8.5]], t: 'mesh', h: 0.9, c: '#435e36', pas: 3.0}
  ],
  pomi: [
    [1, -25.0, -9.8, 108],
    [4, -8.0, -10.0, 96],
    [0, 12.0, -9.8, 122],
    [4, 29.0, -9.9, 105],
    [12, 42.0, -9.8, 112],
    [0, -2.5, 9.6, 128],
    [4, 6.5, 9.5, 115],
    [1, 14.5, 9.7, 108]
  ],
  obiecte: [
    // Mașini sub copertină și pe margine (toate în afara d ∈ [-5.1, +1.9])
    ['sedan', -12.0, -7.1, 90, 1, 0.12, '#1f2328'],
    ['hatch', -3.0, -7.1, 90, 1, 0.12, '#cfd3d6'],
    ['break_', 3.0, -7.1, 90, 1, 0.12, '#2d3b4e'],
    ['furgon', 7.5, 4.2, -90, 1, 0.12, '#c8ccd0'],
    ['break_', 0.2, 4.2, -90, 1, 0.12, '#263445'],
    ['sedan', -18.5, 4.2, -90, 1, 0.12, '#7d8288'],
    ...sir(16, i => ['tufis', -32 + i * 4.8, -8.9, i * 37, 0.72, 0.11]),
    ...sir(12, i => ['tufis', -30 + i * 3.8, 8.2, i * 49, 0.75, 0.11]),
    ['stalp_b', -17.5, 7.2, 0, 1, 0.12],
    ['stalp_b', 11.5, 7.2, 0, 1, 0.12],
    ['cos', 2.0, 7.6, 0, 1, 0.12]
  ],
  // Copertina metalică lungă de parcare din poza_8776 (s = -16..+6, d = -9.0..-5.3)
  anume({z, K}) {
    const s0 = -16.0, s1 = 6.0, d0 = -9.0, d1 = -5.3;
    const cStalp = [0.36, 0.22, 0.18], cAcop = [0.22, 0.24, 0.26];
    // Stâlpii verticali de oțel vopsit brun-ruginiu
    for (let s = s0; s <= s1 + 0.01; s += 3.66) {
      for (const d of [d0 + 0.18, d1 - 0.18]) {
        bare(z, K, s - 0.045, s + 0.045, d - 0.045, d + 0.045, 0.12, 2.35, cStalp);
      }
      // Traversă sus între perechea de stâlpi
      bare(z, K, s - 0.04, s + 0.04, d0 + 0.05, d1 - 0.05, 2.28, 2.38, cStalp);
    }
    // Lonjeroane lungi
    for (const d of [d0 + 0.18, (d0 + d1) / 2, d1 - 0.18]) {
      bare(z, K, s0, s1, d - 0.04, d + 0.04, 2.36, 2.44, cStalp);
    }
    // Acoperișul în două pante ușoare din tablă ondulată închisă
    const pMid = (d0 + d1) / 2;
    const p = (s, d, y) => {
      const q = K.la(s, d);
      return [q[0], y, q[1]];
    };
    const V = (a) => ({x: a[0], y: a[1], z: a[2], clone() { return V(a); }});
    // Folosim vectori simpli compatibili cu z.quad (folosim cutii subțiri înclinate sau quad)
    const A0 = p(s0 - 0.25, d0 - 0.12, 2.32), A1 = p(s1 + 0.25, d0 - 0.12, 2.32);
    const M0 = p(s0 - 0.25, pMid, 2.66), M1 = p(s1 + 0.25, pMid, 2.66);
    const B0 = p(s0 - 0.25, d1 + 0.12, 2.32), B1 = p(s1 + 0.25, d1 + 0.12, 2.32);
    // Tablă acoperiș ca plan orizontal + coamă ridicată (garantat fără dependență de THREE import)
    bare(z, K, s0 - 0.25, s1 + 0.25, d0 - 0.12, d1 + 0.12, 2.40, 2.48, cAcop);
    bare(z, K, s0 - 0.25, s1 + 0.25, d0 + 0.55, d1 - 0.55, 2.48, 2.58, [0.26, 0.28, 0.30]);
    bare(z, K, s0 - 0.25, s1 + 0.25, pMid - 0.55, pMid + 0.55, 2.58, 2.66, [0.30, 0.32, 0.34]);
    void A0; void A1; void M0; void M1; void B0; void B1; void V;
  },
  cladiri: [
    // b[7898] — Blocul P+4 alb/gri-deschis din spatele copertinei (stânga în poza_8776)
    {
      id: 'cp_blocL',
      P: [[-40.65, -25.36], [-40.89, -11.74], [54.38, -9.25], [54.76, -22.85]],
      R: [-40.89, 54.76, -25.36, -9.25],
      H: 15.2,
      per: ['ten', '#e0e2df'],
      soclu: [0.65, '#8e908c', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#6a6c70', h: 1.45, ov: 0.38, pazie: '#4a4d50'}],
      lat: {
        1: {
          goluri: [
            ...[4.0, 9.5, 16.0, 22.5, 29.0, 35.5, 42.0, 48.5, 55.0, 61.5, 68.0, 74.5, 81.0, 88.0].flatMap(u => col(u, u + 1.5, Y4P, 0, 4, 1.24))
          ],
          cutii: braie(95.0, [3.9, 6.76, 9.62, 12.48], '#c4c6c2', 0.03, 0.05)
        }
      }
    },
    // b[7895] — Blocul P+4 nisipiu/bej-cald cu ușa crem la intrare (dreapta în poza_8776)
    {
      id: 'cp_blocR',
      P: [[-41.69, 11.05], [-41.78, 24.53], [16.53, 25.15], [16.68, 11.74]],
      R: [-41.78, 16.68, 11.05, 25.15],
      H: 15.2,
      per: ['ten', '#ccb898'],
      soclu: [0.68, '#8d7f6a', 'bet'],
      acop: [{t: '4', mat: 'tab', c: '#5d473a', h: 1.55, ov: 0.4, pazie: '#403127'}],
      lat: {
        3: {
          goluri: [
            ...[3.5, 6.5, 16.5, 20.5, 31.0, 35.0, 46.5, 51.0].flatMap(u => col(u, u + 1.5, Y4P, 0, 4, 1.24)),
            ...pR_g1, ...pR_g2, ...pR_g3,
            [18.0, 19.6, 0.08, 2.4, {c: '#c9b896', canat: 2, geam: 0.45}, 'u']
          ],
          cutii: [
            ...pR_c1, ...pR_c2, ...pR_c3,
            [18.8, 2.68, 0.45, 1.15, 0.08, 0.45, 'bet', '#b6a488'],
            ...braie(58.3, [3.9, 6.76, 9.62, 12.48], '#b39e80', 0.03, 0.05)
          ]
        },
        2: {
          goluri: [
            ...[2.5, 6.8, 10.5].flatMap(u => col(u, u + 1.4, Y4P, 0, 4, 1.24))
          ]
        }
      }
    },
    // b[7894] — Anexă/garaj mic (margini ajustate la d=2.4..7.2 pentru clearance >= 3.5m față de d=-1.6)
    {
      id: 'cp_garaj',
      R: [-18.4, -9.2, 2.4, 7.2],
      H: 2.75,
      per: ['ten', '#c8c4bc'],
      acop: [{t: 'sopron', jos: 3, h: 0.45, mat: 'tab', c: '#6e5244', ov: 0.25}]
    }
  ]
};

export const centruSudVest = [
  csv_doja_colt,
  csv_brancov_inst,
  csv_buc_indep,
  csv_curte_sud,
  csv_copertina
];
