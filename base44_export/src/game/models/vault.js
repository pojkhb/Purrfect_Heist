/* Purrfect Heist: Midnight Bites of Taiwan — models part 15: vault.js — the Moving Night-Snack Vault City (finale, spec chapter 16), 26 x 22 m.
   buildVault(THREE) -> { root, colliders, dyn, ring, zones, pipes, points, anchors, lights, parts, look, size, update(t) }
   World: x -13..13, z -11..11. A fictional city of vault boxes, trucks and folding racks. The boss plaza is a circle (centre 0,-0.5, radius 8.3).
     South-west: the entrance box and the power box (Tiny) behind the city gate.  South: a corridor closed by a second gate and a duct (Liquid);
     past it the lift (Giant) carries Miro over the plaza rail; a guard waits by the lift (lure it with Meow Projection).
     Plaza: phase 1 (west: pushable partition, control box), phase 2 (east: fan room reached by an inner pipe, two confiscation boxes,
     console C2), phase 3 (two light rigs, a shadow band, side lever, latching pedal, console C3, final lever). North: the vault door with 3 locks.
     East: the evacuation lane (4 short memory zones: brick alley, steam, wind, lanterns) to the bridge and the final box (south-east).
   ring: the plaza rail { cx, cz, r, boxes[] } — boxes are small colliders around the circle; ring.evacIdx lists the ones removed by the evacuation gate.
   dyn: 'gate1.gate' (city gate), 'gate2.gate' (corridor gate), 'vaultDoor.door', 'partition' (use parts.partitionAabb(k)), 'evacGate' (an ARRAY of
     ring boxes, blocking until the evacuation), 'bridge' (block it only after the planks are gone).
   zones: shadow (phase-3 band), light (the two rig beams), memory (evacuation zones Z1-Z4), steam (zone Z2), gapVoid (not walkable).
   parts: vaultDoor { setLock(i, open), setOpen }, gate1/gate2 { setOpen }, power { setOn }, lift { setRaise }, cage { setDown },
     partition (move it: parts.partitionSet(k), 0 = covering the control box, 1 = guide slot), confL/confR { setOpen, setSensor },
     fan { setDir, setSpin }, console2/console3 { setActive }, sideLever/finalLever { setLever }, pedal { setDown }, rigW/rigE { setOn },
     bridge { setOut(0..1) }, stove (zone Z2) { setSteam }, evacGate { setOpen }.
*/
import { kit, createCan } from './kit.js';
import { piece, place, NIGHT } from './scenery.js';
import './scenery_lukang.js';
import './scenery_anping.js';
import './scenery_shenkeng.js';
import './scenery_vault.js';

