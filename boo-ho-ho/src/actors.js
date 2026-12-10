// Things that move about the planet: presents, Humbugs, candy and Santa's sleigh.
import * as THREE from 'three';
import { R, COLORS, MAGIC, HOVER } from './config.js';
import {
  TAU, clamp, lerp, damp, rand, ease, Spring, arc, stepOnSphere, tangentToward, tangentAtYaw, anyTangent, quatUpFacing,
  part, paint, merge, canvasTex, radialTex, drawSymbol,
} from './util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const _v = V();
const _t = V();
const _a = V();
const _b = V();
const _q = new THREE.Quaternion();
const UP = V(0, 1, 0);

/** Colour and symbol for a present's colour index, including the magic one. */
export const PRESENT_LOOK = [
  ...COLORS.map((c) => ({ hex: c.hex, ribbon: 0xffffff, css: c.css, symbol: c.symbol })),
  { hex: 0xb46bff, ribbon: 0xffd24a, css: '#c58bff', symbol: 'magic' },
];

function stick(a, b, r, color) {
  const d = V().subVectors(b, a);
  const g = paint(new THREE.CylinderGeometry(r, r, d.length(), 5), color);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize()));
  g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
}

const S = 0.8; // size of a present

function presentGeometry(hex, ribbon) {
  const box = new THREE.Color(hex);
  const shade = box.clone().multiplyScalar(0.72);
  return merge([
    part(new THREE.BoxGeometry(S, S * 0.82, S), (c, x, y) => c.copy(shade).lerp(box, clamp(y / (S * 0.82) + 0.6)), { p: [0, S * 0.41, 0] }),
    part(new THREE.BoxGeometry(S * 1.05, S * 0.845, S * 0.2), ribbon, { p: [0, S * 0.415, 0] }),
    part(new THREE.BoxGeometry(S * 0.2, S * 0.845, S * 1.05), ribbon, { p: [0, S * 0.415, 0] }),
    part(new THREE.TorusGeometry(S * 0.15, S * 0.055, 6, 12), ribbon, { p: [-S * 0.15, S * 0.93, 0], r: [0, 0, 0.6] }),
    part(new THREE.TorusGeometry(S * 0.15, S * 0.055, 6, 12), ribbon, { p: [S * 0.15, S * 0.93, 0], r: [0, 0, -0.6] }),
    part(new THREE.SphereGeometry(S * 0.085, 8, 6), ribbon, { p: [0, S * 0.86, 0] }),
  ]);
}

function chuteGeometry(hex) {
  const col = new THREE.Color(hex);
  const white = new THREE.Color(0xffffff);
  const canopy = part(
    new THREE.SphereGeometry(0.66, 16, 6, 0, TAU, 0, Math.PI / 2),
    (c, x, y, z) => c.copy(Math.floor(((Math.atan2(z, x) + TAU) / TAU) * 8 + 0.001) % 2 ? col : white),
    { s: [1, 0.62, 1], p: [0, 1.5, 0] },
  );
  const strings = [];
  for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    strings.push(stick(V(sx * 0.24, S * 0.8, sz * 0.24), V(sx * 0.46, 1.52, sz * 0.46), 0.012, 0xfff4dc));
  }
  return merge([canopy, ...strings]);
}

function badgeTexture(look) {
  return canvasTex(128, 128, (g) => {
    g.fillStyle = look.css;
    g.beginPath();
    g.arc(64, 64, 52, 0, TAU);
    g.fill();
    g.lineWidth = 8;
    g.strokeStyle = '#ffffff';
    g.stroke();
    drawSymbol(g, look.symbol, 64, 64, 66, '#ffffff');
  });
}

