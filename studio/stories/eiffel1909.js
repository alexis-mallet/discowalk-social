// La tour Eiffel devait être démontée en 1909.
// Sources : Wikipédia « Tour Eiffel » (concession de 20 ans, protestation des artistes de 1887, expériences scientifiques et radio militaire de Ferrié à partir de 1903, concession prolongée en 1910).
import * as S from './_spec.js';
function champ(K, scene, o = {}) {
  S.golden(K, scene, o); scene.add(K.ground(0x8ea067));
  const t = S.eiffel(K, 34, o.color ?? 0x7a5a3a); scene.add(t);
  for (const s of [-1, 1]) for (let z = -30; z < 30; z += 7) { const b = K.building(6, 11, 6, 0xd8cbb2, { roofColor: 0x5d6570 }); K.at(b, s * 30, 0, z, -s * Math.PI / 2); scene.add(b); }
  return { t };
}
export default {
  id: 'eiffel1909', look: 'cine',
  pin: { t: 'Champ-de-Mars', s: 'Paris 7e' },
  cover: { tag: 'HISTOIRE VRAIE', title: 'Condamnée<br>à 20 ans', color: '#b23a2c' },
  hook: 'La tour Eiffel devait être <g>démontée en 1909.</g>',
  shots: [
    { dur: 3.3, year: '1889', place: 'Champ-de-Mars', amb: 'crowd',
      cam: { from: [22, 3, 34], to: [16, 5, 26], look: [0, 18, 0], fov: 52 },
      build: ({ K, scene }) => champ(K, scene) },
    { dur: 3.2, year: '1889', place: 'Champ-de-Mars', amb: 'crowd', sfx: [[0.4, 'stamp']],
      fr: 'Elle n’a un permis que <g>pour 20 ans.</g>', en: 'Her permit only lasts 20 years.',
      cam: { from: [0, 1.5, 3], to: [0, 1.5, 2.4], look: [0, 1.3, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x3b2417, fogColor: 0x3b2417, near: 6, far: 20 }); scene.add(K.ground(0x6e4527)); scene.add(K.table(2, 1));  const st = K.plane(1.6, 0.56, K.stampTex('20 ANS'), 0, 1.5, 0.2, { transparent: true }); scene.add(st);
        return { update: (t, p) => { st.visible = p > 0.25; st.scale.setScalar(1.6 - 0.6 * K.ease(K.seg(p, 0.25, 0.4))); } }; } },
    { dur: 3.3, year: '1887', place: 'Paris', amb: 'crowd',
      speaker: 'DES ARTISTES', fr: '« Une <g>gigantesque cheminée</g> d’usine ! »', en: '“A gigantic factory chimney!”',
      cam: { from: [1.2, 1.7, 3.2], to: [0.9, 1.7, 2.5], look: [0, 1.6, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x5a4636, fogColor: 0x5a4636, near: 6, far: 20 }); scene.add(K.ground(0x6e4527)); const cr = K.crowd(5, { area: [-1.2, 1.2, -1, 0], face: 0, spread: 0.6, seed: 12, hats: ['top', 'bowler'] }); scene.add(cr); return { update: (t) => cr.children.forEach(p => p.pose({ armR: -1.6 + Math.sin(t * 5 + p.userData.phase) * 0.4, armRz: 0.2 })) }; } },
    { dur: 3.3, year: '1903', place: 'Sommet de la tour', amb: 'wind', sfx: [[0.3, 'tick'], [0.7, 'tick'], [1.1, 'tick']],
      fr: 'Gustave Eiffel trouve la parade : <g>la radio.</g>', en: 'Gustave Eiffel finds the answer: radio.',
      cam: { from: [10, 30, 16], to: [8, 31, 12], look: [0, 32, 0], fov: 46 },
      build: ({ K, THREE, scene }) => { champ(K, scene, { bg: 0x4a5a78, fog: 0x4a5a78, sun: 1.6 }); const rings = []; for (let i = 0; i < 4; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 40), new THREE.MeshBasicMaterial({ color: 0xf0c05a, transparent: true })); r.rotation.x = Math.PI / 2; r.position.y = 33.5; rings.push(r); scene.add(r); }
        return { update: (t) => rings.forEach((r, i) => { const k = ((t * 0.6 + i / 4) % 1); r.scale.setScalar(1 + k * 14); r.material.opacity = 1 - k; }) }; } },
    { dur: 3.2, year: '1910', place: 'Champ-de-Mars', amb: 'crowd', sfx: [[0.5, 'stamp']],
      fr: 'Trop utile à l’armée : <g>elle est sauvée.</g>', en: 'Too useful to the army: she is saved.',
      cam: { from: [-20, 4, 30], to: [-15, 6, 23], look: [0, 16, 0], fov: 52 },
      build: ({ K, scene }) => { const s = champ(K, scene); const st = K.plane(14, 5, K.stampTex('SAUVÉE', '#2f6b45'), 0, 14, 8, { transparent: true }); scene.add(st); return { update: (t, p) => { st.visible = p > 0.3; st.scale.setScalar(1.5 - 0.5 * K.ease(K.seg(p, 0.3, 0.45))); } }; } },
    { dur: 3.3, year: '2026', place: 'Champ-de-Mars', amb: 'crowd',
      fr: 'Aujourd’hui, impossible d’imaginer <g>Paris sans elle.</g>', en: 'Today, Paris without her is unthinkable.',
      cam: { from: [30, 4, 40], to: [22, 8, 30], look: [0, 20, 0], fov: 52 },
      build: ({ K, scene }) => { champ(K, scene, { bg: 0xf0a878, sunPos: [-30, 6, -10], sun: 2.6 }); return {}; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu l’aurais <i>démontée</i> ?', send: 'Envoie-le à quelqu’un qui n’est <b>jamais monté</b>.' },
};
