// 通用 GLSL 着色器库（自适应 16:9 / 9:16 宽高比）

export const NEBULA_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.9999, 1.0);
}
`;

export const NEBULA_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;
uniform float uIntensity;
uniform float uFlash;
uniform float uSplit;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 centered = vUv - 0.5;
  vec2 p = uAspect >= 1.0 ? centered * vec2(uAspect, 1.0) : centered * vec2(1.0, 1.0 / max(0.2, uAspect));
  float r = length(p);

  float t = uTime * 0.09;
  float n1 = fbm(p * 2.2 + vec2(t, -t * 0.6));
  float n2 = fbm(p * 3.6 - vec2(t * 0.7, t * 0.4) + n1 * 1.4);
  float cloud = smoothstep(0.22, 0.88, n2);

  vec3 col = vec3(0.014, 0.022, 0.048);
  float axis = uAspect >= 1.0 ? p.x : -p.y * 0.65;
  float leftMask = smoothstep(0.25, -0.55, axis);
  float rightMask = smoothstep(-0.25, 0.55, axis);
  float centerMask = exp(-r * r * 2.1);

  vec3 cosmic = mix(uColorA, uColorB, smoothstep(0.15, 0.85, n1)) * cloud * (0.42 + 0.72 * centerMask);
  vec3 bipolar = (uColorA * leftMask + uColorB * rightMask) * (0.28 + 0.78 * cloud);

  col += mix(cosmic, bipolar, uSplit) * uIntensity;
  col += uColorC * pow(cloud, 3.0) * centerMask * 0.32 * uIntensity;
  col += vec3(0.95, 0.97, 1.0) * uFlash * (0.35 + 0.65 * exp(-r * r * 1.8));

  float vig = smoothstep(1.38, 0.34, r);
  col *= (0.44 + 0.56 * vig);
  gl_FragColor = vec4(col, 1.0);
}
`;

export const STAR_VERT = /* glsl */ `
attribute float aSize;
attribute float aSeed;
attribute vec3 aColor;
varying vec3 vColor;
varying float vAlpha;
uniform float uTime;
uniform float uWarp;

void main() {
  vec3 pos = position;
  if (uWarp > 0.01) {
    pos.z = mod(pos.z + uTime * 38.0 * uWarp + 90.0, 180.0) - 90.0;
  }
  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  float twinkle = 0.68 + 0.32 * sin(uTime * (2.2 + aSeed * 3.5) + aSeed * 41.0);
  float dist = max(6.0, -mvPosition.z);
  gl_PointSize = aSize * (190.0 / dist) * (1.0 + uWarp * 0.55);
  vColor = aColor;
  vAlpha = twinkle * smoothstep(125.0, 22.0, dist);
}
`;

export const STAR_FRAG = /* glsl */ `
precision highp float;
varying vec3 vColor;
varying float vAlpha;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float core = exp(-d * d * 28.0);
  float halo = exp(-d * d * 7.5) * 0.55;
  vec3 col = vColor * (halo + core * 1.6) + vec3(core * 0.65);
  gl_FragColor = vec4(col, (core + halo) * vAlpha);
}
`;

export const CURTAIN_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

export const CURTAIN_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uOpacity;
uniform vec3 uColor;
void main() {
  vec2 grid = abs(fract(vUv * vec2(26.0, 14.0) - 0.5) - 0.5) / fwidth(vUv * vec2(26.0, 14.0));
  float line = 1.0 - min(min(grid.x, grid.y), 1.0);
  float scan = 0.5 + 0.5 * sin(vUv.y * 55.0 - uTime * 9.0);
  float edge = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x)
             * smoothstep(0.0, 0.16, vUv.y) * smoothstep(1.0, 0.84, vUv.y);
  gl_FragColor = vec4(uColor * (1.25 + 0.7 * line), (line * 0.85 + 0.16 * scan) * edge * uOpacity);
}
`;

export const SHOCKWAVE_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

export const SHOCKWAVE_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uProgress;
uniform vec3 uColor;
void main() {
  float r = length((vUv - 0.5) * 2.0);
  float radius = mix(0.03, 0.96, uProgress);
  float thickness = mix(0.08, 0.025, uProgress);
  float ring = exp(-pow((r - radius) / thickness, 2.0));
  float inner = exp(-pow((r - radius * 0.76) / (thickness * 1.8), 2.0)) * 0.35;
  float fade = (1.0 - smoothstep(0.55, 1.0, uProgress)) * smoothstep(0.0, 0.05, uProgress);
  gl_FragColor = vec4(uColor * (ring * 1.8 + inner) + vec3(ring * 0.65), (ring + inner) * fade);
}
`;

export const ATMOS_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vViewDir;
void main() {
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}
`;

export const ATMOS_FRAG = /* glsl */ `
precision highp float;
varying vec3 vNormal;
varying vec3 vViewDir;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uGoldMix;
uniform float uOpacity;
void main() {
  float ndv = max(0.0, dot(vNormal, vViewDir));
  float rimNarrow = pow(1.0 - ndv, 4.4);
  float topSunrise = smoothstep(-0.2, 0.85, vNormal.y);
  vec3 rim = mix(uColorA, uColorB, clamp(vNormal.x * 0.5 + 0.5, 0.0, 1.0));
  vec3 sunCol = mix(rim, vec3(1.0, 0.72, 0.24), uGoldMix * (0.55 + 0.45 * topSunrise));
  float alpha = rimNarrow * (0.45 + 0.55 * topSunrise) * uOpacity;
  gl_FragColor = vec4(sunCol * 1.15, clamp(alpha, 0.0, 0.88));
}
`;

export const HOLO_CORE_VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;
void main() {
  vLocalPos = position;
  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vViewDir = normalize(-mvPos.xyz);
  gl_Position = projectionMatrix * mvPos;
}
`;

export const HOLO_CORE_FRAG = /* glsl */ `
precision highp float;
varying vec3 vNormal;
varying vec3 vViewDir;
varying vec3 vLocalPos;
uniform float uTime;
uniform vec3 uColor;
uniform vec3 uInnerColor;
void main() {
  float ndv = max(0.0, dot(normalize(vNormal), normalize(vViewDir)));
  float fresnel = pow(1.0 - ndv, 2.3);
  float bands = 0.5 + 0.5 * sin(vLocalPos.y * 14.0 - uTime * 3.5);
  float grid = smoothstep(0.86, 0.98, abs(sin(vLocalPos.y * 9.0))) * 0.35;
  vec3 base = mix(uInnerColor * 0.38, uColor * 0.72, ndv * 0.65 + bands * 0.2);
  vec3 col = base + uColor * (fresnel * 1.75 + grid) + vec3(pow(fresnel, 4.0) * 0.6);
  gl_FragColor = vec4(col, 0.94);
}
`;
