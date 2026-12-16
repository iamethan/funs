// 各个界面：主菜单、星图、机库、自由练习、玩法说明、设置、关卡说明卡、暂停、结算、确认框、提示条。
import { LEVELS, TIERS } from './config.js';
import { SHIPS } from './ships.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const starStr = (n, max = 3) => Array.from({ length: max }, (_, i) => `<span class="${i < n ? '' : 'off'}">★</span>`).join('');
const pct = (x) => `${Math.round(x * 100)}%`;
const TIER_COLOR = ['#6a3df5', '#0e8a78', '#9a1f7a', '#b5461a'];

export function createScreens({ store, audio, app }) {
  const el = {
    home: $('home'), map: $('map'), hangar: $('hangar'), practice: $('practice'), help: $('help'), settings: $('settings'),
    intro: $('intro'), pause: $('pause'), result: $('result'), confirm: $('confirm'),
  };
  let current = 'home';
  let introFrom = 'home';
  let introLevel = null;
  let hangarSel = store.selectedShip().id;
  let confirmCb = null;
  let toastTimer = null;

  function show(name) {
    current = name;
    for (const k in el) el[k].classList.toggle('hidden', k !== name);
    if (name === 'home') refreshHome();
    if (name === 'map') buildMap();
    if (name === 'hangar') buildHangar();
    if (name === 'settings') buildSettings();
    if (app.screenChanged) app.screenChanged(name);
  }
  function hideAll() { for (const k in el) el[k].classList.add('hidden'); }
  function overlay(name) { return !el[name].classList.contains('hidden'); }

  function toast(text, ms = 1800) {
    const t = $('toast');
    t.textContent = text;
    t.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), ms);
  }
  function confirm(text, cb) {
    confirmCb = cb;
    $('confirmText').textContent = text;
    el.confirm.classList.remove('hidden');
  }

  // ---------- 主菜单 ----------
  function refreshHome() {
    const n = store.currentLevel();
    const lv = LEVELS[n - 1];
    const done = store.stars(n) > 0;
    $('startSub').textContent = done ? `全部通关啦！再打一次第 ${n} 关` : `继续：第 ${n} 关 · ${lv.name}`;
    $('homeStars').textContent = store.totalStars();
    $('homeShips').textContent = store.ownedShips().length;
    $('hangarSub').textContent = `${store.ownedShips().length} / 8`;
  }

  // ---------- 星图 ----------
  function buildMap() {
    const wrap = $('mapTiers');
    wrap.innerHTML = '';
    const cur = store.currentLevel();
    TIERS.forEach((t, ti) => {
      const levels = LEVELS.filter((l) => l.tier === ti);
      const stars = levels.reduce((a, l) => a + store.stars(l.n), 0);
      const row = document.createElement('div');
      row.className = 'tier-row';
      row.style.setProperty('--tc', t.colors.a);
      row.innerHTML = `<div class="tier-head"><h3>${t.name}</h3><span>⭐ ${stars} / 24</span></div>`;
      const grid = document.createElement('div');
      grid.className = 'tier-levels';
      levels.forEach((l) => {
        const unlocked = store.isUnlocked(l.n);
        const b = document.createElement('button');
        b.className = `lvl${l.boss ? ' boss' : ''}${unlocked ? '' : ' locked'}${l.n === cur && store.stars(l.n) === 0 ? ' current' : ''}`;
        b.id = `lvl-${l.n}`;
        b.dataset.n = String(l.n);
        b.title = unlocked ? `第 ${l.idx + 1} 关 · ${l.name}` : '先通过上一关';
        b.innerHTML = `<span class="num">${unlocked ? (l.boss ? '👾' : l.idx + 1) : '🔒'}</span><span class="stars">${starStr(store.stars(l.n))}</span>`;
        b.addEventListener('click', () => {
          if (!unlocked) { toast('先通过上一关才能解锁哦'); return; }
          openIntro(l, 'map');
        });
        grid.appendChild(b);
      });
      row.appendChild(grid);
      wrap.appendChild(row);
    });
    $('mapStars').textContent = store.totalStars();
  }

  // ---------- 关卡说明卡 ----------
  function openIntro(level, from) {
    introFrom = from;
    introLevel = level;
    const rec = store.levelRec(level.n);
    $('introTier').textContent = TIERS[level.tier].name;
    $('introTier').style.background = TIER_COLOR[level.tier];
    $('introTitle').textContent = `第 ${level.idx + 1} 关 · ${level.name}`;
    const teach = level.teach || '';
    $('introTeach').innerHTML = /^[a-zA-Z]+$/.test(teach)
      ? teach.split('').map((c) => `<span class="keycap">${c.toUpperCase()}</span>`).join('')
      : teach.split('·').map((s) => `<span class="word">${esc(s.trim())}</span>`).join('');
    $('introTip').textContent = level.tip;
    $('introBest').innerHTML = rec
      ? `${starStr(rec.stars)} <small class="rec">最佳：${Math.round(rec.kpm)} 键/分 · ${pct(rec.accuracy)}</small>`
      : '<span class="off">第一次挑战</span>';
    show('intro');
  }

  // ---------- 机库 ----------
  function buildHangar() {
    const list = $('shipList');
    list.innerHTML = '';
    const using = store.selectedShip().id;
    SHIPS.forEach((s) => {
      const owned = store.isShipOwned(s.id);
      const card = document.createElement('button');
      card.className = `ship-card${s.id === hangarSel ? ' selected' : ''}${owned ? '' : ' locked'}`;
      card.id = `ship-${s.id}`;
      card.dataset.ship = s.id;
      card.style.setProperty('--sc', s.style.hull);
      card.innerHTML = `<div class="ship-chip">${owned ? '🚀' : '🔒'}</div><b>${s.name}</b><small>${owned ? (s.id === using ? '使用中' : '已拥有') : s.how}</small>`;
      card.addEventListener('click', () => { hangarSel = s.id; buildHangar(); });
      list.appendChild(card);
    });
    const s = SHIPS.find((x) => x.id === hangarSel) || SHIPS[0];
    const owned = store.isShipOwned(s.id);
    $('shipName').textContent = s.name;
    $('shipHow').textContent = owned ? (s.id === using ? '正在使用这艘飞船。' : '已拥有，点“选用”换成它。') : `解锁条件：${s.how}`;
    const btn = $('btnSelectShip');
    btn.disabled = !owned || s.id === using;
    btn.textContent = s.id === using ? '使用中' : '选用';
    if (app.previewShip) app.previewShip(s.id);
  }

  // ---------- 设置 ----------
  function buildSettings() {
    const s = store.settings();
    $('tglMusic').setAttribute('aria-pressed', String(s.music));
    $('tglSfx').setAttribute('aria-pressed', String(s.sfx));
  }

  // ---------- 结算 ----------
  function showResult({ won, level, summary, newBest, unlocked, next }) {
    const practice = !!level.practice;
    $('resultTitle').textContent = practice ? '练习结束！' : won ? (['通关啦！', '太棒了！', '完美守卫！'][summary.stars - 1] || '通关！') : '别灰心，再来一次！';
    $('resultStars').innerHTML = practice ? '' : Array.from({ length: 3 }, (_, i) => `<span class="${i < summary.stars ? '' : 'off'}" style="animation-delay:${0.25 + i * 0.3}s">★</span>`).join('');
    if (won && !practice) for (let i = 0; i < summary.stars; i++) setTimeout(() => audio.sfx('star', i), 250 + i * 300);
    const ul = $('resultUnlock');
    if (unlocked && unlocked.length) {
      ul.classList.remove('hidden');
      ul.innerHTML = `🚀 解锁新飞船：${unlocked.map((s) => s.name).join('、')}！`;
      setTimeout(() => audio.sfx('unlock'), 1100);
    } else ul.classList.add('hidden');
    $('resultStats').innerHTML = [
      ['准确率', pct(summary.accuracy)],
      ['速度', `${Math.round(summary.kpm)}<small> 键/分</small>`],
      ['最大连击', String(summary.maxCombo)],
      ['得分', `${summary.score}${newBest ? '<span class="newbest">新纪录</span>' : ''}`],
    ].map(([k, v]) => `<div class="stat"><span>${k}</span><b>${v}</b></div>`).join('');
    $('btnNext').classList.toggle('hidden', !(won && next));
    $('btnRetry').textContent = practice ? '再练一次' : '再打一次';
    $('btnResultBack').textContent = practice ? '回主菜单' : '回星图';
    show('result');
  }

  // ---------- 按钮接线 ----------
  $('btnStart').addEventListener('click', () => openIntro(LEVELS[store.currentLevel() - 1], 'home'));
  $('btnMap').addEventListener('click', () => show('map'));
  $('btnPractice').addEventListener('click', () => show('practice'));
  $('btnHangar').addEventListener('click', () => { hangarSel = store.selectedShip().id; show('hangar'); });
  $('btnHelp').addEventListener('click', () => show('help'));
  $('btnSettings').addEventListener('click', () => show('settings'));
  $('btnMapBack').addEventListener('click', () => show('home'));
  $('btnPracticeBack').addEventListener('click', () => show('home'));
  $('btnHelpBack').addEventListener('click', () => { store.markHelpSeen(); show('home'); });
  $('btnHelpOk').addEventListener('click', () => { store.markHelpSeen(); show('home'); });
  $('btnSettingsBack').addEventListener('click', () => show('home'));
  $('btnHangarBack').addEventListener('click', () => show('home'));
  $('btnIntroBack').addEventListener('click', () => show(introFrom));
  $('btnGo').addEventListener('click', () => { if (introLevel) app.startLevel(introLevel); });
  $('btnPause').addEventListener('click', () => app.pause());
  $('btnResume').addEventListener('click', () => app.resume());
  $('btnRestart').addEventListener('click', () => app.restart());
  $('btnQuit').addEventListener('click', () => app.quit());
  $('btnNext').addEventListener('click', () => app.nextLevel());
  $('btnRetry').addEventListener('click', () => app.restart());
  $('btnResultBack').addEventListener('click', () => app.quit());
  $('btnSelectShip').addEventListener('click', () => {
    if (store.selectShip(hangarSel)) { app.setShip(); buildHangar(); toast(`已选用 ${store.selectedShip().name}`); }
  });
  $('btnReset').addEventListener('click', () => confirm('确定要重置全部进度吗？所有星星和飞船都会清零，这个操作不能撤销。', () => {
    store.reset();
    hangarSel = store.selectedShip().id;
    app.setShip();
    show('settings');
    toast('进度已重置');
  }));
  $('btnConfirmYes').addEventListener('click', () => { el.confirm.classList.add('hidden'); if (confirmCb) confirmCb(); confirmCb = null; });
  $('btnConfirmNo').addEventListener('click', () => { el.confirm.classList.add('hidden'); confirmCb = null; });
  // 所有按钮点击都有声音；首次点击解锁音频
  document.addEventListener('click', (e) => {
    audio.unlock();
    if (e.target.closest('button')) audio.sfx('click');
  });
  $('tglMusic').addEventListener('click', () => { const v = !store.settings().music; store.setSetting('music', v); audio.setMusic(v); buildSettings(); });
  $('tglSfx').addEventListener('click', () => { const v = !store.settings().sfx; store.setSetting('sfx', v); audio.setSfx(v); buildSettings(); });
  // 自由练习按钮
  const plist = $('practiceList');
  TIERS.forEach((t, i) => {
    const b = document.createElement('button');
    b.className = 'btn';
    b.id = `practice-${i}`;
    b.style.background = `linear-gradient(180deg, ${t.colors.a}, ${t.colors.b})`;
    b.innerHTML = `<span class="big">${t.short}练习</span><small>${['asdf jkl', 'cat · dog', '猫 māo', '你好 nihao'][i]}</small>`;
    b.addEventListener('click', () => app.startPractice(i));
    plist.appendChild(b);
  });

  return { show, hideAll, overlay, openIntro, showResult, toast, confirm, refreshHome, buildHangar, get current() { return current; } };
}
