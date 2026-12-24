// 全部菜单、360° 改装车库与弹窗界面组件
import { CHAPTERS, LEVELS, getChapter, getNextLevelId } from '../data/levels.js';
import { PLAYER_CARS, PAINTS, LIVERIES, SPOILERS, RIMS, NITROS, getCarById } from '../data/cars.js';
import { FINGER_INFO } from '../config.js';
import { h, renderStars } from './dom.js';

// ==================== 主菜单 & 五大赛区闯关地图 ====================
export function renderMenuScreen(store, activeChapterId, cb) {
  const chapter = getChapter(activeChapterId);
  const chapterLevels = LEVELS.filter((l) => l.chapter === chapter.id);
  const curCar = getCarById(store.data.equippedCar);
  const endlessOpen = store.isEndlessUnlocked();
  const wrongCount = Object.keys(store.data.wrongKeys).length + store.data.wrongItems.length;

  const topbar = h(
    'div',
    { className: 'topbar' },
    h(
      'div',
      { className: 'brand' },
      h('div', { className: 'brand-logo' }, '🏎️'),
      h('div', {}, h('div', { className: 'brand-title' }, '极速打字王'), h('div', { className: 'brand-sub' }, 'TURBO TYPING · 3D 汽车打字大冒险'))
    ),
    h(
      'div',
      { className: 'topbar-right' },
      h('div', { className: 'pill star-pill' }, `⭐ ${store.totalStars} / ${store.maxStars}`),
      h('div', { className: 'pill coin-pill' }, `🪙 ${store.data.coins}`),
      h('button', { className: 'btn btn-gold btn-sm', onClick: () => cb.onOpenGarage() }, '🚗 3D 改装车库'),
      h('button', { className: 'btn btn-sm', onClick: () => cb.onShowTutorial() }, '🖐 指法卡'),
      h('button', { className: 'btn btn-sm', onClick: () => cb.onShowSettings() }, '⚙️ 设置')
    )
  );

  // 左侧 3D 赛车展台信息卡
  const heroLeft = h(
    'div',
    { className: 'menu-hero-left' },
    h(
      'div',
      { className: 'car-stage-card' },
      h(
        'div',
        { className: 'car-stage-name' },
        h('span', {}, `当前座驾：${curCar.name}`),
        h('span', { className: 'car-stage-tag' }, curCar.tag)
      ),
      h('div', { style: { fontSize: '12px', color: '#94a3b8', marginTop: '6px', lineHeight: '1.5' } }, curCar.desc),
      h(
        'div',
        { className: 'car-stage-actions' },
        h('button', { className: 'btn btn-primary btn-sm', onClick: () => cb.onOpenGarage() }, '🎨 改装涂装 / 换车'),
        h('button', { className: 'btn btn-sm', onClick: () => cb.onNitroPreview() }, '🔥 试喷氮气')
      )
    )
  );

  // 右侧 5 大赛区标签 + 关卡卡片
  const tabs = h(
    'div',
    { className: 'chapter-tabs' },
    CHAPTERS.map((ch) => {
      const chLevels = LEVELS.filter((l) => l.chapter === ch.id);
      const chStars = chLevels.reduce((s, l) => s + (store.data.stars[l.id] || 0), 0);
      return h(
        'button',
        {
          className: `chapter-tab ${ch.id === chapter.id ? 'active' : ''}`,
          style: { '--tab-color': ch.themeColor },
          onClick: () => cb.onSelectChapter(ch.id),
        },
        h('div', { className: 'chapter-tab-num' }, `第 ${ch.id} 赛区 · ⭐${chStars}/15`),
        h('div', { className: 'chapter-tab-name' }, ch.name),
        h('div', { className: 'chapter-tab-badge' }, ch.badge)
      );
    })
  );

  const levelCards = h(
    'div',
    { className: 'level-grid' },
    chapterLevels.map((lvl) => {
      const unlocked = store.isLevelUnlocked(lvl.id);
      const stars = store.data.stars[lvl.id] || 0;
      const bestKps = store.data.bestKps[lvl.id];
      return h(
        'button',
        {
          className: `level-card ${lvl.isBoss ? 'boss' : ''} ${unlocked ? '' : 'locked'}`,
          disabled: !unlocked,
          dataset: { level: lvl.id },
          onClick: () => unlocked && cb.onStartLevel(lvl.id),
        },
        h(
          'div',
          {},
          h(
            'div',
            { className: 'level-id-row' },
            h('span', {}, unlocked ? `关卡 ${lvl.id}` : `🔒 ${lvl.id}`),
            lvl.isBoss ? h('span', { className: 'boss-tag' }, '👑 BOSS') : null
          ),
          h('div', { className: 'level-name' }, lvl.name),
          lvl.hintMode === 'blind'
            ? h('div', { className: 'blind-tag' }, '🧠 隐藏拼音盲打')
            : lvl.hintMode === 'initials'
            ? h('div', { className: 'blind-tag' }, '⚡ 声母半提示')
            : null,
          h('div', { className: 'level-desc', style: { marginTop: '6px' } }, lvl.desc)
        ),
        h(
          'div',
          { className: 'level-stars' },
          h('div', {}, renderStars(stars, 3)),
          bestKps ? h('span', { style: { fontSize: '11px', color: '#7dd3fc', fontWeight: '800' } }, `${bestKps}键/s`) : null
        )
      );
    })
  );

  // 底部附加模式栏（维修站错题特训 + 无尽极速拉力）
  const bonusBar = h(
    'div',
    { className: 'bonus-bar' },
    h(
      'div',
      { className: 'bonus-info' },
      wrongCount > 0
        ? `🔧 维修站已记录 ${wrongCount} 条易错键/词，随时可做专属特训！`
        : '🔧 维修站错题特训：随时针对 l / i 及薄弱按键专项强化！'
    ),
    h(
      'div',
      { style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } },
      h('button', { className: 'btn btn-sm', onClick: () => cb.onStartDrill() }, '🔧 维修站特训'),
      h(
        'button',
        {
          className: `btn btn-sm ${endlessOpen ? 'btn-gold' : ''}`,
          disabled: !endlessOpen,
          title: endlessOpen ? '挑战无尽极速拉力！' : '通关 5-5 或在设置开启自由模式后解锁',
          onClick: () => endlessOpen && cb.onStartEndless(),
        },
        endlessOpen
          ? `⚡ 无尽极速赛 (最高 ${store.data.endlessBestWords} 题)`
          : '🔒 无尽极速赛 (通关 5-5 解锁)'
      )
    )
  );

  const roadMapTip = h(
    'div',
    {
      style: {
        marginTop: '14px',
        background: 'rgba(15, 23, 42, 0.72)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        borderRadius: '14px',
        padding: '12px 16px',
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '12px',
        fontSize: '12px',
        color: '#cbd5e1',
      },
    },
    h('div', {}, h('strong', { style: { color: '#fde047', display: 'block', marginBottom: '3px' } }, '🔥 连击氮气 & 飞跃跳台'), '连续敲对 10 键触发超级涡轮，冲过赛道跳台腾空加速！'),
    h('div', {}, h('strong', { style: { color: '#7dd3fc', display: 'block', marginBottom: '3px' } }, '🔍 l 与 I 零混淆设计'), '带弯钩小写 l 与圆点 i 清晰区分，误按自动弹窗纠正指法！'),
    h('div', {}, h('strong', { style: { color: '#4ade80', display: 'block', marginBottom: '3px' } }, '🚗 8 款座驾 360° 改装'), '闯关赢金币解锁超跑、警车、大脚车、F1，自由改涂装拉花尾翼！')
  );

  const campaignPanel = h(
    'div',
    { className: 'campaign-panel' },
    tabs,
    h(
      'div',
      { className: 'chapter-header' },
      h('div', {}, h('h2', {}, `${chapter.name} · ${chapter.subtitle}`), h('p', {}, chapter.desc))
    ),
    levelCards,
    roadMapTip,
    bonusBar
  );

  return h('div', { className: 'menu-screen' }, topbar, h('div', { className: 'menu-body' }, heroLeft, campaignPanel));
}

