// 第 5 课：永远成立的定律 —— 用字母表示运算律（交换律、结合律、分配律）、减法和除法的性质、0 和 1。
import { COLORS } from '../theme.js';
import { rich } from '../ui.js';
import { easeInOutCubic, gridPos, offsetPos, wrapPos } from '../util.js';
import { GAP, glyphRow, gridScene, tag, view } from './common.js';

const { a: BLUE, b: ORANGE, c: GREEN } = COLORS;
const sum = (v) => v.a + v.b + v.c;
// 一层 / 一排一种深浅的蓝色，一眼看出现在是按什么分组的
const SHADES = ['#2f7de1', '#5b9bf0', '#8fbcf6', '#c4dcf9'];
// 除法那一幕：大盘一行、小盘一行、最前面是还没分的一堆
const DIV = { big: -1.0, small: 1.5, src: 3.9, pitch: 0.72 };

// 一组方块摆到指定位置
function cubes(ctx, id, n, color, pos, instant) {
  const g = ctx.stage.group(id);
  ctx.stage.ensureCount(g, n, () => ctx.stage.cube(color));
  ctx.stage.place(g, pos, { instant });
  return g;
}

// 一堆（一行最多 perRow 个），中心在 x
const pileAt = (n, x, perRow = 4) => offsetPos(wrapPos(n, perRow, GAP, { y: 0.25 }), [x, 0, 0]);

// 中间放一个符号方块（+ × 等），之后可以挪位置。plainTop：顶面不带字，免得从上面看是两个加号
function glyphAt(ctx, ch, x, instant) {
  const g = ctx.stage.group('op');
  ctx.stage.ensureCount(g, 1, () => ctx.stage.glyph(ch, 0.9, COLORS.dark, true));
  ctx.stage.place(g, [[x, 0.45, 0]], { instant });
}

// 沿两段折线移动：先从 from 到 mid，再到 to（两堆方块互换位置时各走一边，不会穿过中间的加号）
function hop(stage, m, from, mid, to, { dur = 0.9, delay = 0 } = {}) {
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  if (m.userData.moveTw) m.userData.moveTw.dead = true;
  m.userData.moveTw = stage.tween({
    dur,
    delay,
    ease: (k) => k,
    update: (k) => {
      const p = k < 0.5 ? mix(from, mid, easeInOutCubic(k * 2)) : mix(mid, to, easeInOutCubic(k * 2 - 1));
      m.position.set(p[0], p[1], p[2]);
    },
  });
}

// 互换位置：每块方块先挪到 z = laneZ 的那条"巷子"，再走到自己的新位置
function swapSides(ctx, id, n, color, to, laneZ) {
  const stage = ctx.stage;
  const g = stage.group(id);
  stage.ensureCount(g, n, () => stage.cube(color));
  g.children.forEach((m, i) => {
    const p = to[Math.min(i, to.length - 1)];
    hop(stage, m, [m.position.x, m.position.y, m.position.z], [p[0], p[1], laneZ], p, { delay: i * 0.02 });
  });
}

// ---------- 第 1 步：加法交换律 ----------
// arc：两堆绕着加号互换（点"交换位置"时用）
function commAddSync(ctx, instant, arc = false) {
  const { stage } = ctx;
  const { a, b } = ctx.values;
  const sw = ctx.local.swapped;
  const xa = sw ? 2.4 : -2.4;
  const xb = sw ? -2.4 : 2.4;
  if (arc) {
    swapSides(ctx, 'pa', a, BLUE, pileAt(a, xa), -2.3);
    swapSides(ctx, 'pb', b, ORANGE, pileAt(b, xb), 2.3);
  } else {
    cubes(ctx, 'pa', a, BLUE, pileAt(a, xa), instant);
    cubes(ctx, 'pb', b, ORANGE, pileAt(b, xb), instant);
  }
  stage.label('la', { html: rich('a'), anchor: [xa, 1.0, 0], cls: 'tint', color: BLUE });
  stage.label('lb', { html: rich('b'), anchor: [xb, 1.0, 0], cls: 'tint', color: ORANGE });
  stage.label('sum', { html: rich(sw ? 'b + a' : 'a + b'), anchor: [0, 2.1, -0.6], cls: 'big' });
  stage.label('tot', { html: `一共 ${a + b} 个，没有变`, anchor: [0, 0.1, 1.9], cls: 'small' });
}

