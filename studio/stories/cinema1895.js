// Et si tu étais à la toute première séance de cinéma ? (28 décembre 1895) — variante courte (~22 s)
// Sources : Wikipédia « Projection du 28 décembre 1895 », Institut Lumière.
import * as THREE from 'three';

function salon(K, scene, o = {}) {
  const dark = o.dark ?? 0;
  K.world(scene, { bg: 0x1a120e, fogColor: 0x1a120e, near: 6, far: 18, hemi: 1.1 - dark * 0.9, sun: 1.2 - dark * 1.1, sunPos: [2, 6, 4], shadowSize: 7 });
  scene.add(K.room({ w: 7, d: 9, h: 3.2, wall: 0x7a4a32, wall2: 0x6a3e2a, floor: 0x5a3a26 }));
  for (let x = -3; x <= 3; x += 1.5) scene.add(K.box(0.4, 3.2, 0.1, 0x9a6a3a, x, 1.6, -4.4));
  const cv = document.createElement('canvas'); cv.width = 640; cv.height = 480; const g = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.4), new THREE.MeshBasicMaterial({ map: tex })); screen.position.set(0, 1.75, -4.3); scene.add(screen);
  const draw = (t) => { // "La Sortie de l'usine Lumière"
    g.fillStyle = '#d8d4cc'; g.fillRect(0, 0, 640, 480); g.fillStyle = '#9a968e'; g.fillRect(0, 0, 640, 300);
    g.fillStyle = '#5a5650'; g.fillRect(200, 90, 240, 210); g.fillStyle = '#2a2826'; g.fillRect(220, 110, 200, 190);
    for (let i = 0; i < 16; i++) { const k = ((t * 0.35 + i * 0.13) % 1.6); if (k > 1.2) continue; const x = 320 + (i % 2 ? 1 : -1) * k * (120 + i * 18), y = 260 + k * 150, s = 20 + k * 40;
      g.fillStyle = i % 3 ? '#3a3632' : '#e8e4dc'; g.fillRect(x - s * .25, y - s, s * .5, s); g.fillStyle = '#c8c0b4'; g.beginPath(); g.arc(x, y - s * 1.12, s * .16, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(0,0,0,' + (0.08 + 0.06 * Math.sin(t * 40)) + ')'; g.fillRect(0, 0, 640, 480);
    for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect((i * 97 + t * 900) % 640, (i * 53 + t * 700) % 480, 2, 2); }
    tex.needsUpdate = true;
  };
  g.fillStyle = '#e8e4dc'; g.fillRect(0, 0, 640, 480); tex.needsUpdate = true;
  const proj = K.group(K.box(0.4, 0.4, 0.5, 0x5a3a22, 0, 1.4, 0), K.cyl(0.08, 0.08, 0.2, 0x2a2a2a, 0, 1.45, -0.32, 10), K.box(0.06, 0.4, 0.06, 0x2a2a2a, 0, 1.0, 0)); proj.children[1].rotation.x = Math.PI / 2; K.at(proj, 0, 0, 3.2); scene.add(proj);
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.9, 7.4, 4, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff4d8, transparent: true, opacity: 0.0, depthWrite: false, side: THREE.DoubleSide }));
  beam.rotation.x = Math.PI / 2; beam.rotation.y = Math.PI / 4; beam.position.set(0, 1.6, -0.5); scene.add(beam);
  const chairs = []; for (let r = 0; r < 5; r++) for (let c = -3; c <= 3; c++) { if (c === 0) continue; const ch = K.chair(0x3a2418); K.at(ch, c * 0.7, 0, -1.6 + r * 0.9, Math.PI); scene.add(ch); }
  const people = K.crowd(o.n ?? 30, { area: [-2.3, 2.3, -1.6, 2.0], face: Math.PI, spread: 0.2, seed: 5, hats: ['none', 'bowler', 'top', 'none'] });
  people.children.forEach(p => { p.position.x = Math.round(p.position.x / 0.7) * 0.7 || 0.7; p.position.z = -1.6 + Math.round((p.position.z + 1.6) / 0.9) * 0.9; p.position.y = -0.18; p.pose({ sit: true }); }); scene.add(people);
  const lamp = K.pointLight(scene, 0xffd08a, 4, 0, 2.8, 0, 9, true);
  return { draw, beam, lamp, screen, people };
}

