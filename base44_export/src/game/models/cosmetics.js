/* Purrfect Heist: Midnight Bites of Taiwan — models part 19: cosmetics.js — Miru's Closet (original designs, purely cosmetic).
   Hats, back items, face items and kerchief colours that dress the Miru model from miro.js. They ride on the head and the body, so they follow
   every pose and the Tiny / Giant scale, and they hide by themselves in the Liquid and Shadow forms. No gameplay effect, no hitbox change.

   CLOSET = { outfit: [...], hat: [...], back: [...], face: [...], scarf: [...] }, each entry { id, name } (scarf entries also have a colour).
   DEFAULT_LOOK = { outfit: 'none', hat: 'none', back: 'none', face: 'none', scarf: 'teal' }
   Outfits are early-1900s Taiwan styles: stand-collar jackets with frog buttons in soft jacquard, and a wanderer's robe
   with an embroidered red mantle and leather bracers. They are shells that follow the body, so they bend with every pose.
   dressMiro(THREE, miro, look) -> { look, set(look), update(time, state) }
     miro is what createMiro(THREE) returned. Call update(t, state) every frame with the same state you pass to miro.update
     (only state.moving and state.run are read: wings flap faster and the cape flutters while moving).
   Every name is English (it shows in the Closet menu).
*/
import { kit, sstep } from './kit.js';

export const CLOSET = {
  outfit: [
    { id: 'none', name: 'No Outfit' }, { id: 'jacketPink', name: 'Peony Jacket' }, { id: 'jacketWhite', name: 'Pearl Jacket' },
    { id: 'jacketMint', name: 'Mint Jacket' }, { id: 'jacketPeach', name: 'Apricot Jacket' }, { id: 'wanderer', name: 'Wanderer Robe' }
  ],
  hat: [
    { id: 'none', name: 'No Hat' }, { id: 'bamboo', name: 'Bamboo Hat' }, { id: 'bao', name: 'Bao Bun' }, { id: 'boba', name: 'Bubble Tea' },
    { id: 'lantern', name: 'Lantern Cap' }, { id: 'lotus', name: 'Lotus Crown' }, { id: 'crown', name: 'Paper Crown' }, { id: 'chef', name: 'Chef Hat' },
    { id: 'pearl', name: 'Pearl Blossom Pin' }
  ],
  back: [
    { id: 'none', name: 'Nothing' }, { id: 'wings', name: 'Feather Wings' }, { id: 'bat', name: 'Bat Wings' }, { id: 'cape', name: 'Hero Cape' },
    { id: 'pack', name: 'Snack Backpack' }, { id: 'umbrella', name: 'Paper Umbrella' }
  ],
  face: [{ id: 'none', name: 'Nothing' }, { id: 'mask', name: 'Thief Mask' }, { id: 'shades', name: 'Sunglasses' }, { id: 'round', name: 'Round Glasses' },
    { id: 'fan', name: 'Folding Fan' }],
  scarf: [
    { id: 'teal', name: 'Night Teal', color: '#1F6B66' }, { id: 'red', name: 'Lantern Red', color: '#B8322E' }, { id: 'mango', name: 'Mango Yellow', color: '#D9A43A' },
    { id: 'pink', name: 'Lotus Pink', color: '#D97A9A' }, { id: 'blue', name: 'Midnight Blue', color: '#2F4A6B' }, { id: 'taro', name: 'Taro Purple', color: '#6E4A8E' },
    { id: 'green', name: 'Tea Green', color: '#4F8A4C' }
  ]
};
export const DEFAULT_LOOK = { outfit: 'none', hat: 'none', back: 'none', face: 'none', scarf: 'teal' };

