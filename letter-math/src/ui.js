// 界面零件：DOM 小工具、字母配色的文字、滑块、星星、运算徽章。

export function h(tag, attrs, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style') el.style.cssText = v;
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : String(c));
  }
  return el;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// 讲解和公式里的字母按配色显示（a 蓝、b 橙……），**xx** 表示加粗。
// 先转义，再把单独的字母包上颜色（转义出来的 &quot; 这类实体要跳过），最后才加粗——免得把 <b> 标签里的 b 也当成字母
export function rich(str) {
  return esc(str)
    .replace(/&[a-z]+;|&#\d+;|[A-Za-z]²?/g, (m) => (m[0] === '&' ? m : `<i class="v" data-v="${m[0]}">${m}</i>`))
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}

export const starsHtml = (n, total = 3, cls = 'stars') =>
  `<span class="${cls}">${'★'.repeat(n)}<span class="off">${'★'.repeat(Math.max(0, total - n))}</span></span>`;

export const OPS = {
  '+': { sym: '＋', name: '加法', color: '#e11d48' },
  '−': { sym: '−', name: '减法', color: '#2f7de1' },
  '×': { sym: '×', name: '乘法', color: '#2fae63' },
  '÷': { sym: '÷', name: '除法', color: '#f08a24' },
  mix: { sym: '★', name: '综合', color: '#8b5cf6' },
};
export const opBadge = (op) => {
  const o = OPS[op] || OPS.mix;
  return `<span class="op-badge" style="--c:${o.color}">${o.sym} ${o.name}</span>`;
};

// 滑块：左边色块写字母，右边显示当前值。c 是课程里的控件定义
export function slider(c, color, onInput) {
  const input = h('input', { type: 'range', id: `ctl-${c.id}`, min: c.min, max: c.max, step: c.step || 1, value: c.value, 'aria-label': c.name || c.label });
  const val = h('span', { class: 'ctl-val' });
  const el = h('label', { class: 'ctl', style: `--c:${color}` }, h('span', { class: 'ctl-name' + (c.plain ? ' plain' : ''), html: c.label }), input, val);
  const paint = (v) => {
    const lo = parseFloat(input.min);
    const hi = parseFloat(input.max);
    input.value = v;
    input.style.setProperty('--p', `${((v - lo) / (hi - lo || 1)) * 100}%`);
    val.innerHTML = `${v}${c.unit ? `<span class="unit">${c.unit}</span>` : ''}`;
  };
  paint(c.value);
  input.addEventListener('input', () => {
    const v = parseFloat(input.value);
    paint(v);
    onInput(v);
  });
  return { el, input, paint };
}
