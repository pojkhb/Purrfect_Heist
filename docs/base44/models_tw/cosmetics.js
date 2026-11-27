/* Purrfect Heist: Midnight Bites of Taiwan — models part 19: cosmetics.js — Miru's Closet (original designs, purely cosmetic).
   Hats, back items, face items and kerchief colours that dress the Miru model from miro.js. They ride on the head and the body, so they follow
   every pose and the Tiny / Giant scale, and they hide by themselves in the Liquid and Shadow forms. No gameplay effect, no hitbox change.

   CLOSET = { hat: [...], back: [...], face: [...], scarf: [...] }, each entry { id, name } (scarf entries also have a colour).
   DEFAULT_LOOK = { hat: 'none', back: 'none', face: 'none', scarf: 'teal' }
   dressMiro(THREE, miro, look) -> { look, set(look), update(time, state) }
     miro is what createMiro(THREE) returned. Call update(t, state) every frame with the same state you pass to miro.update
     (only state.moving and state.run are read: wings flap faster and the cape flutters while moving).
   Every name is English (it shows in the Closet menu).
*/
import { kit } from './kit.js';

export const CLOSET = {
  hat: [
    { id: 'none', name: 'No Hat' }, { id: 'bamboo', name: 'Bamboo Hat' }, { id: 'bao', name: 'Bao Bun' }, { id: 'boba', name: 'Bubble Tea' },
    { id: 'lantern', name: 'Lantern Cap' }, { id: 'lotus', name: 'Lotus Crown' }, { id: 'crown', name: 'Paper Crown' }, { id: 'chef', name: 'Chef Hat' }
  ],
  back: [
    { id: 'none', name: 'Nothing' }, { id: 'wings', name: 'Feather Wings' }, { id: 'bat', name: 'Bat Wings' }, { id: 'cape', name: 'Hero Cape' },
    { id: 'pack', name: 'Snack Backpack' }
  ],
  face: [{ id: 'none', name: 'Nothing' }, { id: 'mask', name: 'Thief Mask' }, { id: 'shades', name: 'Sunglasses' }, { id: 'round', name: 'Round Glasses' }],
  scarf: [
    { id: 'teal', name: 'Night Teal', color: '#1F6B66' }, { id: 'red', name: 'Lantern Red', color: '#B8322E' }, { id: 'mango', name: 'Mango Yellow', color: '#D9A43A' },
    { id: 'pink', name: 'Lotus Pink', color: '#D97A9A' }, { id: 'blue', name: 'Midnight Blue', color: '#2F4A6B' }, { id: 'taro', name: 'Taro Purple', color: '#6E4A8E' },
    { id: 'green', name: 'Tea Green', color: '#4F8A4C' }
  ]
};
export const DEFAULT_LOOK = { hat: 'none', back: 'none', face: 'none', scarf: 'teal' };

