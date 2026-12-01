// Variante d'accroche : « Tu es Henri IV… » (sans « Et si »). 14 mai 1610, rue de la Ferronnerie.
// Sources : Wikipédia « Assassinat d'Henri IV », « Rue de la Ferronnerie ».
function ruelle(K, scene, o = {}) {
  K.world(scene, { bg: 0xd9d0bc, fogColor: 0xd9d0bc, near: 14, far: 50, hemi: 1.3, sun: 2.4, sunPos: [6, 14, 4], shadowSize: 14 });
  scene.add(K.ground(0x8a7e6c));
  const r = K.rng(3);
  for (const side of [-1, 1]) for (let z = -30; z < 20; z += 3.4) {
    const h = 6 + Math.floor(r() * 3) * 1.2, b = K.group();
    b.add(K.box(3.2, h, 4, [0xe6dcc6, 0xd9c9a8, 0xeadfcb][Math.floor(r() * 3)], 0, h / 2, 0));
    for (let y = 1; y < h; y += 1.8) b.add(K.box(3.25, 0.15, 4.05, 0x4a3424, 0, y, 0));
    for (const x of [-1.5, 0, 1.5]) b.add(K.box(0.15, h, 4.05, 0x4a3424, x, h / 2, 0));
    b.add(K.box(3.4, 0.8, 4.6, 0x6a4a3a, 0, h + 0.4, 0));
    b.position.set(side * 4.2, 0, z); scene.add(b);
  }
  const c = K.carriage(0x2a2522); K.at(c, 0, 0, 0, 0); scene.add(c);
  K.pointLight(scene, 0xffe0b0, 4, 0, 1.7, 0, 2.6);
  const h1 = K.horse(0x5a3a26), h2 = K.horse(0xe8e0d0); K.at(h1, -0.4, 0, 3.4); K.at(h2, 0.4, 0, 3.4); scene.add(h1, h2);
  const cart = K.group(K.box(1.8, 0.2, 2.6, 0x7a5a3a, 0, 0.8, 0), K.box(1.7, 1.2, 2.4, 0xd9b86a, 0, 1.5, 0, { round: 0.25 }));
  for (const x of [-1, 1]) { const w = K.cyl(0.55, 0.55, 0.1, 0x5a3a22, x, 0.55, 0, 12); w.rotation.z = Math.PI / 2; cart.add(w); }
  K.at(cart, 0.9, 0, 7.2, 0.25); scene.add(cart);
  const wine = K.group(K.box(1.6, 0.2, 2.2, 0x7a5a3a, 0, 0.8, 0), K.cyl(0.4, 0.4, 0.9, 0x6a3a22, -0.4, 1.3, 0, 10), K.cyl(0.4, 0.4, 0.9, 0x6a3a22, 0.4, 1.3, 0, 10));
  wine.children[1].rotation.z = Math.PI / 2; wine.children[2].rotation.z = Math.PI / 2; K.at(wine, -1.2, 0, 8.4, -0.2); scene.add(wine);
  const king = K.person({ coat: 0x2b2b2b, hat: 'none', beard: true, hairColor: 0xc9c2b6 }); king.position.set(0.3, 0.9, 0.1); king.pose({ sit: true }); king.rotation.y = -Math.PI / 2; scene.add(king);
  const rav = K.person({ coat: 0x4a5a3a, hat: 'none', hairColor: 0xb06a3a, beard: true }); scene.add(rav); rav.visible = false;
  const cr = K.crowd(14, { area: [-3, 3, -8, -3], face: 0, seed: 6, coats: [0x6a5a48, 0x4a3a2a, 0x7a3b30, 0x5a5a4a], hats: ['none', 'cap', 'bonnet'] }); scene.add(cr);
  return { c, h1, h2, king, rav, cr };
}

