// Complete desktop RTS input controller (works smoothly both live and during Tactical Pause!).
import { TILE_SIZE, MAP_W, MAP_H, BUILDINGS, UNITS } from './config.js';

export class InputController {
  constructor(canvas, minimapCanvas, renderer, getSim, audio, uiCallbacks) {
    this.canvas = canvas;
    this.mini = minimapCanvas;
    this.renderer = renderer;
    this.getSim = getSim;
    this.audio = audio;
    this.ui = uiCallbacks;

    this.keys = new Set();
    this.state = {
      placeMode: null,        // building id ready to place
      wallDragMode: false,    // instant drag-wall mode
      wallStart: null,
      wallPreviewTiles: [],
      repairMode: false,
      sellMode: false,
      attackMoveMode: false,
      superweaponTarget: null, // 'airstrike' | 'nuke'
      hoverTile: null,
      dragBox: null,
      selectedBuilding: null,
    };

    this.mouseScreen = { x: 0, y: 0 };
    this.isMiddlePanning = false;
    this.panAnchor = null;
    this.isMiniDragging = false;
    this.lastClickTime = 0;
    this.lastClickUnitType = null;
    this.lastGroupTap = { num: 0, time: 0 };

    this._bindEvents();
  }

  clearModes() {
    this.state.placeMode = null;
    this.state.wallDragMode = false;
    this.state.wallStart = null;
    this.state.wallPreviewTiles = [];
    this.state.repairMode = false;
    this.state.sellMode = false;
    this.state.attackMoveMode = false;
    this.state.superweaponTarget = null;
    this._updateCursor();
  }

  enterPlaceMode(typeId) {
    this.clearModes();
    if (typeId === 'brik') {
      this.state.wallDragMode = true;
    } else {
      this.state.placeMode = typeId;
    }
    this._updateCursor();
  }

  enterSuperweaponMode(swId) {
    this.clearModes();
    this.state.superweaponTarget = swId;
    this.audio.playEva('eva_select_target');
    this._updateCursor();
  }

  toggleRepairMode() {
    const next = !this.state.repairMode;
    this.clearModes();
    this.state.repairMode = next;
    this._updateCursor();
  }

  toggleSellMode() {
    const next = !this.state.sellMode;
    this.clearModes();
    this.state.sellMode = next;
    this._updateCursor();
  }

  _updateCursor() {
    const c = this.canvas;
    if (this.state.superweaponTarget || this.state.attackMoveMode) c.style.cursor = 'crosshair';
    else if (this.state.sellMode) c.style.cursor = 'not-allowed';
    else if (this.state.repairMode) c.style.cursor = 'cell';
    else if (this.state.placeMode || this.state.wallDragMode) c.style.cursor = 'copy';
    else c.style.cursor = 'default';
  }

  _computeWallLine(a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const tiles = [];
    if (Math.abs(dx) >= Math.abs(dy)) {
      const step = dx >= 0 ? 1 : -1;
      for (let x = a.x; step > 0 ? x <= b.x : x >= b.x; x += step) {
        tiles.push({ x, y: a.y });
      }
    } else {
      const step = dy >= 0 ? 1 : -1;
      for (let y = a.y; step > 0 ? y <= b.y : y >= b.y; y += step) {
        tiles.push({ x: a.x, y });
      }
    }
    return tiles.slice(0, 28);
  }

  _bindEvents() {
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());

    this.canvas.addEventListener('mousedown', (e) => {
      const sim = this.getSim();
      if (!sim) return;
      this.audio.unlock();
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const world = this.renderer.screenToWorld(sx, sy);
      const tx = Math.floor(world.x);
      const ty = Math.floor(world.y);

      if (e.button === 1) {
        this.isMiddlePanning = true;
        this.panAnchor = { sx, sy, camX: this.renderer.camX, camY: this.renderer.camY };
        e.preventDefault();
        return;
      }

      if (e.button === 2) {
        // Right click cancels active placement/tool modes first
        if (this.state.placeMode || this.state.wallDragMode || this.state.repairMode || this.state.sellMode || this.state.attackMoveMode || this.state.superweaponTarget) {
          this.clearModes();
          this.ui.syncToolbar?.();
          return;
        }
        this._handleRightClick(sim, world, e.shiftKey);
        return;
      }

      if (e.button !== 0) return;

      // Left-click active special modes
      if (this.state.superweaponTarget) {
        if (sim.triggerSuperweapon(this.state.superweaponTarget, world.x, world.y)) {
          this.clearModes();
          this.ui.syncToolbar?.();
        }
        return;
      }

      if (this.state.placeMode) {
        const ok = sim.placeReadyBuilding(tx, ty);
        if (ok) {
          this.clearModes();
          this.ui.syncToolbar?.();
        }
        return;
      }

      if (this.state.wallDragMode) {
        this.state.wallStart = { x: tx, y: ty };
        this.state.wallPreviewTiles = [{ x: tx, y: ty }];
        return;
      }

      if (this.state.repairMode) {
        const b = this._pickBuildingAt(sim, world.x, world.y, 'player');
        if (b) sim.toggleRepairBuilding(b);
        return;
      }

      if (this.state.sellMode) {
        const b = this._pickBuildingAt(sim, world.x, world.y, 'player');
        if (b) sim.sellBuilding(b);
        return;
      }

      if (this.state.attackMoveMode) {
        const sel = sim.units.filter((u) => u.selected && u.hp > 0);
        if (sel.length) {
          sim.issueAttackMove(sel, world.x, world.y);
          this.audio.playUnitVoice(sim.playerFaction, sel[0].type, 'ack');
        }
        this.state.attackMoveMode = false;
        this._updateCursor();
        return;
      }

      // Start box selection
      this.state.dragBox = { x1: sx, y1: sy, x2: sx, y2: sy };
    });

