// 城市里的车：汽车（轿车 / 两厢 / SUV / 面包车 / 出租车）、自行车、电瓶车。
// 汽车：车身随阵风在悬挂上摇晃 → 整车被推着滑行（车道里排队的车边滑边打横，后车推前车）→ 绕车身纵轴侧翻 → 被抛起翻滚。
// 自行车和电瓶车用 createToppler（垃圾桶也用它）：立着晃 → 倒下 → 躺着滑 → 腾空。等级回落后带回滞反向复位。
import * as THREE from 'three';
import { CITY } from './config.js';
import { part, box, tube, mergeParts, vmat } from './geom.js';
import { rng, clamp, lerp, smoothstep, makeFlyer, stepFlyer, wobble } from './util.js';

const UP = new THREE.Vector3(0, 1, 0);
const Z_AXIS = new THREE.Vector3(0, 0, 1);
const HALF_PI = Math.PI / 2;
const _axis = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _qy = new THREE.Quaternion();
const _e = new THREE.Euler();
const _p = new THREE.Vector3();
const _v = new THREE.Vector3();
const _s = new THREE.Vector3(1, 1, 1);
const _m = new THREE.Matrix4();
const _m2 = new THREE.Matrix4();

// ---------- 通用：朝 n 方向倒下的物体 ----------
// 物体绕"下风侧的触地线"翻转：触地线在物体原点沿 n 方向 halfBase 处、贴地，方向垂直于 n。
// angle 是翻转角（0 = 立着，90° = 躺平，原点离地 halfBase、沿 n 挪了 halfBase）
function topplePose(out, home, dx, dz, n, halfBase, angle, yaw) {
  _p.set(home.x + dx + n.x * halfBase, home.y, home.z + dz + n.z * halfBase);
  _axis.set(n.z, 0, -n.x);
  _q.setFromAxisAngle(_axis, angle);
  _v.set(-n.x * halfBase, 0, -n.z * halfBase).applyQuaternion(_q);
  out.pos.set(_p.x + _v.x, _p.y + _v.y, _p.z + _v.z);
  out.quat.copy(_q).multiply(_qy.setFromAxisAngle(UP, yaw));
}

