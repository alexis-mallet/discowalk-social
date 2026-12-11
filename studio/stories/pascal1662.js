// Format « Ça a commencé à Paris » : les carrosses à cinq sols de Blaise Pascal (premier transport en commun urbain).
// Sources : Wikipédia « Carrosses à cinq sols » (mise en service le 18 mars 1662, porte Saint-Antoine - Luxembourg, 5 sols) ; « Blaise Pascal » (mort le 19 août 1662).
import * as D from './_dec.js';
export default {
  id: 'pascal1662',
  pin: { t: 'Métro Bastille', s: 'ex-porte Saint-Antoine' },
  cover: { tag: 'PREMIÈRE MONDIALE', title: 'Le premier<br>bus du monde', color: '#2f6b45' },
  hook: 'Son inventeur ? <g>Blaise Pascal.</g> Oui, le mathématicien.',
  shots: [
    { dur: 3.2, year: '1662', place: 'Porte Saint-Antoine', amb: 'street',
      cam: { from: [5, 2.2, 12], to: [4, 2.2, 9], look: [0, 1.5, 0], fov: 50 },
      build: ({ K, scene }) => { const s = D.bus1662(K, scene); return { update: (t) => { s.horses.forEach(h => h.trot(t)); s.coach.position.z = -6 + t * 1.2; s.cr.animate(t); } }; } },
    { dur: 3.3, year: '1662', place: '18 mars', amb: 'street', sfx: [[0.2, 'clock']],
      fr: 'Le 18 mars 1662, des carrosses partent <g>à heure fixe.</g>', en: 'On 18 March 1662, coaches leave on a fixed timetable.',
      cam: { from: [-6, 3, 8], to: [-5, 3, 6], look: [0, 1.5, 0], fov: 50 },
      build: ({ K, scene }) => { const s = D.bus1662(K, scene); const c = K.group(K.cyl(0.8, 0.8, 0.1, 0xf1e6d0, 0, 0, 0, 24), K.box(0.06, 0.6, 0.02, 0x2a2a2a, 0, 0.25, 0.07), K.box(0.05, 0.45, 0.02, 0x2a2a2a, 0, 0.18, 0.08)); c.children[0].rotation.x = Math.PI / 2; K.at(c, -4.3, 4.2, 0, Math.PI / 2); scene.add(c);
        return { update: (t, p) => { c.children[1].rotation.z = -p * 6; s.horses.forEach(h => h.trot(t)); s.coach.position.z = -2 + t; } }; } },
    { dur: 3.2, year: '1662', place: 'Rue Saint-Antoine', amb: 'crowd',
      fr: 'Même trajet, mêmes arrêts : <g>ouvert à tous.</g>', en: 'Same route, same stops: open to everyone.',
      cam: { from: [9, 2.4, 7], to: [8, 2.3, 5.5], look: [0, 1.3, 0], fov: 48 },
      build: ({ K, scene }) => { const s = D.bus1662(K, scene, { n: 3 }); const q = K.crowd(6, { area: [1.6, 2.2, -2, 2], face: -Math.PI / 2, spread: 0.2, seed: 40 }); scene.add(q);
        return { update: (t, p) => q.children.forEach((x, i) => { x.position.x = 2.2 - K.ease(K.seg(p, i * 0.1, i * 0.1 + 0.4)) * 1.2; x.pose({ walk: t * 6 + i, stride: 0.25 }); }) }; } },
    { dur: 3.0, year: '1662', place: 'Le ticket', amb: 'street', sfx: [[0.4, 'coin'], [0.8, 'coin']],
      fr: 'Le prix du trajet : <g>5 sols.</g>', en: 'The fare: 5 sols.',
      cam: { from: [0, 1.5, 4.8], to: [0, 1.5, 4.0], look: [0, 1.2, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x3b2417, fogColor: 0x3b2417, near: 6, far: 20 }); scene.add(K.ground(0x6e4527)); scene.add(K.table(1.6, 0.9)); const coins = [];
        for (let i = 0; i < 5; i++) { const c = K.cyl(0.13, 0.13, 0.03, 0xb08a3e, -0.5 + i * 0.25, 0.85, 0.1, 16, { metal: 0.7, rough: 0.3 }); coins.push(c); scene.add(c); }
        const st = K.plane(1.4, 0.5, K.stampTex('5 SOLS'), 0, 1.6, 0.2, { transparent: true }); scene.add(st);
        return { update: (t, p) => { coins.forEach((c, i) => { const k = K.ease(K.seg(p, i * 0.08, i * 0.08 + 0.2)); c.position.y = 0.85 + (1 - k) * 1.5; }); st.visible = p > 0.5; st.scale.setScalar(1.6 - 0.6 * K.ease(K.seg(p, 0.5, 0.65))); } }; } },
    { dur: 3.3, year: '1662', place: 'Paris', amb: 'room',
      speaker: 'BLAISE PASCAL', fr: '« Une ligne droite… <g>c’est de la géométrie !</g> »', en: '“A straight line… that is geometry!”',
      cam: { from: [1.2, 1.7, 2.6], to: [0.9, 1.7, 2.0], look: [0, 1.6, 0], fov: 44 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x5a4636, fogColor: 0x5a4636, near: 6, far: 20 }); scene.add(K.ground(0x6e4527)); const p = K.person({ coat: 0x23201e, hairColor: 0x3b2417, mustache: true }); p.userData.torso.add(K.box(0.3, 0.12, 0.32, 0xf3efe7, 0, 0.3, 0.01)); scene.add(p);
        return { update: (t) => p.pose({ armR: -1.2 + Math.sin(t * 3) * 0.2, armRz: 0.2, nod: Math.sin(t * 2) * 0.05 }) }; } },
    { dur: 3.2, year: '1662', place: '19 août', amb: 'wind', sfx: [[0.3, 'bell']],
      fr: 'Pascal meurt <g>cinq mois après.</g>', en: 'Pascal dies five months later.',
      cam: { from: [0, 2.4, 6], to: [0, 2.2, 5], look: [0, 1.2, 0], fov: 48 },
      build: ({ K, scene }) => { K.world(scene, { bg: 0x6a6a70, fogColor: 0x6a6a70, near: 8, far: 30, hemi: 0.9, sun: 0.9 }); scene.add(K.ground(0x6a6258)); scene.add(K.box(1.0, 0.3, 2.2, 0x5a3a22, 0, 0.15, 0)); for (let i = 0; i < 9; i++) { const ca = K.cyl(0.04, 0.04, 0.5, 0xf3efe7, -1.6 + i * 0.4, 0.25, -1.4, 6); scene.add(ca); scene.add(K.sphere(0.05, 0xffd890, -1.6 + i * 0.4, 0.56, -1.4, 1, { emissive: 0xffc860, ei: 1.5 })); }
        return {}; } },
    { dur: 3.3, year: '2026', place: 'Paris', amb: 'street',
      fr: 'Aujourd’hui, Paris a <g>des centaines</g> de lignes de bus.', en: 'Today, Paris has hundreds of bus lines.',
      cam: { from: [0, 12, 24], to: [0, 9, 18], look: [0, 1, -6], fov: 52 },
      build: ({ K, scene }) => { const s = D.modernStreet(K, scene, { seed: 7 }); const bus = K.group(K.box(2.4, 2.8, 11, 0x2f6b45, 0, 1.6, 0, { round: 0.2 }), K.box(2.45, 1.0, 10, 0x24303a, 0, 2.2, 0)); K.at(bus, 2.2, 0, -10); scene.add(bus); return { update: (t) => { s.update(t); bus.position.z += 0.08; } }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu le prends <i>tous les jours</i> ?', send: 'Envoie-le à quelqu’un qui râle <b>dans le bus</b>.' },
};
