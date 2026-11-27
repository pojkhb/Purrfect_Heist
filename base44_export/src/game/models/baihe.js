/* Purrfect Heist: Midnight Bites of Taiwan — models part 17: baihe.js — "Baihe: Lotus Dream", the main stealth level, 48 x 36 m.
   buildBaihe(THREE) -> { root, colliders, dyn, floors, ramps, zones, pipes, points, anchors, patrols, lights, parts, look, size, merged, update(t) }
   World: x -24..24, z -18..18 (north = -Z). A dream of lotus fields, a red-brick farm village, a mango-tree tunnel, a hot-spring hill street.
   Original layout (not a survey of the real places); natural spots (the ponds, the mango trees, the water-and-fire spring) are decoration only.
     South-west: the start yard with box B1. South: the village road with the low table and C1 (the Tiny can).
     West: the lotus field (four ponds and dikes, zones.water is the dike the sluice floods), the west lane, the barn yard with the closed barn:
       C2 (the Giant can) is inside, reached only through the Tiny hole in the barn's east wall (points.barnHole -> barnHoleIn).
     Centre: the village plaza with a big tree, two stalls, the towel rail over the east road (I7), the seam house (I5: anchors I5a <-> I5b).
     North-centre: two mango hills with the tree tunnel between them (zones.shadow 'tunnel'); the wind chimes hang at its south mouth (I3).
     North-east (y 2.4): the hot-spring street up the stairs; the wooden cart (I1, Giant) blocks the foot of the stairs
       (parts.cart.setSlot 0 -> 1, blocker parts.cart.aabb(k)); a steam vent at the top of the stairs (I6, parts.vent.setSteam, zones.steam);
       the back yard behind the house row (alley at x 16.6..18) with the hot spring and C3 (the Liquid can); seam S2a <-> S2b through a house.
     East: the water-and-fire spring and its deck (zones.light 'fire'). South-east: the creek with a bridge and box B2.
   Abilities at the start: Normal, Cat Seam, meow. Take each can back to a box (B1 or B2) and open it there: C1 = Tiny, C2 = Giant, C3 = Liquid;
   when all three are open Miro also gets Shadow and the level is won.
   Dogs: ashou (sight, the west lane and the barn yard), bibi (sniff, around the mango hills and the village), paopao (mop, the hill street).
   Interactions: I1 cart (Giant), I2 sluice gate (points.sluiceUse, parts.sluice.setOpen: floods the middle dike = zones.water while open),
     I3 wind chimes (points.chimeUse, parts.chime.ring(t)), I4 the barn's Tiny hole, I5/S2 seams, I6 steam vent, I7 towel (points.towelRope / towelDrop).
*/
import { kit } from './kit.js';
import { piece, place, NIGHT, H } from './scenery.js';
import './scenery_lukang.js';
import './scenery_anping.js';
import './scenery_shenkeng.js';
import './scenery_jiufen.js';
import { mergeStatic } from './scenery_tw.js';

