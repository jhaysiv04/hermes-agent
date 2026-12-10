// Particles, shockwave rings, the BOO bubble and fireworks.
import * as THREE from 'three';
import { TAU, rand, ease, anyTangent } from './util.js';

const MAX = 2200;
const _t = new THREE.Vector3();
const _b = new THREE.Vector3();
const _v = new THREE.Vector3();
const _z = new THREE.Vector3(0, 0, 1);

export const SHAPE = { glow: 0, spark: 1, puff: 2, bit: 3 };

export class Fx {
  constructor(world) {
    this.world = world;
    this.time = 0;
    this.cursor = 0;
    this.pos = new Float32Array(MAX * 3);
    this.col = new Float32Array(MAX * 4);
    this.dat = new Float32Array(MAX * 3);
    this.vel = new Float32Array(MAX * 3);
    this.life = new Float32Array(MAX);
    this.span = new Float32Array(MAX);
    this.par = new Float32Array(MAX * 5); // size0, size1, alpha, drag, gravity

    const g = new THREE.BufferGeometry();
    const attr = (arr, n) => new THREE.BufferAttribute(arr, n).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', attr(this.pos, 3));
    g.setAttribute('aCol', attr(this.col, 4));
    g.setAttribute('aDat', attr(this.dat, 3));
    this.points = new THREE.Points(
      g,
      new THREE.ShaderMaterial({
        uniforms: { uPxH: world.uniforms.uPxH },
        transparent: true,
        depthWrite: false,
        fog: false,
        // premultiplied output: alpha 0 adds light, alpha 1 covers what is behind
        blending: THREE.CustomBlending,
        blendEquation: THREE.AddEquation,
        blendSrc: THREE.OneFactor,
        blendDst: THREE.OneMinusSrcAlphaFactor,
        vertexShader: /* glsl */ `
          attribute vec4 aCol;
          attribute vec3 aDat;
          uniform float uPxH;
          varying vec4 vCol;
          varying vec2 vDat;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_PointSize = clamp(aDat.x * uPxH / max(0.1, -mv.z), 0.0, 220.0);
            vCol = aCol;
            vDat = aDat.yz;
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: /* glsl */ `
          varying vec4 vCol;
          varying vec2 vDat;
          void main() {
            vec2 p = gl_PointCoord * 2.0 - 1.0;
            float d = length(p);
            float a;
            if (vDat.x < 0.5) { a = smoothstep(1.0, 0.0, d); a *= a; }
            else if (vDat.x < 1.5) {
              float star = sqrt(abs(p.x)) + sqrt(abs(p.y));
              a = smoothstep(1.0, 0.55, star) + smoothstep(0.45, 0.0, d) * 0.6;
            }
            else if (vDat.x < 2.5) a = smoothstep(1.0, 0.55, d);
            else a = step(max(abs(p.x), abs(p.y)), 0.72);
            a = clamp(a, 0.0, 1.0) * vCol.a;
            if (a < 0.004) discard;
            gl_FragColor = vec4(vCol.rgb * a, a * (1.0 - vDat.y));
          }`,
      }),
    );
    this.points.frustumCulled = false;
    this.points.renderOrder = 20;
    world.root.add(this.points);

    // shockwave rings
    this.rings = [];
    const ringGeo = new THREE.RingGeometry(0.88, 1, 64);
    for (let i = 0; i < 10; i++) {
      const mesh = new THREE.Mesh(
        ringGeo,
        new THREE.MeshBasicMaterial({
          color: 0xffffff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending,
          depthWrite: false, side: THREE.DoubleSide, fog: false,
        }),
      );
      mesh.visible = false;
      mesh.renderOrder = 19;
      world.root.add(mesh);
      this.rings.push({ mesh, t: 1, life: 1, r0: 0, r1: 1, a: 1 });
    }

    // the see-through bubble a BOO pushes outward
    this.bubbles = [];
    const bubGeo = new THREE.SphereGeometry(1, 36, 18);
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.ShaderMaterial({
        uniforms: { uColor: { value: new THREE.Color(0.6, 0.95, 1) }, uOpacity: { value: 0 } },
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
          uniform vec3 uColor;
          uniform float uOpacity;
          varying vec3 vN, vV;
          void main() {
            float f = 1.0 - abs(dot(normalize(vN), normalize(vV)));
            gl_FragColor = vec4(uColor * (pow(f, 2.6) * 1.6 + 0.04) * uOpacity, 1.0);
          }`,
      });
      const mesh = new THREE.Mesh(bubGeo, mat);
      mesh.visible = false;
      mesh.renderOrder = 18;
      world.root.add(mesh);
      this.bubbles.push({ mesh, t: 1, life: 1, r: 1 });
    }

    // one spare light for big moments (always in the scene so shaders never recompile)
    this.flash = new THREE.PointLight(0xffffff, 0, 26, 2);
    world.root.add(this.flash);

    this.rockets = [];
    this.onBoom = null;
  }

