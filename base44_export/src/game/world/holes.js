/* Hole queries: which hole is the cat inside, and is it close to a hole entrance. */
import { getLevel } from "@/game/data/levels/index.js";

export function holeAt(pos) {
  for (const hole of getLevel().holes || []) {
    const r = hole.inner;
    if (pos.x >= r.minX && pos.x <= r.maxX && pos.z >= r.minZ && pos.z <= r.maxZ) return hole;
  }
  return null;
}

export function nearestSafePoint(hole, pos) {
  let best = hole.safePoints[0];
  let bestD = Infinity;
  for (const sp of hole.safePoints) {
    const d = Math.hypot(sp.x - pos.x, sp.z - pos.z);
    if (d < bestD) {
      bestD = d;
      best = sp;
    }
  }
  return best;
}

export function isNearHole(pos, radius) {
  for (const hole of getLevel().holes || []) {
    for (const sp of hole.safePoints) {
      if (Math.hypot(sp.x - pos.x, sp.z - pos.z) <= radius) return true;
    }
  }
  return false;
}