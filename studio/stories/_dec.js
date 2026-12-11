// Shared sets for the 16-31 Dec test batch (3 formats: « Tu passes par… », « Le secret sous tes yeux », « Ça a commencé à Paris »).
import * as THREE from 'three';

export const MODERN_COATS = [0x2a2a2a, 0x3a4a6a, 0x8a3a3a, 0xd8d0c0, 0x4a6a4a, 0x6a5a4a, 0x9a9a9a];

export function car(K, color = 0x3a4a6a) {
  const g = K.group(K.box(1.8, 0.7, 4.0, color, 0, 0.65, 0, { round: 0.15 }), K.box(1.6, 0.6, 2.0, 0x24303a, 0, 1.25, -0.2, { round: 0.12 }));
  for (const [x, z] of [[-0.85, -1.3], [0.85, -1.3], [-0.85, 1.3], [0.85, 1.3]]) { const w = K.cyl(0.35, 0.35, 0.25, 0x1a1a1a, x, 0.35, z, 10); w.rotation.z = Math.PI / 2; g.add(w); }
  g.add(K.box(1.5, 0.12, 0.05, 0xfff2c0, 0, 0.75, 2.02, { emissive: 0xfff0b0, ei: 0.6 }));
  return g;
}

// metro totem: yellow M roundel on a pole + station name board
export function metroTotem(K, station) {
  const g = K.group(K.cyl(0.06, 0.06, 3.4, 0x2a2a2a, 0, 1.7, 0, 8));
  const m = K.plane(0.9, 0.9, K.canvasTex(256, 256, (c) => { c.fillStyle = '#f2c230'; c.beginPath(); c.arc(128, 128, 124, 0, Math.PI * 2); c.fill(); c.fillStyle = '#1d1d1b'; c.font = 'bold 190px Inter'; c.textAlign = 'center'; c.fillText('M', 128, 196); }), 0, 3.5, 0.05, { transparent: true, glow: 0.5 });
  g.add(m);
  const b = K.plane(2.6, 0.5, K.canvasTex(800, 150, (c) => { c.fillStyle = '#1d3a6a'; c.fillRect(0, 0, 800, 150); c.fillStyle = '#fff'; c.font = 'bold 74px Inter'; c.textAlign = 'center'; c.fillText(station, 400, 102); }), 0, 2.75, 0.05);
  g.add(b);
  const stairs = K.group(); for (let i = 0; i < 6; i++) stairs.add(K.box(2.2, 0.2, 0.5, 0x9a9690, 0, -0.1 - i * 0.2, 1.0 + i * 0.5));
  stairs.add(K.box(0.08, 0.9, 3.2, 0x3f6a4a, -1.15, 0.45, 2.2)); stairs.add(K.box(0.08, 0.9, 3.2, 0x3f6a4a, 1.15, 0.45, 2.2));
  g.add(stairs);
  return g;
}

// a sunny modern street with traffic and passers-by
export function modernStreet(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xcfdbe2, fogColor: o.bg ?? 0xcfdbe2, near: 22, far: 75, hemi: 1.4, sun: 2.3, sunPos: [-8, 16, 10], shadowSize: 20 });
  K.parisStreet(scene, { len: 80, w: o.w ?? 12, road: 0x55575a, ground: 0x8a8580, seed: o.seed ?? 6 });
  const cars = [];
  for (let i = 0; i < (o.cars ?? 6); i++) { const c = car(K, [0x3a4a6a, 0xd8d0c0, 0x8a3a3a, 0x2a2a2a, 0x4a6a4a, 0xc9a24a][i % 6]); const dir = i % 2 ? 1 : -1; c.rotation.y = dir > 0 ? 0 : Math.PI; c.position.set(dir * 2.2, 0, -30 + i * 11); c.userData.dir = dir; cars.push(c); scene.add(c); }
  const cr = K.crowd(o.n ?? 14, { area: [-(o.w ?? 12) / 2 - 1.4, -(o.w ?? 12) / 2 - 0.2, -14, 10], face: 0, spread: 0.3, seed: o.seed ?? 6, coats: MODERN_COATS, hats: ['none'] });
  const cr2 = K.crowd(o.n ?? 14, { area: [(o.w ?? 12) / 2 + 0.2, (o.w ?? 12) / 2 + 1.4, -14, 10], face: Math.PI, spread: 0.3, seed: (o.seed ?? 6) + 1, coats: MODERN_COATS, hats: ['none'] });
  scene.add(cr, cr2);
  return { cars, cr, cr2, update: (t) => { cars.forEach(c => { c.position.z += c.userData.dir * 0.12; }); [cr, cr2].forEach((g, k) => g.children.forEach((p, i) => { p.pose({ walk: t * 6 + i, stride: 0.3 }); p.position.z += (k ? -1 : 1) * 0.02; })); } };
}

