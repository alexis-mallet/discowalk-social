// Format « Le secret sous tes yeux » : le mètre étalon du 36 rue de Vaugirard.
// Sources : Wikipédia « Mètre étalon » / « Mètres étalons de Paris » (16 posés en 1796-1797, 2 subsistent, seul celui de la rue de Vaugirard est à son emplacement d'origine).
import * as D from './_dec.js';
export default {
  id: 'metre',
  pin: { icon: '36', t: 'Rue de Vaugirard', s: 'Paris 6e · face au Sénat' },
  cover: { tag: 'SECRET', title: 'Le mètre<br>dans le mur', color: '#b23a2c' },
  hook: 'Tu es passé devant <g>cent fois</g> sans le voir.',
  shots: [
    { dur: 3.2, year: '2026', place: 'Rue de Vaugirard', amb: 'street',
      cam: { from: [4, 1.6, 7], to: [3, 1.6, 5.5], look: [0.6, 1.6, 0], fov: 50 },
      build: ({ K, scene }) => { const s = D.metreWall(K, scene); const cr = K.crowd(6, { area: [-8, 8, 1, 2.4], face: Math.PI / 2, spread: 0.2, seed: 4, coats: D.MODERN_COATS, hats: ['none'] }); scene.add(cr);
        return { update: (t) => cr.children.forEach((p, i) => { p.pose({ walk: t * 6 + i, stride: 0.3 }); p.position.x += 0.03; }) }; } },
    { dur: 3.0, year: '1791', place: 'Paris', amb: 'room', sfx: [[0.4, 'stamp']],
      fr: 'En 1791, la France invente <g>le mètre.</g>', en: 'In 1791, France invents the metre.',
      cam: { from: [0, 1.3, 3.2], to: [0, 1.3, 2.6], look: [0, 1.1, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x3b2417, fogColor: 0x3b2417, near: 6, far: 20, hemi: 1.2, sun: 1.6, sunPos: [-2, 6, 4], shadowSize: 6 }); scene.add(K.room({}) ?? K.ground(0x6e4527)); const tb = K.table(2, 1); scene.add(tb);
        const r = K.box(1.0, 0.03, 0.08, 0xe2b04a, 0, 0.82, 0.1, { metal: 0.6, rough: 0.3 }); scene.add(r); const st = K.plane(1.4, 0.5, K.stampTex('1 MÈTRE'), 0, 1.5, 0.2, { transparent: true }); scene.add(st);
        return { update: (t, p) => { st.scale.setScalar(Math.max(0.01, 1.6 - 0.6 * K.ease(K.seg(p, 0.1, 0.3)))); st.visible = p > 0.1; } }; } },
    { dur: 3.2, year: '1795', place: 'Les Halles', amb: 'crowd',
      fr: 'Problème : <g>personne</g> ne sait ce que c’est.', en: 'Problem: nobody knows what it is.',
      cam: { from: [0, 1.7, 5], to: [0, 1.7, 4], look: [0, 1.3, 0], fov: 48 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0xd9d2c0, fogColor: 0xd9d2c0, near: 12, far: 40 }); scene.add(K.ground(0xb3a894)); const cr = K.crowd(9, { area: [-2.5, 2.5, -1.5, 1], face: 0, spread: 1.5, seed: 31 }); scene.add(cr);
        return { update: (t) => cr.children.forEach((p) => p.pose({ armLz: 0.9 + Math.sin(t * 3 + p.userData.phase) * 0.4, armRz: 0.9 + Math.cos(t * 3 + p.userData.phase) * 0.4, look: Math.sin(t * 2 + p.userData.phase) * 0.5 })) }; } },
    { dur: 3.3, year: '1796', place: 'Paris', amb: 'street', sfx: [[0.4, 'stamp'], [0.9, 'stamp'], [1.4, 'stamp']],
      fr: 'Alors on en pose <g>16</g> dans les rues.', en: 'So 16 of them are set into the streets.',
      cam: { from: [0, 20, 24], to: [0, 17, 20], look: [0, 0, 0], fov: 50 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0xd9c4a0, fogColor: 0xd9c4a0, near: 30, far: 90, shadowSize: 30 }); scene.add(K.ground(0xd9c4a0)); const w = K.water(60, 4, 0x7b98a6); w.rotation.y = 0.3; scene.add(w);
        const r = K.rng(3); const pins = []; for (let i = 0; i < 16; i++) { const p = K.group(K.cyl(0.05, 0.05, 1.4, 0x3b2417, 0, 0.7, 0, 6), K.sphere(0.45, 0xe2b04a, 0, 1.6, 0, 1, { emissive: 0xe2b04a, ei: 0.3 })); p.position.set((r() - 0.5) * 26, 0, (r() - 0.5) * 22); pins.push(p); scene.add(p); }
        for (let i = 0; i < 40; i++) { const b = K.box(1.6, 0.8 + r(), 1.6, 0xcfc0a4, (r() - 0.5) * 34, 0.4, (r() - 0.5) * 30); scene.add(b); }
        return { update: (t, p) => pins.forEach((x, i) => { const k = K.ease(K.seg(p, i * 0.04, i * 0.04 + 0.15)); x.scale.setScalar(Math.max(0.01, k)); x.position.y = (1 - k) * 4; }) }; } },
    { dur: 3.2, year: '1797', place: 'Rue de Vaugirard', amb: 'street',
      fr: 'Chacun vient y <g>mesurer</g> son tissu.', en: 'People come to measure their cloth against it.',
      cam: { from: [2.4, 1.4, 3.2], to: [2.0, 1.4, 2.6], look: [0.6, 1.4, 0], fov: 46 },
      build: ({ K, scene }) => { D.metreWall(K, scene); const w = K.person({ female: true, dress: true, coat: 0x7a3b30 }); K.at(w, 0.6, 0, 0.8, Math.PI); scene.add(w); const cloth = K.box(1.3, 0.25, 0.02, 0x3f5f8f, 0.6, 1.5, 0.35); scene.add(cloth);
        return { update: (t, p) => { w.pose({ armL: -1.4, armR: -1.4, armLz: 0.3, armRz: 0.3 }); cloth.scale.x = 0.4 + 0.6 * K.ease(K.seg(p, 0.1, 0.6)); } }; } },
    { dur: 3.2, year: '2026', place: 'Paris', amb: 'street', sfx: [[0.5, 'crack']],
      fr: 'Aujourd’hui, il n’en reste <g>que deux.</g>', en: 'Today, only two are left.',
      cam: { from: [0, 20, 24], to: [0, 17, 20], look: [0, 0, 0], fov: 50 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0xd9c4a0, fogColor: 0xd9c4a0, near: 30, far: 90, shadowSize: 30 }); scene.add(K.ground(0xd9c4a0)); const r = K.rng(3); const pins = [];
        for (let i = 0; i < 16; i++) { const p = K.group(K.cyl(0.05, 0.05, 1.4, 0x3b2417, 0, 0.7, 0, 6), K.sphere(0.45, i < 2 ? 0xe2b04a : 0x9a9188, 0, 1.6, 0, 1, i < 2 ? { emissive: 0xe2b04a, ei: 0.5 } : undefined)); p.position.set((r() - 0.5) * 26, 0, (r() - 0.5) * 22); pins.push(p); scene.add(p); }
        for (let i = 0; i < 40; i++) scene.add(K.box(1.6, 0.8 + r(), 1.6, 0xcfc0a4, (r() - 0.5) * 34, 0.4, (r() - 0.5) * 30));
        return { update: (t, p) => pins.forEach((x, i) => { if (i < 2) { x.scale.setScalar(1 + 1.5 * K.ease(K.seg(p, 0.5, 0.8))); return; } const k = K.ease(K.seg(p, 0.1 + i * 0.02, 0.3 + i * 0.02)); x.scale.setScalar(Math.max(0.01, 1 - k)); }) }; } },
    { dur: 3.4, year: '2026', place: '36 rue de Vaugirard', amb: 'street',
      fr: 'Celui-ci est le seul <g>resté à sa place.</g>', en: 'This one is the only one still in its original spot.',
      cam: { from: [0.6, 1.5, 2.6], to: [0.6, 1.5, 1.6], look: [0.6, 1.5, 0], fov: 44 },
      build: ({ K, scene }) => { const s = D.metreWall(K, scene); return { update: (t, p) => { s.glow.material.emissiveIntensity = 0.9 * K.ease(K.seg(p, 0.2, 0.6)); } }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu iras <i>te mesurer</i> ?', send: 'Envoie-le à quelqu’un qui passe devant <b>le Luxembourg</b>.' },
};
