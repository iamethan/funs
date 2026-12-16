// 关卡表与全局常量。四大关（字母 → 英文单词 → 中文单字 → 中文词语）各 8 关，每关第 8 关是 Boss。
// fall = 流星从出现（字母一露头就完整可见）到撞上底部防线要多少秒；count = 本关要打掉的目标数；gap = 两颗流星最短间隔秒数。
// 纵向位置在逻辑里用 0→1 的进度表示（0 = 刚出现，1 = 到达防线），实际画面高度由 scene 决定。

export const FIELD_W = 21; // 游玩区逻辑宽度（世界单位），横向坐标在 -10.5 … 10.5 之间
export const MAX_HEARTS = 3;
export const SAVE_KEY = 'typing-guardian-save-v1';

export const TIERS = [
  { id: 'letters', name: '字母星云', short: '字母', kind: 'letters', model: 'meteor',
    colors: { a: '#6a3df5', b: '#1b1050', accent: '#c9b6ff', glow: '#ff8a3d', bolt: '#9df2ff' } },
  { id: 'words', name: '单词星球', short: '单词', kind: 'en', model: 'saucer',
    colors: { a: '#0e8a78', b: '#04283a', accent: '#8df5dc', glow: '#ffe066', bolt: '#b6ff8a' } },
  { id: 'hanzi', name: '汉字星域', short: '单字', kind: 'hanzi', model: 'crystal',
    colors: { a: '#9a1f7a', b: '#2a0a3a', accent: '#ff9be0', glow: '#7cf5ff', bolt: '#ffc7f5' } },
  { id: 'zh', name: '词语银河', short: '词语', kind: 'zh', model: 'comet',
    colors: { a: '#b5461a', b: '#3a1206', accent: '#ffc98a', glow: '#ff6b8a', bolt: '#ffd36b' } },
];

// 一关的定义。kind 决定词表和文字牌样式；letters = 只出现这些字母；len = 单词 / 拼音的字母数范围；
// filter = 词表里的进一步筛选；simultaneous = 屏幕上最多同时几个目标；upper = 显示大写、打小写。
const L = (tier, idx, o) => ({ tier, idx, n: tier * 8 + idx + 1, boss: idx === 7, simultaneous: 1, kind: TIERS[tier].kind, ...o });

