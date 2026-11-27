/* Load-time level check: the same idea as the seam-anchor check, extended to everything a level
   promises the game — a spawn that fits, reachable anchors, interactables inside the room, nav
   nodes the dog fits in, a patrol that exists, and steps/checkpoints that make sense. */
import { TUNING } from "@/game/data/tuning.js";
import { canFit } from "@/game/core/collision.js";
import { groundHeightAt } from "@/game/world/ground.js";
import { validateSeamAnchors } from "@/game/data/seams.js";

const fits = (x, z, key, colliders) => {
  const c = TUNING.forms[key];
  return canFit(x, z, c.radius, c.height, groundHeightAt(x, z), colliders);
};

export function validateLevel(level, colliders) {
  const errors = [];
  if (!level || typeof level.id !== "string") return { errors: ["the level has no id"] };

  const inner = level.inner || {};
  const insideRoom = (x, z) =>
    Number.isFinite(x) && Number.isFinite(z) && x > inner.minX && x < inner.maxX && z > inner.minZ && z < inner.maxZ;

  const sp = level.spawn || {};
  if (!insideRoom(sp.x, sp.z)) errors.push("spawn is outside the room");
  else {
    for (const key of ["normal", "tiny"]) {
      if (!fits(sp.x, sp.z, key, colliders)) errors.push(`spawn does not fit the ${key} form`);
    }
  }
  if (!Number.isFinite(sp.yaw)) errors.push("spawn needs a yaw");

  const box = level.boxProp;
  if (!box || !insideRoom(box.x, box.z)) errors.push("boxProp is outside the room");

  const anchors = validateSeamAnchors(level.seamAnchors, colliders);
  errors.push(...anchors.errors);

  for (const it of level.interactables || []) {
    if (!it || typeof it.id !== "string") {
      errors.push("an interactable has no id");
      continue;
    }
    if (!insideRoom(it.x, it.z)) errors.push(`interactable "${it.id}" is outside the room`);
    if (!(it.radius > 0)) errors.push(`interactable "${it.id}" needs a reach radius`);
    if (!it.promptKey) errors.push(`interactable "${it.id}" has no prompt`);
  }

  const nav = level.nav || {};
  const nodes = nav.nodes || [];
  if (!nodes.length) errors.push("the nav graph has no nodes");
  nodes.forEach((n, i) => {
    if (!insideRoom(n.x, n.z)) errors.push(`nav node ${i} is outside the room`);
    else if (!canFit(n.x, n.z, TUNING.dog.radius, TUNING.dog.height, groundHeightAt(n.x, n.z), colliders))
      errors.push(`nav node ${i} (${n.x}, ${n.z}) does not fit the dog`);
  });
  if (!nav.start || !Number.isFinite(nav.start.x) || !Number.isFinite(nav.start.z))
    errors.push("the nav graph needs a start");
  for (const i of nav.patrol || []) {
    if (!Number.isInteger(i) || !nodes[i]) errors.push(`patrol waypoint ${i} does not exist`);
  }
  if (nav.boxSpot != null && !nodes[nav.boxSpot]) errors.push("boxSpot does not point at a node");

  const steps = level.steps;
  if (steps) {
    if (!Array.isArray(steps) || !steps.length) errors.push("steps must be a list");
    else
      steps.forEach((s, i) => {
        if (!s.objectiveKey || !s.hintKey) errors.push(`step ${i} is missing its objective or hint`);
      });
    for (const cp of level.checkpoints || []) {
      if (!cp.id || !cp.on) errors.push("a checkpoint is missing its id or trigger");
    }
  }

  if (errors.length) console.error(`[level] bad data in "${level.id}":\n - ` + errors.join("\n - "));
  return { errors, anchors: anchors.anchors };
}