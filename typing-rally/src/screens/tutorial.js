// 指法提示卡：两只手放在哪里、每个手指管哪些颜色的键、怎么玩。
import { h, keySpans } from '../ui.js';
import { KEY_ROWS, FINGER_OF, FINGERS } from '../util.js';

export function renderTutorial({ onStart, onClose, firstTime }) {
  const kb = h('div', { class: 'tutorial-kb' });
  for (const row of KEY_ROWS) {
    const r = h('div', { class: 'krow' });
    for (const ch of row) {
      const home = ch === 'f' || ch === 'j';
      r.append(h('span', { class: `key f-${FINGER_OF[ch]}` + (home ? ' home' : '') }, ch.toUpperCase(), home ? h('i', { class: 'bump' }) : ''));
    }
    kb.append(r);
  }
  kb.append(h('div', { class: 'krow' }, h('span', { class: 'key space f-thumb' }, '大拇指放在空格上')));
  const legend = h(
    'div',
    { class: 'legend' },
    Object.values(FINGERS).map((f) => h('span', { class: 'legend-item', style: `--c:${f.color}` }, h('i', null), f.name))
  );
  return h(
    'div',
    { id: 'tutorial', class: 'overlay' },
    h(
      'div',
      { class: 'card tutorial-card' },
      h('h2', null, firstTime ? '出发前，先把手放好' : '指法卡'),
      h('div', { class: 'tutorial-body' }, kb, legend),
      h(
        'ol',
        { class: 'steps' },
        h('li', null, h('b', null, '食指放在 F 和 J 上'), '——这两个键上有一条小凸起，摸得到。其它手指依次排开，每个手指管一种颜色的键。'),
        h('li', null, h('b', null, '眼睛看路牌，别看手'), '——路牌上亮着的字母就是要敲的键，屏幕下方的小键盘会告诉你用哪根手指。'),
        h('li', null, h('b', null, '打一个字母，车往前冲一段'), '，停手车就停，打错会掉一点速度。路牌没打完，车就停在闸前；打完道闸就抬起。最后一个字母打完后冲过终点，比对手先到就赢！'),
        h(
          'li',
          null,
          h('b', null, '路牌是小写，键盘是大写'),
          '——按同一个字母的键就行，不用按 Shift。路牌上头上有点的是小写 i，按 ',
          h('i', { class: 'key mini f-' + FINGER_OF.i }, 'I'),
          ' 键；底下有一撇小勾的是小写 l，按 ',
          h('i', { class: 'key mini f-' + FINGER_OF.l }, 'L'),
          ' 键，别认错。'
        )
      ),
      h('div', { class: 'row' }, onClose ? h('button', { class: 'btn', id: 'btn-tutorial-close', onclick: onClose }, '关闭') : '', h('button', { class: 'btn primary', id: 'btn-tutorial-start', onclick: onStart }, firstTime ? '知道了，出发！' : '继续'))
    )
  );
}

// 只画一排键的工具（别处复用）
export { keySpans };
