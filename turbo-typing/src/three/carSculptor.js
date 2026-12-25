// 参数化多截面 3D 汽车曲面放样雕塑引擎（实现收窄车头、肌肉轮拱、收腰车门、内倾弧形座舱，彻底告别盒子车！）
import * as THREE from 'three';

function catmull(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return 0.5 * (
    2 * p1 +
    (-p0 + p2) * t +
    (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
    (-p0 + 3 * p1 - 3 * p2 + p3) * t3
  );
}

function sampleField(stations, key, segIdx, t, linear = false) {
  const n = stations.length;
  const p1 = stations[segIdx][key];
  const p2 = stations[segIdx + 1][key];
  if (linear) return p1 + (p2 - p1) * t;
  const p0 = stations[Math.max(0, segIdx - 1)][key];
  const p3 = stations[Math.min(n - 1, segIdx + 2)][key];
  return catmull(p0, p1, p2, p3, t);
}

// 在关键断面间平滑插值生成高密度连续曲面切片
function subdivideStations(stations, stepsPerSeg = 4, linear = false) {
  const keys = Object.keys(stations[0]);
  const out = [];
  for (let i = 0; i < stations.length - 1; i++) {
    const sub = i === stations.length - 2 ? stepsPerSeg : stepsPerSeg;
    for (let s = 0; s < sub; s++) {
      const t = s / stepsPerSeg;
      const st = {};
      for (const k of keys) st[k] = sampleField(stations, k, i, t, linear);
      out.push(st);
    }
  }
  out.push({ ...stations[stations.length - 1] });
  return out;
}

/**
 * 构建平滑多截面放样车体（Lofted Hull）
 * 每个断面参数：
 *   z: 纵向坐标（负前正后）
 *   yBot: 车底高度
 *   yMid: 侧身最宽腰线高度
 *   yBelt: 车肩/窗台高度
 *   yCrown: 车身中线引擎盖/车尾穹顶高度（保时捷 911 可设为略低于 yBelt，形成经典下凹机盖 + 隆起青蛙眼翼子板！）
 *   wBot: 底部裙边半宽
 *   wMid: 侧身腰线/轮拱最大半宽
 *   wBelt: 肩线半宽
 */
export function buildLoftedBody(keyStations, opts = {}) {
  const steps = opts.stepsPerSeg ?? 4;
  const linear = !!opts.linear;
  const crisp = !!opts.crisp;
  const slices = subdivideStations(keyStations, steps, linear);

  // 每个切片围绕车体周向生成 14 个对称圆润轮廓点（从底中 -> 右底 -> 右裙 -> 右腰 -> 右上腹 -> 右肩 -> 右机盖顶 -> 中顶 -> 左对称）
  const ringPts = (st) => {
    const { yBot, yMid, yBelt, yCrown, wBot, wMid, wBelt } = st;
    const yLower = yBot + (yMid - yBot) * 0.42;
    const yUpper = yMid + (yBelt - yMid) * 0.62;
    const wLower = wBot + (wMid - wBot) * 0.86;
    const wUpper = wMid + (wBelt - wMid) * 0.45;
    const wCrest = wBelt * 0.56;
    const yCrest = yBelt + (yCrown - yBelt) * 0.68;

    return [
      [0, yBot],
      [wBot, yBot],
      [wLower, yLower],
      [wMid, yMid],
      [wUpper, yUpper],
      [wBelt, yBelt],
      [wCrest, yCrest],
      [0, yCrown],
      [-wCrest, yCrest],
      [-wBelt, yBelt],
      [-wUpper, yUpper],
      [-wMid, yMid],
      [-wLower, yLower],
      [-wBot, yBot],
    ];
  };

  const rings = slices.map(ringPts);
  const ringLen = rings[0].length;
  const positions = [];
  const uvs = [];
  const indices = [];

  const zMin = slices[0].z;
  const zMax = slices[slices.length - 1].z;
  const zSpan = Math.max(0.01, zMax - zMin);
  let maxW = 0.01;
  for (const st of slices) maxW = Math.max(maxW, st.wMid, st.wBelt, st.wBot);

  // 写入环面顶点与对称俯视 UV（保证赛车条纹/闪电/碳纤机盖无畸变贴合！）
  for (let i = 0; i < slices.length; i++) {
    const z = slices[i].z;
    const vCoord = 1 - (z - zMin) / zSpan;
    for (let j = 0; j < ringLen; j++) {
      const [x, y] = rings[i][j];
      positions.push(x, y, z);
      uvs.push(x / (maxW * 2) + 0.5, vCoord);
    }
  }

  // 连接相邻断面三角面（外法线严格朝外）
  for (let i = 0; i < slices.length - 1; i++) {
    const rowA = i * ringLen;
    const rowB = (i + 1) * ringLen;
    for (let j = 0; j < ringLen; j++) {
      const jn = (j + 1) % ringLen;
      const a = rowA + j;
      const b = rowA + jn;
      const c = rowB + j;
      const d = rowB + jn;
      indices.push(a, b, c, b, d, c);
    }
  }

  // 车头封盖（z = zMin，外法线朝 -Z）
  const frontCenterIdx = positions.length / 3;
  const f0 = slices[0];
  positions.push(0, (f0.yBot + f0.yCrown) * 0.5, f0.z - (linear ? 0.01 : 0.05));
  uvs.push(0.5, 1);
  for (let j = 0; j < ringLen; j++) {
    const jn = (j + 1) % ringLen;
    indices.push(frontCenterIdx, jn, j);
  }

  // 车尾封盖（z = zMax，外法线朝 +Z）
  const backCenterIdx = positions.length / 3;
  const lastRow = (slices.length - 1) * ringLen;
  const fN = slices[slices.length - 1];
  positions.push(0, (fN.yBot + fN.yCrown) * 0.5, fN.z + (linear ? 0.01 : 0.04));
  uvs.push(0.5, 0);
  for (let j = 0; j < ringLen; j++) {
    const jn = (j + 1) % ringLen;
    indices.push(backCenterIdx, lastRow + j, lastRow + jn);
  }

  let geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  if (crisp) geo = geo.toNonIndexed();
  geo.computeVertexNormals();
  return geo;
}

/**
 * 构建向车顶自然内收的弯曲玻璃座舱（Tumblehome Greenhouse）与独立弧形车顶盖
 * 断面参数：{ z, yBase, yRoof, wBase, wRoof }
 */
export function buildLoftedCabin(keyStations, opts = {}) {
  const steps = opts.stepsPerSeg ?? 4;
  const linear = !!opts.linear;
  const slices = subdivideStations(keyStations, steps, linear);

  const ringPts = (st) => {
    const { yBase, yRoof, wBase, wRoof } = st;
    const yMid = yBase + (yRoof - yBase) * 0.56;
    const wMid = wBase + (wRoof - wBase) * 0.44;
    const yApex = yRoof + (linear ? 0 : 0.045);
    return [
      [0, yBase],
      [wBase, yBase],
      [wMid, yMid],
      [wRoof, yRoof],
      [0, yApex],
      [-wRoof, yRoof],
      [-wMid, yMid],
      [-wBase, yBase],
    ];
  };

  const rings = slices.map(ringPts);
  const ringLen = rings[0].length;
  const positions = [];
  const uvs = [];
  const indices = [];

  const zMin = slices[0].z;
  const zMax = slices[slices.length - 1].z;
  const zSpan = Math.max(0.01, zMax - zMin);

  for (let i = 0; i < slices.length; i++) {
    const z = slices[i].z;
    const vCoord = 1 - (z - zMin) / zSpan;
    for (let j = 0; j < ringLen; j++) {
      const [x, y] = rings[i][j];
      positions.push(x, y, z);
      uvs.push(x * 0.5 + 0.5, vCoord);
    }
  }
  for (let i = 0; i < slices.length - 1; i++) {
    const rowA = i * ringLen;
    const rowB = (i + 1) * ringLen;
    for (let j = 0; j < ringLen; j++) {
      const jn = (j + 1) % ringLen;
      indices.push(rowA + j, rowA + jn, rowB + j, rowA + jn, rowB + jn, rowB + j);
    }
  }

  // 前后封口（严格朝外法线）
  const fc = positions.length / 3;
  positions.push(0, (slices[0].yBase + slices[0].yRoof) * 0.5, slices[0].z);
  uvs.push(0.5, 1);
  for (let j = 0; j < ringLen; j++) indices.push(fc, (j + 1) % ringLen, j);

  const bc = positions.length / 3;
  const lr = (slices.length - 1) * ringLen;
  const sn = slices[slices.length - 1];
  positions.push(0, (sn.yBase + sn.yRoof) * 0.5, sn.z);
  uvs.push(0.5, 0);
  for (let j = 0; j < ringLen; j++) indices.push(bc, lr + j, lr + ((j + 1) % ringLen));

  let geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  if (opts.crisp) geo = geo.toNonIndexed();
  geo.computeVertexNormals();
  return geo;
}

// 为四轮雕刻贴身立体弧形轮眉与内侧轮腔衬板（绝不穿出低趴超跑翼子板顶面！）
export function attachWheelArches(bodyGroup, wheelPos, wheelRadius, archMat, wellMat, opts = {}) {
  const archR = wheelRadius + (opts.clearance ?? 0.035);
  const tube = opts.tube ?? 0.044;
  // 使用略小于 180° 的圆弧并贴紧外轮缘，防止穿出超跑极低机盖
  const archGeo = new THREE.TorusGeometry(archR, tube, 10, 24, Math.PI * 0.92);
  const wellDiscGeo = new THREE.CircleGeometry(wheelRadius * 0.96, 20);

  for (const [wx, wy, wz] of wheelPos) {
    const sign = Math.sign(wx) || 1;
    const arch = new THREE.Mesh(archGeo, archMat);
    arch.rotation.y = Math.PI / 2;
    arch.rotation.z = 0.12;
    arch.position.set(wx + sign * (opts.outOffset ?? 0.03), wy + 0.01, wz);
    bodyGroup.add(arch);

    // 轮胎内侧深色挡泥衬板圆盘（既防透空又绝不会向上顶出翼子板）
    const well = new THREE.Mesh(wellDiscGeo, wellMat);
    well.rotation.y = sign > 0 ? Math.PI / 2 : -Math.PI / 2;
    well.position.set(wx - sign * 0.16, wy, wz);
    bodyGroup.add(well);
  }
}
