// Shared sets for the January batch.
import * as THREE from 'three';

// ossuary gallery: walls of bones (low-poly), candle-lit
export function ossuary(K, scene, o = {}) {
  K.world(scene, { bg: 0x1a1410, fogColor: 0x1a1410, near: 4, far: 22, hemi: 0.5, sun: 0.4, sunPos: [0, 6, 4], shadowSize: 8 });
  scene.add(K.box(6, 0.1, 40, 0x6a5d4a, 0, -0.05, 0));
  scene.add(K.box(6, 0.3, 40, 0x4a4038, 0, 2.6, 0));
  const r = K.rng(o.seed ?? 3);
  for (const s of [-1, 1]) {
    const wall = K.group();
    for (let z = -19; z < 19; z += 0.3) for (let y = 0.1; y < 1.6; y += 0.16) {
      if ((Math.round(y / 0.16) % 4) === 2) { if (Math.round(z / 0.3) % 2 === 0) wall.add(K.sphere(0.13, 0xd9cdb0, 0, y + 0.05, z, 1)); }
      else { const b = K.box(0.25, 0.09, 0.09, [0xd9cdb0, 0xcabd9c, 0xe2d8c0][Math.floor(r() * 3)], 0, y, z + (r() - 0.5) * 0.05); b.rotation.x = Math.PI / 2; wall.add(b); }
    }
    wall.position.x = s * 1.6; scene.add(wall);
    scene.add(K.box(0.4, 2.6, 40, 0x5a4e40, s * 2.0, 1.3, 0));
  }
  for (let z = -16; z <= 16; z += 6) K.pointLight(scene, 0xffb860, 3.5, 0, 2.0, z, 7);
  return {};
}

// a street cut in two: road above, buried river below
export function bievre(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xcfdbe2, fogColor: o.bg ?? 0xcfdbe2, near: 20, far: 70, hemi: 1.3, sun: 2.0, sunPos: [-8, 16, 10], shadowSize: 20 });
  const ground = K.group(K.box(13.3, 4, 60, 0x8a7a64, -8.35, -2.0, 0), K.box(13.3, 4, 60, 0x8a7a64, 8.35, -2.0, 0), K.box(3.4, 1.0, 60, 0x6a5d4a, 0, -3.5, 0), K.box(3.4, 0.9, 60, 0x8a7a64, 0, -0.45, 0));
  scene.add(ground);
  const road = K.box(10, 0.1, 60, 0x55575a, 0, 0.05, 0); scene.add(road);
  const tunnel = K.group(); for (let z = -29; z < 30; z += 2) tunnel.add(K.box(3.4, 0.15, 0.3, 0x5a4e40, 0, -0.95, z)); scene.add(tunnel);
  const river = K.water(3.2, 60, 0x5a7a6a); river.position.y = -2.9; scene.add(river);
  for (let z = -28; z < 28; z += 6) for (const s of [-1, 1]) { const b = K.building(5.8, 10 + (Math.abs(z) % 3) * 1.4, 6, [0xd8cbb2, 0xcfc0a4][Math.abs(z / 6) % 2 | 0], { roofColor: 0x5d6570 }); K.at(b, s * 9, 0, z, -s * Math.PI / 2); scene.add(b); }
  return { ground, road, tunnel, river };
}

// open medieval river with tanneries
export function bievreOld(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xc9c4b0, fogColor: o.bg ?? 0xc9c4b0, near: 16, far: 60, hemi: 1.3, sun: 1.8, sunPos: [-6, 14, 8], shadowSize: 16 });
  scene.add(K.ground(0x8ea067));
  const river = K.water(4, 80, o.dirty ? 0x6a5a3a : 0x6a9aa6); scene.add(river);
  const hides = [];
  for (let z = -30; z < 30; z += 5) for (const s of [-1, 1]) {
    const h = K.group(K.box(4, 4, 4, 0xb9a184, 0, 2, 0), K.box(4.4, 0.6, 4.4, 0x6e4527, 0, 4.3, 0)); K.at(h, s * 5, 0, z); scene.add(h);
    if (o.dirty) { const hd = K.box(1.2, 0.8, 0.04, [0x8a5d3b, 0x6b4a32, 0xa07040][(z / 5 + 9) % 3 | 0], s * 2.8, 2.6, z + 1.5); hd.rotation.y = Math.PI / 2; hides.push(hd); scene.add(hd); }
  }
  return { river, hides };
}

