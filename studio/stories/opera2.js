// Et si tu écrivais Le Fantôme de l'Opéra ? — Partie 2
// Sources : Wikipédia « Le Fantôme de l'Opéra », « Palais Garnier » (lac souterrain, loge n° 5).
import { salle } from './_opera.js';

function bureau(K, scene) {
  K.world(scene, { bg: 0x241811, fogColor: 0x241811, near: 6, far: 16, hemi: 1.0, sun: 1.2, sunPos: [-3, 6, 3], shadowSize: 6 });
  scene.add(K.room({ w: 5, d: 4.5, h: 3.2, wall: 0x5a3f2c, floor: 0x5a3a26 }));
  K.windowOn(scene, -1.0, 1.9, -2.18, 1.0, 1.5, 0, 0x8fa3b8);
  const t = K.table(1.6, 0.9); K.at(t, 0, 0, -0.6); scene.add(t);
  const lamp = K.group(K.cyl(0.08, 0.12, 0.3, K.C.gold, 0, 0.95, 0, 8), K.cyl(0.12, 0.2, 0.18, 0x3f6a4a, 0, 1.15, 0, 10, { emissive: 0x6a8a5a, ei: .3 })); K.at(lamp, 0.55, 0, -0.75); scene.add(lamp);
  K.pointLight(scene, 0xffd08a, 6, 0.5, 1.4, -0.5, 6, true);
  const writer = K.person({ coat: 0x2b2622, hat: 'none', hairColor: 0x2a2018 }); K.at(writer, 0, -0.18, 0.15, Math.PI); writer.pose({ sit: true, armL: -1.2, armR: -1.2, nod: 0.3 }); scene.add(writer);
  const ch = K.chair(); K.at(ch, 0, 0, 0.35, Math.PI); scene.add(ch);
  const paper = K.plane(0.36, 0.48, K.paperTex([{ t: 'Le Fantôme', italic: true, bold: true, size: 84 }, { t: 'de l’Opéra', italic: true, bold: true, size: 84 }, { t: '', size: 40 }, { t: '~~~~~~~~~~~~', size: 56 }, { t: '~~~~~~~~~~', size: 56 }, { t: '~~~~~~~~~~~', size: 56 }], { top: 160 }));
  K.at(paper, 0, 0.8, -0.45); paper.rotation.x = -Math.PI / 2; scene.add(paper);
  return { writer, paper };
}

function phantom(K, scene) {
  K.world(scene, { bg: 0x1a0c0c, fogColor: 0x1a0c0c, near: 4, far: 12, hemi: 0.7, sun: 0.8, sunPos: [2, 6, 3], shadowSize: 4 });
  scene.add(K.box(16, 9, 0.3, 0x5e1416, 0, 4.5, -2.0)); scene.add(K.box(16, 0.1, 10, 0x2a1412, 0, -0.05, 0));
  const ph = K.person({ coat: 0x111111, hat: 'top', hatColor: 0x111111, cape: 0x111111, mustache: false }); scene.add(ph);
  ph.userData.head.add(K.box(0.2, 0.3, 0.05, 0xf3efe7, 0.08, 0.14, 0.19));
  K.pointLight(scene, 0xffb060, 7, 0.9, 1.4, 1.4, 5, true); K.pointLight(scene, 0xff8a50, 3, -1.2, 2.2, -1.0, 4);
  return ph;
}

