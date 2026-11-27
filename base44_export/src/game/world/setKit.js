/* Pieces every model-set level builds the same way: the camera occluder proxies made from the
   colliders, the dog's and the cat's free-floor grids, a nav graph from a patrol list, and the
   flavor-can prop trio (can, glow, puff). */
import { createCan } from "@/game/models/kit.js";
import { isCameraOccluder } from "./cameraOccluders.js";
import { buildGrid, nearestIndex } from "@/game/ai/gridGraph.js";
import { groundHeightAt } from "@/game/world/ground.js";
import { TUNING } from "@/game/data/tuning.js";

const DOG_CELL = 0.5;
const CAT_CELL = 0.35;

// the cardboard box the flow hides in is a collider of its own (its mesh is the kit box)
export function addBoxCollider(colliders, b) {
  colliders.push({
    minX: b.x - 0.4,
    maxX: b.x + 0.4,
    minZ: b.z - 0.4,
    maxZ: b.z + 0.4,
    y0: 0,
    y1: 0.5,
  });
}

/* The floor a body stands on: the lowest floor near its footprint, so a terrace's own retaining face
   still counts from below and a wall on the upper terrace still counts from there. */
const FLOOR_PROBE = 0.5;
function floorUnder(c) {
  const cx = (c.minX + c.maxX) / 2;
  const cz = (c.minZ + c.maxZ) / 2;
  let min = groundHeightAt(cx, cz);
  const pts = [
    [c.minX - FLOOR_PROBE, c.minZ - FLOOR_PROBE],
    [c.maxX + FLOOR_PROBE, c.minZ - FLOOR_PROBE],
    [c.minX - FLOOR_PROBE, c.maxZ + FLOOR_PROBE],
    [c.maxX + FLOOR_PROBE, c.maxZ + FLOOR_PROBE],
  ];
  for (const [x, z] of pts) min = Math.min(min, groundHeightAt(x, z));
  return min;
}

// the camera's occluders: invisible proxies made from the colliders, so the height rule decides
export function occludersFor(THREE, colliders, scene) {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ visible: false });
  const meshes = [];
  for (const c of colliders) {
    if (!isCameraOccluder(c.y0, c.y1, floorUnder(c))) continue;
    const m = new THREE.Mesh(
      new THREE.BoxGeometry(c.maxX - c.minX, c.y1 - c.y0, c.maxZ - c.minZ),
      mat,
    );
    m.position.set((c.minX + c.maxX) / 2, (c.y0 + c.y1) / 2, (c.minZ + c.maxZ) / 2);
    group.add(m);
    meshes.push(m);
  }
  scene.add(group);
  return meshes;
}

// the dog's grid (0.5 m) and the cat's (0.35 m, Tiny), both on the free floor
export function gridsFor(level, colliders) {
  const b = level.inner;
  const area = {
    minX: b.minX + 0.4,
    maxX: b.maxX - 0.4,
    minZ: b.minZ + 0.4,
    maxZ: b.maxZ - 0.4,
    colliders,
  };
  const dogGrid = buildGrid({ ...area, cell: DOG_CELL, radius: TUNING.dog.radius, height: TUNING.dog.height });
  const catGrid = buildGrid({
    ...area,
    cell: CAT_CELL,
    radius: TUNING.forms.tiny.radius,
    height: TUNING.forms.tiny.height,
  });
  catGrid.portals = level.crawlPortals || [];
  return { dogGrid, catGrid };
}

// one dog's waypoints: the graph nodes, the patrol order and where it starts
export function graphFor(dogGrid, patrol, startPoint, boxProp) {
  const sx = startPoint ? startPoint[0] : 0;
  const sz = startPoint ? startPoint[2] : 0;
  const idx = nearestIndex(dogGrid, sx, sz);
  const startNode = dogGrid.nodes[idx] || { x: sx, z: sz };
  return {
    nodes: dogGrid.nodes,
    adj: dogGrid.adj,
    start: { x: startNode.x, z: startNode.z, yaw: 0 },
    patrol: (patrol || []).map(([x, z]) => nearestIndex(dogGrid, x, z)).filter((i) => i >= 0),
    boxSpot: nearestIndex(dogGrid, boxProp.x, boxProp.z),
  };
}

// the flavor can the flow takes: the mesh, the glow behind it and the one-shot puff
export function canProps(THREE, scene, p, label) {
  const can = createCan(THREE, { label: label || "#c9733a" });
  can.position.set(p[0], p[1], p[2]);
  scene.add(can);
  const glow = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 12),
    new THREE.MeshBasicMaterial({ color: "#ff8fbe", transparent: true, opacity: 0, depthWrite: false }),
  );
  glow.position.set(p[0], p[1] + 0.08, p[2]);
  scene.add(glow);
  const puffMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 14, 10),
    new THREE.MeshBasicMaterial({ color: "#f7a8c8", transparent: true, opacity: 0, depthWrite: false }),
  );
  puffMesh.visible = false;
  scene.add(puffMesh);
  const puff = {
    t: 1,
    burst(x, y, z) {
      this.t = 0;
      puffMesh.position.set(x, y, z);
      puffMesh.scale.setScalar(0.4);
      puffMesh.visible = true;
    },
  };
  const setWarn = (k) => {
    can.scale.setScalar(1 + 0.3 * k);
    glow.material.opacity = 0.34 * k;
  };
  const update = () => {
    if (puff.t >= 1) return;
    puff.t = Math.min(1, puff.t + 0.06);
    puffMesh.scale.setScalar(0.4 + puff.t * 1.9);
    puffMesh.material.opacity = 0.5 * (1 - puff.t);
    puffMesh.position.y += 0.004;
    if (puff.t >= 1) puffMesh.visible = false;
  };
  return { can, glow, puff, setWarn, update };
}