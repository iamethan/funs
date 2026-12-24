// 关卡题目生成器（带种子 PRNG、字母关新键保底、l/i 辨识穿插、错题特训、无尽出题）
import { LETTER_GROUPS, EN_WORDS, ZH_SINGLE, ZH_WORDS, ZH_IDIOMS, ZH_PHRASES } from '../data/vocab.js';
import { parseZhEntry } from './pinyin.js';

export function makeRng(seed) {
  let s = (seed >>> 0) || 123456789;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rng) {
  const out = arr.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pickUnique(pool, count, rng) {
  const result = [];
  while (result.length < count) {
    const batch = shuffle(pool, rng);
    for (const item of batch) {
      if (result.length >= count) break;
      if (result.length > 0 && result[result.length - 1] === item) continue;
      result.push(item);
    }
  }
  return result;
}

export function makeLetterItem(ch) {
  return {
    kind: 'letter',
    target: ch,
    display: ch,
    hintMode: 'full',
    meaning: ch === 'l' ? '小写 l (带小弯钩 · 右手无名指)' : ch === 'i' ? '小写 i (头顶圆点 · 右手中指)' : '',
    speak: '',
  };
}

export function makeEnItem([word, meaning]) {
  return {
    kind: 'en',
    target: word.toLowerCase(),
    display: word.toLowerCase(),
    meaning,
    hintMode: 'full',
    speak: word.toLowerCase(),
  };
}

export function makeZhItem([hanzi, py], hintMode = 'full') {
  const parsed = parseZhEntry(hanzi, py);
  return {
    kind: parsed.syllables.length === 1 ? 'zh1' : 'zhWord',
    target: parsed.target,
    hanzi: parsed.hanzi,
    syllables: parsed.syllables,
    hintMode,
    meaning: '',
    speak: '',
  };
}

function generateLetterItems(groupIdx, count, rng) {
  const group = LETTER_GROUPS[groupIdx];
  const newKeys = group.newKeys.slice();
  const prevKeys = groupIdx > 0 ? LETTER_GROUPS[groupIdx - 1].newKeys.slice() : [];
  const olderKeys = [];
  for (let i = 0; i < groupIdx - 1; i++) olderKeys.push(...LETTER_GROUPS[i].newKeys);

  const bag = [];
  // 新键保底：每个新学字母至少出现 2~3 次（1-1 和 1-5 的新键更充分）
  const newMin = newKeys.length <= 3 ? 4 : newKeys.length <= 5 ? 3 : 2;
  for (const k of newKeys) {
    for (let i = 0; i < newMin; i++) bag.push(k);
  }
  // 上一关刚学的键至少复习 1 次
  for (const k of prevKeys) bag.push(k);
  // 若已同时学过 l 和 i，专门加入一组 l / i 强化对比练习
  const allLearned = [];
  for (let i = 0; i <= groupIdx; i++) allLearned.push(...LETTER_GROUPS[i].newKeys);
  if (allLearned.includes('l') && allLearned.includes('i') && bag.length + 2 <= count) {
    bag.push('l', 'i');
  }
  // 剩余名额从所有已学键均衡补充
  const reviewPool = shuffle([...newKeys, ...prevKeys, ...olderKeys], rng);
  let rIdx = 0;
  while (bag.length < count) {
    bag.push(reviewPool[rIdx % reviewPool.length]);
    rIdx++;
  }
  const trimmed = bag.slice(0, count);

  // 打乱且尽量确保相邻两题不重复同一个字母
  let best = shuffle(trimmed, rng);
  for (let attempt = 0; attempt < 25; attempt++) {
    const candidate = shuffle(trimmed, rng);
    let adjDup = 0;
    for (let i = 1; i < candidate.length; i++) {
      if (candidate[i] === candidate[i - 1]) adjDup++;
    }
    if (adjDup === 0) {
      best = candidate;
      break;
    }
    // 局部交换消重
    for (let i = 1; i < candidate.length; i++) {
      if (candidate[i] === candidate[i - 1]) {
        for (let j = 0; j < candidate.length; j++) {
          if (candidate[j] !== candidate[i] && candidate[j] !== candidate[i - 1] && (j === 0 || candidate[j - 1] !== candidate[i])) {
            [candidate[i], candidate[j]] = [candidate[j], candidate[i]];
            break;
          }
        }
      }
    }
    let afterDup = 0;
    for (let i = 1; i < candidate.length; i++) if (candidate[i] === candidate[i - 1]) afterDup++;
    if (afterDup === 0) {
      best = candidate;
      break;
    }
  }
  return best.map(makeLetterItem);
}

function getPoolByKey(poolKey) {
  switch (poolKey) {
    case 'en3': return EN_WORDS.en3;
    case 'en4': return EN_WORDS.en4;
    case 'en5': return EN_WORDS.en5;
    case 'en6': return EN_WORDS.en6;
    case 'en7': return EN_WORDS.en7;
    case 'zh1_2': return ZH_SINGLE.zh1_2;
    case 'zh1_3': return ZH_SINGLE.zh1_3;
    case 'zh1_4': return ZH_SINGLE.zh1_4;
    case 'zh1_5': return ZH_SINGLE.zh1_5;
    case 'zh1_all': return [...ZH_SINGLE.zh1_2, ...ZH_SINGLE.zh1_3, ...ZH_SINGLE.zh1_4, ...ZH_SINGLE.zh1_5];
    case 'zh2_easy': return ZH_WORDS.zh2_easy;
    case 'zh2_car': return ZH_WORDS.zh2_car;
    case 'zh3': return ZH_WORDS.zh3;
    case 'zh2_blind': return ZH_WORDS.zh2_blind;
    case 'zh_multi_blind': return [...ZH_WORDS.zh2_blind, ...ZH_WORDS.zh3];
    case 'zh4_a': return ZH_IDIOMS.zh4_a;
    case 'zh4_b': return ZH_IDIOMS.zh4_b;
    case 'zh4_all': return [...ZH_IDIOMS.zh4_a, ...ZH_IDIOMS.zh4_b];
    case 'zh_phrase': return ZH_PHRASES;
    case 'zh_final': return [...ZH_IDIOMS.zh4_a, ...ZH_IDIOMS.zh4_b, ...ZH_PHRASES];
    default: return EN_WORDS.en3;
  }
}

export function generateLevelItems(level, seed = Date.now()) {
  const rng = makeRng(seed);
  if (level.mode === 'letter') {
    return generateLetterItems(level.letterGroup, level.count, rng);
  }
  const pool = getPoolByKey(level.pool);
  const picked = pickUnique(pool, level.count, rng);
  if (level.mode === 'en') {
    return picked.map(makeEnItem);
  }
  return picked.map((entry) => makeZhItem(entry, level.hintMode || 'full'));
}

// 维修站错题特训出题
export function generateDrillItems(wrongKeysMap, wrongItemsList, seed = Date.now()) {
  const rng = makeRng(seed);
  const items = [];

  // 先加入历史打错的词/字（最多 8 个）
  if (wrongItemsList && wrongItemsList.length > 0) {
    const picked = shuffle(wrongItemsList, rng).slice(0, 8);
    for (const entry of picked) {
      if (entry.kind === 'letter') items.push(makeLetterItem(entry.target));
      else if (entry.kind === 'en') items.push(makeEnItem([entry.target, entry.meaning || '错词巩固']));
      else if (entry.hanzi && entry.rawPinyin) items.push(makeZhItem([entry.hanzi, entry.rawPinyin], 'full'));
    }
  }

  // 再补充最常打错的字母单键练习（特别是 l / i）
  const sortedKeys = Object.entries(wrongKeysMap || {})
    .filter(([k, v]) => /^[a-z]$/.test(k) && v > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([k]) => k);

  const keyPool = sortedKeys.length > 0 ? sortedKeys : ['l', 'i', 'f', 'j', 'k', 'd'];
  while (items.length < 12) {
    const k = keyPool[Math.floor(rng() * keyPool.length)];
    if (items.length > 0 && items[items.length - 1].kind === 'letter' && items[items.length - 1].target === k && keyPool.length > 1) {
      continue;
    }
    items.push(makeLetterItem(k));
  }
  return items;
}

// 无尽极速赛动态生成下一批题目
export function generateEndlessBatch(waveIndex, seed = Date.now()) {
  const rng = makeRng(seed + waveIndex * 997);
  const pools = [
    () => pickUnique([...EN_WORDS.en4, ...EN_WORDS.en5], 4, rng).map(makeEnItem),
    () => pickUnique([...ZH_SINGLE.zh1_3, ...ZH_SINGLE.zh1_4], 4, rng).map((e) => makeZhItem(e, 'full')),
    () => pickUnique([...ZH_WORDS.zh2_car, ...ZH_WORDS.zh3], 4, rng).map((e) => makeZhItem(e, waveIndex >= 3 ? 'blind' : 'full')),
    () => pickUnique([...EN_WORDS.en6, ...EN_WORDS.en7], 4, rng).map(makeEnItem),
    () => pickUnique([...ZH_IDIOMS.zh4_a, ...ZH_IDIOMS.zh4_b, ...ZH_PHRASES], 3, rng).map((e) => makeZhItem(e, waveIndex >= 2 ? 'initials' : 'full')),
  ];
  return pools[waveIndex % pools.length]();
}
