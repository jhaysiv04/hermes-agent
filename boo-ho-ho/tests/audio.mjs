// Dev helper: unlocks the sound with a real click, then measures how loud the music and each effect is.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const port = 4300 + Math.floor(Math.random() * 400);
const server = spawn(process.execPath, [path.join(root, 'tools/serve.mjs')], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 500));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 480, height: 300 } });
const errors = [];
page.on('console', (m) => {
  if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|GL_CLOSE_PATH_NV/.test(m.text())) errors.push(`[${m.type()}] ${m.text()}`);
});
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}\n${e.stack || ''}`));
await page.goto(`http://localhost:${port}/index.html?q=0`, { waitUntil: 'load' });
await page.waitForFunction(() => !!window.__boo, null, { timeout: 30000 });
await page.click('#btn-sound', { force: true }); // a real gesture: mutes
await page.click('#btn-sound', { force: true }); // ...and unmutes again
await page.evaluate(() => { window.__boo.hold = true; });
const out = await page.evaluate(async () => {
  const s = window.__boo.sound;
  s.unlock();
  const ctx = s.ctx;
  const an = ctx.createAnalyser();
  an.fftSize = 2048;
  s.master.connect(an);
  const buf = new Float32Array(an.fftSize);
  const listen = async (ms) => {
    let peak = 0;
    let sum = 0;
    let n = 0;
    const t0 = performance.now();
    while (performance.now() - t0 < ms) {
      an.getFloatTimeDomainData(buf);
      for (const v of buf) {
        if (!Number.isFinite(v)) return { peak: NaN, rms: NaN };
        peak = Math.max(peak, Math.abs(v));
        sum += v * v;
        n++;
      }
      await new Promise((r) => setTimeout(r, 20));
    }
    return { peak: +peak.toFixed(3), rms: +Math.sqrt(sum / n).toFixed(3) };
  };
  const res = { state: ctx.state, rate: ctx.sampleRate };
  s.setMode('title');
  res.titleMusic = await listen(3000);
  s.setMode('game');
  s.setIntensity(0);
  res.gameMusic0 = await listen(3000);
  s.setIntensity(3);
  res.gameMusic3 = await listen(3500);
  s.setTension(true);
  res.gameTense = await listen(2500);
  s.setTension(false);
  s.setMode('off');
  await new Promise((r) => setTimeout(r, 900));
  res.silence = await listen(500);
  const names = ['click', 'pickup', 'full', 'deliver', 'house', 'whoosh', 'boo', 'bah', 'eek', 'poof', 'chew', 'unplug', 'relight', 'steal', 'candy', 'magic', 'land', 'drop', 'shakeReady', 'shake', 'tick', 'card', 'go', 'lightsOut', 'star', 'count', 'unwrap', 'firework', 'win', 'fail', 'hoho'];
  res.sfx = {};
  for (const name of names) {
    try {
      s.play(name, 2);
      const r = await listen(name === 'win' || name === 'fail' || name === 'hoho' || name === 'shake' ? 1500 : 600);
      res.sfx[name] = r.peak;
    } catch (e) {
      res.sfx[name] = 'ERROR ' + e.message;
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  return res;
});
console.log(JSON.stringify(out, null, 1));
console.log(errors.length ? errors.slice(0, 30).join('\n') : 'no console errors');
await browser.close();
server.kill();
