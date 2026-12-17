// Sets for the « spectacle » batch (cinematic look).
import * as THREE from 'three';

export function golden(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xe8c9a0, fogColor: o.fog ?? o.bg ?? 0xe8c9a0, near: o.near ?? 30, far: o.far ?? 110, hemi: o.hemi ?? 1.1, sun: o.sun ?? 2.8, sunPos: o.sunPos ?? [-30, 18, 10], shadowSize: o.shadow ?? 40, sunColor: 0xffc98a, skyLight: 0xffe6c8, groundLight: 0x5a4030 });
}

// low-poly Eiffel tower, ~h units high, built of tapered segments + lattice
export function eiffel(K, h = 30, color = 0x7a5a3a) {
  const g = new THREE.Group();
  const seg = (y0, y1, w0, w1) => { const n = 4; for (let i = 0; i < n; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const r0 = w0 * 0.7, r1 = w1 * 0.7;
    const p0 = new THREE.Vector3(Math.cos(a) * r0, y0, Math.sin(a) * r0), p1 = new THREE.Vector3(Math.cos(a) * r1, y1, Math.sin(a) * r1);
    const len = p0.distanceTo(p1); const m = K.box(w0 * 0.12 + 0.15, len, w0 * 0.12 + 0.15, color, 0, 0, 0); m.position.copy(p0).lerp(p1, 0.5); m.lookAt(p1); m.rotateX(Math.PI / 2); g.add(m); } };
  seg(0, h * 0.2, h * 0.42, h * 0.24); seg(h * 0.2, h * 0.42, h * 0.24, h * 0.12); seg(h * 0.42, h * 0.95, h * 0.12, h * 0.02);
  g.add(K.box(h * 0.38, h * 0.03, h * 0.38, color, 0, h * 0.2, 0)); g.add(K.box(h * 0.2, h * 0.025, h * 0.2, color, 0, h * 0.42, 0));
  const arch = new THREE.Mesh(new THREE.TorusGeometry(h * 0.16, h * 0.012, 4, 16, Math.PI), K.mat(color)); arch.position.y = h * 0.04; g.add(arch);
  const arch2 = arch.clone(); arch2.rotation.y = Math.PI / 2; g.add(arch2);
  g.add(K.box(h * 0.04, h * 0.05, h * 0.04, color, 0, h * 0.97, 0));
  return g;
}

export function elephant(K, color = 0x9a8f80) {
  const g = new THREE.Group();
  g.add(K.box(8, 5.5, 13, color, 0, 7.5, 0, { round: 1.2 }));
  for (const [x, z] of [[-2.6, -4.2], [2.6, -4.2], [-2.6, 4.2], [2.6, 4.2]]) g.add(K.cyl(1.3, 1.5, 5.5, color, x, 2.75, z, 10));
  const head = K.group(K.box(5, 5, 4, color, 0, 0, 0, { round: 1 })); head.position.set(0, 9.5, 7.5); g.add(head);
  const trunk = K.group(); for (let i = 0; i < 6; i++) { const s = K.cyl(0.8 - i * 0.08, 0.85 - i * 0.08, 1.2, color, 0, -i * 1.1, 0, 8); trunk.add(s); } trunk.position.set(0, -2, 2.2); trunk.rotation.x = 0.25; head.add(trunk);
  for (const s of [-1, 1]) { const ear = K.box(0.4, 4, 3.6, color, s * 2.9, 0.3, -0.8); ear.rotation.y = s * 0.5; head.add(ear); head.add(K.box(0.3, 0.3, 0.1, 0x1a1a1a, s * 1.4, 0.8, 2.0)); }
  const tower = K.group(K.box(4.5, 3.5, 4.5, 0xb08a3e, 0, 0, 0), K.box(5.2, 0.4, 5.2, 0xb08a3e, 0, 1.9, 0), K.cyl(0.1, 1.6, 1.6, 0xb08a3e, 0, 2.9, 0, 8)); tower.position.set(0, 12.3, -0.5); g.add(tower);
  g.add(K.box(12, 1.2, 18, 0xb8ab96, 0, -0.6 + 0.6, 0));
  g.userData = { head, trunk };
  return g;
}

