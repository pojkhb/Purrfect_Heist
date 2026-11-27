/* Purrfect Heist: Midnight Bites of Taiwan — models part 11 (open variant): shenkeng_market.js — "Shenkeng Night Market", 48 x 40 m.
   A drop-in replacement for shenkeng.js (paste it over src/game/models/shenkeng.js): same export buildShenkeng(THREE), same API.
   Every point, anchor, pipe, scent node, patrol, part and zone of the old street keeps its exact coordinates, so the level code needs no change.
   What is new:
     The old street (x -10..10, z -7..7) opens to the south (an archway at x -1.8..1.8) and to the west (z 0..7, the canal runs on west).
     Around it an L-shaped free-roam night market: the south market street (x -24..24, z 7.4..20) and the west lane (x -24..-10.6, z -20..7)
     with the temple square and a banyan tree at its north end. About 30 snack stalls, two game stalls, seating, bulb strings and pennants.
     The north strip and the east strip are closed (houses + invisible blockers); past the east barrier the street seems to go on (decor only).
     The canal now shows its water (the floor leaves the canal strip open). All signs in this level are in English.
   size: [48, 40], centred on the origin. The dogs keep their old patrols; the market itself has no guards.
   New pieces (registered here, original designs): mkNightStall, gameStall, mkShophouse (open shops, shutters rolled up), mkBulbNet, paifang, temple,
     incenseBurner, mkBanyan, mkParasolTable, roadBlock, mkHillBackdrop (the mk* names keep them apart from the game's own pieces in scenery_tw.js). Static market meshes are merged by material at the end (far fewer draw calls).
   buildShenkeng(THREE) -> { root, colliders, dyn, zones, scent, pipes, points, anchors, patrols, lights, parts, look, size, update(t) }
   (see shenkeng.js for the meaning of every field; nothing was renamed).
*/
import { kit } from './kit.js';
import { piece, place, NIGHT, addPieces, H } from './scenery.js';
import './scenery_lukang.js';
import './scenery_shenkeng.js';
import './scenery_anping.js';

const { rng, pick, tmat, uvBox, mk, win, hangLantern } = H;
const AWN = ['#efe1c6|#d9503f', '#efe1c6|#2F4A6B', '#f2c14e|#d9503f', '#efe1c6|#5F9C8E', '#f6e7c8|#c9733a', '#f2c14e|#2F4A6B'];
const BULBS = ['#ffd38a', '#ffb36b', '#ffe9a8', '#9fe3d0', '#f7a1c4', '#ffd38a', '#ffcf7a'];
const GLOWS = new WeakMap(), TEX = new WeakMap();
function glow(THREE, col, i) { let c = GLOWS.get(THREE); if (!c) GLOWS.set(THREE, c = {}); const k = col + '|' + i;
  return c[k] || (c[k] = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: i, roughness: 0.6 })); }
function ctex(THREE, key, w, h, draw) {
  if (typeof document === 'undefined') return null; let c = TEX.get(THREE); if (!c) TEX.set(THREE, c = {}); if (c[key]) return c[key];
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (c[key] = t);
}
function drawDoor(x, w, h) {
  x.fillStyle = '#a8322a'; x.fillRect(0, 0, w, h); x.fillStyle = '#6e1f1a'; [[0, 0, w, 12], [0, h - 12, w, 12], [0, 0, 12, h], [w - 12, 0, 12, h], [w / 2 - 4, 0, 8, h]].forEach(r => x.fillRect(...r));
  x.fillStyle = '#e8b45a'; for (let s = 0; s < 2; s++) for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(s * w / 2 + 26 + i * (w / 2 - 52) / 3, 34 + j * (h - 68) / 6, 7, 0, 7); x.fill(); }
  x.strokeStyle = '#e8b45a'; x.lineWidth = 6; [w / 2 - 20, w / 2 + 20].forEach(cx => { x.beginPath(); x.arc(cx, h * 0.55, 13, 0, 7); x.stroke(); });
}
const bx = (K, w, h, d, m, x, y, z, p) => K.mesh(K.G.box, m, w, h, d, x, y, z, p);
const bl = (K, rx, ry, rz, m, x, y, z, p) => K.mesh(K.G.sphereLo, m, rx, ry, rz, x, y, z, p);
// the lit room behind an open shophouse front: shell in the wall colour, glowing inside faces, shelves of goods, a counter, a hanging lamp,
// a curtained back door (rooms 2.4 m+ wide) and a soft pool of light on the street. ds = which side the back door is on. All static.
const GOODS = ['#d9503f', '#f2c14e', '#5F9C8E', '#efe1c6', '#c9733a', '#9fe3d0', '#f7a1c4', '#4f86a8'];
function spillMat(THREE) { let c = GLOWS.get(THREE); if (!c) GLOWS.set(THREE, c = {}); if (c.spill) return c.spill;
  const t = ctex(THREE, 'spill', 64, 64, (x, w, h) => { let g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'destination-in'; g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.25, 'rgba(0,0,0,1)'); g.addColorStop(0.75, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
  return (c.spill = new THREE.MeshBasicMaterial({ color: '#ffc77a', map: t, transparent: true, opacity: t ? 0.32 : 0.12, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })); }
function shopRoom(c, ow, oh, t, D, ds, wall, r) {
  const { THREE, K, root } = c, zf = -t / 2, zb = zf - D, zm = (zf + zb) / 2, iw = ow - 0.12, zi = zb + 0.06, H2 = oh + 0.1;
  [-1, 1].forEach(s => bx(K, 0.06, H2, D, wall, s * (ow / 2 - 0.03), H2 / 2, zm, root));                                        // shell
  bx(K, ow, 0.1, D, wall, 0, oh + 0.05, zm, root); bx(K, ow, H2, 0.06, wall, 0, H2 / 2, zb + 0.03, root);
  mk(THREE, new THREE.PlaneGeometry(iw, oh), glow(THREE, '#f0c27a', 0.45), 0, oh / 2, zi + 0.004, root, false);              // lit inside faces
  [-1, 1].forEach(s => { mk(THREE, new THREE.PlaneGeometry(D - 0.06, oh), glow(THREE, '#e3ad66', 0.38), s * (iw / 2 - 0.004), oh / 2, zm + 0.03, root, false).rotation.y = -s * Math.PI / 2; });
  mk(THREE, new THREE.PlaneGeometry(iw, D - 0.06), glow(THREE, '#f6d9a0', 0.5), 0, oh - 0.004, zm + 0.03, root, false).rotation.x = Math.PI / 2;
  mk(THREE, new THREE.PlaneGeometry(iw, D + t / 2), glow(THREE, '#8a5a3a', 0.25), 0, 0.012, zm + t / 4, root, false).rotation.x = -Math.PI / 2;
  const door = iw >= 2.3, dx = ds * (iw / 2 - 0.55);
  if (door) { bx(K, 0.8, 1.9, 0.02, '#3a2a22', dx, 0.95, zi + 0.012, root); bx(K, 0.9, 0.04, 0.04, '#5a3422', dx, 1.92, zi + 0.05, root);   // back door + noren
    const nc = glow(THREE, pick(r, ['#2F4A6B', '#9c3b2a', '#5F9C8E']), 0.2); [-1, 1].forEach(s => bx(K, 0.4, 0.56, 0.015, nc, dx + s * 0.21, 1.62, zi + 0.06, root)); }
  const a = door ? -ds * (iw / 2 - 0.1) : -(iw / 2 - 0.1), b = door ? dx - ds * 0.55 : iw / 2 - 0.1, sw = Math.abs(a - b), sx = (a + b) / 2, sz = zi + 0.14;
  bx(K, sw, 0.62, 0.28, '#6e4a32', sx, 0.31, sz, root);                                                                      // cabinet + shelves of goods
  [0.98, 1.46, 1.92].forEach(y => { bx(K, sw, 0.04, 0.26, '#8a5a3a', sx, y, sz, root); const n = Math.max(2, Math.floor(sw / 0.27));
    for (let i = 0; i < n; i++) { const x = sx - sw / 2 + (i + 0.5) * sw / n, m = glow(THREE, pick(r, GOODS), 0.3);
      if (r() < 0.55) { const hh = 0.16 + r() * 0.14; bx(K, 0.17, hh, 0.15, m, x, y + 0.02 + hh / 2, sz, root); } else bl(K, 0.08, 0.1, 0.08, m, x, y + 0.12, sz, root); } });
  const cl = Math.min(1.5, iw * (door ? 0.42 : 0.62)), cx = door ? -ds * (iw / 2 - cl / 2 - 0.12) : 0, cz = zf - 0.3;          // counter
  K.rbox(cl, 0.86, 0.36, 0.02, '#7a4e32', cx, 0.43, cz, root); bx(K, cl + 0.06, 0.05, 0.42, '#d6c2a0', cx, 0.885, cz, root);
  bl(K, 0.11, 0.05, 0.11, glow(THREE, '#efe1c6', 0.3), cx - cl * 0.25, 0.95, cz, root); bl(K, 0.09, 0.1, 0.09, glow(THREE, pick(r, GOODS), 0.3), cx + cl * 0.22, 1.0, cz, root);
  bx(K, 0.2, 0.14, 0.16, '#2F4A6B', cx + cl * 0.02, 0.98, cz - 0.05, root);
  const lx = door ? sx * 0.5 : 0;                                                                                            // hanging lamp
  bx(K, 0.015, 0.36, 0.015, '#2e2024', lx, oh - 0.18, zm, root); bl(K, 0.17, 0.06, 0.17, '#2e2024', lx, oh - 0.38, zm, root);
  bl(K, 0.08, 0.08, 0.08, glow(THREE, '#ffd38a', 1.6), lx, oh - 0.44, zm, root);
  const sp = mk(THREE, new THREE.PlaneGeometry(ow + 0.6, 1.5), spillMat(THREE), 0, 0.03, t / 2 + 0.75, root, false); sp.rotation.x = -Math.PI / 2; sp.receiveShadow = false;
}
// English signs: 'TEXT|bg|fg' drawn with a font size that fits (horizontal) or stacked letters (vertical blade signs)
const EF = '"Trebuchet MS","Segoe UI",Verdana,Arial,sans-serif', SMATS = new WeakMap();
function textMat(THREE, key, arg, glow, w, h, draw) { let c = SMATS.get(THREE); if (!c) SMATS.set(THREE, c = {}); const k = key + '|' + arg + '|' + glow; if (c[k]) return c[k];
  const a = arg.split('|'), t = ctex(THREE, key + '|' + arg, w, h, (x, W, Hh) => draw(x, W, Hh, a)), m = new THREE.MeshStandardMaterial({ map: t, color: t ? '#ffffff' : (a[1] || '#2F4A6B'), roughness: 0.9 });
  if (glow) { m.emissive = new THREE.Color(t ? '#ffffff' : (a[1] || '#2F4A6B')); if (t) m.emissiveMap = t; m.emissiveIntensity = glow; } return (c[k] = m); }
const signMat = (THREE, arg, glow) => textMat(THREE, 'es', arg, glow, 640, 128, (x, w, h, [t, bg, fg]) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = fg; x.lineWidth = 7; x.strokeRect(13, 13, w - 26, h - 26);
  let fs = 74; const f = () => { x.font = 'bold ' + fs + 'px ' + EF; }; f(); while (x.measureText(t).width > w - 70 && fs > 26) { fs -= 2; f(); }
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + 3); });
const vsignMat = (THREE, arg, glow) => textMat(THREE, 'ev', arg, glow, 128, 384, (x, w, h, [t, bg, fg]) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = fg; x.lineWidth = 6; x.strokeRect(9, 9, w - 18, h - 18);
  const cs = [...t.replace(/s+/g, '')], step = Math.min(72, (h - 44) / cs.length); x.fillStyle = fg; x.font = 'bold ' + Math.round(step * 0.9) + 'px ' + EF; x.textAlign = 'center'; x.textBaseline = 'middle';
  cs.forEach((ch, i) => x.fillText(ch, w / 2, h / 2 + (i - (cs.length - 1) / 2) * step)); });