// ==================== 360° 3D 改装车库 ====================
export function renderGarageScreen(store, activeTab, garageScene, cb) {
  const tabs = [
    { id: 'car', label: '🚗 车型' },
    { id: 'paint', label: '🎨 涂装' },
    { id: 'livery', label: '⚡ 拉花' },
    { id: 'spoiler', label: '🪽 尾翼' },
    { id: 'rim', label: '🛞 轮毂' },
    { id: 'nitro', label: '🔥 氮气' },
  ];

  const topbar = h(
    'div',
    { className: 'topbar' },
    h(
      'div',
      { className: 'brand' },
      h('button', { className: 'btn btn-sm', onClick: () => cb.onBack() }, '← 返回赛区'),
      h('div', {}, h('div', { className: 'brand-title' }, '3D 极速改装车库'), h('div', { className: 'brand-sub' }, '拖动左侧画面可 360° 环绕欣赏你的专属战车'))
    ),
    h('div', { className: 'topbar-right' }, h('div', { className: 'pill coin-pill' }, `🪙 ${store.data.coins} 金币`))
  );

  // 左侧 360° 旋转拖拽区
  const viewportArea = h(
    'div',
    { className: 'garage-viewport-hint' },
    h('div', { className: 'pill' }, '🖱️ 按住拖动可 360° 自由旋转查看车身'),
    h(
      'div',
      { className: 'garage-controls-row' },
      h('button', { className: 'btn btn-gold btn-sm', onClick: () => cb.onNitroPreview() }, '🔥 试喷氮气尾焰'),
      h(
        'button',
        {
          className: 'btn btn-sm',
          onClick: () => {
            if (garageScene) garageScene.autoRotate = !garageScene.autoRotate;
          },
        },
        '🔄 切换自动旋转'
      )
    )
  );

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  viewportArea.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    viewportArea.setPointerCapture(e.pointerId);
  });
  viewportArea.addEventListener('pointermove', (e) => {
    if (!dragging || !garageScene) return;
    garageScene.orbitDelta(e.clientX - lastX, e.clientY - lastY);
    lastX = e.clientX;
    lastY = e.clientY;
  });
  viewportArea.addEventListener('pointerup', () => { dragging = false; });
  viewportArea.addEventListener('pointercancel', () => { dragging = false; });

  // 右侧改装项目列表
  const tabRow = h(
    'div',
    { className: 'garage-tabs' },
    tabs.map((t) =>
      h(
        'button',
        {
          className: `garage-tab ${activeTab === t.id ? 'active' : ''}`,
          onClick: () => cb.onSwitchTab(t.id),
        },
        t.label
      )
    )
  );

  const grid = h('div', { className: 'garage-grid' });
  const listByTab = {
    car: { list: PLAYER_CARS, owned: store.data.ownedCars, equipped: store.data.equippedCar },
    paint: { list: PAINTS, owned: store.data.ownedPaints, equipped: store.data.equippedPaint },
    livery: { list: LIVERIES, owned: store.data.ownedLiveries, equipped: store.data.equippedLivery },
    spoiler: { list: SPOILERS, owned: store.data.ownedSpoilers, equipped: store.data.equippedSpoiler },
    rim: { list: RIMS, owned: store.data.ownedRims, equipped: store.data.equippedRim },
    nitro: { list: NITROS, owned: store.data.ownedNitros, equipped: store.data.equippedNitro },
  };
  const cfg = listByTab[activeTab] || listByTab.car;

  for (const item of cfg.list) {
    const isOwned = cfg.owned.includes(item.id);
    const isEquipped = cfg.equipped === item.id;
    const swatchCss = item.css || (item.hex != null ? '#' + (item.hex >>> 0).toString(16).padStart(6, '0') : null);

    const card = h(
      'button',
      {
        className: `garage-item ${isEquipped ? 'equipped' : ''}`,
        onClick: () => cb.onSelectPart(activeTab, item.id),
      },
      h(
        'div',
        { className: 'garage-item-head' },
        h('span', {}, item.name),
        swatchCss && activeTab !== 'car' ? h('span', { className: 'swatch', style: { background: swatchCss } }) : null
      ),
      item.desc ? h('div', { style: { fontSize: '12px', color: '#94a3b8', lineHeight: '1.35' } }, item.desc) : null,
      item.stats
        ? h(
            'div',
            { className: 'stat-bars' },
            ['speed', 'accel', 'style'].map((sk) =>
              h(
                'div',
                { className: 'stat-row' },
                h('span', { style: { width: '32px' } }, sk === 'speed' ? '极速' : sk === 'accel' ? '加速' : '颜值'),
                h('div', { className: 'stat-track' }, h('div', { className: 'stat-fill', style: { width: `${item.stats[sk]}%` } }))
              )
            )
          )
        : null,
      h(
        'div',
        { style: { marginTop: 'auto', paddingTop: '4px' } },
        isEquipped
          ? h('span', { className: 'owned-tag' }, '✔ 已装备')
          : isOwned
          ? h('span', { className: 'owned-tag', style: { color: '#7dd3fc' } }, '已拥有 · 点击装备')
          : h('span', { className: 'price-tag' }, `🪙 ${item.price} 金币解锁`)
      )
    );
    grid.appendChild(card);
  }

  const panel = h('div', { className: 'garage-panel' }, tabRow, grid);
  return h('div', { className: 'garage-screen' }, topbar, h('div', { className: 'garage-layout' }, viewportArea, panel));
}

