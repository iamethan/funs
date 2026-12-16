// 屏幕小键盘：按手指分颜色，高亮下一个要按的键，按下时闪一下。
import { h } from './ui.js';
import { FINGER_OF, KEY_ROWS } from './util.js';

export function createKeyboard() {
  const el = h('div', { id: 'keyboard', class: 'keyboard', 'aria-hidden': 'true' });
  const keys = {};
  for (const row of KEY_ROWS) {
    const r = h('div', { class: 'krow' });
    for (const ch of row) {
      const k = h('span', { class: `key f-${FINGER_OF[ch]}`, dataset: { key: ch } }, ch.toUpperCase());
      keys[ch] = k;
      r.append(k);
    }
    el.append(r);
  }
  const timers = {};
  return {
    el,
    // next：现在按哪些键算对
    setNext(next) {
      for (const [ch, k] of Object.entries(keys)) k.classList.toggle('next', next.includes(ch));
    },
    flash(ch, ok) {
      const k = keys[ch];
      if (!k) return;
      k.classList.remove('hit', 'miss');
      void k.offsetWidth;
      k.classList.add(ok ? 'hit' : 'miss');
      clearTimeout(timers[ch]);
      timers[ch] = setTimeout(() => k.classList.remove('hit', 'miss'), 260);
    },
    reset() {
      for (const k of Object.values(keys)) k.classList.remove('next', 'hit', 'miss');
    },
  };
}
