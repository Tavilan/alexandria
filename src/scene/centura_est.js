// Centura Est (două sub-zone):
//   Sub-zona 1: x = 1260..1540, z = -770..-640 (intersecția București × Centura)
//     - centura_est_utilaje: curtea cu utilaje agricole (combine verzi, implemente albastre), hală showroom alb-gri, taluz cu zid de piatră și pomi (poza_6716.jpg)
//     - centura_est_restaurant: clădire parter cu acoperiș roșu și gard din scânduri, parcare cu mașini, taluz cu zid de piatră (poza_6702.jpg) + șantier clădire P+2 din beton (poza_7201.jpg)
//   Sub-zona 2: x = 1760..2150, z = -750..-450 (Centura Est / Strada Crăițelor)
//     - centura_est_silozuri: 4 silozuri cilindrice mari din tablă ondulată cu pasarelă și turn elevator + gard ruginit și stâlpi (poza_6782.jpg)
//     - centura_est_case: reprezentanța CASE IH (hală metalică gri-alb, totem înalt negru-roșu, steaguri, parcare) și hală lungă vis-a-vis (poza_8061.jpg)
//     - centura_est_craitelor: segmentul rural cu casa galbenă P+1, casa gri cu gard din beton, plop înalt, câmp arat și stâlpi de beton (poza_7678.jpg, poza_7611.jpg)
//
// Reguli respectate:
//   - Fără hex() importat la nivel de modul.
//   - Fără conflicte cu inloc din alte fișiere (folosim doar 100, 149, 150, 152, 153; NU atingem 99 / pitesti_giratoriu.js).
//   - Clearance >= e[5]/10 + 1.5m față de toate axele drumurilor D['e'] (e[2] <= 7).

const hexLocal = (THREE, c) => {
  const q = new THREE.Color(c);
  return [q.r, q.g, q.b];
};

function texCanvas(THREE, w, h, fn) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');
  fn(ctx, w, h);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function panou(THREE, scene, ies, pos, ry, w, h, gros, mat) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, gros), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.y = ry;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  ies.push(mesh);
  return mesh;
}

function makeCaseTotemMat(THREE) {
  const map = texCanvas(THREE, 256, 512, (ctx, w, h) => {
    ctx.fillStyle = '#181b20';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#c81e24';
    ctx.fillRect(0, 42, w, 146);
    ctx.strokeStyle = '#3a3f47';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 72px Arial, sans-serif';
    ctx.fillText('CASE', w / 2, 102);
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillStyle = '#f2f2f2';
    ctx.fillText('AGRICULTURE', w / 2, 152);
    ctx.fillStyle = '#c81e24';
    ctx.fillRect(28, 224, w - 56, 6);
    ctx.fillStyle = '#e5e7eb';
    ctx.font = 'bold 28px Arial, sans-serif';
    ctx.fillText('UTILAJE', w / 2, 290);
    ctx.fillText('SERVICE', w / 2, 342);
    ctx.fillText('PIESE', w / 2, 394);
    ctx.fillStyle = '#9ca3af';
    ctx.font = '22px Arial, sans-serif';
    ctx.fillText('ALEXANDRIA', w / 2, 462);
  });
  return new THREE.MeshStandardMaterial({map, roughness: 0.42, metalness: 0.25});
}

function makeFlagMat(THREE, bg, fg, text) {
  const map = texCanvas(THREE, 128, 256, (ctx, w, h) => {
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = fg;
    ctx.fillRect(0, h - 42, w, 42);
    ctx.save();
    ctx.translate(w / 2, h * 0.44);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = fg;
    ctx.font = 'bold 38px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 0);
    ctx.restore();
  });
  return new THREE.MeshStandardMaterial({map, roughness: 0.72, side: THREE.DoubleSide});
}

function makeRestaurantSignMat(THREE) {
  const map = texCanvas(THREE, 512, 160, (ctx, w, h) => {
    ctx.fillStyle = '#7c241b';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#e6c79c';
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#fff5e4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 54px Georgia, serif';
    ctx.fillText('POPAS CENTURA', w / 2, h * 0.45);
    ctx.font = '26px Arial, sans-serif';
    ctx.fillStyle = '#f3d5a5';
    ctx.fillText('TERASĂ • GRĂTAR • CAFEA', w / 2, h * 0.76);
  });
  return new THREE.MeshStandardMaterial({map, roughness: 0.55});
}