// ---------- 第 2 步：加法结合律 ----------
// hopOp：加号从上面跳到另一边（点"换一种分法"时用）
function assocAddSync(ctx, instant, hopOp = false) {
  const { stage } = ctx;
  const { a, b, c } = ctx.values;
  const m = ctx.local.mode; // 1：先算 a + b；2：先算 b + c
  const x = m === 1 ? { pa: -2.75, pb: -0.85, pc: 2.75, op: 0.8 } : { pa: -2.75, pb: 0.85, pc: 2.75, op: -0.8 };
  cubes(ctx, 'pa', a, BLUE, pileAt(a, x.pa, 3), instant);
  cubes(ctx, 'pb', b, ORANGE, pileAt(b, x.pb, 3), instant);
  cubes(ctx, 'pc', c, GREEN, pileAt(c, x.pc, 3), instant);
  const op = stage.group('op').children[0];
  if (hopOp && op) hop(stage, op, [op.position.x, op.position.y, op.position.z], [x.op, 1.4, 0], [x.op, 0.45, 0]);
  else stage.place(stage.group('op'), [[x.op, 0.45, 0]], { instant });
  stage.label('la', { html: rich('a'), anchor: [x.pa, 1.0, 0], cls: 'tint', color: BLUE });
  stage.label('lb', { html: rich('b'), anchor: [x.pb, 1.0, 0], cls: 'tint', color: ORANGE });
  stage.label('lc', { html: rich('c'), anchor: [x.pc, 1.0, 0], cls: 'tint', color: GREEN });
  stage.label('br', {
    html: rich(m === 1 ? '(a + b)' : '(b + c)'),
    anchor: [m === 1 ? (x.pa + x.pb) / 2 : (x.pb + x.pc) / 2, 0.15, 2.1],
    cls: 'tint',
    color: m === 1 ? BLUE : ORANGE,
  });
  stage.label('sum', { html: rich(m === 1 ? `(a + b) + c = ${sum(ctx.values)}` : `a + (b + c) = ${sum(ctx.values)}`), anchor: [0, 2.0, -0.6], cls: 'big' });
}

// ---------- 第 3 步：乘法交换律（整个方阵转 90°）----------
// 方阵永远是 b 行 × a 列；转过去以后，眼睛看到的就是 a 行 × b 列
function commMulSync(ctx, instant) {
  const grid = gridScene(ctx, 'grid', ctx.values.b, ctx.values.a, BLUE, { instant, gap: 0.7 });
  const y = ctx.local.turned ? Math.PI / 2 : 0;
  if (instant) grid.rotation.y = y;
  else ctx.stage.rotateTo(grid, 0, y, 0, { dur: 0.6 });
  mulLabels(ctx);
}

function mulLabels(ctx) {
  const { stage } = ctx;
  const { a, b } = ctx.values;
  const t = ctx.local.turned;
  const rows = t ? a : b;
  const cols = t ? b : a;
  const g = 0.7;
  const right = ((cols - 1) / 2) * g + 0.62;
  for (let r = 0; r < 8; r++) {
    const id = 'row' + r;
    if (r < rows) {
      stage.label(id, { html: rich(t ? 'b' : 'a'), anchor: [right, 0.5, (r - (rows - 1) / 2) * g], cls: 'small tint', color: t ? ORANGE : BLUE });
      stage.showLabel(id);
    } else {
      stage.hideLabel(id);
    }
  }
  stage.label('rows', { html: rich(t ? 'a 行' : 'b 行'), anchor: [-right, 0.5, 0], cls: 'small tint', color: t ? BLUE : ORANGE, dx: -46 });
  stage.label('prod', { html: rich(t ? 'ba' : 'ab'), anchor: [0, 0.9, -((rows - 1) / 2) * g - 0.4], cls: 'big tint', color: GREEN });
}

// ---------- 第 4 步：乘法结合律（一块积木，按层数 / 按排数）----------
// layer = true：分成一层一层（每层 a × b 个）；false：分成一排一排（每排 b × c 个）
function assocMulSync(ctx, instant) {
  const { stage } = ctx;
  const { a, b, c } = ctx.values;
  const layer = ctx.local.mode === 'layer';
  const size = 0.62;
  const step = size + 0.1; // 小方块之间的缝
  const px = layer ? step : step + 0.5;
  const py = layer ? step + 0.5 : step;
  const cub = stage.group('cuboid');
  stage.ensureCount(cub, a * b * c, () => stage.cube(BLUE, size));
  const pos = [];
  let i = 0;
  for (let y = 0; y < c; y++) {
    for (let z = 0; z < b; z++) {
      for (let x = 0; x < a; x++) {
        pos.push([(x - (a - 1) / 2) * px, size / 2 + y * py, (z - (b - 1) / 2) * step]);
        stage.setColor(cub.children[i], SHADES[layer ? y : x]);
        i += 1;
      }
    }
  }
  stage.place(cub, pos, { instant });
  const right = ((a - 1) / 2) * px + size / 2 + 0.5;
  const top = size / 2 + (c - 1) * py;
  for (let y = 0; y < 3; y++) {
    const id = 'L' + y;
    if (layer && y < c) {
      stage.label(id, { html: rich('a × b'), anchor: [right, size / 2 + y * py, 0], cls: 'small tint', color: GREEN });
      stage.showLabel(id);
    } else {
      stage.hideLabel(id);
    }
  }
  for (let x = 0; x < 4; x++) {
    const id = 'S' + x;
    if (!layer && x < a) {
      stage.label(id, { html: rich('b × c'), anchor: [(x - (a - 1) / 2) * px, top + 0.42, 0], cls: 'small tint', color: ORANGE });
      stage.showLabel(id);
    } else {
      stage.hideLabel(id);
    }
  }
  stage.label('side', { html: rich(layer ? `一共 ${c} 层` : `一共 ${a} 排`), anchor: [-right, top / 2, 0], cls: 'small tint', color: layer ? GREEN : ORANGE, dx: -46 });
  stage.label('top', {
    html: rich(layer ? `每层 a × b 个：(a × b) × c = ${a * b * c}` : `每排 b × c 个：a × (b × c) = ${a * b * c}`),
    anchor: [0, top + (layer ? 0.75 : 0.85), -0.2],
    cls: 'big tint',
    color: layer ? GREEN : ORANGE,
  });
}