export function buildVault(THREE) {
  const K = kit(THREE), root = K.group(), colliders = [], dyn = {}, lights = [], ups = [], parts = {}, zones = { shadow: [], light: [], memory: [], steam: [], gapVoid: [] };
  const put = (kind, o, x, z, turns, y, name, noCol) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, root);
    if (!noCol) colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  const box = (x0, x1, z0, z1, y1) => ({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: 0, y1: y1 || 3 });
  const CX = 0, CZ = -0.5, R = 8.3, COLS = ['#5b6577', '#4b6d6c', '#6f5a7a', '#7a5a46', '#566a8a'];
  put('floor', { style: 'stone', w: 26, d: 22 }, 0, 0);
  put('plazaRing', { r: 8 }, CX, CZ);
  // boundary: stacked vault boxes
  [-10.83, -6.5, -2.17, 2.17, 6.5, 10.83].forEach((x, i) => { put('container', { w: 4.33, color: COLS[i % 5] }, x, -11.3, 0); put('container', { w: 4.33, color: COLS[(i + 2) % 5] }, x, 11.3, 2); });
  [-8.8, -4.4, 0, 4.4, 8.8].forEach((z, i) => { put('container', { w: 4.4, color: COLS[(i + 1) % 5] }, -13.3, z, 1); put('container', { w: 4.4, color: COLS[(i + 3) % 5] }, 13.3, z, 3); });
  put('truck', {}, -10.0, -6.5, 1);

  // ---- north: the vault (interior z -11..-9.75) ----
  put('container', { w: 5, d: 0.7, color: '#3f4756' }, -10.5, -9.4); put('container', { w: 5, d: 0.7, color: '#3f4756', mark: false }, -5.5, -9.4);
  put('container', { w: 5, d: 0.7, color: '#3f4756', mark: false }, 5.5, -9.4); put('container', { w: 5, d: 0.7, color: '#3f4756' }, 10.5, -9.4);
  put('vaultDoor', { wall: 6 }, 0, -9.4, 0, 0, 'vaultDoor');
  put('canRack', { w: 0.8, h: 0.5 }, 0, -10.4, 0, 0, 'canStand');
  [[-2.2, '#c9733a'], [-1.4, '#7fb3a8'], [1.4, '#d9a35a'], [2.2, '#b8a2c8']].forEach(([x, col]) => { const cn = createCan(THREE, { label: col }); cn.position.set(x, 0, -10.5); cn.scale.setScalar(1.3); root.add(cn); });

  // ---- the plaza rail (a ring of small colliders) and the boss cage ----
  const ringBoxes = [], N = 64, evacIdx = [];
  for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, x = CX + Math.cos(a) * R, z = CZ + Math.sin(a) * R; ringBoxes.push({ minX: x - 0.45, maxX: x + 0.45, minZ: z - 0.45, maxZ: z + 0.45, y0: 0, y1: 1.1 });
    if (a > Math.PI * 1.67 && a < Math.PI * 1.83) evacIdx.push(i);
    if (i % 2 === 0) { K.cyl(0.07, 1.1, '#c9a25a', x, 0.55, z, root); } }
  [0.45, 1.05].forEach(y => { const m = K.torus(R, 0.035, '#c9a25a', CX, y, CZ, root); m.rotation.x = Math.PI / 2; });
  colliders.push(...ringBoxes.filter((b, i) => !evacIdx.includes(i)));
  const evac = put('cityGate', { w: 2.6 }, CX + Math.cos(Math.PI * 1.75) * (R + 0.1), CZ + Math.sin(Math.PI * 1.75) * (R + 0.1), 1, 0, 'evacGate', true);
  evac.root.rotation.y = Math.PI * 0.75; delete dyn['evacGate.gate'];
  dyn.evacGate = evacIdx.map(i => ringBoxes[i]);                                                  // an array: block these until the evacuation
  put('container', { w: 5.6, color: '#566a8a' }, 6.8, 7.4, 2);                                     // closes the east lane from the south corridor
  const cage = put('cage', { r: R + 0.05 }, CX, CZ, 0, 0, 'cage', true);

  // ---- south-west: entrance area and city gate (gate 1) ----
  put('container', { w: 5.4, color: '#4b6d6c' }, -10.3, 4.0); put('container', { w: 4.4, color: '#566a8a' }, -7.6, 6.2, 1);
  put('cityGate', { w: 2.4 }, -7.6, 9.6, 1, 0, 'gate1');
  put('powerBox', {}, -12.4, 6.0, 1, 0, 'power');
  put('lanternPost', { light: 3 }, -12.6, 9.8, 1);
  // ---- south corridor: gate 2 + duct, the lift, the guard ----
  put('cityGate', { w: 1.9 }, 0, 9.25, 1, 0, 'gate2');
  put('duct', { len: 3.6 }, 0, 10.6, 0, 0, 'duct');
  put('lift', {}, 4.4, 9.6, 0, 0, 'lift');
  put('container', { w: 2.8, color: '#7a5a46' }, 9.0, 9.6, 1);
  put('lanternPost', { light: 3 }, 7.6, 10.6, 3);

  // ---- plaza phase 1 (west) ----
  const PA = -7.05, PB = -5.0, PZ = 1.2, part = put('partition', {}, PA, PZ, 0, 0, 'partitionPiece', true);
  parts.partitionSet = k => { part.root.position.x = PA + (PB - PA) * Math.min(1, Math.max(0, k)); };
  parts.partitionAabb = k => { const x = PA + (PB - PA) * k; return { minX: x - 0.25, maxX: x + 0.25, minZ: PZ - 1.2, maxZ: PZ + 1.2, y0: 0, y1: 2.1 }; };
  dyn.partition = parts.partitionAabb(0);
  put('controlBox', {}, -7.55, 1.2, 1, 0, 'control1');
  // ---- plaza phase 2 (east): fan room x 5.2..7.4, z -1.8..1.0 ----
  put('container', { w: 2.2, h: 2.2, color: '#566a8a', mark: false }, 6.3, -1.8); put('container', { w: 2.2, h: 2.2, color: '#566a8a' }, 6.3, 1.0, 2);
  put('container', { w: 2.8, h: 2.2, color: '#566a8a', mark: false }, 5.2, -0.4, 3); put('container', { w: 2.8, h: 2.2, color: '#566a8a', mark: false }, 7.4, -0.4, 1);
  put('pipeMouth', {}, 5.9, 1.31, 0, 0, 'pipeOut'); put('pipeMouth', {}, 6.6, 0.69, 2, 0, 'pipeIn');
  put('fanUnit', {}, 6.3, -1.0, 0, 0, 'fan');
  put('confBox', { label: '#7fb3a8' }, 4.2, -5.6, 0, 0, 'confL'); put('confBox', { label: '#d9a35a' }, -2.4, 5.6, 2, 0, 'confR');
  put('console', {}, 0, -4.4, 0, 0, 'console2');
  // ---- plaza phase 3 ----
  put('lightRig', {}, -5.4, 5.2, 2, 0, 'rigW'); put('lightRig', {}, 5.4, 5.2, 2, 0, 'rigE');
  zones.light.push(Object.assign({ id: 'rigW' }, box(-6.4, -4.4, -6.0, 4.6))); zones.light.push(Object.assign({ id: 'rigE' }, box(4.4, 6.4, -6.0, 4.6)));
  zones.shadow.push(Object.assign({ id: 'P3a' }, box(-4.1, -3.5, -7.6, 2.0))); zones.shadow.push(Object.assign({ id: 'P3b' }, box(-4.1, -2.0, -7.6, -7.0)));
  put('leverStand', {}, -6.6, -3.8, 1, 0, 'sideLever'); put('pedal', {}, -1.0, -6.4, 0, 0, 'pedal');
  put('console', {}, -2.8, -6.6, 0, 0, 'console3'); put('leverStand', {}, 1.6, -7.3, 0, 0, 'finalLever');
  put('crates', { n: 2, color: '#566a8a' }, -1.6, 2.6); put('crates', { n: 3, color: '#6f5a7a' }, 2.8, -2.2);

  // ---- east: evacuation lane with four short memory zones ----
  put('brickWall', { w: 3.5, h: 2.2 }, 10.4, -6.25, 1); put('brickWall', { w: 3.5, h: 2.2 }, 11.6, -6.25, 1);
  zones.memory.push(Object.assign({ id: 'Z1', name: 'Narrow alley' }, box(9.0, 13, -8.6, -4.5)));
  const st = put('steamStove', { w: 2.4, zoneD: 1.6 }, 12.55, -2.6, 3, 0, 'stove');
  zones.steam.push(box(10.5, 12.1, -3.8, -1.4, 1.8)); zones.memory.push(Object.assign({ id: 'Z2', name: 'Steam corridor' }, box(9.0, 13, -4.5, -1.0)));
  put('windFlags', {}, 12.2, 0.6, 0, 0, 'flags'); put('decoy', { label: '豆腐' }, 12.4, 2.2, 3);
  zones.memory.push(Object.assign({ id: 'Z3', name: 'Wind path' }, box(9.0, 13, -1.0, 3.0)));
  put('lanternString', { len: 3.4, n: 4, light: 3 }, 12.4, 5.0, 1); zones.shadow.push(Object.assign({ id: 'Z4band' }, box(9.4, 10.2, 3.2, 7.6)));
  zones.memory.push(Object.assign({ id: 'Z4', name: 'Lantern terrace' }, box(9.0, 13, 3.0, 7.8)));
  // the gap and the bridge to the final box
  [[9.6, 1.2], [12.4, 1.2]].forEach(([x, w]) => { colliders.push(box(x - w / 2, x + w / 2, 8.0, 9.6, 3)); zones.gapVoid.push(box(x - w / 2, x + w / 2, 8.0, 9.6, 3)); });
  K.rbox(3.8, 0.04, 1.6, 0.01, '#14161c', 11.0, 0.01, 8.8, root).castShadow = false;
  const br = put('bridgePlanks', { len: 1.6, n: 5 }, 11.0, 8.8, 0, 0, 'bridge'); dyn.bridge = box(10.2, 11.8, 8.0, 9.6, 3);   // block only once the planks are gone
  zones.gapVoid.push(box(10.2, 11.8, 8.0, 9.6, 3));

  const W = n => parts[n].world.points;
  const ang = Math.PI * 1.75;
  const points = {
    spawn: [-10.2, 0, 9.0], box: [-11.2, 0, 9.6], finalBox: [11.6, 0, 10.3], mainCan: W('canStand').can, vaultFront: W('vaultDoor').front, vaultInside: W('vaultDoor').inside,
    powerHatch: W('power').hatch, ductA: W('duct').a, ductB: W('duct').b, gateSwitch: [2.6, 0, 9.3], liftPad: W('lift').pad, liftButton: W('lift').button, liftLanding: [3.7, 0, 5.3],
    guardStart: [6.2, 0, 9.0], lureSpot: [8.0, 0, 10.2], bossStart: [CX, 0, CZ], partitionA: [PA, 0, PZ], partitionB: [PB, 0, PZ], controlHatch: W('control1').hatch,
    pipeOut: W('pipeOut').flow, pipeIn: W('pipeIn').flow, fanUse: W('fan').use, confL: W('confL').check, confR: W('confR').check, console2: W('console2').use,
    meowTarget: [4.6, 0, 1.8], sideLever: W('sideLever').use, pedal: W('pedal').pad, console3: W('console3').use, finalLever: W('finalLever').use,
    evacGate: [CX + Math.cos(ang) * R, 0, CZ + Math.sin(ang) * R], bridgeStart: [11.0, 0, 7.6], bridgeEnd: [11.0, 0, 10.0],
    F0: [-10.2, 0, 9.0], F1: [3.7, 0, 5.3], phase1: [-3.0, 0, 3.0], phase2: [2.0, 0, 3.4], phase3: [0, 0, 4.4], evacStart: [0, 0, -7.8]
  };
  const anchors = [
    { id: 'A', pair: 'B', position: [-6.4, 0, 3.0], forward: [1, 0, 0], landing: [-5.95, 3.0] },
    { id: 'B', pair: 'A', position: [-5.2, 0, -4.4], forward: [1, 0, 0], landing: [-4.75, -4.4] },
    { id: 'C', pair: 'D', position: [6.4, 0, 3.0], forward: [-1, 0, 0], landing: [5.95, 3.0] },
    { id: 'D', pair: 'C', position: [5.0, 0, -4.4], forward: [-1, 0, 0], landing: [4.55, -4.4] }
  ];
  const pipes = [{ id: 'duct', a: points.ductA, b: points.ductB }, { id: 'fanPipe', a: points.pipeOut, b: points.pipeIn }];
  const look = Object.assign({}, NIGHT, { sky: '#9fb0cc', ground: '#3a4458', hemi: 0.8, sun: '#c6d2f0', sunI: 0.9, bg: '#1b2232', fog: ['#1b2232', 14, 40] });
  return { root, colliders, dyn, ring: { cx: CX, cz: CZ, r: R, boxes: ringBoxes, evacIdx }, zones, pipes, points, anchors, lights, parts, look, size: [26, 22], update(t) { ups.forEach(f => f(t)); } };
}
