// Shared helpers: math, springs, sphere navigation, vertex-painted geometry, canvas textures.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;
export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const damp = (a, b, lambda, dt) => a + (b - a) * (1 - Math.exp(-lambda * dt));
export const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
export const pick = (arr) => arr[(Math.random() * arr.length) | 0];

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const ease = {
  inQuad: (t) => t * t,
  outQuad: (t) => 1 - (1 - t) * (1 - t),
  inOutQuad: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  inCubic: (t) => t * t * t,
  outCubic: (t) => 1 - Math.pow(1 - t, 3),
  inOutCubic: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outBack: (t) => 1 + 2.70158 * Math.pow(t - 1, 3) + 1.70158 * Math.pow(t - 1, 2),
  outElastic: (t) =>
    t === 0 ? 0 : t === 1 ? 1 : Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1,
};

/** Damped spring on a single value. */
export class Spring {
  constructor(x = 0, stiffness = 160, damping = 14) {
    this.x = x;
    this.v = 0;
    this.target = x;
    this.k = stiffness;
    this.c = damping;
  }
  update(dt) {
    // Two half steps keep it stable when a frame runs long.
    const h = dt * 0.5;
    for (let i = 0; i < 2; i++) {
      this.v += (-this.k * (this.x - this.target) - this.c * this.v) * h;
      this.x += this.v * h;
    }
    return this.x;
  }
  kick(v) {
    this.v += v;
  }
  snap(x) {
    this.x = this.target = x;
    this.v = 0;
  }
}

// ---------------------------------------------------------------------------
// Sphere navigation. Positions on the planet are unit vectors ("n").
// ---------------------------------------------------------------------------
const _x = new THREE.Vector3();
const _y = new THREE.Vector3();
const _z = new THREE.Vector3();
const _m = new THREE.Matrix4();

export function latLon(latDeg, lonDeg, out = new THREE.Vector3()) {
  const la = (latDeg * Math.PI) / 180;
  const lo = (lonDeg * Math.PI) / 180;
  return out.set(Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo));
}

/** Any unit tangent at n (points "north" away from the poles). */
export function anyTangent(n, out = new THREE.Vector3()) {
  if (Math.abs(n.y) < 0.9) out.set(0, 1, 0);
  else out.set(1, 0, 0);
  return out.addScaledVector(n, -out.dot(n)).normalize();
}

/** Unit tangent at `from` heading along the great circle toward `to`. */
export function tangentToward(from, to, out = new THREE.Vector3()) {
  out.copy(to).addScaledVector(from, -to.dot(from));
  const l = out.length();
  if (l < 1e-6) return anyTangent(from, out);
  return out.multiplyScalar(1 / l);
}

/** Angle in radians between two unit vectors. */
export function arc(a, b) {
  return Math.acos(clamp(a.dot(b), -1, 1));
}

/** Moves unit vector n along unit tangent dir by `angle` radians, in place. */
export function stepOnSphere(n, dir, angle) {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return n.multiplyScalar(c).addScaledVector(dir, s).normalize();
}

/** Quaternion whose local +Y is `up` and local +Z is `facing` (projected onto the tangent plane). */
export function quatUpFacing(up, facing, out = new THREE.Quaternion()) {
  _y.copy(up).normalize();
  _z.copy(facing).addScaledVector(_y, -facing.dot(_y));
  if (_z.lengthSq() < 1e-8) anyTangent(_y, _z);
  else _z.normalize();
  _x.crossVectors(_y, _z);
  _m.makeBasis(_x, _y, _z);
  return out.setFromRotationMatrix(_m);
}

/** A tangent at n rotated by yaw around n, starting from "north". */
export function tangentAtYaw(n, yaw, out = new THREE.Vector3()) {
  anyTangent(n, _z);
  _x.crossVectors(n, _z);
  return out.copy(_z).multiplyScalar(Math.cos(yaw)).addScaledVector(_x, Math.sin(yaw)).normalize();
}

export function randomUnit(rng = Math.random, out = new THREE.Vector3()) {
  const u = rng() * 2 - 1;
  const a = rng() * TAU;
  const s = Math.sqrt(1 - u * u);
  return out.set(s * Math.cos(a), u, s * Math.sin(a));
}

// ---------------------------------------------------------------------------
// Vertex-painted geometry. Models are primitives painted per vertex and merged,
// so a whole house or tree draws in one call.
// ---------------------------------------------------------------------------
const _c = new THREE.Color();

