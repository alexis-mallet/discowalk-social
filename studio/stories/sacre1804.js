// Et si tu assistais au sacre de Napoléon ? (2 décembre 1804)
// Sources : Wikipédia « Sacre de Napoléon Ier », « Le Sacre de Napoléon (David) », Louvre.
const napo = (K) => K.person({ coat: 0x7a1f2a, pants: 0xf0ead8, hat: 'laurel', mustache: false, cape: 0x8e2230, sash: K.C.gold, hairColor: 0x2b211b });
const pope = (K) => K.person({ coat: 0xf3efe7, pants: 0xf3efe7, hat: 'mitre', mustache: false, cape: 0xc9a24a, hairColor: 0xbdb7ad });
const josephine = (K) => K.person({ coat: 0xf3efe7, female: true, dress: true, cape: 0x8e2230, hairColor: 0x3a2a1c });

const sacrePainting = (K, hi) => K.bigCanvas(9.8, 6.2, (g, W, H) => {
  const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#2b2219'); gr.addColorStop(1, '#5c4430'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
  g.fillStyle = '#4a3a2a'; for (let i = 0; i < 6; i++) g.fillRect(W * (0.06 + i * 0.17), 0, W * 0.05, H * 0.55);
  g.fillStyle = 'rgba(255,220,150,.16)'; g.beginPath(); g.moveTo(W * .1, 0); g.lineTo(W * .45, 0); g.lineTo(W * .62, H); g.lineTo(W * .3, H); g.fill();
  g.fillStyle = '#6a4a2a'; g.fillRect(W * .38, H * .2, W * .24, H * .12); g.fillStyle = '#e2b04a'; g.fillRect(W * .38, H * .31, W * .24, H * .015);
  const fig = (x, y, s, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, s * .38, s, 0, 0, 7); g.fill(); g.fillStyle = '#e4c39a'; g.beginPath(); g.arc(x, y - s * 1.1, s * .25, 0, 7); g.fill(); };
  fig(W * .44, H * .27, H * .05, '#5a3a5a'); fig(W * .5, H * .265, H * .055, '#d9c7a4'); fig(W * .56, H * .27, H * .05, '#3a2a40');
  for (let i = 0; i < 26; i++) fig(W * (0.05 + (i % 13) * 0.075), H * (0.5 + Math.floor(i / 13) * 0.12), H * .08, ['#3a2a20', '#6b1f22', '#2e3550', '#d8cdb8', '#4a3a2a'][i % 5]);
  fig(W * .55, H * .72, H * .15, '#8e2230'); fig(W * .46, H * .86, H * .12, '#f1ead6'); fig(W * .74, H * .7, H * .13, '#f1ead6');
  g.fillStyle = '#e2b04a'; g.beginPath(); g.arc(W * .55, H * .55, H * .025, 0, 7); g.fill();
  if (hi) { g.strokeStyle = '#f0c05a'; g.lineWidth = 12; g.beginPath(); g.arc(W * .5, H * .245, H * .1, 0, 7); g.stroke(); }
});

function cathedral(K, scene, o = {}) {
  K.world(scene, { bg: 0x2b241f, fogColor: 0x2b241f, near: 10, far: 40, hemi: 1.0, sun: 2.0, sunPos: [-6, 14, 6], shadowSize: 14, skyLight: 0xfff0d8 });
  K.nave(scene, { len: 34 });
  const altar = K.group(K.box(7, 0.4, 4, 0xd8ccb4, 0, 0.2, 0), K.box(5, 0.4, 3, 0xd8ccb4, 0, 0.6, -0.3), K.box(3.4, 0.05, 2.4, 0x8e2f2a, 0, 0.82, -0.3));
  K.at(altar, 0, 0, -10); scene.add(altar);
  const throne = K.group(K.box(1.0, 0.5, 0.8, K.C.gold, 0, 0.25, 0, { metal: .4, rough: .4 }), K.box(1.0, 1.6, 0.15, 0x7a1f2a, 0, 1.0, -0.35), K.box(1.1, 0.12, 0.2, K.C.gold, 0, 1.85, -0.35, { metal: .4 }));
  K.at(throne, -2.6, 0.8, -11); scene.add(throne);
  if (o.crowd !== false) { scene.add(K.crowd(16, { area: [-7.5, -1.6, -6, 6], face: Math.PI / 2, seed: 2, coats: [0x2a2a3a, 0x5a1f22, 0x2f3b4f, 0x3a2e24, 0xd8cdb8] })); scene.add(K.crowd(16, { area: [1.6, 7.5, -6, 6], face: -Math.PI / 2, seed: 3, coats: [0x2a2a3a, 0x5a1f22, 0x2f3b4f, 0x3a2e24, 0xd8cdb8] })); }
  for (let i = 0; i < 6; i++) K.pointLight(scene, 0xffd08a, 6, i % 2 ? 3 : -3, 4, -12 + i * 4, 9, i === 1);
  return { altar, throne };
}