// Paris pavement seen from above with a bronze medallion
export function pavement(K, scene, o = {}) {
  K.world(scene, { bg: 0xd5dce0, fogColor: 0xd5dce0, near: 10, far: 40, hemi: 1.4, sun: 2.2, sunPos: [-4, 10, 6], shadowSize: 8 });
  const tex = K.canvasTex(1024, 1024, (g, W, H) => { g.fillStyle = '#a49b90'; g.fillRect(0, 0, W, H); g.strokeStyle = '#8a8176'; g.lineWidth = 4; for (let y = 0; y < H; y += 64) for (let x = (y / 64) % 2 ? 32 : 0; x < W; x += 64) g.strokeRect(x, y, 64, 64); });
  const ground = K.plane(20, 20, tex, 0, 0, 0); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const med = K.plane(0.6, 0.6, K.canvasTex(512, 512, (g) => { g.fillStyle = '#b08a3e'; g.beginPath(); g.arc(256, 256, 250, 0, Math.PI * 2); g.fill(); g.strokeStyle = '#7a5a20'; g.lineWidth = 10; g.beginPath(); g.arc(256, 256, 230, 0, Math.PI * 2); g.stroke();
    g.fillStyle = '#5a4010'; g.font = 'bold 92px Inter'; g.textAlign = 'center'; g.fillText('ARAGO', 256, 285); g.fillRect(246, 40, 20, 120); g.fillRect(246, 352, 20, 120); g.font = 'bold 60px Inter'; g.fillText('N', 256, 120); g.fillText('S', 256, 450); }), 0, 0.02, 0, { transparent: true });
  med.rotation.x = -Math.PI / 2; scene.add(med);
  const glow = K.cyl(0.33, 0.33, 0.01, 0xe2b04a, 0, 0.01, 0, 24, { emissive: 0xe2b04a, ei: 0 }); scene.add(glow);
  return { ground, med, glow };
}

// Notre-Dame square with the zero point star
export function parvis(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xd2dade, fogColor: o.bg ?? 0xd2dade, near: 24, far: 80, hemi: 1.4, sun: 2.2, sunPos: [-8, 16, 12], shadowSize: 24 });
  scene.add(K.ground(0xc9bba2));
  const nd = K.facadeND(); K.at(nd, 0, 0, -18); scene.add(nd);
  const star = K.plane(1.4, 1.4, K.canvasTex(512, 512, (g) => { g.fillStyle = '#8a8176'; g.beginPath(); g.arc(256, 256, 250, 0, Math.PI * 2); g.fill(); g.fillStyle = '#b08a3e';
    g.beginPath(); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? 90 : 230; g.lineTo(256 + Math.cos(a) * rr, 256 + Math.sin(a) * rr); } g.fill(); g.fillStyle = '#3a2a10'; g.font = 'bold 50px Inter'; g.textAlign = 'center'; g.fillText('POINT ZÉRO', 256, 270); }), 0, 0.02, 4, { transparent: true });
  star.rotation.x = -Math.PI / 2; scene.add(star);
  const glow = K.cyl(0.75, 0.75, 0.01, 0xe2b04a, 0, 0.01, 4, 24, { emissive: 0xe2b04a, ei: 0 }); scene.add(glow);
  return { nd, star, glow };
}

