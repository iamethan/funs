// 页面内自测：#autotest=logic 跑纯逻辑测试；flow 用真实点击和合成按键走完整流程；shot:<画面> 摆好画面供截图。
// 结果写进 #autotest-result（JSON），无头 Chrome 用 --dump-dom 读取。
import { runLogicTests } from './logic-tests.js';
import { createStore } from './store.js';
import { LEVELS, PRACTICE } from './config.js';
import { createGame } from './game.js';
import { HANZI } from './data/words-zh-1.js';
import { ZH_WORDS } from './data/words-zh-2.js';

const $ = (id) => document.getElementById(id);

// 找一个让这一关第一颗流星正好是 letter 的种子（生成器按种子确定）
function seedForFirst(level, letter) {
  for (let seed = 1; seed < 400; seed++) {
    const g = createGame();
    g.start(level, { seed });
    for (let i = 0; i < 400 && g.state().targets.length === 0; i++) g.update(0.1);
    const t = g.state().targets[0];
    if (t && t.text === letter) return seed;
  }
  return 0;
}

// 用给定字体把两个字符各画一次（100 像素字高），数有多少像素不一样。fontA / fontB 形如 "900 Menlo, monospace"（字重 + 字体族，不含字号）
function glyphDiff(fontA, a, fontB, b) {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 200;
  const g = c.getContext('2d');
  // font 简写里字重要在字号前面，否则整条赋值无效（会悄悄退回 10px sans-serif）
  const draw = (font, ch) => {
    const i = font.indexOf(' ');
    g.clearRect(0, 0, 160, 200);
    g.font = `${font.slice(0, i)} 100px ${font.slice(i + 1)}`;
    g.textBaseline = 'alphabetic';
    g.fillStyle = '#000';
    g.fillText(ch, 20, 150);
    return g.getImageData(0, 0, 160, 200).data;
  };
  const pa = draw(fontA, a);
  const pb = draw(fontB, b);
  let diff = 0;
  for (let i = 3; i < pa.length; i += 4) if (pa[i] !== pb[i]) diff += 1;
  return diff;
}
const fontOf = (el) => { const cs = getComputedStyle(el); return `${cs.fontWeight} ${cs.fontFamily}`; };

function writeResult(obj) {
  const pre = $('autotest-result');
  pre.textContent = JSON.stringify(obj);
  pre.classList.remove('hidden');
  pre.style.display = 'block';
}

// 机器人：每 0.5 秒按一个正确的键，直到条件满足
function bot(G, { until, maxSteps = 3000, typeLetters } = {}) {
  const seen = [];
  for (let i = 0; i < maxSteps; i++) {
    const st = G.state();
    if (st.phase === 'won' || st.phase === 'lost' || st.phase === 'ended') return { st, seen };
    if (until && until(st)) return { st, seen };
    const k = st.lockedId != null ? st.next : (st.candidates[0] || null);
    if (k) {
      if (!typeLetters || typeLetters.includes(k)) G.key(k);
      seen.push(k);
    }
    G.settle(0.5);
  }
  return { st: G.state(), seen, timeout: true };
}

function runLogic(G) {
  const results = runLogicTests(() => createStore('typing-guardian-logic-test'));
  const ok = results.every((r) => r.ok);
  writeResult({ ok, mode: 'logic', tests: results.map((r) => ({ name: r.name, ok: r.ok, detail: r.detail })) });
}

