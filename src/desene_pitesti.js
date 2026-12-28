// Semne, totem, sigle și reclame pentru zona RAR Teleorman & Vulcanizare (Șoseaua Alexandria-Pitești).
import {DESENE, txt} from './desene.js';

const r = (x, a, b, w, h, c) => { x.fillStyle = c; x.fillRect(a, b, w, h); };
const cerc = (x, a, b, R, c) => { x.fillStyle = c; x.beginPath(); x.arc(a, b, R, 0, Math.PI * 2); x.fill(); };

// Emblema stilizată RAR (litera R în arc albastru închis)
function deseneazaR(x, cx, cy, s, cul = '#1e3a6e', fundal = '#e6e7e3') {
  x.save();
  x.translate(cx, cy);
  x.strokeStyle = cul;
  x.lineWidth = s * 0.14;
  x.lineCap = 'round';
  x.lineJoin = 'round';
  // Cadru ușor curbat / cerc întrerupt
  x.beginPath();
  x.arc(0, 0, s * 0.42, Math.PI * 0.18, Math.PI * 1.88);
  x.stroke();
  // Tulpina verticală și bucla literei R
  x.fillStyle = cul;
  r(x, -s * 0.24, -s * 0.28, s * 0.13, s * 0.56, cul);
  x.beginPath();
  x.moveTo(-s * 0.18, -s * 0.28);
  x.lineTo(s * 0.08, -s * 0.28);
  x.quadraticCurveTo(s * 0.27, -s * 0.28, s * 0.27, -s * 0.09);
  x.quadraticCurveTo(s * 0.27, s * 0.07, s * 0.06, s * 0.07);
  x.lineTo(-s * 0.18, s * 0.07);
  x.closePath();
  x.fill();
  // Gol interior buclă
  x.fillStyle = fundal;
  x.beginPath();
  x.moveTo(-s * 0.11, -s * 0.17);
  x.lineTo(s * 0.04, -s * 0.17);
  x.quadraticCurveTo(s * 0.14, -s * 0.17, s * 0.14, -s * 0.085);
  x.quadraticCurveTo(s * 0.14, -s * 0.02, s * 0.04, -s * 0.02);
  x.lineTo(-s * 0.11, -s * 0.02);
  x.closePath();
  x.fill();
  // Picior diagonal al lui R
  x.fillStyle = cul;
  x.beginPath();
  x.moveTo(-s * 0.02, s * 0.04);
  x.lineTo(s * 0.11, s * 0.04);
  x.lineTo(s * 0.28, s * 0.28);
  x.lineTo(s * 0.13, s * 0.28);
  x.closePath();
  x.fill();
  x.restore();
}

