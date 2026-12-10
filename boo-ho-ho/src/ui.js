// Everything drawn in HTML on top of the 3D view: title, in-game display, floating labels, menus.
import { COLORS, HOUSE_SITES } from './config.js';
import { symbolSvg, clamp } from './util.js';

const $ = (id) => document.getElementById(id);
const fmt = (n) => Math.round(n).toLocaleString('en-US');
export const clock = (s) => {
  const t = Math.max(0, Math.ceil(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
};

function retrigger(el, cls) {
  el.classList.remove(cls);
  void el.offsetWidth; // restart the CSS animation
  el.classList.add(cls);
}

export class UI {
  constructor(handlers) {
    this.h = handlers;
    this.app = $('app');
    this.labels = $('labels');
    this.el = {
      hud: $('hud'), title: $('title'), card: $('card'), results: $('results'), perks: $('perks'), pause: $('pause'),
      time: $('time'), timer: $('timer'), fill: $('time-fill'), score: $('score'), garland: $('garland'),
      combo: $('combo'), comboText: $('combo-text'), comboMult: $('combo-mult'), comboBar: $('combo-bar'),
      toast: $('toast'), hint: $('hint'), hintText: $('hint-text'), carry: $('carry'),
      boo: $('btn-boo'), shake: $('btn-shake'), tint: $('tint'), flash: $('flash'), best: $('best'),
      sound: $('btn-sound'),
    };
    this.scoreShown = 0;
    this.scoreTarget = 0;
    this.cache = {};
    this.timers = [];

    // garland
    this.bulbs = HOUSE_SITES.map((site, i) => {
      const c = COLORS[site.color];
      const t = (i + 0.5) / HOUSE_SITES.length;
      const b = document.createElement('div');
      b.className = 'bulb';
      b.style.setProperty('--c', c.css);
      b.style.setProperty('--sag', (17 * 4 * t * (1 - t)).toFixed(1));
      b.innerHTML = `<span class="cap"></span><span class="glass">${symbolSvg(c.symbol, '#fff')}</span><span class="pips"></span>`;
      this.el.garland.appendChild(b);
      return { el: b, pips: b.querySelector('.pips'), key: '' };
    });

    // pooled floating labels
    const make = (cls, n) =>
      Array.from({ length: n }, () => {
        const d = document.createElement('div');
        d.className = cls;
        d.style.display = 'none';
        this.labels.appendChild(d);
        return d;
      });
    this.pops = make('pop', 18);
    this.popI = 0;
    this.bubbles = make('bubble', 8);
    this.bubI = 0;
    this.hlabels = HOUSE_SITES.map((site) => {
      const c = COLORS[site.color];
      const d = document.createElement('div');
      d.className = 'hlabel';
      d.style.setProperty('--c', c.css);
      d.innerHTML = `${symbolSvg(c.symbol, '#fff')}<span style="display:flex;gap:3px"></span>`;
      this.labels.appendChild(d);
      return { el: d, pips: d.lastElementChild, key: '', on: false };
    });
    this.arrowEls = Array.from({ length: 10 }, () => {
      const d = document.createElement('div');
      d.className = 'arrow';
      d.innerHTML = '<i class="ptr"></i><span class="ico"></span>';
      this.labels.appendChild(d);
      return { el: d, ptr: d.firstElementChild, ico: d.lastElementChild, key: '', on: false };
    });

    // buttons
    const click = (id, fn) => $(id).addEventListener('click', (e) => {
      e.preventDefault();
      this.h.click && this.h.click();
      fn(e);
    });
    click('btn-play', () => this.h.play());
    click('btn-pause', () => this.h.pause());
    click('btn-resume', () => this.h.resume());
    click('btn-restart', () => this.h.restart());
    click('btn-quit', () => this.h.quit());
    click('btn-go', () => this.h.go());
    click('btn-next', () => this.h.next());
    click('btn-retry', () => this.h.retry());
    click('btn-sound', () => this.h.mute());
    click('tog-music', () => this.h.music());
    click('tog-sfx', () => this.h.sfx());
    click('tog-quality', () => this.h.quality());
    const pad = (el, fn) => {
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        el.classList.add('down');
        fn();
      });
      const up = () => el.classList.remove('down');
      el.addEventListener('pointerup', up);
      el.addEventListener('pointerleave', up);
      el.addEventListener('pointercancel', up);
      el.tabIndex = -1;
    };
    pad(this.el.boo, () => this.h.boo());
    pad(this.el.shake, () => this.h.shake());
  }

  later(fn, ms) {
    const id = setTimeout(() => {
      this.timers = this.timers.filter((t) => t !== id);
      fn();
    }, ms);
    this.timers.push(id);
  }
  clearTimers() {
    for (const id of this.timers) clearTimeout(id);
    this.timers = [];
  }

  loaded() {
    $('loading').classList.add('gone');
    setTimeout(() => ($('loading').hidden = true), 700);
  }

  /** Presses the main button of whatever screen is up (Enter / Space / gamepad A). */
  confirm() {
    const e = this.el;
    if (!e.title.hidden) return this.h.play(), true;
    if (!e.card.hidden) return this.h.go(), true;
    if (!e.results.hidden) {
      if (!$('btn-next').hidden) this.h.next();
      else this.h.retry();
      return true;
    }
    if (!e.pause.hidden) return this.h.resume(), true;
    return false;
  }

  // ---- screens -------------------------------------------------------------
  showTitle(on, best) {
    this.el.title.hidden = !on;
    if (on) {
      this.el.best.textContent = best && best.score > 0 ? `Best score ${fmt(best.score)}  ·  reached night ${best.night}` : '';
    }
  }
  showHud(on) {
    this.el.hud.hidden = !on;
    if (!on) {
      for (const l of this.hlabels) this.setOn(l, false);
      for (const a of this.arrowEls) this.setOn(a, false);
      this.hint(null);
      this.combo(0, 0);
    }
  }
  setSound(on) {
    this.el.sound.setAttribute('aria-pressed', on ? 'true' : 'false');
  }

  card(cfg, timeText) {
    $('card-night').textContent = cfg.n <= 3 ? `Night ${cfg.n} of 3` : `Bonus night ${cfg.n - 3}`;
    $('card-date').textContent = cfg.n <= 3 ? cfg.date : 'Boxing Night';
    $('card-blurb').textContent = cfg.blurb;
    $('card-houses').textContent = HOUSE_SITES.length;
    $('card-need').textContent = cfg.need;
    $('card-time').textContent = timeText;
    this.el.card.hidden = false;
  }
  hideCard() {
    this.el.card.hidden = true;
  }

  /** data: { ribbon, title, stars, rows:[[label, value]], total, note, win } */
  results(data) {
    this.clearTimers();
    const e = this.el.results;
    $('res-ribbon').textContent = data.ribbon;
    $('res-title').textContent = data.title;
    e.querySelector('.paper').classList.toggle('sad', !data.win);
    $('res-rows').innerHTML = data.rows
      .map(([label, value], i) => `<div style="--i:${i}"><dt>${label}</dt><i></i><dd>${value}</dd></div>`)
      .join('');
    $('res-note').textContent = data.note || '';
    $('btn-next').hidden = !data.win;
    $('btn-next').textContent = data.nextLabel || 'UNWRAP A GIFT';
    $('btn-retry').hidden = data.win;
    const stars = [...$('res-stars').children];
    $('res-stars').hidden = !data.win;
    stars.forEach((s) => s.classList.remove('on'));
    const total = $('res-total');
    total.textContent = '0';
    e.hidden = false;
    if (data.win) {
      for (let i = 0; i < data.stars; i++) {
        this.later(() => {
          stars[i].classList.add('on');
          this.h.star && this.h.star(i);
        }, 500 + data.rows.length * 110 + i * 330);
      }
    }
    // count the total up
    const t0 = performance.now() + 350 + data.rows.length * 110;
    const tick = () => {
      if (e.hidden) return;
      const k = clamp((performance.now() - t0) / 900);
      total.textContent = fmt(data.total * (1 - Math.pow(1 - k, 3)));
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  hideResults() {
    this.clearTimers();
    this.el.results.hidden = true;
  }

  /** choices: [{ perk, have }] */
  perks(choices) {
    const wrap = $('gifts');
    const wraps = ['#ff5066', '#3ddc84', '#5aa2ff', '#ffcf4a', '#c58bff'];
    wrap.innerHTML = '';
    let done = false;
    choices.forEach(({ perk, have }, i) => {
      const b = document.createElement('button');
      b.className = 'gift';
      b.style.setProperty('--i', i);
      b.style.setProperty('--c', wraps[(i * 2 + perk.name.length) % wraps.length]);
      b.innerHTML = `<span class="box"><span class="ico">${perk.icon}</span></span><h3>${perk.name}</h3><p>${perk.text}</p>${
        have ? `<span class="have">You already have ${have}</span>` : ''
      }`;
      b.addEventListener('click', () => {
        if (done) return;
        done = true;
        for (const other of wrap.children) other.classList.add(other === b ? 'picked' : 'dim');
        this.h.perkPicked && this.h.perkPicked();
        this.later(() => {
          this.el.perks.hidden = true;
          this.h.perk(perk.id);
        }, 1050);
      });
      wrap.appendChild(b);
    });
    this.el.perks.hidden = false;
  }

  pause(on, s) {
    this.el.pause.hidden = !on;
    if (on && s) this.settings(s);
  }
  settings(s) {
    $('tog-music').setAttribute('aria-pressed', s.music ? 'true' : 'false');
    $('tog-sfx').setAttribute('aria-pressed', s.sfx ? 'true' : 'false');
    $('tog-quality').textContent = `Graphics: ${s.qualityLabel}`;
    this.setSound(s.music || s.sfx);
  }

  // ---- in-game display -----------------------------------------------------
  timer(left, frac) {
    const text = clock(left);
    if (text !== this.cache.time) {
      this.cache.time = text;
      this.el.time.textContent = text;
    }
    const p = frac.toFixed(3);
    if (p !== this.cache.frac) {
      this.cache.frac = p;
      this.el.fill.style.setProperty('--p', p);
    }
    const low = left <= 20;
    if (low !== this.cache.low) {
      this.cache.low = low;
      this.el.timer.classList.toggle('low', low);
    }
  }

  score(v, instant) {
    if (v !== this.scoreTarget) {
      this.scoreTarget = v;
      if (!instant) retrigger(this.el.score, 'bump');
    }
    if (instant) {
      this.scoreShown = v;
      this.el.score.textContent = fmt(v);
    }
  }

  /** list: [{ have, need, lit, warn, out }] in house order */
  houses(list) {
    list.forEach((h, i) => {
      const b = this.bulbs[i];
      const key = `${h.have}/${h.need}${h.lit ? 'L' : ''}${h.warn ? 'W' : ''}${h.out ? 'O' : ''}`;
      if (key === b.key) return;
      const wasLit = b.el.classList.contains('lit');
      b.key = key;
      const lit = h.lit && !h.out;
      b.el.classList.toggle('lit', lit);
      b.el.classList.toggle('warn', h.warn && !h.out);
      b.el.classList.toggle('out', h.out);
      if (lit && !wasLit) retrigger(b.el, 'flare');
      let html = '';
      for (let k = 0; k < h.need; k++) html += `<i class="${k < h.have ? 'on' : ''}"></i>`;
      b.pips.innerHTML = html;
    });
  }

  /** colors: css colour per carried present; cap: how many fit */
  carry(colors, cap) {
    const key = colors.join() + '|' + cap;
    if (key === this.cache.carry) return;
    this.cache.carry = key;
    let html = '';
    const n = Math.max(cap, colors.length);
    for (let i = 0; i < n; i++) html += i < colors.length ? `<i class="full" style="--c:${colors[i]}"></i>` : '<i></i>';
    this.el.carry.innerHTML = html;
  }
  carryNope() {
    retrigger(this.el.carry, 'nope');
  }

  boo(cd) {
    const v = cd <= 0 ? '0' : cd.toFixed(2);
    if (v === this.cache.cd) return;
    if (v === '0' && this.cache.cd !== undefined) retrigger(this.el.boo, 'ready');
    this.cache.cd = v;
    this.el.boo.style.setProperty('--cd', v);
  }
  shake(p, ready) {
    const v = p.toFixed(2);
    if (v !== this.cache.sp) {
      this.cache.sp = v;
      this.el.shake.style.setProperty('--p', v);
    }
    if (ready !== this.cache.sr) {
      this.cache.sr = ready;
      this.el.shake.classList.toggle('ready', ready);
    }
  }

  combo(streak, frac) {
    const e = this.el;
    const on = streak >= 2;
    if (on !== this.cache.comboOn) {
      this.cache.comboOn = on;
      e.combo.classList.toggle('on', on);
    }
    if (!on) {
      this.cache.streak = 0;
      return;
    }
    if (streak !== this.cache.streak) {
      this.cache.streak = streak;
      e.comboText.textContent = streak >= 5 ? 'HO HO HO!' : streak >= 3 ? 'HO HO!' : 'HO!';
      e.comboMult.textContent = `x${streak}`;
      retrigger(e.combo, 'hit');
    }
    e.comboBar.style.setProperty('--p', frac.toFixed(2));
  }

  toast(text, cls = '', sub = '') {
    const t = this.el.toast;
    t.className = 'toast ' + cls;
    t.innerHTML = sub ? `${text}<small>${sub}</small>` : text;
    retrigger(t, 'on');
  }

  hint(html) {
    if (html === this.cache.hint) return;
    this.cache.hint = html;
    if (html) this.el.hintText.innerHTML = html;
    this.el.hint.classList.toggle('on', !!html);
  }

  pop(x, y, text, cls = '', top = 0) {
    // quick-fire pops step upward instead of piling into one unreadable blob
    const now = performance.now();
    for (let tries = 0; tries < 5; tries++) {
      const hit = this.pops.find((o) => now - o.popAt < 480 && Math.abs(o.popX - x) < 86 && Math.abs(o.popY - y) < 24);
      if (!hit || hit.popY - 27 < top) break;
      y = hit.popY - 27;
    }
    const d = this.pops[this.popI++ % this.pops.length];
    d.popAt = now;
    d.popX = x;
    d.popY = y;
    d.className = 'pop ' + cls;
    d.textContent = text;
    d.style.left = `${x}px`;
    d.style.top = `${y}px`;
    d.style.display = 'block';
    d.style.animation = 'none';
    void d.offsetWidth;
    d.style.animation = '';
  }

  bubble(x, y, text, cls = '') {
    const d = this.bubbles[this.bubI++ % this.bubbles.length];
    d.className = 'bubble ' + cls;
    d.textContent = text;
    d.style.left = `${x}px`;
    d.style.top = `${y}px`;
    d.style.display = 'block';
    d.style.animation = 'none';
    void d.offsetWidth;
    d.style.animation = '';
  }

  setOn(item, on) {
    if (item.on === on) return;
    item.on = on;
    item.el.classList.toggle('on', on);
  }

  houseLabel(i, on, x, y, have, need, want) {
    const l = this.hlabels[i];
    this.setOn(l, on);
    if (!on) return;
    l.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%)`;
    const key = `${have}/${need}${want ? 'w' : ''}`;
    if (key !== l.key) {
      l.key = key;
      let html = '';
      for (let k = 0; k < need; k++) html += `<i class="${k < have ? 'on' : ''}"></i>`;
      l.pips.innerHTML = html;
      l.el.classList.toggle('want', want);
    }
  }

  /** list: [{ x, y, angle (degrees, clockwise from right), css, symbol, cls }] */
  arrows(list) {
    for (let i = 0; i < this.arrowEls.length; i++) {
      const a = this.arrowEls[i];
      const d = list[i];
      this.setOn(a, !!d);
      if (!d) continue;
      a.el.style.transform = `translate(${d.x.toFixed(1)}px, ${d.y.toFixed(1)}px)`;
      a.ptr.style.setProperty('--a', `${d.angle.toFixed(1)}deg`);
      const key = `${d.css}|${d.symbol}|${d.cls}`;
      if (key !== a.key) {
        a.key = key;
        a.el.className = `arrow on ${d.cls || ''}`;
        a.el.style.setProperty('--c', d.css);
        a.ico.innerHTML = d.symbol ? symbolSvg(d.symbol, '#fff') : '';
      }
    }
  }

  flash(strength = 0.5, color = '#fff') {
    const f = this.el.flash;
    f.style.background = color;
    f.style.setProperty('--f', strength);
    retrigger(f, 'go');
  }
  dawn(k) {
    const v = k.toFixed(2);
    if (v !== this.cache.dawn) {
      this.cache.dawn = v;
      this.el.tint.style.setProperty('--dawn', v);
    }
  }
  danger(k) {
    const v = k.toFixed(2);
    if (v !== this.cache.danger) {
      this.cache.danger = v;
      this.el.tint.style.setProperty('--danger', v);
    }
  }

  update(dt) {
    if (this.scoreShown !== this.scoreTarget) {
      const d = this.scoreTarget - this.scoreShown;
      const step = Math.sign(d) * Math.max(1, Math.abs(d) * Math.min(1, dt * 9));
      this.scoreShown = Math.abs(step) >= Math.abs(d) ? this.scoreTarget : this.scoreShown + step;
      this.el.score.textContent = fmt(this.scoreShown);
    }
  }
}