// facade with a door and a house number plate
export function numberPlate(n, red = false) {
  return (g, W, H) => { g.fillStyle = red ? '#9e2f26' : '#1d1d1b'; g.fillRect(0, 0, W, H); g.strokeStyle = '#f1e6d0'; g.lineWidth = 10; g.strokeRect(12, 12, W - 24, H - 24); g.fillStyle = '#f1e6d0'; g.font = `bold ${H * 0.62}px Liberation Serif`; g.textAlign = 'center'; g.fillText(String(n), W / 2, H * 0.72); };
}
export function streetOfDoors(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xd9d2c0, fogColor: o.bg ?? 0xd9d2c0, near: 16, far: 60, hemi: 1.4, sun: 2.0, sunPos: [-6, 14, 8], shadowSize: 18 });
  scene.add(K.ground(0x8f8576)); scene.add(K.box(8, 0.05, 60, 0x9a8f80, 0, 0, 0));
  const plates = [];
  for (const s of [-1, 1]) for (let k = 0; k < 8; k++) {
    const z = -20 + k * 5.5; const b = K.building(5.2, 9, 5, [0xd8cbb2, 0xcfc0a4, 0xe0d4bc][k % 3], { roofColor: 0x5d6570 }); K.at(b, s * 7, 0, z, -s * Math.PI / 2); scene.add(b);
    const d = K.box(0.1, 2.4, 1.4, 0x5a3a22, s * 4.45, 1.2, z); scene.add(d);
    const num = s < 0 ? 2 * k + 2 : 2 * k + 1;
    const p = K.plane(0.6, 0.45, K.canvasTex(256, 192, numberPlate(num, o.red)), s * 4.38, 2.75, z, {}); p.rotation.y = -s * Math.PI / 2; p.userData.num = num; plates.push(p); scene.add(p);
  }
  return { plates };
}

// Bon Marché-like department store interior
export function store(K, scene, o = {}) {
  K.world(scene, { bg: 0xe8dcc0, fogColor: 0xe8dcc0, near: 14, far: 50, hemi: 1.5, sun: 1.6, sunPos: [-4, 14, 6], shadowSize: 18 });
  scene.add(K.box(30, 0.1, 40, 0xb08a5a, 0, -0.05, 0));
  for (const y of [4.5, 9]) for (const s of [-1, 1]) { scene.add(K.box(6, 0.3, 40, 0xe9dfca, s * 9, y, 0)); scene.add(K.box(0.1, 0.9, 40, 0xb08a3e, s * 6, y + 0.6, 0, { metal: 0.6, rough: 0.35 })); }
  for (let z = -18; z <= 18; z += 6) for (const s of [-1, 1]) scene.add(K.cyl(0.18, 0.18, 13, 0xb08a3e, s * 6, 6.5, z, 10, { metal: 0.6, rough: 0.35 }));
  scene.add(K.box(18, 0.2, 40, 0xdfeaf0, 0, 13.2, 0, { emissive: 0xcfe0ea, ei: 0.4 }));
  const tables = [];
  for (let z = -14; z <= 14; z += 7) for (const x of [-2.5, 2.5]) { const t = K.group(K.box(2.2, 0.9, 1.2, 0x6e4527, 0, 0.45, 0)); for (let i = 0; i < 4; i++) t.add(K.box(0.4, 0.12, 0.8, [0xb23a2c, 0x3f5f8f, 0xe2b04a, 0x4a6a4a][i], -0.75 + i * 0.5, 0.96, 0)); const tag = K.plane(0.5, 0.3, K.canvasTex(200, 120, (g) => { g.fillStyle = '#f3efe7'; g.fillRect(0, 0, 200, 120); g.fillStyle = '#2a1a0e'; g.font = 'bold 64px Inter'; g.textAlign = 'center'; g.fillText((3 + Math.round(Math.abs(z + x)) % 5) + ' F', 100, 85); }), 0, 1.3, 0.62); t.add(tag); K.at(t, x, 0, z); tables.push(t); scene.add(t); }
  const cr = K.crowd(o.n ?? 18, { area: [-5, 5, -12, 10], face: Math.PI, spread: 3, seed: 51, female: 0.7 }); scene.add(cr);
  return { tables, cr };
}
