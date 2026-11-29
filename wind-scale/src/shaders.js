// 全部 GLSL。自定义 ShaderMaterial 输出前统一走 tonemapping + colorspace 两个 chunk，
// 与内置材质的色调映射（ACES）保持一致。

// ---------- 天空 ----------
export const skyVert = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

// 顶 / 底色渐变 + 太阳圆盘与光晕；uFlash 让闪电时整片天空亮一下，uOvercast 把渐变压平（阴天）
export const skyFrag = /* glsl */ `
uniform vec3 uTop;
uniform vec3 uBottom;
uniform vec3 uSunDir;
uniform float uSun;
uniform float uFlash;
uniform float uOvercast;
varying vec3 vWorld;
void main() {
  vec3 dir = normalize(vWorld - cameraPosition);
  float h = clamp(dir.y, 0.0, 1.0);
  // 贴近地平线的一段保持雾色，往上才逐渐变成天顶色，和远处地面的雾接得上
  float k = smoothstep(0.0, mix(0.4, 0.12, uOvercast), h);
  vec3 col = mix(uBottom, uTop, k);
  float sd = max(dot(dir, uSunDir), 0.0);
  float glow = pow(sd, 4000.0) * 2.2 + pow(sd, 60.0) * 0.35 + pow(sd, 6.0) * 0.1;
  col += uSun * glow * vec3(1.0, 0.96, 0.88);
  col = mix(col, vec3(1.0), uFlash);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---------- 云团：实例化公告板，视空间里展开，始终正对相机 ----------
// aStorm = 0 是始终存在的晴天积云，= 1 是随 uGrow 长出的阴 / 暴雨云
export const cloudVert = /* glsl */ `
attribute vec3 aOffset;
attribute float aScale;
attribute float aRot;
attribute float aAlpha;
attribute float aShade;
attribute float aPhase;
attribute float aStorm;
attribute vec2 aUv;
uniform float uGrow;
uniform float uTime;
varying vec2 vUv;
varying float vAlpha;
varying float vShade;
varying vec2 vCorner;
void main() {
  float g0 = clamp((uGrow - aPhase * 0.6) / 0.4, 0.0, 1.0);
  float g = mix(1.0, 1.0 - pow(1.0 - g0, 3.0), aStorm);
  vec2 corner = position.xy;
  float c = cos(aRot);
  float s = sin(aRot);
  vec2 rc = mat2(c, -s, s, c) * corner * aScale * g;
  vec4 mv = modelViewMatrix * vec4(aOffset, 1.0);
  mv.x += rc.x;
  mv.y += rc.y + sin(uTime * 0.3 + aPhase * 12.0) * 0.25 * g;
  gl_Position = projectionMatrix * mv;
  vUv = (uv + aUv) * 0.5;
  vAlpha = aAlpha * g;
  vShade = aShade;
  vCorner = corner;
}`;

// uDark：0 白云 → 1 暴雨云（压暗成墨灰）
export const cloudFrag = /* glsl */ `
uniform sampler2D uMap;
uniform float uDark;
varying vec2 vUv;
varying float vAlpha;
varying float vShade;
varying vec2 vCorner;
void main() {
  float a = texture2D(uMap, vUv).a * vAlpha;
  if (a < 0.01) discard;
  vec3 col = mix(vec3(1.7), vec3(0.45, 0.5, 0.6), vShade);
  col *= 0.9 + 0.2 * (vCorner.y + 0.5); // 上亮下暗
  col = mix(col, col * vec3(0.36, 0.38, 0.42), uDark);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---------- 风流线：实例化公告板，沿各自速度在屏幕上的投影方向拉长 ----------
export const streakVert = /* glsl */ `
attribute vec3 aOffset;
attribute vec3 aVel;
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(aOffset, 1.0);
  vec3 vv = (modelViewMatrix * vec4(aVel, 0.0)).xyz;
  vec2 dir = vv.xy;
  if (length(dir) < 1e-4) dir = vec2(0.0, 1.0);
  dir = normalize(dir);
  vec2 p = position.xy * vec2(2.6, 0.55) * aSize; // 长边沿运动方向
  mv.x += dir.x * p.x - dir.y * p.y;
  mv.y += dir.y * p.x + dir.x * p.y;
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vColor = aColor;
  vAlpha = aAlpha;
}`;

export const streakFrag = /* glsl */ `
uniform sampler2D uMap;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float a = texture2D(uMap, vUv).a * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---------- 圆点粒子（雨滴落地的涟漪）：大小按世界单位给定 ----------
export const particleVert = /* glsl */ `
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
uniform float uScale; // 像素 / 单位长度（在深度 1 处）
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = max(0.0, aSize * uScale / -mv.z);
  gl_Position = projectionMatrix * mv;
  vColor = aColor;
  vAlpha = aAlpha;
}`;

export const particleFrag = /* glsl */ `
uniform sampler2D uMap;
varying vec3 vColor;
varying float vAlpha;
void main() {
  float a = texture2D(uMap, gl_PointCoord).a * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---------- 草叶：实例化，底部固定、顶部随风弯曲 ----------
// 弯曲量按高度的平方增长；行波沿 +x 传播，形成一道道草浪
export const grassVert = /* glsl */ `
attribute vec3 aOffset;
attribute vec2 aRot; // cos, sin
attribute vec3 aParams; // 高度, 相位, 色调
uniform float uTime;
uniform float uWind; // 0 ~ 1.5，已按级别映射
uniform float uWave; // 行波速度
varying vec2 vUv;
varying float vTint;
varying vec3 vNormalW;
void main() {
  float h = aParams.x;
  float k = uv.y * uv.y;
  vec3 p = position; // 宽 1、高 1 的竖条，底边在 y = 0
  p.x *= 0.085 * (1.0 - uv.y * 0.8);
  p.y *= h;
  float t = uTime;
  float sway = sin(t * (1.5 + uWind * 5.0) + aParams.y) * 0.5 + sin(t * (3.1 + uWind * 9.0) + aParams.y * 2.3) * 0.3;
  float wave = sin(aOffset.x * 0.45 - t * uWave + aOffset.z * 0.1);
  float gust = max(wave, 0.0);
  float lean = 0.05 + uWind * (0.28 + 0.2 * sway + 0.35 * gust * gust);
  float c = aRot.x;
  float s = aRot.y;
  vec3 rp = vec3(p.x * c, p.y, -p.x * s);
  rp.x += lean * k * h;
  vec3 wp = aOffset + rp;
  vNormalW = vec3(s, 0.0, c);
  vUv = uv;
  vTint = aParams.z;
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
}`;

export const grassFrag = /* glsl */ `
uniform float uLight; // 日光 / 半球光的整体明暗
uniform vec3 uSunDir;
varying vec2 vUv;
varying float vTint;
varying vec3 vNormalW;
void main() {
  vec3 dark = vec3(0.07, 0.21, 0.06);
  vec3 light = vec3(0.30, 0.58, 0.15);
  vec3 col = mix(dark, light, vUv.y * 0.85 + 0.15);
  col = mix(col, col * vec3(1.2, 1.05, 0.6), vTint * 0.45); // 一部分草偏黄
  float l = 0.55 + 0.45 * abs(dot(normalize(vNormalW), uSunDir));
  gl_FragColor = vec4(col * l * uLight, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---------- 翻滚的四边形：落叶、纸片、玻璃碎片 ----------
// 每个实例有自己的位置、朝向（四元数）、尺寸，在 世界空间里翻滚
export const leafVert = /* glsl */ `
attribute vec3 aOffset;
attribute vec4 aQuat;
attribute vec2 aSize;
attribute vec3 aColor;
attribute float aAlpha;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying vec3 vNormalW;
vec3 qrot(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
void main() {
  vec3 p = position * vec3(aSize.x, aSize.y, 1.0);
  vec3 wp = qrot(aQuat, p) + aOffset;
  vNormalW = qrot(aQuat, vec3(0.0, 0.0, 1.0));
  gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
  vUv = uv;
  vColor = aColor;
  vAlpha = aAlpha;
}`;

// uShape：0 叶形（两端尖） 1 方形
export const leafFrag = /* glsl */ `
uniform float uLight;
uniform vec3 uSunDir;
uniform float uShape;
varying vec2 vUv;
varying vec3 vColor;
varying float vAlpha;
varying vec3 vNormalW;
void main() {
  float a = 1.0;
  if (uShape < 0.5) {
    float x = abs(vUv.x - 0.5) * 2.0;
    float halfW = sin(vUv.y * 3.14159);
    a = 1.0 - smoothstep(halfW - 0.14, halfW, x);
  }
  if (a * vAlpha < 0.02) discard;
  float l = 0.55 + 0.45 * abs(dot(normalize(vNormalW), uSunDir));
  gl_FragColor = vec4(vColor * l * uLight, a * vAlpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// ---------- 柔边圆点公告板：灰尘、烟 ----------
export const spriteVert = /* glsl */ `
attribute vec3 aOffset;
attribute float aSize;
attribute float aAlpha;
attribute vec3 aColor;
varying vec2 vUv;
varying float vAlpha;
varying vec3 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(aOffset, 1.0);
  mv.xy += position.xy * aSize;
  gl_Position = projectionMatrix * mv;
  vUv = uv;
  vAlpha = aAlpha;
  vColor = aColor;
}`;

export const spriteFrag = /* glsl */ `
uniform sampler2D uMap;
uniform float uLight;
varying vec2 vUv;
varying float vAlpha;
varying vec3 vColor;
void main() {
  float a = texture2D(uMap, vUv).a * vAlpha;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vColor * uLight, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
