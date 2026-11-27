## 04-warden：src/game/models/warden.js（直接照抄）

附圖：`ref/warden.png`、`ref/warden-turnaround.png`、`ref/warden-moves.png`

把下面 ```` 框裡的英文整段貼給 Base44（約 9KB）。

````
Create the file src/game/models/warden.js with EXACTLY the code below. Do not change, shorten, reformat or "improve" it. It builds the boss, Warden Wondel. It imports from ./kit.js and ./dogs.js. The attached images show how it must look. Don't build anything else yet. Reply only with "warden.js created", plus any import or syntax error you see.

```js
/* Purrfect Heist: Midnight Bites of Taiwan — models part 4/4: warden.js — Warden Wondel, the Bureau's governor (boss, original design).
   createWarden(THREE) -> { root, parts, update(state, time, dt) }
   About 2.2 m tall. Faces +Z, feet on y = 0. Thick chest, short rounded muzzle, droopy ears with lifted tips, blue-gray back,
   cream cheeks and eyebrows, a big fluffy tail; round brass helmet with a lamp, short cape, arm-mounted tape launcher.
   state: { mode: 'idle'|'windup'|'lunge'|'tape'|'searchlight'|'tailSweep'|'sniff'|'shockwave'|'stunned'|'yield', moving,
            sweep (0..1 for tailSweep: raise, then swing), shock (0..1 for shockwave: raise the paw, then stomp),
            expression: 'stern'|'confused'|'embarrassed'|'relieved', unequipped (true = helmet, cape and launcher taken off), icon }
*/
import { kit, sstep, createFishbone } from './kit.js';
import { dogGeo, dogFace, bodyBand } from './dogs.js';

const D = { c: '#6F7F95', c2: '#F2E6D2', L: 1.7, R: 0.5, sz: 1.1, by: 1.05, legL: 0.62, legR: 0.16, head: [0.42, 0.38, 0.46], hp: [0.92, 1.68],
  muz: [0.19, 0.15, 0.22], nose: [0.07, 0.05, 0.09], ear: 'none', brows: '#F2E6D2', cheeks: 1, socks: 1, iris: '#4a3020' };

export function createWarden(THREE) {
  const K = kit(THREE), o = {}, root = K.group(), inner = K.group(0, 0, 0, root); inner.rotation.y = -Math.PI / 2;
  const G = dogGeo(THREE, 'warden', D), skin = K.furV(), main = K.fur(D.c), cream = K.fur(D.c2), dark = K.fur('#5b687c'), brass = K.brass('#b8914a');
  const b = o.body = K.group(0, 0, 0, inner), add = (geo, mat, p) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; p.add(m); return m; };
  o.chest = K.group(0, D.by, 0, b); add(G.body, skin, o.chest);
  K.ball(0.42, 0.48, 0.5, cream, 0.5, -0.05, 0, o.chest);                                            // thick cream chest
  K.ball(0.3, 0.32, 0.36, main, D.hp[0] * 0.8, (D.by + D.hp[1]) / 2, 0, b);                         // neck
  const h = o.head = K.group(D.hp[0], D.hp[1], 0, b), hq = o.headTurn = K.group(0, 0, 0, h);
  add(G.head, skin, hq); dogFace(THREE, K, D, hq, o);
  // droopy ears with lifted tips
  o.ears = [];
  [-1, 1].forEach(s => { const g = K.group(-0.05, 0.12, s * 0.42, hq); g.rotation.x = -s * 0.15; o.ears.push(g);
    K.ball(0.13, 0.2, 0.05, dark, 0, -0.16, 0, g); const tip = K.group(0, -0.33, 0, g); tip.rotation.x = -s * 0.9; K.ball(0.11, 0.09, 0.045, dark, 0, -0.04, 0, tip); });
  // legs
  o.legs = [];
  [[0.3, 1], [0.3, -1], [-0.3, 1], [-0.3, -1]].forEach(q => { const l = K.group(q[0] * D.L, D.legL, q[1] * D.R * 0.55 * D.sz, b); add(G.leg, skin, l); o.legs.push(l); });
  // big fluffy tail
  o.tail = K.group(-D.L * 0.46, D.by + D.R * 0.4, 0, b); o.tailSeg = [];
  let tx = 0, ty = 0;
  for (let i = 0; i < 11; i++) { const k = i / 10, r = 0.1 + Math.sin(k * Math.PI * 0.9) * 0.13, a = 0.45 + k * 1.3;
    o.tailSeg.push(K.ball(r * 1.15, r, r * 0.95, k > 0.85 ? cream : main, tx, ty, 0, o.tail)); tx -= Math.cos(a) * 0.1; ty += Math.sin(a) * 0.1; }
  // uniform: round brass helmet with a lamp, short cape, tape launcher
  const gear = o.gear = K.group(0, 0, 0, b), hg = o.helmet = K.group(0, 0, 0, hq);
  K.ball(0.44, 0.22, 0.48, brass, -0.08, 0.3, 0, hg); const brim = K.torus(0.46, 0.032, brass, -0.06, 0.22, 0, hg); brim.rotation.x = Math.PI / 2; brim.scale.set(1, 1.06, 1);
  K.ball(0.05, 0.05, 0.05, brass, -0.08, 0.53, 0, hg);
  o.lamp = K.rbox(0.08, 0.1, 0.18, 0.03, K.glow('#fff0c0', 0.4), 0.34, 0.33, 0, hg); o.lamp.rotation.z = -0.6;
  o.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 1.6, 6, 20, 1, true), K.basic('#fff1c4', 0.08, true)); o.beam.rotation.z = Math.PI / 2 + 0.1; o.beam.position.set(2.985, 0.3, 0); o.beam.castShadow = false; o.lamp.add(o.beam); o.beam.visible = false;
  const capeM = K.cloth('#2F4A5C', { side: THREE.DoubleSide }); o.cape = K.group(0, D.by, 0, gear);
  const cp = new THREE.Mesh(bodyBand(THREE, D, 0.0, 0.66, 0.05, true), capeM); cp.castShadow = true; o.cape.add(cp);
  const pip = K.torus(0.55, 0.018, '#e9d9b8', 0.0, 0, 0, o.cape, Math.PI); pip.rotation.y = Math.PI / 2; pip.scale.set(D.sz, 1, 1);
  K.ball(0.07, 0.07, 0.05, brass, 0.66, 0.4, 0, o.cape);                                            // brass clasp
  [-1, 1].forEach(s => { const mk = K.group(0.35, 0.3, s * 0.5, o.cape); mk.rotation.set(-s * 0.6, s > 0 ? 0 : Math.PI, 0); mk.add(createFishbone(THREE, '#d9b56a', 0.32));
    [0.8, -0.8].forEach(a => K.rbox(0.2, 0.03, 0.02, 0.01, '#d9b56a', 0, 0, 0.012, mk).rotation.z = a); });
  const ln = o.launcher = K.group(0.62, D.by + 0.15, 0.66, gear);
  K.rbox(0.42, 0.2, 0.2, 0.06, K.cloth('#4f6f78'), 0, 0, 0, ln); K.mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.22, 16), brass, 1, 1, 1, 0.3, 0, 0, ln).rotation.z = -Math.PI / 2;
  o.roll = K.torus(0.08, 0.035, K.cloth('#f2c14e'), -0.05, 0.15, 0, ln); o.roll.rotation.x = Math.PI / 2;
  // stun stars
  o.stars = K.group(0, 0.75, 0, hq); for (let i = 0; i < 4; i++) { const s = K.mesh(new THREE.OctahedronGeometry(0.06), K.glow('#ffd34d', 0.8), 1, 1, 0.5, Math.cos(i * 1.57) * 0.35, 0, Math.sin(i * 1.57) * 0.35, o.stars); s.castShadow = false; }
  o.stars.visible = false;
  o.icon = null; o.iconKind = null; o.mode = null; o.mt = 0; o.blink = 2;
  function update(st, t, dt) {
    st = st || {}; dt = Math.min(dt || 0.016, 0.1); const ez = Math.min(1, dt * 8), mode = st.mode || 'idle', ex = st.expression || 'stern';
    if (mode !== o.mode) { o.mode = mode; o.mt = 0; } o.mt += dt;
    const mv = st.moving ? 1 : 0, f = 6, sw = Math.sin(t * f) * 0.4 * mv;
    const lz = [sw, -sw, -sw, sw];
    let y = Math.abs(Math.sin(t * f)) * 0.04 * mv + Math.sin(t * 1.5) * 0.01, pitch = 0, hz = 0, hx = 0, ls = 1;
    if (mode === 'windup') { y = -0.22; pitch = -0.1; ls = 0.8; hz = -0.05; }
    else if (mode === 'lunge') { pitch = 0.04; lz[0] = lz[1] = -0.7; lz[2] = lz[3] = 0.7; }
    else if (mode === 'sniff') { hz = 0.3; }
    else if (mode === 'stunned') { hx = Math.sin(t * 4) * 0.18; y = -0.08; }
    else if (mode === 'yield') { y = -0.35; ls = 0.55; hz = -0.1; }
    else if (mode === 'shockwave') { const k = st.shock || 0; lz[0] = -1.1 * sstep(0, 0.6, k) * (1 - sstep(0.75, 0.85, k)); pitch = 0.08 * sstep(0, 0.6, k) * (1 - sstep(0.75, 0.85, k)); }
    if (ex === 'confused') hx += 0.22;
    o.legs.forEach((l, i) => { l.rotation.z += (lz[i] - l.rotation.z) * (mode === 'lunge' || mode === 'shockwave' ? Math.min(1, dt * 20) : 1); l.scale.y += (ls - l.scale.y) * ez; });
    b.position.y += (y - b.position.y) * ez; b.rotation.z += (pitch - b.rotation.z) * ez;
    h.rotation.z += (hz - h.rotation.z) * ez; o.headTurn.rotation.x += (hx - o.headTurn.rotation.x) * ez;
    if (mode === 'sniff') o.nose.scale.x = D.nose[0] * (1 + Math.max(0, Math.sin(t * 18)) * 0.2); else o.nose.scale.x = D.nose[0];
    // tail: sway, raised and swinging for the sweep
    const sk = mode === 'tailSweep' ? st.sweep || 0 : 0;
    o.tail.rotation.z += ((0.15 + sstep(0, 0.4, sk) * 0.5) - o.tail.rotation.z) * ez;
    o.tail.rotation.y = mode === 'tailSweep' ? Math.sin(sstep(0.4, 1, sk) * Math.PI) * 1.4 : Math.sin(t * 1.8) * 0.15;
    o.tailSeg.forEach((s, i) => { s.position.z = Math.sin(t * 2.5 - i * 0.5) * 0.02 * i; });
    // face
    o.blink -= dt; if (o.blink < -0.14) o.blink = 2.5 + Math.random() * 3;
    const shut = mode === 'stunned' || ex === 'relieved' || o.blink < 0; o.eyes.forEach(e => { e.visible = !shut; }); o.closed.visible = shut;
    const bw = { stern: [-0.35, -0.35], confused: [0.3, -0.25], embarrassed: [0.3, 0.3], relieved: [0.1, 0.1] }[ex] || [0, 0];
    [-1, 1].forEach((s, i) => { const br = o['brow' + s]; if (br) br.rotation.x += (s * bw[i] - br.rotation.x) * ez; });
    o.blush.forEach(bl => { bl.material.opacity = ex === 'embarrassed' ? 0.85 : 0.35; });
    const open = !!(mode === 'windup' || mode === 'stunned' || (mode === 'shockwave' && (st.shock || 0) > 0.6)); o.mouthOpen.visible = open; o.mouth.visible = !open;
    // gear
    o.gear.visible = o.helmet.visible = !st.unequipped;
    const light = mode === 'searchlight'; o.beam.visible = light && !st.unequipped; o.lamp.material.emissiveIntensity = light ? 2.2 : 0.4;
    o.launcher.rotation.z += ((mode === 'tape' ? 0.35 : 0) - o.launcher.rotation.z) * ez; o.roll.rotation.z = mode === 'tape' ? t * 12 : 0;
    o.stars.visible = mode === 'stunned'; o.stars.rotation.y = t * 3;
    const ik = st.icon || null;
    if (ik !== o.iconKind) { if (o.icon) root.remove(o.icon); o.icon = ik ? K.icon(ik) : null; if (o.icon) { o.icon.scale.multiplyScalar(2); root.add(o.icon); } o.iconKind = ik; }
    if (o.icon) o.icon.position.set(0, 2.6 + Math.sin(t * 3) * 0.05, D.hp[0]);
  }
  return { root, parts: o, update };
}
```
````
