// 设置：三个开关 + 清空进度（点两次才确认）。
import { h } from '../ui.js';

export function renderSettings({ store, onChange, onClose, onReset }) {
  const toggle = (key, label, desc) =>
    h(
      'label',
      { class: 'setting' },
      h('input', {
        type: 'checkbox',
        id: 'set-' + key,
        checked: store.setting(key) ? 'checked' : null,
        onchange: (e) => {
          store.setSetting(key, e.target.checked);
          onChange(key, e.target.checked);
        },
      }),
      h('span', { class: 'switch' }),
      h('span', { class: 'setting-text' }, h('b', null, label), h('small', null, desc))
    );
  let armed = null;
  const resetBtn = h('button', {
    class: 'btn danger',
    id: 'btn-reset',
    onclick: () => {
      if (armed) {
        clearTimeout(armed);
        onReset();
        return;
      }
      resetBtn.textContent = '再点一次，确认清空';
      resetBtn.classList.add('armed');
      armed = setTimeout(() => {
        resetBtn.textContent = '清空进度';
        resetBtn.classList.remove('armed');
        armed = null;
      }, 3000);
    },
  }, '清空进度');
  return h(
    'div',
    { id: 'settings', class: 'overlay' },
    h(
      'div',
      { class: 'card settings-card' },
      h('h2', null, '设置'),
      toggle('sfx', '音效', '引擎声、按键声、过关的音乐'),
      toggle('speech', '英文朗读', '英文单词出现时读一遍'),
      toggle('keyboard', '屏幕小键盘', '高亮下一个要按的键，按手指分颜色'),
      store.persistent ? '' : h('p', { class: 'note' }, '这个浏览器不允许保存进度，关掉页面后进度会丢。'),
      h('div', { class: 'row' }, resetBtn, h('button', { class: 'btn primary', id: 'btn-settings-close', onclick: onClose }, '完成'))
    )
  );
}