// 一个会倒的物体。cfg：
//   home 原点（立着时贴地的中心），yaw 朝向（弧度），n 倒下的方向 {x, z}，halfBase 触地线到原点的距离（= 躺平时原点离地的高度）
//   rattleLevel 开始晃的等级，rattleAmp 晃的幅度（弧度），lean 初始的倾斜角
//   fallLevel 倒下的等级，slideLevel 躺着开始滑的等级，maxSlide [基础位移, 每级的位移]，flyLevel 腾空的等级，maxFly 最远飞多远
//   resetLevel 回到这个等级以下才立起来（默认 = fallLevel），onDown / onFly 回调，sfx 倒地时的音效
// 返回 { st, pose, update(dt, wind, t, fx), fall() }，pose.pos / pose.quat 是物体当前的位姿
export function createToppler(cfg) {
  const n = cfg.n;
  const hyst = cfg.hyst ?? 1.2;
  const lean = cfg.lean || 0;
  const st = { state: 'up', t: 0, angle: lean, fromAngle: 0, dx: 0, dz: 0, yaw: cfg.yaw, flyer: null };
  const pose = { pos: new THREE.Vector3(), quat: new THREE.Quaternion() };
  // 腾空时交给刚体碎片系统：objectQuat = flyer.quat × lieQ，碎片坐标系里的"正立"对应物体躺平
  const lieQ = new THREE.Quaternion();
  {
    const qy = new THREE.Quaternion().setFromAxisAngle(UP, cfg.yaw);
    const qa = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(n.z, 0, -n.x), HALF_PI);
    lieQ.copy(qy).invert().multiply(qa).multiply(qy);
  }

  function fall() {
    st.state = 'falling';
    st.t = 0;
  }

  function slide(dt, wind, L, k) {
    const over = L - cfg.slideLevel;
    if (!(over > 0)) return;
    const v = Math.min(0.4 + over * 0.8, 4.5) * k * (0.7 + 0.3 * Math.abs(wind.state.gust));
    st.dx = Math.min(st.dx + v * dt, cfg.maxSlide[0] + over * cfg.maxSlide[1]);
    st.dz = clamp(st.dz + (Math.random() - 0.5) * 0.6 * dt, -0.6, 0.6);
  }

  function launch(speed) {
    st.state = 'fly';
    st.flyer = makeFlyer(
      pose.pos.clone(),
      new THREE.Quaternion().setFromAxisAngle(UP, st.yaw),
      new THREE.Vector3(speed * 0.45, 2 + Math.random() * 3, (Math.random() - 0.5) * 3),
      new THREE.Vector3((Math.random() - 0.5) * 9, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 9),
    );
    if (cfg.onFly) cfg.onFly(pose.pos);
  }

  function update(dt, wind, t, fx) {
    const L = wind.state.shown;
    let flying = false;
    if (st.state === 'up') {
      // 晃动从 rattleLevel 以下两级就开始积累，到了 rattleLevel 这一级已经有六七成幅度，吸附到整级时看得见
      const r = cfg.rattleLevel ? smoothstep(cfg.rattleLevel - 2, cfg.rattleLevel + 1.5, L) : 0;
      st.angle = lean + r * (cfg.rattleAmp ?? 0.03) * wobble(t * (5 + wind.state.speed * 0.35), cfg.seed);
      if (L > cfg.fallLevel) fall();
    } else if (st.state === 'falling') {
      st.t += dt;
      const k = Math.min(1, st.t / 0.85);
      st.angle = lerp(lean, HALF_PI, k * k); // 越倒越快
      if (cfg.slideLevel) slide(dt, wind, L, 0.4);
      if (k >= 1) {
        st.state = 'down';
        st.t = 0;
        if (cfg.onDown) cfg.onDown(pose.pos);
        if (fx) fx.sfx(cfg.sfx || 'clank', 0.8);
      }
    } else if (st.state === 'down') {
      st.t += dt;
      st.angle = HALF_PI - 0.07 * Math.sin(st.t * 9) * Math.exp(-st.t * 3); // 落地小弹跳
      if (cfg.slideLevel) slide(dt, wind, L, 1);
      if (cfg.flyLevel && L > cfg.flyLevel) launch(wind.state.speed);
      else if (L < (cfg.resetLevel ?? cfg.fallLevel) - hyst) {
        st.state = 'rising';
        st.t = 0;
        st.fromAngle = st.angle;
      }
    } else if (st.state === 'rising') {
      st.t += dt;
      const k = smoothstep(0, 1, st.t / 0.7);
      st.angle = lean * k + st.fromAngle * (1 - k);
      st.dx *= Math.max(0, 1 - 3 * dt);
      st.dz *= Math.max(0, 1 - 3 * dt);
      st.yaw += (cfg.yaw - st.yaw) * Math.min(1, 3 * dt);
      if (k >= 1 && Math.abs(st.dx) < 0.01) {
        st.state = 'up';
        st.dx = 0;
        st.dz = 0;
        st.yaw = cfg.yaw;
        st.angle = lean;
      }
    } else if (st.state === 'fly') {
      flying = true;
      const f = st.flyer;
      stepFlyer(f, dt, wind, { factor: 0.7, drag: 1.3, ground: cfg.restH + cfg.home.y });
      const maxX = cfg.home.x + cfg.maxFly;
      if (f.pos.x > maxX) {
        f.pos.x = maxX;
        f.vel.x = 0;
      }
      f.pos.z = clamp(f.pos.z, cfg.home.z - 3, cfg.home.z + 3);
      // 落地以后风还够大，就隔一会儿再掀一下
      if (f.resting && L > cfg.flyLevel + 0.3 && Math.random() < dt * 0.7) {
        f.resting = false;
        f.bounced = false;
        f.vel.set(wind.state.speed * 0.15, 1.5 + Math.random() * 2.5, (Math.random() - 0.5) * 2);
        f.angVel.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 5, (Math.random() - 0.5) * 6);
      }
      if (L < cfg.flyLevel - hyst) {
        // 风小了：就地躺好
        _e.setFromQuaternion(f.quat, 'YXZ');
        st.yaw = _e.y;
        st.dx = f.pos.x - cfg.home.x - n.x * cfg.halfBase;
        st.dz = f.pos.z - cfg.home.z - n.z * cfg.halfBase;
        st.angle = HALF_PI;
        st.t = 0;
        st.flyer = null;
        st.state = 'down';
      } else {
        pose.pos.copy(f.pos);
        pose.quat.copy(f.quat).multiply(lieQ);
      }
    }
    if (!flying) topplePose(pose, cfg.home, st.dx, st.dz, n, cfg.halfBase, st.angle, st.yaw);
    return pose;
  }

  return { st, pose, update, fall };
}

// ---------- 汽车 ----------

