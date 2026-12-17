// Format « Tu passes par… » : les Catacombes (Denfert-Rochereau).
// Sources : Wikipédia « Catacombes de Paris » (ossements d'environ 6 millions de personnes, transferts à partir de 1786, ouverture au public en 1809) ; « Cimetière des Innocents » (fermé en 1780 après l'effondrement d'une cave rue de la Lingerie).
import * as D from './_dec.js';
import * as J from './_jan.js';
function cemetery(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0x8f8a84, fogColor: o.bg ?? 0x8f8a84, near: 10, far: 40, hemi: 1.0, sun: 1.0, sunPos: [-4, 10, 6], shadowSize: 14 });
  scene.add(K.ground(0x6a5d4a));
  const r = K.rng(7); for (let i = 0; i < 60; i++) { const c = K.group(K.box(0.12, 1.0, 0.12, 0x4a4038, 0, 0.5, 0), K.box(0.6, 0.12, 0.12, 0x4a4038, 0, 0.75, 0)); K.at(c, (r() - 0.5) * 16, 0, (r() - 0.5) * 16, r()); c.rotation.z = (r() - 0.5) * 0.4; scene.add(c); }
  for (const s of [-1, 1]) { const b = K.building(16, 10, 5, 0xb9a184); K.at(b, 0, 0, s * 10, s < 0 ? 0 : Math.PI); scene.add(b); }
  return {};
}
export default {
  id: 'catacombes', look: 'cine',
  pin: { t: 'Métro Denfert-Rochereau', s: 'Paris 14e' },
  hook: 'Tu passes par <g>Denfert-Rochereau</g> ? Sous tes pieds : <g>6 millions de morts.</g>',
  shots: [
    { dur: 3.2, year: '2026', place: 'Place Denfert-Rochereau', amb: 'street',
      cam: { from: [4, 1.7, 12], to: [3.2, 1.7, 9], look: [-3.5, 2.2, 0], fov: 52 },
      build: ({ K, scene }) => { const s = D.modernStreet(K, scene, { seed: 11 }); const t = D.metroTotem(K, 'DENFERT-ROCHEREAU'); K.at(t, -7.6, 0, 1, Math.PI / 2); scene.add(t); return { update: s.update }; } },
    { dur: 3.2, year: '1780', place: 'Cimetière des Innocents', amb: 'wind',
      fr: 'Le grand cimetière de Paris <g>déborde.</g>', en: 'Paris’s great cemetery is overflowing.',
      cam: { from: [-6, 6, 12], to: [-4, 5, 9], look: [0, 0.5, 0], fov: 50 },
      build: ({ K, scene }) => { cemetery(K, scene); return {}; } },
    { dur: 3.0, year: '1780', place: 'Rue de la Lingerie', amb: 'wind', sfx: [[0.6, 'crack'], [1.2, 'boom']],
      fr: 'Le mur d’une cave voisine <g>cède.</g>', en: 'The wall of a nearby cellar gives way.',
      cam: { from: [0, 1.5, 5], to: [0, 1.4, 4], look: [0, 1, 0], fov: 48, shake: 0.06 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x2a2420, fogColor: 0x2a2420, near: 4, far: 16, hemi: 0.8, sun: 0.8 }); scene.add(K.ground(0x4a4038)); const bricks = []; for (let y = 0; y < 6; y++) for (let x = -4; x <= 4; x++) { const b = K.box(0.55, 0.3, 0.3, 0x8a7a64, x * 0.6 + (y % 2) * 0.3, 0.15 + y * 0.32, -1); bricks.push(b); scene.add(b); }
        return { update: (t, p) => bricks.forEach((b, i) => { const k = K.seg(p, 0.25 + (i % 7) * 0.02, 0.6 + (i % 5) * 0.03); b.position.z = -1 + k * 2.2; b.position.y = Math.max(0.15, b.position.y - k * 0.05); b.rotation.x = k * (i % 3); }) }; } },
    { dur: 3.3, year: '1786', place: 'La nuit', amb: 'street', sfx: [[0.3, 'bell']],
      subBg: true, fr: 'Alors, la nuit, on déménage <g>les morts.</g>', en: 'So, at night, the dead are moved.',
      cam: { from: [6, 2.2, 10], to: [5, 2.2, 8], look: [0, 1, 0], fov: 50 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x1d2030, fogColor: 0x1d2030, near: 8, far: 34, hemi: 0.5, sun: 0.3 }); K.parisStreet(scene, { len: 60, w: 9, lit: true, seed: 3 });
        const carts = []; for (let i = 0; i < 3; i++) { const c = K.group(K.box(1.4, 0.8, 2.4, 0x1d1d1b, 0, 1.2, 0)); const h = K.horse(0x2a2a2a); h.position.z = 2.2; c.add(h); c.userData.h = h; K.at(c, 0.5, 0, -6 - i * 6); carts.push(c); scene.add(c); }
        const torch = K.sphere(0.12, 0xffb860, 1.6, 2.2, 0, 1, { emissive: 0xff9a30, ei: 2 }); scene.add(torch); K.pointLight(scene, 0xffa040, 4, 1.6, 2.4, 0, 9);
        return { update: (t) => carts.forEach(c => { c.position.z += 0.03; c.userData.h.trot(t); }) }; } },
    { dur: 3.2, year: '1786', place: 'Sous Montrouge', amb: 'cave',
      fr: 'Direction : d’anciennes carrières, <g>sous la ville.</g>', en: 'Destination: old quarries, beneath the city.',
      cam: { from: [0, 1.4, 10], to: [0, 1.4, 6], look: [0, 1.1, -10], fov: 55 },
      build: ({ K, scene }) => { J.ossuary(K, scene); return {}; } },
    { dur: 3.2, year: '1809', place: 'Catacombes', amb: 'cave',
      fr: 'En 1809, elles s’ouvrent <g>aux visiteurs.</g>', en: 'In 1809, they open to visitors.',
      cam: { from: [0.6, 1.6, 7], to: [0.6, 1.6, 5], look: [0, 1.2, -6], fov: 50 },
      build: ({ K, scene }) => { J.ossuary(K, scene, { seed: 5 }); const v = K.person({ coat: 0x2c3a55, hat: 'top' }); K.at(v, -0.4, 0, -3, Math.PI); scene.add(v); const c = K.sphere(0.06, 0xffd890, -0.15, 1.0, -2.8, 1, { emissive: 0xffc860, ei: 2 }); scene.add(c); return { update: (t) => { v.pose({ walk: t * 4, stride: 0.2, armR: -0.8 }); v.position.z -= 0.01; c.position.z -= 0.01; } }; } },
    { dur: 3.4, year: '2026', place: 'Catacombes', amb: 'cave', sfx: [[0.3, 'tick'], [0.9, 'tick'], [1.5, 'tick']],
      fr: 'Environ <g>6 millions</g> de Parisiens reposent ici.', en: 'Around 6 million Parisians rest here.',
      cam: { from: [0, 1.4, 9.5], to: [0, 1.4, 8.5], look: [0, 1.3, 0], fov: 46 },
      build: ({ K, scene }) => { J.ossuary(K, scene, { seed: 9 }); const c = D.counter(K, 'PARISIENS'); K.at(c, 0, 1.4, 2.6); scene.add(c); return { update: (t, p) => { const n = Math.round(6e6 * K.ease(K.seg(p, 0.05, 0.8))); c.set(n >= 6e6 ? '6 M' : n.toLocaleString('fr-FR')); } }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu oserais <i>descendre</i> ?', send: 'Envoie-le à quelqu’un qui descend à <b>Denfert</b>.' },
};
