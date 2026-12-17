// La statue de la Liberté construite à Paris.
// Sources : Wikipédia « Statue de la Liberté » (tête exposée à l'Exposition universelle de 1878, assemblage dans les ateliers Gaget-Gauthier rue de Chazelles, structure de Gustave Eiffel, achevée en 1884, démontée en 1885 et envoyée à New York ; réplique de l'île aux Cygnes, 1889).
import * as S from './_spec.js';
function chazelles(K, scene, o = {}) {
  S.golden(K, scene, o); scene.add(K.ground(0x9a8f80));
  K.parisStreet(scene, { len: 70, w: 9, seed: 21 });
  return {};
}
export default {
  id: 'liberte', look: 'cine',
  pin: { icon: '17', t: 'Rue de Chazelles', s: 'Paris 17e' },
  hook: 'La statue de la Liberté a d’abord dominé… <g>le 17e arrondissement.</g>',
  shots: [
    { dur: 3.3, year: '1884', place: 'Rue de Chazelles', amb: 'street',
      cam: { from: [0, 1.7, 26], to: [0, 2.2, 20], look: [0, 12, -6], fov: 55 },
      build: ({ K, scene }) => { chazelles(K, scene); const l = S.liberty(K, 0x8f6a48); l.scale.setScalar(2.4); l.position.z = -8; scene.add(l); return {}; } },
    { dur: 3.2, year: '1878', place: 'Exposition universelle', amb: 'crowd',
      fr: 'En 1878, sa tête est exposée <g>au Champ-de-Mars.</g>', en: 'In 1878, her head is displayed on the Champ-de-Mars.',
      cam: { from: [14, 4, 24], to: [11, 4, 19], look: [0, 3, 0], fov: 48 },
      build: ({ K, scene }) => { S.golden(K, scene); scene.add(K.ground(0x8ea067)); const l = S.liberty(K, 0x8f6a48); l.scale.setScalar(4); l.position.y = -44; scene.add(l); const cr = K.crowd(24, { area: [-8, 8, 4, 10], face: Math.PI, spread: 2, seed: 6 }); scene.add(cr); return { update: (t) => cr.animate(t) }; } },
    { dur: 3.2, year: '1878', place: 'Exposition universelle', amb: 'crowd',
      fr: 'Les visiteurs <g>font la queue</g> pour la voir.', en: 'Visitors queue up to see it.',
      cam: { from: [3, 2.2, 9], to: [2.4, 2.4, 7], look: [0, 3.2, 0], fov: 46 },
      build: ({ K, scene }) => { S.golden(K, scene); scene.add(K.ground(0x8ea067)); const l = S.liberty(K, 0x8f6a48); l.scale.setScalar(4); l.position.y = -44; scene.add(l); const q = K.crowd(8, { area: [-0.5, 0.5, 2, 7], face: Math.PI, spread: 0.2, seed: 8 }); scene.add(q); return { update: (t, p) => q.children.forEach((x, i) => { x.pose({ walk: t * 5 + i, stride: 0.25 }); x.position.z -= 0.02; }) }; } },
    { dur: 3.3, year: '1883', place: 'Rue de Chazelles', amb: 'street', sfx: [[0.3, 'thud'], [1.0, 'thud']],
      fr: 'Puis elle grandit, pièce par pièce, <g>dans une cour du 17e.</g>', en: 'Then she grows, piece by piece, in a 17th-arrondissement yard.',
      cam: { from: [16, 10, 18], to: [13, 12, 14], look: [0, 12, -8], fov: 50 },
      build: ({ K, scene }) => { chazelles(K, scene); const l = S.liberty(K, 0x8f6a48); l.scale.setScalar(2.4); l.position.z = -8; scene.add(l); const sc = S.scaffold(K, 12, 34, 12); sc.position.z = -8; scene.add(sc); return { update: (t, p) => { l.scale.y = Math.max(0.01, 2.4 * K.ease(K.seg(p, 0, 0.9))); } }; } },
    { dur: 3.2, year: '1883', place: 'Ateliers Gaget-Gauthier', amb: 'room',
      fr: 'À l’intérieur : une charpente de <g>Gustave Eiffel.</g>', en: 'Inside: a frame by Gustave Eiffel.',
      cam: { from: [0, 4, 8], to: [0, 8, 6], look: [0, 16, 0], fov: 55 },
      build: ({ K, scene }) => { S.golden(K, scene, { bg: 0x3b2417, fog: 0x3b2417, near: 10, far: 50 }); scene.add(K.ground(0x6e4527)); const e = S.eiffel(K, 30, 0x8a6a4a); e.scale.set(0.35, 1, 0.35); scene.add(e); return { update: (t, p) => { e.rotation.y = p * 0.6; } }; } },
    { dur: 3.3, year: '1884', place: 'Rue de Chazelles', amb: 'crowd',
      fr: 'Elle dépasse les toits. <g>Tout Paris vient la voir.</g>', en: 'She towers over the roofs. All Paris comes to see.',
      cam: { from: [3, 1.6, 10], to: [2.6, 1.6, 8], look: [0, 14, -8], fov: 58 },
      build: ({ K, scene }) => { chazelles(K, scene); const l = S.liberty(K, 0x8f6a48); l.scale.setScalar(2.4); l.position.z = -8; scene.add(l); const cr = K.crowd(20, { area: [-3.5, 3.5, 0, 8], face: Math.PI, spread: 1, seed: 9 }); scene.add(cr); return { update: (t) => cr.children.forEach(p => p.pose({ nod: -0.45, armR: Math.max(0, Math.sin(t * 2 + p.userData.phase)) * -2 })) }; } },
    { dur: 3.2, year: '1885', place: 'Rouen', amb: 'wind',
      fr: 'En 1885, on la démonte… et elle <g>part en bateau.</g>', en: 'In 1885, she is taken apart… and shipped away.',
      cam: { from: [-14, 5, 16], to: [-10, 5, 12], look: [0, 2, 0], fov: 50 },
      build: ({ K, scene }) => { S.golden(K, scene, { bg: 0xa8b8c4 }); const w = K.water(200, 200, 0x4a6a80); scene.add(w); const ship = K.group(K.box(5, 2.2, 18, 0x2a2a2a, 0, 0.6, 0), K.box(4, 1.6, 6, 0xf3efe7, 0, 2.4, -3), K.cyl(0.4, 0.4, 4, 0xb23a2c, 0, 4.5, -3, 8)); for (let i = 0; i < 8; i++) ship.add(K.box(1.2, 0.9, 1.2, 0x8a5d3b, -1.2 + (i % 3) * 1.2, 2.1, 2 + Math.floor(i / 3) * 1.3)); scene.add(ship); return { update: (t) => { ship.position.z = -t * 1.4; ship.rotation.z = Math.sin(t * 1.4) * 0.03; } }; } },
    { dur: 3.3, year: '2026', place: 'Île aux Cygnes', amb: 'street',
      fr: 'Paris en garde une petite sœur, <g>sur la Seine.</g>', en: 'Paris keeps a little sister, on the Seine.',
      cam: { from: [10, 3, 14], to: [8, 3.4, 11], look: [0, 5, 0], fov: 48 },
      build: ({ K, scene }) => { S.golden(K, scene, { bg: 0xf0b890, sun: 2.4, sunPos: [-30, 8, -10] }); const w = K.water(200, 200, 0x5a7a90); scene.add(w); scene.add(K.box(4, 1, 30, 0x8ea067, 0, 0.3, 0)); const l = S.liberty(K, 0x5a8a78); l.scale.setScalar(0.6); l.position.y = 0.8; scene.add(l); const e = S.eiffel(K, 40); K.at(e, -30, 0, -40); scene.add(e); return {}; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu savais qu’elle était <i>née ici</i> ?', send: 'Envoie-le à quelqu’un qui part <b>à New York</b>.' },
};
