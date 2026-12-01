// Et si tu montais dans le premier ballon à gaz ? (1er décembre 1783) — variante courte (~22 s)
// Sources : Wikipédia « Jacques Charles », « Charlière ».
function tuileries(K, scene, o = {}) {
  K.world(scene, { bg: 0xcfd9dd, fogColor: 0xcfd9dd, near: 25, far: 90, hemi: 1.4, sun: 2.2, sunPos: [-12, 18, 10], shadowSize: 18 });
  scene.add(K.ground(0xd7c6a2));
  const pal = K.building(40, 9, 6, 0xd8cbb2, { roofColor: 0x5d6570 }); K.at(pal, 0, 0, -28); scene.add(pal);
  for (let x = -18; x <= 18; x += 3) for (const z of [-16, 14]) { const t = K.bareTree(4.5); K.at(t, x, 0, z); scene.add(t); }
  const b = K.balloon(0xe0b03c, 0xa8342c); K.at(b, 0, o.balloonY ?? 0, 0, 0, 1.6); scene.add(b);
  const cr = K.crowd(o.n ?? 70, { area: [-16, 16, -12, 12], face: 0, spread: 6.3, seed: 8 }); cr.children = cr.children.filter(p => Math.hypot(p.position.x, p.position.z) > 4.5); scene.add(cr);
  return { b, cr };
}
export default {
  id: 'ballon1783',
  hook: 'Et si tu montais dans le <g>premier ballon à gaz</g> ?',
  shots: [
    { dur: 2.8, year: '1783', place: '1er décembre · Tuileries', amb: 'crowd',
      cam: { from: [9, 2.2, 14], to: [7, 2.6, 11], look: [0, 6.5, 0], fov: 55 },
      build: ({ K, scene }) => { const s = tuileries(K, scene); return { update: (t) => s.cr.animate(t) }; } },
    { dur: 3.0, year: '1783', place: '1er décembre · Tuileries', amb: 'crowd', sfx: [[0.3, 'cheer']],
      fr: 'Tout Paris est venu <g>regarder.</g>', en: 'All of Paris came to watch.',
      cam: { from: [-22, 12, 24], to: [-16, 10, 18], look: [0, 3, 0], fov: 50 },
      build: ({ K, scene }) => { const s = tuileries(K, scene, { n: 140 }); return { update: (t) => s.cr.animate(t, 2) }; } },
    { dur: 3.0, year: '1783', place: 'Au-dessus de Paris', amb: 'wind', sfx: [[0.2, 'cheer']],
      fr: 'Tu décolles. La foule devient <g>minuscule.</g>', en: 'You lift off. The crowd turns tiny.',
      fov: 62,
      build: ({ K, scene, camera }) => { const s = tuileries(K, scene, { n: 140 }); s.b.visible = false;
        const basket = K.group(K.box(1.6, 0.1, 1.6, 0x9b6b3c, 0, 0, 0), K.box(1.6, 0.5, 0.08, 0x9b6b3c, 0, 0.25, -0.8), K.box(0.08, 0.5, 1.6, 0x9b6b3c, -0.8, 0.25, 0), K.box(0.1, 0.12, 1.6, 0x7a4f2a, 0.8, 0.06, 0)); scene.add(basket);
        const cam = { y: 0 };
        return { update: (t, p) => { const y = 2.2 + Math.pow(p, 1.5) * 38; basket.position.y = y - 1.0; s.cr.animate(t, 2);
          camera.position.set(0.95 + Math.sin(t * 2) * 0.03, y + 0.2, 0.95); camera.lookAt(4.5, y - 9, 5.5); } }; } },
    { dur: 3.0, year: '1783', place: 'Nesles-la-Vallée · 2 h plus tard', amb: 'wind',
      fr: 'Deux heures plus tard, <g>un champ.</g>', en: 'Two hours later: a field.',
      cam: { from: [10, 2.0, 12], to: [7, 1.8, 9], look: [0, 3.5, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xd8d3c4, fogColor: 0xd8d3c4, near: 25, far: 80, hemi: 1.3, sun: 2.0, sunPos: [-10, 8, 12], shadowSize: 16, sunColor: 0xffc98a });
        scene.add(K.ground(0x9aa36e));
        for (let i = -40; i < 40; i += 6) scene.add(K.box(0.15, 0.02, 80, 0x7e8a58, i, 0.01, 0));
        for (let i = 0; i < 8; i++) { const t = K.tree(3.5, 0x6e8a4a, i); K.at(t, -20 + i * 6, 0, -20 - (i % 3) * 3); scene.add(t); }
        const b = K.balloon(0xe0b03c, 0xa8342c); scene.add(b);
        const farmers = K.crowd(6, { area: [8, 13, -7, -1], face: -1.6, seed: 3, coats: [0x7a6a4a, 0x5a4a3a, 0x8a7a5a], hats: ['none', 'bonnet'] }); scene.add(farmers);
        return { update: (t, p) => { b.position.y = Math.max(0, 3 * (1 - p * 1.4)); farmers.children.forEach((f, i) => f.pose({ walk: t * 8 + i, stride: 0.4 })); farmers.position.x = -p * 2; } }; } },
    { dur: 3.0, year: '1783', place: 'Le même soir · seul', amb: 'wind',
      fr: 'Charles repart <g>seul</g>, bien plus haut.', en: 'Charles goes back up alone, much higher.',
      cam: { from: [-6, -3, 10], to: [-5, -1, 8], look: [0, 4, 0], fov: 50, shake: 0.03 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xe7b98a, fogColor: 0xe7b98a, near: 20, far: 70, hemi: 1.2, sun: 2.4, sunPos: [-20, 4, 10], shadowSize: 10, sunColor: 0xffb070 });
        const b = K.balloon(0xe0b03c, 0xa8342c); scene.add(b);
        const ch = K.person({ coat: 0x2f3b4f, hat: 'none', mustache: false }); K.at(ch, 0, 0.75, 0, 0.6, 0.9); scene.add(ch);
        const clouds = new (b.constructor)(); for (let i = 0; i < 14; i++) { const c = K.sphere(2 + (i % 3), 0xfaf3ea, -25 + i * 4, -6 - (i % 4) * 2, -10 + (i % 5) * 4, 0); c.castShadow = false; clouds.add(c); } scene.add(clouds);
        return { update: (t, p) => { b.position.y = p * 3; ch.position.y = 0.75 + p * 3; clouds.position.y = -p * 4; ch.pose({ armR: -2.6, armL: -0.3 }); } }; } },
    { dur: 3.2, year: '1783', place: 'Le même soir · seul', amb: 'wind',
      speaker: 'JACQUES CHARLES', fr: '« Plus <g>jamais.</g> »', en: '“Never again.”',
      cam: { from: [3.6, 2.4, 4.6], to: [3.0, 2.3, 3.8], look: [0, 1.7, 0], fov: 45, shake: 0.03 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xd9a67e, fogColor: 0xd9a67e, near: 10, far: 50, hemi: 1.2, sun: 2.2, sunPos: [-20, 4, 10], shadowSize: 6, sunColor: 0xffb070 });
        const b = K.balloon(0xe0b03c, 0xa8342c); scene.add(b);
        const ch = K.person({ coat: 0x2f3b4f, hat: 'none', mustache: false }); K.at(ch, 0, 0.75, 0, 0.6, 0.9); scene.add(ch);
        return { update: (t) => ch.pose({ armL: -2.4, armR: -2.4, armLz: 0.3, armRz: 0.3, nod: 0.25 }) }; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu serais <i>monté</i> ?' },
};
