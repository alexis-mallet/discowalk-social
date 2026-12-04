// Et si tu travaillais avec Marie Curie ? (décembre 1898, hangar de la rue Lhomond)
// Sources : Wikipédia « Marie Curie », « Radium » ; BnF (manuscrits conservés dans des boîtes plombées).
const marie = (K) => K.person({ coat: 0x2b2622, female: true, dress: true, hairColor: 0x6a5a48, apron: true });
const pierre = (K) => K.person({ coat: 0x2b2622, beard: true, hairColor: 0x4a3a2a });

function hangar(K, scene, o = {}) {
  const night = !!o.night;
  K.world(scene, { bg: night ? 0x0b0e12 : 0x8a9096, fogColor: night ? 0x0b0e12 : 0x8a9096, near: 8, far: 24, hemi: night ? 0.15 : 1.2, sun: night ? 0.05 : 1.6, sunPos: [-3, 9, 2], shadowSize: 8, skyLight: night ? 0x5a6a80 : 0xe8eef2 });
  scene.add(K.box(14, 0.1, 12, 0x6a6258, 0, -0.05, 0));
  scene.add(K.box(10, 4, 0.2, 0x8a7a66, 0, 2, -4)); scene.add(K.box(0.2, 4, 8, 0x8a7a66, -5, 2, 0)); scene.add(K.box(0.2, 4, 8, 0x8a7a66, 5, 2, 0));
  for (let x = -4.5; x <= 4.5; x += 1.5) scene.add(K.box(0.12, 0.12, 8, 0x4a3a2c, x, 4.2, 0));
  for (let x = -4.5; x < 4.5; x += 1.5) scene.add(K.box(1.35, 0.03, 7.8, 0xc9d8de, x + 0.75, 4.25, 0, { opacity: 0.35, rough: .2 }));
  const t = K.table(3, 1.0); K.at(t, 1.5, 0, -2.6); scene.add(t);
  const tubes = []; for (let i = 0; i < 7; i++) { const tb = K.cyl(0.04, 0.04, 0.3, 0x9ef0ff, 0.6 + i * 0.25, 0.94, -2.6, 8, { emissive: 0x7ef0ff, ei: night ? 2.5 : 0.05 }); tubes.push(tb); scene.add(tb); }
  scene.add(K.box(0.4, 0.5, 0.4, 0x6a4a3a, 2.8, 1.05, -2.6));
  const pot = K.group(K.cyl(0.55, 0.45, 0.8, 0x3a3532, 0, 0.6, 0, 12, { metal: .5, rough: .5 }), K.cyl(0.5, 0.5, 0.05, 0x6a5a3a, 0, 0.98, 0, 12), K.cyl(0.6, 0.6, 0.2, 0x8a3a1a, 0, 0.1, 0, 10, { emissive: night ? 0 : 0xff5a10, ei: 0.8 }));
  K.at(pot, -2.2, 0, -1.2); scene.add(pot);
  for (let i = 0; i < 6; i++) scene.add(K.box(0.6, 0.5, 0.6, 0x6a5a48, -4.3, 0.25 + Math.floor(i / 3) * 0.5, -3.4 + (i % 3) * 0.7));
  const steam = K.dust(120, [1, 2.5, 1], 0xe8e8e8, 4); steam.position.set(-2.2, 1, -1.2); steam.material.size = 0.08; steam.material.opacity = 0.4; steam.visible = !night; scene.add(steam);
  if (night) { K.pointLight(scene, 0x7ef0ff, 5, 1.4, 1.3, -2.3, 4); }
  else K.pointLight(scene, 0xff8a40, 4, -2.2, 1.2, -1.2, 4);
  return { tubes, pot, steam };
}

