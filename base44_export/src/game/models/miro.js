/* Purrfect Heist: Midnight Bites of Taiwan — models part 2/4: miro.js — Miro the cat (original design).
   createMiro(THREE, { canLabel }) -> { root, parts, update(state, time, dt) }
   Faces +Z, paws on y = 0. Normal height about 0.50 m, length about 0.70 m without the tail.
   state: { form: 'normal'|'tiny'|'giant'|'liquid'|'shadow', moving, run, sneak, carrying, lean (-1..1),
            expression: 'neutral'|'happy'|'alert'|'scared'|'suspicious'|'sleepy', mouthOpen, cheekPuff,
            morph (seconds left of the 0.35 s transform pop), seam (0..1 while entering a seam), hidden }
   Look: cream body #F1DFC0, soft orange cap and back #D99556, comma-shaped cream patch on the right shoulder,
   amber eyes, rounded ears (cream patch inside the left ear), asymmetric cheek tufts, deep-teal kerchief with a fishbone stitch,
   tail with three orange bands, a cream tip and a little hook. Matte painterly fur, no fur shader.
*/
import { kit, sstep, createCan, createFishbone } from './kit.js';

const C = { CR: '#F1DFC0', OR: '#D99556', PK: '#E7A39C', NOSE: '#B97D6E', IRIS: '#C07A22', TEAL: '#1F6B66' };
const BASE = 1.05, FORM_SCALE = { normal: 1, tiny: 0.3, giant: 2.8, liquid: 1, shadow: 1 };
// chibi proportions: a bigger head, shorter legs (the body drops so the paws stay on the floor), a shorter torso
const HEAD = 1.2, LEG = 0.86, DROP = -0.19 * (1 - LEG), TORSO = 0.92;
const GEO = new WeakMap();

