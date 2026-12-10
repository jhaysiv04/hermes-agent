// The snow-globe world: a tiny snowy planet, its sky, weather, trees and props.
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { R, COLORS, HOUSE_SITES, POND_SITE, SNOWMAN_SITES } from './config.js';
import {
  TAU, clamp, lerp, smoothstep, mulberry32, Spring, latLon, anyTangent, tangentAtYaw, quatUpFacing,
  arc, randomUnit, paint, part, merge, canvasTex, radialTex,
} from './util.js';
import { House } from './house.js';

const V = () => new THREE.Vector3();
const _v = V();
const _v2 = V();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _m = new THREE.Matrix4();
const _s = V();
const _o = new THREE.Object3D();
const WHITE = new THREE.Color(0xf6f9ff);

// ---------------------------------------------------------------------------
// Terrain
// ---------------------------------------------------------------------------
function makeSurface(flats) {
  const bump = (n) =>
    0.36 * Math.sin(n.x * 4.1 + 1.3) * Math.sin(n.y * 3.7 + 0.4) +
    0.24 * Math.sin(n.z * 5.3 + n.x * 2.1) +
    0.12 * Math.sin(n.y * 9.0 + n.z * 7.0 + 2.0) * Math.sin(n.x * 8.0);
  return (n) => {
    let mask = 1;
    for (const f of flats) {
      const d = Math.acos(clamp(n.dot(f.n), -1, 1)) * R;
      if (d < f.r1) mask = Math.min(mask, smoothstep(f.r0, f.r1, d));
    }
    return R + bump(n) * mask;
  };
}

/** A disc that hugs the bumpy ground, for glows, ice and target rings. */
export function conformDisc(surfaceR, n, radius, rings = 5, segs = 20, lift = 0.07, inner = 0) {
  const t = anyTangent(n, V());
  const b = V().crossVectors(n, t);
  const pos = [];
  const nor = [];
  const uv = [];
  const idx = [];
  const dir = V();
  const p = V();
  for (let i = 0; i <= rings; i++) {
    const f = inner + (1 - inner) * (i / rings);
    const ang = (f * radius) / R;
    for (let j = 0; j <= segs; j++) {
      const a = (j / segs) * TAU;
      dir.copy(t).multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a));
      p.copy(n).multiplyScalar(Math.cos(ang)).addScaledVector(dir, Math.sin(ang)).normalize();
      const r = surfaceR(p) + lift;
      pos.push(p.x * r, p.y * r, p.z * r);
      nor.push(p.x, p.y, p.z);
      uv.push(0.5 + 0.5 * Math.cos(a) * f, 0.5 + 0.5 * Math.sin(a) * f);
    }
  }
  for (let i = 0; i < rings; i++) {
    for (let j = 0; j < segs; j++) {
      const a = i * (segs + 1) + j;
      const c = a + segs + 1;
      idx.push(a, c, a + 1, c, c + 1, a + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

// ---------------------------------------------------------------------------
// Shared string-light bulbs: one instanced mesh for every bulb in the world.
// ---------------------------------------------------------------------------
export class BulbField {
  constructor(max) {
    this.mesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.085, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffffff }),
      max,
    );
    this.mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3);
    this.mesh.frustumCulled = false;
    this.mesh.count = 0;
    this.count = 0;
  }
  add(pos, scale = 1) {
    const i = this.count++;
    this.mesh.count = this.count;
    this.setPos(i, pos, scale);
    return i;
  }
  setPos(i, pos, scale = 1) {
    _m.makeScale(scale, scale, scale).setPosition(pos);
    this.mesh.setMatrixAt(i, _m);
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  setRGB(i, r, g, b) {
    const a = this.mesh.instanceColor.array;
    a[i * 3] = r;
    a[i * 3 + 1] = g;
    a[i * 3 + 2] = b;
  }
  flush() {
    this.mesh.instanceColor.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------
// Sky: gradient dome with two aurora ribbons, stars, soft lights beyond the glass.
// ---------------------------------------------------------------------------
function buildSky(u) {
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vDir = w.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uUp, uZen, uHor, uGlow;
      uniform float uTime, uAurora;
      varying vec3 vDir;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      vec3 aurora(vec3 d, vec3 axis, float base, vec3 c1, vec3 c2, float seed) {
        vec3 r1 = normalize(cross(axis, vec3(0.31, 0.17, 0.93)));
        vec3 r2 = cross(axis, r1);
        vec2 cs = vec2(dot(d, r1), dot(d, r2));
        float lon = atan(cs.y, cs.x);
        cs = normalize(cs + 1e-5);
        float wav = base + 0.10 * sin(lon * 3.0 + uTime * 0.16 + seed) + 0.05 * sin(lon * 7.0 - uTime * 0.23 + seed * 2.0);
        float h = dot(d, axis) - wav;
        float curtain = smoothstep(0.0, 0.035, h) * exp(-h * 5.0);
        float rays = 0.5 + 0.5 * noise(cs * 7.0 + vec2(seed * 3.0, uTime * 0.25));
        rays *= 0.55 + 0.45 * noise(cs * 21.0 + vec2(uTime * 0.4, seed));
        return mix(c1, c2, smoothstep(0.0, 0.32, h)) * curtain * rays;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = dot(d, normalize(uUp));
        vec3 col = mix(uHor, uZen, smoothstep(-0.3, 0.7, h));
        col += uGlow * exp(-pow((h + 0.2) * 3.0, 2.0));
        col += aurora(d, vec3(0.0, 1.0, 0.0), 0.22, vec3(0.08, 0.95, 0.5), vec3(0.42, 0.22, 1.0), 1.0) * uAurora;
        col += aurora(d, normalize(vec3(0.7, -0.62, 0.3)), 0.3, vec3(0.08, 0.75, 1.0), vec3(1.0, 0.28, 0.68), 4.0) * uAurora * 0.75;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), mat);
  sky.renderOrder = -1000;
  sky.frustumCulled = false;
  return sky;
}

function buildStars(u, rng) {
  const N = 1100;
  const pos = new Float32Array(N * 3);
  const dat = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    randomUnit(rng, _v).multiplyScalar(820);
    pos.set([_v.x, _v.y, _v.z], i * 3);
    dat.set([0.8 + Math.pow(rng(), 3) * 2.6, rng() * TAU, 0.6 + rng() * 2.4], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('aDat', new THREE.BufferAttribute(dat, 3));
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    vertexShader: /* glsl */ `
      attribute vec3 aDat;
      uniform float uTime, uPx;
      varying float vA;
      void main() {
        float tw = 0.65 + 0.35 * sin(uTime * aDat.z + aDat.y);
        vA = tw;
        gl_PointSize = aDat.x * uPx * (0.8 + 0.4 * tw);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.0, d);
        gl_FragColor = vec4(vec3(0.85, 0.92, 1.0) * a * a * vA * 1.4, 1.0);
      }`,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  return pts;
}

/** Big soft discs far beyond the glass: the fairy lights of the room the globe sits in. */
function buildBokeh(rng) {
  const tex = canvasTex(128, 128, (g, w) => {
    const grd = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    grd.addColorStop(0, 'rgba(255,255,255,0.55)');
    grd.addColorStop(0.72, 'rgba(255,255,255,0.62)');
    grd.addColorStop(0.86, 'rgba(255,255,255,0.9)');
    grd.addColorStop(0.93, 'rgba(255,255,255,0.25)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, w);
  });
  const palette = [0xffb347, 0xff5a6e, 0x58e08a, 0xffd86b, 0x6bb6ff, 0xff8fc8];
  const clusters = [V().set(-0.72, 0.12, -0.68).normalize(), V().set(0.82, -0.08, -0.5).normalize(), V().set(0.1, 0.3, 0.95).normalize()];
  const pos = [];
  const uv = [];
  const col = [];
  const idx = [];
  const c = new THREE.Color();
  const dir = V();
  const t = V();
  const b = V();
  for (let i = 0; i < 64; i++) {
    if (i < 40) {
      dir.copy(clusters[i % clusters.length]).addScaledVector(randomUnit(rng, _v), 0.42).normalize();
    } else {
      randomUnit(rng, dir);
    }
    const size = 34 + rng() * 62;
    anyTangent(dir, t);
    b.crossVectors(dir, t);
    const o = pos.length / 3;
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      _v.copy(dir).multiplyScalar(760).addScaledVector(t, sx * size).addScaledVector(b, sy * size);
      pos.push(_v.x, _v.y, _v.z);
      uv.push(sx * 0.5 + 0.5, sy * 0.5 + 0.5);
    }
    c.set(palette[(rng() * palette.length) | 0]).multiplyScalar(0.1 + rng() * 0.2);
    for (let k = 0; k < 4; k++) col.push(c.r, c.g, c.b);
    idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  const mesh = new THREE.Mesh(
    g,
    new THREE.MeshBasicMaterial({
      map: tex, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending,
      depthWrite: false, fog: false, side: THREE.DoubleSide,
    }),
  );
  mesh.frustumCulled = false;
  return mesh;
}

function buildMoon() {
  const tex = canvasTex(256, 256, (g, w) => {
    const c = w / 2;
    const halo = g.createRadialGradient(c, c, w * 0.2, c, c, c);
    halo.addColorStop(0, 'rgba(190,215,255,0.55)');
    halo.addColorStop(1, 'rgba(190,215,255,0)');
    g.fillStyle = halo;
    g.fillRect(0, 0, w, w);
    g.fillStyle = '#fff6dc';
    g.beginPath();
    g.arc(c, c, w * 0.23, 0, TAU);
    g.fill();
    g.fillStyle = 'rgba(214,200,170,0.55)';
    for (const [x, y, r] of [[0.44, 0.42, 0.05], [0.58, 0.55, 0.07], [0.47, 0.6, 0.03], [0.6, 0.4, 0.028]]) {
      g.beginPath();
      g.arc(w * x, w * y, w * r, 0, TAU);
      g.fill();
    }
  });
  const moon = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, color: new THREE.Color(1.5, 1.5, 1.5), depthWrite: false, fog: false, transparent: true }),
  );
  moon.position.set(-0.42, 0.66, -0.62).normalize().multiplyScalar(740);
  moon.scale.setScalar(170);
  return moon;
}

