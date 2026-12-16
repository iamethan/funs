// 页面内自测：地址加 #autotest=logic | flow | shot:<画面>，结果写进 #autotest-result，由 tools/autotest.sh 用 --dump-dom 读取。
// 无头 Chrome 里 requestAnimationFrame 大约一秒才触发一次，所以这里全用 setTimeout 串起来，动画用 settle() 推进。
import { LEVELS } from './data/levels.js';
import { WORDS_EN } from './data/words-en.js';
import { CHARS_ZH, WORDS_ZH } from './data/words-zh.js';
import { LETTER_GROUPS, lettersUpTo } from './data/letters.js';
import { SYLLABLES, toned, stripTone } from './pinyin.js';
import { buildLevel, buildPractice, poolFor } from './trackgen.js';
import { createTyping } from './typing.js';
import { createRace } from './race.js';
import { createStore } from './store.js';
import { CONFIG, starsFor } from './config.js';
import { FINGER_OF, KEY_ROWS } from './util.js';
import { simulate } from './bot.js';
import { flowTest, setupShot } from './autotest-ui.js';

const $ = (id) => document.getElementById(id);
const tick = () => new Promise((res) => setTimeout(res, 0));
const LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

// 检查结果的收集器
function recorder() {
  const checks = [];
  let failed = 0;
  return {
    check(name, ok, info) {
      checks.push({ name, pass: !!ok, info });
      if (!ok) failed += 1;
    },
    get failed() {
      return failed;
    },
    get checks() {
      return checks;
    },
  };
}

export function runAutotest(ctx) {
  const hash = location.hash;
  const mode = hash.includes('=') ? hash.slice(hash.indexOf('=') + 1) : 'logic';
  const out = $('autotest-result');
  const done = (result) => {
    out.textContent = JSON.stringify(result);
    out.classList.remove('hidden');
    document.title = 'AUTOTEST_DONE';
  };
  try {
    if (mode === 'logic') logicTest(ctx).then(done, (err) => done({ error: String((err && err.stack) || err) }));
    else if (mode === 'flow') flowTest(ctx.app).then(done, (err) => done({ error: String((err && err.stack) || err) }));
    else if (mode.startsWith('shot:')) setupShot(ctx.app, mode.slice(5));
    else done({ error: 'unknown mode ' + mode });
  } catch (err) {
    done({ error: String((err && err.stack) || err) });
  }
}

