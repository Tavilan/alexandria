// Strada București Sud: patru locuri refăcute după fotografii (poza_0325, poza_4313, poza_0107, poza_5811, poza_9247).
// 1. bs_las_vegas (b[7788]): blocul P+7 cu parter negru „LAS VEGAS” / „G.B. AMANET”, ferestre cu rame roșii, chioșc alb și stație de taxi.
// 2. bs_bloc_7789 (b[7789]): blocul P+7 de lângă el, cu scări exterioare roșii-teracotă, intrare cu ramă roșie și salcie plângătoare.
// 3. bs_libra_bank (b[7781], b[7784]): blocul de colț P+4 cu cărămidă aparentă și parter negru „LIBRA INTERNET BANK”.
// 4. bs_turn_10et (b[7816], b[7811], b[7810]): turnul P+10 cu balcoane piersică și perete geometric verde-salv, hala albă cu ferestre roșii și magazia de tablă.
import * as THREE from 'three';
import {S} from '../materiale.js';
import {latura} from '../fatade.js';

const rgb = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const mk = (o, az = 0) => {
  const A = az * Math.PI / 180, sA = Math.sin(A), cA = Math.cos(A);
  // inversul lui Cadru.la: dintr-un punct global [x, z] în local [s, d]
  return (x, z) => {
    const dx = x - o[0], dz = z - o[1];
    return [dx * sA - dz * cA, dx * cA + dz * sA];
  };
};
const sir = (n, f) => Array.from({length: n}, (_, i) => f(i));
const fereastraCol = (u0, u1, n, y0, pas, c = '#e6e8e6', h = 1.28, canat = 2) =>
  sir(n, k => [u0, u1, y0 + k * pas, y0 + k * pas + h, {c, canat, ad: .12}]);
const braie = (w, n, y0, pas, c, u0 = 0, gros = .09) =>
  sir(n, k => [(u0 + w) / 2, y0 + k * pas, .02, (w - u0) / 2, gros, .03, 'ten', c]);

// Mic ajutor pentru cutii orientate în cadrul scenei
const cut = (z, K, s, y, d, hs, hy, hd, L, c, u = 0, o) => {
  const p = K.la(s, d);
  z.cutie(p[0], y, p[1], K.ang(u), hs, hy, hd, L, typeof c === 'string' ? rgb(c) : c, o);
};

// Stâlp scurt de beton (bollard) pe trotuar
const bollard = (z, K, s, d, y = .12) => {
  const [x, q] = K.la(s, d);
  z.strung(x, q, [[.17, y], [.15, y + .62], [.13, y + .68], [0, y + .69]], 8, S.BETON, rgb('#a8a399'));
};

// ================================================ 1. bs_las_vegas (b[7788])
// poza_0325.jpg (fața spre Strada București) și poza_4313.jpg (fața spre stația de taxi)
const O1 = [318.9, 313.6], L1 = mk(O1, 0);
const P1 = [[322.2, 300.0], [305.6, 318.3], [315.5, 327.2], [332.1, 308.9]].map(([x, z]) => L1(x, z));
const PAS1 = 2.68, Y1 = 4.95, N1 = 7;

