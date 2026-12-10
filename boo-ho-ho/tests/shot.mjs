// Dev helper: loads the built game in headless Chromium, runs a short script of steps,
// reports console errors and saves screenshots.
//
//   node tests/shot.mjs <outDir> <width> <height> "<step> ;; <step> ;; ..."
//
// Steps:  sim:<seconds>   run the game clock forward
//         shot:<name>     save a screenshot
//         play            press PLAY and run to the first night card
//         go              dismiss the night card
//         bot             let the built-in bot play
//         state           print a one-line summary of the game
//         js:<code>       run code in the page (the game is `g`, hooks are `boo`)
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = process.argv[2] || path.join(root, 'tests/out');
const width = Number(process.argv[3] || 1280);
const height = Number(process.argv[4] || 720);
const steps = (process.argv[5] || 'sim:2 ;; shot:title').split(';;').map((s) => s.trim()).filter(Boolean);
const port = 4300 + Math.floor(Math.random() * 400);
const phone = width < 700 || height < 500;

const server = spawn(process.execPath, [path.join(root, 'tools/serve.mjs')], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 500));

const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, hasTouch: phone, isMobile: phone });
const errors = [];
page.on('console', (m) => {
  if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|GL_CLOSE_PATH_NV/.test(m.text())) errors.push(`[${m.type()}] ${m.text()}`);
});
page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}\n${e.stack || ''}`));

const sim = (s) => page.evaluate((sec) => window.__boo.sim(sec), s);
try {
  await page.goto(`http://localhost:${port}/index.html?q=${process.env.Q || 3}`, { waitUntil: 'load' });
  await page.waitForFunction(() => !!window.__boo, null, { timeout: 30000 });
  await page.waitForTimeout(500);
  await page.evaluate(() => { window.__boo.hold = true; });
  for (const step of steps) {
    const i = step.indexOf(':');
    const cmd = i < 0 ? step : step.slice(0, i);
    const arg = i < 0 ? '' : step.slice(i + 1).trim();
    if (cmd === 'sim') await sim(Number(arg));
    else if (cmd === 'shot') {
      await page.evaluate(() => window.__boo.render());
      await page.screenshot({ path: path.join(out, `${arg}-${width}x${height}.png`) });
      console.log('saved', arg);
    } else if (cmd === 'play') {
      await page.evaluate(() => window.__boo.game.play());
      await sim(3.6);
    } else if (cmd === 'go') await page.evaluate(() => window.__boo.game.go());
    else if (cmd === 'bot') await page.evaluate(() => { window.__boo.game.autoplay = true; });
    else if (cmd === 'wait') await page.waitForTimeout(Number(arg));
    else if (cmd === 'state') {
      console.log(JSON.stringify(await page.evaluate(() => {
        const g = window.__boo.game;
        return { mode: g.mode, night: g.night, score: g.score, timeLeft: g.timeLeft && +g.timeLeft.toFixed(1), lit: g.litCount, tail: g.tail.length, bugs: g.bugs.filter((b) => b.alive).length, stats: g.stats };
      })));
    } else if (cmd === 'js') {
      const r = await page.evaluate((code) => { const boo = window.__boo; const g = boo.game; return (0, eval)(`(function(boo,g){${code}})`)(boo, g); }, arg);
      if (r !== undefined) console.log(JSON.stringify(r));
    } else throw new Error('unknown step ' + step);
  }
} catch (e) {
  errors.push('[script] ' + e.message);
}
console.log(errors.length ? errors.slice(0, 40).join('\n') : 'no console errors');
await browser.close();
server.kill();
