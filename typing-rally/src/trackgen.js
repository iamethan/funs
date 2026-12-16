// 关卡生成：按关卡配置从词库抽词、分到一道道闸里、标出金色路牌、算出赛道长度和对手配速。
// 带种子，同一个种子生成的关卡一样。
import { LETTER_GROUPS, lettersUpTo } from './data/letters.js';
import { WORDS_EN } from './data/words-en.js';
import { CHARS_ZH, WORDS_ZH } from './data/words-zh.js';
import { toned } from './pinyin.js';
import { CONFIG } from './config.js';
import { rng, hashStr, shuffle } from './util.js';

// 词库统一成一种结构：key 去重用，text 是要敲的字母，label 是显示用的
function buildItems() {
  const out = { letters: [], en: [], zh1: [], zh2: [] };
  for (const c of 'abcdefghijklmnopqrstuvwxyz') out.letters.push({ key: c, text: c, kind: 'letters', label: { ch: c } });
  for (const { w, zh } of WORDS_EN) out.en.push({ key: w, text: w, kind: 'en', label: { en: w, zh } });
  for (const [hanzi, py, tone] of CHARS_ZH) out.zh1.push({ key: hanzi, text: py, kind: 'zh1', label: { hanzi, py: [toned(py, tone)] } });
  for (const [word, py, tones] of WORDS_ZH) {
    out.zh2.push({ key: word, text: py.join(''), kind: 'zh2', label: { hanzi: word, py: py.map((p, i) => toned(p, tones[i])) } });
  }
  return out;
}
export const ITEMS = buildItems();

// 这一关能抽的词
export function poolFor(level) {
  if (level.kind === 'letters') return lettersUpTo(level.index).map((c) => ({ key: c, text: c, kind: 'letters', label: { ch: c } }));
  const [a, b] = level.band;
  if (level.kind === 'en') return ITEMS.en.filter((it) => it.text.length >= a && it.text.length <= b);
  if (level.kind === 'zh1') return ITEMS.zh1.filter((it) => it.text.length >= a && it.text.length <= b);
  return ITEMS.zh2.filter((it) => it.label.hanzi.length >= a && it.label.hanzi.length <= b);
}

// 给定一批词，分成一道道闸（每道闸 signs 块路牌，最后一块可以不满），同一道闸里首字母不能相同
export function groupGates(items, signs) {
  const gates = [];
  for (let i = 0; i < items.length; i += signs) gates.push({ at: 0, signs: items.slice(i, i + signs).map((it) => ({ ...it, pos: 0, golden: false })) });
  return gates;
}

// 抽 count 个词：同一关里尽量不重复、同一道闸里首字母不同、不和上一个相同
function sampleItems(level, r) {
  const pool = poolFor(level);
  if (level.kind === 'letters') return sampleLetters(level, r);
  const signs = level.signs;
  const canAvoidReuse = pool.length >= level.count * 1.5;
  const pickOne = () => pool[Math.floor(r() * pool.length)];
  const out = [];
  const used = new Set();
  for (let i = 0; i < level.count; i++) {
    const gateStart = out.length - (out.length % signs);
    const inGate = out.slice(gateStart);
    let chosen = null;
    // 先按全部约束抽；抽不到再一步步放宽
    const relax = canAvoidReuse ? [0, 1, 2, 3] : [1, 2, 3];
    outer: for (const lvl of relax) {
      for (let tries = 0; tries < 300; tries++) {
        const it = pickOne();
        if (lvl < 1 && used.has(it.key)) continue;
        if (lvl < 2 && inGate.some((o) => o.text[0] === it.text[0])) continue;
        if (lvl < 3 && out.length && out[out.length - 1].key === it.key && pool.length > 1) continue;
        chosen = it;
        break outer;
      }
    }
    if (!chosen) chosen = pickOne();
    out.push(chosen);
    used.add(chosen.key);
  }
  return out;
}

// 字母关的抽法（纯随机抽会漏键：一局里某个刚学的键一次都不出现）。先保底、再补足、最后洗牌：
//   保底：这一关新学的键每个至少 minNew 次，上一关刚学的键每个至少 minRecent 次（config.letters）
//   补足：剩下的名额先给更早学过的键——打乱后各发一次，都发过了还有名额，再把全部学过的键打乱、各发一次
function sampleLetters(level, r) {
  const cfg = CONFIG.letters;
  const k = level.index;
  const fresh = LETTER_GROUPS[k] || [];
  const recent = k > 0 ? LETTER_GROUPS[k - 1] : [];
  const learned = lettersUpTo(k);
  const older = learned.filter((c) => !fresh.includes(c) && !recent.includes(c));
  const bag = [];
  for (let i = 0; i < cfg.minNew[k]; i++) bag.push(...fresh);
  for (let i = 0; i < cfg.minRecent[k]; i++) bag.push(...recent);
  bag.length = Math.min(bag.length, level.count);
  let round = shuffle(r, older);
  while (bag.length < level.count) {
    if (!round.length) round = shuffle(r, learned);
    bag.push(round.pop());
  }
  return dealLetters(bag, level.signs, r).map((c) => ({ key: c, text: c, kind: 'letters', label: { ch: c } }));
}

