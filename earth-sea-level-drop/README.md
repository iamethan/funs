# 地球海平面下降 · Three.js 3D 演示

海平面从 0 m 缓慢下降，依次露出**大陆架 → 大陆坡 → 深海平原 → 海沟**，直到海洋完全消失。
使用真实地形与海底测深数据（ETOPO1）和 NASA 蓝色大理石贴图，可自由旋转、缩放。

## 打开方式

**直接双击 `index.html`**。完全离线，不需要联网，也不需要本地服务器。

- 已在 Chrome 上验证（含 `file://` 双击方式）。Edge / Safari / Firefox 理论上也可运行，需要浏览器支持 WebGL 2。
- 文件夹可以整体拷贝到任何位置，只要保持内部结构不变。

## 操作

| 操作 | 说明 |
| --- | --- |
| 拖动 / 滚轮 | 旋转 / 缩放地球 |
| 空格 | 播放 / 暂停 |
| ← → | 后退 / 前进 1 秒 |
| R | 重置到 0 m |
| 进度条 | 拖到任意时刻（带里程碑刻度） |
| 0.5× – 4× | 播放速度 |
| 循环播放 | 到终点停留 4 秒后，用 3 秒回升到 0 m 重新开始；关闭则停在终点 |
| 自动旋转 | 松手 4 秒后恢复自转 |

面板里的读数：当前海平面（米）、阶段说明、海洋 / 陆地 / 新露出海底的面积占比、面积-高程曲线。
地标标签（东海大陆架、白令陆桥、多格滩、中大西洋海岭、波多黎各海沟、挑战者深渊、珠穆朗玛峰）
会在该点露出水面时淡入。

全程 1× 速度约 63 秒。里程碑：0 → −130 m（末次冰期）→ −200 m（大陆架边缘）→ −1000 m（大陆坡）
→ −3000 m（大陆隆）→ −4000 m（深海平原）→ −6000 m（海沟带）→ −11000 m（海洋消失）。

## 目录结构

```
earth-sea-level-drop/
├── index.html          入口（双击打开）
├── styles.css          界面样式
├── app.js              构建产物：three.js r170 + OrbitControls + 应用代码，传统脚本（IIFE）
├── textures.js         构建产物：高程图 + 白天贴图，base64 data URL
├── assets/             贴图源文件
│   ├── height_2048x1024.png    全球高程 / 水深图（12 位编码：R 高 8 位 + G 低 4 位，8 m 步长）
│   └── earth_day_4096.jpg      陆地白天贴图
├── src/                可读源码
│   ├── main.js         渲染器、相机、交互、主循环
│   ├── earth.js        地形球 / 水面球 / 大气 / 星空
│   ├── shaders.js      全部 GLSL
│   ├── timeline.js     海平面时间轴（里程碑、缓动、循环）
│   ├── hypsometry.js   面积 - 高程表插值（覆盖率读数）
│   ├── markers.js      地标标签
│   ├── ui.js           面板、进度条、曲线图
│   ├── config.js       可调参数（夸张比例、颜色外的常量）
│   └── *.json          由构建脚本生成：hypsometry.json、landmarks.json
├── vendor/             three.module.js、OrbitControls.js（three@0.170.0，MIT）
└── tools/
    ├── build_heightmap.py   下载 ETOPO1 瓦片 → 高程图 + 面积-高程表 + 地标高程
    ├── embed_textures.py    贴图 → textures.js
    └── build.sh             一键构建
```

`app.js` 和 `textures.js` 是生成物，改代码请改 `src/` 后重新构建。

## 实现要点

- **地形**：一个球体，顶点着色器按高程图做径向位移；片元着色器里陆地用白天贴图，海床按绝对高程上色，
  并用高程图梯度做逐像素凹凸（像晕渲图）。刚露出水面的海床更暗、带高光（"湿"），随高程差增大慢慢变干。
- **水面**：另一个球体，整体半径 = 1 + 视觉偏移(海平面)；片元里凡海床高程 ≥ 当前海平面的位置直接丢弃，
  剩下的按水柱深度着色（浅绿松石 → 深海军蓝）、透明度随深度增加，带菲涅尔反射、太阳高光和岸边浪花。
- **大气**：背面渲染的外壳，按视线到地心的距离衰减；海洋越少颜色越偏土黄。
- **数据**：高程来自 AWS Open Data 的 Mapzen Terrain Tiles（Terrarium 编码，zoom 3，陆地和海洋都是 ETOPO1），
  重采样成等距圆柱投影。高程是两个通道的线性组合，所以 GPU 双线性滤波和 mipmap 都是安全的。
- **面积占比**：构建时按 cos(纬度) 加权统计每个高程档的面积，运行时插值，和画面里的地图完全一致。

## 重新构建

需要 Python 3（numpy、Pillow）和 Node.js（首次会通过 `npx` 下载 esbuild）。

```bash
# 1) 重新生成高程图（会下载 64 张瓦片到 tools/.cache/，可加 --width 4096 --zoom 4 得到更细的图）
python3 tools/build_heightmap.py --zoom 3 --width 2048 --step 8

# 2) 贴图内嵌 + 打包
tools/build.sh
```

只想改界面或着色器时，直接运行 `tools/build.sh` 即可。

## 数据来源与许可

- 地形 / 测深：[ETOPO1](https://www.ncei.noaa.gov/products/etopo-global-relief-model)（NOAA NCEI，公开领域），
  通过 [Terrain Tiles on AWS](https://registry.opendata.aws/terrain-tiles/) 获取。
- 白天贴图：NASA Blue Marble，取自 [three.js 仓库](https://github.com/mrdoob/three.js) 的示例资源。
- [three.js](https://threejs.org/) r170，MIT。

## 已知限制

- 高程图是 2048×1024（赤道处约 20 km 一个像素），所以采样到的最深点是 −9848 m、珠峰是 6240 m，
  都比真实值（约 −10900 m / 8848 m）温和；岸线在拉近后会显得有些块状。
- 垂直方向做了夸张（深海约 20 倍，并做了非线性强化以突出大陆架），不是真实比例。
- 水面只按高程判断，没有单独建模湖泊、内海；冰盖不受影响。
- 墨卡托瓦片只覆盖南北纬 85° 以内，极区用平均高程填平。
