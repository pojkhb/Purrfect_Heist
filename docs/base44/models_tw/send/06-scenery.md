## 06-scenery：src/game/models/scenery.js（直接照抄）

附圖：`ref/scenery-arcade.png`、`ref/scenery-pieces-1.png`

把下面 ```` 框裡的英文整段貼給 Base44（約 28KB）。

````
Create the file src/game/models/scenery.js with EXACTLY the code below. Do not change, shorten, reformat or "improve" it. It builds modular storybook set pieces (each with its own box colliders) for the levels, starting with the midnight arcade front of the tutorial: tiled floor, shop fronts with half-closed shutters, mosaic columns, ceiling with bulbs, bench, counter with a gap, can rack, stools, scooter, plants, the Taiwan map board, ramp, deck. It imports from ./kit.js. The attached images show how they must look. Don't build anything else yet. Reply only with "scenery.js created", plus any import or syntax error you see.

```js
/* Purrfect Heist: Midnight Bites of Taiwan — models part 5: scenery.js — modular storybook set pieces (original designs).
   piece(THREE, kind, opts) -> { root, colliders, points, lights, update?, ...extras }
     A piece is built facing +Z (its front looks toward +Z), standing on y = 0, centred on x = 0, z = 0.
     colliders: boxes in the piece's own space { x, z, w, d, y0, y1 } (y0 > 0 = empty clearance underneath; cats fit under if shorter).
     points: named local spots [x, y, z] (where the can sits, the light, the bowl...). lights: PointLights the piece added (opts.light).
   place(p, x, z, turns, parent) -> moves the piece (turns = quarter turns 0..3 so colliders stay axis-aligned) and returns
     { colliders: [{ minX, maxX, minZ, maxZ, y0, y1 }], points: { name: [x, y, z] }, dyn: { name: AABB } } in world space.
     turns: 0 = front faces +Z, 1 = faces +X, 2 = faces -Z, 3 = faces -X.
   Pieces here (the tutorial's midnight arcade front): floor (style 'tile'|'pave'|'stone'|'planks'), plasterWall, shopFront, column,
            ceiling, doorway, counter (gap under it), cabinet, canRack, bench, stool, roundTable, crates, scooter, plant, bulb, mapBoard, ramp, deck
   More pieces: import './scenery_lukang.js' (the Lukang set). Other regions can add theirs with addPieces({ kind(c) {...} }).
   Also: createToyBall, fitSunShadow, NIGHT (look options for setupStoryLook), applyNight.
   Look: matte painterly storybook, big colour blocks (no per-brick meshes), warm amber lamps, teal night shadows.
   Canvas textures are made at runtime (in a browser); without a DOM the pieces fall back to plain colours.
*/
import { kit, createFishbone } from './kit.js';

function rng(seed) { let s = seed | 0; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const pick = (r, a) => a[Math.floor(r() * a.length) % a.length];
function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function blots(x, r, w, h, n, cols, a, s0, s1) { for (let i = 0; i < n; i++) { x.globalAlpha = a; x.fillStyle = pick(r, cols); x.beginPath(); x.arc(r() * w, r() * h, s0 + r() * (s1 - s0), 0, 7); x.fill(); } x.globalAlpha = 1; }
const FONT = '"Noto Sans TC","Microsoft JhengHei","PingFang TC","Heiti TC",sans-serif';

/* ---------------- painted canvas textures ---------------- */
const DRAW = {
  brick: [256, 256, (x, r, w, h) => { x.fillStyle = '#d6bf9f'; x.fillRect(0, 0, w, h); const C = ['#b4583e', '#a9503a', '#bf6446', '#9e4a36', '#c46f4f', '#b0603f'];
    for (let row = 0; row < 8; row++) for (let i = -1; i < 4; i++) { const bx = i * 64 + (row % 2) * 32, by = row * 32; x.fillStyle = pick(r, C); rr(x, bx + 3, by + 3, 58, 26, 5); x.fill(); x.globalAlpha = 0.16; x.fillStyle = '#fff1dc'; x.fillRect(bx + 7, by + 5, 48, 4); x.globalAlpha = 1; }
    blots(x, r, w, h, 60, ['#7a3526', '#e3a07e', '#5a2a20'], 0.07, 4, 18); }],
  tile: [256, 256, (x, r, w, h) => { x.fillStyle = '#e6d2b4'; x.fillRect(0, 0, w, h); const C = ['#b9694b', '#c27756', '#ae6247', '#bd7052'];
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { x.fillStyle = pick(r, C); rr(x, i * 128 + 4, j * 128 + 4, 120, 120, 6); x.fill(); }
    blots(x, r, w, h, 70, ['#8e4a34', '#e8b08a', '#f3dcc0'], 0.06, 3, 16); }],
  pave: [256, 256, (x, r, w, h) => { x.fillStyle = '#6f6258'; x.fillRect(0, 0, w, h); const C = ['#a98270', '#9c7a6a', '#8f7d70', '#b08b77', '#9a8576', '#a5735f'];
    for (let row = 0; row < 8; row++) for (let i = -1; i < 2; i++) { const bx = i * 128 + (row % 2) * 64, by = row * 32; x.fillStyle = pick(r, C); rr(x, bx + 3, by + 3, 122, 26, 4); x.fill(); }
    blots(x, r, w, h, 80, ['#5e4a40', '#d9a58a', '#6d7f7a'], 0.07, 4, 20); }],
  stone: [256, 256, (x, r, w, h) => { x.fillStyle = '#6f6a62'; x.fillRect(0, 0, w, h); const C = ['#a9a397', '#9d998f', '#b3ab9c', '#948f86']; let y = 0;
    for (const rh of [90, 80, 86]) { const ws = []; let s = 0; while (s < 256) { const v = 60 + r() * 70; ws.push(v); s += v; } const k = 256 / s; let xx = r() * 256;
      for (const v of ws) { const sw = v * k, c = pick(r, C); for (const sh of [0, -256]) { x.fillStyle = c; rr(x, xx + sh + 3, y + 3, sw - 6, rh - 6, 8); x.fill(); } xx += sw; } y += rh; }
    blots(x, r, w, h, 60, ['#5d6b66', '#cfc6b4'], 0.08, 4, 22); }],
  planks: [256, 256, (x, r, w) => { const C = ['#9a6a45', '#a5734c', '#8f6140', '#ab7a50'];
    for (let row = 0; row < 8; row++) { x.fillStyle = pick(r, C); x.fillRect(0, row * 32, w, 32); x.fillStyle = 'rgba(60,35,20,0.55)'; x.fillRect(0, row * 32, w, 2); x.fillRect(r() * 256, row * 32, 2, 32);
      x.globalAlpha = 0.12; x.fillStyle = '#5a3a24'; for (let k = 0; k < 4; k++) x.fillRect(0, row * 32 + 6 + r() * 22, w, 1.5); x.globalAlpha = 1; } }],
  mosaic: [128, 128, (x, r, w, h) => { x.fillStyle = '#e8e2d2'; x.fillRect(0, 0, w, h); const C = ['#5f9c8e', '#6fae9e', '#4f8a7e', '#86bfae', '#eae6da'];
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = pick(r, C); x.fillRect(i * 16 + 1.5, j * 16 + 1.5, 13, 13); } }],
  shutter: [128, 128, (x, r, w, h) => { for (let i = 0; i < 8; i++) { const g = x.createLinearGradient(0, i * 16, 0, i * 16 + 16); g.addColorStop(0, '#b9c4bf'); g.addColorStop(0.5, '#9aa8a3'); g.addColorStop(1, '#6f7d79'); x.fillStyle = g; x.fillRect(0, i * 16, w, 16); }
    blots(x, r, w, h, 20, ['#7d6a55', '#c9d2cd'], 0.08, 3, 12); }],
  roof: [128, 128, (x, r, w, h) => { for (let i = 0; i < 8; i++) { const g = x.createLinearGradient(i * 16, 0, i * 16 + 16, 0), d = i % 2;
      g.addColorStop(0, d ? '#4e2a22' : '#7b3f30'); g.addColorStop(0.5, d ? '#5e3228' : '#9a5340'); g.addColorStop(1, d ? '#4e2a22' : '#7b3f30'); x.fillStyle = g; x.fillRect(i * 16, 0, 16, h); }
    x.fillStyle = 'rgba(40,20,15,0.5)'; for (let j = 0; j < 4; j++) x.fillRect(0, j * 32, w, 3); }],
  weave: [128, 128, (x, r, w, h) => { x.fillStyle = '#b89a5c'; x.fillRect(0, 0, w, h);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { x.fillStyle = (i + j) % 2 ? '#dcc488' : '#c4a766'; if ((i + j) % 2) x.fillRect(i * 16 + 1, j * 16 + 4, 14, 8); else x.fillRect(i * 16 + 4, j * 16 + 1, 8, 14); } }],
  lattice: [128, 128, (x, r, w, h, a) => { const g = x.createRadialGradient(64, 64, 8, 64, 64, 90);
    if (a === 'off') { g.addColorStop(0, '#5a4a44'); g.addColorStop(1, '#3a302e'); } else { g.addColorStop(0, '#ffe3a8'); g.addColorStop(1, '#f0a35a'); }
    x.fillStyle = g; x.fillRect(0, 0, w, h); x.strokeStyle = '#4a2e20'; x.lineWidth = 8; x.strokeRect(4, 4, w - 8, h - 8); x.lineWidth = 5;
    [32, 64, 96].forEach(v => { x.beginPath(); x.moveTo(v, 4); x.lineTo(v, h - 4); x.stroke(); x.beginPath(); x.moveTo(4, v); x.lineTo(w - 4, v); x.stroke(); }); x.lineWidth = 4; x.strokeRect(44, 44, 40, 40); }],
  stripe: [128, 128, (x, r, w, h, a) => { const c = (a || '#efe1c6|#cf8a4a').split('|'); for (let i = 0; i < 8; i++) { x.fillStyle = c[i % 2]; x.fillRect(i * 16, 0, 16, h); } }],
  warn: [128, 128, x => { x.fillStyle = '#f3e3c3'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#e8703a';
    for (let i = -4; i < 8; i++) { x.beginPath(); x.moveTo(i * 32, 0); x.lineTo(i * 32 + 16, 0); x.lineTo(i * 32 + 144, 128); x.lineTo(i * 32 + 128, 128); x.closePath(); x.fill(); } }],
  curtain: [256, 256, x => { x.fillStyle = '#2F4A6B'; x.fillRect(0, 0, 256, 256); x.strokeStyle = '#efe6d2'; x.lineWidth = 6;
    for (let k = 0; k < 2; k++) { x.beginPath(); for (let i = 0; i <= 256; i += 8) x.lineTo(i, 200 + k * 22 + Math.sin(i / 20) * 7); x.stroke(); }
    x.fillStyle = '#efe6d2'; x.beginPath(); x.arc(128, 96, 34, 0, 7); x.fill(); x.fillStyle = '#2F4A6B'; x.beginPath(); x.arc(142, 88, 30, 0, 7); x.fill(); }],
  sign: [512, 160, (x, r, w, h, a) => { const [t, bg, fg] = (a || '宵夜|#2F4A6B|#f6e7c8').split('|'); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = fg; x.lineWidth = 8; x.strokeRect(14, 14, w - 28, h - 28);
    x.fillStyle = fg; x.font = 'bold 92px ' + FONT; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + 4, w - 70); }],
  vsign: [160, 512, (x, r, w, h, a) => { const [t, bg, fg] = (a || '麵茶|#efe1c6|#9c3b2a').split('|'); x.fillStyle = bg; x.fillRect(0, 0, w, h); x.fillStyle = fg; x.font = 'bold 110px ' + FONT;
    x.textAlign = 'center'; x.textBaseline = 'middle'; const cs = [...t]; cs.forEach((ch, i) => x.fillText(ch, w / 2, h / 2 + (i - (cs.length - 1) / 2) * 130)); }],
  map: [384, 512, (x, r, w, h) => { x.fillStyle = '#efe2c4'; x.fillRect(0, 0, w, h); blots(x, r, w, h, 40, ['#d9c49c', '#f7eedb'], 0.15, 10, 40);
    const X = lon => w / 2 + (lon - 121.0) * 107, Y = lat => 70 + (25.4 - lat) * 116;
    const P = [[121.54, 25.3], [121.75, 25.15], [122.0, 25.01], [121.85, 24.75], [121.86, 24.6], [121.62, 23.98], [121.5, 23.4], [121.15, 22.75], [120.85, 21.9], [120.7, 22.0], [120.6, 22.37],
      [120.27, 22.6], [120.1, 23.0], [120.15, 23.45], [120.35, 24.05], [120.5, 24.3], [120.9, 24.8], [121.1, 25.05], [121.4, 25.17]];
    x.beginPath(); P.forEach((p, i) => { const px = X(p[0]), py = Y(p[1]); if (i) { const q = P[i - 1]; x.quadraticCurveTo(X(q[0]) + (r() - 0.5) * 8, Y(q[1]) + (r() - 0.5) * 8, px, py); } else x.moveTo(px, py); }); x.closePath();
    x.fillStyle = '#b5cfa2'; x.fill(); x.lineWidth = 5; x.strokeStyle = '#5d7b5a'; x.stroke();
    x.strokeStyle = 'rgba(93,123,90,0.5)'; x.lineWidth = 3; for (let k = 0; k < 5; k++) { const cx = X(121.05 + k * 0.08), cy = Y(24.4 - k * 0.35); x.beginPath(); x.moveTo(cx - 16, cy + 8); x.lineTo(cx, cy - 10); x.lineTo(cx + 16, cy + 8); x.stroke(); }
    const S = [['鹿港', 'Lukang', 120.43, 24.06, -1], ['安平', 'Anping', 120.16, 23.0, -1], ['深坑', 'Shenkeng', 121.61, 25.0, 1], ['九份', 'Jiufen', 121.84, 25.11, 1]];
    x.setLineDash([6, 8]); x.strokeStyle = '#c9733a'; x.lineWidth = 3; x.beginPath(); S.forEach((s, i) => (i ? x.lineTo : x.moveTo).call(x, X(s[2]), Y(s[3]))); x.stroke(); x.setLineDash([]);
    S.forEach(s => { const px = X(s[2]), py = Y(s[3]); x.fillStyle = '#d99556'; x.strokeStyle = '#2e2024'; x.lineWidth = 3; x.beginPath(); x.arc(px, py, 9, 0, 7); x.fill(); x.stroke();
      x.fillStyle = '#2e2024'; x.textAlign = s[4] < 0 ? 'right' : 'left'; x.font = 'bold 26px ' + FONT; x.fillText(s[0], px + s[4] * 16, py + 2); x.font = '15px sans-serif'; x.fillText(s[1], px + s[4] * 16, py + 20); });
    x.fillStyle = '#2e2024'; x.textAlign = 'center'; x.font = 'bold 34px ' + FONT; x.fillText('宵夜地圖', w / 2, 44); x.font = '16px sans-serif'; x.fillText('Midnight Bites Map', w / 2, 486); }]
};
const FALL = { brick: '#b4583e', tile: '#b9694b', pave: '#a8695a', stone: '#a29d92', planks: '#9a6a45', mosaic: '#6fa597', shutter: '#9aa9a6', roof: '#6e3a2e', weave: '#cdb070',
  lattice: '#f2b46c', stripe: '#e6c79a', warn: '#e8873a', curtain: '#2F4A6B', sign: '#2F4A6B', vsign: '#efe1c6', map: '#efe2c4' };
const TEXS = new WeakMap(), MATS = new WeakMap();
function tex(THREE, name, arg) {
  if (typeof document === 'undefined' || !DRAW[name]) return null;
  let c = TEXS.get(THREE); if (!c) TEXS.set(THREE, c = {}); const key = name + '|' + (arg || ''); if (c[key]) return c[key];
  const [w, h, draw] = DRAW[name], cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), rng(7), w, h, arg);
  const t = new THREE.CanvasTexture(cv); if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return (c[key] = t);
}
// textured matte material (cached). glow > 0 makes it self-lit (windows, lamps, signs)
function tmat(THREE, name, arg, glow, extra) {
  let c = MATS.get(THREE); if (!c) MATS.set(THREE, c = {}); const key = [name, arg, glow, extra ? JSON.stringify(extra) : ''].join('|'); if (c[key]) return c[key];
  const t = tex(THREE, name, arg === 'on' ? null : arg), base = t ? 0xffffff : (FALL[name] || '#c9b9a0');
  const m = new THREE.MeshStandardMaterial(Object.assign({ map: t, color: base, roughness: 0.9, metalness: 0 }, extra || {}));
  if (glow) { m.emissive = new THREE.Color(base); if (t) m.emissiveMap = t; m.emissiveIntensity = glow; }
  return (c[key] = m);
}
// box / plane whose texture repeats every su x sv metres (so bricks keep their size on any wall)
function uvBox(THREE, w, h, d, su, sv) { const g = new THREE.BoxGeometry(w, h, d), uv = g.attributes.uv, dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * dims[f][0] / su, uv.getY(k) * dims[f][1] / sv); } return g; }
function uvPlane(THREE, w, h, su, sv) { const g = new THREE.PlaneGeometry(w, h), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / su, uv.getY(i) * h / sv); return g; }
function mk(THREE, geo, mat, x, y, z, p, shadow) { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = shadow !== false; m.receiveShadow = true; if (p) p.add(m); return m; }
function addLight(c, x, y, z, col, i) { const l = new c.THREE.PointLight(col, typeof i === 'number' ? i : 3, 6, 2); l.position.set(x, y, z); l.castShadow = false; c.root.add(l); c.lights.push(l); return l; }
// lattice window on both faces of a wall of thickness t
function win(c, x, y, t, w, h, lit) { const { THREE, K, root } = c; K.rbox(w + 0.1, h + 0.1, t + 0.05, 0.02, '#4a2e20', x, y, 0, root);
  const m = tmat(THREE, 'lattice', lit ? 'on' : 'off', lit ? 0.9 : 0);
  [1, -1].forEach(s => { const p = mk(THREE, new THREE.PlaneGeometry(w, h), m, x, y, s * (t / 2 + 0.027), root, false); if (s < 0) p.rotation.y = Math.PI; });
  K.rbox(w + 0.2, 0.06, t + 0.14, 0.02, '#6b4630', x, y - h / 2 - 0.07, 0, root); }
function hangLantern(c, x, y, z, color, light) { const { K, root } = c, g = K.group(x, y, z, root);
  K.cyl(0.006, 0.25, '#2e2024', 0, -0.125, 0, g).castShadow = false;
  K.ball(0.17, 0.22, 0.17, K.glow(color || '#d9503f', 0.9), 0, -0.48, 0, g).castShadow = false;
  [-0.27, -0.69].forEach(y2 => K.cyl(0.08, 0.04, '#3a2418', 0, y2, 0, g)); K.cyl(0.012, 0.16, '#e8b45a', 0, -0.79, 0, g).castShadow = false;
  if (light) addLight(c, x, y - 0.5, z, '#ffb36b', light); return g; }

/* ---------------- pieces ---------------- */
const P = {
  floor(c) { const { THREE, o, root } = c, st = o.style || 'tile', s = { tile: 0.6, pave: 1.0, stone: 1.6, planks: 1.4 }[st] || 1;
    const m = mk(THREE, uvPlane(THREE, o.w || 10, o.d || 8, s, s), tmat(THREE, st), 0, o.y || 0.002, 0, root, false); m.rotation.x = -Math.PI / 2; },
  plasterWall(c) { const { K, o, root } = c, w = o.w || 3, h = o.h || 2.6, t = o.t || 0.2;
    K.rbox(w, h, t, 0.02, o.color || '#E8D9BF', 0, h / 2, 0, root); K.rbox(w + 0.004, 0.9, t + 0.03, 0.015, o.base || '#6F9E92', 0, 0.45, 0, root);
    K.rbox(w + 0.01, 0.07, t + 0.05, 0.02, '#d6c2a0', 0, h - 0.035, 0, root); c.col(0, 0, w, t, 0, h); },
  shopFront(c) { const { THREE, K, o, root } = c, w = o.w || 3.2, h = o.h || 2.9, t = o.t || 0.22, ow = w - 0.7, oh = 2.2, sh = o.shutter == null ? 0.55 : o.shutter, wc = o.color || '#E6D5BA';
    [-1, 1].forEach(s => K.rbox(0.35, h, t, 0.02, wc, s * (w / 2 - 0.175), h / 2, 0, root)); K.rbox(w, h - oh, t, 0.02, wc, 0, oh + (h - oh) / 2, 0, root);
    mk(THREE, new THREE.PlaneGeometry(ow, oh), tmat(THREE, 'lattice', 'on', 0.55), 0, oh / 2, -0.05, root, false);       // warm room behind the shutter
    const shh = oh * sh; mk(THREE, uvBox(THREE, ow, shh, 0.04, 0.5, 0.5), tmat(THREE, 'shutter'), 0, oh - shh / 2, 0, root);
    K.rbox(ow + 0.06, 0.08, 0.1, 0.02, '#7f8d89', 0, oh - shh - 0.02, 0.02, root); K.rbox(ow + 0.12, 0.26, 0.2, 0.04, '#8f9d99', 0, oh + 0.13, 0.04, root);
    K.rbox(ow, 0.3, 0.3, 0.04, '#cdb896', 0, 0.15, 0.1, root);                                                             // shop step
    if (o.sign !== false) { const sm = tmat(THREE, 'sign', o.sign || '宵夜|#2F4A6B|#f6e7c8', 0.3), pl = K.mat(o.signEdge || '#2a3b52');
      mk(THREE, new THREE.BoxGeometry(Math.min(w * 0.72, 2.4), 0.44, 0.08), [pl, pl, pl, pl, sm, pl], 0, Math.min(h - 0.26, oh + 0.5), 0.16, root); }
    c.pt('front', 0, 0, t / 2 + 0.5); c.col(0, 0, w, t, 0, h); c.col(0, 0.1, ow, 0.3, 0, 0.3); },
  column(c) { const { THREE, K, o, root } = c, h = o.h || 2.9, s = o.s || 0.46;
    K.rbox(s + 0.08, 0.14, s + 0.08, 0.03, '#8d8478', 0, 0.07, 0, root); mk(THREE, uvBox(THREE, s, 1.0, s, 0.4, 0.4), tmat(THREE, 'mosaic'), 0, 0.64, 0, root);
    K.rbox(s - 0.02, h - 1.3, s - 0.02, 0.03, o.color || '#E8D9BF', 0, 1.14 + (h - 1.3) / 2, 0, root); K.rbox(s + 0.1, 0.16, s + 0.1, 0.03, '#d6c2a0', 0, h - 0.08, 0, root);
    c.col(0, 0, s + 0.08, s + 0.08, 0, h); },
  ceiling(c) { const { K, o, root } = c, w = o.w || 10, d = o.d || 3, h = o.h || 2.9;
    K.rbox(w, 0.14, d, 0.03, '#d9c9ad', 0, h + 0.07, 0, root).castShadow = false;                  // no shadow: keeps the arcade readable
    for (let x = -w / 2 + 0.6; x < w / 2; x += 1.6) K.rbox(0.16, 0.18, d, 0.03, '#8a6446', x, h - 0.09, 0, root).castShadow = false; },
  doorway(c) { const { THREE, K, o, root } = c, W = o.wall || 3, w = o.w || 1.1, h = o.h || 2.2, H = o.wallH || 2.9, t = o.t || 0.22, wc = o.color || '#E6D5BA', side = (W - w) / 2;
    [-1, 1].forEach(s => { K.rbox(side, H, t, 0.02, wc, s * (w / 2 + side / 2), H / 2, 0, root); c.col(s * (w / 2 + side / 2), 0, side, t, 0, H); });
    K.rbox(w, H - h, t, 0.02, wc, 0, h + (H - h) / 2, 0, root); c.col(0, 0, w, t, h, H);
    [-1, 1].forEach(s => K.rbox(0.08, h, t + 0.04, 0.02, '#6b4630', s * (w / 2 + 0.02), h / 2, 0, root)); K.rbox(w + 0.12, 0.08, t + 0.06, 0.02, '#6b4630', 0, h, 0, root);
    const cm = tmat(THREE, 'curtain', null, 0, { side: THREE.DoubleSide }), ch = h * 0.48, halves = [];
    [-1, 1].forEach(s => { const g = K.group(s * w / 4, h - 0.03, t / 2 + 0.03, root), geo = new THREE.PlaneGeometry(w / 2 - 0.02, ch), uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setX(i, (s < 0 ? 0 : 0.5) + uv.getX(i) * 0.5); mk(THREE, geo, cm, 0, -ch / 2, 0, g, false); halves.push(g); });
    return { update(t) { halves.forEach((g, i) => { g.rotation.x = Math.sin(t * 1.1 + i * 2) * 0.05; }); } }; },
  counter(c) { const { K, o, root } = c, w = o.w || 1.6, d = o.d || 0.6, h = o.h || 0.95, g = o.gap == null ? 0.22 : o.gap, wd = o.color || '#9a6a45';
    K.rbox(w, h - g - 0.05, d, 0.03, wd, 0, g + (h - g - 0.05) / 2, 0, root); K.rbox(w + 0.06, 0.06, d + 0.06, 0.02, '#c08a5a', 0, h - 0.03, 0, root);
    const n = Math.max(1, Math.round(w / 0.75)); for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n;
      K.rbox(w / n - 0.1, h - g - 0.24, 0.03, 0.015, '#b07b4e', x, g + (h - g) / 2 - 0.02, d / 2 + 0.005, root); K.ball(0.022, 0.022, 0.02, '#e2c48a', x + w / n / 2 - 0.13, g + (h - g) / 2, d / 2 + 0.03, root); }
    if (g > 0.02) { [-1, 1].forEach(s => [-1, 1].forEach(q => K.rbox(0.05, g, 0.05, 0.01, '#5a3a24', s * (w / 2 - 0.05), g / 2, q * (d / 2 - 0.05), root)));
      K.rbox(w - 0.1, 0.01, d - 0.1, 0.004, '#3a2a20', 0, 0.006, 0, root).castShadow = false; }
    [[-w * 0.3, '#e8b45a'], [0, '#d9705a'], [w * 0.3, '#9cc79a']].forEach(([x, col]) => { K.cyl(0.07, 0.16, col, x, h + 0.08, -0.06, root); K.cyl(0.075, 0.03, '#c9a25a', x, h + 0.175, -0.06, root); });
    c.col(0, 0, w + 0.06, d + 0.06, g, h); },
  cabinet(c) { const { K, o, root } = c, w = o.w || 0.9, d = o.d || 0.45, h = o.h || 1.5, g = o.gap || 0.08, wd = o.color || '#8a5a3a';
    K.rbox(w, h - g, d, 0.03, wd, 0, g + (h - g) / 2, 0, root); K.rbox(w + 0.08, 0.07, d + 0.06, 0.02, '#6e4429', 0, h + 0.03, 0, root);
    [-1, 1].forEach(s => { K.rbox(w / 2 - 0.08, (h - g) * 0.55, 0.03, 0.015, '#a8754a', s * w / 4, g + (h - g) * 0.62, d / 2, root); K.ball(0.02, 0.02, 0.02, '#c9a25a', s * 0.05, g + (h - g) * 0.6, d / 2 + 0.03, root); });
    [0.2, 0.08].forEach(f => K.rbox(w - 0.12, (h - g) * 0.1, 0.03, 0.012, '#a8754a', 0, g + (h - g) * f + 0.06, d / 2, root));
    [-1, 1].forEach(s => [-1, 1].forEach(q => K.rbox(0.05, g, 0.05, 0.01, '#5a3a24', s * (w / 2 - 0.04), g / 2, q * (d / 2 - 0.04), root)));
    c.col(0, 0, w, d, 0, h + 0.06); },
  canRack(c) { const { THREE, K, o, root } = c, w = o.w || 0.8, d = o.d || 0.45, h = o.h || 0.42;
    K.rbox(w, h - 0.05, d, 0.03, '#7a4e32', 0, (h - 0.05) / 2, 0, root); K.rbox(w + 0.08, 0.05, d + 0.08, 0.02, '#a8754a', 0, h - 0.025, 0, root);
    K.rbox(w - 0.1, 0.13, 0.02, 0.01, '#d9b56a', 0, h * 0.5, d / 2 + 0.005, root); const f = createFishbone(THREE, '#5a3422', 0.18); f.position.set(0, h * 0.5, d / 2 + 0.02); root.add(f);
    c.pt('can', 0, h, 0); c.col(0, 0, w + 0.08, d + 0.08, 0, h); },
  bench(c) { const { K, o, root } = c, L = o.len || 1.8, wd = o.color || '#9a6a45';
    K.rbox(L, 0.06, 0.34, 0.02, wd, 0, 0.43, 0, root);
    [-1, 1].forEach(s => { const x = s * (L / 2 - 0.16); K.rbox(0.07, 0.4, 0.28, 0.015, '#7a4e32', x, 0.2, 0, root); K.rbox(0.05, 0.05, 0.3, 0.01, '#7a4e32', x, 0.04, 0, root); c.col(x, 0, 0.09, 0.32, 0, 0.4); });
    K.rbox(L - 0.3, 0.05, 0.05, 0.01, '#7a4e32', 0, 0.32, 0, root); c.col(0, 0, L, 0.34, 0.3, 0.46); },
  stool(c) { const { K, o, root } = c, col = o.color || '#D9503F';
    K.rbox(0.32, 0.04, 0.32, 0.02, col, 0, 0.44, 0, root); K.rbox(0.26, 0.05, 0.26, 0.02, col, 0, 0.4, 0, root);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([a, b]) => { const l = K.rbox(0.045, 0.42, 0.045, 0.015, col, a * 0.12, 0.21, b * 0.12, root); l.rotation.set(-b * 0.1, 0, a * 0.1); });
    c.col(0, 0, 0.36, 0.36, 0, 0.46); },
  roundTable(c) { const { K, o, root } = c; K.cyl(0.42, 0.04, o.color || '#D9503F', 0, 0.7, 0, root); K.cyl(0.035, 0.68, '#8a8f92', 0, 0.35, 0, root); K.cyl(0.22, 0.03, '#8a8f92', 0, 0.015, 0, root);
    c.col(0, 0, 0.2, 0.2, 0, 0.7); c.col(0, 0, 0.84, 0.84, 0.66, 0.74); },
  crates(c) { const { K, o, root } = c, n = o.n || 2, col = o.color || '#4F86A8';
    for (let i = 0; i < n; i++) { const g = K.group(0, i * 0.29 + 0.145, 0, root); g.rotation.y = i % 2 ? 0.08 : -0.05;
      K.rbox(0.52, 0.27, 0.36, 0.03, col, 0, 0, 0, g); [-1, 1].forEach(s => K.rbox(0.4, 0.12, 0.02, 0.01, '#2e4f66', 0, 0.02, s * 0.175, g)); }
    c.col(0, 0, 0.58, 0.44, 0, n * 0.29); },
  scooter(c) { const { K, o, root } = c, col = o.color || '#7FB3A8', g = K.group(0, 0, 0, root);
    [0.55, -0.5].forEach(x => { K.torus(0.16, 0.06, '#2b2b2e', x, 0.2, 0, g); K.cyl(0.09, 0.08, '#b9bdbf', x, 0.2, 0, g).rotation.x = Math.PI / 2; });
    K.rbox(0.9, 0.12, 0.32, 0.05, '#e9e1d2', 0, 0.3, 0, g); K.rbox(0.62, 0.36, 0.38, 0.12, col, -0.33, 0.52, 0, g); K.rbox(0.52, 0.1, 0.3, 0.05, '#4a3a34', -0.32, 0.75, 0, g);
    K.rbox(0.16, 0.62, 0.36, 0.06, col, 0.46, 0.6, 0, g).rotation.z = 0.25; K.rbox(0.3, 0.12, 0.2, 0.05, col, 0.56, 0.36, 0, g);
    K.cyl(0.03, 0.55, '#8a8f92', 0.52, 0.86, 0, g).rotation.z = 0.25; K.cyl(0.022, 0.6, '#4a4a4e', 0.46, 1.12, 0, g).rotation.x = Math.PI / 2;
    K.ball(0.07, 0.06, 0.09, K.glow('#fff1c4', 0.5), 0.56, 1.02, 0, g); K.ball(0.05, 0.03, 0.08, '#e8604c', -0.66, 0.6, 0, g);
    g.rotation.x = 0.06; c.col(0, 0, 1.6, 0.5, 0, 1.1); },
  plant(c) { const { K, o, root } = c, s = o.s || 1, r = rng(o.seed || 3);
    K.mesh(K.lathe([[0.001, 0], [0.16, 0], [0.2, 0.06], [0.22, 0.3], [0.24, 0.34], [0.2, 0.36], [0.001, 0.34]], 20), o.pot || '#c46f4f', s, s, s, 0, 0, 0, root);
    for (let i = 0; i < 7; i++) { const a = i * 2.4, d = i ? 0.12 * s : 0; K.ball(0.13 * s, 0.1 * s, 0.13 * s, pick(r, ['#5f8f5a', '#4f7f55', '#6fa064', '#3f6e4c']), Math.cos(a) * d, (0.48 + r() * 0.3) * s, Math.sin(a) * d, root); }
    c.col(0, 0, 0.5 * s, 0.5 * s, 0, 0.85 * s); },
  bulb(c) { const { THREE, K, o, root } = c, L = o.len || 0.6, col = o.color || '#ffd38a';
    K.cyl(0.006, L, '#2e2024', 0, -L / 2, 0, root).castShadow = false; K.cyl(0.025, 0.06, '#3a3a3a', 0, -L - 0.03, 0, root);
    K.ball(0.05, 0.065, 0.05, K.glow(col, 1.6), 0, -L - 0.1, 0, root).castShadow = false;
    const halo = new THREE.Mesh(K.G.sphereLo, K.basic(col, 0.1, true)); halo.scale.setScalar(0.2); halo.position.set(0, -L - 0.1, 0); root.add(halo);
    c.pt('light', 0, -L - 0.1, 0); if (o.light) addLight(c, 0, -L - 0.14, 0, col, o.light); },
  mapBoard(c) { const { THREE, K, o, root } = c, w = o.w || 1.2, h = o.h || 1.6, y = o.y || 1.35;
    K.rbox(w + 0.1, h + 0.1, 0.05, 0.02, '#6b4630', 0, y, 0.025, root); mk(THREE, new THREE.PlaneGeometry(w, h), tmat(THREE, 'map', null, 0.15), 0, y, 0.052, root, false); c.pt('center', 0, y, 0.1); },
  ramp(c) { const { THREE, o, root } = c, w = o.w || 1, L = o.len || 1.6, h = o.h || 0.4, g = new THREE.BoxGeometry(w, h, L), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) if (p.getY(i) > 0 && p.getZ(i) > 0) p.setY(i, -h / 2 + 0.005); g.computeVertexNormals();
    mk(THREE, g, tmat(THREE, 'planks'), 0, h / 2, 0, root); c.pt('low', 0, 0, L / 2); c.pt('high', 0, h, -L / 2); },     // walkable: keep your own ramp logic, no collider
  deck(c) { const { THREE, o, root } = c, w = o.w || 2, d = o.d || 1.5, h = o.h || 0.4; mk(THREE, uvBox(THREE, w, h, d, 1.4, 1.4), tmat(THREE, 'planks'), 0, h / 2, 0, root); c.col(0, 0, w, d, 0, h, { top: true }); }
};

/* ---------------- API ---------------- */
// more pieces (scenery_lukang.js adds the Lukang set this way)
export function addPieces(obj) { Object.assign(P, obj); }
export const H = { rng, pick, tex, tmat, uvBox, uvPlane, mk, addLight, win, hangLantern };
export function piece(THREE, kind, opts) {
  const K = kit(THREE), b = P[kind]; if (!b) throw new Error('scenery: unknown piece "' + kind + '"');
  const root = K.group(), colliders = [], points = {}, lights = [];
  const c = { THREE, K, root, o: opts || {}, lights, col: (x, z, w, d, y0, y1, extra) => colliders.push(Object.assign({ x, z, w, d, y0: y0 || 0, y1 }, extra || {})), pt: (n, x, y, z) => { points[n] = [x, y, z]; } };
  const extra = b(c) || {}; root.userData.piece = kind;
  return Object.assign({ kind, root, colliders, points, lights }, extra);
}
export function place(p, x, z, turns, parent) {
  turns = (((turns || 0) % 4) + 4) % 4; const a = turns * Math.PI / 2, cs = Math.round(Math.cos(a)), sn = Math.round(Math.sin(a));
  p.root.position.x = x; p.root.position.z = z; p.root.rotation.y = a; if (parent) parent.add(p.root);
  const y0 = p.root.position.y, tf = (lx, lz) => [x + lx * cs + lz * sn, z - lx * sn + lz * cs];
  const box = b => { const [cx, cz] = tf(b.x, b.z), w = turns % 2 ? b.d : b.w, d = turns % 2 ? b.w : b.d; return Object.assign({}, b.top ? { top: true } : {}, { minX: cx - w / 2, maxX: cx + w / 2, minZ: cz - d / 2, maxZ: cz + d / 2, y0: b.y0 + y0, y1: b.y1 + y0 }); };
  const points = {}; for (const k in p.points) { const q = p.points[k], [px, pz] = tf(q[0], q[2]); points[k] = [px, q[1] + y0, pz]; }
  const dyn = {}; for (const k in (p.dyn || {})) dyn[k] = box(p.dyn[k]);
  return { colliders: p.colliders.map(box), points, dyn };
}
export function createToyBall(THREE, color) { const K = kit(THREE), g = K.group(), r = 0.12;
  K.ball(r, r, r, color || '#e8604c', 0, r, 0, g); K.torus(r, 0.018, '#f6e7c8', 0, r, 0, g); K.torus(r, 0.018, '#f6e7c8', 0, r, 0, g).rotation.y = Math.PI / 2; return g; }
// night look: pass NIGHT as the options of setupStoryLook, then applyNight(THREE, scene)
export const NIGHT = { sky: '#a9bfdc', ground: '#3f5f5c', hemi: 0.75, sun: '#c6d6f2', sunI: 0.8, rim: '#8fd0c8', bg: '#22324a', fog: ['#22324a', 10, 30] };
export function applyNight(THREE, scene, o) { o = o || NIGHT; scene.background = new THREE.Color(o.bg); scene.fog = new THREE.Fog(o.fog[0], o.fog[1], o.fog[2]); }
// make the sun's shadow cover the whole level (call after setupStoryLook with the returned sun)
export function fitSunShadow(sun, halfW, halfD, cx, cz) { const s = sun.shadow.camera, m = Math.max(halfW, halfD) + 1.5; cx = cx || 0; cz = cz || 0;
  s.left = -m; s.right = m; s.top = m; s.bottom = -m; s.near = 0.5; s.far = 60; s.updateProjectionMatrix(); sun.target.position.set(cx, 0, cz); sun.position.set(cx + 7, 16, cz + 8); }
```
````