function miroGeo(THREE) {
  if (GEO.has(THREE)) return GEO.get(THREE);
  const K = kit(THREE), CR = new THREE.Color(C.CR), OR = new THREE.Color(C.OR);
  // pear-shaped torso along +X (rump at -x, chest at +x), bent up into the neck
  const body = K.lathe([[.001, -.26], [.06, -.255], [.1, -.235], [.122, -.2], [.13, -.15], [.128, -.095], [.117, -.04], [.108, .02], [.108, .07], [.103, .11], [.088, .15], [.06, .175], [.03, .188], [.001, .19]]);
  body.rotateZ(-Math.PI / 2); body.scale(1, 0.9, 0.9);
  const bp = body.attributes.position, pre = new Float32Array(bp.count);
  for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), y = bp.getY(i); pre[i] = y; bp.setY(i, y + Math.max(0, x - 0.05) ** 2 * 2.0); }
  body.computeVertexNormals();
  let vi = 0;
  K.paint(body, (x, y, z, c) => {
    const yy = pre[vi++]; c.copy(CR);
    const edge = 0.03 - 0.07 * sstep(-0.08, -0.23, x);                         // saddle reaches lower over the hips
    c.lerp(OR, sstep(edge - 0.015, edge + 0.02, yy) * (1 - sstep(0.12, 0.17, x)));
    const d1 = Math.hypot(x - 0.09, yy - 0.07, z - 0.085), d2 = Math.hypot(x - 0.045, yy - 0.055, z - 0.1), d3 = Math.hypot(x - 0.015, yy - 0.04, z - 0.106);
    c.lerp(CR, Math.max(1 - sstep(0.03, 0.042, d1), 1 - sstep(0.016, 0.026, d2), 1 - sstep(0.008, 0.016, d3)));   // comma patch, right shoulder (+z)
    c.offsetHSL(0, 0, K.drift(x, yy, z) * 0.018);
  });
  // head: soft inverted pear (round cranium, narrower chin), face slightly flattened
  const head = new THREE.SphereGeometry(1, 48, 36); head.scale(0.125, 0.118, 0.14);
  const hp = head.attributes.position;
  for (let i = 0; i < hp.count; i++) { let x = hp.getX(i); const y = hp.getY(i); if (x > 0.05) x = 0.05 + (x - 0.05) * 0.85; const k = y < 0 ? 1 - 0.16 * (-y / 0.118) : 1; hp.setXYZ(i, x * (y < 0 ? 1 - 0.06 * (-y / 0.118) : 1), y, hp.getZ(i) * k); }
  head.computeVertexNormals();
  K.paint(head, (x, y, z, c) => {
    c.copy(CR); const line = 0.035 + 0.02 * sstep(0.05, 0.11, x) - 0.08 * sstep(-0.03, -0.11, x);   // orange cap over the forehead and the back of the head
    c.lerp(OR, sstep(line - 0.012, line + 0.012, y)); c.offsetHSL(0, 0, K.drift(x, y, z) * 0.015);
  });
  const leg = K.lathe([[.001, -.19], [.036, -.188], [.047, -.177], [.049, -.163], [.042, -.143], [.033, -.105], [.031, -.045], [.034, .01], [.03, .035], [.001, .045]], 20);
  K.paint(leg, (x, y, z, c) => { c.copy(CR); c.offsetHSL(0, 0, -0.02 * sstep(-0.02, 0.04, y)); });
  const earP = [[.056, 0], [.055, .03], [.049, .06], [.039, .085], [.025, .104], [.011, .116], [.001, .12]];
  const ear = K.lathe(earP, 24); ear.scale(0.32, 1, 1);
  const earIn = K.lathe(earP, 20); earIn.scale(0.16, 0.78, 0.68); earIn.translate(0.009, 0.012, 0);
  const G = { body, head, leg, ear, earIn }; GEO.set(THREE, G); return G;
}
// tail tube recomputed every frame
function tubeGeo(THREE, S, R) {
  const n = (S + 1) * (R + 1), g = new THREE.BufferGeometry(), idx = [], col = new Float32Array(n * 3), CR = new THREE.Color(C.CR), OR = new THREE.Color(C.OR), c = new THREE.Color();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  for (let i = 0; i < S; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  g.setIndex(idx);
  for (let i = 0; i <= S; i++) {
    const k = i / S, band = (a, b) => sstep(a - 0.02, a + 0.02, k) * (1 - sstep(b - 0.02, b + 0.02, k));
    c.copy(CR).lerp(OR, Math.max(1 - sstep(0.08, 0.16, k), band(0.3, 0.39), band(0.5, 0.59), band(0.69, 0.77)));   // root, three bands, cream tip
    for (let j = 0; j <= R; j++) { const q = (i * (R + 1) + j) * 3; col[q] = c.r; col[q + 1] = c.g; col[q + 2] = c.b; }
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.userData = { S, R }; return g;
}
function setTube(THREE, g, pts, rad) {
  const { S, R } = g.userData, pa = g.attributes.position.array, na = g.attributes.normal.array, T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(), Z = new THREE.Vector3(0, 0, 1);
  for (let i = 0; i <= S; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(S, i + 1)], p = pts[i];
    T.set(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize(); N.crossVectors(Z, T); if (N.lengthSq() < 1e-6) N.set(0, 1, 0); N.normalize(); B.crossVectors(T, N).normalize();
    for (let j = 0; j <= R; j++) { const th = j / R * 6.2832, cs = Math.cos(th), sn = Math.sin(th), q = (i * (R + 1) + j) * 3, dx = cs * N.x + sn * B.x, dy = cs * N.y + sn * B.y, dz = cs * N.z + sn * B.z;
      pa[q] = p[0] + dx * rad[i]; pa[q + 1] = p[1] + dy * rad[i]; pa[q + 2] = p[2] + dz * rad[i]; na[q] = dx; na[q + 1] = dy; na[q + 2] = dz; }
  }
  g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true; g.computeBoundingSphere();
}

export function createMiro(THREE, opts) {
  opts = opts || {};
  const K = kit(THREE), G = miroGeo(THREE), o = {}, root = K.group(), inner = K.group(0, 0, 0, root); inner.rotation.y = -Math.PI / 2;   // build along +X, face +Z
  const nm = K.group(0, 0, 0, inner), b = K.group(0, 0, 0, nm), skin = K.furV(), cr = K.fur(C.CR), orM = K.fur(C.OR), pk = K.fur(C.PK);
  const add = (geo, mat, p, x, y, z, shadow) => { const m = new THREE.Mesh(geo, mat); m.position.set(x || 0, y || 0, z || 0); m.castShadow = shadow !== false; m.receiveShadow = true; p.add(m); return m; };
  o.bodyMesh = add(G.body, skin, b, 0, 0.235, 0); o.bodyMesh.scale.set(TORSO, 1, 1);
  // head (bigger, a touch higher on the neck)
  const h = o.head = K.group(0.2, 0.395, 0, b); h.scale.setScalar(HEAD); add(G.head, skin, h);
  const irisM = K.matte(C.IRIS, { roughness: 0.45 }), pupM = K.matte('#241815', { roughness: 0.4 });
  o.eyes = []; o.pupils = []; o.happy = K.group(0, 0, 0, h); o.closed = K.group(0, 0, 0, h);
  const arc = new THREE.TorusGeometry(0.0195, 0.0034, 6, 14, Math.PI), blushM = K.matte('#f29aa0', { roughness: 0.9 });
  [-1, 1].forEach(s => {
    const e = K.group(0.09, -0.012, s * 0.052, h); e.rotation.y = -s * 0.42; o.eyes.push(e);
    const ei = K.group(0, 0, 0, e); ei.scale.setScalar(1.14);                                  // big round eyes (the blink squashes e, never ei)
    K.ball(0.0172, 0.0352, 0.031, K.ink, -0.0016, 0, 0, ei).castShadow = false;              // thin dark rim just behind the iris edge
    K.ball(0.018, 0.033, 0.029, irisM, 0, 0, 0, ei).castShadow = false;
    const pu = K.ball(0.004, 0.019, 0.012, pupM, 0.0158, 0, s * -0.004, ei); pu.castShadow = false; o.pupils.push(pu);   // sits flat on the iris (no side-eye from any angle)
    const hl = new THREE.Mesh(K.G.sphereLo, K.white); hl.scale.set(0.003, 0.0085, 0.0085); hl.position.set(0.0195, 0.012, s * -0.01); ei.add(hl);
    const hl2 = new THREE.Mesh(K.G.sphereLo, K.white); hl2.scale.set(0.002, 0.0042, 0.0042); hl2.position.set(0.019, -0.011, s * 0.003); ei.add(hl2);
    K.ball(0.016, 0.011, 0.016, blushM, 0.07, -0.04, s * 0.086, h).castShadow = false;         // rosy cheeks
    const ha = new THREE.Mesh(arc, K.ink); ha.position.set(0.122, -0.006, s * 0.05); ha.rotation.set(0, Math.PI / 2 - s * 0.42, 0); o.happy.add(ha);
    const cl = new THREE.Mesh(arc, K.ink); cl.position.set(0.122, -0.002, s * 0.05); cl.rotation.set(0, Math.PI / 2 - s * 0.42, Math.PI); o.closed.add(cl);
    // muzzle pads, ears
    o['pad' + s] = K.ball(0.026, 0.021, 0.026, cr, 0.108, -0.052, s * 0.021, h);
    [[-0.046, 0.026], [-0.054, 0.034], [-0.062, 0.027]].forEach(([y, z]) => { K.ball(0.0022, 0.0022, 0.0022, K.ink, 0.129, y, s * z, h).castShadow = false; });   // whisker dots
    const eg = K.group(-0.01, 0.075, s * 0.072, h); eg.rotation.set(s * 0.32, -s * 0.25, 0); add(G.ear, orM, eg); add(G.earIn, pk, eg, 0, 0, 0, false);
    if (s < 0) K.ball(0.008, 0.016, 0.012, cr, 0.013, 0.03, 0, eg).castShadow = false;       // cream patch inside the LEFT ear
    o['ear' + s] = eg;
  });
  o.happy.visible = o.closed.visible = false;
  K.ball(0.028, 0.02, 0.034, cr, 0.09, -0.08, 0, h);                                          // chin
  K.ball(0.013, 0.009, 0.016, K.matte(C.NOSE, { roughness: 0.7 }), 0.127, -0.035, 0, h).castShadow = false;
  o.mouth = K.group(0, 0, 0, h);
  K.rbox(0.004, 0.01, 0.004, 0.0018, K.ink, 0.131, -0.047, 0, o.mouth);                      // a little line under the nose...
  const wArc = new THREE.TorusGeometry(0.0072, 0.0017, 5, 12, Math.PI);
  [-1, 1].forEach(s => { const mg = K.group(0.13, -0.052, s * 0.0072, o.mouth); mg.rotation.y = Math.PI / 2;   // ...into a soft "w" smile
    const w = new THREE.Mesh(wArc, K.ink); w.rotation.z = Math.PI; mg.add(w); });
  o.tongue = K.ball(0.007, 0.0045, 0.007, K.matte(C.PK, { roughness: 0.6 }), 0.136, -0.063, 0, h); o.tongue.visible = false;
  o.mouthOpen = K.group(0, 0, 0, h); K.ball(0.006, 0.014, 0.017, '#5a2f35', 0.124, -0.066, 0, o.mouthOpen); K.ball(0.006, 0.006, 0.011, C.PK, 0.127, -0.074, 0, o.mouthOpen); o.mouthOpen.visible = false;
  // asymmetric cheek tufts (left: two, right: one long + one short) and a tiny cowlick
  K.tuft(cr, 0.06, 0.022, 0.03, -0.06, -0.12, -2.0, 0, h); K.tuft(cr, 0.045, 0.018, 0.0, -0.05, -0.128, -1.75, 0, h);
  K.tuft(cr, 0.07, 0.022, 0.02, -0.065, 0.122, 2.05, 0, h); K.tuft(cr, 0.04, 0.016, 0.05, -0.075, 0.112, 2.3, 0, h);
  K.tuft(orM, 0.05, 0.018, -0.005, 0.11, 0, 0, 0.45, h);
  // deep-teal kerchief with a fishbone stitch, tied at the neck
  const kc = o.kerchief = K.group(0, 0, 0, b), teal = K.cloth(C.TEAL);
  K.mesh(K.G.cone, teal, 0.035, 0.09, 0.08, 0.2, 0.235, 0, kc).rotation.z = Math.PI;
  const band = K.group(0.17, 0.29, 0, kc); band.rotation.z = -0.3; K.torus(0.072, 0.013, teal, 0, 0, 0, band).rotation.x = Math.PI / 2;
  const fb = createFishbone(THREE, '#f6e7c8', 0.085); fb.position.set(0.222, 0.228, 0); fb.rotation.y = Math.PI / 2; kc.add(fb);
  // legs (front on the body, back on the rig so they fold when crouching)
  o.legs = [];
  // shorter legs: the front ones ride on the (lowered) body, the back ones sit lower on the rig; pink toe-bean pads underneath
  const padM = K.matte(C.PK, { roughness: 0.8 });
  [[0.1, 0.06, b], [0.1, -0.06, b], [-0.145, 0.075, nm], [-0.145, -0.075, nm]].forEach((q, i) => { const l = K.group(q[0], i > 1 ? 0.19 + DROP : 0.19, q[1], q[2]); const m = add(G.leg, skin, l);
    m.scale.set(i > 1 ? 1.15 : 1, LEG, i > 1 ? 1.15 : 1); K.ball(0.026, 0.006, 0.026, padM, 0.004, -0.19 * LEG + 0.004, 0, l).castShadow = false; o.legs.push(l); });
  // tail
  o.tail = K.group(-0.245 * TORSO, 0.27, 0, b); o.tailG = tubeGeo(THREE, 22, 10);
  const tm = new THREE.Mesh(o.tailG, skin); tm.castShadow = true; tm.frustumCulled = false; o.tail.add(tm);
  o.tp = []; o.tr = []; for (let i = 0; i <= 22; i++) { o.tp.push([0, 0, 0]); o.tr.push(0); }
  o.ta = 0.5; o.tc = 0.7;
  const setTail = (t, sway, up) => {
    const S = 22, seg = 0.48 / S; let x = 0, y = 0;
    for (let i = 0; i <= S; i++) {
      const k = i / S; o.tp[i][0] = x; o.tp[i][1] = y; o.tp[i][2] = sway * k ** 1.5 * Math.sin(t * 2.4 - i * 0.28) * 0.07;
      const phi = o.ta + o.tc * k * k * 1.6 + sstep(0.8, 1, k) * 1.1;                          // gentle curve plus the little hook at the tip
      x -= Math.cos(phi) * seg; y += Math.sin(phi) * seg * up;
      o.tr[i] = i === S ? 0.004 : (0.04 - 0.022 * k) * (i === S - 1 ? 0.7 : 1);
    }
    setTube(THREE, o.tailG, o.tp, o.tr);
  };
  setTail(0, 1, 1);
  // giant extras: flared fur tufts on the back and shoulders
  o.giantFx = K.group(0, 0, 0, b);
  [[-0.2, 0.33, 0, 0], [-0.1, 0.345, 0.04, 0.4], [-0.1, 0.345, -0.04, -0.4], [0.02, 0.335, 0.05, 0.5], [0.02, 0.335, -0.05, -0.5], [0.1, 0.31, 0.07, 0.7], [0.1, 0.31, -0.07, -0.7]]
    .forEach(q => K.tuft(orM, 0.06, 0.02, q[0], q[1], q[2], q[3], 0.35, o.giantFx));
  o.giantFx.visible = false;
  // Liquid form: a soft jelly puddle that keeps the ears, the eyes and the tail tip
  const lq = o.liquid = K.group(0, 0, 0, inner), jm = new THREE.MeshPhysicalMaterial({ color: '#E8B37C', roughness: 0.35, metalness: 0, transparent: true, opacity: 0.88, sheen: 0.4, sheenColor: new THREE.Color('#fff1dc') });
  o.puddle = K.ball(0.27, 0.05, 0.23, jm, 0, 0.045, 0, lq); K.ball(0.13, 0.1, 0.13, jm, 0.09, 0.08, 0, lq);
  [-1, 1].forEach(s => { const eg = K.group(0.06, 0.15, s * 0.07, lq); eg.rotation.x = s * 0.35; eg.scale.setScalar(0.65); add(G.ear, orM, eg); add(G.earIn, pk, eg, 0, 0, 0, false);
    K.ball(0.016, 0.026, 0.022, irisM, 0.2, 0.12, s * 0.045, lq).castShadow = false; K.ball(0.006, 0.017, 0.01, pupM, 0.213, 0.12, s * 0.045, lq).castShadow = false; });
  const tt = K.group(-0.27, 0.05, 0.05, lq); tt.rotation.z = 0.9; K.cyl(0.022, 0.12, orM, 0, 0.06, 0, tt); K.ball(0.024, 0.04, 0.024, cr, 0, 0.13, 0, tt);
  lq.visible = false;
  // Shadow form: a flat deep-indigo silhouette on the floor that keeps the ear and tail outline, with glowing amber eyes
  const sh = o.shadow = K.group(0, 0, 0, inner), sm = K.basic('#251f3a', 0.85);
  const flat = (geo, mat, x, z, sx, sz, rz) => { const m = new THREE.Mesh(geo, mat); m.rotation.set(-Math.PI / 2, 0, rz || 0); m.position.set(x, 0.015, z); m.scale.set(sx, sz, 1); sh.add(m); return m; };
  flat(K.G.circle, sm, -0.05, 0, 0.27, 0.14); flat(K.G.circle, sm, 0.25, 0, 0.13, 0.13);
  [-1, 1].forEach(s => { flat(new THREE.CircleGeometry(1, 3), sm, 0.25, s * 0.13, 0.08, 0.06, s * 0.6); const ey = flat(K.G.circle, K.basic('#ffb648'), 0.31, s * 0.045, 0.022, 0.03); ey.position.y = 0.02; });
  for (let i = 0; i < 8; i++) { const k = i / 7; flat(K.G.circle, sm, -0.3 - k * 0.3, 0.05 + Math.sin(k * 2.6) * 0.08, 0.035 - k * 0.012, 0.035 - k * 0.012); }
  sh.visible = false;
  // carried flavor can: floats by magic in front of the chest
  o.can = createCan(THREE, { label: opts.canLabel }); o.canFx = K.group(); o.can.add(o.canFx);
  const rg = new THREE.Mesh(K.G.ring, K.basic('#ffd27a', 0.6, true)); rg.rotation.x = -Math.PI / 2; rg.scale.set(0.16, 0.16, 1); rg.position.y = -0.02; o.canFx.add(rg);
  inner.add(o.can); o.can.visible = false;
  o.scale = 1; o.blink = 2; o.still = 0; o.crouch = 0;

  function update(st, t, dt) {
    st = st || {}; dt = Math.min(dt || 0.016, 0.1);
    const form = st.form || 'normal', big = form === 'normal' || form === 'tiny' || form === 'giant', ez = Math.min(1, dt * 10);
    root.visible = !st.hidden; nm.visible = big; lq.visible = form === 'liquid'; sh.visible = form === 'shadow'; o.giantFx.visible = form === 'giant';
    o.scale += ((FORM_SCALE[form] || 1) - o.scale) * Math.min(1, dt * 9);
    const mk = st.morph > 0 ? Math.sin((1 - st.morph / 0.35) * Math.PI) : 0, sm2 = st.seam || 0, gone = sstep(0.55, 1, sm2);
    const s0 = BASE * o.scale * (1 - gone);
    nm.scale.set(s0 * (1 + mk * 0.3 + sm2 * 0.35), s0 * (1 - mk * 0.22 - sm2 * 0.3), s0 * (1 + mk * 0.3 - sm2 * 0.2));
    lq.scale.set(1 + mk * 0.3, 1 - mk * 0.2, 1 + mk * 0.3); sh.scale.setScalar(1 - gone);
    if (form === 'liquid') { const w = Math.sin(t * 6) * 0.04; o.puddle.scale.set(0.27 + w, 0.05, 0.23 - w); }
    b.scale.set(1, form === 'giant' ? 1.06 : 1, form === 'giant' ? 1.1 : 1);
    // gait
    const mv = st.moving ? 1 : 0, run = st.run && mv ? 1 : 0, f = run ? 15 : form === 'tiny' ? 16 : form === 'giant' ? 8 : 11, amp = run ? 0.75 : 0.5;
    const sw = Math.sin(t * f) * amp * mv;
    o.crouch += ((st.sneak || st.expression === 'scared' ? 1 : 0) - o.crouch) * ez;
    o.still = mv ? 0 : o.still + dt;
    const breathe = Math.sin(t * 2.2) * 0.006 * (1 - mv), bob = Math.abs(Math.sin(t * f)) * (run ? 0.03 : 0.015) * mv;
    b.position.y = DROP + bob + breathe - 0.035 * o.crouch; b.rotation.z = Math.sin(t * f * 2) * 0.03 * run;
    b.rotation.x = (st.lean || 0) * 0.15;
    o.legs[0].rotation.z = sw; o.legs[3].rotation.z = sw; o.legs[1].rotation.z = -sw; o.legs[2].rotation.z = -sw;
    const ls = 1 - 0.25 * o.crouch; o.legs.forEach(l => { l.scale.y = ls; });
    h.rotation.set(0, -(st.lean || 0) * 0.5, Math.sin(t * f + 1) * 0.03 * mv - 0.08 * o.crouch);
    // idle life: after a few still seconds he looks around; now and then he licks a front paw
    const idle = sstep(2.5, 4, o.still) * (st.carrying || st.sneak ? 0 : 1), gp = o.still > 7 ? (o.still - 7) % 8 : -1;
    const gk = idle > 0 && gp >= 0 && gp < 1.8 ? Math.sin((gp / 1.8) * Math.PI) : 0;
    h.rotation.y += Math.sin(t * 0.8) * 0.45 * idle * (1 - gk); h.rotation.z -= 0.5 * gk;
    o.legs[0].rotation.z += 1.6 * gk; o.legs[0].position.y = 0.19 + 0.08 * gk; o.tongue.visible = gk > 0.35;
    // expression
    const ex = st.expression || 'neutral';
    o.blink -= dt; if (o.blink < -0.13) o.blink = 2.2 + Math.random() * 2.5;
    let sy = { neutral: 1, alert: 1.1, scared: 1.12, suspicious: 0.5, sleepy: 0.3, happy: 1 }[ex] ?? 1;   // eyelids = squash the eye
    if (o.blink < 0) sy = 0.05;
    o.eyes.forEach(e => { e.scale.y += (sy - e.scale.y) * Math.min(1, dt * 24); e.position.y = -0.012 - (1 - e.scale.y) * 0.012; e.visible = ex !== 'happy' && e.scale.y > 0.14; });
    o.happy.visible = ex === 'happy'; o.closed.visible = ex !== 'happy' && o.eyes[0].scale.y <= 0.14;
    const pu = { alert: [0.55, 1.05], scared: [1.5, 1.2], suspicious: [0.8, 0.9] }[ex] || [1, 1];
    o.pupils.forEach(p => { p.scale.x += (0.004 * pu[0] - p.scale.x) * ez; p.scale.z += (0.012 * pu[0] - p.scale.z) * ez; p.scale.y += (0.019 * pu[1] - p.scale.y) * ez; });
    const earPose = { neutral: [0.32, 0], alert: [0.15, -0.12], scared: [0.95, 0.9], suspicious: [0.32, 0.45], sleepy: [0.65, 0.2], happy: [0.3, -0.05] }[ex] || [0.32, 0];
    const flat = Math.max(sm2 * 1.2, st.sneak ? 0.4 : 0), tw = !mv && Math.sin(t * 0.9) > 0.97 ? Math.sin(t * 40) * 0.2 : 0;
    [-1, 1].forEach((s, i) => { const e = o['ear' + s], susp = ex === 'suspicious' && s > 0 ? 0 : 1;
      e.rotation.x += (s * (earPose[0] + flat * 0.5) - e.rotation.x) * ez; e.rotation.z += ((earPose[1] * susp + flat + tw * (i ? 1 : -1)) - e.rotation.z) * ez; });
    const open = !!st.mouthOpen || ex === 'scared'; o.mouthOpen.visible = open; o.mouth.visible = !open;
    const puff = st.cheekPuff ? 1.35 : 1; [-1, 1].forEach(s => { const p = o['pad' + s]; p.scale.x += (0.026 * puff - p.scale.x) * ez; p.scale.z += (0.026 * puff - p.scale.z) * ez; });
    // tail
    const ta = ex === 'scared' ? 1.3 : st.sneak ? -0.25 : run ? 0.25 : mv ? 0.55 : 0.5 + Math.sin(t * 1.6) * 0.1;
    const tc = ex === 'scared' ? 0.1 : st.sneak ? 0.2 : run ? 0.25 : 0.7;
    o.ta += (ta - o.ta) * ez; o.tc += (tc - o.tc) * ez; setTail(t, mv ? 0.5 : 1, 1);
    // carried can
    o.can.visible = !!st.carrying && form !== 'shadow';
    if (o.can.visible) { const cs = (form === 'liquid' ? 0.8 : o.scale) * 0.7; o.can.scale.setScalar(cs); o.can.position.set(0.5 * BASE * cs, (0.36 + Math.sin(t * 3) * 0.02) * BASE * cs, 0); o.can.rotation.y = t * 0.8; o.canFx.rotation.y = -t * 2; }
  }
  return { root, parts: o, update };
}