export default {
  id: 'cinema1895',
  hook: 'Et si tu étais à la <g>toute première</g> séance de cinéma ?',
  shots: [
    { dur: 2.8, year: '1895', place: '28 décembre · bd des Capucines', amb: 'projector',
      cam: { from: [0.3, 1.45, 4.0], to: [0.2, 1.45, 2.8], look: [0, 0.75, -4.3], fov: 50 },
      build: ({ K, scene }) => { const s = salon(K, scene, { dark: 1 }); s.beam.material.opacity = 0.12; s.lamp.intensity = 0; return { update: (t) => s.draw(t + 3) }; } },
    { dur: 3.0, year: '1895', place: 'Grand Café · le Salon indien', amb: 'theater', sfx: [[0.6, 'coin']],
      fr: 'Un sous-sol de café. Entrée : <g>1 franc.</g>', en: 'A café basement. Admission: 1 franc.',
      cam: { from: [2.6, 2.0, 3.8], to: [2.2, 1.9, 3.0], look: [-0.5, 1.0, -2], fov: 52 },
      build: ({ K, scene }) => { const s = salon(K, scene, { n: 10 }); return {}; } },
    { dur: 3.0, year: '1895', place: 'Grand Café · le Salon indien', amb: 'theater',
      fr: 'Vous n’êtes que <g>33</g> dans la salle.', en: 'There are only 33 of you.',
      cam: { from: [0, 2.6, -3.6], to: [0, 2.5, -3.0], look: [0, 0.8, 1.2], fov: 55 },
      build: ({ K, scene }) => { salon(K, scene, { n: 33 }); return {}; } },
    { dur: 3.0, year: '1895', place: 'Grand Café · le Salon indien', amb: 'projector', sfx: [[0.1, 'door']],
      fr: 'La lumière s’éteint. L’image <g>bouge.</g>', en: 'The lights go out. The picture moves.',
      cam: { from: [-1.6, 1.5, 3.4], to: [-1.0, 1.5, 2.4], look: [0, 1.7, -4.3], fov: 50 },
      build: ({ K, scene }) => { const s = salon(K, scene, { dark: 0.7 }); return { update: (t) => { const k = K.seg(t, 0.2, 1.0); s.lamp.intensity = 4 * (1 - k); s.beam.material.opacity = 0.12 * K.seg(t, 0.8, 1.2); if (t > 1) s.draw(t); } }; } },
    { dur: 3.0, year: '1895', place: 'Le premier film', amb: 'projector',
      fr: 'Des ouvriers sortent d’une usine. <g>C’est tout.</g>', en: 'Workers leave a factory. That’s all.',
      cam: { from: [0, 1.75, -1.6], to: [0, 1.75, -2.0], look: [0, 1.75, -4.3], fov: 50 },
      build: ({ K, scene }) => { const s = salon(K, scene, { dark: 1 }); s.lamp.intensity = 0; s.beam.material.opacity = 0.06; return { update: (t) => s.draw(t + 4) }; } },
    { dur: 3.2, year: '1895', place: 'Grand Café · le Salon indien', amb: 'projector', sfx: [[0.2, 'gasp']],
      speaker: 'UN SPECTATEUR', fr: '« C’est… <g>vivant !</g> »', en: '“It’s… alive!”',
      cam: { from: [1.2, 1.3, -3.2], to: [1.0, 1.3, -2.8], look: [0.7, 1.15, -0.7], fov: 45 },
      build: ({ K, scene }) => { const s = salon(K, scene, { dark: 0.9 }); s.lamp.intensity = 0; s.beam.material.opacity = 0.1; K.pointLight(scene, 0xe8f0ff, 3, 0, 1.7, -3.6, 6);
        return { update: (t) => { s.draw(t + 7); s.people.children.forEach((p, i) => p.pose({ sit: true, nod: -0.15, armR: i % 3 === 0 ? -1.2 : 0 })); } }; } },
  ],
  end: { kicker: 'ET TOI ?', q: 'Tu aurais payé <i>1 franc</i> pour ça ?' },
};
