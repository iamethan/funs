// 5大主题赛道 × 5小关 = 25关 + 无尽极速赛

export const CHAPTERS = [
  {
    id: 1,
    key: 'sunny',
    name: '阳光小镇',
    subtitle: '第 1 赛区 · 字母十指入门',
    badge: '字母基础',
    themeColor: '#22c55e',
    skyTop: '#2563eb',
    skyMid: '#60a5fa',
    skyBot: '#fef3c7',
    fogColor: 0xcbe8ff,
    groundColor: 0x57b85c,
    roadColor: 0x3b4252,
    curbA: 0xef4444,
    curbB: 0xf8fafc,
    rivalName: '小镇快车手',
    bossId: 'boss1',
    desc: '从 F、J 基准键出发，掌握标准十指分区与全键盘 26 字母，轻松分辨 l 与 i！',
  },
  {
    id: 2,
    key: 'coastal',
    name: '海滨高速',
    subtitle: '第 2 赛区 · 五年级英语与汽车词',
    badge: '英文单词',
    themeColor: '#06b6d4',
    skyTop: '#0284c7',
    skyMid: '#38bdf8',
    skyBot: '#bae6fd',
    fogColor: 0x99e0ff,
    groundColor: 0xf3d49c,
    roadColor: 0x334155,
    curbA: 0x0ea5e9,
    curbB: 0xffffff,
    rivalName: '海浪车队',
    bossId: 'boss2',
    desc: '伴着海风与英文朗读，从 3 字母短词一路提速到 8 字母汽车极速词汇！',
  },
  {
    id: 3,
    key: 'desert',
    name: '沙漠峡谷',
    subtitle: '第 3 赛区 · 中文单字拼音冲刺',
    badge: '中文单字',
    themeColor: '#f59e0b',
    skyTop: '#7c2d12',
    skyMid: '#ea580c',
    skyBot: '#fde68a',
    fogColor: 0xf7b983,
    groundColor: 0xd9894c,
    roadColor: 0x44403c,
    curbA: 0xf59e0b,
    curbB: 0xfef3c7,
    rivalName: '红岩越野手',
    bossId: 'boss3',
    desc: '免切换输入法，直接用英文字母敲出带声调汉字拼音，从小短音节攻克复杂三拼！',
  },
  {
    id: 4,
    key: 'neon',
    name: '霓虹都市',
    subtitle: '第 4 赛区 · 中文词组与盲打觉醒',
    badge: '中文多字',
    themeColor: '#a855f7',
    skyTop: '#09071a',
    skyMid: '#1e1b4b',
    skyBot: '#581c87',
    fogColor: 0x1a1338,
    groundColor: 0x131126,
    roadColor: 0x181926,
    curbA: 0x22d3ee,
    curbB: 0xe879f9,
    rivalName: '霓虹漂移客',
    bossId: 'boss4',
    desc: '穿梭赛博高架桥，练熟二三字汽车与校园词汇，后两关开启“隐藏拼音盲打”挑战！',
  },
  {
    id: 5,
    key: 'alpine',
    name: '雪山巅峰',
    subtitle: '第 5 赛区 · 四字成语与巅峰总决赛',
    badge: '成语短句',
    themeColor: '#38bdf8',
    skyTop: '#0f172a',
    skyMid: '#1d4ed8',
    skyBot: '#bae6fd',
    fogColor: 0xc2e2f8,
    groundColor: 0xe2eef8,
    roadColor: 0x2f3c4f,
    curbA: 0x38bdf8,
    curbB: 0xffffff,
    rivalName: '雪原猎手',
    bossId: 'boss5',
    desc: '极光下的终极雪山拉力！征服五年级四字成语与酷炫赛车短句盲打，加冕极速车王！',
  },
];

