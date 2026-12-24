#!/usr/bin/env node
/**
 * CineGen — 通用 3D 程序化视频生成 CLI
 *
 * 子命令：
 *   init <out.json>        生成可自定义的脚手架视频脚本 JSON
 *   validate <spec.json>   校验脚本字段、模板枚举、时长与排版风险
 *   audio <spec.json>      仅合成旁白 + 配乐混音（支持 --tts-only / --reuse-audio）
 *   keyframes <spec.json>  抽取关键帧 PNG 到 output/<name>-keyframes/ 做视觉质检
 *   render <spec.json>     全自动一键生成 BT.709 1080p MP4（支持 16:9 与 9:16）
 *   preview <spec.json>    生成可离线双击预览的交互网页目录
 */
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url));
const ENGINE_DIR = join(ROOT, 'engine');
const RUNTIME_DIR = join(ENGINE_DIR, 'runtime');
const VENDOR_THREE = join(ROOT, 'vendor', 'three.module.js');

const VALID_BACKDROPS = new Set([
  'neural_web', 'iron_curtain', 'bipolar_pillars', 'cyber_towers',
  'wall_shatter', 'double_helix', 'star_constellation', 'cyber_arena', 'orbital_earth',
]);
const VALID_LAYOUTS = new Set([
  'hero_year', 'split_compare', 'title_monument', 'milestone_list', 'grid_cards',
  'impact_chart_bar', 'impact_chart_line', 'hero_stat_card', 'terminal_demo',
  'metric_stack', 'timeline_ribbon', 'finale_title',
]);
const VALID_MOODS = new Set([
  'ominous_pulse', 'ticking_tension', 'epic_breakthrough',
  'symphonic_clash', 'cyber_drive', 'sunrise_finale',
]);
const VALID_SFX = new Set(['boom', 'braam', 'shatter', 'riser', 'riser_hit', 'glitch', 'whoosh', 'spark']);

const argv = process.argv.slice(2);
const cmd = argv[0];

function usage() {
  console.log(`CineGen — 通用 3D 程序化视频生成工具链

用法：
  node cinegen/cli.mjs init <out.json> [--title "片名"] [--aspect 16:9|9:16]
  node cinegen/cli.mjs validate <spec.json>
  node cinegen/cli.mjs audio <spec.json> [--tts-only] [--voice-mode edge|say|none] [--voice <name>]
  node cinegen/cli.mjs keyframes <spec.json> [--aspect 16:9|9:16] [--all-scenes] [--voice-mode none|edge|say] [--reuse-audio]
  node cinegen/cli.mjs render <spec.json> [--out output/video.mp4] [--aspect 16:9|9:16] [--fps 30] [--crf 20] [--voice-mode edge|say|none] [--voice <name>] [--reuse-audio]
  node cinegen/cli.mjs preview <spec.json> [--aspect 16:9|9:16] [--reuse-audio]`);
}

function getOpt(flag, fallback = '') {
  const i = argv.indexOf(flag);
  return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[i + 1] : fallback;
}
function hasFlag(flag) { return argv.includes(flag); }

function runChecked(bin, args, label) {
  const res = spawnSync(bin, args, { stdio: 'inherit' });
  if (res.error) throw res.error;
  if (res.status !== 0) throw new Error(`${label} failed with exit code ${res.status}`);
}

function findEsbuild() {
  if (process.env.ESBUILD) return { bin: process.env.ESBUILD, prefix: [] };
  const npxDir = join(homedir(), '.npm', '_npx');
  if (existsSync(npxDir)) {
    for (const d of readdirSync(npxDir)) {
      const cand = join(npxDir, d, 'node_modules', '@esbuild', 'darwin-arm64', 'bin', 'esbuild');
      if (existsSync(cand)) return { bin: cand, prefix: [] };
      const cand2 = join(npxDir, d, 'node_modules', 'esbuild', 'bin', 'esbuild');
      if (existsSync(cand2)) return { bin: cand2, prefix: [] };
    }
  }
  return { bin: 'npx', prefix: ['--yes', 'esbuild@0.25.12'] };
}

