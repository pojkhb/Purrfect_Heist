/* Purrfect Heist: Midnight Bites of Taiwan — penghu.js — "Penghu Undersea", an open free-roam map, 60 x 52 m.
   The sea floor off the Penghu islands, seen by a cat in a glass diving bubble (original designs, no real survey):
     South      the sandy start, an undersea mailbox (UNDERSEA POST), Granny Haili's dive line by the weir.
     Centre     a twin-heart stone fish weir: two hearts of low basalt stones, open at their tips.
     West       a cove in a wall of six-sided basalt columns (a pearl inside).
     North      the wreck of an old fishing boat, the LUCKY TIDE, with its squid lamps still glowing (a pearl by the hull).
     North-east a coral garden: branching, brain and table corals, sea fans, sponges, anemones (a pearl in its clearing).
     East       a kelp forest, and a sea current (a moving lane on the floor) that carries Miru north, then west.
   Around it all: cliffs of basalt columns. Life: three fish schools, a green sea turtle, jellyfish, squid, bubbles.
   buildPenghu(THREE) -> { root, colliders, dyn, points, look, size, lights, parts, currents, merged, update(t) }
     colliders: boxes { minX, maxX, minZ, maxZ, y0, y1 }; currents: [{ minX, maxX, minZ, maxZ, dx, dz, speed }]
     points: spawn and the friend's spots as [x, 0, z]; look: the light colours (buildPenghuSet makes the water).
   Every sign is English. The floor is flat (y = 0) everywhere Miru walks. */
import { kit } from './kit.js';
import { H } from './scenery.js';
import { signMat, mergeStatic } from './scenery_tw.js';

const HX = 29;
const HZ = 25;
const BASALT = ['#4b4a4f', '#55524f', '#46474d', '#5c5853', '#4f4c49'];

