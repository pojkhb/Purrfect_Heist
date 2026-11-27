## 01a — 模型檔 1/3：kit.js（直接照抄）

不用附圖。

````
Create the file src/game/models/kit.js with EXACTLY the code below. Do not change, shorten, reformat or "improve" it. It contains the shared helpers, the renderer and lighting setup, and the props (can, cardboard box, fishbone, Cat Seam stitch). Make sure the npm package "three" is installed. Don't build anything else yet. Reply only with "kit.js created", plus any import or syntax error you see.

```js
/* Purrfect Heist models, part 1/3: kit.js — shared helpers, renderer/lighting setup and props.
   Style: glossy soft-vinyl collectible toys with a dark cartoon outline. Smooth surfaces, NO fur, NO fuzzy textures.
   Works with npm "three" (latest) and three r128+. Every model faces +X, 1 unit = 1 m, feet at y = 0.
   Exports: kit, sstep, setupRenderer, makeStudioEnvironment, addCuteLights, createCan, createBox, createFishbone, createStitch.
   Usage:
     import * as THREE from 'three';
     setupRenderer(THREE, renderer); scene.environment = makeStudioEnvironment(THREE, renderer); addCuteLights(THREE, scene);
     const K = kit(THREE); K.rbox(w, h, d, radius, '#color', x, y, z, parent)  // smooth rounded box for furniture
*/
/* ---------------- shared kit ---------------- */
const KITS = new WeakMap();
export function kit(THREE) {
  if (KITS.has(THREE)) return KITS.get(THREE);
  const K = { THREE };
  const matCache = {};
  // glossy soft-vinyl (main look). opts can override roughness, clearcoat, emissive, transparent, opacity...
  K.vinyl = (color, opts) => new THREE.MeshPhysicalMaterial(Object.assign(
    { color, roughness: 0.38, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.28 }, opts || {}));
  K.mat = (color, opts) => {
    if (typeof color !== 'string') return color;
    const k = color + JSON.stringify(opts || {});
    return matCache[k] || (matCache[k] = K.vinyl(color, opts));
  };
  K.matte = (color, opts) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.85, metalness: 0 }, opts || {}));
  K.basic = (color, opacity, additive) => new THREE.MeshBasicMaterial({
    color, transparent: opacity != null && opacity < 1, opacity: opacity == null ? 1 : opacity,
    depthWrite: !(opacity != null && opacity < 1), side: THREE.DoubleSide,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
  K.lineMat = new THREE.MeshBasicMaterial({ color: 0x2b1b2e, side: THREE.BackSide });
  K.eyeMat = new THREE.MeshPhysicalMaterial({ color: 0x1c1228, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04 });
  K.white = new THREE.MeshBasicMaterial({ color: 0xffffff });
  K.G = {
    sphere: new THREE.SphereGeometry(1, 32, 24), sphereLo: new THREE.SphereGeometry(1, 16, 12),
    cyl: new THREE.CylinderGeometry(1, 1, 1, 24), cone: new THREE.ConeGeometry(1, 1, 24), box: new THREE.BoxGeometry(1, 1, 1),
    circle: new THREE.CircleGeometry(1, 40), ring: new THREE.RingGeometry(0.9, 1, 48)
  };
  K.group = (x, y, z, parent) => { const g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); if (parent) parent.add(g); return g; };
  K.mesh = (geo, mat, sx, sy, sz, x, y, z, parent) => {
    const m = new THREE.Mesh(geo, K.mat(mat)); m.scale.set(sx, sy, sz); m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = true; m.receiveShadow = true; if (parent) parent.add(m); return m;
  };
  K.ball = (rx, ry, rz, mat, x, y, z, p) => K.mesh(K.G.sphere, mat, rx, ry, rz, x, y, z, p);
  K.cyl = (r, h, mat, x, y, z, p) => K.mesh(K.G.cyl, mat, r, h, r, x, y, z, p);
  K.cone = (r, h, mat, x, y, z, p) => K.mesh(K.G.cone, mat, r, h, r, x, y, z, p);
  K.torus = (R, r, mat, x, y, z, p, arc) => K.mesh(new THREE.TorusGeometry(R, r, 10, 28, arc || Math.PI * 2), mat, 1, 1, 1, x, y, z, p);
  // rounded box (true size, so it can be outlined by scaling)
  const rbCache = {};
  // smooth rounded box: a subdivided box whose vertices are pushed onto rounded corners (smooth normals, no facets)
  K.rbGeo = (w, h, d, r) => {
    const key = [w, h, d, r].map(v => v.toFixed(3)).join('|');
    if (rbCache[key]) return rbCache[key];
    const rr = Math.max(0.002, Math.min(r, w * 0.49, h * 0.49, d * 0.49)), seg = 8;
    const g = new THREE.BoxGeometry(w, h, d, seg, seg, seg), p = g.attributes.position, n = g.attributes.normal;
    const ix = w / 2 - rr, iy = h / 2 - rr, iz = d / 2 - rr, v = new THREE.Vector3(), c = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.set(p.getX(i), p.getY(i), p.getZ(i));
      c.set(Math.max(-ix, Math.min(ix, v.x)), Math.max(-iy, Math.min(iy, v.y)), Math.max(-iz, Math.min(iz, v.z)));
      v.sub(c); if (v.lengthSq() < 1e-12) v.set(n.getX(i), n.getY(i), n.getZ(i)); v.normalize();
      n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, c.x + v.x * rr, c.y + v.y * rr, c.z + v.z * rr);
    }
    p.needsUpdate = true; n.needsUpdate = true;
    return (rbCache[key] = g);
  };
  K.rbox = (w, h, d, r, mat, x, y, z, p) => K.mesh(K.rbGeo(w, h, d, r), mat, 1, 1, 1, x, y, z, p);
  // outline for convex, centered shapes: a dark back-face shell slightly bigger than the mesh
  K.outline = (m, t) => {
    t = t == null ? 0.012 : t;
    m.geometry.computeBoundingBox();
    const bb = m.geometry.boundingBox, sx = (bb.max.x - bb.min.x) * m.scale.x, sy = (bb.max.y - bb.min.y) * m.scale.y, sz = (bb.max.z - bb.min.z) * m.scale.z;
    const h = new THREE.Mesh(m.geometry, K.lineMat);
    h.scale.set((sx + 2 * t) / Math.max(sx, 1e-4), (sy + 2 * t) / Math.max(sy, 1e-4), (sz + 2 * t) / Math.max(sz, 1e-4));
    h.castShadow = false; m.add(h); return h;
  };
  // outline by pushing vertices along their normals (for organic shapes built at true size)
  K.hullGeo = (geo, w) => {
    const g = geo.clone(), p = g.attributes.position, n = g.attributes.normal;
    for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + n.getX(i) * w, p.getY(i) + n.getY(i) * w, p.getZ(i) + n.getZ(i) * w);
    if (g.attributes.color) g.deleteAttribute('color');
    return g;
  };
  // floating icon over a dog's head: '?' yellow diamond or '!' red triangle (canvas sprite)
  K.iconTex = {};
  K.icon = (kind) => {
    if (!K.iconTex[kind]) {
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
      x.lineJoin = 'round'; x.lineWidth = 10; x.strokeStyle = '#2b1b2e';
      x.fillStyle = kind === '!' ? '#ef5d50' : kind === 'z' ? '#8fc3b4' : '#ffd23f';
      x.beginPath();
      if (kind === '!') { x.moveTo(64, 10); x.lineTo(120, 112); x.lineTo(8, 112); }
      else if (kind === 'z') { x.arc(64, 64, 52, 0, Math.PI * 2); }
      else { x.moveTo(64, 8); x.lineTo(120, 64); x.lineTo(64, 120); x.lineTo(8, 64); }
      x.closePath(); x.fill(); x.stroke();
      x.fillStyle = kind === '!' ? '#fff' : '#2b1b2e'; x.font = 'bold 64px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(kind === 'z' ? 'z' : kind, 64, kind === '!' ? 76 : 68);
      const t = new THREE.CanvasTexture(c); if ('colorSpace' in t && THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace;
      K.iconTex[kind] = t;
    }
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: K.iconTex[kind], depthTest: false, transparent: true }));
    s.scale.set(0.38, 0.38, 1); s.renderOrder = 10; return s;
  };
  KITS.set(THREE, K);
  return K;
}
export const sstep = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ---------------- renderer and lighting helpers ---------------- */
export function setupRenderer(THREE, renderer) {
  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping || THREE.ACESFilmicToneMapping;   // Neutral keeps pastel colors from going grey
  renderer.toneMappingExposure = THREE.NeutralToneMapping ? 1.0 : 1.15;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
}
// Soft studio reflections so the clearcoat looks like glossy vinyl (no external files).
export function makeStudioEnvironment(THREE, renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(10, 32, 16), col = [], top = new THREE.Color('#fff6ea'), bot = new THREE.Color('#c9b7dc'), c = new THREE.Color();
  for (let i = 0; i < geo.attributes.position.count; i++) { const k = sstep(-6, 8, geo.attributes.position.getY(i)); c.copy(bot).lerp(top, k); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const panel = (w, h, x, y, z, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); sc.add(m); };
  panel(6, 4, 3, 7, 4, 2.2);    // key softbox (top front)
  panel(4, 6, -6, 3, -3, 1.2);  // rim softbox (back)
  panel(5, 3, 6, 1, -5, 0.9);   // fill
  const pm = new THREE.PMREMGenerator(renderer), tex = pm.fromScene(sc, 0.04).texture; pm.dispose();
  return tex;
}
// Recommended light rig for scenes using these models (call once; returns the lights).
export function addCuteLights(THREE, scene, opts) {
  opts = opts || {};
  const hemi = new THREE.HemisphereLight(opts.sky || '#fff4e6', opts.ground || '#b9a3c9', opts.hemi == null ? 0.9 : opts.hemi);
  const sun = new THREE.DirectionalLight(opts.sun || '#fff1dc', opts.sunI == null ? 1.6 : opts.sunI);
  sun.position.set(6, 10, 4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.03; sun.shadow.radius = 4;
  const rim = new THREE.DirectionalLight(opts.rim || '#cfe6ff', 0.6); rim.position.set(-6, 4, -6);
  scene.add(hemi, sun, sun.target, rim);
  return { hemi, sun, rim };
}

/* ---------------- props ---------------- */
// Main can: glossy tin with a colored label band, a white label dot and a pull tab.
export function createCan(THREE, labelColor) {
  const K = kit(THREE), g = K.group();
  const tin = K.vinyl('#dfe6ec', { metalness: 0.55, roughness: 0.25, clearcoat: 0.8 });
  K.cyl(0.13, 0.2, tin, 0, 0.1, 0, g);
  K.cyl(0.1335, 0.11, K.mat(labelColor || '#3fa9e0'), 0, 0.1, 0, g);
  K.ball(0.05, 0.036, 0.02, '#ffffff', 0.128, 0.1, 0, g);
  K.cyl(0.11, 0.012, tin, 0, 0.206, 0, g);
  K.torus(0.035, 0.01, tin, 0.03, 0.214, 0, g).rotation.x = Math.PI / 2;
  return g;
}
// Cardboard box (matte cardboard, slightly crooked flaps). opts.safe adds a cream fishbone print; opts.finish adds a yellow ring.
export function createBox(THREE, opts) {
  opts = opts || {};
  const K = kit(THREE), g = K.group(), CB = K.matte('#d6a066'), CD = K.matte('#bf8752'), IN = K.matte('#6b4a2c');
  K.rbox(0.86, 0.5, 0.05, 0.015, CB, 0, 0.25, 0.405, g); K.rbox(0.86, 0.5, 0.05, 0.015, CB, 0, 0.25, -0.405, g);
  K.rbox(0.05, 0.5, 0.8, 0.015, CB, 0.405, 0.25, 0, g); K.rbox(0.05, 0.5, 0.8, 0.015, CB, -0.405, 0.25, 0, g);
  K.mesh(K.G.box, IN, 0.8, 0.03, 0.8, 0, 0.02, 0, g);
  const lids = [1, -1].map(s => { const l = K.group(0, 0.5, s * 0.4, g); const m = K.rbox(0.86, 0.03, 0.4, 0.01, CD, 0, 0, -s * 0.2, l); m.rotation.y = s * 0.04; l.rotation.x = s * 0.5; return l; });
  if (opts.safe) [0.433, -0.433].forEach(z => { const f = createFishbone(THREE, K.basic('#fff6e3'), 0.6); f.position.set(0, 0.27, z); g.add(f); });
  if (opts.finish) { const r = new THREE.Mesh(K.G.ring, K.basic('#ffd23f', 0.75)); r.rotation.x = -Math.PI / 2; r.position.y = 0.02; r.scale.set(0.85, 0.85, 1); g.add(r); }
  return { root: g, lids, setOpen(k) { lids.forEach((l, i) => { l.rotation.x = (i ? -1 : 1) * (0.5 + k * 1.2); }); } };
}
// Fishbone shape (flat, in the XY plane): spine, 3 ribs, head, tail fin.
export function createFishbone(THREE, mat, s) {
  const K = kit(THREE), g = K.group(); s = s || 1; mat = mat || K.mat('#fff1dc');
  K.rbox(0.5 * s, 0.05 * s, 0.05 * s, 0.02 * s, mat, 0, 0, 0, g);
  [-0.14, 0, 0.14].forEach(dx => K.rbox(0.05 * s, 0.24 * s, 0.05 * s, 0.02 * s, mat, dx * s, 0, 0, g));
  K.ball(0.08 * s, 0.075 * s, 0.05 * s, mat, -0.3 * s, 0, 0, g);
  const f1 = K.rbox(0.17 * s, 0.05 * s, 0.05 * s, 0.02 * s, mat, 0.3 * s, 0.05 * s, 0, g); f1.rotation.z = 0.7;
  const f2 = K.rbox(0.17 * s, 0.05 * s, 0.05 * s, 0.02 * s, mat, 0.3 * s, -0.05 * s, 0, g); f2.rotation.z = -0.7;
  g.traverse(m => { if (m.isMesh) { m.castShadow = false; m.receiveShadow = false; } });
  return g;
}
// Cat Seam stitch: a floating cream fishbone bobbing over a rotating mint dashed ring. update(t) animates it.
export function createStitch(THREE) {
  const K = kit(THREE), root = K.group();
  const fb = createFishbone(THREE, K.vinyl('#fff1dc', { emissive: '#3a3020', emissiveIntensity: 0.25 }), 0.9); fb.position.y = 0.55; root.add(fb);
  const ring = K.group(0, 0.02, 0, root), dm = K.basic('#86E0C2', 0.9);
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, d = new THREE.Mesh(K.G.box, dm); d.scale.set(0.16, 0.012, 0.045); d.position.set(Math.cos(a) * 0.55, 0, Math.sin(a) * 0.55); d.rotation.y = -a + Math.PI / 2; ring.add(d); }
  return { root, fishbone: fb, ring, update(t) { fb.position.y = 0.55 + Math.sin(t * 2.2) * 0.06; fb.rotation.y = t * 0.8; ring.rotation.y = t * 0.4; } };
}
```
````