export default {
  id: 'henri1610',
  hook: 'Tu es Henri IV. Ton carrosse est <g>bloqué.</g>',
  shots: [
    { dur: 3.0, year: '1610', place: '14 mai · rue de la Ferronnerie', amb: 'street',
      cam: { from: [-2.5, 2.6, -6.5], to: [-1.8, 2.4, -4.6], look: [0.3, 1.6, 2], fov: 52 },
      build: ({ K, scene }) => { const s = ruelle(K, scene); return { update: (t) => s.cr.animate(t) }; } },
    { dur: 3.2, year: '1610', place: '14 mai · le Louvre', amb: 'street', sfx: [[0.2, 'steps']],
      fr: 'Tu vas voir ton ami <g>Sully</g>, malade.', en: 'You are off to visit your sick friend Sully.',
      cam: { from: [8, 2.6, 15], to: [6, 2.6, 12], look: [0, 1.5, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xd9d0bc, fogColor: 0xd9d0bc, near: 20, far: 60, hemi: 1.3, sun: 2.4, sunPos: [6, 14, 4], shadowSize: 16 });
        scene.add(K.ground(0xc9b994)); const pal = K.building(30, 10, 6, 0xe2d6bc, { roofColor: 0x4d5560 }); K.at(pal, 0, 0, -8); scene.add(pal);
        scene.add(K.box(4, 5, 6.2, 0x3a2e24, 0, 2.5, -8));
        const c = K.carriage(0x2a2522), h1 = K.horse(0x5a3a26), h2 = K.horse(0xe8e0d0); scene.add(c, h1, h2);
        return { update: (t) => { const z = -3 + t * 1.6; c.position.z = z; h1.position.set(-0.4, 0, z + 3.4); h2.position.set(0.4, 0, z + 3.4); h1.trot(t); h2.trot(t + 0.3); } }; } },
    { dur: 3.3, year: '1610', place: 'Rue de la Ferronnerie', amb: 'street',
      fr: 'Rue étroite. Une charrette de <g>foin</g> bloque tout.', en: 'A narrow street. A hay cart blocks the way.',
      cam: { from: [0, 9, -3], to: [0, 8, 0], look: [0.5, 0, 6], fov: 55 },
      build: ({ K, scene }) => { const s = ruelle(K, scene); return { update: (t) => s.cr.animate(t) }; } },
    { dur: 3.2, year: '1610', place: 'Rue de la Ferronnerie', amb: 'street',
      fr: 'Il fait chaud. Les rideaux sont <g>ouverts.</g>', en: 'It’s hot. The curtains are open.',
      cam: { from: [-2.3, 1.9, 0.9], to: [-2.0, 1.85, 0.6], look: [0.3, 1.5, 0.1], fov: 48 },
      build: ({ K, scene }) => { const s = ruelle(K, scene); return { update: (t) => s.king.pose({ sit: true, look: Math.sin(t) * 0.3 }) }; } },
    { dur: 3.2, year: '1610', place: 'Rue de la Ferronnerie', amb: 'street', sfx: [[0.6, 'steps']],
      fr: 'Un homme grimpe sur <g>la roue.</g>', en: 'A man climbs onto the wheel.',
      cam: { from: [-2.3, 1.4, 3.4], to: [-2.0, 1.5, 2.8], look: [-0.8, 1.3, 0], fov: 50 },
      build: ({ K, scene }) => { const s = ruelle(K, scene); s.rav.visible = true;
        return { update: (t, p) => { const k = K.ease(K.seg(t, 0.2, 2.2)); s.rav.position.set(-2.4 + k * 1.2, k * 0.6, 0.9 - k * 0.3); s.rav.rotation.y = Math.PI / 2; s.rav.pose({ walk: t * 8 * (1 - k), armR: -2.2 * k }); } }; } },
    { dur: 3.2, year: '1610', place: 'Rue de la Ferronnerie', amb: 'street', sfx: [[0.3, 'gasp']],
      speaker: 'HENRI IV', fr: '« Je suis <g>blessé !</g> »', en: '“I am wounded!”',
      cam: { from: [-2.4, 2.3, 1.8], to: [-2.1, 2.2, 1.4], look: [0, 1.7, 0.1], fov: 48, shake: 0.04 },
      build: ({ K, scene }) => { const s = ruelle(K, scene); s.rav.visible = true; K.at(s.rav, -1.2, 0.6, 0.6, Math.PI / 2);
        return { update: (t) => { s.rav.pose({ armR: -1.6 + Math.sin(t * 8) * 0.4 }); s.king.pose({ sit: true, armL: -1.3, nod: 0.2 + t * 0.05 }); } }; } },
    { dur: 3.2, year: '1610', place: 'Rue de la Ferronnerie', amb: 'crowd', sfx: [[0.2, 'cheer']],
      fr: 'L’homme s’appelle <g>Ravaillac.</g>', en: 'The man’s name is Ravaillac.',
      cam: { from: [-2.3, 2.3, -3.2], to: [-2.0, 2.1, -2.4], look: [-1.4, 1.3, 1], fov: 52 },
      build: ({ K, scene }) => { const s = ruelle(K, scene); s.rav.visible = true; K.at(s.rav, -1.6, 0, 1.0, -0.6);
        const guards = K.crowd(4, { area: [-2.6, -0.8, 0.2, 2.2], face: 0.6, seed: 9, coats: [0x2f3b4f, 0x7a1f22], hats: ['bowler'] }); scene.add(guards);
        return { update: (t) => { s.rav.pose({ armL: -2.6, armR: -2.6 }); guards.children.forEach((g, i) => g.pose({ armR: -1.4 + Math.sin(t * 5 + i) * 0.3 })); s.cr.animate(t, 2); } }; } },
    { dur: 3.2, year: '1610', place: '14 mai · le soir', amb: 'room', sfx: [[0.4, 'bell']],
      fr: 'Le roi <g>ne survivra pas.</g>', en: 'The king will not survive.',
      cam: { from: [0, 3, 8], to: [0, 2.6, 6], look: [0, 1, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x1e1612, fogColor: 0x1e1612, near: 6, far: 18, hemi: 0.8, sun: 1.0, sunPos: [3, 8, 4], shadowSize: 6 });
        scene.add(K.room({ w: 7, d: 6, h: 4, wall: 0x4a2e22, floor: 0x5a3a26 }));
        const b = K.bed(0xe8e0d0); K.at(b, 0, 0, -0.8); b.scale.set(1.6, 1, 1.2); scene.add(b);
        const king = K.person({ coat: 0xe8e0d0, beard: true, hairColor: 0xc9c2b6 }); king.rotation.x = -Math.PI / 2; K.at(king, 0, 0.72, -1.6); king.rotation.x = -Math.PI / 2; scene.add(king);
        scene.add(K.crowd(6, { area: [-2.5, 2.5, 1, 2.5], face: Math.PI, seed: 12, coats: [0x1f1c1a, 0x2a2a3a] }));
        K.pointLight(scene, 0xffb060, 5, 1.5, 2, 0.5, 7, true);
        return {}; } },
    { dur: 3.5, year: '2026', place: '11 rue de la Ferronnerie', amb: 'street',
      fr: 'Une dalle marque encore <g>l’endroit.</g>', en: 'A stone in the street still marks the spot.',
      cam: { from: [0, 2.6, 2.2], to: [0, 1.9, 1.2], look: [0, 0, -0.2], fov: 48 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xd0d4d6, fogColor: 0xd0d4d6, near: 10, far: 40, hemi: 1.4, sun: 2.2, sunPos: [4, 10, 6], shadowSize: 6 });
        scene.add(K.box(30, 0.1, 30, 0x6a6a6e, 0, -0.05, 0));
        for (let x = -6; x < 6; x += 0.5) for (let z = -6; z < 6; z += 0.5) if ((x * 7 + z * 3) % 2 === 0) scene.add(K.box(0.47, 0.02, 0.47, 0x77777c, x, 0.01, z));
        const d = K.plane(1.0, 1.0, K.canvasTex(512, 512, (g, W, H) => { g.fillStyle = '#d8d2c6'; g.fillRect(0, 0, W, H); g.strokeStyle = '#8a8070'; g.lineWidth = 16; g.strokeRect(20, 20, W - 40, H - 40);
          const fl = (x, y, s) => { g.fillStyle = '#5a5248'; g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x + s * .5, y - s * .2, x, y + s * .5); g.quadraticCurveTo(x - s * .5, y - s * .2, x, y - s); g.fill(); g.fillRect(x - s * .6, y + s * .1, s * 1.2, s * .15); };
          fl(W * .5, H * .38, 70); fl(W * .3, H * .65, 55); fl(W * .7, H * .65, 55); }), 0, 0.035, 0);
        d.rotation.x = -Math.PI / 2; scene.add(d);
        const feet = K.crowd(3, { area: [-1.6, 1.6, -2.2, -1.2], face: 0.4, seed: 2, coats: [0x2f3b4f, 0x6a5a48, 0x3a3532] }); scene.add(feet);
        return { update: (t) => feet.children.forEach((p, i) => { p.position.x = -2 + ((t * 0.8 + i * 1.3) % 4); p.rotation.y = Math.PI / 2; p.pose({ walk: t * 8 + i }); }) }; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu es déjà passé <i>dessus</i> ?' },
};
