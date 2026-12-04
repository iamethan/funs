// 第 4 课：图形的公式 —— 正方形、长方形的周长和面积：C = 4a、S = a²、S = ab、C = 2(a + b)。
import { COLORS } from '../theme.js';
import { rich } from '../ui.js';
import { easeInOutCubic } from '../util.js';
import { gridScene, tag, view } from './common.js';

const { a: BLUE, b: ORANGE, c: GREEN, C: VIOLET, S: ROSE } = COLORS;

const SQ_CAM = { pos: [0, 9.6, 9.6], target: [0, 0, 0.2] };

// 地砖：a 列 b 行，每格 1 × 1
function rect(ctx, { a, b = a, color = BLUE, gap = 1, x = 0, z = 0, instant = true }) {
  return gridScene(ctx, 'tiles', b, a, color, { gap, x, z, instant, tile: true });
}

// 围栏：四条边，顺序是"走一圈"的顺序——后、右、前、左。横向的边用 colorX，纵向的边用 colorZ
function fence(ctx, a, b = a, { colorX = BLUE, colorZ = ORANGE, gap = 1, x = 0, z = 0, instant = true } = {}) {
  const { stage } = ctx;
  const g = stage.group('fence');
  const hx = (a * gap) / 2;
  const hz = (b * gap) / 2;
  const size = (i) => (i === 0 || i === 2 ? [a * gap + 0.14, 0.1, 0.14] : [0.14, 0.1, b * gap + 0.14]);
  stage.ensureCount(g, 4, () => stage.box(colorX, 1, 0.1, 0.14));
  const pos = [[x, 0.17, z - hz], [x + hx, 0.17, z], [x, 0.17, z + hz], [x - hx, 0.17, z]];
  g.children.forEach((m, i) => {
    m.userData.base.set(...size(i));
    stage.setColor(m, i === 0 || i === 2 ? colorX : colorZ);
  });
  stage.place(g, pos, { instant });
  if (!instant) g.children.forEach((m) => stage.scaleTo(m, 1, { dur: 0.35 }));

  const posts = stage.group('posts');
  stage.ensureCount(posts, 4, () => stage.ball(COLORS.dark, 0.26));
  stage.place(posts, [[x - hx, 0.2, z - hz], [x + hx, 0.2, z - hz], [x + hx, 0.2, z + hz], [x - hx, 0.2, z + hz]], { instant });
}

// 四条边旁边的字母：横向的边是 a，纵向的边是 b
function sideLabels(ctx, a, b = a, gap = 1, x = 0, z = 0, { hidden = false } = {}) {
  const { stage } = ctx;
  const hx = (a * gap) / 2;
  const hz = (b * gap) / 2;
  const out = 0.55;
  stage.label('top', { html: rich('a'), anchor: [x, 0.5, z - hz - out], cls: 'tint', color: BLUE, hidden });
  stage.label('bot', { html: rich('a'), anchor: [x, 0.5, z + hz + out], cls: 'tint', color: BLUE, hidden });
  const side = b === a ? 'a' : 'b';
  const sideColor = b === a ? BLUE : ORANGE;
  stage.label('left', { html: rich(side), anchor: [x - hx - out, 0.5, z], cls: 'tint', color: sideColor, hidden });
  stage.label('right', { html: rich(side), anchor: [x + hx + out, 0.5, z], cls: 'tint', color: sideColor, hidden });
}

// 小黄球：沿着围栏走一圈的那个
function walker(ctx, a, instant) {
  const { stage } = ctx;
  const g = stage.group('walker');
  stage.ensureCount(g, 1, () => stage.ball(COLORS.yellow, 0.44));
  stage.place(g, [[-a / 2, 0.34, -a / 2]], { instant });
  return g.children[0];
}

