/* Purrfect Heist: Midnight Bites of Taiwan — models part 16: scenery_tw.js — shared pieces for the three-level game
   (Jiufen tutorial, Baihe, the Golden Fort). Import it once: it registers more kinds for piece(THREE, kind, opts) from scenery.js
   (same rules: a piece is built facing +Z, standing on y = 0; colliders are boxes { x, z, w, d, y0, y1 }; y0 > 0 = clearance below).
   Every sign is English. Original designs (no real shop, brand or survey of a real place).
   Exports: signMat(THREE, 'TEXT|bg|fg', glow), vsignMat (stacked letters), puffs, mergeStatic(THREE, group) (merge static meshes by material).
   Pieces:
     town:   nightStall (o.goods: tofu corn sausage squid tea candy balls ice fry oyster taro lotus mango), shophouse, bulbNet, parasolTable,
             hillBackdrop, tree (o.mango), banyan, signBoard, wallSign, woodFence, lockedDoor
     Jiufen: lowTable (point top), crateWall, bambooBasket (zone = hide spot), shadowRail (only a flat Shadow fits under: y0 0.08),
             swingLantern (setLit, swings by itself), laneEave, heavyCrate (no collider: move it and its blocker yourself), drainGrate (point flow),
             recoveryRing (zone), storageCabinet (point can), potStool (point use)
     Baihe:  lotusPond, sluiceGate (setOpen; flow strip), warehouse (Tiny hole on its +X wall; points can, hole, holeIn, door), treeTunnel (zone),
             hillMound, windChime (ring(t)), steamVent (setSteam 'off'|'warn'|'on', zone), hotSpring, waterFire (zone = firelight)
     Fort:   fortWall, bastion, moat, gatehouse (opening o.gap; put a cityGate in it), pressPlatform (setDown), gearbox (setOn; point hatch),
             windConsole (setActive, setDir; point use), mirrorPanel (no collider), glassDome (setLock(i, open), setOpen; points can, front; dyn door),
             cannon
*/
import { addPieces, H } from './scenery.js';

const { rng, pick, tmat, uvBox, mk, win, hangLantern } = H;
const LEGS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const AWN = ['#efe1c6|#d9503f', '#efe1c6|#2F4A6B', '#f2c14e|#d9503f', '#efe1c6|#5F9C8E', '#f6e7c8|#c9733a', '#f2c14e|#2F4A6B'];
const BULBS = ['#ffd38a', '#ffb36b', '#ffe9a8', '#9fe3d0', '#f7a1c4', '#ffd38a', '#ffcf7a'];
const GLOWS = new WeakMap(), TEX = new WeakMap(), SMATS = new WeakMap();
function glow(THREE, col, i) { let c = GLOWS.get(THREE); if (!c) GLOWS.set(THREE, c = {}); const k = col + '|' + i;
  return c[k] || (c[k] = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: i, roughness: 0.6 })); }
function ctex(THREE, key, w, h, draw) {
  if (typeof document === 'undefined') return null; let c = TEX.get(THREE); if (!c) TEX.set(THREE, c = {}); if (c[key]) return c[key];
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return (c[key] = t);
}
const bx = (K, w, h, d, m, x, y, z, p) => K.mesh(K.G.box, m, w, h, d, x, y, z, p);
// a soft round puff (steam, incense): bright middle, edge fading to nothing
const softTex = THREE => ctex(THREE, 'softPuff', 64, 64, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.45, 'rgba(255,255,255,0.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
const puffSprite = (THREE, mat) => { const s = new THREE.Sprite(mat); s.raycast = () => {}; return s; };
const bl = (K, rx, ry, rz, m, x, y, z, p) => K.mesh(K.G.sphereLo, m, rx, ry, rz, x, y, z, p);

// ---- English signs: 'TEXT|bg|fg' with a font size that fits, or stacked letters for vertical blade signs ----
const EF = '"Trebuchet MS","Segoe UI",Verdana,Arial,sans-serif';
function textMat(THREE, key, arg, glw, w, h, draw) { let c = SMATS.get(THREE); if (!c) SMATS.set(THREE, c = {}); const k = key + '|' + arg + '|' + glw; if (c[k]) return c[k];
  const a = arg.split('|'), t = ctex(THREE, key + '|' + arg, w, h, (x, W, Hh) => draw(x, W, Hh, a)), m = new THREE.MeshStandardMaterial({ map: t, color: t ? '#ffffff' : (a[1] || '#2F4A6B'), roughness: 0.9 });
  if (glw) { m.emissive = new THREE.Color(t ? '#ffffff' : (a[1] || '#2F4A6B')); if (t) m.emissiveMap = t; m.emissiveIntensity = glw; } return (c[k] = m); }
export const signMat = (THREE, arg, glw) => textMat(THREE, 'es', arg, glw, 640, 128, (x, w, h, [t, bg, fg]) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = fg; x.lineWidth = 7; x.strokeRect(13, 13, w - 26, h - 26);
  let fs = 74; const f = () => { x.font = 'bold ' + fs + 'px ' + EF; }; f(); while (x.measureText(t).width > w - 70 && fs > 26) { fs -= 2; f(); }
  x.fillStyle = fg; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, w / 2, h / 2 + 3); });
export const vsignMat = (THREE, arg, glw) => textMat(THREE, 'ev', arg, glw, 128, 384, (x, w, h, [t, bg, fg]) => { x.fillStyle = bg; x.fillRect(0, 0, w, h); x.strokeStyle = fg; x.lineWidth = 6; x.strokeRect(9, 9, w - 18, h - 18);
  const cs = [...t.replace(/\s+/g, '')], step = Math.min(72, (h - 44) / cs.length); x.fillStyle = fg; x.font = 'bold ' + Math.round(step * 0.9) + 'px ' + EF; x.textAlign = 'center'; x.textBaseline = 'middle';
  cs.forEach((ch, i) => x.fillText(ch, w / 2, h / 2 + (i - (cs.length - 1) / 2) * step)); });