// Combină agricolă simplificată (stil Claas verde-alb-roșu din poza_6716.jpg)
function deseneazaCombina(z, K, S, THREE, s, d, rotDeg) {
  const k = K.sub(s, d, rotDeg);
  const pos = (ls, ld) => k.la(ls, ld);
  const ang = k.ang(0);
  const verde = hexLocal(THREE, '#4f8f2d');
  const alb = hexLocal(THREE, '#d8dad5');
  const rosu = hexLocal(THREE, '#b82520');
  const negru = hexLocal(THREE, '#222426');
  const geam = hexLocal(THREE, '#1f2c36');
  const metal = hexLocal(THREE, '#8c9296');

  // Roți (4 bucăți)
  for (const [ls, ld, r, w] of [[-1.6, -1.25, 0.72, 0.35], [-1.6, 1.25, 0.72, 0.35], [1.7, -1.05, 0.48, 0.26], [1.7, 1.05, 0.48, 0.26]]) {
    const p = pos(ls, ld);
    z.cutie(p[0], r, p[1], ang, r * 0.92, r * 0.92, w, S.VOPSEA, negru);
    z.cutie(p[0], r, p[1], ang, r * 0.46, r * 0.46, w + 0.03, S.VOPSEA, rosu);
  }
  // Corp principal alb + capotă verde
  let p = pos(0.2, 0);
  z.cutie(p[0], 1.75, p[1], ang, 2.55, 0.88, 1.15, S.VOPSEA, alb);
  p = pos(0.5, 0);
  z.cutie(p[0], 2.55, p[1], ang, 2.15, 0.32, 1.08, S.VOPSEA, verde);
  // Cabină frontală neagră cu sticlă închisă
  p = pos(-1.95, 0);
  z.cutie(p[0], 2.35, p[1], ang, 0.88, 0.82, 0.98, S.VOPSEA, geam);
  p = pos(-1.95, 0);
  z.cutie(p[0], 3.22, p[1], ang, 0.96, 0.08, 1.06, S.VOPSEA, verde);
  // Heder (tăietor frontal) roșu-metalic
  p = pos(-3.55, 0);
  z.cutie(p[0], 0.72, p[1], ang, 0.48, 0.32, 2.75, S.VOPSEA, rosu);
  p = pos(-3.75, 0);
  z.cutie(p[0], 1.05, p[1], ang, 0.26, 0.16, 2.65, S.VOPSEA, metal);
  // Melc descărcare lateral
  p = pos(1.3, -1.25);
  z.cutie(p[0], 2.85, p[1], ang + 0.25, 1.85, 0.16, 0.16, S.VOPSEA, verde);
}

// Implement agricol albastru (poza_6716.jpg)
function deseneazaImplement(z, K, S, THREE, s, d, rotDeg) {
  const k = K.sub(s, d, rotDeg);
  const ang = k.ang(0);
  const albastru = hexLocal(THREE, '#1c63b5');
  const metal = hexLocal(THREE, '#495057');
  const p = k.la(0, 0);
  z.cutie(p[0], 0.55, p[1], ang, 2.1, 0.22, 1.15, S.VOPSEA, albastru);
  z.cutie(p[0], 0.98, p[1], ang, 0.85, 0.32, 0.85, S.VOPSEA, albastru);
  for (const e of [-1.4, -0.5, 0.5, 1.4]) {
    const q = k.la(e, 0);
    z.cutie(q[0], 0.24, q[1], ang, 0.08, 0.24, 1.25, S.VOPSEA, metal);
  }
}

