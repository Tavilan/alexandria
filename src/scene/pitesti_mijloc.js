// Șoseaua Alexandria-Pitești — tronsonul de mijloc (nord de RAR + sud de casa VIP):
// 1. Poarta Maramureșeană (vest, z ≈ -1262, poza_8056.jpg): lemn sculptat brun-închis, acoperiș în trepte de șindrilă, gard de scânduri + bannere roșu/alb.
// 2. Turn telecomunicații cu zăbrele roșu-alb (vest, în spatele gardului, poza_8056 / poza_8028 / poza_8050).
// 3. Complexul de silozuri metalice și hale agricole (est, z ≈ -1330..-1240, poza_8056 / poza_8050):
//    înlocuiește b[2154], b[2155], b[2156], b[7], b[8]; zid prefabricat alb-gri + poartă verde dublă + cluster de silozuri argintii cu acoperișuri conice, pasarele și elevator.
// 4. Tronsonul de sud (z ≈ -1150..-1022, poza_8028 / poza_8025): gard prefabricat din panouri de beton pe vest, copaci mari în spate, indicatoare (panou albastru + 50 + interzis), perdea forestieră pe est.
// 5. Tronsonul de nord (z ≈ -1680..-1522, poza_9623 / poza_5113): rigole betonate pe ambele părți, pomi rari, ogor arat pe est, stâlpi de utilități.
import * as THREE from 'three';
import {S} from '../materiale.js';

const O = [1500, -1350];
const M = (x, z) => [O[1] - z, x - O[0]]; // (x, z) -> [s (nord), d (est)]

// Convertire locală sRGB -> linear fără TDZ la import
const _C = new Map();
const rgb = h => {
  let c = _C.get(h);
  if (!c) { const q = new THREE.Color(h); _C.set(h, c = [q.r, q.g, q.b]); }
  return c;
};
const mul = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
const rnd = n => { const q = Math.sin(n * 127.1 + 311.7) * 43758.5453; return q - Math.floor(q); };

// Axul real e[215] (Șoseaua Alexandria-Pitești) din data/oras.json în coordonate lume [x, z]
const E215 = [
  [1416.7, -1800.0],
  [1445.1, -1585.5],
  [1477.5, -1346.0],
  [1480.7, -1330.1],
  [1483.9, -1316.3],
  [1487.7, -1302.4],
  [1496.4, -1275.5],
  [1552.1, -1117.8],
  [1624.4, -908.2],
];

// Interpolare pe axul drumului după z; întoarce punct, tangentă spre SUD (tx,tz), normală spre EST (nx,nz) și unghi Three.js
function roadAt(z) {
  let i = 0;
  while (i < E215.length - 2 && E215[i + 1][1] < z) i++;
  const a = E215[i], b = E215[i + 1];
  const dz = b[1] - a[1] || 1;
  const t = Math.max(0, Math.min(1, (z - a[1]) / dz));
  const x = a[0] + (b[0] - a[0]) * t;
  const dx = b[0] - a[0];
  const L = Math.hypot(dx, dz) || 1;
  const tx = dx / L, tz = dz / L; // spre sud (z crește)
  const nx = tz, nz = -tx;        // spre est (la dreapta când privești nord)
  return { x, z, tx, tz, nx, nz, ang: Math.atan2(-tz, tx) };
}

// Punct lume la z și deplasare o metri (o > 0 = EST, o < 0 = VEST)
const W = (z, o) => {
  const r = roadAt(z);
  return [r.x + r.nx * o, r.z + r.nz * o];
};
const T = (z, o) => M(...W(z, o));

// Fâșie poligonală urmând axul drumului între z0 și z1, între o0 și o1
function stripW(z0, z1, o0, o1, step = 18) {
  const zs = [];
  for (let z = z0; z < z1; z += step) zs.push(z);
  zs.push(z1);
  return [
    ...zs.map(z => W(z, o0)),
    ...zs.slice().reverse().map(z => W(z, o1)),
  ];
}
const stripM = (z0, z1, o0, o1, step = 18) => stripW(z0, z1, o0, o1, step).map(([x, z]) => M(x, z));

// Helper pentru segmentele de drum cu întreruperi la drumurile laterale
// e[216] (est, z ≈ -1603), e[279] (vest, z ≈ -1288), e[294] (vest, z ≈ -1118), e[227] (est, z ≈ -1198)
function segsFrom(z0, z1, step, skipRanges) {
  const out = [];
  for (let z = z0; z < z1; z += step) {
    const zNext = Math.min(z1, z + step);
    const zm = (z + zNext) / 2;
    if (skipRanges.some(([a, b]) => zm >= a && zm <= b)) continue;
    out.push([z, zNext]);
  }
  return out;
}

// ----------------------------------------------------------------- geometrie custom
// Panou beton prefabricat (cu stâlpi profilați la fiecare ~2.5m)
function buildConcreteWall(z, det, ptsW, h = 2.45, cPanel = '#b4b1a9', cPost = '#9d9a92', bay = 2.6, topCap = true) {
  const cp = rgb(cPanel), cst = rgb(cPost), cap = rgb('#c4c1b8');
  for (let i = 0; i < ptsW.length - 1; i++) {
    const [x0, z0] = ptsW[i], [x1, z1] = ptsW[i + 1];
    const len = Math.hypot(x1 - x0, z1 - z0);
    if (len < 0.3) continue;
    const n = Math.max(1, Math.round(len / bay));
    const ux = (x1 - x0) / len, uz = (z1 - z0) / len;
    const ang = Math.atan2(-uz, ux);
    // panou continuu între stâlpi
    z.cutie((x0 + x1) / 2, h / 2, (z0 + z1) / 2, ang, len / 2, h / 2, 0.08, S.BETON, cp, { jos: 1 });
    if (topCap) {
      z.cutie((x0 + x1) / 2, h + 0.05, (z0 + z1) / 2, ang, len / 2, 0.05, 0.13, S.BETON, cap);
    }
    // striații orizontale de panouri prefabricate (în detaliu)
    for (let y = 0.55; y < h - 0.25; y += 0.55) {
      det.cutie((x0 + x1) / 2, y, (z0 + z1) / 2, ang, len / 2, 0.02, 0.105, S.BETON, mul(cp, 0.78));
    }
    // stâlpi
    for (let k = 0; k <= n; k++) {
      const f = k / n;
      const px = x0 + (x1 - x0) * f, pz = z0 + (z1 - z0) * f;
      z.cutie(px, (h + 0.16) / 2, pz, ang, 0.12, (h + 0.16) / 2, 0.14, S.BETON, cst, { jos: 1 });
    }
  }
}

