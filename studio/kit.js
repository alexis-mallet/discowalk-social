// Low-poly "toy" kit for Discowalk "Et si tu..." reels.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const C = {
  sand: 0xd9c4a0, sand2: 0xcbb187, brown: 0x6b4a32, dark: 0x3b2417, wood: 0x8a5d3b, wood2: 0x6e4527,
  gold: 0xe2b04a, cream: 0xf1e6d0, wall: 0xb9a184, red: 0x8e3b30, wine: 0x6d2a2a, stone: 0xb8ab96,
  stone2: 0x9e927f, slate: 0x5d6570, sky: 0xc9d6dc, grass: 0x8ea067, leaf: 0x7e9a5a, water: 0x7b98a6,
  skin: 0xf0c9a0, black: 0x23201e, blue: 0x3f5f8f, navy: 0x2c3a55, white: 0xf3efe7, grey: 0x8d8a86,
};

const matCache = new Map();
export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) {
    const m = new THREE.MeshStandardMaterial({ color, roughness: opts.rough ?? 0.9, metalness: opts.metal ?? 0,
      flatShading: opts.flat ?? true, emissive: opts.emissive ?? 0x000000, emissiveIntensity: opts.ei ?? 1,
      transparent: opts.opacity !== undefined, opacity: opts.opacity ?? 1, side: opts.side ?? THREE.FrontSide });
    matCache.set(key, m);
  }
  return matCache.get(key);
}

function shade(o, cast = true, recv = true) { o.traverse(c => { if (c.isMesh) { c.castShadow = cast; c.receiveShadow = recv; } }); return o; }

export function box(w, h, d, color, x = 0, y = 0, z = 0, opts) {
  const m = new THREE.Mesh(opts?.round ? new RoundedBoxGeometry(w, h, d, 2, opts.round) : new THREE.BoxGeometry(w, h, d), mat(color, opts));
  m.position.set(x, y, z); return shade(m);
}
export function cyl(rt, rb, h, color, x = 0, y = 0, z = 0, seg = 10, opts) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat(color, opts));
  m.position.set(x, y, z); return shade(m);
}
export function sphere(r, color, x = 0, y = 0, z = 0, detail = 1, opts) {
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, detail), mat(color, opts));
  m.position.set(x, y, z); return shade(m);
}
export function group(...kids) { const g = new THREE.Group(); kids.forEach(k => k && g.add(k)); return g; }
export function at(o, x, y, z, ry = 0, s = 1) { o.position.set(x, y, z); o.rotation.y = ry; o.scale.setScalar(s); return o; }

// ---------- canvas textures ----------
export function canvasTex(w, h, draw) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const g = cv.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
export function plane(w, h, tex, x = 0, y = 0, z = 0, opts = {}) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9,
    transparent: !!opts.transparent, side: opts.double ? THREE.DoubleSide : THREE.FrontSide, emissive: opts.glow ? 0xffffff : 0, emissiveMap: opts.glow ? tex : null, emissiveIntensity: opts.glow ?? 0 }));
  m.position.set(x, y, z); m.receiveShadow = true; return m;
}

export function drawJoconde(g, w, h) {
  g.fillStyle = '#6f7a52'; g.fillRect(0, 0, w, h);
  const grd = g.createLinearGradient(0, 0, 0, h); grd.addColorStop(0, '#8b9363'); grd.addColorStop(1, '#4e5a3a'); g.fillStyle = grd; g.fillRect(0, 0, w, h);
  g.fillStyle = '#2b2620'; g.beginPath(); g.ellipse(w * .5, h * .78, w * .42, h * .36, 0, 0, Math.PI * 2); g.fill(); // body
  g.fillStyle = '#2b2620'; g.beginPath(); g.ellipse(w * .5, h * .33, w * .25, h * .22, 0, 0, Math.PI * 2); g.fill(); // hair
  g.fillStyle = '#e9c48f'; g.beginPath(); g.ellipse(w * .5, h * .34, w * .17, h * .15, 0, 0, Math.PI * 2); g.fill(); // face
  g.beginPath(); g.ellipse(w * .5, h * .53, w * .12, h * .03, 0, 0, Math.PI * 2); g.fill(); // neckline
  g.beginPath(); g.ellipse(w * .5, h * .84, w * .2, h * .06, 0, 0, Math.PI * 2); g.fill(); // hands
  g.strokeStyle = '#3a2a1c'; g.lineWidth = w * .012; g.lineCap = 'round';
  g.beginPath(); g.moveTo(w * .43, h * .32); g.lineTo(w * .47, h * .32); g.moveTo(w * .53, h * .32); g.lineTo(w * .57, h * .32); g.stroke();
  g.beginPath(); g.arc(w * .5, h * .38, w * .05, 0.2, Math.PI - 0.2); g.stroke();
}

