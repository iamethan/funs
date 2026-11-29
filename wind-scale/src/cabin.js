// 小屋：墙体 + 两坡屋顶，屋脊沿 z，风从 -x 的迎风坡刮过。屋顶是逐块实例化的瓦片，每块有自己的起飏等级，
// 超过后被掀飞、翻滚、落地躺平，风停后归位；烟囱帽、窗户玻璃、栅栏木条同理。另有一台三杯风速计。
import * as THREE from 'three';
import { LAYOUT, STAGE } from './config.js';
import { rng, clamp, smoothstep, damp, makeFlyer, stepFlyer } from './util.js';

const ROWS = 9;
const COLS = 13;
const ROOF_LEN = 7.5;

export function createCabin(scene, ctx) {
  const rand = rng(77);
  const [cx, cz] = LAYOUT.cabin;
  const HW = 2.75; // 半宽（x）
  const HD = 3.5; // 半深（z）
  const H = 3.2; // 檐口高
  const RIDGE = 5.0;
  const EAVE_X = 3.05; // 屋檐外挑到的 x
  const EAVE_Y = 3.05;
  const SLOPE = Math.hypot(EAVE_X, RIDGE - EAVE_Y);
  const cosA = EAVE_X / SLOPE;
  const sinA = (RIDGE - EAVE_Y) / SLOPE;

  const g = new THREE.Group();
  g.position.set(cx, 0, cz);
  scene.add(g);

  const wallMat = new THREE.MeshStandardMaterial({ color: 0xe9dcc4, roughness: 0.9 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b5138, roughness: 0.9 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x4a3826, roughness: 0.9 });
  const brickMat = new THREE.MeshStandardMaterial({ color: 0x8f4e3c, roughness: 0.95 });
  const deckMat = new THREE.MeshStandardMaterial({ color: 0x5a4630, roughness: 0.95 });
  const capMat = new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.8 });

  // ---------- 墙体 + 山墙：五边形轮廓沿 z 拉伸 ----------
  const shape = new THREE.Shape();
  shape.moveTo(-HW, 0);
  shape.lineTo(HW, 0);
  shape.lineTo(HW, H);
  shape.lineTo(0, RIDGE);
  shape.lineTo(-HW, H);
  shape.closePath();
  const wallGeo = new THREE.ExtrudeGeometry(shape, { depth: HD * 2, bevelEnabled: false });
  wallGeo.translate(0, 0, -HD);
  const walls = new THREE.Mesh(wallGeo, wallMat);
  walls.castShadow = true;
  walls.receiveShadow = true;
  g.add(walls);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(HW * 2 + 0.2, 0.4, HD * 2 + 0.2), woodMat);
  plinth.position.y = 0.2;
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  g.add(plinth);

  // ---------- 屋面：两块望板 + 屋脊 ----------
  // 每坡的局部坐标系：x 沿坡面向上（U），y 为坡面法向（N），z 沿屋脊
  const slopeFrame = (s) => {
    const U = new THREE.Vector3(-s * cosA, sinA, 0);
    const N = new THREE.Vector3(s * sinA, cosA, 0);
    const Z = new THREE.Vector3().crossVectors(U, N);
    const eave = new THREE.Vector3(s * EAVE_X, EAVE_Y, 0);
    return { U, N, Z, eave };
  };
  const m = new THREE.Matrix4();
  const frameOf = [-1, 1].map(slopeFrame);
  for (const f of frameOf) {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(SLOPE, 0.1, ROOF_LEN), deckMat);
    const p = f.eave.clone().addScaledVector(f.U, SLOPE / 2).addScaledVector(f.N, -0.06);
    deck.matrix.makeBasis(f.U, f.N, f.Z).setPosition(p);
    deck.matrixAutoUpdate = false;
    deck.receiveShadow = true;
    g.add(deck);
  }
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, ROOF_LEN + 0.1), darkWoodMat);
  ridge.position.set(0, RIDGE + 0.03, 0);
  ridge.castShadow = true;
  g.add(ridge);

  // ---------- 瓦片：实例化，世界坐标 ----------
  const TILE_N = ROWS * COLS * 2;
  const tileGeo = new THREE.BoxGeometry((SLOPE / ROWS) * 0.96, 0.05, (7.4 / COLS) * 0.96);
  const tileMesh = new THREE.InstancedMesh(tileGeo, new THREE.MeshStandardMaterial({ roughness: 0.85 }), TILE_N);
  tileMesh.castShadow = true;
  tileMesh.receiveShadow = true;
  tileMesh.frustumCulled = false;
  scene.add(tileMesh);
  const tiles = [];
  const tint = new THREE.Color();
  const cabinPos = new THREE.Vector3(cx, 0, cz);
  const maxStr = 1.5 + 1.2 + 2.2;
  let ti = 0;
  for (const s of [-1, 1]) {
    const f = frameOf[s === -1 ? 0 : 1];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const p = f.eave
          .clone()
          .addScaledVector(f.U, ((r + 0.5) * SLOPE) / ROWS)
          .addScaledVector(f.N, 0.05);
        p.z = -3.7 + ((c + 0.5) * 7.4) / COLS;
        p.add(cabinPos);
        const home = new THREE.Matrix4().makeBasis(f.U, f.N, f.Z).setPosition(p);
        // 牢固程度：迎风坡的檐口行最松（9 级就开始掉），中间行、屋脊行、背风坡依次更牢
        const str = rand() * 2.2 + (s > 0 ? 1.2 : 0) + (r === 0 ? 0 : r === ROWS - 1 ? 0.9 : 1.5);
        tiles.push({ home, level: STAGE.tileMin + (str / maxStr) * (STAGE.tileMax - STAGE.tileMin), flyer: null });
        tileMesh.setMatrixAt(ti, home);
        tint.setHex(0xb5533c).offsetHSL((rand() - 0.5) * 0.02, 0, (rand() - 0.5) * 0.1);
        tileMesh.setColorAt(ti, tint);
        ti += 1;
      }
    }
  }
  tileMesh.instanceColor.needsUpdate = true;
  let tilesGone = 0;

  // ---------- 烟囱 ----------
  const chimneyX = -0.9;
  const chimneyZ = -1.3;
  const roofY = EAVE_Y + (EAVE_X - Math.abs(chimneyX)) * (sinA / cosA);
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.9, 0.8), brickMat);
  chimney.position.set(chimneyX, roofY + 0.45, chimneyZ);
  chimney.castShadow = true;
  g.add(chimney);
  const cap = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 1.0), capMat);
  cap.position.set(cx + chimneyX, roofY + 1.46, cz + chimneyZ);
  cap.castShadow = true;
  scene.add(cap);
  const capHome = cap.position.clone();
  let capFlyer = null;
  const smokeOrigin = new THREE.Vector3(cx + chimneyX, roofY + 1.6, cz + chimneyZ);

  // ---------- 窗户 ----------
  const windows = [];
  const makeWindow = (pos, rotY, level, outDir) => {
    const grp = new THREE.Group();
    grp.position.copy(pos);
    grp.rotation.y = rotY;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.4, 0.1), darkWoodMat);
    grp.add(frame);
    const inside = new THREE.Mesh(
      new THREE.PlaneGeometry(1.1, 1.2),
      new THREE.MeshStandardMaterial({ color: 0x1b1d22, roughness: 1 }),
    );
    inside.position.z = 0.01;
    grp.add(inside);
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0x9fd3ea,
      roughness: 0.12,
      metalness: 0.2,
      transparent: true,
      opacity: 0.6,
      emissive: 0xffc266,
      emissiveIntensity: 0,
    });
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.2), glassMat);
    glass.position.z = 0.06;
    grp.add(glass);
    const mullionV = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.2, 0.03), darkWoodMat);
    mullionV.position.z = 0.07;
    const mullionH = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.03), darkWoodMat);
    mullionH.position.z = 0.07;
    grp.add(mullionV, mullionH);
    g.add(grp);
    windows.push({ grp, glass, glassMat, level, broken: false, outDir });
  };
  makeWindow(new THREE.Vector3(-HW, 1.9, 0.6), -Math.PI / 2, STAGE.windowWindward, new THREE.Vector3(-1, 0.3, 0));
  makeWindow(new THREE.Vector3(1.3, 1.9, HD), 0, STAGE.windowAll, new THREE.Vector3(0, 0.3, 1));
  makeWindow(new THREE.Vector3(HW, 1.9, -0.6), Math.PI / 2, STAGE.windowAll, new THREE.Vector3(1, 0.3, 0));
  makeWindow(new THREE.Vector3(-1.0, 1.9, -HD), Math.PI, STAGE.windowAll, new THREE.Vector3(0, 0.3, -1));

  // ---------- 门 ----------
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.1, 0.1), woodMat);
  door.position.set(-0.9, 1.45, HD + 0.03);
  g.add(door);
  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.05, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xd4af37, roughness: 0.3, metalness: 0.8 }),
  );
  knob.position.set(-0.55, 1.45, HD + 0.1);
  g.add(knob);
  const step = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.2, 0.5), wallMat);
  step.position.set(-0.9, 0.1, HD + 0.3);
  step.receiveShadow = true;
  g.add(step);

  // ---------- 栅栏 ----------
  const F = LAYOUT.fence;
  const PICKETS = 20;
  const spacing = (F.x1 - F.x0) / (PICKETS - 1);
  const picketMesh = new THREE.InstancedMesh(
    new THREE.BoxGeometry(0.1, 1.1, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.9 }),
    PICKETS,
  );
  picketMesh.castShadow = true;
  picketMesh.frustumCulled = false;
  scene.add(picketMesh);
  const pickets = [];
  const picketQ = new THREE.Quaternion();
  for (let i = 0; i < PICKETS; i++) {
    const p = new THREE.Vector3(F.x0 + i * spacing, 0.55, F.z);
    pickets.push({ home: new THREE.Matrix4().compose(p, picketQ.clone(), new THREE.Vector3(1, 1, 1)), pos: p, flyer: null });
    picketMesh.setMatrixAt(i, pickets[i].home);
  }
  const railLen = F.x1 - F.x0 + 0.2;
  for (const y of [0.42, 0.9]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(railLen, 0.08, 0.04), picketMesh.material);
    rail.position.set((F.x0 + F.x1) / 2, y, F.z - 0.04);
    rail.castShadow = true;
    scene.add(rail);
  }
  for (const x of [F.x0, F.x1]) {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.3, 0.14), picketMesh.material);
    post.position.set(x, 0.65, F.z);
    post.castShadow = true;
    scene.add(post);
  }
  let picketsGone = 0;
  let picketTimer = 0;

  // ---------- 风速计 ----------
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xcfd4da, roughness: 0.35, metalness: 0.7 });
  const cupMat = new THREE.MeshStandardMaterial({ color: 0xf2f2f2, roughness: 0.4, metalness: 0.15, side: THREE.DoubleSide });
  const anemo = new THREE.Group();
  anemo.position.set(LAYOUT.anemometer[0], 0, LAYOUT.anemometer[1]);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 3.6, 8), metalMat);
  mast.position.y = 1.8;
  mast.castShadow = true;
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), metalMat);
  hub.position.y = 3.6;
  const rotor = new THREE.Group();
  rotor.position.y = 3.6;
  const armGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.4, 6);
  const cupGeo = new THREE.SphereGeometry(0.16, 12, 6, 0, Math.PI);
  for (let k = 0; k < 3; k++) {
    const arm = new THREE.Group();
    arm.rotation.y = (k * Math.PI * 2) / 3;
    const rod = new THREE.Mesh(armGeo, metalMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.x = 0.2;
    rod.castShadow = true;
    const cup = new THREE.Mesh(cupGeo, cupMat);
    cup.position.x = 0.42;
    cup.rotation.y = Math.PI / 2;
    cup.castShadow = true;
    arm.add(rod, cup);
    rotor.add(arm);
  }
  const blur = new THREE.Mesh(
    new THREE.CircleGeometry(0.58, 24),
    new THREE.MeshBasicMaterial({ color: 0xf0f0f0, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }),
  );
  blur.rotation.x = -Math.PI / 2;
  blur.position.y = 3.6;
  anemo.add(mast, hub, rotor, blur);
  scene.add(anemo);
  let omega = 0;

  // ---------- 更新 ----------
  const tmpM = new THREE.Matrix4();
  const tmpQ = new THREE.Quaternion();
  const tmpP = new THREE.Vector3();
  const unit = new THREE.Vector3(1, 1, 1);
  const rattleQ = new THREE.Quaternion();
  const zAxis = new THREE.Vector3(0, 0, 1);

  function launch(home, speed, up) {
    tmpP.setFromMatrixPosition(home);
    tmpQ.setFromRotationMatrix(home);
    return makeFlyer(
      tmpP,
      tmpQ,
      new THREE.Vector3(speed * 0.75, up + Math.random() * 4, (Math.random() - 0.5) * 4),
      new THREE.Vector3((Math.random() - 0.5) * 20, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 20),
    );
  }

  function update(dt, wind, t, env) {
    const L = wind.state.shown;
    const speed = wind.state.speed;

    // 瓦片
    const tileOpt = { factor: 0.8, drag: 1.5, ground: 0.035 };
    for (let i = 0; i < TILE_N; i++) {
      const rec = tiles[i];
      if (!rec.flyer) {
        if (L > rec.level) {
          rec.flyer = launch(rec.home, speed, 3);
          tilesGone += 1;
        } else {
          tileMesh.setMatrixAt(i, rec.home);
          continue;
        }
      } else {
        stepFlyer(rec.flyer, dt, wind, tileOpt);
        // 飞出场景就停在外面藏着
        if (rec.flyer.pos.x > 34 || Math.abs(rec.flyer.pos.z) > 30) {
          rec.flyer.pos.set(0, -100, 0);
          rec.flyer.resting = true;
        }
        if (L < rec.level - STAGE.tileHyst) {
          rec.flyer = null;
          tilesGone -= 1;
          tileMesh.setMatrixAt(i, rec.home);
          continue;
        }
      }
      tmpM.compose(rec.flyer.pos, rec.flyer.quat, unit);
      tileMesh.setMatrixAt(i, tmpM);
    }
    tileMesh.instanceMatrix.needsUpdate = true;

    // 烟囱帽
    if (!capFlyer) {
      if (L > STAGE.chimneyCap) capFlyer = launch(new THREE.Matrix4().compose(capHome, tmpQ.identity(), unit), speed, 5);
    } else {
      stepFlyer(capFlyer, dt, wind, { factor: 0.8, drag: 1.5, ground: 0.06 });
      if (L < STAGE.chimneyCap - 1.5) capFlyer = null;
    }
    if (capFlyer) {
      cap.position.copy(capFlyer.pos);
      cap.quaternion.copy(capFlyer.quat);
    } else {
      cap.position.copy(capHome);
      cap.quaternion.identity();
    }

    // 窗户
    for (const w of windows) {
      if (!w.broken) {
        if (L > w.level) {
          w.broken = true;
          w.glass.visible = false;
          w.grp.getWorldPosition(tmpP);
          ctx.particles.burstShards(tmpP, 18, w.outDir);
        }
      } else if (L < w.level - 1.5) {
        w.broken = false;
        w.glass.visible = true;
      }
      // 阴天屋里亮灯
      w.glassMat.emissiveIntensity = w.broken ? 0 : 2.2 * smoothstep(0.35, 0.8, env.overcast) * (1 - 0.5 * env.storm);
    }

    // 栅栏
    const rattle = smoothstep(STAGE.fenceRattle, STAGE.fenceRattle + 4, L);
    picketTimer -= dt;
    for (let i = 0; i < PICKETS; i++) {
      const pk = pickets[i];
      if (!pk.flyer) {
        if (L > STAGE.fenceFly && picketsGone < 6 && picketTimer <= 0 && Math.random() < 0.5) {
          pk.flyer = launch(pk.home, speed, 2.5);
          picketsGone += 1;
          picketTimer = 2.5;
          tmpM.compose(pk.flyer.pos, pk.flyer.quat, unit);
        } else {
          rattleQ.setFromAxisAngle(zAxis, rattle * 0.035 * Math.sin(t * 23 + i * 1.7));
          tmpM.compose(pk.pos, rattleQ, unit);
        }
      } else {
        stepFlyer(pk.flyer, dt, wind, { factor: 0.75, drag: 1.4, ground: 0.02 });
        if (L < STAGE.fenceFly - 1.5) {
          pk.flyer = null;
          picketsGone -= 1;
          rattleQ.setFromAxisAngle(zAxis, rattle * 0.035 * Math.sin(t * 23 + i * 1.7));
          tmpM.compose(pk.pos, rattleQ, unit);
        } else {
          tmpM.compose(pk.flyer.pos, pk.flyer.quat, unit);
        }
      }
      picketMesh.setMatrixAt(i, tmpM);
    }
    picketMesh.instanceMatrix.needsUpdate = true;

    // 风速计：转速趋近风速，带起动 / 停转的滞后
    omega = damp(omega, Math.min(speed * 1.3, 80), 1.2, dt);
    rotor.rotation.y += omega * dt;
    blur.material.opacity = clamp((omega - 28) / 40, 0, 0.35);
  }

  return {
    update,
    smokeOrigin,
    stats: () => ({
      tilesGone,
      tilesTotal: TILE_N,
      chimneyCapGone: !!capFlyer,
      windowsBroken: windows.filter((w) => w.broken).length,
      windowsTotal: windows.length,
      picketsGone,
      anemOmega: +omega.toFixed(2),
    }),
  };
}
