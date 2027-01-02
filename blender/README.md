# Steampunk Boiler Mech (Blender 3D Model & Running Animation)

基于蒸汽朋克重装锅炉机甲概念图，使用 Blender Python API（适配 Blender 5.3）全程序化构建的高精度 3D 机甲模型、机械骨骼绑定（Rig）与无缝循环跑动动画（`RunCycle`）。

## 目录结构

```text
blender/
├── steampunk_mech.blend      # 完整 Blender 工程（含模型、PBR材质、骨骼、24帧循环跑动动画、蒸汽特效、灯光与相机）
├── steampunk_mech.glb        # 纯机甲角色 glTF 2.0 资产（含骨骼与 RunCycle 动画，可直接导入 Web/Unity/Unreal）
├── build_mech.py             # 主构建脚本：生成完整场景并导出 .blend 与 .glb
├── mech_parts.py             # 机甲各部件硬表面几何建模（胸甲齿轮锅炉、头盔面具、压力表、双烟囱、螺旋桨、机械拳与装甲靴）
├── mesh_utils.py             # 通用 bmesh 硬表面工具（齿圈、波纹管、铆钉环、穹顶、弧形装甲、螺旋桨叶片）
├── materials.py              # 程序化 PBR 材质（做旧红铜/黄铜、暗铸铁、自发光护目镜/气阀/炉芯、内嵌压力表盘贴图与蒸汽云）
├── rig_animate.py            # 机械骨骼绑定（SteampunkMech_Rig）与 24 帧循环重型跑动动画（含落脚贴地校准与次级机械运动）
├── render_preview.py         # Cycles 离线渲染脚本（多视角图、8帧跑动分解图、循环跑动视频与 GIF）
└── renders/
    ├── hero_34_rest.png          # 3/4 视角静态展示图（贴合原画视角）
    ├── hero_running_action.png   # 跑动冲刺定格特写
    ├── turnaround_rest.png       # 四视角三视图（正 / 右侧 / 左侧 / 背）
    ├── run_contact_sheet.png     # 8 帧跑动步态分解图
    ├── run_cycle.gif             # 循环跑动动画 GIF 预览
    └── run_cycle.mp4             # 循环跑动动画 MP4（已由仓库 .gitignore 忽略）
```

## 模型与动画亮点

- **高度还原原画细节**：
  - 胸前 16 齿重型黄铜大齿轮 + 铆钉凸起穹顶锅炉舱 + 暖琥珀色中心炉灯与左下炉口灯
  - 铆钉圆顶铜盔 + 左侧微型蒸汽哨管 + 双圆形发光白光护目镜 + 红色发光呼吸阀防毒面具 + 双侧波纹呼吸软管
  - 非对称右肩专属配件：带刻度红区与独立 3D 指针的圆形蒸汽压力表 + 侧面 U 形法兰铜管
  - 背部双高耸铆钉黄铜烟囱（顶部渐扩烟帽 + 动画翻涌蒸汽云）+ 双 6 叶旋转黄铜散热螺旋桨 + 锅炉背包与阀门手轮
  - 暗铸铁关节骨架、粗壮肘鼓、铆钉黄铜护腕与全关节握拳机械手、圆形黄铜护膝盖与铆钉铜头重装靴
- **重型机械跑动动画（`RunCycle`，24 fps / 24 帧无缝循环）**：
  - 针对硬表面机甲采用刚性骨骼父子绑定（零橡皮筋形变）
  - 重心前倾冲刺姿态、明显腾空相位、高抬腿后蹬与异侧大力摆拳，并通过逐帧几何求值自动校准脚底贴地高度（不穿模、不悬空）
  - 同步包含机械次级运动：肩甲 2 帧惯性弹跳、背部双螺旋桨持续高速旋转、右肩压力表指针随脚步震动抖动、烟囱蒸汽随冲刺向后飘散、地面石砖纹理同步滚动

## 使用方式

### 1. 在 Blender 中查看并播放跑动动画

直接用 Blender 打开 `steampunk_mech.blend`，按 **空格键（Space）** 即可实时循环播放跑动动画；按 **Numpad 0** 可切换到主相机视角，按 **F12** 渲染当前帧。

### 2. 重新从代码构建 `.blend` 与 `.glb`

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background --python blender/build_mech.py
```

### 3. 重新渲染预览图与跑动动画视频

```bash
# 渲染多视角图与跑动分解图
/Applications/Blender.app/Contents/MacOS/Blender --background blender/steampunk_mech.blend \
  --python blender/render_preview.py -- --mode stills --samples 40

# 渲染 24fps 循环跑动 MP4 与 GIF
/Applications/Blender.app/Contents/MacOS/Blender --background blender/steampunk_mech.blend \
  --python blender/render_preview.py -- --mode video --samples 32
```
