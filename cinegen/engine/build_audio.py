#!/usr/bin/env python3
"""
CineGen 通用数据驱动音频引擎
读取任意符合 video-spec.schema.json 的视频脚本 JSON，自动完成：
1. 旁白合成（edge-tts 免费神经语音 / macOS 离线 say / none 纯配乐），按文案+语音参数哈希智能缓存切片；
2. 测量真实旁白时长，动态生成精确毫秒时间轴 timings.json 与前端注入模块 spec_bundle.js；
3. 按每个分幕的 musicMood 程序化合成 48kHz 立体声电影配乐 + 精准踩点 SFX + FFT 大厅卷积混响；
4. FFmpeg 广播级混音（人声 EQ/压缩 + 配乐侧链闪避 + -14 LUFS 响度归一化）输出 master.wav / master.m4a。
"""
from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import math
import subprocess
import wave
from pathlib import Path
from typing import Any, Dict, List, Tuple

import numpy as np

SR = 48000


def run_ffmpeg(args: List[str]) -> None:
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"] + args
    subprocess.run(cmd, check=True)


def read_wav_stereo(path: Path) -> Tuple[np.ndarray, int]:
    with wave.open(str(path), "rb") as wf:
        ch = wf.getnchannels()
        sr = wf.getframerate()
        n = wf.getnframes()
        raw = wf.readframes(n)
    data = np.frombuffer(raw, dtype=np.int16).astype(np.float32) / 32768.0
    if ch == 1:
        data = np.stack([data, data], axis=1)
    else:
        data = data.reshape(-1, ch)[:, :2]
    return data, sr


def write_wav_stereo(path: Path, data: np.ndarray, sr: int = SR) -> None:
    clipped = np.clip(data, -0.995, 0.995)
    pcm = (clipped * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm.tobytes())


def trim_silence(audio: np.ndarray, threshold: float = 0.006, pad_s: float = 0.06) -> np.ndarray:
    amp = np.max(np.abs(audio), axis=1)
    idx = np.where(amp > threshold)[0]
    if len(idx) == 0:
        return audio
    pad = int(pad_s * SR)
    start = max(0, int(idx[0]) - pad)
    end = min(len(audio), int(idx[-1]) + pad)
    return audio[start:end]


async def synthesize_edge_clip(text: str, out_mp3: Path, voice: str, rate: str, pitch: str) -> None:
    import edge_tts  # type: ignore

    last_err: Exception | None = None
    for attempt in range(4):
        try:
            comm = edge_tts.Communicate(text=text, voice=voice, rate=rate, pitch=pitch)
            await comm.save(str(out_mp3))
            if out_mp3.exists() and out_mp3.stat().st_size > 800:
                return
        except Exception as exc:  # noqa: BLE001
            last_err = exc
            await asyncio.sleep(1.2 * (attempt + 1))
    raise RuntimeError(f"edge-tts failed for {out_mp3.name}: {last_err}")


def synthesize_say_clip(text: str, out_wav: Path, voice: str = "Tingting") -> None:
    tmp_aiff = out_wav.with_suffix(".aiff")
    subprocess.run(["say", "-v", voice, "-r", "195", "-o", str(tmp_aiff), text], check=True)
    run_ffmpeg(["-i", str(tmp_aiff), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(out_wav)])
    tmp_aiff.unlink(missing_ok=True)


def clip_cache_key(mode: str, voice: str, rate: str, pitch: str, text: str) -> str:
    raw = f"{mode}|{voice}|{rate}|{pitch}|{text}".encode("utf-8")
    return hashlib.sha1(raw).hexdigest()[:12]


