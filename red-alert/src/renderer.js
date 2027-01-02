// Crisp pixel-art Canvas 2D renderer with prebaked 96x96 terrain, RA1 sprites, fog, warnings, and minimap.
import { TILE_SIZE, MAP_W, MAP_H, TERRAIN, FOG, BUILDINGS, UNITS } from './config.js';

// Map math angle (0=East, -PI/2=North) -> RA1 CCW sprite facing index (0=North, steps/4=West, steps/2=South, 3*steps/4=East)
function angleToRaDir(rad, steps) {
  const norm = ((-rad - Math.PI / 2) / (Math.PI * 2)) % 1;
  const wrapped = norm < 0 ? norm + 1 : norm;
  return Math.round(wrapped * steps) % steps;
}

export class GameRenderer {
  constructor(canvas, minimapCanvas, assets) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.miniCanvas = minimapCanvas;
    this.miniCtx = minimapCanvas.getContext('2d');
    this.assets = assets;

    // Camera in world tile coordinates (top-left of viewport)
    this.camX = 36;
    this.camY = 36;
    this.zoom = 2.0; // 2x pixel crisp scaling for Retina screens
    this.viewW = 800;
    this.viewH = 600;

    this.terrainCache = null;
    this.cachedSeed = null;
    this.miniTerrainImg = null;
  }

  resize(width, height) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.viewW = Math.max(320, width);
    this.viewH = Math.max(240, height);
    this.canvas.width = Math.round(this.viewW * dpr);
    this.canvas.height = Math.round(this.viewH * dpr);
    this.canvas.style.width = `${this.viewW}px`;
    this.canvas.style.height = `${this.viewH}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.ctx.imageSmoothingEnabled = false;
  }

  centerOn(tx, ty) {
    const tilesW = this.viewW / (TILE_SIZE * this.zoom);
    const tilesH = this.viewH / (TILE_SIZE * this.zoom);
    this.camX = tx - tilesW / 2;
    this.camY = ty - tilesH / 2;
    this.clampCamera();
  }

  clampCamera() {
    const tilesW = this.viewW / (TILE_SIZE * this.zoom);
    const tilesH = this.viewH / (TILE_SIZE * this.zoom);
    this.camX = Math.max(0, Math.min(Math.max(0, MAP_W - tilesW), this.camX));
    this.camY = Math.max(0, Math.min(Math.max(0, MAP_H - tilesH), this.camY));
  }

  screenToWorld(sx, sy) {
    const scale = TILE_SIZE * this.zoom;
    return {
      x: this.camX + sx / scale,
      y: this.camY + sy / scale,
    };
  }

  worldToScreen(wx, wy) {
    const scale = TILE_SIZE * this.zoom;
    return {
      x: (wx - this.camX) * scale,
      y: (wy - this.camY) * scale,
    };
  }

  getCenterTile() {
    const scale = TILE_SIZE * this.zoom;
    return {
      x: this.camX + (this.viewW / scale) / 2,
      y: this.camY + (this.viewH / scale) / 2,
    };
  }

  // Bake static 96x96 base terrain once per map for ultra-fast 60fps rendering
  _ensureTerrainCache(map) {
    if (this.terrainCache && this.cachedSeed === `${map.presetId}:${map.seed}`) return;
    this.cachedSeed = `${map.presetId}:${map.seed}`;

    const off = document.createElement('canvas');
    off.width = MAP_W * TILE_SIZE;
    off.height = MAP_H * TILE_SIZE;
    const g = off.getContext('2d');
    g.imageSmoothingEnabled = false;

    const tImg = this.assets.terrainImg;
    const grpClear = this.assets.getTerrainGroup('clear');
    const grpWater = this.assets.getTerrainGroup('water');
    const grpDirt = this.assets.getTerrainGroup('dirt');
    const grpRock = this.assets.getTerrainGroup('rock');
    const grpRoad = this.assets.getTerrainGroup('road');

    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const i = y * MAP_W + x;
        const t = map.terrain[i];
        const v = map.variant[i];
        const px = x * TILE_SIZE;
        const py = y * TILE_SIZE;

        let tileIdx = -1;
        if (tImg) {
          if (t === TERRAIN.GRASS && grpClear) tileIdx = grpClear.start + (v % grpClear.count);
          else if (t === TERRAIN.WATER && grpWater) tileIdx = grpWater.start + (v % grpWater.count);
          else if (t === TERRAIN.DIRT && grpDirt) tileIdx = grpDirt.start + (v % grpDirt.count);
          else if (t === TERRAIN.ROAD && grpRoad) tileIdx = grpRoad.start + (v % grpRoad.count);
          else if (t === TERRAIN.ROCK && grpRock) tileIdx = grpRock.start + (v % grpRock.count);
          else if (t === TERRAIN.SHALLOW && grpRoad) tileIdx = grpRoad.start + (v % grpRoad.count);
        }

        if (tImg && tileIdx >= 0) {
          g.drawImage(tImg, tileIdx * TILE_SIZE, 0, TILE_SIZE, TILE_SIZE, px, py, TILE_SIZE, TILE_SIZE);
          // Subtle readability tint for shallow fords and rock ridges
          if (t === TERRAIN.SHALLOW) {
            g.fillStyle = 'rgba(195, 175, 125, 0.45)';
            g.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            g.fillStyle = 'rgba(70, 140, 210, 0.18)';
            g.fillRect(px + 2, py + 2, TILE_SIZE - 4, TILE_SIZE - 4);
          } else if (t === TERRAIN.ROCK) {
            g.fillStyle = 'rgba(32, 26, 22, 0.25)';
            g.fillRect(px, py, TILE_SIZE, TILE_SIZE);
            g.strokeStyle = 'rgba(20, 16, 12, 0.45)';
            g.strokeRect(px + 0.5, py + 0.5, TILE_SIZE - 1, TILE_SIZE - 1);
          }
        } else {
          // Clean fallback terrain colors
          const colors = ['#2f5a26', '#6b5e3f', '#786b4c', '#4a433d', '#1c4f82', '#8f845e'];
          g.fillStyle = colors[t] || '#2f5a26';
          g.fillRect(px, py, TILE_SIZE, TILE_SIZE);
        }
      }
    }
    this.terrainCache = off;
  }

  _variantForTeam(sim, team) {
    if (team === 'player') return sim.playerFaction;
    if (team === 'enemy') return sim.enemyColor;
    return 'neutral';
  }

  render(sim, uiState, timeSec) {
    this._ensureTerrainCache(sim.map);
    const ctx = this.ctx;
    const scale = TILE_SIZE * this.zoom;

    // Screen shake offset on big explosions / nukes
    let shakeX = 0;
    let shakeY = 0;
    if (sim.screenShake > 0) {
      const mag = sim.screenShake * 10;
      shakeX = (Math.random() - 0.5) * mag;
      shakeY = (Math.random() - 0.5) * mag;
    }

    ctx.fillStyle = '#080a0c';
    ctx.fillRect(0, 0, this.viewW, this.viewH);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.translate(Math.round(shakeX), Math.round(shakeY));

    const minTx = Math.max(0, Math.floor(this.camX));
    const minTy = Math.max(0, Math.floor(this.camY));
    const maxTx = Math.min(MAP_W - 1, Math.ceil(this.camX + this.viewW / scale));
    const maxTy = Math.min(MAP_H - 1, Math.ceil(this.camY + this.viewH / scale));

    // 1. Prebaked static terrain slice
    const srcX = minTx * TILE_SIZE;
    const srcY = minTy * TILE_SIZE;
    const srcW = (maxTx - minTx + 1) * TILE_SIZE;
    const srcH = (maxTy - minTy + 1) * TILE_SIZE;
    const dstX = Math.round((minTx - this.camX) * scale);
    const dstY = Math.round((minTy - this.camY) * scale);
    ctx.drawImage(this.terrainCache, srcX, srcY, srcW, srcH, dstX, dstY, Math.round(srcW * this.zoom), Math.round(srcH * this.zoom));

    // 2. Gold & Gem Ore Fields
    for (let y = minTy; y <= maxTy; y++) {
      for (let x = minTx; x <= maxTx; x++) {
        const i = y * MAP_W + x;
        if (sim.map.fog[i] === FOG.UNEXPLORED) continue;
        const v = sim.map.ore[i];
        if (v === 0) continue;
        const isGem = v > 100;
        const amt = isGem ? v - 100 : v;
        const key = isGem ? `gem0${(x + y) % 4 + 1}` : `gold0${(x + y) % 4 + 1}`;
        const sp = this.assets.getSprite(key, 'neutral');
        const sx = Math.round((x - this.camX) * scale);
        const sy = Math.round((y - this.camY) * scale);
        if (sp) {
          const frame = isGem
            ? Math.min(sp.frames - 1, Math.floor(((amt - 1) / 12) * sp.frames))
            : Math.min(sp.frames - 1, amt - 1);
          ctx.drawImage(sp.img, frame * sp.w, 0, sp.w, sp.h, sx, sy, Math.round(sp.w * this.zoom), Math.round(sp.h * this.zoom));
        } else {
          ctx.fillStyle = isGem ? '#44e5ff' : '#e5b832';
          ctx.fillRect(sx + 4, sy + 4, scale - 8, scale - 8);
        }
      }
    }

    // 3. Build Radius overlay when placing a structure or dragging walls
    if (uiState.placeMode || uiState.wallDragMode) {
      this._drawBuildRadii(ctx, sim, uiState, scale);
    }

    // 4. Wild Supply Crates
    for (const c of sim.crates) {
      if (c.collected) continue;
      if (c.x < minTx - 1 || c.x > maxTx + 2 || c.y < minTy - 1 || c.y > maxTy + 2) continue;
      if (sim.map.fog[Math.floor(c.y) * MAP_W + Math.floor(c.x)] === FOG.UNEXPLORED) continue;
      const sx = Math.round((c.x - this.camX) * scale);
      const sy = Math.round((c.y - this.camY) * scale);
      const sp = this.assets.getSprite('wcrate', 'neutral');
      if (sp) {
        const dw = Math.round(sp.w * this.zoom * 1.4);
        const dh = Math.round(sp.h * this.zoom * 1.4);
        ctx.drawImage(sp.img, 0, 0, sp.w, sp.h, sx - dw / 2, sy - dh / 2, dw, dh);
      }
      // Subtle golden pulse ring so crates pop out on exploration
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 5);
      ctx.strokeStyle = `rgba(255, 224, 96, ${0.4 + pulse * 0.45})`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(sx, sy, 8 * this.zoom * (0.7 + pulse * 0.2), 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5. Collect Y-sorted renderables (buildings, trees, units)
    const drawList = [];

    // Precompute wall lookup map for crisp 4-neighbor auto-tiling
    const wallSet = new Set();
    for (const b of sim.buildings) {
      if (b.hp > 0 && b.type === 'brik') wallSet.add(`${b.tx},${b.ty}`);
    }

    for (const b of sim.buildings) {
      if (b.hp <= 0) continue;
      if (b.tx + b.w < minTx - 2 || b.tx > maxTx + 2 || b.ty + b.h < minTy - 2 || b.ty > maxTy + 2) continue;
      const centerFog = sim.map.fog[Math.min(MAP_H - 1, Math.floor(b.y)) * MAP_W + Math.min(MAP_W - 1, Math.floor(b.x))];
      if (b.team !== 'player' && centerFog === FOG.UNEXPLORED) continue;
      drawList.push({ y: b.ty + b.h, kind: 'building', obj: b });
    }

    for (const t of sim.map.trees) {
      if (t.x < minTx - 2 || t.x > maxTx + 2 || t.y < minTy - 2 || t.y > maxTy + 2) continue;
      if (sim.map.fog[t.y * MAP_W + t.x] === FOG.UNEXPLORED) continue;
      drawList.push({ y: t.y + 1.2, kind: 'tree', obj: t });
    }

    for (const u of sim.units) {
      if (u.hp <= 0) continue;
      if (u.x < minTx - 2 || u.x > maxTx + 2 || u.y < minTy - 2 || u.y > maxTy + 2) continue;
      const uFog = sim.map.fog[Math.floor(u.y) * MAP_W + Math.floor(u.x)];
      if (u.team !== 'player' && uFog !== FOG.VISIBLE) continue;
      drawList.push({ y: u.y + 0.3, kind: 'unit', obj: u });
    }

    drawList.sort((a, b) => a.y - b.y);

    for (const item of drawList) {
      if (item.kind === 'building') this._drawBuilding(ctx, sim, item.obj, wallSet, scale, timeSec, uiState);
      else if (item.kind === 'tree') this._drawTree(ctx, item.obj, scale);
      else this._drawUnit(ctx, sim, item.obj, scale);
    }

    // 6. Rally point line if a production building is selected
    if (uiState.selectedBuilding && uiState.selectedBuilding.hp > 0) {
      const sb = uiState.selectedBuilding;
      if (BUILDINGS[sb.type]?.produces) {
        const p1 = this.worldToScreen(sb.x, sb.y);
        const p2 = this.worldToScreen(sb.rallyX, sb.rallyY);
        ctx.save();
        ctx.strokeStyle = '#53ff8c';
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
        ctx.fillStyle = '#53ff8c';
        ctx.beginPath();
        ctx.arc(p2.x, p2.y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // 7. Projectiles
    for (const p of sim.projectiles) {
      this._drawProjectile(ctx, p, scale);
    }

    // 8. Effects (explosions, tesla lightning, bombers, nuke warning, floating text)
    for (const e of sim.effects) {
      this._drawEffect(ctx, sim, e, scale, timeSec);
    }

    // 9. Two-tier Fog of War / Shroud overlay
    this._drawFog(ctx, sim.map.fog, minTx, minTy, maxTx, maxTy, scale);

    // 10. Placement preview / drag-wall preview / superweapon target reticle
    this._drawInteractiveOverlays(ctx, sim, uiState, scale, timeSec);

    // 11. Box selection marquee
    if (uiState.dragBox) {
      const b = uiState.dragBox;
      ctx.strokeStyle = '#58ff7a';
      ctx.fillStyle = 'rgba(88, 255, 122, 0.12)';
      ctx.lineWidth = 1.5;
      const rx = Math.min(b.x1, b.x2);
      const ry = Math.min(b.y1, b.y2);
      const rw = Math.abs(b.x2 - b.x1);
      const rh = Math.abs(b.y2 - b.y1);
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeRect(rx, ry, rw, rh);
    }

    ctx.restore();

    // 12. Screen-space HUD overlays: Wave direction edge arrows & Tactical Pause frame
    this._drawWaveEdgeIndicators(ctx, sim, timeSec);
    if (sim.paused && !sim.victoryTriggered && !sim.defeatTriggered && !sim.pendingRelicChoices) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 196, 54, 0.72)';
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, this.viewW - 4, this.viewH - 4);
      ctx.restore();
    }

    // 13. Tactical Radar Minimap
    this._renderMinimap(sim, timeSec);
  }

  _drawBuildRadii(ctx, sim, uiState, scale) {
    ctx.save();
    ctx.fillStyle = 'rgba(72, 255, 128, 0.06)';
    ctx.strokeStyle = 'rgba(72, 255, 128, 0.35)';
    ctx.lineWidth = 1.5;
    for (const b of sim.buildings) {
      if (b.hp <= 0 || b.team !== 'player') continue;
      const rad = BUILDINGS[b.type]?.buildRadius || 0;
      if (rad <= 0) continue;
      const p = this.worldToScreen(b.x, b.y);
      ctx.beginPath();
      ctx.arc(p.x, p.y, rad * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    if (uiState.placeMode === 'fcom') {
      ctx.strokeStyle = 'rgba(84, 224, 255, 0.45)';
      ctx.setLineDash([5, 5]);
      for (const u of sim.units) {
        if (u.hp > 0 && u.team === 'player') {
          const p = this.worldToScreen(u.x, u.y);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 7.5 * scale, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  _drawBuilding(ctx, sim, b, wallSet, scale, timeSec, uiState) {
    const def = BUILDINGS[b.type];
    const variant = this._variantForTeam(sim, b.team);
    const sx = Math.round((b.tx - this.camX) * scale);
    const sy = Math.round((b.ty - this.camY) * scale);
    const damaged = b.hp < b.maxHp * 0.5;

    let spriteKey = def.sprite;
    let frame = 0;

    if (b.makeProgress < 1 && def.makeSprite) {
      spriteKey = def.makeSprite;
      const spMake = this.assets.getSprite(spriteKey, variant);
      if (spMake) frame = Math.min(spMake.frames - 1, Math.floor(b.makeProgress * spMake.frames));
    } else if (b.type === 'brik') {
      let mask = 0;
      if (wallSet.has(`${b.tx},${b.ty - 1}`)) mask |= 1;
      if (wallSet.has(`${b.tx + 1},${b.ty}`)) mask |= 2;
      if (wallSet.has(`${b.tx},${b.ty + 1}`)) mask |= 4;
      if (wallSet.has(`${b.tx - 1},${b.ty}`)) mask |= 8;
      const dmgOff = b.hp < b.maxHp * 0.35 ? 32 : (b.hp < b.maxHp * 0.7 ? 16 : 0);
      frame = mask + dmgOff;
    } else if (b.type === 'oil') {
      frame = Math.floor(b.animPhase * 10) % 28;
    } else if (b.type === 'gun') {
      const dir32 = angleToRaDir(b.turretAngle, 32);
      frame = damaged ? 64 + dir32 : dir32;
    } else if (b.type === 'tsla') {
      const base = damaged ? 10 : 0;
      frame = b.chargeAnim > 0 ? base + Math.min(9, Math.floor(b.chargeAnim * 10)) : base;
    } else if (b.type === 'fact') {
      frame = damaged ? 26 : Math.floor(b.animPhase * 4) % 12;
    } else if (b.type === 'tent' || b.type === 'barr') {
      frame = damaged ? 10 : Math.floor(b.animPhase * 4) % 10;
    } else {
      frame = damaged ? 1 : 0;
    }

    const sp = this.assets.getSprite(spriteKey, variant);
    const offsetY = (def.drawOffsetY || 0) * this.zoom;
    if (sp) {
      const f = Math.max(0, Math.min(sp.frames - 1, frame));
      const dw = Math.round(sp.w * this.zoom);
      const dh = Math.round(sp.h * this.zoom);
      ctx.drawImage(sp.img, f * sp.w, 0, sp.w, sp.h, sx, sy + Math.round(offsetY), dw, dh);
      // Original RA1 War Factory uses weap2.shp as its roof/door overlay on top of weap.shp
      if (b.type === 'weap' && b.makeProgress >= 1) {
        const spRoof = this.assets.getSprite('weap2', variant);
        if (spRoof) {
          const rf = damaged ? 4 : 0;
          const rw = Math.round(spRoof.w * this.zoom);
          const rh = Math.round(spRoof.h * this.zoom);
          ctx.drawImage(spRoof.img, rf * spRoof.w, 0, spRoof.w, spRoof.h, sx, sy + Math.round(offsetY), rw, rh);
        }
      }
    } else {
      ctx.fillStyle = b.team === 'player' ? '#2e7cf6' : (b.team === 'enemy' ? '#d93838' : '#d6b44b');
      ctx.fillRect(sx, sy, Math.round(b.w * scale), Math.round(b.h * scale));
    }

    // Strategic Landmark Beacons (Oil Derrick / Tech Relic)
    if (def.isOil || def.isRelic) {
      const cx = sx + (b.w * scale) / 2;
      const cy = sy + (b.h * scale) / 2;
      if (b.team === 'neutral') {
        const pulse = 0.5 + 0.5 * Math.sin(timeSec * 3.5);
        ctx.strokeStyle = def.isRelic ? `rgba(74, 240, 255, ${0.5 + pulse * 0.45})` : `rgba(255, 214, 72, ${0.45 + pulse * 0.4})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, (b.w * 0.55 + 0.25 * pulse) * scale, 0, Math.PI * 2);
        ctx.stroke();

        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = def.isRelic ? '#7bf6ff' : '#ffe169';
        ctx.fillText(def.isRelic ? '★ 科技遗迹(部队靠近占领)' : '⛽ 野外油井', cx, sy - 6);
      }
      // Active capture progress ring!
      if (b.captureProgress > 0) {
        const pct = Math.min(1, b.captureProgress / 4.0);
        ctx.strokeStyle = '#58ff7a';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, b.w * 0.65 * scale, -Math.PI / 2, -Math.PI / 2 + pct * Math.PI * 2);
        ctx.stroke();
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#7dff9a';
        ctx.fillText(`占领中 ${Math.round(pct * 100)}%`, cx, sy - 18);
      }
    }

    // Enemy Fortress / Outpost tactical badge
    if (b.team === 'enemy' && (b.anchorRole === 'fortress' || b.anchorRole === 'outpost')) {
      const cx = sx + (b.w * scale) / 2;
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ff6b6b';
      ctx.fillText(b.anchorRole === 'fortress' ? '☠ 敌军主要塞' : '⚔ 敌军前哨', cx, sy - 8);
    }

    // Repair wrench badge
    if (b.repairing) {
      ctx.font = 'bold 14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#7dff9a';
      ctx.fillText('🔧', sx + (b.w * scale) / 2, sy + 12);
    }

    // Selected highlight & Health bar
    const isSelected = uiState.selectedBuilding === b;
    if (isSelected) {
      ctx.strokeStyle = '#58ff7a';
      ctx.lineWidth = 2;
      ctx.strokeRect(sx - 1, sy - 1, Math.round(b.w * scale) + 2, Math.round(b.h * scale) + 2);
    }
    if (isSelected || b.hp < b.maxHp || b.anchorRole === 'fortress') {
      this._drawHealthBar(ctx, sx + 2, sy - 5, Math.round(b.w * scale) - 4, 4, b.hp / b.maxHp);
    }
  }

  _drawTree(ctx, t, scale) {
    const sp = this.assets.getSprite(t.sprite, 'neutral');
    const sx = Math.round((t.x - this.camX) * scale);
    const sy = Math.round((t.y - this.camY) * scale);
    if (sp) {
      const dw = Math.round(sp.w * this.zoom);
      const dh = Math.round(sp.h * this.zoom);
      ctx.drawImage(sp.img, 0, 0, sp.w, sp.h, sx - Math.round(dw * 0.25), sy - Math.round(dh * 0.45), dw, dh);
    }
  }

  _drawUnit(ctx, sim, u, scale) {
    const def = UNITS[u.type];
    const variant = this._variantForTeam(sim, u.team);
    const sp = this.assets.getSprite(def.sprite, variant);
    const sx = Math.round((u.x - this.camX) * scale);
    const sy = Math.round((u.y - this.camY) * scale);

    if (sp) {
      const dw = Math.round(sp.w * this.zoom);
      const dh = Math.round(sp.h * this.zoom);
      if (def.category === 'infantry') {
        const dir8 = angleToRaDir(u.angle, 8);
        const moving = u.path.length > 0;
        let frame = dir8;
        if (moving) {
          // RA1 infantry walk cycle: frames 16 + dir8 * 6 + walkStep(0..5)
          const walkStep = Math.floor(u.animTimer * 10) % 6;
          const cand = 16 + dir8 * 6 + walkStep;
          frame = cand < sp.frames ? cand : dir8;
        }
        ctx.drawImage(sp.img, frame * sp.w, 0, sp.w, sp.h, Math.round(sx - dw / 2), Math.round(sy - dh / 2), dw, dh);
      } else {
        // Vehicle: 32-direction hull (0..31) + optional 32-direction independent turret (32..63)
        const dir32 = angleToRaDir(u.angle, 32);
        const hullFrame = Math.min(sp.frames - 1, dir32);
        ctx.drawImage(sp.img, hullFrame * sp.w, 0, sp.w, sp.h, Math.round(sx - dw / 2), Math.round(sy - dh / 2), dw, dh);
        if (def.hasTurret && sp.frames >= 64) {
          const turDir = angleToRaDir(u.turretAngle, 32);
          const turFrame = 32 + turDir;
          ctx.drawImage(sp.img, turFrame * sp.w, 0, sp.w, sp.h, Math.round(sx - dw / 2), Math.round(sy - dh / 2), dw, dh);
        }
      }
    } else {
      ctx.fillStyle = u.team === 'player' ? '#4ea1ff' : '#ff4d4d';
      ctx.fillRect(sx - 6, sy - 6, 12, 12);
    }

    // Harvester cargo fill indicator
    if (def.isHarvester && u.cargo > 0) {
      const bw = Math.round(18 * this.zoom * 0.7);
      ctx.fillStyle = '#111';
      ctx.fillRect(sx - bw / 2, sy + 10, bw, 3);
      ctx.fillStyle = u.cargoGem ? '#52f0ff' : '#ffd84a';
      ctx.fillRect(sx - bw / 2, sy + 10, Math.round(bw * Math.min(1, u.cargo / def.capacity)), 3);
    }

    // Selection corner brackets + Veterancy chevron + Health bar
    const rad = def.category === 'infantry' ? 8 * this.zoom : 13 * this.zoom;
    if (u.selected) {
      ctx.strokeStyle = '#58ff7a';
      ctx.lineWidth = 1.5;
      const l = 5;
      const x0 = sx - rad;
      const y0 = sy - rad;
      const x1 = sx + rad;
      const y1 = sy + rad;
      ctx.beginPath();
      ctx.moveTo(x0, y0 + l); ctx.lineTo(x0, y0); ctx.lineTo(x0 + l, y0);
      ctx.moveTo(x1 - l, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + l);
      ctx.moveTo(x0, y1 - l); ctx.lineTo(x0, y1); ctx.lineTo(x0 + l, y1);
      ctx.moveTo(x1 - l, y1); ctx.lineTo(x1, y1); ctx.lineTo(x1, y1 - l);
      ctx.stroke();
    }

    if (u.vet > 0) {
      ctx.font = 'bold 10px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ffe159';
      ctx.fillText(u.vet === 2 ? '★★' : '★', sx + rad - 2, sy - rad + 2);
    }

    if (u.selected || u.hp < u.maxHp) {
      const bw = Math.max(16, Math.round(rad * 1.6));
      this._drawHealthBar(ctx, sx - bw / 2, sy - rad - 5, bw, 3, u.hp / u.maxHp);
    }
  }

  _drawHealthBar(ctx, x, y, w, h, ratio) {
    const r = Math.max(0, Math.min(1, ratio));
    ctx.fillStyle = 'rgba(0,0,0,0.8)';
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);
    ctx.fillStyle = r > 0.55 ? '#3ef05c' : (r > 0.25 ? '#ffd43b' : '#ff3d3d');
    ctx.fillRect(x, y, Math.round(w * r), h);
  }

  _drawProjectile(ctx, p, scale) {
    const arcY = p.arc ? Math.sin(p.progress * Math.PI) * p.arc * this.zoom : 0;
    const sx = (p.x - this.camX) * scale;
    const sy = (p.y - this.camY) * scale - arcY;

    if (p.flame) {
      ctx.fillStyle = '#ff7b1c';
      ctx.beginPath();
      ctx.arc(sx, sy, 4.5 * this.zoom * 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff08a';
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2 * this.zoom * 0.6, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.smoke) {
      ctx.fillStyle = '#fff3b0';
      ctx.beginPath();
      ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = '#ffe57f';
      ctx.fillRect(sx - 2, sy - 2, 4, 4);
    }
  }

  _drawEffect(ctx, sim, e, scale, timeSec) {
    const p1 = this.worldToScreen(e.x, e.y);

    if (e.kind === 'beam') {
      // Iconic jagged Tesla Coil high-voltage arc!
      const p2 = this.worldToScreen(e.x2, e.y2);
      const alpha = Math.max(0, 1 - e.t / e.duration);
      ctx.save();
      for (let pass = 0; pass < 2; pass++) {
        ctx.strokeStyle = pass === 0 ? `rgba(80, 210, 255, ${alpha * 0.85})` : `rgba(255, 255, 255, ${alpha})`;
        ctx.lineWidth = pass === 0 ? 5 : 2;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        const segs = 7;
        for (let i = 1; i < segs; i++) {
          const t = i / segs;
          const jitter = (Math.sin(i * 19 + timeSec * 80) * 10);
          ctx.lineTo(p1.x + (p2.x - p1.x) * t + jitter, p1.y + (p2.y - p1.y) * t - jitter * 0.7);
        }
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (e.kind === 'float_text') {
      const alpha = Math.max(0, 1 - e.t / e.duration);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000';
      ctx.fillText(e.text, p1.x + 1, p1.y - e.t * 22 + 1);
      ctx.fillStyle = e.color;
      ctx.fillText(e.text, p1.x, p1.y - e.t * 22);
      ctx.restore();
      return;
    }

    if (e.kind === 'nuke_warn') {
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 18);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 50, 50, ${0.5 + pulse * 0.5})`;
      ctx.fillStyle = `rgba(255, 40, 40, ${0.12 + pulse * 0.1})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, 6 * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 13px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ff5252';
      ctx.fillText(`☢ 核弹撞击 ${(e.duration - e.t).toFixed(1)}s`, p1.x, p1.y - 12);
      ctx.restore();
      return;
    }

    if (e.kind === 'bomber') {
      const sp = this.assets.getSprite('badr', sim.playerFaction);
      if (sp) {
        const dw = Math.round(sp.w * this.zoom);
        const dh = Math.round(sp.h * this.zoom);
        // Frame 12 faces East in 16-frame aircraft sprites
        const f = Math.min(sp.frames - 1, 12);
        ctx.drawImage(sp.img, f * sp.w, 0, sp.w, sp.h, Math.round(p1.x - dw / 2), Math.round(p1.y - dh / 2 - 26), dw, dh);
      }
      return;
    }

    // Standard animated explosion / hit sprite
    const sp = this.assets.getSprite(e.sprite, 'neutral');
    if (sp) {
      const f = Math.min(sp.frames - 1, Math.floor((e.t / e.duration) * sp.frames));
      const dw = Math.round(sp.w * this.zoom * (e.scale || 1));
      const dh = Math.round(sp.h * this.zoom * (e.scale || 1));
      ctx.drawImage(sp.img, f * sp.w, 0, sp.w, sp.h, Math.round(p1.x - dw / 2), Math.round(p1.y - dh / 2), dw, dh);
    }
  }

  _drawFog(ctx, fog, minTx, minTy, maxTx, maxTy, scale) {
    const s = Math.ceil(scale);
    for (let y = minTy; y <= maxTy; y++) {
      const sy = Math.floor((y - this.camY) * scale);
      for (let x = minTx; x <= maxTx; x++) {
        const f = fog[y * MAP_W + x];
        if (f === FOG.VISIBLE) continue;
        const sx = Math.floor((x - this.camX) * scale);
        ctx.fillStyle = f === FOG.UNEXPLORED ? '#07090b' : 'rgba(6, 10, 14, 0.48)';
        ctx.fillRect(sx, sy, s, s);
      }
    }
  }

  _drawInteractiveOverlays(ctx, sim, uiState, scale, timeSec) {
    const ht = uiState.hoverTile;
    if (!ht) return;

    // Building placement preview
    if (uiState.placeMode) {
      const def = BUILDINGS[uiState.placeMode];
      if (!def) return;
      const ok = sim.canPlaceBuilding(uiState.placeMode, ht.x, ht.y);
      const sx = Math.round((ht.x - this.camX) * scale);
      const sy = Math.round((ht.y - this.camY) * scale);
      ctx.fillStyle = ok ? 'rgba(60, 255, 110, 0.32)' : 'rgba(255, 55, 55, 0.38)';
      ctx.strokeStyle = ok ? '#58ff7a' : '#ff5555';
      ctx.lineWidth = 2;
      ctx.fillRect(sx, sy, Math.round(def.w * scale), Math.round(def.h * scale));
      ctx.strokeRect(sx, sy, Math.round(def.w * scale), Math.round(def.h * scale));

      // Show turret attack range preview if defense building
      if (def.weapon) {
        ctx.strokeStyle = 'rgba(255, 224, 96, 0.5)';
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.arc(sx + (def.w * scale) / 2, sy + (def.h * scale) / 2, (def.sight || 7) * scale, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      return;
    }

    // Wall drag preview line
    if (uiState.wallDragMode) {
      const tiles = uiState.wallPreviewTiles?.length ? uiState.wallPreviewTiles : [{ x: ht.x, y: ht.y }];
      for (const t of tiles) {
        const ok = sim.canPlaceBuilding('brik', t.x, t.y) && sim.credits >= BUILDINGS.brik.cost;
        const sx = Math.round((t.x - this.camX) * scale);
        const sy = Math.round((t.y - this.camY) * scale);
        ctx.fillStyle = ok ? 'rgba(80, 255, 130, 0.38)' : 'rgba(255, 60, 60, 0.42)';
        ctx.strokeStyle = ok ? '#6dff92' : '#ff5858';
        ctx.fillRect(sx, sy, Math.round(scale), Math.round(scale));
        ctx.strokeRect(sx, sy, Math.round(scale), Math.round(scale));
      }
      return;
    }

    // Superweapon targeting circle
    if (uiState.superweaponTarget) {
      const p = this.worldToScreen(ht.x + 0.5, ht.y + 0.5);
      const rad = (uiState.superweaponTarget === 'nuke' ? 6.0 : 4.0) * scale;
      const pulse = 0.5 + 0.5 * Math.sin(timeSec * 10);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 80, 60, ${0.65 + pulse * 0.35})`;
      ctx.fillStyle = 'rgba(255, 60, 40, 0.14)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  _drawWaveEdgeIndicators(ctx, sim, timeSec) {
    if (!sim.warningSources || !sim.warningSources.length) return;
    const center = this.getCenterTile();
    const blink = 0.55 + 0.45 * Math.sin(timeSec * 10);
    ctx.save();
    for (const src of sim.warningSources) {
      const ang = Math.atan2(src.y - center.y, src.x - center.x);
      const rx = this.viewW / 2 - 44;
      const ry = this.viewH / 2 - 54;
      const ex = this.viewW / 2 + Math.cos(ang) * rx;
      const ey = this.viewH / 2 + Math.sin(ang) * ry;

      ctx.save();
      ctx.translate(ex, ey);
      ctx.fillStyle = `rgba(235, 36, 36, ${blink})`;
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fff';
      ctx.fillText('⚠', 0, 4);
      ctx.font = 'bold 11px sans-serif';
      ctx.fillStyle = '#ffe066';
      ctx.fillText(`${src.dirLabel}来袭`, 0, 30);
      ctx.restore();
    }
    ctx.restore();
  }

  _renderMinimap(sim, timeSec) {
    const mctx = this.miniCtx;
    const mw = this.miniCanvas.width;
    const mh = this.miniCanvas.height;
    mctx.fillStyle = '#090c10';
    mctx.fillRect(0, 0, mw, mh);

    const sx = mw / MAP_W;
    const sy = mh / MAP_H;

    // Terrain + Ore + Fog (even without Radar Dome, show explored local map dimmed so solo sandbox feels great, full crisp color when Radar is online!)
    for (let y = 0; y < MAP_H; y++) {
      for (let x = 0; x < MAP_W; x++) {
        const i = y * MAP_W + x;
        const f = sim.map.fog[i];
        if (f === FOG.UNEXPLORED) continue;
        const t = sim.map.terrain[i];
        const ore = sim.map.ore[i];
        let col = '#274623';
        if (ore > 100) col = '#35dfff';
        else if (ore > 0) col = '#d4a628';
        else if (t === TERRAIN.WATER) col = '#1a497a';
        else if (t === TERRAIN.ROCK) col = '#4f4841';
        else if (t === TERRAIN.DIRT || t === TERRAIN.ROAD) col = '#5a503a';
        else if (t === TERRAIN.SHALLOW) col = '#7c7454';

        mctx.fillStyle = col;
        mctx.globalAlpha = f === FOG.VISIBLE ? (sim.radarOnline ? 1 : 0.72) : 0.42;
        mctx.fillRect(Math.floor(x * sx), Math.floor(y * sy), Math.ceil(sx), Math.ceil(sy));
      }
    }
    mctx.globalAlpha = 1;

    // Buildings & Strategic Landmarks
    for (const b of sim.buildings) {
      if (b.hp <= 0) continue;
      const fogVal = sim.map.fog[Math.floor(b.y) * MAP_W + Math.floor(b.x)];
      // Always reveal outer enemy fortresses as pulsing skull markers when Radar is online!
      const showFort = sim.radarOnline && b.anchorRole === 'fortress';
      if (b.team !== 'player' && fogVal === FOG.UNEXPLORED && !showFort) continue;
      if (b.team === 'player') mctx.fillStyle = sim.playerFaction === 'allies' ? '#4aa3ff' : '#ff4c4c';
      else if (b.team === 'enemy') mctx.fillStyle = '#ff2b2b';
      else mctx.fillStyle = BUILDINGS[b.type]?.isRelic ? '#54f6ff' : '#ffe052';

      const w = Math.max(3, Math.ceil(b.w * sx));
      const h = Math.max(3, Math.ceil(b.h * sy));
      mctx.fillRect(Math.round(b.tx * sx), Math.round(b.ty * sy), w, h);
    }

    // Units
    for (const u of sim.units) {
      if (u.hp <= 0) continue;
      const fogVal = sim.map.fog[Math.floor(u.y) * MAP_W + Math.floor(u.x)];
      if (u.team !== 'player' && fogVal !== FOG.VISIBLE) continue;
      mctx.fillStyle = u.team === 'player' ? (sim.playerFaction === 'allies' ? '#7ac2ff' : '#ff8a8a') : '#ff3d3d';
      mctx.fillRect(Math.round(u.x * sx) - 1, Math.round(u.y * sy) - 1, 2, 2);
    }

    // Wave warning pulses on minimap
    if (sim.warningSources?.length) {
      const r = 4 + 4 * Math.abs(Math.sin(timeSec * 6));
      mctx.strokeStyle = '#ff3b3b';
      mctx.lineWidth = 1.5;
      for (const s of sim.warningSources) {
        mctx.beginPath();
        mctx.arc(s.x * sx, s.y * sy, r, 0, Math.PI * 2);
        mctx.stroke();
      }
    }

    // Camera viewport box
    const scale = TILE_SIZE * this.zoom;
    const vx = this.camX * sx;
    const vy = this.camY * sy;
    const vw = (this.viewW / scale) * sx;
    const vh = (this.viewH / scale) * sy;
    mctx.strokeStyle = '#ffffff';
    mctx.lineWidth = 1.25;
    mctx.strokeRect(vx, vy, vw, vh);

    if (!sim.radarOnline) {
      mctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
      mctx.fillRect(0, mh - 16, mw, 16);
      mctx.font = 'bold 10px sans-serif';
      mctx.textAlign = 'center';
      mctx.fillStyle = '#ffd166';
      mctx.fillText('造雷达站解锁敌军要塞定位', mw / 2, mh - 4);
    }
  }
}
