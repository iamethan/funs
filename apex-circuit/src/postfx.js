// 电影级后处理管线（零 addon 依赖）：
// 场景 → HDR HalfFloat RT（MSAA）→ 3 级金字塔宽域 Bloom（1/2, 1/4, 1/8）
// → 合成：速度径向模糊、氮气色差、克制太阳光学暖眩、多级 Bloom、ACES 色调映射、主题级冷暖分离与电影对比度、轻暗角、细腻颗粒、sRGB 输出。
import * as THREE from 'three';

const VERT = /* glsl */`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const BRIGHT_FRAG = /* glsl */`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  uniform float uThreshold, uKnee;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv + uTexel * vec2(-0.5, -0.5)).rgb;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(0.5, -0.5)).rgb;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-0.5, 0.5)).rgb;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(0.5, 0.5)).rgb;
    c *= 0.25;
    float l = max(c.r, max(c.g, c.b));
    float soft = clamp(l - uThreshold + uKnee, 0.0, 2.0 * uKnee);
    soft = soft * soft / (4.0 * uKnee + 1e-4);
    float w = max(soft, l - uThreshold) / max(l, 1e-4);
    // 压制极亮单像素萤火虫闪烁
    vec3 outC = min(c * w, vec3(6.0));
    gl_FragColor = vec4(outC, 1.0);
  }
`;

const DOWNSAMPLE_FRAG = /* glsl */`
  uniform sampler2D tDiffuse;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.25;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.0, -1.0)).rgb * 0.1875;
    c += texture2D(tDiffuse, vUv + uTexel * vec2( 1.0, -1.0)).rgb * 0.1875;
    c += texture2D(tDiffuse, vUv + uTexel * vec2(-1.0,  1.0)).rgb * 0.1875;
    c += texture2D(tDiffuse, vUv + uTexel * vec2( 1.0,  1.0)).rgb * 0.1875;
    gl_FragColor = vec4(c, 1.0);
  }
`;

const BLUR_FRAG = /* glsl */`
  uniform sampler2D tDiffuse;
  uniform vec2 uDir;
  varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tDiffuse, vUv).rgb * 0.227027;
    vec2 o1 = uDir * 1.3846153846, o2 = uDir * 3.2307692308;
    c += (texture2D(tDiffuse, vUv + o1).rgb + texture2D(tDiffuse, vUv - o1).rgb) * 0.3162162162;
    c += (texture2D(tDiffuse, vUv + o2).rgb + texture2D(tDiffuse, vUv - o2).rgb) * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }
`;

const COMPOSITE_FRAG = /* glsl */`
  uniform sampler2D tScene, tBloom1, tBloom2, tBloom3;
  uniform float uSpeed, uNitro, uBloom, uTime, uExposure;
  uniform float uContrast, uSaturation, uSunVis;
  uniform vec3 uShadowTint, uHighlightTint, uSunColor;
  uniform vec2 uAspect, uSunScreen;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

  void main() {
    vec2 uv = vUv;
    vec2 d = uv - 0.5;
    vec2 da = vec2(d.x * uAspect.x, d.y);
    float r2 = dot(da, da);

    // 径向速度模糊：仅在高速/氮气边缘生效，画面中心始终锐利
    float rad = (uSpeed * 0.011 + uNitro * 0.014) * smoothstep(0.06, 0.72, r2);
    vec3 col = vec3(0.0);
    if (rad > 0.0004) {
      float wsum = 0.0;
      for (int i = 0; i < 6; i++) {
        float t = float(i) / 5.0;
        float w = 1.0 - t * 0.55;
        col += texture2D(tScene, uv - d * rad * t).rgb * w;
        wsum += w;
      }
      col /= wsum;
    } else {
      col = texture2D(tScene, uv).rgb;
    }

    // 极轻边缘色散（氮气时增强）
    float ca = (0.0005 + uNitro * 0.0024 + uSpeed * 0.0007) * r2;
    if (ca > 1e-6) {
      col.r = mix(col.r, texture2D(tScene, uv + d * ca).r, 0.55);
      col.b = mix(col.b, texture2D(tScene, uv - d * ca).b, 0.55);
    }

    // 3 级金字塔宽域电影 Bloom（近锐光 + 中辉光 + 远柔晕）
    vec3 b1 = texture2D(tBloom1, uv).rgb;
    vec3 b2 = texture2D(tBloom2, uv).rgb;
    vec3 b3 = texture2D(tBloom3, uv).rgb;
    col += (b1 * 0.42 + b2 * 0.36 + b3 * 0.32) * uBloom;

    // 克制的光学太阳暖晕 + 细微水平变形炫光（面向太阳时柔和出现）
    if (uSunVis > 0.005) {
      vec2 sd = (uv - uSunScreen) * vec2(uAspect.x, 1.0);
      float sDist = length(sd);
      float sunHalo = exp(-sDist * 3.4) * 0.38 + exp(-sDist * 11.0) * 0.42;
      float streak = exp(-abs(sd.y) * 28.0) * exp(-abs(sd.x) * 2.4) * 0.22;
      col += uSunColor * (sunHalo + streak) * uSunVis;
    }

    col *= uExposure;
    gl_FragColor = vec4(col, 1.0);

    // 1) ACES 电影色调映射（HDR → 线性显示域 [0, 1]）
    #include <tonemapping_fragment>

    // 2) 主题级电影色彩分级（冷暖分离 + 轻 S 曲线对比度 + 饱和度）
    vec3 g = gl_FragColor.rgb;
    float luma = dot(g, vec3(0.2126, 0.7152, 0.0722));
    // 饱和度
    g = mix(vec3(luma), g, uSaturation);
    // 柔和 S 曲线对比度（围绕 0.42 中灰）
    g = clamp((g - 0.42) * uContrast + 0.42, 0.0, 1.0);
    // 阴影与高光冷暖分离
    vec3 tint = mix(uShadowTint, uHighlightTint, smoothstep(0.12, 0.78, luma));
    g *= tint;

    // 柔和自然暗角（不再发闷压黑）
    g *= 1.0 - 0.24 * smoothstep(0.24, 0.92, r2);
    // 极细腻胶片微颗粒
    g += (hash(uv * 1024.0 + fract(uTime) * 7.0) - 0.5) * 0.0065;
    gl_FragColor.rgb = max(g, vec3(0.0));

    // 3) sRGB 输出编码
    #include <colorspace_fragment>
  }
