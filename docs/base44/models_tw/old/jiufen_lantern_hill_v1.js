/* Purrfect Heist: Midnight Bites of Taiwan — models part 13: jiufen.js — the Jiufen Lantern Hill set (spec chapter 15), 22 x 16 m, three levels.
   buildJiufen(THREE) -> { root, colliders, dyn, floors, ramps, zones, points, anchors, patrols, lights, parts, look, size, update(t) }
   World: x -11..11, z -8..8. Uphill is north (-Z), the sea is far to the south (+Z). Original hill town, not a survey of a real street.
     Lower (y 0,   z 3..8):    the entrance box (west), the taro-ball stall and tea tables, the return terrace with the finish box (east).
     Middle (y 1.2, z -2.5..3): the shade curtain and its lamp (west), the stairs up (centre), Ashou's guard loop around a closed house (east).
     Upper (y 2.4, z -8..-2.5): the teahouse with the main can inside, its eave shadow band, alleys on both sides; the service hole is on its east wall.
   floors: walkable levels { minX, maxX, minZ, maxZ, y }. ramps: stairs { id, minX, maxX, minZ, maxZ, yAtMinZ, yAtMaxZ } (they override the floor).
   colliders: world AABBs with real heights (y0..y1); terraces are solid blocks, parapets stop walking off the edges.
   Step height: a box whose top is less than 0.25 m above the feet never blocks (so the stairs and terrace tops work).
   zones: shadow (bands where Shadow Miro may move; y = level), light (lamp light that cuts a band; 'curtainLight' is off while the curtain is down), eaves.
   parts: curtain { setDrop(0..1) }, teahouse { setDoor(0..1) }. dyn: 'teahouse.door' blocks while the teahouse door is shut.
   anchors J1-J3 (position has the level height), points with heights, patrols for Lulu (upper) and Ashou (middle loop).
*/
import { kit } from './kit.js';
import { piece, place, NIGHT } from './scenery.js';
import './scenery_lukang.js';
import './scenery_anping.js';
import './scenery_shenkeng.js';
import './scenery_jiufen.js';