// Gard de scânduri verticale maramureșean (cu stâlpi și traverse)
function buildWoodFence(z, det, a, b, h = 2.35, cWood = '#7d4f2e') {
  const cw = rgb(cWood), dark = mul(cw, 0.65);
  const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
  if (len < 0.3) return;
  const ux = dx / len, uz = dz / len, ang = Math.atan2(-uz, ux);
  // bază beton mică
  z.cutie((a[0] + b[0]) / 2, 0.18, (a[1] + b[1]) / 2, ang, len / 2, 0.18, 0.12, S.BETON, rgb('#a8a59c'));
  // panou de scânduri (ușor variat ca nuanță)
  const step = 0.19;
  const cnt = Math.max(1, Math.floor(len / step));
  for (let i = 0; i < cnt; i++) {
    const f = (i + 0.5) / cnt;
    const px = a[0] + dx * f, pz = a[1] + dz * f;
    const v = 0.84 + 0.32 * rnd(i * 19.3 + len);
    z.cutie(px, 0.36 + (h - 0.36) / 2, pz, ang, step * 0.44, (h - 0.36) / 2, 0.032, S.VOPSEA, mul(cw, v));
  }
  // traverse și stâlpi
  for (const y of [0.75, h - 0.4]) {
    det.cutie((a[0] + b[0]) / 2, y, (a[1] + b[1]) / 2, ang, len / 2, 0.055, 0.055, S.VOPSEA, dark);
  }
  const nPost = Math.max(1, Math.round(len / 3.0));
  for (let i = 0; i <= nPost; i++) {
    const f = i / nPost;
    z.cutie(a[0] + dx * f, (h + 0.12) / 2, a[1] + dz * f, ang, 0.09, (h + 0.12) / 2, 0.09, S.VOPSEA, dark);
  }
}

// Acoperiș în 4 ape (șindrilă / tablă) cu UV-uri explicite pentru fiecare tri/quad
function buildHipRoof(z, cx, cz, ang, hx, hz, yBase, h, ov, L, col, cTrim) {
  const C = Math.cos(ang), S_ = Math.sin(ang);
  const P = (u, v, y) => new THREE.Vector3(cx + u * C + v * S_, y, cz - u * S_ + v * C);
  const X = hx + ov, Z = hz + ov;
  const ridge = Math.max(0.25, X - Z * 0.85);
  const A = P(-X, Z, yBase), B = P(X, Z, yBase), Cc = P(X, -Z, yBase), D = P(-X, -Z, yBase);
  const R0 = P(-ridge, 0, yBase + h), R1 = P(ridge, 0, yBase + h);
  if (X >= Z) {
    // două trapeze (descompuse în 2 triunghiuri fiecare) + două capete triunghiulare
    z.tri(A, B, R1, L, col, [0, 0], [2 * X, 0], [X + ridge, h * 1.4]);
    z.tri(A, R1, R0, L, col, [0, 0], [X + ridge, h * 1.4], [X - ridge, h * 1.4]);
    z.tri(Cc, D, R0, L, col, [0, 0], [2 * X, 0], [X + ridge, h * 1.4]);
    z.tri(Cc, R0, R1, L, col, [0, 0], [X + ridge, h * 1.4], [X - ridge, h * 1.4]);
    z.tri(B, Cc, R1, L, mul(col, 0.92), [0, 0], [2 * Z, 0], [Z, h * 1.4]);
    z.tri(D, A, R0, L, mul(col, 0.92), [0, 0], [2 * Z, 0], [Z, h * 1.4]);
  } else {
    const rZ = Math.max(0.25, Z - X * 0.85);
    const Q0 = P(0, rZ, yBase + h), Q1 = P(0, -rZ, yBase + h);
    z.tri(B, Cc, Q1, L, col, [0, 0], [2 * Z, 0], [Z + rZ, h * 1.4]);
    z.tri(B, Q1, Q0, L, col, [0, 0], [Z + rZ, h * 1.4], [Z - rZ, h * 1.4]);
    z.tri(D, A, Q0, L, col, [0, 0], [2 * Z, 0], [Z + rZ, h * 1.4]);
    z.tri(D, Q0, Q1, L, col, [0, 0], [Z + rZ, h * 1.4], [Z - rZ, h * 1.4]);
    z.tri(A, B, Q0, L, mul(col, 0.92), [0, 0], [2 * X, 0], [X, h * 1.4]);
    z.tri(Cc, D, Q1, L, mul(col, 0.92), [0, 0], [2 * X, 0], [X, h * 1.4]);
  }
  if (cTrim) {
    // streașină inferioară
    z.cutie(cx, yBase - 0.08, cz, ang, X, 0.08, Z, S.VOPSEA, cTrim, { jos: 1 });
  }
}

