import * as THREE from 'three';
import * as K from './kit.js';

const params = new URLSearchParams(location.search);
const story = (await import(`./stories/${params.get('story')}.js`)).default;

const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(1080, 1920, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = story.exposure ?? 1.05;

const END = story.endDur ?? 4.2;
let acc = 0;
const shots = story.shots.map((s, i) => { const o = { ...s, i, start: acc }; acc += s.dur; return o; });
const total = acc + END;

// words: "Le <g>Louvre</g> est fermé" -> [{t,g}]
function words(str) {
  const out = []; const re = /<g>(.*?)<\/g>|([^<]+)/g; let m;
  while ((m = re.exec(str))) { const gold = !!m[1]; (m[1] ?? m[2]).split(/(\s+)/).forEach(w => { if (w.trim()) out.push({ t: w, g: gold }); }); }
  return out;
}
const $ = (s) => document.querySelector(s);
const hud = { city: $('#hud .city'), year: $('#hud .year'), place: $('#hud .place'), tags: $('#hud .tags') };
const sub = { box: $('#sub'), sp: $('#sub .speaker'), fr: $('#sub .fr'), en: $('#sub .en') };
const hook = { box: $('#hook'), b: $('#hook .bubble') };
const end = $('#end');
hud.tags.innerHTML = (story.part ? `<span class="tag part">PARTIE ${story.part}</span>` : '') + `<span class="tag">D'APRÈS UNE HISTOIRE VRAIE</span>`;
end.querySelector('.kicker').textContent = story.end.kicker;
end.querySelector('.q').innerHTML = story.end.q.replace(/ ([?!:])/g, '&nbsp;$1');
end.querySelector('.sig').innerHTML = 'Parcours ta ville,<br><i>collectionne l’histoire.</i>';
hook.b.innerHTML = words(story.hook).map(w => `<span class="w${w.g ? ' g' : ''}">${w.t} </span>`).join('');

let built = new Map(); let curText = -1;
function getShot(i) {
  if (!built.has(i)) {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(shots[i].fov ?? 50, 1080 / 1920, 0.05, 400);
    const b = shots[i].build({ K, THREE, scene, camera });
    built.set(i, { scene, camera, ...b });
    if (built.size > 3) { const k = [...built.keys()].find(k => k < i - 1); if (k !== undefined) built.delete(k); }
  }
  return built.get(i);
}
const v3 = (a) => new THREE.Vector3(...a);

function setText(s) {
  if (curText === s.i) return; curText = s.i;
  hud.city.textContent = s.city ?? story.city ?? 'PARIS · FRANCE';
  hud.year.textContent = s.year; hud.place.textContent = s.place;
  sub.sp.style.display = s.speaker ? 'inline-block' : 'none'; sub.sp.textContent = s.speaker ?? '';
  sub.fr.classList.toggle('quote', !!s.speaker);
  sub.fr.innerHTML = s.fr ? words(s.fr).map(w => `<span class="w${w.g ? ' g' : ''}">${w.t} </span>`).join('') : '';
  sub.en.textContent = s.en ?? '';
  if (s.subTop) sub.box.style.top = s.subTop + 'px'; else sub.box.style.top = '1240px';
  Object.assign(sub.box.style, s.subBg ? { background: 'rgba(28,14,10,.84)', borderRadius: '26px', padding: '26px 30px' } : { background: 'none', padding: '0' });
}

window.__duration = total;
window.__frame = async (t) => {
  if (t >= total - END) {
    end.style.display = 'block';
    const lt = t - (total - END);
    const ap = (el, d) => { const k = K.clamp01((lt - d) / 0.45); el.style.opacity = k; el.style.transform = `translateY(${(1 - K.ease(k)) * 30}px)`; };
    ap(end.querySelector('.kicker'), 0.05); ap(end.querySelector('.q'), 0.25); ap(end.querySelector('.sig'), 1.2); ap(end.querySelector('.logo'), 1.6); ap(end.querySelector('.path'), 1.8);
    return;
  }
  end.style.display = 'none';
  let s = shots[shots.length - 1]; for (const x of shots) if (t >= x.start && t < x.start + x.dur) { s = x; break; }
  const lt = t - s.start, p = lt / s.dur;
  setText(s);
  const sh = getShot(s.i);
  const c = s.cam ?? sh.cam;
  if (c) {
    const e = (c.ease ?? K.ease)(p);
    const pos = v3(c.from).lerp(v3(c.to ?? c.from), e);
    const look = v3(c.look).lerp(v3(c.lookTo ?? c.look), e);
    const shake = c.shake ?? 0.015;
    pos.x += Math.sin(t * 1.3) * shake; pos.y += Math.sin(t * 1.7 + 1) * shake;
    sh.camera.position.copy(pos); sh.camera.lookAt(look);
    if (c.fov) { sh.camera.fov = K.lerp(c.fov, c.fovTo ?? c.fov, e); sh.camera.updateProjectionMatrix(); }
  }
  sh.update?.(lt, p, t);
  // hook bubble / subtitles
  const isHook = s.i === 0 && story.hook;
  hook.box.style.display = isHook ? 'flex' : 'none';
  sub.box.style.display = isHook ? 'none' : 'block';
  const ws = (isHook ? hook.b : sub.fr).querySelectorAll('.w');
  const startW = isHook ? 0.0 : 0.12, per = isHook ? 0.0 : Math.min(0.11, 0.9 / Math.max(1, ws.length));
  ws.forEach((w, k) => { const a = K.clamp01((lt - startW - k * per) / 0.14); w.style.opacity = a; w.style.transform = `translateY(${(1 - a) * 18}px) scale(${0.9 + 0.1 * a})`; });
  if (isHook) { const a = K.clamp01(lt / 0.001); hook.b.style.opacity = a; }
  const ea = K.clamp01((lt - 0.12 - ws.length * per) / 0.25); sub.en.style.opacity = ea; sub.sp.style.opacity = K.clamp01(lt / 0.15);
  // quick dip between shots
  const fl = $('#flash'); fl.style.opacity = Math.max(0, 1 - lt / 0.12) * (s.i === 0 ? 0 : 0.85);
  renderer.render(sh.scene, sh.camera);
};
// audio cue list for the mixer
window.__audio = { total, end: total - END, shots: shots.map(s => ({ start: s.start, dur: s.dur, amb: s.amb ?? 'room', sfx: s.sfx ?? [] })), music: story.music ?? 'tension' };
await document.fonts.ready;
await window.__frame(0);
window.__ready = true;
