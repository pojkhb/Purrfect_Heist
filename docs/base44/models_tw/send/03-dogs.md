## 03-dogs：src/game/models/dogs.js（直接照抄）

附圖：`ref/dogs-front.png`、`ref/dogs-side.png`、`ref/dogs-actions.png`

把下面 ```` 框裡的英文整段貼給 Base44（約 20KB）。

````
Create the file src/game/models/dogs.js with EXACTLY the code below. Do not change, shorten, reformat or "improve" it. It builds the dogs of the Bureau of Woof Order: Ashou, Bibi, Paopao, Lulu and Baba, with their tools and actions. It imports from ./kit.js. The attached images show how they must look. Don't build anything else yet. Reply only with "dogs.js created", plus any import or syntax error you see.

```js
/* Purrfect Heist: Midnight Bites of Taiwan — models part 3/4: dogs.js — the dogs of the Bureau of Woof Order (original designs).
   createDog(THREE, kind) -> { root, parts, update(state, time, dt) }
     kind: 'ashou' (Shiba guard, tutorial/Lukang), 'bibi' (sniffer officer), 'paopao' (mop dog), 'lulu' (bulb poodle), 'baba' (alarm corgi)
     state: { mode: 'idle'|'suspicious'|'sniff'|'tape'|'stun'|'recover'|'alarm'|'wipe'|'sleep', moving, run,
              tape (0..1 progress of the 3 s seal: grab tape -> stretch -> stick), alarm (0..1: inhale then whistle),
              lookYaw (radians, head turn; ears turn first), towel (towel over the eyes), icon: '?'|'!'|'z'|'shield'|null }
   parts.sockets: { tool, headLight, backpack } empty groups for extra tools.
   Faces +Z, feet on y = 0. Matte painterly fur, original gray-teal vest with cream piping and a fishbone-cross mark.
*/
import { kit, sstep, createFishbone, createTowel } from './kit.js';

const CR = '#F3E6D0', VEST = '#5E8584', INK = '#2e2024';
export const DOG_KINDS = {
  ashou: { c: '#B9824F', c2: CR, L: 0.62, R: 0.17, by: 0.37, legL: 0.27, legR: 0.055, head: [0.17, 0.155, 0.19], hp: [0.3, 0.57], muz: [0.085, 0.065, 0.095], nose: [0.026, 0.02, 0.036],
    ear: 'short', tail: 'donut', brows: '#6B4630', socks: 1, vest: [-0.12, 0.22] },
  bibi: { c: '#A98F76', c2: '#EFE2CF', c3: '#8C8580', L: 0.74, R: 0.13, by: 0.25, legL: 0.16, legR: 0.045, head: [0.15, 0.13, 0.15], hp: [0.37, 0.4], muz: [0.12, 0.068, 0.085], nose: [0.045, 0.032, 0.056],
    ear: 'drop', tail: 'whip', brows: '#5f4a3c', vest: [-0.12, 0.26] },
  paopao: { c: '#CFC8BE', c2: '#F6F1E8', L: 0.42, R: 0.155, by: 0.24, legL: 0.13, legR: 0.045, head: [0.14, 0.13, 0.15], hp: [0.19, 0.37], muz: [0.07, 0.055, 0.08], nose: [0.022, 0.017, 0.03],
    ear: 'smallDrop', tail: 'stub', brows: '#8f857a', spot: 1, vest: [-0.1, 0.15] },
  lulu: { c: '#EDE6DD', c2: '#F8F4EE', c4: '#B8ABC6', L: 0.5, R: 0.12, by: 0.5, legL: 0.4, legR: 0.04, head: [0.13, 0.125, 0.14], hp: [0.28, 0.74], muz: [0.085, 0.05, 0.065], nose: [0.02, 0.016, 0.027],
    ear: 'puff', tail: 'pom', vest: [-0.1, 0.18] },
  baba: { c: '#C8643A', c2: '#FAF3EA', L: 0.56, R: 0.15, sz: 1.2, by: 0.25, legL: 0.14, legR: 0.05, head: [0.15, 0.14, 0.165], hp: [0.3, 0.44], muz: [0.08, 0.06, 0.085], nose: [0.024, 0.018, 0.032],
    ear: 'giant', tail: 'stub', brows: '#7a3a22', socks: 1, blaze: 1, vest: [-0.12, 0.2] }
};
const PROF = [[.001, -.5], [.3, -.48], [.55, -.42], [.78, -.32], [.93, -.18], [1, -.03], [.98, .13], [.92, .27], [.75, .38], [.45, .46], [.001, .5]];
const profR = u => { for (let i = 1; i < PROF.length; i++) if (u <= PROF[i][1]) { const a = PROF[i - 1], b = PROF[i], k = (u - a[1]) / (b[1] - a[1]); return a[0] + (b[0] - a[0]) * k; } return 0; };
const CACHE = new WeakMap();
const C = (THREE, key, make) => { let c = CACHE.get(THREE); if (!c) CACHE.set(THREE, c = {}); return c[key] || (c[key] = make()); };

// vertex-painted body, head and leg for one design (shared with warden.js)
export function dogGeo(THREE, key, d) {
  return C(THREE, 'g:' + key, () => {
    const K = kit(THREE), A = new THREE.Color(d.c), B = new THREE.Color(d.c2), D = new THREE.Color(d.c3 || d.c), sz = d.sz || 1, [hx, hy, hz] = d.head;
    const body = K.lathe(PROF.map(q => [q[0] * d.R, q[1] * d.L])); body.rotateZ(-Math.PI / 2); body.scale(1, 1, sz);
    K.paint(body, (x, y, z, c) => { const xn = x / d.L, yn = y / d.R; c.copy(A);
      if (d.c3) c.lerp(D, sstep(0.25, 0.55, yn) * (1 - sstep(0.25, 0.4, xn)));                               // darker back saddle
      c.lerp(B, Math.max(sstep(-0.25, -0.55, yn), sstep(0.3, 0.42, xn) * sstep(0.2, -0.1, yn)));              // cream belly and chest
      c.offsetHSL(0, 0, K.drift(x, y, z) * 0.02); });
    const head = new THREE.SphereGeometry(1, 44, 32); head.scale(hx, hy, hz);
    const hp = head.attributes.position; for (let i = 0; i < hp.count; i++) { const x = hp.getX(i); if (x > hx * 0.4) hp.setX(i, hx * 0.4 + (x - hx * 0.4) * 0.82); }
    head.computeVertexNormals();
    K.paint(head, (x, y, z, c) => { const xn = x / hx, yn = y / hy, zn = z / hz; c.copy(A);
      c.lerp(B, Math.max(sstep(0.35, 0.75, xn) * sstep(0.15, -0.3, yn), sstep(-0.55, -0.85, yn), d.cheeks ? sstep(0.55, 0.85, Math.abs(zn)) * sstep(0.1, -0.3, yn) : 0));
      if (d.blaze) c.lerp(B, (1 - sstep(0.12, 0.2, Math.abs(zn))) * sstep(0.2, 0.6, xn));
      if (d.spot) c.lerp(new THREE.Color('#ffffff'), 1 - sstep(0.07, 0.12, Math.hypot(yn - 0.05, zn) + Math.max(0, 0.8 - xn) * 0.6));
      if (d.c3) c.lerp(D, sstep(0.45, 0.8, yn) * sstep(0.2, -0.4, xn));
      c.offsetHSL(0, 0, K.drift(x, y, z) * 0.02); });
    const L = d.legL, r = d.legR;
    const leg = K.lathe([[.001, -L], [r * 0.95, -L + 0.004], [r * 1.25, -L + 0.022], [r * 1.25, -L + 0.045], [r, -L + 0.07], [r * 0.9, -L * 0.5], [r * 1.05, 0], [r * 0.9, 0.04], [.001, 0.055]], 20);
    K.paint(leg, (x, y, z, c) => { c.copy(A); if (d.socks) c.lerp(B, sstep(-L + 0.09, -L + 0.05, y)); });
    return { body, head, leg };
  });
}
// a band that hugs the body between x0 and x1 (vest, cape); half = true keeps only the top half
export function bodyBand(THREE, d, x0, x1, off, half) {
  const pts = []; for (let i = 0; i <= 10; i++) { const x = x0 + (x1 - x0) * i / 10; pts.push(new THREE.Vector2(profR(x / d.L) * d.R + off, x)); }
  const g = half ? new THREE.LatheGeometry(pts, 24, Math.PI, Math.PI) : new THREE.LatheGeometry(pts, 32);
  g.rotateZ(-Math.PI / 2); g.scale(1, 1, d.sz || 1); return g;
}
// eyes, brows, muzzle, nose, mouth and ears on a head group (x forward). Returns face parts.
export function dogFace(THREE, K, d, h, o) {
  const [hx, hy, hz] = d.head, cr = K.fur(d.c2), main = K.fur(d.c), iris = K.matte(d.iris || '#4a3020', { roughness: 0.45 }), pup = K.matte('#1d1412', { roughness: 0.4 });
  const fx = hx * 0.82, ey = hy * 0.12, ez = hz * 0.42, er = hy * 0.2;
  o.eyes = []; o.blush = []; o.closed = K.group(0, 0, 0, h);
  const arc = new THREE.TorusGeometry(er * 0.75, er * 0.14, 6, 14, Math.PI);
  [-1, 1].forEach(s => {
    const e = K.group(fx - er * 0.35, ey, s * ez, h); e.rotation.y = -s * 0.45; o.eyes.push(e);
    K.ball(er * 0.5, er * 1.12, er * 1.0, K.ink, -er * 0.15, 0, 0, e).castShadow = false;
    K.ball(er * 0.55, er, er * 0.9, iris, 0, 0, 0, e).castShadow = false;
    K.ball(er * 0.25, er * 0.62, er * 0.55, pup, er * 0.42, 0, 0, e).castShadow = false;
    const hl = new THREE.Mesh(K.G.sphereLo, K.white); hl.scale.setScalar(er * 0.24); hl.position.set(er * 0.58, er * 0.42, -s * er * 0.25); e.add(hl);
    const cl = new THREE.Mesh(arc, K.ink); cl.position.set(fx + er * 0.12, ey, s * ez); cl.rotation.set(0, Math.PI / 2 - s * 0.45, Math.PI); o.closed.add(cl);
    if (d.brows) { const br = K.rbox(er * 0.5, er * 0.42, er * 1.5, er * 0.2, K.fur(d.brows), fx - er * 0.3, ey + er * 1.45, s * ez, h); br.castShadow = false; o['brow' + s] = br; }
    const bl = K.ball(er * 0.3, er * 0.55, er * 0.8, K.basic('#E89A9A', 0.45), fx - er * 0.6, -hy * 0.3, s * hz * 0.7, h); bl.castShadow = false; o.blush.push(bl);   // blush
  });
  o.closed.visible = false;
  const [mx, my, mz] = d.muz, mcx = hx * 0.55;
  o.muzzle = K.ball(mx, my, mz, cr, mcx, -hy * 0.38, 0, h);
  o.nose = K.ball(d.nose[0], d.nose[1], d.nose[2], K.matte('#3a2826', { roughness: 0.7 }), mcx + mx * 0.92, -hy * 0.38 + my * 0.55, 0, h); o.nose.castShadow = false;
  const mxF = mcx + mx * 0.96, myM = -hy * 0.38 - my * 0.35, arcM = new THREE.TorusGeometry(mz * 0.18, mz * 0.035, 6, 12, Math.PI);
  o.mouth = K.group(0, 0, 0, h); [-1, 1].forEach(s => { const m = new THREE.Mesh(arcM, K.ink); m.position.set(mxF, myM, s * mz * 0.18); m.rotation.set(0, Math.PI / 2, Math.PI); o.mouth.add(m); });
  o.mouthOpen = K.group(0, 0, 0, h); K.ball(mx * 0.12, my * 0.45, mz * 0.42, '#5a2f35', mxF - mx * 0.05, myM - my * 0.25, 0, o.mouthOpen);
  K.ball(mx * 0.12, my * 0.2, mz * 0.25, '#E7A39C', mxF - mx * 0.02, myM - my * 0.45, 0, o.mouthOpen);
  [-1, 1].forEach(s => K.ball(mx * 0.06, my * 0.1, mz * 0.07, '#ffffff', mxF, myM - my * 0.05, s * mz * 0.2, o.mouthOpen));   // a few round teeth
  o.mouthOpen.visible = false;
  // ears
  o.ears = [];
  [-1, 1].forEach(s => {
    const g = K.group(0, 0, 0, h); o.ears.push(g);
    if (d.ear === 'short' || d.ear === 'giant') {
      const big = d.ear === 'giant', H = big ? 0.17 : 0.085, W = big ? 0.075 : 0.05, P = [[W, 0], [W, H * 0.3], [W * 0.85, H * 0.6], [W * 0.55, H * 0.85], [W * 0.2, H * 0.98], [0.001, H]];
      const eg = C(THREE, 'ear' + d.ear, () => { const a = K.lathe(P, 20); a.scale(0.35, 1, 1); const b = K.lathe(P, 16); b.scale(0.18, 0.75, 0.66); b.translate(0.01, H * 0.06, 0); return [a, b]; });
      g.position.set(-hx * 0.15, hy * 0.62, s * hz * 0.55); g.rotation.set(s * 0.28, -s * 0.2, 0);
      const m = new THREE.Mesh(eg[0], main); m.castShadow = true; g.add(m); g.add(new THREE.Mesh(eg[1], K.fur('#E3A39A')));
    } else if (d.ear === 'drop' || d.ear === 'smallDrop') {
      const sm = d.ear === 'smallDrop'; g.position.set(-hx * 0.1, hy * 0.5, s * hz * 0.86); g.rotation.set(-s * 0.12, 0, 0.1);
      K.ball(sm ? 0.045 : 0.06, sm ? 0.07 : 0.11, sm ? 0.02 : 0.024, K.fur(d.c3 || d.c), 0, sm ? -0.06 : -0.11, 0, g);
    } else if (d.ear === 'puff') {
      g.position.set(-hx * 0.05, hy * 0.2, s * hz * 0.95);
      [[0, 0, 0, 0.06], [0, -0.07, 0.01, 0.055], [0.01, -0.13, 0, 0.045]].forEach(q => K.ball(q[3], q[3], q[3] * 0.85, K.fur(d.c4), q[0], q[1], q[2] * s, g));
    }
  });
}

export function createDog(THREE, kind) {
  const d = DOG_KINDS[kind] || DOG_KINDS.ashou, K = kit(THREE), o = {}, root = K.group(), inner = K.group(0, 0, 0, root); inner.rotation.y = -Math.PI / 2;
  const G = dogGeo(THREE, kind in DOG_KINDS ? kind : 'ashou', d), skin = K.furV(), sz = d.sz || 1, main = K.fur(d.c);
  const b = o.body = K.group(0, 0, 0, inner), add = (geo, mat, p, y) => { const m = new THREE.Mesh(geo, mat); m.position.y = y || 0; m.castShadow = m.receiveShadow = true; p.add(m); return m; };
  o.chest = K.group(0, d.by, 0, b); add(G.body, skin, o.chest);
  K.ball(d.R * 0.55, (d.hp[1] - d.by) * 0.6, d.R * 0.55 * sz, main, d.hp[0] * 0.8, (d.by + d.hp[1]) / 2, 0, b);   // neck
  const h = o.head = K.group(d.hp[0], d.hp[1], 0, b), hq = o.headTurn = K.group(0, 0, 0, h); add(G.head, skin, hq);
  dogFace(THREE, K, d, hq, o);
  // legs
  o.legs = [];
  [[0.3, 1], [0.3, -1], [-0.3, 1], [-0.3, -1]].forEach(q => { const l = K.group(q[0] * d.L, d.legL, q[1] * d.R * 0.55 * sz, b); add(G.leg, skin, l); o.legs.push(l); });
  // tail
  const tl = o.tail = K.group(-d.L * 0.47, d.by + d.R * 0.45, 0, b);
  if (d.tail === 'donut') { K.torus(0.065, 0.035, main, 0, 0.05, 0, tl).rotation.y = Math.PI / 2; K.ball(0.03, 0.03, 0.03, d.c2, 0, 0.115, 0, tl); }
  else if (d.tail === 'whip') { const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.07, 0.07, 0), new THREE.Vector3(-0.09, 0.17, 0), new THREE.Vector3(-0.06, 0.24, 0)]), 16, 0.016, 8); const m = new THREE.Mesh(tg, main); m.castShadow = true; tl.add(m); K.ball(0.018, 0.022, 0.018, d.c2, -0.06, 0.245, 0, tl); }
  else if (d.tail === 'pom') { K.cyl(0.015, 0.14, main, -0.03, 0.06, 0, tl).rotation.z = 0.5; K.ball(0.065, 0.065, 0.06, K.fur(d.c4), -0.07, 0.15, 0, tl); }
  else K.ball(0.05, 0.045, 0.05, main, 0, 0.01, 0, tl);
  // uniform vest: gray-teal band, cream piping and the fishbone-cross mark on both sides
  const vm = K.cloth(VEST), [v0, v1] = d.vest;
  o.vest = new THREE.Mesh(bodyBand(THREE, d, v0, v1, 0.008), vm); o.vest.castShadow = true; o.chest.add(o.vest);
  [v0, v1].forEach(x => { const r = profR(x / d.L) * d.R + 0.01, p = K.torus(r, 0.006, CR, x, 0, 0, o.chest); p.rotation.y = Math.PI / 2; p.scale.set(sz, 1, 1); });
  [-1, 1].forEach(s => { const mk = K.group((v0 + v1) / 2, 0.01, s * (profR(((v0 + v1) / 2) / d.L) * d.R + 0.012) * sz, o.chest); mk.rotation.y = s > 0 ? 0 : Math.PI;
    const f = createFishbone(THREE, '#f6e7c8', 0.11); mk.add(f); [0.8, -0.8].forEach(a => K.rbox(0.07, 0.012, 0.008, 0.004, '#f6e7c8', 0, 0, 0.006, mk).rotation.z = a); });
  // sockets and breed tools
  const so = o.sockets = { tool: K.group(d.hp[0] + d.head[0] * 1.1, d.hp[1] - d.head[1] * 0.6, 0, b), headLight: K.group(0, d.head[1] * 0.95, 0, hq), backpack: K.group(-d.L * 0.05, d.by + d.R * 0.95, 0, b) };
  if (kind === 'ashou') {   // compact tape-tool backpack and a tape roll that comes out for sealing
    K.rbox(0.16, 0.1, 0.14, 0.03, K.cloth('#7d6a55'), 0, 0.03, 0, so.backpack); K.torus(0.035, 0.016, K.cloth('#f2c14e'), 0, 0.05, 0.08, so.backpack);
    o.roll = K.group(0, 0, 0, so.tool); K.torus(0.04, 0.018, K.cloth('#f2c14e'), 0, 0, 0, o.roll).rotation.y = Math.PI / 2;
    o.strip = K.rbox(1, 0.05, 0.006, 0.002, K.cloth('#f2c14e'), 0.5, 0, 0, o.roll); o.roll.visible = false;
  } else if (kind === 'bibi') {   // scent-record pouch
    const pc = K.group(0.05, d.by - 0.02, d.R * 1.05, b); K.rbox(0.1, 0.08, 0.04, 0.015, K.cloth('#7d6a55'), 0, 0, 0, pc); K.rbox(0.1, 0.03, 0.044, 0.01, K.cloth(VEST), 0, 0.03, 0, pc);
  } else if (kind === 'paopao') {   // wheeled mop bucket
    const bk = o.bucket = K.group(0.36, 0, 0.2, b), bm = K.cloth('#6fa3b0');
    K.mesh(new THREE.CylinderGeometry(0.1, 0.085, 0.16, 20), bm, 1, 1, 1, 0, 0.13, 0, bk); K.mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.01, 20), K.matte('#bfe3ea'), 1, 1, 1, 0, 0.2, 0, bk);
    [[0.07, 0.06], [-0.07, 0.06], [0.07, -0.06], [-0.07, -0.06]].forEach(q => K.cyl(0.025, 0.02, INK, q[0], 0.025, q[1], bk).rotation.x = Math.PI / 2);
    o.mop = K.group(0, 0.2, 0, bk); K.cyl(0.012, 0.6, '#9a6b42', 0, 0.2, 0, o.mop).rotation.z = 0.35;
    o.mopHead = K.group(0.2, -0.15, 0, bk); for (let i = 0; i < 7; i++) K.ball(0.025, 0.06, 0.025, '#f2efe8', 0, -0.03, (i - 3) * 0.022, o.mopHead);
  } else if (kind === 'lulu') {   // cloud fluff on the head (face stays clear) and a harness searchlight
    [[-0.02, 0.12, 0, 0.09], [0.04, 0.1, 0.06, 0.06], [0.04, 0.1, -0.06, 0.06], [-0.07, 0.07, 0, 0.07]].forEach(q => K.ball(q[3], q[3] * 0.85, q[3], K.fur(d.c4), q[0], q[1], q[2], hq));
    o.legs.forEach(l => K.ball(0.055, 0.04, 0.055, K.fur(d.c4), 0, -d.legL + 0.07, 0, l));
    const hr = K.torus(d.R * 1.02, 0.01, '#6b5a4a', d.L * 0.22, d.by, 0, b); hr.rotation.y = Math.PI / 2;
    const lp = o.lamp = K.group(d.L * 0.15, d.by + d.R + 0.03, 0, b); K.rbox(0.09, 0.07, 0.08, 0.02, K.brass(), 0, 0, 0, lp);
    K.mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 16), K.glow('#ffe6a8', 1.6), 1, 1, 1, 0.046, 0, 0, lp).rotation.z = Math.PI / 2;
    o.beam = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.9, 3.2, 16, 1, true), K.basic('#fff1c4', 0.08, true)); o.beam.rotation.z = Math.PI / 2 - 0.22; o.beam.position.set(1.56, -0.35, 0); o.beam.castShadow = false; lp.add(o.beam);
  } else if (kind === 'baba') {   // whistle on a lanyard (moves to the mouth for the alarm)
    o.whistle = K.group(d.hp[0] + 0.02, d.by + 0.02, 0, b); K.cyl(0.012, 0.05, K.brass(), 0, 0, 0, o.whistle).rotation.z = Math.PI / 2; K.ball(0.018, 0.018, 0.018, K.brass(), -0.025, 0, 0, o.whistle);
  }
  // stun stars, towel
  o.stars = K.group(0, d.head[1] * 1.3, 0, hq); for (let i = 0; i < 3; i++) { const s = K.mesh(new THREE.OctahedronGeometry(0.025), K.glow('#ffd34d', 0.8), 1, 1, 0.5, Math.cos(i * 2.1) * 0.12, 0, Math.sin(i * 2.1) * 0.12, o.stars); s.castShadow = false; }
  o.stars.visible = false;
  o.towel = createTowel(THREE); o.towel.position.set(0.02, d.head[1] * 0.75, 0); o.towel.scale.setScalar(d.head[2] / 0.19); hq.add(o.towel); o.towel.visible = false;
  o.icon = null; o.iconKind = null; o.mode = null; o.mt = 0; o.blink = 1 + Math.random() * 2; o.yaw = 0; o.earYaw = 0;
  function update(st, t, dt) {
    st = st || {}; dt = Math.min(dt || 0.016, 0.1); const ez = Math.min(1, dt * 10), mode = st.mode || 'idle';
    if (mode !== o.mode) { o.mode = mode; o.mt = 0; } o.mt += dt;
    const mv = st.moving ? 1 : 0, run = st.run && mv ? 1 : 0, f = (run ? 14 : 9) * (d.legL < 0.2 ? 1.3 : 1), sw = Math.sin(t * f) * (run ? 0.7 : 0.45) * mv;
    o.legs[0].rotation.z = sw; o.legs[3].rotation.z = sw; o.legs[1].rotation.z = -sw; o.legs[2].rotation.z = -sw;
    let y = Math.abs(Math.sin(t * f)) * 0.02 * mv + Math.sin(t * 2) * 0.004, pitch = 0, hz = 0, hx = 0, ls = 1, earBack = run ? 0.5 : 0;
    if (mode === 'sleep') { y = -d.legL * 0.75; ls = 0.25; hz = -0.2; }
    else if (mode === 'suspicious') { hx = o.mt > 0.25 ? 0.28 : 0; earBack = -0.25; }          // ears perk first, then the confused head tilt
    else if (mode === 'sniff') { hz = -0.35; pitch = -0.08; }
    else if (mode === 'stun') { hx = Math.sin(t * 5) * 0.2; y -= 0.02; }
    else if (mode === 'recover') { hx = Math.sin(t * 25) * 0.08 * Math.max(0, 1 - o.mt * 2); }
    else if (mode === 'wipe') { pitch = -0.15; hz = -0.15; }
    b.position.y += (y - b.position.y) * ez; b.rotation.z += (pitch - b.rotation.z) * ez;
    o.legs.forEach(l => { l.scale.y += (ls - l.scale.y) * ez; });
    // head turn: ears lead, head follows
    const ly = st.lookYaw || 0; o.earYaw += (ly - o.earYaw) * Math.min(1, dt * 14); o.yaw += (ly - o.yaw) * Math.min(1, dt * (o.mt > 0.2 || mode !== 'suspicious' ? 5 : 0));
    o.headTurn.rotation.set(hx, o.yaw, 0); h.rotation.z += (hz - h.rotation.z) * ez;
    o.ears.forEach((e, i) => { e.rotation.y = -(i ? 1 : -1) * 0.2 * (d.ear === 'short' || d.ear === 'giant' ? 1 : 0) + (o.earYaw - o.yaw) * 0.8; e.rotation.z += ((earBack + (mode === 'sniff' && d.ear === 'drop' ? Math.sin(t * 6 - 0.8) * 0.15 : 0)) - e.rotation.z) * ez; });
    if (mode === 'sniff') o.nose.scale.x = d.nose[0] * (1 + Math.max(0, Math.sin(t * 22)) * 0.25); else o.nose.scale.x = d.nose[0];
    // face
    o.blink -= dt; if (o.blink < -0.12) o.blink = 2 + Math.random() * 3;
    const shut = mode === 'sleep' || mode === 'stun' || o.blink < 0; o.eyes.forEach(e => { e.visible = !shut; }); o.closed.visible = shut;
    const squeeze = mode === 'tape' ? 1 : mode === 'suspicious' ? 0.5 : 0;
    [-1, 1].forEach(s => { const br = o['brow' + s]; if (br) br.rotation.x = -s * 0.45 * squeeze; });
    const open = !!(mode === 'stun' || (mode === 'alarm' && (st.alarm || 0) > 0.6) || (run && Math.sin(t * 7) > 0)); o.mouthOpen.visible = open; o.mouth.visible = !open;
    o.tail.rotation.x = Math.sin(t * (mv ? 12 : mode === 'suspicious' ? 0 : 4)) * 0.3;
    // tools
    if (o.roll) { const k = mode === 'tape' ? st.tape || 0 : 0; o.roll.visible = mode === 'tape'; o.strip.scale.x = 0.001 + sstep(0.3, 0.8, k) * 0.35; o.strip.position.x = o.strip.scale.x / 2;
      o.legs[0].rotation.z = mode === 'tape' ? -0.6 - sstep(0.8, 1, k) * 0.5 : o.legs[0].rotation.z; }
    if (o.mopHead) o.mopHead.position.z = mode === 'wipe' ? Math.sin(t * 9) * 0.08 : 0;
    if (o.beam) o.beam.visible = mode !== 'sleep' && mode !== 'stun';
    if (o.lamp) o.lamp.rotation.y = o.yaw;
    if (o.whistle) { const a = mode === 'alarm' ? st.alarm || 0 : 0; o.chest.scale.setScalar(1 + sstep(0, 0.6, a) * 0.12 * (1 - sstep(0.6, 0.7, a)));
      o.whistle.position.set(d.hp[0] + 0.02 + sstep(0.6, 0.7, a) * (d.head[0] + d.muz[0]), d.by + 0.02 + sstep(0.6, 0.7, a) * (d.hp[1] - d.by - d.head[1] * 0.4), 0); }
    o.stars.visible = mode === 'stun'; o.stars.rotation.y = t * 4; o.towel.visible = !!st.towel;
    const ik = st.icon || (mode === 'sleep' ? 'z' : mode === 'recover' ? 'shield' : null);
    if (ik !== o.iconKind) { if (o.icon) root.remove(o.icon); o.icon = ik ? K.icon(ik) : null; if (o.icon) root.add(o.icon); o.iconKind = ik; }
    if (o.icon) o.icon.position.set(0, d.hp[1] + d.head[1] * 2.2 + Math.sin(t * 4) * 0.03, d.hp[0]);
  }
  return { root, parts: o, update };
}
```
````