// ---- the items. Head items are built in head space (+X = forward, +Y = up, the skull top is about y 0.115);
//      back items in body space (the back line is about y 0.35, the neck at x 0.15, the rump at x -0.25) ----
const HATS = {
  bamboo(K, g) { const straw = K.matte('#d8b468'), dark = K.matte('#a9823f'), r = K.group(0, 0, 0, g); r.rotation.z = 0.1;
    K.cone(0.165, 0.075, straw, 0, 0.158, 0, r); K.torus(0.163, 0.006, dark, 0, 0.121, 0, r).rotation.x = Math.PI / 2;
    [[0.11, 0.137], [0.06, 0.163]].forEach(([R, y]) => { K.torus(R, 0.0035, dark, 0, y, 0, r).rotation.x = Math.PI / 2; });
    K.ball(0.012, 0.01, 0.012, dark, 0, 0.197, 0, r); },
  bao(K, g) { const dough = K.matte('#f6ecd8', { roughness: 0.9 }), r = K.group(-0.005, 0, 0, g);
    K.ball(0.072, 0.048, 0.072, dough, 0, 0.13, 0, r);
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2, p = K.group(0, 0.165, 0, r); p.rotation.y = a; K.tuft(dough, 0.04, 0.016, 0.014, 0.004, 0, 0, -1.05, p); }
    K.ball(0.014, 0.012, 0.014, dough, 0, 0.18, 0, r); K.ball(0.008, 0.004, 0.008, '#d9503f', 0.03, 0.172, 0, r); },
  boba(K, g) { const THREE = K.THREE, r = K.group(-0.01, 0.112, 0, g); r.rotation.x = 0.14;
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.036, 0.095, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#f4ead8', transparent: true, opacity: 0.45, roughness: 0.2, side: THREE.DoubleSide, depthWrite: false }));
    cup.position.y = 0.05; r.add(cup);
    K.mesh(new THREE.CylinderGeometry(0.042, 0.034, 0.075, 24), '#c48a52', 1, 1, 1, 0, 0.04, 0, r);                        // milk tea
    for (let i = 0; i < 7; i++) { const a = i * 2.4; K.ball(0.011, 0.011, 0.011, '#2e2024', Math.cos(a) * 0.022, 0.013 + (i % 2) * 0.012, Math.sin(a) * 0.022, r); }
    K.ball(0.048, 0.016, 0.048, '#fbf6ec', 0, 0.098, 0, r);                                                                  // sealed lid
    const st = K.cyl(0.0075, 0.1, '#e8604c', 0.012, 0.14, 0.006, r); st.rotation.z = -0.25; },
  lantern(K, g) { const red = K.glow('#e2483a', 0.55), gold = K.brass('#e8c25a'), r = K.group(-0.005, 0, 0, g);
    K.cyl(0.03, 0.012, gold, 0, 0.122, 0, r); K.ball(0.058, 0.05, 0.058, red, 0, 0.17, 0, r); K.cyl(0.03, 0.012, gold, 0, 0.218, 0, r);
    [-0.02, 0.02].forEach(dy => { K.torus(0.056 - Math.abs(dy) * 0.6, 0.0025, gold, 0, 0.17 + dy, 0, r).rotation.x = Math.PI / 2; });
    K.cyl(0.002, 0.03, gold, 0, 0.237, 0, r); K.ball(0.007, 0.007, 0.007, gold, 0, 0.253, 0, r);
    const ts = K.group(0, 0.17, 0.058, r); K.cyl(0.002, 0.03, '#f2c14e', 0, -0.015, 0.004, ts); K.cone(0.009, 0.035, '#f2c14e', 0, -0.045, 0.004, ts).rotation.x = Math.PI; },
  lotus(K, g) { const pink = K.matte('#ef9fb6'), pale = K.matte('#f8d3dc'), r = K.group(-0.01, 0.1, 0, g);
    for (let i = 0; i < 9; i++) { const p = K.group(0, 0, 0, r); p.rotation.y = i / 9 * Math.PI * 2; K.mesh(K.G.tuft, pink, 0.032, 0.075, 0.014, 0.052, 0.04, 0, p).rotation.z = -0.5; }
    for (let i = 0; i < 6; i++) { const p = K.group(0, 0, 0, r); p.rotation.y = (i + 0.5) / 6 * Math.PI * 2; K.mesh(K.G.tuft, pale, 0.024, 0.055, 0.012, 0.028, 0.045, 0, p).rotation.z = -0.25; }
    K.ball(0.02, 0.012, 0.02, '#f2c14e', 0, 0.05, 0, r); },
  crown(K, g) { const gold = K.brass('#e8c25a', { roughness: 0.35 }), r = K.group(-0.01, 0, 0, g); r.rotation.x = 0.12;
    K.mesh(new K.THREE.CylinderGeometry(0.06, 0.064, 0.034, 28, 1, true), gold, 1, 1, 1, 0, 0.13, 0, r).material.side = K.THREE.DoubleSide;
    for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; K.cone(0.016, 0.036, gold, Math.cos(a) * 0.059, 0.164, Math.sin(a) * 0.059, r); K.ball(0.006, 0.006, 0.006, gold, Math.cos(a) * 0.059, 0.183, Math.sin(a) * 0.059, r); }
    [['#d9503f', 0], ['#5F9C8E', 0.9], ['#5F9C8E', -0.9]].forEach(([c, a]) => K.ball(0.008, 0.008, 0.005, K.glow(c, 0.3), Math.cos(a) * 0.065, 0.13, Math.sin(a) * 0.065, r)); },
  chef(K, g) { const w = K.matte('#f7f3ea', { roughness: 0.95 }), r = K.group(-0.012, 0, 0, g); r.rotation.x = 0.16;
    K.cyl(0.056, 0.05, w, 0, 0.138, 0, r);
    [[0.026, 0.026], [-0.026, 0.026], [0.026, -0.026], [-0.026, -0.026]].forEach(([x, z]) => K.ball(0.04, 0.034, 0.04, w, x, 0.19, z, r)); K.ball(0.046, 0.04, 0.046, w, 0, 0.205, 0, r); }
};
const FACES = {
  mask(K, g) { const ink = K.matte('#241c22', { roughness: 0.6 });
    [-1, 1].forEach(s => { const e = K.group(0.098, -0.012, s * 0.054, g); e.rotation.y = -s * 0.42 + Math.PI / 2; K.torus(0.029, 0.013, ink, 0, 0, 0, e).scale.set(1, 1.1, 0.8);
      const tip = K.cone(0.014, 0.05, ink, s * 0.042, 0.012, -0.004, e); tip.rotation.z = -s * 1.2; tip.scale.z *= 0.5; });
    K.rbox(0.02, 0.026, 0.05, 0.008, ink, 0.12, -0.004, 0, g);
    [-1, 1].forEach(s => { K.tuft(ink, 0.07, 0.013, -0.125, 0.005, s * 0.035, s * 0.6, 1.95, g); }); },
  shades(K, g) { const fr = K.matte('#241c22', { roughness: 0.4 }), lens = K.matte('#1c2a3a', { roughness: 0.15, metalness: 0.3 });
    [-1, 1].forEach(s => { const e = K.group(0.132, -0.006, s * 0.05, g); e.rotation.y = Math.PI / 2 - s * 0.18; K.rbox(0.058, 0.04, 0.008, 0.012, lens, 0, 0, 0, e); K.rbox(0.064, 0.008, 0.01, 0.003, fr, 0, 0.02, 0, e);
      const arm = K.rbox(0.1, 0.006, 0.006, 0.002, fr, 0.08, 0.008, s * 0.084, g); arm.rotation.y = s * 0.2; });
    K.rbox(0.008, 0.006, 0.03, 0.002, fr, 0.136, 0.008, 0, g); },
  round(K, g) { const gold = K.brass('#c9a24a', { roughness: 0.3 }), glass = new K.THREE.MeshStandardMaterial({ color: '#dff3f0', transparent: true, opacity: 0.25, roughness: 0.05, depthWrite: false });
    [-1, 1].forEach(s => { const e = K.group(0.13, -0.006, s * 0.05, g); e.rotation.y = Math.PI / 2 - s * 0.18; K.torus(0.025, 0.0035, gold, 0, 0, 0, e);
      const gl = new K.THREE.Mesh(K.G.circle, glass); gl.scale.set(0.024, 0.024, 1); e.add(gl);
      const arm = K.rbox(0.1, 0.005, 0.005, 0.002, gold, 0.08, 0.004, s * 0.082, g); arm.rotation.y = s * 0.2; });
    K.torus(0.012, 0.003, gold, 0.136, 0.004, 0, g, Math.PI).rotation.y = Math.PI / 2; }
};
// wings: each side is a group at the shoulder; local +Y is the wing's span, feathers fan backwards (-X)
function wingPair(K, g, build) { const ws = [];
  [-1, 1].forEach(s => { const w = K.group(-0.01, 0.35, s * 0.055, g); w.rotation.set(s * 0.6, 0, 0.3); build(w); ws.push([w, s]); });
  return ws; }