export function buildJiufen(THREE) {
  const K = kit(THREE), root = K.group(), colliders = [], dyn = {}, lights = [], ups = [], parts = {}, zones = { shadow: [], light: [], eaves: [] };
  const put = (kind, o, x, z, turns, y, name) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, root);
    colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  const Y1 = 1.2, Y2 = 2.4, box = (x0, x1, z0, z1, y) => ({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: y, y1: y + 2 });
  // ground: the lower street, then two stone terraces
  put('floor', { style: 'stone', w: 22, d: 5 }, 0, 5.5);
  put('floor', { style: 'planks', w: 4.4, d: 4.4, y: 0.004 }, 8.8, 5.6);
  put('terrace', { w: 22, d: 5.5, h: Y1, seed: 3 }, 0, 0.25);
  put('terrace', { w: 22, d: 5.5, h: Y2, seed: 7 }, 0, -5.25);
  put('seaBackdrop', {}, 0, 0);
  const floors = [{ minX: -11, maxX: 11, minZ: 3, maxZ: 8, y: 0 }, { minX: -11, maxX: 11, minZ: -2.5, maxZ: 3, y: Y1 }, { minX: -11, maxX: 11, minZ: -8, maxZ: -2.5, y: Y2 }];
  const ramps = [];
  [['stairsW', -6.3, 4.1, 0], ['stairsE', 5.3, 4.1, 0], ['stairsC', -0.1, -1.4, Y1], ['stairsLoop', 10.1, -1.4, Y1]].forEach(([id, x, z, y]) => {
    put('stairs', { w: 1.4, len: 2.2, h: 1.2 }, x, z, 0, y, id); ramps.push({ id, minX: x - 0.7, maxX: x + 0.7, minZ: z - 1.1, maxZ: z + 1.1, yAtMinZ: y + 1.2, yAtMaxZ: y }); });
  // parapets along the terrace edges (gaps at the stairs) and along the sea
  [[-9, 4], [-0.5, 10.2], [8.5, 5]].forEach(([x, L]) => put('parapet', { len: L }, x, 2.9, 0, Y1));
  [[-5.9, 10.2], [5.0, 8.8]].forEach(([x, L]) => put('parapet', { len: L }, x, -2.6, 0, Y2));
  put('parapet', { len: 22 }, 0, 7.9, 0, 0);
  // houses on the hillside (each level has its own row)
  [[5.5, 0, 5], [0.25, Y1, 5.5], [-5.25, Y2, 5.5]].forEach(([z, y, w], i) => { put('house', { w, h: 3.6, seed: 121 + i, style: i % 2 ? 'plaster' : 'brick', color: '#d9cdb6', door: i !== 1 }, -11.15, z, 1, y);
    put('woodHouse', { w, h: 3.4, seed: 131 + i, door: i !== 2 }, 11.15, z, 3, y); });
  [-8.25, -2.75, 2.75, 8.25].forEach((x, i) => put(i % 2 ? 'woodHouse' : 'house', { w: 5.5, h: 3.8, seed: 141 + i, style: 'brick', lit: 0.8 }, x, -8.15, 0, Y2));

  // ---- upper: the teahouse (interior x -4..4, z -8..-5) ----
  const th = put('teahouse', { w: 8, doorX: -1.0, light: 3 }, 0, -5.0, 0, Y2, 'teahouse'); zones.eaves.push(box(-4, 4, -4.85, -3.65, Y2)); zones.shadow.push(Object.assign({ id: 'U1' }, box(-4, 4, -4.85, -3.65, Y2)));
  put('brickWall', { w: 3, h: 2.6 }, -4, -6.5, 1, Y2);
  put('brickWall', { w: 1.3, h: 2.6 }, 4, -7.35, 1, Y2); put('holeWall', { w: 0.6, h: 2.6 }, 4, -6.4, 1, Y2, 'serviceHole'); put('brickWall', { w: 0.9, h: 2.6 }, 4, -5.55, 1, Y2);
  put('canRack', { w: 0.8, h: 0.5 }, 0.6, -7.2, 0, Y2, 'canStand');
  put('teaTable', {}, -2.4, -6.6, 0, Y2); put('teaTable', {}, 2.6, -7.3, 0, Y2);
  put('bowlWindow', {}, 2.0, -4.83, 0, Y2, 'bowlWindow');
  put('lanternString', { len: 3, n: 3 }, -7.4, -5.0, 1, Y2); put('lanternString', { len: 3, n: 3 }, 7.4, -5.0, 1, Y2);
  put('crates', { n: 2, color: '#6f9e6a' }, 5.6, -7.4, 0, Y2); put('plant', { s: 1.1, seed: 4 }, -9.8, -7.3, 0, Y2);

  // ---- middle: shade curtain + lamp | stairs up | guard loop ----
  const cur = put('shadeCurtain', { w: 3.6 }, -4.4, 1.4, 0, Y1, 'curtain');
  put('lampPost', { light: 3 }, -4.4, -0.1, 0, Y1, 'lampMid');
  zones.shadow.push(Object.assign({ id: 'M1' }, box(-6.4, -1.2, 1.9, 2.6, Y1)));
  zones.light.push(Object.assign({ id: 'curtainLight', curtain: true }, box(-5.8, -3.0, 1.6, 2.8, Y1)));
  put('lanternString', { len: 4, n: 4 }, -7.6, -1.4, 0, Y1);
  put('block', { w: 2.8, d: 2.2, h: 2.6 }, 7.0, 0.5, 0, Y1, 'loopHouse');
  put('teaTable', {}, 2.4, 0.2, 0, Y1); put('plant', { s: 1.0, seed: 8 }, 3.8, -2.0, 0, Y1); put('plant', { s: 1.2, seed: 6 }, -9.6, 2.2, 0, Y1);

  // ---- lower: entrance box, market, return terrace ----
  put('lampPost', { light: 3 }, -9.8, 3.6, 1, 0, 'lampDemo');
  zones.shadow.push(Object.assign({ id: 'B0' }, box(-10.6, -7.2, 4.3, 4.9, 0))); zones.light.push(Object.assign({ id: 'demoLight' }, box(-10.2, -8.8, 3.4, 5.2, 0)));
  put('taroStall', {}, -2.4, 3.6); put('teaTable', {}, 1.0, 5.8); put('teaTable', {}, -4.4, 6.4);
  put('lanternString', { len: 5, n: 5, light: 3 }, 0.6, 6.9);
  put('teapot', { s: 1.2 }, 10.0, 3.8, 3, 0, 'teapot');
  put('plant', { s: 1.1, seed: 12 }, 4.0, 7.2);

  const W = n => parts[n].world.points;
  const points = {
    spawn: [-7.6, 0, 6.2], box: [-8.6, 0, 6.4], finishBox: [8.6, 0, 6.0], mainCan: W('canStand').can, serviceHole: [4.5, Y2, -6.4],
    teahouseDoor: W('teahouse').door, teahouseDoorInside: W('teahouse').doorInside, curtainCrank: W('curtain').crank, lampMid: W('lampMid').light, lampDemo: W('lampDemo').light,
    bowl: W('bowlWindow').bowl, teapotEcho: [9.6, 0, 3.8], luluStart: [6.5, Y2, -6.6], ashouStart: [5.0, Y1, -1.6],
    J0: [-7.6, 0, 6.2], J1: [-2.6, Y1, 2.1], J2: [-3.6, Y2, -3.4]
  };
  const anchors = [
    { id: 'J1a', pair: 'J1b', position: [-1.6, Y1, 0.4], forward: [0, 0, 1], landing: [-1.6, 0.85] },      // at the foot of the stairs (middle)
    { id: 'J1b', pair: 'J1a', position: [-3.0, Y2, -3.4], forward: [0, 0, 1], landing: [-3.0, -3.1] },    // outside the teahouse (upper)
    { id: 'J2a', pair: 'J2b', position: [2.0, Y2, -5.6], forward: [0, 0, -1], landing: [2.0, -6.0] },     // inside, behind the bowl window
    { id: 'J2b', pair: 'J2a', position: [-2.6, Y2, -4.3], forward: [0, 0, 1], landing: [-2.6, -3.85] },   // under the eaves
    { id: 'J3a', pair: 'J3b', position: [3.4, Y1, 1.6], forward: [0, 0, 1], landing: [3.4, 2.05] },       // middle platform
    { id: 'J3b', pair: 'J3a', position: [6.8, 0, 5.8], forward: [1, 0, 0], landing: [7.25, 5.8] }         // return terrace (lower)
  ];
  const patrols = { lulu: [[6.5, -6.6], [6.5, -3.4], [-6.5, -3.4], [-6.5, -6.6]], ashou: [[5.0, -1.6], [9.0, -1.6], [9.0, 2.3], [5.0, 2.3]] };
  const look = Object.assign({}, NIGHT, { sky: '#9fc0d0', ground: '#2f5458', hemi: 0.72, sun: '#bcd6ee', sunI: 0.7, bg: '#1c3440', fog: ['#1c3440', 18, 75] });
  return { root, colliders, dyn, floors, ramps, zones, points, anchors, patrols, lights, parts, look, size: [22, 16], update(t) { ups.forEach(f => f(t)); } };
}
