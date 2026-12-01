// Et si tu traversais la Seine à pied ? (hiver 1879-1880)
// Sources : Météo-France (record de Paris-Montsouris, −23,9 °C le 10 décembre 1879), Wikipédia « Hiver 1879-1880 en France ».
function seine(K, scene, o = {}) {
  K.world(scene, { bg: 0xd6dde2, fogColor: 0xd6dde2, near: 18, far: 70, hemi: 1.5, sun: 1.6, sunPos: [-10, 14, 8], shadowSize: 22, sunColor: 0xfff2e0, skyLight: 0xeef4f8 });
  const ice = K.plane(16, 120, K.canvasTex(256, 1024, (g, W, H) => { g.fillStyle = '#e9eff2'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(120,150,170,.45)'; g.lineWidth = 2;
    for (let i = 0; i < 90; i++) { g.beginPath(); let x = (i * 37) % W, y = (i * 113) % H; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (Math.sin(i * k) * 40); y += 25 + (k * 9); g.lineTo(x, y); } g.stroke(); } }), 0, -1.5, 0);
  ice.rotation.x = -Math.PI / 2; scene.add(ice);
  for (const s of [-1, 1]) { scene.add(K.box(4, 3.0, 120, 0xb8ab96, s * 10, 0, 0)); scene.add(K.box(40, 0.1, 120, 0xf2f4f5, s * 28, 1.55, 0)); scene.add(K.box(1.0, 0.6, 120, 0xb8ab96, s * 8.3, 1.8, 0));
    for (let z = -55; z < 55; z += 7) { const b = K.building(6.5, 10 + (Math.abs(z) % 3) * 1.4, 6, [0xd8cbb2, 0xcfc0a4][Math.abs(z) % 2], { roofColor: 0xf3f5f6 }); K.at(b, s * 17, 1.5, z, -s * Math.PI / 2); scene.add(b); }
    for (let z = -50; z < 50; z += 6) { const t = K.bareTree(4); K.at(t, s * 12.5, 1.5, z); scene.add(t); } }
  const bridge = K.group(K.box(20, 1.2, 4, 0xc9bca6, 0, 2.2, 0)); for (const x of [-5, 0, 5]) bridge.add(K.box(1.6, 3.5, 4.2, 0xc9bca6, x, 0, 0)); K.at(bridge, 0, 0, -26); scene.add(bridge);
  const sn = K.snow(900, [40, 16, 50], 2); sn.position.set(0, -1.5, 0); scene.add(sn);
  return { ice, bridge, sn };
}

