/* Purrfect Heist: Midnight Bites of Taiwan — models part 11: shenkeng.js — the Shenkeng Scent Maze set (spec chapter 14), 20 x 14 m.
   buildShenkeng(THREE) -> { root, colliders, dyn, zones, scent, pipes, points, anchors, patrols, lights, parts, look, size, update(t) }
   World: x -10..10 (west..east), z -7..7 (north..south). Original dark-wood street, not a survey of a real street or shop.
     North: the main can under the exhaust hood (west) | crates (centre) | the valve room (east): the wind valve hides behind a big barrel.
     Middle: the tofu stall and the west decoy (west) | the wooden arcade where the street forks (centre) | the drain outlet and the east decoy (east).
     South: the box and the canal with two bridges (west) | snack tables (centre) | the closed side yard with the fan (east).
   zones: windW, windE (wind areas), under (the arcade), water (canal, not walkable).
   scent: the event graph for the scent can — { windNode, decoyW, decoyE }: with the fan ON, a scent pulse goes source -> windNode -> the decoy
          chosen by the valve (lever 0 = west, 1 = east); with the fan OFF it stays at the source.
   pipes: liquid flow pipes P1 (box side <-> side yard) and P2 (can corner <-> valve room) { id, a, b } (enter with E as Liquid).
   parts: valve { setLever(0..1) }, fan { setSpin(on) }, barrel { setSlot(0..1), aabb(k) }, flagsW/flagsE { setWind(dx, dz, on) }.
   dyn: 'barrel' -> parts.barrel.aabb(k) (slot 0 hides the valve, slot 1 shows it; only Giant can push it).
   anchors S1-S3, points (spawn, box, mainCan, valveLever, fanSwitch, barrelPush, decoyW, decoyE, windNode, bowl, S0/S1/S2, dog starts).
*/
import { kit } from './kit.js';
import { piece, place, NIGHT } from './scenery.js';
import './scenery_lukang.js';
import './scenery_shenkeng.js';

