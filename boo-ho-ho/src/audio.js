// All sound is synthesised with the Web Audio API: no audio files.
// Music is an original tune played by a small step sequencer whose layers
// fade in as the village lights up.

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

// --- the tune (G major, 16 bars of 8 swung eighth notes) --------------------
// Chords per bar: one chord, or two for half-bar changes. Notes are MIDI numbers.
const CH = {
  G: { bass: 43, pad: [59, 62, 67] },
  Em: { bass: 40, pad: [59, 64, 67] },
  C: { bass: 48, pad: [60, 64, 67] },
  D: { bass: 50, pad: [62, 66, 69] },
  Am: { bass: 45, pad: [60, 64, 69] },
  B7: { bass: 47, pad: [59, 63, 66, 69] },
  GB: { bass: 47, pad: [59, 62, 67] },
};
const BARS = [
  ['G'], ['Em'], ['C'], ['D'], ['G'], ['B7', 'Em'], ['C', 'D'], ['G'],
  ['C'], ['GB'], ['Am'], ['D'], ['Em'], ['C'], ['Am', 'D'], ['G'],
];
// Lead melody: per bar, [step, midi, lengthInSteps].
const LEAD = [
  [[0, 74, 2], [2, 71, 1], [3, 74, 1], [4, 79, 4]],
  [[0, 76, 3], [3, 74, 1], [4, 71, 4]],
  [[0, 72, 2], [2, 76, 1], [3, 79, 1], [4, 76, 2], [6, 72, 2]],
  [[0, 74, 2], [2, 78, 1], [3, 81, 1], [4, 78, 2], [6, 74, 2]],
  [[0, 79, 2], [2, 83, 1], [3, 81, 1], [4, 79, 2], [6, 74, 2]],
  [[0, 75, 2], [2, 78, 2], [4, 76, 4]],
  [[0, 72, 1], [1, 74, 1], [2, 76, 2], [4, 74, 1], [5, 76, 1], [6, 78, 2]],
  [[0, 79, 6]],
  [[0, 76, 2], [2, 76, 1], [3, 74, 1], [4, 72, 2], [6, 76, 2]],
  [[0, 74, 2], [2, 74, 1], [3, 72, 1], [4, 71, 2], [6, 74, 2]],
  [[0, 72, 2], [2, 72, 1], [3, 71, 1], [4, 69, 2], [6, 72, 2]],
  [[0, 71, 2], [2, 69, 2], [4, 74, 4]],
  [[0, 79, 2], [2, 76, 1], [3, 79, 1], [4, 83, 4]],
  [[0, 81, 2], [2, 79, 1], [3, 76, 1], [4, 72, 4]],
  [[0, 69, 1], [1, 71, 1], [2, 72, 2], [4, 74, 1], [5, 76, 1], [6, 78, 2]],
  [[0, 79, 2], [2, 74, 2], [4, 79, 4]],
];
const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];

export class Sound {
  constructor() {
    this.ctx = null;
    this.musicOn = true;
    this.sfxOn = true;
    this.mode = 'off';
    this.intensity = 0;
    this.tension = false;
    this.step = 0;
    this.nextTime = 0;
    this.timer = null;
    this.layer = {};
  }

  /** Must be called from a tap or key press. Safe to call again. */
  unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      return true;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      const ctx = (this.ctx = new AC());
      const master = (this.master = ctx.createGain());
      master.gain.value = 0.9;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 5;
      comp.attack.value = 0.004;
      comp.release.value = 0.22;
      master.connect(comp).connect(ctx.destination);

      this.musicBus = ctx.createGain();
      this.musicBus.gain.value = this.musicOn ? 1.15 : 0;
      this.sfxBus = ctx.createGain();
      this.sfxBus.gain.value = this.sfxOn ? 0.95 : 0;
      this.musicBus.connect(master);
      this.sfxBus.connect(master);

