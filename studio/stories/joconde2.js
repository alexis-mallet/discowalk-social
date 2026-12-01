// Et si tu cachais la Joconde dans ta chambre ? (Partie 2)
// Sources : Wikipédia « Vol de La Joconde », Hérodote.net.
const peruggia = (K) => K.person({ coat: 0x3f5f8f, pants: 0x34302c, hat: 'cap', hatColor: 0x2a2622 });
const inspector = (K) => K.person({ coat: 0x2c3a55, pants: 0x23262e, hat: 'kepi', hatColor: 0x2c3a55 });

function chambre(K, scene, o = {}) {
  const { C } = K;
  K.world(scene, { bg: 0x2a1c14, fogColor: 0x2a1c14, near: 6, far: 18, hemi: 0.9, sun: 1.6, sunPos: [-4, 6, 2], shadowSize: 6 });
  const r = K.room({ w: 5, d: 4.5, h: 3, wall: 0x9c7d62, wall2: 0x8d6f56, floor: 0x7a5236 });
  scene.add(r);
  K.windowOn(scene, -2.44, 1.7, -0.2, 1.0, 1.4, Math.PI / 2, 0xe8eef0);
  const b = K.bed(0xd8cdb8); K.at(b, 1.4, 0, -1.1); scene.add(b);
  const tr = K.trunk(o.open ?? 0); K.at(tr, -0.6, 0, -1.7); scene.add(tr);
  const pa = K.framed(K.canvasTex(256, 372, K.drawJoconde), 0.53, 0.77, 0x6b5232, 0.03);
  pa.position.set(-0.6, 0.45, -1.68); pa.rotation.x = -1.2; pa.visible = !!o.open; scene.add(pa);
  const t = K.table(1.1, 0.7); K.at(t, 1.6, 0, 1.0); scene.add(t);
  const ch = K.chair(); K.at(ch, 1.0, 0, 1.0, Math.PI / 2); scene.add(ch);
  K.pointLight(scene, 0xffd9a0, 6, 0.3, 2.6, 0.2, 9, true);
  scene.add(K.dust(160, [5, 3, 4]));
  return { tr, pa, t };
}