async def build_voice_clips(
    scenes: List[Dict[str, Any]],
    clips_dir: Path,
    mode: str,
    voice: str,
    rate: str,
    pitch: str,
) -> List[Tuple[np.ndarray, float]]:
    clips_dir.mkdir(parents=True, exist_ok=True)
    clips: List[Tuple[np.ndarray, float]] = []

    for idx, sc in enumerate(scenes):
        sid = sc.get("id") or f"s{idx + 1:02d}"
        tts_text = (sc.get("tts") or sc.get("subtitle") or "").strip()
        fallback_dur = float(sc.get("duration") or max(3.2, len(tts_text) * 0.21))

        if mode == "none" or not tts_text:
            clips.append((np.zeros((int(fallback_dur * SR), 2), dtype=np.float32), fallback_dur))
            continue

        h = clip_cache_key(mode, voice, rate, pitch, tts_text)
        wav_path = clips_dir / f"{sid}_{h}.wav"

        if not wav_path.exists() or wav_path.stat().st_size < 1000:
            if mode == "edge":
                mp3_path = clips_dir / f"{sid}_{h}.mp3"
                print(f"[TTS] {sid}: {tts_text[:30]}...")
                await synthesize_edge_clip(tts_text, mp3_path, voice, rate, pitch)
                run_ffmpeg(["-i", str(mp3_path), "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", str(wav_path)])
            elif mode == "say":
                print(f"[SAY] {sid}: {tts_text[:30]}...")
                synthesize_say_clip(tts_text, wav_path, voice if voice and not voice.startswith("zh-") else "Tingting")
            data, _ = read_wav_stereo(wav_path)
            data = trim_silence(data, threshold=0.006, pad_s=0.06)
            write_wav_stereo(wav_path, data, SR)
            clips.append((data, len(data) / SR))
        else:
            data, _ = read_wav_stereo(wav_path)
            clips.append((data, len(data) / SR))

    return clips


# ─────────────────────────────────────────────────────────────
# 程序化 48kHz 电影配乐 & 音效合成引擎
# ─────────────────────────────────────────────────────────────

def midi_to_hz(m: float) -> float:
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def add_stereo(buf: np.ndarray, sig: np.ndarray, start_s: float, gain: float = 1.0) -> None:
    i0 = int(round(start_s * SR))
    if i0 >= len(buf):
        return
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    n = min(len(sig), len(buf) - i0)
    if n > 0:
        buf[i0 : i0 + n] += sig[:n] * gain


