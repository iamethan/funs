// 玩家：移动、冲刺、跳跃、体力、生命/护甲、受伤、镜头后坐力与震动。
import * as THREE from 'three';
import { PLAYER } from './config.js';
import { clamp, damp, DEG, Spring } from './utils.js';

export class Player {
  constructor(game) {
    this.game = game;
    this.yawObj = new THREE.Object3D();
    this.pitchObj = new THREE.Object3D();
    this.yawObj.add(this.pitchObj);
    this.pitchObj.add(game.camera);
    game.scene.add(this.yawObj);
    this._out = { x: 0, z: 0 };
    this._fwd = new THREE.Vector3();
    this.reset();
  }

  reset() {
    this.x = 0;
    this.z = 0;
    this.y = 0;
    this.vy = 0;
    this.onGround = true;
    this.yaw = 0;
    this.pitch = 0;
    this.maxHealth = PLAYER.maxHealth;
    this.health = this.maxHealth;
    this.armor = 0;
    this.stamina = PLAYER.stamina;
    this.sprinting = false;
    this.alive = true;
    this.lastHurt = -99;
    this.invuln = 0;
    this.hurtT = 0;
    this.deadT = 0;
    this.heartT = 0;
    this.kx = 0;
    this.kz = 0;
    this.recoilP = new Spring(0, 140, 16);
    this.recoilY = new Spring(0, 140, 16);
    this.bobT = 0;
    this.bobAmp = 0;
    this.stepAcc = 0;
    this.landKick = 0;
    this.lookDx = 0;
    this.lookDy = 0;
    this.pitchObj.position.set(0, PLAYER.eye, 0);
    this.pitchObj.rotation.set(0, 0, 0);
    this.yawObj.position.set(0, 0, 0);
    this.yawObj.rotation.set(0, 0, 0);
    this.game.camera.rotation.set(0, 0, 0);
    this.game.camera.position.set(0, 0, 0);
  }

  look(dx, dy) {
    const ads = this.game.weapons && this.game.weapons.adsAmount > 0.5 ? 0.6 : 1;
    const k = 0.0022 * this.game.settings.sensitivity * ads;
    this.yaw -= dx * k;
    this.pitch = clamp(this.pitch - dy * k, -1.52, 1.52);
  }

  forward(out) {
    const p = this.pitch + this.recoilP.x, y = this.yaw + this.recoilY.x;
    return out.set(-Math.sin(y) * Math.cos(p), Math.sin(p), -Math.cos(y) * Math.cos(p));
  }

  // 视线方向（XZ 平面）
  get eyeY() {
    return PLAYER.eye + this.y;
  }

  applyRecoil(pitchDeg, yawDeg) {
    this.recoilP.v += pitchDeg * DEG * 14;
    this.recoilY.v += (Math.random() - 0.5) * 2 * yawDeg * DEG * 14;
  }

  knockback(dx, dz, force) {
    this.kx += dx * force;
    this.kz += dz * force;
  }

