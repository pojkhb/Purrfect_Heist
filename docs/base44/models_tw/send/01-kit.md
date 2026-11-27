## 01-kit：src/game/models/kit.js（直接照抄）

不用附圖。

把下面 ```` 框裡的英文整段貼給 Base44（約 14KB）。

````
Create the file src/game/models/kit.js with EXACTLY the code below. Do not change, shorten, reformat or "improve" it. It contains the shared helpers, the storybook look (renderer settings and lights) and the props (flavor can, cardboard box, fishbone mark, Cat Seam anchor, tape seal, towel). Make sure the npm package "three" is installed. Don't build anything else yet. Reply only with "kit.js created", plus any import or syntax error you see.

```js
/* Purrfect Heist: Midnight Bites of Taiwan — models part 1/4: kit.js
   Shared helpers, the storybook look (renderer, lights) and props.
   Look: matte painterly storybook 3D. Soft fur-like sheen, warm amber light, teal shadows. No glossy plastic, no wet reflections.
   Works with npm "three" r150+. 1 unit = 1 m. Characters stand on y = 0 and FACE +Z.
   Place a character: root.position.set(x, 0, z); root.rotation.y = Math.atan2(dirX, dirZ).
   Exports: kit, sstep, setupStoryLook, setupRenderer, makeStoryEnvironment, addStoryLights,
            createCan, createBox, createFishbone, createAnchor, createTapeSeal, createTowel
*/
const KITS = new WeakMap();
export const sstep = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

export function kit(THREE) {
  if (KITS.has(THREE)) return KITS.get(THREE);
  const K = { THREE }, cache = {};
  // fur: matte with a soft velvety sheen (reads as short fur without any fur shader)
  K.fur = (color, o) => new THREE.MeshPhysicalMaterial(Object.assign({ color, roughness: 0.85, metalness: 0, sheen: 0.6, sheenRoughness: 0.7, sheenColor: new THREE.Color('#fff1dc') }, o || {}));
  K.furV = o => K.fur('#ffffff', Object.assign({ vertexColors: true }, o || {}));
  K.matte = (color, o) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.82, metalness: 0 }, o || {}));
  K.cloth = (color, o) => K.fur(color, Object.assign({ roughness: 0.92, sheen: 0.35 }, o || {}));
  K.brass = (color, o) => new THREE.MeshStandardMaterial(Object.assign({ color: color || '#b8914a', roughness: 0.48, metalness: 0.55 }, o || {}));
  K.mat = (c, o) => { if (typeof c !== 'string') return c; const k = c + JSON.stringify(o || {}); return cache[k] || (cache[k] = K.matte(c, o)); };
  K.basic = (color, opacity, additive) => new THREE.MeshBasicMaterial({ color, transparent: opacity != null && opacity < 1, opacity: opacity == null ? 1 : opacity,
    depthWrite: !(opacity != null && opacity < 1), side: THREE.DoubleSide, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });
  K.glow = (color, i) => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: i == null ? 1.2 : i, roughness: 0.6 });
  K.ink = new THREE.MeshBasicMaterial({ color: 0x2e2024 });
  K.white = new THREE.MeshBasicMaterial({ color: 0xffffff });
  K.G = { sphere: new THREE.SphereGeometry(1, 32, 24), sphereLo: new THREE.SphereGeometry(1, 14, 10), cyl: new THREE.CylinderGeometry(1, 1, 1, 24),
    tuft: new THREE.LatheGeometry([[.001, -.5], [.55, -.38], [.8, -.15], [.72, .1], [.45, .3], [.18, .45], [.001, .5]].map(q => new THREE.Vector2(q[0], q[1])), 12),
    cone: new THREE.ConeGeometry(1, 1, 20), box: new THREE.BoxGeometry(1, 1, 1), circle: new THREE.CircleGeometry(1, 40), ring: new THREE.RingGeometry(0.9, 1, 48) };
  K.group = (x, y, z, p) => { const g = new THREE.Group(); g.position.set(x || 0, y || 0, z || 0); if (p) p.add(g); return g; };
  K.mesh = (geo, mat, sx, sy, sz, x, y, z, p) => { const m = new THREE.Mesh(geo, K.mat(mat)); m.scale.set(sx, sy, sz); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = true; if (p) p.add(m); return m; };
  K.ball = (rx, ry, rz, mat, x, y, z, p) => K.mesh(K.G.sphere, mat, rx, ry, rz, x, y, z, p);
  K.cyl = (r, h, mat, x, y, z, p) => K.mesh(K.G.cyl, mat, r, h, r, x, y, z, p);
  K.cone = (r, h, mat, x, y, z, p) => K.mesh(K.G.cone, mat, r, h, r, x, y, z, p);
  K.torus = (R, r, mat, x, y, z, p, arc) => K.mesh(new THREE.TorusGeometry(R, r, 10, 28, arc || Math.PI * 2), mat, 1, 1, 1, x, y, z, p);
  const rb = {};
  // smooth rounded box (subdivided box pushed onto rounded corners; smooth normals)
  K.rbGeo = (w, h, d, r) => {
    const key = [w, h, d, r].map(v => v.toFixed(3)).join('|'); if (rb[key]) return rb[key];
    const rr = Math.max(0.002, Math.min(r, w * 0.49, h * 0.49, d * 0.49)), g = new THREE.BoxGeometry(w, h, d, 8, 8, 8), p = g.attributes.position, n = g.attributes.normal;
    const ix = w / 2 - rr, iy = h / 2 - rr, iz = d / 2 - rr, v = new THREE.Vector3(), c = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.set(p.getX(i), p.getY(i), p.getZ(i)); c.set(Math.max(-ix, Math.min(ix, v.x)), Math.max(-iy, Math.min(iy, v.y)), Math.max(-iz, Math.min(iz, v.z)));
      v.sub(c); if (v.lengthSq() < 1e-12) v.set(n.getX(i), n.getY(i), n.getZ(i)); v.normalize(); n.setXYZ(i, v.x, v.y, v.z); p.setXYZ(i, c.x + v.x * rr, c.y + v.y * rr, c.z + v.z * rr);
    }
    return (rb[key] = g);
  };
  K.rbox = (w, h, d, r, mat, x, y, z, p) => K.mesh(K.rbGeo(w, h, d, r), mat, 1, 1, 1, x, y, z, p);
  // vertex paint helper: fn(x, y, z, color) sets the color of each vertex
  K.paint = (geo, fn) => { const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) { fn(p.getX(i), p.getY(i), p.getZ(i), c); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); return geo; };
  K.lathe = (pts, n) => new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), n || 32);
  // soft painterly color drift (low frequency, never grainy)
  K.drift = (x, y, z) => (Math.sin(x * 23 + z * 7) + Math.sin(y * 19 - z * 13) + Math.sin(z * 17 + x * 5)) / 3;
  // small fur tuft: a soft teardrop lobe (silhouette tufts instead of fur)
  K.tuft = (mat, len, r, x, y, z, rx, rz, p) => { const m = K.mesh(K.G.tuft, mat, r, len, r * 0.8, x, y, z, p); m.rotation.set(rx || 0, 0, rz || 0); m.castShadow = false; return m; };
  // floating icon sprite: '?' yellow diamond, '!' red triangle, 'z' sleep bubble, 'shield' immunity
  K.iconTex = {};
  K.icon = kind => {
    if (!K.iconTex[kind]) {
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
      x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = '#2e2024';
      x.fillStyle = kind === '!' ? '#e8604c' : kind === 'z' ? '#8fc3b4' : kind === 'shield' ? '#7fc6d6' : '#f5c84a';
      x.beginPath();
      if (kind === '!') { x.moveTo(64, 10); x.lineTo(120, 112); x.lineTo(8, 112); }
      else if (kind === 'z') x.arc(64, 64, 52, 0, Math.PI * 2);
      else if (kind === 'shield') { x.moveTo(64, 10); x.lineTo(112, 28); x.quadraticCurveTo(110, 92, 64, 120); x.quadraticCurveTo(18, 92, 16, 28); }
      else { x.moveTo(64, 8); x.lineTo(120, 64); x.lineTo(64, 120); x.lineTo(8, 64); }
      x.closePath(); x.fill(); x.stroke();
      x.fillStyle = kind === '!' ? '#fff' : '#2e2024'; x.font = 'bold 62px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
      if (kind !== 'shield') x.fillText(kind, 64, kind === '!' ? 76 : 68);
      const t = new THREE.CanvasTexture(c); if (THREE.SRGBColorSpace) t.colorSpace = THREE.SRGBColorSpace; K.iconTex[kind] = t;
    }
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: K.iconTex[kind], depthTest: false, transparent: true })); s.scale.set(0.3, 0.3, 1); s.renderOrder = 10; return s;
  };
  KITS.set(THREE, K);
  return K;
}

/* ---------------- storybook look ---------------- */
export function setupRenderer(THREE, renderer) {
  if ('outputColorSpace' in renderer && THREE.SRGBColorSpace) renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping || THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = THREE.NeutralToneMapping ? 1.0 : 1.1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
}
// soft warm-top / teal-bottom ambient reflections (no external files)
export function makeStoryEnvironment(THREE, renderer) {
  const sc = new THREE.Scene(), geo = new THREE.SphereGeometry(10, 32, 16), col = [], top = new THREE.Color('#fff0d8'), bot = new THREE.Color('#5f9e98'), c = new THREE.Color();
  for (let i = 0; i < geo.attributes.position.count; i++) { c.copy(bot).lerp(top, sstep(-6, 7, geo.attributes.position.getY(i))); col.push(c.r, c.g, c.b); }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  sc.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const pm = new THREE.PMREMGenerator(renderer), tex = pm.fromScene(sc, 0.04).texture; pm.dispose(); return tex;
}
// warm amber key light, teal shadow fill and a cool rim (call once; returns the lights)
export function addStoryLights(THREE, scene, o) {
  o = o || {};
  const hemi = new THREE.HemisphereLight(o.sky || '#ffe8c8', o.ground || '#7fa49c', o.hemi == null ? 0.8 : o.hemi);
  const sun = new THREE.DirectionalLight(o.sun || '#ffd9a6', o.sunI == null ? 1.7 : o.sunI);
  sun.position.set(5, 9, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
  const rim = new THREE.DirectionalLight(o.rim || '#a8e0da', 0.55); rim.position.set(-5, 4, -7);
  scene.add(hemi, sun, sun.target, rim);
  return { hemi, sun, rim };
}
// one call: renderer settings + ambient environment + lights
export function setupStoryLook(THREE, renderer, scene, o) {
  setupRenderer(THREE, renderer); scene.environment = makeStoryEnvironment(THREE, renderer);
  if ('environmentIntensity' in scene) scene.environmentIntensity = 0.55;
  return addStoryLights(THREE, scene, o);
}

/* ---------------- props ---------------- */
// Fishbone mark (flat, XY plane, faces +Z): spine, 3 ribs, head, tail fin
export function createFishbone(THREE, mat, s) {
  const K = kit(THREE), g = K.group(); s = s || 1; mat = K.mat(mat || '#fff1dc');
  K.rbox(0.5 * s, 0.05 * s, 0.04 * s, 0.02 * s, mat, 0, 0, 0, g);
  [-0.14, 0, 0.14].forEach(dx => K.rbox(0.05 * s, 0.24 * s, 0.04 * s, 0.02 * s, mat, dx * s, 0, 0, g));
  K.ball(0.08 * s, 0.075 * s, 0.04 * s, mat, -0.3 * s, 0, 0, g);
  K.rbox(0.17 * s, 0.05 * s, 0.04 * s, 0.02 * s, mat, 0.3 * s, 0.05 * s, 0, g).rotation.z = 0.7;
  K.rbox(0.17 * s, 0.05 * s, 0.04 * s, 0.02 * s, mat, 0.3 * s, -0.05 * s, 0, g).rotation.z = -0.7;
  g.traverse(m => { if (m.isMesh) m.castShadow = m.receiveShadow = false; });
  return g;
}
// Flavor can (the level's magic main can): tin body, colored label, cream label disk, pull tab. opts: { label: '#c9733a', lid: true }
export function createCan(THREE, opts) {
  opts = opts || {}; const K = kit(THREE), g = K.group(), tin = K.brass('#cfd3d6', { metalness: 0.45, roughness: 0.5 });
  K.cyl(0.1, 0.15, tin, 0, 0.075, 0, g); K.cyl(0.1025, 0.085, K.cloth(opts.label || '#c9733a'), 0, 0.075, 0, g);
  const disk = K.cyl(0.035, 0.006, '#fbf0dc', 0, 0.075, 0.102, g); disk.rotation.x = Math.PI / 2;
  K.cyl(0.085, 0.01, tin, 0, 0.155, 0, g); K.torus(0.026, 0.007, tin, 0.025, 0.162, 0, g).rotation.x = Math.PI / 2;
  return g;
}
// Cardboard box (the safe box / finish box). opts: { finish: true } adds a soft amber ring on the floor. setOpen(0..1) opens the flaps.
export function createBox(THREE, opts) {
  opts = opts || {}; const K = kit(THREE), g = K.group(), CB = K.matte('#c99a63'), CD = K.matte('#b5844f'), IN = K.matte('#6b4a2c');
  K.rbox(0.8, 0.46, 0.05, 0.015, CB, 0, 0.23, 0.375, g); K.rbox(0.8, 0.46, 0.05, 0.015, CB, 0, 0.23, -0.375, g);
  K.rbox(0.05, 0.46, 0.75, 0.015, CB, 0.375, 0.23, 0, g); K.rbox(0.05, 0.46, 0.75, 0.015, CB, -0.375, 0.23, 0, g);
  K.mesh(K.G.box, IN, 0.74, 0.02, 0.74, 0, 0.015, 0, g);
  const f = createFishbone(THREE, '#f3e3c3', 0.5); f.position.set(0, 0.25, 0.402); g.add(f);
  const lids = [1, -1].map(s => { const l = K.group(0, 0.46, s * 0.375, g); K.rbox(0.8, 0.025, 0.37, 0.01, CD, 0, 0, -s * 0.185, l); l.rotation.x = s * 0.45; return l; });
  if (opts.finish) { const r = new THREE.Mesh(K.G.ring, K.basic('#ffcf73', 0.7)); r.rotation.x = -Math.PI / 2; r.position.y = 0.015; r.scale.set(0.82, 0.82, 1); g.add(r); }
  return { root: g, lids, setOpen(k) { lids.forEach((l, i) => { l.rotation.x = (i ? -1 : 1) * (0.45 + k * 1.2); }); } };
}
// Cat Seam anchor: a dreamy stitched tear (stands upright, faces +Z). update(t, { active, discovered, sealed }) animates it.
export function createAnchor(THREE) {
  const K = kit(THREE), root = K.group(), tear = K.group(0, 0.45, 0, root);
  const glow = K.ball(0.07, 0.32, 0.02, K.glow('#8fe0cf', 0.9), 0, 0, 0, tear); glow.castShadow = false;
  const st = K.mat('#fff1dc'); const stitches = [];
  for (let i = -3; i <= 3; i++) { const s = K.rbox(0.13, 0.016, 0.016, 0.006, st, 0, i * 0.085, 0.022, tear); s.rotation.z = (i % 2 ? 0.25 : -0.25); stitches.push(s); }
  const ring = new THREE.Mesh(K.G.ring, K.basic('#8fe0cf', 0.55)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.012; ring.scale.set(0.42, 0.42, 1); root.add(ring);
  const seal = createTapeSeal(THREE); seal.position.set(0, 0.45, 0.035); seal.visible = false; root.add(seal);
  return { root, seal, update(t, st2) { st2 = st2 || {}; const a = st2.active ? 1 : 0.35;
    glow.material.emissiveIntensity = (st2.discovered === false ? 0.15 : 0.5 + a * 0.6) + Math.sin(t * 3) * 0.15;
    tear.scale.x = 1 + (st2.active ? Math.sin(t * 6) * 0.15 : 0); ring.rotation.z = t * 0.5; ring.visible = st2.discovered !== false;
    seal.visible = !!st2.sealed; } };
}
// Tape seal: two crossed strips of yellow work tape (used when a dog seals an anchor)
export function createTapeSeal(THREE) {
  const K = kit(THREE), g = K.group(), m = K.cloth('#f2c14e');
  K.rbox(0.62, 0.075, 0.012, 0.004, m, 0, 0, 0, g).rotation.z = 0.6; K.rbox(0.62, 0.075, 0.012, 0.004, m, 0, 0, 0.004, g).rotation.z = -0.6;
  return g;
}
// Towel (dropped onto a dog's head to cover its eyes)
export function createTowel(THREE, color) {
  const K = kit(THREE), g = K.group(), m = K.cloth(color || '#f29bb2');
  K.rbox(0.42, 0.035, 0.42, 0.015, m, 0, 0, 0, g); [-1, 1].forEach(s => K.rbox(0.42, 0.14, 0.03, 0.012, m, 0, -0.07, s * 0.2, g));
  return g;
}
```
````
