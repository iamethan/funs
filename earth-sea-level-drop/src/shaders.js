// 所有 GLSL 都集中在这里。着色器里不要重复声明 precision / 矩阵 uniform，three.js 会自动补上。
import { MAX_DEPTH, MAX_HEIGHT } from './config.js';

// 公共片段：高程图解码 + 高程到画面偏移的映射
const HEIGHT_GLSL = /* glsl */ `
uniform sampler2D uHeight;
uniform vec2 uHeightParams; // x: 量化步长（米），y: 偏移（米）
uniform vec3 uVis; // x: 海洋夸张，y: 陆地夸张，z: 指数

// 高程图是 12 位编码拆成 R（高 8 位）+ G（低 4 位，左对齐）
float decodeHeight(vec4 t) {
  return (t.r * 4080.0 + t.g * 15.9375) * uHeightParams.x - uHeightParams.y;
}

float visualOffset(float e) {
  return e < 0.0
    ? -uVis.x * pow(-e / ${MAX_DEPTH.toFixed(1)}, uVis.z)
    : uVis.y * pow(e / ${MAX_HEIGHT.toFixed(1)}, uVis.z);
}
`;

const SPHERE_VARYINGS = /* glsl */ `
varying vec2 vUv;
varying vec3 vSphereNormal;
varying vec3 vPos;
`;

export const terrainVertex = /* glsl */ `
${HEIGHT_GLSL}
${SPHERE_VARYINGS}

void main() {
  vUv = uv;
  vec3 n = normalize(position);
  float e = decodeHeight(texture2D(uHeight, uv));
  vSphereNormal = n;
  vPos = (modelMatrix * vec4(n * (1.0 + visualOffset(e)), 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;

export const terrainFragment = /* glsl */ `
${HEIGHT_GLSL}
uniform sampler2D uDay;
uniform float uSeaLevel;
uniform vec3 uSunDir;
uniform vec3 uCamPos;
uniform vec2 uTexel;
uniform float uBump;
uniform vec3 uSand;
uniform vec3 uTan;
uniform vec3 uBrown;
uniform vec3 uSlate;
uniform vec3 uDeep;
uniform vec3 uHadal;
uniform vec3 uSky;
${SPHERE_VARYINGS}

// 海床按"绝对高程"上色：大陆架沙色 → 大陆坡棕色 → 深海平原青灰 → 海沟近黑
vec3 seabedColor(float depth) {
  float a = smoothstep(0.0, 200.0, depth);
  float b = smoothstep(200.0, 1500.0, depth);
  float c = smoothstep(1500.0, 3500.0, depth);
  float d = smoothstep(3500.0, 5500.0, depth);
  float f = smoothstep(5500.0, 9500.0, depth);
  vec3 col = uSand;
  col = mix(col, uTan, a);
  col = mix(col, uBrown, b);
  col = mix(col, uSlate, c);
  col = mix(col, uDeep, d);
  col = mix(col, uHadal, f);
  return col;
}

// 便宜的二维值噪声，只给海床加一点沉积物质感
float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y);
}

void main() {
  vec3 nS = normalize(vSphereNormal);

  // 用高程图梯度做逐像素凹凸：东 / 北方向的坡度
  float hC = decodeHeight(texture2D(uHeight, vUv));
  float hE = decodeHeight(texture2D(uHeight, vUv + vec2(uTexel.x, 0.0)));
  float hW = decodeHeight(texture2D(uHeight, vUv - vec2(uTexel.x, 0.0)));
  float hN = decodeHeight(texture2D(uHeight, vUv + vec2(0.0, uTexel.y)));
  float hS = decodeHeight(texture2D(uHeight, vUv - vec2(0.0, uTexel.y)));
  float lat = (vUv.y - 0.5) * 3.14159265;
  float eastArc = max(6.2831853 * uTexel.x * cos(lat), 0.002);
  float northArc = 3.14159265 * uTexel.y;
  vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), nS));
  vec3 north = cross(nS, east);
  vec2 slope = vec2(
    (visualOffset(hE) - visualOffset(hW)) / (2.0 * eastArc),
    (visualOffset(hN) - visualOffset(hS)) / (2.0 * northArc));
  vec3 N = normalize(nS - (east * slope.x + north * slope.y) * uBump);

  // 反照率：陆地用白天贴图，海床用调色板
  vec3 day = texture2D(uDay, vUv).rgb;
  vec3 daySrgb = pow(day, vec3(1.0 / 2.2));
  float bluish = smoothstep(0.08, 0.25, daySrgb.b - max(daySrgb.r, daySrgb.g)); // 贴图里仍是海水的像素
  float nearCoast = 1.0 - smoothstep(0.0, 150.0, hC);
  vec3 land = mix(day, uSand * 0.85, bluish * nearCoast * 0.85);
  vec3 seabed = seabedColor(-hC);
  float steep = clamp(length(slope) * 40.0, 0.0, 1.0); // 坡度大的地方稍微提亮，像晕渲图
  float grain = valueNoise(vUv * 90.0) * 0.5 + valueNoise(vUv * 260.0) * 0.5;
  seabed *= (0.86 + 0.28 * steep) * (0.92 + 0.16 * grain);
  vec3 albedo = mix(seabed, land, smoothstep(0.0, 12.0, hC));

  // 刚露出水面的海床是湿的：更暗、带高光，随高程差增大慢慢变干
  float wet = hC < 0.0 ? exp(-max(hC - uSeaLevel, 0.0) / 150.0) : 0.0;
  albedo *= mix(1.0, 0.55, wet);

  // 光照
  vec3 L = normalize(uSunDir);
  vec3 V = normalize(uCamPos - vPos);
  vec3 H = normalize(L + V);
  float ndl = dot(N, L);
  float diff = clamp((ndl + 0.12) / 1.12, 0.0, 1.0);
  vec3 sun = vec3(1.0, 0.97, 0.92) * 1.25;
  vec3 ambient = vec3(0.20, 0.23, 0.29) * (0.7 + 0.3 * N.y);
  vec3 color = albedo * (sun * diff + ambient);
  float spec = pow(max(dot(N, H), 0.0), 48.0) * wet * 0.45 * clamp(ndl * 4.0, 0.0, 1.0);
  color += sun * spec;

  // 边缘的大气散射
  float rim = pow(1.0 - clamp(dot(nS, V), 0.0, 1.0), 3.0);
  color += uSky * rim * 0.35 * (0.35 + 0.65 * clamp(ndl, 0.0, 1.0));

  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const oceanVertex = /* glsl */ `
${SPHERE_VARYINGS}

void main() {
  vUv = uv;
  vSphereNormal = normalize(mat3(modelMatrix) * normal);
  vPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;

export const oceanFragment = /* glsl */ `
${HEIGHT_GLSL}
uniform float uSeaLevel;
uniform vec3 uSunDir;
uniform vec3 uCamPos;
uniform float uTime;
uniform vec3 uShallow;
uniform vec3 uDeep;
uniform vec3 uSky;
${SPHERE_VARYINGS}

