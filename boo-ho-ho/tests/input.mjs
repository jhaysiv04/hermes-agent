// Dev helper: plays with real clicks, keys and touches (the game's own clock), and reports what happened.
import { createRequire } from 'node:module';
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const port = 4300 + Math.floor(Math.random() * 400);
const server = spawn(process.execPath, [path.join(root, 'tools/serve.mjs')], { env: { ...process.env, PORT: String(port) }, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 500));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=user-gesture-required'] });
const errors = [];
const results = [];
const check = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
const watch = (page) => {
  page.on('console', (m) => {
    if ((m.type() === 'error' || m.type() === 'warning') && !/GPU stall|GL_CLOSE_PATH_NV/.test(m.text())) errors.push(`[${m.type()}] ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`[pageerror] ${e.message}\n${e.stack || ''}`));
};
const G = (page, fn, arg) => page.evaluate(fn, arg);
const mode = (page) => G(page, () => window.__boo.game.mode);
const until = async (page, want, ms = 40000) => {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    if ((await mode(page)) === want) return true;
    await page.waitForTimeout(150);
  }
  return false;
};

// ---------------- desktop: mouse and keyboard ----------------
{
  const page = await browser.newPage({ viewport: { width: 640, height: 400 } });
  watch(page);
  await page.goto(`http://localhost:${port}/index.html?q=0`, { waitUntil: 'load' });
  await page.waitForFunction(() => !!window.__boo, null, { timeout: 30000 });
  check('starts on the title screen', (await mode(page)) === 'title');
  check('sound is locked before a click', (await G(page, () => window.__boo.sound.ctx ? window.__boo.sound.ctx.state : 'none')) !== 'running');
  await page.click('#btn-play', { force: true });
  await page.waitForTimeout(300);
  check('PLAY click starts the intro', ['intro', 'card'].includes(await mode(page)), await mode(page));
  check('sound unlocked by the click', (await G(page, () => window.__boo.sound.ctx && window.__boo.sound.ctx.state)) === 'running');
  check('night card appears', await until(page, 'card'));
  await page.click('#btn-go', { force: true });
  check('LET\'S GO starts play', await until(page, 'play', 3000));
  const n0 = await G(page, () => window.__boo.game.ghost.n.toArray());
  await page.keyboard.down('KeyW');
  await page.waitForTimeout(1500);
  await page.keyboard.up('KeyW');
  const n1 = await G(page, () => window.__boo.game.ghost.n.toArray());
  const moved = Math.hypot(n1[0] - n0[0], n1[1] - n0[1], n1[2] - n0[2]) * 16;
  check('W moves the ghost', moved > 0.5, `${moved.toFixed(2)} units`);
  await page.keyboard.press('Space');
  await page.waitForTimeout(250);
  check('Space shouts BOO', (await G(page, () => window.__boo.game.booCd)) > 0);
  await page.keyboard.press('KeyP');
  await page.waitForTimeout(250);
  check('P pauses', await G(page, () => window.__boo.game.paused && !document.getElementById('pause').hidden));
  const tPaused = await G(page, () => window.__boo.game.timeLeft);
  await page.waitForTimeout(700);
  check('clock stops while paused', (await G(page, () => window.__boo.game.timeLeft)) === tPaused);
  await page.click('#tog-music', { force: true });
  check('music toggle flips', (await G(page, () => document.getElementById('tog-music').getAttribute('aria-pressed'))) === 'false');
  await page.click('#tog-music', { force: true });
  await page.click('#tog-quality', { force: true });
  check('graphics toggle changes label', /Graphics: /.test(await G(page, () => document.getElementById('tog-quality').textContent)), await G(page, () => document.getElementById('tog-quality').textContent));
  await page.click('#btn-resume', { force: true });
  await page.waitForTimeout(200);
  check('RESUME resumes', !(await G(page, () => window.__boo.game.paused)));
  await page.setViewportSize({ width: 900, height: 500 });
  await page.waitForTimeout(500);
  const size = await G(page, () => { const c = document.getElementById('game'); return [c.clientWidth, c.clientHeight, window.__boo.view.width, window.__boo.view.height]; });
  check('canvas follows a window resize', size[0] === 900 && size[1] === 500 && size[2] === 900, size.join(','));
  // sunrise: run the clock out and retry
  await G(page, () => { window.__boo.game.timeLeft = 0.3; });
  check('running out of time fails the night', await until(page, 'fail', 5000));
  check('results appear after a fail', await until(page, 'results', 20000));
  check('retry button is offered', await G(page, () => !document.getElementById('btn-retry').hidden && document.getElementById('btn-next').hidden));
  await page.click('#btn-retry', { force: true });
  check('TRY AGAIN restarts the same night', (await until(page, 'card', 3000)) && (await G(page, () => window.__boo.game.night)) === 1);
  await page.keyboard.press('Enter');
  check('Enter confirms the card', await until(page, 'play', 3000));
  await page.keyboard.press('Escape');
  await page.waitForTimeout(200);
  await page.click('#btn-quit', { force: true });
  check('QUIT returns to the title', await until(page, 'title', 3000));
  const saved = await G(page, () => { try { return localStorage.getItem('boo-ho-ho.v1'); } catch { return 'blocked'; } });
  check('progress is saved', !!saved && saved.includes('best'), String(saved).slice(0, 80));
  await page.close();
}

// ---------------- phone: touch ----------------
{
  const page = await browser.newPage({ viewport: { width: 390, height: 700 }, hasTouch: true, isMobile: true });
  watch(page);
  await page.goto(`http://localhost:${port}/index.html?q=0`, { waitUntil: 'load' });
  await page.waitForFunction(() => !!window.__boo, null, { timeout: 30000 });
  await page.tap('#btn-play', { force: true });
  check('tap PLAY starts (phone)', await until(page, 'card'));
  await page.tap('#btn-go', { force: true });
  check('tap LET\'S GO (phone)', await until(page, 'play', 3000));
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
  const n0 = await G(page, () => window.__boo.game.ghost.n.toArray());
  await touch('touchStart', 120, 430);
  await page.waitForTimeout(60);
  await touch('touchMove', 150, 400);
  await page.waitForTimeout(60);
  await touch('touchMove', 190, 360);
  await page.waitForTimeout(200);
  const stick = await G(page, () => ({ x: window.__boo.game.input.x, y: window.__boo.game.input.y, on: document.getElementById('stick').classList.contains('on') }));
  check('dragging shows the thumb stick and steers', stick.on && stick.x > 0.3 && stick.y > 0.3, JSON.stringify(stick));
  await page.waitForTimeout(1200);
  await touch('touchEnd', 190, 360);
  await page.waitForTimeout(100);
  const n1 = await G(page, () => window.__boo.game.ghost.n.toArray());
  const moved = Math.hypot(n1[0] - n0[0], n1[1] - n0[1], n1[2] - n0[2]) * 16;
  check('touch drag moves the ghost', moved > 0.5, `${moved.toFixed(2)} units`);
  check('stick hides on release', !(await G(page, () => document.getElementById('stick').classList.contains('on'))));
  await page.tap('#btn-boo', { force: true });
  await page.waitForTimeout(250);
  check('BOO button works by touch', (await G(page, () => window.__boo.game.booCd)) > 0);
  await G(page, () => { window.__boo.game.shakeMeter = 1; });
  await page.waitForTimeout(200);
  await page.tap('#btn-shake', { force: true });
  await page.waitForTimeout(250);
  check('SHAKE button works by touch', (await G(page, () => window.__boo.game.shakeMeter)) < 0.5);
  await page.tap('#btn-pause', { force: true });
  await page.waitForTimeout(250);
  check('pause button works by touch', await G(page, () => window.__boo.game.paused));
  await page.close();
}

console.log(results.join('\n'));
console.log(errors.length ? errors.slice(0, 30).join('\n') : 'no console errors');
await browser.close();
server.kill();
