// The rules of the game, the camera, and the glue between world, actors, sound and interface.
import * as THREE from 'three';
import { R, HOVER, MAGIC, PLAYER, SCORE, PERKS, nightConfig } from './config.js';
import { TAU, clamp, lerp, damp, rand, ease, arc, tangentToward, anyTangent, Spring } from './util.js';
import { createWorld } from './world.js';
import { Ghost } from './ghost.js';
import { Fx } from './fx.js';
import { createKit, Present, Humbug, Candy, Sleigh, PRESENT_LOOK } from './actors.js';
import { clock } from './ui.js';

const CAM_H = 13.2;
const CAM_B = 9.6;
const V = () => new THREE.Vector3();
const _v = V();
const _a = V();
const _b = V();
const _t = V();
const _r = V();
const _f = V();
const _cf = V();
const _look = V();
const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const WORLD_UP = new THREE.Vector3(0, 1, 0);
const TITLE_TURN = 0.085; // how fast the title view circles the globe, radians a second
const TITLE_TILT = 0.24; // how far above the planet's equator the title view sits
const FROST = new THREE.Color(0.6, 0.95, 1.0);
const GOLD = new THREE.Color(1, 0.8, 0.3);
const WHITE = new THREE.Color(1, 1, 1);
const SPARK = new THREE.Color(1, 0.85, 0.3);
const fmt = (n) => Math.round(n).toLocaleString('en-US');

export class Game {
  constructor(o) {
    Object.assign(this, o); // scene, camera, sound, input, ui, view, store
    this.world = createWorld({ scene: this.scene, snowCount: this.view.snowCount });
    this.fx = new Fx(this.world);
    this.kit = createKit(this.world);
    this.ghost = new Ghost(this.world);
    this.sleigh = new Sleigh(this.world, this.fx);
    this.presents = [];
    this.bugs = [];
    this.candies = [];
    this.tail = [];
    this.jobs = [];
    this.perks = {};
    this.steer = { x: 0, y: 0 };
    this.time = 0;
    this.modeT = 0;
    this.mode = 'title';
    this.paused = false;
    this.freeze = 0;
    this.score = 0;
    this.night = 0;
    this.streak = 0;
    this.streakT = 0;
    this.booCd = 0;
    this.shakeMeter = 0;
    this.stormUntil = 0;
    this.trauma = 0;
    this.zoom = new Spring(1, 55, 9);
    this.inside = 0;
    this.blend = 0;
    this.titleAngle = 0.9;
    this.focusN = this.ghost.n.clone();
    this.spawnN = V();
    this.wanderN = this.ghost.n.clone();
    this.wanderT = 0;
    this.attractT = 3;
    this.restT = 0;
    this.greet = 0;
    this.viewerN = V();
    this.poseA = { pos: V(), quat: new THREE.Quaternion(), fov: 40 };
    this.poseB = { pos: V(), quat: new THREE.Quaternion(), fov: 40 };
    this.proj = { x: 0, y: 0, front: false, hidden: false, on: false };
    this.houseState = this.world.houses.map(() => ({ have: 0, need: 0, lit: false, warn: false, out: false }));
    this.carryCss = [];
    this.arrowList = [];
    this.arrowPool = Array.from({ length: 10 }, () => ({ x: 0, y: 0, angle: 0, css: '', symbol: '', cls: '' }));
    this.tips = {};
    this.stats = {};
    this.autoplay = false;
    this.botSkill = 0.9;

    this.fx.onBoom = () => {
      if (this.mode !== 'title') this.sound.play('firework');
    };
    this.world.onBrush = (tree) => {
      _v.copy(tree.n).multiplyScalar(this.world.surfaceR(tree.n) + 1.7 * tree.scale);
      this.fx.puff(_v, tree.n, 5, 1.5, 0.36);
    };

    // a beam of light over each house, shown when you carry something it wants
    this.beacons = this.world.houses.map((h) => {
      const m = new THREE.Mesh(
        this.kit.beamGeo,
        new THREE.MeshBasicMaterial({
          map: this.kit.beamTex, color: new THREE.Color(h.color.hex).multiplyScalar(1.7), transparent: true, opacity: 0,
          blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
        }),
      );
      m.position.copy(h.group.position).addScaledVector(h.n, 2.3);
      m.quaternion.copy(h.group.quaternion);
      m.scale.set(2.6, 1.35, 2.6);
      m.renderOrder = 6;
      m.visible = false;
      this.world.root.add(m);
      return m;
    });

    this.enterTitle();
    this.updateCamera(0);
  }

  // ---- numbers that gifts can change -----------------------------------------
  perk(id) {
    return this.perks[id] || 0;
  }
  get carryCap() {
    return PLAYER.carry + 2 * this.perk('ribbon');
  }
  get booRadius() {
    return PLAYER.booRadius * (1 + 0.3 * this.perk('lungs'));
  }
  get booCooldown() {
    return PLAYER.booCooldown * Math.pow(0.7, this.perk('breath'));
  }
  get magnetRadius() {
    return PLAYER.pickupRadius * (1 + 0.9 * this.perk('magnet'));
  }
  get streakWindow() {
    return PLAYER.streakWindow * (1 + 0.6 * this.perk('streak'));
  }

  // ---- small helpers -----------------------------------------------------------
  after(delay, fn, any = false) {
    this.jobs.push({ t: this.time + delay, fn, mode: any ? null : this.mode });
  }

  project(p) {
    const cam = this.camera;
    const out = this.proj;
    _v.copy(p).applyMatrix4(cam.matrixWorldInverse);
    out.front = _v.z < -0.1;
    _v.applyMatrix4(cam.projectionMatrix);
    out.x = (_v.x * 0.5 + 0.5) * this.view.width;
    out.y = (-_v.y * 0.5 + 0.5) * this.view.height;
    // is the planet in the way?
    _a.copy(p).sub(cam.position);
    const t = clamp(-cam.position.dot(_a) / _a.lengthSq(), 0, 1);
    _b.copy(cam.position).addScaledVector(_a, t);
    out.hidden = !out.front || (t > 0 && t < 0.97 && _b.length() < R - 0.5);
    out.on = !out.hidden && out.x > 0 && out.x < this.view.width && out.y > 0 && out.y < this.view.height;
    return out;
  }

  popAt(pos, text, cls) {
    const p = this.project(pos);
    if (p.hidden) return;
    const v = this.view;
    const half = Math.min(v.width / 2 - 4, text.length * (cls && cls.includes('big') ? 10.5 : 7.5) + 8);
    this.ui.pop(clamp(p.x, half, v.width - half), clamp(p.y, v.hudTop + 96, v.height - 150), text, cls, v.hudTop + 50);
  }

  say(pos, text, cls) {
    const p = this.project(pos);
    if (!p.on) return;
    this.ui.bubble(p.x, p.y, text, cls);
  }

  near(n, range = 15) {
    return arc(n, this.ghost.n) * R < range;
  }

