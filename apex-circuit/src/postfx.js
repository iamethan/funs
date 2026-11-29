// 后处理（不依赖 addons）：场景 → HalfFloat RT（线性 HDR）→ 亮部提取 + 高斯模糊（泛光）
// → 合成到屏幕（径向速度模糊、色差、暗角、颗粒），最后用内置 chunk 做 ACES 色调映射 + sRGB 输出。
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
    gl_FragColor = vec4(c * w, 1.0);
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
  uniform sampler2D tScene, tBloom;
  uniform float uSpeed, uNitro, uBloom, uTime, uExposure;
  uniform vec2 uAspect;
  varying vec2 vUv;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
  void main() {
    vec2 uv = vUv;
    vec2 d = uv - 0.5;
    vec2 da = vec2(d.x * uAspect.x, d.y);
    float r2 = dot(da, da);
    // 径向速度模糊：越靠边越明显
    float rad = (uSpeed * 0.012 + uNitro * 0.012) * r2;
    vec3 col = vec3(0.0);
    float wsum = 0.0;
    for (int i = 0; i < 6; i++) {
      float t = float(i) / 5.0;
      float w = 1.0 - t * 0.55;
      col += texture2D(tScene, uv - d * rad * t).rgb * w;
      wsum += w;
    }
    col /= wsum;
    // 色差
    float ca = (0.0008 + uNitro * 0.0022 + uSpeed * 0.0008) * r2;
    if (ca > 1e-6) {
      col.r = mix(col.r, texture2D(tScene, uv + d * ca).r, 0.6);
      col.b = mix(col.b, texture2D(tScene, uv - d * ca).b, 0.6);
    }
    // 泛光
    col += texture2D(tBloom, uv).rgb * uBloom;
    col *= uExposure;
    // 暗角
    col *= 1.0 - 0.42 * smoothstep(0.18, 0.75, r2);
    // 轻微颗粒
    col += (hash(uv * 1024.0 + fract(uTime) * 7.0) - 0.5) * 0.014;
    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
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
    this.bright = mk(BRIGHT_FRAG, { tDiffuse: { value: null }, uTexel: { value: new THREE.Vector2() }, uThreshold: { value: this.type === THREE.HalfFloatType ? 1.0 : 0.85 }, uKnee: { value: 0.5 } });
    this.blur = mk(BLUR_FRAG, { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.composite = mk(COMPOSITE_FRAG, {
      tScene: { value: null }, tBloom: { value: null },
      uSpeed: { value: 0 }, uNitro: { value: 0 }, uBloom: { value: 0.45 }, uTime: { value: 0 }, uExposure: { value: 1 },
      uAspect: { value: new THREE.Vector2(1, 1) },
    });
    this.rtScene = null;
    this.setQuality(quality);
  }

  _makeRTs() {
    if (this.rtScene) { this.rtScene.dispose(); this.rtA.dispose(); this.rtB.dispose(); }
    const w = Math.max(1, Math.round(this.w)), h = Math.max(1, Math.round(this.h));
    this.rtScene = new THREE.WebGLRenderTarget(w, h, { type: this.type, samples: this.samples, depthBuffer: true });
    this.rtA = new THREE.WebGLRenderTarget(Math.max(1, w >> 2), Math.max(1, h >> 2), { type: this.type, depthBuffer: false });
    this.rtB = new THREE.WebGLRenderTarget(Math.max(1, w >> 2), Math.max(1, h >> 2), { type: this.type, depthBuffer: false });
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

  render(scene, camera, { speed = 0, nitro = 0, time = 0, exposure = 1 } = {}) {
    const r = this.renderer;
    if (!this.enabled) {
      r.setRenderTarget(null);
      r.render(scene, camera);
      return;
    }
    const bloom = this.type === THREE.HalfFloatType ? 0.4 : 0.28;
    r.setRenderTarget(this.rtScene);
    r.render(scene, camera);
    // 记录场景通道的绘制统计（后面的全屏 pass 会覆盖 renderer.info）
    this.info = { calls: r.info.render.calls, triangles: r.info.render.triangles };
    const b = this.bright.uniforms;
    b.tDiffuse.value = this.rtScene.texture;
    b.uTexel.value.set(1 / this.rtScene.width, 1 / this.rtScene.height);
    this._pass(this.bright, this.rtA);
    const bl = this.blur.uniforms;
    const bw = this.rtA.width, bh = this.rtA.height;
    for (let i = 0; i < 2; i++) {
      const step = i === 0 ? 1 : 2;
      bl.tDiffuse.value = this.rtA.texture; bl.uDir.value.set(step / bw, 0);
      this._pass(this.blur, this.rtB);
      bl.tDiffuse.value = this.rtB.texture; bl.uDir.value.set(0, step / bh);
      this._pass(this.blur, this.rtA);
    }
    const c = this.composite.uniforms;
    c.tScene.value = this.rtScene.texture;
    c.tBloom.value = this.rtA.texture;
    c.uSpeed.value = speed;
    c.uNitro.value = nitro;
    c.uTime.value = time;
    c.uBloom.value = bloom;
    c.uExposure.value = exposure;
    this._pass(this.composite, null);
  }
}
