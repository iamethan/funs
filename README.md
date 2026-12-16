# funs

一组用 Three.js 写的小项目：三个小游戏，三个可以交互的科普演示，两个给小学生用的练习工具（3D 数学小课堂、打字拉力赛）。
每一个都是**双击 `index.html` 就能打开**的离线版——不需要安装，不需要联网，也不需要本地服务器。

| 项目 | 类型 | 简介 |
| --- | --- | --- |
| [极速环道](apex-circuit/) | 游戏 · 圈速赛 | 三个赛事、五种车，和 5 位 AI 车手跑 3 圈。漂移和尾流给氮气充能，弯前刹车、弯心贴路肩、出弯给油 |
| [尸潮之夜](zombie-fps/) | 游戏 · 第一人称射击 | 守住夜晚的废弃哨站，僵尸一波接一波地爬出来。战役 10 波通关，无尽模式看你能撑多久 |
| [打字卫士](typing-guardian/) | 游戏 · 打字练习 | 流星载着字母、英文单词、汉字拼音冲向地球，打对就击碎它。字母 → 单词 → 单字 → 词语共 32 关，屏幕键盘教指法，星星解锁 8 艘飞船 |
| [风力等级](wind-scale/) | 科普 · 交互演示 | 拖动滑块，看蒲福风级 1 – 17 级的风各有多大：旗帜、树木、小屋的屋瓦和窗户逐级被吹坏 |
| [锋面雨的形成](frontal-rain/) | 科普 · 教学短片 | 约 70 秒自动循环的 3D 短片：冷暖气团相遇 → 锋面形成 → 暖空气抬升 → 冷却成云 → 锋面雨降落 |
| [地球海平面下降](earth-sea-level-drop/) | 科普 · 数据可视化 | 海平面从 0 m 一路降到 −11000 m，依次露出大陆架、大陆坡、深海平原、海沟，用的是真实地形和测深数据 |
| [用字母表示数量关系](letter-math/) | 教学 · 3D 数学小课堂 | 五年级数学：5 节课、41 道小练习。拖动滑块，看 a + 30、s = vt、C = 4a 和 3D 画面一起变；答对得星星 |
| [打字拉力赛](typing-rally/) | 教学 · 打字练习 | 给打字零基础的小学生：4 大关 × 6 小关，从字母到英文单词、中文单字、中文词组。照着路牌把字母敲对，道闸抬起、赛车喷氮气，赢了攒金币换车 |

每个项目文件夹里都有自己的 `README.md`，操作、玩法或分幕、实现要点、重新构建和自测方法都写在里面。

## 打开方式

```bash
git clone https://github.com/iamethan/funs.git
cd funs
open apex-circuit/index.html      # macOS；其它系统在文件管理器里双击即可
```

- 在 GitHub 网页上点开 `index.html` 看到的是源码，要运行请先 clone 到本地。
- 任意一个项目的文件夹都可以单独拷走，只要保持内部结构不变。
- 需要浏览器支持 **WebGL 2**。已在 Chrome 上验证（`file://` 直接打开）；其它现代浏览器理论上可运行，未实测。
- 三个游戏需要键盘，`apex-circuit` 还需要鼠标，`zombie-fps` 还需要浏览器支持 Pointer Lock；`typing-guardian` 和 `typing-rally` 只在点菜单时用鼠标。
- 游戏要点击“开始”按钮后才有声音，这是浏览器对自动播放的限制。

## 目录结构

每个项目是一个独立文件夹，互相之间没有依赖，结构也都一样：

```
funs/
├── apex-circuit/            极速环道（赛车）
├── zombie-fps/              尸潮之夜（第一人称射击）
├── typing-guardian/         打字卫士（打字练习）
├── wind-scale/              风力等级
├── frontal-rain/            锋面雨的形成
├── earth-sea-level-drop/    地球海平面下降
├── letter-math/             用字母表示数量关系（五年级数学）
├── typing-rally/            打字拉力赛（打字练习）
└── README.md

<项目>/
├── index.html               入口（双击打开）
├── styles.css               界面样式
├── app.js                   构建产物：three.js + 应用代码，传统脚本（IIFE）
├── README.md                这个项目的详细说明
├── src/                     可读源码（ES module）
├── vendor/                  three@0.170.0；用到轨道相机的项目还有 OrbitControls.js
└── tools/                   build.sh 一键构建；部分项目带无头自测和性能测试脚本
```

`earth-sea-level-drop` 多出 `assets/`（高程图和贴图的源文件）和由它们生成的 `textures.js`（base64 内嵌，这样 `file://` 下也能加载）。

## 共同特点

- **完全离线**：three.js 直接放在每个项目的 `vendor/` 里，运行时不访问任何 CDN 或网络接口。
- **没有外部素材**：模型都是程序化几何体，贴图在运行时用 Canvas 2D 画出来，声音用 WebAudio 实时合成。
  唯一的例外是 `earth-sea-level-drop` 用了真实的高程图和卫星贴图，已经内嵌在 `textures.js` 里。
- **手写 shader**：天空、气团、粒子、水面、草地等都是手写 GLSL（`ShaderMaterial`），统一走 ACES 色调映射。
- **打包成传统脚本**：`file://` 下浏览器会拦截 ES Module 和 `fetch`，所以源码用 ES module 写，
  由 esbuild 打包成一个 IIFE `app.js`。构建产物提交进了仓库，打开不需要构建。
- **调试钩子**：三个演示挂在 `window.__demo`，三个游戏挂在 `window.__game`，可以用来跳到某一时刻、
  切换等级、单帧渲染。`frontal-rain` 支持 `index.html#t=58&pause`（直接打开到第 58 秒并暂停），
  `wind-scale` 支持 `index.html#level=12&pause`（直接打开到第 12 级），
  `typing-guardian` 支持 `index.html#level=17`（直接打开到第 17 关），
  `typing-rally` 支持 `index.html#level=2-3`（直接进第 2 大关第 3 小关）。

## 修改与重新构建

改了 `src/` 之后要重新打包（只是打开运行的话不需要）：

```bash
cd apex-circuit        # 或任何一个项目
tools/build.sh         # 用 esbuild 把 src/ 打包成 app.js
```

- 需要 Node.js。esbuild（`0.25.12`）由 `npx` 自动拉取，第一次需要联网。
- 源码里写 `import ... from 'three'`，构建时用 `--alias:three` 指向 `vendor/three.module.js`。
- `earth-sea-level-drop` 还需要 Python 3（numpy、Pillow）。`tools/build_heightmap.py` 会下载地形瓦片，只在重新生成数据时需要联网。
- `apex-circuit`、`wind-scale`、`letter-math`、`typing-guardian` 和 `typing-rally` 带无头自测和性能测试脚本（`tools/autotest.sh`、`tools/perf.mjs`，需要 Google Chrome），用法见各自的 README。

## 第三方资源与许可

| 资源 | 用在 | 许可 / 来源 |
| --- | --- | --- |
| [three.js](https://threejs.org/) r170 | 全部 | MIT |
| [ETOPO1](https://www.ncei.noaa.gov/products/etopo-global-relief-model) 地形 / 测深数据（NOAA NCEI） | 地球海平面下降 | 公开领域，通过 [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) 获取 |
| NASA Blue Marble 白天贴图 | 地球海平面下降 | 取自 three.js 仓库的示例资源 |