/** Shared geometry, materials and textures for everything in this file. */
export function createKit(world) {
  const kit = { world };
  kit.boxGeo = PRESENT_LOOK.map((l) => presentGeometry(l.hex, l.ribbon));
  kit.boxMat = PRESENT_LOOK.map(
    (l) => new THREE.MeshLambertMaterial({ vertexColors: true, emissive: new THREE.Color(l.hex).multiplyScalar(0.32) }),
  );
  kit.chuteGeo = PRESENT_LOOK.map((l) => chuteGeometry(l.hex));
  kit.chuteMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, emissive: 0x3a3f5c });
  kit.badgeMat = PRESENT_LOOK.map(
    (l) => new THREE.SpriteMaterial({ map: badgeTexture(l), transparent: true, depthWrite: false, fog: false }),
  );
  const beamTex = canvasTex(4, 128, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, 'rgba(255,255,255,0)');
    grd.addColorStop(0.55, 'rgba(255,255,255,0.28)');
    grd.addColorStop(1, 'rgba(255,255,255,1)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, h);
  });
  kit.beamTex = beamTex;
  kit.beamGeo = new THREE.CylinderGeometry(0.2, 0.12, 4, 10, 1, true).translate(0, 2, 0);
  kit.beamMat = PRESENT_LOOK.map(
    (l) =>
      new THREE.MeshBasicMaterial({
        map: beamTex, color: new THREE.Color(l.hex).multiplyScalar(1.5), transparent: true, opacity: 0.4,
        blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false,
      }),
  );
  kit.flatGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  kit.glowMat = PRESENT_LOOK.map(
    (l) =>
      new THREE.MeshBasicMaterial({
        map: world.glowTex, color: new THREE.Color(l.hex), transparent: true, opacity: 0.7,
        blending: THREE.AdditiveBlending, depthWrite: false, fog: false,
      }),
  );
  kit.ringTex = canvasTex(128, 128, (g) => {
    g.strokeStyle = '#fff';
    g.lineWidth = 9;
    g.setLineDash([22, 11.5]);
    g.beginPath();
    g.arc(64, 64, 53, 0, TAU);
    g.stroke();
    g.setLineDash([]);
    g.fillStyle = 'rgba(255,255,255,0.28)';
    g.beginPath();
    g.arc(64, 64, 30, 0, TAU);
    g.fill();
  });
  kit.shadowTex = radialTex(64, [[0, 'rgba(0,0,0,1)'], [0.5, 'rgba(0,0,0,0.5)'], [1, 'rgba(0,0,0,0)']]);
  kit.shadowMat = new THREE.MeshBasicMaterial({
    map: kit.shadowTex, color: 0x0a1040, transparent: true, opacity: 0.4, depthWrite: false, fog: false,
    polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
  });
  kit.colors = PRESENT_LOOK.map((l) => new THREE.Color(l.hex));
  kit.candyGeo = (() => {
    const red = new THREE.Color(0xf0364f);
    const white = new THREE.Color(0xffffff);
    return merge([
      part(new THREE.SphereGeometry(0.2, 14, 10), (c, x, y, z) => c.copy(Math.floor(((Math.atan2(y, x) + TAU) / TAU) * 8 + z * 3) % 2 ? red : white), { s: [1, 1, 0.55] }),
      part(new THREE.ConeGeometry(0.11, 0.18, 6), 0xffffff, { p: [0.27, 0, 0], r: [0, 0, Math.PI / 2] }),
      part(new THREE.ConeGeometry(0.11, 0.18, 6), 0xffffff, { p: [-0.27, 0, 0], r: [0, 0, -Math.PI / 2] }),
    ]);
  })();
  kit.candyMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x7a3040 });
  return kit;
}

// ---------------------------------------------------------------------------
// Presents
// ---------------------------------------------------------------------------
export class Present {
  constructor(kit) {
    this.kit = kit;
    this.state = 'gone';
    this.n = V();
    this.color = 0;
    this.alt = 0;
    this.yaw = 0;
    this.t = 0;
    this.pos = V();
    this.squash = new Spring(1, 260, 9);
    this.group = new THREE.Group();
    this.box = new THREE.Mesh(kit.boxGeo[0], kit.boxMat[0]);
    this.box.castShadow = true;
    this.chute = new THREE.Mesh(kit.chuteGeo[0], kit.chuteMat);
    this.badge = new THREE.Sprite(kit.badgeMat[0]);
    this.badge.scale.setScalar(0.7);
    this.badge.position.y = 1.55;
    this.badge.renderOrder = 15;
    this.group.add(this.box, this.chute, this.badge);
    // things that stay on the snow under it
    this.mark = new THREE.Group();
    this.beam = new THREE.Mesh(kit.beamGeo, kit.beamMat[0]);
    this.beam.renderOrder = 6;
    this.glow = new THREE.Mesh(kit.flatGeo, kit.glowMat[0]);
    this.glow.renderOrder = 3;
    this.ring = new THREE.Mesh(
      kit.flatGeo,
      new THREE.MeshBasicMaterial({ map: kit.ringTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }),
    );
    this.ring.renderOrder = 4;
    this.mark.add(this.beam, this.glow, this.ring);
    this.group.visible = this.mark.visible = false;
    kit.world.root.add(this.group, this.mark);
  }

  setColor(c) {
    const k = this.kit;
    this.color = c;
    this.box.geometry = k.boxGeo[c];
    this.box.material = k.boxMat[c];
    this.chute.geometry = k.chuteGeo[c];
    this.badge.material = k.badgeMat[c];
    this.beam.material = k.beamMat[c];
    this.glow.material = k.glowMat[c];
    this.ring.material.color.copy(k.colors[c]).multiplyScalar(1.6);
  }

  spawn(n, color, height = 10) {
    this.n.copy(n);
    this.setColor(color);
    this.state = 'fall';
    this.alt = height;
    this.fallSpeed = 3.5;
    this.yaw = Math.random() * TAU;
    this.t = 0;
    this.squash.snap(1);
    this.group.visible = this.mark.visible = true;
    this.group.scale.setScalar(1);
    this.chute.visible = true;
    this.chute.scale.setScalar(1);
    this.holder = null;
    this.nope = 0;
    this.placeMark();
    this.sync(0);
  }