  addScore(points, pos, cls = '', label) {
    this.score += points;
    if (pos) this.popAt(pos, label || `+${points}`, cls);
  }

  charge(amount) {
    const was = this.shakeMeter;
    this.shakeMeter = Math.min(1, was + amount * (1 + 0.45 * this.perk('globe')));
    if (was < 1 && this.shakeMeter >= 1) {
      this.sound.play('shakeReady');
      this.ui.toast('SHAKE READY!', 'cool');
    }
  }

  // ---- pools ---------------------------------------------------------------------
  getPresent() {
    for (const p of this.presents) if (p.state === 'gone') return p;
    const p = new Present(this.kit);
    this.presents.push(p);
    return p;
  }
  getBug(snatcher) {
    for (const b of this.bugs) if (!b.alive && b.snatcher === snatcher) return b;
    const b = new Humbug(this.kit, snatcher);
    this.bugs.push(b);
    return b;
  }
  getCandy() {
    for (const c of this.candies) if (!c.alive) return c;
    if (this.candies.length >= 30) return null;
    const c = new Candy(this.kit);
    this.candies.push(c);
    return c;
  }
  clearActors() {
    for (const p of this.presents) p.remove();
    for (const b of this.bugs) b.kill();
    for (const c of this.candies) {
      c.alive = false;
      c.mesh.visible = false;
    }
    this.tail.length = 0;
    this.jobs.length = 0;
    for (const h of this.world.houses) h.chewing = 0;
  }

  // =====================================================================
  // Flow
  // =====================================================================
  setMode(mode) {
    this.mode = mode;
    this.modeT = 0;
    this.ui.app.dataset.mode = mode;
  }

  enterTitle() {
    const w = this.world;
    this.clearActors();
    this.setMode('title');
    this.paused = false;
    this.restT = 0;
    this.wanderT = 0;
    this.inside = 0;
    this.blend = 0;
    for (const h of w.houses) {
      h.reset(2);
      h.showcase(true);
      h.xray = false;
    }
    w.setTreeProgress(8);
    w.setStar(true);
    w.setDawn(0);
    this.stormUntil = 0;
    this.zoom.snap(1);
    this.trauma = 0;
    this.ghost.speedMul = 1;
    this.ghost.setExpr('idle', 0);
    this.sleigh.radiusTarget = 21.5;
    this.sleigh.size = 0.5;
    const ui = this.ui;
    ui.showHud(false);
    ui.hideCard();
    ui.hideResults();
    ui.pause(false);
    ui.el.perks.hidden = true;
    ui.showTitle(true, this.store.best);
    ui.dawn(0);
    ui.danger(0);
    this.input.enabled = false;
    this.sound.setMode('title');
    this.sound.setTension(false);
  }

  play() {
    if (this.mode !== 'title') return;
    this.setMode('intro');
    this.ghost.watch = null;
    this.restT = 0;
    this.introDark = false;
    this.ui.showTitle(false);
    this.sound.play('whoosh');
    // land on the side of the planet that faces the camera, looking toward the big tree
    const a = this.titleAngle;
    const lat = (56 * Math.PI) / 180;
    this.spawnN.set(Math.cos(a) * Math.cos(lat), Math.sin(lat), Math.sin(a) * Math.cos(lat));
    this.perks = {};
    this.score = 0;
    this.shakeMeter = 0;
    this.tips = {};
    this.ui.score(0, true);
  }

  startNight(n) {
    const w = this.world;
    this.clearActors();
    this.night = n;
    this.cfg = nightConfig(n);
    this.duration = this.cfg.duration + 25 * this.perk('owl');
    this.timeLeft = this.duration;
    for (const h of w.houses) {
      h.reset(this.cfg.need);
      h.xray = false;
    }
    w.setTreeProgress(0);
    w.setStar(false);
    w.setDawn(0);
    this.stormUntil = 0;
    this.litCount = 0;
    this.firstLit = false;
    this.streak = 0;
    this.streakT = 0;
    this.booCd = 0;
    this.spawnT = 1.2;
    this.bugT = this.cfg.humbug.first;
    this.blizzardT = 16;
    this.lastTick = 99;
    this.lastFull = -9;
    this.scoreAtStart = this.score;
    this.stats = { delivered: 0, bestStreak: 0, scared: 0, rescued: 0, catches: 0 };
    this.ghost.speedMul = 1 + 0.14 * this.perk('cocoa');
    this.ghost.setExpr('idle', 0);
    this.inside = 1;
    this.blend = 1;
    this.sleigh.radiusTarget = 27;
    this.sleigh.size = 0.8;
    this.setMode('card');
    this.input.enabled = false;
    this.ui.showHud(false);
    this.ui.dawn(0);
    this.ui.danger(0);
    this.ui.card(this.cfg, clock(this.duration));
    this.sound.play('card');
    this.sound.setMode('game');
    this.sound.setIntensity(0);
    this.sound.setTension(false);
    this.store.best.night = Math.max(this.store.best.night || 1, n);
  }

  go() {
    if (this.mode !== 'card') return;
    this.setMode('play');
    this.ui.hideCard();
    this.ui.showHud(true);
    this.ui.score(this.score, true);
    this.input.enabled = true;
    this.input.clear();
    this.wantBoo = this.wantShake = false;
    this.ui.toast('GO!', 'gold');
    this.sound.play('go');
    // three presents straight away so there is something to chase
    for (let i = 0; i < 3; i++) this.spawnPresent(4.5 + i * 2.2, true);
  }

  pause() {
    if (this.mode !== 'play' || this.paused) return;
    this.paused = true;
    this.input.release();
    this.ui.pause(true, this.store.settingsView());
    this.sound.suspend();
  }
  resume() {
    if (!this.paused) return;
    this.paused = false;
    this.ui.pause(false);
    this.sound.resume();
    this.input.clear();
  }
  restart() {
    this.paused = false;
    this.ui.pause(false);
    this.ui.hideResults();
    this.sound.resume();
    this.score = this.scoreAtStart || 0;
    this.startNight(this.night || 1);
  }
  quit() {
    this.sound.resume();
    this.enterTitle();
  }

