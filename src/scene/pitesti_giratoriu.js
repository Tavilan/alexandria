// Șoseaua Alexandria-Pitești × Centura Roundabout & Petrom Station (b[99]).
// Zona: x = 1520..1835, z = -1020..-790.
// Referințe foto: poza_6773.jpg, poza_6759.jpg, poza_8174.jpg, poza_6800.jpg, poza_7210.jpg, poza_8039.jpg.
// Reguli de siguranță rutieră:
//   - Centrul inelului giratoriului: (1638.0, -867.5), raza minimă până la axul benzilor e[234..244] = 12.16 m (lățime 7.2 m => marginea interioară asfalt ~8.56 m).
//   - Insula centrală are raza exterioară R = 7.4 m (marjă liberă >= 1.1 m pe tot conturul).
//   - Benzinăria Petrom (inloc: [99]) respectă distanța liberă față de e[218] și e[1928].
import {dr} from './curte.js';

const V3 = (x, y, z) => [x, y, z];

// ---- Texturi procedurale pe canvas (fără a atinge desene.js sau scena.js) ----
function texCanvas(THREE, w, h, fn, srgb = true) {
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');
  fn(ctx, w, h);
  const t = new THREE.CanvasTexture(cv);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function panouDublu(THREE, scene, ies, x, y, z, ry, w, h, mat, gros = 0.05) {
  const geo = new THREE.BoxGeometry(w, h, gros);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, y, z);
  mesh.rotation.y = ry;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
  ies.push(mesh);
  return mesh;
}

function makeChevronMat(THREE) {
  const map = texCanvas(THREE, 512, 192, (ctx, w, h) => {
    ctx.fillStyle = '#f2c21a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1f1f1f';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    // Săgeți chevron roșii-negre orientate spre dreapta (sensul giratoriului)
    ctx.fillStyle = '#d62828';
    const count = 4;
    const step = (w - 40) / count;
    for (let i = 0; i < count; i++) {
      const x0 = 24 + i * step;
      const tip = x0 + step * 0.72;
      ctx.beginPath();
      ctx.moveTo(x0, 20);
      ctx.lineTo(x0 + step * 0.36, 20);
      ctx.lineTo(tip + step * 0.14, h / 2);
      ctx.lineTo(x0 + step * 0.36, h - 20);
      ctx.lineTo(x0, h - 20);
      ctx.lineTo(tip - step * 0.22, h / 2);
      ctx.closePath();
      ctx.fill();
    }
  });
  return new THREE.MeshStandardMaterial({map, roughness: 0.45, metalness: 0.1});
}

function makeKeepRightMat(THREE) {
  const map = texCanvas(THREE, 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 122, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f56a8';
    ctx.beginPath();
    ctx.arc(w / 2, h / 2, 110, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.rotate(Math.PI / 4);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 26;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -68);
    ctx.lineTo(0, 56);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(0, 82);
    ctx.lineTo(-42, 32);
    ctx.lineTo(42, 32);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });
  return new THREE.MeshStandardMaterial({map, transparent: true, alphaTest: 0.45, roughness: 0.4, side: THREE.DoubleSide});
}

function makeYieldMat(THREE) {
  const map = texCanvas(THREE, 256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.beginPath();
    ctx.moveTo(w / 2, h - 18);
    ctx.lineTo(20, 24);
    ctx.lineTo(w - 20, 24);
    ctx.closePath();
    ctx.fillStyle = '#d62828';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w / 2, h - 54);
    ctx.lineTo(56, 46);
    ctx.lineTo(w - 56, 46);
    ctx.closePath();
    ctx.fillStyle = '#f8f9fa';
    ctx.fill();
  });
  return new THREE.MeshStandardMaterial({map, transparent: true, alphaTest: 0.45, roughness: 0.4, side: THREE.DoubleSide});
}

function makeTouristSignMat(THREE) {
  const map = texCanvas(THREE, 512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#6f4528';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    // Casetă albă mică în stânga cu iconiță mănăstire
    ctx.fillStyle = '#f5f1e8';
    ctx.fillRect(28, 42, 92, 172);
    ctx.fillStyle = '#5d3920';
    ctx.beginPath();
    ctx.moveTo(74, 62);
    ctx.lineTo(104, 106);
    ctx.lineTo(44, 106);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(54, 106, 40, 82);
    ctx.fillRect(71, 48, 6, 18);
    ctx.fillRect(65, 53, 18, 5);
    // Text alb
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px Arial, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Mănăstirea Sf.', 138, 100);
    ctx.fillText('Pantelimon', 138, 152);
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('10 km', 138, 206);
    // Săgeată dreapta
    ctx.beginPath();
    ctx.moveTo(410, 118);
    ctx.lineTo(450, 118);
    ctx.lineTo(450, 96);
    ctx.lineTo(486, 128);
    ctx.lineTo(450, 160);
    ctx.lineTo(450, 138);
    ctx.lineTo(410, 138);
    ctx.closePath();
    ctx.fill();
  });
  return new THREE.MeshStandardMaterial({map, roughness: 0.45, metalness: 0.08});
}