`;

export class PostFX {
  constructor(renderer, quality) {
    this.renderer = renderer;
    this.enabled = true;
    this.samples = 0;
    this.type = THREE.HalfFloatType;
    this.w = 1; this.h = 1;
    const half = renderer.extensions.has('EXT_color_buffer_half_float') || renderer.extensions.has('EXT_color_buffer_float');
    if (!half) this.type = THREE.UnsignedByteType;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.scene = new THREE.Scene();
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
    this.quad.frustumCulled = false;
    this.scene.add(this.quad);
    const mk = (frag, uniforms) => new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: frag, depthTest: false, depthWrite: false });
    this.bright = mk(BRIGHT_FRAG, {
      tDiffuse: { value: null }, uTexel: { value: new THREE.Vector2() },
      uThreshold: { value: this.type === THREE.HalfFloatType ? 0.92 : 0.80 }, uKnee: { value: 0.55 },
    });
    this.down = mk(DOWNSAMPLE_FRAG, { tDiffuse: { value: null }, uTexel: { value: new THREE.Vector2() } });
    this.blur = mk(BLUR_FRAG, { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.composite = mk(COMPOSITE_FRAG, {
      tScene: { value: null }, tBloom1: { value: null }, tBloom2: { value: null }, tBloom3: { value: null },
      uSpeed: { value: 0 }, uNitro: { value: 0 }, uBloom: { value: 0.42 }, uTime: { value: 0 }, uExposure: { value: 1 },
      uContrast: { value: 1.06 }, uSaturation: { value: 1.06 },
      uShadowTint: { value: new THREE.Vector3(0.95, 0.98, 1.04) },
      uHighlightTint: { value: new THREE.Vector3(1.04, 1.01, 0.95) },
      uSunColor: { value: new THREE.Vector3(1.0, 0.88, 0.65) },
      uSunScreen: { value: new THREE.Vector2(0.5, 0.8) },
      uSunVis: { value: 0 },
      uAspect: { value: new THREE.Vector2(1, 1) },
    });
    this.rtScene = null;
    this.mips = [];
    this.setQuality(quality);
  }

  _disposeRTs() {
    if (this.rtScene) { this.rtScene.dispose(); this.rtScene = null; }
    for (const [a, b] of this.mips) { a.dispose(); b.dispose(); }
    this.mips = [];
  }

  _makeRTs() {
    this._disposeRTs();
    const w = Math.max(1, Math.round(this.w)), h = Math.max(1, Math.round(this.h));
    this.rtScene = new THREE.WebGLRenderTarget(w, h, { type: this.type, samples: this.samples, depthBuffer: true });
    // 3 级 Bloom 金字塔：1/2、1/4、1/8
    for (const shift of [1, 2, 3]) {
      const mw = Math.max(1, w >> shift), mh = Math.max(1, h >> shift);
      const a = new THREE.WebGLRenderTarget(mw, mh, { type: this.type, depthBuffer: false });
      const b = new THREE.WebGLRenderTarget(mw, mh, { type: this.type, depthBuffer: false });
      this.mips.push([a, b]);
    }
    this.composite.uniforms.uAspect.value.set(w / h, 1);
  }

  setQuality(q) {
    this.enabled = q.bloom;
    this.samples = q.samples;
    this._makeRTs();
  }

  setSize(w, h, pr) {
    this.w = Math.floor(w * pr);
    this.h = Math.floor(h * pr);
    this._makeRTs();
  }

  _pass(mat, target) {
    this.quad.material = mat;
    this.renderer.setRenderTarget(target);
    this.renderer.render(this.scene, this.cam);
  }

  _blurPair(pair, radius = 1) {
    const [a, b] = pair;
    const bl = this.blur.uniforms;
    bl.tDiffuse.value = a.texture; bl.uDir.value.set(radius / a.width, 0);
    this._pass(this.blur, b);
    bl.tDiffuse.value = b.texture; bl.uDir.value.set(0, radius / a.height);
    this._pass(this.blur, a);
  }

  render(scene, camera, { speed = 0, nitro = 0, time = 0, exposure = 1, grade = null, sunScreen = null, sunVis = 0, sunColor = null } = {}) {
    const r = this.renderer;
    if (!this.enabled) {
      r.toneMappingExposure = exposure;
      r.setRenderTarget(null);
      r.render(scene, camera);
      return;
    }
    const bloom = this.type === THREE.HalfFloatType ? 0.36 : 0.24;
    r.setRenderTarget(this.rtScene);
    r.render(scene, camera);
    this.info = { calls: r.info.render.calls, triangles: r.info.render.triangles };

    const [m1, m2, m3] = this.mips;
    // Mip 1 (1/2)：亮部提取 + 高斯模糊
    const b = this.bright.uniforms;
    b.tDiffuse.value = this.rtScene.texture;
    b.uTexel.value.set(1 / this.rtScene.width, 1 / this.rtScene.height);
    this._pass(this.bright, m1[0]);
    this._blurPair(m1, 1.0);

    // Mip 2 (1/4)：降采样 + 宽模糊
    const dn = this.down.uniforms;
    dn.tDiffuse.value = m1[0].texture;
    dn.uTexel.value.set(1 / m1[0].width, 1 / m1[0].height);
    this._pass(this.down, m2[0]);
    this._blurPair(m2, 1.4);

    // Mip 3 (1/8)：降采样 + 大范围柔和大气辉光
    dn.tDiffuse.value = m2[0].texture;
    dn.uTexel.value.set(1 / m2[0].width, 1 / m2[0].height);
    this._pass(this.down, m3[0]);
    this._blurPair(m3, 1.8);
    this._blurPair(m3, 2.2);

    const c = this.composite.uniforms;
    c.tScene.value = this.rtScene.texture;
    c.tBloom1.value = m1[0].texture;
    c.tBloom2.value = m2[0].texture;
    c.tBloom3.value = m3[0].texture;
    c.uSpeed.value = speed;
    c.uNitro.value = nitro;
    c.uTime.value = time;
    c.uBloom.value = bloom;
    c.uExposure.value = exposure;
    if (grade) {
      c.uContrast.value = grade.contrast ?? 1.06;
      c.uSaturation.value = grade.saturation ?? 1.06;
      if (grade.shadowTint) c.uShadowTint.value.set(...grade.shadowTint);
      if (grade.highlightTint) c.uHighlightTint.value.set(...grade.highlightTint);
    }
    if (sunScreen) c.uSunScreen.value.set(sunScreen[0], sunScreen[1]);
    if (sunColor) c.uSunColor.value.set(...sunColor);
    c.uSunVis.value = sunVis;
    this._pass(this.composite, null);
  }
}
