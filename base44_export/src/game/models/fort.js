/* Purrfect Heist: Midnight Bites of Taiwan — models part 18: fort.js — "The Golden Fort", the finale (boss) level, 50 x 46 m.
   buildFort(THREE) -> { root, colliders, dyn, ring, zones, pipes, points, anchors, patrols, lights, parts, look, size, merged, update(t) }
   World: x -25..25, z -23..23 (north = -Z). A dream of an old brick fort with a moat; not a survey of the real site. The mechanisms are invented.
   OUTSIDE (all abilities are unlocked: Normal, Tiny, Giant, Liquid, Shadow, Cat Seam, meow):
     The start box B1 is south of the bridge. A ring path runs around the moat. Three mechanisms open the gate G1 (parts.gate.setOpen, dyn 'gate.gate'):
       M1 west: a pressure platform only a Giant cat is heavy enough for (points.m1Pad; parts.m1.setDown(0..1)).
       M2 north-west: a gearbox with a Tiny hatch (points.m2Hatch; parts.m2.setOn(true)).
       M3 east: the wind console inside a closed booth; the only way in is the drain pipe (pipes 'm3pipe'), E at points.m3Use (parts.m3.setActive/setDir).
     Supplies: energy snacks C1 (south-west stall) and C2 (south-east bench) refill wonder (points.energyC1 / energyC2).
     Interactions: I1 towel over the west path (points.towelRope / towelDrop), I2 wind chimes over the east path (points.chimeUse, parts.chime.ring),
       I3 a crate a Giant can push for cover (parts.cover.setSlot 0..1, blocker parts.cover.aabb(k)).
     Dogs: ashou (sight, the west path), bibi (sniff, the north and east paths), lulu (searchlight, the south-east path, starts once the gate opens).
   INSIDE (the boss plaza x -10..10, z -11..9, the Warden starts at points.bossStart; B2 checkpoint just inside the gate):
     Same names as the old vault arena so the boss code carries over:
     phase 1 (west, F1 "lure the pounce, the mirror unlocks"): the mirror panel (parts.partitionSet(k), blocker parts.partitionAabb(k), slot A covers
       the control box, slot B sits in the lunge path), control box hatch (points.controlHatch).
     phase 2 (north-east, F2 "turn the wind, scent bait"): the fan nook behind a wall, reached by pipes 'fanPipe' (pipeOut -> pipeIn), fan (points.fanUse,
       parts.fan.setDir/setSpin), confL / confR boxes, console2.
     phase 3 (north-west, F3 "swap light and shadow, break the seal"): light rigs rigW / rigE (zones.light), shadow bands P3a / P3b (zones.shadow),
       sideLever, pedal, console3, finalLever, meowTarget.
     C3: the last can under the glass dome in the north wall niche (parts.vaultDoor = the dome: setLock(i, open), setOpen; dyn 'vaultDoor.door').
     Seams: S1a <-> S1b on the west wall, S2a <-> S2b on the east wall (each pair under 8 m).
   ring: kept for old code (no plaza rail in this level: boxes is empty).
*/
import { kit } from './kit.js';
import { piece, place, NIGHT } from './scenery.js';
import './scenery_lukang.js';
import './scenery_anping.js';
import './scenery_shenkeng.js';
import './scenery_jiufen.js';
import './scenery_vault.js';
import { mergeStatic } from './scenery_tw.js';

