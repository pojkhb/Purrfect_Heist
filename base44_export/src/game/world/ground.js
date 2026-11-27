/* Floor height under a body: a flat floor, plus a ramp slope and a platform top when the level has
   them. A level with several heights (Jiufen) lists floor rectangles and stair ramps instead: the
   ramp under the point wins, then the floor rectangle it sits in. */
import { getLevel } from "@/game/data/levels/index.js";

const inside = (r, x, z) => !!r && x >= r.minX && x <= r.maxX && z >= r.minZ && z <= r.maxZ;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function groundHeightAt(x, z) {
  const level = getLevel();

  const floors = level.floors;
  if (floors && floors.length) {
    const ramps = level.ramps || [];
    for (const r of ramps) {
      if (!inside(r, x, z)) continue;
      const k = clamp01((r.maxZ - z) / (r.maxZ - r.minZ));
      return r.yAtMaxZ + (r.yAtMinZ - r.yAtMaxZ) * k;
    }
    for (const f of floors) if (inside(f, x, z)) return f.y;
    return 0;
  }

  const p = level.platform;
  if (inside(p, x, z)) return p.height;
  const r = level.ramp;
  if (inside(r, x, z)) {
    const k = (r.maxZ - z) / (r.maxZ - r.minZ);
    return r.height * clamp01(k);
  }
  return 0;
}