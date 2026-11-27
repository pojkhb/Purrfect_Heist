/* Purrfect Heist: Midnight Bites of Taiwan — models part 14: scenery_vault.js — the moving night-snack vault city (finale) set pieces.
   Importing this file registers more kinds for piece(THREE, kind, opts) from scenery.js (same rules: faces +Z, colliders, points):
     container (vault-box wall), truck, vaultDoor (setLock(i, open), setOpen(0..1)), cityGate (setOpen), powerBox (setOn), duct (two flow points),
     lift (setRaise), cage (setDown; a ring fence), partition (the pushable board), controlBox, console (setActive), leverStand (setLever),
     pedal (setDown), lightRig (setOn), confBox (setOpen, setSensor), fanUnit (setDir(0 = left, 1 = right), setSpin), plazaRing, bridgePlanks (setOut(0..1))
   Deep blue-grey steel, brass, and the colours of the confiscated region cans. A fictional place, not a real city.
*/
import { kit, createFishbone, createCan } from './kit.js';
import { addPieces, H } from './scenery.js';
const { tmat, uvBox, mk } = H;
const STEEL = '#5b6577', DARK = '#3f4756', BRASS = '#c9a25a';
const mark = (THREE, K, p, x, y, z, s) => { const g = K.group(x, y, z, p); g.add(createFishbone(THREE, '#f6e7c8', 0.3 * s)); [0.8, -0.8].forEach(a => { K.rbox(0.22 * s, 0.035 * s, 0.02, 0.01, '#f6e7c8', 0, 0, 0.012, g).rotation.z = a; }); return g; };