  placeMark() {
    const w = this.kit.world;
    this.mark.position.copy(this.n).multiplyScalar(w.surfaceR(this.n) + 0.12);
    quatUpFacing(this.n, anyTangent(this.n, _t), this.mark.quaternion);
  }

  /** Put it down on the snow right where it is. */
  drop(hop = 5) {
    this.state = 'ground';
    this.alt = Math.max(0, this.alt);
    this.vAlt = hop;
    this.holder = null;
    this.chute.visible = false;
    this.group.visible = this.mark.visible = true;
    this.group.scale.setScalar(1);
    this.placeMark();
  }

  remove() {
    this.state = 'gone';
    this.group.visible = this.mark.visible = false;
    this.holder = null;
  }

  /** Begin the arc into a house. `done` runs when it lands indoors. */
  deliverTo(target, delay, done) {
    this.state = 'deliver';
    this.t = -delay;
    this.from = this.pos.clone();
    this.to = target.clone();
    this.done = done;
    this.mark.visible = false;
  }

  /** Begin flying to the ghost (the SHAKE vacuum). */
  flyToGhost(delay) {
    this.state = 'fly';
    this.t = -delay;
    this.from = this.pos.clone();
    this.chute.visible = false;
    this.mark.visible = false;
  }

  update(dt, game, leader, index) {
    const w = this.kit.world;
    this.t += dt;
    const time = game.time;
    switch (this.state) {
      case 'fall': {
        this.alt -= this.fallSpeed * dt;
        this.yaw += dt * 0.6;
        if (this.alt <= 0) {
          this.alt = 0;
          this.state = 'ground';
          this.vAlt = 0;
          this.squash.x = 0.62;
          this.chute.visible = false;
          this.t = 0;
          game.presentLanded(this);
        }
        break;
      }
      case 'ground': {
        if (this.vAlt || this.alt > 0) {
          this.vAlt -= 22 * dt;
          this.alt += this.vAlt * dt;
          if (this.alt <= 0) {
            this.alt = 0;
            this.vAlt = 0;
            this.squash.x = 0.7;
          }
        }
        this.yaw += dt * 0.9;
        if (this.nope > 0) this.nope -= dt;
        // a little hop now and then says "pick me"
        if (Math.sin(time * 2.2 + this.n.x * 20) > 0.985 && this.alt === 0) this.vAlt = 3.2;
        break;
      }
      case 'tail': {
        const spacing = index === 0 ? 1.5 : 1.02;
        const d = arc(this.n, leader) * R;
        if (d > spacing) stepOnSphere(this.n, tangentToward(this.n, leader, _t), (d - spacing) / R);
        this.alt = damp(this.alt, HOVER * 0.62 + Math.sin(time * 5 - index * 0.85) * 0.16, 10, dt);
        this.yaw += dt * 1.6;
        break;
      }
      case 'stolen': {
        const h = this.holder;
        this.n.copy(h.n);
        this.alt = 0.95 + h.bounce;
        this.yaw = h.yawFacing || 0;
        break;
      }
      case 'deliver': {
        if (this.t < 0) break;
        const k = clamp(this.t / 0.42);
        const e = ease.inOutQuad(k);
        this.pos.copy(this.from).lerp(this.to, e);
        _v.copy(this.pos).normalize();
        this.pos.addScaledVector(_v, Math.sin(k * Math.PI) * 1.7);
        this.group.position.copy(this.pos);
        this.group.scale.setScalar(lerp(0.9, 0.45, e));
        this.group.rotateY(dt * 14);
        if (k >= 1) {
          const done = this.done;
          this.done = null;
          this.remove();
          done && done(this);
        }
        return;
      }
      case 'fly': {
        if (this.t < 0) break;
        const k = clamp(this.t / 0.55);
        const e = ease.inCubic(k);
        const ghost = game.ghost;
        this.pos.copy(this.from).lerp(ghost.pos, e);
        _v.copy(this.pos).normalize();
        this.pos.addScaledVector(_v, Math.sin(k * Math.PI) * 2.6);
        this.group.position.copy(this.pos);
        this.group.rotateY(dt * 18);
        this.group.scale.setScalar(lerp(1, 0.8, e));
        if (k >= 1) {
          this.n.copy(ghost.n);
          this.alt = HOVER * 0.6;
          this.state = 'tail';
          game.presentJoined(this);
        }
        return;
      }
      default:
        return;
    }
    this.sync(dt);
  }

