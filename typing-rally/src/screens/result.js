// 结算：输赢、星星、金币、成绩单（正确率、速度、最长连击、最容易打错的键）、接下来做什么。
import { h, fmtTime, fmtPct } from '../ui.js';
import { FINGER_OF, FINGERS } from '../util.js';

export function renderResult({ result, reward, level, rivalName, hasNext, onRetry, onPractice, onNext, onMap, onStar }) {
  const isPractice = result.practice;
  const title = isPractice ? '🎯 练习完成' : result.win ? (reward && reward.firstClear ? '🏆 过关啦！' : '✅ 又赢了一次') : '💨 对手先到终点了';
  const sub = isPractice
    ? '这些词再练几遍就熟了'
    : result.win
      ? `比${rivalName}先到了终点，漂亮！`
      : `${rivalName}先到了终点。别灰心，眼睛看路牌、手指记住位置，再来一次一定行！`;

  const typed = result.correct + result.wrong; // 一个键都没敲时，正确率显示"—"，提示也换成怎么开始
  // 最容易打错的键（前三个）
  const wrongs = Object.entries(result.keyErrors)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);
  // 一个键都没敲就输了的时候，不说"一个都没错"，改成告诉他怎么开始
  const wrongRow = h('div', { class: 'stat' }, h('span', null, typed ? '最容易打错' : '小提示'), h(
    'div',
    { class: 'wrong-keys' },
    !typed
      ? h('b', { class: 'good' }, '路牌上亮着的字母，照着敲就行')
      : wrongs.length
        ? wrongs.map(([ch, n]) => h('span', { class: 'wkey' }, h('i', { class: `key f-${FINGER_OF[ch]}`, title: FINGERS[FINGER_OF[ch]].name }, ch.toUpperCase()), `×${n}`, h('small', null, FINGERS[FINGER_OF[ch]].short)))
        : h('b', { class: 'good' }, '一个都没错！')
  ));

  const coinLine = [];
  if (!isPractice && reward) {
    if (reward.coins > 0) coinLine.push(`+${reward.coins} 金币`);
    const parts = [];
    if (reward.firstClear) parts.push(`首次通关 ${result.stars} 星`);
    else if (result.win) parts.push('再次通关');
    if (reward.goldenCoins) parts.push(`金色路牌 +${reward.goldenCoins}`);
    if (parts.length) coinLine.push(parts.join(' · '));
  }

  const stars = h('div', { class: 'big-stars' }, [0, 1, 2].map((i) => h('span', { class: 'star' + (i < result.stars ? '' : ' off'), dataset: { i: String(i) } }, '★')));
  const card = h(
    'div',
    { class: 'card result-card' + (result.win || isPractice ? '' : ' lose') },
    h('h2', { id: 'result-title' }, title),
    h('p', { class: 'sub' }, sub),
    isPractice ? '' : stars,
    coinLine.length ? h('div', { class: 'coin-line' }, h('i', { class: 'coin' }), coinLine.join('　')) : '',
    h(
      'div',
      { class: 'stats' },
      h('div', { class: 'stat' }, h('span', null, '正确率'), h('b', null, typed ? fmtPct(result.accuracy) : '—')),
      h('div', { class: 'stat' }, h('span', null, '速度'), h('b', null, `${Math.round(result.kpm)} 个/分钟`)),
      h('div', { class: 'stat' }, h('span', null, '最长连击'), h('b', null, `${result.maxCombo} 下`)),
      h('div', { class: 'stat' }, h('span', null, '用时'), h('b', null, fmtTime(result.time))),
      wrongRow
    ),
    h(
      'div',
      { class: 'row result-actions' },
      h('button', { class: 'btn', id: 'btn-retry', onclick: onRetry }, '再来一次'),
      !isPractice && result.mistakes.length ? h('button', { class: 'btn', id: 'btn-practice', onclick: onPractice }, '只练打错的') : '',
      isPractice ? h('button', { class: 'btn primary', id: 'btn-race', onclick: onRetry }, '再去比一次') : '',
      !isPractice && result.win && hasNext ? h('button', { class: 'btn primary', id: 'btn-next', onclick: onNext }, '下一关 ▶') : '',
      h('button', { class: 'btn', id: 'btn-map', onclick: onMap }, '回地图')
    )
  );
  const el = h('div', { id: 'result', class: 'overlay' }, card);
  // 星星一颗一颗亮起来
  if (!isPractice && result.stars > 0) {
    [...stars.querySelectorAll('.star:not(.off)')].forEach((s, i) => {
      s.classList.add('wait');
      setTimeout(() => {
        s.classList.remove('wait');
        if (onStar) onStar(i);
      }, 350 + i * 320);
    });
  }
  return el;
}