// ---------- 第 5 步：乘法分配律（长方形剪成两块）----------
function distSync(ctx, instant) {
  const { stage } = ctx;
  const { a, b, c } = ctx.values;
  const cut = ctx.local.cut;
  const g = 0.58;
  const ax = cut ? -(b * g) / 2 - 0.7 - (a * g) / 2 : -(b * g) / 2;
  const bx = cut ? (a * g) / 2 + 0.7 + (b * g) / 2 : (a * g) / 2;
  cubes(ctx, 'ga', a * c, BLUE, gridPos(c, a, g, g, { y: 0.25 }).map((p) => [p[0] + ax, p[1], p[2]]), instant);
  cubes(ctx, 'gb', b * c, ORANGE, gridPos(c, b, g, g, { y: 0.25 }).map((p) => [p[0] + bx, p[1], p[2]]), instant);
  const back = -((c - 1) / 2) * g - 0.55;
  stage.label('la', { html: rich(cut ? `a × c = ${a * c}` : 'a'), anchor: [ax, 1.0, back], cls: cut ? 'big tint' : 'tint', color: BLUE });
  stage.label('lb', { html: rich(cut ? `b × c = ${b * c}` : 'b'), anchor: [bx, 1.0, back], cls: cut ? 'big tint' : 'tint', color: ORANGE });
  stage.label('lc', { html: rich('c 行'), anchor: [ax - (a * g) / 2 - 0.6, 0.5, 0], cls: 'small tint', color: GREEN, dx: -46 });
  stage.label('top', { html: rich(cut ? `(a + b) × c = a × c + b × c = ${(a + b) * c}` : `(a + b) × c = ${(a + b) * c}`), anchor: [0, 2.2, back - 0.3], cls: 'big' });
}

// ---------- 第 6 步：减法的性质（分两次拿走）----------
// 哪一组方块在第几次点按钮时被拿走
const SUB_PARTS = (a, b, c) => [
  ['keep', a - b - c, BLUE, 0, 0],
  ['awayB', b, ORANGE, a - b - c, 1],
  ['awayC', c, GREEN, a - c, 2],
];

function subSync(ctx, instant) {
  const { stage } = ctx;
  const { a, b, c } = ctx.values;
  const ph = ctx.local.phase;
  const pos = wrapPos(a, 12, GAP, { y: 0.25 });
  for (const [id, n, color, start, when] of SUB_PARTS(a, b, c)) {
    const g = stage.group(id);
    stage.ensureCount(g, n, () => stage.cube(color));
    stage.place(g, pos.slice(start, start + n), { instant: true });
    // 已经拿走的缩没；刚放回来的弹出来
    const gone = when > 0 && ph >= when;
    for (const m of g.children) {
      m.scale.copy(m.userData.base);
      m.userData.fresh = false;
      if (gone) m.scale.set(0, 0, 0);
      else if (!instant && when > 0) stage.popIn(m);
    }
  }
  subTags(ctx);
  subLabels(ctx);
}

// 三个字母标签：哪一组被拿走了，它的字母就藏起来
function subTags(ctx) {
  const { stage } = ctx;
  const { a, b, c } = ctx.values;
  const ph = ctx.local.phase;
  const pos = wrapPos(a, 12, GAP, { y: 0.25 });
  const mid = (at, n) => (pos[at][0] + pos[at + n - 1][0]) / 2;
  stage.label('la', { html: rich('a'), anchor: [0, 1.05, 0], cls: 'tint', color: BLUE, hidden: ph > 0 });
  stage.label('lb', { html: rich('b'), anchor: [mid(a - b - c, b), 1.05, 0], cls: 'tint', color: ORANGE, hidden: ph >= 1 });
  stage.label('lc', { html: rich('c'), anchor: [mid(a - c, c), 1.05, 0], cls: 'tint', color: GREEN, hidden: ph >= 2 });
}

function subLabels(ctx) {
  const { stage } = ctx;
  const { a, b, c } = ctx.values;
  const ph = ctx.local.phase;
  const text = rich(ph === 0 ? 'a − b − c' : ph === 1 ? `a − b = ${a} − ${b} = ${a - b}` : `a − b − c = ${a} − ${b} − ${c} = ${a - b - c}`);
  stage.label('eq', { html: text, anchor: [0, 1.95, -0.5], cls: 'big tint', color: BLUE });
  stage.setLabel('eq', text);
  stage.label('eq2', { html: rich(`a − (b + c) = ${a} − (${b} + ${c}) = ${a - b - c}`), anchor: [0, 1.4, -0.5], cls: 'big tint', color: GREEN, hidden: ph < 2 });
}