  winNight() {
    const w = this.world;
    this.setMode('win');
    this.input.enabled = false;
    this.steer.x = this.steer.y = 0;
    for (const b of this.bugs) if (b.alive) b.leave();
    const frac = this.timeLeft / this.duration;
    this.stars = frac > 0.45 ? 3 : frac > 0.18 ? 2 : 1;
    this.timeBonus = Math.round(this.timeLeft) * SCORE.timeBonus;
    this.score += this.timeBonus;
    w.setStar(true);
    w.bigTree.burst = 4;
    w.setDawn(0);
    this.ui.dawn(0);
    this.ui.danger(0);
    this.ui.hint(null);
    this.sound.setTension(false);
    this.sound.setIntensity(3);
    this.sound.play('win');
    this.ghost.setExpr('happy', 4);
    this.zoom.target = 1.22;
    this.trauma = Math.max(this.trauma, 0.45);
    const finale = this.cfg.finale;
    this.ui.toast(finale ? 'YOU SAVED CHRISTMAS!' : 'ALL LIT UP!', 'gold', finale ? 'Merry and very bright' : `${clock(this.timeLeft)} to spare`);
    this.ui.flash(0.4, '#fff4c8');
    const shots = finale ? 26 : 12;
    for (let i = 0; i < shots; i++) {
      this.after(0.25 + i * 0.26 + Math.random() * 0.15, () => {
        const n = this.world.freeSpot({ near: this.ghost.n, minArc: 0.15, maxArc: 0.75, clear: 0 });
        this.fx.firework(n, this.kit.colors[(Math.random() * 5) | 0], rand(7, 11));
      });
    }
    if (finale) {
      this.sleigh.radiusTarget = 22.5;
      this.sleigh.size = 1.15;
      this.after(1.6, () => this.sound.play('hoho'));
    }
    this.winLength = finale ? 8 : 4.4;
    this.store.best.score = Math.max(this.store.best.score || 0, this.score);
    this.store.save();
  }

  failNight() {
    this.setMode('fail');
    this.input.enabled = false;
    this.steer.x = this.steer.y = 0;
    for (const b of this.bugs) if (b.alive) b.leave();
    this.ui.hint(null);
    this.ui.toast('SUNRISE!', 'bad', 'The town woke up in the dark');
    this.sound.setTension(false);
    this.sound.play('fail');
    this.ghost.setExpr('sad', 6);
    this.store.best.score = Math.max(this.store.best.score || 0, this.score);
    this.store.save();
  }

  showResults(win) {
    this.setMode('results');
    const s = this.stats;
    const n = this.night;
    const total = this.world.houses.length;
    const rows = [
      ['Houses lit', `${this.litCount} / ${total}`],
      ['Presents delivered', s.delivered],
      ['Best HO HO HO streak', `x${s.bestStreak}`],
      ['Humbugs spooked', s.scared],
    ];
    if (win) rows.push(['Time left bonus', `+${fmt(this.timeBonus)}`]);
    let note;
    if (!win) {
      const left = total - this.litCount;
      note = `So close! Just ${left} more house${left === 1 ? '' : 's'} to light.`;
    } else if (this.cfg.finale) note = 'Every house is merry and bright. Bonus nights await!';
    else if (this.stars === 3) note = 'Three stars! Santa is seriously impressed.';
    else note = 'Light them all faster to earn more stars.';
    this.ui.showHud(false);
    this.ui.results({
      ribbon: n <= 3 ? `Night ${n} of 3` : `Bonus night ${n - 3}`,
      title: win ? (this.cfg.finale ? 'You saved Christmas!' : 'Santa’s Nice List') : 'Sunrise!',
      stars: this.stars,
      rows,
      total: this.score,
      note,
      win,
      nextLabel: 'UNWRAP A GIFT',
    });
  }

  next() {
    if (this.mode !== 'results') return;
    this.ui.hideResults();
    this.setMode('perks');
    const open = PERKS.filter((p) => this.perk(p.id) < p.max);
    for (let i = open.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [open[i], open[j]] = [open[j], open[i]];
    }
    if (!open.length) return this.startNight(this.night + 1);
    this.ui.perks(open.slice(0, 3).map((perk) => ({ perk, have: this.perk(perk.id) })));
  }

  pickPerk(id) {
    if (this.mode !== 'perks') return;
    this.perks[id] = this.perk(id) + 1;
    this.startNight(this.night + 1);
  }

  retry() {
    if (this.mode !== 'results') return;
    this.restart();
  }

  // =====================================================================
  // Things the player does
  // =====================================================================
  doBoo(quiet = false) {
    const g = this.ghost;
    const w = this.world;
    const rad = this.booRadius;
    this.booCd = this.booCooldown;
    g.boo();
    _f.copy(g.pos);
    this.fx.ring(_f, g.n, 0.5, rad, 0.42, FROST, 1.4);
    this.fx.ring(_f, g.n, 0.3, rad * 0.72, 0.6, WHITE, 0.6);
    this.fx.bubble(_f, rad, 0.45, FROST);
    this.fx.shock(_f, g.n, 28, FROST, rad * 2.3);
    w.wobbleNear(g.n, rad * 1.25, 1);
    if (quiet) return 0;
    this.sound.play('boo');
    this.say(_f.addScaledVector(g.n, 1.6), 'BOO!', 'boo');
    this.trauma = Math.max(this.trauma, 0.42);
    for (const h of w.houses) {
      if (arc(g.n, h.n) * R < rad) {
        h.bump(0.55);
        this.fx.puff(h.top, h.n, 8, 2.2, 0.5);
      }
    }
    for (const p of this.presents) if (p.state === 'fall' && arc(g.n, p.n) * R < rad) p.fallSpeed = 16;
    let count = 0;
    for (const b of this.bugs) {
      if (b.scareable && arc(g.n, b.n) * R < rad + 0.4) {
        this.scareBug(b, g.n);
        count++;
      }
    }
    if (count >= 2) {
      const bonus = SCORE.scare * count;
      this.addScore(bonus, g.pos, 'big gold', `${count === 2 ? 'DOUBLE' : count === 3 ? 'TRIPLE' : 'MEGA'} BOO! +${bonus}`);
    }
    if (count) {
      this.freeze = 0.07;
      this.tips.scared = true;
    }
    return count;
  }

  scareBug(b, fromN) {
    const was = b.scare(fromN, this);
    this.stats.scared++;
    _f.copy(b.pos).addScaledVector(b.n, 1.2);
    this.say(_f, 'EEK!');
    if (this.near(b.n)) this.sound.play('eek');
    this.addScore(SCORE.scare, b.pos, 'mint');
    this.charge(0.05);
    this.fx.sparkle(b.pos, 10, WHITE, { speed: 4, life: 0.4, size: 0.25, shape: 0 });
    const drops = was === 'sit' || was === 'chew' ? 3 : 2;
    for (let i = 0; i < drops; i++) {
      const c = this.getCandy();
      if (!c) break;
      anyTangent(b.n, _t).applyAxisAngle(b.n, Math.random() * TAU);
      c.spawn(b.n, _t, rand(2.5, 5));
    }
    if (was === 'sit') {
      const h = b.target;
      h.unplugged = false;
      h.flash = 1;
      h.bump(0.8);
      this.stats.rescued++;
      this.sound.play('relight');
      this.addScore(SCORE.rescue, h.top, 'gold', `LIGHTS BACK! +${SCORE.rescue}`);
      this.fx.sparkle(h.top, 24, this.kit.colors[h.colorIdx], { speed: 5, life: 0.8, size: 0.3 });
    } else if (was === 'carry') {
      this.addScore(SCORE.rescue, b.pos, 'gold', `SAVED! +${SCORE.rescue}`);
    }
  }

