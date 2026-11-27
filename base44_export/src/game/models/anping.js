/* Purrfect Heist: Midnight Bites of Taiwan — models part 9: anping.js — the Anping Steam Courtyard set (spec chapter 13), 18 x 14 m.
   buildAnping(THREE) -> { root, colliders, dyn, zones, points, anchors, patrols, lights, parts, look, size, update(t) }
   World: x -9..9 (west..east), z -7..7 (north..south). Original storybook courtyard of sand-beige houses, not a real heritage site.
     North: kitchen back yard with the back door (west) | the steamer stove and its steam lane (centre) | the confiscation room with the
            main can (east; doors from the steam lane and from the eave corridor).
     Middle: the food-cart rail with two slots (west) | the bright lantern courtyard (centre) | the eave corridor (east, shaded).
     South: the box and the giant teapot (liquid practice after the level) | the water-basin walkway | the return side yard (east).
   zones (world boxes): steam (blocks sight while the steam is 'on'), shade (eave corridor), bright (courtyard), water (basins wash paw prints).
   parts: stove { setSteam('off'|'warn'|'on') }, cart { setSlot(0..1), aabb(k), anchorAt(k) }, bellows { pump(t) }, backDoor, canDoor.
   dyn: 'cart' -> call parts.cart.aabb(k) for the cart blocker at slot k (0 = west slot L, 1 = east slot R).
   anchors A1-A3 { id, pair, position, forward, landing }; A2a rides on the cart and only works while the cart sits in slot R.
   points: spawn, box, mainCan, bellows, cartPush, cartSlotL, cartSlotR, teapotEntry, teapotExit, bowl, gateway, ashouStart, bibiStart, A0/A1/A2.
*/
import { kit } from './kit.js';
import { piece, place, NIGHT } from './scenery.js';
import './scenery_lukang.js';
import './scenery_anping.js';