async function subGo(ctx) {
  const { stage } = ctx;
  if (ctx.local.phase >= 2) {
    ctx.local.phase = 0;
    subSync(ctx, false);
    ctx.setButton('go', { label: '先拿走 b ▶' });
    return;
  }
  const run = ctx.seq();
  ctx.setButton('go', { disabled: true });
  const g = stage.group(ctx.local.phase === 0 ? 'awayB' : 'awayC');
  g.children.forEach((m, i) => {
    stage.move(m, m.position.x + 1.2, 3.6 + (i % 3) * 0.35, -3.2, { dur: 0.7, delay: i * 0.06, ease: easeInOutCubic });
    stage.shrink(m, { dur: 0.4, delay: 0.35 + i * 0.06 });
  });
  await stage.wait(1.1);
  if (!run.ok()) return;
  ctx.local.phase += 1;
  subTags(ctx);
  subLabels(ctx);
  ctx.setButton('go', { disabled: false, label: ctx.local.phase === 1 ? '再拿走 c ▶' : '◀ 放回去' });
}

// ---------- 第 6 步：除法的性质（分两次分）----------
// 方块编号 j：先分给第 j % b 个大盘，每个大盘分到 m = ⌊j / b⌋ 个里的第 m 个；再分给这个大盘下面的第 m % c 个小盘
function divLayout(ctx) {
  const { a, b, c } = ctx.values;
  const bigGap = Math.max(2.2, c * DIV.pitch + 0.34);
  const bigX = (p) => (p - (b - 1) / 2) * bigGap;
  const smallX = (p, q) => bigX(p) + (q - (c - 1) / 2) * DIV.pitch;
  const src = offsetPos(wrapPos(a, 8, 0.3, { y: 0.12 }), [0, 0, DIV.src]);
  const onBig = [];
  const onSmall = [];
  for (let j = 0; j < a; j++) {
    const p = j % b;
    const m = Math.floor(j / b);
    onBig.push([bigX(p) + ((m % 4) - 1.5) * 0.3, 0.08 + 0.14 + Math.floor(m / 16) * 0.28, DIV.big + (Math.floor(m / 4) % 4 - 1.5) * 0.3]);
    const k = Math.floor(m / c);
    onSmall.push([smallX(p, m % c) + ((k % 2) - 0.5) * 0.3, 0.06 + 0.14 + Math.floor(k / 4) * 0.28, DIV.small + (Math.floor(k / 2) % 2 - 0.5) * 0.3]);
  }
  return { src, onBig, onSmall, bigX, smallX, each: a / (b * c) };
}

function divSync(ctx, instant, animate = false) {
  const { stage } = ctx;
  const { a, b, c } = ctx.values;
  const ph = ctx.local.phase;
  const L = divLayout(ctx);
  const big = stage.group('big');
  stage.ensureCount(big, b, () => stage.cyl(COLORS.white, 0.9, 0.08));
  stage.place(big, Array.from({ length: b }, (_, p) => [L.bigX(p), 0.04, DIV.big]), { instant: true });
  const small = stage.group('small');
  stage.ensureCount(small, b * c, () => stage.cyl(COLORS.mint, 0.34, 0.06));
  stage.place(small, Array.from({ length: b * c }, (_, i) => [L.smallX(Math.floor(i / c), i % c), 0.03, DIV.small]), { instant: true });
  const g = stage.group('cubes');
  stage.ensureCount(g, a, () => stage.cube(BLUE, 0.28));
  const target = [L.src, L.onBig, L.onSmall][ph];
  if (animate) {
    stage.place(g, [L.src, L.onBig][ph - 1], { instant: true });
    stage.place(g, target, { dur: 0.55, stagger: 0.03 });
  } else {
    stage.place(g, target, { instant: true });
  }
  stage.label('nb', { html: `大盘 ${b} 个`, anchor: [-(L.bigX(b - 1) + 0.9) - 0.8, 0.3, DIV.big], cls: 'small' });
  stage.label('ns', { html: `小盘 ${b * c} 个`, anchor: [L.smallX(b - 1, c - 1) + 0.34 + 0.7, 0.25, DIV.small], cls: 'small' });
  stage.label('count', { html: `${a} 个方块`, anchor: [1.85, 0.3, DIV.src], cls: 'small tint', color: BLUE, hidden: ph > 0 });
  const eq = rich(ph === 0 ? 'a ÷ b ÷ c' : ph === 1 ? `a ÷ b = ${a} ÷ ${b} = ${a / b}` : `a ÷ b ÷ c = ${a} ÷ ${b} ÷ ${c} = ${L.each}`);
  stage.label('eq', { html: eq, anchor: [0, 1.95, DIV.big], cls: 'big tint', color: BLUE });
  stage.setLabel('eq', eq);
  const eq2 = rich(`a ÷ (b × c) = ${a} ÷ ${b * c} = ${L.each}`);
  stage.label('eq2', { html: eq2, anchor: [0, 1.4, DIV.big], cls: 'big tint', color: GREEN, hidden: ph < 2 });
  if (ph >= 2) stage.setLabel('eq2', eq2);
}

