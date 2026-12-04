// 第 1 课：字母是个魔法盒 —— 字母表示数、a + 30 既表示关系也表示结果、代入求值、乘号的简写（3a、a²）。
import { COLORS } from '../theme.js';
import { rich } from '../ui.js';
import { gridPos, offsetPos, wrapPos } from '../util.js';
import { GAP, glyphRow, gridScene, person, pile, pilePlus, share, tag, takeaway, tower, view } from './common.js';

const PITCH = 0.12; // 年龄塔一格（1 岁）的高度
const AGE_CAM = { pos: [0, 5.8, 12.8], target: [0, 2.3, 0] };
const CANDY = 0.72; // 糖果的直径
const PILE_X = 3.6; // 第 4 步三堆糖果的间距

// 一堆糖果：一行 6 颗
function candies(ctx, n, instant) {
  pile(ctx, 'candies', n, COLORS.a, { perRow: 6, size: CANDY, gap: 0.82, instant, make: () => ctx.stage.ball(COLORS.a, CANDY) });
}

// 年龄塔：左边小红 a 格；右边爸爸 = a 格（蓝）+ 30 格（橙）
function ageSync(ctx, instant) {
  const a = ctx.values.a;
  const kidTop = tower(ctx, { x: -1.4, parts: [{ id: 'kidBar', n: a, color: COLORS.a }], instant, pitch: PITCH });
  const dadTop = tower(ctx, {
    x: 1.4,
    parts: [
      { id: 'dadA', n: a, color: COLORS.a },
      { id: 'dad30', n: 30, color: COLORS.orange },
    ],
    instant,
    pitch: PITCH,
  });
  return { a, kidTop, dadTop, split: a * PITCH };
}

// 年龄塔场景：两个小人 + 两根柱子 + 标签。labels.kid / labels.dad 是函数，返回柱顶标签的文字
function ageScene(ctx, instant, labels) {
  const { stage } = ctx;
  person(ctx, 'kid', { x: -2.6, z: 1.0, h: 1.1, color: COLORS.pink });
  person(ctx, 'dad', { x: 3.4, z: 1.0, h: 1.9, color: COLORS.blue });
  const t = ageSync(ctx, instant);
  tag(ctx, 'kidName', '小红', [-2.6, 1.12, 1.0], { cls: 'small' });
  tag(ctx, 'dadName', '爸爸', [3.4, 1.95, 1.0], { cls: 'small' });
  stage.label('kidLbl', { html: rich(labels.kid(t)), anchor: [-1.4, t.kidTop + 0.2, 0], cls: 'big tint', color: COLORS.a });
  stage.label('dadLbl', { html: rich(labels.dad(t)), anchor: [1.4, t.dadTop + 0.2, 0], cls: 'big' });
  stage.label('more', { html: '总是多 30', anchor: [2.0, t.split + 1.8, 0], cls: 'small tint', color: COLORS.orange, dx: 58 });
  view(ctx, AGE_CAM, instant);
  return t;
}

function ageChange(ctx, labels) {
  const t = ageSync(ctx, false);
  const { stage } = ctx;
  stage.label('kidLbl', { html: rich(labels.kid(t)), anchor: [-1.4, t.kidTop + 0.2, 0] });
  stage.label('dadLbl', { html: rich(labels.dad(t)), anchor: [1.4, t.dadTop + 0.2, 0] });
  stage.label('more', { anchor: [2.0, t.split + 1.8, 0] });
}

// 第 4 步：三堆 a 颗的糖果，合起来成一堆
function mergeSync(ctx, merged, instant) {
  const { stage } = ctx;
  const a = ctx.values.a;
  const g = stage.group('cubes');
  stage.ensureCount(g, 3 * a, () => stage.cube(COLORS.a));
  let pos;
  if (merged) {
    pos = wrapPos(3 * a, 9, GAP, { y: 0.25 });
  } else {
    pos = [];
    for (let k = 0; k < 3; k++) pos.push(...offsetPos(wrapPos(a, 4, GAP, { y: 0.25 }), [(k - 1) * PILE_X, 0, 0]));
  }
  stage.place(g, pos, { instant });
}

function mergeLabels(ctx, merged, pop) {
  const { stage } = ctx;
  for (let k = 0; k < 3; k++) {
    const id = 'a' + k;
    stage.label(id, { html: rich('a'), anchor: [(k - 1) * PILE_X, 0.85, 0], cls: 'tint', color: COLORS.a });
    if (merged) stage.hideLabel(id);
    else stage.showLabel(id);
  }
  stage.label('three', { html: rich('3a'), anchor: [0, 1.5, 0], cls: 'big tint', color: COLORS.a, hidden: !merged });
  if (merged && pop) stage.setLabel('three', rich('3a'));
  for (const m of stage.group('plus').children) {
    if (merged) stage.shrink(m);
    else stage.popIn(m);
  }
}

