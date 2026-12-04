// 各课和题库共用的小场景：方块堆、标签、年龄塔、小人、拿走、平均分、方阵。
import { COLORS } from '../theme.js';
import { gridPos, offsetPos, stackPos, wrapPos } from '../util.js';
import { rich } from '../ui.js';

export const GAP = 0.56; // 方块（边长 0.5）之间的间距

// 一堆方块：一行最多 perRow 个，多了往前排。返回道具组
export function pile(ctx, id, n, color, opt = {}) {
  const { perRow = 8, x = 0, z = 0, gap = GAP, size = 0.5, instant = false, make = null, y = null } = opt;
  const stage = ctx.stage;
  const g = stage.group(id);
  stage.ensureCount(g, n, make || (() => stage.cube(color, size)));
  stage.place(g, offsetPos(wrapPos(n, perRow, gap, { y: y ?? size / 2 }), [x, 0, z]), { instant });
  return g;
}

// 标签：pos 是 [x, y, z]
export function tag(ctx, id, text, pos, opt = {}) {
  return ctx.stage.label(id, { html: rich(text), anchor: pos, ...opt });
}

// 相机：instant 时直接切过去，否则平滑转过去
export function view(ctx, { pos, target }, instant = false) {
  if (instant) ctx.stage.setCamera({ pos, target });
  else ctx.stage.cameraTo({ pos, target });
}

// 两色相接的一堆：前 n 个用 color，后面紧接着 extra 个用 color2（"比 n 多 extra"）
export function pilePlus(ctx, id, n, extra, color, color2, opt = {}) {
  const { perRow = 8, x = 0, z = 0, gap = GAP, size = 0.5, instant = false } = opt;
  const stage = ctx.stage;
  const pos = wrapPos(n + extra, perRow, gap, { y: size / 2 });
  const g1 = stage.group(id);
  stage.ensureCount(g1, n, () => stage.cube(color, size));
  stage.place(g1, offsetPos(pos.slice(0, n), [x, 0, z]), { instant });
  let g2 = null;
  if (extra > 0) {
    g2 = stage.group(id + 'b');
    stage.ensureCount(g2, extra, () => stage.cube(color2, size));
    stage.place(g2, offsetPos(pos.slice(n), [x, 0, z]), { instant });
  }
  return { g1, g2 };
}

// 从一排里拿走：留下 keep 个（color），拿走 take 个（灰色，摆在末尾）。返回 { keepG, awayG }
export function takeaway(ctx, { keep, take, color, x = 0, z = 0, gap = GAP, perRow = 12, instant = false, id = 'cubes' }) {
  const stage = ctx.stage;
  const pos = wrapPos(keep + take, perRow, gap, { y: 0.25 });
  const keepG = stage.group(id);
  stage.ensureCount(keepG, keep, () => stage.cube(color));
  stage.place(keepG, offsetPos(pos.slice(0, keep), [x, 0, z]), { instant });
  const awayG = stage.group(id + 'away');
  stage.ensureCount(awayG, take, () => stage.cube(COLORS.gray));
  stage.place(awayG, offsetPos(pos.slice(keep), [x, 0, z]), { instant });
  return { keepG, awayG };
}

// 年龄塔：几段薄板竖着叠起来，parts[i] = { id, n, color }。返回塔顶高度
export function tower(ctx, { x = 0, z = 0, parts, instant = false, pitch = 0.12 }) {
  const stage = ctx.stage;
  let y0 = 0;
  for (const part of parts) {
    const g = stage.group(part.id);
    stage.ensureCount(g, part.n, () => stage.slab(part.color));
    stage.place(g, stackPos(part.n, pitch, { x, z, y0 }), { instant });
    y0 += part.n * pitch;
  }
  return y0;
}

