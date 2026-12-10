// Dev helper: lets the built-in bot play whole nights (no drawing) and prints how it went.
//   node tests/balance.mjs [skill=0.9] [nights=3] [stay]
// With "stay" as the third word, every round replays the first night (for sampling one night).
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const skill = Number(process.argv[2] || 0.9);
const nights = Number(process.argv[3] || 3);
const stay = process.argv[4] === 'stay';
const port = 4300 + Math.floor(Math.random() * 400);
const server = spawn(process.execPath, [path.join(root, 'tools/serve.mjs')], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 500));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 640, height: 360 } });
const errors = [];
page.on('console', (m) => {
  if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|GL_CLOSE_PATH_NV/.test(m.text())) errors.push(`[${m.type()}] ${m.text()}`);
});
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}\n${e.stack || ''}`));
await page.goto(`http://localhost:${port}/index.html?q=0`, { waitUntil: 'load' });
await page.waitForFunction(() => !!window.__boo, null, { timeout: 30000 });
const result = await page.evaluate(({ skill, nights, stay }) => {
  const boo = window.__boo;
  const g = boo.game;
  boo.hold = true;
  g.autoplay = true;
  g.botSkill = skill;
  const out = [];
  g.play();
  boo.sim(4);
  for (let n = 1; n <= nights; n++) {
    let t = 0;
    const marks = [];
    while ((g.mode === 'card' || g.mode === 'play') && t < 400) {
      boo.sim(1);
      t++;
      if (t % 30 === 0) marks.push(`${t}s:${g.litCount}`);
    }
    const win = g.mode === 'win';
    out.push({ night: g.night, win, used: +(g.duration - g.timeLeft).toFixed(0), of: g.duration, lit: g.litCount, stars: win ? g.stars : 0, score: g.score, marks: marks.join(' '), ...g.stats });
    boo.sim(12); // through the celebration to the results
    if (g.mode !== 'results') { out.push({ stuck: g.mode }); break; }
    if (!win) { g.retry(); continue; }
    if (stay) { g.ui.hideResults(); g.startNight(g.night); continue; }
    g.next();
    g.pickPerk(['cocoa', 'ribbon', 'lungs', 'magnet'][n - 1] || 'owl');
  }
  return out;
}, { skill, nights, stay });
for (const r of result) console.log(JSON.stringify(r));
console.log(errors.length ? errors.slice(0, 20).join('\n') : 'no console errors');
await browser.close();
server.kill();