function drawDoor(x, w, h) {
  x.fillStyle = '#a8322a'; x.fillRect(0, 0, w, h); x.fillStyle = '#6e1f1a'; [[0, 0, w, 12], [0, h - 12, w, 12], [0, 0, 12, h], [w - 12, 0, 12, h], [w / 2 - 4, 0, 8, h]].forEach(r => x.fillRect(...r));
  x.fillStyle = '#e8b45a'; for (let s = 0; s < 2; s++) for (let i = 0; i < 4; i++) for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(s * w / 2 + 26 + i * (w / 2 - 52) / 3, 34 + j * (h - 68) / 6, 7, 0, 7); x.fill(); }
}
// soft rising puffs (steam, incense); the group is marked keep so mergeStatic leaves it alone
export function puffs(c, x, y, z, n, size) {
  const { THREE, K, root } = c, g = K.group(x, y, z, root), ps = [], s0 = size || 1; g.userData.keep = true;
  for (let i = 0; i < (n || 3); i++) { const m = puffSprite(THREE, new THREE.SpriteMaterial({ map: softTex(THREE), color: '#f4efe6', transparent: true, opacity: 0, depthWrite: false })); g.add(m); ps.push(m); }
  return t => ps.forEach((m, i) => { const k = (t * 0.32 + i / ps.length) % 1; m.position.set(Math.sin(t * 0.9 + i * 2) * 0.06 * s0, k * 0.9 * s0, Math.cos(t * 0.7 + i) * 0.04 * s0);
    m.scale.setScalar((0.07 + k * 0.2) * s0 * 2.6); m.material.opacity = 0.32 * Math.sin(k * Math.PI); });
}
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
// merge every static mesh under group by material (one draw call per material); groups marked userData.keep are left alone
export function mergeStatic(THREE, group) {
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

// food on a stall counter; returns true when it should steam
function goods(c, kind, w, r) {
  const { THREE, K, root } = c, g = K.group(0, 0.88, -0.1, root), half = w / 2 - 0.25, grill = () => { bx(K, w - 0.5, 0.15, 0.5, '#2e2a28', 0, 0.075, 0, g); bx(K, w - 0.6, 0.02, 0.42, glow(THREE, '#ff7a3c', 0.9), 0, 0.16, 0, g); };
  const bowls = cols => cols.forEach(([cl, dx]) => { K.cyl(0.11, 0.07, '#e9eef0', dx, 0.035, 0.1, g); for (let k = 0; k < 5; k++) bl(K, 0.035, 0.035, 0.035, cl, dx + Math.cos(k * 1.3) * 0.05, 0.08, 0.1 + Math.sin(k * 1.3) * 0.05, g); });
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
  if (kind === 'taro') { K.cyl(0.26, 0.3, '#9aa0a3', -half + 0.35, 0.15, -0.05, g); bowls([['#b8a2c8', -0.15], ['#e8c27a', 0.2], ['#f2ead8', 0.55]]); return true; }
  if (kind === 'lotus') { for (let k = 0; k < 4; k++) K.cyl(0.05, 0.36, '#d9c49c', -half + 0.25 + k * 0.13, 0.05, -0.1, g).rotation.z = Math.PI / 2; bowls([['#f4c2d4', 0.05], ['#e8d7a8', 0.4]]); return true; }
  if (kind === 'mango') { bx(K, 0.36, 0.5, 0.36, '#5F9C8E', -half + 0.25, 0.25, 0, g); [0, 0.35, 0.7].forEach(dx => { K.cyl(0.11, 0.06, '#e9eef0', -0.15 + dx, 0.03, 0.1, g); K.cone(0.1, 0.14, '#f6f2ea', -0.15 + dx, 0.13, 0.1, g); for (let k = 0; k < 4; k++) bx(K, 0.05, 0.05, 0.05, '#f2a23c', -0.15 + dx + (k % 2 - 0.5) * 0.06, 0.2, 0.1 + (k > 1 ? 0.03 : -0.03), g); }); return false; }
  return false;
}
// the awning, posts, lit header sign and bulbs of a stall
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
  // ================= town =================
  nightStall(c) { const { THREE, K, o, root } = c, w = o.w || 2.4, r = rng((o.seed || 1) * 71), sign = o.sign || 'SNACKS|#2F4A6B|#f6e7c8';
    const body = o.body || pick(r, ['#5F9C8E', '#c9733a', '#2F4A6B', '#9c3b2a', '#6b8f5a', '#7a4e32']);
    K.rbox(w, 0.8, 0.9, 0.04, body, 0, 0.42, 0, root); K.rbox(w + 0.12, 0.06, 1.0, 0.02, '#e9dcc0', 0, 0.85, 0, root); bx(K, w - 0.1, 0.08, 0.86, '#2e2a28', 0, 0.04, 0, root);
    mk(THREE, new THREE.PlaneGeometry(w * 0.78, 0.36), signMat(THREE, sign, 0.35), 0, 0.5, 0.455, root, false);
    canopy(c, w, sign, o.awning || pick(r, AWN), 0.5, 2.2);
    const hot = goods(c, o.goods || 'tofu', w, r); c.col(0, 0, w + 0.12, 1.0, 0, 1.0); c.pt('front', 0, 0, 1.0); c.pt('counter', 0, 0.9, 0.2);
    if (hot) return { update: puffs(c, 0, 1.0, -0.1) }; },
  // 2-3 storey shophouse, OPEN for business: the rolling shutter is rolled all the way up into its drum, and behind the front there is a
  // lit shop room (o.depth deep, default 0.9) with shelves of goods, a counter, a hanging lamp and a curtained back door. The room is solid
  // (one collider). o: w, h, sign (false = none), vsign, color, seed, depth; o.shop false = a plain house wall instead (good for a seam)
  shophouse(c) { const { THREE, K, o, root } = c, w = o.w || 4, h = o.h || 6, r = rng((o.seed || 1) * 97), t = 0.3, oh = 2.4, ow = w - 0.6, pl = K.mat('#2e2024');
    const col = o.color || pick(r, ['#e6d5ba', '#d9c7a8', '#c9b9a0', '#e8dcc6', '#bfc8c4', '#d8c0b0']), D = Math.max(0.5, o.depth == null ? 0.9 : o.depth);
    [-1, 1].forEach(s => K.rbox(0.3, oh, t, 0.02, col, s * (w / 2 - 0.15), oh / 2, 0, root));
    if (r() < 0.8) H.poster(c, (r() < 0.5 ? -1 : 1) * (w / 2 - 0.15), 1.45, t / 2 + 0.005, Math.floor(r() * 4), 0.9);   // a theatre bill on a pillar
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
  // all bulb strings / pennant strings in instanced meshes. o.spans: [[x0, y0, z0, x1, y1, z1, sag, n, flags?]...] (place at 0, 0, turns 0)
  bulbNet(c) { const { THREE, K, o, root } = c, spans = o.spans || [], wire = K.mat('#2e2024');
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
  parasolTable(c) { const { THREE, K, o, root } = c, r = rng((o.seed || 4) * 37), top = o.color || pick(r, ['#D9503F', '#4F86A8', '#E8A64C', '#5F9C8E']);
    K.cyl(0.45, 0.04, top, 0, 0.72, 0, root); K.cyl(0.035, 0.7, '#8a8f92', 0, 0.36, 0, root); K.cyl(0.24, 0.03, '#8a8f92', 0, 0.015, 0, root);
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + r(), x = Math.cos(a) * 0.78, z = Math.sin(a) * 0.78; K.cyl(0.16, 0.04, pick(r, ['#D9503F', '#4F86A8', '#E8A64C']), x, 0.44, z, root);
      [0, 1, 2, 3].forEach(k => K.cyl(0.015, 0.42, '#8a8f92', x + Math.cos(k * 1.57 + 0.78) * 0.11, 0.21, z + Math.sin(k * 1.57 + 0.78) * 0.11, root).castShadow = false); }
    K.cyl(0.02, 1.6, '#e9e1d2', 0, 1.55, 0, root);
    mk(THREE, new THREE.ConeGeometry(1.15, 0.45, 8, 1, true), tmat(THREE, 'stripe', o.awning || pick(r, AWN), 0, { side: THREE.DoubleSide }), 0, 2.4, 0, root);
    c.col(0, 0, 0.92, 0.92, 0, 0.76); },
  // hills all around (no colliders, no fog so they stay as soft silhouettes), little house lights, a moon. Place at 0, 0.
  hillBackdrop(c) { const { THREE, K, o, root } = c, q = rng(o.seed || 5), mats = {}, mb = col => mats[col] || (mats[col] = new THREE.MeshBasicMaterial({ color: col, fog: false }));
    const R = o.r || 62, cols = o.colors || ['#1b2a36', '#28394a'];
    const ring = (Rr, n, col, hmin, hmax) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + q() * 0.2, sy = hmin + q() * (hmax - hmin), m = new THREE.Mesh(K.G.sphereLo, mb(col));
      m.scale.set(16 + q() * 12, sy, 10); m.position.set(Math.cos(a) * Rr, -sy * 0.25, Math.sin(a) * Rr * 0.85); m.lookAt(0, m.position.y, 0); m.castShadow = m.receiveShadow = false; root.add(m); } };
    ring(R + 20, 16, cols[1], 24, 36); ring(R, 18, cols[0], 13, 22);
    const nL = o.lights == null ? 110 : o.lights, lm = new THREE.InstancedMesh(K.G.sphereLo, new THREE.MeshBasicMaterial({ color: '#ffcf7a', fog: false, toneMapped: false }), Math.max(1, nL)), m4 = new THREE.Matrix4();
    for (let i = 0; i < nL; i++) { const a = q() * Math.PI * 2, Rr = R - 9 + q() * 5; m4.makeScale(0.2, 0.2, 0.2).setPosition(Math.cos(a) * Rr, 0.8 + q() * 8, Math.sin(a) * Rr * 0.85); lm.setMatrixAt(i, m4); }
    lm.frustumCulled = false; lm.visible = nL > 0; root.add(lm);
    const mp = o.moon || [-28, 30, -56], moon = new THREE.Mesh(K.G.circle, mb('#f3ecd2')); moon.scale.setScalar(2.8); moon.position.set(...mp); moon.lookAt(0, 0, 0); root.add(moon);
    const halo = new THREE.Mesh(K.G.circle, new THREE.MeshBasicMaterial({ color: '#f3ecd2', fog: false, transparent: true, opacity: 0.1, depthWrite: false }));
    halo.scale.setScalar(6.5); halo.position.set(mp[0] * 1.01, mp[1] * 1.01, mp[2] * 1.01); halo.lookAt(0, 0, 0); root.add(halo); },
  tree(c) { const { K, o, root } = c, s = o.s || 1, r = rng((o.seed || 31) * 13), lv = o.mango ? ['#2f6a3c', '#3f7a44', '#2a5a36'] : ['#2f5a3c', '#3a6a44', '#447a4c', '#2a4f36'];
    K.cyl(0.14 * s, 2.0 * s, '#6b5a4a', 0, 1.0 * s, 0, root);
    for (let i = 0; i < 6; i++) { const a = i * 2.4, d = i ? (0.5 + r() * 0.5) * s : 0; bl(K, (0.8 + r() * 0.4) * s, (0.6 + r() * 0.3) * s, (0.8 + r() * 0.4) * s, pick(r, lv), Math.cos(a) * d, (2.2 + r() * 0.6) * s, Math.sin(a) * d, root); }
    if (o.mango) for (let i = 0; i < 5; i++) bl(K, 0.07, 0.09, 0.07, '#e8a64c', (r() - 0.5) * 1.4 * s, (1.9 + r() * 0.4) * s, (r() - 0.5) * 1.4 * s, root);
    if (o.col !== false) c.col(0, 0, 0.4 * s, 0.4 * s, 0, 2.0 * s); },
  banyan(c) { const { THREE, K, o, root } = c, r = rng(o.seed || 11), lv = ['#2f5a3c', '#3a6a44', '#2a4f36', '#447a4c'];
    K.cyl(1.25, 0.45, '#9d998f', 0, 0.225, 0, root); K.cyl(1.15, 0.02, '#4a3a2a', 0, 0.455, 0, root);
    for (let i = 0; i < 4; i++) K.cyl(0.24 - i * 0.03, 3.4, '#6b5a4a', Math.cos(i * 1.7) * 0.18, 2.0, Math.sin(i * 1.7) * 0.18, root).rotation.z = (r() - 0.5) * 0.2;
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; K.cyl(0.03, 2.0, '#7a6a58', Math.cos(a) * 1.5, 2.6, Math.sin(a) * 1.5, root).castShadow = false; }
    for (let i = 0; i < 11; i++) { const a = i * 2.4, d = i ? 1.2 + r() * 1.6 : 0; bl(K, 1.3 + r() * 0.6, 0.8 + r() * 0.4, 1.3 + r() * 0.6, pick(r, lv), Math.cos(a) * d, 4.1 + r() * 0.9, Math.sin(a) * d, root); }
    K.torus(0.25, 0.04, '#c8302a', 0, 1.3, 0, root).rotation.x = Math.PI / 2;
    const fm = glow(THREE, '#ffe9a8', 2.2); for (let i = 0; i < 16; i++) { const a = i * 2.2, d = 0.8 + r() * 2.0; bl(K, 0.04, 0.04, 0.04, fm, Math.cos(a) * d, 3.3 + r() * 0.5, Math.sin(a) * d, root).castShadow = false; }
    c.col(0, 0, 2.5, 2.5, 0, 0.45); c.col(0, 0, 0.7, 0.7, 0, 3.4); },
  // a standing sign board on two legs. o: text 'TEXT|bg|fg', w, h, y
  signBoard(c) { const { THREE, K, o, root } = c, w = o.w || 1.3, h = o.h || 0.6, y = o.y || 1.0, pl = K.mat('#3e2c20');
    [-1, 1].forEach(s => bx(K, 0.07, y + h / 2, 0.07, '#5a3422', s * (w / 2 - 0.1), (y + h / 2) / 2, -0.03, root));
    mk(THREE, new THREE.BoxGeometry(w, h, 0.05), [pl, pl, pl, pl, signMat(THREE, o.text || 'JIUFEN|#efe1c6|#5a3422', 0.3), pl], 0, y, 0, root);
    c.pt('use', 0, 0, 0.6); c.col(0, 0, w, 0.14, 0, y + h / 2); },
  // a sign on a wall (no collider). o: text, w, h
  wallSign(c) { const { THREE, K, o, root } = c, w = o.w || 2.2, h = o.h || 0.5, pl = K.mat('#2e2024');
    mk(THREE, new THREE.BoxGeometry(w, h, 0.06), [pl, pl, pl, pl, signMat(THREE, o.text || 'TEAHOUSE|#2a3b52|#f6e7c8', o.glow == null ? 0.6 : o.glow), pl], 0, 0, 0.03, root).castShadow = false; },
  woodFence(c) { const { K, o, root } = c, L = o.len || 4, Hh = o.h || 1.0, wd = o.color || '#8a6a50';
    for (let x = -L / 2; x <= L / 2 + 0.01; x += 1.0) bx(K, 0.1, Hh, 0.1, '#6b4630', Math.min(x, L / 2 - 0.05), Hh / 2, 0, root);
    [0.35, 0.8].forEach(y => bx(K, L, 0.08, 0.05, wd, 0, y * Hh, 0, root)); c.col(0, 0, L, 0.14, 0, Hh); },
  lockedDoor(c) { const { THREE, K, root } = c; K.rbox(1.2, 2.1, 0.08, 0.02, '#5a3422', 0, 1.05, 0.04, root); bx(K, 1.0, 0.08, 0.04, '#3e2c20', 0, 1.1, 0.1, root);
    bx(K, 0.12, 0.16, 0.06, '#c9a25a', 0.2, 1.0, 0.12, root); mk(THREE, new THREE.PlaneGeometry(0.7, 0.18), signMat(THREE, 'LOCKED|#c9452f|#fff4dc', 0.4), 0, 1.65, 0.09, root, false); },

  // ================= Jiufen tutorial =================
  lowTable(c) { const { K, o, root } = c, w = o.w || 1.2, d = o.d || 0.8, h = o.h || 0.35;
    K.rbox(w, 0.08, d, 0.02, '#8a5a3a', 0, h - 0.04, 0, root); LEGS.forEach(([a, b]) => bx(K, 0.08, h - 0.08, 0.08, '#6b4630', a * (w / 2 - 0.08), (h - 0.08) / 2, b * (d / 2 - 0.08), root));
    bx(K, w * 0.7, 0.012, d * 0.9, o.cloth || '#c9452f', 0, h + 0.006, 0, root); c.pt('top', 0, h + 0.01, 0); c.col(0, 0, w, d, 0, h); },
  // a wall of stacked tea crates along x. o: len, h
  crateWall(c) { const { THREE, K, o, root } = c, L = o.len || 4, Hh = o.h || 2.4, r = rng(o.seed || 13), nx = Math.round(L / 0.6), ny = Math.round(Hh / 0.6), lab = signMat(THREE, 'TEA|#d9b48a|#5a3422', 0);
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const x = -L / 2 + (i + 0.5) * L / nx, y = (j + 0.5) * Hh / ny, sz = L / nx - 0.03;
      bx(K, sz, Hh / ny - 0.03, 0.9, pick(r, ['#a8754a', '#9a6a45', '#b88457', '#8f6140']), x + (r() - 0.5) * 0.04, y, (r() - 0.5) * 0.06, root);
      if (r() < 0.35) [1, -1].forEach(sd => { const p = mk(THREE, new THREE.PlaneGeometry(sz * 0.7, 0.16), lab, x, y, sd * 0.47, root, false); if (sd < 0) p.rotation.y = Math.PI; }); }
    c.col(0, 0, L, 0.9, 0, Hh); },
  // a big bamboo basket on its side, open toward +Z: a hiding spot (no collider; zone = where Miro counts as hidden)
  bambooBasket(c) { const { THREE, K, o, root } = c, s = o.s || 1, wm = tmat(THREE, 'weave', null, 0, { side: THREE.DoubleSide });
    const m = mk(THREE, new THREE.CylinderGeometry(0.42 * s, 0.38 * s, 0.9 * s, 18, 1, true), wm, 0, 0.42 * s, 0, root); m.rotation.x = Math.PI / 2;
    mk(THREE, new THREE.CircleGeometry(0.38 * s, 18), wm, 0, 0.42 * s, -0.45 * s, root);
    [-0.45, 0.45].forEach(z => K.torus(0.41 * s, 0.025, '#8a6a3a', 0, 0.42 * s, z * s, root));
    c.pt('hide', 0, 0, 0.05); return { zone: { x: 0, z: 0, w: 0.8 * s, d: 0.9 * s, y0: 0, y1: 0.8 * s } }; },
  // a railing whose bottom bar sits 0.08 m up: only a flat Shadow slips under it. o: len, h
  shadowRail(c) { const { K, o, root } = c, L = o.len || 1.4, Hh = o.h || 0.9, gap = o.gap == null ? 0.08 : o.gap, wd = '#6b4630';
    [-1, 1].forEach(s => bx(K, 0.08, Hh, 0.08, wd, s * (L / 2 - 0.04), Hh / 2, 0, root));
    bx(K, L, 0.06, 0.06, wd, 0, Hh - 0.03, 0, root); bx(K, L - 0.16, 0.05, 0.05, wd, 0, gap + 0.025, 0, root);
    for (let x = -L / 2 + 0.2; x < L / 2 - 0.1; x += 0.16) bx(K, 0.03, Hh - gap - 0.08, 0.03, wd, x, gap + (Hh - gap) / 2, 0, root);
    c.col(0, 0, L, 0.12, gap, Hh); [-1, 1].forEach(s => c.col(s * (L / 2 - 0.04), 0, 0.1, 0.12, 0, Hh)); },
  // a lantern on an arm (arm along +Z) that swings by itself; setLit(false) turns its light cone off (the game runs the on/off cycle)
  swingLantern(c) { const { THREE, K, o, root } = c, Hh = o.h || 2.8, arm = o.arm || 1.0;
    K.cyl(0.06, Hh, '#3e2c20', 0, Hh / 2, 0, root); bx(K, 0.06, 0.06, arm + 0.1, '#3e2c20', 0, Hh - 0.05, arm / 2, root); c.col(0, 0, 0.2, 0.2, 0, Hh);
    const piv = K.group(0, Hh - 0.08, arm, root), lt = hangLantern(c, 0, 0, 0, o.color || '#e8a64c', 0); piv.add(lt); lt.position.set(0, 0, 0);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(o.beamR || 1.2, Hh - 0.4, 20, 1, true), new THREE.MeshBasicMaterial({ color: '#ffd9a0', transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }));
    cone.position.set(0, -(Hh - 0.4) / 2 - 0.45, 0); cone.castShadow = false; piv.add(cone);
    const L = new THREE.PointLight('#ffc27a', 0, 5, 2); L.position.set(0, -0.5, 0); piv.add(L); c.lights.push(L);
    let lit = true; const setLit = on => { lit = !!on; cone.visible = lit; L.intensity = lit ? (o.light || 3) : 0; }; setLit(true); c.pt('light', 0, 0, arm);
    return { setLit, get lit() { return lit; }, update(t) { piv.rotation.z = Math.sin(t * 1.6) * 0.3; } }; },
  // a roof over a narrow lane (no posts: it rests on the lane walls); its shade is a shadow band. o: len (along z), w, h
  laneEave(c) { const { THREE, K, o, root } = c, L = o.len || 2.6, w = o.w || 1.8, Hh = o.h || 2.4;
    mk(THREE, uvBox(THREE, w + 0.3, 0.08, L, 0.6, 0.6), tmat(THREE, 'roof'), 0, Hh, 0, root).rotation.z = 0.08;
    [-1, 1].forEach(s => bx(K, w + 0.36, 0.12, 0.12, '#3e2c20', 0, Hh - 0.1, s * (L / 2 - 0.06), root));
    for (let i = 0; i < 2; i++) hangLantern(c, 0, Hh - 0.12, -L / 4 + i * L / 2, '#d9503f', 0); },
  // a heavy strapped crate (no collider: the level moves it and its blocker)
  heavyCrate(c) { const { THREE, K, o, root } = c, s = o.s || 1.2;
    mk(THREE, uvBox(THREE, s, s, s, 0.8, 0.8), tmat(THREE, 'planks', null, 0, { color: '#a8754a' }), 0, s / 2, 0, root);
    [0.25, 0.75].forEach(f => bx(K, s + 0.02, 0.08, s + 0.02, '#5a3422', 0, s * f, 0, root)); LEGS.forEach(([a, b]) => bx(K, 0.1, s + 0.02, 0.1, '#3e2c20', a * s / 2, s / 2, b * s / 2, root));
    c.pt('push', 0, 0, s / 2 + 0.5); },
  drainGrate(c) { const { K, root } = c; bx(K, 0.72, 0.03, 0.72, '#5a5f62', 0, 0.015, 0, root); for (let i = -2; i <= 2; i++) bx(K, 0.06, 0.035, 0.6, '#2e3236', i * 0.12, 0.02, 0, root); c.pt('flow', 0, 0, 0); },
  recoveryRing(c) { const { THREE, K, o, root } = c, R = o.r || 0.9, m = new THREE.Mesh(K.G.ring, K.basic('#8fe0cf', 0.6)); m.rotation.x = -Math.PI / 2; m.position.y = 0.014; m.scale.set(R, R, 1); root.add(m);
    const d = new THREE.Mesh(K.G.circle, K.basic('#8fe0cf', 0.12)); d.rotation.x = -Math.PI / 2; d.position.y = 0.012; d.scale.set(R, R, 1); root.add(d);
    return { zone: { x: 0, z: 0, w: R * 2, d: R * 2, y0: 0, y1: 1 }, update(t) { m.material.opacity = 0.45 + Math.sin(t * 2.5) * 0.2; } }; },
  // a glass-front cabinet against a wall; the can stands on its middle shelf
  storageCabinet(c) { const { THREE, K, root } = c, w = 1.0, d = 0.5, h = 1.7;
    K.rbox(w, h, d, 0.03, '#6b4630', 0, h / 2, 0, root); bx(K, w - 0.12, h - 0.2, 0.02, '#2e2024', 0, h / 2, d / 2 - 0.02, root); bx(K, w - 0.14, 0.03, d - 0.1, '#8a6a50', 0, 0.85, 0.02, root);
    const gl = mk(THREE, new THREE.PlaneGeometry(w - 0.14, h - 0.24), new THREE.MeshStandardMaterial({ color: '#cfe6ea', transparent: true, opacity: 0.22, roughness: 0.1, metalness: 0.3 }), 0, h / 2, d / 2 + 0.005, root, false);
    mk(THREE, new THREE.PlaneGeometry(0.8, 0.18), signMat(THREE, 'KEEP OUT|#9c3b2a|#fff4dc', 0.3), 0, h + 0.12, 0.1, root, false);
    c.pt('can', 0, 0.87, 0.02); c.pt('use', 0, 0, d / 2 + 0.5); c.col(0, 0, w, d, 0, h); return { glass: gl }; },
  // a stool with an old pot and lid: knock it to make a noise
  potStool(c) { const { K, root } = c; K.cyl(0.18, 0.42, '#8a5a3a', 0, 0.21, 0, root);
    K.mesh(K.lathe([[0.001, 0], [0.2, 0], [0.23, 0.16], [0.22, 0.17], [0.001, 0.16]], 18), '#5a5f62', 1, 1, 1, 0, 0.42, 0, root); K.cyl(0.24, 0.02, '#8a8f92', 0, 0.6, 0, root); bl(K, 0.04, 0.03, 0.04, '#3e2c20', 0, 0.63, 0, root);
    c.pt('use', 0, 0, 0.5); c.col(0, 0, 0.5, 0.5, 0, 0.62); },

  // ================= Baihe =================
  // a lotus pond (not walkable): water, pads, a few pink flowers, a stone rim. o: w, d, seed
  lotusPond(c) { const { THREE, K, o, root } = c, w = o.w || 6, d = o.d || 4, r = rng(o.seed || 21);
    mk(THREE, new THREE.PlaneGeometry(w, d), K.mat('#36605c', { roughness: 0.3 }), 0, 0.03, 0, root, false).rotation.x = -Math.PI / 2;
    [-1, 1].forEach(s => { bx(K, w + 0.3, 0.2, 0.15, '#8d8478', 0, 0.1, s * (d / 2 + 0.075), root); bx(K, 0.15, 0.2, d, '#8d8478', s * (w / 2 + 0.075), 0.1, 0, root); });
    const n = Math.round(w * d * 0.9);
    for (let i = 0; i < n; i++) { const x = (r() - 0.5) * (w - 0.4), z = (r() - 0.5) * (d - 0.4), s = 0.2 + r() * 0.22, pad = K.mesh(K.G.circle, pick(r, ['#4f7f55', '#5f8f5a', '#3f6e4c']), s, s, 1, x, 0.04 + r() * 0.01, z, root); pad.rotation.x = -Math.PI / 2; pad.castShadow = false;
      if (r() < 0.2) { K.cyl(0.012, 0.5, '#5f8f5a', x, 0.29, z, root).castShadow = false; K.cone(0.09, 0.16, pick(r, ['#f7a1c4', '#f4c2d4', '#ffffff']), x, 0.58, z, root).rotation.x = Math.PI; } }
    c.col(0, 0, w + 0.3, d + 0.3, 0, 0.5); },
  // a small sluice gate across a channel; opening it shows a strip of flowing water toward +Z (o.flowLen). setOpen(0..1)
  sluiceGate(c) { const { THREE, K, o, root } = c, w = o.w || 1.4, wd = '#6b4630', FL = o.flowLen || 4;
    [-1, 1].forEach(s => { bx(K, 0.16, 1.5, 0.2, wd, s * (w / 2 + 0.08), 0.75, 0, root); c.col(s * (w / 2 + 0.08), 0, 0.16, 0.2, 0, 1.5); });
    bx(K, w + 0.32, 0.14, 0.22, wd, 0, 1.5, 0, root);
    const gate = K.group(0, 0, 0, root); bx(K, w - 0.04, 0.6, 0.08, '#8a6a50', 0, 0.3, 0, gate);
    const wheel = K.group(w / 2 + 0.16, 1.2, 0.18, root); K.torus(0.22, 0.025, '#8a8f92', 0, 0, 0, wheel); [0, 1, 2].forEach(i => { bx(K, 0.42, 0.03, 0.03, '#8a8f92', 0, 0, 0, wheel).rotation.z = i * 1.05; });
    const fm = new THREE.MeshStandardMaterial({ color: '#6fb0b0', transparent: true, opacity: 0.7, roughness: 0.2 }), flow = mk(THREE, new THREE.PlaneGeometry(w, FL), fm, 0, 0.03, FL / 2 + 0.1, root, false); flow.rotation.x = -Math.PI / 2;
    const setOpen = k => { k = Math.min(1, Math.max(0, k)); gate.position.y = k * 0.75; wheel.rotation.z = k * 6; flow.visible = k > 0.4; fm.opacity = 0.7 * k; }; setOpen(o.open || 0);
    c.pt('use', w / 2 + 0.55, 0, 0.45); return { setOpen, flowZone: { x: 0, z: FL / 2 + 0.1, w, d: FL, y0: 0, y1: 0.5 } }; },
  // a closed lotus-seed barn (front door locked); a Tiny hole low in its +X wall at local z = o.holeZ. Points can (inside), hole, holeIn, door
  warehouse(c) { const { THREE, K, o, root } = c, w = o.w || 6, d = o.d || 4.4, h = o.h || 3.0, t = 0.25, hz = o.holeZ || 0, hh = (o.holeW || 0.44) / 2, pl = tmat(THREE, 'planks', null, 0, { color: '#8a6a50' });
    const wall = (ww, hh, dd, x, y, z) => mk(THREE, uvBox(THREE, ww, hh, dd, 1.4, 1.4), pl, x, y, z, root);
    wall(w, h, t, 0, h / 2, -d / 2); c.col(0, -d / 2, w, t, 0, h); wall(w, h, t, 0, h / 2, d / 2); c.col(0, d / 2, w, t, 0, h);
    wall(t, h, d, -w / 2, h / 2, 0); c.col(-w / 2, 0, t, d, 0, h);
    const z0 = -d / 2, z1 = hz - hh, z2 = hz + hh, z3 = d / 2;
    wall(t, h, z1 - z0, w / 2, h / 2, (z0 + z1) / 2); c.col(w / 2, (z0 + z1) / 2, t, z1 - z0, 0, h);
    wall(t, h, z3 - z2, w / 2, h / 2, (z2 + z3) / 2); c.col(w / 2, (z2 + z3) / 2, t, z3 - z2, 0, h);
    wall(t, h - 0.24, hh * 2, w / 2, 0.24 + (h - 0.24) / 2, hz); c.col(w / 2, hz, t, hh * 2, 0.24, h);
    bx(K, 0.04, 0.24, hh * 2, '#1a1412', w / 2 + t / 2 + 0.005, 0.12, hz, root); bx(K, 0.04, 0.24, hh * 2, '#1a1412', w / 2 - t / 2 - 0.005, 0.12, hz, root);
    K.rbox(2.2, 2.4, 0.08, 0.02, '#5a3422', 0, 1.2, d / 2 + 0.16, root); bx(K, 2.3, 0.12, 0.06, '#3e2c20', 0, 1.25, d / 2 + 0.22, root); bx(K, 0.14, 0.2, 0.08, '#c9a25a', 0.2, 1.15, d / 2 + 0.27, root);
    mk(THREE, new THREE.PlaneGeometry(2.4, 0.5), signMat(THREE, o.sign || 'LOTUS SEEDS|#efe1c6|#5a3422', 0.3), 0, h - 0.35, d / 2 + 0.14, root, false);
    const rf = tmat(THREE, 'roof'); [-1, 1].forEach(s => { mk(THREE, uvBox(THREE, w + 0.5, 0.08, d / 2 + 0.75, 0.6, 0.6), rf, 0, h + 0.6, s * (d / 4 + 0.08), root).rotation.x = s * 0.5; });
    const R = d / 1.732, pr = new THREE.CylinderGeometry(R, R, w, 3, 1, false, Math.PI / 2); pr.rotateZ(Math.PI / 2); mk(THREE, pr, pl, 0, h + 0.5 * R, 0, root);
    bx(K, 0.9, 0.5, 0.7, '#8a6a50', -w / 4, 0.25, -d / 4, root); c.col(-w / 4, -d / 4, 0.9, 0.7, 0, 0.5); [[0.6, -d / 4], [-w / 2 + 0.8, d / 4]].forEach(([x, z]) => K.mesh(K.lathe([[0.001, 0], [0.3, 0], [0.36, 0.3], [0.3, 0.62], [0.001, 0.66]], 14), '#c8b06a', 1, 1, 1, x, 0, z, root));
    c.col(0.6, -d / 4, 0.7, 0.7, 0, 0.66); c.col(-w / 2 + 0.8, d / 4, 0.7, 0.7, 0, 0.66);
    if (o.light) H.addLight(c, 0, h - 0.6, 0, '#ffcf8a', o.light);
    c.pt('can', -w / 4, 0.5, -d / 4); c.pt('hole', w / 2 + 0.45, 0, hz); c.pt('holeIn', w / 2 - 0.45, 0, hz); c.pt('door', 0, 0, d / 2 + 0.6); },
  // a path along local z under arching mango trees; hedges on both sides. zone = the dark tunnel (a shadow band)
  treeTunnel(c) { const { K, o, root } = c, L = o.len || 10, w = o.w || 2.4, r = rng(o.seed || 41), lv = ['#2f6a3c', '#3f7a44', '#2a5a36', '#356b3e'], n = Math.max(2, Math.round(L / 1.8));
    for (let i = 0; i <= n; i++) { const z = -L / 2 + i * L / n;
      [-1, 1].forEach(s => { const x = s * (w / 2 + 0.4); K.cyl(0.16, 2.5, '#6b5a4a', x, 1.25, z, root).rotation.z = -s * 0.14; bl(K, 0.55, 0.5, 0.6, pick(r, lv), x + s * 0.1, 0.45, z + 0.5, root); bl(K, 1.1, 0.9, 1.2, pick(r, lv), s * (w / 2 + 0.6), 2.7, z, root); });
      bl(K, w * 0.75, 0.6, 1.2, pick(r, lv), 0, 3.15 + r() * 0.2, z, root); if (r() < 0.6) bl(K, 0.07, 0.09, 0.07, '#e8a64c', (r() - 0.5) * w * 0.8, 2.55, z + 0.3, root); }
    [-1, 1].forEach(s => c.col(s * (w / 2 + 0.5), 0, 0.6, L, 0, 2.4)); return { zone: { x: 0, z: 0, w, d: L, y0: 0, y1: 2.4 } }; },
  // a low grassy hill with trees (not walkable). o: w, d, h
  hillMound(c) { const { K, o, root } = c, w = o.w || 10, d = o.d || 8, h = o.h || 3.2, r = rng(o.seed || 51), lv = ['#2f5a3c', '#3a6a44', '#447a4c', '#2f6a3c'];
    bl(K, w / 2, h, d / 2, '#46663f', 0, 0, 0, root);
    for (let i = 0; i < Math.round(w * d / 9); i++) { const u = (r() - 0.5) * 1.6, v = (r() - 0.5) * 1.6; if (u * u + v * v > 0.8) continue; const y = h * Math.sqrt(Math.max(0, 1 - u * u - v * v));
      bl(K, 1.0 + r() * 0.7, 0.8 + r() * 0.4, 1.0 + r() * 0.7, pick(r, lv), u * w / 2, y + 0.5, v * d / 2, root); if (r() < 0.4) bl(K, 0.07, 0.09, 0.07, '#e8a64c', u * w / 2 + 0.5, y + 0.3, v * d / 2 + 0.6, root); }
    [[0.92, 0.39], [0.71, 0.71], [0.39, 0.92]].forEach(([a, b]) => c.col(0, 0, w * a, d * b, 0, h)); },
  // a wooden frame with hanging wind chimes across a path (posts at x = ±w/2). ring(t) makes them swing
  windChime(c) { const { K, o, root } = c, w = o.w || 2.4, Hh = o.h || 2.6, red = '#b8322a';
    [-1, 1].forEach(s => { K.cyl(0.09, Hh, red, s * w / 2, Hh / 2, 0, root); c.col(s * w / 2, 0, 0.22, 0.22, 0, Hh); });
    bx(K, w + 0.6, 0.14, 0.2, '#2e2024', 0, Hh, 0, root); bx(K, w + 0.2, 0.1, 0.16, red, 0, Hh - 0.35, 0, root);
    const ch = []; for (let i = 0; i < 7; i++) { const g = K.group(-w / 2 + 0.3 + i * (w - 0.6) / 6, Hh - 0.42, 0, root); g.userData.keep = true; K.cyl(0.004, 0.3, '#2e2024', 0, -0.15, 0, g).castShadow = false;
      K.cyl(0.03, 0.22, i % 2 ? '#c9a25a' : '#9fe3d0', 0, -0.41, 0, g); bx(K, 0.08, 0.16, 0.005, '#efe1c6', 0, -0.62, 0, g); ch.push(g); }
    let ringT = -99; c.pt('use', w / 2 + 0.45, 0, 0.5);
    return { ring(t) { ringT = t; }, update(t) { const k = Math.max(0.1, 1 - (t - ringT) / 3); ch.forEach((g, i) => { g.rotation.z = Math.sin(t * 6 + i) * 0.35 * k; g.rotation.x = Math.cos(t * 5 + i * 2) * 0.2 * k; }); } }; },
  // a hot-spring steam vent in the ground; setSteam('off'|'warn'|'on'); zone = the steam cloud that blocks sight
  steamVent(c) { const { THREE, K, o, root } = c, w = o.w || 1.0, zw = o.zw || 2.2, zd = o.zd || 2.2;
    bx(K, w + 0.2, 0.06, w + 0.2, '#6f6a62', 0, 0.03, 0, root); for (let i = -2; i <= 2; i++) bx(K, 0.07, 0.07, w, '#2e3236', i * w / 5, 0.04, 0, root);
    const pm = new THREE.SpriteMaterial({ map: softTex(THREE), color: '#e4ebef', transparent: true, opacity: 0, depthWrite: false }), q = rng(o.seed || 61), ps = [];
    for (let i = 0; i < 22; i++) { const m = puffSprite(THREE, pm); m.userData = { b: [(q() - 0.5) * zw * 0.75, 0.15 + q() * 1.3, (q() - 0.5) * zd * 0.75], s: (0.25 + q() * 0.3) * 2.8, ph: q() * 6 }; m.visible = false; root.add(m); ps.push(m); }
    let state = 'off', k = 0, lt = 0;
    return { zone: { x: 0, z: 0, w: zw, d: zd, y0: 0, y1: 1.8 }, setSteam(s) { state = s; }, get steam() { return state; },
      update(t) { const dt = Math.min(0.1, Math.max(0, t - lt)); lt = t; k += ((state === 'on' ? 1 : state === 'warn' ? 0.25 : 0) - k) * Math.min(1, dt * 4); pm.opacity = 0.42 * k;
        ps.forEach(m => { const u = m.userData; m.visible = k > 0.02; m.scale.setScalar(u.s * (0.4 + 0.6 * k) * (1 + Math.sin(t * 1.5 + u.ph) * 0.15)); m.position.set(u.b[0], u.b[1] * Math.max(0.3, k) + Math.sin(t * 0.8 + u.ph) * 0.1, u.b[2]); }); } }; },
  hotSpring(c) { const { K, o, root } = c, R = o.r || 2.0, r = rng(7);
    K.torus(R, 0.22, '#9d998f', 0, 0.14, 0, root).rotation.x = Math.PI / 2; K.mesh(K.G.circle, K.mat('#8fc6bf', { roughness: 0.25 }), R, R, 1, 0, 0.12, 0, root).rotation.x = -Math.PI / 2;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2 + r() * 0.3; bl(K, 0.3 + r() * 0.15, 0.22, 0.3, '#8d8478', Math.cos(a) * (R + 0.15), 0.2, Math.sin(a) * (R + 0.15), root); }
    mk(c.THREE, new c.THREE.PlaneGeometry(1.6, 0.4), signMat(c.THREE, 'HOT SPRING|#2F4A6B|#f6e7c8', 0.4), 0, 0.75, R + 0.5, root, false); bx(K, 0.06, 0.6, 0.06, '#5a3422', 0, 0.3, R + 0.48, root);
    c.col(0, 0, R * 1.7, R * 1.7, 0, 0.6); return { update: puffs(c, 0, 0.2, 0, 6, 2.6) }; },
  // the water-and-fire spring: a rocky pool with a small flame dancing on the water, a viewing deck on its +Z side. zone = firelight
  waterFire(c) { const { THREE, K, o, root } = c, R = o.r || 1.5, r = rng(9);
    K.mesh(K.G.circle, K.mat('#2f4f52', { roughness: 0.3 }), R, R, 1, 0, 0.05, 0, root).rotation.x = -Math.PI / 2;
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; bl(K, 0.35 + r() * 0.2, 0.3 + r() * 0.2, 0.3, pick(r, ['#5d5850', '#6f6a62', '#4e4a44']), Math.cos(a) * (R + 0.15), 0.2, Math.sin(a) * (R + 0.15), root); }
    const fl = [0, 1, 2].map(i => { const m = K.cone(0.16 - i * 0.04, 0.6 - i * 0.12, glow(THREE, ['#ff7a2c', '#ffb347', '#ffe9a8'][i], 2.4), (i - 1) * 0.08, 0.35, 0, root); m.castShadow = false; return m; });
    mk(THREE, uvBox(THREE, R * 2.4, 0.12, 1.6, 1.4, 1.4), tmat(THREE, 'planks'), 0, 0.06, R + 1.1, root);
    [-1, 1].forEach(s => bx(K, 0.08, 0.8, 1.6, '#6b4630', s * R * 1.2, 0.4, R + 1.1, root)); bx(K, R * 2.4, 0.08, 0.08, '#6b4630', 0, 0.8, R + 1.9, root);
    const L = new THREE.PointLight('#ff9a4a', o.light || 4, 8, 2); L.position.set(0, 0.8, 0); root.add(L); c.lights.push(L);
    c.col(0, 0, R * 1.9, R * 1.9, 0, 0.7); c.pt('fire', 0, 0.4, 0);
    return { zone: { x: 0, z: 0.6, w: R * 2 + 3, d: R * 2 + 3, y0: 0, y1: 2 }, update(t) { fl.forEach((m, i) => { m.scale.y = 1 + Math.sin(t * (7 + i * 3) + i) * 0.18; m.rotation.z = Math.sin(t * 5 + i) * 0.08; }); L.intensity = (o.light || 4) * (0.85 + Math.sin(t * 9) * 0.1); } }; },

  // ================= Golden Fort =================
  // a thick brick rampart along x with a grassy top and merlons on its +Z (outer) edge. o: len, t, h
  fortWall(c) { const { THREE, K, o, root } = c, L = o.len || 10, t = o.t || 3, h = o.h || 2.6;
    mk(THREE, uvBox(THREE, L, h, t, 1.2, 0.9), tmat(THREE, 'brick'), 0, h / 2, 0, root);
    mk(THREE, new THREE.PlaneGeometry(L, t), K.mat('#6f9a5a'), 0, h + 0.005, 0, root, false).rotation.x = -Math.PI / 2;
    const n = Math.max(2, Math.round(L / 1.2)); for (let i = 0; i < n; i++) bx(K, L / n * 0.55, 0.5, 0.4, '#b4583e', -L / 2 + (i + 0.5) * L / n, h + 0.25, t / 2 - 0.2, root);
    c.col(0, 0, L, t, 0, h + 0.5); },
  bastion(c) { const { THREE, K, o, root } = c, s = o.s || 5, h = o.h || 2.8;
    mk(THREE, uvBox(THREE, s, h, s, 1.2, 0.9), tmat(THREE, 'brick'), 0, h / 2, 0, root);
    mk(THREE, new THREE.PlaneGeometry(s, s), K.mat('#6f9a5a'), 0, h + 0.005, 0, root, false).rotation.x = -Math.PI / 2;
    [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([a, b]) => { for (let i = 0; i < 4; i++) { const u = -s / 2 + (i + 0.5) * s / 4; bx(K, a ? 0.4 : s / 4 * 0.55, 0.5, a ? s / 4 * 0.55 : 0.4, '#b4583e', a ? a * (s / 2 - 0.2) : u, h + 0.25, b ? b * (s / 2 - 0.2) : u, root); } });
    const cg = K.group(0, h, 0, root); K.rbox(1.2, 0.4, 0.7, 0.05, '#6b4630', 0, 0.3, 0, cg); [-1, 1].forEach(s2 => K.torus(0.28, 0.06, '#3e2c20', s2 * 0.4, 0.28, 0, cg).rotation.y = Math.PI / 2);
    const br = K.cyl(0.16, 1.6, '#3a3a3e', 0, 0.62, 0.5, cg); br.rotation.x = Math.PI / 2 - 0.15;
    c.col(0, 0, s, s, 0, h + 0.5); },
  // a moat segment (water you can't walk into): water, low stone banks (o.rims false = none), a few lily pads. o: w, d
  moat(c) { const { THREE, K, o, root } = c, w = o.w || 10, d = o.d || 3.5, r = rng(o.seed || 71);
    mk(THREE, new THREE.PlaneGeometry(w, d), K.mat('#2f5f66', { roughness: 0.25, metalness: 0.1 }), 0, 0.025, 0, root, false).rotation.x = -Math.PI / 2;
    if (o.rims !== false) [-1, 1].forEach(s => { bx(K, w + 0.3, 0.26, 0.15, '#8d8478', 0, 0.13, s * (d / 2 + 0.075), root); bx(K, 0.15, 0.26, d, '#8d8478', s * (w / 2 + 0.075), 0.13, 0, root); });
    for (let i = 0; i < Math.round(w * d / 6); i++) { const p = K.mesh(K.G.circle, '#4f7f55', 0.25, 0.25, 1, (r() - 0.5) * (w - 0.6), 0.035, (r() - 0.5) * (d - 0.6), root); p.rotation.x = -Math.PI / 2; p.castShadow = false; }
    c.col(0, 0, w, d, 0, 0.6); },
  // a brick gatehouse straddling a rampart (depth o.t along z) with an arched opening o.gap wide; put a cityGate in the opening
  gatehouse(c) { const { THREE, K, o, root } = c, w = o.w || 5.4, gap = o.gap || 2.2, h = o.h || 3.8, t = o.t || 3.2, sw = (w - gap) / 2, br = tmat(THREE, 'brick');
    [-1, 1].forEach(s => { mk(THREE, uvBox(THREE, sw, h, t, 1.2, 0.9), br, s * (gap / 2 + sw / 2), h / 2, 0, root); c.col(s * (gap / 2 + sw / 2), 0, sw, t, 0, h); });
    mk(THREE, uvBox(THREE, gap, h - 2.7, t, 1.2, 0.9), br, 0, 2.7 + (h - 2.7) / 2, 0, root); c.col(0, 0, gap, t, 2.7, h);
    [1, -1].forEach(s => { const a = K.torus(gap / 2, 0.12, '#cdb896', 0, 1.6, s * (t / 2 + 0.02), root, Math.PI); a.castShadow = false; });
    K.rbox(w + 0.3, 0.3, t + 0.3, 0.04, '#8d8478', 0, h + 0.15, 0, root); for (let i = 0; i < 5; i++) bx(K, 0.6, 0.45, 0.5, '#b4583e', -w / 2 + 0.5 + i * (w - 1) / 4, h + 0.52, t / 2 - 0.1, root);
    const pl = K.mat('#2e2024'), sm = signMat(THREE, o.sign || 'GOLDEN FORT|#2e2024|#f2c14e', 0.7); mk(THREE, new THREE.BoxGeometry(2.4, 0.5, 0.08), [pl, pl, pl, pl, sm, sm], 0, 3.3, t / 2 + 0.06, root);
    [-1, 1].forEach(s => hangLantern(c, s * (gap / 2 + 0.45), 2.6, t / 2 + 0.3, '#d9503f', 0)); c.pt('front', 0, 0, t / 2 + 0.8); c.pt('inside', 0, 0, -t / 2 - 0.8); },
  // M1: a pressure platform that only a Giant cat is heavy enough to press. setDown(0..1). points pad, use
  pressPlatform(c) { const { THREE, K, o, root } = c, s = o.s || 1.8, warn = tmat(THREE, 'warn');
    bx(K, s + 0.5, 0.12, s + 0.5, '#3a3a3e', 0, 0.06, 0, root);
    const plate = K.group(0, 0, 0, root); mk(THREE, uvBox(THREE, s, 0.14, s, 0.6, 0.6), warn, 0, 0.19, 0, plate);
    [-1, 1].forEach(a => [-1, 1].forEach(b => { bx(K, 0.16, 1.6, 0.16, '#4b4f55', a * (s / 2 + 0.2), 0.8, b * (s / 2 + 0.2), root); c.col(a * (s / 2 + 0.2), b * (s / 2 + 0.2), 0.2, 0.2, 0, 1.6); }));
    bx(K, s + 0.6, 0.16, 0.16, '#4b4f55', 0, 1.6, -s / 2 - 0.2, root);
    const dial = K.group(0, 1.25, -s / 2 - 0.3, root); K.cyl(0.24, 0.05, '#e9e1d2', 0, 0, 0, dial).rotation.x = Math.PI / 2; const needle = bx(K, 0.03, 0.2, 0.02, '#c9452f', 0, 0.08, 0.04, dial);
    mk(THREE, new THREE.PlaneGeometry(1.2, 0.26), signMat(THREE, 'HEAVY ONLY|#2e2024|#f2c14e', 0.4), 0, 1.9, -s / 2 - 0.2, root, false);
    c.pt('pad', 0, 0.26, 0); c.pt('use', 0, 0, s / 2 + 0.6);
    return { setDown(k) { k = Math.min(1, Math.max(0, k)); plate.position.y = -0.12 * k; needle.parent.rotation.z = -k * 2.4; } }; },
  // M2: a gearbox with a tiny hatch at the bottom of its front; setOn(true) spins the gears. points hatch, use
  gearbox(c) { const { K, o, root } = c, w = 1.6, h = 1.5, d = 1.1;
    K.rbox(w, h, d, 0.05, '#6b5a4a', 0, h / 2, 0, root); bx(K, 0.32, 0.24, 0.04, '#1a1412', 0.4, 0.12, d / 2 + 0.01, root);
    const gears = [[-0.35, 0.95, 0.32], [0.3, 0.75, 0.24], [0.25, 1.2, 0.16]].map(([x, y, r]) => { const g = K.group(x, y, d / 2 + 0.03, root); K.torus(r, 0.04, '#c9a25a', 0, 0, 0, g); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; bx(K, 0.07, 0.07, 0.04, '#c9a25a', Math.cos(a) * (r + 0.05), Math.sin(a) * (r + 0.05), 0, g); } bx(K, r * 2, 0.04, 0.03, '#a8854a', 0, 0, 0, g); return g; });
    let on = false, lt = 0; c.pt('hatch', 0.4, 0, d / 2 + 0.4); c.pt('use', 0.4, 0, d / 2 + 0.4); c.col(0, 0, w, d, 0, h);
    return { setOn(v) { on = !!v; }, get on() { return on; }, update(t) { const dt = Math.min(0.1, Math.max(0, t - lt)); lt = t; if (on) gears.forEach((g, i) => { g.rotation.z += (i % 2 ? -1 : 1) * dt * (1.5 + i * 0.6); }); } }; },
  // M3: the wind console: a big dial and three flags. setActive(on), setDir(0..1). point use
  windConsole(c) { const { THREE, K, o, root } = c;
    K.rbox(1.2, 0.9, 0.6, 0.05, '#3a3a3e', 0, 0.45, 0, root); const scr = K.rbox(0.9, 0.36, 0.06, 0.02, glow(THREE, '#8fe0cf', 0.2), 0, 0.98, 0.1, root); scr.rotation.x = -0.4;
    const dial = K.group(0, 1.5, -0.05, root); K.cyl(0.34, 0.06, '#e9e1d2', 0, 0, 0, dial).rotation.x = Math.PI / 2; const nd = K.group(0, 0, 0.05, dial); bx(K, 0.04, 0.3, 0.03, '#c9452f', 0, 0.13, 0, nd);
    bx(K, 0.08, 0.7, 0.08, '#3a3a3e', 0, 1.1, -0.1, root);
    const flags = [-0.5, 0, 0.5].map((x, i) => { K.cyl(0.02, 2.2, '#3e2c20', x, 1.1, -0.35, root); const g = K.group(x, 2.0, -0.35, root); bx(K, 0.42, 0.18, 0.01, ['#efe6d6', '#9c3b2a', '#5E8584'][i], 0.21, 0, 0, g); return g; });
    c.pt('use', 0, 0, 0.75); c.col(0, 0, 1.3, 0.8, 0, 1.2);
    return { setActive(on) { scr.material = glow(THREE, '#8fe0cf', on ? 1.6 : 0.2); }, setDir(k) { nd.rotation.z = (0.5 - k) * 2.4; flags.forEach(g => { g.rotation.y = (k - 0.5) * 2.6; }); }, update(t) { flags.forEach((g, i) => { g.rotation.x = Math.sin(t * 4 + i) * 0.1; }); } }; },
  // phase-1 mirror panel (no collider: the level moves it and its blocker). Mirrors on its ±X faces
  mirrorPanel(c) { const { THREE, K, root } = c, mm = new THREE.MeshStandardMaterial({ color: '#d6e2e8', metalness: 0.9, roughness: 0.08 });
    K.rbox(0.22, 2.1, 2.5, 0.04, '#8a6a50', 0, 1.15, 0, root); [-1, 1].forEach(s => { const m = mk(THREE, new THREE.PlaneGeometry(2.2, 1.8), mm, s * 0.115, 1.2, 0, root, false); m.rotation.y = s * Math.PI / 2; });
    [-1, 1].forEach(s => K.rbox(0.6, 0.12, 0.22, 0.03, '#5a3422', 0, 0.06, s * 1.1, root)); bl(K, 0.08, 0.08, 0.08, '#c9a25a', 0, 2.25, 0, root); },
  // the final can under a glass dome on a pedestal, three lock lamps on a front plate. setLock(i, open), setOpen(0..1). dyn door = a low barrier ring
  glassDome(c) { const { THREE, K, o, root } = c, R = o.r || 1.0;
    K.cyl(1.0, 0.8, '#9d998f', 0, 0.4, 0, root); K.cyl(1.1, 0.1, '#c9a25a', 0, 0.82, 0, root);
    const dome = K.group(0, 0.86, 0, root), gm = new THREE.MeshStandardMaterial({ color: '#d8f0f4', transparent: true, opacity: 0.25, roughness: 0.05, metalness: 0.4, side: THREE.DoubleSide, depthWrite: false });
    dome.add(new THREE.Mesh(new THREE.SphereGeometry(R * 0.9, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), gm)); K.torus(R * 0.9, 0.04, '#c9a25a', 0, 0, 0, dome).rotation.x = Math.PI / 2; bl(K, 0.08, 0.1, 0.08, '#f2c14e', 0, R * 0.9, 0, dome);
    bx(K, 1.4, 0.5, 0.08, '#3a3a3e', 0, 0.45, 1.0, root);
    const locks = [-0.45, 0, 0.45].map(x => { const m = bl(K, 0.11, 0.11, 0.06, glow(THREE, '#e8604c', 1.4), x, 0.47, 1.05, root); m.castShadow = false; return m; });
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; K.cyl(0.05, 0.6, '#c9a25a', Math.cos(a) * 1.5, 0.3, Math.sin(a) * 1.5, root); }
    K.torus(1.5, 0.03, '#c9a25a', 0, 0.58, 0, root).rotation.x = Math.PI / 2;
    c.pt('can', 0, 0.87, 0); c.pt('front', 0, 0, 1.9); c.col(0, 0, 2.0, 2.0, 0, 0.82);
    return { setLock(i, open) { if (locks[i]) locks[i].material = glow(THREE, open ? '#7fe3a0' : '#e8604c', 1.4); }, setOpen(k) { dome.position.y = 0.86 + Math.min(1, Math.max(0, k)) * 1.7; },
      dyn: { door: { x: 0, z: 0, w: 3.2, d: 3.2, y0: 0, y1: 0.6 } } }; },
  cannon(c) { const { K, root } = c; K.rbox(1.3, 0.45, 0.8, 0.05, '#6b4630', 0, 0.42, 0, root); [-1, 1].forEach(s => { K.torus(0.32, 0.07, '#3e2c20', s * 0.5, 0.33, 0.45, root); K.torus(0.32, 0.07, '#3e2c20', s * 0.5, 0.33, -0.45, root); });
    const b = K.cyl(0.18, 1.8, '#2e2f33', 0, 0.82, 0.3, root); b.rotation.x = Math.PI / 2 - 0.12; K.torus(0.2, 0.05, '#2e2f33', 0, 0.8, 1.15, root);
    c.col(0, 0, 1.6, 1.4, 0, 1.0); }
});
