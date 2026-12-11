// Format « Tu passes par… » : la guillotine de la place de la Révolution (Concorde).
// Sources : Wikipédia « Place de la Concorde » (Louis XVI 21/01/1793, Marie-Antoinette 16/10/1793, plus de 1 100 exécutions, nom « Concorde » en 1795).
import * as D from './_dec.js';
function place(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xb9b4a8, fogColor: o.bg ?? 0xb9b4a8, near: 16, far: 60, hemi: 1.2, sun: 1.6, sunPos: [-6, 12, 8], shadowSize: 16 });
  scene.add(K.ground(0xb3a894));
  const gu = D.guillotine(K); scene.add(gu);
  const cr = K.crowd(o.n ?? 40, { area: [-12, 12, 5, 16], face: Math.PI, spread: 0.5, seed: 21, hats: ['bonnet', 'none', 'cap', 'bicorne'] }); scene.add(cr);
  for (const x of [-16, 16]) { const b = K.building(10, 12, 6, 0xd8cbb2); K.at(b, x, 0, -14); scene.add(b); }
  return { gu, cr };
}
export default {
  id: 'concorde',
  pin: { t: 'Métro Concorde', s: 'Paris 8e' },
  hook: 'Tu passes par <g>Concorde</g> ? Plus de <g>1 000 têtes</g> sont tombées ici.',
  shots: [
    { dur: 3.2, year: '2026', place: 'Place de la Concorde', amb: 'street',
      cam: { from: [5, 1.8, 14], to: [4, 2, 10], look: [-3, 3, 0], fov: 52 },
      build: ({ K, scene }) => { const s = D.modernStreet(K, scene, { seed: 2, w: 16 }); const ob = K.group(K.box(1.4, 1.2, 1.4, 0x8a8070, 0, 0.6, 0), K.box(0.9, 9, 0.9, 0xc9a27a, 0, 5.7, 0)); K.at(ob, -2, 0, -10); scene.add(ob); const t = D.metroTotem(K, 'CONCORDE'); K.at(t, -9.6, 0, 2, Math.PI / 2); scene.add(t); return { update: s.update }; } },
    { dur: 3.0, year: '1793', place: 'Place de la Révolution', amb: 'crowd', sfx: [[0.3, 'thud']],
      fr: 'Avant l’obélisque, il y avait <g>ça.</g>', en: 'Before the obelisk, there was this.',
      cam: { from: [0, 2, 14], to: [0, 2.6, 10], look: [0, 3.5, 0], fov: 50 },
      build: ({ K, scene }) => { const s = place(K, scene); return { update: (t, p) => { s.gu.scale.y = Math.max(0.01, K.ease(K.seg(p, 0, 0.4))); s.cr.animate(t); } }; } },
    { dur: 3.2, year: '1793', place: '21 janvier', amb: 'crowd', sfx: [[0.5, 'drum'], [1.1, 'drum']],
      fr: 'Le 21 janvier 1793, <g>Louis XVI</g> monte ici.', en: 'On 21 January 1793, Louis XVI climbs up here.',
      cam: { from: [6, 2.6, 13], to: [5, 2.6, 10.5], look: [0, 2.6, 2.5], fov: 46 },
      build: ({ K, scene }) => { const s = place(K, scene, { bg: 0xa9aeb2 }); const k = K.person({ coat: 0xf3efe7, pants: 0x2a2a2a, mustache: false }); K.at(k, 0, 1.6, 4.6, Math.PI); scene.add(k); return { update: (t, p) => { s.cr.animate(t); k.position.z = 4.6 - p * 1.6; k.pose({ walk: t * 4, stride: 0.2 }); } }; } },
    { dur: 3.2, year: '1793', place: '16 octobre', amb: 'crowd',
      fr: 'En octobre, c’est <g>Marie-Antoinette.</g>', en: 'In October, it is Marie-Antoinette.',
      cam: { from: [8, 2, 10], to: [6, 2, 8], look: [0, 1.6, 6], fov: 48 },
      build: ({ K, scene }) => { const s = place(K, scene); const cart = K.group(K.box(1.6, 0.3, 2.6, 0x6e4527, 0, 0.9, 0)); for (const x of [-0.9, 0.9]) { const w = K.cyl(0.6, 0.6, 0.1, 0x5a3a22, x, 0.6, 0, 12); w.rotation.z = Math.PI / 2; cart.add(w); }
        const q = K.person({ female: true, dress: true, coat: 0xf3efe7, hairColor: 0xe8e4dc }); K.at(q, 0, 1.05, 0); cart.add(q); const h = K.horse(); h.position.z = 2.6; cart.add(h); K.at(cart, 3, 0, 12, Math.PI); scene.add(cart);
        return { update: (t) => { s.cr.animate(t); h.trot(t); cart.position.z -= 0.025; } }; } },
    { dur: 3.4, year: '1794', place: 'La Terreur', amb: 'crowd', sfx: [[0.2, 'tick'], [0.8, 'tick'], [1.4, 'tick'], [2.0, 'tick']],
      fr: 'Puis des inconnus, <g>par centaines.</g>', en: 'Then strangers, by the hundreds.',
      cam: { from: [0, 2.3, 9.5], to: [0, 2.3, 8.5], look: [0, 2.2, 0], fov: 46 },
      build: ({ K, scene }) => { place(K, scene, { bg: 0x8f8a84 }); const c = D.counter(K, 'EXÉCUTIONS'); K.at(c, 0, 2.3, 3.2); scene.add(c);
        return { update: (t, p) => { const n = Math.round(1100 * K.ease(K.seg(p, 0.05, 0.85))); c.set((n >= 1100 ? '+ de ' : '') + n.toLocaleString('fr-FR')); } }; } },
    { dur: 3.3, year: '1795', place: 'Place de la Révolution', amb: 'wind',
      fr: 'Pour tourner la page, elle devient… <g>la Concorde.</g>', en: 'To turn the page, it becomes… Concorde.',
      cam: { from: [-6, 7, 16], to: [-4, 6, 12], look: [0, 2, 0], fov: 50 },
      build: ({ K, scene }) => { const s = place(K, scene, { n: 6 }); s.gu.visible = false; const sign = K.plane(4.4, 1.1, K.canvasTex(880, 220, (g) => { g.fillStyle = '#1d3a6a'; g.fillRect(0, 0, 880, 220); g.strokeStyle = '#fff'; g.lineWidth = 10; g.strokeRect(12, 12, 856, 196); g.fillStyle = '#fff'; g.font = 'bold 74px Inter'; g.textAlign = 'center'; g.fillText('PLACE DE LA', 440, 92); g.fillText('CONCORDE', 440, 180); }), 0, 2.4, 0); scene.add(sign);
        return { update: (t, p) => { sign.scale.setScalar(Math.max(0.01, K.ease(K.seg(p, 0.2, 0.5)))); } }; } },
    { dur: 3.2, year: '2026', place: 'Place de la Concorde', amb: 'street',
      fr: 'Aujourd’hui, tu y passes <g>en bus.</g>', en: 'Today, you ride through it on the bus.',
      cam: { from: [0, 12, 24], to: [0, 9, 18], look: [0, 1, -6], fov: 52 },
      build: ({ K, scene }) => { const s = D.modernStreet(K, scene, { seed: 4, w: 16 }); const ob = K.group(K.box(1.4, 1.2, 1.4, 0x8a8070, 0, 0.6, 0), K.box(0.9, 9, 0.9, 0xc9a27a, 0, 5.7, 0)); K.at(ob, 0, 0, -8); scene.add(ob); return { update: s.update }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu le savais, <i>toi</i> ?', send: 'Envoie-le à quelqu’un qui passe par <b>Concorde</b> tous les jours.' },
};