void main() {
  // 只有海床低于当前海平面的地方才有水
  float e = decodeHeight(texture2D(uHeight, vUv));
  if (e >= uSeaLevel) discard;
  float depth = uSeaLevel - e; // 水柱高度（米）

  vec3 nS = normalize(vSphereNormal);
  vec3 V = normalize(uCamPos - vPos);

  // 轻微波纹：在东 / 北切平面里叠加两组正弦波，只影响高光
  vec3 east = normalize(cross(vec3(0.0, 1.0, 0.0), nS));
  vec3 north = cross(nS, east);
  float t = uTime;
  float w1 = sin(vUv.x * 320.0 + t * 0.9 + sin(vUv.y * 160.0 - t * 0.6) * 2.0);
  float w2 = sin(vUv.y * 260.0 - t * 0.8 + cos(vUv.x * 180.0 + t * 0.5) * 2.0);
  vec3 N = normalize(nS + (east * w1 + north * w2) * 0.02);

  float dn = clamp(depth / 2500.0, 0.0, 1.0);
  vec3 base = mix(uShallow, uDeep, pow(dn, 0.5));
  float fres = pow(1.0 - clamp(dot(nS, V), 0.0, 1.0), 3.5);
  vec3 col = base + uSky * fres * 0.6;

  vec3 H = normalize(normalize(uSunDir) + V);
  float spec = pow(max(dot(N, H), 0.0), 220.0) * 1.6;
  col += vec3(1.0, 0.95, 0.85) * spec;

  // 岸边浪花：水柱很浅的地方一条亮带，带一点起伏
  float foam = (1.0 - smoothstep(0.0, 70.0, depth)) * (0.7 + 0.3 * sin(depth * 0.05 - t * 1.5));
  col = mix(col, vec3(0.93, 0.97, 1.0), foam * 0.75);

  float alpha = mix(0.45, 0.95, smoothstep(0.0, 800.0, depth));
  alpha = max(alpha, foam * 0.85);
  alpha = max(alpha, fres * 0.9);

  gl_FragColor = vec4(col, alpha);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

export const atmosphereVertex = /* glsl */ `
varying vec3 vPos;

void main() {
  vPos = (modelMatrix * vec4(position, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
}
`;

// 画在背面：只看到行星轮廓外侧的那一圈，用视线到地心的最近距离算衰减
export const atmosphereFragment = /* glsl */ `
uniform vec3 uCamPos;
uniform vec3 uColor;
uniform float uInner;
uniform float uOuter;
varying vec3 vPos;

void main() {
  vec3 d = normalize(vPos - uCamPos);
  float rho = length(vPos - d * dot(vPos, d));
  float t = clamp((rho - uInner) / (uOuter - uInner), 0.0, 1.0);
  float intensity = pow(1.0 - t, 2.2);
  gl_FragColor = vec4(uColor, intensity * 0.9);
  #include <colorspace_fragment>
}
`;

export const starsVertex = /* glsl */ `
attribute float aSize;
varying vec3 vColor;
uniform float uPixelRatio;

void main() {
  vColor = color;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_PointSize = aSize * uPixelRatio * (300.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
}
`;

export const starsFragment = /* glsl */ `
varying vec3 vColor;

void main() {
  float d = length(gl_PointCoord - vec2(0.5));
  float alpha = smoothstep(0.5, 0.1, d);
  gl_FragColor = vec4(vColor, alpha);
  #include <colorspace_fragment>
}
`;
