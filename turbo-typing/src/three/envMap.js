// 程序化 HDR 工作室与户外天光环境反射贴图（PMREMGenerator，零外部 HDRI 依赖）
import * as THREE from 'three';

function addLightPanel(scene, w, h, color, intensity, pos, rot) {
  const mat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(color).multiplyScalar(intensity),
    side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  scene.add(mesh);
}

export function createEnvironmentMap(renderer, preset = 'studio') {
  if (!renderer) return null;
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();

  if (preset === 'studio') {
    envScene.background = new THREE.Color(0x162238);
    // 顶部大型柔光灯箱，让引擎盖、车顶与玻璃产生干净流光条带
    addLightPanel(envScene, 22, 7, 0xffffff, 3.6, [0, 12, 0], [Math.PI / 2, 0, 0]);
    addLightPanel(envScene, 18, 3.2, 0xe0f2fe, 2.8, [0, 9.5, -10], [Math.PI / 3, 0, 0]);
    // 左侧冷青轮廓柔光板 + 右侧暖金高光板
    addLightPanel(envScene, 16, 4.5, 0x38bdf8, 2.6, [-13, 5, 0], [0, Math.PI / 2, 0]);
    addLightPanel(envScene, 16, 4.5, 0xfef08a, 2.4, [13, 5.5, 2], [0, -Math.PI / 2, 0]);
    // 前方补光 + 底部微反光地环
    addLightPanel(envScene, 14, 3, 0xf8fafc, 1.9, [0, 4, 13], [0, Math.PI, 0]);
    addLightPanel(envScene, 28, 28, 0x1e293b, 0.85, [0, -6, 0], [-Math.PI / 2, 0, 0]);
  } else if (preset === 'neon') {
    envScene.background = new THREE.Color(0x140f2d);
    addLightPanel(envScene, 24, 5, 0x22d3ee, 3.4, [-12, 7, -4], [0.3, Math.PI / 2, 0]);
    addLightPanel(envScene, 24, 5, 0xe879f9, 3.2, [12, 7, -4], [0.3, -Math.PI / 2, 0]);
    addLightPanel(envScene, 18, 4, 0xfacc15, 2.2, [0, 11, -12], [Math.PI / 3, 0, 0]);
    addLightPanel(envScene, 26, 26, 0x1e1b4b, 0.8, [0, -5, 0], [-Math.PI / 2, 0, 0]);
  } else if (preset === 'desert') {
    envScene.background = new THREE.Color(0xf59e0b);
    addLightPanel(envScene, 26, 12, 0xfff7ed, 3.4, [0, 13, -6], [Math.PI / 2.2, 0, 0]);
    addLightPanel(envScene, 20, 8, 0xfdba74, 2.4, [-14, 5, 0], [0, Math.PI / 2, 0]);
    addLightPanel(envScene, 20, 8, 0xfef08a, 2.8, [14, 6, -4], [0, -Math.PI / 2, 0]);
    addLightPanel(envScene, 28, 28, 0xb45309, 0.85, [0, -6, 0], [-Math.PI / 2, 0, 0]);
  } else if (preset === 'alpine') {
    envScene.background = new THREE.Color(0x1d4ed8);
    addLightPanel(envScene, 26, 8, 0x5eead4, 2.8, [-6, 12, -8], [Math.PI / 2.4, 0, 0]);
    addLightPanel(envScene, 24, 8, 0xe0f2fe, 3.1, [8, 11, 2], [Math.PI / 2.2, 0, 0]);
    addLightPanel(envScene, 28, 28, 0xdbeafe, 1.35, [0, -5, 0], [-Math.PI / 2, 0, 0]);
  } else {
    // 阳光 / 海滨明快户外天光
    envScene.background = new THREE.Color(0x60a5fa);
    addLightPanel(envScene, 24, 14, 0xffffff, 3.5, [6, 13, -4], [Math.PI / 2.2, 0, 0]);
    addLightPanel(envScene, 22, 8, 0xe0f2fe, 2.5, [-14, 6, 0], [0, Math.PI / 2, 0]);
    addLightPanel(envScene, 22, 8, 0xfef9c3, 2.6, [14, 6, 0], [0, -Math.PI / 2, 0]);
    addLightPanel(envScene, 28, 28, 0x86efac, 0.9, [0, -6, 0], [-Math.PI / 2, 0, 0]);
  }

  const rt = pmrem.fromScene(envScene, 0.035);
  pmrem.dispose();
  return rt;
}