Object.assign(DESENE, {
  // Firma de pe aticul clădirii RAR Teleorman
  rar_firma(x, w, h) {
    r(x, 0, 0, w, h, '#e8e9e6');
    r(x, 0, h * 0.88, w, h * 0.12, '#1f3b6e');
    txt(x, 'Registrul Auto Român', w * 0.5, h * 0.36, h * 0.42, '#1b2b48', {lat: w * 0.9});
    txt(x, 'Reprezentanța Teleorman', w * 0.5, h * 0.72, h * 0.25, '#2b3e5e', {lat: w * 0.82});
  },

  // Sigla albastră R din colțul fațadei RAR
  rar_logo(x, w, h) {
    r(x, 0, 0, w, h, '#e5e6e2');
    x.strokeStyle = '#c5c7c2';
    x.lineWidth = Math.max(0.02, h * 0.03);
    x.strokeRect(h * 0.02, h * 0.02, w - h * 0.04, h - h * 0.04);
    deseneazaR(x, w * 0.5, h * 0.5, Math.min(w, h) * 0.88, '#1e3a6e', '#e5e6e2');
  },

  // Totem vertical gri-alb cu sigla R la intrarea în RAR
  rar_totem(x, w, h) {
    r(x, 0, 0, w, h, '#d7d8d4');
    r(x, 0, 0, w, h * 0.04, '#2d3138');
    r(x, w * 0.06, h * 0.06, w * 0.88, h * 0.34, '#e9eae6');
    x.strokeStyle = '#b4b7b2';
    x.lineWidth = w * 0.03;
    x.strokeRect(w * 0.06, h * 0.06, w * 0.88, h * 0.34);
    deseneazaR(x, w * 0.5, h * 0.23, Math.min(w * 0.76, h * 0.28), '#1d396b', '#e9eae6');
    r(x, w * 0.14, h * 0.44, w * 0.72, h * 0.015, '#1d396b');
    txt(x, 'R.A.R.', w * 0.5, h * 0.51, h * 0.075, '#1d2d4a', {lat: w * 0.76});
    txt(x, 'TELEORMAN', w * 0.5, h * 0.58, h * 0.038, '#2d333c', {lat: w * 0.78});
    r(x, 0, h * 0.84, w, h * 0.16, '#2d3035');
    r(x, w * 0.18, h * 0.89, w * 0.64, h * 0.025, '#4b525c');
  },

  // Prelată / caroserie alb-verde lime VAN TOL pentru camioane și remorci
  vantol(x, w, h) {
    r(x, 0, 0, w, h, '#f4f5f2');
    // Bandă inferioară verde lime
    r(x, 0, h * 0.62, w, h * 0.38, '#38b32c');
    r(x, 0, h * 0.59, w, h * 0.035, '#2b8a22');
    // Rosturi fine de panou
    x.strokeStyle = 'rgba(0,0,0,0.08)';
    x.lineWidth = h * 0.008;
    for (let i = 1; i < 6; i++) {
      x.beginPath();
      x.moveTo(w * i / 6, 0);
      x.lineTo(w * i / 6, h);
      x.stroke();
    }
    // Emblema circulară VAN TOL (portocaliu + verde)
    const cx = w * 0.25, cy = h * 0.34, R = h * 0.16;
    x.save();
    x.lineWidth = h * 0.045;
    x.strokeStyle = '#e56f1f';
    x.beginPath();
    x.arc(cx, cy, R, Math.PI * 0.9, Math.PI * 2.05);
    x.stroke();
    x.strokeStyle = '#38b32c';
    x.beginPath();
    x.arc(cx, cy, R, Math.PI * 0.0, Math.PI * 0.95);
    x.stroke();
    x.restore();
    // Textul VAN TOL
    txt(x, 'VAN TOL', w * 0.58, h * 0.35, h * 0.24, '#1b3620', {lat: w * 0.52});
    // Accente albe fine în banda verde
    r(x, w * 0.08, h * 0.80, w * 0.84, h * 0.025, 'rgba(255,255,255,0.4)');
  },

  // Panou stradal cu picioare roșii: VULCANIZARE ← 100 m
  vulcanizare_pit(x, w, h) {
    r(x, 0, 0, w, h, '#f6f5f1');
    x.strokeStyle = '#c82026';
    x.lineWidth = Math.min(w, h) * 0.04;
    x.strokeRect(w * 0.02, h * 0.02, w * 0.96, h * 0.96);
    // Antet cu telefon
    r(x, w * 0.02, h * 0.02, w * 0.96, h * 0.12, '#2b2e33');
    txt(x, 'TEL: 0787 237 444', w * 0.5, h * 0.08, h * 0.075, '#f6f5f1', {lat: w * 0.82});
    // Titlu mare roșu
    txt(x, 'VULCANIZARE', w * 0.5, h * 0.27, h * 0.16, '#c82026', {lat: w * 0.88});
    // Subtitlu
    txt(x, 'AUTOTURISME · CAMIOANE · UTILAJE', w * 0.5, h * 0.42, h * 0.065, '#1f2328', {lat: w * 0.88});
    // Săgeată roșie ← 100 m
    x.fillStyle = '#c82026';
    x.beginPath();
    x.moveTo(w * 0.08, h * 0.60);
    x.lineTo(w * 0.24, h * 0.49);
    x.lineTo(w * 0.24, h * 0.55);
    x.lineTo(w * 0.90, h * 0.55);
    x.lineTo(w * 0.90, h * 0.65);
    x.lineTo(w * 0.24, h * 0.65);
    x.lineTo(w * 0.24, h * 0.71);
    x.closePath();
    x.fill();
    txt(x, '100 m', w * 0.56, h * 0.60, h * 0.11, '#ffffff', {lat: w * 0.45});
    // Text jos intervenții
    txt(x, 'PENTRU INTERVENȚII', w * 0.5, h * 0.78, h * 0.07, '#c82026', {lat: w * 0.8});
    txt(x, '0743 099 844 - 0787 237 444', w * 0.5, h * 0.89, h * 0.062, '#1f2328', {lat: w * 0.88});
  },

  // Indicator mai mic SAMEDAY CURIER ←
  sameday_pit(x, w, h) {
    r(x, 0, 0, w, h, '#f6f5f1');
    x.strokeStyle = '#c82026';
    x.lineWidth = Math.min(w, h) * 0.055;
    x.strokeRect(w * 0.03, h * 0.04, w * 0.94, h * 0.92);
    txt(x, 'SAMEDAY', w * 0.5, h * 0.30, h * 0.24, '#c82026', {lat: w * 0.84});
    txt(x, 'CURIER', w * 0.5, h * 0.58, h * 0.20, '#22262c', {lat: w * 0.68});
    // Săgeată roșie stânga jos
    x.fillStyle = '#c82026';
    x.beginPath();
    x.moveTo(w * 0.18, h * 0.81);
    x.lineTo(w * 0.33, h * 0.72);
    x.lineTo(w * 0.33, h * 0.77);
    x.lineTo(w * 0.80, h * 0.77);
    x.lineTo(w * 0.80, h * 0.85);
    x.lineTo(w * 0.33, h * 0.85);
    x.lineTo(w * 0.33, h * 0.90);
    x.closePath();
    x.fill();
  },

  // Indicator alb-negru de intrare în municipiul Alexandria
  alexandria_intrare(x, w, h) {
    r(x, 0, 0, w, h, '#f4f4f0');
    x.strokeStyle = '#181a1d';
    x.lineWidth = Math.min(w, h) * 0.08;
    x.strokeRect(w * 0.03, h * 0.06, w * 0.94, h * 0.88);
    txt(x, 'Alexandria', w * 0.5, h * 0.52, h * 0.46, '#141619', {lat: w * 0.84});
  }
});