// 小人：身体 + 脑袋 + 一顶头发
export function person(ctx, id, { x = 0, z = 0, h = 1.3, color = COLORS.blue, hair = COLORS.dark }) {
  const stage = ctx.stage;
  const g = stage.group(id);
  const hd = h * 0.28;
  const bh = h - hd;
  const body = stage.box(color, hd * 1.5, bh, hd);
  body.position.set(x, bh / 2, z);
  const head = stage.ball(COLORS.skin, hd);
  head.position.set(x, bh + hd / 2, z);
  const cap = stage.ball(hair, hd);
  cap.userData.base.set(hd * 1.04, hd * 0.6, hd * 1.04);
  cap.scale.copy(cap.userData.base);
  cap.position.set(x, bh + hd * 0.66, z);
  g.add(body, head, cap);
  return g;
}

// 方阵：rows 行 cols 列的方块（tile = true 时用平铺的地砖）
export function gridScene(ctx, id, rows, cols, color, opt = {}) {
  const { gap = GAP, x = 0, z = 0, instant = false, size = 0.5, tile = false } = opt;
  const stage = ctx.stage;
  const g = stage.group(id);
  stage.ensureCount(g, rows * cols, () => (tile ? stage.tile(color) : stage.cube(color, size)));
  if (tile) {
    // 地砖的大小跟着间距走（间距 1 时就是原来的大小）
    const k = gap / 1;
    for (const m of g.children) {
      m.userData.base.set(k, 1, k);
      m.scale.copy(m.userData.base);
    }
  }
  stage.place(g, offsetPos(gridPos(rows, cols, gap, gap, { y: tile ? 0.05 : size / 2 }), [x, 0, z]), { instant });
  return g;
}

// 平均分：total 个小方块轮流放到 plates 个盘子上。
// mode：source = 还都堆在前面那一堆；animate = 从前面飞到盘子上；done = 已经摆在盘子上
// 返回 { cubes, targets }：targets 是每个方块在盘子上的位置
export function share(ctx, { total, plates, color, mode = 'done', make = null, plateColor = COLORS.white, plateR = 0.85, spacing = 2.0, z = -0.4, rest = 0 }) {
  const stage = ctx.stage;
  const platesG = stage.group('plates');
  stage.ensureCount(platesG, plates, () => stage.cyl(plateColor, plateR, 0.08));
  const pp = Array.from({ length: plates }, (_, i) => [(i - (plates - 1) / 2) * spacing, 0.04, z]);
  stage.place(platesG, pp, { instant: true });

  const size = 0.34;
  const per = 4;
  const cubes = stage.group('cubes');
  stage.ensureCount(cubes, total + rest, make || (() => stage.cube(color, 0.3)));
  const source = offsetPos(wrapPos(total + rest, 8, size, { y: 0.15 }), [0, 0, z + 3.6]);
  const targets = [];
  for (let j = 0; j < total; j++) {
    const p = j % plates;
    const m = Math.floor(j / plates);
    const col = m % per;
    const row = Math.floor(m / per) % per;
    const layer = Math.floor(m / (per * per));
    targets.push([pp[p][0] + (col - (per - 1) / 2) * size, 0.08 + 0.15 + layer * 0.3, z + (row - (per - 1) / 2) * size]);
  }
  for (let j = 0; j < rest; j++) targets.push(source[total + j]);
  if (mode === 'done') {
    stage.place(cubes, targets, { instant: true });
  } else {
    stage.place(cubes, source, { instant: true });
    if (mode === 'animate') stage.place(cubes, targets, { dur: 0.5, stagger: 0.025 });
  }
  return { cubes, targets, platePos: pp, source };
}

// 字母 / 符号方块排成一行（"b × 1" 这样的算式摆出来）
export function glyphRow(ctx, id, text, { y = 0.7, z = 0, size = 1.0, gap = 1.25, x = 0, instant = false } = {}) {
  const stage = ctx.stage;
  const g = stage.group(id);
  const chars = [...text.replace(/ /g, '')];
  stage.ensureCount(g, chars.length, (i) => {
    const ch = chars[i];
    return /[a-zA-Z]/.test(ch) ? stage.glyph(ch, size) : stage.glyph(ch, size, COLORS.dark);
  });
  const pos = chars.map((_, i) => [x + (i - (chars.length - 1) / 2) * gap, y, z]);
  stage.place(g, pos, { instant });
  return g;
}