  doShake() {
    const g = this.ghost;
    this.shakeMeter = 0;
    this.tips.shook = true;
    this.sound.play('shake');
    this.ui.flash(0.55, '#dff6ff');
    this.ui.toast('SHAKE!', 'cool');
    this.trauma = 1;
    this.stormUntil = this.time + 2.6;
    g.boost = 5;
    g.boo();
    this.fx.ring(g.pos, g.n, 1, 14, 0.9, FROST, 1.2);
    this.fx.ring(g.pos, g.n, 0.5, 9, 0.7, WHITE, 0.8);
    this.world.wobbleNear(g.n, 40, 1);
    for (const h of this.world.houses) h.bump(0.7);
    for (const b of this.bugs) if (b.scareable) this.scareBug(b, g.n);
    let k = 0;
    for (const p of this.presents) {
      if (p.state === 'ground' || p.state === 'fall') {
        this.tail.push(p);
        p.flyToGhost(0.15 + k * 0.07);
        this.fx.puff(p.pos, p.n, 5, 2, 0.4);
        k++;
      }
    }
    if (k) this.after(0.5, () => this.sound.play('magic'));
  }

  // ---- presents ------------------------------------------------------------------
  wantsByColor() {
    const need = [0, 0, 0, 0];
    for (const h of this.world.houses) if (!h.lit) need[h.colorIdx] += h.need - h.have;
    return need;
  }

  spawnPresent(height = 10, nearGhost = false) {
    const need = this.wantsByColor();
    let field = 0;
    let magic = 0;
    const avoid = [this.ghost.n];
    for (const p of this.presents) {
      if (p.state === 'gone' || p.state === 'deliver') continue;
      if (p.color === MAGIC) magic++;
      else need[p.color]--;
      if (p.state === 'ground' || p.state === 'fall') {
        field++;
        avoid.push(p.n);
      }
    }
    let total = -magic;
    for (const d of need) total += Math.max(0, d);
    if (total <= 0 || field >= this.cfg.maxField) return false;
    // pick a colour the town still needs
    let roll = Math.random() * need.reduce((s, d) => s + Math.max(0, d), 0);
    let color = 0;
    for (let c = 0; c < 4; c++) {
      roll -= Math.max(0, need[c]);
      if (roll <= 0) {
        color = c;
        break;
      }
    }
    if (Math.random() < 0.07 + 0.14 * this.perk('lucky')) color = MAGIC;
    const near = nearGhost || Math.random() < 0.5 ? this.ghost.n : null;
    const n = this.world.freeSpot({ near, minArc: 0.28, maxArc: nearGhost ? 0.6 : 1.05, clear: 1.1, avoid, avoidDist: 2.4 });
    this.getPresent().spawn(n, color, height);
    return true;
  }

  /** Presents nobody wants any more turn into magic ones, welcome anywhere. */
  rebalance() {
    const need = this.wantsByColor();
    const order = ['ground', 'fall', 'fly', 'tail', 'stolen'];
    for (let c = 0; c < 4; c++) {
      const list = this.presents.filter((p) => p.color === c && order.includes(p.state));
      list.sort((a, b) => order.indexOf(a.state) - order.indexOf(b.state));
      for (let extra = list.length - need[c]; extra > 0; extra--) {
        const p = list[extra - 1];
        p.setColor(MAGIC);
        this.fx.sparkle(p.pos, 14, this.kit.colors[MAGIC], { speed: 3, life: 0.6, size: 0.28 });
      }
    }
  }

  presentLanded(p) {
    this.fx.puff(p.pos, p.n, 9, 2.1, 0.45);
    if (this.near(p.n, 12)) this.sound.play('land');
  }
  presentJoined() {}

  checkPickups() {
    const g = this.ghost;
    const cap = this.carryCap;
    const mr = this.magnetRadius;
    for (const p of this.presents) {
      const s = p.state;
      if (s !== 'ground' && s !== 'fall') continue;
      const d = arc(g.n, p.n) * R;
      if (s === 'fall') {
        if (p.alt > 2.7 || d > 1.5) continue;
      } else if (d > mr) continue;
      if (this.tail.length >= cap) {
        if (s === 'ground' && p.nope <= 0 && d < 1.35) {
          p.nope = 0.55;
          this.ui.carryNope();
          if (this.time - this.lastFull > 1.4) {
            this.lastFull = this.time;
            this.sound.play('full');
            this.popAt(g.pos, 'HANDS FULL!', 'pink');
          }
        }
        continue;
      }
      const air = s === 'fall';
      this.tail.push(p);
      if (d > 1.7) p.flyToGhost(0);
      else {
        p.state = 'tail';
        p.chute.visible = false;
        p.mark.visible = false;
      }
      if (air) {
        this.stats.catches++;
        this.addScore(SCORE.airCatch, p.pos, 'mint', `CATCH! +${SCORE.airCatch}`);
        g.setExpr('happy', 0.7);
      } else this.addScore(SCORE.pickup, p.pos);
      this.sound.play('pickup', this.tail.length - 1);
      this.fx.sparkle(p.pos, 8, this.kit.colors[p.color], { speed: 2.6, life: 0.45, size: 0.24 });
      g.hop(2.4);
      this.tips.picked = true;
    }
  }

  tryDeliver(h) {
    let k = 0;
    for (let i = 0; i < this.tail.length && h.have < h.need; ) {
      const p = this.tail[i];
      if (p.state === 'tail' && (p.color === h.colorIdx || p.color === MAGIC)) {
        this.tail.splice(i, 1);
        this.deliver(p, h, k++);
      } else i++;
    }
    if (!k) return;
    this.ghost.boost = 1.9;
    this.tips.delivered = true;
    if (!this.tips.need) {
      this.tips.need = true;
      this.tips.needUntil = this.time + 5;
    }
    if (h.have >= h.need) this.after(0.34 + k * 0.09, () => this.lightHouse(h));
  }

  deliver(p, h, k) {
    const color = p.color;
    h.have++;
    this.stats.delivered++;
    this.streak = this.streakT > 0 ? this.streak + 1 : 1;
    this.streakT = this.streakWindow;
    this.stats.bestStreak = Math.max(this.stats.bestStreak, this.streak);
    const points = SCORE.deliver + SCORE.streakStep * Math.min(9, this.streak - 1) + (color === MAGIC ? SCORE.magic : 0);
    const streak = this.streak;
    const slot = h.giftSlots[(h.gifts.length + k) % h.giftSlots.length];
    this.after(k * 0.09, () => {
      this.sound.play('deliver', streak);
      this.addScore(points, _v.copy(h.top).addScaledVector(h.n, k * 0.5), 'gold');
    });
    p.deliverTo(slot, k * 0.09, () => {
      h.addGift(new THREE.Mesh(this.kit.boxGeo[color], this.kit.boxMat[color]));
      this.fx.sparkle(slot, 10, this.kit.colors[color], { speed: 2.6, life: 0.5, size: 0.24 });
      h.bump(0.45);
    });
    if (streak === 5) this.after(0.2, () => this.sound.play('hoho'));
    this.charge(0.07);
  }

