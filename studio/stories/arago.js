// Format « Le secret sous tes yeux » : les médaillons Arago (méridien de Paris).
// Sources : Wikipédia « Hommage à Arago » (135 médaillons de Jan Dibbets, 1994, le long du méridien de Paris ; plusieurs ont disparu) ; « Méridien de Paris » (Greenwich choisi en 1884 ; heure de Paris en France jusqu'en 1911).
import * as J from './_jan.js';
import * as D from './_dec.js';
function line(K, scene, n = 30) { const meds = []; for (let i = 0; i < n; i++) { const m = K.cyl(0.7, 0.7, 0.05, 0xb08a3e, 0, 0.6, -40 + i * 2.8, 16, { emissive: 0xe2b04a, ei: 0.5 }); meds.push(m); scene.add(m); } return meds; }
export default {
  id: 'arago', look: 'cine',
  pin: { icon: 'N', t: 'Méridien de Paris', s: 'du 18e au 14e' },
  cover: { tag: 'SECRET', title: 'Le rond en bronze<br>sous tes pieds', color: '#b23a2c' },
  hook: 'Regarde tes pieds. Ce rond <g>n’est pas là par hasard.</g>',
  shots: [
    { dur: 3.2, year: '2026', place: 'Paris', amb: 'street',
      cam: { from: [0, 2.6, 2.2], to: [0, 2.0, 1.4], look: [0, 0, 0], fov: 46 },
      build: ({ K, scene }) => { const s = J.pavement(K, scene); const legs = K.person({ coat: 0x2a2a2a, pants: 0x3a4a6a }); K.at(legs, 0.6, 0, -0.6, Math.PI); scene.add(legs); return { update: (t) => { legs.pose({ walk: t * 5, stride: 0.3 }); legs.position.x -= 0.005; } }; } },
    { dur: 3.2, year: '2026', place: 'Paris', amb: 'street',
      fr: 'Gravé dessus : <g>ARAGO</g>, et un N, et un S.', en: 'Engraved on it: ARAGO, plus an N and an S.',
      cam: { from: [0, 2.4, 0.4], to: [0, 2.0, 0.3], look: [0, 0, 0], fov: 40 },
      build: ({ K, scene }) => { const s = J.pavement(K, scene); return { update: (t, p) => { s.glow.material.emissiveIntensity = 0.6 * K.ease(K.seg(p, 0.3, 0.7)); } }; } },
    { dur: 3.3, year: '2026', place: 'Paris', amb: 'street', sfx: [[0.3, 'tick'], [0.8, 'tick'], [1.3, 'tick']],
      fr: 'Il y en a <g>135</g>, alignés du nord au sud.', en: 'There are 135 of them, lined up north to south.',
      cam: { from: [16, 26, 16], to: [12, 22, 12], look: [0, 0, -4], fov: 50 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0xd9c4a0, fogColor: 0xd9c4a0, near: 30, far: 90, shadowSize: 30 }); scene.add(K.ground(0xd9c4a0)); const r = K.rng(4); for (let i = 0; i < 60; i++) scene.add(K.box(2, 1 + r() * 2, 2, 0xcfc0a4, (r() - 0.5) * 40, 0.5, (r() - 0.5) * 60)); const meds = line(K, scene);
        return { update: (t, p) => meds.forEach((m, i) => m.scale.setScalar(Math.max(0.01, K.ease(K.seg(p, i * 0.02, i * 0.02 + 0.1))))) }; } },
    { dur: 3.2, year: '1806', place: 'Observatoire de Paris', amb: 'wind',
      fr: 'Ils tracent <g>le méridien de Paris</g>, mesuré par Arago.', en: 'They trace the Paris meridian, measured by Arago.',
      cam: { from: [16, 9, 28], to: [13, 8, 23], look: [0, 4, 0], fov: 50 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x2a3048, fogColor: 0x2a3048, near: 20, far: 80, hemi: 1.3, sun: 1.2 }); scene.add(K.ground(0x6a6258)); const obs = K.group(K.box(12, 7, 6, 0xd3c6ad, 0, 3.5, 0), K.cyl(1.6, 1.6, 2.5, 0xd3c6ad, 0, 8.2, 0, 14), K.sphere(1.6, 0x8a9aa8, 0, 9.5, 0, 1)); scene.add(obs);
        const beam = K.box(0.08, 0.08, 80, 0xe2b04a, 0, 0.1, 0, { emissive: 0xe2b04a, ei: 1.2 }); scene.add(beam); return { update: (t, p) => { beam.scale.z = Math.max(0.01, K.ease(K.seg(p, 0.1, 0.7))); } }; } },
    { dur: 3.2, year: '1884', place: 'Washington', amb: 'room', sfx: [[0.6, 'stamp']],
      fr: 'En 1884, le monde choisit… <g>Greenwich.</g>', en: 'In 1884, the world chooses… Greenwich.',
      cam: { from: [0, 1.5, 4.6], to: [0, 1.5, 4.0], look: [0, 1.2, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x3b2417, fogColor: 0x3b2417, near: 6, far: 20 }); scene.add(K.ground(0x6e4527)); scene.add(K.table(2, 1)); const st = K.plane(1.6, 0.56, K.stampTex('GREENWICH'), 0, 1.5, 0.2, { transparent: true }); scene.add(st);
        return { update: (t, p) => { st.visible = p > 0.2; st.scale.setScalar(1.6 - 0.6 * K.ease(K.seg(p, 0.2, 0.35))); } }; } },
    { dur: 3.3, year: '1911', place: 'France', amb: 'room', sfx: [[0.2, 'clock']],
      fr: 'Mais la France garde <g>l’heure de Paris</g> jusqu’en 1911.', en: 'But France keeps Paris time until 1911.',
      cam: { from: [0, 1.5, 4.8], to: [0, 1.5, 4.2], look: [0, 1.5, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x5a4636, fogColor: 0x5a4636, near: 6, far: 20 }); scene.add(K.ground(0x6e4527)); const c = K.group(K.cyl(0.8, 0.8, 0.1, 0xf1e6d0, 0, 0, 0, 24), K.box(0.06, 0.6, 0.02, 0x2a2a2a, 0, 0.25, 0.07), K.box(0.05, 0.45, 0.02, 0x2a2a2a, 0, 0.18, 0.08)); c.children[0].rotation.x = Math.PI / 2; K.at(c, 0, 1.5, 0); scene.add(c);
        return { update: (t, p) => { c.children[1].rotation.z = -p * 4; c.children[2].rotation.z = -p * 0.4; } }; } },
    { dur: 3.3, year: '2026', place: 'Paris', amb: 'street',
      fr: 'Certains médaillons ont été <g>volés.</g> Combien en reste-t-il ?', en: 'Some medallions have been stolen. How many are left?',
      cam: { from: [0, 2.2, 1.8], to: [0, 1.6, 1.2], look: [0, 0, 0], fov: 46 },
      build: ({ K, scene }) => { const s = J.pavement(K, scene); return { update: (t, p) => { s.med.visible = p < 0.35; s.glow.visible = p < 0.35; } }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu en as déjà <i>croisé un</i> ?', send: 'Envoie-le à quelqu’un qui marche <b>les yeux baissés</b>.' },
};
