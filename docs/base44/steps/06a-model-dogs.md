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