// 把一袋字母排成一列：同一道闸里的路牌字母不同，相邻两块也不同。
// 每次从还拿得出来的字母里随机拿一个，但不拿"拿完之后剩下的排不开"的；真排不开了就整袋重新排
function dealLetters(bag, signs, r) {
  const total = bag.length;
  for (let attempt = 0; ; attempt++) {
    const left = new Map();
    for (const c of bag) left.set(c, (left.get(c) || 0) + 1);
    const out = [];
    let broken = false;
    while (out.length < total && !broken) {
      const avail = [...left.keys()].filter((c) => left.get(c) > 0);
      const prev = out[out.length - 1];
      const gate = out.slice(out.length - (out.length % signs));
      // 放下 c 以后还排得开吗：连同 c 算在一起，每种字母都不能多到必然有两块挨着；
      // 这道闸剩下的位置（如果有）也凑得出那么多互不相同的字母
      const slots = Math.min(signs - 1 - (out.length % signs), total - out.length - 1);
      const fits = (c) => {
        const room = Math.ceil((total - out.length) / 2);
        let distinct = 0;
        for (const x of avail) {
          const k = left.get(x) - (x === c ? 1 : 0);
          if (k + (x === c ? 1 : 0) > room) return false;
          if (k > 0 && x !== c && !gate.includes(x)) distinct += 1;
        }
        return distinct >= slots;
      };
      let ok = avail.filter((c) => c !== prev && !gate.includes(c));
      // 实在挑不出来：先允许和上一块路牌相同，再允许同一道闸里重复——这就是排不开了
      if (!ok.length) ok = avail.filter((c) => !gate.includes(c));
      if (!ok.length) ok = avail;
      broken = ok.some((c) => c === prev || gate.includes(c));
      const safe = ok.filter(fits);
      const list = safe.length ? safe : ok;
      const c = list[Math.floor(r() * list.length)];
      left.set(c, left.get(c) - 1);
      out.push(c);
    }
    if (!broken || attempt >= 50) return out;
  }
}

// 给关卡补上闸门位置、赛道长度、预计用时、对手配速
function layout(level, gates) {
  const g = CONFIG.gate;
  const rv = CONFIG.rival;
  // 两道闸的间距 = 这道闸的字母数 × 每个字母的里程：打完这道闸的字母，车正好开到闸前
  let at = 0;
  for (const gt of gates) {
    const letters = gt.signs.reduce((m, s) => m + s.text.length, 0);
    at += Math.min(g.maxSpacing, letters * g.stride);
    gt.at = at;
  }
  const length = at + g.finishDist;
  const totalChars = gates.reduce((n, gt) => n + gt.signs.reduce((m, s) => m + s.text.length, 0), 0);
  // 一局有多长由打字决定：预计用时 ≈ 把字母打完的时间 + 最后冲向终点的时间
  const expectTime = totalChars / (level.rival.rate || 1) + rv.sprint + rv.pad;
  return { length, totalChars, expectTime, pace: length / (expectTime * rv.paceFactor) };
}

// 正式关卡
export function buildLevel(level, seed) {
  const s = seed === undefined ? ((Date.now() ^ hashStr(level.id)) >>> 0) : seed;
  const r = rng(s);
  const items = sampleItems(level, r);
  const gates = groupGates(items, level.signs);
  // 金色路牌：不在第一道闸，随机挑 level.golden 块
  const spots = [];
  gates.forEach((gt, gi) => gt.signs.forEach((sg, si) => { if (gi > 0) spots.push([gi, si]); }));
  for (const [gi, si] of shuffle(r, spots).slice(0, level.golden)) gates[gi].signs[si].golden = true;
  return { id: level.id, level, seed: s, gates, ...layout(level, gates), practice: false };
}

// "只练打错的"：只给出过错的词，没有对手、没有金色路牌；不够 minItems 个就从这一关的词库里补
export function buildPractice(level, mistakeItems, seed) {
  const s = seed === undefined ? ((Date.now() ^ hashStr(level.id + 'p')) >>> 0) : seed;
  const r = rng(s);
  const pool = poolFor(level);
  const items = [];
  const seen = new Set();
  for (const it of mistakeItems || []) {
    if (it && it.text && !seen.has(it.key)) { items.push(it); seen.add(it.key); }
  }
  let guard = 0;
  while (items.length < CONFIG.practice.minItems && guard++ < 500) {
    const it = pool[Math.floor(r() * pool.length)];
    if (!seen.has(it.key)) { items.push(it); seen.add(it.key); }
  }
  const gates = groupGates(items, 1);
  return { id: level.id, level, seed: s, gates, ...layout(level, gates), practice: true, pace: 0 };
}
