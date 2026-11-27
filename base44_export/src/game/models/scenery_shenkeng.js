/* Purrfect Heist: Midnight Bites of Taiwan — models part 10: scenery_shenkeng.js — Shenkeng scent-maze set pieces (original designs).
   Importing this file registers more kinds for piece(THREE, kind, opts) from scenery.js (same rules: faces +Z, colliders, points):
     woodHouse, woodArcade (zone = under the arcade), tofuStall, exhaustHood, windValve (setLever(0..1)), fan (setSpin(on)),
     barrel, pipeMouth, pipeRun, decoy, canal (water channel, blocks walking), bridge, windFlags (setWind(dirX, dirZ, on))
   Dark wood, smoke grey, bean white. Scent and wind are shown by flags and floating icons, not by fluid simulation.
*/
import { kit, createFishbone } from './kit.js';
import { addPieces, H } from './scenery.js';
import './scenery_lukang.js';
const { rng, pick, tmat, uvBox, mk, win, hangLantern } = H;
const LEGS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];

const SHENKENG = {
  woodHouse(c) { const { THREE, K, o, root } = c, w = o.w || 4, h = o.h || 3.6, r = rng((o.seed || 1) * 131), t = 0.3, ft = t / 2, pl = tmat(THREE, 'planks', null, 0, { color: o.tint || '#7d6650' });
    mk(THREE, uvBox(THREE, w, h, t, 1.4, 1.4), pl, 0, h / 2, 0, root); K.rbox(w + 0.02, 0.3, t + 0.04, 0.02, '#6f6a62', 0, 0.15, 0, root);
    K.rbox(w + 0.04, 0.14, t + 0.1, 0.02, '#3e2c20', 0, 2.3, 0, root);                                                   // floor beam
    const eave = mk(THREE, uvBox(THREE, w + 0.3, 0.07, 0.9, 0.6, 0.6), tmat(THREE, 'roof', null, 0, { color: '#8a8580' }), 0, h + 0.16, 0.16, root); eave.rotation.x = 0.42;
    K.rbox(w, 0.12, 0.12, 0.02, '#3e2c20', 0, h - 0.06, ft + 0.06, root);
    const nw = Math.max(1, Math.round(w / 1.6)); for (let i = 0; i < nw; i++) win(c, -w / 2 + (i + 0.5) * w / nw, 2.95, t, 0.7, 0.55, r() < (o.lit == null ? 0.6 : o.lit));
    if (o.door !== false) { const dx = (r() - 0.5) * (w - 1.6); K.rbox(1.1, 2.05, 0.05, 0.02, '#3e2c20', dx, 1.03, ft + 0.01, root);
      const px = dx + (dx > 0 ? -0.95 : 0.95); if (Math.abs(px) < w / 2 - 0.25 && r() < 0.8) H.poster(c, px, 1.45, ft + 0.005, Math.floor(r() * 4));
      if (r() < 0.5) [-1, 1].forEach(s => K.rbox(0.48, 1.95, 0.05, 0.015, '#5a4030', dx + s * 0.25, 1.0, ft + 0.04, root));
      else { mk(THREE, new THREE.PlaneGeometry(0.95, 1.0), tmat(THREE, 'curtain'), dx, 1.5, ft + 0.06, root, false); K.rbox(0.95, 0.95, 0.03, 0.01, '#2a2422', dx, 0.5, ft + 0.03, root); }
      if (r() < 0.4) hangLantern(c, dx + 0.7, 2.2, ft + 0.3, '#e8a64c', 0); }
    c.col(0, 0, w, t, 0, h); },
  woodArcade(c) { const { THREE, K, o, root } = c, L = o.len || 6, D = o.depth || 2.6, Hh = 2.6, n = Math.max(2, Math.round(L / 2) + 1), pl = tmat(THREE, 'planks', null, 0, { color: '#7d6650' });
    mk(THREE, uvBox(THREE, L, Hh, 0.25, 1.4, 1.4), pl, 0, Hh / 2, -D / 2, root); c.col(0, -D / 2, L, 0.25, 0, 4.2);
    for (let i = 0; i < n; i++) { const x = -L / 2 + i * L / (n - 1); K.rbox(0.26, Hh, 0.26, 0.04, '#3e2c20', x, Hh / 2, D / 2, root); K.rbox(0.34, 0.14, 0.34, 0.03, '#6f6a62', x, 0.07, D / 2, root); c.col(x, D / 2, 0.34, 0.34, 0, Hh); }
    K.rbox(L + 0.3, 0.2, D + 0.3, 0.04, '#5a4030', 0, Hh + 0.1, 0, root).castShadow = true;
    mk(THREE, uvBox(THREE, L, 1.4, D, 1.4, 1.4), tmat(THREE, 'stone', null, 0, { color: '#cfc8bc' }), 0, Hh + 0.9, 0, root);         // the upper floor
    for (let i = 0; i < n - 1; i++) win(c, -L / 2 + (i + 0.5) * L / (n - 1), Hh + 0.95, D, 0.7, 0.5, i % 2 === 0);
    const eave = mk(THREE, uvBox(THREE, L + 0.4, 0.07, 0.9, 0.6, 0.6), tmat(THREE, 'roof', null, 0, { color: '#8a8580' }), 0, Hh + 1.75, D / 2 + 0.2, root); eave.rotation.x = 0.42;
    if (o.sign) mk(THREE, new THREE.PlaneGeometry(1.6, 0.4), tmat(THREE, 'sign', o.sign, 0.2), 0, Hh + 0.25, D / 2 + 0.16, root, false);
    if (o.light) hangLantern(c, 0, Hh, D / 2 - 0.4, '#e8a64c', o.light);
    return { zone: { x: 0, z: 0, w: L, d: D, y0: 0, y1: Hh } }; },
  tofuStall(c) { const { THREE, K, o, root } = c;
    K.rbox(1.8, 0.8, 0.85, 0.04, '#5a4030', 0, 0.4, 0, root); K.rbox(1.9, 0.06, 0.95, 0.02, '#8a6a50', 0, 0.83, 0, root);
    for (let i = 0; i < 2; i++) { K.rbox(0.7, 0.04, 0.5, 0.01, '#c8b06a', -0.5 + i * 0.75, 0.88, 0.05, root); for (let k = 0; k < 6; k++) K.rbox(0.18, 0.1, 0.18, 0.02, '#f4f0e4', -0.72 + i * 0.75 + (k % 3) * 0.22, 0.95, -0.08 + Math.floor(k / 3) * 0.24, root); }
    K.mesh(K.lathe([[0.001, 0], [0.24, 0], [0.27, 0.36], [0.25, 0.37], [0.001, 0.35]], 20), '#8d8478', 1, 1, 1, 0.65, 0.86, -0.2, root); K.cyl(0.24, 0.01, '#f2ead8', 0.65, 1.2, -0.2, root);
    mk(THREE, new THREE.PlaneGeometry(1.2, 0.34), tmat(THREE, 'sign', o.sign || '豆腐|#efe6d6|#3a2e24', 0.15), 0, 0.5, 0.431, root, false);
    LEGS.forEach(([a, b]) => K.cyl(0.02, 1.2, '#3e2c20', a * 0.88, 1.45, b * 0.42, root)); const rf = mk(THREE, uvBox(THREE, 2.0, 0.04, 1.1, 1, 1), tmat(THREE, 'stripe', '#efe6d6|#6f6a62'), 0, 2.08, 0, root); rf.rotation.x = 0.1;
    if (o.light) hangLantern(c, 0, 2.0, 0.1, '#e8a64c', o.light); c.col(0, 0, 1.9, 0.95, 0, 1.0); },
  exhaustHood(c) { const { THREE, K, root } = c, g = new THREE.CylinderGeometry(0.35, 1.1, 0.7, 4, 1, true); g.rotateY(Math.PI / 4);
    mk(THREE, g, K.matte('#9aa0a3', { roughness: 0.6, side: THREE.DoubleSide }), 0, 2.15, 0, root); K.cyl(0.3, 1.5, '#8a8f92', 0, 3.2, 0, root); K.rbox(1.6, 0.06, 1.6, 0.02, '#7d8285', 0, 1.8, 0, root);
    [[1, 1], [-1, 1]].forEach(([a]) => K.rbox(0.06, 1.8, 0.06, 0.01, '#6f6a62', a * 0.75, 0.9, -0.7, root)); c.col(0.75, -0.7, 0.1, 0.1, 0, 1.8); c.col(-0.75, -0.7, 0.1, 0.1, 0, 1.8);
    c.pt('under', 0, 0, 0); },
  windValve(c) { const { THREE, K, root } = c, brass = K.brass('#c9a25a');
    K.rbox(1.2, 1.0, 0.12, 0.04, '#5E8584', 0, 0.9, 0.06, root); K.cyl(0.18, 0.08, '#8a8f92', 0, 0.95, 0.14, root).rotation.x = Math.PI / 2;
    const lever = K.group(0, 0.95, 0.2, root); K.rbox(0.06, 0.5, 0.06, 0.02, brass, 0, 0.25, 0, lever); K.ball(0.07, 0.07, 0.07, '#c2412e', 0, 0.52, 0, lever);
    [-1, 1].forEach(s => { const a = K.rbox(0.22, 0.06, 0.02, 0.01, '#f6e7c8', s * 0.42, 1.25, 0.13, root); const tip = K.cone(0.06, 0.1, '#f6e7c8', s * 0.56, 1.25, 0.13, root); tip.rotation.z = -s * Math.PI / 2; });
    K.cyl(0.08, 1.4, '#8a8f92', 0.45, 2.0, 0.08, root);
    c.pt('lever', 0, 0, 0.55); const setLever = k => { lever.rotation.z = (0.5 - k) * 1.1; }; setLever(0); return { setLever, lever }; },
  fan(c) { const { K, root } = c; K.rbox(0.5, 0.06, 0.5, 0.02, '#6f6a62', 0, 0.03, 0, root); K.cyl(0.04, 0.9, '#8a8f92', 0, 0.48, 0, root);
    const head = K.group(0, 1.05, 0, root); K.torus(0.42, 0.025, '#8a8f92', 0, 0, 0, head); K.cyl(0.09, 0.2, '#5E8584', 0, 0, -0.08, head).rotation.x = Math.PI / 2;
    const bl = K.group(0, 0, 0.02, head); for (let i = 0; i < 3; i++) { const b = K.rbox(0.36, 0.12, 0.02, 0.04, '#d9d2c2', 0.2, 0, 0, K.group(0, 0, 0, bl)); b.parent.rotation.z = i * 2.094; }
    K.rbox(0.12, 0.08, 0.06, 0.02, '#c2412e', 0, 0.12, 0.2, root); let on = false; c.pt('switch', 0, 0, 0.45); c.col(0, 0, 0.6, 0.6, 0, 1.5);
    return { setSpin(v) { on = !!v; }, update(t) { if (on) bl.rotation.z = t * 14; } }; },
  barrel(c) { const { K, o, root } = c, s = o.s || 1;
    K.mesh(K.lathe([[0.001, 0], [0.42, 0], [0.5, 0.25], [0.53, 0.5], [0.5, 0.75], [0.42, 1.0], [0.001, 1.0]], 24), '#7a4e32', s, s, s, 0, 0, 0, root);
    [0.12, 0.5, 0.88].forEach(y => { K.torus((y === 0.5 ? 0.535 : 0.47) * s, 0.02 * s, '#3e2c20', 0, y * s, 0, root).rotation.x = Math.PI / 2; });
    K.cyl(0.4 * s, 0.02, '#8a5a3a', 0, 1.0 * s, 0, root); c.col(0, 0, 1.06 * s, 1.06 * s, 0, 1.0 * s); },
  pipeMouth(c) { const { K, o, root } = c, r = o.r || 0.32;
    const p = K.cyl(r, 0.4, '#8a8f92', 0, r + 0.05, 0.2, root); p.rotation.x = Math.PI / 2; K.torus(r, 0.04, '#6f6a62', 0, r + 0.05, 0.41, root);
    const d = K.cyl(r - 0.03, 0.02, '#1c1a1a', 0, r + 0.05, 0.4, root); d.rotation.x = Math.PI / 2; d.castShadow = false;
    for (let i = -1; i <= 1; i++) K.rbox(0.03, r * 1.8, 0.02, 0.01, '#5a5f62', i * r * 0.5, r + 0.05, 0.42, root);
    const ring = K.torus(r + 0.12, 0.02, K.glow('#7fe3d0', 0.6), 0, 0.02, 0.75, root); ring.rotation.x = Math.PI / 2; ring.castShadow = false;
    c.pt('flow', 0, 0, 0.75); c.col(0, 0.2, r * 2 + 0.1, 0.4, 0, r * 2 + 0.1); },
  pipeRun(c) { const { K, o, root } = c, L = o.len || 3, y = o.y || 0.3; K.cyl(0.12, L, '#8a8f92', 0, y, 0, root).rotation.z = Math.PI / 2; for (let x = -L / 2 + 0.4; x < L / 2; x += 1.2) K.torus(0.13, 0.02, '#6f6a62', x, y, 0, root).rotation.y = Math.PI / 2; },
  decoy(c) { const { THREE, K, o, root } = c; for (let i = 0; i < 3; i++) K.rbox(0.5, 0.26, 0.36, 0.03, i % 2 ? '#8a6a50' : '#6f5a46', (i === 2 ? 0.1 : (i ? 0.28 : -0.28)), 0.13 + (i === 2 ? 0.26 : 0), 0, root);
    K.cyl(0.015, 1.1, '#3e2c20', -0.3, 1.0, 0.1, root); mk(THREE, new THREE.PlaneGeometry(0.4, 0.28), tmat(THREE, 'sign', (o.label || '假') + '|#efe6d6|#9c3b2a', 0.1, { side: THREE.DoubleSide }), -0.09, 1.38, 0.1, root, false);
    c.pt('scent', 0, 0, 0.6); c.col(0, 0, 1.1, 0.42, 0, 0.55); },
  canal(c) { const { THREE, K, o, root } = c, L = o.len || 4, w = o.w || 0.9;
    [-1, 1].forEach(s => K.rbox(L, 0.16, 0.16, 0.03, '#8d8478', 0, 0.08, s * (w / 2 + 0.08), root));
    const wat = mk(THREE, new THREE.PlaneGeometry(L, w), new THREE.MeshStandardMaterial({ color: '#4f8a86', transparent: true, opacity: 0.85, roughness: 0.55 }), 0, -0.04, 0, root, false); wat.rotation.x = -Math.PI / 2;
    K.rbox(L, 0.02, w, 0.005, '#2e3a3a', 0, -0.12, 0, root).castShadow = false; c.col(0, 0, L, w + 0.32, 0, 0.5); },
  bridge(c) { const { K, o, root } = c, w = o.w || 1.4, L = o.len || 1.5; K.rbox(w, 0.08, L, 0.03, '#a9a397', 0, 0.12, 0, root);
    [-1, 1].forEach(s => { K.rbox(0.08, 0.32, L, 0.02, '#8d8478', s * (w / 2 - 0.04), 0.3, 0, root); c.col(s * (w / 2 - 0.04), 0, 0.1, L, 0, 0.46); }); },
  windFlags(c) { const { K, o, root } = c, H2 = o.h || 2.4; K.cyl(0.025, H2, '#3e2c20', 0, H2 / 2, 0, root); c.col(0, 0, 0.12, 0.12, 0, H2);
    const flags = []; ['#efe6d6', '#9c3b2a', '#5E8584'].forEach((col, i) => { const g = K.group(0, H2 - 0.15 - i * 0.22, 0, root); K.rbox(0.42, 0.12, 0.01, 0.005, K.cloth(col), 0.21, 0, 0, g); flags.push(g); });
    let dir = [1, 0], on = false;
    return { setWind(dx, dz, v) { dir = [dx, dz]; on = !!v; }, update(t) { flags.forEach((g, i) => { g.rotation.y = on ? Math.atan2(-dir[1], dir[0]) : Math.PI / 2 + Math.sin(t * 0.7 + i) * 0.15; g.rotation.z = on ? Math.sin(t * 9 + i) * 0.06 : -1.2; }); } }; }
};
addPieces(SHENKENG);