// ---------------------------------------------------------------------------
// 1. Sub-zona 1 — Curtea cu utilaje agricole & taluz (poza_6716.jpg)
//    o = [1422.4, -652.9], az = 45 (e[277] merge de-a lungul d ≈ -0.6..-0.8, w = 5.0m)
// ---------------------------------------------------------------------------
const utilajeScena = {
  id: 'centura_est_utilaje',
  o: [1422.4, -652.9],
  az: 45.0,
  goleste: [
    [[-6, -42], [44, -42], [44, -9], [-6, -9]],
    [[-6, 8.5], [44, 8.5], [44, 24], [-6, 24]],
  ],
  sol: [
    {m: 'pietris', h: 0.08, bord: '#b8b4aa', p: [[-4, -40], [42, -40], [42, -10.2], [-4, -10.2]]},
    {m: 'iarba', h: 0.14, bord: '#b4afa4', p: [[-4, 9.2], [42, 9.2], [42, 22], [-4, 22]]},
  ],
  cladiri: [
    // Hală showroom alb-gri în spatele curții de utilaje
    {
      id: 'utilaje_showroom',
      R: [10, 32, -37, -25],
      H: 6.4,
      per: ['tab', '#cfd3d6'],
      soclu: [0.9, '#6f7378', 'bet'],
      acop: [{t: '2', ax: 's', mat: 'tab', c: '#6e767d', h: 1.5, ov: 0.45}],
      lat: {
        1: {
          goluri: [
            [2.0, 5.2, 0.0, 3.6, {c: '#40464d', canat: 2, ad: 0.16}, 'u'],
            [7.0, 11.4, 0.9, 3.1, {c: '#2e343a', canat: 3, ad: 0.14}],
            [13.0, 17.4, 0.9, 3.1, {c: '#2e343a', canat: 3, ad: 0.14}],
            [18.8, 21.0, 0.0, 2.5, {c: '#3b4147', canat: 1, ad: 0.14}, 'u'],
          ],
        },
        0: {goluri: [[3.5, 7.5, 1.8, 3.2, {c: '#30363c', canat: 2}]]},
        2: {goluri: [[3.5, 7.5, 1.8, 3.2, {c: '#30363c', canat: 2}]]},
      },
    },
  ],
  garduri: [
    // Gard jos din plasă metalică la curtea de utilaje (d = -10.2)
    {p: [[-4, -10.2], [42, -10.2]], t: 'mesh', h: 1.5, c: '#5a6066', soclu: [0.45, '#a8a59e']},
    // Zid de piatră la baza taluzului pe partea dreaptă (d = 10.2)
    {p: [[-4, 10.2], [42, 10.2]], t: 'zid', h: 1.25, c: '#9f9788', soclu: [0.35, '#7c7568', 'pia']},
  ],
  pomi: [
    // Pomi pe taluzul din dreapta (poza_6716.jpg)
    [0, 0, 12.5, 1.0, 1],
    [1, 8, 13.0, 1.1, 2],
    [0, 16, 12.8, 1.05, 3],
    [2, 24, 13.2, 1.15, 4],
    [0, 32, 12.8, 1.0, 5],
    [1, 40, 13.0, 1.05, 6],
  ],
  obiecte: [
    ['tufis', 4, 11.4, 0, 1.1, 0],
    ['tufis', 12, 11.4, 0, 1.15, 0],
    ['tufis', 20, 11.4, 0, 1.1, 0],
    ['tufis', 28, 11.4, 0, 1.15, 0],
    ['tufis', 36, 11.4, 0, 1.05, 0],
    ['stalp_b', 6, 9.8, 0, 1, 0],
    ['stalp_b', 34, 9.8, 0, 1, 0],
    ['lampa', 14, -9.8, 90, 1, 0],
    ['lampa', 38, -9.8, 90, 1, 0],
    ['sedan', 36, -18.5, 90, 1, 0, '#e8e8e6'],
    ['duba', 37, -26.5, 0, 1, 0, '#f0f0ed'],
  ],
  fire: [
    [[6, 9.8, 9.9], [34, 9.8, 9.9], 0.55],
  ],
  anume({z, K, S, THREE}) {
    // 3 combine agricole verzi-alb-roșii aliniate în curte (poza_6716.jpg)
    deseneazaCombina(z, K, S, THREE, 8, -16.5, 90);
    deseneazaCombina(z, K, S, THREE, 19, -16.5, 82);
    deseneazaCombina(z, K, S, THREE, 30, -16.5, 95);
    // Rând de implemente agricole albastre în stânga
    deseneazaImplement(z, K, S, THREE, 1.5, -18.5, 20);
    deseneazaImplement(z, K, S, THREE, 2.0, -23.5, 18);
    deseneazaImplement(z, K, S, THREE, 5.5, -24.0, 22);
  },
};

