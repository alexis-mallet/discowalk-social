// Et si tu réveillonnais dans Paris assiégé ? (25 décembre 1870, café Voisin)
// Sources : menu du café Voisin du 25 décembre 1870 (« 99e jour du siège », musée Carnavalet), Wikipédia « Siège de Paris (1870-1871) », « Castor et Pollux (éléphants) ».
const menuTex = (K, hi) => K.paperTex([
  { t: '99e jour du siège', italic: true, size: 40 }, { t: 'Dîner du 25 décembre 1870', italic: true, size: 40 }, { t: '', size: 20 },
  { t: 'Hors-d’œuvre', bold: true, size: 44 }, { t: 'Tête d’âne farcie', size: 40 },
  { t: 'Potages', bold: true, size: 44 }, { t: 'Consommé d’éléphant', size: 46, bold: hi === 1, color: hi === 1 ? '#a3322a' : undefined },
  { t: 'Entrées', bold: true, size: 44 }, { t: 'Le chameau rôti à l’anglaise', size: 40, bold: hi === 3, color: hi === 3 ? '#a3322a' : undefined },
  { t: 'Le civet de kangourou', size: 40, bold: hi === 2, color: hi === 2 ? '#a3322a' : undefined },
  { t: 'Rôts', bold: true, size: 44 }, { t: 'Le chat flanqué de rats', size: 40, bold: hi === 2, color: hi === 2 ? '#a3322a' : undefined },
], { w: 768, h: 1180, top: 90 });

function cafe(K, scene, o = {}) {
  K.world(scene, { bg: 0x24160f, fogColor: 0x24160f, near: 6, far: 18, hemi: 0.9, sun: 0.9, sunPos: [-2, 6, 3], shadowSize: 7 });
  scene.add(K.room({ w: 8, d: 7, h: 3.6, wall: 0x6a2a22, floor: 0x4a2e20 }));
  for (let x = -3; x <= 3; x += 2) scene.add(K.box(1.2, 1.6, 0.05, 0xd8b070, x, 2.2, -3.42, { metal: .6, rough: .3, emissive: 0x3a2a10, ei: .4 }));
  const tables = [];
  for (const [x, z] of [[-2, -1], [1.8, -1.2], [-1.5, 1.6], [2, 1.4]]) { const t = K.group(K.cyl(0.6, 0.6, 0.05, 0xf3efe7, 0, 0.78, 0, 16), K.cyl(0.05, 0.05, 0.75, 0x2a2a2a, 0, 0.38, 0, 6)); K.at(t, x, 0, z); scene.add(t); tables.push(t);
    t.add(K.cyl(0.04, 0.03, 0.18, 0xf3efe7, 0.2, 0.92, 0, 6)); t.add(K.pointLight ? K.sphere(0.03, 0xffd080, 0.2, 1.04, 0, 0, { emissive: 0xffb040, ei: 3 }) : null); }
  for (const [x, z] of [[-2, -1], [1.8, -1.2], [-1.5, 1.6], [2, 1.4]]) K.pointLight(scene, 0xffb860, 2.2, x + 0.2, 1.3, z, 3.5, false);
  const guests = K.crowd(o.n ?? 8, { area: [-3, 3, -2, 2.4], face: 0, spread: 6.3, seed: 3, coats: [0x1f1c1a, 0x2a2a3a, 0x5a1f22], hats: ['none'] }); guests.children.forEach(p => { p.position.y = -0.18; p.pose({ sit: true }); }); scene.add(guests);
  K.pointLight(scene, 0xffd8a0, 4, 0, 3.2, 0, 9, true);
  return { tables, guests };
}