// Poarta Maramureșeană (după poza_8056.jpg): portal principal mare + portal pietonal alăturat, acoperiș dublu în trepte
function buildMaramuresGate(z, det, cx, cz, ang) {
  const C = Math.cos(ang), S_ = Math.sin(ang);
  const P = (u, v) => [cx + u * C + v * S_, cz - u * S_ + v * C];
  const wood = rgb('#5b331c');
  const woodDark = rgb('#3f2212');
  const woodLight = rgb('#7a492a');
  const shingle = rgb('#4a2f22');
  const plinth = rgb('#9c978d');

  // 4 stâlpi groși sculptați: u = [-4.6, 0.4, 3.2] (portal auto u:-4.6..0.4, pietonal u:0.4..3.2)
  const postsU = [-4.6, 0.4, 3.2];
  for (const u of postsU) {
    const [px, pz] = P(u, 0);
    // soclu de piatră/beton
    z.cutie(px, 0.45, pz, ang, 0.32, 0.45, 0.38, S.PIATRA, plinth, { jos: 1 });
    // stâlp masiv de stejar
    z.cutie(px, 2.95, pz, ang, 0.24, 2.05, 0.26, S.VOPSEA, woodDark);
    // ornamente sculptate (inele/console)
    for (const y of [1.4, 2.3, 3.2, 4.1]) {
      det.cutie(px, y, pz, ang, 0.29, 0.08, 0.31, S.VOPSEA, woodLight);
    }
  }
  // stâlpi de colț interiori (pentru deschidere amplă în adâncime)
  for (const u of postsU) {
    for (const v of [-0.75, 0.75]) {
      const [px, pz] = P(u, v);
      det.cutie(px, 2.8, pz, ang, 0.14, 2.4, 0.14, S.VOPSEA, woodDark);
    }
  }

  // Grindă superioară masivă (peste ambele portaluri)
  {
    const [px, pz] = P(-2.1, 0); // centrul portalului principal
    z.cutie(px, 4.75, pz, ang, 2.85, 0.48, 0.92, S.VOPSEA, wood);
    det.cutie(px, 4.22, pz, ang, 2.8, 0.10, 0.98, S.VOPSEA, woodLight);
    // arcadă de colț (contrafișe diagonale)
    for (const s of [-1, 1]) {
      const [ax, az] = P(-2.1 + s * 1.95, 0);
      det.cutie(ax, 3.85, az, ang, 0.35, 0.42, 0.22, S.VOPSEA, woodDark);
    }
    // acoperiș principal în trepte de șindrilă (2 niveluri)
    buildHipRoof(z, px, pz, ang, 3.05, 1.45, 5.2, 2.15, 0.55, S.TIGLA_V, shingle, woodDark);
    buildHipRoof(z, px, pz, ang, 1.65, 0.85, 6.75, 1.65, 0.35, S.TIGLA_V, mul(shingle, 0.92), woodDark);
    // cruce / vârf ornamental
    det.cutie(px, 8.75, pz, ang, 0.06, 0.55, 0.06, S.VOPSEA, woodDark);
    det.cutie(px, 8.95, pz, ang, 0.22, 0.05, 0.05, S.VOPSEA, woodDark);
  }

  // Portalul pietonal (mai jos, dreapta în poza_8056)
  {
    const [px, pz] = P(1.8, 0);
    z.cutie(px, 3.45, pz, ang, 1.55, 0.35, 0.72, S.VOPSEA, wood);
    buildHipRoof(z, px, pz, ang, 1.65, 1.05, 3.82, 1.55, 0.40, S.TIGLA_V, shingle, woodDark);
    // foaie de poartă pietonală din scânduri
    z.cutie(px, 1.65, pz, ang, 1.15, 1.45, 0.06, S.VOPSEA, woodLight);
  }

  // Canaturi deschise ale porții auto (spre interior, ca un cadru primitor)
  for (const s of [-1, 1]) {
    const [gx, gz] = P(-2.1 + s * 2.1, -0.55);
    z.cutie(gx, 1.85, gz, ang + s * 1.15, 0.06, 1.55, 0.85, S.VOPSEA, woodLight);
  }
}