// ---------------------------------------------------------------------------
// 2. Sub-zona 1 — Restaurant roșu, gard lemn & șantier beton P+2 (poza_6702.jpg, poza_7201.jpg)
//    o = [1488.6, -718.7], az = 45 (e[277] pe d ≈ -0.8, e[300] la d = -41.9..-13.9)
// ---------------------------------------------------------------------------
const restaurantScena = {
  id: 'centura_est_restaurant',
  o: [1488.6, -718.7],
  az: 45.0,
  inloc: [149, 150, 152, 153],
  goleste: [
    [[-24, -36], [12, -36], [12, -8.5], [-24, -8.5]],
    [[-16, 8.2], [28, 8.2], [28, 24], [-16, 24]],
  ],
  sol: [
    {m: 'pietris', h: 0.08, bord: '#b5b0a6', p: [[-14, -24], [10, -24], [10, -8.8], [-14, -8.8]]},
    {m: 'pamant', h: 0.06, p: [[-24, -31.5], [-12, -31.5], [-12, -21.5], [-24, -21.5]]},
    {m: 'iarba', h: 0.14, bord: '#b4afa4', p: [[-14, 8.8], [26, 8.8], [26, 22], [-14, 22]]},
  ],
  cladiri: [
    // Clădirea parter cu acoperiș roșu (b[152]/b[153], poza_6702.jpg)
    {
      id: 'popas_centura',
      R: [-9.5, 4.2, -19.5, -10.8],
      H: 3.4,
      per: ['ten', '#dfd6c6'],
      soclu: [0.55, '#8c8376', 'pia'],
      acop: [{t: '4', mat: 'tig', c: '#8f3026', h: 2.1, ov: 0.55}],
      lat: {
        1: {
          goluri: [
            [1.6, 4.2, 1.0, 2.35, {c: '#e8e6e0', canat: 2, ad: 0.12}],
            [5.4, 7.2, 0.0, 2.25, {c: '#5b3928', canat: 2, ad: 0.12}, 'u'],
            [8.4, 11.4, 1.0, 2.35, {c: '#e8e6e0', canat: 2, ad: 0.12}],
          ],
        },
        0: {goluri: [[2.5, 5.2, 1.0, 2.35, {c: '#e8e6e0', canat: 2}]]},
        2: {goluri: [[2.5, 5.2, 1.0, 2.35, {c: '#e8e6e0', canat: 2}]]},
      },
    },
    // Clădirea P+2 din beton armat în construcție (b[150], poza_7201.jpg)
    {
      id: 'santier_beton',
      R: [-22.5, -13.5, -30.5, -22.5],
      H: 9.2,
      per: ['bet', '#9e9c96'],
      acop: [{t: 'terasa', atic: 0.35, am: 'bet', ac: '#92908a'}],
      lat: {
        1: {
          goluri: [
            [0.8, 3.8, 0.1, 2.7, {ad: 1.2}, 'gol'],
            [4.5, 7.8, 0.1, 2.7, {ad: 1.2}, 'gol'],
            [0.8, 3.8, 3.2, 5.8, {ad: 1.2}, 'gol'],
            [4.5, 7.8, 3.2, 5.8, {ad: 1.2}, 'gol'],
            [0.8, 3.8, 6.2, 8.6, {ad: 1.2}, 'gol'],
            [4.5, 7.8, 6.2, 8.6, {ad: 1.2}, 'gol'],
          ],
        },
        2: {
          goluri: [
            [1.0, 4.0, 0.1, 2.7, {ad: 1.2}, 'gol'],
            [5.0, 8.0, 0.1, 2.7, {ad: 1.2}, 'gol'],
            [1.0, 4.0, 3.2, 5.8, {ad: 1.2}, 'gol'],
            [5.0, 8.0, 3.2, 5.8, {ad: 1.2}, 'gol'],
          ],
        },
      },
    },
    // Șopron/magazie mică ruginită lângă drum (b[149], poza_7201.jpg)
    {
      id: 'sopro_vechi',
      R: [-18.0, -13.2, -18.2, -13.5],
      H: 2.5,
      per: ['tab', '#8f8b84'],
      acop: [{t: 'sopron', jos: 1, mat: 'tab', c: '#6e6a63', h: 0.45, ov: 0.2}],
    },
  ],
  garduri: [
    // Gard maro din scânduri orizontale în fața restaurantului (poza_6702.jpg)
    {p: [[-12, -8.8], [10, -8.8]], t: 'scanduri', h: 1.35, c: '#7a5c44', sem: 11},
    // Gard de plasă ruginită spre șantier
    {p: [[-22, -22.2], [-12, -22.2]], t: 'mesh', h: 1.6, c: '#6b4f3a'},
    // Zid de piatră la baza taluzului pe dreapta
    {p: [[-14, 9.6], [26, 9.6]], t: 'zid', h: 1.15, c: '#a29a8a', soclu: [0.3, '#7c7466', 'pia']},
  ],
  pomi: [
    [0, -11, -11.5, 1.25, 1],
    [1, 6, -11.2, 1.15, 2],
    [0, -8, 12.2, 1.0, 3],
    [1, 0, 12.6, 1.1, 4],
    [0, 8, 12.4, 1.05, 5],
    [2, 16, 12.8, 1.15, 6],
    [0, 24, 12.4, 1.0, 7],
  ],
  obiecte: [
    ['sedan', -5.5, -7.8, 0, 1, 0, '#f0f0ed'],
    ['matiz', 2.0, -7.8, 180, 1, 0, '#1e2024'],
    ['tufis', -4, 11.0, 0, 1.0, 0],
    ['tufis', 4, 11.0, 0, 1.1, 0],
    ['tufis', 12, 11.0, 0, 1.05, 0],
    ['tufis', 20, 11.0, 0, 1.1, 0],
    ['stalp_b', -10, 9.4, 0, 1, 0],
    ['stalp_b', 22, 9.4, 0, 1, 0],
    ['banca', 1.5, -10.2, -90, 1, 0],
    ['cos', 3.5, -10.2, 0, 1, 0],
  ],
  fire: [
    [[-10, 9.4, 9.9], [22, 9.4, 9.9], 0.55],
  ],
  anume({K, THREE, scene, ies}) {
    const p = K.la(-2.5, -10.55);
    panou(THREE, scene, ies, [p[0], 3.15, p[1]], K.ang(90), 3.6, 1.05, 0.08, makeRestaurantSignMat(THREE));
  },
};