export default {
  id: 'opera2', part: 2,
  hook: 'Et si tu écrivais <g>Le Fantôme de l’Opéra</g> ?',
  shots: [
    { dur: 3.0, year: '1909', place: 'Paris · ton bureau', amb: 'room',
      cam: { from: [0.3, 1.5, 3.2], to: [0.1, 1.6, 2.3], look: [0, 1.25, 0], fov: 45 },
      build: ({ K, scene }) => { const ph = phantom(K, scene); return { update: (t) => ph.pose({ look: Math.sin(t) * 0.15 }) }; } },
    { dur: 3.2, year: '1909', place: 'Paris · ton bureau', amb: 'room',
      fr: 'Tu es Gaston Leroux, <g>journaliste.</g>', en: 'You are Gaston Leroux, a reporter.',
      cam: { from: [2.0, 1.7, 2.4], to: [1.6, 1.6, 1.9], look: [0, 1.0, -0.2], fov: 50 },
      build: ({ K, scene }) => { const b = bureau(K, scene); return { update: (t) => b.writer.pose({ sit: true, armL: -1.2, armR: -1.25 + Math.sin(t * 9) * 0.05, nod: 0.3 }) }; } },
    { dur: 3.3, year: '1896', place: 'Souvenir · Opéra Garnier', amb: 'theater', sfx: [[0.3, 'boom']],
      fr: 'Tu repenses au <g>lustre</g> qui a tué en 1896.', en: 'You remember the chandelier accident of 1896.',
      cam: { from: [0, 1.4, 4], to: [0, 1.6, 2.5], look: [0, 11, -0.5], fov: 60 },
      build: ({ K, scene }) => { const s = salle(K, scene); return { update: (t) => { s.ch.rotation.z = Math.sin(t * 3) * 0.02; s.glow.intensity = 30 * (0.7 + 0.3 * Math.abs(Math.sin(t * 17))); } }; } },
    { dur: 3.3, year: '1909', place: 'Sous l’Opéra', amb: 'cave',
      fr: 'Sous l’Opéra dort un <g>lac</g> artificiel.', en: 'Under the Opera lies an artificial lake.',
      cam: { from: [-3, 1.4, 6], to: [-1.5, 1.2, 3.5], look: [0, 0.4, -4], fov: 55 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x16202a, fogColor: 0x16202a, near: 6, far: 22, hemi: 1.6, sun: 1.0, sunPos: [0, 8, 2], shadowSize: 8, skyLight: 0x9ab0c0 }); for (let z = -12; z <= 2; z += 7) { K.pointLight(scene, 0xffb060, 4, -3.5, 3, z, 8); K.pointLight(scene, 0xffb060, 4, 3.5, 3, z, 8); }
        const w = K.box(20, 0.1, 24, 0x2a4a58, 0, 0, -4, { rough: 0.15, metal: 0.3 }); scene.add(w);
        for (let z = -14; z <= 4; z += 3.5) for (const x of [-4, 4]) { scene.add(K.box(0.8, 6, 0.8, 0x6a6258, x, 2.5, z)); const a = K.box(8.8, 0.6, 0.8, 0x6a6258, 0, 5.2, z); scene.add(a); }
        const boat = K.group(K.box(0.8, 0.25, 2.0, 0x3a2a1c, 0, 0.12, 0), K.box(0.06, 0.06, 1.4, 0x6a4a2a, 0.5, 0.35, 0.2)); K.at(boat, 0.6, 0, -2); scene.add(boat);
        const candle = K.pointLight(scene, 0xffb060, 6, 0.6, 1.0, -2, 7, true);
        return { update: (t) => { boat.position.z = -2 + t * 0.4; boat.rotation.z = Math.sin(t * 1.5) * 0.04; candle.position.z = boat.position.z; candle.intensity = 6 + Math.sin(t * 23) * 0.8; } }; } },
    { dur: 3.3, year: '1909', place: 'Ton roman', amb: 'cave',
      fr: 'Tu y caches un génie <g>masqué.</g>', en: 'You hide a masked genius down there.',
      cam: { from: [0, 1.6, 2.4], to: [0, 1.65, 1.6], look: [0, 1.55, 0], fov: 45 },
      build: ({ K, scene }) => { const ph = phantom(K, scene); return { update: (t) => ph.pose({ look: Math.sin(t) * 0.15 }) }; } },
    { dur: 3.3, year: '1909', place: 'Ton roman', amb: 'theater',
      speaker: 'LE FANTÔME', fr: '« Gardez-moi la <g>loge n° 5.</g> »', en: '“Keep box number 5 for me.”',
      cam: { from: [-7.2, 4.4, 4.2], to: [-8.0, 4.3, 3.4], look: [-10.9, 3.8, 1.8], fov: 50 },
      build: ({ K, scene }) => { salle(K, scene, { crowdBalc: false }); const n = K.plane(0.8, 0.5, K.canvasTex(320, 200, (g, W, H) => { g.fillStyle = '#b08a3e'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a1a0e'; g.font = 'bold 120px Liberation Serif'; g.textAlign = 'center'; g.fillText('5', W / 2, 150); }), -10.4, 4.5, 2.2); n.lookAt(0, 4.5, 0); scene.add(n);
        const ph = K.person({ coat: 0x111111, hat: 'top', hatColor: 0x111111, cape: 0x111111, mustache: false }); K.at(ph, -11.3, 2.0, 1.6); ph.lookAt(0, 2.0, 0); scene.add(ph);
        return {}; } },
    { dur: 3.3, year: '1910', place: 'Paris · librairies', amb: 'street', sfx: [[0.3, 'paper']],
      fr: 'Ton roman sort en 1910. <g>Hollywood</g> l’adapte en 1925.', en: 'Your novel comes out in 1910. Hollywood films it in 1925.',
      cam: { from: [0, 1.4, 2.6], to: [0, 1.35, 2.0], look: [0, 1.0, 0], fov: 45 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x3a2a20, fogColor: 0x3a2a20, near: 6, far: 16, hemi: 1.2, sun: 1.6, sunPos: [2, 6, 4], shadowSize: 5 });
        scene.add(K.room({ w: 6, d: 4, h: 3, wall: 0x6a4a32, floor: 0x5a3a26 }));
        for (let i = 0; i < 3; i++) { const sh = K.box(5.6, 0.06, 0.5, K.C.wood, 0, 0.9 + i * 0.6, -1.7); scene.add(sh); for (let b = 0; b < 26; b++) scene.add(K.box(0.12, 0.42, 0.34, [0x8e2f2a, 0x2f3b4f, 0x3f5a3a, 0x6b4a32][(b + i) % 4], -2.6 + b * 0.2, 1.14 + i * 0.6, -1.7)); }
        const tbl = K.table(1.4, 0.7); K.at(tbl, 0, 0, 0); scene.add(tbl);
        const books = []; for (let i = 0; i < 9; i++) { const b = K.box(0.36, 0.06, 0.5, 0xb83a32, (i % 3 - 1) * 0.42, 0.82 + Math.floor(i / 3) * 0.065, 0); books.push(b); scene.add(b); }
        K.pointLight(scene, 0xffd8a0, 5, 0, 2.2, 1, 6, true);
        return { update: (t) => books.forEach((b, i) => b.visible = t > i * 0.18) }; } },
    { dur: 3.5, year: '2026', place: 'Opéra Garnier · loge n° 5', amb: 'theater',
      fr: 'La loge 5 porte toujours <g>son nom.</g>', en: 'Box 5 still bears his name.',
      cam: { from: [-6.5, 4.6, 4.2], to: [-7.6, 4.6, 3.2], look: [-10.4, 4.5, 2.2], fov: 45 },
      build: ({ K, scene }) => { salle(K, scene, { crowdBalc: false }); const n = K.plane(1.1, 0.5, K.canvasTex(440, 200, (g, W, H) => { g.fillStyle = '#b08a3e'; g.fillRect(0, 0, W, H); g.fillStyle = '#2a1a0e'; g.font = 'bold 34px Liberation Serif'; g.textAlign = 'center'; g.fillText('LOGE DU', W / 2, 60); g.fillText('FANTÔME', W / 2, 105); g.fillText('DE L’OPÉRA', W / 2, 150); }), -10.4, 4.5, 2.2); n.lookAt(0, 4.5, 0); scene.add(n);
        return {}; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu oserais t’asseoir <i>dans la loge 5</i> ?' },
};
