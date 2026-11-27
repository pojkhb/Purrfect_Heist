/* Builds the free-roam night market (models/shenkeng_market.js): the same night look and the same
   camera-occluder rule as the chapter sets, the barrel's own blocker, and the cat's free-floor grid.
   The walkable area, the grid and the camera's range all come from the set's size, and Miro starts on
   the set's own spawn point. Nothing else is placed: no dogs, no props, no interactables. */
import { buildShenkeng as buildNightMarket } from "@/game/models/shenkeng_market.js";
import { applyNight, fitSunShadow } from "@/game/models/scenery.js";
import { setupStoryLook } from "@/game/models/kit.js";
import { buildGrid } from "@/game/ai/gridGraph.js";
import { TUNING } from "@/game/data/tuning.js";
import { occludersFor } from "./setKit.js";

const CAT_CELL = 0.35;

export function buildMarketSet(THREE, renderer, scene, level) {
  const set = buildNightMarket(THREE);
  scene.add(set.root);
  const lights = setupStoryLook(THREE, renderer, scene, set.look);
  applyNight(THREE, scene, set.look);
  fitSunShadow(lights.sun, set.size[0] / 2, set.size[1] / 2);

  const colliders = set.colliders.slice();
  // the barrel the market's own set leaves movable: it is a blocker where it stands
  if (set.dyn.barrel) colliders.push(set.dyn.barrel);

  const occluders = occludersFor(THREE, colliders, scene);

  // the walkable area is the set's footprint; the grid stops just inside its edge
  const [W, D] = set.size;
  level.inner = { minX: -W / 2, maxX: W / 2, minZ: -D / 2, maxZ: D / 2 };
  const catGrid = buildGrid({
    minX: -W / 2 + 0.4,
    maxX: W / 2 - 0.4,
    minZ: -D / 2 + 0.4,
    maxZ: D / 2 - 0.4,
    cell: CAT_CELL,
    radius: TUNING.forms.tiny.radius,
    height: TUNING.forms.tiny.height,
    colliders,
  });

  // Miro starts where the set says he does
  const sp = set.points.spawn;
  if (sp) level.spawn = { x: sp[0], z: sp[2], yaw: level.spawn.yaw };

  return {
    set,
    colliders,
    occluders,
    points: set.points,
    parts: set.parts,
    lights,
    size: set.size,
    catGrid,
    update: (t) => set.update(t),
  };
}