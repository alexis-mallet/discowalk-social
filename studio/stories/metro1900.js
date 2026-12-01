// Et si tu prenais le tout premier métro de Paris ? (19 juillet 1900, ligne 1)
// Sources : Wikipédia « Ligne 1 du métro de Paris », RATP (automatisation de la ligne 1, 2011-2012).
import * as THREE from 'three';

function quai(K, scene, o = {}) {
  K.world(scene, { bg: 0x2a241e, fogColor: 0x2a241e, near: 10, far: 34, hemi: 1.1, sun: 1.0, sunPos: [0, 8, 4], shadowSize: 10 });
  const vault = new THREE.Mesh(new THREE.CylinderGeometry(7, 7, 60, 24, 1, true, Math.PI / 2, Math.PI), K.mat(o.modern ? 0xeeeeea : 0xf1ece0, { side: THREE.DoubleSide }));
  vault.rotation.x = Math.PI / 2; vault.position.y = 0.9; scene.add(vault);
  scene.add(K.box(14, 0.1, 60, 0x5a524a, 0, -0.05, 0));
  scene.add(K.box(4, 1.0, 60, 0x9a8f80, -4.5, 0.5, 0)); scene.add(K.box(4, 1.0, 60, 0x9a8f80, 4.5, 0.5, 0));
  scene.add(K.box(0.25, 1.02, 60, 0xe8e0c8, -2.6, 0.5, 0)); scene.add(K.box(0.25, 1.02, 60, 0xe8e0c8, 2.6, 0.5, 0));
  for (const x of [-0.75, 0.75]) scene.add(K.box(0.1, 0.12, 60, 0x6a6a6a, x, 0.06, 0, { metal: .7, rough: .3 }));
  const sign = K.plane(3.2, 0.6, K.canvasTex(640, 120, (g) => { g.fillStyle = '#1d3a6a'; g.fillRect(0, 0, 640, 120); g.strokeStyle = '#fff'; g.lineWidth = 6; g.strokeRect(8, 8, 624, 104); g.fillStyle = '#fff'; g.font = 'bold 58px Inter'; g.textAlign = 'center'; g.fillText(o.station ?? 'PORTE MAILLOT', 320, 80); }), 6.2, 3.2, -2);
  sign.rotation.y = -Math.PI / 2; scene.add(sign);
  for (let z = -24; z <= 24; z += 6) K.pointLight(scene, 0xffe2a8, 4, 0, 5.4, z, 10);
  const train = new THREE.Group();
  for (let c = 0; c < 3; c++) { const car = K.group(K.box(2.4, 2.4, 9, o.modern ? 0xe8e8e8 : 0x5a3a24, 0, 1.6, 0, { round: 0.15 }), K.box(2.45, 0.6, 8.2, o.modern ? 0x2a2a2a : 0xd8c49a, 0, 2.1, 0, { emissive: o.modern ? 0 : 0xffd890, ei: 0.35 }), K.box(2.5, 0.2, 9, 0x2a2a2a, 0, 0.4, 0));
    if (o.modern) car.add(K.box(2.46, 0.15, 9, 0xf0c020, 0, 1.2, 0));
    car.position.z = -c * 9.4; train.add(car); }
  scene.add(train);
  const cr = K.crowd(o.n ?? 16, { area: [3, 6, -14, 10], face: -Math.PI / 2, seed: 4, coats: o.modern ? [0x2a2a2a, 0x3a4a6a, 0x8a3a3a, 0xd8d0c0, 0x4a6a4a] : undefined, hats: o.modern ? ['none'] : undefined }); cr.position.y = 1.0; scene.add(cr);
  return { train, cr };
}