  emit(px, py, pz, vx, vy, vz, life, size0, size1, r, g, b, alpha, shape = 0, add = 1, drag = 0, grav = 0) {
    const i = this.cursor;
    this.cursor = (i + 1) % MAX;
    const i3 = i * 3;
    this.pos[i3] = px;
    this.pos[i3 + 1] = py;
    this.pos[i3 + 2] = pz;
    this.vel[i3] = vx;
    this.vel[i3 + 1] = vy;
    this.vel[i3 + 2] = vz;
    this.life[i] = this.span[i] = life;
    const i4 = i * 4;
    this.col[i4] = r;
    this.col[i4 + 1] = g;
    this.col[i4 + 2] = b;
    this.col[i4 + 3] = 0;
    this.dat[i3] = size0;
    this.dat[i3 + 1] = shape;
    this.dat[i3 + 2] = add;
    const i5 = i * 5;
    this.par[i5] = size0;
    this.par[i5 + 1] = size1;
    this.par[i5 + 2] = alpha;
    this.par[i5 + 3] = drag;
    this.par[i5 + 4] = grav;
  }

  /** Snow kicked up from the ground. */
  puff(pos, n, count = 10, speed = 2.2, size = 0.5) {
    anyTangent(n, _t);
    _b.crossVectors(n, _t);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU;
      const s = speed * (0.35 + Math.random() * 0.8);
      const up = speed * (0.25 + Math.random() * 0.75);
      const c = Math.cos(a) * s;
      const d = Math.sin(a) * s;
      this.emit(
        pos.x, pos.y, pos.z,
        _t.x * c + _b.x * d + n.x * up, _t.y * c + _b.y * d + n.y * up, _t.z * c + _b.z * d + n.z * up,
        0.45 + Math.random() * 0.5, size * (0.45 + Math.random() * 0.5), size * 1.7,
        0.9, 0.95, 1, 0.7, SHAPE.puff, 0, 3.4, 5,
      );
    }
  }

  /** Twinkles flying out in every direction. `color` is a THREE.Color, `hdr` scales it up for bloom. */
  sparkle(pos, count, color, { speed = 3, life = 0.7, size = 0.3, grav = 2, hdr = 2.2, drag = 2, shape = SHAPE.spark, spread = 0 } = {}) {
    for (let i = 0; i < count; i++) {
      const u = Math.random() * 2 - 1;
      const a = Math.random() * TAU;
      const s = Math.sqrt(1 - u * u);
      const sp = speed * (0.3 + Math.random() * 0.9);
      this.emit(
        pos.x + rand(-spread, spread), pos.y + rand(-spread, spread), pos.z + rand(-spread, spread),
        s * Math.cos(a) * sp, u * sp, s * Math.sin(a) * sp,
        life * (0.6 + Math.random() * 0.7), size * (0.6 + Math.random() * 0.8), 0.02,
        color.r * hdr, color.g * hdr, color.b * hdr, 1, shape, 1, drag, grav,
      );
    }
  }

  /** Paper bits thrown up and fluttering down. */
  confetti(pos, n, count, colors, speed = 6) {
    anyTangent(n, _t);
    _b.crossVectors(n, _t);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * TAU;
      const s = speed * (0.15 + Math.random() * 0.5);
      const up = speed * (0.55 + Math.random() * 0.7);
      const c = Math.cos(a) * s;
      const d = Math.sin(a) * s;
      const col = colors[(Math.random() * colors.length) | 0];
      this.emit(
        pos.x, pos.y, pos.z,
        _t.x * c + _b.x * d + n.x * up, _t.y * c + _b.y * d + n.y * up, _t.z * c + _b.z * d + n.z * up,
        1.1 + Math.random() * 0.9, 0.13 + Math.random() * 0.1, 0.1,
        col.r * 1.25, col.g * 1.25, col.b * 1.25, 1, SHAPE.bit, 0, 1.5, 9,
      );
    }
  }

  /** A ring of motes racing outward along the ground. */
  shock(pos, n, count, color, speed = 9, hdr = 2) {
    anyTangent(n, _t);
    _b.crossVectors(n, _t);
    for (let i = 0; i < count; i++) {
      const a = (i / count) * TAU + Math.random() * 0.2;
      const s = speed * (0.85 + Math.random() * 0.3);
      const c = Math.cos(a) * s;
      const d = Math.sin(a) * s;
      this.emit(
        pos.x, pos.y, pos.z, _t.x * c + _b.x * d, _t.y * c + _b.y * d, _t.z * c + _b.z * d,
        0.4 + Math.random() * 0.2, 0.34, 0.04, color.r * hdr, color.g * hdr, color.b * hdr, 1, SHAPE.glow, 1, 3.2, 0,
      );
    }
  }

  /** A single drifting mote, for trails. */
  mote(pos, color, size = 0.22, life = 0.5, hdr = 1.6, shape = SHAPE.glow) {
    this.emit(
      pos.x + rand(-0.15, 0.15), pos.y + rand(-0.15, 0.15), pos.z + rand(-0.15, 0.15),
      rand(-0.3, 0.3), rand(-0.3, 0.3), rand(-0.3, 0.3),
      life, size, 0.02, color.r * hdr, color.g * hdr, color.b * hdr, 1, shape, 1, 1, 0,
    );
  }

  ring(pos, n, r0, r1, life, color, alpha = 1) {
    let best = this.rings[0];
    for (const r of this.rings) if (r.t >= 1) { best = r; break; }
    best.t = 0;
    best.life = life;
    best.r0 = r0;
    best.r1 = r1;
    best.a = alpha;
    best.mesh.position.copy(pos);
    best.mesh.quaternion.setFromUnitVectors(_z, n);
    best.mesh.material.color.copy(color);
    best.mesh.visible = true;
  }

  bubble(pos, radius, life, color) {
    let best = this.bubbles[0];
    for (const b of this.bubbles) if (b.t >= 1) { best = b; break; }
    best.t = 0;
    best.life = life;
    best.r = radius;
    best.mesh.position.copy(pos);
    best.mesh.material.uniforms.uColor.value.copy(color);
    best.mesh.visible = true;
  }

  flashAt(pos, color, intensity = 60) {
    this.flash.position.copy(pos);
    this.flash.color.copy(color);
    this.flash.intensity = intensity;
  }

  /** Launches a rocket from the ground at unit vector n. */
  firework(n, color, height = rand(8, 12)) {
    this.rockets.push({ n: n.clone(), h: this.world.surfaceR(n) + 0.5, top: this.world.surfaceR(n) + height, color: color.clone() });
  }

  burst(pos, color, count = 70, speed = 7) {
    this.sparkle(pos, count, color, { speed, life: 1.25, size: 0.36, grav: 3.2, hdr: 3, drag: 1.7 });
    this.sparkle(pos, 16, new THREE.Color(1, 1, 1), { speed: speed * 0.5, life: 0.7, size: 0.3, grav: 1, hdr: 3, drag: 2.4, shape: SHAPE.glow });
    this.emit(pos.x, pos.y, pos.z, 0, 0, 0, 0.3, 7, 2, color.r * 2, color.g * 2, color.b * 2, 0.8, SHAPE.glow, 1, 0, 0);
  }

  update(dt) {
    this.time += dt;
    const { pos, vel, life, span, par, col, dat } = this;
    const sr = this.world.surfaceR;
    for (let i = 0; i < MAX; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt;
      const i3 = i * 3;
      if (life[i] <= 0) {
        dat[i3] = 0;
        col[i * 4 + 3] = 0;
        continue;
      }
      const i5 = i * 5;
      const k = 1 - life[i] / span[i];
      const drag = par[i5 + 3];
      if (drag) {
        const f = Math.exp(-drag * dt);
        vel[i3] *= f;
        vel[i3 + 1] *= f;
        vel[i3 + 2] *= f;
      }
      const grav = par[i5 + 4];
      if (grav) {
        const x = pos[i3];
        const y = pos[i3 + 1];
        const z = pos[i3 + 2];
        const l = Math.hypot(x, y, z) || 1;
        vel[i3] -= (x / l) * grav * dt;
        vel[i3 + 1] -= (y / l) * grav * dt;
        vel[i3 + 2] -= (z / l) * grav * dt;
        // settle on the snow
        if (dat[i3 + 1] === SHAPE.bit && l < sr(_v.set(x / l, y / l, z / l)) + 0.08) {
          vel[i3] = vel[i3 + 1] = vel[i3 + 2] = 0;
        }
      }
      pos[i3] += vel[i3] * dt;
      pos[i3 + 1] += vel[i3 + 1] * dt;
      pos[i3 + 2] += vel[i3 + 2] * dt;
      dat[i3] = par[i5] + (par[i5 + 1] - par[i5]) * k;
      let a = par[i5 + 2] * Math.min(1, k * 12) * (1 - k * k);
      if (dat[i3 + 1] === SHAPE.spark) a *= 0.6 + 0.4 * Math.sin(this.time * 34 + i * 1.7);
      col[i * 4 + 3] = a;
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true;
    g.attributes.aCol.needsUpdate = true;
    g.attributes.aDat.needsUpdate = true;

    for (const r of this.rings) {
      if (r.t >= 1) continue;
      r.t = Math.min(1, r.t + dt / r.life);
      const e = ease.outCubic(r.t);
      r.mesh.scale.setScalar(r.r0 + (r.r1 - r.r0) * e);
      r.mesh.material.opacity = r.a * (1 - r.t) * (1 - r.t);
      if (r.t >= 1) r.mesh.visible = false;
    }
    for (const b of this.bubbles) {
      if (b.t >= 1) continue;
      b.t = Math.min(1, b.t + dt / b.life);
      b.mesh.scale.setScalar(0.4 + (b.r - 0.4) * ease.outCubic(b.t));
      b.mesh.material.uniforms.uOpacity.value = (1 - b.t) * (1 - b.t);
      if (b.t >= 1) b.mesh.visible = false;
    }
    this.flash.intensity *= Math.exp(-7 * dt);
    if (this.flash.intensity < 0.05) this.flash.intensity = 0;

    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.h += dt * 15;
      _v.copy(r.n).multiplyScalar(r.h);
      this.emit(_v.x, _v.y, _v.z, rand(-0.4, 0.4), rand(-0.4, 0.4), rand(-0.4, 0.4), 0.35, 0.28, 0.03, 2.4, 1.9, 1.1, 1, SHAPE.glow, 1, 1, 0);
      if (r.h >= r.top) {
        this.burst(_v, r.color);
        this.flashAt(_v, r.color, 90);
        this.onBoom && this.onBoom(_v);
        this.rockets.splice(i, 1);
      }
    }
  }
}
