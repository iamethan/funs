// 游戏 HUD：心、进度、连击、得分、Boss 血条、当前输入条、屏幕键盘和小手、飘字。
import { FINGER_OF, FINGERS, ROWS, HOME_KEYS } from './keyboard.js';
import { MAX_HEARTS, TIERS } from './config.js';

const HEART_SVG = '<svg viewBox="0 0 24 24"><path fill="#ff4d6d" d="M12 21s-7.5-4.6-10-9.2C.4 8.6 2.3 4 6.5 4 9 4 11 5.5 12 7c1-1.5 3-3 5.5-3 4.2 0 6.1 4.6 4.5 7.8C19.5 16.4 12 21 12 21z"/></svg>';
const fingerColor = (id) => (FINGERS.find((f) => f.id === id) || {}).color || '#fff';

function handSvg(hand) {
  const f = (id, x, y, w, h) => `<g class="finger" data-f="${hand}-${id}" style="--fc:${fingerColor(id)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w / 2}"/></g>`;
  return `<svg class="hand" viewBox="0 0 120 160" aria-hidden="true">${f('pinky', 4, 46, 22, 64)}${f('ring', 30, 22, 24, 88)}${f('middle', 58, 10, 24, 100)}${f('index', 86, 26, 24, 84)}<g class="thumb"><rect x="96" y="104" width="40" height="22" rx="11" transform="rotate(-40 96 104)"/></g><rect class="palm" x="4" y="96" width="106" height="58" rx="24"/></svg>`;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// 把一段文字按进度拆成 已打 / 下一个 / 其余 三段
function progressSpans(text, typed) {
  const chars = Array.from(text);
  let html = '';
  chars.forEach((c, i) => {
    if (i < typed) html += `<span class="ib-done">${esc(c)}</span>`;
    else if (i === typed) html += `<span class="ib-next">${esc(c)}</span>`;
    else html += `<span class="ib-rest">${esc(c)}</span>`;
  });
  return html;
}

export function createHud({ input }) {
  const $ = (id) => document.getElementById(id);
  const hud = $('hud'), heartsEl = $('hearts'), tierEl = $('hudTier'), nameEl = $('hudName');
  const progressEl = $('progress').firstElementChild, progressText = $('progressText');
  const bossWrap = $('bossWrap'), bossHp = $('bossHp'), bossCharge = $('bossCharge');
  const comboEl = $('combo'), scoreEl = $('score');
  const ib = $('inputbar'), ibContent = $('ibContent'), kb = $('kb'), handL = $('handL'), handR = $('handR');
  const announceEl = $('announce'), vignette = $('vignette');

  // ---------- 屏幕键盘 ----------
  const keyEls = {};
  for (const r of ROWS) {
    const row = document.createElement('div');
    row.className = 'kb-row';
    for (const k of r.keys) {
      const el = document.createElement('div');
      el.className = `key f-${FINGER_OF[k].slice(2)}${HOME_KEYS.includes(k) ? ' home' : ''}`;
      el.dataset.key = k;
      el.textContent = k;
      row.appendChild(el);
      keyEls[k] = el;
    }
    kb.appendChild(row);
  }
  handL.innerHTML = handSvg('l');
  handR.innerHTML = handSvg('r');
  const fingerEls = {};
  hud.querySelectorAll('.finger').forEach((g) => { fingerEls[g.dataset.f] = g; });

  input.onPhysical((k, down) => { const el = keyEls[k]; if (el) el.classList.toggle('down', down); });

  const flashTimers = {};
  function flash(k, cls, ms) {
    const el = keyEls[k];
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth; // 重新触发动画
    el.classList.add(cls);
    clearTimeout(flashTimers[k + cls]);
    flashTimers[k + cls] = setTimeout(() => el.classList.remove(cls), ms);
  }

  // ---------- 状态 ----------
  const hintEl = $('hint');
  let last = { hearts: -1, score: -1, combo: -1, destroyed: -1, spawned: -1, barKey: '', kbKey: '', bossKey: '', phase: '' };
  let bossTotal = 0;

  function reset(st) {
    last = { hearts: -1, score: -1, combo: -1, destroyed: -1, spawned: -1, barKey: '', kbKey: '', bossKey: '', phase: '' };
    tierEl.textContent = st.level.practice ? '自由练习' : TIERS[st.level.tier].name;
    nameEl.textContent = st.level.practice ? st.level.name : `第 ${st.level.idx + 1} 关 · ${st.level.name}`;
    tierEl.style.background = tierColor(st.level.tier);
    bossTotal = st.boss ? st.boss.total : 0;
    hintEl.classList.add('hidden');
    bossWrap.classList.toggle('hidden', !st.boss);
    // Boss 关用母舰血条代替普通进度条
    progressEl.parentElement.classList.toggle('hidden', !!st.boss);
    progressText.classList.toggle('hidden', !!st.boss);
    bossHp.innerHTML = Array.from({ length: bossTotal }, () => '<i></i>').join('');
    heartsEl.classList.toggle('hidden', st.hearts === null);
  }
  function tierColor(t) {
    return ['#6a3df5', '#0e8a78', '#9a1f7a', '#b5461a'][t] || '#333';
  }

  function renderHearts(n, prev) {
    heartsEl.innerHTML = Array.from({ length: MAX_HEARTS }, (_, i) => `<div class="heart${i >= n ? ' lost' : ''}${prev != null && i === n ? ' pop' : ''}">${HEART_SVG}</div>`).join('');
  }

  function inputBar(st) {
    const locked = st.lockedId != null ? st.targets.find((t) => t.id === st.lockedId) : null;
    let key, html;
    if (!locked || st.phase !== 'playing') {
      key = 'hint';
      html = '<span class="hint">打出流星开头的字母</span>';
      ib.classList.remove('locked');
    } else {
      const item = locked.item;
      key = `${locked.id}|${locked.typed}|${item.kind}`;
      ib.classList.add('locked');
      if (item.kind === 'letter') html = `<span class="ib-done">${esc(item.upper ? item.text.toUpperCase() : item.text)}</span>`;
      else if (item.kind === 'hanzi' || item.kind === 'zh') {
        let off = 0;
        html = `<span class="ib-hanzi">${esc(item.hanzi)}</span><span class="ib-py">${item.py.map((s, i) => { const part = progressSpans(s, Math.max(0, Math.min(item.pl[i].length, locked.typed - off))); off += item.pl[i].length; return part; }).join(' ')}</span>`;
        if (item.hint) html += `<span class="ib-hint">${esc(item.hint)}</span>`;
      } else {
        html = progressSpans(item.text, locked.typed);
        if (item.hint) html += `<span class="ib-hint">${esc(item.hint)}</span>`;
      }
    }
    if (key !== last.barKey) {
      last.barKey = key;
      ibContent.className = `ib-content${key === 'hint' ? ' hint' : ''}`;
      ibContent.innerHTML = html;
    }
    return locked;
  }

  function keyboard(st, locked) {
    const next = locked ? locked.text[locked.typed] : null;
    const cands = locked ? [] : st.candidates.filter((c, i, a) => a.indexOf(c) === i);
    const key = `${next}|${cands.join('')}|${st.phase}`;
    if (key === last.kbKey) return;
    last.kbKey = key;
    for (const k in keyEls) {
      keyEls[k].classList.toggle('next', k === next);
      keyEls[k].classList.toggle('cand', !next && cands.includes(k));
    }
    const finger = next ? FINGER_OF[next] : null;
    for (const id in fingerEls) fingerEls[id].classList.toggle('active', id === finger);
  }

  function update(st) {
    if (!st || !st.level) return;
    if (st.phase !== last.phase) {
      last.phase = st.phase;
      hud.classList.toggle('playing', st.phase === 'playing');
    }
    if (st.hearts !== last.hearts) { if (st.hearts !== null) renderHearts(st.hearts, last.hearts < 0 ? null : last.hearts); last.hearts = st.hearts; }
    if (st.score !== last.score) { scoreEl.textContent = st.score; last.score = st.score; }
    if (st.combo !== last.combo) {
      last.combo = st.combo;
      comboEl.textContent = st.combo >= 2 ? `连击 ×${st.combo}${st.combo >= 25 ? '  ×3' : st.combo >= 10 ? '  ×2' : ''}` : '';
      comboEl.classList.toggle('hidden', st.combo < 2);
      if (st.combo >= 2) { comboEl.classList.remove('pop'); void comboEl.offsetWidth; comboEl.classList.add('pop'); }
    }
    if (st.destroyed !== last.destroyed || st.spawned !== last.spawned) {
      last.destroyed = st.destroyed; last.spawned = st.spawned;
      if (st.boss) {
        progressEl.style.width = `${(st.boss.idx / st.boss.total) * 100}%`;
        progressText.textContent = `母舰 ${st.boss.idx} / ${st.boss.total} 段`;
        Array.from(bossHp.children).forEach((el, i) => el.classList.toggle('done', i < st.boss.idx));
      } else if (st.level.practice) {
        progressEl.style.width = `${Math.min(100, (st.destroyed % 10) * 10)}%`;
        progressText.textContent = `已击碎 ${st.destroyed} 个`;
      } else {
        progressEl.style.width = `${(st.destroyed / st.count) * 100}%`;
        progressText.textContent = `${st.destroyed} / ${st.count}`;
      }
    }
    if (st.boss) {
      const c = st.boss.active ? Math.min(1, st.boss.charge) : 0;
      bossCharge.style.width = `${c * 100}%`;
    }
    const locked = inputBar(st);
    keyboard(st, locked);
  }

  function hit(k) { flash(k, 'hit', 240); hintEl.classList.add('hidden'); } // 按对了就把 l / I 的提示收起来
  function miss(k) { flash(k, 'miss', 300); ib.classList.remove('shake'); void ib.offsetWidth; ib.classList.add('shake'); }

  // 把小写 l 按成了大写 I（或反过来）。ch 是现在该敲的字母。
  // 只用键帽来说（要按 L，不是 I）：带小勾的小写 l 本身看着就像大写 L，拿它做例字反而说不清
  let hintTimer = null;
  function hint(ch) {
    const other = ch === 'l' ? 'i' : 'l';
    const cap = (k, cls) => `<span class="keycap f-${FINGER_OF[k].slice(2)}${cls}">${k.toUpperCase()}</span>`;
    hintEl.innerHTML = `要按 ${cap(ch, '')} 键，不是 ${cap(other, ' wrong')} 键`;
    hintEl.classList.remove('hidden');
    clearTimeout(hintTimer);
    // 自测模式（截图用虚拟时间）里不自动消失，否则截图时早就没了
    if (!document.body.classList.contains('autotest')) hintTimer = setTimeout(() => hintEl.classList.add('hidden'), 1800);
  }

  let announceTimer = null;
  function announce(text, ms = 700) {
    announceEl.textContent = text;
    announceEl.classList.remove('hidden');
    announceEl.style.animation = 'none';
    void announceEl.offsetWidth;
    announceEl.style.animation = '';
    clearTimeout(announceTimer);
    announceTimer = setTimeout(() => announceEl.classList.add('hidden'), ms);
  }
  function flashRed() {
    vignette.classList.add('on');
    setTimeout(() => vignette.classList.remove('on'), 120);
  }

  function show(v) { hud.classList.toggle('hidden', !v); }
  function bottomHeight() { return $('bottom').getBoundingClientRect().height; }
  function topHeight() { return hud.querySelector('.hud-top').getBoundingClientRect().height; }

  return { reset, update, hit, miss, hint, announce, flashRed, show, bottomHeight, topHeight, keyEls };
}