// medieval hill with the gibbet
export function gibet(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0x9aa3a8, fogColor: o.bg ?? 0x9aa3a8, near: 14, far: 55, hemi: 1.1, sun: 1.3, sunPos: [-6, 12, 6], shadowSize: 16, sunColor: 0xffe8d0 });
  scene.add(K.ground(0x7d8a5a));
  const hill = new THREE.Mesh(new THREE.ConeGeometry(14, 3, 12, 1), K.mat(0x8a9363)); hill.position.y = 1.5; hill.scale.z = 0.8; scene.add(hill);
  const g = K.group(); g.position.y = 3.0;
  g.add(K.box(8, 1.6, 6, 0xa89a82, 0, 0.8, 0));
  const pillars = [];
  const pts = [[-3.6, -2.6], [-1.2, -2.6], [1.2, -2.6], [3.6, -2.6], [-3.6, 2.6], [-1.2, 2.6], [1.2, 2.6], [3.6, 2.6], [-3.6, 0], [3.6, 0]];
  for (const [x, z] of pts) { const p = K.box(0.7, 6, 0.7, 0xb8ab96, x, 4.6, z); pillars.push(p); g.add(p); }
  const beams = [];
  for (const y of [4.6, 7.0]) { for (const z of [-2.6, 2.6]) { const b = K.box(8, 0.25, 0.3, 0x5a3a22, 0, y, z); beams.push(b); g.add(b); } for (const x of [-3.6, 3.6]) { const b = K.box(0.3, 0.25, 5.6, 0x5a3a22, x, y, 0); beams.push(b); g.add(b); } }
  const hanged = [];
  if (o.bodies !== false) for (let i = 0; i < 9; i++) { const x = -3 + (i % 5) * 1.4 + (i > 4 ? 0.7 : 0), z = i > 4 ? 2.6 : -2.6, y = i % 2 ? 4.6 : 7.0;
    const h = K.group(K.cyl(0.01, 0.01, 0.5, 0x2a2a2a, 0, -0.25, 0, 4), K.box(0.26, 0.7, 0.18, 0x3a332c, 0, -0.85, 0), K.box(0.2, 0.2, 0.2, 0x4a4038, 0, -0.42, 0)); h.position.set(x, y, z); h.userData.ph = i; hanged.push(h); g.add(h); }
  scene.add(g);
  const crows = []; for (let i = 0; i < 7; i++) { const c = K.group(K.box(0.25, 0.08, 0.12, 0x151515, 0, 0, 0), K.box(0.7, 0.02, 0.18, 0x151515, 0, 0.02, 0)); crows.push(c); scene.add(c); }
  return { g, pillars, beams, hanged, crows, update: (t) => { hanged.forEach(h => h.rotation.z = Math.sin(t * 1.2 + h.userData.ph) * 0.06); crows.forEach((c, i) => { const a = t * 0.8 + i; c.position.set(Math.cos(a) * (5 + i * 0.4), 12 + Math.sin(a * 2) * 0.5 + i * 0.2, Math.sin(a) * (4 + i * 0.3)); c.rotation.y = -a; c.children[1].rotation.z = Math.sin(t * 12 + i) * 0.5; }); } };
}