export default {
  id: 'sacre1804',
  hook: 'Et si tu assistais au <g>sacre de Napoléon</g> ?',
  shots: [
    { dur: 3.0, year: '1804', place: '2 décembre · Notre-Dame', amb: 'crowd',
      cam: { from: [0, 2.2, -2.5], to: [0, 2.3, -5.2], look: [0, 1.3, -9.6], fov: 50 },
      build: ({ K, scene }) => { const s = cathedral(K, scene); const n = napo(K); K.at(n, 0, 0.8, -9.3, 0); scene.add(n); return {}; } },
    { dur: 3.4, year: '1804', place: 'Parvis de Notre-Dame', amb: 'street',
      fr: 'Sa façade est <g>cachée</g> par un faux décor.', en: 'Its facade is hidden behind a fake set.',
      cam: { from: [-9, 2, 40], to: [-5, 2.5, 33], look: [0, 11, 0], fov: 55 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xbfc6c4, fogColor: 0xbfc6c4, near: 30, far: 90, hemi: 1.3, sun: 2.2, sunPos: [-10, 20, 15], shadowSize: 22 });
        scene.add(K.ground(0xb9ad97)); scene.add(K.facadeND());
        const decor = K.group(K.box(12, 7, 2.5, 0xe9dcc0, 0, 3.5, 3.6), K.box(12.4, 0.6, 2.8, K.C.gold, 0, 7.2, 3.6, { metal: .3 }));
        for (const x of [-4.5, 0, 4.5]) decor.add(K.box(2.4, 5, 2.6, 0x3a2e24, x, 2.5, 3.65));
        for (let x = -5.5; x <= 5.5; x += 1.83) decor.add(K.cyl(0.25, 0.25, 6.8, 0xf3efe7, x, 3.4, 4.9, 8));
        decor.add(K.box(14, 0.05, 6, 0x8e2f2a, 0, 0.02, 8));
        scene.add(decor);
        const cr = K.crowd(30, { area: [-12, 12, 9, 18], face: Math.PI, seed: 5 }); scene.add(cr);
        return { update: (t) => cr.animate(t) }; } },
    { dur: 3.4, year: '1804', place: 'Notre-Dame · 9 h', amb: 'crowd',
      fr: 'Le <g>pape</g> est venu exprès de Rome.', en: 'The Pope came all the way from Rome.',
      cam: { from: [3.5, 1.8, -5.5], to: [2.8, 1.7, -7.2], look: [-2.6, 1.9, -11], fov: 48 },
      build: ({ K, scene }) => { cathedral(K, scene); const p = pope(K); K.at(p, -2.6, 1.1, -10.9, 0.3); p.pose({ sit: true, armL: -0.9, armR: -0.9 }); scene.add(p); return {}; } },
    { dur: 3.4, year: '1804', place: 'Notre-Dame · midi', amb: 'crowd', sfx: [[0.2, 'clock']],
      fr: 'Et c’est lui qui <g>attend Napoléon.</g>', en: 'And he is the one kept waiting.',
      cam: { from: [-1.0, 2.2, -6.0], to: [-1.6, 2.0, -7.6], look: [-2.6, 2.0, -11], fov: 44 },
      build: ({ K, scene }) => { cathedral(K, scene); const p = pope(K); K.at(p, -2.6, 1.1, -10.9, 0.3); scene.add(p);
        return { update: (t) => p.pose({ sit: true, armL: -0.9, armR: -0.9, look: Math.sin(t * 1.5) * 0.5, nod: -0.05 }) }; } },
    { dur: 3.4, year: '1804', place: 'Notre-Dame · le sacre', amb: 'crowd', sfx: [[1.4, 'gasp']],
      fr: 'Napoléon prend la <g>couronne…</g>', en: 'Napoleon picks up the crown…',
      cam: { from: [2.8, 2.5, -5.4], to: [2.2, 2.5, -6.3], look: [0, 2.7, -9.6], fov: 48 },
      build: ({ K, scene }) => { cathedral(K, scene);
        const n = napo(K); n.userData.head.children.filter(c => c.geometry?.type === 'TorusGeometry').forEach(c => c.visible = false); K.at(n, 0, 1.0, -9.6, Math.PI * 0.08); scene.add(n);
        const p = pope(K); K.at(p, -1.4, 1.0, -10.4, 0.5); scene.add(p);
        const crown = K.group(K.cyl(0.17, 0.15, 0.18, K.C.gold, 0, 0, 0, 8, { metal: .7, rough: .3 }), K.sphere(0.05, 0xb83a32, 0, 0.12, 0.15)); scene.add(crown);
        return { update: (t) => { const k = K.ease(K.seg(t, 0.3, 2.6)); n.pose({ armR: -1.2 - 1.6 * k, armL: -1.2 - 1.6 * k }); crown.position.set(0, 2.0 + k * 0.6, -9.1 + k * 0.4); p.pose({ armR: -0.4 }); } }; } },
    { dur: 3.4, year: '1804', place: 'Notre-Dame · le sacre', amb: 'crowd', sfx: [[0.6, 'gasp']],
      fr: '…et se la pose <g>lui-même</g> sur la tête.', en: '…and crowns himself.',
      cam: { from: [0.6, 3.0, -6.4], to: [0.4, 2.95, -7.0], look: [0, 2.75, -9.6], fov: 40 },
      build: ({ K, scene }) => { cathedral(K, scene);
        const n = napo(K); K.at(n, 0, 1.0, -9.6, 0); scene.add(n);
        const crown = K.group(K.cyl(0.2, 0.18, 0.2, K.C.gold, 0, 0, 0, 8, { metal: .7, rough: .3 }), K.sphere(0.05, 0xb83a32, 0, 0.13, 0.18)); scene.add(crown);
        return { update: (t) => { const k = K.ease(K.seg(t, 0.2, 1.4)); n.pose({ armR: -2.9 + 0.5 * k, armL: -2.9 + 0.5 * k }); crown.position.set(0, 3.45 - 0.42 * k, -9.6); } }; } },
    { dur: 3.4, year: '1804', place: 'Notre-Dame · le sacre', amb: 'crowd',
      speaker: 'NAPOLÉON', fr: '« À toi, <g>Joséphine.</g> »', en: '“Your turn, Joséphine.”',
      cam: { from: [3.8, 2.5, -5.8], to: [3.1, 2.4, -6.6], look: [0.2, 1.9, -9.2], fov: 48 },
      build: ({ K, scene }) => { cathedral(K, scene);
        const n = napo(K); K.at(n, 0.2, 1.0, -9.8, Math.PI * 0.9); scene.add(n);
        const j = josephine(K); K.at(j, 0.2, 0.62, -8.6, Math.PI); scene.add(j);
        const crown = K.cyl(0.13, 0.11, 0.12, K.C.gold, 0, 0, 0, 8, { metal: .7, rough: .3 }); scene.add(crown);
        return { update: (t) => { const k = K.ease(K.seg(t, 0.3, 2.2)); n.pose({ armR: -1.5 + 0.3 * k, armL: -1.5 + 0.3 * k, nod: 0.3 }); j.pose({ sit: true, nod: 0.2 }); crown.position.set(0.2, 2.5 - 0.15 * k, -9.1 + 0.25 * k); } }; } },
    { dur: 3.5, year: '2026', place: 'Louvre · salle Daru', amb: 'crowd',
      fr: 'David peint la scène sur <g>près de 10 m.</g>', en: 'David paints it nearly 10 m wide.',
      cam: { from: [-3, 2.2, 8], to: [1.5, 2.2, 6.5], look: [0, 3.6, -7.8], fov: 55 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x5a2f2a, fogColor: 0x5a2f2a, near: 14, far: 40, hemi: 1.3, sun: 1.6, sunPos: [0, 12, 10], shadowSize: 14 });
        scene.add(K.room({ w: 22, d: 16, h: 9, wall: 0x7a2f2c, floor: 0x9b8a72, planks: false }));
        const pa = sacrePainting(K, false); K.at(pa, 0, 4.4, -7.8); scene.add(pa);
        const cr = K.crowd(18, { area: [-6, 6, -4, 3], face: Math.PI, spread: 0.6, seed: 11 }); scene.add(cr);
        K.pointLight(scene, 0xfff0d8, 8, 0, 7, -3, 12);
        return {}; } },
    { dur: 3.6, year: '2026', place: 'Louvre · salle Daru', amb: 'crowd', sfx: [[0.8, 'stamp']],
      fr: 'Sa mère est dans le tableau… <g>elle n’était pas venue.</g>', en: 'His mother is in the painting… she never came.',
      cam: { from: [0, 5.6, -2.6], to: [0, 5.85, -4.6], look: [0, 5.9, -7.8], fov: 40 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x5a2f2a, fogColor: 0x5a2f2a, near: 14, far: 40, hemi: 1.3, sun: 1.6, sunPos: [0, 12, 10], shadowSize: 14 });
        scene.add(K.room({ w: 22, d: 16, h: 9, wall: 0x7a2f2c, floor: 0x9b8a72, planks: false }));
        const pa = sacrePainting(K, true); K.at(pa, 0, 4.4, -7.8); scene.add(pa);
        return {}; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu l’as déjà vu <i>en vrai</i> ?' },
};