// a swaying ribbon shader for kelp and sea grass (one draw call per kind)
function swayMaterial(THREE, color, amount, uTime) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.85, side: THREE.DoubleSide, vertexColors: true });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = uTime;
    sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        float ph = instanceMatrix[3].x * 0.7 + instanceMatrix[3].z * 0.4;
      #else
        float ph = 0.0;
      #endif
      float k = position.y * position.y;
      transformed.x += sin(uTime * 1.3 + ph + position.y * 0.7) * k * ${amount.toFixed(3)};
      transformed.z += cos(uTime * 1.1 + ph * 1.3 + position.y * 0.5) * k * ${(amount * 0.6).toFixed(3)};`);
  };
  return m;
}

// a soft round dot for bubbles and specks
function dotTex(THREE) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.35, 'rgba(255,255,255,0.65)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); return t;
}
function bubbleTex(THREE) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  x.strokeStyle = 'rgba(235,250,255,0.95)'; x.lineWidth = 5; x.beginPath(); x.arc(32, 32, 24, 0, Math.PI * 2); x.stroke();
  x.fillStyle = 'rgba(220,245,255,0.22)'; x.fill();
  x.fillStyle = 'rgba(255,255,255,0.95)'; x.beginPath(); x.arc(23, 22, 6, 0, Math.PI * 2); x.fill();
  return new THREE.CanvasTexture(c);
}
// the sunlight net on the sand (caustics): soft bright lines in a cell pattern, tiled
function causticTex(THREE) {
  if (typeof document === 'undefined') return null;
  const S = 128, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, S, S);
  const r = H.rng(7), pts = [];
  for (let i = 0; i < 16; i++) pts.push([r() * S, r() * S]);
  const img = x.getImageData(0, 0, S, S), d = img.data;
  for (let y = 0; y < S; y++) for (let xx = 0; xx < S; xx++) {
    let a = 1e9, b = 1e9;
    for (const [px, py] of pts) for (let ox = -S; ox <= S; ox += S) for (let oy = -S; oy <= S; oy += S) {
      const dd = Math.hypot(xx - px - ox, y - py - oy); if (dd < a) { b = a; a = dd; } else if (dd < b) b = dd; }
    const edge = Math.max(0, 1 - (b - a) / 5), v = Math.round(255 * Math.pow(edge, 1.6));
    const q = (y * S + xx) * 4; d[q] = v; d[q + 1] = v; d[q + 2] = v; d[q + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
// chevrons for the current's lane
function chevronTex(THREE) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128); x.strokeStyle = 'rgba(210,250,255,0.85)'; x.lineWidth = 10; x.lineCap = 'round'; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(24, 86); x.lineTo(64, 46); x.lineTo(104, 86); x.stroke();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

export function buildPenghu(THREE) {
  const K = kit(THREE);
  const root = K.group();
  const stat = K.group(0, 0, 0, root);
  const live = K.group(0, 0, 0, root);
  const colliders = [];
  const ups = [];
  const lights = [];
  const parts = {};
  const r = H.rng(2025);
  const uTime = { value: 0 };
  const box = (minX, maxX, minZ, maxZ, y1, y0) => colliders.push({ minX, maxX, minZ, maxZ, y0: y0 || 0, y1 });
  const keep = new Set();
  // a spot is taken (for scattering): colliders and a few clearings
  const clear = [
    [0, 22, 3], [5.0, 10.5, 2], [-20.5, -12, 2.2], [18.5, -15, 2.4], [-4.0, -15.4, 1.6],
  ];
  const freeAt = (x, z, rad) => {
    if (Math.abs(x) > HX - 0.6 || Math.abs(z) > HZ - 0.6) return false;
    for (const [cx, cz, cr] of clear) if (Math.hypot(x - cx, z - cz) < cr + rad) return false;
    for (const c of colliders) if (x + rad > c.minX - 0.3 && x - rad < c.maxX + 0.3 && z + rad > c.minZ - 0.3 && z - rad < c.maxZ + 0.3) return false;
    return true;
  };

  /* ---------------- the sea floor ---------------- */
  {
    const geo = new THREE.PlaneGeometry(150, 150, 150, 150); geo.rotateX(-Math.PI / 2);
    const p = geo.attributes.position, sand = new THREE.Color('#c9b78c'), dark = new THREE.Color('#a8956c'), deep = new THREE.Color('#7f7d6c'), c = new THREE.Color();
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const out = Math.max(Math.abs(x) - HX, Math.abs(z) - HZ, 0);
      // the floor rises in dunes beyond the walkable area, to meet the cliffs
      p.setY(i, out > 0 ? out * 0.5 + Math.sin(x * 0.4) * Math.cos(z * 0.3) * out * 0.15 : 0);
      const rip = Math.sin(x * 2.2 + Math.sin(z * 0.35) * 2.0) * 0.5 + 0.5;
      c.copy(sand).lerp(dark, rip * 0.35 + K.drift(x * 0.05, 0, z * 0.05) * 0.15 + 0.1).lerp(deep, Math.min(1, out / 10));
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo.computeVertexNormals();
    const floor = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }));
    floor.receiveShadow = true; floor.userData.keep = true; root.add(floor);
  }

  /* ---------------- basalt columns (one instanced mesh) ---------------- */
  const cols = [];
  const column = (x, z, rad, h, solid) => {
    cols.push([x, z, rad, h]);
    if (solid) box(x - rad * 0.86, x + rad * 0.86, z - rad * 0.86, z + rad * 0.86, h);
  };
  // the cliffs round the edge: a hex grid in a band outside the walkable area, taller further out
  {
    const R = 0.72, dx = R * Math.sqrt(3), dz = R * 1.5;
    for (let j = -40; j <= 40; j++) for (let i = -34; i <= 34; i++) {
      const x = i * dx + (j % 2 ? dx / 2 : 0), z = j * dz;
      const out = Math.max(Math.abs(x) - HX, Math.abs(z) - HZ);
      if (out < 0.2 || out > 5.5) continue;
      const step = Math.floor((Math.sin(x * 0.35) + Math.cos(z * 0.41) + 2) * 1.2);
      column(x, z, R * (0.92 + r() * 0.08), 2.2 + out * 0.9 + step * 0.7 + r() * 0.9, false);
    }
    // the cliff walls Miru bumps into
    box(-HX - 8, -HX, -HZ - 8, HZ + 8, 9); box(HX, HX + 8, -HZ - 8, HZ + 8, 9);
    box(-HX - 8, HX + 8, -HZ - 8, -HZ, 9); box(-HX - 8, HX + 8, HZ, HZ + 8, 9);
  }
  // the west cove: a horseshoe of columns, open to the east
  {
    const R = 0.62, dx = R * Math.sqrt(3), dz = R * 1.5, cx = -20.5, cz = -12;
    for (let j = -12; j <= 12; j++) for (let i = -12; i <= 12; i++) {
      const x = cx + i * dx + (j % 2 ? dx / 2 : 0), z = cz + j * dz;
      const e = Math.hypot((x - cx) / 4.4, (z - cz) / 3.9);
      if (e < 1 || e > 1.85) continue;
      if (x > cx + 1.5 && Math.abs(z - cz) < 2.4) continue;
      if (Math.abs(x) > HX - 0.4 || Math.abs(z) > HZ - 0.4) continue;
      column(x, z, R * 0.95, 1.4 + (e - 1) * 2.6 + r() * 1.1 + (Math.sin(i * 1.7 + j) > 0.6 ? 0.8 : 0), true);
    }
  }
  // little column stacks out on the sand
  [[-12.5, 8.5, 5], [12.5, 15.0, 6], [-15.5, 19.5, 4], [10.0, -2.0, 3], [-9.5, -6.5, 3]].forEach(([cx, cz, n], k) => {
    for (let i = 0; i < n; i++) {
      const a = i * 2.4 + k, d = i ? 0.95 : 0;
      column(cx + Math.cos(a) * d, cz + Math.sin(a) * d, 0.5, 0.7 + r() * 1.8 + (i ? 0 : 1.0), true);
    }
  });
  {
    const geo = new THREE.CylinderGeometry(1, 1, 1, 6); geo.translate(0, 0.5, 0);
    const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, flatShading: true });
    const im = new THREE.InstancedMesh(geo, mat, cols.length), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), pv = new THREE.Vector3(), cc = new THREE.Color(), up = new THREE.Vector3(0, 1, 0);
    cols.forEach(([x, z, rad, h], i) => {
      q.setFromAxisAngle(up, (i % 6) * 0.17); s.set(rad, h, rad); pv.set(x, 0, z); m4.compose(pv, q, s); im.setMatrixAt(i, m4);
      cc.set(BASALT[i % BASALT.length]); cc.offsetHSL(0, 0, (r() - 0.5) * 0.05); im.setColorAt(i, cc);
    });
    im.castShadow = true; im.receiveShadow = true; root.add(im);
    // green weed tufts on the column tops
    const tg = new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2);
    const tops = cols.filter((_, i) => i % 3 === 0);
    const tm = new THREE.InstancedMesh(tg, K.matte('#5f8a4a'), tops.length);
    tops.forEach(([x, z, rad, h], i) => { s.set(rad * 0.8, 0.12, rad * 0.8); pv.set(x, h - 0.02, z); q.identity(); m4.compose(pv, q, s); tm.setMatrixAt(i, m4); });
    root.add(tm);
  }

  /* ---------------- the twin-heart stone weir ---------------- */
  const stoneM = K.matte('#7a746c', { roughness: 0.95 });
  const stoneM2 = K.matte('#8a8276', { roughness: 0.95 });
  const mossM = K.matte('#6f8f52', { roughness: 1 });
  const heart = (cx, cz, sc, gaps) => {
    const pts = [];
    for (let i = 0; i <= 720; i++) {
      const tt = (i / 720) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(tt), 3), hz = 13 * Math.cos(tt) - 5 * Math.cos(2 * tt) - 2 * Math.cos(3 * tt) - Math.cos(4 * tt);
      pts.push([cx + hx * sc, cz - hz * sc, tt]);
    }
    let acc = 0;
    for (let i = 1; i < pts.length; i++) {
      const [x, z, tt] = pts[i];
      acc += Math.hypot(x - pts[i - 1][0], z - pts[i - 1][1]);
      if (acc < 0.56) continue;
      acc = 0;
      if (gaps.some(([a, w]) => Math.abs(tt - a) < w)) continue;
      const w = 0.42 + r() * 0.14, h = 0.32 + r() * 0.1;
      const st = K.rbox(w, h, 0.42, 0.14, r() < 0.5 ? stoneM : stoneM2, x, h / 2 - 0.03, z, stat);
      st.rotation.y = r() * Math.PI;
      if (r() < 0.35) K.mesh(K.G.sphereLo, mossM, w * 0.4, 0.04, 0.18, x, h - 0.02, z, stat).castShadow = false;
      box(x - 0.27, x + 0.27, z - 0.27, z + 0.27, h);
    }
  };
  // a big heart above, a small one below; each open at its tip, the big one also on its east side
  heart(0, -4.2, 0.27, [[Math.PI, 0.2], [Math.PI * 0.5, 0.12]]);
  heart(0, 4.6, 0.18, [[Math.PI, 0.32]]);
  // a short stone line between the two
  for (let z = 1.0; z <= 2.0; z += 0.5) { K.rbox(0.5, 0.4, 0.48, 0.12, stoneM, 1.1, 0.17, z, stat); box(0.84, 1.36, z - 0.26, z + 0.26, 0.4); }
  // the weir's marker stone
  {
    const g = K.group(-3.2, 0, 10.2, stat);
    K.rbox(1.7, 1.0, 0.36, 0.08, K.matte('#3f3e43', { roughness: 0.9 }), 0, 0.5, 0, g);
    const sign = K.mesh(K.G.box, signMat(THREE, 'TWIN HEARTS STONE WEIR|#3f3e43|#f3e7d2'), 1.5, 0.3, 0.02, 0, 0.62, 0.19, g); sign.castShadow = false;
    const sub = K.mesh(K.G.box, signMat(THREE, 'PENGHU · BUILT STONE BY STONE|#3f3e43|#bfe3ea'), 1.3, 0.18, 0.02, 0, 0.33, 0.19, g); sub.castShadow = false;
    box(-4.05, -2.35, 10.0, 10.4, 1.0);
  }

  /* ---------------- the wreck: the LUCKY TIDE ---------------- */
  {
    const g = K.group(-4.0, 0, -19.0, stat);
    g.rotation.set(0.07, 0.08, 0.05);
    // the hull: the top half of a long shell above the sand, painted white, blue, white and red
    const hullG = new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.62); hullG.scale(4.6, 1.6, 1.6);
    K.paint(hullG, (x, y, z, c) => { c.set(y > 1.12 ? '#f3efe6' : y > 0.72 ? '#2f6fa8' : y > 0.42 ? '#f3efe6' : '#b8322e'); c.offsetHSL(0, 0, Math.sin(x * 3 + z) * 0.02 - (x > 3 ? 0.05 : 0)); });
    const hull = new THREE.Mesh(hullG, K.furV({ roughness: 0.9, sheen: 0, side: THREE.DoubleSide })); hull.castShadow = hull.receiveShadow = true; g.add(hull);
    // the deck sits just inside the gunwale
    K.rbox(6.6, 0.12, 2.1, 0.05, K.matte('#8a6a48'), 0, 1.1, 0, g);
    for (let i = -3; i <= 3; i++) K.rbox(0.07, 0.14, 2.0, 0.02, K.matte('#6f5438'), i * 0.95, 1.18, 0, g);
    // the wheelhouse at the stern
    const cab = K.group(-1.9, 1.16, 0, g);
    K.rbox(1.6, 1.15, 1.4, 0.08, K.matte('#e9e4da'), 0, 0.58, 0, cab);
    K.rbox(1.8, 0.12, 1.6, 0.04, K.matte('#2f6fa8'), 0, 1.2, 0, cab);
    [-0.4, 0.4].forEach((dz) => K.rbox(0.04, 0.38, 0.36, 0.02, K.glow('#7fd7e6', 0.4), 0.81, 0.72, dz, cab));
    // the mast leaning over, its squid lamps still glowing
    const mast = K.group(1.0, 1.16, 0, g); mast.rotation.z = -0.32;
    K.cyl(0.08, 4.2, '#7a5a3c', 0, 2.1, 0, mast);
    const yard = K.cyl(0.05, 3.2, '#7a5a3c', 0, 3.4, 0, mast); yard.rotation.x = Math.PI / 2;
    const lampM = K.glow('#ffe7a0', 2.2);
    for (let i = 0; i < 6; i++) { const z = -1.4 + i * 0.56; K.cyl(0.006, 0.5, '#2e2024', 0, 3.15, z, mast); K.mesh(K.G.sphereLo, lampM, 0.11, 0.15, 0.11, 0, 2.85, z, mast).castShadow = false; }
    const lamp = new THREE.PointLight('#ffd98a', 9, 11, 1.6); lamp.position.set(0.3, 4.2, 0.2); lamp.castShadow = false; g.add(lamp); lights.push(lamp);
    // the name board, the anchor, the spilled cargo
    const nb = K.mesh(K.G.box, signMat(THREE, 'LUCKY TIDE|#f3efe6|#2F4A6B'), 1.8, 0.36, 0.02, 2.2, 0.92, 1.32, g); nb.rotation.set(-0.5, 0.25, 0); nb.castShadow = false;
    const anc = K.group(5.0, 0, 0.9, g);
    K.cyl(0.07, 1.3, '#5a5a5e', 0, 0.65, 0, anc); K.torus(0.42, 0.07, '#5a5a5e', 0, 0.22, 0, anc, Math.PI).rotation.z = Math.PI;
    K.torus(0.14, 0.04, '#5a5a5e', 0, 1.35, 0, anc); anc.rotation.z = 0.5;
    const crate = (x, z, sign, rot) => {
      const c = K.group(x, 0, z, stat); c.rotation.y = rot;
      K.rbox(0.8, 0.6, 0.6, 0.04, K.matte('#9a7448'), 0, 0.3, 0, c);
      const s = K.mesh(K.G.box, signMat(THREE, sign), 0.72, 0.2, 0.02, 0, 0.36, 0.31, c); s.castShadow = false;
      box(x - 0.45, x + 0.45, z - 0.45, z + 0.45, 0.6);
    };
    crate(1.6, -16.6, 'BROWN SUGAR CAKE|#7a4e32|#f6e7c8', 0.4);
    crate(2.6, -17.4, 'PEANUT BRITTLE|#c9733a|#fff4dc', -0.3);
    crate(-9.3, -17.2, 'DRIED SQUID|#2F4A6B|#f2c14e', 0.9);
    box(-8.6, 0.6, -20.6, -17.4, 2.2);
    box(0.6, 1.6, -19.5, -18.3, 1.0);
    parts.wreck = g;
  }

  /* ---------------- the undersea mailbox ---------------- */
  {
    const g = K.group(-6.0, 0, 18.5, stat);
    g.rotation.y = 0.35;
    K.cyl(0.07, 0.5, '#5a5a5e', 0, 0.25, 0, g);
    K.rbox(0.72, 1.0, 0.6, 0.14, K.matte('#3f8a4c', { roughness: 0.6 }), 0, 1.0, 0, g);
    K.mesh(K.G.sphere, K.matte('#3f8a4c', { roughness: 0.6 }), 0.36, 0.2, 0.3, 0, 1.5, 0, g);
    K.rbox(0.42, 0.06, 0.04, 0.02, '#1d2b20', 0, 1.22, 0.31, g);
    const s = K.mesh(K.G.box, signMat(THREE, 'MAIL|#3f8a4c|#f6f3ee'), 0.5, 0.16, 0.02, 0, 0.95, 0.31, g); s.castShadow = false;
    const plq = K.group(0.9, 0, 0.1, g);
    K.cyl(0.04, 0.9, '#5a5a5e', 0, 0.45, 0, plq);
    const ps = K.mesh(K.G.box, signMat(THREE, 'UNDERSEA POST|#2F4A6B|#f6f3ee'), 0.9, 0.26, 0.03, 0, 0.95, 0, plq); ps.castShadow = false;
    for (let i = 0; i < 8; i++) K.ball(0.03, 0.02, 0.03, '#d8d0c0', (r() - 0.5) * 0.6, 0.6 + r() * 0.8, 0.3, g).castShadow = false;
    box(-6.45, -5.55, 18.1, 18.9, 1.6);
  }

  /* ---------------- Granny Haili's dive line and float ---------------- */
  {
    const g = K.group(6.3, 0, 10.0, live);
    K.cyl(0.18, 0.22, '#5a5a5e', 0, 0.11, 0, g);
    K.cyl(0.012, 13.5, '#e8d9b0', 0, 6.9, 0, g);
    const fl = K.group(0, 13.7, 0, g); K.ball(0.32, 0.26, 0.32, K.matte('#ef7a2c', { roughness: 0.5 }), 0, 0, 0, fl);
    K.torus(0.33, 0.03, '#f6f3ee', 0, 0, 0, fl).rotation.x = Math.PI / 2;
    // her net bag of shells
    const bag = K.group(4.2, 0, 11.1, live);
    K.ball(0.22, 0.18, 0.2, K.matte('#c9b07a', { roughness: 1, transparent: true, opacity: 0.85 }), 0, 0.18, 0, bag);
    [['#f1d7c6', 0.1, 0.3], ['#e8a0a0', -0.08, 0.32], ['#f6efe2', 0.02, 0.36]].forEach(([c, dx, y]) => K.ball(0.06, 0.04, 0.05, c, dx, y, 0.05, bag));
    ups.push((t) => { fl.position.y = 13.7 + Math.sin(t * 0.9) * 0.12; fl.rotation.z = Math.sin(t * 0.7) * 0.15; });
  }

  /* ---------------- the coral garden ---------------- */
  const swayers = [];
  const MM = {};
  const cm = (c, o) => MM[c + JSON.stringify(o || {})] || (MM[c + JSON.stringify(o || {})] = K.matte(c, o));
  {
    const CORALS = ['#f2789a', '#ff9b5a', '#b07ad6', '#f2c14e', '#6fd0c5', '#ef5d50', '#ffb3c7'];
    const branching = (x, z, s, col) => {
      const g = K.group(x, 0, z, stat), m = cm(col, { roughness: 0.7 });
      const arm = (p, len, rad, depth, ang, tilt) => {
        const a = K.group(0, 0, 0, p); a.rotation.set(tilt, ang, 0);
        K.cyl(rad, len, m, 0, len / 2, 0, a); K.mesh(K.G.sphereLo, m, rad * 1.25, rad * 1.25, rad * 1.25, 0, len, 0, a);
        if (depth > 0) for (let i = 0; i < 3; i++) { const c = K.group(0, len * (0.6 + i * 0.15), 0, a); arm(c, len * 0.62, rad * 0.75, depth - 1, i * 2.1 + r(), 0.5 + r() * 0.3); }
      };
      arm(g, 0.5 * s, 0.06 * s, 2, 0, 0);
      g.userData.keep = false;
      if (s > 0.9) box(x - 0.35 * s, x + 0.35 * s, z - 0.35 * s, z + 0.35 * s, 0.9 * s);
    };
    const brain = (x, z, s) => {
      const geo = new THREE.SphereGeometry(1, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.55); geo.scale(0.6 * s, 0.45 * s, 0.6 * s);
      K.paint(geo, (vx, vy, vz, c) => { c.set('#c8c26a'); const w = Math.sin(vx * 26 + Math.sin(vz * 21) * 2.2); c.offsetHSL(0, 0, w > 0.4 ? -0.12 : 0.04); });
      const m = new THREE.Mesh(geo, K.furV({ sheen: 0.2 })); m.position.set(x, -0.02, z); m.castShadow = m.receiveShadow = true; stat.add(m);
      box(x - 0.5 * s, x + 0.5 * s, z - 0.5 * s, z + 0.5 * s, 0.45 * s);
    };
    const table = (x, z, s, col) => {
      const g = K.group(x, 0, z, stat);
      K.cyl(0.08 * s, 0.6 * s, cm('#9a8a6a'), 0, 0.3 * s, 0, g);
      K.mesh(K.G.cyl, cm(col, { roughness: 0.75 }), 0.75 * s, 0.07 * s, 0.75 * s, 0, 0.62 * s, 0, g);
      K.mesh(K.G.cyl, cm(col, { roughness: 0.75 }), 0.55 * s, 0.06 * s, 0.55 * s, 0.12 * s, 0.72 * s, 0.05 * s, g);
      box(x - 0.2, x + 0.2, z - 0.2, z + 0.2, 0.6 * s);
    };
    const fanTex = (() => {
      if (typeof document === 'undefined') return null;
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
      x.strokeStyle = '#fff'; x.lineWidth = 3; x.lineCap = 'round';
      const branch = (px, py, a, len, d) => { if (d === 0 || len < 4) return; const nx = px + Math.cos(a) * len, ny = py + Math.sin(a) * len; x.beginPath(); x.moveTo(px, py); x.lineTo(nx, ny); x.stroke(); branch(nx, ny, a - 0.35, len * 0.78, d - 1); branch(nx, ny, a + 0.35, len * 0.78, d - 1); };
      branch(64, 126, -Math.PI / 2, 30, 7);
      const t = new THREE.CanvasTexture(c); return t;
    })();
    const fan = (x, z, s, col) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.3 * s, 1.3 * s), new THREE.MeshStandardMaterial({ color: col, map: fanTex, alphaMap: fanTex, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.8 }));
      m.geometry.translate(0, 0.65 * s, 0); m.position.set(x, 0, z); m.rotation.y = r() * Math.PI; m.castShadow = true; live.add(m);
      swayers.push({ m, ph: r() * 6, base: m.rotation.y });
    };
    const sponge = (x, z, s, col) => {
      const g = K.group(x, 0, z, stat), m = MM['sp' + col] || (MM['sp' + col] = new THREE.MeshStandardMaterial({ color: col, roughness: 0.9, side: THREE.DoubleSide }));
      for (let i = 0; i < 4; i++) { const h = (0.4 + r() * 0.5) * s; const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * s, 0.07 * s, h, 12, 1, true), m); tube.position.set(Math.cos(i * 1.7) * 0.14 * s, h / 2, Math.sin(i * 1.7) * 0.14 * s); tube.castShadow = true; g.add(tube); }
    };
    const anemone = (x, z, col) => {
      const g = K.group(x, 0, z, live);
      K.cyl(0.18, 0.16, cm('#c96a5a'), 0, 0.08, 0, g);
      const m = cm(col, { roughness: 0.6 });
      for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, rr = 0.05 + (i % 3) * 0.05, tg = K.group(Math.cos(a) * rr, 0.15, Math.sin(a) * rr, g); tg.rotation.set(Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5); K.cyl(0.018, 0.22, m, 0, 0.11, 0, tg); K.mesh(K.G.sphereLo, m, 0.026, 0.026, 0.026, 0, 0.22, 0, tg); }
      // one mesh per material (it sways as a whole)
      mergeStatic(THREE, g);
      swayers.push({ m: g, ph: r() * 6, base: 0, anem: true });
      // two clownfish living in it
      const fish = [];
      for (let k = 0; k < 2; k++) {
        const f = K.group(0, 0.35, 0, live); K.mesh(K.G.sphereLo, '#ff8a2a', 0.07, 0.045, 0.03, 0, 0, 0, f); K.rbox(0.015, 0.08, 0.065, 0.01, '#fff', 0.02, 0, 0, f); K.cone(0.03, 0.05, '#ff8a2a', -0.08, 0, 0, f).rotation.z = Math.PI / 2;
        mergeStatic(THREE, f);
        fish.push(f);
      }
      ups.push((t) => fish.forEach((f, k) => { const a = t * (0.9 + k * 0.3) + k * 3; f.position.set(x + Math.cos(a) * 0.32, 0.3 + Math.sin(t * 2 + k) * 0.06, z + Math.sin(a) * 0.32); f.rotation.y = -a; }));
    };
    let placed = 0, tries = 0;
    while (placed < 46 && tries < 900) {
      tries++;
      const x = 8 + r() * 19, z = -24 + r() * 17;
      const kind = placed % 6, s = 0.7 + r() * 0.7, col = CORALS[Math.floor(r() * CORALS.length)];
      if (!freeAt(x, z, kind === 1 ? 0.7 * s : 0.5)) continue;
      if (Math.abs(z + 15) < 1.0 && x > 10 && x < 24) continue; // a path to the clearing
      placed++;
      if (kind === 0) branching(x, z, s, col); else if (kind === 1) brain(x, z, s); else if (kind === 2) table(x, z, s, CORALS[(placed * 3) % CORALS.length]);
      else if (kind === 3) fan(x, z, s, col); else if (kind === 4) sponge(x, z, s, ['#f2c14e', '#ff9b5a', '#e8604c'][placed % 3]); else anemone(x, z, ['#9fe3d0', '#f7a1c4', '#c9a2f0'][placed % 3]);
    }
    // a few corals round the weir and the south too
    [[-8.5, 3.5], [8.0, 5.0], [-5.0, 14.0], [11.0, 20.0], [-16.0, 2.0], [15.0, 8.5]].forEach(([x, z], i) => {
      if (!freeAt(x, z, 0.6)) return;
      if (i % 3 === 0) brain(x, z, 0.8); else if (i % 3 === 1) branching(x, z, 0.8, CORALS[i]); else anemone(x, z, '#f7a1c4');
    });
    // giant clams by the weir, their mantles glowing blue
    [[3.2, 3.0], [-3.5, 7.5], [-6.5, -9.5], [12.8, -4.5]].forEach(([x, z], i) => {
      const g = K.group(x, 0, z, live); g.rotation.y = i * 1.3;
      const sh = K.matte('#d8cfc0', { roughness: 0.8 });
      const lo = K.mesh(K.G.sphere, sh, 0.42, 0.16, 0.26, 0, 0.12, -0.08, g); lo.rotation.x = 0.35;
      const hi = K.group(0, 0.16, 0.0, g); K.mesh(K.G.sphere, sh, 0.42, 0.16, 0.26, 0, 0.0, 0.1, hi); hi.rotation.x = -0.35;
      const mt = K.ball(0.38, 0.07, 0.12, K.glow(['#3fa9d9', '#5fd0b5', '#8a6ad6', '#3fa9d9'][i], 0.45), 0, 0.17, 0, g); mt.castShadow = false;
      box(x - 0.38, x + 0.38, z - 0.38, z + 0.38, 0.35);
      ups.push((t) => { hi.rotation.x = -0.35 - Math.max(0, Math.sin(t * 0.6 + i)) * 0.25; });
    });
  }

  /* ---------------- rocks, starfish and urchins on the sand ---------------- */
  {
    const rockM = K.matte('#6b665e', { roughness: 1 });
    for (let i = 0; i < 26; i++) {
      const x = -27 + r() * 54, z = -23 + r() * 46, s = 0.3 + r() * 0.8;
      if (!freeAt(x, z, s)) continue;
      const m = K.ball(s, s * 0.55, s * 0.8, rockM, x, s * 0.2, z, stat); m.rotation.y = r() * 3;
      if (s > 0.5) box(x - s * 0.7, x + s * 0.7, z - s * 0.6, z + s * 0.6, s * 0.75);
    }
    const starG = (() => { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, rr = i % 2 ? 0.05 : 0.14; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (i) sh.lineTo(px, py); else sh.moveTo(px, py); } sh.closePath();
      const g = new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2 }); g.rotateX(-Math.PI / 2); return g; })();
    const starCols = ['#ef7a2c', '#e8604c', '#f2c14e', '#d9503f', '#b07ad6'];
    const starMats = starCols.map((c) => K.matte(c, { roughness: 0.8 }));
    for (let i = 0; i < 30; i++) {
      const x = -27 + r() * 54, z = -23 + r() * 46;
      if (!freeAt(x, z, 0.2)) continue;
      const m = new THREE.Mesh(starG, starMats[i % 5]); m.position.set(x, 0.01, z); m.rotation.y = r() * 6; m.scale.setScalar(0.8 + r() * 0.8); m.receiveShadow = true; stat.add(m);
    }
    const urchM = K.matte('#2b1f33', { roughness: 0.7 });
    for (let i = 0; i < 12; i++) {
      const x = -26 + r() * 52, z = -22 + r() * 44;
      if (!freeAt(x, z, 0.3)) continue;
      const g = K.group(x, 0.1, z, stat); K.ball(0.12, 0.1, 0.12, urchM, 0, 0, 0, g);
      for (let k = 0; k < 14; k++) { const a = k * 2.4, b = (k % 5) * 0.3; const sp = K.cyl(0.006, 0.2, urchM, 0, 0, 0, g); sp.position.set(Math.cos(a) * Math.cos(b) * 0.1, Math.sin(b) * 0.1 + 0.02, Math.sin(a) * Math.cos(b) * 0.1); sp.lookAt(sp.position.x * 10 + x, sp.position.y * 10 + 0.1, sp.position.z * 10 + z); sp.rotateX(Math.PI / 2); }
    }
  }

  /* ---------------- kelp and sea grass (instanced, swaying in a shader) ---------------- */
  {
    const ribbon = (w, h, seg) => {
      const a = new THREE.PlaneGeometry(w, h, 1, seg); a.translate(0, h / 2, 0);
      const p = a.attributes.position;
      for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = y / h; p.setX(i, p.getX(i) * (0.4 + Math.sin(k * Math.PI) * 0.9 + Math.sin(k * 30) * 0.12)); }
      const b = a.clone(); b.rotateY(Math.PI / 2);
      const n1 = a.attributes.position.count, pos = new Float32Array((n1 * 2) * 3), idx = [];
      pos.set(a.attributes.position.array, 0); pos.set(b.attributes.position.array, n1 * 3);
      const ia = a.index.array; for (let i = 0; i < ia.length; i++) idx.push(ia[i]); for (let i = 0; i < ia.length; i++) idx.push(ia[i] + n1);
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      return g;
    };
    const paintUp = (g, lo, hi, h) => K.paint(g, (x, y, z, c) => { c.set(lo).lerp(new THREE.Color(hi), Math.min(1, y / h)); });
    const kelpG = paintUp(ribbon(0.32, 6.5, 18), '#4f5a22', '#b5a845', 6.5);
    const kelpSpots = [];
    for (let i = 0; i < 120 && kelpSpots.length < 34; i++) { const x = 17.5 + r() * 10.5, z = -3 + r() * 21; if (x > 21.5 && x < 26.5) continue; if (freeAt(x, z, 0.3)) kelpSpots.push([x, z]); }
    [[-24, 20], [-26, 14], [-22, 22], [24, -22], [26, -18], [-26, -22]].forEach((p) => kelpSpots.push(p));
    const kelp = new THREE.InstancedMesh(kelpG, swayMaterial(THREE, '#ffffff', 0.012, uTime), kelpSpots.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), pv = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    kelpSpots.forEach(([x, z], i) => { q.setFromAxisAngle(up, r() * 3); const k = 0.7 + r() * 0.6; s.set(1, k, 1); pv.set(x, 0, z); m4.compose(pv, q, s); kelp.setMatrixAt(i, m4); });
    kelp.castShadow = true; kelp.frustumCulled = false; root.add(kelp);
    const grassG = paintUp(ribbon(0.07, 0.6, 5), '#3f7a3a', '#9fd05a', 0.6);
    const gs = [];
    for (let i = 0; i < 900 && gs.length < 420; i++) { const x = -28 + r() * 56, z = -24 + r() * 48; if (freeAt(x, z, 0.1)) gs.push([x, z]); }
    const grass = new THREE.InstancedMesh(grassG, swayMaterial(THREE, '#ffffff', 0.35, uTime), gs.length);
    gs.forEach(([x, z], i) => { q.setFromAxisAngle(up, r() * 3); const k = 0.6 + r() * 0.9; s.set(1 + r(), k, 1); pv.set(x, 0, z); m4.compose(pv, q, s); grass.setMatrixAt(i, m4); });
    grass.frustumCulled = false; root.add(grass);
  }

  /* ---------------- the sea current: east lane north, then the north lane west ---------------- */
  const currents = [
    { minX: 22.0, maxX: 26.0, minZ: -21.0, maxZ: 20.0, dx: 0, dz: -1, speed: 3.4 },
    { minX: -18.0, maxX: 26.0, minZ: -24.5, maxZ: -21.0, dx: -1, dz: 0, speed: 3.4 },
  ];
  {
    const tex = chevronTex(THREE);
    currents.forEach((c, i) => {
      const w = c.maxX - c.minX, d = c.maxZ - c.minZ;
      const t2 = tex ? tex.clone() : null;
      if (t2) { t2.needsUpdate = true; t2.repeat.set(c.dz ? w / 2 : d / 2, c.dz ? d / 2 : w / 2); t2.rotation = c.dz ? 0 : Math.PI / 2; t2.center.set(0.5, 0.5); }
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: t2, color: '#bff3ff', transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.rotation.x = -Math.PI / 2; m.position.set((c.minX + c.maxX) / 2, 0.04 + i * 0.01, (c.minZ + c.maxZ) / 2); m.raycast = () => {}; live.add(m);
      ups.push((t) => { if (t2) t2.offset.y = -((t * c.speed * 0.5) % 1); });
    });
  }

  /* ---------------- life: fish schools, the turtle, jellyfish, squid ---------------- */
  {
    const body = new THREE.SphereGeometry(1, 12, 8); body.scale(0.16, 0.08, 0.045);
    const tail = new THREE.ConeGeometry(0.06, 0.09, 6); tail.rotateZ(Math.PI / 2); tail.scale(1, 1, 0.3); tail.translate(-0.19, 0, 0);
    const schools = [
      { cx: 0, cz: -1, y: 2.4, rad: 8.5, n: 26, col: '#f2d24a', speed: 0.32 },
      { cx: 17, cz: -15, y: 1.9, rad: 5.5, n: 22, col: '#4fb0e6', speed: -0.42 },
      { cx: 21, cz: 6, y: 3.2, rad: 4.5, n: 18, col: '#f6f3ee', speed: 0.5 },
    ];
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1), pv = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), cc = new THREE.Color();
    schools.forEach((sc) => {
      const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.5, metalness: 0.2 });
      const b = new THREE.InstancedMesh(body, mat, sc.n), tl = new THREE.InstancedMesh(tail, mat, sc.n);
      const off = []; for (let i = 0; i < sc.n; i++) { off.push([r() * 6.28, (r() - 0.5) * 1.6, (r() - 0.5) * 1.2, 0.85 + r() * 0.3]); cc.set(sc.col).offsetHSL((r() - 0.5) * 0.05, 0, (r() - 0.5) * 0.15); b.setColorAt(i, cc); tl.setColorAt(i, cc); }
      b.frustumCulled = tl.frustumCulled = false; live.add(b, tl);
      ups.push((t) => {
        for (let i = 0; i < sc.n; i++) {
          const [ph, dr, dy, sp] = off[i], a = ph + t * sc.speed * sp, rr = sc.rad + dr + Math.sin(t * 0.5 + ph) * 0.6;
          pv.set(sc.cx + Math.cos(a) * rr, sc.y + dy + Math.sin(t * 1.2 + ph) * 0.25, sc.cz + Math.sin(a) * rr);
          const yaw = sc.speed > 0 ? -a - Math.PI / 2 : -a + Math.PI / 2;
          q.setFromAxisAngle(up, yaw + Math.sin(t * 8 + ph) * 0.12); m4.compose(pv, q, s); b.setMatrixAt(i, m4); tl.setMatrixAt(i, m4);
        }
        b.instanceMatrix.needsUpdate = true; tl.instanceMatrix.needsUpdate = true;
      });
    });
    // a green sea turtle on a slow loop round the weir
    const tu = K.group(0, 3.4, 0, live), shellG = new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2); shellG.scale(0.62, 0.3, 0.5);
    K.paint(shellG, (x, y, z, c) => { c.set('#6b5a2e'); const hx = Math.sin(x * 14) + Math.sin((x * 0.5 + z * 0.87) * 14) + Math.sin((x * 0.5 - z * 0.87) * 14); c.lerp(new THREE.Color('#a8893f'), hx > 1.2 ? 0.8 : 0); });
    const shell = new THREE.Mesh(shellG, K.furV({ sheen: 0.2 })); shell.castShadow = true; tu.add(shell);
    K.mesh(K.G.sphere, K.matte('#c9c39a'), 0.58, 0.08, 0.46, 0, 0, 0, tu);
    const skin = K.matte('#8f9a6a', { roughness: 0.8 });
    K.ball(0.14, 0.11, 0.17, skin, 0, 0.04, 0.6, tu);
    [-1, 1].forEach((sd) => { K.ball(0.025, 0.025, 0.025, K.ink, sd * 0.07, 0.08, 0.72, tu).castShadow = false; });
    const flip = [];
    [[1, 0.3, 0.5], [-1, 0.3, 0.5], [1, -0.35, 0.3], [-1, -0.35, 0.3]].forEach(([sd, z, len]) => { const f = K.group(sd * 0.48, 0, z, tu); K.ball(len, 0.03, 0.13, skin, sd * len * 0.8, 0, 0, f); flip.push([f, sd, z > 0]); });
    ups.push((t) => {
      const a = t * 0.12;
      tu.position.set(Math.cos(a) * 12, 3.4 + Math.sin(t * 0.5) * 0.5, Math.sin(a) * 9 - 1);
      tu.rotation.y = -a; tu.rotation.z = Math.sin(t * 0.5) * 0.08;
      flip.forEach(([f, sd, front]) => { f.rotation.z = sd * Math.sin(t * (front ? 2.2 : 2.2) + (front ? 0 : 1)) * (front ? 0.55 : 0.25); });
    });
    parts.turtle = tu;
    // jellyfish over the coral garden
    const bellG = K.lathe([[0.001, 0.2], [0.12, 0.19], [0.2, 0.12], [0.24, 0.02], [0.22, 0.0], [0.001, 0.08]], 20);
    for (let i = 0; i < 6; i++) {
      const col = i % 2 ? '#f7a1c4' : '#9fd7f6';
      const j = K.group(10 + r() * 15, 2 + r() * 3, -22 + r() * 13, live);
      const bell = new THREE.Mesh(bellG, new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35, transparent: true, opacity: 0.6, roughness: 0.3, depthWrite: false }));
      j.add(bell);
      // the tentacles: one set of wavy lines
      const lp = [];
      for (let k = 0; k < 8; k++) { const ax = Math.cos(k * 0.8) * 0.13, az = Math.sin(k * 0.8) * 0.13; for (let q = 0; q < 6; q++) { const y0 = 0.02 - q * 0.13, y1 = y0 - 0.13; lp.push(ax + Math.sin(q) * 0.03, y0, az, ax + Math.sin(q + 1) * 0.03, y1, az); } }
      const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3));
      j.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.6 })));
      const y0 = j.position.y, ph = r() * 6;
      ups.push((t) => { const pulse = Math.sin(t * 2 + ph); bell.scale.set(1 + pulse * 0.08, 1 - pulse * 0.1, 1 + pulse * 0.08); j.position.y = y0 + Math.sin(t * 0.5 + ph) * 0.6; });
    }
    // squid hovering by the wreck's lamps
    for (let i = 0; i < 4; i++) {
      const sq = K.group(-4 + r() * 4, 3 + r() * 1.5, -21 + r() * 4, live);
      const sm = cm('#f3d9d0', { roughness: 0.4 });
      K.mesh(K.G.cone, sm, 0.07, 0.3, 0.07, 0, 0, 0, sq).rotation.x = Math.PI / 2;
      for (let k = 0; k < 6; k++) { const tn = K.cyl(0.008, 0.18, sm, Math.cos(k) * 0.03, Math.sin(k) * 0.03, -0.22, sq); tn.rotation.x = Math.PI / 2; }
      [-1, 1].forEach((sd) => K.mesh(K.G.sphereLo, K.ink, 0.016, 0.016, 0.016, sd * 0.05, 0.02, -0.06, sq).castShadow = false);
      mergeStatic(THREE, sq);
      const base = sq.position.clone(), ph = r() * 6;
      ups.push((t) => { const k = (t * 0.7 + ph) % 3; sq.position.set(base.x + Math.sin(t * 0.4 + ph) * 1.5, base.y + Math.sin(t + ph) * 0.2, base.z + (k < 0.4 ? k * 1.5 : 0.6 - (k - 0.4) * 0.23)); sq.rotation.y = Math.sin(t * 0.4 + ph) * 0.5; });
    }
  }

  /* ---------------- sun rays, the surface, bubbles and specks ---------------- */
  {
    const rayTex = (() => {
      if (typeof document === 'undefined') return null;
      const c = document.createElement('canvas'); c.width = 64; c.height = 256; const x = c.getContext('2d');
      const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(0.7, 'rgba(255,255,255,0.25)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = g; x.fillRect(0, 0, 64, 256);
      const h = x.createLinearGradient(0, 0, 64, 0); h.addColorStop(0, 'rgba(0,0,0,1)'); h.addColorStop(0.5, 'rgba(0,0,0,0)'); h.addColorStop(1, 'rgba(0,0,0,1)');
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = h; x.fillRect(0, 0, 64, 256);
      return new THREE.CanvasTexture(c);
    })();
    for (let i = 0; i < 9; i++) {
      const g = K.group(-24 + r() * 48, 0, -20 + r() * 40, live), w = 1.5 + r() * 2.5;
      const mat = new THREE.MeshBasicMaterial({ map: rayTex, color: '#e6fbff', transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
      [0, Math.PI / 2].forEach((a) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 15), mat); m.position.y = 7.5; m.rotation.y = a; m.raycast = () => {}; g.add(m); });
      g.rotation.z = 0.18; g.rotation.x = -0.1;
      const ph = r() * 6;
      ups.push((t) => { mat.opacity = 0.1 + Math.max(0, Math.sin(t * 0.35 + ph)) * 0.12; });
    }
    const surf = (() => {
      if (typeof document === 'undefined') return null;
      const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
      x.fillStyle = '#5fc4dc'; x.fillRect(0, 0, 128, 128); x.strokeStyle = 'rgba(230,252,255,0.8)'; x.lineWidth = 3;
      for (let i = 0; i < 14; i++) { x.beginPath(); const y = i * 9 + 4; x.moveTo(0, y); for (let k = 0; k <= 128; k += 8) x.lineTo(k, y + Math.sin(k * 0.12 + i) * 4); x.stroke(); }
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 14); return t;
    })();
    const sm = new THREE.Mesh(new THREE.PlaneGeometry(220, 220), new THREE.MeshBasicMaterial({ map: surf, color: '#bdf2ff', side: THREE.DoubleSide, transparent: true, opacity: 0.75, fog: false, depthWrite: false }));
    sm.rotation.x = -Math.PI / 2; sm.position.y = 14.8; sm.raycast = () => {}; live.add(sm);
    ups.push((t) => { if (surf) { surf.offset.x = t * 0.012; surf.offset.y = Math.sin(t * 0.2) * 0.05; } });
    // bubbles: rising from the clams, the wreck and the cliffs; specks drifting everywhere
    const bt = bubbleTex(THREE), dt = dotTex(THREE);
    const NB = 220, bp = new Float32Array(NB * 3), bs = [];
    const vents = [[3.2, 3.0], [-3.5, 7.5], [-6.5, -9.5], [12.8, -4.5], [-3, -19], [-20.5, -12], [18.5, -15], [24, 0]];
    for (let i = 0; i < NB; i++) { const v = vents[i % vents.length], wide = i % 3 === 0; bs.push([wide ? -28 + r() * 56 : v[0] + (r() - 0.5) * 0.6, r() * 14, wide ? -24 + r() * 48 : v[1] + (r() - 0.5) * 0.6, 0.5 + r() * 0.8, r() * 6]); }
    const bg = new THREE.BufferGeometry(); bg.setAttribute('position', new THREE.BufferAttribute(bp, 3));
    const bubbles = new THREE.Points(bg, new THREE.PointsMaterial({ map: bt, size: 0.16, transparent: true, depthWrite: false, opacity: 0.85, color: '#e6fbff' }));
    bubbles.frustumCulled = false; bubbles.raycast = () => {}; live.add(bubbles);
    const NS = 500, sp = new Float32Array(NS * 3), ss = [];
    for (let i = 0; i < NS; i++) ss.push([-30 + r() * 60, 0.3 + r() * 9, -26 + r() * 52, r() * 6, 0.1 + r() * 0.3]);
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    const specks = new THREE.Points(sg, new THREE.PointsMaterial({ map: dt, size: 0.07, transparent: true, depthWrite: false, opacity: 0.6, color: '#dffbff', blending: THREE.AdditiveBlending }));
    specks.frustumCulled = false; specks.raycast = () => {}; live.add(specks);
    let last = 0;
    ups.push((t) => {
      const d = Math.min(0.05, Math.max(0, t - last)); last = t;
      for (let i = 0; i < NB; i++) { const b = bs[i]; b[1] += b[3] * d; if (b[1] > 14.6) b[1] = 0.1; bp[i * 3] = b[0] + Math.sin(t * 2 + b[4]) * 0.08; bp[i * 3 + 1] = b[1]; bp[i * 3 + 2] = b[2] + Math.cos(t * 1.7 + b[4]) * 0.08; }
      bg.attributes.position.needsUpdate = true;
      for (let i = 0; i < NS; i++) { const q = ss[i]; sp[i * 3] = q[0] + Math.sin(t * q[4] + q[3]) * 0.7; sp[i * 3 + 1] = q[1] + Math.sin(t * q[4] * 1.3 + q[3] * 2) * 0.3; sp[i * 3 + 2] = q[2] + Math.cos(t * q[4] * 0.9 + q[3]) * 0.7; }
      sg.attributes.position.needsUpdate = true;
    });
    // the sunlight net on the sand: two layers drifting apart
    const ct = causticTex(THREE);
    if (ct) {
      [[0.11, 0.07, 1], [-0.08, 0.1, 1.37]].forEach(([vx, vz, sc], i) => {
        const tx = ct.clone(); tx.needsUpdate = true; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(9 * sc, 8 * sc);
        const m = new THREE.Mesh(new THREE.PlaneGeometry(64, 56), new THREE.MeshBasicMaterial({ map: tx, color: '#a8ecf8', transparent: true, opacity: 0.13, depthWrite: false, blending: THREE.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -2 - i }));
        m.rotation.x = -Math.PI / 2; m.position.y = 0.015 + i * 0.005; m.raycast = () => {}; live.add(m);
        ups.push((t) => { tx.offset.set(t * vx * 0.1, t * vz * 0.1); });
      });
    }
  }

  // the corals that sway (fans, anemones) and the shader time
  ups.push((t) => {
    uTime.value = t;
    for (const s of swayers) {
      if (s.anem) s.m.rotation.z = Math.sin(t * 1.4 + s.ph) * 0.08;
      else s.m.rotation.y = s.base + Math.sin(t * 0.8 + s.ph) * 0.18;
    }
  });

  const merged = mergeStatic(THREE, stat);
  keep.clear();

  const points = {
    spawn: [0, 0, 22], haili: [5.0, 0, 10.5], weir: [0, 0, -1], wreck: [-4, 0, -19], cove: [-20.5, 0, -12], coral: [18.5, 0, -15], mail: [-6, 0, 18.5],
  };
  const look = { sky: '#a8ecff', ground: '#2a6f7f', hemi: 1.05, sun: '#e6fdff', sunI: 1.5, rim: '#7fe0ee' };
  return { root, colliders, dyn: {}, points, look, size: [60, 52], lights, parts, currents, merged, update(t) { ups.forEach((f) => f(t)); } };
}