const CAR_SPECS = {
  sedan: {
    len: 4.6, wid: 1.8, wheelR: 0.33, wheelX: 1.36, noseY: 0.6, tailY: 0.7, mirror: [1.0, 1.08, 0],
    lower: [[-2.3, 0.38], [-2.3, 0.82], [-1.6, 0.9], [1.35, 0.92], [2.05, 0.8], [2.3, 0.68], [2.3, 0.38]],
    cabin: [[-1.5, 0.9], [-1.1, 1.42], [0.3, 1.44], [1.0, 0.92]],
  },
  hatch: {
    len: 4.2, wid: 1.76, wheelR: 0.31, wheelX: 1.25, noseY: 0.62, tailY: 0.8, mirror: [0.95, 1.1, 0],
    lower: [[-2.1, 0.36], [-2.1, 0.92], [1.25, 0.94], [1.9, 0.82], [2.1, 0.7], [2.1, 0.36]],
    cabin: [[-1.98, 0.92], [-1.55, 1.5], [0.25, 1.52], [0.95, 0.94]],
  },
  suv: {
    len: 4.7, wid: 1.88, wheelR: 0.37, wheelX: 1.4, noseY: 0.76, tailY: 0.9, mirror: [1.25, 1.25, 0],
    lower: [[-2.35, 0.46], [-2.35, 1.05], [1.3, 1.08], [2.0, 1.0], [2.35, 0.86], [2.35, 0.46]],
    cabin: [[-2.2, 1.05], [-1.9, 1.72], [0.6, 1.75], [1.25, 1.08]],
  },
  // 面包车：一个方盒子，车窗是单独的玻璃片
  van: {
    len: 4.8, wid: 1.9, wheelR: 0.34, wheelX: 1.55, noseY: 0.72, tailY: 1.72, mirror: [0.8, 1.5, 0.22],
    lower: [[-2.4, 0.4], [-2.4, 1.95], [0.9, 1.95], [1.6, 1.3], [2.2, 1.05], [2.4, 0.8], [2.4, 0.4]],
    cabin: null, hgt: 1.95,
  },
};
for (const s of Object.values(CAR_SPECS)) {
  s.hgt = s.hgt || Math.max(...s.cabin.map((p) => p[1]));
  // 四个车轮的位置 [x, z]；track 是左右车轮外侧面之间的距离的一半（侧翻时绕它转）
  const z = s.wid / 2 - 0.12;
  s.wheelPos = [
    [-s.wheelX, z], [s.wheelX, z], [-s.wheelX, -z], [s.wheelX, -z],
  ];
  s.track = z + 0.11;
}

function profileShape(pts) {
  const s = new THREE.Shape();
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  return s;
}

function extrude(pts, wid) {
  return new THREE.ExtrudeGeometry(profileShape(pts), { depth: wid, bevelEnabled: false }).translate(0, 0, -wid / 2);
}

