// A cottage: hollow, so the roof can fade away when the ghost floats inside.
import * as THREE from 'three';
import { R, COLORS } from './config.js';
import { TAU, damp, lerp, Spring, tangentAtYaw, quatUpFacing, part, merge, paint, canvasTex, drawSymbol } from './util.js';
import { conformDisc } from './world.js';

const W = 2.5;
const D = 2.2;
const H = 1.35;
const RH = 1.3;
const O = 0.3;
const T = 0.12;
const EAVE_DROP = 0.14;
const SLOPE_LEN = Math.hypot(W / 2 + O, RH + EAVE_DROP);
const SLOPE_ANG = Math.atan2(RH + EAVE_DROP, W / 2 + O);

const WALLS = [0xf6e7cf, 0xefe2d6, 0xe6edf7, 0xf7e3d3];
const TRIM = 0x54415f;
const INNER = 0xf3d7ae;
const WARM = new THREE.Color(0xffe6b0);
const _v = new THREE.Vector3();

const symbolTexCache = {};
function symbolTex(kind) {
  if (!symbolTexCache[kind]) {
    symbolTexCache[kind] = canvasTex(128, 128, (g) => {
      g.shadowColor = 'rgba(20,10,40,0.55)';
      g.shadowBlur = 8;
      drawSymbol(g, kind, 64, 64, 104, '#ffffff');
    });
  }
  return symbolTexCache[kind];
}

/** Places geometry in the frame of one roof slope (side = +1 right, -1 left). */
function onSlope(geo, side, along, lift) {
  geo.translate(along * side, lift, 0);
  geo.rotateZ(-SLOPE_ANG * side);
  geo.translate(((W / 2 + O) / 2) * side, H - EAVE_DROP + (RH + EAVE_DROP) / 2, 0);
  return geo;
}

