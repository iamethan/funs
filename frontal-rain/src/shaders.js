// 全部 GLSL。自定义 ShaderMaterial 输出前统一走 tonemapping + colorspace 两个 chunk，
// 与内置材质的色调映射保持一致。

export const skyVert = /* glsl */ `
varying vec3 vWorld;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

// 顶 / 底色渐变 + 太阳圆盘与光晕；uFlash 让闪电时整片天空亮一下
export const skyFrag = /* glsl */ `
uniform vec3 uTop;
uniform vec3 uBottom;
uniform vec3 uSunDir;
uniform float uSun;
uniform float uFlash;
varying vec3 vWorld;
void main() {
  vec3 dir = normalize(vWorld - cameraPosition);
  float h = clamp(dir.y, 0.0, 1.0);
  // 贴近地平线的一段保持雾色，往上才逐渐变蓝，和远处地面的雾接得上
  vec3 col = mix(uBottom, uTop, smoothstep(0.0, 0.4, h));
  float sd = max(dot(dir, uSunDir), 0.0);
  float glow = pow(sd, 4000.0) * 2.2 + pow(sd, 60.0) * 0.35 + pow(sd, 6.0) * 0.1;
  col += uSun * glow * vec3(1.0, 0.96, 0.88);
  col = mix(col, vec3(1.0), uFlash);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export const airVert = /* glsl */ `
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vView;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * normal);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

// 气团体积：一个覆盖全域的盒子，片元里按锋面平面裁到冷 / 暖一侧，
// 叠加随风滚动的三维噪声，朝向盒顶淡出，斜看时略浓（菲涅耳）
export const airFrag = /* glsl */ `
uniform vec3 uColor;
uniform float uTime;
uniform float uAlpha;
uniform float uFrontX;
uniform float uSlope;
uniform float uSide; // -1 冷空气（d < 0 一侧），+1 暖空气（d > 0 一侧）
uniform float uGroundBoost; // 近地面加浓
uniform vec3 uWind; // 噪声滚动速度
uniform float uTopY;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vView;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.1, 0.2, 0.3));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash(i + vec3(0.0, 1.0, 0.0)), hash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash(i + vec3(0.0, 0.0, 1.0)), hash(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash(i + vec3(0.0, 1.0, 1.0)), hash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z);
}

void main() {
  float d = (vWorld.x - uFrontX) + vWorld.y * uSlope;
  float edge = smoothstep(0.0, 2.0, uSide * d);
  if (edge <= 0.002) discard;
  float n = noise(vWorld * 0.09 + uWind * uTime) * 0.65 + noise(vWorld * 0.23 + uWind * uTime * 2.5) * 0.35;
  float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.0);
  float top = 1.0 - smoothstep(uTopY - 10.0, uTopY, vWorld.y);
  float ground = 1.0 + uGroundBoost * (1.0 - smoothstep(0.0, 9.0, vWorld.y));
  float a = uAlpha * edge * top * ground * (0.35 + 0.65 * n) * (0.55 + 0.9 * fres);
  gl_FragColor = vec4(uColor * (0.8 + 0.4 * n), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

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

// 云团：实例化的公告板四边形，在视空间里展开，始终正对相机；按 uGrow 逐个错峰长出
export const cloudVert = /* glsl */ `
attribute vec3 aOffset;
attribute float aScale;
attribute float aRot;
attribute float aAlpha;
attribute float aShade;
attribute float aPhase;
attribute vec2 aUv;
uniform float uGrow;
uniform float uTime;
varying vec2 vUv;
varying float vAlpha;
varying float vShade;
varying vec2 vCorner;
void main() {
  float g = clamp((uGrow - aPhase * 0.6) / 0.4, 0.0, 1.0);
  g = 1.0 - pow(1.0 - g, 3.0);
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

export const cloudFrag = /* glsl */ `
uniform sampler2D uMap;
varying vec2 vUv;
varying float vAlpha;
varying float vShade;
varying vec2 vCorner;
void main() {
  float a = texture2D(uMap, vUv).a * vAlpha;
  if (a < 0.01) discard;
  vec3 col = mix(vec3(1.7), vec3(0.45, 0.5, 0.6), vShade);
  col *= 0.9 + 0.2 * (vCorner.y + 0.5); // 上亮下暗
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