// soft rising puffs (steam, incense); the group is marked keep so it is never merged
function puffs(c, x, y, z, n, size) {
  const { THREE, K, root } = c, g = K.group(x, y, z, root), ps = [], s0 = size || 1; g.userData.keep = true;
  for (let i = 0; i < (n || 3); i++) { const m = new THREE.Mesh(K.G.sphereLo, new THREE.MeshBasicMaterial({ color: '#f4efe6', transparent: true, opacity: 0, depthWrite: false })); m.castShadow = false; g.add(m); ps.push(m); }
  return t => ps.forEach((m, i) => { const k = (t * 0.32 + i / ps.length) % 1; m.position.set(Math.sin(t * 0.9 + i * 2) * 0.06, k * 0.9 * s0, Math.cos(t * 0.7 + i) * 0.04);
    m.scale.setScalar((0.07 + k * 0.2) * s0); m.material.opacity = 0.22 * Math.sin(k * Math.PI); });
}
// food on a stall counter; returns true when it should steam
function goods(c, kind, w, r) {
  const { THREE, K, root } = c, g = K.group(0, 0.88, -0.1, root), half = w / 2 - 0.25, grill = () => { bx(K, w - 0.5, 0.15, 0.5, '#2e2a28', 0, 0.075, 0, g); bx(K, w - 0.6, 0.02, 0.42, glow(THREE, '#ff7a3c', 0.9), 0, 0.16, 0, g); };
  if (kind === 'tofu') { bx(K, 0.9, 0.04, 0.5, '#c8b06a', -half + 0.5, 0.02, 0, g); for (let k = 0; k < 8; k++) bx(K, 0.16, 0.1, 0.16, '#f4f0e4', -half + 0.2 + (k % 4) * 0.2, 0.09, -0.12 + Math.floor(k / 4) * 0.24, g);
    K.mesh(K.lathe([[0.001, 0], [0.26, 0], [0.29, 0.34], [0.27, 0.35], [0.001, 0.33]], 16), '#8d8478', 1, 1, 1, half - 0.35, 0, 0, g); K.cyl(0.26, 0.01, '#b8402c', half - 0.35, 0.33, 0, g); return true; }
  if (kind === 'corn') { grill(); for (let k = 0; k < 6; k++) K.cyl(0.045, 0.34, '#f2c14e', -w / 2 + 0.45 + k * (w - 0.9) / 5, 0.22, (k % 2) * 0.12 - 0.06, g).rotation.x = Math.PI / 2; return true; }
  if (kind === 'sausage') { grill(); for (let k = 0; k < 8; k++) bl(K, 0.045, 0.045, 0.16, '#a8402c', -w / 2 + 0.45 + (k % 4) * (w - 0.9) / 3, 0.2, k < 4 ? -0.1 : 0.1, g); return true; }
  if (kind === 'squid') { grill(); for (let k = 0; k < 4; k++) bl(K, 0.09, 0.02, 0.22, '#c98a5a', -0.6 + k * 0.4, 0.18, 0, g).rotation.y = 0.3; return true; }
  if (kind === 'tea') { for (let k = 0; k < 6; k++) { const x = -half + 0.15 + k * 0.2; K.cyl(0.055, 0.2, '#e9d9c0', x, 0.1, 0.12, g); K.cyl(0.056, 0.02, pick(r, ['#b8865a', '#7a4e32', '#d9b48a', '#6f9e6a']), x, 0.17, 0.12, g); bx(K, 0.008, 0.12, 0.008, '#2e2024', x + 0.02, 0.26, 0.12, g); }
    K.cyl(0.16, 0.5, '#c9733a', half - 0.2, 0.25, -0.1, g); K.cyl(0.165, 0.06, '#e9dcc0', half - 0.2, 0.52, -0.1, g); return false; }
  if (kind === 'candy') { K.cyl(0.1, 0.6, '#8a5a3a', 0, 0.3, 0, g); bl(K, 0.18, 0.16, 0.18, '#e9dcc0', 0, 0.62, 0, g);
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2, s = K.group(Math.cos(a) * 0.1, 0.62, Math.sin(a) * 0.1, g); s.rotation.set(Math.sin(a) * 0.4, 0, -Math.cos(a) * 0.4);
      bx(K, 0.012, 0.55, 0.012, '#d9b48a', 0, 0.27, 0, s); for (let j = 0; j < 3; j++) bl(K, 0.05, 0.05, 0.05, '#d9302f', 0, 0.32 + j * 0.1, 0, s); } return false; }
  if (kind === 'balls') { K.mesh(K.lathe([[0.001, 0], [0.3, 0], [0.36, 0.16], [0.34, 0.17], [0.001, 0.15]], 16), '#b89a5c', 1, 1, 1, -half + 0.4, 0, 0, g);
    for (let k = 0; k < 10; k++) { const d = 0.06 + (k % 3) * 0.08; bl(K, 0.05, 0.05, 0.05, '#e8a64c', -half + 0.4 + Math.cos(k * 2.4) * d, 0.17, Math.sin(k * 2.4) * d, g); }
    bx(K, 0.6, 0.22, 0.45, '#8d8478', half - 0.35, 0.11, 0, g); bx(K, 0.52, 0.02, 0.38, glow(THREE, '#e8b45a', 0.5), half - 0.35, 0.23, 0, g); return true; }
  if (kind === 'ice') { bx(K, 0.36, 0.5, 0.36, '#4f86a8', -half + 0.25, 0.25, 0, g); K.torus(0.12, 0.02, '#e9e1d2', -half + 0.25, 0.55, 0.19, g);
    [['#f7a1c4', 0], ['#f2c14e', 0.3], ['#9fe3d0', 0.6]].forEach(([cl, dx]) => { K.cyl(0.11, 0.06, '#e9eef0', -0.1 + dx, 0.03, 0.1, g); K.cone(0.1, 0.16, '#f6f2ea', -0.1 + dx, 0.14, 0.1, g); bl(K, 0.06, 0.03, 0.06, cl, -0.1 + dx, 0.17, 0.1, g); }); return false; }
  if (kind === 'fry') { bx(K, 0.7, 0.24, 0.5, '#9aa0a3', -half + 0.45, 0.12, 0, g); bx(K, 0.62, 0.02, 0.42, glow(THREE, '#e8b45a', 0.6), -half + 0.45, 0.25, 0, g);
    for (let k = 0; k < 4; k++) bx(K, 0.24, 0.025, 0.18, '#c9873a', half - 0.55 + (k % 2) * 0.28, 0.03 + Math.floor(k / 2) * 0.03, -0.05 + (k % 2) * 0.1, g).rotation.y = k * 0.4; return true; }
  if (kind === 'oyster') { K.cyl(0.4, 0.05, '#3a3a3e', 0, 0.025, 0, g); bl(K, 0.2, 0.025, 0.16, '#e8d7a8', -0.12, 0.06, 0, g); bl(K, 0.16, 0.025, 0.14, '#e8d7a8', 0.18, 0.06, 0.04, g); bl(K, 0.06, 0.02, 0.06, '#d9503f', -0.1, 0.08, 0, g); return true; }
  return false;
}
// the awning, posts, lit header sign and bulbs shared by both stall kinds
function canopy(c, w, sign, awn, zFront, ph) {
  const { THREE, K, root } = c, st = tmat(THREE, 'stripe', awn), pl = K.mat('#2e2024');
  [-1, 1].forEach(a => [-1, 1].forEach(b => { const top = b > 0 ? ph + 0.3 : ph; K.cyl(0.024, top - 0.85, '#8a8f92', a * (w / 2 - 0.04), (top + 0.85) / 2, b < 0 ? zFront - 0.88 : zFront - 0.06, root); }));
  mk(THREE, uvBox(THREE, w + 0.4, 0.04, 1.5, 2, 2), st, 0, ph + 0.1, zFront - 0.72, root).rotation.x = 0.17;
  mk(THREE, uvBox(THREE, w + 0.4, 0.22, 0.03, 2, 2), st, 0, ph - 0.1, zFront + 0.03, root);
  mk(THREE, new THREE.BoxGeometry(w * 0.86, 0.44, 0.07), [pl, pl, pl, pl, signMat(THREE, sign, 0.95), pl], 0, ph + 0.5, zFront - 0.04, root).castShadow = false;
  const bm = glow(THREE, '#ffd38a', 1.8), nb = Math.max(2, Math.round(w / 0.9));
  for (let i = 0; i < nb; i++) { const x = -w / 2 + (i + 0.5) * w / nb; K.cyl(0.005, 0.3, '#2e2024', x, ph - 0.1, zFront - 0.45, root).castShadow = false; bl(K, 0.045, 0.06, 0.045, bm, x, ph - 0.3, zFront - 0.45, root).castShadow = false; }
}

