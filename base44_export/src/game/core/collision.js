/* Floor-plane collision against axis-aligned boxes with an optional clearance underneath. */
import { TUNING } from "@/game/data/tuning.js";

const C = TUNING.collision;

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// A box blocks the cat when its solid part overlaps the cat's body span. Anything whose top sits
// less than the step height above the feet is walked over (terrace tops, stair treads, kerbs).
export function boxBlocks(box, feetY, height) {
  return box.y0 < feetY + height - C.epsilon && box.y1 > feetY + C.stepHeight;
}

export function circleOverlapsBox(x, z, r, box) {
  const cx = clamp(x, box.minX, box.maxX);
  const cz = clamp(z, box.minZ, box.maxZ);
  const dx = x - cx;
  const dz = z - cz;
  return dx * dx + dz * dz < r * r - C.epsilon;
}

function pushOut(pos, radius, boxes, feetY, height) {
  let hit = false;
  for (const b of boxes) {
    if (!boxBlocks(b, feetY, height)) continue;
    const cx = clamp(pos.x, b.minX, b.maxX);
    const cz = clamp(pos.z, b.minZ, b.maxZ);
    const dx = pos.x - cx;
    const dz = pos.z - cz;
    const d2 = dx * dx + dz * dz;
    if (d2 > radius * radius) continue;
    if (d2 > 1e-10) {
      const d = Math.sqrt(d2);
      pos.x = cx + (dx / d) * radius;
      pos.z = cz + (dz / d) * radius;
    } else {
      // centre is inside the box: leave through the nearest side
      const left = pos.x - b.minX;
      const right = b.maxX - pos.x;
      const back = pos.z - b.minZ;
      const front = b.maxZ - pos.z;
      const m = Math.min(left, right, back, front);
      if (m === left) pos.x = b.minX - radius;
      else if (m === right) pos.x = b.maxX + radius;
      else if (m === back) pos.z = b.minZ - radius;
      else pos.z = b.maxZ + radius;
    }
    hit = true;
  }
  return hit;
}

// Move a circle on the floor plane, sliding along walls, in small sub-steps.
export function moveCircle(pos, dx, dz, radius, boxes, feetY, height) {
  const dist = Math.hypot(dx, dz);
  if (dist < 1e-6) return;
  const steps = Math.max(1, Math.ceil(dist / C.subStep));
  const sx = dx / steps;
  const sz = dz / steps;
  for (let i = 0; i < steps; i++) {
    pos.x += sx;
    pos.z += sz;
    for (let k = 0; k < C.iterations; k++) {
      if (!pushOut(pos, radius, boxes, feetY, height)) break;
    }
  }
}

// Does a collider of this size fit at this spot?
export function canFit(x, z, radius, height, feetY, boxes) {
  for (const b of boxes) {
    if (!boxBlocks(b, feetY, height)) continue;
    if (circleOverlapsBox(x, z, radius, b)) return false;
  }
  return true;
}