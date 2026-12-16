// 词表整理 + 生成器：按关卡配置筛出词表，并在保证“同屏目标首字母不重复”的前提下随机抽词。
import { EN_WORDS } from './data/words-en.js';
import { HANZI } from './data/words-zh-1.js';
import { ZH_WORDS } from './data/words-zh-2.js';

// 去掉声调符号并去掉空格：māo → mao，nǐ hǎo → nihao
export function stripTones(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '');
}

const COMBO = /(ee|oo|th|sh|ch|tch|ck|wh|ph)/;

export function zhMatches(filter, hanzi, text) {
  const n = hanzi.length;
  switch (filter) {
    case 'two': return n === 2;
    case 'two-short': return n === 2 && text.length <= 8;
    case 'two-long': return n === 2 && text.length >= 9;
    case 'three': return n === 3;
    case 'two-three': return n === 2 || n === 3;
    case 'idiom': return n === 4;
    case 'idiom-three': return n === 3 || n === 4;
    default: return true;
  }
}

export function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 把某一关能出现的所有内容整理成统一的条目：
//   letter / letters { text }            en { text, hint: 'emoji 中文' }
//   hanzi { text: 拼音字母, hanzi, py: [带调拼音] }     zh { text, hanzi, py: [每字一个带调拼音], hint: emoji }
export function buildItems(level) {
  let items = [];
  switch (level.kind) {
    case 'letters':
      items = (level.letters || 'abcdefghijklmnopqrstuvwxyz').split('').map((c) => ({ kind: 'letter', text: c, upper: !!level.upper }));
      break;
    case 'en':
      items = EN_WORDS.map(([w, e, zh]) => ({ kind: 'en', text: w, hint: `${e} ${zh}` }))
        .filter((it) => (!level.len || (it.text.length >= level.len[0] && it.text.length <= level.len[1]))
          && (level.filter !== 'combo' || COMBO.test(it.text)));
      break;
    case 'hanzi':
      // py = 带声调拼音（NFC，保证一个字母一个码点），pl = 对应的纯字母
      items = HANZI.map(([h, p]) => {
        const py = [p.normalize('NFC')];
        return { kind: 'hanzi', text: py.map(stripTones).join(''), hanzi: h, py, pl: py.map(stripTones) };
      })
        .filter((it) => (!level.len || (it.text.length >= level.len[0] && it.text.length <= level.len[1]))
          && (level.filter !== 'zhchsh' || /^(zh|ch|sh)/.test(it.text)));
      break;
    case 'zh':
      items = ZH_WORDS.map(([w, p, e]) => {
        const py = p.split(' ').map((s) => s.normalize('NFC'));
        return { kind: 'zh', text: py.map(stripTones).join(''), hanzi: w, py, pl: py.map(stripTones), hint: e || '' };
      })
        .filter((it) => !level.filter || zhMatches(level.filter, it.hanzi, it.text));
      break;
    default:
      items = [];
  }
  const seen = new Set();
  return items.filter((it) => { if (seen.has(it.text)) return false; seen.add(it.text); return true; });
}

function makeBossSegments(level, items, rng) {
  const { segments, segLen } = level.boss;
  if (level.kind === 'letters') {
    // 每段是一串不重复的字母
    const letters = (level.letters || 'abcdefghijklmnopqrstuvwxyz').split('');
    const segs = [];
    for (let i = 0; i < segments; i++) {
      const len = segLen[0] + Math.floor(rng() * (segLen[1] - segLen[0] + 1));
      segs.push({ kind: 'letters', text: shuffle(letters, rng).slice(0, len).join('') });
    }
    return segs;
  }
  const byLen = items.filter((it) => {
    const n = level.kind === 'zh' ? it.hanzi.length : it.text.length;
    return n >= segLen[0] && n <= segLen[1];
  });
  const pool = byLen.length >= segments ? byLen : items;
  return shuffle(pool, rng).slice(0, segments).map((it) => ({ ...it }));
}

export function createSpawner(level, items, rng) {
  const sp = { items, last: null, bossSegs: level.boss ? makeBossSegments(level, items, rng) : null };

  // 抽一个条目：避开同屏已有的首字母、不连续重复；avoid = 额外要避开的首字母集合
  sp.pick = (activeFirsts, avoid) => {
    const free = (it) => !activeFirsts.has(it.text[0]);
    let pool = items.filter((it) => free(it) && it !== sp.last && !(avoid && avoid.has(it.text[0])));
    if (!pool.length) pool = items.filter((it) => free(it) && it !== sp.last);
    if (!pool.length) pool = items.filter(free);
    if (!pool.length) pool = items;
    const it = pool[Math.floor(rng() * pool.length)];
    sp.last = it;
    return it;
  };
  return sp;
}
