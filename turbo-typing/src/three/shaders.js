// 手写 GLSL 3D 天空穹顶（含柔和太阳、飘云、赛博落日、极光星空）与动态波光海面着色器
import * as THREE from 'three';

export function createSkyDome(chapter) {
  const modeMap = { sunny: 0, coastal: 1, desert: 2, neon: 3, alpine: 4 };
  const mode = modeMap[chapter.key] ?? 0;

  const palettes = {
    sunny:   { top: '#1d6ce0', mid: '#63b8ff', bot: '#fff2cc', sun: '#fff8d6', sunDir: [0.32, 0.34, -0.88] },
    coastal: { top: '#0284c7', mid: '#38bdf8', bot: '#d9f5ff', sun: '#fffbe0', sunDir: [0.38, 0.30, -0.87] },
    desert:  { top: '#581c5c', mid: '#ea580c', bot: '#fde68a', sun: '#fff0b3', sunDir: [0.06, 0.21, -0.97] },
    neon:    { top: '#050516', mid: '#1d124a', bot: '#86198f', sun: '#fde047', sunDir: [0.0, 0.16, -0.98] },
    alpine:  { top: '#071330', mid: '#173b80', bot: '#9ad8fa', sun: '#e0f2fe', sunDir: [-0.25, 0.25, -0.93] },
  };
  const pal = palettes[chapter.key] || palettes.sunny;
  const sd = new THREE.Vector3(...pal.sunDir).normalize();

  const uniforms = {
    uTime: { value: 0 },
    uMode: { value: mode },
    uTop: { value: new THREE.Color(pal.top) },
    uMid: { value: new THREE.Color(pal.mid) },
    uBot: { value: new THREE.Color(pal.bot) },
    uSunColor: { value: new THREE.Color(pal.sun) },
    uSunDir: { value: sd },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uMode;
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uBot;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      varying vec3 vDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.03;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);

        // 三段平滑大气渐变
        vec3 col = mix(uBot, uMid, smoothstep(0.0, 0.32, h));
        col = mix(col, uTop, smoothstep(0.24, 0.85, h));

        // 地平线微亮大气辉光
        float horiz = exp(-abs(d.y) * 9.0);
        col += uBot * horiz * 0.22;

        float sunDot = max(dot(d, normalize(uSunDir)), 0.0);

        if (uMode < 2.5) {
          // 阳光 / 海滨 / 沙漠：明亮太阳 + 柔和光晕 + 柔和飘云
          col += uSunColor * pow(sunDot, 22.0) * 0.48;
          col += vec3(1.0, 0.99, 0.94) * smoothstep(0.9984, 0.9994, sunDot) * 1.15;

          if (d.y > 0.03) {
            vec2 cuv = d.xz / (d.y + 0.22) * 1.35 + vec2(uTime * 0.018, uTime * 0.006);
            float cl = fbm(cuv);
            float cloudMask = smoothstep(0.52, 0.78, cl) * smoothstep(0.03, 0.18, d.y) * smoothstep(0.85, 0.28, d.y);
            vec3 cloudCol = mix(vec3(1.0, 0.99, 0.98), uBot * 1.06, uMode > 1.5 ? 0.55 : 0.18);
            col = mix(col, cloudCol, cloudMask * 0.72);
          }
        } else if (uMode < 3.5) {
          // 霓虹都市：璀璨星夜 + 扫描线赛博落日 + 紫青辉光
          if (d.y > 0.08) {
            vec2 suv = floor(d.xz / (d.y + 0.35) * 85.0);
            float st = hash(suv);
            float tw = 0.65 + 0.35 * sin(uTime * 2.6 + st * 40.0);
            if (st > 0.986) col += vec3(0.85, 0.95, 1.0) * tw * smoothstep(0.08, 0.32, d.y);
          }
          // 赛博落日圆盘与水平切线
          float sunDisc = smoothstep(0.982, 0.985, sunDot);
          float stripes = step(0.28, fract(d.y * 58.0));
          float stripeZone = smoothstep(0.18, 0.05, d.y);
          float mask = sunDisc * mix(1.0, stripes, stripeZone);
          vec3 synthSun = mix(vec3(1.0, 0.22, 0.62), vec3(1.0, 0.90, 0.28), smoothstep(0.06, 0.24, d.y));
          col = mix(col, synthSun * 1.2, mask);
          col += vec3(0.95, 0.25, 0.72) * pow(sunDot, 10.0) * 0.45;
          col += vec3(0.10, 0.85, 0.96) * exp(-abs(d.y - 0.01) * 18.0) * 0.38;
        } else {
          // 雪山巅峰：繁星 + 动态流动双色极光光幕
          if (d.y > 0.06) {
            vec2 suv = floor(d.xz / (d.y + 0.35) * 90.0);
            float st = hash(suv);
            float tw = 0.6 + 0.4 * sin(uTime * 2.2 + st * 50.0);
            if (st > 0.984) col += vec3(0.9, 0.97, 1.0) * tw * smoothstep(0.06, 0.28, d.y);
          }
          float wave = sin(d.x * 5.2 + uTime * 0.55) * 0.09 + sin(d.x * 11.0 - uTime * 0.35) * 0.04;
          float band = exp(-abs(d.y - (0.30 + wave)) * 12.5);
          float shimmer = 0.55 + 0.45 * noise(vec2(d.x * 9.0 + uTime * 0.25, d.y * 4.0));
          vec3 auroraCol = mix(vec3(0.15, 0.95, 0.68), vec3(0.32, 0.72, 1.0), smoothstep(-0.3, 0.4, d.x));
          col += auroraCol * band * shimmer * smoothstep(-0.4, -0.95, d.z) * 0.95;
          col += vec3(0.85, 0.96, 1.0) * pow(sunDot, 16.0) * 0.25;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const mesh = new THREE.Mesh(new THREE.SphereGeometry(340, 32, 20), mat);
  mesh.frustumCulled = false;
  return {
    mesh,
    update(time) {
      uniforms.uTime.value = time;
    },
    dispose() {
      mesh.geometry.dispose();
      mat.dispose();
    },
  };
}

export function createOceanMaterial() {
  const uniforms = {
    uTime: { value: 0 },
    uScroll: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorld;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uScroll;
      varying vec2 vUv;
      varying vec3 vWorld;

      void main() {
        float distFromShore = clamp(vUv.x, 0.0, 1.0);
        vec3 shallow = vec3(0.08, 0.78, 0.88);
        vec3 deep = vec3(0.02, 0.36, 0.72);
        vec3 col = mix(shallow, deep, smoothstep(0.02, 0.35, distFromShore));

        // 流动波光与闪亮高光条纹
        float wz = vWorld.z - uScroll;
        float w1 = sin(wz * 0.28 + vWorld.x * 0.16 + uTime * 2.4);
        float w2 = sin(wz * 0.55 - vWorld.x * 0.24 + uTime * 3.1);
        float sparkle = smoothstep(0.76, 0.98, (w1 + w2) * 0.5);
        col += vec3(0.75, 0.96, 1.0) * sparkle * 0.42;

        // 贴近海滩的动态白色浪花线
        float foamWave = sin(wz * 0.18 + uTime * 2.1) * 0.008;
        float foam = smoothstep(0.042 + foamWave, 0.008 + foamWave, distFromShore);
        col = mix(col, vec3(0.95, 0.99, 1.0), foam * 0.85);

        // 远景柔和海雾融合
        float fogDist = clamp((-vWorld.z - 65.0) / 195.0, 0.0, 1.0);
        col = mix(col, vec3(0.68, 0.90, 1.0), fogDist * 0.78);

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  return { mat, uniforms };
}
