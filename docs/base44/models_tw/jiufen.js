/* Purrfect Heist: Midnight Bites of Taiwan — models part 13 (v2): jiufen.js — "Jiufen: First Bite", the TUTORIAL, 32 x 24 m, three levels.
   buildJiufen(THREE) -> { root, colliders, dyn, floors, ramps, zones, pipes, points, anchors, patrols, lights, parts, look, size, merged, update(t) }
   World: x -16..16, z -12..12. Uphill is north (-Z), the sea is east (+X). Original hill town (a dream), not a survey of a real street.
   Levels: lower y 0 (z 3.5..12), middle y 1.2 (z -4.5..3.5), upper y 2.4 (z -12..-4.5). Columns A x -15..-7.5, B -7.5..0, C 0..7.5, D 7.5..15.
   The eight zones (in order; zones 1-6 are safe practice, the only dog is in zone 7):
     1 Start terrace (lower A): box, stools to walk around, a sign to read (points.sign). CP1.
     2 Teahouse lower floor (lower B): eat the Tiny can on the low table (points.canTiny); the only way on is the tiny hole in the east wall
       (points.tinyHoleW -> tinyHoleE; zones.tinyHole: trying to grow in there says "Can't stretch here, meow!"). CP2.
     3 Courtyard (lower C): eat the Giant can (points.canGiant); push the wooden cart (parts.cart.setSlot 0 -> 1, blocker parts.cart.aabb(k))
       off the foot of the stairs to the middle level. CP3.
     4' Back workbench (middle C): eat the Liquid can (points.canLiquid); the teahouse back door is locked, so flow into the drain
       (pipes P1: drain -> side-alley pipe mouth). CP5.
     4 Side alley (middle A): come out of the pipe; Liquid can only turn back inside zones.recovery (the glowing ring). Stairs up. CP4.
     5 Eave terrace (upper A): eat the Shadow can (points.canShadow). A gap (zones.gap) cuts the terrace; the eave shadow band (zones.shadow 'eave')
       crosses it on a narrow ledge (zones.fall = the ledge) behind two low rails that only a flat Shadow slips under. A swinging lantern lights
       part of the band on a cycle (zones.light 'swing', parts.swing.setLit). If Miro is not a Shadow on the ledge: back to CP6. CP6.
     6 Side alley (upper B): draw a seam through the tea-crate wall (anchors S1a <-> S1b; the first seam is free). CP7.
     7 Taro-ball stall (upper C): Ashou patrols around the stall (patrols.ashou). Hide in a bamboo basket (zones.hide), knock the pot lid
       (points.potLid, a noise), take the taro can from the storage cabinet (points.mainCan). After the theft Ashou guards points.ashouGuard.
     8 Way home (upper D -> middle D): choose one of four lanes down to the sea-view platform:
       Tiny under the low counter (laneT), Liquid down the drainpipe (pipes P2), Shadow under the rail and along the covered lane
       (zones.shadow 'laneS', its lamp zones.light 'laneLight' on a cycle), Giant pushes the crate at the foot of laneG (parts.crate.setSlot 0 -> 1).
       Open the can at the sea-view box (points.finishBox). CP8.
   floors / ramps / step height 0.25 work like the old Jiufen set. Lights: 8.
*/
import { kit } from './kit.js';
import { piece, place, NIGHT } from './scenery.js';
import './scenery_lukang.js';
import './scenery_anping.js';
import './scenery_shenkeng.js';
import './scenery_jiufen.js';
import { mergeStatic } from './scenery_tw.js';

