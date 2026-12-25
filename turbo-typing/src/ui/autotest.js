// 内置逻辑与字形像素级自测套件（可通过 window.__game.runSelfTest() 触发）
import { LEVELS } from '../data/levels.js';
import { LETTER_GROUPS, EN_WORDS, ZH_SINGLE, ZH_WORDS, ZH_IDIOMS, ZH_PHRASES } from '../data/vocab.js';
import { generateLevelItems, generateDrillItems, generateEndlessBatch } from '../core/generator.js';
import { TypingSession } from '../core/typing.js';
import { RaceEngine } from '../core/race.js';
import { markTone, stripTone } from '../core/pinyin.js';
import { PLAYER_CARS } from '../data/cars.js';
import { Store } from '../core/store.js';

export function runSelfTest() {
  const failures = [];
  let checks = 0;
  const assert = (cond, msg) => {
    checks++;
    if (!cond) failures.push(msg);
  };

  // 1. 字母分组严格覆盖 26 个唯一小写字母
  const allLetters = LETTER_GROUPS.flatMap((g) => g.newKeys);
  assert(allLetters.length === 26, `Expected 26 letters, got ${allLetters.length}`);
  assert(new Set(allLetters).size === 26, 'Duplicate letters in LETTER_GROUPS');

  // 2. 英文词库体检
  for (const [k, arr] of Object.entries(EN_WORDS)) {
    assert(arr.length >= 20, `EN pool ${k} too small: ${arr.length}`);
    for (const [w, m] of arr) {
      assert(/^[a-z]+$/.test(w), `Invalid English word: ${w}`);
      assert(typeof m === 'string' && m.length > 0, `Missing meaning for ${w}`);
    }
  }

  // 3. 中文词库与拼音标调体检
  const zhPools = [
    ...Object.values(ZH_SINGLE).flat(),
    ...Object.values(ZH_WORDS).flat(),
    ...Object.values(ZH_IDIOMS).flat(),
    ...ZH_PHRASES,
  ];
  assert(zhPools.length >= 250, `Chinese vocab size ${zhPools.length}`);
  for (const [h, py] of zhPools) {
    const syls = py.trim().split(/\s+/);
    assert(Array.from(h).length === syls.length, `Syllable mismatch: ${h} -> ${py}`);
    assert(!/[vü]/.test(py), `Unexpected ü in ${h}: ${py}`);
    for (const s of syls) {
      const plain = stripTone(s);
      assert(/^[a-z]+$/.test(plain), `Bad syllable ${s} in ${h}`);
      const marked = markTone(s);
      assert(marked.length === plain.length, `Marked tone length mismatch ${s} -> ${marked}`);
    }
  }

  // 4. 全部 25 关出题与机器人通关模拟
  assert(LEVELS.length === 25, `Expected 25 levels, got ${LEVELS.length}`);
  const learnedSoFar = new Set();
  for (const lvl of LEVELS) {
    if (lvl.mode === 'letter') {
      const grp = LETTER_GROUPS[lvl.letterGroup];
      for (const k of grp.newKeys) learnedSoFar.add(k);
    }
    for (const seed of [101, 202, 303]) {
      const items = generateLevelItems(lvl, seed);
      assert(items.length === lvl.count, `${lvl.id} generated ${items.length} != ${lvl.count}`);
      if (lvl.mode === 'letter') {
        for (const it of items) assert(learnedSoFar.has(it.target), `${lvl.id} has unlearned key ${it.target}`);
        for (let i = 1; i < items.length; i++) {
          assert(items[i].target !== items[i - 1].target, `${lvl.id} adjacent duplicate ${items[i].target}`);
        }
      }
    }

    // 机器人测试：高速零错误 (3.0 kps) 必赢 3 星；完全不敲必输
    const items = generateLevelItems(lvl, 777);
    const fastRace = new RaceEngine(lvl, items, { skipCountdown: true });
    let timer = 0;
    const keyInterval = 1 / 3.0;
    let keyAcc = 0;
    while (fastRace.phase !== 'finished' && timer < 120) {
      fastRace.step(0.05);
      timer += 0.05;
      keyAcc += 0.05;
      while (keyAcc >= keyInterval && fastRace.phase === 'racing') {
        keyAcc -= keyInterval;
        const ch = fastRace.typing.expectedChar;
        if (ch) fastRace.handleKey(ch);
      }
    }
    assert(fastRace.phase === 'finished', `${lvl.id} fast bot did not finish`);
    assert(fastRace.result && fastRace.result.won && fastRace.result.stars === 3, `${lvl.id} fast bot failed 3-star win`);
    // 冲线后滑行 1.5s 必须平稳落地在路面（jumpHeight === 0），绝不在高空定格消失
    for (let c = 0; c < 30; c++) fastRace.step(0.05);
    assert(fastRace.jumpHeight === 0, `${lvl.id} car stayed airborne after finish: ${fastRace.jumpHeight}`);

    const idleRace = new RaceEngine(lvl, items, { skipCountdown: true });
    let idleT = 0;
    while (idleRace.phase !== 'finished' && idleT < 120) {
      idleRace.step(0.05);
      idleT += 0.05;
    }
    assert(idleRace.phase === 'finished' && idleRace.result && !idleRace.result.won, `${lvl.id} idle bot should lose`);
  }

  // 5. l / i 防混淆专项状态机验证 + 盲打自动提示验证
  const liSession = new TypingSession([{ kind: 'letter', target: 'l', hintMode: 'full' }]);
  const wrongL = liSession.handleKey('i');
  assert(!wrongL.correct && wrongL.confusion && wrongL.confusion.type === 'l_not_i', 'l vs i confusion not flagged');
  const blindSession = new TypingSession([{ kind: 'zhWord', target: 'qiche', hanzi: '汽车', hintMode: 'blind' }]);
  blindSession.handleKey('x');
  assert(!blindSession.hintRevealed, 'blind hint revealed too early');
  blindSession.handleKey('x');
  assert(blindSession.hintRevealed, 'blind hint should auto-reveal after 2 mistakes');

  // 6. 维修站特训、无尽出题、全车 100% 免费切换 & 实体障碍物理自测
  const drill = generateDrillItems({ l: 5, i: 3 }, [], 42);
  assert(drill.length >= 12, 'Drill items count');
  const endless = generateEndlessBatch(0, 99);
  assert(endless.length >= 3, 'Endless batch generation');

  // 全部 8 款现实爆款名车零金币直接装备验证
  const testStore = new Store();
  assert(PLAYER_CARS.length === 8, `Expected 8 real cars, got ${PLAYER_CARS.length}`);
  for (const car of PLAYER_CARS) {
    const eq = testStore.equip('car', car.id);
    assert(eq.ok && testStore.data.equippedCar === car.id, `Free equip failed for ${car.id}`);
  }

  // 障碍物理验证：撞碎栅栏生成活跃刚体碎片 + 道闸抬杆过冲 + 悬架弹簧回弹
  const physLvl = LEVELS[5]; // 2-1 英文短词，含 fence / gate / speed_bumps / step_ramp
  const physItems = generateLevelItems(physLvl, 999);
  const physRace = new RaceEngine(physLvl, physItems, { skipCountdown: true });
  // 打完前 4 个词触发全部 4 类物理障碍
  let pGuard = 0;
  let sawFenceDebris = false;
  let sawGateOpen = false;
  let sawSuspBounce = false;
  while (physRace.typing.completedWords < 5 && physRace.phase === 'racing' && pGuard++ < 220) {
    const ch = physRace.typing.expectedChar;
    if (ch) physRace.handleKey(ch);
    for (let s = 0; s < 4; s++) {
      physRace.step(0.04);
      if (physRace.debris.items.some((d) => d.active)) sawFenceDebris = true;
      if (physRace.obstacles.some((o) => o.hinge && o.hinge.angle > 0.6)) sawGateOpen = true;
      if (Math.abs(physRace.suspension.suspY) > 0.015) sawSuspBounce = true;
    }
  }
  assert(sawFenceDebris, 'Fence smash should spawn active rigid-body debris');
  assert(sawGateOpen, 'Gate hinge should swing open with spring physics');
  assert(sawSuspBounce, 'Chassis suspension should respond physically to acceleration/bumps');

  // 7. 像素级 l vs I vs i 字形辨识度检测（防止字体混淆）
  let glyphDistLI = 0;
  let glyphDistLi = 0;
  try {
    const sampleGlyph = (ch) => {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, 64, 64);
      ctx.fillStyle = '#fff';
      ctx.font = '800 44px "Menlo", "Consolas", "DejaVu Sans Mono", "Liberation Mono", "Courier New", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ch, 32, 34);
      return ctx.getImageData(0, 0, 64, 64).data;
    };
    const diffPixels = (a, b) => {
      let diff = 0;
      let union = 0;
      for (let i = 0; i < a.length; i += 4) {
        const onA = a[i] > 100;
        const onB = b[i] > 100;
        if (onA || onB) union++;
        if (onA !== onB) diff++;
      }
      return union ? diff / union : 0;
    };
    const pxLowerL = sampleGlyph('l');
    const pxUpperI = sampleGlyph('I');
    const pxLowerI = sampleGlyph('i');
    glyphDistLI = Number(diffPixels(pxLowerL, pxUpperI).toFixed(3));
    glyphDistLi = Number(diffPixels(pxLowerL, pxLowerI).toFixed(3));
    assert(glyphDistLI >= 0.25, `Lowercase l and uppercase I look too similar! diff=${glyphDistLI}`);
    assert(glyphDistLi >= 0.25, `Lowercase l and lowercase i look too similar! diff=${glyphDistLi}`);
  } catch (e) {
    failures.push(`Glyph check error: ${e.message}`);
  }

  return {
    ok: failures.length === 0,
    checks,
    failures,
    glyphDistLI,
    glyphDistLi,
  };
}