const bsLasVegas = {
  id: 'bs_las_vegas',
  o: O1,
  az: 0,
  faraFise: 1,
  inloc: [7788],
  faraFirme: [],
  goleste: [
    // strict în jurul amprentei b[7788] și a chioșcului din colț
    [[325, 297], [303, 320], [315, 331], [336, 308]].map(([x, z]) => L1(x, z)),
  ],
  sol: [
    {m: 'pavele', h: .12, c: '#bdb8b0', p: [[324, 298.5], [304, 319], [315, 329.5], [334.5, 308.5]].map(([x, z]) => L1(x, z))},
  ],
  linii: [],
  garduri: [],
  ziduri: [],
  pomi: [
    // copacul mic de pe latura din dreapta a chioșcului (poza_0325)
    [4, ...L1(327.2, 324.4), 76],
  ],
  obiecte: [
    // taxiuri galbene parcate lângă fața de nord-vest (poza_4313), în afara drumului
    ['logan', ...L1(306.8, 305.8), 132, 1, .06, '#d8c228'],
    ['logan', ...L1(309.5, 302.8), 132, 1, .06, '#e0ca2e'],
    ['logan', ...L1(312.2, 299.8), 132, 1, .06, '#d5bf26'],
    ['hatch', ...L1(304.2, 308.8), 132, 1, .06, '#23262b'],
    ['cos', ...L1(316.0, 328.4), 0, 1, .12],
  ],
  cladiri: [
    {
      id: 'lv_bloc',
      P: P1,
      H: 23.7,
      per: ['ten', '#c8c1b6'],
      acop: [{t: 'terasa', atic: .45, am: 'ten', ac: '#b2aba0'}],
      lat: {
        // Latura 0: NW spre stația de taxi (poza_4313) — lungime ~24.7 m
        0: {
          goluri: [
            // parter comercial închis (negru) + mezanin ferestre roșii
            [1.6, 5.2, .4, 3.0, {c: '#202226', canat: 3, vit: 1}],
            [6.0, 8.6, .4, 3.0, {c: '#a82e2a', canat: 2}, 'u'],
            [9.4, 15.6, .4, 3.0, {c: '#181a1e', canat: 4, vit: 1}],
            [16.4, 20.6, .4, 3.0, {c: '#1c1f24', canat: 3, vit: 1}],
            [21.2, 23.6, .4, 3.0, {c: '#a82e2a', canat: 2}, 'u'],
            // etaj 1 cu rame roșii caracteristice (poza_4313)
            ...sir(6, i => [1.8 + i * 3.6, 4.6 + i * 3.6, 3.55, 4.65, {c: '#a6302a', canat: 3, ad: .12}]),
            // etajele superioare (2..7)
            ...fereastraCol(2.2, 4.4, N1 - 1, Y1 + PAS1, PAS1, '#e6e8e6', 1.25, 2),
            ...fereastraCol(7.2, 9.6, N1 - 1, Y1 + PAS1, PAS1, '#dcded9', 1.25, 2),
            ...fereastraCol(12.2, 14.8, N1 - 1, Y1 + PAS1, PAS1, '#e8e8e4', 1.25, 3),
            ...fereastraCol(17.4, 19.6, N1 - 1, Y1 + PAS1, PAS1, '#dcded9', 1.25, 2),
            ...fereastraCol(21.2, 23.2, N1 - 1, Y1 + PAS1, PAS1, '#e6e8e6', 1.25, 2),
          ],
          cutii: [
            // fascia neagră „LAS VEGAS” / „G.B. AMANET”
            [12.35, 3.15, .14, 12.2, .38, .16, 'vop', '#1b1d21'],
            // brâul roșu sub mezanin
            [12.35, 4.85, .06, 12.2, .12, .06, 'vop', '#9e2a26'],
            // panouri romboidale beige între ferestre
            ...braie(24.7, N1 - 1, Y1 + PAS1 - .82, PAS1, '#d8d2c6'),
            ...sir(4, i => [5.6 + i * 5.0, 12.2, .02, .45, 7.2, .03, 'ten', '#b4ac9e']),
          ],
        },
        // Latura 1: SW spre intersecție (lungime ~13.3 m)
        1: {
          goluri: [
            [1.6, 4.6, .4, 3.0, {c: '#202226', canat: 2, vit: 1}],
            [5.4, 8.2, .4, 3.0, {c: '#a82e2a', canat: 2}, 'u'],
            [9.0, 11.8, .4, 3.0, {c: '#202226', canat: 2, vit: 1}],
            ...fereastraCol(1.8, 4.2, N1 - 1, Y1 + PAS1, PAS1, '#e6e8e6', 1.25, 2),
            ...fereastraCol(6.0, 8.4, N1 - 1, Y1 + PAS1, PAS1, '#dcded9', 1.25, 2),
            ...fereastraCol(9.8, 11.8, N1 - 1, Y1 + PAS1, PAS1, '#e6e8e6', 1.25, 2),
          ],
          cutii: [
            [6.65, 3.15, .14, 6.5, .38, .16, 'vop', '#1b1d21'],
            [6.65, 4.85, .06, 6.5, .12, .06, 'vop', '#9e2a26'],
            ...braie(13.3, N1 - 1, Y1 + PAS1 - .82, PAS1, '#d8d2c6'),
          ],
        },
        // Latura 2: SE spre Strada București / chioșc (poza_0325) — lungime ~24.7 m
        2: {
          goluri: [
            ...sir(4, i => [2.2 + i * 5.2, 5.4 + i * 5.2, 3.55, 4.65, {c: '#a6302a', canat: 3, ad: .12}]),
            ...fereastraCol(2.2, 4.6, N1 - 1, Y1 + PAS1, PAS1, '#e6e8e6', 1.25, 2),
            ...fereastraCol(7.8, 10.4, N1 - 1, Y1 + PAS1, PAS1, '#dcded9', 1.25, 2),
            ...fereastraCol(13.4, 16.0, N1 - 1, Y1 + PAS1, PAS1, '#e8e8e4', 1.25, 3),
            ...fereastraCol(18.8, 21.6, N1 - 1, Y1 + PAS1, PAS1, '#dcded9', 1.25, 2),
          ],
          cutii: [
            [12.35, 4.85, .06, 12.2, .12, .06, 'vop', '#9e2a26'],
            ...braie(24.7, N1 - 1, Y1 + PAS1 - .82, PAS1, '#d8d2c6'),
          ],
        },
        // Latura 3: NE
        3: {
          goluri: [
            ...fereastraCol(2.4, 4.8, N1, Y1, PAS1, '#e6e8e6', 1.25, 2),
            ...fereastraCol(7.8, 10.2, N1, Y1, PAS1, '#dcded9', 1.25, 2),
          ],
          cutii: braie(13.3, N1, Y1 - .82, PAS1, '#d8d2c6'),
        },
      },
    },
    // Chioșcul alb/gri cu vitrină din fața blocului (poza_0325)
    {
      id: 'lv_chiosc',
      P: [[318.2, 324.2], [315.4, 327.3], [321.2, 332.5], [324.0, 329.4]].map(([x, z]) => L1(x, z)),
      H: 3.3,
      per: ['vop', '#d8dad5'],
      soclu: [.35, '#8c8882', 'bet'],
      acop: [{t: 'terasa', atic: .18, am: 'vop', ac: '#3f4542'}],
      lat: {
        0: {goluri: [[.6, 3.6, .9, 2.5, {c: '#363c38', canat: 3, vit: 1}]]},
        1: {goluri: [[.8, 3.2, .9, 2.5, {c: '#363c38', canat: 2, vit: 1}], [4.0, 6.4, .9, 2.5, {c: '#363c38', canat: 2, vit: 1}]]},
        2: {goluri: [[.6, 3.6, .9, 2.5, {c: '#363c38', canat: 3, vit: 1}]]},
        3: {goluri: [[1.2, 3.6, .9, 2.5, {c: '#363c38', canat: 2, vit: 1}]]},
      },
    },
  ],
  anume({z, K}) {
    // Trepte exterioare din beton cu balustradă neagră pe colțul Las Vegas (poza_4313)
    const st = L1(306.8, 316.5);
    for (let i = 0; i < 4; i++) {
      cut(z, K, st[0] - i * .34, .55 - i * .14, st[1] - i * .26, 1.15, .08, .18, S.BETON, '#9e9990', -42);
    }
    // Firma neagră luminoasă „LAS VEGAS” în console (bandă aurie discretă)
    const f = L1(315.4, 310.2);
    cut(z, K, f[0] - 4.4, 3.35, f[1] - 4.9, 3.2, .06, .08, S.VOPSEA, '#d9b543', -42);
    // Bollarzi de beton pe marginea trotuarului din fața chioșcului (poza_0325)
    for (let i = 0; i < 6; i++) {
      const p = L1(313.8 + i * 2.1, 329.8 + i * 1.9);
      bollard(z, K, p[0], p[1], .12);
    }
  },
};