// ==================== 十指指法教学卡（特别包含 l vs I 防混淆示范） ====================
export function renderTutorialModal(onClose) {
  const fingers = Object.values(FINGER_INFO);
  return h(
    'div',
    { className: 'modal-backdrop' },
    h(
      'div',
      { className: 'modal-card' },
      h('h2', { className: 'modal-title' }, '🖐 车手十指盲打指法指南'),
      h('p', { className: 'modal-sub' }, '双手食指先找到键盘上有小凸起的 F 和 J 键，其余手指自然排开，每种颜色对应一根手指！'),
      h(
        'div',
        { className: 'finger-legend' },
        fingers.map((f) =>
          h(
            'div',
            { className: 'finger-chip', style: { '--fcolor': f.color } },
            h('strong', { style: { color: f.color } }, f.name),
            h('span', {}, f.keys.map((k) => k.toUpperCase()).join(' '))
          )
        )
      ),
      h(
        'div',
        { className: 'li-compare-box' },
        h(
          'div',
          { className: 'li-card' },
          h('div', { className: 'li-glyph' }, 'l'),
          h(
            'div',
            { className: 'li-info' },
            h('strong', { style: { color: '#fde047' } }, '小写 l（带小弯钩）'),
            h('div', { style: { color: '#cbd5e1' } }, '对应键盘上的 [L] 键，用右手无名指按！全程不用按 Shift 哦。')
          )
        ),
        h(
          'div',
          { className: 'li-card' },
          h('div', { className: 'li-glyph' }, 'i'),
          h(
            'div',
            { className: 'li-info' },
            h('strong', { style: { color: '#7dd3fc' } }, '小写 i（头顶圆点）'),
            h('div', { style: { color: '#cbd5e1' } }, '对应键盘上的 [I] 键（上下有横线），用右手中指按，绝不和 l 搞混！')
          )
        )
      ),
      h(
        'div',
        { className: 'modal-actions' },
        h('button', { className: 'btn btn-gold', onClick: onClose }, '🏎️ 记住了，发动引擎出发！')
      )
    )
  );
}

