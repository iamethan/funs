// 3D 立体机械键帽彩色十指指法小键盘（明确标注大写键帽 I/L 与小写 i/l 及 F/J 盲打凸点）
import { KEYBOARD_ROWS, KEY_TO_FINGER } from '../config.js';
import { h } from './dom.js';
import { icon } from './icons.js';

export class FingerKeyboard {
  constructor() {
    this.el = h('div', { className: 'keyboard-wrap' });
    this.guideLine = h('div', { className: 'finger-guide-line' });
    this.el.appendChild(this.guideLine);

    this.keyMap = new Map();
    KEYBOARD_ROWS.forEach((row, rIdx) => {
      const rowEl = h('div', { className: `kb-row row-${rIdx}` });
      for (const ch of row) {
        const finger = KEY_TO_FINGER[ch];
        const isHome = ch === 'f' || ch === 'j';
        const showLower = ch === 'l' || ch === 'i' || ch === 'b' || ch === 'd' || ch === 'p' || ch === 'q';
        const keyEl = h(
          'div',
          {
            className: 'kb-key',
            style: { '--fcolor': finger ? finger.color : '#64748b' },
            dataset: { key: ch },
          },
          h('span', { className: 'kb-cap-upper' }, ch.toUpperCase()),
          showLower ? h('span', { className: 'kb-cap-lower' }, ch) : null,
          isHome ? h('span', { className: 'kb-home-bump' }) : null
        );
        this.keyMap.set(ch, keyEl);
        rowEl.appendChild(keyEl);
      }
      this.el.appendChild(rowEl);
    });

    this.currentTarget = null;
  }

  setTarget(ch, hideHint = false) {
    if (this.currentTarget && this.keyMap.has(this.currentTarget)) {
      this.keyMap.get(this.currentTarget).classList.remove('target');
    }
    this.currentTarget = null;
    this.guideLine.innerHTML = '';

    if (!ch || hideHint) {
      this.guideLine.append(
        icon(hideHint ? 'bulb' : 'hand', 15),
        h('span', { style: { color: '#cbd5e1' } }, hideHint ? '盲打挑战：凭记忆拼出拼音（按空格键可看提示）' : '准备出发！双手食指轻放 F / J 凸起键')
      );
      return;
    }

    const low = ch.toLowerCase();
    const keyEl = this.keyMap.get(low);
    if (keyEl) {
      keyEl.classList.add('target');
      this.currentTarget = low;
    }
    const finger = KEY_TO_FINGER[low];
    if (finger) {
      const extra =
        low === 'l'
          ? '（带小弯钩的小写 l → 按 L 键）'
          : low === 'i'
          ? '（头顶圆点的小写 i → 按 I 键）'
          : '';
      this.guideLine.append(
        h('span', { className: 'finger-dot', style: { background: finger.color, color: finger.color } }),
        h('span', {}, '请用 '),
        h('strong', { style: { color: finger.color } }, finger.name),
        h('span', {}, ` 按 [ ${low.toUpperCase()} ] 键 ${extra}`)
      );
    }
  }

  flashKey(ch, ok) {
    const el = this.keyMap.get(String(ch || '').toLowerCase());
    if (!el) return;
    const cls = ok ? 'pressed-ok' : 'pressed-wrong';
    el.classList.add(cls);
    clearTimeout(el._flashTimer);
    el._flashTimer = setTimeout(() => el.classList.remove(cls), 180);
  }
}