export function paperTex(lines, opts = {}) {
  const W = opts.w ?? 768, H = opts.h ?? 1024;
  return canvasTex(W, H, (g) => {
    g.fillStyle = opts.bg ?? '#efe3c8'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(90,60,30,.25)'; g.lineWidth = 10; g.strokeRect(20, 20, W - 40, H - 40);
    let y = opts.top ?? 120;
    for (const l of lines) {
      const size = l.size ?? 44; g.font = `${l.italic ? 'italic ' : ''}${l.bold ? 'bold ' : ''}${size}px ${l.mono ? 'JetBrains Mono' : 'Liberation Serif'}`;
      g.fillStyle = l.color ?? '#3a2614'; g.textAlign = l.align ?? 'center';
      g.fillText(l.t, l.align === 'left' ? 70 : W / 2, y); y += size * (l.gap ?? 1.45);
    }
    if (opts.stamp) { g.save(); g.translate(W * .62, H * .78); g.rotate(-0.25); g.strokeStyle = '#b23a2c'; g.lineWidth = 9; g.strokeRect(-200, -60, 400, 120);
      g.fillStyle = '#b23a2c'; g.font = 'bold 64px Inter'; g.textAlign = 'center'; g.fillText(opts.stamp, 0, 24); g.restore(); }
  });
}

export function framed(tex, w, h, frameColor = 0xb08a3e, depth = 0.06) {
  const g = new THREE.Group();
  const f = 0.08;
  g.add(box(w + f * 2, f, depth, frameColor, 0, h / 2 + f / 2, 0)); g.add(box(w + f * 2, f, depth, frameColor, 0, -h / 2 - f / 2, 0));
  g.add(box(f, h, depth, frameColor, -w / 2 - f / 2, 0, 0)); g.add(box(f, h, depth, frameColor, w / 2 + f / 2, 0, 0));
  const p = plane(w, h, tex, 0, 0, 0.005); g.add(p);
  const back = box(w, h, 0.02, 0x8a6a45, 0, 0, -0.01); g.add(back);
  return g;
}

