#!/usr/bin/env node
/**
 * CineGen 无头 Chrome CDP 逐帧渲染器 → FFmpeg BT.709 MP4 管道封装
 * 内置零依赖 RFC6455 原生 WebSocket 客户端，在 Node 18/20/22 上无需 --experimental-websocket 直接可用。
 */
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { connect as netConnect } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

// ── 轻量零依赖 RFC6455 WebSocket 客户端（完整支持 64-bit 超大图像帧与分片重组） ──
class MinimalWebSocket {
  constructor(wsUrl) {
    const u = new URL(wsUrl);
    this.host = u.hostname;
    this.port = Number(u.port || 80);
    this.path = `${u.pathname}${u.search}`;
    this.buf = Buffer.alloc(0);
    this.upgraded = false;
    this.fragChunks = [];
    this.onopen = null;
    this.onmessage = null;
    this.onerror = null;

    this.sock = netConnect(this.port, this.host, () => {
      const key = randomBytes(16).toString('base64');
      const req = [
        `GET ${this.path} HTTP/1.1`,
        `Host: ${this.host}:${this.port}`,
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Sec-WebSocket-Key: ${key}`,
        'Sec-WebSocket-Version: 13',
        '', '',
      ].join('\r\n');
      this.sock.write(req);
    });

    this.sock.on('data', (chunk) => this._onData(chunk));
    this.sock.on('error', (err) => { if (this.onerror) this.onerror(err); });
  }

  _onData(chunk) {
    this.buf = Buffer.concat([this.buf, chunk]);
    if (!this.upgraded) {
      const idx = this.buf.indexOf('\r\n\r\n');
      if (idx < 0) return;
      this.buf = this.buf.subarray(idx + 4);
      this.upgraded = true;
      if (this.onopen) this.onopen();
    }
    this._drainFrames();
  }

  _drainFrames() {
    while (this.buf.length >= 2) {
      const b0 = this.buf[0];
      const b1 = this.buf[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f;
      let off = 2;
      if (len === 126) {
        if (this.buf.length < 4) return;
        len = this.buf.readUInt16BE(2);
        off = 4;
      } else if (len === 127) {
        if (this.buf.length < 10) return;
        len = Number(this.buf.readBigUInt64BE(2));
        off = 10;
      }
      const maskLen = masked ? 4 : 0;
      if (this.buf.length < off + maskLen + len) return;
      let payload = this.buf.subarray(off + maskLen, off + maskLen + len);
      if (masked) {
        const mask = this.buf.subarray(off, off + 4);
        payload = Buffer.from(payload);
        for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
      }
      this.buf = this.buf.subarray(off + maskLen + len);

      if (opcode === 0x08) { this.close(); return; }
      if (opcode === 0x09) { this._sendRaw(0x0a, payload); continue; }
      if (opcode === 0x01 || opcode === 0x02 || opcode === 0x00) {
        this.fragChunks.push(payload);
        if (fin) {
          const full = this.fragChunks.length === 1 ? this.fragChunks[0] : Buffer.concat(this.fragChunks);
          this.fragChunks = [];
          if (this.onmessage) this.onmessage({ data: full.toString('utf8') });
        }
      }
    }
  }

  _sendRaw(opcode, payloadBuf) {
    const len = payloadBuf.length;
    const mask = randomBytes(4);
    let header;
    if (len < 126) {
      header = Buffer.alloc(6);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | len;
      mask.copy(header, 2);
    } else if (len < 65536) {
      header = Buffer.alloc(8);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | 126;
      header.writeUInt16BE(len, 2);
      mask.copy(header, 4);
    } else {
      header = Buffer.alloc(14);
      header[0] = 0x80 | opcode;
      header[1] = 0x80 | 127;
      header.writeBigUInt64BE(BigInt(len), 2);
      mask.copy(header, 10);
    }
    const masked = Buffer.alloc(len);
    for (let i = 0; i < len; i++) masked[i] = payloadBuf[i] ^ mask[i & 3];
    this.sock.write(Buffer.concat([header, masked]));
  }

  send(str) { this._sendRaw(0x01, Buffer.from(str, 'utf8')); }
  close() { try { this.sock.destroy(); } catch { /* ignore */ } }
}

function createWS(url) {
  return typeof globalThis.WebSocket === 'function' ? new globalThis.WebSocket(url) : new MinimalWebSocket(url);
}

const argv = process.argv.slice(2);
const hasFlag = (f) => argv.includes(f);
const getArg = (f, def = '') => {
  const i = argv.indexOf(f);
  return i >= 0 && argv[i + 1] ? argv[i + 1] : def;
};

const WORKDIR = resolve(getArg('--workdir'));
const OUT_MP4 = getArg('--out') ? resolve(getArg('--out')) : join(WORKDIR, 'output.mp4');
const KEYFRAMES_ONLY = hasFlag('--keyframes');
const ALL_SCENES = hasFlag('--all-scenes');
const KEYFRAME_DIR = getArg('--keyframes-dir') ? resolve(getArg('--keyframes-dir')) : join(WORKDIR, 'keyframes');
const WIDTH = parseInt(getArg('--width', '1920'), 10);
const HEIGHT = parseInt(getArg('--height', '1080'), 10);
const FPS = parseInt(getArg('--fps', '30'), 10);
const CRF = getArg('--crf', '20');

const TIMINGS_JSON = join(WORKDIR, 'timings.json');
const AUDIO_WAV = join(WORKDIR, 'master.wav');
const INDEX_HTML = join(WORKDIR, 'index.html');

if (!existsSync(TIMINGS_JSON) || !existsSync(INDEX_HTML)) {
  console.error('[ERROR] Missing timings.json or index.html in workdir:', WORKDIR);
  process.exit(1);
}

const timings = JSON.parse(readFileSync(TIMINGS_JSON, 'utf-8'));
const totalDuration = timings.totalDuration;
const PORT = 9420 + Math.floor(Math.random() * 450);
const profile = mkdtempSync(join(tmpdir(), 'cinegen-cdp-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chromeArgs = [
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  '--headless=new',
  '--enable-webgl',
  '--ignore-gpu-blocklist',
  '--use-gl=angle',
  '--use-angle=metal',
  '--enable-unsafe-swiftshader',
  '--hide-scrollbars',
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-background-timer-throttling',
  `--window-size=${WIDTH},${HEIGHT}`,
  'about:blank',
];

const chromeProc = spawn(CHROME, chromeArgs, { stdio: 'ignore' });
let ws;
let reqId = 0;
const pending = new Map();
const cdp = (method, params = {}) => new Promise((res, rej) => {
  const id = ++reqId;
  pending.set(id, { resolve: res, reject: rej });
  ws.send(JSON.stringify({ id, method, params }));
});

async function evaluate(expression) {
  const r = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error(`Page JS error: ${JSON.stringify(r.exceptionDetails)}`);
  return r.result ? r.result.value : undefined;
}

try {
  let targets = null;
  for (let i = 0; i < 60 && !targets; i++) {
    try { targets = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); } catch { await sleep(250); }
  }
  if (!targets) throw new Error('Chrome 调试端口启动失败');

  const page = targets.find((t) => t.type === 'page');
  ws = createWS(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id);
      pending.delete(m.id);
      if (m.error) p.reject(new Error(m.error.message));
      else p.resolve(m.result);
    }
  };

  await cdp('Page.enable');
  await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', {
    width: WIDTH,
    height: HEIGHT,
    deviceScaleFactor: 1,
    mobile: false,
  });

  await cdp('Page.navigate', { url: `file://${INDEX_HTML}#render=1` });

  let ready = false;
  for (let i = 0; i < 60; i++) {
    ready = await evaluate('Boolean(window.__film && window.__film.captureFrameBase64)');
    if (ready) break;
    await sleep(150);
  }
  if (!ready) throw new Error('页面 window.__film 未就绪');

  if (KEYFRAMES_ONLY) {
    mkdirSync(KEYFRAME_DIR, { recursive: true });
    const segs = timings.segments;
    let chosen = segs;
    if (!ALL_SCENES && segs.length > 10) {
      chosen = [];
      for (let i = 0; i < 10; i++) {
        const idx = Math.round((i * (segs.length - 1)) / 9);
        chosen.push(segs[idx]);
      }
    }
    for (let i = 0; i < chosen.length; i++) {
      const seg = chosen[i];
      const frac = seg.backdrop === 'wall_shatter' ? 0.36 : 0.68;
      const t = seg.start + (seg.end - seg.start) * frac;
      const b64 = await evaluate(`window.__film.capturePngBase64(${t.toFixed(4)})`);
      const name = `${String(i + 1).padStart(2, '0')}_${seg.id}_${seg.layout}.png`;
      writeFileSync(join(KEYFRAME_DIR, name), Buffer.from(b64, 'base64'));
      console.log(`[KEYFRAME] ${name} @ t=${t.toFixed(2)}s (${WIDTH}x${HEIGHT})`);
    }
  } else {
    if (!existsSync(AUDIO_WAV)) throw new Error(`找不到母带音轨 ${AUDIO_WAV}`);
    mkdirSync(dirname(OUT_MP4), { recursive: true });
    const totalFrames = Math.ceil(totalDuration * FPS);
    console.log(`[RENDER] ${totalFrames} frames (${totalDuration.toFixed(2)}s @ ${FPS}fps, ${WIDTH}x${HEIGHT}) -> ${OUT_MP4}`);

    const ffArgs = [
      '-y', '-hide_banner', '-loglevel', 'warning',
      '-f', 'image2pipe',
      '-vcodec', 'mjpeg',
      '-r', String(FPS),
      '-i', '-',
      '-i', AUDIO_WAV,
      '-c:v', 'libx264',
      '-preset', 'medium',
      '-crf', String(CRF),
      '-vf', `scale=${WIDTH}:${HEIGHT}:out_color_matrix=bt709:out_range=tv,format=yuv420p`,
      '-colorspace', 'bt709',
      '-color_primaries', 'bt709',
      '-color_trc', 'bt709',
      '-movflags', '+faststart',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-ar', '48000',
      '-shortest',
      OUT_MP4,
    ];
    const ff = spawn('ffmpeg', ffArgs, { stdio: ['pipe', 'inherit', 'inherit'] });
    const ffExit = new Promise((res, rej) => {
      ff.on('error', rej);
      ff.on('close', (code) => (code === 0 ? res() : rej(new Error(`ffmpeg exited ${code}`))));
    });

    const t0 = Date.now();
    for (let f = 0; f < totalFrames; f++) {
      const sec = f / FPS;
      const b64 = await evaluate(`window.__film.captureFrameBase64(${sec.toFixed(5)}, 0.93)`);
      const buf = Buffer.from(b64, 'base64');
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
      if ((f + 1) % 150 === 0 || f === totalFrames - 1) {
        const pct = (((f + 1) / totalFrames) * 100).toFixed(1);
        const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
        const fpsReal = ((f + 1) / Math.max(0.1, (Date.now() - t0) / 1000)).toFixed(1);
        console.log(`[RENDER] ${f + 1}/${totalFrames} (${pct}%) · ${elapsed}s elapsed · ${fpsReal} fps`);
      }
    }
    ff.stdin.end();
    await ffExit;
    console.log(`[DONE] Final MP4 ready: ${OUT_MP4}`);
  }
} catch (err) {
  console.error('[ERROR]', err && err.message ? err.message : err);
  process.exitCode = 1;
} finally {
  try { if (ws) ws.close(); } catch { /* ignore */ }
  chromeProc.kill();
  await sleep(350);
  try { rmSync(profile, { recursive: true, force: true }); } catch { /* ignore */ }
}