function makeBollardStripeMat(THREE) {
  const map = texCanvas(THREE, 128, 256, (ctx, w, h) => {
    ctx.fillStyle = '#f2f2f2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d62828';
    for (let y = -64; y < h + 64; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y + 32);
      ctx.lineTo(w / 2, y);
      ctx.lineTo(w, y + 32);
      ctx.lineTo(w, y + 54);
      ctx.lineTo(w / 2, y + 22);
      ctx.lineTo(0, y + 54);
      ctx.closePath();
      ctx.fill();
    }
  });
  return new THREE.MeshStandardMaterial({map, roughness: 0.4});
}

function makePetromFasciaMat(THREE) {
  const map = texCanvas(THREE, 1024, 192, (ctx, w, h) => {
    // Verde principal Petrom / stație (#1d7044)
    ctx.fillStyle = '#1d7044';
    ctx.fillRect(0, 0, w, h);
    // Bandă subțire albă jos
    ctx.fillStyle = '#f4f6f5';
    ctx.fillRect(0, h - 22, w, 22);
    // Bandă roșie accent sus și triunghi lateral
    ctx.fillStyle = '#d62828';
    ctx.fillRect(0, 0, w, 20);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(150, 0);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w, 0);
    ctx.lineTo(w - 110, 0);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();
    // Text PETROM curat
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 94px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('PETROM', w / 2 + 12, h / 2 + 4);
  });
  return new THREE.MeshStandardMaterial({map, roughness: 0.35, metalness: 0.12});
}

function makeTotemMat(THREE) {
  const map = texCanvas(THREE, 256, 768, (ctx, w, h) => {
    ctx.fillStyle = '#1d7044';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#d62828';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, 125);
    ctx.lineTo(0, 165);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 46px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('PETROM', w / 2, 86);
    const rows = [
      ['BENZINĂ 95', '7.28'],
      ['MOTORINĂ', '7.42'],
      ['EXTRA 99', '7.95'],
      ['GPL AUTO', '3.49'],
    ];
    rows.forEach(([label, price], idx) => {
      const y = 205 + idx * 128;
      ctx.fillStyle = '#0e2418';
      ctx.fillRect(20, y, w - 40, 102);
      ctx.strokeStyle = '#6dc28a';
      ctx.lineWidth = 3;
      ctx.strokeRect(20, y, w - 40, 102);
      ctx.fillStyle = '#d6f5e0';
      ctx.font = 'bold 24px Arial, sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(label, 34, y + 32);
      ctx.fillStyle = '#ffdf4d';
      ctx.font = 'bold 54px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(price, w - 34, y + 84);
    });
  });
  return new THREE.MeshStandardMaterial({
    map,
    roughness: 0.35,
    emissive: new THREE.Color('#183a26'),
    emissiveMap: map,
    emissiveIntensity: 0.35,
  });
}

// Gard românesc din panouri prefabricate de beton cu stâlpi (poza_8039.jpg, poza_8174.jpg)
function gardBetonPanouri(z, K, S, hex, a, b, h = 2.0) {
  const A = K.la(a[0], a[1]);
  const B = K.la(b[0], b[1]);
  const dx = B[0] - A[0], dz = B[1] - A[1];
  const len = Math.hypot(dx, dz);
  const ang = Math.atan2(-dz, dx);
  const n = Math.max(1, Math.round(len / 2.6));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const x = A[0] + dx * t, gz = A[1] + dz * t;
    z.cutie(x, h / 2, gz, ang, 0.09, h / 2 + 0.05, 0.11, S.BETON, hex('#aba79e'));
  }
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = A[0] + dx * t, gz = A[1] + dz * t;
    const seg = len / n;
    // Panouri orizontale suprapuse cu rosturi subtile
    for (let r = 0; r < 4; r++) {
      const yr = 0.25 + r * ((h - 0.1) / 4);
      const shade = r % 2 ? '#b8b4aa' : '#c2beb5';
      z.cutie(x, yr, gz, ang, seg / 2 - 0.04, (h - 0.18) / 8, 0.055, S.BETON, hex(shade));
    }
    z.cutie(x, h + 0.04, gz, ang, seg / 2 - 0.02, 0.04, 0.085, S.BETON, hex('#a29e95'));
  }
}