// ---------- people ----------
export function person(o = {}) {
  const g = new THREE.Group();
  const coat = o.coat ?? 0x8d8a86, pants = o.pants ?? 0x3a3532, skin = o.skin ?? C.skin;
  const legL = box(0.17, 0.62, 0.2, pants, -0.11, 0.31, 0, { round: 0.04 });
  const legR = box(0.17, 0.62, 0.2, pants, 0.11, 0.31, 0, { round: 0.04 });
  [legL, legR].forEach(l => { l.geometry.translate(0, -0.31, 0); l.position.y = 0.62; });
  const torsoH = o.dress ? 0.85 : 0.62;
  const torso = box(o.dress ? 0.56 : 0.48, torsoH, 0.3, coat, 0, o.dress ? 0.62 + 0.62 - torsoH / 2 - 0.1 + 0.1 : 0.93, 0, { round: 0.08 });
  if (o.dress) torso.position.y = 0.88;
  const armGeo = (c) => { const a = box(0.13, 0.56, 0.15, c, 0, 0, 0, { round: 0.05 }); a.geometry.translate(0, -0.25, 0); return a; };
  const armL = armGeo(coat), armR = armGeo(coat);
  armL.position.set(-0.32, 1.2, 0); armR.position.set(0.32, 1.2, 0);
  const handL = box(0.11, 0.11, 0.11, skin, 0, -0.55, 0, { round: 0.04 }); armL.add(handL);
  const handR = box(0.11, 0.11, 0.11, skin, 0, -0.55, 0, { round: 0.04 }); armR.add(handR);
  const head = new THREE.Group(); head.position.set(0, 1.45, 0);
  head.add(box(0.36, 0.38, 0.34, skin, 0, 0.12, 0, { round: 0.07 }));
  head.add(box(0.05, 0.05, 0.02, C.black, -0.08, 0.17, 0.175)); head.add(box(0.05, 0.05, 0.02, C.black, 0.08, 0.17, 0.175));
  if (o.mustache !== false && !o.female) head.add(box(0.2, 0.045, 0.03, o.hairColor ?? C.black, 0, 0.06, 0.18));
  if (o.beard) head.add(box(0.3, 0.14, 0.06, o.hairColor ?? C.black, 0, -0.02, 0.16));
  const hairC = o.hairColor ?? 0x2b211b;
  if (o.female) { head.add(box(0.4, 0.2, 0.38, hairC, 0, 0.3, -0.01, { round: 0.06 })); head.add(box(0.4, 0.36, 0.12, hairC, 0, 0.08, -0.15, { round: 0.04 })); head.add(sphere(0.11, hairC, 0, 0.34, -0.2)); }
  else head.add(box(0.38, 0.08, 0.36, hairC, 0, 0.31, -0.01));
  const hat = o.hat ?? 'none', hc = o.hatColor ?? 0x2b2622;
  if (hat === 'cap') { head.add(cyl(0.2, 0.21, 0.12, hc, 0, 0.36, 0)); head.add(box(0.3, 0.03, 0.16, hc, 0, 0.31, 0.2)); }
  if (hat === 'kepi') { head.add(cyl(0.19, 0.2, 0.2, hc, 0, 0.4, 0)); head.add(box(0.28, 0.03, 0.14, C.black, 0, 0.31, 0.2)); head.add(box(0.4, 0.03, 0.01, C.gold, 0, 0.36, 0.2)); }
  if (hat === 'top') { head.add(cyl(0.3, 0.3, 0.03, hc, 0, 0.33, 0, 14)); head.add(cyl(0.17, 0.17, 0.38, hc, 0, 0.52, 0, 14)); }
  if (hat === 'bowler') { head.add(cyl(0.28, 0.28, 0.03, hc, 0, 0.33, 0, 14)); head.add(sphere(0.19, hc, 0, 0.38, 0, 1)); }
  if (hat === 'bicorne') { const b = box(0.62, 0.2, 0.14, hc, 0, 0.4, 0, { round: 0.05 }); head.add(b); }
  if (hat === 'crown') { head.add(cyl(0.2, 0.2, 0.14, C.gold, 0, 0.38, 0, 8, { metal: .5, rough: .4 })); }
  if (hat === 'mitre') { const m = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.5, 4), mat(0xf3efe7)); m.position.set(0, 0.55, 0); m.rotation.y = Math.PI / 4; m.scale.z = 0.5; head.add(shade(m)); head.add(box(0.05, 0.4, 0.2, C.gold, 0, 0.5, 0.0)); }
  if (hat === 'laurel') { const l = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 5, 14), mat(C.gold, { metal: .6, rough: .35 })); l.rotation.x = Math.PI / 2; l.position.y = 0.3; head.add(shade(l)); }
  if (hat === 'bonnet') { head.add(sphere(0.21, hc, 0, 0.3, -0.03)); }
  if (o.apron) torso.add(box(0.4, 0.5, 0.02, 0xe9e3d6, 0, -0.08, 0.16));
  if (o.sash) torso.add(box(0.5, 0.08, 0.32, o.sash, 0, -0.18, 0));
  g.add(legL, legR, torso, armL, armR, head);
  if (o.cape) { const c = box(0.6, 1.05, 0.06, o.cape, 0, 0.75, -0.2, { round: 0.03 }); g.add(c); }
  shade(g);
  g.userData = { legL, legR, armL, armR, head, torso };
  g.pose = (p = {}) => {
    const u = g.userData, w = p.walk ?? 0, sw = Math.sin(w) * (p.stride ?? 0.5);
    u.legL.rotation.x = sw; u.legR.rotation.x = -sw;
    u.armL.rotation.x = -sw * 0.8 + (p.armL ?? 0); u.armR.rotation.x = sw * 0.8 + (p.armR ?? 0);
    u.armL.rotation.z = p.armLz ?? 0; u.armR.rotation.z = -(p.armRz ?? 0);
    u.head.rotation.y = p.look ?? 0; u.head.rotation.x = p.nod ?? 0;
    if (p.sit) { u.legL.rotation.x = -Math.PI / 2; u.legR.rotation.x = -Math.PI / 2; }
    return g;
  };
  g.pose({});
  return g;
}

