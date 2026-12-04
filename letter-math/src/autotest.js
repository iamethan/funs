// 无头自测：页面地址加 #autotest=logic | flow | shot:<步>[@<按钮,…>] | shot:q<题>[r]，结果写进 #autotest-result，
// 由 tools/autotest.sh 用 --dump-dom 读取。
// 无头 Chrome 里 requestAnimationFrame 大约一秒才触发一次，所以这里全用 setTimeout 串起来，动画用 settle() 推进。
import { LIST } from './lessons/index.js';

const $ = (id) => document.getElementById(id);
const tick = () => new Promise((res) => setTimeout(res, 0));

// 第 k 题的正确答案：填空 → 数字数组；判断 → true / false；选择 → 选项序号
export function rightAnswer(lesson, k) {
  const q = lesson.questions[k];
  const type = q.type || 'choice';
  if (type === 'input') return q.inputs.map((inp) => inp.answer);
  if (type === 'judge') return !!q.answer;
  return q.answer;
}

// 第 k 题的一个错误答案。attempt 用来换一个错法（答错的按钮会被禁用，连着点同一个没有反应）
export function wrongAnswer(lesson, k, attempt = 0) {
  const q = lesson.questions[k];
  const type = q.type || 'choice';
  if (type === 'input') return q.inputs.map((inp) => inp.answer + 1 + attempt);
  if (type === 'judge') return !q.answer;
  return (q.answer + 1 + attempt) % q.options.length;
}

// 能连着答错多次的题：填空题，或有 4 个以上选项的选择题
const retryable = (q) => (q.type || 'choice') === 'input' || ((q.type || 'choice') === 'choice' && q.options.length >= 4);