// TIR alb parcat pe lotul din est (poza_6773.jpg)
function tirAlb(z, K, S, hex, sx, dz, uDeg) {
  const rad = uDeg * Math.PI / 180;
  const c = Math.cos(rad), s = Math.sin(rad);
  const local = (lx, ly, lz) => {
    const p = K.la(sx + lx * c - lz * s, dz + lx * s + lz * c);
    return [p[0], ly, p[1]];
  };
  const ang = K.ang(uDeg);
  const put = (lx, ly, lz, hx, hy, hz, mat, col) => {
    const p = local(lx, ly, lz);
    z.cutie(p[0], p[1], p[2], ang, hx, hy, hz, mat, hex(col));
  };
  // Semiremorcă albă lungă (12.4 m x 2.5 m x 2.75 m)
  put(-2.2, 2.58, 0, 6.2, 1.38, 1.25, S.VOPSEA, '#eceee9');
  // Cadru spate uși & bandă roșie reflectorizantă
  put(-8.42, 2.58, 0, 0.05, 1.36, 1.24, S.VOPSEA, '#d9dcd7');
  put(-8.45, 1.26, 0, 0.04, 0.07, 1.22, S.VOPSEA, '#cc2a24');
  // Șasiu remorcă
  put(-2.2, 1.02, 0, 5.8, 0.16, 1.05, S.VOPSEA, '#34373a');
  // 3 axe roți remorcă
  for (const ax of [-6.8, -5.5, -4.2]) {
    for (const side of [-1.08, 1.08]) {
      put(ax, 0.52, side, 0.48, 0.48, 0.16, S.VOPSEA, '#222427');
      put(ax, 0.52, side * 1.06, 0.24, 0.24, 0.13, S.VOPSEA, '#b5b8ba');
    }
  }
  // Cabină tractor albă
  put(5.6, 1.98, 0, 1.35, 1.28, 1.22, S.VOPSEA, '#f2f4f0');
  // Parbriz și geamuri laterale
  put(6.96, 2.38, 0, 0.04, 0.46, 1.08, S.VOPSEA, '#22313b');
  put(5.9, 2.38, 1.22, 0.52, 0.42, 0.04, S.VOPSEA, '#22313b');
  put(5.9, 2.38, -1.22, 0.52, 0.42, 0.04, S.VOPSEA, '#22313b');
  // Grilă și bară față
  put(6.98, 1.48, 0, 0.04, 0.36, 0.78, S.VOPSEA, '#2c2f33');
  put(6.96, 0.94, 0, 0.12, 0.22, 1.22, S.VOPSEA, '#d9dce0');
  // Faruri
  put(6.98, 0.96, 0.92, 0.05, 0.11, 0.18, S.VOPSEA, '#f6f2d8');
  put(6.98, 0.96, -0.92, 0.05, 0.11, 0.18, S.VOPSEA, '#f6f2d8');
  // Spoiler plafon
  put(5.2, 3.48, 0, 0.95, 0.28, 1.18, S.VOPSEA, '#e8ebe6');
  // Șasiu și roți tractor
  put(4.8, 0.88, 0, 1.85, 0.18, 0.95, S.VOPSEA, '#2d3033');
  for (const ax of [3.75, 6.15]) {
    for (const side of [-1.08, 1.08]) {
      put(ax, 0.52, side, 0.48, 0.48, 0.16, S.VOPSEA, '#222427');
      put(ax, 0.52, side * 1.06, 0.24, 0.24, 0.13, S.VOPSEA, '#b5b8ba');
    }
  }
}

// Insulă triunghiulară de separare joasă, cu bordură beton alb-gri
function insulaTriunghi(z, K, S, hex, ptsLocal, h = 0.16) {
  const world = ptsLocal.map(([s, d]) => K.la(s, d));
  // Umplutură pietriș/beton
  z.plan([world], h, S.BETON, hex('#c4bfb4'));
  // Bordură perimetrală curată cu segmente scurte
  const n = world.length;
  for (let i = 0; i < n; i++) {
    const a = world[i], b = world[(i + 1) % n];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const ang = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
    z.cutie(mx, h / 2, mz, ang, len / 2 + 0.04, h / 2 + 0.02, 0.12, S.BETON, hex('#dcdad2'));
    z.perete(a[0], a[1], b[0], b[1], 0, h, S.BETON, hex('#d4d2ca'));
  }
}