export function liberty(K, color = 0x8f6a48, o = {}) {
  const g = new THREE.Group();
  g.add(K.cyl(1.6, 2.4, 9, color, 0, 4.5, 0, 10));                       // robe
  g.add(K.box(2.4, 2.6, 1.6, color, 0, 9.6, 0, { round: 0.4 }));          // chest
  const head = K.group(K.box(1.3, 1.6, 1.3, color, 0, 0, 0, { round: 0.3 })); head.position.set(0, 11.7, 0); g.add(head);
  for (let i = 0; i < 7; i++) { const sp = K.cyl(0.02, 0.18, 1.2, color, 0, 0, 0, 4); const a = -Math.PI / 2 + (i - 3) * 0.32; sp.position.set(Math.sin(a + Math.PI / 2) * 0.8, 1.0 + Math.cos((i - 3) * 0.32) * 0.2, Math.cos(a + Math.PI / 2) * 0.3 - 0.1); sp.rotation.z = -(i - 3) * 0.32; head.add(sp); }
  const arm = K.group(K.box(0.7, 5, 0.7, color, 0, 2.5, 0)); arm.position.set(1.1, 10.2, 0); arm.rotation.z = -0.15; g.add(arm);
  const torch = K.group(K.cyl(0.5, 0.3, 1.0, color, 0, 5.4, 0, 8), K.sphere(0.6, 0xffc860, 0, 6.2, 0, 1, { emissive: 0xffa030, ei: 1.6 })); arm.add(torch);
  g.add(K.box(1.4, 1.8, 0.4, color, -1.3, 8.6, 0.8));                     // tablet
  g.userData = { head, arm, torch };
  return g;
}

export function scaffold(K, w, h, d, color = 0x8a5d3b) {
  const g = new THREE.Group();
  for (let y = 0; y <= h; y += 2) { g.add(K.box(w, 0.12, 0.12, color, 0, y, -d / 2)); g.add(K.box(w, 0.12, 0.12, color, 0, y, d / 2)); g.add(K.box(0.12, 0.12, d, color, -w / 2, y, 0)); g.add(K.box(0.12, 0.12, d, color, w / 2, y, 0)); }
  for (const x of [-w / 2, w / 2]) for (const z of [-d / 2, d / 2]) g.add(K.box(0.15, h, 0.15, color, x, h / 2, z));
  return g;
}

export function taxi(K, color = 0x2a3a2a) {
  const g = K.group(K.box(1.5, 0.7, 3.2, color, 0, 0.9, 0, { round: 0.1 }), K.box(1.4, 1.0, 1.4, color, 0, 1.75, -0.5, { round: 0.08 }), K.box(1.3, 0.5, 0.9, 0x3a3532, 0, 1.0, 1.4));
  g.add(K.box(1.32, 0.5, 0.05, 0xcfe0e6, 0, 1.9, 0.22, { emissive: 0x556066, ei: 0.3 }));
  for (const [x, z] of [[-0.78, -1.1], [0.78, -1.1], [-0.78, 1.1], [0.78, 1.1]]) { const w = K.cyl(0.42, 0.42, 0.12, 0x1a1a1a, x, 0.42, z, 12); w.rotation.z = Math.PI / 2; g.add(w); }
  const meter = K.box(0.2, 0.25, 0.15, 0xb23a2c, 0.6, 1.4, 0.9); g.add(meter);
  return g;
}

export function walkway(K, len = 60) {
  const g = new THREE.Group();
  g.add(K.box(6, 0.5, len, 0x6e4527, 0, 6, 0));
  for (let z = -len / 2; z < len / 2; z += 6) for (const x of [-2.6, 2.6]) g.add(K.box(0.4, 6, 0.4, 0x5a4232, x, 3, z));
  const slow = K.box(1.6, 0.12, len, 0xb08a5a, -1.4, 6.31, 0), fast = K.box(1.6, 0.12, len, 0xd9b07a, 1.0, 6.31, 0); g.add(slow, fast);
  const marks = []; for (let z = -len / 2; z < len / 2; z += 1.5) { const a = K.box(1.5, 0.02, 0.08, 0x5a3a22, -1.4, 6.38, z), b = K.box(1.5, 0.02, 0.08, 0x5a3a22, 1.0, 6.38, z); a.userData.v = 1; b.userData.v = 2; marks.push(a, b); g.add(a, b); }
  for (const x of [-3, 3]) g.add(K.box(0.08, 1.0, len, 0xb08a3e, x, 6.8, 0));
  g.userData = { marks, len };
  return g;
}
