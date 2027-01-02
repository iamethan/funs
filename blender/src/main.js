/**
 * Blender Directory 3D Model & Animation Studio Viewer (Three.js r170)
 * Works seamlessly both over HTTP and via direct file:// double-click!
 */
import * as THREE from 'three';
import { parseGLB, base64ToArrayBuffer } from './glbLoader.js';
import { OrbitControls } from './orbitControls.js';
import {
  buildStudioEnvironment,
  createWorkshopFloor,
  createStudioLights,
  createWebGLSteamSystem,
  LIGHT_THEMES,
} from './studioEnv.js';

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function formatBytes(bytes) {
  if (!bytes) return '—';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatNum(n) {
  return Number(n || 0).toLocaleString('zh-CN');
}

const CLIP_LABELS = {
  Idle: '待机 · Idle',
  Walk: '行走 · Walk',
  Run: '奔跑 · Run',
  Jump: '跳跃 · Jump',
  Attack: '战斗 · Attack',
  RunCycle: '跑动 · RunCycle',
};

function formatClipLabel(name) {
  return CLIP_LABELS[name] || name;
}

class ModelStudioApp {
  constructor() {
    this.canvas = $('#viewport');
    this.catalog = window.BLENDER_CATALOG || { models: [], renders: [], directory: 'blender' };
    this.inlineMap = window.BLENDER_INLINE_GLB || {};
    this.models = (this.catalog.models || []).map((m) => ({ ...m, source: 'catalog' }));
    this.activeModelId = null;

    // Loaded 3D state
    this.modelWrapper = new THREE.Group();
    this.currentLoaded = null;
    this.mixer = null;
    this.activeAction = null;
    this.activeClipIdx = -1; // -1 = Rest Pose
    this.skeletonHelper = null;
    this.steamSystem = null;
    this.modelCenter = new THREE.Vector3(0, 1.55, 0);
    this.modelRadius = 2.0;

    // Playback state
    this.isPlaying = true;
    this.playbackSpeed = 1.0;
    this.loopMode = 'repeat'; // 'repeat' | 'once' | 'pingpong'
    this.scrubbing = false;
    this.steamEnabled = true;
    this.wireframeEnabled = false;
    this.skeletonEnabled = false;
    this.floorScrollEnabled = false;
    this.floorVisible = true;
    this.currentTheme = 'workshop';
    this.clockTime = 0;

    this._initRenderer();
    this._initScene();
    this._bindUI();
    this._renderModelList();
    this._renderGallery();

    if (this.models.length > 0) {
      this.loadModelEntry(this.models[0]);
    } else {
      this._setLoading(false);
      this._showToast('当前目录未扫描到 .glb 模型，请点击左上角导入或拖拽 .glb 文件。');
    }

    this._lastTs = performance.now();
    this._loop = this._loop.bind(this);
    requestAnimationFrame(this._loop);
  }

  _initRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this._resize();
    window.addEventListener('resize', () => this._resize());
  }

  _initScene() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(LIGHT_THEMES.workshop.bg);
    this.scene.fog = new THREE.Fog(LIGHT_THEMES.workshop.fog, 14, 34);

    this.envTex = buildStudioEnvironment(this.renderer);
    this.scene.environment = this.envTex;

    this.camera = new THREE.PerspectiveCamera(40, this.canvas.clientWidth / Math.max(this.canvas.clientHeight, 1), 0.05, 100);
    this.controls = new OrbitControls(this.camera, this.canvas);

    this.lights = createStudioLights(this.scene);
    this.floor = createWorkshopFloor();
    this.scene.add(this.floor.group);
    this.scene.add(this.modelWrapper);

    this.applyTheme('workshop');
  }

  _resize() {
    const parent = this.canvas.parentElement;
    const w = parent.clientWidth || window.innerWidth;
    const h = parent.clientHeight || window.innerHeight;
    this.renderer.setSize(w, h, false);
    if (this.camera) {
      this.camera.aspect = w / Math.max(h, 1);
      this.camera.updateProjectionMatrix();
    }
  }

  applyTheme(themeKey) {
    const t = LIGHT_THEMES[themeKey] || LIGHT_THEMES.workshop;
    this.currentTheme = themeKey;
    this.scene.background.setHex(t.bg);
    this.scene.fog.color.setHex(t.fog);
    this.scene.environmentIntensity = t.envIntensity;

    this.lights.key.color.setHex(t.keyColor);
    this.lights.key.intensity = t.keyIntensity;
    this.lights.fill.color.setHex(t.fillColor);
    this.lights.fill.intensity = t.fillIntensity;
    this.lights.rim.color.setHex(t.rimColor);
    this.lights.rim.intensity = t.rimIntensity;
    this.lights.hemi.color.setHex(t.hemiSky);
    this.lights.hemi.groundColor.setHex(t.hemiGround);
    this.lights.hemi.intensity = t.hemiIntensity;
    this.floor.material.color.setHex(t.floorTint);

    document.body.dataset.theme = themeKey;
    $$('[data-theme-btn]').forEach((b) => b.classList.toggle('active', b.dataset.themeBtn === themeKey));
  }

  _setLoading(visible, text = '正在解析 3D 模型…') {
    const el = $('#loadingOverlay');
    if (!el) return;
    el.classList.toggle('hidden', !visible);
    const label = $('#loadingText');
    if (label) label.textContent = text;
  }

  _showToast(msg, duration = 3000) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => el.classList.remove('show'), duration);
  }

  async _fetchModelBuffer(entry) {
    if (entry.buffer) return entry.buffer;

    const isFileProto = window.location.protocol === 'file:';
    // Over HTTP/HTTPS prefer direct fetch; over file:// prefer embedded inline base64 to avoid CORS errors
    if (!isFileProto && entry.file) {
      try {
        const resp = await fetch(entry.file);
        if (resp.ok) {
          return await resp.arrayBuffer();
        }
      } catch (err) {
        console.warn('[Viewer] HTTP fetch failed, trying inline fallback:', err);
      }
    }

    const b64 = this.inlineMap[entry.file];
    if (b64) {
      return base64ToArrayBuffer(b64);
    }

    // Last-ditch try fetch even on file:// (some Safari/Firefox settings allow it)
    if (entry.file) {
      const resp = await fetch(entry.file);
      if (resp.ok) return await resp.arrayBuffer();
    }
    throw new Error(`无法读取模型文件 ${entry.file}（请通过 start.command 启动本地服务或将 .glb 拖入窗口）`);
  }

  _clearCurrentModel() {
    if (this.mixer) {
      this.mixer.stopAllAction();
      this.mixer = null;
    }
    this.activeAction = null;
    this.activeClipIdx = -1;

    if (this.skeletonHelper) {
      this.scene.remove(this.skeletonHelper);
      this.skeletonHelper.geometry?.dispose();
      this.skeletonHelper.material?.dispose();
      this.skeletonHelper = null;
    }

    if (this.steamSystem) {
      this.steamSystem.group.parent?.remove(this.steamSystem.group);
      this.steamSystem = null;
    }

    while (this.modelWrapper.children.length > 0) {
      const child = this.modelWrapper.children[0];
      this.modelWrapper.remove(child);
      child.traverse((o) => {
        if (o.isMesh) {
          o.geometry?.dispose();
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          mats.forEach((m) => m && m.dispose && m.dispose());
        }
      });
    }
    this.currentLoaded = null;
  }

  async loadModelEntry(entry) {
    this._setLoading(true, `正在加载 ${entry.name}…`);
    this.activeModelId = entry.id;
    this._renderModelList();

    try {
      const buf = await this._fetchModelBuffer(entry);
      const baseUrl = entry.file ? new URL(entry.file, window.location.href).href : window.location.href;
      const loaded = await parseGLB(buf, baseUrl);

      this._clearCurrentModel();
      this.currentLoaded = loaded;
      this.modelWrapper.add(loaded.scene);

      // Preserve true (0, 0, 0) character origin when model is already authored around the origin!
      // Only auto-center horizontally for arbitrary imported models whose bbox doesn't contain (0, 0).
      loaded.scene.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(loaded.scene);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const nearOrigin = box.min.x <= 0.15 && box.max.x >= -0.15 && box.min.z <= 0.15 && box.max.z >= -0.15;
      const offsetX = nearOrigin ? 0 : -center.x;
      const offsetZ = nearOrigin ? 0 : -center.z;
      const offsetY = Math.abs(box.min.y) < 0.05 ? 0 : -box.min.y;
      loaded.scene.position.set(offsetX, offsetY, offsetZ);
      loaded.scene.updateMatrixWorld(true);

      const framedBox = new THREE.Box3().setFromObject(loaded.scene);
      framedBox.getCenter(this.modelCenter);
      this.modelCenter.x = 0;
      this.modelCenter.z = 0;
      const sphere = new THREE.Sphere();
      framedBox.getBoundingSphere(sphere);
      this.modelRadius = Math.max(sphere.radius, 0.8);

      // Apply current wireframe toggle
      this._applyWireframe(this.wireframeEnabled);

      // Create SkeletonHelper if model has bones
      if (loaded.bones && loaded.bones.length > 0) {
        this.skeletonHelper = new THREE.SkeletonHelper(loaded.scene);
        this.skeletonHelper.visible = this.skeletonEnabled;
        this.scene.add(this.skeletonHelper);
      }

      // Attach animated WebGL steam system if this is the Steampunk Mech (has torso node!)
      const torsoNode = loaded.scene.getObjectByName('Mech_Torso_And_Smokestacks');
      if (torsoNode) {
        this.steamSystem = createWebGLSteamSystem();
        this.steamSystem.group.visible = this.steamEnabled;
        torsoNode.add(this.steamSystem.group);
      }
      $('#btnSteam')?.classList.toggle('hidden', !this.steamSystem);

      // Setup AnimationMixer and clips
      this.mixer = new THREE.AnimationMixer(loaded.scene);
      this._renderAnimationClips();
      this._renderInspector(entry, loaded, size);

      // Auto-play first animation clip (e.g., RunCycle) so the model comes alive immediately!
      if (loaded.animations.length > 0) {
        this.selectClip(0, true);
      } else {
        this.selectClip(-1, false);
      }

      // Frame hero 3/4 view cleanly
      this.setCameraPreset('hero', true);
      this._setLoading(false);
    } catch (err) {
      console.error(err);
      this._setLoading(false);
      this._showToast(`加载失败：${err.message}`, 5000);
    }
  }

  selectClip(clipIdx, autoPlay = true) {
    if (!this.currentLoaded || !this.mixer) return;
    this.mixer.stopAllAction();
    this.activeAction = null;
    this.activeClipIdx = clipIdx;

    if (clipIdx >= 0 && clipIdx < this.currentLoaded.animations.length) {
      const clip = this.currentLoaded.animations[clipIdx];
      const action = this.mixer.clipAction(clip);
      this._applyLoopModeToAction(action);
      action.reset();
      action.play();
      this.activeAction = action;
      this.isPlaying = autoPlay;
      action.paused = !autoPlay;
      // Evaluate frame 0 immediately so paused view reflects clip start
      this.mixer.update(0);
    } else {
      // Rest Pose: reset mixer & reload identity transforms cleanly via empty clip / pose restore
      this.isPlaying = false;
      this.mixer.setTime(0);
      if (this.currentLoaded.animations.length > 0) {
        // Restore bind pose by briefly evaluating rest values if needed
        const scene = this.currentLoaded.scene;
        scene.traverse((o) => {
          if (o.userData._restPos) {
            o.position.copy(o.userData._restPos);
            o.quaternion.copy(o.userData._restQuat);
            o.scale.copy(o.userData._restScale);
          }
        });
      }
    }

    this._syncClipButtons();
    this._syncPlayButton();
    this._updateTimelineUI();
  }

  _applyLoopModeToAction(action) {
    if (!action) return;
    if (this.loopMode === 'once') {
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true;
    } else if (this.loopMode === 'pingpong') {
      action.setLoop(THREE.LoopPingPong, Infinity);
      action.clampWhenFinished = false;
    } else {
      action.setLoop(THREE.LoopRepeat, Infinity);
      action.clampWhenFinished = false;
    }
  }

  setCameraPreset(preset, immediate = false) {
    const r = this.modelRadius * 2.55;
    const tgt = this.modelCenter.clone();
    // Remember glTF forward is +Z (theta = 0 in Three.js Spherical looks from +Z toward origin!)
    const presets = {
      hero: [r * 1.02, 1.18, -0.52],   // Dynamic slightly-elevated 3/4 view matching reference!
      front: [r * 1.05, 1.42, 0.0],
      right: [r * 1.05, 1.42, -Math.PI * 0.5],
      left: [r * 1.05, 1.42, Math.PI * 0.5],
      back: [r * 1.05, 1.36, Math.PI],
      action: [r * 1.0, 1.24, -0.78],  // Side-3/4 running showcase angle
    };
    const p = presets[preset] || presets.hero;
    this.controls.setView(p[0], p[1], p[2], tgt, immediate);
    $$('[data-cam]').forEach((b) => b.classList.toggle('active', b.dataset.cam === preset));
  }

  _applyWireframe(enabled) {
    this.wireframeEnabled = enabled;
    if (!this.currentLoaded) return;
    this.currentLoaded.scene.traverse((o) => {
      if (!o.isMesh) return;
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      mats.forEach((m) => {
        if (m && 'wireframe' in m) m.wireframe = enabled;
      });
    });
    $('#btnWireframe')?.classList.toggle('active', enabled);
  }

  _renderModelList() {
    const list = $('#modelList');
    const countBadge = $('#modelCount');
    if (countBadge) countBadge.textContent = String(this.models.length);
    if (!list) return;

    list.innerHTML = '';
    for (const m of this.models) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `model-card${m.id === this.activeModelId ? ' active' : ''}`;
      const animBadge =
        m.animations && m.animations.length > 0
          ? `<span class="tag tag-anim">▶ ${m.animations.length} 个动作</span>`
          : `<span class="tag">静态模型</span>`;
      const thumbHtml = m.thumbnail
        ? `<img src="${m.thumbnail}" alt="${m.name}" class="model-thumb" />`
        : `<div class="model-thumb model-thumb-placeholder">3D</div>`;

      card.innerHTML = `
        ${thumbHtml}
        <div class="model-card-body">
          <div class="model-card-title">${m.name}</div>
          <div class="model-card-file">${m.file}</div>
          <div class="model-card-meta">
            ${animBadge}
            <span class="tag">${formatBytes(m.sizeBytes)}</span>
          </div>
        </div>
      `;
      card.addEventListener('click', () => this.loadModelEntry(m));
      list.appendChild(card);
    }
  }

  _renderAnimationClips() {
    const wrap = $('#clipList');
    if (!wrap || !this.currentLoaded) return;

    // Cache rest pose transforms before any animation mutates nodes!
    this.currentLoaded.scene.traverse((o) => {
      if (!o.userData._restPos) {
        o.userData._restPos = o.position.clone();
        o.userData._restQuat = o.quaternion.clone();
        o.userData._restScale = o.scale.clone();
      }
    });

    wrap.innerHTML = '';
    const clips = this.currentLoaded.animations || [];

    clips.forEach((clip, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'clip-pill';
      btn.dataset.clipIdx = String(idx);
      btn.innerHTML = `<span class="dot"></span>${formatClipLabel(clip.name)} <em>${clip.duration.toFixed(2)}s</em>`;
      btn.addEventListener('click', () => this.selectClip(idx, true));
      wrap.appendChild(btn);
    });

    const restBtn = document.createElement('button');
    restBtn.type = 'button';
    restBtn.className = 'clip-pill';
    restBtn.dataset.clipIdx = '-1';
    restBtn.innerHTML = `静态姿态 <em>Rest</em>`;
    restBtn.addEventListener('click', () => this.selectClip(-1, false));
    wrap.appendChild(restBtn);
  }

  _syncClipButtons() {
    $$('#clipList .clip-pill').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.clipIdx) === this.activeClipIdx);
    });
  }

  _syncPlayButton() {
    const btn = $('#btnPlayPause');
    if (!btn) return;
    btn.innerHTML = this.isPlaying ? '⏸' : '▶';
    btn.title = this.isPlaying ? '暂停 (Space)' : '播放 (Space)';
    btn.classList.toggle('playing', this.isPlaying);
  }

  _updateTimelineUI() {
    const slider = $('#timelineSlider');
    const readout = $('#timeReadout');
    if (!slider || !readout) return;

    if (!this.activeAction) {
      slider.value = '0';
      slider.disabled = true;
      readout.textContent = '0.00s / 0.00s · Rest';
      return;
    }

    const clip = this.activeAction.getClip();
    const dur = Math.max(clip.duration, 0.001);
    const cur = ((this.activeAction.time % dur) + dur) % dur;
    const fps = 24;
    const totalFrames = Math.max(1, Math.round(dur * fps));
    const curFrame = Math.min(totalFrames, Math.floor((cur / dur) * totalFrames) + 1);

    slider.disabled = false;
    if (!this.scrubbing) {
      slider.value = String((cur / dur) * 1000);
    }
    readout.textContent = `${cur.toFixed(2)}s / ${dur.toFixed(2)}s · F${String(curFrame).padStart(2, '0')}/${totalFrames}`;
  }

  _renderInspector(entry, loaded, size) {
    $('#inspectorTitle').textContent = entry.name;
    $('#inspectorDesc').textContent = entry.description || entry.file;

    const stats = loaded.stats;
    $('#statVerts').textContent = formatNum(stats.vertices);
    $('#statTris').textContent = formatNum(stats.triangles);
    $('#statMeshes').textContent = String(stats.meshes);
    $('#statBones').textContent = String(stats.bones);
    $('#statMats').textContent = String(stats.materials);
    $('#statDims').textContent = `${size.x.toFixed(2)}×${size.y.toFixed(2)}×${size.z.toFixed(2)}m`;

    const partsEl = $('#partsList');
    partsEl.innerHTML = '';
    for (const part of loaded.parts) {
      const row = document.createElement('div');
      row.className = 'part-row';
      const label = document.createElement('span');
      label.className = 'part-name';
      label.textContent = part.name;
      const eye = document.createElement('button');
      eye.type = 'button';
      eye.className = 'part-eye active';
      eye.textContent = '👁';
      eye.title = '切换显示/隐藏';
      eye.addEventListener('click', (e) => {
        e.stopPropagation();
        part.object.visible = !part.object.visible;
        eye.classList.toggle('active', part.object.visible);
        row.classList.toggle('muted-part', !part.object.visible);
      });
      row.appendChild(label);
      row.appendChild(eye);
      partsEl.appendChild(row);
    }
  }

  _renderGallery() {
    const grid = $('#galleryGrid');
    const renders = this.catalog.renders || [];
    if (!grid) return;
    if (renders.length === 0) {
      grid.innerHTML = '<div class="gallery-empty">renders/ 目录暂无离线渲染图。</div>';
      return;
    }
    grid.innerHTML = '';
    for (const r of renders) {
      const card = document.createElement('a');
      card.className = 'gallery-card';
      card.href = r.file;
      card.target = '_blank';
      card.rel = 'noopener';
      card.innerHTML = `
        <img src="${r.file}" alt="${r.name}" loading="lazy" />
        <div class="gallery-caption">
          <span>${r.name}</span>
          <em>${formatBytes(r.sizeBytes)}</em>
        </div>
      `;
      grid.appendChild(card);
    }
  }

  async _importLocalFiles(fileList) {
    const valid = Array.from(fileList).filter((f) => /\.(glb|gltf)$/i.test(f.name));
    if (valid.length === 0) {
      this._showToast('请选择或拖入 .glb / .gltf 格式的 3D 模型文件。');
      return;
    }
    let lastAdded = null;
    for (const file of valid) {
      const buf = await file.arrayBuffer();
      const id = `local_${Date.now()}_${file.name}`;
      const stem = file.name.replace(/\.(glb|gltf)$/i, '');
      const entry = {
        id,
        name: stem.replace(/[_-]+/g, ' '),
        description: `本地导入的 3D 模型：${file.name}`,
        file: file.name,
        sizeBytes: file.size,
        animations: [],
        buffer: buf,
        source: 'local',
      };
      this.models.unshift(entry);
      lastAdded = entry;
    }
    this._renderModelList();
    if (lastAdded) {
      await this.loadModelEntry(lastAdded);
      // Sync discovered clip count back onto the local card
      if (this.currentLoaded) {
        lastAdded.animations = this.currentLoaded.animations.map((c) => ({
          name: c.name,
          duration: Number(c.duration.toFixed(2)),
        }));
        this._renderModelList();
      }
      this._showToast(`已载入 ${valid.length} 个本地模型：${lastAdded.file}`);
    }
  }

  _bindUI() {
    // Camera presets
    $$('[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => this.setCameraPreset(btn.dataset.cam));
    });

    // Theme selector
    $$('[data-theme-btn]').forEach((btn) => {
      btn.addEventListener('click', () => this.applyTheme(btn.dataset.themeBtn));
    });

    // Toggles
    $('#btnAutoRotate')?.addEventListener('click', (e) => {
      this.controls.autoRotate = !this.controls.autoRotate;
      e.currentTarget.classList.toggle('active', this.controls.autoRotate);
    });
    $('#btnSkeleton')?.addEventListener('click', (e) => {
      this.skeletonEnabled = !this.skeletonEnabled;
      if (this.skeletonHelper) this.skeletonHelper.visible = this.skeletonEnabled;
      e.currentTarget.classList.toggle('active', this.skeletonEnabled);
    });
    $('#btnWireframe')?.addEventListener('click', () => {
      this._applyWireframe(!this.wireframeEnabled);
    });
    $('#btnSteam')?.addEventListener('click', (e) => {
      this.steamEnabled = !this.steamEnabled;
      if (this.steamSystem) this.steamSystem.group.visible = this.steamEnabled;
      e.currentTarget.classList.toggle('active', this.steamEnabled);
    });
    $('#btnFloor')?.addEventListener('click', (e) => {
      this.floorVisible = !this.floorVisible;
      this.floor.group.visible = this.floorVisible;
      e.currentTarget.classList.toggle('active', this.floorVisible);
    });

    // Panel collapse toggles
    $('#toggleLeft')?.addEventListener('click', () => {
      $('#leftPanel').classList.toggle('collapsed');
    });
    $('#toggleRight')?.addEventListener('click', () => {
      $('#rightPanel').classList.toggle('collapsed');
    });

    // Show all parts
    $('#btnShowAllParts')?.addEventListener('click', () => {
      if (!this.currentLoaded) return;
      for (const p of this.currentLoaded.parts) p.object.visible = true;
      $$('#partsList .part-eye').forEach((e) => e.classList.add('active'));
      $$('#partsList .part-row').forEach((r) => r.classList.remove('muted-part'));
    });

    // Animation transport controls
    $('#btnPlayPause')?.addEventListener('click', () => {
      if (!this.activeAction) {
        if (this.currentLoaded?.animations?.length > 0) this.selectClip(0, true);
        return;
      }
      this.isPlaying = !this.isPlaying;
      this.activeAction.paused = !this.isPlaying;
      this._syncPlayButton();
    });

    const stepFrame = (dir) => {
      if (!this.activeAction) return;
      this.isPlaying = false;
      this.activeAction.paused = true;
      this._syncPlayButton();
      const dur = Math.max(this.activeAction.getClip().duration, 0.001);
      const step = 1 / 24;
      let next = this.activeAction.time + dir * step;
      next = ((next % dur) + dur) % dur;
      this.activeAction.time = next;
      this.mixer.update(0);
      this._updateTimelineUI();
    };
    $('#btnPrevFrame')?.addEventListener('click', () => stepFrame(-1));
    $('#btnNextFrame')?.addEventListener('click', () => stepFrame(1));

    // Scrubber
    const slider = $('#timelineSlider');
    slider?.addEventListener('input', () => {
      if (!this.activeAction) return;
      this.scrubbing = true;
      const dur = Math.max(this.activeAction.getClip().duration, 0.001);
      this.activeAction.time = (Number(slider.value) / 1000) * dur;
      this.mixer.update(0);
      this._updateTimelineUI();
    });
    slider?.addEventListener('change', () => {
      this.scrubbing = false;
    });

    // Speed buttons
    $$('[data-speed]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.playbackSpeed = Number(btn.dataset.speed);
        $$('[data-speed]').forEach((b) => b.classList.toggle('active', b === btn));
      });
    });

    // Loop mode cycle button
    const loopBtn = $('#btnLoopMode');
    const loopLabels = { repeat: '🔁 循环', once: '1️⃣ 单次', pingpong: '↔ 往返' };
    loopBtn?.addEventListener('click', () => {
      const order = ['repeat', 'pingpong', 'once'];
      this.loopMode = order[(order.indexOf(this.loopMode) + 1) % order.length];
      loopBtn.textContent = loopLabels[this.loopMode];
      this._applyLoopModeToAction(this.activeAction);
    });

    // Gallery modal
    const modal = $('#galleryModal');
    $('#btnGallery')?.addEventListener('click', () => modal?.classList.remove('hidden'));
    $('#closeGallery')?.addEventListener('click', () => modal?.classList.add('hidden'));
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });

    // Local GLB import button & full-window drag-and-drop
    const fileInput = $('#fileInput');
    $('#btnImportModel')?.addEventListener('click', () => fileInput?.click());
    fileInput?.addEventListener('change', (e) => {
      if (e.target.files?.length) this._importLocalFiles(e.target.files);
      fileInput.value = '';
    });

    const dropOverlay = $('#dropOverlay');
    let dragCounter = 0;
    window.addEventListener('dragenter', (e) => {
      e.preventDefault();
      dragCounter++;
      dropOverlay?.classList.remove('hidden');
    });
    window.addEventListener('dragover', (e) => e.preventDefault());
    window.addEventListener('dragleave', () => {
      dragCounter = Math.max(0, dragCounter - 1);
      if (dragCounter === 0) dropOverlay?.classList.add('hidden');
    });
    window.addEventListener('drop', (e) => {
      e.preventDefault();
      dragCounter = 0;
      dropOverlay?.classList.add('hidden');
      if (e.dataTransfer?.files?.length) {
        this._importLocalFiles(e.dataTransfer.files);
      }
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.code === 'Space') {
        e.preventDefault();
        $('#btnPlayPause')?.click();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        stepFrame(-1);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        stepFrame(1);
      } else if (e.key === 'r' || e.key === 'R') {
        this.setCameraPreset('hero');
      } else if (e.key === 'Escape') {
        modal?.classList.add('hidden');
      }
    });
  }

  _loop(now) {
    requestAnimationFrame(this._loop);
    const dt = Math.min((now - this._lastTs) / 1000, 0.08);
    this._lastTs = now;

    this.controls.update(dt);

    const animRunning = Boolean(this.activeAction && this.isPlaying && !this.scrubbing);
    if (this.mixer && animRunning) {
      this.mixer.update(dt * this.playbackSpeed);
      this._updateTimelineUI();
    }

    // Scroll tiled cobblestone floor underneath when a walk/run animation plays!
    if (this.floorScrollEnabled && this.floorVisible && animRunning) {
      const clipName = this.activeAction?.getClip()?.name || '';
      if (/run|sprint/i.test(clipName)) {
        this.floor.texture.offset.y += dt * this.playbackSpeed * 1.12;
      } else if (/walk|jog|stride/i.test(clipName)) {
        this.floor.texture.offset.y += dt * this.playbackSpeed * 0.56;
      }
    }

    // Update animated WebGL steam puffs (stronger stream during Run / Attack / Jump!)
    if (this.steamSystem && this.steamEnabled) {
      const clipName = this.activeAction?.getClip()?.name || '';
      const highLoad = animRunning && /run|attack|jump/i.test(clipName);
      this.clockTime += dt * (highLoad ? this.playbackSpeed * 1.15 : 0.65);
      this.steamSystem.update(this.clockTime, highLoad);
    }

    this.renderer.render(this.scene, this.camera);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.__viewer = new ModelStudioApp();
});
