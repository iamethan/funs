// 纯逻辑打字状态机：支持逐键推进、l/i 防混淆专判、盲打智能提示、错题收集
import { CONFIG } from '../config.js';

export class TypingSession {
  constructor(items, options = {}) {
    this.items = items.slice();
    this.endless = !!options.endless;
    this.onNeedMoreItems = options.onNeedMoreItems || null;
    this.itemIndex = 0;
    this.charIndex = 0;

    this.correctKeys = 0;
    this.wrongKeys = 0;
    this.streak = 0;
    this.maxStreak = 0;
    this.completedWords = 0;
    this.totalExpectedKeys = items.reduce((sum, it) => sum + it.target.length, 0);

    // 盲打提示状态
    this.hintRevealed = false;
    this.wrongOnCurrentChar = 0;
    this.idleSeconds = 0;

    // 错键与错词统计
    this.mistakeKeys = {};      // { key: count }
    this.mistakeItems = [];     // 去重列表
    this._mistakeItemKeys = new Set();
    this.currentItemHadError = false;

    // 最近一次易混字母纠错信息
    this.confusionHint = null;  // { type, expected, typed, message, timer }
  }

  get currentItem() {
    return this.items[this.itemIndex] || null;
  }

  get expectedChar() {
    const it = this.currentItem;
    if (!it) return null;
    return it.target[this.charIndex] || null;
  }

  get isComplete() {
    return !this.endless && this.itemIndex >= this.items.length;
  }

  get accuracy() {
    const total = this.correctKeys + this.wrongKeys;
    return total === 0 ? 1 : this.correctKeys / total;
  }

  get keyProgress() {
    if (this.totalExpectedKeys <= 0) return 0;
    return Math.min(1, this.correctKeys / this.totalExpectedKeys);
  }

  // 获取当前汉字音节高亮信息（中文模式用）
  getCurrentSyllableState() {
    const it = this.currentItem;
    if (!it || !it.syllables) return null;
    let offset = 0;
    return it.syllables.map((syl) => {
      const start = offset;
      const end = offset + syl.plain.length;
      offset = end;
      let status = 'pending';
      let localDone = 0;
      if (this.charIndex >= end) {
        status = 'done';
        localDone = syl.plain.length;
      } else if (this.charIndex >= start) {
        status = 'active';
        localDone = this.charIndex - start;
      }
      return {
        ...syl,
        start,
        end,
        status,
        localDone,
      };
    });
  }

  revealHint() {
    const it = this.currentItem;
    if (!it) return false;
    if (it.hintMode === 'full' || this.hintRevealed) return false;
    this.hintRevealed = true;
    return true;
  }

  tick(dt) {
    if (this.confusionHint) {
      this.confusionHint.timer -= dt;
      if (this.confusionHint.timer <= 0) this.confusionHint = null;
    }
    const it = this.currentItem;
    if (it && it.hintMode !== 'full' && !this.hintRevealed) {
      this.idleSeconds += dt;
      if (this.idleSeconds >= CONFIG.blindHintIdleSeconds) {
        this.hintRevealed = true;
        return { autoHintRevealed: true };
      }
    }
    return { autoHintRevealed: false };
  }

  handleKey(rawChar) {
    if (this.isComplete) return { ignored: true };
    const ch = String(rawChar || '').toLowerCase();
    if (!/^[a-z]$/.test(ch)) return { ignored: true };

    const it = this.currentItem;
    if (!it) return { ignored: true };
    const expected = it.target[this.charIndex];

    this.idleSeconds = 0;

    if (ch === expected) {
      this.correctKeys++;
      this.streak++;
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;
      this.charIndex++;
      this.wrongOnCurrentChar = 0;
      this.confusionHint = null;

      let wordCompleted = false;
      let completedItem = null;
      let allCompleted = false;

      if (this.charIndex >= it.target.length) {
        wordCompleted = true;
        completedItem = it;
        this.completedWords++;
        this.itemIndex++;
        this.charIndex = 0;
        this.hintRevealed = false;
        this.currentItemHadError = false;

        if (this.endless && this.itemIndex >= this.items.length - 2 && this.onNeedMoreItems) {
          const more = this.onNeedMoreItems();
          if (more && more.length) {
            this.items.push(...more);
            this.totalExpectedKeys += more.reduce((s, x) => s + x.target.length, 0);
          }
        }
        if (!this.endless && this.itemIndex >= this.items.length) {
          allCompleted = true;
        }
      }

      return {
        correct: true,
        key: ch,
        expected,
        streak: this.streak,
        wordCompleted,
        completedItem,
        allCompleted,
        nextItem: this.currentItem,
      };
    }

    // 打错了
    this.wrongKeys++;
    this.streak = 0;
    this.wrongOnCurrentChar++;
    this.mistakeKeys[expected] = (this.mistakeKeys[expected] || 0) + 1;

    if (!this.currentItemHadError) {
      this.currentItemHadError = true;
      const dedupeKey = `${it.kind}:${it.hanzi || it.target}`;
      if (!this._mistakeItemKeys.has(dedupeKey)) {
        this._mistakeItemKeys.add(dedupeKey);
        this.mistakeItems.push({
          kind: it.kind,
          target: it.target,
          meaning: it.meaning || '',
          hanzi: it.hanzi || '',
          rawPinyin: it.syllables ? it.syllables.map((s) => s.raw).join(' ') : '',
        });
      }
    }

    // 盲打模式下连错达到阈值自动温和浮现拼音提示
    let autoHintRevealed = false;
    if (it.hintMode !== 'full' && !this.hintRevealed && this.wrongOnCurrentChar >= CONFIG.blindHintWrongThreshold) {
      this.hintRevealed = true;
      autoHintRevealed = true;
    }

    // 专项检测 l / i 混淆及其他初学者易混键
    let confusion = null;
    if (expected === 'l' && ch === 'i') {
      confusion = {
        type: 'l_not_i',
        expected: 'l',
        typed: 'i',
        message: '🔍 注意区分！带小弯钩的是小写 l，请按右手无名指 [L] 键，不是 [I] 键哦！',
        timer: 3.4,
      };
    } else if (expected === 'i' && ch === 'l') {
      confusion = {
        type: 'i_not_l',
        expected: 'i',
        typed: 'l',
        message: '🔍 注意区分！头顶有圆点的是小写 i，请按右手中指 [I] 键，不是 [L] 键哦！',
        timer: 3.4,
      };
    } else if ((expected === 'b' && ch === 'd') || (expected === 'd' && ch === 'b')) {
      confusion = {
        type: 'bd',
        expected,
        typed: ch,
        message: `小提醒：要按 [${expected.toUpperCase()}] 键，不是 [${ch.toUpperCase()}] 键哦！`,
        timer: 2.2,
      };
    } else if ((expected === 'p' && ch === 'q') || (expected === 'q' && ch === 'p')) {
      confusion = {
        type: 'pq',
        expected,
        typed: ch,
        message: `小提醒：要按 [${expected.toUpperCase()}] 键，不是 [${ch.toUpperCase()}] 键哦！`,
        timer: 2.2,
      };
    }
    if (confusion) this.confusionHint = confusion;

    return {
      correct: false,
      key: ch,
      expected,
      confusion,
      autoHintRevealed,
    };
  }
}