function buildAtmosphere(u) {
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vN, vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uAtmo;
      varying vec3 vN, vV;
      void main() {
        float f = clamp(-dot(normalize(vN), normalize(vV)) * 2.1, 0.0, 1.0);
        gl_FragColor = vec4(uAtmo * pow(f, 2.4), 1.0);
      }`,
  });
  return new THREE.Mesh(new THREE.SphereGeometry(R + 2.6, 48, 32), mat);
}

// ---------------------------------------------------------------------------
// Snow: flakes drift inward toward the planet from every direction.
// ---------------------------------------------------------------------------
function buildSnow(u, rng, count) {
  const dir = new Float32Array(count * 3);
  const dat = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    randomUnit(rng, _v);
    dir.set([_v.x, _v.y, _v.z], i * 3);
    dat.set([rng(), rng(), rng(), rng()], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(dir, 3));
  g.setAttribute('aDat', new THREE.BufferAttribute(dat, 4));
  const mat = new THREE.ShaderMaterial({
    uniforms: u,
    transparent: true,
    depthWrite: false,
    fog: false,
    vertexShader: /* glsl */ `
      attribute vec4 aDat;
      uniform float uFall, uSwirl, uTime, uRmin, uRmax, uPxH;
      varying float vA;
      vec3 rot(vec3 v, vec3 k, float a) {
        float c = cos(a), s = sin(a);
        return v * c + cross(k, v) * s + k * dot(k, v) * (1.0 - c);
      }
      void main() {
        float t = fract(aDat.x + uFall * (0.6 + 0.8 * aDat.y));
        float r = mix(uRmax, uRmin, t);
        vec3 axis = normalize(vec3(aDat.z - 0.5, 0.4, aDat.w - 0.5));
        float ang = uTime * 0.045 * (aDat.w - 0.35) + sin(uTime * 0.6 + aDat.x * 40.0) * 0.015 + uSwirl * (0.5 + aDat.y);
        vec3 p = rot(position, axis, ang) * r;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        float size = 0.07 + aDat.z * 0.13;
        gl_PointSize = clamp(size * uPxH / -mv.z, 1.0, 64.0);
        vA = smoothstep(0.0, 0.06, t) * smoothstep(1.0, 0.93, t) * smoothstep(1.2, 5.0, -mv.z) * (0.55 + 0.45 * aDat.w);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        float a = smoothstep(1.0, 0.25, d) * vA;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vec3(0.94, 0.97, 1.0), a);
      }`,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  return pts;
}

// ---------------------------------------------------------------------------
// The planet itself, with glitter that twinkles as the view moves.
// ---------------------------------------------------------------------------
function buildPlanet(surfaceR, u) {
  let geo = new THREE.IcosahedronGeometry(1, 40);
  geo.deleteAttribute('uv');
  geo.deleteAttribute('normal');
  geo = mergeVertices(geo, 1e-5);
  const pos = geo.attributes.position;
  const col = new Float32Array(pos.count * 3);
  const lo = new THREE.Color(0xa9c0f2);
  const hi = new THREE.Color(0xffffff);
  const c = new THREE.Color();
  const n = V();
  for (let i = 0; i < pos.count; i++) {
    n.fromBufferAttribute(pos, i).normalize();
    const r = surfaceR(n);
    pos.setXYZ(i, n.x * r, n.y * r, n.z * r);
    const grain = Math.sin(n.x * 91.7 + n.y * 47.3) * Math.sin(n.z * 71.1 + n.x * 13.7) * 0.04;
    c.copy(lo).lerp(hi, clamp(smoothstep(-0.5, 0.42, r - R) + grain));
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = u.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSnowPos;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSnowPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vSnowPos;
        uniform float uTime;
        float snowHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        {
          vec3 cell = floor(vSnowPos * 10.0);
          float h = snowHash(cell);
          vec3 vd = normalize(cameraPosition - vSnowPos);
          float tw = pow(max(0.0, sin(h * 60.0 + dot(vd, vec3(9.0, 13.0, 7.0)) * 5.0 + uTime * 1.3)), 22.0);
          totalEmissiveRadiance += vec3(0.75, 0.88, 1.0) * step(0.9, h) * tw * 1.9;
        }`,
      );
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  return mesh;
}

