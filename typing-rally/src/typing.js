// 打字判定：纯逻辑，不碰 three.js，也不碰 DOM。
// 一道闸里有一到三块路牌。还没锁定时，第一次按键匹配到哪块路牌的首字母就锁定它；
// 锁定之后不匹配的键算打错，不会跳到别的路牌。打错不退格：错的字母不会被输入，已打对的部分保留。

function fresh() {
  return {
    gates: [],
    gi: 0, // 当前是第几道闸
    locked: null, // 锁定的路牌
    correct: 0,
    wrong: 0,
    combo: 0,
    maxCombo: 0,
    keyErrors: {}, // 每个键打错了几次
    goldenOk: 0, // 金色路牌一次没打错就完成的
    goldenLost: 0, // 中途打错、变回普通路牌的
  };
}

export function createTyping() {
  const S = fresh();

  // 装入一局的闸门（trackgen.buildLevel 的输出）
  function load(gates) {
    Object.assign(S, fresh());
    S.gates = gates.map((g) => ({
      at: g.at,
      signs: g.signs.map((s) => ({ ...s, pos: 0, errors: 0, done: false, goldenLost: false })),
    }));
  }

  const gate = () => S.gates[S.gi] || null;

  function miss(ch, sign) {
    S.wrong += 1;
    S.combo = 0;
    S.keyErrors[ch] = (S.keyErrors[ch] || 0) + 1;
    if (sign) {
      sign.errors += 1;
      if (sign.golden && !sign.goldenLost) {
        sign.goldenLost = true;
        S.goldenLost += 1;
      }
    }
  }

  // 一个按键。返回 { type: 'hit' | 'signDone' | 'gateDone' | 'miss' | 'ignored', ch, sign }
  function key(ch) {
    if (typeof ch !== 'string' || !/^[a-z]$/.test(ch)) return { type: 'ignored', ch };
    const g = gate();
    if (!g) return { type: 'ignored', ch };
    let target = S.locked;
    if (!target) {
      const cands = g.signs.filter((s) => !s.done && s.text[0] === ch);
      if (!cands.length) {
        // 没锁定时打错：算在第一块没打完的路牌头上，"只练打错的"才找得到它
        miss(ch, g.signs.find((s) => !s.done) || null);
        return { type: 'miss', ch, sign: null };
      }
      target = cands[0];
      S.locked = target;
    }
    if (target.text[target.pos] !== ch) {
      miss(ch, target);
      return { type: 'miss', ch, sign: target };
    }
    target.pos += 1;
    S.correct += 1;
    S.combo += 1;
    if (S.combo > S.maxCombo) S.maxCombo = S.combo;
    if (target.pos < target.text.length) return { type: 'hit', ch, sign: target };
    // 这块路牌打完了
    target.done = true;
    S.locked = null;
    if (target.golden && !target.goldenLost) S.goldenOk += 1;
    if (g.signs.every((s) => s.done)) {
      S.gi += 1;
      return { type: 'gateDone', ch, sign: target };
    }
    return { type: 'signDone', ch, sign: target };
  }

  // 现在按哪些键算对：锁定了就是它的下一个字母，没锁定是各块路牌的首字母（屏幕键盘高亮、机器人都用它）
  function expected() {
    const g = gate();
    if (!g) return [];
    if (S.locked) return [S.locked.text[S.locked.pos]];
    const out = [];
    for (const s of g.signs) if (!s.done && !out.includes(s.text[0])) out.push(s.text[0]);
    return out;
  }

  const signSnap = (s) => ({
    text: s.text, pos: s.pos, done: s.done, errors: s.errors, golden: s.golden, goldenLost: s.goldenLost,
    kind: s.kind, label: s.label,
  });

  function snapshot() {
    const g = gate();
    const total = S.correct + S.wrong;
    return {
      gateIndex: S.gi,
      gateCount: S.gates.length,
      finished: S.gi >= S.gates.length,
      gate: g ? { at: g.at, signs: g.signs.map(signSnap) } : null,
      locked: S.locked ? signSnap(S.locked) : null,
      correct: S.correct,
      wrong: S.wrong,
      combo: S.combo,
      maxCombo: S.maxCombo,
      keyErrors: { ...S.keyErrors },
      goldenOk: S.goldenOk,
      goldenLost: S.goldenLost,
      accuracy: total ? S.correct / total : 1,
      expected: expected(),
    };
  }

  // 出过错的词（"只练打错的"用）
  function mistakes() {
    const out = [];
    for (const g of S.gates) for (const s of g.signs) if (s.errors > 0) out.push(s.item);
    return out;
  }

  return { load, key, expected, gate, mistakes, snapshot, state: S };
}