export function guillotine(K) {
  const g = K.group();
  g.add(K.box(5, 1.6, 5, 0x6e4527, 0, 0.8, 0));
  for (const x of [-0.45, 0.45]) g.add(K.box(0.18, 4.2, 0.18, 0x8e3b30, x, 3.7, 0));
  g.add(K.box(1.2, 0.2, 0.25, 0x8e3b30, 0, 5.8, 0));
  const blade = K.box(0.72, 0.45, 0.06, 0xc8ccd0, 0, 5.3, 0, { metal: 0.8, rough: 0.25 }); g.add(blade);
  g.add(K.box(0.4, 0.2, 1.6, 0x6e4527, 0, 1.75, 0.6));
  for (let i = 0; i < 5; i++) g.add(K.box(1.0, 0.18, 0.4, 0x5a3a22, 0, 0.1 + i * 0.32, 2.7 + i * 0.4));
  g.blade = blade; return g;
}

// big counter on a cream card, redrawn every frame
export function counter(K, label) {
  const cv = document.createElement('canvas'); cv.width = 900; cv.height = 520;
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const m = K.plane(3.6, 2.08, tex, 0, 0, 0);
  m.set = (txt) => { const g = cv.getContext('2d'); g.fillStyle = '#f1e6d0'; g.fillRect(0, 0, 900, 520); g.strokeStyle = '#b08a3e'; g.lineWidth = 14; g.strokeRect(14, 14, 872, 492);
    g.fillStyle = '#2a1a0e'; g.font = 'bold 240px Inter'; g.textAlign = 'center'; g.fillText(txt, 450, 320); g.fillStyle = '#8e3b30'; g.font = 'bold 54px Inter'; g.fillText(label, 450, 430); tex.needsUpdate = true; };
  m.set('0'); return m;
}

// arcade wall of the Luxembourg (rue de Vaugirard) with the standard metre
export function metreWall(K, scene, o = {}) {
  K.world(scene, { bg: 0xd5dce0, fogColor: 0xd5dce0, near: 14, far: 50, hemi: 1.4, sun: 2.2, sunPos: [-6, 12, 10], shadowSize: 14 });
  scene.add(K.ground(0x9a9188));
  scene.add(K.box(40, 0.12, 4, 0xb3a894, 0, 0.06, 1.5));
  const wall = K.group(K.box(40, 5, 1, 0xd8cbb2, 0, 2.5, -0.5));
  for (let x = -18; x <= 18; x += 3) { wall.add(K.box(0.6, 5.2, 0.3, 0xcfc0a4, x, 2.6, 0.1)); wall.add(K.box(2.2, 3.2, 0.1, 0x6a6258, x + 1.5, 2.0, 0.01)); }
  wall.add(K.box(40, 0.5, 1.3, 0xcfc0a4, 0, 5.2, -0.4));
  scene.add(wall);
  const plaque = K.plane(1.5, 0.75, K.canvasTex(600, 300, (g) => { g.fillStyle = '#ece6da'; g.fillRect(0, 0, 600, 300); g.strokeStyle = '#8a8070'; g.lineWidth = 6; g.strokeRect(6, 6, 588, 288);
    g.fillStyle = '#3a342c'; g.font = 'bold 64px Liberation Serif'; g.textAlign = 'center'; g.fillText('MÈTRE', 300, 80);
    g.fillStyle = '#2a2a2a'; g.fillRect(40, 175, 520, 10); g.fillRect(40, 150, 10, 60); g.fillRect(550, 150, 10, 60); }), 0.6, 1.5, 0.08);
  scene.add(plaque);
  const glow = K.box(1.62, 0.87, 0.02, 0xe2b04a, 0.6, 1.5, 0.05, { emissive: 0xe2b04a, ei: 0.0 }); scene.add(glow);
  return { wall, plaque, glow };
}