// Turn telecomunicații cu zăbrele roșu-alb (ca în poza_8056, poza_8028, poza_8050)
function buildTelecomTower(z, det, cx, cz, height = 34, baseHalf = 2.6, topHalf = 0.75) {
  const red = rgb('#c22922');
  const white = rgb('#e5e5e8');
  const dark = rgb('#3a3d42');
  const conc = rgb('#9c9b96');

  // fundație de beton + mic container tehnic lângă bază
  z.cutie(cx, 0.45, cz, 0, baseHalf + 0.55, 0.45, baseHalf + 0.55, S.BETON, conc, { jos: 1 });
  z.cutie(cx - baseHalf - 2.4, 1.35, cz + 1.0, 0.28, 1.5, 1.35, 1.8, S.TABLA, rgb('#d6d6d2'), { jos: 1 });

  const tiers = 10;
  const th = height / tiers;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

  // bare subțiri orientate în 3D între două puncte A și B
  const strut = (target, ax, ay, az, bx, by, bz, r, col) => {
    const dx = bx - ax, dy = by - ay, dz = bz - az;
    const len = Math.hypot(dx, dy, dz);
    if (len < 0.05) return;
    // mică aproximare cu prismă verticală/orizontală/diagonală
    const steps = len > 4.5 ? 2 : 1;
    const ang = Math.atan2(-dz, dx);
    for (let s = 0; s < steps; s++) {
      const f0 = s / steps, f1 = (s + 1) / steps;
      const fm = (f0 + f1) / 2;
      const px = ax + dx * fm, py = ay + dy * fm, pz = az + dz * fm;
      const hSeg = Math.abs(dy) * (f1 - f0) / 2 + r;
      const lSeg = Math.hypot(dx, dz) * (f1 - f0) / 2 + r;
      target.cutie(px, py, pz, ang, Math.max(r, lSeg), Math.max(r, hSeg), r, S.VOPSEA, col);
    }
  };

  for (let i = 0; i < tiers; i++) {
    const y0 = 0.8 + i * th;
    const y1 = y0 + th;
    const f0 = i / tiers, f1 = (i + 1) / tiers;
    const w0 = baseHalf + (topHalf - baseHalf) * f0;
    const w1 = baseHalf + (topHalf - baseHalf) * f1;
    const col = i % 2 === 0 ? white : red;

    // 4 picioare principale
    for (const [sx, sz] of corners) {
      strut(z, cx + sx * w0, y0, cz + sz * w0, cx + sx * w1, y1, cz + sz * w1, 0.13, col);
    }
    // inele orizontale
    for (let k = 0; k < 4; k++) {
      const [sx0, sz0] = corners[k], [sx1, sz1] = corners[(k + 1) % 4];
      z.cutie(
        cx + (sx0 + sx1) * 0.5 * w1, y1, cz + (sz0 + sz1) * 0.5 * w1,
        Math.atan2(-(sz1 - sz0), sx1 - sx0), w1, 0.065, 0.065, S.VOPSEA, col
      );
    }
    // contravântuiri X în detaliu
    for (let k = 0; k < 4; k++) {
      const [sx0, sz0] = corners[k], [sx1, sz1] = corners[(k + 1) % 4];
      const ax = cx + sx0 * w0, az = cz + sz0 * w0;
      const bx = cx + sx1 * w1, bz = cz + sz1 * w1;
      const cx_ = cx + sx1 * w0, cz_ = cz + sz1 * w0;
      const dx_ = cx + sx0 * w1, dz_ = cz + sz0 * w1;
      strut(det, ax, y0, az, bx, y1, bz, 0.045, col);
      strut(det, cx_, y0, cz_, dx_, y1, dz_, 0.045, col);
    }
  }

  // Platforme și antene sectoriale la vârf
  const yTop = 0.8 + height;
  z.cutie(cx, yTop - 3.0, cz, 0, topHalf + 0.85, 0.08, topHalf + 0.85, S.TABLA, dark);
  z.cutie(cx, yTop, cz, 0, topHalf + 0.65, 0.08, topHalf + 0.65, S.TABLA, dark);
  for (let k = 0; k < 3; k++) {
    const a = k * (Math.PI * 2 / 3) + 0.3;
    const ax = cx + Math.cos(a) * (topHalf + 0.75);
    const az = cz + Math.sin(a) * (topHalf + 0.75);
    z.cutie(ax, yTop + 0.9, az, -a, 0.12, 1.05, 0.22, S.VOPSEA, white);
    z.cutie(ax * 0.9999 + cx * 0.0001, yTop - 2.1, az, -a, 0.10, 0.85, 0.18, S.VOPSEA, white);
  }
  // paratrăsnet / catarg + baliză roșie
  z.cutie(cx, yTop + 2.8, cz, 0, 0.08, 2.8, 0.08, S.VOPSEA, red);
  z.cutie(cx, yTop + 5.7, cz, 0, 0.16, 0.16, 0.16, S.VOPSEA, rgb('#ff2a20'));
}

// Siloz cilindric metalic argintiu cu acoperiș conic (foarte vizibil și de la casa VIP!)
function buildSilo(z, det, cx, cz, r, hWall, hCone) {
  const silver = rgb('#c2c7cc');
  const silverTop = rgb('#d4d9de');
  const rib = rgb('#9ea4aa');
  const base = rgb('#9c9b94');

  // profil de revoluție: soclu beton -> cilindru ondulat -> streașină -> con -> cupolă ventilare
  const prof = [
    [r + 0.18, 0, S.BETON, base],
    [r + 0.18, 0.55, S.BETON, base],
    [r, 0.6, S.TABLA, silver],
    [r, hWall, S.TABLA, silver],
    [r + 0.15, hWall + 0.06, S.TABLA, silverTop],
    [0.52, hWall + hCone, S.TABLA, silverTop],
    [0.52, hWall + hCone + 0.45, S.TABLA, rib],
    [0.08, hWall + hCone + 0.72, S.TABLA, rib],
  ];
  z.strung(cx, cz, prof, 18, S.TABLA, silver);

  // inele de rigidizare vizibile la distanță (brâuri metalice)
  for (let y = 2.6; y < hWall - 0.6; y += 2.6) {
    det.strung(cx, cz, [[r + 0.055, y], [r + 0.055, y + 0.12]], 16, S.TABLA, rib);
  }
}

// Clădire industrială simplă (hală cu acoperiș în 2 ape)
function buildHall(z, cx, cz, ang, hx, hz, hWall, hRoof, cWall, cRoof, doors = 0) {
  const cw = rgb(cWall), cr = rgb(cRoof), cd = rgb('#3f4844'), soc = rgb('#9a9890');
  z.cutie(cx, 0.45, cz, ang, hx + 0.06, 0.45, hz + 0.06, S.BETON, soc, { jos: 1 });
  z.cutie(cx, 0.9 + (hWall - 0.9) / 2, cz, ang, hx, (hWall - 0.9) / 2, hz, S.TENCUIALA, cw);

  // acoperiș în 2 ape de-a lungul axei lungi (hx >= hz -> coama pe x)
  const C = Math.cos(ang), S_ = Math.sin(ang);
  const P = (u, v, y) => new THREE.Vector3(cx + u * C + v * S_, y, cz - u * S_ + v * C);
  const ov = 0.5;
  if (hx >= hz) {
    const X = hx + ov, Z = hz + ov, y0 = hWall, y1 = hWall + hRoof;
    const A = P(-X, Z, y0), B = P(X, Z, y0), R0 = P(-X, 0, y1), R1 = P(X, 0, y1);
    const Cc = P(X, -Z, y0), D = P(-X, -Z, y0);
    z.quad(A, B, R1, R0, S.TABLA, cr);
    z.quad(Cc, D, R0, R1, S.TABLA, mul(cr, 0.9));
    // timpane
    z.tri(P(hx, hz, y0), P(hx, -hz, y0), P(hx, 0, y1), S.TENCUIALA, cw, [0, 0], [hz * 2, 0], [hz, hRoof]);
    z.tri(P(-hx, -hz, y0), P(-hx, hz, y0), P(-hx, 0, y1), S.TENCUIALA, cw, [0, 0], [hz * 2, 0], [hz, hRoof]);
  } else {
    const X = hx + ov, Z = hz + ov, y0 = hWall, y1 = hWall + hRoof;
    const A = P(-X, -Z, y0), B = P(-X, Z, y0), R0 = P(0, -Z, y1), R1 = P(0, Z, y1);
    const Cc = P(X, Z, y0), D = P(X, -Z, y0);
    z.quad(A, B, R1, R0, S.TABLA, cr);
    z.quad(Cc, D, R0, R1, S.TABLA, mul(cr, 0.9));
    z.tri(P(-hx, hz, y0), P(hx, hz, y0), P(0, hz, y1), S.TENCUIALA, cw, [0, 0], [hx * 2, 0], [hx, hRoof]);
    z.tri(P(hx, -hz, y0), P(-hx, -hz, y0), P(0, -hz, y1), S.TENCUIALA, cw, [0, 0], [hx * 2, 0], [hx, hRoof]);
  }
  // uși industriale opționale pe latura lungă
  if (doors > 0) {
    for (let i = 0; i < doors; i++) {
      const u = -hx * 0.65 + (doors === 1 ? 0 : (i / (doors - 1)) * hx * 1.3);
      const dx = cx + u * C + (hz + 0.06) * S_, dz = cz - u * S_ + (hz + 0.06) * C;
      z.cutie(dx, 2.0, dz, ang, 1.9, 2.0, 0.08, S.TABLA, cd);
    }
  }
}

