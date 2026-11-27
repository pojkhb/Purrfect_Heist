# Base44 Prompt 套組 v4（英文，一步一步送）

> **一次只送一個檔案。** 每一步都是 `docs/base44/steps/` 裡的一個檔案，照編號送：先看檔案最上面的中文說明（要附哪些圖），再把 ```` 框裡的英文整段複製貼進 Base44。
> 這份總表和 steps 資料夾都是 `node tools/base44-maps.js` 從 `docs/base44/prompt-template.md` 自動產生的，要改請改範本。
>
> **v4 跟 v3 差在哪：**
> - 角色和道具的 3D 模型由我們寫好程式碼（`docs/base44/models/`），讓 Base44 直接放進專案，不再讓它自己捏。
> - 材質是光滑的軟膠公仔質感加深色描邊，不用毛茸茸的效果。
> - 程式碼分成三個檔，各自在要用到的那一步送：01a、01b、06a。
>
> **使用方法**
> 1. 開一個新的 Base44 專案。
> 2. 送 `00-standing.md`。可以的話貼進 AI controls（常駐指示）；找不到就當第一則訊息。
> 3. 照編號一次送一個檔案。它做完、自己玩過、Check 都 PASS，才送下一個。沒過就用 `99-fix-template.md`。
> 4. 參考圖在 `docs/base44/ref/`，每步檔案最上面寫了要附哪幾張。
> 5. 配樂：Base44 官方列的音檔格式是 MP3/WAV。之前 mp4 傳成功過，如果被拒絕，要先轉成 mp3。

---

<!--STEP 00-standing-->
## 00 — Standing instructions（貼到 AI controls，或當第一則訊息）

````
Project rules for every change:
- This is a 3D browser game built with React (menus and HUD only) + plain three.js (npm package "three"). Don't use @react-three/fiber: one React component owns a single <canvas> and runs the renderer, scene, camera and game loop itself.
- All player-facing text is in English.
- The game is free to play: it must run without signing in, without payment and without any login wall, on desktop and mobile browsers.
- Game logic runs on a 2D tile grid (1 tile = 1 meter; grid x = east, grid y = south). In 3D: world x = grid x, world z = grid y, world y = up. Never change this convention.
- Once a step is accepted, do not change its controls, camera, art style or rules unless I ask. When adding something new, do not remove or rewrite existing features.
- Characters and props (Miru, the dogs, the boss, cans, boxes and seam stitches) come ONLY from my model files: src/game/models/kit.js, miru.js and dogs.js. Never replace them with your own models, and never edit those files unless I ask.
- Materials: smooth glossy soft-vinyl characters and smooth matte scenery. No fur, no fuzzy or hairy shaders, no noisy or grainy textures.
- Match the attached reference images for how scenes look.
- After each change, play it yourself in the preview and report every "Check" item as PASS or FAIL. Don't report something as working unless you tested it.
````

---

<!--STEP 00b-plan-->
## 00b — Plan（用 Plan mode 或 Discuss mode 送，先不要做）

````
I want to build a cute 3D stealth-puzzle browser game called "Purrfect Heist: Seams of the Universe". Please don't build anything yet. Read this, ask me any questions, and propose a build plan that follows my steps.

Who and why: for casual players who like cozy, funny stealth games. Short levels, forgiving checkpoints, lots of hints.

The game: Miru, a cream-and-orange stray kitten, dreams that the universe is made of cans guarded by the dogs of the "Bureau of Woof Order". In every level Miru leaves a cardboard box, sneaks past dogs, steals the level's main can, escapes and returns to a finish box to open it. Each can unlocks a new cat form (Mini, Giant, Liquid, Shadow) or ability (Meow Throw). Miru never fights; it hides, distracts and uses its forms and "Cat Seams" (fabric tears that link two points).

Look: a toy-like pet cartoon: bobble-head animals, huge shiny eyes, candy-pastel colors, smooth glossy soft-vinyl characters with a dark outline (no fur). I will give you ready-made model code for the characters and props in the next steps.

Important:
- This message is planning only. Don't create any files, not even placeholder models or notes.
- Don't ask me to upload code files. This chat can't take .js files, so I will paste each model file as plain text in its own message.
- This game is for the Base44 x Nitro Web Game Contest, so it must be free to play with no sign-in.

I will send these build steps one at a time:
1a/1b my model files (kit.js, miru.js): copy them exactly
1c room + cat + camera + movement
2 HUD and messages
3 cat forms
4 interactions, boxes, the can and finishing a level
5 Cat Seams
6a my dog model file (dogs.js), 6b dog behavior
7 the full Prologue, menus and saving
8 music and sound
9 Training level
10 Level 1, then a temporary shortcut straight to the final level (Levels 2–4 come later)
14 Canned Moon outer area
15 the boss, phase 1 (phases 2–3 come later)
18 escape and endings, then a temporary shortcut from boss phase 1 to the ending
19 mobile and polish

Each step comes with exact numbers and a map. Reply with a short plan (at most 15 lines) and confirm the tech choices (React + three.js, a 2D tile grid for logic, 3D only for drawing). Ask questions only if something is really unclear.
````

---

<!--STEP 01a-model-kit-->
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

---

<!--STEP 01b-model-miru-->
## 01b — 模型檔 2/3：miru.js（直接照抄）

附圖：`model-miru.png`、`model-forms.png`（讓它知道成品長怎樣）

````
Create the file src/game/models/miru.js with EXACTLY the code below. Do not change it. It builds Miru the cat with all five forms and her animation; the attached images show how it should look. It imports from ./kit.js. Don't build anything else yet. Reply only with "miru.js created", plus any error.

```js
/* Purrfect Heist models, part 2/3: miru.js — Miru the cat (all five forms, animated).
   createMiru(THREE, { canColor }) -> { root, update(state, time, dt) }
   Place it: root.position.set(gridX, 0, gridY); root.rotation.y = -heading (heading = atan2(dy, dx) on the grid).
   state: { form: 'normal'|'mini'|'giant'|'liquid'|'shadow', moving, sneak, alert, suspicious, carrying, lean, morph, hidden }
*/
import { kit, sstep, createCan } from './kit.js';

/* ---------------- Miru the cat ---------------- */
const CAT = { OR: '#F2A766', CR: '#FFF1DC', DK: '#D9874A', PK: '#F49AAE', BL: '#F7B6C2', IR: '#4f9a86' };
const CATG = new WeakMap();
function catGeo(THREE) {
  if (CATG.has(THREE)) return CATG.get(THREE);
  const K = kit(THREE), OR = new THREE.Color(CAT.OR), CR = new THREE.Color(CAT.CR), DK = new THREE.Color(CAT.DK), W = 0.012;
  const paint = (geo, fn) => { const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color(); for (let i = 0; i < p.count; i++) { fn(p.getX(i), p.getY(i), p.getZ(i), c, i); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; } geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); return geo; };
  // body: one lathe curve tail-end -> hips -> waist -> chest -> neck, then bent upward into a neck
  const prof = [[.001, -.31], [.08, -.3], [.14, -.27], [.172, -.21], [.18, -.14], [.168, -.06], [.152, .01], [.158, .08], [.165, .14], [.15, .21], [.118, .27], [.092, .31], [.06, .345], [.001, .36]].map(q => new THREE.Vector2(q[0], q[1]));
  const body = new THREE.LatheGeometry(prof, 32, Math.PI / 2); body.rotateZ(-Math.PI / 2); body.scale(1, 1, 0.9);
  const bp = body.attributes.position, pre = new Float32Array(bp.count);
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i); pre[i] = y; bp.setY(i, y + 0.24 + (x > 0.06 ? (x - 0.06) * (x - 0.06) * 1.6 : 0)); }
  body.computeVertexNormals();
  paint(body, (x, y, z, c, i) => {
    const yy = pre[i]; c.copy(OR);
    c.lerp(CR, Math.max(sstep(-0.04, -0.11, yy), sstep(0.12, 0.22, x) * sstep(0.06, -0.04, yy)));      // cream belly and chest
    if (yy > 0.07) [-0.17, -0.07, 0.03].forEach(cx => c.lerp(DK, (1 - sstep(0.012, 0.026, Math.abs(x - cx))) * 0.85));   // 3 back stripes
  });
  // head: slightly flattened face; cream muzzle and chin; 3 forehead stripes
  const head = new THREE.SphereGeometry(1, 44, 32); head.scale(0.2, 0.18, 0.205);
  const hp = head.attributes.position; for (let i = 0; i < hp.count; i++) { const x = hp.getX(i); if (x > 0.1) hp.setX(i, 0.1 + (x - 0.1) * 0.8); }
  head.computeVertexNormals();
  paint(head, (x, y, z, c) => {
    c.copy(OR); c.lerp(CR, Math.max(sstep(0.08, 0.15, x) * sstep(0.0, -0.05, y), sstep(-0.1, -0.15, y)));
    if (y > 0.11 && x > -0.06 && x < 0.1) { const az = Math.abs(z); c.lerp(DK, (az < 0.016 || (az > 0.045 && az < 0.064)) ? 0.85 : 0); }
  });
  const leg = new THREE.LatheGeometry([[.001, -.155], [.04, -.152], [.058, -.138], [.06, -.118], [.05, -.095], [.046, -.05], [.05, 0], [.052, .03], [.001, .05]].map(q => new THREE.Vector2(q[0], q[1])), 20);
  leg.computeVertexNormals(); paint(leg, (x, y, z, c) => { c.copy(OR).lerp(CR, sstep(-0.09, -0.115, y)); });   // cream paws
  const ear = new THREE.ConeGeometry(1, 1, 20); ear.scale(0.035, 0.15, 0.075); ear.translate(0, 0.075, 0);
  const earIn = new THREE.ConeGeometry(1, 1, 16); earIn.scale(0.012, 0.1, 0.05); earIn.translate(0.022, 0.06, 0);
  const wh = new THREE.CylinderGeometry(0.0022, 0.0009, 1, 5); wh.rotateX(Math.PI / 2); wh.translate(0, 0, 0.5);
  const G = { body, bodyH: K.hullGeo(body, W), head, headH: K.hullGeo(head, W), leg, legH: K.hullGeo(leg, W), ear, earH: K.hullGeo(ear, W * 0.8), earIn, wh };
  CATG.set(THREE, G); return G;
}
function tubeGeo(THREE, S, R, colored) {
  const n = (S + 1) * (R + 1), g = new THREE.BufferGeometry(), idx = [];
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1, c = b + 1, d = a + 1; idx.push(a, d, b, b, d, c); }
  g.setIndex(idx);
  if (colored) {
    const col = new Float32Array(n * 3), OR = new THREE.Color(CAT.OR), CR = new THREE.Color(CAT.CR), c = new THREE.Color();
    for (let i = 0; i <= S; i++) { c.copy(OR).lerp(CR, sstep(0.72, 0.82, i / S)); for (let j = 0; j <= R; j++) { const q = (i * (R + 1) + j) * 3; col[q] = c.r; col[q + 1] = c.g; col[q + 2] = c.b; } }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  }
  g.userData = { S, R }; return g;
}
function setTube(THREE, g, pts, rad) {
  const S = g.userData.S, R = g.userData.R, pa = g.attributes.position.array, na = g.attributes.normal.array;
  const T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= S; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(S, i + 1)], p = pts[i];
    T.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
    N.crossVectors(Z, T); if (N.lengthSq() < 1e-6) N.set(0, 1, 0); N.normalize(); B.crossVectors(T, N).normalize();
    for (let j = 0; j <= R; j++) {
      const th = j / R * 6.2832, cs = Math.cos(th), sn = Math.sin(th), q = (i * (R + 1) + j) * 3;
      const dx = cs * N.x + sn * B.x, dy = cs * N.y + sn * B.y, dz = cs * N.z + sn * B.z;
      pa[q] = p[0] + dx * rad[i]; pa[q + 1] = p[1] + dy * rad[i]; pa[q + 2] = p[2] + dz * rad[i]; na[q] = dx; na[q + 1] = dy; na[q + 2] = dz;
    }
  }
  g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true; g.computeBoundingSphere();
}

/* createMiru(THREE, { canColor }) -> { root, update(state, time, dt) }
   state: form 'normal'|'mini'|'giant'|'liquid'|'shadow', moving, sneak, alert (being chased), suspicious,
          carrying (has the can), lean (-1..1 peek), morph (seconds left of the 0.35 s transform pop), hidden (in a box: model hidden) */
export function createMiru(THREE, opts) {
  opts = opts || {};
  const K = kit(THREE), CG = catGeo(THREE), o = {}, root = K.group(), norm = K.group(0, 0, 0, root), b = K.group(0, 0, 0, norm);
  const skin = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.3 });
  const part = (geo, hull, mat, p, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = true; m.receiveShadow = false; p.add(m); if (hull) { const h = new THREE.Mesh(hull, K.lineMat); m.add(h); } return m; };
  part(CG.body, CG.bodyH, skin, b);
  K.ball(0.07, 0.06, 0.08, CAT.CR, 0.25, 0.3, 0, b);   // smooth cream bib (no fur tufts)
  // head: about 1.45x bigger than a realistic kitten
  const h = o.head = K.group(0.27, 0.52, 0, b); h.scale.setScalar(1.45);
  part(CG.head, CG.headH, skin, h);
  const irM = K.vinyl(CAT.IR, { roughness: 0.1, clearcoat: 1 }), crM = K.mat(CAT.CR), pkM = K.mat(CAT.PK), mouthM = new THREE.MeshBasicMaterial({ color: 0x5a2f3a });
  o.ears = [];
  [-1, 1].forEach(s => {
    const e = new THREE.Mesh(K.G.sphere, K.eyeMat); e.scale.set(0.03, 0.066, 0.054); e.position.set(0.156, 0.03, s * 0.084); e.rotation.y = -s * 0.5; h.add(e);
    const ir = new THREE.Mesh(K.G.sphere, irM); ir.scale.set(0.012, 0.03, 0.032); ir.position.set(0.176, 0.012, s * 0.082); ir.rotation.y = -s * 0.5; h.add(ir);
    const h1 = new THREE.Mesh(K.G.sphereLo, K.white); h1.scale.setScalar(0.016); h1.position.set(0.184, 0.062, s * 0.072); h.add(h1);
    const h2 = new THREE.Mesh(K.G.sphereLo, K.white); h2.scale.setScalar(0.007); h2.position.set(0.184, 0.006, s * 0.1); h.add(h2);
    const mz = new THREE.Mesh(K.G.sphere, crM); mz.scale.set(0.045, 0.038, 0.042); mz.position.set(0.162, -0.058, s * 0.03); h.add(mz);
    const bl = new THREE.Mesh(K.G.sphere, K.basic(CAT.BL, 0.6)); bl.scale.set(0.012, 0.022, 0.032); bl.position.set(0.14, -0.04, s * 0.13); h.add(bl);
    for (let k = -1; k <= 1; k++) { const w = new THREE.Mesh(CG.wh, crM); w.scale.z = 0.15 + (k === 0 ? 0.02 : 0); w.position.set(0.17, -0.055 + k * 0.012, s * 0.055); w.rotation.set(-s * k * 0.18, s > 0 ? 0.3 : Math.PI - 0.3, 0); h.add(w); }
    const ep = K.group(-0.03, 0.13, s * 0.105, h); ep.rotation.x = s * 0.28;
    part(CG.ear, CG.earH, K.mat(CAT.OR), ep); ep.add(new THREE.Mesh(CG.earIn, pkM));
    o.ears.push(ep);
    // little "w" mouth: two tiny arcs
    const m = new THREE.Mesh(new THREE.TorusGeometry(0.012, 0.0025, 6, 12, Math.PI), mouthM); m.position.set(0.2, -0.078, s * 0.012); m.rotation.set(0, Math.PI / 2, Math.PI); h.add(m);
  });
  const chin = new THREE.Mesh(K.G.sphere, crM); chin.scale.set(0.034, 0.028, 0.038); chin.position.set(0.14, -0.095, 0); h.add(chin);
  const nose = new THREE.Mesh(K.G.sphere, K.vinyl(CAT.PK, { roughness: 0.2, clearcoat: 1 })); nose.scale.set(0.02, 0.015, 0.026); nose.position.set(0.198, -0.03, 0); h.add(nose);
  // legs: front legs hang from the body (straighten when sitting), back legs from the root (fold forward when sitting)
  o.legs = [];
  [[0.15, 0.1, b], [0.15, -0.1, b], [-0.16, 0.1, norm], [-0.16, -0.1, norm]].forEach((q, i) => { const l = K.group(q[0], 0.15, q[1], q[2]); const m = part(CG.leg, CG.legH, skin, l); if (i > 1) m.scale.set(1.18, 1, 1.18); o.legs.push(l); });
  // tail: a curved tube recomputed every frame, plus an outline tube
  o.tail = K.group(-0.28, 0.27, 0, b);
  o.tailG = tubeGeo(THREE, 18, 10, true); o.tailH = tubeGeo(THREE, 18, 10, false);
  const tm = new THREE.Mesh(o.tailG, skin); tm.castShadow = true; tm.frustumCulled = false; o.tail.add(tm);
  const th = new THREE.Mesh(o.tailH, K.lineMat); th.frustumCulled = false; o.tail.add(th);
  o.tp = []; o.tr = []; o.trh = []; for (let i = 0; i <= 18; i++) { o.tp.push([0, 0, 0]); o.tr.push(0); o.trh.push(0); }
  o.ta = 0.3; o.tc = 0.8; o.puff = 1; o.still = 0; o.sit = 0; o.crouch = 0; o.scale = 1;
  const setTail = (t, sway) => {
    const S = 18, seg = 0.42 / S; let x = 0, y = 0;
    for (let i = 0; i <= S; i++) {
      const k = i / S; o.tp[i][0] = x; o.tp[i][1] = y; o.tp[i][2] = sway * Math.pow(k, 1.5) * Math.sin(t * 2.2 - i * 0.3) * 0.08 + o.sit * 0.2 * k * k;
      const phi = o.ta + o.tc * k * k * 2.2; x -= Math.cos(phi) * seg; y += Math.sin(phi) * seg;
      const r = (0.042 - 0.014 * k) * o.puff; o.tr[i] = i === S ? 0.004 : i === S - 1 ? r * 0.7 : r; o.trh[i] = o.tr[i] + 0.012;
    }
    setTube(THREE, o.tailG, o.tp, o.tr); setTube(THREE, o.tailH, o.tp, o.trh);
  };
  setTail(0, 1);
  // Liquid form: a glossy translucent jelly puddle with ears, eyes and the tail tip
  const liq = K.group(0, 0, 0, root), lm = K.vinyl('#f2a766', { transparent: true, opacity: 0.86, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.05 });
  o.puddle = K.ball(0.4, 0.08, 0.34, lm, 0, 0.07, 0, liq); K.ball(0.18, 0.12, 0.18, lm, 0.15, 0.13, 0, liq);
  [-1, 1].forEach(s => {
    K.cone(0.05, 0.1, lm, 0.12, 0.27, s * 0.09, liq);
    const e = new THREE.Mesh(K.G.sphere, K.eyeMat); e.scale.set(0.02, 0.032, 0.026); e.position.set(0.3, 0.17, s * 0.06); liq.add(e);
    const hl = new THREE.Mesh(K.G.sphereLo, K.white); hl.scale.setScalar(0.009); hl.position.set(0.318, 0.185, s * 0.055); liq.add(hl);
  });
  const lt = K.cyl(0.03, 0.22, lm, -0.38, 0.1, 0.12, liq); lt.rotation.z = 0.9;
  // Shadow form: a flat deep-purple silhouette on the floor with glowing golden eyes
  const shd = K.group(0, 0, 0, root), sm = K.basic('#1a0f2e', 0.88), flatM = (geo, mat, x, z, sx, sz, rz) => { const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.rotation.z = rz || 0; m.position.set(x, 0.02, z); m.scale.set(sx, sz, 1); shd.add(m); return m; };
  flatM(K.G.circle, sm, 0, 0, 0.36, 0.24); flatM(K.G.circle, sm, 0.3, 0, 0.19, 0.17);
  [-1, 1].forEach(s => { flatM(K.G.circle, sm, 0.36, s * 0.13, 0.09, 0.06); const ey = flatM(K.G.circle, K.basic('#ffd23f'), 0.38, s * 0.07, 0.03, 0.04); ey.position.y = 0.024; });
  flatM(new THREE.PlaneGeometry(1, 1), sm, -0.5, 0.06, 0.4, 0.06, 0.4);
  // carried can
  o.can = createCan(THREE, opts.canColor); root.add(o.can); o.can.visible = false;

  function update(st, t, dt) {
    st = st || {}; dt = Math.min(dt || 0.016, 0.1);
    const form = st.form || 'normal', big = form === 'normal' || form === 'mini' || form === 'giant';
    root.visible = !st.hidden;
    norm.visible = big; liq.visible = form === 'liquid'; shd.visible = form === 'shadow';
    const target = form === 'mini' ? 0.32 : form === 'giant' ? 2.7 : 1;
    o.scale += ((big ? target : 1) - o.scale) * Math.min(1, dt * 9);
    const mk = st.morph > 0 ? Math.sin((1 - st.morph / 0.35) * Math.PI) : 0;
    norm.scale.set(o.scale * (1 + mk * 0.3), o.scale * (1 - mk * 0.22), o.scale * (1 + mk * 0.3));
    liq.scale.set(1 + mk * 0.3, 1 - mk * 0.22, 1 + mk * 0.3);
    if (form === 'liquid') { const wv = Math.sin(t * 6) * 0.05; o.puddle.scale.set(0.4 + wv, 0.08, 0.34 - wv); }
    const mv = st.moving ? 1 : 0, fq = form === 'mini' ? 20 : form === 'giant' ? 9 : 14, sw = Math.sin(t * fq) * 0.6 * mv, ez = Math.min(1, dt * 8);
    const alert = !!st.alert, sus = !alert && !!st.suspicious;
    o.still = (mv || alert || st.sneak) ? 0 : o.still + dt;
    o.sit += ((o.still > 1.4 ? 1 : 0) - o.sit) * Math.min(1, dt * (o.still > 1.4 ? 3 : 10));
    o.crouch += ((alert || sus || st.sneak ? 1 : 0) - o.crouch) * ez;
    const th = 0.38 * o.sit, cs = Math.cos(th), sn = Math.sin(th), px = -0.2, py = 0.1;
    const bob = Math.abs(Math.sin(t * fq)) * 0.02 * mv, dip = -0.05 * o.crouch, lean = st.lean || 0;
    b.rotation.set(lean * 0.25, 0, th + Math.sin(t * fq) * 0.03 * mv);
    b.position.set(px - (px * cs - py * sn), py - (px * sn + py * cs) + bob + dip, 0);
    h.rotation.set(0, -lean * 0.6, -th * 0.8 + Math.sin(t * fq + 1) * 0.03 * mv + (alert ? 0.1 : 0));
    const legS = 1 - 0.33 * o.crouch;
    o.legs[0].rotation.z = sw - th; o.legs[1].rotation.z = -sw - th; o.legs[0].scale.y = o.legs[1].scale.y = legS + 0.82 * o.sit;
    o.legs[2].rotation.z = -sw + 1.15 * o.sit; o.legs[3].rotation.z = sw + 1.15 * o.sit; o.legs[2].scale.y = o.legs[3].scale.y = legS;
    const ta = alert ? 1.0 : st.sneak ? -0.35 : mv ? 0.75 : o.sit > 0.5 ? -0.15 : 0.3 + Math.sin(t * 1.7) * 0.12;
    const tc = alert ? 0.15 : st.sneak ? 0.15 : mv ? 0.6 : 0.85 + Math.sin(t * 2.3) * 0.15;
    o.ta += (ta - o.ta) * ez; o.tc += (tc - o.tc) * ez; o.puff += ((alert ? 1.45 : 1) - o.puff) * Math.min(1, dt * 10);
    setTail(t, mv ? 0.6 : 1);
    const twitch = !mv && !alert && Math.sin(t * 0.9) > 0.97 ? Math.sin(t * 40) * 0.25 : 0;
    o.ears.forEach((e, i) => { const tg = alert ? 0.85 : st.sneak ? 0.55 : sus ? 0.3 : twitch * (i ? 1 : -1); e.rotation.z += (tg - e.rotation.z) * Math.min(1, dt * 12); });
    o.can.visible = !!st.carrying;
    if (st.carrying) { const s = big ? Math.max(0.45, o.scale) : 1; o.can.scale.setScalar(s); o.can.position.set(-0.04 * s, big ? 0.46 * o.scale : 0.14, 0); }
  }
  return { root, parts: o, update };
}
```
````