// Hôtel de Sens facade with the cannonball
export function sens(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xd2dade, fogColor: o.bg ?? 0xd2dade, near: 18, far: 60, hemi: 1.4, sun: 2.2, sunPos: [-8, 14, 10], shadowSize: 18 });
  scene.add(K.ground(o.ground ?? 0x9a9188));
  const f = K.group(K.box(14, 8, 3, 0xd6c8a8, 0, 4, -1.5));
  f.add(K.box(14.4, 3, 3.4, 0x5d6570, 0, 9.3, -1.5));
  for (const x of [-6.2, 6.2]) { f.add(K.cyl(1.0, 1.0, 9, 0xd6c8a8, x, 4.5, 0.2, 10)); const r = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.6, 10), K.mat(0x5d6570)); r.position.set(x, 10.3, 0.2); f.add(r); }
  f.add(K.box(3.2, 4.2, 0.2, 0x5a4232, 0, 2.1, 0.0));
  for (const x of [-3.5, 3.5]) for (const y of [2.5, 6]) f.add(K.box(1.2, 1.8, 0.1, 0x4a4f57, x, y, 0.0));
  scene.add(f);
  const ball = K.sphere(0.32, 0x1d1d1d, 2.0, 5.2, 0.1, 2, { metal: 0.6, rough: 0.4 }); scene.add(ball);
  const date = K.plane(1.5, 0.32, K.canvasTex(600, 128, (g) => { g.fillStyle = '#d6c8a8'; g.fillRect(0, 0, 600, 128); g.fillStyle = '#2a2a2a'; g.font = 'bold 70px Liberation Serif'; g.textAlign = 'center'; g.fillText('28 JUILLET 1830', 300, 92); }), 2.0, 4.55, 0.06);
  scene.add(date);
  return { f, ball, date };
}

// a 1662 street with the « carrosse à cinq sols »
export function bus1662(K, scene, o = {}) {
  K.world(scene, { bg: 0xd9d2c0, fogColor: 0xd9d2c0, near: 18, far: 60, hemi: 1.4, sun: 2.2, sunPos: [-6, 14, 8], shadowSize: 16 });
  K.parisStreet(scene, { len: 70, w: 9, road: 0x8f8576, lamps: false, seed: 9 });
  const coach = K.group(); const body = K.carriage(0x2f4a6a); body.scale.set(1.25, 1.1, 1.6); coach.add(body);
  coach.add(K.plane(1.8, 0.4, K.canvasTex(600, 130, (g) => { g.fillStyle = '#e2b04a'; g.fillRect(0, 0, 600, 130); g.fillStyle = '#2a1a0e'; g.font = 'bold 66px Liberation Serif'; g.textAlign = 'center'; g.fillText('5 SOLS', 300, 92); }), 1.03, 1.6, 0, { double: true }));
  coach.children[1].rotation.y = Math.PI / 2;
  const horses = []; for (const x of [-0.45, 0.45]) { const h = K.horse(0x6b4a32); h.position.set(x, 0, 4.4); horses.push(h); coach.add(h); }
  scene.add(coach);
  const cr = K.crowd(o.n ?? 8, { area: [3.5, 5.5, -6, 6], face: -Math.PI / 2, seed: 12 }); scene.add(cr);
  return { coach, horses, cr };
}

// crossroads with the 1923 light
export function crossroads(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xc8ccc8, fogColor: o.bg ?? 0xc8ccc8, near: 18, far: 60, hemi: 1.3, sun: 1.8, sunPos: [-6, 14, 8], shadowSize: 18 });
  scene.add(K.ground(0x8f8576));
  scene.add(K.box(12, 0.05, 80, o.road ?? 0x7a7268, 0, 0.0, 0)); scene.add(K.box(80, 0.06, 12, o.road ?? 0x7a7268, 0, 0.005, 0));
  const r = K.rng(8);
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) for (let k = 0; k < 4; k++) {
    const h = 9 + Math.floor(r() * 3) * 1.4; const b = K.building(5.8, h, 6, [0xd8cbb2, 0xcfc0a4, 0xe0d4bc][k % 3], { roofColor: 0x5d6570 });
    b.position.set(sx * 10, 0, sz * (10 + k * 6.2)); b.rotation.y = -sx * Math.PI / 2; scene.add(b); }
  const tower = K.group(K.cyl(0.12, 0.16, 4.2, 0x2a2a2a, 0, 2.1, 0, 8), K.box(0.6, 0.8, 0.6, 0x2a2a2a, 0, 4.5, 0));
  const lamp = K.sphere(0.24, 0x5a1a1a, 0, 4.5, 0.32, 1, { emissive: 0xff2a1a, ei: 0 }); tower.add(lamp);
  tower.position.set(-1.0, 0, 1.0); scene.add(tower);
  return { tower, lamp };
}
