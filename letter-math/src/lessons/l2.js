// 第 2 课：加减乘除四兄弟 —— 用字母写四种算式（a + b、a − b、ab、a ÷ b），以及代入求值。
import { COLORS } from '../theme.js';
import { rich } from '../ui.js';
import { easeInOutCubic, fmtNum, offsetPos, wrapPos } from '../util.js';
import { GAP, glyphRow, gridScene, pile, share, tag, takeaway, view } from './common.js';

const { a: BLUE, b: ORANGE, c: GREEN } = COLORS;

// ---------- 加法：两堆合成一堆 ----------
function addSync(ctx, merged, instant) {
  const { stage } = ctx;
  const { a, b } = ctx.values;
  const g = stage.group('cubes');
  stage.ensureCount(g, a + b, () => stage.cube(BLUE));
  g.children.forEach((m, i) => stage.setColor(m, i < a ? BLUE : ORANGE));
  const pos = merged
    ? wrapPos(a + b, 9, GAP, { y: 0.25 })
    : [...offsetPos(wrapPos(a, 4, GAP, { y: 0.25 }), [-3.2, 0, 0]), ...offsetPos(wrapPos(b, 4, GAP, { y: 0.25 }), [3.2, 0, 0])];
  stage.place(g, pos, { instant });
}

function addLabels(ctx, merged, pop) {
  const { stage } = ctx;
  stage.label('la', { html: rich('a'), anchor: [-3.2, 1.0, 0], cls: 'tint', color: BLUE, hidden: merged });
  stage.label('lb', { html: rich('b'), anchor: [3.2, 1.0, 0], cls: 'tint', color: ORANGE, hidden: merged });
  stage.label('sum', { html: rich('a + b'), anchor: [0, 1.5, 0], cls: 'big', hidden: !merged });
  if (merged && pop) stage.setLabel('sum', rich('a + b'));
  for (const m of stage.group('plus').children) {
    if (merged) stage.shrink(m);
    else stage.popIn(m);
  }
}

// 灰色的方块飞走（减法的"拿走"）
function flyAway(ctx) {
  const { stage } = ctx;
  stage.group('cubesaway').children.forEach((m, i) => {
    stage.move(m, m.position.x + 1.5, 4.2 + (i % 3) * 0.3, -3.5, { dur: 0.8, delay: i * 0.05, ease: easeInOutCubic });
    stage.shrink(m, { dur: 0.45, delay: 0.45 + i * 0.05 });
  });
}

// ---------- 减法：从一排里拿走 ----------
function subSync(ctx, instant) {
  const { stage } = ctx;
  const { a, b } = ctx.values;
  takeaway(ctx, { keep: a - b, take: b, color: BLUE, perRow: 12, instant });
  if (!instant) for (const m of stage.group('cubesaway').children) stage.popIn(m);
  stage.label('la', { html: rich('a'), anchor: [0, 1.0, 0], cls: 'tint', color: BLUE });
  stage.showLabel('la');
  stage.label('gray', { html: rich('灰色的是要拿走的 b 个'), anchor: [0, 0.85, 1.0], cls: 'small' });
  stage.showLabel('gray');
  stage.hideLabel('diff');
  stage.hideLabel('took');
}

function subTake(ctx) {
  const { stage } = ctx;
  const { b } = ctx.values;
  flyAway(ctx);
  stage.place(stage.group('cubes'), wrapPos(stage.group('cubes').children.length, 12, GAP, { y: 0.25 }), { dur: 0.6 });
  stage.hideLabel('la');
  stage.hideLabel('gray');
  stage.label('diff', { html: rich('a − b'), anchor: [0, 1.2, 0], cls: 'big tint', color: BLUE });
  stage.setLabel('diff', rich('a − b'));
  stage.label('took', { html: rich(`拿走了 ${b} 个`), anchor: [3.6, 3.7, -3.2], cls: 'small' });
}

// ---------- 乘法：b 行，每行 a 个 ----------
function mulSync(ctx, instant) {
  const { stage } = ctx;
  const { a, b } = ctx.values;
  gridScene(ctx, 'grid', b, a, BLUE, { instant, gap: 0.7 });
  const right = ((a - 1) / 2) * 0.7 + 0.62;
  for (let r = 0; r < 8; r++) {
    const id = 'row' + r;
    if (r < b) {
      stage.label(id, { html: rich('a'), anchor: [right, 0.5, (r - (b - 1) / 2) * 0.7], cls: 'small tint', color: BLUE });
      stage.showLabel(id);
    } else {
      stage.hideLabel(id);
    }
  }
  stage.label('rows', { html: rich('b 行'), anchor: [-right, 0.5, 0], cls: 'small tint', color: ORANGE, dx: -46 });
  stage.label('prod', { html: rich('ab'), anchor: [0, 1.5, -((b - 1) / 2) * 0.7 - 0.3], cls: 'big tint', color: GREEN });
}