function scaleProfile(pts, k) {
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
  const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  return pts.map(([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k]);
}

export function createVehicles(parent, ctx) {
  const lay = CITY.layout;
  const st = CITY.stage;
  const rand = rng(66);
  const fx = { sfx: (name, vol) => ctx.sfx(name, vol) };

  // 共用的材质：车身（顶点色）、玻璃、车厢内衬
  const paintMat = vmat(0.42, 0.15);
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x18222c, roughness: 0.1, metalness: 0.6 });
  const innerMat = vmat(0.95, 0);
  const bikeMat = vmat(0.55, 0.2);
  // 警报灯：三组车错开相位闪
  const alarms = [0, 1, 2].map(() => ({
    head: new THREE.MeshStandardMaterial({ color: 0xe8eef5, emissive: 0xfff2d0, emissiveIntensity: 0, roughness: 0.3 }),
    tail: new THREE.MeshStandardMaterial({ color: 0xb8241a, emissive: 0xff2a1a, emissiveIntensity: 0, roughness: 0.3 }),
  }));
  const ebikeLamp = new THREE.MeshStandardMaterial({ color: 0x3a3d42, emissive: 0xff4a3a, emissiveIntensity: 0, roughness: 0.4 });

  // ---- 汽车 ----
  const cars = [];
  const wheelGeo = mergeParts([
    part(new THREE.CylinderGeometry(1, 1, 0.22, 16), 0x15161a, [0, 0, 0], [90, 0, 0]),
    part(new THREE.CylinderGeometry(0.56, 0.56, 0.235, 12), 0xb9bdc3, [0, 0, 0], [90, 0, 0]),
    part(new THREE.CylinderGeometry(0.2, 0.2, 0.24, 8), 0x4a4d52, [0, 0, 0], [90, 0, 0]),
  ]);
  const wheelMesh = new THREE.InstancedMesh(wheelGeo, vmat(0.75, 0.1), lay.cars.length * 4);
  wheelMesh.castShadow = true;
  wheelMesh.frustumCulled = false;
  parent.add(wheelMesh);

  function buildCar(spec, color, kind, index) {
    const root = new THREE.Group(); // 整车：滑动 / 翻滚
    const body = new THREE.Group(); // 车身：相对车轮摇晃
    root.add(body);
    const wid = spec.wid;
    const paint = [{ geo: extrude(spec.lower, wid), color }];
    // 保险杠、车牌、后视镜
    for (const s of [-1, 1]) paint.push(box(0.14, 0.26, wid * 0.98, 0x202226, [s * (spec.len / 2 + 0.02), 0.52, 0]));
    paint.push(box(0.03, 0.14, 0.44, 0xe9ecef, [spec.len / 2 + 0.1, 0.6, 0]));
    paint.push(box(0.03, 0.14, 0.44, 0x2a5db0, [-spec.len / 2 - 0.1, 0.6, 0]));
    for (const s of [-1, 1]) paint.push(box(0.14, 0.09, 0.2, color, [spec.mirror[0], spec.mirror[1], s * (wid / 2 + 0.08 + spec.mirror[2])]));
    // 车窗：玻璃外壳 + 深色内衬。玻璃碎了外壳隐藏，露出内衬
    const glassParts = [];
    const innerParts = [];
    if (spec.cabin) {
      glassParts.push(part(extrude(spec.cabin, wid * 0.9), null));
      innerParts.push(part(extrude(scaleProfile(spec.cabin, 0.93), wid * 0.84), null));
      // 车顶、B 柱
      const [a, b] = [spec.cabin[1], spec.cabin[2]];
      paint.push(box(b[0] - a[0] + 0.16, 0.05, wid * 0.86, color, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 0.005, 0]));
      paint.push(box(0.09, a[1] - 0.9, wid * 0.905, color, [(a[0] + b[0]) / 2 - 0.15, (a[1] + 0.9) / 2, 0]));
    } else {
      // 面包车：前挡风（斜着的一块）和侧窗
      const ws = { geo: new THREE.BoxGeometry(0.04, 0.98, wid * 0.86), color: null };
      const wsi = { geo: new THREE.BoxGeometry(0.04, 0.98, wid * 0.86), color: null };
      const wsM = new THREE.Matrix4().compose(
        new THREE.Vector3(1.25, 1.625, 0),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, -133 * (Math.PI / 180))),
        new THREE.Vector3(1, 1, 1),
      );
      ws.matrix = wsM;
      wsi.matrix = wsM.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.035));
      glassParts.push(ws);
      innerParts.push(wsi);
      for (const s of [-1, 1]) {
        for (const [x, w] of [[0.0, 0.9], [-1.4, 1.2]]) {
          glassParts.push(box(w, 0.5, 0.04, null, [x, 1.55, s * (wid / 2 - 0.005)]));
          innerParts.push(box(w, 0.5, 0.04, null, [x, 1.55, s * (wid / 2 - 0.03)]));
        }
      }
    }
    const paintMesh = new THREE.Mesh(mergeParts(paint), paintMat);
    const innerMesh = new THREE.Mesh(mergeParts(innerParts), innerMat);
    const glass = new THREE.Mesh(mergeParts(glassParts), glassMat);
    for (const m of [paintMesh, innerMesh, glass]) {
      m.castShadow = true;
      body.add(m);
    }
    // 车灯（跟着警报闪）
    const al = alarms[index % 3];
    const head = new THREE.Mesh(
      mergeParts([-1, 1].map((s) => ({ ...box(0.06, 0.13, 0.34, null, [spec.len / 2 + 0.03, spec.noseY, s * (wid / 2 - 0.3)]) }))),
      al.head,
    );
    const tail = new THREE.Mesh(
      mergeParts([-1, 1].map((s) => ({ ...box(0.06, 0.12, 0.3, null, [-spec.len / 2 - 0.03, spec.tailY, s * (wid / 2 - 0.3)]) }))),
      al.tail,
    );
    body.add(head, tail);
    if (kind === 'taxi') {
      const sign = new THREE.Mesh(mergeParts([box(0.56, 0.18, 0.24, 0xf7f7f2, [-0.4, 1.53, 0]), box(0.4, 0.06, 0.25, 0x1f7fd0, [-0.4, 1.53, 0])]), paintMat);
      body.add(sign);
    }
    parent.add(root);
    return { root, body, glass };
  }

  // 轻车先被吹动、先翻；面包车最重但侧面大，比轿车早滑，而且重心高，最先掀翻
  const kindOrder = { hatch: 0, sedan: 0.5, taxi: 0.6, suv: 0.8, van: 1 };
  lay.cars.forEach((cs, i) => {
    const kind = cs.kind === 'taxi' ? 'sedan' : cs.kind;
    const spec = CAR_SPECS[kind];
    const built = buildCar(spec, cs.color, cs.kind, i);
    const heavy = kindOrder[cs.kind] ?? 0.5;
    const randK = () => clamp(heavy * 0.7 + rand() * 0.3, 0, 1);
    const [s0, s1] = st.carSlide;
    cars.push({
      ...built,
      spec,
      home: new THREE.Vector3(cs.x, 0, cs.z),
      heading: cs.heading * (Math.PI / 180),
      strip: cs.strip || 'bay',
      state: 'parked',
      dx: 0,
      dz: 0,
      yaw: cs.heading * (Math.PI / 180),
      tip: 0,
      fromTip: 0,
      t: 0,
      lift: 0,
      vy: 0,
      spin: 0,
      spinWheel: 0,
      prevDx: 0,
      seed: rand() * 10,
      wheelBase: i * 4,
      glassOn: true,
      // 面包车在两厢车之后、轿车之前开始滑（要先滑起来才谈得上掀翻），所以取停车带里偏早的一档
      slideLevel: cs.kind === 'van' ? s0 + (s1 - s0) * 0.3 : lerp(s0, s1, randK()),
      tipLevel: cs.kind === 'van' ? st.vanTip : lerp(st.carTip[0], st.carTip[1], randK()),
      tossLevel: lerp(st.carToss[0], st.carToss[1], randK()),
      glassLevel: lerp(st.carGlass[0], st.carGlass[1], rand()),
      next: null,
    });
  });
  // 同一条带（停车带 / 车道）里按 x 排队：后车推着前车走，不能穿过去
  for (const strip of ['bay', 'lane']) {
    const row = cars.filter((c) => c.strip === strip).sort((a, b) => a.home.x - b.home.x);
    for (let i = 0; i + 1 < row.length; i++) row[i].next = row[i + 1];
  }

  // 车在 x 方向的半长（打横以后是车宽，翻倒以后是车高）
  function halfX(c) {
    const cz = Math.cos(c.yaw);
    const sx = Math.sin(c.yaw);
    return Math.abs(cz) * (c.spec.len / 2) + Math.abs(sx) * ((c.tip > 0.6 ? c.spec.hgt : c.spec.wid) / 2);
  }

  // ---- 自行车 ----
  const BLACK = 0x1a1b1e;
  const SILVER = 0xb4b8bd;
  const bikeWheelGeo = mergeParts([
    part(new THREE.TorusGeometry(0.33, 0.04, 7, 22), BLACK),
    part(new THREE.TorusGeometry(0.3, 0.018, 5, 20), SILVER),
    ...Array.from({ length: 8 }, (_, k) => part(new THREE.BoxGeometry(0.016, 0.58, 0.016), SILVER, [0, 0, 0], [0, 0, k * 45])),
    part(new THREE.CylinderGeometry(0.045, 0.045, 0.09, 8), 0x8a8e94, [0, 0, 0], [90, 0, 0]),
  ]);
  const wheelPartMat = vmat(0.6, 0.2);
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // 车架的管子比真实尺寸粗一圈、整车放大 12%：在默认机位上自行车只有几十像素高，按真实粗细画会细得认不出来
  function buildBike(color) {
    const group = new THREE.Group();
    group.scale.setScalar(1.12);
    const R = 0.34;
    const rear = V(-0.53, R, 0);
    const front = V(0.53, R, 0);
    const bb = V(-0.06, 0.3, 0);
    const seat = V(-0.18, 0.96, 0);
    const headT = V(0.36, 1.02, 0);
    const headB = V(0.42, 0.7, 0);
    const frame = [
      tube(rear, seat, 0.026, color), tube(V(rear.x, rear.y, 0.035), seat, 0.026, color),
      tube(bb, rear, 0.026, color), tube(V(bb.x, bb.y, 0.04), V(rear.x, rear.y, 0.04), 0.026, color),
      tube(bb, seat, 0.034, color), tube(seat, headT, 0.03, color), tube(bb, headB, 0.036, color),
      tube(headB, headT, 0.04, color),
      tube(headB, front, 0.022, SILVER), tube(V(headB.x, headB.y, -0.04), V(front.x, front.y, -0.04), 0.022, SILVER),
      // 座杆、车座、立管、车把
      tube(seat, V(-0.2, 1.08, 0), 0.02, SILVER), box(0.3, 0.07, 0.17, BLACK, [-0.22, 1.11, 0]),
      tube(headT, V(0.38, 1.14, 0), 0.02, SILVER), tube(V(0.38, 1.14, -0.27), V(0.38, 1.14, 0.27), 0.02, BLACK),
      // 车筐、后货架、支架
      box(0.34, 0.25, 0.3, 0xc9ccd0, [0.52, 0.92, 0]), box(0.38, 0.025, 0.17, SILVER, [-0.52, 0.74, 0]),
      tube(V(-0.5, 0.74, 0.05), V(-0.53, 0.36, 0.05), 0.014, SILVER), tube(V(-0.5, 0.74, -0.05), V(-0.53, 0.36, -0.05), 0.014, SILVER),
      tube(V(-0.04, 0.3, 0.03), V(-0.1, 0, 0.16), 0.016, BLACK),
    ];
    const frameMesh = new THREE.Mesh(mergeParts(frame), bikeMat);
    const w1 = new THREE.Mesh(bikeWheelGeo, wheelPartMat);
    const w2 = new THREE.Mesh(bikeWheelGeo, wheelPartMat);
    w1.position.copy(rear);
    w2.position.copy(front);
    for (const m of [frameMesh, w1, w2]) m.castShadow = true;
    group.add(frameMesh, w1, w2);
    parent.add(group);
    return { group, rear: w1, front: w2 };
  }

  const bikes = lay.bikes.map((bs, i) => {
    const built = buildBike(bs.color);
    const yaw = bs.lean ? 0 : HALF_PI;
    const tp = createToppler({
      home: new THREE.Vector3(bs.x, 0.15, bs.z),
      yaw,
      n: bs.lean ? { x: 0, z: -1 } : { x: 1, z: 0 },
      halfBase: 0.3,
      restH: 0.3,
      rattleLevel: st.bikeRattle,
      rattleAmp: 0.06,
      lean: bs.lean ? -0.2 : 0,
      // 倒和飞的先后都按停车架里的顺序排开（靠在花箱上的两辆最后）：7 级先倒三辆、8 级全倒，12 级先飞两辆、13 级全部腾空
      fallLevel: lerp(st.bikeFall[0], st.bikeFall[1], i / (lay.bikes.length - 1)),
      slideLevel: st.bikeSlide,
      maxSlide: [1, 0.9],
      flyLevel: lerp(st.bikeFly[0], st.bikeFly[1], i / (lay.bikes.length - 1)),
      maxFly: 14 + rand() * 8,
      seed: rand() * 10,
      sfx: 'clank',
    });
    return { ...built, tp, spin: rand() * 6 };
  });

  // ---- 电瓶车（踏板车样式） ----
  function buildEbike(es) {
    const group = new THREE.Group();
    const R = 0.22;
    const color = es.color;
    const rearBody = [[-0.32, 0.2], [-0.32, 0.62], [-0.72, 0.66], [-0.85, 0.5], [-0.85, 0.25]];
    const parts = [
      { geo: extrude(rearBody, 0.3), color },
      box(0.6, 0.07, 0.36, color, [-0.08, 0.22, 0]),
      box(0.05, 0.62, 0.42, color, [0.36, 0.62, 0], [0, 0, -10]),
      box(0.36, 0.05, 0.14, color, [0.62, 0.5, 0]),
      tube(V(0.3, 0.25, 0), V(0.5, 1.1, 0), 0.04, color),
      // 车座、车把、前叉
      box(0.5, 0.1, 0.3, BLACK, [-0.2, 0.8, 0]),
      tube(V(0.5, 1.12, -0.33), V(0.5, 1.12, 0.33), 0.016, BLACK),
      tube(V(0.52, 0.95, 0.05), V(0.62, R, 0.05), 0.018, SILVER),
      tube(V(0.52, 0.95, -0.05), V(0.62, R, -0.05), 0.018, SILVER),
      // 后视镜
      tube(V(0.5, 1.12, 0.26), V(0.56, 1.42, 0.3), 0.01, BLACK),
      tube(V(0.5, 1.12, -0.26), V(0.56, 1.42, -0.3), 0.01, BLACK),
      part(new THREE.CylinderGeometry(0.05, 0.05, 0.015, 10), BLACK, [0.56, 1.43, 0.3], [90, 0, 0]),
      part(new THREE.CylinderGeometry(0.05, 0.05, 0.015, 10), BLACK, [0.56, 1.43, -0.3], [90, 0, 0]),
      // 车轮
      part(new THREE.CylinderGeometry(R, R, 0.09, 14), BLACK, [-0.6, R, 0], [90, 0, 0]),
      part(new THREE.CylinderGeometry(R, R, 0.09, 14), BLACK, [0.62, R, 0], [90, 0, 0]),
      part(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 10), 0x8a8e94, [-0.6, R, 0], [90, 0, 0]),
      part(new THREE.CylinderGeometry(0.1, 0.1, 0.1, 10), 0x8a8e94, [0.62, R, 0], [90, 0, 0]),
      tube(V(-0.05, 0.2, 0.04), V(-0.12, 0, 0.2), 0.012, BLACK),
      // 尾箱（外卖车是一个大黄箱）
      es.box ? box(0.5, 0.48, 0.46, 0xf6c343, [-0.64, 0.9, 0]) : box(0.42, 0.34, 0.36, 0x2b2e33, [-0.66, 0.84, 0]),
    ];
    if (es.box) parts.push(box(0.52, 0.1, 0.48, 0x1f7fd0, [-0.64, 0.9, 0]));
    const mesh = new THREE.Mesh(mergeParts(parts), vmat(0.5, 0.1));
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.16), ebikeLamp);
    lamp.position.set(0.56, 1.02, 0);
    mesh.castShadow = true;
    group.add(mesh, lamp);
    parent.add(group);
    return group;
  }

  const ebikes = lay.ebikes.map((es, i) => {
    const group = buildEbike(es);
    const tp = createToppler({
      home: new THREE.Vector3(es.x, 0.15, es.z),
      yaw: HALF_PI,
      n: { x: 1, z: 0 },
      halfBase: 0.34,
      restH: 0.34,
      rattleLevel: st.ebikeRattle,
      rattleAmp: 0.08,
      fallLevel: lerp(st.ebikeFall[0], st.ebikeFall[1], rand()),
      slideLevel: st.ebikeSlide,
      maxSlide: [0.8, 0.8],
      // 同自行车：按车位的先后腾空，15 级全部飞起来
      flyLevel: lerp(st.ebikeFly[0], st.ebikeFly[1], i / (lay.ebikes.length - 1)),
      maxFly: 8 + rand() * 5,
      seed: rand() * 10,
      sfx: 'clank',
    });
    return { group, tp };
  });

  const shake = new THREE.Vector3(0, 1.2, 0);
  function update(dt, wind, t) {
    const L = wind.state.shown;
    const speed = wind.state.speed;
    const gust = wind.state.gust;
    const hyst = st.hyst;

    // 警报灯：三组车错开相位闪；电瓶车的防盗灯也闪
    const alarmOn = L >= st.carAlarm;
    for (let g = 0; g < 3; g++) {
      const ph = (t + g * 0.4) % 1.2;
      alarms[g].head.emissiveIntensity = alarmOn && ph < 0.12 ? 2.6 : 0;
      alarms[g].tail.emissiveIntensity = alarmOn && ph > 0.3 && ph < 0.42 ? 2.2 : 0;
    }
    ebikeLamp.emissiveIntensity = L >= st.ebikeAlarm && (t * 2.7) % 1 < 0.18 ? 2.2 : 0;

    for (const c of cars) {
      if (c.state === 'parked') {
        if (L > c.slideLevel) c.state = 'sliding';
      } else if (c.state === 'sliding') {
        const over = L - c.slideLevel;
        const v = Math.min(0.4 + over * 1.1, 6) * (0.55 + 0.45 * Math.abs(gust)) * (0.75 + 0.25 * wobble(t * 3, c.seed));
        c.dx = Math.min(c.dx + v * dt, 1.5 + over * 1.6);
        c.dz = clamp(c.dz + (Math.random() - 0.5) * 0.4 * dt * over, -0.2, 0.2);
        // 车道里排队的车边滑边打横
        const drift = c.strip === 'lane' ? 1.25 * smoothstep(0, 5, c.dx) : 0.08 * Math.sin(t * 2 + c.seed) * smoothstep(0, 2, c.dx);
        c.yaw = c.heading + drift;
        if (L > c.tipLevel) {
          c.state = 'tipping';
          c.t = 0;
        } else if (L < c.slideLevel - hyst) c.state = 'returning';
      } else if (c.state === 'tipping') {
        c.t += dt;
        const k = Math.min(1, c.t / 1.3);
        c.tip = HALF_PI * k * k; // 越翻越快
        if (k >= 1) {
          c.state = 'onSide';
          c.t = 0;
          fx.sfx('thud', 1);
        }
      } else if (c.state === 'onSide') {
        const over = L - c.tipLevel;
        if (over > 0) c.dx = Math.min(c.dx + Math.min(over, 3) * 0.35 * dt, 4 + Math.max(L - c.slideLevel, 0) * 1.6);
        if (L > c.tossLevel) {
          c.state = 'tossed';
          c.lift = 0;
          c.vy = 2.5 + Math.random() * 2;
          c.spin = 2.4;
        } else if (L < c.tipLevel - hyst) {
          c.state = 'righting';
          c.t = 0;
          c.fromTip = c.tip;
        }
      } else if (c.state === 'righting') {
        c.t += dt;
        const k = smoothstep(0, 1, c.t / 1.1);
        c.tip = c.fromTip * (1 - k);
        if (k >= 1) {
          c.tip = 0;
          c.state = 'sliding';
        }
      } else if (c.state === 'tossed') {
        // 抛起翻滚：离地高度是抛物线，一圈圈地滚，继续往下游挪，有上限
        c.vy -= 11 * dt;
        c.lift += c.vy * dt;
        if (c.lift <= 0) {
          c.lift = 0;
          const power = clamp((L - c.tossLevel + 0.3) / 0.8, 0.25, 1);
          c.vy = (2 + Math.random() * 3.5) * power;
          c.spin = (2.2 + Math.random() * 1.6) * (Math.random() < 0.15 ? -1 : 1);
          if (Math.random() < 0.4) fx.sfx('thud', 0.6);
        }
        c.tip += c.spin * dt;
        c.dx = Math.min(c.dx + 1.4 * dt, 7.5 + Math.max(L - c.slideLevel, 0) * 1.6);
        c.yaw += (Math.random() - 0.5) * 0.8 * dt;
        if (L < c.tossLevel - hyst) {
          // 风小了：停在最近的那个"四平八稳"的姿态上（侧躺 / 四轮朝天），再翻回来
          c.lift = 0;
          const m = ((Math.round(c.tip / HALF_PI) % 4) + 4) % 4;
          c.tip = m === 3 ? -HALF_PI : m * HALF_PI;
          c.fromTip = c.tip;
          c.t = 0;
          c.state = m % 2 === 1 ? 'onSide' : 'righting';
        }
      } else if (c.state === 'returning') {
        if (c.dx > 0) c.dx = Math.max(0, c.dx - 2.5 * dt);
        c.dz *= Math.max(0, 1 - 2 * dt);
        c.yaw += (c.heading - c.yaw) * Math.min(1, 1.5 * dt);
        if (c.dx <= 0 && Math.abs(c.yaw - c.heading) < 0.01) {
          c.state = 'parked';
          c.dx = 0;
          c.yaw = c.heading;
        } else if (L > c.slideLevel) c.state = 'sliding';
      }

      // 同一条带里的限位：不能挤进前车，挤到了就推着前车走
      if (c.next) {
        const limit = c.next.home.x - c.home.x + c.next.dx - halfX(c) - halfX(c.next) - 0.2;
        if (c.dx > limit) {
          const excess = c.dx - limit;
          c.dx = Math.max(0, limit);
          if (c.state !== 'parked' && c.state !== 'returning') {
            if (c.next.state === 'parked') c.next.state = 'sliding';
            c.next.dx = Math.min(c.next.dx + excess * 0.6, 10);
          }
        }
      }

      // 位姿：整车绕"车身纵轴、离地半个轮距"的线翻转（0 = 四轮着地，90° = 侧躺，180° = 四轮朝天）。
      // 车道里的车打横以后这条线的下风侧才有力臂，所以侧翻都发生在打横之后
      const cz = Math.cos(c.yaw);
      const sx = Math.sin(c.yaw);
      const side = sx >= 0 ? 1 : -1;
      const hc = c.spec.track / 2;
      _p.set(c.home.x + c.dx, c.home.y + hc + c.lift, c.home.z + c.dz);
      _q.setFromAxisAngle(_axis.set(cz, 0, -sx), side * c.tip);
      _v.set(0, -hc, 0).applyQuaternion(_q);
      c.root.position.set(_p.x + _v.x, _p.y + _v.y, _p.z + _v.z);
      c.root.quaternion.copy(_q).multiply(_qy.setFromAxisAngle(UP, c.yaw));

      // 车身在悬挂上摇晃：侧面受风的车绕纵轴侧倾，顺风头的车点头，再加一点上下颠。
      // 幅度是按默认机位上看得见来定的（10 级约 3°、12 级约 6°），比真车大，属于示意
      const upright = c.state === 'parked' || c.state === 'sliding' || c.state === 'returning' ? 1 : 0.3;
      const k = smoothstep(st.carRock, st.carRock + 3, L) * upright;
      const pressure = Math.pow(speed / 20, 2) * (0.6 + 0.4 * Math.abs(gust));
      const roll = k * pressure * (0.06 * (0.6 + 0.4 * wobble(t * 6.5, c.seed)) + 0.04 * wobble(t * 13, c.seed + 5));
      const rollA = Math.min(0.12, Math.abs(roll)) * Math.sign(roll) * Math.abs(sx);
      c.body.rotation.x = side * rollA;
      // 侧倾的转轴抬到轮心的高度：车顶和门槛朝相反方向摆，看起来是坐在悬挂上，而不是整车贴着地面歪
      c.body.position.z = -0.45 * Math.sin(rollA);
      c.body.rotation.z = -Math.min(0.12, k * pressure * 0.024 * Math.abs(wobble(t * 7.5, c.seed + 9))) * (1 - Math.abs(sx));
      c.body.position.y = k * pressure * 0.02 * wobble(t * 11, c.seed + 3);

      // 车轮跟着滑行距离转
      c.spinWheel -= (c.dx - c.prevDx) / c.spec.wheelR;
      c.prevDx = c.dx;
      c.root.updateMatrix();
      for (let k = 0; k < 4; k++) {
        _m2.compose(_p.set(c.spec.wheelPos[k][0], c.spec.wheelR, c.spec.wheelPos[k][1]), _q2.setFromAxisAngle(Z_AXIS, c.spinWheel), _s.set(c.spec.wheelR, c.spec.wheelR, 1));
        wheelMesh.setMatrixAt(c.wheelBase + k, _m.multiplyMatrices(c.root.matrix, _m2));
      }

      // 车窗玻璃
      if (c.glassOn) {
        if (L > c.glassLevel) {
          c.glassOn = false;
          c.glass.visible = false;
          shake.copy(c.root.position);
          shake.y += 1.2;
          ctx.particles.burstShards(shake, 8, Z_AXIS);
          ctx.particles.burstShards(shake, 8, _v.set(0, 0.3, -1).normalize());
          fx.sfx('glass', 0.6);
        }
      } else if (L < c.glassLevel - hyst) {
        c.glassOn = true;
        c.glass.visible = true;
      }
    }
    wheelMesh.instanceMatrix.needsUpdate = true;

    // 两轮车
    const wheelSpin = smoothstep(st.bikeSpin, st.bikeSpin + 3, L) * (1.5 + speed * 0.25);
    for (const b of bikes) {
      const pose = b.tp.update(dt, wind, t, fx);
      b.group.position.copy(pose.pos);
      b.group.quaternion.copy(pose.quat);
      b.front.rotation.z -= wheelSpin * dt;
      b.rear.rotation.z -= wheelSpin * 0.6 * dt;
    }
    for (const e of ebikes) {
      const pose = e.tp.update(dt, wind, t, fx);
      e.group.position.copy(pose.pos);
      e.group.quaternion.copy(pose.quat);
    }
  }

  function stats() {
    let moved = 0;
    let down = 0;
    let tossed = 0;
    let maxD = 0;
    for (const c of cars) {
      maxD = Math.max(maxD, c.dx);
      if (c.dx > 0.05) moved += 1;
      if (c.state === 'onSide' || c.state === 'tossed' || c.tip > 1.2) down += 1;
      if (c.state === 'tossed') tossed += 1;
    }
    const count = (list, pred) => list.filter(pred).length;
    return {
      cars: cars.length,
      carsMoved: moved,
      carsDown: down,
      carsTossed: tossed,
      carsGlassGone: cars.filter((c) => !c.glassOn).length,
      maxCarDisp: +maxD.toFixed(2),
      carStates: cars.map((c) => c.state),
      bikes: bikes.length,
      bikesDown: count(bikes, (b) => b.tp.st.state !== 'up' && b.tp.st.state !== 'rising'),
      bikesFlying: count(bikes, (b) => b.tp.st.state === 'fly'),
      ebikes: ebikes.length,
      ebikesDown: count(ebikes, (e) => e.tp.st.state !== 'up' && e.tp.st.state !== 'rising'),
      ebikesFlying: count(ebikes, (e) => e.tp.st.state === 'fly'),
    };
  }

  return { update, stats, cars, bikes, ebikes };
}
