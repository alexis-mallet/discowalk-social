// Et si tu étais à l'Opéra le soir où le lustre a lâché ? (20 mai 1896) — Partie 1
// Sources : Wikipédia « Palais Garnier » (accident du 20 mai 1896), « Le Fantôme de l'Opéra ».
import { salle, attic } from './_opera.js';

export default {
  id: 'opera1', part: 1,
  hook: 'Et si tu étais à l’Opéra le soir où <g>le lustre a lâché</g> ?',
  shots: [
    { dur: 3.0, year: '1896', place: '20 mai · Opéra Garnier', amb: 'theater',
      cam: { from: [0, 2.2, 6], to: [0, 2.6, 3.5], look: [0, 9.5, -1], fov: 58 },
      build: ({ K, scene }) => { const s = salle(K, scene); scene.add(K.crowd(40, { area: [-5, 5, -5, 3], face: Math.PI, spread: 0.3, seed: 2, coats: [0x1f1c1a, 0x5a1f22, 0x2f3b4f, 0xe8dcc0] }));
        return { update: (t) => { s.ch.rotation.y = t * 0.05; } }; } },
    { dur: 3.3, year: '1896', place: '20 mai · Opéra Garnier', amb: 'theater',
      fr: 'Tu es assis sous le <g>grand lustre.</g>', en: 'You are seated right under the great chandelier.',
      cam: { from: [-6, 1.6, 3.0], to: [-5, 1.7, 2.0], look: [0, 6, -4], fov: 55 },
      build: ({ K, scene }) => { const s = salle(K, scene); const cr = K.crowd(60, { area: [-5.5, 5.5, -6, 3], face: Math.PI, spread: 0.3, seed: 4, coats: [0x1f1c1a, 0x5a1f22, 0x2f3b4f, 0xe8dcc0] }); cr.children.forEach(p => p.position.y = 0.1); scene.add(cr);
        return { update: (t) => cr.animate(t) }; } },
    { dur: 3.3, year: '1896', place: 'Au-dessus du plafond', amb: 'cave',
      fr: 'Là-haut, des <g>contrepoids</g> le retiennent.', en: 'Up above, counterweights hold it up.',
      cam: { from: [-3.5, 1.6, 4.5], to: [-2.5, 1.8, 3.5], look: [1.0, 1.6, 0], fov: 52 },
      build: ({ K, scene }) => { const a = attic(K, scene); return { update: (t) => { a.weight.position.y = 1.2 + Math.sin(t * 2) * 0.02; } }; } },
    { dur: 3.0, year: '1896', place: 'Au-dessus du plafond', amb: 'cave', sfx: [[1.0, 'crack']],
      fr: 'Soudain, un câble <g>cède.</g>', en: 'Suddenly, a cable snaps.',
      cam: { from: [4.6, 2.6, 3.4], to: [4.2, 2.4, 3.0], look: [2.2, 1.2, 0], fov: 48, shake: 0.02 },
      build: ({ K, scene }) => { const a = attic(K, scene); scene.add(K.box(1.3, 0.22, 1.3, 0xffd890, 2.2, 0.01, 0, { emissive: 0xffc870, ei: 1.5 })); const spark = K.pointLight(scene, 0xffe0a0, 0, 2.2, 3.4, 0.3, 4);
        return { update: (t) => { const f = t > 1.0; a.cw.visible = !f; spark.intensity = f ? Math.max(0, 8 - (t - 1) * 12) : 0; a.weight.position.y = f ? 1.2 - Math.pow(t - 1, 2) * 2.2 : 1.2; } }; } },
    { dur: 3.2, year: '1896', place: '20 mai · pendant le spectacle', amb: 'theater', sfx: [[0.5, 'boom'], [0.7, 'gasp']],
      fr: 'Le contrepoids <g>traverse le plafond.</g>', en: 'The counterweight crashes through the ceiling.',
      cam: { from: [8, 3, 8], to: [7, 3.5, 7], look: [3, 8, -2], fov: 55, shake: 0.06 },
      build: ({ K, scene }) => { salle(K, scene, {}); const w = K.box(0.9, 1.3, 0.9, 0x4a4a4e, 6.5, 13, -3); scene.add(w);
        const debris = []; for (let i = 0; i < 14; i++) { const d = K.box(0.2 + (i % 3) * 0.1, 0.1, 0.2, 0xd8b88a, 6.5, 13, -3); debris.push(d); scene.add(d); }
        return { update: (t) => { const k = Math.max(0, t - 0.4); w.position.y = 13 - k * k * 9; w.rotation.z = k * 0.8; debris.forEach((d, i) => { d.position.set(6.5 + Math.cos(i) * k * 1.4, 13 - k * k * (7 + i * 0.3), -3 + Math.sin(i * 2) * k * 1.4); d.rotation.set(k * i, k * 2, 0); }); } }; } },
    { dur: 3.3, year: '1896', place: '20 mai · Opéra Garnier', amb: 'crowd', sfx: [[0.2, 'gasp']],
      fr: 'Une spectatrice, concierge, est <g>tuée.</g>', en: 'A woman in the audience, a concierge, is killed.',
      cam: { from: [3, 6.5, 4], to: [2.5, 6.2, 3.2], look: [6.8, 5.0, -4.5], fov: 50 },
      build: ({ K, scene }) => { salle(K, scene); scene.add(K.box(1.4, 0.5, 1.4, 0x3a3a3c, 7.0, 5.3, -5.5)); const dust = K.dust(220, [3, 3, 3], 0xe8d8b8, 9); dust.position.set(7, 5.5, -5.5); dust.material.size = 0.06; dust.material.opacity = .8; scene.add(dust);
        return { update: (t) => dust.animate(t * 6) }; } },
    { dur: 3.3, year: '1896', place: 'Le lendemain · les journaux', amb: 'street', sfx: [[0.4, 'paper']],
      speaker: 'UN CRIEUR DE JOURNAUX', fr: '« Le <g>lustre</g> a tué ! »', en: '“The chandelier killed someone!”',
      cam: { from: [0.5, 1.7, 3.2], to: [0.3, 1.6, 2.5], look: [0, 1.2, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xc8c6be, fogColor: 0xc8c6be, near: 10, far: 40, hemi: 1.3, sun: 2.0, sunPos: [-5, 10, 8], shadowSize: 8 });
        scene.add(K.ground(0x9a8f80)); for (let x = -12; x <= 12; x += 6) { const b = K.building(5.5, 9, 4, 0xd8cbb2); K.at(b, x, 0, -8); scene.add(b); }
        const crier = K.person({ coat: 0x5a4636, hat: 'cap' }); K.at(crier, 0.2, 0, 0, -0.2); scene.add(crier);
        const paper = K.plane(0.5, 0.7, K.paperTex([{ t: 'LE PETIT JOURNAL', bold: true, size: 64 }, { t: '', size: 30 }, { t: 'Catastrophe', size: 80, bold: true }, { t: 'à l’Opéra', size: 80, bold: true }, { t: '', size: 30 }, { t: 'Le contrepoids du lustre', size: 46 }, { t: 'tombe sur le public', size: 46 }], { top: 110 }), -0.35, 1.25, 0.35);
        paper.rotation.y = 0.2; scene.add(paper);
        return { update: (t) => crier.pose({ armL: -1.5, armR: -2.6 + Math.sin(t * 6) * 0.3 }) }; } },
    { dur: 3.4, year: '2026', place: 'Opéra Garnier', amb: 'theater',
      fr: 'Il est toujours là, <g>au-dessus de toi.</g>', en: 'It still hangs there, right above you.',
      cam: { from: [0, 1.4, 2], to: [0, 1.4, 1.0], look: [0, 12, -0.5], fov: 62 },
      build: ({ K, scene }) => { const s = salle(K, scene); return { update: (t) => { s.ch.rotation.y = t * 0.05; } }; } },
  ],
  end: { kicker: 'PARTIE 2', q: 'Quel roman est né <i>de ce soir-là</i> ?' },
};