// ============================================================================
// 1. GIRATORIU ȘOS. ALEXANDRIA-PITEȘTI × CENTURA
// ============================================================================
const giratoriu = {
  id: 'pitesti_giratoriu',
  o: [1638.0, -867.5],
  az: 0,
  faraFise: 1,
  inloc: [],
  // Goleste DOAR insulele și loturile adiacente (fără să strice asfaltul drumurilor!)
  goleste: [
    // Insula centrală (diametru ~15m)
    dr(-7.8, 7.8, -7.8, 7.8),
    // Colțul SE cu indicatorul turistic și salcia mare
    dr(-3, 28, -46, -18),
    // Lotul pietruit de TIR din est (la sud de e[220] și nord de e[1928])
    dr(46, 86, -42, -16),
  ],
  sol: [
    // Lot pietriș pentru parcarea TIR-ului în est
    {
      m: 'pietris',
      h: 0.02,
      c: '#b5a892',
      p: [[-3, 18], [8, 18], [16, 26], [10, 32], [-3, 28]].map(([a, b]) => [a + 54, b - 46]),
    },
  ],
  linii: [],
  ziduri: [],
  garduri: [],
  // Pomi mari (tip 1 = salcie, 3 = plop, 18 = plopc / plop columnar)
  pomi: [
    // Salcia și plopul mare chiar lângă indicatorul turistic (poza_6773.jpg)
    [1, 35.0, 35.0, 145],
    [3, 40.5, 38.5, 160],
    [1, 29.0, 31.5, 118],
    // Plopi și sălcii pe marginea lotului din est și nord-est
    [3, 55.0, 12.0, 165],
    [18, 62.0, 10.5, 175],
    [1, 78.0, 16.0, 140],
    [3, 82.0, 34.0, 155],
    // Aliniament de plopi și sălcii pe laturile de vest / nord-vest
    [1, -36.0, -14.0, 138],
    [3, -44.0, -6.0, 155],
    // removed tree [18, -32.0, 16.0, 170] (on cl2 approach road)
    [3, -28.0, 26.0, 150],
    [1, -18.0, 32.0, 128],
    // Pomi pe colțul de nord / sud-vest
    [3, -12.0, -40.0, 145],
    [1, 24.0, -34.0, 130],
    [18, 34.0, -28.0, 165],
  ],
  obiecte: [
    // Tufe joase decorative în centrul insulei giratoriului
    ['tufis', 0.0, 0.0, 15, 0.9, 0.34],
    ['tufis', 1.1, 0.6, 82, 0.72, 0.32],
    ['tufis', -1.0, 0.5, 140, 0.75, 0.32],
    ['tufis', 0.2, -1.1, 210, 0.7, 0.32],
    ['tufis_alb', -0.6, -0.7, 45, 0.62, 0.32],
    // Stâlpi de iluminat stradal amplasați pe marginile libere
    ['lampa', 28.0, 26.5, 135, 1.0, 0],
    ['lampa', 48.0, 20.5, 90, 1.0, 0],
    ['lampa', -26.5, -18.0, -45, 1.0, 0],
    ['lampa', -24.5, 22.0, -135, 1.0, 0],
    ['lampa', 18.0, -31.5, 45, 1.0, 0],
    // Mașini parcate pe acostament/lot SE lângă salcie (poza_6773.jpg, poza_8039.jpg)
    ['break_', 31.5, 24.5, 125, 1.0, 0, '#d8dce0'],
    ['hatch', 33.8, 22.8, 125, 1.0, 0, '#e3cf3a'],
    ['sedan', 36.2, 21.2, 125, 1.0, 0, '#274775'],
    // Dubă albă parcată pe marginea lotului pietruit din est
    ['duba', 71.0, 27.5, -8, 1.0, 0, '#eaede8'],
  ],
  anume({z, det, K, S, hex, THREE, scene, ies}) {
    // ------------------------------------------------------------------
    // A. Insula centrală a giratoriului: bordură albă + pietriș + reflectoare
    // ------------------------------------------------------------------
    const R = 7.35;
    const N = 32;
    const ringOuter = [];
    const ringInner = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      ringOuter.push(K.la(Math.cos(a) * R, Math.sin(a) * R));
      ringInner.push(K.la(Math.cos(a) * (R - 0.55), Math.sin(a) * (R - 0.55)));
    }
    // Baza de pietriș (ridicată ușor ca în poza_8174.jpg)
    z.plan([ringOuter], 0.24, S.PIETRIS, hex('#a29785'));
    // Movilă centrală fină de pietriș + inel interior jos
    const innerMound = [];
    for (let i = 0; i < N; i++) {
      const a = (i / N) * Math.PI * 2;
      innerMound.push(K.la(Math.cos(a) * 5.2, Math.sin(a) * 5.2));
    }
    z.plan([innerMound], 0.34, S.PIETRIS, hex('#978c7a'));
    // Triunghiurile pantei de pietriș între R-0.55 și 5.2 (toate cu 3 UV-uri!)
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N;
      const p0 = ringInner[i], p1 = ringInner[j];
      const q0 = innerMound[i], q1 = innerMound[j];
      const v0 = new THREE.Vector3(p0[0], 0.24, p0[1]);
      const v1 = new THREE.Vector3(p1[0], 0.24, p1[1]);
      const v2 = new THREE.Vector3(q1[0], 0.34, q1[1]);
      const v3 = new THREE.Vector3(q0[0], 0.34, q0[1]);
      z.tri(v0, v1, v2, S.PIETRIS, hex('#9c917f'), [0, 0], [1, 0], [1, 1]);
      z.tri(v0, v2, v3, S.PIETRIS, hex('#9c917f'), [0, 0], [1, 1], [0, 1]);
    }
    // Bordura perimetrală segmentată alb-gri + reflectoare mici
    for (let i = 0; i < N; i++) {
      const a = ringOuter[i], b = ringOuter[(i + 1) % N];
      const seg = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const ang = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      const shade = i % 2 ? '#e0ded7' : '#d5d2ca';
      z.cutie(mx, 0.14, mz, ang, seg / 2 + 0.02, 0.14, 0.22, S.BETON, hex(shade));
      if (i % 2 === 0) {
        det.cutie(mx, 0.29, mz, ang, 0.08, 0.02, 0.08, S.VOPSEA, hex('#2e3135'));
      }
    }

    // ------------------------------------------------------------------
    // B. Semne chevron galben-roșii + discuri albastre pe insula centrală
    // ------------------------------------------------------------------
    const chevronMat = makeChevronMat(THREE);
    const keepRightMat = makeKeepRightMat(THREE);
    const yieldMat = makeYieldMat(THREE);
    const bollardMat = makeBollardStripeMat(THREE);
    const touristMat = makeTouristSignMat(THREE);
    const poleMat = new THREE.MeshStandardMaterial({color: '#9aa0a6', roughness: 0.45, metalness: 0.6});

    const addPole = (wx, wz, h, r = 0.04) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 8), poleMat);
      m.position.set(wx, h / 2, wz);
      m.castShadow = true;
      scene.add(m);
      ies.push(m);
    };

    // 4 ansambluri chevron cu fața spre cele 4 intrări (NW, NE, SE, SW)
    const approaches = [225, 315, 45, 135]; // grade în jurul centrului
    for (const deg of approaches) {
      const rad = deg * Math.PI / 180;
      const sx = Math.cos(rad) * 4.35;
      const dz = Math.sin(rad) * 4.35;
      const [wx, wz] = K.la(sx, dz);
      // Normale spre exteriorul giratoriului
      const ry = Math.atan2(wx - K.o[0], wz - K.o[1]);
      const px = Math.cos(ry) * 0.62;
      const pz = -Math.sin(ry) * 0.62;
      addPole(wx + px, wz + pz, 2.25, 0.042);
      addPole(wx - px, wz - pz, 2.25, 0.042);
      panouDublu(THREE, scene, ies, wx, 1.85, wz, ry, 2.2, 0.72, chevronMat, 0.055);
      // Disc albastru ocolire prin dreapta sub panoul chevron
      const disk = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.76), keepRightMat);
      disk.position.set(wx + Math.sin(ry) * 0.05, 1.05, wz + Math.cos(ry) * 0.05);
      disk.rotation.y = ry;
      scene.add(disk);
      ies.push(disk);
    }

    // ------------------------------------------------------------------
    // C. Insule triunghiulare de separare (compacte, cu borduri albe curate)
    //    Fiecare poartă stâlp cu dungi roșu-alb + disc albastru + triunghi cedează
    // ------------------------------------------------------------------
    const splitters = [
      // SE approach (lângă poza_6773.jpg)
      {
        tri: [[15.8, 12.6], [20.4, 15.2], [17.4, 16.9]],
        nose: [19.4, 15.6],
        ryIn: Math.atan2(1.0, 0.8),
      },
      // SW approach
      {
        tri: [[-6.8, 16.5], [-10.2, 22.8], [-5.2, 22.2]],
        nose: [-8.2, 21.6],
        ryIn: Math.atan2(-0.5, 1.0),
      },
      // NW approach
      {
        tri: [[-14.8, -12.6], [-20.2, -16.8], [-15.8, -19.2]],
        nose: [-18.4, -17.4],
        ryIn: Math.atan2(-0.8, -0.7),
      },
      // NE approach
      {
        tri: [[6.2, -15.8], [9.8, -21.8], [12.4, -19.4]],
        nose: [10.4, -20.2],
        ryIn: Math.atan2(0.7, -0.9),
      },
    ];
    for (const sp of splitters) {
      insulaTriunghi(z, K, S, hex, sp.tri, 0.16);
      const [nx, nz] = K.la(sp.nose[0], sp.nose[1]);
      // Bornă verticală alb-roșu + disc albastru spre fluxul care intră
      const boll = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.88, 0.08), bollardMat);
      boll.position.set(nx, 0.6, nz);
      boll.rotation.y = sp.ryIn;
      boll.castShadow = true;
      scene.add(boll);
      ies.push(boll);
      addPole(nx, nz, 2.05, 0.036);
      const kr = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.68), keepRightMat);
      kr.position.set(nx + Math.sin(sp.ryIn) * 0.05, 1.62, nz + Math.cos(sp.ryIn) * 0.05);
      kr.rotation.y = sp.ryIn;
      scene.add(kr);
      ies.push(kr);
      const yd = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.66), yieldMat);
      yd.position.set(nx + Math.sin(sp.ryIn) * 0.05, 2.28, nz + Math.cos(sp.ryIn) * 0.05);
      yd.rotation.y = sp.ryIn;
      scene.add(yd);
      ies.push(yd);
    }

    // ------------------------------------------------------------------
    // D. Indicatorul turistic maro „Mănăstirea Sf. Pantelimon 10 km” (SE)
    //    și triunghiul Cedează trecerea (poza_6773.jpg)
    // ------------------------------------------------------------------
    const [tx, tz] = K.la(27.0, 29.0); // world ~(1665.0, -896.5) — clear 4.7m de e[242]
    const tRy = Math.atan2(-1, -0.7);
    const tpx = Math.cos(tRy) * 0.72;
    const tpz = -Math.sin(tRy) * 0.72;
    addPole(tx + tpx, tz + tpz, 2.45, 0.042);
    addPole(tx - tpx, tz - tpz, 2.45, 0.042);
    panouDublu(THREE, scene, ies, tx, 2.08, tz, tRy, 2.05, 1.02, touristMat, 0.05);

    const [yx, yz] = K.la(23.5, 25.5); // world ~(1661.5, -893.0) — clear 3.0m de e[242]
    addPole(yx, yz, 2.6, 0.038);
    const ydSE = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.75), yieldMat);
    ydSE.position.set(yx + Math.sin(tRy) * 0.045, 2.28, yz + Math.cos(tRy) * 0.045);
    ydSE.rotation.y = tRy;
    scene.add(ydSE);
    ies.push(ydSE);
    const krSE = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.66), keepRightMat);
    krSE.position.set(yx + Math.sin(tRy) * 0.045, 1.56, yz + Math.cos(tRy) * 0.045);
    krSE.rotation.y = tRy;
    scene.add(krSE);
    ies.push(krSE);

    // ------------------------------------------------------------------
    // E. TIR alb parcat pe lotul din est (world ~1698, -896 — clear 9.76m!)
    // ------------------------------------------------------------------
    tirAlb(z, K, S, hex, 60.0, 28.5, -8);

    // ------------------------------------------------------------------
    // F. Garduri prefabricate din panouri de beton (poza_8039.jpg, poza_8174.jpg)
    // ------------------------------------------------------------------
    gardBetonPanouri(z, K, S, hex, [-34, -22], [-50, -6], 2.0);
    gardBetonPanouri(z, K, S, hex, [-50, -6], [-42, 22], 2.0);
    gardBetonPanouri(z, K, S, hex, [46, 38], [84, 38], 2.1);
    gardBetonPanouri(z, K, S, hex, [84, 38], [84, 14], 2.1);
    gardBetonPanouri(z, K, S, hex, [28, -32], [58, -32], 2.0);
  },
};

