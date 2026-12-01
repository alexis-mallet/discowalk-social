// Et si tu ouvrais le cercueil de Napoléon ? (retour des cendres, 1840)
// Sources : Wikipédia « Retour des cendres », « Tombeau de Napoléon », musée de l'Armée.
function island(K, scene) {
  K.world(scene, { bg: 0x9fb4bf, fogColor: 0x9fb4bf, near: 12, far: 50, hemi: 1.2, sun: 1.6, sunPos: [-6, 12, 8], shadowSize: 10 });
  scene.add(K.ground(0x6e7a52));
  for (let i = 0; i < 10; i++) { const t = K.tree(3 + (i % 3), 0x5a7a4a, i); K.at(t, -10 + i * 2.4, 0, -6 - (i % 3) * 2); scene.add(t); }
  scene.add(K.box(3.4, 0.2, 2.2, 0x9a8f80, 0, 0.1, 0));
  const tomb = K.box(2.4, 1.2, 1.2, 0x5a4a3a, 0, -0.5, 0); scene.add(tomb);
  const coffin = K.group(K.box(2.0, 0.08, 0.8, 0x6a4a2a, 0, 0.04, 0), K.box(2.0, 0.6, 0.08, 0x6a4a2a, 0, 0.3, -0.36), K.box(2.0, 0.6, 0.08, 0x6a4a2a, 0, 0.3, 0.36), K.box(0.08, 0.6, 0.8, 0x6a4a2a, -0.96, 0.3, 0), K.box(0.08, 0.6, 0.8, 0x6a4a2a, 0.96, 0.3, 0), K.box(1.84, 0.02, 0.64, 0xe8e0d0, 0, 0.09, 0)); K.at(coffin, 0, 0.2, 0); scene.add(coffin);
  const lid = K.box(2.04, 0.1, 0.84, 0x5a3a20, 0, 0.65, 0); scene.add(lid);
  const body = K.person({ coat: 0x3a5a3a, hat: 'bicorne', hatColor: 0x1a1a1a, mustache: false, sash: 0x7a1f22 }); body.rotation.x = -Math.PI / 2; body.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); body.scale.setScalar(0.8); body.position.set(-0.78, 0.58, 0); scene.add(body);
  const men = K.crowd(7, { area: [-3, 3, -3.2, -1.4], face: 0, spread: 0.4, seed: 5, coats: [0x2c3a55, 0x1f1c1a, 0x7a1f22], hats: ['bicorne', 'top', 'none'] }); scene.add(men);
  return { lid, body, men };
}
function procession(K, scene, o = {}) {
  K.world(scene, { bg: 0xc9cfd2, fogColor: 0xc9cfd2, near: 25, far: 90, hemi: 1.3, sun: 1.5, sunPos: [-8, 12, 10], shadowSize: 22, sunColor: 0xf2eee6 });
  K.parisStreet(scene, { len: 90, w: 18, ground: 0xe8ecee, road: 0xd8dcdc, seed: 7 });
  const char = new K.group();
  char.add(K.box(3.2, 1.2, 7, 0x1a1a1a, 0, 1.3, 0)); char.add(K.box(2.6, 1.6, 5, 0xc9a24a, 0, 2.7, 0, { metal: .5, rough: .4 }));
  char.add(K.box(2.0, 1.0, 3.6, 0x5a1f5a, 0, 3.9, 0)); char.add(K.box(1.4, 0.3, 0.6, 0xc9a24a, 0, 4.6, 0, { metal: .6 }));
  for (const [x, z] of [[-1.6, -2.6], [1.6, -2.6], [-1.6, 2.6], [1.6, 2.6]]) { const w = K.cyl(0.8, 0.8, 0.2, 0xc9a24a, x, 0.8, z, 14, { metal: .5 }); w.rotation.z = Math.PI / 2; char.add(w); }
  scene.add(char);
  const horses = []; for (let i = 0; i < 16; i++) { const h = K.horse(0x1a1614); K.at(h, (i % 2 ? 0.6 : -0.6) + (i % 4 > 1 ? 1.3 : -1.3) * 0.0, 0, 5 + Math.floor(i / 2) * 1.8); h.position.x = [-1.5, -0.5, 0.5, 1.5][i % 4]; h.position.z = 5 + Math.floor(i / 4) * 1.9; horses.push(h); scene.add(h); }
  const crowdL = K.crowd(40, { area: [-15, -10.5, -40, 40], face: Math.PI / 2, seed: 2 }); const crowdR = K.crowd(40, { area: [10.5, 15, -40, 40], face: -Math.PI / 2, seed: 3 }); scene.add(crowdL, crowdR);
  const sn = K.snow(600, [40, 14, 50], 8); scene.add(sn);
  return { char, horses, crowdL, crowdR, sn };
}

