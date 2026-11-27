/* Builds a level whose geometry is a model set: the night look, the camera occluders, the switchable
   blockers, the props the flow moves and the waypoint grids the dogs walk on. One builder per set. */
import { buildJiufenSet } from "./buildJiufenSet.js";
import { buildBaiheSet } from "./buildBaiheSet.js";
import { buildFortSet } from "./buildFortSet.js";
import { buildMarketSet } from "./buildMarketSet.js";
import { buildPenghuSet } from "./buildPenghuSet.js";

export function buildSet(THREE, renderer, scene, level) {
  if (level.id === "baihe") return buildBaiheSet(THREE, renderer, scene, level);
  if (level.id === "fort") return buildFortSet(THREE, renderer, scene, level);
  if (level.id === "market") return buildMarketSet(THREE, renderer, scene, level);
  if (level.id === "penghu") return buildPenghuSet(THREE, renderer, scene, level);
  return buildJiufenSet(THREE, renderer, scene, level);
}