  lightHouse(h) {
    if (h.lit) return;
    h.lit = true;
    h.flash = 1;
    h.bump(1.3);
    this.firstLit = true;
    const c = this.kit.colors[h.colorIdx];
    this.sound.play('house');
    const lit = this.world.houses.filter((x) => x.lit && !x.unplugged).length;
    const total = this.world.houses.length;
    // the big moments get a banner; the rest say it right at the house
    let banner = null;
    if (lit === 1 && this.night === 1) banner = ['LIGHTS ON!', `${total - 1} houses to go`];
    else if (lit === total / 2) banner = ['HALFWAY!', ''];
    else if (lit === total - 1) banner = ['ONE MORE!', ''];
    if (banner) this.ui.toast(banner[0], 'gold', banner[1]);
    const quiet = banner || lit === total;
    this.addScore(SCORE.house, _v.copy(h.top).addScaledVector(h.n, 1), 'big gold', quiet ? `+${SCORE.house}` : `LIGHTS ON! +${SCORE.house}`);
    this.fx.confetti(h.top, h.n, 46, this.kit.colors, 7);
    this.fx.sparkle(h.top, 30, c, { speed: 6, life: 0.9, size: 0.34 });
    this.fx.ring(h.center, h.n, 1, 6.5, 0.7, c, 1.2);
    this.fx.flashAt(h.top, c, 70);
    this.zoom.kick(-1.4);
    this.trauma = Math.max(this.trauma, 0.3);
    this.freeze = 0.06;
    this.ghost.setExpr('happy', 1.2);
    this.charge(0.12);
    this.rebalance();
  }

  candyCollected(c) {
    this.addScore(SCORE.candy, c.pos, 'pink');
    this.sound.play('candy');
    this.charge(0.012);
  }

  // ---- Humbugs ---------------------------------------------------------------------
  bugTargetValid(b) {
    if (b.snatcher) return b.target.state === 'ground';
    return b.target.lit && !b.target.unplugged;
  }

  pickHouseForBug(self) {
    const taken = new Set();
    for (const b of this.bugs) if (b.alive && b !== self && !b.snatcher && b.state !== 'flee' && b.state !== 'burrow') taken.add(b.target);
    const open = this.world.houses.filter((h) => h.lit && !h.unplugged && !taken.has(h));
    if (!open.length) return null;
    return open[(Math.random() * open.length) | 0];
  }

  pickPresentForBug(self) {
    const taken = new Set();
    for (const b of this.bugs) if (b.alive && b !== self && b.snatcher) taken.add(b.target);
    let best = null;
    let bd = 0;
    for (const p of this.presents) {
      if (p.state !== 'ground' || taken.has(p)) continue;
      const d = arc(p.n, this.ghost.n);
      if (d > bd) {
        bd = d;
        best = p;
      }
    }
    return bd * R > 7 ? best : null;
  }

  retargetBug(b) {
    const t = b.snatcher ? this.pickPresentForBug(b) : this.pickHouseForBug(b);
    if (!t) return false;
    b.target = t;
    return true;
  }

  spawnBug() {
    const cfg = this.cfg.humbug;
    let alive = 0;
    for (const b of this.bugs) if (b.alive) alive++;
    if (alive >= cfg.max) return false;
    const snatch = Math.random() < this.cfg.snatch;
    const target = snatch ? this.pickPresentForBug(null) : this.pickHouseForBug(null);
    if (!target) return false;
    const at = snatch ? target.n : target.n;
    const n = this.world.freeSpot({ near: at, minArc: 5.5 / R, maxArc: 8.5 / R, clear: 0.9, avoid: [this.ghost.n], avoidDist: 6.5 });
    this.getBug(snatch).spawn(n, target, cfg.speed * (snatch ? 1.15 : 1), cfg.chew);
    if (this.near(n, 12)) this.sound.play('poof');
    return true;
  }

  bugStartedChewing(b) {
    _f.copy(b.pos).addScaledVector(b.n, 1.3);
    this.say(_f, 'BAH!', 'bad');
    if (this.near(b.n, 16)) this.sound.play('bah');
    if (!this.tips.warned) {
      this.tips.warned = true;
      this.ui.toast('HUMBUG ALERT!', 'bad', 'One is chewing on the lights');
    }
  }
  bugChewing(b, dt) {
    b.sparkT = (b.sparkT || 0) - dt;
    if (b.sparkT > 0) return;
    b.sparkT = 0.11;
    _f.copy(b.pos).addScaledVector(b.face, 0.55).addScaledVector(b.n, 0.1);
    this.fx.sparkle(_f, 2, SPARK, { speed: 3, life: 0.35, size: 0.2, grav: 6 });
    b.chompT = (b.chompT || 0) + 1;
    if (b.chompT % 4 === 0 && this.near(b.n, 11)) this.sound.play('chew');
  }
  bugUnplugged(b) {
    const h = b.target;
    h.unplugged = true;
    _f.copy(b.pos).addScaledVector(b.n, 1.3);
    this.say(_f, 'HUMBUG!', 'bad');
    this.sound.play('unplug');
    this.fx.sparkle(h.top, 16, SPARK, { speed: 5, life: 0.5, size: 0.26, grav: 5 });
    if (this.near(h.n, 12)) this.trauma = Math.max(this.trauma, 0.25);
  }
  bugGrabbed(b) {
    _f.copy(b.pos).addScaledVector(b.n, 1.5);
    this.say(_f, 'MINE!', 'bad');
    if (this.near(b.n, 14)) this.sound.play('steal');
  }
  bugEscaped(b) {
    this.popAt(b.pos, 'STOLEN!', 'pink');
  }

  // =====================================================================
  // Per-frame
  // =====================================================================
  update(dt) {
    const inp = this.input;
    inp.update();
    if (inp.take('mute')) this.ui.h.mute();
    if (inp.take('pause')) {
      if (this.paused) this.resume();
      else this.pause();
    }
    if (inp.take('confirm') && (this.mode !== 'play' || this.paused)) this.ui.confirm();
    if (this.paused) return;
    if (this.freeze > 0) {
      this.freeze -= dt;
      dt *= 0.08;
    }
    this.time += dt;
    this.modeT += dt;
    for (let i = this.jobs.length - 1; i >= 0; i--) {
      const j = this.jobs[i];
      if (this.time >= j.t) {
        this.jobs.splice(i, 1);
        if (j.mode === null || j.mode === this.mode) j.fn();
      }
    }
    switch (this.mode) {
      case 'title':
        this.updateTitle(dt);
        break;
      case 'intro':
        this.updateIntro(dt);
        break;
      case 'card':
        this.steer.x = this.steer.y = 0;
        if (this.modeT > 7 || this.autoplay) this.go();
        break;
      case 'play':
        this.updatePlay(dt);
        break;
      case 'win':
        this.spinView(dt, 0.22);
        if (this.modeT > this.winLength) {
          this.zoom.target = 1.08;
          this.showResults(true);
        }
        break;
      case 'fail': {
        const k = clamp(this.modeT / 2);
        this.world.setDawn(lerp(0.55, 1, k));
        this.ui.dawn(lerp(0.4, 0.8, k));
        if (this.modeT > 3.2) this.showResults(false);
        break;
      }
      default:
        this.spinView(dt, 0.08);
    }
    this.updateWorld(dt);
  }

