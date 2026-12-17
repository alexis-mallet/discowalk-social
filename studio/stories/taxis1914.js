// Les taxis de la Marne (6-7 septembre 1914).
// Sources : Wikipédia « Taxis de la Marne » (réquisition par Gallieni, environ 600 taxis Renault, transport de soldats vers le front de l'Ourcq ; les compteurs tournent et l'armée paie les courses).
import * as S from './_spec.js';
import * as D from './_dec.js';
function convoy(K, scene, o = {}) {
  S.golden(K, scene, { bg: o.bg ?? 0x2a3048, fog: o.bg ?? 0x2a3048, sun: o.sun ?? 0.6, hemi: o.hemi ?? 0.6, sunPos: [-20, 10, 10] });
  scene.add(K.ground(o.field ? 0x6a7a4a : 0x6a6258)); scene.add(K.box(6, 0.05, 200, 0x55575a, 0, 0.02, 0));
  const taxis = []; for (let i = 0; i < (o.n ?? 24); i++) { const t = S.taxi(K, [0x2a3a2a, 0x3a2a2a, 0x2a2a3a][i % 3]); t.position.set((i % 2 ? 1.4 : -1.4), 0, 20 - i * 4.2); taxis.push(t); scene.add(t);
    const hl = K.box(1.2, 0.15, 0.05, 0xfff2c0, 0, 0.9, 1.62, { emissive: 0xffe0a0, ei: 2.5 }); t.add(hl); }
  return { taxis, update: (t) => taxis.forEach(x => { x.position.z -= 0.12; }) };
}
export default {
  id: 'taxis1914', look: 'cine', bloom: 0.7,
  pin: { t: 'Esplanade des Invalides', s: 'Paris 7e' },
  hook: 'Septembre 1914 : <g>les taxis de Paris</g> partent à la guerre.',
  shots: [
    { dur: 3.3, year: '1914', place: '6 septembre · le soir', amb: 'street',
      cam: { from: [5, 1.4, 26], to: [4, 1.6, 18], look: [0, 1, -10], fov: 55 },
      build: ({ K, scene }) => convoy(K, scene) },
    { dur: 3.2, year: '1914', place: 'La Marne', amb: 'wind', sfx: [[0.6, 'boom'], [1.8, 'boom']],
      fr: 'Les Allemands sont à <g>quelques dizaines de km</g> de Paris.', en: 'The Germans are a few dozen km from Paris.',
      cam: { from: [0, 40, 30], to: [0, 34, 22], look: [0, 0, -6], fov: 50 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0xd9c4a0, fogColor: 0xd9c4a0, near: 40, far: 120, shadowSize: 40 }); scene.add(K.ground(0xd9c4a0)); const p = K.sphere(2, 0xe2b04a, 0, 1, 10, 1, { emissive: 0xe2b04a, ei: 0.6 }); scene.add(p); const arrows = []; for (let i = 0; i < 5; i++) { const a = K.box(1.2, 0.3, 12, 0x8e3b30, -16 + i * 8, 0.2, -24); a.rotation.y = (i - 2) * -0.25; arrows.push(a); scene.add(a); }
        return { update: (t, pp) => arrows.forEach(a => { a.position.z = -24 + K.ease(K.seg(pp, 0, 0.8)) * 12; }) }; } },
    { dur: 3.3, year: '1914', place: 'Gouvernement militaire de Paris', amb: 'room', sfx: [[0.5, 'stamp']],
      speaker: 'LE GÉNÉRAL GALLIENI', fr: '« Réquisitionnez <g>les taxis !</g> »', en: '“Requisition the taxis!”',
      cam: { from: [1.2, 1.7, 2.6], to: [0.9, 1.7, 2.0], look: [0, 1.6, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x3b2417, fogColor: 0x3b2417, near: 6, far: 20, sun: 1.6 }); scene.add(K.ground(0x6e4527)); const g = K.person({ coat: 0x2c3a55, hat: 'kepi', hatColor: 0xb23a2c, mustache: true }); scene.add(g); return { update: (t) => g.pose({ armR: -1.5, armRz: 0.1, nod: Math.sin(t * 3) * 0.04 }) }; } },
    { dur: 3.3, year: '1914', place: 'Esplanade des Invalides', amb: 'street',
      fr: '<g>Des centaines</g> de taxis Renault se rassemblent.', en: 'Hundreds of Renault taxis gather.',
      cam: { from: [-16, 12, 26], to: [-12, 10, 18], look: [0, 0, -14], fov: 52 },
      build: ({ K, scene }) => { const s = convoy(K, scene, { n: 40 }); return {}; } },
    { dur: 3.2, year: '1914', place: 'Esplanade des Invalides', amb: 'crowd',
      fr: 'Cinq soldats par voiture, <g>et en route.</g>', en: 'Five soldiers per car, and off they go.',
      cam: { from: [3.2, 1.6, 4], to: [2.8, 1.6, 3.2], look: [0, 1.4, 0], fov: 46 },
      build: ({ K, scene }) => { S.golden(K, scene, { bg: 0x2a3048, fog: 0x2a3048, sun: 0.7, hemi: 0.7 }); scene.add(K.ground(0x6a6258)); const t = S.taxi(K); scene.add(t); const sol = K.crowd(5, { area: [1.2, 2.6, -1.5, 1.5], face: -Math.PI / 2, spread: 0.2, seed: 2, coats: [0x2c3a55], hats: ['kepi'] }); scene.add(sol); K.pointLight(scene, 0xffc070, 3, 2, 3, 2, 8);
        return { update: (t2, p) => sol.children.forEach((x, i) => { x.position.x = Math.max(0.4, x.position.x - K.seg(p, i * 0.12, i * 0.12 + 0.3) * 0.05); x.pose({ walk: t2 * 6, stride: 0.25 }); }) }; } },
    { dur: 3.3, year: '1914', place: 'Route de la Marne', amb: 'street',
      fr: 'Toute la nuit, un convoi <g>de phares.</g>', en: 'All night long, a convoy of headlights.',
      cam: { from: [8, 3, 10], to: [6, 3, 6], look: [0, 0.6, -20], fov: 50 },
      build: ({ K, scene }) => convoy(K, scene, { field: true, n: 40, bg: 0x141826, sun: 0.2, hemi: 0.35 }) },
    { dur: 3.3, year: '1914', place: 'Route de la Marne', amb: 'street', sfx: [[0.3, 'coin'], [0.9, 'coin'], [1.5, 'coin']],
      fr: 'Le compteur tourne : <g>l’armée paie la course.</g>', en: 'The meter is running: the army pays the fare.',
      cam: { from: [2.2, 1.7, 3.2], to: [1.8, 1.6, 2.6], look: [0.6, 1.4, 1.0], fov: 40 },
      build: ({ K, scene }) => { S.golden(K, scene, { bg: 0x141826, fog: 0x141826, sun: 0.3, hemi: 0.6 }); const t = S.taxi(K); scene.add(t); const c1 = K.plane(0.5, 0.18, K.stampTex('LIBRE', '#2f6b45'), 0.6, 1.4, 1.0, { transparent: true }), c2 = K.plane(0.5, 0.18, K.stampTex('EN COURSE'), 0.6, 1.4, 1.0, { transparent: true }); scene.add(c1, c2); K.pointLight(scene, 0xffc070, 2, 1, 2, 2, 6);
        return { update: (tt, p) => { c1.visible = p < 0.3; c2.visible = p >= 0.3; } }; } },
    { dur: 3.3, year: '2026', place: 'Paris', amb: 'street',
      fr: 'Le taxi qui t’attend en bas… <g>a fait la guerre.</g>', en: 'The taxi waiting downstairs… went to war.',
      cam: { from: [4, 1.7, 12], to: [3.2, 1.7, 9], look: [0, 1.2, 0], fov: 52 },
      build: ({ K, scene }) => { const s = D.modernStreet(K, scene, { seed: 19 }); return { update: s.update }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu aurais <i>pris la course</i> ?', send: 'Envoie-le à quelqu’un qui prend <b>toujours le taxi</b>.' },
};