---

<!--STEP 01c-room-->
## 01c — Room, Miru, camera, movement

附圖：`model-miru.png`、`scene-prologue.png`

````
Build only the first playable piece: the Prologue living room with Miru walking around. No dogs, no HUD, no menus yet.

TECH: plain three.js, not @react-three/fiber (don't install it). One React component owns a single <canvas>; in useEffect it creates the WebGLRenderer, the scene, the camera and the requestAnimationFrame game loop, handles resizing, and disposes everything on unmount. React draws only menus and the HUD on top of the canvas. Game state lives in plain JS objects, not React state, so the loop never re-renders React every frame.

LOOK:
- Renderer and lights: call setupRenderer(THREE, renderer), set scene.environment = makeStudioEnvironment(THREE, renderer), and call addCuteLights(THREE, scene) (all from src/game/models/kit.js). Point the sun's shadow camera at the room. Nothing may be washed out to white.
- Miru: const miru = createMiru(THREE) from src/game/models/miru.js. Every frame: miru.root.position.set(x, 0, y); miru.root.rotation.y = -heading; miru.update({ form: 'normal', moving, sneak: false, alert: false, suspicious: false, carrying: false }, time, dt). Don't build any other cat model.
- Room: a cozy living room at 3 a.m.:
  - Materials: smooth matte (MeshStandardMaterial, roughness 0.6–0.85), soft pastel colors, rounded furniture built with kit(THREE).rbox(...). No fur, no noisy textures.
  - Colors: warm cream walls (#e9cfa0) with terracotta trim (#d98a5c), and a honey wood floor in a soft two-tone checker (#d9b88a / #e6c99c).
  - Light: an indigo night sky through the window, a soft blue moonlight shaft from the window, and a warm hanging lamp (one point light).
  - Furniture follows the map below: the 'S' row is a sofa, 'H' is a tall cabinet, 'c' tiles are low furniture with a dark arched crawl gap underneath, 'C' is a sideboard, 'T' is a coffee table (Mini Cat crawls under it later) and 'L' is a low stool.
  - Add a rug, photo frames and a wall clock. Decorations never block walkable tiles.

MAP (use exactly; every tile is 1 m):
LEVEL MAP CARD: prologue  (14 x 10 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     01234567890123
  0  ##############
  1  #....H.....###
  2  #....H.....###
  3  #SSSSS.....###
  4  #....L..TT.###
  5  #ccccC.....#.#
  6  #....C.....#.#
  7  #....C.......#
  8  #....C.....#.#
  9  ##############

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '.' = floor
  'H' = solid (blocks movement), height 2.2 m - looks like: counter/block
  'S' = solid (blocks movement), height 0.95 m - looks like: sofa
  'L' = solid (blocks movement), height 0.55 m - looks like: counter/block
  'T' = gap: ONLY Mini Cat can pass under it, height 0.62 m, crawl gap under it 0.5 m - looks like: table (Mini crawls under)
  'c' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.34 m - looks like: low furniture with a crawl gap underneath
  'C' = solid (blocks movement), height 1 m - looks like: counter/block

Start: (1.5,7.5) hidden inside box "home", camera facing east

Objects:
  - Cardboard box "home" at (1.5,7.5) - safe hiding spot
  - Cardboard box "window" at (1.5,1.5) - FINISH box (bring the can here) - safe hiding spot
  - Switch "oldcan" (oldcan) at (3.4,7.5), hold 0.8s sets flag "ate" - Liquid can use it
  - Cat Seam stitch "P1a" at (4.4,4.5) pairs with "P1b"
  - Cat Seam stitch "P1b" at (6.4,5.5) pairs with "P1a"
  - Cat Seam stitch "P2a" at (8.5,3.6) pairs with "P2b"
  - Cat Seam stitch "P2b" at (3.5,1.5) pairs with "P2a"
  - MAIN CAN pedestal at (9.5,1.45), player stands at (9.5,1.45), hold 0.5s
  - Kickable toy ball at (7.5,6.5) (makes a noise where it stops)
  - hidden collectible at (7.5,1.35)

Dogs:
  - Sentry Shiba "shiba" starts at (12.5,5.5) (hidden until released by the level rule)
      patrol: (10,6.5) -> (9.5,2.8)* -> (7,2.8)* -> (9.5,2.8) -> (10,5)*
      patrol after theft/lockdown: (6.6,1.6)* -> (6.6,6.5)* -> (9.5,6.5)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: maxAlert=1; free=true; tutorial=true

CAMERA AND CONTROLS (this was wrong in a previous attempt, so follow it exactly and test it):
- Third-person camera 2.3 m behind and 0.95 m above Miru, looking at a point 0.5 m above Miru. It follows smoothly. Walls push the camera closer instead of letting it go through. If the camera ends up closer than 0.45 m to the cat, hide the cat model.
- yaw = the camera's heading on the floor. forward = (cos yaw, sin yaw) in grid coordinates (x east, y south). right = (-sin yaw, cos yaw).
- Input: W = +forward, S = -forward, D = +right, A = -right. Movement direction = forward*my + right*mx, normalized. Speed 3.7 m/s with quick acceleration.
- The cat turns to face its movement direction.
- Mouse: click the game to lock the pointer. Moving the mouse right increases yaw (view turns right); moving it up looks up a little (pitch clamped -0.45..0.55). Left and right arrow keys also turn.
- Collision: the cat is a circle of radius 0.30 against tiles; it slides along walls. 'c' and 'T' tiles block Normal Cat.
- Start: Miru stands at the start position facing east, with the camera facing east. (The box comes in step 04.)

Check (test each in the preview and report PASS/FAIL):
1. Hold W: Miru moves away from the camera, into the screen. Hold D: Miru moves to the right side of the screen. Hold A: left. Hold S: toward the camera.
2. Move the mouse right: the view turns right.
3. Miru can't walk through walls, the sofa or the crawl-gap furniture.
4. Screenshot from behind and from the side: Miru looks like model-miru.png (orange and cream, a big head, big glossy eyes, an outline, no fur).
5. No console errors.
````

---

<!--STEP 02-hud-->
## 02 — HUD and messages

附圖：`hud-layout.png`

````
Add the on-screen interface (HUD), laid out like the attached hud-layout.png. Only add the HUD; don't change the room, the cat, the camera or the controls.

Style: rounded "sticker" cards (radius 14 px, a 3 px darker bottom shadow), font "Fredoka" from Google Fonts, colors: night #231a2e, panel #33263f, cream #fbeed6, ink #2b1b2e, tuna blue #7fd0e6, yolk #f6c453, alarm red #ef5d50, mint #8fc3b4.

Layout (a 10 px margin from the edges):
- Top-left cream chip: the current form icon (22 px), the form name ("Normal Cat"), a Wonder bar (74x10 px, tuna blue, turns red under 20) and the Wonder number.
- Top-center dark panel chip (fills the free width): the current goal text at 15 px, for example "Eat the last bite of the sardine can next to the box". A small yellow triangle arrow floats in the 3D view over the goal position (or at the screen edge if it's off-screen).
- Top-right: a status chip with a shape and text: mint circle "Unnoticed", yellow diamond "A dog is suspicious", red triangle "Being chased!". Beside it an alert chip that is HIDDEN when the alert level is 0. Then a pause button "II".
- Hint toast: ONE at a time, centered just below the top row, dark panel with a cream 2 px border, max width 640 px, 14 px text, max 2 lines, auto-hides after its duration (default 3.2 s). A new hint replaces the old one. A tutorial hint marked "once" only ever shows once per session.
- Interaction prompt: one small yolk-colored pill, bottom-center, 128 px above the bottom, 14 px text, like "Click / E  Hide in the box". Grey with the reason when the action isn't possible right now, for example "Too big to fit. Change back first." It has a thin red progress bar along the bottom for hold actions. It's hidden when there's nothing to do.
- Bottom-left key guide (desktop only, 12 px, semi-transparent panel), H toggles it: "WASD move · mouse look (click the game first)", "Left click / E interact", "Space meow", "Shift tiptoe", "Esc pause · H hide this".
- The middle of the screen stays clear; nothing permanent covers the cat.

Pause (Esc or the II button): a centered card with Resume and Back to Title buttons, music and SFX volume sliders, a camera sensitivity slider, and checkboxes: Mute, Sound captions, Reduce shake, Reduce flashes, Goal hints, Reduced effects. Save settings.

Check:
1. Only one toast is ever visible at a time.
2. The alert chip is hidden.
3. Esc pauses and resumes, and the mouse pointer unlocks while paused.
4. The center of the screen is clear.
5. Controls still work exactly as in Step 1.
````

---

<!--STEP 03-forms-->
## 03 — Cat forms

附圖：`form-icons.png`、`model-forms.png`

````
Add Miru's five forms and the Wonder meter. Don't change the controls, the camera, the room or the HUD layout.

Forms (keys 1–5 select directly; Q cycles through unlocked forms; only unlocked forms are usable):
| form | radius | speed m/s | footstep noise radius | Wonder drain/s | visible to dogs | scale | camera distance / height |
| Normal | 0.30 | 3.7 | 2.2 | regains 10/s | 1.0x | 1 | 2.3 / 0.95 |
| Mini | 0.13 | 2.7 | 0 | 3 | 0.6x | 0.32 | 1.05 / 0.30 |
| Giant | 0.62 | 2.4 | 5 | 15 | 1.4x | 2.7 | 4.4 / 2.4 |
| Liquid | 0.28 | 3.0 | 0 | 6 | 0.75x | – | 2.1 / 0.85 |
| Shadow | 0.26 | 4.0 | 0 | 8 | invisible | – | 2.3 / 1.0 |

Rules:
- Wonder max 100. You can't transform into a non-Normal form below 8 Wonder; at 0 the cat changes back to Normal with the hint "Out of Wonder. Back to Normal Cat."
- If the new form doesn't fit where you stand, find the nearest spot within 0.8 m that fits; if there is none, refuse with "Too cramped to become Giant Cat here."
- Mini passes 'c' and 'T' gap tiles. Giant is loud: each step makes noise and shakes the camera slightly.
- The look of every form is already in miru.js: pass state.form to miru.update(...). Also pass state.morph = the seconds left of a 0.35 s timer that starts on every transform (it makes the squash-and-stretch pop).
- Shadow can only be entered and used on shadow tiles (none in the Prologue). Light forces it back to Normal.
- Transform effect: on top of the pop, add a puff of particles and a small pop-up of the form icon plus its name in the upper middle of the screen (72 px icon, fades out within 0.9 s; it doesn't count as a toast).

Form buttons (bottom-right, desktop and mobile): one 58x62 px sticker button per unlocked form, using the icons in the attached form-icons.png (Normal: orange cat face; Mini: small face with sparkles; Giant: big face with red corner arrows; Liquid: a cat melted into a puddle with drips and a curled tail; Shadow: a dark-purple cat silhouette with golden eyes). The hotkey number goes in the top-left corner and the short name under the icon. The current form's button is tuna blue, raised 4 px and bobbing gently (the Liquid one squishes). Forms you can't switch to right now are dimmed with a grey filter.

For testing only: make all forms unlocked when the URL has ?cheat=1.

Check:
1. Keys 1–5 and Q switch forms (with ?cheat=1) and the HUD chip updates.
2. Wonder drains and regenerates as specified.
3. Mini fits through the 'c' tiles; Normal doesn't.
4. Giant can't transform inside the crawl gap.
5. The buttons look like form-icons.png.
````

---

<!--STEP 04-interactions-->
## 04 — Interactions, boxes, the can, finishing a level

````
Add interactions and the basic level loop. Don't change controls, camera, forms or HUD layout.

Interact = left mouse button (while the pointer is locked), E, or the prompt. Exactly one "best" action is offered: the nearest valid one, with this priority: finish box while carrying the can > take the can > switch > seam > box/plant > item > put the can down.

- Cardboard boxes: use createBox(THREE, { safe, finish }) from kit.js (its root goes at the box position). Main can: createCan(THREE, color) on a small pedestal. Carried can: pass carrying: true to miru.update.
  - "Hide in the box" puts Miru inside: Miru becomes invisible to dogs and the camera moves into the box, showing a horizontal peek slit (brown cardboard covers the top and bottom ~21% of the screen). Holding W lifts the lid to see more (and makes Miru easier to spot).
  - Interact again: "Leave the box". Miru appears on the nearest free floor 0.75 m in front of the box.
  - Giant, Liquid and Shadow can't hide; the prompt explains why.
- Levels may start with Miru inside a box (the Prologue does: box "home").
- Switches: hold Interact for the switch's hold time (progress bar in the prompt). For example, the Prologue's sardine can "oldcan": "Eat the last bite of the sardine can" sets flag "ate", which permanently unlocks Mini Cat (saved) with the hint "Unlocked: Mini Cat! Press 2 (or Q) to shrink and crawl under the cabinet."
- Main can pedestal: the can model on a rounded stand with a soft glow. Hold Interact for "Take the Practice Map Can". Miru now carries it on her back.
- Finish box: carrying the can, "Hop into the box and open the can" ends the level: story cards ("Miru pries open the Practice Map Can — inside is a map that draws its own way.", "It only shows the way; it doesn't unlock a new power.", "The map shows a kitchen, and a glowing can.") then the Results card (time, times spotted, times caught, forms used, seams drawn, and a title such as "Cosmic Invisible Cat" if never spotted) with buttons "Next level" and "Back to title".
- Kickable toy ball: "Kick the toy" sends it rolling in the camera's direction; when it stops it squeaks and makes a radius 7.5 m noise (dogs come to check it in Step 6).
- Put the can down: only while standing still, hold Interact 0.6 s. Pick it up again with Interact.

Check:
1. The level starts hidden in the box, and leaving puts Miru on free floor.
2. Eating the sardine unlocks Mini, and the Mini button appears.
3. Mini crawls under the cabinet row of 'c' tiles.
4. Take the can and bring it to the "window" box, which shows the cards and then the results. (Use ?cheat=1 to walk there if seams aren't built yet.)
5. "Put the can down" never steals the prompt at the finish box.
````

---

<!--STEP 05-seams-->
## 05 — Cat Seams

````
Add Cat Seams, the core mechanic. Don't change anything else.

- Stitches: every "Cat Seam stitch" in the map card. Each uses createStitch(THREE) from kit.js (call its update(time) every frame). A stitch is invisible until discovered: within 4.8 m with line of sight (6 m in the Prologue and Training). On discovery: a blip sound, a "Fishbone stitch" floating label and a once-only hint "Found a fishbone stitch! Stand next to it and click to start a seam, then click the other stitch."
- Drawing: within 3.4 m of a discovered stitch, Interact (or F) starts drawing, with the nearest stitch pre-selected as the start (highlighted yellow). While drawing:
  - time runs at 0.3x for at most 2 real seconds, and the mouse pointer is free (a crosshair);
  - an arched stitched line previews from the start stitch to the stitch under the pointer, mint if valid and coral #E77863 with small crosses if invalid;
  - the pointer snaps to a candidate stitch within 56 px (110 px in the Prologue and Training);
  - clicking the partner stitch (or pressing E for the suggested partner) creates the seam;
  - clicking empty space, right-clicking or pressing Esc cancels.
  The prompt pill reads "Click the other stitch · click empty space to cancel".
- Rules: costs 20 Wonder (free in the Prologue and Training), the stitches must be partners and at most 8 m apart, it builds in 0.6 s, lasts 12 s of game time, allows 2 crossings, and only one seam exists at a time. Invalid attempts show the reason in a toast and cost nothing.
- Open seam: an upright deep-purple fabric tear (1.2 m tall) with cross-stitched mint edges at both stitches, opening like a zipper. A small HUD chip shows "Cat Seam 8.4 s · 2 left".
- Crossing: at a seam mouth, Interact "Slip into the seam": Miru shrinks into it (0.32 s) and pops out at the other end with 0.5 s of protection. Each crossing plays the next note of a C-major scale.
- Liquid and Shadow can't draw seams ("This form can't claw a seam open. Change back first.").

Check:
1. In the Prologue, the "P1a" stitch is discovered from the area behind the sofa.
2. Draw P1a→P1b and cross it.
3. Clicking empty space cancels without spending Wonder.
4. The seam closes after 12 s or 2 crossings.
5. P2a↔P2b leads to the window box.
````

---

<!--STEP 06a-model-dogs-->
## 06a — 模型檔 3/3：dogs.js（直接照抄）

附圖：`model-dogs.png`、`model-dog-breeds.png`、`model-boss.png`

````
Create the file src/game/models/dogs.js with EXACTLY the code below. Do not change it. It builds the nine dog breeds and the boss, the Moon Governor; the attached images show how they should look. It imports from ./kit.js. Don't build anything else yet. Reply only with "dogs.js created", plus any error.

```js
/* Purrfect Heist models, part 3/3: dogs.js — the dogs of the Bureau of Woof Order and the boss, Moon Governor Wondel.
   Same toy style as Miru: round bobble heads, a soft muzzle, big glossy eyes, blush, smooth glossy vinyl, dark outline. NO fur.
   createDog(THREE, kind) -> { root, parts, update(state, time, dt) }   kind: shiba, nose, ear, poodle, captain, corgi, bulldog, sleepwalk, mop
     state: { moving, sleeping, crouch, barking, slipped, towel, sealing, wiping, icon: '?'|'!'|'z'|null }
   createGovernor(THREE) -> { root, parts, update(state, time, dt) }
     state: { mode: 'idle'|'walk'|'tele'|'dash'|'stun'|'dizzy'|'frost'|'spin'|'ring'|'yield', move, fishOnTail, frosted, sweeping, taping }
   Models face +X with feet at y = 0. Place them: root.position.set(gridX, 0, gridY); root.rotation.y = -heading.
*/
import { kit, sstep, createFishbone } from './kit.js';

const BK = '#2b1b2e', CR = '#FFF1DC', PK = '#F49AAE', GOLD = '#F3BC68';
// c body, c2 face/belly, c3 darker saddle, ear up|big|flop|puff|rose|none, tail curl|stick|pom|stub
const DOGS = {
  shiba: { c: '#F2A15A', c2: CR, ear: 'up', tail: 'curl', iris: '#6b3f22', socks: 1, dots: 1 },
  nose: { c: '#d9a066', c2: '#fff6ea', c3: '#8a5530', ear: 'flop', earC: '#8a5530', tail: 'stick', tip: 1, iris: '#5a3420', socks: 1, blaze: 1, bigNose: 1 },
  ear: { c: '#aab4cc', c2: '#f4f0f6', ear: 'big', earS: 1.85, tail: 'stick', iris: '#4a5878', socks: 1 },
  poodle: { c: '#fbf3ea', c2: '#ffffff', ear: 'puff', tail: 'pom', iris: '#5a4a6a' },
  captain: { c: '#7d89aa', c2: '#eeeaf4', ear: 'flop', earC: '#64709a', tail: 'stick', iris: '#3d3a5a', socks: 1, big: 1.15, brows: 1 },
  corgi: { c: '#F5B66B', c2: CR, ear: 'big', earS: 1.45, tail: 'stub', iris: '#6b3f22', socks: 1, blaze: 1, long: 1, short: 1 },
  bulldog: { c: '#AEB4C6', c2: '#f4eee6', ear: 'rose', earC: '#8f96ab', tail: 'stub', iris: '#3d3a5a', wide: 1, big: 1.2, muz: [0.12, 0.1, 0.18] },
  sleepwalk: { c: '#c4d6f2', c2: '#f4f8ff', ear: 'flop', earC: '#a6bce6', tail: 'stick', iris: '#4a5878', sleepy: 1 },
  mop: { c: '#e8d7aa', c2: '#f6ecd0', ear: 'none', tail: 'stick', iris: '#5a4a3a' }
};
const CACHE = new WeakMap();
const C = (THREE, key, make) => { let c = CACHE.get(THREE); if (!c) CACHE.set(THREE, c = {}); return c[key] || (c[key] = make()); };
const skinMat = THREE => C(THREE, 'skin', () => new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.3 }));
function paint(THREE, geo, fn) {
  const p = geo.attributes.position, col = new Float32Array(p.count * 3), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { fn(p.getX(i), p.getY(i), p.getZ(i), c); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); return geo;
}
const lathe = (THREE, pts, n) => new THREE.LatheGeometry(pts.map(q => new THREE.Vector2(q[0], q[1])), n || 32);
// vertex-painted head, body and leg (plus their outline hulls) for one dog look
function dogGeo(THREE, key, d) {
  return C(THREE, 'dog:' + key, () => {
    const K = kit(THREE), A = new THREE.Color(d.c), B = new THREE.Color(d.c2), D = new THREE.Color(d.c3 || d.c);
    const head = new THREE.SphereGeometry(1, 44, 32); head.scale(0.25, 0.23, 0.265);
    const hp = head.attributes.position; for (let i = 0; i < hp.count; i++) { const x = hp.getX(i); if (x > 0.1) hp.setX(i, 0.1 + (x - 0.1) * 0.82); }
    head.computeVertexNormals();
    paint(THREE, head, (x, y, z, c) => {
      c.copy(A).lerp(B, Math.max(sstep(0.05, 0.15, x) * sstep(0.03, -0.07, y), sstep(-0.13, -0.21, y)));   // cream lower face and chin
      if (d.blaze) c.lerp(B, (1 - sstep(0.03, 0.05, Math.abs(z))) * sstep(0.04, 0.14, x));                  // white stripe up the forehead
      if (d.c3) c.lerp(D, sstep(0.1, 0.2, y) * sstep(0.02, -0.12, x));                                       // darker crown
    });
    const [sx, sy, sz] = d.bs || [d.long ? 1.25 : 1, d.wide ? 1.08 : 1, d.wide ? 1.3 : 1];
    const body = lathe(THREE, [[.001, -.3], [.09, -.29], [.16, -.255], [.195, -.19], [.21, -.1], [.21, 0], [.205, .09], [.19, .17], [.15, .24], [.09, .29], [.001, .31]]);
    body.rotateZ(-Math.PI / 2); body.scale(sx, sy, sz);
    paint(THREE, body, (x, y, z, c) => {
      const xn = x / sx, yn = y / sy; c.copy(A);
      if (d.jacket) c.lerp(new THREE.Color(d.jacket), sstep(-0.09, -0.02, yn) * sstep(-0.24, -0.18, xn) * (1 - sstep(0.17, 0.23, xn)));   // uniform coat
      if (d.c3) c.lerp(D, sstep(0.08, 0.15, yn) * sstep(0.2, 0.08, xn));                                    // darker saddle
      c.lerp(B, Math.max(sstep(-0.06, -0.15, yn), sstep(0.16, 0.26, xn) * sstep(0.06, -0.04, yn)));        // cream belly and chest
    });
    const leg = lathe(THREE, [[.001, -.24], [.06, -.238], [.082, -.222], [.086, -.198], [.074, -.17], [.064, -.12], [.066, -.04], [.07, 0], [.06, .03], [.001, .045]], 20);
    paint(THREE, leg, (x, y, z, c) => { c.copy(A); if (d.socks) c.lerp(B, sstep(-0.15, -0.19, y)); });   // cream paws
    return { head, headH: K.hullGeo(head, 0.012), body, bodyH: K.hullGeo(body, d.bw || 0.012), leg, legH: K.hullGeo(leg, 0.012) };
  });
}
function partsGeo(THREE) {
  return C(THREE, 'parts', () => {
    const K = kit(THREE);
    const up = new THREE.ConeGeometry(1, 1, 20); up.scale(0.042, 0.17, 0.09); up.translate(0, 0.085, 0);
    const upIn = new THREE.ConeGeometry(1, 1, 16); upIn.scale(0.014, 0.11, 0.055); upIn.translate(0.028, 0.07, 0);
    const flop = new THREE.SphereGeometry(1, 24, 16); flop.scale(0.045, 0.15, 0.095); flop.translate(0, -0.11, 0);
    const curl = new THREE.TorusGeometry(0.085, 0.042, 12, 28, Math.PI * 1.55);
    const stick = new THREE.CylinderGeometry(0.02, 0.042, 0.28, 14); stick.translate(0, 0.14, 0);
    return { up, upH: K.hullGeo(up, 0.01), upIn, flop, flopH: K.hullGeo(flop, 0.01), curl, curlH: K.hullGeo(curl, 0.012), stick, stickH: K.hullGeo(stick, 0.01),
      arc: new THREE.TorusGeometry(0.015, 0.0035, 6, 12, Math.PI), lid: new THREE.TorusGeometry(0.03, 0.006, 6, 14, Math.PI) };
  });
}
const hulled = (THREE, K, geo, hull, mat, p) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; m.add(new THREE.Mesh(hull, K.lineMat)); p.add(m); return m; };
// head, face and ears (shared by the dogs and the boss)
function dogHead(THREE, K, d, h, DG, o) {
  const P = partsGeo(THREE), dark = new THREE.MeshBasicMaterial({ color: 0x2b1b2e }), lip = new THREE.MeshBasicMaterial({ color: 0x5a2f3a });
  hulled(THREE, K, DG.head, DG.headH, skinMat(THREE), h);
  const mz = d.muz || (d.bigNose ? [0.13, 0.085, 0.12] : [0.115, 0.085, 0.13]), fx = 0.2 + mz[0];
  K.outline(K.ball(mz[0], mz[1], mz[2], d.c2, 0.2, -0.075, 0, h), 0.008);
  K.ball(d.bigNose ? 0.06 : 0.042, d.bigNose ? 0.048 : 0.034, d.bigNose ? 0.075 : 0.056, K.vinyl(d.bigNose ? '#e2748a' : BK, { roughness: 0.15, clearcoat: 1 }), fx - 0.012, -0.035, 0, h).castShadow = false;
  o.mouth = K.group(0, 0, 0, h); o.open = K.group(0, 0, 0, h); o.eyes = K.group(0, 0, 0, h); o.shut = K.group(0, 0, 0, h);
  K.ball(0.012, 0.035, 0.045, lip, fx - 0.016, -0.118, 0, o.open); K.ball(0.014, 0.018, 0.028, PK, fx - 0.008, -0.134, 0, o.open); o.open.visible = false;
  const add = (g, geo, mat, sx, sy, sz, x, y, z, ry) => { const m = new THREE.Mesh(geo, mat); m.scale.set(sx, sy, sz); m.position.set(x, y, z); m.rotation.y = ry || 0; g.add(m); return m; };
  const irM = K.vinyl(d.iris, { roughness: 0.1, clearcoat: 1 }), blM = K.basic('#F7A8BC', 0.6), earM = K.mat(d.earC || d.c), pinkM = K.mat(PK);
  o.ears = [];
  [-1, 1].forEach(s => {
    add(o.mouth, P.arc, lip, 1, 1, 1, fx - 0.008, -0.098, s * 0.015).rotation.set(0, Math.PI / 2, Math.PI);
    add(o.eyes, K.G.sphere, K.eyeMat, 0.032, 0.07, 0.056, 0.185, 0.045, s * 0.105, -s * 0.45);
    add(o.eyes, K.G.sphere, irM, 0.013, 0.032, 0.034, 0.206, 0.028, s * 0.104, -s * 0.45);
    add(o.eyes, K.G.sphereLo, K.white, 0.017, 0.017, 0.017, 0.214, 0.076, s * 0.094);
    add(o.eyes, K.G.sphereLo, K.white, 0.008, 0.008, 0.008, 0.215, 0.014, s * 0.122);
    add(o.shut, P.lid, dark, 1, 1, 1, 0.198, 0.04, s * 0.105).rotation.set(0, Math.PI / 2 - s * 0.45, Math.PI);
    add(h, K.G.sphere, blM, 0.012, 0.022, 0.034, 0.168, -0.035, s * 0.168, -s * 0.8);
    if (d.dots) add(h, K.G.sphere, K.mat(CR), 0.016, 0.016, 0.028, 0.172, 0.13, s * 0.085, -s * 0.4);     // shiba "maro" eyebrow dots
    if (d.brows) { const br = K.rbox(0.02, 0.022, 0.07, 0.009, BK, 0.178, 0.13, s * 0.1, h); br.rotation.x = s * (d.brows === 2 ? 0.3 : 0.12); br.castShadow = false; }
    let g = null;
    if (d.ear === 'up' || d.ear === 'big') {
      g = K.group(-0.02, 0.165, s * 0.13, h); g.rotation.x = s * 0.3; g.scale.setScalar(d.ear === 'big' ? d.earS : 1);
      hulled(THREE, K, P.up, P.upH, earM, g); g.add(new THREE.Mesh(P.upIn, pinkM));
    } else if (d.ear === 'flop') { g = K.group(-0.01, 0.13, s * 0.215, h); g.rotation.set(-s * 0.28, 0, 0.12); hulled(THREE, K, P.flop, P.flopH, earM, g); }
    else if (d.ear === 'puff') { g = K.group(0, 0.06, s * 0.24, h); K.outline(K.ball(0.09, 0.14, 0.075, d.c, 0, -0.06, 0, g), 0.01); }
    else if (d.ear === 'rose') { g = K.group(-0.03, 0.08, s * 0.235, h); g.rotation.x = s * 0.6; K.outline(K.ball(0.055, 0.04, 0.075, earM, 0, 0, 0, g), 0.008); }
    if (g) o.ears.push(g);
  });
  o.shut.visible = false;
  return fx;
}

/* createDog(THREE, kind) -> { root, update(state, time, dt) } */
export function createDog(THREE, kind) {
  if (!DOGS[kind]) kind = 'shiba';
  const d = DOGS[kind], K = kit(THREE), o = {}, root = K.group(), body = K.group(0, 0, 0, root), P = partsGeo(THREE);
  const DG = dogGeo(THREE, kind, d), skin = skinMat(THREE), sx = d.long ? 1.25 : 1, sz = d.wide ? 1.3 : 1, by0 = d.short ? 0.3 : 0.42, legY = d.short ? 0.6 : 1;
  hulled(THREE, K, DG.body, DG.bodyH, skin, body).position.y = by0;
  const h = o.head = K.group(0.3 * sx, by0 + 0.38, 0, body); h.scale.setScalar(1.3);
  const fx = dogHead(THREE, K, d, h, DG, o);
  o.legs = [];
  [[0.17, 0.11], [0.17, -0.11], [-0.17, 0.11], [-0.17, -0.11]].forEach(q => {
    const l = K.group(q[0] * sx, 0.24 * legY, q[1] * sz, body); l.scale.y = legY; hulled(THREE, K, DG.leg, DG.legH, skin, l); o.legs.push(l);
    if (kind === 'poodle') K.outline(K.ball(0.1, 0.07, 0.1, d.c, 0, -0.17, 0, l), 0.01);   // ankle puffs
  });
  // tail
  const tl = o.tail = K.group(-0.27 * sx, by0 + 0.1, 0, body), tm = K.mat(d.c);
  if (d.tail === 'curl') { const m = hulled(THREE, K, P.curl, P.curlH, tm, tl); m.position.set(0.02, 0.09, 0); m.rotation.z = -0.4; K.ball(0.042, 0.042, 0.042, tm, 0.085, 0, 0, m); K.ball(0.042, 0.042, 0.042, CR, 0.013, -0.084, 0, m); }
  else if (d.tail === 'stick' || d.tail === 'pom') {
    const m = hulled(THREE, K, P.stick, P.stickH, tm, tl); m.rotation.z = 0.7;
    if (d.tail === 'pom') { m.scale.setScalar(0.7); K.outline(K.ball(0.13, 0.13, 0.13, d.c, 0, 0.32, 0, m), 0.014); }
    if (d.tip) K.ball(0.03, 0.045, 0.03, CR, 0, 0.27, 0, m);
  } else K.outline(K.ball(0.07, 0.065, 0.07, d.c, 0, 0.02, 0, tl), 0.01);
  // Bureau badge on the chest
  const gm = K.vinyl(GOLD, { metalness: 0.45, roughness: 0.25 });
  if (kind !== 'sleepwalk') K.cyl(0.05, 0.018, gm, 0.31 * sx + 0.006, by0 + 0.02, 0, body).rotation.z = Math.PI / 2;
  // breed outfits
  if (kind === 'shiba') {   // little patrol cap with a fishbone badge
    const cap = K.group(-0.01, 0.215, 0, h); cap.rotation.z = -0.12;
    K.outline(K.cyl(0.11, 0.075, '#3f8a78', 0, 0.02, 0, cap), 0.008); K.cyl(0.113, 0.025, CR, 0, -0.005, 0, cap); K.ball(0.035, 0.035, 0.035, CR, 0, 0.07, 0, cap);
    const f = createFishbone(THREE, K.mat(GOLD), 0.16); f.position.set(0.113, 0.022, 0); f.rotation.y = Math.PI / 2; cap.add(f);
  } else if (kind === 'nose') {   // detective cap
    K.outline(K.ball(0.2, 0.1, 0.215, '#8a6a45', -0.01, 0.19, 0, h), 0.008);
    K.rbox(0.11, 0.02, 0.2, 0.01, '#7a5a38', 0.17, 0.16, 0, h).rotation.z = -0.35; K.rbox(0.09, 0.02, 0.18, 0.01, '#7a5a38', -0.19, 0.15, 0, h).rotation.z = 0.4;
  } else if (kind === 'poodle') {   // top puff with a searchlight
    K.outline(K.ball(0.17, 0.14, 0.18, d.c, -0.03, 0.2, 0, h), 0.01);
    K.rbox(0.07, 0.06, 0.12, 0.02, K.vinyl('#ffd23f', { emissive: '#ffd23f', emissiveIntensity: 1.4 }), 0.13, 0.25, 0, h).castShadow = false;
    o.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 1.3, 3.6, 16, 1, true), K.basic('#fff2c4', 0.07, true));
    o.beam.rotation.z = 1.27; o.beam.position.set(2.24, by0 + 0.16, 0); o.beam.castShadow = false; body.add(o.beam);
  } else if (kind === 'captain') {   // peaked captain cap
    const cap = K.group(-0.01, 0.2, 0, h);
    K.outline(K.mesh(new THREE.CylinderGeometry(0.21, 0.165, 0.11, 28), '#3e4a7a', 1, 1, 1, 0, 0.055, 0, cap), 0.008); K.cyl(0.168, 0.03, CR, 0, 0, 0, cap);
    K.rbox(0.13, 0.022, 0.25, 0.01, BK, 0.16, -0.01, 0, cap).rotation.z = -0.3;
    const f = createFishbone(THREE, K.mat(GOLD), 0.2); f.position.set(0.19, 0.06, 0); f.rotation.y = Math.PI / 2; cap.add(f);
  } else if (kind === 'corgi') {   // red bandana
    K.mesh(K.G.cone, '#E77863', 0.06, 0.2, 0.19, 0.31 * sx + 0.02, by0 + 0.03, 0, body).rotation.z = Math.PI;
  } else if (kind === 'bulldog') {   // jowls, underbite, steel helmet, back armor
    const st = K.vinyl('#8f9bb5', { metalness: 0.5, roughness: 0.3 });
    [-1, 1].forEach(s => { K.ball(0.07, 0.07, 0.085, d.c2, 0.25, -0.1, s * 0.08, h); K.cone(0.012, 0.03, '#ffffff', fx - 0.004, -0.103, s * 0.045, h); });
    K.outline(K.ball(0.205, 0.12, 0.225, st, -0.02, 0.175, 0, h), 0.008); K.mesh(K.G.cyl, st, 0.215, 0.03, 0.235, -0.02, 0.135, 0, h);
    K.outline(K.ball(0.22, 0.075, 0.24, st, -0.04, by0 + 0.21, 0, body), 0.008);
  } else if (kind === 'sleepwalk') {   // nightcap
    const nc = K.group(-0.02, 0.2, 0, h); nc.rotation.z = 0.5;
    K.outline(K.cone(0.15, 0.34, '#7fa0e6', 0, 0.12, 0, nc), 0.008); K.cyl(0.155, 0.04, '#ffffff', 0, -0.04, 0, nc); K.ball(0.05, 0.05, 0.05, '#ffffff', 0, 0.3, 0, nc);
  } else if (kind === 'mop') {   // soft rounded mop-lock hair, a fringe and a mop
    K.outline(K.ball(0.22, 0.13, 0.24, d.c, -0.01, 0.15, 0, h), 0.008);
    for (let i = 0; i < 11; i++) { const a = Math.PI * (0.34 + i / 10 * 1.32); K.outline(K.ball(0.06, 0.13, 0.06, d.c, Math.cos(a) * 0.235, 0.02, Math.sin(a) * 0.255, h), 0.008); }
    for (let i = 0; i < 5; i++) { const z = (i - 2) * 0.06; K.ball(0.035, 0.055, 0.04, d.c, 0.165 - Math.abs(z) * 0.35, 0.15, z, h); }
    o.mop = K.group(0.2, by0 - 0.05, 0.3, body); K.cyl(0.022, 0.9, '#7a4a2b', 0, 0.2, 0, o.mop).rotation.z = 0.4; K.ball(0.18, 0.06, 0.14, '#dff6ff', 0.2, -0.25, 0, o.mop);
  }
  o.towel = K.rbox(0.46, 0.05, 0.5, 0.025, '#ff8fb8', -0.01, 0.26, 0, h); o.towel.visible = false;
  o.tape = K.group(0.75 * sx, by0 + 0.25, 0, body); K.torus(0.09, 0.04, GOLD, 0, 0, 0, o.tape).rotation.y = Math.PI / 2; o.tape.visible = false;
  if (d.big) root.scale.setScalar(d.big);
  const base = root.scale.x; o.icon = null; o.iconKind = null; let blink = 1 + Math.random() * 3;
  function update(st, t, dt) {
    st = st || {}; dt = Math.min(dt || 0.016, 0.1);
    const mv = st.moving ? 1 : 0, f = d.short ? 16 : 12, sw = Math.sin(t * f) * 0.55 * mv, ez = Math.min(1, dt * 10);
    o.legs[0].rotation.z = sw; o.legs[3].rotation.z = sw; o.legs[1].rotation.z = -sw; o.legs[2].rotation.z = -sw;
    let y = mv ? Math.abs(Math.sin(t * f)) * 0.025 : 0, pitch = 0, hz = 0, ls = 1;
    if (st.sleeping) { y = -0.17 + Math.sin(t * 1.6) * 0.012; hz = -0.25; ls = 0.3; }
    else if (st.crouch) { y = -0.08; pitch = -0.12; hz = -0.1; ls = 0.65; }
    else if (st.barking) hz = 0.25;
    body.position.y += (y - body.position.y) * ez; body.rotation.z = pitch;
    body.rotation.x = st.slipped ? 1.35 : 0; if (st.slipped) body.position.y = 0.22;
    o.legs.forEach(l => { l.scale.y += (legY * ls - l.scale.y) * ez; });
    h.rotation.z += (hz - h.rotation.z) * ez; h.rotation.x = st.icon === '?' ? Math.sin(t * 6) * 0.15 : 0;
    blink -= dt; if (blink < -0.12) blink = 2 + Math.random() * 3;
    const shut = !!(st.sleeping || d.sleepy) || blink < 0; o.shut.visible = shut; o.eyes.visible = !shut;
    const open = !!st.barking && Math.sin(t * 14) > -0.3; o.open.visible = open; o.mouth.visible = !open;
    o.tail.rotation.x = Math.sin(t * (mv || st.crouch ? 14 : 4)) * (st.crouch ? 0.5 : 0.3);
    o.ears.forEach((e, i) => { e.rotation.y = st.icon === '!' ? (i ? 1 : -1) * 0.2 : 0; });
    o.towel.visible = !!st.towel; o.tape.visible = !!st.sealing;
    if (o.beam) o.beam.visible = !st.sleeping;
    if (o.mop) o.mop.rotation.y = st.wiping ? Math.sin(t * 10) * 0.5 : 0;
    const ik = st.icon || (st.sleeping ? 'z' : null);
    if (ik !== o.iconKind) { if (o.icon) root.remove(o.icon); o.icon = ik ? K.icon(ik) : null; if (o.icon) { o.icon.position.set(0.3, 1.55, 0); o.icon.scale.multiplyScalar(1 / base); root.add(o.icon); } o.iconKind = ik; }
    if (o.icon) o.icon.position.y = 1.55 + Math.sin(t * 4) * 0.04;
  }
  return { root, parts: o, update };
}

/* ---------------- Moon Governor Wondel (boss, about 3 m tall) ---------------- */
export function createGovernor(THREE) {
  const K = kit(THREE), o = {}, root = K.group(), b = K.group(0, 0, 0, root);
  const d = { c: '#E8C08A', c2: CR, ear: 'up', iris: '#5a3a22', socks: 1, brows: 2, jacket: '#2f3a7a', bs: [3.3, 3.6, 3.5], bw: 0.03 };
  const DG = dogGeo(THREE, 'governor', d), skin = skinMat(THREE), gm = K.vinyl(GOLD, { metalness: 0.45, roughness: 0.25 });
  hulled(THREE, K, DG.body, DG.bodyH, skin, b).position.y = 1.25;
  const h = o.head = K.group(1.05, 2.15, 0, b); h.scale.setScalar(2.4); dogHead(THREE, K, d, h, DG, o);
  [-1, 1].forEach(s => { K.rbox(0.42, 0.1, 0.3, 0.05, gm, 0.45, 1.86, s * 0.42, b).rotation.x = s * 0.6; });   // epaulettes
  K.cyl(0.14, 0.04, gm, 1.02, 1.2, 0, b).rotation.z = Math.PI / 2;
  const f = createFishbone(THREE, K.mat('#2f3a7a'), 0.4); f.position.set(1.05, 1.2, 0); f.rotation.y = Math.PI / 2; b.add(f);
  o.helm = K.group(0, 0, 0, h);
  const dome = K.ball(0.41, 0.4, 0.41, K.vinyl('#bfe0ff', { transparent: true, opacity: 0.22, roughness: 0.02, clearcoat: 1, depthWrite: false }), 0.02, 0.05, 0, o.helm); dome.castShadow = false;
  K.torus(0.31, 0.032, gm, 0.02, -0.17, 0, o.helm).rotation.x = Math.PI / 2;
  o.lamp = K.rbox(0.08, 0.06, 0.16, 0.02, K.vinyl('#fff2c4', { emissive: '#fff2c4', emissiveIntensity: 0.6 }), 0.29, 0.33, 0, o.helm); o.lamp.rotation.z = -0.75;
  o.frost = K.ball(0.43, 0.42, 0.43, K.vinyl('#eefaff', { transparent: true, opacity: 0.85, roughness: 0.5, clearcoat: 0.3, flatShading: true }), 0.02, 0.05, 0, h); o.frost.castShadow = false; o.frost.visible = false;
  o.legs = [];
  [[0.6, 0.42], [0.6, -0.42], [-0.6, 0.42], [-0.6, -0.42]].forEach(q => { const l = K.group(q[0], 0.72, q[1], root); l.scale.setScalar(3); hulled(THREE, K, DG.leg, DG.legH, skin, l); o.legs.push(l); });
  const t = o.tail = K.group(-1.0, 1.55, 0, b); o.seg = [];
  for (let i = 0; i < 6; i++) { const r = 0.2 - i * 0.018, s = K.ball(r, r, r, i === 5 ? CR : d.c, -i * 0.27, i * 0.12, 0, t); K.outline(s, 0.025); o.seg.push(s); }
  o.fish = K.group(-1.55, 0.72, 0, t); const fm = K.vinyl('#7fd0e6', { emissive: '#7fd0e6', emissiveIntensity: 0.9 }); K.ball(0.26, 0.14, 0.07, fm, 0, 0, 0, o.fish); K.cone(0.12, 0.18, fm, -0.3, 0, 0, o.fish).rotation.z = -Math.PI / 2; o.fish.visible = false;
  o.gun = K.group(0.9, 1.0, 0.75, b); K.rbox(0.5, 0.2, 0.2, 0.05, '#5a6a8a', 0, 0, 0, o.gun); K.torus(0.14, 0.06, GOLD, -0.1, 0.16, 0, o.gun); o.gun.visible = false;
  let blink = 2;
  function update(st, time, dt) {
    st = st || {}; dt = Math.min(dt || 0.016, 0.1); const m = st.mode || 'idle', walking = m === 'walk' || m === 'ring' || m === 'dash';
    const sw = walking ? Math.sin(time * 9) * 0.4 : 0;
    o.legs[0].rotation.z = sw; o.legs[3].rotation.z = sw; o.legs[1].rotation.z = -sw; o.legs[2].rotation.z = -sw;
    let by = 0, hz = 0;
    if (m === 'tele' && st.move === 'pounce') { by = -0.35; hz = 0.2; }
    else if (m === 'tele' && st.move === 'sniff') hz = -0.5;
    else if (m === 'tele' && (st.move === 'shock' || st.move === 'stomp')) by = 0.25 + Math.sin(time * 20) * 0.03;
    else if (m === 'stun' || m === 'dizzy') { hz = Math.sin(time * 6) * 0.3; by = -0.2; }
    else if (m === 'yield') { by = -0.45; hz = -0.15; }
    b.position.y += (by - b.position.y) * Math.min(1, dt * 12); h.rotation.z = hz;
    o.seg.forEach((s, i) => { s.position.z = Math.sin(time * (m === 'spin' ? 12 : 3) - i * 0.6) * 0.06 * i; });
    blink -= dt; if (blink < -0.14) blink = 2.5 + Math.random() * 3;
    const shut = m === 'stun' || m === 'dizzy' || m === 'yield' || blink < 0; o.shut.visible = shut; o.eyes.visible = !shut;
    o.open.visible = m === 'tele'; o.mouth.visible = m !== 'tele';
    o.fish.visible = !!st.fishOnTail; o.frost.visible = !!st.frosted;
    o.helm.visible = m !== 'yield'; o.gun.visible = !!st.taping;
    o.lamp.material.emissiveIntensity = st.sweeping ? 2.2 : 0.6;
  }
  return { root, parts: o, update };
}
```
````

---

<!--STEP 06b-dogs-->
## 06b — Dogs

附圖：`model-dogs.png`

````
Add the dogs of the Bureau of Woof Order. Don't change controls, camera, forms, seams or HUD layout.

LOOK: use createDog(THREE, kind) from src/game/models/dogs.js (kinds: shiba, nose, ear, poodle, captain, corgi, bulldog, sleepwalk, mop). Every frame: dog.root.position.set(x, 0, y); dog.root.rotation.y = -dogHeading; dog.update({ moving, sleeping, crouch (the pounce wind-up), barking, icon: '?' when suspicious, '!' when chasing, otherwise null }, time, dt). The model already draws the "?" and "!" icons. Don't build any other dog model.

PERCEPTION (dogs never know the cat's true position; only what they see, hear, smell or are told):
- Sight: a cone in front (half-angle 0.68 rad for the Shiba; range 7 m × the form's visibility; within 1.3 m they notice in any direction). Line of sight is blocked by any tile taller than 0.5 m (1.5 m for Giant). A cat hidden in a box is invisible unless the lid is lifted and the dog is within 4.2 m. Shadow form is invisible.
- Hearing: noises have a radius (meow 7, footsteps per form, toy 7.5, Giant roar 9). A dog inside the radius goes to investigate the noise's position, not the cat.
- Suspicion meter: fills faster when the cat is close and in the middle of the cone. At 0.35 → "suspicious" (yellow "?" diamond over the head, it stops and stares). At 1.0 → "chase" (red "!" triangle).

STATES: patrol (walk the route; * points = stop 1.5 s and look around) → suspicious → investigate (walk to the noise or last-seen spot and look around for 2.6 s) → chase (run at the cat's last seen position, re-seeing it updates it) → pounce (within 1.75 m: crouch 0.4 s as a warning, then dash 0.28 s at 9 m/s) → search (look around the last seen spot for 4 s) → return to patrol. If it hits during the pounce, the cat is caught.
Speeds (patrol / investigate / chase): Shiba 1.75 / 2.6 / 3.85.

CAUGHT: show a card "Caught!" with a funny line (e.g. "The Shiba carries Miru off with a 'just doing my job' face.") and the reason ("It saw you clearly and the pounce landed."), and a "Try again" button. Respawn at the latest checkpoint (the level start, a zone checkpoint, or the theft checkpoint). Solved switches and unlocked forms stay. Dogs restart at the patrol point farthest from the cat. The cat gets 2.6 s of protection.

DISTRACTIONS: kicking the toy ball or meowing (Space: radius 7 noise, 1.2 s cooldown, a "Meow~" floating text) makes dogs investigate. Purr: hold Interact within 3.3 m of a calm dog (patrolling, not suspicious) for about 1.7 s and it falls asleep for 8 s (the prompt shows "Purr to make the dog sleepy" with a progress bar).

ALERT LEVELS (the HUD chip; hidden at 0): 1 "Commotion" when the main can is taken; 2 "Lockdown" when the can is carried far from its pedestal (dogs switch to "patrol after theft" routes, gates marked "closes when lockdown" close after 3 s); 3 "Reinforcements" if a chase lasts more than 7 s at level 2 (dogs marked "appears on reinforce" come in); it drops back to 2 after 6 quiet seconds. A level's maxAlert caps it (the Prologue's cap is 1).

PROLOGUE DOG: the Shiba "shiba" stays hidden until Miru first reaches the area behind the sofa (y < 5 and x < 5). Then it walks in with the caption "pitter-patter…" and the hint "A dog is coming! The sofa blocks its view. Draw a Cat Seam from the fishbone stitch."

Check:
1. The Shiba follows its patrol and pauses at the * points.
2. Standing in its cone, the "?" appears, then the "!", and it catches the cat after a visible crouch.
3. Hiding in the box during a chase: it searches and gives up.
4. The toy ball and meows lure it to the noise spot.
5. The alert chip stays hidden until the can is taken.
````

---

<!--STEP 07-prologue-menus-->
## 07 — Full Prologue, menus, saving

````
Finish the Prologue and add the menus and saving. Don't change gameplay already accepted.

Prologue goals, shown in the goal bar in this order:
1. "Eat the last bite of the sardine can next to the box"
2. (if inside the starting nook) "Press 2 to become Mini Cat and crawl under the cabinet"
3. (behind the sofa) "Stand by the sofa-leg stitch and click it, then click the cupboard-side stitch"
4. "Kick the toy ball to lure the Shiba away, then take the Practice Map Can"
5. (carrying the can, behind the window) "Hop into the window box with the map can"
6. otherwise "Draw a seam from behind the coffee table back to the window box"

Hints:
- When the first seam opens: "The seam is open! Walk to its mouth and click to slip through. Seams are free in the Prologue."
- When the cat first walks east of x 6 before the theft: "The Shiba guards the map can. Kick the toy ball to send it to check the noise."
- The Prologue never punishes: being caught just returns you to the latest checkpoint.

Title screen (over the slowly rotating Prologue room): big title "Purrfect Heist", subtitle "Seams of the Universe" and the line "Tonight, the whole universe is my can." Buttons: "Start" (it says "Continue" once any level is cleared), "Training (Tutorial)", "Select Level" and "Settings". Starting also starts the audio.

Level Select: a list of levels in order: Training (always open), Prologue, Level 1 The Sneezing Kitchen, Level 2 The Undersea Universe in the Washing Machine, Level 3 The Museum Where Dreaming Is Forbidden, Level 4 The Sky Market Where Rain Falls Upward, Final: The Canned Moon. Locked until the previous one is cleared; cleared ones show ✓ and the best time. A footer line shows counts: "Collectibles 0/5 · Empty bowls 0/5 · Hidden flavors 0/2".

Saving: progress (unlocked forms and abilities, cleared levels, best times, collectibles, bowls, flavors, settings, and the current level for Continue) is saved to a Base44 entity "PlayerProgress" when the player is signed in, otherwise to localStorage. Playing never requires sign-in. Settings has "Clear progress", which needs a second click to confirm.

Check: play the Prologue from the title screen to the results without ?cheat and list each step: eat → Mini → crawl → seam → toy → can → seam back → box → results → back to title shows "Continue".
````

---

<!--STEP 08-audio-->
## 08 — Music and sound

附檔：6 個配樂（`bgm_four_silent_feet`、`bgm_l1_kitchen`、`bgm_l2_laundry`、`bgm_l3_museum`、`bgm_l4_market`、`boss_forbidden_can_of_stars`）

````
Add audio. Don't change anything else.

Music (use my uploaded files; load each only when first needed; loop; crossfade over about 1 s when switching, never two at once; pause when the browser tab is hidden):
- bgm_four_silent_feet: title, Prologue, Training, Canned Moon outer area, endings
- bgm_l1_kitchen: Level 1
- bgm_l2_laundry: Level 2
- bgm_l3_museum: Level 3
- bgm_l4_market: Level 4
- boss_forbidden_can_of_stars: boss fight and escape
Volume: music 55% by default (slider), 72% of that while sneaking, 100% while chased or escaping, 45% while paused. Audio starts from the title buttons; if it fails, show "Retry audio". The game must be fully playable muted (M toggles mute).

Sound effects: synthesize all of them with the Web Audio API (no files): meow (two sawtooth chirps 620→880→520 Hz), Giant roar, purr (low rumble pulses), one transform sound per form (shrink: sine sweep down; grow: low boom; liquid: splash; shadow: soft whoosh; back: a little blip), soft footsteps (filtered noise), water steps, dog bark, suspicious "huh?" two-note, pounce growl, caught jingle, toy squeak, box hop, lever crank, seam open/close, seam crossing (rising sine), can pickup (three rising notes), unlock fanfare (C-E-G-C).

Sound captions option: when on, important sounds show a short caption with a direction arrow at the screen edge (e.g. "↗ pitter-patter…"), never an exact position.

Check:
1. The music changes with the level and never doubles.
2. Mute works.
3. Every action listed has a sound.
````

---

<!--STEP 09-training-->
## 09 — Training level (Kitty Boot Camp)

附圖：`scene-training.png`

````
Add the Training level, opened from the title button "Training (Tutorial)". Reuse every system as-is; don't change them.

Special rules: all forms and Meow Throw are lent for this level only (never saved), seams are free, maxAlert is 1, and being caught returns you to the start of the current station. Look: a pastel pet-shop course (pink walls, baby-blue wainscot, honey wood floor, bunting, paw-print floor stickers), like scene-training.png. Each station has a colored sign: "① Moving & Boxes", "② Cat Seams", "③ Giant Cat", "④ Liquid Cat", "⑤ Shadow Cat", "⑥ Dogs & Tiptoe", "⑦ Meow Throw".

LEVEL MAP CARD: training  (55 x 10 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     0123456789012345678901234567890123456789012345678901234
  0  #######################################################
  1  #######################################################
  2  #######.....C......########.......%..........#...C....#
  3  #.....#.....C.......#######.......%..........#...C....#
  4  #.....#.....C......#......#.......%..........#...C....#
  5  #.....c.....C.............#.......%...................#
  6  #.....#.....C......#......#.......%..........#........#
  7  #.....#.....C......#......#.......%..........#........#
  8  #######.....C......#......#.......%..........#........#
  9  #######################################################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '.' = floor
  'C' = solid (blocks movement), height 1 m - looks like: counter/block
  '%' = light fence: only Shadow Cat passes, height 1.2 m, does NOT block sight - looks like: light fence
  'c' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.34 m - looks like: low furniture with a crawl gap underneath
Shadow areas (Shadow Cat can move here): x 31-38 y 2-9 (plus every light-fence tile)

Start: (2.5,5.5) hidden inside box "home", camera facing east

Objects:
  - Cardboard box "home" at (2.5,5.5) - safe hiding spot
  - Cat Seam stitch "T1a" at (11.4,5.5) pairs with "T1b"
  - Cat Seam stitch "T1b" at (13.6,5.5) pairs with "T1a"
  - Heavy push object "crate" (crate, height 1.3) moves between tiles (19,5) / (19,3) - Giant Cat only
  - small can (+50 Wonder) at (17.5,7.5)
  - Liquid pipe "tpipe" from (24.5,6.5) to (27.5,6.5)
  - Searchlight "tspot" mounted at (32.5,2.2), lit circle radius 1 sweeping (32.5,2.8) -> (32.5,7.6) every 7s (does not alert dogs)
  - Cardboard box "fbox" at (38.5,2.5) - safe hiding spot
  - Kickable toy ball at (39.5,6.5) (makes a noise where it stops)
  - Furball Decoy at (36.5,7.5)
  - MAIN CAN pedestal at (47.5,2.5), player stands at (47.5,3.45), hold 0.6s
  - Cardboard box "goal" at (47.5,7.5) - FINISH box (bring the can here) - safe hiding spot
  - small can (+50 Wonder) at (44.5,2.5)
  - Trigger zone "zB" rect x 7-11, y 2-8 - checkpoint "B" at (8,5.5) - shows a hint
  - Trigger zone "zC" rect x 13-18, y 2-8 - checkpoint "C" at (14.5,5.5) - shows a hint
  - Trigger zone "zD" rect x 20-25, y 4-8 - checkpoint "D" at (21,6) - shows a hint
  - Trigger zone "zE" rect x 27-33, y 2-8 - checkpoint "E" at (28.5,6.5) - shows a hint
  - Trigger zone "zF" rect x 38-44, y 2-8 - checkpoint "F" at (36.5,5.5) - shows a hint
  - Trigger zone "zG" rect x 43-44.99, y 2-8 - checkpoint "G" at (43.5,5.5) - shows a hint

Dogs:
  - Sentry Shiba "pup" starts at (41.5,3)
      patrol: (41.5,3)* -> (41.5,7.5)*
  - Armored Bulldog "bull" starts at (48.5,5.5) and stands guard facing 3.14 rad
      patrol: (48.5,5.5)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: maxAlert=1; coreR=99; cpTheft=[46.5,7.5]; free=true; tutorial=true; allForms=true

MEOW THROW (first used here): hold Space for more than 0.22 s to aim; a yellow target ring shows where the sound will land (along the camera direction, 2.5–11 m depending on camera pitch, stopping at tall walls). Release to throw: costs 8 Wonder, 3 s cooldown, makes a radius-8 noise at the target, and the dog goes there. A short tap of Space is still a normal meow.

Items: Furball Decoy (right-click or the Item button): it's thrown in the camera direction, runs 1.6 s, and dogs that see it go to inspect it and sniff it for 2 s.

Station hints (show the hint when entering each zone; also show the matching goal):
1. "Welcome to Kitty Boot Camp! Every ability is on loan here. Click (or press E) to leave the box." then "WASD to move, mouse to look. Space to meow. There's a hole in the east corner — press 2 for Mini Cat and crawl through."
2. "Station 2: Cat Seams. Stand by the glowing fishbone stitch and click (or press F), then click the stitch across the low cabinet."
3. "Station 3: Giant Cat (3). Giant pushes heavy things and presses plates, but it's loud. Push the big crate to the east."
4. "Station 4: Liquid Cat (4). Flow into pipes: walk to the pipe mouth and click."
5. "Station 5: Shadow Cat (5). Only works inside dark shadow areas and passes light fences. Light knocks you out of it — wait for the searchlight to pass."
6. "Station 6: Dogs. Dogs see a cone in front and hear footsteps. Hold Shift to tiptoe silently; hide in a box if seen. Kick the toy or meow to lure them."
7. "Station 7: Meow Throw. The Bulldog watches the door. From outside, hold Space, aim deep into the room (east) and release — it will go and check."
After taking the can: "Got it! The dogs will come to check the pedestal. Hop into the goal box to the south."
Finishing: story cards "Miru carries the Training Can back into the box.", "Inside is a sticker: 'Training complete! Tonight every can in the universe is waiting.'", "These forms were only lent to you. In the real adventure you unlock them one can at a time." Then the results with the buttons "Start the adventure" and "Back to title".

Check: complete all 8 stations without ?cheat and report each one.
````

---

<!--STEP 10-kitchen-->
## 10 — Level 1: The Sneezing Kitchen

附圖：`scene-kitchen.png`

````
Add Level 1. Reuse all systems; don't change them.

Look (scene-kitchen.png): a fairytale kitchen at night: a mint-teal shadowed room with honey-gold lamp light, a round cream retro fridge with two "nostril" vents and the main can glowing in a niche, a wooden table with a white tablecloth (Mini crawls under it), a ceramic sink, a towel rack, cookie jars, hanging pans, a wooden beam ceiling, and a fishbone rug by the start box.
Reward: Giant Cat (on finishing). Can trouble: Burping Can (every 9 s the carried can burps a radius-8 noise, with a 1.8 s warning; standing still for 1 s during the warning soothes it and delays it; the HUD shows "Burp in 5" / "About to burp! Stand still to soothe it").

LEVEL MAP CARD: kitchen  (18 x 19 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     012345678901234567
  0  ##################
  1  #HPHCCCCCCCKKCCCC#
  2  #................#
  3  #CCC.............#
  4  #..j...TTTT...R..#
  5  #..C...TTTT......#
  6  #CCC...TTTT......#
  7  #............L...#
  8  #.....L..........#
  9  ######...........#
 10  #.............CCC#
 11  #................#
 12  #.............C..#
 13  ##,###############
 14  #,,,C,,~~,,,,#####
 15  #,,,,,,~~,,,,#####
 16  #,,,C,,,,,,,,#####
 17  #,,,C,,~~,,,,#####
 18  ##################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  'H' = solid (blocks movement), height 2.2 m - looks like: drawn as a prop
  'P' = solid (blocks movement), height 0.3 m - looks like: drawn as a prop
  'C' = solid (blocks movement), height 1 m - looks like: kitchen counter
  'K' = solid (blocks movement), height 1 m - looks like: drawn as a prop
  '.' = floor
  'j' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.62 m - looks like: low furniture with a crawl gap underneath
  'T' = gap: ONLY Mini Cat can pass under it, height 0.62 m, crawl gap under it 0.5 m - looks like: drawn as a prop
  'R' = solid (blocks movement), height 1.5 m, does NOT block sight - looks like: towel rack
  'L' = solid (blocks movement), height 0.55 m - looks like: basket
  ',' = floor
  '~' = soup/sea: falling in respawns you at the last safe spot - looks like: drawn as a prop

Start: (2.5,11.5) hidden inside box "home", camera facing east

Objects:
  - Cardboard box "home" at (2.5,11.5) - FINISH box (bring the can here) - safe hiding spot
  - Cat Seam stitch "K1a" at (8.5,7.4) pairs with "K1b"
  - Cat Seam stitch "K1b" at (4.5,4.5) pairs with "K1a"
  - Cat Seam stitch "K2a" at (4.4,2.5) pairs with "K2b"
  - Cat Seam stitch "K2b" at (11.5,2.5) pairs with "K2a"
  - Cat Seam stitch "K3a" at (10.5,11.5) pairs with "K3b"
  - Cat Seam stitch "K3b" at (3.5,10.5) pairs with "K3a"
  - key item at (1.5,4.5) (sets flag "hasHandle")
  - Switch "crank" (crank) at (3.5,2.4), hold 2.2s sets flag "crank" needs flag "hasHandle"
  - MAIN CAN pedestal at (2.5,1.5), player stands at (2.5,2.45), hold 0.8s needs flag "crank"
  - Towel to swat down at (14.5,4.5), drops on (14.5,5.7) (stuns a dog under it)
  - Knock-off object (makes a noise) at (8.5,1.5), lands at (8.5,2.6)
  - Knock-off object (makes a noise) at (15.5,1.5), lands at (15.5,2.6)
  - Kickable toy ball at (9.5,9.5) (makes a noise where it stops)
  - small can (+50 Wonder) at (16.5,2.5)
  - empty bowl (hidden-ending clue) at (12.5,12.5)
  - hidden collectible at (15.5,12.5)
  - Heavy push object "bread" (bread, height 0.7) moves between tiles (14,11) / (16,11) - Giant Cat only
  - Moving plate "plate1" along (5.5,2.5) -> (5.5,4.5), speed 1.3, waits 2.4s at ends, radius 0.62 - the cat can stand on it only after flag "theft"
  - Moving toast "plate2" along (10.5,8.5) -> (10.5,10.4), speed 1.3, waits 2.4s at ends, radius 0.62 - the cat can stand on it only after flag "theft"
  - Moving saucer "plate3" along (7.5,8.5) -> (7.5,9.45), speed 1, waits 2.6s at ends, radius 0.62 - the cat can stand on it only after flag "theft"
  - Gate "lid" (lid) on tiles (6,10) (6,12): open, closes when flag "lockdown"
  - Gate "mug" (mug) on tiles (6,11): open, closes when flag "lockdown" (when closed it becomes a Mini-only gap)
  - Dog entry door "edoor" at (16.95,7.5)
  - Gate "pgate" (door) on tiles (2,13): closed until flag "practice"
  - Heavy push object "bread2" (bread, height 0.7) moves between tiles (4,15) / (6,15) - Giant Cat only
  - Pressure plate "spoon" at (6,16.9) radius 1 - pressed by giant form sets flag "spoon"
  - Gate "sbridge" (spoon) on tiles (7,16) (8,16): closed until flag "spoon" (it is a bridge: when "closed" the tiles become soup/sea)
  - Practice-area exit to next level at (11.5,15.5)

Dogs:
  - Sentry Shiba "shiba" starts at (12,2.5)
      patrol: (5,2.5) -> (12,2.5)* -> (15.5,3) -> (15.5,8)* -> (12.5,8.8) -> (8,8.8)* -> (5,7.5)
      patrol after theft/lockdown: (5,5) -> (8.5,8.6)* -> (13.5,8.5) -> (13.5,3.5)* -> (8,2.4)
  - Alarm Corgi "corgi" starts at (16.4,7.5) (only appears on event "reinforce" through door "edoor")
      patrol: (15.5,7.5) -> (13.5,9)* -> (13.5,3.5)*
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: reward="giant"; trouble="burp"; coreR=3.2; cpTheft=[6.6,3.5]

Rules:
- The fridge sneezes every 5.2 s (the first after 4 s, with the caption "ha… ha…" 1 s before) until the crank is turned. A sneeze blows the cat east out of the area x 1–5.2, y 2–3 and cancels holding the crank. Hint: "The fridge's sneezes blow you away. Turn the handle between two sneezes."
- The Fishbone Handle (key item) is behind the cookie-jar tunnel ('j' gap tile, Mini only); picking it up sets flag "hasHandle" and a checkpoint. The crank needs the handle and a 2.2 s hold, and sets "crank", which unlocks the pedestal.
- After the theft: every floor tile in rows 1–12 and columns 1–16 turns into soup EXCEPT these island rectangles (x0,y0,x1,y1): (1,2,4,2) (6,3,11,7) (10,2,13,2) (9,11,12,12) (7,10,7,12) and the safe area (1,10,6,12) (1,13,16,17). The soup surface rises and turns an orange stew color; the plates/toast/saucer platforms start floating along their paths. Dogs row pot-lid boats on the soup at 0.6x speed. The level's ambient light slowly shifts to coral #E77863 and pulses gently; an alarm lamp over the east door blinks. Hint: "The floor turned into soup! Ride the plates, or use the K3 seam to the exit hallway. The mug handle by the door only fits Mini Cat."
- Swat the towel onto a dog below to stun it for 5.5 s; knock the spice jar or ladle off the counter to make noise.
- Practice area (after the results, "Try your new power"): the practice gate opens, dogs leave, and the goals are "Become Giant (3) and push the bread", then "Press the spoon as Giant", then "Cross the spoon bridge into the washing machine" (the exit to Level 2).
- Story cards on opening the can: "Miru pries open the Puffy Tuna Can. The whiskers grow first.", "Then the whole cat — the box stretches into a hat.", "'Now, problems aren't always bigger than you.'", "Unlocked: Giant Cat (3). Pushes heavy things and presses switches, but it's loud and easy to spot."

Check: play to the results and through the practice exit, and report each step.
````

---

<!--STEP 11-laundry-->
## 11 — Level 2: The Undersea Universe in the Washing Machine

附圖：`scene-laundry.png`

````
Add Level 2. Reuse all systems; don't change them.

Look (scene-laundry.png): inside a washing machine as an undersea world: indigo water, milky bubbles drifting up, soft-purple sock reefs, tin drum walls, warm safety lamps, light shafts from above.
Reward: Liquid Cat. Can trouble: Smelly Can (every 7 s it puffs a scent ring; dogs check that spot; the cat leaves a scent trail that dogs with noses follow, and walking through water ('w') washes it away).

LEVEL MAP CARD: laundry  (22 x 21 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     0123456789012345678901
  0  ######################
  1  #~~~~HHHHHH~~~~HHHHHH#
  2  #~~~~H....H~~~~H,,,,H#
  3  #~~~~H....H~~~~H,,,,H#
  4  #~~~~HHfHHH~~~~HH,HHH#
  5  #~~~~~....~~~~~.....~#
  6  #.........~~~~~.....~#
  7  #...~~~~~~~~~~~~~~~~~#
  8  #...~~~~~~..QQ~~~~..~#
  9  #...~~~~~~....~~~~..~#
 10  #...~~~~~~....~~~~..~#
 11  #...~~~~~~.~~~~~~~ww~#
 12  #~~~~.......ww......~#
 13  #~~~~.......ww......~#
 14  #~~~~.......ww......~#
 15  #~~~~~,~~~~~~~~~~~~~~#
 16  #####,,,,,H,,,,,######
 17  #####,,,,,H,,,,,######
 18  #####,,,,,H,,,,,######
 19  #####,,,,,H,,,,,######
 20  ######################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '~' = soup/sea: falling in respawns you at the last safe spot - looks like: drawn as a prop
  'H' = solid (blocks movement), height 2.4 m - looks like: counter/block
  '.' = floor
  ',' = floor
  'f' = gap: ONLY Mini Cat can pass under it, height 2.4 m, crawl gap under it 0.3 m - looks like: low furniture with a crawl gap underneath
  'Q' = solid (blocks movement), height 1.1 m - looks like: counter/block
  'w' = shallow water (walkable, splashy, washes scent)

Start: (6.5,13.5) hidden inside box "home", camera facing north

Objects:
  - Cardboard box "home" at (6.5,13.5) - FINISH box (bring the can here) - safe hiding spot
  - Cat Seam stitch "W1a" at (10.4,9.5) pairs with "W1b"
  - Cat Seam stitch "W1b" at (3.4,9.5) pairs with "W1a"
  - Cat Seam stitch "W2a" at (19.5,10.5) pairs with "W2b" usable only when flag "bottle" (moves with push object "bottle")
  - Cat Seam stitch "W2b" at (15.5,6.5) pairs with "W2a"
  - Cat Seam stitch "W3a" at (9.4,5.5) pairs with "W3b"
  - Cat Seam stitch "W3b" at (8.5,12.5) pairs with "W3a"
  - Heavy push object "bottle" (bottle, height 1.3) moves between tiles (15,13) / (18,13) / (18,10) - Giant Cat only - at slot 2 sets flag "bottle"
  - Switch "dry" (lever) at (17.5,2.4), hold 1.5s sets flag "bridge"
  - Gate "sockbridge" (socks) on tiles (4,6) (5,6): closed until flag "bridge", closes when flag "stage2" (it is a bridge: when "closed" the tiles become soup/sea)
  - Gate "plank" (plank) on tiles (10,11): open, closes when flag "stage3" (it is a bridge: when "closed" the tiles become soup/sea)
  - Slide at (19.5,6.5) to (19.5,8.6)
  - MAIN CAN pedestal at (8.5,2.5), player stands at (8.5,2.5), hold 0.8s
  - Moving sock "sockboat" along (9.4,9.5) -> (4.6,9.5), speed 1.5, waits 2.4s at ends, radius 0.62 - the cat can stand on it
  - Moving lidboat "lidboat" along (7.5,7.5) -> (8.5,8.5) -> (9.4,8.5), speed 1.3, waits 2.2s at ends, radius 0.62 - the cat can stand on it only after flag "stage2"
  - Moving toast "plankboat" along (10.5,11.5) -> (8.5,11.5), speed 1.1, waits 2.6s at ends, radius 0.62 - the cat can stand on it only after flag "stage3"
  - Bubble gust from (13.5,9.5) to (18.5,8.6) (carries Mini Cat), blows 3s every 7s
  - Soap at (11.5,10.5) (chasing dogs slip into the basket at (11.5,9.2))
  - Kickable toy ball at (16.5,13.6) (makes a noise where it stops)
  - Fish Sticker at (2.5,6.5)
  - Dried Fish at (15.5,5.5)
  - small can (+50 Wonder) at (19.5,2.5)
  - empty bowl (hidden-ending clue) at (1.5,7.5)
  - hidden collectible at (1.5,11.5)
  - Dog entry door "d1" at (19.95,13.5)
  - Gate "pgate" (plank) on tiles (6,15): closed until flag "practice" (it is a bridge: when "closed" the tiles become soup/sea)
  - Liquid pipe "teapot" from (9.5,17.5) to (11.5,17.5)
  - Practice-area exit to next level at (14.5,17.5)

Dogs:
  - Officer Sniffs "nosey" starts at (18.5,9)
      patrol: (18.5,9)* -> (18.5,13.4) -> (15,12.6)* -> (18.5,13.4)
      patrol after theft/lockdown: (10.5,13) -> (10.5,9.5)* -> (7.5,13)* -> (15.5,13.4)
  - Captain Snooze "captain" starts at (2.5,10.5)
      patrol: (2.5,10.5)
  - Mop Dog "mop" starts at (19.4,13.5) (only appears on event "lockdown" through door "d1")
      patrol: (15.5,13.5) -> (8.5,13.5)* -> (10.5,9.5)*
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: reward="liquid"; trouble="scent"; coreR=3.4; cpTheft=[6.6,5.5]; ambient={"period":11,"on":6}

Rules:
- Washer noise: every 11 s, for 6 s, "Washer running: sounds are muffled" (noise radii x0.4 except burps and Meow Throw), with a warning chip 1.5 s before.
- Push the detergent bottle as Giant along its rail (3 slots). At slot 3 it sets "bottle", and the stitch on the bottle can now reach the stitch outside the control room. A checkpoint is set.
- The dryer switch (1.5 s hold) sets "bridge": the sock bridge appears and leads to the vault. Only Mini fits through the vault filter ('f').
- Bubble gust: every 7 s it blows for 3 s from (13.5,9.5) to (18.5,8.6) and carries Mini Cat across.
- Soap: chasing dogs slip into the basket (stunned 4.5 s); the cat slips on it too unless Liquid or Shadow.
- Captain Snooze sleeps at its post and wakes on noise.
- After the theft, every 30 s the spin cycle advances ("rumble…" 4 s before): stage 2 removes the sock bridge and starts the pot-lid boat; stage 3 removes the plank and starts the plank boat. The Mop Dog comes in at lockdown and wipes seams.
- Practice: "Become Liquid (4), flow into the teapot and out of the spout", then "Flow down the drain pipe" (the exit).
- Opening cards: "Miru opens the Molten Salmon Can.", "The paws stay put while the body slides into the bowl, tail hanging over the rim.", "Unlocked: Liquid Cat (4). Flows into marked pipes and narrow openings. Sponges soak it up."

Check: play to the results and through the practice exit.
````

---

<!--STEP 12-museum-->
## 12 — Level 3: The Museum Where Dreaming Is Forbidden

附圖：`scene-museum.png`

````
Add Level 3. Reuse all systems; don't change them.

Look (scene-museum.png): a dreamy night museum: deep teal walls, old wood floor, brass trims, amber display cases, purple dream sparkles, vines along the wall tops, "No Dreaming" signs.
Reward: Shadow Cat. Can trouble: Moonlight Can (while carried and not hidden, the cat is visible 1.35x farther).

LEVEL MAP CARD: museum  (22 x 21 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     0123456789012345678901
  0  ######################
  1  ########...P.......###
  2  ########...........###
  3  ########...........###
  4  ########.#########.###
  5  #...............L....#
  6  #...............L....#
  7  #...............L....#
  8  #....................#
  9  ########.#########.###
 10  #,,,,#,,,,##,,,,,,,,,#
 11  #,,,,#,,,,##,,,,,,,,,#
 12  #,,,,#,,,,##,,,,,,,,,#
 13  ##,#################,#
 14  #,,,,,,,,,,,,,,,,,,,,#
 15  #,,,,,,,,,,,,,,,,,,,,#
 16  #####,################
 17  #,,,,,,%,,,,,#########
 18  #,,,,,,%,,,,,#########
 19  #,,,,,,%,,,,,#########
 20  ######################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '.' = floor
  'P' = solid (blocks movement), height 0.8 m - looks like: counter/block
  'L' = solid (blocks movement), height 0.55 m - looks like: counter/block
  ',' = floor
  '%' = light fence: only Shadow Cat passes, height 1.2 m, does NOT block sight - looks like: light fence
Shadow areas (Shadow Cat can move here): x 4-11 y 17-20 (plus every light-fence tile)

Start: (2.5,11.5) hidden inside box "home", camera facing east

Objects:
  - Cardboard box "home" at (2.5,11.5) - FINISH box (bring the can here) - safe hiding spot
  - Cat Seam stitch "M1a" at (4.4,10.5) pairs with "M1b"
  - Cat Seam stitch "M1b" at (6.6,10.5) pairs with "M1a"
  - Cat Seam stitch "M2a" at (6.5,5.5) pairs with "M2b"
  - Cat Seam stitch "M2b" at (13.4,5.5) pairs with "M2a"
  - Cat Seam stitch "M3a" at (15.4,5.5) pairs with "M3b"
  - Cat Seam stitch "M3b" at (17.6,7.5) pairs with "M3a"
  - Liquid pipe "pipeA" from (4.5,11.5) to (6.5,11.5)
  - Liquid pipe "pipeC" from (13.5,8.5) to (13.5,10.5)
  - Switch "sponge" (lever) at (7.5,12.4), hold 1.2s sets flag "sponge"
  - Gate "gSponge" (sponge) on tiles (8,9): closed until flag "sponge", closes when flag "lockdown"
  - Gate "gW" (shutter) on tiles (8,4): closed until flag "theft"
  - Gate "gE" (shutter) on tiles (18,4): open, closes when flag "lockdown"
  - Gate "turn" (rail) on tiles (16,8): open, closes when flag "lockdown" (dogs can walk through)
  - Gate "pA" (panel) on tiles (14,5) (14,7): opens periodically (period 5s, open from 0 to 2.5s, only after flag "lockdown")
  - Gate "pB" (panel) on tiles (14,6): opens periodically (period 5s, open from 2.5 to 5s, only after flag "lockdown")
  - Gate "pC" (panel) on tiles (14,8): opens periodically (period 5s, open from 2.5 to 5s, only after flag "lockdown")
  - Shy Door trigger zone x 17-19.99, y 7-8.99: cat AND camera facing away for 2s opens door tiles (18,9) (flag "shy")
  - Gate "gShy" (shydoor) on tiles (18,9): closed until flag "shy"
  - Gate "gBack" (door) on tiles (2,13): closed until flag "backdoor"
  - Trigger zone "zBack" rect x 1-3.99, y 14-15.99 sets flag "backdoor" - shows a hint
  - Searchlight "spot1" mounted at (18.6,2.5), lit circle radius 1.25 sweeping (9.5,2.5) -> (17.3,2.5) every 8s off after flag "lockdown"
  - Searchlight "spot2" mounted at (10.3,5.2), lit circle radius 2 sweeping (10,7) -> (10.6,7) every 4s only after flag "lockdown"
  - Heavy push object "board" (board, height 1.9) moves between tiles (14,3) / (14,2) - any form except Mini/Liquid/Shadow
  - MAIN CAN pedestal at (11.5,1.5), player stands at (11.5,2.45), hold 0.8s
  - Moving bus "bus" along (3.5,7.5) -> (13.2,7.5), speed 1.7, waits 3s at ends, radius 0.75 - the cat can HIDE inside it only after flag "lockdown" (parked when inactive)
  - Walking potted plant (hiding spot) at (5.5,5.5)
  - Walking potted plant (hiding spot) at (10.5,8.5)
  - Walking potted plant (hiding spot) at (19.5,8.5)
  - Walking potted plant (hiding spot) at (15.5,8.5)
  - Furball Decoy at (3.5,5.5)
  - Fish Sticker at (12.5,11.5)
  - small can (+50 Wonder) at (17.5,1.5)
  - hidden collectible at (1.5,8.5)
  - empty bowl (hidden-ending clue) at (19.5,11.5)
  - Dog entry door "wdoor" at (1.05,6.5)
  - Gate "pgate" (door) on tiles (5,16): closed until flag "practice"
  - Practice-area exit to next level at (11.5,18.5)

Dogs:
  - Lamp Poodle "poodle" starts at (19,6.5)
      patrol: (19,6.5)* -> (17.5,8.5) -> (15,8.3) -> (9.5,6.5)* -> (4.5,6.5)* -> (9.5,6.5) -> (15,8.3) -> (17.5,8.5)
      patrol after theft/lockdown: (19,6)* -> (17.5,6.2) -> (19.5,7.6)*
  - Sentry Shiba "guard" starts at (1.5,6.5) (only appears on event "lockdown" through door "wdoor")
      patrol: (3.5,6.5)* -> (9,5.6) -> (12.5,8.3)* -> (7.5,5.5)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: reward="shadow"; trouble="glow"; coreR=99; cpTheft=[11.5,2.6]

Rules:
- Liquid flows through the maintenance pipe; the "sponge" switch turns off the sponge barrier.
- The Lamp Poodle's head lamp is a searchlight: lit cats are reported. Walking plants are hiding spots (moving inside one while watched gets you noticed).
- Searchlight "spot1" sweeps the exhibit hall; push the light-blocking board while the light is on the far side, then take the Midnight Squid Can in its shadow.
- On theft: "The dreams wake up! The west shutter opens. Ride the Dream Bus past the searchlights and slip through the exam-paper gates while they flip." The lockdown starts at once: the cycling panel gates alternate every 2.5 s, the Dream Bus drives back and forth (you can hide inside), and a guard Shiba comes in through the west door.
- Shy Door: stand in its zone with BOTH the cat and the camera facing away from the door (south) for 2 s → it opens for 8 s with "The Shy Door quietly opened while you weren't looking." If you look at it, it doesn't open ("The Shy Door won't open while you're watching. Turn your back (and the camera) to it.").
- Practice: "Stand in the shadows, become Shadow (5) and pass the light fence" to the exit vent.
- Opening cards: "Miru opens the Midnight Squid Can.", "Its shadow stretches and walks off on its own.", "Miru grabs it — and gets pulled into the floor.", "Unlocked: Shadow Cat (5). Moves only through connected shadows; bright light pushes it out; it can't touch switches."

Check: play to the results and through the practice exit.
````

---

<!--STEP 13-market-->
## 13 — Level 4: The Sky Market Where Rain Falls Upward

附圖：`scene-market.png`

````
Add Level 4. Reuse all systems; don't change them.

Look (scene-market.png): a fairytale market on clouds at sunset: peach sky, mint and cream stall awnings, bunting, paper lanterns, a clock tower, rain drops falling UPWARD, floating clouds, drifting petals.
Reward: Meow Throw (already built in Training; now it's unlocked for real). Can trouble: Sleepwalking Can (put down, it wanders up to 2.6 m from where it was placed).

LEVEL MAP CARD: market  (24 x 21 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     012345678901234567890123
  0  ########################
  1  ########...PP...########
  2  ########........########
  3  #,,,####........########
  4  #,,,####........########
  5  ##,#######c..###########
  6  #......###c..####...%..#
  7  #......#........#...%..#
  8  #...............#...%..#
  9  #...................%..#
 10  #......#............%..#
 11  #......#........#...%..#
 12  ########........#...%..#
 13  #......#.##..##.########
 14  #........#,,,,#........#
 15  #.cccc.###,,,,###......#
 16  #.c,,c.###,,,,###..,,,,#
 17  #.c,,c.,,#,,,,###..,,,,#
 18  #.cccc.##########..,,,,#
 19  #......#################
 20  ########################

Tile legend:
  '#' = solid (blocks movement), height 1.5 m - looks like: cloud wall
  '.' = floor
  'P' = solid (blocks movement), height 0.9 m - looks like: counter/block
  ',' = floor
  'c' = gap: ONLY Mini Cat can pass under it, height 0.9 m, crawl gap under it 0.32 m - looks like: low furniture with a crawl gap underneath
  '%' = light fence: only Shadow Cat passes, height 1.2 m, does NOT block sight - looks like: light fence
Shadow areas (Shadow Cat can move here): x 18-23 y 6-13 (plus every light-fence tile)

Start: (11.5,16.5) hidden inside box "home", camera facing north

Objects:
  - Cardboard box "home" at (11.5,16.5) - safe hiding spot
  - Cardboard box "ferry" at (21.5,17.5) - FINISH box (bring the can here) - safe hiding spot
  - Cat Seam stitch "S1a" at (5.5,14.5) pairs with "S1b"
  - Cat Seam stitch "S1b" at (8.5,9.5) pairs with "S1a"
  - Cat Seam stitch "S2a" at (5.5,6.5) pairs with "S2b" usable only when flag "scale"
  - Cat Seam stitch "S2b" at (8.5,3.5) pairs with "S2a"
  - Cat Seam stitch "S3a" at (21.5,11.5) pairs with "S3b"
  - Cat Seam stitch "S3b" at (18.5,15.5) pairs with "S3a"
  - Fishbone Ticket at (2.5,3.5)
  - Fishbone Ticket at (21.5,7.5)
  - Fishbone Ticket at (3.5,16.5)
  - Pressure plate "scale" at (4,9) radius 1 - pressed by giant form sets flag "scale"
  - Gate "gAlcove" (stall) on tiles (2,5): closed until flag "scale"
  - MAIN CAN pedestal at (12,1.5), player stands at (12,2.45), hold 1s - needs 3 tickets
  - Coin bell at (3.5,15.5) (rings unless tiptoeing)
  - Coin bell at (2.5,17.5) (rings unless tiptoeing)
  - Coin bell at (5.5,16.5) (rings unless tiptoeing)
  - Coin bell at (4.5,18.5) (rings unless tiptoeing)
  - Searchlight "lampA" mounted at (19.5,6.2), lit circle radius 1.9 at (19.4,7.6) - blinks 3s on / 3s off
  - Searchlight "lampB" mounted at (19.5,12.6), lit circle radius 1.9 at (19.4,10.6) - blinks 3s on / 3s off
  - Gate "st1" (stall) on tiles (9,8) (10,8): closed until flag "fold1"
  - Gate "st2" (stall) on tiles (13,8) (14,8): closed until flag "fold2"
  - Gate "st3" (stall) on tiles (9,11) (10,11): closed until flag "fold3"
  - Gate "st4" (stall) on tiles (13,11) (14,11): closed until flag "fold4"
  - Gate "barA" (tape) on tiles (8,10) (9,10) (10,10): opens periodically (period 15s, open from 0 to 5s, only after flag "lockdown")
  - Gate "barB" (tape) on tiles (11,10) (12,10): opens periodically (period 15s, open from 5 to 10s, only after flag "lockdown")
  - Gate "barC" (tape) on tiles (13,10) (14,10) (15,10): opens periodically (period 15s, open from 10 to 15s, only after flag "lockdown")
  - Gate "gDock" (rail) on tiles (16,14): closed until flag "theft"
  - Pressure plate "dogplate" at (1.5,19.4) radius 0.8 - pressed by a DOG walking on it sets flag "stash"
  - Gate "gStash" (stall) on tiles (7,17): closed until flag "stash"
  - hidden collectible at (8.5,17.5)
  - Furball Decoy at (8.5,7.5)
  - Fish Sticker at (1.5,10.5)
  - Dried Fish at (17.5,12.5)
  - small can (+50 Wonder) at (8.5,1.5)
  - hidden flavor can at (15.5,1.5)
  - empty bowl (hidden-ending clue) at (22.5,12.5)
  - Dog entry door "sdoor" at (8.02,11.5)
  - Practice-area exit to next level at (22.5,15.5) needs flag "teapot"

Dogs:
  - Alarm Corgi "corgi" starts at (9,9.3)
      patrol: (9,9.3)* -> (14.5,9.3)* -> (14.5,7.5) -> (9,7.5)
      patrol after theft/lockdown: (15.3,12.4)* -> (13,12.3)*
  - Armored Bulldog "bull" starts at (12,5.7) and stands guard facing 1.57 rad
      patrol: (12,5.7)
  - Lamp Poodle "poodle" starts at (18.5,7)
      patrol: (18.5,7)* -> (18.5,11.5)*
  - Sleepwalker "walker" starts at (1.5,13.6)
      patrol: (1.5,13.6) -> (6,13.6)
  - Sentry Shiba "sealer" starts at (8.5,11.5) (only appears on event "lockdown" through door "sdoor")
      patrol: (9,11.6)* -> (12,9) -> (14.5,11.6)* -> (12,7.5)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: reward="echo"; trouble="walk"; coreR=99; cpTheft=[12,3]; exitRoute=[[18.5,14.6,1],[17.6,17,1]]

Rules:
- You need 3 Fishbone Tickets to trade at the exchange (the pedestal needs tickets=3). The HUD shows "Tickets 1/3". The goal bar always points to the nearest missing ticket: Giant presses the scale (opens the alcove and enables stitch S2a); Shadow walks the Shadowfish Path past blinking lamps (3 s on / 3 s off); Mini crawls into the cash drawer, and tiptoeing avoids the coin bells (a bell rings a radius 6.5 noise). With 3 tickets: a checkpoint and "Three tickets! Trade them at the exchange to the north. The Armored Bulldog guards the main road."
- The Sleepwalker walks with its eyes closed and only changes course for sounds; if it steps on the plate in the corner, the secret compartment opens (a collectible).
- On theft: "Got the Echo Flying-Fish Can and a stamped pass! The pier only checks the pass." Lockdown: every 5 s one stall folds up (caption "A stall folded up") and the barrier tapes rise in turns (15 s cycle); the corgi guards the exit.
- Practice: "Hold Space, aim at the teapot on the pier and release" → "The teapot meowed for you. The gangplank lowered." → exit to the Canned Moon.
- Opening cards: "Miru opens the Echo Flying-Fish Can and opens its mouth — no sound.", "A distant teapot suddenly goes 'meow', startling its own lid.", "Unlocked: Meow Throw (hold Space to aim, release to throw; a tap is still a normal meow). Next to an open seam, the sound comes out of the far end first."

Check: play to the results and through the practice exit.
````

---

<!--STEP 10b-mvp-shortcut-->
## 10b — 比賽版捷徑 1/2：第一關直接接月球關（第 10 步做完才送）

不用附圖。這則讓遊戲先跳過第 2～4 關。以後有時間補第 2～4 關時，要先請它拿掉這個捷徑。

````
Temporary shortcut so the whole game is playable before the contest deadline. Levels 2–4 come later. Don't change gameplay already accepted.

- Level order for now: Training, Prologue, Level 1 The Sneezing Kitchen, then Final: The Canned Moon. Level 1's practice exit and its results screen lead to the Canned Moon, and clearing Level 1 unlocks it in Level Select.
- Levels 2–4 stay in the Level Select list, greyed out with the label "Coming soon", and can't be opened.
- The first time the Canned Moon starts, permanently unlock Mini, Giant, Liquid and Shadow Cat and the Meow Throw, and show the card "The moonlight lends you every power!".
- The Level Select footer counts and the hidden-ending bowl check only count levels that can be played right now.
- Keep all of this shortcut in one place in the code, marked "MVP shortcut", so it can be removed later.

Check: from a fresh save (no ?cheat), clear Training, the Prologue and Level 1; the Final opens, the card appears once, and all five forms work there.
````

---

<!--STEP 14-moon-->
## 14 — The Canned Moon (outer area)

附圖：`scene-moon.png`

````
Add the final level's outer area. The boss comes in the next steps. Reuse all systems.

Look (scene-moon.png): a giant tin can on the moon at night: matte silver-lilac tin walls, cream flagstone floor, butter-yellow trims, an indigo starry sky with a big blue planet, stardust, a central round arena behind a rim wall. Keep the arena center free of light shafts so boss telegraphs stay readable.

LEVEL MAP CARD: moon  (31 x 27 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     0123456789012345678901234567890
  0  ###############################
  1  #HHHHHH......HHHHHH......HHHHH#
  2  #H....H......HHHHHH......H...H#
  3  #H....H......MMMMM.......H...H#
  4  #H....H....MMJJP,,MM.....H...H#
  5  #H....H..MM,%,J,,,,,MM...H...H#
  6  #HHcHHH.MM,,,%,,,,,,,MM..HHHHH#
  7  #.......M,,,,,,,,,,,,,M.......#
  8  #......M,,,,,,,,,,,,,,,M......#
  9  #......M,,,LL,,,,,,LL,,M......#
 10  #.....M,,,,,,,,,,,,,,,,,M.....#
 11  #.....M,,,,,,,,,,,,,,JJJM.....#
 12  #.....M,,,,,,,,o,,,,,J,JM.....#
 13  #.....M,,,,,,,,,,,,,,JJJM.....#
 14  #.....M,,,,,,,,,,,,,,,,,M.....#
 15  #CC.CcCM,,,,,,,,,,,,,,,M%%%%%c#
 16  #......M,,,LL,,,,,,cc,,M......#
 17  #.......M,,,,,,,,,,,,,M.......#
 18  #.......MM,,,,,,,,,,,MM.......#
 19  #........MM,,,,,,,,,MM........#
 20  #..........MM,,,,,MM..........#
 21  #............MM..M............#
 22  #.............................#
 23  #.............................#
 24  #.............................#
 25  #.............................#
 26  ###############################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  'H' = solid (blocks movement), height 2.4 m - looks like: counter/block
  '.' = floor
  'M' = solid (blocks movement), height 2.6 m - looks like: moon rim wall
  'J' = solid (blocks movement), height 1.3 m - looks like: counter/block
  'P' = solid (blocks movement), height 0.9 m - looks like: counter/block
  ',' = floor
  '%' = light fence: only Shadow Cat passes, height 1.2 m, does NOT block sight - looks like: light fence
  'c' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.34 m - looks like: low furniture with a crawl gap underneath
  'L' = solid (blocks movement), height 0.55 m - looks like: counter/block
  'o' = solid (blocks movement), height 3 m - looks like: pillar
  'C' = solid (blocks movement), height 1 m - looks like: counter/block
Shadow areas (Shadow Cat can move here): x 10-14 y 5-9; x 24-30 y 13-18 (plus every light-fence tile)

Start: (11.5,24.5) hidden inside box "home", camera facing north

Objects:
  - Cardboard box "home" at (11.5,24.5) - safe hiding spot
  - Cat Seam stitch "L1a" at (7.5,19.5) pairs with "L1b" disabled when flag "bossOn"
  - Cat Seam stitch "L1b" at (4.5,14.3) pairs with "L1a" disabled when flag "bossOn"
  - Cat Seam stitch "L2a" at (12.4,1.5) pairs with "L2b" disabled when flag "bossOn"
  - Cat Seam stitch "L2b" at (19.6,1.5) pairs with "L2a" disabled when flag "bossOn"
  - Cat Seam stitch "L3a" at (23.5,22.5) pairs with "L3b" disabled when flag "bossOn"
  - Cat Seam stitch "L3b" at (17.6,22.6) pairs with "L3a" disabled when flag "bossOn"
  - Cat Seam stitch "BA" at (9.5,16.5) pairs with "BB" usable only when flag "bossOn" (already discovered)
  - Cat Seam stitch "BB" at (9.5,8.5) pairs with "BA" usable only when flag "bossOn" (already discovered)
  - Cat Seam stitch "BC" at (21.5,16.5) pairs with "BD" usable only when flag "bossOn" (already discovered)
  - Cat Seam stitch "BD" at (21.5,8.5) pairs with "BC" usable only when flag "bossOn" (already discovered)
  - Heavy push object "label" (label, height 1.6) moves between tiles (3,15) / (3,13) - Giant Cat only
  - Switch "gear" (gear) at (3.5,3.5), hold 1.5s sets flag "gear" - needs mini form
  - Liquid pipe "cpipe" from (25.5,7.5) to (26.5,4.5)
  - Switch "cool" (valve) at (27.5,3.5), hold 1.2s sets flag "cool" - Liquid can use it
  - Pressure plate "press" at (25.5,21.5) radius 1 - pressed by giant form sets flag "press"
  - Gate "agate" (gate) on tiles (15,21) (16,21): closed until flag "devices", closes when flag "bossOn"
  - Searchlight "elamp" mounted at (27,12.4), lit circle radius 1.7 sweeping (26.5,13.9) -> (26.5,16.4) every 7s off after flag "bossOn"
  - Trigger zone "zBoss" rect x 13-18, y 18.6-20.9 - triggers rule "startBoss" needs flag "devices" not when flag "bossOn"
  - MAIN CAN pedestal at (15.5,4.5), player stands at (15.5,5.5), hold 1s needs flag "locks3"
  - Switch "lever1" (lever) at (11.5,6.6), hold 0.8s sets flag "lock1" needs flag "lever1ready" only visible when flag "p1"
  - Switch "proj" (proj) at (13.5,5.5), hold 1s only visible when flag "p2" - reusable - triggers rule "bossProj"
  - Switch "pathsw" (button) at (11.5,18.5), hold 0.6s needs flag "fish" only visible when flag "p2" - reusable - triggers rule "bossPath"
  - Switch "lever2" (lever) at (19.5,6.6), hold 0.8s sets flag "lock2" needs flag "lever2ready" only visible when flag "p2"
  - Switch "p3door" (button) at (20,16.5), hold 0.8s sets flag "p3door" only visible when flag "p3" - needs mini form
  - Liquid pipe "p3pipe" from (20.5,14.5) to (22.5,12.5) only visible when flag "p3" blocked until flag "p3door"
  - Switch "pump" (valve) at (22.5,12.5), hold 0.8s only visible when flag "p3" - Liquid can use it - reusable - triggers rule "bossPump"
  - Pressure plate "p3press" at (18,18) radius 1 - pressed by giant form sets flag "p3press" active only after flag "p3"
  - Switch "lever3" (lever) at (15.5,19.6), hold 0.8s sets flag "lock3" needs flag "lever3ready" only visible when flag "p3press"
  - small can (+50 Wonder) at (27.5,24.5)
  - small can (+50 Wonder) at (1.5,8.5)
  - empty bowl (hidden-ending clue) at (1.5,24.5)
  - hidden flavor can at (28.5,8.5)
  - Furball Decoy at (9.5,24.5)
  - Fish Sticker at (20.5,24.5)

Dogs:
  - Armored Bulldog "gatedog" starts at (15.5,23.1) and stands guard facing 1.57 rad
      patrol: (15.5,23.1)
  - Sentry Shiba "shiba" starts at (3.5,17.5)
      patrol: (3.5,17.5)* -> (3.5,22.5) -> (8.5,23.5)* -> (3.5,22.5)
  - Officer Big-Ears "bigear" starts at (3,9)
      patrol: (3,9)* -> (3,13) -> (8.5,4.5)* -> (10.5,1.6)* -> (8.5,4.5)
  - Lamp Poodle "poodle" starts at (26.5,8.5)
      patrol: (26.5,8.5)* -> (26.5,13.2)*
  - Sentry Shiba "minion" starts at (15.5,8.5) (only appears on event "p3")
      patrol: (11.5,11.5)* -> (13.5,8)* -> (18,8)*
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Boss arena: center (15.5,12.5), radius 8.3, reflector (8.6,12.5), projector (13.5,5.5), central latch (15.5,12.5), cold zone (19.5,12.5) r 2.1, ring path radius 5, energy nook (10,14) r 1.1, boss start (15.5,9.5), safe respawn (14.5,19.2), outer seam stitches BA, BB, BC, BD

Level settings: maxAlert=0

Rules:
- Power three outer devices: the Gear Room (Mini fits through the 'c' seams and pushes the stuck gear: 1.5 s hold, flag "gear"), the Coolant Pipe Room (Liquid flows through the pipe, then turns the valve, flag "cool"), and the Can-Opener Press (Giant presses the plate, flag "press"; reaching it from the east needs Shadow through the light fence, or a Giant push of the label curtain). Each shows a hint. When all three are done: "All three devices are running! The south gate of the boss plaza is open. Lure the gate Bulldog away with a sound.", flag "devices", a checkpoint.
- The goal bar lists "Outer devices 1/3" and points to the nearest unfinished one.
- Entering the plaza zone with "devices" set starts the boss (next step). For now, show a placeholder hint "The Moon Governor awaits…".

Check: power all three devices, open the south gate and enter the plaza.
````

---

<!--STEP 15-boss1-->
## 15 — Boss: rules and phase 1

附圖：`model-boss.png`

````
Add the boss, the Moon Governor Wondel, and its phase 1. Use the boss arena values in the Canned Moon map card. Don't change other systems.

Look: use createGovernor(THREE) from src/game/models/dogs.js and call update({ mode, move, fishOnTail, frosted, sweeping, taping }, time, dt) every frame, where mode is the boss state. It cannot be hurt.

Start: when Miru enters the plaza, a "no-can dome" drops, the outer dogs stay outside, the outer stitches turn off and the inner stitches BA–BD turn on (already discovered). Music: the boss track. Hint: "The Moon Governor Wondel lowers the No-Can Dome! It can't be hurt — trick it into opening its three Moon Lid Locks." The HUD shows "Moon Lid Locks ●●● · Faults 0/3".

General rules:
- Every attack has a clear ground telegraph and a recovery window.
- Faults: being caught counts as a fault: a red flash, "Hit by the moon pounce! (Fault 1/3) Sent back to a safe spot.", Miru returns to Normal at the safe respawn spot with 2.8 s of protection. 3 faults: a "Three faults!" card, then restart the current phase (opened locks stay open).
- Standing within 1.75 m of the Governor for 0.85 s gets you pinned (a fault), with a growing red disc as the warning.
- Energy Nook (r 1.1): Wonder regenerates 3x inside; after 6 s the Governor stomps it (a red disc warning for 1.5 s) and knocks you out.
- Tape gun (from phase 1): every 20 s it may tape a used or discovered stitch shut for 14 s (1.5 s warning: the stitch flashes yellow; never two pairs at once).
- The "Longer boss telegraphs" option multiplies telegraphs and windows by 1.5.

Phase 1:
- Behavior: the Governor walks to keep about 5.5 m from where it last saw or heard Miru. Every 4–6 s it picks a move. If it saw the cat within the last 1.6 s it can POUNCE: it crouches for 1.35 s while a red arrow on the floor shows the exact dash line (it locks the target 0.35 s before launching), then dashes along that line at 13 m/s for the distance + 2.5 m. Hitting walls stuns it for 1.7 s.
- Solution: stand on the glowing lure line in front of the west reflector panel so it sees you, and dodge at the last moment (or slip through a seam). If its dash passes within 1.55 m of the reflector, it slams into it: stunned 5.5 s, the reflector turns, the hint "It hit the reflector! Moonlight broke the seal — pull the northwest Fishbone Lever while it's stunned!", flag "lever1ready". Pulling the lever (0.8 s hold) opens lock 1. If the stun ends first: "The seal closed again. Lure it into the reflector again — it costs nothing."
- After lock 1: "Lock 1 is open!" and phase 2 starts (a roar; remove the phase-1 lever and lure line).

Check:
1. The telegraph is always visible before a dash.
2. Luring it into the reflector works within a minute.
3. 3 faults restart the phase.
4. The pin and nook warnings are visible.
````

---

<!--STEP 16-boss2-->
## 16 — Boss phase 2

````
Add boss phase 2. Don't change phase 1 or other systems.

New moves (picked when they make sense):
- Searchlight Sweep: the arena is split into 4 quarters. 1.3 s telegraph (all quarters faintly lit), then the quarters light up one after another for 1.5 s each. A lit cat (not hidden by a wall) is revealed ("Caught in the searchlight — your position is exposed!"), and Shadow can't exist in a lit quarter.
- Tail Swipe (when the cat is within 5.6 m and seen): 1.25 s telegraph of a red arc (radius 5.4 m, ±1.2 rad toward the cat), then a swipe: in the arc and in line of sight = a fault. Step out of the arc or hide behind low cover.

Solution:
1. The fish-shadow projector is behind the Governor's start, reachable only by Shadow along the shadow band (west-northwest).
2. Use Meow Throw near the projector so the Governor turns its head toward it (it must be within 9 m of the projector and facing within 1.35 rad of it).
3. Then use the projector (1 s hold): "A fish shadow is on its tail! It's chasing its own tail. Leave the projector and press the ring-path switch in the southwest." It spins for 13 s.
4. While it spins, press the ring-path switch (0.6 s hold): it runs one fixed lap of the ring path (radius 5 m around the center) at 5.6 m/s, lighting three pedals in order (each lights up and plays a note). Standing on the ring when it passes = a fault.
5. After the lap it's dizzy for 7.5 s: "All three pedals are full of moonlight! It's dizzy — pull the northeast lever." The lever opens lock 2.
6. If the time runs out, the projector recharges in 5–6 s and you can retry.

After lock 2, phase 3 starts: remove the phase-2 projector, path switch and lever. They must NOT be usable in phase 3.

Check: the full phase-2 solution works, and none of the phase-2 devices remain in phase 3.
````

---

<!--STEP 17-boss3-->
## 17 — Boss phase 3 (must not soft-lock)

````
Add boss phase 3. Don't change phases 1–2.

On start: the Governor's shield lights up and a minion Sentry Shiba patrols inside the arena.

New moves:
- Sniff Search (when it hasn't seen the cat): 1.2 s telegraph of a pink mark, then it walks to an OLD position (the last noise within 8 s, or where the cat was 2.5 s ago).
- Order Shockwave (every third move): the arena is split into 6 sectors. Red sectors (0, 2, 4, then 1, 3, 5) hit in sequence after a 1.7 s / 1.9 s telegraph; standing in a red sector = a fault. Green sectors are safe.

Solution (the goal bar walks the player through it):
1. Mini Cat: crawl through the southeast side passage and press the cooling-room door button ("p3door").
2. Liquid Cat: flow through the pipe into the pump room and turn on the coolant pump (repeatable). "Coolant pump on! A cold zone (blue circle) appears on the east side. Meow next to it, or throw a meow into it — the Governor will walk straight in." The cold zone lasts 20 s, then the pump needs 5 s to recharge.
3. IMPORTANT: while the cold zone is active and a sound happens within (cold radius + 3.2 m) of its center, the Governor walks DIRECTLY to the sound (no 5.5 m stand-off, speed 2.4) so it really enters the zone.
4. Inside the zone: its helmet frosts over and it's blind for 7.5 s ("The Governor's helmet is frosted — it can't see! Stand on the far side of the central latch and meow."). It ignores sight and only reacts to non-footstep sounds.
5. Meow from the far side of the central latch: it blind-pounces at the sound after a 1.0 s telegraph. Auto-aim: if the sound is within 0.8 rad of the direction to the latch and not closer than the latch, aim the pounce at the latch center. If the dash passes within 1.65 m of the latch, it hits it: stunned 6.5 s, and the lock shell breaks.
6. Giant presses the south Can-Opener Press. With both the shell broken and the press done, the last lever rises; pulling it opens lock 3.

NO SOFT-LOCK RULES (the previous build got stuck here):
- If the blind pounce misses the latch (ends its dash or hits a wall) while frost time remains, go back to the frozen state ("Missed! It's still frosted — stand on the far side of the latch and meow again."). It needs a new sound after the miss.
- Frost time counts down in EVERY state, not just while frozen. When it reaches 0 the Governor can see again ("The frost melted. Turn the coolant pump on again.").
- Restarting the phase after 3 faults resets the cold zone, the frost and the minion.

After all 3 locks: "All three Moon Lid Locks are open! Pick up The First Can of the Universe from the north altar." The Governor sits down. Taking the can → story cards: "All three locks are open. Miru hugs The First Can of the Universe.", "The Moon Governor takes off its helmet and says quietly: '…Actually, I'm hungry too.'", "WHOOSH — the Canned Moon starts to deflate!", "The Governor props up the collapsing lid with its back: 'Run! Your box is that way!'" → the Escape.

Check:
1. Simulate it: pump on → meow by the zone → it freezes; meow off-axis → it misses → it's still frozen; meow behind the latch → it hits.
2. After the frost melts it can see again.
3. No state where it stays blind forever.
````

---

<!--STEP 18-escape-endings-->
## 18 — Escape and endings

````
Add the Moon Deflation Escape, the endings and the extras. Don't change other levels.

LEVEL MAP CARD: escape  (44 x 9 tiles, 1 tile = 1 m. x = column (east), y = row (south). Tile (c,r) covers x c..c+1, y r..r+1. Positions below are in meters, so (2.5,5.5) is the center of tile column 2, row 5.)

     01234567890123456789012345678901234567890123
  0  ############################################
  1  ############################################
  2  #...~~~~~~~...~~~~~~~~...,,,,,,,,,,,,,c,,,,#
  3  #...~~~.~~~...~~~~~~~~...,,,L,,,,,,,,,H,,,,#
  4  #...~~~.~~~...~~~~~~~~...,,,L,,L,,,,,,H,,,,#
  5  #...~~~.~~~...~~~~~~~~...,,,,,,L,,,,,,H,,,,#
  6  #...~~~~~~~...~~~~~~~~...,,,,,,,,,,,,,H,,,,#
  7  ############################################
  8  ############################################

Tile legend:
  '#' = solid (blocks movement), height 3.2 m - looks like: wall
  '.' = floor
  '~' = soup/sea: falling in respawns you at the last safe spot - looks like: drawn as a prop
  ',' = floor
  'c' = gap: ONLY Mini Cat can pass under it, height 1 m, crawl gap under it 0.34 m - looks like: low furniture with a crawl gap underneath
  'L' = solid (blocks movement), height 0.55 m - looks like: counter/block
  'H' = solid (blocks movement), height 2.2 m - looks like: counter/block

Start: (2.5,4.5), camera facing east

Objects:
  - Moving toast "toast1" along (4.6,4.5) -> (6.4,4.5), speed 1.3, waits 1.6s at ends, radius 0.62 - the cat can stand on it
  - Moving plate "toast2" along (8.6,4.5) -> (10.4,4.5), speed 1.3, waits 1.6s at ends, radius 0.62 - the cat can stand on it
  - Moving sock "sockboat" along (14.6,4.5) -> (21.4,4.5), speed 2.3, waits 1.8s at ends, radius 0.7 - the cat can stand on it
  - Moving bus "bus" along (25.8,5.6) -> (33.6,5.6), speed 1.9, waits 2.2s at ends, radius 0.75 - the cat can HIDE inside it (parked when inactive)
  - Cat Seam stitch "E1a" at (36.5,4.5) pairs with "E1b"
  - Cat Seam stitch "E1b" at (40.4,4.5) pairs with "E1a"
  - Cardboard box "final" at (41.5,4.5) - FINISH box (bring the can here) - safe hiding spot
  - Trigger zone "z2" rect x 11-13.99, y 2-6.99 - checkpoint "seg2" at (12,4.5) - shows a hint
  - Trigger zone "z3" rect x 22-24.99, y 2-6.99 - checkpoint "seg3" at (23,4.5) - shows a hint
  - Trigger zone "z4" rect x 35-37.99, y 2-6.99 - checkpoint "seg4" at (36,4.5) - shows a hint
  - small can (+50 Wonder) at (23.5,2.6)

Dogs:
  - Sentry Shiba "last" starts at (33,2.6)
      patrol: (33,2.6)* -> (27,2.6)* -> (27,4.6) -> (33,4.4)
  (* = stop at that point and look around for a moment; after the last point the dog walks to the first point again (closed loop))

Level settings: maxAlert=0; startCan=true; final=true

Escape rules:
- Miru starts carrying The First Can of the Universe. A collapsing tin lid wall (with the Governor holding it up behind) starts 7 m west and advances 0.42 m/s. If it reaches 0.2 m from the cat, Miru is caught ("The lid's shadow closed in. The Governor shouts: 'I can't hold it much longer!'") and restarts from the latest segment checkpoint; the wall restarts 8 m behind that checkpoint.
- Segments with hints: 1 toast platforms over the soup; 2 "Segment 2: the sock boat. Wait for it to dock, then step on."; 3 "Segment 3: the last patrol dog. Hide in the Dream Bus or pass while it turns."; 4 "Last segment: draw a Cat Seam through the lid back to your original box!". Reaching the final box with the can starts the ending.

Endings (text cards; the "Continue" button advances):
- "Back in the original box: Miru pries open The First Can of the Universe." / "It isn't fish. It's a patch of sunlight, a warm blanket and a note: 'You can sleep safely here.'"
- If all 5 empty bowls were collected: "The Governor stands outside the box. All those empty bowls were the Bureau's. The Governor's stomach growls." with the buttons "Share a bite" → "You nudge the can a little closer." / "'Does this mean… I don't have to catch you?'" / "That night, cats and dogs shared a midnight snack on the moon." → Hidden ending title "Hidden Ending: Tonight, No Cats or Dogs", text "The next day the Bureau of Woof Order changed its sign: Bureau of Midnight Snacks."; or "Eat it yourself" → normal.
- Normal: "Miru kneads twice and falls asleep on the warm blanket." / "The camera pulls back: a stray cat dreaming in a cardboard box." / "A pair of human hands gently sets a real can beside the box." → "Normal Ending: The Best Can in the Universe" with "Some universes begin with a single can." and the collection counts, and a hint about the bowls if fewer than 5.
- Easter egg: after any ending, the title shows an "Empty can" button; poke it 9 times → "(can's view) 'Congratulations, you hired a cat to deliver yourself somewhere safe.' The empty can grows legs and runs away."
- Collectibles: each level's collectible, bowl and flavor are saved once and stay collected on replays; rewards are never given twice.

Check: finish the escape and see both endings (use ?cheat to give 5 bowls).
````

---

<!--STEP 18b-mvp-shortcut-->
## 18b — 比賽版捷徑 2/2：BOSS 打完第一階段就結束（第 18 步做完才送）

不用附圖。以後有時間補 BOSS 第二、三階段（第 16、17 步）時，要先請它拿掉這個捷徑。

````
Temporary shortcut: for now the boss has only phase 1 (phases 2 and 3 come later). Don't change gameplay already accepted.

- When lock 1 opens, don't start phase 2. Instead open all three Moon Lid Locks at once (set flags lock1, lock2, lock3 and "locks3"), show the hint "All three Moon Lid Locks are open! Pick up The First Can of the Universe from the north altar.", and the Governor sits down and stops attacking.
- The main can pedestal at (15.5,4.5) now works. Taking the can shows these story cards: "All three locks are open. Miru hugs The First Can of the Universe.", "The Moon Governor takes off its helmet and says quietly: '…Actually, I'm hungry too.'", "WHOOSH — the Canned Moon starts to deflate!", "The Governor props up the collapsing lid with its back: 'Run! Your box is that way!'". Then the Escape starts.
- Keep all of this shortcut in one place in the code, marked "MVP shortcut", so it can be removed later.

Check: from the Canned Moon, beat phase 1, take the can, finish the Escape and reach an ending. Then play the whole game once from a fresh save without ?cheat: Training → Prologue → Level 1 → Canned Moon → boss → Escape → ending, and list anything that blocked you.
````

---

<!--STEP 19-mobile-polish-->
## 19 — Mobile, accessibility, polish

````
Polish without changing gameplay rules.

- Mobile (touch): pressing anywhere on the left 42% of the screen creates a floating joystick there (150 px; it maps to the same mx/my as WASD). Dragging on the right side turns the camera; a quick tap (<260 ms, <12 px) is Interact. Bottom-right buttons: a big round Interact (76 px, yolk), Meow (hold to aim Meow Throw), Tiptoe (toggle), Item (only when holding one), plus the form buttons. In landscape on phones, shrink the HUD. In portrait on phones, show "Turn your phone sideways" with a "Play in portrait anyway" button. On first run on a phone, default to Reduced effects.
- Doorway assist: when walking almost straight into a wall corner with an opening within 0.45 m to the side, nudge the cat into the opening.
- Tiptoe auto-peek: while tiptoeing and standing still facing a wall with exactly one open side, lean out to that side.
- Accessibility: dog states use shape + color; reduce flashes; reduce shake (shake x0.12); respect prefers-reduced-motion; the option "Show dog vision cones" draws each dog's cone on the floor (stopped by walls); "Goal hints" toggles the arrow and the hints.
- Performance: at most 6 point lights per level; Bloom only on emissive items (threshold 0.96, strength 0.28); if the average frame time stays above 40 ms for 4 s, switch on Reduced effects (no shadows, no bloom, a third of the particles) and save it.
- Practice areas: after each level's results, "Try your new power" opens the practice area with no dogs.

Check: play the Prologue on a phone-sized preview with touch only.
````

---

<!--STEP 99-fix-template-->
## 99 — 修 bug 範本（照這個格式寫，最有效）

````
Bug: [what happens], when [exact steps], in [level / place].
Expected: [what should happen].
Find out why and fix it, then tell me what was wrong. Only change [the system involved]. Don't change controls, camera, art style or any other level. Test it in the preview and report PASS/FAIL.
````

範例：
````
Bug: holding D moves Miru toward the left of the screen, in every level, right after leaving the start box.
Expected: D moves Miru to the right side of the screen and A to the left; W moves away from the camera.
Find out why and fix it, then tell me what was wrong. Only change the movement input code. Don't change the camera, art style or levels. Test it in the preview and report PASS/FAIL.
````

## 改外觀範本

````
Keep the layout and gameplay exactly as they are and only change the styling of [the thing]: [exact change, for example "Miru's eyes should be about 35% of the face height with a big white highlight, like the attached miru-front.png"].
````