export default {
  id: 'metro1900',
  hook: 'Et si tu prenais le <g>tout premier métro</g> de Paris ?',
  shots: [
    { dur: 3.0, year: '1900', place: '19 juillet · ligne 1', amb: 'train',
      cam: { from: [3.4, 2.4, 12], to: [3.2, 2.3, 8], look: [0, 1.0, -10], fov: 55 },
      build: ({ K, scene }) => { const s = quai(K, scene); return { update: (t) => { s.train.position.z = -34 + K.ease(K.seg(t, 0, 2.8)) * 30; } }; } },
    { dur: 3.2, year: '1900', place: '19 juillet · Porte Maillot', amb: 'street',
      fr: 'Pas d’inauguration : il ouvre <g>en douce.</g>', en: 'No ceremony: it simply opens.',
      cam: { from: [8, 2.2, 10], to: [6, 2.2, 8], look: [0, 1.8, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xd8dcd8, fogColor: 0xd8dcd8, near: 20, far: 60, hemi: 1.4, sun: 2.4, sunPos: [-6, 14, 8], shadowSize: 12 });
        scene.add(K.ground(0xb9ad97)); K.parisStreet(scene, { len: 60, w: 14 });
        const ent = K.group(); const green = 0x3f6a4a;
        for (const x of [-1.6, 1.6]) { ent.add(K.cyl(0.08, 0.1, 3.2, green, x, 1.6, 0, 8)); ent.add(K.sphere(0.22, 0xf08a30, x, 3.0, 0.2, 1, { emissive: 0xf07a20, ei: 0.8 })); }
        ent.add(K.box(3.4, 0.5, 0.08, green, 0, 2.6, 0)); ent.add(K.plane(3.0, 0.38, K.canvasTex(600, 76, (g) => { g.fillStyle = '#f2e6c8'; g.fillRect(0, 0, 600, 76); g.fillStyle = '#2a3a2a'; g.font = 'italic bold 50px Liberation Serif'; g.textAlign = 'center'; g.fillText('MÉTROPOLITAIN', 300, 56); }), 0, 2.6, 0.05));
        for (const x of [-1.6, 1.6]) ent.add(K.box(0.06, 1.0, 3.0, green, x, 0.5, -1.5));
        ent.add(K.box(3.1, 0.05, 3.0, 0x2a2a2a, 0, 0.0, -1.5));
        scene.add(ent);
        const cr = K.crowd(10, { area: [-5, 5, 2, 8], face: Math.PI, spread: 1.0, seed: 6 }); scene.add(cr);
        return { update: (t) => cr.children.forEach((p, i) => { p.pose({ walk: t * 7 + i }); p.position.z -= 0.01; }) }; } },
    { dur: 3.2, year: '1900', place: 'Le guichet', amb: 'room', sfx: [[0.5, 'coin']],
      fr: 'Ton ticket de 2e classe : <g>15 centimes.</g>', en: 'Your second-class ticket: 15 centimes.',
      cam: { from: [0, 1.45, 1.0], to: [0, 1.4, 0.7], look: [0, 1.1, 0], fov: 42 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x2a241e, fogColor: 0x2a241e, near: 4, far: 12, hemi: 1.2, sun: 1.2, sunPos: [1, 5, 3], shadowSize: 4 });
        scene.add(K.box(3, 1.1, 0.8, K.C.wood, 0, 0.55, 0));
        const tk = K.plane(0.4, 0.22, K.canvasTex(400, 220, (g) => { g.fillStyle = '#e9d9a8'; g.fillRect(0, 0, 400, 220); g.strokeStyle = '#6a5a3a'; g.lineWidth = 6; g.strokeRect(10, 10, 380, 200); g.fillStyle = '#3a2a1a'; g.textAlign = 'center'; g.font = 'bold 34px Liberation Serif'; g.fillText('MÉTROPOLITAIN', 200, 64); g.font = '28px Liberation Serif'; g.fillText('2e CLASSE', 200, 110); g.font = 'bold 48px Liberation Serif'; g.fillText('0 fr 15', 200, 175); }), 0, 1.112, 0.1);
        tk.rotation.x = -Math.PI / 2; scene.add(tk);
        
        K.pointLight(scene, 0xffe0b0, 4, 0.3, 2, 0.6, 5, true);
        return { update: (t) => { const k = K.ease(K.seg(t, 0.4, 1.6)); tk.position.z = -0.25 + k * 0.3; } }; } },
    { dur: 3.3, year: '1900', place: 'Porte Maillot · le quai', amb: 'train', sfx: [[0.3, 'steps']],
      fr: 'Trois petites voitures en <g>bois</g> arrivent.', en: 'Three small wooden cars pull in.',
      cam: { from: [2.4, 1.9, 6], to: [2.4, 1.9, 4], look: [-0.5, 1.6, -6], fov: 52 },
      build: ({ K, scene }) => { const s = quai(K, scene); return { update: (t) => { s.train.position.z = -30 + K.ease(K.seg(t, 0, 3.0)) * 26; } }; } },
    { dur: 3.3, year: '1900', place: 'Sous les Champs-Élysées', amb: 'train', sfx: [[0.2, 'door']],
      speaker: 'UN VOYAGEUR', fr: '« On roule sous les <g>Champs-Élysées !</g> »', en: '“We’re riding under the Champs-Élysées!”',
      cam: { from: [0.6, 1.6, 2.4], to: [0.5, 1.6, 2.0], look: [-0.3, 1.4, 0], fov: 50, shake: 0.03 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x1a140f, fogColor: 0x1a140f, near: 5, far: 14, hemi: 1.0, sun: 0.6, sunPos: [0, 5, 2], shadowSize: 4 });
        scene.add(K.room({ w: 2.4, d: 8, h: 2.4, wall: 0x6a4428, floor: 0x4a3020 }));
        for (let z = -3; z <= 3; z += 1.5) { scene.add(K.box(0.8, 0.45, 0.5, 0x8a5a32, -0.7, 0.4, z)); scene.add(K.box(0.8, 0.5, 0.1, 0x8a5a32, -0.7, 0.75, z - 0.25)); }
        for (let z = -3.5; z <= 3.5; z += 1.4) scene.add(K.box(0.04, 0.5, 1.0, 0x0e0c0a, -1.18, 1.5, z, { emissive: 0x332a20, ei: 0.2 }));
        const p = K.person({ coat: 0x3a3532, hat: 'top' }); K.at(p, -0.6, -0.18, 0.0, Math.PI / 2 + 0.4); p.pose({ sit: true }); scene.add(p);
        const l = K.pointLight(scene, 0xffd8a0, 3, 0, 2.2, 0, 6, true);
        return { update: (t) => { p.pose({ sit: true, armR: -1.2 + Math.sin(t * 4) * 0.2, look: 0.2 }); l.intensity = 3 + Math.sin(t * 30) * 0.3; } }; } },
    { dur: 3.3, year: '1900', place: 'Ligne 1', amb: 'train',
      fr: 'De Vincennes à Maillot, sous <g>tout Paris.</g>', en: 'From Vincennes to Maillot, right under Paris.',
      cam: { from: [-26, 30, 30], to: [-18, 26, 24], look: [0, 0, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xe2dcd0, fogColor: 0xe2dcd0, near: 40, far: 120, hemi: 1.4, sun: 2.0, sunPos: [-10, 30, 10], shadowSize: 40 });
        scene.add(K.ground(0xd9cdb4));
        const r = K.rng(9); for (let i = 0; i < 160; i++) { const x = (r() - .5) * 90, z = (r() - .5) * 60; if (Math.abs(z) < 3) continue; const b = K.box(3 + r() * 3, 2 + r() * 3, 3 + r() * 3, [0xd8cbb2, 0xcfc0a4, 0xe0d4bc][i % 3], x, 1.5, z); scene.add(b); }
        const line = K.box(90, 0.2, 0.5, 0xf0c020, 0, 0.3, 0, { emissive: 0xf0b020, ei: 0.6 }); scene.add(line);
        const dot = K.sphere(0.9, 0xe2b04a, 0, 1, 0, 1, { emissive: 0xe2b04a, ei: 0.8 }); scene.add(dot);
        return { update: (t, p) => { line.scale.x = Math.max(0.01, p); line.position.x = -45 + 45 * p; dot.position.x = -45 + 90 * p; } }; } },
    { dur: 3.6, year: '2026', place: 'Ligne 1', amb: 'train',
      fr: 'Aujourd’hui, elle roule <g>sans conducteur.</g>', en: 'Today, it runs with no driver.',
      cam: { from: [0, 2.0, 30], to: [0, 1.9, 24], look: [0, 1.6, 0], fov: 50 },
      build: ({ K, scene }) => { const s = quai(K, scene, { modern: true, n: 26, station: 'CHAMPS-ÉLYSÉES' }); scene.add(K.box(0.05, 2.0, 60, 0xcfe0e6, -2.4, 1.9, 0, { opacity: 0.25 })); scene.add(K.box(0.05, 2.0, 60, 0xcfe0e6, 2.4, 1.9, 0, { opacity: 0.25 }));
        return { update: (t) => { s.train.position.z = 20 - t * 4; } }; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu prends <i>quelle ligne</i>, toi ?' },
};
