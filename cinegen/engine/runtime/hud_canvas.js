import { CONFIG, resolveColor, clamp, lerp, smoothstep, easeOutCubic, easeOutExpo } from './config.js';

const W = CONFIG.width;
const H = CONFIG.height;
const P = CONFIG.isPortrait;
const C = CONFIG.colors;
const FONT = CONFIG.fonts.display;
const MONO = CONFIG.fonts.mono;

export class CineGenHUD {
  constructor(canvas) {
    this.canvas = canvas;
    this.canvas.width = W;
    this.canvas.height = H;
    this.ctx = canvas.getContext('2d');
  }

  render(state) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, W, H);
    this._drawAtmosphere(ctx);

    const d = state.data || {};
    switch (state.layout) {
      case 'hero_year': this._drawHeroYear(ctx, state, d); break;
      case 'split_compare': this._drawSplitCompare(ctx, state, d); break;
      case 'title_monument': this._drawTitleMonument(ctx, state, d); break;
      case 'milestone_list': this._drawMilestoneList(ctx, state, d); break;
      case 'grid_cards': this._drawGridCards(ctx, state, d); break;
      case 'impact_chart_bar': this._drawImpactChartBar(ctx, state, d); break;
      case 'impact_chart_line': this._drawImpactChartLine(ctx, state, d); break;
      case 'hero_stat_card': this._drawHeroStatCard(ctx, state, d); break;
      case 'terminal_demo': this._drawTerminalDemo(ctx, state, d); break;
      case 'metric_stack': this._drawMetricStack(ctx, state, d); break;
      case 'timeline_ribbon': this._drawTimelineRibbon(ctx, state, d); break;
      case 'finale_title': this._drawFinaleTitle(ctx, state, d); break;
      default: this._drawHeroYear(ctx, state, d); break;
    }

    if (state.glitchAmount > 0.04) this._drawGlitch(ctx, state);
    this._drawCinemaFrame(ctx, state);
    this._drawSubtitle(ctx, state);

    if (state.impactFlash > 0.04) {
      ctx.save();
      ctx.fillStyle = `rgba(255, 250, 240, ${(state.impactFlash * 0.24).toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    const fadeIn = 1 - smoothstep(0.0, 0.65, state.t);
    const fadeOut = smoothstep(state.duration - 1.8, state.duration - 0.12, state.t);
    const blackAlpha = Math.max(fadeIn, fadeOut);
    if (blackAlpha > 0.002) {
      ctx.fillStyle = `rgba(2, 4, 10, ${blackAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  // ─── 通用工具方法 ───
  _rgba(colorToken, a) {
    const hex = resolveColor(colorToken).replace('#', '');
    const n = parseInt(hex, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  _glassPanel(ctx, x, y, w, h, accentToken = 'primary', alpha = 1) {
    const accent = resolveColor(accentToken);
    ctx.save();
    ctx.globalAlpha *= alpha;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 14);
    const grad = ctx.createLinearGradient(x, y, x + w, y + h);
    grad.addColorStop(0, 'rgba(6, 12, 26, 0.85)');
    grad.addColorStop(1, 'rgba(10, 16, 32, 0.74)');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = this._rgba(accent, 0.44);
    ctx.stroke();

    const bar = ctx.createLinearGradient(x, y, x + w * 0.65, y);
    bar.addColorStop(0, accent);
    bar.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = bar;
    ctx.fillRect(x + 2, y, w * 0.65, 3);

    const L = 14;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y + L); ctx.lineTo(x, y); ctx.lineTo(x + L, y);
    ctx.moveTo(x + w - L, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w, y + L);
    ctx.moveTo(x, y + h - L); ctx.lineTo(x, y + h); ctx.lineTo(x + L, y + h);
    ctx.moveTo(x + w - L, y + h); ctx.lineTo(x + w, y + h); ctx.lineTo(x + w, y + h - L);
    ctx.stroke();
    ctx.restore();
  }

  _pill(ctx, x, y, text, colorToken = 'primary', fontSize = 19) {
    const col = resolveColor(colorToken);
    ctx.save();
    ctx.font = `700 ${fontSize}px ${FONT}`;
    const tw = ctx.measureText(text).width;
    const pw = tw + 28;
    const ph = fontSize + 16;
    ctx.beginPath();
    ctx.roundRect(x, y, pw, ph, ph / 2);
    ctx.fillStyle = this._rgba(col, 0.16);
    ctx.fill();
    ctx.lineWidth = 1.4;
    ctx.strokeStyle = this._rgba(col, 0.72);
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(text, x + 14, y + ph / 2 + 1);
    ctx.restore();
    return pw;
  }

  _glowText(ctx, text, x, y, font, colorToken = '#ffffff', glowToken = 'primary', blur = 22, align = 'center', maxWidth) {
    ctx.save();
    ctx.font = font;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.shadowColor = resolveColor(glowToken);
    ctx.shadowBlur = blur;
    ctx.fillStyle = resolveColor(colorToken);
    if (maxWidth) ctx.fillText(text, x, y, maxWidth);
    else ctx.fillText(text, x, y);
    ctx.restore();
  }

  _wrapLines(ctx, text, maxW, maxLines = 3) {
    // 中英混排智能分词：汉字逐字可断，英文单词与模型名（如 Agent / GLM-5 / NotePin）保持完整不拆断
    const tokens = String(text || '').match(/[A-Za-z0-9._+-]+|\s+|./g) || [];
    const lines = [];
    let cur = '';
    for (const tk of tokens) {
      const test = cur + tk;
      if (lines.length < maxLines - 1 && ctx.measureText(test).width > maxW && cur.trim().length > 0) {
        lines.push(cur.trimEnd());
        cur = tk.trimStart();
      } else {
        cur = test;
      }
    }
    if (cur.trim().length > 0) lines.push(cur.trim());
    return lines.length > 0 ? lines : [String(text || '')];
  }

  _drawAtmosphere(ctx) {
    const topG = ctx.createLinearGradient(0, 0, 0, P ? 220 : 180);
    topG.addColorStop(0, 'rgba(3, 6, 14, 0.8)');
    topG.addColorStop(1, 'rgba(3, 6, 14, 0)');
    ctx.fillStyle = topG;
    ctx.fillRect(0, 0, W, P ? 220 : 180);

    const botH = P ? 360 : 230;
    const botG = ctx.createLinearGradient(0, H - botH, 0, H);
    botG.addColorStop(0, 'rgba(3, 6, 14, 0)');
    botG.addColorStop(1, 'rgba(3, 6, 14, 0.9)');
    ctx.fillStyle = botG;
    ctx.fillRect(0, H - botH, W, botH);

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.014)';
    for (let y = CONFIG.letterbox; y < H - CONFIG.letterbox; y += 6) ctx.fillRect(0, y, W, 1);
    ctx.restore();
  }

  _drawGlitch(ctx, state) {
    const g = state.glitchAmount;
    ctx.save();
    for (let i = 0; i < 9; i++) {
      const y = ((Math.sin(state.t * 47 + i * 19.3) * 0.5 + 0.5) * (H - 200)) + 90;
      const h = 4 + (i % 4) * 9 * g;
      ctx.fillStyle = i % 2 === 0 ? this._rgba('primary', 0.22 * g) : this._rgba('danger', 0.22 * g);
      ctx.fillRect(Math.sin(state.t * 110 + i * 7) * 80 * g, y, W, h);
    }
    ctx.restore();
  }

  _drawCinemaFrame(ctx, state) {
    const lb = CONFIG.letterbox;
    ctx.save();
    ctx.fillStyle = 'rgba(3, 5, 11, 0.94)';
    ctx.fillRect(0, 0, W, lb);
    ctx.fillRect(0, H - lb, W, lb);

    const lineGrad = ctx.createLinearGradient(0, 0, W, 0);
    lineGrad.addColorStop(0, this._rgba('primary', 0.68));
    lineGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.25)');
    lineGrad.addColorStop(1, this._rgba('secondary', 0.68));
    ctx.fillStyle = lineGrad;
    ctx.fillRect(0, lb - 1, W, 1.5);

    ctx.fillStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.fillRect(0, H - lb, W, 3);
    const progGrad = ctx.createLinearGradient(0, 0, W * state.progress, 0);
    progGrad.addColorStop(0, C.primary);
    progGrad.addColorStop(0.5, '#818cf8');
    progGrad.addColorStop(1, C.secondary);
    ctx.fillStyle = progGrad;
    ctx.fillRect(0, H - lb, W * state.progress, 3);

    const pulse = 0.55 + 0.45 * Math.sin(state.t * 4.5);
    ctx.beginPath();
    ctx.arc(38, lb / 2, 5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 77, 94, ${pulse.toFixed(2)})`;
    ctx.fill();

    ctx.font = `600 ${P ? 16 : 15}px ${MONO}`;
    ctx.fillStyle = '#94a3b8';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(CONFIG.spec.brandLeft || 'CINEGEN', 56, lb / 2 + 1, P ? 580 : 520);

    const mm = String(Math.floor(state.t / 60)).padStart(2, '0');
    const ss = String(Math.floor(state.t % 60)).padStart(2, '0');
    const ff = String(Math.floor((state.t % 1) * CONFIG.fps)).padStart(2, '0');
    ctx.textAlign = 'right';
    ctx.fillStyle = '#cbd5e1';
    ctx.fillText(`TC ${mm}:${ss}:${ff} · ${String(state.actIndex + 1).padStart(2, '0')}/${String(state.actTotal).padStart(2, '0')}`, W - 36, lb / 2 + 1);

    if (!P) {
      ctx.font = `700 17px ${FONT}`;
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(state.actName, W / 2, lb / 2 + 1);
    } else {
      // 竖屏：章节名悬浮于顶栏正下方居中
      ctx.font = `700 22px ${FONT}`;
      const tw = ctx.measureText(state.actName).width;
      const bw = Math.min(W - 120, tw + 44);
      ctx.beginPath();
      ctx.roundRect((W - bw) / 2, lb + 18, bw, 42, 21);
      ctx.fillStyle = 'rgba(6, 12, 26, 0.72)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
      ctx.stroke();
      ctx.fillStyle = '#e2e8f0';
      ctx.textAlign = 'center';
      ctx.fillText(state.actName, W / 2, lb + 40, bw - 24);
    }

    ctx.font = `500 ${P ? 14 : 13}px ${MONO}`;
    ctx.fillStyle = 'rgba(148, 163, 184, 0.52)';
    ctx.textAlign = 'left';
    ctx.fillText(CONFIG.spec.brandBottomLeft || '', 36, H - lb / 2 + 1, P ? 560 : 880);
    ctx.textAlign = 'right';
    ctx.fillText(CONFIG.spec.brandBottomRight || '', W - 36, H - lb / 2 + 1, P ? 420 : 600);
    ctx.restore();
  }

  _drawSubtitle(ctx, state) {
    if (state.subtitleAlpha < 0.02 || !state.subtitle) return;
    ctx.save();
    ctx.globalAlpha = state.subtitleAlpha;
    const fSize = P ? 33 : 30;
    ctx.font = `600 ${fSize}px ${FONT}`;
    const maxW = P ? W - 120 : W - 260;
    const lines = P ? this._wrapLines(ctx, state.subtitle, maxW, 3) : [state.subtitle];
    const lineH = fSize + 14;
    const maxLineW = Math.min(maxW, Math.max(...lines.map((l) => ctx.measureText(l).width)));
    const boxW = maxLineW + (P ? 56 : 72);
    const boxH = lines.length * lineH + 22;
    const x = (W - boxW) / 2;
    const y = H - CONFIG.letterbox - boxH - (P ? 36 : 18);

    ctx.beginPath();
    ctx.roundRect(x, y, boxW, boxH, 12);
    ctx.fillStyle = 'rgba(4, 8, 18, 0.8)';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.26)';
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.9)';
    ctx.shadowBlur = 8;
    ctx.fillStyle = '#f8fafc';
    lines.forEach((ln, i) => {
      ctx.fillText(ln, W / 2, y + 12 + lineH * (i + 0.5), maxW);
    });
    ctx.restore();
  }

  // ─── 模板 1: hero_year ───
  _drawHeroYear(ctx, state, d) {
    const p = state.sceneProgress;
    const a = smoothstep(0, 0.18, p) * (1 - smoothstep(0.88, 1, p));
    const sc = lerp(0.92, 1.04, easeOutCubic(p));
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(W / 2, P ? H * 0.48 : H / 2 - 40);
    ctx.scale(sc, sc);
    const accent = d.accent || 'primary';
    this._glowText(ctx, d.headline || '2026', 0, -48, `900 ${P ? 148 : 176}px ${MONO}`, '#ffffff', accent, 42, 'center', W - 120);
    if (d.kicker) this._glowText(ctx, d.kicker, 0, 68, `700 ${P ? 28 : 34}px ${MONO}`, accent, 'blue', 18, 'center', W - 120);
    if (d.sub) {
      ctx.font = `500 ${P ? 26 : 24}px ${FONT}`;
      ctx.fillStyle = '#cbd5e1';
      ctx.textAlign = 'center';
      ctx.fillText(d.sub, 0, 126, W - 120);
    }
    ctx.restore();
  }

  // ─── 模板 2: split_compare ───
  _drawSplitCompare(ctx, state, d) {
    const p = state.sceneProgress;
    const leftIn = easeOutExpo(clamp(p * 3.0));
    const rightIn = easeOutExpo(clamp((p - 0.22) * 3.0));
    const left = d.left || {};
    const right = d.right || {};

    const drawCard = (card, x, y, w, h, prog, defAccent) => {
      const ac = card.accent || defAccent;
      ctx.save();
      ctx.globalAlpha = prog;
      this._glassPanel(ctx, x, y, w, h, ac);
      if (card.badge) this._pill(ctx, x + 36, y + 36, card.badge, ac, P ? 21 : 19);
      this._glowText(ctx, card.title || '', x + 36, y + (P ? 142 : 144), `900 ${P ? 52 : 60}px ${FONT}`, '#ffffff', ac, 26, 'left', w - 72);
      if (card.counterTarget) {
        const val = Math.floor(lerp(0, card.counterTarget, easeOutCubic(clamp((p - 0.25) * 1.9))));
        const txt = `${card.counterPrefix || ''}${val.toLocaleString('en-US')}${card.counterSuffix || ''}`;
        this._glowText(ctx, txt, x + 36, y + (P ? 228 : 238), `900 ${P ? 60 : 66}px ${MONO}`, ac, ac, 22, 'left', w - 72);
        ctx.font = `600 ${P ? 24 : 23}px ${FONT}`;
        ctx.fillStyle = '#cbd5e1';
        ctx.textAlign = 'left';
        ctx.fillText(card.note || '', x + 36, y + (P ? 302 : 312), w - 72);
      } else {
        ctx.font = `600 ${P ? 26 : 24}px ${FONT}`;
        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'left';
        ctx.fillText(card.line1 || '', x + 36, y + (P ? 224 : 220), w - 72);
        ctx.font = `500 ${P ? 23 : 22}px ${FONT}`;
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(card.line2 || '', x + 36, y + (P ? 276 : 275), w - 72);
        if (card.line3) ctx.fillText(card.line3, x + 36, y + (P ? 326 : 326), w - 72);
        if (card.showBar) {
          ctx.fillStyle = this._rgba(ac, 0.26);
          ctx.fillRect(x + 36, y + h - 56, w - 72, 6);
          ctx.fillStyle = resolveColor(ac);
          ctx.fillRect(x + 36, y + h - 56, (w - 72) * prog, 6);
        }
      }
      ctx.restore();
    };

    if (d.topHeadline) {
      ctx.save();
      ctx.globalAlpha = leftIn;
      this._glowText(ctx, d.topHeadline, W / 2, P ? 215 : 165, `900 ${P ? 54 : 66}px ${FONT}`, '#ffffff', 'secondary', 28, 'center', W - 100);
      ctx.restore();
    }

    if (P) {
      const cw = W - 112;
      drawCard(left, 56, d.topHeadline ? 460 : 410, cw, 390, leftIn, 'danger');
      drawCard(right, 56, d.topHeadline ? 920 : 880, cw, 390, rightIn, 'primary');
    } else {
      const cy = d.topHeadline ? 290 : 285;
      const ch = d.topHeadline ? 320 : 390;
      const cw = d.topHeadline ? 580 : 740;
      const pad = d.topHeadline ? 90 : 130;
      drawCard(left, lerp(-120, pad, leftIn), cy, cw, ch, leftIn, 'danger');
      drawCard(right, lerp(W + 60, W - pad - cw, rightIn), cy, cw, ch, rightIn, 'primary');
    }
  }

  // ─── 模板 3: title_monument ───
  _drawTitleMonument(ctx, state, d) {
    const p = state.sceneProgress;
    const a = smoothstep(0, 0.22, p);
    const expand = lerp(0.84, 1.02, easeOutCubic(p));
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(W / 2, P ? H * 0.48 : H / 2 - 36);
    ctx.scale(expand, expand);

    const halo = ctx.createRadialGradient(0, 10, 40, 0, 10, P ? 440 : 520);
    halo.addColorStop(0, 'rgba(3, 7, 18, 0.76)');
    halo.addColorStop(0.65, 'rgba(3, 7, 18, 0.36)');
    halo.addColorStop(1, 'rgba(3, 7, 18, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(-W, -H, W * 2, H * 2);

    const g = ctx.createLinearGradient(-400, 0, 400, 0);
    g.addColorStop(0, C.primary);
    g.addColorStop(0.47, '#ffffff');
    g.addColorStop(0.53, '#ffffff');
    g.addColorStop(1, C.secondary);
    ctx.font = `900 ${P ? 108 : 144}px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = this._rgba('primary', 0.55);
    ctx.shadowBlur = 44;
    ctx.fillStyle = g;
    ctx.fillText(d.title || CONFIG.spec.title, 0, -34, W - 120);

    const bw = lerp(0, P ? 620 : 760, easeOutExpo(clamp(p * 2.2)));
    const lg = ctx.createLinearGradient(-bw / 2, 0, bw / 2, 0);
    lg.addColorStop(0, C.primary); lg.addColorStop(0.5, '#ffffff'); lg.addColorStop(1, C.secondary);
    ctx.fillStyle = lg;
    ctx.fillRect(-bw / 2, 62, bw, 4);

    ctx.shadowBlur = 16;
    ctx.font = `700 ${P ? 28 : 32}px ${FONT}`;
    ctx.fillStyle = '#e2e8f0';
    ctx.fillText(d.subtitle || CONFIG.spec.subtitle || '', 0, 118, W - 120);
    ctx.restore();
  }

  // ─── 模板 4: milestone_list ───
  _drawMilestoneList(ctx, state, d) {
    const p = state.sceneProgress;
    const enter = easeOutExpo(clamp(p * 3.0));
    const accent = d.accent || 'primary';
    const items = d.items || [];
    const side = d.side || 'left';

    const pw = P ? W - 96 : (items.length >= 6 ? 940 : 880);
    const rowH = P ? (items.length >= 6 ? 128 : 144) : (items.length >= 6 ? 100 : 114);
    const headerH = d.subtitle ? 210 : 158;
    const ph = Math.min(P ? 1040 : 792, headerH + items.length * rowH + 28);
    const px = P ? 48 : (side === 'right' ? lerp(W + 60, W - pw - 90, enter) : lerp(-pw - 60, 90, enter));
    const py = P ? 560 : Math.max(96, (H - CONFIG.letterbox - ph - 70) / 2 + 24);

    ctx.save();
    this._glassPanel(ctx, px, py, pw, ph, accent, enter);
    if (d.badge) this._pill(ctx, px + 36, py + 32, d.badge, accent, P ? 20 : 19);
    this._glowText(ctx, d.title || '', px + 36, py + 114, `900 ${P ? 46 : 48}px ${FONT}`, '#ffffff', accent, 24, 'left', pw - 72);
    if (d.subtitle) {
      ctx.font = `500 ${P ? 23 : 21}px ${FONT}`;
      ctx.fillStyle = '#94a3b8';
      ctx.textAlign = 'left';
      ctx.fillText(d.subtitle, px + 36, py + 168, pw - 72);
    }

    items.forEach((it, idx) => {
      const rp = easeOutCubic(clamp((p - 0.06 - idx * 0.11) * 4.0));
      const y = py + headerH + idx * rowH;
      const boxH = rowH - 14;
      const itemCol = resolveColor(it.color || accent);
      ctx.save();
      ctx.globalAlpha = rp;
      ctx.beginPath();
      ctx.roundRect(px + 36, y, pw - 72, boxH, 10);
      ctx.fillStyle = this._rgba(itemCol, 0.09);
      ctx.fill();
      ctx.strokeStyle = this._rgba(itemCol, 0.4);
      ctx.stroke();

      ctx.font = `800 ${P ? 21 : 19}px ${MONO}`;
      ctx.fillStyle = itemCol;
      ctx.textAlign = 'left';
      ctx.fillText(it.tag || '', px + 56, y + 32);

      const titleX = px + (it.tag ? (P ? 195 : 205) : 56);
      ctx.font = `800 ${P ? 26 : 25}px ${FONT}`;
      ctx.fillStyle = '#ffffff';
      ctx.fillText(it.title || '', titleX, y + 32, pw - (titleX - px) - (it.bar ? 185 : 56));

      ctx.font = `500 ${P ? 21 : 19}px ${FONT}`;
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(it.desc || '', px + 56, y + (P ? 74 : 66), pw - 112);

      if (typeof it.bar === 'number') {
        const bw = 130;
        const bx = px + pw - 56 - bw;
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(bx, y + 24, bw, 8);
        ctx.fillStyle = it.barColor ? resolveColor(it.barColor) : itemCol;
        ctx.fillRect(bx, y + 24, bw * clamp(it.bar) * rp, 8);
      }
      ctx.restore();
    });
    ctx.restore();
  }

  // ─── 模板 5: grid_cards ───
  _drawGridCards(ctx, state, d) {
    const p = state.sceneProgress;
    const enter = easeOutExpo(clamp(p * 3.2));
    const accent = d.accent || 'secondary';
    const items = d.items || [];
    const cols = 2;
    const rows = Math.ceil(items.length / cols);

    const pw = P ? W - 96 : 800;
    const ph = P ? 780 : 730;
    const px = P ? 48 : (d.side === 'right' ? lerp(W + 60, W - pw - 100, enter) : lerp(-pw - 60, 100, enter));
    const py = P ? 650 : 130;

    ctx.save();
    this._glassPanel(ctx, px, py, pw, ph, accent, enter);
    if (d.badge) this._pill(ctx, px + 38, py + 36, d.badge, d.badgeColor || accent, P ? 21 : 19);
    this._glowText(ctx, d.title || '', px + 38, py + 124, `900 ${P ? 48 : 52}px ${FONT}`, '#ffffff', accent, 24, 'left', pw - 76);
    if (d.subtitle) {
      ctx.font = `500 ${P ? 24 : 22}px ${FONT}`;
      ctx.fillStyle = '#fcd34d';
      ctx.textAlign = 'left';
      ctx.fillText(d.subtitle, px + 38, py + 178, pw - 76);
    }

    const gap = 18;
    const cellW = (pw - 76 - gap) / cols;
    const cellH = Math.min(165, (ph - 245 - (rows - 1) * gap) / Math.max(1, rows));
    items.forEach((it, idx) => {
      const ip = easeOutCubic(clamp((p - 0.08 - idx * 0.1) * 4.0));
      const bx = px + 38 + (idx % cols) * (cellW + gap);
      const by = py + 225 + Math.floor(idx / cols) * (cellH + gap);
      const col = resolveColor(it.color || accent);
      ctx.save();
      ctx.globalAlpha = ip;
      ctx.beginPath();
      ctx.roundRect(bx, by, cellW, cellH, 12);
      ctx.fillStyle = this._rgba(col, 0.1);
      ctx.fill();
      ctx.strokeStyle = this._rgba(col, 0.45);
      ctx.stroke();

      ctx.font = `800 ${P ? 27 : 25}px ${FONT}`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'left';
      ctx.fillText(it.title || '', bx + 20, by + 44, cellW - 40);
      ctx.font = `500 ${P ? 21 : 19}px ${FONT}`;
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(it.desc || '', bx + 20, by + 88, cellW - 40);
      ctx.restore();
    });
    ctx.restore();
  }

  // ─── 模板 6: impact_chart_bar ───
  _drawImpactChartBar(ctx, state, d) {
    const p = state.sceneProgress;
    const boom = easeOutExpo(clamp(p * 3.8));
    const chartP = easeOutCubic(clamp((p - 0.18) * 2.5));
    const accent = d.accent || 'secondary';
    const bars = d.bars || [
      { label: 'Before', value: 1.0, display: '100%', color: 'danger' },
      { label: 'After', value: 0.08, display: '↓ >90%', color: 'secondary' },
    ];
    const tags = d.bullets || [];

    ctx.save();
    ctx.globalAlpha = boom;
    if (P) {
      if (d.badge) this._pill(ctx, 56, 190, d.badge, accent, 21);
      this._glowText(ctx, d.headline || '', 56, 294, `900 84px ${MONO}`, '#ffffff', accent, 40, 'left', W - 112);
      this._glowText(ctx, d.subtitle || '', 56, 376, `800 32px ${FONT}`, '#fde68a', accent, 18, 'left', W - 112);

      // 中部动态柱状图
      this._glassPanel(ctx, 56, 650, W - 112, 460, accent, clamp(p * 3));
      ctx.font = `700 26px ${FONT}`; ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'left';
      ctx.fillText(d.chartTitle || '', 96, 706, W - 190);
      const baseY = 1020;
      const maxH = 230;
      bars.forEach((b, i) => {
        const bx = 240 + i * 420;
        const bh = Math.max(18, maxH * clamp(b.value) * chartP);
        const col = resolveColor(b.color || accent);
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.roundRect(bx, baseY - bh, 170, bh, [10, 10, 0, 0]); ctx.fill();
        this._glowText(ctx, b.display || '', bx + 85, baseY - bh - 28, `900 38px ${MONO}`, col, col, 18);
        ctx.font = `700 24px ${FONT}`; ctx.fillStyle = '#f1f5f9'; ctx.textAlign = 'center';
        ctx.fillText(b.label || '', bx + 85, baseY + 38);
      });
      ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(100, baseY); ctx.lineTo(W - 100, baseY); ctx.stroke();

      // 下方要点
      tags.forEach((tg, i) => {
        const a = easeOutCubic(clamp((p - 0.12 - i * 0.08) * 4.5));
        ctx.save(); ctx.globalAlpha = a;
        this._glassPanel(ctx, 56, 1148 + i * 114, W - 112, 94, accent);
        ctx.font = `700 28px ${FONT}`; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(`⚡  ${tg}`, 90, 1195 + i * 114, W - 180);
        ctx.restore();
      });
    } else {
      if (d.badge) this._pill(ctx, 120, 118, d.badge, accent, 21);
      this._glowText(ctx, d.headline || '', 120, 224, `900 108px ${MONO}`, '#ffffff', accent, 44, 'left', 1200);
      this._glowText(ctx, d.subtitle || '', 120, 314, `800 38px ${FONT}`, '#fde68a', accent, 22, 'left', 1200);

      this._glassPanel(ctx, 1080, 370, 730, 490, accent, clamp(p * 3));
      ctx.font = `700 23px ${FONT}`; ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'left';
      ctx.fillText(d.chartTitle || '', 1122, 424, 650);
      const baseY = 768;
      const maxH = 265;
      bars.forEach((b, i) => {
        const bx = 1200 + i * 300;
        const bh = Math.max(18, maxH * clamp(b.value) * chartP);
        const col = resolveColor(b.color || accent);
        const gr = ctx.createLinearGradient(0, baseY - bh, 0, baseY);
        gr.addColorStop(0, col); gr.addColorStop(1, this._rgba(col, 0.3));
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.roundRect(bx, baseY - bh, 160, bh, [10, 10, 0, 0]); ctx.fill();
        this._glowText(ctx, b.display || '', bx + 80, baseY - bh - 30, `900 ${i === 1 ? 42 : 30}px ${MONO}`, col, col, 20);
        ctx.font = `700 22px ${FONT}`; ctx.fillStyle = '#f1f5f9'; ctx.textAlign = 'center';
        ctx.fillText(b.label || '', bx + 80, baseY + 34);
      });
      ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(1130, baseY); ctx.lineTo(1760, baseY); ctx.stroke();

      tags.forEach((tg, i) => {
        const a = easeOutCubic(clamp((p - 0.12 - i * 0.08) * 4.5));
        ctx.save(); ctx.globalAlpha = a;
        this._glassPanel(ctx, 120, 410 + i * 116, 620, 92, accent);
        ctx.font = `700 27px ${FONT}`; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(`⚡  ${tg}`, 154, 456 + i * 116, 560);
        ctx.restore();
      });
    }
    ctx.restore();
  }

  // ─── 模板 7: impact_chart_line ───
  _drawImpactChartLine(ctx, state, d) {
    const p = state.sceneProgress;
    const enter = easeOutCubic(clamp(p * 3.2));
    const series = d.series || [];
    const xLabels = d.xLabels || ['T1', 'T2', 'T3', 'T4'];
    const curveP = easeOutCubic(clamp((p - 0.12) * 1.45));

    ctx.save();
    ctx.globalAlpha = enter;

    if (!P && d.leftSummary && d.rightSummary) {
      [
        { box: d.leftSummary, x: 100, c: 'primary' },
        { box: d.rightSummary, x: W - 920, c: 'secondary' },
      ].forEach(({ box, x, c }) => {
        this._glassPanel(ctx, x, 118, 820, 260, c);
        if (box.badge) this._pill(ctx, x + 34, 148, box.badge, c, 18);
        (box.items || []).forEach((t, i) => {
          ctx.font = `700 24px ${FONT}`;
          ctx.fillStyle = c === 'primary' ? '#e0f2fe' : '#fef3c7';
          ctx.textAlign = 'left';
          ctx.fillText(`▪  ${t}`, x + 34 + (i % 2) * 388, 222 + Math.floor(i / 2) * 66, 370);
        });
      });
    }

    const cx = P ? 48 : 240;
    const cy = P ? 650 : 420;
    const cw = P ? W - 96 : 1440;
    const ch = P ? 760 : 460;
    this._glassPanel(ctx, cx, cy, cw, ch, 'accent');
    ctx.font = `800 ${P ? 30 : 28}px ${FONT}`;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText(d.chartTitle || '', cx + 40, cy + 54, cw - 80);

    // 图例
    series.forEach((s, idx) => {
      const col = resolveColor(s.color || (idx === 0 ? 'primary' : 'secondary'));
      const lx = P ? (cx + 40 + idx * 290) : (cx + cw - 390 + idx * 190);
      const ly = P ? cy + 104 : cy + 44;
      ctx.fillStyle = col;
      ctx.fillRect(lx, ly, 28, 6);
      ctx.font = `700 ${P ? 22 : 19}px ${FONT}`;
      ctx.fillStyle = '#e2e8f0';
      ctx.fillText(s.label || '', lx + 38, ly + 8);
    });

    const gx0 = cx + 70;
    const gx1 = cx + cw - 70;
    const gy0 = cy + ch - 84;
    const gy1 = cy + (P ? 190 : 122);

    ctx.strokeStyle = 'rgba(148,163,184,0.22)'; ctx.lineWidth = 1;
    xLabels.forEach((lb, i) => {
      const x = lerp(gx0, gx1, i / Math.max(1, xLabels.length - 1));
      ctx.beginPath(); ctx.moveTo(x, gy1); ctx.lineTo(x, gy0); ctx.stroke();
      ctx.font = `600 ${P ? 20 : 18}px ${MONO}`; ctx.fillStyle = '#94a3b8'; ctx.textAlign = 'center';
      ctx.fillText(lb, x, gy0 + 34);
    });

    series.forEach((s, idx) => {
      const pts = s.values || [];
      if (pts.length < 2) return;
      const col = resolveColor(s.color || (idx === 0 ? 'primary' : 'secondary'));
      const steps = 120;
      const maxS = Math.floor(steps * curveP);
      if (maxS < 2) return;
      ctx.save();
      ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.shadowColor = col; ctx.shadowBlur = 16;
      ctx.beginPath();
      for (let k = 0; k <= maxS; k++) {
        const u = k / steps;
        const idxF = u * (pts.length - 1);
        const i0 = Math.floor(idxF);
        const i1 = Math.min(pts.length - 1, i0 + 1);
        const val = lerp(pts[i0], pts[i1], idxF - i0);
        const x = lerp(gx0, gx1, u);
        const y = lerp(gy0, gy1, val);
        if (k === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    });

    if (curveP > 0.85 && d.callout) {
      const bw = 360;
      const bx = gx1 - bw - 12;
      const by = gy1 - 24;
      ctx.beginPath(); ctx.roundRect(bx, by, bw, 46, 23);
      ctx.fillStyle = 'rgba(10, 18, 36, 0.9)'; ctx.fill();
      ctx.strokeStyle = C.secondary; ctx.lineWidth = 1.6; ctx.stroke();
      this._glowText(ctx, d.callout, bx + bw / 2, by + 23, `800 24px ${FONT}`, '#fde047', 'secondary', 14, 'center', bw - 20);
    }
    ctx.restore();
  }

  // ─── 模板 8: hero_stat_card ───
  _drawHeroStatCard(ctx, state, d) {
    const p = state.sceneProgress;
    const enter = easeOutExpo(clamp(p * 3.5));
    const accent = d.accent || 'danger';
    const pw = P ? W - 96 : 860;
    const ph = P ? 840 : 720;
    const px = P ? 48 : lerp(-880, 96, enter);
    const py = P ? 680 : 130;

    ctx.save();
    this._glassPanel(ctx, px, py, pw, ph, accent, enter);
    if (d.badge) this._pill(ctx, px + 38, py + 38, d.badge, accent, P ? 22 : 20);
    this._glowText(ctx, d.title || '', px + 38, py + 140, `900 ${P ? 76 : 82}px ${MONO}`, '#ffffff', accent, 34, 'left', pw - 76);
    if (d.subtitle) this._glowText(ctx, d.subtitle, px + 38, py + 216, `800 ${P ? 34 : 36}px ${FONT}`, '#fca5a5', accent, 16, 'left', pw - 76);

    if (d.statTarget !== undefined || d.statText) {
      ctx.beginPath();
      ctx.roundRect(px + 38, py + 266, pw - 76, 152, 12);
      ctx.fillStyle = this._rgba(accent, 0.14); ctx.fill();
      ctx.strokeStyle = this._rgba('secondary', 0.55); ctx.stroke();
      ctx.font = `700 ${P ? 20 : 19}px ${MONO}`; ctx.fillStyle = '#fda4af'; ctx.textAlign = 'left';
      ctx.fillText(d.statLabel || 'METRIC', px + 66, py + 306, pw - 132);
      let statOut = d.statText || '';
      if (typeof d.statTarget === 'number') {
        const cur = Math.floor(lerp(0, d.statTarget, easeOutCubic(clamp((p - 0.1) * 1.8))));
        statOut = `${d.statPrefix || ''}${cur.toLocaleString('en-US')}${d.statSuffix || ''}`;
      }
      this._glowText(ctx, statOut, px + 66, py + 374, `900 ${P ? 68 : 72}px ${MONO}`, 'secondary', 'secondary', 26, 'left', pw - 132);
    }

    const bullets = d.bullets || [];
    const bStart = (d.statTarget !== undefined || d.statText) ? py + 474 : py + 290;
    bullets.forEach((line, i) => {
      const a = easeOutCubic(clamp((p - 0.18 - i * 0.13) * 3.5));
      ctx.save(); ctx.globalAlpha = a;
      ctx.font = `600 ${P ? 26 : 23}px ${FONT}`;
      ctx.fillStyle = '#f1f5f9';
      ctx.textAlign = 'left';
      const wrapped = this._wrapLines(ctx, `▸  ${line}`, pw - 84, 2);
      wrapped.forEach((wl, li) => ctx.fillText(wl, px + 40, bStart + i * (P ? 96 : 66) + li * 34));
      ctx.restore();
    });

    if (d.footerQuote) {
      this._glowText(ctx, d.footerQuote, px + 38, py + ph - 52, `800 ${P ? 34 : 34}px ${FONT}`, '#fde047', accent, 20, 'left', pw - 76);
    }
    ctx.restore();
  }

  // ─── 模板 9: terminal_demo ───
  _drawTerminalDemo(ctx, state, d) {
    const p = state.sceneProgress;
    const enter = easeOutExpo(clamp(p * 3.5));
    const accent = d.accent || 'green';
    const pw = P ? W - 96 : 880;
    const ph = P ? 820 : 720;
    const px = P ? 48 : lerp(-900, 96, enter);
    const py = P ? 690 : 130;

    ctx.save();
    this._glassPanel(ctx, px, py, pw, ph, accent, enter);
    if (d.badge) this._pill(ctx, px + 38, py + 38, d.badge, accent, P ? 22 : 20);
    this._glowText(ctx, d.title || '', px + 38, py + 136, `900 ${P ? 70 : 78}px ${MONO}`, '#ffffff', accent, 32, 'left', pw - 76);
    if (d.subtitle) {
      ctx.font = `700 ${P ? 30 : 30}px ${FONT}`; ctx.fillStyle = '#6ee7b7'; ctx.textAlign = 'left';
      ctx.fillText(d.subtitle, px + 38, py + 206, pw - 76);
    }

    const boxH = P ? 360 : 300;
    ctx.beginPath(); ctx.roundRect(px + 38, py + 252, pw - 76, boxH, 12);
    ctx.fillStyle = 'rgba(2, 6, 16, 0.92)'; ctx.fill();
    ctx.strokeStyle = this._rgba(accent, 0.45); ctx.stroke();

    const logs = d.logs || [];
    logs.forEach((lg, i) => {
      const startP = lg.at ?? (0.08 + i * 0.14);
      if (p < startP) return;
      ctx.save();
      ctx.globalAlpha = smoothstep(startP, startP + 0.08, p);
      ctx.font = `600 ${P ? 21 : 19}px ${MONO}`;
      ctx.fillStyle = resolveColor(lg.color || 'primary');
      ctx.textAlign = 'left';
      ctx.fillText(lg.text || '', px + 60, py + 302 + i * (P ? 58 : 50), pw - 120);
      ctx.restore();
    });

    let pillX = px + 38;
    const pillY = py + 252 + boxH + 34;
    (d.pills || []).forEach((pl) => {
      const w = this._pill(ctx, pillX, pillY, pl.text || pl, pl.color || accent, P ? 20 : 19);
      pillX += w + 14;
    });
    ctx.restore();
  }

  // ─── 模板 10: metric_stack ───
  _drawMetricStack(ctx, state, d) {
    const p = state.sceneProgress;
    const enter = easeOutExpo(clamp(p * 3.5));
    const accent = d.accent || 'secondary';
    const items = d.items || [];
    const pw = P ? W - 96 : 880;
    const ph = P ? 870 : 745;
    const px = P ? 48 : lerp(-900, 96, enter);
    const py = P ? 670 : 120;

    ctx.save();
    this._glassPanel(ctx, px, py, pw, ph, accent, enter);
    if (d.badge) this._pill(ctx, px + 38, py + 36, d.badge, accent, P ? 21 : 20);
    this._glowText(ctx, d.title || '', px + 38, py + 120, `900 ${P ? 46 : 48}px ${FONT}`, '#ffffff', accent, 22, 'left', pw - 76);

    const cardH = P ? 190 : 154;
    const gap = P ? 24 : 22;
    items.forEach((ap, i) => {
      const a = easeOutCubic(clamp((p - 0.1 - i * 0.16) * 3.5));
      const y = py + 180 + i * (cardH + gap);
      const col = resolveColor(ap.color || accent);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.beginPath(); ctx.roundRect(px + 38, y, pw - 76, cardH, 12);
      ctx.fillStyle = this._rgba(col, 0.11); ctx.fill();
      ctx.strokeStyle = this._rgba(col, 0.52); ctx.stroke();

      ctx.font = `900 ${P ? 34 : 32}px ${FONT}`; ctx.fillStyle = '#ffffff'; ctx.textAlign = 'left';
      ctx.fillText(ap.title || '', px + 66, y + 48, pw - 340);

      let statTxt = ap.stat || '';
      if (typeof ap.statTarget === 'number') {
        const cur = lerp(0, ap.statTarget, easeOutCubic(clamp((p - 0.25) * 2.1))).toFixed(ap.decimals ?? 1);
        statTxt = `${ap.statPrefix || ''}${cur}${ap.statSuffix || ''}`;
      }
      this._glowText(ctx, statTxt, px + pw - 66, y + 52, `900 ${P ? 42 : 40}px ${FONT}`, col, col, 18, 'right');

      ctx.font = `500 ${P ? 24 : 21}px ${FONT}`; ctx.fillStyle = '#e2e8f0'; ctx.textAlign = 'left';
      const lines = this._wrapLines(ctx, ap.desc || '', pw - 132, 2);
      lines.forEach((ln, li) => ctx.fillText(ln, px + 66, y + 106 + li * 34));
      ctx.restore();
    });

    if (d.footerQuote) {
      this._glowText(ctx, d.footerQuote, px + 38, py + ph - 44, `800 ${P ? 32 : 34}px ${FONT}`, '#6ee7b7', 'green', 18, 'left', pw - 76);
    }
    ctx.restore();
  }

  // ─── 模板 11: timeline_ribbon ───
  _drawTimelineRibbon(ctx, state, d) {
    const p = state.sceneProgress;
    const a = smoothstep(0, 0.22, p) * (1 - smoothstep(0.86, 1, p));
    const steps = d.steps || ['阶段一', '阶段二', '阶段三'];
    ctx.save();
    ctx.globalAlpha = a;
    if (P) {
      this._glassPanel(ctx, 72, 220, W - 144, 240, 'secondary');
      steps.forEach((st, i) => {
        ctx.font = `800 32px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.fillStyle = i === 0 ? C.primary : (i === 1 ? C.secondary : '#ffffff');
        ctx.fillText(i < steps.length - 1 ? `${st}  ▼` : st, W / 2, 278 + i * 70, W - 200);
      });
    } else {
      this._glassPanel(ctx, 260, 128, 1400, 126, 'secondary');
      const cols = [C.primary, C.secondary, '#ffffff'];
      steps.forEach((st, i) => {
        const x = lerp(490, 1430, i / Math.max(1, steps.length - 1));
        ctx.font = `800 32px ${FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillStyle = cols[i % cols.length];
        ctx.fillText(st, x, 191, 360);
        if (i < steps.length - 1) {
          ctx.fillStyle = '#94a3b8';
          ctx.fillText('━━━▶', (x + lerp(490, 1430, (i + 1) / Math.max(1, steps.length - 1))) / 2, 191);
        }
      });
    }
    ctx.restore();
  }

  // ─── 模板 12: finale_title ───
  _drawFinaleTitle(ctx, state, d) {
    const p = state.sceneProgress;
    const a1 = smoothstep(0.06, 0.3, p);
    const a2 = smoothstep(0.28, 0.54, p);
    const a3 = smoothstep(0.54, 0.76, p);
    const lift = lerp(24, 0, easeOutCubic(clamp(p * 1.6)));
    const cy = P ? 500 : 330;

    ctx.save();
    const bgV = ctx.createRadialGradient(W / 2, cy, 60, W / 2, cy, P ? 480 : 560);
    bgV.addColorStop(0, 'rgba(3, 6, 16, 0.78)');
    bgV.addColorStop(0.55, 'rgba(3, 6, 16, 0.36)');
    bgV.addColorStop(1, 'rgba(3, 6, 16, 0)');
    ctx.fillStyle = bgV;
    ctx.fillRect(0, 0, W, H);

    ctx.globalAlpha = a1;
    this._glowText(ctx, d.kicker || '', W / 2, cy - 106 + lift, `800 ${P ? 44 : 54}px ${FONT}`, '#f1f5f9', 'primary', 20, 'center', W - 100);

    ctx.globalAlpha = a2;
    const g = ctx.createLinearGradient(W / 2 - 440, 0, W / 2 + 440, 0);
    g.addColorStop(0, C.primary); g.addColorStop(0.48, '#ffffff'); g.addColorStop(0.54, '#ffffff'); g.addColorStop(1, C.secondary);
    ctx.font = `900 ${P ? 74 : 94}px ${FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.92)'; ctx.shadowBlur = 28;
    ctx.fillStyle = g;
    ctx.fillText(d.headline || '', W / 2, cy + 14 + lift, W - 100);

    ctx.globalAlpha = a3;
    ctx.shadowBlur = 12;
    ctx.font = `600 ${P ? 20 : 22}px ${MONO}`;
    ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
    ctx.fillText(d.footer || CONFIG.spec.brandBottomRight || '', W / 2, cy + 114, W - 100);
    ctx.restore();
  }
}
