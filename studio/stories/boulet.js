// Format « Le secret sous tes yeux » : le boulet de l'hôtel de Sens.
// Sources : Wikipédia « Hôtel de Sens » (boulet encastré dans la façade, inscription « 28 juillet 1830 ») ; « Trois Glorieuses » (27-29 juillet 1830, abdication de Charles X).
import * as D from './_dec.js';
function barricade(K, scene, o = {}) {
  K.world(scene, { bg: o.bg ?? 0xb8b0a0, fogColor: o.bg ?? 0xb8b0a0, near: 12, far: 50, hemi: 1.2, sun: 1.8, sunPos: [-6, 12, 8], shadowSize: 14 });
  K.parisStreet(scene, { len: 50, w: 8, seed: 14 });
  const b = K.group(); const r = K.rng(5); for (let i = 0; i < 26; i++) { const x = K.box(0.6 + r(), 0.4 + r() * 0.6, 0.6 + r() * 0.5, [0x6e4527, 0x8f8576, 0x5a3a22][i % 3], (r() - 0.5) * 8, r() * 1.6, (r() - 0.5) * 1.2); x.rotation.set(r(), r(), r()); b.add(x); }
  const w = K.cyl(0.8, 0.8, 0.12, 0x5a3a22, 2, 1.2, 0.2, 12); w.rotation.x = Math.PI / 2; b.add(w);
  scene.add(b);
  const flag = K.group(K.cyl(0.04, 0.04, 3, 0x2a2a2a, 0, 1.5, 0, 6), K.box(0.4, 0.8, 0.02, 0x2c3a8f, 0.22, 2.6, 0), K.box(0.4, 0.8, 0.02, 0xf3efe7, 0.62, 2.6, 0), K.box(0.4, 0.8, 0.02, 0xb23a2c, 1.02, 2.6, 0)); K.at(flag, -1, 1.4, 0); scene.add(flag);
  const cr = K.crowd(o.n ?? 12, { area: [-4, 4, 0.8, 3], face: Math.PI, seed: 17, hats: ['top', 'cap', 'none', 'bowler'] }); scene.add(cr);
  return { b, flag, cr };
}
export default {
  id: 'boulet',
  pin: { icon: '4e', t: 'Hôtel de Sens', s: '1 rue du Figuier · Paris 4e' },
  cover: { tag: 'SECRET', title: 'Le boulet<br>dans le mur', color: '#b23a2c' },
  hook: 'Regarde bien ce mur. <g>Un boulet</g> est planté dedans.',
  shots: [
    { dur: 3.2, year: '2026', place: 'Hôtel de Sens', amb: 'street',
      cam: { from: [-2, 3, 18], to: [0, 4, 13], look: [1, 5, 0], fov: 50 },
      build: ({ K, scene }) => { const s = D.sens(K, scene); return {}; } },
    { dur: 3.2, year: '2026', place: 'Hôtel de Sens', amb: 'street',
      fr: 'En dessous, une date : <g>28 juillet 1830.</g>', en: 'Below it, a date: 28 July 1830.',
      cam: { from: [2.0, 5.0, 7], to: [2.0, 4.9, 5.5], look: [2.0, 4.9, 0], fov: 44 },
      build: ({ K, scene }) => { D.sens(K, scene); return {}; } },
    { dur: 3.2, year: '1830', place: '27 juillet', amb: 'crowd',
      fr: 'Ce jour-là, Paris se soulève <g>contre le roi.</g>', en: 'That day, Paris rises up against the king.',
      cam: { from: [3, 2, 9], to: [2, 2.2, 7], look: [0, 1.4, 0], fov: 50 },
      build: ({ K, scene }) => { const s = barricade(K, scene); return { update: (t) => { s.cr.animate(t, 2); s.flag.rotation.y = Math.sin(t * 2) * 0.2; } }; } },
    { dur: 3.0, year: '1830', place: '28 juillet', amb: 'crowd', sfx: [[0.5, 'boom'], [1.8, 'boom']],
      fr: 'Trois jours de combats <g>dans les rues.</g>', en: 'Three days of fighting in the streets.',
      cam: { from: [-4, 1.2, 6], to: [-3.5, 1.3, 5], look: [2, 1, -6], fov: 50, shake: 0.06 },
      build: ({ K, scene }) => { barricade(K, scene, { bg: 0x9a9088 }); const c = K.group(K.cyl(0.18, 0.24, 2.2, 0x2a2a2a, 0, 0.9, 0, 10)); c.children[0].rotation.x = Math.PI / 2 - 0.15; for (const x of [-0.5, 0.5]) { const w = K.cyl(0.55, 0.55, 0.1, 0x5a3a22, x, 0.55, 0, 12); w.rotation.z = Math.PI / 2; c.add(w); } K.at(c, 2, 0, -8); scene.add(c);
        const smoke = K.sphere(0.6, 0xd8d4cc, 2, 1, -6.8, 1, { opacity: 0.7 }); scene.add(smoke); return { update: (t, p) => { const k = (p * 2) % 1; smoke.scale.setScalar(0.3 + k * 3); smoke.material.opacity = 0.7 * (1 - k); } }; } },
    { dur: 3.0, year: '1830', place: '2 août', amb: 'wind', sfx: [[0.3, 'stamp']],
      fr: 'Charles X <g>perd son trône.</g>', en: 'Charles X loses his throne.',
      cam: { from: [0, 1.4, 3], to: [0, 1.4, 2.4], look: [0, 1.4, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x3b2417, fogColor: 0x3b2417, near: 6, far: 20 }); scene.add(K.ground(0x6e4527)); const k = K.person({ coat: 0x2c3a55, hat: 'crown', sash: 0xb23a2c, hairColor: 0xd8d4cc }); scene.add(k);
        return { update: (t, p) => { const c = k.userData.head.children.at(-1); c.position.y = 0.38 + K.ease(K.seg(p, 0.3, 0.8)) * 1.5; c.rotation.z = K.seg(p, 0.3, 0.8) * 2; } }; } },
    { dur: 3.3, year: '2026', place: 'Hôtel de Sens', amb: 'street',
      fr: 'Mais ce boulet a-t-il <g>vraiment</g> été tiré là ?', en: 'But was this cannonball really fired here?',
      cam: { from: [6, 3, 10], to: [4.5, 4, 7], look: [2, 5, 0], fov: 46 },
      build: ({ K, scene }) => { D.sens(K, scene); return {}; } },
    { dur: 3.3, year: '2026', place: 'Hôtel de Sens', amb: 'street',
      subBg: true, fr: 'Personne n’a jamais pu <g>le prouver.</g>', en: 'Nobody has ever been able to prove it.',
      cam: { from: [2.0, 5.2, 6], to: [2.0, 5.2, 4.5], look: [2.0, 5.2, 0], fov: 40 },
      build: ({ K, scene }) => { const s = D.sens(K, scene); const q = K.plane(1.2, 1.2, K.canvasTex(256, 256, (g) => { g.fillStyle = '#e2b04a'; g.font = 'bold 230px Inter'; g.textAlign = 'center'; g.fillText('?', 128, 215); }), 2.8, 5.6, 0.2, { transparent: true }); scene.add(q);
        return { update: (t, p) => { q.scale.setScalar(Math.max(0.01, K.ease(K.seg(p, 0.2, 0.45)))); } }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'TON AVIS ?', q: 'Tiré pendant la bataille, ou <i>posé après</i> ?', send: 'Envoie-le à quelqu’un qui se balade <b>dans le Marais</b>.' },
};
