// Zona Registrul Auto Român (RAR) Teleorman & Vulcanizare, partea de vest a Șoselei Alexandria-Pitești (e[215]).
// Reconstruit după poze_8192_west, poze_8183_west, poza_8190, poza_8182, poza_8187.
import {S} from '../materiale.js';
import '../desene_pitesti.js';
import {fete} from './iesire.js';

const O = [1410, -1425];
const M = (x, z) => [O[1] - z, x - O[0]];

// Cadru local al clădirii b[2167] (RAR Teleorman), aliniat pe colțurile exacte din data/oras.json:
// p0 = (1391.5, -1464.3) NE, p1 = (1368.8, -1460.6) NW, p2 = (1374.9, -1422.2) SW, p3 = (1397.6, -1425.8) SE
const RAR_NE = [1391.5, -1464.3];
const RAR_SE = [1397.6, -1425.8];
const RAR_SW = [1374.9, -1422.2];
const RAR_CX = 1383.2, RAR_CZ = -1443.2;

// axa u (sud -> nord) de-a lungul fațadei de est; axa n (vest -> est) spre șosea
const rarU_dx = RAR_NE[0] - RAR_SE[0], rarU_dz = RAR_NE[1] - RAR_SE[1];
const RAR_W = Math.hypot(rarU_dx, rarU_dz); // ~38.98 m
const rarUx = rarU_dx / RAR_W, rarUz = rarU_dz / RAR_W;
const rarNx = -rarUz, rarNz = rarUx; // spre est (+x)
const RAR_D = Math.hypot(RAR_SE[0] - RAR_SW[0], RAR_SE[1] - RAR_SW[1]); // ~23.02 m
const RAR_ANG = Math.atan2(-rarUz, rarUx);

// Punct mondial (u: -W/2..+W/2 sud->nord, n: -D/2..+D/2 vest->est)
const rarPt = (u, n) => [RAR_CX + rarUx * u + rarNx * n, RAR_CZ + rarUz * u + rarNz * n];

// Helper pentru un segment de panou dublu-față centrat în (x, z), cu lungime L și orientare (ux, uz)
const pan = (x, z, L, ux, uz) => [M(x - ux * L / 2, z - uz * L / 2), M(x + ux * L / 2, z + uz * L / 2)];

// Camioanele VAN TOL din parcarea de sud (poze 8192_west & 8183_west)
// Orientate aproximativ vest->est, ușor spre nord-est
const VT_ANG = 0.14;
const vtUx = Math.cos(VT_ANG), vtUz = -Math.sin(VT_ANG); // înainte (spre est-nord-est)
const vtNx = -vtUz, vtNz = vtUx; // dreapta (spre sud-est)

const VT_RIG1_TRUCK = {cx: 1413.5, cz: -1409.5, L: 8.1, W: 2.48, H: 2.72, yBox: 1.08, cab: true};
const VT_RIG1_TRAILER = {cx: 1403.5, cz: -1408.1, L: 7.7, W: 2.48, H: 2.72, yBox: 1.08, cab: false};
const VT_RIG2_TRUCK = {cx: 1388.5, cz: -1406.0, L: 7.9, W: 2.48, H: 2.72, yBox: 1.08, cab: true};

const vtSideFirme = (box) => {
  const halfW = box.W / 2 + 0.04; // exact +0.04m peste peretele caroseriei
  const lx0 = -box.L / 2 + 0.15, lx1 = box.L / 2 - 0.15;
  const p = (u, n) => M(box.cx + vtUx * u + vtNx * n, box.cz + vtUz * u + vtNz * n);
  return [
    {pct: [p(lx0, halfW), p(lx1, halfW)], w: lx1 - lx0, h: box.H - 0.12, y: box.yBox + 0.06, d: 'vantol'},
    {pct: [p(lx1, -halfW), p(lx0, -halfW)], w: lx1 - lx0, h: box.H - 0.12, y: box.yBox + 0.06, d: 'vantol'}
  ];
};