    window.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      this.mouseScreen = { x: sx, y: sy };

      if (this.isMiddlePanning && this.panAnchor) {
        const scale = TILE_SIZE * this.renderer.zoom;
        this.renderer.camX = this.panAnchor.camX - (sx - this.panAnchor.sx) / scale;
        this.renderer.camY = this.panAnchor.camY - (sy - this.panAnchor.sy) / scale;
        this.renderer.clampCamera();
        return;
      }

      if (sx >= 0 && sy >= 0 && sx <= rect.width && sy <= rect.height) {
        const world = this.renderer.screenToWorld(sx, sy);
        const ht = { x: Math.floor(world.x), y: Math.floor(world.y) };
        this.state.hoverTile = ht;
        if (this.state.wallDragMode && this.state.wallStart) {
          this.state.wallPreviewTiles = this._computeWallLine(this.state.wallStart, ht);
        }
      }

      if (this.state.dragBox) {
        this.state.dragBox.x2 = sx;
        this.state.dragBox.y2 = sy;
      }
    });

    window.addEventListener('mouseup', (e) => {
      if (e.button === 1) {
        this.isMiddlePanning = false;
        this.panAnchor = null;
        return;
      }
      if (e.button !== 0) return;

      const sim = this.getSim();
      if (this.state.wallDragMode && this.state.wallStart && sim) {
        for (const t of this.state.wallPreviewTiles) {
          sim.placeWallTile(t.x, t.y);
        }
        this.state.wallStart = null;
        this.state.wallPreviewTiles = [];
        return;
      }

      if (this.state.dragBox && sim) {
        const b = this.state.dragBox;
        this.state.dragBox = null;
        const dist = Math.hypot(b.x2 - b.x1, b.y2 - b.y1);
        if (dist < 7) {
          this._handleSingleClick(sim, b.x1, b.y1, e.shiftKey);
        } else {
          this._handleBoxSelect(sim, b, e.shiftKey);
        }
      }
    });

    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const before = this.renderer.screenToWorld(sx, sy);
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      this.renderer.zoom = Math.max(1.2, Math.min(3.2, this.renderer.zoom * factor));
      const scale = TILE_SIZE * this.renderer.zoom;
      this.renderer.camX = before.x - sx / scale;
      this.renderer.camY = before.y - sy / scale;
      this.renderer.clampCamera();
    }, { passive: false });

    // Minimap click & drag camera jump
    const jumpMini = (e) => {
      const rect = this.mini.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      this.renderer.centerOn(nx * MAP_W, ny * MAP_H);
    };
    this.mini.addEventListener('mousedown', (e) => {
      if (e.button === 0) {
        this.isMiniDragging = true;
        jumpMini(e);
      } else if (e.button === 2) {
        const sim = this.getSim();
        if (!sim) return;
        const rect = this.mini.getBoundingClientRect();
        const wx = Math.max(2, Math.min(MAP_W - 3, ((e.clientX - rect.left) / rect.width) * MAP_W));
        const wy = Math.max(2, Math.min(MAP_H - 3, ((e.clientY - rect.top) / rect.height) * MAP_H));
        const sel = sim.units.filter((u) => u.selected && u.hp > 0);
        if (sel.length) sim.issueAttackMove(sel, wx, wy);
      }
    });
    this.mini.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => { if (this.isMiniDragging) jumpMini(e); });
    window.addEventListener('mouseup', () => { this.isMiniDragging = false; });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const sim = this.getSim();
      const code = e.code;
      this.keys.add(code);

      if (!sim) return;

      if (code === 'Space') {
        e.preventDefault();
        if (!sim.pendingRelicChoices && !sim.victoryTriggered && !sim.defeatTriggered) {
          sim.paused = !sim.paused;
          this.ui.syncTopBar?.();
        }
        return;
      }
      if (code === 'Tab') {
        e.preventDefault();
        sim.speed = sim.speed === 1 ? 2 : 1;
        this.ui.syncTopBar?.();
        return;
      }
      if (code === 'Escape') {
        this.clearModes();
        this.ui.syncToolbar?.();
        return;
      }
      if (code === 'KeyH') {
        const base = sim.buildings.find((b) => b.hp > 0 && b.team === 'player' && b.type === 'fact');
        if (base) this.renderer.centerOn(base.x, base.y);
        return;
      }
      if (code === 'KeyQ') {
        if (sim.units.some((u) => u.selected && u.hp > 0)) {
          this.clearModes();
          this.state.attackMoveMode = true;
          this._updateCursor();
          this.ui.syncToolbar?.();
        }
        return;
      }
      if (code === 'KeyZ') {
        const sel = sim.units.filter((u) => u.selected && u.hp > 0);
        if (sel.length) sim.issueStop(sel);
        return;
      }
      if (code === 'KeyG') {
        const sel = sim.units.filter((u) => u.selected && u.hp > 0);
        if (sel.length) sim.issueGuard(sel);
        return;
      }
      if (code === 'KeyE') {
        const mcv = sim.units.find((u) => u.selected && u.hp > 0 && u.type === 'mcv');
        if (mcv) sim.deployMCV(mcv);
        return;
      }
      if (code === 'KeyR') {
        this.toggleRepairMode();
        this.ui.syncToolbar?.();
        return;
      }
      if (code === 'KeyX') {
        this.toggleSellMode();
        this.ui.syncToolbar?.();
        return;
      }
      if (code === 'F5') {
        e.preventDefault();
        this.ui.quickSave?.();
        return;
      }
      if (code === 'F9') {
        e.preventDefault();
        this.ui.quickLoad?.();
        return;
      }

      // Control groups 1..5
      const m = /^Digit([1-5])$/.exec(code);
      if (m) {
        const num = Number(m[1]);
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          for (const u of sim.units) {
            if (u.group === num) u.group = 0;
            if (u.selected && u.hp > 0) u.group = num;
          }
          this.ui.toast?.(`已编组第 ${num} 小队`);
        } else {
          const grp = sim.units.filter((u) => u.hp > 0 && u.team === 'player' && u.group === num);
          if (grp.length) {
            for (const u of sim.units) u.selected = u.group === num;
            this.state.selectedBuilding = null;
            const now = performance.now();
            if (this.lastGroupTap.num === num && now - this.lastGroupTap.time < 420) {
              const ax = grp.reduce((s, u) => s + u.x, 0) / grp.length;
              const ay = grp.reduce((s, u) => s + u.y, 0) / grp.length;
              this.renderer.centerOn(ax, ay);
            }
            this.lastGroupTap = { num, time: now };
          }
        }
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
    });
  }

  _pickUnitAt(sim, wx, wy, team = null) {
    let best = null;
    let bestD = 0.95;
    for (const u of sim.units) {
      if (u.hp <= 0) continue;
      if (team && u.team !== team) continue;
      const d = Math.hypot(u.x - wx, u.y - wy);
      if (d < bestD) { bestD = d; best = u; }
    }
    return best;
  }

  _pickBuildingAt(sim, wx, wy, team = null) {
    for (const b of sim.buildings) {
      if (b.hp <= 0) continue;
      if (team && b.team !== team) continue;
      if (wx >= b.tx && wx <= b.tx + b.w && wy >= b.ty && wy <= b.ty + b.h) return b;
    }
    return null;
  }

  _handleSingleClick(sim, sx, sy, additive) {
    const world = this.renderer.screenToWorld(sx, sy);
    const hitU = this._pickUnitAt(sim, world.x, world.y, 'player');
    const now = performance.now();

    if (hitU) {
      // Double-click MCV deploys it; double-click any other unit selects all visible same-type units
      if (now - this.lastClickTime < 360 && this.lastClickUnitType === hitU.type) {
        if (hitU.type === 'mcv') {
          sim.deployMCV(hitU);
          return;
        }
        const scale = TILE_SIZE * this.renderer.zoom;
        const minX = this.renderer.camX;
        const maxX = minX + this.renderer.viewW / scale;
        const minY = this.renderer.camY;
        const maxY = minY + this.renderer.viewH / scale;
        for (const u of sim.units) {
          if (u.team === 'player' && u.hp > 0 && u.type === hitU.type && u.x >= minX && u.x <= maxX && u.y >= minY && u.y <= maxY) {
            u.selected = true;
          } else if (!additive) {
            u.selected = false;
          }
        }
      } else {
        if (!additive) {
          for (const u of sim.units) u.selected = false;
        }
        hitU.selected = true;
      }
      this.state.selectedBuilding = null;
      this.lastClickTime = now;
      this.lastClickUnitType = hitU.type;
      this.audio.playUnitVoice(sim.playerFaction, hitU.type, 'sel');
      return;
    }

    const hitB = this._pickBuildingAt(sim, world.x, world.y, 'player');
    if (!additive) {
      for (const u of sim.units) u.selected = false;
    }
    this.state.selectedBuilding = hitB || null;
  }

  _handleBoxSelect(sim, b, additive) {
    const rx0 = Math.min(b.x1, b.x2);
    const ry0 = Math.min(b.y1, b.y2);
    const rx1 = Math.max(b.x1, b.x2);
    const ry1 = Math.max(b.y1, b.y2);
    const p0 = this.renderer.screenToWorld(rx0, ry0);
    const p1 = this.renderer.screenToWorld(rx1, ry1);

    let selectedFirst = null;
    for (const u of sim.units) {
      if (u.hp <= 0 || u.team !== 'player') continue;
      const inside = u.x >= p0.x && u.x <= p1.x && u.y >= p0.y && u.y <= p1.y;
      if (inside) {
        u.selected = true;
        if (!selectedFirst) selectedFirst = u;
      } else if (!additive) {
        u.selected = false;
      }
    }
    if (selectedFirst) {
      this.state.selectedBuilding = null;
      this.audio.playUnitVoice(sim.playerFaction, selectedFirst.type, 'sel');
    }
  }

  _handleRightClick(sim, world, attackMove = false) {
    const sel = sim.units.filter((u) => u.selected && u.hp > 0);
    if (!sel.length) {
      // If a production building is selected, right-click sets its Rally Point!
      const sb = this.state.selectedBuilding;
      if (sb && sb.hp > 0 && BUILDINGS[sb.type]?.produces) {
        sb.rallyX = Math.max(2, Math.min(MAP_W - 3, world.x));
        sb.rallyY = Math.max(2, Math.min(MAP_H - 3, world.y));
        this.audio.playSfx('sfx_click', 0.45);
        this.ui.toast?.(`${BUILDINGS[sb.type].name} 集结点已更新`);
      }
      return;
    }

    const enemyU = this._pickUnitAt(sim, world.x, world.y, 'enemy');
    const enemyB = !enemyU ? this._pickBuildingAt(sim, world.x, world.y, 'enemy') : null;
    if (enemyU || enemyB) {
      sim.issueAttackTarget(sel, enemyU || enemyB);
      this.audio.playUnitVoice(sim.playerFaction, sel[0].type, 'ack');
      return;
    }

    const tx = Math.floor(world.x);
    const ty = Math.floor(world.y);
    const harvs = sel.filter((u) => UNITS[u.type].isHarvester);
    const others = sel.filter((u) => !UNITS[u.type].isHarvester);

    if (harvs.length && tx >= 0 && ty >= 0 && tx < MAP_W && ty < MAP_H && sim.map.ore[ty * MAP_W + tx] > 0) {
      sim.issueHarvest(harvs, tx + 0.5, ty + 0.5);
    } else if (harvs.length) {
      sim.issueMove(harvs, world.x, world.y);
    }

    if (others.length) {
      if (attackMove) sim.issueAttackMove(others, world.x, world.y);
      else sim.issueMove(others, world.x, world.y);
    }
    this.audio.playUnitVoice(sim.playerFaction, sel[0].type, 'ack');
  }

  updateCamera(realDt) {
    const panSpeed = 28 / this.renderer.zoom;
    let dx = 0;
    let dy = 0;
    if (this.keys.has('ArrowLeft') || this.keys.has('KeyA')) dx -= 1;
    if (this.keys.has('ArrowRight') || this.keys.has('KeyD')) dx += 1;
    if (this.keys.has('ArrowUp') || this.keys.has('KeyW')) dy -= 1;
    if (this.keys.has('ArrowDown') || this.keys.has('KeyS')) dy += 1;

    if (dx !== 0 || dy !== 0) {
      const len = Math.hypot(dx, dy);
      this.renderer.camX += (dx / len) * panSpeed * realDt;
      this.renderer.camY += (dy / len) * panSpeed * realDt;
      this.renderer.clampCamera();
    }
  }
}
