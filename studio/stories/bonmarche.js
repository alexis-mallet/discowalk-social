// Format « Ça a commencé à Paris » : Le Bon Marché, premier grand magasin.
// Sources : Wikipédia « Le Bon Marché » (Aristide Boucicaut s'associe en 1852 ; entrée libre, prix fixes affichés, échanges ; bâtiment de L.-A. Boileau et G. Eiffel) ; « Grand magasin ».
import * as D from './_dec.js';
import * as J from './_jan.js';
function oldShop(K, scene) {
  K.world(scene, { bg: 0x5a4636, fogColor: 0x5a4636, near: 5, far: 18, hemi: 1.0, sun: 1.0 });
  scene.add(K.room({ w: 6, d: 6, wall: 0x8a6a4a }));
  const c = K.box(3, 1, 0.8, 0x6e4527, 0, 0.5, -1.2); scene.add(c);
  for (let i = 0; i < 4; i++) scene.add(K.box(0.6, 0.15, 0.5, [0xb23a2c, 0x3f5f8f, 0xe2b04a, 0x4a6a4a][i], -1 + i * 0.66, 2.0, -2.8));
  const seller = K.person({ coat: 0x3a3532, apron: true }); K.at(seller, 0, 0, -2); scene.add(seller);
  const client = K.person({ female: true, dress: true, coat: 0x7a3b30 }); K.at(client, 0.2, 0, 0.2, Math.PI); scene.add(client);
  return { seller, client };
}
export default {
  id: 'bonmarche', look: 'cine',
  pin: { t: 'Métro Sèvres-Babylone', s: 'Paris 7e' },
  cover: { tag: 'PREMIÈRE MONDIALE', title: 'Le premier<br>grand magasin', color: '#2f6b45' },
  hook: 'Entrer juste pour regarder ? <g>Avant 1852, ça ne se faisait pas.</g>',
  shots: [
    { dur: 3.2, year: '1852', place: 'Rue de Sèvres', amb: 'crowd',
      cam: { from: [0, 2.2, 18], to: [0, 2.4, 13], look: [0, 4, -6], fov: 52 },
      build: ({ K, scene }) => { const s = J.store(K, scene); return { update: (t) => s.cr.children.forEach((p, i) => p.pose({ walk: t * 4 + i, stride: 0.2 })) }; } },
    { dur: 3.3, year: '1850', place: 'Une boutique', amb: 'room',
      fr: 'Dans une boutique, <g>on marchande</g>, et on achète.', en: 'In a shop, you haggle, and you buy.',
      cam: { from: [1.8, 1.7, 2.4], to: [1.4, 1.7, 1.8], look: [0, 1.4, -1], fov: 46 },
      build: ({ K, scene }) => { const s = oldShop(K, scene); return { update: (t) => { s.seller.pose({ armR: -1 + Math.sin(t * 4) * 0.3 }); s.client.pose({ armL: -0.8 + Math.cos(t * 4) * 0.3 }); } }; } },
    { dur: 3.3, year: '1852', place: 'Le Bon Marché', amb: 'crowd', sfx: [[0.4, 'door']],
      fr: 'Aristide Boucicaut invente <g>l’entrée libre.</g>', en: 'Aristide Boucicaut invents free entry.',
      cam: { from: [3, 1.8, 10], to: [2.4, 1.8, 7], look: [0, 1.4, 0], fov: 48 },
      build: ({ K, scene }) => { const s = J.store(K, scene, { n: 10 }); const b = K.person({ coat: 0x23201e, hat: 'top', beard: true }); K.at(b, 1.2, 0, 4, Math.PI); scene.add(b); return { update: (t) => b.pose({ armRz: 1.0, armR: -0.4 }) }; } },
    { dur: 3.2, year: '1852', place: 'Le Bon Marché', amb: 'crowd', sfx: [[0.3, 'stamp']],
      fr: 'Des prix <g>fixes, affichés.</g> Fini de marchander.', en: 'Fixed, marked prices. No more haggling.',
      cam: { from: [-2.0, 1.6, -11.6], to: [-2.2, 1.5, -12.2], look: [-2.5, 1.2, -14], fov: 44 },
      build: ({ K, scene }) => { J.store(K, scene, { n: 4 }); return {}; } },
    { dur: 3.3, year: '1852', place: 'Le Bon Marché', amb: 'crowd',
      fr: 'Pas content ? <g>On t’échange l’article.</g>', en: 'Not happy? They exchange the item.',
      cam: { from: [1.8, 1.7, 2.4], to: [1.4, 1.7, 1.8], look: [0, 1.4, -1], fov: 46 },
      build: ({ K, scene }) => { const s = oldShop(K, scene); const box = K.box(0.5, 0.3, 0.4, 0xe2b04a, 0.2, 1.05, -0.6); scene.add(box); return { update: (t, p) => { box.position.z = -0.6 - K.ease(K.seg(p, 0.2, 0.6)) * 0.8; s.seller.pose({ armL: -1.2, armR: -1.2 }); } }; } },
    { dur: 3.3, year: '1872', place: 'Le Bon Marché', amb: 'crowd',
      fr: 'Le bâtiment ? Une charpente signée <g>Gustave Eiffel.</g>', en: 'The building? An iron frame by Gustave Eiffel.',
      cam: { from: [0, 2, 16], to: [0, 3.5, 10], look: [0, 10, -6], fov: 55 },
      build: ({ K, scene }) => { J.store(K, scene); return {}; } },
    { dur: 3.3, year: '2026', place: 'Rue de Sèvres', amb: 'street',
      fr: 'Le modèle a fait <g>le tour du monde.</g>', en: 'The model went around the world.',
      cam: { from: [0, 12, 24], to: [0, 9, 18], look: [0, 1, -6], fov: 52 },
      build: ({ K, scene }) => { const s = D.modernStreet(K, scene, { seed: 17 }); return { update: s.update }; } },
  ],
  endDur: 3.6,
  end: { kicker: 'ET TOI ?', q: 'Tu entres <i>juste pour regarder</i> ?', send: 'Envoie-le à quelqu’un qui fait <b>du lèche-vitrine</b>.' },
};