  spinView(dt, rate) {
    const g = this.ghost;
    g.fwd.applyAxisAngle(g.n, rate * dt);
  }

  /** Steer toward a spot on the planet. */
  botSteer(targetN, power = 1) {
    const g = this.ghost;
    const d = arc(g.n, targetN) * R;
    if (d < 0.35) {
      this.steer.x = this.steer.y = 0;
      return d;
    }
    tangentToward(g.n, targetN, _t);
    _r.crossVectors(g.fwd, g.n).normalize();
    const s = Math.min(1, d / 2.2) * power;
    this.steer.x = _t.dot(_r) * s;
    this.steer.y = _t.dot(g.fwd) * s;
    return d;
  }

  updateTitle(dt) {
    this.titleAngle += dt * TITLE_TURN;
    // The ghost potters about on the side of the planet you can see, and every few
    // seconds stops, turns to look out through the glass, and says hello.
    const g = this.ghost;
    const toViewer = this.viewerN.copy(this.camera.position).normalize();
    g.watch = toViewer;
    if (this.restT > 0) {
      this.restT -= dt;
      this.steer.x = this.steer.y = 0;
      this.attractT -= dt;
      if (this.attractT <= 0) {
        this.attractT = 99;
        if (this.greet++ % 2) {
          g.setExpr('happy', 1.1);
          g.hop(4);
        } else {
          this.doBoo(true);
          this.booCd = 0;
        }
      }
      if (this.restT <= 0) this.wanderT = 0;
      return;
    }
    this.wanderT -= dt;
    if (this.wanderT <= 0) {
      this.wanderT = 7;
      // somewhere on the upper part of the side that will face the viewer when it gets
      // there (the view keeps turning), far enough round that its face shows
      const ahead = this.titleAngle + TITLE_TURN * 4.5;
      _look.set(Math.cos(ahead) * Math.cos(TITLE_TILT), Math.sin(TITLE_TILT), Math.sin(ahead) * Math.cos(TITLE_TILT));
      _r.crossVectors(WORLD_UP, _look).normalize();
      _b.crossVectors(_look, _r).normalize();
      const out = rand(0.66, 0.98);
      const round = rand(-0.25, 1); // leaning right, clear of the window glint on the glass
      _a.copy(_look).multiplyScalar(Math.cos(out)).addScaledVector(_b, Math.sin(out) * Math.cos(round)).addScaledVector(_r, Math.sin(out) * Math.sin(round)).normalize();
      this.wanderN.copy(this.world.freeSpot({ near: _a, maxArc: 0.16, clear: 2.6 }));
    }
    if (this.botSteer(this.wanderN, 0.62) < 0.7) {
      this.restT = rand(2.6, 3.8);
      this.attractT = 0.95;
    }
  }

  updateIntro(dt) {
    const T = 3.0;
    const k = clamp(this.modeT / T);
    const e = ease.inOutCubic(k);
    this.inside = e;
    this.blend = e;
    const g = this.ghost;
    this.botSteer(this.spawnN, 1);
    // swing the view round to face the big tree
    tangentToward(g.n, WORLD_UP, _t);
    const ang = Math.atan2(_a.crossVectors(g.fwd, _t).dot(g.n), g.fwd.dot(_t));
    g.fwd.applyAxisAngle(g.n, clamp(ang, -2.6 * dt, 2.6 * dt));
    if (!this.introDark && this.modeT > 0.5) {
      this.introDark = true;
      this.sound.play('lightsOut');
      this.world.houses.forEach((h, i) => this.after(i * 0.1, () => h.showcase(false)));
      this.after(0.5, () => {
        this.world.setTreeProgress(0);
        this.world.setStar(false);
      });
    }
    if (this.modeT > T + 0.3) this.startNight(1);
  }

  updatePlay(dt) {
    const g = this.ghost;
    const w = this.world;
    const cfg = this.cfg;
    if (this.autoplay) this.botPlay();
    else {
      this.steer.x = this.input.x;
      this.steer.y = this.input.y;
    }

    // the clock, and the sky that warns you about it
    this.timeLeft -= dt;
    const dawn = clamp(1 - this.timeLeft / 32) * 0.55;
    if (dawn > 0 || w.dawn > 0) {
      w.setDawn(dawn);
      this.ui.dawn(dawn * 0.7);
    }
    this.sound.setTension(this.timeLeft < 30);
    if (this.timeLeft < 10.5) {
      const sec = Math.ceil(this.timeLeft);
      if (sec !== this.lastTick) {
        this.lastTick = sec;
        this.sound.play('tick', sec);
      }
      this.ui.danger(0.35 + 0.45 * Math.abs(Math.sin(this.timeLeft * Math.PI)));
    } else this.ui.danger(0);
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.failNight();
      return;
    }

    this.booCd = Math.max(0, this.booCd - dt);
    if (this.input.take('boo') || this.wantBoo) {
      this.wantBoo = false;
      if (this.booCd <= 0) this.doBoo();
    }
    if (this.input.take('shake') || this.wantShake) {
      this.wantShake = false;
      if (this.shakeMeter >= 1) this.doShake();
    }
    if (this.streak > 0) {
      this.streakT -= dt;
      if (this.streakT <= 0) this.streak = 0;
    }

    this.spawnT -= dt;
    if (this.spawnT <= 0) {
      this.spawnT = cfg.spawnEvery * rand(0.75, 1.25);
      this.spawnPresent();
    }
    if (this.firstLit) {
      this.bugT -= dt;
      if (this.bugT <= 0) this.bugT = this.spawnBug() ? cfg.humbug.every * rand(0.8, 1.2) : 2.5;
    }
    if (cfg.blizzard) {
      this.blizzardT -= dt;
      if (this.blizzardT <= 0) {
        this.blizzardT = rand(30, 40);
        this.stormUntil = this.time + 9;
        this.ui.toast('BLIZZARD!', 'cool', 'Hold on to your hat');
        this.sound.play('whoosh');
      }
    }

    this.checkPickups();
    let lit = 0;
    for (const h of w.houses) {
      const d = arc(g.n, h.n) * R;
      h.xray = d < 2.15;
      if (d < PLAYER.houseRadius && !h.lit && h.have < h.need && this.tail.length) this.tryDeliver(h);
      if (h.lit && !h.unplugged) lit++;
    }
    if (lit !== this.litCount) {
      this.litCount = lit;
      w.setTreeProgress(lit);
      this.sound.setIntensity(Math.min(3, Math.floor((lit / w.houses.length) * 3.2)));
    }