// Indicator rutier pe stâlp (ex. panou albastru + 50 + semn roșu-alb, ca în poza_8028)
function buildSignCluster(z, det, x, cz, ang) {
  const pole = rgb('#6c7175'), blue = rgb('#1b4f9c'), white = rgb('#eceee8'), red = rgb('#c4231e');
  // stâlp metalic dublu
  z.cutie(x, 2.15, cz, ang, 0.045, 2.15, 0.045, S.VOPSEA, pole);
  // panou albastru de informare/direcție sus
  z.cutie(x, 3.65, cz, ang, 0.72, 0.44, 0.035, S.VOPSEA, blue);
  // săgeți/dungi albe stilizate
  for (const y of [3.82, 3.62, 3.44]) {
    det.cutie(x, y, cz + 0.042, ang, 0.52, 0.04, 0.008, S.VOPSEA, white);
  }
  // semn rotund 50 (inel roșu + disc alb)
  z.cutie(x, 2.75, cz, ang, 0.34, 0.34, 0.032, S.VOPSEA, red);
  det.cutie(x, 2.75, cz + 0.04, ang, 0.25, 0.25, 0.01, S.VOPSEA, white);
  det.cutie(x - 0.07, 2.75, cz + 0.048, ang, 0.045, 0.11, 0.008, S.VOPSEA, rgb('#1c1d1f'));
  det.cutie(x + 0.07, 2.75, cz + 0.048, ang, 0.045, 0.11, 0.008, S.VOPSEA, rgb('#1c1d1f'));
  // semn rotund roșu-alb inferior
  z.cutie(x, 1.98, cz, ang, 0.32, 0.32, 0.032, S.VOPSEA, red);
  det.cutie(x, 1.98, cz + 0.04, ang, 0.24, 0.11, 0.01, S.VOPSEA, white);
}

// Stâlp utilitar simplu de beton/lemn cu traversă
function buildUtilityPole(z, x, cz, ang, h = 9.0, cPole = '#8f8b82') {
  z.cutie(x, h / 2, cz, ang, 0.14, h / 2, 0.14, S.BETON, rgb(cPole), { jos: 1 });
  z.cutie(x, h - 0.45, cz, ang, 0.95, 0.06, 0.08, S.VOPSEA, rgb('#4d5155'));
  for (const s of [-0.75, 0, 0.75]) {
    const dx = Math.cos(ang) * s, dz = -Math.sin(ang) * s;
    z.cutie(x + dx, h - 0.28, cz + dz, ang, 0.05, 0.11, 0.05, S.VOPSEA, rgb('#d6dad8'));
  }
}

// Rigolă betonată trapezoidală (ca în poza_9623 / poza_5113)
function buildConcreteDitch(z, z0, z1, side) {
  const c = rgb('#b2afa6'), cd = rgb('#949087');
  const oIn = side * 4.9, oMid = side * 5.8, oOut = side * 6.8;
  const zs = [];
  for (let zz = z0; zz < z1; zz += 16) zs.push(zz);
  zs.push(z1);
  for (let i = 0; i < zs.length - 1; i++) {
    const za = zs[i], zb = zs[i + 1];
    // skip lângă e[216] pe est (z ≈ -1603)
    if (side > 0 && (za + zb) / 2 > -1616 && (za + zb) / 2 < -1588) continue;
    const p = (zz, oo, y) => { const w = W(zz, oo); return new THREE.Vector3(w[0], y, w[1]); };
    if (side > 0) {
      z.quad(p(za, oIn, 0.05), p(zb, oIn, 0.05), p(zb, oMid, -0.32), p(za, oMid, -0.32), S.BETON, c);
      z.quad(p(za, oMid, -0.32), p(zb, oMid, -0.32), p(zb, oOut, 0.08), p(za, oOut, 0.08), S.BETON, cd);
    } else {
      z.quad(p(zb, oIn, 0.05), p(za, oIn, 0.05), p(za, oMid, -0.32), p(zb, oMid, -0.32), S.BETON, c);
      z.quad(p(zb, oMid, -0.32), p(za, oMid, -0.32), p(za, oOut, 0.08), p(zb, oOut, 0.08), S.BETON, cd);
    }
  }
}

// ----------------------------------------------------------------- liste pomi și obiecte
const pomi = [];
const obiecte = [];

