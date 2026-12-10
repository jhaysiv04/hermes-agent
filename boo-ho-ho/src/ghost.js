// The star of the show: a small ghost with a floppy Santa hat.
import * as THREE from 'three';
import { R, HOVER, PLAYER } from './config.js';
import { TAU, clamp, lerp, damp, Spring, quatUpFacing, anyTangent, tangentToward, radialTex } from './util.js';

const _right = new THREE.Vector3();
const _des = new THREE.Vector3();
const _prev = new THREE.Vector3();
const _axis = new THREE.Vector3();
const _tmp = new THREE.Vector3();
const _acc = new THREE.Vector3();
const _q = new THREE.Quaternion();

function bodyGeometry() {
  const pts = [];
  const seg = 28;
  for (let i = 0; i <= seg; i++) {
    const t = i / seg;
    let r;
    let y;
    if (t < 0.5) {
      const u = t / 0.5;
      y = lerp(-0.62, 0.38, u);
      r = lerp(0.76, 0.62, Math.pow(u, 0.7));
    } else {
      const a = ((t - 0.5) / 0.5) * (Math.PI / 2);
      y = 0.38 + Math.sin(a) * 0.62;
      r = Math.cos(a) * 0.62;
    }
    pts.push(new THREE.Vector2(Math.max(r, 0.0005), y));
  }
  return new THREE.LatheGeometry(pts, 44);
}

const INK = new THREE.Color(0x241a5e);