  sync(dt) {
    const w = this.kit.world;
    const s = this.state;
    const ground = w.surfaceR(this.n);
    this.pos.copy(this.n).multiplyScalar(ground + this.alt);
    this.group.position.copy(this.pos);
    quatUpFacing(this.n, tangentAtYaw(this.n, this.yaw, _t), this.group.quaternion);
    const sq = this.squash.update(dt);
    const base = s === 'tail' ? 0.86 : 1;
    const wig = this.nope > 0 ? Math.sin(this.nope * 40) * 0.18 : 0;
    this.box.scale.set(base / Math.sqrt(sq), base * sq, base / Math.sqrt(sq));
    this.box.rotation.z = wig;
    this.badge.visible = s === 'ground' || s === 'fall';
    this.badge.position.y = 1.55 + Math.sin(this.t * 3 + this.yaw) * 0.08 + (s === 'fall' ? 1.2 : 0);
    if (s === 'fall') {
      this.group.rotateZ(Math.sin(this.t * 2.4) * 0.16);
      const k = clamp(1 - this.alt / 10);
      this.ring.visible = true;
      this.ring.scale.setScalar(lerp(3.2, 1.5, k));
      this.ring.material.opacity = 0.25 + k * 0.6;
      this.ring.rotation.y = this.t * 1.5;
      this.glow.visible = false;
      this.beam.visible = true;
      this.beam.scale.set(1, 0.35 + k * 0.4, 1);
    } else if (s === 'ground') {
      this.ring.visible = false;
      this.glow.visible = true;
      this.glow.scale.setScalar(2.5 + Math.sin(this.t * 3.4) * 0.25);
      this.beam.visible = true;
      this.beam.scale.set(1, 1, 1);
      this.mark.visible = true;
    } else {
      this.mark.visible = false;
    }
  }
}

// ---------------------------------------------------------------------------
// Humbugs (and their thieving cousins, the Snatchers)
// ---------------------------------------------------------------------------
function buildBug(snatcher) {
  const base = new THREE.Color(snatcher ? 0x1d9aa6 : 0x7a3fc0);
  const dark = base.clone().multiplyScalar(0.5);
  const belly = base.clone().lerp(new THREE.Color(0xffffff), 0.5);
  const ink = 0x190c26;
  const group = new THREE.Group();
  const rock = new THREE.Group();
  group.add(rock);

  const bodyGeo = merge([
    part(
      new THREE.SphereGeometry(0.5, 20, 14),
      (c, x, y, z) => {
        if (y < -0.14) c.copy(belly);
        else c.copy(Math.sin(z * 12 + 1) > 0.3 && z < 0.22 && y > -0.02 ? dark : base);
      },
      { s: [1.0, 0.86, 1.14], p: [0, 0.54, 0] },
    ),
    stick(V(0.13, 0.9, 0.22), V(0.3, 1.3, 0.4), 0.024, ink),
    stick(V(-0.13, 0.9, 0.22), V(-0.3, 1.3, 0.4), 0.024, ink),
    part(new THREE.SphereGeometry(0.06, 8, 6), snatcher ? 0xffe07a : 0xff7ad1, { p: [0.3, 1.32, 0.4] }),
    part(new THREE.SphereGeometry(0.06, 8, 6), snatcher ? 0xffe07a : 0xff7ad1, { p: [-0.3, 1.32, 0.4] }),
    part(new THREE.TorusGeometry(0.1, 0.03, 5, 10, Math.PI), ink, { p: [0, 0.33, 0.545], r: [0.2, 0, 0] }),
    part(new THREE.BoxGeometry(0.055, 0.07, 0.03), 0xffffff, { p: [-0.035, 0.385, 0.565] }),
    part(new THREE.BoxGeometry(0.055, 0.07, 0.03), 0xffffff, { p: [0.035, 0.385, 0.565] }),
    ...(snatcher ? [part(new THREE.SphereGeometry(0.5, 20, 6, 0, TAU, 1.0, 0.36), ink, { s: [1.03, 0.89, 1.17], p: [0, 0.54, 0] })] : []),
  ]);
  const bodyMat = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: base.clone().multiplyScalar(0.22) });
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.castShadow = true;
  rock.add(body);

  // legs: two tripods that swing opposite ways
  const legMat = new THREE.MeshLambertMaterial({ color: ink, emissive: 0x241038 });
  const legs = [new THREE.Group(), new THREE.Group()];
  [-0.3, 0, 0.3].forEach((z, i) => {
    for (const s of [-1, 1]) {
      const g = stick(V(s * 0.3, 0.0, z), V(s * 0.52, -0.34, z + 0.03), 0.045, ink);
      const m = new THREE.Mesh(g, legMat);
      legs[(i + (s > 0 ? 0 : 1)) % 2].add(m);
    }
  });
  for (const l of legs) {
    l.position.y = 0.36;
    rock.add(l);
  }

  // eyes that glow in the dark
  const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.5, 0.55) });
  const pupilMat = new THREE.MeshBasicMaterial({ color: ink });
  const eyes = new THREE.Group();
  const brows = new THREE.Group();
  for (const s of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 10), eyeMat);
    eye.position.set(s * 0.19, 0.68, 0.42);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), pupilMat);
    pupil.position.set(s * 0.18, 0.67, 0.56);
    eyes.add(eye, pupil);
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.075, 0.08), pupilMat);
    brow.position.set(s * 0.2, 0.86, 0.5);
    brow.rotation.z = s * 0.5;
    brows.add(brow);
  }
  rock.add(eyes, brows);

  const hatGeo = snatcher
    ? merge([
        part(new THREE.SphereGeometry(0.34, 14, 8, 0, TAU, 0, Math.PI / 2), 0x23305e, { p: [0, 0.86, -0.02], s: [1, 0.9, 1.05] }),
        part(new THREE.TorusGeometry(0.33, 0.05, 6, 16), 0x3a4c8c, { p: [0, 0.87, -0.02], r: [Math.PI / 2, 0, 0], s: [1, 1, 1.05] }),
        part(new THREE.SphereGeometry(0.09, 8, 6), 0xffffff, { p: [0, 1.2, -0.02] }),
      ])
    : merge([
        part(new THREE.CylinderGeometry(0.34, 0.34, 0.045, 16), 0x191522, { p: [0, 0.95, -0.02] }),
        part(new THREE.CylinderGeometry(0.2, 0.23, 0.36, 16), 0x191522, { p: [0, 1.14, -0.02] }),
        part(new THREE.CylinderGeometry(0.236, 0.238, 0.08, 16), 0xe8324a, { p: [0, 1.01, -0.02] }),
      ]);
  const hat = new THREE.Mesh(hatGeo, new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x1c1830 }));
  hat.castShadow = true;
  rock.add(hat);
  return { group, rock, body, legs, eyes, brows, hat };
}