// ---- painted cloth and paper (canvas textures, made once) ----
const TEX = new WeakMap();
function paint(K, key, w, h, draw, rep) {
  if (typeof document === 'undefined') return null;
  let c = TEX.get(K.THREE); if (!c) TEX.set(K.THREE, c = {}); if (c[key]) return c[key];
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new K.THREE.CanvasTexture(cv); if (K.THREE.SRGBColorSpace) t.colorSpace = K.THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = K.THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); t.anisotropy = 4; return (c[key] = t);
}
// soft jacquard: a pale ground with tonal rosettes and leafy scrolls
function jacquard(K, base, motif) {
  return paint(K, 'jq' + base, 256, 256, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h); x.strokeStyle = motif; x.fillStyle = motif; x.lineWidth = 3; x.globalAlpha = 0.85;
    [[64, 64], [192, 192], [192, 64], [64, 192]].forEach(([cx, cy], i) => {
      if (i < 2) { for (let p = 0; p < 6; p++) { const a = (p / 6) * Math.PI * 2; x.beginPath(); x.ellipse(cx + Math.cos(a) * 14, cy + Math.sin(a) * 14, 11, 6, a, 0, 7); x.fill(); } x.beginPath(); x.arc(cx, cy, 6, 0, 7); x.fill(); }
      else { x.beginPath(); x.arc(cx, cy, 20, 0.3, 2.6); x.stroke(); x.beginPath(); x.arc(cx, cy, 20, 3.4, 5.8); x.stroke(); x.beginPath(); x.ellipse(cx + 18, cy - 10, 8, 4, 0.6, 0, 7); x.fill(); }
    });
  }, [5, 3]);
}
// the wanderer's mantle: red with gold scrolls and a dark border band
function mantleTex(K) {
  return paint(K, 'mantle', 256, 128, (x, w, h) => {
    x.fillStyle = '#9c2a22'; x.fillRect(0, 0, w, h); x.fillStyle = '#5a1712'; x.fillRect(0, h - 22, w, 22);
    x.strokeStyle = '#e0b25a'; x.lineWidth = 3;
    for (let i = 0; i < 4; i++) { const cx = 32 + i * 64; x.beginPath(); x.arc(cx, 52, 18, Math.PI, 0); x.stroke(); x.beginPath(); x.arc(cx, 52, 9, 0, Math.PI); x.stroke(); x.beginPath(); x.arc(cx, 52, 3, 0, 7); x.fillStyle = '#e0b25a'; x.fill(); }
    x.lineWidth = 2; x.beginPath(); x.moveTo(0, h - 26); x.lineTo(w, h - 26); x.stroke();
  }, [3, 1]);
}
function umbrellaTex(K) {
  return paint(K, 'umbrella', 512, 256, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#f6e3d3'); g.addColorStop(1, '#efc9c9'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    x.strokeStyle = '#5b3a2e'; x.lineWidth = 5; x.lineCap = 'round';
    [[20, 200, 180, 120, 300, 150], [260, 230, 380, 140, 500, 120]].forEach(([a, b, c, d, e, f]) => { x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(c, d, e, f); x.stroke(); });
    for (let i = 0; i < 26; i++) { const px = 40 + ((i * 97) % 460), py = 110 + ((i * 53) % 110); x.fillStyle = i % 3 ? '#e57d93' : '#f7b1c0';
      for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; x.beginPath(); x.arc(px + Math.cos(a) * 6, py + Math.sin(a) * 6, 5, 0, 7); x.fill(); } x.fillStyle = '#f4d35e'; x.beginPath(); x.arc(px, py, 3, 0, 7); x.fill(); }
    x.strokeStyle = 'rgba(120,80,60,0.35)'; x.lineWidth = 2; for (let i = 0; i < 16; i++) { const u = (i / 16) * w; x.beginPath(); x.moveTo(u, 0); x.lineTo(u, h); x.stroke(); }
  });
}
function fanTex(K) {
  return paint(K, 'fan', 256, 256, (x, w, h) => {
    x.fillStyle = '#f7f1e3'; x.fillRect(0, 0, w, h);
    x.fillStyle = 'rgba(70,90,110,0.5)'; x.beginPath(); x.moveTo(0, 200); x.quadraticCurveTo(70, 120, 130, 190); x.quadraticCurveTo(180, 140, 256, 200); x.lineTo(256, 256); x.lineTo(0, 256); x.fill();
    x.strokeStyle = '#4a3328'; x.lineWidth = 4; x.beginPath(); x.moveTo(30, 60); x.quadraticCurveTo(120, 90, 210, 50); x.stroke();
    [[80, 74], [140, 78], [190, 58]].forEach(([px, py]) => { x.fillStyle = '#d9506a'; for (let p = 0; p < 5; p++) { const a = (p / 5) * 6.28; x.beginPath(); x.arc(px + Math.cos(a) * 7, py + Math.sin(a) * 7, 6, 0, 7); x.fill(); } });
  });
}