addPieces({
  // a night-market snack cart with a striped awning and a lit sign. o: w, sign 'text|bg|fg', goods, awning, body, seed. front = +Z
  mkNightStall(c) { const { THREE, K, o, root } = c, w = o.w || 2.4, r = rng((o.seed || 1) * 71), sign = o.sign || 'STINKY TOFU|#2F4A6B|#f6e7c8';
    const body = o.body || pick(r, ['#5F9C8E', '#c9733a', '#2F4A6B', '#9c3b2a', '#6b8f5a', '#7a4e32']);
    K.rbox(w, 0.8, 0.9, 0.04, body, 0, 0.42, 0, root); K.rbox(w + 0.12, 0.06, 1.0, 0.02, '#e9dcc0', 0, 0.85, 0, root); bx(K, w - 0.1, 0.08, 0.86, '#2e2a28', 0, 0.04, 0, root);
    mk(THREE, new THREE.PlaneGeometry(w * 0.78, 0.36), signMat(THREE, sign, 0.35), 0, 0.5, 0.455, root, false);
    canopy(c, w, sign, o.awning || pick(r, AWN), 0.5, 2.2);
    const hot = goods(c, o.goods || 'tofu', w, r); c.col(0, 0, w + 0.12, 1.0, 0, 1.0); c.pt('front', 0, 0, 1.0);
    if (hot) return { update: puffs(c, 0, 1.0, -0.1) }; },
  // balloon darts / prize booth with a back board. o: w, sign, wall, body, seed
  gameStall(c) { const { THREE, K, o, root } = c, w = o.w || 3.0, r = rng((o.seed || 2) * 53), ph = 2.3, sign = o.sign || 'BALLOON DARTS|#e8703a|#fff4dc', bc = ['#d9503f', '#f2c14e', '#5F9C8E', '#f7a1c4', '#4f86a8', '#ffffff'];
    K.rbox(w, ph, 0.12, 0.02, o.wall || '#2F4A6B', 0, ph / 2, -0.55, root);
    for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) bl(K, 0.11, 0.13, 0.08, pick(r, bc), -w / 2 + 0.55 + i * (w - 1.1) / 5, 1.0 + j * 0.28, -0.45, root);
    [-1, 1].forEach(s => { const x = s * (w / 2 - 0.25); [1.25, 1.75].forEach(y => { bx(K, 0.4, 0.04, 0.28, '#8a5a3a', x, y, -0.38, root); for (let k = 0; k < 2; k++) bl(K, 0.08, 0.09, 0.07, pick(r, bc), x + (k - 0.5) * 0.18, y + 0.11, -0.38, root); }); });
    K.rbox(w, 0.9, 0.42, 0.03, o.body || '#c9452f', 0, 0.45, 0.32, root); K.rbox(w + 0.1, 0.05, 0.5, 0.02, '#e9dcc0', 0, 0.92, 0.32, root);
    mk(THREE, new THREE.PlaneGeometry(w * 0.7, 0.34), signMat(THREE, sign, 0.4), 0, 0.5, 0.535, root, false);
    canopy(c, w, sign, o.awning || pick(r, AWN), 0.5, ph);
    c.col(0, -0.55, w, 0.16, 0, ph); c.col(0, 0.32, w, 0.46, 0, 0.95); c.pt('front', 0, 0, 0.8); },
  // 2-3 storey shophouse, OPEN for business: the rolling shutter is rolled all the way up into its drum, and behind the front there is a
  // lit shop room (o.depth deep, default 0.9) with shelves of goods, a counter, a hanging lamp and a curtained back door. The room is solid
  // (one collider). o: w, h, sign (false = none), vsign, color, seed, depth; o.shop false = a plain house wall instead (good for a seam)
  mkShophouse(c) { const { THREE, K, o, root } = c, w = o.w || 4, h = o.h || 6, r = rng((o.seed || 1) * 97), t = 0.3, oh = 2.4, ow = w - 0.6, pl = K.mat('#2e2024');
    const col = o.color || pick(r, ['#e6d5ba', '#d9c7a8', '#c9b9a0', '#e8dcc6', '#bfc8c4', '#d8c0b0']), D = Math.max(0.5, o.depth == null ? 0.9 : o.depth);
    [-1, 1].forEach(s => K.rbox(0.3, oh, t, 0.02, col, s * (w / 2 - 0.15), oh / 2, 0, root));
    const ds = r() < 0.5 ? -1 : 1, shop = o.shop !== false;
    if (shop) { shopRoom(c, ow, oh, t, D, ds, col, rng((o.seed || 1) * 31));
      mk(THREE, uvBox(THREE, ow + 0.08, 0.28, 0.24, 0.5, 0.5), tmat(THREE, 'shutter'), 0, oh - 0.14, 0.06, root);        // the rolled-up shutter's drum
      bx(K, ow + 0.02, 0.05, 0.05, '#6f7d79', 0, oh - 0.305, 0.13, root);                                                // its bottom bar, tucked up
      [-1, 1].forEach(s => bx(K, 0.05, oh - 0.33, 0.05, '#7f8d89', s * (ow / 2 + 0.005), (oh - 0.33) / 2, 0.12, root)); }  // guide rails
    else { K.rbox(ow, oh, t * 0.9, 0.02, col, 0, oh / 2, 0, root); K.rbox(ow + 0.004, 0.7, t * 0.9 + 0.03, 0.015, '#8d8478', 0, 0.35, 0, root);  // o.shop false: a plain wall
      win(c, 0, 1.65, t, Math.min(0.8, ow - 0.5), 0.6, true); }
    K.rbox(w, h - oh, t, 0.02, col, 0, oh + (h - oh) / 2, 0, root); K.rbox(w + 0.04, 0.16, t + 0.06, 0.02, '#8d8478', 0, h + 0.08, 0, root);
    K.rbox(w, 0.08, 0.7, 0.02, '#8d8478', 0, oh + 0.06, 0.45, root);
    const floors = Math.max(1, Math.floor((h - oh - 0.4) / 1.6)); for (let f = 0; f < floors; f++) [-1, 1].forEach(s => win(c, s * w / 4, oh + 0.95 + f * 1.6, t, 0.8, 0.7, r() < 0.7));
    if (o.sign !== false) mk(THREE, new THREE.BoxGeometry(w * 0.66, 0.42, 0.08), [pl, pl, pl, pl, signMat(THREE, o.sign || 'SNACKS|#2F4A6B|#f6e7c8', 0.7), pl], 0, oh + 0.42, 0.2, root).castShadow = false;
    if (o.vsign) { const vm = vsignMat(THREE, o.vsign, 0.6), sx = (w / 2 - 0.35) * (r() < 0.5 ? -1 : 1);
      [1, -1].forEach(s => { const p = mk(THREE, new THREE.PlaneGeometry(0.4, 1.3), vm, sx + s * 0.03, oh + 1.6, 0.45, root, false); p.rotation.y = s * Math.PI / 2; });
      bx(K, 0.05, 1.36, 0.46, '#2e2024', sx, oh + 1.6, 0.45, root); }
    c.col(0, 0, w, t, 0, h); if (shop) c.col(0, -t / 2 - D / 2, ow, D, 0, oh + 0.1); },
  // all the bulb strings and pennant strings of a level in two instanced meshes.
  // o.spans: [[x0, y0, z0, x1, y1, z1, sag, n, flags?]...] in the piece's own space (place it at 0, 0, turns 0)
  mkBulbNet(c) { const { THREE, K, o, root } = c, spans = o.spans || [], wire = K.mat('#2e2024');
    let nb = 0, nf = 0; spans.forEach(s => { if (s[8]) nf += s[7]; else nb += s[7]; });
    const bulbs = new THREE.InstancedMesh(K.G.sphereLo, new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false }), Math.max(1, nb));
    const halos = new THREE.InstancedMesh(K.G.sphereLo, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending }), Math.max(1, nb));
    const tri = new THREE.BufferGeometry(); tri.setAttribute('position', new THREE.Float32BufferAttribute([-0.12, 0, 0, 0.12, 0, 0, 0, -0.26, 0], 3)); tri.computeVertexNormals();
    const flags = new THREE.InstancedMesh(tri, new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.85 }), Math.max(1, nf));
    const m4 = new THREE.Matrix4(), col = new THREE.Color(), d = new THREE.Object3D(), FC = ['#d9503f', '#f2c14e', '#5F9C8E', '#efe1c6', '#4f86a8', '#f7a1c4'];
    let kb = 0, kf = 0;
    spans.forEach(([x0, y0, z0, x1, y1, z1, sag, n, fl]) => {
      const A = new THREE.Vector3(x0, y0, z0), B = new THREE.Vector3(x1, y1, z1), C = A.clone().add(B).multiplyScalar(0.5); C.y -= 2 * sag;
      const curve = new THREE.QuadraticBezierCurve3(A, C, B), tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.007, 4, false), wire); tube.castShadow = false; root.add(tube);
      const ang = Math.atan2(-(z1 - z0), x1 - x0);
      for (let i = 0; i < n; i++) { const p = curve.getPoint((i + 0.5) / n);
        if (fl) { d.position.copy(p); d.rotation.set(0, ang, 0); d.updateMatrix(); flags.setMatrixAt(kf, d.matrix); flags.setColorAt(kf, col.set(FC[i % FC.length])); kf++; continue; }
        p.y -= 0.06; col.set(BULBS[(i * 3 + kb) % BULBS.length]); m4.makeScale(0.055, 0.07, 0.055).setPosition(p); bulbs.setMatrixAt(kb, m4); bulbs.setColorAt(kb, col);
        m4.makeScale(0.11, 0.11, 0.11).setPosition(p); halos.setMatrixAt(kb, m4); halos.setColorAt(kb, col); kb++; } });
    [bulbs, halos, flags].forEach(m => { m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; root.add(m); });
    if (!nb) { bulbs.visible = halos.visible = false; } if (!nf) flags.visible = false; },
  // memorial archway over the old street's south entrance; front = +Z, the plaque reads from both sides. o: w (between the columns), h, sign
  paifang(c) { const { THREE, K, o, root } = c, w = o.w || 4.2, h = o.h || 4.3, red = '#b8322a', teal = '#2f6e6a', gold = '#e8b45a';
    [-1, 1].forEach(s => { const x = s * w / 2; bx(K, 0.62, 0.5, 0.62, '#9d998f', x, 0.25, 0, root); K.rbox(0.38, h, 0.38, 0.04, red, x, h / 2, 0, root); bx(K, 0.46, 0.12, 0.46, gold, x, h - 0.9, 0, root); c.col(x, 0, 0.62, 0.62, 0, h); });
    K.rbox(w + 0.9, 0.26, 0.32, 0.03, teal, 0, h - 0.62, 0, root); K.rbox(w + 0.5, 0.2, 0.28, 0.03, red, 0, h - 1.35, 0, root);
    [h - 0.48, h - 0.76].forEach(y => bx(K, w + 0.92, 0.04, 0.34, gold, 0, y, 0, root));
    const pm = signMat(THREE, o.sign || 'SHENKENG OLD STREET|#2e2024|#f2c14e', 0.75), pl = K.mat('#2e2024');
    mk(THREE, new THREE.BoxGeometry(2.9, 0.56, 0.1), [pl, pl, pl, pl, pm, pm], 0, h - 0.98, 0, root);
    const rm = tmat(THREE, 'roof', null, 0, { color: '#e0a050' }), rw = w + 1.6;
    mk(THREE, uvBox(THREE, rw, 0.12, 1.3, 0.6, 0.6), rm, 0, h + 0.1, 0, root);
    [-1, 1].forEach(s => { mk(THREE, uvBox(THREE, 0.7, 0.12, 1.3, 0.6, 0.6), rm, s * (rw / 2 + 0.3), h + 0.2, 0, root).rotation.z = s * 0.3;
      K.cone(0.09, 0.8, red, s * (rw / 2 - 0.15), h + 0.6, 0, root).rotation.z = -s * 0.75; });
    K.rbox(rw - 0.4, 0.2, 0.22, 0.04, red, 0, h + 0.28, 0, root); bl(K, 0.14, 0.14, 0.14, gold, 0, h + 0.52, 0, root);
    [-1, 1].forEach(s => hangLantern(c, s * (w / 2 - 0.55), h - 1.47, 0, '#d9503f', 0)); c.pt('center', 0, 0, 0); },
  // a small neighbourhood temple facade with a porch, wings, a tiled roof and swallowtail ridge ends. front = +Z. o: w, sign, light
  temple(c) { const { THREE, K, o, root } = c, W = o.w || 13, mw = 7, ww = (W - mw) / 2, Hm = 4.2, Hw = 3.3, red = '#b8322a', wall = '#e3cdb0', stone = '#9d998f', gold = '#e8b45a', teal = '#2f6e6a';
    bx(K, W, 0.16, 3.2, stone, 0, 0.08, 0.8, root);
    K.rbox(mw, Hm, 0.5, 0.03, wall, 0, Hm / 2, -0.4, root); bx(K, mw + 0.02, 1.0, 0.54, '#8d8478', 0, 0.5, -0.4, root);
    const dt = ctex(THREE, 'templeDoor', 256, 384, drawDoor), dm = new THREE.MeshStandardMaterial({ map: dt, color: dt ? '#ffffff' : red, roughness: 0.75 });
    [[0, 1.7, 2.6], [-2.4, 1.1, 2.1], [2.4, 1.1, 2.1]].forEach(([x, dw, dh]) => { bx(K, dw + 0.24, dh + 0.2, 0.06, '#3e2c20', x, dh / 2 + 0.17, -0.13, root); mk(THREE, new THREE.PlaneGeometry(dw, dh), dm, x, dh / 2 + 0.2, -0.095, root, false); });
    mk(THREE, new THREE.PlaneGeometry(2.8, 0.54), signMat(THREE, o.sign || 'FORTUNE TEMPLE|#2e2024|#f2c14e', 0.6), 0, 3.4, -0.13, root, false);
    [-3.2, -1.3, 1.3, 3.2].forEach(x => { bx(K, 0.5, 0.3, 0.5, stone, x, 0.31, 1.6, root); K.cyl(0.17, 3.7, red, x, 2.0, 1.6, root); c.col(x, 1.6, 0.5, 0.5, 0, 3.9); });
    K.rbox(mw + 0.6, 0.3, 0.3, 0.03, teal, 0, 3.95, 1.6, root); bx(K, mw + 0.62, 0.05, 0.32, gold, 0, 4.12, 1.6, root); K.rbox(mw + 0.4, 0.22, 0.26, 0.03, red, 0, 3.6, 1.6, root);
    const rm = tmat(THREE, 'roof', null, 0, { color: '#e0a050' });
    mk(THREE, uvBox(THREE, mw + 1.8, 0.16, 3.0, 0.6, 0.6), rm, 0, Hm + 0.72, 0.6, root).rotation.x = 0.42;
    mk(THREE, uvBox(THREE, mw + 1.8, 0.16, 1.6, 0.6, 0.6), rm, 0, Hm + 0.95, -0.95, root).rotation.x = -0.5;
    const ry = Hm + 1.42; K.rbox(mw + 1.0, 0.3, 0.3, 0.04, red, 0, ry, -0.3, root);
    for (let i = 0; i < 9; i++) bl(K, 0.07, 0.07, 0.07, ['#5F9C8E', '#f2c14e', '#4f86a8', '#e8703a'][i % 4], -3.2 + i * 0.8, ry + 0.2, -0.3, root);
    bl(K, 0.2, 0.2, 0.2, gold, 0, ry + 0.42, -0.3, root); [-1, 1].forEach(s => K.cone(0.08, 0.5, '#e8703a', s * 0.32, ry + 0.4, -0.3, root).rotation.z = -s * 0.5);
    [-1, 1].forEach(s => [-0.25, 0.25].forEach(ty => { const tl = K.cone(0.09, 1.0, red, s * (mw / 2 + 0.55), ry + 0.42, -0.3, root); tl.rotation.set(0, ty, -s * 0.85); }));
    [-1, 1].forEach(s => { const x = s * (mw / 2 + ww / 2); K.rbox(ww, Hw, 0.44, 0.03, wall, x, Hw / 2, -0.45, root); bx(K, ww + 0.02, 0.9, 0.48, '#8d8478', x, 0.45, -0.45, root);
      K.torus(0.5, 0.06, '#3e2c20', x, 1.9, -0.2, root); mk(THREE, new THREE.CircleGeometry(0.48, 24), tmat(THREE, 'lattice', 'on', 0.6), x, 1.9, -0.215, root, false);
      mk(THREE, uvBox(THREE, ww + 0.6, 0.12, 1.8, 0.6, 0.6), rm, x, Hw + 0.48, 0.2, root).rotation.x = 0.42;
      K.rbox(ww + 0.3, 0.2, 0.22, 0.03, red, x, Hw + 0.86, -0.25, root); K.cone(0.07, 0.6, red, x + s * (ww / 2 + 0.05), Hw + 1.08, -0.25, root).rotation.z = -s * 0.8; });
    [-1.3, 1.3].forEach(x => hangLantern(c, x, 3.45, 1.6, '#d9503f', 0).scale.setScalar(1.5));
    c.col(0, -0.45, W, 0.6, 0, 5.5); c.pt('front', 0, 0, 3.0); },
  incenseBurner(c) { const { K, root } = c, br = K.brass('#8a7448');
    bx(K, 1.2, 0.14, 1.2, '#9d998f', 0, 0.07, 0, root); [0, 2.09, 4.19].forEach(a => K.cyl(0.05, 0.4, br, Math.cos(a) * 0.32, 0.34, Math.sin(a) * 0.32, root));
    K.mesh(K.lathe([[0.001, 0], [0.42, 0.02], [0.5, 0.3], [0.46, 0.5], [0.52, 0.56], [0.001, 0.56]], 20), br, 1, 1, 1, 0, 0.5, 0, root);
    [-1, 1].forEach(s => { K.torus(0.1, 0.025, br, s * 0.52, 0.95, 0, root).rotation.y = Math.PI / 2; });
    [0, 1, 2, 3].forEach(i => { const a = i * Math.PI / 2 + 0.78; K.cyl(0.025, 0.5, br, Math.cos(a) * 0.36, 1.3, Math.sin(a) * 0.36, root); });
    K.cone(0.56, 0.4, br, 0, 1.75, 0, root); bl(K, 0.08, 0.1, 0.08, br, 0, 2.0, 0, root);
    for (let i = 0; i < 7; i++) { const a = i * 0.9, d = 0.06 + (i % 3) * 0.08; K.cyl(0.006, 0.4, '#c9733a', Math.cos(a) * d, 1.22, Math.sin(a) * d, root).castShadow = false; bl(K, 0.012, 0.012, 0.012, glow(c.THREE, '#ff6a3c', 2), Math.cos(a) * d, 1.42, Math.sin(a) * d, root); }
    c.col(0, 0, 1.2, 1.2, 0, 1.3); return { update: puffs(c, 0, 1.45, 0, 4, 1.4) }; },
  mkBanyan(c) { const { THREE, K, o, root } = c, r = rng(o.seed || 11), lv = ['#2f5a3c', '#3a6a44', '#2a4f36', '#447a4c'];
    K.cyl(1.25, 0.45, '#9d998f', 0, 0.225, 0, root); K.cyl(1.15, 0.02, '#4a3a2a', 0, 0.455, 0, root);
    for (let i = 0; i < 4; i++) K.cyl(0.24 - i * 0.03, 3.4, '#6b5a4a', Math.cos(i * 1.7) * 0.18, 2.0, Math.sin(i * 1.7) * 0.18, root).rotation.z = (r() - 0.5) * 0.2;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; K.cyl(0.03, 2.0, '#7a6a58', Math.cos(a) * 1.5, 2.6, Math.sin(a) * 1.5, root).castShadow = false; }
    for (let i = 0; i < 11; i++) { const a = i * 2.4, d = i ? 1.2 + r() * 1.6 : 0; bl(K, 1.3 + r() * 0.6, 0.8 + r() * 0.4, 1.3 + r() * 0.6, pick(r, lv), Math.cos(a) * d, 4.1 + r() * 0.9, Math.sin(a) * d, root); }
    K.torus(0.25, 0.04, '#c8302a', 0, 1.3, 0, root).rotation.x = Math.PI / 2;
    const fm = glow(THREE, '#ffe9a8', 2.2); for (let i = 0; i < 16; i++) { const a = i * 2.2, d = 0.8 + r() * 2.0; bl(K, 0.04, 0.04, 0.04, fm, Math.cos(a) * d, 3.3 + r() * 0.5, Math.sin(a) * d, root).castShadow = false; }
    c.col(0, 0, 2.5, 2.5, 0, 0.45); c.col(0, 0, 0.7, 0.7, 0, 3.4); },
  mkParasolTable(c) { const { THREE, K, o, root } = c, r = rng((o.seed || 4) * 37), top = o.color || pick(r, ['#D9503F', '#4F86A8', '#E8A64C', '#5F9C8E']);
    K.cyl(0.45, 0.04, top, 0, 0.72, 0, root); K.cyl(0.035, 0.7, '#8a8f92', 0, 0.36, 0, root); K.cyl(0.24, 0.03, '#8a8f92', 0, 0.015, 0, root);
    [-0.15, 0.17].forEach((x, i) => { K.cyl(0.08, 0.05, '#e9eef0', x, 0.765, i * 0.12 - 0.05, root); bl(K, 0.06, 0.025, 0.06, ['#c9873a', '#f4f0e4'][i], x, 0.79, i * 0.12 - 0.05, root); });
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + r(), x = Math.cos(a) * 0.78, z = Math.sin(a) * 0.78; K.cyl(0.16, 0.04, pick(r, ['#D9503F', '#4F86A8', '#E8A64C']), x, 0.44, z, root);
      [0, 1, 2, 3].forEach(k => K.cyl(0.015, 0.42, '#8a8f92', x + Math.cos(k * 1.57 + 0.78) * 0.11, 0.21, z + Math.sin(k * 1.57 + 0.78) * 0.11, root).castShadow = false); }
    K.cyl(0.02, 1.6, '#e9e1d2', 0, 1.55, 0, root);
    mk(THREE, new THREE.ConeGeometry(1.15, 0.45, 8, 1, true), tmat(THREE, 'stripe', o.awning || pick(r, AWN), 0, { side: THREE.DoubleSide }), 0, 2.4, 0, root);
    bl(K, 0.05, 0.05, 0.05, '#e9e1d2', 0, 2.64, 0, root); c.col(0, 0, 0.92, 0.92, 0, 0.76); },
  // barrier at the end of the playable street (striped boards, cones, a sign). Runs along x, front = +Z. o: len, sign
  roadBlock(c) { const { THREE, K, o, root } = c, L = o.len || 9, wm = tmat(THREE, 'warn'), n = Math.max(2, Math.round(L / 2.2)), pl = K.mat('#2e2024');
    for (let i = 0; i < n; i++) { const x = -L / 2 + (i + 0.5) * L / n, bw = L / n - 0.12;
      [[0.85, 0.3], [0.45, 0.22]].forEach(([y, hh]) => mk(THREE, uvBox(THREE, bw, hh, 0.06, 0.6, 0.6), wm, x, y, 0, root));
      [-1, 1].forEach(s => bx(K, 0.06, 1.05, 0.06, '#e9e1d2', x + s * (bw / 2 - 0.1), 0.52, 0, root));
      K.cone(0.16, 0.5, '#e8703a', x, 0.25, 0.45, root); bx(K, 0.36, 0.03, 0.36, '#e8703a', x, 0.015, 0.45, root); K.cyl(0.105, 0.07, '#f6f2ea', x, 0.3, 0.45, root); }
    const sm = signMat(THREE, o.sign || 'ROAD CLOSED|#c9452f|#fff4dc', 0.5); bx(K, 0.06, 1.6, 0.06, '#8a8f92', 0, 0.8, -0.1, root);
    mk(THREE, new THREE.BoxGeometry(1.9, 0.46, 0.05), [pl, pl, pl, pl, sm, sm], 0, 1.45, -0.1, root);
    c.col(0, 0.22, L, 0.9, 0, 1.2); },
  // hills all around (the town sits in a valley), little house lights on them, a moon. No colliders. Place at 0, 0.
  mkHillBackdrop(c) { const { THREE, K, o, root } = c, q = rng(o.seed || 5), mats = {}, mb = col => mats[col] || (mats[col] = new THREE.MeshBasicMaterial({ color: col, fog: false }));
    const ring = (R, n, col, hmin, hmax) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + q() * 0.2, sy = hmin + q() * (hmax - hmin), m = new THREE.Mesh(K.G.sphereLo, mb(col));
      m.scale.set(16 + q() * 12, sy, 10); m.position.set(Math.cos(a) * R, -sy * 0.25, Math.sin(a) * R * 0.85); m.lookAt(0, m.position.y, 0); m.castShadow = m.receiveShadow = false; root.add(m); } };
    ring(82, 16, '#28394a', 24, 36); ring(62, 18, '#1b2a36', 13, 22);
    const nL = 110, lm = new THREE.InstancedMesh(K.G.sphereLo, new THREE.MeshBasicMaterial({ color: '#ffcf7a', fog: false, toneMapped: false }), nL), m4 = new THREE.Matrix4();
    for (let i = 0; i < nL; i++) { const a = q() * Math.PI * 2, R = 53 + q() * 5; m4.makeScale(0.2, 0.2, 0.2).setPosition(Math.cos(a) * R, 0.8 + q() * 8, Math.sin(a) * R * 0.85); lm.setMatrixAt(i, m4); }
    lm.frustumCulled = false; root.add(lm);
    const moon = new THREE.Mesh(K.G.circle, mb('#f3ecd2')); moon.scale.setScalar(2.8); moon.position.set(-28, 30, -56); moon.lookAt(0, 0, 0); root.add(moon);
    const halo = new THREE.Mesh(K.G.circle, new THREE.MeshBasicMaterial({ color: '#f3ecd2', fog: false, transparent: true, opacity: 0.1, depthWrite: false }));
    halo.scale.setScalar(6.5); halo.position.set(-28.3, 30.3, -56.6); halo.lookAt(0, 0, 0); root.add(halo); }
});

