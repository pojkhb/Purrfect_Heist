/* Builds the storybook graybox room from the layout data (walls, platform, ramp, counter, bench, paw prints). */
import { isCameraOccluder } from "./cameraOccluders.js";

export function buildRoom(THREE, K, ROOM) {
  const group = new THREE.Group();
  const colliders = [];
  const cameraMeshes = [];

  const mat = (color) =>
    K
      ? K.matte(color)
      : new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0 });
  const colorFor = (kind) => ROOM.colors[kind] || ROOM.colors.tunnel;

  const floorW = ROOM.inner.maxX - ROOM.inner.minX;
  const floorD = ROOM.inner.maxZ - ROOM.inner.minZ;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(floorW, floorD), mat(ROOM.colors.floor));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set((ROOM.inner.minX + ROOM.inner.maxX) / 2, 0, (ROOM.inner.minZ + ROOM.inner.maxZ) / 2);
  floor.receiveShadow = true;
  group.add(floor);

  for (const b of ROOM.boxes) {
    // collider-only boxes (a prop builds the visible mesh) and the box prop itself
    if (b.kind === "box" || b.mesh === false) {
      colliders.push({ ...b });
      continue;
    }
    const w = b.maxX - b.minX;
    const h = b.y1 - b.y0;
    const d = b.maxZ - b.minZ;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(colorFor(b.kind)));
    mesh.position.set((b.minX + b.maxX) / 2, (b.y0 + b.y1) / 2, (b.minZ + b.maxZ) / 2);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
    colliders.push({ ...b });
    // the camera only pulls in for bodies in its path: low furniture is walked around, not zoomed for
    if (isCameraOccluder(b.y0, b.y1)) cameraMeshes.push(mesh);
  }

  // ramp slab (walkable surface, not a collider) — only levels with a ramp have one
  const r = ROOM.ramp;
  if (r) {
    const rw = r.maxX - r.minX;
    const rl = r.maxZ - r.minZ;
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(rw, 0.08, Math.hypot(rl, r.height)),
      mat(ROOM.colors.platform || ROOM.colors.floor),
    );
    slab.position.set((r.minX + r.maxX) / 2, r.height / 2 - 0.03, (r.minZ + r.maxZ) / 2);
    slab.rotation.x = Math.atan2(r.height, rl);
    slab.castShadow = true;
    slab.receiveShadow = true;
    group.add(slab);
  }

  // paw-print decals
  const pawMat = mat(ROOM.colors.paw);
  const padGeo = new THREE.SphereGeometry(0.035, 12, 8);
  const toeGeo = new THREE.SphereGeometry(0.014, 8, 6);
  for (const path of ROOM.pawPaths || []) {
    path.forEach((p, i) => {
      const next = path[Math.min(path.length - 1, i + 1)];
      const rot = Math.atan2(next.x - p.x, next.z - p.z);
      const g = new THREE.Group();
      const pad = new THREE.Mesh(padGeo, pawMat);
      pad.scale.set(1, 0.22, 1.25);
      pad.position.set(0, 0.012, -0.012);
      g.add(pad);
      for (let t = 0; t < 4; t++) {
        const toe = new THREE.Mesh(toeGeo, pawMat);
        toe.scale.set(1, 0.22, 1.2);
        const a = (t - 1.5) * 0.42;
        toe.position.set(Math.sin(a) * 0.034, 0.012, 0.032 + Math.cos(a) * 0.004);
        g.add(toe);
      }
      g.position.set(p.x, 0, p.z);
      g.rotation.y = rot;
      group.add(g);
    });
  }

  // warm amber lamps
  for (const lamp of ROOM.lamps || []) {
    const light = new THREE.PointLight("#ffcf8a", 12, 8, 2);
    light.position.set(lamp.x, lamp.y, lamp.z);
    group.add(light);
    const shade = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), mat("#ffe4b0"));
    shade.position.copy(light.position);
    group.add(shade);
  }

  return { group, colliders, cameraMeshes };
}