async function logicTest(ctx) {
  const R = recorder();

  // ---------- 词库体检 ----------
  const enKeys = new Set();
  for (const { w, zh } of WORDS_EN) {
    R.check(`英文词 ${w} 只有小写字母`, /^[a-z]+$/.test(w));
    R.check(`英文词 ${w} 不重复`, !enKeys.has(w));
    R.check(`英文词 ${w} 有中文意思`, !!zh);
    enKeys.add(w);
  }
  const zhKeys = new Set();
  for (const [hanzi, py, tone] of CHARS_ZH) {
    R.check(`单字 ${hanzi} 是一个字`, [...hanzi].length === 1);
    R.check(`单字 ${hanzi} 拼音 ${py} 是合法音节`, SYLLABLES.has(py));
    R.check(`单字 ${hanzi} 不重复`, !zhKeys.has(hanzi));
    R.check(`单字 ${hanzi} 声调 ${tone} 在 0–4`, Number.isInteger(tone) && tone >= 0 && tone <= 4);
    R.check(`单字 ${hanzi} 标调后去调等于原拼音`, stripTone(toned(py, tone)) === py, toned(py, tone));
    R.check(`单字 ${hanzi} 没有 ü`, !py.includes('v'));
    zhKeys.add(hanzi);
  }
  for (const [word, py, tones] of WORDS_ZH) {
    const n = [...word].length;
    R.check(`词 ${word} 拼音字数相等`, py.length === n && tones.length === n);
    R.check(`词 ${word} 不重复`, !zhKeys.has(word));
    R.check(`词 ${word} 没有 ü`, !py.some((p) => p.includes('v')));
    py.forEach((p, i) => R.check(`词 ${word} 第 ${i + 1} 个拼音 ${p} 合法`, SYLLABLES.has(p) && tones[i] >= 0 && tones[i] <= 4));
    zhKeys.add(word);
  }
  R.check('26 个字母都有手指', LETTERS.every((c) => FINGER_OF[c]));
  R.check('屏幕键盘画全 26 个键', KEY_ROWS.flat().length === 26 && new Set(KEY_ROWS.flat()).size === 26);
  {
    const learned = lettersUpTo(5);
    R.check('字母关 6 关学完全部字母，没有重复也没有漏', learned.length === 26 && LETTERS.every((c) => learned.includes(c)));
    R.check('字母关分组：7 / 2 / 4 / 4 / 5 / 4 个键', LETTER_GROUPS.map((g) => g.length).join() === '7,2,4,4,5,4', LETTER_GROUPS.map((g) => g.length).join());
  }
  R.check('一共 24 关、4 大关', LEVELS.length === 24 && new Set(LEVELS.map((l) => l.stage)).size === 4);
  for (const level of LEVELS) {
    const pool = poolFor(level);
    // 字母关本来就是反复练同一批键，只要求够一道闸里首字母不同；其它关的词库要够抽出不重复的词
    const need = level.kind === 'letters' ? level.signs + 1 : Math.ceil(level.count * 1.5);
    R.check(`${level.id} 词库够抽（${pool.length} ≥ ${need}）`, pool.length >= need);
    R.check(`${level.id} 词库和这一关学的键对得上`, level.kind !== 'letters' || pool.length === lettersUpTo(level.index).length, pool.length);
    R.check(`${level.id} 有路牌数和金色路牌数`, level.signs >= 1 && level.signs <= 3 && level.golden >= 0);
    if (level.golden > 0) R.check(`${level.id} 金色路牌只从第 3 关起`, level.index >= 2);
  }

  // ---------- 关卡生成 ----------
  for (const level of LEVELS) {
    for (const seed of [1, 2, 3]) {
      const tk = buildLevel(level, seed);
      const items = tk.gates.flatMap((g) => g.signs);
      R.check(`${level.id} 题量 ${items.length} = ${level.count}`, items.length === level.count, seed);
      R.check(`${level.id} 闸数 = 向上取整(题量 / 路牌数)`, tk.gates.length === Math.ceil(level.count / level.signs), seed);
      R.check(`${level.id} 除最后一道闸外都是满的`, tk.gates.slice(0, -1).every((g) => g.signs.length === level.signs), seed);
      const bad = tk.gates.filter((g) => new Set(g.signs.map((s) => s.text[0])).size !== g.signs.length);
      R.check(`${level.id} 同一道闸里首字母不同`, bad.length === 0, bad.map((g) => g.signs.map((s) => s.text)).join('|'));
      const golden = items.filter((s) => s.golden).length;
      R.check(`${level.id} 金色路牌 ${golden} 块`, golden === Math.min(level.golden, items.length - level.signs));
      R.check(`${level.id} 第一道闸没有金色路牌`, tk.gates[0].signs.every((s) => !s.golden));
      R.check(`${level.id} 对手配速为正`, tk.pace > 0 && tk.length > 0);
    }
    R.check(`${level.id} 同一个种子生成的关卡一样`, JSON.stringify(buildLevel(level, 42)) === JSON.stringify(buildLevel(level, 42)));
    const l1 = JSON.stringify(buildLevel(level, 1));
    const l2 = JSON.stringify(buildLevel(level, 2));
    if (poolFor(level).length > level.count) R.check(`${level.id} 不同种子抽到的词不一样`, l1 !== l2);
  }

  // ---------- 字母关：每个新键都练得到，老键轮流出现 ----------
  for (const level of LEVELS.filter((l) => l.kind === 'letters')) {
    const k = level.index;
    const fresh = LETTER_GROUPS[k];
    const recent = k > 0 ? LETTER_GROUPS[k - 1] : [];
    const older = lettersUpTo(k).filter((c) => !fresh.includes(c) && !recent.includes(c));
    const minNew = CONFIG.letters.minNew[k];
    const minRecent = CONFIG.letters.minRecent[k];
    const quota = fresh.length * minNew + recent.length * minRecent;
    // 保底用掉的名额之外，剩下的名额每个给一个不同的老键
    const olderSeen = Math.min(older.length, level.count - quota);
    R.check(`${level.id} 保底次数加起来不超过题量（${quota} ≤ ${level.count}）`, quota <= level.count, quota);
    const bad = [];
    const shares = [];
    for (let seed = 1; seed <= 40; seed++) {
      const tk = buildLevel(level, seed);
      const items = tk.gates.flatMap((g) => g.signs);
      const n = {};
      for (const it of items) n[it.text] = (n[it.text] || 0) + 1;
      const note = (msg) => bad.push(`种子 ${seed}：${msg}`);
      const times = (keys) => keys.map((c) => `${c} ${n[c] || 0} 次`).join('，');
      const strange = Object.keys(n).filter((c) => !lettersUpTo(k).includes(c));
      if (strange.length) note(`出现没学过的键 ${strange.join(' ')}`);
      if (fresh.some((c) => (n[c] || 0) < minNew)) note(`新键不够 ${minNew} 次：${times(fresh.filter((c) => (n[c] || 0) < minNew))}`);
      if (recent.some((c) => (n[c] || 0) < minRecent)) note(`上一关的键不够 ${minRecent} 次：${times(recent.filter((c) => (n[c] || 0) < minRecent))}`);
      if (older.filter((c) => n[c] > 0).length < olderSeen) note(`老键只出现 ${older.filter((c) => n[c] > 0).length} 种，应该 ${olderSeen} 种`);
      const dupGate = tk.gates.filter((g) => new Set(g.signs.map((s) => s.text)).size !== g.signs.length);
      if (dupGate.length) note(`同一道闸里字母重复：${dupGate.map((g) => g.signs.map((s) => s.text).join('')).join(' ')}`);
      if (items.some((it, i) => i && it.text === items[i - 1].text)) note('相邻两块路牌字母相同');
      shares.push(fresh.reduce((s, c) => s + n[c], 0) / items.length);
    }
    R.check(`${level.id} 40 个种子：新键每个至少 ${minNew} 次、上一关的键每个至少 ${minRecent} 次、老键出现 ${olderSeen} 种、没有没学过的键、闸内和相邻不重复`, bad.length === 0, bad.slice(0, 5));
    if (k > 0) {
      const lo = Math.min(...shares);
      const hi = Math.max(...shares);
      R.check(`${level.id} 新键占 40%–85%`, lo >= 0.4 && hi <= 0.85, { lo, hi });
    }
  }

  // ---------- 打字状态机 ----------
  {
    const t = createTyping();
    t.load([{ at: 90, signs: [{ text: 'cat', golden: false, item: {} }] }]);
    const seq = ['c', 'x', 'a', 't'].map((c) => t.key(c).type);
    R.check('单路牌：对、错、对、完成', seq.join() === 'hit,miss,hit,gateDone', seq.join());
    R.check('打错不丢进度、连击清零', t.state.correct === 3 && t.state.wrong === 1 && t.state.maxCombo === 2);
    R.check('打错的键被记下来', t.state.keyErrors.x === 1);
    R.check('全部打完后按键被忽略', t.key('a').type === 'ignored');
    R.check('不是小写字母的按键被忽略', createTyping().key('A').type === 'ignored');
  }
  {
    const t = createTyping();
    t.load([{ at: 90, signs: [{ text: 'dog' }, { text: 'sun' }, { text: 'cat' }].map((s) => ({ ...s, golden: false, item: {} })) }]);
    const seq = ['s', 'd', 'u', 'n', 'c', 'a', 't', 'd', 'o', 'g'].map((c) => t.key(c).type);
    R.check('多路牌：首字母锁定，锁定后别的首字母算打错', seq.join() === 'hit,miss,hit,signDone,hit,hit,signDone,hit,hit,gateDone', seq.join());
    R.check('多路牌统计', t.state.correct === 9 && t.state.wrong === 1);
    const t2 = createTyping();
    t2.load([{ at: 90, signs: [{ text: 'dog' }, { text: 'sun' }].map((s) => ({ ...s, item: {} })) }]);
    const e0 = t2.expected();
    R.check('没锁定时，可按的键是各路牌首字母', e0.join() === 'd,s', e0.join());
    t2.key('q');
    R.check('首字母都不匹配算打错', t2.state.wrong === 1 && t2.snapshot().locked === null);
    t2.key('s');
    R.check('锁定后可按的键只有它的下一个字母', t2.expected().join() === 'u', t2.expected().join());
  }
  {
    const t = createTyping();
    t.load([{ at: 90, signs: [{ text: 'ab', golden: true, item: {} }] }, { at: 180, signs: [{ text: 'cd', golden: true, item: {} }] }]);
    t.key('a');
    t.key('x');
    t.key('b');
    R.check('金色路牌中途打错就作废', t.state.goldenLost === 1 && t.state.goldenOk === 0);
    t.key('c');
    t.key('d');
    R.check('金色路牌一次不打错就成功', t.state.goldenOk === 1);
  }

  // ---------- 计分与进度 ----------
  R.check('星星：输了 0 颗', starsFor(false, 1) === 0);
  R.check('星星：赢了正确率不够 1 颗', starsFor(true, 0.5) === 1 && starsFor(true, 0.899) === 1);
  R.check('星星：正确率 90% 两颗', starsFor(true, 0.9) === 2 && starsFor(true, 0.969) === 2);
  R.check('星星：正确率 97% 三颗', starsFor(true, 0.97) === 3);
  {
    const mem = new Map();
    const fake = { getItem: (k) => (mem.has(k) ? mem.get(k) : null), setItem: (k, v) => mem.set(k, v) };
    const s = createStore(fake);
    R.check('一开始只有第 1 关解锁', s.unlocked('1-1') && !s.unlocked('1-2'));
    const r1 = s.applyResult('1-1', { win: true, stars: 3, accuracy: 0.98, goldenOk: 0 });
    R.check('第一次通关 3 星给 60 金币', r1.coins === 60 && r1.firstClear && s.coins() === 60, r1);
    R.check('通关后下一关解锁', s.unlocked('1-2'));
    const r2 = s.applyResult('1-1', { win: true, stars: 1, accuracy: 0.5, goldenOk: 0 });
    R.check('重复通关只给 10，星星保留最好的', r2.coins === 10 && s.stars('1-1') === 3 && !r2.newBest, r2);
    const r3 = s.applyResult('1-6', { win: true, stars: 2, accuracy: 0.95, goldenOk: 1 });
    R.check('Boss 关翻倍 + 金色路牌 20', r3.coins === 80 + 20, r3);
    const r4 = s.applyResult('2-3', { win: false, stars: 0, accuracy: 1, goldenOk: 1 });
    R.check('输了没有通关金币，但金色路牌照给', r4.coins === 10 && !s.unlocked('2-4'), r4);
    const r5 = s.applyResult('1-2', { win: true, stars: 0, accuracy: 1, practice: true });
    R.check('只练打错的不给星星金币', r5.coins === 0 && !s.unlocked('1-3'), r5);
    R.check('买车：钱不够买不了', !s.buy('f1') && !s.owned('f1'));
    R.check('买车：钱够就能买并扣钱', s.buy('taxi') && s.owned('taxi') && s.coins() === 60 + 10 + 100 + 10 - 150);
    s.setCar('taxi');
    s.setColor('taxi', 3);
    R.check('选车、换色', s.car() === 'taxi' && s.colorOf('taxi') === 3);
    s.setSetting('sfx', false);
    R.check('设置可开关', s.setting('sfx') === false && s.setting('speech') === true);
    const s2 = createStore(fake);
    R.check('重新打开后进度还在', s2.coins() === s.coins() && s2.stars('1-1') === 3 && s2.car() === 'taxi' && s2.setting('sfx') === false);
    s.reset();
    R.check('清空进度', s.coins() === 0 && s.stars('1-1') === 0 && s.car() === 'sedan' && !s.unlocked('1-2'));
  }
  {
    const broken = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
    const s = createStore(broken);
    R.check('浏览器不允许存储时退回内存', s.persistent === false);
    s.applyResult('1-1', { win: true, stars: 2, accuracy: 0.95, goldenOk: 0 });
    R.check('内存里也能记进度', s.coins() === 40 && s.unlocked('1-2'));
    const s3 = createStore(null);
    R.check('没有存储对象也不崩', s3.coins() === 0);
  }
  {
    // 只练打错的
    const level = LEVELS[7];
    const tk = buildPractice(level, [{ key: 'cat', text: 'cat', kind: 'en', label: {} }], 5);
    const items = tk.gates.flatMap((g) => g.signs);
    R.check('只练打错的：不够 4 个会补齐，一道闸一块路牌，没有对手', items.length >= 4 && tk.gates.every((g) => g.signs.length === 1) && tk.pace === 0 && tk.practice);
  }

  // ---------- 机器人跑完 24 关 ----------
  const bots = {
    fast: { rate: 3, err: 0 },
    steady: { rate: 1, err: 0.08 },
    slow: { rate: 0.6, err: 0.05 },
    idle: { rate: 0, err: 0 },
  };
  const runs = {};
  for (const [name, bot] of Object.entries(bots)) {
    runs[name] = LEVELS.map((level, i) => simulate(level, bot, 100 + i));
  }
  R.check('每秒 3 键零错误：24 关全赢且都是 3 星', runs.fast.every((x) => x.win && x.stars === 3), runs.fast.filter((x) => !(x.win && x.stars === 3)));
  R.check('每秒 1 键 8% 错误：24 关全赢', runs.steady.every((x) => x.win), runs.steady.filter((x) => !x.win));
  R.check('完全不打的：24 关全输，而且比赛会自己结束', runs.idle.every((x) => x.finished && !x.win), runs.idle.filter((x) => !(x.finished && !x.win)));
  R.check('慢速机器人输的时候，对手不会一骑绝尘', runs.slow.every((x) => x.maxLead <= 0.45), runs.slow.filter((x) => x.maxLead > 0.45).map((x) => `${x.id}:${x.maxLead}`));
  R.check('不打字的车不动：只会开到第一道闸前', runs.idle.every((x, i) => x.dist <= buildLevel(LEVELS[i], 100 + i).gates[0].at - CONFIG.gate.stopDist + 1), runs.idle.filter((x, i) => x.dist > buildLevel(LEVELS[i], 100 + i).gates[0].at - CONFIG.gate.stopDist + 1).map((x) => `${x.id}:${x.dist}`));
  R.check('每秒 3 键的人：车全速开完全程就到终点', runs.fast.every((x, i) => { const tk = buildLevel(LEVELS[i], 100 + i); return x.time <= tk.length / CONFIG.speed.vMax + tk.totalChars / 3 + 4; }), runs.fast.filter((x, i) => { const tk = buildLevel(LEVELS[i], 100 + i); return x.time > tk.length / CONFIG.speed.vMax + tk.totalChars / 3 + 4; }).map((x) => `${x.id}:${x.time}`));
  {
    // 打字驱动：一局有多长只看打字快慢——打完最后一个字母很快就冲线，打得越快用时越短
    const winners = ['fast', 'steady', 'slow'].flatMap((n) => runs[n].map((x) => ({ ...x, bot: n }))).filter((x) => x.win);
    // 人打字的节奏（每秒 0.6–1 键）：打完最后一个字母后 4 秒内冲线。
    // 每秒 3 键的机器人比车快得多，打完时车还在追里程：只要求它按最高速度把剩下的路开完
    const paced = winners.filter((x) => x.bot !== 'fast');
    R.check('打完最后一个字母后 4 秒内冲线', paced.length > 0 && paced.every((x) => x.postType !== null && x.postType <= 4), paced.filter((x) => !(x.postType <= 4)).map((x) => `${x.bot}:${x.id}:${x.postType}`));
    R.check('打得比车快的人：剩下的路按最高速度开完', runs.fast.every((x, i) => { const tk = buildLevel(LEVELS[i], 100 + i); return x.win && x.postType <= tk.length / CONFIG.speed.vMax + 1.5; }), runs.fast.filter((x, i) => { const tk = buildLevel(LEVELS[i], 100 + i); return !(x.win && x.postType <= tk.length / CONFIG.speed.vMax + 1.5); }).map((x) => `${x.id}:${x.postType}`));
    const rows = LEVELS.map((_, i) => ['fast', 'steady', 'slow'].map((n) => runs[n][i])).filter((row) => row.every((x) => x.win));
    R.check('打得越快，一局用时越短', rows.length > 0 && rows.every(([f, s, w]) => f.time <= s.time && s.time <= w.time), rows.filter(([f, s, w]) => !(f.time <= s.time && s.time <= w.time)).map(([f, s, w]) => `${f.id}:${f.time}/${s.time}/${w.time}`));
    R.check('每秒 1 键的人一局 10–150 秒', runs.steady.every((x) => x.time >= 10 && x.time <= 150), runs.steady.filter((x) => x.time < 10 || x.time > 150).map((x) => `${x.id}:${x.time}`));
    const slowStage = (n) => runs.slow.filter((x) => x.id.startsWith(n + '-'));
    R.check('慢速机器人：字母关能过，雪山拉力会输', slowStage(1).every((x) => x.win) && slowStage(4).some((x) => !x.win), { 字母: slowStage(1).map((x) => x.win), 雪山: slowStage(4).map((x) => x.win) });
  }
  {
    // 放水机制本身：对手领先超过 leadCap 就慢下来等，落后超过 behindCap 就追一追
    const typing = createTyping();
    const race = createRace(typing);
    const tk = buildLevel(LEVELS[3], 1);
    race.start(tk);
    const st = race.state;
    const L = tk.length;
    const pace = tk.pace;
    const stepN = (n) => {
      for (let i = 0; i < n; i++) race.step(1 / 60);
    };
    const clearGate = () => {
      for (const s of typing.gate().signs) for (const ch of s.text) race.type(ch);
    };
    // 先一路打到赛道中段，然后停手，等车停在下一扇闸前
    stepN(200);
    let guard = 0;
    while (st.state === 'running' && st.dist < L * 0.5 && guard++ < 20) {
      clearGate();
      stepN(400);
    }
    for (let i = 0; i < 900 && !st.stopped && st.state === 'running'; i++) race.step(1 / 60);
    R.check('放水测试的前置：车停在闸前、比赛还在进行', st.stopped && st.state === 'running' && st.dist > L * 0.3, { dist: st.dist, stopped: st.stopped, state: st.state });
    st.rival.dist = st.dist + L * (CONFIG.rival.leadCap + 0.03);
    stepN(60);
    R.check('对手领先太多：放慢等待', st.rival.mode === 'wait' && st.rival.speed < pace * 0.7, { mode: st.rival.mode, speed: st.rival.speed, pace });
    st.rival.dist = st.dist - L * (CONFIG.rival.behindCap + 0.15);
    stepN(60);
    R.check('对手落后太多：追一追', st.rival.mode === 'chase' && st.rival.speed > pace * 1.05, { mode: st.rival.mode, speed: st.rival.speed, pace });
  }

  await tick();
  const app = ctx && ctx.app;
  return { ok: R.failed === 0, failed: R.failed, checks: R.checks.length, failures: R.checks.filter((c) => !c.pass), lastError: app && app.state ? app.state().lastError : null, bots: runs };
}
