import * as THREE from 'three';
import { latLonToVec3, visualOffset } from './config.js';
import { formatMeters } from './format.js';

/**
 * 地标标签：贴在球面上，转到背面时隐藏；
 * 海底的地标只在该点露出水面（海平面降到它的高程以下）后才淡入。
 */
export class Markers {
  constructor(container, landmarks) {
    this.items = landmarks.map((lm) => {
      const el = document.createElement('div');
      el.className = `marker kind-${lm.kind}`;
      const note = lm.note ? `${lm.note} · ` : '';
      el.innerHTML = `<i></i><span><b>${lm.name}</b><small>${note}${formatMeters(lm.elev)} m</small></span>`;
      container.appendChild(el);
      const pos = latLonToVec3(lm.lat, lm.lon, 1 + visualOffset(lm.elev) + 0.012);
      return { lm, el, pos, normal: pos.clone().normalize(), shown: false };
    });
    this._camDir = new THREE.Vector3();
    this._p = new THREE.Vector3();
  }

  update(seaLevel, camera, width, height) {
    const camDir = this._camDir.copy(camera.position).normalize();
    for (const it of this.items) {
      const exposed = it.lm.kind === 'land' || seaLevel <= it.lm.elev + 0.5;
      const show = exposed && it.normal.dot(camDir) > 0.2;
      if (show) {
        const p = this._p.copy(it.pos).project(camera);
        const x = (p.x * 0.5 + 0.5) * width;
        const y = (-p.y * 0.5 + 0.5) * height;
        it.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
      if (show !== it.shown) {
        it.shown = show;
        it.el.classList.toggle('visible', show);
      }
    }
  }
}