export class Humbug {
  constructor(kit, snatcher) {
    this.kit = kit;
    this.snatcher = snatcher;
    Object.assign(this, buildBug(snatcher));
    this.n = V();
    this.face = V(0, 0, 1);
    this.pos = V();
    this.state = 'dead';
    this.t = 0;
    this.bounce = 0;
    this.jump = new Spring(0, 240, 9);
    this.hatPop = new Spring(0, 90, 5);
    this.shadow = new THREE.Mesh(kit.flatGeo, kit.shadowMat);
    this.shadow.scale.setScalar(1.5);
    this.shadow.renderOrder = 1;
    this.group.visible = this.shadow.visible = false;
    kit.world.root.add(this.group, this.shadow);
  }

  get alive() {
    return this.state !== 'dead';
  }
  /** True while a BOO can still scare it. */
  get scareable() {
    return this.state === 'seek' || this.state === 'chew' || this.state === 'sit' || this.state === 'carry' || this.state === 'emerge' || this.state === 'wait';
  }

  spawn(n, target, speed, chew) {
    this.n.copy(n);
    this.target = target; // a House, or a Present for snatchers
    this.speed = speed;
    this.chewTime = chew;
    this.state = 'emerge';
    this.t = 0;
    this.chewT = 0;
    this.cargo = null;
    this.jump.snap(0);
    this.hatPop.snap(0);
    this.group.visible = this.shadow.visible = true;
    anyTangent(n, this.face);
    this.sync(0, 0);
  }

  targetN() {
    return this.snatcher ? this.target.n : this.target.plugN;
  }

  /** Scared by a BOO from `fromN`. Returns what it was doing. */
  scare(fromN, game) {
    const was = this.state;
    if (was === 'chew') this.target.chewing = Math.max(0, this.target.chewing - 1);
    if (this.cargo) {
      this.cargo.n.copy(this.n);
      this.cargo.alt = 0.9;
      this.cargo.drop(6);
      this.cargo = null;
    }
    this.state = 'flee';
    this.t = 0;
    this.jump.kick(9);
    this.hatPop.kick(11);
    tangentToward(this.n, fromN, this.away = this.away || V()).negate();
    return was;
  }

  /** Leave quietly (night over, or nothing left to do). */
  leave() {
    if (this.state === 'chew') this.target.chewing = Math.max(0, this.target.chewing - 1);
    if (this.cargo) {
      this.cargo.remove();
      this.cargo = null;
    }
    if (this.state !== 'dead' && this.state !== 'burrow') {
      this.state = 'burrow';
      this.t = 0;
    }
  }

  kill() {
    this.state = 'dead';
    this.group.visible = this.shadow.visible = false;
  }

