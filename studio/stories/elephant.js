// L'éléphant de la Bastille (1813-1846).
// Sources : Wikipédia « Éléphant de la Bastille » (fontaine voulue par Napoléon, maquette en plâtre grandeur nature, jamais coulée en bronze, envahie par les rats, détruite en 1846 ; Victor Hugo y fait dormir Gavroche dans Les Misérables) ; « Colonne de Juillet » (1835-1840).
import * as D from './_dec.js';
import * as S from './_spec.js';
function place(K, scene, o = {}) {
  S.golden(K, scene, o); scene.add(K.ground(0xb3a894));
  const r = K.rng(5); for (let a = 0; a < Math.PI * 2; a += Math.PI / 7) { const b = K.building(8, 10 + r() * 4, 6, [0xd8cbb2, 0xcfc0a4, 0xe0d4bc][Math.floor(r() * 3)], { roofColor: 0x5d6570 }); K.at(b, Math.cos(a) * 48, 0, Math.sin(a) * 48, -a - Math.PI / 2); scene.add(b); }
  return {};
}
export default {
  id: 'elephant', look: 'cine',
  pin: { t: 'Métro Bastille', s: 'Paris 4e · 11e · 12e' },
  hook: 'Tu passes par <g>Bastille</g> ? Ici trônait <g>un éléphant géant.</g>',
  shots: [
    { dur: 3.2, year: '1830', place: 'Place de la Bastille', amb: 'street',
      cam: { from: [44, 5, 18], to: [36, 6, 15], look: [0, 8, 3], fov: 50 },
      build: ({ K, scene }) => { place(K, scene); const e = S.elephant(K); scene.add(e); const cr = K.crowd(14, { area: [-12, 12, 10, 18], face: Math.PI, spread: 2, seed: 4 }); scene.add(cr); return { update: (t) => { e.userData.trunk.rotation.x = 0.25 + Math.sin(t) * 0.05; } }; } },
    { dur: 3.2, year: '1810', place: 'Palais des Tuileries', amb: 'room', sfx: [[0.5, 'stamp']],
      fr: 'Napoléon veut une fontaine… <g>en forme d’éléphant.</g>', en: 'Napoleon wants a fountain… shaped like an elephant.',
      cam: { from: [1.2, 1.7, 2.6], to: [0.9, 1.7, 2.0], look: [0, 1.6, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x3b2417, fogColor: 0x3b2417, near: 6, far: 20, sun: 1.6 }); scene.add(K.ground(0x6e4527)); const n = K.person({ coat: 0x2c3a55, hat: 'bicorne', mustache: false, sash: 0xffffff }); scene.add(n); return { update: (t) => n.pose({ armR: -1.3, armRz: 0.2, nod: Math.sin(t * 2) * 0.05 }) }; } },
    { dur: 3.3, year: '1814', place: 'Place de la Bastille', amb: 'street', sfx: [[0.3, 'thud'], [1.0, 'thud'], [1.7, 'thud']],
      fr: 'On construit d’abord une maquette, <g>grandeur nature.</g>', en: 'First, a life-size model is built.',
      cam: { from: [32, 7, 10], to: [27, 8, 9], look: [0, 7, 2], fov: 50 },
      build: ({ K, scene }) => { place(K, scene); const e = S.elephant(K, 0xe9e1d0); scene.add(e); const sc = S.scaffold(K, 10, 16, 20); scene.add(sc); return { update: (t, p) => { e.scale.y = Math.max(0.01, K.ease(K.seg(p, 0, 0.9))); } }; } },
    { dur: 3.2, year: '1820', place: 'Place de la Bastille', amb: 'wind',
      fr: 'En plâtre. Le bronze <g>n’arrive jamais.</g>', en: 'In plaster. The bronze never comes.',
      cam: { from: [5, 9, 26], to: [4, 9.5, 21], look: [0, 8.5, 7.5], fov: 46 },
      build: ({ K, scene }) => { place(K, scene, { bg: 0xb8b4a8, sun: 1.6 }); const e = S.elephant(K, 0xd9d0bc); scene.add(e); return {}; } },
    { dur: 3.3, year: '1830', place: 'Place de la Bastille', amb: 'wind', sfx: [[0.4, 'crack']],
      fr: 'Il s’effrite. Les rats <g>s’y installent.</g>', en: 'It crumbles. Rats move in.',
      cam: { from: [12, 1.2, 16], to: [10, 1.2, 14], look: [0, 4, 6], fov: 50 },
      build: ({ K, scene }) => { place(K, scene, { bg: 0x9a948a, sun: 1.2 }); const e = S.elephant(K, 0xa8a090); scene.add(e); const rats = []; for (let i = 0; i < 14; i++) { const r = K.group(K.box(0.35, 0.18, 0.6, 0x3a3532, 0, 0.12, 0), K.box(0.04, 0.04, 0.5, 0x5a4a40, 0, 0.1, -0.5)); K.at(r, -4 + (i % 7) * 1.3, 0, 6 + Math.floor(i / 7) * 1.5, Math.PI * (i % 2)); rats.push(r); scene.add(r); }
        return { update: (t) => rats.forEach((r, i) => { r.translateZ(0.04 + (i % 3) * 0.01); r.rotation.y += Math.sin(t * 3 + i) * 0.03; }) }; } },
    { dur: 3.3, year: '1862', place: 'Les Misérables', amb: 'wind',
      speaker: 'GAVROCHE', fr: '« Ici, c’est <g>ma maison.</g> »', en: '“This is my home.”',
      cam: { from: [1.5, 1.3, 3], to: [1.2, 1.3, 2.4], look: [0, 1.1, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x2a2420, fogColor: 0x2a2420, near: 3, far: 14, hemi: 0.6, sun: 0.5 }); scene.add(K.ground(0x6a5d4a)); scene.add(K.box(6, 4, 0.3, 0x8a8070, 0, 2, -2)); const g = K.person({ coat: 0x7a3b30, hat: 'cap', mustache: false }); g.scale.setScalar(0.8); scene.add(g); K.pointLight(scene, 0xffb860, 3, 1, 1.6, 1, 5);
        return { update: (t) => g.pose({ armRz: 1.1, armR: -0.4, look: Math.sin(t) * 0.3 }) }; } },
    { dur: 3.0, year: '1846', place: 'Place de la Bastille', amb: 'street', sfx: [[0.4, 'boom'], [1.2, 'boom']],
      fr: 'En 1846, on le <g>démolit.</g>', en: 'In 1846, it is torn down.',
      cam: { from: [30, 6, 12], to: [27, 6, 11], look: [0, 6, 2], fov: 50, shake: 0.06 },
      build: ({ K, scene }) => { place(K, scene, { bg: 0xb8b4a8 }); const e = S.elephant(K, 0xa8a090); scene.add(e); return { update: (t, p) => { const k = K.ease(K.seg(p, 0.15, 0.85)); e.scale.y = Math.max(0.02, 1 - k); e.rotation.z = k * 0.1; } }; } },
    { dur: 3.3, year: '2026', place: 'Place de la Bastille', amb: 'street',
      fr: 'À sa place ? <g>La colonne de Juillet.</g>', en: 'In its place? The July Column.',
      cam: { from: [36, 5, 36], to: [30, 8, 30], look: [0, 12, 0], fov: 50 },
      build: ({ K, scene }) => { place(K, scene, { bg: 0xcfdbe2, fog: 0xcfdbe2 }); const c = K.group(K.box(5, 3, 5, 0xd3c6ad, 0, 1.5, 0), K.cyl(1, 1.1, 22, 0x3a4a3a, 0, 14, 0, 12, { metal: 0.5, rough: 0.4 }), K.sphere(1, 0xe2b04a, 0, 26, 0, 1, { metal: 0.7, rough: 0.3, emissive: 0xa07020, ei: 0.4 })); scene.add(c); const cars = []; for (let i = 0; i < 6; i++) { const car = D.car(K, [0x3a4a6a, 0xd8d0c0, 0x8a3a3a][i % 3]); car.userData.a = i; cars.push(car); scene.add(car); }
        return { update: (t) => cars.forEach(c => { const a = t * 0.3 + c.userData.a; c.position.set(Math.cos(a) * 12, 0, Math.sin(a) * 12); c.rotation.y = -a; }) }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu aurais voulu <i>le voir</i> ?', send: 'Envoie-le à quelqu’un qui boit un verre <b>à Bastille</b>.' },
};