// Coordonate semne stradale
const VULC = {x: 1446.5, z: -1381.0, L: 3.1, H: 2.0, y: 1.35, ux: 0.94, uz: 0.34};
const SAME = {x: 1437.5, z: -1379.2, L: 1.5, H: 1.05, y: 1.0, ux: 0.94, uz: 0.34};
const TOTEM = {x: 1445.5, z: -1458.0, L: 1.35, H: 4.5, y: 0.08, ux: rarNx, uz: rarNz};
const ALEX_SIGN = {x: 1461.5, z: -1342.0, L: 2.1, H: 0.65, y: 1.65, ux: 0.991, uz: -0.134};

// Gardul perimetral de plasă RAR
const FENCE_RAR = [
  [1352, -1494], [1446, -1494],
  [1446, -1450] // pauză între -1450 și -1436 pentru intrarea e[214]
];
const FENCE_RAR_2 = [
  [1446, -1436], [1446, -1399],
  [1352, -1399], [1352, -1494]
];

export const pitestiRar = [{
  id: 'pitesti_rar',
  o: O,
  az: 0,
  inloc: [2167],
  goleste: [
    // Curtea RAR Teleorman (fără a atinge șoseaua e[215])
    [[1344, -1506], [1454, -1506], [1459, -1395], [1344, -1395]].map(p => M(...p)),
    // Colțul de pietriș de la intersecția cu drumul de vest
    [[1426, -1394], [1463, -1394], [1465, -1362], [1426, -1362]].map(p => M(...p))
  ],
  sol: [
    // Platformă mare betonată RAR
    {
      m: 'beton', h: 0.04, c: '#b4b1a7',
      p: [[1352, -1494], [1446, -1494], [1446, -1399], [1352, -1399]].map(p => M(...p))
    },
    // Zona de parcare/asfalt în fața RAR
    {
      m: 'asfalt_vechi', h: 0.052, c: '#8c8d88',
      p: [[1397, -1478], [1445, -1478], [1445, -1403], [1397, -1403]].map(p => M(...p))
    },
    // Acostament cu pietriș la ieșirea pe drumul de vest
    {
      m: 'pietris', h: 0.03, c: '#b8af9b',
      p: [[1430, -1391], [1460, -1391], [1462, -1367], [1442, -1367], [1430, -1382]].map(p => M(...p))
    }
  ],
  // Gardurile de plasă perimetrale (cu gol la intrarea e[214])
  garduri: [
    {t: 'mesh', h: 2.0, c: '#6e7573', p: FENCE_RAR.map(p => M(...p))},
    {t: 'mesh', h: 2.0, c: '#6e7573', p: FENCE_RAR_2.map(p => M(...p))}
  ],
  // Copaci foioși lângă gardul de beton din vest și pe marginea de sud
  pomi: [
    [4, 1404, -1350, 96],
    [12, 1392, -1344, 108],
    [4, 1378, -1342, 88],
    [5, 1364, -1340, 102],
    [4, 1451, -1349, 76],
    [12, 1425, -1349, 82]
  ].map(([k, x, z, h]) => [k, ...M(x, z), h]),
  // Vehicule parcate și tufe valide din strada.js
  obiecte: [
    ['furgon', ...M(1426, -1476), -Math.PI / 2 + 0.14, 1, 0, '#eef0ec'],
    ['furgon', ...M(1421, -1475.3), -Math.PI / 2 + 0.14, 1, 0, '#e8ebe6'],
    ['sedan', ...M(1408, -1454), Math.PI * 0.5 + 0.14, 1, 0, '#2c333c'],
    ['hatch', ...M(1406, -1447), Math.PI * 0.5 + 0.14, 1, 0, '#444a52'],
    ['tufis', ...M(1449, -1366), 40, 1.15],
    ['tufis', ...M(1454, -1358), 110, 1.3],
    ['tufis', ...M(1434, -1357), 20, 1.0],
    ['tufis', ...M(1414, -1354), 175, 1.25],
    ['tufis', ...M(1396, -1349), 80, 1.1],
    ['tufis', ...M(1382, -1346), 140, 1.2],
    ['tufis', ...M(1450, -1397), 65, 0.9]
  ],
  firme: fete([
    // Fațada de est a clădirii RAR Teleorman: logo R sus-stânga și firma Registrul Auto Român
    {
      pct: [M(...rarPt(-RAR_W / 2 + 3.2, RAR_D / 2 + 0.16)), M(...rarPt(-RAR_W / 2 + 6.4, RAR_D / 2 + 0.16))],
      w: 3.2, h: 1.55, y: 6.12, d: 'rar_logo'
    },
    {
      pct: [M(...rarPt(2.5, RAR_D / 2 + 0.16)), M(...rarPt(15.5, RAR_D / 2 + 0.16))],
      w: 13.0, h: 1.35, y: 6.22, d: 'rar_firma'
    },
    // Emblemă R și pe colțul de sud (vizibilă clar venind dinspre sud pe e[215])
    {
      pct: [M(...rarPt(-RAR_W / 2 - 0.16, RAR_D / 2 - 4.4)), M(...rarPt(-RAR_W / 2 - 0.16, RAR_D / 2 - 1.4))],
      w: 3.0, h: 1.45, y: 6.15, d: 'rar_logo'
    },
    // Totemul vertical RAR Teleorman (dublu-față)
    {pct: pan(TOTEM.x, TOTEM.z, TOTEM.L, TOTEM.ux, TOTEM.uz), w: TOTEM.L, h: TOTEM.H, y: TOTEM.y, d: 'rar_totem', dublu: 1},
    // Panoul VULCANIZARE ← 100 m (dublu-față)
    {pct: pan(VULC.x, VULC.z, VULC.L, VULC.ux, VULC.uz), w: VULC.L, h: VULC.H, y: VULC.y, d: 'vulcanizare_pit', dublu: 1},
    // Indicatorul SAMEDAY CURIER ← (dublu-față)
    {pct: pan(SAME.x, SAME.z, SAME.L, SAME.ux, SAME.uz), w: SAME.L, h: SAME.H, y: SAME.y, d: 'sameday_pit', dublu: 1},
    // Indicatorul de intrare în Alexandria (dublu-față)
    {pct: pan(ALEX_SIGN.x, ALEX_SIGN.z, ALEX_SIGN.L, ALEX_SIGN.ux, ALEX_SIGN.uz), w: ALEX_SIGN.L, h: ALEX_SIGN.H, y: ALEX_SIGN.y, d: 'alexandria_intrare', dublu: 1},
    // Fețele laterale VAN TOL pentru camioanele și remorca parcate
    ...vtSideFirme(VT_RIG1_TRUCK),
    ...vtSideFirme(VT_RIG1_TRAILER),
    ...vtSideFirme(VT_RIG2_TRUCK)
  ]),

  anume({z, det, S: SS, hex}) {
    const V = SS.VOPSEA, B = SS.BETON, T = SS.TABLA;
    const colPanou = hex('#e2e2de');      // panouri alb-gri RAR
    const colAntracit = hex('#2d3035');   // benzi groase antracit RAR
    const colGeam = hex('#1d2732');       // perete cortină sticlă fumurie
    const colAlu = hex('#b8bcbe');        // montanți aluminiu
    const colAluInchis = hex('#555a60');
    const colAlb = hex('#f0f1ed');
    const colAlbastruPoarta = hex('#2d5e96');
    const colRosu = hex('#c42228');
    const colVerdeLime = hex('#38b32c');
    const colCauciuc = hex('#1a1c1e');
    const colBetonGard = hex('#9e9a8f');
    const colStalpBeton = hex('#8d8b84');

    // Helper cutie în cadrul RAR (u: sud->nord, n: vest->est)
    const rBox = (u, y, n, hu, hy, hn, mat, c, q = z) => {
      const p = rarPt(u, n);
      q.cutie(p[0], y, p[1], RAR_ANG, hu, hy, hn, mat, c);
    };

    // --------------------------------------------------------- 1. Clădirea principală RAR Teleorman (b[2167])
    // Soclu și volum principal alb-gri (h = 7.6m)
    rBox(0, 0.14, 0, RAR_W / 2 + 0.15, 0.14, RAR_D / 2 + 0.15, B, hex('#9ea09b'));
    rBox(0, 3.82, 0, RAR_W / 2, 3.68, RAR_D / 2, V, colPanou);

    // Cele două benzi orizontale antracit (între etaje și bordură atic — subțiri ca în poza 8192_west)
    rBox(0, 3.68, RAR_D / 2 + 0.025, RAR_W / 2 + 0.04, 0.22, 0.035, V, colAntracit);
    rBox(0, 7.42, RAR_D / 2 + 0.025, RAR_W / 2 + 0.04, 0.24, 0.035, V, colAntracit);
    // Returul benzilor pe fațadele de sud și nord
    rBox(-RAR_W / 2 - 0.025, 3.68, 0, 0.035, 0.22, RAR_D / 2 + 0.04, V, colAntracit);
    rBox(-RAR_W / 2 - 0.025, 7.42, 0, 0.035, 0.24, RAR_D / 2 + 0.04, V, colAntracit);
    rBox(RAR_W / 2 + 0.025, 3.68, 0, 0.035, 0.22, RAR_D / 2 + 0.04, V, colAntracit);
    rBox(RAR_W / 2 + 0.025, 7.42, 0, 0.035, 0.24, RAR_D / 2 + 0.04, V, colAntracit);
    // Copertină/șorț metalic sus pe acoperiș
    rBox(0, 7.72, 0, RAR_W / 2 + 0.18, 0.08, RAR_D / 2 + 0.18, T, colAluInchis);

    // Pilaștri verticali alb-gri la capetele fațadei de est
    rBox(-RAR_W / 2 + 1.15, 3.85, RAR_D / 2 + 0.05, 1.15, 3.65, 0.07, V, colPanou);
    rBox(RAR_W / 2 - 1.15, 3.85, RAR_D / 2 + 0.05, 1.15, 3.65, 0.07, V, colPanou);

    // Perete cortină din sticlă fumurie pe fațada de est (parter + etaj)
    const cwHalf = RAR_W / 2 - 2.3;
    rBox(0, 1.72, RAR_D / 2 + 0.02, cwHalf, 1.56, 0.03, V, colGeam);
    rBox(0, 5.30, RAR_D / 2 + 0.02, cwHalf, 1.14, 0.03, V, colGeam);

    // Montanți și traverse de aluminiu pe fațada de est
    for (let u = -cwHalf; u <= cwHalf + 0.01; u += 2.45) {
      rBox(u, 1.72, RAR_D / 2 + 0.055, 0.035, 1.58, 0.025, V, colAlu, det);
      rBox(u, 5.30, RAR_D / 2 + 0.055, 0.035, 1.16, 0.025, V, colAlu, det);
    }
    rBox(0, 2.35, RAR_D / 2 + 0.055, cwHalf, 0.03, 0.025, V, colAlu, det);
    rBox(0, 5.35, RAR_D / 2 + 0.055, cwHalf, 0.03, 0.025, V, colAlu, det);

    // Ușă dublă de intrare + mică marchiză de acces spre est
    rBox(4.5, 1.15, RAR_D / 2 + 0.065, 1.4, 1.15, 0.04, V, hex('#14191f'));
    rBox(4.5, 1.15, RAR_D / 2 + 0.09, 0.04, 1.15, 0.025, V, colAlu, det);
    rBox(4.5, 3.22, RAR_D / 2 + 1.05, 2.3, 0.08, 1.05, V, colAntracit);

    // Ferestre mari pe fațada de sud (vizibile în pozele 8192_west și 8183_west)
    rBox(-RAR_W / 2 - 0.02, 1.72, 1.2, 0.03, 1.50, 7.6, V, colGeam);
    rBox(-RAR_W / 2 - 0.02, 5.30, 1.2, 0.03, 1.10, 7.6, V, colGeam);
    for (let n = -6.4; n <= 8.81; n += 2.53) {
      rBox(-RAR_W / 2 - 0.055, 1.72, n, 0.025, 1.52, 0.035, V, colAlu, det);
      rBox(-RAR_W / 2 - 0.055, 5.30, n, 0.025, 1.12, 0.035, V, colAlu, det);
    }

    // Ferestre și uși de hală/inspecție pe fațada de nord și vest
    rBox(RAR_W / 2 + 0.02, 5.30, 0, 0.03, 0.85, 6.5, V, colGeam);
    for (let i = -1; i <= 1; i++) {
      rBox(RAR_W / 2 + 0.02, 1.9, i * 6.0, 0.03, 1.9, 1.85, T, hex('#686d72'));
      rBox(i * 10.0, 1.9, -RAR_D / 2 - 0.02, 2.1, 1.9, 0.03, T, hex('#686d72'));
    }

    // --------------------------------------------------------- 2. Cabina de pază albă & Totemul RAR
    const bx = 1441.2, bz = -1452.5, ba = RAR_ANG;
    z.cutie(bx, 1.28, bz, ba, 1.22, 1.28, 1.22, V, colAlb);
    z.cutie(bx, 2.60, bz, ba, 1.38, 0.08, 1.38, V, hex('#d7d9d4'));
    // Geamuri pe cele 4 laturi ale cabinei de pază
    z.cutie(bx, 1.55, bz, ba, 1.25, 0.48, 0.92, V, colGeam);
    z.cutie(bx, 1.55, bz, ba, 0.92, 0.48, 1.25, V, colGeam);
    // Cadru alb fin peste colțuri
    z.cutie(bx, 1.55, bz, ba, 1.26, 0.04, 0.95, V, colAlb, det);

    // Totemul vertical RAR (miez subțire <= 0.025m ca fete() la ±0.04m să rămână vizibil)
    const totAng = Math.atan2(-TOTEM.uz, TOTEM.ux);
    z.cutie(TOTEM.x, TOTEM.y + TOTEM.H / 2, TOTEM.z, totAng, TOTEM.L / 2, TOTEM.H / 2, 0.022, V, hex('#2d3035'));
    z.cutie(TOTEM.x, 0.06, TOTEM.z, totAng, TOTEM.L / 2 + 0.14, 0.06, 0.24, B, hex('#969893'));

    // --------------------------------------------------------- 3. Poarta albastră culisantă (retractată lângă gard, nu blochează e[214])
    const gx = 1446.1, gz = -1431.2, gLen = 8.4, gH = 1.95;
    const gAng = Math.PI / 2; // paralelă cu gardul de est (nord-sud)
    z.cutie(gx, 0.15, gz, gAng, gLen / 2, 0.06, 0.04, V, colAlbastruPoarta);
    z.cutie(gx, gH, gz, gAng, gLen / 2, 0.05, 0.04, V, colAlbastruPoarta);
    for (let u = -gLen / 2; u <= gLen / 2 + 0.01; u += 0.35) {
      det.cutie(gx, gH / 2 + 0.05, gz + u, gAng, 0.018, gH / 2 - 0.05, 0.018, V, colAlbastruPoarta);
    }
    // Contravântuire triunghiulară de ghidaj (specifică porții culisante din poza 8183_west)
    z.cutie(gx, 1.02, gz + gLen / 2 - 0.65, gAng, 0.04, 0.92, 0.04, V, colAlbastruPoarta);
    det.cutie(gx, 0.98, gz + gLen / 2 + 0.4, gAng + 0.0, 0.03, 0.03, 0.03, V, colAlbastruPoarta);
    // Stâlp ghidaj poartă
    z.cutie(gx, 1.15, gz - gLen / 2 - 0.15, 0, 0.09, 1.15, 0.09, V, colAlbastruPoarta);
    z.cutie(gx, 1.15, gz - gLen / 2 - 10.6, 0, 0.09, 1.15, 0.09, V, colAlbastruPoarta);

    // --------------------------------------------------------- 4. Trei catarge cu steaguri (fața est-sud-est a curții RAR)
    const flags = [
      [1434.2, -1451.8, hex('#2f62a4')],
      [1435.0, -1448.6, hex('#e8edf2')],
      [1435.8, -1445.4, hex('#3d75bf')]
    ];
    for (const [fx, fz, fcol] of flags) {
      z.strung(fx, fz, [[0.055, 0], [0.032, 7.8]], 8, V, colAlu);
      // Steag ușor fluturat
      det.cutie(fx - 0.55, 6.75, fz - 0.12, 0.25, 0.55, 0.85, 0.015, V, fcol);
    }

    // --------------------------------------------------------- 5. Stâlpi înalți de iluminat parcare RAR
    const lamps = [
      [1438, -1488, 0], [1402, -1488, 0], [1362, -1482, -0.4],
      [1438, -1404, 3.1], [1404, -1402, 3.1], [1362, -1410, 2.5],
      [1441, -1440, 1.6]
    ];
    for (const [lx, lz, la] of lamps) {
      z.strung(lx, lz, [[0.10, 0], [0.048, 8.6]], 8, V, colAlu);
      det.cutie(lx + Math.cos(la) * 0.45, 8.75, lz - Math.sin(la) * 0.45, la, 0.55, 0.06, 0.14, V, colAluInchis);
    }

    // --------------------------------------------------------- 6. Cele două camioane + remorcă VAN TOL (alb + verde lime)
    const drawVanTolBox = (b) => {
      const p = (u, n) => [b.cx + vtUx * u + vtNx * n, b.cz + vtUz * u + vtNz * n];
      const ang = Math.atan2(-vtUz, vtUx);
      // Caroserie albă + dungă verde lime la bază (fețele laterale primesc textura 'vantol' din firme)
      const cBox = p(0, 0);
      z.cutie(cBox[0], b.yBox + b.H / 2, cBox[1], ang, b.L / 2, b.H / 2, b.W / 2, V, colAlb);
      z.cutie(cBox[0], b.yBox + 0.46, cBox[1], ang, b.L / 2 + 0.015, 0.46, b.W / 2 + 0.01, V, colVerdeLime);
      // Șasiu negru
      z.cutie(cBox[0], b.yBox - 0.22, cBox[1], ang, b.L / 2 - 0.15, 0.20, b.W / 2 - 0.25, V, colCauciuc);
      // Roți pe osii
      const axles = b.cab ? [-b.L / 2 + 1.85, b.L / 2 + 0.55] : [-b.L / 2 + 1.6, b.L / 2 - 1.6];
      for (const au of axles) {
        for (const sd of [-1, 1]) {
          const wp = p(au, sd * (b.W / 2 - 0.12));
          det.cutie(wp[0], 0.48, wp[1], ang, 0.48, 0.48, 0.18, V, colCauciuc);
        }
      }
      if (b.cab) {
        // Cabină albă de camion
        const cp = p(b.L / 2 + 1.15, 0);
        z.cutie(cp[0], 1.65, cp[1], ang, 1.05, 1.25, b.W / 2 - 0.04, V, colAlb);
        // Bandă verde lime inferioară și bară
        z.cutie(cp[0], 0.72, cp[1], ang, 1.08, 0.34, b.W / 2 - 0.01, V, colVerdeLime);
        // Parbriz întunecat
        const gp = p(b.L / 2 + 2.18, 0);
        z.cutie(gp[0], 2.02, gp[1], ang, 0.06, 0.42, b.W / 2 - 0.16, V, colGeam);
        // Geamuri laterale cabină
        z.cutie(cp[0], 2.0, cp[1], ang, 0.52, 0.38, b.W / 2 - 0.01, V, colGeam);
      }
    };
    drawVanTolBox(VT_RIG1_TRUCK);
    drawVanTolBox(VT_RIG1_TRAILER);
    drawVanTolBox(VT_RIG2_TRUCK);
    // Proțapul de remorcă între VT_RIG1_TRUCK și VT_RIG1_TRAILER
    {
      const dp = [(VT_RIG1_TRUCK.cx + VT_RIG1_TRAILER.cx) / 2, (VT_RIG1_TRUCK.cz + VT_RIG1_TRAILER.cz) / 2];
      det.cutie(dp[0], 0.62, dp[1], Math.atan2(-vtUz, vtUx), 1.35, 0.06, 0.12, V, colAluInchis);
    }

    // --------------------------------------------------------- 7. Panourile stradale de la sud (VULCANIZARE, SAMEDAY, Alexandria)
    // VULCANIZARE ← 100 m: două picioare roșii + miez subțire (half-depth 0.022m)
    const vAng = Math.atan2(-VULC.uz, VULC.ux);
    z.cutie(VULC.x, VULC.y + VULC.H / 2, VULC.z, vAng, VULC.L / 2, VULC.H / 2, 0.022, V, colAlb);
    for (const sd of [-1, 1]) {
      const lx = VULC.x + VULC.ux * sd * (VULC.L / 2 - 0.25);
      const lz = VULC.z + VULC.uz * sd * (VULC.L / 2 - 0.25);
      z.cutie(lx, (VULC.y + VULC.H) / 2, lz, vAng, 0.045, (VULC.y + VULC.H) / 2, 0.045, V, colRosu);
    }

    // SAMEDAY CURIER ←: picioare metalice subțiri + miez subțire
    const sAng = Math.atan2(-SAME.uz, SAME.ux);
    z.cutie(SAME.x, SAME.y + SAME.H / 2, SAME.z, sAng, SAME.L / 2, SAME.H / 2, 0.02, V, colAlb);
    for (const sd of [-1, 1]) {
      const lx = SAME.x + SAME.ux * sd * (SAME.L / 2 - 0.18);
      const lz = SAME.z + SAME.uz * sd * (SAME.L / 2 - 0.18);
      det.cutie(lx, (SAME.y + SAME.H) / 2, lz, sAng, 0.03, (SAME.y + SAME.H) / 2, 0.03, V, colRosu);
    }

    // Indicator intrare municipiul Alexandria (poza_8190)
    const aAng = Math.atan2(-ALEX_SIGN.uz, ALEX_SIGN.ux);
    z.cutie(ALEX_SIGN.x, ALEX_SIGN.y + ALEX_SIGN.H / 2, ALEX_SIGN.z, aAng, ALEX_SIGN.L / 2, ALEX_SIGN.H / 2, 0.02, V, colAlb);
    for (const sd of [-1, 1]) {
      const lx = ALEX_SIGN.x + ALEX_SIGN.ux * sd * (ALEX_SIGN.L / 2 - 0.25);
      const lz = ALEX_SIGN.z + ALEX_SIGN.uz * sd * (ALEX_SIGN.L / 2 - 0.25);
      det.cutie(lx, (ALEX_SIGN.y + ALEX_SIGN.H) / 2, lz, aAng, 0.032, (ALEX_SIGN.y + ALEX_SIGN.H) / 2, 0.032, V, colAlu);
    }

    // --------------------------------------------------------- 8. Gard din plăci prefabricate de beton & anvelopa de tractor (poza_8182 / 8190)
    const concFence = [[1457.5, -1355], [1432, -1351], [1402, -1346], [1372, -1341]];
    for (let i = 0; i < concFence.length - 1; i++) {
      const [x0, z0] = concFence[i], [x1, z1] = concFence[i + 1];
      const len = Math.hypot(x1 - x0, z1 - z0);
      const ang = Math.atan2(-(z1 - z0), x1 - x0);
      z.cutie((x0 + x1) / 2, 1.05, (z0 + z1) / 2, ang, len / 2, 1.05, 0.09, B, colBetonGard);
      const np = Math.max(1, Math.round(len / 2.6));
      for (let j = 0; j <= np; j++) {
        const t = j / np;
        det.cutie(x0 + (x1 - x0) * t, 1.12, z0 + (z1 - z0) * t, ang, 0.11, 1.12, 0.13, B, hex('#8c887e'));
      }
    }
    // Anvelopa mare de tractor rezemată de colțul gardului de beton (poza_8182)
    z.cutie(1457.2, 0.68, -1355.8, 0.2, 0.68, 0.68, 0.22, V, colCauciuc);

    // --------------------------------------------------------- 9. Stâlpi de beton de electricitate pe drumul lateral spre vest
    const poles = [[1435.5, -1388.5], [1412.5, -1376.5], [1388.5, -1363.5], [1365.0, -1350.0]];
    for (const [px, pz] of poles) {
      z.strung(px, pz, [[0.18, 0], [0.11, 9.2]], 6, B, colStalpBeton);
      det.cutie(px, 8.65, pz, 0.45, 0.08, 0.08, 1.15, V, colAluInchis);
    }
  }
}];