// ---------------------------------------------------------------------------
// 3. Sub-zona 2 — Silozurile cilindrice mari de cereale (poza_6782.jpg)
//    o = [1767.6, -698.5], az = 120.3 (e[1919] pe d ≈ 0.0..0.8, w = 4.2m)
// ---------------------------------------------------------------------------
const silozuriScena = {
  id: 'centura_est_silozuri',
  o: [1767.6, -698.5],
  az: 120.3,
  goleste: [
    [[-12, -38], [50, -38], [50, -9], [-12, -9]],
    [[-12, 8.2], [50, 8.2], [50, 22], [-12, 22]],
  ],
  sol: [
    {m: 'iarba', h: 0.12, p: [[-10, -35], [48, -35], [48, -10.0], [-10, -10.0]]},
    {m: 'pamant', h: 0.06, p: [[-10, 9.0], [48, 9.0], [48, 20.0], [-10, 20.0]]},
  ],
  garduri: [
    // Gard din plasă metalică la baza silozurilor (poza_6782.jpg)
    {p: [[-10, -9.8], [48, -9.8]], t: 'mesh', h: 1.85, c: '#7a7e82'},
    // Gard ruginit din panouri metalice pe partea dreaptă (poza_6782.jpg)
    {p: [[-10, 9.4], [48, 9.4]], t: 'zid', h: 1.95, c: '#6e5240'},
  ],
  pomi: [
    [0, -2, -12.0, 0.9, 1],
    [1, 14, -11.5, 0.95, 2],
    [0, 32, -12.2, 0.85, 3],
    // Pomi înalți pe dreapta
    [3, 8, 10.8, 1.15, 4],
    [3, 30, 11.2, 1.1, 5],
    [0, 40, 12.2, 0.95, 6],
  ],
  obiecte: [
    ['stalp_b', -4, 9.0, 0, 1, 0],
    ['stalp_b', 22, 9.0, 0, 1, 0],
    ['stalp_b', 46, 9.0, 0, 1, 0],
    ['tufis', 6, 10.6, 0, 1.0, 0],
    ['tufis', 20, 10.8, 0, 1.1, 0],
    ['tufis', 36, 10.6, 0, 1.0, 0],
  ],
  fire: [
    [[-4, 9.0, 9.9], [22, 9.0, 9.9], 0.55],
    [[22, 9.0, 9.9], [46, 9.0, 9.9], 0.55],
  ],
  anume({z, K, S, THREE}) {
    const corp = hexLocal(THREE, '#adb3b8');
    const capac = hexLocal(THREE, '#8e959c');
    const soclu = hexLocal(THREE, '#8d8980');
    const metal = hexLocal(THREE, '#4a4f55');
    // 4 silozuri cilindrice mari din tablă ondulată (stânga drumului, poza_6782.jpg)
    const silozS = [2, 14, 26, 38];
    for (const s of silozS) {
      const p = K.la(s, -22.5);
      // Soclu octogonal/cilindric beton
      z.strung(p[0], p[1], [[5.35, 0], [5.35, 1.25], [5.15, 1.35]], 20, S.BETON, soclu);
      // Corp tablă ondulată
      z.strung(p[0], p[1], [
        [5.15, 1.35],
        [5.15, 13.8],
        [4.95, 14.0],
        [0.55, 16.3],
        [0, 16.5],
      ], 20, S.TABLA, corp);
      // Benzi orizontale de rigidizare
      for (const y of [4.2, 7.6, 11.0, 13.8]) {
        z.strung(p[0], p[1], [[5.24, y], [5.24, y + 0.14]], 20, S.VOPSEA, capac);
      }
    }
    // Pasarelă metalică suspendată peste cele 4 silozuri
    const pm = K.la(20, -22.5);
    z.cutie(pm[0], 16.9, pm[1], K.ang(0), 21.5, 0.55, 0.95, S.VOPSEA, metal);
    // Turn elevator în capătul îndepărtat
    const pt = K.la(44.5, -22.5);
    z.cutie(pt[0], 9.8, pt[1], K.ang(0), 1.45, 9.8, 1.45, S.TABLA, capac);
  },
};