// ==================== 暂停弹窗 ====================
export function renderPauseModal(levelTitle, cb) {
  return h(
    'div',
    { className: 'modal-backdrop' },
    h(
      'div',
      { className: 'modal-card', style: { width: 'min(440px, 92vw)' } },
      h('h2', { className: 'modal-title' }, '⏸ 比赛已暂停'),
      h('p', { className: 'modal-sub' }, levelTitle),
      h(
        'div',
        { className: 'modal-actions', style: { flexDirection: 'column', alignItems: 'stretch' } },
        h('button', { className: 'btn btn-primary', onClick: cb.onResume }, '▶ 继续冲刺 (Esc)'),
        h('button', { className: 'btn', onClick: cb.onTutorial }, '🖐 查看十指指法卡'),
        h('button', { className: 'btn', onClick: cb.onRestart }, '🔄 重新挑战本关'),
        h('button', { className: 'btn', onClick: cb.onBackMenu }, '🗺️ 返回赛区地图')
      )
    )
  );
}

// ==================== 结算成绩弹窗 ====================
export function renderResultModal(result, reward, level, cb) {
  const isEndless = result.mode === 'endless';
  const isDrill = result.mode === 'drill';
  const title = isEndless
    ? '⚡ 无尽极速拉力战报！'
    : isDrill
    ? '🔧 维修站错题特训完成！'
    : result.won
    ? level.isBoss
      ? '🏆 击败大关 BOSS，王者加冕！'
      : '🏁 冲线夺冠！表现太棒了！'
    : '💪 对手抢先冲线啦，再来一局！';

  const sub = isEndless
    ? `累计疾驰 ${result.distanceMeters} 米，攻克 ${result.completedWords} 道极速题！`
    : isDrill
    ? '易错键已经加固完毕，快回赛道再创佳绩吧！'
    : result.won
    ? `${level.id} ${level.name} 通关成功！`
    : '别气馁，输了不扣分不扣金币，还可以去维修站专练打错的键！';

  const nextId = result.mode === 'campaign' ? getNextLevelId(level.id) : null;
  const accPct = Math.round(result.accuracy * 100);

  return h(
    'div',
    { className: 'modal-backdrop' },
    h(
      'div',
      { className: 'modal-card' },
      h('h2', { className: 'modal-title' }, title),
      h('p', { className: 'modal-sub' }, sub),
      !isEndless
        ? h('div', { className: 'result-stars' }, renderStars(result.stars, 3))
        : null,
      h(
        'div',
        { style: { textAlign: 'center', marginBottom: '12px' } },
        h('span', { className: 'pill coin-pill', style: { fontSize: '16px', padding: '7px 18px' } }, `+ 🪙 ${reward.earnedCoins} 金币`)
      ),
      h(
        'div',
        { className: 'result-stats-grid' },
        h('div', { className: 'stat-box' }, h('div', { className: 'stat-box-val' }, `${accPct}%`), h('div', { className: 'stat-box-label' }, '正确率')),
        h('div', { className: 'stat-box' }, h('div', { className: 'stat-box-val' }, result.kps.toFixed(1)), h('div', { className: 'stat-box-label' }, '速度 (键/秒)')),
        h('div', { className: 'stat-box' }, h('div', { className: 'stat-box-val' }, String(result.maxStreak)), h('div', { className: 'stat-box-label' }, '最高连击')),
        h('div', { className: 'stat-box' }, h('div', { className: 'stat-box-val' }, `${result.overdriveCount}次`), h('div', { className: 'stat-box-label' }, '涡轮氮气'))
      ),
      result.topMistakeKeys && result.topMistakeKeys.length > 0
        ? h(
            'div',
            {
              style: {
                background: 'rgba(239,68,68,0.14)',
                border: '1px solid rgba(248,113,113,0.4)',
                borderRadius: '14px',
                padding: '10px 14px',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                flexWrap: 'wrap',
              },
            },
            h(
              'span',
              {},
              '🔧 本局易错键：',
              result.topMistakeKeys.map((m) => `[${m.key.toUpperCase()} / ${m.key}] (${m.count}次)`).join('  ')
            ),
            h('button', { className: 'btn btn-sm', onClick: cb.onDrill }, '立即去维修站专练')
          )
        : null,
      h(
        'div',
        { className: 'modal-actions' },
        result.won && nextId
          ? h('button', { className: 'btn btn-gold', onClick: () => cb.onNextLevel(nextId) }, `下一关 (${nextId}) →`)
          : null,
        h('button', { className: 'btn btn-primary', onClick: cb.onRetry }, '🔄 再跑一局'),
        h('button', { className: 'btn', onClick: cb.onGarage }, '🚗 3D 改装车库'),
        h('button', { className: 'btn', onClick: cb.onMenu }, '🗺️ 回赛区地图')
      )
    )
  );
}

