/* Purrfect Heist: Midnight Bites of Taiwan — models part 7: lukang.js — the Lukang Noodle-Tea Lane set (spec chapter 12), 16 x 12 m.
   buildLukang(THREE) -> { root, colliders, dyn, points, anchors, patrol, lights, parts, look, size, update(t) }
   World: x -8..8 (west..east), z -6..6 (north..south), floor y = 0. Original storybook lane, not a survey of a real street or shop.
     North: the noodle-tea stall's back yard (main can, locked back door) | the wooden-gate courtyard (tea stall display, bowl window).
     Middle: drying racks (cover) | bench and bamboo sieves | the Bureau's tape cart (seal work point) | small storeroom with the
             fishbone latch, reachable only through a tiny hole beside the cabinet.
     West: red-brick alley (its south end is blocked by a wooden cart: the Giant push practice after the level).
     East: Ashou's patrol lane with the small bell and the towel rail.  South: the cardboard box and the narrow "cup handle" passage
             (0.375 m wide: a normal cat fits, a dog does not).
   colliders: world AABBs { minX, maxX, minZ, maxZ, y0, y1 } (y0 > 0 = clearance underneath). dyn: blockers you switch on/off yourself:
     'backDoor.door' (block while the back door is locked/closed), 'panel.panel' (block once the door panel has dropped).
   parts: backDoor { setOpen(0..1) }, panel { setDrop(0..1), setWarn(on, t) }, bell { ring(t) }, towelRail { towel }, bowlWindow { bowl }, cart.
   anchors: Cat Seam anchors K1-K3 { id, pair, position, forward, landing } (every pair under 8 m).
   points: spawn, box, mainCan, latch, bell, towelRope, towelDrop, bowl, cartPush, giantNook, sealWork, ashouStart, checkpoints L0/L1/L2.
   look: pass it to setupStoryLook(THREE, renderer, scene, look), then applyNight(THREE, scene) and fitSunShadow(lights.sun, 8, 6).
*/
import { kit } from './kit.js';
import { piece, place, NIGHT } from './scenery.js';
import './scenery_lukang.js';

