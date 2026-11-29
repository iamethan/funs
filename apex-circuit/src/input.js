// 键盘输入。keys 是持续按住的键，pressed 是本帧刚按下的键。
export class Input {
  constructor() {
    this.keys = new Set();
    this.pressed = new Set();
  }

  init() {
    window.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!this.keys.has(e.code)) this.pressed.add(e.code);
      this.keys.add(e.code);
      if (e.code === 'Space' || e.code === 'Tab' || e.code.startsWith('Arrow')) e.preventDefault();
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.clear());
  }

  // 驾驶输入：油门、刹车、转向（+1 = 左）、手刹、氮气
  drive() {
    const k = this.keys;
    const up = k.has('KeyW') || k.has('ArrowUp');
    const down = k.has('KeyS') || k.has('ArrowDown');
    const left = k.has('KeyA') || k.has('ArrowLeft');
    const right = k.has('KeyD') || k.has('ArrowRight');
    return {
      throttle: up ? 1 : 0,
      brake: down ? 1 : 0,
      steer: (left ? 1 : 0) - (right ? 1 : 0),
      handbrake: k.has('Space'),
      nitro: k.has('ShiftLeft') || k.has('ShiftRight'),
    };
  }

  endFrame() {
    this.pressed.clear();
  }

  hit(code) {
    return this.pressed.has(code);
  }

  down(code) {
    return this.keys.has(code);
  }

  clear() {
    this.keys.clear();
    this.pressed.clear();
  }

  // 自动化测试：直接注入按键
  setKey(code, on) {
    if (on) {
      if (!this.keys.has(code)) this.pressed.add(code);
      this.keys.add(code);
    } else {
      this.keys.delete(code);
    }
  }
}
