// Format « Ça a commencé à Paris » : la numérotation des rues (décret de 1805, préfet Frochot).
// Sources : Wikipédia « Numérotage des immeubles » / « Numérotation des maisons à Paris » (1805 : à partir de la Seine, pairs à droite, impairs à gauche ; numéros rouges pour les rues parallèles à la Seine, noirs pour les perpendiculaires).
import * as J from './_jan.js';
export default {
  id: 'numeros1805', look: 'cine',
  pin: { icon: 'n°', t: 'Toutes les rues de Paris', s: 'depuis 1805' },
  cover: { tag: 'ÇA A COMMENCÉ À PARIS', title: 'Pourquoi ton numéro<br>est pair', color: '#2f6b45' },
  hook: 'Pairs d’un côté, impairs de l’autre ? <g>Merci 1805.</g>',
  shots: [
    { dur: 3.2, year: '2026', place: 'Paris', amb: 'street',
      cam: { from: [0, 1.8, 14], to: [0, 1.8, 10], look: [0, 2.4, -6], fov: 52 },
      build: ({ K, scene }) => { J.streetOfDoors(K, scene); return {}; } },
    { dur: 3.3, year: '1790', place: 'Paris', amb: 'street', sfx: [[0.3, 'knock'], [1.0, 'knock']],
      fr: 'Avant, chaque quartier numérote <g>à sa façon.</g>', en: 'Before, each district numbers houses its own way.',
      cam: { from: [-1.5, 2.6, 2], to: [-1.8, 2.6, 0], look: [-4.4, 2.6, -4], fov: 46 },
      build: ({ K, scene }) => { const s = J.streetOfDoors(K, scene); const r = K.rng(2); s.plates.forEach(p => { p.material.map = K.canvasTex(256, 192, J.numberPlate(Math.floor(r() * 900) + 1)); }); return {}; } },
    { dur: 3.2, year: '1790', place: 'Paris', amb: 'crowd',
      fr: 'Le facteur ? <g>Complètement perdu.</g>', en: 'The postman? Completely lost.',
      cam: { from: [1.4, 1.7, 3.0], to: [1.0, 1.7, 2.4], look: [0, 1.6, 0], fov: 44 },
      build: ({ K, scene }) => { J.streetOfDoors(K, scene); const f = K.person({ coat: 0x2c3a55, hat: 'bicorne', hatColor: 0x2c3a55 }); f.userData.torso.add(K.box(0.3, 0.3, 0.1, 0x8a5d3b, 0.3, -0.1, 0.2)); scene.add(f); return { update: (t) => f.pose({ look: Math.sin(t * 2.5) * 0.9, armLz: 0.5, armRz: 0.5 }) }; } },
    { dur: 3.3, year: '1805', place: 'Préfecture de la Seine', amb: 'room', sfx: [[0.6, 'stamp']],
      fr: 'En 1805, le préfet Frochot <g>impose une règle.</g>', en: 'In 1805, Prefect Frochot imposes one rule.',
      cam: { from: [0, 1.4, 3], to: [0, 1.4, 2.4], look: [0, 1.2, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x3b2417, fogColor: 0x3b2417, near: 6, far: 20 }); scene.add(K.ground(0x6e4527)); scene.add(K.table(2, 1)); const st = K.plane(1.6, 0.56, K.stampTex('DÉCRET'), 0, 1.5, 0.2, { transparent: true }); scene.add(st);
        return { update: (t, p) => { st.visible = p > 0.2; st.scale.setScalar(1.6 - 0.6 * K.ease(K.seg(p, 0.2, 0.35))); } }; } },
    { dur: 3.3, year: '1805', place: 'Paris', amb: 'street',
      fr: 'On compte depuis la Seine : <g>pairs à droite</g>, impairs à gauche.', en: 'Count from the Seine: even on the right, odd on the left.',
      cam: { from: [0, 22, 20], to: [0, 18, 14], look: [0, 0, -4], fov: 50 },
      build: ({ K, scene }) => { const s = J.streetOfDoors(K, scene); const w = K.water(60, 6, 0x7b98a6); w.position.z = 24; scene.add(w); s.plates.forEach(p => p.visible = false); const tags = s.plates.map(p => { const t = K.sphere(0.5, p.userData.num % 2 ? 0x3f5f8f : 0xe2b04a, p.position.x * 0.9, 3.5, p.position.z, 1, { emissive: p.userData.num % 2 ? 0x3f5f8f : 0xe2b04a, ei: 0.5 }); scene.add(t); return t; });
        return { update: (t, p) => tags.forEach((x, i) => x.scale.setScalar(Math.max(0.01, K.ease(K.seg(p, 0.6 - (x.position.z + 20) / 60, 0.75 - (x.position.z + 20) / 60))))) }; } },
    { dur: 3.3, year: '1805', place: 'Paris', amb: 'street',
      fr: 'Rues parallèles à la Seine : <g>numéros rouges.</g>', en: 'Streets parallel to the Seine: red numbers.',
      cam: { from: [-1.5, 2.6, 2], to: [-1.8, 2.6, 0], look: [-4.4, 2.6, -4], fov: 46 },
      build: ({ K, scene }) => { J.streetOfDoors(K, scene, { red: true }); return {}; } },
    { dur: 3.3, year: '2026', place: 'Paris', amb: 'street',
      fr: 'Deux siècles plus tard, <g>rien n’a changé.</g>', en: 'Two centuries later, nothing has changed.',
      cam: { from: [1.5, 2.6, 2], to: [1.8, 2.6, 0], look: [4.4, 2.6, -4], fov: 46 },
      build: ({ K, scene }) => { J.streetOfDoors(K, scene, { bg: 0xcfdbe2 }); return {}; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu habites <i>côté pair</i> ou impair ?', send: 'Envoie-le à ton <b>facteur</b>.' },
};
