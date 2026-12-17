// Format « Le secret sous tes yeux » : le point zéro des routes de France (parvis de Notre-Dame).
// Sources : Wikipédia « Point zéro des routes de France » (plaque en bronze posée en 1924 sur le parvis ; distances depuis Paris mesurées à partir de ce point ; légende : y marcher garantit de revenir à Paris).
import * as J from './_jan.js';
export default {
  id: 'pointzero', look: 'cine',
  pin: { icon: '4e', t: 'Parvis de Notre-Dame', s: 'Île de la Cité · Paris 4e' },
  cover: { tag: 'SECRET', title: 'Le point zéro<br>de la France', color: '#b23a2c' },
  hook: 'Toutes les routes de France <g>partent de ce rond.</g>',
  shots: [
    { dur: 3.2, year: '2026', place: 'Parvis de Notre-Dame', amb: 'crowd',
      cam: { from: [3, 2.2, 14], to: [2, 2.6, 10], look: [0, 6, -10], fov: 52 },
      build: ({ K, scene }) => { J.parvis(K, scene); const cr = K.crowd(16, { area: [-6, 6, 0, 8], face: Math.PI, spread: 3, seed: 8, hats: ['none'] }); scene.add(cr); return { update: (t) => cr.children.forEach((p, i) => p.pose({ walk: t * 5 + i, stride: 0.25 })) }; } },
    { dur: 3.3, year: '2026', place: 'Parvis de Notre-Dame', amb: 'crowd',
      fr: 'Une étoile en bronze, <g>à même le sol.</g>', en: 'A bronze star, set in the ground.',
      cam: { from: [0, 2.6, 6.2], to: [0, 2.0, 5.2], look: [0, 0, 4], fov: 44 },
      build: ({ K, scene }) => { const s = J.parvis(K, scene); return { update: (t, p) => { s.glow.material.emissiveIntensity = 0.5 * K.ease(K.seg(p, 0.3, 0.7)); } }; } },
    { dur: 3.3, year: '2026', place: 'France', amb: 'wind',
      fr: 'Les distances <g>depuis Paris</g> se mesurent d’ici.', en: 'Distances from Paris are measured from here.',
      cam: { from: [0, 40, 22], to: [0, 34, 16], look: [0, 0, 0], fov: 50 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0xd9c4a0, fogColor: 0xd9c4a0, near: 30, far: 100, shadowSize: 30 }); scene.add(K.ground(0xd9c4a0)); const c = K.sphere(0.8, 0xe2b04a, 0, 0.5, 0, 1, { emissive: 0xe2b04a, ei: 0.8 }); scene.add(c);
        const roads = []; for (let i = 0; i < 8; i++) { const r = K.box(0.4, 0.1, 30, 0x55575a, 0, 0.05, 0); r.geometry.translate(0, 0, -15); r.rotation.y = i * Math.PI / 4; roads.push(r); scene.add(r); }
        return { update: (t, p) => roads.forEach(r => r.scale.z = Math.max(0.01, K.ease(K.seg(p, 0.1, 0.8)))) }; } },
    { dur: 3.2, year: '1924', place: 'Parvis de Notre-Dame', amb: 'street', sfx: [[0.6, 'thud']],
      fr: 'La plaque est posée <g>en 1924.</g>', en: 'The plaque is laid in 1924.',
      cam: { from: [4, 2.6, 10.5], to: [3.4, 2.4, 9.5], look: [0, 0.4, 4], fov: 46 },
      build: ({ K, scene }) => { const s = J.parvis(K, scene, { bg: 0xc8c0b0 }); const w = K.person({ coat: 0x3a3532, hat: 'cap' }); K.at(w, 0.9, 0, 4.2, -Math.PI / 2); scene.add(w); return { update: (t, p) => { w.pose({ armL: -1.2, armR: -1.2, nod: 0.4 }); s.star.visible = p > 0.4; } }; } },
    { dur: 3.3, year: '2026', place: 'Parvis de Notre-Dame', amb: 'crowd',
      speaker: 'LA LÉGENDE', fr: '« Marche dessus, et tu <g>reviendras à Paris.</g> »', en: '“Step on it, and you will come back to Paris.”',
      cam: { from: [3, 1.8, 9.5], to: [2.6, 1.7, 8.5], look: [0, 0.4, 4], fov: 46 },
      build: ({ K, scene }) => { J.parvis(K, scene); const p = K.person({ coat: 0x8a3a3a, female: true, dress: true }); K.at(p, 0, 0, 4, Math.PI / 2); scene.add(p); return { update: (t, pp) => { p.position.y = Math.max(0, Math.sin(K.seg(pp, 0.2, 0.6) * Math.PI) * 0.5); p.pose({ armL: -2.4, armR: -2.4 }); } }; } },
    { dur: 3.3, year: '2026', place: 'Parvis de Notre-Dame', amb: 'crowd',
      fr: 'Des millions de touristes passent <g>juste à côté.</g>', en: 'Millions of tourists walk right past it.',
      cam: { from: [0, 14, 22], to: [0, 11, 16], look: [0, 0, 2], fov: 50 },
      build: ({ K, scene }) => { const s = J.parvis(K, scene); s.glow.material.emissiveIntensity = 0.5; const cr = K.crowd(40, { area: [-9, 9, -4, 12], face: Math.PI, spread: 6, seed: 9, hats: ['none'] }); scene.add(cr); return { update: (t) => cr.children.forEach((p, i) => { p.pose({ walk: t * 5 + i, stride: 0.25 }); p.translateZ(0.015); }) }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu as déjà <i>marché dessus</i> ?', send: 'Envoie-le à quelqu’un qui veut <b>revenir à Paris</b>.' },
};