export function buildFort(THREE) {
  const K = kit(THREE), root = K.group(), stat = K.group(0, 0, 0, root), colliders = [], dyn = {}, lights = [], ups = [], parts = {};
  const zones = { shadow: [], light: [], water: [] };
  const add = (parent, kind, o, x, z, turns, y, name, noCol) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, parent);
    if (!noCol) colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  const put = (...a) => add(root, ...a), putS = (...a) => add(stat, ...a);
  const box = (x0, x1, z0, z1, y1) => ({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: 0, y1: y1 || 3 });
  const tint = (style, w, d, x, z, t) => putS('floorTint', { style, w, d, tint: t, y: 0.004 }, x, z, 0, 0, null, true);

  // ---------- ground: grass, the outer ring path, the plaza ----------
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), K.mat('#4a6a42')); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.01; ground.receiveShadow = true; stat.add(ground);
  tint('pave', 4, 43, -21, 0, '#c9b49a'); tint('pave', 4, 43, 21, 0, '#c9b49a'); tint('pave', 38, 3, 0, -21.5, '#c9b49a'); tint('pave', 38, 5, 0, 20.5, '#c9b49a');
  tint('stone', 20, 20, 0, -1, '#e8dcc8'); tint('stone', 21, 2.5, 0, 13.25, '#d8ccb8');
  putS('hillBackdrop', { colors: ['#1e2c34', '#2a3b46'], moon: [-26, 32, -52], lights: 90 }, 0, 0, 0, 0, null, true);
  for (let i = 0; i < 12; i++) { putS('tree', { s: 1.3, seed: 500 + i, col: false }, -24.4, -21 + i * 3.8, 0, 0, null, true); putS('tree', { s: 1.3, seed: 520 + i, col: false }, 24.6, -21 + i * 3.8, 0, 0, null, true); }
  for (let i = 0; i < 12; i++) { putS('tree', { s: 1.3, seed: 540 + i, col: false }, -22 + i * 4, -24.2, 0, 0, null, true); putS('tree', { s: 1.3, seed: 560 + i, col: false }, -22 + i * 4, 24.2, 0, 0, null, true); }
  [[-25.6, -23.4, -23.6, 23.6], [23.4, 25.6, -23.6, -6.2], [23.4, 25.6, -1.8, 23.6], [-25.6, 25.6, -23.6, -23.05], [-25.6, 25.6, 23.05, 23.6]].forEach(b => colliders.push(box(...b, 4)));

  // ---------- the fort: ramparts, corner bastions, the gatehouse, the north niche ----------
  putS('fortWall', { len: 10.3, t: 3 }, -7.85, 10.5); putS('fortWall', { len: 10.3, t: 3 }, 7.85, 10.5);
  putS('fortWall', { len: 10.8, t: 3 }, -7.6, -12.5, 2); putS('fortWall', { len: 10.8, t: 3 }, 7.6, -12.5, 2); putS('fortWall', { len: 4.4, t: 0.8, h: 3.2 }, 0, -13.6, 2);
  putS('fortWall', { len: 20, t: 3 }, -11.5, -1, 3); putS('fortWall', { len: 20, t: 3 }, 11.5, -1, 1);
  [[-13, -14], [13, -14], [-13, 12], [13, 12]].forEach(([x, z]) => putS('bastion', { s: 5 }, x, z));
  putS('gatehouse', { w: 5.4, gap: 2.2, t: 3.2 }, 0, 10.5); put('cityGate', { w: 2.2 }, 0, 10.5, 0, 0, 'gate');
  [[-1.9, 3, 12.12], [1.9, 0, 12.12], [-5.2, 1, 12.02], [5.2, 2, 12.02], [-9.6, 0, 12.02], [9.6, 3, 12.02]].forEach(([x, d, z]) => putS('poster', { design: d, y: 1.55, size: 1.3 }, x, z));
  // ---------- the moat (and the water under the bridge) ----------
  putS('moat', { w: 38, d: 3.5, seed: 71 }, 0, -18.25); putS('moat', { w: 17.4, d: 3.5, seed: 72 }, -10.3, 16.25); putS('moat', { w: 17.4, d: 3.5, seed: 73 }, 10.3, 16.25);
  putS('moat', { w: 3.2, d: 3.5, seed: 74, rims: false }, 0, 16.25, 0, 0, null, true); putS('moat', { w: 3.5, d: 31, seed: 75 }, -17.25, -1); putS('moat', { w: 3.5, d: 31, seed: 76 }, 17.25, -1);
  zones.water.push(box(-19, 19, -20, -16.5, 0.6), box(-19, -15.5, -16.5, 14.5, 0.6), box(15.5, 19, -16.5, 14.5, 0.6), box(-19, -1.6, 14.5, 18, 0.6), box(1.6, 19, 14.5, 18, 0.6));
  putS('bridge', { w: 3.2, len: 3.6 }, 0, 16.25);
  // the closed strips between the ramparts and the moat
  [[-15.5, -13, -11.5, 9.5], [13, 15.5, -11.5, 9.5], [-10.5, 10.5, -16.5, -14]].forEach(b => colliders.push(box(...b)));

  // ---------- outside: start, mechanisms, supplies, interactions ----------
  putS('lanternPost', { light: 3 }, 3.4, 21.8, 3);
  putS('signBoard', { text: 'GOLDEN FORT|#2e2024|#f2c14e', w: 1.4, h: 0.4, y: 0.9 }, -2.6, 19.4, 0);
  const m1 = put('pressPlatform', { s: 1.8 }, -22.8, 1.0, 1, 0, 'm1'); putS('lanternPost', { light: 3 }, -22.8, -2.6, 1);
  const m2 = put('gearbox', {}, -12.0, -22.4, 0, 0, 'm2'); putS('lanternPost', { light: 3 }, -15.2, -22.6, 0);
  putS('brickWall', { w: 2.0, h: 2.4 }, 24.0, -6.0); putS('brickWall', { w: 2.0, h: 2.4 }, 24.0, -2.0); putS('brickWall', { w: 4.2, h: 2.4 }, 23.0, -4.0, 1);
  put('pipeMouth', {}, 22.84, -4.0, 3, 0, 'm3a'); put('pipeMouth', {}, 23.16, -4.0, 1, 0, 'm3b');
  const m3 = put('windConsole', {}, 24.3, -4.0, 3, 0, 'm3'); putS('wallSign', { text: 'WIND CONTROL|#2F4A6B|#f6e7c8', w: 1.6, h: 0.36 }, 22.86, -4.0, 3, 2.0);
  putS('nightStall', { sign: 'ENERGY SNACKS|#f2c14e|#5a3422', goods: 'balls', seed: 81 }, -22.6, 15.0, 1, 0, 'c1Stall');
  putS('bench', { len: 1.8 }, 21.8, 15.2, 3); putS('parasolTable', { seed: 83 }, 22.2, 18.2);
  put('towelRail', { len: 2.6 }, -21.1, -8.0, 0, 0, 'towelRail');
  put('windChime', { w: 2.4, h: 2.6 }, 21.0, -12.0, 0, 0, 'chime');
  const VA = 6.5, VB = 8.5, VX = -22.3, cov = put('heavyCrate', { s: 1.2 }, VX, VA, 0, 0, 'coverPiece', true);
  parts.cover = { setSlot(k) { cov.root.position.z = VA + (VB - VA) * Math.min(1, Math.max(0, k)); },
    aabb(k) { const z = VA + (VB - VA) * k; return { minX: VX - 0.6, maxX: VX + 0.6, minZ: z - 0.6, maxZ: z + 0.6, y0: 0, y1: 1.2 }; } };
  dyn.cover = parts.cover.aabb(0);
  putS('crates', { n: 2, color: '#6f6a62' }, -22.8, -14.4); putS('crates', { n: 3 }, 22.6, 6.2); putS('cannon', {}, -6.4, 19.0); putS('cannon', {}, 6.4, 19.0);

  // ---------- inside: the boss plaza ----------
  putS('lanternPost', { light: 3 }, -8.8, 7.8, 1); putS('lanternPost', { light: 3 }, 8.8, 7.8, 3);
  // phase 1 (west): the mirror panel and the control box
  const PA = -8.95, PB = -6.0, PZ = -1.0, mir = put('mirrorPanel', {}, PA, PZ, 0, 0, 'mirror', true);
  parts.partitionSet = k => { mir.root.position.x = PA + (PB - PA) * Math.min(1, Math.max(0, k)); };
  parts.partitionAabb = k => { const x = PA + (PB - PA) * k; return { minX: x - 0.15, maxX: x + 0.15, minZ: PZ - 1.25, maxZ: PZ + 1.25, y0: 0, y1: 2.2 }; };
  dyn.partition = parts.partitionAabb(0);
  putS('controlBox', {}, -9.55, PZ, 1, 0, 'control1');
  // phase 2 (north-east): the fan nook (x 5.6..10, z -11..-6.5) reached only by the pipe
  putS('brickWall', { w: 4.4, h: 2.2 }, 7.8, -6.5); putS('brickWall', { w: 4.5, h: 2.2 }, 5.6, -8.75, 1);
  put('pipeMouth', {}, 7.4, -6.34, 0, 0, 'pipeOut'); put('pipeMouth', {}, 7.4, -6.66, 2, 0, 'pipeIn');
  put('fanUnit', {}, 8.8, -9.4, 3, 0, 'fan');
  put('confBox', { label: '#7fb3a8' }, -3.0, -8.4, 0, 0, 'confL'); put('confBox', { label: '#d9a35a' }, 3.0, 5.8, 2, 0, 'confR');
  put('console', {}, 0, -6.0, 0, 0, 'console2');
  // phase 3 (north-west): light rigs, shadow bands, side lever, pedal, console 3, final lever
  put('lightRig', {}, -6.2, 6.0, 2, 0, 'rigW'); put('lightRig', {}, 6.2, 6.0, 2, 0, 'rigE');
  zones.light.push(Object.assign({ id: 'rigW' }, box(-7.2, -5.2, -10.6, 5.4)), Object.assign({ id: 'rigE' }, box(5.2, 7.2, -6.4, 5.4)));
  zones.shadow.push(Object.assign({ id: 'P3a' }, box(-4.4, -3.8, -10.6, 2.4)), Object.assign({ id: 'P3b' }, box(-4.4, -2.2, -10.6, -10.0)));
  put('leverStand', {}, -9.4, -7.0, 1, 0, 'sideLever'); put('pedal', {}, -1.4, -9.2, 0, 0, 'pedal');
  put('console', {}, -3.2, -10.2, 0, 0, 'console3'); put('leverStand', {}, 3.4, -10.4, 0, 0, 'finalLever');
  putS('crates', { n: 2, color: '#566a8a' }, -3.6, 3.2); putS('crates', { n: 3, color: '#6f5a7a' }, 3.8, -3.0); putS('crates', { n: 2 }, -6.8, -6.0);
  // C3: the glass dome in the north niche (it is "vaultDoor" for the old code)
  put('glassDome', { r: 1.0 }, 0, -12.2, 0, 0, 'vaultDoor');
  putS('lanternString', { len: 4.2, n: 4, h: 3.0 }, 0, -11.1, 0, 0, null, true);

  const merged = mergeStatic(THREE, stat);
  const W = n => parts[n].world.points;
  const points = {
    spawn: [1.4, 0, 20.0], box: [0, 0, 20.6], gateFront: [0, 0, 13.0], gateInside: [0, 0, 8.2],
    m1Pad: W('m1').pad, m1Use: W('m1').use, m2Hatch: W('m2').hatch, m3PipeA: W('m3a').flow, m3PipeB: W('m3b').flow, m3Use: W('m3').use,
    energyC1: W('c1Stall').counter, energyC2: [21.8, 0.47, 15.2], towelRope: W('towelRail').rope, towelDrop: W('towelRail').drop, chimeUse: W('chime').use,
    coverPush: [VX, 0, VA - 1.2], coverSlotA: [VX, 0, VA], coverSlotB: [VX, 0, VB],
    bossStart: [0, 0, -2.0], partitionA: [PA, 0, PZ], partitionB: [PB, 0, PZ], controlHatch: W('control1').hatch,
    pipeOut: W('pipeOut').flow, pipeIn: W('pipeIn').flow, fanUse: W('fan').use, confL: W('confL').check, confR: W('confR').check, console2: W('console2').use,
    meowTarget: [4.8, 0, 2.2], sideLever: W('sideLever').use, pedal: W('pedal').pad, console3: W('console3').use, finalLever: W('finalLever').use,
    mainCan: W('vaultDoor').can, vaultFront: W('vaultDoor').front,
    ashouStart: [-21.0, 0, 14.0], bibiStart: [-8.0, 0, -21.2], luluStart: [4.0, 0, 20.4],
    F0: [1.4, 0, 20.0], F1: [0, 0, 7.4], phase1: [-3.0, 0, 5.4], phase2: [3.0, 0, 5.4], phase3: [0, 0, 6.2],
    cpWest: [-20.2, 0, -3.0], cpNorth: [-4.0, 0, -21.0], cpEast: [20.4, 0, 2.0]
  };
  const pipes = [{ id: 'm3pipe', a: points.m3PipeA, b: points.m3PipeB }, { id: 'fanPipe', a: points.pipeOut, b: points.pipeIn }];
  const anchors = [
    { id: 'S1a', pair: 'S1b', position: [-9.95, 0, 3.2], forward: [1, 0, 0], landing: [-9.5, 3.2] },
    { id: 'S1b', pair: 'S1a', position: [-9.95, 0, -4.6], forward: [1, 0, 0], landing: [-9.5, -4.6] },
    { id: 'S2a', pair: 'S2b', position: [9.95, 0, 3.2], forward: [-1, 0, 0], landing: [9.5, 3.2] },
    { id: 'S2b', pair: 'S2a', position: [9.95, 0, -4.6], forward: [-1, 0, 0], landing: [9.5, -4.6] }
  ];
  const patrols = {
    ashou: [[-21.0, 14.0], [-21.0, -17.8], [-20.4, -17.8], [-20.4, 14.0]],
    bibi: [[-8.0, -21.2], [21.2, -21.2], [21.2, -8.0], [20.6, -8.0], [20.6, -20.6], [-8.0, -20.6]],
    lulu: [[4.0, 20.4], [20.8, 20.4], [20.8, 10.0], [20.2, 10.0], [20.2, 21.0], [4.0, 21.0]]
  };
  const ring = { cx: 0, cz: -1, r: 9.5, boxes: [], evacIdx: [] };
  const look = Object.assign({}, NIGHT, { sky: '#b8b0c8', ground: '#3c4a3c', hemi: 0.8, sun: '#d6d0e6', sunI: 0.8, bg: '#1e2436', fog: ['#1e2436', 20, 75] });
  return { root, colliders, dyn, ring, zones, pipes, points, anchors, patrols, lights, parts, look, size: [50, 46], merged, update(t) { ups.forEach(f => f(t)); } };
}