// ---- outfits: shells that follow the body. The body is a lathe along +X (x 0.19 chest .. -0.26 rump) whose axis bends up at the neck ----
const axisY = (x) => Math.max(0, x - 0.05) ** 2 * 2.0;
// a copy of the body pushed out by `grow` where keep(x, angle) says so, and hidden inside the body everywhere else
function shell(K, P, mat, grow, keep) {
  const src = P.bodyMesh, geo = src.geometry.clone(), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i), cy = axisY(x), ry = y - cy, ang = Math.atan2(z, ry), w = keep(x, ang);
    const f = 0.8 + (1 + grow - 0.8) * w; pos.setXYZ(i, x * (w > 0.5 ? 1 + grow * 0.3 : 1), cy + ry * f, z * f);
  }
  geo.computeVertexNormals();
  const m = new K.THREE.Mesh(geo, mat); m.position.copy(src.position); m.scale.copy(src.scale); m.castShadow = true; m.receiveShadow = true; return m;
}
// where on the outfit surface a spot is (body space): the shell vertex nearest the wanted x and angle
function spot(K, mesh, x, ang) {
  const pos = mesh.geometry.attributes.position, v = new K.THREE.Vector3(); let best = Infinity, out = null;
  for (let i = 0; i < pos.count; i++) { const px = pos.getX(i), py = pos.getY(i), pz = pos.getZ(i), a = Math.atan2(pz, py - axisY(px)), d = Math.abs(px - x) * 6 + Math.abs(a - ang);
    if (d < best) { best = d; out = [px, py, pz]; } }
  v.set(out[0], out[1], out[2]).multiply(mesh.scale).add(mesh.position); return v;
}
function frog(K, g, p, mat) {   // a frog button: a knot between two looped cords
  const r = K.group(p.x, p.y, p.z, g), out = new K.THREE.Vector3(0, p.y - 0.235 - axisY(p.x), p.z).normalize();   // faces out from the body's axis
  r.quaternion.setFromUnitVectors(new K.THREE.Vector3(0, 0, 1), out);
  K.ball(0.007, 0.007, 0.007, mat, 0, 0, 0.002, r); [-1, 1].forEach(s => { K.ball(0.014, 0.004, 0.004, mat, s * 0.014, 0, 0, r); K.torus(0.006, 0.0022, mat, s * 0.027, 0, 0, r); });
}
function jacket(base, motif, trim) {
  return (K, g, P) => {
    const cloth = new K.THREE.MeshStandardMaterial({ color: '#ffffff', map: jacquard(K, base, motif), roughness: 0.75, metalness: 0.02 }), tm = K.matte(trim, { roughness: 0.6 });
    const body = shell(K, P, cloth, 0.075, (x) => sstep(-0.17, -0.12, x));
    g.add(body);
    // stand collar at the neck, piped
    const nk = K.group(0.17, 0.29, 0, g); nk.rotation.z = -0.3;
    const col = K.mesh(new K.THREE.CylinderGeometry(0.069, 0.077, 0.05, 28, 1, true), cloth, 1, 1, 1, 0, 0.012, 0, nk); col.material = cloth.clone(); col.material.side = K.THREE.DoubleSide;
    K.torus(0.069, 0.0045, tm, 0, 0.037, 0, nk).rotation.x = Math.PI / 2;
    // frog buttons down the right-side opening, and a piped hem
    [[0.165, 0.9], [0.13, 1.25], [0.085, 1.55]].forEach(([x, a]) => frog(K, g, spot(K, body, x, a), tm));
    const hem = K.group(-0.13, 0.235, 0, g); K.torus(0.118, 0.005, tm, 0, 0, 0, hem).scale.set(1, 0.9, 0.95); hem.rotation.y = Math.PI / 2;
    // three-quarter sleeves on the front legs, with a cuff
    const sleeves = [0, 1].map(i => { const s = K.group(0, -0.005, 0, P.legs[i]); K.mesh(new K.THREE.CylinderGeometry(0.041, 0.048, 0.085, 18, 1, true), cloth, 1, 1, 1, 0, 0, 0, s);
      K.torus(0.047, 0.005, tm, 0, -0.042, 0, s).rotation.x = Math.PI / 2; return s; });
    return { parts: sleeves };
  };
}
const OUTFITS = {
  jacketPink: jacket('#f2c6d2', '#e3a3b6', '#b5566f'),
  jacketWhite: jacket('#f4efe6', '#ded4c4', '#7d6a55'),
  jacketMint: jacket('#cfe8e1', '#afd3c9', '#3f7f78'),
  jacketPeach: jacket('#f2d6c3', '#e2bb9f', '#a0603f'),
  // a wanderer's long robe: dark cloth to the rump, a red embroidered mantle over the shoulders with brass studs, leather bracers
  wanderer(K, g, P) {
    const robe = K.matte('#3a2a22', { roughness: 0.85 }), leather = K.matte('#6b4528', { roughness: 0.7 }), brass = K.brass('#c99a45', { roughness: 0.35 });
    const body = shell(K, P, robe, 0.07, (x) => sstep(-0.27, -0.24, x)); g.add(body);
    const man = new K.THREE.MeshStandardMaterial({ color: '#ffffff', map: mantleTex(K), roughness: 0.7 });
    const mantle = shell(K, P, man, 0.13, (x, a) => sstep(-0.02, 0.04, x) * (1 - sstep(1.45, 1.75, Math.abs(a)))); g.add(mantle);
    [[0.05, 1.3], [0.05, -1.3], [0.1, 1.2], [0.1, -1.2], [0.16, 0.9], [0.16, -0.9]].forEach(([x, a]) => { const p = spot(K, mantle, x, a); K.ball(0.008, 0.008, 0.008, brass, p.x, p.y, p.z, g); });
    const nk = K.group(0.17, 0.29, 0, g); nk.rotation.z = -0.3;
    K.mesh(new K.THREE.CylinderGeometry(0.07, 0.079, 0.045, 28, 1, true), man, 1, 1, 1, 0, 0.012, 0, nk).material = man;
    const parts = [0, 1].map(i => { const s = K.group(0, -0.085, 0, P.legs[i]); K.cyl(0.037, 0.06, leather, 0, 0, 0, s); K.torus(0.038, 0.004, brass, 0, 0.012, 0, s).rotation.x = Math.PI / 2;
      K.rbox(0.012, 0.014, 0.006, 0.002, brass, 0.036, -0.005, 0, s); return s; });
    return { parts };
  }
};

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
  // pearls and a little peony by the right ear
  pearl(K, g) { const pearl = K.matte('#fbf7ef', { roughness: 0.25, metalness: 0.15 }), pet = K.matte('#e98aa3', { roughness: 0.8 }), r = K.group(-0.005, 0.07, 0.088, g);
    for (let p = 0; p < 5; p++) { const a = (p / 5) * Math.PI * 2; K.ball(0.012, 0.009, 0.006, pet, Math.cos(a) * 0.011, Math.sin(a) * 0.011, 0.006, r); }
    K.ball(0.007, 0.007, 0.007, K.glow('#f6d36b', 0.1), 0, 0, 0.011, r);
    [[0.018, -0.012], [0.026, -0.026], [0.03, -0.042]].forEach(([x, y], i) => K.ball(0.0065 - i * 0.001, 0.0065 - i * 0.001, 0.0065 - i * 0.001, pearl, x, y, 0.012, r));
    [[-0.018, 0.012], [-0.026, 0.02]].forEach(([x, y]) => K.ball(0.006, 0.006, 0.006, pearl, x, y, 0.006, r)); },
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
    K.torus(0.012, 0.003, gold, 0.136, 0.004, 0, g, Math.PI).rotation.y = Math.PI / 2; },
  // a painted folding fan held up by the right cheek
  fan(K, g) { const THREE = K.THREE, r = K.group(0.07, -0.045, 0.118, g); r.rotation.set(-0.35, -0.55, 0.25);
    const geo = new THREE.CircleGeometry(0.11, 24, Math.PI * 0.12, Math.PI * 0.76), paper = new THREE.MeshStandardMaterial({ color: '#ffffff', map: fanTex(K), roughness: 0.8, side: THREE.DoubleSide });
    const p = new THREE.Mesh(geo, paper); p.castShadow = true; r.add(p); const wood = K.matte('#6b4a32');
    for (let i = 0; i <= 8; i++) { const a = Math.PI * (0.12 + (0.76 * i) / 8), s = K.rbox(0.004, 0.11, 0.003, 0.001, wood, Math.cos(a) * 0.055, Math.sin(a) * 0.055, 0.002, r); s.rotation.z = a - Math.PI / 2; }
    K.ball(0.008, 0.008, 0.006, K.brass('#c99a45'), 0, 0, 0.003, r); }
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
    K.rbox(0.02, 0.012, 0.15, 0.005, dark, 0.07, -0.04, 0, r); },
  // an oil-paper umbrella with plum blossoms, propped over the shoulder
  umbrella(K, g) { const THREE = K.THREE, r = K.group(-0.02, 0.36, 0.03, g); r.rotation.set(0.35, 0, 0.45);
    const wood = K.matte('#7a5232', { roughness: 0.7 }), paper = new THREE.MeshStandardMaterial({ color: '#ffffff', map: umbrellaTex(K), roughness: 0.85, side: THREE.DoubleSide });
    K.cyl(0.006, 0.42, wood, 0, 0.21, 0, r);
    const top = K.group(0, 0.42, 0, r), can = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.1, 32, 1, true), paper); can.position.y = 0.0; can.castShadow = true; top.add(can);
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, rib = K.cyl(0.0025, 0.28, wood, Math.cos(a) * 0.135, -0.025, Math.sin(a) * 0.135, top); rib.rotation.set(0, -a, Math.PI / 2 - 0.36); rib.rotation.order = 'YXZ'; }
    K.ball(0.014, 0.022, 0.014, wood, 0, 0.06, 0, top); K.torus(0.27, 0.004, K.matte('#b5566f'), 0, -0.05, 0, top).rotation.x = Math.PI / 2;
    return { umbrella: r }; }
};