/** The ghost's skin. With `hull` it becomes the dark outline drawn just behind it. */
function bodyMaterial(hull = 0) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uLean: { value: new THREE.Vector2() },
      uOpacity: { value: 1 },
      uGlow: { value: 1 },
      uSkirt: { value: 1 },
      uHull: { value: hull },
      uInk: { value: INK },
      uColor: { value: new THREE.Color(1.0, 1.0, 1.0) },
      uShade: { value: new THREE.Color(0.6, 0.74, 1.0) },
      uRim: { value: new THREE.Color(0.5, 0.9, 1.0) },
    },
    transparent: true,
    fog: false,
    side: hull ? THREE.BackSide : THREE.FrontSide,
    vertexShader: /* glsl */ `
      uniform float uTime, uSkirt, uHull;
      uniform vec2 uLean;
      varying vec3 vN, vV;
      varying float vY, vAng;
      void main() {
        vec3 p = position;
        float skirt = smoothstep(0.15, -0.62, p.y) * uSkirt;
        float ang = atan(p.z, p.x);
        p.xz *= 1.0 + skirt * (0.09 * sin(ang * 5.0 + uTime * 3.2) + 0.05);
        p.y += skirt * 0.06 * sin(ang * 5.0 + uTime * 3.2 + 1.6);
        p.xz -= uLean * skirt * skirt * 0.4;
        p.x += sin(uTime * 2.1 + p.y * 3.0) * 0.014;
        p += normal * uHull;
        vY = position.y;
        vAng = ang;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor, uShade, uRim, uInk;
      uniform float uOpacity, uGlow, uTime, uSkirt, uHull;
      varying vec3 vN, vV;
      varying float vY, vAng;
      void main() {
        float hem = -0.5 + 0.075 * sin(vAng * 5.0 + uTime * 3.2) - uHull * 1.1;
        float a = mix(1.0, smoothstep(hem - 0.012, hem + 0.03, vY), uSkirt);
        a *= uOpacity;
        if (a < 0.02) discard;
        if (uHull > 0.0) {
          gl_FragColor = vec4(uInk, a);
          return;
        }
        vec3 N = normalize(vN);
        float ndl = dot(N, normalize(vec3(-0.35, 0.75, 0.55))) * 0.5 + 0.5;
        vec3 col = mix(uShade, uColor, smoothstep(0.16, 0.66, ndl));
        col = mix(vec3(0.62, 0.9, 1.0), col, smoothstep(-0.62, -0.05, vY) * 0.45 + 0.55);
        float fres = pow(1.0 - max(dot(N, normalize(vV)), 0.0), 3.0);
        col += uRim * fres * 0.3;
        col *= uGlow;
        // an ink line along the wavy hem, to match the outline round the rest
        col = mix(uInk, col, mix(1.0, smoothstep(hem + 0.035, hem + 0.07, vY), uSkirt));
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}

export class Ghost {
  constructor(world) {
    this.world = world;
    this.n = new THREE.Vector3(0.3, 0.82, 0.48).normalize();
    this.fwd = anyTangent(this.n, new THREE.Vector3());
    this.face = this.fwd.clone().negate();
    this.vel = new THREE.Vector3();
    this.watch = null; // a direction to turn and look at when resting (the title screen's viewer)
    this.pos = new THREE.Vector3();
    this.h = world.surfaceR(this.n) + HOVER;
    this.speed = 0;
    this.speedMul = 1;
    this.boost = 0;
    this.idle = 0;
    this.turn = 0;
    this.time = Math.random() * 10;
    this.expr = 'idle';
    this.exprT = 0;
    this.blink = 2;
    this.spinT = 1;
    this.opacity = 1;
    this.opacityTarget = 1;
    this.glow = 0.84;
    this.lift = 0;
    this.size = 1.25;
    this.squash = new Spring(1, 170, 11);
    this.puff = new Spring(1, 210, 10);
    this.hatX = new Spring(0, 70, 5.5);
    this.hatZ = new Spring(0, 70, 5.5);
    this.armUp = new Spring(0, 160, 12);
    this.build();
    this.sync(0);
  }

  build() {
    const root = (this.root = new THREE.Group());
    const tilt = (this.tilt = new THREE.Group());
    const spin = (this.spin = new THREE.Group());
    const sq = (this.sq = new THREE.Group());
    root.add(tilt);
    tilt.add(spin);
    spin.add(sq);

    const geo = bodyGeometry();
    this.bodyMat = bodyMaterial();
    const body = new THREE.Mesh(geo, this.bodyMat);
    body.renderOrder = 10;
    body.castShadow = false;
    sq.add(body);

    // a dark sticker-style outline, so the ghost reads against white snow
    this.hullMat = bodyMaterial(0.05);
    const hull = new THREE.Mesh(geo, this.hullMat);
    hull.renderOrder = 9;
    sq.add(hull);
    this.inkMat = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide, transparent: true, fog: false });
    const outline = (mesh, grow) => {
      const o = new THREE.Mesh(mesh.geometry, this.inkMat);
      o.scale.setScalar(grow);
      o.renderOrder = 9;
      mesh.add(o);
      return mesh;
    };

    // faint outline that shows through walls and trees
    const ghostline = new THREE.Mesh(
      geo,
      new THREE.MeshBasicMaterial({
        color: 0x9fe8ff, transparent: true, opacity: 0.3, depthFunc: THREE.GreaterDepth, depthWrite: false, fog: false,
      }),
    );
    ghostline.renderOrder = 8.5;
    sq.add(ghostline);

    const part = (g, m, order = 11) => {
      const mesh = new THREE.Mesh(g, m);
      mesh.renderOrder = order;
      return mesh;
    };
    const ink = new THREE.MeshBasicMaterial({ color: 0x1b1436, transparent: true, fog: false });
    const white = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, fog: false });
    this.faceMats = [ink, white];

    const face = (this.faceGroup = new THREE.Group());
    sq.add(face);
    const eyeGeo = new THREE.SphereGeometry(1, 18, 14);
    const arcGeo = new THREE.TorusGeometry(0.1, 0.03, 6, 14, Math.PI);
    this.eyes = [];
    this.arcs = [];
    this.glints = [];
    for (const s of [-1, 1]) {
      const eye = part(eyeGeo, ink);
      eye.position.set(0.215 * s, 0.5, 0.56);
      eye.rotation.set(-0.2, 0.34 * s, 0);
      eye.scale.set(0.12, 0.172, 0.06);
      face.add(eye);
      this.eyes.push(eye);
      const glint = part(new THREE.SphereGeometry(0.034, 8, 6), white, 12);
      glint.position.set(0.215 * s + 0.03, 0.56, 0.615);
      face.add(glint);
      this.glints.push(glint);
      const arc = part(arcGeo, ink);
      arc.position.set(0.215 * s, 0.47, 0.585);
      arc.rotation.set(-0.2, 0.34 * s, 0);
      arc.visible = false;
      face.add(arc);
      this.arcs.push(arc);
      const cheek = part(
        new THREE.CircleGeometry(0.09, 18),
        new THREE.MeshBasicMaterial({ color: 0xff7fa6, transparent: true, opacity: 0.55, depthWrite: false, fog: false }),
        12,
      );
      cheek.position.set(0.37 * s, 0.36, 0.515);
      cheek.rotation.set(-0.05, 0.62 * s, 0);
      face.add(cheek);
      if (s < 0) this.cheekMat = cheek.material;
      else cheek.material = this.cheekMat;
    }
    this.smile = part(new THREE.TorusGeometry(0.075, 0.024, 6, 14, Math.PI), ink);
    this.smile.position.set(0, 0.36, 0.615);
    this.smile.rotation.z = Math.PI;
    face.add(this.smile);
    this.mouthO = part(eyeGeo, ink);
    this.mouthO.position.set(0, 0.27, 0.635);
    this.mouthO.scale.set(0.08, 0.1, 0.04);
    this.mouthO.visible = false;
    face.add(this.mouthO);

    // little arms
    this.armMat = bodyMaterial();
    this.armMat.uniforms.uSkirt.value = 0;
    this.arms = [];
    for (const s of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(0.6 * s, 0.0, 0.1);
      const arm = outline(part(new THREE.SphereGeometry(0.15, 14, 10), this.armMat, 10), 1.26);
      arm.scale.set(0.9, 1.5, 0.9);
      arm.position.y = -0.16;
      pivot.add(arm);
      sq.add(pivot);
      this.arms.push({ pivot, s });
    }

    // the hat: a chain of short cones so the tip can flop about
    const red = new THREE.MeshLambertMaterial({ color: 0xea2a40, emissive: 0x6a0c18, emissiveIntensity: 0.55, transparent: true, fog: false });
    const fur = new THREE.MeshLambertMaterial({ color: 0xffffff, emissive: 0x7c8ab8, emissiveIntensity: 0.4, transparent: true, fog: false });
    this.hatMats = [red, fur];
    const hat = (this.hat = new THREE.Group());
    hat.position.set(0, 0.9, -0.03);
    hat.rotation.set(-0.16, 0, -0.2);
    sq.add(hat);
    const brim = outline(part(new THREE.TorusGeometry(0.33, 0.12, 10, 24), fur), 1.1);
    brim.rotation.x = Math.PI / 2;
    brim.scale.set(1, 1, 0.82);
    hat.add(brim);
    const radii = [0.31, 0.25, 0.19, 0.14, 0.09, 0.05];
    const heights = [0.2, 0.2, 0.2, 0.19, 0.18];
    this.hatJoints = [];
    let parent = hat;
    for (let i = 0; i < 5; i++) {
      const joint = new THREE.Group();
      joint.position.y = i === 0 ? 0.03 : heights[i - 1];
      const cone = part(new THREE.CylinderGeometry(radii[i + 1], radii[i], heights[i], 16, 1, true), red);
      cone.position.y = heights[i] / 2;
      const ball = outline(part(new THREE.SphereGeometry(radii[i] * 0.99, 14, 10), red), 1 + 0.04 / radii[i]);
      joint.add(cone, ball);
      parent.add(joint);
      this.hatJoints.push(joint);
      parent = joint;
    }
    const pom = (this.pom = outline(part(new THREE.IcosahedronGeometry(0.13, 1), fur), 1.3));
    pom.position.y = heights[4] + 0.07;
    parent.add(pom);

    // soft halo so the ghost glows even without bloom
    this.aura = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: radialTex(128, [[0, 'rgba(255,255,255,0.9)'], [0.3, 'rgba(210,240,255,0.32)'], [1, 'rgba(180,225,255,0)']]),
        color: 0xbfeaff, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      }),
    );
    this.aura.scale.setScalar(3.6);
    this.aura.position.y = 0.2;
    this.aura.renderOrder = 8;
    sq.add(this.aura);

    // blob shadow and the light the ghost casts on the snow
    this.shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.9),
      new THREE.MeshBasicMaterial({
        map: radialTex(64, [[0, 'rgba(0,0,0,1)'], [0.5, 'rgba(0,0,0,0.5)'], [1, 'rgba(0,0,0,0)']]),
        color: 0x0a1040, transparent: true, opacity: 0.55, depthWrite: false, fog: false,
        polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      }),
    );
    this.shadow.renderOrder = 1;
    this.light = new THREE.PointLight(0x9fdcff, 2.4, 11, 2);
    this.world.root.add(root, this.shadow, this.light);
  }

  maxSpeed() {
    return lerp(PLAYER.speed, PLAYER.boostSpeed, clamp(this.boost * 2)) * this.speedMul;
  }

  /** Jump straight to a spot (used when a night starts). */
  teleport(n, fwd) {
    this.n.copy(n).normalize();
    if (fwd) this.fwd.copy(fwd);
    this.fwd.addScaledVector(this.n, -this.fwd.dot(this.n)).normalize();
    this.face.copy(this.fwd).negate();
    this.vel.set(0, 0, 0);
    this.h = this.world.surfaceR(this.n) + HOVER;
    this.sync(0);
  }

  setExpr(name, time = 0.8) {
    this.expr = name;
    this.exprT = time;
    if (name === 'happy') this.spinT = 0;
  }

  boo() {
    this.setExpr('boo', 0.55);
    this.puff.kick(7.5);
    this.armUp.kick(22);
    this.glowKick = 1;
  }

  hop(v = 3) {
    this.squash.kick(v);
  }

  update(dt, input) {
    this.time += dt;
    const t = this.time;
    const n = this.n;

    // --- steering: stick directions are screen directions ---------------------
    _right.crossVectors(this.fwd, n).normalize();
    let ix = input.x;
    let iy = input.y;
    const len = Math.hypot(ix, iy);
    if (len > 1) {
      ix /= len;
      iy /= len;
    }
    const max = this.maxSpeed();
    _des.copy(_right).multiplyScalar(ix).addScaledVector(this.fwd, iy).multiplyScalar(max);
    _prev.copy(this.vel);
    this.vel.lerp(_des, 1 - Math.exp(-(len > 0.05 ? PLAYER.accel : PLAYER.accel * 0.55) * dt));
    this.boost = Math.max(0, this.boost - dt);

    const sp = this.vel.length();
    if (sp > 1e-4) {
      _axis.crossVectors(n, this.vel).normalize();
      _q.setFromAxisAngle(_axis, (sp * dt) / R);
      n.applyQuaternion(_q).normalize();
      this.fwd.applyQuaternion(_q);
      this.vel.applyQuaternion(_q);
      this.face.applyQuaternion(_q);
      _prev.applyQuaternion(_q);
    }
    this.fwd.addScaledVector(n, -this.fwd.dot(n)).normalize();
    this.vel.addScaledVector(n, -this.vel.dot(n));
    this.face.addScaledVector(n, -this.face.dot(n)).normalize();
    this.speed = sp;

    // --- facing: toward travel, or toward the camera when resting --------------
    this.idle = sp < 0.8 ? this.idle + dt : 0;
    let rate = 0;
    if (sp > 0.8) {
      _tmp.copy(this.vel).multiplyScalar(1 / sp);
      rate = 13;
    } else if (this.idle > 0.45) {
      if (this.watch) tangentToward(n, this.watch, _tmp);
      else _tmp.copy(this.fwd).negate();
      rate = 6;
    }
    let step = 0;
    if (rate > 0) {
      const ang = Math.atan2(_axis.crossVectors(this.face, _tmp).dot(n), this.face.dot(_tmp));
      step = clamp(ang, -rate * dt, rate * dt);
      this.face.applyAxisAngle(n, step);
    }
    this.turn = damp(this.turn, dt > 0 ? step / dt : 0, 9, dt);

    // --- springs ---------------------------------------------------------------
    _acc.copy(this.vel).sub(_prev).multiplyScalar(dt > 0 ? 1 / dt : 0);
    const left = _tmp.crossVectors(n, this.face);
    const ax = _acc.dot(left);
    const az = _acc.dot(this.face);
    this.squash.target = 1 + clamp(az * 0.006, -0.1, 0.14);
    this.squash.update(dt);
    this.puff.update(dt);
    this.armUp.update(dt);
    const frac = clamp(sp / PLAYER.speed, 0, 1.6);
    this.hatX.target = clamp(-az * 0.018, -0.5, 0.5) - frac * 0.2;
    this.hatZ.target = clamp(ax * 0.018, -0.5, 0.5) + clamp(this.turn * 0.03, -0.3, 0.3);
    this.hatX.update(dt);
    this.hatZ.update(dt);

    this.sync(dt);
  }

  /** Writes the simulation state into the scene graph. */
  sync(dt) {
    const t = this.time;
    const n = this.n;
    const w = this.world;
    this.h = damp(this.h, w.surfaceR(n) + HOVER, 9, dt);
    const bob = Math.sin(t * 2.3) * 0.1;
    this.pos.copy(n).multiplyScalar(this.h + bob + this.lift);
    this.root.position.copy(this.pos);
    this.root.scale.setScalar(this.size);
    quatUpFacing(n, this.face, this.root.quaternion);

    const frac = clamp(this.speed / PLAYER.speed, 0, 1.5);
    this.tilt.rotation.x = frac * 0.3 + Math.sin(t * 1.7) * 0.03;
    this.tilt.rotation.z = clamp(-this.turn * 0.045, -0.4, 0.4) + Math.sin(t * 1.3) * 0.04;

    // a happy twirl
    if (this.spinT < 1) {
      this.spinT = Math.min(1, this.spinT + dt / 0.5);
      const e = 1 - Math.pow(1 - this.spinT, 3);
      this.spin.rotation.y = e * TAU;
    } else this.spin.rotation.y = 0;

    const sy = this.squash.x * this.puff.x;
    const sx = this.puff.x / Math.sqrt(Math.max(0.4, this.squash.x));
    this.sq.scale.set(sx, sy, sx);

    // expression
    if (this.exprT > 0) {
      this.exprT -= dt;
      if (this.exprT <= 0) this.expr = 'idle';
    }
    const e = this.expr;
    this.blink -= dt;
    if (this.blink < -0.11) this.blink = 1.6 + Math.random() * 3.4;
    const closed = this.blink < 0 && e === 'idle';
    const happy = e === 'happy';
    const wide = e === 'boo' || e === 'wow' ? 1.32 : e === 'sad' ? 0.82 : 1;
    for (let i = 0; i < 2; i++) {
      const eye = this.eyes[i];
      eye.visible = !happy;
      eye.scale.set(0.12 * wide, 0.172 * wide * (closed ? 0.12 : 1), 0.06);
      eye.rotation.z = e === 'sad' ? (i === 0 ? -0.35 : 0.35) : 0;
      this.arcs[i].visible = happy;
      this.glints[i].visible = !happy && !closed;
    }
    const open = e === 'boo' || e === 'wow';
    this.mouthO.visible = open;
    this.smile.visible = !open;
    if (open) {
      const k = e === 'boo' ? 1.75 : 1;
      this.mouthO.scale.set(0.085 * k, 0.11 * k, 0.04);
    }
    this.smile.rotation.z = e === 'sad' ? 0 : Math.PI;
    this.smile.position.y = e === 'sad' ? 0.3 : 0.36;
    this.smile.scale.setScalar(happy ? 1.35 : 1);

    // arms flap along, and fly up on a BOO
    for (const a of this.arms) {
      const flap = Math.sin(t * 6 + a.s) * 0.12 * (0.4 + frac);
      a.pivot.rotation.z = a.s * (0.55 + frac * 0.35 + flap + clamp(this.armUp.x, -0.2, 1.2) * 1.9);
      a.pivot.rotation.x = -frac * 0.5;
    }

    // hat
    const weights = [0.15, 0.55, 0.85, 1.1, 1.3];
    const droop = Math.sin(t * 2.3 + 1) * 0.03;
    for (let i = 0; i < 5; i++) {
      const j = this.hatJoints[i];
      j.rotation.z = (i === 0 ? -0.1 : -0.44) + this.hatZ.x * weights[i] + droop;
      j.rotation.x = this.hatX.x * weights[i];
    }
    const jig = 1 + clamp(Math.abs(this.hatX.v) + Math.abs(this.hatZ.v), 0, 6) * 0.02;
    this.pom.scale.set(jig, 2 - jig, jig);

    // materials
    this.opacity = damp(this.opacity, this.opacityTarget, 12, dt);
    this.glowKick = Math.max(0, (this.glowKick || 0) - dt * 2.4);
    const glow = this.glow + this.glowKick * 0.03;
    for (const m of [this.bodyMat, this.armMat, this.hullMat]) {
      m.uniforms.uTime.value = t;
      m.uniforms.uOpacity.value = this.opacity;
      m.uniforms.uGlow.value = glow;
    }
    // skirt trails behind the motion (velocity in the ghost's own frame)
    _tmp.crossVectors(n, this.face);
    this.bodyMat.uniforms.uLean.value.set(clamp(this.vel.dot(_tmp) / 12, -1, 1), clamp(this.vel.dot(this.face) / 12, -1, 1));
    this.inkMat.opacity = this.opacity;
    for (const m of this.faceMats) m.opacity = this.opacity;
    for (const m of this.hatMats) m.opacity = this.opacity;
    this.cheekMat.opacity = 0.55 * this.opacity;
    this.aura.material.opacity = (0.16 + this.glowKick * 0.3) * (0.5 + 0.5 * this.opacity);
    this.aura.scale.setScalar(3.6 + this.glowKick * 2.2);

    // shadow and light
    const ground = w.surfaceR(n);
    this.shadow.position.copy(n).multiplyScalar(ground + 0.1);
    quatUpFacing(n, this.face, this.shadow.quaternion);
    this.shadow.rotateX(-Math.PI / 2);
    this.light.position.copy(n).multiplyScalar(this.h + 1.3);
    this.light.intensity = 2.4 + this.glowKick * 7 + Math.sin(t * 3.1) * 0.25;
    this.shadow.scale.setScalar(this.size);
  }
}