export class House {
  constructor(kit, index, n, yaw, colorIdx) {
    this.index = index;
    this.n = n.clone();
    this.colorIdx = colorIdx;
    this.color = COLORS[colorIdx];
    this.need = 2;
    this.have = 0;
    this.lit = false;
    this.unplugged = false;
    this.chewing = 0; // how many Humbugs are gnawing at the cable
    this.glow = 0;
    this.win = 0;
    this.flash = 0;
    this.roofFade = 0;
    this.xray = false;
    this.squash = new Spring(1, 300, 11);
    this.kit = kit;

    const roofHex = this.color.hex;
    const wallHex = WALLS[index % WALLS.length];
    const roofCol = new THREE.Color(roofHex);
    const roofDark = roofCol.clone().multiplyScalar(0.62);
    const blanket = roofCol.clone().lerp(new THREE.Color(0xffffff), 0.35);

    this.group = new THREE.Group();
    this.body = new THREE.Group();
    this.group.add(this.body);

    const wall = (geo, inner, p) =>
      part(geo, (c, x, y, z, nx, ny, nz) => c.set(inner(nx, nz) ? INNER : wallHex), { p });

    // --- walls, floor, furniture: one mesh ---------------------------------
    const fz = D / 2;
    const solid = [
      part(new THREE.SphereGeometry(1, 16, 8), 0xf4f8ff, { s: [2.45, 0.2, 2.3] }),
      part(new THREE.BoxGeometry(W - 0.1, 0.06, D - 0.1), 0x8d5f43, { p: [0, 0.06, 0] }),
      part(new THREE.CylinderGeometry(0.52, 0.52, 0.03, 18), roofHex, { p: [0.05, 0.105, 0.1] }),
      part(new THREE.CylinderGeometry(0.34, 0.34, 0.035, 18), 0xfff4dc, { p: [0.05, 0.11, 0.1] }),
      wall(new THREE.BoxGeometry(W, H, T), (nx, nz) => nz < -0.5, [0, H / 2, fz - T / 2]),
      wall(new THREE.BoxGeometry(W, H, T), (nx, nz) => nz > 0.5, [0, H / 2, -fz + T / 2]),
      wall(new THREE.BoxGeometry(T, H, D - 2 * T), (nx) => nx > 0.5, [-W / 2 + T / 2, H / 2, 0]),
      wall(new THREE.BoxGeometry(T, H, D - 2 * T), (nx) => nx < -0.5, [W / 2 - T / 2, H / 2, 0]),
      // door, frame, knob, wreath
      part(new THREE.BoxGeometry(0.66, 1.0, 0.05), 0xfff4dc, { p: [0, 0.5, fz + 0.02] }),
      part(new THREE.BoxGeometry(0.52, 0.9, 0.07), 0x6e3c2b, { p: [0, 0.46, fz + 0.04] }),
      part(new THREE.SphereGeometry(0.045, 8, 6), 0xffc83a, { p: [0.17, 0.42, fz + 0.09] }),
      part(new THREE.TorusGeometry(0.16, 0.06, 6, 14), 0x1f8a5a, { p: [0, 0.68, fz + 0.09] }),
      part(new THREE.SphereGeometry(0.055, 8, 6), 0xf0364f, { p: [0, 0.53, fz + 0.12] }),
      part(new THREE.BoxGeometry(0.8, 0.12, 0.34), 0xf4f8ff, { p: [0, 0.05, fz + 0.2] }),
      // window frames and mullions
      ...[-0.82, 0.82].flatMap((x) => [
        part(new THREE.BoxGeometry(0.54, 0.54, 0.05), 0xfff4dc, { p: [x, 0.8, fz + 0.02] }),
        part(new THREE.BoxGeometry(0.045, 0.46, 0.035), TRIM, { p: [x, 0.8, fz + 0.062] }),
        part(new THREE.BoxGeometry(0.46, 0.045, 0.035), TRIM, { p: [x, 0.8, fz + 0.062] }),
        part(new THREE.BoxGeometry(0.62, 0.07, 0.14), 0xf4f8ff, { p: [x, 0.52, fz + 0.06] }),
      ]),
      ...[-1, 1].flatMap((s) => [
        part(new THREE.BoxGeometry(0.05, 0.54, 0.66), 0xfff4dc, { p: [s * (W / 2 + 0.02), 0.8, 0] }),
        part(new THREE.BoxGeometry(0.035, 0.46, 0.045), TRIM, { p: [s * (W / 2 + 0.062), 0.8, 0] }),
      ]),
      part(new THREE.BoxGeometry(0.76, 0.54, 0.05), 0xfff4dc, { p: [0, 0.8, -fz - 0.02] }),
      part(new THREE.BoxGeometry(0.045, 0.46, 0.035), TRIM, { p: [0, 0.8, -fz - 0.062] }),
      // inside: bed with a sleeper, a little tree, a fireplace
      part(new THREE.BoxGeometry(1.0, 0.2, 0.52), 0x7a5138, { p: [0.6, 0.19, 0.66] }),
      part(new THREE.BoxGeometry(0.74, 0.14, 0.54), (c) => c.copy(blanket), { p: [0.5, 0.34, 0.66] }),
      part(new THREE.BoxGeometry(0.24, 0.1, 0.42), 0xffffff, { p: [0.96, 0.33, 0.66] }),
      part(new THREE.SphereGeometry(0.115, 10, 8), 0xf2c9a4, { p: [0.93, 0.43, 0.66] }),
      part(new THREE.CylinderGeometry(0.04, 0.05, 0.14, 5), 0x5b3d2e, { p: [-0.78, 0.16, -0.62] }),
      part(new THREE.ConeGeometry(0.32, 0.44, 8), 0x1f8a5a, { p: [-0.78, 0.44, -0.62] }),
      part(new THREE.ConeGeometry(0.25, 0.38, 8), 0x23a069, { p: [-0.78, 0.7, -0.62] }),
      part(new THREE.ConeGeometry(0.16, 0.32, 8), 0x2ab877, { p: [-0.78, 0.94, -0.62] }),
      part(new THREE.BoxGeometry(0.62, 0.62, 0.24), 0x9a4a3a, { p: [0.68, 0.4, -fz + T + 0.12] }),
      part(new THREE.BoxGeometry(0.72, 0.07, 0.3), 0xfff4dc, { p: [0.68, 0.74, -fz + T + 0.14] }),
      part(new THREE.BoxGeometry(0.36, 0.32, 0.03), 0x2a1616, { p: [0.68, 0.3, -fz + T + 0.245] }),
    ];
    const lambert = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.solid = new THREE.Mesh(merge(solid), lambert);
    this.solid.castShadow = true;
    this.solid.receiveShadow = true;
    this.body.add(this.solid);

    // --- roof: fades when the ghost is inside -------------------------------
    const slopeColor = (side) => (c, x) => c.copy(roofCol).lerp(roofDark, Math.max(0, (x * side) / (SLOPE_LEN / 2)) * 0.45);
    const roof = [];
    for (const side of [-1, 1]) {
      roof.push(onSlope(paint(new THREE.BoxGeometry(SLOPE_LEN, 0.13, D + 2 * O), slopeColor(side)), side, 0, 0.065));
      roof.push(onSlope(paint(new THREE.BoxGeometry(SLOPE_LEN * 0.4, 0.1, D + 2 * O + 0.05), 0xf6f9ff), side, -SLOPE_LEN * 0.3, 0.15));
      for (let i = 0; i < 5; i++) {
        const z = -D / 2 - O + 0.3 + (i / 4) * (D + 2 * O - 0.6);
        const g = paint(new THREE.SphereGeometry(0.2, 8, 6), 0xf6f9ff);
        g.scale(1.25, 0.42, 1.1);
        g.translate(0, 0, z);
        roof.push(onSlope(g, side, -SLOPE_LEN * 0.1 + ((i * 37) % 5) * 0.012, 0.15));
      }
    }
    roof.push(part(new THREE.CylinderGeometry(0.16, 0.16, D + 2 * O + 0.08, 8), 0xf6f9ff, { p: [0, H + RH + 0.11, 0], r: [Math.PI / 2, 0, 0] }));
    const gable = new THREE.Shape();
    gable.moveTo(-W / 2, H);
    gable.lineTo(W / 2, H);
    gable.lineTo(0, H + RH);
    gable.closePath();
    roof.push(part(new THREE.ShapeGeometry(gable), wallHex, { p: [0, 0, fz] }));
    roof.push(part(new THREE.ShapeGeometry(gable), wallHex, { p: [0, 0, -fz], r: [0, Math.PI, 0] }));
    roof.push(part(new THREE.CircleGeometry(0.3, 18), roofHex, { p: [0, H + 0.46, fz + 0.02] }));
    roof.push(part(new THREE.BoxGeometry(0.42, 1.05, 0.42), 0x8e4636, { p: [0.64, 2.42, -0.5] }));
    roof.push(part(new THREE.BoxGeometry(0.54, 0.12, 0.54), 0xf6f9ff, { p: [0.64, 2.98, -0.5] }));
    this.roofMat = new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide });
    this.roof = new THREE.Mesh(merge(roof), this.roofMat);
    this.roof.castShadow = true;
    this.body.add(this.roof);

    // symbol on both slopes and over the door
    const dec = [];
    for (const side of [-1, 1]) {
      const g = new THREE.PlaneGeometry(1.0, 1.0);
      g.rotateX(-Math.PI / 2);
      g.rotateY((Math.PI / 2) * side);
      dec.push(onSlope(g, side, SLOPE_LEN * 0.19, 0.14));
    }
    const badge = new THREE.PlaneGeometry(0.44, 0.44);
    badge.translate(0, H + 0.46, fz + 0.035);
    dec.push(badge);
    this.decalMat = new THREE.MeshBasicMaterial({ map: symbolTex(this.color.symbol), transparent: true, depthWrite: false });
    this.decal = new THREE.Mesh(merge(dec), this.decalMat);
    this.decal.renderOrder = 3;
    this.body.add(this.decal);

    // --- everything that glows: windows, fire, the star on the little tree --
    const pane = new THREE.Color(1.0, 0.74, 0.36);
    const fire = new THREE.Color(1.0, 0.42, 0.1);
    const glowParts = [
      ...[-0.82, 0.82].map((x) => part(new THREE.PlaneGeometry(0.44, 0.44), (c) => c.copy(pane), { p: [x, 0.8, fz + 0.048] })),
      part(new THREE.PlaneGeometry(0.56, 0.44), (c) => c.copy(pane), { p: [W / 2 + 0.048, 0.8, 0], r: [0, Math.PI / 2, 0] }),
      part(new THREE.PlaneGeometry(0.56, 0.44), (c) => c.copy(pane), { p: [-W / 2 - 0.048, 0.8, 0], r: [0, -Math.PI / 2, 0] }),
      part(new THREE.PlaneGeometry(0.66, 0.44), (c) => c.copy(pane), { p: [0, 0.8, -fz - 0.048], r: [0, Math.PI, 0] }),
      part(new THREE.PlaneGeometry(0.32, 0.26), (c) => c.copy(fire), { p: [0.68, 0.3, -fz + T + 0.265] }),
      part(new THREE.SphereGeometry(0.07, 8, 6), (c) => c.setRGB(1, 0.85, 0.3), { p: [-0.78, 1.14, -0.62] }),
    ];
    this.glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });
    this.glowMesh = new THREE.Mesh(merge(glowParts), this.glowMat);
    this.body.add(this.glowMesh);

    // --- placement -----------------------------------------------------------
    this.facing = tangentAtYaw(n, yaw, new THREE.Vector3());
    this.group.position.copy(n).multiplyScalar(kit.surfaceR(n) - 0.02);
    quatUpFacing(n, this.facing, this.group.quaternion);
    this.group.updateMatrixWorld(true);
    kit.root.add(this.group);
    this.top = this.group.position.clone().addScaledVector(n, 3.7);
    this.center = this.group.position.clone().addScaledVector(n, 0.9);
    // where a Humbug sits to chew the cable: round the back
    const back = this.facing.clone().multiplyScalar(-1);
    this.plugN = n.clone().multiplyScalar(Math.cos(1.75 / R)).addScaledVector(back, Math.sin(1.75 / R)).normalize();

    // pool of light on the snow
    this.poolMat = new THREE.MeshBasicMaterial({
      map: kit.glowTex,
      color: new THREE.Color(roofHex).lerp(new THREE.Color(0xffc070), 0.55),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false,
      opacity: 0,
    });
    this.pool = new THREE.Mesh(conformDisc(kit.surfaceR, n, 5.6, 5, 22, 0.1), this.poolMat);
    this.pool.renderOrder = 2;
    kit.root.add(this.pool);

    // --- string lights -------------------------------------------------------
    this.bulbs = [];
    const add = (x, y, z) => {
      const local = new THREE.Vector3(x, y, z);
      const k = this.bulbs.length;
      const base = k % 2 === 0 ? new THREE.Color(roofHex) : WARM.clone();
      const i = kit.bulbs.add(_v.copy(local).applyMatrix4(this.group.matrixWorld));
      this.bulbs.push({ i, local, base, ph: (k * 2.399) % TAU });
    };
    const ex = W / 2 + O + 0.03;
    const ez = D / 2 + O;
    const ey = H - EAVE_DROP - 0.08;
    const run = (a, b, count) => {
      for (let k = 0; k < count; k++) {
        const f = (k + 0.5) / count;
        add(lerp(a[0], b[0], f), lerp(a[1], b[1], f) - Math.sin(f * Math.PI) * 0.05, lerp(a[2], b[2], f));
      }
    };
    run([-ex, ey, -ez], [-ex, ey, ez], 8);
    run([ex, ey, ez], [ex, ey, -ez], 8);
    for (const z of [ez + 0.04, -ez - 0.04]) {
      run([-ex, ey + 0.05, z], [0, H + RH + 0.1, z], 6);
      run([0, H + RH + 0.1, z], [ex, ey + 0.05, z], 6);
    }

    // where delivered presents sit, under the little tree
    this.giftSlots = [[-0.3, -0.55], [-0.62, -0.18], [-0.98, -0.3], [-0.15, -0.18], [-0.9, 0.08]].map(
      ([x, z]) => new THREE.Vector3(x, 0.09, z).applyMatrix4(this.group.matrixWorld),
    );
    this.gifts = [];
  }

  reset(need) {
    this.need = need;
    this.have = 0;
    this.lit = false;
    this.unplugged = false;
    this.chewing = 0;
    for (const g of this.gifts) this.kit.root.remove(g);
    this.gifts.length = 0;
  }

  /** Puts a delivered present under the little tree indoors. */
  addGift(mesh) {
    const slot = this.giftSlots[this.gifts.length % this.giftSlots.length];
    mesh.position.copy(slot);
    mesh.quaternion.copy(this.group.quaternion);
    mesh.rotateY(this.gifts.length * 1.3);
    mesh.scale.setScalar(0.4);
    this.kit.root.add(mesh);
    this.gifts.push(mesh);
  }

  /** For the title screen: fully lit, no game state. */
  showcase(on) {
    this.lit = on;
    this.unplugged = false;
    this.chewing = 0;
    this.have = on ? this.need : 0;
  }

  get wants() {
    return this.need - this.have;
  }

  bump(strength = 1) {
    this.squash.kick(-5.5 * strength);
  }

  update(dt, t) {
    const live = this.lit && !this.unplugged;
    this.glow = damp(this.glow, live ? 1 : 0, live ? 2.2 : 7, dt);
    const partial = this.lit ? 1 : (this.have / Math.max(1, this.need)) * 0.42;
    this.win = damp(this.win, this.unplugged ? 0 : partial, 5, dt);
    this.flash = Math.max(0, this.flash - dt * 2.6);
    const flick = this.chewing > 0 && !this.unplugged ? (Math.sin(t * 41) + Math.sin(t * 27.3) > 0.1 ? 1 : 0.18) : 1;

    this.glowMat.color.setScalar(0.07 + this.win * 2.3 * flick + this.flash * 1.6);
    this.poolMat.opacity = this.glow * 0.62 * flick + this.flash * 0.3;

    const N = this.bulbs.length;
    const lit = this.glow * (N + 4);
    for (let k = 0; k < N; k++) {
      const b = this.bulbs[k];
      const on = k < lit;
      const s = on ? (1.25 + 1.5 * Math.max(0, Math.sin(t * 3.1 + b.ph))) * flick : 0.045;
      const f = this.flash * 2.2;
      this.kit.bulbs.setRGB(b.i, b.base.r * s + f, b.base.g * s + f, b.base.b * s + f);
    }

    // squash and stretch
    const moving = Math.abs(this.squash.x - 1) > 0.002 || Math.abs(this.squash.v) > 0.02;
    if (moving || this._wasMoving) {
      const sy = this.squash.update(dt);
      const sx = 1 / Math.sqrt(Math.max(0.3, sy));
      this.body.scale.set(sx, sy, sx);
      for (const b of this.bulbs) {
        _v.set(b.local.x * sx, b.local.y * sy, b.local.z * sx).applyMatrix4(this.group.matrixWorld);
        this.kit.bulbs.setPos(b.i, _v);
      }
    }
    this._wasMoving = moving;

    // the roof melts away while the ghost is indoors
    this.roofFade = damp(this.roofFade, this.xray ? 1 : 0, this.xray ? 14 : 5, dt);
    const f = this.roofFade;
    this.roofMat.opacity = 1 - 0.9 * f;
    this.roofMat.depthWrite = f < 0.4;
    this.roof.castShadow = f < 0.5;
    this.decalMat.opacity = 1 - f;
  }
}

export const HOUSE_SIZE = { W, D, H, RH };
