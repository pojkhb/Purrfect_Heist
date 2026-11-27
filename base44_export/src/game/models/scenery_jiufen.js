/* Purrfect Heist: Midnight Bites of Taiwan — models part 12: scenery_jiufen.js — Jiufen lantern hill-town set pieces (original designs).
   Importing this file registers more kinds for piece(THREE, kind, opts) from scenery.js (same rules: faces +Z, colliders, points):
     terrace (solid stone level block; its south face is the retaining wall), stairs (walkable steps, rising toward -Z), parapet,
     teahouse (two-storey facade: door, balcony, lanterns), shadeCurtain (setDrop(0..1)), lampPost (strong light), block (closed building),
     taroStall, teaTable, seaBackdrop (sea, islands and mountains far away; no colliders)
   Blue-green night, amber windows, red lanterns (self-lit; only a few real lights). Heights are data: see jiufen.js floors/ramps.
*/
import { kit } from './kit.js';
import { addPieces, H } from './scenery.js';
import './scenery_lukang.js';
const { rng, tmat, uvBox, mk, win, hangLantern } = H;
const LEGS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

const JIUFEN = {
  terrace(c) { const { THREE, K, o, root } = c, w = o.w || 10, d = o.d || 5, h = o.h || 1.2;
    mk(THREE, uvBox(THREE, w, h, d, 1.6, 1.0), tmat(THREE, 'stone', null, 0, { color: '#c3c7c0' }), 0, h / 2, 0, root);
    const top = mk(THREE, new THREE.PlaneGeometry(w, d), tmat(THREE, 'stone', null, 0, { color: '#d8d6cc' }), 0, h + 0.003, 0, root, false); top.rotation.x = -Math.PI / 2;
    const uv = top.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / 1.6, uv.getY(i) * d / 1.6);
    const q = rng(o.seed || 5); for (let i = 0; i < Math.round(w / 1.5); i++) { const m = K.ball(0.18 + q() * 0.2, 0.08, 0.06, '#5f7f55', -w / 2 + q() * w, 0.2 + q() * (h - 0.3), d / 2 + 0.02, root); m.castShadow = false; }   // moss
    c.col(0, 0, w, d, 0, h); },
  stairs(c) { const { K, o, root } = c, w = o.w || 1.4, L = o.len || 2.2, h = o.h || 1.2, n = Math.max(3, Math.round(h / 0.17));
    for (let i = 0; i < n; i++) { const y = (i + 1) * h / n, z = L / 2 - (i + 0.5) * L / n; K.rbox(w, y, L / n + 0.02, 0.02, i % 2 ? '#b9b8ae' : '#c9c8bd', 0, y / 2, z, root); }
    [-1, 1].forEach(s => { K.rbox(0.18, h + 0.4, L, 0.03, '#9d998f', s * (w / 2 + 0.09), (h + 0.4) / 2, 0, root); c.col(s * (w / 2 + 0.09), 0, 0.18, L, 0, h + 0.4); });
    c.pt('bottom', 0, 0, L / 2); c.pt('top', 0, h, -L / 2); },                                    // walk data: a ramp from y 0 at +Z to y h at -Z
  parapet(c) { const { K, o, root } = c, L = o.len || 4, h = 0.45;
    K.rbox(L, h, 0.2, 0.04, '#b3ab9c', 0, h / 2, 0, root); K.rbox(L + 0.04, 0.06, 0.26, 0.02, '#cfc6b4', 0, h + 0.03, 0, root);
    for (let x = -L / 2; x <= L / 2 + 0.01; x += 1.5) K.rbox(0.24, h + 0.12, 0.26, 0.03, '#a9a397', x, (h + 0.12) / 2, 0, root);
    c.col(0, 0, L, 0.2, 0, h + 0.06); },
  teahouse(c) { const { THREE, K, o, root } = c, w = o.w || 8, h1 = 2.6, h2 = 2.0, t = 0.3, ft = t / 2, wood = tmat(THREE, 'planks', null, 0, { color: '#8a5a3a' });
    mk(THREE, uvBox(THREE, w, h1, t, 1.4, 1.4), wood, 0, h1 / 2, 0, root); mk(THREE, uvBox(THREE, w, h2, t, 1.2, 0.9), tmat(THREE, 'brick'), 0, h1 + h2 / 2, -0.4, root);
    K.rbox(w + 0.2, 0.16, 1.1, 0.03, '#5a3422', 0, h1 + 0.08, 0.15, root);                                                                 // balcony floor
    for (let x = -w / 2 + 0.2; x <= w / 2 - 0.1; x += 0.4) K.rbox(0.05, 0.5, 0.05, 0.01, '#5a3422', x, h1 + 0.4, 0.66, root); K.rbox(w, 0.06, 0.08, 0.02, '#5a3422', 0, h1 + 0.66, 0.66, root);
    const e1 = mk(THREE, uvBox(THREE, w + 0.4, 0.07, 1.4, 0.6, 0.6), tmat(THREE, 'roof'), 0, h1 - 0.05, 0.6, root); e1.rotation.x = 0.32;    // lower eave (the shadow band below)
    const e2 = mk(THREE, uvBox(THREE, w + 0.6, 0.08, 1.3, 0.6, 0.6), tmat(THREE, 'roof'), 0, h1 + h2 + 0.25, 0.0, root); e2.rotation.x = 0.4;
    [-1, 1].forEach(s => K.rbox(0.3, 0.1, 0.16, 0.04, '#4e2a22', s * (w / 2 + 0.35), h1 + h2 + 0.62, -0.25, root).rotation.z = s * 0.6);
    const dx = o.doorX || 0; K.rbox(1.3, 2.1, 0.06, 0.02, '#3e2c20', dx, 1.05, ft + 0.01, root);
    const door = [-1, 1].map(s => { const g = K.group(dx + s * 0.6, 0, ft + 0.04, root), q = K.group(-s * 0.29, 1.0, 0, g); K.rbox(0.58, 1.96, 0.05, 0.015, '#7a4a2c', 0, 0, 0, q); K.torus(0.04, 0.008, '#c9a25a', -s * 0.2, 0.0, 0.04, q); return g; });
    for (let i = 0; i < 4; i++) { const x = -w / 2 + (i + 0.5) * w / 4; if (Math.abs(x - dx) > 1.0) win(c, x, 1.45, t, 0.9, 0.8, true); win(c, x, h1 + 1.0, t + 0.8, 0.7, 0.6, i % 2 === 0); }
    mk(THREE, new THREE.PlaneGeometry(1.8, 0.5), tmat(THREE, 'sign', o.sign || '茶館|#2a3b52|#f6e7c8', 0.35), dx, 2.35, ft + 0.05, root, false);
    for (let i = 0; i < 5; i++) hangLantern(c, -w / 2 + 0.8 + i * (w - 1.6) / 4, h1 - 0.15, 1.05, '#d9503f', 0);
    if (o.light) hangLantern(c, dx, h1 - 0.15, 1.05, '#e8a64c', o.light);
    const L0 = -w / 2, R0 = w / 2; c.col((L0 + dx - 0.65) / 2, 0, dx - 0.65 - L0, t, 0, h1 + h2); c.col((dx + 0.65 + R0) / 2, 0, R0 - dx - 0.65, t, 0, h1 + h2); c.col(dx, 0, 1.3, t, 2.1, h1 + h2);
    const setDoor = k => { door[0].rotation.y = -k * 1.4; door[1].rotation.y = k * 1.4; }; setDoor(0);
    c.pt('door', dx, 0, ft + 0.5); c.pt('doorInside', dx, 0, -ft - 0.5);
    return { setDoor, dyn: { door: { x: dx, z: 0, w: 1.2, d: 0.3, y0: 0, y1: 2.0 } }, zone: { x: 0, z: ft + 0.6, w: w, d: 1.2, y0: 0, y1: 2.2 } }; },
  shadeCurtain(c) { const { THREE, K, o, root } = c, w = o.w || 3.6, h = o.h || 2.4, cm = K.cloth('#2F4A6B', { side: THREE.DoubleSide });
    [-1, 1].forEach(s => { K.rbox(0.12, h + 0.2, 0.12, 0.02, '#5a3422', s * w / 2, (h + 0.2) / 2, 0, root); c.col(s * w / 2, 0, 0.2, 0.2, 0, h + 0.2); });
    K.cyl(0.08, w + 0.2, '#6b4630', 0, h + 0.1, 0, root).rotation.z = Math.PI / 2;
    const cl = K.group(0, h + 0.05, 0, root), sheet = K.rbox(w - 0.2, 1, 0.02, 0.005, cm, 0, -0.5, 0, cl); sheet.castShadow = true;
    const bar = K.rbox(w - 0.1, 0.06, 0.06, 0.02, '#5a3422', 0, -1, 0, cl);
    const crank = K.group(w / 2 + 0.18, 1.0, 0, root); K.cyl(0.1, 0.05, '#8a8f92', 0, 0, 0, crank).rotation.z = Math.PI / 2; K.rbox(0.04, 0.2, 0.04, 0.01, '#c2412e', 0.03, 0.1, 0, crank);
    const setDrop = k => { const L = 0.25 + Math.min(1, Math.max(0, k)) * (h - 0.6); sheet.scale.y = L; sheet.position.y = -L / 2; bar.position.y = -L; crank.rotation.x = k * 6; }; setDrop(o.drop || 0);
    c.pt('crank', w / 2 + 0.4, 0, 0.35); return { setDrop }; },
  lampPost(c) { const { K, o, root } = c, H2 = o.h || 2.8;
    K.cyl(0.06, H2, '#2e3440', 0, H2 / 2, 0, root); K.cyl(0.18, 0.08, '#2e3440', 0, 0.04, 0, root); K.rbox(0.06, 0.06, 0.5, 0.01, '#2e3440', 0, H2 - 0.05, 0.22, root);
    const head = K.ball(0.16, 0.12, 0.16, K.glow('#fff1c4', 2.2), 0, H2 - 0.18, 0.45, root); head.castShadow = false; K.cone(0.22, 0.14, '#2e3440', 0, H2 - 0.06, 0.45, root);
    if (o.light) { const l = new c.THREE.PointLight('#ffe7b0', o.light, 7, 2); l.position.set(0, H2 - 0.3, 0.45); root.add(l); c.lights.push(l); }
    c.pt('light', 0, H2 - 0.2, 0.45); c.col(0, 0, 0.2, 0.2, 0, H2); },
  block(c) { const { THREE, K, o, root } = c, w = o.w || 3, d = o.d || 2, h = o.h || 3;
    mk(THREE, uvBox(THREE, w, h, d, 1.2, 0.9), o.brick ? tmat(THREE, 'brick') : tmat(THREE, 'planks', null, 0, { color: '#8a6a50' }), 0, h / 2, 0, root);
    const r = mk(THREE, uvBox(THREE, w + 0.4, 0.08, d + 0.4, 0.6, 0.6), tmat(THREE, 'roof'), 0, h + 0.04, 0, root); r.castShadow = true;
    win(c, 0, h * 0.6, d, Math.min(1.0, w * 0.35), 0.6, true); c.col(0, 0, w, d, 0, h); },
  taroStall(c) { const { THREE, K, root } = c;
    K.rbox(1.6, 0.8, 0.7, 0.04, '#7a4e32', 0, 0.4, 0, root); K.rbox(1.7, 0.06, 0.8, 0.02, '#a8754a', 0, 0.83, 0, root);
    [[-0.45, '#b8a2c8'], [0, '#e8c27a'], [0.45, '#f2ead8']].forEach(([x, col]) => { K.cyl(0.18, 0.12, '#e9eef0', x, 0.92, -0.05, root); for (let k = 0; k < 6; k++) K.ball(0.04, 0.04, 0.04, col, x + Math.cos(k) * 0.08, 0.99, -0.05 + Math.sin(k) * 0.08, root); });
    mk(THREE, new THREE.PlaneGeometry(1.1, 0.3), tmat(THREE, 'sign', '芋圓|#efe1c6|#6b3f8a', 0.2), 0, 0.5, 0.356, root, false);
    LEGS.forEach(([a, b]) => K.cyl(0.02, 1.2, '#5a3422', a * 0.78, 1.45, b * 0.35, root)); const rf = mk(THREE, uvBox(THREE, 1.8, 0.04, 0.95, 0.9, 0.9), tmat(THREE, 'stripe', '#efe1c6|#9c3b2a'), 0, 2.07, 0, root); rf.rotation.x = 0.1;
    c.col(0, 0, 1.7, 0.8, 0, 1.0); },
  teaTable(c) { const { K, root } = c; K.rbox(0.9, 0.05, 0.6, 0.02, '#7a4e32', 0, 0.48, 0, root); LEGS.forEach(([a, b]) => K.rbox(0.05, 0.46, 0.05, 0.01, '#5a3422', a * 0.4, 0.23, b * 0.25, root));
    K.ball(0.07, 0.06, 0.07, '#5E8584', -0.1, 0.56, 0, root); [0.12, 0.25].forEach(x => K.cyl(0.03, 0.04, '#e9eef0', x, 0.52, 0.05, root));
    c.col(0, 0, 0.9, 0.6, 0.42, 0.52); LEGS.forEach(([a, b]) => c.col(a * 0.4, b * 0.25, 0.07, 0.07, 0, 0.5)); },
  seaBackdrop(c) { const { THREE, K, o, root } = c, sea = new THREE.Mesh(new THREE.PlaneGeometry(260, 140), new THREE.MeshBasicMaterial({ color: o.sea || '#1f4a5a', fog: true }));
    sea.rotation.x = -Math.PI / 2; sea.position.set(0, -9, 70); root.add(sea);
    const q = rng(9), ridge = (z, y, col, n, amp) => { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(K.G.sphereLo, new THREE.MeshBasicMaterial({ color: col, fog: true })); m.scale.set(8 + q() * 10, amp * (0.6 + q() * 0.6), 5); m.position.set(-90 + i * 180 / (n - 1) + (q() - 0.5) * 8, y, z); root.add(m); } };
    ridge(95, -8, '#2b5260', 9, 6); ridge(-40, 2, '#1d3a40', 10, 14);                                       // far islands to the south, mountains behind the town
    const moon = new THREE.Mesh(K.G.sphereLo, new THREE.MeshBasicMaterial({ color: '#fff4d6', fog: false })); moon.scale.setScalar(3); moon.position.set(-30, 30, 110); root.add(moon); }
};
addPieces(JIUFEN);