export const LEVELS = [
  // ---- 第一大关 · 字母星云：三个键位区各 2 关（学 + 复习），再全字母大小写配对，最后 Boss ----
  L(0, 0, { name: '主键位区', teach: 'asdfjkl', letters: 'asdfjkl', fall: 23, count: 10, gap: 4.6,
    tip: '两只手的食指分别放在 F 和 J 的凸起上，其它手指依次排开。' }),
  L(0, 1, { name: '主键位复习', teach: 'asdfjkl', letters: 'asdfjkl', simultaneous: 2, fall: 19, count: 12, gap: 4.0,
    tip: '眼睛看屏幕，手指记住每个键的位置。' }),
  L(0, 2, { name: '上排键', teach: 'qwertyuiop', letters: 'qwertyuiop', fall: 21, count: 12, gap: 4.2,
    tip: '手指从基准键往左上、右上伸展，打完回到 F 和 J。' }),
  L(0, 3, { name: '上排复习', teach: 'qwertyuiopasdfjkl', letters: 'qwertyuiopasdfjkl', simultaneous: 2, fall: 18, count: 12, gap: 4.0,
    tip: '先看清字母，再想用哪根手指。' }),
  L(0, 4, { name: '下排键', teach: 'zxcvbnm', letters: 'zxcvbnm', fall: 21, count: 12, gap: 4.2,
    tip: '手指从基准键往左下、右下伸。食指负责的键最多，要多练。' }),
  L(0, 5, { name: '下排复习', teach: 'abcdefghijklmnopqrstuvwxyz', letters: 'abcdefghijklmnopqrstuvwxyz', simultaneous: 2, fall: 16, count: 14, gap: 3.8,
    tip: '全部字母都出来了。慢慢打，打准最重要。' }),
  L(0, 6, { name: '大小写配对', teach: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', letters: 'abcdefghijklmnopqrstuvwxyz', simultaneous: 2, fall: 14, count: 14, gap: 3.6,
    upper: true, tip: '屏幕上是大写字母，键盘上打对应的小写键就行，不用按 Shift。' }),
  L(0, 7, { name: '字母母舰', teach: '字母串', letters: 'abcdefghijklmnopqrstuvwxyz', fall: 26, gap: 9,
    boss: { segments: 4, segLen: [5, 6] }, tip: '母舰会一段一段给出字母串，打完所有段落就能击败它！小心它的蓄能炮。' }),

  // ---- 第二大关 · 单词星球：英文单词从 3 个字母到 9 个字母 ----
  L(1, 0, { name: '三个字母的单词', teach: 'cat · dog · sun', kind: 'en', len: [3, 3], fall: 21, count: 10, gap: 4.6,
    tip: '先看单词的第一个字母，打完一个再打下一个。' }),
  L(1, 1, { name: '四个字母的单词', teach: 'fish · bird · tree', kind: 'en', len: [4, 4], fall: 19, count: 12, gap: 4.2,
    tip: '遇到双写的字母（比如 ee、oo）要按两下。' }),
  L(1, 2, { name: '五个字母的单词', teach: 'apple · tiger · water', kind: 'en', len: [5, 5], fall: 17, count: 12, gap: 4.2,
    tip: '手指从基准键出发，打完一个单词回到 F 和 J。' }),
  L(1, 3, { name: '两个一起打', teach: '3 – 5 个字母 · 同时两个', kind: 'en', len: [3, 5], simultaneous: 2, fall: 16, count: 12, gap: 4.0,
    tip: '两颗流星的开头字母不一样，想打哪个就先打它的第一个字母。' }),
  L(1, 4, { name: '六个字母的单词', teach: 'banana · rocket · school', kind: 'en', len: [6, 6], fall: 16, count: 12, gap: 4.2,
    tip: '单词变长了，一个字母一个字母来，不要急。' }),
  L(1, 5, { name: '常见字母组合', teach: 'ee · oo · th · sh · ch', kind: 'en', len: [6, 7], filter: 'combo', simultaneous: 2, fall: 15, count: 14, gap: 3.8,
    tip: '注意 th、sh、ch 这些总是在一起出现的字母。' }),
  L(1, 6, { name: '长单词冲锋', teach: '7 – 9 个字母 · 同时三个', kind: 'en', len: [7, 9], simultaneous: 3, fall: 13, count: 14, gap: 3.4,
    tip: '先打离防线最近的那一颗。' }),
  L(1, 7, { name: '单词母舰', teach: '长单词', kind: 'en', fall: 26, gap: 9,
    boss: { segments: 4, segLen: [7, 9] }, tip: '母舰挂着一个个长单词，逐段打掉它！小心它的蓄能炮。' }),

  // ---- 第三大关 · 汉字星域：看汉字打拼音 ----
  L(2, 0, { name: '短拼音', teach: '马 · 米 · 日 · 花', kind: 'hanzi', len: [2, 3], fall: 21, count: 10, gap: 4.6,
    tip: '看汉字下面的拼音，一个字母一个字母打。' }),
  L(2, 1, { name: '四个字母的拼音', teach: '山 · 水 · 鸟 · 星', kind: 'hanzi', len: [4, 4], fall: 19, count: 12, gap: 4.2,
    tip: 'zh、ch、sh 是一个声母，要连着打三个字母。' }),
  L(2, 2, { name: '翘舌音和复韵母', teach: 'zh · ch · sh · ang · ing', kind: 'hanzi', len: [4, 5], filter: 'zhchsh', fall: 17, count: 12, gap: 4.2,
    tip: '翘舌音 zh、ch、sh 开头的字，先把声母打完。' }),
  L(2, 3, { name: '两个一起打', teach: '单字 · 同时两个', kind: 'hanzi', len: [2, 5], simultaneous: 2, fall: 16, count: 12, gap: 4.0,
    tip: '两颗晶体的拼音开头不一样，先打哪个的开头就锁定哪个。' }),
  L(2, 4, { name: '长拼音', teach: '双 · 床 · 亮 · 中', kind: 'hanzi', len: [5, 6], fall: 15, count: 12, gap: 4.2,
    tip: '拼音长了容易漏字母，嘴里可以小声念着拼。' }),
  L(2, 5, { name: '长拼音 · 两个一起打', teach: '长拼音 · 同时两个', kind: 'hanzi', len: [4, 6], simultaneous: 2, fall: 14, count: 14, gap: 3.8,
    tip: '先打离防线最近的那一颗。' }),
  L(2, 6, { name: '汉字流星雨', teach: '全部单字 · 同时三个', kind: 'hanzi', len: [2, 6], simultaneous: 3, fall: 12, count: 14, gap: 3.4,
    tip: '最多三颗同时出现，看清拼音再出手。' }),
  L(2, 7, { name: '汉字母舰', teach: '单字', kind: 'hanzi', fall: 26, gap: 9,
    boss: { segments: 4, segLen: [4, 6] }, tip: '母舰每段挂着一个汉字，打出它的拼音！小心它的蓄能炮。' }),

  // ---- 第四大关 · 词语银河：词语的拼音连着打 ----
  L(3, 0, { name: '短短的词语', teach: '你好 · 妈妈 · 兔子', kind: 'zh', filter: 'two-short', fall: 21, count: 10, gap: 4.8,
    tip: '词语的拼音是连着的：打完一个字的拼音，接着打下一个字。' }),
  L(3, 1, { name: '两字词语', teach: '太阳 · 苹果 · 学校', kind: 'zh', filter: 'two', fall: 19, count: 12, gap: 4.4,
    tip: '看每个字下面的拼音，对齐着打。' }),
  L(3, 2, { name: '长长的两字词语', teach: '香蕉 · 风筝 · 阳光', kind: 'zh', filter: 'two-long', fall: 17, count: 12, gap: 4.4,
    tip: '拼音长，节奏要稳，一个音节一个音节打。' }),
  L(3, 3, { name: '三字词语', teach: '动物园 · 大熊猫 · 巧克力', kind: 'zh', filter: 'three', fall: 16, count: 12, gap: 4.6,
    tip: '三个字的拼音连成一串，中间不用按空格。' }),
  L(3, 4, { name: '两个一起打', teach: '两字、三字词语 · 同时两个', kind: 'zh', filter: 'two-three', simultaneous: 2, fall: 15, count: 12, gap: 4.2,
    tip: '先打离防线最近的那一颗。' }),
  L(3, 5, { name: '四字成语', teach: '一心一意 · 春暖花开', kind: 'zh', filter: 'idiom', fall: 15, count: 12, gap: 5.0,
    tip: '成语有四个字，拼音也跟着长，保持节奏。' }),
  L(3, 6, { name: '成语流星雨', teach: '成语、三字词语 · 同时两个', kind: 'zh', filter: 'idiom-three', simultaneous: 2, fall: 13, count: 14, gap: 4.4,
    tip: '最后一关普通关卡，先打最危险的那一颗！' }),
  L(3, 7, { name: '词语母舰', teach: '成语', kind: 'zh', fall: 26, gap: 9,
    boss: { segments: 3, segLen: [4, 4] }, tip: '最终 Boss！母舰挂着三条成语，逐条打掉它！小心它的蓄能炮。' }),
];

// 自由练习：每个大关一个不限时的无尽练习
export const PRACTICE = TIERS.map((t, i) => ({
  n: 0, tier: i, idx: 0, practice: true, kind: t.kind, letters: 'abcdefghijklmnopqrstuvwxyz', fall: 19, simultaneous: 2, gap: 4.2,
  name: `${t.short}自由练习`, tip: '想停的时候按 Esc。', upper: false,
}));

export function levelName(level) {
  if (!level) return '';
  if (level.practice) return level.name;
  return `第 ${level.idx + 1} 关 · ${level.name}`;
}
