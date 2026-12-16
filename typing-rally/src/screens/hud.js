// 比赛中的界面：顶栏（暂停、关卡名、进度条、金币）、路牌（从远处飞进来的牌子）、连击、倒计时、提示横幅。
import { h, keySpans, hanziSpans } from '../ui.js';
import { FINGER_OF } from '../util.js';
import { levelTitle } from '../data/levels.js';

export function createHud({ onPause }) {
  const title = h('b', { id: 'hud-title' });
  const sub = h('span', { id: 'hud-sub' });
  const markerMe = h('span', { class: 'marker me', id: 'prog-me' }, '🚗');
  const markerRival = h('span', { class: 'marker rival', id: 'prog-rival' }, '🚚');
  const coins = h('b', { id: 'hud-coins' }, '0');
  const comboN = h('b', { id: 'combo-n' }, '0');
  const combo = h('div', { id: 'combo', class: 'combo hidden' }, '🔥 连击 ×', comboN);
  const signs = h('div', { id: 'signs', class: 'signs' });
  const announce = h('div', { id: 'announce', class: 'announce hidden' });
  const caps = h('div', { id: 'banner-caps', class: 'banner hidden' }, '🔓 大写锁定开着，按一下 Caps Lock 关掉');
  const ime = h('div', { id: 'banner-ime', class: 'banner hidden' }, '⌨️ 请切到英文输入法（按 Caps Lock 或 Control + 空格）');
  const practice = h('div', { id: 'hud-practice', class: 'pill hidden' }, '🎯 只练打错的 · 没有对手');
  const el = h(
    'div',
    { id: 'hud', class: 'screen hud hidden' },
    h(
      'div',
      { class: 'hud-top' },
      h('button', { class: 'btn icon', id: 'btn-pause', title: '暂停（Esc）', onclick: onPause }, '⏸'),
      h('div', { class: 'hud-level' }, title, sub),
      h('div', { class: 'progress' }, h('div', { class: 'track' }, markerRival, markerMe, h('span', { class: 'flag' }, '🏁'))),
      h('div', { class: 'hud-coins' }, h('i', { class: 'coin' }), coins),
      practice
    ),
    combo,
    signs,
    announce,
    caps,
    ime
  );

  let announceTimer = null;
  let signEls = [];
  let popTimer = null;

  // 一块路牌的板面：字母 / 英文单词 + 中文 / 汉字 + 拼音 + 要敲的字母
  function boardEl(sign, t) {
    const board = h('div', { class: 'board' });
    if (sign.kind === 'letters') board.append(h('div', { class: 'txt letter' }, keySpans(sign.text, t.pos)));
    else if (sign.kind === 'en') {
      board.append(h('div', { class: 'txt' }, keySpans(sign.text, t.pos)), h('div', { class: 'sub' }, sign.label.zh));
    } else {
      board.append(h('div', { class: 'hanzi' }, hanziSpans(sign.label, t.pos)), h('div', { class: 'txt keys' }, keySpans(sign.text, t.pos)));
    }
    return board;
  }

  const api = {
    el,
    show() {
      el.classList.remove('hidden');
    },
    hide() {
      el.classList.add('hidden');
      signs.replaceChildren();
      signEls = [];
      announce.classList.add('hidden');
    },
    setLevel(level, { practice: isPractice = false, rivalEmoji = '🚚' } = {}) {
      title.textContent = `${level.stageName} · 第 ${level.index + 1} 关${level.boss ? '（Boss）' : ''}`;
      sub.textContent = `${level.sceneName} · 对手：${level.rival.name} · ${levelTitle(level)}`;
      markerRival.textContent = rivalEmoji;
      practice.classList.toggle('hidden', !isPractice);
      markerRival.classList.toggle('hidden', isPractice);
      coins.textContent = '0';
      combo.classList.add('hidden');
    },
    progress(me, rival) {
      markerMe.style.left = `${(Math.max(0, Math.min(1, me)) * 100).toFixed(2)}%`;
      markerRival.style.left = `${(Math.max(0, Math.min(1, rival)) * 100).toFixed(2)}%`;
    },
    coins(n) {
      coins.textContent = String(n);
    },
    combo(n) {
      comboN.textContent = String(n);
      if (n >= 3) {
        combo.classList.remove('hidden', 'pop');
        void combo.offsetWidth;
        combo.classList.add('pop');
      } else combo.classList.add('hidden');
    },
    announce(text, cls = '', ms = 900) {
      announce.textContent = text;
      announce.className = 'announce ' + cls;
      clearTimeout(announceTimer);
      if (cls !== 'count') announceTimer = setTimeout(() => announce.classList.add('hidden'), ms);
    },
    // 把小写 l 认成了大写 I（或反过来）。ch 是现在该敲的字母。
    // 只用键帽来说（要按 L，不是 I）：带小勾的小写 l 本身看着就像大写 L，拿它做例字反而说不清
    hint(ch, ms = 1800) {
      clearTimeout(announceTimer);
      announce.className = 'announce hint';
      const other = ch === 'l' ? 'i' : 'l';
      announce.replaceChildren('要按 ', h('i', { class: `key f-${FINGER_OF[ch]}` }, ch.toUpperCase()), ' 键，不是 ', h('i', { class: `key wrong f-${FINGER_OF[other]}` }, other.toUpperCase()), ' 键');
      announceTimer = setTimeout(() => announce.classList.add('hidden'), ms);
    },
    banners({ caps: capsOn, ime: imeOn }) {
      caps.classList.toggle('hidden', !capsOn);
      ime.classList.toggle('hidden', !imeOn);
    },
    // 新的一道闸：路牌从远处（from：屏幕像素坐标）飞到路牌区
    showGate(gate, from) {
      signs.replaceChildren();
      signs.dataset.n = String(gate.signs.length);
      signEls = gate.signs.map((t) => {
        const s = h('div', { class: 'sign' + (t.golden ? ' golden' : '') }, boardEl(t, t), h('div', { class: 'lock' }, '👇 先打我'));
        signs.append(s);
        return s;
      });
      if (from) {
        for (const s of signEls) {
          const r = s.getBoundingClientRect();
          s.style.transform = `translate(${(from.x - (r.left + r.width / 2)).toFixed(0)}px, ${(from.y - (r.top + r.height / 2)).toFixed(0)}px) scale(0.12)`;
          s.style.opacity = '0';
        }
        void signs.offsetWidth;
      }
      for (const s of signEls) {
        s.classList.add('in');
        s.style.transform = '';
        s.style.opacity = '';
      }
    },
    // 每敲一个键之后刷新板面
    updateSigns(gate, locked) {
      if (!gate) return;
      gate.signs.forEach((t, i) => {
        const s = signEls[i];
        if (!s) return;
        s.querySelector('.board').replaceWith(boardEl(t, t));
        const isLocked = t === locked;
        s.classList.toggle('locked', isLocked);
        s.classList.toggle('done', t.done);
        s.querySelector('.lock').textContent = isLocked ? '👉 在打这块' : '👇 先打我';
      });
    },
    popSigns() {
      for (const s of signEls) {
        s.classList.remove('in');
        s.classList.add('pop');
      }
      // 飞走之后从 DOM 里拿掉
      clearTimeout(popTimer);
      popTimer = setTimeout(() => {
        for (const s of signEls) if (s.classList.contains('pop')) s.remove();
        signEls = signEls.filter((s) => !s.classList.contains('pop'));
      }, 420);
    },
    clearSigns() {
      signs.replaceChildren();
      signEls = [];
    },
    flashMiss() {
      for (const s of signEls) {
        if (!s.classList.contains('locked') && signEls.length > 1) continue;
        s.classList.remove('err');
        void s.offsetWidth;
        s.classList.add('err');
      }
    },
  };
  return api;
}
