/* Which solids the third-person camera must not pass through.
   Only bodies standing in the camera's path count: walls, shop fronts, columns, doors, houses and
   anything taller than 1.2 m that starts at the floor. Benches, counters, stools, tables, plants,
   crates, carts, ceilings and lamps sit below or above that path, so the camera may pass through
   them instead of being pulled in.
   The heights are measured from the floor under the body, not from y = 0, so a wall standing on an
   upper terrace (or a terrace's own retaining face, seen from below) still pulls the camera in. */

export const OCCLUDER_TOP = 1.2; // a body must reach this high above its floor to block the camera
export const OCCLUDER_BOTTOM = 1.6; // ...and must start below this (ceilings, lamps, sign boards never block)

export function isCameraOccluder(y0 = 0, y1 = 0, floorY = 0) {
  return y0 - floorY < OCCLUDER_BOTTOM && y1 - floorY >= OCCLUDER_TOP;
}

/* A set piece blocks the camera when any one of its own bodies does. */
export function pieceBlocksCamera(colliders, floorY = 0) {
  if (!colliders) return false;
  for (const c of colliders) if (isCameraOccluder(c.y0, c.y1, floorY)) return true;
  return false;
}