async function divGo(ctx) {
  const { stage } = ctx;
  if (ctx.local.phase >= 2) {
    ctx.local.phase = 0;
    divSync(ctx, false);
    ctx.setButton('go', { label: '先分到大盘 ▶' });
    return;
  }
  const run = ctx.seq();
  ctx.local.phase += 1;
  divSync(ctx, false, true);
  ctx.setButton('go', { disabled: true });
  await stage.wait(1.3);
  if (!run.ok()) return;
  ctx.setButton('go', { disabled: false, label: ctx.local.phase === 1 ? '再分到小盘 ▶' : '◀ 收回来' });
}

// 除法要刚好分完：把 a 调成 b × c 的倍数里离原来最近的一个
function snapA(ctx) {
  const k = ctx.values.b * ctx.values.c;
  const a = ctx.values.a;
  let best = 12;
  for (let m = Math.ceil(12 / k); m * k <= 24; m++) {
    if (Math.abs(m * k - a) < Math.abs(best - a)) best = m * k;
  }
  ctx.setSlider('a', best);
}

// 第 6 步的总开关：看减法 / 看除法
function propScene(ctx, which, instant) {
  const { stage } = ctx;
  stage.reset();
  ctx.local.which = which;
  ctx.values.which = which;
  ctx.local.phase = 0;
  if (which === 'sub') {
    subSync(ctx, instant);
    ctx.setButton('go', { label: '先拿走 b ▶' });
    view(ctx, { pos: [0, 5.4, 9.2], target: [0, 0.6, 0] }, instant);
  } else {
    snapA(ctx);
    divSync(ctx, instant);
    ctx.setButton('go', { label: '先分到大盘 ▶' });
    view(ctx, { pos: [0, 7.0, 9.8], target: [0, 0.3, 0.8] }, instant);
  }
  ctx.setButton('sub', { primary: which === 'sub' });
  ctx.setButton('div', { primary: which === 'div' });
}

const slider = (id, value, max, name, min = 1) => ({ type: 'slider', id, label: id, name, min, max, value, color: id });
const button = (id, label, primary = true) => ({ type: 'button', id, label, primary });