  update(dt, game) {
    if (this.state === 'dead') return;
    this.t += dt;
    const w = this.kit.world;
    let walk = 0;
    let scale = 1;
    let sink = 0;
    switch (this.state) {
      case 'emerge': {
        const k = clamp(this.t / 0.6);
        scale = ease.outBack(k);
        sink = (1 - k) * 0.7;
        if (this.t === dt) game.fx.puff(this.pos, this.n, 12, 2.6, 0.5);
        if (k >= 1) {
          this.state = 'seek';
          this.t = 0;
        }
        break;
      }
      case 'seek': {
        if (!game.bugTargetValid(this)) {
          if (!game.retargetBug(this)) {
            this.state = 'wait';
            this.t = 0;
          }
          break;
        }
        const tn = this.targetN();
        const d = arc(this.n, tn) * R;
        tangentToward(this.n, tn, _t);
        this.turnTo(_t, dt, 8);
        const step = Math.min(d, this.speed * dt);
        stepOnSphere(this.n, _t, step / R);
        this.face.addScaledVector(this.n, -this.face.dot(this.n)).normalize();
        walk = 1;
        if (d < 0.22) {
          this.t = 0;
          if (this.snatcher) {
            this.state = 'carry';
            this.cargo = this.target;
            this.cargo.state = 'stolen';
            this.cargo.holder = this;
            this.cargo.mark.visible = false;
            this.jump.kick(5);
            tangentToward(this.n, game.ghost.n, this.away = this.away || V()).negate();
            game.bugGrabbed(this);
          } else {
            this.state = 'chew';
            this.chewT = this.chewTime;
            this.target.chewing++;
            game.bugStartedChewing(this);
          }
        }
        break;
      }
      case 'wait': {
        // nothing to ruin: grumble on the spot, then try again
        if (this.t > 1.2) {
          this.state = game.retargetBug(this) ? 'seek' : 'wait';
          if (this.state === 'wait' && this.t > 6) this.leave();
        }
        break;
      }
      case 'chew': {
        tangentToward(this.n, this.target.n, _t);
        this.turnTo(_t, dt, 10);
        this.chewT -= dt;
        if (!this.target.lit || this.target.unplugged) {
          this.target.chewing = Math.max(0, this.target.chewing - 1);
          this.state = 'seek';
          break;
        }
        game.bugChewing(this, dt);
        if (this.chewT <= 0) {
          this.target.chewing = Math.max(0, this.target.chewing - 1);
          this.state = 'sit';
          this.t = 0;
          this.jump.kick(6);
          game.bugUnplugged(this);
        }
        break;
      }
      case 'sit':
        tangentToward(this.n, game.ghost.n, _t);
        this.turnTo(_t, dt, 3);
        break;
      case 'carry': {
        // scurry away from the ghost
        tangentToward(this.n, game.ghost.n, _t).negate();
        this.away.lerp(_t, 1 - Math.exp(-1.5 * dt)).addScaledVector(this.n, -this.away.dot(this.n)).normalize();
        this.turnTo(this.away, dt, 8);
        stepOnSphere(this.n, this.away, (this.speed * 1.2 * dt) / R);
        this.face.addScaledVector(this.n, -this.face.dot(this.n)).normalize();
        this.away.addScaledVector(this.n, -this.away.dot(this.n)).normalize();
        walk = 1.4;
        if (this.t > 6.5) {
          game.bugEscaped(this);
          this.cargo.remove();
          this.cargo = null;
          this.state = 'burrow';
          this.t = 0;
        }
        break;
      }
      case 'flee': {
        if (this.t > 0.32) {
          this.away.addScaledVector(this.n, -this.away.dot(this.n)).normalize();
          this.turnTo(this.away, dt, 14);
          stepOnSphere(this.n, this.away, (7.5 * dt) / R);
          this.face.addScaledVector(this.n, -this.face.dot(this.n)).normalize();
          walk = 2.2;
        }
        if (this.t > 1.25) {
          this.state = 'burrow';
          this.t = 0;
        }
        break;
      }
      case 'burrow': {
        const k = clamp(this.t / 0.35);
        scale = 1 - ease.inQuad(k);
        sink = k * 0.6;
        if (this.t === dt) game.fx.puff(this.pos, this.n, 14, 3, 0.55);
        if (k >= 1) {
          this.kill();
          return;
        }
        break;
      }
    }
    this.sync(dt, walk, scale, sink, game.time);
  }

  turnTo(dir, dt, rate) {
    const ang = Math.atan2(_a.crossVectors(this.face, dir).dot(this.n), this.face.dot(dir));
    this.face.applyAxisAngle(this.n, clamp(ang, -rate * dt, rate * dt));
  }

