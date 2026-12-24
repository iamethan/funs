---
name: cinegen-video
description: >-
  Use this skill when the user wants to generate a procedural 3D cinematic MP4 video
  (16:9 landscape or 9:16 vertical short) from a topic, outline, or custom script using
  the local CineGen toolchain (cinegen/cli.mjs). Covers script JSON authoring,
  edge-tts Chinese narration + procedural film score synthesis, keyframe visual QA,
  and BT.709 H.264 MP4 rendering while keeping generated media out of git.
---

# CineGen 3D Video Generation Skill

Use the repository's `cinegen/` toolchain to turn any natural-language video brief or custom script into a rendered 1080p MP4 (16:9 or 9:16) with synchronized Chinese voiceover, procedural cinematic score/SFX, 3D WebGL scenes, and kinetic typography.

## Reference Files

- Schema specification: [video-spec.schema.json](../../../cinegen/schema/video-spec.schema.json)
- Authoring & template pairing guide: [PROMPT_GUIDE.md](../../../cinegen/PROMPT_GUIDE.md)
- Full epic reference example: [ai-2026-chronicle.json](../../../cinegen/examples/ai-2026-chronicle.json)
- Quick 14s smoke example: [quick-demo.json](../../../cinegen/examples/quick-demo.json)

## Standard Workflow

1. **Research & Align**:
   - If the video covers real-world facts, timelines, or recent events, verify facts via `search_web` first.
   - Confirm target aspect ratio (`16:9` or `9:16`), approximate duration, and voice mode (`edge` default free `zh-CN-YunjianNeural`, `say` offline, or `none` music-only).

2. **Author Declarative Spec JSON**:
   - Save custom user specs in `cinegen/output/<slug>.spec.json` (gitignored) or `cinegen/examples/<slug>.json` (only if the user explicitly wants the script tracked in git).
   - Follow [PROMPT_GUIDE.md](../../../cinegen/PROMPT_GUIDE.md) and [video-spec.schema.json](../../../cinegen/schema/video-spec.schema.json):
     - Write natural spoken Chinese numbers in `tts` (e.g., `三十八万八千`) and compact visual symbols in `subtitle` (e.g., `388,000★`, keep `<= 55` chars).
     - Pair each scene's `backdrop`, `backdropOptions`, `layout`, `musicMood`, and `sfx` intentionally.

3. **Validate Spec**:
   ```bash
   node cinegen/cli.mjs validate <spec.json>
   ```

4. **Synthesize Audio & Inspect Keyframes Before Full Render**:
   - First fetch TTS clips (requires network if `voice.mode === "edge"`):
     ```bash
     node cinegen/cli.mjs audio <spec.json> --tts-only
     ```
   - Then generate score + keyframe PNGs (Chrome CDP needs local port access):
     ```bash
     node cinegen/cli.mjs keyframes <spec.json> --aspect 16:9
     ```
   - Inspect the generated PNGs in `cinegen/output/<slug>-*-keyframes/` using `read_file` to verify zero text overflow, high contrast, and clean 3D framing. Fix spec text/layout if needed before full render.

5. **Render Final MP4**:
   ```bash
   node cinegen/cli.mjs render <spec.json> --aspect 16:9 --reuse-audio --out cinegen/output/<slug>-16x9.mp4
   ```
   - For a matching vertical short from the exact same spec and audio:
     ```bash
     node cinegen/cli.mjs render <spec.json> --aspect 9:16 --reuse-audio --out cinegen/output/<slug>-9x16.mp4
     ```

6. **Verify Output & Git Cleanliness**:
   - Verify stream metadata (`1920x1080` or `1080x1920`, `yuv420p` BT.709, `30 fps`, `aac 48000 Hz`) with `ffmpeg -hide_banner -i <out.mp4>`.
   - Verify `git status -s` contains **no** `.mp4`, `.wav`, `.m4a`, `cinegen/output/`, or `cinegen/.work/` files.
