/* Sight tests against the room's box colliders: 3D segments for the eyes, 2D rays for the floor cone. */
import { boxBlocks } from "@/game/core/collision.js";

const EPS = 1e-6;

// Does the box's solid part (y0..y1 — a clearance underneath never blocks) cut this segment?
export function segmentBlocked(ax, ay, az, bx, by, bz, colliders) {
  const dx = bx - ax;
  const dy = by - ay;
  const dz = bz - az;
  for (let i = 0; i < colliders.length; i++) {
    const b = colliders[i];
    if (b.y1 <= b.y0) continue;
    let t0 = 0;
    let t1 = 1;
    let hit = true;
    for (let k = 0; k < 3; k++) {
      const o = k === 0 ? ax : k === 1 ? ay : az;
      const d = k === 0 ? dx : k === 1 ? dy : dz;
      const lo = k === 0 ? b.minX : k === 1 ? b.y0 : b.minZ;
      const hi = k === 0 ? b.maxX : k === 1 ? b.y1 : b.maxZ;
      if (Math.abs(d) < EPS) {
        if (o < lo || o > hi) {
          hit = false;
          break;
        }
        continue;
      }
      let ta = (lo - o) / d;
      let tb = (hi - o) / d;
      if (ta > tb) {
        const s = ta;
        ta = tb;
        tb = s;
      }
      if (ta > t0) t0 = ta;
      if (tb < t1) t1 = tb;
      if (t0 > t1) {
        hit = false;
        break;
      }
    }
    if (hit) return true;
  }
  return false;
}

// Within range and inside the horizontal field of view?
export function inCone(dx, dz, fx, fz, halfFov, range) {
  const d2 = dx * dx + dz * dz;
  if (d2 > range * range) return false;
  if (d2 < 1e-6) return true;
  const inv = 1 / Math.sqrt(d2);
  return (dx * inv) * fx + (dz * inv) * fz >= Math.cos(halfFov);
}

// Distance to the first box that blocks a body of this size walking this way (for the vision cone).
export function castRay2D(x, z, dx, dz, maxDist, colliders, feetY, height) {
  let best = maxDist;
  for (let i = 0; i < colliders.length; i++) {
    const b = colliders[i];
    if (!boxBlocks(b, feetY, height)) continue;
    let t0 = 0;
    let t1 = best;
    let hit = true;
    for (let k = 0; k < 2; k++) {
      const o = k === 0 ? x : z;
      const d = k === 0 ? dx : dz;
      const lo = k === 0 ? b.minX : b.minZ;
      const hi = k === 0 ? b.maxX : b.maxZ;
      if (Math.abs(d) < EPS) {
        if (o < lo || o > hi) {
          hit = false;
          break;
        }
        continue;
      }
      let ta = (lo - o) / d;
      let tb = (hi - o) / d;
      if (ta > tb) {
        const s = ta;
        ta = tb;
        tb = s;
      }
      if (ta > t0) t0 = ta;
      if (tb < t1) t1 = tb;
      if (t0 > t1) {
        hit = false;
        break;
      }
    }
    if (hit && t0 < best) best = t0;
  }
  return best;
}