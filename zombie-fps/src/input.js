// 键鼠输入与 Pointer Lock。
export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
    this.mouse = { dx: 0, dy: 0, left: false, right: false, leftPressed: false, wheel: 0 };
    this.locked = false;
    this.freeLook = false; // 自动化测试：不锁定鼠标也接收视角/按键
    this.onLockChange = null;
    this.canvas = null;
    this._pending = null;
  }

  init(canvas) {
    this.canvas = canvas;
    window.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName;
      // 鼠标锁定期间焦点即使停在滑块等控件上，也不能吞掉游戏按键
      if (!this.locked && (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT')) return;
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
      if (e.code === 'Space' || e.code === 'Tab' || e.code.startsWith('Arrow')) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.clear());
    document.addEventListener('mousemove', (e) => {
      if (this.locked || this.freeLook) {
        this.mouse.dx += e.movementX || 0;
        this.mouse.dy += e.movementY || 0;
      }
    });
    document.addEventListener('mousedown', (e) => {
      if (!this.locked && !this.freeLook) return;
      if (e.button === 0) {
        this.mouse.left = true;
        this.mouse.leftPressed = true;
      } else if (e.button === 2) {
        this.mouse.right = true;
      }
    });
    document.addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouse.left = false;
      else if (e.button === 2) this.mouse.right = false;
    });
    document.addEventListener('contextmenu', (e) => e.preventDefault());
    document.addEventListener('wheel', (e) => {
      if (this.locked || this.freeLook) this.mouse.wheel += Math.sign(e.deltaY);
    }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === canvas;
      if (!this.locked) {
        this.mouse.left = false;
        this.mouse.right = false;
      }
      const p = this._pending;
      this._pending = null;
      if (p) p(this.locked);
      if (this.onLockChange) this.onLockChange(this.locked);
    });
    document.addEventListener('pointerlockerror', () => {
      const p = this._pending;
      this._pending = null;
      if (p) p(false);
    });
  }

  // 请求锁定鼠标，resolve(true/false)。必须在用户手势内调用。
  requestLock() {
    return new Promise((resolve) => {
      if (this.locked) return resolve(true);
      const c = this.canvas;
      let done = false;
      const finish = (ok) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (this._pending === finish) this._pending = null;
        resolve(ok);
      };
      const timer = setTimeout(() => finish(false), 1500);
      this._pending = finish;
      const plain = () => {
        try {
          const p2 = c.requestPointerLock();
          if (p2 && p2.catch) p2.catch(() => finish(false));
        } catch (err) {
          finish(false);
        }
      };
      try {
        const p = c.requestPointerLock({ unadjustedMovement: true });
        if (p && p.catch) p.catch(plain);
      } catch (err) {
        plain();
      }
    });
  }

  exitLock() {
    if (document.pointerLockElement) document.exitPointerLock();
  }

  consumeLook() {
    const d = { dx: this.mouse.dx, dy: this.mouse.dy };
    this.mouse.dx = 0;
    this.mouse.dy = 0;
    return d;
  }

  endFrame() {
    this.pressed.clear();
    this.mouse.leftPressed = false;
    this.mouse.wheel = 0;
  }

  down(code) {
    return this.keys.has(code);
  }

  hit(code) {
    return this.pressed.has(code);
  }

  clear() {
    this.keys.clear();
    this.pressed.clear();
    this.mouse.left = false;
    this.mouse.right = false;
    this.mouse.leftPressed = false;
  }

  // 自动化测试：直接注入视角增量 / 按键
  inject(dx, dy) {
    this.mouse.dx += dx;
    this.mouse.dy += dy;
  }

  setKey(code, on) {
    if (on) {
      if (!this.keys.has(code)) this.pressed.add(code);
      this.keys.add(code);
    } else {
      this.keys.delete(code);
    }
  }
}