// ================================================ 2. bs_bloc_7789 (b[7789])
// Blocul P+7 de pe dreapta din poza_0325.jpg: scări exterioare roșii-teracotă, intrare roșie și salcie plângătoare
const O2 = [344.3, 341.5], L2 = mk(O2, 0);
const P2 = [[346.2, 339.2], [339.0, 332.5], [329.9, 342.3], [344.8, 356.0], [356.8, 343.1], [349.1, 336.1]].map(([x, z]) => L2(x, z));
const PAS2 = 2.68, Y2 = 4.6, N2 = 7;

const bsBloc7789 = {
  id: 'bs_bloc_7789',
  o: O2,
  az: 0,
  faraFise: 1,
  inloc: [7789],
  faraFirme: [],
  goleste: [
    [[347.5, 334.5], [338.2, 330.8], [327.8, 342.8], [344.8, 358.2], [358.8, 343.0]].map(([x, z]) => L2(x, z)),
  ],
  sol: [
    {m: 'pavele', h: .12, c: '#bdb7ae', p: [[328.5, 343.0], [344.8, 357.8], [357.8, 343.6], [350.5, 336.8]].map(([x, z]) => L2(x, z))},
  ],
  linii: [],
  garduri: [],
  ziduri: [],
  pomi: [
    // Salcia plângătoare și arborele din dreapta intrării (poza_0325)
    [1, ...L2(354.6, 350.2), 108],
    [4, ...L2(337.2, 349.2), 78],
  ],
  obiecte: [
    ['cos', ...L2(342.8, 355.6), 0, 1, .12],
  ],
  cladiri: [
    {
      id: 'b7789',
      P: P2,
      H: 23.7,
      per: ['ten', '#d0cabd'],
      soclu: [.9, '#a6a096', 'bet'],
      acop: [{t: 'terasa', atic: .42, am: 'ten', ac: '#b3ada1'}],
      lat: {
        // Latura 2: fața lungă spre SW / Strada București (poza_0325) — lungime ~20.2 m
        2: {
          goluri: [
            // portalul de intrare cu tâmplărie roșie
            [8.4, 11.4, .4, 3.25, {c: '#a82824', canat: 3}, 'u'],
            ...fereastraCol(2.0, 4.4, N2, Y2, PAS2, '#e6e8e6', 1.26, 2),
            ...fereastraCol(8.8, 11.0, N2, Y2, PAS2, '#d8dad5', 1.26, 2),
            ...fereastraCol(14.8, 17.6, N2, Y2, PAS2, '#e6e8e6', 1.26, 3),
          ],
          cutii: [
            // bandă roșie-teracotă peste ușa de intrare
            [9.9, 3.45, .14, 1.9, .18, .22, 'vop', '#a82824'],
            ...braie(20.2, N2, Y2 - .82, PAS2, '#bdb6a8'),
          ],
        },
        // Latura 3: SE — lungime ~17.6 m
        3: {
          goluri: [
            ...fereastraCol(2.2, 4.6, N2, Y2, PAS2, '#e6e8e6', 1.26, 2),
            ...fereastraCol(7.8, 10.2, N2, Y2, PAS2, '#dcded9', 1.26, 2),
            ...fereastraCol(13.0, 15.2, N2, Y2, PAS2, '#e6e8e6', 1.26, 2),
          ],
          cutii: braie(17.6, N2, Y2 - .82, PAS2, '#bdb6a8'),
        },
        1: {
          goluri: [
            ...fereastraCol(2.4, 4.8, N2, Y2, PAS2, '#dcded9', 1.26, 2),
            ...fereastraCol(8.2, 10.6, N2, Y2, PAS2, '#e6e8e6', 1.26, 2),
          ],
        },
        0: {goluri: fereastraCol(2.0, 4.4, N2, Y2, PAS2, '#e6e8e6', 1.26, 2)},
        4: {goluri: fereastraCol(2.0, 4.4, N2, Y2, PAS2, '#dcded9', 1.26, 2)},
        5: {goluri: fereastraCol(2.0, 4.4, N2, Y2, PAS2, '#e6e8e6', 1.26, 2)},
      },
    },
  ],
  anume({z, K}) {
    // Scările exterioare proeminente în teracotă-roșiatică (foarte vizibile în poza_0325)
    const F = latura(K.la(...L2(329.9, 342.3)), K.la(...L2(344.8, 356.0)));
    F.cut(z, 9.9, .62, .78, 1.75, .62, .78, S.TENCUIALA, rgb('#b8604f'));
    for (let i = 0; i < 6; i++) {
      F.cut(z, 9.9, 1.12 - i * .19, 1.62 + i * .28, 1.55, .10, .18, S.BETON, rgb('#a85646'));
    }
    // Parapet scări stânga/dreapta
    F.cut(z, 8.2, .85, 2.1, .09, .55, .95, S.TENCUIALA, rgb('#9e4c3e'));
    F.cut(z, 11.6, .85, 2.1, .09, .55, .95, S.TENCUIALA, rgb('#9e4c3e'));
    // Bollarzi de beton pe trotuar
    for (let i = 0; i < 5; i++) {
      const p = L2(332.5 + i * 2.8, 346.2 + i * 2.5);
      bollard(z, K, p[0], p[1], .12);
    }
  },
};