export function buildAnping(THREE) {
  const K = kit(THREE), root = K.group(), colliders = [], dyn = {}, lights = [], ups = [], parts = {}, zones = { steam: [], shade: [], bright: [], water: [] };
  const zoneBox = (p, w) => { const z = p.zone, cs = Math.round(Math.cos(p.root.rotation.y)), sn = Math.round(Math.sin(p.root.rotation.y)), x = p.root.position.x + z.x * cs + z.z * sn, zz = p.root.position.z - z.x * sn + z.z * cs, odd = Math.abs(sn) === 1, ww = odd ? z.d : z.w, dd = odd ? z.w : z.d;
    return { minX: x - ww / 2, maxX: x + ww / 2, minZ: zz - dd / 2, maxZ: zz + dd / 2, y0: z.y0, y1: z.y1 }; };
  const put = (kind, o, x, z, turns, y, name, noCol) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, root);
    if (!noCol) colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  put('floorTint', { style: 'stone', w: 18, d: 14, tint: '#efe2c8', y: 0.002 }, 0, 0);
  put('floor', { style: 'tile', w: 18, d: 4, y: 0.004 }, 0, -5);
  // houses around the courtyard (sand plaster and warm brick)
  [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5].forEach((x, i) => put('house', { w: 3, h: 3.5 + (i % 2) * 0.4, seed: 41 + i, style: i % 3 === 1 ? 'brick' : 'plaster', color: '#E3CFA8', door: i !== 2 && i !== 3, lit: 0.7 }, x, -7.15, 0));
  [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5].forEach((x, i) => put('house', { w: 3, h: 3.3 + (i % 3) * 0.3, seed: 51 + i, style: i % 2 ? 'plaster' : 'brick', color: '#E8D6B4', lit: 0.6 }, x, 7.15, 2));
  [-5.25, -1.75, 1.75, 5.25].forEach((z, i) => put('house', { w: 3.5, h: 3.6, seed: 61 + i, style: i % 2 ? 'brick' : 'plaster', color: '#E3CFA8', door: i !== 1 }, -9.15, z, 1));
  [-5.25, -1.75, 1.75, 5.25].forEach((z, i) => put('house', { w: 3.5, h: 3.4, seed: 71 + i, style: i % 2 ? 'plaster' : 'brick', color: '#E8D6B4', door: i !== 2 }, 9.15, z, 3));
  put('bowlWindow', {}, 8.98, 0.0, 3, 0, 'bowlWindow');

  // ---- north: back yard | steam lane | confiscation room ----
  put('warmWall', { w: 1.4 }, -8.3, -3);
  put('woodDoor', { w: 1.2, open: 1 }, -7.0, -3, 0, 0, 'backDoor');
  put('warmWall', { w: 3.8 }, -4.5, -3);
  put('bellowsCabinet', {}, -3.6, -2.615, 0, 0, 'bellows');
  put('warmWall', { w: 1.6 }, -1.8, -3);
  put('warmWall', { w: 2.0 }, 2.0, -3);
  put('warmWall', { w: 4.4 }, 5.2, -3); put('warmWall', { w: 0.4 }, 8.8, -3);
  put('warmWall', { w: 1.6 }, 3, -6.2, 1); put('woodDoor', { w: 1.2, open: 1, color: '#8a5a3a' }, 3, -4.8, 1, 0, 'canDoor'); put('warmWall', { w: 1.2 }, 3, -3.6, 1);
  const stove = put('steamStove', { w: 4.4, zoneD: 2.3 }, -0.3, -6.5, 0, 0, 'stove'); zones.steam.push(zoneBox(stove));
  put('worktable', {}, -5.4, -6.3); put('sacks', { n: 3 }, -3.6, -6.5); put('waterJar', {}, -8.3, -6.3);
  put('lanternPost', { light: 3, color: '#e8a64c' }, -8.5, -4.0, 1);
  put('confiscation', {}, 6.4, -6.2, 0, 0, 'confiscation');
  put('crates', { n: 3, color: '#5E8584' }, 4.0, -6.4); put('sacks', { n: 2 }, 8.3, -4.6, 3);
  put('lanternPost', { light: 3 }, 8.6, -6.4, 3);

  // ---- middle: cart rail | bright courtyard | eave corridor ----
  const SL = -6.9, SR = -3.3, RZ = -1.2;
  put('rail', { len: 6, slots: [SL + 5.2, SR + 5.2] }, -5.2, RZ);
  const cart = put('foodCart', {}, SL, RZ, 0, 0, 'cartPiece', true);
  parts.cart = { slotX: [SL, SR],
    setSlot(k) { cart.root.position.x = SL + (SR - SL) * Math.min(1, Math.max(0, k)); },
    aabb(k) { const x = SL + (SR - SL) * k; return { minX: x - 0.9, maxX: x + 0.9, minZ: RZ - 0.5, maxZ: RZ + 0.5, y0: 0, y1: 1.1 }; },
    anchorAt(k) { return [SL + (SR - SL) * k + 0.95, 0, RZ]; } };
  dyn.cart = parts.cart.aabb(0);
  put('lanternString', { len: 4.6, light: 3 }, 0.3, -1.6); put('lanternString', { len: 4.6, n: 4 }, 0.3, 1.4);
  put('roundTable', {}, -1.2, -0.1); put('roundTable', { color: '#5F9C8E' }, 1.5, 0.2);
  [[-1.8, -0.1, '#D9503F'], [-0.6, 0.0, '#E8A64C'], [0.9, 0.3, '#D9503F'], [2.1, 0.1, '#4F86A8']].forEach(([x, z, cl]) => put('stool', { color: cl }, x, z));
  put('snackDisplay', {}, -1.8, 2.3);
  put('plant', { s: 1.3, seed: 5 }, 3.7, 1.8); put('plant', { s: 1.0, seed: 6 }, 3.7, -2.4);
  zones.bright.push({ minX: -3, maxX: 3, minZ: -2.8, maxZ: 2.2, y0: 0, y1: 3 });
  const eave = put('eaveRoof', { len: 5.8, depth: 3.2, h: 2.5 }, 6.2, 0, 3); zones.shade.push(zoneBox(eave));

  // ---- south: box and teapot | water basins | return side yard ----
  put('warmWall', { w: 3.6, h: 1.0 }, -7.2, 2.4);
  put('teapot', { s: 1.5 }, -4.6, 3.6, 0, 0, 'teapot');
  [-2.2, 0.4, 3.0].forEach((x, i) => { const b = put('basin', { w: 2.4, d: 1.8 }, x, 4.8, 0, 0, 'basin' + i); zones.water.push(zoneBox(b)); });
  put('washTub', {}, 7.6, 5.6); put('crates', { n: 2, color: '#6f9e6a' }, 8.3, 3.6); put('plant', { s: 1.1, seed: 9 }, 5.2, 6.3);
  put('lanternPost', { light: 3 }, 8.6, 6.4, 3); put('lanternPost', { light: 3 }, -8.6, 3.4, 1);
  put('stool', {}, -5.6, 6.2); put('plant', { s: 0.9, seed: 13 }, -8.4, 6.3);

  const W = n => parts[n].world.points;
  const points = {
    spawn: [-6.2, 0, 4.6], box: [-7.2, 0, 5.3], mainCan: W('confiscation').can, bellows: W('bellows').bellows,
    cartSlotL: [SL, 0, RZ], cartSlotR: [SR, 0, RZ], cartPush: [SL - 1.25, 0, RZ], teapotEntry: W('teapot').entry, teapotExit: W('teapot').exit,
    bowl: W('bowlWindow').bowl, gateway: [0, 0, -3], backDoor: [-7.0, 0, -3], canDoor: [3, 0, -4.8], ashouStart: [-8.0, 0, -5.0], bibiStart: [5.6, 0, -2.2],
    A0: [-6.2, 0, 4.6], A1: [-1.8, 0, 0.9], A2: [7.0, 0, 4.4]
  };
  const anchors = [
    { id: 'A1a', pair: 'A1b', position: [-5.9, 0, -2.55], forward: [0, 0, 1], landing: [-5.9, -2.1] },     // by the back door wall
    { id: 'A1b', pair: 'A1a', position: [1.6, 0, -3.4], forward: [0, 0, -1], landing: [1.6, -3.85] },      // just outside the stove, in the steam lane
    { id: 'A2a', pair: 'A2b', position: parts.cart.anchorAt(1), forward: [1, 0, 0], landing: [SR + 1.35, RZ], onCart: true },   // only with the cart in slot R
    { id: 'A2b', pair: 'A2a', position: [5.3, 0, 0.0], forward: [0, 0, 1], landing: [5.3, 0.45] },         // under the eaves
    { id: 'A3a', pair: 'A3b', position: [6.2, 0, -2.6], forward: [0, 0, 1], landing: [6.2, -2.15] },       // outside the confiscation room
    { id: 'A3b', pair: 'A3a', position: [5.8, 0, 4.2], forward: [0, 0, 1], landing: [5.8, 4.6] }           // return side yard
  ];
  const patrols = {
    ashou: [[-8.0, -5.0], [2.0, -4.7], [0, -2.3], [-2.6, 0.9], [-8.0, 0.9], [-7.0, -2.3]],
    bibi: [[5.6, -2.2], [5.6, 2.4], [7.0, 4.0], [4.4, 6.2], [3.4, 2.6], [3.6, -1.6]]
  };
  const look = Object.assign({}, NIGHT, { sky: '#bccadb', ground: '#4a6b64', hemi: 0.85, bg: '#273b4b', fog: ['#273b4b', 12, 34] });
  return { root, colliders, dyn, zones, points, anchors, patrols, lights, parts, look, size: [18, 14], update(t) { ups.forEach(f => f(t)); } };
}