// ---------------------------------------------------------------------------
// Props
// ---------------------------------------------------------------------------
function treeGeometry() {
  const green = new THREE.Color(0x1c7c5e);
  const tier = (rad, h, y) =>
    part(
      new THREE.ConeGeometry(rad, h, 9, 3),
      (c, x, yy) => c.copy(green).lerp(WHITE, smoothstep(0.2, 0.72, (yy + h / 2) / h)),
      { p: [0, y, 0] },
    );
  return merge([
    part(new THREE.CylinderGeometry(0.11, 0.15, 0.5, 6), 0x5b3d2e, { p: [0, 0.25, 0] }),
    tier(0.98, 1.25, 1.02),
    tier(0.78, 1.1, 1.68),
    tier(0.54, 1.0, 2.3),
  ]);
}

function candyCaneGeometry() {
  const curve = new THREE.CatmullRomCurve3([
    V().set(0, 0, 0), V().set(0, 0.7, 0), V().set(0, 1.25, 0), V().set(0.1, 1.52, 0),
    V().set(0.32, 1.64, 0), V().set(0.54, 1.52, 0), V().set(0.6, 1.28, 0),
  ]);
  const red = new THREE.Color(0xe8324a);
  return paint(new THREE.TubeGeometry(curve, 26, 0.095, 7, false), (c, x, y, z) => {
    const s = y * 4.2 + Math.atan2(z, x - (y > 1.25 ? 0.3 : 0)) * 0.7;
    c.copy(Math.floor(s) % 2 === 0 ? red : WHITE);
  });
}

function giftGeometry(size, hex, ribbonHex) {
  return merge([
    part(new THREE.BoxGeometry(size, size * 0.8, size), hex, { p: [0, size * 0.4, 0] }),
    part(new THREE.BoxGeometry(size * 1.03, size * 0.82, size * 0.2), ribbonHex, { p: [0, size * 0.4, 0] }),
    part(new THREE.BoxGeometry(size * 0.2, size * 0.82, size * 1.03), ribbonHex, { p: [0, size * 0.4, 0] }),
    part(new THREE.SphereGeometry(size * 0.16, 8, 6), ribbonHex, { p: [0, size * 0.86, 0], s: [1.6, 0.7, 1] }),
  ]);
}

function buildSnowman(scarfHex) {
  const g = new THREE.Group();
  const body = new THREE.Group();
  g.add(body);
  const snowMat = new THREE.MeshLambertMaterial({ vertexColors: true });
  const geo = merge([
    part(new THREE.SphereGeometry(0.62, 16, 12), 0xf2f6ff, { p: [0, 0.5, 0], s: [1, 0.9, 1] }),
    part(new THREE.SphereGeometry(0.46, 16, 12), 0xf6f9ff, { p: [0, 1.25, 0] }),
    part(new THREE.TorusGeometry(0.33, 0.1, 8, 16), scarfHex, { p: [0, 1.62, 0], r: [Math.PI / 2, 0, 0] }),
    part(new THREE.BoxGeometry(0.16, 0.42, 0.07), scarfHex, { p: [0.2, 1.42, 0.36], r: [0.2, 0, -0.2] }),
    part(new THREE.CylinderGeometry(0.02, 0.03, 0.75, 5), 0x5b3d2e, { p: [0.72, 1.4, 0], r: [0, 0, -1.0] }),
    part(new THREE.CylinderGeometry(0.02, 0.03, 0.75, 5), 0x5b3d2e, { p: [-0.72, 1.4, 0], r: [0, 0, 1.0] }),
    ...[0.95, 1.2, 1.42].map((y) => part(new THREE.SphereGeometry(0.05, 6, 5), 0x20222e, { p: [0, y, 0.44 - (1.42 - y) * -0.02] })),
  ]);
  const base = new THREE.Mesh(geo, snowMat);
  base.castShadow = true;
  body.add(base);
  const head = new THREE.Group();
  head.position.y = 1.95;
  const headGeo = merge([
    part(new THREE.SphereGeometry(0.34, 16, 12), 0xfafcff, {}),
    part(new THREE.ConeGeometry(0.07, 0.36, 6), 0xff8a2a, { p: [0, -0.02, 0.48], r: [Math.PI / 2, 0, 0] }),
    part(new THREE.SphereGeometry(0.05, 6, 5), 0x20222e, { p: [0.13, 0.1, 0.3] }),
    part(new THREE.SphereGeometry(0.05, 6, 5), 0x20222e, { p: [-0.13, 0.1, 0.3] }),
    ...[-2, -1, 0, 1, 2].map((i) =>
      part(new THREE.SphereGeometry(0.028, 5, 4), 0x20222e, { p: [i * 0.065, -0.14 + Math.abs(i) * 0.025, 0.31] }),
    ),
  ]);
  const headMesh = new THREE.Mesh(headGeo, snowMat);
  headMesh.castShadow = true;
  head.add(headMesh);
  const hat = new THREE.Mesh(
    merge([
      part(new THREE.CylinderGeometry(0.36, 0.36, 0.05, 14), 0x22242f, { p: [0, 0.27, 0] }),
      part(new THREE.CylinderGeometry(0.23, 0.25, 0.36, 14), 0x22242f, { p: [0, 0.46, 0] }),
      part(new THREE.CylinderGeometry(0.255, 0.255, 0.08, 14), scarfHex, { p: [0, 0.33, 0] }),
    ]),
    snowMat,
  );
  hat.castShadow = true;
  head.add(hat);
  body.add(head);
  return { group: g, body, head, hat, hop: new Spring(0, 220, 9), hatHop: new Spring(0, 120, 6), cool: 0 };
}