// 1) Nord (z = -1675..-1528): pomi rari pe vest, arbuști lângă rigolă pe est (poza_9623 / poza_5113)
pomi.push(
  [4, ...T(-1635, -13.5), 96],
  [0, ...T(-1585, -12.0), 82],
  [4, ...T(-1548, -14.0), 74],
  [12, ...T(-1658, 12.0), 58],
  [12, ...T(-1560, 11.5), 62],
);
for (let z = -1668; z <= -1530; z += 22) {
  if (z > -1616 && z < -1586) continue;
  obiecte.push(['tufis', ...T(z, 8.2 + rnd(z) * 2.5), rnd(z + 1) * 360, 0.65 + rnd(z + 2) * 0.6]);
  obiecte.push(['tufis', ...T(z + 7, -8.5 - rnd(z + 3) * 2.5), rnd(z + 4) * 360, 0.55 + rnd(z + 5) * 0.55]);
}

// 2) Silozuri / Maramureș (z = -1332..-1208)
// pomi și tufe pe lângă zidul estic al silozurilor (poza_8056 / poza_8050)
pomi.push(
  [0, ...T(-1308, 13.5), 118],
  [4, ...T(-1292, 16.0), 96],
  [4, ...T(-1252, 11.8), 88],
  [12, ...T(-1226, 13.0), 72],
  [4, ...T(-1318, -17.0), 76],
  [12, ...T(-1215, -13.5), 68],
);
for (let z = -1328; z <= -1210; z += 14) {
  obiecte.push(['tufis', ...T(z, 8.6 + rnd(z + 9) * 1.4), rnd(z + 11) * 360, 0.65 + rnd(z + 12) * 0.7]);
}

// 3) Tronsonul sud (z = -1206..-1024, poza_8028 / poza_8025)
// Copaci mari pe vest chiar în spatele gardului de beton (poza_8028)
for (const [zz, tip, o, sc] of [
  [-1195, 0, -12.5, 112], [-1168, 4, -12.8, 128], [-1142, 0, -12.2, 108],
  [-1098, 4, -12.8, 132], [-1074, 0, -13.0, 118], [-1050, 4, -12.2, 122],
  [-1034, 4, -13.5, 98],
]) pomi.push([tip, ...T(zz, o), sc]);

// Perdea forestieră densă pe est (poza_8028 dreapta)
for (let z = -1180; z <= -1026; z += 11) {
  if (z > -1208 && z < -1184) continue; // acces e[227]
  if (z > -1086 && z < -1062) continue; // acces est lângă 1581, -1074
  const tip = z % 3 === 0 ? 0 : z % 2 === 0 ? 4 : 12;
  pomi.push([tip, ...T(z, 11.2 + rnd(z) * 4.5), 92 + rnd(z + 3) * 44]);
  obiecte.push(['tufis', ...T(z + 4, 9.2 + rnd(z + 6) * 2.2), rnd(z + 7) * 360, 0.9 + rnd(z + 8) * 0.7]);
}

// Mașini parcate pe acostamentul de pietriș (poza_8025)
const angR = z => { const r = roadAt(z); return r.ang * 180 / Math.PI; };
obiecte.push(
  ['hatch', ...T(-1168, -6.4), angR(-1168) - 90, 1.0, 0, '#e5e7ea'],
  ['sedan', ...T(-1154, -6.7), angR(-1154) - 90, 1.0, 0, '#3a4a62'],
  ['sedan', ...T(-1178, 7.2), angR(-1178) - 102, 1.0, 0, '#4d7c7e'],
  ['furgon', ...T(-1162, 7.6), angR(-1162) - 85, 1.0, 0, '#2c5480'],
);

