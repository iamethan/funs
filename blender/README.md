# Blender 3D 模型与动作展厅（Steampunk Boiler Mech）

基于蒸汽朋克重装锅炉机甲概念图，使用 Blender Python API（适配 Blender 5.3）全程序化构建的高精度 3D 机甲模型、机械骨骼绑定（Rig）与无缝循环跑动动画（`RunCycle`），并提供**可直接双击打开的本地 3D 交互展厅 `index.html`**。

## 快速查看（直接双击即可运行）

直接双击打开 **`blender/index.html`**（无需启动本地服务器、无需联网），即可在浏览器中：

- **浏览当前目录所有 3D 模型**：左侧列表自动读取 `models_manifest.js`（并内嵌 `models_inline.js` 规避 `file://` 跨域限制），同时支持右上角/拖拽导入任意 `.glb` / `.gltf` 模型即时查看
- **实时播放与控制模型动作**：底部动作条支持切换模型自带的所有动作片段（如 `RunCycle` 与 `静态姿态 Rest`）、播放/暂停（`Space`）、逐帧步进（`←`/`→`）、拖动时间轴进度条、调节播放倍速（`0.25×` ~ `2×`）及切换循环模式（循环 / 往返 / 单次）
- **交互式检视与渲染控制**：左键拖拽旋转、右键/Shift 平移、滚轮缩放、`R` 重置视角；支持一键切换视角预设（3/4、侧奔、正面、侧面、背面）、灯光氛围（暖金工坊、戏剧暗光、明亮展棚）、展台自动旋转、骨骼可视化（`SkeletonHelper`）、线框叠加、烟囱蒸汽效果、单个网格部件显隐，以及查看 `renders/` 里的 Cycles 离线渲染图集与跑动 GIF

> 当你在 `blender/` 目录新生成其他 `.glb` / `.gltf` 模型后，只需运行一次 `python3 blender/scan_models.py`（`build_mech.py` 构建结束时也会自动执行），再次双击打开 `index.html` 即可自动收录全部新模型。

## 目录结构

```text
blender/
├── index.html                # 可直接双击打开的 3D 模型与动作展厅（file:// 零服务器可用）
├── styles.css                # 展厅样式
├── app.js                    # 打包后的 Three.js r170 + glTF/GLB 引擎与交互逻辑（传统 IIFE 脚本）
├── models_manifest.js        # 自动扫描生成的当前目录模型与渲染图索引
├── models_inline.js          # 自动生成的本地 GLB 内联回退数据（供 file:// 双击直接加载）
├── scan_models.py            # 自动扫描当前目录 .glb/.gltf 与 renders/ 并刷新索引
├── src/                      # 前端源码（glbLoader.js / orbitControls.js / studioEnv.js / main.js）
├── tools/build.sh            # 重新打包 app.js 并刷新模型索引
├── steampunk_mech.blend      # 完整 Blender 工程（模型、PBR材质、骨骼、24帧循环跑动动画、蒸汽特效与灯光）
├── steampunk_mech.glb        # 导出后的 glTF 2.0 角色资产（含金属 PBR 材质、表盘贴图、骨骼与 RunCycle 动画）
├── build_mech.py             # 主构建脚本：生成 .blend、导出 .glb 并自动刷新 index.html 模型索引
├── mech_parts.py             # 机甲各部件硬表面几何建模
├── mesh_utils.py             # 通用 bmesh 硬表面建模工具
├── materials.py              # 程序化 PBR 材质与内嵌压力表盘贴图
├── rig_animate.py            # 机械骨骼绑定（SteampunkMech_Rig）与 24 帧循环重型跑动动画
├── render_preview.py         # Cycles 离线渲染脚本（多视角图、8帧跑动分解图、循环跑动视频与 GIF）
└── renders/                  # 离线渲染预览图与动图
```

## 常用命令

### 1. 在 Blender 中查看并播放跑动动画

直接用 Blender 打开 `blender/steampunk_mech.blend`，按 **空格键（Space）** 即可循环播放跑动动画；按 **Numpad 0** 切换主相机视角，按 **F12** 渲染当前帧。

### 2. 重新从代码构建模型并自动更新网页展厅索引

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background --python blender/build_mech.py
```

### 3. 新增其他 `.glb` 模型后刷新 `index.html` 模型列表

```bash
python3 blender/scan_models.py
```

### 4. 修改前端源码后重新打包 `app.js`

```bash
./blender/tools/build.sh
```

### 5. 重新渲染 Cycles 预览图与跑动动画视频

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background blender/steampunk_mech.blend \
  --python blender/render_preview.py -- --mode all --samples 40
```