      // A small plate-ish reverb from decaying noise.
      const len = Math.floor(ctx.sampleRate * 1.9);
      const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          const t = i / len;
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6) * (t < 0.012 ? t / 0.012 : 1);
        }
      }
      const verb = ctx.createConvolver();
      verb.buffer = ir;
      const wet = ctx.createGain();
      wet.gain.value = 0.34;
      this.reverb = ctx.createGain();
      this.reverb.connect(verb).connect(wet).connect(master);

      const nlen = ctx.sampleRate * 2;
      this.noiseBuf = ctx.createBuffer(1, nlen, ctx.sampleRate);
      const nd = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < nlen; i++) nd[i] = Math.random() * 2 - 1;

      for (const name of ['pad', 'bass', 'bells', 'lead', 'perc', 'sleigh']) {
        const g = ctx.createGain();
        g.gain.value = 0;
        g.connect(this.musicBus);
        this.layer[name] = g;
      }
      this.timer = setInterval(() => this.schedule(), 25);
      this.applyLayers(0.05);
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return true;
    } catch (e) {
      this.ctx = null;
      return false;
    }
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
  }
  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  setMusic(on) {
    this.musicOn = on;
    if (this.ctx) this.musicBus.gain.setTargetAtTime(on ? 1.15 : 0, this.ctx.currentTime, 0.08);
  }
  setSfx(on) {
    this.sfxOn = on;
    if (this.ctx) this.sfxBus.gain.setTargetAtTime(on ? 0.95 : 0, this.ctx.currentTime, 0.05);
  }

  // --- music ----------------------------------------------------------------
  /** mode: 'title' | 'game' | 'off' */
  setMode(mode) {
    if (mode === this.mode) return;
    this.mode = mode;
    this.step = 0;
    if (this.ctx) this.nextTime = this.ctx.currentTime + 0.12;
    this.applyLayers(0.4);
  }
  /** 0..3: how lit-up the village is. */
  setIntensity(v) {
    v = Math.max(0, Math.min(3, v));
    if (v === this.intensity) return;
    this.intensity = v;
    this.applyLayers(1.2);
  }
  setTension(on) {
    this.tension = on;
  }
  applyLayers(tc) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const i = this.intensity;
    let L;
    if (this.mode === 'title') L = { pad: 0.5, bass: 0.0, bells: 0.0, lead: 0.55, perc: 0, sleigh: 0.25 };
    else if (this.mode === 'game')
      L = {
        pad: 0.42,
        bass: 0.6,
        bells: i >= 1 ? 0.4 : 0,
        lead: i >= 2 ? 0.55 : 0,
        perc: i >= 1 ? 0.55 : 0.25,
        sleigh: 0.3 + 0.12 * i,
      };
    else L = { pad: 0, bass: 0, bells: 0, lead: 0, perc: 0, sleigh: 0 };
    for (const k in L) this.layer[k].gain.setTargetAtTime(L[k], t, tc);
  }

  schedule() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running' || this.mode === 'off') return;
    if (this.nextTime < ctx.currentTime - 0.3) this.nextTime = ctx.currentTime + 0.05;
    const bpm = this.mode === 'title' ? 84 : this.tension ? 124 : 110;
    const beat = 60 / bpm;
    const swing = this.mode === 'title' ? 0.54 : 0.6;
    while (this.nextTime < ctx.currentTime + 0.14) {
      const s = this.step % 128;
      const dur = (s % 2 === 0 ? swing : 1 - swing) * beat;
      this.playStep(s, this.nextTime, beat);
      this.nextTime += dur;
      this.step++;
    }
  }

  playStep(s, t, beat) {
    const bar = (s >> 3) % 16;
    const st = s % 8;
    const chords = BARS[bar];
    const chord = CH[chords.length === 2 && st >= 4 ? chords[1] : chords[0]];
    const eighth = beat / 2;
    const L = this.layer;

    // pad: a soft sustained chord whenever the harmony changes
    if (st === 0 || (chords.length === 2 && st === 4)) {
      const len = (chords.length === 2 ? 2 : 4) * beat;
      for (const n of chord.pad) this.padNote(midi(n), t, len, L.pad);
    }
    // bass: root on 1 and 3 with a little pickup
    if (st === 0 || st === 4) this.pluck(midi(chord.bass), t, 0.34, 0.5, L.bass);
    if (st === 3 || st === 7) this.pluck(midi(chord.bass + 7), t, 0.18, 0.22, L.bass);
    // bell arpeggio
    const arp = chord.pad;
    if (st % 2 === 1 || st === 0) this.bell(midi(arp[(st + bar) % arp.length] + 12), t, 0.085, 0.5, L.bells);
    // lead
    for (const [at, note, len] of LEAD[bar]) {
      if (at === st) {
        this.bell(midi(note), t, 0.17, 0.35 + len * eighth * 1.1, L.lead, true);
        if (this.intensity >= 3 && this.mode === 'game') this.bell(midi(note + 12), t + 0.01, 0.05, 0.4, L.lead);
      }
    }
    // percussion
    if (st === 0 || st === 4) this.kick(t, L.perc);
    if (st === 2 || st === 6) this.brush(t, 0.16, L.perc);
    if (this.tension && st % 2 === 1) this.brush(t, 0.05, L.perc);
    // sleigh bells on every eighth, louder on the beat
    this.jingle(t, st % 2 === 0 ? 0.11 : 0.05, L.sleigh);
  }

  // --- instruments ----------------------------------------------------------
  bell(freq, t, vol, dur, dest, rich = false) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    g.connect(dest);
    const send = ctx.createGain();
    send.gain.value = 0.5;
    g.connect(send).connect(this.reverb);
    const o1 = ctx.createOscillator();
    o1.type = 'sine';
    o1.frequency.value = freq;
    o1.connect(g);
    o1.start(t);
    o1.stop(t + dur + 0.05);
    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    o2.type = 'sine';
    o2.frequency.value = freq * 2.005;
    g2.gain.setValueAtTime(rich ? 0.42 : 0.28, t);
    g2.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.55);
    o2.connect(g2).connect(g);
    o2.start(t);
    o2.stop(t + dur + 0.05);
    if (rich) {
      const o3 = ctx.createOscillator();
      const g3 = ctx.createGain();
      o3.type = 'triangle';
      o3.frequency.value = freq * 4.02;
      g3.gain.setValueAtTime(0.16, t);
      g3.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      o3.connect(g3).connect(g);
      o3.start(t);
      o3.stop(t + 0.12);
    }
  }

  pluck(freq, t, vol, dur, dest) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1400, t);
    f.frequency.exponentialRampToValueAtTime(320, t + dur);
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * 2;
    const g2 = ctx.createGain();
    g2.gain.value = 0.5;
    o.connect(f);
    o2.connect(g2).connect(f);
    f.connect(g).connect(dest);
    o.start(t);
    o2.start(t);
    o.stop(t + dur + 0.05);
    o2.stop(t + dur + 0.05);
  }

  padNote(freq, t, len, dest) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.05, t + 0.35);
    g.gain.setValueAtTime(0.05, t + len - 0.1);
    g.gain.linearRampToValueAtTime(0.0001, t + len + 0.5);
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 1100;
    f.Q.value = 0.4;
    for (const det of [-6, 5]) {
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = freq;
      o.detune.value = det;
      o.connect(f);
      o.start(t);
      o.stop(t + len + 0.6);
    }
    f.connect(g).connect(dest);
    const send = ctx.createGain();
    send.gain.value = 0.6;
    g.connect(send).connect(this.reverb);
  }

  noise(t, dur, vol, { type = 'bandpass', f0 = 2000, f1 = f0, q = 1, dest = this.sfxBus, attack = 0.004, verb = 0 } = {}) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.loop = true;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(dest);
    if (verb) {
      const s = ctx.createGain();
      s.gain.value = verb;
      g.connect(s).connect(this.reverb);
    }
    src.start(t, Math.random() * 1.5);
    src.stop(t + dur + 0.05);
  }

  tone(t, dur, vol, { type = 'sine', f0 = 440, f1 = f0, dest = this.sfxBus, attack = 0.005, verb = 0, vib = 0, vibRate = 7 } = {}) {
    const ctx = this.ctx;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(1, f1), t + dur);
    if (vib) {
      const l = ctx.createOscillator();
      const lg = ctx.createGain();
      l.frequency.value = vibRate;
      lg.gain.value = vib;
      l.connect(lg).connect(o.frequency);
      l.start(t);
      l.stop(t + dur + 0.05);
    }
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest);
    if (verb) {
      const s = ctx.createGain();
      s.gain.value = verb;
      g.connect(s).connect(this.reverb);
    }
    o.start(t);
    o.stop(t + dur + 0.05);
    return o;
  }

  kick(t, dest) {
    this.tone(t, 0.16, 0.5, { f0: 130, f1: 48, dest });
  }
  brush(t, vol, dest) {
    this.noise(t, 0.09, vol, { type: 'highpass', f0: 3200, dest });
  }
  jingle(t, vol, dest = this.sfxBus) {
    this.noise(t, 0.07, vol, { type: 'bandpass', f0: 7400 + Math.random() * 900, q: 7, dest });
    this.noise(t + 0.012, 0.05, vol * 0.6, { type: 'bandpass', f0: 9800, q: 9, dest });
  }

  // --- sound effects --------------------------------------------------------
  play(name, a = 0) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.sfxOn) return;
    const t = this.ctx.currentTime + 0.005;
    const fx = this.sfxBus;
    const G5 = 783.99;
    switch (name) {
      case 'click':
        this.tone(t, 0.06, 0.4, { type: 'triangle', f0: 900, f1: 600 });
        break;
      case 'pickup': {
        const n = PENTA[Math.min(a, PENTA.length - 1)];
        this.bell(midi(72 + n), t, 0.2, 0.3, fx);
        this.noise(t, 0.03, 0.05, { type: 'highpass', f0: 5000 });
        break;
      }
      case 'full':
        this.tone(t, 0.09, 0.12, { type: 'square', f0: 240, f1: 180 });
        break;
      case 'deliver': {
        const n = PENTA[Math.min(a, 7)];
        const f = midi(67 + n);
        this.bell(f, t, 0.2, 0.5, fx, true);
        this.bell(f * 1.5, t + 0.07, 0.16, 0.6, fx, true);
        this.jingle(t, 0.12);
        this.jingle(t + 0.09, 0.09);
        this.noise(t, 0.22, 0.07, { f0: 600, f1: 2600, q: 1.2 });
        break;
      }
      case 'house': {
        [0, 4, 7, 12, 16, 19, 24].forEach((n, i) => this.bell(midi(67 + n), t + i * 0.07, 0.2, 0.9, fx, true));
        this.noise(t + 0.1, 0.9, 0.06, { type: 'highpass', f0: 6000, verb: 0.6 });
        for (let i = 0; i < 6; i++) this.jingle(t + i * 0.085, 0.1);
        break;
      }
      case 'whoosh':
        this.noise(t, 0.3, 0.38, { f0: 500, f1: 3200, q: 0.9 });
        break;
      case 'boo': {
        // a round little "bOOoo": saw through two vowel formants, plus a thump of air
        const ctx = this.ctx;
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(250, t);
        o.frequency.exponentialRampToValueAtTime(410, t + 0.07);
        o.frequency.exponentialRampToValueAtTime(205, t + 0.5);
        const l = ctx.createOscillator();
        const lg = ctx.createGain();
        l.frequency.value = 9;
        lg.gain.setValueAtTime(0, t);
        lg.gain.linearRampToValueAtTime(14, t + 0.4);
        l.connect(lg).connect(o.frequency);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.9, t + 0.03);
        g.gain.setValueAtTime(0.9, t + 0.25);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.58);
        for (const [fq, q, v] of [[340, 5, 1], [760, 7, 0.45]]) {
          const f = ctx.createBiquadFilter();
          f.type = 'bandpass';
          f.frequency.value = fq;
          f.Q.value = q;
          const fg = ctx.createGain();
          fg.gain.value = v;
          o.connect(f).connect(fg).connect(g);
        }
        g.connect(fx);
        const s = ctx.createGain();
        s.gain.value = 0.5;
        g.connect(s).connect(this.reverb);
        o.start(t);
        l.start(t);
        o.stop(t + 0.65);
        l.stop(t + 0.65);
        this.tone(t, 0.3, 0.55, { f0: 120, f1: 42 });
        this.noise(t, 0.4, 0.16, { f0: 300, f1: 2400, q: 0.7, verb: 0.4 });
        break;
      }
      case 'bah':
        this.tone(t, 0.2, 0.2, { type: 'square', f0: 190, f1: 105, vib: 12, vibRate: 30 });
        this.tone(t + 0.02, 0.16, 0.1, { type: 'sawtooth', f0: 380, f1: 200 });
        break;
      case 'eek':
        this.tone(t, 0.16, 0.16, { type: 'triangle', f0: 700, f1: 1700 });
        this.tone(t + 0.14, 0.2, 0.12, { type: 'triangle', f0: 1700, f1: 900, vib: 60, vibRate: 22 });
        break;
      case 'poof':
        this.noise(t, 0.3, 0.2, { type: 'lowpass', f0: 2600, f1: 240, q: 0.6 });
        this.tone(t, 0.14, 0.1, { f0: 520, f1: 160 });
        break;
      case 'chew':
        this.noise(t, 0.05, 0.3, { f0: 1500 + Math.random() * 900, q: 3 });
        break;
      case 'unplug':
        this.tone(t, 0.5, 0.22, { type: 'sawtooth', f0: 420, f1: 55 });
        this.noise(t, 0.08, 0.18, { type: 'highpass', f0: 3000 });
        break;
      case 'relight':
        this.tone(t, 0.22, 0.14, { type: 'triangle', f0: 240, f1: 980 });
        [0, 7, 12].forEach((n, i) => this.bell(midi(74 + n), t + 0.12 + i * 0.06, 0.14, 0.6, fx));
        break;
      case 'steal':
        this.tone(t, 0.1, 0.14, { type: 'square', f0: 520, f1: 500 });
        this.tone(t + 0.1, 0.16, 0.14, { type: 'square', f0: 392, f1: 370 });
        break;
      case 'candy':
        this.bell(midi(88 + (a % 5) * 2), t, 0.1, 0.18, fx);
        break;
      case 'magic':
        [0, 4, 7, 11, 14, 19].forEach((n, i) => this.bell(midi(79 + n), t + i * 0.045, 0.13, 0.7, fx, true));
        break;
      case 'land':
        this.noise(t, 0.12, 0.3, { type: 'lowpass', f0: 900, f1: 200 });
        this.tone(t, 0.1, 0.16, { f0: 190, f1: 90 });
        break;
      case 'drop':
        this.tone(t, 0.3, 0.07, { type: 'sine', f0: 1500, f1: 700, verb: 0.5 });
        break;
      case 'shakeReady':
        [0, 4, 7, 12].forEach((n, i) => this.bell(midi(79 + n), t + i * 0.05, 0.15, 0.5, fx, true));
        break;
      case 'shake': {
        this.noise(t, 1.6, 0.4, { type: 'lowpass', f0: 180, f1: 90, q: 0.8 });
        this.noise(t, 1.9, 0.22, { f0: 400, f1: 3600, q: 0.6, verb: 0.6 });
        this.tone(t, 0.7, 0.4, { f0: 90, f1: 36 });
        for (let i = 0; i < 16; i++) this.jingle(t + i * 0.08, 0.13 - i * 0.005);
        [0, 7, 12, 19, 24].forEach((n, i) => this.bell(midi(67 + n), t + 0.3 + i * 0.09, 0.16, 1.2, fx, true));
        break;
      }
      case 'tick':
        this.tone(t, 0.05, 0.16, { type: 'square', f0: a ? 1500 : 1100, f1: 900 });
        break;
      case 'card':
        this.noise(t, 0.2, 0.08, { f0: 900, f1: 3000, q: 1 });
        this.bell(G5, t + 0.06, 0.16, 0.8, fx, true);
        break;
      case 'go':
        this.bell(G5, t, 0.2, 0.5, fx, true);
        this.bell(G5 * 1.5, t + 0.1, 0.2, 0.5, fx, true);
        this.bell(G5 * 2, t + 0.2, 0.24, 1.0, fx, true);
        break;
      case 'lightsOut':
        this.tone(t, 1.1, 0.26, { type: 'sawtooth', f0: 330, f1: 40 });
        this.tone(t, 1.1, 0.14, { type: 'square', f0: 660, f1: 60 });
        break;
      case 'star':
        this.tone(t, 0.07, 0.3, { f0: 300, f1: 80 });
        this.bell(midi(79 + a * 4), t, 0.24, 0.9, fx, true);
        this.noise(t, 0.12, 0.12, { type: 'highpass', f0: 4000 });
        break;
      case 'count':
        this.tone(t, 0.04, 0.08, { type: 'triangle', f0: 1200 + a * 40, f1: 1000 });
        break;
      case 'unwrap':
        this.noise(t, 0.25, 0.14, { f0: 1200, f1: 5000, q: 0.8 });
        [0, 4, 7, 12].forEach((n, i) => this.bell(midi(72 + n), t + 0.12 + i * 0.06, 0.16, 0.7, fx, true));
        break;
      case 'firework':
        this.noise(t, 0.5, 0.16, { type: 'lowpass', f0: 3000, f1: 300, verb: 0.7 });
        this.tone(t, 0.25, 0.2, { f0: 160, f1: 50 });
        break;
      case 'win': {
        const seq = [67, 71, 74, 79, 74, 79, 83, 86];
        seq.forEach((n, i) => this.bell(midi(n), t + i * 0.11, 0.22, 1.1, fx, true));
        [55, 59, 62, 67, 71].forEach((n) => this.bell(midi(n + 12), t + 0.95, 0.14, 2.2, fx, true));
        for (let i = 0; i < 12; i++) this.jingle(t + i * 0.11, 0.1);
        break;
      }
      case 'fail':
        [74, 71, 67, 64].forEach((n, i) => this.bell(midi(n), t + i * 0.22, 0.18, 1.0, fx, true));
        this.tone(t + 0.9, 0.9, 0.12, { type: 'triangle', f0: 196, f1: 147 });
        break;
      case 'hoho':
        // Santa's laugh: three low round notes
        for (let i = 0; i < 3; i++) {
          this.tone(t + i * 0.22, 0.18, 0.26, { type: 'sawtooth', f0: 150 - i * 12, f1: 110 - i * 10, vib: 5, vibRate: 12 });
          this.noise(t + i * 0.22, 0.12, 0.05, { f0: 700, q: 2 });
        }
        break;
      default:
        break;
    }
  }
}
