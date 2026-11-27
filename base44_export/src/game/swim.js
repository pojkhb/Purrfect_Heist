/* Under the sea (Penghu) nobody walks: Miru and the dogs float at any depth. What they can rest on and
   what they bump their heads on comes from the same boxes the walls are made of: a box whose top is under
   the feet is a floor, a box whose bottom is over the head is a roof. The sea floor itself is the level's
   ground (world/ground.js), and nobody swims out of the water (TUNING.swim.ceiling). */
import { groundHeightAt } from "@/game/world/ground.js";

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

function overlaps(c, x, z, r) {
  const cx = clamp(x, c.minX, c.maxX);
  const cz = clamp(z, c.minZ, c.maxZ);
  const dx = x - cx;
  const dz = z - cz;
  return dx * dx + dz * dz < r * r;
}

// the highest thing under a body at (x, z) whose feet are at `feet` (a box top within reach below the feet)
export function floorUnder(colliders, x, z, r, feet) {
  let y = groundHeightAt(x, z);
  for (const c of colliders) {
    if (c.y1 > feet + 0.3 || c.y1 <= y) continue;
    if (overlaps(c, x, z, r * 0.7)) y = c.y1;
  }
  return y;
}

// the lowest thing over a body whose head is at `top` (a box bottom within reach above the head)
export function roofOver(colliders, x, z, r, top) {
  let y = Infinity;
  for (const c of colliders) {
    if (c.y0 < top - 0.3 || c.y0 >= y) continue;
    if (overlaps(c, x, z, r * 0.7)) y = c.y0;
  }
  return y;
}

// a height clamped between what is under a body and what is over it (and under the water's surface)
export function clampDepth(colliders, x, z, r, height, feet, want, ceiling) {
  const lo = floorUnder(colliders, x, z, r, feet);
  const hi = Math.min(roofOver(colliders, x, z, r, feet + height) - height, ceiling);
  return clamp(want, lo, Math.max(lo, hi));
}