// ----------------------------------------------------------------- export principal
export const pitestiMijloc = [
  {
    id: 'pitesti_mijloc',
    o: O,
    az: 0,
    inloc: [2154, 2155, 2156, 7, 8],
    // Evită suprapunerea cu pitesti_casa (z=-1475..-1345 est), pitesti_rar (z=-1520..-1335 vest), pitesti_giratoriu (z=-1020..-790)
    goleste: [
      // Nord vest & est (z = -1680..-1522)
      stripM(-1680, -1522, -26, -4.4, 24),
      stripM(-1680, -1522, 4.4, 34, 24),
      // Sud vest & est (z = -1334..-1022)
      stripM(-1334, -1022, -36, -4.4, 22),
      stripM(-1334, -1022, 4.4, 26, 22),
      // Curtea complexului de silozuri (est, b[2154..2156])
      [M(1490, -1332), M(1585, -1332), M(1585, -1236), M(1490, -1236)],
      // Zonele b[7] și b[8] (est)
      [M(1720, -1372), M(1802, -1372), M(1802, -1285), M(1720, -1285)],
    ],
    sol: [
      // Acostamente de pietriș/pământ pe tronsonul sud (poza_8028 / poza_8025)
      { m: 'pietris', h: 0.03, p: stripM(-1240, -1024, -10.5, -4.0, 22) },
      { m: 'pietris', h: 0.03, p: stripM(-1240, -1024, 4.0, 10.5, 22) },
      // Curte industrială beton/pietriș pentru complexul de silozuri (est)
      { m: 'beton', h: 0.03, c: '#a4a096', p: [M(1502, -1324), M(1578, -1324), M(1578, -1240), M(1502, -1240)] },
      // Ogor arat maroniu pe est în nord (poza_9623 / poza_5113)
      { m: 'pamant', h: 0.02, c: '#7a5a3a', p: stripM(-1678, -1524, 8.8, 52, 24) },
      // Fâșie uscată de iarbă/pietriș în fața porții maramureșene
      { m: 'pietris', h: 0.03, p: stripM(-1280, -1240, -12.0, -4.2, 10) },
    ],
    pomi,
    obiecte,
    anume({ z, det }) {
      const V = S.VOPSEA;

      // ============================================================
      // 1. POARTA MARAMUREȘEANĂ + GARD SCÂNDURI + BANNERE (vest, z ≈ -1277..-1245)
      // ============================================================
      {
        const rGate = roadAt(-1262);
        const [gx, gz] = W(-1262, -10.6);
        const angGate = rGate.ang + Math.PI / 2; // paralel cu axul drumului
        buildMaramuresGate(z, det, gx, gz, angGate);

        // Gard de scânduri verticale flancând poarta (cu loc liber pentru e[279] la z ≈ -1288!)
        buildWoodFence(z, det, W(-1277.5, -10.6), W(-1266.8, -10.6), 2.35, '#7e4f2d');
        buildWoodFence(z, det, W(-1256.8, -10.6), W(-1244.0, -10.6), 2.35, '#7e4f2d');
        // întoarcere spre sud lângă e[279]
        const [wA, wB] = [W(-1277.5, -10.6), W(-1277.5, -24.0)];
        buildConcreteWall(z, det, [wA, wB], 2.25, '#c8c4ba', '#aba79d', 2.6, true);

        // Bannere roșu/alb pe gardul de scânduri (stil DPD din poza_8056)
        const [b1x, b1z] = W(-1270.6, -10.42);
        z.cutie(b1x, 1.55, b1z, angGate, 2.05, 0.58, 0.03, V, rgb('#be2320'));
        det.cutie(b1x + rGate.nx * 0.035, 1.55, b1z + rGate.nz * 0.035, angGate, 1.45, 0.14, 0.008, V, rgb('#f0f0f0'));
        const [b2x, b2z] = W(-1274.8, -10.42);
        z.cutie(b2x, 1.55, b2z, angGate, 1.25, 0.58, 0.03, V, rgb('#eeece8'));
        det.cutie(b2x + rGate.nx * 0.035, 1.55, b2z + rGate.nz * 0.035, angGate, 0.36, 0.32, 0.008, V, rgb('#be2320'));

        // Mic panou roșu/alb lângă intrare
        const [s1x, s1z] = W(-1266.2, -7.8);
        z.cutie(s1x, 0.62, s1z, angGate, 0.72, 0.42, 0.05, V, rgb('#f0eee9'));
        det.cutie(s1x, 0.62, s1z + 0.055, angGate, 0.35, 0.16, 0.01, V, rgb('#be2320'));

        // Mic depozit/container în spatele gardului (stil DPD din poza_8056 stânga)
        const [dx, dz] = W(-1273.0, -24.5);
        z.cutie(dx, 1.9, dz, angGate, 5.2, 1.9, 3.2, S.TABLA, rgb('#eceae4'), { jos: 1 });
        z.cutie(dx + rGate.nx * 3.22, 3.15, dz + rGate.nz * 3.22, angGate, 5.2, 0.52, 0.06, V, rgb('#bc2220'));

        // Stâlp de iluminat zincat pe vest
        const [lx, lz] = W(-1278.5, -14.8);
        z.cutie(lx, 4.6, lz, angGate, 0.08, 4.6, 0.08, S.TABLA, rgb('#8d9398'));
        det.cutie(lx, 9.25, lz, angGate, 0.48, 0.08, 0.18, V, rgb('#2c3034'));
      }

      // ============================================================
      // 2. TURN TELECOMUNICAȚII CU ZĂBRELE ROȘU-ALB (vest)
      // ============================================================
      {
        const [tx, tz] = W(-1258, -26.5);
        buildTelecomTower(z, det, tx, tz, 35, 2.75, 0.78);
      }

      // ============================================================
      // 3. COMPLEXUL DE SILOZURI METALICE & HALE AGRICOLE (est, z ≈ -1330..-1240)
      // ============================================================
      {
        // Zid lung prefabricat alb-gri de-a lungul e[215] (est)
        const wallEast = [
          W(-1330, 9.8), W(-1312, 9.6), W(-1292, 9.5),
          W(-1272, 9.5), W(-1250, 9.5), W(-1236, 9.6),
        ];
        buildConcreteWall(z, det, wallEast, 2.55, '#c9c7c0', '#a6a49d', 2.8, true);

        // Întoarcere spre est la sud (poza_8050) + poartă dublă industrială verde
        const [c1x, c1z] = W(-1236, 9.6);
        const [c2x, c2z] = W(-1236, 17.5);
        const [c3x, c3z] = W(-1236, 25.5);
        buildConcreteWall(z, det, [[c1x, c1z], [c2x, c2z]], 2.55, '#c4c2bb', '#a4a29b', 2.8, true);
        // poartă verde dublă între 17.5 și 25.5
        const gAng = Math.atan2(-(c3z - c2z), c3x - c2x);
        z.cutie((c2x + c3x) / 2, 1.35, (c2z + c3z) / 2, gAng, 3.85, 1.35, 0.08, S.TABLA, rgb('#1d6e3a'));
        det.cutie((c2x + c3x) / 2, 1.35, (c2z + c3z) / 2, gAng, 0.06, 1.38, 0.12, V, rgb('#124d27'));
        buildConcreteWall(z, det, [[c3x, c3z], [c3x + 28, c3z + 8]], 2.55, '#c4c2bb', '#a4a29b', 2.8, true);

        // Căsuța de poartă / birou cu acoperiș brun-roșcat (ca în poza_8025)
        {
          const [bx, bz] = W(-1226, 12.6);
          const angB = roadAt(-1226).ang + Math.PI / 2;
          z.cutie(bx, 1.55, bz, angB, 3.6, 1.55, 2.8, S.TENCUIALA, rgb('#dad4c8'), { jos: 1 });
          buildHipRoof(z, bx, bz, angB, 3.6, 2.8, 3.1, 1.45, 0.45, S.TIGLA2, rgb('#6a4032'), rgb('#4c2d23'));
          det.cutie(bx - 1.2, 1.65, bz + 2.82, angB, 0.75, 0.65, 0.06, V, rgb('#2c3a44'));
        }

        // Hala principală agricolă lungă (reconstruiește b[2154] + b[2155], acoperiș verde tablă)
        // Orientată exact pe axul lui b[2154] (de la [1517,-1308] spre [1544,-1242])
        const hallAng = Math.atan2(-(-1242 - (-1308)), 1544 - 1517);
        buildHall(z, 1528.5, -1282.5, hallAng, 31.0, 9.5, 6.2, 2.4, '#d3d1c9', '#3a664c', 3);

        // Șopron/hală secundară cu acoperiș roșcat (reconstruiește b[2156] la (1562, -1273.8))
        buildHall(z, 1562.0, -1273.8, hallAng, 11.8, 5.2, 3.6, 1.65, '#d6d2ca', '#9b4436', 1);

        // Clădirile estice b[7] și b[8] reconstruite curat pe amprentele exacte
        const ang7 = Math.atan2(-(-1291.7 - (-1337.2)), 1773.1 - 1728.7);
        buildHall(z, 1754.5, -1317.9, ang7, 30.0, 5.0, 3.4, 1.35, '#d5d2cb', '#68746d', 2);
        buildHall(z, 1777.3, -1334.4, ang7 + Math.PI / 2, 19.5, 5.2, 3.4, 1.25, '#cfccc4', '#6d7570', 1);

        // *** CLUSTER DE SILOZURI METALICE ARGINTII CU ACOPERIȘURI CONICE, PASARELE ȘI ELEVATOR ***
        // Înălțate (11..15m perete + 3..3.8m con = 14..18.5m!) ca să se vadă perfect atât din poza_8056 cât și de la casa VIP!
        const silos = [
          [1543.5, -1301.5, 3.8, 12.2, 3.1],
          [1552.0, -1297.5, 3.8, 12.2, 3.1],
          [1547.5, -1289.5, 3.8, 12.8, 3.2],
          [1556.0, -1285.5, 3.8, 12.8, 3.2],
          [1536.0, -1292.0, 3.3, 10.6, 2.7],
          [1540.0, -1284.0, 3.3, 10.6, 2.7],
        ];
        for (const [sx, sz, r, hw, hc] of silos) buildSilo(z, det, sx, sz, r, hw, hc);

        // Turn elevator de cereale (cadru înalt argintiu-gri)
        const ex = 1549.5, ez = -1293.5;
        z.cutie(ex, 10.2, ez, hallAng, 1.65, 10.2, 1.65, S.TABLA, rgb('#aeb5bc'));
        z.cutie(ex, 20.6, ez, hallAng, 2.05, 1.15, 2.05, S.TABLA, rgb('#8e969e'));

        // Pasarele superioare metalice între silozuri (catwalks)
        const catCol = rgb('#7f878f');
        z.cutie(1547.8, 15.8, -1299.5, hallAng, 1.0, 0.14, 6.2, S.TABLA, catCol);
        z.cutie(1551.8, 16.4, -1287.5, hallAng, 1.0, 0.14, 6.4, S.TABLA, catCol);
        det.cutie(1547.8, 16.75, -1299.5, hallAng, 0.06, 0.85, 6.2, V, catCol);
        det.cutie(1551.8, 17.35, -1287.5, hallAng, 0.06, 0.85, 6.4, V, catCol);
        // conducte oblice de alimentare cereale (auger pipes) spre vârfuri
        for (const [sx, sz, , hw, hc] of silos) {
          const dx = sx - ex, dz = sz - ez;
          const dist = Math.hypot(dx, dz);
          const angP = Math.atan2(-dz, dx);
          const yTop = hw + hc;
          const yEl = 19.6;
          det.cutie(
            (ex + sx) / 2, (yTop + yEl) / 2, (ez + sz) / 2,
            angP, dist / 2, 0.18, 0.18, S.TABLA, rgb('#b6bcc2')
          );
        }
        // mic panou galben-roșu pe turnul elevator (accent ca în poza_8056)
        det.cutie(ex - 1.72, 16.2, ez + 0.6, hallAng, 0.06, 1.15, 0.95, V, rgb('#d9b62a'));
      }

      // ============================================================
      // 4. TRONSONUL DE SUD (z = -1205..-1024, poza_8028 / poza_8025)
      // ============================================================
      {
        // Gard din panouri prefabricate de beton pe vest (cu întrerupere la e[294], z ≈ -1118)
        for (const [za, zb] of segsFrom(-1206, -1026, 16, [[-1128, -1108]])) {
          buildConcreteWall(z, det, [W(za, -10.0), W(zb, -10.0)], 2.25, '#b6b3aa', '#9b9890', 2.6, true);
        }

        // Indicatoare rutiere pe vest (panou albastru + 50 + roșu-alb, ca în poza_8028)
        {
          const [sx, sz] = W(-1034, -7.8);
          buildSignCluster(z, det, sx, sz, roadAt(-1034).ang + Math.PI);
        }

        // Stâlpi de utilități pe est și vest
        for (let zz = -1210; zz <= -1030; zz += 48) {
          const [px, pz] = W(zz, 10.2);
          buildUtilityPole(z, px, pz, roadAt(zz).ang);
        }
      }

      // ============================================================
      // 5. TRONSONUL DE NORD (z = -1678..-1524, poza_9623 / poza_5113)
      // ============================================================
      {
        // Rigole betonate pe ambele părți ale drumului
        buildConcreteDitch(z, -1678, -1524, -1);
        buildConcreteDitch(z, -1678, -1524, 1);

        // Stâlpi de utilități rari pe vest și est
        for (let zz = -1668; zz <= -1536; zz += 44) {
          const [pxW, pzW] = W(zz, -14.5);
          buildUtilityPole(z, pxW, pzW, roadAt(zz).ang, 8.8, '#7e786e');
          if (zz < -1618 || zz > -1586) {
            const [pxE, pzE] = W(zz + 18, 17.5);
            buildUtilityPole(z, pxE, pzE, roadAt(zz + 18).ang, 8.6, '#7a6855');
          }
        }
      }
    },
  },
];