export function crowd(n, opts = {}) {
  const g = new THREE.Group(); const rnd = rng(opts.seed ?? 7);
  const coats = opts.coats ?? [0x3f3a36, 0x5a4636, 0x6b5a48, 0x2f3b4f, 0x7a3b30, 0x4b4f3a, 0x8d8a86];
  const hats = opts.hats ?? ['none', 'cap', 'bowler', 'top', 'none'];
  for (let i = 0; i < n; i++) {
    const female = rnd() < (opts.female ?? 0.3);
    const p = person({ coat: coats[Math.floor(rnd() * coats.length)], female, dress: female, hat: female ? 'none' : hats[Math.floor(rnd() * hats.length)], hatColor: 0x2a2522, mustache: rnd() < 0.5 });
    const [x0, x1, z0, z1] = opts.area ?? [-5, 5, -5, 5];
    p.position.set(x0 + rnd() * (x1 - x0), 0, z0 + rnd() * (z1 - z0));
    p.rotation.y = (opts.face ?? 0) + (rnd() - 0.5) * (opts.spread ?? 0.8);
    p.scale.setScalar(0.92 + rnd() * 0.16);
    p.userData.phase = rnd() * 6.28;
    g.add(p);
  }
  g.animate = (t, amp = 1) => g.children.forEach(p => p.pose({ armR: Math.max(0, Math.sin(t * 3 + p.userData.phase)) * -1.6 * (amp > 1 ? 1 : 0), nod: Math.sin(t * 2 + p.userData.phase) * 0.06 * amp }));
  return g;
}