def synth_pad_chord(
    midi_notes: List[float],
    dur: float,
    brightness: float = 0.45,
    attack: float = 1.1,
    release: float = 1.4,
    detune_cents: float = 9.0,
) -> np.ndarray:
    n = max(1, int(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros((n, 2), dtype=np.float32)
    env = np.ones(n, dtype=np.float32)
    na = min(n // 2, int(attack * SR))
    nr = min(n // 2, int(release * SR))
    if na > 0:
        env[:na] = 0.5 - 0.5 * np.cos(np.pi * np.linspace(0, 1, na, dtype=np.float32))
    if nr > 0:
        env[-nr:] = 0.5 + 0.5 * np.cos(np.pi * np.linspace(0, 1, nr, dtype=np.float32))
    swell = 0.82 + 0.18 * np.sin(2.0 * np.pi * 0.17 * t + 0.4)

    for idx, m in enumerate(midi_notes):
        base_f = midi_to_hz(m)
        for v, cents in enumerate((-detune_cents, 0.0, detune_cents)):
            f = base_f * (2.0 ** (cents / 1200.0))
            pan = 0.5 + 0.36 * (v - 1) * (1 if idx % 2 == 0 else -1)
            phase_base = 2.0 * np.pi * f * t + (idx * 1.3 + v * 2.1)
            voice = np.zeros(n, dtype=np.float32)
            for k in range(1, 9):
                if f * k > 9000:
                    break
                amp = 1.0 / (k ** (1.75 - 0.9 * brightness))
                voice += amp * np.sin(k * phase_base)
            out[:, 0] += voice * math.cos(pan * math.pi * 0.5)
            out[:, 1] += voice * math.sin(pan * math.pi * 0.5)

    out *= (env * swell)[:, None] / max(1.0, len(midi_notes) * 2.2)
    return out


def synth_braam(dur: float = 3.0, root_midi: float = 38.0) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros((n, 2), dtype=np.float32)
    f0 = midi_to_hz(root_midi)
    brilliance = np.exp(-t * 0.75) * (1.0 - np.exp(-t * 28.0))
    env = (1.0 - np.exp(-t * 35.0)) * np.exp(-np.maximum(0.0, t - 0.35) * 0.92)
    sub = 0.85 * np.sin(2.0 * np.pi * (f0 * 0.5) * t)
    out[:, 0] += sub
    out[:, 1] += sub
    for v, cents in enumerate((-14.0, -6.0, 0.0, 6.0, 14.0)):
        f = f0 * (2.0 ** (cents / 1200.0))
        inst_phase = 2.0 * np.pi * f * (t - 0.012 * (1.0 - np.exp(-t * 5.0)))
        sig = np.zeros(n, dtype=np.float32)
        for k in range(1, 13):
            weight = (1.0 / (k ** 0.95)) * (brilliance ** (0.35 * (k - 1)))
            sig += weight * np.sin(k * inst_phase + v * 0.7)
        pan = 0.15 + 0.70 * (v / 4.0)
        out[:, 0] += sig * math.cos(pan * math.pi * 0.5) * 0.28
        out[:, 1] += sig * math.sin(pan * math.pi * 0.5) * 0.28
    return np.tanh(out * 1.45) * 0.78 * env[:, None]


def synth_boom(dur: float = 2.2, pitch_start: float = 115.0, pitch_end: float = 29.0) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(42)
    freq = pitch_end + (pitch_start - pitch_end) * np.exp(-t / 0.14)
    phase = 2.0 * np.pi * np.cumsum(freq) / SR
    body = np.sin(phase) * np.exp(-t * 1.65)
    noise = rng.standard_normal(n).astype(np.float32)
    low_noise = np.convolve(noise, np.ones(24, dtype=np.float32) / 24.0, mode="same") * np.exp(-t * 7.0)
    crack = noise * np.exp(-t * 55.0) * 0.45
    mono = np.tanh((body * 1.3 + low_noise * 1.6 + crack) * 1.35) * 0.85
    return np.stack([mono, np.roll(mono, 18) * 0.96 + mono * 0.04], axis=1)


def synth_shatter(dur: float = 2.6) -> np.ndarray:
    boom = synth_boom(dur, 130.0, 26.0)
    n = int(dur * SR)
    rng = np.random.default_rng(202501)
    shards = np.zeros((n, 2), dtype=np.float32)
    for _ in range(28):
        onset = rng.uniform(0.0, 0.55)
        f = rng.uniform(2200.0, 7600.0)
        decay = rng.uniform(14.0, 32.0)
        pan = rng.uniform(0.08, 0.92)
        s0 = int(onset * SR)
        m = min(int(0.28 * SR), n - s0)
        if m <= 0:
            continue
        ts = np.arange(m, dtype=np.float32) / SR
        ping = (
            np.sin(2 * np.pi * f * ts)
            + 0.5 * np.sin(2 * np.pi * f * 1.414 * ts)
            + 0.35 * rng.standard_normal(m).astype(np.float32)
        ) * np.exp(-ts * decay) * 0.14
        shards[s0 : s0 + m, 0] += ping * math.cos(pan * math.pi * 0.5)
        shards[s0 : s0 + m, 1] += ping * math.sin(pan * math.pi * 0.5)
    return boom * 0.95 + shards


def synth_riser(dur: float = 1.5, hit_end: bool = False) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    p = t / dur
    rng = np.random.default_rng(77)
    f1 = 110.0 * (2.0 ** (3.6 * (p ** 1.7)))
    ph1 = 2.0 * np.pi * np.cumsum(f1) / SR
    ph2 = 2.0 * np.pi * np.cumsum(f1 * 1.5) / SR
    tone = (0.55 * np.sin(ph1) + 0.35 * np.sin(ph2)) * (p ** 2.2)
    noise = rng.standard_normal(n).astype(np.float32)
    air = (noise - np.convolve(noise, np.ones(10, dtype=np.float32) / 10.0, mode="same")) * (p ** 2.8) * 0.32
    tail_cut = np.ones(n, dtype=np.float32)
    fade_n = int(0.03 * SR)
    tail_cut[-fade_n:] = np.linspace(1.0, 0.0, fade_n, dtype=np.float32)
    sig = (tone + air) * tail_cut * 0.52
    out = np.stack([sig, np.roll(sig, 29)], axis=1)
    if hit_end:
        boom = synth_boom(1.4, 105.0, 32.0)
        res = np.zeros((n + len(boom), 2), dtype=np.float32)
        res[:n] += out
        res[n - fade_n : n - fade_n + len(boom)] += boom * 0.9
        return res
    return out


def synth_glitch(dur: float = 0.6) -> np.ndarray:
    n = int(dur * SR)
    rng = np.random.default_rng(2026)
    out = np.zeros((n, 2), dtype=np.float32)
    t = np.arange(n, dtype=np.float32) / SR
    pos = 0
    while pos < n:
        end = min(n, pos + int(rng.uniform(0.015, 0.055) * SR))
        tc = t[pos:end]
        mode = int(rng.integers(0, 3))
        if mode == 0:
            s = np.sign(np.sin(2 * np.pi * rng.uniform(420, 2600) * tc)) * 0.25
        elif mode == 1:
            s = rng.standard_normal(end - pos).astype(np.float32) * 0.28
        else:
            s = np.sin(2 * np.pi * rng.uniform(90, 220) * tc) * 0.35
        pan = rng.uniform(0.15, 0.85)
        out[pos:end, 0] = s * math.cos(pan * math.pi * 0.5)
        out[pos:end, 1] = s * math.sin(pan * math.pi * 0.5)
        pos = end
    return out * np.exp(-t * 3.8)[:, None]


def synth_whoosh(dur: float = 0.85) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(99)
    smooth = np.convolve(rng.standard_normal(n).astype(np.float32), np.ones(16, dtype=np.float32) / 16.0, mode="same")
    env = np.sin(np.pi * t / dur) ** 1.8
    pan = np.linspace(0.1, 0.9, n, dtype=np.float32)
    return np.stack([smooth * env * np.cos(pan * math.pi * 0.5) * 0.75, smooth * env * np.sin(pan * math.pi * 0.5) * 0.75], axis=1)


def synth_spark(dur: float = 1.5) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    out = np.zeros((n, 2), dtype=np.float32)
    for i, f in enumerate((587.33, 880.0, 1174.66, 1760.0)):
        s = np.sin(2 * np.pi * f * t) * np.exp(-t * (2.2 + i * 0.7)) * (0.28 / (i + 1))
        pan = 0.25 + 0.5 * (i / 3.0)
        out[:, 0] += s * math.cos(pan * math.pi * 0.5)
        out[:, 1] += s * math.sin(pan * math.pi * 0.5)
    return out


def synth_kick(dur: float = 0.28, punch: float = 1.0) -> np.ndarray:
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    ph = 2.0 * np.pi * np.cumsum(44.0 + 135.0 * np.exp(-t * 34.0)) / SR
    sig = np.tanh(np.sin(ph) * np.exp(-t * 10.5) * 1.6) * 0.55 * punch
    return np.stack([sig, sig], axis=1)


def synth_tick(accent: bool = False, pan: float = 0.5) -> np.ndarray:
    n = int(0.075 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(11 if accent else 22)
    f = 1850.0 if accent else 1320.0
    sig = (np.sin(2 * np.pi * f * t) * 0.65 + rng.standard_normal(n).astype(np.float32) * 0.22) * np.exp(-t * 68.0)
    gain = 0.22 if accent else 0.13
    return np.stack([sig * math.cos(pan * math.pi * 0.5), sig * math.sin(pan * math.pi * 0.5)], axis=1) * gain


def synth_taiko(accent: bool = False) -> np.ndarray:
    n = int(0.65 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(303 if accent else 304)
    ph = 2.0 * np.pi * np.cumsum((62.0 if accent else 78.0) + 95.0 * np.exp(-t * 24.0)) / SR
    skin = np.convolve(rng.standard_normal(n).astype(np.float32), np.ones(14) / 14.0, mode="same") * np.exp(-t * 20.0)
    sig = np.tanh((np.sin(ph) * np.exp(-t * 5.2) + skin * 0.6) * 1.45) * (0.48 if accent else 0.32)
    return np.stack([sig, np.roll(sig, 11)], axis=1)


def synth_arp_note(midi: float, dur: float = 0.16, pan: float = 0.5, bright: float = 0.7) -> np.ndarray:
    n = max(1, int(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    f = midi_to_hz(midi)
    env = (1.0 - np.exp(-t * 220.0)) * np.exp(-t * 14.0)
    sig = np.zeros(n, dtype=np.float32)
    for k in range(1, 7):
        sig += (1.0 / (k ** (1.4 - 0.6 * bright))) * np.sin(2 * np.pi * f * k * t)
    sig = np.tanh(sig * 1.1) * env * 0.16
    return np.stack([sig * math.cos(pan * math.pi * 0.5), sig * math.sin(pan * math.pi * 0.5)], axis=1)


def apply_hall_reverb(stereo: np.ndarray, wet: float = 0.24) -> np.ndarray:
    ir_len = int(2.2 * SR)
    rng = np.random.default_rng(202612)
    t_ir = np.arange(ir_len, dtype=np.float32) / SR
    decay = np.exp(-t_ir / 0.55)
    ir = np.zeros((ir_len, 2), dtype=np.float32)
    k = np.ones(18, dtype=np.float32) / 18.0
    for c in range(2):
        dark = np.convolve(rng.standard_normal(ir_len).astype(np.float32), k, mode="same")
        ir[:, c] = dark * decay
        for ms, amp in ((21, 0.35), (37, 0.26), (58, 0.20), (84, 0.15)):
            ir[int((ms + c * 3) * SR / 1000.0), c] += amp
    ir /= (np.sqrt(np.sum(ir ** 2)) + 1e-6) * 0.42

    n_total = len(stereo)
    fft_n = 1 << 18
    block = fft_n - ir_len + 1
    out_wet = np.zeros((n_total, 2), dtype=np.float32)
    ir_fft = [np.fft.rfft(ir[:, c], fft_n) for c in range(2)]
    for pos in range(0, n_total, block):
        end = min(n_total, pos + block)
        seg = stereo[pos:end]
        out_end = min(n_total, pos + fft_n)
        out_len = out_end - pos
        for c in range(2):
            y = np.fft.irfft(np.fft.rfft(seg[:, c], fft_n) * ir_fft[c], fft_n)[:out_len]
            out_wet[pos:out_end, c] += y.astype(np.float32)
    return stereo * (1.0 - wet * 0.35) + out_wet * wet


def render_act_mood(music: np.ndarray, start: float, end: float, mood: str) -> None:
    dur = max(0.5, end - start)
    dm = [38, 50, 57, 62, 65]
    bb = [34, 46, 53, 58, 62]
    fmaj = [41, 53, 57, 60, 65]
    cmaj = [36, 48, 55, 60, 64]
    gm = [43, 55, 58, 62, 67]
    amaj = [45, 52, 57, 61, 64]
    dmaj = [38, 50, 57, 62, 66, 69]

    if mood == "ominous_pulse":
        add_stereo(music, synth_pad_chord(dm, dur + 1.5, brightness=0.22, attack=min(1.6, dur * 0.3)), start, 0.65)
        t_hb = start + 0.3
        while t_hb < end - 1.2:
            add_stereo(music, synth_kick(0.28, 0.55), t_hb, 0.7)
            add_stereo(music, synth_kick(0.22, 0.38), t_hb + 0.28, 0.6)
            t_hb += 1.45

    elif mood == "ticking_tension":
        prog = [dm, bb, gm, amaj]
        t_c, ci = start, 0
        while t_c < end:
            add_stereo(music, synth_pad_chord(prog[ci % len(prog)], min(6.0, end - t_c + 1.2), 0.34, 0.8, 1.1), t_c, 0.52)
            t_c += 5.5
            ci += 1
        t_tk, step = start + 0.25, 0
        while t_tk < end - 0.6:
            add_stereo(music, synth_tick(accent=(step % 4 == 0), pan=0.25 if step % 2 == 0 else 0.75), t_tk, 0.85)
            if step % 4 == 0:
                add_stereo(music, synth_kick(0.26, 0.65), t_tk, 0.6)
            t_tk += 0.25
            step += 1

    elif mood == "epic_breakthrough":
        prog = [dm, fmaj, cmaj, bb]
        t_c, ci = start + 0.2, 0
        while t_c < end:
            add_stereo(music, synth_pad_chord(prog[ci % len(prog)], min(6.2, end - t_c + 1.3), 0.58, 0.65, 1.2), t_c, 0.68)
            t_c += 5.4
            ci += 1
        t_tk, step = start + 0.4, 0
        while t_tk < end - 0.6:
            if step % 4 == 0:
                add_stereo(music, synth_taiko(True), t_tk, 0.85)
            elif step % 4 in (2, 3):
                add_stereo(music, synth_taiko(False), t_tk, 0.55)
            if step % 2 == 0:
                note = [50, 57, 62, 65, 62, 57, 60, 57][step % 8]
                add_stereo(music, synth_arp_note(note, 0.22, 0.3 + 0.4 * ((step // 2) % 2), 0.55), t_tk, 0.75)
            t_tk += 0.46
            step += 1

    elif mood == "symphonic_clash":
        prog = [dm, bb, fmaj, cmaj, gm, bb, amaj, dm]
        t_c, ci = start, 0
        while t_c < end:
            add_stereo(music, synth_pad_chord(prog[ci % len(prog)], min(5.6, end - t_c + 1.2), 0.68, 0.6, 1.1), t_c, 0.76)
            t_c += 4.8
            ci += 1
        t_tk, step = start + 0.2, 0
        while t_tk < end - 0.7:
            if step % 4 == 0:
                add_stereo(music, synth_taiko(True), t_tk, 0.92)
                add_stereo(music, synth_kick(0.28, 0.8), t_tk, 0.65)
            elif step % 2 == 0:
                add_stereo(music, synth_taiko(False), t_tk, 0.58)
            arp_seq = [50, 57, 62, 65, 69, 65, 62, 57]
            add_stereo(music, synth_arp_note(arp_seq[step % 8], 0.17, 0.2 + 0.6 * ((step % 4) / 3.0), 0.68), t_tk, 0.68)
            t_tk += 0.235
            step += 1

    elif mood == "cyber_drive":
        step16 = 60.0 / 132.0 / 4.0
        prog = [dm, bb, cmaj, amaj]
        t_c, ci = start, 0
        while t_c < end:
            add_stereo(music, synth_pad_chord(prog[ci % len(prog)], min(7.0, end - t_c + 1.0), 0.62, 0.4, 0.85), t_c, 0.52)
            t_c += 6.8
            ci += 1
        bass_p = [38, 38, 50, 38, 38, 45, 38, 48, 34, 34, 46, 34, 36, 36, 48, 43]
        lead_p = [62, 0, 65, 0, 69, 0, 65, 62, 70, 0, 69, 0, 67, 0, 64, 0]
        t_tk, step = start + 0.1, 0
        while t_tk < end - 0.8:
            if step % 4 == 0:
                add_stereo(music, synth_kick(0.24, 1.0), t_tk, 0.92)
            if step % 4 == 2:
                add_stereo(music, synth_tick(True, 0.5), t_tk, 0.65)
            add_stereo(music, synth_arp_note(bass_p[step % len(bass_p)], step16 * 1.15, 0.5, 0.85), t_tk, 0.95)
            ln = lead_p[step % len(lead_p)]
            if ln > 0:
                add_stereo(music, synth_arp_note(ln, step16 * 1.6, 0.25 + 0.5 * ((step // 2) % 2), 0.78), t_tk, 0.65)
            t_tk += step16
            step += 1

    else:  # sunrise_finale
        chords = [
            (dm, 0.0, dur * 0.25, 0.35),
            (bb, dur * 0.20, dur * 0.25, 0.42),
            (fmaj, dur * 0.42, dur * 0.25, 0.52),
            (cmaj, dur * 0.62, dur * 0.22, 0.60),
            (dmaj, dur * 0.76, dur * 0.28, 0.72),
        ]
        for chord, rel_t, cdur, br in chords:
            add_stereo(music, synth_pad_chord(chord, max(2.2, cdur), br, min(1.4, cdur * 0.35), min(2.2, cdur * 0.45), 11.0), start + rel_t, 0.82)


def build_cinematic_score(total_dur: float, acts: List[Dict[str, Any]], impacts: List[Dict[str, Any]]) -> np.ndarray:
    n = int(math.ceil(total_dur * SR))
    music = np.zeros((n, 2), dtype=np.float32)
    sfx_bus = np.zeros((n, 2), dtype=np.float32)

    for a in acts:
        render_act_mood(music, a["start"], a["end"], a.get("musicMood", "ominous_pulse"))

    for imp in impacts:
        t0 = imp["t"]
        kind = imp["type"]
        st = float(imp.get("strength", 0.9))
        if kind == "boom":
            add_stereo(sfx_bus, synth_boom(), t0, 0.92 * st)
        elif kind == "braam":
            add_stereo(sfx_bus, synth_braam(3.1, 38.0), t0, 0.88 * st)
        elif kind == "shatter":
            add_stereo(sfx_bus, synth_shatter(2.6), t0, 1.0 * st)
        elif kind == "riser":
            add_stereo(sfx_bus, synth_riser(1.4, hit_end=False), max(0.0, t0 - 0.1), 0.85 * st)
        elif kind == "riser_hit":
            add_stereo(sfx_bus, synth_riser(1.05, hit_end=True), max(0.0, t0 - 1.05), 0.92 * st)
        elif kind == "glitch":
            add_stereo(sfx_bus, synth_glitch(0.6), t0, 0.85 * st)
        elif kind == "whoosh":
            add_stereo(sfx_bus, synth_whoosh(0.85), t0, 0.8 * st)
        elif kind == "spark":
            add_stereo(sfx_bus, synth_spark(1.5), t0, 0.8 * st)

    bed = apply_hall_reverb(music, wet=0.28) * 0.78 + apply_hall_reverb(sfx_bus, wet=0.14) * 0.95
    fi = min(len(bed) // 4, int(0.65 * SR))
    fo = min(len(bed) // 3, int(2.6 * SR))
    if fi > 0:
        bed[:fi] *= np.linspace(0.0, 1.0, fi, dtype=np.float32)[:, None]
    if fo > 0:
        bed[-fo:] *= np.linspace(1.0, 0.0, fo, dtype=np.float32)[:, None]
    return np.tanh(bed * 1.05) * 0.88


async def main_async(args: argparse.Namespace) -> None:
    spec_path = Path(args.spec).resolve()
    workdir = Path(args.workdir).resolve()
    workdir.mkdir(parents=True, exist_ok=True)
    clips_dir = workdir / "clips"

    spec = json.loads(spec_path.read_text(encoding="utf-8"))
    if args.aspect:
        spec["aspect"] = args.aspect
    if args.fps:
        spec["fps"] = args.fps

    voice_cfg = spec.get("voice") or {}
    mode = args.voice_mode or voice_cfg.get("mode", "edge")
    voice_name = args.voice or voice_cfg.get("name", "zh-CN-YunjianNeural")
    rate = args.rate or voice_cfg.get("rate", "+6%")
    pitch = args.pitch or voice_cfg.get("pitch", "-3Hz")

    acts_cfg = {a["id"]: a for a in spec.get("acts", [])}
    scenes = spec.get("scenes", [])
    if not scenes:
        raise ValueError("spec.json has no scenes")

    clips = await build_voice_clips(scenes, clips_dir, mode, voice_name, rate, pitch)
    if args.tts_only:
        print(f"[TTS] Ready: {len(clips)} clips in {clips_dir}")
        return

    cursor = 0.0
    timeline_segments: List[Dict[str, Any]] = []
    impacts: List[Dict[str, Any]] = []
    act_bounds: Dict[Any, Dict[str, Any]] = {}
    act_order: List[Any] = []

    for idx, (sc, (_, dur)) in enumerate(zip(scenes, clips)):
        sid = sc.get("id") or f"s{idx + 1:02d}"
        act_id = sc.get("act", 0)
        act_meta = acts_cfg.get(act_id, {"id": act_id, "name": f"Act {act_id}", "musicMood": "ominous_pulse"})

        pre_gap = float(sc.get("preGap", 0.65))
        post_hold = float(sc.get("postHold", 0.7))
        seg_start = cursor
        speech_start = cursor + pre_gap
        speech_end = speech_start + dur
        seg_end = speech_end + post_hold
        cursor = seg_end

        if act_id not in act_bounds:
            act_order.append(act_id)
            act_bounds[act_id] = {
                "act": act_id,
                "name": act_meta.get("name", str(act_id)),
                "musicMood": act_meta.get("musicMood", "ominous_pulse"),
                "start": round(seg_start, 3),
                "end": round(seg_end, 3),
            }
        else:
            act_bounds[act_id]["end"] = round(seg_end, 3)

        for fx in sc.get("sfx", []):
            off = fx.get("offset", 0)
            if isinstance(off, str) and off.startswith("end+"):
                t_fx = speech_end + float(off.split("+")[1])
            elif isinstance(off, str) and off.startswith("end-"):
                t_fx = speech_end - float(off.split("-")[1])
            else:
                t_fx = speech_start + float(off)
            impacts.append({
                "t": round(max(0.05, t_fx), 3),
                "type": fx.get("type", "boom"),
                "strength": float(fx.get("strength", 0.9)),
                "sceneId": sid,
                "color": fx.get("color", ""),
            })

        timeline_segments.append({
            "id": sid,
            "act": act_id,
            "actName": act_meta.get("name", str(act_id)),
            "musicMood": act_meta.get("musicMood", "ominous_pulse"),
            "start": round(seg_start, 3),
            "speechStart": round(speech_start, 3),
            "speechEnd": round(speech_end, 3),
            "end": round(seg_end, 3),
            "subtitle": sc.get("subtitle", ""),
            "backdrop": sc.get("backdrop", "neural_web"),
            "backdropOptions": sc.get("backdropOptions", {}),
            "layout": sc.get("layout", "hero_year"),
            "data": sc.get("data", {}),
        })

    total_dur = round(cursor, 3)
    acts_list = [act_bounds[k] for k in act_order]

    timings_payload = {
        "totalDuration": total_dur,
        "voiceMode": mode,
        "voiceName": voice_name if mode == "edge" else mode,
        "acts": acts_list,
        "segments": timeline_segments,
        "impacts": impacts,
    }

    job_payload = {
        "spec": {
            "title": spec.get("title", "CineGen Video"),
            "subtitle": spec.get("subtitle", ""),
            "aspect": spec.get("aspect", "16:9"),
            "fps": int(spec.get("fps", 30)),
            "brandLeft": spec.get("brandLeft", "CINEGEN // 3D CHRONICLE"),
            "brandBottomLeft": spec.get("brandBottomLeft", spec.get("title", "CINEGEN ENGINE")),
            "brandBottomRight": spec.get("brandBottomRight", "GENERATED WITH CINEGEN"),
            "palette": spec.get("palette", {}),
        },
        "timings": timings_payload,
    }

    (workdir / "timings.json").write_text(json.dumps(timings_payload, ensure_ascii=False, indent=2), encoding="utf-8")
    (workdir / "spec_bundle.js").write_text(
        f"export const JOB = {json.dumps(job_payload, ensure_ascii=False)};\n",
        encoding="utf-8",
    )

    master_wav = workdir / "master.wav"
    master_m4a = workdir / "master.m4a"
    if args.reuse_audio and master_wav.exists() and master_wav.stat().st_size > 10000:
        print(f"[AUDIO] Reusing cached master audio: {master_wav} ({total_dur:.2f}s)")
        return

    print(f"[TIMELINE] Total duration: {total_dur:.2f}s ({int(total_dur // 60)}m {total_dur % 60:.1f}s)")
    n_total = int(math.ceil(total_dur * SR))
    voice_track = np.zeros((n_total, 2), dtype=np.float32)
    for seg_info, (clip_data, _) in zip(timeline_segments, clips):
        add_stereo(voice_track, clip_data, seg_info["speechStart"], 1.0)
    voice_wav = workdir / "voice_raw.wav"
    write_wav_stereo(voice_wav, voice_track, SR)

    print("[SCORE] Synthesizing 48kHz procedural film score + FFT hall reverb...")
    score_wav = workdir / "score_raw.wav"
    write_wav_stereo(score_wav, build_cinematic_score(total_dur, acts_list, impacts), SR)

    print("[MIX] Mastering with FFmpeg sidechain ducking + loudnorm (-14 LUFS)...")
    if mode == "none":
        run_ffmpeg([
            "-i", str(score_wav),
            "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
            str(master_wav),
        ])
    else:
        fc = (
            "[0:a]highpass=f=85,equalizer=f=150:t=q:w=1.2:g=2.2,"
            "equalizer=f=3200:t=q:w=1.4:g=2.6,acompressor=threshold=-18dB:ratio=3:attack=8:release=120,"
            "volume=1.35,asplit=2[vox][vox_sc];"
            "[1:a]volume=0.82[bgm];"
            "[bgm][vox_sc]sidechaincompress=threshold=0.025:ratio=4.5:attack=20:release=340:makeup=1[bgm_duck];"
            "[vox][bgm_duck]amix=inputs=2:duration=longest:dropout_transition=2:normalize=0,"
            "alimiter=limit=0.95,loudnorm=I=-14:TP=-1.5:LRA=11[out]"
        )
        run_ffmpeg([
            "-i", str(voice_wav), "-i", str(score_wav),
            "-filter_complex", fc, "-map", "[out]",
            "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le",
            str(master_wav),
        ])

    run_ffmpeg(["-i", str(master_wav), "-c:a", "aac", "-b:a", "192k", str(master_m4a)])
    print(f"[DONE] Audio ready: {master_wav} ({master_wav.stat().st_size / 1e6:.2f} MB)")


def main() -> None:
    parser = argparse.ArgumentParser(description="CineGen data-driven audio compiler")
    parser.add_argument("--spec", required=True, help="Path to video spec JSON")
    parser.add_argument("--workdir", required=True, help="Job working directory")
    parser.add_argument("--aspect", default="", help="Override aspect ratio (16:9 or 9:16)")
    parser.add_argument("--fps", type=int, default=0, help="Override FPS")
    parser.add_argument("--voice-mode", choices=["edge", "say", "none"], default=None)
    parser.add_argument("--voice", default=None)
    parser.add_argument("--rate", default=None)
    parser.add_argument("--pitch", default=None)
    parser.add_argument("--tts-only", action="store_true")
    parser.add_argument("--reuse-audio", action="store_true")
    args = parser.parse_args()
    asyncio.run(main_async(args))


if __name__ == "__main__":
    main()