/**
 * Returns a non-indexed copy of `geo` with a `color` attribute and no uv.
 * `color` is a hex number, or a function (colorOut, x, y, z, nx, ny, nz) that fills colorOut.
 */
export function paint(geo, color) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  if (g.attributes.uv) g.deleteAttribute('uv');
  const pos = g.attributes.position;
  const nor = g.attributes.normal;
  const arr = new Float32Array(pos.count * 3);
  const isFn = typeof color === 'function';
  if (!isFn) _c.set(color);
  for (let i = 0; i < pos.count; i++) {
    if (isFn) color(_c, pos.getX(i), pos.getY(i), pos.getZ(i), nor.getX(i), nor.getY(i), nor.getZ(i));
    arr[i * 3] = _c.r;
    arr[i * 3 + 1] = _c.g;
    arr[i * 3 + 2] = _c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

/** Scale, then rotate (XYZ order), then translate a geometry in place. */
export function tf(geo, { p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1] } = {}) {
  if (s[0] !== 1 || s[1] !== 1 || s[2] !== 1) geo.scale(s[0], s[1], s[2]);
  if (r[0]) geo.rotateX(r[0]);
  if (r[1]) geo.rotateY(r[1]);
  if (r[2]) geo.rotateZ(r[2]);
  if (p[0] || p[1] || p[2]) geo.translate(p[0], p[1], p[2]);
  return geo;
}

/** Shorthand: painted primitive placed in one go. */
export function part(geo, color, transform) {
  return tf(paint(geo, color), transform);
}

export function merge(parts) {
  const g = mergeGeometries(parts, false);
  for (const p of parts) p.dispose();
  return g;
}

export const hexColor = (hex, mul = 1) => new THREE.Color(hex).multiplyScalar(mul);

// ---------------------------------------------------------------------------
// Canvas textures and the four house symbols (shared by the 3D world and the HUD).
// ---------------------------------------------------------------------------
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function radialTex(size, stops) {
  return canvasTex(size, size, (g) => {
    const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    for (const [at, col] of stops) grd.addColorStop(at, col);
    g.fillStyle = grd;
    g.fillRect(0, 0, size, size);
  });
}

// 24x24 path data. Fill paths except the snowflake, which is stroked.
export const SYMBOLS = {
  heart: { d: 'M12 20.5C6.5 16.6 3.5 13.4 3.5 9.6 3.5 6.9 5.6 5 8 5c1.6 0 3.1.8 4 2.1C12.9 5.8 14.4 5 16 5c2.4 0 4.5 1.9 4.5 4.6 0 3.8-3 7-8.5 10.9z' },
  tree: { d: 'M12 2.5l4.6 6.2h-2.3l4.2 5.6h-2.6l3.6 4.7h-5.3V22h-4.4v-3H4.5l3.6-4.7H5.5l4.2-5.6H7.4z' },
  flake: { d: 'M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M12 6l-2.2-2.2M12 6l2.2-2.2M12 18l-2.2 2.2M12 18l2.2 2.2', stroke: 2.6 },
  star: { d: 'M12 2.6l2.8 6 6.6.8-4.9 4.5 1.3 6.5L12 17.2l-5.8 3.2 1.3-6.5L2.6 9.4l6.6-.8z' },
  magic: { d: 'M12 2l1.8 5.6L19.5 9l-5.7 1.5L12 16l-1.8-5.5L4.5 9l5.7-1.4zM18.5 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z' },
};

export function drawSymbol(g, kind, cx, cy, size, color = '#fff') {
  const s = SYMBOLS[kind];
  g.save();
  g.translate(cx - size / 2, cy - size / 2);
  g.scale(size / 24, size / 24);
  const p = new Path2D(s.d);
  if (s.stroke) {
    g.strokeStyle = color;
    g.lineWidth = s.stroke;
    g.lineCap = 'round';
    g.stroke(p);
  } else {
    g.fillStyle = color;
    g.fill(p);
  }
  g.restore();
}

export function symbolSvg(kind, color = 'currentColor') {
  const s = SYMBOLS[kind];
  const paint = s.stroke
    ? `fill="none" stroke="${color}" stroke-width="${s.stroke}" stroke-linecap="round"`
    : `fill="${color}"`;
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${s.d}" ${paint}/></svg>`;
}