export default {
  id: 'noel1870',
  hook: 'Et si on te servait <g>de l’éléphant</g> pour Noël ?',
  shots: [
    { dur: 3.0, year: '1870', place: '25 décembre · café Voisin', amb: 'room',
      cam: { from: [0, 1.6, 0.9], to: [0, 1.4, 0.6], look: [0, 0.8, -0.05], fov: 44 },
      build: ({ K, scene }) => { cafe(K, scene, { n: 0 }); const m = K.plane(0.46, 0.7, menuTex(K, 1), 0, 0.81, 0); m.rotation.x = -Math.PI / 2; scene.add(m);
        const t = K.group(K.cyl(0.6, 0.6, 0.05, 0xf3efe7, 0, 0.78, 0, 16)); scene.add(t); return {}; } },
    { dur: 3.2, year: '1870', place: 'Paris · les remparts', amb: 'wind', sfx: [[0.5, 'boom']],
      fr: 'Paris est encerclé depuis <g>99 jours.</g>', en: 'Paris has been surrounded for 99 days.',
      cam: { from: [-10, 6, 16], to: [-7, 5, 12], look: [0, 2, -6], fov: 52 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xa9b0b4, fogColor: 0xa9b0b4, near: 14, far: 60, hemi: 1.2, sun: 1.2, sunPos: [-6, 10, 6], shadowSize: 16 });
        scene.add(K.ground(0xe8ecee)); scene.add(K.box(60, 3, 3, 0x9a8f80, 0, 1.5, -6));
        for (let x = -24; x <= 24; x += 8) { const b = K.building(6, 10, 6, 0xd8cbb2, { roofColor: 0xe8ecee }); K.at(b, x, 0, -16); scene.add(b); }
        const sold = K.crowd(10, { area: [-10, 10, -6.5, -5.5], face: Math.PI, spread: 0.2, seed: 2, coats: [0x2c3a55], hats: ['kepi'] }); sold.position.y = 3; scene.add(sold);
        const sn = K.snow(600, [40, 14, 30], 3); scene.add(sn);
        return { update: (t) => sn.animate(t) }; } },
    { dur: 3.3, year: '1870', place: 'Paris · une boucherie', amb: 'street',
      fr: 'On mange les <g>chevaux</g>, puis les chats.', en: 'People eat horses, then cats.',
      cam: { from: [0, 2.8, 7], to: [0, 2.6, 6], look: [0, 2.2, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xa9b0b4, fogColor: 0xa9b0b4, near: 10, far: 40, hemi: 1.2, sun: 1.4, sunPos: [-6, 10, 6], shadowSize: 8 });
        scene.add(K.ground(0xd8dcdc)); const shop = K.building(8, 6, 4, 0xd8cbb2, { roofColor: 0x5d6570 }); K.at(shop, 0, 0, -2.5); scene.add(shop);
        scene.add(K.box(6, 0.9, 0.2, 0x7a1f22, 0, 3.4, -0.45)); scene.add(K.plane(5.4, 0.7, K.canvasTex(1080, 140, (g) => { g.fillStyle = '#7a1f22'; g.fillRect(0, 0, 1080, 140); g.fillStyle = '#f3d79a'; g.font = 'bold 96px Liberation Serif'; g.textAlign = 'center'; g.fillText('BOUCHERIE CHEVALINE', 540, 108); }), 0, 3.4, -0.34));
        const q = K.crowd(9, { area: [-3, 3, 0.4, 2.4], face: Math.PI, spread: 0.3, seed: 8 }); scene.add(q);
        const sn = K.snow(400, [16, 8, 10], 4); scene.add(sn);
        return { update: (t) => { sn.animate(t); q.animate(t); } }; } },
    { dur: 3.2, year: '1870', place: '25 décembre · café Voisin', amb: 'room', sfx: [[0.3, 'door']],
      fr: 'Mais ce soir, au café Voisin…', en: 'But tonight, at the Café Voisin…',
      cam: { from: [3, 2.2, 3.4], to: [2.2, 2.0, 2.6], look: [-0.5, 1.0, -0.5], fov: 50 },
      build: ({ K, scene }) => { const c = cafe(K, scene); return { update: (t) => c.guests.children.forEach((p, i) => p.pose({ sit: true, armR: -1.2 + Math.sin(t * 3 + i) * 0.2, nod: Math.sin(t * 2 + i) * 0.05 })) }; } },
    { dur: 3.2, year: '1870', place: 'Le menu', amb: 'room', subBg: true, sfx: [[0.4, 'paper']],
      fr: 'Au menu : consommé <g>d’éléphant.</g>', en: 'On the menu: elephant consommé.',
      subTop: 1400, subBg: true, cam: { from: [0, 1.36, 0.25], to: [0, 1.28, 0.18], look: [0, 0.8, -0.1], fov: 40 },
      build: ({ K, scene }) => { cafe(K, scene, { n: 0 }); const m = K.plane(0.46, 0.7, menuTex(K, 1), 0, 0.81, 0); m.rotation.x = -Math.PI / 2; scene.add(m);
        scene.add(K.group(K.cyl(0.6, 0.6, 0.05, 0xf3efe7, 0, 0.78, 0, 16))); return {}; } },
    { dur: 3.2, year: '1870', place: 'Le menu', amb: 'room', subBg: true,
      fr: 'Civet de <g>kangourou.</g> Chat flanqué de <g>rats.</g>', en: 'Kangaroo stew. Cat with a side of rats.',
      subTop: 1400, subBg: true, cam: { from: [0, 1.25, 0.4], to: [0, 1.18, 0.33], look: [0, 0.8, 0.05], fov: 40 },
      build: ({ K, scene }) => { cafe(K, scene, { n: 0 }); const m = K.plane(0.46, 0.7, menuTex(K, 2), 0, 0.81, 0); m.rotation.x = -Math.PI / 2; scene.add(m);
        scene.add(K.group(K.cyl(0.6, 0.6, 0.05, 0xf3efe7, 0, 0.78, 0, 16))); return {}; } },
    { dur: 3.3, year: '1870', place: 'Jardin d’acclimatation', amb: 'snow',
      fr: 'Les éléphants du zoo : <g>Castor et Pollux.</g>', en: 'The zoo’s elephants: Castor and Pollux.',
      cam: { from: [5, 2.6, 8], to: [3.5, 2.4, 6.5], look: [0, 2.0, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xb8c0c4, fogColor: 0xb8c0c4, near: 14, far: 40, hemi: 1.3, sun: 1.4, sunPos: [-6, 10, 6], shadowSize: 10 });
        scene.add(K.ground(0xe8ecee)); for (let x = -8; x <= 8; x += 1.2) scene.add(K.box(0.08, 1.4, 0.08, 0x2a2a2a, x, 0.7, -3)); scene.add(K.box(16, 0.06, 0.08, 0x2a2a2a, 0, 1.3, -3));
        const ele = (x, s, ry) => { const g = K.group(K.box(2.2, 1.6, 3.2, 0x8a8682, 0, 2.0, 0, { round: 0.4 }), K.box(1.3, 1.3, 1.2, 0x8a8682, 0, 2.6, 1.9, { round: 0.3 }), K.box(0.25, 1.4, 0.25, 0x8a8682, 0, 1.7, 2.6), K.box(0.15, 1.1, 0.9, 0x7a7672, 0.75, 2.6, 1.7), K.box(0.15, 1.1, 0.9, 0x7a7672, -0.75, 2.6, 1.7), K.box(0.08, 0.08, 0.45, 0xf3efe7, 0.3, 2.1, 2.6), K.box(0.08, 0.08, 0.45, 0xf3efe7, -0.3, 2.1, 2.6));
          for (const [a, b] of [[-0.7, -1.1], [0.7, -1.1], [-0.7, 1.1], [0.7, 1.1]]) g.add(K.box(0.5, 1.3, 0.5, 0x8a8682, a, 0.65, b)); K.at(g, x, 0, 0, ry, s); scene.add(g); return g; };
        const a = ele(-1.8, 1, 0.6), b = ele(2.2, 0.85, -0.3);
        const sn = K.snow(500, [20, 10, 16], 6); scene.add(sn);
        return { update: (t) => { sn.animate(t); a.children[2].rotation.x = Math.sin(t * 2) * 0.2; } }; } },
    { dur: 3.3, year: '1870', place: '25 décembre · café Voisin', amb: 'room',
      speaker: 'LE SERVEUR', fr: '« Et pour monsieur, <g>du chameau ?</g> »', en: '“And for you, sir, some camel?”',
      cam: { from: [1.2, 1.7, 1.8], to: [1.0, 1.65, 1.4], look: [-0.4, 1.4, 0], fov: 46 },
      build: ({ K, scene }) => { cafe(K, scene, { n: 4 }); const w = K.person({ coat: 0x1f1c1a, apron: true, hairColor: 0x2a2018 }); K.at(w, -0.4, 0, 0, 0.6); scene.add(w);
        const tray = K.cyl(0.3, 0.3, 0.03, 0xc0c0c0, 0, 0, 0, 14, { metal: .8, rough: .3 }); scene.add(tray); const dome = K.sphere(0.2, 0xd0d0d0, 0, 0, 0, 1, { metal: .8, rough: .3 }); dome.scale.y = 0.6; scene.add(dome);
        return { update: (t) => { w.pose({ armL: -1.5, nod: 0.1 }); tray.position.set(-0.6, 1.45, 0.45); dome.position.set(-0.6, 1.5, 0.45); } }; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu aurais goûté <i>l’éléphant</i> ?' },
};