export function runAutotest({ app, setPaused, settle, frame }) {
  const hash = location.hash;
  const mode = hash.includes('=') ? hash.slice(hash.indexOf('=') + 1) : 'logic';
  const out = $('autotest-result');
  const done = (result) => {
    out.textContent = JSON.stringify(result);
    out.classList.remove('hidden');
    document.title = 'AUTOTEST_DONE';
  };
  try {
    if (mode === 'logic') logicTest(done);
    else if (mode === 'flow') flowTest(done);
    else if (mode.startsWith('shot:')) setupShot(mode.slice(5));
    else done({ error: 'unknown mode ' + mode });
  } catch (err) {
    done({ error: String((err && err.stack) || err) });
  }

  // 答完一整套题（correctly：每题都一次答对）
  async function runQuiz(correctly) {
    const total = app.state().total;
    const trail = [];
    for (let k = 0; k < total; k++) {
      if (!correctly) {
        app.answer(wrongAnswer(app.lesson, k));
        settle(0.3);
        await tick();
        trail.push(app.state().quiz.correct);
      }
      app.answer(rightAnswer(app.lesson, k));
      settle(0.3);
      await tick();
      trail.push(app.state().quiz.correct);
      app.nextQuestion();
      settle(0.8);
      await tick();
    }
    return trail;
  }

  // 题库体检 + 步骤序列 + 答题流程 + 星级
  async function logicTest(done) {
    const r = { page: app.page, checks: [], bank: {}, steps: [] };
    const check = (name, ok, info) => r.checks.push({ name, pass: !!ok, info });
    try {
      setPaused(false);

      // 1. 题库体检：五课全查——题型、运算标记、唯一正确答案、解析
      const FOUR = ['+', '−', '×', '÷'];
      for (const l of LIST) {
        const ops = {};
        const errs = [];
        l.questions.forEach((q, i) => {
          const where = `${l.id} 第 ${i + 1} 题`;
          const type = q.type || 'choice';
          if (!['choice', 'judge', 'input'].includes(type)) errs.push(where + ' 题型不对');
          if (!q.op) errs.push(where + ' 没有运算标记');
          ops[q.op] = (ops[q.op] || 0) + 1;
          if (!q.text) errs.push(where + ' 没有题干');
          if (!q.explain) errs.push(where + ' 没有解析');
          if (type === 'input') {
            if (!q.inputs || !q.inputs.length || q.inputs.some((inp) => typeof inp.answer !== 'number')) errs.push(where + ' 填空答案不对');
          } else {
            const n = type === 'judge' ? 2 : (q.options || []).length;
            if (type === 'choice' && (!q.options || n < 2 || new Set(q.options).size !== n)) errs.push(where + ' 选项不对');
            if (type === 'judge' ? typeof q.answer !== 'boolean' : !(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < n)) {
              errs.push(where + ' 正确答案不对');
            }
          }
        });
        r.bank[l.id] = { questions: l.questions.length, steps: l.steps.length, ops, errors: errs };
        check(`${l.id} 题库有效`, errs.length === 0, errs);
        check(`${l.id} 加减乘除都有题`, FOUR.every((o) => ops[o] > 0), ops);
      }

      if (app.page !== 'home') {
        // 2. 这节课逐步走一遍：每步把滑块拉到两端，公式要跟着变，场景不能报错
        const n = app.state().steps;
        for (let i = 0; i < n; i++) {
          app.goto(i, true);
          settle(2);
          const sliders = [...document.querySelectorAll('input[type=range]')];
          for (const sl of sliders) {
            for (const v of [sl.min, sl.max]) {
              sl.value = v;
              sl.dispatchEvent(new Event('input', { bubbles: true }));
              settle(1.5);
            }
          }
          await tick();
          let s = app.state();
          r.steps.push({ step: i + 1, sliders: sliders.map((sl) => sl.id), values: s.values, formula: s.formula, scene: s.scene });
          check(`第 ${i + 1} 步：进入`, s.step === i && s.mode === 'learn', s.step);
          check(`第 ${i + 1} 步：公式有内容`, s.formula.length > 0 && s.formula.every(Boolean), s.formula);

          // 这一步的每个按钮点两下（很多按钮是"切换"，两下回到原样），动画播完、公式还在、不报错
          const btns = [...document.querySelectorAll('.actions button')];
          for (const b of btns) {
            for (let t = 0; t < 2; t++) {
              if (!b.isConnected || b.disabled) break;
              b.click();
              settle(1.6);
              await tick();
            }
          }
          // 再轮流"点一个切换按钮 + 点最后一个按钮"，让动作按钮（出发 / 拿走 / 分一分）在每种模式下都跑一遍
          const last = btns[btns.length - 1];
          for (const b of btns.slice(0, -1)) {
            if (!b.isConnected || b.disabled) continue;
            b.click();
            settle(0.6);
            await tick();
            if (last.isConnected && !last.disabled) {
              last.click();
              settle(1.8);
              await tick();
            }
          }
          s = app.state();
          check(`第 ${i + 1} 步：点完 ${btns.length} 个按钮`, s.mode === 'learn' && s.step === i, btns.map((b) => b.id));
          check(`第 ${i + 1} 步：没有报错`, !s.lastError, s.lastError);
        }

        // 3a. 每题一次答对 → 3 颗星
        app.startQuiz(0, true);
        settle(1.5);
        const total = app.state().total;
        for (let k = 0; k < total; k++) {
          const s = app.state();
          check(`第 ${k + 1} 题：显示`, s.mode === 'quiz' && s.quiz.index === k && s.nextDisabled === true, s.quiz);
          check(`第 ${k + 1} 题：下一题按钮先不可点`, document.getElementById('nextq').disabled === true, null);
          app.answer(rightAnswer(app.lesson, k));
          settle(0.5);
          await tick();
          check(`第 ${k + 1} 题：答对`, app.state().quiz.correct && document.getElementById('feedback').classList.contains('ok'), $('feedback').textContent);
          check(`第 ${k + 1} 题：下一题按钮解锁`, document.getElementById('nextq').disabled === false, null);
          app.nextQuestion();
          settle(1.2);
          await tick();
        }
        let s = app.state();
        check('全部一次答对 → 3 颗星', s.mode === 'result' && s.quiz.stars === 3 && s.stars === 3, { mode: s.mode, quiz: s.quiz, stars: s.stars });
        check('成绩页显示 3 颗星', document.querySelector('.big-stars').textContent === '★★★', document.querySelector('.big-stars').textContent);

        // 3b. 错 1 次 → 2 颗星；错 3 次 → 1 颗星（已存的 3 颗星不会被覆盖）
        const k3 = app.lesson.questions.findIndex(retryable);
        check('有一道能连着答错多次的题', k3 >= 0, k3);
        for (const [wrongTimes, expect] of [[1, 2], [3, 1]]) {
          app.startQuiz(Math.max(0, k3), true);
          settle(1);
          for (let w = 0; w < wrongTimes; w++) {
            app.answer(wrongAnswer(app.lesson, k3, w));
            settle(0.3);
            await tick();
          }
          check(`错 ${wrongTimes} 次：提示为"再想想"`, !app.state().quiz.correct && $('feedback').classList.contains('no') && document.getElementById('nextq').disabled === true, $('feedback').textContent);
          const trail = [];
          for (let k = Math.max(0, k3); k < total; k++) {
            app.answer(rightAnswer(app.lesson, k));
            settle(0.3);
            await tick();
            trail.push(app.state().quiz.correct);
            app.nextQuestion();
            settle(0.8);
            await tick();
          }
          s = app.state();
          check(`错 ${wrongTimes} 次 → ${expect} 颗星`, s.quiz.stars === expect && trail.every(Boolean) && s.stars === 3, { quiz: s.quiz, trail, stars: s.stars });
        }

        // 3c. 每题都先错后对 → 1 颗星
        app.startQuiz(0, true);
        settle(1);
        await runQuiz(false);
        s = app.state();
        check('每题先错后对 → 1 颗星', s.mode === 'result' && s.quiz.stars === 1 && s.quiz.firstTry === 0, s.quiz);

        // 4. 深链：直接打开第 3 题
        app.startQuiz(2, true);
        settle(1);
        check('深链打开第 3 题', app.state().quiz.index === 2 && app.state().mode === 'quiz', app.state().quiz);
      }

      // 5. 没有运行时 / 着色器错误
      const s = app.state();
      check('没有运行时 / 着色器错误', !s.lastError && s.shaderErrors.length === 0, { lastError: s.lastError, shaderErrors: s.shaderErrors });
    } catch (err) {
      r.errors = [String((err && err.stack) || err)];
    }
    r.pass = !r.errors && r.checks.every((c) => c.pass);
    done(r);
  }

  // 用真实的 DOM 事件走一遍界面：下一步、回到讲解、步骤圆点、拖滑块、点选项、填数字
  async function flowTest(done) {
    const r = { page: app.page, checks: [] };
    const check = (name, ok, info) => r.checks.push({ name, pass: !!ok, info });
    const click = (el) => el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    try {
      setPaused(false);
      if (app.page !== 'home') {
        app.goto(0, true);
        settle(1);
        const n = app.state().steps;
        for (let i = 0; i < n - 1; i++) {
          click(document.getElementById('next'));
          settle(1.5);
          check(`下一步 → 第 ${i + 2} 步`, app.state().step === i + 1 && app.state().mode === 'learn', app.state().step);
        }
        click(document.getElementById('next'));
        settle(1.5);
        check('最后一步再点 → 进入小练习', app.state().mode === 'quiz' && app.state().quiz.index === 0, app.state().mode);
        click(document.getElementById('back'));
        settle(1);
        check('回看讲解 → 回到讲解', app.state().mode === 'learn' && app.state().step === n - 1, [app.state().mode, app.state().step]);
        click(document.getElementById('dots').children[0]);
        settle(1);
        check('点第 1 个圆点 → 第 1 步', app.state().step === 0, app.state().step);

        // 真实拖滑块
        const sl = document.querySelector('input[type=range]');
        if (sl) {
          const v = String(parseInt(sl.max, 10));
          sl.value = v;
          sl.dispatchEvent(new Event('input', { bubbles: true }));
          settle(1.5);
          check('滑块 input 事件 → 状态和显示同步', String(app.state().values[sl.id.replace('ctl-', '')]) === v && document.querySelector(`label[style] .ctl-val`).textContent.startsWith(v), app.state().values);
        }

        // 从入口进练习，第 1 题先点错一次，再用真实点击答完
        click(document.getElementById('quiz-entry'));
        settle(1.5);
        check('点"做小练习" → 第 1 题', app.state().mode === 'quiz' && app.state().quiz.index === 0, app.state().mode);
        const total = app.state().total;
        for (let k = 0; k < total; k++) {
          const q = app.lesson.questions[k];
          const type = q.type || 'choice';
          if (k === 0) {
            // 先答错一次
            const bad = wrongAnswer(app.lesson, 0);
            if (type === 'input') q.inputs.forEach((_, j) => (document.getElementById(`ans-${j}`).value = String(bad[j])));
            else click(document.querySelector(`#options .opt[data-i="${type === 'judge' ? (bad ? 0 : 1) : bad}"]`));
            if (type === 'input') click(document.getElementById('submit'));
            settle(0.4);
            check('第 1 题：答错有提示', $('feedback').classList.contains('no') && document.getElementById('nextq').disabled === true, $('feedback').textContent);
          }
          const good = rightAnswer(app.lesson, k);
          if (type === 'input') {
            q.inputs.forEach((_, j) => {
              const el = document.getElementById(`ans-${j}`);
              el.value = String(good[j]);
              el.dispatchEvent(new Event('input', { bubbles: true }));
            });
            click(document.getElementById('submit'));
          } else {
            click(document.querySelector(`#options .opt[data-i="${type === 'judge' ? (good ? 0 : 1) : good}"]`));
          }
          settle(0.4);
          check(`第 ${k + 1} 题：点对了`, app.state().quiz.correct && $('feedback').classList.contains('ok'), $('feedback').textContent);
          click(document.getElementById('nextq'));
          settle(1.2);
        }
        check('答完 → 成绩页 2 颗星', app.state().mode === 'result' && app.state().quiz.stars === 2, app.state().quiz);
        click(document.getElementById('retry'));
        settle(1);
        check('再练一次 → 回到第 1 题', app.state().mode === 'quiz' && app.state().quiz.index === 0 && app.state().quiz.wrong === 0, app.state().quiz);
      } else {
        const cards = [...document.querySelectorAll('.lesson-card')];
        check('目录有 5 张课程卡片', cards.length === 5, cards.length);
        check('卡片链接正确', cards.every((c, i) => c.dataset.href === `lesson${i + 1}.html`), cards.map((c) => c.dataset.href));
      }
      const s = app.state();
      check('没有运行时 / 着色器错误', !s.lastError && s.shaderErrors.length === 0, { lastError: s.lastError, shaderErrors: s.shaderErrors });
    } catch (err) {
      r.errors = [String((err && err.stack) || err)];
    }
    r.pass = !r.errors && r.checks.every((c) => c.pass);
    done(r);
  }

  // 摆好某个画面后停住，供无头截图：shot:<步>、shot:<步>@<按钮,按钮>（进入后依次点这些按钮）、shot:q<题>、shot:q<题>r（答对之后）
  async function setupShot(name) {
    const m = /^q(\d+)(r?)$/.exec(name);
    const sm = /^(\d+)(?:@([\w,]+))?$/.exec(name);
    if (m && app.page !== 'home') {
      app.startQuiz(parseInt(m[1], 10) - 1, true);
      settle(2);
      if (m[2]) {
        app.answer(rightAnswer(app.lesson, app.state().quiz.index));
        settle(0.8);
      }
    } else if (sm && app.page !== 'home') {
      app.goto(parseInt(sm[1], 10) - 1, true);
      settle(2.5);
      for (const id of sm[2] ? sm[2].split(',') : []) {
        app.click(id);
        settle(1.8);
        await tick();
      }
      // 按钮里可能是一段好几拍的动画（走一圈、开汽车），每一拍之间要让出一次事件循环
      for (let r = 0; r < 8; r++) {
        settle(1);
        await tick();
      }
    }
    setPaused(true);
    frame();
    const info = document.createElement('div');
    info.id = 'shot-info';
    info.className = 'hidden';
    info.textContent = JSON.stringify(app.state());
    document.body.appendChild(info);
    document.title = 'SHOT_READY';
  }
}
