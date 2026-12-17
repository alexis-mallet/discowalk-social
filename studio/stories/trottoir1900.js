// Le trottoir roulant de l'Exposition universelle de 1900.
// Sources : Wikipédia « Trottoir roulant » / « Exposition universelle de 1900 » (plateforme surélevée à deux vitesses, boucle entre le Champ-de-Mars et les Invalides, démontée après l'Exposition).
import * as S from './_spec.js';
function expo(K, scene, o = {}) {
  S.golden(K, scene, o); scene.add(K.ground(0xb3a894));
  const r = K.rng(31); for (let z = -40; z < 40; z += 9) for (const s of [-1, 1]) { const b = K.group(K.box(8, 8 + r() * 5, 7, [0xf1e6d0, 0xe9dfca, 0xd8cbb2][Math.floor(r() * 3)], 0, 5, 0)); b.add(K.sphere(2.2, 0xb08a3e, 0, 11 + r() * 3, 0, 1, { metal: 0.4, rough: 0.4 })); K.at(b, s * 11, 0, z); scene.add(b); }
  const w = S.walkway(K, 90); scene.add(w);
  const riders = K.crowd(o.n ?? 26, { area: [-2.2, 1.8, -40, 40], face: 0, spread: 0.3, seed: 7, female: 0.45 }); riders.position.y = 6.37; scene.add(riders);
  return { w, riders, update: (t) => { w.userData.marks.forEach(m => { m.position.z = ((m.position.z + 45 + m.userData.v * 0.05) % 90) - 45; }); riders.children.forEach(p => { const v = p.position.x > 0 ? 2 : 1; p.position.z = ((p.position.z + 45 + v * 0.05) % 90) - 45; }); } };
}
export default {
  id: 'trottoir1900', look: 'cine',
  pin: { t: 'Champ-de-Mars', s: 'Exposition universelle' },
  hook: 'En 1900, Paris avait déjà <g>un trottoir qui roule.</g>',
  shots: [
    { dur: 3.2, year: '1900', place: 'Exposition universelle', amb: 'crowd',
      cam: { from: [4, 7.6, 18], to: [3, 7.6, 12], look: [0, 7, -10], fov: 55 },
      build: ({ K, scene }) => expo(K, scene) },
    { dur: 3.2, year: '1900', place: 'Exposition universelle', amb: 'crowd',
      fr: 'Pas un tapis de gare : <g>une rue entière</g> qui avance.', en: 'Not an airport belt: an entire street that moves.',
      cam: { from: [18, 10, 20], to: [14, 9, 14], look: [0, 6, 0], fov: 50 },
      build: ({ K, scene }) => expo(K, scene) },
    { dur: 3.3, year: '1900', place: 'Champ-de-Mars', amb: 'crowd',
      fr: 'Perché à <g>plusieurs mètres</g> au-dessus des allées.', en: 'Raised several metres above the walkways.',
      cam: { from: [9, 0.8, 6], to: [7, 0.8, 4], look: [0, 6, -2], fov: 55 },
      build: ({ K, scene }) => { const s = expo(K, scene); const cr = K.crowd(16, { area: [-6, 6, -8, 8], face: 0, spread: 6, seed: 3 }); scene.add(cr); return { update: (t) => { s.update(t); cr.children.forEach(p => p.pose({ nod: -0.4 })); } }; } },
    { dur: 3.3, year: '1900', place: 'Exposition universelle', amb: 'crowd', sfx: [[0.5, 'whoosh']],
      fr: 'Deux voies : une <g>lente</g>, une <g>rapide.</g>', en: 'Two lanes: one slow, one fast.',
      cam: { from: [0, 9, 6], to: [0, 9, 4], look: [0, 6.3, -6], fov: 50 },
      build: ({ K, scene }) => expo(K, scene) },
    { dur: 3.2, year: '1900', place: 'Exposition universelle', amb: 'crowd',
      speaker: 'UNE VISITEUSE', fr: '« Je marche… et <g>j’avance deux fois plus vite !</g> »', en: '“I’m walking… and going twice as fast!”',
      cam: { from: [1.6, 8.0, 3], to: [1.6, 8.0, 3], look: [1.0, 7.6, 0], fov: 44 },
      build: ({ K, scene }) => { const s = expo(K, scene, { n: 6 }); const v = K.person({ female: true, dress: true, coat: 0x7a3b30 }); K.at(v, 1.0, 6.37, 0, Math.PI); scene.add(v); return { update: (t) => { s.update(t); v.pose({ walk: t * 6, stride: 0.25, armRz: 0.6 }); } }; } },
    { dur: 3.2, year: '1900', place: 'Exposition universelle', amb: 'crowd',
      fr: 'Les visiteurs <g>s’y bousculent.</g>', en: 'Visitors crowd onto it.',
      cam: { from: [-14, 14, 26], to: [-10, 12, 20], look: [0, 6, -4], fov: 50 },
      build: ({ K, scene }) => expo(K, scene, { n: 60 }) },
    { dur: 3.0, year: '1900', place: 'Champ-de-Mars', amb: 'wind', sfx: [[0.4, 'thud'], [1.2, 'thud']],
      fr: 'Puis l’Expo ferme. <g>On le démonte.</g>', en: 'Then the fair closes. It is dismantled.',
      cam: { from: [18, 10, 20], to: [15, 9, 16], look: [0, 6, 0], fov: 50 },
      build: ({ K, scene }) => { const s = expo(K, scene, { n: 0, bg: 0xb8b4a8 }); return { update: (t, p) => { s.w.children.forEach((c, i) => { if (K.seg(p, 0.1, 0.9) * s.w.children.length > i) c.visible = false; }); } }; } },
    { dur: 3.3, year: '2026', place: 'Paris', amb: 'street',
      fr: 'Un siècle plus tard, on fait <g>moins bien</g> dans le métro.', en: 'A century later, the metro does less.',
      cam: { from: [0, 1.6, 10], to: [0, 1.6, 6], look: [0, 1.2, -10], fov: 55 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x2a2a2a, fogColor: 0x2a2a2a, near: 8, far: 34, hemi: 1.0, sun: 0.6 }); scene.add(K.box(8, 0.1, 60, 0x8a8a86, 0, -0.05, 0)); scene.add(K.box(8, 0.1, 60, 0xd8d0c0, 0, 3.4, 0)); const belt = K.box(1.4, 0.15, 50, 0x3a3a3a, 1.2, 0.08, 0); scene.add(belt); for (let z = -24; z <= 24; z += 6) K.pointLight(scene, 0xf0f0ff, 3, 0, 3.0, z, 9); const p = K.person({ coat: 0x2a2a2a, hat: 'none' }); K.at(p, 1.2, 0.15, 0, Math.PI); scene.add(p); return { update: (t) => { p.position.z -= 0.02; } }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu l’aurais pris <i>côté rapide</i> ?', send: 'Envoie-le à quelqu’un qui marche <b>sur les tapis roulants</b>.' },
};