// ================================================ 3. bs_libra_bank (b[7781], b[7784])
// Blocul P+4 din colțul poza_0107.jpg: benzi de cărămidă teracotă și crem, parter negru „LIBRA INTERNET BANK”
const O3 = [402.2, 367.8], L3 = mk(O3, 0);
const P3 = [[399.7, 352.4], [386.7, 367.7], [404.8, 383.1], [417.8, 367.8]].map(([x, z]) => L3(x, z));
const PAS3 = 2.75, Y3 = 4.45, N3 = 4;

const bsLibraBank = {
  id: 'bs_libra_bank',
  o: O3,
  az: 0,
  faraFise: 1,
  inloc: [7781, 7784],
  faraFirme: [],
  goleste: [
    [[399.7, 350.8], [384.5, 367.5], [404.8, 385.0], [419.6, 367.8]].map(([x, z]) => L3(x, z)),
  ],
  sol: [
    {m: 'pavele', h: .12, c: '#c4bfb6', p: [[385.2, 367.6], [404.8, 384.4], [418.8, 367.8], [410.0, 360.2]].map(([x, z]) => L3(x, z))},
  ],
  linii: [],
  garduri: [],
  ziduri: [],
  pomi: [
    // arborii înalți din dreapta / spatele colțului (poza_0107)
    [4, ...L3(388.2, 373.8), 112],
    [12, ...L3(419.2, 364.2), 106],
  ],
  obiecte: [
    ['cos', ...L3(405.8, 383.8), 0, 1, .12],
  ],
  cladiri: [
    {
      id: 'libra_bloc',
      P: P3,
      H: 15.2,
      per: ['ten', '#dfd6c6'],
      acop: [{t: 'terasa', atic: .4, am: 'ten', ac: '#b0a695'}],
      lat: {
        // Latura 1: fața de colț spre intersecție (poza_0107) — lungime ~23.8 m
        1: {
          goluri: [
            // parter „LIBRA INTERNET BANK”
            [2.0, 7.6, .35, 3.1, {c: '#26292c', canat: 3, vit: 1}],
            [8.4, 12.2, .35, 3.1, {c: '#e6e8ea', canat: 2}, 'u'],
            [13.4, 18.4, .35, 3.1, {c: '#26292c', canat: 3, vit: 1}],
            [19.2, 22.0, .35, 3.1, {c: '#a82e30', canat: 2}, 'u'],
            // ferestre orizontale crem-alb cu panouri de cărămidă între ele
            ...fereastraCol(2.2, 6.2, N3, Y3, PAS3, '#e8e8e4', 1.28, 3),
            ...fereastraCol(8.8, 13.0, N3, Y3, PAS3, '#dcdad4', 1.28, 3),
            ...fereastraCol(15.6, 19.6, N3, Y3, PAS3, '#e8e8e4', 1.28, 3),
          ],
          cutii: [
            // fascia neagră-antracit LIBRA BANK
            [9.8, 3.15, .14, 9.6, .62, .16, 'vop', '#2d3034'],
            // copertina mică roșie a magazinului lateral
            [20.6, 3.05, .28, 2.2, .22, .32, 'vop', '#a82e30'],
            // panourile caracteristice din cărămidă teracotă (poza_0107)
            [7.4, 9.6, .08, 1.35, 5.4, .10, 'car', '#b66e4e'],
            [14.3, 9.6, .08, 1.35, 5.4, .10, 'car', '#b66e4e'],
            [21.0, 9.6, .08, 1.65, 5.4, .10, 'car', '#b66e4e'],
            ...braie(23.8, N3, Y3 - .75, PAS3, '#ece4d4'),
          ],
        },
        // Latura 2: SE (lungime ~20.1 m)
        2: {
          goluri: [
            [1.8, 5.6, .35, 3.1, {c: '#a82e30', canat: 2, vit: 1}],
            ...fereastraCol(2.0, 5.4, N3, Y3, PAS3, '#e8e8e4', 1.28, 3),
            ...fereastraCol(8.4, 11.8, N3, Y3, PAS3, '#dcdad4', 1.28, 3),
            ...fereastraCol(14.6, 17.8, N3, Y3, PAS3, '#e8e8e4', 1.28, 3),
          ],
          cutii: [
            [3.7, 3.05, .28, 2.3, .22, .32, 'vop', '#a82e30'],
            [6.8, 9.6, .08, 1.25, 5.4, .10, 'car', '#b66e4e'],
            [13.2, 9.6, .08, 1.25, 5.4, .10, 'car', '#b66e4e'],
            ...braie(20.1, N3, Y3 - .75, PAS3, '#ece4d4'),
          ],
        },
        // Latura 0: NW
        0: {
          goluri: [
            ...fereastraCol(2.2, 5.6, N3, Y3, PAS3, '#dcdad4', 1.28, 3),
            ...fereastraCol(9.2, 12.6, N3, Y3, PAS3, '#e8e8e4', 1.28, 3),
            ...fereastraCol(15.2, 18.0, N3, Y3, PAS3, '#dcdad4', 1.28, 2),
          ],
          cutii: braie(20.1, N3, Y3 - .75, PAS3, '#ece4d4'),
        },
        // Latura 3: NE
        3: {
          goluri: [
            ...fereastraCol(2.8, 6.2, N3, Y3, PAS3, '#e8e8e4', 1.28, 3),
            ...fereastraCol(10.0, 13.4, N3, Y3, PAS3, '#dcdad4', 1.28, 3),
            ...fereastraCol(16.6, 19.6, N3, Y3, PAS3, '#e8e8e4', 1.28, 2),
          ],
          cutii: braie(23.8, N3, Y3 - .75, PAS3, '#ece4d4'),
        },
      },
    },
  ],
  anume({z, K}) {
    // Bandă subțire roșie pe fascia LIBRA (logo)
    const F = latura(K.la(...L3(386.7, 367.7)), K.la(...L3(404.8, 383.1)));
    F.cut(z, 5.2, 3.18, .31, 1.4, .22, .02, S.VOPSEA, rgb('#b63234'));
    // Bollarzi de beton pe trotuarul din colț (poza_0107)
    for (let i = 0; i < 6; i++) {
      const p = L3(387.8 + i * 3.1, 369.5 + i * 2.6);
      bollard(z, K, p[0], p[1], .12);
    }
  },
};

