#!/usr/bin/env node
// Automated verification for Red Alert: Frontier assets, worldgen, simulation, waves, and save/load.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { generateWorld } from '../src/worldgen.js';
import { buildBlockedGrid, findPath } from '../src/pathfinding.js';
import { GameSimulation } from '../src/simulation.js';
import { getActiveEnemySources } from '../src/waves.js';
import { serializeSimulation } from '../src/save.js';
import { MAP_W } from '../src/config.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const EXTRACTED = path.join(ROOT, 'assets', 'extracted');

function pass(msg) { console.log(`  [PASS] ${msg}`); }

console.log('=== 1. Verifying Extracted Red Alert 1 Assets ===');
const manifestPath = path.join(EXTRACTED, 'manifest.json');
assert.ok(fs.existsSync(manifestPath), 'manifest.json must exist');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));

// Verify terrain atlas
const terrainFile = path.join(EXTRACTED, manifest.terrain.file);
assert.ok(fs.existsSync(terrainFile) && fs.statSync(terrainFile).size > 2000, 'terrain.png valid');
assert.ok(manifest.terrain.totalTiles >= 30, `expected >= 30 terrain tiles, got ${manifest.terrain.totalTiles}`);

// Verify critical sprites exist on disk with valid PNG header
const criticalSprites = [
  'fact', 'powr', 'apwr', 'proc', 'tent', 'barr', 'weap', 'dome', 'fcom',
  'brik', 'pbox', 'gun', 'ftur', 'tsla', 'oil', 'relic', 'wcrate',
  'e1', 'e2', 'e3', 'dog', 'e7', 'mcv', 'harv', 'jeep', '1tnk', '2tnk', '3tnk', '4tnk', 'v2rl',
  'gold01', 'gem01', 'fball1', 'atomsfx', 'badr',
];
for (const key of criticalSprites) {
  const sp = manifest.sprites[key];
  assert.ok(sp, `Missing sprite '${key}' in manifest`);
  assert.ok(sp.frames >= 1 && sp.w > 0 && sp.h > 0, `Invalid dims for '${key}'`);
  for (const [variant, rel] of Object.entries(sp.files)) {
    const fp = path.join(EXTRACTED, rel);
    assert.ok(fs.existsSync(fp), `Missing PNG ${rel}`);
    const buf = fs.readFileSync(fp);
    assert.equal(buf.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${rel} must be valid PNG`);
  }
}
pass(`All ${criticalSprites.length} critical RA1 sprite sheets (with faction remaps) verified`);

// Verify sidebar icons
const criticalIcons = ['powr', 'proc', 'tent', 'weap', 'dome', 'fcom', 'brik', 'tsla', '4tnk', 'e7', 'v2rl', 'airstrike', 'nuke'];
for (const key of criticalIcons) {
  const ic = manifest.icons[key];
  assert.ok(ic && fs.existsSync(path.join(EXTRACTED, ic.file)), `Missing icon '${key}'`);
}
pass(`All ${criticalIcons.length} sidebar cameo icons verified`);

// Verify EVA & SFX audio
const criticalAudio = [
  'eva_construction_complete', 'eva_building', 'eva_unit_ready', 'eva_low_power',
  'eva_enemy_approaching', 'eva_mission_accomplished', 'sfx_tesla', 'sfx_cannon1', 'sfx_kaboom_big',
];
for (const key of criticalAudio) {
  const au = manifest.audio[key];
  assert.ok(au && fs.existsSync(path.join(EXTRACTED, au.file)), `Missing audio '${key}'`);
  assert.ok(fs.statSync(path.join(EXTRACTED, au.file)).size > 500, `Audio '${key}' too small`);
}
pass(`All ${criticalAudio.length} critical RA1 EVA/SFX WAV files verified`);

console.log('\n=== 2. Verifying Random Seed 96x96 Frontier World Generation & Pathfinding ===');
for (const preset of ['oasis_basin', 'twin_rivers']) {
  for (const seed of [1001, 202701, 987654]) {
    const world = generateWorld(preset, seed);
    assert.equal(world.fortresses.length, 4, '4 fortresses');
    assert.equal(world.outposts.length, 4, '4 outposts');
    assert.equal(world.relics.length, 4, '4 relics');
    assert.equal(world.oils.length, 6, '6 oils');
    const blocked = buildBlockedGrid(world, []);
    const sx = world.playerSpawn.x + 1;
    const sy = world.playerSpawn.y + 1;
    for (const anchor of [...world.fortresses, ...world.outposts, ...world.relics, ...world.oils]) {
      const p = findPath(blocked, sx, sy, anchor.x, anchor.y, 6000);
      assert.ok(p.length > 0, `Unreachable ${anchor.id} in ${preset}:${seed}`);
    }
  }
}
pass('Both presets (oasis_basin & twin_rivers) × 3 seeds 100% path-connected to all 18 anchors');

console.log('\n=== 3. Verifying Simulation Loop (Build, Harvest, Outpost, Relic, Waves, Save/Load) ===');
const sim = new GameSimulation({ faction: 'allies', presetId: 'oasis_basin', difficultyId: 'normal', seed: 202701 });
assert.equal(sim.credits, 4000);
assert.equal(getActiveEnemySources(sim).fortresses.length, 4);
assert.equal(getActiveEnemySources(sim).outposts.length, 4);

// Build Power Plant
assert.ok(sim.startBuilding('powr'), 'start Power Plant');
for (let i = 0; i < 140; i++) sim.tick(0.05); // 7 seconds
assert.ok(sim.buildQueue?.ready, 'Power Plant should finish building');

// Find a valid spot near Construction Yard
const ps = sim.map.playerSpawn;
let placedPowr = false;
for (let dy = -6; dy <= 6 && !placedPowr; dy++) {
  for (let dx = -6; dx <= 6 && !placedPowr; dx++) {
    if (sim.canPlaceBuilding('powr', ps.x + dx, ps.y + dy)) {
      placedPowr = sim.placeReadyBuilding(ps.x + dx, ps.y + dy);
    }
  }
}
assert.ok(placedPowr, 'Power Plant placed successfully');
assert.ok(sim.powerProduced >= 125, `Power should increase to >=125, got ${sim.powerProduced}`);
pass('Construction queue & power grid verified');

// Build Ore Refinery and verify Harvester spawns & harvests
assert.ok(sim.startBuilding('proc'), 'start Refinery');
for (let i = 0; i < 260; i++) sim.tick(0.05); // 13s
assert.ok(sim.buildQueue?.ready, 'Refinery ready');
let placedProc = false;
for (let dy = -8; dy <= 8 && !placedProc; dy++) {
  for (let dx = -8; dx <= 8 && !placedProc; dx++) {
    if (sim.canPlaceBuilding('proc', ps.x + dx, ps.y + dy)) {
      placedProc = sim.placeReadyBuilding(ps.x + dx, ps.y + dy);
    }
  }
}
assert.ok(placedProc, 'Refinery placed');
const harv = sim.units.find((u) => u.team === 'player' && u.type === 'harv');
assert.ok(harv, 'Refinery spawns free Harvester');
// Advance 45 seconds so harvester mines and returns credits
const creditsBeforeMine = sim.credits;
for (let i = 0; i < 900; i++) sim.tick(0.05);
assert.ok(sim.credits > creditsBeforeMine || harv.cargo > 0, 'Harvester actively mining ore');
pass(`Ore Refinery + automated Harvester loop verified (cargo=${harv.cargo}, credits=${Math.floor(sim.credits)})`);

// Wall placement test
let placedWall = false;
for (let dy = -5; dy <= 5 && !placedWall; dy++) {
  for (let dx = -5; dx <= 5 && !placedWall; dx++) {
    if (sim.placeWallTile(ps.x + dx, ps.y + dy)) placedWall = true;
  }
}
assert.ok(placedWall, 'Instant wall placement works');
pass('Concrete wall placement verified');

// Tech Relic unlock cross-faction Tesla Coil & Mammoth Tank + Superweapons
sim.chooseRelicPerk('tesla_mammoth');
assert.ok(sim.unlockedPerks.has('tesla_mammoth'), 'Cross-faction Tesla/Mammoth unlocked');
sim.chooseRelicPerk('nuke_auth');
sim.superweapons.nuke.cooldown = 0;
assert.ok(sim.triggerSuperweapon('nuke', 20, 20), 'Nuke superweapon launches cleanly');
for (let i = 0; i < 65; i++) sim.tick(0.05);
assert.ok(sim.effects.some((e) => e.sprite === 'atomsfx'), 'Nuclear mushroom cloud spawned');
pass('Tech Relic cross-faction unlock & Nuclear Strike verified');

// Save & Load round-trip
const saved = serializeSimulation(sim, 'verify-test');
const restored = new GameSimulation({ savePayload: saved });
assert.equal(Math.floor(restored.credits), Math.floor(sim.credits));
assert.equal(restored.waveNumber, sim.waveNumber);
assert.equal(restored.buildings.length, sim.buildings.filter((b) => b.hp > 0).length);
assert.ok(restored.unlockedPerks.has('tesla_mammoth'));
assert.ok(restored.superweapons.nuke.unlocked);
pass('Save / Load full world state round-trip verified');

// Wave launch + Fortress destruction victory + Endless transition
sim.waveCountdown = 36;
sim.waveWarned = false;
for (let i = 0; i < 40; i++) sim.tick(0.05); // 2s -> enters 35s warning
assert.ok(sim.waveWarned && sim.warningSources.length > 0, 'Wave advance direction warning triggers');
sim.waveCountdown = 0.05;
sim.tick(0.05);
assert.equal(sim.waveNumber, 1, 'Wave 1 launched');

for (const b of sim.buildings) {
  if (b.team === 'enemy' && b.anchorRole === 'fortress') b.hp = 0;
}
sim.tick(0.05);
assert.ok(sim.victoryTriggered, 'Destroying all 4 fortresses triggers campaign victory');
sim.continueEndless();
assert.ok(sim.endlessMode && !sim.paused, 'Seamless transition into Endless Frontier mode works');
pass('Wave warning/launch, 4-Fortress Victory, and Endless mode verified');

console.log('\nALL VERIFICATION CHECKS PASSED!');