// ============================================================================
// 2. BENZINĂRIA PETROM (inloc: [99], centrată pe b[99] la 1773.8, -924.3)
// ============================================================================
const petromStation = {
  id: 'pitesti_petrom',
  o: [1773.8, -924.3],
  az: 45,
  faraFise: 1,
  inloc: [99],
  goleste: [
    dr(-19, 15, -7.5, 14),
  ],
  sol: [
    // Platformă de beton pentru benzinărie (ridicată ușor deasupra terenului)
    {m: 'beton', h: 0.06, c: '#bcb8af', p: dr(-16.5, 13.5, -6.5, 12.8)},
  ],
  linii: [],
  ziduri: [],
  garduri: [],
  pomi: [
    [1, -18.5, 10.5, 118],
    [3, 15.5, 12.5, 145],
    [18, 16.5, 4.0, 130],
  ],
  obiecte: [
    // Mașini parcate / la pompe (toate pe platforma de beton, departe de e[218])
    ['logan', -3.8, -0.9, 0, 1.0, 0, '#d8dce0'],
    ['suv', 4.0, 2.2, 180, 1.0, 0, '#2a3c4f'],
    ['clio', -10.2, 6.2, 90, 1.0, 0, '#b92d27'],
    ['sedan', 10.0, 6.8, 90, 1.0, 0, '#3a424a'],
    ['cos', -6.8, 5.2, 0, 1.0, 0],
    ['cos', 6.8, 5.2, 0, 1.0, 0],
  ],
  cladiri: [
    // Magazinul / stația din spatele copertinei (partea NE: d = 6.2..11.8)
    {
      id: 'petrom_magazin',
      R: [-6.5, 6.5, 6.2, 11.8],
      H: 4.1,
      per: ['ten', '#eceae4'],
      soclu: [0.35, '#8a8d8f'],
      acop: [{t: 'terasa', atic: 0.65, am: 'ten', ac: '#1d7044'}],
      lat: {
        // Fațada dinspre pompe (spre -d)
        3: {
          goluri: [
            [1.0, 4.2, 0.75, 2.65, {c: '#2d3b38', canat: 3, vit: 1}],
            [4.9, 7.6, 0.12, 2.75, {c: '#1d7044', canat: 2, geam: 0.85}, 'u'],
            [8.3, 11.6, 0.75, 2.65, {c: '#2d3b38', canat: 3, vit: 1}],
          ],
          cutii: [
            // Bandă verde + accent roșu sub atic
            [6.5, 3.85, 0.05, 6.5, 0.34, 0.06, 'vop', '#1d7044'],
            [6.5, 4.28, 0.06, 6.5, 0.11, 0.06, 'vop', '#d62828'],
            // Copertină deasupra ușii
            [6.25, 3.05, 0.55, 1.8, 0.08, 0.55, 'vop', '#1d7044'],
          ],
        },
        0: {goluri: [[1.6, 3.8, 1.1, 2.4, {c: '#2d3b38', canat: 2}]]},
        2: {aer: [[2.5, 2.8, 0.04], [4.0, 2.8, 0.04]]},
      },
    },
  ],
  anume({z, K, S, hex, THREE, scene, ies}) {
    const fasciaMat = makePetromFasciaMat(THREE);
    const totemMat = makeTotemMat(THREE);
    const whiteUnderMat = new THREE.MeshBasicMaterial({color: '#f7f9f7'});
    const ledMat = new THREE.MeshBasicMaterial({color: '#ffffff'});
    const redMat = new THREE.MeshStandardMaterial({color: '#d62828', roughness: 0.4});
    const greenMat = new THREE.MeshStandardMaterial({color: '#1d7044', roughness: 0.4});

    // ------------------------------------------------------------------
    // A. Copertina mare verde (#1d7044) cu bandă/triunghi roșu și plafon alb luminat
    //    Poziționată în fața magazinului (s = -8.5..8.5, d = -5.2..4.2)
    // ------------------------------------------------------------------
    const cs = 0.0, cd = -0.5;
    const cw = 17.0, cl = 9.4;
    const yBot = 4.65, yTop = 5.58;
    const [cx, cz] = K.la(cs, cd);
    const ang = K.ang(0);

    // Miez structural al copertinei
    z.cutie(cx, (yBot + yTop) / 2, cz, ang, cw / 2 - 0.06, (yTop - yBot) / 2, cl / 2 - 0.06, S.VOPSEA, hex('#1d7044'));
    // Capac superior tablă gri deschis
    z.cutie(cx, yTop + 0.04, cz, ang, cw / 2, 0.04, cl / 2, S.TABLA, hex('#d9dde0'));

    // Panouri fascia PETROM pe cele 4 laturi
    const fH = yTop - yBot + 0.08;
    const fY = (yBot + yTop) / 2;
    for (const [os, od, w, ryOff] of [
      [0, -cl / 2, cw, Math.PI],
      [0, cl / 2, cw, 0],
      [-cw / 2, 0, cl, -Math.PI / 2],
      [cw / 2, 0, cl, Math.PI / 2],
    ]) {
      const [fx, fz] = K.la(cs + os, cd + od);
      panouDublu(THREE, scene, ies, fx, fY, fz, ang + ryOff, w, fH, fasciaMat, 0.06);
    }

    // Plafon alb luminat dedesubt + 6 corpuri LED încastrate
    const under = new THREE.Mesh(new THREE.PlaneGeometry(cw - 0.35, cl - 0.35), whiteUnderMat);
    under.position.set(cx, yBot - 0.01, cz);
    under.rotation.x = Math.PI / 2;
    under.rotation.z = -ang;
    scene.add(under);
    ies.push(under);

    for (const ls of [-5.2, 0, 5.2]) {
      for (const ld of [-2.2, 2.2]) {
        const [lx, lz] = K.la(cs + ls, cd + ld);
        const led = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.55), ledMat);
        led.position.set(lx, yBot - 0.03, lz);
        led.rotation.x = Math.PI / 2;
        led.rotation.z = -ang;
        scene.add(led);
        ies.push(led);
      }
    }

    // ------------------------------------------------------------------
    // B. 2 Insule de pompe + 4 stâlpi portanți + 4 pompe multi-furtun
    // ------------------------------------------------------------------
    for (const id of [-2.3, 1.3]) {
      const [ix, iz] = K.la(0, id);
      // Platformă insulă de beton cu bordură
      z.cutie(ix, 0.14, iz, ang, 6.2, 0.14, 0.72, S.BETON, hex('#cfccc3'));
      // Stâlpi de susținere ai copertinei (albi cu protecție galbenă la bază)
      for (const ps of [-4.6, 4.6]) {
        const [px, pz] = K.la(ps, id);
        z.cutie(px, 2.4, pz, ang, 0.22, 2.25, 0.22, S.VOPSEA, hex('#eef0ee'));
        z.cutie(px, 0.45, pz, ang, 0.25, 0.28, 0.25, S.VOPSEA, hex('#eab308'));
      }
      // Bolarzi de protecție la capetele insulei
      for (const bs of [-5.9, 5.9]) {
        const [bx, bz] = K.la(bs, id);
        z.cutie(bx, 0.58, bz, ang, 0.07, 0.44, 0.07, S.VOPSEA, hex('#eab308'));
        z.cutie(bx, 0.88, bz, ang, 0.075, 0.08, 0.075, S.VOPSEA, hex('#222426'));
      }
      // 2 pompe de carburant pe fiecare insulă
      for (const ds of [-2.2, 2.2]) {
        const [qx, qz] = K.la(ds, id);
        z.cutie(qx, 1.15, qz, ang, 0.48, 0.92, 0.3, S.VOPSEA, hex('#e8eae8'));
        // Cap verde (#1d7044) și bandă roșie laterală (#d62828)
        z.cutie(qx, 1.98, qz, ang, 0.5, 0.18, 0.32, S.VOPSEA, hex('#1d7044'));
        z.cutie(qx, 1.72, qz, ang, 0.5, 0.07, 0.32, S.VOPSEA, hex('#d62828'));
        // Ecran digital întunecat
        z.cutie(qx, 1.48, qz, ang, 0.32, 0.16, 0.325, S.VOPSEA, hex('#1f262a'));
        // Furtunuri negre laterale
        z.cutie(qx + 0.52 * Math.cos(ang), 1.12, qz - 0.52 * Math.sin(ang), ang, 0.04, 0.42, 0.04, S.VOPSEA, hex('#1a1c1e'));
        z.cutie(qx - 0.52 * Math.cos(ang), 1.12, qz + 0.52 * Math.sin(ang), ang, 0.04, 0.42, 0.04, S.VOPSEA, hex('#1a1c1e'));
      }
    }

    // ------------------------------------------------------------------
    // C. Totem luminos de prețuri pe colțul spre drum (s = -14.8, d = -4.2)
    // ------------------------------------------------------------------
    const [tx, tz] = K.la(-14.8, -4.2);
    const tBase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.45, 0.55), greenMat);
    tBase.position.set(tx, 0.225, tz);
    tBase.rotation.y = ang + Math.PI / 2;
    scene.add(tBase);
    ies.push(tBase);

    const tBody = new THREE.Mesh(new THREE.BoxGeometry(1.55, 5.4, 0.38), [
      greenMat, greenMat, redMat, greenMat, totemMat, totemMat,
    ]);
    tBody.position.set(tx, 3.15, tz);
    tBody.rotation.y = ang + Math.PI / 2;
    tBody.castShadow = true;
    scene.add(tBody);
    ies.push(tBody);
  },
};

export const pitestiGiratoriu = [giratoriu, petromStation];
