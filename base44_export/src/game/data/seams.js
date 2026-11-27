/* Cat Seam anchors live in the room data; this checks that data once at load and says exactly what is wrong. */
import { TUNING } from "@/game/data/tuning.js";
import { canFit } from "@/game/core/collision.js";
import { groundHeightAt } from "@/game/world/ground.js";

export function validateSeamAnchors(list, colliders) {
  const anchors = Array.isArray(list) ? list : [];
  const errors = [];
  const byId = new Map();

  for (const a of anchors) {
    if (!a || typeof a.id !== "string") {
      errors.push("an anchor has no id");
      continue;
    }
    if (byId.has(a.id)) errors.push(`duplicate anchor id "${a.id}"`);
    byId.set(a.id, a);
  }

  // props that can be moved after load (the crate) are not level geometry
  const solid = colliders.filter((c) => !c.dynamic);
  const out = [];

  for (const a of anchors) {
    if (!a || typeof a.id !== "string") continue;
    const problems = [];
    const p = a.position || {};
    const f = a.forward || {};
    const landing = Array.isArray(a.landing) ? a.landing : [];
    const pairs = Array.isArray(a.pairOptions) ? a.pairOptions : [];
    const forms = Array.isArray(a.allowedForms) && a.allowedForms.length ? a.allowedForms : [];

    if (!Number.isFinite(p.x) || !Number.isFinite(p.z)) problems.push("position must be {x, z}");
    if (!Number.isFinite(f.x) || !Number.isFinite(f.z) || (f.x === 0 && f.z === 0))
      problems.push("forward must be a direction");
    if (landing.length !== 2 || !Number.isFinite(landing[0]) || !Number.isFinite(landing[1]))
      problems.push("landing must be [x, z]");
    if (!pairs.length) problems.push("no pairOptions");
    for (const id of pairs) {
      const other = byId.get(id);
      if (!other) problems.push(`pair "${id}" does not exist`);
      else if (!(other.pairOptions || []).includes(a.id))
        problems.push(`pair "${id}" does not point back to "${a.id}"`);
    }
    if (!forms.length) problems.push("no allowedForms");
    for (const key of forms) if (!TUNING.forms[key]) problems.push(`unknown form "${key}"`);

    if (landing.length === 2 && Number.isFinite(landing[0]) && Number.isFinite(landing[1])) {
      const feet = groundHeightAt(landing[0], landing[1]);
      for (const key of ["normal", "tiny"]) {
        const c = TUNING.forms[key];
        if (!canFit(landing[0], landing[1], c.radius, c.height, feet, solid))
          problems.push(`landing [${landing[0]}, ${landing[1]}] does not fit the ${key} form`);
      }
    }

    if (problems.length) errors.push(`${a.id}: ${problems.join("; ")}`);
    out.push({
      id: a.id,
      x: p.x,
      z: p.z,
      y: groundHeightAt(p.x, p.z),
      forward: { x: f.x, z: f.z },
      pairOptions: pairs.slice(),
      allowedForms: forms.length ? forms.slice() : ["normal", "tiny"],
      landing: { x: landing[0], z: landing[1] },
      discovered: false,
    });
  }

  if (errors.length) console.error("[seam] bad anchor data:\n - " + errors.join("\n - "));
  return { anchors: out, errors };
}