import * as THREE from 'three';
import * as K from './kit.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const params = new URLSearchParams(location.search);
const story = (await import(`./stories/${params.get('story')}.js`)).default;

const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(1080, 1920, false);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = story.exposure ?? 1.05;

const END = story.endDur ?? 4.2;
let composer = null, rpass = null, grade = null;
if (story.look === 'cine') {
  composer = new EffectComposer(renderer); composer.setPixelRatio(1); composer.setSize(1080, 1920);
  rpass = new RenderPass(new THREE.Scene(), new THREE.PerspectiveCamera()); composer.addPass(rpass);
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(540, 960), story.bloom ?? 0.45, 0.55, 0.82));
  composer.addPass(new OutputPass());
  grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uWarm: { value: story.warm ?? 0.06 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; uniform float uWarm; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)) + uTime*17.0) * 43758.5453); }
      void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb;
        c = mix(c, c*c*(3.0-2.0*c), 0.35);
        float l = dot(c, vec3(0.299,0.587,0.114)); c = mix(vec3(l), c, 1.12);
        c += vec3(uWarm, uWarm*0.45, -uWarm*0.6) * (1.0 - l);
        vec2 d = vUv - 0.5; c *= 1.0 - 0.55*dot(d*vec2(1.0,0.75), d*vec2(1.0,0.75))*1.6;
        c += (h(vUv*1000.0) - 0.5) * 0.035;
        gl_FragColor = vec4(c, 1.0); }` });
  composer.addPass(grade);
}
let acc = 0;
const shots = story.shots.map((s, i) => { const o = { ...s, i, start: acc }; acc += s.dur; return o; });
const total = acc + END;

// words: "Le <g>Louvre</g> est fermé" -> [{t,g}]
function words(str) {
  const out = []; str = str.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); const re = /<g>(.*?)<\/g>|([^<]+)/g; let m;
  while ((m = re.exec(str))) { const gold = !!m[1]; (m[1] ?? m[2]).split(/([ \t\n]+)/).forEach(w => { if (!w.trim()) return; if (w[0] === '\u00a0' && out.length) { const pv = out[out.length - 1]; pv.t += pv.g === gold ? w : (gold ? '<span class="g">' + w + '</span>' : '<span style="color:#fff">' + w + '</span>'); return; } out.push({ t: w, g: gold }); }); }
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
end.querySelector('.sig').innerHTML = story.end.send ? '' : 'Parcours ta ville,<br><i>collectionne l’histoire.</i>';
end.querySelector('.send').innerHTML = story.end.send ?? '';
if (story.end.send) { end.querySelector('.logo').style.visibility = 'hidden'; end.querySelector('.path').style.visibility = 'hidden'; }
const pin = $('#pin'), cover = $('#cover');
if (story.pin) { pin.style.display = 'flex'; pin.querySelector('.m').textContent = story.pin.icon ?? 'M'; pin.querySelector('.t').textContent = story.pin.t; pin.querySelector('.s').textContent = story.pin.s ?? ''; }
if (story.cover) { cover.querySelector('.ctag').textContent = story.cover.tag; cover.querySelector('.ctag').style.background = story.cover.color ?? '#b23a2c'; cover.querySelector('.ctitle').innerHTML = story.cover.title; }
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
    end.style.display = 'block'; pin.style.display = 'none'; cover.style.display = 'none';
    const lt = t - (total - END);
    const ap = (el, d) => { const k = K.clamp01((lt - d) / 0.45); el.style.opacity = k; el.style.transform = `translateY(${(1 - K.ease(k)) * 30}px)`; };
    ap(end.querySelector('.kicker'), 0.05); ap(end.querySelector('.q'), 0.25); ap(end.querySelector('.sig'), 1.2); ap(end.querySelector('.send'), 0.9); ap(end.querySelector('.logo'), 1.6); ap(end.querySelector('.path'), 1.8);
    return;
  }
  end.style.display = 'none';
  if (story.pin) pin.style.display = 'flex';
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
  const showCover = isHook && story.cover; cover.style.display = showCover ? 'flex' : 'none'; $('#hud').style.display = showCover ? 'none' : 'block';
  if (showCover) { const k = K.clamp01(lt / 0.25); cover.style.transform = `scale(${1.15 - 0.15 * K.ease(k)})`; }
  sub.box.style.display = isHook ? 'none' : 'block';
  const ws = (isHook ? hook.b : sub.fr).querySelectorAll('.w');
  const startW = isHook ? 0.0 : 0.12, per = isHook ? 0.0 : Math.min(0.11, 0.9 / Math.max(1, ws.length));
  ws.forEach((w, k) => { const a = K.clamp01((lt - startW - k * per) / 0.14); w.style.opacity = a; w.style.transform = `translateY(${(1 - a) * 18}px) scale(${0.9 + 0.1 * a})`; });
  if (isHook) { const a = K.clamp01(lt / 0.001); hook.b.style.opacity = a; }
  const ea = K.clamp01((lt - 0.12 - ws.length * per) / 0.25); sub.en.style.opacity = ea; sub.sp.style.opacity = K.clamp01(lt / 0.15);
  // quick dip between shots
  const fl = $('#flash'); fl.style.opacity = Math.max(0, 1 - lt / 0.12) * (s.i === 0 ? 0 : 0.85);
  if (composer) { rpass.scene = sh.scene; rpass.camera = sh.camera; grade.uniforms.uTime.value = t; composer.render(); } else renderer.render(sh.scene, sh.camera);
};
// audio cue list for the mixer
window.__audio = { total, end: total - END, shots: shots.map(s => ({ start: s.start, dur: s.dur, amb: s.amb ?? 'room', sfx: s.sfx ?? [] })), music: story.music ?? 'tension' };
await document.fonts.ready;
await window.__frame(0);
window.__ready = true;
