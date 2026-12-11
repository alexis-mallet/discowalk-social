// Format « Ça a commencé à Paris » : le premier feu de signalisation de France (1923, boulevards Saint-Denis / Sébastopol).
// Sources : Wikipédia « Feu de circulation » (France : premier feu à Paris en 1923, carrefour Saint-Denis / Sébastopol, feu rouge unique commandé par un agent).
import * as D from './_dec.js';
function traffic(K, scene, n = 8) {
  const items = []; const r = K.rng(9);
  for (let i = 0; i < n; i++) { const kind = i % 3; let o;
    if (kind === 0) { o = D.car(K, [0x2a2a2a, 0x5a3a22, 0x2c3a55][i % 3]); o.scale.setScalar(0.85); }
    else if (kind === 1) { const c = K.carriage(0x3a2a1a); const h = K.horse(); h.position.z = 2.2; o = K.group(c, h); o.userData.h = h; }
    else { o = K.person({ coat: 0x5a4636, hat: 'bowler' }); }
    const axis = i % 2; o.userData.axis = axis; o.userData.v = 0.06 + r() * 0.05;
    if (axis) { o.position.set(-30 + r() * 60, 0, (r() - 0.5) * 6); o.rotation.y = Math.PI / 2; } else { o.position.set((r() - 0.5) * 6, 0, -30 + r() * 60); }
    items.push(o); scene.add(o); }
  return { items, move: (t, stop = 0) => items.forEach(o => { const v = o.userData.v * (1 - stop * (o.userData.axis ? 1 : 0)); if (o.userData.axis) o.position.x += v; else o.position.z += v; o.userData.h?.trot(t); o.pose?.({ walk: t * 6, stride: 0.3 }); }) };
}
export default {
  id: 'feu1923',
  pin: { t: 'Strasbourg-Saint-Denis', s: 'Paris 10e' },
  cover: { tag: 'PREMIÈRE EN FRANCE', title: 'Le premier<br>feu rouge', color: '#2f6b45' },
  hook: 'Le premier feu de France ? <g>Une seule couleur.</g>',
  shots: [
    { dur: 3.2, year: '2026', place: 'Boulevard de Sébastopol', amb: 'street',
      cam: { from: [6, 2.0, 12], to: [5, 2.2, 9], look: [-1, 3.5, 0], fov: 50 },
      build: ({ K, scene }) => { const s = D.crossroads(K, scene, { road: 0x55575a }); s.lamp.material.emissiveIntensity = 1.4; const tr = traffic(K, scene, 6); return { update: (t) => tr.move(t) }; } },
    { dur: 3.3, year: '1923', place: 'Saint-Denis / Sébastopol', amb: 'street',
      fr: '1923, carrefour <g>Saint-Denis / Sébastopol.</g>', en: '1923, the Saint-Denis / Sébastopol crossroads.',
      cam: { from: [0, 22, 18], to: [0, 18, 14], look: [0, 0, 0], fov: 50 },
      build: ({ K, scene }) => { const s = D.crossroads(K, scene); s.tower.visible = false; const tr = traffic(K, scene, 12); return { update: (t) => tr.move(t) }; } },
    { dur: 3.2, year: '1923', place: 'Saint-Denis / Sébastopol', amb: 'crowd', sfx: [[0.3, 'knock'], [1.4, 'gasp']],
      fr: 'Autos, chevaux, piétons : <g>le chaos.</g>', en: 'Cars, horses, pedestrians: chaos.',
      cam: { from: [4, 1.6, 6], to: [3, 1.6, 4.5], look: [0, 1.2, 0], fov: 50, shake: 0.04 },
      build: ({ K, scene }) => { const s = D.crossroads(K, scene); s.tower.visible = false; const tr = traffic(K, scene, 14); return { update: (t) => tr.move(t) }; } },
    { dur: 3.2, year: '1923', place: 'Saint-Denis / Sébastopol', amb: 'street', sfx: [[0.8, 'stamp']],
      fr: 'On installe un feu… <g>rouge, et c’est tout.</g>', en: 'A light is installed… red, and that is it.',
      cam: { from: [3, 3.6, 9], to: [2.4, 3.9, 7.5], look: [-1, 4.4, 1], fov: 44 },
      build: ({ K, scene }) => { const s = D.crossroads(K, scene); return { update: (t, p) => { s.lamp.material.emissiveIntensity = p > 0.3 ? 1.6 : 0; } }; } },
    { dur: 3.2, year: '1923', place: 'Saint-Denis / Sébastopol', amb: 'street',
      fr: 'Un agent le commande <g>à la main.</g>', en: 'A policeman switches it by hand.',
      cam: { from: [3.2, 2.0, 6.5], to: [2.6, 2.0, 5.2], look: [-1, 1.4, 1], fov: 44 },
      build: ({ K, scene }) => { const s = D.crossroads(K, scene); const ag = K.person({ coat: 0x2c3a55, pants: 0x2c3a55, hat: 'kepi', hatColor: 0x2c3a55 }); K.at(ag, -0.4, 0, 1.4, -Math.PI / 2); scene.add(ag); const lever = K.box(0.06, 0.6, 0.06, 0x2a2a2a, -0.86, 1.2, 1.0); scene.add(lever);
        return { update: (t, p) => { const on = p > 0.4; lever.rotation.z = on ? 0.6 : 0; ag.pose({ armR: -0.8, armRz: on ? 0.6 : 0.2 }); s.lamp.material.emissiveIntensity = on ? 1.6 : 0; } }; } },
    { dur: 3.2, year: '1923', place: 'Saint-Denis / Sébastopol', amb: 'street',
      fr: 'Les Parisiens <g>s’arrêtent</g>… en théorie.', en: 'Parisians stop… in theory.',
      cam: { from: [0, 22, 18], to: [0, 18, 14], look: [0, 0, 0], fov: 50 },
      build: ({ K, scene }) => { const s = D.crossroads(K, scene); s.lamp.material.emissiveIntensity = 1.6; const tr = traffic(K, scene, 12); return { update: (t, p) => tr.move(t, p > 0.2 && p < 0.7 ? 1 : 0) }; } },
    { dur: 3.3, year: '2026', place: 'Paris', amb: 'street',
      fr: 'Aujourd’hui, il y en a <g>à presque tous les carrefours.</g>', en: 'Today, they are at almost every crossroads.',
      cam: { from: [0, 12, 24], to: [0, 9, 18], look: [0, 1, -6], fov: 52 },
      build: ({ K, scene }) => { const s = D.modernStreet(K, scene, { seed: 8 }); for (const z of [-12, 0, 12]) { const t = K.group(K.cyl(0.08, 0.08, 3.2, 0x2a2a2a, 0, 1.6, 0, 6), K.box(0.35, 0.9, 0.3, 0x2a2a2a, 0, 3.4, 0), K.sphere(0.1, 0x2aff6a, 0, 3.2, 0.16, 1, { emissive: 0x2aff6a, ei: 1.4 })); K.at(t, -6.6, 0, z); scene.add(t); } return { update: s.update }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu passes <i>au rouge</i>, toi ?', send: 'Envoie-le à quelqu’un qui grille <b>tous les feux</b>.' },
};