export function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ---------- sets ----------
export function room(o = {}) {
  const w = o.w ?? 6, d = o.d ?? 6, h = o.h ?? 3.4, g = new THREE.Group();
  const floor = box(w, 0.1, d, o.floor ?? C.wood, 0, -0.05, 0); g.add(floor);
  if (o.planks !== false) for (let i = -w / 2 + 0.3; i < w / 2; i += 0.6) g.add(box(0.015, 0.012, d, 0x5e3d25, i, 0.006, 0));
  g.add(box(w, h, 0.12, o.wall ?? C.wall, 0, h / 2, -d / 2));
  g.add(box(0.12, h, d, o.wall2 ?? o.wall ?? C.wall, -w / 2, h / 2, 0));
  g.add(box(0.12, h, d, o.wall2 ?? o.wall ?? C.wall, w / 2, h / 2, 0));
  if (o.ceiling) g.add(box(w, 0.1, d, o.ceiling, 0, h, 0));
  if (o.skirting !== false) { g.add(box(w, 0.16, 0.04, o.skirt ?? 0x5e3d25, 0, 0.08, -d / 2 + 0.08)); }
  return g;
}
export function windowOn(g, x, y, z, w = 1.2, h = 1.6, ry = 0, light = 0xdde6ea) {
  const wg = new THREE.Group();
  wg.add(box(w, h, 0.05, light, 0, 0, 0, { emissive: light, ei: 0.9 }));
  wg.add(box(w + 0.12, 0.08, 0.1, C.white, 0, h / 2, 0.03)); wg.add(box(w + 0.12, 0.08, 0.1, C.white, 0, -h / 2, 0.03));
  wg.add(box(0.06, h, 0.1, C.white, 0, 0, 0.03)); wg.add(box(w, 0.05, 0.1, C.white, 0, h * 0.15, 0.03));
  wg.add(box(0.08, h, 0.1, C.white, -w / 2, 0, 0.03)); wg.add(box(0.08, h, 0.1, C.white, w / 2, 0, 0.03));
  at(wg, x, y, z, ry); g.add(wg); return wg;
}
export function bed(color = 0xe8e0cf) {
  return group(box(1.1, 0.35, 2.0, C.wood2, 0, 0.25, 0), box(1.0, 0.18, 1.9, color, 0, 0.5, 0, { round: 0.05 }), box(0.7, 0.12, 0.35, 0xf5f0e6, 0, 0.64, -0.7, { round: 0.05 }), box(1.1, 0.9, 0.08, C.wood2, 0, 0.45, -1.0));
}
export function table(w = 1.4, d = 0.8, color = C.wood) {
  const g = group(box(w, 0.06, d, color, 0, 0.76, 0));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(box(0.06, 0.74, 0.06, color, a * (w / 2 - 0.08), 0.37, b * (d / 2 - 0.08))));
  return g;
}
export function chair(color = C.wood2) {
  const g = group(box(0.45, 0.05, 0.45, color, 0, 0.45, 0), box(0.45, 0.5, 0.05, color, 0, 0.72, -0.2));
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => g.add(box(0.04, 0.45, 0.04, color, a * 0.19, 0.22, b * 0.19)));
  return g;
}
export function trunk(open = 0) {
  const g = group(box(1.0, 0.5, 0.6, 0x6e4527, 0, 0.25, 0), box(1.02, 0.06, 0.62, C.gold, 0, 0.12, 0), box(1.02, 0.06, 0.62, C.gold, 0, 0.4, 0));
  const lid = new THREE.Group(); lid.position.set(0, 0.5, -0.3);
  const l = box(1.0, 0.12, 0.6, 0x6e4527, 0, 0.06, 0.3); lid.add(l); g.add(lid); lid.rotation.x = -open; g.userData.lid = lid; return g;
}
export function door(color = C.wood2, w = 1.0, h = 2.2) {
  const g = new THREE.Group(); const leaf = new THREE.Group();
  leaf.add(box(w, h, 0.07, color, w / 2, h / 2, 0)); leaf.add(sphere(0.045, C.gold, w - 0.12, 1.05, 0.06));
  leaf.add(box(w * 0.7, h * 0.35, 0.02, 0x00000, w / 2, h * 0.7, 0.04, { opacity: 0.12 }));
  g.add(leaf); g.userData.leaf = leaf; return g;
}
export function tree(h = 2.6, color = C.leaf, seed = 1) {
  const r = rng(seed); const g = group(cyl(0.08, 0.12, h * 0.55, 0x6b4a32, 0, h * 0.27, 0, 6));
  g.add(sphere(h * 0.32, color, 0, h * 0.7, 0, 0)); g.add(sphere(h * 0.22, color, h * 0.15 * (r() - .5) * 2, h * 0.9, h * 0.1, 0));
  return g;
}
export function bareTree(h = 2.6) {
  const g = group(cyl(0.07, 0.12, h * 0.7, 0x5a4232, 0, h * 0.35, 0, 6));
  for (let i = 0; i < 5; i++) { const b = cyl(0.02, 0.05, h * 0.4, 0x5a4232, 0, 0, 0, 5); b.position.set(0, h * (0.55 + i * 0.07), 0); b.rotation.set(0.7, i * 1.3, 0); b.translateY(h * 0.18); g.add(b); }
  return g;
}
export function building(w, h, d, color = C.stone, o = {}) {
  const g = group(box(w, h, d, color, 0, h / 2, 0));
  const win = o.win ?? 0x4a4f57; const fl = Math.max(1, Math.floor(h / 1.4)); const cols = Math.max(1, Math.floor(w / 1.1));
  for (let f = 0; f < fl; f++) for (let c = 0; c < cols; c++) {
    const lit = o.lit && ((f * 7 + c * 3) % 5 < 2);
    g.add(box(0.45, 0.75, 0.04, lit ? 0xf6d38a : win, -w / 2 + (c + 0.5) * (w / cols), 0.9 + f * 1.35, d / 2 + 0.02, lit ? { emissive: 0xf6c56a, ei: 0.8 } : undefined));
  }
  if (o.roof !== false) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.01, d * 0.62, 1.1, 4, 1), mat(o.roofColor ?? 0x5d6570)); r.scale.set(w / d * 1.0, 1, 1); r.rotation.y = Math.PI / 4; r.position.y = h + 0.55; r.scale.set(w / (d * 0.9), 1, 1); g.add(shade(r)); }
  return g;
}
export function street(len = 40, w = 8, color = 0x9a8f80) { return group(box(w, 0.05, len, color, 0, 0, 0), box(1.6, 0.12, len, 0xb3a894, -w / 2 - 0.8, 0.06, 0), box(1.6, 0.12, len, 0xb3a894, w / 2 + 0.8, 0.06, 0)); }
export function lampPost(lit = false) {
  const g = group(cyl(0.05, 0.07, 3, 0x2c2a28, 0, 1.5, 0, 6), box(0.28, 0.4, 0.28, lit ? 0xffe2a0 : 0xbfc4c0, 0, 3.15, 0, lit ? { emissive: 0xffd27a, ei: 1.2 } : undefined), cyl(0.01, 0.22, 0.18, 0x2c2a28, 0, 3.44, 0, 4));
  return g;
}
export function balloon(color = 0xd9a441, stripes = 0x9e3b2f) {
  const g = new THREE.Group();
  const env = new THREE.Mesh(new THREE.SphereGeometry(1.6, 12, 10), mat(color)); env.position.y = 4; env.scale.y = 1.12; g.add(env);
  for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.04, 4, 20), mat(stripes)); s.position.y = 4; s.rotation.y = i * Math.PI / 6; s.scale.y = 1.12; g.add(s); }
  g.add(box(1.0, 0.5, 1.0, 0x9b6b3c, 0, 1.0, 0)); g.add(box(1.04, 0.06, 1.04, C.gold, 0, 1.25, 0));
  for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const r = cyl(0.01, 0.01, 2.0, 0x3a2e24, a * 0.45, 2.2, b * 0.45, 4); r.rotation.z = -a * 0.18; r.rotation.x = b * 0.18; g.add(r); }
  return shade(g);
}