export function dressMiro(THREE, miro, look) {
  const K = kit(THREE), P = miro.parts, head = P.head, body = P.kerchief.parent, made = { outfit: {}, hat: {}, back: {}, face: {} };
  let scarfMat = null; P.kerchief.traverse(m => { if (!scarfMat && m.isMesh && m.material && m.material.color && m.material.color.getHexString() === '1f6b66') scarfMat = m.material; });
  const cur = Object.assign({}, DEFAULT_LOOK);
  const get = (slot, id) => { if (id === 'none') return null; if (made[slot][id]) return made[slot][id];
    const lib = slot === 'hat' ? HATS : slot === 'face' ? FACES : slot === 'outfit' ? OUTFITS : BACKS; if (!lib[id]) return null;
    if (slot === 'outfit' && !P.bodyMesh) return null;
    const g = K.group(0, 0, 0, slot === 'back' || slot === 'outfit' ? body : head), extra = lib[id](K, g, P) || {}; g.traverse(m => { if (m.isMesh) m.receiveShadow = true; });
    return (made[slot][id] = Object.assign({ g }, extra)); };
  // an outfit's sleeves and bracers live on the legs: they show and hide with it
  const showOutfit = (it, v) => { it.g.visible = v; (it.parts || []).forEach(p => { p.visible = v; }); };
  function set(l) {
    Object.assign(cur, l || {});
    ['outfit', 'hat', 'back', 'face'].forEach(slot => { const ok = CLOSET[slot].some(e => e.id === cur[slot]); if (!ok) cur[slot] = 'none';
      Object.entries(made[slot]).forEach(([id, it]) => showOutfit(it, id === cur[slot])); const it = get(slot, cur[slot]); if (it) showOutfit(it, true); });
    // a stand collar replaces the kerchief
    P.kerchief.visible = cur.outfit === 'none';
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