export function buildBaihe(THREE) {
  const K = kit(THREE), root = K.group(), stat = K.group(0, 0, 0, root), colliders = [], dyn = {}, lights = [], ups = [], parts = {};
  const zones = { shadow: [], light: [], water: [], steam: [], hide: [] };
  const add = (parent, kind, o, x, z, turns, y, name, noCol) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, parent);
    if (!noCol) colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  const put = (...a) => add(root, ...a), putS = (...a) => add(stat, ...a);
  const Y2 = 2.4, box = (x0, x1, z0, z1, y0, y1) => ({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: y0 || 0, y1: y1 == null ? (y0 || 0) + 2 : y1 });
  const zoneOf = (p, extra) => { const z = p.zone, wp = p.root.position; const cs = Math.round(Math.cos(p.root.rotation.y)), sn = Math.round(Math.sin(p.root.rotation.y));
    const cx = wp.x + z.x * cs + z.z * sn, cz = wp.z - z.x * sn + z.z * cs, w = Math.abs(cs) ? z.w : z.d, d = Math.abs(cs) ? z.d : z.w;
    return Object.assign({ minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, y0: wp.y + z.y0, y1: wp.y + z.y1 }, extra || {}); };
  const tint = (style, w, d, x, z, t, y) => putS('floorTint', { style, w, d, tint: t, y: y || 0.004 }, x, z, 0, 0, null, true);

  // ---------- ground ----------
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), K.mat('#44603e')); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.01; ground.receiveShadow = true; stat.add(ground);
  const floors = [{ minX: -24, maxX: 24, minZ: -6, maxZ: 18, y: 0 }, { minX: -24, maxX: 9, minZ: -18, maxZ: -6, y: 0 }, { minX: 9, maxX: 24, minZ: -18, maxZ: -6, y: Y2 }];
  const ramps = [{ id: 'hillStairs', minX: 11.2, maxX: 12.8, minZ: -6.0, maxZ: -2.4, yAtMinZ: Y2, yAtMaxZ: 0 }];
  putS('hillBackdrop', { colors: ['#1c2e2a', '#283d3a'], moon: [30, 28, -54], lights: 70 }, 0, 0, 0, 0, null, true);
  // paths
  tint('pave', 12, 9, -18, 13.5, '#d8c2a8'); tint('pave', 22, 4, -1, 14, '#cdb59a'); tint('pave', 2.6, 21, -10.5, 1.5, '#cdb59a');
  tint('pave', 12, 10.6, -18, -12.7, '#b89f80'); tint('pave', 21, 1.6, -1.5, -17.2, '#b89f80'); tint('pave', 7, 3, 8.5, 1.5, '#cdb59a');
  tint('pave', 1.6, 17, -17.6, -0.5, '#a98d6e'); tint('pave', 12.2, 1.6, -17.9, -1.8, '#a98d6e'); tint('pave', 14, 8.6, 17, 13.7, '#d8c2a8');
  tint('planks', 6, 3.4, 18.0, 4.6, '#d9c2a0', 0.006);
  const plaza = H.mk(THREE, new THREE.CircleGeometry(5.6, 48), H.tmat(THREE, 'stone', null, 0, { color: '#cfc6b4' }), 0, 0.006, 4.5, stat, false); plaza.rotation.x = -Math.PI / 2;
  { const uv = plaza.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 7, uv.getY(i) * 7); }

  // ---------- B1 start yard (south-west) ----------
  [-22, -18, -14].forEach((x, i) => putS('house', { w: 4, h: 3.2, seed: 301 + i, lit: 0.7 }, x, 18.15, 2));
  putS('woodFence', { len: 5.6 }, -21.2, 8.9); putS('woodFence', { len: 4.8 }, -14.4, 8.9);
  putS('lanternPost', { light: 3 }, -14.0, 15.8, 3); putS('crates', { n: 3 }, -23.0, 11.0); putS('sacks', { n: 3 }, -22.6, 12.6);
  putS('wallSign', { text: 'BAIHE|#2F4A6B|#f6e7c8', w: 1.6, h: 0.42 }, -18, 17.98, 2, 2.6);
  // ---------- the lotus field (west): four ponds, the dikes, the sluice gate (I2) ----------
  [[-20.9, -5.0, 21], [-14.3, -5.0, 22], [-20.9, 1.4, 23], [-14.3, 1.4, 24]].forEach(([x, z, sd]) => putS('lotusPond', { w: 4.7, d: 4.5, seed: sd }, x, z));
  const slu = put('sluiceGate', { w: 1.4, flowLen: 10.4 }, -12.3, -1.8, 3, 0, 'sluice'); zones.water.push(Object.assign({ id: 'dike', whenOpen: 'sluice' }, box(-23.0, -12.4, -2.6, -1.0, 0, 0.5)));
  putS('signBoard', { text: 'LOTUS FIELD|#efe1c6|#4f7f55', w: 1.2, h: 0.36, y: 0.8 }, -17.6, 6.4, 0);
  for (let i = 0; i < 9; i++) putS('tree', { s: 1.1, seed: 400 + i, col: false }, -24.8, -17 + i * 3.6, 0, 0, null, true);
  // ---------- the barn yard (north-west) with the closed barn (C2 inside, I4 Tiny hole) ----------
  putS('warehouse', { w: 6, d: 4.4, h: 3.0, holeZ: 0.9, light: 2 }, -19.5, -14.0, 0, 0, 'barn');
  putS('lanternPost', { light: 3 }, -13.6, -12.6, 3); putS('sieveStand', { tiers: 2 }, -14.6, -16.6); putS('crates', { n: 2, color: '#6f9e6a' }, -23.0, -9.2);
  putS('woodFence', { len: 9 }, -16.5, -17.95);
  // ---------- the west lane, the seam house (I5) and the village ----------
  putS('block', { w: 4, d: 6, h: 3.2, brick: true }, -7.0, 1.0); putS('block', { w: 3, d: 4, h: 3.0, brick: true }, -6.5, 9.0); putS('block', { w: 3, d: 2.2, h: 3.0, brick: true }, 6.5, -1.6);
  put('bowlWindow', {}, -4.98, 9.4, 1, 0, 'bowlWindow');
  putS('banyan', { seed: 12 }, 0, 4.5);
  putS('nightStall', { sign: 'LOTUS SEED SOUP|#efe1c6|#b05a78', goods: 'lotus', seed: 51 }, -2.6, 10.8, 2);
  putS('nightStall', { sign: 'MANGO ICE|#f2c14e|#5a3422', goods: 'mango', seed: 52 }, 2.8, 10.8, 2);
  putS('nightStall', { sign: 'HOT TOWELS|#4f86a8|#ffffff', goods: 'tea', seed: 53 }, 7.6, 5.2, 3);
  put('towelRail', { len: 2.6 }, 9.6, 1.5, 1, 0, 'towelRail');
  putS('parasolTable', { seed: 61 }, -2.2, 6.9); putS('parasolTable', { seed: 62 }, 3.4, 1.6);
  putS('lanternString', { len: 6, n: 6, light: 3 }, 0, -0.6); putS('lampPost', { light: 3 }, 4.6, 8.8, 3);
  putS('lowTable', { cloth: '#4f86a8' }, -5.2, 12.6, 0, 0, 'c1Table');
  [-10, -6, -2, 2, 6, 10].forEach((x, i) => putS('house', { w: 4, h: 3.2, seed: 311 + i, lit: 0.7, style: i % 3 === 1 ? 'plaster' : 'brick', color: '#d9cdb6' }, x, 18.15, 2));
  putS('plant', { s: 1.2, seed: 7 }, -8.6, 12.2); putS('plant', { s: 1.1, seed: 9 }, 8.6, 12.0);
  // ---------- the mango hills and the tree tunnel; the wind chimes (I3) at its south mouth ----------
  putS('hillMound', { w: 5.2, d: 10.8, h: 3.2, seed: 53 }, -4.3, -11.0); putS('hillMound', { w: 5.2, d: 10.8, h: 3.2, seed: 57 }, 4.3, -11.0);
  const tun = putS('treeTunnel', { len: 10.8, w: 2.4, seed: 41 }, 0, -11.0); zones.shadow.push(zoneOf(tun, { id: 'tunnel' }));
  put('windChime', { w: 2.4, h: 2.6 }, 0, -5.2, 0, 0, 'chime');
  putS('signBoard', { text: 'MANGO TUNNEL|#efe1c6|#2f6a3c', w: 1.3, h: 0.36, y: 0.8 }, -2.6, -4.4, 0);
  putS('woodFence', { len: 18 }, 0, -17.95);
  for (let i = 0; i < 6; i++) putS('tree', { s: 1.3, seed: 420 + i, mango: true, col: false }, -11 + i * 4.4, -19.2, 0, 0, null, true);

  // ---------- the hot-spring street (north-east, y 2.4) ----------
  putS('terrace', { w: 15, d: 12, h: Y2, seed: 11 }, 16.5, -12.0);
  putS('stairs', { w: 1.6, len: 3.6, h: Y2 }, 12.0, -4.2, 0, 0, 'hillStairs');
  const CA = 12.0, CB = 14.6, CZ = -1.87, cart = put('woodCart', {}, CA, CZ, 0, 0, 'cartPiece', true);
  parts.cart = { setSlot(k) { cart.root.position.x = CA + (CB - CA) * Math.min(1, Math.max(0, k)); },
    aabb(k) { const x = CA + (CB - CA) * k - 0.15; return { minX: x - 0.95, maxX: x + 0.95, minZ: CZ - 0.53, maxZ: CZ + 0.53, y0: 0, y1: 1.0 }; } };
  dyn.cart = parts.cart.aabb(0);
  putS('parapet', { len: 2.0 }, 10.0, -6.15, 0, Y2); putS('parapet', { len: 11 }, 18.5, -6.15, 0, Y2);
  const vent = put('steamVent', { w: 1.0, zw: 3.2, zd: 2.6, seed: 63 }, 12.0, -7.4, 0, Y2, 'vent'); zones.steam.push(zoneOf(vent, { id: 'I6' }));
  [[11.0, 4, 'HOT SPRING INN|#2F4A6B|#f6e7c8', 'INN|#efe1c6|#2F4A6B'], [14.8, 3.6, 'MUD BATH|#7a4e32|#f6e7c8', 'BATH|#efe1c6|#7a4e32'], [20.0, 4, 'TEA HOUSE|#5F9C8E|#f6e7c8', 'TEA|#efe1c6|#5F9C8E'], [23.0, 2, false, null]]
    .forEach(([x, w, sign, vs], i) => putS('shophouse', { w, h: 5.0 + (i % 2) * 0.6, seed: 331 + i, sign, vsign: vs, shop: sign !== false }, x, -10.6, 0, Y2));
  [11, 15, 19, 23].forEach((x, i) => putS('house', { w: 4, h: 3.2, seed: 341 + i, lit: 0.6 }, x, -18.15, 0, Y2));
  putS('hotSpring', { r: 2.0 }, 12.6, -14.6, 0, Y2);
  putS('lowTable', { cloth: '#5F9C8E' }, 21.2, -16.2, 0, Y2, 'c3Table'); putS('crates', { n: 2 }, 23.4, -17.0, 0, Y2); putS('waterJar', {}, 18.8, -16.6, 0, Y2);
  putS('lampPost', { light: 3 }, 22.6, -7.0, 3, Y2); putS('lanternString', { len: 5, n: 5 }, 17.3, -6.6, 0, Y2);
  // ---------- the water-and-fire spring (east) ----------
  const wf = putS('waterFire', { r: 1.5, light: 4 }, 18.0, 1.6, 0, 0, 'waterFire'); zones.light.push(zoneOf(wf, { id: 'fire' }));
  putS('brickWall', { w: 2.0, h: 2.2 }, 14.2, 3.0, 1); putS('signBoard', { text: 'WATER & FIRE SPRING|#2e2024|#f2a23c', w: 1.8, h: 0.4, y: 0.9 }, 18.0, 7.0, 2);
  [[13.6, -1.2], [22.4, -1.6], [23.0, 4.4], [21.2, 6.6]].forEach(([x, z], i) => putS('tree', { s: 1.2, seed: 440 + i }, x, z));
  // ---------- the creek, the bridge and box B2 (south-east) ----------
  [[13.6, 5.2], [20.9, 6.2]].forEach(([x, L]) => putS('canal', { len: L, w: 0.9 }, x, 8.6)); putS('bridge', { w: 1.6, len: 1.5 }, 17.0, 8.6);   // the creek leaves a gap under the bridge
  { const wt = H.mk(THREE, new THREE.PlaneGeometry(13, 0.9), new THREE.MeshStandardMaterial({ color: '#4f8a86', roughness: 0.35 }), 17.5, 0.008, 8.6, stat, false); wt.rotation.x = -Math.PI / 2; }   // creek water above the ground plane
  [14, 18, 22].forEach((x, i) => putS('house', { w: 4, h: 3.2, seed: 351 + i, lit: 0.7 }, x, 18.15, 2));
  putS('lampPost', { light: 3 }, 22.8, 12.0, 3); putS('woodFence', { len: 8 }, 23.9, 13.8, 1); putS('crates', { n: 2, color: '#6f9e6a' }, 23.0, 16.6);
  // ---------- world edges ----------
  [[-24.6, -24.05, -18.6, 18.6], [24.05, 24.6, -18.6, 18.6], [-24.6, 24.6, -18.6, -18.05], [-24.6, 24.6, 18.05, 18.6]].forEach(b => colliders.push(box(...b, 0, 4)));
  for (let i = 0; i < 7; i++) putS('tree', { s: 1.2, seed: 460 + i, col: false }, 25.0, -4 + i * 3.4, 0, 0, null, true);

  const merged = mergeStatic(THREE, stat);
  const W = n => parts[n].world.points;
  const points = {
    spawn: [-18.8, 0, 14.4], boxB1: [-20.0, 0, 15.2], boxB2: [19.5, 0, 14.4],
    canTiny: W('c1Table').top, canGiant: W('barn').can, canLiquid: W('c3Table').top,
    barnHole: W('barn').hole, barnHoleIn: W('barn').holeIn, barnDoor: W('barn').door,
    cartPush: [CA - 1.6, 0, CZ], cartSlotA: [CA, 0, CZ], cartSlotB: [CB, 0, CZ], stairsBottom: [12.0, 0, -2.0], stairsTop: [12.0, Y2, -6.6],
    sluiceUse: [-11.2, 0, -1.8], chimeUse: W('chime').use, towelRope: W('towelRail').rope, towelDrop: W('towelRail').drop, vent: [12.0, Y2, -7.4],
    fire: W('waterFire').fire, bowl: W('bowlWindow').bowl,
    ashouStart: [-10.4, 0, 9.0], bibiStart: [-8.0, 0, -4.6], paopaoStart: [10.2, Y2, -7.7],
    cpStart: [-18.8, 0, 14.4], cpVillage: [-1.0, 0, 13.4], cpField: [-17.6, 0, 6.4], cpTunnel: [0, 0, -3.4], cpStreet: [10.4, Y2, -7.2], cpDeck: [15.6, 0, 5.4], cpB2: [17.4, 0, 12.0]
  };
  const anchors = [
    { id: 'I5a', pair: 'I5b', position: [-9.05, 0, 1.0], forward: [-1, 0, 0], landing: [-9.5, 1.0] },     // seam house, west lane side
    { id: 'I5b', pair: 'I5a', position: [-4.95, 0, 1.0], forward: [1, 0, 0], landing: [-4.5, 1.0] },      // seam house, plaza side
    { id: 'S2a', pair: 'S2b', position: [23.0, Y2, -10.95], forward: [0, 0, -1], landing: [23.0, -11.4] },  // the small house next to the tea house, back-yard side
    { id: 'S2b', pair: 'S2a', position: [23.0, Y2, -10.3], forward: [0, 0, 1], landing: [23.0, -9.85] }     // the small house, street side
  ];
  const patrols = {
    ashou: [[-10.4, 9.0], [-10.4, -8.1], [-15.2, -8.1], [-15.2, -11.6], [-10.6, -11.6]],
    bibi: [[-8.0, -4.6], [-8.0, -17.2], [8.5, -17.2], [8.5, 1.5], [10.8, 1.5], [10.8, 7.0], [5.6, 9.6], [-3.4, 9.6], [-4.0, -3.4]],
    paopao: [[10.2, -7.7], [17.3, -7.7], [17.3, -12.6], [22.6, -12.6], [22.6, -15.0], [17.3, -15.0], [17.3, -8.2]]
  };
  const look = Object.assign({}, NIGHT, { sky: '#a8c4b8', ground: '#36503c', hemi: 0.78, sun: '#c8dcd2', sunI: 0.75, bg: '#1a2a2c', fog: ['#1a2a2c', 18, 70] });
  return { root, colliders, dyn, floors, ramps, zones, pipes: [], points, anchors, patrols, lights, parts, look, size: [48, 36], merged, update(t) { ups.forEach(f => f(t)); } };
}