export function snow(n = 600, area = [20, 10, 20], seed = 3) {
  const r = rng(seed); const pos = new Float32Array(n * 3); const base = [];
  for (let i = 0; i < n; i++) { base.push([(r() - .5) * area[0], r() * area[1], (r() - .5) * area[2], r()]); }
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.07, transparent: true, opacity: 0.9 }));
  pts.animate = (t) => { for (let i = 0; i < n; i++) { const b = base[i]; pos[i * 3] = b[0] + Math.sin(t * 0.7 + b[3] * 9) * 0.3; pos[i * 3 + 1] = ((b[1] - t * (0.6 + b[3] * 0.5)) % area[1] + area[1]) % area[1]; pos[i * 3 + 2] = b[2]; } geo.attributes.position.needsUpdate = true; };
  pts.animate(0); return pts;
}
export function dust(n = 200, area = [6, 3, 6], color = 0xfff2d0, seed = 5) {
  const p = snow(n, area, seed); p.material.color.set(color); p.material.size = 0.025; p.material.opacity = 0.55;
  const a = p.animate; p.animate = (t) => a(t * 0.08); return p;
}

// ---------- lighting / world ----------
export function world(scene, o = {}) {
  scene.background = new THREE.Color(o.bg ?? 0xc9d6dc);
  if (o.fog !== false) scene.fog = new THREE.Fog(o.fogColor ?? o.bg ?? 0xc9d6dc, o.near ?? 12, o.far ?? 60);
  const hemi = new THREE.HemisphereLight(o.skyLight ?? 0xfff1dc, o.groundLight ?? 0x6b5444, o.hemi ?? 1.4); scene.add(hemi);
  const sun = new THREE.DirectionalLight(o.sunColor ?? 0xffe2b8, o.sun ?? 2.2);
  sun.position.set(...(o.sunPos ?? [6, 10, 5])); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  const s = o.shadowSize ?? 12; Object.assign(sun.shadow.camera, { left: -s, right: s, top: s, bottom: -s, near: 0.5, far: 60 });
  sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.02; sun.shadow.radius = 4;
  if (o.target) sun.target.position.set(...o.target);
  scene.add(sun, sun.target);
  return { hemi, sun };
}
export function pointLight(scene, color, intensity, x, y, z, dist = 8, shadow = false) {
  const l = new THREE.PointLight(color, intensity, dist, 1.6); l.position.set(x, y, z); l.castShadow = shadow;
  if (shadow) { l.shadow.mapSize.set(1024, 1024); l.shadow.bias = -0.002; }
  scene.add(l); return l;
}
export function ground(color = C.sand, size = 200) { const g = box(size, 0.1, size, color, 0, -0.05, 0); g.castShadow = false; return g; }
export function water(w, d, color = C.water) { const m = box(w, 0.06, d, color, 0, -0.08, 0, { rough: 0.35, metal: 0.1 }); m.castShadow = false; return m; }