// ---------- 第 1 步：正方形，走一圈 ----------
function squareSync(ctx, instant) {
  const a = ctx.values.a;
  rect(ctx, { a, instant });
  fence(ctx, a, a, { colorZ: BLUE, instant });
  sideLabels(ctx, a);
  walker(ctx, a, instant);
  const { stage } = ctx;
  stage.label('S', { html: rich('S = a²'), anchor: [0, 0.25, 0], cls: 'big tint', color: ROSE });
  stage.label('cnt', { anchor: [0, 0.25, a / 2 + 1.2], cls: 'big tint', color: GREEN, hidden: true });
  stage.label('C', { html: rich('C = 4a'), anchor: [0, 1.6, a / 2 + 1.2], cls: 'big tint', color: VIOLET, hidden: true });
}

async function walk(ctx) {
  const { stage } = ctx;
  const a = ctx.values.a;
  const h = a / 2;
  const corners = [[-h, -h], [h, -h], [h, h], [-h, h], [-h, -h]];
  const rods = stage.group('fence').children;
  const ball = stage.group('walker').children[0];
  ball.position.set(-h, 0.34, -h);
  const run = ctx.seq();
  stage.label('cnt', { anchor: [0, 0.25, h + 1.2], hidden: false });
  const words = ['1 条边：a', '2 条边：a + a = 2a', '3 条边：a + a + a = 3a', '4 条边：a + a + a + a = 4a'];
  for (let i = 0; i < 4; i++) {
    stage.move(ball, corners[i + 1][0], 0.34, corners[i + 1][1], { dur: 0.6, ease: easeInOutCubic });
    await stage.wait(0.62);
    if (!run.ok()) return;
    stage.setColor(rods[i], GREEN);
    stage.setLabel('cnt', rich(words[i]));
  }
  stage.label('C', { html: rich('C = 4a'), anchor: [0, 1.6, h + 1.2], cls: 'big tint', color: VIOLET });
  stage.setLabel('C', rich('C = 4a'));
  stage.burst(0, 1.2, 0, 50);
  ctx.setButton('walk', { label: '◀ 再走一次' });
}

// ---------- 第 3 步：数格子、数边 ----------
function edgeUnits(ctx, a, b, instant) {
  const { stage } = ctx;
  const g = stage.group('units');
  const hx = a / 2;
  const hz = b / 2;
  const pos = [];
  for (let i = 0; i < a; i++) pos.push([-hx + 0.5 + i, 0.42, -hz]);
  for (let j = 0; j < b; j++) pos.push([hx, 0.42, -hz + 0.5 + j]);
  for (let i = a - 1; i >= 0; i--) pos.push([-hx + 0.5 + i, 0.42, hz]);
  for (let j = b - 1; j >= 0; j--) pos.push([-hx, 0.42, -hz + 0.5 + j]);
  stage.ensureCount(g, pos.length, () => stage.cube(ORANGE, 0.34));
  stage.place(g, pos, { instant, stagger: 0.035 });
}

function countSync(ctx, mode, instant) {
  const { stage } = ctx;
  const { a, b } = ctx.values;
  rect(ctx, { a, b, color: mode === 'area' ? BLUE : COLORS.blue, instant });
  fence(ctx, a, b, { instant });
  if (mode === 'area') {
    stage.ensureCount(stage.group('units'), 0, () => null);
    stage.label('ans', { html: rich(`S = ${a} × ${b} = ${a * b} 个格子`), anchor: [0, 0.25, 0], cls: 'big tint', color: ROSE });
  } else {
    edgeUnits(ctx, a, b, instant);
    stage.label('ans', { html: rich(`C = ${a} + ${b} + ${a} + ${b} = ${2 * (a + b)} 段`), anchor: [0, 0.25, b / 2 + 1.2], cls: 'big tint', color: VIOLET });
  }
}

// ---------- 第 4 步：a² 和 2a ----------
function compareSync(ctx, instant) {
  const { stage } = ctx;
  const a = ctx.values.a;
  const g = 0.8;
  const off = (a * g) / 2 + 0.9;
  rect(ctx, { a, color: BLUE, gap: g, x: -off, instant });
  gridScene(ctx, 'strip', 2, a, ORANGE, { gap: g, x: off, instant, tile: true });
  stage.label('sq', { html: rich(`a² = ${a * a}`), anchor: [-off, 0.8, -off - 0.2], cls: 'big tint', color: BLUE });
  stage.label('two', { html: rich(`2a = ${2 * a}`), anchor: [off, 0.8, -off - 0.2], cls: 'big tint', color: ORANGE });
  stage.label('d1', { html: rich('a × a：a 行，每行 a 个'), anchor: [-off, 0.7, off + 0.4], cls: 'small' });
  stage.label('d2', { html: rich('2 × a：2 行，每行 a 个'), anchor: [off, 0.7, off + 0.4], cls: 'small' });
}

