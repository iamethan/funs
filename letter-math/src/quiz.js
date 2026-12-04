// 答题流程：出题 → 判对错（错了给提示、可以再答）→ 下一题 → 结束时给星星。
// 第一次就全对 3 颗星；总共错 1–2 次 2 颗星；完成了就有 1 颗星。
export function createQuiz(questions, hooks = {}) {
  const q = {
    index: 0, // 当前第几题（从 0 数）
    tries: 0, // 当前题试了几次
    wrong: 0, // 整套题一共错了几次
    firstTry: 0, // 一次就答对的题数
    correct: false, // 当前题已经答对
    done: false,
    stars: 0,
  };

  const stars = () => (q.wrong === 0 ? 3 : q.wrong <= 2 ? 2 : 1);

  function start(at = 0) {
    q.index = Math.max(0, Math.min(at, questions.length - 1));
    q.tries = 0;
    q.wrong = 0;
    q.firstTry = 0;
    q.correct = false;
    q.done = false;
    q.stars = 0;
    hooks.question?.(q.index, questions[q.index]);
  }

  // 返回这次是否答对
  function answer(ok) {
    if (q.done || q.correct) return q.correct;
    q.tries += 1;
    if (!ok) {
      q.wrong += 1;
      hooks.wrong?.(q.index, questions[q.index]);
      return false;
    }
    q.correct = true;
    if (q.tries === 1) q.firstTry += 1;
    hooks.correct?.(q.index, questions[q.index]);
    return true;
  }

  // 答对之后才能进下一题；最后一题之后结束。返回是否已经结束
  function next() {
    if (q.done || !q.correct) return false;
    if (q.index >= questions.length - 1) {
      q.done = true;
      q.stars = stars();
      hooks.finish?.(q.stars);
      return true;
    }
    q.index += 1;
    q.tries = 0;
    q.correct = false;
    hooks.question?.(q.index, questions[q.index]);
    return false;
  }

  return { state: q, start, answer, next };
}