const BACKS = {
  wings(K, g) { const f = K.matte('#fbf7ef', { roughness: 0.9 }), f2 = K.matte('#efe7d8', { roughness: 0.9 });
    return { wings: wingPair(K, g, p => { [[0.22, 0.15], [0.2, 0.45], [0.17, 0.75], [0.14, 1.05], [0.1, 1.35]].forEach(([L, a], i) => {
      const m = K.mesh(K.G.tuft, i % 2 ? f2 : f, 0.075, L, 0.02, -Math.sin(a) * L * 0.45, Math.cos(a) * L * 0.45, 0, p); m.rotation.z = a; });
      K.ball(0.03, 0.04, 0.02, f, 0, 0.02, 0, p); }) }; },
  bat(K, g) { const THREE = K.THREE, mem = new THREE.MeshStandardMaterial({ color: '#3b2f4a', roughness: 0.7, side: THREE.DoubleSide }), bone = K.matte('#2a2134');
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-0.01, 0.17); sh.quadraticCurveTo(-0.05, 0.12, -0.075, 0.15); sh.quadraticCurveTo(-0.1, 0.09, -0.13, 0.11);
    sh.quadraticCurveTo(-0.14, 0.05, -0.17, 0.045); sh.quadraticCurveTo(-0.1, 0.0, -0.06, -0.01); sh.lineTo(0, 0);
    const geo = new THREE.ShapeGeometry(sh, 8);
    return { wings: wingPair(K, g, p => { const m = new THREE.Mesh(geo, mem); m.castShadow = true; p.add(m);
      [[-0.01, 0.17], [-0.075, 0.15], [-0.13, 0.11]].forEach(([x, y]) => { const b = K.cyl(0.004, Math.hypot(x, y), bone, x / 2, y / 2, 0, p); b.rotation.z = Math.atan2(-x, y); });
      K.cone(0.008, 0.02, bone, -0.01, 0.18, 0, p); }) }; },
  cape(K, g) { const THREE = K.THREE, NU = 6, NV = 9, geo = new THREE.PlaneGeometry(1, 1, NU, NV);
    const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#c93a32', roughness: 0.85, side: THREE.DoubleSide })); m.castShadow = true; m.frustumCulled = false; g.add(m);
    K.ball(0.014, 0.014, 0.014, K.brass('#e8c25a'), 0.16, 0.37, 0, g);
    const P = geo.attributes.position, U = [], V = []; for (let i = 0; i < P.count; i++) { U.push(P.getX(i) * 2); V.push(0.5 - P.getY(i)); }
    const shape = (t, flow) => { for (let i = 0; i < P.count; i++) {   // wraps the back like a half tube, hangs off the rump
      const u = U[i], v = V[i], R = 0.124 + 0.035 * v, ph = u * (0.95 + 0.45 * v), wv = Math.sin(t * 9 - v * 6) * flow * v;
      let x = 0.15 - v * 0.44, y = 0.245 + R * Math.cos(ph); const z = R * Math.sin(ph) * (1 + wv * 0.08);
      y -= Math.max(0, -0.2 - x) * 1.6 * (1 - flow * 0.6); y += flow * v * v * 0.07 + wv * 0.02; x -= flow * v * v * 0.02; P.setXYZ(i, x, y, z); }
      P.needsUpdate = true; geo.computeVertexNormals(); };
    shape(0, 0); return { cape: shape }; },
  pack(K, g) { const r = K.group(-0.06, 0.395, 0, g), body = '#e2a93b', dark = '#b27a22';
    K.rbox(0.13, 0.085, 0.13, 0.03, body, 0, 0, 0, r); K.rbox(0.135, 0.03, 0.135, 0.012, dark, 0.004, 0.035, 0, r);
    K.rbox(0.05, 0.05, 0.08, 0.015, '#f2c97a', -0.066, -0.005, 0, r);
    K.ball(0.016, 0.016, 0.004, K.glow('#c48a52', 0.15), -0.092, 0.0, 0, r); K.ball(0.005, 0.005, 0.002, '#2e2024', -0.095, -0.006, 0.004, r);
    K.rbox(0.02, 0.012, 0.15, 0.005, dark, 0.07, -0.04, 0, r); }
};

