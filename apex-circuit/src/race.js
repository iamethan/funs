// 比赛：发车格、发车灯倒数、圈数 / 检查点 / 排名、车车碰撞、尾流、计时与结算数据。
import { CAR, TRACKS, DIFFICULTY, DRIVERS, PLAYER_COLOR, PLAYER_NAME, CAR_MODELS, TOY } from './config.js';
import { Car } from './carPhysics.js';
import { Driver } from './ai.js';
import { createCarModel, updateCarModel } from './carModel.js';
import { createToyModel } from './toyModel.js';
import { createOffroadModel } from './offroadModel.js';
import { mulberry32 } from './utils.js';

const N_CARS = 6;

function createModelFor(kind, color, num) {
  if (kind === 'toy') return createToyModel();
  if (kind === 'suv' || kind === 'buggy' || kind === 'dakar') return createOffroadModel(kind, color, num);
  return createCarModel(color);
}

export class Race {
  constructor(game) {
    this.game = game;
    this.track = game.track;
    this.cars = [];
    this.drivers = [];
    this.phase = 'idle';       // idle | grid | racing | finished
    this.racing = false;
    this.time = 0;
    this.countT = 0;
    this.lights = 0;
    this.holdT = 1;
    this.rubber = 0;
    this.diff = DIFFICULTY.normal;
    this.diffKey = 'normal';
    this.events = [];
    this.playerProgress = 0;
    this.wrongWay = false;
    this.wwT = 0;
    this.finishOrder = [];
    this.order = [];
    this.lastPlayerPos = 0;
    this.gantryLights = null;
  }

  // 玩家当前选的车型
  playerKind() {
    const k = this.game.settings.car;
    return CAR_MODELS[k] ? k : 'sport';
  }

  // 主菜单切换车型：换掉玩家车的模型与尺寸参数
  setPlayerModel(kind) {
    const p = this.player;
    if (!p || !CAR_MODELS[kind] || (p.modelKind === kind && p.model)) return;
    this.swapModel(p, kind, PLAYER_COLOR);
  }

  // 给一辆车换模型：旧的移出场景（只释放它独有的车漆 / 尾灯材质），新的接上并同步到车的位置
  swapModel(car, kind, color) {
    if (car.model) {
      this.game.scene.remove(car.model.root);
      if (car.model.cockpit && car.model.cockpit.dispose) car.model.cockpit.dispose();
      if (car.model.paint && car.model.paint.dispose) car.model.paint.dispose();
      if (car.model.tailMat && car.model.tailMat.dispose) car.model.tailMat.dispose();
    }
    car.spec = CAR_MODELS[kind];
    car.modelKind = kind;
    car.color = kind === 'toy' ? TOY.color : color;
    car.model = createModelFor(kind, car.color, car.isPlayer ? 7 : 201 + car.slot);
    this.game.scene.add(car.model.root);
    updateCarModel(car.model, car, 0, 0);
  }

  // 切换赛事：所有车和 AI 驾驶员改指向新赛道，AI 按新赛道的车型轮换重新建模型
  setTrack(track) {
    this.track = track;
    for (const car of this.cars) car.track = track;
    for (const d of this.drivers) d.track = track;
    for (let k = 0; k < N_CARS - 1; k++) {
      const car = this.cars[k];
      const kind = track.def.aiModels[k] || 'sport';
      if (car.modelKind !== kind) this.swapModel(car, kind, DRIVERS[k].color);
    }
  }

  // 创建 6 辆车：0–4 是 AI（车型按赛事轮换），5 是玩家（发车格最后一位，车型由设置决定）
  build() {
    const track = this.track;
    for (let k = 0; k < N_CARS; k++) {
      const isPlayer = k === N_CARS - 1;
      const d = isPlayer ? { name: PLAYER_NAME, color: PLAYER_COLOR, skill: 0.975 } : DRIVERS[k];
      const kind = isPlayer ? this.playerKind() : (track.def.aiModels[k] || 'sport');
      const car = new Car(track, { isPlayer });
      car.name = d.name;
      car.color = kind === 'toy' ? TOY.color : d.color;
      car.slot = k;
      car.skill = d.skill;
      car.spec = CAR_MODELS[kind];
      car.modelKind = kind;
      car.model = createModelFor(kind, car.color, isPlayer ? 7 : 201 + k);
      this.game.scene.add(car.model.root);
      this.cars.push(car);
      this.drivers.push(new Driver(car, track, {
        pace: 1,
        lineOffset: (k % 2 === 0 ? -1 : 1) * (1.2 + 0.6 * (((k * 7) % 3) / 2)),
        lookBias: 0.95 + 0.1 * (((k * 3) % 3) / 2),
      }));
    }
    this.player = this.cars[N_CARS - 1];
  }

