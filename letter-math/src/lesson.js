// 课程运行器：一页课 = 讲解步骤（文字 + 控件 + 3D 场景）→ 小练习 → 成绩。
// 这里管步骤切换、滑块 / 按钮事件、答题面板、顶栏和调试钩子；每一课讲什么在 lessons/l*.js。
import { h, rich, starsHtml, slider, opBadge } from './ui.js';
import { createQuiz } from './quiz.js';
import { clamp, near, parseNum } from './util.js';
import { COLORS } from './theme.js';
import { DEFAULT_CAM } from './stage.js';

const ORDER = ['lesson1', 'lesson2', 'lesson3', 'lesson4', 'lesson5'];
const QUIZ_CAM = { pos: [0, 5.6, 8.8], target: [0, 0.6, 0] };

export function createLesson({ stage, topbar, panel, audio, store, lesson, debug }) {
  const values = {};
  const S = { step: 0, mode: 'learn' }; // learn | quiz | result
  const handles = new Map(); // 控件 id → 滑块句柄（有 input / paint）或按钮
  let card = null;
  let formulaBox = null;
  let soundBtn = null;

  const step = () => lesson.steps[S.step];
  // 步骤的文字、公式可以是随滑块变化的函数
  const of = (t) => (typeof t === 'function' ? t(values) : t);
  const ctlColor = (c) => COLORS[c.color] || c.color || COLORS.ink;

  // ---------- 交给课程代码用的上下文 ----------
  function setButton(id, { disabled = null, label = null, primary = null } = {}) {
    const b = handles.get(id);
    if (!b || !b.classList || b.tagName !== 'BUTTON') return;
    if (disabled !== null) b.disabled = disabled;
    if (label !== null) b.innerHTML = rich(label);
    if (primary !== null) b.classList.toggle('primary', primary);
  }

  function refresh() {
    if (S.mode !== 'learn' || !formulaBox) return;
    const list = of(step().formula) ?? [];
    formulaBox.innerHTML = (Array.isArray(list) ? list : [list])
      .map((f) => {
        const o = typeof f === 'string' ? { text: f } : f;
        return `<div class="formula${o.small ? ' small' : ''}">${rich(of(o.text) ?? '')}${o.note ? `<span class="note">${rich(of(o.note))}</span>` : ''}</div>`;
      })
      .join('');
    step().refresh?.(ctx);
  }

  const ctx = {
    stage,
    values,
    // 每一步自己的小状态（比如"合起来"了没有），换步骤时清空
    local: {},
    lesson,
    audio,
    COLORS,
    refresh,
    setButton,
    // 揭晓答案：把某个标签换成答案的式子，带弹出动画
    reveal(id, text, { color = null, cls = null } = {}) {
      // 给了颜色就是彩色底白字，没给颜色就是白底深色字（白底白字会看不见）
      stage.label(id, { html: rich(text), cls: cls || (color ? 'tint' : 'big'), color });
      stage.setLabel(id, rich(text));
    },
    burst: (x, y, z, n) => stage.burst(x, y, z, n),
    // 课程代码改另一个滑块的值 / 上限（比如"拿走的 b 不能超过 a"）
    setSlider(id, v) {
      const hd = handles.get(id);
      if (!hd || !hd.input) return;
      hd.input.value = v;
      hd.paint(v);
      values[id] = v;
    },
    setLimit(id, max) {
      const hd = handles.get(id);
      if (hd && hd.input) hd.input.max = max;
    },
    // 异步动画序列：每段等待之后用 ok() 确认这一步还没被切走
    seq() {
      const gen = stage.st.gen;
      return { ok: () => stage.st.gen === gen, wait: (s) => stage.wait(s) };
    },
  };

  function setValue(id, v) {
    values[id] = v;
    step().change?.(ctx, id, v);
    refresh();
  }

  // ---------- 讲解 ----------
  function goto(i, { instant = false } = {}) {
    S.step = clamp(i, 0, lesson.steps.length - 1);
    S.mode = 'learn';
    stage.reset();
    handles.clear();
    ctx.local = {};
    for (const c of step().controls || []) if (c.type === 'slider') values[c.id] = c.value;
    renderTopbar();
    renderLearn();
    step().enter?.(ctx, { instant });
    refresh();
  }

  function next() {
    if (S.step < lesson.steps.length - 1) {
      audio.play('click');
      goto(S.step + 1);
    } else {
      startQuiz(0);
    }
  }

  function renderLearn() {
    const s = step();
    const n = lesson.steps.length;
    formulaBox = h('div', { class: 'formulas' });
    const controlsBox = h('div', { class: 'controls' });
    const actions = h('div', { class: 'actions' });
    for (const c of s.controls || []) {
      if (c.type === 'slider') {
        const sl = slider(c, ctlColor(c), (v) => setValue(c.id, v));
        handles.set(c.id, sl);
        controlsBox.append(sl.el);
      } else if (c.type === 'button') {
        const b = h('button', {
          class: 'btn' + (c.primary ? ' primary' : '') + (c.small ? ' small' : ''),
          type: 'button',
          id: `btn-${c.id}`,
          html: rich(c.label),
          onclick: () => {
            audio.play('click');
            const ret = s.click?.(ctx, c.id);
            if (ret && typeof ret.catch === 'function') ret.catch((err) => (debug.lastError = String((err && err.stack) || err)));
            refresh();
          },
        });
        handles.set(c.id, b);
        actions.append(b);
        if (c.stack) actions.classList.add('stack');
      }
    }
    if (actions.children.length) controlsBox.append(actions);

    const last = S.step === n - 1;
    const prevBtn = h('button', { class: 'btn', type: 'button', id: 'prev', style: S.step > 0 ? '' : 'visibility:hidden', onclick: () => goto(S.step - 1) }, '◀ 上一步');
    const nextBtn = h('button', { class: 'btn primary', type: 'button', id: 'next', onclick: next }, last ? '去做小练习 ▶' : '下一步 ▶');
    card = h('section', { class: 'card', id: 'card' },
      h('div', { class: 'kicker' }, `第 ${S.step + 1} 步 · 共 ${n} 步`),
      h('h2', { html: rich(s.title) }),
      h('div', { class: 'text', html: rich(of(s.text)) + (s.tip ? `<div class="tip">${rich(of(s.tip))}</div>` : '') }),
      formulaBox,
      controlsBox,
      h('div', { class: 'card-nav' }, prevBtn, nextBtn));

    const entry = h('button', { class: 'quiz-entry', type: 'button', id: 'quiz-entry', onclick: () => startQuiz(0) },
      h('span', {}, '✏️ 做小练习'),
      h('span', { class: 'kicker' }, `${lesson.questions.length} 题`),
      h('span', { class: 'stars', html: starsHtml(store.stars(lesson.id)) }));

    panel.replaceChildren(card, entry);
  }

  // ---------- 小练习 ----------
  const quiz = createQuiz(lesson.questions, {
    question: renderQuestion,
    correct: (i, q) => {
      q.reveal?.(ctx);
      stage.burst(0, 1.6, 0, 36);
      audio.play('ok');
    },
    wrong: () => audio.play('no'),
    finish: (stars) => {
      store.setStars(lesson.id, stars);
      audio.play('win');
      renderResult(stars);
    },
  });

  function startQuiz(at = 0, { instant = false } = {}) {
    S.mode = 'quiz';
    stage.reset();
    handles.clear();
    formulaBox = null;
    renderTopbar();
    quiz.start(at);
    if (instant) stage.settle(1.5);
  }

  function renderQuestion(i, q) {
    stage.reset();
    handles.clear();
    ctx.local = {};
    S.mode = 'quiz';
    // 题目情景默认用一个近一点的相机，场面大的题可以自己再调
    stage.setCamera(QUIZ_CAM);
    q.scene?.(ctx);

    const feedback = h('div', { class: 'feedback hidden', id: 'feedback' });
    const nextBtn = h('button', {
      class: 'btn primary',
      id: 'nextq',
      type: 'button',
      disabled: true,
      onclick: () => quiz.next(),
    }, i === lesson.questions.length - 1 ? '看成绩 ▶' : '下一题 ▶');
    const show = (ok, html) => {
      feedback.className = 'feedback ' + (ok ? 'ok' : 'no');
      feedback.innerHTML = html;
    };
    const type = q.type || 'choice';
    let body;
    let checkInput = null;

    if (type === 'choice' || type === 'judge') {
      const options = type === 'judge' ? ['对', '错'] : q.options;
      const right = type === 'judge' ? (q.answer ? 0 : 1) : q.answer;
      const long = options.some((o) => o.length > 6);
      const btns = options.map((opt, k) =>
        h('button', {
          class: 'opt' + (long ? ' small' : ''),
          type: 'button',
          'data-i': k,
          html: type === 'judge' ? (k === 0 ? '✓ 对' : '✗ 错') : rich(opt),
        }));
      btns.forEach((b, k) =>
        b.addEventListener('click', () => {
          if (quiz.state.correct) return;
          if (quiz.answer(k === right)) {
            btns.forEach((o, j) => {
              o.disabled = true;
              if (j !== k) o.classList.add('dim');
            });
            b.classList.add('right');
            show(true, `<b>答对啦！</b> ${rich(q.explain || '')}`);
            nextBtn.disabled = false;
          } else {
            b.classList.add('wrong');
            b.disabled = true;
            setTimeout(() => b.classList.add('dim'), 350);
            show(false, `<b>再想想：</b> ${rich(q.hint || '换一个试试看。')}`);
          }
        }));
      body = h('div', { class: 'options' + (long || options.length <= 2 ? ' one' : ''), id: 'options' }, btns);
    } else {
      const rows = q.inputs.map((inp, k) => {
        const input = h('input', { class: 'num-input', id: `ans-${k}`, type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': inp.label });
        input.addEventListener('input', () => input.classList.remove('wrong', 'right'));
        return { input, inp };
      });
      const submit = h('button', { class: 'btn primary', id: 'submit', type: 'button' }, '确定');
      checkInput = () => {
        if (quiz.state.correct) return;
        const vals = rows.map((r) => parseNum(r.input.value));
        if (vals.some(Number.isNaN)) {
          rows.forEach((r) => r.input.classList.toggle('wrong', Number.isNaN(parseNum(r.input.value))));
          show(false, '<b>先填好数字：</b> 每个空格都要填一个数哦。');
          return;
        }
        if (quiz.answer(vals.every((v, k) => near(v, rows[k].inp.answer)))) {
          rows.forEach((r) => {
            r.input.classList.add('right');
            r.input.disabled = true;
          });
          submit.disabled = true;
          show(true, `<b>答对啦！</b> ${rich(q.explain || '')}`);
          nextBtn.disabled = false;
        } else {
          rows.forEach((r) => {
            r.input.classList.remove('wrong');
            void r.input.offsetWidth; // 强制重排，让抖动动画重新播放
            r.input.classList.add('wrong');
          });
          show(false, `<b>再想想：</b> ${rich(q.hint || '检查一下算式。')}`);
        }
      };
      submit.addEventListener('click', checkInput);
      body = h('div', { class: 'fill' },
        rows.map(({ input, inp }) => h('div', { class: 'fill-row' }, h('span', { html: rich(inp.label) }), input, inp.unit ? h('span', { class: 'kicker' }, inp.unit) : null)),
        h('div', { class: 'actions' }, submit));
    }

    card = h('section', { class: 'card', id: 'card' },
      h('div', { class: 'kicker' }, `小练习 · 第 ${i + 1} / ${lesson.questions.length} 题 `, h('span', { html: opBadge(q.op) })),
      h('p', { class: 'q-text', id: 'qtext', html: rich(q.text) }),
      body,
      feedback,
      h('div', { class: 'card-nav' },
        h('button', { class: 'btn', type: 'button', id: 'back', onclick: () => goto(S.step, { instant: true }) }, '◀ 回看讲解'),
        nextBtn));
    // 回车 = 确定 / 下一题
    card.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      if (checkInput && !quiz.state.correct) {
        e.preventDefault();
        checkInput();
      } else if (quiz.state.correct && !nextBtn.disabled) {
        e.preventDefault();
        quiz.next();
      }
    });
    panel.replaceChildren(card);
  }

  // 成绩页：字母方块跳舞 + 彩纸
  function finale() {
    const letters = lesson.letters || 'abc';
    const g = stage.group('finale');
    letters.split('').forEach((ch, k) => {
      const m = stage.glyph(ch, 1.1);
      m.position.set((k - (letters.length - 1) / 2) * 1.7, 1.3, 0);
      m.userData.phase = k * 1.3;
      g.add(m);
    });
    let nextBurst = 0;
    stage.tick((dt, t) => {
      for (const m of g.children) {
        m.position.y = 1.3 + Math.sin(t * 2.2 + m.userData.phase) * 0.18;
        m.rotation.y = Math.sin(t * 1.3 + m.userData.phase) * 0.35;
      }
      if (t >= nextBurst) {
        stage.burst(0, 1.2, 0, 90);
        nextBurst = t + 1.4;
      }
    });
    stage.burst(0, 1.2, 0);
    stage.setCamera(DEFAULT_CAM);
  }

  function renderResult(stars) {
    S.mode = 'result';
    stage.reset();
    handles.clear();
    formulaBox = null;
    renderTopbar();
    finale();
    const n = lesson.questions.length;
    const got = quiz.state.firstTry;
    const [title, sub] =
      stars === 3 ? ['太厉害了！', `${n} 题全部一次答对，这一课你学会啦！`]
      : stars === 2 ? ['真棒！', `${n} 题里有 ${got} 题一次答对。再练一次，冲 3 颗星！`]
      : ['完成啦！', '这套题做完了。再练一次，你会做得更好。'];
    const nextId = ORDER[ORDER.indexOf(lesson.id) + 1];
    card = h('section', { class: 'card', id: 'card' },
      h('div', { class: 'result' },
        h('div', { class: 'kicker' }, `第 ${lesson.num} 课 · 小练习成绩`),
        h('div', { class: 'big-stars', html: `${'★'.repeat(stars)}<span class="off">${'★'.repeat(3 - stars)}</span>` }),
        h('h2', {}, title),
        h('p', {}, sub)),
      h('div', { class: 'actions' },
        h('button', { class: 'btn', type: 'button', id: 'retry', onclick: () => startQuiz(0) }, '🔁 再练一次'),
        h('button', { class: 'btn', type: 'button', id: 'review', onclick: () => goto(0) }, '◀ 回看讲解')),
      h('div', { class: 'card-nav' }, null,
        nextId ? h('a', { class: 'btn primary', id: 'nextlesson', href: `${nextId}.html` }, '下一课 ▶') : h('a', { class: 'btn primary', id: 'nextlesson', href: 'index.html' }, '🎓 回到目录')));
    panel.replaceChildren(card);
  }

  function renderTopbar() {
    const i = ORDER.indexOf(lesson.id);
    const prevId = ORDER[i - 1];
    const nextId = ORDER[i + 1];
    soundBtn = h('button', {
      class: 'btn small',
      id: 'sound',
      type: 'button',
      onclick: () => {
        audio.setEnabled(!audio.state.enabled);
        audio.play('click');
        soundBtn.textContent = audio.state.enabled ? '🔊 声音' : '🔇 声音';
      },
    }, audio.state.enabled ? '🔊 声音' : '🔇 声音');
    topbar.replaceChildren(
      h('a', { class: 'btn small', href: 'index.html', id: 'home' }, '🏠 目录'),
      h('div', { class: 'brand' }, h('span', {}, `第 ${lesson.num} 课`), h('b', { html: rich(lesson.title) })),
      h('div', { class: 'dots', id: 'dots' }, lesson.steps.map((s, k) =>
        h('span', {
          class: S.mode === 'learn' ? (k < S.step ? 'done' : k === S.step ? 'on' : '') : 'done',
          title: `第 ${k + 1} 步：${s.title}`,
          onclick: () => goto(k),
        }))),
      h('div', { class: 'spacer' }),
      h('div', { class: 'nav' },
        prevId ? h('a', { class: 'btn small', id: 'prevlesson', href: `${prevId}.html` }, '◀ 上一课') : null,
        nextId ? h('a', { class: 'btn small', id: 'nextlesson', href: `${nextId}.html` }, '下一课 ▶') : h('a', { class: 'btn small', id: 'nextlesson', href: 'index.html' }, '回到目录'),
        soundBtn));
  }

  // ---------- 启动（含深链：lesson3.html#step=2 / #quiz=3）----------
  function start() {
    const hash = window.location.hash;
    const qm = /(?:^|[&#])quiz=(\d+)/.exec(hash);
    const sm = /(?:^|[&#])step=(\d+)/.exec(hash);
    if (qm) {
      goto(0, { instant: true });
      startQuiz(parseInt(qm[1], 10) - 1, { instant: true });
    } else if (sm) {
      goto(parseInt(sm[1], 10) - 1, { instant: true });
    } else {
      goto(0);
    }
  }

  // ---------- 调试 / 自动化 ----------
  // 选择 / 判断题：传选项序号（判断题也可传 true / false）；填空题：传数字或数字数组
  function answer(arg) {
    if (S.mode !== 'quiz') return null;
    const q = lesson.questions[quiz.state.index];
    const type = q.type || 'choice';
    if (type === 'input') {
      const vals = Array.isArray(arg) ? arg : [arg];
      q.inputs.forEach((_, k) => {
        document.getElementById(`ans-${k}`).value = String(vals[k]);
      });
      document.getElementById('submit').click();
    } else {
      let idx = arg;
      if (type === 'judge') idx = typeof arg === 'number' ? arg : arg ? 0 : 1;
      const b = panel.querySelector(`#options .opt[data-i="${idx}"]`);
      if (b) b.click();
    }
    return quiz.state.correct;
  }

  const api = {
    page: lesson.id,
    lesson,
    start,
    state: () => ({
      page: lesson.id,
      step: S.step,
      steps: lesson.steps.length,
      mode: S.mode,
      values: { ...values },
      quiz: { ...quiz.state },
      total: lesson.questions.length,
      stars: store.stars(lesson.id),
      scene: stage.stats(),
      formula: S.mode === 'learn' && formulaBox ? [...formulaBox.children].map((e) => e.textContent) : [],
      nextDisabled: document.getElementById('nextq') ? document.getElementById('nextq').disabled : null,
      lastError: debug.lastError,
    }),
    goto: (i, instant = true) => goto(i, { instant }),
    next,
    prev: () => goto(S.step - 1),
    // 程序设置滑块（等同拖动）
    set(id, v) {
      const hd = handles.get(id);
      if (!hd || !hd.input) return false;
      hd.input.value = v;
      hd.paint(v);
      setValue(id, v);
      return true;
    },
    click: (id) => {
      handles.get(id)?.click?.();
    },
    startQuiz: (at = 0, instant = true) => startQuiz(at, { instant }),
    answer,
    nextQuestion: () => quiz.next(),
    stage,
    store,
  };
  return api;
}
