/* Purrfect Heist: Midnight Bites of Taiwan — models part 6: scenery_lukang.js — the Lukang set pieces (original designs).
   Importing this file registers more kinds for piece(THREE, kind, opts) from scenery.js (same rules: faces +Z, colliders, points):
     brickWall, holeWall, woodDoor, house, dryingRack, sieveStand, stove, teaStall, worktable, sacks, waterJar, woodCart, doorPanel,
     bell, lantern, lanternPost, bowlWindow, tapeCart, towelRail
   Also exports createLatch(THREE): the brass fishbone door latch pickup.
   Red brick (big painted pattern, no per-brick meshes), indigo cloth, warm beige plaster, bamboo, brass; matte storybook look.
*/
import { kit, createFishbone, createTowel } from './kit.js';
import { addPieces, H } from './scenery.js';
const { rng, pick, tmat, uvBox, uvPlane, mk, win, hangLantern } = H;

const LUKANG = {
  brickWall(c) { const { THREE, K, o, root } = c, w = o.w || 3, h = o.h || 2.4, t = o.t || 0.25;
    mk(THREE, uvBox(THREE, w, h, t, 1.2, 0.9), tmat(THREE, 'brick'), 0, h / 2, 0, root); if (o.cap !== false) K.rbox(w + 0.06, 0.09, t + 0.08, 0.03, '#e2cfae', 0, h + 0.03, 0, root);
    if (o.win) win(c, o.winX || 0, Math.min(1.6, h - 0.55), t, 0.8, 0.62, o.lit !== false); c.col(0, 0, w, t, 0, h + 0.07); },
  holeWall(c) { const { THREE, K, o, root } = c, w = o.w || 0.6, h = o.h || 2.4, t = o.t || 0.25, hw = o.holeW || 0.3, hh = o.holeH || 0.22, side = (w - hw) / 2, bm = tmat(THREE, 'brick');
    [-1, 1].forEach(s => { mk(THREE, uvBox(THREE, side, h, t, 1.2, 0.9), bm, s * (hw / 2 + side / 2), h / 2, 0, root); c.col(s * (hw / 2 + side / 2), 0, side, t, 0, h); });
    mk(THREE, uvBox(THREE, hw, h - hh, t, 1.2, 0.9), bm, 0, hh + (h - hh) / 2, 0, root); c.col(0, 0, hw, t, hh, h);
    K.rbox(hw + 0.08, 0.05, t + 0.03, 0.015, '#6b4630', 0, hh + 0.025, 0, root); [-1, 1].forEach(s => K.rbox(0.04, hh, t + 0.03, 0.012, '#6b4630', s * (hw / 2 + 0.02), hh / 2, 0, root));
    if (o.cap !== false) K.rbox(w + 0.06, 0.09, t + 0.08, 0.03, '#e2cfae', 0, h + 0.03, 0, root); c.pt('hole', 0, 0, 0); },
  woodDoor(c) { const { THREE, K, o, root } = c, w = o.w || 1.2, h = o.h || 2.2, t = o.t || 0.25, wh = o.wallH || 2.4, wood = o.color || '#7a4a2c', fr = '#5a3422', brass = K.brass('#c9a25a');
    [-1, 1].forEach(s => { K.rbox(0.13, h, t + 0.04, 0.02, fr, s * (w / 2 - 0.065), h / 2, 0, root); c.col(s * (w / 2 - 0.065), 0, 0.13, t, 0, h); });
    K.rbox(w + 0.08, 0.16, t + 0.06, 0.02, fr, 0, h - 0.08, 0, root); c.col(0, 0, w, t, h - 0.16, Math.max(h, wh));
    if (wh > h) { mk(THREE, uvBox(THREE, w, wh - h, t, 1.2, 0.9), tmat(THREE, 'brick'), 0, h + (wh - h) / 2, 0, root); K.rbox(w + 0.06, 0.09, t + 0.08, 0.03, '#e2cfae', 0, wh + 0.03, 0, root); }
    const lw = (w - 0.26) / 2, lh = h - 0.18, leaves = [-1, 1].map(s => { const g = K.group(s * (w / 2 - 0.13), 0, 0, root), q = K.group(-s * lw / 2, lh / 2 + 0.01, 0, g);
      K.rbox(lw, lh, 0.06, 0.015, wood, 0, 0, 0, q); [0.25, -0.22].forEach(f => K.rbox(lw - 0.12, lh * 0.36, 0.08, 0.02, '#8d5a36', 0, f * lh, 0, q));
      K.torus(0.045, 0.009, brass, -s * (lw / 2 - 0.09), 0.02, 0.05, q); return g; });
    const setOpen = k => { leaves[0].rotation.y = k * 1.45; leaves[1].rotation.y = -k * 1.45; }; setOpen(o.open || 0);
    return { setOpen, leaves, dyn: { door: { x: 0, z: 0, w: w - 0.26, d: 0.12, y0: 0, y1: h - 0.16 } } }; },          // the door leaves block only while closed: add dyn.door yourself
  house(c) { const { THREE, K, o, root } = c, w = o.w || 3.2, h = o.h || 3.4, r = rng((o.seed || 1) * 977), t = 0.3, ft = t / 2;
    if (o.style === 'plaster') K.rbox(w, h, t, 0.02, o.color || '#E6D5BA', 0, h / 2, 0, root); else mk(THREE, uvBox(THREE, w, h, t, 1.2, 0.9), tmat(THREE, 'brick'), 0, h / 2, 0, root);
    K.rbox(w + 0.02, 0.28, t + 0.04, 0.02, '#8d8478', 0, 0.14, 0, root);
    const eave = mk(THREE, uvBox(THREE, w + 0.3, 0.07, 1.0, 0.6, 0.6), tmat(THREE, 'roof'), 0, h + 0.18, 0.18, root); eave.rotation.x = 0.42;
    K.rbox(w, 0.12, 0.12, 0.02, '#5a3422', 0, h - 0.06, ft + 0.06, root);
    const ridge = K.cyl(0.07, w + 0.2, '#4e2a22', 0, h + 0.42, -0.22, root); ridge.rotation.z = Math.PI / 2;
    [-1, 1].forEach(s => { K.rbox(0.2, 0.1, 0.16, 0.04, '#4e2a22', s * (w / 2 + 0.14), h + 0.47, -0.22, root).rotation.z = s * 0.6; });
    let dx = 0; if (o.door !== false) { dx = (r() - 0.5) * Math.max(0, w - 2.2);
      const px = dx + (dx > 0 ? -1.0 : 1.0); if (Math.abs(px) < w / 2 - 0.25 && r() < 0.8) H.poster(c, px, 1.45, ft + 0.005, Math.floor(r() * 4));
      K.rbox(1.2, 2.15, 0.06, 0.02, '#5a3422', dx, 1.075, ft + 0.01, root);
      if (r() < 0.4) { const cm = tmat(THREE, 'curtain'); mk(THREE, new THREE.PlaneGeometry(1.0, 1.0), cm, dx, 1.55, ft + 0.06, root, false); K.rbox(1.0, 0.96, 0.03, 0.01, '#2a2422', dx, 0.5, ft + 0.03, root); }
      else [-1, 1].forEach(s => { K.rbox(0.48, 2.0, 0.05, 0.015, o.wood || '#7a4a2c', dx + s * 0.25, 1.02, ft + 0.045, root); K.torus(0.04, 0.008, '#c9a25a', dx + s * 0.08, 1.05, ft + 0.08, root); });
      [-1, 1].forEach(s => K.rbox(0.18, 1.0, 0.02, 0.005, '#c2412e', dx + s * 0.78, 1.45, ft + 0.012, root)); K.rbox(0.9, 0.2, 0.02, 0.005, '#c2412e', dx, 2.35, ft + 0.012, root);
      if (r() < 0.35) hangLantern(c, dx + 0.75, h - 0.15, ft + 0.32, '#d9503f', o.light); }
    const nw = w >= 2.6 ? 2 : 1; for (let i = 0; i < nw; i++) { const x = nw === 1 ? 0 : (i ? 1 : -1) * w / 4; if (Math.abs(x - dx) < 0.85 && o.door !== false && h < 3) continue; win(c, x, 2.5, t, 0.7, 0.55, r() < (o.lit == null ? 0.6 : o.lit)); }
    c.col(0, 0, w, t, 0, h); },
  dryingRack(c) { const { THREE, K, o, root } = c, L = o.len || 2.6, H = 1.5, bam = '#c8b06a', cols = o.cloths || ['#2F4A6B', '#EADBC2', '#B4583E', '#3E6E8E', '#E9D3A8'];
    [-1, 1].forEach(s => { const x = s * (L / 2 - 0.1); [-1, 1].forEach(q => { K.cyl(0.025, 1.62, bam, x, 0.78, q * 0.18, root).rotation.x = q * 0.24; }); c.col(x, 0, 0.12, 0.5, 0, H); });
    [0.1, -0.1].forEach(z => { K.cyl(0.022, L, bam, 0, H - 0.04, z, root).rotation.z = Math.PI / 2; for (let i = 0; i < 4; i++) K.torus(0.025, 0.006, '#a8904f', -L / 2 + 0.3 + i * (L - 0.6) / 3, H - 0.04, z, root).rotation.y = Math.PI / 2; });
    const n = Math.max(2, Math.round((L - 0.4) / 0.62)), cw = (L - 0.4) / n, cloths = [];
    for (let i = 0; i < n; i++) { const g = K.group(-L / 2 + 0.2 + (i + 0.5) * cw, H - 0.06, 0.1, root), ch = 1.0 + (i % 2) * 0.12;
      K.rbox(cw - 0.05, ch, 0.025, 0.01, K.cloth(cols[i % cols.length], { side: THREE.DoubleSide }), 0, -ch / 2, 0, g); K.rbox(cw - 0.05, 0.08, 0.05, 0.01, cols[i % cols.length], 0, -0.02, -0.02, g); cloths.push(g); }
    c.col(0, 0.05, L - 0.3, 0.14, 0.34, H);
    return { update(t) { cloths.forEach((g, i) => { g.rotation.x = Math.sin(t * 1.3 + i) * 0.04; }); } }; },
  sieveStand(c) { const { THREE, K, o, root } = c, bam = '#c8b06a', n = o.tiers || 3, top = 0.25 + n * 0.3, wm = tmat(THREE, 'weave'), rimM = K.mat('#a88f55');
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => K.cyl(0.025, top, bam, a * 0.36, top / 2, b * 0.36, root));
    for (let i = 0; i < n; i++) { const y = 0.3 + i * 0.3; [-1, 1].forEach(s => { K.cyl(0.018, 0.8, bam, s * 0.36, y - 0.03, 0, root).rotation.x = Math.PI / 2; });
      mk(THREE, new THREE.CylinderGeometry(0.4, 0.39, 0.04, 28), [rimM, wm, wm], 0, y, 0, root); K.torus(0.4, 0.018, '#a88f55', 0, y + 0.02, 0, root).rotation.x = Math.PI / 2;
      const q = rng(i + 11); for (let k = 0; k < 9; k++) { const a = q() * 6.28, d = q() * 0.3; K.ball(0.05, 0.015, 0.05, pick(q, ['#e3b86a', '#d9a35a', '#f0d39a']), Math.cos(a) * d, y + 0.03, Math.sin(a) * d, root).castShadow = false; } }
    c.col(0, 0, 0.9, 0.9, 0, top); },
  stove(c) { const { THREE, K, o, root } = c, w = o.w || 1.2, d = 0.8, h = 0.82, wx = -w * 0.18;
    mk(THREE, uvBox(THREE, w, h, d, 0.6, 0.45), tmat(THREE, 'brick'), 0, h / 2, 0, root); K.rbox(w + 0.06, 0.07, d + 0.06, 0.02, '#d9c6a5', 0, h + 0.03, 0, root);
    mk(THREE, new THREE.SphereGeometry(0.3, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), K.matte('#2b2a2a', { roughness: 0.55, side: THREE.DoubleSide }), wx, h + 0.07, 0, root);
    K.ball(0.29, 0.09, 0.29, '#8a5a3a', wx + 0.06, h + 0.09, 0.03, root); K.ball(0.04, 0.03, 0.04, '#5a3422', wx + 0.06, h + 0.18, 0.03, root);
    K.rbox(0.3, 0.22, 0.04, 0.02, '#1e1412', wx, 0.28, d / 2 + 0.005, root); K.rbox(0.22, 0.1, 0.03, 0.01, K.glow('#ff8a3c', 1.8), wx, 0.23, d / 2 + 0.02, root).castShadow = false;
    K.mesh(K.lathe([[0.001, 0], [0.1, 0.01], [0.13, 0.07], [0.12, 0.14], [0.06, 0.19], [0.001, 0.2]], 18), K.brass('#b8914a'), 1, 1, 1, w * 0.28, h + 0.06, 0, root);
    K.cyl(0.08, 1.5, '#6e6a64', w / 2 - 0.12, h + 0.75, -d / 2 + 0.12, root); c.col(0, 0, w + 0.06, d + 0.06, 0, h + 0.1); },
  teaStall(c) { const { THREE, K, o, root } = c, wd = '#8a5a3a', brass = K.brass('#c9a25a'), bam = '#c8b06a';
    K.rbox(1.5, 0.62, 0.7, 0.04, wd, 0, 0.55, 0, root); K.rbox(1.6, 0.06, 0.8, 0.02, '#b07b4e', 0, 0.89, 0, root);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { K.torus(0.1, 0.03, '#3a2418', a * 0.6, 0.12, b * 0.3, root); K.rbox(0.06, 0.16, 0.06, 0.01, '#5a3422', a * 0.6, 0.2, b * 0.3, root); });
    mk(THREE, new THREE.PlaneGeometry(1.0, 0.3), tmat(THREE, 'sign', o.front || '麵茶|#efe1c6|#9c3b2a', 0.15), 0, 0.6, 0.356, root, false);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => K.cyl(0.02, 1.05, '#7a4e32', a * 0.74, 1.42, b * 0.36, root));
    const roof = mk(THREE, uvBox(THREE, 1.8, 0.04, 1.0, 0.9, 0.9), tmat(THREE, 'stripe'), 0, 1.97, 0, root); roof.rotation.x = 0.12;
    mk(THREE, uvBox(THREE, 1.8, 0.16, 0.02, 0.9, 0.9), tmat(THREE, 'stripe'), 0, 1.86, 0.5, root);
    K.cyl(0.12, 0.14, '#6e6a64', 0.45, 0.99, 0, root); K.torus(0.1, 0.02, K.glow('#ff8a3c', 1.2), 0.45, 1.06, 0, root).rotation.x = Math.PI / 2;
    K.mesh(K.lathe([[0.001, 0], [0.12, 0.01], [0.15, 0.08], [0.14, 0.17], [0.09, 0.23], [0.05, 0.25], [0.001, 0.26]], 20), brass, 1, 1, 1, 0.45, 1.07, 0, root);
    K.cyl(0.012, 0.55, brass, 0.75, 1.35, 0, root).rotation.z = -0.7; K.torus(0.09, 0.012, brass, 0.3, 1.24, 0, root);    // the long-spout kettle
    [-0.6, -0.4, -0.2].forEach(x => { K.cyl(0.07, 0.2, '#f2ead8', x, 1.02, -0.12, root); K.cyl(0.075, 0.03, '#c2412e', x, 1.135, -0.12, root); });
    for (let i = 0; i < 3; i++) K.mesh(K.lathe([[0.001, 0], [0.04, 0], [0.08, 0.05], [0.075, 0.055], [0.001, 0.02]], 18), K.matte('#e9eef0', { side: THREE.DoubleSide }), 1, 1, 1, 0.05, 0.92 + i * 0.03, 0.15, root);
    K.cyl(0.018, 1.5, bam, -0.86, 1.25, 0.32, root); mk(THREE, new THREE.PlaneGeometry(0.26, 0.82), tmat(THREE, 'vsign', o.banner || '麵茶|#efe1c6|#9c3b2a', 0.1, { side: THREE.DoubleSide }), -0.71, 1.5, 0.32, root, false);
    c.pt('light', 0, 1.75, 0.1); if (o.light) hangLantern(c, 0, 1.92, 0.1, '#e8a64c', o.light); c.col(0, 0, 1.75, 0.86, 0, 1.0); },
  worktable(c) { const { K, o, root } = c, w = o.w || 1.4, d = o.d || 0.7, h = 0.78;
    K.rbox(w, 0.07, d, 0.02, '#a8754a', 0, h - 0.035, 0, root);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { K.rbox(0.07, h - 0.07, 0.07, 0.015, '#7a4e32', a * (w / 2 - 0.06), (h - 0.07) / 2, b * (d / 2 - 0.06), root); c.col(a * (w / 2 - 0.06), b * (d / 2 - 0.06), 0.09, 0.09, 0, h); });
    K.rbox(w - 0.2, 0.04, 0.04, 0.01, '#7a4e32', 0, 0.58, -(d / 2 - 0.06), root);
    K.mesh(K.lathe([[0.001, 0], [0.12, 0], [0.2, 0.09], [0.19, 0.1], [0.001, 0.05]], 20), '#d8cbb4', 1, 1, 1, -0.3, h, 0, root); K.ball(0.15, 0.06, 0.15, '#f3ead8', -0.3, h + 0.07, 0, root);
    K.cyl(0.025, 0.5, '#c08a5a', 0.25, h + 0.03, 0.1, root).rotation.z = Math.PI / 2; [0, 1, 2].forEach(i => K.ball(0.05, 0.035, 0.05, '#f0dfb8', 0.1 + i * 0.12, h + 0.03, -0.15, root));
    c.col(0, 0, w, d, 0.6, h); },
  sacks(c) { const { K, o, root } = c, n = o.n || 3, r = rng(o.seed || 5);
    for (let i = 0; i < n; i++) { const g = K.group((i - (n - 1) / 2) * 0.36, 0, (r() - 0.5) * 0.1, root); g.rotation.y = (r() - 0.5) * 0.6;
      K.ball(0.17, 0.26, 0.15, '#cdb48a', 0, 0.24, 0, g); K.ball(0.1, 0.06, 0.09, '#bfa67c', 0, 0.5, 0, g); K.cyl(0.04, 0.06, '#9a7f58', 0, 0.47, 0, g); K.rbox(0.14, 0.11, 0.01, 0.005, '#c2412e', 0, 0.27, 0.148, g); }
    c.col(0, 0, n * 0.36 + 0.08, 0.42, 0, 0.55); },
  waterJar(c) { const { K, o, root } = c, s = o.s || 1;
    K.mesh(K.lathe([[0.001, 0], [0.22, 0.01], [0.33, 0.15], [0.38, 0.38], [0.34, 0.6], [0.28, 0.7], [0.3, 0.74], [0.27, 0.76], [0.001, 0.72]], 28), K.matte('#5a3a2a', { roughness: 0.55 }), s, s, s, 0, 0, 0, root);
    K.torus(0.36 * s, 0.015, '#3f6e7e', 0, 0.5 * s, 0, root).rotation.x = Math.PI / 2; K.cyl(0.31 * s, 0.04, '#9a6a45', 0, 0.77 * s, 0, root); K.ball(0.04, 0.03, 0.04, '#7a4e32', 0, 0.8 * s, 0, root);
    c.col(0, 0, 0.78 * s, 0.78 * s, 0, 0.8 * s); },
  woodCart(c) { const { K, root } = c;
    K.rbox(1.3, 0.08, 0.86, 0.02, '#9a6a45', 0, 0.42, 0, root); [-1, 1].forEach(s => K.rbox(1.3, 0.22, 0.04, 0.01, '#8a5a3a', 0, 0.56, s * 0.42, root));
    [-1, 1].forEach(s => { const z = s * 0.5; K.torus(0.3, 0.045, '#5a3422', 0.05, 0.32, z, root); for (let k = 0; k < 4; k++) K.rbox(0.56, 0.03, 0.03, 0.01, '#6b4630', 0.05, 0.32, z, root).rotation.z = k * Math.PI / 4;
      K.cyl(0.05, 0.08, '#5a3422', 0.05, 0.32, z, root).rotation.x = Math.PI / 2; K.rbox(0.7, 0.05, 0.05, 0.015, '#7a4e32', -0.95, 0.52, s * 0.36, root).rotation.z = -0.15; });
    [[-0.3, '#b98a5a'], [0.32, '#a8754a']].forEach(([x, cl]) => { K.rbox(0.5, 0.4, 0.6, 0.02, cl, x, 0.66, 0, root); for (let k = 0; k < 3; k++) K.rbox(0.52, 0.04, 0.62, 0.01, '#7a4e32', x, 0.5 + k * 0.14, 0, root); });
    K.ball(0.2, 0.12, 0.2, '#c8b06a', 0.32, 0.92, 0, root); c.pt('push', 0.9, 0, 0); c.col(-0.15, 0, 1.9, 1.06, 0, 1.0); },
  doorPanel(c) { const { THREE, K, o, root } = c, w = o.w || 1.3, h = o.h || 2.06, pan = K.group(0, 0, 0, root);
    for (let i = 0; i < 4; i++) K.rbox(w / 4 - 0.01, h, 0.06, 0.012, ['#8a5a3a', '#7a4e32', '#956240', '#83553a'][i], -w / 2 + (i + 0.5) * w / 4, h / 2, 0, pan);
    [0.25, 0.75].forEach(f => K.rbox(w - 0.08, 0.1, 0.04, 0.012, '#5a3422', 0, h * f, 0.045, pan)); K.torus(0.05, 0.01, '#2e2024', 0, h * 0.5, 0.07, pan);
    const warn = mk(THREE, uvPlane(THREE, w + 0.4, 0.8, 0.5, 0.5), tmat(THREE, 'warn', null, 0.25, { transparent: true, opacity: 0.85 }), 0, 0.006, 0.4, root, false); warn.rotation.x = -Math.PI / 2; warn.visible = false;
    const setDrop = k => { pan.visible = k > 0.001; pan.position.y = (1 - k) * 1.8; }; setDrop(o.drop || 0);
    return { setDrop, setWarn(on, t) { warn.visible = !!on; warn.material.opacity = 0.55 + Math.sin((t || 0) * 8) * 0.3; }, panel: pan, dyn: { panel: { x: 0, z: 0, w, d: 0.14, y0: 0, y1: h } } }; },
  bell(c) { const { THREE, K, root } = c, brass = K.brass('#d4ab5a', { side: THREE.DoubleSide });
    K.rbox(0.14, 0.24, 0.03, 0.01, '#6b4630', 0, 1.0, 0.015, root); K.rbox(0.06, 0.06, 0.4, 0.015, '#6b4630', 0, 1.0, 0.2, root);
    const pv = K.group(0, 0.98, 0.36, root); K.cyl(0.006, 0.36, '#c2412e', 0, -0.18, 0, pv).castShadow = false;
    K.mesh(K.lathe([[0.001, 0.12], [0.035, 0.115], [0.055, 0.07], [0.065, 0.02], [0.082, -0.015], [0.078, -0.022]], 20), brass, 1, 1, 1, 0, -0.48, 0, pv);
    K.ball(0.025, 0.025, 0.025, '#8a6a3a', 0, -0.5, 0, pv); K.cyl(0.012, 0.14, '#c2412e', 0, -0.6, 0, pv).castShadow = false;
    let t0 = -99; c.pt('bell', 0, 0.45, 0.36);
    return { ring(t) { t0 = t; }, update(t) { const k = t - t0; pv.rotation.x = k < 4 ? Math.sin(k * 14) * 0.6 * Math.exp(-k * 1.6) : 0; } }; },
  lantern(c) { hangLantern(c, 0, 0, 0, c.o.color, c.o.light); c.pt('light', 0, -0.48, 0); },
  lanternPost(c) { const { K, o, root } = c, H = o.h || 2.6;
    K.rbox(0.12, H, 0.12, 0.02, '#6b4630', 0, H / 2, 0, root); K.rbox(0.3, 0.06, 0.3, 0.02, '#5a3422', 0, 0.03, 0, root); K.rbox(0.06, 0.06, 0.7, 0.015, '#6b4630', 0, H - 0.1, 0.3, root);
    hangLantern(c, 0, H - 0.12, 0.6, o.color || '#d9503f', o.light); c.pt('light', 0, H - 0.6, 0.6); c.col(0, 0, 0.3, 0.3, 0, H); },
  bowlWindow(c) { const { THREE, K, root } = c;
    K.rbox(0.9, 0.06, 0.28, 0.02, '#a8754a', 0, 0.45, 0.14, root); K.rbox(0.86, 0.7, 0.08, 0.02, '#4a2e20', 0, 0.85, 0.04, root);
    mk(THREE, new THREE.PlaneGeometry(0.74, 0.58), tmat(THREE, 'lattice', 'on', 0.9), 0, 0.85, 0.082, root, false);
    const bowl = K.group(0.12, 0.48, 0.16, root); K.mesh(K.lathe([[0.001, 0], [0.04, 0], [0.05, 0.01], [0.09, 0.05], [0.1, 0.07], [0.092, 0.072], [0.04, 0.02], [0.001, 0.018]], 24), K.matte('#e9eef0', { side: THREE.DoubleSide }), 1, 1, 1, 0, 0, 0, bowl);
    K.torus(0.096, 0.006, '#3f6e9e', 0, 0.066, 0, bowl).rotation.x = Math.PI / 2; c.pt('bowl', 0.12, 0.48, 0.16); return { bowl }; },
  tapeCart(c) { const { THREE, K, root } = c, metal = '#8a8f92';
    K.rbox(0.8, 0.4, 0.5, 0.05, '#5E8584', 0, 0.45, 0, root); K.rbox(0.84, 0.04, 0.54, 0.02, '#4b6d6c', 0, 0.67, 0, root);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { K.cyl(0.06, 0.04, '#2e2024', a * 0.32, 0.06, b * 0.2, root).rotation.x = Math.PI / 2; K.cyl(0.015, 0.2, metal, a * 0.32, 0.17, b * 0.2, root); });
    [-1, 1].forEach(s => K.cyl(0.015, 0.4, metal, -0.42, 0.85, s * 0.18, root)); K.cyl(0.015, 0.4, metal, -0.42, 1.05, 0, root).rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) K.torus(0.07, 0.035, K.cloth('#f2c14e'), 0.15, 0.73 + i * 0.07, 0, root).rotation.x = Math.PI / 2;
    K.torus(0.07, 0.035, K.cloth('#f2c14e'), -0.18, 0.79, 0.05, root).rotation.y = 0.4;
    const cone = K.group(0.55, 0, 0.32, root); K.rbox(0.24, 0.03, 0.24, 0.01, '#e8703a', 0, 0.015, 0, cone); K.cone(0.09, 0.32, '#e8703a', 0, 0.19, 0, cone); K.cyl(0.062, 0.05, '#f6e7c8', 0, 0.2, 0, cone);
    const mk2 = K.group(0, 0.45, 0.255, root); mk2.add(createFishbone(THREE, '#f6e7c8', 0.3)); [0.8, -0.8].forEach(a => K.rbox(0.2, 0.03, 0.02, 0.01, '#f6e7c8', 0, 0, 0.012, mk2).rotation.z = a);
    c.col(0.1, 0.08, 1.2, 0.76, 0, 0.9); },
  towelRail(c) { const { THREE, K, o, root } = c, L = o.len || 2.4, H = 1.75;
    [-1, 1].forEach(s => { K.rbox(0.08, H, 0.08, 0.015, '#8a5a3a', s * L / 2, H / 2, 0, root); K.rbox(0.3, 0.05, 0.3, 0.015, '#8a5a3a', s * L / 2, 0.025, 0, root); c.col(s * L / 2, 0, 0.3, 0.3, 0, H); });
    K.cyl(0.025, L + 0.1, '#a8754a', 0, H - 0.05, 0, root).rotation.z = Math.PI / 2;
    const towel = createTowel(THREE, o.color); towel.position.set(-0.2, H - 0.02, 0); towel.scale.set(1.2, 2.2, 0.6); root.add(towel);
    K.cyl(0.008, H - 0.4, '#c2412e', L / 2 - 0.18, (H + 0.4) / 2, 0.06, root).castShadow = false; K.ball(0.035, 0.05, 0.035, '#c2412e', L / 2 - 0.18, 0.38, 0.06, root);
    c.pt('rope', L / 2 - 0.18, 0, 0.06); c.pt('drop', -0.2, 0, 0); return { towel }; }
};
addPieces(LUKANG);

export function createLatch(THREE) { const K = kit(THREE), g = K.group(), b = K.brass('#d4ab5a'), f = createFishbone(THREE, b, 0.4);
  f.position.y = 0.14; f.traverse(m => { if (m.isMesh) m.castShadow = true; }); g.add(f); K.torus(0.045, 0.012, b, -0.16, 0.14, 0, g); return g; }