// ================================================ 4. bs_turn_10et (b[7816], b[7811], b[7810])
// Turnul P+10 cu balcoane piersică și perete cu forme geometrice (poza_5811 + poza_9247), hala albă cu ferestre roșii și magazia de tablă
const O4 = [256.4, 432.5], L4 = mk(O4, 0);
const P4 = [
  [261.3, 427.0], [253.8, 420.1], [248.5, 425.8], [249.9, 427.1],
  [244.6, 432.8], [250.1, 437.8], [252.6, 435.2], [255.6, 438.1],
  [253.8, 440.0], [258.6, 444.4], [265.5, 437.0], [263.7, 435.4],
  [268.7, 430.0], [263.2, 424.9],
].map(([x, z]) => L4(x, z));
const P4H = [[253.3, 446.8], [241.2, 436.1], [220.5, 459.5], [232.7, 470.2]].map(([x, z]) => L4(x, z));
const P4M = [[239.9, 422.8], [235.8, 424.2], [238.2, 431.1], [242.2, 429.7]].map(([x, z]) => L4(x, z));
const PAS4 = 2.75, Y4 = 3.9, N4 = 10;

const bsTurn10et = {
  id: 'bs_turn_10et',
  o: O4,
  az: 0,
  faraFise: 1,
  inloc: [7816, 7811, 7810],
  faraFirme: [],
  goleste: [
    [[254.0, 418.8], [234.8, 423.6], [237.5, 434.0], [219.0, 459.5], [232.7, 471.5], [254.5, 447.2], [270.0, 430.0]].map(([x, z]) => L4(x, z)),
  ],
  sol: [
    {m: 'asfalt_vechi', h: .04, c: '#7a7775', p: [[243.5, 434.5], [256.8, 446.0], [241.5, 435.5], [237.0, 433.5]].map(([x, z]) => L4(x, z))},
  ],
  linii: [],
  garduri: [],
  ziduri: [],
  pomi: [
    // arborii din dreapta / stânga din poza_9247
    [4, ...L4(269.6, 444.2), 94],
    [12, ...L4(236.2, 435.6), 72],
  ],
  obiecte: [
    // mașini parcate lângă bloc și hala albă (poza_9247), departe de e[943]
    ['hatch', ...L4(253.8, 446.2), 48, 1, .04, '#e0c628'],
    ['furgon', ...L4(250.2, 449.5), 48, 1, .04, '#ecece8'],
    ['sedan', ...L4(261.2, 444.5), 138, 1, .04, '#4e5256'],
    ['hatch', ...L4(232.8, 450.2), 48, 1, .04, '#23262b'],
    ['hatch', ...L4(229.0, 454.5), 48, 1, .04, '#7d8488'],
  ],
  cladiri: [
    // Turnul P+10 (b[7816]) — alb-crem cu soclu ocru-galben și accente piersică (poza_5811 + poza_9247)
    {
      id: 'turn10',
      P: P4,
      H: 32.2,
      per: ['ten', '#ebe5d8'],
      soclu: [3.2, '#deb862', 'ten'],
      acop: [{t: 'terasa', atic: .45, am: 'ten', ac: '#c8c0b2'}],
      lat: {
        // fața NW / spre poza_5811: balcoane cu benzi piersică
        1: {
          goluri: fereastraCol(2.0, 5.2, N4, Y4, PAS4, '#e8e8e6', 1.32, 3),
          cutii: braie(7.8, N4, Y4 - .75, PAS4, '#d89a74', 0, .18),
        },
        4: {
          goluri: fereastraCol(2.0, 5.4, N4, Y4, PAS4, '#dcded9', 1.32, 3),
          cutii: braie(7.8, N4, Y4 - .75, PAS4, '#d89a74', 0, .18),
        },
        // calcanul cu triunghiuri geometrice verde-salv/kaki (poza_9247)
        9: {
          goluri: [],
          cutii: [
            [3.2, 11.0, .06, 2.9, 3.6, .04, 'ten', '#a8b09c'],
            [3.2, 18.2, .06, 2.9, 3.4, .04, 'ten', '#b4a488'],
            [3.2, 25.0, .06, 2.9, 3.2, .04, 'ten', '#a8b09c'],
          ],
        },
        10: {
          goluri: fereastraCol(1.8, 4.8, N4, Y4, PAS4, '#e8e8e6', 1.3, 2),
        },
        12: {
          goluri: fereastraCol(1.8, 5.2, N4, Y4, PAS4, '#e8e8e6', 1.3, 3),
          cutii: braie(7.6, N4, Y4 - .75, PAS4, '#d89a74', 0, .18),
        },
      },
    },
    // Hala albă cu 2 niveluri, brâu maro și ferestre cu grilaj roșu (b[7810], poza_9247)
    {
      id: 'hala_7810',
      P: P4H,
      H: 7.6,
      per: ['ten', '#e6e3dc'],
      soclu: [.4, '#a29c92', 'bet'],
      acop: [{t: 'terasa', atic: .32, am: 'ten', ac: '#c8c4bc'}],
      lat: {
        // fața lungă NE (spre alee / poza_9247) — lungime ~16.2 m
        0: {
          goluri: [
            [6.4, 9.6, .1, 2.9, {c: '#a84436', canat: 2}, 'u'],
            [1.6, 5.6, 1.0, 2.8, {c: '#a64234', canat: 4, ad: .12}],
            [10.4, 14.8, 1.0, 2.8, {c: '#a64234', canat: 4, ad: .12}],
            // bandă continuă ferestre etaj
            [1.0, 15.2, 4.6, 6.1, {c: '#c8cfd4', canat: 8, ad: .12}],
          ],
          cutii: [
            // brâul maro orizontal caracteristic
            [8.1, 3.45, .08, 8.0, .38, .08, 'vop', '#6e5245'],
            // copertină subțire deasupra ușii roșii
            [8.0, 3.1, .35, 1.9, .08, .4, 'vop', '#4b3b34'],
          ],
        },
        // fața lungă SE — lungime ~31.3 m
        1: {
          goluri: [
            ...sir(4, i => [2.2 + i * 7.0, 7.6 + i * 7.0, 1.0, 2.8, {c: '#a64234', canat: 4, ad: .12}]),
            [1.6, 29.6, 4.6, 6.1, {c: '#c8cfd4', canat: 12, ad: .12}],
          ],
          cutii: [
            [15.6, 3.45, .08, 15.5, .38, .08, 'vop', '#6e5245'],
          ],
        },
        2: {
          goluri: [[2.0, 14.0, 4.6, 6.1, {c: '#c8cfd4', canat: 6, ad: .12}]],
          cutii: [[8.1, 3.45, .08, 8.0, .38, .08, 'vop', '#6e5245']],
        },
        3: {
          goluri: [[2.0, 29.0, 4.6, 6.1, {c: '#c8cfd4', canat: 10, ad: .12}]],
          cutii: [[15.6, 3.45, .08, 15.5, .38, .08, 'vop', '#6e5245']],
        },
      },
    },
    // Magazia / țarcul gri de tablă ondulată (b[7811], poza_9247)
    {
      id: 'magazie_7811',
      P: P4M,
      H: 2.8,
      per: ['tab', '#8f969a'],
      acop: [{t: 'terasa', atic: .12, am: 'tab', ac: '#6e7578'}],
      lat: {
        0: {goluri: [[1.2, 2.8, .9, 2.1, {c: '#4e5458', canat: 2}]]},
      },
    },
  ],
  anume({z, K}) {
    // Clopotele de reciclare (albastru, galben, verde) vizibile în poza_5811
    const bins = [
      [253.0, 421.8, '#2864b8'],
      [251.4, 423.4, '#e0b828'],
      [249.8, 425.0, '#2a8c54'],
    ];
    for (const [bx, bz, c] of bins) {
      const [x, q] = K.la(...L4(bx, bz));
      z.strung(x, q, [[.62, .02], [.58, .5], [.48, 1.25], [.32, 1.62], [0, 1.66]], 10, S.VOPSEA, rgb(c));
    }
  },
};

export const bucurestiSud = [bsLasVegas, bsBloc7789, bsLibraBank, bsTurn10et];