// merge every static mesh under group by material (one draw call per material); groups marked userData.keep are left alone
function mergeStatic(THREE, group) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert(), buckets = new Map();
  group.traverse(m => {
    if (!m.isMesh || m.isInstancedMesh || Array.isArray(m.material) || m.material.transparent) return;
    for (let p = m; p && p !== group; p = p.parent) if (p.userData.keep) return;
    const key = m.material.uuid + (m.castShadow ? '1' : '0'); let b = buckets.get(key); if (!b) buckets.set(key, b = { mat: m.material, cast: m.castShadow, list: [] }); b.list.push(m);
  });
  const v = new THREE.Vector3(), nm = new THREE.Matrix3(), mw = new THREE.Matrix4(); let n0 = 0, n1 = 0;
  for (const b of buckets.values()) {
    n0 += b.list.length; if (b.list.length < 2) { n1++; continue; }
    let nv = 0, ni = 0; b.list.forEach(m => { const g = m.geometry; nv += g.attributes.position.count; ni += g.index ? g.index.count : g.attributes.position.count; });
    const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), ind = new Uint32Array(ni); let ov = 0, oi = 0;
    for (const m of b.list) {
      const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, n = P.count; mw.multiplyMatrices(inv, m.matrixWorld); nm.getNormalMatrix(mw);
      for (let i = 0; i < n; i++) { const j = (ov + i) * 3; v.fromBufferAttribute(P, i).applyMatrix4(mw); pos[j] = v.x; pos[j + 1] = v.y; pos[j + 2] = v.z;
        if (N) { v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize(); nor[j] = v.x; nor[j + 1] = v.y; nor[j + 2] = v.z; }
        if (U) { uv[(ov + i) * 2] = U.getX(i); uv[(ov + i) * 2 + 1] = U.getY(i); } }
      if (g.index) { const I = g.index; for (let i = 0; i < I.count; i++) ind[oi + i] = I.getX(i) + ov; oi += I.count; } else { for (let i = 0; i < n; i++) ind[oi + i] = ov + i; oi += n; }
      ov += n; m.parent.remove(m);
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(new THREE.BufferAttribute(ind, 1)); geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, b.mat); mesh.castShadow = b.cast; mesh.receiveShadow = true; group.add(mesh); n1++;
  }
  return [n0, n1];
}

