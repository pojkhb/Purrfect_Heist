/* The level registry. One level is active at a time; the game reads it through getLevel()
   so nothing holds a stale reference when the debug panel switches rooms. */
import { JIUFEN } from "@/game/data/levels/jiufen.js";
import { BAIHE } from "@/game/data/levels/baihe.js";
import { FORT } from "@/game/data/levels/fort.js";
import { SANDBOX } from "@/game/data/levels/sandbox.js";
import { MARKET } from "@/game/data/levels/market.js";
import { PENGHU } from "@/game/data/levels/penghu.js";

export const LEVELS = {
  jiufen: JIUFEN,
  baihe: BAIHE,
  fort: FORT,
  sandbox: SANDBOX,
  market: MARKET,
  penghu: PENGHU,
};
export const DEFAULT_LEVEL = "jiufen";

let current = DEFAULT_LEVEL;

export function getLevelId() {
  return current;
}

export function getLevel() {
  return LEVELS[current] || LEVELS[DEFAULT_LEVEL];
}

export function setLevel(id) {
  current = LEVELS[id] ? id : DEFAULT_LEVEL;
  return LEVELS[current];
}