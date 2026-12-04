// 目录页：漂浮的字母方块 + 五张课程卡片 + 星星。
import { h, rich, starsHtml } from '../ui.js';
import { COLORS } from '../theme.js';

const CHARS = ['a', '+', 'b', 'x', '×', 'c', 's', '−', 'v', 'n', '÷', 't'];

export function createHome({ stage, topbar, panel, list, store, audio, debug }) {
  let soundBtn = null;
  soundBtn = h('button', {
    class: 'btn small',
    id: 'sound',
    type: 'button',
    onclick: () => {
      audio.setEnabled(!audio.state.enabled);
      audio.play('click');
      soundBtn.textContent = audio.state.enabled ? '🔊 声音' : '🔇 声音';
    },
  }, audio.state.enabled ? '🔊 声音' : '🔇 声音');
  topbar.replaceChildren(
    h('div', { class: 'brand' }, h('span', {}, 'Three.js · 3D 小课堂'), h('b', {}, '五年级数学')),
    h('div', { class: 'spacer' }),
    soundBtn);

  // ---------- 3D：字母和运算符号方块围成一圈漂浮 ----------
  const g = stage.group('letters');
  CHARS.forEach((ch, i) => {
    const m = /[a-z]/.test(ch) ? stage.glyph(ch, 1.0) : stage.glyph(ch, 0.8, COLORS.dark);
    const ang = ((i + 0.5) / CHARS.length) * Math.PI * 2; // 错开半个，左右两端不正好卡着方块
    m.userData.home = [Math.cos(ang) * 5.3, 1.7 + Math.sin(i * 1.7) * 0.35, Math.sin(ang) * 3.4];
    m.position.set(...m.userData.home);
    m.userData.phase = i * 0.9;
    m.userData.boost = 0;
    g.add(m);
  });
  stage.tick((dt, t) => {
    for (const m of g.children) {
      const [x, y, z] = m.userData.home;
      m.userData.boost = Math.max(0, m.userData.boost - dt * 2.2);
      m.position.y = y + Math.sin(t * 1.4 + m.userData.phase) * 0.22 + Math.sin(Math.min(1, m.userData.boost) * Math.PI) * 0.9;
      m.position.x = x;
      m.position.z = z;
      m.rotation.y = Math.sin(t * 0.7 + m.userData.phase) * 0.5;
      m.rotation.x = Math.cos(t * 0.5 + m.userData.phase) * 0.15;
    }
  });
  const pulse = (ch) => {
    const m = g.children.find((c) => c.userData.glyph === ch);
    if (m) m.userData.boost = 1;
  };
  for (const m of g.children) m.userData.glyph = CHARS[g.children.indexOf(m)];
  stage.setCamera({ pos: [0, 9.5, 13.5], target: [0, 1.3, 0] });

  // ---------- 课程卡片 ----------
  const ids = list.map((l) => l.id);
  const total = h('p', { class: 'home-total' });
  const paint = () => {
    total.innerHTML = `已经拿到 ${store.total(ids)} / ${ids.length * 3} 颗星 · 拖动右边的画面可以转动`;
  };
  const cards = list.map((l) =>
    h('button', {
      class: 'lesson-card',
      type: 'button',
      style: `--c:${l.color}`,
      dataset: { href: `${l.id}.html` },
      onclick: () => {
        audio.play('click');
        window.location.href = `${l.id}.html`;
      },
      onmouseenter: () => pulse(l.letters[0]),
    },
      h('span', { class: 'num' }, String(l.num)),
      h('span', {}, h('div', { class: 'name', html: rich(l.title) }), h('div', { class: 'sub' }, l.subtitle)),
      h('span', { class: 'stars', html: starsHtml(store.stars(l.id)) })));
  panel.replaceChildren(
    h('section', { class: 'card home', id: 'card' },
      h('div', { class: 'home-head' },
        h('div', { class: 'kicker' }, '五年级数学 · 用字母表示数'),
        h('h1', {}, '用字母表示数量关系'),
        h('p', {}, '5 节 3D 小课，每课几分钟。先拖一拖、看一看，再做几道小练习。')),
      h('div', { class: 'lesson-list' }, cards),
      total));
  paint();

  return {
    page: 'home',
    start() {},
    refresh: paint,
    state: () => ({
      page: 'home',
      mode: 'home',
      cards: cards.length,
      stars: Object.fromEntries(ids.map((id) => [id, store.stars(id)])),
      scene: stage.stats(),
      lastError: debug.lastError,
    }),
    stage,
    store,
  };
}
