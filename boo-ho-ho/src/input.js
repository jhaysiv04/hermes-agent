// Keyboard, touch (a stick that appears under your thumb), mouse drag and gamepad.
const STICK = 58; // px of travel for full speed

export class Input {
  constructor(surface, stickEl) {
    this.x = 0;
    this.y = 0;
    this.enabled = false;
    this.touch = matchMedia('(pointer: coarse)').matches;
    this.keys = new Set();
    this.queue = {};
    this.px = 0;
    this.py = 0;
    this.pointer = null;
    this.stickEl = stickEl;
    this.nub = stickEl.firstElementChild;
    this.padHeld = {};
    this.onAny = null;

    addEventListener('keydown', (e) => {
      if (e.repeat) {
        if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
        return;
      }
      this.keys.add(e.code);
      this.touch = false;
      switch (e.code) {
        case 'Space':
        case 'KeyJ':
          this.queue.boo = true;
          break;
        case 'ShiftLeft':
        case 'ShiftRight':
        case 'KeyE':
        case 'KeyK':
          this.queue.shake = true;
          break;
        case 'KeyP':
        case 'Escape':
          this.queue.pause = true;
          break;
        case 'KeyM':
          this.queue.mute = true;
          break;
        case 'Enter':
          this.queue.confirm = true;
          break;
      }
      if (e.code === 'Space') this.queue.confirm = true;
      if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
      this.onAny && this.onAny();
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => {
      this.keys.clear();
      this.release();
    });

    surface.addEventListener('pointerdown', (e) => {
      this.onAny && this.onAny();
      if (!this.enabled || this.pointer !== null) return;
      this.pointer = e.pointerId;
      this.touch = e.pointerType !== 'mouse';
      this.ox = e.clientX;
      this.oy = e.clientY;
      this.px = this.py = 0;
      try {
        surface.setPointerCapture(e.pointerId);
      } catch {
        /* older browsers */
      }
      this.stickEl.style.transform = `translate(${this.ox}px, ${this.oy}px)`;
      this.nub.style.transform = 'translate(0px, 0px)';
      this.stickEl.classList.add('on');
      e.preventDefault();
    });
    surface.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.pointer) return;
      let dx = e.clientX - this.ox;
      let dy = e.clientY - this.oy;
      const len = Math.hypot(dx, dy);
      if (len > STICK) {
        // the base trails the thumb so you never run out of room
        const over = len - STICK;
        this.ox += (dx / len) * over;
        this.oy += (dy / len) * over;
        dx = (dx / len) * STICK;
        dy = (dy / len) * STICK;
        this.stickEl.style.transform = `translate(${this.ox}px, ${this.oy}px)`;
      }
      this.nub.style.transform = `translate(${dx}px, ${dy}px)`;
      const dead = 0.12;
      const m = Math.min(1, len / STICK);
      const k = m < dead ? 0 : (m - dead) / (1 - dead) / (m || 1);
      this.px = (dx / STICK) * k;
      this.py = (-dy / STICK) * k;
    });
    const up = (e) => {
      if (e.pointerId === this.pointer) this.release();
    };
    surface.addEventListener('pointerup', up);
    surface.addEventListener('pointercancel', up);
    surface.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  release() {
    this.pointer = null;
    this.px = this.py = 0;
    this.stickEl.classList.remove('on');
  }

  /** True once per press. */
  take(name) {
    const v = this.queue[name];
    this.queue[name] = false;
    return !!v;
  }

  clear() {
    this.queue = {};
  }

  update() {
    const k = this.keys;
    let x = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    let y = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    x += this.px;
    y += this.py;

    // gamepad, when the browser lets us see one
    let pads = null;
    try {
      pads = navigator.getGamepads ? navigator.getGamepads() : null;
    } catch {
      pads = null;
    }
    if (pads) {
      for (const p of pads) {
        if (!p || !p.connected) continue;
        const gx = Math.abs(p.axes[0]) > 0.18 ? p.axes[0] : 0;
        const gy = Math.abs(p.axes[1]) > 0.18 ? p.axes[1] : 0;
        x += gx + ((p.buttons[15]?.pressed ? 1 : 0) - (p.buttons[14]?.pressed ? 1 : 0));
        y += -gy + ((p.buttons[12]?.pressed ? 1 : 0) - (p.buttons[13]?.pressed ? 1 : 0));
        const press = (i, name, also) => {
          const down = !!p.buttons[i]?.pressed;
          if (down && !this.padHeld[i]) {
            this.queue[name] = true;
            if (also) this.queue[also] = true;
            this.touch = false;
            this.onAny && this.onAny();
          }
          this.padHeld[i] = down;
        };
        press(0, 'boo', 'confirm');
        press(2, 'shake');
        press(1, 'shake');
        press(9, 'pause');
        break;
      }
    }
    const len = Math.hypot(x, y);
    if (len > 1) {
      x /= len;
      y /= len;
    }
    this.x = this.enabled ? x : 0;
    this.y = this.enabled ? y : 0;
  }
}
