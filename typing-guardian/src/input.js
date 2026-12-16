// 键盘输入归一化：不管大小写、Caps Lock、系统输入法在中英文哪种状态，都识别成 a–z 的字母。
// 识别优先看 e.code（物理按键 KeyA–KeyZ），其次是 e.key。
export function createInput() {
  const keyListeners = [];
  const escListeners = [];
  const physicalListeners = [];
  const blurListeners = [];
  const down = new Set();
  let ignore = false;

  function letterOf(e) {
    const code = e.code || '';
    const m = /^Key([A-Z])$/.exec(code);
    if (m) return m[1].toLowerCase();
    if (e.key && /^[a-zA-Z]$/.test(e.key)) return e.key.toLowerCase();
    return null;
  }

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const letter = letterOf(e);
    if (letter) {
      e.preventDefault();
      if (!e.repeat) {
        if (!down.has(letter)) physicalListeners.forEach((fn) => fn(letter, true));
        down.add(letter);
        if (!ignore) keyListeners.forEach((fn) => fn(letter));
      }
      return;
    }
    // 空格和方向键别让页面滚动
    if (e.code === 'Space' || /^Arrow/.test(e.code || '')) e.preventDefault();
    if (e.key === 'Escape' || e.code === 'Escape' || e.keyCode === 27) {
      e.preventDefault();
      if (!e.repeat && !ignore) escListeners.forEach((fn) => fn());
    }
  });
  window.addEventListener('keyup', (e) => {
    const letter = letterOf(e);
    if (letter && down.has(letter)) { down.delete(letter); physicalListeners.forEach((fn) => fn(letter, false)); }
  });
  window.addEventListener('blur', () => {
    for (const l of Array.from(down)) physicalListeners.forEach((fn) => fn(l, false));
    down.clear();
    blurListeners.forEach((fn) => fn());
  });

  return {
    onKey: (fn) => keyListeners.push(fn),
    onEsc: (fn) => escListeners.push(fn),
    onPhysical: (fn) => physicalListeners.push(fn), // (letter, isDown)：屏幕键盘的按下动画用
    onBlur: (fn) => blurListeners.push(fn),
    setIgnoreKeys: (v) => { ignore = !!v; },
    // 走和真实按键完全相同的路径（合成 keydown / keyup 事件），自测用
    inject: (letter, opts = {}) => {
      const upper = !!opts.upper;
      window.dispatchEvent(new KeyboardEvent('keydown', {
        key: upper ? letter.toUpperCase() : letter, code: 'Key' + letter.toUpperCase(), bubbles: true, cancelable: true,
      }));
      window.dispatchEvent(new KeyboardEvent('keyup', { key: letter, code: 'Key' + letter.toUpperCase(), bubbles: true, cancelable: true }));
    },
    injectEsc: () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, bubbles: true, cancelable: true }));
    },
  };
}