export default {
  id: 'curie1898',
  hook: 'Et si tu découvrais <g>le radium</g> dans un hangar qui fuit ?',
  shots: [
    { dur: 3.0, year: '1898', place: 'Rue Lhomond · le hangar', amb: 'fire',
      cam: { from: [-0.2, 1.5, 2.6], to: [-0.8, 1.45, 1.6], look: [-2.2, 0.75, -1.7], fov: 50 },
      build: ({ K, scene }) => { const s = hangar(K, scene); const m = marie(K); K.at(m, -2.2, 0, -2.05, 0); scene.add(m); const rod = K.cyl(0.025, 0.025, 1.7, 0x3a3a3a, 0, 0, 0, 5); scene.add(rod);
        return { update: (t) => { s.steam.animate(t * 8); const a = t * 2.2; rod.position.set(-2.2 + Math.cos(a) * 0.2, 1.3, -1.2 + Math.sin(a) * 0.2); rod.rotation.x = -0.35; m.pose({ armR: -1.5 + Math.sin(a) * 0.2, armL: -1.4 + Math.sin(a) * 0.2 }); } }; } },
    { dur: 3.2, year: '1898', place: 'Rue Lhomond · le hangar', amb: 'wind',
      fr: 'Un hangar glacial dont le toit <g>fuit.</g>', en: 'A freezing shed with a leaking roof.',
      cam: { from: [4, 3.2, 5], to: [3, 2.8, 4], look: [0, 1.5, -2], fov: 55 },
      build: ({ K, scene }) => { const s = hangar(K, scene); const drops = []; for (let i = 0; i < 12; i++) { const d = K.box(0.02, 0.12, 0.02, 0x9fb8c8, -3 + (i % 4) * 2, 4, -2 + Math.floor(i / 4)); drops.push(d); scene.add(d); }
        const p = pierre(K); K.at(p, 2.2, 0, -1.6, -0.3); scene.add(p);
        return { update: (t) => { s.steam.animate(t * 8); drops.forEach((d, i) => d.position.y = 4 - ((t * 3 + i * 0.37) % 4)); } }; } },
    { dur: 3.3, year: '1898', place: 'Rue Lhomond · le hangar', amb: 'fire',
      fr: 'Elle remue des chaudrons de <g>minerai</g> bouillant.', en: 'She stirs vats of boiling ore.',
      cam: { from: [-0.4, 1.9, 0.8], to: [-0.8, 1.8, 0.4], look: [-2.2, 1.0, -1.2], fov: 48 },
      build: ({ K, scene }) => { const s = hangar(K, scene); const m = marie(K); K.at(m, -2.2, 0, -2.05, 0); scene.add(m); const rod = K.cyl(0.025, 0.025, 1.7, 0x3a3a3a, 0, 0, 0, 5); scene.add(rod);
        return { update: (t) => { s.steam.animate(t * 8); const a = t * 2.2; rod.position.set(-2.2 + Math.cos(a) * 0.2, 1.3, -1.2 + Math.sin(a) * 0.2); rod.rotation.x = -0.35; m.pose({ armR: -1.5 + Math.sin(a) * 0.2, armL: -1.4 + Math.sin(a) * 0.2 }); } }; } },
    { dur: 3.2, year: '1898', place: 'Rue Lhomond · le hangar', amb: 'fire',
      fr: 'Avec une barre de fer <g>aussi grande qu’elle.</g>', en: 'With an iron rod almost as tall as she is.',
      cam: { from: [-3.6, 1.0, 1.2], to: [-3.4, 1.1, 0.8], look: [-2.0, 1.2, -1.0], fov: 46 },
      build: ({ K, scene }) => { const s = hangar(K, scene); const m = marie(K); K.at(m, -2.2, 0, -2.05, 0); scene.add(m); const rod = K.cyl(0.03, 0.03, 1.7, 0x3a3a3a, 0, 0, 0, 5); scene.add(rod);
        return { update: (t) => { s.steam.animate(t * 8); const a = t * 2.2; rod.position.set(-2.2 + Math.cos(a) * 0.2, 1.3, -1.2 + Math.sin(a) * 0.2); rod.rotation.x = -0.35; m.pose({ armR: -1.5 + Math.sin(a) * 0.2, armL: -1.4 + Math.sin(a) * 0.2 }); } }; } },
    { dur: 3.3, year: '1898', place: '26 décembre · Académie des sciences', amb: 'theater', sfx: [[0.5, 'paper']],
      fr: 'Le 26 décembre, ils annoncent <g>le radium.</g>', en: 'On 26 December, they announce radium.',
      cam: { from: [0, 2.4, 6], to: [0, 2.2, 4.6], look: [0, 1.8, -2], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x3a2a20, fogColor: 0x3a2a20, near: 8, far: 22, hemi: 1.2, sun: 1.6, sunPos: [0, 9, 6], shadowSize: 9 });
        scene.add(K.room({ w: 12, d: 10, h: 6, wall: 0x6a4a32, floor: 0x5a3a26 }));
        scene.add(K.box(4, 1.0, 1.0, K.C.wood2, 0, 0.5, -3)); const bd = K.plane(3.2, 1.8, K.paperTex([{ t: 'Sur une nouvelle substance', size: 52, italic: true }, { t: 'fortement radio-active', size: 52, italic: true }, { t: 'RADIUM', bold: true, size: 120, color: '#2a4a5a' }], { w: 1024, h: 576, top: 140, bg: '#e8dcc0' }), 0, 3.0, -4.85); scene.add(bd);
        const pr = K.crowd(16, { area: [-4.5, 4.5, -1, 3.5], face: Math.PI, spread: 0.4, seed: 7, coats: [0x1f1c1a, 0x2a2a2a, 0x3a3532], hats: ['none'] }); pr.children.forEach(p => p.userData.head.add(K.box(0.3, 0.12, 0.06, 0xd8d2c6, 0, -0.02, 0.16))); scene.add(pr);
        const p = pierre(K); K.at(p, 0.4, 0, -2.2, 0); scene.add(p);
        K.pointLight(scene, 0xffe0b0, 6, 0, 4, -1, 10, true);
        return { update: (t) => p.pose({ armR: -1.4 + Math.sin(t * 3) * 0.3 }) }; } },
    { dur: 3.3, year: '1902', place: 'Le hangar · la nuit', amb: 'silence', sfx: [[0.4, 'door']],
      fr: 'La nuit, les tubes <g>brillent</g> dans le noir.', en: 'At night, the tubes glow in the dark.',
      cam: { from: [2.4, 1.5, 1.2], to: [2.0, 1.3, 0.2], look: [1.3, 0.95, -2.6], fov: 46 },
      build: ({ K, scene }) => { const s = hangar(K, scene, { night: true }); const m = marie(K); K.at(m, 1.2, 0, -1.2, Math.PI); scene.add(m);
        return { update: (t) => s.tubes.forEach((tb, i) => tb.material.emissiveIntensity = 2.2 + Math.sin(t * 2 + i) * 0.3) }; } },
    { dur: 3.3, year: '1902', place: 'Le hangar · la nuit', amb: 'silence',
      speaker: 'MARIE CURIE', fr: '« Comme des lueurs <g>féeriques.</g> »', en: '“Like faint, fairy lights.”',
      cam: { from: [1.4, 1.2, -1.6], to: [1.4, 1.1, -1.9], look: [1.4, 0.95, -2.6], fov: 42 },
      build: ({ K, scene }) => { const s = hangar(K, scene, { night: true }); return { update: (t) => s.tubes.forEach((tb, i) => tb.material.emissiveIntensity = 2.2 + Math.sin(t * 2 + i) * 0.3) }; } },
    { dur: 3.3, year: '1903', place: 'Le hangar', amb: 'room', sfx: [[0.3, 'clock']],
      fr: 'Personne ne sait encore que c’est <g>dangereux.</g>', en: 'No one knows yet that it is dangerous.',
      cam: { from: [-0.4, 1.5, 0.6], to: [0.1, 1.45, 0.1], look: [1.3, 1.0, -2.6], fov: 46 },
      build: ({ K, scene }) => { hangar(K, scene); const m = marie(K); K.at(m, 1.2, 0, -1.9, Math.PI); scene.add(m); const tb = K.cyl(0.04, 0.04, 0.3, 0x9ef0ff, 0, 0, 0, 8, { emissive: 0x7ef0ff, ei: 0.8 }); scene.add(tb);
        return { update: (t) => { m.pose({ armR: -1.3 }); tb.position.set(1.0, 1.3, -1.55); } }; } },
    { dur: 3.6, year: '2026', place: 'BnF · réserve des manuscrits', amb: 'room',
      fr: 'Ses cahiers sont encore <g>radioactifs.</g>', en: 'Her notebooks are still radioactive.',
      cam: { from: [0.2, 1.9, 1.0], to: [0.1, 1.6, 0.6], look: [0, 1.0, -0.05], fov: 46 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x2a2e33, fogColor: 0x2a2e33, near: 6, far: 16, hemi: 1.2, sun: 1.4, sunPos: [2, 6, 3], shadowSize: 5 });
        scene.add(K.room({ w: 6, d: 5, h: 3, wall: 0x5a6068, floor: 0x4a4e54, planks: false }));
        const t = K.table(1.6, 0.9, 0x8a8d92); scene.add(t);
        const boxL = K.group(K.box(0.7, 0.25, 0.5, 0x7a7e84, 0, 0.92, 0, { metal: .6, rough: .4 })); scene.add(boxL);
        const lid = K.box(0.72, 0.04, 0.52, 0x8a8e94, 0, 1.06, 0, { metal: .6, rough: .4 }); scene.add(lid);
        const book = K.plane(0.5, 0.36, K.paperTex([{ t: 'Pechblende  ·  1899', italic: true, size: 70, align: 'left' }, { t: 'Ra  226  —  ~~~~~~~', size: 60, align: 'left' }, { t: '~~~~~~~~~~~~~~~', size: 60, align: 'left' }, { t: '~~~~~~~~~~~', size: 60, align: 'left' }], { w: 1024, h: 740, top: 150, bg: '#e6d6b4' }), 0, 1.06, 0); book.rotation.x = -Math.PI / 2; scene.add(book);
        const sign = K.plane(0.5, 0.5, K.canvasTex(256, 256, (g, W, H) => { g.fillStyle = '#f0c030'; g.fillRect(0, 0, W, H); g.fillStyle = '#111'; g.beginPath(); g.arc(W / 2, H / 2, 22, 0, 7); g.fill(); for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(W / 2, H / 2); g.arc(W / 2, H / 2, 100, i * 2.094 - 0.52, i * 2.094 + 0.52); g.fill(); } }), 0, 1.8, -2.4); scene.add(sign);
        const hands = K.group(K.box(0.14, 0.1, 0.22, 0xf3efe7, -0.25, 1.05, 0.35, { round: .04 }), K.box(0.14, 0.1, 0.22, 0xf3efe7, 0.25, 1.05, 0.35, { round: .04 })); scene.add(hands);
        K.pointLight(scene, 0xfff0d8, 4, 0, 2.4, 0.5, 6, true);
        return { update: (t) => { const k = K.ease(K.seg(t, 0.4, 1.8)); lid.position.set(0, 1.06 + k * 0.3, -k * 0.35); lid.rotation.x = -k * 0.9; } }; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu les ouvrirais, <i>ces cahiers</i> ?' },
};