export const LEVELS = [
  // ========== Chapter 1: 阳光小镇 (字母十指分区) ==========
  {
    id: '1-1', chapter: 1, index: 1, name: '基准键起步',
    desc: '主行键位 f j d k s l a，建立十指盲打手感',
    mode: 'letter', letterGroup: 0, count: 18, rivalKps: 0.72,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '1-2', chapter: 1, index: 2, name: '上排初探 & l/i 辨识',
    desc: '加入 g h e i r u，精准分辨小弯钩 l 与带点 i',
    mode: 'letter', letterGroup: 1, count: 20, rivalKps: 0.85,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '1-3', chapter: 1, index: 3, name: '弯道提速',
    desc: '加入 t y w o n v，上下排手指联动出击',
    mode: 'letter', letterGroup: 2, count: 22, rivalKps: 0.96,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '1-4', chapter: 1, index: 4, name: '外侧强攻',
    desc: '加入 c m b p q，征服无名指与小指外区',
    mode: 'letter', letterGroup: 3, count: 24, rivalKps: 1.06,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '1-5', chapter: 1, index: 5, name: '小镇 Boss · 全键大检阅',
    desc: '解锁最后 x z，挑战 26 字母全键盘与邮递闪电侠！',
    mode: 'letter', letterGroup: 4, count: 28, rivalKps: 1.18,
    hintMode: 'full', isBoss: true, bossId: 'boss1',
  },

  // ========== Chapter 2: 海滨高速 (五年级英语 + 汽车词汇) ==========
  {
    id: '2-1', chapter: 2, index: 1, name: '海风三字词',
    desc: '3 字母轻松英文单词，听读音敲出汽车与生活词汇',
    mode: 'en', pool: 'en3', count: 10, rivalKps: 1.12,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '2-2', chapter: 2, index: 2, name: '海岸四字巡航',
    desc: '4 字母高频英文词：road、tire、gear、fast 等',
    mode: 'en', pool: 'en4', count: 11, rivalKps: 1.24,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '2-3', chapter: 2, index: 3, name: '跨海大桥冲刺',
    desc: '5 字母五年级与赛车核心词：wheel、turbo、drift',
    mode: 'en', pool: 'en5', count: 12, rivalKps: 1.36,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '2-4', chapter: 2, index: 4, name: '涡轮长词超车',
    desc: '6 字母汽车部件与进阶词：engine、garage、helmet',
    mode: 'en', pool: 'en6', count: 12, rivalKps: 1.48,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '2-5', chapter: 2, index: 5, name: '海滨 Boss · 极速英语王',
    desc: '7-9 字母长单词对决海啸超跑，展现五年级英语实力！',
    mode: 'en', pool: 'en7', count: 12, rivalKps: 1.58,
    hintMode: 'full', isBoss: true, bossId: 'boss2',
  },

  // ========== Chapter 3: 沙漠峡谷 (中文单字拼音) ==========
  {
    id: '3-1', chapter: 3, index: 1, name: '沙丘短音字',
    desc: '2 字母简短拼音单字（马、路、汽、速），轻松上手汉字拼音',
    mode: 'zh1', pool: 'zh1_2', count: 14, rivalKps: 1.28,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '3-2', chapter: 3, index: 2, name: '峡谷三拼字',
    desc: '3 字母常见高频汉字（车、跑、轮、油、飞、山）',
    mode: 'zh1', pool: 'zh1_3', count: 15, rivalKps: 1.40,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '3-3', chapter: 3, index: 3, name: '红岩复合韵',
    desc: '3-4 字母复韵母与鼻韵母单字（风、电、桥、漂、冠）',
    mode: 'zh1', pool: 'zh1_4', count: 15, rivalKps: 1.52,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '3-4', chapter: 3, index: 4, name: '沙暴三拼挑战',
    desc: '4-6 字母三拼音节与后鼻音（亮、闯、爽、擎、撞）',
    mode: 'zh1', pool: 'zh1_5', count: 15, rivalKps: 1.62,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '3-5', chapter: 3, index: 5, name: '沙漠 Boss · 单字大冲锋',
    desc: '全音节中文单字混合竞速，击溃沙暴装甲车！',
    mode: 'zh1', pool: 'zh1_all', count: 18, rivalKps: 1.72,
    hintMode: 'full', isBoss: true, bossId: 'boss3',
  },

  // ========== Chapter 4: 霓虹都市 (中文多字词 + 渐进盲打) ==========
  {
    id: '4-1', chapter: 4, index: 1, name: '霓虹双字起步',
    desc: '高频双字词（带完整声调拼音），感受连打中文的丝滑速度',
    mode: 'zhWord', pool: 'zh2_easy', count: 10, rivalKps: 1.55,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '4-2', chapter: 4, index: 2, name: '高架汽车术语',
    desc: '酷炫汽车与校园双字词（带声调拼音）：引擎、涡轮、漂移',
    mode: 'zhWord', pool: 'zh2_car', count: 11, rivalKps: 1.66,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '4-3', chapter: 4, index: 3, name: '立交三字词组',
    desc: '三字词组连击（带声调拼音）：方向盘、红绿灯、大脚车',
    mode: 'zhWord', pool: 'zh3', count: 10, rivalKps: 1.74,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '4-4', chapter: 4, index: 4, name: '盲打觉醒 · 双字词',
    desc: '【隐藏拼音挑战】直接看汉字拼打双字词！卡壳会自动提示哦',
    mode: 'zhWord', pool: 'zh2_blind', count: 10, rivalKps: 1.50,
    hintMode: 'blind', isBoss: false,
  },
  {
    id: '4-5', chapter: 4, index: 5, name: '都市 Boss · 赛博盲打王',
    desc: '【隐藏拼音挑战】二三字词混合盲打，极速挑落赛博幽灵王！',
    mode: 'zhWord', pool: 'zh_multi_blind', count: 10, rivalKps: 1.62,
    hintMode: 'blind', isBoss: true, bossId: 'boss4',
  },

  // ========== Chapter 5: 雪山巅峰 (四字成语与趣味短句盲打) ==========
  {
    id: '5-1', chapter: 5, index: 1, name: '雪域四字成语',
    desc: '热血四字成语热身（带完整拼音）：一马当先、风驰电掣',
    mode: 'zhIdiom', pool: 'zh4_a', count: 8, rivalKps: 1.72,
    hintMode: 'full', isBoss: false,
  },
  {
    id: '5-2', chapter: 5, index: 2, name: '冰道声母半提示',
    desc: '【声母半提示】每个字仅给首字母提示，平稳过渡到成语盲打',
    mode: 'zhIdiom', pool: 'zh4_b', count: 8, rivalKps: 1.65,
    hintMode: 'initials', isBoss: false,
  },
  {
    id: '5-3', chapter: 5, index: 3, name: '极光成语盲打',
    desc: '【全盲打挑战】五年级必背四字成语，看字盲打冲击高连击！',
    mode: 'zhIdiom', pool: 'zh4_all', count: 8, rivalKps: 1.68,
    hintMode: 'blind', isBoss: false,
  },
  {
    id: '5-4', chapter: 5, index: 4, name: '巅峰赛车短句',
    desc: '【声母提示→盲打】5-6 字趣味赛车与励志短句极速冲刺',
    mode: 'zhPhrase', pool: 'zh_phrase', count: 7, rivalKps: 1.72,
    hintMode: 'initials', isBoss: false,
  },
  {
    id: '5-5', chapter: 5, index: 5, name: '终极决赛 · 雪山车王',
    desc: '【终极盲打总决赛】四字成语与巅峰短句大融合，决战冰峰终极车王！',
    mode: 'zhFinal', pool: 'zh_final', count: 8, rivalKps: 1.82,
    hintMode: 'blind', isBoss: true, bossId: 'boss5',
  },
];

export function getChapter(id) {
  return CHAPTERS.find((c) => c.id === id) || CHAPTERS[0];
}

export function getLevelById(id) {
  return LEVELS.find((l) => l.id === id) || LEVELS[0];
}

export function getNextLevelId(id) {
  const idx = LEVELS.findIndex((l) => l.id === id);
  if (idx < 0 || idx + 1 >= LEVELS.length) return null;
  return LEVELS[idx + 1].id;
}