  sync(dt, walk, scale = 1, sink = 0, time = 0) {
    const w = this.kit.world;
    const s = this.state;
    this.jump.update(dt);
    this.hatPop.update(dt);
    const ground = w.surfaceR(this.n);
    const jy = Math.max(0, this.jump.x);
    this.bounce = jy;
    this.pos.copy(this.n).multiplyScalar(ground + 0.36 + jy - sink);
    this.group.position.copy(this.pos);
    quatUpFacing(this.n, this.face, this.group.quaternion);
    this.group.scale.setScalar(Math.max(0.001, scale));
    const ph = time * (9 + walk * 4) + this.n.x * 30;
    let rz = 0;
    let rx = 0;
    let by = 0;
    if (walk > 0) {
      rz = Math.sin(ph) * 0.17;
      by = Math.abs(Math.sin(ph)) * 0.07;
    }
    if (s === 'chew') {
      rx = 0.28 + Math.sin(time * 26) * 0.14;
      by = Math.abs(Math.sin(time * 13)) * 0.05;
    } else if (s === 'sit') {
      by = Math.abs(Math.sin(time * 4.2)) * 0.12;
      rz = Math.sin(time * 4.2) * 0.1;
    } else if (s === 'wait') {
      rz = Math.sin(time * 3) * 0.12;
    } else if (s === 'flee') {
      rx = -0.25;
    }
    this.rock.rotation.set(rx, 0, rz);
    this.rock.position.y = by;
    const swing = walk > 0 ? Math.sin(ph) * 0.55 : 0;
    this.legs[0].rotation.x = swing;
    this.legs[1].rotation.x = -swing;
    const scared = s === 'flee';
    this.eyes.scale.setScalar(scared ? 1.35 : 1);
    this.eyes.position.set(0, scared ? -0.22 : 0, scared ? -0.14 : 0);
    this.brows.visible = !scared;
    this.hat.position.y = Math.max(0, this.hatPop.x) * 0.5;
    this.hat.rotation.z = -0.12 + this.hatPop.v * 0.02;
    this.shadow.position.copy(this.n).multiplyScalar(ground + 0.1);
    quatUpFacing(this.n, this.face, this.shadow.quaternion);
    this.shadow.scale.setScalar(1.5 * scale * (1 - jy * 0.25));
    this.yawFacing = time * 2;
  }
}

// ---------------------------------------------------------------------------
// Peppermints that pop out of scared Humbugs
// ---------------------------------------------------------------------------
export class Candy {
  constructor(kit) {
    this.kit = kit;
    this.mesh = new THREE.Mesh(kit.candyGeo, kit.candyMat);
    this.mesh.visible = false;
    this.n = V();
    this.dir = V();
    this.pos = V();
    this.alive = false;
    kit.world.root.add(this.mesh);
  }

  spawn(n, dir, speed) {
    this.n.copy(n);
    this.dir.copy(dir);
    this.speed = speed;
    this.alt = 0.5;
    this.vAlt = rand(5, 8);
    this.t = 0;
    this.alive = true;
    this.homing = false;
    this.mesh.visible = true;
    this.mesh.scale.setScalar(1);
  }

  update(dt, game) {
    if (!this.alive) return;
    this.t += dt;
    const w = this.kit.world;
    const ghost = game.ghost;
    const d = arc(this.n, ghost.n) * R;
    if (!this.homing) {
      if (this.speed > 0.05) {
        stepOnSphere(this.n, this.dir, (this.speed * dt) / R);
        this.dir.addScaledVector(this.n, -this.dir.dot(this.n)).normalize();
        this.speed *= Math.exp(-3 * dt);
      }
      this.vAlt -= 20 * dt;
      this.alt += this.vAlt * dt;
      if (this.alt < 0.4) {
        this.alt = 0.4;
        this.vAlt = Math.abs(this.vAlt) > 1.5 ? -this.vAlt * 0.45 : 0;
      }
      if (this.t > 0.45 && d < game.magnetRadius * 2.2) this.homing = true;
    } else {
      const sp = 10 + this.t * 8;
      stepOnSphere(this.n, tangentToward(this.n, ghost.n, _t), Math.min(d, sp * dt) / R);
      this.alt = damp(this.alt, HOVER, 8, dt);
      if (d < 0.75) {
        this.alive = false;
        this.mesh.visible = false;
        game.candyCollected(this);
        return;
      }
    }
    if (this.t > 11) {
      this.alive = false;
      this.mesh.visible = false;
      return;
    }
    this.pos.copy(this.n).multiplyScalar(w.surfaceR(this.n) + this.alt + Math.sin(this.t * 5) * 0.06);
    this.mesh.position.copy(this.pos);
    this.mesh.quaternion.copy(game.camera.quaternion);
    this.mesh.rotateZ(this.t * 4);
    this.mesh.visible = this.t < 9 || Math.sin(this.t * 30) > 0;
  }
}

