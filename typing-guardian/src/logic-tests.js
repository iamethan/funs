// 纯逻辑自测：关卡表、词表、生成器、机器人打关、判定规则、存档。不碰画面，Node 和页面里都能跑。
import { LEVELS, PRACTICE, TIERS, MAX_HEARTS } from './config.js';
import { buildItems, createSpawner, stripTones, zhMatches } from './levels.js';
import { createGame } from './game.js';
import { FINGER_OF, ROWS } from './keyboard.js';
import { SHIPS, isShipUnlocked } from './ships.js';
import { EN_WORDS } from './data/words-en.js';
import { HANZI } from './data/words-zh-1.js';
import { ZH_WORDS } from './data/words-zh-2.js';

const DT = 0.25;      // 机器人每 0.25 秒看一眼局面
const CADENCE = 0.5;  // 机器人每 0.5 秒按一个键

function makeTests(storeFactory) {
  const tests = [];
  const test = (name, fn) => tests.push({ name, fn });
  const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

  // ---------- 关卡表 ----------
  test('关卡表：4 大关 × 8 关，每区第 8 关是 Boss', () => {
    assert(LEVELS.length === 32, `关卡数 ${LEVELS.length}`);
    for (let t = 0; t < 4; t++) {
      const ls = LEVELS.filter((l) => l.tier === t);
      assert(ls.length === 8, `第 ${t} 区有 ${ls.length} 关`);
      ls.forEach((l, i) => {
        assert(l.idx === i && l.n === t * 8 + i + 1, `关卡编号不对：${l.n}`);
        assert(!!l.boss === (i === 7), `第 ${l.n} 关 boss 标记不对`);
        if (!l.boss) assert(l.count >= 10 && l.count <= 15, `第 ${l.n} 关目标数 ${l.count}`);
      });
    }
    assert(TIERS.length === 4 && PRACTICE.length === 4, '大关 / 自由练习数量不对');
  });

  // ---------- 词表 ----------
  test('词表：英文单词只用 a–z，emoji 和中文齐全，无重复', () => {
    const seen = new Set();
    for (const [w, e, zh] of EN_WORDS) {
      assert(/^[a-z]+$/.test(w), `英文单词含非法字符：${w}`);
      assert(e && zh, `英文单词缺 emoji 或中文：${w}`);
      assert(!seen.has(w), `英文单词重复：${w}`);
      seen.add(w);
    }
    assert(EN_WORDS.length >= 120, `英文单词只有 ${EN_WORDS.length} 个`);
  });
  test('词表：单字拼音去掉声调后只含 a–z，无重复', () => {
    const seen = new Set();
    for (const [h, p] of HANZI) {
      const plain = stripTones(p);
      assert(/^[a-z]+$/.test(plain), `单字拼音含非法字符：${h} ${p}`);
      assert([...h].length === 1, `单字条目不是单个字：${h}`);
      assert(!seen.has(h), `单字重复：${h}`);
      seen.add(h);
    }
    assert(HANZI.length >= 120, `单字只有 ${HANZI.length} 个`);
  });
  test('词表：词语每个字的拼音只含 a–z，字数和拼音段数一致，无重复', () => {
    const seen = new Set();
    for (const [w, p] of ZH_WORDS) {
      const parts = p.split(' ');
      assert(parts.length === [...w].length, `词语 ${w} 的拼音段数和字数不一致`);
      parts.forEach((s) => assert(/^[a-z]+$/u.test(stripTones(s)), `词语拼音含非法字符：${w} ${s}`));
      assert(!/[üǖǘǚǜ]/.test(p), `词语拼音含 ü：${w}`);
      assert(!seen.has(w), `词语重复：${w}`);
      seen.add(w);
    }
    for (const [h, p] of HANZI) assert(!/[üǖǘǚǜ]/.test(p), `单字拼音含 ü：${h}`);
  });

  // ---------- 每一关的词表筛选 ----------
  test('每一关：筛出的条目合法、够数、首字母足够同时上场', () => {
    for (const level of LEVELS) {
      const items = buildItems(level);
      assert(items.length > 0, `第 ${level.n} 关词表为空`);
      const texts = new Set(items.map((it) => it.text));
      assert(texts.size === items.length, `第 ${level.n} 关条目重复`);
      for (const it of items) {
        assert(/^[a-z]+$/.test(it.text), `第 ${level.n} 关条目含非法字符：${it.text}`);
        if (level.len) assert(it.text.length >= level.len[0] && it.text.length <= level.len[1], `第 ${level.n} 关条目长度越界：${it.text}`);
        if (it.kind === 'hanzi') assert(stripTones(it.py[0]) === it.text, `单字 ${it.hanzi} 的拼音和字母串不一致`);
        if (it.kind === 'zh') {
          assert(stripTones(it.py.join('')) === it.text, `词语 ${it.hanzi} 的拼音和字母串不一致`);
          if (level.filter) assert(zhMatches(level.filter, it.hanzi, it.text), `词语 ${it.hanzi} 不该出现在第 ${level.n} 关`);
        }
      }
      if (level.boss) {
        const segs = createSpawner(level, items, () => 0.5).bossSegs;
        assert(segs.length === level.boss.segments, `第 ${level.n} 关 Boss 段数不对`);
        segs.forEach((s) => assert(/^[a-z]+$/.test(s.text), `第 ${level.n} 关 Boss 段非法：${s.text}`));
        const lens = segs.map((s) => (level.kind === 'zh' ? [...s.hanzi].length : s.text.length));
        lens.forEach((n, i) => assert(n >= level.boss.segLen[0] && n <= level.boss.segLen[1], `第 ${level.n} 关 Boss 段长度 ${n} 越界`));
      } else {
        // 字母关的“词表”只是字母集合，目标可以重复出现，所以不检查条目数
        if (level.kind !== 'letters') assert(items.length >= level.count, `第 ${level.n} 关条目只有 ${items.length} 个，不够 ${level.count}`);
        const firsts = new Set(items.map((it) => it.text[0]));
        assert(firsts.size >= level.simultaneous, `第 ${level.n} 关只有 ${firsts.size} 个不同首字母，不够同时 ${level.simultaneous} 个`);
      }
    }
  });

  // ---------- 生成器 ----------
  test('生成器：每一关抽 200 次，从不给出同屏已存在的首字母', () => {
    for (const level of LEVELS.filter((l) => !l.boss)) {
      const items = buildItems(level);
      const rng = mulberry(level.n * 7919);
      const sp = createSpawner(level, items, rng);
      const all = Array.from(new Set(items.map((it) => it.text[0])));
      for (let i = 0; i < 200; i++) {
        const k = Math.min(all.length - 1, level.simultaneous - 1);
        const active = new Set(shuffle(all, rng).slice(0, k));
        const it = sp.pick(active, null);
        assert(!active.has(it.text[0]), `第 ${level.n} 关抽中了同屏已有的首字母 ${it.text[0]}`);
      }
    }
  });

  // ---------- 机器人打关 ----------
  function playBot(level, { seed = level.n * 31 + 7, until } = {}) {
    const game = createGame();
    const log = { spawns: 0, maxActive: 0, dupFirst: 0, firstLetterDupAt: null };
    game.on('spawn', () => {
      log.spawns++;
      const st = game.state();
      const firsts = st.targets.map((t) => t.text[0]);
      log.maxActive = Math.max(log.maxActive, st.targets.length);
      if (new Set(firsts).size !== firsts.length) { log.dupFirst++; log.firstLetterDupAt = firsts.join(''); }
    });
    game.start(level, { seed });
    let acc = 0;
    let steps = 0;
    while (steps++ < 20000) {
      const st = game.state();
      if (st.phase === 'won' || st.phase === 'lost' || st.phase === 'ended') break;
      if (until && until(st, game)) break;
      if (st.phase === 'playing') {
        acc += DT;
        if (acc >= CADENCE) {
          acc = 0;
          const k = st.lockedId != null ? st.next : st.candidates[0];
          if (k) game.key(k);
        }
      }
      game.update(DT);
    }
    return { game, st: game.state(), log };
  }

  test('机器人：32 关逐关打通，3 星通关，同屏首字母从不重复', () => {
    const report = [];
    for (const level of LEVELS) {
      const { st, log } = playBot(level);
      assert(st.phase === 'won', `第 ${level.n} 关没有通关：${st.phase}（剩余目标 ${st.targets.length}）`);
      assert(st.hearts === MAX_HEARTS, `第 ${level.n} 关掉了心：${st.hearts}`);
      assert(st.accuracy === 1, `第 ${level.n} 关机器人准确率 ${st.accuracy}`);
      assert(log.dupFirst === 0, `第 ${level.n} 关出现同屏首字母重复：${log.firstLetterDupAt}`);
      assert(st.correct === st.wrong + st.correct, 'x');
      if (level.boss) {
        assert(st.boss.defeated && st.boss.idx === st.boss.total, `第 ${level.n} 关 Boss 没被打败`);
        assert(st.time >= 8 && st.time <= 150, `第 ${level.n} 关 Boss 时长 ${st.time.toFixed(1)} 秒`);
      } else {
        assert(st.spawned === level.count, `第 ${level.n} 关生成数 ${st.spawned} ≠ ${level.count}`);
        assert(st.destroyed === level.count, `第 ${level.n} 关击落数 ${st.destroyed}`);
        assert(st.time >= 40 && st.time <= 150, `第 ${level.n} 关时长 ${st.time.toFixed(1)} 秒超出 40–150`);
        assert(log.maxActive <= level.simultaneous, `第 ${level.n} 关同屏 ${log.maxActive} 个，超过上限 ${level.simultaneous}`);
      }
      report.push(`${level.n}:${st.time.toFixed(0)}s/${st.correct}键`);
    }
    return report.join(' ');
  });

  test('判定：打错不掉心、不重置进度、断连击', () => {
    const game = createGame();
    game.start(LEVELS[0], { seed: 3 });
    while (game.state().phase !== 'playing') game.update(DT);
    while (game.state().targets.length === 0) game.update(DT);
    let st = game.state();
    const first = st.targets[0];
    const bad = 'abcdefghijklmnopqrstuvwxyz'.split('').find((c) => !st.candidates.includes(c));
    assert(game.key(bad) === 'miss', '没有匹配目标时应判 miss');
    st = game.state();
    assert(st.hearts === MAX_HEARTS && st.wrong === 1 && st.combo === 0, '打错不应掉心');
    // 锁定一个目标后打错：进度保留
    game.start(LEVELS[9], { seed: 5 }); // 4 字母单词关
    while (game.state().phase !== 'playing') game.update(DT);
    while (game.state().targets.length === 0) game.update(DT);
    st = game.state();
    const t0 = st.targets[0];
    assert(game.key(t0.text[0]) === 'hit', '首字母应命中');
    const wrongMid = 'abcdefghijklmnopqrstuvwxyz'.split('').find((c) => c !== t0.text[1]);
    assert(game.key(wrongMid) === 'miss', '第二个字母打错应判 miss');
    st = game.state();
    assert(st.targets[0] && st.targets[0].typed === 1 && st.lockedId != null, '打错后进度应保留、锁定应保持');
    assert(st.hearts === MAX_HEARTS, '打错不应掉心');
    // 连打对 12 个键后倍率 ×2（用无尽的自由练习，避免关卡打完）
    const game2 = createGame();
    game2.start(PRACTICE[0], { seed: 11 });
    while (game2.state().phase !== 'playing') game2.update(DT);
    let expect = 0;
    let combo = 0;
    for (let i = 0; i < 12; i++) {
      while (game2.state().targets.length === 0) game2.update(DT);
      const k = game2.state().targets[0].text[0];
      assert(game2.key(k) === 'hit', '机器人应命中');
      combo++;
      expect += 10 * (combo >= 25 ? 3 : combo >= 10 ? 2 : 1) + 50 * 1 * (combo >= 25 ? 3 : combo >= 10 ? 2 : 1);
      assert(game2.state().score === expect, `得分 ${game2.state().score} ≠ 预期 ${expect}（第 ${i + 1} 键）`);
    }
    assert(game2.state().maxCombo === 12, '最大连击应为 12');
  });

  test('撞线：不按键时流星到达防线会掉心，心用完进入失败', () => {
    const game = createGame();
    game.start(LEVELS[0], { seed: 1 });
    const seen = [];
    game.on('heart', ({ hearts }) => seen.push(hearts));
    let steps = 0;
    while (game.state().phase !== 'lost' && steps++ < 4000) game.update(DT);
    const st = game.state();
    assert(st.phase === 'lost', `应进入失败态，实际 ${st.phase}`);
    assert(st.hearts === 0 && seen.join(',') === '2,1,0', `掉心顺序不对：${seen.join(',')}`);
    assert(game.key('a') === 'ignored', '失败后按键应被忽略');
  });

  test('Boss：不操作时蓄能炮会开火、小流星会撞线，最终失败', () => {
    const game = createGame();
    game.start(LEVELS[7], { seed: 2 });
    const fires = [];
    game.on('bossFire', () => fires.push(+game.state().time.toFixed(1)));
    let steps = 0;
    while (game.state().phase !== 'lost' && steps++ < 4000) game.update(DT);
    const st = game.state();
    assert(st.phase === 'lost', 'Boss 关不操作应失败');
    assert(fires.length >= 1 && fires[0] >= 29, `蓄能炮应在 30 秒左右首次开火，实际 ${fires.join(',')}`);
    assert(st.time >= 20, `不操作时至少应撑 20 秒，实际 ${st.time.toFixed(1)} 秒`);
    assert(st.boss.idx === 0 && st.boss.active, 'Boss 不应被打败');
  });

  test('自由练习：无尽生成，Esc 结束，不计星', () => {
    const { game, st } = playBot(PRACTICE[3], { until: (s) => s.destroyed >= 20 });
    assert(st.destroyed >= 20, '自由练习应能一直打');
    assert(st.hearts === null && st.phase === 'playing', '自由练习没有心');
    game.stop();
    assert(game.state().phase === 'ended', 'Esc 后应结束');
    const sum = game.summary();
    assert(sum.stars === 0 && sum.hearts === null, '自由练习不计星');
  });

  // ---------- 存档 ----------
  test('存档：逐关解锁、星级保留最佳、飞船按星星和 Boss 解锁', () => {
    const store = storeFactory();
    assert(store.isUnlocked(1) && !store.isUnlocked(2), '初始只能打第 1 关');
    assert(store.currentLevel() === 1, '初始当前关卡应为 1');
    let r = store.recordWin(1, { stars: 3, score: 100, accuracy: 0.98, kpm: 40 });
    assert(r.newBest && r.unlocked.length === 0, '第 1 关首次通关应是新纪录');
    assert(store.isUnlocked(2) && store.currentLevel() === 2, '通关第 1 关后应解锁第 2 关');
    r = store.recordWin(1, { stars: 2, score: 500, accuracy: 0.9, kpm: 30 });
    assert(!r.newBest && store.stars(1) === 3, '更少的星不应覆盖最佳');
    for (let n = 2; n <= 4; n++) store.recordWin(n, { stars: 3, score: 100, accuracy: 1, kpm: 40 });
    assert(store.totalStars() === 12, `总星数应为 12，实际 ${store.totalStars()}`);
    assert(store.ownedShips().includes('meteor'), '10 星应解锁流星号');
    assert(!store.ownedShips().includes('dawn'), '没打 Boss 不应解锁曙光号');
    store.recordWin(8, { stars: 1, score: 100, accuracy: 1, kpm: 40 });
    assert(store.ownedShips().includes('dawn'), '击败第一大关 Boss 应解锁曙光号');
    assert(store.selectShip('dawn') && store.selectedShip().id === 'dawn', '应能选中已解锁的飞船');
    assert(!store.selectShip('phoenix'), '不应能选中未解锁的飞船');
    store.setSetting('music', false);
    assert(store.settings().music === false, '设置应能保存');
    store.reset();
    assert(store.totalStars() === 0 && !store.isUnlocked(2) && store.settings().music === false, '重置应清空进度但保留设置');
  });

  // ---------- 指法与飞船表 ----------
  test('指法表覆盖 26 个键；飞船 8 艘，星星门槛递增', () => {
    const keys = ROWS.flatMap((r) => r.keys.split(''));
    assert(keys.length === 26 && new Set(keys).size === 26, '键盘布局应恰好 26 个字母');
    keys.forEach((k) => assert(/^([lr])-(pinky|ring|middle|index)$/.test(FINGER_OF[k]), `键 ${k} 没有手指归属`));
    assert(SHIPS.length === 8, '应有 8 艘飞船');
    const starShips = SHIPS.filter((s) => s.need.stars != null).map((s) => s.need.stars);
    assert(starShips.join(',') === '10,28,52', `星星飞船门槛不对：${starShips}`);
    for (let b = 0; b < 4; b++) assert(SHIPS.some((s) => s.need.boss === b), `缺少第 ${b} 大关 Boss 的专属飞船`);
    assert(!isShipUnlocked(SHIPS[1], { stars: 9, bossBeaten: [false, false, false, false] }), '9 星不应解锁流星号');
    assert(isShipUnlocked(SHIPS[1], { stars: 10, bossBeaten: [false, false, false, false] }), '10 星应解锁流星号');
  });

  return tests;
}

function mulberry(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// 跑完所有测试，返回 [{ name, ok, detail }]。onStart(name) 在每个测试开始前调用（调试用）
export function runLogicTests(storeFactory, onStart) {
  return makeTests(storeFactory).map((t) => {
    if (onStart) onStart(t.name);
    try { return { name: t.name, ok: true, detail: t.fn() || '' }; }
    catch (err) { return { name: t.name, ok: false, detail: String((err && err.message) || err) }; }
  });
}