export function buildLukang(THREE) {
  const K = kit(THREE), root = K.group(), colliders = [], dyn = {}, lights = [], ups = [], parts = {};
  const put = (kind, o, x, z, turns, y, name) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, root);
    colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  // ground: brick paving, terracotta tiles in the back yard, stone slabs in the courtyard
  put('floor', { style: 'pave', w: 16, d: 12 }, 0, 0);
  put('floor', { style: 'tile', w: 7, d: 3, y: 0.004 }, -4.5, -4.5);
  put('floor', { style: 'stone', w: 5, d: 3, y: 0.004 }, 1.5, -4.5);
  // the houses around the lane (their front walls are the level boundary)
  [-6.4, -3.2, 0, 3.2, 6.4].forEach((x, i) => put('house', { w: 3.2, h: 3.4 + (i % 2) * 0.5, seed: i + 1, door: x !== 0 && x !== -3.2, lit: 0.7 }, x, -6.15, 0));
  [-6.4, -3.2, 0, 3.2, 6.4].forEach((x, i) => put('house', { w: 3.2, h: 3.2 + (i % 3) * 0.3, seed: i + 11, style: i === 2 ? 'plaster' : 'brick', door: x > -3 }, x, 6.15, 2));
  [-4, 0, 4].forEach((z, i) => put('house', { w: 4, h: 3.5 + (i % 2) * 0.4, seed: i + 21, door: z !== 0 }, -8.15, z, 1));
  [-4, 0, 4].forEach((z, i) => put('house', { w: 4, h: 3.3 + (i % 2) * 0.5, seed: i + 31, door: z !== 0 }, 8.15, z, 3));

  // ---- north-west: the noodle-tea stall's back yard (x -8..-1, z -6..-3) ----
  put('brickWall', { w: 1.4 }, -7.3, -3);
  put('holeWall', { w: 0.6 }, -6.3, -3, 0, 0, 'yardHole');                    // tiny hole, always open
  put('brickWall', { w: 1.8, win: true }, -5.1, -3);
  put('woodDoor', { w: 1.2 }, -3.6, -3, 0, 0, 'backDoor');                     // locked until Miro has the fishbone latch
  put('brickWall', { w: 2.0 }, -2.0, -3);
  put('brickWall', { w: 3.0 }, -1, -4.5, 1);
  put('stove', {}, -6.9, -5.5);
  put('worktable', {}, -4.9, -5.35);
  put('sacks', { n: 3 }, -2.6, -5.55);
  put('canRack', { w: 0.8 }, -3.6, -4.6, 0, 0, 'canStand');
  put('cabinet', { w: 0.9, h: 1.6 }, -7.75, -4.2, 1);
  put('waterJar', {}, -1.6, -3.6);
  put('lanternPost', { light: 3, color: '#e8a64c' }, -2.4, -3.6, 2);
  put('doorPanel', { w: 1.3 }, -3.6, -2.72, 0, 0, 'panel');                   // drops after the can is taken (warn first)

  // ---- north: the wooden-gate courtyard (x -1..4, z -6..-3) ----
  put('brickWall', { w: 1.9 }, -0.05, -3);
  put('woodDoor', { w: 1.4, open: 1, color: '#8a5a3a' }, 1.6, -3, 0, 0, 'gate');
  put('brickWall', { w: 1.7 }, 3.15, -3);
  put('brickWall', { w: 3.0 }, 4, -4.5, 1);
  put('teaStall', { light: 3 }, 1.5, -5.35);
  put('waterJar', { s: 0.9 }, 3.35, -5.45);
  put('plant', { s: 1.2, seed: 4 }, -0.55, -5.5);
  put('stool', {}, 0.2, -4.5); put('stool', { color: '#4F86A8' }, 2.9, -4.4);
  put('bowlWindow', {}, 0.2, -5.98, 0, 0, 'bowlWindow');

  // ---- middle ----
  put('brickWall', { w: 4.6, win: true, winX: 1.2 }, -6.2, 0.7, 1);            // the red-brick alley's east wall
  put('brickWall', { w: 1.8 }, -6.2, 5.1, 1);
  put('woodCart', {}, -7.12, 4.55, 0, 0, 'cart');                              // blocks the alley's south nook (Giant pushes it)
  put('dryingRack', { len: 2.6 }, -4.0, -1.6);
  put('dryingRack', { len: 2.6, cloths: ['#EADBC2', '#3E6E8E', '#E9D3A8', '#2F4A6B', '#B4583E'] }, -4.0, 0.3);
  put('bench', { len: 1.8 }, 0.3, -0.5);
  put('sieveStand', {}, 0.3, 0.9);
  put('sieveStand', { tiers: 2 }, -2.6, 2.6);
  // storeroom with the latch (x 2.6..4, z -3..-1.4); the tiny hole sits right beside the cabinet
  put('brickWall', { w: 1.0, h: 2.0 }, 2.6, -2.5, 1);
  put('holeWall', { w: 0.6, h: 2.0 }, 2.6, -1.7, 1, 0, 'roomHole');
  put('brickWall', { w: 1.4, h: 2.0 }, 3.3, -1.4);
  put('brickWall', { w: 1.6, h: 2.0 }, 4.0, -2.2, 1);
  put('cabinet', { w: 0.9, h: 1.5 }, 2.25, -2.5, 3);
  put('tapeCart', {}, 4.6, 0.5, 3, 0, 'tapeCart');
  put('lanternPost', { light: 3 }, 2.0, 1.8, 0);

  // ---- east lane ----
  put('crates', { n: 2 }, 5.6, -5.3); put('crates', { n: 3, color: '#6f9e6a' }, 7.5, 5.2);
  put('towelRail', { len: 2.4 }, 6.5, 2.0, 0, 0, 'towelRail');
  put('bell', {}, 7.99, 0.2, 3, 0, 'bell');
  put('lanternPost', { light: 3, color: '#e8a64c' }, 4.45, -3.6, 1);

  // ---- south: the box corner, snack tables and the narrow passage ----
  put('brickWall', { w: 2.2, h: 0.7 }, -5.0, 2.8);
  put('plant', { s: 0.8, seed: 7 }, -5.6, 2.8, 0, 0.7); put('plant', { s: 0.8, seed: 9 }, -4.4, 2.8, 0, 0.7);
  put('brickWall', { w: 5.2, h: 2.2 }, 0.6, 5.5);                             // passage wall: the gap to the houses is 0.375 m
  put('roundTable', {}, -0.6, 3.9); put('roundTable', { color: '#E8A64C' }, 1.7, 3.6);
  [[-1.2, 4.0, '#D9503F'], [0.0, 4.1, '#4F86A8'], [1.1, 3.6, '#D9503F'], [2.3, 3.7, '#E8A64C']].forEach(([x, z, cl]) => put('stool', { color: cl }, x, z));
  put('plant', { s: 1.1, seed: 12 }, 4.9, 5.45);
  put('lanternPost', { light: 3 }, -6.0, 2.4, 0);

  const W = n => parts[n].world.points;
  const points = {
    spawn: [-3.6, 0, 4.4], box: [-4.6, 0, 4.9], mainCan: W('canStand').can, latch: [3.3, 0, -2.3],
    bell: W('bell').bell, towelRope: W('towelRail').rope, towelDrop: W('towelRail').drop, bowl: W('bowlWindow').bowl, cartPush: W('cart').push,
    giantNook: [-7.1, 0, 5.55], sealWork: [4.2, 0, 0.5], ashouStart: [6.7, 0, -5.0], yardHole: W('yardHole').hole, roomHole: W('roomHole').hole,
    L0: [-3.6, 0, 4.4], L1: [1.6, 0, -1.2], L2: [0.2, 0, -3.7]
  };
  const anchors = [
    { id: 'K1a', pair: 'K1b', position: [-4.7, 0, -2.75], forward: [0, 0, 1], landing: [-4.7, -2.3] },    // behind the drying racks
    { id: 'K1b', pair: 'K1a', position: [1.75, 0, -1.7], forward: [1, 0, 0], landing: [2.05, -1.7] },     // cabinet side, by the tiny hole
    { id: 'K2a', pair: 'K2b', position: [-1.3, 0, -5.1], forward: [-1, 0, 0], landing: [-1.7, -5.1] },    // stall back yard
    { id: 'K2b', pair: 'K2a', position: [-0.7, 0, -4.3], forward: [1, 0, 0], landing: [-0.3, -4.3] },     // courtyard
    { id: 'K3a', pair: 'K3b', position: [3.55, 0, -3.45], forward: [-1, 0, 0], landing: [3.15, -3.5] },   // courtyard corner
    { id: 'K3b', pair: 'K3a', position: [3.6, 0, 3.1], forward: [0, 0, 1], landing: [3.6, 3.5] }          // exit side, near the narrow passage
  ];
  const patrol = [[6.6, -4.6], [6.6, -0.6], [6.6, 3.6], [4.4, 2.6], [1.0, 2.4], [-2.3, 1.2], [-2.3, -2.3], [0.8, -2.3], [1.4, -0.9], [4.6, -0.9]];
  return { root, colliders, dyn, points, anchors, patrol, lights, parts, look: NIGHT, size: [16, 12], update(t) { ups.forEach(f => f(t)); } };
}