export function buildShenkeng(THREE) {
  const K = kit(THREE), root = K.group(), colliders = [], dyn = {}, lights = [], ups = [], parts = {}, zones = { windW: [], windE: [], under: [], water: [] };
  const put = (kind, o, x, z, turns, y, name, noCol) => {
    const p = piece(THREE, kind, o); if (y) p.root.position.y = y; const w = place(p, x, z, turns || 0, root);
    if (!noCol) colliders.push(...w.colliders); lights.push(...p.lights); if (p.update) ups.push(p.update);
    for (const k in w.dyn) dyn[(name || kind) + '.' + k] = w.dyn[k]; p.world = w; if (name) parts[name] = p; return p;
  };
  const box = (x0, x1, z0, z1, y1) => ({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: 0, y1: y1 || 3 });

  // ======== the old street (unchanged except: two west houses and the middle south house are gone, the floor shows the canal) ========
  put('floor', { style: 'stone', w: 20, d: 9.55 }, 0, -2.225); put('floor', { style: 'stone', w: 20, d: 3.55 }, 0, 5.225);
  [[-6.5, 1.4], [0.5, 1.4], [6.75, 6.5]].forEach(([x, w]) => put('floor', { style: 'stone', w, d: 0.9 }, x, 3.0));
  put('floor', { style: 'planks', w: 6, d: 2.6, y: 0.004 }, 0.5, -1.2);
  [-8, -4, 0, 4, 8].forEach((x, i) => put('woodHouse', { w: 4, h: 3.6 + (i % 2) * 0.4, seed: 81 + i, door: i !== 0 && i !== 4 }, x, -7.15, 0));
  [-8, -4, 0, 4, 8].forEach((x, i) => { if (x !== 0) put('woodHouse', { w: 4, h: 3.5 + (i % 3) * 0.3, seed: 91 + i, door: i !== 4 }, x, 7.15, 2); });
  [-5.25, -1.75].forEach((z, i) => put('woodHouse', { w: 3.5, h: 3.7, seed: 101 + i, door: i !== 1 }, -10.15, z, 1));
  [-5.25, -1.75, 1.75, 5.25].forEach((z, i) => put('woodHouse', { w: 3.5, h: 3.5, seed: 111 + i, door: i !== 1 && i !== 3 }, 10.15, z, 3));
  put('bowlWindow', {}, -9.98, -1.6, 1, 0, 'bowlWindow');

  // ---- north: can corner | crates | valve room ----
  put('canRack', { w: 0.8, h: 0.5 }, -5.6, -6.2, 0, 0, 'canStand');
  put('exhaustHood', {}, -5.6, -6.0);
  put('plasterWall', { w: 2.8, h: 2.4, color: '#bdb6ab', base: '#6f6a62' }, -2.5, -5.6, 1);
  put('pipeMouth', {}, -3.4, -6.98, 0, 0, 'p2a');
  put('sacks', { n: 2 }, -8.6, -6.4); put('lanternPost', { light: 3, color: '#e8a64c' }, -8.9, -4.2, 1);
  put('crates', { n: 3, color: '#6f6a62' }, 0.8, -6.4); put('crates', { n: 2 }, 2.2, -6.5);
  put('windFlags', {}, -0.8, -3.8, 0, 0, 'flagsW');
  put('plasterWall', { w: 2.6, color: '#bdb6ab', base: '#6f6a62' }, 4, -5.7, 1); put('plasterWall', { w: 0.4, color: '#bdb6ab', base: '#6f6a62' }, 4, -3.2, 1);
  put('plasterWall', { w: 6, color: '#bdb6ab', base: '#6f6a62' }, 7, -3);
  put('windValve', {}, 8.4, -6.98, 0, 0, 'valve');
  put('pipeMouth', {}, 5.0, -6.98, 0, 0, 'p2b');
  const SA = 8.4, SB = 6.6, BZ = -6.1, bar = put('barrel', { s: 1.05 }, SA, BZ, 0, 0, 'barrelPiece', true);
  parts.barrel = { setSlot(k) { bar.root.position.x = SA + (SB - SA) * Math.min(1, Math.max(0, k)); },
    aabb(k) { const x = SA + (SB - SA) * k; return { minX: x - 0.56, maxX: x + 0.56, minZ: BZ - 0.56, maxZ: BZ + 0.56, y0: 0, y1: 1.05 }; } };
  dyn.barrel = parts.barrel.aabb(0);

  // ---- middle: tofu stall | arcade fork | drain outlet ----
  put('tofuStall', { light: 3, sign: 'TOFU|#efe6d6|#3a2e24' }, -7.2, -1.6, 0, 0, 'tofu');
  put('decoy', { label: 'TOFU' }, -8.6, 1.4, 0, 0, 'decoyW');
  put('woodArcade', { len: 6, depth: 2.6, sign: 'ARCADE|#3a2e24|#efe6d6', light: 3 }, 0.5, -1.2, 0, 0, 'arcade');
  zones.under.push({ minX: -2.5, maxX: 3.5, minZ: -2.5, maxZ: 0.1, y0: 0, y1: 2.6 });
  put('pipeMouth', { r: 0.42 }, 9.98, -1.6, 3, 0, 'drain');
  put('decoy', { label: 'TOFU' }, 8.6, 0.8, 3, 0, 'decoyE');
  put('windFlags', {}, 6.2, -1.0, 0, 0, 'flagsE');
  put('sieveStand', { tiers: 2 }, -4.6, 0.6); put('waterJar', {}, 3.0, -6.4);
  zones.windW.push(box(-10, -2.5, -3, 2.5)); zones.windE.push(box(3.5, 10, -3, 2.2));

  // ---- south: box and canal | snack tables | side yard ----
  [[-8.6, 2.8], [-3.0, 5.6], [2.35, 2.3]].forEach(([x, L]) => { put('canal', { len: L, w: 0.9 }, x, 3.0); zones.water.push(box(x - L / 2, x + L / 2, 2.55, 3.45, 0.5)); });
  put('bridge', { w: 1.4, len: 1.5 }, -6.5, 3.0, 0); put('bridge', { w: 1.4, len: 1.5 }, 0.5, 3.0, 0);
  put('pipeMouth', {}, -4.6, 6.98, 2, 0, 'p1a');
  put('roundTable', {}, -1.2, 5.0); put('roundTable', { color: '#E8A64C' }, 1.6, 4.6);
  [[-1.9, 5.2, '#D9503F'], [-0.6, 5.5, '#4F86A8'], [1.0, 4.2, '#D9503F'], [2.3, 4.9, '#E8A64C']].forEach(([x, z, cl]) => put('stool', { color: cl }, x, z));
  put('lanternPost', { light: 3 }, -9.6, 4.0, 1);
  put('plasterWall', { w: 5.5, color: '#bdb6ab', base: '#6f6a62' }, 7.25, 2.2); put('plasterWall', { w: 4.8, color: '#bdb6ab', base: '#6f6a62' }, 4.5, 4.6, 1);
  put('pipeMouth', {}, 5.6, 6.98, 2, 0, 'p1b');
  put('fan', {}, 8.6, 5.4, 3, 0, 'fan'); put('crates', { n: 2, color: '#6f9e6a' }, 9.3, 3.0); put('lanternPost', { light: 3 }, 9.6, 6.4, 3);

  // ======== the night market around it (all in one group that gets merged) ========
  const mkt = K.group(0, 0, 0, root);
  const putM = (kind, o, x, z, turns, noCol) => { const p = piece(THREE, kind, o); const w = place(p, x, z, turns || 0, mkt);
    if (!noCol) colliders.push(...w.colliders); if (p.update) ups.push(p.update); return w; };
  const block = (x0, x1, z0, z1) => colliders.push({ minX: x0, maxX: x1, minZ: z0, maxZ: z1, y0: 0, y1: 3 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), K.mat('#2a2e31')); ground.rotation.x = -Math.PI / 2; ground.position.y = -0.2; ground.receiveShadow = true; mkt.add(ground);
  // floors (the canal strip at z 2.55..3.45 is left open where the water runs)
  putM('floorTint', { style: 'pave', w: 14.2, d: 22.75, tint: '#c9c4c2' }, -17.1, -8.825); putM('floorTint', { style: 'pave', w: 14.2, d: 3.55, tint: '#c9c4c2' }, -17.1, 5.225);
  putM('floorTint', { style: 'pave', w: 3.6, d: 0.9, tint: '#c9c4c2' }, -22.4, 3.0); putM('floorTint', { style: 'pave', w: 2.4, d: 0.9, tint: '#c9c4c2' }, -13.8, 3.0);
  putM('floorTint', { style: 'stone', w: 13.2, d: 12, tint: '#efe4d2', y: 0.012 }, -17.2, -14.0);
  putM('floorTint', { style: 'pave', w: 48.4, d: 13.2, tint: '#c9c4c2' }, 0, 13.6); putM('floorTint', { style: 'pave', w: 17.8, d: 13.2, tint: '#c9c4c2' }, 33.1, 13.6, 0, true);
  // the canal goes on west under the lane, with a bridge
  [[-17.8, 5.6], [-11.3, 2.6]].forEach(([x, L]) => { putM('canal', { len: L, w: 0.9 }, x, 3.0); zones.water.push(box(x - L / 2, x + L / 2, 2.55, 3.45, 0.5)); });
  putM('bridge', { w: 2.4, len: 1.5 }, -13.8, 3.0); bx(K, 0.14, 0.18, 1.22, '#8d8478', -20.66, 0.03, 3.0, mkt);
  // the old street's new edges: an archway to the south, market-facing fronts on its back walls
  putM('paifang', { w: 4.2, h: 4.3 }, 0, 7.15);
  [-8, -4, 4, 8].forEach((x, i) => putM('house', { w: 4, h: 3.6 + (i % 2) * 0.4, seed: 151 + i, style: i % 2 ? 'plaster' : 'brick', color: '#d9cdb6', lit: 0.8 }, x, 7.45));
  [-5.25, -1.75].forEach((z, i) => putM('house', { w: 3.5, h: 3.8, seed: 161 + i, style: 'brick', lit: 0.8 }, -10.45, z, 3));
  [-9.4, -13.4, -17.4].forEach((z, i) => putM('mkShophouse', { w: 4, h: 5.2 + (i % 2) * 0.8, seed: 171 + i, sign: ['JOSS PAPER|#9c3b2a|#f6e7c8', 'INCENSE|#2e2024|#f2c14e', 'VEGGIE FOOD|#5F9C8E|#f6e7c8'][i], vsign: i === 1 ? 'INCENSE|#efe1c6|#9c3b2a' : null }, -10.45, z, 3));
  // outer facades: west edge, south edge, the shophouses that close the east strip
  const SH = [['HOTEL|#2F4A6B|#f6e7c8', 'HOTEL|#efe1c6|#2F4A6B'], ['TEA SHOP|#5F9C8E|#f6e7c8', 'TEA|#efe1c6|#5F9C8E'], ['NOODLES|#9c3b2a|#f6e7c8', 'NOODLES|#efe1c6|#9c3b2a'],
    ['HARDWARE|#2e2024|#f2c14e', null], ['PHARMACY|#4f86a8|#ffffff', 'PHARMACY|#ffffff|#4f86a8'], ['ICE & FRUIT|#f2c14e|#5a3422', 'ICE|#efe1c6|#c9452f'], ['FABRICS|#7a4e32|#f6e7c8', null],
    ['TOFU HOUSE|#efe1c6|#2F4A6B', 'TOFU|#efe1c6|#2F4A6B'], ['BOOKS|#2F4A6B|#f2c14e', null], ['GROCERY|#c9452f|#fff4dc', 'SHOP|#efe1c6|#c9452f']];
  let si = 0; const shop = (x, z, turns, h, noCol) => { const s = SH[si % SH.length]; putM('mkShophouse', { w: 4, h, seed: 201 + si, sign: s[0], vsign: s[1] }, x, z, turns, noCol); si++; };
  [-17, -13, -9, -5, -1, 3, 7, 11, 15, 19].forEach((z, i) => shop(-24.0, z, 1, 5.4 + (i % 3) * 0.7));
  [-22, -18, -14, -10, -6, -2, 2, 6, 10, 14, 18, 22].forEach((x, i) => shop(x, 20.0, 2, 5.6 + ((i + 1) % 3) * 0.7));
  [12.25, 16.75, 21.25].forEach((x, i) => { const s = SH[(si++) % SH.length]; putM('mkShophouse', { w: 4.5, h: 5.8 + (i % 2) * 0.8, seed: 231 + i, sign: s[0], vsign: s[1] }, x, 7.15, 0); });
  // the temple square
  putM('temple', { w: 13.2 }, -17.2, -19.6); putM('incenseBurner', {}, -17.2, -14.6); putM('mkBanyan', {}, -13.4, -11.0);
  putM('lanternString', { len: 7.2, n: 6 }, -20.4, -12.0, 1); putM('lanternString', { len: 7.6, n: 6 }, -17.2, -16.2);
  // stalls: [x, z, turns, sign, goods]
  const ST = [
    [-21.0, 19.35, 2, 'STINKY TOFU|#2F4A6B|#f6e7c8', 'tofu'], [-17.6, 19.35, 2, 'GRILLED CORN|#c9452f|#fff1d0', 'corn'], [-10.4, 19.35, 2, 'BUBBLE TEA|#efe1c6|#7a4e32', 'tea'],
    [-7.0, 19.35, 2, 'SAUSAGE WRAP|#2e2024|#f2c14e', 'sausage'], [-3.6, 19.35, 2, 'CANDIED FRUIT|#d9503f|#fff4dc', 'candy'], [3.6, 19.35, 2, 'SWEET POTATO BALLS|#f2c14e|#5a3422', 'balls'],
    [7.0, 19.35, 2, 'SHAVED ICE|#4f86a8|#ffffff', 'ice'], [14.2, 19.35, 2, 'FRIED CHICKEN|#c9452f|#fff1d0', 'fry'], [17.6, 19.35, 2, 'OYSTER OMELET|#efe1c6|#2F4A6B', 'oyster'], [21.0, 19.35, 2, 'GRILLED SQUID|#2F4A6B|#f2c14e', 'squid'],
    [-8.0, 8.1, 0, 'SPICY TOFU|#9c3b2a|#f6e7c8', 'tofu'], [-4.8, 8.1, 0, 'TOFU PUDDING|#f6e7c8|#6b4630', 'ice'], [4.8, 8.1, 0, 'POPCORN CHICKEN|#f2c14e|#9c3b2a', 'fry'], [8.0, 8.1, 0, 'TOFU ICE CREAM|#efe1c6|#5F9C8E', 'ice'],
    [12.0, 7.8, 0, 'SAUSAGES|#9c3b2a|#f6e7c8', 'sausage'], [15.6, 7.8, 0, 'HERBAL TEA|#5F9C8E|#f6e7c8', 'tea'], [19.2, 7.8, 0, 'GRILLED TOFU|#2e2024|#f2c14e', 'tofu'],
    [-23.35, -6.0, 1, 'BRAISED SNACKS|#7a4e32|#f6e7c8', 'tofu'], [-23.35, -2.6, 1, 'SUGARCANE JUICE|#6b8f5a|#f6e7c8', 'tea'], [-23.35, 9.8, 1, 'RED BEAN CAKES|#c9733a|#fff4dc', 'balls'],
    [-23.35, 13.2, 1, 'GRILLED CORN|#2F4A6B|#f2c14e', 'corn'], [-23.35, 16.6, 1, 'ALMOND TEA|#efe1c6|#7a4e32', 'tea'],
    [-17.5, -5.4, 3, 'STINKY TOFU|#c9452f|#fff1d0', 'tofu'], [-17.5, -2.6, 3, 'CANDIED FRUIT|#2e2024|#f2c14e', 'candy'], [-16.5, -5.4, 1, 'EGG CAKES|#f2c14e|#5a3422', 'balls'], [-16.5, -2.6, 1, 'SOY MILK|#efe1c6|#2F4A6B', 'tea'],
    [-11.1, -5.5, 3, 'GRILLED SQUID|#9c3b2a|#f6e7c8', 'squid'], [-11.1, -2.0, 3, 'SQUID BALLS|#4f86a8|#ffffff', 'sausage'],
    [-23.35, -10.6, 1, 'LUCKY CANDY|#d9503f|#fff4dc', 'candy'], [-23.35, -14.0, 1, 'GRASS JELLY|#2e2024|#9fe3d0', 'ice']
  ];
  ST.forEach(([x, z, t, sign, gd], i) => putM('mkNightStall', { w: 2.4, sign, goods: gd, seed: 300 + i }, x, z, t));
  putM('gameStall', { w: 3.0, seed: 5 }, -14.0, 19.35, 2); putM('gameStall', { w: 3.0, seed: 9, sign: 'RING TOSS|#5F9C8E|#fff4dc', wall: '#7a4e32', body: '#2F4A6B' }, 10.6, 19.35, 2);
  [[-4.4, 12.4], [-1.6, 14.8], [1.8, 12.2], [4.6, 14.6], [13.4, 13.2], [16.8, 14.6], [-18.2, 12.2], [-15.0, 14.6], [-13.8, 0.4], [-18.4, -10.2], [-15.8, -12.0]]
    .forEach(([x, z], i) => putM('mkParasolTable', { seed: 40 + i }, x, z));
  [[21.4, 15.6], [21.4, 16.5], [21.4, 17.4]].forEach(([x, z], i) => putM('scooter', { color: ['#7FB3A8', '#e8a64c', '#d9503f'][i] }, x, z));
  [[11.0, 8.6], [-11.4, 6.4], [-23.2, 7.6], [-11.2, -7.9]].forEach(([x, z], i) => putM('plant', { s: 1.1, seed: 60 + i }, x, z));
  putM('crates', { n: 2, color: '#6f9e6a' }, -22.4, 18.3); putM('crates', { n: 3 }, 22.6, 8.4);
  putM('roadBlock', { len: 12.4 }, 23.2, 13.6, 3);
  // past the barrier the market seems to go on (decor only, no colliders)
  [27.4, 31.0, 34.6, 38.2].forEach((x, i) => { putM('mkNightStall', { sign: ['TOFU PUDDING|#efe1c6|#6b4630', 'GRILLED CORN|#c9452f|#fff1d0', 'STINKY TOFU|#2F4A6B|#f6e7c8', 'BUBBLE TEA|#efe1c6|#7a4e32'][i], goods: ['ice', 'corn', 'tofu', 'tea'][i], seed: 400 + i }, x, 19.35, 2, true);
    putM('mkNightStall', { sign: ['FRIED CHICKEN|#c9452f|#fff1d0', 'SWEET POTATO BALLS|#f2c14e|#5a3422', 'SAUSAGES|#9c3b2a|#f6e7c8', 'SHAVED ICE|#4f86a8|#ffffff'][i], goods: ['fry', 'balls', 'sausage', 'ice'][i], seed: 410 + i }, x + 1.2, 7.8, 0, true); });
  [26, 30, 34, 38, 42].forEach(x => shop(x, 20.0, 2, 6.0, true)); [26.25, 30.75, 35.25, 39.75].forEach(x => shop(x, 7.15, 0, 5.8, true));
  putM('mkHillBackdrop', {}, 0, 0, 0, true);
  // bulb strings (zigzag over the street and the lane, an X over the temple square) and pennants
  const spans = [];
  for (let i = 0; i < 16; i++) { const x0 = -23 + i * 4, a = i % 2 ? 19.75 : 7.65, b = i % 2 ? 7.65 : 19.75; spans.push([x0, 3.7, a, Math.min(x0 + 4, 41), 3.7, b, 0.55, 22]); }
  [-7.4, -4.0, -0.6, 5.2].forEach((z, i) => spans.push([-23.7, 3.7, z, -10.75, 3.7, z + (i % 2 ? -1.2 : 1.2), 0.42, 22]));
  spans.push([-21.6, 4.25, -17.9, -10.75, 3.7, -9.6, 0.5, 22], [-12.8, 4.25, -17.9, -23.7, 3.7, -9.6, 0.5, 22], [-23.7, 3.7, -8.2, -10.75, 3.7, -8.2, 0.4, 20]);
  spans.push([-23.7, 4.3, -2.2, -10.75, 4.3, -2.2, 0.5, 40, true], [-23.7, 4.3, 3.6, -10.75, 4.3, 3.6, 0.5, 40, true], [0, 4.7, 7.25, 0, 4.4, 19.75, 0.6, 38, true],
    [-12, 4.4, 7.65, -12, 4.4, 19.75, 0.6, 38, true], [12, 4.4, 7.65, 12, 4.4, 19.75, 0.6, 38, true]);
  putM('mkBulbNet', { spans }, 0, 0, 0, true);
  // a few big warm lights (the bulbs and signs glow by themselves)
  [[-17.0, 3.4, -4.0, 15], [-16.0, 3.6, -13.0, 14], [-15.0, 3.4, 13.0, 15], [0.0, 3.4, 13.4, 15], [14.5, 3.4, 13.4, 15]].forEach(([x, y, z, d]) => {
    const l = new THREE.PointLight('#ffc27a', 14, d, 1.6); l.position.set(x, y, z); l.castShadow = false; mkt.add(l); lights.push(l); });
  // invisible blockers: the closed north and east strips and the world edge
  block(-10.4, 24.6, -20.6, -7.3); block(10.3, 24.6, -7.3, 7.0);
  block(-24.6, -24.05, -20.6, 20.6); block(24.05, 24.6, -20.6, 20.6); block(-24.6, 24.6, -20.6, -20.05); block(-24.6, 24.6, 20.05, 20.6);
  const merged = mergeStatic(THREE, mkt);

  const W = n => parts[n].world.points;
  const points = {
    spawn: [-6.8, 0, 5.0], box: [-8.0, 0, 5.5], mainCan: W('canStand').can, valveLever: W('valve').lever, fanSwitch: W('fan').switch,
    barrelPush: [SA + 0.95, 0, BZ], barrelSlotA: [SA, 0, BZ], barrelSlotB: [SB, 0, BZ], decoyW: W('decoyW').scent, decoyE: W('decoyE').scent, windNode: [0.5, 0, 0.8],
    bowl: W('bowlWindow').bowl, bibiStart: [-8.2, 0, -4.8], paopaoStart: [8.0, 0, -2.2], S0: [-6.8, 0, 5.0], S1: [7.0, 0, -4.2], S2: [7.4, 0, 4.0]
  };
  const pipes = [{ id: 'P1', a: W('p1a').flow, b: W('p1b').flow }, { id: 'P2', a: W('p2a').flow, b: W('p2b').flow }];
  const scent = { windNode: points.windNode, decoyW: points.decoyW, decoyE: points.decoyE };
  const anchors = [
    { id: 'S1a', pair: 'S1b', position: [0.6, 0, -0.3], forward: [0, 0, 1], landing: [0.6, 0.45] },
    { id: 'S1b', pair: 'S1a', position: [5.4, 0, -4.6], forward: [1, 0, 0], landing: [5.85, -4.6] },
    { id: 'S2a', pair: 'S2b', position: [8.0, 0, 3.0], forward: [0, 0, 1], landing: [8.0, 3.45] },
    { id: 'S2b', pair: 'S2a', position: [8.6, 0, -4.2], forward: [0, 0, -1], landing: [8.6, -4.65] },
    { id: 'S3a', pair: 'S3b', position: [-4.2, 0, -3.6], forward: [0, 0, 1], landing: [-4.2, -3.15] },
    { id: 'S3b', pair: 'S3a', position: [-5.0, 0, 4.0], forward: [0, 0, 1], landing: [-5.0, 4.45] }
  ];
  const patrols = { bibi: [[-8.2, -4.8], [-3.4, -3.6], [-3.2, 1.6], [-8.8, 1.9]], paopao: [[5.0, -2.2], [9.0, -2.2], [9.0, 1.2], [2.6, 1.6], [2.4, -1.9]] };
  const look = Object.assign({}, NIGHT, { sky: '#aab5c5', ground: '#3c4a4c', hemi: 0.8, sun: '#c0cde6', bg: '#1b2430', fog: ['#1b2430', 16, 62] });
  return { root, colliders, dyn, zones, scent, pipes, points, anchors, patrols, lights, parts, look, size: [48, 40], merged, update(t) { ups.forEach(f => f(t)); } };
}