// ---------------------------------------------------------------------------
// The glass, base and table the globe sits on. Only seen from the title screen.
// ---------------------------------------------------------------------------
function buildExterior() {
  const group = new THREE.Group();
  const GR = 25;
  const glassMat = new THREE.ShaderMaterial({
    uniforms: { uOpacity: { value: 1 } },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
    vertexShader: /* glsl */ `
      varying vec3 vN, vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uOpacity;
      varying vec3 vN, vV;
      float box(vec2 p, vec2 c, vec2 hs, float soft) {
        vec2 d = abs(p - c) - hs;
        return 1.0 - smoothstep(0.0, soft, max(d.x, d.y));
      }
      void main() {
        vec3 n = normalize(vN);
        float f = 1.0 - max(dot(n, normalize(vV)), 0.0);
        float rim = pow(f, 3.2);
        float hl = box(n.xy, vec2(-0.5, 0.42), vec2(0.1, 0.2), 0.05) * 0.4
                 + box(n.xy, vec2(-0.3, 0.46), vec2(0.035, 0.18), 0.04) * 0.28
                 + box(n.xy, vec2(0.56, -0.4), vec2(0.05, 0.14), 0.06) * 0.16;
        vec3 col = vec3(0.72, 0.88, 1.0) * (rim * 1.0 + hl) + vec3(0.2, 0.32, 0.7) * pow(f, 1.4) * 0.22;
        gl_FragColor = vec4(col * uOpacity, 1.0);
      }`,
  });
  const glass = new THREE.Mesh(new THREE.SphereGeometry(GR, 64, 40), glassMat);
  glass.renderOrder = 50;
  group.add(glass);

  const wood = new THREE.Color(0x5a3320);
  const woodDark = new THREE.Color(0x2c160d);
  const baseGeo = merge([
    part(new THREE.CylinderGeometry(19.6, 22.5, 8, 56, 4), (c, x, y) => c.copy(woodDark).lerp(wood, smoothstep(-4, 4, y)), { p: [0, -22, 0] }),
    part(new THREE.CylinderGeometry(19.0, 19.6, 0.8, 56), 0x7a4a2c, { p: [0, -17.7, 0] }),
    part(new THREE.TorusGeometry(19.7, 0.45, 10, 72), 0xe9b84a, { p: [0, -18.1, 0], r: [Math.PI / 2, 0, 0] }),
    part(new THREE.TorusGeometry(22.4, 0.55, 10, 72), 0xe9b84a, { p: [0, -25.6, 0], r: [Math.PI / 2, 0, 0] }),
  ]);
  const base = new THREE.Mesh(baseGeo, new THREE.MeshLambertMaterial({ vertexColors: true }));
  group.add(base);

  const plaqueTex = canvasTex(512, 128, (g, w, h) => {
    const grd = g.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, '#f6d77a');
    grd.addColorStop(0.5, '#e2ab3c');
    grd.addColorStop(1, '#b97f22');
    g.fillStyle = grd;
    g.beginPath();
    g.roundRect(4, 4, w - 8, h - 8, 26);
    g.fill();
    g.strokeStyle = 'rgba(90,50,10,0.55)';
    g.lineWidth = 4;
    g.beginPath();
    g.roundRect(14, 14, w - 28, h - 28, 18);
    g.stroke();
    g.fillStyle = '#5a3210';
    g.font = '400 54px "Titan One", "Arial Black", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('MERRY & FRIGHT', w / 2, h / 2 + 4);
  });
  const plaque = new THREE.Mesh(
    new THREE.CylinderGeometry(21.25, 21.25, 3.1, 24, 1, true, -0.31, 0.62),
    new THREE.MeshBasicMaterial({ map: plaqueTex, transparent: true }),
  );
  plaque.position.y = -22;
  group.add(plaque);

  const tableTex = canvasTex(256, 256, (g, w) => {
    const grd = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    grd.addColorStop(0, 'rgba(120,78,52,1)');
    grd.addColorStop(0.32, 'rgba(70,40,30,0.95)');
    grd.addColorStop(0.7, 'rgba(26,16,30,0.6)');
    grd.addColorStop(1, 'rgba(10,8,24,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, w, w);
  });
  const table = new THREE.Mesh(
    new THREE.CircleGeometry(150, 48),
    new THREE.MeshBasicMaterial({ map: tableTex, transparent: true, depthWrite: false, fog: false }),
  );
  table.rotation.x = -Math.PI / 2;
  table.position.y = -26.05;
  table.renderOrder = -5;
  group.add(table);
  const pool = new THREE.Mesh(
    new THREE.CircleGeometry(60, 40),
    new THREE.MeshBasicMaterial({
      map: radialTex(128, [[0, 'rgba(150,200,255,0.5)'], [0.5, 'rgba(120,150,255,0.16)'], [1, 'rgba(120,150,255,0)']]),
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    }),
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = -26;
  pool.renderOrder = -4;
  group.add(pool);

  return { group, glass, glassMat, base, plaque, table, pool, radius: GR };
}

// ---------------------------------------------------------------------------
// World
// ---------------------------------------------------------------------------
export function createWorld({ scene, snowCount = 7000 }) {
  const rng = mulberry32(20261224);
  const root = new THREE.Group();
  scene.add(root);

  const pole = V().set(0, 1, 0);
  const pondN = latLon(POND_SITE.lat, POND_SITE.lon);
  const houseN = HOUSE_SITES.map((s) => latLon(s.lat, s.lon));
  const flats = [
    { n: pole, r0: 5.2, r1: 7.6 },
    { n: pondN, r0: 4.1, r1: 5.8 },
    ...houseN.map((n) => ({ n, r0: 2.7, r1: 4.5 })),
  ];
  const surfaceR = makeSurface(flats);

  const u = {
    uTime: { value: 0 },
    uPx: { value: 1 },
    uPxH: { value: 800 },
    uUp: { value: V().set(0, 1, 0) },
    uZen: { value: new THREE.Color() },
    uHor: { value: new THREE.Color() },
    uGlow: { value: new THREE.Color() },
    uAtmo: { value: new THREE.Color() },
    uAurora: { value: 1 },
    uFall: { value: 0 },
    uSwirl: { value: 0 },
    uRmin: { value: R + 0.3 },
    uRmax: { value: 24 },
  };

  // --- sky ------------------------------------------------------------------
  root.add(buildSky(u));
  root.add(buildStars(u, rng));
  root.add(buildBokeh(rng));
  root.add(buildMoon());
  root.add(buildAtmosphere(u));
  const snow = buildSnow(u, rng, snowCount);
  root.add(snow);

  // --- lights ---------------------------------------------------------------
  const hemi = new THREE.HemisphereLight(0x7f9bff, 0x2a3270, 0.95);
  root.add(hemi);
  const key = new THREE.DirectionalLight(0xbfd0ff, 1.2);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  const sc = key.shadow.camera;
  sc.left = sc.bottom = -24;
  sc.right = sc.top = 24;
  sc.near = 5;
  sc.far = 100;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.05;
  root.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x6fd6ff, 0.6);
  root.add(rim, rim.target);

  // --- planet ---------------------------------------------------------------
  const planet = buildPlanet(surfaceR, u);
  root.add(planet);

  const place = (n, yaw = 0, scale = 1, lift = 0) => {
    quatUpFacing(n, tangentAtYaw(n, yaw, _v2), _q);
    _v.copy(n).multiplyScalar(surfaceR(n) + lift);
    return _m.compose(_v, _q, _s.setScalar(scale)).clone();
  };

  const solids = []; // painted geometry baked into world space, drawn as one mesh
  const glows = []; // unlit emissive bits
  const decals = []; // soft light pools on the snow
  const bake = (list, geo, matrix) => list.push(geo.applyMatrix4(matrix));

  const bulbs = new BulbField(900);
  root.add(bulbs.mesh);

  const glowTex = radialTex(128, [[0, 'rgba(255,255,255,1)'], [0.35, 'rgba(255,255,255,0.45)'], [1, 'rgba(255,255,255,0)']]);
  const addDecal = (n, radius, hex, strength) => {
    const g = conformDisc(surfaceR, n, radius, 4, 18, 0.09).toNonIndexed();
    const c = new THREE.Color(hex).multiplyScalar(strength);
    const arr = new Float32Array(g.attributes.position.count * 3);
    for (let i = 0; i < arr.length; i += 3) arr.set([c.r, c.g, c.b], i);
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    g.deleteAttribute('normal');
    decals.push(g);
  };

  // --- houses ---------------------------------------------------------------
  const kit = { surfaceR, bulbs, glowTex, root };
  const houses = HOUSE_SITES.map((s, i) => new House(kit, i, houseN[i], s.yaw, s.color));

  // --- pond -----------------------------------------------------------------
  {
    const iceGeo = conformDisc(surfaceR, pondN, 3.7, 5, 36, 0.05);
    const ice = new THREE.Mesh(
      iceGeo,
      new THREE.MeshStandardMaterial({ color: 0x86c8ff, roughness: 0.12, metalness: 0.1, emissive: 0x0a2a55, emissiveIntensity: 0.6 }),
    );
    ice.receiveShadow = true;
    root.add(ice);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * TAU;
      const n = V().copy(pondN);
      const t = tangentAtYaw(pondN, a, V());
      n.multiplyScalar(Math.cos(3.75 / R)).addScaledVector(t, Math.sin(3.75 / R)).normalize();
      const sc2 = 0.5 + rng() * 0.45;
      bake(solids, part(new THREE.SphereGeometry(1, 10, 8), 0xf4f8ff, { s: [1.1 * sc2, 0.5 * sc2, 0.9 * sc2] }), place(n, a, 1, -0.02));
    }
  }

  // --- the big tree at the pole --------------------------------------------
  const bigTree = { rings: [], lit: 0, star: null, starGlow: null, starK: 0, burst: 0 };
  {
    const green = new THREE.Color(0x156b52);
    const M = place(pole, 0, 1, 0);
    const tiers = [[3.0, 2.7, 0.9], [2.5, 2.5, 2.15], [2.0, 2.3, 3.4], [1.5, 2.1, 4.65], [1.0, 2.0, 5.9]];
    const parts = [part(new THREE.CylinderGeometry(0.4, 0.55, 1.3, 8), 0x5b3d2e, { p: [0, 0.6, 0] })];
    for (const [rad, h, yb] of tiers) {
      parts.push(
        part(
          new THREE.ConeGeometry(rad, h, 14, 3),
          (c, x, y) => c.copy(green).lerp(WHITE, smoothstep(0.3, 0.8, (y + h / 2) / h) * 0.85),
          { p: [0, yb + h / 2, 0] },
        ),
      );
    }
    const envelope = (y) => 3.1 * (1 - (y - 0.9) / 7.1) + 0.1;
    const orn = [0xf0364f, 0xffbe2e, 0x3d8bff, 0xf6f9ff, 0xff7ad1];
    for (let i = 0; i < 26; i++) {
      const y = 1.5 + rng() * 5.2;
      const a = rng() * TAU;
      const rr = envelope(y) * 0.9;
      parts.push(part(new THREE.SphereGeometry(0.17, 10, 8), orn[i % orn.length], { p: [Math.cos(a) * rr, y, Math.sin(a) * rr] }));
    }
    bake(solids, merge(parts), M);

    const bulbCols = [...COLORS.map((c) => new THREE.Color(c.hex)), new THREE.Color(0xfff0c2)];
    for (let k = 0; k < 8; k++) {
      const ring = [];
      for (let j = 0; j < 14; j++) {
        const f = k + j / 14;
        const y = 1.25 + f * (5.9 / 8);
        const a = (j / 14) * TAU + k * 0.9;
        const rr = envelope(y);
        _v.set(Math.cos(a) * rr, y, Math.sin(a) * rr).applyMatrix4(M);
        ring.push({ i: bulbs.add(_v, 1.25), c: bulbCols[(j + k) % bulbCols.length], ph: rng() * TAU });
      }
      bigTree.rings.push(ring);
    }
    const shape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * TAU + Math.PI / 2;
      const rr = i % 2 === 0 ? 0.62 : 0.26;
      shape[i === 0 ? 'moveTo' : 'lineTo'](Math.cos(a) * rr, Math.sin(a) * rr);
    }
    shape.closePath();
    const sg = new THREE.ExtrudeGeometry(shape, { depth: 0.14, bevelEnabled: false });
    sg.translate(0, 0, -0.07);
    const sg2 = sg.clone().rotateY(Math.PI / 2);
    const starMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.78, 0.25) });
    const star = new THREE.Mesh(merge([paint(sg, 0xffffff), paint(sg2, 0xffffff)]), starMat);
    star.position.copy(pole).multiplyScalar(surfaceR(pole) + 8.35);
    root.add(star);
    const starGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(1, 0.8, 0.35), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0, fog: false }),
    );
    starGlow.scale.setScalar(6);
    starGlow.position.copy(star.position);
    root.add(starGlow);
    bigTree.star = star;
    bigTree.starMat = starMat;
    bigTree.starGlow = starGlow;
    addDecal(pole, 6.5, 0xffc874, 0.42);

    // presents under the tree and a ring of candy canes
    const giftCols = [[0xf0364f, 0xffffff], [0x2fc46e, 0xffd24a], [0x3d8bff, 0xffffff], [0xffbe2e, 0xf0364f], [0xb06bff, 0xffffff]];
    for (let i = 0; i < 9; i++) {
      const a = rng() * TAU;
      const d = 2.3 + rng() * 1.3;
      const n = V().copy(pole).multiplyScalar(Math.cos(d / R)).addScaledVector(tangentAtYaw(pole, a, _v2), Math.sin(d / R)).normalize();
      const [c1, c2] = giftCols[i % giftCols.length];
      bake(solids, giftGeometry(0.5 + rng() * 0.45, c1, c2), place(n, rng() * TAU));
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + 0.2;
      const n = V().copy(pole).multiplyScalar(Math.cos(5.4 / R)).addScaledVector(tangentAtYaw(pole, a, _v2), Math.sin(5.4 / R)).normalize();
      bake(solids, candyCaneGeometry(), place(n, a + Math.PI / 2, 1.25, -0.05));
    }
  }

  // --- lampposts and candy canes by every house ----------------------------
  const lampSpots = [];
  const lampGeo = () =>
    merge([
      part(new THREE.CylinderGeometry(0.05, 0.075, 2.3, 6), 0x252b3d, { p: [0, 1.15, 0] }),
      part(new THREE.CylinderGeometry(0.15, 0.2, 0.16, 8), 0x252b3d, { p: [0, 0.08, 0] }),
      part(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 6), 0x252b3d, { p: [0, 2.3, 0] }),
      part(new THREE.ConeGeometry(0.26, 0.2, 6), 0x252b3d, { p: [0, 2.78, 0] }),
      part(new THREE.SphereGeometry(0.2, 8, 6), 0xf6f9ff, { p: [0, 2.86, 0], s: [1, 0.5, 1] }),
    ]);
  const lampGlow = () => part(new THREE.CylinderGeometry(0.15, 0.15, 0.36, 6), 0xffffff, { p: [0, 2.5, 0] });
  const offset = (n, yaw, dist, out = V()) =>
    out.copy(n).multiplyScalar(Math.cos(dist / R)).addScaledVector(tangentAtYaw(n, yaw, _v2), Math.sin(dist / R)).normalize();
  houses.forEach((h, i) => {
    const ln = offset(h.n, HOUSE_SITES[i].yaw + 0.85, 3.1);
    lampSpots.push(ln);
    for (const side of [-1, 1]) {
      const cn = offset(h.n, HOUSE_SITES[i].yaw + side * 0.42, 2.25);
      bake(solids, candyCaneGeometry(), place(cn, HOUSE_SITES[i].yaw + (side > 0 ? 0 : Math.PI), 0.72, -0.04));
    }
  });
  for (let i = 0; i < 4; i++) lampSpots.push(offset(pole, (i / 4) * TAU + 0.6, 6.6));
  for (const ln of lampSpots) {
    const M = place(ln, rng() * TAU);
    bake(solids, lampGeo(), M);
    bake(glows, lampGlow(), M);
    addDecal(ln, 2.9, 0xffb85c, 0.5);
  }

  // --- trees ----------------------------------------------------------------
  const treeItems = [];
  const tooClose = (n, pad) => {
    if (arc(n, pole) * R < 6.2 + pad) return true;
    if (arc(n, pondN) * R < 4.6 + pad) return true;
    for (const hn of houseN) if (arc(n, hn) * R < 3.3 + pad) return true;
    for (const ln of lampSpots) if (arc(n, ln) * R < 0.9 + pad) return true;
    return false;
  };
  {
    const n = V();
    let guard = 0;
    while (treeItems.length < 76 && guard++ < 6000) {
      randomUnit(rng, n);
      // clump trees into little woods with clearings between them
      const wood = Math.sin(n.x * 3.1 + 1.0) * Math.sin(n.y * 2.7 + n.z * 2.2) + 0.25 * Math.sin(n.z * 6.0);
      if (wood < 0.05 && rng() < 0.9) continue;
      if (tooClose(n, 0)) continue;
      if (treeItems.some((t) => arc(n, t.n) * R < 1.45)) continue;
      treeItems.push({ n: n.clone(), scale: 0.62 + rng() * 0.6, yaw: rng() * TAU, w: 0, t: 0, cool: 0, axis: 0 });
    }
  }
  const treeMesh = new THREE.InstancedMesh(treeGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true }), treeItems.length);
  treeMesh.castShadow = true;
  treeMesh.frustumCulled = false;
  const tint = new THREE.Color();
  treeItems.forEach((t, i) => {
    t.pos = V().copy(t.n).multiplyScalar(surfaceR(t.n) - 0.05);
    t.quat = quatUpFacing(t.n, tangentAtYaw(t.n, t.yaw, _v2), new THREE.Quaternion());
    _m.compose(t.pos, t.quat, _s.setScalar(t.scale));
    treeMesh.setMatrixAt(i, _m);
    const k = 0.82 + rng() * 0.3;
    treeMesh.setColorAt(i, tint.setRGB(k, k * (0.96 + rng() * 0.08), k));
  });
  root.add(treeMesh);

  // --- rocks ----------------------------------------------------------------
  {
    const n = V();
    let made = 0;
    let guard = 0;
    while (made < 22 && guard++ < 2000) {
      randomUnit(rng, n);
      if (tooClose(n, 0.3)) continue;
      const g = new THREE.IcosahedronGeometry(0.55, 0);
      g.scale(0.8 + rng() * 0.8, 0.5 + rng() * 0.45, 0.8 + rng() * 0.7);
      g.computeVertexNormals();
      const rock = paint(g, (c, x, y, z, nx, ny) => c.set(ny > 0.3 ? 0xf2f6ff : 0x6c7896));
      bake(solids, rock, place(n, rng() * TAU, 0.7 + rng() * 0.8, -0.08));
      made++;
    }
  }

  // --- snowmen --------------------------------------------------------------
  const scarves = [0xf0364f, 0x2fc46e, 0x3d8bff, 0xffbe2e, 0xb06bff];
  const snowmen = SNOWMAN_SITES.map((s, i) => {
    const n = latLon(s.lat, s.lon);
    const sm = buildSnowman(scarves[i % scarves.length]);
    sm.n = n;
    sm.group.position.copy(n).multiplyScalar(surfaceR(n) - 0.05);
    quatUpFacing(n, tangentAtYaw(n, rng() * TAU, _v2), sm.group.quaternion);
    root.add(sm.group);
    return sm;
  });

  // --- bake static meshes ---------------------------------------------------
  const solidMesh = new THREE.Mesh(merge(solids), new THREE.MeshLambertMaterial({ vertexColors: true }));
  solidMesh.castShadow = true;
  solidMesh.receiveShadow = true;
  root.add(solidMesh);
  const glowMesh = new THREE.Mesh(merge(glows), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.7, 0.75) }));
  root.add(glowMesh);
  const decalGeo = merge(decals);
  const decalMesh = new THREE.Mesh(
    decalGeo,
    new THREE.MeshBasicMaterial({ map: glowTex, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }),
  );
  decalMesh.renderOrder = 2;
  root.add(decalMesh);

  // --- outside of the globe -------------------------------------------------
  const exterior = buildExterior();
  root.add(exterior.group);

  // --- palettes ---------------------------------------------------------------
  const NIGHT = {
    zen: new THREE.Color(0x05082a), hor: new THREE.Color(0x1b2a78), glow: new THREE.Color(0x2c4fc8).multiplyScalar(0.55),
    atmo: new THREE.Color(0x4f86ff).multiplyScalar(0.85), fog: new THREE.Color(0x162466),
    hemiSky: new THREE.Color(0x7f9bff), hemiGround: new THREE.Color(0x2a3270), key: new THREE.Color(0xbfd0ff),
  };
  const DAWN = {
    zen: new THREE.Color(0x2a3f9c), hor: new THREE.Color(0xff8f6e), glow: new THREE.Color(0xffc48a).multiplyScalar(0.7),
    atmo: new THREE.Color(0xffa07a).multiplyScalar(0.9), fog: new THREE.Color(0xb86f8a),
    hemiSky: new THREE.Color(0xffd0c0), hemiGround: new THREE.Color(0x6a5a9a), key: new THREE.Color(0xffe2c4),
  };
  const fog = new THREE.Fog(NIGHT.fog.getHex(), 400, 900);
  scene.fog = fog;

  const world = {
    root, surfaceR, houses, bulbs, treeItems, snowmen, bigTree, exterior, pole, pondN, houseN, lampSpots,
    uniforms: u, hemi, key, rim, fog, snow,
    dawn: 0,
    storm: 0,
    stormTarget: 0,
    time: 0,

    setDawn(p) {
      this.dawn = p;
      const k = smoothstep(0, 1, p);
      u.uZen.value.copy(NIGHT.zen).lerp(DAWN.zen, k);
      u.uHor.value.copy(NIGHT.hor).lerp(DAWN.hor, k);
      u.uGlow.value.copy(NIGHT.glow).lerp(DAWN.glow, k);
      u.uAtmo.value.copy(NIGHT.atmo).lerp(DAWN.atmo, k);
      fog.color.copy(NIGHT.fog).lerp(DAWN.fog, k);
      hemi.color.copy(NIGHT.hemiSky).lerp(DAWN.hemiSky, k);
      hemi.groundColor.copy(NIGHT.hemiGround).lerp(DAWN.hemiGround, k);
      key.color.copy(NIGHT.key).lerp(DAWN.key, k);
      u.uAurora.value = 1 - k * 0.85;
    },

    /** inside: 0 = seen from outside the glass (title), 1 = down on the planet. */
    setInside(k) {
      exterior.group.visible = k < 0.999;
      exterior.glassMat.uniforms.uOpacity.value = 1 - smoothstep(0.15, 0.6, k);
      u.uRmax.value = lerp(24, 34, k);
      const dense = this.storm * 0.45;
      fog.near = lerp(400, 26 - dense * 14, k);
      fog.far = lerp(900, 64 - dense * 26, k);
      this.inside = k;
    },

    /** Lighting follows the view so shadows always fall the same way on screen. */
    aimLights(camera, focus, up0) {
      hemi.position.copy(up0);
      const e = camera.matrixWorld.elements;
      const right = _v.set(e[0], e[1], e[2]);
      const up = _v2.set(e[4], e[5], e[6]);
      const back = _s.set(e[8], e[9], e[10]);
      key.position.copy(focus).addScaledVector(up, 18).addScaledVector(back, 34).addScaledVector(right, -20);
      key.target.position.copy(focus);
      key.target.updateMatrixWorld();
      rim.position.copy(focus).addScaledVector(up, 14).addScaledVector(back, -30).addScaledVector(right, 16);
      rim.target.position.copy(focus);
      rim.target.updateMatrixWorld();
    },

    /** Shake trees and startle snowmen near a point. */
    wobbleNear(n, radius, strength = 1) {
      for (const t of treeItems) {
        const d = arc(n, t.n) * R;
        if (d < radius) {
          t.w = Math.max(t.w, strength * (1 - (d / radius) * 0.6));
          t.t = 0;
          t.axis = Math.random() * TAU;
        }
      }
      for (const s of snowmen) {
        if (arc(n, s.n) * R < radius) {
          s.hop.kick(7 * strength);
          s.hatHop.kick(9 * strength);
        }
      }
    },

    /** Finds a clear patch of snow. Returns a new unit vector. */
    freeSpot({ near = null, minArc = 0, maxArc = Math.PI, clear = 1.0, avoid = [], avoidDist = 1.6, tries = 60 } = {}) {
      const n = V();
      for (let i = 0; i < tries; i++) {
        if (near) {
          const a = lerp(minArc, maxArc, Math.sqrt(Math.random()));
          const t = tangentAtYaw(near, Math.random() * TAU, _v2);
          n.copy(near).multiplyScalar(Math.cos(a)).addScaledVector(t, Math.sin(a)).normalize();
        } else randomUnit(Math.random, n);
        if (arc(n, pole) * R < 4.2) continue;
        let bad = false;
        for (const hn of houseN) if (arc(n, hn) * R < 2.9) { bad = true; break; }
        if (bad) continue;
        for (const t of treeItems) if (arc(n, t.n) * R < clear) { bad = true; break; }
        if (bad) continue;
        for (const a of avoid) if (arc(n, a) * R < avoidDist) { bad = true; break; }
        if (bad) continue;
        return n;
      }
      return n;
    },

    setTreeProgress(k) {
      bigTree.lit = k;
    },
    setStar(on) {
      bigTree.starOn = on;
    },

    update(dt, focusN) {
      this.time += dt;
      const t = this.time;
      u.uTime.value = t;
      this.storm = lerp(this.storm, this.stormTarget, 1 - Math.exp(-2.5 * dt));
      u.uFall.value += dt * 0.05 * (1 + this.storm * 4);
      u.uSwirl.value += dt * this.storm * 1.4;

      // trees: wobble decays like a struck spring
      for (let i = 0; i < treeItems.length; i++) {
        const tr = treeItems[i];
        if (tr.cool > 0) tr.cool -= dt;
        if (tr.w <= 0.002) continue;
        tr.t += dt;
        tr.w *= Math.exp(-3.2 * dt);
        const a = Math.sin(tr.t * 17) * tr.w * 0.2;
        _q2.setFromAxisAngle(_v.set(Math.cos(tr.axis), 0, Math.sin(tr.axis)), a);
        _q.copy(tr.quat).multiply(_q2);
        const sy = 1 + Math.sin(tr.t * 21) * tr.w * 0.07;
        _m.compose(tr.pos, _q, _s.set(tr.scale / Math.sqrt(sy), tr.scale * sy, tr.scale / Math.sqrt(sy)));
        treeMesh.setMatrixAt(i, _m);
        treeMesh.instanceMatrix.needsUpdate = true;
        if (tr.w <= 0.002) {
          _m.compose(tr.pos, tr.quat, _s.setScalar(tr.scale));
          treeMesh.setMatrixAt(i, _m);
        }
      }
      // brushing through a tree gives it a little shake
      if (focusN) {
        for (const tr of treeItems) {
          if (tr.cool <= 0 && arc(focusN, tr.n) * R < 0.85 * tr.scale) {
            tr.w = Math.max(tr.w, 0.55);
            tr.t = 0;
            tr.axis = Math.random() * TAU;
            tr.cool = 0.9;
            this.onBrush && this.onBrush(tr);
          }
        }
      }
      for (const s of snowmen) {
        s.hop.update(dt);
        s.hatHop.update(dt);
        if (s.cool > 0) s.cool -= dt;
        const y = Math.max(0, s.hop.x);
        s.body.position.y = y;
        const sq = 1 - clamp(-s.hop.x, 0, 0.25);
        s.body.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
        s.hat.position.y = Math.max(0, s.hatHop.x) * 0.6;
        s.hat.rotation.z = Math.sin(t * 9) * Math.min(0.5, Math.abs(s.hatHop.v) * 0.03);
        s.head.rotation.y = Math.sin(t * 0.7 + s.n.x * 9) * 0.25;
      }

      // big tree lights
      const tw = bigTree.burst > 0 ? 6 : 1;
      if (bigTree.burst > 0) bigTree.burst -= dt;
      for (let k = 0; k < 8; k++) {
        const on = k < bigTree.lit;
        for (const b of bigTree.rings[k]) {
          const s = on ? 1.5 + 1.3 * Math.max(0, Math.sin(t * 2.6 * tw + b.ph)) : 0.05;
          bulbs.setRGB(b.i, b.c.r * s, b.c.g * s, b.c.b * s);
        }
      }
      bigTree.starK = lerp(bigTree.starK, bigTree.starOn ? 1 : 0, 1 - Math.exp(-3 * dt));
      const sk = bigTree.starK;
      bigTree.starMat.color.setRGB(1, 0.78, 0.25).multiplyScalar(0.35 + sk * (3.2 + Math.sin(t * 5) * 0.6));
      bigTree.starGlow.material.opacity = sk * (0.5 + 0.12 * Math.sin(t * 5));
      bigTree.starGlow.scale.setScalar(4 + sk * 1.6 + Math.sin(t * 5) * 0.3 * sk);
      bigTree.star.rotation.y = t * 0.6;

      for (const h of houses) h.update(dt, t);
      bulbs.flush();
    },
  };
  world.setDawn(0);
  world.setInside(0);
  world.conformDisc = (n, radius, rings, segs, lift, inner) => conformDisc(surfaceR, n, radius, rings, segs, lift, inner);
  world.glowTex = glowTex;
  return world;
}
