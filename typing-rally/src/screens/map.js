// 选关地图：顶栏（指法卡、车库、设置、金币）+ 四个大关卡片，每张卡片里 6 个关卡按钮。
import { h, starsHtml, coinEl, RIVAL_EMOJI } from '../ui.js';
import { STAGES, levelName, levelTitle } from '../data/levels.js';

export function renderMap({ store, onSelect, onGarage, onSettings, onTutorial }) {
  const el = h('div', { id: 'map', class: 'screen map' });
  const top = h(
    'div',
    { class: 'topbar' },
    h('div', { class: 'brand' }, h('span', { class: 'logo' }, '🏁'), h('b', null, '打字拉力赛')),
    h(
      'div',
      { class: 'top-actions' },
      h('button', { class: 'btn', id: 'btn-tutorial', onclick: onTutorial }, '🖐 指法卡'),
      h('button', { class: 'btn', id: 'btn-garage', onclick: onGarage }, '🚗 车库'),
      h('button', { class: 'btn icon', id: 'btn-settings', onclick: onSettings, title: '设置' }, '⚙️'),
      coinEl(store.coins(), 'coins big')
    )
  );
  const stages = h('div', { class: 'stages' });
  for (const s of STAGES) {
    const total = s.levels.reduce((n, l) => n + store.stars(l.id), 0);
    stages.append(
      h(
        'div',
        { class: 'stage', dataset: { stage: String(s.id) } },
        h(
          'div',
          { class: 'stage-head' },
          h('div', { class: 'stage-name' }, h('b', null, s.name), h('span', null, s.sceneName)),
          h('div', { class: 'stage-rival' }, h('span', { class: 'emoji' }, RIVAL_EMOJI[s.rival.car]), h('span', null, `对手：${s.rival.name}`)),
          h('div', { class: 'stage-stars' }, '★ ', h('b', null, String(total)), ' / 18')
        ),
        h(
          'div',
          { class: 'levels' },
          s.levels.map((l) => {
            const unlocked = store.unlocked(l.id);
            const stars = store.stars(l.id);
            return h(
              'button',
              {
                class: 'lvl' + (unlocked ? '' : ' locked') + (l.boss ? ' boss' : '') + (unlocked && stars === 0 ? ' new' : ''),
                id: 'lvl-' + l.id,
                dataset: { id: l.id, unlocked: unlocked ? '1' : '0' },
                title: unlocked ? levelTitle(l) : '先通过上一关',
                onclick: () => unlocked && onSelect(l.id),
              },
              h('span', { class: 'num' }, l.boss ? '👑' : String(l.index + 1)),
              h('span', { class: 'stars', html: unlocked ? starsHtml(stars) : '🔒' }),
              // 格子里已经有关号了，只写练什么；完整说法放在悬停提示里
              h('span', { class: 'hint' }, unlocked ? levelName(l) : '未解锁')
            );
          })
        )
      )
    );
  }
  el.append(top, h('div', { class: 'map-body' }, stages), h('div', { class: 'map-foot' }, '点亮着的关卡开始比赛 · 打字用键盘，菜单用鼠标'));
  return el;
}
