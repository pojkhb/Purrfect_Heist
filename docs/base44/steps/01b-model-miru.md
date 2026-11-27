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