// ---------------------------------------------------------------------------
// 4. Sub-zona 2 — Reprezentanța CASE IH & hala lungă vis-a-vis (poza_8061.jpg)
//    o = [1847.2, -649.8], az = 120.3 (e[1920] pe d ≈ 0.8..1.4, w = 4.2m)
// ---------------------------------------------------------------------------
const caseScena = {
  id: 'centura_est_case',
  o: [1847.2, -649.8],
  az: 120.3,
  inloc: [100],
  goleste: [
    [[-6, 9.0], [34, 9.0], [34, 34], [-6, 34]],
    [[6, -34], [52, -34], [52, -9.0], [6, -9.0]],
  ],
  sol: [
    {m: 'beton', h: 0.08, bord: '#b8b4ab', p: [[4, 10.2], [32, 10.2], [32, 31], [4, 31]]},
    {m: 'pamant', h: 0.06, p: [[-20, -32], [14, -32], [14, -10.5], [-20, -10.5]]},
  ],
  cladiri: [
    // Hala gri-alb CASE IH pe dreapta (poza_8061.jpg)
    {
      id: 'case_hala',
      R: [6, 26, 13.5, 29.0],
      H: 5.8,
      per: ['tab', '#c5c9cc'],
      soclu: [0.8, '#73777c', 'bet'],
      acop: [{t: '2', ax: 's', mat: 'tab', c: '#676d73', h: 1.4, ov: 0.45}],
      lat: {
        3: {
          goluri: [
            [2.0, 5.2, 0.0, 3.8, {c: '#3c4248', canat: 2, ad: 0.16}, 'u'],
            [6.8, 10.8, 0.8, 3.2, {c: '#2a3036', canat: 3, ad: 0.14}],
            [12.2, 16.2, 0.8, 3.2, {c: '#2a3036', canat: 3, ad: 0.14}],
            [17.2, 18.8, 0.0, 2.4, {c: '#33383e', canat: 1, ad: 0.14}, 'u'],
          ],
        },
        0: {goluri: [[2.5, 6.2, 0.0, 3.8, {c: '#3c4248', canat: 2, ad: 0.16}, 'u']]},
      },
    },
    // Hala lungă gri-bej pe stânga drumului (poza_8061.jpg)
    {
      id: 'centura_hala_stanga',
      R: [14, 48, -28.0, -14.5],
      H: 4.5,
      per: ['ten', '#b8b2a6'],
      soclu: [0.7, '#6f6c66', 'bet'],
      acop: [{t: '2', ax: 's', mat: 'tab', c: '#4c5156', h: 1.5, ov: 0.45}],
      lat: {
        1: {
          goluri: [
            [2.5, 6.5, 0.0, 3.2, {c: '#3d4145', canat: 2}, 'u'],
            [9.5, 13.5, 1.2, 2.7, {c: '#2f3439', canat: 2}],
            [16.5, 20.5, 1.2, 2.7, {c: '#2f3439', canat: 2}],
            [24.0, 28.0, 0.0, 3.2, {c: '#3d4145', canat: 2}, 'u'],
          ],
        },
      },
    },
  ],
  garduri: [
    {p: [[4, 10.2], [32, 10.2]], t: 'mesh', h: 1.65, c: '#5c6166'},
    {p: [[12, -10.4], [50, -10.4]], t: 'mesh', h: 1.55, c: '#65686b'},
  ],
  pomi: [
    [0, 30, 12.2, 0.95, 1],
    [1, 32, 24.5, 1.0, 2],
  ],
  obiecte: [
    ['sedan', 14.5, 11.4, 90, 1, 0, '#f2f2ef'],
    ['duba', 26.5, 12.0, 0, 1, 0, '#f0f0ed'],
    ['suvm', 22.0, -12.0, 90, 1, 0, '#2a2d32'],
    ['stalp_b', 2, 9.6, 0, 1, 0],
    ['stalp_b', 28, -9.8, 0, 1, 0],
    ['stalp_b', 4, -9.8, 0, 1, 0],
  ],
  fire: [
    [[4, -9.8, 9.9], [28, -9.8, 9.9], 0.55],
  ],
  anume({z, K, S, THREE, scene, ies}) {
    // Totem CASE IH înalt (poza_8061.jpg)
    const pt = K.la(7.5, 10.8);
    const gri = hexLocal(THREE, '#2e3338');
    z.cutie(pt[0], 3.8, pt[1], K.ang(0), 0.35, 3.8, 0.35, S.VOPSEA, gri);
    panou(THREE, scene, ies, [pt[0], 6.3, pt[1]], K.ang(90), 2.1, 3.8, 0.32, makeCaseTotemMat(THREE));

    // 4 steaguri reprezentanță pe d = 10.6
    const steaguri = [
      [15.0, '#c81e24', '#ffffff', 'CASE'],
      [19.5, '#f4f4f2', '#1d242b', 'IH'],
      [24.0, '#c81e24', '#ffffff', 'CASE'],
      [28.5, '#f4f4f2', '#1d242b', 'STEYR'],
    ];
    for (const [s, bg, fg, txt] of steaguri) {
      const pf = K.la(s, 10.6);
      z.cutie(pf[0], 3.4, pf[1], 0, 0.04, 3.4, 0.04, S.VOPSEA, hexLocal(THREE, '#c8cdd2'));
      panou(THREE, scene, ies, [pf[0], 5.1, pf[1] - 0.36], K.ang(0), 0.72, 2.25, 0.03, makeFlagMat(THREE, bg, fg, txt));
    }
  },
};