export default {
  id: 'seine1879',
  hook: 'Et si tu traversais <g>la Seine à pied</g> ?',
  shots: [
    { dur: 3.0, year: '1879', place: 'Décembre · la Seine', amb: 'snow',
      cam: { from: [0, 0.6, 18], to: [0, 0.5, 13], look: [0, -4.0, -10], fov: 55 },
      build: ({ K, scene }) => { const s = seine(K, scene); const w = K.crowd(9, { area: [-5, 5, -8, 6], face: Math.PI, spread: 6, seed: 3 }); w.position.y = -1.5; scene.add(w);
        return { update: (t) => { s.sn.animate(t); w.children.forEach((p, i) => p.pose({ walk: t * 6 + i, stride: 0.3 })); } }; } },
    { dur: 3.2, year: '1879', place: '10 décembre · Montsouris', amb: 'wind',
      subBg: true, fr: 'Ce matin, il fait <g>−23,9 °C</g> à Paris.', en: 'This morning, it is −23.9 °C in Paris.',
      cam: { from: [0, 1.25, 2.6], to: [0, 1.25, 2.2], look: [0, 0.85, 0], fov: 42 },
      build: ({ K, scene }) => {
        K.world(scene, { bg: 0xcfd8de, fogColor: 0xcfd8de, near: 6, far: 30, hemi: 1.4, sun: 1.5, sunPos: [-3, 6, 6], shadowSize: 5 });
        scene.add(K.ground(0xf2f4f5)); scene.add(K.box(0.6, 1.8, 0.1, 0x6a4a32, 0, 1.2, -0.1));
        scene.add(K.box(0.4, 1.4, 0.03, 0xf3efe7, 0, 1.25, -0.03));
        const tube = K.cyl(0.03, 0.03, 1.1, 0xe8eef0, 0, 1.25, 0.0, 8, { opacity: 0.6 }); scene.add(tube);
        const merc = K.cyl(0.022, 0.022, 1, 0xc0302a, 0, 0, 0.0, 8, { emissive: 0x801010, ei: .3 }); scene.add(merc);
        const lbl = K.plane(0.36, 0.2, K.canvasTex(360, 200, (g) => { g.fillStyle = '#f3efe7'; g.fillRect(0, 0, 360, 200); g.fillStyle = '#2a2a2a'; g.font = 'bold 64px Inter'; g.textAlign = 'center'; g.fillText('−23,9 °C', 180, 120); }), 0, 0.62, 0.0); scene.add(lbl);
        const sn = K.snow(400, [6, 4, 4], 5); sn.position.set(0, 0, 0.5); scene.add(sn);
        return { update: (t) => { const h = 0.75 - 0.5 * K.ease(K.seg(t, 0.2, 2.0)); merc.scale.y = h; merc.position.y = 0.72 + h / 2; sn.animate(t); } }; } },
    { dur: 3.3, year: '1879', place: 'Décembre · la Seine', amb: 'snow',
      fr: 'La Seine est <g>gelée</g> d’une rive à l’autre.', en: 'The Seine is frozen from bank to bank.',
      cam: { from: [-14, 14, 30], to: [-10, 12, 22], look: [0, -1, -10], fov: 50 },
      build: ({ K, scene }) => { const s = seine(K, scene); return { update: (t) => s.sn.animate(t) }; } },
    { dur: 3.3, year: '1879', place: 'Décembre · la Seine', amb: 'snow', sfx: [[0.5, 'steps']],
      fr: 'Des Parisiens marchent <g>sur le fleuve.</g>', en: 'Parisians walk across the river.',
      cam: { from: [5, 0.6, 6], to: [3.5, 0.6, 4], look: [-2, -0.4, -4], fov: 50 },
      build: ({ K, scene }) => { const s = seine(K, scene); const w = K.crowd(16, { area: [-6, 6, -10, 3], face: Math.PI / 2, spread: 3, seed: 5 }); w.position.y = -1.5; scene.add(w);
        return { update: (t) => { s.sn.animate(t); w.children.forEach((p, i) => { p.pose({ walk: t * 6 + i, stride: 0.35 }); p.translateZ(0.012); }); } }; } },
    { dur: 3.2, year: '1879', place: 'Décembre · la Seine', amb: 'snow',
      speaker: 'UN GAMIN', fr: '« On glisse jusqu’au <g>Louvre !</g> »', en: '“Let’s slide all the way to the Louvre!”',
      cam: { from: [1.4, 0.2, 3.4], to: [1.0, 0.2, 2.6], look: [0, 0.0, 0], fov: 46 },
      build: ({ K, scene }) => { const s = seine(K, scene); const kid = K.person({ coat: 0x7a3b30, hat: 'cap', mustache: false }); kid.scale.setScalar(0.75); kid.position.y = -1.5; scene.add(kid);
        return { update: (t) => { s.sn.animate(t); kid.position.z = -t * 0.8; kid.pose({ armL: -1.4, armR: 0, armLz: 0.6, armRz: 1.2, look: 0.3 }); } }; } },
    { dur: 3.2, year: '1880', place: '3 janvier · la débâcle', amb: 'wind', sfx: [[0.4, 'crack'], [1.6, 'crack']],
      fr: 'Le 3 janvier, la glace <g>craque.</g>', en: 'On 3 January, the ice cracks.',
      cam: { from: [0, 2.0, 8], to: [0, 1.6, 6], look: [0, -1.5, -4], fov: 50, shake: 0.03 },
      build: ({ K, scene }) => { const s = seine(K, scene); s.ice.visible = false; const wt = K.water(16, 120, 0x5a7080); wt.position.y = -1.6; scene.add(wt);
        const floes = []; for (let i = 0; i < 40; i++) { const f = K.box(1.5 + (i % 4) * 0.7, 0.3, 1.2 + (i % 3) * 0.8, 0xeef3f5, -6 + (i % 7) * 2, -1.45, -30 + Math.floor(i / 7) * 6); f.rotation.y = i; floes.push(f); scene.add(f); }
        return { update: (t) => { s.sn.animate(t); floes.forEach((f, i) => { f.position.z += 0.02 + (i % 3) * 0.005; f.rotation.y += 0.002; }); } }; } },
    { dur: 3.3, year: '1880', place: '3 janvier · la débâcle', amb: 'wind', sfx: [[0.8, 'boom']],
      fr: 'Des blocs géants frappent <g>les ponts.</g>', en: 'Huge blocks of ice slam into the bridges.',
      cam: { from: [6, 0.5, -16], to: [5, 0.6, -18], look: [0, 0, -26], fov: 50, shake: 0.05 },
      build: ({ K, scene }) => { const s = seine(K, scene); s.ice.visible = false; const wt = K.water(16, 120, 0x5a7080); wt.position.y = -1.6; scene.add(wt);
        const floes = []; for (let i = 0; i < 30; i++) { const f = K.box(2 + (i % 3), 0.6, 1.6 + (i % 4) * 0.5, 0xeef3f5, -6 + (i % 6) * 2.4, -1.3, -40 + Math.floor(i / 6) * 3); f.rotation.set(0.2 * (i % 3), i, 0.1); floes.push(f); scene.add(f); }
        return { update: (t) => { s.sn.animate(t); floes.forEach((f, i) => { f.position.z = Math.min(-27.5, f.position.z + 0.06); }); } }; } },
    { dur: 3.5, year: '2026', place: 'La Seine', amb: 'street',
      fr: 'C’est toujours le <g>record de froid</g> de Paris.', en: 'It is still the coldest day on record in Paris.',
      cam: { from: [-6, 6, 24], to: [-4, 5, 18], look: [0, 0, -10], fov: 50 },
      build: ({ K, scene }) => { const s = seine(K, scene); s.ice.visible = false; s.sn.visible = false; const wt = K.water(16, 120, 0x6a8a98); wt.position.y = -1.6; scene.add(wt);
        K.world(scene, { bg: 0xbfd2dc, fogColor: 0xbfd2dc, near: 25, far: 80, hemi: 0.3, sun: 0.6, sunPos: [-10, 14, 8], shadowSize: 22 });
        const boat = K.group(K.box(3, 0.8, 12, 0xf3efe7, 0, 0, 0), K.box(2.6, 1.2, 8, 0xcfe0e6, 0, 1.0, 0, { opacity: 0.7 })); K.at(boat, 2, -1.3, 0); scene.add(boat);
        return { update: (t) => { boat.position.z = 6 - t * 1.5; } }; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu aurais osé <i>marcher dessus</i> ?' },
};