// 第 5 步：边长 a 的正方形地砖
function squareSync(ctx, instant) {
  const { stage } = ctx;
  const a = ctx.values.a;
  gridScene(ctx, 'tiles', a, a, COLORS.a, { gap: 1.0, tile: true, instant });
  const half = a / 2;
  stage.label('top', { html: rich('a'), anchor: [0, 0.3, -half - 0.55], cls: 'tint', color: COLORS.a });
  stage.label('left', { html: rich('a'), anchor: [-half - 0.6, 0.3, 0], cls: 'tint', color: COLORS.a });
  stage.label('area', { html: rich('a²'), anchor: [half + 0.9, 0.4, half + 0.4], cls: 'big tint', color: COLORS.a });
}

export default {
  id: 'lesson1',
  num: 1,
  title: '字母是个魔法盒',
  subtitle: '用字母表示数',
  color: COLORS.a,
  letters: 'a',
  steps: [
    {
      title: 'a 是个魔法盒',
      text: '盒子里的糖果还不知道有几颗。没关系，用一个字母 **a** 来表示它：a 可以是 1、2、3……任何一个数。',
      tip: '拖一拖滑块，看看 a 能变成哪些数。',
      formula: (v) => `${v.a} 颗糖，可以说成：a 颗糖`,
      controls: [{ type: 'slider', id: 'a', label: 'a', name: 'a 等于几', min: 1, max: 12, value: 3, color: 'a' }],
      enter(ctx, { instant }) {
        const { stage } = ctx;
        candies(ctx, ctx.values.a, instant);
        stage.label('a', { html: rich('a'), anchor: [0, 2.0, 0], cls: 'big tint', color: COLORS.a });
        stage.label('now', { html: rich(`a = ${ctx.values.a}`), anchor: [0, 1.35, 0], cls: 'ghost' });
        view(ctx, { pos: [0, 5.4, 7.0], target: [0, 0.5, 0] }, instant);
      },
      change(ctx, id, v) {
        candies(ctx, v, false);
        ctx.stage.setLabel('now', rich(`a = ${v}`), { pop: false });
      },
    },
    {
      title: '爸爸比小红大 30 岁',
      text: '小红今年 a 岁，爸爸比小红大 30 岁。爸爸的年龄不用单独去猜——它总是 **a + 30** 岁。',
      tip: '拖动 a：两根柱子一起长高，橙色的“30”却一直不变。',
      formula: (v) => [{ text: '爸爸的年龄：a + 30（岁）' }, { small: true, text: `a = ${v.a} 时，爸爸 ${v.a} + 30 = ${v.a + 30} 岁` }],
      controls: [{ type: 'slider', id: 'a', label: 'a', name: '小红的年龄 a', min: 1, max: 12, value: 9, color: 'a' }],
      enter(ctx, { instant }) {
        ageScene(ctx, instant, { kid: () => 'a', dad: () => 'a + 30' });
      },
      change(ctx) {
        ageChange(ctx, { kid: () => 'a', dad: () => 'a + 30' });
      },
    },
    {
      title: '把数代进去算一算',
      text: '知道 a 是几，就把它**代进去**：a + 30 = 11 + 30 = 41。a 换一个数，爸爸的年龄也跟着变。',
      tip: '拖动 a，先自己算一算爸爸多少岁，再看柱子上的答案。',
      formula: (v) => `a + 30 = ${v.a} + 30 = ${v.a + 30}（岁）`,
      controls: [{ type: 'slider', id: 'a', label: 'a', name: '小红的年龄 a', min: 1, max: 12, value: 11, color: 'a' }],
      enter(ctx, { instant }) {
        ageScene(ctx, instant, {
          kid: (t) => `a = ${t.a}`,
          dad: (t) => `a + 30 = ${t.a} + 30 = ${t.a + 30}`,
        });
      },
      change(ctx) {
        ageChange(ctx, {
          kid: (t) => `a = ${t.a}`,
          dad: (t) => `a + 30 = ${t.a} + 30 = ${t.a + 30}`,
        });
      },
    },
    {
      title: 'a × 3 可以写成 3a',
      text: '三堆糖果，每堆 a 颗，合起来是 a + a + a，也就是 a × 3。字母和数相乘，乘号可以省略，写成 **3a**——数字要写在字母前面。',
      tip: '点“合起来”，三堆变一堆；再点“分开”变回去。',
      formula: (v) => [{ text: 'a × 3 = 3 · a = 3a' }, { small: true, text: `现在：3 × ${v.a} = ${3 * v.a} 颗` }],
      controls: [
        { type: 'slider', id: 'a', label: 'a', name: '每堆的糖果数 a', min: 1, max: 8, value: 4, color: 'a' },
        { type: 'button', id: 'act', label: '合起来 ▶', primary: true },
      ],
      enter(ctx, { instant }) {
        const { stage } = ctx;
        const plus = stage.group('plus');
        for (const x of [-PILE_X / 2, PILE_X / 2]) {
          const m = stage.glyph('+', 0.8, COLORS.dark, true); // 顶面不带字，从上面看不会是两个加号
          m.position.set(x, 0.5, 0);
          plus.add(m);
        }
        ctx.local.merged = false;
        mergeSync(ctx, false, instant);
        mergeLabels(ctx, false, false);
        view(ctx, { pos: [0, 7.4, 12.6], target: [0, 0.5, 0] }, instant);
      },
      change(ctx) {
        mergeSync(ctx, ctx.local.merged, false);
      },
      click(ctx) {
        const { stage } = ctx;
        ctx.local.merged = !ctx.local.merged;
        mergeSync(ctx, ctx.local.merged, false);
        mergeLabels(ctx, ctx.local.merged, true);
        ctx.setButton('act', { label: ctx.local.merged ? '◀ 分开' : '合起来 ▶' });
        if (ctx.local.merged) stage.burst(0, 1.2, 0, 60);
      },
    },
    {
      title: 'a × a 写成 a²',
      text: 'a × a 可以写成 **a²**，读作“a 的平方”。它就是边长为 a 的正方形的面积——数一数，正好有 a × a 个小格子。',
      tip: '拖动 a，数一数格子有多少个。',
      formula: (v) => [
        { text: 'a × a = a²' },
        { small: true, text: `a = ${v.a}：${v.a} × ${v.a} = ${v.a * v.a} 个格子` },
        { small: true, text: '另外：1 × a 就写 a' },
      ],
      controls: [{ type: 'slider', id: 'a', label: 'a', name: '正方形的边长 a', min: 1, max: 8, value: 5, color: 'a' }],
      enter(ctx, { instant }) {
        squareSync(ctx, instant);
        view(ctx, { pos: [0, 9.4, 9.4], target: [0, 0, 0] }, instant);
      },
      change(ctx) {
        squareSync(ctx, false);
      },
    },
  ],

  questions: [
    {
      op: '+',
      type: 'choice',
      text: '小明有 n 张贴纸，小红比他多 5 张。小红有（ ）张贴纸。',
      options: ['n + 5', '5n', 'n − 5', '5 − n'],
      answer: 0,
      hint: '“比他多 5 张”就是在 n 的基础上再加 5，用加法。',
      explain: '小红的贴纸 = 小明的 n 张 + 多出来的 5 张，写作 n + 5。',
      scene(c) {
        pilePlus(c, 'p', 4, 5, COLORS.n, COLORS.orange, { perRow: 9 });
        tag(c, 'p', 'n', [-1.4, 1.0, 0], { cls: 'tint', color: COLORS.n });
        tag(c, 'q', '?', [1.12, 1.0, 0], { cls: 'tint', color: COLORS.orange });
      },
      reveal(c) {
        c.reveal('q', 'n + 5', { color: COLORS.n });
      },
    },
    {
      op: '−',
      type: 'choice',
      text: '一本书有 m 页，已经看了 20 页，还剩（ ）页没看。',
      options: ['20 − m', 'm − 20', 'm + 20', '20m'],
      answer: 1,
      hint: '从总数 m 页里去掉看过的 20 页，用减法；是 m − 20，不是 20 − m。',
      explain: '剩下的页数 = 总页数 m − 看过的 20 页 = m − 20。',
      scene(c) {
        takeaway(c, { keep: 20, take: 20, color: COLORS.m, perRow: 10 });
        tag(c, 'all', 'm', [0, 1.65, 0], { cls: 'tint', color: COLORS.m });
        tag(c, 'q', '?', [0, 1.05, -0.56], { cls: 'tint', color: COLORS.m });
        tag(c, 'read', '看了 20', [0, 1.05, 0.56], { cls: 'small tint', color: COLORS.gray });
      },
      reveal(c) {
        c.reveal('q', 'm − 20', { color: COLORS.m });
      },
    },
    {
      op: '×',
      type: 'choice',
      text: '一支铅笔 a 元，买 4 支一共要（ ）元。',
      options: ['a4', '4 + a', '4a', '4 − a'],
      answer: 2,
      hint: '4 支就是 4 个 a 元：a × 4。省略乘号时，数字要写在字母前面。',
      explain: 'a × 4 = 4a。“4 + a” 只买了一支多一点，“a4” 的写法不对。',
      scene(c) {
        const { stage } = c;
        const g = stage.group('pencils');
        const pos = [];
        for (let k = 0; k < 4; k++) pos.push(...offsetPos(wrapPos(3, 3, GAP, { y: 0.25 }), [(k - 1.5) * 2.6, 0, 0]));
        stage.ensureCount(g, 12, () => stage.cube(COLORS.a));
        stage.place(g, pos);
        for (let k = 0; k < 4; k++) tag(c, 'a' + k, 'a', [(k - 1.5) * 2.6, 1.0, 0], { cls: 'tint', color: COLORS.a });
        tag(c, 'ans', '?', [0, 2.0, 0], { cls: 'big tint', color: COLORS.a });
      },
      reveal(c) {
        c.reveal('ans', '4a', { color: COLORS.a });
      },
    },
    {
      op: '÷',
      type: 'choice',
      text: '把 12 个苹果平均分给 x 个小朋友，每人分到（ ）个。',
      options: ['12x', 'x ÷ 12', '12 − x', '12 ÷ x'],
      answer: 3,
      hint: '“平均分”要用除法：总数 ÷ 份数 = 每份。除号不能省略。',
      explain: '每人分到的个数 = 苹果总数 12 ÷ 人数 x = 12 ÷ x。',
      scene(c) {
        share(c, { total: 12, plates: 3, color: COLORS.red, mode: 'animate', make: () => c.stage.ball(COLORS.red, 0.3) });
        tag(c, 'ans', '?', [0, 1.4, -0.4], { cls: 'big tint', color: COLORS.red });
      },
      reveal(c) {
        c.reveal('ans', '12 ÷ x', { color: COLORS.red });
      },
    },
    {
      op: '×',
      type: 'judge',
      text: 'b × 1 可以写作 b。',
      answer: true,
      hint: '想一想：1 和字母相乘时，1 可以省略不写吗？',
      explain: '对的！1 × b 和 b × 1 都写作 b，因为 b 乘 1 还等于 b 本身。',
      scene(c) {
        glyphRow(c, 'expr', 'b × 1');
        tag(c, 'ans', '?', [0, 1.9, 0], { cls: 'big tint', color: COLORS.b });
      },
      reveal(c) {
        c.reveal('ans', 'b', { color: COLORS.b });
      },
    },
    {
      op: '×',
      type: 'input',
      text: '当 a = 6 时，算一算下面两个式子的结果。',
      inputs: [
        { label: '2a =', answer: 12 },
        { label: 'a² =', answer: 36 },
      ],
      hint: '2a 是 2 个 a 相加；a² 是 a × a。',
      explain: '2a = 2 × 6 = 12；a² = 6 × 6 = 36。',
      scene(c) {
        pile(c, 'six', 6, COLORS.a, { perRow: 3, x: -3.6, z: 0.6 });
        tag(c, 'sixLbl', 'a = 6', [-3.6, 1.5, 0.6], { cls: 'big tint', color: COLORS.a });
        view(c, { pos: [0, 8.4, 11], target: [0, 0.3, 0] }, true);
      },
      reveal(c) {
        const { stage } = c;
        const two = stage.group('two');
        stage.ensureCount(two, 12, () => stage.cube(COLORS.a, 0.4));
        stage.place(two, wrapPos(12, 6, 0.46, { y: 0.2 }).map((p) => [p[0] + 2.4, p[1], p[2] - 2.0]));
        const sq = stage.group('sq');
        stage.ensureCount(sq, 36, () => stage.cube(COLORS.a, 0.34));
        stage.place(sq, gridPos(6, 6, 0.4, 0.4, { y: 0.17 }).map((p) => [p[0] + 2.4, p[1], p[2] + 2.0]));
        tag(c, 'twoLbl', '2a = 12', [2.4, 1.0, -2.0], { cls: 'tint', color: COLORS.a });
        tag(c, 'sqLbl', 'a² = 36', [2.4, 1.0, 2.0], { cls: 'tint', color: COLORS.a });
      },
    },
    {
      op: '×',
      type: 'judge',
      text: 'a × 7 可以写作 a7。',
      answer: false,
      hint: '省略乘号时，数字和字母谁写在前面？',
      explain: '不对。数字要写在字母前面，应该写作 7a。',
      scene(c) {
        glyphRow(c, 'expr', 'a × 7');
        tag(c, 'ans', '?', [0, 1.9, 0], { cls: 'big tint', color: COLORS.a });
      },
      reveal(c) {
        c.reveal('ans', '7a', { color: COLORS.a });
      },
    },
  ],
};