function runFlow(G, done) {
  const steps = [];
  const problems = [];
  const clicked = new Set();
  document.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b && b.id) clicked.add(b.id); }, true);
  const check = (cond, msg) => { if (!cond) problems.push(msg); };
  const brief = () => { const s = G.state(); return JSON.stringify({ screen: s.screen, phase: s.phase, level: s.level && s.level.n, overlays: s.overlays, destroyed: s.destroyed, hearts: s.hearts, ship: s.ship }); };
  const step = (name, fn) => steps.push({ name, ok: (() => {
    try { const r = fn(); if (r === false) problems.push(`${name}: ${brief()}`); return r !== false; }
    catch (err) { problems.push(`${name}: ${err && err.message} @ ${brief()}`); return false; }
  })() });
  const click = (id) => { const el = $(id); if (!el) throw new Error(`找不到按钮 #${id}`); el.click(); };
  const tick = () => new Promise((r) => setTimeout(r, 0));

  // 用 setTimeout 链推进（无头 Chrome 的 rAF 只有约 1 fps，不能靠它）
  const chain = [];
  const then = (fn) => chain.push(fn);
  const run = async () => {
    for (const fn of chain) { await fn(); await tick(); }
    const allButtons = Array.from(document.querySelectorAll('button[id]')).map((b) => b.id);
    const unvisited = allButtons.filter((id) => !clicked.has(id));
    check(unvisited.length === 0, `有按钮从没被点过：${unvisited.join(',')}`);
    check(!G.state().lastError, `lastError: ${G.state().lastError}`);
    writeResult({ ok: problems.length === 0, mode: 'flow', steps, problems, unvisited });
    done && done();
  };

  then(() => {
    step('初始在主菜单', () => { G.store.reset(); G.screen('home'); return G.state().overlays.home && G.state().screen === 'home'; });
    step('点“开始闯关”→ 关卡说明卡', () => { click('btnStart'); return G.state().overlays.intro && $('introTitle').textContent.includes('第 1 关'); });
    step('点“返回”→ 回主菜单', () => { click('btnIntroBack'); return G.state().overlays.home; });
    step('再进说明卡，点“出发”→ 进入游戏', () => { click('btnStart'); click('btnGo'); const s = G.state(); return s.screen === 'play' && s.phase === 'intro' && s.hudVisible && s.level.n === 1; });
    step('流星一出现字母就看得见：刚出现时正从上方落进来，0.6 秒后文字牌完整地在 HUD 下方、防线之上', () => {
      G.settle(2.5);
      let s = G.state();
      for (let i = 0; i < 200 && s.targets.length === 0; i++) { G.settle(0.05); s = G.state(); }
      const entering = s.scene.labels[0];
      G.settle(0.6);
      s = G.state();
      const lb = s.scene.labels[0];
      const px = s.scene.px;
      const top = lb.cy - lb.h / 2;
      if (!(entering.enter > 1 && lb.enter === 0)) throw new Error(`入场没按预期进行：刚出现时偏移 ${entering.enter}，0.6 秒后 ${lb.enter}`);
      if (!(top >= px.hudBottom && lb.cy + lb.h / 2 <= px.line[1])) throw new Error(`0.6 秒后文字牌没有完整露出来：上沿 y=${top}（HUD 下沿 ${px.hudBottom}），下沿 y=${lb.cy + lb.h / 2}（防线 ${px.line[1]}）`);
      return s.targets.length === 1 && s.hearts === 3;
    });
    step('输入归一化：大写键、Shift 都算小写', () => {
      G.settle(2.5);
      let s = G.state();
      while (s.targets.length === 0) { G.settle(0.25); s = G.state(); }
      const k = s.candidates[0];
      G.key(k, { upper: true });
      s = G.state();
      return s.correct >= 1 && s.wrong === 0 && s.hearts === 3;
    });
    step('机器人打完第 1 关 → 结算 3 星，第 2 关解锁', () => {
      const { st } = bot(G);
      return st.phase === 'won' && st.screen === 'result' && st.result && st.result.stars === 3 && st.unlocked[1] === true && st.overlays.result && !st.hudVisible;
    });
    step('结算页：再打一次 → 重新开始第 1 关', () => { click('btnRetry'); const s = G.state(); return s.screen === 'play' && s.level.n === 1 && s.phase === 'intro' && s.spawned === 0; });
    step('Esc 暂停 → 暂停层（画面保留、时间冻结）；继续 → 回到游戏', () => {
      G.settle(2.5);
      let s = G.state();
      while (s.targets.length === 0) { G.settle(0.25); s = G.state(); }
      G.esc();
      const a = G.state();
      const t1 = G.settle(1).time;
      G.esc();
      const b = G.state();
      return a.overlays.pause && a.paused && a.hudVisible && a.scene.targets === a.targets.length && t1 === a.time && b.screen === 'play' && !b.overlays.pause && !b.paused && b.scene.targets === b.targets.length;
    });
    step('暂停按钮 → 继续 → 重新开始 → 暂停 → 回星图', () => { click('btnPause'); const p = G.state(); click('btnResume'); const r = G.state(); click('btnPause'); click('btnRestart'); const a = G.state(); click('btnPause'); click('btnQuit'); const b = G.state(); return p.overlays.pause && r.screen === 'play' && !r.overlays.pause && a.screen === 'play' && a.spawned === 0 && b.screen === 'map' && b.overlays.map; });
    step('把 l 按成 i：算打错不掉心，并提示“要按 L 键，不是 I 键”；按对后提示收起。把 i 按成 l 也一样', () => {
      const hintEl = $('hint');
      for (const [lv, want, wrong] of [[1, 'l', 'i'], [3, 'i', 'l']]) {
        const seed = seedForFirst(LEVELS[lv - 1], want);
        if (!seed) throw new Error(`第 ${lv} 关找不到第一颗是 ${want} 的种子`);
        G.startLevel(lv, seed);
        G.settle(2.5);
        let s = G.state();
        for (let i = 0; i < 200 && s.targets.length === 0; i++) { G.settle(0.05); s = G.state(); }
        if (!(s.targets[0] && s.targets[0].text === want)) throw new Error(`第 ${lv} 关种子 ${seed} 的第一颗不是 ${want}`);
        G.key(wrong);
        const a = G.state();
        const text = `要按 ${want.toUpperCase()} 键，不是 ${wrong.toUpperCase()} 键`;
        const shown = !hintEl.classList.contains('hidden') && hintEl.textContent === text;
        G.key(want);
        const b = G.state();
        if (!(a.wrong === 1 && a.hearts === 3 && shown)) throw new Error(`按错后 wrong=${a.wrong} hearts=${a.hearts} 提示=${hintEl.classList.contains('hidden') ? '隐藏' : hintEl.textContent}`);
        if (!(b.correct === 1 && hintEl.classList.contains('hidden'))) throw new Error('按对后没有收起提示');
      }
      click('btnPause');
      click('btnQuit');
      return G.state().overlays.map;
    });
    step('星图：点未解锁的关 → 提示；点第 2 关 → 说明卡 → 返回 → 回主菜单', () => { click('lvl-5'); const t = !$('toast').classList.contains('hidden'); click('lvl-2'); const a = G.state(); click('btnIntroBack'); click('btnMapBack'); return t && a.overlays.intro && $('introTitle').textContent.includes('第 2 关') && G.state().overlays.home; });
    step('机库：看未解锁的飞船 → 不能选用；看使用中的 → 按钮禁用；返回', () => { click('btnHangar'); click('ship-meteor'); const a = $('shipName').textContent + '|' + $('btnSelectShip').disabled; click('ship-starter'); const b = $('btnSelectShip').disabled; click('btnHangarBack'); return a === '流星号|true' && b === true && G.state().overlays.home; });
    step('自由练习 → 词语练习 → 机器人打 3 个 → Esc 结束 → 结算 → 再练一次 → 回主菜单', () => {
      click('btnPractice'); click('practice-3');
      G.settle(2.5);
      const a = G.state();
      const { st } = bot(G, { until: (s) => s.destroyed >= 3 });
      G.esc();
      const b = G.state();
      click('btnRetry');
      const c = G.state();
      G.settle(2.5);
      G.esc();
      const d = G.state();
      click('btnResultBack');
      return a.screen === 'play' && a.level.practice && st.destroyed >= 3 && b.phase === 'ended' && b.overlays.result && $('resultTitle').textContent.includes('练习') && c.screen === 'play' && d.overlays.result && G.state().overlays.home;
    });
    step('玩法说明 → 知道了 → 主菜单', () => { click('btnHelp'); click('btnHelpOk'); return G.state().overlays.home && G.store.helpSeen(); });
    step('设置：开关各点两次恢复原状；重置 → 取消；重置 → 确定 → 进度清零', () => {
      click('btnSettings');
      const before = G.store.settings();
      click('tglMusic'); click('tglMusic'); click('tglSfx'); click('tglSfx');
      const after = G.store.settings();
      click('btnReset');
      const c1 = G.state().overlays.confirm;
      click('btnConfirmNo');
      const kept = G.store.stars(1) === 3;
      click('btnReset'); click('btnConfirmYes');
      const cleared = G.store.totalStars() === 0 && !G.store.isUnlocked(2);
      click('btnSettingsBack');
      return before.music === after.music && before.sfx === after.sfx && c1 && kept && cleared && G.state().overlays.home;
    });
    step('深链接进 Boss 关：机器人击败母舰 → 结算 → 下一关', () => {
      G.startLevel(8, 99);
      G.settle(2.5);
      const a = G.state();
      const { st } = bot(G);
      click('btnNext');
      const b = G.state();
      return a.scene.boss && st.phase === 'won' && st.boss.defeated && st.result && st.result.unlocked.includes('dawn') && b.screen === 'play' && b.level.n === 9;
    });
    step('撞线失败 → 鼓励结算 → 再打一次 → 暂停退出', () => {
      G.startLevel(1, 5);
      let s = G.settle(2.5);
      for (let i = 0; i < 400 && s.phase !== 'lost'; i++) s = G.settle(0.5);
      const a = G.state();
      click('btnRetry');
      const b = G.state();
      G.settle(2.5);
      click('btnPause'); click('btnQuit');
      return a.overlays.result && a.result && a.result.won === false && $('resultTitle').textContent.includes('别灰心') && b.screen === 'play' && G.state().screen === 'map';
    });
    step('全解锁后：各大关的关卡按钮、Boss 说明卡', () => {
      for (let n = 1; n <= 32; n++) G.store.recordWin(n, { stars: 3, score: 100, accuracy: 1, kpm: 50 });
      click('btnMap');
      click('lvl-9');
      const a = $('introTier').textContent + '|' + $('introTitle').textContent;
      click('btnIntroBack');
      click('lvl-16');
      const b = $('introTitle').textContent;
      click('btnIntroBack');
      click('lvl-32');
      const c = $('introTitle').textContent + '|' + $('introTeach').textContent;
      click('btnIntroBack');
      click('btnMapBack');
      for (const n of [1, 8, 3, 4, 5, 6, 7, 10, 11, 12, 13, 14, 15, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]) { click('btnMap'); click(`lvl-${n}`); click('btnIntroBack'); click('btnMapBack'); }
      return a === '单词星球|第 1 关 · 三个字母的单词' && b.includes('母舰') && c.startsWith('第 8 关 · 词语母舰|') && G.state().overlays.home;
    });
    step('字体：流星上的小写 l 和键帽上的大写 I 画得不一样；拼音里用到的带调字母等宽字体里都有', () => {
      const stack = getComputedStyle(document.documentElement).getPropertyValue('--letters').trim();
      const labelFont = `900 ${stack}`; // 和 textSprite.js 画文字牌用的是同一个字体栈
      const keyFont = fontOf(G.hud.keyEls.i);
      const barFont = fontOf($('inputbar'));
      G.screens.openIntro(LEVELS[0], 'home');
      const capFont = fontOf(document.querySelector('.teach .keycap'));
      click('btnIntroBack');
      const dLabel = glyphDiff(labelFont, 'l', keyFont, 'I');
      const dBar = glyphDiff(barFont, 'l', keyFont, 'I');
      const dCap = glyphDiff(capFont, 'l', capFont, 'I');
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.font = `800 40px ${stack}`;
      const w = ctx.measureText('a').width;
      const chars = new Set();
      for (const [, py] of HANZI) for (const ch of py.normalize('NFC')) if (/[^\x00-\x7f]/.test(ch)) chars.add(ch);
      for (const [, py] of ZH_WORDS) for (const ch of py.normalize('NFC')) if (/[^\x00-\x7f\s]/.test(ch)) chars.add(ch);
      const missing = [...chars].filter((ch) => Math.abs(ctx.measureText(ch).width - w) > 0.01);
      if (!(dLabel > 500 && dBar > 500 && dCap > 500)) throw new Error(`l 和 I 画得太像：文字牌 ${dLabel}、输入条 ${dBar}、键帽 ${dCap} 个像素不同（字体 ${stack}）`);
      if (missing.length) throw new Error(`等宽字体里没有这些带调字母，会退回别的字体：${missing.join('')}`);
      return G.state().overlays.home;
    });
    step('机库：所有飞船都能看，换一艘选用', () => {
      click('btnHangar');
      for (const id of ['meteor', 'gale', 'galaxy', 'dawn', 'rainbow', 'dragon', 'phoenix', 'starter', 'gale']) click(`ship-${id}`);
      const a = $('shipName').textContent + '|' + $('btnSelectShip').disabled;
      click('btnSelectShip');
      const s = G.state().ship;
      click('btnHangarBack');
      return a === '疾风号|false' && s === 'gale' && G.state().overlays.home;
    });
    step('自由练习：字母、单词、单字各进一次再退出；返回按钮', () => {
      click('btnPractice');
      click('btnPracticeBack');
      const h = G.state().overlays.home;
      const outs = [];
      for (const t of [0, 1, 2]) {
        click('btnPractice'); click(`practice-${t}`); G.settle(2.5);
        const a = G.state();
        G.esc();
        const b = G.state();
        click('btnResultBack');
        outs.push(a.screen === 'play' && a.level.practice && a.level.tier === t && b.overlays.result);
      }
      click('btnHelp'); click('btnHelpBack');
      return h && outs.every(Boolean) && G.state().overlays.home;
    });
  });
  run();
}

