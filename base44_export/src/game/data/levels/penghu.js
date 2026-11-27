/* Level: "Free Roam: Penghu Undersea" — an open map under the sea off Penghu (models/penghu.js, built by
   world/buildPenghuSet.js). Like the night market it has no chapter flow, no dog and no timer: Miru swims
   about in a glass diving bubble, rides the sea current, and helps Granny Haili find her three pearls
   (data/npcs.js). The builder takes the walkable area, the grid and the spawn from the set. */

export const PENGHU = {
  id: "penghu",
  nameKey: "level.penghu",
  set: true,
  freeRoam: true,
  underwater: true,
  introKey: "penghu.caption.intro",
  far: 140,

  // filled in by world/buildPenghuSet.js from the set (size and points.spawn)
  inner: { minX: -30, maxX: 30, minZ: -26, maxZ: 26 },
  spawn: { x: 0, z: 22, yaw: Math.PI },
  startYaw: Math.PI,
  boxProp: null,
  platform: null,
  ramp: null,

  boxes: [],
  scenery: [],
  props: [],
  holes: [],

  dogs: [],
  dogKeys: [],
  bowlIndex: 0,

  seamAnchors: [],
  points: {},
  interactables: [],
  pipes: [],
  crawlPortals: [],

  steps: null,
  checkpoints: [],
};
