/* Level: "Free Roam: Night Market" — a standalone demo, not a chapter.
   The open L-shaped night market around the old Shenkeng street comes from models/shenkeng_market.js
   (buildShenkeng, imported under another name) and is built by world/buildMarketSet.js. There is no
   flow, no dog, no can, no timer and no bowl: Miro just walks. The builder takes the walkable area,
   the grid and the camera's range from the set's own size, and the spawn from the set's points. */

export const MARKET = {
  id: "market",
  nameKey: "level.market",
  set: true,
  freeRoam: true,
  introKey: "market.caption.intro",
  // the far hills and the moon sit 60-80 m out, so the camera sees a lot further than in a chapter
  far: 200,

  // filled in by world/buildMarketSet.js from the set (size and points.spawn)
  inner: { minX: -24, maxX: 24, minZ: -20, maxZ: 20 },
  spawn: { x: -6.8, z: 5.0, yaw: 0 },
  startYaw: 0,
  boxProp: null,
  platform: null,
  ramp: null,

  boxes: [],
  scenery: [],
  props: [],
  holes: [],

  // nobody patrols the free market
  dogs: [],
  dogKeys: [],
  bowlIndex: 0,

  seamAnchors: [],
  points: {},
  interactables: [],
  pipes: [],
  crawlPortals: [],

  // no steps means no tutorial, no objectives and no results screen
  steps: null,
  checkpoints: [],
};