    // snowmen that learned to shout
    if (this.perk('snowmen')) {
      for (const s of w.snowmen) {
        if (s.cool > 0) continue;
        for (const b of this.bugs) {
          if (b.scareable && arc(s.n, b.n) * R < 4.6) {
            s.cool = 7;
            s.hop.kick(8);
            s.hatHop.kick(10);
            _f.copy(s.n).multiplyScalar(w.surfaceR(s.n) + 2.6);
            this.say(_f, 'BOO!', 'boo');
            this.fx.ring(_f, s.n, 0.4, 4.6, 0.45, FROST, 1);
            if (this.near(s.n)) this.sound.play('boo');
            this.scareBug(b, s.n);
            break;
          }
        }
      }
    }

    this.updateHints();
    if (lit === w.houses.length) this.winNight();
  }

  updateHints() {
    const t = this.tips;
    const touch = this.input.touch;
    let h = null;
    if (this.night === 1 && !t.picked) {
      h = touch ? 'Drag anywhere to float. Scoop up a <b>present</b>!' : 'Float with <b>WASD</b> or the <b>arrow keys</b>. Scoop up a <b>present</b>!';
    } else if (this.night === 1 && !t.delivered && this.tail.length) {
      h = 'Now float right <b>through</b> the house with the matching roof!';
    } else if (t.needUntil > this.time) {
      h = `Every house wants <b>${this.cfg.need}</b> presents. Light them all before sunrise!`;
    } else if (!t.scared && this.bugs.some((b) => b.state === 'chew' || b.state === 'sit')) {
      h = touch ? 'A Humbug is at the lights! Float close and tap <b>BOO!</b>' : 'A Humbug is at the lights! Float close and press <b>SPACE</b> to BOO!';
    } else if (!t.shook && this.shakeMeter >= 1) {
      h = touch ? 'The snow globe is charged. Tap <b>SHAKE</b>!' : 'The snow globe is charged. Press <b>SHIFT</b> to SHAKE!';
    }
    this.ui.hint(h);
  }

  /** A stand-in player, for the attract screen and for testing the balance. */
  botPlay() {
    const g = this.ghost;
    let target = null;
    let urgent = false;
    let td = 1e9;
    for (const b of this.bugs) {
      if (!b.scareable) continue;
      const d = arc(g.n, b.n) * R;
      if (d < this.booRadius * 0.8 && this.booCd <= 0) this.wantBoo = true;
      const bad = b.state === 'chew' || b.state === 'sit';
      if (bad && d < td) {
        td = d;
        target = b.n;
        urgent = true;
      }
    }
    if (!target && this.tail.length) {
      let bd = 1e9;
      for (const h of this.world.houses) {
        if (h.lit || h.have >= h.need) continue;
        if (!this.tail.some((p) => p.color === h.colorIdx || p.color === MAGIC)) continue;
        const d = arc(g.n, h.n);
        if (d < bd) {
          bd = d;
          target = h.n;
        }
      }
    }
    if (!urgent && this.tail.length < this.carryCap) {
      let pd = 1e9;
      let best = null;
      for (const p of this.presents) {
        if (p.state !== 'ground' && p.state !== 'fall') continue;
        const d = arc(g.n, p.n);
        if (d < pd) {
          pd = d;
          best = p;
        }
      }
      if (best && (!target || pd * R < 5)) target = best.n;
    }
    if (this.shakeMeter >= 1) this.wantShake = true;
    if (target) this.botSteer(target, this.botSkill);
    else this.steer.x = this.steer.y = 0;
  }

  updateWorld(dt) {
    const w = this.world;
    const g = this.ghost;
    w.stormTarget = this.time < this.stormUntil ? 1 : 0;
    // a bigger ghost on the title screen, so you can see who you will be
    g.size = lerp(3.1, 1.25, this.blend);
    g.lift = (g.size - 1.25) * 0.62;
    g.update(dt, this.steer);

    for (let i = 0; i < this.tail.length; i++) {
      const p = this.tail[i];
      p.update(dt, this, i === 0 ? g.n : this.tail[i - 1].n, i);
    }
    for (const p of this.presents) if (p.state !== 'gone' && p.state !== 'tail' && !this.tail.includes(p)) p.update(dt, this);
    for (const b of this.bugs) b.update(dt, this);
    for (const c of this.candies) c.update(dt, this);

    // ghost sparkles while boosted
    if (g.boost > 0 && g.speed > 4 && Math.random() < dt * 40) this.fx.mote(g.pos, FROST, 0.3, 0.45, 1.6, 1);

    const title = this.mode === 'title' || this.mode === 'intro';
    this.sleigh.update(dt, title ? _a.set(0.25, 1, 0.1).normalize() : g.n, this.time);
    w.setInside(this.inside);
    w.update(dt, g.n);
    this.fx.update(dt);
    this.updateCamera(dt);
    if (this.mode === 'play' || this.mode === 'win') this.updateHud(dt);
    this.ui.update(dt);
  }

  // ---- camera ----------------------------------------------------------------------
  gamePose(out) {
    const g = this.ghost;
    const v = this.view;
    const tall = clamp((1.2 - v.aspect) / 0.75);
    const short = clamp((540 - v.height) / 200); // a phone held sideways: come closer so the ghost stays readable
    const zoom = (1 + tall * 0.34 - short * 0.2) * this.zoom.x;
    const n = this.focusN;
    _f.copy(n).multiplyScalar(this.world.surfaceR(n) + HOVER * 0.7);
    _cf.copy(g.fwd).addScaledVector(n, -g.fwd.dot(n)).normalize();
    out.pos.copy(_f).addScaledVector(n, CAM_H * zoom).addScaledVector(_cf, -CAM_B * zoom);
    _look.copy(_f).addScaledVector(_cf, 1.5);
    _m.lookAt(out.pos, _look, n);
    out.quat.setFromRotationMatrix(_m);
    out.fov = lerp(46, 58, tall);
  }

  titlePose(out) {
    const v = this.view;
    const a = this.titleAngle;
    const el = TITLE_TILT;
    const fov = 34;
    const th = Math.tan((fov * Math.PI) / 360);
    const wide = v.aspect >= 1.1;
    const d = Math.max(28.5 / (th * (wide ? 0.84 : 0.6)), 26.5 / (th * v.aspect * (wide ? 0.52 : 0.92)));
    _a.set(Math.cos(a) * Math.cos(el), Math.sin(el), Math.sin(a) * Math.cos(el));
    out.pos.copy(_a).multiplyScalar(d);
    out.pos.y -= 1.5;
    _r.crossVectors(_a, WORLD_UP).normalize().negate(); // screen right
    _b.crossVectors(_r, _a).negate(); // screen up
    _look.set(0, -1.5, 0);
    if (wide) _look.addScaledVector(_r, -0.42 * d * th * v.aspect);
    else _look.addScaledVector(_b, 0.07 * d * th);
    _m.lookAt(out.pos, _look, WORLD_UP);
    out.quat.setFromRotationMatrix(_m);
    out.fov = fov;
  }

  updateCamera(dt) {
    const cam = this.camera;
    const g = this.ghost;
    const w = this.world;
    // where the view is centred: a little ahead of the ghost
    _v.copy(g.n).addScaledVector(g.vel, 0.17 / R).normalize();
    this.focusN.lerp(_v, 1 - Math.exp(-7 * dt)).normalize();
    if (this.mode === 'play') this.zoom.target = 1 + clamp(g.speed / PLAYER.boostSpeed) * 0.07;
    this.zoom.update(dt);

    const k = this.blend;
    let pose;
    if (k <= 0) {
      this.titlePose(this.poseA);
      pose = this.poseA;
    } else if (k >= 1) {
      this.gamePose(this.poseB);
      pose = this.poseB;
    } else {
      const A = this.poseA;
      const B = this.poseB;
      this.titlePose(A);
      this.gamePose(B);
      const ra = A.pos.length();
      const rb = B.pos.length();
      _a.copy(A.pos).multiplyScalar(1 / ra);
      _b.copy(B.pos).multiplyScalar(1 / rb);
      _q.setFromUnitVectors(_a, _b);
      _q.slerp(new THREE.Quaternion(), 1 - k); // partway from "no turn" to the full turn
      A.pos.copy(_a).applyQuaternion(_q).multiplyScalar(lerp(ra, rb, k));
      A.quat.slerp(B.quat, k);
      A.fov = lerp(A.fov, B.fov, k);
      pose = A;
    }
    cam.position.copy(pose.pos);
    cam.quaternion.copy(pose.quat);
    if (Math.abs(cam.fov - pose.fov) > 0.01) {
      cam.fov = pose.fov;
      cam.updateProjectionMatrix();
    }
    const s = this.trauma * this.trauma * (this.view.reduceMotion ? 0.2 : 1);
    if (s > 0.0005) {
      const t = this.time * 39;
      cam.translateX(Math.sin(t * 1.13) * s * 0.6);
      cam.translateY(Math.sin(t * 1.71 + 1) * s * 0.6);
      cam.rotateZ(Math.sin(t * 1.37 + 2) * s * 0.035);
    }
    this.trauma = Math.max(0, this.trauma - dt * 1.5);
    cam.updateMatrixWorld(true);

    const u = w.uniforms;
    u.uUp.value.copy(WORLD_UP).lerp(this.focusN, k).normalize();
    u.uPxH.value = this.view.pxHeight / (2 * Math.tan((cam.fov * Math.PI) / 360));
    u.uPx.value = this.view.dpr;
    if (k < 0.5) w.aimLights(cam, _v.set(0, 0, 0), WORLD_UP);
    else w.aimLights(cam, g.pos, this.focusN);
  }

  // ---- the in-game display -------------------------------------------------------
  updateHud(dt) {
    const ui = this.ui;
    const w = this.world;
    const g = this.ghost;
    const v = this.view;
    ui.timer(this.timeLeft, 1 - this.timeLeft / this.duration);
    ui.score(this.score);
    const has = [false, false, false, false, false];
    this.carryCss.length = 0;
    for (const p of this.tail) {
      has[p.color] = true;
      this.carryCss.push(PRESENT_LOOK[p.color].css);
    }
    ui.carry(this.carryCss, this.carryCap);
    ui.boo(this.booCd / this.booCooldown);
    ui.shake(this.shakeMeter, this.shakeMeter >= 1);
    ui.combo(this.streak, this.streak ? this.streakT / this.streakWindow : 0);

    const list = this.arrowList;
    list.length = 0;
    let pool = 0;
    const arrow = (n, css, symbol, cls) => {
      if (pool >= this.arrowPool.length) return;
      // direction over the ground, drawn as a direction on screen
      tangentToward(g.n, n, _t);
      _r.crossVectors(g.fwd, g.n).normalize();
      const sx = _t.dot(_r);
      const sy = -_t.dot(g.fwd);
      const cx = v.width / 2;
      const top = v.hudTop + 34;
      const bottom = v.height - 138;
      const cy = (top + bottom) / 2;
      const hx = v.width / 2 - 34;
      const hy = (bottom - top) / 2;
      const scale = Math.min(hx / Math.max(1e-3, Math.abs(sx)), hy / Math.max(1e-3, Math.abs(sy)));
      const a = this.arrowPool[pool++];
      a.x = cx + sx * scale;
      a.y = cy + sy * scale;
      a.angle = (Math.atan2(sy, sx) * 180) / Math.PI;
      a.css = css;
      a.symbol = symbol;
      a.cls = cls;
      list.push(a);
    };

    for (let i = 0; i < w.houses.length; i++) {
      const h = w.houses[i];
      const s = this.houseState[i];
      s.have = h.have;
      s.need = h.need;
      s.lit = h.lit;
      s.warn = h.chewing > 0;
      s.out = h.unplugged;
      const want = !h.lit && h.have < h.need && (has[h.colorIdx] || has[MAGIC]);
      const p = this.project(h.top);
      const seen = p.on && p.y > v.hudTop && p.y < v.height - 60;
      ui.houseLabel(i, seen && !h.lit, p.x, p.y, h.have, h.need, want);
      const trouble = h.chewing > 0 || h.unplugged;
      if (!seen) {
        if (trouble) arrow(h.n, '#e8324a', '', 'alert');
        else if (want) arrow(h.n, h.color.css, h.color.symbol, '');
      }
      const b = this.beacons[i];
      const target = want ? 0.4 + 0.18 * Math.sin(this.time * 6) : 0;
      b.material.opacity = damp(b.material.opacity, target, 8, dt);
      b.visible = b.material.opacity > 0.01;
    }
    ui.houses(this.houseState);
    // nothing in hand: point at the two nearest presents
    if (this.tail.length < this.carryCap) {
      let a1 = null;
      let a2 = null;
      let d1 = 1e9;
      let d2 = 1e9;
      for (const p of this.presents) {
        if (p.state !== 'ground' && p.state !== 'fall') continue;
        const d = arc(g.n, p.n);
        if (d < d1) {
          d2 = d1;
          a2 = a1;
          d1 = d;
          a1 = p;
        } else if (d < d2) {
          d2 = d;
          a2 = p;
        }
      }
      for (const p of [a1, this.tail.length ? null : a2]) {
        if (!p) continue;
        const s = this.project(p.pos);
        if (s.on && s.y > v.hudTop && s.y < v.height - 60) continue;
        const look = PRESENT_LOOK[p.color];
        arrow(p.n, look.css, look.symbol, 'small');
      }
    }
    ui.arrows(list);
  }

  /** What a test or a hot reload needs to know. */
  snapshot() {
    return { mode: this.mode, night: this.night, score: this.score, perks: { ...this.perks } };
  }
}
