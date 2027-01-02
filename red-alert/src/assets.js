// Loads manifest.json, terrain atlas, faction-remapped sprite strips, and sidebar icons.

const BASE_PATH = 'assets/extracted/';

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export class AssetStore {
  constructor() {
    this.manifest = null;
    this.terrainImg = null;
    this.sprites = new Map(); // `${key}:${variant}` -> { img, w, h, frames }
    this.icons = new Map();   // key -> url
    this.loaded = false;
  }

  async loadAll(onProgress) {
    const bundle = typeof window !== 'undefined' ? window.__RA_ASSET_BUNDLE : null;
    if (bundle && bundle.manifest) {
      this.manifest = bundle.manifest;
    } else {
      const resp = await fetch(`${BASE_PATH}manifest.json`);
      if (!resp.ok) {
        throw new Error(`无法加载素材清单 (${resp.status})，请先运行 python3 tools/fetch_and_extract.py`);
      }
      this.manifest = await resp.json();
    }

    const resolveImgSrc = (rel) => (bundle?.images?.[rel] ? bundle.images[rel] : BASE_PATH + rel);

    const jobs = [];
    if (this.manifest.terrain?.file) {
      jobs.push(async () => {
        this.terrainImg = await loadImage(resolveImgSrc(this.manifest.terrain.file));
      });
    }

    for (const [key, meta] of Object.entries(this.manifest.sprites || {})) {
      for (const [variant, rel] of Object.entries(meta.files || {})) {
        jobs.push(async () => {
          const img = await loadImage(resolveImgSrc(rel));
          if (img) {
            this.sprites.set(`${key}:${variant}`, {
              img,
              w: meta.w,
              h: meta.h,
              frames: meta.frames,
            });
          }
        });
      }
    }

    for (const [key, meta] of Object.entries(this.manifest.icons || {})) {
      this.icons.set(key, resolveImgSrc(meta.file));
    }

    let done = 0;
    const total = jobs.length || 1;
    // Load images in parallel batches of 16 for crisp startup speed
    for (let i = 0; i < jobs.length; i += 16) {
      const batch = jobs.slice(i, i + 16).map((fn) => fn().then(() => {
        done++;
        if (onProgress) onProgress(done / total);
      }));
      await Promise.all(batch);
    }

    this.loaded = true;
    return this;
  }

  getSprite(key, variant = 'neutral') {
    return (
      this.sprites.get(`${key}:${variant}`) ||
      this.sprites.get(`${key}:neutral`) ||
      this.sprites.get(`${key}:allies`) ||
      null
    );
  }

  getIconUrl(key) {
    return this.icons.get(key) || '';
  }

  getTerrainGroup(name) {
    return this.manifest?.terrain?.groups?.[name] || null;
  }
}
