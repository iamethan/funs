import * as THREE from 'three';
import { STAGES } from './config.js';
import { makeCaption, makeLabel } from './procedural.js';
import { clamp } from './util.js';

const LABELS = [
  { id: 'cold', text: '冷空气', color: '#4c9bff' },
  { id: 'warm', text: '暖空气', color: '#ff8a4d' },
  { id: 'front', text: '锋面', color: '#ffd84d' },
  { id: 'cloud', text: '云', color: '#e8edf6' },
  { id: 'rain', text: '降水', color: '#8fd0ff' },
];

const CAPTION_BOTTOM = 128; // 字幕条距画面底部的距离，留给 HTML 控制栏

// 画面内的叠加层：字幕、标签、黑场。用正交相机在主场景之后再画一遍，
// 所以录制成视频时字幕和标签也在画面里
export function createOverlay() {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 10);
  camera.position.z = 5;
  let W = 1;
  let H = 1;

  const quadGeo = new THREE.PlaneGeometry(1, 1);
  const mkMat = (map) =>
    new THREE.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });

  // ---------- 字幕 ----------
  const cap = makeCaption();
  const capMat = mkMat(cap.texture);
  const capMesh = new THREE.Mesh(quadGeo, capMat);
  capMesh.renderOrder = 10;
  scene.add(capMesh);
  let capWidth = 0;
  let capStage = -1;
  let capAlpha = 0;

  function drawStage(i) {
    capWidth = cap.draw(STAGES[i].title, STAGES[i].text);
    cap.texture.repeat.x = capWidth / cap.maxWidth;
    layoutCaption();
  }

  function layoutCaption() {
    const maxW = W * 0.92;
    const k = Math.min(1, maxW / capWidth); // 窄窗口时整体缩小
    const bw = capWidth * k;
    const bh = cap.height * k;
    capMesh.scale.set(bw / (W / 2), bh / (H / 2), 1);
    capMesh.position.set(0, -1 + (CAPTION_BOTTOM + bh / 2) / (H / 2), 0);
  }

  // ---------- 标签 ----------
  const labels = {};
  for (const def of LABELS) {
    const { texture, width, height } = makeLabel(def.text, def.color);
    const mesh = new THREE.Mesh(quadGeo, mkMat(texture));
    mesh.renderOrder = 11;
    mesh.visible = false;
    scene.add(mesh);
    labels[def.id] = { mesh, width, height };
  }

  // ---------- 黑场（片头 / 循环衔接） ----------
  const fadeMat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
  });
  const fade = new THREE.Mesh(quadGeo, fadeMat);
  fade.renderOrder = 100;
  scene.add(fade);

  function resize(w, h) {
    W = w;
    H = h;
    fade.scale.set(2, 2, 1);
    layoutCaption();
  }

  const projected = new THREE.Vector3();

  // alpha ≤ 0 时隐藏；anchor 是世界坐标，标签显示在它的右上方
  function setLabel(id, alpha, anchor, cam) {
    const l = labels[id];
    l.mesh.material.opacity = alpha;
    if (alpha <= 0.002) {
      l.mesh.visible = false;
      return;
    }
    projected.copy(anchor).project(cam);
    if (projected.z > 1) {
      l.mesh.visible = false;
      return;
    }
    const w = l.width;
    const h = l.height;
    let x = projected.x * (W / 2) + 10 + w / 2;
    let y = projected.y * (H / 2) + 8 + h / 2;
    // 与字幕框相交就抬到字幕上方
    const capW = capMesh.scale.x * (W / 2);
    const capH = capMesh.scale.y * (H / 2);
    const capLeft = capMesh.position.x * (W / 2) - capW / 2;
    const capBottom = capMesh.position.y * (H / 2) - capH / 2;
    const hitsCaption =
      capMat.opacity > 0.05 &&
      x + w / 2 > capLeft - 6 &&
      x - w / 2 < capLeft + capW + 6 &&
      y + h / 2 > capBottom &&
      y - h / 2 < capBottom + capH;
    if (hitsCaption) y = capBottom + capH + h / 2 + 8;
    x = clamp(x, -W / 2 + w / 2 + 8, W / 2 - w / 2 - 8);
    y = clamp(y, -H / 2 + h / 2 + 8, H / 2 - h / 2 - 8);
    l.mesh.visible = true;
    l.mesh.scale.set(w / (W / 2), h / (H / 2), 1);
    l.mesh.position.set(x / (W / 2), y / (H / 2), 0);
  }

  // 换幕时字幕先淡出、换字、再淡入
  function update(dt, stageIndex, fadeAlpha) {
    if (stageIndex !== capStage) {
      capAlpha += (0 - capAlpha) * Math.min(1, dt * 14);
      if (capAlpha < 0.03) {
        drawStage(stageIndex);
        capStage = stageIndex;
      }
    } else {
      capAlpha += (1 - capAlpha) * Math.min(1, dt * 10);
    }
    capMat.opacity = capAlpha;
    fadeMat.opacity = fadeAlpha;
  }

  // 直接显示某一幕的字幕，不做淡入淡出（跳转到指定时刻时用）
  function snap(stageIndex) {
    drawStage(stageIndex);
    capStage = stageIndex;
    capAlpha = 1;
    capMat.opacity = 1;
  }

  drawStage(0);
  capStage = 0;

  return { scene, camera, resize, update, setLabel, snap };
}