export default {
  id: 'lesson5',
  num: 5,
  title: '永远成立的定律',
  subtitle: '用字母表示运算定律',
  color: GREEN,
  letters: 'abc',
  steps: [
    {
      title: '加法交换律',
      text: '交换两个加数的位置，结果不变：**a + b = b + a**，这叫加法交换律。用字母写出来，不管 a 和 b 是几都成立。',
      tip: '点“交换位置”，看两堆方块换边；再拖动 a 和 b 试试。',
      formula: (v) => [{ text: 'a + b = b + a' }, { small: true, text: `现在：${v.a} + ${v.b} = ${v.b} + ${v.a} = ${v.a + v.b}` }],
      controls: [slider('a', 3, 8, 'a 等于几'), slider('b', 5, 8, 'b 等于几'), button('swap', '交换位置 ▶')],
      enter(ctx, { instant }) {
        glyphAt(ctx, '+', 0, instant);
        ctx.local.swapped = false;
        ctx.setButton('swap', { label: '交换位置 ▶' });
        commAddSync(ctx, instant);
        view(ctx, { pos: [0, 5.0, 8.6], target: [0, 0.5, 0] }, instant);
      },
      change(ctx) {
        commAddSync(ctx, false);
      },
      click(ctx) {
        ctx.local.swapped = !ctx.local.swapped;
        commAddSync(ctx, false, true);
        ctx.stage.setLabel('sum', rich(ctx.local.swapped ? 'b + a' : 'a + b'));
      },
    },
    {
      title: '加法结合律',
      text: '三个数相加，先把前两个相加，或者先把后两个相加，结果不变：**(a + b) + c = a + (b + c)**，这叫加法结合律。',
      tip: '点“换一种分法”，看哪两堆先合在一起；点“换个数试试”随机换三个数。',
      formula: (v) => [{ text: '(a + b) + c = a + (b + c)' }, { small: true, text: `(${v.a} + ${v.b}) + ${v.c} = ${v.a + v.b + v.c}　${v.a} + (${v.b} + ${v.c}) = ${v.a + v.b + v.c}` }],
      controls: [
        slider('a', 3, 6, 'a 等于几'),
        slider('b', 4, 6, 'b 等于几'),
        slider('c', 2, 6, 'c 等于几'),
        button('group', '换一种分法 ▶'),
        button('rand', '换个数试试 🎲', false),
      ],
      enter(ctx, { instant }) {
        glyphAt(ctx, '+', 0.8, instant);
        ctx.local.mode = 1;
        assocAddSync(ctx, instant);
        view(ctx, { pos: [0, 4.7, 8.2], target: [0, 0.6, 0] }, instant);
      },
      change(ctx) {
        assocAddSync(ctx, false);
      },
      click(ctx, id) {
        if (id === 'rand') {
          for (const k of ['a', 'b', 'c']) ctx.setSlider(k, 1 + Math.floor(Math.random() * 6));
          assocAddSync(ctx, false);
        } else {
          ctx.local.mode = ctx.local.mode === 1 ? 2 : 1;
          assocAddSync(ctx, false, true);
          ctx.stage.setLabel('sum', rich(ctx.local.mode === 1 ? `(a + b) + c = ${sum(ctx.values)}` : `a + (b + c) = ${sum(ctx.values)}`));
        }
      },
    },
    {
      title: '乘法交换律',
      text: '交换两个乘数的位置，结果不变：**a × b = b × a**，这叫乘法交换律。方阵转一下，每行的个数和行数互换了，总数没变。',
      tip: '点“转一下”，看方阵怎么变。',
      formula: (v) => [{ text: 'a × b = b × a' }, { small: true, text: `ab = ba = ${v.a * v.b}` }],
      controls: [slider('a', 4, 6, '每行几个 a'), slider('b', 3, 6, '几行 b'), button('turn', '转一下 ▶')],
      enter(ctx, { instant }) {
        ctx.local.turned = false;
        ctx.setButton('turn', { label: '转一下 ▶' });
        commMulSync(ctx, instant);
        view(ctx, { pos: [0, 6.0, 7.2], target: [0, 0.2, 0] }, instant);
      },
      change(ctx) {
        commMulSync(ctx, false);
      },
      async click(ctx) {
        ctx.local.turned = !ctx.local.turned;
        ctx.setButton('turn', { disabled: true, label: ctx.local.turned ? '再转回来 ▶' : '转一下 ▶' });
        const run = ctx.seq();
        commMulSync(ctx, false);
        await run.wait(0.65);
        if (!run.ok()) return;
        ctx.setButton('turn', { disabled: false });
        mulLabels(ctx);
        ctx.stage.setLabel('prod', rich(ctx.local.turned ? 'ba' : 'ab'));
      },
    },
    {
      title: '乘法结合律',
      text: '三个数相乘，先把前两个相乘，或者先把后两个相乘，结果不变：**(a × b) × c = a × (b × c)**，这叫乘法结合律。数一数这块积木：一层一层数，或者一排一排数，总数一样。',
      tip: '点按钮，在“按层看”和“按排看”之间切换。',
      formula: (v) => [
        { text: '(a × b) × c = a × (b × c)' },
        { small: true, text: `(${v.a} × ${v.b}) × ${v.c} = ${v.a * v.b * v.c}　${v.a} × (${v.b} × ${v.c}) = ${v.a * v.b * v.c}` },
      ],
      controls: [slider('a', 3, 4, '每排几个 a'), slider('b', 2, 3, '每层几排 b'), slider('c', 2, 3, '几层 c'), button('mode', '按排看 ▶')],
      enter(ctx, { instant }) {
        ctx.local.mode = 'layer';
        ctx.setButton('mode', { label: '按排看 ▶' });
        assocMulSync(ctx, instant);
        view(ctx, { pos: [0, 6.2, 9.0], target: [0, 1.2, 0] }, instant);
      },
      change(ctx) {
        assocMulSync(ctx, false);
      },
      click(ctx) {
        ctx.local.mode = ctx.local.mode === 'layer' ? 'slice' : 'layer';
        ctx.setButton('mode', { label: ctx.local.mode === 'layer' ? '按排看 ▶' : '按层看 ▶' });
        assocMulSync(ctx, false);
      },
    },
    {
      title: '乘法分配律',
      text: '两个数的和乘一个数，等于把它们分别乘这个数再相加：**(a + b) × c = a × c + b × c**，这叫乘法分配律。把大长方形剪成两块，两块的面积加起来还是原来那么多。',
      tip: '点“剪开”，长方形变成蓝色和橙色两块。',
      formula: (v) => [{ text: '(a + b) × c = a × c + b × c' }, { small: true, text: `(${v.a} + ${v.b}) × ${v.c} = ${v.a * v.c} + ${v.b * v.c} = ${(v.a + v.b) * v.c}` }],
      controls: [slider('a', 3, 6, '蓝色几列 a'), slider('b', 2, 6, '橙色几列 b'), slider('c', 2, 4, '几行 c'), button('cut', '剪开 ▶')],
      enter(ctx, { instant }) {
        ctx.local.cut = false;
        ctx.setButton('cut', { label: '剪开 ▶' });
        distSync(ctx, instant);
        view(ctx, { pos: [0, 5.8, 9.0], target: [0, 0.4, 0] }, instant);
      },
      change(ctx) {
        distSync(ctx, false);
      },
      click(ctx) {
        ctx.local.cut = !ctx.local.cut;
        ctx.setButton('cut', { label: ctx.local.cut ? '◀ 拼回去' : '剪开 ▶' });
        distSync(ctx, false);
      },
    },
    {
      title: '减法和除法的性质',
      text: '连续减去两个数，等于一次减去它们的和；连续除以两个数，等于一次除以它们的积。这就是减法和除法的性质。',
      tip: '先点“看减法”或“看除法”，再点第三个按钮。',
      formula: (v) => [
        { text: 'a − b − c = a − (b + c)' },
        { text: 'a ÷ b ÷ c = a ÷ (b × c)' },
        {
          small: true,
          text: (v2) =>
            v2.which === 'div'
              ? `${v2.a} ÷ ${v2.b} ÷ ${v2.c} = ${v2.a / v2.b / v2.c}　${v2.a} ÷ (${v2.b} × ${v2.c}) = ${v2.a / (v2.b * v2.c)}`
              : `${v2.a} − ${v2.b} − ${v2.c} = ${v2.a - v2.b - v2.c}　${v2.a} − (${v2.b} + ${v2.c}) = ${v2.a - v2.b - v2.c}`,
        },
      ],
      controls: [
        slider('a', 12, 24, '一共几个 a', 12),
        slider('b', 2, 3, '拿走几个 b'),
        slider('c', 2, 3, '再拿走几个 c'),
        button('sub', '看减法'),
        button('div', '看除法', false),
        button('go', '先拿走 b ▶'),
      ],
      enter(ctx, { instant }) {
        propScene(ctx, 'sub', instant);
      },
      change(ctx) {
        // 动了滑块就回到开头重新演示
        ctx.local.phase = 0;
        if (ctx.local.which === 'sub') {
          subSync(ctx, false);
          ctx.setButton('go', { label: '先拿走 b ▶' });
        } else {
          snapA(ctx);
          divSync(ctx, false);
          ctx.setButton('go', { label: '先分到大盘 ▶' });
        }
      },
      async click(ctx, id) {
        if (id === 'sub' || id === 'div') propScene(ctx, id, false);
        else if (ctx.local.which === 'sub') await subGo(ctx);
        else await divGo(ctx);
      },
    },
    {
      title: '0 和 1 的秘密',
      text: '0 和 1 很特别：a 加 0 还是 a，a 减 a 等于 0，a 乘 0 等于 0，a 除以 1 还是 a。用字母写一遍，一眼就记住。',
      tip: '读一读右边的四个式子。',
      formula: () => [{ small: true, text: 'a + 0 = a　　a − a = 0' }, { small: true, text: 'a × 0 = 0　　a ÷ 1 = a' }],
      controls: [],
      enter(ctx, { instant }) {
        const rows = ['a + 0', 'a × 0', 'a − a', 'a ÷ 1'];
        const ans = ['= a', '= 0', '= 0', '= a'];
        rows.forEach((t, i) => {
          const x = i % 2 === 0 ? -2.5 : 1.6;
          const z = i < 2 ? -1.3 : 1.0;
          glyphRow(ctx, 'r' + i, t, { y: 0.4, z, x, size: 0.75, gap: 0.9, instant });
          tag(ctx, 'k' + i, ans[i], [x + 1.75, 0.5, z], { cls: 'big tint', color: GREEN });
        });
        view(ctx, { pos: [0, 5.8, 9.4], target: [0, 0.3, 0] }, instant);
      },
    },
  ],

  questions: [
    {
      op: '+',
      type: 'choice',
      text: '在括号里填上合适的字母：a + b =（ ）+ a',
      options: ['b', 'a', 'a + b', 'ab'],
      answer: 0,
      hint: '加法交换律：交换两个加数的位置，结果不变。',
      explain: 'a + b = b + a，这是加法交换律。',
      scene(c) {
        glyphAt(c, '+', 0, true);
        cubes(c, 'pa', 3, BLUE, pileAt(3, -2.4), true);
        cubes(c, 'pb', 2, ORANGE, pileAt(2, 2.4), true);
        tag(c, 'la', 'a', [-2.4, 1.0, 0], { cls: 'tint', color: BLUE });
        tag(c, 'lb', 'b', [2.4, 1.0, 0], { cls: 'tint', color: ORANGE });
        tag(c, 'ans', '?', [0, 2.0, -0.6], { cls: 'big' });
        view(c, { pos: [0, 5.0, 8.6], target: [0, 0.5, 0] }, true);
      },
      reveal(c) {
        c.reveal('ans', 'b + a');
        swapSides(c, 'pa', 3, BLUE, pileAt(3, 2.4), -2.3);
        swapSides(c, 'pb', 2, ORANGE, pileAt(2, -2.4), 2.3);
        c.stage.label('la', { anchor: [2.4, 1.0, 0] });
        c.stage.label('lb', { anchor: [-2.4, 1.0, 0] });
      },
    },
    {
      op: '+',
      type: 'input',
      text: '当 a = 2，b = 3 时，分别算一算 a + b 和 b + a。',
      inputs: [
        { label: 'a + b =', answer: 5 },
        { label: 'b + a =', answer: 5 },
      ],
      hint: '2 + 3 和 3 + 2，交换位置结果一样。',
      explain: 'a + b = 2 + 3 = 5，b + a = 3 + 2 = 5。两边相等，这就是加法交换律。',
      scene(c) {
        glyphAt(c, '+', 0, true);
        cubes(c, 'pa', 2, BLUE, pileAt(2, -1.6), true);
        cubes(c, 'pb', 3, ORANGE, pileAt(3, 1.6), true);
        tag(c, 'la', 'a = 2', [-1.6, 1.0, 0], { cls: 'tint', color: BLUE });
        tag(c, 'lb', 'b = 3', [1.6, 1.0, 0], { cls: 'tint', color: ORANGE });
        tag(c, 'ans', '?', [0, 2.0, -0.6], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', '都是 5', { color: GREEN });
      },
    },
    {
      op: '×',
      type: 'choice',
      text: '(a × b) × c = a ×（ ）',
      options: ['b × c', 'b + c', 'c ÷ b', 'b − c'],
      answer: 0,
      hint: '乘法结合律：先把后两个数相乘，结果不变。',
      explain: '(a × b) × c = a × (b × c)，这是乘法结合律。',
      scene(c) {
        c.values.a = 3;
        c.values.b = 2;
        c.values.c = 2;
        c.local.mode = 'layer';
        assocMulSync(c, true);
        view(c, { pos: [0, 6.2, 9.0], target: [0, 1.2, 0] }, true);
      },
      reveal(c) {
        // 换成"按排看"：每一排就是 b × c 个
        c.local.mode = 'slice';
        assocMulSync(c, false);
        c.stage.setLabel('top', rich('a × (b × c)'));
      },
    },
    {
      op: '×',
      type: 'choice',
      text: '(a + b) × c = a × c +（ ）',
      options: ['a × c', 'b × c', 'a + b', 'b + c'],
      answer: 1,
      hint: '乘法分配律：括号里的每一项都要分别乘 c。',
      explain: '(a + b) × c = a × c + b × c，这是乘法分配律。',
      scene(c) {
        c.values.a = 3;
        c.values.b = 2;
        c.values.c = 2;
        c.local.cut = false;
        distSync(c, true);
        view(c, { pos: [0, 5.8, 9.0], target: [0, 0.4, 0] }, true);
      },
      reveal(c) {
        // 剪开：橙色那一块就是 b × c
        c.local.cut = true;
        distSync(c, false);
      },
    },
    {
      op: '−',
      type: 'judge',
      text: 'a − b − c = a − (b − c)',
      answer: false,
      hint: '连续减去两个数，等于一次减去这两个数的和。拿 10 − 2 − 3 试一试。',
      explain: '不对，应该是 a − b − c = a − (b + c)。例如 10 − 2 − 3 = 5，10 − (2 + 3) = 5。',
      scene(c) {
        glyphRow(c, 'expr', 'a − b − c', { gap: 1.12 });
        tag(c, 'ans', '?', [0, 1.9, 0], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', '= a − (b + c)', { color: BLUE });
      },
    },
    {
      op: '÷',
      type: 'judge',
      text: 'a ÷ b ÷ c = a ÷ (b × c)',
      answer: true,
      hint: '连续除以两个数，等于一次除以这两个数的积。拿 12 ÷ 2 ÷ 3 试一试。',
      explain: '对的！例如 12 ÷ 2 ÷ 3 = 2，12 ÷ (2 × 3) = 2。',
      scene(c) {
        glyphRow(c, 'expr', 'a ÷ b ÷ c', { gap: 1.12 });
        tag(c, 'ans', '?', [0, 1.9, 0], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', '= a ÷ (b × c)', { color: BLUE });
      },
    },
    {
      op: '×',
      type: 'input',
      text: '用乘法分配律算一算：25 × (4 + 8) = 25 × 4 + 25 × 8 = ？',
      inputs: [{ label: '结果 =', answer: 300 }],
      hint: '25 × 4 = 100，25 × 8 = 200，再相加。',
      explain: '25 × 4 + 25 × 8 = 100 + 200 = 300。',
      scene(c) {
        glyphRow(c, 'expr', '25 × (4 + 8)', { gap: 0.9, size: 0.8 });
        tag(c, 'ans', '?', [0, 1.9, 0], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', '= 300', { color: GREEN });
      },
    },
    {
      op: 'mix',
      type: 'choice',
      text: '下面哪一个式子是对的？',
      options: ['a + 0 = a', 'a × 1 = 1', 'a − a = a', 'a ÷ 1 = 1'],
      answer: 0,
      hint: '任何数加 0 还是它自己。再想想 a × 1、a − a、a ÷ 1 各等于几？',
      explain: 'a + 0 = a 是对的。另外三个应该是：a × 1 = a，a − a = 0，a ÷ 1 = a。',
      scene(c) {
        glyphRow(c, 'expr', 'a + 0');
        tag(c, 'ans', '?', [0, 1.9, 0], { cls: 'big' });
      },
      reveal(c) {
        c.reveal('ans', '= a', { color: GREEN });
      },
    },
  ],
};