export function buildShenkeng(THREE) {
  const K = kit(THREE), root = K.group(), colliders = [], dyn = {}, lights = [], ups = [], parts = {}, zones = { windW: [], windE: [], under: [], water: [] };
  const put = (kind, o, x, z, turns, y, name, noCol) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, root);
    if (!noCol) colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  const box = (x0, x1, z0, z1, y1) => ({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: 0, y1: y1 || 3 });
  put('floor', { style: 'stone', w: 20, d: 14 }, 0, 0);
  put('floor', { style: 'planks', w: 6, d: 2.6, y: 0.004 }, 0.5, -1.2);
  // dark-wood houses around the street
  [-8, -4, 0, 4, 8].forEach((x, i) => put('woodHouse', { w: 4, h: 3.6 + (i % 2) * 0.4, seed: 81 + i, door: i !== 0 && i !== 4 }, x, -7.15, 0));
  [-8, -4, 0, 4, 8].forEach((x, i) => put('woodHouse', { w: 4, h: 3.5 + (i % 3) * 0.3, seed: 91 + i, door: i !== 4 }, x, 7.15, 2));
  [-5.25, -1.75, 1.75, 5.25].forEach((z, i) => put('woodHouse', { w: 3.5, h: 3.7, seed: 101 + i, door: i !== 1 }, -10.15, z, 1));
  [-5.25, -1.75, 1.75, 5.25].forEach((z, i) => put('woodHouse', { w: 3.5, h: 3.5, seed: 111 + i, door: i !== 1 && i !== 3 }, 10.15, z, 3));
  put('bowlWindow', {}, -9.98, -1.6, 1, 0, 'bowlWindow');

  // ---- north: can corner | crates | valve room ----
  put('canRack', { w: 0.8, h: 0.5 }, -5.6, -6.2, 0, 0, 'canStand');
  put('exhaustHood', {}, -5.6, -6.0);
  put('plasterWall', { w: 2.8, h: 2.4, color: '#bdb6ab', base: '#6f6a62' }, -2.5, -5.6, 1);
  put('pipeMouth', {}, -3.4, -6.98, 0, 0, 'p2a');
  put('sacks', { n: 2 }, -8.6, -6.4); put('lanternPost', { light: 3, color: '#e8a64c' }, -8.9, -4.2, 1);
  put('crates', { n: 3, color: '#6f6a62' }, 0.8, -6.4); put('crates', { n: 2 }, 2.2, -6.5);
  put('windFlags', {}, -0.8, -3.8, 0, 0, 'flagsW');
  // valve room (x 4..10, z -7..-3): door gap z -4.4..-3.4 on its west wall
  put('plasterWall', { w: 2.6, color: '#bdb6ab', base: '#6f6a62' }, 4, -5.7, 1); put('plasterWall', { w: 0.4, color: '#bdb6ab', base: '#6f6a62' }, 4, -3.2, 1);
  put('plasterWall', { w: 6, color: '#bdb6ab', base: '#6f6a62' }, 7, -3);
  put('windValve', {}, 8.4, -6.98, 0, 0, 'valve');
  put('pipeMouth', {}, 5.0, -6.98, 0, 0, 'p2b');
  const SA = 8.4, SB = 6.6, BZ = -6.1, bar = put('barrel', { s: 1.05 }, SA, BZ, 0, 0, 'barrelPiece', true);
  parts.barrel = { setSlot(k) { bar.root.position.x = SA + (SB - SA) * Math.min(1, Math.max(0, k)); },
    aabb(k) { const x = SA + (SB - SA) * k; return { minX: x - 0.56, maxX: x + 0.56, minZ: BZ - 0.56, maxZ: BZ + 0.56, y0: 0, y1: 1.05 }; } };
  dyn.barrel = parts.barrel.aabb(0);

  // ---- middle: tofu stall | arcade fork | drain outlet ----
  put('tofuStall', { light: 3 }, -7.2, -1.6, 0, 0, 'tofu');
  put('decoy', { label: '豆腐' }, -8.6, 1.4, 0, 0, 'decoyW');
  const arc = put('woodArcade', { len: 6, depth: 2.6, sign: '騎樓|#3a2e24|#efe6d6', light: 3 }, 0.5, -1.2, 0, 0, 'arcade');
  zones.under.push({ minX: -2.5, maxX: 3.5, minZ: -2.5, maxZ: 0.1, y0: 0, y1: 2.6 });
  put('pipeMouth', { r: 0.42 }, 9.98, -1.6, 3, 0, 'drain');
  put('decoy', { label: '豆腐' }, 8.6, 0.8, 3, 0, 'decoyE');
  put('windFlags', {}, 6.2, -1.0, 0, 0, 'flagsE');
  put('sieveStand', { tiers: 2 }, -4.6, 0.6); put('waterJar', {}, 3.0, -6.4);
  zones.windW.push(box(-10, -2.5, -3, 2.5)); zones.windE.push(box(3.5, 10, -3, 2.2));

  // ---- south: box and canal | snack tables | side yard ----
  [[-8.6, 2.8], [-3.0, 5.6], [2.35, 2.3]].forEach(([x, L]) => { put('canal', { len: L, w: 0.9 }, x, 3.0); zones.water.push(box(x - L / 2, x + L / 2, 2.55, 3.45, 0.5)); });
  put('bridge', { w: 1.4, len: 1.5 }, -6.5, 3.0, 0); put('bridge', { w: 1.4, len: 1.5 }, 0.5, 3.0, 0);
  put('pipeMouth', {}, -4.6, 6.98, 2, 0, 'p1a');
  put('roundTable', {}, -1.2, 5.0); put('roundTable', { color: '#E8A64C' }, 1.6, 4.6);
  [[-1.9, 5.2, '#D9503F'], [-0.6, 5.5, '#4F86A8'], [1.0, 4.2, '#D9503F'], [2.3, 4.9, '#E8A64C']].forEach(([x, z, cl]) => put('stool', { color: cl }, x, z));
  put('lanternPost', { light: 3 }, -9.6, 4.0, 1);
  // closed side yard (x 4.5..10, z 2.2..7): only P1 (Liquid) and the S2 seam lead in
  put('plasterWall', { w: 5.5, color: '#bdb6ab', base: '#6f6a62' }, 7.25, 2.2); put('plasterWall', { w: 4.8, color: '#bdb6ab', base: '#6f6a62' }, 4.5, 4.6, 1);
  put('pipeMouth', {}, 5.6, 6.98, 2, 0, 'p1b');
  put('fan', {}, 8.6, 5.4, 3, 0, 'fan'); put('crates', { n: 2, color: '#6f9e6a' }, 9.3, 3.0); put('lanternPost', { light: 3 }, 9.6, 6.4, 3);

  const W = n => parts[n].world.points;
  const points = {
    spawn: [-6.8, 0, 5.0], box: [-8.0, 0, 5.5], mainCan: W('canStand').can, valveLever: W('valve').lever, fanSwitch: W('fan').switch,
    barrelPush: [SA + 0.95, 0, BZ], barrelSlotA: [SA, 0, BZ], barrelSlotB: [SB, 0, BZ], decoyW: W('decoyW').scent, decoyE: W('decoyE').scent, windNode: [0.5, 0, 0.8],
    bowl: W('bowlWindow').bowl, bibiStart: [-8.2, 0, -4.8], paopaoStart: [8.0, 0, -2.2], S0: [-6.8, 0, 5.0], S1: [7.0, 0, -4.2], S2: [7.4, 0, 4.0]
  };
  const pipes = [{ id: 'P1', a: W('p1a').flow, b: W('p1b').flow }, { id: 'P2', a: W('p2a').flow, b: W('p2b').flow }];
  const scent = { windNode: points.windNode, decoyW: points.decoyW, decoyE: points.decoyE };
  const anchors = [
    { id: 'S1a', pair: 'S1b', position: [0.6, 0, -0.3], forward: [0, 0, 1], landing: [0.6, 0.45] },       // between the arcade columns
    { id: 'S1b', pair: 'S1a', position: [5.4, 0, -4.6], forward: [1, 0, 0], landing: [5.85, -4.6] },      // valve room, beside the barrel
    { id: 'S2a', pair: 'S2b', position: [8.0, 0, 3.0], forward: [0, 0, 1], landing: [8.0, 3.45] },        // side yard
    { id: 'S2b', pair: 'S2a', position: [8.6, 0, -4.2], forward: [0, 0, -1], landing: [8.6, -4.65] },     // valve room
    { id: 'S3a', pair: 'S3b', position: [-4.2, 0, -3.6], forward: [0, 0, 1], landing: [-4.2, -3.15] },    // outside the exhaust hood corner
    { id: 'S3b', pair: 'S3a', position: [-5.0, 0, 4.0], forward: [0, 0, 1], landing: [-5.0, 4.45] }       // exit side alley by the box
  ];
  const patrols = { bibi: [[-8.2, -4.8], [-3.4, -3.6], [-3.2, 1.6], [-8.8, 1.9]], paopao: [[5.0, -2.2], [9.0, -2.2], [9.0, 1.2], [2.6, 1.6], [2.4, -1.9]] };
  const look = Object.assign({}, NIGHT, { sky: '#aab5c5', ground: '#3c4a4c', hemi: 0.78, sun: '#c0cde6', bg: '#20282f', fog: ['#20282f', 10, 32] });
  return { root, colliders, dyn, zones, scent, pipes, points, anchors, patrols, lights, parts, look, size: [20, 14], update(t) { ups.forEach(f => f(t)); } };
}
