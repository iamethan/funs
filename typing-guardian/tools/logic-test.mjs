#!/usr/bin/env node
// 用 Node 直接跑纯逻辑自测（不用起浏览器）：node --experimental-default-type=module tools/logic-test.mjs
// 存档测试需要一个 localStorage，这里给一个内存版。
import { runLogicTests } from '../src/logic-tests.js';
import { createStore } from '../src/store.js';

const mem = new Map();
globalThis.localStorage = {
  getItem: (k) => (mem.has(k) ? mem.get(k) : null),
  setItem: (k, v) => { mem.set(k, String(v)); },
  removeItem: (k) => { mem.delete(k); },
  clear: () => mem.clear(),
};

const results = runLogicTests(() => { mem.clear(); return createStore(); });
let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? '✓' : '✗'} ${r.name}${r.detail ? `\n    ${r.detail}` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} 通过`);
process.exit(failed ? 1 : 0);
