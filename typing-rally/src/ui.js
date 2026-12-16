// 界面零件：DOM 小工具、星星、金币。
import { stripTone } from './pinyin.js';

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

export const starsHtml = (n, total = 3, cls = 'stars') =>
  `<span class="${cls}">${'★'.repeat(n)}<span class="off">${'★'.repeat(Math.max(0, total - n))}</span></span>`;

export const coinEl = (n, cls = 'coins') => h('span', { class: cls }, h('i', { class: 'coin' }), h('b', null, String(n)));

// 秒数 → 1 分 23 秒
export function fmtTime(sec) {
  const s = Math.max(0, Math.round(sec));
  return s >= 60 ? `${Math.floor(s / 60)} 分 ${s % 60} 秒` : `${s} 秒`;
}

export function fmtPct(v) {
  return `${Math.round(v * 100)}%`;
}

// 路牌上要敲的字母：打对的、下一个、还没打的
export function keySpans(text, pos) {
  return [...text].map((ch, i) => h('span', { class: 'k' + (i < pos ? ' done' : i === pos ? ' next' : '') }, ch));
}

// 汉字 + 头顶的带调拼音；每个字的拼音打完了这个字就变绿
export function hanziSpans(label, pos) {
  let idx = 0;
  return label.py.map((p, i) => {
    const len = stripTone(p).length;
    const done = pos >= idx + len;
    const active = !done && pos >= idx;
    idx += len;
    return h('span', { class: 'syl' + (done ? ' done' : active ? ' active' : '') }, h('i', null, p), h('b', null, [...label.hanzi][i]));
  });
}

export const RIVAL_EMOJI = { mail: '🚚', racer: '🏎️', police: '🚓', rally: '🚙' };
