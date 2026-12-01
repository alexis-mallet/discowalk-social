// Shared set: salle du Palais Garnier (low-poly)
import * as THREE from 'three';
export function salle(K, scene, o = {}) {

  K.world(scene, { bg: 0x2a1410, fogColor: 0x2a1410, near: 14, far: 45, hemi: 0.9, sun: 1.2, sunPos: [0, 20, 8], shadowSize: 16, skyLight: 0xffe2b8 });
  scene.add(K.box(30, 0.1, 30, 0x5a1f1c, 0, -0.05, 0));
  // stage + curtain
  scene.add(K.box(16, 1.2, 6, 0x4a2a1a, 0, 0.6, -13));
  scene.add(K.box(16, 9, 0.3, 0x8e1f22, 0, 5.7, -12.0));
  scene.add(K.box(17, 1.2, 0.6, K.C.gold, 0, 10.5, -11.8, { metal: .4, rough: .5 }));
  // seats
  for (let r = 0; r < 9; r++) for (let c = -7; c <= 7; c++) {
    const z = -6 + r * 1.1, x = c * 0.75; scene.add(K.box(0.6, 0.45, 0.5, 0xa3262a, x, 0.32, z)); scene.add(K.box(0.6, 0.6, 0.12, 0xa3262a, x, 0.75, z + 0.25));
  }
  // horseshoe balconies
  for (let lvl = 0; lvl < 4; lvl++) {
    const y = 3 + lvl * 2.4, R = 11;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(R, 0.35, 4, 40, Math.PI * 1.15), K.mat(K.C.gold, { metal: .35, rough: .5 }));
    ring.rotation.x = Math.PI / 2; ring.rotation.z = Math.PI * 1.07; ring.position.set(0, y, 0); ring.castShadow = true; scene.add(ring);
    const front = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.4, R + 0.4, 1.0, 40, 1, true, Math.PI * 0.43, Math.PI * 1.15), K.mat(0x7a1c1f, { side: THREE.DoubleSide }));
    front.position.set(0, y - 0.6, 0); scene.add(front);
    const back = new THREE.Mesh(new THREE.CylinderGeometry(R + 2.6, R + 2.6, 2.4, 40, 1, true, Math.PI * 0.43, Math.PI * 1.15), K.mat(0x3a1512, { side: THREE.DoubleSide }));
    back.position.set(0, y + 0.1, 0); scene.add(back);
    if (o.crowdBalc !== false) for (let k = 0; k < 14; k++) { const a = Math.PI * 0.55 + k * (Math.PI * 0.9 / 13); const p = K.person({ coat: [0x1f1c1a, 0x5a1f22, 0x2f3b4f, 0xe8dcc0][k % 4], female: k % 3 === 0, hat: 'none' }); p.position.set(Math.cos(a) * (R + 1.2), y - 1.3, -Math.sin(a) * (R + 1.2) * -1); p.lookAt(0, y - 1.3, 0); p.scale.setScalar(0.9); scene.add(p); }
  }
  // ceiling
  const ceil = new THREE.Mesh(new THREE.CircleGeometry(13, 32), new THREE.MeshStandardMaterial({ map: K.canvasTex(512, 512, (g, W, H) => { const gr = g.createRadialGradient(W / 2, H / 2, 20, W / 2, H / 2, W / 2); gr.addColorStop(0, '#e8c98a'); gr.addColorStop(1, '#7a4a2a'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.strokeStyle = '#b08a3e'; g.lineWidth = 10; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(W / 2, H / 2); g.lineTo(W / 2 + Math.cos(i * .52) * W / 2, H / 2 + Math.sin(i * .52) * H / 2); g.stroke(); } }), side: THREE.DoubleSide }));
  ceil.rotation.x = Math.PI / 2; ceil.position.y = 13.2; scene.add(ceil);
  // chandelier
  const ch = new THREE.Group();
  for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(2.2 - i * 0.45, 0.12, 5, 24), K.mat(K.C.gold, { metal: .6, rough: .35, emissive: 0x6a4a10, ei: .5 })); r.rotation.x = Math.PI / 2; r.position.y = -i * 0.55; ch.add(r);
    for (let k = 0; k < 14 - i * 3; k++) { const a = k / (14 - i * 3) * Math.PI * 2; ch.add(K.sphere(0.09, 0xfff1c8, Math.cos(a) * (2.2 - i * 0.45), -i * 0.55 + 0.15, Math.sin(a) * (2.2 - i * 0.45), 0, { emissive: 0xffe0a0, ei: 2 })); } }
  ch.add(K.cyl(0.08, 0.08, 1.6, K.C.gold, 0, 0.9, 0, 6));
  ch.position.set(0, 11.0, 0); scene.add(ch);
  const glow = K.pointLight(scene, 0xffd890, 30, 0, 9.5, 0, 24, true);
  K.pointLight(scene, 0xffc070, 10, 0, 4, -10, 12);
  return { ch, glow };
}
export function attic(K, scene) {
  K.world(scene, { bg: 0x2e2118, fogColor: 0x2e2118, near: 6, far: 18, hemi: 1.5, sun: 1.6, sunPos: [3, 8, 4], shadowSize: 6 });
  scene.add(K.box(14, 0.2, 10, 0x4a3a2c, 0, 0, 0));
  for (let x = -6; x <= 6; x += 2) scene.add(K.box(0.3, 0.3, 10, 0x5a4232, x, 3.5, 0));
  const pulley = K.cyl(0.4, 0.4, 0.2, 0x3a3a3a, 0, 3.2, 0, 14, { metal: .6, rough: .4 }); pulley.rotation.x = Math.PI / 2; scene.add(pulley);
  const cable = K.cyl(0.03, 0.03, 6, 0x2a2a2a, 0, 0.3, 0, 5); scene.add(cable);
  const weight = K.box(0.9, 1.3, 0.9, 0x4a4a4e, 2.2, 1.2, 0, { metal: .5, rough: .5 }); scene.add(weight);
  const cw = K.cyl(0.03, 0.03, 1.8, 0x2a2a2a, 2.2, 2.6, 0, 5); scene.add(cw);
  K.pointLight(scene, 0xffb060, 9, -1, 2.8, 2, 9, true); K.pointLight(scene, 0xffd9a0, 5, 3, 1.5, 2.5, 6);
  return { weight, cw, cable };
}