  setup(diffKey) {
    if (!this.cars.length) this.build();
    const track = this.track;
    this.diffKey = diffKey;
    this.diff = DIFFICULTY[diffKey] || DIFFICULTY.normal;
    this.rubber = this.diff.rubber;
    const rnd = mulberry32((Date.now() >>> 0) || 1);
    this.holdT = 0.7 + rnd() * 0.8;
    for (let k = 0; k < N_CARS; k++) {
      const car = this.cars[k];
      car.place(track.gridSlot(k), 0);
      car.lap = 0; car.cp1 = true; car.cp2 = true; car.sPrev = car.s;
      car.progress = car.s;
      car.lapTimes = []; car.lapStart = 0; car.bestLap = Infinity;
      car.finished = false; car.finishTime = 0; car.finishPos = 0; car.pos = k + 1;
      car.nitro = CAR.nitro.start; car.gear = 1; car.rpm = CAR.rpmIdle;
      car.boosting = false; car.slipstream = false; car.bump = 0;
      const drv = this.drivers[k];
      drv.pace = this.diff.speed * car.skill;
      drv.stuckT = 0; drv.reverseT = 0; drv.strikes = 0;
      // 主菜单状态下不跑逻辑步进，模型要在这里先同步到发车格
      updateCarModel(car.model, car, 0, 0);
    }
    this.phase = 'grid'; this.racing = false; this.time = 0; this.countT = 0; this.lights = 0;
    this.finishOrder = [];
    this.playerProgress = this.player.progress;
    this.wrongWay = false; this.wwT = 0;
    this.lastPlayerPos = N_CARS;
    this.order = this.cars.slice();
    this.setLights(0);
  }

  setLights(n) {
    this.lights = n;
    if (!this.gantryLights) return;
    this.gantryLights.forEach((mat, i) => { mat.emissiveIntensity = i < n ? 7 : 0; });
  }

  step(dt) {
    this.events.length = 0;
    if (this.phase === 'idle') return;
    const g = this.game, player = this.player;

    if (this.phase === 'grid') {
      this.countT += dt;
      const lit = this.countT < 0.6 ? 0 : Math.min(5, Math.floor((this.countT - 0.6) / 0.7) + 1);
      if (lit !== this.lights) { this.setLights(lit); this.events.push({ type: 'light', n: lit }); }
      // 发车前只能轰油门
      for (const car of this.cars) {
        const th = car.isPlayer ? (g.autopilot ? 0.3 : Math.max(0, g.input.drive().throttle)) : 0.35 + 0.3 * Math.sin(this.countT * 9 + car.slot * 2);
        car.updateDrivetrain(dt, Math.max(0, th));
      }
      if (this.countT >= 3.4 + this.holdT) {
        this.phase = 'racing'; this.racing = true; this.time = 0;
        this.setLights(0);
        this.events.push({ type: 'go' });
        for (const car of this.cars) car.lapStart = 0;
      }
      return;
    }

    this.time += dt;
    for (const car of this.cars) {
      const input = (car.isPlayer && !car.finished && !g.autopilot) ? (g.testInput || g.input.drive()) : this.drivers[car.slot].control(dt, this);
      car.step(dt, input);
      car.bump = 0;
    }
    this.slipstreams();
    this.collisions();
    for (const car of this.cars) this.updateProgress(car, dt);
    this.rank();
    this.playerProgress = player.progress;
  }

  // 前车 4–24 m 内、横向接近 → 有尾流（充氮气、略减阻力）
  slipstreams() {
    const L = this.track.length;
    for (const car of this.cars) {
      car.slipstream = false;
      if (car.vF < 25) continue;
      for (const o of this.cars) {
        if (o === car) continue;
        let ds = o.s - car.s;
        if (ds > L / 2) ds -= L;
        if (ds < -L / 2) ds += L;
        if (ds > 4 && ds < 24 && Math.abs(o.lat - car.lat) < 2.6 && o.vF > 15) { car.slipstream = true; break; }
      }
    }
  }