export function stampTex(text, color = '#b23a2c') {
  return canvasTex(1024, 360, (g, W, H) => { g.translate(W / 2, H / 2); g.strokeStyle = color; g.lineWidth = 18; g.strokeRect(-460, -130, 920, 260);
    g.fillStyle = color; g.font = 'bold 150px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 0, 10); });
}

export const ease = (x) => x <= 0 ? 0 : x >= 1 ? 1 : 0.5 - Math.cos(Math.PI * x) / 2;
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
export const seg = (p, a, b) => clamp01((p - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;

// ---------- big sets ----------
export function nave(scene, o = {}) {
  const g = new THREE.Group(); const L = o.len ?? 30, W = o.w ?? 9, H = o.h ?? 12;
  g.add(box(W + 8, 0.1, L, o.floor ?? 0xb7aa94, 0, -0.05, 0));
  if (o.carpet !== false) g.add(box(2.2, 0.02, L, 0x8e2f2a, 0, 0.01, 0));
  for (let z = -L / 2 + 2; z < L / 2; z += 3.2) for (const sx of [-1, 1]) {
    g.add(cyl(0.42, 0.48, H * 0.62, o.stone ?? 0xc9bba2, sx * W / 2, H * 0.31, z, 10));
    g.add(box(0.5, H * 0.38, 0.5, o.stone ?? 0xc9bba2, sx * W / 2, H * 0.81, z));
    const a = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.18, 4, 12, Math.PI), mat(o.stone ?? 0xc9bba2)); a.position.set(sx * W / 2, H * 0.62, z + 1.6); a.rotation.y = Math.PI / 2; g.add(shade(a));
    if (o.glass !== false) g.add(box(0.05, 3.2, 1.3, [0x3a5fa8, 0xa83a3a, 0x3a8a5a, 0xc9a24a][Math.abs(Math.round(z)) % 4], sx * (W / 2 + 3.4), H * 0.75, z + 1.6, { emissive: [0x3a5fa8, 0xa83a3a, 0x3a8a5a, 0xc9a24a][Math.abs(Math.round(z)) % 4], ei: 0.8 }));
  }
  g.add(box(0.3, H, L, o.wall ?? 0xa89a83, -W / 2 - 3.6, H / 2, 0)); g.add(box(0.3, H, L, o.wall ?? 0xa89a83, W / 2 + 3.6, H / 2, 0));
  g.add(box(W + 8, 0.3, L, 0x8f826e, 0, H, 0));
  scene.add(shade(g)); return g;
}
export function facadeND(o = {}) {
  const g = new THREE.Group(); const st = o.stone ?? 0xd3c6ad;
  g.add(box(14, 18, 4, st, 0, 9, 0));
  g.add(box(5, 9, 4.2, st, -4.5, 22.5, 0)); g.add(box(5, 9, 4.2, st, 4.5, 22.5, 0));
  for (const x of [-4.5, 0, 4.5]) { g.add(box(3, 6, 0.4, 0x5a4c3e, x, 3, 2.05)); const a = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.42, 12, 1, false, 0, Math.PI), mat(0x5a4c3e)); a.rotation.set(Math.PI / 2, 0, Math.PI / 2); a.position.set(x, 6, 2.05); g.add(a); }
  const rose = new THREE.Mesh(new THREE.CircleGeometry(2.6, 16), mat(0x45507a, { emissive: 0x2a3050, ei: .4 })); rose.position.set(0, 12, 2.05); g.add(rose);
  g.add(box(14, 0.5, 0.6, st, 0, 8.5, 2.2)); g.add(box(14, 0.5, 0.6, st, 0, 16, 2.2));
  for (let x = -6; x <= 6; x += 0.9) g.add(box(0.4, 1.3, 0.3, st, x, 9.4, 2.15));
  for (const x of [-4.5, 4.5]) for (const dx of [-1, 1]) g.add(box(0.7, 5, 0.3, 0x4b4038, x + dx * 1.1, 22, 2.15));
  return shade(g);
}
export function bigCanvas(w, h, draw) { return framed(canvasTex(Math.round(w * 160), Math.round(h * 160), draw), w, h, 0xb08a3e, 0.12); }