function validateSpec(specPath) {
  const raw = readFileSync(specPath, 'utf-8');
  const spec = JSON.parse(raw);
  const errors = [];
  const warnings = [];

  if (!spec.title) errors.push('缺少顶层 title');
  if (spec.aspect && !['16:9', '9:16'].includes(spec.aspect)) errors.push(`不支持的 aspect: ${spec.aspect}`);
  if (!Array.isArray(spec.acts) || spec.acts.length === 0) errors.push('acts 必须为非空数组');
  if (!Array.isArray(spec.scenes) || spec.scenes.length === 0) errors.push('scenes 必须为非空数组');

  const actIds = new Set();
  (spec.acts || []).forEach((a, i) => {
    if (a.id === undefined) errors.push(`acts[${i}] 缺少 id`);
    actIds.add(a.id);
    if (a.musicMood && !VALID_MOODS.has(a.musicMood)) errors.push(`acts[${i}] 未知 musicMood: ${a.musicMood}`);
  });

  let estSec = 0;
  (spec.scenes || []).forEach((s, i) => {
    const label = s.id || `scenes[${i}]`;
    if (!actIds.has(s.act)) errors.push(`${label} 引用了未定义的 act: ${s.act}`);
    if (!VALID_BACKDROPS.has(s.backdrop)) errors.push(`${label} 未知 backdrop: ${s.backdrop}`);
    if (!VALID_LAYOUTS.has(s.layout)) errors.push(`${label} 未知 layout: ${s.layout}`);
    (s.sfx || []).forEach((fx) => {
      if (!VALID_SFX.has(fx.type)) errors.push(`${label} 未知 sfx.type: ${fx.type}`);
    });
    if ((s.subtitle || '').length > 68) warnings.push(`${label} 字幕超过 68 字，建议精简以保证观影清晰度`);
    const speechEst = Math.max(2.6, (s.tts || s.subtitle || '').length / 4.2);
    estSec += (s.preGap ?? 0.65) + speechEst + (s.postHold ?? 0.7);
  });

  if (errors.length > 0) {
    console.error('[INVALID] 发现以下脚本错误：');
    errors.forEach((e) => console.error(`  ✗ ${e}`));
    process.exit(1);
  }
  if (warnings.length > 0) {
    console.warn('[WARN] 排版建议：');
    warnings.forEach((w) => console.warn(`  ! ${w}`));
  }
  console.log(`[OK] ${basename(specPath)} 校验通过：${spec.acts.length} 幕 / ${spec.scenes.length} 分镜 / 预计总长 ~${Math.round(estSec)}s`);
  return spec;
}

function jobDirFor(specPath) {
  const slug = basename(specPath, '.json').replace(/[^a-zA-Z0-9_-]/g, '_');
  return join(ROOT, '.work', slug);
}

function buildAudio(specPath, workdir, spec, opts) {
  const args = [
    join(ENGINE_DIR, 'build_audio.py'),
    '--spec', specPath,
    '--workdir', workdir,
    '--aspect', opts.aspect,
    '--fps', String(opts.fps),
  ];
  if (opts.voiceMode) args.push('--voice-mode', opts.voiceMode);
  if (opts.voice) args.push('--voice', opts.voice);
  if (opts.rate) args.push('--rate', opts.rate);
  if (opts.pitch) args.push('--pitch', opts.pitch);
  if (opts.ttsOnly) args.push('--tts-only');
  if (opts.reuseAudio) args.push('--reuse-audio');
  runChecked('python3', args, 'build_audio.py');
}

function bundleRuntime(workdir) {
  copyFileSync(join(RUNTIME_DIR, 'index.html'), join(workdir, 'index.html'));
  copyFileSync(join(RUNTIME_DIR, 'styles.css'), join(workdir, 'styles.css'));
  const esb = findEsbuild();
  const args = [
    ...esb.prefix,
    join(RUNTIME_DIR, 'main.js'),
    '--bundle', '--format=iife', '--minify', '--target=es2020',
    `--alias:three=${VENDOR_THREE}`,
    `--alias:cinegen-job=${join(workdir, 'spec_bundle.js')}`,
    `--outfile=${join(workdir, 'bundle.js')}`,
    '--log-level=warning',
  ];
  runChecked(esb.bin, args, 'esbuild');
}

