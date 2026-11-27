/* Waypoint graph, straight-line checks and A* inside the room. The dog only ever walks these lines. */
import { TUNING } from "@/game/data/tuning.js";
import { canFit } from "@/game/core/collision.js";
import { groundHeightAt } from "@/game/world/ground.js";

const SAMPLE = 0.08;

// Is the straight line walkable for a capsule of this size? Follows the floor height (ramp, platform)
// and refuses ledges, so the dog can climb the ramp but never drops off the platform's edge.
export function segmentClear(ax, az, bx, bz, colliders, radius = TUNING.dog.radius, height = TUNING.dog.height) {
  const d = Math.hypot(bx - ax, bz - az);
  const steps = Math.max(1, Math.ceil(d / SAMPLE));
  let prev = groundHeightAt(ax, az);
  for (let i = 0; i <= steps; i++) {
    const k = i / steps;
    const x = ax + (bx - ax) * k;
    const z = az + (bz - az) * k;
    const feet = groundHeightAt(x, z);
    if (Math.abs(feet - prev) > 0.12) return false;
    prev = feet;
    if (!canFit(x, z, radius, height, feet, colliders)) return false;
  }
  return true;
}

export function buildGraph(nodes, colliders) {
  const adj = nodes.map(() => []);
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      if (!segmentClear(nodes[i].x, nodes[i].z, nodes[j].x, nodes[j].z, colliders)) continue;
      const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].z - nodes[j].z);
      adj[i].push({ to: j, d });
      adj[j].push({ to: i, d });
    }
  }
  return adj;
}

export function nearestNode(nodes, x, z) {
  let best = 0;
  let bd = Infinity;
  for (let i = 0; i < nodes.length; i++) {
    const d = (nodes[i].x - x) ** 2 + (nodes[i].z - z) ** 2;
    if (d < bd) {
      bd = d;
      best = i;
    }
  }
  return best;
}

export function astar(nodes, adj, start, goal) {
  if (start === goal) return [start];
  const n = nodes.length;
  const g = new Float64Array(n).fill(Infinity);
  const f = new Float64Array(n).fill(Infinity);
  const prev = new Int32Array(n).fill(-1);
  const open = [start];
  const inOpen = new Uint8Array(n);
  const closed = new Uint8Array(n);
  const h = (i) => Math.hypot(nodes[i].x - nodes[goal].x, nodes[i].z - nodes[goal].z);
  g[start] = 0;
  f[start] = h(start);
  while (open.length) {
    let bi = 0;
    for (let i = 1; i < open.length; i++) if (f[open[i]] < f[open[bi]]) bi = i;
    const cur = open.splice(bi, 1)[0];
    if (cur === goal) {
      const out = [];
      let c = cur;
      while (c !== -1) {
        out.push(c);
        c = prev[c];
      }
      return out.reverse();
    }
    inOpen[cur] = 0;
    closed[cur] = 1;
    for (const e of adj[cur]) {
      if (closed[e.to]) continue;
      const ng = g[cur] + e.d;
      if (ng < g[e.to]) {
        g[e.to] = ng;
        f[e.to] = ng + h(e.to);
        prev[e.to] = cur;
        if (!inOpen[e.to]) {
          open.push(e.to);
          inOpen[e.to] = 1;
        }
      }
    }
  }
  return null;
}

// Points to walk through: node corners plus the exact goal when it can be reached straight.
export function planPath(graph, fromX, fromZ, toX, toZ, colliders) {
  const { nodes, adj } = graph;
  const si = nearestNode(nodes, fromX, fromZ);
  const gi = nearestNode(nodes, toX, toZ);
  const idx = astar(nodes, adj, si, gi);
  if (!idx) return null;
  const pts = idx.map((i) => ({ x: nodes[i].x, z: nodes[i].z }));
  if (pts.length > 1 && segmentClear(fromX, fromZ, pts[1].x, pts[1].z, colliders)) pts.shift();
  const last = pts[pts.length - 1];
  if (segmentClear(last.x, last.z, toX, toZ, colliders)) pts.push({ x: toX, z: toZ });
  return pts;
}