export function dressMiro(THREE, miro, look) {
  const K = kit(THREE), P = miro.parts, head = P.head, body = P.kerchief.parent, made = { hat: {}, back: {}, face: {} };
  let scarfMat = null; P.kerchief.traverse(m => { if (!scarfMat && m.isMesh && m.material && m.material.color && m.material.color.getHexString() === '1f6b66') scarfMat = m.material; });
  const cur = Object.assign({}, DEFAULT_LOOK);
  const get = (slot, id) => { if (id === 'none') return null; if (made[slot][id]) return made[slot][id];
    const lib = slot === 'hat' ? HATS : slot === 'face' ? FACES : BACKS; if (!lib[id]) return null;
    const g = K.group(0, 0, 0, slot === 'back' ? body : head), extra = lib[id](K, g) || {}; g.traverse(m => { if (m.isMesh) m.receiveShadow = true; });
    return (made[slot][id] = Object.assign({ g }, extra)); };
  function set(l) {
    Object.assign(cur, l || {});
    ['hat', 'back', 'face'].forEach(slot => { const ok = CLOSET[slot].some(e => e.id === cur[slot]); if (!ok) cur[slot] = 'none';
      Object.entries(made[slot]).forEach(([id, it]) => { it.g.visible = id === cur[slot]; }); const it = get(slot, cur[slot]); if (it) it.g.visible = true; });
    const sc = CLOSET.scarf.find(e => e.id === cur.scarf) || CLOSET.scarf[0]; cur.scarf = sc.id; if (scarfMat) scarfMat.color.set(sc.color);
    return cur;
  }
  let flow = 0;
  function update(t, st) {
    st = st || {}; const mv = st.moving ? (st.run ? 1 : 0.6) : 0; flow += (mv - flow) * 0.1;
    const b = made.back[cur.back]; if (!b || !b.g.visible) return;
    if (b.wings) { const fl = mv ? Math.sin(t * (st.run ? 16 : 10)) * 0.35 : Math.sin(t * 2.2) * 0.07;
      b.wings.forEach(([w, s]) => { w.rotation.set(s * (0.6 + fl), 0, 0.3); }); }
    if (b.cape) b.cape(t, 0.15 + flow);
  }
  set(look);
  return { look: cur, set, update };
}