// ---------- 除法：平均分到 b 个盘子 ----------
function divText(v) {
  const r = v.a % v.b;
  return r === 0 ? `现在：${v.a} ÷ ${v.b} = ${fmtNum(v.a / v.b)} 个` : `现在：每盘 ${Math.floor(v.a / v.b)} 个，还剩 ${r} 个分不完`;
}

function divSync(ctx, shared, instant) {
  const { stage } = ctx;
  const { a, b } = ctx.values;
  const r = a % b;
  share(ctx, { total: a - r, plates: b, color: BLUE, rest: r, mode: shared ? (instant ? 'done' : 'animate') : 'source' });
  stage.label('ans', {
    html: rich(shared ? 'a ÷ b' : 'a 个方块'),
    anchor: shared ? [0, 1.5, -0.4] : [0, 1.0, 3.2],
    cls: 'big tint',
    color: BLUE,
  });
  stage.label('rest', { html: r ? `还剩 ${r} 个，分不完` : '', anchor: [0, 0.9, 3.2], cls: 'small tint', color: ORANGE, hidden: !(shared && r > 0) });
  view(ctx, { pos: [0, 6 + b * 0.8, 6.5 + b * 1.0], target: [0, 0.3, 0.8] }, instant);
}

// ---------- 求值机：四个结果一起变 ----------
function machineSync(ctx, instant) {
  const { stage } = ctx;
  const { a, b } = ctx.values;
  pile(ctx, 'pa', a, BLUE, { perRow: 6, x: -2, instant });
  pile(ctx, 'pb', b, ORANGE, { perRow: 6, x: 2, instant });
  stage.label('la', { html: rich('a'), anchor: [-2, 1.0, 0], cls: 'tint', color: BLUE });
  stage.label('lb', { html: rich('b'), anchor: [2, 1.0, 0], cls: 'tint', color: ORANGE });
  const res = [
    [`a + b = ${a + b}`, [-2.8, 3.6, -1.6], BLUE],
    [`a − b = ${a - b}`, [2.8, 3.6, -1.6], BLUE],
    [`ab = ${a * b}`, [-2.8, 2.4, -1.6], GREEN],
    [`a ÷ b = ${fmtNum(a / b)}`, [2.8, 2.4, -1.6], GREEN],
  ];
  res.forEach(([text, pos, color], i) => stage.label('r' + i, { html: rich(text), anchor: pos, cls: 'big tint', color }));
}

const sliderA = (value, max, name) => ({ type: 'slider', id: 'a', label: 'a', name, min: 1, max, value, color: 'a' });
const sliderB = (value, max, name) => ({ type: 'slider', id: 'b', label: 'b', name, min: 1, max, value, color: 'b' });
const button = (id, label) => ({ type: 'button', id, label, primary: true });