// ---------------------------------------------------------------------------
// Santa's leaky sleigh, circling in the distance
// ---------------------------------------------------------------------------
export class Sleigh {
  constructor(world, fx) {
    this.world = world;
    this.fx = fx;
    const red = 0xd6243c;
    const gold = 0xffc83a;
    const brown = 0x8a5a36;
    const parts = [
      part(new THREE.BoxGeometry(1.1, 0.55, 1.9), red, { p: [0, 0.45, 0] }),
      part(new THREE.BoxGeometry(1.1, 0.75, 0.3), red, { p: [0, 0.85, -0.85] }),
      part(new THREE.BoxGeometry(1.14, 0.1, 1.94), gold, { p: [0, 0.74, 0] }),
      part(new THREE.SphereGeometry(0.55, 10, 8), 0x7a4a2c, { p: [0, 1.0, -0.35], s: [1, 1.1, 1] }),
      // Santa
      part(new THREE.SphereGeometry(0.4, 10, 8), red, { p: [0, 1.0, 0.45], s: [1, 1.15, 1] }),
      part(new THREE.SphereGeometry(0.22, 10, 8), 0xf2c9a4, { p: [0, 1.55, 0.5] }),
      part(new THREE.SphereGeometry(0.2, 10, 8), 0xffffff, { p: [0, 1.45, 0.62], s: [1.1, 0.9, 0.8] }),
      part(new THREE.ConeGeometry(0.2, 0.42, 8), red, { p: [0, 1.86, 0.46], r: [-0.3, 0, 0] }),
      part(new THREE.SphereGeometry(0.08, 6, 5), 0xffffff, { p: [0, 2.04, 0.34] }),
    ];
    for (const s of [-1, 1]) {
      parts.push(part(new THREE.BoxGeometry(0.08, 0.08, 2.5), gold, { p: [s * 0.5, 0.06, 0.1] }));
      parts.push(stick(V(s * 0.5, 0.06, 0.8), V(s * 0.5, 0.3, 0.6), 0.035, gold));
      parts.push(stick(V(s * 0.5, 0.06, -0.6), V(s * 0.5, 0.3, -0.5), 0.035, gold));
    }
    // reindeer, two by two
    for (let row = 0; row < 3; row++) {
      for (const s of [-1, 1]) {
        if (row === 2 && s === 1) continue;
        const x = row === 2 ? 0 : s * 0.42;
        const z = 2.3 + row * 1.5;
        parts.push(part(new THREE.BoxGeometry(0.34, 0.4, 0.9), brown, { p: [x, 0.62, z] }));
        parts.push(part(new THREE.BoxGeometry(0.26, 0.3, 0.36), brown, { p: [x, 1.0, z + 0.5] }));
        parts.push(part(new THREE.ConeGeometry(0.05, 0.34, 4), 0xe9d7b0, { p: [x - 0.1, 1.3, z + 0.45], r: [0, 0, 0.4] }));
        parts.push(part(new THREE.ConeGeometry(0.05, 0.34, 4), 0xe9d7b0, { p: [x + 0.1, 1.3, z + 0.45], r: [0, 0, -0.4] }));
        for (const [lx, lz] of [[-0.11, -0.3], [0.11, -0.3], [-0.11, 0.3], [0.11, 0.3]]) {
          parts.push(part(new THREE.BoxGeometry(0.08, 0.42, 0.08), 0x5b3d2e, { p: [x + lx, 0.25, z + lz] }));
        }
      }
    }
    parts.push(stick(V(0, 0.7, 1), V(0, 0.75, 5.3), 0.02, 0x3a2416));
    this.mesh = new THREE.Mesh(merge(parts), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x33202a }));
    this.nose = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 0.5, 0.4) }));
    this.nose.position.set(0, 1.0, 6.02);
    this.group = new THREE.Group();
    this.group.add(this.mesh, this.nose);
    world.root.add(this.group);
    this.axis = V(0.25, 1, 0.1).normalize();
    this.dir = anyTangent(this.axis, V());
    this.radius = 21.5;
    this.radiusTarget = 21.5;
    this.speed = 0.42; // radians per second
    this.size = 0.62;
    this.trail = 0;
    this.gold = new THREE.Color(1, 0.8, 0.35);
    this.pos = V();
  }

  /** `axisTarget`: the sleigh circles the great circle around this direction. */
  update(dt, axisTarget, time) {
    // ease the orbit's axis toward the target, then carry our direction along with it
    _a.copy(this.axis).lerp(axisTarget, 1 - Math.exp(-0.7 * dt)).normalize();
    _q.setFromUnitVectors(this.axis, _a);
    this.dir.applyQuaternion(_q);
    this.axis.copy(_a);
    this.dir.addScaledVector(this.axis, -this.dir.dot(this.axis)).normalize();
    this.dir.applyAxisAngle(this.axis, this.speed * dt);
    this.radius = damp(this.radius, this.radiusTarget, 1.5, dt);
    const bob = Math.sin(time * 1.3) * 0.5;
    this.pos.copy(this.dir).multiplyScalar(this.radius + bob);
    this.group.position.copy(this.pos);
    _b.crossVectors(this.axis, this.dir).normalize(); // direction of travel
    quatUpFacing(this.dir, _b, this.group.quaternion);
    this.group.rotateX(Math.sin(time * 1.3 + 1) * 0.12);
    this.group.scale.setScalar(this.size);
    this.trail -= dt;
    if (this.trail <= 0 && this.group.visible) {
      this.trail = 0.045;
      _v.copy(this.pos).addScaledVector(_b, -0.9 * this.size);
      this.fx.mote(_v, this.gold, 0.26, 0.9, 1.8, Math.random() < 0.4 ? 1 : 0);
    }
  }
}
