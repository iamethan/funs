# CineGen 自然语言需求 → 视频脚本（`spec.json`）创作指南

把任何一句视频需求转化为高质量 `spec.json`，遵循以下 4 条黄金法则即可产出电影级成片：

## 1. 情绪与节奏三段/六段式设计
- **短片（15–45 秒）**：3 幕 `ominous_pulse` → `epic_breakthrough`（或 `cyber_drive`）→ `sunrise_finale`，共 3–6 个分镜。
- **史诗长片（1–4 分钟）**：5–6 幕递增张力 `ominous_pulse` → `ticking_tension` → `epic_breakthrough` → `symphonic_clash` → `cyber_drive` → `sunrise_finale`，共 12–18 个分镜。

## 2. 口播与字幕分离（防读错、防拥挤）
- `tts`：面向语音合成优化——大数字写中文口语（如 `两万八千亿`、`三十八万八千`、`七点五亿`），适当加逗号制造震撼停顿。
- `subtitle`：面向屏幕观影优化——保留紧凑符号（如 `2.8T`、`388,000★`、`7.5 亿`），单句控制在 **55 字以内**。

## 3. 3D 舞台（`backdrop`）与 2D 模板（`layout`）黄金搭配

| 叙事意图 | 推荐 `backdrop` + `backdropOptions` | 推荐 `layout` | 推荐 `sfx` |
| :--- | :--- | :--- | :--- |
| 开篇年份/概念点燃 | `neural_web` | `hero_year` | `spark` |
| 冲突对峙 / 双事件并置 | `iron_curtain` | `split_compare` | `boom`, `riser_hit` |
| 震撼片名大字 | `bipolar_pillars` | `title_monument` | `braam` (`end+0.2`) |
| 阵营/技术路线盘点 | `cyber_towers` (`focus: left/right`) | `milestone_list` / `grid_cards` | `whoosh` / `boom` |
| 颠覆性破壁 / 成本暴跌 | `wall_shatter` | `impact_chart_bar` | `shatter` (`-0.3`) |
| 追赶收敛 / 趋势对比 | `double_helix` | `impact_chart_line` | `boom`, `riser` |
| 巨头旗舰群像 | `star_constellation` (`focus: left/right/collision`) | `milestone_list` / `split_compare` | `braam` / `glitch` |
| 爆款产品数字冲击 | `cyber_arena` (`prop: claw / crystal_core`) | `hero_stat_card` | `boom` |
| 编程/工具实操演示 | `cyber_arena` (`prop: code_screens`) | `terminal_demo` | `glitch` |
| 多模态/生态/硬件盘点 | `cyber_arena` (`prop: audio_crown / orbital_rings / ar_glasses`) | `metric_stack` | `whoosh` / `spark` |
| 尾声宏观升华 | `orbital_earth` (`sunrise: true`) | `timeline_ribbon` → `finale_title` | `braam` (`end+0.3`) |

## 4. 一键执行标准流
1. 写好 `spec.json` 后先跑：`node cinegen/cli.mjs validate <spec.json>`
2. 抽关键帧视觉核查：`node cinegen/cli.mjs keyframes <spec.json>`
3. 确认画面无遮挡溢出后正式出片：`node cinegen/cli.mjs render <spec.json> --out cinegen/output/<name>.mp4`
4. 如需竖屏版：`node cinegen/cli.mjs render <spec.json> --aspect 9:16 --reuse-audio --out cinegen/output/<name>-9x16.mp4`
