// 汉语拼音声调标调与拆分工具（支持标准 a > o > e > i/u 靠后规则）

const TONE_MAP = {
  a: ['a', 'ā', 'á', 'ǎ', 'à', 'a'],
  e: ['e', 'ē', 'é', 'ě', 'è', 'e'],
  i: ['i', 'ī', 'í', 'ǐ', 'ì', 'i'],
  o: ['o', 'ō', 'ó', 'ǒ', 'ò', 'o'],
  u: ['u', 'ū', 'ú', 'ǔ', 'ù', 'u'],
  v: ['ü', 'ǖ', 'ǘ', 'ǚ', 'ǜ', 'ü'],
};

export function stripTone(numbered) {
  return String(numbered).toLowerCase().replace(/[1-5]/g, '');
}

export function markTone(numbered) {
  const raw = String(numbered).trim().toLowerCase();
  const m = raw.match(/^([a-zv]+)([1-5]?)$/);
  if (!m) return raw;
  const base = m[1];
  const tone = m[2] ? parseInt(m[2], 10) : 5;
  if (tone === 5 || !tone) return base.replace(/v/g, 'ü');

  let idx = -1;
  if (base.includes('a')) idx = base.indexOf('a');
  else if (base.includes('o')) idx = base.indexOf('o');
  else if (base.includes('e')) idx = base.indexOf('e');
  else {
    // i 和 u 并列标在后面
    for (let i = base.length - 1; i >= 0; i--) {
      if ('iuv'.includes(base[i])) {
        idx = i;
        break;
      }
    }
  }
  if (idx < 0) return base;
  const ch = base[idx];
  const rep = (TONE_MAP[ch] && TONE_MAP[ch][tone]) || ch;
  return (base.slice(0, idx) + rep + base.slice(idx + 1)).replace(/v/g, 'ü');
}

export function getInitialHint(plain) {
  if (!plain) return '';
  if (/^(zh|ch|sh)/.test(plain)) return plain.slice(0, 2);
  return plain[0];
}

export function parseZhEntry(hanziStr, pinyinStr) {
  const chars = Array.from(hanziStr);
  const syllablesRaw = pinyinStr.trim().split(/\s+/);
  const syllables = chars.map((hanzi, i) => {
    const raw = syllablesRaw[i] || '';
    const plain = stripTone(raw);
    const marked = markTone(raw);
    return {
      hanzi,
      raw,
      plain,
      marked,
      initial: getInitialHint(plain),
    };
  });
  return {
    hanzi: hanziStr,
    syllables,
    target: syllables.map((s) => s.plain).join(''),
  };
}
