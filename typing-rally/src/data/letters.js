// 字母关 6 关的键位顺序：每关引入的"新键"。前几关练过的键后面接着出现。
// 每关保证每个新键都练得到，保底次数见 config.letters，抽法见 trackgen.js 的 sampleLetters。
export const LETTER_GROUPS = [
  ['a', 's', 'd', 'f', 'j', 'k', 'l'], // 第 1 关：基准键，食指放在 F 和 J 的凸点上
  ['e', 'i'], // 第 2 关：中指往上，左右手对称的一对
  ['g', 'h', 'r', 'u'], // 第 3 关：食指往里（g h）、往上（r u）
  ['t', 'o', 'n', 'v'], // 第 4 关：剩下字母里最常用的四个
  ['m', 'c', 'y', 'w', 'b'], // 第 5 关：下排、上排补齐常用键
  ['p', 'q', 'x', 'z'], // 第 6 关（Boss）：小指、无名指管的冷门键
];
export const ALL_LETTERS = 'abcdefghijklmnopqrstuvwxyz'.split('');

// 到第 k 关为止学过的键
export function lettersUpTo(k) {
  const out = new Set();
  for (let i = 0; i <= k && i < LETTER_GROUPS.length; i++) for (const c of LETTER_GROUPS[i]) out.add(c);
  return [...out];
}