export default {
  id: 'lesson2',
  num: 2,
  title: '加减乘除四兄弟',
  subtitle: '用字母写算式',
  color: ORANGE,
  letters: 'ab',
  steps: [
    {
      title: '加法：a + b',
      text: '左边有 a 个方块，右边有 b 个方块。合起来一共有多少个？——**a + b** 个。加法表示“合起来、一共有多少”，也可以表示“比 a 多 b”。',
      tip: '点“合起来”，两堆变一堆；拖动 a 和 b 试试。',
      formula: (v) => [{ text: 'a + b' }, { small: true, text: `现在：${v.a} + ${v.b} = ${v.a + v.b} 个` }],
      controls: [sliderA(3, 8, '左边的方块数 a'), sliderB(2, 8, '右边的方块数 b'), button('act', '合起来 ▶')],
      enter(ctx, { instant }) {
        const plus = ctx.stage.group('plus');
        const m = ctx.stage.glyph('+', 0.8, COLORS.dark, true); // 顶面不带字，从上面看不会是两个加号
        m.position.set(0, 0.5, 0);
        plus.add(m);
        ctx.local.merged = false;
        addSync(ctx, false, instant);
        addLabels(ctx, false, false);
        view(ctx, { pos: [0, 6.6, 11], target: [0, 0.6, 0] }, instant);
      },
      change(ctx) {
        ctx.local.merged = false;
        ctx.setButton('act', { label: '合起来 ▶' });
        addSync(ctx, false, false);
        addLabels(ctx, false, false);
      },
      click(ctx) {
        ctx.local.merged = !ctx.local.merged;
        addSync(ctx, ctx.local.merged, false);
        addLabels(ctx, ctx.local.merged, true);
        ctx.setButton('act', { label: ctx.local.merged ? '◀ 分开' : '合起来 ▶' });
      },
    },
    {
      title: '减法：a − b',
      text: '一排有 a 个方块，拿走 b 个，还剩多少个？——**a − b** 个。减法表示“拿走后还剩多少”，也可以表示“比 a 少 b”。',
      tip: '拖动 a 和 b，再点“拿走”，看灰色的方块飞走。',
      formula: (v) => [{ text: 'a − b' }, { small: true, text: `现在：${v.a} − ${v.b} = ${v.a - v.b} 个` }],
      controls: [sliderA(7, 12, '一共有几个 a'), sliderB(3, 12, '拿走几个 b'), button('act', '拿走 ▶')],
      enter(ctx, { instant }) {
        ctx.setLimit('b', ctx.values.a);
        ctx.local.taken = false;
        subSync(ctx, instant);
        view(ctx, { pos: [0, 6.4, 10.8], target: [0, 0.9, 0] }, instant);
      },
      change(ctx) {
        // 拿走的不能比一共的还多
        ctx.setLimit('b', ctx.values.a);
        if (ctx.values.b > ctx.values.a) ctx.setSlider('b', ctx.values.a);
        ctx.local.taken = false;
        ctx.setButton('act', { label: '拿走 ▶' });
        subSync(ctx, false);
      },
      click(ctx) {
        ctx.local.taken = !ctx.local.taken;
        if (ctx.local.taken) {
          subTake(ctx);
          ctx.setButton('act', { label: '◀ 放回去' });
        } else {
          ctx.setButton('act', { label: '拿走 ▶' });
          subSync(ctx, false);
        }
      },
    },
    {
      title: '乘法：a × b = ab',
      text: '每行摆 a 个方块，摆 b 行：一共是 b 个 a 相加，写成 **a × b**。字母和字母相乘，乘号也可以省略，写成 **ab**。',
      tip: '拖动 a 和 b，数一数一共多少个。',
      formula: (v) => [{ text: 'a × b = a · b = ab' }, { small: true, text: `现在：${v.a} × ${v.b} = ${v.a * v.b} 个` }],
      controls: [sliderA(4, 8, '每行几个 a'), sliderB(3, 6, '摆几行 b')],
      enter(ctx, { instant }) {
        mulSync(ctx, instant);
        view(ctx, { pos: [0, 8.6, 9.2], target: [0, 0.2, 0] }, instant);
      },
      change(ctx) {
        mulSync(ctx, false);
      },
    },
    {
      title: '除法：a ÷ b',
      text: '把 a 个方块平均分到 b 个盘子里，每个盘子分到多少个？——**a ÷ b** 个。除法表示“平均分，每份是多少”。**除号不能省略！**',
      tip: '点“平均分”，看方块一个个飞到盘子里。分不完会剩下几个？',
      formula: (v) => [{ text: 'a ÷ b' }, { small: true, text: divText(v) }],
      controls: [sliderA(12, 24, '一共几个 a'), sliderB(3, 6, '几个盘子 b'), button('act', '平均分 ▶')],
      enter(ctx, { instant }) {
        ctx.local.shared = false;
        divSync(ctx, false, instant);
      },
      change(ctx) {
        ctx.local.shared = false;
        ctx.setButton('act', { label: '平均分 ▶' });
        divSync(ctx, false, false);
      },
      click(ctx) {
        ctx.local.shared = !ctx.local.shared;
        ctx.setButton('act', { label: ctx.local.shared ? '◀ 收回来' : '平均分 ▶' });
        divSync(ctx, ctx.local.shared, false);
      },
    },
    {
      title: '求值机：一个式子管所有情况',
      text: '给 a 和 b 换不同的数，四个算式的结果都跟着变。这就是用字母表示数的厉害之处：**一个式子，管所有的情况**。',
      tip: '拖动 a 和 b，看四个结果怎么一起变。',
      formula: (v) => [
        { small: true, text: `a + b = ${v.a + v.b}　　a − b = ${v.a - v.b}` },
        { small: true, text: `ab = ${v.a * v.b}　　a ÷ b = ${fmtNum(v.a / v.b)}` },
      ],
      controls: [sliderA(8, 12, 'a 等于几'), sliderB(2, 6, 'b 等于几')],
      enter(ctx, { instant }) {
        machineSync(ctx, instant);
        view(ctx, { pos: [0, 5.4, 11], target: [0, 1.8, 0] }, instant);
      },
      change(ctx) {
        machineSync(ctx, false);
      },
    },
  ],

  questions: [
    {
      op: '+',
      type: 'choice',
      text: '果园里有 a 棵苹果树和 b 棵梨树，一共有（ ）棵树。',
      options: ['a + b', 'ab', 'a − b', 'b − a'],
      answer: 0,
      hint: '两种树合在一起数，用加法。',
      explain: '一共的棵数 = 苹果树 a 棵 + 梨树 b 棵 = a + b。',
      scene(c) {
        pile(c, 'pa', 3, BLUE, { perRow: 3, x: -2.4 });
        pile(c, 'pb', 2, ORANGE, { perRow: 2, x: 2.4 });
        tag(c, 'la', 'a', [-2.4, 1.0, 0], { cls: 'tint', color: BLUE });
        tag(c, 'lb', 'b', [2.4, 1.0, 0], { cls: 'tint', color: ORANGE });
        tag(c, 'ans', '?', [0, 2.2, 0], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', 'a + b');
        const pos = wrapPos(5, 9, GAP, { y: 0.25 });
        c.stage.place(c.stage.group('pa'), pos.slice(0, 3));
        c.stage.place(c.stage.group('pb'), pos.slice(3));
        c.stage.hideLabel('la');
        c.stage.hideLabel('lb');
      },
    },
    {
      op: '+',
      type: 'input',
      text: '当 a = 8，b = 5 时，算一算 a + b。',
      inputs: [{ label: 'a + b =', answer: 13 }],
      hint: '8 加 5：可以从 8 往后数 5 个。',
      explain: 'a + b = 8 + 5 = 13。',
      scene(c) {
        pile(c, 'pa', 8, BLUE, { perRow: 4, x: -1.8 });
        pile(c, 'pb', 5, ORANGE, { perRow: 5, x: 2.8 });
        tag(c, 'la', 'a = 8', [-1.8, 1.8, 0], { cls: 'tint', color: BLUE });
        tag(c, 'lb', 'b = 5', [2.8, 1.2, 0], { cls: 'tint', color: ORANGE });
        tag(c, 'ans', 'a + b = ?', [0, 2.9, -0.5], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', 'a + b = 13');
        c.stage.label('ans', { anchor: [0, 1.2, -0.5] }); // 两堆已经排成一行，答案放低一点
        const pos = wrapPos(13, 13, GAP, { y: 0.25 });
        c.stage.place(c.stage.group('pa'), pos.slice(0, 8));
        c.stage.place(c.stage.group('pb'), pos.slice(8));
        c.stage.hideLabel('la');
        c.stage.hideLabel('lb');
      },
    },
    {
      op: '−',
      type: 'choice',
      text: '一根绳子长 a 米，剪去 b 米，还剩（ ）米。',
      options: ['b − a', 'a − b', 'a + b', 'ab'],
      answer: 1,
      hint: '从长长的 a 米里去掉 b 米，是 a − b，不是 b − a。',
      explain: '剩下的米数 = 原来的 a 米 − 剪去的 b 米 = a − b。',
      scene(c) {
        takeaway(c, { keep: 4, take: 3, color: ORANGE, perRow: 7 });
        tag(c, 'all', 'a', [0, 1.1, 0], { cls: 'tint', color: ORANGE });
        tag(c, 'cut', '剪去 b', [1.68, 0.85, 0.9], { cls: 'small' });
        tag(c, 'ans', '?', [-0.84, 0.85, 0.9], { cls: 'big tint', color: ORANGE });
      },
      reveal(c) {
        c.reveal('ans', 'a − b', { color: ORANGE });
      },
    },
    {
      op: '−',
      type: 'input',
      text: '当 a = 9，b = 4 时，算一算 a − b。',
      inputs: [{ label: 'a − b =', answer: 5 }],
      hint: '从 9 个里拿走 4 个，数一数还剩几个。',
      explain: 'a − b = 9 − 4 = 5。',
      scene(c) {
        takeaway(c, { keep: 5, take: 4, color: BLUE, perRow: 9 });
        tag(c, 'all', 'a = 9', [0, 1.1, 0], { cls: 'tint', color: BLUE });
        tag(c, 'cut', '拿走 b = 4', [1.68, 0.85, 0.9], { cls: 'small' });
        tag(c, 'ans', 'a − b = ?', [-1.12, 0.85, 0.9], { cls: 'big tint', color: BLUE });
      },
      reveal(c) {
        c.reveal('ans', 'a − b = 5');
        flyAway(c);
        c.stage.place(c.stage.group('cubes'), wrapPos(5, 12, GAP, { y: 0.25 }), { dur: 0.6 });
        c.stage.hideLabel('all');
        c.stage.hideLabel('cut');
      },
    },
    {
      op: '×',
      type: 'choice',
      text: '每盒装 a 颗巧克力，b 盒一共装（ ）颗。',
      options: ['a + b', 'ab', 'a ÷ b', 'b − a'],
      answer: 1,
      hint: 'b 盒就是 b 个 a 相加：a × b。',
      explain: '一共的颗数 = 每盒 a 颗 × 盒数 b = ab。',
      scene(c) {
        gridScene(c, 'grid', 3, 4, ORANGE, { gap: 0.7 });
        tag(c, 'box', '每行 a 颗，共 b 盒', [0, 1.5, -1.4], { cls: 'small' });
        tag(c, 'ans', '?', [0, 1.05, 0], { cls: 'big tint', color: ORANGE });
      },
      reveal(c) {
        c.reveal('ans', 'ab', { color: GREEN });
      },
    },
    {
      op: '×',
      type: 'judge',
      text: 'a × b 可以省略乘号，写成 ab。',
      answer: true,
      hint: '想一想：字母和字母相乘，乘号能不能省略？',
      explain: '对的！a × b = a · b = ab。只有乘号可以省略，加号、减号、除号都不行。',
      scene(c) {
        glyphRow(c, 'expr', 'a × b');
        tag(c, 'ans', '?', [0, 1.9, 0], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', 'ab', { color: GREEN });
      },
    },
    {
      op: '÷',
      type: 'choice',
      text: '20 个皮球平均装进 x 个盒子，每个盒子装（ ）个。',
      options: ['20x', '20 ÷ x', 'x ÷ 20', '20 − x'],
      answer: 1,
      hint: '“平均装”就是平均分：总数 ÷ 份数 = 每份。',
      explain: '每盒的个数 = 皮球总数 20 ÷ 盒数 x = 20 ÷ x。',
      scene(c) {
        share(c, { total: 12, plates: 4, color: COLORS.blue, mode: 'animate', make: () => c.stage.ball(COLORS.blue, 0.3), spacing: 1.8, plateR: 0.75 });
        tag(c, 'ans', '?', [0, 1.4, -0.4], { cls: 'big tint', color: COLORS.x });
      },
      reveal(c) {
        c.reveal('ans', '20 ÷ x', { color: COLORS.x });
      },
    },
    {
      op: '÷',
      type: 'input',
      text: '当 a = 12，b = 3 时，算一算 a ÷ b。',
      inputs: [{ label: 'a ÷ b =', answer: 4 }],
      hint: '把 12 个方块平均分到 3 个盘子，每个盘子几个？',
      explain: 'a ÷ b = 12 ÷ 3 = 4。',
      scene(c) {
        share(c, { total: 12, plates: 3, color: BLUE, mode: 'source' });
        tag(c, 'ans', 'a ÷ b = ?', [0, 1.0, 3.2], { cls: 'big tint', color: BLUE });
      },
      reveal(c) {
        share(c, { total: 12, plates: 3, color: BLUE, mode: 'animate' });
        c.stage.label('ans', { html: rich('a ÷ b = 4'), anchor: [0, 1.4, -0.4], cls: 'big tint', color: BLUE });
        c.stage.setLabel('ans', rich('a ÷ b = 4'));
      },
    },
    {
      op: 'mix',
      type: 'choice',
      text: '一个数比 x 的 3 倍多 2，这个数是（ ）。',
      options: ['3x + 2', '3(x + 2)', '3x − 2', 'x + 5'],
      answer: 0,
      hint: '先算 x 的 3 倍（3x），再多 2 就再加 2。',
      explain: 'x 的 3 倍是 3x，比它多 2 就是 3x + 2。',
      scene(c) {
        gridScene(c, 'grid', 3, 2, COLORS.x, { gap: 0.7 });
        pile(c, 'extra', 2, ORANGE, { perRow: 2, x: 2.6, gap: 0.7 });
        tag(c, 'part', '3 个 x', [0, 1.5, -1.1], { cls: 'small tint', color: COLORS.x });
        tag(c, 'more', '多 2', [2.6, 1.0, 0], { cls: 'small tint', color: ORANGE });
        tag(c, 'ans', '?', [0, 2.3, 0], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', '3x + 2', { color: COLORS.x });
      },
    },
  ],
};