function cmdInit() {
  const outArg = argv[1];
  if (!outArg) { console.error('请指定输出路径，例如：node cinegen/cli.mjs init my-video.json'); process.exit(1); }
  const outPath = resolve(outArg);
  const title = getOpt('--title', '未命名科技大片');
  const aspect = getOpt('--aspect', '16:9');
  const template = {
    title,
    subtitle: '由 CineGen 程序化 3D 引擎自动生成',
    aspect,
    fps: 30,
    brandLeft: 'CINEGEN // 3D CHRONICLE',
    brandBottomLeft: title.toUpperCase(),
    brandBottomRight: 'GENERATED WITH CINEGEN',
    voice: { mode: 'edge', name: 'zh-CN-YunjianNeural', rate: '+6%', pitch: '-3Hz' },
    palette: { primary: '#22D3EE', secondary: '#FFB020', danger: '#FF4D5E', accent: '#A78BFA' },
    acts: [
      { id: 0, name: '序幕 · 破晓', musicMood: 'ominous_pulse' },
      { id: 1, name: '高潮 · 颠覆', musicMood: 'epic_breakthrough' },
      { id: 2, name: '尾声 · 未来', musicMood: 'sunrise_finale' },
    ],
    scenes: [
      {
        id: 's01', act: 0, preGap: 0.9, postHold: 1.4,
        backdrop: 'bipolar_pillars', layout: 'title_monument',
        tts: `${title}，一场改写未来的技术革命，现在开始。`,
        subtitle: `${title}——改写未来的技术革命，现在开始。`,
        sfx: [{ offset: 'end+0.2', type: 'braam', strength: 0.95 }],
        data: { title, subtitle: '3D 程序化电影级叙事模板' },
      },
      {
        id: 's02', act: 1, preGap: 0.5, postHold: 0.9,
        backdrop: 'wall_shatter', layout: 'impact_chart_bar',
        tts: '当旧壁垒被击碎，效率迎来十倍级跃迁，全新时代由此开启。',
        subtitle: '旧壁垒被彻底击碎，效率迎来 10 倍级跃迁。',
        sfx: [{ offset: -0.25, type: 'shatter', strength: 1.0 }],
        data: {
          badge: '关键拐点',
          headline: '10X LEAP',
          subtitle: '成本断崖下降 · 效率指数跃升',
          chartTitle: '新旧范式对比（示意）',
          bars: [
            { label: '传统方案', value: 1.0, display: '100%', color: 'danger' },
            { label: '新一代引擎', value: 0.1, display: '↓ 90%', color: 'secondary' },
          ],
          bullets: ['核心突破点一', '核心突破点二', '核心突破点三'],
        },
      },
      {
        id: 's03', act: 2, preGap: 0.7, postHold: 3.4,
        backdrop: 'orbital_earth', backdropOptions: { sunrise: true }, layout: 'finale_title',
        tts: '这不是终点，真正的未来，才刚刚开始。',
        subtitle: '这不是终点，真正的未来，才刚刚开始。',
        sfx: [{ offset: 'end+0.3', type: 'braam', strength: 0.9 }],
        data: { kicker: title, headline: '新的纪元，才刚刚开始', footer: 'GENERATED WITH CINEGEN' },
      },
    ],
  };
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, JSON.stringify(template, null, 2), 'utf-8');
  console.log(`[INIT] 已生成脚本模板: ${outPath}`);
}

try {
  if (!cmd || cmd === '-h' || cmd === '--help') { usage(); process.exit(0); }
  if (cmd === 'init') { cmdInit(); process.exit(0); }

  const specArg = argv[1];
  if (!specArg) { console.error('缺少 <spec.json> 参数'); usage(); process.exit(1); }
  const specPath = resolve(specArg);
  const spec = validateSpec(specPath);
  if (cmd === 'validate') process.exit(0);

  const aspect = getOpt('--aspect', spec.aspect || '16:9');
  const fps = parseInt(getOpt('--fps', String(spec.fps || 30)), 10);
  const crf = getOpt('--crf', '20');
  const width = aspect === '9:16' ? 1080 : 1920;
  const height = aspect === '9:16' ? 1920 : 1080;
  const workdir = jobDirFor(specPath);
  mkdirSync(workdir, { recursive: true });

  const audioOpts = {
    aspect,
    fps,
    voiceMode: getOpt('--voice-mode', hasFlag('--music-only') ? 'none' : ''),
    voice: getOpt('--voice', ''),
    rate: getOpt('--rate', ''),
    pitch: getOpt('--pitch', ''),
    ttsOnly: hasFlag('--tts-only'),
    reuseAudio: hasFlag('--reuse-audio'),
  };

  if (cmd === 'audio') {
    buildAudio(specPath, workdir, spec, audioOpts);
    process.exit(0);
  }

  buildAudio(specPath, workdir, spec, audioOpts);
  bundleRuntime(workdir);

  if (cmd === 'preview') {
    console.log(`[PREVIEW] 交互网页已生成，可直接在浏览器打开：\n  file://${join(workdir, 'index.html')}`);
    process.exit(0);
  }

  if (cmd === 'keyframes') {
    const slug = basename(specPath, '.json');
    const kfDir = getOpt('--out', join(ROOT, 'output', `${slug}-${aspect.replace(':', 'x')}-keyframes`));
    const args = [
      join(ENGINE_DIR, 'render_cdp.mjs'),
      '--workdir', workdir,
      '--keyframes',
      '--keyframes-dir', kfDir,
      '--width', String(width),
      '--height', String(height),
    ];
    if (hasFlag('--all-scenes')) args.push('--all-scenes');
    runChecked('node', args, 'render_cdp.mjs --keyframes');
    console.log(`[KEYFRAMES] 输出目录: ${kfDir}`);
    process.exit(0);
  }

  if (cmd === 'render') {
    const slug = basename(specPath, '.json');
    const defaultOut = join(ROOT, 'output', `${slug}-${aspect.replace(':', 'x')}.mp4`);
    const outMp4 = resolve(getOpt('--out', defaultOut));
    runChecked('node', [
      join(ENGINE_DIR, 'render_cdp.mjs'),
      '--workdir', workdir,
      '--out', outMp4,
      '--width', String(width),
      '--height', String(height),
      '--fps', String(fps),
      '--crf', String(crf),
    ], 'render_cdp.mjs');
    process.exit(0);
  }

  console.error(`未知命令: ${cmd}`);
  usage();
  process.exit(1);
} catch (err) {
  console.error('[CINEGEN ERROR]', err && err.message ? err.message : err);
  process.exit(1);
}