export default {
  id: 'joconde2', part: 2,
  hook: 'Et si tu cachais <g>la Joconde</g> dans ta chambre ?',
  shots: [
    { dur: 3.0, year: '1911', place: 'Paris · ta chambre', amb: 'room',
      cam: { from: [0.6, 1.5, 2.6], to: [-0.2, 1.25, 0.2], look: [-0.5, 0.5, -1.6], lookTo: [-0.6, 0.4, -1.7], fov: 48 },
      build: ({ K, scene }) => { const s = chambre(K, scene, { open: 1.6 }); K.pointLight(scene, 0xffe6b0, 2.5, -0.6, 1.0, -1.2, 2.5);
        return { update: (t) => { s.tr.userData.lid.rotation.x = -1.6; } }; } },
    { dur: 3.4, year: '1911', place: 'Paris · ta chambre', amb: 'room', sfx: [[0.15, 'knock'], [1.3, 'door']],
      fr: 'La police vient <g>t’interroger.</g>', en: 'The police come to question you.',
      cam: { from: [1.8, 1.6, 2.2], to: [1.5, 1.55, 1.7], look: [-1.6, 1.3, -0.2], fov: 50 },
      build: ({ K, scene }) => { chambre(K, scene); const { C } = K;
        scene.add(K.box(0.12, 2.4, 1.6, 0x8d6f56, -2.44, 1.2, 1.6));
        const d = K.door(K.C.wood2); K.at(d, -2.38, 0, 0.55, Math.PI / 2); scene.add(d);
        const cop = inspector(K); K.at(cop, -3.0, 0, 1.0, Math.PI / 2); scene.add(cop);
        const me = peruggia(K); K.at(me, 0.2, 0, 0.6, -Math.PI / 2 + 0.3); scene.add(me);
        return { update: (t) => { const o = K.ease(K.seg(t, 1.2, 2.0)); d.userData.leaf.rotation.y = o * 1.5; cop.position.x = -3.0 + K.ease(K.seg(t, 1.7, 3.2)) * 1.2; cop.pose({ walk: t * 7 * (t > 1.7 && t < 3.2 ? 1 : 0), stride: 0.4 }); me.pose({ look: 0.2 }); } }; } },
    { dur: 3.4, year: '1911', place: 'Paris · ta chambre', amb: 'room',
      speaker: 'L’INSPECTEUR', fr: '« Rien à <g>signaler.</g> »', en: '“Nothing to report.”',
      cam: { from: [1.6, 1.5, -1.6], to: [1.8, 1.55, -1.2], look: [-0.6, 0.9, 1.2], fov: 52 },
      build: ({ K, scene }) => { chambre(K, scene);
        const cop = inspector(K); K.at(cop, -1.3, 0, 1.1, 2.5); scene.add(cop);
        const me = peruggia(K); K.at(me, -0.1, 0, 1.6, -2.6); scene.add(me);
        const tr = K.trunk(0); K.at(tr, 0.05, 0, -0.75, 0.2); scene.add(tr);
        return { update: (t) => { cop.pose({ armR: -0.4 + Math.sin(t * 3) * 0.1, nod: Math.sin(t * 4) * 0.05 }); me.pose({ armL: 0.1 }); } }; } },
    { dur: 3.4, year: '1913', place: 'Paris · ta chambre', amb: 'room', sfx: [[0.6, 'paper']],
      fr: 'Tu écris à un antiquaire de <g>Florence.</g>', en: 'You write to an art dealer in Florence.',
      cam: { from: [2.6, 2.2, 2.4], to: [2.2, 1.9, 1.8], look: [1.5, 0.8, 1.0], fov: 46 },
      build: ({ K, scene }) => { const s = chambre(K, scene);
        const me = peruggia(K); K.at(me, 1.0, -0.2, 1.0, Math.PI / 2); me.pose({ sit: true, armL: -1.1, armR: -1.2 }); me.position.y = -0.18; scene.add(me);
        const paper = K.plane(0.32, 0.42, K.paperTex([{ t: 'Monsieur Geri,', italic: true, size: 70, align: 'left' }, { t: '~~~~~~~~~~~~', size: 60, align: 'left' }, { t: '~~~~~~~~~~', size: 60, align: 'left' }, { t: '~~~~~~~~~~~~~', size: 60, align: 'left' }], { top: 160 }));
        paper.rotation.x = -Math.PI / 2; K.at(paper, 1.5, 0.8, 1.0); paper.rotation.x = -Math.PI / 2; scene.add(paper);
        const pen = K.box(0.012, 0.012, 0.18, 0x222222, 1.45, 0.83, 1.0); scene.add(pen);
        K.pointLight(scene, 0xffcf88, 3, 1.6, 1.5, 1.0, 3);
        return { update: (t) => { pen.position.x = 1.42 + Math.sin(t * 9) * 0.05; me.pose({ sit: true, armR: -1.25 + Math.sin(t * 9) * 0.05, armL: -1.1, nod: 0.25 }); } }; } },
    { dur: 3.2, year: '1913', place: 'Paris · ta chambre', amb: 'room',
      fr: 'Tu signes : <g>« Leonardo ».</g>', en: 'You sign it: “Leonardo”.',
      cam: { from: [1.5, 1.55, 1.18], to: [1.5, 1.42, 1.12], look: [1.5, 0.8, 1.0], fov: 40 },
      build: ({ K, scene }) => { chambre(K, scene);
        const paper = K.plane(0.32, 0.42, K.paperTex([{ t: 'Florence, M. Alfredo Geri', italic: true, size: 50, align: 'left' }, { t: '', size: 40 }, { t: 'Je vous propose', size: 54, align: 'left' }, { t: 'de rendre à l’Italie', size: 54, align: 'left' }, { t: 'son chef-d’œuvre…', size: 54, align: 'left' }, { t: '', size: 60 }, { t: 'Leonardo', italic: true, bold: true, size: 110, color: '#7a2a1a' }], { top: 120 }));
        K.at(paper, 1.5, 0.8, 1.0); paper.rotation.x = -Math.PI / 2; scene.add(paper);
        K.pointLight(scene, 0xffcf88, 3, 1.6, 1.5, 1.0, 3);
        return {}; } },
    { dur: 3.5, year: '1913', city: 'FLORENCE · ITALIE', place: '10 décembre · un hôtel', amb: 'street', sfx: [[0.8, 'steps']],
      fr: 'L’antiquaire vient <g>voir le tableau.</g>', en: 'The dealer comes to see the painting.',
      cam: { from: [-1.6, 1.9, 3.6], to: [-1.1, 1.8, 2.9], look: [0.2, 1.1, -0.3], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x2e2018, fogColor: 0x2e2018, near: 6, far: 18, hemi: 1.0, sun: 1.4, sunPos: [3, 6, 2], shadowSize: 6 });
        scene.add(K.room({ w: 5, d: 4.5, h: 3.1, wall: 0xb88c63, floor: 0x6e4a30 }));
        K.windowOn(scene, 0.6, 1.8, -2.18, 1.1, 1.5, 0, 0xf0e6d0);
        const tr = K.trunk(1.7); K.at(tr, 0, 0, -0.9); scene.add(tr);
        const pa = K.framed(K.canvasTex(256, 372, K.drawJoconde), 0.53, 0.77, 0x6b5232, 0.03); K.at(pa, 0.05, 1.15, -0.1); scene.add(pa);
        const me = peruggia(K); K.at(me, -0.45, 0, -0.35, 0.9); scene.add(me);
        const geri = K.person({ coat: 0x5a4636, hat: 'bowler', beard: true }); K.at(geri, 1.0, 0, -0.2, -1.6); scene.add(geri);
        const poggi = K.person({ coat: 0x2f2b28, hat: 'top', hairColor: 0x6a6460 }); K.at(poggi, 1.5, 0, -1.0, -1.2); scene.add(poggi);
        K.pointLight(scene, 0xffe0a8, 5, 0.5, 2.6, 0.5, 8, true);
        return { update: (t) => { me.pose({ armL: -1.3, armR: -1.3 }); pa.position.y = 1.0 + K.ease(K.seg(t, 0.3, 1.5)) * 0.15; geri.pose({ nod: 0.2, armR: -0.3 }); poggi.pose({ look: -0.3 }); } }; } },
    { dur: 3.3, year: '1913', city: 'FLORENCE · ITALIE', place: '10 décembre · un hôtel', amb: 'room', sfx: [[0.9, 'stamp']],
      speaker: 'L’ANTIQUAIRE', fr: '« Le tampon <g>du Louvre…</g> »', en: '“The Louvre stamp…”',
      cam: { from: [0.0, 1.2, 0.9], to: [0.0, 1.18, 0.62], look: [0, 1.15, 0], fov: 42 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x2e2018, fogColor: 0x2e2018, near: 4, far: 12, hemi: 1.1, sun: 1.0, sunPos: [2, 4, 4], shadowSize: 4 });
        scene.add(K.room({ w: 5, d: 4.5, h: 3.1, wall: 0xb88c63, floor: 0x6e4a30 }));
        const back = K.plane(0.53, 0.77, K.canvasTex(512, 744, (g, W, H) => {
          g.fillStyle = '#9a7a52'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(60,40,20,.3)'; g.lineWidth = 3;
          for (let y = 10; y < H; y += 26) { g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(W * .3, y + 8, W * .6, y - 6, W, y + 4); g.stroke(); }
          g.save(); g.translate(W / 2, H * .45); g.rotate(-0.12); g.strokeStyle = '#a3322a'; g.lineWidth = 8; g.beginPath(); g.arc(0, 0, 120, 0, Math.PI * 2); g.stroke();
          g.fillStyle = '#a3322a'; g.font = 'bold 34px Liberation Serif'; g.textAlign = 'center'; g.fillText('MUSÉE', 0, -24); g.fillText('DU LOUVRE', 0, 20); g.font = '26px Liberation Serif'; g.fillText('· M.N. ·', 0, 60); g.restore();
        }), 0, 1.15, 0);
        scene.add(back);
        const geri = K.person({ coat: 0x5a4636, hat: 'bowler', beard: true }); K.at(geri, 0.5, 0, -0.3, -0.4); scene.add(geri);
        K.pointLight(scene, 0xffe0a8, 4, 0.2, 1.6, 0.8, 4);
        return { update: (t) => { geri.pose({ armR: -1.4, nod: 0.3 }); } }; } },
    { dur: 3.4, year: '1913', city: 'FLORENCE · ITALIE', place: '11 décembre · l’hôtel', amb: 'street', sfx: [[0.3, 'steps'], [1.4, 'stamp']],
      fr: 'Le lendemain, la <g>police t’attend.</g>', en: 'The next day, the police are waiting.',
      cam: { from: [0, 1.6, 4.2], to: [0, 1.55, 3.2], look: [0, 1.2, 0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x3a2a1e, fogColor: 0x3a2a1e, near: 5, far: 16, hemi: 1.0, sun: 1.5, sunPos: [2, 6, 5], shadowSize: 6 });
        const r = K.room({ w: 2.6, d: 9, h: 3.0, wall: 0xa9805c, floor: 0x6b2f2a, planks: false }); scene.add(r);
        scene.add(K.box(1.2, 0.01, 9, 0x8e3b30, 0, 0.005, 0));
        for (let z = -3; z <= 2; z += 2.5) { const d = K.door(K.C.wood2); K.at(d, -1.24, 0, z, Math.PI / 2); scene.add(d); }
        const me = peruggia(K); K.at(me, 0, 0, 0.6, 0); scene.add(me);
        const p1 = inspector(K); K.at(p1, -0.6, 0, -0.4, 0.3); scene.add(p1);
        const p2 = inspector(K); K.at(p2, 0.6, 0, -0.4, -0.3); scene.add(p2);
        K.pointLight(scene, 0xffd9a0, 4, 0, 2.7, 0.5, 7, true);
        return { update: (t) => { const k = K.ease(K.seg(t, 0.5, 1.6)); me.pose({ armL: -0.2 * k, armR: -0.2 * k, nod: 0.25 * k }); p1.pose({ armR: -1.2 * k }); p2.pose({ armL: -1.2 * k });
          p1.position.x = -0.6 + 0.25 * k; p2.position.x = 0.6 - 0.25 * k; p1.position.z = p2.position.z = -0.4 + 0.5 * k; } }; } },
    { dur: 3.4, year: '1914', city: 'FLORENCE · ITALIE', place: 'Juin · le procès', amb: 'theater',
      fr: 'Ton excuse : la <g>rendre à l’Italie.</g>', en: 'Your excuse: giving her back to Italy.',
      cam: { from: [-2.6, 2.6, 3.6], to: [-1.9, 2.4, 3.0], look: [0, 1.3, -2.0], fov: 50 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x2a1d15, fogColor: 0x2a1d15, near: 6, far: 16, hemi: 1.0, sun: 1.6, sunPos: [-3, 7, 4], shadowSize: 7 });
        scene.add(K.room({ w: 8, d: 7, h: 4, wall: 0x7b5a40, floor: 0x5a3a26 }));
        scene.add(K.box(3.2, 1.1, 0.8, K.C.wood2, 0, 0.55, -2.4)); scene.add(K.box(3.4, 0.08, 1.0, K.C.wood, 0, 1.12, -2.4));
        for (let i = -1; i <= 1; i++) { const j = K.person({ coat: 0x1f1c1a, hat: 'none', hairColor: 0x9a948d, beard: i === 0 }); K.at(j, i * 1.0, 0.25, -3.0); scene.add(j); }
        const flag = K.group(K.box(0.5, 0.9, 0.02, 0x3f8a4a, -0.5, 0, 0), K.box(0.5, 0.9, 0.02, 0xf3efe7, 0, 0, 0), K.box(0.5, 0.9, 0.02, 0xb83a32, 0.5, 0, 0)); K.at(flag, 0, 2.9, -3.42); scene.add(flag);
        const me = peruggia(K); me.position.set(0, 0, 0.3); me.rotation.y = Math.PI; scene.add(me);
        scene.add(K.crowd(14, { area: [-3.5, 3.5, 1.5, 3.2], face: Math.PI, seed: 4 }));
        K.pointLight(scene, 0xffdca0, 5, 0, 3.4, -0.5, 9, true);
        return { update: (t) => me.pose({ armR: -1.0 + Math.sin(t * 3) * 0.3, armL: -0.5 }) }; } },
    { dur: 3.3, year: '1914', city: 'FLORENCE · ITALIE', place: 'Juin · le verdict', amb: 'theater', sfx: [[0.4, 'stamp']],
      fr: 'Tu ne feras que <g>7 mois</g> de prison.', en: 'You only serve 7 months in prison.',
      cam: { from: [0, 1.9, 1.0], to: [0, 1.8, 0.4], look: [0, 1.5, -3.0], fov: 46 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x2a1d15, fogColor: 0x2a1d15, near: 6, far: 16, hemi: 1.0, sun: 1.6, sunPos: [-3, 7, 4], shadowSize: 7 });
        scene.add(K.room({ w: 8, d: 7, h: 4, wall: 0x7b5a40, floor: 0x5a3a26 }));
        scene.add(K.box(3.2, 1.1, 0.8, K.C.wood2, 0, 0.55, -2.4)); scene.add(K.box(3.4, 0.08, 1.0, K.C.wood, 0, 1.12, -2.4));
        const judge = K.person({ coat: 0x1f1c1a, hairColor: 0x9a948d, beard: true }); K.at(judge, 0, 0.25, -3.0); scene.add(judge);
        const gavel = K.group(K.cyl(0.05, 0.05, 0.22, K.C.wood2, 0, 0, 0, 8), K.box(0.03, 0.3, 0.03, K.C.wood2, 0, -0.15, 0)); gavel.children[0].rotation.z = Math.PI / 2; scene.add(gavel);
        K.pointLight(scene, 0xffdca0, 5, 0, 3.4, -1.5, 9, true);
        return { update: (t) => { const a = t < 0.4 ? -1.8 + t * 2 : -0.6; judge.pose({ armR: a }); gavel.position.set(0.32, 1.45 + (t < 0.4 ? (0.4 - t) * 0.6 : 0), -2.5); } }; } },
    { dur: 3.6, year: '2026', place: 'Louvre · salle des États', amb: 'crowd',
      fr: 'Aujourd’hui, elle est derrière une <g>vitre blindée.</g>', en: 'Today, she sits behind bulletproof glass.',
      cam: { from: [0, 3.3, 5.5], to: [0, 3.0, 3.6], look: [0, 1.75, -3.9], fov: 42 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0x3d2c25, fogColor: 0x3d2c25, near: 8, far: 22, hemi: 1.3, sun: 1.4, sunPos: [0, 8, 6], shadowSize: 9 });
        scene.add(K.room({ w: 12, d: 9, h: 5, wall: 0x2f3f5a, floor: 0x8a7a68, planks: false }));
        scene.add(K.box(3.2, 2.6, 0.4, 0x3a3634, 0, 1.3, -4.2));
        const pa = K.framed(K.canvasTex(256, 372, K.drawJoconde), 0.62, 0.9, 0xb08a3e, 0.05); K.at(pa, 0, 1.75, -3.95); scene.add(pa);
        scene.add(K.box(1.3, 1.6, 0.04, 0xcfe3ea, 0, 1.75, -3.7, { opacity: 0.18, rough: 0.1 }));
        scene.add(K.box(6, 1.0, 0.06, 0x8a6a3e, 0, 0.5, -2.6));
        const cr = K.crowd(26, { area: [-3.5, 3.5, -2.2, 3.2], face: Math.PI, spread: 0.5, seed: 9 }); scene.add(cr);
        cr.children.forEach((p, i) => { if (i % 2 === 0) { const ph = K.box(0.09, 0.16, 0.01, 0x111111, 0, -0.55, 0.06, { emissive: 0x9ec3ff, ei: 0.4 }); p.userData.armR.add(ph); } });
        K.pointLight(scene, 0xfff0d0, 6, 0, 3.2, -2.8, 6, false);
        return { update: (t) => cr.children.forEach((p, i) => p.pose({ armR: i % 2 === 0 ? -1.9 : 0, nod: Math.sin(t * 2 + i) * 0.05 })) }; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu l’aurais <i>rendue</i> ?' },
};