const sliderA = (value, max, name) => ({ type: 'slider', id: 'a', label: 'a', name, min: 2, max, value, color: 'a' });
const sliderB = () => ({ type: 'slider', id: 'b', label: 'b', name: '宽 b（每格 1）', min: 1, max: 6, value: 3, color: 'b' });

export default {
  id: 'lesson4',
  num: 4,
  title: '图形的公式',
  subtitle: '周长和面积',
  color: ROSE,
  letters: 'ab',
  steps: [
    {
      title: '正方形：C = 4a，S = a²',
      text: '边长为 a 的正方形：周长是 4 条边加起来，**C = 4a**；面积是 a × a，**S = a²**。数一数格子，正好 a × a 个。',
      tip: '点“走一圈”，小黄球会沿着围栏走，每走一条边就变成绿色。',
      formula: (v) => [{ text: '周长：C = 4a' }, { text: '面积：S = a × a = a²' }, { small: true, text: `a = ${v.a}：C = ${4 * v.a}，S = ${v.a * v.a}` }],
      controls: [{ ...sliderA(4, 8, '边长 a（每格 1）'), min: 1 }, { type: 'button', id: 'walk', label: '走一圈 ▶', primary: true }],
      enter(ctx, { instant }) {
        ctx.local.walked = false;
        squareSync(ctx, instant);
        view(ctx, SQ_CAM, instant);
      },
      change(ctx) {
        ctx.local.walked = false;
        ctx.setButton('walk', { label: '走一圈 ▶' });
        squareSync(ctx, false);
      },
      async click(ctx) {
        if (ctx.local.walked) {
          ctx.local.walked = false;
          ctx.setButton('walk', { label: '走一圈 ▶' });
          squareSync(ctx, false);
          return;
        }
        ctx.local.walked = true;
        await walk(ctx);
      },
    },
    {
      title: '长方形：S = ab，C = 2(a + b)',
      text: '长 a、宽 b 的长方形：面积是长 × 宽，**S = ab**；周长是两条长加两条宽，**2a + 2b**，也可以写成 **2(a + b)**。',
      tip: '拖动 a 和 b，看蓝色的长边和橙色的宽边怎么变。',
      formula: (v) => [{ text: '面积：S = ab' }, { text: '周长：C = 2(a + b) = 2a + 2b' }, { small: true, text: `a = ${v.a}，b = ${v.b}：S = ${v.a * v.b}，C = ${2 * (v.a + v.b)}` }],
      controls: [sliderA(5, 8, '长 a（每格 1）'), sliderB()],
      enter(ctx, { instant }) {
        rectSync(ctx, instant);
        view(ctx, SQ_CAM, instant);
      },
      change(ctx) {
        rectSync(ctx, false);
      },
    },
    {
      title: '数一数：格子是面积，边是周长',
      text: '面积数的是**格子**（每个格子 1 平方单位），周长数的是**边**（每段 1 个单位长）。两种数法，数的东西不一样。',
      tip: '点按钮，在“数格子”和“数边”之间切换。',
      formula: (v) => [
        { small: true, text: `数格子：${v.a} × ${v.b} = ${v.a * v.b} 个 → S = ab` },
        { small: true, text: `数边：${v.a} + ${v.b} + ${v.a} + ${v.b} = ${2 * (v.a + v.b)} 段 → C = 2(a + b)` },
      ],
      controls: [sliderA(5, 8, '长 a（每格 1）'), sliderB(), { type: 'button', id: 'mode', label: '数一数边（周长）▶', primary: true }],
      enter(ctx, { instant }) {
        ctx.local.mode = 'area';
        ctx.setButton('mode', { label: '数一数边（周长）▶' });
        countSync(ctx, 'area', instant);
        view(ctx, SQ_CAM, instant);
      },
      change(ctx) {
        countSync(ctx, ctx.local.mode, false);
      },
      click(ctx) {
        ctx.local.mode = ctx.local.mode === 'area' ? 'perim' : 'area';
        ctx.setButton('mode', { label: ctx.local.mode === 'area' ? '数一数边（周长）▶' : '数一数格子（面积）▶' });
        countSync(ctx, ctx.local.mode, false);
      },
    },
    {
      title: 'a² 不是 2a',
      text: 'a² 是 a × a（两个 a 相乘），2a 是 a + a（两个 a 相加）。它们差得远呢——a = 5 时，a² = 25，2a = 10。',
      tip: '拖动 a，比一比两块地砖哪个大。',
      formula: (v) => [{ text: 'a² = a × a' }, { text: '2a = a + a' }, { small: true, text: `a = ${v.a}：a² = ${v.a * v.a}，2a = ${2 * v.a}` }],
      controls: [{ ...sliderA(5, 6, 'a 等于几'), min: 2 }],
      enter(ctx, { instant }) {
        compareSync(ctx, instant);
        view(ctx, { pos: [0, 10.2, 10.2], target: [0, 0, 0.4] }, instant);
      },
      change(ctx) {
        compareSync(ctx, false);
      },
    },
  ],

  questions: [
    {
      op: '×',
      type: 'choice',
      text: '正方形的边长是 a，它的周长是（ ）。',
      options: ['a²', '4a', '2a', 'a + 4'],
      answer: 1,
      hint: '周长是 4 条一样长的边加起来：a + a + a + a。',
      explain: 'C = a + a + a + a = 4 × a = 4a。',
      scene(c) {
        rect(c, { a: 4 });
        fence(c, 4, 4, { colorZ: BLUE });
        sideLabels(c, 4);
        tag(c, 'ans', '?', [0, 0.25, 3.1], { cls: 'big tint', color: VIOLET });
        view(c, SQ_CAM, true);
      },
      reveal(c) {
        c.reveal('ans', 'C = 4a', { color: VIOLET });
      },
    },
    {
      op: '×',
      type: 'choice',
      text: '正方形的边长是 a，它的面积是（ ）。',
      options: ['2a', '4a', 'a²', 'a + a'],
      answer: 2,
      hint: '面积 = 边长 × 边长。数一数格子：每行 a 个，有 a 行。',
      explain: 'S = a × a = a²。',
      scene(c) {
        rect(c, { a: 4 });
        sideLabels(c, 4);
        tag(c, 'ans', '?', [0, 0.25, 0], { cls: 'big tint', color: ROSE });
        view(c, SQ_CAM, true);
      },
      reveal(c) {
        c.reveal('ans', 'S = a²', { color: ROSE });
      },
    },
    {
      op: '×',
      type: 'input',
      text: '正方形的边长 a = 6。算一算它的周长 C 和面积 S。',
      inputs: [
        { label: 'C = 4a =', answer: 24 },
        { label: 'S = a² =', answer: 36 },
      ],
      hint: 'C = 4 × 6；S = 6 × 6。',
      explain: 'C = 4a = 4 × 6 = 24；S = a² = 6 × 6 = 36。',
      scene(c) {
        rect(c, { a: 6 });
        fence(c, 6, 6, { colorZ: BLUE });
        sideLabels(c, 6);
        tag(c, 'per', 'C = ?', [0, 0.25, 4.1], { cls: 'big tint', color: VIOLET });
        tag(c, 'area', 'S = ?', [0, 0.25, 0], { cls: 'big tint', color: ROSE });
        view(c, SQ_CAM, true);
      },
      reveal(c) {
        c.reveal('per', 'C = 24', { color: VIOLET });
        c.reveal('area', 'S = 36', { color: ROSE });
      },
    },
    {
      op: '×',
      type: 'choice',
      text: '长方形的长是 a、宽是 b，它的面积是（ ）。',
      options: ['a + b', '2(a + b)', '4a', 'ab'],
      answer: 3,
      hint: '面积 = 长 × 宽。',
      explain: 'S = 长 × 宽 = a × b = ab。',
      scene(c) {
        rect(c, { a: 5, b: 3 });
        sideLabels(c, 5, 3);
        tag(c, 'ans', '?', [0, 0.25, 0], { cls: 'big tint', color: ROSE });
        view(c, SQ_CAM, true);
      },
      reveal(c) {
        c.reveal('ans', 'S = ab', { color: ROSE });
      },
    },
    {
      op: '+',
      type: 'choice',
      text: '长方形的长是 a、宽是 b，它的周长是（ ）。',
      options: ['2(a + b)', 'ab', 'a + b', 'a − b'],
      answer: 0,
      hint: '两条长加两条宽：a + a + b + b，也就是 2 个 (a + b)。',
      explain: 'C = a + a + b + b = 2a + 2b = 2(a + b)。',
      scene(c) {
        rect(c, { a: 5, b: 3 });
        fence(c, 5, 3);
        sideLabels(c, 5, 3);
        tag(c, 'ans', '?', [0, 0.25, 3.1], { cls: 'big tint', color: VIOLET });
        view(c, SQ_CAM, true);
      },
      reveal(c) {
        c.reveal('ans', 'C = 2(a + b)', { color: VIOLET });
      },
    },
    {
      op: '−',
      type: 'choice',
      text: '长方形长 a 厘米、宽 b 厘米（a 比 b 大）。长比宽多（ ）厘米。',
      options: ['b − a', 'a − b', 'a + b', 'ab'],
      answer: 1,
      hint: '“多多少”用长的减去宽的。',
      explain: '长比宽多 a − b 厘米。',
      scene(c) {
        rect(c, { a: 6, b: 2 });
        sideLabels(c, 6, 2);
        tag(c, 'ans', '?', [0, 0.2, 3.1], { cls: 'big' });
        view(c, SQ_CAM, true);
      },
      reveal(c) {
        c.reveal('ans', 'a − b');
      },
    },
    {
      op: '÷',
      type: 'choice',
      text: '一个正方形的周长是 C，它的边长是（ ）。',
      options: ['C ÷ 4', '4C', 'C − 4', 'C × 4'],
      answer: 0,
      hint: '因为 C = 4a，所以 a = C ÷ 4。想一想：周长 20 的正方形，边长是 5。',
      explain: 'C = 4a，反过来：a = C ÷ 4。',
      scene(c) {
        rect(c, { a: 4 });
        fence(c, 4, 4, { colorZ: BLUE });
        tag(c, 'per', '周长 C', [0, 0.9, 3.1], { cls: 'big tint', color: VIOLET });
        tag(c, 'ans', '?', [0, 0.5, -2.55], { cls: 'big' });
        view(c, SQ_CAM, true);
      },
      reveal(c) {
        c.reveal('ans', 'C ÷ 4', { color: BLUE });
      },
    },
    {
      op: '×',
      type: 'judge',
      text: 'a² 和 2a 相等。',
      answer: false,
      hint: 'a² 是 a × a，2a 是 a + a。拿 a = 5 试一试。',
      explain: '不对。a = 5 时 a² = 25，2a = 10，它们不相等（只有 a = 2 时才碰巧相等）。',
      scene(c) {
        c.values.a = 5;
        compareSync(c, true);
        view(c, { pos: [0, 10.2, 10.2], target: [0, 0, 0.4] }, true);
      },
      reveal(c) {
        c.stage.label('cmp', { html: rich('a² ≠ 2a'), anchor: [0, 0.3, 3.4], cls: 'big', color: COLORS.red });
        c.stage.setLabel('cmp', rich('a² ≠ 2a'));
      },
    },
  ],
};

function rectSync(ctx, instant) {
  const { a, b } = ctx.values;
  rect(ctx, { a, b, instant });
  fence(ctx, a, b, { instant });
  sideLabels(ctx, a, b);
}
