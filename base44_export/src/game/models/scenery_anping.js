/* Purrfect Heist: Midnight Bites of Taiwan — models part 8: scenery_anping.js — Anping steam-courtyard set pieces (original designs).
   Importing this file registers more kinds for piece(THREE, kind, opts) from scenery.js (same rules: faces +Z, colliders, points):
     floorTint, warmWall, steamStove (setSteam('off'|'warn'|'on'), zone), foodCart, rail, eaveRoof (zone = shade under the roof),
     basin (zone = water that washes paw prints), bellowsCabinet, snackDisplay, confiscation, lanternString, washTub, teapot
   Sand-beige plaster, warm brick, teal trim. Steam is a few soft puffs (no fluid simulation). zone = local box { x, z, w, d, y0, y1 }.
*/
import { kit, createFishbone, createCan } from './kit.js';
import { addPieces, H } from './scenery.js';
import './scenery_lukang.js';
const { rng, tmat, uvBox, uvPlane, mk, hangLantern } = H;
const LEGS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

const ANPING = {
  floorTint(c) { const { THREE, o, root } = c, st = o.style || 'stone', s = { tile: 0.6, pave: 1.0, stone: 1.6, planks: 1.4 }[st] || 1;
    const m = mk(THREE, uvPlane(THREE, o.w || 4, o.d || 4, s, s), tmat(THREE, st, null, 0, { color: o.tint || '#f1e2c8' }), 0, o.y || 0.003, 0, root, false); m.rotation.x = -Math.PI / 2; },
  warmWall(c) { const { THREE, K, o, root } = c, w = o.w || 3, h = o.h || 2.4, t = o.t || 0.25;
    mk(THREE, uvBox(THREE, w, h, t, 1.2, 0.9), tmat(THREE, 'brick', null, 0, { color: o.tint || '#f7dcc6' }), 0, h / 2, 0, root);
    K.rbox(w + 0.06, 0.1, t + 0.08, 0.03, '#E3CFA8', 0, h + 0.035, 0, root); if (o.base !== false) K.rbox(w + 0.01, Math.min(0.35, h * 0.4), t + 0.03, 0.015, '#5F9C8E', 0, Math.min(0.35, h * 0.4) / 2, 0, root);
    c.col(0, 0, w, t, 0, h + 0.08); },
  steamStove(c) { const { THREE, K, o, root } = c, w = o.w || 4, d = 0.9, h = 0.85, D = o.zoneD || 2.0, teal = '#5F9C8E', wm = tmat(THREE, 'weave');
    K.rbox(w, h, d, 0.04, '#f2efe6', 0, h / 2, 0, root); K.rbox(w + 0.06, 0.08, d + 0.06, 0.02, teal, 0, h + 0.04, 0, root); K.rbox(w + 0.02, 0.18, d + 0.02, 0.02, teal, 0, 0.09, 0, root);
    const n = Math.max(2, Math.round(w / 1.3)), stacks = [];
    for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n, g = K.group(x, h + 0.08, 0, root);
      for (let k = 0; k < 3; k++) mk(THREE, new THREE.CylinderGeometry(0.34, 0.34, 0.16, 24), [wm, K.mat('#c8a964'), K.mat('#c8a964')], 0, 0.09 + k * 0.17, 0, g);
      K.ball(0.34, 0.1, 0.34, '#c8a964', 0, 0.55, 0, g); K.torus(0.06, 0.015, '#a88f55', 0, 0.66, 0, g).rotation.x = Math.PI / 2;
      K.rbox(0.36, 0.2, 0.04, 0.02, '#1e1412', x, 0.36, d / 2 + 0.005, root); K.rbox(0.28, 0.08, 0.03, 0.01, K.glow('#ff8a3c', 1.6), x, 0.31, d / 2 + 0.02, root).castShadow = false; stacks.push(g); }
    K.rbox(w + 0.2, 0.5, 0.6, 0.05, '#d9d2c2', 0, 2.3, -0.2, root); K.cyl(0.12, 1.2, '#8d8478', w / 2 - 0.3, 2.9, -0.3, root);
    const pm = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0, roughness: 1, depthWrite: false }), q = rng(o.seed || 17), puffs = [];
    for (let i = 0; i < Math.round(9 * w); i++) { const m = new THREE.Mesh(K.G.sphereLo, pm), base = [(q() - 0.5) * w, 0.25 + q() * 1.3, d / 2 + 0.2 + q() * (D - 0.2)];
      m.position.set(base[0], base[1], base[2]); m.userData = { base, s: 0.26 + q() * 0.3, ph: q() * 6 }; m.castShadow = false; m.visible = false; root.add(m); puffs.push(m); }
    const wm2 = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, roughness: 1, depthWrite: false }), wisps = stacks.map(g => { const m = new THREE.Mesh(K.G.sphereLo, wm2); m.position.set(g.position.x, h + 0.95, 0); m.castShadow = false; m.visible = false; root.add(m); return m; });
    c.col(0, 0, w, d + 0.06, 0, h + 0.75);
    let state = 'off', k = 0, lt = 0; c.pt('front', 0, 0, d / 2 + D / 2);
    return { zone: { x: 0, z: d / 2 + D / 2, w, d: D, y0: 0, y1: 1.8 }, setSteam(s) { state = s; }, get steam() { return state; },
      update(t) { const dt = Math.min(0.1, Math.max(0, t - lt)); lt = t; k += ((state === 'on' ? 1 : 0) - k) * Math.min(1, dt * 4); pm.opacity = 0.55 * k;
        puffs.forEach(m => { const u = m.userData; m.visible = k > 0.02; m.scale.setScalar(u.s * (0.4 + 0.6 * k) * (1 + Math.sin(t * 1.5 + u.ph) * 0.15)); m.position.y = u.base[1] + Math.sin(t * 0.8 + u.ph) * 0.1 + k * 0.2; });
        wisps.forEach((m, i) => { m.visible = state !== 'off'; m.scale.setScalar((state === 'warn' ? 0.22 : 0.3) + 0.08 * Math.sin(t * 3 + i)); m.position.y = h + 0.95 + ((t * 0.6 + i * 0.3) % 1) * 0.4; }); } }; },
  foodCart(c) { const { THREE, K, o, root } = c, col = o.color || '#5F9C8E';
    K.rbox(1.6, 0.7, 0.8, 0.05, col, 0, 0.6, 0, root); K.rbox(1.7, 0.06, 0.9, 0.02, '#e9dcc0', 0, 0.98, 0, root);
    LEGS.forEach(([a, b]) => { K.torus(0.12, 0.035, '#3a3a3e', a * 0.6, 0.14, b * 0.42, root); K.cyl(0.05, 0.05, '#9aa0a3', a * 0.6, 0.14, b * 0.42, root).rotation.x = Math.PI / 2; K.cyl(0.018, 1.0, '#8a8f92', a * 0.8, 1.5, b * 0.4, root); });
    const roof = mk(THREE, uvBox(THREE, 1.9, 0.04, 1.0, 0.95, 0.95), tmat(THREE, 'stripe', '#e9dcc0|#5F9C8E'), 0, 2.02, 0, root); roof.rotation.x = 0.1;
    mk(THREE, new THREE.PlaneGeometry(1.0, 0.3), tmat(THREE, 'sign', '蝦捲|#e9dcc0|#2F4A6B', 0.15), 0, 0.62, 0.406, root, false);
    K.mesh(K.lathe([[0.001, 0], [0.22, 0], [0.25, 0.28], [0.23, 0.29], [0.001, 0.27]], 20), '#8d8478', 1, 1, 1, -0.4, 1.0, 0, root); K.cyl(0.21, 0.01, '#d9a35a', -0.4, 1.28, 0, root);
    K.cyl(0.22, 0.02, '#e9eef0', 0.35, 1.02, 0, root); for (let i = 0; i < 5; i++) K.cyl(0.035, 0.18, '#d99a4a', 0.27 + (i % 3) * 0.08, 1.06 + Math.floor(i / 3) * 0.06, -0.06 + (i % 2) * 0.1, root).rotation.z = Math.PI / 2;
    const fb = createFishbone(THREE, '#f6e7c8', 0.22); fb.position.set(0.62, 0.62, 0.41); root.add(fb);
    c.pt('anchor', 0.95, 0, 0); c.pt('pushWest', -1.2, 0, 0); c.col(0, 0, 1.8, 1.0, 0, 1.1); },
  rail(c) { const { K, o, root } = c, L = o.len || 5;
    [-0.42, 0.42].forEach(z => K.rbox(L, 0.04, 0.05, 0.01, '#8a8f92', 0, 0.02, z, root)); for (let x = -L / 2 + 0.2; x <= L / 2; x += 0.5) K.rbox(0.12, 0.02, 1.0, 0.005, '#6b4630', x, 0.01, 0, root).castShadow = false;
    [-1, 1].forEach(s => { K.rbox(0.1, 0.18, 1.0, 0.02, '#c2412e', s * (L / 2 + 0.05), 0.09, 0, root); c.col(s * (L / 2 + 0.05), 0, 0.1, 1.0, 0, 0.18); });
    (o.slots || []).forEach(x => [-0.3, 0.3].forEach(z => { const m = K.rbox(0.25, 0.012, 0.08, 0.004, '#f2c14e', x, 0.024, z, root); m.rotation.y = 0.6; m.castShadow = false; })); },
  eaveRoof(c) { const { THREE, K, o, root } = c, L = o.len || 6, D = o.depth || 2.2, Hh = o.h || 2.5, n = Math.max(2, Math.round(L / 2) + 1);
    for (let i = 0; i < n; i++) { const x = -L / 2 + i * L / (n - 1); K.rbox(0.16, Hh, 0.16, 0.03, '#7a4e32', x, Hh / 2, D / 2, root); K.rbox(0.3, 0.12, 0.3, 0.03, '#8d8478', x, 0.06, D / 2, root); c.col(x, D / 2, 0.3, 0.3, 0, Hh); }
    K.rbox(L + 0.2, 0.16, 0.18, 0.03, '#5a3422', 0, Hh, D / 2, root);
    const roof = mk(THREE, uvBox(THREE, L + 0.4, 0.07, D + 0.5, 0.6, 0.6), tmat(THREE, 'roof'), 0, Hh + 0.32, 0.05, root); roof.rotation.x = 0.22;
    return { zone: { x: 0, z: 0, w: L, d: D, y0: 0, y1: Hh } }; },
  basin(c) { const { THREE, K, o, root } = c, w = o.w || 2, d = o.d || 1.2;
    K.rbox(w, 0.04, d, 0.02, '#9d998f', 0, 0.02, 0, root).castShadow = false;
    [-1, 1].forEach(s => { K.rbox(w, 0.08, 0.08, 0.02, '#b3ab9c', 0, 0.04, s * (d / 2 - 0.04), root); K.rbox(0.08, 0.08, d, 0.02, '#b3ab9c', s * (w / 2 - 0.04), 0.04, 0, root); });
    const wat = mk(THREE, new THREE.PlaneGeometry(w - 0.14, d - 0.14), new THREE.MeshStandardMaterial({ color: '#6fb3b0', transparent: true, opacity: 0.75, roughness: 0.55 }), 0, 0.06, 0, root, false); wat.rotation.x = -Math.PI / 2;
    return { zone: { x: 0, z: 0, w, d, y0: 0, y1: 0.5 } }; },                     // walkable: no collider, the low rim is only visual
  bellowsCabinet(c) { const { K, root } = c, w = 1.0, d = 0.5, h = 1.2, g = 0.24;
    K.rbox(w, h - g, d, 0.03, '#8a5a3a', 0, g + (h - g) / 2, 0, root); K.rbox(w + 0.06, 0.06, d + 0.06, 0.02, '#6e4429', 0, h + 0.03, 0, root);
    [-1, 1].forEach(s => K.rbox(w / 2 - 0.08, (h - g) * 0.6, 0.03, 0.015, '#a8754a', s * w / 4, g + (h - g) * 0.5, d / 2, root));
    LEGS.forEach(([s, q]) => K.rbox(0.05, g, 0.05, 0.01, '#5a3a24', s * (w / 2 - 0.04), g / 2, q * (d / 2 - 0.04), root));
    const b = K.group(0, 0.03, -0.05, root); for (let i = 0; i < 4; i++) K.rbox(0.36 - i * 0.04, 0.03, 0.26, 0.01, i % 2 ? '#6b4630' : '#8a5a3a', 0, i * 0.035, 0, b); K.rbox(0.05, 0.05, 0.2, 0.01, '#c9a25a', 0.2, 0.06, 0, b);
    K.cyl(0.04, 0.5, '#8d8478', 0, 0.1, -0.3, root).rotation.x = Math.PI / 2;
    c.pt('bellows', 0, 0, 0.05); c.col(0, 0, w + 0.06, d + 0.06, g, h + 0.06); return { bellows: b, pump(t) { b.scale.y = 1 + Math.max(0, Math.sin(t * 10)) * 0.4; } }; },
  snackDisplay(c) { const { THREE, K, root } = c;
    K.rbox(1.6, 0.06, 0.7, 0.02, '#b07b4e', 0, 0.78, 0, root); K.rbox(1.5, 0.22, 0.02, 0.01, '#8a5a3a', 0, 0.66, 0.34, root); LEGS.forEach(([a, b]) => K.rbox(0.06, 0.76, 0.06, 0.01, '#7a4e32', a * 0.72, 0.38, b * 0.28, root));
    K.cyl(0.26, 0.02, '#e9eef0', -0.4, 0.82, 0, root); for (let i = 0; i < 5; i++) K.cyl(0.035, 0.18, '#d99a4a', -0.48 + (i % 3) * 0.08, 0.86 + Math.floor(i / 3) * 0.06, -0.06 + (i % 2) * 0.1, root).rotation.z = Math.PI / 2;
    K.mesh(K.lathe([[0.001, 0], [0.2, 0], [0.22, 0.3], [0.2, 0.31], [0.001, 0.3]], 20), '#9a6a45', 1, 1, 1, 0.4, 0.81, 0, root); K.cyl(0.19, 0.01, '#f4efe0', 0.4, 1.1, 0, root);
    [0, 1].forEach(i => { K.torus(0.215 - i * 0.01, 0.012, '#5a3422', 0.4, 0.86 + i * 0.18, 0, root).rotation.x = Math.PI / 2; });
    [-1, 1].forEach(s => mk(THREE, new THREE.PlaneGeometry(0.5, 0.16), tmat(THREE, 'sign', s < 0 ? '蝦捲|#efe1c6|#9c3b2a' : '豆花|#efe1c6|#2F4A6B', 0.15), s * 0.4, 0.66, 0.355, root, false));
    c.col(0, 0, 1.6, 0.7, 0.62, 0.82); LEGS.forEach(([a, b]) => c.col(a * 0.72, b * 0.28, 0.08, 0.08, 0, 0.8)); },
  confiscation(c) { const { THREE, K, root } = c, tape = K.cloth('#f2c14e');
    K.rbox(1.2, 0.5, 0.7, 0.04, '#4b6d6c', 0, 0.25, 0, root); K.rbox(1.26, 0.05, 0.76, 0.02, '#5E8584', 0, 0.52, 0, root);
    [0.32, -0.32].forEach(a => { K.rbox(1.2, 0.07, 0.01, 0.005, tape, 0, 0.27, 0.356, root).rotation.z = a; });
    [-0.42, 0.42].forEach((x, i) => { for (let k = 0; k < 2; k++) { const cn = createCan(THREE, { label: ['#7fb3a8', '#d9a35a', '#b85a4a'][(i + k) % 3] }); cn.scale.setScalar(0.7); cn.position.set(x, 0.545 + k * 0.11, -0.1); root.add(cn); } });
    const pl = K.group(0.3, 0.545, 0.22, root); K.rbox(0.03, 0.18, 0.03, 0.01, '#5a3422', 0, 0.09, 0, pl); mk(THREE, new THREE.PlaneGeometry(0.34, 0.12), tmat(THREE, 'sign', '沒收|#f6e7c8|#9c3b2a', 0.1), 0, 0.22, 0.02, pl, false);
    const f = createFishbone(THREE, '#f6e7c8', 0.2); f.position.set(-0.35, 0.4, 0.36); root.add(f);
    c.pt('can', 0, 0.545, 0.05); c.col(0, 0, 1.26, 0.76, 0, 0.56); },
  lanternString(c) { const { K, o, root } = c, L = o.len || 5, Hh = o.h || 2.7, n = o.n || 5, cols = ['#d9503f', '#e8a64c', '#d9503f', '#f2c14e', '#d9503f'];
    [-1, 1].forEach(s => { K.rbox(0.1, Hh, 0.1, 0.02, '#6b4630', s * L / 2, Hh / 2, 0, root); K.rbox(0.26, 0.05, 0.26, 0.015, '#5a3422', s * L / 2, 0.025, 0, root); c.col(s * L / 2, 0, 0.26, 0.26, 0, Hh); });
    const wire = K.cyl(0.006, L, '#2e2024', 0, Hh - 0.05, 0, root); wire.rotation.z = Math.PI / 2; wire.castShadow = false;
    for (let i = 0; i < n; i++) hangLantern(c, -L / 2 + (i + 1) * L / (n + 1), Hh - 0.05, 0, cols[i % cols.length], o.light && i === Math.floor(n / 2) ? o.light : 0); },
  washTub(c) { const { THREE, K, root } = c;
    K.mesh(K.lathe([[0.001, 0], [0.38, 0], [0.42, 0.32], [0.39, 0.33], [0.001, 0.3]], 22), '#9a6a45', 1, 1, 1, 0, 0, 0, root); [0.08, 0.24].forEach(y => { K.torus(0.4, 0.015, '#5a3422', 0, y, 0, root).rotation.x = Math.PI / 2; });
    const w = mk(THREE, new THREE.CircleGeometry(0.37, 24), new THREE.MeshStandardMaterial({ color: '#7fbcb6', roughness: 0.5 }), 0, 0.29, 0, root, false); w.rotation.x = -Math.PI / 2;
    K.rbox(0.4, 0.04, 0.3, 0.02, K.cloth('#E9D3A8'), 0.1, 0.31, 0.05, root).rotation.y = 0.4; K.rbox(0.35, 0.6, 0.06, 0.02, '#c8b06a', -0.2, 0.42, -0.3, root).rotation.x = -0.3;
    c.col(0, 0, 0.86, 0.86, 0, 0.4); },
  teapot(c) { const { K, o, root } = c, s = o.s || 1.6, tea = K.matte('#3f6e7e', { roughness: 0.6 });
    K.mesh(K.lathe([[0.001, 0], [0.32, 0], [0.45, 0.12], [0.5, 0.32], [0.46, 0.52], [0.34, 0.66], [0.2, 0.7], [0.001, 0.7]], 28), tea, s, s, s, 0, 0, 0, root);
    K.ball(0.2 * s, 0.06 * s, 0.2 * s, tea, 0, 0.72 * s, 0, root); K.ball(0.05 * s, 0.05 * s, 0.05 * s, '#c9a25a', 0, 0.8 * s, 0, root);
    K.cyl(0.05 * s, 0.5 * s, tea, 0.55 * s, 0.4 * s, 0, root).rotation.z = -0.9; K.torus(0.22 * s, 0.04 * s, tea, -0.5 * s, 0.38 * s, 0, root);
    K.torus(0.47 * s, 0.015 * s, '#e9dcc0', 0, 0.32 * s, 0, root).rotation.x = Math.PI / 2;
    c.pt('entry', 0, 0.75 * s, 0); c.pt('exit', 0.95 * s, 0, 0); c.col(0, 0, 1.0 * s, 1.0 * s, 0, 0.8 * s); }
};
addPieces(ANPING);