// ==================== 设置弹窗 ====================
export function renderSettingsModal(store, cb) {
  const s = store.data.settings;
  const rows = [
    { key: 'sfx', title: '赛车与按键音效', desc: '按键提示音、氮气加速、换挡与冲线音效' },
    { key: 'engineSound', title: '实时合成引擎声浪', desc: '随迈速表转速自动变化的发动机轰鸣声' },
    { key: 'speech', title: '英文单词自动朗读', desc: '在海滨高速英文关自动读出当前单词发音' },
    { key: 'showKeyboard', title: '底部彩色十指指法小键盘', desc: '高亮提示下一个按键与对应手指颜色' },
    { key: 'unlockAll', title: '家长自由选关模式', desc: '立即解锁全部 25 个关卡与无尽极速赛，方便跳级体验' },
  ];

  let confirmReset = false;
  const resetBtn = h('button', { className: 'btn btn-danger btn-sm' }, '🗑️ 重置全部存档');
  resetBtn.addEventListener('click', () => {
    if (!confirmReset) {
      confirmReset = true;
      resetBtn.textContent = '⚠️ 再次点击确认清空金币与进度';
      return;
    }
    cb.onReset();
  });

  return h(
    'div',
    { className: 'modal-backdrop' },
    h(
      'div',
      { className: 'modal-card', style: { width: 'min(520px, 94vw)' } },
      h('h2', { className: 'modal-title' }, '⚙️ 车手与家长设置'),
      h('p', { className: 'modal-sub' }, store.persistent ? '所有进度与改装车辆均自动保存在本机浏览器中。' : '当前浏览器限制了本地存储，本次进度仅在页面打开期间有效。'),
      h(
        'div',
        {},
        rows.map((r) => {
          const sw = h('button', {
            className: `switch ${s[r.key] ? 'on' : ''}`,
            role: 'switch',
            'aria-checked': String(!!s[r.key]),
            onClick: () => {
              const nv = !store.data.settings[r.key];
              cb.onToggle(r.key, nv);
              sw.classList.toggle('on', nv);
              sw.setAttribute('aria-checked', String(nv));
            },
          });
          return h(
            'div',
            { className: 'setting-row' },
            h('div', {}, h('div', { className: 'setting-title' }, r.title), h('div', { className: 'setting-desc' }, r.desc)),
            sw
          );
        })
      ),
      h(
        'div',
        { className: 'modal-actions', style: { justifyContent: 'space-between', marginTop: '20px' } },
        resetBtn,
        h('button', { className: 'btn btn-primary', onClick: cb.onClose }, '完成')
      )
    )
  );
}
