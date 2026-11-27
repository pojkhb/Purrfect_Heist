/* Free-floor waypoint grids for a body of a given size, plus the reachability test the level uses
   to check that a route still exists. Nodes are lattice points the body fits on; edges join the
   eight neighbours (a diagonal only when both of its orthogonals are free too). */
import { canFit } from "@/game/core/collision.js";
import { nearestNode } from "@/game/ai/nav.js";
import { groundHeightAt } from "@/game/world/ground.js";

const NEIGHBOURS = [
  [1, 0],
  [0, 1],
  [1, 1],
  [1, -1],
];

// Two neighbouring nodes join only when the floor between them is a step, not a wall (the stairs).
const MAX_STEP = 0.35;

export function buildGrid(opts) {
  const { minX, maxX, minZ, maxZ, cell, radius, height, colliders } = opts;
  const cols = Math.max(1, Math.floor((maxX - minX) / cell) + 1);
  const rows = Math.max(1, Math.floor((maxZ - minZ) / cell) + 1);
  const nodes = [];
  const at = new Int32Array(cols * rows).fill(-1);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = minX + c * cell;
      const z = minZ + r * cell;
      // every node knows the floor height it stands on (a terrace, a stair tread, the street)
      const y = groundHeightAt(x, z);
      if (!canFit(x, z, radius, height, y, colliders)) continue;
      at[r * cols + c] = nodes.length;
      nodes.push({ x, z, y });
    }
  }
  const grid = { nodes, adj: [], base: [], live: new Uint8Array(nodes.length), cols, rows, cell, minX, minZ, radius, height, at };
  linkGrid(grid, colliders);
  return grid;
}

function linkGrid(grid, colliders) {
  const { nodes, cols, rows, at, radius, height } = grid;
  const idx = (c, r) => (c < 0 || r < 0 || c >= cols || r >= rows ? -1 : at[r * cols + c]);
  const adj = nodes.map(() => []);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const i = idx(c, r);
      if (i < 0) continue;
      for (const [dc, dr] of NEIGHBOURS) {
        const j = idx(c + dc, r + dr);
        if (j < 0) continue;
        if (dc && dr && (idx(c + dc, r) < 0 || idx(c, r + dr) < 0)) continue;
        if (Math.abs(nodes[i].y - nodes[j].y) > MAX_STEP) continue;
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].z - nodes[j].z);
        adj[i].push({ to: j, d });
        adj[j].push({ to: i, d });
      }
    }
  }
  grid.base = adj;
  for (let i = 0; i < nodes.length; i++) grid.live[i] = canFit(nodes[i].x, nodes[i].z, radius, height, nodes[i].y, colliders) ? 1 : 0;
  grid.adj = adj;
}

/* Re-link against the colliders as they are now (a door opened, a panel dropped, a cart moved). */
export function refreshGrid(grid, colliders) {
  const { nodes, radius, height } = grid;
  for (let i = 0; i < nodes.length; i++) grid.live[i] = canFit(nodes[i].x, nodes[i].z, radius, height, nodes[i].y, colliders) ? 1 : 0;
  for (let i = 0; i < nodes.length; i++) grid.adj[i] = grid.live[i] ? grid.base[i].filter((e) => grid.live[e.to]) : [];
  return grid;
}

export function nearestIndex(grid, x, z) {
  let best = -1;
  let bd = Infinity;
  for (let i = 0; i < grid.nodes.length; i++) {
    if (grid.live && !grid.live[i]) continue;
    const d = (grid.nodes[i].x - x) ** 2 + (grid.nodes[i].z - z) ** 2;
    if (d < bd) {
      bd = d;
      best = i;
    }
  }
  return best < 0 ? nearestNode(grid.nodes, x, z) : best;
}

/* Can a body of this size still walk from one point to the other, with the colliders as they are
   right now? A breadth-first walk over the lattice; used before Ashou tapes a seam shut. */
/* `portals` are the tiny holes: an opening a cat squeezes through but no lattice point straddles.
   Each is { a: {x,z}, b: {x,z} } on the two sides of the hole; the walk may use them as a link. */
export function reachable(grid, colliders, from, to, radius = grid.radius, height = grid.height, portals = []) {
  const { nodes } = grid;
  const live = new Uint8Array(nodes.length);
  const fits = (i) => {
    if (!live[i]) live[i] = canFit(nodes[i].x, nodes[i].z, radius, height, nodes[i].y, colliders) ? 1 : 2;
    return live[i] === 1;
  };
  const closest = (p) => {
    let best = -1;
    let bd = Infinity;
    for (let i = 0; i < nodes.length; i++) {
      const d = (nodes[i].x - p.x) ** 2 + (nodes[i].z - p.z) ** 2;
      if (d < bd && fits(i)) {
        bd = d;
        best = i;
      }
    }
    return best;
  };
  const start = closest(from);
  const goal = closest(to);
  if (start < 0 || goal < 0) return false;
  // a point with no fitting node anywhere near it (a sealed-off pocket) is not reachable
  const SNAP = 1.2;
  if (Math.hypot(nodes[start].x - from.x, nodes[start].z - from.z) > SNAP) return false;
  if (Math.hypot(nodes[goal].x - to.x, nodes[goal].z - to.z) > SNAP) return false;
  const links = new Map();
  for (const p of portals) {
    const i = closest(p.a);
    const j = closest(p.b);
    if (i < 0 || j < 0 || i === j) continue;
    if (!links.has(i)) links.set(i, []);
    if (!links.has(j)) links.set(j, []);
    links.get(i).push(j);
    links.get(j).push(i);
  }
  const seen = new Uint8Array(nodes.length);
  const queue = [start];
  seen[start] = 1;
  for (let head = 0; head < queue.length; head++) {
    const i = queue[head];
    if (i === goal) return true;
    for (const e of grid.base[i]) {
      if (seen[e.to] || !fits(e.to)) continue;
      seen[e.to] = 1;
      queue.push(e.to);
    }
    for (const j of links.get(i) || []) {
      if (seen[j]) continue;
      seen[j] = 1;
      queue.push(j);
    }
  }
  return false;
}