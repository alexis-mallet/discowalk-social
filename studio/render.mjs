// Usage: node render.mjs <story> [--preview t1,t2,...] [--fps 30]
import { createRequire } from 'module';
const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn, execFileSync } from 'child_process';

const dir = path.dirname(new URL(import.meta.url).pathname);
const id = process.argv[2];
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const fps = Number(arg('--fps') ?? 30);
const out = path.join(dir, 'out'); fs.mkdirSync(out, { recursive: true });

const types = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  const p = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
  fs.readFile(p, (e, b) => { if (e) { res.writeHead(404); res.end(); return; } res.writeHead(200, { 'content-type': types[path.extname(p)] ?? 'application/octet-stream' }); res.end(b); });
}).listen(0);
const port = server.address().port;

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('console', m => { if (m.type() === 'error') console.error('[page]', m.text()); });
page.on('pageerror', e => console.error('[pageerror]', e.message));
await page.goto(`http://localhost:${port}/index.html?story=${id}`);
await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
const total = await page.evaluate(() => window.__duration);
const stage = await page.$('#stage');

const prev = arg('--preview');
if (prev) {
  const ts = prev === 'auto' ? await page.evaluate(() => window.__audio.shots.map(s => s.start + s.dur * 0.6).concat([window.__duration - 0.5])) : prev.split(',').map(Number);
  for (const t of ts) { await page.evaluate(t => window.__frame(t), t); await stage.screenshot({ path: path.join(out, `${id}_p${t.toFixed(1)}.png`) }); }
  console.log('preview', ts.length);
} else {
  fs.writeFileSync(path.join(out, `${id}.audio.json`), JSON.stringify(await page.evaluate(() => window.__audio)));
  const n = Math.round(total * fps);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', path.join(out, `${id}.noaudio.mp4`)], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.__frame(t), i / fps);
    const buf = await stage.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i === 0) fs.writeFileSync(path.join(out, `${id}.jpg`), await stage.screenshot({ type: 'jpeg', quality: 92 }));
    if (i % 150 === 0) console.log(id, i, '/', n, ((Date.now() - t0) / 1000).toFixed(0) + 's');
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  execFileSync('python3', [path.join(dir, 'mix.py'), path.join(out, `${id}.audio.json`), path.join(out, `${id}.wav`)]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(out, `${id}.noaudio.mp4`), '-i', path.join(out, `${id}.wav`), '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', path.join(out, `${id}.mp4`)]);
  console.log('done', id, ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
await browser.close(); server.close();