export function buildJiufen(THREE) {
  const K = kit(THREE), root = K.group(), stat = K.group(0, 0, 0, root), colliders = [], dyn = {}, lights = [], ups = [], parts = {};
  const zones = { shadow: [], light: [], gap: [], fall: [], hide: [], recovery: [], tinyHole: [], closed: [] };
  const add = (parent, kind, o, x, z, turns, y, name, noCol) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, parent);
    if (!noCol) colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  const put = (...a) => add(root, ...a), putS = (...a) => add(stat, ...a);
  const Y1 = 1.2, Y2 = 2.4, box = (x0, x1, z0, z1, y0, y1) => ({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: y0 || 0, y1: y1 == null ? (y0 || 0) + 2 : y1 });
  const zoneOf = (p, extra) => { const z = p.zone, wp = p.root.position, y = wp.y; const cs = Math.round(Math.cos(p.root.rotation.y)), sn = Math.round(Math.sin(p.root.rotation.y));
    const cx = wp.x + z.x * cs + z.z * sn, cz = wp.z - z.x * sn + z.z * cs, w = Math.abs(cs) ? z.w : z.d, d = Math.abs(cs) ? z.d : z.w;
    return Object.assign({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, y0: y + z.y0, y1: y + z.y1 }, extra || {}); };

  // ---------- ground: the lower street, the middle terrace, the upper terrace with its gap ----------
  putS('floor', { style: 'stone', w: 30, d: 8.5 }, 0, 7.75);
  putS('terrace', { w: 30, d: 8, h: Y1, seed: 3 }, 0, -0.5);
  putS('terrace', { w: 5.4, d: 7.5, h: Y2, seed: 7 }, -12.3, -8.25); putS('terrace', { w: 22.6, d: 7.5, h: Y2, seed: 9 }, 3.7, -8.25);
  putS('terrace', { w: 2.0, d: 6.5, h: Y1, seed: 4 }, -8.6, -7.75);                       // the bottom of the gap
  putS('terrace', { w: 2.0, d: 1.0, h: Y2, seed: 5 }, -8.6, -11.5); putS('floor', { style: 'planks', w: 2.0, d: 1.0, y: Y2 + 0.006 }, -8.6, -11.5);   // the ledge under the eaves
  putS('seaBackdrop', {}, 0, 0, 1);
  const floors = [{ minX: -15, maxX: 15, minZ: 3.5, maxZ: 12, y: 0 }, { minX: -15, maxX: 15, minZ: -4.5, maxZ: 3.5, y: Y1 },
    { minX: -15, maxX: -9.6, minZ: -12, maxZ: -4.5, y: Y2 }, { minX: -7.6, maxX: 15, minZ: -12, maxZ: -4.5, y: Y2 },
    { minX: -9.6, maxX: -7.6, minZ: -12, maxZ: -11, y: Y2 }, { minX: -9.6, maxX: -7.6, minZ: -11, maxZ: -4.5, y: Y1 }];
  const ramps = [];
  const stair = (id, x, z, y, w) => { putS('stairs', { w: w || 1.4, len: 2.2, h: 1.2 }, x, z, 0, y, id); ramps.push({ id, minX: x - (w || 1.4) / 2, maxX: x + (w || 1.4) / 2, minZ: z - 1.1, maxZ: z + 1.1, yAtMinZ: y + 1.2, yAtMaxZ: y }); };
  colliders.push(box(-9.6, -7.6, -11.0, -4.5, Y1, Y2 + 1.5)); zones.gap.push(box(-9.6, -7.6, -11.0, -4.5, Y1, Y2 + 1.5));

  // ---------- edges: houses on the hill side, parapets on the sea side ----------
  [[5.625, 0, 4.25], [9.875, 0, 4.25], [-2.5, Y1, 4], [1.5, Y1, 4], [-10.125, Y2, 3.75], [-6.375, Y2, 3.75]].forEach(([z, y, w], i) =>
    putS(i % 2 ? 'woodHouse' : 'house', { w, h: 3.4, seed: 121 + i, style: 'brick', lit: 0.8 }, -15.15, z, 1, y));
  [-12.5, -7.5, -2.5, 2.5, 7.5, 12.5].forEach((x, i) => putS(i % 2 ? 'woodHouse' : 'house', { w: 5, h: 3.6, seed: 141 + i, style: 'brick', lit: 0.8 }, x, -12.15, 0, Y2));
  [[-0.5, Y1, 8], [-8.25, Y2, 7.5]].forEach(([z, y, L]) => putS('parapet', { len: L }, 14.9, z, 1, y));
  putS('parapet', { len: 7.5 }, -11.25, 11.9, 0, 0); putS('parapet', { len: 7.5 }, 3.75, 11.9, 0, 0);
  [[-11.25, 7.5], [1.3, 2.6], [5.85, 3.3], [11.25, 7.5]].forEach(([x, L]) => putS('parapet', { len: L }, x, 3.35, 0, Y1));
  [[-14.475, 1.05], [-11.025, 2.85], [-4.775, 5.65], [3.225, 8.55]].forEach(([x, L]) => putS('parapet', { len: L }, x, -4.65, 0, Y2));

  // ---------- 1 start terrace (lower A) ----------
  putS('bench', { len: 1.4 }, -12.6, 5.4); putS('bench', { len: 1.4 }, -10.2, 6.6); putS('stool', {}, -12.4, 7.8); putS('stool', { color: '#4F86A8' }, -9.4, 8.8);
  putS('signBoard', { text: 'NIGHT SNACK TOUR|#efe1c6|#5a3422' }, -9.6, 4.4, 0, 0, 'sign');
  putS('lampPost', { light: 3 }, -14.3, 4.2, 1);
  putS('plasterWall', { w: 3.5, color: '#e3d3b8' }, -7.5, 5.25, 1); putS('plasterWall', { w: 3.4, color: '#e3d3b8' }, -7.5, 10.3, 1);
  putS('lantern', { color: '#d9503f' }, -7.5, 7.8, 0, 2.45);
  // ---------- 2 teahouse lower floor (lower B) ----------
  putS('floor', { style: 'planks', w: 7.5, d: 8.5, y: 0.004 }, -3.75, 7.75);
  putS('plasterWall', { w: 7.5, color: '#e3d3b8' }, -3.75, 11.9);
  putS('lowTable', { cloth: '#4f86a8' }, -4.2, 6.2, 0, 0, 'tinyTable');
  putS('plasterWall', { w: 3.67, color: '#e3d3b8' }, 0, 5.335, 1); putS('plasterWall', { w: 4.17, color: '#e3d3b8' }, 0, 9.915, 1);
  putS('holeWall', { w: 0.66, h: 2.6 }, 0, 7.5, 1, 0, 'tinyHole'); zones.tinyHole.push(box(-0.35, 0.35, 7.3, 7.7, 0, 0.3));
  [4.6, 5.6, 9.4, 10.4].forEach(z => putS('cabinet', {}, -0.45, z, 3));
  putS('teaTable', {}, -5.6, 10.2); putS('teaTable', {}, -2.6, 10.6);
  putS('lanternString', { len: 6, n: 5, light: 3 }, -3.75, 3.9);
  // ---------- 3 courtyard (lower C) ----------
  putS('lowTable', { cloth: '#c9452f' }, 1.6, 10.6, 0, 0, 'giantTable');
  stair('stairsLow', 3.4, 4.6, 0);
  const CA = 3.4, CB = 5.8, CZ = 6.23, cart = put('woodCart', {}, CA, CZ, 0, 0, 'cartPiece', true);
  parts.cart = { setSlot(k) { cart.root.position.x = CA + (CB - CA) * Math.min(1, Math.max(0, k)); },
    aabb(k) { const x = CA + (CB - CA) * k - 0.15; return { minX: x - 0.95, maxX: x + 0.95, minZ: CZ - 0.53, maxZ: CZ + 0.53, y0: 0, y1: 1.0 }; } };
  dyn.cart = parts.cart.aabb(0);
  [[5.65, 5.68, 2.0, 0.05], [5.65, 6.78, 2.0, 0.05], [4.65, 6.23, 0.05, 1.15], [6.65, 6.23, 0.05, 1.15]].forEach(([x, z, w, d]) => K.mesh(K.G.box, '#e8b45a', w, 0.012, d, x, 0.008, z, stat));
  putS('plant', { s: 1.1, seed: 3 }, 0.9, 4.3); putS('plant', { s: 1.2, seed: 5 }, 6.7, 11.2);
  putS('lampPost', { light: 3 }, 6.8, 9.4, 3);
  putS('brickWall', { w: 8.5, h: 2.4 }, 7.5, 7.75, 1); putS('wallSign', { text: 'CLOSED|#9c3b2a|#fff4dc', w: 1.2, h: 0.36 }, 7.35, 7.75, 3, 1.7);
  // the closed old street below the sea-view platform (decor only)
  colliders.push(box(7.62, 16, 3.5, 12, 0, 3)); zones.closed.push(box(7.62, 16, 3.5, 12, 0, 3));
  [9.6, 13.4].forEach((x, i) => putS('woodHouse', { w: 3.6, h: 3.0, seed: 171 + i, door: false }, x, 6.6, 2, 0, null, true));
  putS('crates', { n: 3, color: '#6f6a62' }, 11.4, 10.2, 0, 0, null, true);

  // ---------- 4' back workbench (middle C) ----------
  putS('worktable', {}, 5.4, -3.6, 0, Y1);
  putS('drainGrate', {}, 1.0, 2.5, 0, Y1, 'drain');
  putS('brickWall', { w: 8, h: 2.2 }, 7.5, -0.5, 1, Y1);
  putS('plant', { s: 1.0, seed: 8 }, 0.6, -3.8, 0, Y1); putS('lanternString', { len: 5, n: 4 }, 6.9, -0.5, 1, Y1);
  // the teahouse: a solid building on the middle level (it cannot be entered; its back door is locked)
  putS('block', { w: 7.2, d: 8, h: 3.2, brick: true }, -3.75, -0.5, 0, Y1);
  putS('wallSign', { text: 'TEAHOUSE|#2a3b52|#f6e7c8', w: 3, h: 0.6 }, -3.75, 3.5, 0, Y1 + 2.1);
  putS('lockedDoor', {}, -0.13, -0.5, 1, Y1);
  putS('lanternString', { len: 7, n: 7, h: 0.8 }, -3.75, 3.2, 0, Y1 + 3.2, null, true); putS('lanternString', { len: 7, n: 7, h: 0.8 }, -3.75, -4.2, 0, Y1 + 3.2, null, true);
  // ---------- 4 side alley (middle A) ----------
  putS('crates', { n: 3, color: '#6f6a62' }, -12.4, -1.6, 0, Y1); putS('crates', { n: 2 }, -9.6, -0.4, 0, Y1);
  const ring = put('recoveryRing', { r: 0.9 }, -11.4, 1.6, 0, Y1, 'recovery'); zones.recovery.push(zoneOf(ring, { id: 'R1' }));
  put('pipeMouth', {}, -7.48, 2.2, 3, Y1, 'p1b');
  stair('stairsUp', -13.2, -3.4, Y1);
  put('bowlWindow', {}, -14.98, -0.4, 1, Y1, 'bowlWindow');
  putS('lanternString', { len: 6, n: 5, light: 3 }, -11.25, 3.0, 0, Y1);

  // ---------- 5 eave terrace (upper A): the Shadow can, the gap, the ledge, the swinging lantern ----------
  putS('lowTable', { cloth: '#6b3f8a' }, -14.0, -6.0, 1, Y2, 'shadowTable');
  [-9.65, -7.55].forEach(x => putS('shadowRail', { len: 1.0 }, x, -11.5, 1, Y2));
  zones.shadow.push(box(-14.6, -2.2, -12.0, -11.0, Y2, Y2 + 2.2)); zones.shadow[0].id = 'eave';
  zones.fall.push(box(-9.6, -7.6, -12.0, -11.0, Y2, Y2 + 2));
  put('swingLantern', { h: 2.8, arm: 1.0, light: 3, beamR: 1.1 }, -7.1, -10.4, 2, Y2, 'swing');
  zones.light.push(Object.assign({ id: 'swing', cycle: [2.5, 2.5] }, box(-8.4, -6.0, -12.0, -10.6, Y2, Y2 + 2.2)));
  putS('signBoard', { text: 'MIND THE GAP|#c9452f|#fff4dc', w: 1.1, h: 0.36, y: 0.8 }, -10.4, -7.6, 3, Y2);
  // ---------- 6 side alley (upper B): the tea-crate wall and the first seam ----------
  putS('crateWall', { len: 7.5, h: 2.4 }, -1.5, -8.25, 1, Y2);
  putS('teaTable', {}, -5.6, -6.2, 0, Y2); putS('teaTable', {}, -4.0, -9.0, 0, Y2);
  // ---------- 7 the taro-ball stall (upper C) ----------
  putS('nightStall', { w: 2.0, sign: 'TARO BALLS|#efe1c6|#6b3f8a', goods: 'taro', seed: 7, body: '#7a4e32' }, 3.6, -8.6, 0, Y2);
  putS('storageCabinet', {}, 6.6, -11.6, 0, Y2, 'cabinet');
  const b1 = putS('bambooBasket', {}, 0.5, -9.0, 1, Y2, 'basket1'), b2 = putS('bambooBasket', {}, 6.9, -5.4, 2, Y2, 'basket2');
  zones.hide.push(zoneOf(b1, { id: 'basket1' }), zoneOf(b2, { id: 'basket2' }));
  putS('potStool', {}, 0.6, -5.9, 0, Y2, 'pot');
  putS('lanternString', { len: 4, n: 4, light: 3 }, 3.2, -11.4, 0, Y2);
  // ---------- 8 the way home: four lanes from the upper level down to the sea-view platform ----------
  putS('signBoard', { text: 'CHOOSE YOUR WAY HOME|#efe1c6|#5a3422', w: 1.8, h: 0.4, y: 0.9 }, 11.2, -6.6, 0, Y2);
  stair('laneT', 8.6, -3.4, Y1, 1.2); putS('counter', { w: 1.5, d: 0.5, h: 0.95, gap: 0.22 }, 8.6, -4.85, 0, Y2);            // Tiny: under the low counter
  putS('brickWall', { w: 1.9, h: 1.2 }, 10.4, -4.62, 0, Y2); put('pipeMouth', {}, 10.4, -4.78, 2, Y2, 'p2a'); put('pipeMouth', {}, 10.4, -4.32, 0, Y1, 'p2b');   // Liquid: the drainpipe
  K.cyl(0.09, 1.3, '#7a8084', 10.75, Y1 + 0.95, -4.55, stat);
  stair('laneS', 12.2, -3.4, Y1, 1.2); putS('shadowRail', { len: 1.5 }, 12.2, -4.75, 0, Y2); putS('laneEave', { len: 2.8, w: 1.4, h: 2.4 }, 12.2, -3.4, 0, Y1);   // Shadow
  zones.shadow.push(Object.assign({ id: 'laneS' }, box(11.6, 12.8, -5.2, -1.6, Y1, Y2 + 2.2)));
  put('swingLantern', { h: 2.6, arm: 1.1, light: 2.5, beamR: 0.8 }, 11.05, -3.4, 1, Y1, 'laneLamp');
  zones.light.push(Object.assign({ id: 'laneLight', cycle: [2, 3] }, box(11.6, 12.8, -3.9, -2.9, Y1, Y2 + 2.2)));
  stair('laneG', 14.0, -3.4, Y1, 1.2);                                                                                       // Giant: push the crate
  const GZ0 = -1.7, GZ1 = 0.2, crate = put('heavyCrate', { s: 1.2 }, 14.0, GZ0, 0, Y1, 'cratePiece', true);
  parts.crate = { setSlot(k) { crate.root.position.z = GZ0 + (GZ1 - GZ0) * Math.min(1, Math.max(0, k)); },
    aabb(k) { const z = GZ0 + (GZ1 - GZ0) * k; return { minX: 13.4, maxX: 14.6, minZ: z - 0.6, maxZ: z + 0.6, y0: Y1, y1: Y1 + 1.2 }; } };
  dyn.crate = parts.crate.aabb(0);
  // the sea-view platform (middle D)
  putS('lampPost', { light: 3 }, 14.3, 2.6, 3, Y1); putS('bench', { len: 1.6 }, 10.0, 2.7, 0, Y1);

  const merged = mergeStatic(THREE, stat);
  const W = n => parts[n].world.points, lift = (p, y) => [p[0], y, p[2]];
  const points = {
    spawn: [-12.2, 0, 9.4], box: [-13.2, 0, 10.2], finishBox: [12.0, Y1, 1.7], sign: W('sign').use,
    canTiny: W('tinyTable').top, tinyHoleW: [-0.55, 0, 7.5], tinyHoleE: [0.55, 0, 7.5],
    canGiant: W('giantTable').top, cartPush: [CA - 1.4, 0, CZ], cartSlotA: [CA, 0, CZ], cartSlotB: [CB, 0, CZ],
    canLiquid: [5.4, Y1 + 0.8, -3.6], drain: W('drain').flow, pipeExit: W('p1b').flow, recovery: [-11.4, Y1, 1.6],
    canShadow: W('shadowTable').top, ledgeWest: [-10.0, Y2, -11.5], ledgeEast: [-7.2, Y2, -11.5], shadowLanding: [-6.2, Y2, -11.5],
    mainCan: W('cabinet').can, cabinetUse: W('cabinet').use, potLid: W('pot').use, hideA: W('basket1').hide, hideB: W('basket2').hide,
    ashouStart: [5.9, Y2, -10.7], ashouGuard: [12.9, Y1, 0.4],
    laneTTop: [8.6, Y2, -5.4], laneTBottom: [8.6, Y1, -1.8], laneLTop: W('p2a').flow, laneLBottom: W('p2b').flow,
    laneSTop: [12.2, Y2, -5.4], laneSBottom: [12.2, Y1, -1.4], laneGTop: [14.0, Y2, -5.2], cratePush: [14.0, Y1, -2.7], crateSlotA: [14.0, Y1, GZ0], crateSlotB: [14.0, Y1, GZ1],
    bowl: W('bowlWindow').bowl,
    CP1: [-12.2, 0, 9.4], CP2: [-6.3, 0, 7.8], CP3: [1.4, 0, 8.4], CP4: [-13.0, Y1, 2.2], CP5: [6.0, Y1, 2.2], CP6: [-12.6, Y2, -5.6], CP7: [-5.0, Y2, -10.2], CP8: [9.4, Y1, 1.0]
  };
  const pipes = [{ id: 'P1', a: points.drain, b: points.pipeExit }, { id: 'P2', a: points.laneLTop, b: points.laneLBottom }];
  const anchors = [
    { id: 'S1a', pair: 'S1b', position: [-2.15, Y2, -7.2], forward: [-1, 0, 0], landing: [-2.6, -7.2], free: true },   // west face of the tea-crate wall
    { id: 'S1b', pair: 'S1a', position: [-0.85, Y2, -7.2], forward: [1, 0, 0], landing: [-0.4, -7.2], free: true }      // east face (the taro stall side)
  ];
  const patrols = { ashou: [[1.3, -10.7], [5.9, -10.7], [5.9, -6.2], [1.3, -6.2]] };
  const look = Object.assign({}, NIGHT, { sky: '#9fc0d0', ground: '#2f5458', hemi: 0.74, sun: '#bcd6ee', sunI: 0.7, bg: '#1c3440', fog: ['#1c3440', 20, 80] });
  return { root, colliders, dyn, floors, ramps, zones, pipes, points, anchors, patrols, lights, parts, look, size: [32, 24], merged, update(t) { ups.forEach(f => f(t)); } };
}