// Paris street: two rows of Haussmann-ish buildings along z, cobbles, lamps
export function parisStreet(scene, o = {}) {
  const g = new THREE.Group(); const L = o.len ?? 60, W = o.w ?? 10;
  g.add(box(W + 40, 0.1, L + 40, o.ground ?? 0x8f8576, 0, -0.06, 0));
  g.add(street(L, W, o.road ?? 0x9a8f80));
  const r = rng(o.seed ?? 4);
  for (const side of [-1, 1]) for (let z = -L / 2; z < L / 2; z += 6) {
    const h = 9 + Math.floor(r() * 3) * 1.4; const b = building(5.8, h, 6, [0xd8cbb2, 0xcfc0a4, 0xe0d4bc][Math.floor(r() * 3)], { lit: o.lit, roofColor: 0x5d6570 });
    b.position.set(side * (W / 2 + 4.6), 0, z + 3); b.rotation.y = -side * Math.PI / 2; g.add(b);
  }
  if (o.lamps !== false) for (let z = -L / 2; z < L / 2; z += 8) for (const side of [-1, 1]) { const l = lampPost(o.lit); l.position.set(side * (W / 2 + 0.9), 0, z); g.add(l); }
  scene.add(g); return g;
}
export function carriage(color = 0x2a2a2a) {
  const g = new THREE.Group();
  g.add(box(1.6, 0.1, 2.4, color, 0, 0.75, 0));
  g.add(box(1.7, 0.1, 2.5, 0x111111, 0, 1.95, 0));
  g.add(box(1.6, 1.2, 0.1, color, 0, 1.35, -1.15)); g.add(box(1.6, 1.2, 0.1, color, 0, 1.35, 1.15));
  for (const x of [-0.78, 0.78]) { g.add(box(0.06, 0.5, 2.4, color, x, 1.0, 0)); g.add(box(0.08, 1.2, 0.1, color, x, 1.35, 0)); }
  g.add(box(1.4, 0.5, 0.05, 0xcfe0e6, 0, 1.55, 1.21, { emissive: 0x556066, ei: .3 }));
  for (const [x, z] of [[-0.85, -0.8], [0.85, -0.8], [-0.85, 0.9], [0.85, 0.9]]) { const w = cyl(0.45, 0.45, 0.08, 0x5a3a22, x, 0.45, z, 12); w.rotation.z = Math.PI / 2; g.add(w); }
  g.add(box(0.1, 0.1, 1.8, 0x5a3a22, 0, 0.7, 2.0));
  return shade(g);
}
export function horse(color = 0x6b4a32) {
  const g = new THREE.Group();
  g.add(box(0.5, 0.6, 1.4, color, 0, 1.25, 0, { round: 0.12 }));
  const neck = box(0.3, 0.7, 0.35, color, 0, 1.65, 0.65); neck.rotation.x = -0.5; g.add(neck);
  g.add(box(0.26, 0.28, 0.55, color, 0, 1.95, 0.95, { round: 0.06 }));
  const legs = []; for (const [x, z] of [[-0.16, -0.5], [0.16, -0.5], [-0.16, 0.5], [0.16, 0.5]]) { const l = box(0.12, 0.95, 0.12, color, 0, 0, 0); l.geometry.translate(0, -0.47, 0); l.position.set(x, 0.95, z); legs.push(l); g.add(l); }
  g.add(box(0.08, 0.5, 0.1, 0x2a1d14, 0, 1.25, -0.75));
  g.trot = (t) => legs.forEach((l, i) => l.rotation.x = Math.sin(t * 9 + (i % 2 ? 0 : Math.PI) + (i > 1 ? 1.5 : 0)) * 0.45);
  return shade(g);
}