function runShot(G, name) {
  const st = () => G.state();
  // 等到屏幕上有 n 个目标（最多等 160 次 × 0.25 秒）
  const waitTargets = (n) => { let s = st(); for (let i = 0; i < 160 && s.targets.length < n; i++) { G.settle(0.25); s = st(); } return s; };
  switch (name) {
    case 'home': G.screen('home'); break;
    case 'map': {
      for (let n = 1; n <= 12; n++) G.store.recordWin(n, { stars: (n * 7) % 4, score: 100 * n, accuracy: 0.9, kpm: 40 });
      for (let n = 13; n <= 20; n++) G.store.recordWin(n, { stars: 1, score: 10, accuracy: 0.8, kpm: 30 });
      G.screen('map'); break;
    }
    case 'hangar': G.screen('hangar'); break;
    case 'hangar-locked': G.screen('hangar'); G.click('ship-dragon'); break;
    case 'help': G.screen('help'); break;
    case 'settings': G.screen('settings'); break;
    case 'practice': G.screen('practice'); break;
    case 'intro': G.screen('home'); G.click('btnStart'); break;
    case 'intro7': G.screen('home'); G.screens.openIntro(LEVELS[6], 'home'); break;
    case 'intro-boss': G.screens.openIntro(LEVELS[31], 'home'); break;
    case 'pause': G.startLevel(9, 7); G.settle(5); G.app.pause(); break;
    case 'letters': case 'letters-spawn': case 'letters2': case 'letters-upper': {
      // letters-spawn：第一颗流星刚出现 0.3 秒（已经落定，字母完整可见）；letters：飘到画面中部
      const n = name === 'letters2' ? 2 : name === 'letters-upper' ? 7 : 1;
      G.startLevel(n, 3); G.settle(2.5);
      waitTargets(n === 1 ? 1 : 2);
      G.settle(name === 'letters' ? 9 : name === 'letters-spawn' ? 0.3 : 3);
      break;
    }
    case 'hint-l': {
      // 第一颗是 l 的种子，把 l 按成 i → 提示卡
      G.startLevel(1, seedForFirst(LEVELS[0], 'l')); G.settle(2.5);
      waitTargets(1);
      G.settle(1.5);
      G.key('i');
      break;
    }
    case 'words': case 'words3': {
      G.startLevel(name === 'words' ? 12 : 15, 4); G.settle(2.5);
      waitTargets(name === 'words' ? 1 : 3);
      G.settle(name === 'words' ? 7 : 2);
      const s = st();
      const t = s.targets[s.targets.length - 1];
      for (let i = 0; i < 2; i++) G.key(t.text[i]);
      G.settle(2);
      break;
    }
    case 'zh1': case 'zh3': {
      // zh1 是单目标关，等它飘到画面中部；zh3 是三个同时
      G.startLevel(name === 'zh1' ? 17 : 23, 8); G.settle(2.5);
      waitTargets(name === 'zh1' ? 1 : 3);
      if (name === 'zh1') G.settle(8);
      const s = st();
      const t = s.targets[s.targets.length - 1];
      for (let i = 0; i < 2; i++) G.key(t.text[i]);
      G.settle(2);
      break;
    }
    case 'zh2': case 'idiom': {
      // zh2 = 两 / 三字词两个同时；idiom = 成语关，单个目标，等它飘到画面中部
      G.startLevel(name === 'idiom' ? 30 : 29, 9); G.settle(2.5);
      waitTargets(name === 'idiom' ? 1 : 2);
      G.settle(name === 'idiom' ? 7 : 5);
      const s = st();
      const t = s.targets[s.targets.length - 1];
      for (let i = 0; i < 3; i++) G.key(t.text[i]);
      G.settle(1.5);
      break;
    }
    case 'boss': case 'boss2': {
      G.startLevel(name === 'boss' ? 8 : 32, 12); G.settle(2.5);
      let s = st();
      for (let i = 0; i < 2; i++) G.key(s.targets[0].text[i]);
      G.settle(9.5);
      break;
    }
    case 'result3': {
      G.startLevel(1, 21); G.settle(2.5);
      bot(G);
      break;
    }
    case 'result2': {
      // 先让一颗流星撞线（掉到 2 颗心），再让机器人打完 → 2 星结算（第 1 关下落 23 秒）
      G.startLevel(1, 22); G.settle(2.5 + 23.5);
      bot(G);
      break;
    }
    default: break;
  }
  G.setPaused(true);
  G.frame();
  const s = st();
  writeResult({ ok: true, mode: 'shot', shot: name });
  // 取样：第一块文字牌的画布四角（圆牌的四角应该是全透明）和画布外一点
  let samples = '';
  try {
    const lb = s.scene.labels && s.scene.labels[0];
    if (lb && s.screen === 'play') {
      const pts = [[lb.cx - lb.w / 2 + 6, lb.cy - lb.h / 2 + 6], [lb.cx - lb.w / 2 - 8, lb.cy], [lb.cx + lb.w / 2 + 8, lb.cy], [lb.cx, lb.cy - lb.h / 2 - 8]];
      samples = ' samples(inCorner,outL,outR,outTop-darker)=' + JSON.stringify(G.samplePixels(pts)) + ' label=' + JSON.stringify(lb);
    }
  } catch (err) { samples = ' samples-error ' + err; }
  samples += ' labelCanvas=' + JSON.stringify(G.scene.debugLabelPixels && G.scene.debugLabelPixels());
  const info = $('shot-info');
  info.textContent = `screen=${s.screen} level=${s.level && s.level.n} phase=${s.phase} targets=${s.targets.length} hearts=${s.hearts} fieldH=${s.scene.fieldH} scale=${s.scene.scale} calls=${s.calls} lastError=${s.lastError} px=${JSON.stringify(s.scene.px)}${samples}`;
  info.classList.remove('hidden');
  info.style.display = 'block';
}

export function runAutotest({ mode, G }) {
  if (mode === 'logic') { try { runLogic(G); } catch (err) { writeResult({ ok: false, mode: 'logic', error: String(err && err.stack || err) }); } return; }
  if (mode === 'flow') { try { runFlow(G); } catch (err) { writeResult({ ok: false, mode: 'flow', error: String(err && err.stack || err) }); } return; }
  if (mode && mode.startsWith('shot:')) { try { runShot(G, mode.slice(5)); } catch (err) { writeResult({ ok: false, mode: 'shot', error: String(err && err.stack || err) }); $('shot-info').textContent = 'ERROR ' + err; $('shot-info').classList.remove('hidden'); $('shot-info').style.display = 'block'; } return; }
  writeResult({ ok: false, error: `未知的 autotest 模式：${mode}` });
}