  update(dt) {
    const g = this.game, inp = g.input;
    if (!this.alive) {
      this.deadT += dt;
      this.pitchObj.position.y = damp(this.pitchObj.position.y, 0.4, 4, dt);
      this.pitchObj.rotation.z = damp(this.pitchObj.rotation.z, 0.55, 4, dt);
      this.yawObj.position.set(this.x, 0, this.z);
      this.yawObj.rotation.y = this.yaw;
      return;
    }
    const look = inp.consumeLook();
    this.lookDx = look.dx;
    this.lookDy = look.dy;
    if (look.dx || look.dy) this.look(look.dx, look.dy);
    this.recoilP.update(dt);
    this.recoilY.update(dt);

    let fx = 0, fz = 0;
    if (inp.down('KeyW') || inp.down('ArrowUp')) fz += 1;
    if (inp.down('KeyS') || inp.down('ArrowDown')) fz -= 1;
    if (inp.down('KeyD') || inp.down('ArrowRight')) fx += 1;
    if (inp.down('KeyA') || inp.down('ArrowLeft')) fx -= 1;
    const moving = fx !== 0 || fz !== 0;
    if (moving) {
      const l = Math.hypot(fx, fz);
      fx /= l;
      fz /= l;
    }
    const w = g.weapons;
    const wantSprint = (inp.down('ShiftLeft') || inp.down('ShiftRight')) && fz > 0 && !w.isAds;
    this.sprinting = wantSprint && this.stamina > 0;
    if (this.sprinting) {
      const drain = PLAYER.sprintDrain * (g.waves.hasPerk('swift') ? 0.7 : 1);
      this.stamina = Math.max(0, this.stamina - drain * dt);
      if (this.stamina <= 0) this.sprinting = false;
    } else {
      this.stamina = Math.min(PLAYER.stamina, this.stamina + PLAYER.staminaRegen * dt);
    }
    let speed = this.sprinting ? PLAYER.sprint : PLAYER.speed;
    speed *= w.moveScale;

    const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
    const vx = (fx * cy - fz * sy) * speed;
    const vz = (-fx * sy - fz * cy) * speed;
    if (g.waves.speedBuffT > 0) this.stamina = PLAYER.stamina;
    g.world.moveCircle(this.x, this.z, vx + this.kx, vz + this.kz, PLAYER.radius, dt, this._out);
    this.x = this._out.x;
    this.z = this._out.z;
    this.kx = damp(this.kx, 0, 6, dt);
    this.kz = damp(this.kz, 0, 6, dt);

    if (this.onGround && inp.hit('Space') && this.stamina > 8) {
      this.vy = PLAYER.jump;
      this.onGround = false;
      this.stamina -= 8;
      g.audio.play('jump');
    }
    if (!this.onGround) {
      this.vy -= PLAYER.gravity * dt;
      this.y += this.vy * dt;
      if (this.y <= 0) {
        this.y = 0;
        this.onGround = true;
        this.landKick = Math.min(0.14, -this.vy * 0.016);
        g.audio.play('land');
      }
    }
    const hspeed = Math.hypot(vx, vz);
    if (this.onGround && hspeed > 0.1) {
      const rate = this.sprinting ? 13 : 9;
      this.bobT += dt * rate;
      this.bobAmp = damp(this.bobAmp, this.sprinting ? 1.6 : 1, 8, dt);
      this.stepAcc += dt * rate;
      if (this.stepAcc > Math.PI) {
        this.stepAcc -= Math.PI;
        g.audio.play('footstep', { vol: this.sprinting ? 1.4 : 1 });
      }
    } else {
      this.bobAmp = damp(this.bobAmp, 0, 8, dt);
    }
    this.landKick = damp(this.landKick, 0, 10, dt);
    const bobY = Math.sin(this.bobT * 2) * 0.022 * this.bobAmp;
    const bobX = Math.cos(this.bobT) * 0.018 * this.bobAmp;
    this.pitchObj.position.set(bobX, PLAYER.eye + this.y + bobY - this.landKick, 0);

    if (g.time - this.lastHurt > PLAYER.regenDelay && this.health > 0 && this.health < PLAYER.regenCap) {
      this.health = Math.min(PLAYER.regenCap, this.health + PLAYER.regenRate * dt);
    }
    if (this.invuln > 0) this.invuln -= dt;
    this.hurtT = Math.max(0, this.hurtT - dt);
    if (this.health < 30) {
      this.heartT -= dt;
      if (this.heartT <= 0) {
        this.heartT = 0.8 + this.health * 0.03;
        g.audio.play('heartbeat');
      }
    }

    this.yawObj.position.set(this.x, 0, this.z);
    this.yawObj.rotation.y = this.yaw + this.recoilY.x;
    this.pitchObj.rotation.x = this.pitch + this.recoilP.x;
    const s = g.fx.shake, cam = g.camera;
    cam.rotation.set(s.pitch, s.yaw, s.roll);
    cam.position.set(s.x, s.y, 0);
    g.audio.setListener(this.x, this.z, this.yaw);
  }

  // type: hit | heavy（重击带更大击退）
  hurt(dmg, srcX, srcZ, type = 'hit') {
    const g = this.game;
    if (!this.alive || this.invuln > 0 || g.godMode) return false;
    if (this.armor > 0) {
      const absorbed = Math.min(this.armor, dmg * 0.6);
      this.armor -= absorbed;
      dmg -= absorbed;
    }
    this.health -= dmg;
    this.lastHurt = g.time;
    this.hurtT = 1;
    g.fx.addTrauma(clamp(0.25 + dmg / 80, 0.3, 0.8));
    g.audio.play('hurt');
    g.hud.damageFrom(srcX, srcZ);
    if (srcX !== undefined && srcX !== null) {
      const dx = this.x - srcX, dz = this.z - srcZ, d = Math.hypot(dx, dz) || 1;
      const kb = type === 'heavy' ? 8 : 3.5;
      this.knockback(dx / d, dz / d, kb);
    }
    if (this.health <= 0) {
      const waves = g.waves;
      if (waves.hasPerk('secondWind') && waves.secondWindReady) {
        waves.secondWindReady = false;
        this.health = 30;
        this.invuln = 3;
        g.hud.announce('不屈！', 'buff', 1.6);
        g.audio.play('buff');
        g.fx.flash(this.x, 1.5, this.z, 0xffeeaa, 300, 0.5);
        return true;
      }
      this.health = 0;
      this.alive = false;
      this.deadT = 0;
      g.onPlayerDeath();
    }
    return true;
  }

  heal(amount) {
    const before = this.health;
    this.health = Math.min(this.maxHealth, this.health + amount);
    const got = Math.round(this.health - before);
    if (got > 0) this.game.fx.damageNumber(this.x, this.y + 2.1, this.z, `+${got}`, 'heal');
    return got;
  }

  addArmor(a) {
    this.armor = Math.min(PLAYER.maxArmor, this.armor + a);
  }

  acidDamage(dmg) {
    const g = this.game;
    if (!this.alive || this.invuln > 0 || g.godMode) return;
    this.health -= dmg;
    this.lastHurt = g.time;
    this.hurtT = Math.max(this.hurtT, 0.3);
    if (this.health <= 0) {
      this.health = 0;
      this.alive = false;
      this.deadT = 0;
      g.onPlayerDeath();
    }
  }
}
