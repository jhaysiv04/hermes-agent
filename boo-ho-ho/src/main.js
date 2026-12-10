// Start-up: renderer, post-processing, the frame loop, quality control and saved settings.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SAVE_KEY } from './config.js';
import { Sound } from './audio.js';
import { Input } from './input.js';
import { UI } from './ui.js';
import { Game } from './game.js';

const LEVELS = [
  { name: 'Low', dpr: 1, bloom: false, shadows: false },
  { name: 'Medium', dpr: 1.25, bloom: true, shadows: false },
  { name: 'High', dpr: 1.5, bloom: true, shadows: true },
  { name: 'Ultra', dpr: 2, bloom: true, shadows: true },
];

function loadSave() {
  try {
    return JSON.parse(localStorage.getItem(SAVE_KEY)) || {};
  } catch {
    return {};
  }
}

function start(hot = {}) {
  const canvas = document.getElementById('game');
  const app = document.getElementById('app');
  const params = new URLSearchParams(location.search);
  const coarse = matchMedia('(pointer: coarse)').matches;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance' });
  } catch (e) {
    document.querySelector('#loading p').textContent = 'This game needs WebGL, which this browser has switched off.';
    return;
  }
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.setClearColor(0x05082a, 1);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.5, 2400);

  const saved = { ...loadSave(), ...hot };
  const store = {
    best: { score: saved.best?.score || 0, night: saved.best?.night || 0 },
    settings: { music: saved.settings?.music !== false, sfx: saved.settings?.sfx !== false, quality: saved.settings?.quality ?? 'auto' },
    save() {
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify({ best: this.best, settings: this.settings }));
      } catch {
        /* storage is a nicety, not a need */
      }
    },
    settingsView() {
      const q = this.settings.quality;
      return { music: this.settings.music, sfx: this.settings.sfx, qualityLabel: q === 'auto' ? 'Auto' : LEVELS[q].name };
    },
  };

  const view = {
    width: 1, height: 1, aspect: 1, dpr: 1, pxHeight: 1, hudTop: 74,
    reduceMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    snowCount: coarse ? 4500 : 7000,
  };

  const target = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: coarse ? 0 : 4 });
  const composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.55, 0.6, 0.88);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const sound = new Sound();
  sound.setMusic(store.settings.music);
  sound.setSfx(store.settings.sfx);
  const input = new Input(document.getElementById('touch'), document.getElementById('stick'));
  const handlers = {};
  const ui = new UI(handlers);
  const game = new Game({ scene, camera, sound, input, ui, view, store });

  // ---- quality ------------------------------------------------------------------
  const forced = params.get('q');
  let level = forced !== null ? Math.max(0, Math.min(3, Number(forced) || 0)) : store.settings.quality === 'auto' ? (coarse ? 2 : 3) : store.settings.quality;
  let auto = forced === null && store.settings.quality === 'auto';
  let drops = 0;
  function resize() {
    const w = Math.max(1, app.clientWidth);
    const h = Math.max(1, app.clientHeight);
    const L = LEVELS[level];
    const pr = Math.min(window.devicePixelRatio || 1, L.dpr);
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const safeTop = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--sat')) || 0;
    Object.assign(view, { width: w, height: h, aspect: w / h, dpr: pr, pxHeight: h * pr, hudTop: (w <= 700 ? 128 : 74) + safeTop });
  }
  function applyQuality() {
    const L = LEVELS[level];
    bloom.enabled = L.bloom;
    if (game.world.key.castShadow !== L.shadows) game.world.key.castShadow = L.shadows;
    resize();
  }
  applyQuality();
  addEventListener('resize', resize);
  addEventListener('orientationchange', () => setTimeout(resize, 250));
  if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);

  // ---- buttons --------------------------------------------------------------------
  const applySound = () => {
    sound.setMusic(store.settings.music);
    sound.setSfx(store.settings.sfx);
    ui.settings(store.settingsView());
    store.save();
  };
  Object.assign(handlers, {
    click: () => {
      sound.unlock();
      sound.play('click');
    },
    play: () => {
      sound.unlock();
      game.play();
    },
    pause: () => game.pause(),
    resume: () => game.resume(),
    restart: () => game.restart(),
    quit: () => game.quit(),
    go: () => game.go(),
    next: () => game.next(),
    retry: () => game.retry(),
    perk: (id) => game.pickPerk(id),
    perkPicked: () => sound.play('unwrap'),
    star: (i) => sound.play('star', i),
    boo: () => {
      game.wantBoo = true;
    },
    shake: () => {
      game.wantShake = true;
    },
    mute: () => {
      const on = !(store.settings.music || store.settings.sfx);
      store.settings.music = store.settings.sfx = on;
      applySound();
    },
    music: () => {
      store.settings.music = !store.settings.music;
      applySound();
    },
    sfx: () => {
      store.settings.sfx = !store.settings.sfx;
      applySound();
    },
    quality: () => {
      const q = store.settings.quality;
      store.settings.quality = q === 'auto' ? 0 : q >= LEVELS.length - 1 ? 'auto' : q + 1;
      auto = store.settings.quality === 'auto';
      level = auto ? (coarse ? 2 : 3) : store.settings.quality;
      drops = 0;
      applyQuality();
      ui.settings(store.settingsView());
      store.save();
    },
  });
  ui.settings(store.settingsView());
  input.onAny = () => sound.unlock();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      game.pause();
      sound.suspend();
    } else if (!game.paused) sound.resume();
  });

  // ---- frame loop -----------------------------------------------------------------
  let last = performance.now();
  let acc = 0;
  let frames = 0;
  let good = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    const raw = (now - last) / 1000;
    last = now;
    const dt = Math.min(raw, 0.066);
    if (hooks.hold) return; // a test is driving the clock by hand
    game.update(dt);
    composer.render(dt);

    // step the picture quality down if this device is struggling
    if (auto && raw < 0.5 && !game.paused) {
      acc += raw;
      frames++;
      if (acc >= 2.5) {
        const fps = frames / acc;
        acc = 0;
        frames = 0;
        if (fps < 42 && level > 0) {
          level--;
          drops++;
          good = 0;
          applyQuality();
        } else if (fps > 57 && drops === 1 && level < 3 && ++good >= 6) {
          level++;
          drops++;
          good = 0;
          applyQuality();
        }
      }
    }
  }

  // Hooks for tests and for editing the page while it runs.
  const hooks = (window.__boo = {
    game, sound, store, renderer, view,
    hold: false,
    /** Advance the game without drawing: sim(60) plays a minute in an instant. */
    sim(seconds, step = 1 / 30) {
      for (let t = 0; t < seconds; t += step) game.update(step);
    },
    render: () => composer.render(0),
    setQuality(q) {
      auto = false;
      level = q;
      applyQuality();
    },
  });
  window.claude?.hot?.snapshot?.(() => ({ best: store.best, settings: store.settings }));

  game.update(0.016);
  composer.render(0);
  ui.loaded();
  requestAnimationFrame((t) => {
    last = t;
    requestAnimationFrame(frame);
  });
}

// Web fonts first, so the words painted into textures use them.
function boot(hot) {
  const go = () => start(hot);
  let fonts = null;
  try {
    fonts = Promise.all([document.fonts.load('400 20px "Titan One"'), document.fonts.load('700 16px "Grandstander"')]);
  } catch {
    fonts = null;
  }
  if (fonts) Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))]).then(go, go);
  else go();
}

if (window.claude?.hot?.ready) window.claude.hot.ready(boot);
else boot(window.claude?.hot?.data ?? {});