  // 每辆车用沿车身的若干个圆表示（见 CAR_MODELS.circles），等质量冲量解算
  collisions() {
    const cars = this.cars;
    for (let a = 0; a < cars.length; a++) {
      for (let b = a + 1; b < cars.length; b++) {
        const A = cars[a], B = cars[b];
        const ddx = A.x - B.x, ddz = A.z - B.z;
        if (ddx * ddx + ddz * ddz > 49) continue;
        const afx = Math.sin(A.yaw), afz = Math.cos(A.yaw), bfx = Math.sin(B.yaw), bfz = Math.cos(B.yaw);
        for (const ca of A.spec.circles) {
          const ax0 = A.x + afx * ca.z, az0 = A.z + afz * ca.z;
          for (const cb of B.spec.circles) {
            const bx = B.x + bfx * cb.z, bz = B.z + bfz * cb.z;
            let dx = bx - ax0, dz = bz - az0;
            const rr = ca.r + cb.r;
            const d2 = dx * dx + dz * dz;
            if (d2 >= rr * rr || d2 < 1e-8) continue;
            const d = Math.sqrt(d2);
            dx /= d; dz /= d;
            const pen = rr - d;
            A.x -= dx * pen * 0.5; A.z -= dz * pen * 0.5;
            B.x += dx * pen * 0.5; B.z += dz * pen * 0.5;
            const vrel = (B.vx - A.vx) * dx + (B.vz - A.vz) * dz;
            if (vrel < 0) {
              const j = -(1.25 * vrel) / 2;
              A.vx -= dx * j; A.vz -= dz * j;
              B.vx += dx * j; B.vz += dz * j;
              const tx = -dz, tz = dx;
              const vt = (B.vx - A.vx) * tx + (B.vz - A.vz) * tz;
              A.vx += tx * vt * 0.1; A.vz += tz * vt * 0.1;
              B.vx -= tx * vt * 0.1; B.vz -= tz * vt * 0.1;
              const strength = -vrel;
              A.bump = Math.max(A.bump, strength);
              B.bump = Math.max(B.bump, strength);
              if (A.isPlayer || B.isPlayer) this.events.push({ type: 'bump', strength, other: A.isPlayer ? B : A });
            }
          }
        }
      }
    }
  }

  updateProgress(car, dt) {
    const L = this.track.length, s = car.s, prev = car.sPrev;
    if (prev > L * 0.8 && s < L * 0.2) {
      // 正向过线：两个检查点都过了才计圈
      if (!car.finished && car.cp1 && car.cp2) this.onLap(car);
      car.cp1 = car.cp2 = false;
    } else if (prev < L * 0.2 && s > L * 0.8) {
      // 倒车过线：撤回一圈，检查点重新标记
      car.lap--;
      car.cp1 = car.cp2 = true;
    }
    if (prev < L / 3 && s >= L / 3 && s - prev < L / 2) car.cp1 = true;
    if (prev < (2 * L) / 3 && s >= (2 * L) / 3 && s - prev < L / 2) car.cp2 = true;
    car.sPrev = s;
    car.progress = car.lap * L + s;
    if (car.isPlayer && this.racing && !car.finished) {
      const ds = s - prev;
      if (ds < -0.01 && ds > -L / 2 && car.vF > 3) this.wwT += dt;
      else this.wwT = 0;
      this.wrongWay = this.wwT > 1.2;
    }
  }

  onLap(car) {
    car.lap++;
    const t = this.time - car.lapStart;
    car.lapStart = this.time;
    // 第一次过线只是开始第 1 圈，不记圈速
    if (car.lap >= 2) {
      car.lapTimes.push(t);
      const isBest = t < car.bestLap;
      if (isBest) car.bestLap = t;
      if (car.isPlayer && car.lap <= this.track.laps) this.events.push({ type: 'lap', lap: car.lap, time: t, best: isBest });
    }
    if (car.lap > this.track.laps) {
      car.finished = true;
      car.finishTime = this.time;
      car.finishPos = this.finishOrder.length + 1;
      this.finishOrder.push(car);
      if (car.isPlayer) {
        this.phase = 'finished';
        this.events.push({ type: 'finish', pos: car.finishPos });
      }
    }
  }

  rank() {
    const order = this.cars.slice().sort((a, b) => {
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.progress - a.progress;
    });
    order.forEach((car, i) => { car.pos = i + 1; });
    this.order = order;
    const p = this.player;
    if (this.racing && !p.finished && this.lastPlayerPos !== p.pos) {
      this.events.push({ type: 'pos', pos: p.pos, up: p.pos < this.lastPlayerPos });
    }
    this.lastPlayerPos = p.pos;
  }

  // R 键：回到当前进度处的赛道中央
  resetPlayer() {
    const p = this.track.worldAt(this.player.s, 0, {});
    this.player.place(p, 0);
  }

  // 结算榜：名次、车手、完赛时间或与玩家的距离差、最快圈
  standings() {
    const winner = this.order.find((c) => c.finished) || null;
    const p = this.player;
    return this.order.map((car) => ({
      name: car.name,
      color: car.color,
      isPlayer: car.isPlayer,
      pos: car.pos,
      finished: car.finished,
      finishTime: car.finished ? car.finishTime : null,
      gap: car.finished && winner ? car.finishTime - winner.finishTime : null,
      behind: Math.max(0, Math.round(p.progress - car.progress)),
      bestLap: car.bestLap,
      laps: car.lapTimes.length,
    }));
  }
}