// ---------------------------------------------------------------------------
// 5. Sub-zona 2 — Strada Crăițelor rural (poza_7678.jpg, poza_7611.jpg)
//    o = [1950.0, -587.5], az = 120.3 (e[1930] pe d ≈ 1.4..3.5; e[1923] la s = 28.3)
// ---------------------------------------------------------------------------
const craitelorScena = {
  id: 'centura_est_craitelor',
  o: [1950.0, -587.5],
  az: 120.3,
  goleste: [
    [[-38, -32], [22, -32], [22, -10], [-38, -10]],
    [[-36, 11.5], [22, 11.5], [22, 29], [-36, 29]],
  ],
  sol: [
    {m: 'pamant', h: 0.06, p: [[4, -30], [20, -30], [20, -10.5], [4, -10.5]]},
    {m: 'pietris', h: 0.07, p: [[24.5, 11.5], [31.5, 11.5], [31.5, 25], [24.5, 25]]},
  ],
  cladiri: [
    // Casa galbenă P+1 cu acoperiș portocaliu în 4 ape (poza_7678.jpg / poza_7611.jpg)
    {
      id: 'craitelor_casa_galbena',
      R: [-22, -9, -24.5, -13.5],
      H: 6.1,
      per: ['ten', '#e6c278'],
      soclu: [0.65, '#8e8a80', 'bet'],
      acop: [{t: '4', mat: 'tig', c: '#b85a32', h: 2.3, ov: 0.55}],
      lat: {
        1: {
          goluri: [
            [1.8, 3.6, 1.0, 2.25, {c: '#efefef', canat: 2}],
            [5.4, 7.2, 1.0, 2.25, {c: '#efefef', canat: 2}],
            [9.0, 10.8, 1.0, 2.25, {c: '#efefef', canat: 2}],
            [1.8, 3.6, 3.6, 4.9, {c: '#efefef', canat: 2}],
            [5.4, 7.2, 3.6, 4.9, {c: '#efefef', canat: 2}],
            [9.0, 10.8, 3.6, 4.9, {c: '#efefef', canat: 2}],
          ],
        },
        0: {goluri: [[3.0, 5.2, 1.0, 2.25, {c: '#efefef', canat: 2}]]},
        2: {goluri: [[3.0, 5.2, 1.0, 2.25, {c: '#efefef', canat: 2}]]},
      },
    },
    // Casa gri cu fronton (poza_7611.jpg, partea dreaptă)
    {
      id: 'craitelor_casa_gri',
      R: [9, 20, 15.0, 25.5],
      H: 4.1,
      per: ['ten', '#c8c6be'],
      soclu: [0.55, '#7c7b75', 'bet'],
      acop: [{t: '2', ax: 's', mat: 'tab', c: '#524e4a', h: 2.8, ov: 0.45}],
      lat: {
        3: {
          goluri: [
            [1.8, 3.4, 1.0, 2.2, {c: '#f0f0ed', canat: 2}],
            [4.8, 6.2, 0.0, 2.1, {c: '#5a3f2d', canat: 1}, 'u'],
            [7.4, 9.0, 1.0, 2.2, {c: '#f0f0ed', canat: 2}],
          ],
        },
      },
    },
    // Casă alb-maro pe dreapta, mai în spate (poza_7678.jpg)
    {
      id: 'craitelor_casa_alba',
      R: [-30, -18, 15.5, 25.0],
      H: 3.9,
      per: ['ten', '#e5e2da'],
      soclu: [0.5, '#7c7870', 'bet'],
      acop: [{t: '2', ax: 's', mat: 'tab', c: '#4b362a', h: 2.3, ov: 0.45}],
      lat: {
        3: {
          goluri: [
            [2.2, 4.0, 1.0, 2.2, {c: '#ecebe6', canat: 2}],
            [7.2, 9.0, 1.0, 2.2, {c: '#ecebe6', canat: 2}],
          ],
        },
      },
    },
  ],
  garduri: [
    // Zid alb-gri la casa galbenă
    {p: [[-26, -11.4], [-4, -11.4]], t: 'zid', h: 1.75, c: '#d0cec6', soclu: [0.35, '#8f8c84']},
    // Gard panouri de beton la casa gri (poza_7611.jpg)
    {p: [[6, 12.2], [22, 12.2]], t: 'zid', h: 1.9, c: '#b6b4ac', soclu: [0.3, '#888680']},
  ],
  pomi: [
    // Plop înalt pe stânga (poza_7678.jpg)
    [2, -33, -11.5, 1.65, 1],
    [0, -25, -13.0, 0.9, 2],
    [0, -14, 13.8, 0.95, 3],
  ],
  obiecte: [
    ['gardviu', -28, 13.0, 90, 1, 0],
    ['gardviu', -25, 13.0, 90, 1, 0],
    ['gardviu', -22, 13.0, 90, 1, 0],
    ['stalp_b', -30, 10.6, 0, 1, 0],
    ['stalp_b', -2, 10.6, 0, 1, 0],
    ['stalp_b', 22, 10.6, 0, 1, 0],
    ['stalp_b', 34, 10.6, 0, 1, 0],
    ['logan', -14, -12.6, 90, 1, 0, '#d8d8d5'],
  ],
  fire: [
    [[-30, 10.6, 9.9], [-2, 10.6, 9.9], 0.6],
    [[-2, 10.6, 9.9], [22, 10.6, 9.9], 0.55],
    [[22, 10.6, 9.9], [34, 10.6, 9.9], 0.35],
  ],
};

export const centuraEst = [
  utilajeScena,
  restaurantScena,
  silozuriScena,
  caseScena,
  craitelorScena,
];