export default {
  id: 'cendres1840',
  hook: 'Et si tu ouvrais le cercueil <g>de Napoléon</g> ?',
  shots: [
    { dur: 3.0, year: '1840', city: 'SAINTE-HÉLÈNE · ATLANTIQUE', place: '15 octobre · la tombe', amb: 'wind',
      cam: { from: [0.5, 3.6, 2.0], to: [0.3, 3.1, 1.5], look: [0, 0.2, -0.1], fov: 46 },
      build: ({ K, scene }) => { const s = island(K, scene); return { update: (t) => { const k = K.ease(K.seg(t, -0.8, 2.2)); s.lid.position.set(0.3 * k, 0.65 + 0.4 * k, 0.9 * k); } }; } },
    { dur: 3.2, year: '1840', city: 'SAINTE-HÉLÈNE · ATLANTIQUE', place: 'L’île de l’exil', amb: 'wind',
      fr: 'Il est mort ici il y a <g>19 ans.</g>', en: 'He died here 19 years ago.',
      cam: { from: [-8, 3, 9], to: [-6, 2.8, 7], look: [0, 0.5, 0], fov: 50 },
      build: ({ K, scene }) => { const s = island(K, scene); s.lid.position.set(0, 0.65, 0); return { update: (t) => s.men.animate(t) }; } },
    { dur: 3.3, year: '1840', city: 'SAINTE-HÉLÈNE · ATLANTIQUE', place: '15 octobre · la tombe', amb: 'wind', sfx: [[0.4, 'gasp']],
      fr: 'On ouvre. Le corps est <g>intact.</g>', en: 'They open it. The body is intact.',
      cam: { from: [0.3, 2.3, 1.4], to: [0.2, 2.0, 1.1], look: [-0.1, 0.5, 0], fov: 46 },
      build: ({ K, scene }) => { const s = island(K, scene); s.lid.position.set(0.3, 1.05, 0.9); return {}; } },
    { dur: 3.2, year: '1840', city: 'ATLANTIQUE', place: 'La Belle Poule', amb: 'wind',
      fr: 'La frégate <g>Belle Poule</g> le ramène.', en: 'The frigate Belle Poule brings him home.',
      cam: { from: [14, 3, 14], to: [10, 3, 11], look: [0, 4, 0], fov: 50, shake: 0.04 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xb8c6cc, fogColor: 0xb8c6cc, near: 20, far: 70, hemi: 1.3, sun: 1.8, sunPos: [-8, 12, 6], shadowSize: 16 });
        scene.add(K.water(200, 200, 0x4a6a7a)); const ship = K.group(K.box(3, 2, 14, 0x1a1a1a, 0, 0.4, 0, { round: 0.6 }), K.box(3.1, 0.3, 14, 0xf3efe7, 0, 1.0, 0));
        for (const z of [-4, 0, 4]) { ship.add(K.cyl(0.12, 0.15, 11, 0x5a3a22, 0, 6, z, 6)); for (let k = 0; k < 3; k++) ship.add(K.box(4.2 - k * 0.9, 2.2, 0.08, 0xf1ead8, 0, 3.4 + k * 2.4, z + 0.2)); }
        ship.add(K.box(0.05, 1.2, 1.8, 0x2c3a8f, 0, 11.8, 4)); scene.add(ship);
        return { update: (t) => { ship.rotation.z = Math.sin(t * 1.2) * 0.04; ship.position.z = -t * 0.8; } }; } },
    { dur: 3.3, year: '1840', place: '15 décembre · Paris', amb: 'snow',
      fr: 'Paris l’attend dans un <g>froid glacial.</g>', en: 'Paris waits for him in the bitter cold.',
      cam: { from: [-9, 2.2, 26], to: [-8, 2.2, 22], look: [0, 1.6, -10], fov: 52 },
      build: ({ K, scene }) => { const s = procession(K, scene); s.char.visible = false; s.horses.forEach(h => h.visible = false); return { update: (t) => { s.sn.animate(t); s.crowdL.animate(t); s.crowdR.animate(t); } }; } },
    { dur: 3.3, year: '1840', place: '15 décembre · les Champs-Élysées', amb: 'crowd', sfx: [[0.3, 'steps']],
      fr: 'Un char immense, tiré par <g>16 chevaux.</g>', en: 'A huge funeral car pulled by 16 horses.',
      cam: { from: [8, 3.5, 30], to: [6, 3.2, 26], look: [0, 2.6, 4], fov: 50 },
      build: ({ K, scene }) => { const s = procession(K, scene); return { update: (t) => { s.sn.animate(t); const z = t * 1.2; s.char.position.z = z; s.horses.forEach((h, i) => { h.position.z = 5 + Math.floor(i / 4) * 1.9 + z; h.trot(t + i * 0.2); }); } }; } },
    { dur: 3.3, year: '1840', place: '15 décembre · l’Arc de triomphe', amb: 'crowd', sfx: [[0.5, 'cheer']],
      fr: 'Il passe sous <g>l’Arc de triomphe.</g>', en: 'He passes beneath the Arc de Triomphe.',
      cam: { from: [-6, 2, 40], to: [-5, 2.2, 34], look: [0, 8, 0], fov: 55 },
      build: ({ K, scene }) => { const s = procession(K, scene); const arc = K.group(K.box(5, 16, 6, 0xd8ccb4, -6.5, 8, 0), K.box(5, 16, 6, 0xd8ccb4, 6.5, 8, 0), K.box(18, 5, 6, 0xd8ccb4, 0, 18.5, 0), K.box(18.4, 0.6, 6.4, 0xc9bca6, 0, 21.3, 0)); K.at(arc, 0, 0, -2); scene.add(arc);
        return { update: (t) => { s.sn.animate(t); const z = -10 + t * 2; s.char.position.z = z; s.horses.forEach((h, i) => { h.position.z = 5 + Math.floor(i / 4) * 1.9 + z; h.trot(t + i * 0.2); }); s.crowdL.animate(t, 2); s.crowdR.animate(t, 2); } }; } },
    { dur: 3.2, year: '1840', place: '15 décembre · les Invalides', amb: 'cheer',
      speaker: 'UN VIEUX SOLDAT', fr: '« Vive <g>l’Empereur !</g> »', en: '“Long live the Emperor!”',
      cam: { from: [0.8, 1.7, 1.8], to: [0.6, 1.7, 1.4], look: [0, 1.6, 0], fov: 46 },
      build: ({ K, scene }) => { const s = procession(K, scene); const v = K.person({ coat: 0x2c3a55, hat: 'bicorne', hatColor: 0x1a1a1a, hairColor: 0xd8d2c6, beard: true, sash: 0xe8e0d0 }); scene.add(v);
        return { update: (t) => { s.sn.animate(t); v.pose({ armR: -2.8 + Math.sin(t * 5) * 0.15, nod: -0.15 }); } }; } },
    { dur: 3.6, year: '2026', place: 'Les Invalides · sous le dôme', amb: 'room',
      fr: 'Il repose sous le <g>dôme des Invalides.</g>', en: 'He rests beneath the dome of Les Invalides.',
      cam: { from: [0, 8, 11], to: [0, 7, 8.5], look: [0, -1.5, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x3a2e24, fogColor: 0x3a2e24, near: 14, far: 40, hemi: 1.2, sun: 1.6, sunPos: [0, 20, 2], shadowSize: 14 });
        for (const [x, z, w, d] of [[0, -13, 40, 14], [0, 13, 40, 14], [-13, 0, 14, 12], [13, 0, 14, 12]]) scene.add(K.box(w, 0.1, d, 0xd8ccb4, x, -0.05, z));
        for (const [x, z, w, d] of [[0, -6, 12.4, 0.4], [0, 6, 12.4, 0.4], [-6, 0, 0.4, 12.4], [6, 0, 0.4, 12.4]]) { scene.add(K.box(w, 1.0, d, 0xc9bca6, x, 0.5, z)); scene.add(K.box(w, 3, d, 0x9a8f80, x, -1.5, z)); }
        scene.add(K.box(12, 0.1, 12, 0xb8a888, 0, -3.0, 0));
        const sarc = K.group(K.box(3.4, 1.6, 1.8, 0x8a3a2a, 0, -1.9, 0, { round: 0.3, rough: .4 }), K.box(3.8, 0.4, 2.2, 0x6a2a1e, 0, -2.8, 0)); scene.add(sarc);
        for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; scene.add(K.cyl(0.4, 0.4, 12, 0xd8ccb4, Math.cos(a) * 9, 6, Math.sin(a) * 9, 10)); }
        const vis = K.crowd(10, { area: [-8, 8, 7, 9], face: Math.PI, spread: 0.6, seed: 12, coats: [0x2a2a2a, 0x3a4a6a, 0x8a3a3a, 0xd8d0c0] }); scene.add(vis);
        K.pointLight(scene, 0xfff0d0, 10, 0, 10, 0, 20, true);
        return {}; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu es déjà allé <i>le voir</i> ?' },
};
