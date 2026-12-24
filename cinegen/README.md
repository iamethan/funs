# CineGen — 通用 3D 程序化电影级视频生成工具链

用一份声明式 **JSON 脚本**，全自动生成 **16:9 横屏（1920×1080）** 或 **9:16 竖屏（1080×1920）** 的 3D 科技/纪录片大片：
- **9 大 Three.js + GLSL 3D 舞台**（神经网络星海、激光铁幕、发光服务器集群、160 块玻璃慢动作爆裂、双螺旋、全息恒星阵、赛博雕塑竞技场、日出地球）
- **12 套双画幅响应式 2D 动态排版模板**（金属巨碑片名、对比双卡、时间轴清单、矩阵卡、动态柱状图、多曲线趋势图、数字仪表盘、代码终端、KPI 堆栈等）
- **免费免 Key 神经语音旁白**（`edge-tts` 默认深沉纪录片男声，支持离线 macOS `say` 或纯配乐）
- **纯数学 48kHz 电影配乐 + 精准踩点 SFX + FFT 大厅混响 + 侧链闪避混音**
- **零掉帧无头 Chrome CDP 逐帧渲染 → FFmpeg BT.709 `yuv420p` H.264 MP4**

> 所有生成的视频（`output/`）与中间缓存（`.work/`）均已在 `.gitignore` 中排除，仓库只保留纯工具与示例脚本。

---

## 环境要求（macOS）

- **Node.js 18+**（内置零依赖 WebSocket 客户端，无需任何额外 flag 或 `npm install`）
- **Google Chrome**（`/Applications/Google Chrome.app`）
- **FFmpeg**（支持 `libx264` + `aac`）
- **Python 3.9+** + `numpy` + `edge-tts`（免费免 Key：`python3 -m pip install --user edge-tts`）

---

## 快速上手

```bash
# 1) 初始化一份自定义视频脚本模板
node cinegen/cli.mjs init my-video.json --title "我的科技大片" --aspect 16:9

# 2) 校验脚本格式与预计时长
node cinegen/cli.mjs validate my-video.json

# 3) 先快速抽取关键帧做视觉质检（耗时仅数秒，不渲染全片）
node cinegen/cli.mjs keyframes my-video.json

# 4) 全自动一键出片（16:9 横屏 1080p）
node cinegen/cli.mjs render my-video.json --out cinegen/output/my-video.mp4

# 5) 同一份脚本一键导出 9:16 竖屏短视频（复用已合成音轨，秒开渲染）
node cinegen/cli.mjs render my-video.json --aspect 9:16 --reuse-audio --out cinegen/output/my-video-9x16.mp4

# 6) 生成可离线双击的交互 3D 网页预览
node cinegen/cli.mjs preview my-video.json
```

### 常用可选参数
| 参数 | 说明 |
| :--- | :--- |
| `--aspect 16:9 \| 9:16` | 覆盖脚本画幅（默认读取 JSON 内 `aspect`） |
| `--fps 30 \| 60` | 覆盖输出帧率（默认 `30`） |
| `--crf 20` | H.264 压缩质量（越小越清晰，推荐 `18–22`） |
| `--voice-mode edge \| say \| none` | 切换 `edge-tts` 神经语音 / macOS 离线 `say` / 纯配乐无旁白 |
| `--voice zh-CN-YunjianNeural` | 指定语音（常用：`zh-CN-YunjianNeural` 深沉男声、`zh-CN-YunxiNeural` 青年男声、`zh-CN-XiaoxiaoNeural` 知性女声） |
| `--reuse-audio` | 复用已生成的音频缓存，仅重渲染画面（改排版/换竖屏极快） |
| `--all-scenes` | `keyframes` 模式下为每一个分镜各抽一帧 |

---

## 内置示例

- [examples/quick-demo.json](examples/quick-demo.json)：14 秒《量子跃迁》演示样例，适合极速验证横竖屏全链路。
- [examples/ai-2026-chronicle.json](examples/ai-2026-chronicle.json)：3 分 47 秒完整史诗《双极纪元：AI 2026》。

## 用自然语言需求自动生成视频

参见 [PROMPT_GUIDE.md](PROMPT_GUIDE.md) 与 [schema/video-spec.schema.json](schema/video-spec.schema.json)；本仓库同时配套了本地 Antigravity Skill（`.agents/skills/cinegen-video/SKILL.md`），直接向 AI 提出视频主题需求即可全自动编写脚本、关键帧质检并渲染导出 MP4。
