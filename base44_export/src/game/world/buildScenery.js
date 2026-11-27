/* Dresses a level with the storybook set pieces from models/scenery.js.
   The level's `boxes` stay the colliders (validated at load) and the pieces are only the look,
   standing exactly where their graybox stood. A piece becomes a camera occluder only when one of
   its own bodies stands in the camera's path (cameraOccluders.js): walls, shop fronts, columns,
   doors and anything taller than 1.2 m — never benches, counters, stools, tables, plants, crates,
   carts, ceilings or lamps, which the camera simply passes through. */
import { piece, place } from "@/game/models/scenery.js";
import { pieceBlocksCamera } from "./cameraOccluders.js";

export function buildScenery(THREE, level) {
  const group = new THREE.Group();
  const occluders = [];
  const updaters = [];
  for (const s of level.scenery || []) {
    const p = piece(THREE, s.kind, s.opts || {});
    if (s.y != null) p.root.position.y = s.y;
    place(p, s.x || 0, s.z || 0, s.turns || 0, group);
    if (pieceBlocksCamera(p.colliders)) p.root.traverse((o) => { if (o.isMesh) occluders.push(o); });
    if (p.update) updaters.push(p.update);
  }
  return { group, occluders, updaters };
}