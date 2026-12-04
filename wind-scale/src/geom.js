// 几何小工具：
//   part / box / tube —— 一个"零件"：基础几何体 + 颜色 + 变换（可选 UV 缩放）
//   mergeParts        —— 把一堆零件合并成一个带顶点色的网格（一个网格 = 一个 draw call）
//   facadeBox         —— 四个侧面按真实尺寸缩放 UV 的楼面（每 tileW × tileH 米对应贴图的一整格）
// 全部是低多边形城市件的拼装积木。
import * as THREE from 'three';

export const DEG = Math.PI / 180;

const _p = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _e = new THREE.Euler();
const _s = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);
const IDENT = new THREE.Matrix4();

// 颜色可以是十六进制数、CSS 颜色字符串，或 null（白，给贴图用）。rot 是欧拉角（度），scale 可省略
export function part(geo, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = null, uvScale = null) {
  const matrix = new THREE.Matrix4().compose(
    _p.set(pos[0], pos[1], pos[2]),
    _q.setFromEuler(_e.set(rot[0] * DEG, rot[1] * DEG, rot[2] * DEG)),
    scale ? _s.set(scale[0], scale[1], scale[2]) : _s.set(1, 1, 1),
  );
  return { geo, color, matrix, uvScale };
}

export function box(w, h, d, color, pos, rot) {
  return part(new THREE.BoxGeometry(w, h, d), color, pos, rot);
}

// 两点之间的圆管（车架、栏杆、支架）
export function tube(a, b, r, color, seg = 7) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(r, r, len, seg);
  const q = new THREE.Quaternion().setFromUnitVectors(UP, dir.normalize());
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  return { geo, color, matrix: new THREE.Matrix4().compose(mid, q, new THREE.Vector3(1, 1, 1)) };
}

const _c = new THREE.Color();

export function mergeParts(parts) {
  let nv = 0;
  let ni = 0;
  const prepared = parts.map((p) => {
    const geo = p.geo.clone().applyMatrix4(p.matrix || IDENT);
    if (!geo.index) {
      const n = geo.attributes.position.count;
      const seq = new Uint32Array(n);
      for (let i = 0; i < n; i++) seq[i] = i;
      geo.setIndex(new THREE.BufferAttribute(seq, 1));
    }
    if (p.uvScale) {
      const uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * p.uvScale[0], uv.getY(i) * p.uvScale[1]);
    }
    nv += geo.attributes.position.count;
    ni += geo.index.count;
    return { geo, color: p.color };
  });
  const position = new Float32Array(nv * 3);
  const normal = new Float32Array(nv * 3);
  const uv = new Float32Array(nv * 2);
  const color = new Float32Array(nv * 3);
  const index = new Uint32Array(ni);
  let vo = 0;
  let io = 0;
  for (const { geo, color: col } of prepared) {
    const n = geo.attributes.position.count;
    position.set(geo.attributes.position.array, vo * 3);
    normal.set(geo.attributes.normal.array, vo * 3);
    uv.set(geo.attributes.uv.array, vo * 2);
    _c.set(col == null ? 0xffffff : col);
    for (let i = 0; i < n; i++) {
      color[(vo + i) * 3] = _c.r;
      color[(vo + i) * 3 + 1] = _c.g;
      color[(vo + i) * 3 + 2] = _c.b;
    }
    const idx = geo.index.array;
    for (let i = 0; i < idx.length; i++) index[io + i] = idx[i] + vo;
    vo += n;
    io += idx.length;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(position, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  out.setAttribute('color', new THREE.BufferAttribute(color, 3));
  out.setIndex(new THREE.BufferAttribute(index, 1));
  return out;
}

// 带顶点色的标准材质（城市里的合并网格、车身、车架都用它）
export function vmat(roughness = 0.7, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness });
}

// 楼面：x 范围 [pos.x − w/2, pos.x + w/2]，y 范围 [pos.y, pos.y + h]，z 范围 [pos.z − d/2, pos.z + d/2]。
// 只有四个侧面（顶面另外用屋面板盖），返回零件数组，颜色为 null（由贴图决定）
export function facadeBox(w, h, d, tile, pos = [0, 0, 0]) {
  const [cx, cy, cz] = pos;
  const sx = w / tile[0];
  const sy = h / tile[1];
  const sz = d / tile[0];
  return [
    part(new THREE.PlaneGeometry(w, h), null, [cx, cy + h / 2, cz + d / 2], [0, 0, 0], null, [sx, sy]),
    part(new THREE.PlaneGeometry(w, h), null, [cx, cy + h / 2, cz - d / 2], [0, 180, 0], null, [sx, sy]),
    part(new THREE.PlaneGeometry(d, h), null, [cx + w / 2, cy + h / 2, cz], [0, 90, 0], null, [sz, sy]),
    part(new THREE.PlaneGeometry(d, h), null, [cx - w / 2, cy + h / 2, cz], [0, -90, 0], null, [sz, sy]),
  ];
}