const VAULT = {
  container(c) { const { THREE, K, o, root } = c, w = o.w || 4, h = o.h || 2.6, d = o.d || 0.6, col = o.color || STEEL;
    mk(THREE, uvBox(THREE, w, h, d, 0.6, 0.6), tmat(THREE, 'shutter', null, 0, { color: col }), 0, h / 2, 0, root);
    [-1, 1].forEach(s => K.rbox(0.12, h + 0.04, d + 0.04, 0.02, BRASS, s * (w / 2 - 0.06), h / 2, 0, root)); K.rbox(w, 0.1, d + 0.06, 0.02, DARK, 0, h - 0.05, 0, root);
    if (o.mark !== false) mark(THREE, K, root, 0, h * 0.55, d / 2 + 0.01, 1.4);
    c.col(0, 0, w, d, 0, h); },
  truck(c) { const { THREE, K, o, root } = c, col = o.color || '#4b6d6c';
    mk(THREE, uvBox(THREE, 4.2, 2.4, 2.2, 0.6, 0.6), tmat(THREE, 'shutter', null, 0, { color: col }), -0.6, 1.6, 0, root);
    K.rbox(1.6, 1.8, 2.1, 0.2, '#d9d2c2', 2.4, 1.3, 0, root); K.rbox(0.05, 0.7, 1.7, 0.02, K.glow('#bfe3ea', 0.3), 3.2, 1.7, 0, root);
    [-2.2, -0.9, 2.4].forEach(x => [-1, 1].forEach(s => { K.torus(0.36, 0.14, '#2b2b2e', x, 0.42, s * 1.0, root); K.cyl(0.2, 0.12, '#9aa0a3', x, 0.42, s * 1.04, root).rotation.x = Math.PI / 2; }));
    mark(THREE, K, root, -0.6, 1.7, 1.11, 2); c.col(0, 0, 6.4, 2.3, 0, 2.8); },
  vaultDoor(c) { const { THREE, K, o, root } = c, W = o.wall || 6, h = 3.4, t = 0.7, R = 1.5;
    [-1, 1].forEach(s => { K.rbox((W - 3.4) / 2, h, t, 0.04, DARK, s * (W / 2 - (W - 3.4) / 4), h / 2, 0, root); c.col(s * (W / 2 - (W - 3.4) / 4), 0, (W - 3.4) / 2, t, 0, h); });
    K.rbox(3.4, h - 3.1, t, 0.04, DARK, 0, 3.1 + (h - 3.1) / 2, 0, root); K.torus(R + 0.1, 0.12, BRASS, 0, R + 0.05, t / 2, root);
    const door = K.group(-R, 0, t / 2, root), disk = K.cyl(R, 0.3, '#7d8695', R, R + 0.05, 0.15, door); disk.rotation.x = Math.PI / 2;
    K.torus(0.5, 0.06, BRASS, R, R + 0.05, 0.32, door); for (let i = 0; i < 6; i++) K.rbox(0.08, 0.5, 0.08, 0.02, BRASS, R + Math.cos(i * 1.047) * 0.5, R + 0.05 + Math.sin(i * 1.047) * 0.5, 0.34, door).rotation.z = i * 1.047;
    const locks = [-0.9, 0, 0.9].map(x => { const m = K.ball(0.16, 0.16, 0.1, K.glow('#e8604c', 1.4), x, h - 0.15, t / 2 + 0.06, root); m.castShadow = false; return m; });
    mark(THREE, K, root, 0, h - 0.6, t / 2 + 0.02, 1.2);
    const setLock = (i, open) => { const m = locks[i]; if (!m) return; m.material.color.set(open ? '#7fe3a0' : '#e8604c'); m.material.emissive.set(open ? '#7fe3a0' : '#e8604c'); };
    locks.forEach(m => { m.material = m.material.clone(); });
    const setOpen = k => { door.rotation.y = -k * 1.6; }; setOpen(0);
    c.pt('front', 0, 0, t / 2 + 0.8); c.pt('inside', 0, 0, -t / 2 - 0.9);
    return { setLock, setOpen, dyn: { door: { x: 0, z: 0, w: 3.4, d: t, y0: 0, y1: 3.1 } } }; },
  cityGate(c) { const { K, o, root } = c, w = o.w || 3, h = o.h || 2.6, bars = K.group(0, 0, 0, root);
    [-1, 1].forEach(s => { K.rbox(0.3, h + 0.3, 0.4, 0.04, DARK, s * (w / 2 + 0.15), (h + 0.3) / 2, 0, root); c.col(s * (w / 2 + 0.15), 0, 0.3, 0.4, 0, h + 0.3); });
    K.rbox(w + 0.6, 0.3, 0.4, 0.04, DARK, 0, h + 0.15, 0, root); for (let x = -w / 2 + 0.2; x <= w / 2 - 0.1; x += 0.3) K.rbox(0.06, h, 0.06, 0.02, BRASS, x, h / 2, 0, bars);
    [0.5, h - 0.4].forEach(y => K.rbox(w, 0.08, 0.08, 0.02, BRASS, 0, y, 0, bars)); const lamp = K.ball(0.1, 0.1, 0.1, K.glow('#e8604c', 1.5), 0, h + 0.4, 0.2, root);
    lamp.material = lamp.material.clone();
    return { setOpen(k) { bars.position.y = k * (h - 0.2); bars.visible = k < 0.98; lamp.material.color.set(k > 0.5 ? '#7fe3a0' : '#e8604c'); lamp.material.emissive.copy(lamp.material.color); }, dyn: { gate: { x: 0, z: 0, w, d: 0.2, y0: 0, y1: h } } }; },
  powerBox(c) { const { K, root } = c;
    K.rbox(1.2, 1.6, 0.7, 0.05, '#4b6d6c', 0, 0.8, 0, root); K.rbox(0.36, 0.24, 0.04, 0.02, '#1c1a1a', 0, 0.12, 0.36, root);           // tiny hatch at the bottom
    K.rbox(0.5, 0.3, 0.04, 0.02, '#f2c14e', 0, 1.25, 0.36, root); const bulb = K.ball(0.08, 0.08, 0.08, K.glow('#e8604c', 1.4), 0.4, 1.5, 0.36, root); bulb.material = bulb.material.clone();
    K.cyl(0.05, 1.4, '#8a8f92', -0.4, 2.2, -0.2, root); c.pt('hatch', 0, 0, 0.6); c.col(0, 0, 1.2, 0.7, 0, 1.6);
    return { setOn(on) { bulb.material.color.set(on ? '#7fe3a0' : '#e8604c'); bulb.material.emissive.copy(bulb.material.color); } }; },
  duct(c) { const { K, o, root } = c, L = o.len || 3, r = 0.38;
    const tube = K.cyl(r, L, '#8a8f92', 0, r + 0.1, 0, root); tube.rotation.z = Math.PI / 2; for (let x = -L / 2 + 0.3; x < L / 2; x += 0.8) K.torus(r + 0.02, 0.03, '#6f7680', x, r + 0.1, 0, root).rotation.y = Math.PI / 2;
    [-1, 1].forEach(s => { K.torus(r, 0.05, '#5b6577', s * L / 2, r + 0.1, 0, root).rotation.y = Math.PI / 2; const ring = K.torus(r + 0.15, 0.02, K.glow('#7fe3d0', 0.6), s * (L / 2 + 0.45), 0.02, 0, root); ring.rotation.x = Math.PI / 2; ring.castShadow = false; });
    c.pt('a', -L / 2 - 0.45, 0, 0); c.pt('b', L / 2 + 0.45, 0, 0); c.col(0, 0, L, r * 2 + 0.1, 0, r * 2 + 0.2); },
  lift(c) { const { K, o, root } = c, w = o.w || 2.2, d = o.d || 2.2, top = K.group(0, 0, 0, root);
    K.rbox(w, 0.12, d, 0.03, '#7d8695', 0, 0.06, 0, top); [-1, 1].forEach(s => K.rbox(w, 0.04, 0.12, 0.01, '#f2c14e', 0, 0.13, s * (d / 2 - 0.06), top));
    const legs = [-1, 1].map(s => { const l = K.rbox(0.08, 0.08, d * 0.9, 0.02, DARK, s * (w / 2 - 0.2), 0, 0, root); return l; });
    K.rbox(0.3, 1.1, 0.3, 0.04, '#4b6d6c', w / 2 + 0.35, 0.55, -d / 2 + 0.2, root); K.ball(0.1, 0.06, 0.1, K.glow('#f2c14e', 1), w / 2 + 0.35, 1.13, -d / 2 + 0.2, root);
    c.pt('pad', 0, 0, 0); c.pt('button', w / 2 + 0.35, 0, -d / 2 + 0.6);
    return { setRaise(k) { top.position.y = k * 1.4; legs.forEach(l => { l.position.y = k * 0.7; l.rotation.x = 0.6 * k; }); } }; },
  cage(c) { const { THREE, K, o, root } = c, R = o.r || 8.3, n = 28, g = K.group(0, 0, 0, root), net = new THREE.MeshStandardMaterial({ color: '#9fd8e6', transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false });
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; K.cyl(0.06, 3.0, BRASS, Math.cos(a) * R, 1.5, Math.sin(a) * R, g); }
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(R, R, 2.8, 56, 1, true), net); ring.position.y = 1.5; g.add(ring); K.torus(R, 0.05, BRASS, 0, 3.0, 0, g).rotation.x = Math.PI / 2;
    const setDown = k => { g.position.y = (k - 1) * 3.2; g.visible = k > 0.01; }; setDown(o.down || 0);
    const segs = []; for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * Math.PI * 2; segs.push({ x: Math.cos(a) * R, z: Math.sin(a) * R }); }
    return { setDown, segs, R }; },
  partition(c) { const { K, root } = c; K.rbox(0.2, 2.0, 2.4, 0.04, '#8a6a50', 0, 1.1, 0, root); [-1, 1].forEach(s => K.rbox(0.5, 0.12, 0.2, 0.03, DARK, 0, 0.06, s * 1.0, root));
    K.rbox(0.24, 0.4, 2.44, 0.04, '#f2c14e', 0, 1.6, 0, root); c.col(0, 0, 0.5, 2.4, 0, 2.1); },
  controlBox(c) { const { K, root } = c; K.rbox(0.8, 1.0, 0.6, 0.04, '#4b6d6c', 0, 0.5, 0, root); K.rbox(0.3, 0.22, 0.04, 0.02, '#1c1a1a', 0, 0.11, 0.31, root);
    K.ball(0.07, 0.04, 0.07, K.glow('#7fe3d0', 1.2), 0, 1.02, 0.1, root); c.pt('hatch', 0, 0, 0.5); c.col(0, 0, 0.8, 0.6, 0, 1.0); },
  console(c) { const { K, root } = c; K.rbox(1.2, 0.9, 0.6, 0.05, DARK, 0, 0.45, 0, root); const scr = K.rbox(1.0, 0.5, 0.06, 0.02, K.glow('#3f6e9e', 0.5), 0, 1.15, -0.2, root); scr.rotation.x = -0.3;
    scr.material = scr.material.clone(); for (let i = 0; i < 4; i++) K.ball(0.05, 0.03, 0.05, ['#e8604c', '#f2c14e', '#7fe3a0', '#7fe3d0'][i], -0.36 + i * 0.24, 0.92, 0.12, root);
    c.pt('use', 0, 0, 0.7); c.col(0, 0, 1.2, 0.6, 0, 1.0);
    return { setActive(on) { scr.material.emissiveIntensity = on ? 2.2 : 0.5; scr.material.emissive.set(on ? '#7fe3a0' : '#3f6e9e'); } }; },
  leverStand(c) { const { K, root } = c; K.rbox(0.5, 0.9, 0.4, 0.04, DARK, 0, 0.45, 0, root); const lv = K.group(0, 0.9, 0, root); K.rbox(0.06, 0.6, 0.06, 0.02, BRASS, 0, 0.3, 0, lv); K.ball(0.08, 0.08, 0.08, '#c2412e', 0, 0.62, 0, lv);
    c.pt('use', 0, 0, 0.6); c.col(0, 0, 0.5, 0.4, 0, 0.9); const setLever = k => { lv.rotation.x = 0.7 - k * 1.4; }; setLever(0); return { setLever }; },
  pedal(c) { const { K, root } = c; K.rbox(1.2, 0.08, 1.2, 0.03, DARK, 0, 0.04, 0, root); const p = K.rbox(0.9, 0.08, 0.9, 0.03, '#f2c14e', 0, 0.12, 0, root); const lk = K.ball(0.08, 0.08, 0.08, K.glow('#e8604c', 1.2), 0.55, 0.2, 0.55, root); lk.material = lk.material.clone();
    c.pt('pad', 0, 0, 0); return { setDown(k, latched) { p.position.y = 0.12 - k * 0.06; lk.material.color.set(latched ? '#7fe3a0' : '#e8604c'); lk.material.emissive.copy(lk.material.color); } }; },
  lightRig(c) { const { THREE, K, o, root } = c, Hh = o.h || 3.2; K.cyl(0.1, Hh, DARK, 0, Hh / 2, 0, root); K.cyl(0.4, 0.1, DARK, 0, 0.05, 0, root); c.col(0, 0, 0.5, 0.5, 0, Hh);
    const head = K.group(0, Hh, 0, root); K.cyl(0.3, 0.45, '#7d8695', 0, 0, 0.1, head).rotation.x = Math.PI / 2; const lens = K.cyl(0.26, 0.04, K.glow('#fff1c4', 2.2), 0, 0, 0.34, head); lens.rotation.x = Math.PI / 2; lens.material = lens.material.clone();
    head.rotation.x = 0.35; const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 2.2, 9, 20, 1, true), K.basic('#fff1c4', 0.07, true)); beam.rotation.x = Math.PI / 2; beam.position.z = 4.8; head.add(beam);
    return { setOn(on) { beam.visible = !!on; lens.material.emissiveIntensity = on ? 2.4 : 0.2; } }; },
  confBox(c) { const { THREE, K, o, root } = c, col = o.label || '#c9733a', lid = K.group(0, 1.0, -0.5, root);
    K.rbox(1.6, 1.0, 1.0, 0.05, STEEL, 0, 0.5, 0, root); K.rbox(1.64, 0.1, 1.04, 0.03, BRASS, 0, 0.3, 0, root); K.rbox(1.62, 0.08, 1.02, 0.03, '#7d8695', 0, 0.04, 0.5, lid);
    const cn = createCan(THREE, { label: col }); cn.scale.setScalar(1.6); cn.position.set(0, 1.0, 0.0); root.add(cn); cn.visible = false;
    const sensor = K.rbox(1.8, 0.04, 0.04, 0.01, K.glow('#e8604c', 2), 0, 0.3, -0.75, root); sensor.material = sensor.material.clone(); sensor.visible = false;
    c.pt('check', 0, 0, 1.0); c.col(0, 0, 1.6, 1.0, 0, 1.05);
    return { setOpen(k) { lid.rotation.x = -k * 1.6; cn.visible = k > 0.3; }, setSensor(on) { sensor.visible = !!on; } }; },
  fanUnit(c) { const { K, root } = c; K.rbox(1.6, 1.6, 0.8, 0.05, DARK, 0, 0.8, 0, root); const bl = K.group(0, 0.85, 0.42, root); K.torus(0.62, 0.05, BRASS, 0, 0.85, 0.42, root);
    for (let i = 0; i < 4; i++) { const g = K.group(0, 0, 0, bl); g.rotation.z = i * Math.PI / 2; K.rbox(0.55, 0.16, 0.03, 0.05, '#d9d2c2', 0.3, 0, 0, g); }
    const arrow = K.group(0, 1.85, 0.2, root); K.rbox(0.5, 0.1, 0.04, 0.02, '#f6e7c8', 0, 0, 0, arrow); K.cone(0.12, 0.2, '#f6e7c8', 0.33, 0, 0, arrow).rotation.z = -Math.PI / 2;
    let on = false; c.pt('use', 0, 0, 0.8); c.col(0, 0, 1.6, 0.8, 0, 1.6);
    return { setDir(k) { arrow.rotation.y = k ? 0 : Math.PI; }, setSpin(v) { on = !!v; }, update(t) { if (on) bl.rotation.z = t * 12; } }; },
  plazaRing(c) { const { THREE, K, o, root } = c, R = o.r || 8; const disk = mk(THREE, new THREE.CircleGeometry(R, 64), tmat(THREE, 'stone', null, 0, { color: '#aab3c2' }), 0, 0.004, 0, root, false); disk.rotation.x = -Math.PI / 2;
    const uv = disk.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * R / 0.8, uv.getY(i) * R / 0.8);
    [R - 0.15, R * 0.55, R * 0.2].forEach(r => { const m = new THREE.Mesh(new THREE.RingGeometry(r - 0.06, r + 0.06, 64), K.matte(BRASS, { metalness: 0.4, roughness: 0.5 })); m.rotation.x = -Math.PI / 2; m.position.y = 0.008; root.add(m); });
    const f = createFishbone(THREE, BRASS, 3.2); f.rotation.x = -Math.PI / 2; f.position.y = 0.01; root.add(f); },
  bridgePlanks(c) { const { K, o, root } = c, L = o.len || 2, n = o.n || 5, planks = [];
    for (let i = 0; i < n; i++) planks.push(K.rbox(1.6, 0.08, L / n - 0.04, 0.02, '#8a6a50', 0, -0.04, -L / 2 + (i + 0.5) * L / n, root));
    [-1, 1].forEach(s => K.rbox(0.06, 0.06, L, 0.01, '#5a3422', s * 0.85, 0.5, 0, root));
    return { setOut(k) { planks.forEach((p, i) => { const f = Math.min(1, Math.max(0, k * n - i)); p.position.y = -0.04 - f * 3; p.visible = f < 0.99; }); } }; }
};
addPieces(VAULT);
